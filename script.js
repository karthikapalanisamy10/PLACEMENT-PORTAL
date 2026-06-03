const questions = [

{
question:"1. What is 25 + 35 ?",
options:["50","55","60","65"],
answer:"60"
},

{
question:"2. What is 12 × 8 ?",
options:["88","96","108","92"],
answer:"96"
},

{
question:"3. What is 20% of 500 ?",
options:["80","90","100","120"],
answer:"100"
},

{
question:"4. What is 144 ÷ 12 ?",
options:["10","11","12","13"],
answer:"12"
},

{
question:"5. Speed = 240 km / 4 hr ?",
options:["50","55","60","65"],
answer:"60"
},

{
question:"6. Simple Interest of ₹1000 at 10% for 2 years ?",
options:["100","150","200","250"],
answer:"200"
},

{
question:"7. Average of 10,20,30,40,50 ?",
options:["20","25","30","35"],
answer:"30"
},

{
question:"8. 18² = ?",
options:["324","328","300","312"],
answer:"324"
},

{
question:"9. 25% of 800 ?",
options:["150","175","200","250"],
answer:"200"
},

{
question:"10. Profit if CP = 500 and SP = 650 ?",
options:["100","150","200","250"],
answer:"150"
},

{
question:"11. HCF of 24 and 36 ?",
options:["6","8","12","18"],
answer:"12"
},

{
question:"12. LCM of 12 and 18 ?",
options:["24","30","36","48"],
answer:"36"
},

{
question:"13. 5³ = ?",
options:["25","75","125","150"],
answer:"125"
},

{
question:"14. Area of rectangle 12 × 8 ?",
options:["86","92","96","98"],
answer:"96"
},

{
question:"15. Perimeter of rectangle 12 and 8 ?",
options:["40","42","44","48"],
answer:"40"
},

{
question:"16. 15% of 200 ?",
options:["20","25","30","35"],
answer:"30"
},

{
question:"17. 1000 + 250 ?",
options:["1150","1200","1250","1300"],
answer:"1250"
},

{
question:"18. Square root of 144 ?",
options:["10","11","12","13"],
answer:"12"
},

{
question:"19. 9 × 11 ?",
options:["88","99","101","111"],
answer:"99"
},

{
question:"20. 500 - 225 ?",
options:["250","275","300","325"],
answer:"275"
}

];

const quizContainer = document.getElementById("quiz");

questions.forEach((q,index)=>{

let html = `
<div class="card shadow mb-3">
<div class="card-body">

<h5>${q.question}</h5>
`;

q.options.forEach(option=>{

html += `
<div class="form-check">

<input class="form-check-input"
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

quizContainer.innerHTML += html;

});

function submitTest()
{
let score = 0;

for(let i=0;i<questions.length;i++)
{
let selected =
document.querySelector(
`input[name="q${i}"]:checked`
);

if(!selected)
{
alert(
"Please answer Question " +
(i+1)
);
return;
}
}

let answerList =
"<h3 class='mt-4'>Correct Answers</h3><ol>";

questions.forEach((q,index)=>{

let selected =
document.querySelector(
`input[name="q${index}"]:checked`
);

if(selected.value === q.answer)
{
score++;
}

answerList +=
`<li>${q.question}
<b> Answer: ${q.answer}</b></li>`;
});

answerList += "</ol>";

document.getElementById("result").innerHTML =

`
<div class="alert alert-success">
<h2>Your Score : ${score}/20</h2>
</div>

${answerList}
`;

window.scrollTo({
top: document.body.scrollHeight,
behavior: "smooth"
});

}