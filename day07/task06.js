const canvas = document.querySelector('footer div canvas');
const contain = document.querySelectorAll('footer div');
const container = contain[0];
const coordinatesDiv = document.querySelector('footer div:nth-of-type(2)');

canvas.style.margin = "0px";

let isDragging = false;
let offsetX, offsetY;

const ctx = canvas.getContext('2d');

canvas.width = 50;
canvas.height = 50;

ctx.fillRect(0, 0, canvas.width, canvas.height);

canvas.style.position = 'absolute';
canvas.style.left = '0px';
canvas.style.top = '0px';

container.style.position = 'relative';

canvas.addEventListener('mousedown', function (e) {
    isDragging = true;
    offsetX = e.clientX - (parseInt(canvas.style.left) || 0);
    offsetY = e.clientY - (parseInt(canvas.style.top) || 0);
    e.preventDefault();
});

canvas.addEventListener('mousemove', function (e) {
    if (!isDragging) return;

    let newX = e.clientX - offsetX;
    let newY = e.clientY - offsetY;
 
    const containerWidth = container.offsetWidth || 300;
    const containerHeight = container.offsetHeight || 300;

    if (newX < 0) newX = 0;
    if (newY < 0) newY = 0;
    if (newX + canvas.offsetWidth > containerWidth) newX = containerWidth - canvas.offsetWidth;
    if (newY + canvas.offsetHeight > containerHeight) newY = containerHeight - canvas.offsetHeight;

    canvas.style.left = newX + 'px';
    canvas.style.top = newY + 'px';

    updateCoordinates();
});

canvas.addEventListener('mouseup', function () {
    isDragging = false;
});

function updateCoordinates() {
    const x = parseInt(canvas.style.left) || 0;
    const y = parseInt(canvas.style.top) || 0;
    coordinatesDiv.textContent = `New coordinates => {x:${Math.round(x)}, y:${Math.round(y)}}`;
}

updateCoordinates();