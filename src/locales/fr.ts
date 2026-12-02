import type { LocaleBundle } from './types'

export const fr: LocaleBundle = {
  code: 'fr',
  nativeName: 'Français',
  shortName: 'FR',
  hreflangs: ['fr', 'fr-FR'],
  dictionary: {
    htmlLang: 'fr',
    brand: 'TaurusXin Tools',
    title: 'Ajouter un Bonnet de Noël à un Avatar',
    heroSubtitle:
      'Outil gratuit en ligne pour ajouter un bonnet de Père Noël — 35 stickers HD, traitement 100 % local dans votre navigateur et téléchargement haute définition sans filigrane.',
    nav: {
      languageMenuLabel: 'Changer de langue',
      blog: 'Visiter le Blog',
      themeSystem: 'Système',
      themeLight: 'Clair',
      themeDark: 'Sombre',
    },
    steps: {
      selectImage: '1. Importer votre Photo',
      selectHat: '2. Choisir un Bonnet de Noël',
      previewAndAdjust: 'Aperçu et Ajustement',
      download: '3. Télécharger en HD',
    },
    upload: {
      placeholder: 'Cliquez pour importer, glissez-déposez une image ou collez avec Ctrl+V',
      button: 'Choisir une Image',
      changeButton: 'Changer d’Image',
      dropHint: 'Déposez votre image ici pour commencer',
      supportHint:
        'Formats PNG, JPG, WebP et GIF pris en charge. Votre image reste 100 % sur votre appareil et n’est jamais envoyée sur un serveur.',
      invalidFile: 'Veuillez sélectionner un fichier image valide (PNG, JPG, WebP).',
      processing: 'Traitement de l’image...',
    },
    hats: {
      swipeHint: 'Cliquez ou faites défiler horizontalement pour choisir un bonnet',
      altPrefix: 'Bonnet de Noël style',
      selectedBadge: 'Actif',
      prev: 'Bonnets précédents',
      next: 'Bonnets suivants',
      countLabel: 'Styles HD',
    },
    toolbar: {
      flipH: 'Miroir',
      center: 'Centrer',
      addAnother: 'Ajouter',
      deleteSelected: 'Supprimer',
      reset: 'Réinitialiser',
      hint: 'Glissez pour déplacer · Coins pour redimensionner · Poignée supérieure pour pivoter',
      hatCount: 'Bonnets sur la toile',
    },
    export: {
      saveButton: 'Générer et Enregistrer',
      dialogTitle: 'Enregistrer votre Avatar de Noël',
      mobileHint: 'Appuyez longuement sur l’image ci-dessous pour l’enregistrer dans votre galerie',
      desktopHint: 'Clic droit pour enregistrer ou cliquez sur le bouton ci-dessous pour télécharger',
      downloadLocal: 'Télécharger l’Image',
      formatLabel: 'Format',
      formatPng: 'PNG (HD sans perte)',
      formatJpeg: 'JPG (Compact)',
      close: 'Fermer',
    },
    notice: {
      badge: 'Note du Créateur',
      text: 'En 2026, cet outil a été entièrement repensé pour une expérience encore plus fluide. Merci à tous pour votre soutien continu !',
      goToBlog: 'Visiter mon blog',
    },
    counter: {
      prefix: '',
      suffix: 'avatars de Noël créés',
      liveLabel: 'En direct',
      createdPrefix: 'Avatar de Noël n°',
      createdSuffix: 'créé !',
    },
    howTo: {
      heading: 'Ajouter un Bonnet de Noël en 3 Étapes',
      subheading: 'Sans inscription ni application — créez votre photo de profil festive en quelques secondes',
      items: [
        {
          title: 'Importez votre Photo ou Avatar',
          description:
            'Parcourez vos fichiers, glissez-déposez ou collez avec Ctrl+V. Parfait pour portraits, avatars et animaux.',
        },
        {
          title: 'Choisissez et Ajustez votre Bonnet',
          description:
            'Parcourez 35 bonnets de Père Noël HD. Déplacez, redimensionnez, pivotez, retournez ou ajoutez plusieurs bonnets.',
        },
        {
          title: 'Téléchargez en HD Sans Filigrane',
          description:
            'Exportez en PNG haute définition ou JPG léger en un clic sur ordinateur ou par appui long sur mobile.',
        },
      ],
    },
    features: {
      heading: 'Pourquoi Choisir Notre Générateur de Bonnet de Noël ?',
      subheading: 'Rapide, net et totalement respectueux de votre vie privée',
      items: [
        {
          title: '100 % Local et Confidentiel',
          description:
            'Tout le rendu s’effectue localement via HTML5 Canvas. Vos photos ne quittent jamais votre appareil.',
          icon: 'shield',
        },
        {
          title: '35 Bonnets de Père Noël HD',
          description:
            'Des bonnets rouges classiques aux modèles illustrés festifs en PNG transparent haute résolution.',
          icon: 'sparkles',
        },
        {
          title: 'Mode Multi-Bonnets pour Photos de Groupe',
          description:
            'Cliquez sur « Ajouter » pour placer plusieurs bonnets sur vos proches ou vos animaux.',
          icon: 'layers',
        },
        {
          title: 'Mobile & Bureau — Gratuit Sans Filigrane',
          description:
            'Poignées tactiles agrandies sur mobile, commandes fluides sur ordinateur, 100 % gratuit.',
          icon: 'smartphone',
        },
      ],
    },
    faq: {
      heading: 'Questions Fréquentes (FAQ)',
      subheading: 'Tout savoir sur notre outil de bonnet de Noël en ligne',
      items: [
        {
          question: 'Cet outil est-il gratuit et sans filigrane ?',
          answer: 'Oui, 100 % gratuit, sans inscription et sans aucun filigrane sur vos exports.',
        },
        {
          question: 'Mes photos sont-elles envoyées sur un serveur ?',
          answer: 'Jamais. Tout est traité localement dans votre navigateur web.',
        },
        {
          question: 'Comment enregistrer l’image sur iPhone ou Android ?',
          answer:
            'Appuyez sur « Générer et Enregistrer », puis effectuez un appui long sur l’image pour l’enregistrer dans Photos.',
        },
        {
          question: 'Puis-je ajouter plusieurs bonnets sur la même photo ?',
          answer: 'Oui ! Utilisez le bouton « Ajouter » dans la barre d’outils au-dessus de l’image.',
        },
      ],
    },
    footer: {
      privacyNote: 'Traitement 100 % local dans votre navigateur — vos photos restent sur votre appareil',
      blogLink: 'Blog de TaurusXin',
      icpNumber: '浙ICP备2022025362号-1',
    },
  },
  seo: {
    title: 'Ajouter un Bonnet de Noël sur une Photo Gratuit 🎄 | TaurusXin Tools',
    description:
      'Ajoutez gratuitement un bonnet de Père Noël à vos photos et avatars en ligne. 35 stickers HD, multi-bonnets, traitement 100 % local dans le navigateur et téléchargement sans filigrane.',
    keywords: [
      'ajouter bonnet de noel photo',
      'bonnet pere noel avatar',
      'photo profil noel gratuit',
      'montage bonnet de noel en ligne',
      'Christmas hat generator',
    ],
    ogTitle: 'Ajouter un Bonnet de Noël sur une Photo 🎄 Gratuit en Ligne',
    ogDescription: '35 bonnets de Père Noël HD à poser sur vos avatars. 100 % privé et sans filigrane.',
    ogImage: '/og-image.jpg',
    ogImageAlt: 'Exemple de générateur de bonnet de Noël',
    twitterTitle: 'Ajouter un Bonnet de Noël sur une Photo Gratuit',
    twitterDescription: 'Créez votre avatar de Noël en HD avec 35 bonnets gratuits, sans filigrane.',
    twitterImage: '/og-image.jpg',
    itempropName: 'Ajouter un Bonnet de Noël sur une Photo',
    itempropDescription: 'Outil gratuit pour ajouter un bonnet de Noël HD à vos avatars 🎄',
    itempropImage: '/wechat-share.jpg',
    ogLocale: 'fr_FR',
    appName: 'Générateur de Bonnet de Noël',
    alternateName: 'Christmas Hat Generator',
    currency: 'EUR',
    inLanguage: 'fr-FR',
  },
}
