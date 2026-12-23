import * as THREE from 'three'

/**
 * Create a stylised, scientifically inspired model of Sagittarius A*.
 *
 * The geometry is deliberately exaggerated for visibility at Stardrift's
 * galactic scale. It is an illustration, not a physically scaled simulation.
 *
 * @returns {{ group: THREE.Group, update: (elapsedSeconds: number) => void }}
 */
export function createBlackHole() {
  const group = new THREE.Group()
  group.name = 'Sagittarius A* · black hole'

  // The event horizon is represented by a perfectly dark sphere.
  const shadow = new THREE.Mesh(
    new THREE.SphereGeometry(0.15, 48, 32),
    new THREE.MeshBasicMaterial({ color: 0x000000 })
  )
  shadow.name = 'Black-hole shadow'
  group.add(shadow)

  // A thin, bright ring suggests the strongly lensed photon ring.
  const photonRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.205, 0.012, 10, 160),
    new THREE.MeshBasicMaterial({
      color: 0xffd9a0,
      transparent: true,
      opacity: 0.92,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    })
  )
  photonRing.name = 'Photon ring · illustrative'
  photonRing.rotation.x = Math.PI / 2
  group.add(photonRing)

  // The accretion disk lies in the galactic plane. Its shader combines
  // turbulent filaments, a hot inner edge and a directional brightness boost.
  const diskGeometry = new THREE.RingGeometry(0.225, 0.86, 256, 24)
  const diskMaterial = new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 }
    },
    vertexShader: `
      varying vec3 vLocalPosition;
      void main() {
        vLocalPosition = position;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform float uTime;
      varying vec3 vLocalPosition;

      void main() {
        float radius = length(vLocalPosition.xy);
        float angle = atan(vLocalPosition.y, vLocalPosition.x);
        float innerFade = smoothstep(0.225, 0.29, radius);
        float outerFade = 1.0 - smoothstep(0.73, 0.86, radius);
        float turbulenceA = sin(angle * 19.0 - radius * 76.0 + uTime * 1.4);
        float turbulenceB = sin(angle * 37.0 + radius * 43.0 - uTime * 0.8);
        float filaments = 0.78 + 0.13 * turbulenceA + 0.09 * turbulenceB;
        float innerHeat = exp(-pow((radius - 0.31) * 7.0, 2.0));
        float doppler = 0.58 + 0.42 * (0.5 + 0.5 * cos(angle - 1.1));
        float alpha = innerFade * outerFade * filaments * doppler;

        vec3 outerColor = vec3(0.72, 0.12, 0.025);
        vec3 middleColor = vec3(1.0, 0.34, 0.055);
        vec3 hotColor = vec3(1.0, 0.83, 0.48);
        float heatMix = 1.0 - smoothstep(0.27, 0.43, radius);
        vec3 color = mix(outerColor, middleColor, smoothstep(0.42, 0.68, filaments));
        color = mix(color, hotColor, clamp(innerHeat * 0.78 + heatMix * 0.18, 0.0, 0.92));
        gl_FragColor = vec4(color, alpha * 0.88);
      }
    `,
    transparent: true,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
    depthWrite: false,
    toneMapped: false
  })

  const disk = new THREE.Mesh(diskGeometry, diskMaterial)
  disk.name = 'Turbulent accretion disk'
  disk.rotation.x = Math.PI / 2
  group.add(disk)

  // A very faint outer halo separates the disk from the surrounding star field.
  const halo = new THREE.Mesh(
    new THREE.TorusGeometry(0.57, 0.075, 12, 160),
    new THREE.MeshBasicMaterial({
      color: 0xff6a26,
      transparent: true,
      opacity: 0.12,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    })
  )
  halo.name = 'Accretion glow'
  halo.rotation.x = Math.PI / 2
  group.add(halo)

  const labelCanvas = document.createElement('canvas')
  labelCanvas.width = 512
  labelCanvas.height = 96
  const context = labelCanvas.getContext('2d')
  if (context) {
    context.font = 'bold 42px system-ui'
    context.fillStyle = '#d9f4ff'
    context.textAlign = 'center'
    context.shadowColor = '#54cfff'
    context.shadowBlur = 12
    context.fillText('SAGITTARIUS A*', 256, 58)
  }
  const labelTexture = new THREE.CanvasTexture(labelCanvas)
  const label = new THREE.Sprite(new THREE.SpriteMaterial({
    map: labelTexture,
    transparent: true,
    depthWrite: false
  }))
  label.name = 'Sagittarius A* label'
  label.position.set(0, 1.12, 0)
  label.scale.set(1.15, 0.22, 1)
  group.add(label)

  return {
    group,
    update(elapsedSeconds) {
      diskMaterial.uniforms.uTime.value = elapsedSeconds
      disk.rotation.z = elapsedSeconds * 0.035
      halo.rotation.z = -elapsedSeconds * 0.012
    }
  }
}
