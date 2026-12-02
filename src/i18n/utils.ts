import { DEFAULT_LOCALE, UI_STRINGS, type Locale, type LocalizedText } from './ui';

export function getUi(locale: Locale) {
  return UI_STRINGS[locale];
}

export function pickText(text: LocalizedText, locale: Locale): string {
  return text[locale];
}

/**
 * 统一拼接 BASE_URL，确保根路径 (<username>.github.io) 与子路径仓库 (<username>.github.io/<repo>) 均正常工作。
 */
export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base.slice(0, -1) : base;
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  return `${normalizedBase}${normalizedPath}` || '/';
}

/**
 * 根据语言生成对应路由：
 * - en: /publications/
 * - zh: /zh/publications/
 */
export function localizedPath(locale: Locale, route: string): string {
  const clean = route.replace(/^\/+|\/+$/g, '');
  if (locale === DEFAULT_LOCALE) {
    return withBase(clean ? `/${clean}/` : '/');
  }
  return withBase(clean ? `/${locale}/${clean}/` : `/${locale}/`);
}

/**
 * 将当前 URL 路径切换到另一语言对应的页面路径。
 */
export function getSwitchLocalePath(currentPathname: string, currentLocale: Locale, explicitAlternate?: string): string {
  if (explicitAlternate) {
    return withBase(explicitAlternate);
  }
  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base.slice(0, -1) : base;

  let stripped = currentPathname;
  if (normalizedBase && stripped.startsWith(normalizedBase)) {
    stripped = stripped.slice(normalizedBase.length) || '/';
  }

  if (currentLocale === 'zh') {
    const enPath = stripped.replace(/^\/zh(\/|$)/, '/');
    return withBase(enPath || '/');
  }

  const normalized = stripped.startsWith('/') ? stripped : `/${stripped}`;
  return withBase(`/zh${normalized === '/' ? '/' : normalized}`);
}
