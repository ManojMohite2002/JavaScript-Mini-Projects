const lab = document.querySelector('#lab');
const say = message => { document.querySelector('#status').textContent = message; };
lab.innerHTML = '<div class="art"></div><button>New color</button>';
function paint() {
  const hex = '#' + Math.floor(Math.random()*16777216).toString(16).padStart(6,'0');
  lab.firstChild.style.background = hex;
  say(hex);
}
lab.lastChild.onclick = paint; paint();
