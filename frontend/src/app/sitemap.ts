import type { MetadataRoute } from 'next';
import { publicPortalOrigin } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = publicPortalOrigin();
  return origin ? [{ url: new URL('/login', origin).href }] : [];
}
