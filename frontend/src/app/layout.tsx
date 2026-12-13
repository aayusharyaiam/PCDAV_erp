import type { Metadata } from 'next';
import { publicPortalOrigin, SCHOOL_NAME } from '@/lib/site';
import './globals.css';

const origin = publicPortalOrigin();

export const metadata: Metadata = {
  title: { default: 'Staff portal | ' + SCHOOL_NAME, template: '%s | ' + SCHOOL_NAME },
  applicationName: SCHOOL_NAME + ' Staff Portal',
  ...(origin ? { metadataBase: new URL(origin) } : {}),
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en-IN"><body>{children}</body></html>;
}
