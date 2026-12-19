const comingSoonPopup = document.querySelector('#coming-soon-popup');
if (comingSoonPopup) {
  let popupTimer;
  const closePopup = () => {
    if (!comingSoonPopup.classList.contains('is-visible')) return;
    window.clearTimeout(popupTimer);
    comingSoonPopup.classList.add('is-leaving');
    document.body.classList.remove('popup-open');
    window.setTimeout(() => {
      comingSoonPopup.remove();
    }, 280);
  };

  document.body.classList.add('popup-open');
  requestAnimationFrame(() => comingSoonPopup.classList.add('is-visible'));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') closePopup();
  });
  popupTimer = window.setTimeout(closePopup, 2000);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) window.clearTimeout(popupTimer);
  }, { once: true });
}

const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav-links');
if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') !== 'true';
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    nav.classList.toggle('open', open);
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Open navigation');
  }));
}

let activeCategory = 'all';
const search = document.querySelector('#item-search');
const cards = [...document.querySelectorAll('.product-card')];
const emptyMessage = document.querySelector('#no-results');
function filterItems() {
  if (!search) return;
  const term = search.value.trim().toLowerCase();
  let shown = 0;
  cards.forEach(card => {
    const matchesCategory = activeCategory === 'all' || card.dataset.category === activeCategory;
    const matchesSearch = (card.dataset.name || '').toLowerCase().includes(term);
    card.hidden = !(matchesCategory && matchesSearch);
    if (!card.hidden) shown++;
  });
  if (emptyMessage) emptyMessage.hidden = shown !== 0;
}
search?.addEventListener('input', filterItems);
document.querySelectorAll('.filter-chip').forEach(button => button.addEventListener('click', () => {
  document.querySelector('.filter-chip.active')?.classList.remove('active');
  button.classList.add('active');
  activeCategory = button.dataset.filter || 'all';
  filterItems();
}));

const year = document.querySelector('#year');
if (year) year.textContent = new Date().getFullYear();
document.querySelector('#contact-form')?.addEventListener('submit', event => {
  event.preventDefault();
  const form = event.currentTarget;
  const data = new FormData(form);
  const subject = encodeURIComponent(`Website message from ${data.get('name')}`);
  const body = encodeURIComponent(`${data.get('message')}\n\nReply to: ${data.get('email')}`);
  document.querySelector('#form-status').textContent = 'Opening your email app with your message addressed to info@medzen.pk.';
  window.location.href = `mailto:info@medzen.pk?subject=${subject}&body=${body}`;
});
