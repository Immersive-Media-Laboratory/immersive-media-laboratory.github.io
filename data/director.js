/* ============================================================
   교수님 정보 — Director 페이지, Members·Home의 프로필

   crop    원형 프로필 사진의 영역. photo-crop.html에서 만들어 붙여넣기 (null이면 가운데)
   email   "@" 대신 "|"
   수행 과제 이력은 projects.js, 논문은 publications.js에서 자동으로 가져와요.
   ============================================================ */
LAB.director = {
  name: "Seunghwa Jeong, Ph.D.",
  nameKo: "정승화",
  title: "Assistant Professor",
  titleKo: "조교수",
  department: "Dept. of Content Software, Sejong Univ.",
  departmentKo: "세종대학교 콘텐츠소프트웨어학과",
  office: "Room 623, Daeyang AI Center",
  officeKo: "대양AI센터 623호",
  tel: "02-3408-3795",
  email: "seunghwajeong|sejong.ac.kr",
  photo: "assets/photos/members/seunghwaJeong.jpeg",
  crop: null,
};

LAB.education = [
  {
    degree: "Ph.D.",
    degreeKo: "박사",
    school: "Korea Advanced Institute of Science and Technology (KAIST)",
    schoolKo: "한국과학기술원(KAIST)",
    detail: "Graduate School of Culture Technology (GSCT) · Advisor: Prof. Junyong Noh",
    detailKo: "문화기술대학원 · 지도교수: 노준용",
  },
  {
    degree: "M.S.",
    degreeKo: "석사",
    school: "Korea Advanced Institute of Science and Technology (KAIST)",
    schoolKo: "한국과학기술원(KAIST)",
    detail: "Graduate School of Culture Technology (GSCT) · Advisor: Prof. Junyong Noh",
    detailKo: "문화기술대학원 · 지도교수: 노준용",
  },
  {
    degree: "B.S.",
    degreeKo: "학사",
    school: "Pusan National University",
    schoolKo: "부산대학교",
    detail: "Electrical Engineering",
    detailKo: "전자전기공학",
  },
];

/* period에 "Present"가 들어 있으면 현재 직책으로 강조돼요. */
LAB.experience = [
  { period: "2024 – Present", place: "Sejong University", placeKo: "세종대학교", role: "Assistant Professor", roleKo: "조교수" },
  { period: "2025 – Present", place: "7min", role: "Co-founder", roleKo: "공동 창업자" },
  { period: "2022 – 2023", place: "KAI Inc.", role: "CEO", roleKo: "대표이사(CEO)" },
  { period: "2021", place: "KAI Inc.", role: "CTO", roleKo: "최고기술책임자(CTO)" },
  { period: "2015 – 2021", place: "KAI Inc.", role: "Technical Lead", roleKo: "기술 리드" },
];
