let name = localStorage.getItem("bestieName");


if (name) {

    document.getElementById("username").innerHTML = name;

}



let text = 
`Dear ${name} ❤️

Mujhe pata hai tum mujhse naraz ho 🥺

Agar meri kisi baat se tumhara dil dukha hai,
to mujhe sach mein bohot afsos hai.

Tum meri bohot achi dost ho,
aur main hamari dosti khona nahi chahta.

Please mujhe maaf kar do ❤️

I am really sorry 🧸`;



let index = 0;


function typing() {


    if (index < text.length) {


        document.getElementById("message").innerHTML += text.charAt(index);


        index++;


        setTimeout(typing, 50);


    }


}


typing();




function nextPage() {


    window.location.href = "forgive.html";


}