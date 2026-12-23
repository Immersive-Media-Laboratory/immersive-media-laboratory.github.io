/* ============================================================
   연구 과제 — Projects, Director, Home
   최신 과제를 맨 위에 추가하세요.

   새 과제: 아래를 복사해서 LAB.projects 안에 붙여넣기
   {
     title: "Project title",
     titleKo: "과제명",                // 한국어 페이지에 나올 제목 (비우면 영어 제목)
     agency: "NRF",                    // 맨 아래 LAB.agencies에 있는 약자
     start: 2026,
     end: 2028,                        // 종료 연도 (그 해까지 진행 중으로 표시)
     role: "PI",                       // 교수님 역할 "PI" | "Lead". 없으면 이 줄을 빼기
   },

   어디에 나오나
     Projects   연구실 과제(LAB.labSince 이후 시작)만. 종료 연도가 지나면 Completed로 자동 이동
     Director   교수님 개인 이력. 시작 연도와 관계없이 모든 과제 (role이 있으면 역할도 표시)
     Home       올해 진행 중인 과제 중 위에서 3개
   ============================================================ */
LAB.labSince = 2024;

LAB.projects = [
  {
    title: "AI-based Free-viewpoint Video Generation Technology for Archiving and Preserving Traditional Cultural Performances as Multi-media Content",
    titleKo: "다중 미디어용 전통 문화공연 보존 아카이빙을 위한 AI 기반 자유시점 영상 생성 기술 개발",
    agency: "KOCCA",
    start: 2026,
    end: 2028,
    role: "PI",
  },
  {
    title: "Real-time 4D Neural Network Training and Transmission for High-quality 4D Live Streaming",
    titleKo: "고품질 라이브 스트리밍을 위한 4D 생성 신경망 학습 및 전송 기술",
    agency: "NRF",
    start: 2025,
    end: 2027,
    role: "PI",
  },
  {
    title: "Super-Resolution-enabled 4D Gaussian Splatting Model",
    titleKo: "초해상도 지원 4D Gaussian Splatting 모델 구현",
    agency: "ETRI",
    start: 2025,
    end: 2026,
  },
  {
    title: "Natural Program of Excellence In Software",
    titleKo: "소프트웨어중심대학",
    agency: "IITP",
    start: 2024,
    end: 2030,
  },

  /* ---------- 2024년 이전 (Director 이력용) ---------- */
  {
    title: "Development of Universal Fashion Creation Platform Technology for Avatar Personality Expression",
    titleKo: "아바타 개성표현을 위한 유니버설 패션 창작 플랫폼 기술개발",
    agency: "KOCCA",
    start: 2023,
    end: 2023,
    role: "PI",
  },
  {
    title: "Status Recognition Data for Railroad Tracks and Insulator of Catenary Lines",
    titleKo: "철도 선로 및 전차선 애자 상태 인식 데이터",
    agency: "NIA",
    start: 2022,
    end: 2022,
    role: "PI",
  },
  {
    title: "Development of Multi-channel Content Production Platform using 5G for Remote Free-viewpoint Viewing",
    titleKo: "5G 기반 실시간 자유 시점 원격 관람이 가능한 다채널 콘텐츠 제작 프로덕션 플랫폼 기술 개발",
    agency: "KOCCA",
    start: 2020,
    end: 2022,
    role: "PI",
  },
  {
    title: "5G-based Real-time Live Performance Sharing Technology Development and Demonstration",
    titleKo: "5G 기반 실시간 라이브 공연실황 공유 기술개발 및 실증",
    agency: "KOCCA",
    start: 2020,
    end: 2022,
  },
  {
    title: "Developing Augmented Reality Contents Platform based on Video Positioning Service",
    titleKo: "컴퓨터비전 기반의 위치 측위 기술(VPS)을 이용한 실내외 AR 콘텐츠 플랫폼 개발",
    agency: "NIPA",
    start: 2020,
    end: 2021,
  },
  {
    title: "Advertising and Commerce Solution for VR/AR Content",
    titleKo: "영상콘텐츠를 위한 공간기반 광고 및 커머스 솔루션 개발",
    agency: "KOCCA",
    start: 2018,
    end: 2019,
    role: "Lead",
  },
  {
    title: "The Construction of VRT (Virtual Reality Train) Media Platform based on Multi-projection Technology",
    titleKo: "멀티프로젝션 기술 기반 VRT(Virtual Reality Train) 미디어 플랫폼 구축",
    agency: "NIPA",
    start: 2018,
    end: 2019,
  },
  {
    title: "Development of Web-based Production, Mastering, and Distribution Solution for High-quality VR Content with Cloud System Utilization",
    titleKo: "클라우드 시스템을 활용한 고품질 VR 콘텐츠 웹기반 저작도구, 마스터링, 배포 솔루션 개발",
    agency: "IITP",
    start: 2017,
    end: 2019,
    role: "Lead",
  },
  {
    title: "Development of Multiple Viewing Platform to Utilizing VR Movie Contents",
    titleKo: "360도 VR 영화콘텐츠의 활용을 위한 다면극장 등 다수 플랫폼 관람기술 개발",
    agency: "KOFIC",
    start: 2017,
    end: 2018,
    role: "Lead",
  },
  {
    title: "Development of a Multi-screen Movie Theatre System and Immersive Content",
    titleKo: "대형 영상 상영관 기반 실감영상 및 상영 시스템 개발",
    agency: "IITP",
    start: 2016,
    end: 2017,
  },
  {
    title: "Real-time Revision & Interaction Technology Development for Curved Screen Content",
    titleKo: "곡면 스크린형 콘텐츠 실시간 보정 및 인터랙션 기술 개발",
    agency: "IITP",
    start: 2015,
    end: 2016,
  },
  {
    title: "Auto-stereoscopic 3D Image Acquisition System and 3D Content Production Technology",
    titleKo: "다중 카메라 기반 무안경식 다시점 3D 영상 획득 시스템 및 다시점 실감형 콘텐츠 제작 기술 개발",
    agency: "IITP",
    start: 2014,
    end: 2015,
  },
];

/* 지원 기관: 약자, 정식 이름, 카드 왼쪽 띠 색 */
LAB.agencies = {
  KOCCA: { name: "Korea Creative Content Agency", nameKo: "한국콘텐츠진흥원", color: "#3671ef" },
  NRF: { name: "National Research Foundation of Korea", nameKo: "한국연구재단", color: "#2625cd" },
  ETRI: { name: "Electronics and Telecommunications Research Institute", nameKo: "한국전자통신연구원", color: "#2bb3a6" },
  IITP: { name: "Institute of Information & Communications Technology Planning & Evaluation", nameKo: "정보통신기획평가원", color: "#70b7f7" },
  NIA: { name: "National Information Society Agency", nameKo: "한국지능정보사회진흥원", color: "#e59cbf" },
  NIPA: { name: "National IT Industry Promotion Agency", nameKo: "정보통신산업진흥원", color: "#f2a14a" },
  KOFIC: { name: "Korean Film Council", nameKo: "영화진흥위원회", color: "#8b5cf6" },
};
