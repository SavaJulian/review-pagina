'use strict';
const config = window.FEC_CONFIG;
const ratings = ['Pas satisfait(e)', 'Peu satisfait(e)', 'Moyennement satisfait(e)', 'Satisfait(e)', 'Très satisfait(e)'];
const params = new URLSearchParams(location.search);
const requested = params.get('agence');
const agencyKey = Object.hasOwn(config.locations, requested) ? requested : 'ors';
const place = config.locations[agencyKey].name;
const parsedNote = Number.parseInt(params.get('note'), 10);
const note = Number.isInteger(parsedNote) && parsedNote >= 1 && parsedNote <= 5 ? parsedNote : 0;
document.querySelector('#context').textContent = note ? `Agence : ${place} · Note : ${note}/5 — ${ratings[note - 1]}` : `Agence : ${place}`;
document.querySelector('#back').href = 'index.html?agence=' + encodeURIComponent(agencyKey);
const form = document.querySelector('#form');
const email = document.querySelector('#email');
const name = document.querySelector('#name');
const comment = document.querySelector('#comment');
form.addEventListener('submit', event => {
  event.preventDefault();
  if (!comment.value.trim()) { comment.setCustomValidity('Décrivez votre expérience pour que nous puissions comprendre votre demande.'); comment.reportValidity(); return; }
  comment.setCustomValidity('');
  const visitorName = name.value.trim();
  const visitorEmail = email.value.trim();
  const subject = `Retour client — France Eco Concept — ${place}`;
  const body = `Bonjour,\n\nAgence : ${place}\nNote : ${note ? note + '/5' : 'Non précisée'}\nNom : ${visitorName || 'Non précisé'}\nE-mail : ${visitorEmail}\n\n${comment.value.trim()}\n\nCordialement${visitorName ? ',\n' + visitorName : ','}`;
  const link = document.querySelector('#mailtoLink');
  link.href = `mailto:${config.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  link.click();
  document.querySelector('#mailStatus').textContent = 'Votre e-mail est prêt. Envoyez-le depuis votre application de messagerie. Si elle ne s’ouvre pas, écrivez à ' + config.email + '.';
});
comment.addEventListener('input', () => comment.setCustomValidity(''));
