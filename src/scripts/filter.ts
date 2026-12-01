// Category filter on the projects page.
const grid = document.getElementById('grid');
const cards = grid ? [...grid.querySelectorAll<HTMLElement>('.card')] : [];
const catBtns = [...document.querySelectorAll<HTMLButtonElement>('[data-cat]')];

function apply(cat: string) {
  for (const c of cards) c.hidden = !(cat === 'all' || c.dataset.category === cat);
  catBtns.forEach((x) => x.setAttribute('aria-pressed', String(x.dataset.cat === cat)));
  const u = new URL(location.href);
  cat !== 'all' ? u.searchParams.set('cat', cat) : u.searchParams.delete('cat');
  history.replaceState(null, '', u);
}

catBtns.forEach((b) => b.addEventListener('click', () => apply(b.dataset.cat!)));

// Restore state from URL (?cat=...)
const pc = new URLSearchParams(location.search).get('cat');
if (pc && catBtns.some((b) => b.dataset.cat === pc)) apply(pc);
