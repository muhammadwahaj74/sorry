let noBtn = document.getElementById("noBtn");


function moveButton(){

    let x = Math.random()*200 - 100;
    let y = Math.random()*150 - 75;


    noBtn.style.transform =
    `translate(${x}px,${y}px)`;

}


noBtn.addEventListener("mouseover",moveButton);


// Mobile touch
noBtn.addEventListener("touchstart",moveButton);



function yesClick(){

    window.location.href="thankyou.html";

}