/**
 * An illustrative Venusian surface beneath the planet's dense cloud deck.
 * The landscape evokes basaltic volcanic plains and distant tessera-like uplands;
 * it is not a reconstruction of a specific radar observation or landing site.
 * @param {typeof import('three')} THREE
 */
export function createVenusSurface(THREE) {
  const group = new THREE.Group()
  group.name = 'Venus surface · volcanic plains'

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
          vec3 horizon = vec3(0.99, 0.86, 0.60);
          vec3 middle = vec3(0.86, 0.72, 0.48);
          vec3 zenith = vec3(0.67, 0.57, 0.40);
          vec3 color = mix(horizon, middle, smoothstep(0.015, 0.42, h));
          color = mix(color, zenith, smoothstep(0.35, 0.96, h));
          float haze = exp(-pow((h - 0.10) * 8.0, 2.0));
          color += vec3(0.10, 0.075, 0.035) * haze;
          gl_FragColor = vec4(color, 1.0);
        }
      `
    })
  )
  sky.renderOrder = -10
  group.add(sky)

  const terrainSize = 240
  const segments = 180
  const terrainGeometry = new THREE.PlaneGeometry(terrainSize, terrainSize, segments, segments)
  terrainGeometry.rotateX(-Math.PI / 2)

  /** @param {number} x @param {number} z */
  const terrainHeightAt = (x, z) => {
    const broad = Math.sin(x * 0.025 + z * 0.014) * 0.62
      + Math.cos(z * 0.031 - x * 0.018) * 0.38
    const lowRidges = Math.sin(x * 0.052 + z * 0.019) * 0.18
      + Math.cos(z * 0.061 - x * 0.027) * 0.12
    const gentleRise = 0.32 * Math.exp(-Math.pow((z + 32) / 45, 2))
    return broad * 0.62 + lowRidges * 0.55 + gentleRise
  }

  const positions = terrainGeometry.attributes.position
  for (let i = 0; i < positions.count; i++) {
    positions.setY(i, terrainHeightAt(positions.getX(i), positions.getZ(i)))
  }
  terrainGeometry.computeVertexNormals()
  const terrain = new THREE.Mesh(
    terrainGeometry,
    new THREE.MeshStandardMaterial({ color: 0xc0a16a, roughness: 1, metalness: 0 })
  )
  terrain.position.y = -0.12
  terrain.receiveShadow = true
  group.add(terrain)

   // Low, broad tessera-like plateaus break the horizon without forming a mountain.
  const ridgePositions = []
  const ridgeIndices = []
  const ridgeWidth = 240
  const ridgeSegments = 180
  for (let i = 0; i <= ridgeSegments; i++) {
    const x = -ridgeWidth / 2 + ridgeWidth * i / ridgeSegments
    const folds = 0.75 + Math.sin(i * 0.17) * 0.28 + Math.sin(i * 0.43) * 0.16
    const uplands = 1.7 * Math.exp(-Math.pow((x + 42) / 32, 2))
      + 1.25 * Math.exp(-Math.pow((x - 35) / 38, 2))
      + 0.65 * Math.exp(-Math.pow(x / 22, 2))
    const edge = Math.max(0, Math.min(1, (ridgeWidth / 2 - Math.abs(x)) / 28))
    const taper = edge * edge * (3 - 2 * edge)
    const ground = terrainHeightAt(x, -94) - 0.12 - 0.03
    const height = (folds + uplands) * taper
    ridgePositions.push(x, ground, -94, x, ground + height, -94)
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
    new THREE.MeshStandardMaterial({
      color: 0x9b8050,
      roughness: 1,
      side: THREE.DoubleSide
    })
  )
  group.add(ridge)

  // Broad, low fractured slabs break up the otherwise smooth volcanic plain.
  let seed = 8675309
  const random = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0
    return seed / 4294967296
  }
  const slabGeometry = new THREE.DodecahedronGeometry(1, 0)
  const slabMaterial = new THREE.MeshStandardMaterial({ color: 0x8d754b, roughness: 1 })
  const slabs = new THREE.InstancedMesh(slabGeometry, slabMaterial, 92)
  const dummy = new THREE.Object3D()
  for (let i = 0; i < 92; i++) {
    const x = (random() - 0.5) * 108
    const z = 7 - random() * 84
    const scale = 0.22 + random() * 0.52
    const slabHeight = scale * 0.22
    dummy.position.set(x, terrainHeightAt(x, z) - 0.12 + slabHeight, z)
    // Keep slabs level so their lower faces meet the uneven terrain instead of hovering.
    dummy.rotation.set(0, random() * Math.PI, 0)
    dummy.scale.set(scale * (1.2 + random() * 1.8), slabHeight, scale * (0.8 + random() * 1.4))
    dummy.updateMatrix()
    slabs.setMatrixAt(i, dummy.matrix)
  }
  slabs.instanceMatrix.needsUpdate = true
  group.add(slabs)

  // Sunlight is heavily scattered by the deep atmosphere; use broad diffuse light.
  group.add(new THREE.HemisphereLight(0xffe6ad, 0x59472b, 1.55))
  const diffuseLight = new THREE.DirectionalLight(0xffe2a8, 0.62)
  diffuseLight.position.set(-28, 16, -48)
  group.add(diffuseLight)

  return { group }
}
