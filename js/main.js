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

// 클래스 분야 탭 필터
// 누른 탭 글자와 카드의 분야(.class-cate) 글자가 같은 카드만 보여줌
const classTabs = document.querySelectorAll('.class-tab button');
const classItems = document.querySelectorAll('.class-list > li');
const classEmpty = document.querySelector('.class-empty');

classTabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
        // 누른 탭만 진하게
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

        // 보이는 카드가 없으면 안내 문구 보여주기
        if (count === 0) {
            classEmpty.classList.add('show');
        } else {
            classEmpty.classList.remove('show');
        }

        // 카드 위치가 바뀌었으니 AOS에 다시 계산하라고 알려줌
        AOS.refresh();
    });
});
