export var TIMER_STYLES =
  '@-webkit-keyframes timer-pop { 50% { -webkit-transform: scale(1.16) rotate(5deg); } }' +
  '@keyframes timer-pop { 50% { transform: scale(1.16) rotate(5deg); } }' +
  '.broken-picture-phone-timer[data-alert] { -webkit-animation: timer-pop .45s ease-in-out 2; animation: timer-pop .45s ease-in-out 2; }' +
  '.broken-picture-phone-timer[data-alert="10"] { -webkit-animation: timer-pop .3s ease-in-out 3; animation: timer-pop .3s ease-in-out 3; }' +
  '@media (prefers-reduced-motion: reduce) { .broken-picture-phone-timer[data-alert] { animation: none; color: #ffed96 !important; } }'

export function createTimerAlert(timer) {
  var deadline = 0
  var previous = 0
  var audio
  var Context = window.AudioContext || window.webkitAudioContext

  // Mobile browsers require audio to be unlocked by a player gesture.
  function unlock() {
    if (!Context) return
    try {
      if (!audio) audio = new Context()
      if (audio.state === 'suspended' && audio.resume) audio.resume().catch(function () {})
    } catch (error) {
      Context = null
    }
  }
  document.addEventListener('click', unlock, true)
  document.addEventListener('touchend', unlock, true)
  document.addEventListener('keydown', unlock, true)

  function chime(urgent) {
    if (!audio) unlock()
    if (!audio || audio.state === 'suspended') return
    var notes = urgent ? [784, 988, 1175] : [523, 784]
    notes.forEach(function (frequency, index) {
      var start = audio.currentTime + index * (urgent ? .13 : .2)
      var tone = audio.createOscillator()
      var gain = audio.createGain()
      tone.frequency.value = frequency
      gain.gain.setValueAtTime(0, start)
      gain.gain.linearRampToValueAtTime(.12, start + .012)
      gain.gain.exponentialRampToValueAtTime(.0001, start + .28)
      tone.connect(gain)
      gain.connect(audio.destination)
      tone.start(start)
      tone.stop(start + .3)
    })
  }

  return function (end, seconds) {
    if (end !== deadline) {
      deadline = end
      previous = seconds
      timer.removeAttribute('data-alert')
    }
    var threshold = seconds <= 10 ? 10 : 30
    if (seconds > 0 && seconds <= threshold && previous > threshold) {
      timer.setAttribute('data-alert', threshold)
      chime(threshold === 10)
    } else if (!seconds || seconds < threshold - 1) {
      timer.removeAttribute('data-alert')
    }
    previous = Math.min(previous, seconds)
  }
}
