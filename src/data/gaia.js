// @ts-check

import * as THREE from 'three'

/**
 * Convert a Gaia BP-RP colour index into an RGB colour.
 *
 * @param {number} bpRp - Gaia BP-RP colour index.
 * @returns {[number, number, number]} RGB components between 0 and 1.
 */
export function bpRpToColor(bpRp) {
  const stops = [
    [-0.5, 0x9bbcff], // Blue
    [ 0.0, 0xdce8ff], // Blue-white
    [ 0.5, 0xffedcf], // White-yellow
    [ 1.0, 0xffbd78], // Orange
    [ 1.8, 0xff795f], // Red-orange
    [ 2.5, 0xe85b58]  // Red
  ]

  const value = THREE.MathUtils.clamp(bpRp, -0.5, 2.5)

  for (let i = 0; i < stops.length - 1; i++) {
    const [v1, c1] = stops[i]
    const [v2, c2] = stops[i + 1]

    if (value <= v2) {
      const t = (value - v1) / (v2 - v1)
      const color = new THREE.Color(c1).lerp(new THREE.Color(c2), t)
      return [color.r, color.g, color.b]
    }
  }

  const lastStop = stops[stops.length - 1]
  if (!lastStop) return [0, 0, 0]
  
  const color = new THREE.Color(lastStop[1])
  return [color.r, color.g, color.b]
}

/**
 * Convert Gaia equatorial coordinates into Stardrift galactocentric coordinates.
 *
 * @param {number} raDeg - Right ascension in degrees.
 * @param {number} decDeg - Declination in degrees.
 * @param {number} parallaxMas - Parallax in milliarcseconds.
 * @returns {THREE.Vector3} Position in Stardrift scene coordinates.
 */
export function galactocentricFromGaia(raDeg, decDeg, parallaxMas) {
  const d = 1 / parallaxMas
  const ra = THREE.MathUtils.degToRad(raDeg)
  const dec = THREE.MathUtils.degToRad(decDeg)

  const cd = Math.cos(dec)
  const xeq = d * cd * Math.cos(ra)
  const yeq = d * cd * Math.sin(ra)
  const zeq = d * Math.sin(dec)

  const m = [
    -0.0548755604, -0.8734370902, -0.4838350155,
     0.4941094279, -0.4448296300,  0.7469822445,
    -0.8676661490, -0.1980763734,  0.4559837762
  ]

  const xg = m[0] * xeq + m[1] * yeq + m[2] * zeq
  const yg = m[3] * xeq + m[4] * yeq + m[5] * zeq
  const zg = m[6] * xeq + m[7] * yeq + m[8] * zeq

  // Scene axes: X = Galactic X, Y = Galactic Z (height), Z = Galactic Y.
  return new THREE.Vector3(xg - 8.122, zg + 0.0208, yg)
}

/**
 * Convert Gaia coordinates and a catalogue distance into galactocentric
 * Stardrift coordinates. Distance is supplied directly in kpc.
 * @param {number} raDeg
 * @param {number} decDeg
 * @param {number} distanceKpc
 * @returns {THREE.Vector3}
 */
export function galactocentricFromGaiaDistance(raDeg, decDeg, distanceKpc) {
  if (
    !Number.isFinite(raDeg) ||
    !Number.isFinite(decDeg) ||
    !Number.isFinite(distanceKpc) ||
    distanceKpc <= 0
  ) {
    throw new Error('Invalid Gaia coordinates or distance.')
  }

  const ra = THREE.MathUtils.degToRad(raDeg)
  const dec = THREE.MathUtils.degToRad(decDeg)
  const cd = Math.cos(dec)

  const xeq = distanceKpc * cd * Math.cos(ra)
  const yeq = distanceKpc * cd * Math.sin(ra)
  const zeq = distanceKpc * Math.sin(dec)

  const m = [
    -0.0548755604, -0.8734370902, -0.4838350155,
     0.4941094279, -0.4448296300,  0.7469822445,
    -0.8676661490, -0.1980763734,  0.4559837762
  ]

  const xg = m[0] * xeq + m[1] * yeq + m[2] * zeq
  const yg = m[3] * xeq + m[4] * yeq + m[5] * zeq
  const zg = m[6] * xeq + m[7] * yeq + m[8] * zeq

  return new THREE.Vector3(xg - 8.122, zg + 0.0208, yg)
}
