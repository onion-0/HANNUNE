let date = new Date();
let currYear = date.getFullYear(), currMonth = date.getMonth();

const currentDate = document.querySelector('.current-date');
const daysTag = document.querySelector('.days');

const renderCalendar = () => {
    let lastDateofMonth = new Date(currYear, currMonth + 1, 0).getDate();  // 현재 달의 마지막 일
    let firstDayofMonth = new Date(currYear, currMonth, 1).getDay(); // 현재 달의 첫째 일
    let lastDayofMonth = new Date(currYear, currMonth, lastDateofMonth).getDay(); 
    let lastDateofLastMonth = new Date(currYear, currMonth, 0).getDate();  // 지난 달의 마지막 일
    
    // 년월 출력
    currentDate.innerHTML = `${currYear}년 ${currMonth+1}월`;

    // 날짜 출력
    let liTag = '';
    for (let i = firstDayofMonth; i > 0; i--) {  // 지난 달의 마지막 날짜 일부
        liTag += `<li class = "inactive"><div class="day"><p>${lastDateofLastMonth - i + 1}</p></div><div class="color"></div></li>`;
    }
    for (let i = 1; i <= lastDateofMonth; i++) {
        let isToday = i === date.getDate() && currMonth === new Date().getMonth() && currYear === new Date().getFullYear() ? 'active' : '';
        liTag += `<li class="${isToday}"><div class="day"><p>${i}</p></div><div class="color"></div></li>`;
    }
    for (let i = lastDayofMonth; i < 6; i++) {
        liTag += `<li class = "inactive"><div class="day"><p>${i - lastDayofMonth + 1}</p></div><div class="color"></div></li>`;
    }
    
    daysTag.innerHTML = liTag;

}
renderCalendar();

// 화살표 누르면 이동하기
const prevNextIcon = document.querySelectorAll('.prev, .none-prev');
prevNextIcon.forEach((icon) => {
    icon.addEventListener('click', () => {
        currMonth = icon.classList.contains('prev') ? currMonth - 1 : currMonth + 1;

        if (currMonth < 0 || currMonth > 11) {
            date = new Date(currYear, currMonth);
            currYear = date.getFullYear(); 
            currMonth = date.getMonth(); 
        } else {
            date = new Date();
        }
        renderCalendar();
    });
});