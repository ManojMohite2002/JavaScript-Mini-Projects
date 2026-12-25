const lab = document.querySelector('#lab');
const say = message => { document.querySelector('#status').textContent = message; };
lab.innerHTML = '<label>Draft<textarea rows="6" maxlength="5000"></textarea></label><button>Save draft</button>';
const area = lab.querySelector('textarea');
try { area.value = localStorage.getItem('mm.note') || ''; } catch {}
lab.lastChild.onclick = () => {
  try { localStorage.setItem('mm.note',area.value); say('Saved on this browser'); }
  catch { say('Storage unavailable'); }
};
