import * as THREE from 'three'

/**
 * @typedef {{position: THREE.Vector3, target: THREE.Vector3}} DriftWaypoint
 */

/**
 * Continuous camera travel driven by the Drift Mode session clock.
 * Catmull-Rom splines keep motion flowing through waypoints; a slow orbital
 * component adds gentle parallax and changing viewpoints around the route.
 * @param {THREE.PerspectiveCamera} camera
 * @param {import('three/addons/controls/OrbitControls.js').OrbitControls} controls
 */
export function createDriftTravel(camera, controls) {
  /** @type {THREE.CatmullRomCurve3 | null} */
  let cameraPath = null
  /** @type {THREE.CatmullRomCurve3 | null} */
  let targetPath = null
  let durationSeconds = 0
  let active = false

  /**
   * @param {DriftWaypoint[]} route
   * @param {number} duration
   */
  function start(route, duration) {
    if (route.length < 2) throw new Error('A Drift Mode route needs at least two waypoints.')
    cameraPath = new THREE.CatmullRomCurve3(
      route.map(point => point.position.clone()),
      false,
      'centripetal'
    )
    targetPath = new THREE.CatmullRomCurve3(
      route.map(point => point.target.clone()),
      false,
      'centripetal'
    )
    durationSeconds = Math.max(1, duration)
    active = true
  }

  /**
   * @param {number} elapsedSeconds
   */
  function update(elapsedSeconds) {
    if (!active || !cameraPath || !targetPath) return

    const progress = Math.min(1, Math.max(0, elapsedSeconds / durationSeconds))
    const cameraPoint = cameraPath.getPointAt(progress)
    const targetPoint = targetPath.getPointAt(progress)

    // A slow, multi-axis orbit changes the viewing angle without stopping
    // forward travel. Its amplitude fades in/out to keep the endpoints calm.
    const envelope = Math.sin(Math.PI * progress)
    const orbitAngle = progress * Math.PI * 5
    const orbitRadius = .16 * envelope
    cameraPoint.x += Math.cos(orbitAngle) * orbitRadius
    cameraPoint.y += Math.sin(orbitAngle * .7) * orbitRadius * .55
    cameraPoint.z += Math.sin(orbitAngle) * orbitRadius

    camera.position.copy(cameraPoint)
    controls.target.copy(targetPoint)
  }

  function stop() {
    active = false
    cameraPath = null
    targetPath = null
  }

  return { start, update, stop }
}
