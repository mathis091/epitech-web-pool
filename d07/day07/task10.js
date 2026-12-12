const input = document.getElementById('listItem');
const button = document.querySelector('button');

button.addEventListener('click', function(){
    const text = input.value.trim();
    if (text !== '') {
        const newDiv = document.createElement('div');
        newDiv.textContent = text;
        input.insertAdjacentElement("afterend", newDiv);
        input.value = '';
    }
})