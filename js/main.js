// mobile menu
const menuBtn = document.querySelector('.menu-btn');
const navLinks = document.querySelector('.nav-links');
if (menuBtn) menuBtn.addEventListener('click', () => navLinks.classList.toggle('open'));

// gallery filter
const filters = document.querySelectorAll('.filter');
const works = document.querySelectorAll('.work');
filters.forEach(btn => btn.addEventListener('click', () => {
  filters.forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  const cat = btn.dataset.filter;
  works.forEach(w => w.classList.toggle('hide', cat !== 'all' && w.dataset.cat !== cat));
}));

// lightbox
const lightbox = document.querySelector('.lightbox');
if (lightbox) {
  works.forEach(w => w.addEventListener('click', () => {
    lightbox.querySelector('img').src = w.querySelector('img').src;
    lightbox.querySelector('p').textContent = w.querySelector('figcaption').textContent;
    lightbox.classList.add('open');
  }));
  lightbox.addEventListener('click', () => lightbox.classList.remove('open'));
}

// contact form (demo)
const form = document.querySelector('#contact-form');
if (form) form.addEventListener('submit', e => {
  e.preventDefault();
  document.querySelector('.form-msg').textContent = '메시지가 전달되었어요. 곧 답장드릴게요 🌿';
  form.reset();
});
