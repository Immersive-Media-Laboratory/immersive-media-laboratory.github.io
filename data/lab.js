/* ============================================================
   연구실 공통 정보 — 다른 data 파일보다 먼저 불러와야 해요.

   email   "|"는 화면에서 "@"로 바뀜 (스팸 수집 방지)
   repo    사이트의 GitHub 저장소 (글쓰기 페이지와 갤러리가 사용). 저장소를 옮기면 여기만 수정
   areas   연구 분야. id는 publications.js의 area와 연결됨
   ============================================================ */
window.LAB = {
  email: "sejong.immersivemedia|gmail.com",

  repo: "Immersive-Media-Laboratory/immersive-media-laboratory.github.io",
  branch: "main",

  areas: [
    {
      id: "gen",
      no: "01",
      name: "Immersive View Generation",
      nameKo: "자유시점 영상 생성",
      topics: ["6-DoF Scene Generation: NeRF & 3DGS", "High-quality View Reconstruction using Super-Resolution"],
      topicsKo: ["NeRF, 3DGS 기반 6-DoF 장면 생성", "초해상도 기반 고화질 영상 복원"],
    },
    {
      id: "stream",
      no: "02",
      name: "Efficient Large-scale Video Streaming",
      nameKo: "고효율 대규모 영상 스트리밍",
      topics: ["Adaptive Streaming and Video Optimization using AI", "Video Compression and Transmission based on CNNs"],
      topicsKo: ["AI 기반 적응형 스트리밍 및 영상 최적화", "CNN 기반 영상 압축 및 전송"],
    },
    {
      id: "play",
      no: "03",
      name: "Interactive Playback & Analysis",
      nameKo: "인터랙티브 영상 재생 및 분석",
      topics: ["Interactive Viewing", "Video Summary", "Detection & Segmentation"],
      topicsKo: ["인터랙티브 뷰잉", "영상 요약", "객체 검출 및 분할"],
    },
  ],
};
