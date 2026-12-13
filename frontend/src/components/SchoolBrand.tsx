import type { ReactNode } from 'react';

import { SCHOOL_NAME } from '@/lib/site';

export { SCHOOL_NAME };

export function SchoolBrand({ name = SCHOOL_NAME }: { name?: string }) {
  return <div className="school-brand">
    <span className="school-monogram" aria-hidden="true">DAV</span>
    <span><strong>{name}</strong><small>Staff portal</small></span>
  </div>;
}

export function SchoolFooter({ school = SCHOOL_NAME, children }: { school?: string; children?: ReactNode }) {
  return <footer className="school-footer">
    <span>{school}</span>
    <span>{children ?? 'Staff support is available through the school office.'}</span>
  </footer>;
}

export function AuthLayout({ children }: { children: ReactNode }) {
  return <div className="auth-layout">
    <header className="school-masthead"><SchoolBrand /></header>
    <main className="auth-content">{children}</main>
    <SchoolFooter />
  </div>;
}
