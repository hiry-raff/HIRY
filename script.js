// 1. Открытие и закрытие конверта (конверт остаётся сверху, открытка выезжает из него по центру)
function openEnvelope() {
  const env = document.getElementById('envelope');
  const wrapper = document.getElementById('envelopeWrapper');
  const card = document.getElementById('cardContainer');

  env.classList.add('open');
  wrapper.classList.add('opened');

  setTimeout(() => {
    card.classList.add('visible');
  }, 450);
}

function closeEnvelope() {
  const env = document.getElementById('envelope');
  const wrapper = document.getElementById('envelopeWrapper');
  const card = document.getElementById('cardContainer');

  card.classList.remove('visible');

  setTimeout(() => {
    env.classList.remove('open');
    wrapper.classList.remove('opened');
  }, 450);
}


// 2. Переключение вкладок внутри открытки
function switchTab(tabName, btn) {
  document.querySelectorAll('.tab-content').forEach(el => el.classList.remove('active'));
  document.querySelectorAll('.gift-btn').forEach(el => el.classList.remove('active'));

  document.getElementById('tab-' + tabName).classList.add('active');
  btn.classList.add('active');
}

// 3. Таймер до Нового года
function updateTimer() {
  const now = new Date();
  const nextYear = now.getFullYear() + 1;
  const newYearDate = new Date(`January 1, ${nextYear} 00:00:00`);
  const diff = newYearDate - now;

  const d = Math.floor(diff / (1000 * 60 * 60 * 24));
  const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const m = Math.floor((diff / 1000 / 60) % 60);
  const s = Math.floor((diff / 1000) % 60);

  document.getElementById('days').textContent = String(d).padStart(2, '0');
  document.getElementById('hours').textContent = String(h).padStart(2, '0');
  document.getElementById('minutes').textContent = String(m).padStart(2, '0');
  document.getElementById('seconds').textContent = String(s).padStart(2, '0');
}
setInterval(updateTimer, 1000);
updateTimer();

// 4. Мини-игра «Сугроб»
const prizes = [
  "[Конфета «Мишка косолапый»] - год будет сладким и удачным! (ﾉ◕ヮ◕)ﾉ*:･ﾟ✧",
  "[Спелый абхазский мандарин] - к ярким эмоциям и бодрости! (っ´ω`)っ",
  "[Плюшевый мишка из детства] - к теплоте и домашнему уюту! ʕ•ᴥ•ʔ",
  "[Бенгальский огонёк] - твоё главное желание скоро исполнится! (* ^ ω ^)",
  "[Пластинка со старыми песнями] - к душевным встречам с друзьями! (´• ω •`)",
  "[Гномик в красном колпаке] - к неожиданному приятному подарку! (づ｡◕‿‿◕｡)づ"
];

function pullFromSnow() {
  const resultEl = document.getElementById('prizeResult');
  const randomPrize = prizes[Math.floor(Math.random() * prizes.length)];
  resultEl.textContent = randomPrize;
}

// 6. Снегопад
const snowContainer = document.getElementById('snow-container');
const snowSymbols = ['*', '·', '❄', '✦'];

function createSnowflake() {
    const flake = document.createElement('div');
    flake.classList.add('snowflake');
    flake.textContent = snowSymbols[Math.floor(Math.random() * snowSymbols.length)];
    flake.style.left = Math.random() * 100 + 'vw';
    flake.style.fontSize = (Math.random() * 14 + 10) + 'px';
    flake.style.animationDuration = (Math.random() * 5 + 4) + 's';
    snowContainer.appendChild(flake);

    setTimeout(() => flake.remove(), 9000);
}

setInterval(createSnowflake, 50);
// 6. Интерактивные советские фонарики
const bulbs = document.querySelectorAll('.retro-bulb');

// Клик по отдельному фонарику — зажигает или гасит его
bulbs.forEach(bulb => {
  bulb.addEventListener('click', () => {
    bulb.classList.toggle('lit');
  });
});




// фонарики
function toggleAllBulbs() {
  const anyUnlit = Array.from(bulbs).some(b => !b.classList.contains('lit'));
  bulbs.forEach(bulb => {
    if (anyUnlit) {
      bulb.classList.add('lit');
    } else {
      bulb.classList.remove('lit');
    }
  });
}



function openEnvelope() {
  const env = document.getElementById('envelope');
  const wrapper = document.getElementById('envelopeWrapper');
  const card = document.getElementById('cardContainer');
  const kracnItems = document.querySelectorAll('.kracn, .kracn2');

  env.classList.add('open');
  wrapper.classList.add('opened');

  setTimeout(() => {
    card.classList.add('visible');
    kracnItems.forEach(el => el.classList.add('visible'));
  }, 450);
}

function closeEnvelope() {
  const env = document.getElementById('envelope');
  const wrapper = document.getElementById('envelopeWrapper');
  const card = document.getElementById('cardContainer');
  const kracnItems = document.querySelectorAll('.kracn, .kracn2');

  card.classList.remove('visible');
  kracnItems.forEach(el => el.classList.remove('visible'));

  setTimeout(() => {
    env.classList.remove('open');
    wrapper.classList.remove('opened');
  }, 450);
}
