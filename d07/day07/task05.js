const canvas = document.querySelector('canvas');
const ctx = canvas.getContext('2d');
const audio = document.querySelector("audio");

ctx.strokeStyle = 'white';
ctx.fillStyle = 'white';
ctx.lineWidth = 1;

ctx.beginPath();
ctx.moveTo(6,6);
ctx.lineTo(14, 10);
ctx.lineTo(6,14);
ctx.closePath();

ctx.stroke();
ctx.fill();

audio.src = 'https://universal-soundbank.com/sounds/13631.mp3';
const buttons = document.querySelectorAll('button');
const pause = buttons[0];
const stop = buttons[1];

canvas.addEventListener('click', function() {
    audio.play();
});

pause.addEventListener('click', function() {
    audio.pause();
});

stop.addEventListener('click', function() {
    audio.pause();
    audio.currentTime = 0;
});



