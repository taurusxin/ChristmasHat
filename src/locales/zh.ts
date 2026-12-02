import type { LocaleBundle } from './types'

export const zh: LocaleBundle = {
  code: 'zh',
  nativeName: '简体中文',
  shortName: '简中',
  hreflangs: ['zh', 'zh-CN', 'zh-Hans'],
  dictionary: {
    htmlLang: 'zh-CN',
    brand: 'TaurusXin Tools',
    title: '给头像加圣诞帽',
    heroSubtitle:
      '免费在线圣诞头像制作工具 — 35 款高清圣诞帽素材，纯浏览器本地处理保护隐私，一键生成微信、QQ、抖音高清无水印圣诞头像。',
    nav: {
      languageMenuLabel: '切换语言',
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
    counter: {
      prefix: '已累计制作',
      suffix: '个圣诞头像',
      liveLabel: '实时统计',
      createdPrefix: '第',
      createdSuffix: '个圣诞头像新鲜出炉！',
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
            '从 35 款不同风格的圣诞帽中挑选心仪款式，自由拖拽位置、缩放大小、旋转角度或水平翻转，合照还可一键叠加多顶圣诞帽。',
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
          title: '35 款高清透明圣诞帽',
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
  seo: {
    title: '头像加圣诞帽 🎄 在线给头像加圣诞帽 - 免费高清无水印圣诞头像制作工具 | TaurusXin Tools',
    description:
      '免费在线头像加圣诞帽工具，提供 35 款高清圣诞帽素材，一键给照片和头像添加圣诞帽。纯浏览器本地处理保护隐私，支持多人合照叠加、自由拖拽缩放旋转，完美适配微信、QQ、抖音等社交平台，高清无水印下载！',
    keywords: [
      '头像加圣诞帽',
      '圣诞头像',
      '加圣诞帽',
      '圣诞帽制作',
      '圣诞帽生成器',
      '头像生成器',
      '圣诞节头像',
      '微信圣诞头像',
      'QQ圣诞头像',
      '抖音圣诞头像',
      '无水印圣诞帽',
      'Christmas hat generator',
    ],
    ogTitle: '头像加圣诞帽 🎄 免费在线圣诞帽头像生成器',
    ogDescription: '免费在线工具，35 款高清圣诞帽一键添加，本地处理保护隐私，高清无水印下载！',
    ogImage: '/og-image.jpg',
    ogImageAlt: '头像加圣诞帽示例图',
    twitterTitle: '头像加圣诞帽 - 免费在线给头像加圣诞帽',
    twitterDescription: '免费在线头像加圣诞帽工具，35 款高清素材，自由调整位置与角度，高清无水印下载。',
    twitterImage: '/og-image.jpg',
    itempropName: '头像加圣诞帽 - 免费在线圣诞帽头像生成器',
    itempropDescription: '免费在线工具，一键给头像加圣诞帽 🎄 节日氛围拉满，高清无水印！',
    itempropImage: '/wechat-share.jpg',
    ogLocale: 'zh_CN',
    appName: '头像加圣诞帽',
    alternateName: 'Christmas Hat Generator',
    currency: 'CNY',
    inLanguage: 'zh-CN',
  },
}
