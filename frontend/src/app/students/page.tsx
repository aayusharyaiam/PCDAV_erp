'use client';

import Link from 'next/link';
import { FormEvent, useEffect, useRef, useState } from 'react';
import { api, Student } from '@/lib/api';
import { AppShell, EmptyState, PageHeader, StatusBadge } from '@/components/AppShell';
import { Skeleton } from '@/components/Skeleton';

export default function StudentsPage() {
  return <AppShell><StudentRegistry /></AppShell>;
}

function StudentRegistry() {
  const [items, setItems] = useState<Student[]>([]);
  const [query, setQuery] = useState('');
  const [search, setSearch] = useState({ term: '' });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const latestRequest = useRef<AbortController | null>(null);

  useEffect(() => {
    const request = new AbortController();
    latestRequest.current = request;
    const params = new URLSearchParams({ limit: '100' });
    if (search.term) params.set('q', search.term);
    void api<{ items: Student[] }>('/students?' + params, { signal: request.signal })
      .then(result => { if (!request.signal.aborted) setItems(result.items); })
      .catch(reason => { if (!request.signal.aborted) setError(reason instanceof Error ? reason.message : 'Unable to load students'); })
      .finally(() => { if (!request.signal.aborted) setLoading(false); });
    return () => request.abort();
  }, [search]);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    latestRequest.current?.abort();
    setLoading(true);
    setError('');
    setSearch({ term: query.trim() });
  }

  return <>
    <PageHeader title="Student registry" description="Find active and former students by admission number or name." />
    <section className="panel">
      <form className="search-row" onSubmit={submit} role="search" aria-label="Student registry">
        <label className="sr-only" htmlFor="student-query">Admission number or student name</label>
        <input id="student-query" type="search" className="input" placeholder="Admission number, student name…" value={query} onChange={event => setQuery(event.target.value)} />
        <button className="button">Search registry</button>
      </form>
      {error && <div className="notice error" role="alert">{error}</div>}
      {loading ? <Skeleton label="Loading student records" rows={7} /> : items.length > 0 ? (
        <div className="table-wrap" tabIndex={0} role="region" aria-label="Student search results">
          <table>
            <thead><tr><th>Admission no.</th><th>Student</th><th>Date of birth</th><th>Guardian</th><th>Status</th><th><span className="sr-only">Record</span></th></tr></thead>
            <tbody>{items.map(student => <tr key={student.id}>
              <td className="primary-text">{student.admissionNumber}</td>
              <td><strong>{student.name}</strong><small className="muted">{student.gender}</small></td>
              <td>{student.dateOfBirth.slice(0, 10)}</td>
              <td>{student.guardianName || '—'}<small className="muted">{student.guardianPhone}</small></td>
              <td><StatusBadge status={student.status} /></td>
              <td><Link className="text-link" prefetch={false} href={'/students/' + student.id}>Open 360 →</Link></td>
            </tr>)}</tbody>
          </table>
        </div>
      ) : !error && <EmptyState title="No students match" detail="Search again using the permanent admission number." />}
    </section>
  </>;
}
