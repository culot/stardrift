import * as THREE from 'three'

/**
 * @typedef {{position: THREE.Vector3, target: THREE.Vector3}} DriftWaypoint
 */

/**
 * Round sharp waypoint corners before building the spline. Catmull-Rom
 * guarantees positional continuity, but a route that doubles back sharply
 * can still produce an uncomfortable change of travel direction.
 * @param {THREE.Vector3[]} points
 * @returns {THREE.Vector3[]}
 */
function softenRoute(points) {
  let result = points.map(point => point.clone())

  // Two gentle corner-cutting passes preserve the route's overall shape
  // while removing abrupt reversals between neighbouring waypoints.
  for (let pass = 0; pass < 2; pass += 1) {
    if (result.length < 3) break

    const softened = [result[0].clone()]
    for (let index = 0; index < result.length - 1; index += 1) {
      const start = result[index]
      const end = result[index + 1]
      softened.push(start.clone().lerp(end, .2))
      softened.push(start.clone().lerp(end, .8))
    }
    softened.push(result[result.length - 1].clone())
    result = softened
  }

  return result
}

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
      softenRoute(route.map(point => point.position)),
      false,
      'centripetal'
    )
    targetPath = new THREE.CatmullRomCurve3(
      softenRoute(route.map(point => point.target)),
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
    const focusPoint = targetPath.getPointAt(progress)

    // A slow, multi-axis orbit changes the viewing angle without stopping
    // forward travel. Its amplitude fades in/out to keep the endpoints calm.
    const envelope = Math.sin(Math.PI * progress)
    const orbitAngle = progress * Math.PI * 5
    const orbitRadius = .16 * envelope
    cameraPoint.x += Math.cos(orbitAngle) * orbitRadius
    cameraPoint.y += Math.sin(orbitAngle * .7) * orbitRadius * .55
    cameraPoint.z += Math.sin(orbitAngle) * orbitRadius

    // Keep the camera's gaze aligned with its direction of travel. Looking
    // only at an independent target spline can make the viewpoint whip around
    // when that spline bends differently from the camera path.
    const travelDirection = cameraPath.getTangentAt(progress)
    const focusDirection = focusPoint.clone().sub(cameraPoint)
    const focusDistance = Math.max(1, focusDirection.length())
    focusDirection.normalize()
    const viewingDirection = travelDirection
      .multiplyScalar(.7)
      .add(focusDirection.multiplyScalar(.3))
      .normalize()

    camera.position.copy(cameraPoint)
    controls.target.copy(cameraPoint).addScaledVector(viewingDirection, focusDistance)
  }

  function stop() {
    active = false
    cameraPath = null
    targetPath = null
  }

  return { start, update, stop }
}
