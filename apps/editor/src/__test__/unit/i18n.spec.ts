import { I18n } from '@/i18n/i18n';

describe('i18n', () => {
  let i18n: I18n;

  beforeEach(() => {
    i18n = new I18n();
    i18n.setLanguage('en-US', { Bold: 'Bold' });
    i18n.setLanguage('de-DE', { Bold: 'Fett' });
  });

  it('returns the text of the current language', () => {
    i18n.setCode('de-DE');

    expect(i18n.get('Bold')).toBe('Fett');
  });

  // nhn/tui.editor#3255
  it('falls back to English, then to the key, instead of throwing', () => {
    i18n.setLanguage('de-DE', { Italic: 'Kursiv' });
    i18n.setCode('de-DE');

    expect(i18n.get('Bold')).toBe('Fett');
    i18n.setLanguage('de-DE', {});
    expect(i18n.get('OK')).toBe('OK');
  });

  it('falls back to English when the current language misses a key', () => {
    i18n.setLanguage('it-IT', { Italic: 'Corsivo' });
    i18n.setCode('it-IT');

    expect(i18n.get('Bold')).toBe('Bold');
  });
});
