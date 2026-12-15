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
