# 기획서

## 1. 주제 · 브랜드명 · 타깃

- **주제**: 브랜드 소개 (전주의 로컬 공예 공방)
- **브랜드명**: 맹그노니 공방 ('만들다'의 전라도 말 '맹글다'에서 온 이름)
- **타깃**: 학교·기관 담당자, 프로그램을 신청하는 학부모, 5명 이상 단체·소모임

맹그노니 공방은 엄마가 운영하는 공방으로 가죽공예, 천아트, 라탄, 캘리그라피, 마크라메, 수채화를 가르친다.
수업중 공방에 대해 소개하는 시간에 이력서처럼 쓸 수 있는 사이트가 있으면 좋겠다고 생각해 해당 주제로 정해 진행하게 되었다.

지금은 프로그램 신청을 휴대폰으로 받고 있고, 단체 수업이나 출강 문의도 전화나 문자로 주고받는 불편함이 있다.
그래서 신청과 문의를 사이트에서 한 번에 받아 두고, 공방지기가 확인하고 검토한 뒤 연락할 수 있게 하는 것도 목표로 잡았다.

## 2. 페이지 구성 (섹션 4개 이상)

**공통**: 헤더(로고, 메뉴, 다크모드 버튼, 문의하기 버튼), 푸터(주소, 연락처, 메일)

**메인 `index.html`** (섹션 7개)

1. **히어로**: 공방 소개 문구, 모집 중인 프로그램 / 단체·출강 문의 버튼, 클래스 사진이 흐르는 띠
2. **공방 소개**: 공방지기 사진과 소개 글, 여섯 가지 공예 분야
3. **갤러리**: 공방지기의 작품
4. **클래스**: 공방에 직접 와서 만들 수 있는 것들 (분야별 탭으로 보기)
5. **모집 중인 프로그램**: 지금 모집하는 프로그램 포스터와 대상, 일정, 마감일
6. **수업 현장**: 실제 수업 사진
7. **함께한 활동**: 연도별 활동 이력과 대표 프로필(학력, 수상, 자격)

갤러리와 클래스는 일부러 나눴다. 공방지기는 수업만 하는 게 아니라 작품 작업도 하기에 갤러리는 공방지기의 작품을 보여주는 곳, 클래스는 직접 와서 해볼 수 있는 것을 보여주는 곳으로 구분했다.

**문의하기 `contact.html`**

탭 두 개로 나눴다.
- **프로그램 수강 신청**: 지금 휴대폰으로 받고 있는 프로그램 신청을 여기서 받는다. (학생 이름, 학년, 학교, 보호자 연락처 등)
- **단체·출강 문의**: 전화나 문자로 주고받던 단체 수업, 출강 문의를 받는다. 일정표에서 날짜와 시간을 먼저 고르고, 기관명, 인원, 수업 방식 등을 적는다.

제출하면 입력값을 확인하고, 문제가 없으면 접수 완료 창을 띄운다. (현재는 실제 전송까지는 하지 않지만 추후에 구글 시트 등으로 연동할 계획이다.)

## 3. 사용할 라이브러리와 이유

- **FullCalendar** (단체·출강 문의 일정표)
  공방에는 이미 고정 시간으로 들어가 있는 수업들이 있어서, 단체 수업 날짜를 조율하기가 어렵다.
  신청하는 사람이 공방 일정을 보고 비어 있는 날짜와 시간을 고를 수 있으면 서로 편할 것 같아서 넣었다.
  날짜 칸 안에 "캘리 (복지관)", "예약됨"처럼 일정이 보여야 해서, 날짜만 고르는 달력이 아니라 월간 일정표를 골랐다.
- **Swiper** (갤러리)
  공방지기의 작품을 한 장씩 크게 보여주고, 휴대폰에서는 손가락으로 넘겨볼 수 있게 했다.
- **AOS** (메인 전체)
  스크롤할 때 섹션 내용이 아래에서 차례로 떠오르게 해서, 페이지를 내리면서 보는 재미를 주려고 넣었다.

## 4. 필수 요건 배치 계획

1. **반응형**: 두 페이지 모두 모바일, 태블릿(768px), PC(1024px)에 맞게 바뀐다. 화면이 좁으면 헤더 메뉴가 햄버거 메뉴로 바뀐다.
2. **다크모드**: 헤더의 다크모드 버튼을 누르면 두 페이지 모두 어두운 색으로 바뀐다. 색은 CSS 변수로 관리한다.
3. **모달**: 문의하기에서 제출에 성공하면 접수 완료 모달을 띄운다. 메인에서도 전체 작품, 클래스 자세히 보기, 프로그램 자세히 보기, 지난 프로그램을 모달로 보여준다.
4. **폼 에러 확인**: 필수 항목을 비워 두거나 이메일, 연락처 형식이 맞지 않으면 입력칸 아래에 빨간 에러 메시지를 보여준다. 개인정보 동의도 확인한다.
5. **라이브러리**: FullCalendar(일정표), Swiper(갤러리), AOS(스크롤 등장 효과)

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

버튼 클릭(`click`) → `toggleDark()` 실행 → `body`에 `.dark` 토글 → `body.dark`의 CSS 변수 값으로 바뀜 → 페이지 전체 색 변경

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
