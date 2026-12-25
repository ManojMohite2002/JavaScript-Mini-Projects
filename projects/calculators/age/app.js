const lab = document.querySelector('#lab');
const say = message => { document.querySelector('#status').textContent = message; };

lab.innerHTML = '<form><label>Birth date<input type="date" required></label><label>As of<input type="date" required></label><button>Find age</button></form>';
const [birth,asOf] = lab.querySelectorAll('input');
const now = new Date();
asOf.value = new Date(now.getTime()-now.getTimezoneOffset()*60000).toISOString().slice(0,10);
lab.firstChild.onsubmit = e => {
  e.preventDefault();
  if (birth.valueAsNumber > asOf.valueAsNumber) return say('Birth date must come first');
  const [y,m,d] = birth.value.split('-').map(Number);
  const [year,month,day] = asOf.value.split('-').map(Number);
  const age = year - y - Number(month < m || (month === m && day < d));
  say(age + (age === 1 ? ' year' : ' years'));
};
