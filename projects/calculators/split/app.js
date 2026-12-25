const lab = document.querySelector('#lab');
const say = message => { document.querySelector('#status').textContent = message; };
lab.innerHTML = '<label>Bill in INR<input required type="number" min="0.01" max="10000000" step=".01" value="100"></label><label>People<input required type="number" min="1" max="100" value="3"></label><button>Split</button>';
lab.lastChild.onclick = () => {
  const [bill,count] = lab.querySelectorAll('input');
  if (!bill.reportValidity() || !count.reportValidity()) return;
  const n = count.valueAsNumber, total = Math.round(bill.valueAsNumber*100);
  const low = Math.floor(total/n), extra = total%n;
  say((n-extra)+' × ₹'+(low/100).toFixed(2)+(extra?' and '+extra+' × ₹'+((low+1)/100).toFixed(2):''));
};
