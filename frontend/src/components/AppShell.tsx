'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { createContext, ReactNode, useContext, useEffect, useRef, useState } from 'react';
import { SchoolBrand, SchoolFooter, SCHOOL_NAME } from './SchoolBrand';
import { WorkspaceSkeleton } from './Skeleton';
import { AcademicSession, api, ApiError, logout, Role, School, User } from '@/lib/api';

const links = [
  { href: '/dashboard', label: 'Dashboard', roles: ['SUPERADMIN', 'ADMIN', 'ACCOUNTANT', 'TEACHER'] },
  { href: '/applications', label: 'Admissions', roles: ['SUPERADMIN', 'ADMIN'] },
  { href: '/students', label: 'Students', roles: ['SUPERADMIN', 'ADMIN', 'ACCOUNTANT', 'TEACHER'] },
  { href: '/settings/school', label: 'School details', roles: ['SUPERADMIN', 'ADMIN'] },
  { href: '/academic', label: 'Academic setup', roles: ['SUPERADMIN', 'ADMIN', 'TEACHER'] },
  { href: '/academic/subjects', label: 'Subjects', roles: ['SUPERADMIN', 'ADMIN'] },
  { href: '/attendance', label: 'Attendance', roles: ['SUPERADMIN', 'ADMIN', 'TEACHER'] },
  { href: '/attendance/corrections', label: 'Attendance corrections', roles: ['SUPERADMIN', 'ADMIN', 'TEACHER'] },
  { href: '/promotion', label: 'Promote / Retain', roles: ['SUPERADMIN', 'ADMIN', 'TEACHER'] },
  { href: '/lifecycle/withdrawals', label: 'Withdraw / strike off', roles: ['SUPERADMIN', 'ADMIN'] },
  { href: '/lifecycle/transfer-readmission', label: 'Transfer / readmission', roles: ['SUPERADMIN', 'ADMIN'] },
  { href: '/fees/plans', label: 'Fee plans', roles: ['SUPERADMIN', 'ADMIN', 'ACCOUNTANT'] },
  { href: '/fees/ledger', label: 'Fee ledger', roles: ['SUPERADMIN', 'ADMIN', 'ACCOUNTANT'] },
  { href: '/fees/collect', label: 'Collect payment', roles: ['SUPERADMIN', 'ADMIN', 'ACCOUNTANT'] },
  { href: '/receipts', label: 'Receipts', roles: ['SUPERADMIN', 'ADMIN', 'ACCOUNTANT'] },
  { href: '/cashier', label: 'Cashier shifts', roles: ['SUPERADMIN', 'ADMIN', 'ACCOUNTANT'] },
  { href: '/finance/requests', label: 'Approval inbox', roles: ['SUPERADMIN', 'ADMIN', 'ACCOUNTANT'] },
  { href: '/finance/policy', label: 'Demo financial policy', roles: ['SUPERADMIN', 'ADMIN'] },
  { href: '/reports', label: 'Financial reports', roles: ['SUPERADMIN', 'ADMIN', 'ACCOUNTANT'] },
  { href: '/reports/operations', label: 'Store reports', roles: ['SUPERADMIN', 'ADMIN', 'ACCOUNTANT'] },
  { href: '/reports/enrollment', label: 'Enrollment reports', roles: ['SUPERADMIN', 'ADMIN'] },
  { href: '/statements', label: 'Student statement', roles: ['SUPERADMIN', 'ADMIN', 'ACCOUNTANT'] },
  { href: '/services', label: 'Transport & hostel', roles: ['SUPERADMIN', 'ADMIN', 'ACCOUNTANT'] },
  { href: '/transport', label: 'Transport management', roles: ['SUPERADMIN', 'ADMIN', 'ACCOUNTANT'] },
  { href: '/store', label: 'Store management', roles: ['SUPERADMIN', 'ADMIN', 'ACCOUNTANT'] },
  { href: '/imports', label: 'Import data', roles: ['SUPERADMIN', 'ADMIN'] },
  { href: '/users', label: 'Users & roles', roles: ['SUPERADMIN', 'ADMIN'] },
  { href: '/audit', label: 'Audit history', roles: ['SUPERADMIN', 'ADMIN'] },
];

const navigationGroups = [
  { label: 'School office', paths: ['/dashboard', '/applications', '/students', '/lifecycle/withdrawals', '/lifecycle/transfer-readmission', '/reports/enrollment'] },
  { label: 'Academics', paths: ['/academic', '/academic/subjects', '/attendance', '/attendance/corrections', '/promotion'] },
  { label: 'Fees and accounts', paths: ['/fees/collect', '/fees/ledger', '/fees/plans', '/receipts', '/statements', '/cashier', '/finance/requests', '/reports', '/finance/policy'] },
  { label: 'School services', paths: ['/services', '/transport', '/store', '/reports/operations'] },
  { label: 'Administration', paths: ['/settings/school', '/users', '/imports', '/audit'] },
];

const linksByPath = new Map(links.map(link => [link.href, link]));
const permissionOrder = [...links].sort((a, b) => b.href.length - a.href.length);

function StaffNavigation({ role, current, onNavigate }: { role: Role; current?: string; onNavigate?: () => void }) {
  return <div className="nav-list">
    {navigationGroups.map(group => {
      const visible = group.paths.map(path => linksByPath.get(path)).filter(link => link?.roles.includes(role));
      if (!visible.length) return null;
      return <div className="nav-group" key={group.label}>
        <h2>{group.label}</h2>
        {visible.map(link => link && <Link
          key={link.href}
          href={link.href}
          prefetch={false}
          onClick={onNavigate}
          className={current === link.href ? 'nav-link active' : 'nav-link'}
          aria-current={current === link.href ? 'page' : undefined}
        >{link.label}</Link>)}
      </div>;
    })}
  </div>;
}

const StaffContext = createContext<User | null>(null);
export function useStaffUser(): User {
  const user = useContext(StaffContext);
  if (!user) throw new Error('Staff workspace must be inside AppShell');
  return user;
}

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [user, setUser] = useState<User | null>(null);
  const [schoolName, setSchoolName] = useState<string>();
  const [sessionName, setSessionName] = useState<string>();
  const [offline, setOffline] = useState(false);
  const menu = useRef<HTMLDialogElement>(null);
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    let cancelled = false;
    setOffline(false);
    api<{ user: User; csrfToken: string }>('/auth/me').then(result => {
      if (cancelled) return;
      window.localStorage.setItem('pcdav_user', JSON.stringify(result.user));
      window.localStorage.setItem('pcdav_csrf', result.csrfToken);
      if (result.user.mustChangePassword && pathname !== '/change-password') { window.location.replace('/change-password'); return; }
      setUser(result.user);
    }).catch((error: ApiError) => { if (!cancelled && error.status !== 401) setOffline(true); });
    return () => { cancelled = true; };
  }, [attempt, pathname]);
  const protectedLink = permissionOrder.find(link => pathname === link.href || pathname.startsWith(link.href + '/'));
  const restricted = Boolean(user && protectedLink && !protectedLink.roles.includes(user.role));
  const schoolId = restricted ? undefined : user?.schoolId;
  useEffect(() => {
    if (!schoolId) return;
    let active = true;
    const refreshSchool = () => {
      void api<School>('/school').then(school => {
        if (active) setSchoolName(school.name);
      }).catch(() => {});
    };
    refreshSchool();
    const refreshSession = () => {
      void api<AcademicSession[]>('/school/sessions').then(sessions => {
        if (active) setSessionName(sessions.find(session => session.current)?.name);
      }).catch(() => {});
    };
    refreshSession();
    window.addEventListener('academic-session-changed', refreshSession);
    window.addEventListener('school-details-changed', refreshSchool);
    return () => {
      active = false;
      window.removeEventListener('school-details-changed', refreshSchool);
      window.removeEventListener('academic-session-changed', refreshSession);
    };
  }, [schoolId]);
  if (!user) return <div className="route-loading">
    <header className="school-masthead"><SchoolBrand /></header>
    <main className="content">{offline
      ? <div className="panel connection-error"><p role="alert">The school workspace is unavailable.</p><button className="button" onClick={() => setAttempt(value => value + 1)}>Retry connection</button></div>
      : <WorkspaceSkeleton label="Checking staff session" />}</main>
    <SchoolFooter />
  </div>;

  if (restricted) return <div className="center-page">
    <h1>Access restricted</h1><p>This page is not available for your account.</p><Link href="/dashboard" className="button">Back to dashboard</Link>
  </div>;

  const school = schoolName ?? SCHOOL_NAME;
  const closeMenu = () => menu.current?.close();

  return <div className="app-layout">
    <a className="skip-link" href="#main-content">Skip to content</a>
    <header className="school-masthead">
      <button className="mobile-nav-toggle" type="button" aria-label="Open navigation" aria-haspopup="dialog" onClick={() => menu.current?.showModal()}>☰</button>
      <Link href="/dashboard" prefetch={false} className="masthead-home"><SchoolBrand name={school} /></Link>
      <div className="top-actions">
        {sessionName && <span className="masthead-session">{sessionName}</span>}
        <span className="user-pill"><span><strong>{user.name}</strong><small>{roleLabel(user.role)}</small></span></span>
        <button className="logout-link masthead-logout" type="button" onClick={() => void logout()}>Sign out</button>
      </div>
    </header>
    <div className="app-body">
      <aside className="sidebar">
        <nav aria-label="Staff navigation"><StaffNavigation role={user.role} current={protectedLink?.href} /></nav>
      </aside>
      <dialog ref={menu} className="mobile-menu" aria-labelledby="mobile-navigation-title">
        <div className="mobile-menu-header">
          <strong id="mobile-navigation-title">Staff menu</strong>
          <button className="button secondary" type="button" aria-label="Close navigation" onClick={closeMenu}>Close</button>
        </div>
        {sessionName && <div className="mobile-session">Academic session {sessionName}</div>}
        <nav aria-label="Mobile navigation"><StaffNavigation role={user.role} current={protectedLink?.href} onNavigate={closeMenu} /></nav>
        <button className="button secondary" type="button" onClick={() => void logout()}>Sign out</button>
      </dialog>
      <div className="main-area">
        <main id="main-content" className="content" tabIndex={-1}>
          <div className="workspace-status">
            <span className="demo-banner">Demo workspace. Use sample records only.</span>
            {user.role !== 'TEACHER' && <ApprovalNotification />}
          </div>
          <StaffContext.Provider value={user}>{children}</StaffContext.Provider>
        </main>
        <SchoolFooter school={school} />
      </div>
    </div>
  </div>;
}

function ApprovalNotification() {
  const [count, setCount] = useState<number | null>(null);
  useEffect(() => {
    let active = true;
    const refresh = () => { api<{ total: number }>('/finance/requests?status=REQUESTED&page=1&limit=1').then(r => { if (active) setCount(r.total); }).catch(() => { if (active) setCount(null); }); };
    refresh(); const timer = window.setInterval(refresh, 60_000);
    window.addEventListener('finance-requests-changed', refresh);
    return () => { active = false; clearInterval(timer); window.removeEventListener('finance-requests-changed', refresh); };
  }, []);
  return <p className="approval-notification"><Link className="text-link" href="/finance/requests">Approval inbox{count === null ? '' : ` (${count})`}</Link></p>;
}

function roleLabel(role?: Role) { return role ? role[0] + role.slice(1).toLowerCase() : 'Loading'; }

export function PageHeader({ title, description, action }: { eyebrow?: string; title: string; description?: string; action?: ReactNode }) {
  useEffect(() => { document.title = title + ' | ' + SCHOOL_NAME; }, [title]);
  return <div className="page-header">
    <div><h1>{title}</h1>{description && <p>{description}</p>}</div>
    {action && <div className="page-header-action">{action}</div>}
  </div>;
}

export function StatCard({ label, value, detail, tone = 'blue' }: { label: string; value: string | number; detail: string; tone?: string }) {
  return <div className={'stat-card stat-' + tone}>
    <span>{label}</span>{value === '…' ? <span className="skeleton-value" role="status"><span className="sr-only">Loading {label.toLowerCase()}</span></span> : <strong>{value}</strong>}<small>{detail}</small>
  </div>;
}

export function EmptyState({ title, detail }: { title: string; detail: string }) {
  return <div className="empty-state"><strong>{title}</strong><p>{detail}</p></div>;
}

export function StatusBadge({ status }: { status: string }) { return <span className={`status-badge status-${status.toLowerCase().replaceAll('_', '-')}`}>{status.replaceAll('_', ' ')}</span>; }
