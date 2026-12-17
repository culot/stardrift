// @ts-check

const MASER_CATALOGUE_URL =
  'https://raw.githubusercontent.com/hertjo/milky-way-sim/main/public/milkyway/masers.json'

/**
 * Download and extract the maser anchor coordinates.
 *
 * @returns {Promise<Float32Array>} Flat array of XYZ coordinates.
 */
export async function loadMaserCatalogue() {
  const response = await fetch(MASER_CATALOGUE_URL)

  if (!response.ok) {
    throw new Error('HTTP ' + response.status)
  }

  const rows = await response.json()

  if (!Array.isArray(rows)) {
    throw new Error('Unexpected maser catalogue format.')
  }

  /** @type {number[]} */
  const positions = []

  for (const d of rows) {
    const x = Number(d.x ?? d.x_kpc)
    const y = Number(d.y ?? d.y_kpc ?? 0)
    const z = Number(d.z ?? d.z_kpc)

    if (!Number.isFinite(x) || !Number.isFinite(y) || !Number.isFinite(z)) {
      continue
    }

    positions.push(x, y, z)
  }

  return new Float32Array(positions)
}
