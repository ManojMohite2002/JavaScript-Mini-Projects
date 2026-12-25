const lab = document.querySelector('#lab');
const say = message => { document.querySelector('#status').textContent = message; };
lab.innerHTML = '<label>USD<input type="number" min="0" step="any" value="10" required></label><label>INR per USD<input type="number" min="0.0001" step="any" value="80" required></label><button>Convert</button>';
const [usd,rate] = lab.querySelectorAll('input');
lab.lastChild.onclick = () => {
  if (usd.reportValidity() && rate.reportValidity()) say('₹' + (usd.valueAsNumber * rate.valueAsNumber).toFixed(2));
};
