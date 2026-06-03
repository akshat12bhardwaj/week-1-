const hidden_page = document.querySelector('.hidden-page');
const open_btn = document.querySelector('.open-btn');
const close_btn = document.querySelector('.close-btn');

open_btn.addEventListener("click", ()=>{

    hidden_page.style.display = "block";

});

close_btn.addEventListener("click",()=>{
    hidden_page.style.display="none";
});

const add_symbol = document.querySelectorAll('.rotator');

add_symbol.forEach((symbol)=>{
    symbol.addEventListener("click",()=>{
        symbol.classList.toggle("active");
        const hidden_sub_sections=document.querySelector(".hidden-sub-sections");
        hidden_sub_sections.classList.toggle("active");
    });
});

let Array = [
    "apparel",
    "consumer goods",
    "home goods",
    "food & beverage",
];

let current_index = 0;
// 1. This grabs a list of all elements with this class
const text_container = document.getElementsByClassName("text-cycle");

const text_cycler = () => {
    // 2. Add [0] here to target the first element in that list
    if (text_container.length > 0) {
        text_container[0].textContent = Array[current_index];
        current_index = (current_index + 1) % Array.length;
    }
};

// 3. Wait for the HTML to finish loading before running the script
window.addEventListener("DOMContentLoaded", () => {
    text_cycler();
    setInterval(text_cycler, 3000);
});
