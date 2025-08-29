// Таймер 1
let hourMinutes = 31;
const hourDisplay = document.getElementById('hour-display');
const hourMessage = document.getElementById('hour-message');

function updateHourDisplay() {
  hourDisplay.textContent = hourMinutes + ' хвилин';
}

function showHourMessage() {
  if (hourMinutes === 30) {
    hourMessage.textContent = 'Залишилось менше половини часу!';
  }
}

function tickHourTimer() {
  hourMinutes--;
  updateHourDisplay();
  showHourMessage();
}

updateHourDisplay();
const hourInterval = setInterval(tickHourTimer, 60000); 

// Таймер 2
let secondTimeLeft = 30000;
let secondInterval;

const secondDisplay = document.getElementById('second-display');
const secondStart = document.getElementById('second-start');
const secondAnim = document.getElementById('second-animation');

secondStart.addEventListener('click', startSecondTimer);

function startSecondTimer() {
  secondStart.disabled = true;
  secondTimeLeft = 30000;
  secondAnim.classList.remove('anim-active');
  document.body.style.backgroundColor = '#f0f0f0';

  secondInterval = setInterval(() => {
    secondTimeLeft -= 1;

    let sec = Math.floor(secondTimeLeft / 1000);
    let ms = secondTimeLeft % 1000;

    if (ms < 10) ms = '00' + ms;
    else if (ms < 100) ms = '0' + ms;

    secondDisplay.textContent = sec + '.' + ms;

    if (secondTimeLeft <= 10000) {
      secondAnim.classList.add('anim-active');
      document.body.style.backgroundColor = 'lightgreen';
    }

    if (secondTimeLeft <= 0) {
      clearInterval(secondInterval);
      secondDisplay.textContent = '0.000';
      secondStart.disabled = false;
      secondAnim.classList.remove('anim-active');
      document.body.style.backgroundColor = '#f0f0f0';
    }
  }, 1);
}