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
