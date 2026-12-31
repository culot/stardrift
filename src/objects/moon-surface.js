/**
 * An illustrative airless lunar surface with cratered highlands and a low,
 * rugged horizon. Terrain is procedural and is not a reconstruction of a
 * particular Apollo landing site.
 * @param {typeof import('three')} THREE
 * @param {import('three').Texture} earthTexture
 */
export function createMoonSurface(THREE, earthTexture) {
  const group = new THREE.Group()
  group.name = 'Moon surface · cratered lunar highlands'

  // The lunar sky is black even in daylight: there is no atmosphere to scatter sunlight.
  const sky = new THREE.Mesh(
    new THREE.SphereGeometry(190, 48, 32),
    new THREE.MeshBasicMaterial({ color: 0x010207, side: THREE.BackSide, depthWrite: false })
  )
  sky.renderOrder = -10
  group.add(sky)

  // A sparse stellar field remains visible against the airless sky.
  let starSeed = 19690720
  const random = () => {
    starSeed = (starSeed * 1664525 + 1013904223) >>> 0
    return starSeed / 4294967296
  }
  const starPositions = []
  for (let i = 0; i < 520; i++) {
    const y = 0.015 + random() * 0.985
    const azimuth = random() * Math.PI * 2
    const horizontal = Math.sqrt(1 - y * y)
    starPositions.push(
      Math.cos(azimuth) * horizontal * 178,
      y * 178,
      Math.sin(azimuth) * horizontal * 178
    )
  }
  const starGeometry = new THREE.BufferGeometry()
  starGeometry.setAttribute('position', new THREE.Float32BufferAttribute(starPositions, 3))
  const stars = new THREE.Points(
    starGeometry,
    new THREE.PointsMaterial({
      color: 0xcbd8ee,
      size: 1.25,
      sizeAttenuation: false,
      transparent: true,
      opacity: 0.64,
      depthWrite: false
    })
  )
  stars.renderOrder = -5
  group.add(stars)

  // Earth is conspicuous from the Moon and remains nearly fixed in the lunar sky.
  const earth = new THREE.Mesh(
    new THREE.SphereGeometry(2.15, 40, 28),
    new THREE.MeshBasicMaterial({ map: earthTexture })
  )
  earth.position.set(-34, 24, -142)
  group.add(earth)
  const earthAtmosphere = new THREE.Mesh(
    new THREE.SphereGeometry(2.28, 40, 28),
    new THREE.MeshBasicMaterial({ color: 0x6ba9e8, transparent: true, opacity: 0.18 })
  )
  earthAtmosphere.position.copy(earth.position)
  group.add(earthAtmosphere)

  /**
   * Story labels live beside the bodies they identify, so they inherit the
   * exact same fixed presentation positions in the lunar scene.
   * @param {string} name
   * @returns {import('three').Sprite}
   */
  const makeStoryLabel = (name) => {
    const canvas = document.createElement('canvas')
    canvas.width = 320
    canvas.height = 80
    const context = canvas.getContext('2d')
    if (context) {
      context.font = 'bold 38px sans-serif'
      context.textAlign = 'center'
      context.textBaseline = 'middle'
      context.fillStyle = '#ffd45f'
      context.shadowColor = 'rgba(255, 190, 55, .8)'
      context.shadowBlur = 12
      context.fillText(name.toUpperCase(), 160, 40)
    }
    const texture = new THREE.CanvasTexture(canvas)
    const sprite = new THREE.Sprite(new THREE.SpriteMaterial({
      map: texture,
      transparent: true,
      depthWrite: false,
      depthTest: false,
      toneMapped: false
    }))
    sprite.scale.set(5.6, 1.4, 1)
    sprite.renderOrder = 20
    sprite.visible = false
    return sprite
  }

  const earthLabel = makeStoryLabel('EARTH')
  earthLabel.position.copy(earth.position).add(new THREE.Vector3(0, 3.2, 0))
  group.add(earthLabel)

  // The Sun is a hard, brilliant point source; its apparent size is subtly exaggerated.
  const sun = new THREE.Mesh(
    new THREE.SphereGeometry(1.05, 32, 24),
    new THREE.MeshBasicMaterial({ color: 0xfff0cf })
  )
  sun.position.set(62, 38, -132)
  group.add(sun)

  const sunLabel = makeStoryLabel('SUN')
  sunLabel.position.copy(sun.position).add(new THREE.Vector3(0, 2.0, 0))
  group.add(sunLabel)

  const craters = [
    { x: -18, z: -42, radius: 22, depth: 2.5, rim: 1.2 },
    { x: 38, z: -68, radius: 15, depth: 2.0, rim: 1.0 },
    { x: 55, z: -18, radius: 9, depth: 1.3, rim: 0.7 },
    { x: -67, z: -92, radius: 12, depth: 1.7, rim: 0.9 },
    { x: 4, z: 18, radius: 8, depth: 1.0, rim: 0.55 },
    { x: -52, z: 5, radius: 5.5, depth: 0.75, rim: 0.4 },
    { x: 77, z: -112, radius: 7, depth: 0.9, rim: 0.5 }
  ]

  /** @param {number} x @param {number} z */
  const terrainHeightAt = (x, z) => {
    let height = Math.sin(x * 0.018 + z * 0.014) * 0.28
      + Math.cos(z * 0.025 - x * 0.016) * 0.2
      + Math.sin(x * 0.071) * Math.cos(z * 0.063) * 0.075
    for (const crater of craters) {
      const dx = x - crater.x
      const dz = z - crater.z
      const radius = Math.sqrt(dx * dx + dz * dz) / crater.radius
      height += -crater.depth * Math.exp(-Math.pow(radius / 0.68, 2) * 1.55)
        + crater.rim * Math.exp(-Math.pow((radius - 0.96) / 0.12, 2))
    }
    return height
  }

  const terrainSize = 240
  const segments = 240
  const terrainGeometry = new THREE.PlaneGeometry(terrainSize, terrainSize, segments, segments)
  terrainGeometry.rotateX(-Math.PI / 2)
  const positions = terrainGeometry.attributes.position
  const colors = []
  const base = new THREE.Color(0x85817a)
  const dark = new THREE.Color(0x514f4b)
  const bright = new THREE.Color(0xb0aaa0)
  for (let i = 0; i < positions.count; i++) {
    const x = positions.getX(i)
    const z = positions.getZ(i)
    const height = terrainHeightAt(x, z)
    positions.setY(i, height)
    const shade = Math.max(0, Math.min(1, (height + 2.8) / 5.8))
    const color = dark.clone().lerp(base, 0.55 + shade * 0.35)
    color.lerp(bright, Math.max(0, height - 0.7) * 0.045)
    const grain = (Math.sin(x * 1.7 + z * 2.3) * Math.cos(z * 1.9 - x * 1.2)) * 0.025
    color.offsetHSL(0, 0, grain)
    colors.push(color.r, color.g, color.b)
  }
  terrainGeometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3))
  terrainGeometry.computeVertexNormals()
  const terrain = new THREE.Mesh(
    terrainGeometry,
    new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, metalness: 0 })
  )
  terrain.position.y = -0.12
  terrain.receiveShadow = true
  group.add(terrain)

  // A low broken ridge gives the horizon depth without suggesting an Earth-like atmosphere.
  const ridgePositions = []
  const ridgeIndices = []
  const ridgeSegments = 180
  for (let i = 0; i <= ridgeSegments; i++) {
    const x = -120 + 240 * i / ridgeSegments
    const undulation = 2.0 + Math.sin(i * 0.19) * 1.2 + Math.sin(i * 0.51) * 0.7
    const distantCraterRim = 3.0 * Math.exp(-Math.pow((x + 38) / 25, 2))
      + 2.0 * Math.exp(-Math.pow((x - 48) / 31, 2))
    const edge = Math.max(0, Math.min(1, (120 - Math.abs(x)) / 25))
    const ground = terrainHeightAt(x, -94) - 0.12
    ridgePositions.push(x, ground, -94, x, ground + (undulation + distantCraterRim) * edge, -94)
    if (i < ridgeSegments) {
      const a = i * 2
      ridgeIndices.push(a, a + 1, a + 2, a + 1, a + 3, a + 2)
    }
  }
  const ridgeGeometry = new THREE.BufferGeometry()
  ridgeGeometry.setAttribute('position', new THREE.Float32BufferAttribute(ridgePositions, 3))
  ridgeGeometry.setIndex(ridgeIndices)
  ridgeGeometry.computeVertexNormals()
  group.add(new THREE.Mesh(
    ridgeGeometry,
    new THREE.MeshStandardMaterial({ color: 0x66615a, roughness: 1, side: THREE.DoubleSide })
  ))

  // Small angular rocks and ejecta fragments sit directly on the uneven regolith.
  let fragmentSeed = 384400
  const fragmentRandom = () => {
    fragmentSeed = (fragmentSeed * 1664525 + 1013904223) >>> 0
    return fragmentSeed / 4294967296
  }
  const fragmentGeometry = new THREE.DodecahedronGeometry(1, 0)
  const fragmentMaterial = new THREE.MeshStandardMaterial({ color: 0x625e58, roughness: 1 })
  const fragments = new THREE.InstancedMesh(fragmentGeometry, fragmentMaterial, 115)
  const dummy = new THREE.Object3D()
  for (let i = 0; i < 115; i++) {
    const x = (fragmentRandom() - 0.5) * 104
    const z = 10 - fragmentRandom() * 100
    const size = 0.08 + fragmentRandom() * 0.3
    const height = size * (0.35 + fragmentRandom() * 0.35)
    dummy.position.set(x, terrainHeightAt(x, z) - 0.12 + height, z)
    dummy.rotation.set(fragmentRandom() * 0.35, fragmentRandom() * Math.PI, fragmentRandom() * 0.3)
    dummy.scale.set(size * (0.8 + fragmentRandom()), height, size * (0.8 + fragmentRandom()))
    dummy.updateMatrix()
    fragments.setMatrixAt(i, dummy.matrix)
  }
  fragments.instanceMatrix.needsUpdate = true
  group.add(fragments)

  const sunlight = new THREE.DirectionalLight(0xffedcf, 3.1)
  sunlight.position.copy(sun.position)
  group.add(sunlight)
  group.add(new THREE.HemisphereLight(0x5c6472, 0x211f1c, 0.16))

  /**
   * Show and localise the tutorial labels without changing either body's
   * fixed position in the scene.
   * @param {{earth:string, sun:string} | null} names
   */
  function setStoryLabels(names) {
    /** @param {import('three').Sprite} sprite @param {string} name */
    const updateLabel = (sprite, name) => {
      if (!name) {
        sprite.visible = false
        return
      }
      sprite.material.map?.dispose()
      const canvas = document.createElement('canvas')
      canvas.width = 320
      canvas.height = 80
      const context = canvas.getContext('2d')
      if (context) {
        context.font = 'bold 38px sans-serif'
        context.textAlign = 'center'
        context.textBaseline = 'middle'
        context.fillStyle = '#ffd45f'
        context.shadowColor = 'rgba(255, 190, 55, .8)'
        context.shadowBlur = 12
        context.fillText(name.toUpperCase(), 160, 40)
      }
      sprite.material.map = new THREE.CanvasTexture(canvas)
      sprite.material.needsUpdate = true
      sprite.visible = true
    }
    updateLabel(earthLabel, names?.earth ?? '')
    updateLabel(sunLabel, names?.sun ?? '')
  }

  return { group, setStoryLabels }
}
