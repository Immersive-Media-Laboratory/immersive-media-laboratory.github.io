# IMM Lab website

빌드·서버 없는 정적 사이트예요. 폴더 전체를 그대로 올리면 끝.

```
index.html           Home
research.html        Research (3D splat / streaming / 360° 인터랙티브 비주얼)
director.html        Director
projects.html        Projects (진행/완료 목록 + 상세 패널)
publications.html    Publications
members.html         Members
gallery.html         Gallery (앨범 + 라이트박스)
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
- 프로젝트: `s`/`e` 시작·종료 연도, `r`에 `"PI"`/`"Lead"`/`""`
- 논문: `k`는 `"j"`/`"c"`, `scope`는 `"intl"`(국제)/`"dom"`(국내), `area`는 Research 페이지 분류
- 멤버 프로필 사진: `assets/photos/members/`에 넣고 해당 멤버(또는 director)의 `photo`에 경로 입력. 비워두면 이니셜 표시
- 원형 crop 영역: `photo-crop.html`을 열어 멤버·사진 선택 → 드래그/확대로 영역 지정 → 나온 한 줄을 `data.js`에 붙여넣기 (상세 화면은 원본 비율로 표시)
- 멤버 상세: `bio`, `email`, `links` 선택 입력 (카드 클릭 시 표시)
- 갤러리: 사진을 `assets/photos/`에 넣고 `cover`(대표), `photos`(앨범) 경로 입력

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
- 저장소를 GitHub 조직으로 옮기면 멤버 모두 fine-grained 토큰을 쓸 수 있음. 저장소가 옮겨지면 `write.html` 위쪽의 `REPO` 값을 수정

## 로컬 미리보기
```
python3 -m http.server 5173
```

## 배포 (택1)
- **GitHub Pages**: 저장소에 push → Settings › Pages › Branch `main` / root
- **Netlify / Cloudflare Pages**: 폴더 드래그 앤 드롭 (빌드 명령 없음)
