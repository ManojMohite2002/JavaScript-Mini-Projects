const lab = document.querySelector('#lab');
const say = message => { document.querySelector('#status').textContent = message; };
lab.innerHTML = '<label>Minutes<input type="number" required min="1" max="9999" value="25"></label><button>Start</button><button>Reset</button>';
let end, timer, left;
function draw() {
  left = Math.max(0, Math.ceil((end - Date.now())/1000));
  say(left ? Math.floor(left/60) + ':' + String(left%60).padStart(2,'0') : 'Complete');
  if (!left) clearInterval(timer);
}
lab.querySelector('button').onclick = () => {
  if (!lab.querySelector('input').reportValidity()) return;
  clearInterval(timer);
  end = Date.now() + lab.querySelector('input').valueAsNumber * 60000;
  draw();
  timer = setInterval(draw,200);
};
lab.lastChild.onclick = () => { clearInterval(timer); say('Ready'); };
