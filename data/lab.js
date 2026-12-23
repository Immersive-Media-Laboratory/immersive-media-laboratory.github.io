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
      nameKo: "몰입형 시점 생성",
      topics: ["6-DoF Scene Generation: NeRF & 3DGS", "High-quality View Reconstruction using Super-Resolution"],
      topicsKo: ["6-DoF 장면 생성: NeRF, 3DGS", "초해상도를 이용한 고화질 시점 복원"],
    },
    {
      id: "stream",
      no: "02",
      name: "Efficient Large-scale Video Streaming",
      nameKo: "대규모 영상의 효율적인 스트리밍",
      topics: ["Adaptive Streaming and Video Optimization using AI", "Video Compression and Transmission based on CNNs"],
      topicsKo: ["AI 기반 적응형 스트리밍과 영상 최적화", "CNN 기반 영상 압축과 전송"],
    },
    {
      id: "play",
      no: "03",
      name: "Interactive Playback & Analysis",
      nameKo: "인터랙티브 재생과 분석",
      topics: ["Interactive Viewing", "Video Summary", "Detection & Segmentation"],
      topicsKo: ["인터랙티브 뷰잉", "영상 요약", "객체 검출과 분할"],
    },
  ],
};
