const light_button = document.querySelector(".light-button");
const dark_button = document.querySelector(".dark-button");
const body = document.querySelector("body");
const title = document.querySelector("h1");

let current_mode = "light";
dark_button.style.display = "none";

light_button.addEventListener("click", () => {
    current_mode = "Dark";
    body.style.backgroundColor = "#000000";
    light_button.style.display = "none";
    dark_button.style.display = "block";
    dark_button.style.color = "#ffffff";
    title.style.color = "#ffffff";
});

dark_button.addEventListener("click", () => {
    current_mode = "Light";
    body.style.backgroundColor = "#ffffff";
    light_button.style.display = "block";
    dark_button.style.display = "none";
    light_button.style.color = "#000000";
    title.style.color = "#000000";
});