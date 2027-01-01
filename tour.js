const tour = [
  ['satellite', 'Satellite view', 'Plot a route over Kenya.', 'Open Map and choose Plan a Route. Tap the pencil, then choose two points. This screenshot shows an earlier Android build. On Android or web, press and hold a point. On Windows or Linux, right-click it. Choose satellite view to open Apple Maps on Apple devices or Google Maps elsewhere.', 'A two-point route over satellite imagery of Kenya with airspace boundaries'],
  ['offline', 'Offline map', 'Compare the offline map.', 'Switch to Offline Kenya map in Layers. Find the same two points on the simplified map and follow the airspace boundaries across your route.', 'The planned route on the offline Kenya map'],
  ['planner', 'Route planner', 'Test a different wind.', 'Pull out the left panel and open Aircraft & wind. Choose an aircraft and enter the direction the wind comes from. Compare the estimated time with calm air.', 'Route planner with aircraft, wind, waypoints and estimated duration'],
  ['weather', 'Airport weather', 'Read an airport report.', 'Search for Wilson (HKNW) and expand METAR & TAF. Check the observation age and forecast dates before opening the decoder. Watch for expired forecasts.', 'Wilson airport details with an older observation and an expired forecast'],
  ['navlog', 'Navigation log', 'Review each leg.', 'Select Navlog & export and expand Pre-flight briefing. These custom points have no airport reports. Compare the courses in the table, then export a PDF or GPX file.', 'NavAid navigation log with the pre-flight briefing open for two custom waypoints']
];
const byId = id => document.getElementById(id);
let current = 0;

function showStep(index) {
  const [file, caption, title, text, description] = tour[index];
  current = index;
  byId('step-count').textContent = 'App tour  /  0' + (index + 1) + ' of 0' + tour.length;
  byId('step-title').textContent = title;
  byId('instruction').textContent = text;
  const screen = byId('screen');
  if (screen) {
    byId('caption').textContent = caption;
    byId('map-credit').hidden = file !== 'satellite';
    byId('study-credit').hidden = file === 'satellite';
    screen.alt = description;
    const original = './screens/' + file + '.png';
    screen.src = file === 'satellite' ? './screens/satellite-preview.webp' : original;
    const preview = document.querySelector('.phone');
    preview.href = original;
    preview.setAttribute('aria-label', description + '. Open full size in a new tab');
  }
  byId('previous').disabled = index === 0;
  byId('next').textContent = index === tour.length - 1 ? 'Finish tour' : 'Next →';
  [...byId('progress').children].forEach((button, i) => {
    if (i === index) button.setAttribute('aria-current', 'step');
    else button.removeAttribute('aria-current');
  });
}

tour.forEach((step, i) => {
  const button = document.createElement('button');
  button.setAttribute('aria-label', 'Step ' + (i + 1) + ' · ' + step[1]);
  button.title = step[1];
  button.onclick = () => showStep(i);
  byId('progress').append(button);
});

function openTour(open) {
  byId('intro').hidden = open;
  byId('steps').hidden = !open;
  showStep(0);
  const target = open ? byId('close-tour') : document.querySelector('#intro [data-start]');
  target.focus({preventScroll:true});
  byId('tour').scrollIntoView({block:'start'});
}
document.querySelectorAll('[data-start]').forEach(link => {
  link.onclick = event => { event.preventDefault(); openTour(true); };
});
byId('previous').onclick = () => {
  showStep(current - 1);
  if (current === 0) byId('next').focus({preventScroll:true});
};
byId('next').onclick = () => current === tour.length - 1 ? openTour(false) : showStep(current + 1);
byId('close-tour').onclick = () => openTour(false);
if (location.hash === '#tour') openTour(true);
