import type { LocaleBundle } from './types'

export const zhTw: LocaleBundle = {
  code: 'zh-tw',
  nativeName: '繁體中文',
  shortName: '繁中',
  hreflangs: ['zh-TW', 'zh-HK', 'zh-Hant'],
  dictionary: {
    htmlLang: 'zh-TW',
    brand: 'TaurusXin Tools',
    title: '幫頭像加聖誕帽',
    heroSubtitle:
      '免費線上聖誕頭像製作工具 — 35 款高畫質聖誕帽貼紙，純瀏覽器本機處理保護隱私，一鍵製作 LINE、Instagram、Discord、Facebook 高畫質無浮水印聖誕頭像。',
    nav: {
      languageMenuLabel: '切換語言',
      blog: '造訪部落格',
      themeSystem: '跟隨系統',
      themeLight: '淺色模式',
      themeDark: '深色模式',
    },
    steps: {
      selectImage: '1. 上傳頭像圖片',
      selectHat: '2. 選擇聖誕帽樣式',
      previewAndAdjust: '預覽與微調',
      download: '3. 匯出高畫質頭像',
    },
    upload: {
      placeholder: '點擊上傳、拖曳圖片到此處，或直接 Ctrl+V 貼上頭像',
      button: '選擇圖片',
      changeButton: '更換圖片',
      dropHint: '放開滑鼠即可匯入頭像',
      supportHint: '支援 PNG、JPG、WebP、GIF 等常見圖片格式，圖片僅在本機瀏覽器處理，絕不上傳伺服器',
      invalidFile: '請選擇有效的圖片檔案（PNG / JPG / WebP）',
      processing: '正在處理圖片...',
    },
    hats: {
      swipeHint: '點擊或左右滑動切換聖誕帽',
      altPrefix: '聖誕帽素材樣式',
      selectedBadge: '已選',
      prev: '上一組聖誕帽',
      next: '下一組聖誕帽',
      countLabel: '款高畫質素材',
    },
    toolbar: {
      flipH: '水平翻轉',
      center: '置中對齊',
      addAnother: '再加一頂',
      deleteSelected: '刪除選取',
      reset: '重設位置',
      hint: '拖曳移動帽子 · 拖曳四角縮放 · 拖曳頂部旋轉手把調整角度',
      hatCount: '目前畫布帽子數',
    },
    export: {
      saveButton: '產生並儲存頭像',
      dialogTitle: '儲存聖誕帽頭像',
      mobileHint: '長按下方圖片即可儲存至手機相簿',
      desktopHint: '點擊右鍵另存圖片，或按下按鈕直接下載到電腦',
      downloadLocal: '下載到本機',
      formatLabel: '匯出格式',
      formatPng: 'PNG 無損高畫質',
      formatJpeg: 'JPG 輕量相容',
      close: '關閉',
    },
    notice: {
      badge: '站長公告',
      text: '2026年本工具全新升級，今年帶來更流暢的使用體驗，感謝大家繼續支持！',
      goToBlog: '前往我的部落格',
    },
    counter: {
      prefix: '已累計製作',
      suffix: '個聖誕頭像',
      liveLabel: '即時統計',
      createdPrefix: '第',
      createdSuffix: '個聖誕頭像新鮮出爐！',
    },
    howTo: {
      heading: '三步驟製作專屬聖誕節頭像',
      subheading: '免下載安裝軟體、免註冊登入，30 秒完成節日氛圍頭像',
      items: [
        {
          title: '上傳你的頭像或照片',
          description:
            '點擊選取檔案、直接拖曳進畫面或使用 Ctrl+V 貼上剪貼簿圖片，適用於人像、動漫頭像與毛小孩照片。',
        },
        {
          title: '挑選聖誕帽並自由調整',
          description:
            '從 35 款高畫質聖誕帽中挑選喜愛樣式，自由移動、縮放、旋轉或水平翻轉，合照還可同時疊加多頂聖誕帽。',
        },
        {
          title: '一鍵匯出高畫質無浮水印圖片',
          description:
            '調整完成後支援 PNG 無損與 JPG 格式匯出，電腦直接下載，手機長按圖片即可儲存到相簿。',
        },
      ],
    },
    features: {
      heading: '為什麼選擇我們的聖誕帽產生器？',
      subheading: '流暢操作、高畫質輸出與完整隱私保護',
      items: [
        {
          title: '100% 本機處理 · 隱私安全',
          description:
            '所有影像合成都在你的瀏覽器 Canvas 內完成，照片絕不會上傳至任何伺服器。',
          icon: 'shield',
        },
        {
          title: '35 款精選高畫質透明聖誕帽',
          description:
            '包含經典紅白毛絨帽、可愛插畫帽、針織帽與節慶飾品，透明邊緣清晰自然。',
          icon: 'sparkles',
        },
        {
          title: '支援多人合照疊加多頂帽子',
          description:
            '點擊「再加一頂」即可幫情侶、好友或寵物合照中的每位主角戴上不同風格的聖誕帽。',
          icon: 'layers',
        },
        {
          title: '跨裝置最佳化 · 完全免費無浮水印',
          description:
            '手機觸控與電腦滑鼠皆順手好操作，免登入、無浮水印、無限次數免費使用。',
          icon: 'smartphone',
        },
      ],
    },
    faq: {
      heading: '常見問題 (FAQ)',
      subheading: '關於線上聖誕帽製作工具的使用說明',
      items: [
        {
          question: '這個聖誕帽製作工具完全免費嗎？會有浮水印嗎？',
          answer: '完全免費、無須註冊，也沒有次數限制，所有匯出圖片皆為無浮水印高畫質版本。',
        },
        {
          question: '上傳的照片會被儲存到伺服器嗎？',
          answer: '不會。本工具全程使用前端瀏覽器本機運算，你的圖片不會離開你的裝置。',
        },
        {
          question: 'iPhone 或 Android 手機要如何儲存成品？',
          answer: '點擊「產生並儲存頭像」後，在預覽視窗長按圖片並選擇「儲存至照片」即可。',
        },
        {
          question: '可以幫合照同時加上兩頂以上的聖誕帽嗎？',
          answer: '可以！點擊畫布上方的「再加一頂」即可新增多頂帽子，每頂都可獨立調整或刪除。',
        },
      ],
    },
    footer: {
      privacyNote: '所有圖片皆於瀏覽器本機處理，絕不上傳伺服器',
      blogLink: 'TaurusXin 部落格',
      icpNumber: '浙ICP备2022025362号-1',
    },
  },
  seo: {
    title: '幫頭像加聖誕帽 🎄 線上免費聖誕帽產生器 - 高畫質無浮水印 | TaurusXin Tools',
    description:
      '免費線上聖誕帽製作工具，提供 35 款高畫質透明聖誕帽素材，支援自由拖曳縮放旋轉、水平翻轉與多人合照疊加。純瀏覽器本機處理保護隱私，高畫質無浮水印下載！',
    keywords: [
      '頭像加聖誕帽',
      '聖誕帽產生器',
      '聖誕節頭像',
      '線上加聖誕帽',
      'LINE 聖誕頭像',
      'IG 聖誕頭像',
      '免費聖誕帽工具',
      '無浮水印聖誕帽',
    ],
    ogTitle: '幫頭像加聖誕帽 🎄 免費線上聖誕帽產生器',
    ogDescription: '35 款高畫質聖誕帽一鍵加上，本機處理保護隱私，免費無浮水印下載！',
    ogImage: '/og-image.jpg',
    ogImageAlt: '頭像加聖誕帽範例圖',
    twitterTitle: '幫頭像加聖誕帽 - 免費線上聖誕頭像製作工具',
    twitterDescription: '35 款高畫質聖誕帽素材，自由調整大小與角度，高畫質無浮水印免費下載。',
    twitterImage: '/og-image.jpg',
    itempropName: '幫頭像加聖誕帽 - 免費線上聖誕帽產生器',
    itempropDescription: '免費線上工具，一鍵幫頭像加上聖誕帽 🎄 高畫質無浮水印！',
    itempropImage: '/wechat-share.jpg',
    ogLocale: 'zh_TW',
    appName: '幫頭像加聖誕帽',
    alternateName: 'Christmas Hat Generator',
    currency: 'TWD',
    inLanguage: 'zh-TW',
  },
}
