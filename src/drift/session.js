/**
 * Create a small lifecycle controller for a Drift Mode session.
 *
 * The controller deliberately knows nothing about Three.js, audio or breathing.
 * Those systems can subscribe to its state and follow the same session clock.
 *
 * @returns {{
 *   getSnapshot: () => DriftSessionSnapshot,
 *   subscribe: (listener: (snapshot: DriftSessionSnapshot) => void) => () => void,
 *   start: (options: {destination: string, durationMinutes: number}) => void,
 *   pause: () => void,
 *   resume: () => void,
 *   stop: () => void
 * }}
 */

/**
 * @typedef {'idle' | 'running' | 'paused' | 'stopped' | 'completed'} DriftSessionStatus
 *
 * @typedef {object} DriftSessionSnapshot
 * @property {DriftSessionStatus} status
 * @property {string} destination
 * @property {number} durationSeconds
 * @property {number} elapsedSeconds
 * @property {number} remainingSeconds
 */

export function createDriftSession() {
  /** @type {DriftSessionStatus} */
  let status = 'idle'
  let destination = 'galaxy'
  let durationSeconds = 300
  let elapsedBeforePause = 0
  let startedAt = 0
  /** @type {number | null} */
  let intervalId = null
  /** @type {Set<(snapshot: DriftSessionSnapshot) => void>} */
  const listeners = new Set()

  function elapsedSeconds() {
    if (status === 'running') {
      return Math.min(
        durationSeconds,
        elapsedBeforePause + (Date.now() - startedAt) / 1000
      )
    }

    return Math.min(durationSeconds, elapsedBeforePause)
  }

  /** @returns {DriftSessionSnapshot} */
  function getSnapshot() {
    const elapsed = elapsedSeconds()

    return {
      status,
      destination,
      durationSeconds,
      elapsedSeconds: elapsed,
      remainingSeconds: Math.max(0, durationSeconds - elapsed)
    }
  }

  function emit() {
    const snapshot = getSnapshot()
    for (const listener of listeners) listener(snapshot)
  }

  function clearClock() {
    if (intervalId !== null) {
      clearInterval(intervalId)
      intervalId = null
    }
  }

  function updateClock() {
    if (elapsedSeconds() >= durationSeconds) {
      elapsedBeforePause = durationSeconds
      status = 'completed'
      clearClock()
    }

    emit()
  }

  function startClock() {
    clearClock()
    startedAt = Date.now()
    intervalId = window.setInterval(updateClock, 250)
  }

  return {
    getSnapshot,

    /** @param {(snapshot: DriftSessionSnapshot) => void} listener */
    subscribe(listener) {
      listeners.add(listener)
      return () => listeners.delete(listener)
    },

    /** @param {{destination: string, durationMinutes: number}} options */
    start(options) {
      clearClock()
      destination = options.destination
      durationSeconds = Math.max(60, options.durationMinutes * 60)
      elapsedBeforePause = 0
      status = 'running'
      startClock()
      emit()
    },

    pause() {
      if (status !== 'running') return
      elapsedBeforePause = elapsedSeconds()
      status = 'paused'
      clearClock()
      emit()
    },

    resume() {
      if (status !== 'paused') return
      status = 'running'
      startClock()
      emit()
    },

    stop() {
      if (status === 'idle' || status === 'stopped') return
      elapsedBeforePause = 0
      status = 'stopped'
      clearClock()
      emit()
    }
  }
}
