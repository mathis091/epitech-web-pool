const canvas = document.querySelector('canvas');
const ctx = canvas.getContext('2d');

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

