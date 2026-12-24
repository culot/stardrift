// @ts-check

/**
 * Generate a deterministic, illustrative stellar population that fills out
 * the Milky Way around the locally bundled Gaia DR3 catalogue.
 *
 * The population is deliberately a visual complement, not a synthetic
 * astronomical catalogue: its broad components suggest the thin disk,
 * spiral arms, thick disk, central bar/bulge and sparse stellar halo.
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

  /**
   * Sample the radial distribution of an exponential disk.
   * The extra radius factor accounts for the area of each annulus.
   * @param {number} scaleLength
   * @param {number} minimum
   * @param {number} maximum
   */
  function diskRadius(scaleLength, minimum, maximum) {
    for (let attempt = 0; attempt < 1000; attempt++) {
      // Gamma distribution with shape 2: R exp(-R / h).
      const radius = -scaleLength * Math.log(
        Math.max(random() * random(), 1e-12)
      )
      if (radius >= minimum && radius <= maximum) return radius
    }
    return Math.min(maximum, Math.max(minimum, scaleLength * 2))
  }

  /** Laplace-distributed height for the extended thick disk. */
  function laplace(scale) {
    const value = random() - 0.5
    return -scale * Math.sign(value) * Math.log(1 - 2 * Math.abs(value))
  }

  /** Return the signed shortest angular difference in [-PI, PI]. */
  function angleDifference(a, b) {
    return Math.atan2(Math.sin(a - b), Math.cos(a - b))
  }

  const arms = [0.25, 2.05, 3.8, 5.45]
  const pitch = Math.tan(12.5 * Math.PI / 180)
  const innerDiskRadius = 1.7
  const outerRadius = 16.7

  // Keep the synthetic layer visually distinct from the warmer Gaia palette.
  // These are subdued cool greys rather than bright blue points.
  const palettes = {
    arm: [
      [0.43, 0.55, 0.70],
      [0.50, 0.62, 0.76],
      [0.57, 0.65, 0.75],
      [0.42, 0.61, 0.69],
      [0.63, 0.68, 0.76]
    ],
    thin: [
      [0.27, 0.35, 0.45],
      [0.32, 0.39, 0.49],
      [0.37, 0.40, 0.48],
      [0.30, 0.42, 0.48]
    ],
    thick: [
      [0.22, 0.29, 0.39],
      [0.27, 0.33, 0.42],
      [0.31, 0.34, 0.41]
    ],
    bulge: [
      [0.43, 0.39, 0.37],
      [0.48, 0.43, 0.39],
      [0.40, 0.40, 0.43]
    ],
    halo: [
      [0.29, 0.35, 0.45],
      [0.34, 0.39, 0.48]
    ]
  }

  // Population mix: a structured thin disk, a faint thick disk, a compact
  // barred bulge and a very sparse halo. The thin disk itself is arm-biased,
  // but retains a substantial inter-arm population.
  const thinDiskCount = Math.floor(count * 0.70)
  const thickDiskCount = Math.floor(count * 0.18)
  const bulgeCount = Math.floor(count * 0.09)
  const armCount = Math.floor(thinDiskCount * 0.62)

  const positions = new Float32Array(count * 3)
  const colors = new Float32Array(count * 3)

  for (let i = 0; i < count; i++) {
    /** @type {keyof typeof palettes} */
    let component
    let x = 0
    let y = 0
    let z = 0

    if (i < armCount) {
      component = 'arm'
      const radius = diskRadius(2.75, innerDiskRadius, outerRadius)
      const armIndex = Math.floor(random() * arms.length)
      const armStart = arms[armIndex] ?? 0
      const centreAngle = armStart + Math.log(radius / 2.5) / pitch

      // Arms broaden and become less sharply defined toward the outskirts.
      const radialSpread = 0.10 + radius * 0.012
      const angularSpread = 0.075 + radius * 0.0045
      const scatteredRadius = radius + gaussian() * radialSpread
      const angle = centreAngle + gaussian() * angularSpread

      x = scatteredRadius * Math.cos(angle)
      z = scatteredRadius * Math.sin(angle)
      const scaleHeight = 0.045 + radius * 0.0035
      y = gaussian() * scaleHeight
    } else if (i < thinDiskCount) {
      component = 'thin'
      const radius = diskRadius(2.75, innerDiskRadius, outerRadius)
      const angle = random() * Math.PI * 2
      x = radius * Math.cos(angle)
      z = radius * Math.sin(angle)
      y = gaussian() * (0.055 + radius * 0.0035)
    } else if (i < thinDiskCount + thickDiskCount) {
      component = 'thick'
      const radius = diskRadius(3.5, 0.8, outerRadius)
      const angle = random() * Math.PI * 2
      x = radius * Math.cos(angle)
      z = radius * Math.sin(angle)
      y = laplace(0.42 + radius * 0.012)
    } else if (i < thinDiskCount + thickDiskCount + bulgeCount) {
      component = 'bulge'
      // A mildly elongated bar, rotated within the galactic plane.
      const barAngle = 27 * Math.PI / 180
      const alongBar = gaussian() * 1.05
      const acrossBar = gaussian() * 0.58
      x = alongBar * Math.cos(barAngle) - acrossBar * Math.sin(barAngle)
      z = alongBar * Math.sin(barAngle) + acrossBar * Math.cos(barAngle)
      y = gaussian() * 0.38
    } else {
      component = 'halo'
      // A sparse, approximately spherical outer population. Logarithmic
      // radii avoid an artificial pile-up at the edge of the rendered disk.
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

  return { positions, colors, count }
}
