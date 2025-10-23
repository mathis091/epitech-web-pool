const fileInput = document.querySelector('input[type="file"]');
const submitButton = document.querySelector('#submit-btn');
const contentDisplay = document.querySelector('.content_display');

function checkFile(file) {
    return new Promise((resolve, reject) => {
        if (!file) {
            reject('Aucun fichier sélectionné');
            return;
        }
        
        const fileType = file.type;
        const fileName = file.name;

        if (fileType === 'text/plain') {
            resolve({type: fileType, file: file})
        } else {
            reject('fichier non pris en charge');
        }
    });
}

function displayFileContent(file) {
    const reader = new FileReader();
    reader.onload = function() {
        contentDisplay.innerHTML = `<pre>${reader.result}</pre>`;
    };
    reader.readAsText(file);
}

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