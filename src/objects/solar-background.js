// @ts-check

import * as THREE from 'three'

/**
 * Create a restrained, camera-relative star field for the Solar System view.
 *
 * Keeping this layer attached to the camera makes it independent of the
 * planetary scene's scale and prevents nearby objects from occluding it.
 *
 * @param {THREE.PerspectiveCamera} camera
 * @returns {THREE.Group}
 */
export function createSolarBackground(camera) {
  const group = new THREE.Group()
  group.name = 'Solar System star field'
  camera.add(group)

  let state = 0x5a17d12f
  function random() {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0
    return state / 4294967296
  }

  const starCount = 2600
  const radius = 180
  const positions = new Float32Array(starCount * 3)
  const colors = new Float32Array(starCount * 3)
  const sizes = new Float32Array(starCount)
  const brightness = new Float32Array(starCount)

  const palettes = [
    [0.72, 0.82, 1.0],
    [1.0, 0.88, 0.72],
    [0.86, 0.91, 1.0],
    [1.0, 0.97, 0.9]
  ]

  for (let i = 0; i < starCount; i++) {
    const y = random() * 2 - 1
    const angle = random() * Math.PI * 2
    const horizontal = Math.sqrt(1 - y * y)
    const offset = i * 3

    positions[offset] = Math.cos(angle) * horizontal * radius
    positions[offset + 1] = y * radius
    positions[offset + 2] = Math.sin(angle) * horizontal * radius

    const palette = palettes[Math.floor(random() * palettes.length)] ?? palettes[0]
    const tint = 0.82 + random() * 0.18
    colors[offset] = palette[0] * tint
    colors[offset + 1] = palette[1] * tint
    colors[offset + 2] = palette[2] * tint
    sizes[i] = 1.0 + random() * 1.5
    brightness[i] = 0.42 + random() * 0.5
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
    depthTest: false,
    vertexColors: true,
    blending: THREE.AdditiveBlending
  })

  const stars = new THREE.Points(geometry, material)
  stars.name = 'Solar System distant stars'
  stars.frustumCulled = false
  stars.renderOrder = -1000
  group.add(stars)

  return group
}
