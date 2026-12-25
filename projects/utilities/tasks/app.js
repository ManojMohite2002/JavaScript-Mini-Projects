const lab = document.querySelector('#lab');
const say = message => { document.querySelector('#status').textContent = message; };

lab.innerHTML = '<form><label>Task<input required maxlength="100"></label><button>Add task</button></form><ul></ul>';
const key = 'mm.tasks.v1';
let tasks = [];
try {
  const data = JSON.parse(localStorage.getItem(key));
  if (Array.isArray(data)) tasks = data.filter(t => typeof t?.title === 'string');
} catch {}
function render() {
  const list = lab.lastChild;
  list.replaceChildren();
  tasks.forEach((task,i) => {
    const row = document.createElement('li');
    row.innerHTML = '<label><input type="checkbox"><span></span></label><button>Remove</button>';
    row.querySelector('span').textContent = task.title;
    const box = row.querySelector('input');
    box.checked = task.done;
    box.onchange = () => { task.done = box.checked; render(); list.children[i].querySelector('input').focus(); };
    row.lastChild.onclick = () => { tasks.splice(i,1); render(); };
    list.append(row);
  });
  say(tasks.filter(t => !t.done).length + ' remaining');
  try { localStorage.setItem(key, JSON.stringify(tasks)); } catch { say('Session only · storage unavailable'); }
}
lab.firstChild.onsubmit = e => {
  e.preventDefault();
  const input = lab.querySelector('input');
  if (!input.value.trim()) return say('Enter a task');
  tasks.push({title:input.value.trim(),done:false});
  input.value = '';
  render();
  input.focus();
};
render();
