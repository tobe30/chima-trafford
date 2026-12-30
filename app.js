const worksLayout = { title: 'Works Layout Luxury Duplex', location: 'Works Layout, Owerri, Imo State', type: 'Duplex', beds: '4 beds', baths: '8 units', size: 'C of O / POA', price: '₦290M per unit', numeric: 290, status: 'ILLUSTRATIVE PHOTO', details: 'Facebook post describes eight four-bedroom luxury duplex units in a planned estate. Advertised features include air conditioners, microwave, gas cooker, solar power, spacious living room and master bedroom, and BQ. Title stated as C of O and POA. Images are illustrative references and do not show the advertised property. Confirm details and availability directly.' };
const properties = [
  'Exterior reference', 'Living room reference', 'Kitchen reference',
  'Interior reference', 'Lounge reference', 'Bedroom reference'
].map((view, i) => ({ ...worksLayout, title: worksLayout.title + ' · ' + view, image: 'assets/atoi-apartment-' + (i + 1) + '.jpg', slug: 'works-layout-view-' + (i + 1) }));
const galleryItems = properties.map(p => ({ title: p.title, subtitle: 'Illustrative apartment image', image: p.image, slug: p.slug }));

const grid = document.getElementById('propertyGrid');
function card(p) {
  return `<div class="col-md-6 col-lg-4"><article class="property-card" role="button" tabindex="0" data-slug="${p.slug}" aria-label="View ${p.title}"><div class="property-image"><img src="${p.image}" alt="${p.type === 'Land' ? 'Architectural rendering' : p.title}" loading="lazy"><span class="status-badge${p.sample ? ' sample-badge' : ''}">${p.status}</span><button class="favorite" type="button" aria-label="Save ${p.title}" onclick="event.stopPropagation();this.classList.toggle('saved');this.textContent=this.classList.contains('saved')?'♥':'♡'">♡</button></div><div class="property-info"><h3>${p.title}</h3><p class="property-location">⌖ &nbsp;${p.location}</p><p class="property-price">${p.price}</p><div class="property-meta"><span>▱ ${p.beds}</span><span>♧ ${p.baths}</span><span>⌗ ${p.size}</span></div></div></article></div>`;
}

function render(list) {
  grid.innerHTML = list.map(card).join('');
  document.getElementById('listingCount').textContent = `${list.length} ${list.length === 1 ? 'listing' : 'listings'}`;
  document.getElementById('noResults').classList.toggle('d-none', list.length > 0);
}

render(properties);
if (!properties.length) {
  document.getElementById('noResults').textContent = 'No properties match your search.';
  document.getElementById('noResults').classList.remove('d-none');
}
document.getElementById('videoGrid').innerHTML = galleryItems.map(item => `<div class="col-md-6 col-lg-4"><article class="video-card gallery-card" role="button" tabindex="0" data-slug="${item.slug}"><div class="video-thumb"><img src="${item.image}" alt="${item.title}" loading="lazy"></div><div class="video-info"><h3>${item.title}</h3><p>${item.subtitle}</p></div></article></div>`).join('');

if (!galleryItems.length) document.getElementById('videoGrid').innerHTML = '<p class="video-note">Property photos will appear here when listings are added.</p>';

document.getElementById('propertySearch').addEventListener('submit', event => {
  event.preventDefault();
  const location = document.getElementById('locationInput').value.trim().toLowerCase();
  const price = document.getElementById('priceInput').value;
  const type = document.getElementById('typeInput').value;
  const filtered = properties.filter(p =>
    (!location || p.location.toLowerCase().includes(location) || p.title.toLowerCase().includes(location)) &&
    (!type || p.type === type) &&
    (!price || (price === 'under1000' && p.numeric < 1000) || (price === 'over1000' && p.numeric >= 1000))
  );
  render(filtered);
  document.getElementById('listings').scrollIntoView({ behavior: 'smooth' });
});

const nav = document.getElementById('navPopover');
const menu = document.querySelector('.menu-toggle');
menu.addEventListener('click', () => {
  const visible = nav.classList.toggle('show');
  menu.setAttribute('aria-expanded', visible);
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('show');
  menu.setAttribute('aria-expanded', 'false');
}));
document.addEventListener('click', event => {
  if (!nav.contains(event.target) && !menu.contains(event.target)) {
    nav.classList.remove('show');
    menu.setAttribute('aria-expanded', 'false');
  }
});

const modalElement = document.getElementById('propertyModal');
const modal = window.bootstrap ? new bootstrap.Modal(modalElement) : null;
function showProperty(slug, imageOverride) {
  const p = properties.find(item => item.slug === slug);
  if (!p || !modal) return;
  const modalImage = document.getElementById('modalImage');
  modalImage.src = imageOverride || p.image;
  modalImage.alt = p.title;
  document.getElementById('modalStatus').textContent = p.status;
  document.getElementById('modalTitle').textContent = p.title;
  document.getElementById('modalLocation').textContent = `⌖  ${p.location}`;
  document.getElementById('modalPrice').textContent = p.price;
  document.getElementById('modalDetails').textContent = p.details;
  document.getElementById('modalWhatsapp').textContent = 'Call Chima & Trafford Nigeria Limited';
  document.getElementById('modalWhatsapp').href = 'tel:+2348167511340';
  if (p.source) {
  let sourceLink = document.getElementById('listingSource');
  if (!sourceLink) {
    sourceLink = document.createElement('a');
    sourceLink.id = 'listingSource';
    sourceLink.className = 'map-link';
    sourceLink.target = '_blank';
    sourceLink.rel = 'noopener noreferrer';
    sourceLink.textContent = 'View original advertisement ↗';
    document.getElementById('modalDetails').after(sourceLink);
  }
  sourceLink.href = p.source;
  }
  modal.show();
}

grid.addEventListener('click', event => {
  const propertyCard = event.target.closest('.property-card');
  if (propertyCard && !event.target.closest('.favorite')) showProperty(propertyCard.dataset.slug);
});
grid.addEventListener('keydown', event => {
  const propertyCard = event.target.closest('.property-card');
  if (propertyCard && (event.key === 'Enter' || event.key === ' ')) {
    event.preventDefault();
    showProperty(propertyCard.dataset.slug);
  }
});
document.getElementById('videoGrid').addEventListener('click', event => {
  const galleryCard = event.target.closest('.gallery-card');
  if (galleryCard) showProperty(galleryCard.dataset.slug, galleryItems.find(item => item.image === galleryCard.querySelector('img').getAttribute('src'))?.image);
});
document.getElementById('videoGrid').addEventListener('keydown', event => {
  const galleryCard = event.target.closest('.gallery-card');
  if (galleryCard && (event.key === 'Enter' || event.key === ' ')) {
    event.preventDefault();
    showProperty(galleryCard.dataset.slug, galleryCard.querySelector('img').getAttribute('src'));
  }
});
