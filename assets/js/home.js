let projects = [];
let activeStatus = "all";
let activePlatform = "all";
let activeGenre = "all";
let showAllProjects = false;

// 프로젝트 목록을 불러오지 못할 때 쓰는 예비 데이터입니다. scripts/build-site-files.mjs가
// projects.generated.json에서 자동으로 채우므로 직접 고치지 마세요.
// BEGIN fallback projects
const fallbackProjects = [
  {
    "title": "일상 (우주인)",
    "slug": "nichijou-uchuujin",
    "image": "/assets/images/nichijou-uchuujin/official-cover.webp",
    "imageAlt": "일상 (우주인) 일본판 PSP 패키지",
    "platform": "PSP",
    "genre": "어드벤처",
    "subgenre": "코미디",
    "status": "planned",
    "statusLabel": "작업 예정",
    "updated": ""
  },
  {
    "title": "하트커넥트: 예지랜덤",
    "slug": "kokoro-connect-yochi-random",
    "image": "/assets/images/kokoro-connect-yochi-random/official-cover.webp",
    "imageAlt": "ココロコネクト ヨチランダム 일본판 PSP 패키지",
    "platform": "PSP",
    "genre": "어드벤처",
    "subgenre": "노벨",
    "status": "planned",
    "statusLabel": "작업 예정",
    "updated": ""
  },
  {
    "title": "영원의 아세리아 -이 대지의 끝에서-",
    "href": "/projects/eien-no-aselia/",
    "image": "/assets/images/eien-no-aselia/2026-12-18-title-ko.webp",
    "imageAlt": "영원의 아세리아 한글 타이틀 화면",
    "imageFit": "cover",
    "platform": "PSP",
    "genre": "SRPG",
    "subgenre": "판타지",
    "type": "한국어 패치",
    "status": "public",
    "statusLabel": "베타 공개",
    "stage": 6,
    "version": "v1.0.0",
    "updated": "2026-12-18",
    "download": "https://github.com/ievy3/ievy3.github.io/releases/download/aselia-v1.0.0/Noctil_Patchworks_Offline_Eien_no_Aselia_v1.0.0.zip",
    "releaseUrl": "https://github.com/ievy3/ievy3.github.io/releases/tag/aselia-v1.0.0",
    "releasePublishedAt": "2026-12-17T16:37:54Z",
    "totalDownloads": 1,
    "description": "지도 위에서 부대를 편성하고 거점을 공략하는 판타지 전략 시뮬레이션 RPG",
    "keywords": [
      "영원의 아세리아",
      "아세리아",
      "eien no aselia",
      "aselia",
      "永遠のアセリア",
      "xuse",
      "cyberfront",
      "psp",
      "srpg"
    ],
    "verification": [
      "PPSSPP",
      "PSP 실기"
    ],
    "latestWorklog": {
      "date": "2026-12-18",
      "title": "v1.0.0 첫 공개",
      "href": "/projects/eien-no-aselia/updates/2026-12-18.html"
    }
  },
  {
    "title": "소울 이터: 배틀 레조넌스",
    "href": "/projects/soul-eater-battle-resonance/",
    "image": "/assets/images/soul-eater-battle-resonance/2026-12-17-title-ko.webp",
    "imageAlt": "소울 이터: 배틀 레조넌스 한글 타이틀 화면",
    "imageFit": "cover",
    "platform": "PSP",
    "genre": "액션",
    "subgenre": "격투",
    "type": "한국어 패치",
    "status": "public",
    "statusLabel": "베타 공개",
    "stage": 6,
    "version": "v1.0.0",
    "updated": "2026-12-17",
    "download": "https://github.com/ievy3/ievy3.github.io/releases/download/souleater-v1.0.0/Noctil_Patchworks_Offline_Soul_Eater_Battle_Resonance_v1.0.0.zip",
    "releaseUrl": "https://github.com/ievy3/ievy3.github.io/releases/tag/souleater-v1.0.0",
    "releasePublishedAt": "2026-12-16T16:32:23Z",
    "totalDownloads": 5,
    "description": "「소울 이터」 원작의 2.5D 대전 격투",
    "keywords": [
      "소울 이터",
      "소울이터",
      "soul eater",
      "battle resonance",
      "ソウルイーター",
      "반다이남코",
      "psp",
      "격투"
    ],
    "verification": [
      "PPSSPP"
    ],
    "latestWorklog": {
      "date": "2026-12-17",
      "title": "v1.0.0 첫 공개",
      "href": "/projects/soul-eater-battle-resonance/updates/2026-12-17.html"
    }
  },
  {
    "title": "마크로스 에이스 프론티어",
    "href": "/projects/macross-ace-frontier/",
    "image": "/assets/images/macross-ace-frontier/2026-12-16-title-ko.webp",
    "imageAlt": "마크로스 에이스 프론티어 한글 타이틀 화면",
    "imageFit": "cover",
    "platform": "PSP",
    "genre": "액션",
    "subgenre": "메카",
    "type": "한국어 패치",
    "status": "public",
    "statusLabel": "베타 공개",
    "stage": 6,
    "version": "v1.0.0",
    "updated": "2026-12-16",
    "download": "https://github.com/ievy3/ievy3.github.io/releases/download/macrossace-v1.0.0/Noctil_Patchworks_Offline_Macross_Ace_Frontier_v1.0.0.zip",
    "releaseUrl": "https://github.com/ievy3/ievy3.github.io/releases/tag/macrossace-v1.0.0",
    "releasePublishedAt": "2026-12-16T02:29:35Z",
    "totalDownloads": 3,
    "description": "「마크로스」 시리즈의 3D 비행 슈팅",
    "keywords": [
      "마크로스 에이스 프론티어",
      "마크로스",
      "macross ace frontier",
      "マクロス",
      "반다이남코",
      "psp",
      "메카"
    ],
    "verification": [
      "PPSSPP"
    ],
    "latestWorklog": {
      "date": "2026-12-16",
      "title": "v1.0.0 첫 공개",
      "href": "/projects/macross-ace-frontier/updates/2026-12-16.html"
    }
  },
  {
    "title": "솔페쥬 ~Sweet harmony~",
    "href": "/projects/solfege-sweet-harmony/",
    "image": "/assets/images/solfege-sweet-harmony/2026-12-05-title-ko.webp",
    "imageAlt": "솔페쥬 한글 타이틀 화면",
    "imageFit": "cover",
    "platform": "PSP",
    "genre": "어드벤처",
    "subgenre": "음악",
    "type": "한국어 패치",
    "status": "public",
    "statusLabel": "베타 공개",
    "stage": 6,
    "version": "v1.0.4",
    "updated": "2026-12-10",
    "download": "https://github.com/ievy3/ievy3.github.io/releases/download/solfege-v1.0.4/Noctil_Patchworks_Offline_Solfege_Sweet_harmony_v1.0.4.zip",
    "releaseUrl": "https://github.com/ievy3/ievy3.github.io/releases/tag/solfege-v1.0.4",
    "releasePublishedAt": "2026-12-10T09:39:57Z",
    "totalDownloads": 237,
    "description": "어드벤처와 연주 파트로 이뤄진 음악 어드벤처",
    "keywords": [
      "솔페쥬",
      "솔페주",
      "solfege",
      "sweet harmony",
      "ソルフェージュ",
      "겅호",
      "psp",
      "음악",
      "어드벤처"
    ],
    "verification": [
      "PPSSPP",
      "PSP 실기"
    ],
    "latestWorklog": {
      "date": "2026-12-10",
      "title": "원본 해시 문제 수정 v1.0.3·v1.0.4",
      "href": "/projects/solfege-sweet-harmony/updates/2026-12-10.html"
    }
  },
  {
    "title": "산사라 나가 1×2",
    "href": "/projects/sansara-naga-1-2/",
    "image": "/assets/images/sansara-naga-1-2/2026-12-08-title-ko-card.webp",
    "imageAlt": "산사라 나가 1×2 한글 타이틀 화면",
    "imageFit": "cover",
    "platform": "GBA",
    "genre": "RPG",
    "subgenre": "판타지",
    "type": "한국어 패치",
    "status": "public",
    "statusLabel": "베타 공개",
    "stage": 6,
    "version": "v1.0.0",
    "updated": "2026-12-08",
    "download": "https://github.com/ievy3/ievy3.github.io/releases/download/sansara-v1.0.0/SansaraNaga1x2_KrPatcher_v1.0.0.zip",
    "releaseUrl": "https://github.com/ievy3/ievy3.github.io/releases/tag/sansara-v1.0.0",
    "releasePublishedAt": "2026-12-07T17:29:36Z",
    "totalDownloads": 236,
    "description": "용을 기르며 함께 싸우는 「산사라 나가」 1·2편 합본 RPG",
    "keywords": [
      "산사라 나가",
      "산사라나가",
      "sansara naga",
      "サンサーラ・ナーガ",
      "빅터",
      "gba",
      "rpg"
    ],
    "verification": [
      "mGBA"
    ],
    "latestWorklog": {
      "date": "2026-12-07",
      "title": "재검수 반영과 v1.0.0 첫 공개",
      "href": "/projects/sansara-naga-1-2/updates/2026-12-07.html"
    }
  },
  {
    "title": "라이트 판타지 II",
    "href": "/projects/light-fantasy-2/",
    "image": "/assets/images/light-fantasy-2/2026-12-07-title-card.webp",
    "imageAlt": "라이트 판타지 II 타이틀 화면",
    "imageFit": "cover",
    "platform": "SFC",
    "genre": "RPG",
    "subgenre": "판타지",
    "type": "한국어 패치",
    "status": "public",
    "statusLabel": "베타 공개",
    "stage": 6,
    "version": "v1.0.0",
    "updated": "2026-12-08",
    "download": "https://github.com/ievy3/ievy3.github.io/releases/download/lightfantasy2-v1.0.0/Noctil_Patchworks_Offline_Light_Fantasy_II_v1.0.0.zip",
    "releaseUrl": "https://github.com/ievy3/ievy3.github.io/releases/tag/lightfantasy2-v1.0.0",
    "releasePublishedAt": "2026-12-07T16:53:05Z",
    "totalDownloads": 399,
    "description": "전작 몇 세기 뒤의 세계에서 몬스터를 동료로 삼는 톤킨하우스의 판타지 RPG",
    "keywords": [
      "라이트 판타지 2",
      "라이트 판타지 II",
      "라이트판타지",
      "light fantasy ii",
      "light fantasy 2",
      "ライトファンタジーII",
      "톤킨하우스",
      "sfc",
      "rpg"
    ],
    "verification": [
      "Mesen 2"
    ],
    "latestWorklog": {
      "date": "2026-12-07",
      "title": "말풍선 그림과 v1.0.0 첫 공개",
      "href": "/projects/light-fantasy-2/updates/2026-12-07.html"
    }
  },
  {
    "title": "카드 마스터: 림사리아의 봉인",
    "href": "/projects/arcana/",
    "image": "/assets/images/arcana/2026-12-02-title-card.webp",
    "imageAlt": "카드 마스터 타이틀 화면(한글 부제)",
    "imageFit": "cover",
    "platform": "SFC",
    "genre": "RPG",
    "subgenre": "던전 탐험",
    "type": "한국어 패치",
    "status": "public",
    "statusLabel": "베타 공개",
    "stage": 6,
    "version": "v1.0.0",
    "updated": "2026-12-02",
    "download": "https://github.com/ievy3/ievy3.github.io/releases/download/cardmaster-v1.0.0/Noctil_Patchworks_Offline_Card_Master_v1.0.0.zip",
    "releaseUrl": "https://github.com/ievy3/ievy3.github.io/releases/tag/cardmaster-v1.0.0",
    "releasePublishedAt": "2026-12-02T14:24:16Z",
    "totalDownloads": 302,
    "description": "카드로 정령을 부르는 HAL 연구소의 1인칭 던전 RPG",
    "keywords": [
      "카드 마스터",
      "카드마스터",
      "림사리아의 봉인",
      "arcana",
      "card master",
      "カードマスター",
      "hal",
      "sfc",
      "rpg"
    ],
    "verification": [
      "Mesen 2"
    ],
    "latestWorklog": {
      "date": "2026-12-02",
      "title": "2차 확인과 v1.0.0 첫 공개",
      "href": "/projects/arcana/updates/2026-12-02.html"
    }
  },
  {
    "title": "학생회의 일존 Lv.2 포터블",
    "href": "/projects/seitokai-no-ichizon-lv2-portable/",
    "image": "/assets/images/seitokai-no-ichizon-lv2-portable/2026-12-01-title-ko.webp",
    "imageAlt": "학생회의 일존 Lv.2 포터블 한글 타이틀 화면",
    "imageFit": "cover",
    "platform": "PSP",
    "genre": "어드벤처",
    "subgenre": "코미디",
    "type": "한국어 패치",
    "status": "public",
    "statusLabel": "베타 공개",
    "stage": 6,
    "version": "v1.0.0",
    "updated": "2026-12-01",
    "download": "https://github.com/ievy3/ievy3.github.io/releases/download/ichizon-v1.0.0/Noctil_Patchworks_Offline_Seitokai_no_Ichizon_Lv2_v1.0.0.zip",
    "releaseUrl": "https://github.com/ievy3/ievy3.github.io/releases/tag/ichizon-v1.0.0",
    "releasePublishedAt": "2026-12-01T13:07:06Z",
    "totalDownloads": 197,
    "description": "학생회 임원들의 회의 수다를 그린 코미디 어드벤처",
    "keywords": [
      "학생회의 일존",
      "학생회의일존",
      "생도회의 일존",
      "seitokai no ichizon",
      "生徒会の一存",
      "가도카와",
      "psp",
      "어드벤처"
    ],
    "verification": [
      "PPSSPP",
      "PSP 실기"
    ],
    "latestWorklog": {
      "date": "2026-12-01",
      "title": "시험 플레이·감사와 v1.0.0 첫 공개",
      "href": "/projects/seitokai-no-ichizon-lv2-portable/updates/2026-12-01.html"
    }
  },
  {
    "title": "바케모노가타리 포터블",
    "href": "/projects/bakemonogatari-portable/",
    "image": "/assets/images/bakemonogatari-portable/2026-12-01-title-ko.webp",
    "imageAlt": "바케모노가타리 포터블 한글 타이틀 화면",
    "imageFit": "cover",
    "platform": "PSP",
    "genre": "어드벤처",
    "subgenre": "노벨",
    "type": "한국어 패치",
    "status": "public",
    "statusLabel": "베타 공개",
    "stage": 6,
    "version": "v1.0.0",
    "updated": "2026-12-01",
    "download": "https://github.com/ievy3/ievy3.github.io/releases/download/bakemono-v1.0.0/Noctil_Patchworks_Offline_Bakemonogatari_Portable_KO_v1.0.0.zip",
    "releaseUrl": "https://github.com/ievy3/ievy3.github.io/releases/tag/bakemono-v1.0.0",
    "releasePublishedAt": "2026-12-01T05:28:12Z",
    "totalDownloads": 264,
    "description": "니시오 이신의 소설 『바케모노가타리』를 바탕으로 한 PSP 어드벤처 게임",
    "keywords": [
      "바케모노가타리",
      "괴물이야기",
      "bakemonogatari",
      "化物語",
      "monogatari",
      "모노가타리",
      "어드벤처"
    ],
    "verification": [
      "PPSSPP"
    ],
    "latestWorklog": {
      "date": "2026-12-01",
      "title": "그림 마무리와 v1.0.0 첫 공개",
      "href": "/projects/bakemonogatari-portable/updates/2026-12-01.html"
    }
  },
  {
    "title": "구루 로직 챔프",
    "href": "/projects/guru-logi-champ/",
    "image": "/assets/images/guru-logi-champ/2026-12-01-title-ko-card.webp",
    "imageAlt": "구루 로직 챔프 한글 타이틀 화면",
    "imageFit": "cover",
    "platform": "GBA",
    "genre": "퍼즐",
    "type": "한국어 패치",
    "status": "public",
    "statusLabel": "베타 공개",
    "stage": 6,
    "version": "v1.0.0",
    "updated": "2026-12-01",
    "download": "https://github.com/ievy3/ievy3.github.io/releases/download/gurulogic-v1.0.0/GuruLogicChamp_KrPatcher_v1.0.0.zip",
    "releaseUrl": "https://github.com/ievy3/ievy3.github.io/releases/tag/gurulogic-v1.0.0",
    "releasePublishedAt": "2026-12-01T00:48:32Z",
    "totalDownloads": 249,
    "description": "오리 대포로 색 블록을 쏘아 그림을 맞추는 컴파일의 퍼즐 게임",
    "keywords": [
      "구루 로직 챔프",
      "구루 로지 챔프",
      "guru logic champ",
      "guru logi champ",
      "ぐるロジチャンプ",
      "컴파일",
      "gba",
      "퍼즐"
    ],
    "verification": [
      "mGBA"
    ],
    "latestWorklog": {
      "date": "2026-12-01",
      "title": "그림 전수 검사와 v1.0.0 첫 공개",
      "href": "/projects/guru-logi-champ/updates/2026-12-01.html"
    }
  },
  {
    "title": "사무라이 에볼루션 앵국 가이스트",
    "href": "/projects/samurai-evolution-oukoku-geist/",
    "image": "/assets/images/samurai-evolution-oukoku-geist/2026-11-29-title-ko-card.webp",
    "imageAlt": "사무라이 에볼루션 앵국 가이스트 한글 타이틀 화면",
    "imageFit": "cover",
    "platform": "GBA",
    "genre": "RPG",
    "subgenre": "판타지",
    "type": "한국어 패치",
    "status": "public",
    "statusLabel": "베타 공개",
    "stage": 6,
    "version": "v1.0.2",
    "updated": "2026-11-29",
    "download": "https://github.com/ievy3/ievy3.github.io/releases/download/samuraievo-v1.0.0/SamuraiEvolutionOukokuGeist_KrPatcher_v1.0.2.zip",
    "releaseUrl": "https://github.com/ievy3/ievy3.github.io/releases/tag/samuraievo-v1.0.0",
    "releasePublishedAt": "2026-11-29T05:27:52Z",
    "totalDownloads": 296,
    "description": "「엑스」를 무기 삼아 앵국을 모험하는 에닉스의 GBA RPG",
    "keywords": [
      "사무라이 에볼루션",
      "앵국 가이스트",
      "samurai evolution",
      "oukoku geist",
      "サムライエボリューション",
      "桜国ガイスト",
      "에닉스",
      "gba",
      "rpg"
    ],
    "verification": [
      "mGBA"
    ],
    "latestWorklog": {
      "date": "2026-11-29",
      "title": "배포 마무리와 v1.0.2 공개",
      "href": "/projects/samurai-evolution-oukoku-geist/updates/2026-11-29.html"
    }
  },
  {
    "title": "12RIVEN -the Ψcliminal of integral-",
    "href": "/projects/12riven/",
    "image": "/assets/images/12riven/2026-11-29-title.webp",
    "imageAlt": "12RIVEN 타이틀 화면",
    "imageFit": "cover",
    "platform": "PSP",
    "genre": "어드벤처",
    "subgenre": "서스펜스",
    "type": "한국어 패치",
    "status": "public",
    "statusLabel": "베타 공개",
    "stage": 6,
    "version": "v1.0.0",
    "updated": "2026-11-29",
    "download": "https://github.com/ievy3/ievy3.github.io/releases/download/12riven-v1.0.0/Noctil_Patchworks_Offline_12RIVEN_KO_v1.0.0.zip",
    "releaseUrl": "https://github.com/ievy3/ievy3.github.io/releases/tag/12riven-v1.0.0",
    "releasePublishedAt": "2026-11-29T02:44:53Z",
    "totalDownloads": 231,
    "description": "사이버프론트의 SF 서스펜스 어드벤처",
    "keywords": [
      "12riven",
      "12리븐",
      "트웰브 리븐",
      "the psi-climinal of integral",
      "integral",
      "인피니티",
      "kid",
      "cyberfront",
      "psp",
      "어드벤처"
    ],
    "verification": [
      "PPSSPP",
      "PSP 실기"
    ],
    "latestWorklog": {
      "date": "2026-11-29",
      "title": "마무리와 v1.0.0 첫 공개",
      "href": "/projects/12riven/updates/2026-11-29.html"
    }
  },
  {
    "title": ".hack//Link",
    "href": "/projects/hack-link/",
    "image": "/assets/images/hack-link/official-cover.webp",
    "imageAlt": ".hack//Link 일본판 PSP 패키지",
    "imageFit": "cover",
    "platform": "PSP",
    "genre": "RPG",
    "subgenre": "액션",
    "type": "한국어 패치",
    "status": "development",
    "statusLabel": "작업 중",
    "stage": 4,
    "version": "첫 공개 전",
    "updated": "2026-11-29",
    "totalDownloads": 0,
    "description": "「.hack」 시리즈의 액션 RPG",
    "keywords": [
      ".hack//link",
      "닷핵 링크",
      "닷핵",
      "hack link",
      "ドットハック",
      "반다이남코",
      "psp",
      "rpg"
    ],
    "verification": [
      "PPSSPP"
    ],
    "latestWorklog": {
      "date": "2026-11-29",
      "title": "필살기 그림과 화면 결함 수정",
      "href": "/projects/hack-link/updates/2026-11-29.html"
    }
  },
  {
    "title": "싸움대장 4 ~일년전쟁~",
    "href": "/projects/kenka-banchou-4/",
    "image": "/assets/images/kenka-banchou-4/official-cover.webp",
    "imageAlt": "喧嘩番長4 ~一年戦争~ 일본판 PSP 패키지",
    "imageFit": "cover",
    "platform": "PSP",
    "genre": "액션",
    "subgenre": "격투",
    "type": "한국어 패치",
    "status": "development",
    "statusLabel": "작업 중",
    "stage": 4,
    "version": "첫 공개 전",
    "updated": "2026-11-29",
    "totalDownloads": 0,
    "description": "1년 안에 최강의 번장을 노리는 액션 어드벤처",
    "keywords": [
      "싸움대장 4",
      "싸움대장",
      "켄카반쵸",
      "kenka banchou 4",
      "喧嘩番長4",
      "스파이크",
      "psp",
      "액션"
    ],
    "verification": [
      "PPSSPP"
    ],
    "latestWorklog": {
      "date": "2026-11-29",
      "title": "지도 창 수정과 그림 삽입",
      "href": "/projects/kenka-banchou-4/updates/2026-11-29.html"
    }
  },
  {
    "title": "싸움대장 5 ~사나이의 법칙~",
    "href": "/projects/kenka-banchou-5/",
    "image": "/assets/images/kenka-banchou-5/official-cover.webp",
    "imageAlt": "喧嘩番長5 ~漢の法則~ 일본판 PSP 패키지",
    "imageFit": "cover",
    "platform": "PSP",
    "genre": "액션",
    "subgenre": "격투",
    "type": "한국어 패치",
    "status": "development",
    "statusLabel": "작업 중",
    "stage": 4,
    "version": "첫 공개 전",
    "updated": "2026-11-29",
    "totalDownloads": 0,
    "description": "싸움으로 이름을 날리는 「싸움대장」 시리즈의 액션 어드벤처",
    "keywords": [
      "싸움대장 5",
      "싸움대장",
      "켄카반쵸",
      "kenka banchou 5",
      "喧嘩番長5",
      "스파이크",
      "psp",
      "액션"
    ],
    "verification": [
      "PPSSPP"
    ],
    "latestWorklog": {
      "date": "2026-11-29",
      "title": "문장 부호 마무리와 실행 파일 번역",
      "href": "/projects/kenka-banchou-5/updates/2026-11-29.html"
    }
  },
  {
    "title": "라이트 판타지",
    "href": "/projects/light-fantasy/",
    "image": "/assets/images/light-fantasy/2026-11-28-title-card.webp",
    "imageAlt": "라이트 판타지 타이틀 화면",
    "imageFit": "cover",
    "platform": "SFC",
    "genre": "RPG",
    "subgenre": "판타지",
    "type": "한국어 패치",
    "status": "public",
    "statusLabel": "베타 공개",
    "stage": 6,
    "version": "v0.9.1",
    "updated": "2026-11-28",
    "download": "https://github.com/ievy3/ievy3.github.io/releases/download/lightfantasy-v0.9.1/Noctil_Patchworks_Offline_Light_Fantasy_v0.9.1.zip",
    "releaseUrl": "https://github.com/ievy3/ievy3.github.io/releases/tag/lightfantasy-v0.9.1",
    "releasePublishedAt": "2026-11-28T09:37:41Z",
    "totalDownloads": 353,
    "description": "빛의 탑과 어둠의 탑을 오가는 톤킨하우스의 판타지 RPG",
    "keywords": [
      "라이트 판타지",
      "라이트판타지",
      "light fantasy",
      "ライトファンタジー",
      "톤킨하우스",
      "tonkinhouse",
      "sfc",
      "슈퍼패미컴",
      "rpg"
    ],
    "verification": [
      "Mesen 2"
    ],
    "latestWorklog": {
      "date": "2026-11-28",
      "title": "2차 검수와 v0.9.1 첫 공개",
      "href": "/projects/light-fantasy/updates/2026-11-28.html"
    }
  },
  {
    "title": "언체인 블레이즈 렉스",
    "href": "/projects/unchained-blades-rexx/",
    "image": "/assets/images/unchained-blades-rexx/2026-11-25-title-ko.webp",
    "imageAlt": "언체인 블레이즈 렉스 한글 타이틀 화면",
    "imageFit": "cover",
    "platform": "PSP",
    "genre": "RPG",
    "subgenre": "던전",
    "type": "한국어 패치",
    "status": "public",
    "statusLabel": "베타 공개",
    "stage": 6,
    "version": "v1.0.0",
    "updated": "2026-11-25",
    "download": "https://github.com/ievy3/ievy3.github.io/releases/download/unchained-v1.0.0/Noctil_Patchworks_Offline_UnchainBladesReXX_v1.0.0.zip",
    "releaseUrl": "https://github.com/ievy3/ievy3.github.io/releases/tag/unchained-v1.0.0",
    "releasePublishedAt": "2026-11-25T13:51:11Z",
    "totalDownloads": 324,
    "description": "몬스터를 동료로 삼는 언체인 시스템의 1인칭 던전 RPG",
    "keywords": [
      "언체인 블레이즈",
      "언체인 블레이즈 렉스",
      "언체인블레이즈",
      "unchained blades",
      "unchainblades rexx",
      "アンチェインブレイズ",
      "レクス",
      "furyu",
      "psp",
      "던전"
    ],
    "verification": [
      "PPSSPP",
      "PSP 실기"
    ],
    "latestWorklog": {
      "date": "2026-11-25",
      "title": "v1.0.0 첫 공개",
      "href": "/projects/unchained-blades-rexx/updates/2026-11-25.html"
    }
  },
  {
    "title": "미래일기 -13번째 일기 소유자- Re:write",
    "href": "/projects/mirai-nikki-13th-rewrite/",
    "image": "/assets/images/mirai-nikki-13th-rewrite/2026-11-20-title-ko.webp",
    "imageAlt": "미래일기 RE:WRITE 한글 타이틀 화면",
    "imageFit": "cover",
    "platform": "PSP",
    "genre": "어드벤처",
    "subgenre": "서스펜스",
    "type": "한국어 패치",
    "status": "public",
    "statusLabel": "베타 공개",
    "stage": 6,
    "version": "v1.0.3",
    "updated": "2026-11-23",
    "download": "https://github.com/ievy3/ievy3.github.io/releases/download/mirai-v1.0.3/Noctil_Patchworks_Offline_MiraiNikki_REWRITE_KO_v1.0.3.zip",
    "releaseUrl": "https://github.com/ievy3/ievy3.github.io/releases/tag/mirai-v1.0.3",
    "releasePublishedAt": "2026-11-22T16:27:24Z",
    "totalDownloads": 350,
    "description": "애니메이션 「미래일기」를 바탕으로 한 PSP용 어드벤처",
    "keywords": [
      "미래일기",
      "미래일기 re:write",
      "미래일기 리라이트",
      "mirai nikki",
      "future diary",
      "未来日記",
      "リライト",
      "psp",
      "어드벤처"
    ],
    "verification": [
      "PPSSPP"
    ],
    "latestWorklog": {
      "date": "2026-11-23",
      "title": "v1.0.3 공개",
      "href": "/projects/mirai-nikki-13th-rewrite/updates/2026-11-23.html"
    }
  },
  {
    "title": "코드:18",
    "href": "/projects/code-18/",
    "image": "/assets/images/code-18/2026-11-21-title-ko.webp",
    "imageAlt": "코드:18 한글 타이틀 화면",
    "imageFit": "cover",
    "platform": "PSP",
    "genre": "어드벤처",
    "subgenre": "노벨",
    "type": "한국어 패치",
    "status": "public",
    "statusLabel": "베타 공개",
    "stage": 6,
    "version": "v1.0.0",
    "updated": "2026-11-21",
    "download": "https://github.com/ievy3/ievy3.github.io/releases/download/code18-v1.0.0/Noctil_Patchworks_Offline_code18_ko_v1.0.0.zip",
    "releaseUrl": "https://github.com/ievy3/ievy3.github.io/releases/tag/code18-v1.0.0",
    "releasePublishedAt": "2026-11-21T08:10:46Z",
    "totalDownloads": 287,
    "description": "류세이 학원을 무대로 한 PSP용 SF 비주얼 노벨",
    "keywords": [
      "코드18",
      "코드:18",
      "코드 18",
      "code_18",
      "code 18",
      "コード_18",
      "사이버프론트",
      "cyberfront",
      "kid",
      "psp"
    ],
    "verification": [
      "PPSSPP",
      "PSP 실기"
    ],
    "latestWorklog": {
      "date": "2026-11-21",
      "title": "실기 확인과 1.0.0 공개",
      "href": "/projects/code-18/updates/2026-11-21.html"
    }
  },
  {
    "title": "드래곤 드라이브: 월드 D 브레이크",
    "href": "/projects/dragon-drive-world-d-break/",
    "image": "/assets/images/dragon-drive-world-d-break/2026-11-20-title-ko-card.webp",
    "imageAlt": "드래곤 드라이브 월드 D 브레이크 한글 타이틀 화면",
    "imageFit": "cover",
    "platform": "GBA",
    "genre": "RPG",
    "subgenre": "배틀",
    "type": "한국어 패치",
    "status": "public",
    "statusLabel": "베타 공개",
    "stage": 6,
    "version": "v0.9.0",
    "updated": "2026-11-20",
    "download": "https://github.com/ievy3/ievy3.github.io/releases/download/dragondrive-v0.9.0/DragonDriveWorldDBreak_KrPatcher_v0.9.0.zip",
    "releaseUrl": "https://github.com/ievy3/ievy3.github.io/releases/tag/dragondrive-v0.9.0",
    "releasePublishedAt": "2026-11-19T16:22:38Z",
    "totalDownloads": 445,
    "description": "애니메이션 「드래곤 드라이브」를 바탕으로 한 GBA용 배틀 RPG",
    "keywords": [
      "드래곤 드라이브",
      "드래곤드라이브",
      "월드 d 브레이크",
      "월드d브레이크",
      "dragon drive",
      "world d break",
      "ドラゴンドライブ",
      "ワールドDブレイク",
      "gba",
      "rpg"
    ],
    "verification": [
      "mGBA"
    ],
    "latestWorklog": {
      "date": "2026-11-20",
      "title": "배포 꾸러미와 v0.9.0 공개",
      "href": "/projects/dragon-drive-world-d-break/updates/2026-11-20.html"
    }
  },
  {
    "title": "F-ZERO 클라이맥스",
    "href": "/projects/f-zero-climax/",
    "image": "/assets/images/f-zero-climax/2026-11-18-title-ko-card.webp",
    "imageAlt": "F-ZERO 클라이맥스 한글 타이틀 화면",
    "imageFit": "cover",
    "platform": "GBA",
    "genre": "레이싱",
    "subgenre": "SF",
    "type": "한국어 패치",
    "status": "public",
    "statusLabel": "베타 공개",
    "stage": 6,
    "version": "v1.0.0",
    "updated": "2026-11-18",
    "download": "https://github.com/ievy3/ievy3.github.io/releases/download/fzero-v1.0.0/FZeroClimax_KrPatcher_v1.0.0.zip",
    "releaseUrl": "https://github.com/ievy3/ievy3.github.io/releases/tag/fzero-v1.0.0",
    "releasePublishedAt": "2026-11-18T07:55:36Z",
    "totalDownloads": 488,
    "description": "애니메이션 「F-ZERO 팔콘 전설」 이야기를 레이스로 따라가는 GBA용 SF 레이싱",
    "keywords": [
      "f-zero",
      "f-zero climax",
      "에프제로",
      "에프제로 클라이맥스",
      "f-zero 클라이맥스",
      "エフゼロ",
      "クライマックス",
      "gba",
      "닌텐도",
      "레이싱"
    ],
    "verification": [
      "mGBA"
    ],
    "latestWorklog": {
      "date": "2026-11-18",
      "title": "1.0.0 공개와 화면 정리",
      "href": "/projects/f-zero-climax/updates/2026-11-18.html"
    }
  },
  {
    "title": "듀나미스 15",
    "href": "/projects/dunamis15/",
    "image": "/assets/images/dunamis15/2026-11-17-title-ko.webp",
    "imageAlt": "듀나미스 15 한글 타이틀 화면",
    "imageFit": "cover",
    "platform": "PSP",
    "genre": "어드벤처",
    "subgenre": "노벨",
    "type": "한국어 패치",
    "status": "public",
    "statusLabel": "베타 공개",
    "stage": 6,
    "version": "v1.0.1",
    "updated": "2026-11-17",
    "download": "https://github.com/ievy3/ievy3.github.io/releases/download/dunamis15-v1.0.1/Noctil_Patchworks_Offline_DUNAMIS15_KO_v1.0.1.zip",
    "releaseUrl": "https://github.com/ievy3/ievy3.github.io/releases/tag/dunamis15-v1.0.1",
    "releasePublishedAt": "2026-11-17T11:54:02Z",
    "totalDownloads": 336,
    "description": "5pb의 서스펜스 어드벤처 노벨",
    "keywords": [
      "듀나미스 15",
      "듀나미스15",
      "두나미스15",
      "dunamis15",
      "dunamis 15",
      "デュナミス15",
      "5pb",
      "psp",
      "노벨"
    ],
    "verification": [
      "PPSSPP",
      "PSP 실기"
    ],
    "latestWorklog": {
      "date": "2026-11-17",
      "title": "한글 오프닝 영상과 v1.0.1 공개",
      "href": "/projects/dunamis15/updates/2026-11-17.html"
    }
  },
  {
    "title": "컨셉션 II: 일곱 별의 인도와 마수의 미궁",
    "href": "/projects/conception-2/",
    "image": "/assets/images/conception-2/official-cover.webp",
    "imageAlt": "コンセプションII 七星の導きとマズルの悪夢 일본판 PS Vita 패키지",
    "imageFit": "cover",
    "platform": "PS Vita",
    "genre": "RPG",
    "subgenre": "던전",
    "type": "한국어 패치",
    "status": "development",
    "statusLabel": "작업 중",
    "stage": 5,
    "version": "첫 공개 전",
    "updated": "2026-11-17",
    "totalDownloads": 0,
    "description": "던전 탐색 RPG와 연애 시뮬레이션이 섞인 PS Vita용 스파이크 춘소프트 작품",
    "keywords": [
      "컨셉션 2",
      "컨셉션 II",
      "컨셉션2",
      "conception ii",
      "conception 2",
      "コンセプションII",
      "七星の導き",
      "스파이크 춘소프트",
      "ps vita",
      "vita"
    ],
    "verification": [
      "Vita3K"
    ],
    "latestWorklog": {
      "date": "2026-11-17",
      "title": "영어 표기 정리",
      "href": "/projects/conception-2/updates/2026-11-17.html"
    }
  },
  {
    "title": "비오라트의 아틀리에",
    "href": "/projects/atelier-viorate/",
    "image": "/assets/images/atelier-viorate/2026-11-15-title-ko.webp",
    "imageAlt": "비오라트의 아틀리에 한글 타이틀 화면",
    "imageFit": "cover",
    "platform": "PSP",
    "genre": "RPG",
    "subgenre": "연금술",
    "type": "한국어 패치",
    "status": "public",
    "statusLabel": "베타 공개",
    "stage": 6,
    "version": "v1.0.1",
    "updated": "2026-11-17",
    "download": "https://github.com/ievy3/ievy3.github.io/releases/download/viorate-v1.0.1/Noctil_Patchworks_Offline_Atelier_Viorate_v1.0.1.zip",
    "releaseUrl": "https://github.com/ievy3/ievy3.github.io/releases/tag/viorate-v1.0.1",
    "releasePublishedAt": "2026-11-16T15:25:03Z",
    "totalDownloads": 597,
    "description": "연금술사 비오라트가 채집·조합·전투로 모험하는 PSP용 아틀리에 시리즈 RPG",
    "keywords": [
      "비오라트의 아틀리에",
      "비오라트",
      "아틀리에",
      "그람나트의 연금술사 2",
      "군청빛 추억",
      "atelier viorate",
      "ヴィオラートのアトリエ",
      "グラムナートの錬金術士",
      "거스트",
      "gust",
      "psp"
    ],
    "verification": [
      "PPSSPP",
      "PSP-1000"
    ],
    "latestWorklog": {
      "date": "2026-11-17",
      "title": "영상 한글화와 v1.0.1",
      "href": "/projects/atelier-viorate/updates/2026-11-17.html"
    }
  },
  {
    "title": "유디의 아틀리에",
    "href": "/projects/atelier-judie/",
    "image": "/assets/images/atelier-judie/2026-11-15-title-ko.webp",
    "imageAlt": "유디의 아틀리에 한글 타이틀 화면",
    "imageFit": "cover",
    "platform": "PSP",
    "genre": "RPG",
    "subgenre": "연금술",
    "type": "한국어 패치",
    "status": "public",
    "statusLabel": "베타 공개",
    "stage": 6,
    "version": "v1.0.0",
    "updated": "2026-11-15",
    "download": "https://github.com/ievy3/ievy3.github.io/releases/download/judie-v1.0.0/Noctil_Patchworks_Offline_JudieAtelier_KO_v1.0.0.zip",
    "releaseUrl": "https://github.com/ievy3/ievy3.github.io/releases/tag/judie-v1.0.0",
    "releasePublishedAt": "2026-11-15T12:11:37Z",
    "totalDownloads": 423,
    "description": "연금술사 유디트의 채집·조합·전투 모험을 그린 PSP용 아틀리에 시리즈 RPG",
    "keywords": [
      "유디의 아틀리에",
      "유디트",
      "아틀리에",
      "그람나트의 연금술사",
      "atelier judie",
      "ユーディーのアトリエ",
      "グラムナートの錬金術士",
      "거스트",
      "gust",
      "psp"
    ],
    "verification": [
      "PPSSPP",
      "PSP-1000"
    ],
    "latestWorklog": {
      "date": "2026-11-14",
      "title": "마무리 점검과 v1.0.0 배포 준비",
      "href": "/projects/atelier-judie/updates/2026-11-14.html"
    }
  },
  {
    "title": "봄버맨 제터스",
    "href": "/projects/bomberman-jetters/",
    "image": "/assets/images/bomberman-jetters/2026-11-14-title-ko-card.webp",
    "imageAlt": "봄버맨 제터스 한글 타이틀 화면",
    "imageFit": "cover",
    "platform": "GBA",
    "genre": "액션",
    "subgenre": "폭탄",
    "type": "한국어 패치",
    "status": "public",
    "statusLabel": "베타 공개",
    "stage": 6,
    "version": "v1.0.0",
    "updated": "2026-11-14",
    "download": "https://github.com/ievy3/ievy3.github.io/releases/download/jetters-v1.0.0/BombermanJetters_KrPatcher_v1.0.0.zip",
    "releaseUrl": "https://github.com/ievy3/ievy3.github.io/releases/tag/jetters-v1.0.0",
    "releasePublishedAt": "2026-11-14T09:51:24Z",
    "totalDownloads": 372,
    "description": "폭탄을 놓아 길을 열고 적과 겨루는 GBA용 봄버맨 액션",
    "keywords": [
      "봄버맨",
      "봄버맨 제터스",
      "봄버맨 제타즈",
      "전설의 봄버맨",
      "bomberman",
      "bomberman jetters",
      "ボンバーマンジェッターズ",
      "伝説のボンバーマン",
      "gba",
      "허드슨"
    ],
    "verification": [
      "mGBA"
    ],
    "latestWorklog": {
      "date": "2026-11-14",
      "title": "검수 반영과 v1.0.0 공개",
      "href": "/projects/bomberman-jetters/updates/2026-11-14.html"
    }
  },
  {
    "title": "토마토 어드벤처",
    "href": "/projects/tomato-adventure/",
    "image": "/assets/images/tomato-adventure/2026-11-10-title-ko-card.webp",
    "imageAlt": "토마토 어드벤처 한글 타이틀 화면",
    "imageFit": "cover",
    "platform": "GBA",
    "genre": "RPG",
    "subgenre": "판타지",
    "type": "한국어 패치",
    "status": "public",
    "statusLabel": "베타 공개",
    "stage": 6,
    "version": "v1.0.0",
    "updated": "2026-11-10",
    "download": "https://github.com/ievy3/ievy3.github.io/releases/download/tomato-v1.0.0/TomatoAdventure_KrPatcher_v1.0.0.zip",
    "releaseUrl": "https://github.com/ievy3/ievy3.github.io/releases/tag/tomato-v1.0.0",
    "releasePublishedAt": "2026-11-10T12:10:58Z",
    "totalDownloads": 304,
    "description": "토마토 왕국을 노리는 악당에 맞서는 GBA용 RPG",
    "keywords": [
      "토마토 어드벤처",
      "토마토 어드벤쳐",
      "tomato adventure",
      "トマトアドベンチャー",
      "gba",
      "알파드림",
      "닌텐도",
      "기믹"
    ],
    "verification": [
      "mGBA"
    ],
    "latestWorklog": {
      "date": "2026-11-10",
      "title": "한글 표시부터 v1.0.0 공개까지",
      "href": "/projects/tomato-adventure/updates/2026-11-10.html"
    }
  },
  {
    "title": "마크로스 트라이앵글 프론티어",
    "href": "/projects/macross-triangle-frontier/",
    "image": "/assets/images/macross-triangle-frontier/2026-11-08-title-ko.webp",
    "imageAlt": "마크로스 트라이앵글 프론티어 한글 타이틀 화면",
    "imageFit": "cover",
    "platform": "PSP",
    "genre": "액션",
    "subgenre": "메카",
    "type": "한국어 패치",
    "status": "public",
    "statusLabel": "베타 공개",
    "stage": 6,
    "version": "v0.9.1",
    "updated": "2026-11-16",
    "download": "https://github.com/ievy3/ievy3.github.io/releases/download/macrosstf-v0.9.1/Noctil_Patchworks_Offline_Macross_Triangle_Frontier_KOR_v0.9.1.zip",
    "releaseUrl": "https://github.com/ievy3/ievy3.github.io/releases/tag/macrosstf-v0.9.1",
    "releasePublishedAt": "2026-11-16T13:12:42Z",
    "totalDownloads": 680,
    "description": "TV 애니메이션 『마크로스 F』를 바탕으로 한 PSP 메카 액션 게임",
    "keywords": [
      "마크로스",
      "마크로스 f",
      "마크로스 프론티어",
      "트라이앵글 프론티어",
      "macross",
      "macross triangle frontier",
      "マクロス",
      "トライアングルフロンティア",
      "발키리",
      "메카"
    ],
    "verification": [
      "PPSSPP",
      "PSP-1000"
    ],
    "latestWorklog": {
      "date": "2026-11-16",
      "title": "실기 미션 멈춤 수정과 v0.9.1",
      "href": "/projects/macross-triangle-frontier/updates/2026-11-16.html"
    }
  },
  {
    "title": "컨셉션: 내 아이를 낳아줘",
    "href": "/projects/conception/",
    "image": "/assets/images/conception/2026-11-07-title-ko.webp",
    "imageAlt": "컨셉션 한글 타이틀 화면",
    "imageFit": "cover",
    "platform": "PSP",
    "genre": "RPG",
    "subgenre": "던전 탐험",
    "type": "한국어 패치",
    "status": "public",
    "statusLabel": "베타 공개",
    "stage": 6,
    "version": "v0.9.0",
    "updated": "2026-11-07",
    "download": "https://github.com/ievy3/ievy3.github.io/releases/download/conception-v0.9.0/Noctil_Patchworks_Offline_Conception_v0.9.0.zip",
    "releaseUrl": "https://github.com/ievy3/ievy3.github.io/releases/tag/conception-v0.9.0",
    "releasePublishedAt": "2026-11-07T13:14:29Z",
    "totalDownloads": 463,
    "description": "「별의 자식」을 낳을 수 있는 소녀들과 던전을 탐험하는 PSP 롤플레잉 게임",
    "keywords": [
      "컨셉션",
      "콘셉션",
      "내 아이를 낳아줘",
      "conception",
      "コンセプション",
      "俺の子供を産んでくれ",
      "별의 자식",
      "던전"
    ],
    "verification": [
      "PPSSPP",
      "PSP-1000"
    ],
    "latestWorklog": {
      "date": "2026-11-07",
      "title": "배포 직전 점검과 v0.9.0 공개",
      "href": "/projects/conception/updates/2026-11-07.html"
    }
  },
  {
    "title": "샤이닝 하츠",
    "href": "/projects/shining-hearts/",
    "image": "/assets/images/shining-hearts/2026-11-03-title-ko.webp",
    "imageAlt": "샤이닝 하츠 한글 타이틀 화면",
    "imageFit": "cover",
    "platform": "PSP",
    "genre": "RPG",
    "subgenre": "판타지",
    "type": "한국어 패치",
    "status": "public",
    "statusLabel": "베타 공개",
    "stage": 6,
    "version": "v0.9.2",
    "updated": "2026-11-23",
    "download": "https://github.com/ievy3/ievy3.github.io/releases/download/shininghearts-v0.9.2/Noctil_Patchworks_Offline_Shining_Hearts_v0.9.2.zip",
    "releaseUrl": "https://github.com/ievy3/ievy3.github.io/releases/tag/shininghearts-v0.9.2",
    "releasePublishedAt": "2026-11-23T13:35:38Z",
    "totalDownloads": 1365,
    "description": "섬의 빵집을 무대로 한 세가 『샤이닝』 시리즈의 PSP 롤플레잉 게임",
    "keywords": [
      "샤이닝 하츠",
      "shining hearts",
      "シャイニング・ハーツ",
      "샤이닝",
      "shining",
      "세가",
      "sega",
      "빵"
    ],
    "verification": [
      "PPSSPP",
      "PSP-1000"
    ],
    "latestWorklog": {
      "date": "2026-11-23",
      "title": "첫 빵 배달 멈춤 수정과 v0.9.2",
      "href": "/projects/shining-hearts/updates/2026-11-23.html"
    }
  },
  {
    "title": "매지컬 봉신",
    "href": "/projects/magical-houshin/",
    "image": "/assets/images/magical-houshin/2026-11-01-title-ko-card.webp",
    "imageAlt": "매지컬 봉신 한글 타이틀 화면",
    "imageFit": "cover",
    "platform": "GBA",
    "genre": "RPG",
    "subgenre": "판타지",
    "type": "한국어 패치",
    "status": "public",
    "statusLabel": "베타 공개",
    "stage": 6,
    "version": "v0.9.0",
    "updated": "2026-11-02",
    "download": "https://github.com/ievy3/ievy3.github.io/releases/download/houshin-v0.9.0/MagicalHoushin_KrPatcher_v0.9.0.zip",
    "releaseUrl": "https://github.com/ievy3/ievy3.github.io/releases/tag/houshin-v0.9.0",
    "releasePublishedAt": "2026-11-01T15:26:38Z",
    "totalDownloads": 563,
    "description": "『봉신연의』를 바탕으로 한 코에이의 GBA 롤플레잉 게임",
    "keywords": [
      "매지컬 봉신",
      "매지컬봉신",
      "봉신",
      "봉신연의",
      "マジカル封神",
      "magical houshin",
      "코에이",
      "koei"
    ],
    "verification": [
      "mGBA"
    ],
    "latestWorklog": {
      "date": "2026-11-01",
      "title": "v0.9.0 공개 검수판",
      "href": "/projects/magical-houshin/updates/2026-11-01.html"
    }
  },
  {
    "title": "샤이닝 아크",
    "href": "/projects/shining-ark/",
    "image": "/assets/images/shining-ark/2026-11-01-title.webp",
    "imageAlt": "샤이닝 아크 한글 타이틀 화면",
    "imageFit": "cover",
    "platform": "PSP",
    "genre": "RPG",
    "subgenre": "판타지",
    "type": "한국어 패치",
    "status": "public",
    "statusLabel": "베타 공개",
    "stage": 6,
    "version": "v0.9.0",
    "updated": "2026-11-01",
    "download": "https://github.com/ievy3/ievy3.github.io/releases/download/shiningark-v0.9.0/Noctil_Patchworks_Offline_ShiningArk_v0.9.0.zip",
    "releaseUrl": "https://github.com/ievy3/ievy3.github.io/releases/tag/shiningark-v0.9.0",
    "releasePublishedAt": "2026-11-01T05:39:03Z",
    "totalDownloads": 832,
    "description": "세가 『샤이닝』 시리즈의 PSP 롤플레잉 게임",
    "keywords": [
      "샤이닝 아크",
      "shining ark",
      "シャイニング・アーク",
      "샤이닝",
      "shining",
      "세가",
      "sega"
    ],
    "verification": [
      "PPSSPP",
      "PSP-1000"
    ],
    "latestWorklog": {
      "date": "2026-11-01",
      "title": "그림 마무리와 v0.9.0 공개",
      "href": "/projects/shining-ark/updates/2026-11-01.html"
    }
  },
  {
    "title": "샤이닝 블레이드",
    "href": "/projects/shining-blade/",
    "image": "/assets/images/shining-blade/2026-10-30-title.webp",
    "imageAlt": "샤이닝 블레이드 타이틀 화면",
    "imageFit": "cover",
    "platform": "PSP",
    "genre": "SRPG",
    "subgenre": "판타지",
    "type": "한국어 패치",
    "status": "public",
    "statusLabel": "베타 공개",
    "stage": 6,
    "version": "v0.9.2",
    "updated": "2026-12-08",
    "download": "https://github.com/ievy3/ievy3.github.io/releases/download/shiningblade-v0.9.2/Noctil_Patchworks_Offline_ShiningBlade_v0.9.2.zip",
    "releaseUrl": "https://github.com/ievy3/ievy3.github.io/releases/tag/shiningblade-v0.9.2",
    "releasePublishedAt": "2026-12-08T12:30:23Z",
    "totalDownloads": 1077,
    "description": "세가 『샤이닝』 시리즈의 PSP 시뮬레이션 RPG",
    "keywords": [
      "샤이닝 블레이드",
      "shining blade",
      "シャイニング・ブレイド",
      "샤이닝",
      "shining",
      "세가",
      "sega",
      "srpg",
      "로젤린데"
    ],
    "verification": [
      "PPSSPP"
    ],
    "latestWorklog": {
      "date": "2026-12-08",
      "title": "전투 구조물 이름 수정과 v0.9.2",
      "href": "/projects/shining-blade/updates/2026-12-08.html"
    }
  },
  {
    "title": "신 우리들의 태양: 역습의 사바타",
    "href": "/projects/shin-bokura-no-taiyou/",
    "image": "/assets/images/shin-bokura-no-taiyou/2026-10-26-title-ko-card.webp",
    "imageAlt": "신 우리들의 태양: 역습의 사바타 한글 타이틀 화면",
    "imageFit": "cover",
    "platform": "GBA",
    "genre": "RPG",
    "subgenre": "액션",
    "type": "한국어 패치",
    "status": "public",
    "statusLabel": "베타 공개",
    "stage": 6,
    "version": "v0.9.4",
    "updated": "2026-10-26",
    "download": "https://github.com/ievy3/ievy3.github.io/releases/download/sabata-v0.9.4/Boktai3SabatasCounterattack_KrPatcher_v0.9.4.zip",
    "releaseUrl": "https://github.com/ievy3/ievy3.github.io/releases/tag/sabata-v0.9.4",
    "releasePublishedAt": "2026-10-26T09:47:38Z",
    "totalDownloads": 297,
    "description": "태양빛으로 싸우는 코나미의 GBA 태양 액션 RPG, 『우리들의 태양』 시리즈 세 번째 작품",
    "keywords": [
      "신 우리들의 태양",
      "우리들의 태양",
      "역습의 사바타",
      "사바타",
      "boktai",
      "boktai 3",
      "新・ボクらの太陽",
      "ボクらの太陽",
      "逆襲のサバタ",
      "코나미",
      "konami",
      "코지마 히데오",
      "장고",
      "태양 센서"
    ],
    "verification": [
      "mGBA"
    ],
    "latestWorklog": {
      "date": "2026-10-26",
      "title": "그림 202장 한글화와 v0.9.4 공개",
      "href": "/projects/shin-bokura-no-taiyou/updates/2026-10-26.html"
    }
  },
  {
    "title": "GTA 신다코 크로니클",
    "href": "/projects/gta-sindacco-chronicles/",
    "image": "/assets/images/gta-sindacco-chronicles/2026-10-24-loading-ko.webp",
    "imageAlt": "GTA 신다코 크로니클 한글 로딩 화면",
    "imageFit": "cover",
    "platform": "PSP",
    "genre": "액션",
    "subgenre": "오픈 월드",
    "type": "한국어 패치",
    "status": "public",
    "statusLabel": "베타 공개",
    "stage": 6,
    "version": "v0.9.0",
    "updated": "2026-10-25",
    "download": "https://github.com/ievy3/ievy3.github.io/releases/download/gtasc-v0.9.0/Noctil_Patchworks_Offline_GTA-SC_ko_v0.9.0.zip",
    "releaseUrl": "https://github.com/ievy3/ievy3.github.io/releases/tag/gtasc-v0.9.0",
    "releasePublishedAt": "2026-10-25T09:49:09Z",
    "totalDownloads": 230,
    "description": "GTA 리버티 시티 스토리즈를 바탕으로 1998년 리버티 시티의 마피아 전쟁을 그린 팬 제작 토털 컨버전 모드",
    "keywords": [
      "gta",
      "신다코 크로니클",
      "sindacco chronicles",
      "그랜드 테프트 오토",
      "grand theft auto",
      "리버티 시티 스토리즈",
      "liberty city stories",
      "barcode studia",
      "모드",
      "오픈 월드"
    ],
    "verification": [
      "PPSSPP",
      "PSP-1000"
    ],
    "latestWorklog": {
      "date": "2026-10-25",
      "title": "v0.9.0 공개",
      "href": "/projects/gta-sindacco-chronicles/updates/2026-10-25.html"
    }
  },
  {
    "title": "마블 얼티밋 얼라이언스",
    "href": "/projects/marvel-ultimate-alliance/",
    "image": "/assets/images/marvel-ultimate-alliance/2026-10-25-title-ko.webp",
    "imageAlt": "마블 얼티밋 얼라이언스 한글 타이틀 화면",
    "imageFit": "cover",
    "platform": "PSP",
    "genre": "RPG",
    "subgenre": "액션",
    "type": "한국어 패치",
    "status": "public",
    "statusLabel": "베타 공개",
    "stage": 6,
    "version": "v0.9.0",
    "updated": "2026-10-25",
    "download": "https://github.com/ievy3/ievy3.github.io/releases/download/mua-v0.9.0/Noctil_Patchworks_Offline_MUA_KO_v0.9.0.zip",
    "releaseUrl": "https://github.com/ievy3/ievy3.github.io/releases/tag/mua-v0.9.0",
    "releasePublishedAt": "2026-10-25T03:47:32Z",
    "totalDownloads": 433,
    "description": "마블의 영웅들로 팀을 짜 우주적 위협에 맞서는 액션 RPG",
    "keywords": [
      "마블 얼티밋 얼라이언스",
      "얼티밋 얼라이언스",
      "marvel ultimate alliance",
      "mua",
      "마블",
      "액티비전",
      "activision",
      "스파이더맨",
      "캡틴 아메리카"
    ],
    "verification": [
      "PPSSPP",
      "PSP-1000"
    ],
    "latestWorklog": {
      "date": "2026-10-25",
      "title": "실기 확인 수정과 v0.9.0 공개",
      "href": "/projects/marvel-ultimate-alliance/updates/2026-10-25.html"
    }
  },
  {
    "title": "사쿠라장의 애완 그녀",
    "href": "/projects/sakurasou-no-pet-na-kanojo/",
    "image": "/assets/images/sakurasou-no-pet-na-kanojo/2026-10-18-title-ko.webp",
    "imageAlt": "사쿠라장의 애완 그녀 한글 타이틀 화면",
    "imageFit": "cover",
    "platform": "PSP",
    "genre": "어드벤처",
    "subgenre": "연애",
    "type": "한국어 패치",
    "status": "public",
    "statusLabel": "베타 공개",
    "stage": 6,
    "version": "v0.9.0",
    "updated": "2026-10-19",
    "download": "https://github.com/ievy3/ievy3.github.io/releases/download/spk-v0.9.0/Noctil_Patchworks_Offline_Sakurasou_v0.9.0.zip",
    "releaseUrl": "https://github.com/ievy3/ievy3.github.io/releases/tag/spk-v0.9.0",
    "releasePublishedAt": "2026-10-18T15:08:35Z",
    "totalDownloads": 359,
    "description": "가모시다 하지메의 라이트 노벨이 원작인 PSP 학원 러브코미디 어드벤처",
    "keywords": [
      "사쿠라장의 애완 그녀",
      "사쿠라장",
      "애완 그녀",
      "sakurasou",
      "pet na kanojo",
      "さくら荘のペットな彼女",
      "시이나 마시로",
      "러브코미디"
    ],
    "verification": [
      "PPSSPP",
      "PSP-1000"
    ],
    "latestWorklog": {
      "date": "2026-10-18",
      "title": "화면 검수·실기 확인과 v0.9.0 공개",
      "href": "/projects/sakurasou-no-pet-na-kanojo/updates/2026-10-18.html"
    }
  },
  {
    "title": "크로노아 히어로즈: 전설의 스타 메달",
    "href": "/projects/klonoa-heroes/",
    "image": "/assets/images/klonoa-heroes/2026-10-15-title-ko-card.webp",
    "imageAlt": "크로노아 히어로즈 한글 타이틀 화면",
    "imageFit": "cover",
    "platform": "GBA",
    "genre": "RPG",
    "subgenre": "액션",
    "type": "한국어 패치",
    "status": "public",
    "statusLabel": "베타 공개",
    "stage": 6,
    "version": "v1.0.1",
    "updated": "2026-10-17",
    "download": "https://github.com/ievy3/ievy3.github.io/releases/download/kh-v1.0.1/KlonoaHeroes_KO_v1.0.1.zip",
    "releaseUrl": "https://github.com/ievy3/ievy3.github.io/releases/tag/kh-v1.0.1",
    "releasePublishedAt": "2026-10-17T00:25:56Z",
    "totalDownloads": 682,
    "description": "『바람의 크로노아』 시리즈의 캐릭터들이 등장하는 남코의 GBA 액션 RPG",
    "keywords": [
      "크로노아 히어로즈",
      "크로노아",
      "바람의 크로노아",
      "klonoa heroes",
      "klonoa",
      "クロノアヒーローズ",
      "전설의 스타 메달",
      "namco",
      "남코"
    ],
    "verification": [
      "mGBA"
    ],
    "latestWorklog": {
      "date": "2026-10-17",
      "title": "v1.0.1 수정판",
      "href": "/projects/klonoa-heroes/updates/2026-10-17.html"
    }
  },
  {
    "title": "무쌍 오로치 2 스페셜",
    "href": "/projects/musou-orochi2-special/",
    "image": "/assets/images/musou-orochi2-special/2026-10-15-title.webp",
    "imageAlt": "무쌍 오로치 2 스페셜 타이틀 화면",
    "imageFit": "cover",
    "platform": "PSP",
    "genre": "액션",
    "subgenre": "무쌍",
    "type": "한국어 패치",
    "status": "public",
    "statusLabel": "베타 공개",
    "stage": 6,
    "version": "v0.9.1",
    "updated": "2026-11-23",
    "download": "https://github.com/ievy3/ievy3.github.io/releases/download/orochi2-v0.9.1/Noctil_Patchworks_Offline_Orochi2_v0.9.1.zip",
    "releaseUrl": "https://github.com/ievy3/ievy3.github.io/releases/tag/orochi2-v0.9.1",
    "releasePublishedAt": "2026-11-23T13:20:59Z",
    "totalDownloads": 1009,
    "description": "삼국지·전국 무장과 신화 속 영웅이 함께 싸우는 코에이 테크모의 PSP 무쌍 액션",
    "keywords": [
      "무쌍 오로치",
      "무쌍 오로치 2",
      "무쌍 orochi",
      "musou orochi",
      "warriors orochi",
      "無双OROCHI2",
      "코에이",
      "액션"
    ],
    "verification": [
      "PPSSPP",
      "PSP-1000"
    ],
    "latestWorklog": {
      "date": "2026-11-23",
      "title": "무기 연성 확인창 수정과 v0.9.1",
      "href": "/projects/musou-orochi2-special/updates/2026-11-23.html"
    }
  },
  {
    "title": "Shadow of Memories",
    "href": "/projects/shadow-of-memories/",
    "image": "/assets/images/shadow-of-memories/2026-10-12-title-ko.webp",
    "imageAlt": "Shadow of Memories 한글 부제가 들어간 타이틀 화면",
    "imageFit": "cover",
    "platform": "PSP",
    "genre": "어드벤처",
    "subgenre": "미스터리",
    "type": "한국어 패치",
    "status": "public",
    "statusLabel": "베타 공개",
    "stage": 6,
    "version": "v0.9.1",
    "updated": "2026-10-14",
    "download": "https://github.com/ievy3/ievy3.github.io/releases/download/som-v0.9.1/Noctil_Patchworks_Offline_SoM_v0.9.1.zip",
    "releaseUrl": "https://github.com/ievy3/ievy3.github.io/releases/tag/som-v0.9.1",
    "releasePublishedAt": "2026-10-14T11:50:48Z",
    "totalDownloads": 789,
    "description": "살해당한 주인공이 시간을 거슬러 자신의 죽음을 막으려 하는 시간 여행 어드벤처",
    "keywords": [
      "섀도우 오브 메모리즈",
      "쉐도우 오브 메모리즈",
      "shadow of memories",
      "shadow of destiny",
      "konami",
      "어드벤처"
    ],
    "verification": [
      "PPSSPP",
      "PSP-1000"
    ],
    "latestWorklog": {
      "date": "2026-10-14",
      "title": "공개 뒤 번역 다듬기와 v0.9.1 공개",
      "href": "/projects/shadow-of-memories/updates/2026-10-14.html"
    }
  },
  {
    "title": "듀라라라!! 3way standoff -alley-",
    "href": "/projects/durarara-3way-standoff-alley/",
    "image": "/assets/images/durarara-3way-standoff-alley/2026-10-12-title-ko.webp",
    "imageAlt": "듀라라라!! 3way standoff -alley- 한글 타이틀 화면",
    "imageFit": "cover",
    "platform": "PSP",
    "genre": "어드벤처",
    "subgenre": "노벨",
    "type": "한국어 패치",
    "status": "public",
    "statusLabel": "베타 공개",
    "stage": 6,
    "version": "v0.9.0",
    "updated": "2026-10-13",
    "download": "https://github.com/ievy3/ievy3.github.io/releases/download/dura-v0.9.0/Noctil_Patchworks_Offline_Durarara_v0.9.0.zip",
    "releaseUrl": "https://github.com/ievy3/ievy3.github.io/releases/tag/dura-v0.9.0",
    "releasePublishedAt": "2026-10-12T15:30:13Z",
    "totalDownloads": 543,
    "description": "이케부쿠로로 전학 온 주인공의 시점에서 펼쳐지는 『듀라라라!!』 PSP 어드벤처 게임",
    "keywords": [
      "듀라라라",
      "듀라라라!!",
      "durarara",
      "デュラララ",
      "3way standoff",
      "나리타 료우고",
      "어드벤처",
      "alley",
      "앨리"
    ],
    "verification": [
      "PPSSPP",
      "PSP-1000"
    ],
    "latestWorklog": {
      "date": "2026-10-13",
      "title": "v0.9.0 첫 공개",
      "href": "/projects/durarara-3way-standoff-alley/updates/2026-10-13.html"
    }
  },
  {
    "title": "Never 7: The End of Infinity",
    "href": "/projects/never7/",
    "image": "/assets/images/never7/title-screen.webp",
    "imageAlt": "Never 7: The End of Infinity PSP 타이틀 화면",
    "imageFit": "cover",
    "platform": "PSP",
    "genre": "어드벤처",
    "subgenre": "연애",
    "type": "한국어 패치",
    "status": "public",
    "statusLabel": "베타 공개",
    "stage": 6,
    "version": "v0.9.0",
    "updated": "2026-10-11",
    "download": "https://github.com/ievy3/ievy3.github.io/releases/download/never7-v0.9.0/Noctil_Patchworks_Offline_Never7_v0.9.0.zip",
    "releaseUrl": "https://github.com/ievy3/ievy3.github.io/releases/tag/never7-v0.9.0",
    "releasePublishedAt": "2026-10-11T00:19:13Z",
    "totalDownloads": 674,
    "description": "섬에서 보내는 합숙의 날들과 반복되는 시간의 수수께끼를 그린 인피니티 시리즈 첫 작품",
    "keywords": [
      "네버7",
      "네버 세븐",
      "never7",
      "never 7",
      "infinity",
      "인피니티",
      "kid",
      "어드벤처"
    ],
    "verification": [
      "PPSSPP",
      "PSP-1000"
    ],
    "latestWorklog": {
      "date": "2026-10-11",
      "title": "소개 영상 한글화와 v0.9.0 공개 준비",
      "href": "/projects/never7/updates/2026-10-11.html"
    }
  },
  {
    "title": "Magical Vacation",
    "href": "/projects/magical-vacation/",
    "image": "/assets/images/magical-vacation/2026-10-09-title-ko-card.webp",
    "imageAlt": "매지컬 베케이션 한글 타이틀 화면",
    "imageFit": "cover",
    "platform": "GBA",
    "genre": "RPG",
    "type": "한국어 패치",
    "status": "public",
    "statusLabel": "베타 공개",
    "stage": 6,
    "version": "v0.9.0",
    "updated": "2026-10-10",
    "download": "https://github.com/ievy3/ievy3.github.io/releases/download/mv-v0.9.0/MagicalVacation_KrPatcher_v0.9.0.zip",
    "releaseUrl": "https://github.com/ievy3/ievy3.github.io/releases/tag/mv-v0.9.0",
    "releasePublishedAt": "2026-10-10T02:48:17Z",
    "totalDownloads": 709,
    "description": "마법 학교 학생들의 모험을 그린 브라우니 브라운의 GBA RPG",
    "keywords": [
      "매지컬 베케이션",
      "매지컬 바케이션",
      "magical vacation",
      "マジカルバケーション",
      "brownie brown",
      "rpg"
    ],
    "verification": [
      "mGBA"
    ],
    "latestWorklog": {
      "date": "2026-10-10",
      "title": "타이틀 로고 완성과 v0.9.0 첫 공개",
      "href": "/projects/magical-vacation/updates/2026-10-10.html"
    }
  },
  {
    "title": "탐정 진구지 사부로: 재와 다이아몬드",
    "href": "/projects/jinguji-ashes-and-diamonds/",
    "image": "/assets/images/jinguji-ashes-and-diamonds/2026-10-05-title.webp",
    "imageAlt": "탐정 진구지 사부로 재와 다이아몬드 한글 타이틀 화면",
    "imageFit": "cover",
    "platform": "PSP",
    "genre": "어드벤처",
    "subgenre": "추리",
    "type": "한국어 패치",
    "status": "public",
    "statusLabel": "베타 공개",
    "stage": 6,
    "version": "v0.9.0",
    "updated": "2026-10-09",
    "download": "https://github.com/ievy3/ievy3.github.io/releases/download/JingujiAD-v0.9.0/TJS_HaiToDiamond_Korean_Patcher_v0.9.0.zip",
    "releaseUrl": "https://github.com/ievy3/ievy3.github.io/releases/tag/JingujiAD-v0.9.0",
    "releasePublishedAt": "2026-10-09T03:02:35Z",
    "totalDownloads": 1047,
    "description": "가부키초를 무대로 여러 의뢰와 인물의 이해관계가 교차하는 하드보일드 추리 어드벤처",
    "keywords": [
      "탐정 진구지 사부로",
      "재와 다이아몬드",
      "灰とダイヤモンド",
      "jinguji saburo",
      "ashes and diamonds",
      "adventure",
      "workjam",
      "arc system works"
    ],
    "verification": [
      "PPSSPP",
      "PSP-1000"
    ],
    "latestWorklog": {
      "date": "2026-10-05",
      "title": "플레이 리셋 수정과 배포 전 화면 정비",
      "href": "/projects/jinguji-ashes-and-diamonds/updates/2026-10-05.html"
    }
  },
  {
    "title": "내 여동생이 이렇게 귀여울 리가 없어, 포터블이 계속될 리가 없어",
    "href": "/projects/oreimo-portable-tsuzuku/",
    "image": "/assets/images/oreimo-portable-tsuzuku/2026-10-06-title.webp",
    "imageAlt": "내 여동생이 이렇게 귀여울 리가 없어, 포터블이 계속될 리가 없어 한글 타이틀 화면",
    "imageFit": "cover",
    "platform": "PSP",
    "genre": "어드벤처",
    "subgenre": "연애",
    "type": "한국어 패치",
    "status": "public",
    "statusLabel": "베타 공개",
    "stage": 6,
    "version": "v1.0.0",
    "updated": "2026-10-09",
    "download": "https://github.com/ievy3/ievy3.github.io/releases/download/oreimo2-v1.0.0/OreImoDisc2KrPatcher.zip",
    "releaseUrl": "https://github.com/ievy3/ievy3.github.io/releases/tag/oreimo2-v1.0.0",
    "releasePublishedAt": "2026-10-09T01:10:57Z",
    "totalDownloads": 765,
    "description": "전작의 이야기를 이어가는 PSP용 연애 어드벤처 게임",
    "keywords": [
      "내 여동생이 이렇게 귀여울 리가 없어",
      "포터블이 계속될 리가 없어",
      "俺の妹がこんなに可愛いわけがない",
      "oreimo",
      "oreimo portable",
      "adventure",
      "bandai namco"
    ],
    "verification": [
      "PPSSPP",
      "PSP-1000"
    ],
    "latestWorklog": {
      "date": "2026-10-06",
      "title": "전 대본 한국어화 완료와 UI·이미지 통합",
      "href": "/projects/oreimo-portable-tsuzuku/updates/2026-10-06.html"
    }
  },
  {
    "title": "사키 아치가편 포터블",
    "href": "/projects/saki-achiga-portable/",
    "image": "/assets/images/saki-achiga-portable/2026-10-09-title.webp",
    "imageAlt": "사키 아치가편 포터블 한글 타이틀 화면",
    "imageFit": "cover",
    "platform": "PSP",
    "genre": "테이블",
    "subgenre": "마작",
    "type": "한국어 패치",
    "status": "public",
    "statusLabel": "베타 공개",
    "stage": 6,
    "version": "v0.9.0-rc7",
    "updated": "2026-10-09",
    "download": "https://github.com/ievy3/ievy3.github.io/releases/download/sakiA-v0.9.0/Saki_Achiga_Korean_Patch_v0.9.0-rc7.zip",
    "releaseUrl": "https://github.com/ievy3/ievy3.github.io/releases/tag/sakiA-v0.9.0",
    "releasePublishedAt": "2026-10-09T00:16:57Z",
    "totalDownloads": 314,
    "description": "아치가 여학원의 소녀들이 전국 무대를 향해 나아가는 이야기를 바탕으로 한 대전 마작 게임",
    "keywords": [
      "사키 아치가편 포터블",
      "사키 아치가편",
      "사키 -Saki- 아치가편",
      "episode of side-A",
      "Saki Achiga-hen episode of side-A Portable",
      "saki achiga portable",
      "mahjong",
      "alchemist"
    ],
    "verification": [
      "PPSSPP",
      "PSP-1000"
    ],
    "latestWorklog": {
      "date": "2026-10-06",
      "title": "첫 통합 빌드와 이미지 한글화 전수 정비",
      "href": "/projects/saki-achiga-portable/updates/2026-10-06.html"
    }
  },
  {
    "title": "사키 포터블",
    "href": "/projects/saki-portable/",
    "image": "/assets/images/saki-portable/2026-10-05-title.webp",
    "imageAlt": "사키 포터블 한글 타이틀 화면",
    "imageFit": "cover",
    "platform": "PSP",
    "genre": "테이블",
    "subgenre": "마작",
    "type": "한국어 패치",
    "status": "public",
    "statusLabel": "베타 공개",
    "stage": 6,
    "version": "v0.9.5",
    "updated": "2026-10-06",
    "download": "https://github.com/ievy3/ievy3.github.io/releases/download/sakiP-v0.9.5/Saki_Portable_Korean_Patch_v0.9.5.zip",
    "releaseUrl": "https://github.com/ievy3/ievy3.github.io/releases/tag/sakiP-v0.9.5",
    "releasePublishedAt": "2026-10-05T15:07:34Z",
    "totalDownloads": 537,
    "description": "TV 애니메이션을 바탕으로 캐릭터별 능력과 스토리를 재현한 대전 마작 게임",
    "keywords": [
      "사키 포터블",
      "사키",
      "咲-Saki- Portable",
      "saki portable",
      "mahjong",
      "alchemist"
    ],
    "verification": [
      "PPSSPP",
      "PSP-1000"
    ],
    "latestWorklog": {
      "date": "2026-10-06",
      "title": "v0.9.5 첫 프리릴리즈 공개",
      "href": "/projects/saki-portable/updates/2026-10-06.html"
    }
  },
  {
    "title": "Generation of Chaos 6",
    "href": "/projects/generation-of-chaos-6/",
    "image": "/assets/images/generation-of-chaos-6/2026-10-02-title.webp",
    "imageAlt": "Generation of Chaos 6 한글 타이틀 화면",
    "imageFit": "cover",
    "platform": "PSP",
    "genre": "SRPG",
    "subgenre": "전략",
    "type": "한국어 패치",
    "status": "public",
    "statusLabel": "베타 공개",
    "stage": 6,
    "version": "v0.9.0",
    "updated": "2026-10-03",
    "download": "https://github.com/ievy3/ievy3.github.io/releases/download/GOC6-v0.9.0/Noctil_Patchworks_Offline_GOC6_v0.9.0.zip",
    "releaseUrl": "https://github.com/ievy3/ievy3.github.io/releases/tag/GOC6-v0.9.0",
    "releasePublishedAt": "2026-10-03T07:45:14Z",
    "totalDownloads": 742,
    "description": "대륙 제패를 목표로 내정·부대 운용·전투를 병행하는 판타지 전략 RPG",
    "keywords": [
      "제네레이션 오브 카오스 6",
      "제네레이션오브카오스6",
      "generation of chaos 6",
      "goc6",
      "srpg",
      "sting",
      "idea factory"
    ],
    "verification": [
      "PPSSPP",
      "PSP-1000"
    ],
    "latestWorklog": {
      "date": "2026-10-02",
      "title": "인스톨 데이터 부팅 문제를 해결하고 v0.9.0 배포 후보를 준비",
      "href": "/projects/generation-of-chaos-6/updates/2026-10-02.html"
    }
  },
  {
    "title": "환상수호전 이어지는 백 년의 시간",
    "href": "/projects/genso-suikoden-100-years/",
    "image": "/assets/images/genso-suikoden-100-years/2026-10-03-title.webp",
    "imageAlt": "환상수호전 이어지는 백 년의 시간 한글 타이틀 화면",
    "imageFit": "cover",
    "platform": "PSP",
    "genre": "RPG",
    "type": "한국어 패치",
    "status": "public",
    "statusLabel": "베타 공개",
    "stage": 6,
    "version": "v0.9.0",
    "updated": "2026-10-03",
    "download": "https://github.com/ievy3/ievy3.github.io/releases/download/SuikodenTHT-v0.9.0/Noctil_Patchworks_Offline_SuikodenTHT_v0.9.0.zip",
    "releaseUrl": "https://github.com/ievy3/ievy3.github.io/releases/tag/SuikodenTHT-v0.9.0",
    "releasePublishedAt": "2026-10-03T07:27:19Z",
    "totalDownloads": 979,
    "description": "요구하는 것은 질서인가, 자유인가. 시간을 넘어 방어되는 새로운 백만 세계의 이야기.",
    "keywords": [
      "환상수호전 이어지는 백 년의 시간",
      "환상수호전 이어지는 백년의 시간",
      "환상수호전",
      "gensosuikoden",
      "genso suikoden",
      "tsumugareshi hyakunen no toki",
      "suikoden",
      "jrpg",
      "konami"
    ],
    "verification": [
      "PPSSPP",
      "PSP-1000"
    ],
    "latestWorklog": {
      "date": "2026-10-02",
      "title": "전체 한국어 빌드 검증과 세이브·표시 호환성 정리",
      "href": "/projects/genso-suikoden-100-years/updates/2026-10-02.html"
    }
  },
  {
    "title": "Sol Trigger",
    "href": "/projects/sol-trigger/",
    "image": "/assets/images/sol-trigger/2026-10-01-title.webp",
    "imageAlt": "Sol Trigger 한글 타이틀 화면",
    "imageFit": "cover",
    "platform": "PSP",
    "genre": "RPG",
    "type": "한국어 패치",
    "status": "public",
    "statusLabel": "베타 공개",
    "stage": 6,
    "version": "v0.9.3",
    "updated": "2026-10-01",
    "download": "https://github.com/ievy3/ievy3.github.io/releases/download/soltrigger-v0.9.3/Noctil_Patchworks_Offline_SolTrigger_v0.9.3.zip",
    "releaseUrl": "https://github.com/ievy3/ievy3.github.io/releases/tag/soltrigger-v0.9.3",
    "releasePublishedAt": "2026-10-01T13:51:21Z",
    "totalDownloads": 1370,
    "description": "에너지 ‘솔’을 둘러싼 지배와 저항의 이야기를 그린 스토리 중심 JRPG",
    "keywords": [
      "솔 트리거",
      "솔트리거",
      "sol trigger",
      "jrpg",
      "imageepoch"
    ],
    "verification": [
      "PPSSPP",
      "PS Vita"
    ],
    "latestWorklog": {
      "date": "2026-10-01",
      "title": "공개 제보 4건을 수정하고 v0.9.3 배포 후보까지 정리",
      "href": "/projects/sol-trigger/updates/2026-10-01.html"
    }
  },
  {
    "title": "Summon Night 5",
    "href": "/projects/summon-night-5/",
    "image": "/assets/images/summon-night-5/2026-09-28-title.webp",
    "imageAlt": "Summon Night 5 v0.7.0 베타 한글 타이틀 화면",
    "imageFit": "cover",
    "platform": "PSP",
    "genre": "SRPG",
    "type": "한국어 패치",
    "status": "public",
    "statusLabel": "베타 공개",
    "stage": 6,
    "version": "v0.9.0",
    "updated": "2026-10-02",
    "download": "https://github.com/ievy3/ievy3.github.io/releases/download/SN5-v0.9.0/Noctil_Patchworks_Offline_SN5_v0.9.0.zip",
    "releaseUrl": "https://github.com/ievy3/ievy3.github.io/releases/tag/SN5-v0.9.0",
    "releasePublishedAt": "2026-10-01T15:02:39Z",
    "totalDownloads": 1336,
    "description": "소환술과 파트너 시스템을 중심으로 전개되는 판타지 전략 RPG",
    "keywords": [
      "서몬 나이트 5",
      "서몬나이트5",
      "summon night 5",
      "summonnight",
      "srpg",
      "felistella"
    ],
    "verification": [
      "PPSSPP",
      "PS Vita"
    ],
    "latestWorklog": {
      "date": "2026-10-01",
      "title": "스토리 윤문을 확대하고 v0.9.0 배포 후보 확정",
      "href": "/projects/summon-night-5/updates/2026-10-01.html"
    }
  },
  {
    "title": "Gungnir",
    "href": "/projects/gungnir/",
    "image": "/assets/images/gungnir/latest-2026-09-23-title.webp",
    "imageAlt": "궁그닐 v0.9.0 공개 검수판 한글 타이틀 화면",
    "imageFit": "cover",
    "platform": "PSP",
    "genre": "SRPG",
    "subgenre": "전술",
    "type": "한국어 패치",
    "status": "public",
    "statusLabel": "베타 공개",
    "stage": 6,
    "version": "v0.9.0",
    "updated": "2026-09-23",
    "download": "https://github.com/ievy3/ievy3.github.io/releases/download/gungnir-v0.9.0/Noctil_Patchworks_Gungnir_Offline_v0.9.0.exe",
    "releaseUrl": "https://github.com/ievy3/ievy3.github.io/releases/tag/gungnir-v0.9.0",
    "releasePublishedAt": "2026-09-22T20:02:45Z",
    "totalDownloads": 1272,
    "description": "신화의 창 ‘궁그닐’을 손에 넣은 소년과 반란군의 전쟁을 그린 전술 RPG",
    "keywords": [
      "궁그닐",
      "gungnir",
      "srpg",
      "atlus"
    ],
    "verification": [
      "PPSSPP"
    ],
    "latestWorklog": {
      "date": "2026-09-22",
      "title": "튜토리얼·메뉴·챕터 이미지 개선",
      "href": "/projects/gungnir/updates/2026-09-22.html"
    }
  },
  {
    "title": "Hexyz Force",
    "href": "/projects/hexyz-force/",
    "image": "/assets/images/hexyz-force/worklog-2026-09-13/01-title-screen.webp",
    "imageAlt": "엑시즈 포스 한글 타이틀 화면",
    "imageFit": "cover",
    "platform": "PSP",
    "genre": "RPG",
    "subgenre": "던전 탐험",
    "type": "한국어 패치",
    "status": "public",
    "statusLabel": "베타 공개",
    "stage": 6,
    "version": "v0.9.3-beta.1",
    "updated": "2026-10-06",
    "download": "https://github.com/ievy3/ievy3.github.io/releases/download/hexyz-v0.9.3/Noctil_Patchworks_Offline_v0.9.3-beta.1.zip",
    "releaseUrl": "https://github.com/ievy3/ievy3.github.io/releases/tag/hexyz-v0.9.3",
    "releasePublishedAt": "2026-10-06T02:04:52Z",
    "totalDownloads": 1919,
    "description": "두 주인공의 시점으로 세계의 창조와 파괴를 그리는 던전 탐험형 JRPG",
    "keywords": [
      "엑시즈 포스",
      "hexyz",
      "rpg",
      "atlus"
    ],
    "verification": [
      "PPSSPP",
      "PSP-1000"
    ],
    "latestWorklog": {
      "date": "2026-09-14",
      "title": "두 판본 오프라인 패처 완성과 공개 검수판 배포",
      "href": "/projects/hexyz-force/updates/2026-09-14.html"
    }
  }
];
// END fallback projects

const grid = document.querySelector("#project-grid");
const emptyState = document.querySelector("#empty-state");
const resultCount = document.querySelector("#result-count");
const searchInput = document.querySelector("#project-search");
const searchBox = document.querySelector(".search-box");
const statusButtons = [...document.querySelectorAll("[data-status-filter]")];
const platformFilters = document.querySelector("#platform-filters");
const genreFilters = document.querySelector("#genre-filters");
const moreWrap = document.querySelector("#archive-more");
const moreButton = document.querySelector("#archive-more-button");
const popularList = document.querySelector("#popular-list");
const updateSection = document.querySelector("#latest-update");
const updateList = document.querySelector("#update-list");
const plannedSection = document.querySelector("#planned");
const plannedList = document.querySelector("#planned-list");
let plannedProjects = [];

// 대문 "한글 패치는 이렇게 만들어집니다"의 여섯 단계와 같은 순서입니다.
const PATCH_STAGES = ["게임 분석", "번역 준비", "대사 번역", "화면 한글화", "실행 검수", "패치 배포"];

// 장르는 이 다섯 가지 큰 분류로만 묶고, 마작·추리·연애 같은 세부 장르는 subgenre에 둡니다.
const GENRES = ["RPG", "SRPG", "액션", "어드벤처", "테이블"];
const GENRE_NAMES = { RPG: "롤플레잉", SRPG: "시뮬레이션 RPG", 액션: "액션", 어드벤처: "어드벤처", 테이블: "테이블 게임" };

// 카드의 기종·장르·세부 장르를 누르면 그 조건으로 목록을 거릅니다.
function genreMarkup(project) {
  const genre = project.genre || "RPG";
  const sub = project.subgenre
    ? `<i aria-hidden="true">·</i><button class="kicker-tag project-subgenre" type="button" data-pick-search="${project.subgenre}" title="${project.subgenre} 프로젝트만 보기">${project.subgenre}</button>`
    : "";
  return `<button class="kicker-tag" type="button" data-pick-genre="${genre}" title="${GENRE_NAMES[genre] || genre} 프로젝트만 보기">${genre}</button>${sub}`;
}

function pickFromCard(event) {
  const tag = event.target.closest(".kicker-tag");
  if (!tag) return;
  const pick = (container, value) => container?.querySelector(`[data-facet="${CSS.escape(value)}"]`)?.click();
  event.stopPropagation();
  if (tag.dataset.pickPlatform) pick(platformFilters, tag.dataset.pickPlatform);
  if (tag.dataset.pickGenre) pick(genreFilters, tag.dataset.pickGenre);
  if (tag.dataset.pickSearch && searchInput) {
    searchInput.value = tag.dataset.pickSearch;
    render();
  }
  document.querySelector(".archive-controls")?.scrollIntoView({ block: "center", behavior: "smooth" });
}

function stageMarkup(stage) {
  if (!Number.isInteger(stage) || stage < 1 || stage > PATCH_STAGES.length) return "";
  const name = PATCH_STAGES[stage - 1];
  const dots = PATCH_STAGES.map((_, index) => `<b class="${index < stage ? "is-done" : ""}"></b>`).join("");
  return `<a class="project-stage" href="#patch-workflow" title="제작 단계 ${stage}/${PATCH_STAGES.length} · ${name}" aria-label="제작 단계 ${stage}단계: ${name}"><span class="stage-dots" aria-hidden="true">${dots}</span>${stage}단계 · ${name}</a>`;
}

// 패치 목록 순서: 수정판(업데이트)이 올라와도 위로 올라가지 않도록, 첫 공개 릴리스 시각을 기준으로 최신순으로 늘어놓습니다.
// 아직 공개 전인 프로젝트는 마지막 작업일을 씁니다.
function listingStamp(project) {
  const first = (project.releaseHistory || []).map(item => item.publishedAt).filter(Boolean).sort()[0];
  return first || `${project.updated || ""}T00:00:00Z`;
}

function formatDate(date) {
  return date ? date.replaceAll("-", ".") : "—";
}

function normalized(value) {
  return value.toLocaleLowerCase("ko").replace(/\s+/g, "");
}

// 인기 패치: 모든 공개 버전의 GitHub 누적 다운로드 수가 많은 순서로 세 개를 보여 줍니다.
function downloadsOf(project) {
  return project.totalDownloads ?? project.downloadCount ?? 0;
}

function renderPopular() {
  if (!popularList) return;
  const popular = projects
    .filter(project => project.status === "public" && downloadsOf(project) > 0)
    .sort((a, b) => downloadsOf(b) - downloadsOf(a) || a.title.localeCompare(b.title, "ko"))
    .slice(0, 3);

  popularList.replaceChildren(...popular.map((project, index) => {
    const link = document.createElement("a");
    link.className = "latest-update-card popular-card";
    link.href = project.href;
    link.innerHTML = `
      <span class="popular-thumb">${project.image ? `<img src="${project.image}" alt="" loading="lazy">` : ""}<span class="popular-rank" aria-label="${index + 1}위">${index + 1}</span></span>
      <span class="latest-update-copy">
        <strong>${project.title}</strong>
        <span>${project.platform} · ${GENRE_NAMES[project.genre] || project.genre} · 다운로드 ${downloadsOf(project).toLocaleString("ko-KR")}회</span>
      </span>
      <span class="latest-update-arrow" aria-hidden="true">→</span>`;
    return link;
  }));
}

// LATEST UPDATE: 첫 공개 뒤에 올라온 수정판(둘째 이후 릴리스)을 최신순으로 세 줄, 글자만(게임 이름 · 패치 버전 · 날짜) 보여 줍니다.
function kstDate(iso) {
  return new Intl.DateTimeFormat("sv-SE", { timeZone: "Asia/Seoul", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date(iso)).replaceAll("-", ".");
}

function renderUpdates() {
  if (!updateSection || !updateList) return;
  const updates = projects
    .filter(project => project.status === "public" && Array.isArray(project.releaseHistory) && project.releaseHistory.length > 1)
    .flatMap(project => {
      const history = [...project.releaseHistory].filter(item => item.publishedAt).sort((a, b) => a.publishedAt.localeCompare(b.publishedAt));
      return history.slice(1).map(item => ({ project, item }));
    })
    .sort((a, b) => b.item.publishedAt.localeCompare(a.item.publishedAt))
    .slice(0, 3);

  updateSection.hidden = updates.length === 0;
  updateList.replaceChildren(...updates.map(({ project, item }) => {
    const row = document.createElement("li");
    const link = document.createElement("a");
    link.className = "update-line";
    link.href = `${project.href}#release`;
    const name = document.createElement("strong");
    name.textContent = project.title;
    const version = document.createElement("span");
    version.className = "update-version";
    version.textContent = item.version;
    const date = document.createElement("time");
    date.dateTime = item.publishedAt;
    date.textContent = kstDate(item.publishedAt);
    link.append(name, version, date);
    row.append(link);
    return row;
  }));
}

// 작업 예정: 아직 페이지가 없으므로 링크 없이 표지와 기본 정보만 보여 줍니다.
function renderPlanned() {
  if (!plannedSection || !plannedList) return;
  plannedSection.hidden = plannedProjects.length === 0;
  plannedList.replaceChildren(...plannedProjects.map(project => {
    const item = document.createElement("li");
    item.className = "planned-item";
    item.innerHTML = `
      <span class="planned-cover">${project.image ? `<img src="${project.image}" alt="${project.imageAlt || project.title}" loading="lazy">` : `<b aria-hidden="true">${project.platform}</b>`}</span>
      <span class="planned-copy">
        <span class="planned-badge">작업 예정</span>
        <strong>${project.title}</strong>
        <small>${project.platform} · ${GENRE_NAMES[project.genre] || project.genre}${project.subgenre ? ` · ${project.subgenre}` : ""}</small>
        ${project.note ? `<p>${project.note}</p>` : ""}
      </span>`;
    return item;
  }));
  updatePlannedNav();
}

// 작업 예정은 한 줄로만 보여 주고, 양옆 화살표로 한 칸씩 넘깁니다. 끝에서 더 넘기면 반대쪽 끝으로 돌아갑니다.
const plannedPrev = document.querySelector("#planned-prev");
const plannedNext = document.querySelector("#planned-next");
const plannedNav = document.querySelector("#planned-nav");

function updatePlannedNav() {
  if (!plannedList || !plannedNav) return;
  plannedNav.hidden = plannedList.scrollWidth <= plannedList.clientWidth + 2;
}

function stepPlanned(direction) {
  if (!plannedList) return;
  const first = plannedList.firstElementChild;
  const step = first ? first.getBoundingClientRect().width + parseFloat(getComputedStyle(plannedList).columnGap || 0) : plannedList.clientWidth;
  const max = plannedList.scrollWidth - plannedList.clientWidth;
  const at = plannedList.scrollLeft;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let target = at + direction * step;
  if (direction > 0 && at >= max - 2) target = 0;
  else if (direction < 0 && at <= 2) target = max;
  plannedList.scrollTo({ left: target, behavior: reduce ? "auto" : "smooth" });
}

plannedPrev?.addEventListener("click", () => stepPlanned(-1));
plannedNext?.addEventListener("click", () => stepPlanned(1));
plannedList?.addEventListener("keydown", event => {
  if (event.key === "ArrowRight") { event.preventDefault(); stepPlanned(1); }
  if (event.key === "ArrowLeft") { event.preventDefault(); stepPlanned(-1); }
});
window.addEventListener("resize", updatePlannedNav);

function card(project) {
  const article = document.createElement("article");
  article.className = "project-card";

  const cardImage = project.image;
  const verification = project.verification || [];
  let displayDescription = project.description || "";
  if (project.version && displayDescription.startsWith(project.version)) {
    displayDescription = displayDescription.slice(project.version.length).trim();
    displayDescription = displayDescription.replace(/^(?:베타\s+)?(?:배포본\s+확정|공개)\s*·\s*/, "");
  }
  // 버튼은 하나만 둡니다. 공개된 패치는 내려받기, 그 밖에는 프로젝트 페이지로 갑니다.
  const action = project.download
    ? (project.downloadMode === "release-page" && project.releaseUrl
      ? `<a class="card-button download" href="${project.releaseUrl}">배포 파일 보기 ↗</a>`
      : `<a class="card-button download" href="${project.download}" download>패치 다운로드 ↓</a>`)
    : `<a class="card-button secondary" href="${project.href}">프로젝트 보기</a>`;

  article.innerHTML = `
    <a class="project-cover" style="--card-image:url('${cardImage}')" href="${project.href}" aria-label="${project.title} 프로젝트 보기">
      <img src="${cardImage}" alt="${project.imageAlt}" loading="lazy" style="object-fit:${project.imageFit || "cover"}"${cardImage.startsWith("http") ? ' referrerpolicy="no-referrer"' : ""}>
    </a>
    <div class="project-info">
      <span class="project-kicker"><button class="kicker-tag" type="button" data-pick-platform="${project.platform}" title="${project.platform} 프로젝트만 보기">${project.platform}</button><i aria-hidden="true">·</i>${genreMarkup(project)}${stageMarkup(project.stage)}</span>
      <div class="project-title-row">
        <h3><a href="${project.href}">${project.title}</a></h3>
        <span class="version-pill">${project.version}</span>
      </div>
      <p class="project-desc">${displayDescription}</p>
      <div class="project-foot">
        <p class="project-meta">
          <span class="project-state ${project.status}"><i></i>${project.status === "public" ? "공개" : project.statusLabel}</span>
          <time class="project-date" datetime="${project.updated}">${formatDate(project.updated)}</time>
          ${verification.length ? `<span class="project-verify" title="확인된 실행 환경">${verification.join(" · ")} 확인</span>` : ""}
        </p>
        <div class="project-actions">${action}</div>
      </div>
    </div>`;
  // Clamped card text remains readable in full on hover.
  article.querySelector(".project-title-row h3 a").title = project.title;
  article.querySelector(".project-desc").title = displayDescription;
  return article;
}

function render() {
  const query = normalized(searchInput?.value.trim() || "");
  const filtered = projects
    .filter(project => {
      const haystack = normalized([
        project.title,
        project.platform,
        project.genre,
        GENRE_NAMES[project.genre] || "",
        project.subgenre || "",
        project.statusLabel,
        ...(project.keywords || [])
      ].join(" "));

      return (activeStatus === "all" || project.status === activeStatus)
        && (activePlatform === "all" || project.platform === activePlatform)
        && (activeGenre === "all" || project.genre === activeGenre)
        && (!query || haystack.includes(query));
    })
    .sort((a, b) => {
      const statusOrder = { public: 0, development: 1 };
      const statusDelta = (statusOrder[a.status] ?? 9) - (statusOrder[b.status] ?? 9);
      return statusDelta || listingStamp(b).localeCompare(listingStamp(a)) || a.title.localeCompare(b.title, "ko");
    });

  // 필터·검색을 쓰지 않을 때는 처음 세 줄(1열 화면은 6개)만 보여 주고 나머지는 「더 보기」로 펼칩니다.
  const filtering = Boolean(query) || activeStatus !== "all" || activePlatform !== "all" || activeGenre !== "all";
  const limit = collapsedLimit();
  const collapsible = !filtering && filtered.length > limit;
  const visible = collapsible && !showAllProjects ? filtered.slice(0, limit) : filtered;

  grid.replaceChildren(...visible.map(card));
  emptyState.hidden = filtered.length !== 0;
  if (moreWrap && moreButton) {
    moreWrap.hidden = !collapsible;
    moreButton.textContent = showAllProjects ? "접기" : `더 보기 (+${filtered.length - limit})`;
    moreButton.setAttribute("aria-expanded", String(showAllProjects));
  }
  resultCount.innerHTML = filtered.length === projects.length
    ? `<strong>${projects.length}</strong> projects`
    : `<strong>${filtered.length}</strong> of ${projects.length} projects`;
}

function collapsedLimit() {
  const columns = getComputedStyle(grid).gridTemplateColumns.split(" ").filter(Boolean).length || 1;
  return columns === 1 ? 6 : columns * 3;
}

// 기종·장르 선택지를 데이터에서 만듭니다. 항목이 하나뿐이면 숨깁니다.
// dropdown이면 버튼 하나만 보이고, 누르면 선택지가 세로로 펼쳐집니다.
function buildFacet(container, { key, allLabel, order, label = value => value, onSelect, dropdown = false }) {
  if (!container) return;
  const counts = projects.reduce((map, project) => map.set(project[key], (map.get(project[key]) || 0) + 1), new Map());
  if (counts.size < 2) { container.hidden = true; return; }
  const values = [...counts.keys()].sort((a, b) => order(a, b, counts));
  const entries = [["all", allLabel, projects.length], ...values.map(value => [value, label(value), counts.get(value)])];

  let toggle, menu, toggleText;
  const setOpen = open => {
    if (!menu) return;
    menu.hidden = !open;
    toggle.setAttribute("aria-expanded", String(open));
  };

  const buttons = entries.map(([value, text, count]) => {
    const button = document.createElement("button");
    button.type = "button";
    button.dataset.facet = value;
    if (dropdown) {
      button.className = "facet-option";
      button.setAttribute("role", "option");
      button.innerHTML = `<span>${text}</span><small>${count}</small>`;
    } else {
      button.className = "status-filter";
      button.textContent = text;
    }
    button.addEventListener("click", () => {
      buttons.forEach(other => {
        const active = other === button;
        other.classList.toggle("is-active", active);
        other.setAttribute(dropdown ? "aria-selected" : "aria-pressed", String(active));
      });
      if (dropdown) {
        toggleText.textContent = text;
        toggle.classList.toggle("is-active", value !== "all");
        setOpen(false);
      }
      onSelect(value);
      render();
    });
    const active = value === "all";
    button.classList.toggle("is-active", active);
    button.setAttribute(dropdown ? "aria-selected" : "aria-pressed", String(active));
    return button;
  });

  const slot = container.querySelector(".facet-buttons");
  if (!dropdown) {
    slot.replaceChildren(...buttons);
  } else {
    const wrap = document.createElement("div");
    wrap.className = "facet-dropdown";
    toggle = document.createElement("button");
    toggle.type = "button";
    toggle.className = "status-filter facet-toggle";
    toggle.setAttribute("aria-haspopup", "listbox");
    toggle.setAttribute("aria-expanded", "false");
    toggle.innerHTML = `<span>${allLabel}</span><svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 4.5 6 8l3.5-3.5"/></svg>`;
    toggleText = toggle.querySelector("span");
    menu = document.createElement("div");
    menu.className = "facet-menu";
    menu.setAttribute("role", "listbox");
    menu.setAttribute("aria-labelledby", container.getAttribute("aria-labelledby") || "");
    menu.hidden = true;
    menu.append(...buttons);
    wrap.append(toggle, menu);
    slot.replaceChildren(wrap);

    toggle.addEventListener("click", () => {
      const open = menu.hidden;
      setOpen(open);
      if (open) (buttons.find(button => button.classList.contains("is-active")) || buttons[0]).focus();
    });
    document.addEventListener("click", event => { if (!wrap.contains(event.target)) setOpen(false); });
    wrap.addEventListener("keydown", event => {
      if (event.key === "Escape" && !menu.hidden) { setOpen(false); toggle.focus(); return; }
      if (menu.hidden || !["ArrowDown", "ArrowUp"].includes(event.key)) return;
      event.preventDefault();
      const index = buttons.indexOf(document.activeElement);
      const next = event.key === "ArrowDown" ? Math.min(buttons.length - 1, index + 1) : Math.max(0, index - 1);
      buttons[next].focus();
    });
  }
  container.hidden = false;
}

function buildFacets() {
  buildFacet(platformFilters, {
    key: "platform",
    allLabel: "모든 기종",
    order: (a, b, counts) => counts.get(b) - counts.get(a),
    onSelect: value => { activePlatform = value; },
    dropdown: true
  });
  buildFacet(genreFilters, {
    key: "genre",
    allLabel: "모든 장르",
    order: (a, b) => (GENRES.indexOf(a) + 1 || 99) - (GENRES.indexOf(b) + 1 || 99),
    label: value => GENRE_NAMES[value] || value,
    onSelect: value => { activeGenre = value; },
    dropdown: true
  });
}

function setStatus(status) {
  activeStatus = status;
  statusButtons.forEach(button => {
    const active = button.dataset.statusFilter === status;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-pressed", String(active));
  });
  render();
}

async function loadProjects() {
  try {
    const response = await fetch("/assets/data/projects.generated.json", { cache: "no-store" });
    if (!response.ok) throw new Error(`project index HTTP ${response.status}`);
    const payload = await response.json();
    if (!Array.isArray(payload.projects) || payload.projects.length === 0) {
      throw new Error("project index is empty");
    }
    return payload.projects;
  } catch (error) {
    console.warn("Generated project index unavailable; using fallback data.", error);
    return fallbackProjects;
  }
}

async function init() {
  const loaded = await loadProjects();
  projects = loaded.filter(project => project.status !== "planned");
  plannedProjects = loaded.filter(project => project.status === "planned");

  const platformCounts = projects.reduce((counts, project) => counts.set(project.platform, (counts.get(project.platform) || 0) + 1), new Map());
  const platformLabel = [...platformCounts.keys()].sort((a, b) => platformCounts.get(b) - platformCounts.get(a)).join(" · ");
  const heroSummary = document.querySelector("#hero-summary");
  if (heroSummary) heroSummary.textContent = `${projects.length} Projects · ${platformLabel}`;
  if (searchBox) searchBox.hidden = projects.length < 6;

  statusButtons.forEach(button => {
    const status = button.dataset.statusFilter;
    if (status !== "all") button.hidden = !projects.some(project => project.status === status);
  });

  renderPopular();
  renderUpdates();
  renderPlanned();

  statusButtons.forEach(button => {
    button.addEventListener("click", () => setStatus(button.dataset.statusFilter));
  });
  searchInput?.addEventListener("input", render);
  grid.addEventListener("click", pickFromCard);
  buildFacets();
  moreButton?.addEventListener("click", () => {
    showAllProjects = !showAllProjects;
    render();
    if (!showAllProjects) document.querySelector("#patches")?.scrollIntoView({ block: "start" });
  });
  let resizeTimer;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(render, 150);
  });

  setStatus("all");
}

init();
