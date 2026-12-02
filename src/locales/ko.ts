import type { LocaleBundle } from './types'

export const ko: LocaleBundle = {
  code: 'ko',
  nativeName: '한국어',
  shortName: '한국어',
  hreflangs: ['ko', 'ko-KR'],
  dictionary: {
    htmlLang: 'ko',
    brand: 'TaurusXin Tools',
    title: '프로필 사진에 산타 모자 씌우기',
    heroSubtitle:
      '무료 온라인 크리스마스 프사 제작기 — 35종의 고화질 산타 모자 스티커를 브라우저에서 바로 합성하세요. 서버 업로드 없이 안전하며 카카오톡·인스타그램·디스코드용 고화질 이미지를 워터마크 없이 저장할 수 있습니다.',
    nav: {
      languageMenuLabel: '언어 변경',
      blog: '블로그 방문',
      themeSystem: '시스템 설정',
      themeLight: '라이트',
      themeDark: '다크',
    },
    steps: {
      selectImage: '1. 사진 업로드',
      selectHat: '2. 산타 모자 선택',
      previewAndAdjust: '미리보기 및 조정',
      download: '3. 고화질 이미지 저장',
    },
    upload: {
      placeholder: '클릭해서 업로드, 이미지 드래그 앤 드롭, 또는 Ctrl+V 붙여넣기',
      button: '사진 선택',
      changeButton: '사진 변경',
      dropHint: '여기에 이미지를 놓아 불러오기',
      supportHint:
        'PNG, JPG, WebP, GIF 지원. 모든 이미지 처리는 브라우저 내에서 로컬로 진행되며 서버에 업로드되지 않습니다.',
      invalidFile: '올바른 이미지 파일(PNG / JPG / WebP)을 선택해 주세요.',
      processing: '이미지 처리 중...',
    },
    hats: {
      swipeHint: '클릭하거나 좌우로 스크롤해 산타 모자를 선택하세요',
      altPrefix: '산타 모자 스타일',
      selectedBadge: '선택됨',
      prev: '이전 모자',
      next: '다음 모자',
      countLabel: '종 고화질 스티커',
    },
    toolbar: {
      flipH: '좌우 반전',
      center: '가운데 정렬',
      addAnother: '모자 추가',
      deleteSelected: '선택 삭제',
      reset: '초기화',
      hint: '드래그로 이동 · 모서리로 크기 조절 · 상단 핸들로 회전',
      hatCount: '적용된 모자 수',
    },
    export: {
      saveButton: '프로필 생성 및 저장',
      dialogTitle: '크리스마스 프로필 저장',
      mobileHint: '아래 이미지를 길게 눌러 스마트폰 앨범에 저장하세요',
      desktopHint: '마우스 오른쪽 클릭으로 저장하거나 아래 버튼으로 바로 다운로드하세요',
      downloadLocal: '이미지 다운로드',
      formatLabel: '저장 형식',
      formatPng: 'PNG (무손실 고화질)',
      formatJpeg: 'JPG (가벼운 용량)',
      close: '닫기',
    },
    notice: {
      badge: '운영자 안내',
      text: '2026년 본 도구가 새롭게 업그레이드되어 더욱 쾌적한 사용 경험을 제공합니다. 변함없는 성원에 감사드립니다!',
      goToBlog: '블로그 방문하기',
    },
    counter: {
      prefix: '누적',
      suffix: '개의 크리스마스 프사 제작',
      liveLabel: '실시간',
      createdPrefix: '',
      createdSuffix: '번째 크리스마스 프사 완성!',
    },
    howTo: {
      heading: '3단계로 크리스마스 프사 만들기',
      subheading: '앱 설치나 회원가입 없이 30초 만에 연말 분위기 가득한 프로필 완성',
      items: [
        {
          title: '프로필 사진 업로드',
          description:
            '사진을 선택하거나 드래그 앤 드롭, 또는 Ctrl+V로 클립보드 이미지를 붙여넣으세요. 인물, 캐릭터, 반려동물 사진 모두 잘 어울립니다.',
        },
        {
          title: '산타 모자 선택 및 미세 조정',
          description:
            '35종의 고화질 산타 모자 중 마음에 드는 디자인을 골라 위치, 크기, 각도, 좌우 반전을 조절하세요. 커플·단체 사진에는 모자를 여러 개 추가할 수 있습니다.',
        },
        {
          title: '워터마크 없이 고화질 저장',
          description:
            'PNG 무손실 또는 JPG 형식으로 즉시 저장하세요. PC는 원클릭 다운로드, 모바일은 길게 눌러 간편하게 저장할 수 있습니다.',
        },
      ],
    },
    features: {
      heading: '크리스마스 모자 제작기의 장점',
      subheading: '빠른 편집, 선명한 화질, 완벽한 개인정보 보호',
      items: [
        {
          title: '100% 브라우저 로컬 처리',
          description:
            '모든 합성이 사용자의 기기 내 HTML5 Canvas에서 처리되므로 사진이 외부 서버로 전송되지 않습니다.',
          icon: 'shield',
        },
        {
          title: '35종의 고화질 투명 산타 모자',
          description:
            '클래식 털모자부터 귀여운 일러스트 스타일, 니트 모자까지 깔끔한 투명 PNG 스티커를 제공합니다.',
          icon: 'sparkles',
        },
        {
          title: '단체 사진용 다중 모자 추가',
          description:
            '「모자 추가」 버튼으로 친구, 연인, 반려동물에게 각기 다른 산타 모자를 씌워줄 수 있습니다.',
          icon: 'layers',
        },
        {
          title: '모바일·PC 최적화 · 평생 무료',
          description:
            '모바일 터치에 맞춘 넉넉한 조절 핸들과 깔끔한 인터페이스. 로그인과 워터마크 없이 무료로 사용하세요.',
          icon: 'smartphone',
        },
      ],
    },
    faq: {
      heading: '자주 묻는 질문 (FAQ)',
      subheading: '산타 모자 합성 도구 이용 안내',
      items: [
        {
          question: '완전 무료인가요? 워터마크가 남나요?',
          answer: '네, 회원가입이나 횟수 제한 없이 100% 무료이며 워터마크가 전혀 추가되지 않습니다.',
        },
        {
          question: '업로드한 사진이 서버에 저장되나요?',
          answer: '아니요. 모든 작업은 브라우저 내부에서만 수행되며 어떤 사진도 서버로 업로드되지 않습니다.',
        },
        {
          question: '아이폰이나 안드로이드에서 이미지를 어떻게 저장하나요?',
          answer: '「프로필 생성 및 저장」을 눌러 미리보기를 연 뒤, 이미지를 길게 눌러 사진 앱에 저장하세요.',
        },
        {
          question: '사진 한 장에 산타 모자를 여러 개 넣을 수 있나요?',
          answer: '네, 캔버스 상단의 「모자 추가」 버튼을 누르면 여러 개의 모자를 각각 자유롭게 배치할 수 있습니다.',
        },
      ],
    },
    footer: {
      privacyNote: '모든 이미지는 브라우저에서 로컬 처리되며 서버로 전송되지 않습니다',
      blogLink: 'TaurusXin 블로그',
      icpNumber: '浙ICP备2022025362号-1',
    },
  },
  seo: {
    title: '프로필 사진에 산타 모자 씌우기 🎄 무료 크리스마스 프사 제작기 | TaurusXin Tools',
    description:
      '사진과 프로필에 무료로 산타 모자를 합성하는 온라인 도구. 35종 고화질 스티커, 다중 모자 추가·회전·반전 지원. 브라우저 로컬 처리로 개인정보 안전, 워터마크 없는 고화질 다운로드!',
    keywords: [
      '산타 모자 씌우기',
      '크리스마스 프사 만들기',
      '산타 모자 합성',
      '크리스마스 프로필 사진',
      '산타 모자 스티커',
      '카톡 크리스마스 프사',
      'Christmas hat generator',
    ],
    ogTitle: '프로필 사진에 산타 모자 씌우기 🎄 무료 크리스마스 프사 제작기',
    ogDescription: '35종 고화질 산타 모자 원클릭 합성! 로컬 처리로 안전하고 워터마크 없이 무료 저장.',
    ogImage: '/og-image.jpg',
    ogImageAlt: '산타 모자 프로필 합성 예시',
    twitterTitle: '프로필 사진에 산타 모자 씌우기 - 무료 크리스마스 프사 제작',
    twitterDescription: '35종 고화질 산타 모자로 연말 프로필 완성! 워터마크 없는 무료 다운로드.',
    twitterImage: '/og-image.jpg',
    itempropName: '프로필 사진에 산타 모자 씌우기',
    itempropDescription: '무료 온라인 크리스마스 프사 제작기 🎄 워터마크 없이 고화질 저장!',
    itempropImage: '/wechat-share.jpg',
    ogLocale: 'ko_KR',
    appName: '산타 모자 프사 제작기',
    alternateName: 'Christmas Hat Generator',
    currency: 'KRW',
    inLanguage: 'ko-KR',
  },
}
