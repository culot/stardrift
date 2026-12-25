// @ts-check

import { galactocentricFromGaiaDistance } from '../data/gaia.js'

/**
 * Reference positions are catalogue-style equatorial coordinates and
 * heliocentric distances. Cluster members are deterministic visual samples,
 * not individually catalogued stars or a dynamical simulation.
 */
/** @type {Array<{name: string, aliases: string[], type: 'globular' | 'open', ra: number, dec: number, distance: number, count: number, radius: number, colour: number, description: string}>} */
const CLUSTERS = [
  { name: 'Omega Centauri', aliases: ['omega cen', 'ngc 5139'], type: 'globular', ra: 201.697, dec: -47.476, distance: 5.2, count: 1900, radius: 0.030, colour: 0xffd9a1, description: 'Omega Centauri (NGC 5139) is the most massive known globular cluster associated with the Milky Way. Its dense, ancient stellar population is represented here by a deterministic illustrative star sample.' },
  { name: '47 Tucanae', aliases: ['47 tuc', 'ngc 104'], type: 'globular', ra: 6.023, dec: -72.081, distance: 4.5, count: 1650, radius: 0.024, colour: 0xffd5a0, description: '47 Tucanae (NGC 104) is a massive, bright globular cluster in Tucana, notable for its compact and richly populated core. The rendered members are illustrative samples.' },
  { name: 'Pleiades', aliases: ['m45', 'seven sisters'], type: 'open', ra: 56.75, dec: 24.12, distance: 0.136, count: 420, radius: 0.0042, colour: 0x9fcaff, description: 'The Pleiades (M45) is a young, nearby open cluster in Taurus, famous for its bright blue-white stars and reflection nebulosity.' },
  { name: 'Hyades', aliases: ['melotte 25'], type: 'open', ra: 67.5, dec: 15.9, distance: 0.047, count: 340, radius: 0.0038, colour: 0xffd49a, description: 'The Hyades is the nearest major open cluster to the Solar System. Its members form a broad, relatively loose stellar association in Taurus.' },
  { name: 'Beehive Cluster', aliases: ['m44', 'praesepe', 'ngc 2632'], type: 'open', ra: 130.1, dec: 19.67, distance: 0.61, count: 300, radius: 0.0055, colour: 0xffe0b0, description: 'The Beehive Cluster (M44 / NGC 2632), in Cancer, is a prominent nearby open cluster containing hundreds of stars.' },
  { name: 'Double Cluster', aliases: ['h persei', 'chi persei', 'ngc 869', 'ngc 884'], type: 'open', ra: 34.75, dec: 57.13, distance: 2.3, count: 520, radius: 0.007, colour: 0xa9caff, description: 'The Double Cluster in Perseus consists of two neighbouring rich open clusters, NGC 869 and NGC 884. They are shown here as two adjacent stellar concentrations.' },
  { name: 'Wild Duck Cluster', aliases: ['m11', 'ngc 6705'], type: 'open', ra: 282.77, dec: -6.27, distance: 1.9, count: 390, radius: 0.0055, colour: 0xffd7a4, description: 'The Wild Duck Cluster (M11 / NGC 6705) is a rich, compact open cluster in Scutum.' },
  { name: 'Jewel Box Cluster', aliases: ['ngc 4755'], type: 'open', ra: 193.4, dec: -60.37, distance: 1.95, count: 300, radius: 0.005, colour: 0xa9caff, description: 'The Jewel Box (NGC 4755) is a young, colourful open cluster in Crux, containing conspicuous blue stars and a contrasting red supergiant.' }
]

/** Deterministic pseudo-random generator for stable cluster appearance. @param {number} seed */
function randomGenerator(seed) {
  let state = seed >>> 0
  return () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0
    return state / 4294967296
  }
}

/** @param {() => number} random */
function gaussian(random) {
  const u = Math.max(1e-8, random())
  const v = random()
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v)
}

/**
 * Add a legible point-cloud representation of notable Milky Way clusters.
 * @param {typeof import('three')} THREE
 * @param {import('three').Group} parent
 * @param {(text: string) => import('three').CanvasTexture} textTexture
 * @returns {Array<{name: string, aliases: string[], type: 'globular' | 'open', position: import('three').Vector3, description: string}>}
 */
export function createStarClusters(THREE, parent, textTexture) {
  /** @type {Array<{name: string, aliases: string[], type: 'globular' | 'open', position: import('three').Vector3, description: string}>} */
  const entries = []

  for (let clusterIndex = 0; clusterIndex < CLUSTERS.length; clusterIndex++) {
    const cluster = CLUSTERS[clusterIndex]
    if (!cluster) continue

    const centre = galactocentricFromGaiaDistance(cluster.ra, cluster.dec, cluster.distance)
    const random = randomGenerator(0x51a7 + clusterIndex * 7919)
    const positions = new Float32Array(cluster.count * 3)
    const colours = new Float32Array(cluster.count * 3)
    const base = new THREE.Color(cluster.colour)

    for (let i = 0; i < cluster.count; i++) {
      // Globulars are centrally concentrated; open clusters remain looser.
      const radial = cluster.type === 'globular'
        ? Math.pow(random(), 1.65)
        : Math.pow(random(), 0.72)
      // The galactic overview spans thousands of light-years. Magnify only
      // each cluster's internal member distribution so its structure remains
      // legible at that scale; catalogue centre positions remain untouched.
      const visualScale = 3
      const spread = cluster.radius * radial * visualScale
      const x = gaussian(random) * spread * (cluster.type === 'globular' ? 0.48 : 0.72)
      const y = gaussian(random) * spread * (cluster.type === 'globular' ? 0.48 : 0.58)
      const z = gaussian(random) * spread * (cluster.type === 'globular' ? 0.48 : 0.72)
      const pairOffset = cluster.name === 'Double Cluster'
        ? (i < cluster.count / 2 ? -1 : 1) * cluster.radius * visualScale * 0.62
        : 0
      positions[i * 3] = centre.x + x + pairOffset
      positions[i * 3 + 1] = centre.y + y
      positions[i * 3 + 2] = centre.z + z

      const temperature = cluster.type === 'globular'
        ? 0.78 + random() * 0.32
        : 0.72 + random() * 0.55
      const colour = base.clone().multiplyScalar(temperature)
      colours[i * 3] = colour.r
      colours[i * 3 + 1] = colour.g
      colours[i * 3 + 2] = colour.b
    }

    const geometry = new THREE.BufferGeometry()
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    geometry.setAttribute('color', new THREE.BufferAttribute(colours, 3))

    // A soft radial sprite keeps every member visible on all WebGL devices.
    // PointsMaterial also provides reliable perspective size attenuation.
    const spriteCanvas = document.createElement('canvas')
    spriteCanvas.width = 64
    spriteCanvas.height = 64
    const spriteContext = spriteCanvas.getContext('2d')
    if (!spriteContext) throw new Error('Could not create star-cluster sprite.')
    const glow = spriteContext.createRadialGradient(32, 32, 0, 32, 32, 32)
    glow.addColorStop(0, 'rgba(255,255,255,0.96)')
    glow.addColorStop(0.07, 'rgba(255,255,255,0.78)')
    glow.addColorStop(0.17, 'rgba(255,255,255,0.20)')
    glow.addColorStop(0.29, 'rgba(255,255,255,0)')
    glow.addColorStop(1, 'rgba(255,255,255,0)')
    spriteContext.fillStyle = glow
    spriteContext.fillRect(0, 0, 64, 64)
    const spriteTexture = new THREE.CanvasTexture(spriteCanvas)
    spriteTexture.minFilter = THREE.LinearFilter
    spriteTexture.magFilter = THREE.LinearFilter

    const material = new THREE.PointsMaterial({
      size: cluster.type === 'globular' ? 0.032 : 0.016,
      map: spriteTexture,
      vertexColors: true,
      transparent: true,
      opacity: 0.88,
      alphaTest: 0.10,
      sizeAttenuation: true,
      depthTest: false,
      depthWrite: false,
      blending: THREE.NormalBlending
    })

    const points = new THREE.Points(geometry, material)
    points.name = cluster.name
    points.frustumCulled = false
    points.renderOrder = 12
    points.userData.name = cluster.name
    points.userData.description = cluster.description
    parent.add(points)

    const label = new THREE.Sprite(new THREE.SpriteMaterial({
      map: textTexture(cluster.name.toUpperCase()),
      transparent: true,
      depthWrite: false,
      opacity: 0.82
    }))
    label.position.copy(centre).add(new THREE.Vector3(0, cluster.type === 'globular' ? cluster.radius * 4.2 : cluster.radius * 4.0, 0))
    label.scale.set(Math.max(0.55, cluster.name.length * 0.055), 0.13, 1)
    label.userData.name = cluster.name
    label.userData.description = cluster.description
    parent.add(label)

    entries.push({
      name: cluster.name,
      aliases: cluster.aliases,
      type: cluster.type,
      position: centre,
      description: cluster.description
    })
  }

  return entries
}
