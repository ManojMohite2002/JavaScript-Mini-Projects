const lab = document.querySelector('#lab');
const say = message => { document.querySelector('#status').textContent = message; };

const questions = [
  ['typeof []',['array','object','list'],1,'Arrays are objects. Use Array.isArray to detect one.'],
  ['2 + "3"',['5','NaN','"23"'],2,'A string operand makes + concatenate here.'],
  ['Boolean("false")',['true','false'],0,'Nonempty strings are truthy.'],
  ['[1,2,3].slice(1)',['[1]','[2,3]'],1,'slice starts at index 1.'],
  ['0 === false',['true','false'],1,'Strict equality does not convert types.']
];
let index = 0, score = 0;
function show() {
  say('');
  lab.innerHTML = '<small></small><h2></h2><div class="row"></div>';
  const [prompt, answers, correct, why] = questions[index];
  lab.firstChild.textContent = 'Question ' + (index+1) + ' / ' + questions.length;
  lab.children[1].textContent = prompt;
  answers.forEach((answer,i) => {
    const button = document.createElement('button');
    button.textContent = answer;
    button.onclick = () => {
      if (i === correct) score++;
      say((i === correct ? 'Correct. ' : 'Answer: ' + answers[correct] + '. ') + why);
      const next = document.createElement('button');
      next.textContent = ++index === questions.length ? 'Play again' : 'Next';
      if (index === questions.length) lab.firstChild.textContent = 'Score ' + score + ' / 5';
      next.onclick = () => { if (index === questions.length) index = score = 0; show(); };
      lab.lastChild.replaceChildren(next);
      next.focus();
    };
    lab.lastChild.append(button);
  });
}
show();
