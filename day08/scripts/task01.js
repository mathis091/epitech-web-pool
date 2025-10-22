const whiteBox = document.querySelector('footer div')

const imageURL = 'https://cdn.partoo.co/avatar/prod/e824e41d-0f8d-4ba9-9080-5b4e62feaaff/c1add2ec-2310-4f2d-925a-e6f7f38b695f.png'

async function toBase64(url) {
    const response = await fetch(url);
    const blob = await response.blob();
    return new Promise((resolve) => {
        const reader = new FileReader();
        reader.onloadend = () => resolve(reader.result);
        reader.readAsDataURL(blob);
    });
};

async function storeAndDisplayImage() {
    if (!localStorage.getItem('task01_img')) {
        const base64 = await toBase64(imageURL);
        localStorage.setItem('task01_img', base64);
    }

    const storedImage = localStorage.getItem('task01_img');
    whiteBox.innerHTML = `<img src="${storedImage}" style="max-width: 100%;" />`;
};

storeAndDisplayImage();