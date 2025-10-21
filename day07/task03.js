const footer = document.querySelector('.exercice footer div');

let characters = '';

document.addEventListener('keypress', function(event) {
    characters += event.key;

    if (characters.length > 42) {
        characters = characters.slice(-42);
    }

    footer.textContent = characters;
})