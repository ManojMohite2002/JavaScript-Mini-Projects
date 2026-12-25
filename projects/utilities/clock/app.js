const lab = document.querySelector('#lab');
const say = message => { document.querySelector('#status').textContent = message; };
lab.innerHTML = '<label>Zone<select><option>Local</option><option>UTC</option><option>Asia/Kolkata</option></select></label><button>Toggle 24-hour clock</button>';
let hour12 = false;
function update() {
  const zone = lab.querySelector('select').value;
  say(new Date().toLocaleTimeString('en-GB',{timeZone:zone==='Local'?undefined:zone,hour12}));
}
lab.lastChild.onclick = () => { hour12 = !hour12; update(); };
lab.querySelector('select').onchange = update;
document.querySelector('#status').setAttribute('aria-live','off');
update(); setInterval(update,1000);
