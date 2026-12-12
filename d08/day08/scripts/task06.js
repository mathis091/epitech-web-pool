const whiteBox = document.querySelector('footer div')

function loadImage(url) {
    return new Promise((resolve) => {
        const img = new Image();
        img.onload = () => resolve(img);
        img.src = url;
    });
}

async function combineImages(urls) {
    const images = [];

    for (const url of urls) {
        const img = await loadImage(url);
        images.push(img);
    }

    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext("2d");
    canvas.width = 800;
    canvas.height = 500;

    for (const img of images) {
        const maxX = canvas.width - img.width;
        const maxY = canvas.height - img.height;
        const x = Math.random() * maxX;
        const y = Math.random() * maxY;
        ctx.drawImage(img, x, y);
    }

    whiteBox.appendChild(canvas);
};

combineImages([
    'https://picsum.photos/id/237/200/300',
    'https://picsum.photos/id/238/200/300',
    'https://picsum.photos/id/239/200/300',
    'https://picsum.photos/id/240/200/300',
    'https://picsum.photos/id/241/200/300'
]);