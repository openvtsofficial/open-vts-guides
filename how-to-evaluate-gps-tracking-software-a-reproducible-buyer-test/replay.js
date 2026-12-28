'use strict';
const replay = document.querySelector('#replay');
const buttons = [...replay.querySelectorAll('.steps button')];
const rows = [...replay.querySelectorAll('tbody tr')];
const labels = {
  A: 'A · West gate',
  C: 'C · East gate'
};
const captions = [
  'The first fix establishes the starting position.',
  'The van reaches the east gate. B is still missing from the history.',
  'B fills the history gap. The marker stays at C, the newer fix.',
  'The retry adds no position. The count stays at three.'
];
function showStep(index) {
  const row = rows[index];
  const current = row.cells[3].textContent;
  const history = row.cells[4].textContent.split(', ');
  buttons.forEach((button,n) => button.setAttribute('aria-pressed', n === index ? 'true' : 'false'));
  rows.forEach((r,n) => r.classList.toggle('selected', n === index));
  for (const point of replay.querySelectorAll('[data-point]')) {
    point.classList.toggle('seen', history.includes(point.dataset.point));
    if (current === point.dataset.point) replay.querySelector('#pin').setAttribute('transform', point.getAttribute('transform'));
  }
  replay.querySelector('#marker').textContent = labels[current];
  replay.querySelector('#history').textContent = history.join(' → ');
  replay.querySelector('#explain').textContent = captions[index];
}
buttons.forEach((button,n) => button.addEventListener('click', () => showStep(n)));
showStep(2);
replay.querySelector('.steps').hidden = false;
