import {
  artists,
  artworks,
  facebookPosts,
  mindanaoArtEditions,
  programs,
  stories
} from './data.js';

const categoryLabels = {
  announcement: 'Announcement',
  event: 'Event',
  program: 'Program',
  workshop: 'Workshop',
  stories: 'Story'
};

export function getApprovedFacebookPosts() {
  return facebookPosts.filter((post) => post.status === 'approved');
}

export function getPendingFacebookPosts() {
  return facebookPosts.filter((post) => post.status === 'pending');
}

export function approvePost(id, category) {
  const post = facebookPosts.find((item) => item.id === id);

  if (!post) {
    throw new Error(`Facebook post not found: ${id}`);
  }

  return {
    ...post,
    status: 'approved',
    category
  };
}

export function shouldShowAdmin(search = '', storedAdminValue = null) {
  const params = new URLSearchParams(search);
  return params.get('admin') === '1' || storedAdminValue === 'true';
}

function byArtist(id) {
  return artists.find((artist) => artist.id === id);
}

function textList(values) {
  return values.length ? values.join(', ') : 'To be announced';
}

function cardImage(image, alt) {
  return `<img src="${image}" alt="${alt}" loading="lazy">`;
}

function renderFilterButtons(container, values, activeValue = 'all') {
  container.innerHTML = values
    .map((value) => {
      const label = value === 'all' ? 'All' : value;
      const active = value === activeValue ? ' aria-pressed="true"' : ' aria-pressed="false"';
      return `<button class="filter-chip" type="button" data-value="${value}"${active}>${label}</button>`;
    })
    .join('');
}

function renderFacebookFeed(category = 'all') {
  const target = document.querySelector('#facebook-feed');
  if (!target) return;

  const posts = getApprovedFacebookPosts().filter((post) => category === 'all' || post.category === category);

  target.innerHTML = posts
    .map((post) => `
      <article class="content-card live-card">
        <div class="card-media">${cardImage(post.image, post.title)}</div>
        <div class="card-body">
          <span class="pill">${categoryLabels[post.category] || post.category}</span>
          <h3>${post.title}</h3>
          <p>${post.text}</p>
          <div class="card-meta">
            <time datetime="${post.publishedAt}">${post.publishedAt}</time>
            <a href="${post.facebookUrl}" target="_blank" rel="noreferrer">Original post</a>
          </div>
        </div>
      </article>
    `)
    .join('');
}

function renderEditions() {
  const target = document.querySelector('#edition-grid');
  if (!target) return;

  target.innerHTML = mindanaoArtEditions
    .map((edition) => `
      <article class="edition-card">
        <div class="edition-year">${edition.year}</div>
        <div>
          <p class="eyebrow">${edition.venue}</p>
          <h3>${edition.theme}</h3>
          <p>${edition.summary}</p>
          <dl>
            <div><dt>Dates</dt><dd>${edition.dates}</dd></div>
            <div><dt>Galleries</dt><dd>${textList(edition.galleries)}</dd></div>
            <div><dt>Partners</dt><dd>${textList(edition.partners)}</dd></div>
          </dl>
        </div>
      </article>
    `)
    .join('');
}

function renderArtists(region = 'all') {
  const target = document.querySelector('#artist-grid');
  if (!target) return;

  const visibleArtists = artists.filter((artist) => region === 'all' || artist.region.includes(region));

  target.innerHTML = visibleArtists
    .map((artist) => `
      <article class="artist-card">
        <div class="artist-photo">${cardImage(artist.image, artist.name)}</div>
        <div class="artist-body">
          <p class="eyebrow">${artist.region}</p>
          <h3>${artist.name}</h3>
          <p>${artist.bio}</p>
          <p class="mediums">${artist.mediums.join(' / ')}</p>
        </div>
      </article>
    `)
    .join('');
}

function renderStories() {
  const target = document.querySelector('#story-grid');
  if (!target) return;

  target.innerHTML = stories
    .map((story) => `
      <article class="content-card story-card">
        <div class="card-media">${cardImage(story.image, story.title)}</div>
        <div class="card-body">
          <span class="pill">${story.category}</span>
          <h3>${story.title}</h3>
          <p>${story.dek}</p>
        </div>
      </article>
    `)
    .join('');
}

function renderPrograms() {
  const target = document.querySelector('#program-grid');
  if (!target) return;

  target.innerHTML = programs
    .map((program) => `
      <article class="program-card">
        <div class="program-art">${cardImage(program.image, program.name)}</div>
        <div>
          <p class="eyebrow">${program.locations.join(' / ')}</p>
          <h3>${program.name}</h3>
          <p>${program.description}</p>
          <p class="mediums">${program.outputs.join(' / ')}</p>
        </div>
      </article>
    `)
    .join('');
}

function renderGallery(medium = 'all') {
  const target = document.querySelector('#artwork-grid');
  if (!target) return;

  const visibleArtworks = artworks.filter((artwork) => medium === 'all' || artwork.medium.includes(medium));

  target.innerHTML = visibleArtworks
    .map((artwork) => {
      const artist = byArtist(artwork.artistId);
      return `
        <button class="artwork-card" type="button" data-artwork-id="${artwork.id}">
          ${cardImage(artwork.image, artwork.title)}
          <span>
            <strong>${artwork.title}</strong>
            <small>${artist?.name || 'Lawig Diwa artist'} · ${artwork.medium}</small>
          </span>
        </button>
      `;
    })
    .join('');
}

function renderAdminQueue() {
  const target = document.querySelector('#admin-queue');
  if (!target) return;

  const pending = getPendingFacebookPosts();

  target.innerHTML = pending.length
    ? pending
        .map((post) => `
          <article class="admin-card">
            <div>
              <span class="pill">Pending sync</span>
              <h3>${post.title}</h3>
              <p>${post.text}</p>
              <a href="${post.facebookUrl}" target="_blank" rel="noreferrer">Review original</a>
            </div>
            <div class="admin-actions">
              <button type="button" data-admin-action="approve" data-post-id="${post.id}">Approve</button>
              <button type="button" data-admin-action="hide" data-post-id="${post.id}">Hide</button>
            </div>
          </article>
        `)
        .join('')
    : '<p class="empty-state">No pending synced posts.</p>';
}

function getStoredAdminValue() {
  try {
    return window.sessionStorage.getItem('lawig-diwa-admin');
  } catch {
    return null;
  }
}

function setupAdminAccess() {
  const adminSection = document.querySelector('#admin');
  const adminEnabled = shouldShowAdmin(window.location.search, getStoredAdminValue());

  if (!adminSection) return false;

  if (!adminEnabled) {
    adminSection.hidden = true;
    adminSection.setAttribute('aria-hidden', 'true');
    return false;
  }

  try {
    window.sessionStorage.setItem('lawig-diwa-admin', 'true');
  } catch {
    // Session storage is optional; the URL flag still unlocks this prototype.
  }

  adminSection.hidden = false;
  adminSection.setAttribute('aria-hidden', 'false');
  return true;
}

function openArtworkLightbox(artworkId) {
  const artwork = artworks.find((item) => item.id === artworkId);
  const lightbox = document.querySelector('#lightbox');
  if (!artwork || !lightbox) return;

  const artist = byArtist(artwork.artistId);
  lightbox.hidden = false;
  lightbox.innerHTML = `
    <div class="lightbox-panel" role="dialog" aria-modal="true" aria-label="${artwork.title}">
      <button class="lightbox-close" type="button" aria-label="Close artwork preview">×</button>
      ${cardImage(artwork.image, artwork.title)}
      <div>
        <p class="eyebrow">${artwork.source}</p>
        <h3>${artwork.title}</h3>
        <p>${artist?.name || 'Lawig Diwa artist'} · ${artwork.medium} · ${artwork.year}</p>
        <a class="button primary" href="#contact">Inquire through Lawig Diwa</a>
      </div>
    </div>
  `;
}

function closeArtworkLightbox() {
  const lightbox = document.querySelector('#lightbox');
  if (!lightbox) return;
  lightbox.hidden = true;
  lightbox.innerHTML = '';
}

function setupFilters() {
  const facebookFilters = document.querySelector('[data-filter-group="facebook"]');
  if (facebookFilters) {
    const categories = ['all', ...new Set(getApprovedFacebookPosts().map((post) => post.category))];
    renderFilterButtons(facebookFilters, categories);
    facebookFilters.addEventListener('click', (event) => {
      const button = event.target.closest('button[data-value]');
      if (!button) return;
      renderFilterButtons(facebookFilters, categories, button.dataset.value);
      renderFacebookFeed(button.dataset.value);
    });
  }

  const artistFilters = document.querySelector('[data-filter-group="artists"]');
  if (artistFilters) {
    const regions = ['all', 'Davao', 'Bukidnon', 'Mindanao'];
    renderFilterButtons(artistFilters, regions);
    artistFilters.addEventListener('click', (event) => {
      const button = event.target.closest('button[data-value]');
      if (!button) return;
      renderFilterButtons(artistFilters, regions, button.dataset.value);
      renderArtists(button.dataset.value);
    });
  }

  const galleryFilters = document.querySelector('[data-filter-group="gallery"]');
  if (galleryFilters) {
    const mediums = ['all', 'Painting', 'Public sculpture', 'Soil painting', 'Mixed media'];
    renderFilterButtons(galleryFilters, mediums);
    galleryFilters.addEventListener('click', (event) => {
      const button = event.target.closest('button[data-value]');
      if (!button) return;
      renderFilterButtons(galleryFilters, mediums, button.dataset.value);
      renderGallery(button.dataset.value);
    });
  }
}

function setupEvents() {
  document.addEventListener('click', (event) => {
    const artworkButton = event.target.closest('[data-artwork-id]');
    if (artworkButton) {
      openArtworkLightbox(artworkButton.dataset.artworkId);
    }

    const closeButton = event.target.closest('.lightbox-close');
    if (closeButton || event.target.id === 'lightbox') {
      closeArtworkLightbox();
    }

    const adminAction = event.target.closest('[data-admin-action]');
    if (adminAction) {
      const card = adminAction.closest('.admin-card');
      if (adminAction.dataset.adminAction === 'approve') {
        const approved = approvePost(adminAction.dataset.postId, 'workshop');
        card.innerHTML = `<p class="empty-state">Approved as ${categoryLabels[approved.category] || approved.category}. This demo keeps source data unchanged until a backend exists.</p>`;
      }
      if (adminAction.dataset.adminAction === 'hide') {
        card.innerHTML = '<p class="empty-state">Hidden from public site in this demo.</p>';
      }
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeArtworkLightbox();
    }
  });
}

function renderApp() {
  const adminEnabled = setupAdminAccess();
  setupFilters();
  renderFacebookFeed();
  renderEditions();
  renderArtists();
  renderStories();
  renderPrograms();
  renderGallery();
  if (adminEnabled) {
    renderAdminQueue();
  }
  setupEvents();
}

if (typeof document !== 'undefined') {
  renderApp();
}
