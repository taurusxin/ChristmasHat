import type { LocaleBundle } from './types'

export const ja: LocaleBundle = {
  code: 'ja',
  nativeName: '日本語',
  shortName: '日本語',
  hreflangs: ['ja', 'ja-JP'],
  dictionary: {
    htmlLang: 'ja',
    brand: 'TaurusXin Tools',
    title: 'アイコンにサンタ帽をかぶせる',
    heroSubtitle:
      '無料のオンラインサンタ帽加工ツール — 35種類の高画質サンタ帽スタンプを用意。ブラウザ内で完結するため画像はサーバーに送信されず、X（Twitter）・LINE・Discord用のクリスマスアイコンを透かしなしで作成できます。',
    nav: {
      languageMenuLabel: '言語を切り替え',
      blog: 'ブログを見る',
      themeSystem: 'システム連動',
      themeLight: 'ライト',
      themeDark: 'ダーク',
    },
    steps: {
      selectImage: '1. 画像をアップロード',
      selectHat: '2. サンタ帽を選ぶ',
      previewAndAdjust: 'プレビュー＆調整',
      download: '3. 高画質アイコンを保存',
    },
    upload: {
      placeholder: 'クリックして画像を選択、ドラッグ＆ドロップ、または Ctrl+V で貼り付け',
      button: '画像を選択',
      changeButton: '画像を変更',
      dropHint: 'ここにドロップして画像を読み込む',
      supportHint:
        'PNG・JPG・WebP・GIFに対応。すべての画像処理はお使いのブラウザ内で完結し、サーバーにはアップロードされません。',
      invalidFile: '有効な画像ファイル（PNG / JPG / WebP）を選択してください',
      processing: '画像を処理中...',
    },
    hats: {
      swipeHint: 'クリックまたは横スクロールでサンタ帽を切り替え',
      altPrefix: 'サンタ帽デザイン',
      selectedBadge: '選択中',
      prev: '前の帽子',
      next: '次の帽子',
      countLabel: '種類の高画質素材',
    },
    toolbar: {
      flipH: '左右反転',
      center: '中央に配置',
      addAnother: '帽子を追加',
      deleteSelected: '選択を削除',
      reset: 'リセット',
      hint: 'ドラッグで移動 · 四隅でサイズ変更 · 上部のハンドルで回転',
      hatCount: '配置中の帽子',
    },
    export: {
      saveButton: 'アイコンを作成して保存',
      dialogTitle: 'サンタ帽アイコンを保存',
      mobileHint: '下の画像を長押ししてスマホの写真フォルダに保存してください',
      desktopHint: '画像を右クリックして保存するか、下のボタンから直接ダウンロードできます',
      downloadLocal: '画像をダウンロード',
      formatLabel: '保存形式',
      formatPng: 'PNG（高画質・無劣化）',
      formatJpeg: 'JPG（軽量）',
      close: '閉じる',
    },
    notice: {
      badge: '運営からのお知らせ',
      text: '2026年に本ツールを全面リニューアルし、より快適な使い心地になりました。引き続きご愛顧ありがとうございます！',
      goToBlog: '作者のブログへ',
    },
    counter: {
      prefix: '累計',
      suffix: '件のサンタ帽アイコンを作成',
      liveLabel: 'リアルタイム',
      createdPrefix: '',
      createdSuffix: '番目のアイコンが完成しました！',
    },
    howTo: {
      heading: '3ステップでクリスマスアイコンを作成',
      subheading: 'アプリ不要・登録不要。わずか数秒でSNSアイコンをクリスマス仕様に',
      items: [
        {
          title: 'アイコンや写真をアップロード',
          description:
            'ファイル選択、ドラッグ＆ドロップ、または Ctrl+V の貼り付けに対応。人物写真・アニメアイコン・ペット写真にも最適です。',
        },
        {
          title: 'サンタ帽を選んで自由に調整',
          description:
            '35種類のサンタ帽から好きなデザインを選び、位置・サイズ・角度・左右反転を自由に調整。「帽子を追加」で複数人にも対応します。',
        },
        {
          title: '透かしなしの高画質画像を保存',
          description:
            'PNG（無劣化）または JPG 形式で即座に書き出し。PCならワンクリック保存、スマホなら長押しで簡単に保存できます。',
        },
      ],
    },
    features: {
      heading: 'このサンタ帽加工ツールが選ばれる理由',
      subheading: '手軽さ・高画質・プライバシー保護をすべて両立',
      items: [
        {
          title: '100%ブラウザ内処理で安心',
          description:
            '画像の合成はすべてHTML5 Canvasにより端末内で実行されます。写真データが外部サーバーへ送信されることはありません。',
          icon: 'shield',
        },
        {
          title: '35種類の高画質透過サンタ帽',
          description:
            '定番の赤いサンタ帽から可愛いイラスト風、ニット帽風まで幅広い透過PNGスタンプを収録しています。',
          icon: 'sparkles',
        },
        {
          title: '複数人・ペット写真にも帽子を追加可能',
          description:
            '「帽子を追加」ボタンで複数のサンタ帽を重ねられるため、カップルやグループ写真にもぴったりです。',
          icon: 'layers',
        },
        {
          title: 'スマホ＆PC対応・完全無料＆透かしなし',
          description:
            'スマホのタッチ操作でも調整しやすいハンドル設計。ログイン不要、透かしなしで何度でも無料で利用できます。',
          icon: 'smartphone',
        },
      ],
    },
    faq: {
      heading: 'よくある質問（FAQ）',
      subheading: 'サンタ帽アイコンメーカーの使い方ガイド',
      items: [
        {
          question: '利用は無料ですか？画像に透かし（ウォーターマーク）は入りますか？',
          answer: '完全無料で登録も不要です。ダウンロードした画像に透かしは一切入りません。',
        },
        {
          question: 'アップロードした写真がサーバーに保存されることはありますか？',
          answer:
            'いいえ。画像処理はすべてお使いのブラウザ内で行われるため、写真がサーバーへアップロードされることはありません。',
        },
        {
          question: 'iPhone や Android で作成したアイコンを保存する方法は？',
          answer:
            '「アイコンを作成して保存」を押してプレビュー画面を開き、画像を長押しして「写真に保存」または「画像をダウンロード」を選択してください。',
        },
        {
          question: '1枚の写真に複数のサンタ帽を付けることはできますか？',
          answer:
            'はい。キャンバス上部の「帽子を追加」ボタンをクリックすると何個でもサンタ帽を追加でき、個別にサイズ変更や回転、反転、削除が可能です。',
        },
      ],
    },
    footer: {
      privacyNote: '画像はすべてブラウザ内でローカル処理され、サーバーには送信されません',
      blogLink: 'TaurusXin ブログ',
      icpNumber: '浙ICP备2022025362号-1',
    },
  },
  seo: {
    title: 'アイコンにサンタ帽をかぶせる 🎄 無料クリスマスアイコン作成ツール | TaurusXin Tools',
    description:
      '写真やSNSアイコンに無料でサンタ帽を追加できるオンラインツール。35種類の高画質透過スタンプ、複数帽子追加・反転・回転に対応。ブラウザ内完結でプライバシー安心、透かしなし高画質保存！',
    keywords: [
      'サンタ帽 アイコン',
      'アイコン サンタ帽 合成',
      'クリスマス アイコン 作成',
      'サンタ帽 加工 無料',
      'サンタ帽子 スタンプ',
      'X クリスマス アイコン',
      'LINE サンタ帽',
      'Christmas hat generator',
    ],
    ogTitle: 'アイコンにサンタ帽をかぶせる 🎄 無料クリスマスアイコンメーカー',
    ogDescription: '35種類の高画質サンタ帽をワンクリック合成！ブラウザ内処理で安心、透かしなし無料保存。',
    ogImage: '/og-image.jpg',
    ogImageAlt: 'サンタ帽アイコン加工ツールサンプル',
    twitterTitle: 'アイコンにサンタ帽をかぶせる - 無料クリスマスアイコン作成',
    twitterDescription: '35種類の高画質サンタ帽でSNSアイコンをクリスマス仕様に！透かしなし無料ダウンロード。',
    twitterImage: '/og-image.jpg',
    itempropName: 'アイコンにサンタ帽をかぶせる - 無料クリスマスアイコンメーカー',
    itempropDescription: '写真やアイコンにサンタ帽を無料合成 🎄 透かしなし高画質！',
    itempropImage: '/wechat-share.jpg',
    ogLocale: 'ja_JP',
    appName: 'サンタ帽アイコンメーカー',
    alternateName: 'Christmas Hat Generator',
    currency: 'JPY',
    inLanguage: 'ja-JP',
  },
}
