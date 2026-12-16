const search = document.querySelector('#search');
const links = [...document.querySelectorAll('nav a')];
const chapters = [...document.querySelectorAll('main section')];
const contents = document.querySelector('details');
const narrow = matchMedia('(max-width:760px)');
const resize = () => { contents.open = !narrow.matches; };
resize();
narrow.addEventListener('change', resize);

document.querySelector('#versions').addEventListener('change', event => {
  location.href = event.target.value + '.html' + location.hash;
});
const corpus = chapters.map(section => section.textContent.toLowerCase().replace(/\s+/g,' '));
function filter() {
  const query = search.value.toLowerCase().trim().replace(/\s+/g,' ');
  const hits = new Set();
  chapters.forEach((section, index) => {
    section.hidden = !corpus[index].includes(query);
    if (!section.hidden) hits.add('#' + section.id);
  });
  links.forEach(link => { link.hidden = !hits.has(link.hash); });
  document.querySelectorAll('nav h2,.intro').forEach(el => { el.hidden = !!query; });
  document.querySelector('#count').textContent = query ? (hits.size ? hits.size + ' matching sections' : 'No matches. Try a shorter search.') : '';
  if (query) contents.open = true; else resize();
}
search.addEventListener('input', () => { filter(); window.scrollTo(0,0); });
function focusChapter() {
  const fragment = location.hash || '#first-steps';
  links.forEach(link => link.classList.toggle('active', link.hash === fragment));
}
window.addEventListener('hashchange', focusChapter);
focusChapter();
document.addEventListener('click', event => {
  const link = event.target.closest('a[href^="#"]');
  if (link) {
    search.value = '';
    filter();
    resize();
  }
});
for (const code of document.querySelectorAll('pre code')) {
  const button = document.createElement('button');
  button.textContent = 'Copy';
  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(code.textContent.trimEnd());
      button.textContent = 'Copied';
    } catch {
      const selection = getSelection();
      selection.selectAllChildren(code);
      button.textContent = 'Selected';
    }
    setTimeout(() => { button.textContent = 'Copy'; }, 1800);
  });
  code.before(button);
}
