export const SCHOOL_NAME = 'P DAV Public School';
export const PORTAL_DESCRIPTION = 'Staff portal for P DAV Public School. Authorized staff can access admissions, academics, attendance, and school accounts.';

export function publicPortalOrigin() {
  const configured = process.env.PUBLIC_PORTAL_URL;
  if (!configured) return undefined;
  try {
    const url = new URL(configured);
    if (url.protocol === 'https:' && !url.username && !url.password) return url.origin;
  } catch {
    return undefined;
  }
  return undefined;
}
