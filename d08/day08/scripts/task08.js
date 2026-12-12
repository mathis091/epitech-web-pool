const footer = document.querySelector('footer div');

const dateInput = document.createElement('input');
dateInput.type = 'date';

footer.appendChild(dateInput);

function displayFormattedDate(dateStr) {
    const date = new Date(dateStr);
    const options = { year: 'numeric', month: 'long', day: 'numeric', weekday: 'long'};
    const formatted = date.toLocaleDateString('en-GB', options);
    footer.innerHTML = '';
    footer.append(dateInput, ' ' + formatted);
}

dateInput.addEventListener('change', () => {
    displayFormattedDate(dateInput.value);
});