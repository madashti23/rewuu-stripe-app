export const REWUU_WEBSITE_URL = 'https://rewuu.com';
export const REWUU_CREATE_FORM_URL = 'https://rewuu.com/get-started';

export type FormLinkReason = 'empty' | 'invalid' | 'not-rewuu' | 'not-form';

export type FormLinkCheck =
  { ok: true; url: string } | { ok: false; reason: FormLinkReason };

const REWUU_HOSTS = new Set(['rewuu.com', 'www.rewuu.com']);
const FORM_PATH = /^\/(?:f|e)\/[A-Za-z0-9_-]+$/;

/**
 * Accept only published Rewuu feedback form links (or event links), for example
 * https://rewuu.com/f/delivery. Anything else is rejected before it is opened
 * or copied.
 */
export function checkRewuuFormLink(raw: string): FormLinkCheck {
  const value = raw.trim();
  if (!value) return { ok: false, reason: 'empty' };

  let parsed: URL;
  try {
    parsed = new URL(value);
  } catch {
    return { ok: false, reason: 'invalid' };
  }

  if (parsed.protocol !== 'https:' || parsed.username || parsed.password) {
    return { ok: false, reason: 'invalid' };
  }

  if (!REWUU_HOSTS.has(parsed.hostname.toLowerCase())) {
    return { ok: false, reason: 'not-rewuu' };
  }

  const pathname = parsed.pathname.replace(/\/+$/, '');
  if (!FORM_PATH.test(pathname)) {
    return { ok: false, reason: 'not-form' };
  }

  return { ok: true, url: value };
}

export function formLinkErrorMessage(check: FormLinkCheck): string | undefined {
  if (check.ok) return undefined;
  switch (check.reason) {
    case 'empty':
      return undefined;
    case 'invalid':
      return 'Enter a full https:// link.';
    case 'not-rewuu':
      return 'Use a link on rewuu.com, like https://rewuu.com/f/your-form';
    case 'not-form':
      return 'Use a Rewuu feedback form link like https://rewuu.com/f/your-form';
  }
}
