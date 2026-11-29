// ---- Card Gallery: one thumbnail per character in data.js ----
const grid = document.getElementById('gallery-grid');

function tileHTML(c) {
  return `
    <a class="gallery-tile" href="character.html?id=${encodeURIComponent(c.id)}">
      <img src="${c.portrait}" alt="${c.fullName}">
      <div class="gallery-info">
        <h3>${c.name}</h3>
        <p class="gallery-species">${c.traits.Species}</p>
        <p class="gallery-magic"><strong>Magic:</strong> ${c.magic}</p>
      </div>
    </a>`;
}

grid.innerHTML = characters.map(tileHTML).join('');
