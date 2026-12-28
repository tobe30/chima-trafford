const properties = [
  { title: 'Lekki House', location: 'Lekki, Lagos', image: 'assets/property-lekki.jpg', slug: 'lekki-house' },
  { title: 'Ikoyi Apartment', location: 'Ikoyi, Lagos', image: 'assets/property-ikoyi.jpg', slug: 'ikoyi-apartment' },
  { title: 'Ajah Residence', location: 'Ajah, Lagos', image: 'assets/property-ajah.jpg', slug: 'ajah-residence' },
  { title: 'Ikeja Family Home', location: 'Ikeja, Lagos', image: 'assets/property-ikeja.jpg', slug: 'ikeja-home' },
  { title: 'Epe Home', location: 'Epe, Lagos', image: 'assets/property-epe.jpg', slug: 'epe-home' },
  { title: 'Sangotedo Residence', location: 'Sangotedo, Lagos', image: 'assets/property-sangotedo.jpg', slug: 'sangotedo-residence' }
].map(p => ({ ...p, type: p.slug === 'ikoyi-apartment' ? 'Apartment' : 'Detached House', status: 'EXAMPLE', beds: 'Enquire', baths: 'Shortlet enquiry', size: 'Illustrative', price: 'Price on enquiry', numeric: 0, details: 'Illustrative housing example for shortlet enquiries. Confirm location, amenities, rates and availability with DLords Property.' }));
const galleryItems = properties.map(p => ({ title: p.title, subtitle: p.location + ' · Illustrative photo', image: p.image, slug: p.slug }));

const grid = document.getElementById('propertyGrid');
function card(p) {
  return `<div class="col-md-6 col-lg-4"><article class="property-card" role="button" tabindex="0" data-slug="${p.slug}" aria-label="View ${p.title}"><div class="property-image"><img src="${p.image}" alt="${p.type === 'Land' ? 'Nigerian land photograph, illustrative only' : p.title}" loading="lazy"><span class="status-badge${p.sample ? ' sample-badge' : ''}">${p.status} · ILLUSTRATION</span><button class="favorite" type="button" aria-label="Save ${p.title}" onclick="event.stopPropagation();this.classList.toggle('saved');this.textContent=this.classList.contains('saved')?'♥':'♡'">♡</button></div><div class="property-info"><h3>${p.title}</h3><p class="property-location">⌖ &nbsp;${p.location}</p><p class="property-price">${p.price}</p><div class="property-meta"><span>▱ ${p.beds}</span><span>♧ ${p.baths}</span><span>⌗ ${p.size}</span></div></div></article></div>`;
}

function render(list) {
  grid.innerHTML = list.map(card).join('');
  document.getElementById('listingCount').textContent = `${list.length} ${list.length === 1 ? 'listing' : 'listings'}`;
  document.getElementById('noResults').classList.toggle('d-none', list.length > 0);
}

render(properties);
if (!properties.length) {
  document.getElementById('noResults').textContent = 'No properties are listed yet. Email DLords Property for current options.';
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
  document.getElementById('modalWhatsapp').textContent = 'Email DLords Property';
  document.getElementById('modalWhatsapp').href = 'mailto:dlordsproperty@gmail.com';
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
