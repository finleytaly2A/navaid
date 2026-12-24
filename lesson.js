const choice = document.querySelector('#choice');
choice.disabled = false;
function updateLesson() {
  const wind = Number(choice.value);
  const speed = 100 + wind;
  document.querySelector('output').textContent =
    speed + ' kt groundspeed · ' + Math.round(60 * 60 / speed) + ' min';
  document.querySelector('#windlabel').textContent = choice.selectedOptions[0].text;
  const arrow = document.querySelector('#wind');
  arrow.style.display = wind === 0 ? 'none' : '';
  arrow.setAttribute('transform', wind > 0 ? 'rotate(180 200 76)' : '');
}
choice.addEventListener('change', updateLesson);
updateLesson();
