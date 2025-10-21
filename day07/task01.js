let clickCount = 0;

const footer = document.querySelector('footer div')

footer.addEventListener('click', function() {
    clickCount++;
    footer.textContent = clickCount;
});