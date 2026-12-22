// @ts-check

import * as THREE from 'three'

/**
 * Create a subtle, camera-relative cosmic background.
 *
 * The background is deliberately independent of the Milky Way group:
 * it remains visible when changing galaxy layers and does not rotate with
 * the galactic model.
 *
 * @param {THREE.PerspectiveCamera} camera
 * @returns {THREE.Group}
 */
export function createCosmicBackground(camera) {
  const background = new THREE.Group()
  background.name = 'Cosmic background'
  camera.add(background)

  const skyGeometry = new THREE.SphereGeometry(220, 48, 32)
  const skyMaterial = new THREE.ShaderMaterial({
    uniforms: {},
    vertexShader: `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      varying vec2 vUv;

      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
      }

      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
          mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
          f.y
        );
      }

      float fbm(vec2 p) {
        float value = 0.0;
        float amplitude = 0.5;
        for (int i = 0; i < 5; i++) {
          value += noise(p) * amplitude;
          p *= 2.03;
          amplitude *= 0.5;
        }
        return value;
      }

      void main() {
        vec2 p = vUv * vec2(7.0, 3.5);
        float broad = fbm(p);
        float detail = fbm(p * 2.4 + vec2(8.3, 2.1));
        float cloud = smoothstep(0.43, 0.72, broad * 0.72 + detail * 0.48);

        vec3 blue = vec3(0.025, 0.12, 0.25);
        vec3 violet = vec3(0.12, 0.055, 0.22);
        vec3 teal = vec3(0.025, 0.15, 0.17);
        vec3 tint = mix(blue, violet, smoothstep(0.15, 0.85, vUv.x));
        tint = mix(tint, teal, smoothstep(0.55, 0.95, vUv.y) * 0.35);

        vec3 base = vec3(0.003, 0.006, 0.018);
        vec3 color = base + tint * cloud * 0.36;
        gl_FragColor = vec4(color, 1.0);
      }
    `,
    side: THREE.BackSide,
    transparent: false,
    depthWrite: true,
    depthTest: true
  })

  const sky = new THREE.Mesh(skyGeometry, skyMaterial)
  sky.name = 'Diffuse nebula clouds'
  sky.renderOrder = -1000
  background.add(sky)

  // A deterministic, sparse starfield on a distant spherical shell.
  let state = 0x71c0ffee
  function random() {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0
    return state / 4294967296
  }

  const starCount = 1800
  const positions = new Float32Array(starCount * 3)
  const colors = new Float32Array(starCount * 3)

  for (let i = 0; i < starCount; i++) {
    const y = random() * 2 - 1
    const angle = random() * Math.PI * 2
    const radius = Math.sqrt(1 - y * y)
    const distance = 217.5 + random() * 1.5
    const offset = i * 3

    positions[offset] = Math.cos(angle) * radius * distance
    positions[offset + 1] = y * distance
    positions[offset + 2] = Math.sin(angle) * radius * distance

    const tint = random()
    colors[offset] = 0.48 + tint * 0.28
    colors[offset + 1] = 0.58 + tint * 0.25
    colors[offset + 2] = 0.72 + tint * 0.28
  }

  const starGeometry = new THREE.BufferGeometry()
  starGeometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3))
  starGeometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3))

  const starMaterial = new THREE.ShaderMaterial({
    vertexShader: `
      attribute vec3 color;
      varying vec3 vColor;
      void main() {
        vColor = color;
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        gl_PointSize = 1.35;
        gl_Position = projectionMatrix * mvPosition;
      }
    `,
    fragmentShader: `
      varying vec3 vColor;
      void main() {
        vec2 p = gl_PointCoord - vec2(0.5);
        float r = length(p);
        if (r > 0.5) discard;
        float alpha = 1.0 - smoothstep(0.18, 0.5, r);
        gl_FragColor = vec4(vColor, alpha * 0.82);
      }
    `,
    transparent: true,
    depthWrite: false,
    depthTest: true,
    vertexColors: true
  })

  const stars = new THREE.Points(starGeometry, starMaterial)
  stars.name = 'Distant background stars'
  stars.renderOrder = -999
  background.add(stars)

  // Canvas-painted diffuse spiral galaxies: deliberately faint background details.
  function createGalaxyTexture() {
    const canvas = document.createElement('canvas')
    canvas.width = 256
    canvas.height = 128
    const context = canvas.getContext('2d')
    if (!context) throw new Error('Unable to create galaxy texture.')

    context.translate(128, 64)
    context.scale(1, 0.52)

    const glow = context.createRadialGradient(0, 0, 2, 0, 0, 105)
    glow.addColorStop(0, 'rgba(190,220,255,0.42)')
    glow.addColorStop(0.18, 'rgba(100,155,220,0.20)')
    glow.addColorStop(0.55, 'rgba(70,105,175,0.07)')
    glow.addColorStop(1, 'rgba(30,55,110,0)')
    context.fillStyle = glow
    context.beginPath()
    context.arc(0, 0, 105, 0, Math.PI * 2)
    context.fill()

    for (let arm = 0; arm < 2; arm++) {
      context.save()
      context.rotate(arm * Math.PI)
      context.beginPath()
      for (let step = 0; step <= 100; step++) {
        const t = step / 100
        const angle = t * Math.PI * 2.2
        const radius = 5 + t * 88
        const x = Math.cos(angle) * radius
        const y = Math.sin(angle) * radius
        if (step === 0) context.moveTo(x, y)
        else context.lineTo(x, y)
      }
      context.strokeStyle = 'rgba(145,190,245,0.12)'
      context.lineWidth = 5
      context.stroke()
      context.restore()
    }

    const core = context.createRadialGradient(0, 0, 0, 0, 0, 22)
    core.addColorStop(0, 'rgba(225,235,255,0.48)')
    core.addColorStop(1, 'rgba(130,170,230,0)')
    context.fillStyle = core
    context.beginPath()
    context.arc(0, 0, 22, 0, Math.PI * 2)
    context.fill()

    const texture = new THREE.CanvasTexture(canvas)
    texture.colorSpace = THREE.SRGBColorSpace
    return texture
  }

  const galaxyTexture = createGalaxyTexture()
  /** @type {{ position: [number, number, number], scale: [number, number, number], opacity: number }[]} */
  const galaxies = [
    { position: [-82, 48, -185], scale: [15, 7.5, 1], opacity: 0.48 },
    { position: [112, -38, -170], scale: [11, 5.5, 1], opacity: 0.34 },
    { position: [-138, -76, -145], scale: [8, 4, 1], opacity: 0.28 }
  ]

  for (const item of galaxies) {
    const material = new THREE.SpriteMaterial({
      map: galaxyTexture,
      color: 0xb9d7ff,
      transparent: true,
      opacity: item.opacity,
      depthWrite: false,
      depthTest: true,
      blending: THREE.AdditiveBlending
    })
    const sprite = new THREE.Sprite(material)
    sprite.position.set(...item.position)
    sprite.scale.set(...item.scale)
    sprite.name = 'Distant spiral galaxy'
    sprite.renderOrder = -998
    background.add(sprite)
  }

  return background
}
