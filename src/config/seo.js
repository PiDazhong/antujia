/**
 * SEO 统一配置 —— layout / sitemap / robots / 结构化数据共用
 * 生产域名：https://damons-home.damons.sa
 * 如需换域名，只改环境变量 NEXT_PUBLIC_SITE_URL，无需改代码
 */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || 'https://damons-home.damons.sa'
).replace(/\/$/, '');

export const SITE_NAME = 'Damons Home';

// 站点主题：沙特利雅得的定制家具/全屋定制（阿拉伯语为主语言）
export const SITE_TITLE = 'أثاث مخصص حسب الطلب في الرياض | Damons Home';

export const SITE_DESCRIPTION =
  'Damons Home متخصصة في تصنيع الأثاث المخصص حسب الطلب في الرياض: خزائن المطبخ، أنظمة ألواح الجدران، الأبواب الداخلية، أثاث الحمام والأثاث المنجد. خبرة تتجاوز 15 عامًا، قاعدة تصنيع بمساحة 50,000 م²، وتوصيل لجميع أنحاء المملكة.';

export const SITE_KEYWORDS = [
  'أثاث مخصص',
  'أثاث حسب الطلب الرياض',
  'خزائن المطبخ',
  'أنظمة ألواح الجدران',
  'أبواب داخلية',
  'أثاث الحمام',
  'الأثاث المنجد',
  'تصميم داخلي الرياض',
  'مصنع أثاث الرياض',
  'custom furniture Riyadh',
  'bespoke furniture Saudi Arabia',
  'kitchen cabinets Riyadh',
];

// OG / Twitter 分享图（1668x590，位于 public/）
export const OG_IMAGE = '/damons.png';

// Google Search Console 验证码：填环境变量即可自动注入 meta 标签
export const GOOGLE_SITE_VERIFICATION =
  process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || '';

export const absoluteUrl = (path = '/') => `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`;

/**
 * 联系方式（NAP：名称/地址/电话）—— 取自后台 aboutus 模块，必须与 Google Business Profile 完全一致
 * 注意：后台码表里的电话写成了 9660539342342（国家码后多留了本地 0），
 * 这里用标准的 E.164 +966539342342；建议后台也改成一致写法，避免 NAP 不统一
 */
export const CONTACT = {
  telephone: '+966539342342',
  telephoneDisplay: '+966 53 934 2342',
  streetAddress: 'العليا',
  streetAddressEn: 'Olaya',
  addressLocality: 'الرياض',
  postalCode: '12244',
  addressCountry: 'SA',
  whatsapp: 'https://wa.me/message/QHEJENZO75UKO1',
};

