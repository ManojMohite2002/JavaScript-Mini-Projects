const lab = document.querySelector('#lab');
const say = message => { document.querySelector('#status').textContent = message; };
lab.innerHTML = '<p>Small steps build strong habits.</p><button>Start</button><input aria-label="Phrase" disabled>';
let start;
const field = lab.lastChild;
lab.querySelector('button').onclick = () => {
  start = performance.now(); field.disabled = false; field.value = ''; field.focus(); say('Go');
};
field.oninput = () => {
  if (field.value === lab.firstChild.textContent) {
    field.disabled = true;
    say(Math.round(field.value.length / 5 * 60000 / Math.max(1,performance.now()-start))+' WPM');
  }
};
