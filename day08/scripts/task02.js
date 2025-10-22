const whiteBox = document.querySelector('footer div');
const storedImage = localStorage.getItem('task01_img');

whiteBox.innerHTML = `<img src="${storedImage}" style="max-width: 100%;"/>`;

const img = document.querySelector('img');

let IntervalId;
let scale = 1;

whiteBox.addEventListener('mouseenter', () => {
    clearInterval(IntervalId);
    IntervalId = setInterval(() => {
        scale *= 0.95;
        img.style.transform = `scale(${scale})`;
    }, 1000);
});

whiteBox.addEventListener('mouseleave', () => {
    clearInterval(IntervalId);
    scale = 1;
    img.style.transform = `scale(1)`;
});

img.addEventListener('click', function(){
    localStorage.removeItem('task01_img');
});