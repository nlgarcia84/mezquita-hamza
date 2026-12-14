export type Locale = "ca" | "es" | "ar";
export type TextDirection = "ltr" | "rtl";

export interface LocaleConfig {
  label: string;
  direction: TextDirection;
  prefix: string;
  hreflang: string;
  ogLocale: string;
}

export interface NavDictionary {
  home: string;
  about: string;
  prayerTimes: string;
  activities: string;
  contact: string;
  donations: string;
  blog: string;
  communitySince: string;
  location: string;
  mainNavigation: string;
  mobileNavigation: string;
  logoLabel: string;
  openMenu: string;
  closeMenu: string;
}

export interface FooterDictionary {
  navigation: string;
  findUs: string;
  address: string;
  mapsCta: string;
  campaignTitle: string;
  campaignDescription: string;
  campaignCta: string;
  brandDescription: string;
  legalComingSoon: string;
  rightsReserved: string;
  developerCredit: string;
}

export interface HomeDictionary {
  metaTitle: string;
  metaDescription: string;
  hero: {
    eyebrow: string;
    titleBefore: string;
    titleEmphasis: string;
    description: string;
    donateCta: string;
    historyCta: string;
    imageAlt: string;
  };
  fundraising: {
    eyebrow: string;
    title: string;
    description: string;
    totalRaised: string;
    progressLabel: string;
    goal: string;
    remaining: string;
    donateCta: string;
    updatedPrefix: string;
    progressAriaLabel: string;
    progressAriaSuffix: string;
  };
}

export interface CountdownDictionary {
  label: string;
  days: string;
  hours: string;
  minutes: string;
  seconds: string;
  expired: string;
}

export interface AboutDictionary {
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  title: string;
  originsEyebrow: string;
  originsTitle: string;
  originsParagraphs: string[];
  originsNote: string;
  imageAlt: string;
  imageCaption: string;
  timelineEyebrow: string;
  timelineTitle: string;
  identityEyebrow: string;
  identityTitle: string;
  futureEyebrow: string;
  futureTitle: string;
  futureParagraphs: string[];
  futureCta: string;
}

export interface InstitutionalPageDictionary {
  metaTitle: string;
  metaDescription: string;
  headerTitle: string;
  headerDescription: string;
  statusLabel: string;
  statusTitle: string;
  statusDescription: string;
}

export interface PrayerTimesDictionary {
  title: string;
  description: string;
  fallback: string;
}

export interface ContactDictionary extends InstitutionalPageDictionary {
  locationEyebrow: string;
  futureFormNote: string;
}

export interface DonationsDictionary {
  metaTitle: string;
  metaDescription: string;
  headerTitle: string;
  onlineEyebrow: string;
  onlineTitle: string;
  onlineDescription: string;
  onlineCta: string;
  bankEyebrow: string;
  bankTitle: string;
  bankLabels: {
    bank: string;
    accountHolder: string;
    iban: string;
    bic: string;
    reference: string;
  };
  copyIban: string;
  copiedIban: string;
  copyError: string;
  copyManual: string;
}

export interface BlogDictionary {
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  title: string;
  description: string;
  articlesLabel: string;
  emptyEyebrow: string;
  emptyTitle: string;
  emptyDescription: string;
  readArticle: string;
  readArticleAria: string;
  by: string;
  backToBlog: string;
}

export interface Dictionary {
  common: {
    languageSelector: string;
    unavailableLanguage: string;
    backToTop: string;
  };
  nav: NavDictionary;
  footer: FooterDictionary;
  home: HomeDictionary;
  countdown: CountdownDictionary;
  prayerTimes: PrayerTimesDictionary;
  about: AboutDictionary;
  schedules: InstitutionalPageDictionary;
  activities: InstitutionalPageDictionary;
  contact: ContactDictionary;
  donations: DonationsDictionary;
  blog: BlogDictionary;
}
