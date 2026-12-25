const lab = document.querySelector('#lab');
const say = message => { document.querySelector('#status').textContent = message; };
lab.innerHTML = '<label>City<select><option>Pune</option><option>Delhi</option><option>Mumbai</option></select></label><button>Show sample</button>';
lab.lastChild.onclick = () => {
  const city = lab.querySelector('select').value;
  say(city + ' · ' + ({Pune:24,Delhi:28,Mumbai:30})[city] + ' °C · Sample');
};
