'use client';

import { FormEvent, useEffect, useState } from 'react';
import { api, AcademicSession, ClassOffering, User } from '@/lib/api';
import { AppShell, EmptyState, PageHeader, StatusBadge, useStaffUser } from '@/components/AppShell';

export default function AcademicPage() {
  return <AppShell><AcademicSetup /></AppShell>;
}

function AcademicSetup() {
  const { role } = useStaffUser();
  const admin = role === 'ADMIN' || role === 'SUPERADMIN';
  const [sessions, setSessions] = useState<AcademicSession[]>([]); const [classes, setClasses] = useState<ClassOffering[]>([]); const [teachers, setTeachers] = useState<User[]>([]); const [error, setError] = useState(''); const [notice, setNotice] = useState(''); const [sessionForm, setSessionForm] = useState({ name: '', startDate: '', endDate: '', current: false, admissionsOpen: true }); const [classForm, setClassForm] = useState({ sessionId: '', grade: '', section: '', stream: '', capacity: 40 }); const [assignment, setAssignment] = useState({ teacherId: '', classId: '', startDate: '' });
  const load = async () => { try { const [s,c] = await Promise.all([api<AcademicSession[]>('/school/sessions'), api<{ items: ClassOffering[] }>('/school/classes?limit=100')]); setSessions(s); setClasses(c.items); if (!classForm.sessionId && s[0]) setClassForm(f => ({ ...f, sessionId: s.find(item => item.current)?.id ?? s[0].id })); } catch (e) { setError(e instanceof Error ? e.message : 'Unable to load academic setup'); } };
  useEffect(() => {
    void load();
    if (admin) {
      void api<{ items: User[] }>('/users?limit=100')
        .then(result => setTeachers(result.items.filter(user => user.role === 'TEACHER' && user.active)))
        .catch(() => undefined);
    }
  }, [admin]);
  async function createSession(event: FormEvent) { event.preventDefault(); try { await api('/school/sessions', { method: 'POST', body: JSON.stringify(sessionForm) }); window.dispatchEvent(new Event('academic-session-changed')); setNotice('Academic session created.'); setSessionForm({ name: '', startDate: '', endDate: '', current: false, admissionsOpen: true }); await load(); } catch (e) { setError(e instanceof Error ? e.message : 'Unable to create session'); } }
  async function createClass(event: FormEvent) { event.preventDefault(); try { await api('/school/classes', { method: 'POST', body: JSON.stringify(classForm) }); setNotice('Classroom created.'); setClassForm(f => ({ ...f, grade: '', section: '', stream: '' })); await load(); } catch (e) { setError(e instanceof Error ? e.message : 'Unable to create classroom'); } }
  async function assignTeacher(event: FormEvent) { event.preventDefault(); try { await api('/school/teacher-assignments', { method: 'POST', body: JSON.stringify(assignment) }); setNotice('Teacher assigned to classroom.'); setAssignment({ teacherId: '', classId: '', startDate: '' }); await load(); } catch (e) { setError(e instanceof Error ? e.message : 'Unable to assign teacher'); } }
  const [updatingSession, setUpdatingSession] = useState(false);
  async function updateSession(session: AcademicSession, changes: Partial<Pick<AcademicSession, 'current' | 'admissionsOpen'>>) {
    if (updatingSession) return;
    setUpdatingSession(true);
    setError('');
    setNotice('');
    try {
      await api('/school/sessions/' + encodeURIComponent(session.id), {
        method: 'PATCH',
        body: JSON.stringify(changes),
      });
      await load();
      window.dispatchEvent(new Event('academic-session-changed'));
      setNotice('Academic session updated.');
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : 'Unable to update the academic session.');
    } finally {
      setUpdatingSession(false);
    }
  }
  return <><PageHeader eyebrow="Administration" title="Academic setup" description="Manage sessions, classrooms, capacity, and the optional one-class teacher responsibility." />{error && <div className="notice error">{error}</div>}{notice && <div className="notice success">{notice}</div>}<div className="dashboard-grid"><section className="panel"><div className="panel-header"><div><h2>Academic sessions</h2><span>{sessions.length} configured</span></div></div>{admin && <form className="compact-form" onSubmit={createSession}><div className="form-grid"><div className="form-field"><label>Session name</label><input className="input" placeholder="2027–2028" value={sessionForm.name} onChange={e => setSessionForm({ ...sessionForm, name: e.target.value })} required /></div><div className="form-field"><label>Start date</label><input className="input" type="date" value={sessionForm.startDate} onChange={e => setSessionForm({ ...sessionForm, startDate: e.target.value })} required /></div><div className="form-field"><label>End date</label><input className="input" type="date" value={sessionForm.endDate} onChange={e => setSessionForm({ ...sessionForm, endDate: e.target.value })} required /></div><label className="check-field"><input type="checkbox" checked={sessionForm.current} onChange={e => setSessionForm({ ...sessionForm, current: e.target.checked })} /> Make current session</label></div><div className="form-actions"><button className="button">Add session</button></div></form>}<div className="session-list">{sessions.map(session => <div className="session-row" key={session.id}><div><strong>{session.name}</strong><span>{session.startDate.slice(0,10)} → {session.endDate.slice(0,10)}</span></div><div><StatusBadge status={session.current ? 'ACTIVE' : 'HISTORICAL'} /> <span className="mini-label">{session.admissionsOpen ? 'Admissions open' : 'Admissions closed'}</span>
        {admin && <div className="form-actions">
          {!session.current && <button className="button secondary" type="button" disabled={updatingSession} onClick={() => void updateSession(session, { current: true })}>Make current</button>}
          <button className="button secondary" type="button" disabled={updatingSession} onClick={() => void updateSession(session, { admissionsOpen: !session.admissionsOpen })}>{session.admissionsOpen ? 'Close admissions' : 'Open admissions'}</button>
        </div>}</div></div>)}</div></section><section className="panel"><div className="panel-header"><div><h2>Classroom setup</h2><span>{classes.length} offerings</span></div></div>{admin && <form className="compact-form" onSubmit={createClass}><div className="form-grid"><div className="form-field"><label>Session</label><select className="select" value={classForm.sessionId} onChange={e => setClassForm({ ...classForm, sessionId: e.target.value })} required><option value="">Select session</option>{sessions.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}</select></div><div className="form-field"><label>Grade</label><input className="input" placeholder="VI" value={classForm.grade} onChange={e => setClassForm({ ...classForm, grade: e.target.value })} required /></div><div className="form-field"><label>Section</label><input className="input" placeholder="A" value={classForm.section} onChange={e => setClassForm({ ...classForm, section: e.target.value })} required /></div><div className="form-field"><label>Capacity</label><input className="input" type="number" min="1" value={classForm.capacity} onChange={e => setClassForm({ ...classForm, capacity: Number(e.target.value) })} required /></div></div><div className="form-actions"><button className="button">Add classroom</button></div></form>}<div className="table-wrap"><table><thead><tr><th>Class</th><th>Session</th><th>Capacity</th></tr></thead><tbody>{classes.map(item => <tr key={item.id}><td className="primary-text">{item.grade} {item.section} {item.stream && `· ${item.stream}`}</td><td>{sessions.find(s => s.id === item.sessionId)?.name ?? '—'}</td><td>{item.activeEnrollmentCount}/{item.capacity}</td></tr>)}</tbody></table>{!classes.length && <EmptyState title="No classrooms" detail="Add a classroom to begin assigning students." />}</div></section></div>{admin && <section className="panel section-panel"><div className="panel-header"><div><h2>Class-teacher assignment</h2><span>A Teacher may have zero or one active assignment per session.</span></div></div><form onSubmit={assignTeacher}><div className="form-grid"><div className="form-field"><label>Teacher</label><select className="select" value={assignment.teacherId} onChange={e => setAssignment({ ...assignment, teacherId: e.target.value })} required><option value="">Select Teacher</option>{teachers.map(teacher => <option key={teacher.id} value={teacher.id}>{teacher.name} · {teacher.email}</option>)}</select></div><div className="form-field"><label>Classroom</label><select className="select" value={assignment.classId} onChange={e => setAssignment({ ...assignment, classId: e.target.value })} required><option value="">Select classroom</option>{classes.map(item => <option key={item.id} value={item.id}>{item.grade} {item.section} · {sessions.find(s => s.id === item.sessionId)?.name}</option>)}</select></div><div className="form-field"><label>Start date</label><input className="input" type="date" value={assignment.startDate} onChange={e => setAssignment({ ...assignment, startDate: e.target.value })} required /></div></div><div className="form-actions"><button className="button">Assign class teacher</button></div></form></section>}</>;
}
