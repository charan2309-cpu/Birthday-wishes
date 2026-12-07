const surpriseBtn = document.getElementById('surpriseBtn');
const surprise = document.getElementById('surprise');
const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightboxImage');

surpriseBtn.addEventListener('click', () => {
  surprise.classList.remove('hidden');
  surpriseBtn.textContent = 'SURPRISE OPENED ♥';
  surpriseBtn.disabled = true;
  surprise.scrollIntoView({ behavior: 'smooth', block: 'center' });
  for (let i = 0; i < 45; i++) createSpark();
});

function createSpark() {
  const item = document.createElement('span');
  item.className = 'spark';
  item.textContent = ['✦', '✧', '★', '·'][Math.floor(Math.random() * 4)];
  item.style.left = Math.random() * 100 + 'vw';
  item.style.top = '-20px';
  item.style.fontSize = (12 + Math.random() * 17) + 'px';
  item.style.animationDuration = (3 + Math.random() * 4) + 's';
  document.querySelector('.sparkle-layer').appendChild(item);
  setTimeout(() => item.remove(), 7500);
}
setInterval(createSpark, 850);

document.querySelectorAll('.photo-frame').forEach(frame => {
  frame.addEventListener('click', () => {
    lightboxImage.src = frame.dataset.photo;
    lightbox.classList.remove('hidden');
  });
});
function closePhoto() {
  lightbox.classList.add('hidden');
  lightboxImage.src = '';
}
document.getElementById('closeLightbox').addEventListener('click', closePhoto);
lightbox.addEventListener('click', event => {
  if (event.target === lightbox) closePhoto();
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') closePhoto();
});
