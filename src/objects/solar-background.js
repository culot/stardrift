// @ts-check

import * as THREE from 'three'

/**
 * Build a deterministic equirectangular star map for the Solar System sky.
 *
 * Using the scene background keeps the stars independent of camera clipping,
 * planetary distances, depth testing, and the scale of the local scene.
 *
 * @returns {THREE.CanvasTexture}
 */
export function createSolarBackground() {
  const width = 4096
  const height = 2048
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height

  const context = canvas.getContext('2d')
  if (!context) throw new Error('Unable to create the Solar System star map.')

  context.fillStyle = '#030711'
  context.fillRect(0, 0, width, height)

  let state = 0x5a17d12f
  function random() {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0
    return state / 4294967296
  }

  const palettes = [
    [174, 202, 255],
    [255, 220, 184],
    [216, 229, 255],
    [255, 250, 235],
    [195, 220, 255]
  ]

  const starCount = 5200
  for (let i = 0; i < starCount; i++) {
    // Uniformly distribute stars over the celestial sphere, not the image
    // rectangle, so the poles do not become artificially crowded.
    const vertical = random() * 2 - 1
    const longitude = random() * Math.PI * 2
    const x = longitude / (Math.PI * 2) * width
    const y = Math.acos(vertical) / Math.PI * height
    const palette = palettes[Math.floor(random() * palettes.length)] ?? palettes[0]
    const brightness = 0.24 + random() * 0.34
    const radius = random() < 0.005 ? 0.95 + random() * 0.25
      : random() < 0.12 ? 0.55 + random() * 0.20
        : 0.25 + random() * 0.25

    // Keep almost all stars as crisp pinpoints. Only a tiny fraction of
    // the brightest stars receive a restrained halo.
    if (radius > 0.95) {
      const glow = context.createRadialGradient(x, y, 0, x, y, radius * 2.2)
      glow.addColorStop(0, `rgba(${palette[0]}, ${palette[1]}, ${palette[2]}, ${brightness * 0.16})`)
      glow.addColorStop(1, `rgba(${palette[0]}, ${palette[1]}, ${palette[2]}, 0)`)
      context.fillStyle = glow
      context.beginPath()
      context.arc(x, y, radius * 2.2, 0, Math.PI * 2)
      context.fill()
    }

    context.fillStyle = `rgba(${palette[0]}, ${palette[1]}, ${palette[2]}, ${brightness})`
    context.beginPath()
    context.arc(x, y, radius, 0, Math.PI * 2)
    context.fill()
  }

  const texture = new THREE.CanvasTexture(canvas)
  texture.mapping = THREE.EquirectangularReflectionMapping
  texture.colorSpace = THREE.SRGBColorSpace
  texture.name = 'Solar System star map'
  return texture
}
