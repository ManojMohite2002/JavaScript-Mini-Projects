const lab = document.querySelector('#lab');
const say = message => { document.querySelector('#status').textContent = message; };

lab.innerHTML = '<form><label>Temperature<input type="number" step="any" required></label><label>From<select><option>Celsius</option><option>Fahrenheit</option></select></label><button>Convert</button></form>';
lab.firstChild.onsubmit = e => {
  e.preventDefault();
  const n = lab.querySelector('input').valueAsNumber;
  const c = lab.querySelector('select').selectedIndex === 0;
  if (n < (c ? -273.15 : -459.67)) return say('Below absolute zero');
  const value = c ? n * 1.8 + 32 : (n - 32) / 1.8;
  say(Number.isFinite(value) ? Number(value.toFixed(2)) + (c ? ' °F' : ' °C') : 'Out of range');
};
