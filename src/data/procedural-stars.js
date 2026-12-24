// @ts-check

/**
 * Generate a deterministic, illustrative stellar population that complements
 * the bundled Gaia DR3 field stars.
 *
 * The distribution suggests the Milky Way's thin and thick disks, central
 * bulge/bar and sparse stellar halo; it is a visual model, not a catalogue.
 *
 * @param {number} count
 * @param {number} seed
 * @returns {{ positions: Float32Array, colors: Float32Array, dustPositions: Float32Array, dustColors: Float32Array, count: number }}
 */
export function generateProceduralStars(count = 36000, seed = 0x5a17d) {
  let state = seed >>> 0

  function random() {
    state += 0x6D2B79F5
    let value = state
    value = Math.imul(value ^ (value >>> 15), value | 1)
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61)
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296
  }

  function gaussian() {
    const u = Math.max(random(), 1e-9)
    const v = random()
    return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v)
  }

  /**
   * Exponential disk radius, including the radial area term.
   * @param {number} scaleLength
   * @param {number} minimum
   * @param {number} maximum
   */
  function diskRadius(scaleLength, minimum, maximum) {
    for (let attempt = 0; attempt < 1000; attempt++) {
      const radius = -scaleLength * Math.log(
        Math.max(random() * random(), 1e-12)
      )
      if (radius >= minimum && radius <= maximum) return radius
    }
    return Math.min(maximum, Math.max(minimum, scaleLength * 2))
  }

  /** @param {number} scale */
  function laplace(scale) {
    const value = random() - 0.5
    return -scale * Math.sign(value) * Math.log(1 - 2 * Math.abs(value))
  }

  const arms = [0.25, 2.05, 3.8, 5.45]
  const pitch = Math.tan(12.5 * Math.PI / 180)
  const innerDiskRadius = 1.7
  const outerRadius = 16.7
  const barAngle = 27 * Math.PI / 180

  const palettes = {
    arm: [
      [0.43, 0.55, 0.70], [0.50, 0.62, 0.76],
      [0.57, 0.65, 0.75], [0.42, 0.61, 0.69],
      [0.63, 0.68, 0.76]
    ],
    thin: [
      [0.27, 0.35, 0.45], [0.32, 0.39, 0.49],
      [0.37, 0.40, 0.48], [0.30, 0.42, 0.48]
    ],
    thick: [
      [0.22, 0.29, 0.39], [0.27, 0.33, 0.42],
      [0.31, 0.34, 0.41]
    ],
    bulge: [
      [0.39, 0.34, 0.31], [0.44, 0.38, 0.34],
      [0.40, 0.37, 0.36]
    ],
    bar: [
      [0.48, 0.39, 0.32], [0.53, 0.43, 0.35],
      [0.45, 0.39, 0.36]
    ],
    halo: [
      [0.29, 0.35, 0.45], [0.34, 0.39, 0.48]
    ]
  }

  // 70% thin disk, 12% thick disk, 9% bulge, 6% bar, 3% halo.
  const thinDiskCount = Math.floor(count * 0.70)
  const thickDiskCount = Math.floor(count * 0.12)
  const bulgeCount = Math.floor(count * 0.09)
  const barCount = Math.floor(count * 0.06)
  const armCount = Math.floor(thinDiskCount * 0.62)
  const thickEnd = thinDiskCount + thickDiskCount
  const bulgeEnd = thickEnd + bulgeCount
  const barEnd = bulgeEnd + barCount

  const positions = new Float32Array(count * 3)
  const colors = new Float32Array(count * 3)
  const dustCount = Math.floor(count * 0.22)
  const dustPositions = new Float32Array(dustCount * 3)
  const dustColors = new Float32Array(dustCount * 3)

  for (let i = 0; i < count; i++) {
    /** @type {keyof typeof palettes} */
    let component
    let x = 0
    let y = 0
    let z = 0

    if (i < armCount) {
      component = 'arm'
      const radius = diskRadius(2.75, innerDiskRadius, outerRadius)
      const armStart = arms[Math.floor(random() * arms.length)] ?? 0
      const centreAngle = armStart + Math.log(radius / 2.5) / pitch
      // Star-forming regions create irregular knots along otherwise diffuse arms.
      // Their phase varies by arm and radius, avoiding evenly spaced repetitions.
      const densityWave = 0.5 + 0.5 * Math.sin(
        Math.log(radius / 2.5) * 5.1 + armStart * 1.73
      )
      const inKnot = random() < 0.16 + densityWave * 0.30
      const radialSpread = inKnot ? 0.045 + radius * 0.004 : 0.095 + radius * 0.010
      const angularSpread = inKnot ? 0.032 + radius * 0.002 : 0.070 + radius * 0.004
      const scatteredRadius = radius + gaussian() * radialSpread
      const angle = centreAngle + gaussian() * angularSpread
      x = scatteredRadius * Math.cos(angle)
      z = scatteredRadius * Math.sin(angle)
      y = gaussian() * (0.045 + radius * 0.0035)
    } else if (i < thinDiskCount) {
      component = 'thin'
      const radius = diskRadius(2.75, innerDiskRadius, outerRadius)
      const angle = random() * Math.PI * 2
      x = radius * Math.cos(angle)
      z = radius * Math.sin(angle)
      y = gaussian() * (0.055 + radius * 0.0035)
    } else if (i < thickEnd) {
      component = 'thick'
      const radius = diskRadius(3.5, 0.8, outerRadius)
      const angle = random() * Math.PI * 2
      x = radius * Math.cos(angle)
      z = radius * Math.sin(angle)
      y = laplace(0.42 + radius * 0.012)
    } else if (i < bulgeEnd) {
      component = 'bulge'
      // A compact, vertically thicker spheroid around the Galactic Centre.
      x = gaussian() * 1.05
      z = gaussian() * 1.05
      y = gaussian() * 0.62
    } else if (i < barEnd) {
      component = 'bar'
      // A distinct elongated central bar, tilted within the galactic plane.
      const alongBar = gaussian() * 2.15
      const acrossBar = gaussian() * 0.43
      x = alongBar * Math.cos(barAngle) - acrossBar * Math.sin(barAngle)
      z = alongBar * Math.sin(barAngle) + acrossBar * Math.cos(barAngle)
      y = gaussian() * 0.28
    } else {
      component = 'halo'
      const radius = 2.8 * Math.pow(outerRadius / 2.8, random())
      const cosTheta = random() * 2 - 1
      const sinTheta = Math.sqrt(Math.max(0, 1 - cosTheta * cosTheta))
      const angle = random() * Math.PI * 2
      x = radius * sinTheta * Math.cos(angle)
      y = radius * cosTheta
      z = radius * sinTheta * Math.sin(angle)
    }

    const offset = i * 3
    positions[offset] = x
    positions[offset + 1] = y
    positions[offset + 2] = z

    const palette = palettes[component]
    const color = palette[Math.floor(random() * palette.length)] ?? palette[0]
    colors[offset] = color[0]
    colors[offset + 1] = color[1]
    colors[offset + 2] = color[2]
  }

  // Narrow, slightly inner-offset dust lanes trace the leading edges of the arms.
  // They are rendered separately with a restrained translucent material.
  for (let i = 0; i < dustCount; i++) {
    const radius = diskRadius(2.8, innerDiskRadius, outerRadius)
    const armStart = arms[Math.floor(random() * arms.length)] ?? 0
    const centreAngle = armStart + Math.log(radius / 2.5) / pitch
    const laneRadius = radius - (0.10 + random() * 0.16)
    const angle = centreAngle + gaussian() * (0.025 + radius * 0.0025)
    const offset = i * 3

    dustPositions[offset] = laneRadius * Math.cos(angle)
    dustPositions[offset + 1] = gaussian() * (0.025 + radius * 0.002)
    dustPositions[offset + 2] = laneRadius * Math.sin(angle)

    const tint = random()
    dustColors[offset] = 0.010 + tint * 0.006
    dustColors[offset + 1] = 0.007 + tint * 0.004
    dustColors[offset + 2] = 0.009 + tint * 0.006
  }

  return { positions, colors, dustPositions, dustColors, count }
}
