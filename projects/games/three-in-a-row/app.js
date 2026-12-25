const lab = document.querySelector('#lab');
const say = message => { document.querySelector('#status').textContent = message; };

const lines = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
function start() {
  lab.innerHTML = '<div class="board"></div><button>Restart</button>';
  lab.querySelector('button').onclick = start;
  let player = 'X';
  say('X to play');
  const cells = Array.from({length:9}, (_, i) => {
    const cell = document.createElement('button');
    cell.setAttribute('aria-label','Square ' + (i+1));
    lab.firstChild.append(cell);
    cell.onclick = () => {
      cell.textContent = player;
      cell.setAttribute('aria-label','Square ' + (i+1) + ' ' + player);
      cell.disabled = true;
      const win = lines.find(line => line.every(j => cells[j].textContent === player));
      if (win) {
        win.forEach(j => cells[j].classList.add('win'));
        cells.forEach(c => c.disabled = true);
        return say(player + ' wins');
      }
      if (cells.every(c => c.disabled)) return say('Draw');
      player = player === 'X' ? 'O' : 'X';
      say(player + ' to play');
    };
    return cell;
  });
}
start();
