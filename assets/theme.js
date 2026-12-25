const theme = document.querySelector('#theme');
function apply(light) {
  document.body.classList.toggle('light', light);
  theme.textContent = light ? 'Dark mode' : 'Light mode';
}
try { apply(localStorage.getItem('mm.gallery.theme') === 'light'); } catch {}
theme.onclick = () => {
  apply(!document.body.classList.contains('light'));
  try { localStorage.setItem('mm.gallery.theme', document.body.classList.contains('light') ? 'light' : 'dark'); } catch {}
};
