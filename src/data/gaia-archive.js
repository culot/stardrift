// @ts-check

const GAIA_TAP_URL =
  'https://gea.esac.esa.int/tap-server/tap/sync'

/**
 * @typedef {Object} GaiaArchiveSource
 * @property {string} sourceId
 * @property {number} ra - Right ascension in degrees.
 * @property {number} dec - Declination in degrees.
 * @property {number} parallax - Parallax in milliarcseconds.
 * @property {number} gMagnitude - G-band magnitude.
 * @property {number} bpRp - BP-RP colour index.
 */

/**
 * Query the ESA Gaia DR3 archive for a source.
 *
 * @param {string} sourceId - Numeric Gaia DR3 source identifier.
 * @returns {Promise<GaiaArchiveSource>}
 */
export async function queryGaiaSource(sourceId) {
  if (!/^\d{5,20}$/.test(sourceId)) {
    throw new Error('Invalid Gaia DR3 source identifier.')
  }

  const adql =
    `SELECT TOP 1 source_id,ra,dec,parallax,phot_g_mean_mag,bp_rp ` +
    `FROM gaiadr3.gaia_source ` +
    `WHERE source_id=${sourceId} AND parallax>0`

  const url = GAIA_TAP_URL + '?' + new URLSearchParams({
    REQUEST: 'doQuery',
    LANG: 'ADQL',
    FORMAT: 'csv',
    QUERY: adql
  })

  const response = await fetch(url)

  if (!response.ok) {
    throw new Error('Gaia TAP returned HTTP ' + response.status)
  }

  const csv = (await response.text()).trim().split(/\r?\n/)

  if (csv.length < 2 || csv[1].startsWith('ERROR')) {
    throw new Error(
      'No matching source with a positive parallax was returned.'
    )
  }

  const fields = csv[1].split(',')

  const [returnedSourceId, raText, decText, parallaxText, gText, bpRpText] =
    fields

  const ra = Number(raText)
  const dec = Number(decText)
  const parallax = Number(parallaxText)
  const gMagnitude = Number(gText)
  const bpRp = Number(bpRpText)

  if (
    !Number.isFinite(ra) ||
    !Number.isFinite(dec) ||
    !Number.isFinite(parallax) ||
    parallax <= 0
  ) {
    throw new Error('The Gaia result has no usable positive parallax.')
  }

  return {
    sourceId: returnedSourceId,
    ra,
    dec,
    parallax,
    gMagnitude,
    bpRp
  }
}
