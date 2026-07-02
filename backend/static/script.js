let allStudents = []

let chart = null


async function loadStudents(){

const response =
await fetch(
"http://127.0.0.1:5000/students"
)

allStudents =
await response.json()

updateDashboard(
allStudents
)

}



function searchStudent(){

let value =

document
.getElementById(
"search"
)
.value
.toLowerCase()
.trim()


let field =

document
.getElementById(
"filterType"
)
.value


if(value===""){

updateDashboard(
allStudents
)

return

}


let filtered =

allStudents.filter(

student=>

String(
student[field]
)

.toLowerCase()

.includes(
value
)

)

updateDashboard(
filtered)

}



function getPerformance(score){

    score = Number(score);

    if(score >= 85){
        return {
            text: "Excellent",
            className: "excellent"
        };
    }

    if(score >= 70){
        return {
            text: "Good",
            className: "good"
        };
    }

    if(score >= 50){
        return {
            text: "Average",
            className: "average"
        };
    }

    return {
        text: "Needs Improvement",
        className: "needs"
    };
}



function getRecommendation(student){

let attendance =
Number(
student.Attendance
)

let hours =
Number(
student.Hours_Studied
)

let score =
Number(
student.Previous_Scores
)


if(attendance<70){

return "Improve Attendance"

}

else if(hours<4){

return "Increase Study Hours"

}

else if(score<60){

return "Join Tutoring"

}

else{

return "Excellent Progress"

}

}



function updateDashboard(data){

let body =
document.getElementById(
"tableBody"
)

body.innerHTML=""


let totalHours=0
let totalAttendance=0
let totalScore=0


let labels=[]
let hours=[]
let attendance=[]
let scores=[]


data.forEach(s=>{

let performance = getPerformance(s.Previous_Scores);

let recommendation =
getRecommendation(
s
)

body.innerHTML += `

<tr>

<td>${s.student_id}</td>

<td>${s.Hours_Studied}</td>

<td>${s.Attendance}</td>

<td>${s.Previous_Scores}</td>

<td>

<span class="badge ${performance.className}">
    ${performance.text}
</span>

</td>

<td>

${recommendation}

</td>

</tr>

`

totalHours +=
Number(
s.Hours_Studied
)

totalAttendance +=
Number(
s.Attendance
)

totalScore +=
Number(
s.Previous_Scores
)


labels.push(
s.student_id
)

hours.push(
s.Hours_Studied
)

attendance.push(
s.Attendance
)

scores.push(
s.Previous_Scores
)

})


document.getElementById(
"studentsCount"
).innerText =
data.length


document.getElementById(
"avgHours"
).innerText =
(
totalHours/
(data.length||1)
).toFixed(1)


document.getElementById(
"avgAttendance"
).innerText =
(
totalAttendance/
(data.length||1)
).toFixed(1)


document.getElementById(
"avgScore"
).innerText =
(
totalScore/
(data.length||1)
).toFixed(1)



if(chart){
    chart.destroy();
}

const ctx = document.getElementById("chart");

chart = new Chart(ctx,{

type:"bar",

data:{

labels:labels,

datasets:[

{

label:"Hours Studied",

data:hours,

backgroundColor:"#3498db"

},

{

label:"Attendance",

data:attendance,

backgroundColor:"#2ecc71"

},

{

label:"Previous Score",

data:scores,

backgroundColor:"#f39c12"

}

]

},

options:{

responsive:true,

maintainAspectRatio:false,

plugins:{

legend:{
position:"top"
}

},

scales:{

y:{

beginAtZero:true

}

}

}

});

}

window.onload =
loadStudents