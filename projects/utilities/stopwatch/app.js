const lab = document.querySelector('#lab');
const say = message => { document.querySelector('#status').textContent = message; };

lab.innerHTML = '<output aria-live="off"></output><div class="row"><button>Start</button><button disabled>Lap</button><button>Reset</button></div><ol></ol>';
const [toggle,lap,reset] = lab.querySelectorAll('button');
let saved = 0, start = 0, timer = null;
const elapsed = () => saved + (timer === null ? 0 : performance.now() - start);
function format(ms) {
  const pad = n => String(Math.floor(n)).padStart(2,'0');
  return pad(ms/60000) + ':' + pad(ms/1000%60) + '.' + pad(ms/10%100);
}
const draw = () => lab.querySelector('output').textContent = format(elapsed());
toggle.onclick = () => {
  if (timer === null) {
    start = performance.now();
    timer = setInterval(draw, 25);
    toggle.textContent = 'Pause';
    lap.disabled = false;
  } else {
    saved = elapsed();
    clearInterval(timer);
    timer = null;
    toggle.textContent = 'Resume';
    lap.disabled = true;
    draw();
  }
};
lap.onclick = () => {
  const item = document.createElement('li');
  item.textContent = 'Lap ' + (lab.querySelectorAll('li').length+1) + ' · ' + format(elapsed());
  lab.lastChild.append(item);
};
reset.onclick = () => {
  if (timer !== null) toggle.click();
  saved = 0;
  toggle.textContent = 'Start';
  lab.lastChild.replaceChildren();
  draw();
};
draw();
