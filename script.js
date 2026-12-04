const gallery = document.getElementById('gallery');
const lightbox = document.getElementById('lightbox');
const lightboxImage = lightbox.querySelector('img');
const lightboxTitle = lightbox.querySelector('.lightbox-title');
const lightboxDescription = lightbox.querySelector('.lightbox-description');
const lightboxCount = lightbox.querySelector('.lightbox-count');
const variationList = lightbox.querySelector('.variation-list');
let currentFilter = 'All';
let activeSet = [];
let activeIndex = 0;

const byFile = new Map(PHOTOS.map(p => [p.file, p]));
const seriesGroups = new Map();
PHOTOS.forEach(p => {
  if (p.series) {
    if (!seriesGroups.has(p.series)) seriesGroups.set(p.series, []);
    seriesGroups.get(p.series).push(p);
  }
});

function cardItems() {
  const used = new Set();
  const items = [];
  PHOTOS.forEach(p => {
    if (p.series) {
      if (used.has(p.series)) return;
      used.add(p.series);
      const group = seriesGroups.get(p.series);
      items.push({type:'series', photos:group, photo:group[0], category:p.category});
    } else {
      items.push({type:'single', photos:[p], photo:p, category:p.category});
    }
  });
  return items.filter(item => currentFilter === 'All' || item.category === currentFilter);
}

function renderGallery() {
  gallery.innerHTML = '';
  cardItems().forEach(item => {
    const p = item.photo;
    const button = document.createElement('button');
    button.className = 'gallery-card';
    button.type = 'button';
    button.innerHTML = `<img loading="lazy" src="assets/thumbs/${encodeURIComponent(p.file)}" alt="${escapeHTML(p.title)}"><span class="card-overlay"><span><span class="card-title">${escapeHTML(item.type === 'series' ? 'Dusk — alternate edits' : p.title)}</span><span class="card-category">${escapeHTML(item.category)}${item.type === 'series' ? ' · ' + item.photos.length + ' EDITS' : ''}</span></span></span>${item.type === 'series' ? '<span class="series-pill">EDITING SERIES</span>' : ''}`;
    button.addEventListener('click', () => openLightbox(item.photos, 0));
    gallery.appendChild(button);
  });
}
function escapeHTML(s) { return String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
function openLightbox(photos, index) {
  activeSet = photos; activeIndex = index; updateLightbox();
  lightbox.classList.add('open'); lightbox.setAttribute('aria-hidden','false');
  document.body.style.overflow = 'hidden';
}
function updateLightbox() {
  const p = activeSet[activeIndex];

  lightboxImage.src = `assets/photos/${encodeURIComponent(p.file)}`;
  lightboxImage.alt = p.title;

  lightboxTitle.textContent = p.title;
  lightboxCount.textContent = `${activeIndex + 1} / ${activeSet.length}`;

  // Display the photograph's description
  lightboxDescription.textContent = p.description || '';
  lightboxDescription.style.display = p.description ? 'block' : 'none';

  variationList.innerHTML = '';

  if (activeSet.length > 1) activeSet.forEach((photo, i) => {
    const b = document.createElement('button');
    b.textContent = photo.title;
    b.className = i === activeIndex ? 'active' : '';
    b.addEventListener('click', () => {
      activeIndex = i;
      updateLightbox();
    });
    variationList.appendChild(b);
  });
}
function closeLightbox() {
  lightbox.classList.remove('open'); lightbox.setAttribute('aria-hidden','true');
  document.body.style.overflow = '';
}
document.querySelectorAll('.filter').forEach(b => b.addEventListener('click', () => {
  document.querySelector('.filter.active')?.classList.remove('active');
  b.classList.add('active'); currentFilter = b.dataset.filter; renderGallery();
}));
lightbox.querySelector('.lightbox-close').addEventListener('click', closeLightbox);
lightbox.querySelector('.lightbox-prev').addEventListener('click', () => { activeIndex = (activeIndex - 1 + activeSet.length) % activeSet.length; updateLightbox(); });
lightbox.querySelector('.lightbox-next').addEventListener('click', () => { activeIndex = (activeIndex + 1) % activeSet.length; updateLightbox(); });
lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });
document.addEventListener('keydown', e => {
  if (!lightbox.classList.contains('open')) return;
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowLeft') lightbox.querySelector('.lightbox-prev').click();
  if (e.key === 'ArrowRight') lightbox.querySelector('.lightbox-next').click();
});
const menuButton = document.querySelector('.menu-toggle');
menuButton.addEventListener('click', () => {
  const nav = document.querySelector('nav');
  const open = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
});
document.querySelectorAll('nav a').forEach(a => a.addEventListener('click', () => {
  document.querySelector('nav').classList.remove('open');
  menuButton.setAttribute('aria-expanded','false');
}));
document.getElementById('year').textContent = new Date().getFullYear();
renderGallery();
