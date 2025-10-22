const firstButton = document.querySelector("button");
const paragraphs = document.querySelectorAll("p");

firstButton.addEventListener("click", function(){
    for (let p of paragraphs) {
        p.style.display = "none";
    }
})