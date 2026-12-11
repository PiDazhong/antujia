import {
  SITE_URL,
  SITE_NAME,
  SITE_DESCRIPTION,
  OG_IMAGE,
  absoluteUrl,
  CONTACT,
} from '../config/seo';

/**
 * 结构化数据（JSON-LD）—— 帮助 Google 建立实体认知，有机会出富媒体结果
 * 类型：FurnitureStore（LocalBusiness 子类）+ WebSite
 * 注意：电话、门牌号等未确认的信息一律不编造，避免与 Google Business Profile 冲突
 */
export default function StructuredData() {
  const data = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'FurnitureStore',
        '@id': `${SITE_URL}/#organization`,
        name: SITE_NAME,
        alternateName: 'Damons Home Riyadh',
        url: SITE_URL,
        logo: absoluteUrl('/damons.png'),
        image: absoluteUrl(OG_IMAGE),
        description: SITE_DESCRIPTION,
        // 电话/地址是本地搜索（"furniture Riyadh"）最关键的实体信号
        telephone: CONTACT.telephone,
        address: {
          '@type': 'PostalAddress',
          streetAddress: CONTACT.streetAddress,
          addressLocality: CONTACT.addressLocality,
          postalCode: CONTACT.postalCode,
          addressCountry: CONTACT.addressCountry,
        },
        contactPoint: {
          '@type': 'ContactPoint',
          telephone: CONTACT.telephone,
          contactType: 'customer service',
          areaServed: 'SA',
          availableLanguage: ['ar', 'en'],
        },
        areaServed: {
          '@type': 'Country',
          name: 'المملكة العربية السعودية',
        },
        knowsLanguage: ['ar', 'en'],
        // 主营品类（对应首页的产品分类）
        department: [
          { '@type': 'FurnitureStore', name: 'خزائن المطبخ' },
          { '@type': 'FurnitureStore', name: 'أنظمة ألواح الجدران' },
          { '@type': 'FurnitureStore', name: 'الأبواب الداخلية' },
          { '@type': 'FurnitureStore', name: 'أثاث الحمام' },
          { '@type': 'FurnitureStore', name: 'الأثاث المنجد' },
        ],
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: SITE_URL,
        name: SITE_NAME,
        description: SITE_DESCRIPTION,
        inLanguage: 'ar',
        publisher: { '@id': `${SITE_URL}/#organization` },
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      // JSON.stringify 已保证内容安全，无需转义
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
