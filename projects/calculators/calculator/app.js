const lab = document.querySelector('#lab');
const say = message => { document.querySelector('#status').textContent = message; };

lab.innerHTML = '<form><label>First<input type="number" required step="any"></label><label>Operation<select><option>+</option><option>−</option><option>×</option><option>÷</option></select></label><label>Second<input type="number" required step="any"></label><button>Calculate</button></form>';
lab.firstChild.onsubmit = e => {
  e.preventDefault();
  const [a,b] = [...lab.querySelectorAll('input')].map(el => el.valueAsNumber);
  const op = lab.querySelector('select').value;
  if (op === '÷' && b === 0) return say('Cannot divide by zero');
  const result = {'+':a+b,'−':a-b,'×':a*b,'÷':a/b}[op];
  say(Number.isFinite(result) ? Number(result.toPrecision(12)) : 'Out of range');
};
