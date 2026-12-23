import * as THREE from 'three'

/**
 * @typedef {{position: THREE.Vector3, target: THREE.Vector3}} DriftWaypoint
 */

/**
 * Camera travel driven by the Drift Mode session clock. Because update() is
 * called from the main render loop, pause/resume never creates a competing
 * animation frame or loses its place in the journey.
 */
export function createDriftTravel(camera, controls) {
  /** @type {DriftWaypoint[]} */
  let waypoints = []
  let durationSeconds = 0
  let active = false

  /**
   * @param {DriftWaypoint[]} route
   * @param {number} duration
   */
  function start(route, duration) {
    if (route.length < 2) throw new Error('A Drift Mode route needs at least two waypoints.')
    waypoints = route.map(point => ({
      position: point.position.clone(),
      target: point.target.clone()
    }))
    durationSeconds = Math.max(1, duration)
    active = true
  }

  /**
   * @param {number} elapsedSeconds
   */
  function update(elapsedSeconds) {
    if (!active || waypoints.length < 2) return

    const progress = Math.min(1, Math.max(0, elapsedSeconds / durationSeconds))
    const segmentProgress = progress * (waypoints.length - 1)
    const segmentIndex = Math.min(
      waypoints.length - 2,
      Math.floor(segmentProgress)
    )
    const localProgress = progress >= 1 ? 1 : segmentProgress - segmentIndex

    // Smoothstep gives every leg a gentle departure and arrival.
    const eased = localProgress * localProgress * (3 - 2 * localProgress)
    const from = waypoints[segmentIndex]
    const to = waypoints[segmentIndex + 1]

    camera.position.copy(from.position).lerp(to.position, eased)
    controls.target.copy(from.target).lerp(to.target, eased)
  }

  function stop() {
    active = false
    waypoints = []
  }

  return { start, update, stop }
}
