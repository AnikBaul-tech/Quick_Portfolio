const lenis = new Lenis({
  autoRaf: true,
});

const reveals = document.querySelectorAll(".reveal");

const side_reveals = document.querySelectorAll(".side-reveal");

window.addEventListener("scroll", () => {

reveals.forEach(el => {

const windowHeight = window.innerHeight;

const elementTop = el.getBoundingClientRect().top;

const visible = 120;

if(elementTop < windowHeight - visible){

el.classList.add("active");

}

});

side_reveals.forEach(el => {

const windowHeight = window.innerHeight;

const elementTop = el.getBoundingClientRect().top;

const visible = 120;

if(elementTop < windowHeight - visible){

el.classList.add("active");

}

});

});



/* magnetic hover button */

const btn = document.querySelector(".cta");

btn.addEventListener("mousemove", (e)=>{

const rect = btn.getBoundingClientRect();

const x = e.clientX - rect.left - rect.width/2;

const y = e.clientY - rect.top - rect.height/2;

btn.style.transform = `translate(${x*0.15}px, ${y*0.15}px)`;

});

btn.addEventListener("mouseleave", ()=>{

btn.style.transform = "translate(0,0)";

});


var tl = gsap.timeline();

tl.from(".logo",{
    opacity: 0,
    y: -30,
    duration: 1,
    delay: 0.5
});
tl.from('.nav li',{
    opacity: 0,
    y: 30,
    stagger: 1,
    x: -20,
    duration: 0.5
});

const about = document.getElementById("aboutText");
const text = about.getAttribute("data-text");

let index = 0;
const speed = 30;

const cursor = document.createElement("span");
cursor.classList.add("cursor");

function typeText() {

    if (index < text.length) {
        about.textContent += text.charAt(index);
        index++;
        setTimeout(typeText, speed);
    } else {
        about.appendChild(cursor);
    }
}

typeText();

lenis.on('scroll', ScrollTrigger.update);