const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('#main-nav');
menuToggle?.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(open));
});
document.querySelectorAll('.main-nav a').forEach((link) => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuToggle?.setAttribute('aria-expanded', 'false');
}));

document.querySelector('#year').textContent = new Date().getFullYear();
const form = document.querySelector('#contact-form');
const note = document.querySelector('#form-note');
form?.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(form);
  const subject = encodeURIComponent(`Demande de contact — ${data.get('name')}`);
  const body = encodeURIComponent(`Nom : ${data.get('name')}\nE-mail : ${data.get('email')}\n\nMessage :\n${data.get('message')}`);
  window.location.href = `mailto:2eai.mauri@gmail.com?subject=${subject}&body=${body}`;
  if (note) note.textContent = 'Votre messagerie va s’ouvrir pour finaliser l’envoi.';
});
