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

const LIVE_URL = 'https://pvl-signs.vercel.app/';

let current = 0;
let view = 'screens';

const elements = {
  presenter: document.querySelector('#presenter'),
  list: document.querySelector('#screenList'),
  image: document.querySelector('#screenImage'),
  title: document.querySelector('#screenTitle'),
  number: document.querySelector('#screenNumber'),
  meta: document.querySelector('#screenMeta'),
  canvas: document.querySelector('#canvas'),
  progress: document.querySelector('#progress'),
  screenNav: document.querySelector('#screenNav'),
  screenStage: document.querySelector('#screenStage'),
  liveStage: document.querySelector('#liveStage'),
  sheetStage: document.querySelector('#sheetStage'),
  deviceControls: document.querySelector('#deviceControls'),
  openLink: document.querySelector('#openLink'),
  frameWrap: document.querySelector('#frameWrap'),
  projectLabel: document.querySelector('#projectLabel')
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

function fitImage() {
  const actual = elements.canvas.classList.contains('actual');
  if (actual) {
    elements.image.style.maxWidth = '';
    elements.image.style.maxHeight = '';
    return;
  }
  const width = Math.max(160, elements.canvas.clientWidth - 140);
  const height = Math.max(160, elements.canvas.clientHeight - 36);
  elements.image.style.maxWidth = `${width}px`;
  elements.image.style.maxHeight = `${height}px`;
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
  requestAnimationFrame(fitImage);
}

function setView(next) {
  view = next;
  document.querySelectorAll('.tab').forEach((tab) => {
    tab.classList.toggle('active', tab.dataset.view === view);
  });

  const screensView = view === 'screens';
  const liveView = view === 'live';
  const sheetView = view === 'sheet';

  elements.presenter.classList.toggle('screens-view', screensView);
  elements.presenter.classList.toggle('live-view', liveView || sheetView);
  elements.screenNav.hidden = !screensView;
  elements.screenStage.hidden = !screensView;
  elements.liveStage.hidden = !liveView;
  elements.sheetStage.hidden = !sheetView;
  elements.deviceControls.hidden = !liveView;
  elements.openLink.hidden = !liveView;
  elements.openLink.href = LIVE_URL;

  elements.projectLabel.textContent = screensView
    ? 'Screen prototype · 4 captured screens'
    : liveView
      ? 'TypeScript prototype · live site'
      : 'Old site vs. screen prototype';
}

document.querySelectorAll('.tab').forEach((tab) => {
  tab.addEventListener('click', () => setView(tab.dataset.view));
});

document.querySelectorAll('.device').forEach((device) => {
  device.addEventListener('click', () => {
    document.querySelectorAll('.device').forEach((item) => item.classList.remove('active'));
    device.classList.add('active');
    elements.frameWrap.className = 'frame-wrap' + (device.dataset.size === 'desktop' ? '' : ` ${device.dataset.size}`);
  });
});

document.querySelector('#previousButton').addEventListener('click', () => show(current - 1));
document.querySelector('#nextButton').addEventListener('click', () => show(current + 1));

document.querySelector('#fitButton').addEventListener('click', (event) => {
  elements.canvas.classList.remove('actual');
  event.currentTarget.classList.add('active');
  document.querySelector('#actualButton').classList.remove('active');
  fitImage();
});

document.querySelector('#actualButton').addEventListener('click', (event) => {
  elements.canvas.classList.add('actual');
  event.currentTarget.classList.add('active');
  document.querySelector('#fitButton').classList.remove('active');
  fitImage();
});

window.addEventListener('resize', fitImage);
elements.image.addEventListener('load', fitImage);

document.querySelector('#fullscreenButton').addEventListener('click', async () => {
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
  if (view !== 'screens') return;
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
setView('screens');
