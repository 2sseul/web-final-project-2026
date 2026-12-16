// 갤러리 슬라이드
new Swiper('.gallery-swiper', {
    loop: true,
    centeredSlides: true,
    slidesPerView: 'auto',
    grabCursor: true,
    slideToClickedSlide: true,
});

// 스크롤하면 요소가 아래에서 떠오르기 (AOS 라이브러리)
AOS.init({
    duration: 700,
    once: true,
});

// 모달: 전체 작품, 클래스·프로그램 자세히 보기, 지난 프로그램
// .modal-wrap 안에 여는 버튼(.modal-open), 모달(.modal), 닫기 버튼(.modal-close)이 함께 있음
const modalWraps = document.querySelectorAll('.modal-wrap');

modalWraps.forEach(function (wrap) {
    const openBtn = wrap.querySelector('.modal-open');
    const modal = wrap.querySelector('.modal');
    const closeBtn = wrap.querySelector('.modal-close');

    openBtn.addEventListener('click', function () {
        modal.classList.add('open');
    });

    closeBtn.addEventListener('click', function () {
        modal.classList.remove('open');
    });
});
