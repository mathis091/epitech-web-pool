const footer = document.querySelector('.exercice footer div');
let characters = '';

document.addEventListener('keydown', function(event) {
    if (event.key.length === 1) {
        characters += event.key;

        if (characters.length > 42) {
            characters = characters.slice(-42);
        }

        footer.textContent = characters;
    }
});