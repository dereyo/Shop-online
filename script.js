// Script for navigation bar

const bar = document.getElementById('baar');
const nav = document.getElementById('navbar');
const closee = document.getElementById('close');

if (bar) {
    bar.addEventListener("click" , ()=>{
        nav.classList.add('active');
    })
}
if (closee) {
    closee.addEventListener("click" , ()=>{
        nav.classList.remove('active');
    })
}

