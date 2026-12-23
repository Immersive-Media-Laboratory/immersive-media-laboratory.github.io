/* ============================================================
   논문 — Publications, Research, Director, Home, 멤버 상세 창
   최신 논문을 맨 위에 추가하세요 (Home에는 위에서 3편이 나와요).

   새 논문: 아래를 복사해서 LAB.publications 안에 붙여넣기
   {
     title: "논문 제목",
     authors: "Gildong Hong, Seunghwa Jeong",
     venue: "Korea Computer Graphics Society, 2026",
     year: 2026,
     type: "conference",               // "journal" | "conference"
     scope: "domestic",                // "international" | "domestic"
     area: "gen",                      // "gen" 생성 | "stream" 스트리밍 | "play" 재생·분석 (lab.js의 areas)
     figure: "assets/photos/papers/2026kcgs-3.png",
     doi: "10.1109/TPAMI.2024.1234567",
   },

   선택 항목
     doi        누르면 논문 페이지가 새 탭으로 열림. "https://..." 전체 주소도 가능.
                없으면 상세 창이 열림
     figure     제목 왼쪽 그림 (4:3으로 잘려서 표시)
     badges     학회명 앞 표시. 예: ["SCIE", "Top 1% · IF 18.6"]
                "Top"으로 시작하면 금색. 저널 논문에 2개 이상이면 Director 페이지의 대표 논문에도 나옴
     titleKo    한국어 페이지에 나올 제목. 없으면 title이 나옴
     abstract   상세 창에 나오는 초록
     links      상세 창에 나오는 버튼. 예: [{label: "Code", url: "https://..."}]
   ============================================================ */
LAB.publications = [
  {
    title: "MRSR-NeRF: Multi-view Reference-guided Super-Resolution for Neural Raidance Fields",
    authors: "Junseo Choi, Youngjun Choi, Jaehwan Kim, Seunghwa Jeong",
    venue: "The IEEE/CVF Winter Conference on Applications of Computer Vision(WACV), 2027",
    year: 2027,
    type: "conference",
    scope: "international",
    area: "gen",
    figure: "assets/photos/papers/2027wacv.png",
  },
  {
    title: "Performance Improvement of Diffusion-based Super-resolution Models through the Utilization of Frequency Components",
    authors: "Sangjun Jeong, Junseo Choi, Seunghwa Jeong",
    venue: "Korea Computer Graphics Society, 2026",
    year: 2026,
    type: "conference",
    scope: "domestic",
    area: "gen",
    figure: "assets/photos/papers/2026kcgs-2.png",
  },
  {
    title: "A Unity-Based Playback System for Dynamic Scenes Represented by 4D Gaussian Splatting",
    authors: "Hyeji Lee, Seunghwa Jeong",
    venue: "Korea Computer Graphics Society, 2026",
    year: 2026,
    type: "conference",
    scope: "domestic",
    area: "play",
    figure: "assets/photos/papers/2026kcgs-1.png",
  },
  {
    title: "Rich360-Live: A Practical Approach to Live Adaptive 360° Streaming via Content-Aware Optimization",
    authors: "Seunghwa Jeong, Jungjin Lee",
    venue: "IEEE Access (Early Access, May 2026)",
    year: 2026,
    type: "journal",
    scope: "international",
    area: "stream",
    figure: "assets/photos/papers/2026access.png",
    badges: ["SCIE"],
  },
  {
    title: "SIFT-guided Ray Allocation for Neural Radiance Fields",
    authors: "Youngjun Choi, Junseo Choi, Seunghwa Jeong",
    venue: "Korea Computer Graphics Society, 2025",
    year: 2025,
    type: "conference",
    scope: "domestic",
    area: "gen",
    figure: "assets/photos/papers/2025kcgs-3.png",
  },
  {
    title: "A Study on the Application of Super-resolution in 3D Gaussian-splatting Viewer",
    authors: "Heeseok Cho, Jehhui Lee, Junseo Choi, Seunghwa Jeong",
    venue: "Korea Computer Graphics Society, 2025",
    year: 2025,
    type: "conference",
    scope: "domestic",
    area: "gen",
    figure: "assets/photos/papers/2025kcgs-2.png",
  },
  {
    title: "Performance Enhancement of Diffusion-based Super-resolution Models using CEM",
    authors: "Sangjun Jeong, Jaehwan Kim, Junseo Choi, Seunghwa Jeong",
    venue: "Korea Computer Graphics Society, 2025",
    year: 2025,
    type: "conference",
    scope: "domestic",
    area: "gen",
    figure: "assets/photos/papers/2025kcgs-1.png",
  },
  {
    title: "Real-time CNN Training and Compression for Neural Enhanced Adaptive Live Streaming",
    authors: "Seunghwa Jeong, Bumki Kim, Seunghoon Cha, Kwanggyoon Seo, Hayoung Chang, Jungjin Lee, Younghui Kim, Junyong Noh",
    venue: "IEEE Transactions on Pattern Analysis and Machine Intelligence, Vol. 46, Issue 9, Sep. 2024",
    year: 2024,
    type: "journal",
    scope: "international",
    area: "stream",
    figure: "assets/photos/papers/2024TPAMI.png",
    badges: ["SCIE", "Top 1% · IF 18.6"],
  },
  {
    title: "A Simulcast System for Live Streaming and Virtual Avatar Concerts",
    authors: "Sebin Lee, Geunmo Lee, Seongkyu Han, Seunghwa Jeong, Jungjin Lee",
    venue: "Journal of the Korea Computer Graphics Society, 2023, 29.2: 21-30",
    year: 2023,
    type: "journal",
    scope: "domestic",
    area: "stream",
    figure: "assets/photos/papers/2023kcgs.png",
  },
  {
    title: "Enhanced Interactive 360 Viewing via Automatic Guidance",
    authors: "Seunghoon Cha, Jungjin Lee, Seunghwa Jeong, Younghui Kim, Junyong Noh",
    venue: "ACM Transactions on Graphics (TOG), 2020, 39.5: 1-15",
    year: 2020,
    type: "journal",
    scope: "international",
    area: "play",
    figure: "assets/photos/papers/2020ToG.png",
    badges: ["SCIE", "Top 4% · IF 9.5"],
  },
  {
    title: "Object Segmentation Ensuring Consistency across Multi-viewpoint Images",
    authors: "Seunghwa Jeong, Jungjin Lee, Bumki Kim, Younghui Kim, Junyong Noh",
    venue: "IEEE Transactions on Pattern Analysis and Machine Intelligence, Vol. 40, Issue 10, Oct. 2018",
    year: 2018,
    type: "journal",
    scope: "international",
    area: "play",
    figure: "assets/photos/papers/2018TPAMI.png",
    badges: ["SCIE", "Top 1% · IF 18.6"],
  },
  {
    title: "Omnidirectional Environmental Projection Mapping with Single Projector and Single Spherical Mirror",
    authors: "Bumki Kim, Jungjin Lee, Younghui Kim, Seunghwa Jeong, Junyong Noh",
    venue: "Journal of the Korea Computer Graphics Society, 2015, 21.1: 1-11",
    year: 2015,
    type: "journal",
    scope: "domestic",
    area: "play",
    figure: "assets/photos/papers/2015kcgs.png",
  },
];

/* venue에 이 단어가 들어간 논문은 학회명을 굵게 표시 (대소문자 무시) */
LAB.boldVenues = ["WACV", "CVPR", "ToG", "Pattern Analysis and Machine Intelligence"];
