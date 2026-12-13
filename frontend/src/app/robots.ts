import type { MetadataRoute } from 'next';
import { publicPortalOrigin } from '@/lib/site';

export default function robots(): MetadataRoute.Robots {
  const origin = publicPortalOrigin();
  return {
    rules: { userAgent: '*', disallow: origin ? '/api/' : '/' },
    ...(origin ? { sitemap: new URL('/sitemap.xml', origin).href } : {}),
  };
}
