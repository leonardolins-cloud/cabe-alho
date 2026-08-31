let btn = document.getElementById("btnMenu");
let menu = document.getElementById("Menu");
let menuClose = document.getElementById("MenuClose");

btn.addEventListener("click", ()=>{
    Menu.classList.add("isOpen");
})

MenuClose.addEventListener("click", ()=>{
    Menu.classList.remove("isOpen");
})
