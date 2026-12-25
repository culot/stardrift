// @ts-check

import * as THREE from 'three'

/**
 * Create a restrained, world-space star field for the Solar System view.
 *
 * Three shallow spherical layers give the background a little parallax as the
 * camera moves, while keeping every star far beyond the planetary scene.
 *
 * @returns {THREE.Group}
 */
export function createSolarBackground() {
  const group = new THREE.Group()
  group.name = 'Solar System distant star field'

  let state = 0x5a17d12f
  function random() {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0
    return state / 4294967296
  }

  const layers = [
    { count: 1100, radius: 310, size: [1.1, 1.8], brightness: [0.48, 0.72] },
    { count: 900, radius: 345, size: [1.2, 2.2], brightness: [0.55, 0.82] },
    { count: 600, radius: 380, size: [1.3, 2.6], brightness: [0.62, 0.92] }
  ]
  const count = layers.reduce((sum, layer) => sum + layer.count, 0)
  const positions = new Float32Array(count * 3)
  const colors = new Float32Array(count * 3)
  const sizes = new Float32Array(count)
  const brightness = new Float32Array(count)

  const palettes = [
    [0.72, 0.82, 1.0],
    [1.0, 0.88, 0.72],
    [0.86, 0.91, 1.0],
    [1.0, 0.97, 0.9]
  ]

  let index = 0
  for (const layer of layers) {
    for (let i = 0; i < layer.count; i++, index++) {
      const y = random() * 2 - 1
      const angle = random() * Math.PI * 2
      const horizontal = Math.sqrt(1 - y * y)
      const radius = layer.radius + (random() - 0.5) * 1.5
      const offset = index * 3

      positions[offset] = Math.cos(angle) * horizontal * radius
      positions[offset + 1] = y * radius
      positions[offset + 2] = Math.sin(angle) * horizontal * radius

      const palette = palettes[Math.floor(random() * palettes.length)] ?? palettes[0]
      const tint = 0.82 + random() * 0.18
      colors[offset] = palette[0] * tint
      colors[offset + 1] = palette[1] * tint
      colors[offset + 2] = palette[2] * tint
      sizes[index] = layer.size[0] + random() * (layer.size[1] - layer.size[0])
      brightness[index] = layer.brightness[0] + random() * (layer.brightness[1] - layer.brightness[0])
    }
  }

  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3))
  geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3))
  geometry.setAttribute('aSize', new THREE.Float32BufferAttribute(sizes, 1))
  geometry.setAttribute('aBrightness', new THREE.Float32BufferAttribute(brightness, 1))

  const material = new THREE.ShaderMaterial({
    uniforms: {
      uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 2) }
    },
    vertexShader: `
      attribute vec3 color;
      attribute float aSize;
      attribute float aBrightness;
      varying vec3 vColor;
      varying float vBrightness;
      uniform float uPixelRatio;
      void main() {
        vColor = color;
        vBrightness = aBrightness;
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        gl_PointSize = aSize * uPixelRatio;
        gl_Position = projectionMatrix * mvPosition;
      }
    `,
    fragmentShader: `
      varying vec3 vColor;
      varying float vBrightness;
      void main() {
        vec2 point = gl_PointCoord - vec2(0.5);
        float radius = length(point) * 2.0;
        if (radius > 1.0) discard;
        float edge = 1.0 - smoothstep(0.35, 1.0, radius);
        gl_FragColor = vec4(vColor, edge * vBrightness);
      }
    `,
    transparent: true,
    depthWrite: false,
    // The camera-attached cosmic sky writes depth across the whole view.
    // These distant stars must render over that sky, but before solar objects.
    depthTest: false,
    vertexColors: true,
    blending: THREE.AdditiveBlending
  })

  const stars = new THREE.Points(geometry, material)
  stars.name = 'Distant stars · three visible depth layers'
  stars.frustumCulled = false
  stars.renderOrder = -10
  group.add(stars)

  return group
}
