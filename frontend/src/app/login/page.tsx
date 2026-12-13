'use client';
import { FormEvent, useState } from 'react';
import { AuthLayout } from '@/components/SchoolBrand';
import { login } from '@/lib/api';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  async function submit(event: FormEvent) {
    event.preventDefault(); setLoading(true); setError('');
    try { const result = await login(email, password); window.location.href = result.user.mustChangePassword ? '/change-password' : '/dashboard'; }
    catch (e) { setError(e instanceof Error ? e.message : 'Unable to sign in'); }
    finally { setLoading(false); }
  }
  return <AuthLayout>
    <section className="login-card" aria-labelledby="sign-in-heading">
      <h1 id="sign-in-heading">Welcome back</h1>
      <p>Sign in with your school staff account.</p>
      {error && <div className="notice error" role="alert">{error}</div>}
      <form className="login-form" onSubmit={submit}>
        <div className="form-field"><label htmlFor="email">Email address</label><input className="input" id="email" type="email" value={email} onChange={e => setEmail(e.target.value)} autoComplete="username" required /></div>
        <div className="form-field"><label htmlFor="password">Password</label><input className="input" id="password" type="password" value={password} onChange={e => setPassword(e.target.value)} autoComplete="current-password" required /></div>
        <button className="button" disabled={loading}>{loading ? 'Signing in…' : 'Sign in securely'}</button>
      </form><p className="login-help">For a password reset, contact your school administrator.</p>
    </section>
  </AuthLayout>;
}
