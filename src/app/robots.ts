import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/admin/', '/checkout/'], // صفحاتی که نباید تو گوگل بیان
    },
    sitemap: 'https://lotusstone.ir/sitemap.xml', // بعداً دامنه اصلی رو اینجا بذار
  };
}
