const navLinks=document.querySelectorAll(".nav-link");

navLinks.forEach(link=>{

link.addEventListener("click",function(){

navLinks.forEach(item=>{

item.classList.remove("active-nav");

});

this.classList.add("active-nav");

});

});

window.addEventListener("scroll",()=>{

const navbar=document.querySelector(".navbar");

if(window.scrollY>50){

navbar.classList.add("scrolled");

}

else{

navbar.classList.remove("scrolled");

}

});

const btn=document.getElementById("subscribeBtn");

btn.addEventListener("click",()=>{

const email=document.getElementById("email").value;

if(email===""){

alert("Please enter email");

}

else{

alert("Subscribed Successfully 🌸");

}

});

const observer=new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("show");

}

});

});


const hiddenElements=document.querySelectorAll(".scroll-hidden");


hiddenElements.forEach(el=>{

observer.observe(el);

});

const topBtn=document.getElementById("topBtn");

window.addEventListener("scroll",()=>{

if(window.scrollY>300){

topBtn.style.display="block";

}

else{

topBtn.style.display="none";

}

});


topBtn.addEventListener("click",()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

});