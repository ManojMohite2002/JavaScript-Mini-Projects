const search = document.querySelector('input');
const category = document.querySelector('select');
function filter() {
  let count = 0;
  for (const card of document.querySelectorAll('article')) {
    card.hidden = Boolean(category.value && category.value !== card.dataset.kind)
      || !card.textContent.toLowerCase().includes(search.value.trim().toLowerCase());
    if (!card.hidden) count++;
  }
  document.querySelector('#count').textContent = count ? count + ' of 8 projects' : 'No results. Clear the search or change category.';
}
search.oninput = category.onchange = filter;
filter();
