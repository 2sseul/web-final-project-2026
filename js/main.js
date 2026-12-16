// 갤러리 슬라이드
new Swiper('.gallery-swiper', {
    loop: true,
    centeredSlides: true,
    slidesPerView: 'auto',
    grabCursor: true,
    slideToClickedSlide: true,
});

// AOS
AOS.init({
    duration: 500,
    once: true,
});

// 모달
const modalWraps = document.querySelectorAll('.modal-wrap');

modalWraps.forEach(function (wrap) {
    const openBtn = wrap.querySelector('.modal-open');
    const modal = wrap.querySelector('.modal');
    const closeBtn = wrap.querySelector('.modal-close');
    const modalDim = wrap.querySelector('.modal-dim');

    openBtn.addEventListener('click', function () {
        modal.classList.add('open');
    });

    closeBtn.addEventListener('click', function () {
        modal.classList.remove('open');
    });

    modalDim.addEventListener('click', function () {
        modal.classList.remove('open');
    });
});

// 클래스 분야 탭 필터
const classTabs = document.querySelectorAll('.class-tab button');
const classItems = document.querySelectorAll('.class-list > li');
const classEmpty = document.querySelector('.class-empty');

classTabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
        classTabs.forEach(function (item) {
            item.classList.remove('active');
        });
        tab.classList.add('active');

        const pick = tab.textContent;
        let count = 0;

        classItems.forEach(function (item) {
            const cate = item.querySelector('.class-cate').textContent;

            if (pick === '전체') {
                item.classList.remove('hide');
                count = count + 1;
            } else if (cate === pick) {
                item.classList.remove('hide');
                count = count + 1;
            } else {
                item.classList.add('hide');
            }
        });

        if (count === 0) {
            classEmpty.classList.add('show');
        } else {
            classEmpty.classList.remove('show');
        }

        AOS.refresh();
    });
});
