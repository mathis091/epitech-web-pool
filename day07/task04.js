const buttons = document.querySelectorAll('footer button');
const plusbutton = buttons[0];
const minusbutton = buttons[1];
const select = document.querySelector('select');
let fontSize = 16;


plusbutton.addEventListener('click', function() {
    fontSize += 1;
    document.body.style.fontSize = fontSize + 'px';
});

minusbutton.addEventListener('click', function() {
    fontSize -= 1;
    document.body.style.fontSize = fontSize + 'px';
});

select.addEventListener('change', function(event) {
    const color = event.target.value;
    document.body.style.backgroundColor = color;
});