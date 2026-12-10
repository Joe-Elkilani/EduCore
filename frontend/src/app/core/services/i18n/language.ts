import { TranslateService } from '@ngx-translate/core';
import { computed, DOCUMENT, effect, inject, Service, signal } from '@angular/core';
export type Lang = 'ar' | 'en';
const STORAGE_KEY = 'madrak.lang';
export const LANG_CONFIG: Record<Lang, { dir: 'rtl' | 'ltr'; locale: string }> = {
  ar: { dir: 'rtl', locale: 'ar-EG-u-nu-latn' },
  en: { dir: 'ltr', locale: 'en-US' },
};

export const DEFAULT_LANG: Lang = 'ar';
@Service()
export class Language {
  private readonly translate = inject(TranslateService);
  private readonly doc = inject(DOCUMENT);

  readonly lang = signal<Lang>(this.readStored());
  readonly dir = computed(() => LANG_CONFIG[this.lang()].dir);
  readonly locale = computed(() => LANG_CONFIG[this.lang()].locale);

  constructor() {
    effect(() => {
      const lang = this.lang();
      const { dir } = LANG_CONFIG[lang];
      this.translate.use(lang);
      this.doc.documentElement.lang = lang;
      this.doc.documentElement.dir = dir;
      this.store(lang);
    });
  }

  set(lang: Lang): void {
    this.lang.set(lang);
  }

  toggle(): void {
    this.lang.update((l) => (l === 'ar' ? 'en' : 'ar'));
  }

  private readStored(): Lang {
    try {
      const v = localStorage.getItem(STORAGE_KEY);
      return v === 'ar' || v === 'en' ? v : DEFAULT_LANG;
    } catch {
      return DEFAULT_LANG;
    }
  }

  private store(lang: Lang): void {
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {}
  }
}
