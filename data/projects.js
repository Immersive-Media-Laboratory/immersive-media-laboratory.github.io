/* ============================================================
   연구 과제 — Projects, Director, Home
   최신 과제를 맨 위에 추가하세요.

   새 과제: 아래를 복사해서 LAB.projects 안에 붙여넣기
   {
     title: "과제명",
     agency: "NRF",                    // 맨 아래 LAB.agencies에 있는 약자
     start: 2026,
     end: 2028,                        // 종료 연도 (그 해까지 진행 중으로 표시)
     role: "PI",                       // 교수님 역할 "PI" | "Lead". 없으면 이 줄을 빼기
   },

   어디에 나오나
     Projects   연구실 과제(LAB.labSince 이후 시작)만. 종료 연도가 지나면 Completed로 자동 이동
     Director   교수님 개인 이력. 시작 연도와 관계없이 role이 있는 과제 전부
     Home       올해 진행 중인 과제 중 위에서 3개
   ============================================================ */
LAB.labSince = 2024;

LAB.projects = [
  {
    title: "AI-based Free-viewpoint Video Generation Technology for Archiving and Preserving Traditional Cultural Performances as Multi-media Content",
    agency: "KOCCA",
    start: 2026,
    end: 2028,
    role: "PI",
  },
  {
    title: "Real-time 4D Neural Network Training and Transmission for High-quality 4D Live Streaming",
    agency: "NRF",
    start: 2025,
    end: 2027,
    role: "PI",
  },
  {
    title: "Super-Resolution-enabled 4D Gaussian Splatting Model",
    agency: "ETRI",
    start: 2025,
    end: 2026,
  },
  {
    title: "Natural Program of Excellence In Software",
    agency: "IITP",
    start: 2024,
    end: 2030,
  },

  /* ---------- 2024년 이전 (Director 이력용) ---------- */
  {
    title: "Development of Universal Fashion Creation Platform Technology for Avatar Personality Expression",
    agency: "KOCCA",
    start: 2023,
    end: 2023,
    role: "PI",
  },
  {
    title: "Status Recognition Data for Railroad Tracks and Insulator of Catenary Lines",
    agency: "NIA",
    start: 2022,
    end: 2022,
    role: "PI",
  },
  {
    title: "Development of Multi-channel Content Production Platform using 5G for Remote Free-viewpoint Viewing",
    agency: "KOCCA",
    start: 2020,
    end: 2022,
    role: "PI",
  },
  {
    title: "5G-based Real-time Live Performance Sharing Technology Development and Demonstration",
    agency: "KOCCA",
    start: 2020,
    end: 2022,
  },
  {
    title: "Developing Augmented Reality Contents Platform based on Video Positioning Service",
    agency: "NIPA",
    start: 2020,
    end: 2021,
  },
  {
    title: "Advertising and Commerce Solution for VR/AR Content",
    agency: "KOCCA",
    start: 2018,
    end: 2019,
    role: "Lead",
  },
  {
    title: "The Construction of VRT (Virtual Reality Train) Media Platform based on Multi-projection Technology",
    agency: "NIPA",
    start: 2018,
    end: 2019,
  },
  {
    title: "Development of Web-based Production, Mastering, and Distribution Solution for High-quality VR Content with Cloud System Utilization",
    agency: "IITP",
    start: 2017,
    end: 2019,
    role: "Lead",
  },
  {
    title: "Development of Multiple Viewing Platform to Utilizing VR Movie Contents",
    agency: "KOFIC",
    start: 2017,
    end: 2018,
    role: "Lead",
  },
  {
    title: "Development of a Multi-screen Movie Theatre System and Immersive Content",
    agency: "IITP",
    start: 2016,
    end: 2017,
  },
  {
    title: "Real-time Revision & Interaction Technology Development for Curved Screen Content",
    agency: "IITP",
    start: 2015,
    end: 2016,
  },
  {
    title: "Auto-stereoscopic 3D Image Acquisition System and 3D Content Production Technology",
    agency: "IITP",
    start: 2014,
    end: 2015,
  },
];

/* 지원 기관: 약자, 정식 이름, 카드 왼쪽 띠 색 */
LAB.agencies = {
  KOCCA: { name: "Korea Creative Content Agency", color: "#3671ef" },
  NRF: { name: "National Research Foundation of Korea", color: "#2625cd" },
  ETRI: { name: "Electronics and Telecommunications Research Institute", color: "#2bb3a6" },
  IITP: { name: "Institute of Information & Communications Technology Planning & Evaluation", color: "#70b7f7" },
  NIA: { name: "National Information Society Agency", color: "#e59cbf" },
  NIPA: { name: "National IT Industry Promotion Agency", color: "#f2a14a" },
  KOFIC: { name: "Korean Film Council", color: "#8b5cf6" },
};
