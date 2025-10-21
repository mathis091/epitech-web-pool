const canvas = document.querySelector('.exercice footer canvas');
const coordDisplay = document.querySelectorAll('.exercice footer div')[1];
const container = document.querySelectorAll('.exercice footer div')[0];

let isDragging = false;
let offsetX = 0;
let offsetY = 0;

container.style.position = 'relative';
canvas.style.position = 'absolute';
canvas.style.cursor = 'move';

function updateCoordinates() {
    const posX = parseInt(canvas.style.left) || 0;
    const posY = parseInt(canvas.style.top) || 0;
    coordDisplay.textContent = `New coordinates => {x:${posX}, y:${posY}}`;
}

canvas.addEventListener('mousedown', function(event) {
    isDragging = true;
    offsetX = event.offsetX;
    offsetY = event.offsetY;
});

document.addEventListener('mousemove', function(event) {
    if (isDragging) {
        const rect = container.getBoundingClientRect();
        
        let x = event.clientX - rect.left - offsetX;
        let y = event.clientY - rect.top - offsetY;
        
        x = Math.max(0, Math.min(rect.width - canvas.offsetWidth, x));
        y = Math.max(0, Math.min(rect.height - canvas.offsetHeight, y));
        
        canvas.style.left = x + 'px';
        canvas.style.top = y + 'px';
        
        updateCoordinates();
    }
});

document.addEventListener('mouseup', function() {
    isDragging = false;
});

canvas.style.left = '0px';
canvas.style.top = '0px';
updateCoordinates();