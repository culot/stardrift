// @ts-check

import * as THREE from 'three'
import { constellationStars, constellationFigures } from '../data/constellations.js'

/**
 * Bright-star subset for the first Earth-sky rendering milestone.
 * Coordinates are J2000 right ascension (hours) and declination (degrees).
 * @type {{name:string, ra:number, dec:number, magnitude:number, color:number}[]}
 */
const brightStars = [
  { name: 'Sirius', ra: 6.7525, dec: -16.7161, magnitude: -1.46, color: 0xc9dcff },
  { name: 'Canopus', ra: 6.3992, dec: -52.6957, magnitude: -0.74, color: 0xffe6c2 },
  { name: 'Arcturus', ra: 14.261, dec: 19.1825, magnitude: -0.05, color: 0xffc98c },
  { name: 'Vega', ra: 18.6156, dec: 38.7837, magnitude: 0.03, color: 0xc9dcff },
  { name: 'Capella', ra: 5.2782, dec: 45.998, magnitude: 0.08, color: 0xffe2b5 },
  { name: 'Rigel', ra: 5.2423, dec: -8.2016, magnitude: 0.13, color: 0xb9d5ff },
  { name: 'Procyon', ra: 7.655, dec: 5.225, magnitude: 0.34, color: 0xffe8c9 },
  { name: 'Betelgeuse', ra: 5.9195, dec: 7.4071, magnitude: 0.42, color: 0xffa477 },
  { name: 'Achernar', ra: 1.6286, dec: -57.2368, magnitude: 0.46, color: 0xbdd7ff },
  { name: 'Hadar', ra: 14.0637, dec: -60.373, magnitude: 0.61, color: 0xbdd7ff },
  { name: 'Altair', ra: 19.8464, dec: 8.8683, magnitude: 0.77, color: 0xd5e2ff },
  { name: 'Acrux', ra: 12.4433, dec: -63.0991, magnitude: 0.76, color: 0xbdd7ff },
  { name: 'Aldebaran', ra: 4.5987, dec: 16.5093, magnitude: 0.85, color: 0xffbd83 },
  { name: 'Antares', ra: 16.4901, dec: -26.432, magnitude: 0.96, color: 0xff9a70 },
  { name: 'Spica', ra: 13.4199, dec: -11.1614, magnitude: 0.97, color: 0xbdd7ff },
  { name: 'Pollux', ra: 7.7553, dec: 28.0262, magnitude: 1.14, color: 0xffd49b },
  { name: 'Fomalhaut', ra: 22.9608, dec: -29.6222, magnitude: 1.16, color: 0xd7e5ff },
  { name: 'Deneb', ra: 20.6905, dec: 45.2803, magnitude: 1.25, color: 0xd7e5ff },
  { name: 'Regulus', ra: 10.1395, dec: 11.9672, magnitude: 1.35, color: 0xc8dcff },
  { name: 'Castor', ra: 7.5767, dec: 31.8883, magnitude: 1.58, color: 0xd8e4ff },
  { name: 'Polaris', ra: 2.5303, dec: 89.2641, magnitude: 1.98, color: 0xffedcf },
  { name: 'Alkaid', ra: 13.7923, dec: 49.3133, magnitude: 1.86, color: 0xcbdfff },
  { name: 'Mizar', ra: 13.3987, dec: 54.9254, magnitude: 2.23, color: 0xcbdfff },
  { name: 'Dubhe', ra: 11.0621, dec: 61.7508, magnitude: 1.79, color: 0xffdfb5 },
  { name: 'Merak', ra: 11.0307, dec: 56.3824, magnitude: 2.37, color: 0xd7e5ff },
  { name: 'Alioth', ra: 12.9005, dec: 55.9598, magnitude: 1.77, color: 0xd7e5ff },
  { name: 'Phecda', ra: 11.8972, dec: 53.6948, magnitude: 2.44, color: 0xd7e5ff },
  { name: 'Megrez', ra: 12.2571, dec: 57.0326, magnitude: 3.31, color: 0xd7e5ff },
  { name: 'Mirfak', ra: 3.4054, dec: 49.8612, magnitude: 1.79, color: 0xffe2bd },
  { name: 'Algol', ra: 3.1361, dec: 40.9556, magnitude: 2.12, color: 0xd7e5ff },
  { name: 'Elnath', ra: 5.4382, dec: 28.6075, magnitude: 1.65, color: 0xbdd7ff },
  { name: 'Alhena', ra: 6.6285, dec: 16.3993, magnitude: 1.93, color: 0xd7e5ff },
  { name: 'Kochab', ra: 14.8451, dec: 74.1555, magnitude: 2.08, color: 0xffd9aa },
  { name: 'Schedar', ra: 0.6751, dec: 56.5373, magnitude: 2.24, color: 0xffd9aa },
  { name: 'Rasalhague', ra: 17.5822, dec: 12.56, magnitude: 2.08, color: 0xd7e5ff },
  { name: 'Denebola', ra: 11.8177, dec: 14.5721, magnitude: 2.14, color: 0xd7e5ff },
  { name: 'Markab', ra: 23.0793, dec: 15.2053, magnitude: 2.49, color: 0xd7e5ff },
  { name: 'Alpheratz', ra: 0.1398, dec: 29.0904, magnitude: 2.06, color: 0xd7e5ff },
  { name: 'Enif', ra: 21.7364, dec: 9.875, magnitude: 2.39, color: 0xffd9aa },
  { name: 'Menkalinan', ra: 6.3827, dec: 44.9474, magnitude: 1.9, color: 0xffe2bd },
  { name: 'Hamal', ra: 2.1195, dec: 23.4624, magnitude: 2.0, color: 0xffc98c },
  { name: 'Sheratan', ra: 1.9107, dec: 20.8080, magnitude: 2.6, color: 0xd7e5ff },
  { name: 'Acubens', ra: 8.9748, dec: 11.8577, magnitude: 4.3, color: 0xd7e5ff },
  { name: 'Asellus Borealis', ra: 8.2753, dec: 21.4686, magnitude: 4.7, color: 0xd7e5ff },
  { name: 'Asellus Australis', ra: 8.7448, dec: 18.1543, magnitude: 3.9, color: 0xffe2bd },
  { name: 'Porrima', ra: 12.6943, dec: -1.4494, magnitude: 2.7, color: 0xd7e5ff },
  { name: 'Vindemiatrix', ra: 13.0363, dec: 10.9591, magnitude: 2.8, color: 0xffe2bd },
  { name: 'Fumalsamakah', ra: 23.6658, dec: -5.2458, magnitude: 4.5, color: 0xbdd7ff },
  { name: 'Zubenelgenubi', ra: 14.8479, dec: -16.0418, magnitude: 2.8, color: 0xffe2bd },
  { name: 'Zubeneschamali', ra: 15.2834, dec: -9.3829, magnitude: 2.6, color: 0xbdd7ff },
  { name: 'Shaula', ra: 17.5601, dec: -37.1038, magnitude: 1.6, color: 0xbdd7ff },
  { name: 'Kaus Australis', ra: 18.4029, dec: -34.3846, magnitude: 1.8, color: 0xbdd7ff },
  { name: 'Nunki', ra: 18.9211, dec: -26.2967, magnitude: 2.0, color: 0xbdd7ff },
  { name: 'Dabih', ra: 20.3502, dec: -14.7814, magnitude: 3.1, color: 0xffd9aa },
  { name: 'Deneb Algedi', ra: 21.7840, dec: -16.1273, magnitude: 2.8, color: 0xd7e5ff },
  { name: 'Sadalmelik', ra: 22.0964, dec: -0.3198, magnitude: 3.0, color: 0xffd9aa },
  { name: 'Sadalsuud', ra: 21.5259, dec: -5.5712, magnitude: 2.9, color: 0xffd9aa },
  { name: 'Alrescha', ra: 2.0341, dec: 2.7638, magnitude: 3.8, color: 0xffe2bd },
  { name: 'Sabik', ra: 17.1729, dec: -15.7249, magnitude: 2.4, color: 0xd7e5ff },
  { name: 'Almach', ra: 2.0650, dec: 42.3297, magnitude: 2.1, color: 0xffc98c },
  { name: 'Mirach', ra: 1.1622, dec: 35.6206, magnitude: 2.1, color: 0xffc98c },
  { name: 'Muphrid', ra: 13.9114, dec: 18.3977, magnitude: 2.7, color: 0xffe2bd },
  { name: 'Zosma', ra: 11.2351, dec: 20.5237, magnitude: 2.6, color: 0xd7e5ff },
  { name: 'Chertan', ra: 11.2373, dec: 15.4296, magnitude: 3.3, color: 0xd7e5ff },
  { name: 'Kraz', ra: 12.5731, dec: -23.3968, magnitude: 3.7, color: 0xffd9aa },
  { name: 'Gienah', ra: 12.2634, dec: -17.5419, magnitude: 2.6, color: 0xbdd7ff },
  { name: 'Dschubba', ra: 16.0056, dec: -22.6217, magnitude: 2.3, color: 0xbdd7ff },
  { name: 'Sargas', ra: 17.6219, dec: -42.9978, magnitude: 1.9, color: 0xffe2bd },
  { name: 'Lesath', ra: 17.5127, dec: -37.2958, magnitude: 2.7, color: 0xbdd7ff },
  { name: 'Ascella', ra: 19.0435, dec: -29.8801, magnitude: 2.6, color: 0xd7e5ff },
  { name: 'Alnasl', ra: 18.0968, dec: -30.4241, magnitude: 3.0, color: 0xffd9aa },
  { name: 'Nashira', ra: 21.6682, dec: -16.6623, magnitude: 3.7, color: 0xd7e5ff },
  { name: 'Algedi', ra: 20.2941, dec: -12.5082, magnitude: 3.6, color: 0xffd9aa },
  { name: 'Skat', ra: 22.9108, dec: -15.8208, magnitude: 3.3, color: 0xd7e5ff },
  { name: 'Ancha', ra: 22.2806, dec: -7.7833, magnitude: 4.2, color: 0xffd9aa },
  { name: 'Gamma Piscium', ra: 23.2861, dec: 3.2823, magnitude: 3.7, color: 0xffd9aa },
  { name: 'Iota Piscium', ra: 23.6658, dec: 5.6263, magnitude: 4.1, color: 0xd7e5ff },
  { name: 'Yed Prior', ra: 16.2391, dec: -3.6943, magnitude: 2.7, color: 0xffd9aa },
  { name: 'Yed Posterior', ra: 16.3054, dec: -4.6925, magnitude: 3.2, color: 0xd7e5ff },
  { name: 'Cebalrai', ra: 17.7245, dec: 4.5673, magnitude: 2.8, color: 0xffd9aa },
  { name: 'Marfik', ra: 16.5152, dec: 1.9839, magnitude: 3.8, color: 0xd7e5ff },
  { name: 'Ain', ra: 4.4769, dec: 19.1804, magnitude: 3.5, color: 0xffd9aa },
  { name: 'Alcyone', ra: 3.7914, dec: 24.1051, magnitude: 2.9, color: 0xbdd7ff },
  { name: 'Electra', ra: 3.7479, dec: 24.1133, magnitude: 3.7, color: 0xbdd7ff },
  { name: 'Merope', ra: 3.7638, dec: 23.9484, magnitude: 4.2, color: 0xbdd7ff },
  { name: 'Maia', ra: 3.7638, dec: 24.3678, magnitude: 3.9, color: 0xbdd7ff },
  { name: 'Celaeno', ra: 3.7471, dec: 24.2894, magnitude: 5.4, color: 0xbdd7ff },
  { name: 'Taygeta', ra: 3.7532, dec: 24.4673, magnitude: 4.3, color: 0xbdd7ff },
  { name: 'Mesarthim', ra: 1.8922, dec: 19.2939, magnitude: 3.9, color: 0xd7e5ff },
  { name: 'Wasat', ra: 7.3354, dec: 21.9823, magnitude: 3.5, color: 0xd7e5ff },
  { name: 'Mebsuta', ra: 6.7322, dec: 25.1311, magnitude: 3.1, color: 0xffe2bd },
  { name: 'Iota Cancri', ra: 8.7783, dec: 28.7600, magnitude: 4.0, color: 0xffd9aa },
  { name: 'Algieba', ra: 10.3329, dec: 19.8415, magnitude: 2.0, color: 0xffd9aa },
  { name: 'Zavijava', ra: 11.8449, dec: 1.7647, magnitude: 3.6, color: 0xd7e5ff },
  { name: 'Heze', ra: 13.5782, dec: -0.5958, magnitude: 3.4, color: 0xd7e5ff },
  { name: 'Brachium', ra: 15.0678, dec: -25.2819, magnitude: 3.9, color: 0xffd9aa },
  { name: 'Kaus Media', ra: 18.3499, dec: -29.8281, magnitude: 2.7, color: 0xffd9aa },
  { name: 'Kaus Borealis', ra: 18.4662, dec: -25.4217, magnitude: 2.8, color: 0xffd9aa },
  { name: 'Omega Capricorni', ra: 20.8637, dec: -26.9191, magnitude: 4.1, color: 0xffd9aa },
  { name: 'Sadachbia', ra: 22.3609, dec: -1.3873, magnitude: 3.8, color: 0xd7e5ff }
]



/**
 * Add a faint Milky Way band and a broad population of dimmer naked-eye stars.
 * Galactic coordinates are rotated into the J2000 equatorial frame.
 * @type {typeof brightStars}
 */
const proceduralStars = []
let seed = 0x51a7d
function random() {
  seed = (1664525 * seed + 1013904223) >>> 0
  return seed / 4294967296
}

for (let i = 0; i < 260; i++) {
  const longitude = random() * Math.PI * 2
  const inMilkyWay = random() < 0.78
  const latitude = inMilkyWay
    ? (random() + random() + random() + random() - 2) * 0.16
    : Math.asin(random() * 2 - 1)
  const cosLatitude = Math.cos(latitude)
  const x = cosLatitude * Math.cos(longitude)
  const y = cosLatitude * Math.sin(longitude)
  const z = Math.sin(latitude)

  // IAU Galactic-to-equatorial rotation matrix (J2000).
  const equatorialX = -0.0548755604 * x - 0.8734370902 * y - 0.4838350155 * z
  const equatorialY = 0.4941094279 * x - 0.4448296300 * y + 0.7469822445 * z
  const equatorialZ = -0.8676661490 * x + 0.1980763734 * y + 0.4559837762 * z
  const ra = (Math.atan2(equatorialY, equatorialX) * 12 / Math.PI + 24) % 24
  const dec = Math.asin(Math.max(-1, Math.min(1, equatorialZ))) * 180 / Math.PI
  const cool = random() < 0.58
  proceduralStars.push({
    name: `Field star ${i + 1}`,
    ra,
    dec,
    magnitude: 2.4 + random() * 3.1,
    color: cool ? 0xbfd7ff : 0xffdfbd
  })
}

/**
 * Approximate geocentric equatorial coordinates for the Moon.
 * A compact orbital model is sufficient for a natural-looking sky placement.
 * @param {Date} date
 * @returns {{ra:number, dec:number, distanceEarthRadii:number}}
 */
function moonEquatorialCoordinates(date) {
  const jd = date.getTime() / 86400000 + 2440587.5
  const days = jd - 2451543.5
  const radians = Math.PI / 180
  const node = (125.1228 - 0.0529538083 * days) * radians
  const inclination = 5.1454 * radians
  const periapsis = (318.0634 + 0.1643573223 * days) * radians
  const eccentricity = 0.0549
  const meanAnomaly = (115.3654 + 13.0649929509 * days) * radians
  const eccentricAnomaly = meanAnomaly
    + eccentricity * Math.sin(meanAnomaly) * (1 + eccentricity * Math.cos(meanAnomaly))
  const x = Math.cos(eccentricAnomaly) - eccentricity
  const y = Math.sqrt(1 - eccentricity * eccentricity) * Math.sin(eccentricAnomaly)
  const trueAnomaly = Math.atan2(y, x)
  const distance = Math.sqrt(x * x + y * y)
  const longitude = trueAnomaly + periapsis
  const eclipticX = distance * (
    Math.cos(node) * Math.cos(longitude)
    - Math.sin(node) * Math.sin(longitude) * Math.cos(inclination)
  )
  const eclipticY = distance * (
    Math.sin(node) * Math.cos(longitude)
    + Math.cos(node) * Math.sin(longitude) * Math.cos(inclination)
  )
  const eclipticZ = distance * Math.sin(longitude) * Math.sin(inclination)
  const obliquity = 23.4393 * radians
  const equatorialY = eclipticY * Math.cos(obliquity) - eclipticZ * Math.sin(obliquity)
  const equatorialZ = eclipticY * Math.sin(obliquity) + eclipticZ * Math.cos(obliquity)
  return {
    ra: (Math.atan2(equatorialY, eclipticX) * 12 / Math.PI + 24) % 24,
    dec: Math.atan2(equatorialZ, Math.hypot(eclipticX, equatorialY)) / radians,
    distanceEarthRadii: distance * 60.2666
  }
}

/**
 * Approximate the Sun's geocentric equatorial direction and distance.
 * @param {Date} date
 * @returns {{ra:number, dec:number, distanceEarthRadii:number}}
 */
function sunEquatorialCoordinates(date) {
  const jd = date.getTime() / 86400000 + 2440587.5
  const days = jd - 2451545
  const radians = Math.PI / 180
  const meanLongitude = (280.460 + 0.9856474 * days) * radians
  const meanAnomaly = (357.528 + 0.9856003 * days) * radians
  const longitude = meanLongitude
    + (1.915 * Math.sin(meanAnomaly) + 0.020 * Math.sin(2 * meanAnomaly)) * radians
  const obliquity = 23.4393 * radians
  const x = Math.cos(longitude)
  const y = Math.sin(longitude) * Math.cos(obliquity)
  const z = Math.sin(longitude) * Math.sin(obliquity)
  const distanceAu = 1.00014 - 0.01671 * Math.cos(meanAnomaly)
    - 0.00014 * Math.cos(2 * meanAnomaly)
  return {
    ra: (Math.atan2(y, x) * 12 / Math.PI + 24) % 24,
    dec: Math.atan2(z, Math.hypot(x, y)) / radians,
    distanceEarthRadii: distanceAu * 23454.8
  }
}

/**
 * Calculate local mean sidereal time in hours.
 * @param {Date} date
 * @param {number} longitudeDegrees
 * @returns {number}
 */
function localSiderealTime(date, longitudeDegrees) {
  const jd = date.getTime() / 86400000 + 2440587.5
  const centuries = (jd - 2451545) / 36525
  const gmst = 280.46061837 + 360.98564736629 * (jd - 2451545)
    + .000387933 * centuries * centuries
    - centuries * centuries * centuries / 38710000
  return ((gmst + longitudeDegrees) % 360 + 360) % 360 / 15
}

/**
 * Convert an equatorial J2000 star position to local east/up/north coordinates.
 * @param {number} raHours
 * @param {number} decDegrees
 * @param {number} latitudeDegrees
 * @param {number} siderealHours
 * @returns {THREE.Vector3}
 */
function equatorialToLocal(raHours, decDegrees, latitudeDegrees, siderealHours) {
  const radians = Math.PI / 180
  const hourAngle = (siderealHours - raHours) * 15 * radians
  const declination = decDegrees * radians
  const latitude = latitudeDegrees * radians
  const east = -Math.cos(declination) * Math.sin(hourAngle)
  const north = Math.sin(declination) * Math.cos(latitude)
    - Math.cos(declination) * Math.cos(hourAngle) * Math.sin(latitude)
  const up = Math.sin(declination) * Math.sin(latitude)
    + Math.cos(declination) * Math.cos(hourAngle) * Math.cos(latitude)
  return new THREE.Vector3(east, up, -north)
}

/**
 * Deterministic, soft-edged cloud texture for an individual nebula.
 * The layered value noise keeps the sky fully offline and avoids flat discs.
 * @param {number[]} tint RGB colour components in the 0-255 range.
 * @param {number} seed
 */
function makeNebulaTexture(tint, seed) {
  const size = 192
  const canvas = document.createElement('canvas')
  canvas.width = size
  canvas.height = size
  const context = canvas.getContext('2d')
  if (!context) return new THREE.Texture()

  const image = context.createImageData(size, size)

  /**
   * @param {number} x
   * @param {number} y
   */
  const hash = (x, y) => {
    const value = Math.sin(x * 127.1 + y * 311.7 + seed * 74.7) * 43758.5453
    return value - Math.floor(value)
  }
  /**
   * @param {number} x
   * @param {number} y
   * @param {number} scale
   */
  const smoothNoise = (x, y, scale) => {
    const px = x * scale
    const py = y * scale
    const ix = Math.floor(px)
    const iy = Math.floor(py)
    const fx = px - ix
    const fy = py - iy
    const sx = fx * fx * (3 - 2 * fx)
    const sy = fy * fy * (3 - 2 * fy)
    const a = hash(ix, iy)
    const b = hash(ix + 1, iy)
    const c = hash(ix, iy + 1)
    const d = hash(ix + 1, iy + 1)
    const top = a + (b - a) * sx
    const bottom = c + (d - c) * sx
    return top + (bottom - top) * sy
  }

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const u = (x / (size - 1)) * 2 - 1
      const v = (y / (size - 1)) * 2 - 1
      const warpX = (smoothNoise(u + 2.4, v - 1.7, 3) - 0.5) * 0.24
      const warpY = (smoothNoise(u - 3.1, v + 2.2, 3) - 0.5) * 0.24
      const px = u + warpX
      const py = v + warpY
      const radius = Math.sqrt(px * px * 0.82 + py * py * 1.18)
      const edgeNoise = smoothNoise(u + 4.1, v - 2.8, 5)
      const edge = 1 - Math.min(1, Math.max(0, (radius - 0.48 - edgeNoise * 0.18) / 0.58))
      const broad = smoothNoise(u + 0.7, v + 1.3, 4)
      const medium = smoothNoise(u - 2.1, v + 3.7, 9)
      const fine = smoothNoise(u + 5.2, v - 4.4, 19)
      const clouds = broad * 0.46 + medium * 0.34 + fine * 0.20
      const filaments = Math.max(0, (clouds - 0.30) / 0.70)
      const core = Math.exp(-radius * radius * 2.2)
      const density = edge * (0.12 + filaments * 0.88) * (0.55 + core * 0.45)
      const dust = smoothNoise(u + 8.3, v - 6.1, 13)
      const brightness = 0.42 + clouds * 0.72
      const alpha = Math.min(0.72, density * (0.25 + core * 0.42))
      const index = (y * size + x) * 4
      const dustShade = dust < 0.28 ? 0.62 : 1
      image.data[index] = Math.min(255, tint[0] * brightness * dustShade)
      image.data[index + 1] = Math.min(255, tint[1] * brightness * dustShade)
      image.data[index + 2] = Math.min(255, tint[2] * brightness * dustShade)
      image.data[index + 3] = Math.round(alpha * 255)
    }
  }

  context.putImageData(image, 0, 0)
  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  texture.needsUpdate = true
  return texture
}

/**
 * Bright, recognizable nebulae and reflection-cloud regions.
 * Coordinates are approximate J2000 right ascension (hours) and declination.
 */
const nebulae = [
  { name: 'Orion Nebula', ra: 5.588, dec: -5.39, width: 1.15, height: 0.85, tint: [205, 132, 160], seed: 11 },
  { name: 'Pleiades Reflection Nebula', ra: 3.79, dec: 24.12, width: 2.15, height: 1.35, tint: [112, 160, 220], seed: 23 },
  { name: 'Lagoon Nebula', ra: 18.06, dec: -24.38, width: 1.55, height: 1.05, tint: [220, 126, 116], seed: 37 },
  { name: 'Eagle Nebula', ra: 18.31, dec: -13.8, width: 1.15, height: 0.9, tint: [204, 139, 112], seed: 41 },
  { name: 'Carina Nebula', ra: 10.75, dec: -59.87, width: 2.0, height: 1.45, tint: [216, 145, 165], seed: 53 },
  { name: 'North America Nebula', ra: 20.97, dec: 44.5, width: 2.0, height: 1.35, tint: [112, 158, 204], seed: 67 },
  { name: 'Rosette Nebula', ra: 6.53, dec: 5.0, width: 1.35, height: 1.15, tint: [205, 116, 128], seed: 79 }
]

/**
 * Create an offline-first local sky view. The catalogue is a bright-star
 * starter sample; constellation lines and labels are intentionally separate.
 * @param {typeof import('three')} THREE
 * @param {{latitude:number, longitude:number, date?:Date}} observer
 */
export function createEarthSky(THREE, observer) {
  const group = new THREE.Group()
  group.name = 'Earth horizon'
  const celestialGroup = new THREE.Group()
  celestialGroup.name = 'Shared celestial sky'
  const radius = 85
  const geometry = new THREE.BufferGeometry()
  const constellationGroup = new THREE.Group()
  constellationGroup.name = 'Constellation overlay'
  constellationGroup.visible = false
  celestialGroup.add(constellationGroup)
  const nebulaGroup = new THREE.Group()
  nebulaGroup.name = 'Nebulae and interstellar clouds'
  celestialGroup.add(nebulaGroup)
  const nebulaSprites = nebulae.map(nebula => {
    const texture = makeNebulaTexture(nebula.tint, nebula.seed)
    const sprite = new THREE.Sprite(new THREE.SpriteMaterial({
      map: texture,
      transparent: true,
      opacity: 0.58,
      depthWrite: false,
      blending: THREE.NormalBlending,
      toneMapped: false
    }))
    sprite.scale.set(
      2 * radius * Math.tan(nebula.width * Math.PI / 360),
      2 * radius * Math.tan(nebula.height * Math.PI / 360),
      1
    )
    sprite.renderOrder = 1.5
    sprite.userData.nebula = nebula.name
    nebulaGroup.add(sprite)
    const label = makeNebulaLabel(nebula.name)
    label.visible = false
    label.renderOrder = 1.8
    nebulaGroup.add(label)
    return { nebula, sprite, label }
  })
  let starCount = 0
  let showNebulaNames = false
  let showMoon = true
  /** @type {THREE.Vector3 | null} */
  let storyMoonDirection = null
  let currentObserver = observer

  // The Moon is a real sky object, positioned from a lightweight orbital model.
  const moonCanvas = document.createElement('canvas')
  moonCanvas.width = 256
  moonCanvas.height = 128
  const moonContext = moonCanvas.getContext('2d')
  if (moonContext) {
    const moonGradient = moonContext.createLinearGradient(0, 0, 0, 128)
    moonGradient.addColorStop(0, '#d7d4ca')
    moonGradient.addColorStop(.5, '#a9a69d')
    moonGradient.addColorStop(1, '#77766f')
    moonContext.fillStyle = moonGradient
    moonContext.fillRect(0, 0, 256, 128)
    let moonSeed = 0x6d6f6f
    const moonRandom = () => {
      moonSeed = (1664525 * moonSeed + 1013904223) >>> 0
      return moonSeed / 4294967296
    }
    for (let index = 0; index < 190; index++) {
      const x = moonRandom() * 256
      const y = moonRandom() * 128
      const radius = 1 + moonRandom() * 5
      moonContext.fillStyle = moonRandom() > .5
        ? 'rgba(45, 45, 43, .18)'
        : 'rgba(245, 242, 229, .18)'
      moonContext.beginPath()
      moonContext.arc(x, y, radius, 0, Math.PI * 2)
      moonContext.fill()
    }
  }
  const moonTexture = new THREE.CanvasTexture(moonCanvas)
  moonTexture.colorSpace = THREE.SRGBColorSpace
  const moonMaterial = new THREE.ShaderMaterial({
    uniforms: {
      uMap: { value: moonTexture },
      uLightDirection: { value: new THREE.Vector3(1, 0, 0) }
    },
    vertexShader: `
      varying vec2 vUv;
      varying vec3 vWorldNormal;
      void main() {
        vUv = uv;
        vWorldNormal = normalize(mat3(modelMatrix) * normal);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform sampler2D uMap;
      uniform vec3 uLightDirection;
      varying vec2 vUv;
      varying vec3 vWorldNormal;
      void main() {
        vec3 surface = texture2D(uMap, vUv).rgb;
        float diffuse = max(dot(normalize(vWorldNormal), normalize(uLightDirection)), 0.0);
        float illumination = 0.10 + diffuse * 0.90;
        gl_FragColor = vec4(surface * illumination, 1.0);
      }
    `,
    depthWrite: false,
    depthTest: false,
    toneMapped: false
  })
  const moon = new THREE.Mesh(new THREE.SphereGeometry(.37, 32, 24), moonMaterial)
  moon.name = 'Moon'
  moon.visible = false
  moon.renderOrder = 3
  celestialGroup.add(moon)

  const moonLabelCanvas = document.createElement('canvas')
  moonLabelCanvas.width = 256
  moonLabelCanvas.height = 64
  const moonLabelContext = moonLabelCanvas.getContext('2d')
  if (moonLabelContext) {
    moonLabelContext.font = 'bold 38px sans-serif'
    moonLabelContext.textAlign = 'center'
    moonLabelContext.textBaseline = 'middle'
    moonLabelContext.fillStyle = '#ffd45f'
    moonLabelContext.shadowColor = 'rgba(255, 190, 55, .8)'
    moonLabelContext.shadowBlur = 12
    moonLabelContext.fillText('MOON', 128, 32)
  }
  const moonLabelTexture = new THREE.CanvasTexture(moonLabelCanvas)
  const moonLabel = new THREE.Sprite(new THREE.SpriteMaterial({
    map: moonLabelTexture,
    transparent: true,
    depthWrite: false,
    depthTest: false,
    toneMapped: false
  }))
  moonLabel.name = 'Story-only Moon label'
  moonLabel.scale.set(4.8, 1.2, 1)
  moonLabel.visible = false
  moonLabel.renderOrder = 4
  celestialGroup.add(moonLabel)

  // Tutorial-only landmarks for the lunar surface: Earth and the Sun share
  // the same restrained golden typography as the Moon label in the Earth sky.
  const moonSurfaceStoryLabels = new THREE.Group()
  moonSurfaceStoryLabels.name = 'Story-only Earth and Sun labels'
  moonSurfaceStoryLabels.visible = false
  celestialGroup.add(moonSurfaceStoryLabels)

  /**
   * @param {string} name
   * @returns {THREE.Sprite}
   */
  function makeMoonSurfaceStoryLabel(name) {
    const canvas = document.createElement('canvas')
    canvas.width = 320
    canvas.height = 80
    const context = canvas.getContext('2d')
    if (context) {
      context.font = 'bold 38px sans-serif'
      context.textAlign = 'center'
      context.textBaseline = 'middle'
      context.fillStyle = '#ffd45f'
      context.shadowColor = 'rgba(255, 190, 55, .8)'
      context.shadowBlur = 12
      context.fillText(name.toUpperCase(), 160, 40)
    }
    const texture = new THREE.CanvasTexture(canvas)
    const sprite = new THREE.Sprite(new THREE.SpriteMaterial({
      map: texture,
      transparent: true,
      depthWrite: false,
      depthTest: false,
      toneMapped: false
    }))
    sprite.scale.set(5.6, 1.4, 1)
    sprite.renderOrder = 4
    return sprite
  }

  const earthSurfaceLabel = makeMoonSurfaceStoryLabel('EARTH')
  earthSurfaceLabel.position.set(-15, 8, -82)
  moonSurfaceStoryLabels.add(earthSurfaceLabel)
  const sunSurfaceLabel = makeMoonSurfaceStoryLabel('SUN')
  sunSurfaceLabel.position.set(15, 8, -82)
  moonSurfaceStoryLabels.add(sunSurfaceLabel)

  /**
   * Place the tutorial labels using geocentric equatorial vectors translated
   * to the Moon's viewpoint, then expressed in the same local-sky frame as the
   * star field. Earth and Sun are not assumed to be opposite one another.
   * @param {THREE.Vector3} sunDirection
   * @param {THREE.Vector3} earthDirection
   */
  function updateMoonSurfaceLabelPositions(sunDirection, earthDirection) {
    const sunPosition = sunDirection.clone().normalize().multiplyScalar(radius * 1.006)
    const earthPosition = earthDirection.clone().normalize().multiplyScalar(radius * 1.006)
    sunSurfaceLabel.position.copy(sunPosition)
    earthSurfaceLabel.position.copy(earthPosition)
    sunSurfaceLabel.position.y += 0.9
    earthSurfaceLabel.position.y += 0.9
  }

  /** @param {string} name */
  function makeNebulaLabel(name) {
    const canvas = document.createElement('canvas')
    canvas.width = 512
    canvas.height = 96
    const context = canvas.getContext('2d')
    if (context) {
      context.font = '42px sans-serif'
      context.textAlign = 'center'
      context.textBaseline = 'middle'
      context.fillStyle = 'rgba(220, 235, 248, 0.92)'
      context.shadowColor = 'rgba(105, 175, 220, 0.8)'
      context.shadowBlur = 12
      context.fillText(name.toUpperCase(), 256, 48)
    }
    const texture = new THREE.CanvasTexture(canvas)
    const label = new THREE.Sprite(new THREE.SpriteMaterial({
      map: texture,
      transparent: true,
      depthWrite: false,
      opacity: 0.86,
      toneMapped: false
    }))
    label.scale.set(9.2, 1.72, 1)
    return label
  }

  /** @param {string} name */
  function makeConstellationLabel(name) {
    const canvas = document.createElement('canvas')
    canvas.width = 512
    canvas.height = 96
    const context = canvas.getContext('2d')
    if (context) {
      context.font = '42px sans-serif'
      context.textAlign = 'center'
      context.textBaseline = 'middle'
      context.fillStyle = 'rgba(220, 235, 248, 0.92)'
      context.shadowColor = 'rgba(105, 175, 220, 0.8)'
      context.shadowBlur = 12
      context.fillText(name.toUpperCase(), 256, 48)
    }
    const texture = new THREE.CanvasTexture(canvas)
    const sprite = new THREE.Sprite(new THREE.SpriteMaterial({
      map: texture, transparent: true, depthWrite: false, opacity: 0.86, toneMapped: false
    }))
    sprite.scale.set(9.2, 1.72, 1)
    return sprite
  }

  /**
   * Return the Moon's current local-sky direction and whether it is above the horizon.
   * @param {{latitude:number, longitude:number, date?:Date}} nextObserver
   * @returns {{x:number,y:number,z:number,visible:boolean}}
   */
  function getMoonDirection(nextObserver, forStory = false) {
    const date = nextObserver.date || new Date()
    const siderealHours = localSiderealTime(date, nextObserver.longitude)
    const coordinates = moonEquatorialCoordinates(date)
    const direction = equatorialToLocal(
      coordinates.ra, coordinates.dec, nextObserver.latitude, siderealHours
    )

    // A story scene must not depend on the real Moon being above the horizon.
    // When needed, gently lift its presentation position while preserving azimuth.
    if (forStory) {
      if (direction.y <= 0.015) {
        direction.y = 0.28
        direction.normalize()
      }
      // Keep the Moon's true apparent size and identify it for the story only.
      showMoon = true
      storyMoonDirection = direction.clone()
      moon.scale.setScalar(1)
      moon.visible = true
      moon.position.copy(direction.clone().multiplyScalar(radius * .992))
      moonLabel.position.copy(moon.position).add(new THREE.Vector3(0, 1.15, 0))
      moonLabel.visible = true
      const sunCoordinates = sunEquatorialCoordinates(date)
      const sunDirection = equatorialToLocal(
        sunCoordinates.ra, sunCoordinates.dec, nextObserver.latitude, siderealHours
      )
      moonMaterial.uniforms.uLightDirection.value.copy(
        sunDirection.multiplyScalar(389).sub(direction).normalize()
      )
    }

    return {
      x: direction.x,
      y: direction.y,
      z: direction.z,
      visible: direction.y > 0.015
    }
  }

  /** @param {{latitude:number, longitude:number, date?:Date}} nextObserver */
  function updateObserver(nextObserver) {
    currentObserver = nextObserver
    const date = nextObserver.date || new Date()
    const siderealHours = localSiderealTime(date, nextObserver.longitude)
    const moonCoordinates = moonEquatorialCoordinates(date)
    const sunCoordinates = sunEquatorialCoordinates(date)
    const moonDirection = equatorialToLocal(
      moonCoordinates.ra, moonCoordinates.dec, nextObserver.latitude, siderealHours
    )
    const sunDirection = equatorialToLocal(
      sunCoordinates.ra, sunCoordinates.dec, nextObserver.latitude, siderealHours
    )
    const radians = Math.PI / 180
    /** @param {{ra:number, dec:number, distanceEarthRadii:number}} coordinates */
    const toEquatorialVector = (coordinates) => {
      const rightAscension = coordinates.ra * Math.PI / 12
      const declination = coordinates.dec * radians
      const cosDeclination = Math.cos(declination)
      return new THREE.Vector3(
        cosDeclination * Math.cos(rightAscension),
        cosDeclination * Math.sin(rightAscension),
        Math.sin(declination)
      ).multiplyScalar(coordinates.distanceEarthRadii)
    }
    const moonEquatorialPosition = toEquatorialVector(moonCoordinates)
    const sunEquatorialPosition = toEquatorialVector(sunCoordinates)
    const earthFromMoonEquatorial = moonEquatorialPosition.clone().negate()
    const sunFromMoonEquatorial = sunEquatorialPosition.sub(moonEquatorialPosition)
    /** @param {THREE.Vector3} vector */
    const toLocalDirection = (vector) => {
      const ra = (Math.atan2(vector.y, vector.x) * 12 / Math.PI + 24) % 24
      const dec = Math.atan2(vector.z, Math.hypot(vector.x, vector.y)) / radians
      return equatorialToLocal(ra, dec, nextObserver.latitude, siderealHours)
    }
    updateMoonSurfaceLabelPositions(
      toLocalDirection(sunFromMoonEquatorial),
      toLocalDirection(earthFromMoonEquatorial)
    )
    moon.scale.setScalar(1)
    if (storyMoonDirection) {
      // Keep the tutorial's deliberately positioned Moon visible even when
      // the real Moon is below the horizon at the selected date and location.
      moon.visible = showMoon
      moonLabel.visible = showMoon
      moon.position.copy(storyMoonDirection.clone().multiplyScalar(radius * .992))
      moonLabel.position.copy(moon.position).add(new THREE.Vector3(0, 1.15, 0))
      moonMaterial.uniforms.uLightDirection.value.copy(
        sunDirection.clone().multiplyScalar(389).sub(storyMoonDirection).normalize()
      )
    } else {
      moonLabel.visible = false
      moon.visible = showMoon && moonDirection.y > 0.015
      if (moon.visible) {
        moon.position.copy(moonDirection.clone().multiplyScalar(radius * .992))
        moonMaterial.uniforms.uLightDirection.value.copy(
          sunDirection.clone().multiplyScalar(389).sub(moonDirection).normalize()
        )
      }
    }
    const positions = []
    const colors = []
    const sizes = []
    const visibleDirections = new Map()

    for (const { nebula, sprite, label } of nebulaSprites) {
      const direction = equatorialToLocal(
        nebula.ra, nebula.dec, nextObserver.latitude, siderealHours
      )
      // Keep the full cloud above the terrain horizon before displaying it.
      const angularMargin = Math.sin(Math.max(nebula.width, nebula.height) * Math.PI / 360)
      sprite.visible = direction.y > angularMargin + 0.025
      label.visible = showNebulaNames && sprite.visible
      if (sprite.visible) {
        sprite.position.copy(direction.clone().multiplyScalar(radius * 1.006))
        label.position.copy(direction.multiplyScalar(radius * 1.014))
        label.position.y += 0.62
      }
    }

    for (const star of constellationStars) {
      const direction = equatorialToLocal(
        star.ra, star.dec, nextObserver.latitude, siderealHours
      )
      if (direction.y > 0.015) visibleDirections.set(star.id, direction)
    }

    const catalogueStars = constellationStars
      .filter(star => !brightStars.some(bright =>
        Math.abs(bright.ra - star.ra) < 0.002
        && Math.abs(bright.dec - star.dec) < 0.02
      ))
      .map(star => ({
        name: `HR ${star.id}`,
        ra: star.ra,
        dec: star.dec,
        magnitude: star.mag,
        color: star.mag < 1.5 ? 0xffe6c8 : 0xd7e5ff
      }))

    for (const star of [...brightStars, ...catalogueStars, ...proceduralStars]) {
      const direction = equatorialToLocal(star.ra, star.dec, nextObserver.latitude, siderealHours)
      if (direction.y <= 0.015) continue
      const visualSize = Math.max(1.1, 5.2 - star.magnitude * 1.05)
      positions.push(direction.x * radius, direction.y * radius, direction.z * radius)
      const color = new THREE.Color(star.color)
      colors.push(color.r, color.g, color.b)
      sizes.push(visualSize)
    }

    geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3))
    geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3))
    geometry.setAttribute('size', new THREE.Float32BufferAttribute(sizes, 1))
    geometry.computeBoundingSphere()
    starCount = positions.length / 3

    for (const child of constellationGroup.children) {
      if (child instanceof THREE.LineSegments) {
        child.geometry.dispose()
        child.material.dispose()
      } else if (child instanceof THREE.Sprite) {
        child.material.map?.dispose()
        child.material.dispose()
      }
    }
    constellationGroup.clear()

    const linePositions = []
    for (const constellation of constellationFigures) {
      const visibleMembers = []
      for (const [from, to] of constellation.edges) {
        const a = visibleDirections.get(from)
        const b = visibleDirections.get(to)
        if (!a || !b || from === to) continue
        linePositions.push(a.x * radius, a.y * radius, a.z * radius)
        linePositions.push(b.x * radius, b.y * radius, b.z * radius)
        visibleMembers.push(a, b)
      }
      if (visibleMembers.length) {
        const centre = visibleMembers.reduce((sum, point) => sum.add(point), new THREE.Vector3())
          .multiplyScalar(1 / visibleMembers.length)
        const label = makeConstellationLabel(constellation.name)
        label.position.copy(centre.multiplyScalar(radius * 1.08))
        constellationGroup.add(label)
      }
    }
    if (linePositions.length) {
      const lineGeometry = new THREE.BufferGeometry()
      lineGeometry.setAttribute('position', new THREE.Float32BufferAttribute(linePositions, 3))
      const lineMaterial = new THREE.LineBasicMaterial({
        color: 0x8eabc2, transparent: true, opacity: 0.34, depthWrite: false
      })
      constellationGroup.add(new THREE.LineSegments(lineGeometry, lineMaterial))
    }
  }
  updateObserver(observer)
  const material = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    vertexColors: true,
    uniforms: { pixelRatio: { value: Math.min(window.devicePixelRatio || 1, 2) } },
    vertexShader: `
      attribute float size;
      varying vec3 vColor;
      uniform float pixelRatio;
      void main() {
        vColor = color;
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        gl_PointSize = clamp(size * pixelRatio, 1.5, 9.0);
        gl_Position = projectionMatrix * mvPosition;
      }
    `,
    fragmentShader: `
      varying vec3 vColor;
      void main() {
        vec2 p = gl_PointCoord - vec2(0.5);
        float r = length(p) * 2.0;
        if (r > 1.0) discard;
        float core = 1.0 - smoothstep(0.0, 0.38, r);
        float halo = 1.0 - smoothstep(0.12, 1.0, r);
        gl_FragColor = vec4(vColor * (0.8 + core * 0.8), core * 0.9 + halo * 0.28);
      }
    `
  })
  // A thin atmospheric shell softens the transition between the ground and
  // the night sky. It is deliberately broad and low-contrast rather than a
  // bright, geometrically perfect ring.
  const atmosphere = new THREE.Mesh(
    new THREE.SphereGeometry(radius * 1.003, 64, 32, 0, Math.PI * 2, 0, Math.PI / 2),
    new THREE.ShaderMaterial({
      side: THREE.BackSide,
      transparent: true,
      depthWrite: false,
      vertexShader: `
        varying float vHeight;
        void main() {
          vHeight = normalize(position).y;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        varying float vHeight;
        void main() {
          float horizon = 1.0 - smoothstep(0.015, 0.34, vHeight);
          float haze = pow(horizon, 2.0);
          float upperVeil = (1.0 - smoothstep(0.0, 0.9, vHeight)) * 0.018;
          vec3 horizonColor = vec3(0.20, 0.34, 0.46);
          vec3 zenithColor = vec3(0.035, 0.075, 0.13);
          vec3 color = mix(zenithColor, horizonColor, haze);
          float alpha = 0.17 * haze + upperVeil;
          gl_FragColor = vec4(color, alpha);
        }
      `
    })
  )
  atmosphere.renderOrder = 1
  group.add(atmosphere)

  const stars = new THREE.Points(geometry, material)
  stars.frustumCulled = false
  stars.renderOrder = 2
  celestialGroup.add(stars)

  const horizon = new THREE.Mesh(
    new THREE.SphereGeometry(radius * .999, 48, 24, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2),
    new THREE.ShaderMaterial({
      side: THREE.BackSide,
      uniforms: { uTime: { value: 0 } },
      vertexShader: `
        varying vec2 vUv;
        varying vec3 vGroundPosition;
        void main() {
          vUv = uv;
          vGroundPosition = position;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        varying vec2 vUv;
        varying vec3 vGroundPosition;
        uniform float uTime;

        float hash(vec2 p) {
          return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
        }

        float grassBlade(vec2 uv, vec2 cell, float seedOffset) {
          float seed = hash(cell + seedOffset);
          float rootX = 0.12 + hash(cell + seedOffset + 3.7) * 0.76;
          float rootY = 0.015 + hash(cell + seedOffset + 6.2) * 0.12;
          float height = 0.42 + seed * 0.52;
          float lean = (hash(cell + seedOffset + 8.1) - 0.5) * 0.34;
          float phase = cell.x * 0.11 + cell.y * 0.07 + seed * 6.283;
          float breeze = sin(uTime * 0.9 + phase) * 0.20
            + sin(uTime * 0.47 + phase * 0.43) * 0.08;
          float along = uv.y - rootY;
          float across = uv.x - rootX;
          float bend = (lean + breeze) * along * along;
          float width = mix(0.052, 0.012, clamp(along / height, 0.0, 1.0));
          float blade = 1.0 - smoothstep(width, width + 0.014, abs(across - bend));
          float vertical = smoothstep(0.0, 0.045, along)
            * (1.0 - smoothstep(height - 0.07, height, along));
          return blade * vertical;
        }
        void main() {
          vec3 p = vGroundPosition * 0.19;
          float broad = sin(p.x * 0.7 + p.z * 0.31) * cos(p.z * 0.55 - p.y * 0.4);
          float fine = hash(floor(vUv * vec2(180.0, 90.0)));
          float variation = broad * 0.5 + fine * 0.5;

          // Keep the terrain visibly distinct from the night sky.
          vec3 ground = mix(
            vec3(0.012, 0.030, 0.016),
            vec3(0.030, 0.066, 0.034),
            clamp(variation * 0.5 + 0.5, 0.0, 1.0)
          );

          // Return to the proven UV-space blade layout, with randomized
          // roots, heights and lean to avoid visible rows.
          vec2 field = vUv * vec2(220.0, 110.0);
          vec2 cell = floor(field);
          vec2 local = fract(field);
          float blades = max(
            grassBlade(local, cell, 0.0),
            max(
              grassBlade(local, cell, 17.3),
              grassBlade(local, cell, 39.1)
            )
          );
          float fineVariation = hash(cell + 5.2);
          vec3 bladeColor = mix(
            vec3(0.035, 0.085, 0.040),
            vec3(0.105, 0.175, 0.072),
            fineVariation
          );
          ground = mix(ground, bladeColor, blades * 0.94);
          gl_FragColor = vec4(ground, 1.0);
        }
      `
    })
  )
  horizon.position.y = -0.15
  group.add(horizon)

  /** @param {number} time */
  const update = (time) => {
    horizon.material.uniforms.uTime.value = time
  }

  /** @param {boolean} visible */
  function setConstellationsVisible(visible) {
    constellationGroup.visible = Boolean(visible)
  }

  /** @param {boolean} visible */
  function setNebulaNamesVisible(visible) {
    showNebulaNames = Boolean(visible)
    for (const { sprite, label } of nebulaSprites) {
      label.visible = showNebulaNames && sprite.visible
    }
  }

  /** @param {boolean} visible */
  function setMoonVisible(visible) {
    storyMoonDirection = null
    showMoon = Boolean(visible)
    if (visible) moonSurfaceStoryLabels.visible = false
    if (showMoon) {
      updateObserver(currentObserver)
    } else {
      moon.visible = false
      moonLabel.visible = false
    }
  }

  /**
   * Return currently visible constellations and nebulae as local sky directions.
   * @param {{latitude:number, longitude:number, date?:Date}} nextObserver
   * @returns {{name:string, type:string, direction:{x:number,y:number,z:number}, description:string}[]}
   */
  function getFocusTargets(nextObserver) {
    const date = nextObserver.date || new Date()
    const siderealHours = localSiderealTime(date, nextObserver.longitude)
    const targets = []

    for (const constellation of constellationFigures) {
      const memberIds = new Set(constellation.edges.flat())
      const directions = []
      for (const id of memberIds) {
        const star = constellationStars.find(item => item.id === id)
        if (!star) continue
        directions.push(equatorialToLocal(
          star.ra, star.dec, nextObserver.latitude, siderealHours
        ))
      }
      if (!directions.length) continue
      const centre = directions.reduce(
        (sum, direction) => sum.add(direction),
        new THREE.Vector3()
      ).normalize()
      if (centre.y <= 0.015) continue
      targets.push({
        name: constellation.name,
        type: 'constellation',
        direction: { x: centre.x, y: centre.y, z: centre.z },
        description: `Traditional star pattern in the constellation of ${constellation.name}.`
      })
    }

    for (const nebula of nebulae) {
      const direction = equatorialToLocal(
        nebula.ra, nebula.dec, nextObserver.latitude, siderealHours
      )
      if (direction.y <= 0.015) continue
      targets.push({
        name: nebula.name,
        type: 'nebula',
        direction: { x: direction.x, y: direction.y, z: direction.z },
        description: `A diffuse interstellar cloud in the direction of ${nebula.name}.`
      })
    }
    return targets.sort((a, b) => a.name.localeCompare(b.name))
  }

  return {
    group,
    celestialGroup,
    updateObserver,
    update,
    setConstellationsVisible,
    setNebulaNamesVisible,
    setMoonVisible,
    /** @param {{earth:string, sun:string} | null} names */
    setMoonSurfaceLabels(names) {
      moonSurfaceStoryLabels.visible = Boolean(names)
      if (names) {
        earthSurfaceLabel.material.map?.dispose()
        sunSurfaceLabel.material.map?.dispose()
        /**
         * @param {THREE.Sprite} sprite
         * @param {string} name
         */
        const updateLabel = (sprite, name) => {
          const canvas = document.createElement('canvas')
          canvas.width = 320
          canvas.height = 80
          const context = canvas.getContext('2d')
          if (context) {
            context.font = 'bold 38px sans-serif'
            context.textAlign = 'center'
            context.textBaseline = 'middle'
            context.fillStyle = '#ffd45f'
            context.shadowColor = 'rgba(255, 190, 55, .8)'
            context.shadowBlur = 12
            context.fillText(name.toUpperCase(), 160, 40)
          }
          const texture = new THREE.CanvasTexture(canvas)
          sprite.material.map = texture
          sprite.material.needsUpdate = true
        }
        updateLabel(earthSurfaceLabel, names.earth)
        updateLabel(sunSurfaceLabel, names.sun)
      }
    },
    getFocusTargets,
    getMoonDirection,
    get starCount() { return starCount }
  }
}
