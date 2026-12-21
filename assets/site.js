'use strict';
// Po wyczerpaniu miejsc ustaw false i prześlij zmieniony plik.
const STYCZEN_DOSTEPNY = true;

// Początek 1 stycznia 2027 w Polsce (CET).
const START_MEDYCZNEGO = Date.parse('2027-01-01T00:00:00+01:00');
const januaryOpen = now => STYCZEN_DOSTEPNY && now < START_MEDYCZNEGO;
document.documentElement.classList.add('js');

const menu = document.querySelector('.menu-switch');
const nav = document.getElementById('nawigacja');
if (menu && nav) {
  function displayMenu(open) {
    menu.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('open', open);
  }
  menu.addEventListener('click', () => displayMenu(!nav.classList.contains('open')));
  document.addEventListener('click', e => {
    if (!menu.contains(e.target)) displayMenu(false);
  });
  document.addEventListener('focusin', e => {
    if (!menu.contains(e.target) && !nav.contains(e.target)) displayMenu(false);
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && nav.classList.contains('open')) {
      displayMenu(false);
      menu.focus();
    }
  });
  window.matchMedia('(max-width: 930px)').addEventListener('change', () => displayMenu(false));
}

const modes = document.querySelector('.price-modes');
if (modes) {
  const changePrice = mode => {
    const first = mode === 'first';
    for (const btn of modes.querySelectorAll('button')) {
      btn.setAttribute('aria-pressed', String(mode === btn.dataset.mode));
    }
    for (const price of document.querySelectorAll('[data-fee]')) {
      price.textContent = (first ? price.dataset.total : price.dataset.fee) + ' zł';
    }
    for (const extra of document.querySelectorAll('.plus')) extra.hidden = !first;
    for (const per of document.querySelectorAll('.per')) per.hidden = first;
  };
  modes.querySelectorAll('button').forEach(btn =>
    btn.addEventListener('click', () => changePrice(btn.dataset.mode)));
  modes.hidden = false;
}

const january = document.querySelector('[data-january]');
if (january) {
  function showAvailability() {
    const now = Date.now();
    document.querySelectorAll('[data-before-launch]').forEach(label => label.hidden = now >= START_MEDYCZNEGO);
    january.hidden = !januaryOpen(now);
    document.querySelectorAll('[data-offer-link]').forEach(link => link.hidden = january.hidden);
    document.querySelectorAll('[data-regular-link]').forEach(link => link.hidden = !january.hidden);
  }
  window.addEventListener('pageshow', showAvailability);
  document.addEventListener('visibilitychange', showAvailability);
  function refreshDate() {
    showAvailability();
    const left = START_MEDYCZNEGO - Date.now();
    if (left > 0) setTimeout(refreshDate, Math.min(2147483000, left + 50));
  }
  refreshDate();
}

const filters = document.querySelectorAll('[data-filter]');
const cards = document.querySelectorAll('[data-category]');
for (const button of filters) button.addEventListener('click', () => {
  const tag = button.dataset.filter;
  let count = 0;
  filters.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
  cards.forEach(card => {
    card.hidden = tag !== '*' && card.dataset.category !== tag;
    if (!card.hidden) count++;
  });
  document.getElementById('result-count').textContent = 'Liczba wpisów: ' + count;
});
