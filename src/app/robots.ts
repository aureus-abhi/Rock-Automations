import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/blast', '/api/', '/client/', '/professional/dashboard'],
      },
    ],
    sitemap: 'https://www.rockautomations.in/sitemap.xml',
  };
}
