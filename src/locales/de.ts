import type { LocaleBundle } from './types'

export const de: LocaleBundle = {
  code: 'de',
  nativeName: 'Deutsch',
  shortName: 'DE',
  hreflangs: ['de', 'de-DE'],
  dictionary: {
    htmlLang: 'de',
    brand: 'TaurusXin Tools',
    title: 'Weihnachtsmütze auf Avatar setzen',
    heroSubtitle:
      'Kostenloser Online-Weihnachtsmützen-Generator — 35 HD-Nikolausmützen, 100 % lokale Bearbeitung im Browser für volle Privatsphäre und HD-Download ohne Wasserzeichen.',
    nav: {
      languageMenuLabel: 'Sprache wechseln',
      blog: 'Blog besuchen',
      themeSystem: 'System',
      themeLight: 'Hell',
      themeDark: 'Dunkel',
    },
    steps: {
      selectImage: '1. Foto hochladen',
      selectHat: '2. Weihnachtsmütze wählen',
      previewAndAdjust: 'Vorschau & Anpassen',
      download: '3. HD-Avatar speichern',
    },
    upload: {
      placeholder: 'Klicken zum Hochladen, Bild hierher ziehen oder mit Strg+V einfügen',
      button: 'Bild wählen',
      changeButton: 'Bild ändern',
      dropHint: 'Bild hier ablegen, um zu starten',
      supportHint:
        'Unterstützt PNG, JPG, WebP und GIF. Dein Foto bleibt zu 100 % auf deinem Gerät und wird nie hochgeladen.',
      invalidFile: 'Bitte wähle eine gültige Bilddatei (PNG, JPG, WebP).',
      processing: 'Bild wird verarbeitet...',
    },
    hats: {
      swipeHint: 'Klicken oder horizontal scrollen, um eine Mütze zu wählen',
      altPrefix: 'Weihnachtsmütze Design',
      selectedBadge: 'Aktiv',
      prev: 'Vorherige Mützen',
      next: 'Nächste Mützen',
      countLabel: 'HD-Motive',
    },
    toolbar: {
      flipH: 'Spiegeln',
      center: 'Zentrieren',
      addAnother: 'Weitere Mütze',
      deleteSelected: 'Entfernen',
      reset: 'Zurücksetzen',
      hint: 'Ziehen zum Verschieben · Ecken zum Skalieren · Oberer Griff zum Drehen',
      hatCount: 'Mützen im Bild',
    },
    export: {
      saveButton: 'Avatar erstellen & speichern',
      dialogTitle: 'Weihnachts-Avatar speichern',
      mobileHint: 'Tippe lange auf das Bild unten, um es in deiner Galerie zu speichern',
      desktopHint: 'Rechtsklick zum Speichern oder unten klicken für den direkten Download',
      downloadLocal: 'Bild herunterladen',
      formatLabel: 'Format',
      formatPng: 'PNG (Verlustfrei HD)',
      formatJpeg: 'JPG (Kompakt)',
      close: 'Schließen',
    },
    notice: {
      badge: 'Hinweis',
      text: '2026 wurde dieses Tool komplett erneuert und bietet dir jetzt ein noch flüssigeres Erlebnis. Vielen Dank für deine weitere Unterstützung!',
      goToBlog: 'Meinen Blog besuchen',
    },
    counter: {
      prefix: '',
      suffix: 'Weihnachts-Avatare erstellt',
      liveLabel: 'Live',
      createdPrefix: 'Weihnachts-Avatar #',
      createdSuffix: 'erstellt!',
    },
    howTo: {
      heading: 'In 3 Schritten zur Weihnachtsmütze auf dem Profilbild',
      subheading: 'Keine App, keine Anmeldung — in wenigen Sekunden bereit für die Feiertage',
      items: [
        {
          title: 'Avatar oder Foto hochladen',
          description:
            'Datei auswählen, per Drag-and-Drop hineinziehen oder mit Strg+V einfügen. Ideal für Porträts, Avatare und Haustierfotos.',
        },
        {
          title: 'Weihnachtsmütze wählen & anpassen',
          description:
            'Wähle aus 35 HD-Weihnachtsmützen, verschiebe, skaliere, drehe, spiegle oder füge mehrere Mützen für Gruppenfotos hinzu.',
        },
        {
          title: 'Ohne Wasserzeichen in HD speichern',
          description:
            'Als verlustfreies PNG oder kompaktes JPG exportieren — am PC per Klick, am Handy durch langes Drücken.',
        },
      ],
    },
    features: {
      heading: 'Warum unseren Weihnachtsmützen-Generator nutzen?',
      subheading: 'Schnell, gestochen scharf und absolut datenschutzfreundlich',
      items: [
        {
          title: '100 % Lokal & Privat',
          description:
            'Die gesamte Bildbearbeitung erfolgt lokal per HTML5 Canvas im Browser. Deine Fotos werden niemals an einen Server gesendet.',
          icon: 'shield',
        },
        {
          title: '35 Kuratierte HD-Weihnachtsmützen',
          description:
            'Von klassischen Nikolausmützen bis hin zu verspielten Illustrationen als transparente PNG-Sticker.',
          icon: 'sparkles',
        },
        {
          title: 'Mehrere Mützen für Gruppenfotos',
          description:
            'Mit „Weitere Mütze“ kannst du Freunden, Paaren und Haustieren gleichzeitig Mützen aufsetzen.',
          icon: 'layers',
        },
        {
          title: 'Kostenlos & Ohne Wasserzeichen',
          description:
            'Optimiert für Smartphone-Touchscreens und Desktop — komplett kostenlos und ohne Registrierung.',
          icon: 'smartphone',
        },
      ],
    },
    faq: {
      heading: 'Häufig gestellte Fragen (FAQ)',
      subheading: 'Alles rund um unseren Online-Weihnachtsmützen-Editor',
      items: [
        {
          question: 'Ist der Generator wirklich kostenlos und ohne Wasserzeichen?',
          answer: 'Ja, 100 % kostenlos, ohne Anmeldung und ohne jegliche Wasserzeichen.',
        },
        {
          question: 'Werden meine Bilder auf einen Server hochgeladen?',
          answer: 'Nein. Alle Schritte passieren ausschließlich lokal in deinem Webbrowser.',
        },
        {
          question: 'Wie speichere ich das Bild auf iPhone oder Android?',
          answer:
            'Tippe auf „Avatar erstellen & speichern“, halte das Vorschaubild gedrückt und wähle „In Fotos sichern“.',
        },
        {
          question: 'Kann ich mehrere Weihnachtsmützen auf ein Foto setzen?',
          answer: 'Ja, klicke einfach in der Werkzeugleiste auf „Weitere Mütze“, um zusätzliche Mützen hinzuzufügen.',
        },
      ],
    },
    footer: {
      privacyNote: '100 % lokale Verarbeitung im Browser — deine Bilder verlassen niemals dein Gerät',
      blogLink: 'TaurusXin Blog',
      icpNumber: '浙ICP备2022025362号-1',
    },
  },
  seo: {
    title: 'Weihnachtsmütze auf Foto setzen kostenlos 🎄 Avatar Generator | TaurusXin Tools',
    description:
      'Setze kostenlos eine Nikolausmütze auf dein Profilbild oder Foto. 35 HD-Mützen, mehrere Mützen für Gruppenfotos, 100 % privat im Browser und HD-Download ohne Wasserzeichen.',
    keywords: [
      'Weihnachtsmütze auf Foto setzen',
      'Nikolausmütze Profilbild',
      'Weihnachts Avatar erstellen',
      'Weihnachtsmütze Sticker online',
      'Christmas hat generator',
    ],
    ogTitle: 'Weihnachtsmütze auf Foto setzen 🎄 Kostenloser Generator',
    ogDescription: '35 HD-Weihnachtsmützen direkt im Browser hinzufügen. 100 % privat & ohne Wasserzeichen.',
    ogImage: '/og-image.jpg',
    ogImageAlt: 'Beispiel Weihnachtsmützen-Generator',
    twitterTitle: 'Weihnachtsmütze auf Foto setzen — Kostenlos Online',
    twitterDescription: 'Verleihe deinem Profilbild in Sekunden eine HD-Weihnachtsmütze, ganz ohne Wasserzeichen.',
    twitterImage: '/og-image.jpg',
    itempropName: 'Weihnachtsmütze auf Foto setzen',
    itempropDescription: 'Kostenloses Online-Tool für festliche Avatare mit HD-Weihnachtsmütze 🎄',
    itempropImage: '/wechat-share.jpg',
    ogLocale: 'de_DE',
    appName: 'Weihnachtsmützen-Generator',
    alternateName: 'Christmas Hat Generator',
    currency: 'EUR',
    inLanguage: 'de-DE',
  },
}
