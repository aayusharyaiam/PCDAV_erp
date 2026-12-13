'use client';

import { FormEvent, useEffect, useState } from 'react';
import { AppShell, PageHeader } from '@/components/AppShell';
import { api, School } from '@/lib/api';

export default function SchoolSettingsPage() {
  return <AppShell><SchoolSettings /></AppShell>;
}

function SchoolSettings() {
  const [school, setSchool] = useState<School>();
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [attempt, setAttempt] = useState(0);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    let active = true;
    void api<School>('/school').then(result => {
      if (active) setSchool(result);
    }).catch(reason => {
      if (active) setError(reason instanceof Error ? reason.message : 'Unable to load school details.');
    });
    return () => { active = false; };
  }, [attempt]);

  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!school || saving) return;
    const values = new FormData(event.currentTarget);
    const body = {
      version: school.version,
      name: String(values.get('name') ?? '').trim(),
      address: String(values.get('address') ?? '').trim(),
      phone: String(values.get('phone') ?? '').trim(),
      email: String(values.get('email') ?? '').trim(),
      admissionPrefix: String(values.get('admissionPrefix') ?? '').trim().toUpperCase(),
    };
    setSaving(true);
    setError('');
    setNotice('');
    try {
      const updated = await api<School>('/school', { method: 'PATCH', body: JSON.stringify(body) });
      setSchool(updated);
      setNotice('School details saved.');
      window.dispatchEvent(new Event('school-details-changed'));
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : 'Unable to save school details.');
    } finally {
      setSaving(false);
    }
  }

  return <>
    <PageHeader title="School details" description="Manage the school name, contact details, and prefix used for new admissions." />
    {notice && <div className="notice success" role="status">{notice}</div>}
    {error && <div className="notice error" role="alert">{error}</div>}
    {school ? (
      <form key={school.id + '/' + school.version} className="panel" onSubmit={save}>
        <fieldset disabled={saving} className="form-grid school-details-fields">
          <div className="form-field">
            <label htmlFor="name">School name</label>
            <input className="input" id="name" name="name" defaultValue={school.name} required minLength={2} maxLength={150} />
          </div>
          <label>Admission prefix<input name="admissionPrefix" defaultValue={school.admissionPrefix} required pattern="[A-Za-z0-9\\-]{1,12}" maxLength={12} /></label>
          <div className="form-field">
            <label htmlFor="email">Email</label>
            <input className="input" id="email" name="email" type="email" defaultValue={school.email} maxLength={200} />
          </div>
          <div className="form-field">
            <label htmlFor="phone">Phone</label>
            <input className="input" id="phone" name="phone" type="tel" defaultValue={school.phone} maxLength={25} />
          </div>
          <div className="form-field full">
            <label htmlFor="address">Address</label>
            <textarea className="textarea" id="address" name="address" defaultValue={school.address} maxLength={500} />
          </div>
        </fieldset>
        <div className="form-actions">
          {error && <button className="button secondary" type="button" disabled={saving} onClick={() => {
            setError('');
            setAttempt(value => value + 1);
          }}>Reload school details</button>}
          <button className="button" type="submit" disabled={saving}>{saving ? 'Saving…' : 'Save school details'}</button>
        </div>
      </form>
    ) : error ? <button className="button secondary" onClick={() => {
      setError('');
      setAttempt(value => value + 1);
    }}>Retry</button> : <p role="status">Loading school details…</p>}
  </>;
}
