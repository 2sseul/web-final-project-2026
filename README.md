# 기획서

## 1. 주제 · 브랜드명 · 타깃

| 항목 | 내용 |
|---|---|
| 주제 | **브랜드 소개** (전주의 로컬 공예 공방) |
| 브랜드명 | **맹그노니 공방**: '만들다'의 전라도 말 '맹글다'에서 온 이름 |
| 한 줄 소개 | 가죽공예 · 천아트 · 라탄 · 캘리그라피 · 마크라메 · 수채화, 여섯 가지 공예를 가르치는 공방 |
| 사이트 목적 | 공방을 소개하는 온라인 소개서이자, 프로그램 수강 신청과 단체·출강 문의를 받는 창구 |

**타깃**

| 타깃 | 필요한 것 | 주로 보는 곳 |
|---|---|---|
| 학교·기관 담당자 | 강사 경력, 수업 결과물, 출강 가능한 일정 | 공방 소개, 함께한 활동, 클래스, 단체·출강 문의 |
| 학부모 (초등~중학생 자녀) | 모집 중인 프로그램의 대상·일정 확인 후 신청 | 모집 중인 프로그램, 프로그램 수강 신청 |
| 5명 이상 개인·소모임 | 체험할 수 있는 클래스 확인 후 문의 | 클래스, 단체·출강 문의 |

## 2. 페이지 구성

### 공통
- **헤더**: 로고, 메뉴(소개 · 갤러리 · 클래스 · 프로그램 · 현장 · 활동), 다크모드 토글, 문의하기 버튼
  - 모바일·태블릿에서는 메뉴 대신 햄버거 버튼이 보이고, 누르면 오른쪽에서 메뉴가 열린다.
- **푸터**: 로고, 주소 · 연락처 · 메일, 운영 안내, 저작권

### 메인 `index.html`

| # | 섹션 | 내용 | 레이아웃 |
|---|---|---|---|
| 1 | 히어로 | 공방 소개 문구, 버튼 2개(모집 중인 프로그램, 단체·출강 문의), 클래스 사진이 왼쪽으로 흐르는 띠 | 가운데 정렬 글 + 흐르는 사진 띠 |
| 2 | 공방 소개 `ABOUT` | 공방지기 사진, 공방 소개 글, 여섯 가지 공예 분야 아이콘 | 사진과 글 좌우 배치 |
| 3 | 갤러리 `GALLERY` | 공방지기의 작품 9점 (작품명, 재료, 제작 연도) | **Swiper** 슬라이드 (가운데 작품을 크게) |
| 4 | 클래스 `CLASS` | 수업에서 만들 수 있는 소품 8개 (분야, 이름, 소요 시간) | 분야 탭 + 카드 그리드 |
| 5 | 모집 중인 프로그램 `PROGRAM` | 2027 학교 밖 늘봄 가죽공예 1·2타임 (모집중, 대상, 장소, 일정) | 포스터 + 정보 가로형 카드 |
| 6 | 수업 현장 `IN CLASS` | 실제 수업 사진 5장 | 큰 사진 1장 + 작은 사진 4장 |
| 7 | 함께한 활동 `HISTORY` | 연도별 활동 이력, 공방 대표 프로필(학력 · 자격 · 수상 · 참여) | 연도별 목록 + 오른쪽 프로필 |

### 문의하기 `contact.html`
상단 탭 2개로 폼을 전환한다.

**① 프로그램 수강 신청**
- 신청 프로그램, 학생 이름, 학년, 학교, 주소, 보호자 연락처, 이메일, 개인정보 동의 (모두 필수)

**② 단체·출강 문의**
- STEP 1. **FullCalendar** 일정표에서 날짜를 고르고, 오른쪽 시간표에서 희망 시간을 고른다.
  - 일정표에는 공방의 정규 수업과 예약된 일정이 표시된다. 지난 날짜는 고를 수 없다.
- STEP 2. 문의 유형, 학교·기관명, 사업명, 담당자 이름, 연락처, 이메일, 예상 인원, 수업 방식, 희망 날짜·시간(STEP 1에서 자동 입력), 문의 내용, 개인정보 동의

제출 시 입력값을 검사하고, 통과하면 **성공 모달**을 띄운다. 실제 전송은 하지 않는다.

## 3. 사용할 라이브러리와 이유

| 라이브러리 | 사용 위치 | 이유 |
|---|---|---|
| **Swiper** | 메인 › 갤러리 | 작품 사진을 한 장씩 크게 보여주기 좋고, 모바일에서 손가락으로 넘길 수 있다. 무한 반복(`loop`), 가운데 정렬(`centeredSlides`) 옵션으로 가운데 작품에 집중되게 했다. |
| **FullCalendar** | 문의 › 단체·출강 문의 STEP 1 | 단체 문의는 공방 일정을 보고 날짜를 골라야하기에 날짜 칸 안에 "캘리 (복지관)", "예약됨" 같은 일정을 보여주는 월간 일정표가 필요해 선택했다. 한국어(`locale: 'ko'`)를 지원하고, 날짜를 누르면 `dateClick`으로 폼에 날짜를 넣을 수 있다. |
| **AOS** | 메인 › 히어로와 모든 섹션 | 스크롤할 때 요소가 아래에서 차례로 떠오르게 해서 인터렉션 요소를 살린다. 히어로는 문구 → 버튼 → 사진 띠 순서로, 클래스 카드는 한 줄씩 왼쪽부터 순서대로 나타난다(`data-aos-delay`). |

## 4. 필수 요건 배치 계획

| 요건 | 위치 | 방법 |
|---|---|---|
| 1. 반응형 | 두 페이지 전체 | 모바일 기준으로 작성하고 `768px`(태블릿), `1024px`(PC)에서 레이아웃을 바꾼다. 1024px보다 좁으면 헤더 메뉴가 **햄버거 메뉴**로 바뀐다. |
| 2. 다크모드 | 공통 헤더의 토글 버튼 (두 페이지) | 버튼을 누르면 `body`에 `.dark` 클래스를 붙였다 뗀다. 색은 `:root`의 CSS 변수로 관리하고, `body.dark`에서 변수 값만 바꿔 페이지 전체 색이 바뀌게 한다. |
| 3. 모달 | 메인 › 전체 작품, 클래스 자세히 보기(8), 프로그램 자세히 보기(2), 지난 프로그램 / 문의하기 › 제출 성공 모달 | 여는 버튼을 누르면 모달에 `.open`을 붙여 열고, 닫기(×)·확인 버튼을 누르면 `.open`을 떼서 닫는다. 메인은 버튼과 모달을 `.modal-wrap`으로 묶어 `querySelectorAll` + `forEach` 하나로 모든 모달을 처리한다. |
| 4. 폼 에러 확인 | 문의하기 › 두 폼 | 필수 항목이 비어 있으면 입력칸에 `.error`를 붙여 빨간 테두리와 에러 메시지를 보여준다. 이메일은 `@`와 `.`이 있는지 형식을 검사하고, 개인정보 동의 체크 여부도 확인한다. |
| 5. 라이브러리 | Swiper(갤러리), FullCalendar(일정표), AOS(스크롤 등장 효과) | 3번 참고 |

---

# 코드 설명

## 문항 1. 다크모드 토글 흐름

헤더에 있는 다크모드 버튼을 누르면 `body`에 `dark` 클래스가 on-off되게 만들었다. 색은 전부 CSS 변수로 써서 사용하기 때문에, 클래스 하나만 바뀌어도 페이지 전체 색이 같이 바뀐다.

**① HTML: 버튼** (`index.html`, `contact.html` 헤더에 똑같이 있음)
```html
<button type="button" class="btn-theme"><span class="icon">☾</span> <span class="txt">다크</span></button>
```
아이콘이랑 글자를 `span`으로 나눠 놔서 JS에서 따로 바꿀 수 있게 했다.

**② 이벤트 → 함수** (`js/common.js`)
```js
const body = document.querySelector('body');
const themeBtn = document.querySelector('.btn-theme');
const themeIcon = document.querySelector('.btn-theme .icon');
const themeTxt = document.querySelector('.btn-theme .txt');

themeBtn.addEventListener('click', function () {
    toggleDark();
});
```
`querySelector`로 버튼을 찾고, `click` 이벤트가 일어나면 `toggleDark()` 함수를 실행한다.

**③ 함수 → 클래스 변경** (`js/common.js`의 `toggleDark()`)
```js
function toggleDark() {
    body.classList.toggle('dark');

    if (body.classList.contains('dark')) {
        themeIcon.textContent = '☀';
        themeTxt.textContent = '라이트';
    } else {
        themeIcon.textContent = '☾';
        themeTxt.textContent = '다크';
    }
}
```
1. `classList.toggle('dark')`로 `body`에 `dark`가 없으면 붙이고, 있으면 뗀다.
2. `classList.contains('dark')`로 지금 다크모드인지 확인한다.
3. 다크모드면 버튼을 `☀ 라이트`로, 아니면 `☾ 다크`로 `textContent`를 바꿔서 다음에 누르면 뭐가 되는지 보이게 했다.

**④ 클래스 변경 → 색 변경** (`common.css`)
```css
:root {
    --bg: #fff;
    --text: #2A211B;
    --line: #E3D9CA;
    /* ... */
}

body.dark {
    --bg: #17130F;
    --text: #EFE7DA;
    --line: #3A3028;
    /* ... */
}

body {
    background: var(--bg);
    color: var(--text);
    transition: background .3s, color .3s;
}
```
- 평소에는 `:root`에 있는 밝은 색 변수를 쓰고, `body`에 `dark`가 붙으면 `body.dark`에 적어둔 어두운 값으로 변수가 덮어써진다.
- 배경, 글자, 테두리, 카드, 입력칸까지 전부 `var(--bg)`, `var(--text)` 같은 변수로 써 놨기 때문에 색을 하나하나 바꾸지 않아도 두 페이지가 한 번에 바뀐다.
- `transition`을 줘서 색이 0.3초 동안 부드럽게 바뀐다.
- 로고는 이미지라 변수로 안 바뀌어서 `body.dark .logo img`에 `filter`를 따로 줬다.

**정리**: 버튼 클릭(`click`) → `toggleDark()` 실행 → `body`에 `.dark` 토글 → `body.dark`의 CSS 변수 값으로 바뀜 → 페이지 전체 색 변경

---

## 문항 2. 반응형 영역: 헤더 메뉴 (GNB)

PC에서는 헤더에 메뉴가 가로로 다 보이고, 화면이 좁아지면 메뉴를 숨기고 햄버거 버튼이 나오게 했다.

**① HTML 구조** (`index.html` 헤더)
```html
<header class="header">
    <div class="inner">
        <h1><a href="index.html" class="logo"><img src="assets/logo.svg" alt="맹그노니"></a></h1>

        <nav class="gnb">
            <ul>
                <li><a href="#about">소개</a></li>
                <!-- 갤러리, 클래스, 프로그램, 현장, 활동 -->
            </ul>
        </nav>

        <div class="util">
            <button type="button" class="btn-theme">...</button>
            <a href="contact.html" class="btn btn-main btn-contact">문의하기</a>
            <button type="button" class="btn-menu" aria-label="메뉴 열기">
                <span></span><span></span><span></span>
            </button>
        </div>
    </div>
</header>
```
- `header` 안의 `.inner`에 로고(`h1 > .logo`), 메뉴(`nav.gnb`), 오른쪽 버튼 묶음(`.util`)을 넣었다.
- `.btn-menu` 안의 `span` 3개가 햄버거 버튼의 줄 3개다.
- 햄버거를 누르면 열리는 모바일 메뉴는 헤더 밖에 `div.m-nav`로 따로 만들었다.

**② 미디어쿼리 CSS** (`common.css`)

모바일을 먼저 작성하고, `min-width: 1024px`에서 PC 모양으로 바꿨다.

```css
/* 기본 (모바일·태블릿) */
.gnb { display: none; }
.header .btn-contact { display: none; }
.btn-menu { display: flex; }
.btn-theme .txt { display: none; }

/* 1024px 이상 (PC) */
@media (min-width: 1024px) {
    .gnb { display: block; margin: 0 40px 0 auto; }
    .gnb ul { display: flex; gap: 36px; }
    .header .btn-contact { display: inline-flex; }
    .btn-menu { display: none; }
}
```

| 요소 | 1024px 미만 | 1024px 이상 | 바뀌는 속성 |
|---|---|---|---|
| `.gnb` (메뉴) | 숨김 | 보임, 오른쪽으로 밀착 | `display: none` → `block`, `margin` |
| `.gnb ul` | - | 메뉴 6개 가로 정렬 | `display: flex`, `gap: 36px` |
| `.btn-contact` (문의하기) | 숨김 | 보임 | `display: none` → `inline-flex` |
| `.btn-menu` (햄버거) | 보임 | 숨김 | `display: flex` → `none` |

다크모드 버튼 글자(`.btn-theme .txt`)도 768px 이상에서만 보이게 해서, 폰에서는 `☾` 아이콘만 나온다.

**③ 화면 변화**
- **PC (1024px 이상)**: 로고 / 소개 · 갤러리 · 클래스 · 프로그램 · 현장 · 활동 / 다크 · 문의하기가 한 줄로 보인다.
- **모바일·태블릿 (1024px 미만)**: 메뉴 6개가 한 줄에 다 안 들어가서 숨기고, 로고 / 다크 · ☰만 보인다.
- ☰를 누르면 `.m-nav`에 `.open` 클래스가 붙어서 오른쪽에서 메뉴 패널이 밀려 나온다(`transform: translateX(100%)` → `translateX(0)`). ×, 어두운 배경, 메뉴 링크를 누르면 `.open`이 떨어지면서 닫힌다.
