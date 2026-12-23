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

      float hash21(vec2 p) {
        p = fract(p * vec2(123.34, 456.21));
        p += dot(p, p + 45.32);
        return fract(p.x * p.y);
      }

      float noise21(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        float a = hash21(i);
        float b = hash21(i + vec2(1.0, 0.0));
        float c = hash21(i + vec2(0.0, 1.0));
        float d = hash21(i + vec2(1.0, 1.0));
        return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
      }

      float fbm(vec2 p) {
        float value = 0.0;
        float amplitude = 0.5;
        for (int i = 0; i < 4; i++) {
          value += noise21(p) * amplitude;
          p = p * 2.03 + vec2(17.1, 9.2);
          amplitude *= 0.5;
        }
        return value;
      }

      void main() {
        float radius = length(vLocalPosition.xy);
        float angle = atan(vLocalPosition.y, vLocalPosition.x);

        float innerFade = smoothstep(0.225, 0.275, radius);
        float outerFade = 1.0 - smoothstep(0.70, 0.86, radius);

        // Slowly orbiting, irregular plasma structures replace the old
        // intersecting sine waves that produced a conspicuous checkerboard.
        float warp = (noise21(vec2(angle * 2.4, radius * 8.0)) - 0.5) * 0.42;
        float flowAngle = angle - uTime * 0.11 + warp;
        vec2 flow = vec2(flowAngle * 3.2, radius * 10.0 - uTime * 0.16);
        float clouds = fbm(flow);
        float fineStructure = noise21(flow * 3.1 + vec2(4.7, -uTime * 0.08));
        float plasma = clamp(clouds * 1.35 + fineStructure * 0.22, 0.0, 1.0);

        // A hot inner rim and a strongly asymmetric Doppler-brightened side.
        float innerHeat = exp(-pow((radius - 0.295) * 17.0, 2.0));
        float approachingSide = 0.5 + 0.5 * cos(angle - 1.0);
        float doppler = 0.24 + 0.76 * pow(approachingSide, 1.7);
        float brightness = (0.28 + plasma * 0.92 + innerHeat * 0.48) * doppler;

        vec3 deepRed = vec3(0.20, 0.018, 0.004);
        vec3 orange = vec3(1.00, 0.16, 0.018);
        vec3 gold = vec3(1.00, 0.66, 0.27);
        vec3 color = mix(deepRed, orange, smoothstep(0.12, 0.72, brightness));
        color = mix(color, gold, clamp(innerHeat * 0.82 + plasma * 0.12, 0.0, 0.88));

        float alpha = innerFade * outerFade * (0.30 + plasma * 0.70) * doppler;
        gl_FragColor = vec4(color * (0.62 + brightness * 0.82), alpha * 0.90);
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
