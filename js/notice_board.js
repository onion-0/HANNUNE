// 날짜 가져오기
let date = new Date();
let currYear = date.getFullYear(), currMonth = date.getMonth()+1, currDay = date.getDate();

console.log(date)
console.log(currYear)
console.log(currMonth)
console.log(currDay)

// 제목, 사용자 이름 가져오기
let name_text = localStorage.getItem('user-name');
let title = localStorage.getItem('title-text');

// html에 띄우기
document.write("<tr class='body'>");
document.write("<td>" + "(순서)" +"</td>");
document.write("<td class='title'>" + title + "</td>"); 
document.write("<td>" + name_text + "</td>"); 
document.write("<td>" + currYear + '. ' + currMonth + '. ' + currDay + "</td>");
document.write("</tr>");


// if (username) {
//     console.log("Username from storage:", username);
//     // 필요한 다른 작업을 여기서 수행할 수 있습니다.
// } else {
//     console.log("No username found in storage.");
// }

// var i;
// for (i = 10; i > 0; i--) {
//     document.write("<tr class='body'>");
//     document.write("<td>" + "(순서)" +"</td>");
//     document.write("<td class='title'>" + "(제목)" + "</td>");  // 나중에 제목 가져오기
//     document.write("<td>" + '(사용자 이름)' + "</td>"); // 사용자 이름 가져오기
//     document.write("<td>" + currYear + '. ' + currMonth + '. ' + currDay + "</td>");
//     document.write("</tr>");
// }