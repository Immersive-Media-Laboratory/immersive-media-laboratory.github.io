/* ============================================================
   갤러리 앨범 — Gallery 페이지
   적은 순서대로 표시되니 최신 앨범을 맨 위에 추가하세요.

   새 앨범
   1. assets/photos/gallery/ 아래에 폴더를 만들고 사진 넣기 (01.jpg, 02.jpg ... 파일 이름순으로 표시)
   2. 아래를 복사해서 LAB.gallery 안에 붙여넣기
   {
     title: "KCGS 2027",
     type: "Conference",               // 카드 왼쪽 위 글자. 예: "Conference", "Lab"
     date: "Jul 5 – 8, 2027",          // 연도 4자리를 꼭 포함
     place: "Jeju, Korea",
     placeKo: "제주",                  // 한국어 페이지용. titleKo도 가능 (없으면 영어로 표시)
     folder: "assets/photos/gallery/kcgs2027",
     colors: ["#2625cd", "#3671ef", "#70b7f7"],   // 사진이 없을 때 보이는 배경색 3개
   },

   선택 항목
     cover     카드 대표 사진 경로 (없으면 폴더의 첫 사진)
     photos    폴더 밖의 사진 경로 목록. 폴더 사진 앞에 표시됨
   ============================================================ */
LAB.gallery = [
  {
    title: "SIGGRAPH 2026",
    type: "Conference",
    date: "Jul 19 – 23, 2026",
    place: "Los Angeles, U.S.A",
    placeKo: "미국 로스앤젤레스",
    folder: "assets/photos/gallery/siggraph2026",
    colors: ["#2625cd", "#3671ef", "#70b7f7"],
  },
  {
    title: "KCGS 2026",
    type: "Conference",
    date: "Jun 30 – Jul 3, 2026",
    place: "Yeosu, Korea",
    placeKo: "여수",
    folder: "assets/photos/gallery/kcgs2026",
    colors: ["#1b6fd8", "#3fa8e8", "#84ece6"],
  },
  {
    title: "2026 Lab MT",
    titleKo: "2026 연구실 MT",
    type: "Lab",
    date: "Jun 29, 2026",
    place: "Yeosu, Korea",
    placeKo: "여수",
    folder: "assets/photos/gallery/mt2026-s",
    colors: ["#d16a9c", "#e59cbf", "#f6c9a8"],
  },
  {
    title: "HCI Korea 2026",
    type: "Conference",
    date: "Feb 26 – 28, 2026",
    place: "Hongcheon, Korea",
    placeKo: "홍천",
    folder: "assets/photos/gallery/hci2026",
    colors: ["#212a35", "#39507e", "#4c79d6"],
  },
  {
    title: "KCGS 2025",
    type: "Conference",
    date: "Jul 8 – 11, 2025",
    place: "Goseong, Korea",
    placeKo: "고성",
    folder: "assets/photos/gallery/kcgs2025",
    colors: ["#0f766e", "#2bb3a6", "#84ece6"],
  },
];
