const priceDisplay = document.getElementById('current-price');
const priceAlert = document.getElementById('alert-price');
const statusMsg = document.getElementById('status-msg');
const coinSelect = document.getElementById('coin-select');

let alertPrice = null;
let selectedCoin = coinSelect.value;

setInterval(getPrice, 60000);

coinSelect.addEventListener('change', () => {
  selectedCoin = coinSelect.value;
  alertPrice = null;
  statusMsg.textContent = '';
  getPrice();
});

function getPrice() {
  const URL = `https://api.coingecko.com/api/v3/simple/price?ids=${selectedCoin}&vs_currencies=usd`;
  
  fetch(URL)
    .then(res => res.json())
    .then(data => {
      const price = data[selectedCoin].usd;
      priceDisplay.textContent = `$${price.toLocaleString()}`;

      if (alertPrice && price >= alertPrice) {
        alert(`🚨 ${selectedCoin.toUpperCase()} has reached $${price}!`);
        alertPrice = null;
        statusMsg.textContent = '';
      }
    })
    .catch((error) => {
      priceDisplay.textContent = 'Error fetching the price.';
      console.log(error);
    });
}

function setAlert() {
  alertPrice = parseFloat(priceAlert.value);
  if (isNaN(alertPrice)) {
    statusMsg.textContent = 'Please enter a valid number.';
    return;
  }
  statusMsg.textContent = `🔔 Alert set for $${alertPrice.toLocaleString()}`;
}

getPrice();
