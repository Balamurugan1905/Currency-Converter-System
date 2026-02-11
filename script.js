const fromEl = document.getElementById('from');
const toEl = document.getElementById('to');
const amountEl = document.getElementById('amount');
const btn = document.getElementById('convertBtn');
const status = document.getElementById('status');
const resultDiv = document.getElementById('result');
const errorBox = document.getElementById('errorBox');

const API_URL = 'https://api.frankfurter.app/latest';

function showLoading(msg = 'Loading...') {
  status.textContent = msg;
  btn.disabled = true;
  errorBox.style.display = 'none';
  resultDiv.style.display = 'none';
}

function hideLoading() {
  status.textContent = '';
  btn.disabled = false;
}

function showError(msg) {
  errorBox.style.display = 'block';
  errorBox.textContent = msg;
}

function showResult(from, to, amount, converted, rate) {
  resultDiv.style.display = 'block';
  resultDiv.innerHTML = `
    <strong>${amount} ${from}</strong> =
    <strong>${converted.toFixed(4)} ${to}</strong>
    <div class="small">Rate used: 1 ${from} = ${rate.toFixed(6)} ${to}</div>
  `;
}

btn.addEventListener('click', async () => {
  const from = fromEl.value;
  const to = toEl.value;
  const amount = Number(amountEl.value);

  if (!from || !to || amount <= 0) {
    showError('Please enter a valid amount and currencies.');
    return;
  }

  showLoading('Converting...');

  try {
    const url = `${API_URL}?amount=${amount}&from=${from}&to=${to}`;
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error('API error');
    }

    const data = await response.json();
    hideLoading();

    const converted = data.rates[to];
    const rate = converted / amount;

    if (!converted) {
      showError('Currency not supported.');
      return;
    }

    showResult(from, to, amount, converted, rate);

  } catch (err) {
    hideLoading();
    showError('Network or API error.');
  }
});

amountEl.addEventListener('keydown', e => {
  if (e.key === 'Enter') btn.click();
});
