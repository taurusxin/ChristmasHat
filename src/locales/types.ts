export type Locale = 'zh' | 'zh-tw' | 'en' | 'ja' | 'ko' | 'es' | 'fr' | 'de'

export interface FAQItem {
  question: string
  answer: string
}

export interface HowToStep {
  title: string
  description: string
}

export interface FeatureItem {
  title: string
  description: string
  icon: 'shield' | 'sparkles' | 'layers' | 'smartphone'
}

export interface Dictionary {
  htmlLang: string
  brand: string
  title: string
  heroSubtitle: string
  nav: {
    languageMenuLabel: string
    blog: string
    themeSystem: string
    themeLight: string
    themeDark: string
  }
  steps: {
    selectImage: string
    selectHat: string
    previewAndAdjust: string
    download: string
  }
  upload: {
    placeholder: string
    button: string
    changeButton: string
    dropHint: string
    supportHint: string
    invalidFile: string
    processing: string
  }
  hats: {
    swipeHint: string
    altPrefix: string
    selectedBadge: string
    prev: string
    next: string
    countLabel: string
  }
  toolbar: {
    flipH: string
    center: string
    addAnother: string
    deleteSelected: string
    reset: string
    hint: string
    hatCount: string
  }
  export: {
    saveButton: string
    dialogTitle: string
    mobileHint: string
    desktopHint: string
    downloadLocal: string
    formatLabel: string
    formatPng: string
    formatJpeg: string
    close: string
  }
  notice: {
    badge: string
    text: string
    goToBlog: string
  }
  counter: {
    prefix: string
    suffix: string
    liveLabel: string
    createdPrefix: string
    createdSuffix: string
  }
  howTo: {
    heading: string
    subheading: string
    items: HowToStep[]
  }
  features: {
    heading: string
    subheading: string
    items: FeatureItem[]
  }
  faq: {
    heading: string
    subheading: string
    items: FAQItem[]
  }
  footer: {
    privacyNote: string
    blogLink: string
    icpNumber: string
  }
}

export interface LocaleSEO {
  title: string
  description: string
  keywords: string[]
  ogTitle: string
  ogDescription: string
  ogImage: string
  ogImageAlt: string
  twitterTitle: string
  twitterDescription: string
  twitterImage: string
  itempropName: string
  itempropDescription: string
  itempropImage: string
  ogLocale: string
  appName: string
  alternateName: string
  currency: string
  inLanguage: string
}

export interface LocaleBundle {
  code: Locale
  nativeName: string
  shortName: string
  hreflangs: readonly string[]
  dictionary: Dictionary
  seo: LocaleSEO
}
