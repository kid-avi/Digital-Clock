// Elements
const hoursElement = document.getElementById('hours');
const minutesElement = document.getElementById('minutes');
const secondsElement = document.getElementById('seconds');
const ampmElement = document.getElementById('ampm');
const dateDisplayElement = document.getElementById('date-display');

function formatTwoDigits(num) {
  return num < 10 ? '0' + num : num;
}

function updateClock() {
  const now = new Date();
  let hours = now.getHours();
  const minutes = now.getMinutes();
  const seconds = now.getSeconds();
  const ampm = hours >= 12 ? 'PM' : 'AM';

  hours = hours % 12 || 12;

  hoursElement.textContent = formatTwoDigits(hours);
  minutesElement.textContent = formatTwoDigits(minutes);
  secondsElement.textContent = formatTwoDigits(seconds);
  ampmElement.textContent = ampm;

  const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
  dateDisplayElement.textContent = now.toLocaleDateString('en-US', options);

  // Pulse animation on seconds
  secondsElement.classList.remove('pulse');
  void secondsElement.offsetWidth; 
  secondsElement.classList.add('pulse');
}

updateClock();
setInterval(updateClock, 1000);
