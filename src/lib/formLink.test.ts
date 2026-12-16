import { describe, expect, it } from 'vitest';

import { checkRewuuFormLink, formLinkErrorMessage } from './formLink';

describe('checkRewuuFormLink', () => {
  it('accepts published Rewuu feedback form and event links', () => {
    expect(checkRewuuFormLink('https://rewuu.com/f/delivery')).toEqual({
      ok: true,
      url: 'https://rewuu.com/f/delivery',
    });
    expect(checkRewuuFormLink('https://www.rewuu.com/f/abc-123_x')).toEqual({
      ok: true,
      url: 'https://www.rewuu.com/f/abc-123_x',
    });
    expect(checkRewuuFormLink('https://rewuu.com/e/launch-night')).toEqual({
      ok: true,
      url: 'https://rewuu.com/e/launch-night',
    });
    expect(checkRewuuFormLink('  https://rewuu.com/f/delivery/  ')).toEqual({
      ok: true,
      url: 'https://rewuu.com/f/delivery/',
    });
    expect(
      checkRewuuFormLink('https://rewuu.com/f/delivery?source=stripe#feedback')
    ).toEqual({
      ok: true,
      url: 'https://rewuu.com/f/delivery?source=stripe#feedback',
    });
  });

  it('rejects empty input', () => {
    expect(checkRewuuFormLink('')).toEqual({ ok: false, reason: 'empty' });
    expect(checkRewuuFormLink('   ')).toEqual({ ok: false, reason: 'empty' });
  });

  it('rejects links that are not full HTTPS links', () => {
    for (const value of [
      'not a link',
      'rewuu.com/f/delivery',
      'http://rewuu.com/f/delivery',
      'https://user:secret@rewuu.com/f/delivery',
      'javascript:alert(1)',
    ]) {
      expect(checkRewuuFormLink(value)).toEqual({ ok: false, reason: 'invalid' });
    }
  });

  it('rejects links outside rewuu.com', () => {
    for (const value of [
      'https://example.com/f/delivery',
      'https://rewuu.com.example.com/f/delivery',
      'https://example.com/?next=https://rewuu.com/f/delivery',
      'https://rewuu.evil/f/delivery',
    ]) {
      expect(checkRewuuFormLink(value)).toEqual({ ok: false, reason: 'not-rewuu' });
    }
  });

  it('rejects rewuu.com links that are not form links', () => {
    for (const value of [
      'https://rewuu.com/',
      'https://rewuu.com/pricing',
      'https://rewuu.com/f/',
      'https://rewuu.com/f/delivery/extra',
      'https://rewuu.com/forms/delivery',
    ]) {
      expect(checkRewuuFormLink(value)).toEqual({ ok: false, reason: 'not-form' });
    }
  });
});

describe('formLinkErrorMessage', () => {
  it('only shows a message when the input has a problem', () => {
    expect(
      formLinkErrorMessage({ ok: true, url: 'https://rewuu.com/f/x' })
    ).toBeUndefined();
    expect(formLinkErrorMessage({ ok: false, reason: 'empty' })).toBeUndefined();
    expect(formLinkErrorMessage({ ok: false, reason: 'invalid' })).toMatch(/https/);
    expect(formLinkErrorMessage({ ok: false, reason: 'not-rewuu' })).toMatch(
      /rewuu\.com/
    );
    expect(formLinkErrorMessage({ ok: false, reason: 'not-form' })).toMatch(
      /feedback form link/
    );
  });
});
