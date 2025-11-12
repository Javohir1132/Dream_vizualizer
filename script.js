const addDreamBtn = document.getElementById('addDreamBtn');
const dreamInput = document.getElementById('dreamInput');
const dreamCards = document.getElementById('dreamCards');

let dreams = [];

// LocalStorage’dan orzularni olish
if (localStorage.getItem('dreams')) {
  dreams = JSON.parse(localStorage.getItem('dreams'));
  dreams.forEach(d => createDreamCard(d));
}

// Orzu qo‘shish tugmasi bosilganda
addDreamBtn.addEventListener('click', () => {
  const dreamText = dreamInput.value.trim();
  if (dreamText === '') return;

  dreams.push(dreamText);
  localStorage.setItem('dreams', JSON.stringify(dreams));

  createDreamCard(dreamText);
  dreamInput.value = '';
});

// Dream Card yaratish funksiyasi
function createDreamCard(text) {
  const card = document.createElement('div');
  card.classList.add('dream-card');
  card.textContent = text;

  // Neon gradient ranglar
  const colors = ['#0ff', '#00f0ff', '#0072ff', '#0f0', '#ff0', '#f0f', '#f00', '#ff00ff'];
  const randColor = colors[Math.floor(Math.random() * colors.length)];

  card.style.background = `linear-gradient(135deg, ${randColor}, #000)`;
  card.style.boxShadow = `0 0 5px ${randColor}, 0 0 15px ${randColor}`;
  card.style.color = '#fff';

  // Hover animatsiyasi
  card.addEventListener('mouseenter', () => {
    card.style.transform = 'scale(1.1) rotate(2deg)';
    card.style.boxShadow = `0 0 15px ${randColor}, 0 0 35px ${randColor}`;
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = 'scale(1) rotate(0deg)';
    card.style.boxShadow = `0 0 5px ${randColor}, 0 0 15px ${randColor}`;
  });

  dreamCards.appendChild(card);
}
