/**
 * Fixed, offline deep-space reference objects for the Solar System view.
 *
 * The spacecraft positions are intentionally schematic 3D placements, not
 * navigation-grade Horizons vectors. Radial distances are rounded snapshots
 * around 2026-12-21; refreshable JPL Horizons vectors can replace them later.
 * Scene axes are ecliptic-like display axes; positions are in AU.
 */
export const deepSpaceObjects = [
  {
    name: 'Pluto',
    kind: 'voyager',
    label: 'PLUTO',
    aliases: ['134340 Pluto'],
    position: [-12.4, 3.1, 37.4],
    size: .42,
    color: 0xd8c4ad,
    description: 'Dwarf planet in the Kuiper Belt. Mean heliocentric distance is about 39.5 AU; displayed position is illustrative.'
  },
  {
    name: 'Charon',
    kind: 'voyager',
    label: 'CHARON',
    aliases: [],
    position: [-12.05, 3.08, 37.05],
    size: .19,
    color: 0xaab8c6,
    description: 'Pluto’s largest moon. Its displayed separation from Pluto is exaggerated for visibility.'
  },
  {
    name: 'Voyager 1',
    kind: 'voyager',
    label: 'VOYAGER 1',
    aliases: ['Voyager I', 'V1'],
    position: [138.5, 75.5, 69.5],
    size: .72,
    color: 0xffd27a,
    description: 'NASA interstellar probe. Approximate heliocentric distance: 172.7 AU (21 Dec 2026). Direction and 3D placement are schematic.'
  },
  {
    name: 'Voyager 2',
    kind: 'voyager',
    label: 'VOYAGER 2',
    aliases: ['Voyager II', 'V2'],
    position: [-69.2, -88.6, -91.9],
    size: .72,
    color: 0x8dd9ff,
    description: 'NASA interstellar probe. Approximate heliocentric distance: 144.8 AU (21 Dec 2026). Direction and 3D placement are schematic.'
  },
  {
    name: 'New Horizons',
    kind: 'new-horizons',
    label: 'NEW HORIZONS',
    aliases: ['NH'],
    position: [18.3, -48.6, -42.1],
    size: .68,
    color: 0xb6e5a5,
    description: 'NASA spacecraft exploring the Kuiper Belt. Approximate heliocentric distance: 66.35 AU (21 Dec 2026). Direction and 3D placement are schematic.'
  }
]

export const kuiperBeltConfig = {
  innerRadius: 30,
  outerRadius: 55,
  count: 2400
}

export const heliopauseConfig = {
  radius: 121.6
}
