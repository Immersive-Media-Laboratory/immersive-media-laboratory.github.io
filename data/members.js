/* ============================================================
   멤버와 졸업생 — Members 페이지, Home의 얼굴 목록
   적은 순서대로 표시돼요.

   새 멤버: 아래를 복사해서 LAB.members 안에 붙여넣기
   {
     name: "Gildong Hong",
     nameKo: "홍길동",                 // 한국어 페이지에 나올 이름 (비우면 영어 이름)
     position: "Master Student",       // "Ph.D. Student" | "Master Student" | "Undergraduate Researcher"
     photo: "assets/photos/members/gdhong.jpg",
     interests: ["3D Reconstruction", "XR"],
   },

   선택 항목 (필요할 때만 추가)
     crop: {x: .5, y: .35, s: .6},     // 원형 사진 영역. photo-crop.html에서 만들어 붙여넣기
     bio: "한두 문장 소개",
     email: "gildong|sju.ac.kr",       // "@" 대신 "|"
     links: [{label: "GitHub", url: "https://github.com/..."}],

   - photo를 빼면 이름 이니셜이 표시됨
   - 논문 저자 목록에서 멤버와 졸업생 이름은 자동으로 굵게 표시되고,
     멤버 상세 창에는 그 사람의 논문이 나옴 (publications.js의 저자 이름과 철자가 같아야 함)
   ============================================================ */
LAB.members = [
  {
    name: "Junseo Choi",
    nameKo: "최준서",
    position: "Master Student",
    photo: "assets/photos/members/jschoi.jpg",
    interests: ["3D Gaussian Splatting", "Super-Resolution", "Pose Estimation", "XR"],
    email: "wnstj010126|gmail.com",
  },
  {
    name: "HyeJi Lee",
    nameKo: "이혜지",
    position: "Master Student",
    photo: "assets/photos/members/hjlee.jpg",
    interests: ["3D/4D Reconstruction", "XR", "Relighting"],
    email: "hyejielee|gmail.com",
  },  
  {
    name: "Hyunseo Lee",
    nameKo: "이현서",
    position: "Master Student",
    photo: "assets/photos/members/hslee.jpg",
    interests: ["3D/4D Reconstruction"],
    email: "lhuso2|naver.com",
  },
  {
    name: "Jaehwan Kim",
    nameKo: "김재환",
    position: "Undergraduate Researcher",
    photo: "assets/photos/members/jhkim.jpg",
    interests: ["3D Reconstruction", "Super-Resolution"],
    email: "jonny0010|naver.com",
  },
  {
    name: "Youngjun Choi",
    nameKo: "최영준",
    position: "Undergraduate Researcher",
    photo: "assets/photos/members/yjchoi.jpg",
    interests: ["3D/4D Reconstruction"],
    email: "chldudwns2002|naver.com",
  },
  {
    name: "Sangjun Jeong",
    nameKo: "정상준",
    position: "Undergraduate Researcher",
    photo: "assets/photos/members/sjjeong.jpg",
    interests: ["Super-Resolution", "Image Generation"],
    email: "2002sangjun|naver.com",
  },
  {
    name: "Heeseok Cho",
    nameKo: "조희석",
    position: "Undergraduate Researcher",
    photo: "assets/photos/members/hscho.jpg",
    crop: {x: 0.5, y: 0.417, s: 1},
    interests: ["Gaussian Splatting", "Image Processing"],
    email: "heeseokcho|sju.ac.kr",
  },
  {
    name: "Seohyun Yun",
    nameKo: "윤서현",
    position: "Undergraduate Researcher",
    photo: "assets/photos/members/shyun.jpeg",
    interests: ["3D/4D Reconstruction", "Pose Estimation", "Relighting"],
    email: "yunseohyun0830|naver.com",
  },
];

/* 졸업생 — Members 페이지 맨 아래 목록. 비어 있으면 표시되지 않아요.
   멤버가 졸업하면 위에서 지우고 여기에 추가하세요.
   {
     name: "Gildong Hong",
     role: "M.S.",                     // 연구실에서의 과정
     period: "2023 – 2025",
     now: "Samsung Research",          // 선택: 현재 소속
     links: [{label: "LinkedIn", url: "https://..."}],   // 선택
   },
*/
LAB.alumni = [
];
