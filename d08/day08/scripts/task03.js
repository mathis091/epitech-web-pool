const button = document.querySelector('button');

button.addEventListener('click', async function(){
    const response = await fetch('https://jsonplaceholder.typicode.com/posts');
    const data = await response.json();
    const textData = JSON.stringify(data, null, 2);
    
    const blob = new Blob([textData], { type: 'application/json' });
    const url = URL.createObjectURL(blob);

    const a = document.createElement('a');
    a.href = url;
    a.download = 'api.txt';

    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
})