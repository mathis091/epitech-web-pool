const footer = document.querySelector('footer div');

footer.addEventListener("click", function() {
    let name = "";
    while (name === '') {
        name = prompt("Enter your name:");
    } if (name === null) {
        return;
    }

    const confirmed = confirm(`Are you sure ${name} is your name ?`);

    if (confirmed) {
        alert(`Hello ${name}!`);
        footer.textContent = `Hello ${name}!`;
    }
}

)