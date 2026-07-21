function createHeart(){

let heart=document.createElement("div");

heart.className="heart";

heart.innerHTML="❤️";


heart.style.left=
Math.random()*100+"vw";


heart.style.animationDuration=
(Math.random()*3+3)+"s";


document.body.appendChild(heart);



setTimeout(()=>{

heart.remove();

},6000);

}


setInterval(createHeart,400);



// Simple confetti

for(let i=0;i<80;i++){

let confetti=document.createElement("div");

confetti.innerHTML="🎉";

confetti.style.position="absolute";

confetti.style.left=Math.random()*100+"vw";

confetti.style.top="-20px";

confetti.style.fontSize="20px";

confetti.style.animation=
`fall ${Math.random()*3+2}s linear infinite`;

document.body.appendChild(confetti);

}