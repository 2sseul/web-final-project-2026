// 스크롤하면 헤더에 배경 넣기
const header = document.querySelector('.header');

window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 50);
});

// 갤러리 슬라이드
new Swiper('.gallery-swiper', {
    loop: true,
    centeredSlides: true,
    slidesPerView: 'auto',
    grabCursor: true,
    slideToClickedSlide: true,
});
