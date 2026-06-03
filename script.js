// Typing Animation

const typed = new Typed("#typing", {
    strings: [
        "Competitive Programmer",
        "Web Developer",
        "Problem Solver",
        "Future Software Engineer"
    ],
    typeSpeed: 70,
    backSpeed: 50,
    backDelay: 1500,
    loop: true
});


// Navbar Shadow on Scroll

window.addEventListener("scroll", () => {

    const navbar = document.querySelector(".navbar");

    if(window.scrollY > 50){
        navbar.style.boxShadow =
        "0 5px 20px rgba(0,0,0,0.3)";
    }
    else{
        navbar.style.boxShadow = "none";
    }

});


// Reveal Animation

const cards = document.querySelectorAll(
".about-card, .skill-card, .project-card, .profile-card"
);

const observer = new IntersectionObserver(

(entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.style.opacity="1";

entry.target.style.transform=
"translateY(0px)";

}

});

},

{
threshold:0.2
}

);

cards.forEach(card=>{

card.style.opacity="0";
card.style.transform=
"translateY(50px)";
card.style.transition=
"all 0.8s ease";

observer.observe(card);

});


// Smooth Scroll

document.querySelectorAll(
'.nav-links a'
).forEach(link => {

link.addEventListener('click', function(e){

e.preventDefault();

const target =
document.querySelector(
this.getAttribute('href')
);

target.scrollIntoView({
behavior:'smooth'
});

});

});


// Active Navigation Link

const sections =
document.querySelectorAll("section");

const navLinks =
document.querySelectorAll(
".nav-links a"
);

window.addEventListener("scroll", () => {

let current = "";

sections.forEach(section => {

const sectionTop =
section.offsetTop - 150;

if(window.scrollY >= sectionTop){

current = section.getAttribute("id");

}

});

navLinks.forEach(link => {

link.classList.remove("active");

if(
link.getAttribute("href")
=== "#" + current
){
link.classList.add("active");
}

});

});


// Scroll To Top Button

const scrollBtn =
document.createElement("button");

scrollBtn.innerHTML = "↑";

scrollBtn.classList.add(
"scroll-top-btn"
);

document.body.appendChild(
scrollBtn
);

window.addEventListener(
"scroll",
()=>{

if(window.scrollY > 500){

scrollBtn.style.display="block";

}
else{

scrollBtn.style.display="none";

}

}
);

scrollBtn.addEventListener(
"click",
()=>{

window.scrollTo({
top:0,
behavior:"smooth"
});

}
);


// Dynamic Year in Footer

const footer =
document.querySelector("footer p");

if(footer){

footer.innerHTML =
`© ${new Date().getFullYear()} Prabhat Dubey. All Rights Reserved.`;

}


// Hover Effect for Project Cards

const projects =
document.querySelectorAll(
".project-card"
);

projects.forEach(project=>{

project.addEventListener(
"mouseenter",
()=>{

project.style.transform =
"translateY(-10px) scale(1.03)";

}
);

project.addEventListener(
"mouseleave",
()=>{

project.style.transform =
"translateY(0px) scale(1)";

}
);

});


// Console Welcome Message

console.log(
"Welcome to Prabhat Dubey Portfolio 🚀"
);