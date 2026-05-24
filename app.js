/* ============================================
   POMODORO APP — JavaScript Logic
   ============================================ */

// ---- State ----
const state = {
  mode: 'pomodoro',
  totalSeconds: 25 * 60,
  remainingSeconds: 25 * 60,
  isRunning: false,
  intervalId: null,
  sessionsCompleted: 0,
};

const CIRCUMFERENCE = 2 * Math.PI * 104; // matches r="104" in SVG

// ---- DOM References ----
const minutesEl   = document.getElementById('minutes');
const secondsEl   = document.getElementById('seconds');
const progressRing = document.getElementById('progressRing');
const startBtn    = document.getElementById('startBtn');
const btnLabel    = document.getElementById('btnLabel');
const btnIconPlay = document.getElementById('btnIconPlay');
const btnIconPause = document.getElementById('btnIconPause');
const resetBtn    = document.getElementById('resetBtn');
const skipBtn     = document.getElementById('skipBtn');
const statusMsg   = document.getElementById('statusMsg');
const modeLabel   = document.getElementById('modeLabel');
const sessionCount = document.getElementById('sessionCount');
const overlay     = document.getElementById('overlay');
const overlayTitle = document.getElementById('overlayTitle');
const overlayMsg  = document.getElementById('overlayMsg');
const overlayBtn  = document.getElementById('overlayBtn');
const overlayIcon = document.getElementById('overlayIcon');
const tipText     = document.getElementById('tipText');
const tabs        = document.querySelectorAll('.tab');

// ---- Tips ----
const tips = [
  "After 4 pomodoros, take a longer 15–30 min break.",
  "Remove distractions before starting your session.",
  "Break large tasks into smaller, focused chunks.",
  "Stay hydrated — keep water nearby while you focus.",
  "One task per pomodoro. No multitasking!",
  "Celebrate each completed session. You earned it 🎉",
];

// ---- Mode Configuration ----
const modeConfig = {
  pomodoro: { label: 'Focus Time',   minutes: 25, emoji: '🍅' },
  short:    { label: 'Short Break',  minutes: 5,  emoji: '☕' },
  long:     { label: 'Long Break',   minutes: 15, emoji: '🌿' },
};

// ---- Audio (synthesised bell using Web Audio API — no external file needed) ----
function playBell() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = ctx.createOscillator();
    const gainNode = ctx.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(ctx.destination);

    oscillator.type = 'sine';
    oscillator.frequency.setValueAtTime(880, ctx.currentTime);
    oscillator.frequency.exponentialRampToValueAtTime(440, ctx.currentTime + 0.8);

    gainNode.gain.setValueAtTime(0.5, ctx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 1.5);

    oscillator.start(ctx.currentTime);
    oscillator.stop(ctx.currentTime + 1.5);
  } catch (e) {
    console.warn('Audio not available:', e);
  }
}

// ---- Helpers ----
function pad(n) {
  return String(n).padStart(2, '0');
}

function updateDisplay() {
  const mins = Math.floor(state.remainingSeconds / 60);
  const secs = state.remainingSeconds % 60;
  minutesEl.textContent = pad(mins);
  secondsEl.textContent = pad(secs);

  // Update page title
  document.title = `${pad(mins)}:${pad(secs)} — 🍅 Pomodoro`;

  // Update ring progress
  const progress = state.remainingSeconds / state.totalSeconds;
  const offset = CIRCUMFERENCE * (1 - progress);
  progressRing.style.strokeDashoffset = offset;
}

function updateSessionDots() {
  for (let i = 1; i <= 4; i++) {
    const dot = document.getElementById(`dot-${i}`);
    if (dot) {
      dot.classList.toggle('completed', i <= state.sessionsCompleted);
    }
  }
  sessionCount.textContent = state.sessionsCompleted;
}

function setMode(modeName, minutes) {
  stopTimer();
  state.mode = modeName;
  state.totalSeconds = minutes * 60;
  state.remainingSeconds = minutes * 60;

  // Update mode label & body attribute for CSS theming
  document.body.setAttribute('data-mode', modeName);
  modeLabel.textContent = modeConfig[modeName].label;

  // Rotate ring circumference for new mode
  progressRing.style.strokeDasharray = CIRCUMFERENCE;
  progressRing.style.strokeDashoffset = 0;

  statusMsg.textContent = 'Ready when you are ✨';
  updateDisplay();
  setButtonState('idle');

  // Show a random tip
  tipText.textContent = tips[Math.floor(Math.random() * tips.length)];
}

function setButtonState(st) {
  if (st === 'running') {
    btnLabel.textContent = 'Pause';
    btnIconPlay.style.display = 'none';
    btnIconPause.style.display = 'inline';
    document.body.classList.add('running');
  } else {
    btnLabel.textContent = state.remainingSeconds < state.totalSeconds ? 'Resume' : 'Start';
    btnIconPlay.style.display = 'inline';
    btnIconPause.style.display = 'none';
    document.body.classList.remove('running');
  }
}

// ---- Timer Logic ----
function startTimer() {
  if (state.isRunning) return;
  state.isRunning = true;
  setButtonState('running');

  statusMsg.textContent = state.mode === 'pomodoro'
    ? 'Focusing… stay in the zone 🎯'
    : 'Resting… you deserve it 🌸';

  state.intervalId = setInterval(() => {
    state.remainingSeconds--;
    updateDisplay();

    if (state.remainingSeconds <= 0) {
      clearInterval(state.intervalId);
      state.isRunning = false;
      onTimerComplete();
    }
  }, 1000);
}

function pauseTimer() {
  clearInterval(state.intervalId);
  state.isRunning = false;
  setButtonState('paused');
  statusMsg.textContent = 'Paused — pick up where you left off 💭';
}

function stopTimer() {
  clearInterval(state.intervalId);
  state.isRunning = false;
}

function resetTimer() {
  stopTimer();
  state.remainingSeconds = state.totalSeconds;
  updateDisplay();
  setButtonState('idle');
  statusMsg.textContent = 'Ready when you are ✨';

  // Shake animation feedback
  startBtn.classList.add('shake');
  setTimeout(() => startBtn.classList.remove('shake'), 400);
}

function onTimerComplete() {
  playBell();
  setButtonState('idle');

  if (state.mode === 'pomodoro') {
    state.sessionsCompleted = Math.min(state.sessionsCompleted + 1, 4);
    updateSessionDots();

    // Reset after full cycle
    if (state.sessionsCompleted === 4) {
      overlayIcon.textContent = '🏆';
      overlayTitle.textContent = '4 Sessions Done!';
      overlayMsg.textContent = 'Amazing focus! Take a long 15-min break — you crushed it.';
      setTimeout(() => { state.sessionsCompleted = 0; updateSessionDots(); }, 100);
    } else {
      overlayIcon.textContent = '🎉';
      overlayTitle.textContent = 'Session Complete!';
      overlayMsg.textContent = `Great work! Take a short break before session ${state.sessionsCompleted + 1}.`;
    }
    showOverlay();
  } else {
    overlayIcon.textContent = '🍅';
    overlayTitle.textContent = 'Break Over!';
    overlayMsg.textContent = 'Time to dive back in. You\'ve got this!';
    showOverlay();
  }

  document.title = '✅ Done — 🍅 Pomodoro';
}

// ---- Overlay ----
function showOverlay() {
  overlay.classList.add('visible');
}

function hideOverlay() {
  overlay.classList.remove('visible');
}

// ---- Event Listeners ----
startBtn.addEventListener('click', () => {
  if (state.isRunning) {
    pauseTimer();
  } else {
    startTimer();
  }
});

resetBtn.addEventListener('click', resetTimer);

skipBtn.addEventListener('click', () => {
  stopTimer();
  state.remainingSeconds = 0;
  updateDisplay();
  onTimerComplete();
});

overlayBtn.addEventListener('click', () => {
  hideOverlay();
  // Auto-switch to the next appropriate mode
  if (state.mode === 'pomodoro') {
    // find & click the short break tab
    document.querySelector('[data-mode="short"]').click();
  } else {
    document.querySelector('[data-mode="pomodoro"]').click();
  }
});

tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    tabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    const modeName = tab.dataset.mode;
    const minutes = parseInt(tab.dataset.minutes, 10);
    setMode(modeName, minutes);
  });
});

// ---- Keyboard Shortcuts ----
document.addEventListener('keydown', (e) => {
  if (e.target.tagName === 'BUTTON') return;
  if (e.code === 'Space') {
    e.preventDefault();
    startBtn.click();
  }
  if (e.code === 'KeyR') resetTimer();
  if (e.code === 'Escape') hideOverlay();
});

// ---- Init ----
function init() {
  progressRing.style.strokeDasharray = CIRCUMFERENCE;
  progressRing.style.strokeDashoffset = 0;
  document.body.setAttribute('data-mode', 'pomodoro');
  updateDisplay();
  updateSessionDots();
}

init();
