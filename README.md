# IMM Lab website

빌드·서버 없는 정적 사이트예요. 폴더 전체를 그대로 올리면 끝.

```
index.html           Home
research.html        Research (3D splat / streaming / 360° 인터랙티브 비주얼)
director.html        Director
projects.html        Projects (연구실 과제, 진행/완료 구분 + 상세 패널)
publications.html    Publications (figure 목록 + 상세 패널)
members.html         Members
gallery.html         Gallery (폴더 단위 앨범 + 사진 보기 창)
blog.html            Blog 목록 (Lab Life / Research)
post.html            Blog 글 보기 (post.html?id=글id)
write.html           ★ 블로그 글쓰기 도구 (GitHub에 바로 저장, 메뉴에는 없음)
posts/*.md           블로그 글 (Markdown)
posts/index.json     블로그 글 목록 (write.html이 자동 관리)
join.html            Join us + Contact
assets/css/style.css 공통 스타일
assets/js/data.js    ★ 모든 내용 데이터 (여기만 고치면 전 페이지 반영)
assets/js/common.js  공통 내비·푸터·토스트·헬퍼
assets/logo*.svg     로고
```

## 내용 수정
`assets/js/data.js`만 고치면 돼요 (projects, publications, members, gallery 등).
- 프로젝트: `projects`에 한 줄씩 추가 (예: `{s:2026, e:2028, a:"NRF", r:"PI", t:"과제명"},`)
  - `s`/`e` 시작·종료 연도, `a` 지원 기관 약자, `t` 과제명, `r` 교수님 역할(`"PI"`/`"Lead"`/`""`)
  - **Projects**: 연구실 과제(2024년 이후 시작)만 표시. 종료 연도가 지나면 Ongoing에서 Completed로 자동 이동하고, 해당 과제가 없는 구분은 숨김. 역할은 표시 안 함
  - **Director**: 교수님 개인 이력. 시작 연도와 관계없이 `r`이 있는 과제를 모두 표시
  - **Home**: 올해 진행 중인 과제 수와 위에서부터 3개
  - 새 기관이면 `data.js`의 `agencies`에 정식 이름, `projects.html`의 `AG_COLOR`에 색을 추가
  - 연구실 과제의 기준 연도는 `projects.html`의 `LAB_SINCE`
- 논문: `k`는 `"j"`/`"c"`, `scope`는 `"intl"`(국제)/`"dom"`(국내), `area`는 Research 페이지 분류
  - `fig`: 목록에서 제목 왼쪽에 나오는 figure 경로 (예: `assets/photos/papers/2027wacv.png`). 4:3 박스에 꽉 차게 잘려서 표시, 비워두면 빈 박스
  - 논문을 누르면 상세 패널이 열림 (figure 원본 비율, 제목·저자·학회). 선택 입력: `abs`(초록), `links`(버튼, 예: `[{l:"Paper", u:"https://..."}, {l:"Code", u:"..."}]`)
  - 특정 학회 볼드: `boldVenues`에 학회 이름을 넣으면 학회명(`v`)에 그 이름이 들어간 논문의 학회명 줄이 굵게 표시 (대소문자 무시, 예: `["WACV", "CVPR"]`)
- 멤버 프로필 사진: `assets/photos/members/`에 넣고 해당 멤버(또는 director)의 `photo`에 경로 입력. 비워두면 이니셜 표시
- 원형 crop 영역: `photo-crop.html`을 열어 멤버·사진 선택 → 드래그/확대로 영역 지정 → 나온 한 줄을 `data.js`에 붙여넣기 (상세 화면은 원본 비율로 표시)
- 멤버 상세: `bio`, `email`, `links` 선택 입력 (카드 클릭 시 표시)
- 졸업생: `alumni`에 추가하면 Members 페이지 맨 아래 Alumni 목록에 표시 (비어 있으면 섹션 숨김)
  - `n` 이름, `r` 랩에서의 과정(예: `"M.S."`, `"Undergraduate Researcher"`), `y` 기간(예: `"2023 – 2025"`)
  - 선택: `now` 현재 소속, `links` (예: `[{l:"LinkedIn", u:"https://..."}]`)
  - 멤버가 졸업하면 `members`에서 지우고 `alumni`로 옮기면 됨
- 갤러리: 앨범마다 `assets/photos/gallery/` 아래에 폴더를 만들어 사진을 넣고 `folder`에 그 폴더 경로 입력 (예: `folder:"assets/photos/gallery/kcgs2025"`)
  - 폴더 안 사진(jpg, jpeg, png, gif, webp, avif)이 파일 이름순으로 전부 표시됨 → `01.jpg`, `02.jpg`처럼 번호로 이름 붙이면 순서 지정 가능
  - `cover`(대표 사진)는 선택. 비워두면 폴더의 첫 사진
  - `photos`에 경로를 따로 적으면 폴더 사진 앞에 추가됨
  - 정적 사이트라 폴더 목록을 직접 못 읽어서, 배포된 사이트(GitHub Pages)는 GitHub 저장소의 파일 목록을 씀 → **push한 사진만 보임**. 로컬 서버(`python3 -m http.server`, Live Server)에서는 폴더를 바로 읽어서 push 전 사진도 보임
  - 사진 창은 화면 가운데 박스로 뜨고, 큰 사진은 비율을 유지한 채 박스에 맞게 줄어듦. 박스 바깥을 클릭하거나 Esc를 누르면 닫힘

## 블로그 글 쓰기
1. 배포된 사이트의 `write.html` 열기 (메뉴에는 없음. `blog.html?drafts`의 **Write a post**로도 이동 가능)
2. 처음 한 번 GitHub 토큰 연결 (토큰은 그 브라우저에만 저장되고 GitHub로만 전송됨)
3. 제목·본문 작성 (오른쪽에 실시간 미리보기). 사진은 끌어다 놓거나 붙여넣기
4. **Publish** 또는 **Save draft** → 글·목록·사진이 커밋 1개로 저장소에 올라가고 사이트는 1분 안팎에 갱신됨
- 이미 쓴 글은 write.html 위쪽 메뉴에서 골라 수정. draft는 `blog.html?drafts`에서 볼 수 있음
- draft도 저장소와 `posts/index.json`에 올라가므로 공개 저장소면 누구나 읽을 수 있음
- 직접 고칠 때: 글 목록은 `posts/index.json` (`id`, `t` 제목, `d` 날짜, `cat`, `author`, `excerpt`, `tags`, `cover`, `draft`)
- 글은 fetch로 불러오므로 파일 더블클릭(file://)이 아니라 로컬 서버나 GitHub Pages에서 봐야 해요
- 웹에서 글을 쓰면 원격 저장소가 앞서가므로, 로컬에서 작업하기 전에 `git pull`

### 토큰과 권한
- 글 쓰는 사람의 GitHub 계정에 저장소 쓰기 권한이 있어야 함
- **저장소 소유자, 조직 멤버**: fine-grained 토큰 (이 저장소만, Contents 쓰기)
- **개인 계정 저장소의 협업자**: fine-grained 토큰을 쓸 수 없어 classic 토큰(`repo` 권한)이 필요함. 이 토큰은 본인의 다른 저장소에도 접근 가능
- 저장소를 GitHub 조직으로 옮기면 멤버 모두 fine-grained 토큰을 쓸 수 있음. 저장소가 옮겨지거나 이름이 바뀌면 `write.html`과 `gallery.html` 위쪽의 `REPO` 값을 수정
- 사이트 주소: https://immersive-media-laboratory.github.io/ (저장소 이름이 `조직명.github.io`라서 루트 주소로 서비스됨)

## 로컬 미리보기
```
python3 -m http.server 5173
```
→ `http://localhost:5173` 접속. 파일 더블클릭(file://)으로 열면 블로그 글과 갤러리 폴더 사진이 제대로 안 나와요

## 배포 (택1)
- **GitHub Pages**: 저장소에 push → Settings › Pages › Branch `main` / root
- **Netlify / Cloudflare Pages**: 폴더 드래그 앤 드롭 (빌드 명령 없음)
