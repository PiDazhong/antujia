import { SITE_URL } from '../config/seo';

/**
 * 生成 /robots.txt
 * 注意：当前线上 robots.txt 由 Cloudflare 托管内容覆盖（含 AI 爬虫屏蔽规则），
 * 本文件在关闭 Cloudflare「托管 robots.txt」后才会生效；
 * 无论哪种情况，Sitemap 地址都建议在 Search Console 里手动提交一次。
 */
export default function robots() {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        // 后台管理页不参与索引（页面本身也带了 noindex 兜底）
        disallow: ['/manage', '/manage/'],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
