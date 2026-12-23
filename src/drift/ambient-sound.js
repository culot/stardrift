/**
 * Procedural ambient sound for Drift Mode.
 *
 * The soundscape combines a stereo binaural-beat layer, slowly evolving
 * harmonic tones and gently filtered noise. Everything is generated locally
 * with the Web Audio API; no audio files or external services are used.
 */
export function createAmbientSound() {
  /** @type {AudioContext | null} */
  let context = null
  /** @type {GainNode | null} */
  let masterGain = null
  /** @type {number | null} */
  let suspendTimer = null
  /** @type {'stopped' | 'running' | 'paused'} */
  let state = 'stopped'

  function createSoundscape() {
    context = new AudioContext()

    masterGain = context.createGain()
    masterGain.gain.value = 0
    masterGain.connect(context.destination)

    // A low, warm foundation with gentle beating between nearby frequencies.
    const droneBus = context.createGain()
    droneBus.gain.value = 0.2
    droneBus.connect(masterGain)

    const tones = [
      { frequency: 55, type: 'sine', gain: 0.3 },
      { frequency: 55.14, type: 'sine', gain: 0.14 },
      { frequency: 82.41, type: 'triangle', gain: 0.05 },
      { frequency: 110, type: 'sine', gain: 0.035 },
      { frequency: 164.81, type: 'sine', gain: 0.025 },
      { frequency: 220, type: 'triangle', gain: 0.012 }
    ]

    for (const [index, tone] of tones.entries()) {
      const oscillator = context.createOscillator()
      const gain = context.createGain()
      oscillator.type = /** @type {OscillatorType} */ (tone.type)
      oscillator.frequency.value = tone.frequency
      gain.gain.value = tone.gain
      oscillator.connect(gain)
      gain.connect(droneBus)
      oscillator.start()

      // Slowly breathe the upper harmonics so the sound does not feel static.
      if (index >= 3) {
        const depth = context.createGain()
        depth.gain.value = tone.gain * 0.28
        const lfo = context.createOscillator()
        lfo.type = 'sine'
        lfo.frequency.value = index === 3 ? 0.045 : 0.027 + index * 0.009
        lfo.connect(depth)
        depth.connect(gain.gain)
        lfo.start()
      }
    }

    // A 4 Hz binaural beat: one steady tone per ear, separated by 4 Hz.
    // The effect relies on stereo headphones and is not a pulsing 4 Hz tone.
    for (const channel of [
      { frequency: 200, pan: -1 },
      { frequency: 204, pan: 1 }
    ]) {
      const oscillator = context.createOscillator()
      const gain = context.createGain()
      const panner = context.createStereoPanner()
      oscillator.type = 'sine'
      oscillator.frequency.value = channel.frequency
      gain.gain.value = 0.045
      panner.pan.value = channel.pan
      oscillator.connect(gain)
      gain.connect(panner)
      panner.connect(masterGain)
      oscillator.start()
    }

    // Soft, band-limited noise adds air without dominating the tonal layers.
    const noiseHighPass = context.createBiquadFilter()
    noiseHighPass.type = 'highpass'
    noiseHighPass.frequency.value = 110

    const noiseFilter = context.createBiquadFilter()
    noiseFilter.type = 'lowpass'
    noiseFilter.frequency.value = 520
    noiseFilter.Q.value = 0.5

    const noiseGain = context.createGain()
    noiseGain.gain.value = 0.012
    noiseHighPass.connect(noiseFilter)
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

    const noiseSource = context.createBufferSource()
    noiseSource.buffer = noiseBuffer
    noiseSource.loop = true
    noiseSource.connect(noiseHighPass)
    noiseSource.start()

    // A very slow filter movement gives the noise a gently changing texture.
    const lfoDepth = context.createGain()
    lfoDepth.gain.value = 180
    const filterLfo = context.createOscillator()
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

  /** @param {number} target */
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
    state = 'running'
    try {
      await context.resume()
    } catch (error) {
      state = 'stopped'
      throw error
    }
    if (state === 'running') fadeTo(0.7)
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
