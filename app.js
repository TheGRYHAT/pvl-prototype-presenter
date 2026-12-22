const screens = [
  {
    title: 'PVL Signs — Mobile',
    short: 'Mobile',
    meta: 'Mobile · 390 × 844',
    image: 'screens/node_1216416270957571380.png',
    alt: 'PVL Signs mobile website prototype'
  },
  {
    title: 'Service Buyers Guide — Channel Letters',
    short: 'Channel Letters',
    meta: 'Desktop · 1440 × 900',
    image: 'screens/node_16289509635046337079.png',
    alt: 'Channel letters service buyers guide prototype'
  },
  {
    title: 'PVL Signs — Home & Quote Builder',
    short: 'Home & Quote',
    meta: 'Desktop · 1440 × 900',
    image: 'screens/node_5767272938747077165.png',
    alt: 'PVL Signs home page and quote builder prototype'
  },
  {
    title: 'OC City Page — Tustin, CA',
    short: 'Tustin, CA',
    meta: 'Desktop · 1440 × 900',
    image: 'screens/node_4836777827321324182.png',
    alt: 'Tustin, California city page prototype'
  }
];

let current = 0;

const elements = {
  list: document.querySelector('#screenList'),
  image: document.querySelector('#screenImage'),
  title: document.querySelector('#screenTitle'),
  number: document.querySelector('#screenNumber'),
  meta: document.querySelector('#screenMeta'),
  canvas: document.querySelector('#canvas'),
  progress: document.querySelector('#progress')
};

function renderList() {
  elements.list.innerHTML = '';
  screens.forEach((screen, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = `screen-button${index === current ? ' active' : ''}`;
    button.setAttribute('aria-current', index === current ? 'true' : 'false');
    button.innerHTML = `<img src="${screen.image}" alt=""><span><strong>${screen.short}</strong><small>${index + 1} / ${screens.length}</small></span>`;
    button.addEventListener('click', () => show(index));
    elements.list.appendChild(button);
  });
}

function renderProgress() {
  elements.progress.innerHTML = screens.map((_, index) =>
    `<i class="${index === current ? 'active' : ''}"></i>`
  ).join('');
}

function show(index) {
  current = (index + screens.length) % screens.length;
  const screen = screens[current];
  elements.image.src = screen.image;
  elements.image.alt = screen.alt;
  elements.title.textContent = screen.title;
  elements.number.textContent = `Screen ${current + 1} of ${screens.length}`;
  elements.meta.textContent = screen.meta;
  renderList();
  renderProgress();
  elements.list.querySelector('.active')?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
}

document.querySelector('#previousButton').addEventListener('click', () => show(current - 1));
document.querySelector('#nextButton').addEventListener('click', () => show(current + 1));

document.querySelector('#fitButton').addEventListener('click', (event) => {
  elements.canvas.classList.remove('actual');
  event.currentTarget.classList.add('active');
  document.querySelector('#actualButton').classList.remove('active');
});

document.querySelector('#actualButton').addEventListener('click', (event) => {
  elements.canvas.classList.add('actual');
  event.currentTarget.classList.add('active');
  document.querySelector('#fitButton').classList.remove('active');
});

document.querySelector('#fullscreenButton').addEventListener('click', async (event) => {
  if (!document.fullscreenElement) {
    await document.documentElement.requestFullscreen?.();
  } else {
    await document.exitFullscreen?.();
  }
});

document.addEventListener('fullscreenchange', () => {
  document.querySelector('#fullscreenButton').setAttribute(
    'aria-label',
    document.fullscreenElement ? 'Exit fullscreen' : 'Enter fullscreen'
  );
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'ArrowLeft') show(current - 1);
  if (event.key === 'ArrowRight') show(current + 1);
});

let touchStart = null;
elements.canvas.addEventListener('touchstart', (event) => {
  touchStart = event.changedTouches[0]?.clientX ?? null;
}, { passive: true });
elements.canvas.addEventListener('touchend', (event) => {
  if (touchStart === null) return;
  const distance = (event.changedTouches[0]?.clientX ?? touchStart) - touchStart;
  if (Math.abs(distance) > 55) show(current + (distance < 0 ? 1 : -1));
  touchStart = null;
}, { passive: true });

show(0);
