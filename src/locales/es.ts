import type { LocaleBundle } from './types'

export const es: LocaleBundle = {
  code: 'es',
  nativeName: 'Español',
  shortName: 'ES',
  hreflangs: ['es', 'es-ES'],
  dictionary: {
    htmlLang: 'es',
    brand: 'TaurusXin Tools',
    title: 'Añadir Gorro de Navidad al Avatar',
    heroSubtitle:
      'Generador gratuito de gorros navideños en línea — 35 stickers HD de Papá Noel, edición 100 % privada en tu navegador y descarga en alta calidad sin marcas de agua.',
    nav: {
      languageMenuLabel: 'Cambiar idioma',
      blog: 'Visitar Blog',
      themeSystem: 'Sistema',
      themeLight: 'Claro',
      themeDark: 'Oscuro',
    },
    steps: {
      selectImage: '1. Sube tu Foto',
      selectHat: '2. Elige un Gorro de Navidad',
      previewAndAdjust: 'Vista Previa y Ajuste',
      download: '3. Descargar Avatar HD',
    },
    upload: {
      placeholder: 'Haz clic para subir, arrastra una imagen aquí o pega con Ctrl+V',
      button: 'Elegir Imagen',
      changeButton: 'Cambiar Imagen',
      dropHint: 'Suelta tu imagen aquí para comenzar',
      supportHint:
        'Compatible con PNG, JPG, WebP y GIF. Tu foto se procesa 100 % en tu navegador y nunca se sube a ningún servidor.',
      invalidFile: 'Por favor selecciona un archivo de imagen válido (PNG, JPG, WebP).',
      processing: 'Procesando imagen...',
    },
    hats: {
      swipeHint: 'Haz clic o desliza horizontalmente para cambiar de gorro',
      altPrefix: 'Gorro de Navidad estilo',
      selectedBadge: 'Activo',
      prev: 'Gorros anteriores',
      next: 'Siguientes gorros',
      countLabel: 'Estilos HD',
    },
    toolbar: {
      flipH: 'Voltear',
      center: 'Centrar',
      addAnother: 'Añadir Gorro',
      deleteSelected: 'Eliminar',
      reset: 'Restablecer',
      hint: 'Arrastra para mover · Esquinas para redimensionar · Control superior para rotar',
      hatCount: 'Gorros en lienzo',
    },
    export: {
      saveButton: 'Generar y Guardar Avatar',
      dialogTitle: 'Guardar Avatar Navideño',
      mobileHint: 'Mantén pulsada la imagen de abajo para guardarla en tu galería',
      desktopHint: 'Haz clic derecho para guardar o pulsa el botón para descargar directamente',
      downloadLocal: 'Descargar Imagen',
      formatLabel: 'Formato',
      formatPng: 'PNG (HD sin pérdida)',
      formatJpeg: 'JPG (Ligero)',
      close: 'Cerrar',
    },
    notice: {
      badge: 'Nota del Creador',
      text: 'En 2026 hemos renovado por completo esta herramienta para ofrecerte una experiencia aún más fluida. ¡Gracias por seguir apoyándonos!',
      goToBlog: 'Visitar mi blog',
    },
    counter: {
      prefix: '',
      suffix: 'avatares navideños creados',
      liveLabel: 'En vivo',
      createdPrefix: '¡Avatar navideño #',
      createdSuffix: 'recién creado!',
    },
    howTo: {
      heading: 'Cómo Poner un Gorro de Navidad en 3 Pasos',
      subheading: 'Sin apps ni registros — crea tu foto de perfil navideña en segundos',
      items: [
        {
          title: 'Sube tu Avatar o Foto',
          description:
            'Selecciona un archivo, arrástralo al lienzo o pégalo con Ctrl+V. Ideal para retratos, avatares anime y fotos de mascotas.',
        },
        {
          title: 'Elige un Gorro y Ajústalo',
          description:
            'Explora 35 gorros navideños en HD. Mueve, cambia el tamaño, rota, voltea o añade varios gorros para fotos en grupo.',
        },
        {
          title: 'Descarga en HD Sin Marcas de Agua',
          description:
            'Exporta en PNG sin pérdida o JPG ligero. Descarga con un clic en ordenador o mantén pulsado en el móvil.',
        },
      ],
    },
    features: {
      heading: '¿Por Qué Usar Nuestro Editor de Gorros Navideños?',
      subheading: 'Rápido, nítido y 100 % respetuoso con tu privacidad',
      items: [
        {
          title: '100 % Privado en tu Navegador',
          description:
            'Toda la edición se realiza localmente con HTML5 Canvas; tus imágenes nunca abandonan tu dispositivo.',
          icon: 'shield',
        },
        {
          title: '35 Gorros Navideños HD Transparentes',
          description:
            'Gorros clásicos de felpa roja, ilustraciones divertidas y estilos festivos con bordes nítidos.',
          icon: 'sparkles',
        },
        {
          title: 'Múltiples Gorros para Fotos Grupales',
          description:
            'Pulsa «Añadir Gorro» para colocar varios gorros de Papá Noel a amigos, parejas y mascotas en la misma foto.',
          icon: 'layers',
        },
        {
          title: 'Gratis y Sin Marcas de Agua',
          description:
            'Controles táctiles optimizados para móviles y escritorio, totalmente gratuito y sin registro.',
          icon: 'smartphone',
        },
      ],
    },
    faq: {
      heading: 'Preguntas Frecuentes (FAQ)',
      subheading: 'Todo sobre nuestra herramienta para poner gorros de Navidad online',
      items: [
        {
          question: '¿Es totalmente gratis y sin marcas de agua?',
          answer: 'Sí, es 100 % gratuito, sin registro y tus descargas no llevan ninguna marca de agua.',
        },
        {
          question: '¿Se suben mis fotos a internet?',
          answer: 'Nunca. Todo se procesa directamente en tu navegador para garantizar privacidad total.',
        },
        {
          question: '¿Cómo guardo la imagen en iPhone o Android?',
          answer:
            'Pulsa «Generar y Guardar Avatar» para abrir la vista previa y mantén pulsada la imagen para guardarla en Fotos.',
        },
        {
          question: '¿Puedo poner varios gorros en una sola foto?',
          answer: 'Sí, usa el botón «Añadir Gorro» en la barra de herramientas para añadir tantos gorros como quieras.',
        },
      ],
    },
    footer: {
      privacyNote: 'Procesamiento 100 % local en tu navegador — tus fotos nunca salen de tu dispositivo',
      blogLink: 'Blog de TaurusXin',
      icpNumber: '浙ICP备2022025362号-1',
    },
  },
  seo: {
    title: 'Poner Gorro de Navidad a Fotos Gratis 🎄 Generador de Avatar Navideño | TaurusXin Tools',
    description:
      'Herramienta online gratis para añadir gorros de Papá Noel a tus fotos y avatares. 35 stickers HD, múltiples gorros, edición 100 % privada en el navegador y descarga sin marca de agua.',
    keywords: [
      'poner gorro de navidad a foto',
      'gorro de papa noel online',
      'avatar navideño gratis',
      'editar foto gorro navidad',
      'sticker gorro navidad',
      'Christmas hat generator',
    ],
    ogTitle: 'Poner Gorro de Navidad a Fotos 🎄 Generador Online Gratis',
    ogDescription: '35 gorros navideños HD para tus fotos y avatares. 100 % privado y sin marca de agua.',
    ogImage: '/og-image.jpg',
    ogImageAlt: 'Ejemplo de generador de gorro de Navidad',
    twitterTitle: 'Poner Gorro de Navidad a Fotos Gratis Online',
    twitterDescription: 'Añade gorros de Papá Noel HD a tus avatares al instante y sin marcas de agua.',
    twitterImage: '/og-image.jpg',
    itempropName: 'Poner Gorro de Navidad a Fotos Gratis',
    itempropDescription: 'Herramienta gratuita para añadir gorros navideños HD a tus avatares 🎄',
    itempropImage: '/wechat-share.jpg',
    ogLocale: 'es_ES',
    appName: 'Generador de Gorros de Navidad',
    alternateName: 'Christmas Hat Generator',
    currency: 'EUR',
    inLanguage: 'es-ES',
  },
}
