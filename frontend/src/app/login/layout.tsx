import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { PORTAL_DESCRIPTION, publicPortalOrigin, SCHOOL_NAME } from '@/lib/site';

const origin = publicPortalOrigin();
const canonical = origin ? new URL('/login', origin).href : undefined;

export const metadata: Metadata = {
  title: 'Staff sign-in',
  description: PORTAL_DESCRIPTION,
  robots: { index: Boolean(canonical), follow: false },
  alternates: canonical ? { canonical } : undefined,
  openGraph: {
    type: 'website',
    title: 'Staff sign-in | ' + SCHOOL_NAME,
    description: PORTAL_DESCRIPTION,
    url: canonical,
    siteName: SCHOOL_NAME,
    locale: 'en_IN',
  },
};

export default function LoginLayout({ children }: { children: ReactNode }) {
  return children;
}
