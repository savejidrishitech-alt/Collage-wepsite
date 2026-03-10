// Navbar color change on scroll

window.addEventListener("scroll",function(){

let nav=document.querySelector(".navbar");

if(window.scrollY>50){
nav.style.background="#000";
}
else{
nav.style.background="#020617";
}

});


// Form submit alert

document.querySelector("form").addEventListener("submit",function(e){

e.preventDefault();

alert("Application Submitted Successfully");

});