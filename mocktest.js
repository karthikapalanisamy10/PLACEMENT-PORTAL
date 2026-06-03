const questions = [

{
question:"1. What is 15 + 20 ?",
options:["25","30","35","40"],
answer:"35"
},

{
question:"2. Capital of India?",
options:["Mumbai","Delhi","Chennai","Kolkata"],
answer:"Delhi"
},

{
question:"3. 18 × 5 = ?",
options:["80","85","90","95"],
answer:"90"
},

{
question:"4. Square root of 81?",
options:["7","8","9","10"],
answer:"9"
},

{
question:"5. 25% of 400?",
options:["50","75","100","125"],
answer:"100"
},

{
question:"6. Largest planet?",
options:["Earth","Mars","Jupiter","Venus"],
answer:"Jupiter"
},

{
question:"7. 144 ÷ 12 = ?",
options:["10","11","12","13"],
answer:"12"
},

{
question:"8. HCF of 12 and 18?",
options:["3","6","9","12"],
answer:"6"
},

{
question:"9. HTML stands for?",
options:[
"Hyper Text Markup Language",
"High Text Machine Language",
"Hyper Tool Markup Language",
"Home Tool Markup Language"
],
answer:"Hyper Text Markup Language"
},

{
question:"10. CSS is used for?",
options:[
"Programming",
"Database",
"Styling Web Pages",
"Networking"
],
answer:"Styling Web Pages"
}

];

const quiz = document.getElementById("quiz");

questions.forEach((q,index)=>{

let html = `
<div class="card shadow mb-3">
<div class="card-body">

<h5>${q.question}</h5>
`;

q.options.forEach(option=>{

html += `
<div class="form-check">

<input
class="form-check-input"
type="radio"
name="q${index}"
value="${option}">

<label class="form-check-label">
${option}
</label>

</div>
`;
});

html += `
</div>
</div>
`;

quiz.innerHTML += html;

});

let time = 300;

const timer = setInterval(()=>{

let minutes =
Math.floor(time / 60);

let seconds =
time % 60;

document.getElementById("timer")
.innerHTML =
`${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;

time--;

if(time < 0)
{
clearInterval(timer);
submitTest();
}

},1000);

function submitTest()
{
clearInterval(timer);

let score = 0;

for(let i=0;i<questions.length;i++)
{
let selected =
document.querySelector(
`input[name="q${i}"]:checked`
);

if(selected &&
selected.value === questions[i].answer)
{
score++;
}
}

let answers =
"<h3>Correct Answers</h3><ol>";

questions.forEach(q=>{

answers +=
`<li>${q.answer}</li>`;

});

answers += "</ol>";

document.getElementById("result")
.innerHTML =

`
<div class="alert alert-success">

<h2>
Your Score :
${score}/${questions.length}
</h2>

</div>

${answers}
`;

window.scrollTo({
top:document.body.scrollHeight,
behavior:"smooth"
});
}