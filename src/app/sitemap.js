import { SITE_URL } from '../config/seo';

/**
 * 生成 /sitemap.xml —— 目前站点只有首页和隐私页需要被收录
 * /manage 是后台，已用 meta robots noindex 排除，不进 sitemap
 * Next.js 会自动在构建时输出为静态 /sitemap.xml
 */
export default function sitemap() {
  const now = new Date();
  return [
    {
      url: `${SITE_URL}/`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: `${SITE_URL}/privacy`,
      lastModified: now,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
  ];
}
