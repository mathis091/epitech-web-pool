const paragraphs = document.querySelectorAll("p");

for (let p of paragraphs) {
    p.addEventListener("mouseover", function(){
        p.classList.add("blue");
    });

    p.addEventListener("mouseout", function(){
        p.classList.remove("blue");
    });

    p.addEventListener("click", function(){
        p.classList.toggle("highlighted");
    })
}