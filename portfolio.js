// =============================
// Typing Animation
// =============================

const roles = [
    "Java Full Stack Developer",
    "Frontend Developer",
    "Backend Developer",
    "React Developer"
];

let roleIndex = 0;
let charIndex = 0;
let deleting = false;

const typing = document.getElementById("typing");

function typeEffect(){

    if(!typing) return;

    const current = roles[roleIndex];

    if(!deleting){

        typing.textContent = current.substring(0,charIndex++);
    }
    else{

        typing.textContent = current.substring(0,charIndex--);
    }

    let speed = deleting ? 70 : 120;

    if(!deleting && charIndex === current.length+1){

        deleting = true;
        speed = 1500;
    }

    if(deleting && charIndex === 0){

        deleting = false;
        roleIndex++;

        if(roleIndex >= roles.length){

            roleIndex = 0;
        }
    }

    setTimeout(typeEffect,speed);
}

typeEffect();


// =============================
// Sticky Header
// =============================

const header = document.querySelector(".header");

window.addEventListener("scroll",()=>{

    if(window.scrollY>60){

        header.classList.add("sticky");

    }else{

        header.classList.remove("sticky");

    }

});


// =============================
// Mobile Menu
// =============================

const menuBtn = document.querySelector(".menu-btn");
const navbar = document.querySelector(".navbar");

if(menuBtn){

menuBtn.addEventListener("click",()=>{

    navbar.classList.toggle("show");

});

}


// =============================
// Active Navbar
// =============================

const sections=document.querySelectorAll("section");
const navLinks=document.querySelectorAll(".navbar a");

window.addEventListener("scroll",()=>{

let current="";

sections.forEach(section=>{

const sectionTop=section.offsetTop-150;

if(pageYOffset>=sectionTop){

current=section.getAttribute("id");

}

});

navLinks.forEach(link=>{

link.classList.remove("active");

if(link.getAttribute("href")=="#"+current){

link.classList.add("active");

}

});

});


// =============================
// Scroll Top Button
// =============================

const topBtn=document.getElementById("topBtn");

window.addEventListener("scroll",()=>{

if(window.scrollY>300){

topBtn.style.display="block";

}else{

topBtn.style.display="none";

}

});

topBtn.onclick=function(){

window.scrollTo({

top:0,

behavior:"smooth"

});

}


// =============================
// Scroll Animation
// =============================

const observer=new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("show");

}

});

},
{

threshold:0.15

});

document.querySelectorAll(

".project-card,.certificate-card,.service-card,.exp-card,.achievement-card,.timeline-box,.skill-card,.info-box"

).forEach(el=>{

observer.observe(el);

});


// =============================
// Achievement Counter
// =============================

const counters=document.querySelectorAll(".achievement-card h1");

counters.forEach(counter=>{

const update=()=>{

const target=counter.innerText.replace(/\D/g,'');

let count=+counter.getAttribute("data-count")||0;

const increment=Math.ceil(target/60);

if(count<target){

count+=increment;

counter.setAttribute("data-count",count);

counter.innerText=count+"+";

setTimeout(update,30);

}else{

counter.innerText=target+"+";

}

};

update();

});


// =============================
// Smooth Scroll
// =============================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (e) {

        const href = this.getAttribute("href");

        if (href === "#") return;

        e.preventDefault();

        const target = document.querySelector(href);

        if (target) {

            target.scrollIntoView({
                behavior: "smooth"
            });

        }

    });

});

emailjs.init("8bHwah3_cZwvcsPHF");

const form = document.getElementById("contact-form");

form.addEventListener("submit", function(e){

    e.preventDefault();

    emailjs.sendForm(

        "service_sfu59su",

        "template_gaww7zm",

        this

    ).then(function(){

        alert("Message Sent Successfully!");

        form.reset();

    }).catch(function(error){

        alert("Failed to Send Message");

        console.log(error);

    });

});