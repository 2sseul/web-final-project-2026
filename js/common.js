// 두 페이지 공통 기능

// ===== 다크모드 =====
const body = document.querySelector('body');
const themeBtn = document.querySelector('.btn-theme');
const themeIcon = document.querySelector('.btn-theme .icon');
const themeTxt = document.querySelector('.btn-theme .txt');

// body에 .dark를 붙였다 뗐다 하고, 버튼 글자도 바꾸기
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

themeBtn.addEventListener('click', function () {
    toggleDark();
});


// ===== 모바일 햄버거 메뉴 =====
const menuBtn = document.querySelector('.btn-menu');
const mNav = document.querySelector('.m-nav');
const closeBtn = document.querySelector('.m-nav .btn-close');
const dim = document.querySelector('.m-nav-dim');
const mLinks = document.querySelectorAll('.m-nav a');

function openMenu() {
    mNav.classList.add('open');
}

function closeMenu() {
    mNav.classList.remove('open');
}

menuBtn.addEventListener('click', function () {
    openMenu();
});

closeBtn.addEventListener('click', function () {
    closeMenu();
});

// 바깥 어두운 부분을 눌러도 닫기
dim.addEventListener('click', function () {
    closeMenu();
});

// 메뉴 링크를 누르면 이동하면서 닫기
mLinks.forEach(function (link) {
    link.addEventListener('click', function () {
        closeMenu();
    });
});
