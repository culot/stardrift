// @ts-check

import { bpRpToColor } from './gaia.js'

const GAIA_CATALOGUE_URL =
  'https://media.githubusercontent.com/media/hertjo/milky-way-sim/main/public/milkyway/stars.bin'

/**
 * @typedef {Object} GaiaCatalogue
 * @property {Float32Array} positions - Star positions in scene coordinates.
 * @property {Float32Array} colors - RGB values for each star.
 * @property {Float32Array} metadata - BP-RP colour index and G magnitude.
 * @property {number} count - Number of stars.
 */

/**
 * Download and decode the precompiled Gaia DR3 catalogue.
 *
 * @returns {Promise<GaiaCatalogue>}
 */
export async function loadGaiaCatalogue() {
  const response = await fetch(GAIA_CATALOGUE_URL)

  if (!response.ok) {
    throw new Error('HTTP ' + response.status)
  }

  const buffer = await response.arrayBuffer()

  if (buffer.byteLength < 32 || buffer.byteLength % 32 !== 0) {
    throw new Error(
      'Unexpected Gaia binary format (expected 32 bytes per star).'
    )
  }

  const data = new Float32Array(buffer)
  const count = data.length / 8

  const positions = new Float32Array(count * 3)
  const colors = new Float32Array(count * 3)
  const metadata = new Float32Array(count * 2)

  for (let i = 0; i < count; i++) {
    const s = i * 8
    const o = i * 3

    positions[o] = data[s]
    positions[o + 1] = data[s + 2]
    positions[o + 2] = data[s + 1]

    const bpRp = data[s + 3]
    const color = bpRpToColor(bpRp)

    colors[o] = color[0]
    colors[o + 1] = color[1]
    colors[o + 2] = color[2]

    metadata[i * 2] = bpRp
    metadata[i * 2 + 1] = data[s + 4]
  }

  return {
    positions,
    colors,
    metadata,
    count
  }
}
