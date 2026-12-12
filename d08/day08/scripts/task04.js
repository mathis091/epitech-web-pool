const dot = document.querySelector('.dot');
const url = 'https://data-api.coindesk.com/spot/v1/latest/tick?market=coinbase&instruments=BTC-EUR';

async function fetchBitcoinPrice(){
    const response = await fetch(url);
    const data = await response.json();
    return data.Data['BTC-EUR'].PRICE;
}

async function comparePrice(){
    const currentPrice = await fetchBitcoinPrice();
    const previousPrice = localStorage.getItem('btc_price');

    if (currentPrice) {
        if (previousPrice === null || currentPrice > previousPrice) {
        dot.style.backgroundColor = 'green';
        }
        else if (currentPrice < previousPrice) {
        dot.style.backgroundColor = 'red';
        }
        else {
        dot.style.backgroundColor = 'orange';
        }

        localStorage.setItem('btc_price', currentPrice);
    }
}

comparePrice();