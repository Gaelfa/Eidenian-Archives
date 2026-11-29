// ---- Character sheet page (character.html) ----
const sheet = document.getElementById('sheet');
const id = new URLSearchParams(location.search).get('id');
const c = characters.find(ch => ch.id === id);

const backButton = `<a class="back-to-archive-btn" href="index.html">Back to the Archives</a>`;

// Same card design used for every character; only the data changes.
function cardHTML(c) {
  const traits = Object.entries(c.traits)
    .map(([k, v]) => `<li><strong>${k}:</strong> ${v}</li>`).join('');
  return `
    <article class="character-card">
      <header class="card-top-row">
        <figure class="character-portrait-frame">
          <img src="${c.portrait}" alt="${c.fullName}">
        </figure>
        <section class="identity-traits">
          <h2 class="character-name-heading character-traits">${c.name}</h2>
          <aside class="traits-summary">
            <h3 class="block-label">Traits</h3>
            <ul class="traits-list">${traits}</ul>
          </aside>
        </section>
      </header>
      <section class="magic-profile-banner">
        <strong class="magic-label">Magic:</strong>
        <span class="magic-value">${c.magic}</span>
      </section>
      ${c.spiritGuide ? `<footer class="card-bottom-row">
        <section class="creature-guide-box">
          <h3>Spirit Guide</h3>
          <h4 class="creature-name">${c.spiritGuide.name}</h4>
          ${c.spiritGuide.bio ? `<p class="creature-bio">${c.spiritGuide.bio}</p>` : ''}
        </section>
      </footer>` : ''}
    </article>`;
}

if (!c) {
  sheet.innerHTML = `<p class="sheet-missing">That character could not be found.</p>${backButton}`;
} else {
  document.title = `${c.fullName} | The Library of Eiden`;

  const details = Object.entries(c.details).filter(([k, v]) => v)
    .map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('');
  const outfits = c.outfits.map(o => `
    <figure class="outfit">
      <img src="${o.image}" alt="${c.name}: ${o.label}">
      <figcaption>${o.label}</figcaption>
    </figure>`).join('');

  sheet.innerHTML = `
    <h1 class="sheet-title">${c.fullName}</h1>
    <div class="sheet-top">
      ${cardHTML(c)}
      <section class="sheet-panel">
        <h3 class="block-label">Biography</h3>
        ${c.bio.map(p => `<p>${p}</p>`).join('')}
      </section>
    </div>
    <section class="sheet-panel">
      <h3 class="block-label">Details</h3>
      <dl class="detail-list">${details}</dl>
    </section>
    <section class="sheet-panel">
      <h3 class="block-label">Outfits</h3>
      <div class="outfit-grid">${outfits}</div>
    </section>
    ${backButton}`;
}
