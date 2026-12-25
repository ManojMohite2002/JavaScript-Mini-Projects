const lab = document.querySelector('#lab');
const say = message => { document.querySelector('#status').textContent = message; };

const choices = ['Rock','Paper','Scissors'];
let wins = 0, losses = 0, draws = 0;
lab.innerHTML = '<div class="row"></div><p></p><button>Reset score</button>';
function score() {
  lab.children[1].textContent = 'Wins ' + wins + ' · Losses ' + losses + ' · Draws ' + draws;
}
choices.forEach((name,i) => {
  const button = document.createElement('button');
  button.textContent = name;
  button.onclick = () => {
    const rival = Math.floor(Math.random()*3);
    const outcome = (i - rival + 3) % 3;
    if (outcome === 1) wins++; else if (outcome === 2) losses++; else draws++;
    say(name + ' vs ' + choices[rival] + ' · ' + ['Draw','You win','You lose'][outcome]);
    score();
  };
  lab.firstChild.append(button);
});
lab.lastChild.onclick = () => { wins = losses = draws = 0; score(); say(''); };
score();
