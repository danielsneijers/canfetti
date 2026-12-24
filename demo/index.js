import Canfetti from '../src/Canfetti';

const confetti = new Canfetti().startBurst();

const startButton = document.getElementById('startButton');
const stopButton = document.getElementById('stopButton');
const burstToggle = document.getElementById('burstToggle');

const toggleStream = (event) => {
  // Don't fire a burst when clicking the button
  event.stopPropagation();

  confetti.toggleStream();
  startButton.classList.toggle('hidden');
  stopButton.classList.toggle('hidden');
};

startButton.addEventListener('click', toggleStream);
stopButton.addEventListener('click', toggleStream);

burstToggle.addEventListener('click', (event) => {
  event.stopPropagation();

  if (burstToggle.checked) confetti.startBurst();
  else confetti.stopBurst();
});
