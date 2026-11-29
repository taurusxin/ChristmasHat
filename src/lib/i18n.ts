export type Locale = 'zh' | 'en'

export const SUPPORTED_LOCALES: readonly Locale[] = ['zh', 'en'] as const
export const DEFAULT_LOCALE: Locale = 'zh'
export const SITE_ORIGIN = 'https://tools.taurusxin.com'
export const BASE_PATH = '/hat'
export const SITE_URL = `${SITE_ORIGIN}${BASE_PATH}`

export function isValidLocale(value: string): value is Locale {
  return value === 'zh' || value === 'en'
}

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
    switchLangLabel: string
    switchLangTitle: string
    switchLangShort: string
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
    loadError: string
    loading: string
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

export const dictionaries: Record<Locale, Dictionary> = {
  zh: {
    htmlLang: 'zh-CN',
    brand: 'TaurusXin Tools',
    title: '给头像加圣诞帽',
    heroSubtitle:
      '免费在线圣诞头像制作工具 — 30+ 款高清圣诞帽素材，纯浏览器本地处理保护隐私，一键生成微信、QQ、抖音高清无水印圣诞头像。',
    nav: {
      switchLangLabel: 'English',
      switchLangTitle: 'Switch to English',
      switchLangShort: 'EN',
      blog: '访问博客',
      themeSystem: '跟随系统',
      themeLight: '浅色模式',
      themeDark: '深色模式',
    },
    steps: {
      selectImage: '1. 上传头像图片',
      selectHat: '2. 选择圣诞帽样式',
      previewAndAdjust: '预览与微调',
      download: '3. 导出高清头像',
    },
    upload: {
      placeholder: '点击上传、拖拽图片到此处，或直接 Ctrl+V 粘贴头像',
      button: '选择图片',
      changeButton: '更换图片',
      dropHint: '松开鼠标即可导入头像',
      supportHint: '支持 PNG、JPG、WebP、GIF 等常见图片格式，图片仅在本地浏览器处理，绝不上传服务器',
      invalidFile: '请选择有效的图片文件（PNG / JPG / WebP）',
      processing: '正在处理图片...',
    },
    hats: {
      swipeHint: '点击或左右滑动切换圣诞帽',
      loadError: '帽子列表加载失败，已自动切换至备用 CDN 资源',
      loading: '正在加载圣诞帽素材...',
      altPrefix: '圣诞帽素材样式',
      selectedBadge: '已选',
      prev: '上一组圣诞帽',
      next: '下一组圣诞帽',
      countLabel: '款高清素材',
    },
    toolbar: {
      flipH: '水平翻转',
      center: '居中置顶',
      addAnother: '再加一顶',
      deleteSelected: '删除选中',
      reset: '重置位置',
      hint: '拖拽移动帽子 · 拖拽四角缩放 · 拖拽顶部旋转手柄调整角度',
      hatCount: '当前画布帽子数',
    },
    export: {
      saveButton: '生成并保存头像',
      dialogTitle: '保存圣诞帽头像',
      mobileHint: '长按下方图片即可保存到手机相册',
      desktopHint: '右键另存为图片，或点击下方按钮直接下载到本地',
      downloadLocal: '下载到本地',
      formatLabel: '导出格式',
      formatPng: 'PNG 高清无损',
      formatJpeg: 'JPG 轻量兼容',
      close: '关闭',
    },
    notice: {
      badge: '站长寄语',
      text: '2026年本工具全新升级，今年带来更流畅的使用体验，感谢大家继续支持！',
      goToBlog: '点击这里去我的博客',
    },
    howTo: {
      heading: '三步制作你的专属圣诞头像',
      subheading: '无需下载安装任何软件，无需注册登录，30 秒搞定节日氛围感头像',
      items: [
        {
          title: '上传你的头像或照片',
          description:
            '点击选择图片、直接拖入画布或使用 Ctrl+V 粘贴剪贴板图片，支持微信、QQ、抖音、小红书及各类社交平台头像。',
        },
        {
          title: '挑选圣诞帽并自由调整',
          description:
            '从 30 款不同风格的圣诞帽中挑选心仪款式，自由拖拽位置、缩放大小、旋转角度或水平翻转，合照还可一键叠加多顶圣诞帽。',
        },
        {
          title: '一键导出高清无水印头像',
          description:
            '调整满意后点击保存，支持 PNG 无损与 JPG 格式导出，电脑端一键下载，手机端长按即可保存到相册。',
        },
      ],
    },
    features: {
      heading: '为什么选择我们的圣诞帽制作工具？',
      subheading: '专注简洁体验、高清画质与隐私安全',
      items: [
        {
          title: '100% 本地处理 · 隐私安全',
          description:
            '所有图片合成均在你的浏览器 Canvas 本地完成，照片不会上传到任何远程服务器，放心给家人、朋友和自己戴圣诞帽。',
          icon: 'shield',
        },
        {
          title: '30+ 款高清透明圣诞帽',
          description:
            '精选经典红白毛绒帽、卡通可爱帽、针织帽、麋鹿装饰帽等多种高清 PNG 素材，边缘清晰自然，完美融入任意风格头像。',
          icon: 'sparkles',
        },
        {
          title: '支持多人合照叠加多顶帽子',
          description:
            '不仅支持单人头像一键切换帽子样式，还支持点击「再加一顶」同时给合照里的多位好友或宠物戴上不同圣诞帽。',
          icon: 'layers',
        },
        {
          title: '全端适配 · 高清无水印免费',
          description:
            '针对手机触屏与桌面键鼠深度优化，放大控制点更易于手指微调，全程免费、无广告弹窗、导出完全无水印。',
          icon: 'smartphone',
        },
      ],
    },
    faq: {
      heading: '常见问题解答 (FAQ)',
      subheading: '关于在线给头像加圣诞帽的使用说明',
      items: [
        {
          question: '使用头像加圣诞帽工具是完全免费的吗？会有水印吗？',
          answer:
            '完全免费，无需注册登录，也没有使用次数限制。所有生成的圣诞帽头像均为高清原图画质导出，不添加任何水印。',
        },
        {
          question: '上传的照片会泄露隐私吗？',
          answer:
            '不会。本工具采用纯前端 HTML5 Canvas 技术，你的头像图片仅在本地浏览器内存中读取和合成，全程不会上传到我们的服务器。',
        },
        {
          question: '手机端（微信内置浏览器 / Safari / 安卓）如何保存生成的头像？',
          answer:
            '点击「生成并保存头像」按钮后会弹出成品预览图，在手机端直接长按预览图片，选择「保存到相册」或「存储到照片」即可。',
        },
        {
          question: '如何给双人头像或多人合照同时加上多顶圣诞帽？',
          answer:
            '上传照片后，系统会自动放置第一顶圣诞帽。调整好位置后，点击画布上方的「再加一顶」按钮即可新增另一顶圣诞帽，选中任意帽子后可单独缩放、旋转、水平翻转或删除。',
        },
        {
          question: '导出的头像适用于哪些社交平台？',
          answer:
            '导出为标准高清 PNG 或 JPG 格式，完美适配微信、QQ、抖音、小红书、微博、B站、Discord、X (Twitter) 等所有社交平台。',
        },
      ],
    },
    footer: {
      privacyNote: '所有图片均在浏览器本地处理，绝不上传服务器',
      blogLink: 'TaurusXin 博客',
      icpNumber: '浙ICP备2022025362号-1',
    },
  },
  en: {
    htmlLang: 'en',
    brand: 'TaurusXin Tools',
    title: 'Add Christmas Hat to Avatar',
    heroSubtitle:
      'Free online Christmas hat generator — 30+ HD Santa hat stickers, 100% private local browser editing, zero watermark HD downloads for every social profile.',
    nav: {
      switchLangLabel: '中文',
      switchLangTitle: '切换到中文',
      switchLangShort: '中',
      blog: 'Visit Blog',
      themeSystem: 'System',
      themeLight: 'Light',
      themeDark: 'Dark',
    },
    steps: {
      selectImage: '1. Upload Your Photo',
      selectHat: '2. Choose a Christmas Hat',
      previewAndAdjust: 'Preview & Adjust',
      download: '3. Export HD Avatar',
    },
    upload: {
      placeholder: 'Click to upload, drag & drop an image, or press Ctrl+V to paste',
      button: 'Select Image',
      changeButton: 'Change Image',
      dropHint: 'Drop your image here to start editing',
      supportHint:
        'Supports PNG, JPG, WebP, and GIF. Your photo stays 100% on your device and is never uploaded to any server.',
      invalidFile: 'Please select a valid image file (PNG, JPG, WebP).',
      processing: 'Processing image...',
    },
    hats: {
      swipeHint: 'Click or scroll horizontally to pick a Santa hat',
      loadError: 'Failed to load local hat list; switched to fallback CDN assets automatically.',
      loading: 'Loading Christmas hats...',
      altPrefix: 'Christmas Santa Hat Style',
      selectedBadge: 'Active',
      prev: 'Previous hats',
      next: 'Next hats',
      countLabel: 'HD Styles',
    },
    toolbar: {
      flipH: 'Flip',
      center: 'Center',
      addAnother: 'Add Hat',
      deleteSelected: 'Delete',
      reset: 'Reset',
      hint: 'Drag to move · Drag corners to resize · Drag top handle to rotate',
      hatCount: 'Hats on canvas',
    },
    export: {
      saveButton: 'Generate & Save Avatar',
      dialogTitle: 'Save Your Christmas Avatar',
      mobileHint: 'Long press the image below to save it to your camera roll',
      desktopHint: 'Right-click to save image, or click the button below to download directly',
      downloadLocal: 'Download Image',
      formatLabel: 'Format',
      formatPng: 'PNG (Lossless HD)',
      formatJpeg: 'JPG (Compact)',
      close: 'Close',
    },
    notice: {
      badge: 'Creator Note',
      text: 'The tool has been fully upgraded for 2026, bringing a smoother experience. Thank you for your continued support!',
      goToBlog: 'Visit my blog',
    },
    howTo: {
      heading: 'How to Add a Christmas Hat in 3 Easy Steps',
      subheading: 'No app installation, no sign-up required — create a festive profile picture in seconds',
      items: [
        {
          title: 'Upload Your Avatar or Photo',
          description:
            'Click to browse, drag and drop a photo, or paste directly from your clipboard with Ctrl+V. Works great with portraits, anime avatars, and pet photos.',
        },
        {
          title: 'Pick a Santa Hat & Fine-Tune',
          description:
            'Browse 30+ curated HD Christmas hats. Drag to position, resize, rotate, flip horizontally, or add multiple hats for couples and group shots.',
        },
        {
          title: 'Download HD Without Watermarks',
          description:
            'Export crisp lossless PNG or lightweight JPG instantly. Download directly on desktop or long-press on mobile to save to your gallery.',
        },
      ],
    },
    features: {
      heading: 'Why Use Our Christmas Hat Generator?',
      subheading: 'Built for speed, crisp output quality, and complete privacy',
      items: [
        {
          title: '100% Client-Side & Private',
          description:
            'All image rendering runs locally inside your browser using HTML5 Canvas. Your personal photos are never uploaded or stored on any server.',
          icon: 'shield',
        },
        {
          title: '30+ Curated HD Santa Hats',
          description:
            'Classic red plush hats, cute cartoon designs, knitted beanies, and festive holiday accessories with clean transparent PNG edges.',
          icon: 'sparkles',
        },
        {
          title: 'Multi-Hat Support for Group Photos',
          description:
            'Switch styles with one click, or tap "Add Hat" to place multiple Santa hats on friends, couples, and pets in the same photo.',
          icon: 'layers',
        },
        {
          title: 'Mobile & Desktop Ready — Free Forever',
          description:
            'Touch-friendly oversized handles on phones, smooth controls on desktop, completely free with zero watermarks.',
          icon: 'smartphone',
        },
      ],
    },
    faq: {
      heading: 'Frequently Asked Questions',
      subheading: 'Everything you need to know about our online Santa hat maker',
      items: [
        {
          question: 'Is this Christmas hat generator completely free and watermark-free?',
          answer:
            'Yes! It is 100% free with no sign-up, no usage limits, and zero watermarks on your downloaded avatars.',
        },
        {
          question: 'Are my photos uploaded to a server?',
          answer:
            'Never. All canvas compositing happens locally in your own web browser, keeping your portraits completely private.',
        },
        {
          question: 'How do I save the finished avatar on iPhone or Android?',
          answer:
            'Tap "Generate & Save Avatar" to open the preview dialog, then long-press the generated image and choose "Save to Photos" or "Download image".',
        },
        {
          question: 'Can I put more than one Christmas hat on a group photo?',
          answer:
            'Yes! After uploading your photo, click the "Add Hat" button in the canvas toolbar to add extra hats. Click any hat to move, resize, rotate, flip, or delete it independently.',
        },
        {
          question: 'Which social media platforms work with the exported avatars?',
          answer:
            'The exported high-resolution PNG and JPG files work seamlessly on Discord, X (Twitter), Instagram, WhatsApp, WeChat, TikTok, Slack, GitHub, and more.',
        },
      ],
    },
    footer: {
      privacyNote: '100% client-side processing — your images never leave your device',
      blogLink: 'TaurusXin Blog',
      icpNumber: '浙ICP备2022025362号-1',
    },
  },
}

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale] || dictionaries[DEFAULT_LOCALE]
}
