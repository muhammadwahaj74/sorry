
function start(){


let name =
document.getElementById("name").value;



if(name.trim()==""){


alert("Apna naam likho ❤️");

return;


}



localStorage.setItem(
"bestieName",
name
);



window.location.href="sorry.html";


}




// Floating Hearts


function createHeart(){


let heart =
document.createElement("div");


heart.className="heart";


heart.innerHTML="❤️";



heart.style.left =
Math.random()*100+"vw";



heart.style.animationDuration =
(Math.random()*3+3)+"s";



document.body.appendChild(heart);



setTimeout(()=>{


heart.remove();


},6000);



}



setInterval(createHeart,500);