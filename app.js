'use strict';
const config = window.FEC_CONFIG;
const agency = document.querySelector('#location');
const cta = document.querySelector('#cta');
const ctaNote = document.querySelector('#ctaNote');
let rating = 0;
const ratings = ['Pas satisfait(e)', 'Peu satisfait(e)', 'Moyennement satisfait(e)', 'Satisfait(e)', 'Très satisfait(e)'];
const path = 'M12 3l2.8 5.7 6.3.9-4.55 4.43 1.08 6.26L12 17.34l-5.63 2.95 1.08-6.26L2.9 9.6l6.3-.9L12 3z';
for (let i = 1; i <= 5; i++) {
  const label = document.createElement('label');
  label.className = 'star-option';
  // Safe: only the loop index and literal strings are interpolated, never user input.
  label.innerHTML = `<input type="radio" name="rating" value="${i}" aria-label="${i} ${i === 1 ? 'étoile' : 'étoiles'} : ${ratings[i - 1]}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${path}"/></svg>`;
  label.querySelector('input').addEventListener('change', () => {
    rating = i;
    document.querySelectorAll('.star-option').forEach((el, index) => el.classList.toggle('selected', index < i));
    document.querySelector('#ratingText').textContent = `${i}/5 — ${ratings[i - 1]}`;
    updateCta();
  });
  document.querySelector('#stars').append(label);
}
const requested = new URLSearchParams(location.search).get('agence');
agency.value = Object.hasOwn(config.locations, requested) ? requested : 'ors';
function getReviewUrl() {
  const value = config.locations[agency.value]?.reviewUrl;
  if (!value) return null;
  try {
    const url = new URL(value);
    const host = url.hostname;
    return url.protocol === 'https:' && (/^(?:[a-z0-9-]+\.)*google\.com$/.test(host) || host === 'g.page' || host === 'maps.app.goo.gl') ? url.href : null;
  } catch { return null; }
}
function updateCta() {
  if (!rating) {
    cta.hidden = true;
    ctaNote.hidden = false;
    ctaNote.textContent = 'Sélectionnez vos étoiles pour continuer.';
    return;
  }
  // Identical button for every score: only the destination depends on the rating.
  const url = rating < 4
    ? 'commentaire-prive.html?agence=' + encodeURIComponent(agency.value) + '&note=' + rating
    : getReviewUrl();
  cta.hidden = !url;
  ctaNote.hidden = Boolean(url);
  ctaNote.textContent = url ? '' : 'Le lien est momentanément indisponible. Contactez notre équipe par e-mail.';
  if (url) cta.setAttribute('href', url);
}
function updateAgency() {
  if (!Object.hasOwn(config.locations, agency.value)) agency.value = 'ors';
  updateCta();
}
agency.addEventListener('change', updateAgency);
updateAgency();
