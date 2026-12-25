const lab = document.querySelector('#lab');
const say = message => { document.querySelector('#status').textContent = message; };
lab.innerHTML = '<div class="board"></div><button>Shuffle</button>';
let timeout;
function deal() {
  clearTimeout(timeout);
  const cards = [...'ABCDABCD'];
  let first, locked = false, pairs = 0;
  lab.firstChild.replaceChildren(); say('Find four pairs');
  while (cards.length) {
    const [letter] = cards.splice(Math.floor(Math.random()*cards.length),1);
    const tile = document.createElement('button');
    tile.textContent = '?';
    tile.onclick = () => {
      if (locked || tile.disabled) return;
      tile.textContent = letter; tile.disabled = true;
      if (!first) { first = tile; return; }
      if (first.textContent === letter) {
        first = null; pairs++; say(pairs === 4 ? 'Complete' : pairs + ' pairs');
      } else {
        locked = true;
        timeout = setTimeout(() => {
          first.disabled = tile.disabled = false;
          first.textContent = tile.textContent = '?';
          first = null; locked = false;
        },700);
      }
    };
    lab.firstChild.append(tile);
  }
}
lab.lastChild.onclick = deal; deal();
