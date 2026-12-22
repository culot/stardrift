// @ts-check

/**
 * Generate a deterministic visual star population with broad, populated
 * spiral arms and a quieter stellar field between them.
 *
 * These stars are procedural scenery, not astronomical catalogue objects.
 *
 * @param {number} count
 * @param {number} seed
 * @returns {{ positions: Float32Array, colors: Float32Array, count: number }}
 */
export function generateProceduralStars(count = 36000, seed = 0x5a17d) {
  let state = seed >>> 0

  /** Deterministic pseudo-random number in [0, 1). */
  function random() {
    state += 0x6D2B79F5
    let value = state
    value = Math.imul(value ^ (value >>> 15), value | 1)
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61)
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296
  }

  /** Gaussian random value with mean 0 and standard deviation 1. */
  function gaussian() {
    const u = Math.max(random(), 1e-9)
    const v = random()
    return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v)
  }

  const arms = [0.25, 2.05, 3.8, 5.45]
  const pitch = Math.tan(12.5 * Math.PI / 180)
  const innerRadius = 2.2
  const outerRadius = 16.7
  const radiusRange = outerRadius * outerRadius - innerRadius * innerRadius

  // Arm stars are brighter and cooler; inter-arm stars are dimmer so they
  // provide depth without competing with the spiral structure or Gaia data.
  const armPalette = [
    [0.36, 0.68, 0.98],
    [0.48, 0.78, 1.00],
    [0.62, 0.67, 0.98],
    [0.40, 0.82, 0.91],
    [0.72, 0.76, 1.00]
  ]
  const interArmPalette = [
    [0.24, 0.34, 0.52],
    [0.30, 0.39, 0.55],
    [0.38, 0.36, 0.52],
    [0.28, 0.43, 0.50]
  ]

  const positions = new Float32Array(count * 3)
  const colors = new Float32Array(count * 3)
  const armStarCount = Math.floor(count * 0.72)

  for (let i = 0; i < count; i++) {
    const isArmStar = i < armStarCount
    const radius = Math.sqrt(innerRadius * innerRadius + random() * radiusRange)
    let angle
    let scatteredRadius

    if (isArmStar) {
      const armIndex = Math.floor(random() * arms.length)
      const start = arms[armIndex] ?? 0

      // Wider radial and angular scatter gives each arm a broad, irregular
      // stellar body instead of a thin mathematical line.
      const radialSpread = 0.16 + 0.18 * (radius / outerRadius)
      const angularSpread = 0.13 + 0.075 * (radius / outerRadius)
      scatteredRadius = radius + gaussian() * radialSpread
      angle = start
        + Math.log(radius / 2.5) / pitch
        + gaussian() * angularSpread
    } else {
      // A low-density background disk fills the spaces between arms.
      scatteredRadius = radius + gaussian() * 0.12
      angle = random() * Math.PI * 2
    }

    // Both populations remain disk-like, with arm stars slightly thicker.
    const heightScale = isArmStar ? 0.11 : 0.075
    const height = gaussian() * (
      heightScale + 0.055 * radius / outerRadius
    )

    const offset = i * 3
    positions[offset] = scatteredRadius * Math.cos(angle)
    positions[offset + 1] = height
    positions[offset + 2] = scatteredRadius * Math.sin(angle)

    const palette = isArmStar ? armPalette : interArmPalette
    const color = palette[Math.floor(random() * palette.length)] ?? palette[0]
    colors[offset] = color[0]
    colors[offset + 1] = color[1]
    colors[offset + 2] = color[2]
  }

  return { positions, colors, count }
}
