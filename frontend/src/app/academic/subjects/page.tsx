'use client';

import { FormEvent, useEffect, useState } from 'react';
import { AppShell, PageHeader } from '@/components/AppShell';
import { AcademicSession, api, ClassOffering } from '@/lib/api';

type Subject = { id: string; code: string; name: string };
type Classroom = ClassOffering & { subjectIds: string[] };

function classroomName(classroom: Classroom) {
  return [classroom.grade, classroom.section, classroom.stream].filter(Boolean).join(' ');
}

export default function SubjectsPage() {
  return <AppShell><Subjects /></AppShell>;
}

function Subjects() {
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [sessions, setSessions] = useState<AcademicSession[]>([]);
  const [sessionId, setSessionId] = useState('');
  const [classrooms, setClassrooms] = useState<Classroom[]>([]);
  const [classId, setClassId] = useState('');
  const [selected, setSelected] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadingClasses, setLoadingClasses] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [refresh, setRefresh] = useState(0);
  const classroom = classrooms.find(item => item.id === classId);

  useEffect(() => {
    let active = true;
    setLoading(true);
    void Promise.all([api<Subject[]>('/school/subjects'), api<AcademicSession[]>('/school/sessions')])
      .then(([catalogue, availableSessions]) => {
        if (!active) return;
        setSubjects(catalogue);
        setSessions(availableSessions);
        setSessionId(current => current || (availableSessions.find(item => item.current) ?? availableSessions[0])?.id || '');
      })
      .catch(reason => { if (active) setError(reason.message); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [refresh]);

  useEffect(() => {
    if (!sessionId) return;
    let active = true;
    setLoadingClasses(true);
    setClassrooms([]);
    setClassId('');
    setSelected([]);
    async function loadClassrooms() {
      const params = new URLSearchParams({ sessionId, limit: '100' });
      const items: Classroom[] = [];
      let page = 1;
      while (active) {
        params.set('page', String(page));
        const result = await api<{ items: Classroom[]; total: number }>('/school/classes?' + params);
        items.push(...result.items);
        if (items.length >= result.total || result.items.length === 0) break;
        page++;
      }
      if (active) setClassrooms(items);
    }
    void loadClassrooms()
      .catch(reason => { if (active) setError(reason.message); })
      .finally(() => { if (active) setLoadingClasses(false); });
    return () => { active = false; };
  }, [sessionId, refresh]);

  async function createSubject(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (saving) return;
    const form = event.currentTarget;
    const values = new FormData(form);
    setSaving(true);
    setError('');
    setNotice('');
    try {
      const created = await api<Subject>('/school/subjects', {
        method: 'POST',
        body: JSON.stringify({
          name: String(values.get('name') ?? '').trim(),
          code: String(values.get('code') ?? '').trim().toUpperCase(),
        }),
      });
      setSubjects(current => [...current, created].sort((a, b) => a.name.localeCompare(b.name)));
      form.reset();
      setNotice('Subject added.');
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : 'Unable to add the subject.');
    } finally {
      setSaving(false);
    }
  }

  async function saveSubjects(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!classroom || saving) return;
    setSaving(true);
    setError('');
    setNotice('');
    try {
      const updated = await api<Classroom>('/school/classes/' + encodeURIComponent(classroom.id), {
        method: 'PATCH',
        body: JSON.stringify({ version: classroom.version, capacity: classroom.capacity, subjectIds: selected }),
      });
      setClassrooms(current => current.map(item => item.id === updated.id ? { ...item, ...updated } : item));
      setSelected(updated.subjectIds);
      setNotice('Classroom subjects saved.');
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : 'Unable to save classroom subjects.');
    } finally {
      setSaving(false);
    }
  }

  return <>
    <PageHeader title="Subjects" description="Manage the subject list and choose which subjects each classroom offers." />
    {error && <div className="notice error" role="alert">
      {error} <button className="button secondary" type="button" disabled={saving} onClick={() => {
        setError('');
        setNotice('');
        setRefresh(value => value + 1);
      }}>Reload</button>
    </div>}
    {notice && <div className="notice success" role="status">{notice}</div>}
    {loading ? <p role="status">Loading subjects and sessions…</p> : <div className="dashboard-grid">
      <section className="panel">
        <div className="panel-header"><h2>Subject catalogue</h2></div>
        <form className="compact-form" onSubmit={createSubject}>
          <fieldset className="form-grid form-fieldset" disabled={saving}>
            <div className="form-field"><label htmlFor="subject-name">Name</label><input id="subject-name" className="input" name="name" required minLength={2} maxLength={100} /></div>
            <div className="form-field"><label htmlFor="subject-code">Code</label><input id="subject-code" className="input" name="code" required maxLength={20} pattern="[A-Za-z0-9_\-]{1,20}" /></div>
          </fieldset>
          <div className="form-actions"><button className="button" disabled={saving}>Add subject</button></div>
        </form>
        {subjects.length ? <div className="table-wrap"><table>
          <thead><tr><th>Code</th><th>Subject</th></tr></thead>
          <tbody>{subjects.map(subject => <tr key={subject.id}><td>{subject.code}</td><td>{subject.name}</td></tr>)}</tbody>
        </table></div> : <p>No subjects configured.</p>}
      </section>
      <section className="panel">
        <div className="panel-header"><h2>Classroom subjects</h2></div>
        <form onSubmit={saveSubjects}>
          <fieldset className="form-grid form-fieldset" disabled={saving}>
            <div className="form-field"><label htmlFor="subject-session">Session</label>
              <select id="subject-session" className="select" value={sessionId} onChange={event => {
                setClassrooms([]);
                setClassId('');
                setSelected([]);
                setSessionId(event.target.value);
              }}>
                <option value="" disabled>Choose a session</option>
                {sessions.map(session => <option key={session.id} value={session.id}>{session.name}</option>)}
              </select>
            </div>
            <div className="form-field"><label htmlFor="subject-classroom">Classroom</label>
              <select id="subject-classroom" className="select" value={classId} disabled={loadingClasses} onChange={event => {
                const id = event.target.value;
                setClassId(id);
                setSelected(classrooms.find(item => item.id === id)?.subjectIds ?? []);
                setNotice('');
              }}>
                <option value="">{loadingClasses ? 'Loading classrooms…' : 'Choose a classroom'}</option>
                {classrooms.map(item => <option key={item.id} value={item.id}>{classroomName(item)}</option>)}
              </select>
            </div>
            {classroom && subjects.length > 0 && <fieldset className="form-field full">
              <legend>Subjects offered</legend>
              {subjects.map(subject => <label className="check-field" key={subject.id}>
                <input type="checkbox" checked={selected.includes(subject.id)} onChange={event => {
                  setSelected(event.target.checked ? [...selected, subject.id] : selected.filter(id => id !== subject.id));
                }} />
                {subject.name} ({subject.code})
              </label>)}
            </fieldset>}
          </fieldset>
          {classroom && selected.length > 50 && <p role="alert">Choose at most 50 subjects per classroom.</p>}
          <div className="form-actions"><button className="button" disabled={!classroom || saving || selected.length > 50}>Save classroom subjects</button></div>
        </form>
      </section>
    </div>}
  </>;
}
