import { MetadataRoute } from 'next';
import { supabase } from '../lib/supabase';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://lotusstone.ir'; // بعداً دامنه اصلی رو بذار

  // ۱. صفحات ثابت
  const staticRoutes = [
    { url: `${baseUrl}`, lastModified: new Date(), changeFrequency: 'daily' as const, priority: 1 },
    { url: `${baseUrl}/products`, lastModified: new Date(), changeFrequency: 'daily' as const, priority: 0.9 },
    { url: `${baseUrl}/services`, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 0.8 },
    { url: `${baseUrl}/blog`, lastModified: new Date(), changeFrequency: 'daily' as const, priority: 0.8 },
    { url: `${baseUrl}/about`, lastModified: new Date(), changeFrequency: 'monthly' as const, priority: 0.5 },
    { url: `${baseUrl}/contact`, lastModified: new Date(), changeFrequency: 'monthly' as const, priority: 0.5 },
  ];

  // ۲. گرفتن محصولات از دیتابیس
  const { data: products } = await supabase.from('products').select('id, created_at');
  const productRoutes = (products || []).map((p) => ({
    url: `${baseUrl}/products/${p.id}`,
    lastModified: new Date(p.created_at),
    changeFrequency: 'weekly' as const,
    priority: 0.8,
  }));

  // ۳. گرفتن خدمات از دیتابیس
  const { data: services } = await supabase.from('services').select('slug, created_at');
  const serviceRoutes = (services || []).map((s) => ({
    url: `${baseUrl}/services/${s.slug}`,
    lastModified: new Date(s.created_at),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  // ۴. گرفتن مقالات از دیتابیس
  const { data: posts } = await supabase.from('posts').select('slug, created_at');
  const postRoutes = (posts || []).map((p) => ({
    url: `${baseUrl}/blog/${p.slug}`,
    lastModified: new Date(p.created_at),
    changeFrequency: 'weekly' as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...productRoutes, ...serviceRoutes, ...postRoutes];
}
