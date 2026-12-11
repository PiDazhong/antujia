/**
 * 电话号码处理 —— 站内电话来自码表（aboutus 模块），形如 "9660539342342"
 * 这种写法把沙特本地号的前导 0 留在了国家码后面，直接拼 tel: 会拨不通，
 * 所以统一规范成 E.164（+966539342342）。
 */

// 沙特国家码
const COUNTRY_CODE = '966';

/**
 * 归一化为 E.164 格式，失败返回空串
 * 支持：9660539342342 / +966539342342 / 0539342342 / 00966539342342
 */
export const normalizePhone = (raw) => {
  if (!raw) return '';
  const digits = String(raw).replace(/[^\d]/g, '');
  if (!digits) return '';

  // 00 开头的国际前缀
  if (digits.startsWith('00')) return `+${digits.slice(2)}`;

  if (digits.startsWith(COUNTRY_CODE)) {
    // 国家码后面误留的本地 0 要去掉（9660 539342342 → 966 539342342）
    const rest = digits.slice(COUNTRY_CODE.length).replace(/^0+/, '');
    return rest ? `+${COUNTRY_CODE}${rest}` : '';
  }

  // 本地格式 05XXXXXXXX
  if (digits.startsWith('0')) return `+${COUNTRY_CODE}${digits.replace(/^0+/, '')}`;

  return `+${digits}`;
};

/** 生成可点击的 tel: 链接；号码无效时返回空串（调用方退化为纯文本） */
export const toTelHref = (raw) => {
  const normalized = normalizePhone(raw);
  return normalized ? `tel:${normalized}` : '';
};
