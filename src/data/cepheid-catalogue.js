// @ts-check

import { galactocentricFromGaiaDistance } from './gaia.js'

const CEPHEID_CATALOGUE_URL = './data/cepheids/cepheids.json'

/**
 * @typedef {Object} CepheidRecord
 * @property {string} source_id
 * @property {string} type_best_classification
 * @property {string} mode_best_classification
 * @property {number} ra
 * @property {number} dec
 * @property {number | null} r_med_geo
 * @property {number | null} r_lo_geo
 * @property {number | null} r_hi_geo
 * @property {number | null} pf
 * @property {number | null} p1_o
 * @property {number | null} p2_o
 * @property {number | null} parallax
 * @property {number | null} parallax_error
 * @property {number | null} phot_g_mean_mag
 * @property {number | null} bp_rp
 * @property {number | null} metallicity
 * @property {number | null} average_rv
 * @property {number | null} int_average_g
 * @property {number | null} int_average_bp
 * @property {number | null} int_average_rp
 * @property {number | null} peak_to_peak_g
 * @property {number | null} peak_to_peak_bp
 * @property {number | null} peak_to_peak_rp
 */

/**
 * @typedef {Object} CepheidCatalogue
 * @property {CepheidRecord[]} records
 * @property {CepheidRecord[]} positionedRecords
 * @property {Float32Array} positions
 * @property {number} count
 * @property {number} positionedCount
 */

/** @returns {Promise<CepheidCatalogue>} */
export async function loadCepheidCatalogue() {
  const response = await fetch(CEPHEID_CATALOGUE_URL)

  if (!response.ok) {
    throw new Error('HTTP ' + response.status)
  }

  /** @type {CepheidRecord[]} */
  const records = await response.json()

  const positionedRecords = []
  const positions = []

  for (const record of records) {
    const distancePc = record.r_med_geo

    if (
      distancePc === null ||
      !Number.isFinite(distancePc) ||
      distancePc <= 0
    ) {
      continue
    }

    const position = galactocentricFromGaiaDistance(
      record.ra,
      record.dec,
      distancePc / 1000
    )

    positions.push(position.x, position.y, position.z)
    positionedRecords.push(record)
  }

  return {
    records,
    positionedRecords,
    positions: new Float32Array(positions),
    count: records.length,
    positionedCount: positionedRecords.length
  }
}
