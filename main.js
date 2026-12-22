// Mobile menu
const toggle = document.querySelector('.nav-toggle');
const nav = document.getElementById('nav');
toggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', open);
});
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  nav.classList.remove('open');
  toggle.setAttribute('aria-expanded', 'false');
}));

// Photo lightbox for the solar and machinery galleries
const box = document.querySelector('.lightbox');
const boxImg = box.querySelector('img');
const boxCap = box.querySelector('p');
document.querySelectorAll('.gallery figure, .machines figure').forEach(fig => {
  fig.addEventListener('click', () => {
    const img = fig.querySelector('img');
    boxImg.src = img.src;
    boxImg.alt = img.alt;
    boxCap.textContent = img.alt;
    box.hidden = false;
  });
});
const close = () => { box.hidden = true; boxImg.src = ''; };
box.addEventListener('click', e => { if (e.target !== boxImg) close(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });

document.getElementById('yr').textContent = new Date().getFullYear();
