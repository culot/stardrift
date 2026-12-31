/**
 * A stylised, Gale Crater-inspired surface environment for the first Mars
 * ground-level view. Terrain and Mount Sharp are procedural illustrations,
 * not a reconstruction of a specific rover panorama.
 * @param {typeof import('three')} THREE
 * @param {import('three').Texture} earthTexture
 */
export function createMarsSurface(THREE, earthTexture) {
  const group = new THREE.Group()
  group.name = 'Mars surface · Gale Crater'
  const terrainSize = 240
  const segments = 180

  const sky = new THREE.Mesh(
    new THREE.SphereGeometry(190, 48, 32),
    new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      vertexShader: `
        varying vec3 vDirection;
        void main() {
          vDirection = normalize(position);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        varying vec3 vDirection;
        void main() {
          float h = clamp(vDirection.y * 0.5 + 0.5, 0.0, 1.0);
          vec3 horizon = vec3(0.72, 0.39, 0.27);
          vec3 middle = vec3(0.48, 0.25, 0.20);
          vec3 zenith = vec3(0.20, 0.13, 0.14);
          vec3 color = mix(horizon, middle, smoothstep(0.02, 0.48, h));
          color = mix(color, zenith, smoothstep(0.42, 0.98, h));
          float haze = exp(-pow((h - 0.12) * 11.0, 2.0));
          color += vec3(0.12, 0.045, 0.018) * haze;
          gl_FragColor = vec4(color, 1.0);
        }
      `
    })
  )
  sky.renderOrder = -10
  group.add(sky)

  // The moons are naturally tiny from the surface: about 0.14° for Phobos
  // and 0.03° for Deimos. Their discs are enlarged modestly so they remain
  // visible on ordinary screens; their relative size difference is preserved.
  // Their sky positions are illustrative snapshots, not a live ephemeris.
  const phobos = new THREE.Mesh(
    new THREE.SphereGeometry(0.68, 24, 16),
    new THREE.MeshStandardMaterial({ color: 0x82796f, roughness: 1, metalness: 0 })
  )
  phobos.name = 'Phobos'
  phobos.position.set(-42, 65, -165)
  group.add(phobos)

  const deimos = new THREE.Mesh(
    new THREE.SphereGeometry(0.16, 20, 14),
    new THREE.MeshStandardMaterial({ color: 0x9b9082, roughness: 1, metalness: 0 })
  )
  deimos.name = 'Deimos'
  deimos.position.set(44, 85, -157)
  group.add(deimos)

  /** @param {string} text */
  const makeMoonLabel = (text) => {
    const canvas = document.createElement('canvas')
    canvas.width = 512
    canvas.height = 128
    const context = canvas.getContext('2d')
    if (!context) return null
    context.font = 'bold 54px system-ui, sans-serif'
    context.textAlign = 'center'
    context.textBaseline = 'middle'
    context.fillStyle = '#fff0d6'
    context.shadowColor = '#1b0e09'
    context.shadowBlur = 12
    context.fillText(text, 256, 64)
    const texture = new THREE.CanvasTexture(canvas)
    texture.colorSpace = THREE.SRGBColorSpace
    const sprite = new THREE.Sprite(new THREE.SpriteMaterial({
      map: texture,
      transparent: true,
      depthTest: false,
      depthWrite: false
    }))
    sprite.scale.set(13, 3.25, 1)
    sprite.renderOrder = 20
    return sprite
  }

  const phobosLabel = makeMoonLabel('PHOBOS')
  if (phobosLabel) {
    phobosLabel.position.copy(phobos.position).add(new THREE.Vector3(-10, 4, 0))
    group.add(phobosLabel)
  }
  const deimosLabel = makeMoonLabel('DEIMOS')
  if (deimosLabel) {
    deimosLabel.position.copy(deimos.position).add(new THREE.Vector3(10, 4, 0))
    group.add(deimosLabel)
  }

  const sun = new THREE.Mesh(
    new THREE.SphereGeometry(1.05, 24, 16),
    new THREE.MeshBasicMaterial({ color: 0xffd5a0, fog: false })
  )
  sun.position.set(-48, 27, -118)
  group.add(sun)

  // Earth is a small but recognisable bright world in the Martian sky.
  // These tutorial positions are illustrative, not a live ephemeris.
  const earth = new THREE.Mesh(
    new THREE.SphereGeometry(0.82, 32, 24),
    new THREE.MeshBasicMaterial({ map: earthTexture, fog: false })
  )
  earth.name = 'Earth'
  earth.position.set(44, 34, -132)
  group.add(earth)

  const earthAtmosphere = new THREE.Mesh(
    new THREE.SphereGeometry(0.94, 32, 24),
    new THREE.MeshBasicMaterial({
      color: 0x78baff,
      transparent: true,
      opacity: 0.22,
      depthWrite: false,
      fog: false
    })
  )
  earthAtmosphere.position.copy(earth.position)
  group.add(earthAtmosphere)

  const earthLabel = makeMoonLabel('EARTH')
  if (earthLabel) {
    earthLabel.scale.set(9, 2.25, 1)
    earthLabel.position.copy(earth.position).add(new THREE.Vector3(0, 2.4, 0))
    earthLabel.visible = false
    group.add(earthLabel)
  }

  const sunLabel = makeMoonLabel('SUN')
  if (sunLabel) {
    sunLabel.scale.set(9, 2.25, 1)
    sunLabel.position.copy(sun.position).add(new THREE.Vector3(0, 2.2, 0))
    sunLabel.visible = false
    group.add(sunLabel)
  }

  /**
   * Show and localise the tutorial labels while keeping their bodies fixed.
   * @param {{earth:string, sun:string} | null} names
   */
  function setStoryLabels(names) {
    /** @param {import('three').Sprite | null} sprite @param {string} name */
    const updateLabel = (sprite, name) => {
      if (!sprite) return
      if (!name) {
        sprite.visible = false
        return
      }
      sprite.material.map?.dispose()
      const canvas = document.createElement('canvas')
      canvas.width = 512
      canvas.height = 128
      const context = canvas.getContext('2d')
      if (context) {
        context.font = 'bold 54px system-ui, sans-serif'
        context.textAlign = 'center'
        context.textBaseline = 'middle'
        context.fillStyle = '#fff0d6'
        context.shadowColor = '#1b0e09'
        context.shadowBlur = 12
        context.fillText(name.toUpperCase(), 256, 64)
      }
      sprite.material.map = new THREE.CanvasTexture(canvas)
      sprite.material.map.colorSpace = THREE.SRGBColorSpace
      sprite.material.needsUpdate = true
      sprite.visible = true
    }
    updateLabel(earthLabel, names?.earth ?? '')
    updateLabel(sunLabel, names?.sun ?? '')
  }

  const terrainGeometry = new THREE.PlaneGeometry(terrainSize, terrainSize, segments, segments)
  terrainGeometry.rotateX(-Math.PI / 2)
  /**
   * @param {number} x
   * @param {number} z
   * @returns {number}
   */
  const terrainHeightAt = (x, z) => {
    const broad = Math.sin(x * 0.035 + z * 0.018) * 0.48
      + Math.cos(z * 0.047 - x * 0.012) * 0.32
    const ripples = Math.sin(x * 0.16 + z * 0.09) * 0.075
      + Math.cos(z * 0.21 - x * 0.13) * 0.045
    const shallowDune = Math.exp(-Math.pow((z + 8) / 34, 2)) * 0.22
    return broad + ripples + shallowDune
  }
  const positions = terrainGeometry.attributes.position
  for (let i = 0; i < positions.count; i++) {
    positions.setY(i, terrainHeightAt(positions.getX(i), positions.getZ(i)))
  }
  terrainGeometry.computeVertexNormals()
  const terrain = new THREE.Mesh(
    terrainGeometry,
    new THREE.MeshStandardMaterial({
      color: 0x9b5138,
      roughness: 1,
      metalness: 0,
      vertexColors: false
    })
  )
  terrain.position.y = -0.12
  terrain.receiveShadow = true
  group.add(terrain)

  // A low, broken ridge closes the horizon; the central massif evokes Mount Sharp.
  const ridgePositions = []
  const ridgeIndices = []
  const ridgeWidth = 240
  const ridgeSegments = 160
  for (let i = 0; i <= ridgeSegments; i++) {
    const x = -ridgeWidth / 2 + ridgeWidth * i / ridgeSegments
    const shoulder = 7 + Math.sin(i * 0.21) * 1.8 + Math.sin(i * 0.57) * 1.1
    const massif = 16 * Math.exp(-Math.pow(x / 28, 2))
      + 8 * Math.exp(-Math.pow((x - 34) / 19, 2))
      + 6 * Math.exp(-Math.pow((x + 42) / 23, 2))
    const edge = Math.max(0, Math.min(1, (ridgeWidth / 2 - Math.abs(x)) / 26))
    const edgeTaper = edge * edge * (3 - 2 * edge)
    const ground = terrainHeightAt(x, -91) - 0.04
    const height = (shoulder + massif) * edgeTaper
    ridgePositions.push(x, ground, -91, x, ground + height, -91)
    if (i < ridgeSegments) {
      const a = i * 2
      ridgeIndices.push(a, a + 1, a + 2, a + 1, a + 3, a + 2)
    }
  }
  const ridgeGeometry = new THREE.BufferGeometry()
  ridgeGeometry.setAttribute('position', new THREE.Float32BufferAttribute(ridgePositions, 3))
  ridgeGeometry.setIndex(ridgeIndices)
  ridgeGeometry.computeVertexNormals()
  const ridge = new THREE.Mesh(
    ridgeGeometry,
    new THREE.MeshStandardMaterial({ color: 0x653d32, roughness: 1, side: THREE.DoubleSide })
  )
  group.add(ridge)

  // Scattered, subdued stones add scale without competing with the landscape.
  let seed = 421337
  const random = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0
    return seed / 4294967296
  }
  const rockGeometry = new THREE.DodecahedronGeometry(1, 0)
  const rockMaterial = new THREE.MeshStandardMaterial({ color: 0x684638, roughness: 1 })
  const rocks = new THREE.InstancedMesh(rockGeometry, rockMaterial, 260)
  const dummy = new THREE.Object3D()
  for (let i = 0; i < 260; i++) {
    // Spread stones over the whole walkable area, not just the northern view.
    const x = (random() - 0.5) * 216
    const z = (random() - 0.5) * 216
    const scale = 0.14 + random() * 0.48
    const groundHeight = terrainHeightAt(x, z) - 0.12
    dummy.position.set(x, groundHeight + scale * 0.35, z)
    dummy.rotation.set(random() * 0.5, random() * Math.PI, random() * 0.35)
    dummy.scale.set(scale * (0.8 + random() * 0.8), scale * 0.55, scale)
    dummy.updateMatrix()
    rocks.setMatrixAt(i, dummy.matrix)
  }
  rocks.instanceMatrix.needsUpdate = true
  group.add(rocks)

  const sunlight = new THREE.DirectionalLight(0xffc49a, 2.0)
  sunlight.position.set(-35, 24, -45)
  group.add(sunlight)
  group.add(new THREE.HemisphereLight(0xd69a78, 0x43251e, 1.0))

  return { group, setStoryLabels }
}
