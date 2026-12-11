/**
 * 电话链接处理
 * 号码按后台码表原样展示（9660539342342），这里只负责把它变成可点击的 tel: 链接，
 * 不做任何位数改写 —— 业务方确认以原号码为准。
 *
 * 已知情况：号码中 966 后面保留了本地号的前导 0，标准 E.164 写法应去掉该 0，
 * 因此少数手机的拨号器可能拨不通。如需修正，只改这里与 config/seo.js 的 CONTACT，
 * 展示层无需改动。
 */
export const toTelHref = (raw) => {
  if (!raw) return '';
  const digits = String(raw).replace(/[^\d]/g, '');
  if (!digits) return '';
  return `tel:+${digits}`;
};
