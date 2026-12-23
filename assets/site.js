'use strict';
// Po wyczerpaniu miejsc ustaw false i prześlij zmieniony plik.
const STYCZEN_Z_ANALIZA = true;
const STYCZEN_BEZ_ANALIZY = true;

// Rezerwacja do końca stycznia włącznie, według czasu polskiego.
const KONIEC_OFERTY = Date.parse('2027-02-01T00:00:00+01:00');
function januaryOffers(now) {
  const valid = now < KONIEC_OFERTY;
  const medicalFirst = valid && STYCZEN_Z_ANALIZA;
  const medical = valid && STYCZEN_BEZ_ANALIZY;
  return { '': medicalFirst || medical, medicalFirst, medical,
    both: medicalFirst && medical, medicalOnly: medical && !medicalFirst };
}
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

const seasonal = document.querySelectorAll('[data-deal]');
const standard = document.querySelectorAll('[data-outside-deal]');

if (seasonal.length) {
  function showAvailability() {
    const active = januaryOffers(Date.now());
    for (const el of seasonal) el.hidden = !active[el.dataset.deal];
    for (const el of standard) el.hidden = active[el.dataset.outsideDeal];
  }
  window.addEventListener('pageshow', showAvailability);
  document.addEventListener('visibilitychange', showAvailability);
  function refreshDate() {
    showAvailability();
    const left = KONIEC_OFERTY - Date.now();
    if (left > 0) setTimeout(refreshDate, Math.min(2147483000, left + 50));
  }
  refreshDate();
}

const first = document.getElementById('pierwsze-spotkanie');
if (first) {
  document.querySelectorAll('a[href="#pierwsze-spotkanie"]').forEach(link => {
    link.addEventListener('click', () => { first.open = true; });
  });
  if (location.hash === '#pierwsze-spotkanie') first.open = true;
}
