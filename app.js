// ---- Search + filters (index.html) ----
if (typeof characters === 'undefined') {
  console.error('data.js did not load: check the file name, its folder, and the <script> order in index.html.');
}
const drawer = document.getElementById('search-preview-drawer');
const searchInput = document.getElementById('character-search');
const filterPanel = document.getElementById('filter-panel');
const filterToggle = document.getElementById('filter-toggle');

// To add a filter group, add an entry here. "values" returns the list of values a character has.
const FILTER_GROUPS = [
  { key: 'species', label: 'Species', values: c => [c.traits.Species] },
  { key: 'origin',  label: 'Origin',  values: c => c.originTags },
  { key: 'magic',   label: 'Magic',   values: c => c.magic.split(',').map(m => m.trim()) }
];

// Lowercase and trim so "Fae", "fae" and " FAE " count as the same option
const normalize = s => s.trim().toLowerCase();

function buildFilterPanel() {
  if (!filterPanel) return; // page has no filter panel; search still works
  const groups = FILTER_GROUPS.map(g => {
    // Merge spellings that differ only by capitals or extra spaces; show the first spelling found
    const seen = new Map();
    characters.flatMap(g.values).forEach(v => {
      const key = normalize(v);
      if (!seen.has(key)) seen.set(key, v.trim());
    });
    const options = [...seen].sort((a, b) => a[1].localeCompare(b[1]));
    const radios = [{ value: '', text: 'Any' }, ...options.map(([key, text]) => ({ value: key, text }))]
      .map((o, i) => `
        <label><input type="radio" name="${g.key}" value="${o.value}" ${i === 0 ? 'checked' : ''}> ${o.text}</label>`)
      .join('');
    return `<fieldset class="filter-group"><legend>${g.label}</legend>${radios}</fieldset>`;
  }).join('');
  filterPanel.innerHTML = groups + '<button type="button" class="filter-clear-btn" id="filter-clear">Clear filters</button>';

  filterPanel.addEventListener('change', runSearch);
  document.getElementById('filter-clear').addEventListener('click', () => {
    resetFilters();
    runSearch();
  });
}

function activeFilters() {
  if (!filterPanel) return [];
  return FILTER_GROUPS
    .map(g => ({ group: g, value: (filterPanel.querySelector(`input[name="${g.key}"]:checked`) || {}).value || '' }))
    .filter(f => f.value);
}

function resetFilters() {
  if (!filterPanel) return;
  filterPanel.querySelectorAll('input[value=""]').forEach(r => r.checked = true);
}

function searchableText(c) {
  return [c.name, c.fullName, c.magic, ...c.keywords, ...c.originTags, ...Object.values(c.traits)]
    .join(' ').toLowerCase();
}

function miniCardHTML(c) {
  return `
    <a class="mini-preview-card" href="character.html?id=${encodeURIComponent(c.id)}">
      <img class="mini-portrait" src="${c.portrait}" alt="">
      <div class="mini-info">
        <h4>${c.fullName}</h4>
        <p>${c.traits.Species}</p>
      </div>
    </a>`;
}

function runSearch() {
  const words = searchInput.value.toLowerCase().split(/\s+/).filter(Boolean);
  const filters = activeFilters();

  // Nothing typed and no filter picked: keep the results hidden
  if (!words.length && !filters.length) { closeDrawer(); return; }

  const matches = characters.filter(c => {
    const text = searchableText(c);
    return words.every(w => text.includes(w)) &&
           filters.every(f => f.group.values(c).map(normalize).includes(f.value));
  });

  drawer.innerHTML = matches.length
    ? matches.map(miniCardHTML).join('')
    : '<p class="no-results">No characters match. Try fewer words or clear a filter.</p>';
  drawer.style.display = 'grid';
}

function handleSearchSubmit(event) {
  event.preventDefault();
  runSearch();
}

function closeDrawer() {
  drawer.style.display = 'none';
  drawer.innerHTML = '';
}

function setFilterPanel(open) {
  if (!filterPanel || !filterToggle) return;
  filterPanel.hidden = !open;
  filterToggle.setAttribute('aria-expanded', String(open));
}

if (filterToggle) filterToggle.addEventListener('click', () => setFilterPanel(filterPanel.hidden));

// Escape clears everything and closes the panel
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    searchInput.value = '';
    resetFilters();
    closeDrawer();
    setFilterPanel(false);
  }
});

buildFilterPanel();
