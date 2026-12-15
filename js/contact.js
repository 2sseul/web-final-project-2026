// ===== 탭 전환 =====
const applyBtn = document.querySelector('.tab-apply');
const groupBtn = document.querySelector('.tab-group');
const applyPanel = document.querySelector('#apply');
const groupPanel = document.querySelector('#group');

applyBtn.addEventListener('click', function () {
    applyBtn.classList.add('active');
    groupBtn.classList.remove('active');
    applyPanel.classList.add('active');
    groupPanel.classList.remove('active');
});

groupBtn.addEventListener('click', function () {
    groupBtn.classList.add('active');
    applyBtn.classList.remove('active');
    groupPanel.classList.add('active');
    applyPanel.classList.remove('active');

    // 숨겨져 있던 달력은 크기를 다시 계산해야 제대로 보임
    calendar.updateSize();
});


// ===== 날짜 선택 (FullCalendar 라이브러리) =====
const calendar = new FullCalendar.Calendar(document.querySelector('#calendar'), {
    initialView: 'dayGridMonth',
    locale: 'ko',
    height: 'auto',
    fixedWeekCount: false,
    showNonCurrentDates: false,
    headerToolbar: {
        left: 'title',
        right: 'today prev,next',
    },
});

calendar.render();
