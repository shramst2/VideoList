const LS_KEY = 'video_bloggers_catalog_v1';

function loadSaved() {
  try {
    return JSON.parse(localStorage.getItem(LS_KEY)) || [];
  } catch (e) {
    return [];
  }
}

function saveCustom(list) {
  localStorage.setItem(LS_KEY, JSON.stringify(list));
}

let customBloggers = loadSaved();
let activeCategory = 'Все';
let currentSort = 'subs';
let query = '';

function allBloggers() {
  return BLOGGERS.concat(customBloggers);
}

function formatSubs(n) {
  if (!n) return '—';
  if (n >= 1000000) return (Math.round(n / 100000) / 10).toFixed(1).replace('.0', '') + ' млн';
  if (n >= 1000) return Math.round(n / 1000) + ' тыс.';
  return String(n);
}

function initials(name) {
  return name.split(/\s+/).map(w => w[0]).join('').toUpperCase().slice(0, 2);
}

function renderFilters() {
  const cats = ['Все', ...Array.from(new Set(allBloggers().map(b => b.niche)))];
  const box = document.getElementById('filters');
  box.innerHTML = '';
  cats.forEach(c => {
    const b = document.createElement('button');
    b.className = 'chip' + (c === activeCategory ? ' active' : '');
    b.textContent = c;
    b.onclick = () => { activeCategory = c; renderFilters(); render(); };
    box.appendChild(b);
  });
}

function render() {
  const q = query.trim().toLowerCase();
  let list = allBloggers().filter(b => {
    const okCat = activeCategory === 'Все' || b.niche === activeCategory;
    const okQ = !q || (b.name + ' ' + b.niche + ' ' + (b.desc || '') + ' ' + (b.tags || []).join(' ')).toLowerCase().includes(q);
    return okCat && okQ;
  });

  if (currentSort === 'subs') list.sort((a, b) => (b.subs || 0) - (a.subs || 0));
  else if (currentSort === 'name') list.sort((a, b) => a.name.localeCompare(b.name, 'ru'));
  else if (currentSort === 'new') list.reverse();

  document.getElementById('statTotal').textContent = allBloggers().length;

  const grid = document.getElementById('grid');
  grid.innerHTML = '';

  list.forEach(b => {
    const card = document.createElement('article');
    card.className = 'card';

    const links = [];
    if (b.site) links.push(`<a href="${b.site}" target="_blank" rel="noopener">Сайт</a>`);
    if (b.channel) links.push(`<a href="${b.channel}" target="_blank" rel="noopener">Канал</a>`);

    card.innerHTML = `
      <div class="card-head">
        <div class="avatar" style="background:${b.color || '#ff4d6d'}">${initials(b.name)}</div>
        <div>
          <h3>${b.name}</h3>
          <div class="niche">${b.niche || 'Блог'}</div>
        </div>
      </div>
      <p class="desc">${b.desc || ''}</p>
      <div class="tags">${(b.tags || []).map(t => `<span class="tag">#${t}</span>`).join('')}</div>
      <div class="card-foot">
        <span class="subs">${formatSubs(b.subs)} подписчиков</span>
        <div class="links">${links.join('')}</div>
      </div>
    `;
    grid.appendChild(card);
  });

  document.getElementById('empty').hidden = list.length > 0;
}

// События
const searchInput = document.getElementById('search');
searchInput.addEventListener('input', e => { query = e.target.value; render(); });

const sortSelect = document.getElementById('sort');
sortSelect.addEventListener('change', e => { currentSort = e.target.value; render(); });

const modal = document.getElementById('modal');
const form = document.getElementById('addForm');

function openModal() { modal.hidden = false; form.reset(); }
function closeModal() { modal.hidden = true; }

document.getElementById('openForm').onclick = openModal;
document.getElementById('closeForm').onclick = closeModal;
document.getElementById('cancelForm').onclick = closeModal;
modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });

form.addEventListener('submit', e => {
  e.preventDefault();
  const f = new FormData(form);
  const colors = ['#ff4d6d', '#457b9d', '#2a9d8f', '#7209b7', '#f4a261', '#6c757d'];
  const b = {
    name: (f.get('name') || '').toString().trim(),
    niche: (f.get('niche') || '').toString().trim() || 'Блог',
    desc: (f.get('desc') || '').toString().trim(),
    subs: Number(f.get('subs')) || 0,
    site: (f.get('site') || '').toString().trim(),
    channel: (f.get('channel') || '').toString().trim(),
    tags: (f.get('tags') || '').toString().split(',').map(t => t.trim()).filter(Boolean),
    color: colors[customBloggers.length % colors.length]
  };
  if (!b.name) return;
  customBloggers.push(b);
  saveCustom(customBloggers);
  closeModal();
  renderFilters();
  render();
});

renderFilters();
render();
