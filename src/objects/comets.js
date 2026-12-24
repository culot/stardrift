/**
 * Famous comets for the illustrative Solar System scene.
 *
 * Orbital eccentricities and perihelion distances are representative published
 * values. To keep long-period comets visible beside the planets, each orbit is
 * compressed to a maximum displayed radius of about 55 AU, with perihelia
 * kept outside the oversized Sun for legibility. Displayed phases are
 * illustrative, not ephemerides for the current date.
 */

/** @type {{name:string, aliases:string[], description:string, a:number, e:number, inclination:number, node:number, phase:number, color:number, scale:number, focusSize:number}[]} */
const COMET_DATA = [
  {
    name: '1P/Halley',
    aliases: ['Halley', "Halley's Comet", 'Halley Comet'],
    description: 'Halley’s Comet · short-period comet with an orbital period of about 75–76 years. Its orbit is strongly retrograde (inclination about 162°). The displayed position and orbital phase are illustrative.',
    a: 17.8, e: .967, inclination: 162.3, node: 58.4, phase: 2.1, color: 0x9bdcff, scale: 1, focusSize: .078
  },
  {
    name: '2P/Encke',
    aliases: ['Encke', "Encke's Comet"],
    description: 'Comet Encke · short-period comet with an orbital period of about 3.3 years. Its relatively compact orbit brings it close to the Sun. The displayed position and orbital phase are illustrative.',
    a: 2.22, e: .848, inclination: 11.8, node: 334.6, phase: 4.3, color: 0xffd69a, scale: 1, focusSize: .059
  },
  {
    name: '67P/Churyumov–Gerasimenko',
    aliases: ['67P', '67P/Churyumov-Gerasimenko', 'Churyumov-Gerasimenko', 'Churyumov–Gerasimenko', 'Rosetta comet'],
    description: '67P/Churyumov–Gerasimenko · Jupiter-family comet visited by ESA’s Rosetta spacecraft. Its orbital period is about 6.45 years. The displayed position and orbital phase are illustrative.',
    a: 3.46, e: .641, inclination: 7.0, node: 50.1, phase: 1.4, color: 0xb9e8d8, scale: 1, focusSize: .065
  },
  {
    name: 'C/1995 O1 (Hale–Bopp)',
    aliases: ['C/1995 O1', 'Hale-Bopp', 'Hale–Bopp', 'Hale Bopp'],
    description: 'Comet Hale–Bopp · spectacular long-period comet visible to the naked eye in 1997. Its orbit is extremely elongated; the displayed aphelion is compressed and perihelion expanded to fit the Solar System view. Position and phase are illustrative.',
    a: 186, e: .995, inclination: 89.4, node: 282.5, phase: 2.8, color: 0xc7dfff, scale: .148, focusSize: .085
  },
  {
    name: 'C/2020 F3 (NEOWISE)',
    aliases: ['NEOWISE', 'Comet NEOWISE', 'C/2020 F3'],
    description: 'Comet NEOWISE · bright naked-eye comet of 2020. Its long-period orbit is highly elongated; the displayed aphelion is compressed and perihelion expanded in this view. Position and phase are illustrative.',
    a: 255, e: .999, inclination: 128.9, node: 61.0, phase: 5.1, color: 0xa9d9ff, scale: .108, focusSize: .078
  }
]

/**
 * @param {typeof import('three')} THREE
 * @param {import('three').Group} solarSystem
 * @param {(text:string)=>import('three').CanvasTexture} textTexture
 */
export function createComets(THREE, solarSystem, textTexture) {
  const objects = []
  /** @type {Array<{data: typeof COMET_DATA[number], group: import('three').Group, coma: import('three').Sprite, ionTail: import('three').Mesh<import('three').ConeGeometry, import('three').MeshBasicMaterial>, dustTail: import('three').Mesh<import('three').ConeGeometry, import('three').MeshBasicMaterial>, rotation: import('three').Euler, a: number, b: number, e: number, phase: number}>} */
  const animated = []

  const comaCanvas = document.createElement('canvas')
  comaCanvas.width = 128
  comaCanvas.height = 128
  const context = comaCanvas.getContext('2d')
  if (!context) throw new Error('Could not create comet coma texture.')
  const gradient = context.createRadialGradient(64, 64, 2, 64, 64, 62)
  gradient.addColorStop(0, 'rgba(255,255,255,0.95)')
  gradient.addColorStop(.18, 'rgba(190,230,255,0.62)')
  gradient.addColorStop(.48, 'rgba(115,190,255,0.2)')
  gradient.addColorStop(1, 'rgba(90,160,255,0)')
  context.fillStyle = gradient
  context.fillRect(0, 0, 128, 128)
  const comaTexture = new THREE.CanvasTexture(comaCanvas)

  for (const data of COMET_DATA) {
    const group = new THREE.Group()
    group.name = data.name

    const displayedAphelion = Math.min(data.a * (1 + data.e) * data.scale, 55)
    const displayedPerihelion = Math.max(data.a * (1 - data.e) * data.scale, .55)
    const a = (displayedAphelion + displayedPerihelion) / 2
    const e = (displayedAphelion - displayedPerihelion) / (displayedAphelion + displayedPerihelion)
    const b = a * Math.sqrt(1 - e * e)
    const rotation = new THREE.Euler(
      THREE.MathUtils.degToRad(data.inclination),
      THREE.MathUtils.degToRad(data.node),
      0,
      'XYZ'
    )
    const orbitPoints = []
    for (let i = 0; i <= 360; i++) {
      const anomaly = i / 360 * Math.PI * 2
      const point = new THREE.Vector3(a * (Math.cos(anomaly) - e), 0, b * Math.sin(anomaly))
      point.applyEuler(rotation)
      orbitPoints.push(point)
    }
    const orbit = new THREE.Line(
      new THREE.BufferGeometry().setFromPoints(orbitPoints),
      new THREE.LineBasicMaterial({ color: data.color, transparent: true, opacity: .24 })
    )
    orbit.name = data.name + ' orbit'
    solarSystem.add(orbit)

    group.userData.name = data.name
    group.userData.description = data.description

    const nucleus = new THREE.Mesh(
      new THREE.IcosahedronGeometry(data.focusSize, 1),
      new THREE.MeshStandardMaterial({
        color: 0x8c9298,
        roughness: 1,
        metalness: 0,
        flatShading: true,
        emissive: data.color,
        emissiveIntensity: .12
      })
    )
    nucleus.name = data.name
    nucleus.userData.name = data.name
    nucleus.userData.description = data.description
    group.add(nucleus)

    const coma = new THREE.Sprite(new THREE.SpriteMaterial({
      map: comaTexture,
      color: data.color,
      transparent: true,
      opacity: .55,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    }))
    coma.scale.set(data.focusSize * 7, data.focusSize * 7, 1)
    group.add(coma)

    const ionTail = new THREE.Mesh(
      new THREE.ConeGeometry(data.focusSize * .34, 1, 12, 1, true),
      new THREE.MeshBasicMaterial({
        color: 0x8acfff,
        transparent: true,
        opacity: .48,
        depthWrite: false,
        side: THREE.DoubleSide
      })
    )
    ionTail.name = data.name + ' ion tail'
    group.add(ionTail)

    const dustTail = new THREE.Mesh(
      new THREE.ConeGeometry(data.focusSize * .62, 1, 12, 1, true),
      new THREE.MeshBasicMaterial({
        color: 0xffd9a8,
        transparent: true,
        opacity: .34,
        depthWrite: false,
        side: THREE.DoubleSide
      })
    )
    dustTail.name = data.name + ' dust tail'
    group.add(dustTail)

    const label = new THREE.Sprite(new THREE.SpriteMaterial({
      map: textTexture(data.name.toUpperCase()),
      transparent: true,
      depthWrite: false
    }))
    label.position.y = data.focusSize * 4
    label.scale.set(Math.max(1.05, data.name.length * .075), .22, 1)
    group.add(label)

    solarSystem.add(group)
    const meanAnomaly = data.phase
    let eccentricAnomaly = meanAnomaly
    for (let iteration = 0; iteration < 6; iteration++) {
      eccentricAnomaly -= (eccentricAnomaly - e * Math.sin(eccentricAnomaly) - meanAnomaly) /
        (1 - e * Math.cos(eccentricAnomaly))
    }
    const localPosition = new THREE.Vector3(
      a * (Math.cos(eccentricAnomaly) - e),
      0,
      b * Math.sin(eccentricAnomaly)
    ).applyEuler(rotation)
    group.position.copy(localPosition)

    const sunDirection = localPosition.clone().negate().normalize()
    const tailDirection = sunDirection.clone()
    ionTail.position.copy(tailDirection.clone().multiplyScalar(data.focusSize * 1.65))
    dustTail.position.copy(tailDirection.clone().multiplyScalar(data.focusSize * 1.35))
    ionTail.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), tailDirection)
    dustTail.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), tailDirection)
    objects.push({
      name: data.name,
      aliases: data.aliases,
      position: localPosition,
      focusSize: data.focusSize,
      description: data.description
    })
    animated.push({ data, group, coma, ionTail, dustTail, rotation, a, b, e, phase: data.phase })
  }

  /**
   * Animate a restrained illustrative coma and two tails that point away
   * from the Sun. Orbital positions remain fixed as this is not an ephemeris.
   * @param {number} timeSeconds
   */
  function update(timeSeconds) {
    for (const item of animated) {
      const sunDirection = item.group.position.clone().normalize()
      const distance = item.group.position.length()
      const activity = THREE.MathUtils.clamp(2.8 / Math.max(distance, .8), .08, 1)
      const pulse = .94 + Math.sin(timeSeconds * .7 + item.phase) * .06
      item.coma.material.opacity = (.12 + activity * .5) * pulse
      const comaSize = item.data.focusSize * (3.2 + activity * 5.2)
      item.coma.scale.set(comaSize, comaSize, 1)

      const ionLength = (.45 + activity * 3.2) * pulse
      const dustLength = (.35 + activity * 2.3) * pulse
      item.ionTail.scale.set(1, ionLength, 1)
      item.dustTail.scale.set(1, dustLength, 1)
      item.ionTail.position.copy(sunDirection.clone().multiplyScalar(ionLength * .5 + item.data.focusSize))
      item.dustTail.position.copy(sunDirection.clone().multiplyScalar(dustLength * .5 + item.data.focusSize * .8))
      item.ionTail.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), sunDirection)
      item.dustTail.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), sunDirection)
      item.ionTail.material.opacity = .12 + activity * .42
      item.dustTail.material.opacity = .08 + activity * .3
    }
  }

  return { objects, update }
}
