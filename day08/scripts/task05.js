fileInput = document.querySelector('input[type="file"]');
submitButton = document.querySelector('#submit-btn');
contentDisplay = document.querySelector('.content_display');

function checkFile(file) {
    return new Promise((resolve, reject) => {
        const fileType = file.type;
        const fileName = file.name;

        if (fileType === 'text/plain') {
            resolve({type: fileType, file: file})
        } else {
            reject('fichier non pris en charge');
        }
    });
};

function displayFileContent(file) {
    const reader = new FileReader();
    reader.onload = function() {
        contentDisplay.innerHTML = `<pre>${reader.result}</pre>`;
    };
    reader.readAsText(file);
};

submitButton.addEventListener('click', async function(event) {
    event.preventDefault();
    const file = fileInput.files[0];

    checkFile(file)
    .then((fileData) => {
      displayFileContent(fileData.file);
    })
    .catch((error) => {
      contentDisplay.innerHTML = error;
    });
});