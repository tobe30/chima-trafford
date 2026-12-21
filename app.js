const properties = [
  {
    title: 'Greater Taf City Duplex', location: 'New Airport Road, Port Harcourt, Rivers',
    price: '₦97,000,000', numeric: 97, type: 'Duplex', status: 'ARCHIVED',
    beds: '4 beds', baths: '5 baths', size: '465 sqm', image: 'assets/property-lekki.jpg',
    slug: 'greater-taf-city', details: 'Past advertisement for a four-bedroom semi-detached duplex with five bathrooms and two parking spaces. The source marks it unavailable. Image is illustrative.',
    source: 'https://nigeriapropertycentre.com/for-sale/houses/semi-detached-duplexes/rivers/port-harcourt/2133640-greater-taf-city'
  },
  {
    title: 'Boings Mega City Land', location: 'Igwrutta Ali, Port Harcourt, Rivers',
    price: '₦1,400,000–₦1,800,000 per plot', numeric: 1.4, type: 'Land', status: 'ARCHIVED',
    beds: 'Mixed use', baths: 'Land', size: '350–450 sqm', image: 'assets/nigeria-cleared-land.jpg',
    slug: 'boings-mega-city', details: 'Past advertisement for mixed-use land. The advertised sizes were 350 sqm and 450 sqm. The source marks it unavailable. Image is illustrative.',
    source: 'https://nigeriapropertycentre.com/for-sale/land/mixed-use-land/rivers/port-harcourt/1815469-boings-mega-city-thoughtfully-designed'
  },
  {
    title: 'Sunshine Estate Land', location: 'Ipo/Abara, Port Harcourt, Rivers',
    price: '₦1,000,000 per plot', numeric: 1, type: 'Land', status: 'ARCHIVED',
    beds: 'Mixed use', baths: 'Land', size: '465 sqm', image: 'assets/nigeria-rivers-clearing.jpg',
    slug: 'sunshine-estate', details: 'Past Landselar advertisement for mixed-use land at Sunshine Estate. The source marks this listing as unavailable. Images on this site are illustrative.',
    source: 'https://nigeriapropertycentre.com/for-sale/land/mixed-use-land/rivers/port-harcourt/2143798-land'
  },
  {
    title: 'Silver Park Estate Land', location: 'Eneka, Port Harcourt, Rivers',
    price: '₦3,800,000 per plot', numeric: 3.8, type: 'Land', status: 'ARCHIVED',
    beds: 'Residential', baths: 'Land', size: '465 sqm', image: 'assets/nigeria-unipharmland.jpg',
    slug: 'silver-park', details: 'Past Landselar advertisement for residential land at Silver Park Estate. The source marks this listing as unavailable. Images on this site are illustrative.',
    source: 'https://nigeriapropertycentre.com/for-sale/land/residential-land/rivers/port-harcourt/eneka/2134216-land'
  },
  {
    title: 'Four Bedroom Short Let', location: 'Eliozu, Port Harcourt, Rivers',
    price: '₦160,000 per day', numeric: 0.16, type: 'Duplex', status: 'ARCHIVED',
    beds: '4 beds', baths: '5 baths', size: 'Short let', image: 'assets/property-ikoyi.jpg',
    slug: 'eliozu-shortlet', details: 'Past Landselar advertisement for a four-bedroom flat off G. U. Ake Road. The source marks this listing as unavailable. Images on this site are illustrative.',
    source: 'https://nigeriapropertycentre.com/for-rent/short-let/houses/detached-duplexes/rivers/port-harcourt/eliozu/1710348-luxury-4-bedroom-flat-with-ample-space'
  },
  {
    title: 'Banga Farm Land', location: 'Okehi, Etche, Rivers',
    price: '₦350,000 per plot', numeric: 0.35, type: 'Land', status: 'ARCHIVED',
    beds: 'Agricultural', baths: 'Land', size: 'See source', image: 'assets/nigeria-ogoni-land.jpg',
    slug: 'banga-farm', details: 'Past Landselar advertisement for palm plantation land in Okehi, Etche. The source marks this listing as unavailable. Images on this site are illustrative.',
    source: 'https://nigeriapropertycentre.com/for-sale/land/commercial-land/rivers/etche/2143762-agriculture-palm-plantation'
  }
];

const galleryItems = [
  { title: 'Greater Taf City illustration', subtitle: 'Port Harcourt', image: 'assets/property-lekki.jpg', slug: 'greater-taf-city' },
  { title: 'Boings Mega City illustration', subtitle: 'Igwrutta Ali · Port Harcourt', image: 'assets/nigeria-cleared-land.jpg', slug: 'boings-mega-city' },
  { title: 'Sunshine Estate land illustration', subtitle: 'Ipo/Abara · Port Harcourt', image: 'assets/nigeria-rivers-clearing.jpg', slug: 'sunshine-estate' },
  { title: 'Silver Park land illustration', subtitle: 'Eneka · Port Harcourt', image: 'assets/nigeria-unipharmland.jpg', slug: 'silver-park' },
  { title: 'Short let illustration', subtitle: 'Eliozu · Port Harcourt', image: 'assets/property-ikoyi.jpg', slug: 'eliozu-shortlet' },
  { title: 'Farm land illustration', subtitle: 'Okehi · Etche', image: 'assets/nigeria-ogoni-land.jpg', slug: 'banga-farm' }
];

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
document.getElementById('videoGrid').innerHTML = galleryItems.map(item => `<div class="col-md-6 col-lg-4"><article class="video-card gallery-card" role="button" tabindex="0" data-slug="${item.slug}"><div class="video-thumb"><img src="${item.image}" alt="${item.title}" loading="lazy"></div><div class="video-info"><h3>${item.title}</h3><p>${item.subtitle}</p></div></article></div>`).join('');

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
  document.getElementById('modalWhatsapp').textContent = 'Call Landselar about this property';
  document.getElementById('modalWhatsapp').href = 'tel:+2348167833240';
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
