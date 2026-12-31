/**
 * An illustrative airless Mercury surface with ancient impact terrain.
 * Crater shapes and the horizon are procedural, not a reconstruction of a
 * particular MESSENGER or BepiColombo observation.
 * @param {typeof import('three')} THREE
 */
export function createMercurySurface(THREE) {
  const group = new THREE.Group()
  group.name = 'Mercury surface · ancient cratered highlands'

  // Mercury has virtually no atmosphere: the sky remains black down to the horizon.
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
          vec3 horizon = vec3(0.012, 0.014, 0.018);
          vec3 zenith = vec3(0.0015, 0.002, 0.004);
          vec3 color = mix(horizon, zenith, smoothstep(0.0, 0.32, h));
          gl_FragColor = vec4(color, 1.0);
        }
      `
    })
  )
  sky.renderOrder = -10
  group.add(sky)

  // A sparse, subdued star field remains visible against Mercury's airless black sky.
  // Keep a small exclusion cone around the Sun to preserve its glare and prominence.
  let starSeed = 84271
  const starRandom = () => {
    starSeed = (starSeed * 1664525 + 1013904223) >>> 0
    return starSeed / 4294967296
  }
  const sunDirection = new THREE.Vector3(-58, 38, -132).normalize()
  const starPositions = []
  for (let i = 0; i < 420; i++) {
    const y = 0.025 + starRandom() * 0.975
    const azimuth = starRandom() * Math.PI * 2
    const horizontal = Math.sqrt(1 - y * y)
    const direction = new THREE.Vector3(
      Math.cos(azimuth) * horizontal,
      y,
      Math.sin(azimuth) * horizontal
    )
    if (direction.dot(sunDirection) > 0.985) continue
    starPositions.push(direction.x * 178, direction.y * 178, direction.z * 178)
  }
  const starGeometry = new THREE.BufferGeometry()
  starGeometry.setAttribute('position', new THREE.Float32BufferAttribute(starPositions, 3))
  const stars = new THREE.Points(
    starGeometry,
    new THREE.PointsMaterial({
      color: 0xc8d7f0,
      size: 1.35,
      sizeAttenuation: false,
      transparent: true,
      opacity: 0.62,
      depthWrite: false
    })
  )
  stars.renderOrder = -5
  group.add(stars)

  // Mercury's Sun is about 2.6 times wider in the sky than Earth's.
  const sun = new THREE.Mesh(
    new THREE.SphereGeometry(3.5, 32, 24),
    new THREE.MeshBasicMaterial({ color: 0xfff1cf, fog: false })
  )
  sun.position.set(-58, 38, -132)
  group.add(sun)

  const sunLabel = new THREE.Sprite(new THREE.SpriteMaterial({
    transparent: true,
    depthTest: false,
    depthWrite: false
  }))
  sunLabel.position.copy(sun.position).add(new THREE.Vector3(0, 4.5, 0))
  sunLabel.scale.set(9, 2.25, 1)
  sunLabel.renderOrder = 20
  sunLabel.visible = false
  group.add(sunLabel)

  /** @param {string | null} name */
  function setSunLabel(name) {
    if (!name) {
      sunLabel.visible = false
      return
    }
    sunLabel.material.map?.dispose()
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
    sunLabel.material.map = new THREE.CanvasTexture(canvas)
    sunLabel.material.map.colorSpace = THREE.SRGBColorSpace
    sunLabel.material.needsUpdate = true
    sunLabel.visible = true
  }

  const terrainSize = 240
  const segments = 220
  const craters = [
    { x: -18, z: -43, radius: 21, depth: 2.8, rim: 1.5 },
    { x: 39, z: -72, radius: 13, depth: 1.9, rim: 1.0 },
    { x: 51, z: -17, radius: 8, depth: 1.15, rim: 0.65 },
    { x: -68, z: -91, radius: 11, depth: 1.5, rim: 0.9 },
    { x: 5, z: 24, radius: 7, depth: 0.9, rim: 0.55 },
    { x: -53, z: 4, radius: 5, depth: 0.7, rim: 0.42 }
  ]

  /** @param {number} x @param {number} z */
  const terrainHeightAt = (x, z) => {
    let height = Math.sin(x * 0.018 + z * 0.013) * 0.22
      + Math.cos(z * 0.024 - x * 0.016) * 0.16
    for (const crater of craters) {
      const dx = x - crater.x
      const dz = z - crater.z
      const radius = Math.sqrt(dx * dx + dz * dz) / crater.radius
      const bowl = -crater.depth * Math.exp(-Math.pow(radius / 0.66, 2) * 1.7)
      const rim = crater.rim * Math.exp(-Math.pow((radius - 0.94) / 0.105, 2))
      height += bowl + rim
    }
    return height
  }

  const terrainGeometry = new THREE.PlaneGeometry(terrainSize, terrainSize, segments, segments)
  terrainGeometry.rotateX(-Math.PI / 2)
  const positions = terrainGeometry.attributes.position
  for (let i = 0; i < positions.count; i++) {
    positions.setY(i, terrainHeightAt(positions.getX(i), positions.getZ(i)))
  }
  terrainGeometry.computeVertexNormals()

  const terrain = new THREE.Mesh(
    terrainGeometry,
    new THREE.MeshStandardMaterial({
      color: 0x827b70,
      roughness: 1,
      metalness: 0
    })
  )
  terrain.position.y = -0.12
  terrain.receiveShadow = true
  group.add(terrain)

  // Sparse, low ejecta fragments sit directly on the procedural ground.
  let seed = 193207
  const random = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0
    return seed / 4294967296
  }
  const fragmentGeometry = new THREE.DodecahedronGeometry(1, 0)
  const fragmentMaterial = new THREE.MeshStandardMaterial({ color: 0x625d55, roughness: 1 })
  const fragments = new THREE.InstancedMesh(fragmentGeometry, fragmentMaterial, 58)
  const dummy = new THREE.Object3D()
  for (let i = 0; i < 58; i++) {
    const x = (random() - 0.5) * 104
    const z = 12 - random() * 105
    const scale = 0.10 + random() * 0.25
    const height = scale * 0.42
    dummy.position.set(x, terrainHeightAt(x, z) - 0.12 + height, z)
    dummy.rotation.set(random() * 0.18, random() * Math.PI, random() * 0.16)
    dummy.scale.set(scale * (0.8 + random()), height, scale * (0.8 + random()))
    dummy.updateMatrix()
    fragments.setMatrixAt(i, dummy.matrix)
  }
  fragments.instanceMatrix.needsUpdate = true
  group.add(fragments)

  // With no air to diffuse sunlight, shadows are crisp and contrast is high.
  const sunlight = new THREE.DirectionalLight(0xffedcf, 3.0)
  sunlight.position.set(-58, 38, -132)
  group.add(sunlight)
  group.add(new THREE.HemisphereLight(0xb7b0a5, 0x252321, 0.32))

  return { group, setSunLabel }
}
