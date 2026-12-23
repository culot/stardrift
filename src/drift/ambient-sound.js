/**
 * Procedural ambient sound for Drift Mode.
 *
 * The soundscape is generated locally with Web Audio API oscillators and
 * filtered noise. No audio files or external services are used.
 */
export function createAmbientSound() {
  /** @type {AudioContext | null} */
  let context = null
  /** @type {GainNode | null} */
  let masterGain = null
  /** @type {OscillatorNode[]} */
  let oscillators = []
  /** @type {AudioBufferSourceNode | null} */
  let noiseSource = null
  /** @type {OscillatorNode | null} */
  let filterLfo = null
  /** @type {number | null} */
  let suspendTimer = null
  /** @type {'stopped' | 'running' | 'paused'} */
  let state = 'stopped'

  function createSoundscape() {
    context = new AudioContext()

    masterGain = context.createGain()
    masterGain.gain.value = 0
    masterGain.connect(context.destination)

    const droneBus = context.createGain()
    droneBus.gain.value = 0.22
    droneBus.connect(masterGain)

    const tones = [
      { frequency: 55, type: 'sine', gain: 0.34 },
      { frequency: 55.14, type: 'sine', gain: 0.16 },
      { frequency: 82.41, type: 'triangle', gain: 0.055 },
      { frequency: 110, type: 'sine', gain: 0.025 }
    ]

    for (const tone of tones) {
      const oscillator = context.createOscillator()
      const gain = context.createGain()
      oscillator.type = /** @type {OscillatorType} */ (tone.type)
      oscillator.frequency.value = tone.frequency
      gain.gain.value = tone.gain
      oscillator.connect(gain)
      gain.connect(droneBus)
      oscillator.start()
      oscillators.push(oscillator)
    }

    const noiseFilter = context.createBiquadFilter()
    noiseFilter.type = 'lowpass'
    noiseFilter.frequency.value = 420
    noiseFilter.Q.value = 0.45

    const noiseGain = context.createGain()
    noiseGain.gain.value = 0.045
    noiseFilter.connect(noiseGain)
    noiseGain.connect(masterGain)

    const noiseBuffer = context.createBuffer(
      1,
      context.sampleRate * 4,
      context.sampleRate
    )
    const samples = noiseBuffer.getChannelData(0)
    for (let i = 0; i < samples.length; i++) {
      samples[i] = Math.random() * 2 - 1
    }

    noiseSource = context.createBufferSource()
    noiseSource.buffer = noiseBuffer
    noiseSource.loop = true
    noiseSource.connect(noiseFilter)
    noiseSource.start()

    const lfoDepth = context.createGain()
    lfoDepth.gain.value = 150
    filterLfo = context.createOscillator()
    filterLfo.type = 'sine'
    filterLfo.frequency.value = 0.035
    filterLfo.connect(lfoDepth)
    lfoDepth.connect(noiseFilter.frequency)
    filterLfo.start()
  }

  function clearSuspendTimer() {
    if (suspendTimer !== null) {
      window.clearTimeout(suspendTimer)
      suspendTimer = null
    }
  }

  function fadeTo(target) {
    if (!context || !masterGain) return
    masterGain.gain.cancelScheduledValues(context.currentTime)
    masterGain.gain.setTargetAtTime(target, context.currentTime, 0.8)
  }

  async function start() {
    if (state === 'running') return
    clearSuspendTimer()
    if (!context) createSoundscape()
    if (!context || !masterGain) return
    await context.resume()
    state = 'running'
    fadeTo(0.34)
  }

  function pause() {
    if (state !== 'running') return
    state = 'paused'
    fadeTo(0)
    clearSuspendTimer()
    suspendTimer = window.setTimeout(() => {
      if (state === 'paused' && context) void context.suspend()
      suspendTimer = null
    }, 1800)
  }

  function stop() {
    if (state === 'stopped') return
    state = 'stopped'
    fadeTo(0)
    clearSuspendTimer()
    suspendTimer = window.setTimeout(() => {
      if (state === 'stopped' && context) void context.suspend()
      suspendTimer = null
    }, 1800)
  }

  return { start, pause, stop }
}
