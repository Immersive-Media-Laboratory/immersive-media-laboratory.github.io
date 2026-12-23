# IMM Lab website

세종대학교 Immersive Media Lab 홈페이지예요. 빌드나 서버가 없는 정적 사이트라, `main`에 push하면 1분 안팎으로 반영돼요.

**사이트:** https://immersive-media-laboratory.github.io/

## 무엇을 고치고 싶나요?

| 고칠 내용 | 파일 |
|---|---|
| 멤버, 졸업생 | [`data/members.js`](data/members.js) |
| 논문 | [`data/publications.js`](data/publications.js) |
| 연구 과제, 지원 기관 | [`data/projects.js`](data/projects.js) |
| 갤러리 앨범 | [`data/gallery.js`](data/gallery.js) |
| 교수님 프로필, 학력, 경력 | [`data/director.js`](data/director.js) |
| 연구실 이메일, 연구 분야 | [`data/lab.js`](data/lab.js) |
| 블로그 글 | 사이트의 [`write.html`](https://immersive-media-laboratory.github.io/write.html)에서 작성 ([아래](#블로그-글-쓰기) 참고) |

**각 파일 맨 위에 작성법과 복사해서 쓸 견본이 있어요.** 고친 내용은 관련된 모든 페이지에 함께 반영돼요.

### 고치는 순서
1. `git pull`로 최신 상태 받기 (웹에서 쓴 블로그 글도 커밋으로 올라오기 때문)
2. 위 표의 파일 수정
3. [로컬에서 확인](#로컬에서-미리보기)
4. 커밋하고 push

> 고친 뒤 목록이 비어 보이면 쉼표나 따옴표가 빠진 거예요. 로컬에서 열면 어느 파일이 문제인지 화면 아래에 빨간색으로 알려줘요.

## 자주 하는 작업

### 멤버 추가
1. 사진을 `assets/photos/members/`에 넣기 (비율은 상관없음)
2. `data/members.js`의 `LAB.members`에 추가
   ```js
   {
     name: "Gildong Hong",
     nameKo: "홍길동",         // 선택: 한국어 페이지용
     position: "Master Student",
     photo: "assets/photos/members/gdhong.jpg",
     interests: ["3D Reconstruction", "XR"],
   },
   ```
3. 원형 사진의 위치를 맞추려면 `photo-crop.html`에서 영역을 고르고, 나온 두 줄을 붙여넣기

졸업하면 `LAB.members`에서 지우고 `LAB.alumni`로 옮기면 돼요.

### 논문 추가
1. 대표 그림을 `assets/photos/papers/`에 넣기
2. `data/publications.js`의 `LAB.publications` 맨 위에 추가
   ```js
   {
     title: "논문 제목",
     authors: "Gildong Hong, Seunghwa Jeong",
     venue: "Korea Computer Graphics Society, 2026",
     year: 2026,
     type: "conference",      // "journal" | "conference"
     scope: "domestic",       // "international" | "domestic"
     area: "gen",             // "gen" | "stream" | "play"
     figure: "assets/photos/papers/2026kcgs-3.png",
     doi: "10.1109/...",      // 선택
   },
   ```

`doi`가 있으면 눌렀을 때 논문 페이지가 새 탭으로 열리고, 없으면 상세 창이 열려요.

### 과제 추가
`data/projects.js`의 `LAB.projects` 맨 위에 추가해요.
```js
{
  title: "Project title",
  titleKo: "과제명",          // 선택: 한국어 페이지용
  agency: "NRF",
  start: 2026,
  end: 2028,
  role: "PI",                 // 교수님 역할 "PI" | "Lead". 없으면 줄을 빼기
},
```

| 페이지 | 표시되는 과제 |
|---|---|
| Projects | 2024년 이후 시작한 연구실 과제. 종료 연도가 지나면 Completed로 자동 이동 |
| Director | 모든 과제 (교수님 개인 이력). `role`이 있으면 역할도 표시 |
| Home | 올해 진행 중인 과제 중 위에서 3개 |

### 갤러리 앨범 추가
1. `assets/photos/gallery/` 아래에 폴더를 만들고 사진 넣기 (`01.jpg`, `02.jpg`처럼 이름 붙이면 그 순서대로 표시)
2. `data/gallery.js`의 `LAB.gallery` 맨 위에 추가
   ```js
   {
     title: "KCGS 2027",
     type: "Conference",
     date: "Jul 5 – 8, 2027",
     place: "Jeju, Korea",
     folder: "assets/photos/gallery/kcgs2027",
     colors: ["#2625cd", "#3671ef", "#70b7f7"],
   },
   ```

폴더 안의 사진은 자동으로 모두 나와요. 다만 배포된 사이트는 GitHub의 파일 목록을 읽기 때문에 **push한 사진만 보여요.**

### Research 페이지 오른쪽 자료 바꾸기
이미지는 `assets/photos/research/`에 있고, 같은 이름으로 덮어쓰면 바뀌어요. 문구와 영상은 `research.html`의 `id="rVisual"` 안에서 고쳐요.

| 분야 | 자료 |
|---|---|
| 01 | `sr-1-before.jpg` / `sr-1-after.jpg`, `sr-2-before.jpg` / `sr-2-after.jpg`. 같은 장면, 같은 크기의 비교 이미지 2쌍 |
| 02 | YouTube 영상. `data-youtube`에 영상 ID 넣기 (`youtu.be/` 뒤, `?` 앞부분) |
| 03 | `pano.jpg`. 360° 이미지. 가로세로 비율이 바뀌면 `research.html`의 `RATIO`도 수정 |

## 한국어 / 영어

상단의 `한국어` / `EN` 버튼으로 언어를 바꿔요. 처음에는 영어로 열리고, 고른 언어는 브라우저에 기억돼요. 주소 뒤에 `?lang=ko`를 붙이면 한국어로 열리는 링크가 돼요.

**데이터(`data/`)는 항목 이름 뒤에 `Ko`를 붙여 한국어를 적어요.** 비우거나 빼면 영어가 그대로 나와요.
```js
title: "Super-Resolution-enabled 4D Gaussian Splatting Model",
titleKo: "과제의 한국어 이름",
```

| 파일 | 자주 쓰는 한국어 항목 |
|---|---|
| `members.js` | `nameKo`, `bioKo` (졸업생은 `nameKo`, `roleKo`, `nowKo`) |
| `projects.js` | `titleKo`, 지원 기관의 `nameKo` |
| `publications.js` | `titleKo`, `abstractKo` |
| `gallery.js` | `titleKo`, `placeKo` |
| `director.js` | `nameKo`, `titleKo`, `departmentKo`, `officeKo` 등 |
| `lab.js` | 연구 분야의 `nameKo`, `topicsKo` |

- `position`, 앨범의 `type`과 `date`는 정해진 영어 값으로 적으면 자동으로 바뀌어요.
- **페이지에 적힌 문구**는 HTML 태그의 `data-ko="..."`를 고쳐요. 태그 안의 영어를 바꾸면 `data-ko`도 함께 바꿔주세요.
- 메뉴와 푸터 문구는 `assets/js/common.js`에 `T("English", "한국어")`로 적혀 있어요.
- 블로그 글은 번역되지 않고 쓴 언어 그대로 나와요.

## 블로그 글 쓰기

1. [`write.html`](https://immersive-media-laboratory.github.io/write.html) 열기 (메뉴에는 없음)
2. 처음 한 번 GitHub 토큰 연결 ([토큰 만들기](#글쓰기-토큰))
3. 글 작성. 사진은 끌어다 놓거나 붙여넣기
4. **공개하기**를 누르거나, 나중에 이어 쓰려면 **임시 저장**

- 이미 쓴 글은 `write.html` 위쪽 메뉴에서 골라 수정해요.
- 임시 저장한 글은 [`blog.html?drafts`](https://immersive-media-laboratory.github.io/blog.html?drafts)에서 볼 수 있어요.
- **임시 저장한 글도 공개 저장소에 올라가서 누구나 읽을 수 있어요.** 민감한 내용은 쓰지 마세요.
- `write.html`은 로컬에서 열어도 실제 사이트에 바로 저장돼요.

### 글쓰기 토큰
저장소 쓰기 권한이 있는 GitHub 계정이 필요해요. `write.html`의 링크를 누르면 필요한 설정이 채워진 **fine-grained 토큰** 만들기 화면이 열려요. **Repository access**에서 이 저장소만 고르면 돼요.

- 조직 설정에 따라 관리자의 승인이 필요할 수 있어요.
- 토큰은 그 브라우저에만 저장돼요. 공용 PC에서는 쓴 뒤 **연결 해제**를 누르세요.

## 로컬에서 미리보기

프로젝트 폴더에서 실행하고 http://localhost:5173 을 열어요.
```
python3 -m http.server 5173
```
Python이 없으면 VS Code의 Live Server 확장을 써도 돼요. 파일을 더블클릭해서 열면 블로그 글과 갤러리 사진이 제대로 안 나와요.

## 폴더 구조

```
*.html                페이지 (메뉴의 각 탭)
  write.html          블로그 글쓰기 (메뉴에 없음)
  photo-crop.html     원형 프로필 사진 영역 고르기 (메뉴에 없음)
data/                 사이트 내용 ← 보통 여기만 고치면 돼요
posts/                블로그 글(.md)과 글 목록(index.json). write.html이 관리
assets/
  photos/             사진 (members, papers, gallery, blog)
  css/                style.css 공통 스타일, prose.css 블로그 본문
  js/                 common.js 메뉴·푸터·공통 기능, lang.js 언어 선택, blog.js 블로그
  logo*.svg           로고
intranet/             /intranet 주소를 연구실 인트라넷으로 연결
```

저장소 이름이나 위치가 바뀌면 `data/lab.js`의 `repo`를 고쳐주세요. 글쓰기 페이지와 갤러리가 이 값을 써요.
