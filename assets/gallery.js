const search = document.querySelector('input');
const category = document.querySelector('select');
function filter() {
  let count = 0;
  for (const card of document.querySelectorAll('article')) {
    card.hidden = Boolean(category.value && category.value !== card.dataset.kind)
      || !card.textContent.toLowerCase().includes(search.value.trim().toLowerCase());
    if (!card.hidden) count++;
  }
  document.querySelector('#count').textContent = count ? count + ' of 20 projects' : 'No results. Clear the search or change category.';
}
search.oninput = category.onchange = filter;
filter();

const dialog = document.querySelector('dialog');
const frame = dialog.querySelector('iframe');
for (const card of document.querySelectorAll('article')) {
  const preview = document.createElement('button');
  preview.textContent = 'Preview';
  preview.onclick = () => {
    frame.src = card.querySelector('.go').href;
    dialog.showModal();
  };
  card.querySelector('footer').append(preview);
}
dialog.querySelector('button').onclick = () => dialog.close();
dialog.onclose = () => frame.removeAttribute('src');
