// @ts-check

import * as THREE from 'three'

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
  { name: 'Menkalinan', ra: 6.3827, dec: 44.9474, magnitude: 1.9, color: 0xffe2bd }
]

/**
 * @param {Date} date
 * @param {number} longitudeDegrees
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
 * Create an offline-first local sky view. The catalogue is a bright-star
 * starter sample; constellation lines and labels are intentionally separate.
 * @param {typeof THREE} THREE
 * @param {{latitude:number, longitude:number, date?:Date}} observer
 */
export function createEarthSky(THREE, observer) {
  const group = new THREE.Group()
  group.name = 'Earth sky'
  const radius = 85
  const geometry = new THREE.BufferGeometry()
  let starCount = 0

  /** @param {{latitude:number, longitude:number, date?:Date}} nextObserver */
  function updateObserver(nextObserver) {
    const date = nextObserver.date || new Date()
    const siderealHours = localSiderealTime(date, nextObserver.longitude)
    const positions = []
    const colors = []
    const sizes = []

    for (const star of brightStars) {
      const direction = equatorialToLocal(star.ra, star.dec, nextObserver.latitude, siderealHours)
      if (direction.y <= 0.015) continue
      const visualSize = Math.max(1.3, 5.2 - star.magnitude * 1.15)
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
  const stars = new THREE.Points(geometry, material)
  stars.frustumCulled = false
  group.add(stars)

  const horizon = new THREE.Mesh(
    new THREE.SphereGeometry(radius * .999, 48, 24, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2),
    new THREE.MeshBasicMaterial({ color: 0x07121d, side: THREE.BackSide })
  )
  horizon.position.y = -0.15
  group.add(horizon)

  const horizonGlow = new THREE.Mesh(
    new THREE.TorusGeometry(radius * 1.001, .055, 5, 160),
    new THREE.MeshBasicMaterial({ color: 0x315e79, transparent: true, opacity: .48 })
  )
  horizonGlow.rotation.x = Math.PI / 2
  group.add(horizonGlow)

  return { group, updateObserver, get starCount() { return starCount } }
}
