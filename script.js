const nav = document.querySelector('nav');
const btn = nav.querySelector('button');
btn.addEventListener('click', () => {
  btn.setAttribute('aria-expanded', nav.classList.toggle('open'));
});
