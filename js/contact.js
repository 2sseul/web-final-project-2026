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
const dayTitle = document.querySelector('.day-title');
const dayHelp = document.querySelector('.day-help');
const dateInput = document.querySelector('#group-date');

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
    eventTimeFormat: {
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
    },
    // 공방 일정 (ev-program: 정규 수업, ev-booked: 예약됨)
    events: [
        { title: '캘리 (복지관)', start: '2026-12-01T10:00', end: '2026-12-01T12:00', classNames: ['ev-program'] },
        { title: '늘봄 라탄', start: '2026-12-02T16:00', end: '2026-12-02T18:00', classNames: ['ev-program'] },
        { title: '예약됨', start: '2026-12-05T14:00', end: '2026-12-05T16:00', classNames: ['ev-booked'] },
        { title: '캘리 (복지관)', start: '2026-12-08T10:00', end: '2026-12-08T12:00', classNames: ['ev-program'] },
        { title: '늘봄 라탄', start: '2026-12-09T16:00', end: '2026-12-09T18:00', classNames: ['ev-program'] },
        { title: '예약됨', start: '2026-12-12T13:00', end: '2026-12-12T15:00', classNames: ['ev-booked'] },
        { title: '캘리 (복지관)', start: '2026-12-15T10:00', end: '2026-12-15T12:00', classNames: ['ev-program'] },
        { title: '늘봄 라탄', start: '2026-12-16T16:00', end: '2026-12-16T18:00', classNames: ['ev-program'] },
        { title: '예약됨', start: '2026-12-17T10:00', end: '2026-12-17T12:00', classNames: ['ev-booked'] },
        { title: '예약됨', start: '2026-12-18T14:00', end: '2026-12-18T16:00', classNames: ['ev-booked'] },
        { title: '캘리 (복지관)', start: '2026-12-22T10:00', end: '2026-12-22T12:00', classNames: ['ev-program'] },
        { title: '늘봄 라탄', start: '2026-12-23T16:00', end: '2026-12-23T18:00', classNames: ['ev-program'] },
        { title: '캘리 (복지관)', start: '2026-12-29T10:00', end: '2026-12-29T12:00', classNames: ['ev-program'] },
        { title: '늘봄 라탄', start: '2026-12-30T16:00', end: '2026-12-30T18:00', classNames: ['ev-program'] },
        { title: '캘리 (복지관)', start: '2027-01-05T10:00', end: '2027-01-05T12:00', classNames: ['ev-program'] },
        { title: '예약됨', start: '2027-01-08T13:00', end: '2027-01-08T15:00', classNames: ['ev-booked'] },
        { title: '캘리 (복지관)', start: '2027-01-12T10:00', end: '2027-01-12T12:00', classNames: ['ev-program'] },
    ],
    // 날짜 칸을 눌렀을 때
    dateClick: function (info) {
        selectDate(info);
    },
});

calendar.render();

function selectDate(info) {
    // 지난 날짜는 고를 수 없음
    if (info.dayEl.classList.contains('fc-day-past')) {
        return;
    }

    // 전에 고른 칸 표시 지우고, 누른 칸 표시
    const days = document.querySelectorAll('.fc-daygrid-day');
    days.forEach(function (day) {
        day.classList.remove('day-selected');
    });
    info.dayEl.classList.add('day-selected');

    dayTitle.textContent = info.dateStr;
    dayHelp.textContent = '희망하는 시간을 눌러주세요. 여러 시간을 고를 수 있고, 다시 누르면 취소됩니다.';
    dateInput.value = info.dateStr;

    // 날짜가 바뀌면 고른 시간 초기화
    slots.forEach(function (slot) {
        slot.classList.remove('mine');
    });
    timeInput.value = '';
    timetable.classList.add('open');
}


// ===== 시간 선택 =====
const timetable = document.querySelector('.timetable');
const slots = document.querySelectorAll('.slot');
const timeInput = document.querySelector('#group-time');

slots.forEach(function (slot) {
    slot.addEventListener('click', function () {
        slot.classList.toggle('mine');
        updateTime();
    });
});

// 고른 시간들을 '희망 시간' 칸에 적기
function updateTime() {
    let text = '';

    slots.forEach(function (slot) {
        if (slot.classList.contains('mine')) {
            if (text !== '') {
                text = text + ', ';
            }
            text = text + slot.textContent;
        }
    });

    timeInput.value = text;
}


// ===== 폼 에러 확인 =====
let isValid = true;

// 비어 있으면 .error 붙이기, 채워져 있으면 떼기
function checkEmpty(input) {
    if (input.value === '') {
        input.classList.add('error');
        isValid = false;
    } else {
        input.classList.remove('error');
    }
}

// 이메일 형식 확인: @와 . 이 모두 들어 있어야 통과
function checkEmail(input) {
    if (input.value.includes('@') === false) {
        input.classList.add('error');
        isValid = false;
    } else if (input.value.includes('.') === false) {
        input.classList.add('error');
        isValid = false;
    } else {
        input.classList.remove('error');
    }
}

// 연락처 형식 확인: 0으로 시작하는 숫자 9~11자리, 하이픈(-)은 있어도 되고 없어도 됨
// 예) 010-1234-5678, 01012345678, 063-123-4567
// 형식 검사는 수업 안내대로 검색해서 찾은 정규표현식(/.../)과 test()를 사용
function checkTel(input) {
    const telRule = /^0[0-9]{1,2}-?[0-9]{3,4}-?[0-9]{4}$/;

    if (telRule.test(input.value) === false) {
        input.classList.add('error');
        isValid = false;
    } else {
        input.classList.remove('error');
    }
}

// 개인정보 동의 체크 확인
function checkAgree(checkbox, label) {
    if (checkbox.checked) {
        label.classList.remove('error');
    } else {
        label.classList.add('error');
        isValid = false;
    }
}


// ===== 성공 모달 =====
const modal = document.querySelector('.modal');
const modalTitle = document.querySelector('.modal-title');
const modalClose = document.querySelector('.modal-ok');

function openModal(title) {
    modalTitle.textContent = title;
    modal.classList.add('open');
}

modalClose.addEventListener('click', function () {
    modal.classList.remove('open');
});


// ===== 프로그램 수강 신청 =====
const applySubmit = document.querySelector('#apply-submit');

applySubmit.addEventListener('click', function () {
    isValid = true;

    checkEmpty(document.querySelector('#apply-program'));
    checkEmpty(document.querySelector('#apply-name'));
    checkEmpty(document.querySelector('#apply-grade'));
    checkEmpty(document.querySelector('#apply-school'));
    checkEmpty(document.querySelector('#apply-address'));
    checkTel(document.querySelector('#apply-tel'));
    checkEmail(document.querySelector('#apply-email'));
    checkAgree(document.querySelector('#apply-agree'), document.querySelector('#apply-agree-label'));

    if (isValid) {
        openModal('수강 신청이 접수되었습니다');
    }
});


// ===== 단체·출강 문의 =====
const groupSubmit = document.querySelector('#group-submit');

groupSubmit.addEventListener('click', function () {
    isValid = true;

    checkEmpty(document.querySelector('#group-org'));
    checkEmpty(document.querySelector('#group-name'));
    checkTel(document.querySelector('#group-tel'));
    checkEmail(document.querySelector('#group-email'));
    checkEmpty(document.querySelector('#group-people'));
    checkEmpty(dateInput);
    checkEmpty(timeInput);
    checkAgree(document.querySelector('#group-agree'), document.querySelector('#group-agree-label'));

    if (isValid) {
        openModal('단체·출강 문의가 접수되었습니다');
    }
});
