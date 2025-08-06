// Contador de dias desde 06/06/2025
function updateCounter() {
  const startDate = new Date(2025, 5, 6);
  const today = new Date();
  const diffTime = today - startDate;
  const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
  const contador = document.getElementById('contador');
  contador.textContent = `Já são ${diffDays} dias juntos!`;
}

updateCounter();
setInterval(updateCounter, 1000 * 60 * 60 * 24);

// Slideshow
let slideIndex = 0;
const slides = document.getElementsByClassName('slides');

function showSlide(index) {
  if (index >= slides.length) slideIndex = 0;
  if (index < 0) slideIndex = slides.length - 1;
  for(let i = 0; i < slides.length; i++) {
    slides[i].style.display = 'none';
  }
  slides[slideIndex].style.display = 'block';
}

function changeSlide(n) {
  slideIndex += n;
  showSlide(slideIndex);
}

showSlide(slideIndex);

setInterval(() => {
  slideIndex++;
  showSlide(slideIndex);
}, 5000);

// Modal comportamento
const modalOverlay = document.getElementById('modal-overlay');
const btnAbmael = document.getElementById('btn-abmael');
const btnErika = document.getElementById('btn-erika');
const errorMessage = document.getElementById('error-message');

btnAbmael.addEventListener('click', () => {
  modalOverlay.style.display = 'none';
  // Mostrar o conteúdo
  document.querySelector('.slideshow-container').style.display = 'block';
  document.querySelector('main').style.display = 'block';
  document.querySelector('footer').style.display = 'flex';
});

btnErika.addEventListener('click', () => {
  errorMessage.textContent = 'Resposta errada! Tente novamente.';
});
