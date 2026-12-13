'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { api, AcademicSession, Application, ClassOffering, Student } from '@/lib/api';
import { Skeleton } from '@/components/Skeleton';
import { AppShell, PageHeader, StatCard, StatusBadge, useStaffUser } from '@/components/AppShell';

export default function DashboardPage() {
  return <AppShell><Dashboard /></AppShell>;
}

type Page<T> = { items: T[]; total: number };

function Dashboard() {
  const { role } = useStaffUser();
  const admin = role === 'SUPERADMIN' || role === 'ADMIN';
  const teacher = role === 'TEACHER';
  const [students, setStudents] = useState<Page<Student>>();
  const [applications, setApplications] = useState<Page<Application>>();
  const [staffTotal, setStaffTotal] = useState<number>();
  const [classes, setClasses] = useState<Page<ClassOffering>>();
  const [session, setSession] = useState<AcademicSession>();
  const [failed, setFailed] = useState<string[]>([]);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let active = true;
    const load = <T,>(label: string, request: Promise<T>, onSuccess: (data: T) => void) => {
      void request.then(data => {
        if (active) onSuccess(data);
      }).catch(() => {
        if (active) setFailed(labels => [...labels, label]);
      });
    };
    setFailed([]);
    setStudents(undefined);
    setApplications(undefined);
    setStaffTotal(undefined);
    setClasses(undefined);
    setSession(undefined);
    load('active students', api<Page<Student>>('/students?status=ACTIVE&limit=5'), setStudents);
    load('classrooms', api<AcademicSession[]>('/school/sessions').then(async sessions => {
      const current = sessions.find(item => item.current);
      const result = current
        ? await api<Page<ClassOffering>>('/school/classes?limit=6&sessionId=' + encodeURIComponent(current.id))
        : { items: [], total: 0 };
      return { current, result };
    }), ({ current, result }) => {
      setSession(current);
      setClasses(result);
    });
    if (admin) {
      load('applications', api<Page<Application>>('/applications?limit=5'), setApplications);
      load('staff accounts', api<{ total: number }>('/users?limit=1'), data => setStaffTotal(data.total));
    }
    return () => { active = false; };
  }, [admin, attempt, role]);

  const loading = (data: unknown, label: string) => data === undefined && !failed.includes(label);
  const count = (total: number | undefined, label: string) =>
    total ?? (failed.includes(label) ? '—' : '…');

  return (
    <>
      <PageHeader title="Dashboard" action={admin && <Link className="button" href="/applications">New application</Link>} />
      {failed.length > 0 && (
        <div className="notice error" role="alert">
          Could not load {failed.join(', ')}. <button className="button secondary" onClick={() => setAttempt(value => value + 1)}>Retry</button>
        </div>
      )}
      <div className="stats-grid dashboard-summary">
        <StatCard label="Active students" value={count(students?.total, 'active students')} detail={teacher ? 'Assigned classrooms' : 'School registry'} />
        <StatCard label="Classrooms" value={count(classes?.total, 'classrooms')} detail={session?.name ?? 'Current session'} tone="green" />
        {admin && <>
          <StatCard label="Applications" value={count(applications?.total, 'applications')} detail="All application statuses" tone="amber" />
          <StatCard label="Staff accounts" value={count(staffTotal, 'staff accounts')} detail="School accounts" tone="purple" />
        </>}
      </div>
      <div className="dashboard-grid">
        {admin && <section className="panel">
          <div className="panel-header"><h2>Recent applications</h2><Link className="text-link" href="/applications">View all</Link></div>
          {loading(applications, 'applications') && <Skeleton label="Loading recent applications" rows={4} />}
          {applications && (applications.items.length ? (
            <div className="table-wrap"><table>
              <thead><tr><th>Applicant</th><th>Applied class</th><th>Status</th><th>Updated</th></tr></thead>
              <tbody>{applications.items.map(app => <tr key={app.id}>
                <td><strong>{app.studentName}</strong><small className="muted">{app.guardianName}</small></td>
                <td>{app.appliedGrade}</td><td><StatusBadge status={app.status} /></td>
                <td>{new Date(app.updatedAt).toLocaleDateString('en-IN')}</td>
              </tr>)}</tbody>
            </table></div>
          ) : <div className="empty-state">No applications yet.</div>)}
        </section>}
        <section className="panel">
          <div className="panel-header"><h2>Classroom capacity</h2>{(admin || teacher) && <Link className="text-link" href="/academic">Academic setup</Link>}</div>
          {loading(classes, 'classrooms') && <Skeleton label="Loading classroom capacity" rows={4} />}
          {classes && (classes.items.length ? (
            <div className="capacity-list">{classes.items.map(item => {
              const enrolled = item.activeEnrollmentCount ?? 0;
              const percent = item.capacity > 0 ? Math.min(100, 100 * enrolled / item.capacity) : 0;
              return <div className="capacity-row" key={item.id}>
                <div><strong>{item.grade} {item.section}</strong><span>{item.stream || 'General'}</span></div>
                <div className="capacity-bar" aria-hidden="true"><i style={{ width: percent + '%' }} /></div>
                <small>{enrolled}/{item.capacity}</small>
              </div>;
            })}</div>
          ) : <div className="empty-state">{session ? 'No classrooms in your view.' : 'No current academic session.'}</div>)}
        </section>
      </div>
      <section className="panel section-panel">
        <div className="panel-header"><h2>Active student registry</h2><Link className="button secondary" href="/students">Open registry</Link></div>
        {loading(students, 'active students') && <Skeleton label="Loading student registry" rows={5} />}
        {students && (students.items.length ? (
          <div className="table-wrap"><table>
            <thead><tr><th>Admission no.</th><th>Student</th>{!teacher && <th>Guardian</th>}<th>Class</th><th /></tr></thead>
            <tbody>{students.items.map(student => <tr key={student.id}>
              <td className="primary-text">{student.admissionNumber}</td><td><strong>{student.name}</strong></td>
              {!teacher && <td>{student.guardianName || '—'}</td>}<td>{student.className || '—'}</td>
              <td><Link className="text-link" href={'/students/' + student.id}>Open student</Link></td>
            </tr>)}</tbody>
          </table></div>
        ) : <div className="empty-state">No active students found.</div>)}
      </section>
    </>
  );
}
