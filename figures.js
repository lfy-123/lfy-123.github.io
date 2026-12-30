const viewer = document.querySelector('#viewer');
const figures = [...document.querySelectorAll('.preview')];
const stage = viewer.querySelector('.stage');
const image = stage.querySelector('img');
const zoom = viewer.querySelector('[data-action="ZoomIn"]');
let current = 0;

function setZoom(on) {
  stage.classList.toggle('zoom', on);
  zoom.title = on ? 'Zoom out' : 'Zoom in';
  zoom.setAttribute('aria-label', zoom.title);
  zoom.querySelector('use').setAttribute('href', on ? '#i-ZoomOut' : '#i-ZoomIn');
  stage.scrollTo((stage.scrollWidth - stage.clientWidth) / 2, 0);
}

function showFigure(index) {
  current = (index + figures.length) % figures.length;
  const source = figures[current];
  image.src = source.href;
  image.alt = source.querySelector('img').alt;
  viewer.querySelector('.count').textContent = (current + 1) + ' / ' + figures.length;
  viewer.querySelector('h3').textContent = source.closest('article').querySelector('h3').textContent;
  viewer.querySelector('p').textContent = source.dataset.caption;
  if (!viewer.open) viewer.showModal();
  setZoom(false);
  viewer.scrollTop = 0;
}

figures.forEach((figure, index) => {
  figure.addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || !viewer.showModal) return;
    event.preventDefault();
    showFigure(index);
  });
});

const actions = {
  ArrowLeft: () => showFigure(current - 1),
  ArrowRight: () => showFigure(current + 1),
  ZoomIn: () => setZoom(!stage.classList.contains('zoom')),
  X: () => viewer.close()
};

for (const button of viewer.querySelectorAll('button')) {
  button.addEventListener('click', actions[button.dataset.action]);
}
stage.addEventListener('click', actions.ZoomIn);
viewer.addEventListener('keydown', event => {
  if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
  if (stage.classList.contains('zoom')) {
    stage.scrollBy(event.key === 'ArrowLeft' ? -100 : 100, 0);
  } else {
    actions[event.key]();
  }
  event.preventDefault();
});
viewer.addEventListener('click', event => {
  if (event.target !== viewer) return;
  const rect = viewer.getBoundingClientRect();
  if (event.clientX < rect.left || event.clientX > rect.right ||
      event.clientY < rect.top || event.clientY > rect.bottom) viewer.close();
});
