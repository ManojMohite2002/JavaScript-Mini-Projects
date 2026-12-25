const lab = document.querySelector('#lab');
const say = message => { document.querySelector('#status').textContent = message; };
lab.innerHTML = '<label>Distance<input type="number" min="0" step="any" required value="1"></label><label>From<select><option>km</option><option>mi</option></select></label><button>Convert</button>';
lab.lastChild.onclick = () => {
  const n = lab.querySelector('input');
  if (!n.reportValidity()) return;
  const miles = lab.querySelector('select').value === 'mi';
  say((miles ? n.valueAsNumber*1.609344 : n.valueAsNumber/1.609344).toFixed(4) + (miles?' km':' mi'));
};
