import './ui-navigation.js'
import './style.css'
import { createI18n } from './i18n.js'
import * as THREE from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import { galactocentricFromGaia } from './data/gaia.js'
import { loadGaiaCatalogue } from './data/gaia-catalogue.js'
import { generateProceduralStars } from './data/procedural-stars.js'
import { createCosmicBackground } from './data/cosmic-background.js'
import { queryGaiaSource } from './data/gaia-archive.js'
import { deepSpaceObjects, kuiperBeltConfig, heliopauseConfig } from './data/deep-space.js'
import { createDriftSession } from './drift/session.js'
import { createAmbientSound } from './drift/ambient-sound.js'
import { createDriftTravel } from './drift/travel.js'
import { createBlackHole } from './objects/black-hole.js'
import { createComets } from './objects/comets.js'
import { createStarClusters } from './objects/star-clusters.js'
import { createEarthSky } from './objects/earth-sky.js'
import { createMarsSurface } from './objects/mars-surface.js'
import { createVenusSurface } from './objects/venus-surface.js'
import { createMercurySurface } from './objects/mercury-surface.js'
import { createMoonSurface } from './objects/moon-surface.js'
import { createSolarBackground } from './objects/solar-background.js'

const i18n = createI18n()
const t = i18n.t

/**
 * Get a required DOM element.
 * @template {Element} T
 * @param {string} selector
 * @returns {T}
 */
function getRequiredElement(selector) {
  const element = document.querySelector(selector)

  if (!element) {
    throw new Error(`Required element not found: ${selector}`)
  }

  return /** @type {T} */ (element)
}

const defaultSceneBackground = new THREE.Color(0x050812)
const scene = new THREE.Scene()
scene.background = defaultSceneBackground
/** @type {THREE.Mesh | null} */
let sunSurface = null;
const camera=new THREE.PerspectiveCamera(48,innerWidth/innerHeight,.01,250);
const cosmicBackground = createCosmicBackground(camera)
scene.add(camera)
camera.position.set(0,13.5,23.4);
const renderer=new THREE.WebGLRenderer({antialias:true,powerPreference:'high-performance'});
renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.setSize(innerWidth,innerHeight);

renderer.outputColorSpace = THREE.SRGBColorSpace
const sceneContainer = document.querySelector('#scene')
if (!sceneContainer) {
  throw new Error('Scene container not found.')
}
sceneContainer.appendChild(renderer.domElement)

const controls=new OrbitControls(camera,renderer.domElement);controls.enableDamping=true;controls.dampingFactor=.065;controls.enablePan=true;controls.screenSpacePanning=true;controls.minDistance=.12;controls.maxDistance=220;controls.target.set(0,0,0);
const galaxy=new THREE.Group();scene.add(galaxy);
const starGroup=new THREE.Group();galaxy.add(starGroup);
const proceduralStarGroup=new THREE.Group();galaxy.add(proceduralStarGroup);
const markerGroup=new THREE.Group();galaxy.add(markerGroup);
// Separate local coordinate system: 1 scene unit = 1 AU.
const SOLAR_DISPLAY_SCALE = 1.25
const solarSystem=new THREE.Group();
solarSystem.scale.setScalar(SOLAR_DISPLAY_SCALE)
solarSystem.visible=false;
scene.add(solarSystem);
const solarBackground = createSolarBackground()
const observerCoordinates = (() => {
  const fallback = { latitude: 49.6116, longitude: 6.1319 };
  try {
    const storedLatitude = localStorage.getItem('stardrift.observer.latitude');
    const storedLongitude = localStorage.getItem('stardrift.observer.longitude');
    const latitude = storedLatitude === null ? NaN : Number(storedLatitude);
    const longitude = storedLongitude === null ? NaN : Number(storedLongitude);
    return {
      latitude: Number.isFinite(latitude) && latitude >= -90 && latitude <= 90 ? latitude : fallback.latitude,
      longitude: Number.isFinite(longitude) && longitude >= -180 && longitude <= 180 ? longitude : fallback.longitude
    };
  } catch {
    return fallback;
  }
})();
const earthSky = createEarthSky(THREE, observerCoordinates);
earthSky.group.visible = false;
earthSky.celestialGroup.visible = false;
scene.add(earthSky.group);
scene.add(earthSky.celestialGroup);
const marsSurface = createMarsSurface(THREE, createPlanetTexture('Earth'));
marsSurface.group.visible = false;
scene.add(marsSurface.group);
const venusSurface = createVenusSurface(THREE);
venusSurface.group.visible = false;
scene.add(venusSurface.group);
const mercurySurface = createMercurySurface(THREE);
mercurySurface.group.visible = false;
scene.add(mercurySurface.group);
const moonSurface = createMoonSurface(THREE, createPlanetTexture('Earth'));
moonSurface.group.visible = false;
scene.add(moonSurface.group);
let viewMode='galaxy';
let viewTransitioning=false;
let cameraAnimationToken=0;
const raycaster=new THREE.Raycaster();raycaster.params.Points.threshold=.11;

const pointer = new THREE.Vector2()

/** @type {THREE.Points | null} */
let starPoints = null

/** @type {Float32Array | null} */
let starPositions = null

/** @type {Float32Array | null} */
let starMeta = null

/** @type {Uint32Array | null} */
let starRenderIndices = null


/**
 * @param {Float32Array} positions
 * @param {Float32Array | null} colors
 * @param {number} [sizes]
 * @param {number} [brightness]
 * @param {THREE.Blending} [blending]
 * @param {number} [haloStrength]
 */
function makePointCloud(positions,colors,sizes=1.0,brightness=1.0,blending=THREE.AdditiveBlending,haloStrength=.18){
 const geo=new THREE.BufferGeometry();
 geo.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));
 if(colors)geo.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));
 const mat=new THREE.ShaderMaterial({
  uniforms:{uPixelRatio:{value:Math.min(devicePixelRatio,2)},uViewportHeight:{value:innerHeight},uPointSize:{value:sizes*2.0},uBrightness:{value:brightness},uHaloStrength:{value:haloStrength}},

vertexShader:`attribute vec3 color; varying vec3 vColor;
 uniform float uPixelRatio; uniform float uViewportHeight; uniform float uPointSize;
 void main(){
   vColor=color;
   vec4 mv=modelViewMatrix*vec4(position,1.0);
   float focal=uViewportHeight/(2.0*tan(radians(48.0)*0.5));
   gl_PointSize=clamp(uPointSize*focal/max(0.1,-mv.z)*uPixelRatio,1.0,8.0);
   gl_Position=projectionMatrix*mv;
 }`,

fragmentShader:`varying vec3 vColor;
 uniform float uBrightness;
 uniform float uHaloStrength;
 void main(){
   vec2 q=gl_PointCoord-vec2(0.5);
   float r=length(q)*2.0;
   if(r>1.0)discard;

   // Bright stellar core with a soft outer falloff.
   float core=1.0-smoothstep(0.0,0.42,r);
   float halo=1.0-smoothstep(0.15,1.0,r);
   float alpha=core*0.95+halo*uHaloStrength;

   vec3 color=vColor*(0.75+core*0.65)*uBrightness;
   gl_FragColor=vec4(color,alpha*uBrightness);
 }`,

  transparent:true,depthWrite:false,vertexColors:false,blending
 });
 const points=new THREE.Points(geo,mat);points.frustumCulled=false;return points;
}

/**
 * @param {THREE.Vector3[]} points
 * @param {THREE.ColorRepresentation} color
 * @param {number} [opacity]
 */
function line(points,color,opacity=.55){
 const g=new THREE.BufferGeometry().setFromPoints(points);
 const m=new THREE.LineBasicMaterial({color,transparent:true,opacity});
 return new THREE.Line(g,m);
}
/**
 * @param {number} x
 * @param {number} y
 * @param {number} z
 * @param {THREE.ColorRepresentation} color
 * @param {number} size
 * @param {string} label
 */
function addMarker(x,y,z,color,size,label){
 const mesh=new THREE.Mesh(new THREE.SphereGeometry(size,16,12),new THREE.MeshBasicMaterial({color}));
 mesh.position.set(x,y,z);markerGroup.add(mesh);
 const sprite=new THREE.Sprite(new THREE.SpriteMaterial({map:textTexture(label),transparent:true,depthWrite:false}));
 sprite.position.set(x,y+size*2.8,z);sprite.scale.set(Math.max(.75,label.length*.09),.22,1);markerGroup.add(sprite);
}

/**
 * @param {string} text
 */
function textTexture(text){
 const c = document.createElement('canvas')
 c.width = 512
 c.height = 96
 
 const context = c.getContext('2d')
 
 if (!context) {
   throw new Error('Unable to create canvas rendering context.')
 }
 
 context.font = 'bold 42px system-ui'
 context.fillStyle = '#d9f4ff'
 context.shadowColor = '#58cfff'
 context.shadowBlur = 12
 context.fillText(text, 8, 60)
 const t=new THREE.CanvasTexture(c);return t;
}

/**
 * Build a deterministic, illustrative equirectangular planet surface map.
 * @param {string} name
 * @returns {THREE.CanvasTexture}
 */
/**
 * Major natural satellites shown in the Solar System view.
 * Orbital radii, sizes and phases are deliberately exaggerated for legibility.
 * @type {{name:string,parent:string,orbitRadius:number,size:number,angle:number,distanceKm:number,description:string}[]}
 */
const naturalSatellites = [
  { name:'Phobos', parent:'Mars', orbitRadius:.19, size:.026, angle:.55, distanceKm:9376, description:'Mars’s larger moon. Mean orbital distance: about 9,376 km. Its size and orbital separation are exaggerated.' },
  { name:'Deimos', parent:'Mars', orbitRadius:.31, size:.022, angle:2.35, distanceKm:23463, description:'Mars’s smaller, outer moon. Mean orbital distance: about 23,463 km. Its size and orbital separation are exaggerated.' },
  { name:'Io', parent:'Jupiter', orbitRadius:.43, size:.052, angle:.25, distanceKm:421700, description:'Jupiter’s volcanically active moon, covered with sulphur-rich deposits. Mean orbital distance: about 421,700 km. Its size and orbital separation are exaggerated.' },
  { name:'Europa', parent:'Jupiter', orbitRadius:.57, size:.047, angle:1.55, distanceKm:671100, description:'Jupiter’s icy moon, whose fractured crust may conceal a global subsurface ocean. Mean orbital distance: about 671,100 km. Its size and orbital separation are exaggerated.' },
  { name:'Ganymede', parent:'Jupiter', orbitRadius:.75, size:.061, angle:2.85, distanceKm:1070400, description:'The largest moon in the Solar System, with its own magnetic field. Mean orbital distance: about 1,070,400 km. Its size and orbital separation are exaggerated.' },
  { name:'Callisto', parent:'Jupiter', orbitRadius:.98, size:.054, angle:4.35, distanceKm:1882700, description:'Jupiter’s heavily cratered outer Galilean moon. Mean orbital distance: about 1,882,700 km. Its size and orbital separation are exaggerated.' },
  { name:'Mimas', parent:'Saturn', orbitRadius:.38, size:.025, angle:.15, distanceKm:185539, description:'A small icy moon of Saturn, famous for the enormous Herschel crater. Mean orbital distance: about 185,539 km. Its size and orbital separation are exaggerated.' },
  { name:'Enceladus', parent:'Saturn', orbitRadius:.48, size:.031, angle:1.05, distanceKm:237948, description:'A bright icy moon of Saturn that ejects water-rich plumes from fractures near its south pole. Mean orbital distance: about 237,948 km. Its size and orbital separation are exaggerated.' },
  { name:'Tethys', parent:'Saturn', orbitRadius:.59, size:.032, angle:2.0, distanceKm:294619, description:'An icy Saturnian moon marked by the vast Odysseus crater and Ithaca Chasma. Mean orbital distance: about 294,619 km. Its size and orbital separation are exaggerated.' },
  { name:'Dione', parent:'Saturn', orbitRadius:.70, size:.034, angle:2.9, distanceKm:377396, description:'An icy moon of Saturn with bright wispy terrain and heavily cratered regions. Mean orbital distance: about 377,396 km. Its size and orbital separation are exaggerated.' },
  { name:'Rhea', parent:'Saturn', orbitRadius:.83, size:.038, angle:3.8, distanceKm:527108, description:'Saturn’s second-largest moon, an ancient icy world covered in craters. Mean orbital distance: about 527,108 km. Its size and orbital separation are exaggerated.' },
  { name:'Titan', parent:'Saturn', orbitRadius:1.04, size:.056, angle:4.75, distanceKm:1221870, description:'Saturn’s largest moon, wrapped in a dense orange atmosphere and home to lakes and seas of liquid methane and ethane. Mean orbital distance: about 1,221,870 km. Its size and orbital separation are exaggerated.' },
  { name:'Iapetus', parent:'Saturn', orbitRadius:1.39, size:.034, angle:5.65, distanceKm:3560820, description:'A distant Saturnian moon with a striking contrast between a dark leading hemisphere and a bright trailing hemisphere. Mean orbital distance: about 3,560,820 km. Its size and orbital separation are exaggerated.' },
  { name:'Miranda', parent:'Uranus', orbitRadius:.32, size:.025, angle:.35, distanceKm:129900, description:'A small icy moon of Uranus with dramatic cliffs and unusually varied terrain. Mean orbital distance: about 129,900 km. Its size and orbital separation are exaggerated.' },
  { name:'Ariel', parent:'Uranus', orbitRadius:.43, size:.030, angle:1.45, distanceKm:190900, description:'An icy moon of Uranus with bright fault valleys and evidence of past resurfacing. Mean orbital distance: about 190,900 km. Its size and orbital separation are exaggerated.' },
  { name:'Umbriel', parent:'Uranus', orbitRadius:.54, size:.030, angle:2.55, distanceKm:266000, description:'A dark, heavily cratered icy moon of Uranus. Mean orbital distance: about 266,000 km. Its size and orbital separation are exaggerated.' },
  { name:'Titania', parent:'Uranus', orbitRadius:.66, size:.038, angle:3.65, distanceKm:436300, description:'The largest moon of Uranus, with large canyons and ancient impact craters. Mean orbital distance: about 436,300 km. Its size and orbital separation are exaggerated.' },
  { name:'Oberon', parent:'Uranus', orbitRadius:.79, size:.036, angle:4.8, distanceKm:583500, description:'A distant, heavily cratered icy moon of Uranus. Mean orbital distance: about 583,500 km. Its size and orbital separation are exaggerated.' },
  { name:'Triton', parent:'Neptune', orbitRadius:.43, size:.045, angle:1.0, distanceKm:354800, description:'Neptune’s large retrograde moon, with a frigid nitrogen-ice surface and active geyser-like plumes. Mean orbital distance: about 354,800 km. Its size and orbital separation are exaggerated.' },
  { name:'Nereid', parent:'Neptune', orbitRadius:.82, size:.025, angle:3.7, distanceKm:5513400, description:'A small moon of Neptune with an unusually eccentric orbit. Mean orbital distance: about 5,513,400 km. Its size and orbital separation are exaggerated.' }
]

/** @param {string} name */
function createPlanetTexture(name) {
  const canvas = document.createElement('canvas')
  canvas.width = 1024
  canvas.height = 512
  const ctx = canvas.getContext('2d')
  if (!ctx) throw new Error('Could not create planet texture canvas.')
  const w = canvas.width, h = canvas.height
  let seed = name.length * 7919 + 104729
  const random = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296 }

  if (name === 'Earth') {
    const ocean = ctx.createLinearGradient(0, 0, 0, h)
    ocean.addColorStop(0, '#174b78'); ocean.addColorStop(.5, '#176b9b'); ocean.addColorStop(1, '#092f59')
    ctx.fillStyle = ocean; ctx.fillRect(0, 0, w, h)
    const continents = [
      [[.055,.23],[.10,.17],[.15,.16],[.19,.20],[.23,.23],[.25,.29],[.22,.34],[.19,.36],[.18,.43],[.14,.47],[.12,.42],[.10,.37],[.07,.34]],
      [[.22,.47],[.26,.49],[.28,.55],[.27,.62],[.25,.69],[.24,.77],[.21,.84],[.19,.76],[.18,.66],[.19,.57]],
      [[.28,.10],[.32,.08],[.35,.13],[.34,.19],[.31,.21],[.29,.17]],
      [[.40,.23],[.44,.19],[.50,.20],[.54,.18],[.60,.19],[.66,.17],[.72,.20],[.79,.23],[.86,.27],[.91,.32],[.87,.37],[.82,.36],[.78,.41],[.73,.39],[.69,.44],[.64,.42],[.61,.38],[.57,.40],[.53,.36],[.49,.38],[.46,.34],[.42,.33]],
      [[.45,.38],[.50,.37],[.54,.41],[.56,.48],[.54,.57],[.52,.65],[.49,.73],[.46,.69],[.44,.60],[.42,.52],[.43,.44]],
      [[.78,.59],[.83,.57],[.87,.60],[.89,.65],[.86,.70],[.82,.72],[.79,.68]],
      [[.92,.47],[.95,.49],[.96,.55],[.94,.60],[.91,.56]]
    ]
    const land = ctx.createLinearGradient(0, 80, 0, 430)
    land.addColorStop(0, '#91a36e'); land.addColorStop(.5, '#527d4e'); land.addColorStop(1, '#a08a60')
    ctx.fillStyle = land; ctx.strokeStyle = 'rgba(190,190,130,.42)'; ctx.lineWidth = 2
    for (const polygon of continents) {
      ctx.beginPath()
      polygon.forEach(([x,y], i) => i ? ctx.lineTo(x*w,y*h) : ctx.moveTo(x*w,y*h))
      ctx.closePath(); ctx.fill(); ctx.stroke()
    }
    for (let i=0;i<220;i++) {
      const x=random()*w, y=random()*h
      ctx.fillStyle = random()>.5 ? 'rgba(207,177,116,.22)' : 'rgba(28,66,42,.20)'
      ctx.beginPath(); ctx.ellipse(x,y,2+random()*16,1+random()*7,random()*Math.PI,0,Math.PI*2); ctx.fill()
    }
    ctx.fillStyle='rgba(220,237,235,.9)'; ctx.fillRect(0,0,w,18); ctx.fillRect(0,h-16,w,16)
  } else if (name === 'Jupiter') {
    const base=ctx.createLinearGradient(0,0,0,h)
    base.addColorStop(0,'#9b7457'); base.addColorStop(.5,'#d6b38d'); base.addColorStop(1,'#8b634e')
    ctx.fillStyle=base; ctx.fillRect(0,0,w,h)
    /** @type {[number, number, string][]} */
    const bands=[[.04,.10,'#c9a17c'],[.13,.19,'#78513f'],[.22,.29,'#e2c6a0'],[.32,.39,'#9b6c51'],[.42,.49,'#e4c49b'],[.52,.59,'#a16d52'],[.62,.69,'#e0bd94'],[.73,.80,'#80533f'],[.84,.91,'#c49a75']]
    for (const [top,bottom,color] of bands) {
      ctx.fillStyle=color; ctx.fillRect(0,top*h,w,(bottom-top)*h)
      for(let i=0;i<65;i++) {
        const y=(top+random()*(bottom-top))*h
        ctx.strokeStyle=random()>.5?'rgba(255,230,195,.13)':'rgba(65,39,29,.13)'
        ctx.lineWidth=1+random()*5; ctx.beginPath(); ctx.moveTo(0,y)
        ctx.bezierCurveTo(w*.3,y+(random()-.5)*13,w*.7,y+(random()-.5)*13,w,y+(random()-.5)*8); ctx.stroke()
      }
    }
    const sx=w*.69, sy=h*.57
    const spot=ctx.createRadialGradient(sx,sy,5,sx,sy,68)
    spot.addColorStop(0,'#b95e43'); spot.addColorStop(.55,'#c77a59'); spot.addColorStop(1,'rgba(167,91,67,0)')
    ctx.fillStyle=spot; ctx.beginPath(); ctx.ellipse(sx,sy,78,35,-.08,0,Math.PI*2); ctx.fill()
    ctx.strokeStyle='rgba(245,207,167,.42)'; ctx.lineWidth=5
    ctx.beginPath(); ctx.ellipse(sx,sy,48,18,-.08,0,Math.PI*2); ctx.stroke()
  } else {
    /** @type {Record<string, string[]>} */
    const palettes={
      Mercury:['#554f4a','#a59a8b','#d0c2ae'], Venus:['#a87943','#d9b978','#f0d9a1'],
      Mars:['#713c2d','#c46b48','#e3a06d'], Moon:['#55585c','#96999b','#c9c7bf'], Saturn:['#9a8055','#d8c49a','#eadbb5'],
      Uranus:['#4c9ba8','#8bd2d8','#b4e8e8'], Neptune:['#17428d','#2865c2','#6097e5'],
      Phobos:['#292725','#625c54','#918779'], Deimos:['#514a43','#8a8176','#b0a698'],
      Io:['#9d4b19','#e4b54d','#f2d47b'], Europa:['#8e8174','#d8d0bb','#f2ead8'],
      Ganymede:['#4d4942','#8e8170','#c1b6a2'], Callisto:['#302f2e','#68625b','#9c9488'],
      Titan:['#9b5425','#d58b43','#efc17a'], Enceladus:['#aeb9c1','#e6edf0','#ffffff'],
      Mimas:['#55585a','#96999b','#c7c7c2'], Tethys:['#8c9295','#c6cbcc','#e8e9e5'],
      Dione:['#686b6b','#aeb4b4','#d9dddd'], Rhea:['#66615b','#aaa49a','#d7d1c6'],
      Iapetus:['#302d2a','#827d73','#c9c5b9'], Pluto:['#68483b','#a77c63','#d9c8ad'], Charon:['#57524d','#aaa49b','#d5d0c7'], Miranda:['#626a70','#aebbc0','#e0e5e5'],
      Ariel:['#8a8e8c','#c7cfca','#eceee8'], Umbriel:['#37383b','#777a7b','#aaaead'],
      Titania:['#6d7779','#b5c0bf','#e0e5df'], Oberon:['#555b60','#9da7a8','#d0d5d1'],
      Triton:['#8e8582','#c9c0b9','#e9e3dc'], Nereid:['#62616a','#aaa7a7','#d8d4cd']
    }
    const colors=palettes[name]||['#777','#aaa','#ddd']
    const gradient=ctx.createLinearGradient(0,0,0,h)
    gradient.addColorStop(0,colors[0]); gradient.addColorStop(.48,colors[1]); gradient.addColorStop(1,colors[2])
    ctx.fillStyle=gradient; ctx.fillRect(0,0,w,h)
    if (name === 'Io') {
      for (let i=0;i<240;i++) {
        const x=random()*w, y=random()*h, rx=4+random()*48, ry=3+random()*28
        ctx.fillStyle=['rgba(92,35,16,.48)','rgba(238,190,75,.48)','rgba(245,224,151,.42)','rgba(65,49,38,.3)'][Math.floor(random()*4)]
        ctx.beginPath(); ctx.ellipse(x,y,rx,ry,random()*Math.PI,0,Math.PI*2); ctx.fill()
      }
      for (let i=0;i<34;i++) {
        const x=random()*w,y=random()*h,r=4+random()*18
        const stain=ctx.createRadialGradient(x,y,1,x,y,r)
        stain.addColorStop(0,'rgba(49,34,25,.45)'); stain.addColorStop(1,'rgba(49,34,25,0)')
        ctx.fillStyle=stain;ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill()
      }
    } else if (name === 'Europa' || name === 'Ariel') {
      const fractureCount = name === 'Europa' ? 185 : 115
      for(let i=0;i<fractureCount;i++) {
        const x=random()*w,y=random()*h
        ctx.strokeStyle=name==='Europa'
          ? (random()>.72?'rgba(153,83,52,.38)':'rgba(130,72,48,.22)')
          : 'rgba(104,126,139,.25)'
        ctx.lineWidth=name==='Europa'?1+random()*2.2:1+random()*1.8
        ctx.beginPath();ctx.moveTo(x,y)
        const length = 65 + random()*210
        ctx.bezierCurveTo(
          x+length*.25,y-22+random()*44,
          x+length*.7,y-28+random()*56,
          x+length,y-12+random()*24
        )
        ctx.stroke()
      }
      for(let i=0;i<90;i++) {
        const x=random()*w,y=random()*h,r=2+random()*13
        ctx.fillStyle='rgba(75,77,76,.12)';ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill()
      }
    } else if (name === 'Enceladus') {
      // The conspicuous south-polar "tiger stripes" are long, nearly parallel
      // fractures, rather than a globally random network.
      for(let i=0;i<175;i++) {
        const x=random()*w,y=random()*h,r=2+random()*15
        ctx.fillStyle=random()>.5?'rgba(93,112,124,.09)':'rgba(255,255,255,.22)'
        ctx.beginPath();ctx.ellipse(x,y,r,r*(.35+random()*.55),random()*Math.PI,0,Math.PI*2);ctx.fill()
      }
      ctx.save()
      ctx.translate(w*.5,h*.88)
      ctx.rotate(-.08)
      for(let i=0;i<13;i++) {
        const x=(i-6)*17
        ctx.beginPath();ctx.moveTo(x,0)
        ctx.bezierCurveTo(x-9,-42,x+12,-92,x+random()*9-4,-168-random()*35)
        ctx.strokeStyle=i%3===0?'rgba(75,111,132,.72)':'rgba(112,139,153,.48)'
        ctx.lineWidth=i%3===0?4:2.2
        ctx.stroke()
      }
      ctx.restore()
    } else if (name === 'Ganymede') {
      // Broad, intersecting grooved terrain and older dark regions.
      for(let i=0;i<22;i++) {
        const x=random()*w,y=random()*h
        ctx.save();ctx.translate(x,y);ctx.rotate((random()-.5)*.8)
        ctx.strokeStyle=i%3===0?'rgba(45,42,39,.32)':'rgba(224,211,190,.28)'
        ctx.lineWidth=5+random()*15
        ctx.beginPath();ctx.moveTo(-180,0)
        ctx.bezierCurveTo(-70,-18,65,20,190,-5);ctx.stroke()
        ctx.restore()
      }
      for(let i=0;i<95;i++) {
        const x=random()*w,y=random()*h,r=3+random()*20
        ctx.fillStyle='rgba(39,36,33,.16)';ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill()
      }
    } else if (name === 'Callisto') {
      // A dense, ancient impact landscape with overlapping subdued craters.
      for(let i=0;i<470;i++) {
        const x=random()*w,y=random()*h,r=2+random()*17
        const shade=.08+random()*.13
        ctx.fillStyle='rgba(30,29,28,'+shade+')'
        ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill()
        ctx.strokeStyle='rgba(220,211,196,.16)';ctx.lineWidth=1+random()*1.4
        ctx.beginPath();ctx.arc(x-r*.12,y-r*.12,r*.78,0,Math.PI*2);ctx.stroke()
      }
    } else if (name === 'Mimas') {
      // A restrained but unmistakable Herschel crater, with a central peak.
      const x=w*.34,y=h*.48,r=118
      const rim=ctx.createRadialGradient(x-r*.18,y-r*.2,r*.58,x,y,r)
      rim.addColorStop(0,'rgba(40,43,46,.04)')
      rim.addColorStop(.72,'rgba(42,45,48,.12)')
      rim.addColorStop(.88,'rgba(229,231,225,.42)')
      rim.addColorStop(1,'rgba(43,46,49,.16)')
      ctx.fillStyle=rim;ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill()
      ctx.fillStyle='rgba(52,55,57,.48)';ctx.beginPath();ctx.arc(x,y,r*.67,0,Math.PI*2);ctx.fill()
      ctx.fillStyle='rgba(210,214,211,.5)';ctx.beginPath();ctx.arc(x+5,y-3,13,0,Math.PI*2);ctx.fill()
      for(let i=0;i<105;i++) {
        const cx=random()*w,cy=random()*h,cr=2+random()*13
        ctx.strokeStyle='rgba(45,48,50,.2)';ctx.lineWidth=1
        ctx.beginPath();ctx.arc(cx,cy,cr,0,Math.PI*2);ctx.stroke()
      }
    } else if (name === 'Triton') {
      // Pale nitrogen-ice plains with subtle pink-beige mottling and dark streaks.
      for(let i=0;i<190;i++) {
        const x=random()*w,y=random()*h,rx=8+random()*55,ry=4+random()*24
        ctx.fillStyle=random()>.5?'rgba(241,220,207,.2)':'rgba(105,79,76,.12)'
        ctx.beginPath();ctx.ellipse(x,y,rx,ry,random()*Math.PI,0,Math.PI*2);ctx.fill()
      }
      for(let i=0;i<24;i++) {
        const x=random()*w,y=random()*h
        ctx.strokeStyle='rgba(74,61,61,.2)';ctx.lineWidth=1+random()*2
        ctx.beginPath();ctx.moveTo(x,y);ctx.quadraticCurveTo(x+20,y-25,x+55,y-45);ctx.stroke()
      }
    } else if (name === 'Titan') {
      for(let i=0;i<130;i++) {
        const x=random()*w,y=random()*h
        ctx.strokeStyle=random()>.5?'rgba(255,209,127,.17)':'rgba(91,48,23,.12)'
        ctx.lineWidth=5+random()*22;ctx.beginPath();ctx.moveTo(x,y)
        ctx.bezierCurveTo(x+45,y-28,x+90,y+25,x+150,y-8);ctx.stroke()
      }
      const haze=ctx.createLinearGradient(0,0,0,h)
      haze.addColorStop(0,'rgba(255,204,117,.2)');haze.addColorStop(.5,'rgba(255,229,169,.03)');haze.addColorStop(1,'rgba(95,48,24,.2)')
      ctx.fillStyle=haze;ctx.fillRect(0,0,w,h)
    } else if (name === 'Iapetus') {
      ctx.fillStyle='rgba(25,23,22,.72)';ctx.fillRect(0,0,w*.48,h)
      ctx.fillStyle='rgba(238,231,214,.22)'
      for(let i=0;i<170;i++){const x=w*.5+random()*w*.5,y=random()*h,r=2+random()*17;ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill()}
    } else if (name === 'Pluto') {
      // Tombaugh Regio: an irregular bright region, not a clean heart icon.
      // Its western lobe (Sputnik Planitia) is a broad, comparatively smooth
      // nitrogen-ice basin; the eastern lobe is rougher and more mottled.
      for (let i=0;i<150;i++) {
        const x=random()*w,y=random()*h,rx=14+random()*92,ry=7+random()*34
        ctx.fillStyle=random()>.48?'rgba(75,42,34,.17)':'rgba(224,198,166,.12)'
        ctx.beginPath();ctx.ellipse(x,y,rx,ry,random()*Math.PI,0,Math.PI*2);ctx.fill()
      }

      ctx.save()
      // Keep the geological feature modest in scale rather than letting it
      // dominate the visible hemisphere like a graphic emblem.
      ctx.translate(w*.445,h*.48)
      ctx.scale(.82,.82)
      ctx.translate(-w*.445,-h*.48)
      ctx.beginPath()
      ctx.moveTo(w*.445,h*.655)
      ctx.bezierCurveTo(w*.405,h*.615,w*.285,h*.535,w*.275,h*.435)
      ctx.bezierCurveTo(w*.263,h*.345,w*.325,h*.302,w*.385,h*.337)
      ctx.bezierCurveTo(w*.414,h*.352,w*.43,h*.383,w*.445,h*.397)
      ctx.bezierCurveTo(w*.49,h*.345,w*.548,h*.315,w*.602,h*.355)
      ctx.bezierCurveTo(w*.663,h*.401,w*.637,h*.493,w*.592,h*.535)
      ctx.bezierCurveTo(w*.548,h*.582,w*.482,h*.628,w*.445,h*.655)
      ctx.closePath()
      ctx.clip()

      const ice=ctx.createLinearGradient(w*.28,h*.34,w*.61,h*.62)
      ice.addColorStop(0,'rgba(226,215,195,.93)')
      ice.addColorStop(.48,'rgba(239,230,210,.96)')
      ice.addColorStop(1,'rgba(198,177,151,.88)')
      ctx.fillStyle=ice;ctx.fillRect(w*.25,h*.29,w*.43,h*.39)

      // Sputnik Planitia: broad, softly bounded western basin.
      ctx.fillStyle='rgba(241,234,216,.52)'
      ctx.beginPath()
      ctx.moveTo(w*.292,h*.433)
      ctx.bezierCurveTo(w*.29,h*.365,w*.345,h*.338,w*.397,h*.378)
      ctx.bezierCurveTo(w*.432,h*.405,w*.426,h*.49,w*.397,h*.555)
      ctx.bezierCurveTo(w*.36,h*.588,w*.306,h*.535,w*.292,h*.433)
      ctx.fill()

      // Subtle cellular convection patterns in the nitrogen ice.
      for(let i=0;i<48;i++) {
        const x=w*(.30+random()*.13),y=h*(.375+random()*.19)
        const rx=5+random()*16,ry=4+random()*10
        ctx.strokeStyle=random()>.5?'rgba(166,151,128,.15)':'rgba(255,249,232,.28)'
        ctx.lineWidth=.8+random()*.8
        ctx.beginPath();ctx.ellipse(x,y,rx,ry,random()*.5,0,Math.PI*2);ctx.stroke()
      }

      // The eastern lobe is brighter than the surrounding terrain, but rougher.
      for(let i=0;i<75;i++) {
        const x=w*(.46+random()*.16),y=h*(.365+random()*.19),r=2+random()*13
        ctx.fillStyle=random()>.5?'rgba(255,245,222,.19)':'rgba(137,112,91,.13)'
        ctx.beginPath();ctx.ellipse(x,y,r*1.5,r,random()*Math.PI,0,Math.PI*2);ctx.fill()
      }
      ctx.restore()

      // Low-contrast dark equatorial terrain and scattered impact scars.
      const band=ctx.createLinearGradient(0,h*.57,0,h*.78)
      band.addColorStop(0,'rgba(76,43,35,0)')
      band.addColorStop(.5,'rgba(76,43,35,.20)')
      band.addColorStop(1,'rgba(76,43,35,0)')
      ctx.fillStyle=band;ctx.fillRect(0,h*.55,w,h*.25)
      for(let i=0;i<170;i++) {
        const x=random()*w,y=random()*h,r=2+random()*12
        ctx.fillStyle='rgba(67,48,42,.12)'
        ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill()
        ctx.strokeStyle='rgba(239,222,199,.14)';ctx.lineWidth=1+random()*1.2
        ctx.beginPath();ctx.arc(x-r*.12,y-r*.12,r*.78,0,Math.PI*2);ctx.stroke()
      }
    } else if (name === 'Charon') {
      // Charon's water-ice crust is pale and neutral, with the reddish
      // Mordor Macula concentrated around its north polar region.
      const cap=ctx.createRadialGradient(w*.5,h*.075,4,w*.5,h*.075,w*.22)
      cap.addColorStop(0,'rgba(111,55,43,.78)')
      cap.addColorStop(.48,'rgba(137,77,59,.55)')
      cap.addColorStop(1,'rgba(137,77,59,0)')
      ctx.fillStyle=cap;ctx.fillRect(0,0,w,h*.42)
      for(let i=0;i<210;i++) {
        const x=random()*w,y=random()*h,r=2+random()*17
        ctx.fillStyle=random()>.5?'rgba(55,52,49,.15)':'rgba(246,242,231,.18)'
        ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill()
        ctx.strokeStyle='rgba(54,52,49,.18)';ctx.lineWidth=1+random()*1.2
        ctx.beginPath();ctx.arc(x-r*.12,y-r*.12,r*.78,0,Math.PI*2);ctx.stroke()
      }
      // A restrained trace of the great equatorial fracture system.
      ctx.strokeStyle='rgba(65,62,59,.2)';ctx.lineWidth=5
      ctx.beginPath()
      ctx.moveTo(w*.08,h*.55)
      ctx.bezierCurveTo(w*.32,h*.48,w*.53,h*.62,w*.72,h*.54)
      ctx.bezierCurveTo(w*.84,h*.49,w*.92,h*.52,w,h*.47)
      ctx.stroke()
    } else if (naturalSatellites.some((moon) => moon.name === name)) {
      for(let i=0;i<230;i++) {
        const x=random()*w,y=random()*h,r=2+random()*22
        ctx.fillStyle=random()>.5?'rgba(35,37,39,.2)':'rgba(244,239,226,.16)'
        ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill()
        ctx.strokeStyle='rgba(32,34,36,.2)';ctx.lineWidth=1.2
        ctx.beginPath();ctx.arc(x,y,r*.76,0,Math.PI*2);ctx.stroke()
      }
    } else if(name==='Moon') {
      for(let i=0;i<520;i++) {
        const x=random()*w,y=random()*h,r=2+random()*24
        ctx.fillStyle=random()>.5?'rgba(35,38,42,.22)':'rgba(238,235,224,.18)'
        ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill()
        ctx.strokeStyle='rgba(28,30,34,.22)';ctx.lineWidth=1.5
        ctx.beginPath();ctx.arc(x,y,r*.72,0,Math.PI*2);ctx.stroke()
      }
      for(let i=0;i<18;i++) {
        const x=random()*w,y=random()*h,r=12+random()*42
        const crater=ctx.createRadialGradient(x-r*.2,y-r*.2,1,x,y,r)
        crater.addColorStop(0,'rgba(235,232,220,.2)')
        crater.addColorStop(.72,'rgba(45,48,53,.12)')
        crater.addColorStop(1,'rgba(25,27,31,0)')
        ctx.fillStyle=crater;ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill()
      }
    } else if(name==='Mercury'||name==='Mars') {
      for(let i=0;i<(name==='Mercury'?420:260);i++) {
        const x=random()*w,y=random()*h,r=(name==='Mercury'?2:4)+random()*(name==='Mercury'?15:30)
        const alpha=.07+random()*.2
        ctx.fillStyle=(name==='Mercury'?'rgba(35,31,29,':'rgba(78,34,25,')+alpha+')'
        ctx.beginPath(); ctx.arc(x,y,r,0,Math.PI*2); ctx.fill()
        if(name==='Mercury'){ctx.strokeStyle='rgba(225,211,190,.17)';ctx.lineWidth=2;ctx.stroke()}
      }
    } else {
      const count=name==='Venus'?18:name==='Saturn'?30:22
      for(let i=0;i<count;i++){
        const y=i/count*h
        ctx.fillStyle=i%2?'rgba(255,245,215,.12)':'rgba(25,55,80,.08)'
        ctx.fillRect(0,y,w,h/count*(.35+random()*.45))
      }
      if(name==='Venus') for(let i=0;i<45;i++){
        ctx.strokeStyle='rgba(255,236,190,.12)';ctx.lineWidth=3+random()*8
        const y=random()*h;ctx.beginPath();ctx.moveTo(0,y);ctx.bezierCurveTo(w*.3,y-25,w*.7,y+25,w,y-10);ctx.stroke()
      }
    }
    if(name==='Mars'){ctx.fillStyle='rgba(226,205,170,.75)';ctx.fillRect(0,0,w,13);ctx.fillRect(0,h-12,w,12)}
  }
  const texture=new THREE.CanvasTexture(canvas)
  texture.colorSpace=THREE.SRGBColorSpace
  texture.anisotropy=renderer.capabilities.getMaxAnisotropy()
  return texture
}

/**
 * Create a subtle cloud overlay for Earth.
 * @returns {THREE.CanvasTexture}
 */
function createEarthCloudTexture() {
  const canvas=document.createElement('canvas');canvas.width=1024;canvas.height=512
  const ctx=canvas.getContext('2d')
  if(!ctx)throw new Error('Could not create Earth cloud texture.')
  let seed=8675309
  const random=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296}
  for(let i=0;i<190;i++){
    const x=random()*canvas.width,y=random()*canvas.height,length=18+random()*115
    ctx.strokeStyle='rgba(235,246,255,'+(.08+random()*.19)+')'
    ctx.lineWidth=2+random()*10;ctx.beginPath();ctx.moveTo(x,y)
    ctx.bezierCurveTo(x+length*.3,y-8,x+length*.7,y+9,x+length,y);ctx.stroke()
  }
  const texture=new THREE.CanvasTexture(canvas)
  texture.colorSpace=THREE.SRGBColorSpace
  return texture
}

/**
 * Create a procedural photosphere with mottled convection cells and darker
 * magnetic filaments. The slow mesh rotation gives the surface a living feel.
 * @returns {THREE.CanvasTexture}
 */
function createSunTexture() {
  const canvas = document.createElement('canvas')
  canvas.width = 1024
  canvas.height = 512
  const ctx = canvas.getContext('2d')
  if (!ctx) throw new Error('Could not create solar photosphere texture.')
  const w = canvas.width, h = canvas.height

  const base = ctx.createLinearGradient(0, 0, 0, h)
  base.addColorStop(0, '#f7a94b')
  base.addColorStop(.28, '#ffcb68')
  base.addColorStop(.55, '#f9a943')
  base.addColorStop(.82, '#ffd078')
  base.addColorStop(1, '#e98b35')
  ctx.fillStyle = base
  ctx.fillRect(0, 0, w, h)

  let seed = 24681357
  const random = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0
    return seed / 4294967296
  }

  // Broad, gently curved bands suggest large-scale plasma flows.
  for (let i = 0; i < 95; i++) {
    const x = random() * w
    const y = random() * h
    const length = 35 + random() * 150
    ctx.beginPath()
    ctx.moveTo(x, y)
    ctx.bezierCurveTo(
      x + length * .25, y - 18 + random() * 36,
      x + length * .72, y - 18 + random() * 36,
      x + length, y - 8 + random() * 16
    )
    ctx.strokeStyle = random() > .5
      ? 'rgba(255,235,157,.19)'
      : 'rgba(173,66,20,.12)'
    ctx.lineWidth = 2 + random() * 7
    ctx.lineCap = 'round'
    ctx.stroke()
  }

  // Thousands of irregular bright and dark granules create a turbulent
  // photosphere rather than a smooth, uniformly coloured sphere.
  for (let i = 0; i < 5200; i++) {
    const x = 3 + random() * (w - 6)
    const y = 3 + random() * (h - 6)
    const radius = 1.5 + random() * 5.5
    const bright = random() > .39
    ctx.beginPath()
    ctx.ellipse(
      x, y,
      radius * (1.1 + random() * .9),
      radius * (.55 + random() * .75),
      random() * Math.PI,
      0, Math.PI * 2
    )
    ctx.fillStyle = bright
      ? `rgba(255,244,174,${.12 + random() * .28})`
      : `rgba(159,54,17,${.08 + random() * .2})`
    ctx.fill()
  }

  // A few darker, elongated active regions break up the granular pattern.
  for (let i = 0; i < 34; i++) {
    const x = 30 + random() * (w - 60)
    const y = 25 + random() * (h - 50)
    ctx.save()
    ctx.translate(x, y)
    ctx.rotate((random() - .5) * .8)
    ctx.beginPath()
    ctx.ellipse(0, 0, 9 + random() * 17, 2 + random() * 4, 0, 0, Math.PI * 2)
    ctx.fillStyle = 'rgba(137,48,18,.24)'
    ctx.fill()
    ctx.restore()
  }

  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  return texture
}

function addSolarSystem(){
  const orbitMaterial=new THREE.LineBasicMaterial({
    color:0x31516d,
    transparent:true,
    opacity:.55
  });

  // A soft additive corona makes the Sun visually dominant without
  // covering the nearby planets.
  const coronaCanvas = document.createElement('canvas');
  coronaCanvas.width = 256;
  coronaCanvas.height = 256;
  const coronaContext = coronaCanvas.getContext('2d');
  if (!coronaContext) throw new Error('Could not create solar corona texture.');
  const coronaGradient = coronaContext.createRadialGradient(128, 128, 12, 128, 128, 128);
  coronaGradient.addColorStop(0, 'rgba(255,244,205,.95)');
  coronaGradient.addColorStop(.18, 'rgba(255,205,120,.58)');
  coronaGradient.addColorStop(.42, 'rgba(255,150,65,.22)');
  coronaGradient.addColorStop(1, 'rgba(255,120,35,0)');
  coronaContext.fillStyle = coronaGradient;
  coronaContext.fillRect(0, 0, 256, 256);
  const coronaTexture = new THREE.CanvasTexture(coronaCanvas);
  const corona = new THREE.Sprite(new THREE.SpriteMaterial({
    map: coronaTexture,
    color: 0xffd18a,
    transparent: true,
    opacity: .9,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    depthTest: true
  }));
  corona.scale.set(2.4, 2.4, 1);
  corona.raycast = () => {};
  solarSystem.add(corona);

  const sun=new THREE.Mesh(
    new THREE.SphereGeometry(.72,64,48),
    new THREE.MeshBasicMaterial({ map: createSunTexture() })
  );
  sun.userData.name='Sun';
  sunSurface = sun;
  solarSystem.add(sun);

  const glow=new THREE.PointLight(0xffd18a,3,180);
  solarSystem.add(glow);
  solarSystem.add(
    new THREE.AmbientLight(0xffffff,.45)
  );

  const planets=[
    // displayA gently expands the crowded inner system; a retains the real mean AU distance.
    {name:'Mercury',a:.387,displayA:1.65,size:.035,color:0xb5a99b,angle:.4},
    {name:'Venus',a:.723,displayA:2.35,size:.05,color:0xe6c18a,angle:2.1},
    {name:'Earth',a:1.000,displayA:3.1,size:.055,color:0x4b9de8,angle:4.0},
    {name:'Mars',a:1.524,displayA:4.2,size:.045,color:0xd66b4e,angle:5.2},
    {name:'Jupiter',a:5.203,displayA:6.0,size:.12,color:0xd9ad83,angle:1.2},
    {name:'Saturn',a:9.537,displayA:10.0,size:.105,color:0xe3d09b,angle:3.2},
    {name:'Uranus',a:19.19,displayA:18.0,size:.075,color:0x8bd6df,angle:4.6},
    {name:'Neptune',a:30.07,displayA:28.0,size:.075,color:0x527de0,angle:5.8}
  ];

  /** @type {Map<string, THREE.Vector3>} */
  const planetPositions = new Map()

  for(const p of planets){
    // Circular orbit guides use the display spacing shown in this view.
    const orbit=new THREE.Mesh(
      new THREE.RingGeometry(p.displayA-.008,p.displayA+.008,160),
      new THREE.MeshBasicMaterial({
        color:0x31516d,
        transparent:true,
        opacity:.48,
        side:THREE.DoubleSide
      })
    );
    orbit.rotation.x=-Math.PI/2;
    solarSystem.add(orbit);

    const planet=new THREE.Mesh(
      new THREE.SphereGeometry(p.size,24,18),
      new THREE.MeshStandardMaterial({
        map: createPlanetTexture(p.name),
        color: 0xffffff,
        roughness: .88,
        metalness: .01
      })
    );

    planet.position.set(
      Math.cos(p.angle)*p.displayA,
      0,
      Math.sin(p.angle)*p.displayA
    );
    planet.userData.name=p.name;
    solarSystem.add(planet);
    planetPositions.set(p.name, planet.position.clone())

    if (p.name === 'Earth') {
      const moonOrbitRadius = .22
      const moonAngle = .85
      const moonPosition = planet.position.clone().add(
        new THREE.Vector3(Math.cos(moonAngle) * moonOrbitRadius, 0, Math.sin(moonAngle) * moonOrbitRadius)
      )
      const moonOrbit = new THREE.Mesh(
        new THREE.RingGeometry(moonOrbitRadius - .003, moonOrbitRadius + .003, 96),
        new THREE.MeshBasicMaterial({
          color: 0x8ca8bd,
          transparent: true,
          opacity: .42,
          side: THREE.DoubleSide
        })
      )
      moonOrbit.rotation.x = -Math.PI / 2
      moonOrbit.position.copy(planet.position)
      solarSystem.add(moonOrbit)

      const moon = new THREE.Mesh(
        new THREE.SphereGeometry(.025, 24, 18),
        new THREE.MeshStandardMaterial({
          map: createPlanetTexture('Moon'),
          roughness: .96,
          metalness: 0
        })
      )
      moon.position.copy(moonPosition)
      moon.userData.name = 'Moon'
      moon.userData.description = 'Earth’s natural satellite. Mean distance from Earth: about 384,400 km (0.00257 AU). The Moon’s size and orbital separation are exaggerated for visibility in this view.'
      solarSystem.add(moon)

      const moonLabel = new THREE.Sprite(
        new THREE.SpriteMaterial({ map: textTexture(t('Moon').toUpperCase()), transparent: true, depthWrite: false })
      )
      moonLabel.userData.localizationKey = 'Moon'
      moonLabel.position.copy(moonPosition)
      moonLabel.position.y += .105
      moonLabel.scale.set(.9, .22, 1)
      solarSystem.add(moonLabel)

      const clouds = new THREE.Mesh(
        new THREE.SphereGeometry(p.size * 1.012, 32, 24),
        new THREE.MeshStandardMaterial({
          map: createEarthCloudTexture(),
          transparent: true,
          opacity: .24,
          depthWrite: false,
          roughness: 1
        })
      );
      clouds.position.copy(planet.position);
      clouds.raycast = () => {};
      solarSystem.add(clouds);
    }

    const label=new THREE.Sprite(
      new THREE.SpriteMaterial({
        map:textTexture(t(p.name).toUpperCase()),
        transparent:true,
        depthWrite:false
      })
    );
    label.userData.localizationKey = p.name
    label.position.copy(planet.position);
    label.position.y=p.size*2.5;
    label.scale.set(1.5,.28,1);
    solarSystem.add(label);

    // Saturn's rings.
    if(p.name==='Saturn'){
      const rings=new THREE.Mesh(
        new THREE.RingGeometry(.14,.29,96),
        new THREE.MeshBasicMaterial({
          color:0xc8b38e,
          side:THREE.DoubleSide,
          transparent:true,
          opacity:.72
        })
      );
      rings.rotation.x=-Math.PI/2;
      rings.position.copy(planet.position);
      solarSystem.add(rings);
    }
  }

  // Add the named major moons with individual procedural surface maps.
  for (const moonData of naturalSatellites) {
    const parentPosition = planetPositions.get(moonData.parent)
    if (!parentPosition) continue
    const moonPosition = parentPosition.clone().add(
      new THREE.Vector3(
        Math.cos(moonData.angle) * moonData.orbitRadius,
        0,
        Math.sin(moonData.angle) * moonData.orbitRadius
      )
    )
    const orbit = new THREE.Mesh(
      new THREE.RingGeometry(moonData.orbitRadius - .0025, moonData.orbitRadius + .0025, 96),
      new THREE.MeshBasicMaterial({
        color: 0x7893a8,
        transparent: true,
        opacity: .3,
        side: THREE.DoubleSide
      })
    )
    orbit.rotation.x = -Math.PI / 2
    orbit.position.copy(parentPosition)
    solarSystem.add(orbit)

    const moon = new THREE.Mesh(
      new THREE.SphereGeometry(moonData.size * .65, 24, 18),
      new THREE.MeshStandardMaterial({
        map: createPlanetTexture(moonData.name),
        roughness: .94,
        metalness: 0
      })
    )
    moon.position.copy(moonPosition)
    moon.userData.name = moonData.name
    moon.userData.description = moonData.description
    solarSystem.add(moon)

    const label = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: textTexture(t(moonData.name).toUpperCase()),
        transparent: true,
        depthWrite: false
      })
    )
    label.userData.localizationKey = moonData.name
    label.position.copy(moonPosition)
    label.position.y += moonData.size * .65 * 2.8 + .035
    label.scale.set(.88, .17, 1)
    solarSystem.add(label)
  }

  const sunLabel=new THREE.Sprite(
    new THREE.SpriteMaterial({
      map:textTexture(t('Sun').toUpperCase()),
      transparent:true,
      depthWrite:false
    })
  );
  sunLabel.userData.localizationKey = 'Sun'
  sunLabel.position.set(0,1.45,0);
  sunLabel.scale.set(1.2,.3,1);
  solarSystem.add(sunLabel);
}

addSolarSystem();

const comets = createComets(THREE, solarSystem, textTexture)

/**
 * Build a compact, recognizable spacecraft silhouette from simple Three.js
 * primitives. Dimensions are illustrative and intentionally exaggerated.
 * @param {string} kind
 * @param {THREE.ColorRepresentation} accent
 * @returns {THREE.Group}
 */
function createSpacecraftModel(kind, accent, name = '') {
  const craft = new THREE.Group()
  const gold = new THREE.MeshStandardMaterial({ color: 0xc5a66b, metalness: .62, roughness: .48 })
  const darkGold = new THREE.MeshStandardMaterial({ color: 0x806b4b, metalness: .55, roughness: .55 })
  const panelMaterial = new THREE.MeshStandardMaterial({ color: 0x244d78, metalness: .35, roughness: .42, side: THREE.DoubleSide })
  const accentMaterial = new THREE.MeshBasicMaterial({ color: accent })
  if (kind === 'planet') {
    const sphere = new THREE.Mesh(
      new THREE.SphereGeometry(.48, 32, 24),
      new THREE.MeshStandardMaterial({
        map: createPlanetTexture(name),
        color: 0xffffff,
        roughness: .92,
        metalness: 0
      })
    )
    sphere.userData.name = name
    craft.add(sphere)
    return craft
  }

  const body = new THREE.Mesh(new THREE.BoxGeometry(.52, .48, .72), gold)
  craft.add(body)

  // A pair of dark-blue solar-panel wings gives New Horizons its characteristic profile.
  if (kind === 'new-horizons') {
    for (const side of [-1, 1]) {
      const panel = new THREE.Mesh(new THREE.BoxGeometry(1.05, .035, .48), panelMaterial)
      panel.position.set(side * .82, 0, -.05)
      craft.add(panel)
      const spar = new THREE.Mesh(new THREE.CylinderGeometry(.025, .025, 1.1, 8), darkGold)
      spar.rotation.z = Math.PI / 2
      spar.position.set(side * .55, 0, -.05)
      craft.add(spar)
    }
    const dish = new THREE.Mesh(new THREE.CircleGeometry(.48, 32), new THREE.MeshStandardMaterial({ color: 0xd7dce0, metalness: .72, roughness: .3, side: THREE.DoubleSide }))
    dish.position.set(0, .35, .58)
    dish.rotation.x = -Math.PI / 5
    craft.add(dish)
    const boom = new THREE.Mesh(new THREE.CylinderGeometry(.025, .025, .95, 8), darkGold)
    boom.position.set(.38, -.12, -.58)
    boom.rotation.z = -Math.PI / 3
    craft.add(boom)
  } else {
    // Voyager: high-gain dish, central bus, long instrument booms and RTG.
    const dish = new THREE.Mesh(new THREE.CircleGeometry(.62, 40), new THREE.MeshStandardMaterial({ color: 0xd9dfe5, metalness: .78, roughness: .28, side: THREE.DoubleSide }))
    dish.position.set(0, .16, .55)
    dish.rotation.x = -Math.PI / 7
    craft.add(dish)
    const feed = new THREE.Mesh(new THREE.CylinderGeometry(.035, .035, .48, 8), darkGold)
    feed.position.set(0, .42, .55)
    craft.add(feed)
    const boom = new THREE.Mesh(new THREE.CylinderGeometry(.035, .035, 1.55, 8), darkGold)
    boom.position.set(.82, 0, -.1)
    boom.rotation.z = Math.PI / 2
    craft.add(boom)
    for (const x of [.48, .78, 1.08]) {
      const instrument = new THREE.Mesh(new THREE.CylinderGeometry(.13, .13, .22, 10), gold)
      instrument.rotation.z = Math.PI / 2
      instrument.position.set(x, 0, -.1)
      craft.add(instrument)
    }
    const mast = new THREE.Mesh(new THREE.CylinderGeometry(.018, .018, 1.1, 6), darkGold)
    mast.position.set(-.48, .35, -.25)
    mast.rotation.z = -.45
    craft.add(mast)
  }

  // Small glowing locator at the centre makes the model easy to pick out.
  const core = new THREE.Mesh(new THREE.SphereGeometry(.12, 12, 8), accentMaterial)
  craft.add(core)
  craft.scale.setScalar(1.15)
  return craft
}

/**
 * Draw the Pluto-Charon binary orbit guides.
 *
 * Pluto's heliocentric path uses its measured semimajor axis, eccentricity
 * and inclination. Its orientation is fitted through the current illustrative
 * Pluto marker so the guide remains visually connected to the fixed snapshot.
 * Charon's local orbit is shown around the displayed system barycentre; its
 * separation is intentionally exaggerated along with the bodies themselves.
 * @param {THREE.Vector3} plutoPosition
 * @param {THREE.Vector3} charonPosition
 */
function addPlutoCharonOrbitGuides(plutoPosition, charonPosition) {
  const guideMaterial = new THREE.LineBasicMaterial({
    color: 0x668ba8,
    transparent: true,
    opacity: .42,
    depthWrite: false
  })

  // Pluto's heliocentric orbit: a = 39.4817 AU, e = 0.2488, i = 17.14°.
  const semiMajorAxis = 39.4817
  const eccentricity = .2488
  const inclination = THREE.MathUtils.degToRad(17.14)
  const semiMinorAxis = semiMajorAxis * Math.sqrt(1 - eccentricity * eccentricity)
  const radius = plutoPosition.length()
  const cosineEccentricAnomaly = THREE.MathUtils.clamp(
    (1 - radius / semiMajorAxis) / eccentricity,
    -1,
    1
  )
  const eccentricAnomaly = Math.acos(cosineEccentricAnomaly)
  const ellipseX = semiMajorAxis * (Math.cos(eccentricAnomaly) - eccentricity)
  const ellipseZ = semiMinorAxis * Math.sin(eccentricAnomaly)
  const ellipseAngle = Math.atan2(ellipseZ, ellipseX)

  // Build an orbital plane with the measured inclination that contains the
  // current schematic Pluto position. This avoids a detached-looking guide.
  const radial = plutoPosition.clone().normalize()
  const horizontalLength = Math.hypot(radial.x, radial.z)
  const horizontalX = radial.x / horizontalLength
  const horizontalZ = radial.z / horizontalLength
  const alpha = -Math.cos(inclination) * radial.y / horizontalLength
  const beta = Math.sqrt(Math.max(0, Math.sin(inclination) ** 2 - alpha ** 2))
  const tangentX = -horizontalZ
  const tangentZ = horizontalX
  const normal = new THREE.Vector3(
    alpha * horizontalX + beta * tangentX,
    Math.cos(inclination),
    alpha * horizontalZ + beta * tangentZ
  ).normalize()
  const inPlane = normal.clone().cross(radial).normalize()
  const perihelion = radial.clone().multiplyScalar(Math.cos(ellipseAngle))
    .addScaledVector(inPlane, -Math.sin(ellipseAngle))
  const transverse = normal.clone().cross(perihelion).normalize()

  const heliocentricPoints = []
  for (let index = 0; index <= 360; index++) {
    const anomaly = index / 360 * Math.PI * 2
    const x = semiMajorAxis * (Math.cos(anomaly) - eccentricity)
    const z = semiMinorAxis * Math.sin(anomaly)
    heliocentricPoints.push(
      perihelion.clone().multiplyScalar(x).addScaledVector(transverse, z)
    )
  }
  const plutoOrbit = new THREE.Line(
    new THREE.BufferGeometry().setFromPoints(heliocentricPoints),
    guideMaterial.clone()
  )
  plutoOrbit.name = 'Pluto heliocentric orbit (inclined elliptical guide)'
  solarSystem.add(plutoOrbit)

  // Pluto and Charon orbit their common barycentre. The displayed separation
  // is deliberately enlarged, so this local circular guide is illustrative.
  const barycentre = plutoPosition.clone().add(charonPosition).multiplyScalar(.5)
  const binaryRadius = plutoPosition.distanceTo(charonPosition) * .5
  const binaryPoints = []
  for (let index = 0; index < 128; index++) {
    const angle = index / 128 * Math.PI * 2
    binaryPoints.push(new THREE.Vector3(
      barycentre.x + Math.cos(angle) * binaryRadius,
      barycentre.y,
      barycentre.z + Math.sin(angle) * binaryRadius
    ))
  }
  const charonOrbit = new THREE.LineLoop(
    new THREE.BufferGeometry().setFromPoints(binaryPoints),
    guideMaterial.clone()
  )
  charonOrbit.name = 'Pluto-Charon barycentric orbit (illustrative scale)'
  solarSystem.add(charonOrbit)
}

function addDeepSpaceObjects() {
  const beltGeometry = new THREE.BufferGeometry()
  const beltPositions = []
  const beltColors = []
  let seed = 24681357
  const random = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296 }
  for (let i = 0; i < kuiperBeltConfig.count; i++) {
    const radius = kuiperBeltConfig.innerRadius + random() * (kuiperBeltConfig.outerRadius - kuiperBeltConfig.innerRadius)
    const angle = random() * Math.PI * 2
    const inclination = (random() - .5) * .12
    beltPositions.push(Math.cos(angle) * radius, Math.sin(inclination) * radius, Math.sin(angle) * radius)
    const tint = .45 + random() * .35
    beltColors.push(tint * .55, tint * .72, tint)
  }
  beltGeometry.setAttribute('position', new THREE.Float32BufferAttribute(beltPositions, 3))
  beltGeometry.setAttribute('color', new THREE.Float32BufferAttribute(beltColors, 3))
  // Use a small radial texture instead of custom GLSL so the belt
  // remains visible across WebGL implementations and camera distances.
  const spriteCanvas = document.createElement('canvas')
  spriteCanvas.width = 64
  spriteCanvas.height = 64
  const spriteContext = spriteCanvas.getContext('2d')
  if (!spriteContext) throw new Error('Could not create Kuiper Belt particle texture.')
  const gradient = spriteContext.createRadialGradient(32, 32, 2, 32, 32, 31)
  gradient.addColorStop(0, 'rgba(255,255,255,1)')
  gradient.addColorStop(.55, 'rgba(255,255,255,.9)')
  gradient.addColorStop(1, 'rgba(255,255,255,0)')
  spriteContext.fillStyle = gradient
  spriteContext.fillRect(0, 0, 64, 64)
  const beltTexture = new THREE.CanvasTexture(spriteCanvas)
  beltTexture.minFilter = THREE.LinearFilter
  beltTexture.magFilter = THREE.LinearFilter

  const beltMaterial = new THREE.PointsMaterial({
    size: .34,
    map: beltTexture,
    transparent: true,
    alphaTest: .015,
    opacity: .9,
    vertexColors: true,
    sizeAttenuation: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending
  })
  const belt = new THREE.Points(beltGeometry, beltMaterial)
  belt.name = 'Kuiper Belt (illustrative population)'
  solarSystem.add(belt)
  // A subtle, transparent heliosphere boundary adds context without
  // obscuring the star-map background or nearby Solar System objects.
  const boundary = new THREE.Mesh(
    new THREE.SphereGeometry(heliopauseConfig.radius, 64, 40),
    new THREE.MeshBasicMaterial({
      color: 0x4b8db5,
      transparent: true,
      opacity: .018,
      side: THREE.BackSide,
      depthWrite: false,
      depthTest: false
    })
  )
  boundary.name = 'Heliopause (approximate boundary)'
  solarSystem.add(boundary)
  for (const item of deepSpaceObjects) {
    const spacecraft = createSpacecraftModel(item.kind, item.color, item.name)
    if (item.kind === 'planet') spacecraft.scale.setScalar(item.size / .48)
    spacecraft.position.set(item.position[0], item.position[1], item.position[2])
    spacecraft.userData.name = item.name
    spacecraft.userData.description = item.description
    spacecraft.userData.focusSize = item.size
    solarSystem.add(spacecraft)

    const label = new THREE.Sprite(new THREE.SpriteMaterial({ map: textTexture(t(item.name).toUpperCase()), transparent: true, depthWrite: false }))
    label.userData.localizationKey = item.name
    label.position.copy(spacecraft.position)
    label.position.y += item.size * 2.4 + 1.1
    label.scale.set(Math.max(1.6, item.label.length * .13), .32, 1)
    solarSystem.add(label)
  }
  const pluto = deepSpaceObjects.find((item) => item.name === 'Pluto')
  const charon = deepSpaceObjects.find((item) => item.name === 'Charon')
  if (pluto && charon) {
    addPlutoCharonOrbitGuides(
      new THREE.Vector3(pluto.position[0], pluto.position[1], pluto.position[2]),
      new THREE.Vector3(charon.position[0], charon.position[1], charon.position[2])
    )
  }

  const crossings = [
    { name: 'Voyager 1 heliopause crossing · 2012', position: [108, 48, 37] },
    { name: 'Voyager 2 heliopause crossing · 2018', position: [-72, -91, -43] }
  ]
  for (const crossing of crossings) {
    const marker = new THREE.Group()
    const markerMaterial = new THREE.MeshBasicMaterial({ color: 0xffc477 })
    marker.add(new THREE.Mesh(new THREE.SphereGeometry(.16, 12, 10), markerMaterial))
    const crossMaterial = new THREE.LineBasicMaterial({ color: 0xffd9a6, transparent: true, opacity: .8 })
    marker.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(-.32, 0, 0), new THREE.Vector3(.32, 0, 0)]), crossMaterial))
    marker.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0, -.32, 0), new THREE.Vector3(0, .32, 0)]), crossMaterial))
    marker.position.set(crossing.position[0], crossing.position[1], crossing.position[2])
    marker.userData.name = crossing.name
    marker.userData.description = 'Historical heliopause-crossing reference. Position is schematic, not a reconstructed trajectory.'
    solarSystem.add(marker)
  }
}

addDeepSpaceObjects();
const blackHole = createBlackHole();
markerGroup.add(blackHole.group);
addMarker(-8.122,.0208,0,0xffdf91,.04,'Sun');

const status = /** @type {HTMLElement} */ (
  getRequiredElement('#status')
)

const scale = /** @type {HTMLElement} */ (
  getRequiredElement('#scale')
)

async function loadGaia() {
  status.textContent = 'DOWNLOADING PRECOMPILED GAIA DR3 CATALOGUE…'

  try {
    const catalogue = await loadGaiaCatalogue()

    starPositions = catalogue.positions
    starMeta = catalogue.metadata

    // Deterministically thin the rendered cloud while retaining the complete
    // Gaia catalogue for source metadata and accurate object inspection.
    const selected = []
    const totalStars = catalogue.count
    for (let index = 0; index < totalStars; index++) {
      const x = catalogue.positions[index * 3] ?? 0
      const y = catalogue.positions[index * 3 + 1] ?? 0
      const z = catalogue.positions[index * 3 + 2] ?? 0
      const radius = Math.hypot(x, y, z)
      const radial = Math.min(1, radius / 12)
      const outerWeight = radial * radial * (3 - 2 * radial)
      const keepProbability = 0.18 + outerWeight * 0.52

      // Integer hash: stable across reloads and independent of runtime RNG.
      let hash = (index + 1) >>> 0
      hash = Math.imul(hash ^ (hash >>> 16), 0x7feb352d)
      hash = Math.imul(hash ^ (hash >>> 15), 0x846ca68b)
      hash = (hash ^ (hash >>> 16)) >>> 0
      if (hash / 4294967296 < keepProbability) selected.push(index)
    }

    starRenderIndices = Uint32Array.from(selected)
    const renderPositions = new Float32Array(selected.length * 3)
    const renderColors = new Float32Array(selected.length * 3)
    for (let renderIndex = 0; renderIndex < selected.length; renderIndex++) {
      const sourceIndex = selected[renderIndex] ?? 0
      for (let axis = 0; axis < 3; axis++) {
        renderPositions[renderIndex * 3 + axis] =
          catalogue.positions[sourceIndex * 3 + axis] ?? 0
        renderColors[renderIndex * 3 + axis] =
          catalogue.colors[sourceIndex * 3 + axis] ?? 1
      }
    }

    // Gaia points use restrained alpha blending rather than additive blending:
    // overlapping catalogue stars must remain individually legible, not build
    // into a saturated white bulge.
    starPoints = makePointCloud(
      renderPositions,
      renderColors,
      .022,
      0.68,
      THREE.NormalBlending,
      0.025
    )
    starPoints.name = 'Gaia DR3 · sampled rendering'
    // Compress only the displayed layer; catalogue coordinates stay intact.
    starGroup.scale.y = 0.52
    starGroup.add(starPoints)

    status.textContent =
      catalogue.count.toLocaleString('en-US') +
      ' Gaia DR3 stars loaded · public precompiled catalogue'

  } catch (err) {
    console.error(err)

    status.textContent =
      'Remote Gaia catalogue unavailable. Check your connection or see README for local setup.'
  }
}

loadGaia();

function loadProceduralStarLayer() {
  const catalogue = generateProceduralStars()

  const points = makePointCloud(
    catalogue.positions,
    catalogue.colors,
    .048
  )

  points.name = 'Procedural spiral-arm stars'
  proceduralStarGroup.add(points)

  // A separate, very restrained dust layer adds subtle extinction along
  // the inner edges of the spiral arms without obscuring the star field.
  const dustGeometry = new THREE.BufferGeometry()
  dustGeometry.setAttribute(
    'position',
    new THREE.Float32BufferAttribute(catalogue.dustPositions, 3)
  )
  dustGeometry.setAttribute(
    'color',
    new THREE.Float32BufferAttribute(catalogue.dustColors, 3)
  )

  const dustMaterial = new THREE.ShaderMaterial({
    uniforms: {
      uPixelRatio: { value: Math.min(devicePixelRatio, 2) },
      uViewportHeight: { value: innerHeight },
      uPointSize: { value: 0.34 }
    },
    vertexShader: `attribute vec3 color;
      varying vec3 vColor;
      uniform float uPixelRatio;
      uniform float uViewportHeight;
      uniform float uPointSize;
      void main() {
        vColor = color;
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        float focal = uViewportHeight / (2.0 * tan(radians(48.0) * 0.5));
        gl_PointSize = clamp(
          uPointSize * focal / max(0.1, -mv.z) * uPixelRatio,
          2.0,
          20.0
        );
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: `varying vec3 vColor;
      void main() {
        vec2 p = gl_PointCoord - vec2(0.5);
        float r = length(p) * 2.0;
        if (r > 1.0) discard;
        float edge = 1.0 - smoothstep(0.12, 1.0, r);
        gl_FragColor = vec4(vColor, edge * 0.16);
      }`,
    transparent: true,
    depthWrite: false,
    depthTest: true,
    vertexColors: true,
    blending: THREE.NormalBlending
  })

  const dust = new THREE.Points(dustGeometry, dustMaterial)
  dust.name = 'Subtle interstellar dust lanes'
  dust.frustumCulled = false
  dust.renderOrder = 2
  proceduralStarGroup.add(dust)

  console.info(
    `Procedural spiral-arm stars: ${catalogue.count.toLocaleString('en-US')} generated; ${catalogue.dustPositions.length / 3} dust samples`
  )
}

loadProceduralStarLayer();

// Notable globular and open clusters are a distinct, individually searchable layer.
const starClusters = createStarClusters(THREE, galaxy, textTexture)

/**
 * @param {THREE.Vector3} position
 * @param {THREE.Vector3} target
 * @param {() => void} [onComplete]
 * @param {number} [durationFrames]
 */
function animateCamera(position,target,onComplete,durationFrames=40){
  const animationToken=++cameraAnimationToken;
  const startPosition=camera.position.clone();
  const startTarget=controls.target.clone();
  let t=0;

  function step(){
    if(animationToken!==cameraAnimationToken)return;
    t=Math.min(1,t+1/durationFrames);
    const e=t*t*(3-2*t);

    camera.position.copy(startPosition).lerp(position,e);
    controls.target.copy(startTarget).lerp(target,e);

    if(t<1){
      requestAnimationFrame(step);
    }else if(onComplete){
      onComplete();
    }
  }

  step();
}

/**
 * Named Solar System targets used by the selector.
 * @type {{name:string, position:THREE.Vector3, size:number, description:string}[]}
 */
const solarTargets = []

/**
 * Add a selectable Solar System target.
 * @param {string} name
 * @param {THREE.Vector3} position
 * @param {number} size
 * @param {string} description
 */
function registerSolarTarget(name, position, size, description) {
  solarTargets.push({
    name,
    position: position.clone().multiplyScalar(SOLAR_DISPLAY_SCALE),
    size: size * SOLAR_DISPLAY_SCALE,
    description
  })
}

function populateSolarTargets() {
  registerSolarTarget('Sun', new THREE.Vector3(0, 0, 0), .72, 'The star at the centre of our Solar System.')
  const planets = [
    { name: 'Mercury', a: .387, displayA: 1.65, size: .035, angle: .4 },
    { name: 'Venus', a: .723, displayA: 2.35, size: .05, angle: 2.1 },
    { name: 'Earth', a: 1, displayA: 3.1, size: .055, angle: 4 },
    { name: 'Mars', a: 1.524, displayA: 4.2, size: .045, angle: 5.2 },
    { name: 'Jupiter', a: 5.203, displayA: 6.0, size: .12, angle: 1.2 },
    { name: 'Saturn', a: 9.537, displayA: 10.0, size: .105, angle: 3.2 },
    { name: 'Uranus', a: 19.19, displayA: 18.0, size: .075, angle: 4.6 },
    { name: 'Neptune', a: 30.07, displayA: 28.0, size: .075, angle: 5.8 }
  ]
  for (const p of planets) {
    const displayPosition = new THREE.Vector3(Math.cos(p.angle) * p.displayA, 0, Math.sin(p.angle) * p.displayA)
    registerSolarTarget(p.name, displayPosition, p.size, t('Planet · mean orbital distance {distance} AU. Inner-system spacing is visually expanded.').replace('{distance}', p.a.toFixed(3)))
  }
  const earthPosition = new THREE.Vector3(Math.cos(4) * 3.1, 0, Math.sin(4) * 3.1)
  const moonPosition = earthPosition.clone().add(new THREE.Vector3(Math.cos(.85) * .22, 0, Math.sin(.85) * .22))
  registerSolarTarget('Moon', moonPosition, .025, 'Earth’s natural satellite · mean distance from Earth about 384,400 km (0.00257 AU). Its size and orbital separation are exaggerated for visibility.')
  const planetPositions = new Map(planets.map((p) => [
    p.name,
    new THREE.Vector3(Math.cos(p.angle) * p.displayA, 0, Math.sin(p.angle) * p.displayA)
  ]))
  for (const moon of naturalSatellites) {
    const parentPosition = planetPositions.get(moon.parent)
    if (!parentPosition) continue
    const moonPosition = parentPosition.clone().add(
      new THREE.Vector3(Math.cos(moon.angle) * moon.orbitRadius, 0, Math.sin(moon.angle) * moon.orbitRadius)
    )
    registerSolarTarget(moon.name, moonPosition, moon.size * .65, moon.description)
  }
  registerSolarTarget('Kuiper Belt', new THREE.Vector3((kuiperBeltConfig.innerRadius + kuiperBeltConfig.outerRadius) / 2, 0, 0), 55, 'Illustrative population of small icy bodies between roughly 30 and 55 AU.')
  registerSolarTarget('Heliopause', new THREE.Vector3(heliopauseConfig.radius, 0, 0), 1, 'Approximate outer boundary of the heliosphere. No wireframe is drawn in this view.')
  for (const comet of comets.objects) {
    registerSolarTarget(comet.name, comet.position, comet.focusSize, comet.description)
  }
  for (const item of deepSpaceObjects) {
    registerSolarTarget(item.name, new THREE.Vector3(...item.position), item.size, item.description)
  }
  registerSolarTarget('Voyager 1 heliopause crossing · 2012', new THREE.Vector3(108, 48, 37), 1, 'Historical heliopause-crossing reference. Position is schematic.')
  registerSolarTarget('Voyager 2 heliopause crossing · 2018', new THREE.Vector3(-72, -91, -43), 1, 'Historical heliopause-crossing reference. Position is schematic.')
}

populateSolarTargets()

/**
 * Move the camera to a named Solar System target.
 * @param {string} name
 * @param {() => void} [onComplete]
 */
function focusSolarTarget(name, onComplete) {
  const targetName = name === 'Saturn system' ? 'Saturn' : name
  const target = solarTargets.find(item => item.name === targetName)
  if (!target) return
  if (viewMode !== 'solar') enterSolarSystem(false)

  const direction = camera.position.clone().sub(controls.target)
  if (direction.lengthSq() < .001) direction.set(0, 0.55, 1)
  direction.normalize()

  const distanceFromSun = target.position.length()
  const viewDistance = name === 'Saturn system' ? 2.2
    : name === 'Saturn' || name === 'Titan' || name === 'Europa' ? .55
    : (name === 'Heliopause' ? 34
      : name === 'Kuiper Belt' ? 15
      : distanceFromSun > 100 ? 13
      : distanceFromSun > 30 ? 7
      : distanceFromSun > 8 ? 4.5
      : Math.max(2.2, target.size * 8)) * SOLAR_DISPLAY_SCALE

  if (name === 'Jupiter') {
    // The procedural Jupiter texture places the Great Red Spot at UV (0.69, 0.57).
    // Aim at that surface feature rather than the planet's geometric centre.
    const jupiter = solarSystem.children.find((child) => child.userData.name === 'Jupiter')
    if (jupiter instanceof THREE.Mesh) {
      jupiter.updateWorldMatrix(true, false)
      const phi = Math.PI * 2 * .69
      const theta = Math.PI * .57
      const eyeDirection = new THREE.Vector3(
        -Math.cos(phi) * Math.sin(theta),
        Math.cos(theta),
        Math.sin(phi) * Math.sin(theta)
      )
      const worldQuaternion = jupiter.getWorldQuaternion(new THREE.Quaternion())
      eyeDirection.applyQuaternion(worldQuaternion)
      const eyeNormal = eyeDirection.normalize()
      const eyePosition = jupiter.getWorldPosition(new THREE.Vector3()).add(
        eyeNormal.clone().multiplyScalar(.12)
      )
      // Approach from the same side as the Great Red Spot, regardless of
      // the direction from which the previous camera view was looking.
      const eyeCameraPosition = eyePosition.clone().add(eyeNormal.multiplyScalar(.55))
      animateCamera(eyeCameraPosition, eyePosition, onComplete)
      showObjectInfo(target.name, target.description)
      status.textContent = 'SOLAR SYSTEM · FOCUS: JUPITER’S GREAT RED SPOT'
      return
    }
  }

  if (name === 'Voyager 1') {
    // Place the spacecraft between the camera and the Sun, so the view
    // communicates its immense distance from the centre of the Solar System.
    const outward = target.position.clone().normalize()
    const cameraPosition = target.position.clone().add(outward.multiplyScalar(viewDistance))
    animateCamera(cameraPosition, new THREE.Vector3(0, 0, 0), onComplete)
  } else {
    const cameraPosition = target.position.clone().add(direction.multiplyScalar(viewDistance))
    animateCamera(cameraPosition, target.position, onComplete)
  }
  showObjectInfo(target.name, target.description)
  status.textContent = 'SOLAR SYSTEM · FOCUS: ' + target.name.toUpperCase()
}

/**
 * Focus a landmark in the galaxy, or a named object in the Solar System.
 * The Sun resolves to its galactic position in Galaxy view and to the local
 * origin in Solar System view.
 * @param {string} name
 * @param {() => void} [onComplete]
 */
function focusSelectedObject(name, onComplete) {
  if (viewMode === 'earth' || viewMode === 'mars') {
    const target = earthSky.getFocusTargets(observerCoordinates).find(item => item.name === name)
    if (!target) return
    const direction = new THREE.Vector3(
      target.direction.x, target.direction.y, target.direction.z
    )
    const skyOrigin = viewMode === 'mars' ? camera.position : new THREE.Vector3()
    animateCamera(camera.position.clone(), skyOrigin.clone().add(direction), onComplete, 48)
    showObjectInfo(target.name, target.description)
    status.textContent = viewMode.toUpperCase() + ' · FOCUS: ' + target.name.toUpperCase()
    return
  }

  const cluster = starClusters.find((item) =>
    item.name === name || item.aliases.some((alias) => alias.toLowerCase() === name.toLowerCase())
  )
  if (cluster) {
    if (viewMode === 'solar') exitSolarSystem(false)
    const point = cluster.position.clone()
    const direction = camera.position.clone().sub(controls.target)
    if (direction.lengthSq() < .001) direction.set(0, .45, 1)
    direction.normalize()
    const cameraDistance = cluster.type === 'globular' ? 1.15 : 0.32
    animateCamera(point.clone().add(direction.multiplyScalar(cameraDistance)), point, onComplete, 65)
    showObjectInfo(cluster.name, cluster.description)
    status.textContent = 'GALAXY · STAR CLUSTER: ' + cluster.name.toUpperCase()
    return
  }

  if (name === 'Sagittarius A*') {
    if (viewMode === 'solar') exitSolarSystem(false)
    const point = new THREE.Vector3(0, 0, 0)
    const direction = camera.position.clone().sub(controls.target)
    if (direction.lengthSq() < .001) direction.set(0, 1, 1)
    direction.normalize()
    animateCamera(point.clone().add(direction.multiplyScalar(2.8)), point, onComplete)
    showObjectInfo('Sagittarius A*', 'The supermassive black hole at the centre of the Milky Way.')
    status.textContent = 'GALAXY · FOCUS: SAGITTARIUS A*'
    return
  }

  if (name === 'Sun' && viewMode === 'galaxy') {
    const point = new THREE.Vector3(-8.122, .0208, 0)
    const direction = camera.position.clone().sub(controls.target)
    if (direction.lengthSq() < .001) direction.set(0, 1, 1)
    direction.normalize()
    animateCamera(point.clone().add(direction.multiplyScalar(1.8)), point, onComplete)
    showObjectInfo('Sun', 'Our star, located about 8.1 kpc from the Galactic Centre.')
    status.textContent = 'GALAXY · FOCUS: SUN'
    return
  }

  focusSolarTarget(name, onComplete)
}

const galacticSunPosition = new THREE.Vector3(-8.122, .0208, 0);
const galaxyViewOffset = new THREE.Vector3(0, 13.5, 23.4);
const solarSystemViewPosition = new THREE.Vector3(0, 15, 50);

/** Apply the procedural Gale Crater-inspired Mars surface scene. */
function activateMarsSurfaceView() {
  ++cameraAnimationToken;
  viewTransitioning = false;
  viewMode = 'mars';
  renderEnvironment('Mars');
  galaxy.visible = false;
  solarSystem.visible = false;
  cosmicBackground.visible = false;
  earthSky.group.visible = false;
  earthSky.celestialGroup.visible = true;
  earthSky.setMoonVisible(false);
  moonSurface.setStoryLabels(null);
  updateSurfaceBodyLabels()
  earthSky.celestialGroup.scale.setScalar(2);
  marsSurface.group.visible = true;
  venusSurface.group.visible = false;
  mercurySurface.group.visible = false;
  moonSurface.group.visible = false;
  scene.background = new THREE.Color(0x482c28);
  controls.enablePan = false;
  camera.near = .05;
  camera.far = 260;
  camera.updateProjectionMatrix();
  controls.minDistance = .5;
  controls.maxDistance = 1.5;
  camera.position.set(0, 2.45, 11);
  earthSky.celestialGroup.position.copy(camera.position);
  earthSky.setConstellationsVisible(constellationOverlayInput.checked);
  earthSky.setNebulaNamesVisible(nebulaNamesOverlayInput.checked);
  // Frame both tiny moons together rather than the distant horizon. Keep
  // OrbitControls' target close to the camera so the surface-view zoom limits
  // remain useful while the viewing direction points toward the moons.
  const marsMoonDirection = new THREE.Vector3(1, 75, -161)
    .sub(camera.position)
    .normalize();
  controls.target.copy(camera.position).addScaledVector(marsMoonDirection, 1.2);
  controls.update();
  scale.innerHTML = 'MARS SURFACE VIEW<br>GALE CRATER · ILLUSTRATIVE LANDSCAPE';
  status.textContent = 'MARS · GALE CRATER · MOUNT SHARP IN THE DISTANCE';
  updateObjectFocusOptions();
  updateViewButtons();
}

/** Move from the current view into a ground-level Mars landscape. */
function enterMarsSurfaceView() {
  if (viewMode === 'mars' || viewTransitioning) return;
  viewTransitioning = true;
  highlightViewButton('mars');

  const arriveAtMars = () => {
    const marsTarget = solarTargets.find(item => item.name === 'Mars');
    if (!marsTarget) {
      activateMarsSurfaceView();
      return;
    }
    const direction = new THREE.Vector3(.18, .34, 1).normalize();
    const position = marsTarget.position.clone().add(direction.multiplyScalar(1.7));
    animateCamera(position, marsTarget.position, activateMarsSurfaceView, 60);
  };

  if (viewMode === 'solar') {
    arriveAtMars();
    return;
  }

  const leavingEarth = viewMode === 'earth';
  if (leavingEarth) {
    controls.minDistance = .12;
    controls.maxDistance = 220;
    controls.enablePan = true;
  }
  const arrival = leavingEarth
    ? solarSystemViewPosition.clone()
    : galacticSunPosition.clone().add(new THREE.Vector3(0, .8, 1.2));
  animateCamera(arrival, new THREE.Vector3(), () => {
    activateSolarSystemView();
    viewTransitioning = true;
    arriveAtMars();
  }, 65);
}

/** Return from Mars to the local Solar System scene. */
/** @param {() => void} [onComplete] */
function returnToSolarFromMars(onComplete) {
  if (viewMode !== 'mars' || viewTransitioning) return;
  viewTransitioning = true;
  animateCamera(solarSystemViewPosition, new THREE.Vector3(), () => {
    activateSolarSystemView();
    viewTransitioning = false;
    if (onComplete) onComplete();
  }, 60);
}

/** Activate an illustrative Venusian plain beneath the opaque cloud deck. */
function activateVenusSurfaceView() {
  ++cameraAnimationToken;
  viewTransitioning = false;
  viewMode = 'venus';
  renderEnvironment('Venus');
  galaxy.visible = false;
  solarSystem.visible = false;
  cosmicBackground.visible = false;
  earthSky.group.visible = false;
  earthSky.celestialGroup.visible = false;
  marsSurface.group.visible = false;
  venusSurface.group.visible = true;
  mercurySurface.group.visible = false;
  moonSurface.group.visible = false;
  scene.background = new THREE.Color(0x9b6244);
  controls.enablePan = false;
  camera.near = .05;
  camera.far = 260;
  camera.updateProjectionMatrix();
  controls.minDistance = .5;
  controls.maxDistance = 1.5;
  camera.position.set(0, 2.45, 11);
  controls.target.set(0, 2.05, -35);
  controls.update();
  scale.innerHTML = 'VENUS SURFACE VIEW<br>VOLCANIC PLAINS · DENSE CLOUD DECK';
  status.textContent = 'VENUS · VOLCANIC PLAINS · BELOW THE CLOUDS';
  updateObjectFocusOptions();
  updateViewButtons();
}

/** Travel from the current view to an illustrative Venusian surface. */
function enterVenusSurfaceView() {
  if (viewMode === 'venus' || viewTransitioning) return;
  viewTransitioning = true;
  highlightViewButton('venus');

  const arriveAtVenus = () => {
    const target = solarTargets.find(item => item.name === 'Venus');
    if (!target) {
      activateVenusSurfaceView();
      return;
    }
    const direction = new THREE.Vector3(.18, .34, 1).normalize();
    const position = target.position.clone().add(direction.multiplyScalar(1.7));
    animateCamera(position, target.position, activateVenusSurfaceView, 60);
  };

  if (viewMode === 'solar') {
    arriveAtVenus();
    return;
  }
  if (viewMode === 'mars') {
    viewTransitioning = false;
    returnToSolarFromMars(arriveAtVenus);
    return;
  }

  const leavingEarth = viewMode === 'earth';
  if (leavingEarth) {
    controls.minDistance = .12;
    controls.maxDistance = 220;
    controls.enablePan = true;
  }
  const arrival = leavingEarth
    ? solarSystemViewPosition.clone()
    : galacticSunPosition.clone().add(new THREE.Vector3(0, .8, 1.2));
  animateCamera(arrival, new THREE.Vector3(), () => {
    activateSolarSystemView();
    viewTransitioning = true;
    arriveAtVenus();
  }, 65);
}

/** Return from Venus to the Solar System. */
/** @param {() => void} [onComplete] */
function returnToSolarFromVenus(onComplete) {
  if (viewMode !== 'venus' || viewTransitioning) return;
  viewTransitioning = true;
  animateCamera(solarSystemViewPosition, new THREE.Vector3(), () => {
    activateSolarSystemView();
    viewTransitioning = false;
    if (onComplete) onComplete();
  }, 60);
}


/** Activate Mercury's airless, heavily cratered highland environment. */
function activateMercurySurfaceView() {
  ++cameraAnimationToken;
  viewTransitioning = false;
  viewMode = 'mercury';
  renderEnvironment('Mercury');
  galaxy.visible = false;
  solarSystem.visible = false;
  cosmicBackground.visible = false;
  earthSky.group.visible = false;
  earthSky.celestialGroup.visible = true;
  earthSky.setMoonVisible(false);
  earthSky.celestialGroup.scale.setScalar(2);
  updateSurfaceBodyLabels()
  marsSurface.group.visible = false;
  venusSurface.group.visible = false;
  mercurySurface.group.visible = true;
  moonSurface.group.visible = false;
  scene.background = new THREE.Color(0x030407);
  controls.enablePan = false;
  camera.near = .05;
  camera.far = 260;
  camera.updateProjectionMatrix();
  controls.minDistance = .5;
  controls.maxDistance = 1.5;
  camera.position.set(0, 2.45, 11);
  earthSky.celestialGroup.position.copy(camera.position);
  earthSky.setConstellationsVisible(constellationOverlayInput.checked);
  earthSky.setNebulaNamesVisible(nebulaNamesOverlayInput.checked);
  controls.target.set(0, 2.05, -35);
  controls.update();
  scale.innerHTML = 'MERCURY SURFACE VIEW<br>ANCIENT CRATERED HIGHLANDS · NO ATMOSPHERE';
  status.textContent = 'MERCURY · AIRLESS SURFACE · ANCIENT IMPACT TERRAIN';
  updateObjectFocusOptions();
  updateViewButtons();
}

/** Travel from the current view to Mercury's airless surface. */
function enterMercurySurfaceView() {
  if (viewMode === 'mercury' || viewTransitioning) return;
  viewTransitioning = true;
  highlightViewButton('mercury');
  const arriveAtMercury = () => {
    const target = solarTargets.find(item => item.name === 'Mercury');
    if (!target) {
      activateMercurySurfaceView();
      return;
    }
    const direction = new THREE.Vector3(.18, .34, 1).normalize();
    const position = target.position.clone().add(direction.multiplyScalar(1.7));
    animateCamera(position, target.position, activateMercurySurfaceView, 60);
  };
  if (viewMode === 'solar') {
    arriveAtMercury();
    return;
  }
  if (viewMode === 'mars') {
    viewTransitioning = false;
    returnToSolarFromMars(arriveAtMercury);
    return;
  }
  if (viewMode === 'venus') {
    viewTransitioning = false;
    returnToSolarFromVenus(arriveAtMercury);
    return;
  }
  const leavingEarth = viewMode === 'earth';
  if (leavingEarth) {
    controls.minDistance = .12;
    controls.maxDistance = 220;
    controls.enablePan = true;
  }
  const arrival = leavingEarth
    ? solarSystemViewPosition.clone()
    : galacticSunPosition.clone().add(new THREE.Vector3(0, .8, 1.2));
  animateCamera(arrival, new THREE.Vector3(), () => {
    activateSolarSystemView();
    viewTransitioning = true;
    arriveAtMercury();
  }, 65);
}

/** Return from Mercury to the Solar System. */
/** @param {() => void} [onComplete] */
function returnToSolarFromMercury(onComplete) {
  if (viewMode !== 'mercury' || viewTransitioning) return;
  viewTransitioning = true;
  animateCamera(solarSystemViewPosition, new THREE.Vector3(), () => {
    activateSolarSystemView();
    viewTransitioning = false;
    if (onComplete) onComplete();
  }, 60);
}



/** Activate the Moon's airless, cratered highland environment. */
function activateMoonSurfaceView() {
  ++cameraAnimationToken;
  viewTransitioning = false;
  viewMode = 'moon';
  renderEnvironment('Moon');
  galaxy.visible = false;
  solarSystem.visible = false;
  cosmicBackground.visible = false;
  earthSky.group.visible = false;
  earthSky.celestialGroup.visible = true;
  earthSky.setMoonVisible(false);
  updateSurfaceBodyLabels()
  earthSky.celestialGroup.scale.setScalar(2);
  marsSurface.group.visible = false;
  venusSurface.group.visible = false;
  mercurySurface.group.visible = false;
  moonSurface.group.visible = true;
  scene.background = new THREE.Color(0x010207);
  controls.enablePan = false;
  camera.near = .05;
  camera.far = 260;
  camera.updateProjectionMatrix();
  controls.minDistance = .5;
  controls.maxDistance = 1.5;
  camera.position.set(0, 2.45, 11);
  earthSky.celestialGroup.position.copy(camera.position);
  earthSky.setConstellationsVisible(constellationOverlayInput.checked);
  earthSky.setNebulaNamesVisible(nebulaNamesOverlayInput.checked);
  controls.target.set(0, 2.05, -35);
  controls.update();
  scale.innerHTML = 'MOON SURFACE VIEW<br>CRATERED HIGHLANDS · NO ATMOSPHERE';
  status.textContent = 'MOON · LUNAR HIGHLANDS · EARTH IN THE SKY';
  updateObjectFocusOptions();
  updateViewButtons();
}

/** Travel from the current view to the Moon's airless surface. */
function enterMoonSurfaceView() {
  if (viewMode === 'moon' || viewTransitioning) return;
  viewTransitioning = true;
  highlightViewButton('moon');

  const arriveAtMoon = () => {
    const target = solarTargets.find(item => item.name === 'Moon');
    if (!target) {
      activateMoonSurfaceView();
      return;
    }
    const direction = new THREE.Vector3(.18, .34, 1).normalize();
    const position = target.position.clone().add(direction.multiplyScalar(1.7));
    animateCamera(position, target.position, activateMoonSurfaceView, 60);
  };

  if (viewMode === 'solar') {
    arriveAtMoon();
    return;
  }
  if (viewMode === 'mars') {
    viewTransitioning = false;
    returnToSolarFromMars(arriveAtMoon);
    return;
  }
  if (viewMode === 'venus') {
    viewTransitioning = false;
    returnToSolarFromVenus(arriveAtMoon);
    return;
  }
  if (viewMode === 'mercury') {
    viewTransitioning = false;
    returnToSolarFromMercury(arriveAtMoon);
    return;
  }
  if (viewMode === 'earth') {
    const earth = solarTargets.find(item => item.name === 'Earth')
    const moon = solarTargets.find(item => item.name === 'Moon')
    if (earth && moon) {
      // Switch to the Solar System around Earth, then make a short, direct
      // zoom-out-and-travel sequence. This avoids routing through the Sun.
      activateSolarSystemView()
      viewTransitioning = true
      const direction = new THREE.Vector3(.18, .34, 1).normalize()
      const closeEarthPosition = earth.position.clone().add(direction.clone().multiplyScalar(.24))
      const wideEarthPosition = earth.position.clone().add(direction.clone().multiplyScalar(.72))
      const moonPosition = moon.position.clone().add(direction.clone().multiplyScalar(.24))
      camera.position.copy(closeEarthPosition)
      controls.target.copy(earth.position)
      controls.update()
      animateCamera(wideEarthPosition, earth.position, () => {
        animateCamera(moonPosition, moon.position, activateMoonSurfaceView, 70)
      }, 32)
      return
    }
  }
  if (viewMode === 'mars') {
    viewTransitioning = false;
    returnToSolarFromMars(arriveAtMoon);
    return;
  }
  if (viewMode === 'venus') {
    viewTransitioning = false;
    returnToSolarFromVenus(arriveAtMoon);
    return;
  }
  if (viewMode === 'mercury') {
    viewTransitioning = false;
    returnToSolarFromMercury(arriveAtMoon);
    return;
  }
  const arrival = galacticSunPosition.clone().add(new THREE.Vector3(0, .8, 1.2));
  animateCamera(arrival, new THREE.Vector3(), () => {
    activateSolarSystemView();
    viewTransitioning = true;
    arriveAtMoon();
  }, 65);
}

/** Return from the Moon to the Solar System. */
/** @param {() => void} [onComplete] */
function returnToSolarFromMoon(onComplete) {
  if (viewMode !== 'moon' || viewTransitioning) return;
  viewTransitioning = true;
  animateCamera(solarSystemViewPosition, new THREE.Vector3(), () => {
    activateSolarSystemView();
    viewTransitioning = false;
    if (onComplete) onComplete();
  }, 60);
}

/** Activate the observer-centred sky dome at the surface of the Earth. */
function activateEarthSkyView() {
  ++cameraAnimationToken;
  viewTransitioning = false;
  viewMode = 'earth';
  renderEnvironment('Earth');
  galaxy.visible = false;
  solarSystem.visible = false;
  scene.background = defaultSceneBackground;
  cosmicBackground.visible = false;
  marsSurface.group.visible = false;
  venusSurface.group.visible = false;
  mercurySurface.group.visible = false;
  moonSurface.group.visible = false;
  earthSky.group.visible = true;
  earthSky.celestialGroup.visible = true;
  earthSky.setMoonVisible(true);
  updateSurfaceBodyLabels()
  earthSky.celestialGroup.scale.setScalar(1);
  earthSky.celestialGroup.position.set(0, 0, 0);
  earthSky.setConstellationsVisible(constellationOverlayInput.checked);
  updateObjectFocusOptions()
  camera.near = .01;
  camera.far = 180;
  camera.updateProjectionMatrix();
  controls.enablePan = false;
  controls.minDistance = .98;
  controls.maxDistance = 1.02;
  camera.position.set(0, 0, 0);
  // A gentle upward pitch keeps the horizon low in the frame and gives the sky
  // most of the view, while retaining a clear sense of standing on the ground.
  controls.target.set(0, 0.38, -1);
  controls.update();
  scale.innerHTML = 'EARTH-SKY VIEW<br>LOCAL HORIZON · BRIGHT STARS';
  status.textContent = 'EARTH · OBSERVER: ' + observerCoordinates.latitude.toFixed(4) + ', ' + observerCoordinates.longitude.toFixed(4);
  updateViewButtons();
}

/**
 * Approach the Sun and then the Earth before switching to the observer's sky.
 * @param {boolean} [animate]
 */
function enterEarthSkyView(animate = true) {
  if (viewMode === 'earth' || viewTransitioning) return;
  if (!animate) {
    activateEarthSkyView();
    return;
  }

  viewTransitioning = true;
  const earthTarget = solarTargets.find(item => item.name === 'Earth');
  const direction = new THREE.Vector3(.18, .42, 1).normalize();

  const finishAtEarth = () => {
    activateEarthSkyView();
    viewTransitioning = false;
  };
  const earthPosition = earthTarget
    ? earthTarget.position.clone().add(direction.clone().multiplyScalar(1.8))
    : solarSystemViewPosition.clone();
  const earthFocus = earthTarget ? earthTarget.position : new THREE.Vector3();

  if (viewMode === 'solar') {
    animateCamera(earthPosition, earthFocus, finishAtEarth, 65);
    return;
  }

  const arrivalPosition = galacticSunPosition.clone().add(direction.clone().multiplyScalar(1.8));
  animateCamera(arrivalPosition, galacticSunPosition, () => {
    activateSolarSystemView();
    animateCamera(earthPosition, earthFocus, finishAtEarth, 65);
  }, 70);
}

/** Apply the local Solar System scene and its camera after reaching the Sun. */
function activateSolarSystemView() {
  viewMode = 'solar';
  renderEnvironment('Interplanetary space');
  earthSky.group.visible = false;
  earthSky.celestialGroup.visible = false;
  marsSurface.group.visible = false;
  venusSurface.group.visible = false;
  mercurySurface.group.visible = false;
  moonSurface.group.visible = false;
  cosmicBackground.visible = false;
  controls.enablePan = true;
  galaxy.visible = false;
  solarSystem.visible = true;
  scene.background = solarBackground;
  updateObjectFocusOptions()

  camera.near = .001;
  camera.far = 1200;
  camera.updateProjectionMatrix();

  controls.minDistance = .2;
  controls.maxDistance = 260;

  scale.innerHTML =
    'SOLAR SYSTEM VIEW<br>ILLUSTRATIVE SCALE';

  camera.position.copy(solarSystemViewPosition);
  controls.target.set(0, 0, 0);
  controls.update();

  status.textContent = 'SOLAR SYSTEM · ILLUSTRATIVE PLANETARY SCALE';
  updateViewButtons();
}

/** @param {boolean} [animate] */
function enterSolarSystem(animate = true) {
  if (viewMode === 'solar' || viewTransitioning) return;

  if (!animate) {
    ++cameraAnimationToken;
    activateSolarSystemView();
    return;
  }

  viewTransitioning = true;
  const direction = camera.position.clone().sub(controls.target);
  if (direction.lengthSq() < .001) direction.set(0, .5, .866);
  direction.normalize();

  const arrivalPosition = galacticSunPosition.clone().add(direction.multiplyScalar(1.8));
  animateCamera(arrivalPosition, galacticSunPosition, () => {
    activateSolarSystemView();
    viewTransitioning = false;
  }, 70);
}

/** Apply the Galaxy scene with the camera arriving close to the Sun. */
function activateGalaxyViewAtSun() {
  viewMode = 'galaxy';
  renderEnvironment('');
  earthSky.group.visible = false;
  earthSky.celestialGroup.visible = false;
  marsSurface.group.visible = false;
  venusSurface.group.visible = false;
  mercurySurface.group.visible = false;
  moonSurface.group.visible = false;
  cosmicBackground.visible = true;
  controls.enablePan = true;
  solarSystem.visible = false;
  scene.background = defaultSceneBackground;
  galaxy.visible = true;
  updateObjectFocusOptions()

  camera.near = .01;
  camera.far = 260;
  camera.updateProjectionMatrix();

  controls.minDistance = .12;
  controls.maxDistance = 100;

  scale.innerHTML =
    'GALACTOCENTRIC SCALE<br>1 UNIT = 1 kpc';

  // Begin close to the Sun, then reveal the Galaxy while pulling away.
  const arrivalOffset = galaxyViewOffset.clone().normalize().multiplyScalar(.12);
  camera.position.copy(galacticSunPosition).add(arrivalOffset);
  controls.target.copy(galacticSunPosition);
  controls.update();

  updateViewButtons();
}

/**
 * Pull back to a 30-degree Galaxy overview centred on the Sun.
 * @param {() => void} [onComplete]
 */
function setGalaxyCamera(onComplete) {
  animateCamera(
    galacticSunPosition.clone().add(galaxyViewOffset),
    galacticSunPosition,
    onComplete,
    70
  );
}

/** @param {boolean} [animate] */
function exitSolarSystem(animate = true) {
  if (viewMode === 'galaxy' || viewTransitioning) return;

  if (!animate) {
    ++cameraAnimationToken;
    activateGalaxyViewAtSun();
    return;
  }

  viewTransitioning = true;

  // First escape the Solar System in its own scale: keep the Sun behind us
  // and let the planets recede before revealing the much larger Galaxy.
  const escapeDirection = camera.position.clone().sub(controls.target);
  if (escapeDirection.lengthSq() < .001) escapeDirection.set(0, .5, .866);
  escapeDirection.normalize();

  const escapePosition = controls.target.clone().add(escapeDirection.multiplyScalar(90));
  animateCamera(
    escapePosition,
    controls.target.clone(),
    () => {
      activateGalaxyViewAtSun();
      setGalaxyCamera(() => {
        viewTransitioning = false;
      });
    },
    75
  );
}

const galaxyViewButton = /** @type {HTMLButtonElement} */ (
  getRequiredElement('#galaxyView')
)
const solarSystemViewButton = /** @type {HTMLButtonElement} */ (
  getRequiredElement('#solarSystemView')
)
const planetSurfaceSelect = /** @type {HTMLSelectElement} */ (
  getRequiredElement('#planetSurfaceView')
)
const surfaceCompass = /** @type {HTMLDivElement} */ (getRequiredElement('#surfaceCompass'))
const compassNeedle = /** @type {HTMLDivElement} */ (surfaceCompass.querySelector('.compass-needle'))
const viewsFloatingWidget = /** @type {HTMLElement} */ (getRequiredElement('#viewsFloatingWidget'))
const floatingGalaxyViewButton = /** @type {HTMLButtonElement} */ (getRequiredElement('#floatingGalaxyView'))
const floatingSolarSystemViewButton = /** @type {HTMLButtonElement} */ (getRequiredElement('#floatingSolarSystemView'))
const floatingPlanetSurfaceSelect = /** @type {HTMLSelectElement} */ (getRequiredElement('#floatingPlanetSurfaceView'))
const floatingSolarObjectSelect = /** @type {HTMLSelectElement} */ (getRequiredElement('#floatingSolarObjectSelect'))
const extractViewsWidgetButton = /** @type {HTMLButtonElement} */ (getRequiredElement('#extractViewsWidget'))
const removeViewsWidgetButton = /** @type {HTMLButtonElement} */ (getRequiredElement('#removeViewsWidget'))
const viewsWidgetStorageKey = 'stardrift.widget.views'
/** @type {{created:boolean, x:number|null, y:number|null}} */
const viewsWidgetPreferences = { created:false, x:null, y:null }
try {
  const saved = JSON.parse(localStorage.getItem(viewsWidgetStorageKey) || 'null')
  if (saved && typeof saved === 'object') {
    viewsWidgetPreferences.created = saved.created === true
    if (Number.isFinite(saved.x) && Number.isFinite(saved.y)) {
      viewsWidgetPreferences.x = Math.max(0, Math.min(1, saved.x))
      viewsWidgetPreferences.y = Math.max(0, Math.min(1, saved.y))
    }
  }
} catch { /* Local storage may be unavailable. */ }
viewsFloatingWidget.hidden = !viewsWidgetPreferences.created
function persistViewsWidgetPreferences() {
  try { localStorage.setItem(viewsWidgetStorageKey, JSON.stringify(viewsWidgetPreferences)) }
  catch { /* The widget remains available for this session. */ }
}
function clampViewsWidgetPosition(force = false) {
  if (viewsFloatingWidget.hidden || (viewsFloatingWidget.dataset.positioned === 'true' && !force)) return
  const rect = viewsFloatingWidget.getBoundingClientRect()
  const maxLeft = Math.max(8, window.innerWidth - rect.width - 8)
  const maxTop = Math.max(8, window.innerHeight - rect.height - 8)
  let left = rect.left, top = rect.top
  if (viewsWidgetPreferences.x !== null && viewsWidgetPreferences.y !== null) {
    left = 8 + viewsWidgetPreferences.x * Math.max(0, window.innerWidth - rect.width - 16)
    top = 8 + viewsWidgetPreferences.y * Math.max(0, window.innerHeight - rect.height - 16)
  }
  viewsFloatingWidget.style.left = `${Math.max(8, Math.min(left, maxLeft))}px`
  viewsFloatingWidget.style.top = `${Math.max(8, Math.min(top, maxTop))}px`
  viewsFloatingWidget.style.right = 'auto'; viewsFloatingWidget.style.bottom = 'auto'
  viewsFloatingWidget.dataset.positioned = 'true'
}
if (!viewsFloatingWidget.hidden) clampViewsWidgetPosition(true)
function saveViewsWidgetPosition() {
  const rect = viewsFloatingWidget.getBoundingClientRect()
  viewsWidgetPreferences.x = Math.max(0, Math.min(1, (rect.left - 8) / Math.max(1, window.innerWidth - rect.width - 16)))
  viewsWidgetPreferences.y = Math.max(0, Math.min(1, (rect.top - 8) / Math.max(1, window.innerHeight - rect.height - 16)))
  persistViewsWidgetPreferences()
}
const solarObjectSelect = /** @type {HTMLSelectElement} */ (
  getRequiredElement('#solarObjectSelect')
)
/** @type {{name:string, type:string, direction:{x:number,y:number,z:number}, description:string}[]} */
let earthFocusTargets = []
/** @type {HTMLOptGroupElement[]} */
let earthFocusGroups = []

function syncViewsWidget() {
  if (!viewsFloatingWidget) return
  floatingGalaxyViewButton.classList.toggle('active', galaxyViewButton.classList.contains('active'))
  floatingSolarSystemViewButton.classList.toggle('active', solarSystemViewButton.classList.contains('active'))
  floatingGalaxyViewButton.setAttribute('aria-pressed', galaxyViewButton.getAttribute('aria-pressed') || 'false')
  floatingSolarSystemViewButton.setAttribute('aria-pressed', solarSystemViewButton.getAttribute('aria-pressed') || 'false')
  floatingPlanetSurfaceSelect.value = planetSurfaceSelect.value
  floatingPlanetSurfaceSelect.classList.toggle('active', planetSurfaceSelect.classList.contains('active'))
  const selected = floatingSolarObjectSelect.value
  floatingSolarObjectSelect.replaceChildren(...Array.from(solarObjectSelect.children).map(child => child.cloneNode(true)))
  floatingSolarObjectSelect.value = selected && Array.from(floatingSolarObjectSelect.options).some(option => option.value === selected) ? selected : ''
}
function updateObjectFocusOptions() {
  const groups = Array.from(solarObjectSelect.querySelectorAll('optgroup'))
  const galaxyGroup = groups.find(group => group.dataset.i18nLabel === 'Galaxy landmarks')
  const clusterGroup = groups.find(group => group.dataset.i18nLabel === 'Star clusters')
  const starsGroup = groups.find(group => group.dataset.i18nLabel === 'Stars')

  if (viewMode === 'venus' || viewMode === 'mercury' || viewMode === 'moon') {
    for (const group of groups) group.hidden = true
    for (const group of earthFocusGroups) group.remove()
    earthFocusGroups = []
    earthFocusTargets = []
  } else if (viewMode === 'earth' || viewMode === 'mars') {
    for (const group of groups) group.hidden = true
    for (const group of earthFocusGroups) group.remove()
    earthFocusGroups = [
      document.createElement('optgroup'),
      document.createElement('optgroup')
    ]
    earthFocusGroups[0].label = t('CONSTELLATIONS')
    earthFocusGroups[1].label = t('NEBULAE')
    earthFocusTargets = earthSky.getFocusTargets(observerCoordinates)
    for (const target of earthFocusTargets) {
      const option = document.createElement('option')
      option.value = target.name
      option.textContent = target.name
      const group = target.type === 'constellation'
        ? earthFocusGroups[0]
        : earthFocusGroups[1]
      group.appendChild(option)
    }
    for (const group of earthFocusGroups) {
      if (group.childElementCount > 0) solarObjectSelect.appendChild(group)
    }
  } else {
    for (const group of earthFocusGroups) group.remove()
    earthFocusGroups = []
    earthFocusTargets = []
    for (const group of groups) {
      const isGalaxy = group === galaxyGroup
      const isCluster = group === clusterGroup
      const isStar = group === starsGroup
      group.hidden = viewMode === 'galaxy'
        ? !isGalaxy && !isStar
        : isGalaxy || isCluster
    }
  }
  solarObjectSelect.value = ''
  syncViewsWidget()
}

floatingGalaxyViewButton.addEventListener('click', () => galaxyViewButton.click())
floatingSolarSystemViewButton.addEventListener('click', () => solarSystemViewButton.click())
floatingPlanetSurfaceSelect.addEventListener('change', () => {
  planetSurfaceSelect.value = floatingPlanetSurfaceSelect.value
  planetSurfaceSelect.dispatchEvent(new Event('change', { bubbles:true }))
})
floatingSolarObjectSelect.addEventListener('change', () => {
  solarObjectSelect.value = floatingSolarObjectSelect.value
  solarObjectSelect.dispatchEvent(new Event('change', { bubbles:true }))
})
/** @type {{pointerId:number, offsetX:number, offsetY:number}|null} */
let viewsWidgetDrag = null
viewsFloatingWidget.addEventListener('pointerdown', event => {
  if (event.button !== 0 || event.target instanceof Element && event.target.closest('button,select,input')) return
  const rect = viewsFloatingWidget.getBoundingClientRect()
  viewsWidgetDrag = { pointerId:event.pointerId, offsetX:event.clientX-rect.left, offsetY:event.clientY-rect.top }
  viewsFloatingWidget.setPointerCapture(event.pointerId)
  event.preventDefault()
})
viewsFloatingWidget.addEventListener('pointermove', event => {
  if (!viewsWidgetDrag || viewsWidgetDrag.pointerId !== event.pointerId) return
  const left = Math.max(8, Math.min(event.clientX-viewsWidgetDrag.offsetX, window.innerWidth-viewsFloatingWidget.offsetWidth-8))
  const top = Math.max(8, Math.min(event.clientY-viewsWidgetDrag.offsetY, window.innerHeight-viewsFloatingWidget.offsetHeight-8))
  viewsFloatingWidget.style.left = `${left}px`; viewsFloatingWidget.style.top = `${top}px`
  viewsFloatingWidget.style.right = 'auto'; viewsFloatingWidget.style.bottom = 'auto'
})
/** @param {PointerEvent} event */
function finishViewsWidgetDrag(event) {
  if (!viewsWidgetDrag || viewsWidgetDrag.pointerId !== event.pointerId) return
  viewsWidgetDrag = null; saveViewsWidgetPosition()
}
viewsFloatingWidget.addEventListener('pointerup', finishViewsWidgetDrag)
viewsFloatingWidget.addEventListener('pointercancel', finishViewsWidgetDrag)
extractViewsWidgetButton.addEventListener('click', () => {
  if (viewsWidgetPreferences.created && !viewsFloatingWidget.hidden) return
  viewsWidgetPreferences.created = true; viewsFloatingWidget.hidden = false
  viewsFloatingWidget.dataset.positioned = 'false'
  syncViewsWidget(); clampViewsWidgetPosition(true); persistViewsWidgetPreferences()
})
removeViewsWidgetButton.addEventListener('click', () => {
  viewsWidgetPreferences.created = false; persistViewsWidgetPreferences(); viewsFloatingWidget.hidden = true
})
window.addEventListener('resize', () => {
  clampViewsWidgetPosition(true)
  if (!viewsFloatingWidget.hidden) saveViewsWidgetPosition()
})

function updateViewButtons() {
  const galaxyActive = viewMode === 'galaxy'
  const solarActive = viewMode === 'solar'
  const surfaceActive = viewMode === 'earth' || viewMode === 'mars' || viewMode === 'venus' || viewMode === 'mercury' || viewMode === 'moon'
  galaxyViewButton.classList.toggle('active', galaxyActive)
  solarSystemViewButton.classList.toggle('active', solarActive)
  planetSurfaceSelect.classList.toggle('active', surfaceActive)
  planetSurfaceSelect.value = surfaceActive ? viewMode : ''
  galaxyViewButton.setAttribute('aria-pressed', String(galaxyActive))
  solarSystemViewButton.setAttribute('aria-pressed', String(solarActive))
  syncViewsWidget()
}

/** Highlight the destination view immediately while its transition is running.
 * @param {'galaxy'|'solar'|'earth'|'mars'|'venus'|'mercury'|'moon'} destination
 */
function highlightViewButton(destination) {
  galaxyViewButton.classList.toggle('active', destination === 'galaxy')
  solarSystemViewButton.classList.toggle('active', destination === 'solar')
  const surfaceActive = destination === 'earth' || destination === 'mars' || destination === 'venus' || destination === 'mercury' || destination === 'moon'
  planetSurfaceSelect.classList.toggle('active', surfaceActive)
  planetSurfaceSelect.value = surfaceActive ? destination : ''
  galaxyViewButton.setAttribute('aria-pressed', String(destination === 'galaxy'))
  solarSystemViewButton.setAttribute('aria-pressed', String(destination === 'solar'))
  syncViewsWidget()
}

galaxyViewButton.addEventListener('click', () => {
  if (viewMode === 'mars') {
    returnToSolarFromMars(() => exitSolarSystem())
  } else if (viewMode === 'venus') {
    returnToSolarFromVenus(() => exitSolarSystem())
  } else if (viewMode === 'mercury') {
    returnToSolarFromMercury(() => exitSolarSystem())
  } else if (viewMode === 'moon') {
    returnToSolarFromMoon(() => exitSolarSystem())
  } else if (viewMode === 'earth') {
    controls.minDistance = .12
    controls.maxDistance = 220
    controls.enablePan = true
    animateCamera(solarSystemViewPosition, new THREE.Vector3(), () => {
      activateSolarSystemView()
      exitSolarSystem()
    }, 55)
  } else {
    exitSolarSystem()
  }
  updateViewButtons()
})

solarSystemViewButton.addEventListener('click', () => {
  if (viewMode === 'mars') {
    returnToSolarFromMars()
  } else if (viewMode === 'venus') {
    returnToSolarFromVenus()
  } else if (viewMode === 'mercury') {
    returnToSolarFromMercury()
  } else if (viewMode === 'moon') {
    returnToSolarFromMoon()
  } else if (viewMode === 'earth') {
    controls.minDistance = .12
    controls.maxDistance = 220
    controls.enablePan = true
    animateCamera(solarSystemViewPosition, new THREE.Vector3(), activateSolarSystemView, 55)
  } else {
    enterSolarSystem()
  }
  updateViewButtons()
})
planetSurfaceSelect.addEventListener('change', () => {
  storybookOverlay.querySelector('.storybook-page')?.classList.remove('storybook-arrived')
  planetSurfaceSelect.classList.remove('storybook-highlight')
  document.querySelector('#controls .section-toggle')?.classList.remove('storybook-highlight')
  if (planetSurfaceSelect.value === 'earth') {
    if (viewMode === 'mercury') {
      highlightViewButton('earth')
      returnToSolarFromMercury(() => enterEarthSkyView())
      return
    }
    if (viewMode === 'venus') {
      highlightViewButton('earth')
      returnToSolarFromVenus(() => enterEarthSkyView())
      return
    }
    if (viewMode === 'mars') {
      highlightViewButton('earth')
      returnToSolarFromMars(() => enterEarthSkyView())
      return
    }
    if (viewMode === 'moon') {
      highlightViewButton('earth')
      returnToSolarFromMoon(() => enterEarthSkyView())
      return
    }
    highlightViewButton('earth')
    enterEarthSkyView()
  } else if (planetSurfaceSelect.value === 'mars') {
    if (viewMode === 'moon') {
      highlightViewButton('mars')
      returnToSolarFromMoon(() => enterMarsSurfaceView())
      return
    }
    if (viewMode === 'mercury') {
      highlightViewButton('mars')
      returnToSolarFromMercury(() => enterMarsSurfaceView())
      return
    }
    if (viewMode === 'venus') {
      highlightViewButton('mars')
      returnToSolarFromVenus(() => enterMarsSurfaceView())
      return
    }
    enterMarsSurfaceView()
  } else if (planetSurfaceSelect.value === 'venus') {
    if (viewMode === 'moon') {
      highlightViewButton('venus')
      returnToSolarFromMoon(() => enterVenusSurfaceView())
      return
    }
    if (viewMode === 'mercury') {
      highlightViewButton('venus')
      returnToSolarFromMercury(() => enterVenusSurfaceView())
      return
    }
    enterVenusSurfaceView()
  } else if (planetSurfaceSelect.value === 'mercury') {
    if (viewMode === 'moon') {
      highlightViewButton('mercury')
      returnToSolarFromMoon(() => enterMercurySurfaceView())
      return
    }
    enterMercurySurfaceView()
  } else if (planetSurfaceSelect.value === 'moon') {
    enterMoonSurfaceView()
    // Selecting the Moon from the guided Explore panel is itself the arrival
    // action. Restore the characters once the surface transition has settled.
    let stableMoonChecks = 0
    const revealMoonStory = () => {
      if (viewMode === 'moon' && !viewTransitioning) stableMoonChecks++
      else stableMoonChecks = 0
      if (stableMoonChecks >= 8) {
        if (
          storybook &&
          activeStoryTutorialId === 'choose-moon' &&
          document.body.classList.contains('storybook-is-open')
        ) {
          // Choosing the Moon in Explore completes the guided travel action.
          // Advance directly to the Moon's arrival dialogue instead of leaving
          // the Earth-to-Moon instructions on screen.
          clearStorybookHighlight()
          activeStoryTutorialId = ''
          storybook.completeExternalAction('travel-to-moon')
        } else {
          storybookOverlay.querySelector('.storybook-page')?.classList.add('storybook-arrived')
        }
        return
      }
      window.setTimeout(revealMoonStory, 100)
    }
    revealMoonStory()
  }
})

solarObjectSelect.addEventListener('change', () => {
  solarObjectSelect.classList.remove('storybook-highlight')
  if (solarObjectSelect.value) focusSelectedObject(solarObjectSelect.value)
})
updateObjectFocusOptions()
updateViewButtons()


/* Drift Mode session lifecycle. Travel, breathing and audio will subscribe
   to this controller in their respective implementation steps. */
const driftSession = createDriftSession()
const ambientSound = createAmbientSound()
const driftTravel = createDriftTravel(camera, controls)
const ambientSoundEnabled = /** @type {HTMLInputElement} */ (
  getRequiredElement('#driftAmbientSoundEnabled')
)
const driftDestination = /** @type {HTMLSelectElement} */ (
  getRequiredElement('#driftDestination')
)
const driftDuration = /** @type {HTMLSelectElement} */ (
  getRequiredElement('#driftDuration')
)
const driftSessionStatus = getRequiredElement('#driftSessionStatus')
const driftElapsed = getRequiredElement('#driftElapsed')
const breathingOrb = /** @type {HTMLElement} */ (
  getRequiredElement('#breathingOrb')
)
const breathingGuide = /** @type {HTMLElement} */ (
  getRequiredElement('.breathing-guide')
)
const floatingBreathingWidget = /** @type {HTMLElement} */ (
  getRequiredElement('#driftBreathingWidget')
)
const floatingBreathingOrb = /** @type {HTMLElement} */ (
  getRequiredElement('#floatingBreathingOrb')
)
const floatingDriftElapsed = getRequiredElement('#floatingDriftElapsed')
const floatingDriftPlayPause = /** @type {HTMLButtonElement} */ (getRequiredElement('#floatingDriftPlayPause'))
const floatingDriftStop = /** @type {HTMLButtonElement} */ (getRequiredElement('#floatingDriftStop'))
const removeDriftWidgetButton = /** @type {HTMLButtonElement} */ (getRequiredElement('#removeDriftWidget'))
const extractDriftWidgetButton = /** @type {HTMLButtonElement} */ (getRequiredElement('#extractDriftWidget'))
const driftWidgetStorageKey = 'stardrift.widget.drift'
/** @type {{created: boolean, x: number | null, y: number | null}} */
const driftWidgetPreferences = { created: false, x: null, y: null }
try {
  const saved = JSON.parse(localStorage.getItem(driftWidgetStorageKey) || 'null')
  if (saved && typeof saved === 'object') {
    driftWidgetPreferences.created = saved.created === true
    if (Number.isFinite(saved.x) && Number.isFinite(saved.y)) {
      driftWidgetPreferences.x = Math.max(0, Math.min(1, saved.x))
      driftWidgetPreferences.y = Math.max(0, Math.min(1, saved.y))
    }
  } else {
    const legacy = localStorage.getItem('stardrift.drift-breathing-widget-position')
    if (legacy) {
      const position = JSON.parse(legacy)
      if (Number.isFinite(position.left) && Number.isFinite(position.top)) {
        driftWidgetPreferences.created = true
        floatingBreathingWidget.dataset.legacyLeft = String(position.left)
        floatingBreathingWidget.dataset.legacyTop = String(position.top)
      }
    }
  }
} catch { /* Local storage may be unavailable. */ }
const breathingEnabled = /** @type {HTMLInputElement} */ (
  getRequiredElement('#driftBreathingEnabled')
)
const breathingInstruction = getRequiredElement('#breathingInstruction')
const breathingCountdown = getRequiredElement('#breathingCountdown')
const driftStartButton = /** @type {HTMLButtonElement} */ (
  getRequiredElement('#driftStart')
)
const driftPauseButton = /** @type {HTMLButtonElement} */ (
  getRequiredElement('#driftPause')
)
const driftResumeButton = /** @type {HTMLButtonElement} */ (
  getRequiredElement('#driftResume')
)
const driftStopButton = /** @type {HTMLButtonElement} */ (
  getRequiredElement('#driftStop')
)

/** @type {{drawer: Animation | null, floating: Animation | null}} */
const breathingAnimations = { drawer: null, floating: null }
/** @type {{drawer: 'inhale' | 'exhale' | null, floating: 'inhale' | 'exhale' | null}} */
const breathingAnimationPhases = { drawer: null, floating: null }

/**
 * Keep both presentations synchronized to the same Drift session clock.
 * @param {HTMLElement} orb
 * @param {'drawer' | 'floating'} presentation
 * @param {{status: 'idle' | 'running' | 'paused' | 'stopped' | 'completed', destination: string, durationSeconds: number, elapsedSeconds: number, remainingSeconds: number}} snapshot
 * @param {boolean} inhaling
 * @param {number} phaseElapsed
 */
function syncBreathingOrb(orb, presentation, snapshot, inhaling, phaseElapsed) {
  if (snapshot.status !== 'running' && snapshot.status !== 'paused') {
    breathingAnimations[presentation]?.cancel()
    breathingAnimations[presentation] = null
    breathingAnimationPhases[presentation] = null
    orb.style.transform = 'scale(.76)'
    return
  }

  const phase = inhaling ? 'inhale' : 'exhale'
  if (breathingAnimationPhases[presentation] !== phase) {
    breathingAnimations[presentation]?.cancel()

    const startScale = inhaling ? .76 : 1.48
    const endScale = inhaling ? 1.48 : .76
    orb.style.transform = `scale(${startScale})`

    const animation = orb.animate(
      [
        { transform: `scale(${startScale})` },
        { transform: `scale(${endScale})` }
      ],
      {
        duration: 5000,
        easing: 'ease-in-out',
        fill: 'forwards'
      }
    )
    animation.currentTime = Math.min(5000, phaseElapsed * 1000)
    breathingAnimations[presentation] = animation
    breathingAnimationPhases[presentation] = phase
  }

  const animation = breathingAnimations[presentation]
  if (!animation) return

  if (snapshot.status === 'paused' && animation.playState === 'running') {
    animation.currentTime = Math.min(5000, phaseElapsed * 1000)
    animation.pause()
  } else if (snapshot.status === 'running' && animation.playState === 'paused') {
    animation.play()
  }
}

/** @param {number} seconds */
function formatDriftTime(seconds) {
  const wholeSeconds = Math.floor(seconds)
  const minutes = Math.floor(wholeSeconds / 60)
  return `${String(minutes).padStart(2, '0')}:${String(wholeSeconds % 60).padStart(2, '0')}`
}

/**
 * The drawer and floating widget are two views of one breathing cycle.
 * @param {{status: 'idle' | 'running' | 'paused' | 'stopped' | 'completed', destination: string, durationSeconds: number, elapsedSeconds: number, remainingSeconds: number}} snapshot
 */
function renderBreathingGuide(snapshot) {
  const active = snapshot.status === 'running' || snapshot.status === 'paused'
  const enabled = breathingEnabled.checked
  breathingGuide.hidden = !enabled
  breathingEnabled.disabled = active

  floatingBreathingWidget.hidden = !driftWidgetPreferences.created
  floatingBreathingOrb.hidden = !enabled
  if (!floatingBreathingWidget.hidden) clampBreathingWidgetPosition()

  if (!enabled) {
    const inactiveSnapshot = { ...snapshot, status: /** @type {'idle'} */ ('idle') }
    syncBreathingOrb(breathingOrb, 'drawer', inactiveSnapshot, false, 0)
    syncBreathingOrb(floatingBreathingOrb, 'floating', inactiveSnapshot, false, 0)
    breathingOrb.classList.remove('is-inhaling', 'is-exhaling', 'is-paused')
    floatingBreathingOrb.classList.remove('is-inhaling', 'is-exhaling', 'is-paused')
    return
  }

  let inhaling = false
  let phaseElapsed = 0
  let secondsRemaining = 5

  if (active) {
    const cyclePosition = snapshot.elapsedSeconds % 10
    inhaling = cyclePosition < 5
    phaseElapsed = inhaling ? cyclePosition : cyclePosition - 5
    secondsRemaining = Math.max(1, Math.ceil(5 - phaseElapsed))
  }

  syncBreathingOrb(breathingOrb, 'drawer', snapshot, inhaling, phaseElapsed)
  syncBreathingOrb(floatingBreathingOrb, 'floating', snapshot, inhaling, phaseElapsed)

  for (const orb of [breathingOrb, floatingBreathingOrb]) {
    orb.classList.toggle('is-inhaling', active && inhaling)
    orb.classList.toggle('is-exhaling', active && !inhaling)
    orb.classList.toggle('is-paused', snapshot.status === 'paused')
  }

  const instruction = !active
    ? snapshot.status === 'completed' ? t('SESSION COMPLETE') :
      snapshot.status === 'stopped' ? t('TAKE YOUR TIME') : t('READY TO BREATHE')
    : snapshot.status === 'paused' ? t('PAUSED') : inhaling ? t('INHALE') : t('EXHALE')
  const countdown = !active
    ? t('5 SECONDS IN · 5 SECONDS OUT')
    : snapshot.status === 'paused'
      ? t('RESUME WHEN READY')
      : t('{seconds} SECONDS').replace('{seconds}', String(secondsRemaining))

  breathingInstruction.textContent = instruction
  breathingCountdown.textContent = countdown
}

/** @param {{status: 'idle' | 'running' | 'paused' | 'stopped' | 'completed', destination: string, durationSeconds: number, elapsedSeconds: number, remainingSeconds: number}} snapshot */
function renderDriftSession(snapshot) {
  renderBreathingGuide(snapshot)

  if (snapshot.status === 'running' && ambientSoundEnabled.checked) {
    void ambientSound.start().catch((error) => {
      console.warn('Unable to start Drift Mode ambient sound:', error)
    })
  } else if (snapshot.status === 'paused') {
    ambientSound.pause()
  } else {
    ambientSound.stop()
  }
  const destinationName = snapshot.destination === 'solar' ? 'SOLAR SYSTEM' : 'GALAXY'
  const statusLabels = {
    idle: t('READY WHEN YOU ARE'),
    running: `${t('SESSION ACTIVE')} · ${t(destinationName)}`,
    paused: t('JOURNEY PAUSED'),
    stopped: t('JOURNEY ENDED'),
    completed: t('JOURNEY COMPLETE')
  }

  driftSessionStatus.textContent = statusLabels[snapshot.status]
  const elapsedLabel = formatDriftTime(snapshot.elapsedSeconds) + ' / ' + formatDriftTime(snapshot.durationSeconds)
  driftElapsed.textContent = elapsedLabel
  floatingDriftElapsed.textContent = elapsedLabel

  const active = snapshot.status === 'running' || snapshot.status === 'paused'
  floatingDriftStop.disabled = !active
  floatingDriftPlayPause.innerHTML = active && snapshot.status !== 'paused'
    ? '<span aria-hidden="true">Ⅱ</span>' : '<span aria-hidden="true">▶</span>'
  floatingDriftPlayPause.setAttribute('aria-label', t(active && snapshot.status !== 'paused' ? 'PAUSE JOURNEY' : 'PLAY JOURNEY'))
  driftDestination.disabled = active
  driftDuration.disabled = active
  driftStartButton.hidden = active
  driftPauseButton.hidden = snapshot.status !== 'running'
  driftResumeButton.hidden = snapshot.status !== 'paused'
  driftStopButton.hidden = !active
  driftStartButton.textContent =
    snapshot.status === 'completed' || snapshot.status === 'stopped'
      ? t('START ANOTHER JOURNEY')
      : t('BEGIN JOURNEY')
}

breathingEnabled.addEventListener('change', () => {
  renderBreathingGuide(driftSession.getSnapshot())
})

ambientSoundEnabled.addEventListener('change', () => {
  const snapshot = driftSession.getSnapshot()
  if (snapshot.status === 'running' && ambientSoundEnabled.checked) {
    void ambientSound.start().catch((error) => {
      console.warn('Unable to start Drift Mode ambient sound:', error)
    })
  } else {
    ambientSound.stop()
  }
})

driftSession.subscribe(renderDriftSession)
renderDriftSession(driftSession.getSnapshot())

document.addEventListener('stardrift:destination-opened', () => {
  renderBreathingGuide(driftSession.getSnapshot())
})
document.addEventListener('stardrift:panel-closed', () => {
  renderBreathingGuide(driftSession.getSnapshot())
})

/* Persistent floating widgets use normalized viewport coordinates, not stale pixels. */
/** @type {{pointerId: number, offsetX: number, offsetY: number} | null} */
let breathingWidgetDrag = null
function persistDriftWidgetPreferences() {
  try { localStorage.setItem(driftWidgetStorageKey, JSON.stringify(driftWidgetPreferences)) }
  catch { /* The widget remains available for the current session. */ }
}
function clampBreathingWidgetPosition(force = false) {
  if (floatingBreathingWidget.hidden || (floatingBreathingWidget.dataset.positioned === 'true' && !force)) return
  const rect = floatingBreathingWidget.getBoundingClientRect()
  const maxLeft = Math.max(8, window.innerWidth - rect.width - 8)
  const maxTop = Math.max(8, window.innerHeight - rect.height - 8)
  let left = rect.left, top = rect.top
  if (driftWidgetPreferences.x !== null && driftWidgetPreferences.y !== null) {
    left = 8 + driftWidgetPreferences.x * Math.max(0, window.innerWidth - rect.width - 16)
    top = 8 + driftWidgetPreferences.y * Math.max(0, window.innerHeight - rect.height - 16)
  } else if (floatingBreathingWidget.dataset.legacyLeft && floatingBreathingWidget.dataset.legacyTop) {
    left = Number(floatingBreathingWidget.dataset.legacyLeft)
    top = Number(floatingBreathingWidget.dataset.legacyTop)
    delete floatingBreathingWidget.dataset.legacyLeft
    delete floatingBreathingWidget.dataset.legacyTop
  }
  floatingBreathingWidget.style.left = `${Math.max(8, Math.min(left, maxLeft))}px`
  floatingBreathingWidget.style.top = `${Math.max(8, Math.min(top, maxTop))}px`
  floatingBreathingWidget.style.right = 'auto'
  floatingBreathingWidget.style.bottom = 'auto'
  floatingBreathingWidget.dataset.positioned = 'true'
}
function saveBreathingWidgetPosition() {
  const rect = floatingBreathingWidget.getBoundingClientRect()
  driftWidgetPreferences.x = Math.max(0, Math.min(1, (rect.left - 8) / Math.max(1, window.innerWidth - rect.width - 16)))
  driftWidgetPreferences.y = Math.max(0, Math.min(1, (rect.top - 8) / Math.max(1, window.innerHeight - rect.height - 16)))
  persistDriftWidgetPreferences()
}
floatingBreathingWidget.addEventListener('pointerdown', (event) => {
  if (event.button !== 0 || event.target instanceof Element && event.target.closest('button')) return
  const rect = floatingBreathingWidget.getBoundingClientRect()
  breathingWidgetDrag = { pointerId: event.pointerId, offsetX: event.clientX - rect.left, offsetY: event.clientY - rect.top }
  floatingBreathingWidget.setPointerCapture(event.pointerId)
  event.preventDefault()
})
floatingBreathingWidget.addEventListener('pointermove', (event) => {
  if (!breathingWidgetDrag || breathingWidgetDrag.pointerId !== event.pointerId) return
  const left = Math.max(8, Math.min(event.clientX - breathingWidgetDrag.offsetX, window.innerWidth - floatingBreathingWidget.offsetWidth - 8))
  const top = Math.max(8, Math.min(event.clientY - breathingWidgetDrag.offsetY, window.innerHeight - floatingBreathingWidget.offsetHeight - 8))
  floatingBreathingWidget.style.left = `${left}px`
  floatingBreathingWidget.style.top = `${top}px`
  floatingBreathingWidget.style.right = 'auto'
  floatingBreathingWidget.style.bottom = 'auto'
})
/** @param {PointerEvent} event */
function finishBreathingWidgetDrag(event) {
  if (!breathingWidgetDrag || breathingWidgetDrag.pointerId !== event.pointerId) return
  breathingWidgetDrag = null
  saveBreathingWidgetPosition()
}
floatingBreathingWidget.addEventListener('pointerup', finishBreathingWidgetDrag)
floatingBreathingWidget.addEventListener('pointercancel', finishBreathingWidgetDrag)
window.addEventListener('resize', () => {
  clampBreathingWidgetPosition(true)
  if (!floatingBreathingWidget.hidden) saveBreathingWidgetPosition()
})
extractDriftWidgetButton.addEventListener('click', () => {
  if (driftWidgetPreferences.created && !floatingBreathingWidget.hidden) return
  driftWidgetPreferences.created = true
  persistDriftWidgetPreferences()
  renderBreathingGuide(driftSession.getSnapshot())
})
removeDriftWidgetButton.addEventListener('click', () => {
  driftWidgetPreferences.created = false
  persistDriftWidgetPreferences()
  floatingBreathingWidget.hidden = true
})
floatingDriftPlayPause.addEventListener('click', () => {
  const snapshot = driftSession.getSnapshot()
  if (snapshot.status === 'running') driftSession.pause()
  else if (snapshot.status === 'paused') driftSession.resume()
  else if (snapshot.status === 'idle' || snapshot.status === 'stopped' || snapshot.status === 'completed') startDriftJourney()
})
floatingDriftStop.addEventListener('click', () => {
  const status = driftSession.getSnapshot().status
  if (status !== 'running' && status !== 'paused') return
  driftTravel.stop()
  driftSession.stop()
})

/**
 * Build a slow, scenic route through the selected view. The first waypoint is
 * the current camera pose, so starting a journey never causes a camera jump.
 * @param {'galaxy' | 'solar'} destination
 * @returns {{position: THREE.Vector3, target: THREE.Vector3}[]}
 */
function buildDriftRoute(destination) {
  const route = [{
    position: camera.position.clone(),
    target: controls.target.clone()
  }]

  if (destination === 'solar') {
    const direction = new THREE.Vector3(.22, .42, 1).normalize()
    const names = ['Sun', 'Earth', 'Jupiter', 'Saturn', 'Neptune', 'Kuiper Belt', 'Voyager 1']
    for (const name of names) {
      const item = solarTargets.find(target => target.name === name)
      if (!item) continue
      const distance = (name === 'Kuiper Belt' ? 15
        : item.position.length() > 100 ? 13
        : item.position.length() > 30 ? 7
        : item.position.length() > 8 ? 4.5
        : Math.max(2.2, item.size * 8)) * SOLAR_DISPLAY_SCALE
      route.push({
        position: item.position.clone().add(direction.clone().multiplyScalar(distance)),
        target: item.position.clone()
      })
    }
    return route
  }

  const landmarks = [
    new THREE.Vector3(-6.2, .15, 1.1),
    new THREE.Vector3(-2.8, -.12, 2.4),
    new THREE.Vector3(1.4, .08, 2.0),
    new THREE.Vector3(5.2, -.18, .8),
    new THREE.Vector3(2.8, .12, -2.0),
    new THREE.Vector3(-2.4, -.08, -2.5),
    new THREE.Vector3(-8.122, .0208, 0)
  ]
  for (const point of landmarks) {
    const offset = new THREE.Vector3(.12, .62, 1).normalize().multiplyScalar(3.2)
    route.push({ position: point.clone().add(offset), target: point.clone() })
  }
  return route
}

function startDriftJourney() {
  const destination = /** @type {'galaxy' | 'solar'} */ (driftDestination.value)
  ++cameraAnimationToken
  viewTransitioning = false
  if (destination === 'solar' && viewMode !== 'solar') enterSolarSystem(false)
  if (destination === 'galaxy' && viewMode !== 'galaxy') exitSolarSystem(false)
  const durationMinutes = Number(driftDuration.value)
  driftTravel.start(buildDriftRoute(destination), durationMinutes * 60)
  driftSession.start({ destination, durationMinutes })
}
driftStartButton.addEventListener('click', startDriftJourney)
driftPauseButton.addEventListener('click', () => driftSession.pause())
driftResumeButton.addEventListener('click', () => driftSession.resume())
driftStopButton.addEventListener('click', () => {
  driftTravel.stop()
  driftSession.stop()
})


/* Settings: language changes apply immediately and are remembered locally. */
const settingsPanel = /** @type {HTMLElement} */ (getRequiredElement('#settingsPanel'))
const languageSelect = /** @type {HTMLSelectElement} */ (getRequiredElement('#languageSelect'))
const hideTutorialButtonInput = /** @type {HTMLInputElement} */ (getRequiredElement('#hideTutorialButton'))
const tutorialNavigationButton = /** @type {HTMLButtonElement} */ (getRequiredElement('.navigation-tutorial'))
const observerLatitudeInput = /** @type {HTMLInputElement} */ (getRequiredElement('#observerLatitude'))
const observerLongitudeInput = /** @type {HTMLInputElement} */ (getRequiredElement('#observerLongitude'))
const constellationOverlayInput = /** @type {HTMLInputElement} */ (getRequiredElement('#constellationOverlay'))
const nebulaNamesOverlayInput = /** @type {HTMLInputElement} */ (getRequiredElement('#nebulaNamesOverlay'))
const applyObserverLocationButton = /** @type {HTMLButtonElement} */ (getRequiredElement('#applyObserverLocation'))
languageSelect.value = i18n.getLanguage()
try {
  hideTutorialButtonInput.checked = localStorage.getItem('stardrift.hide-tutorial-button') === 'true'
} catch {
  hideTutorialButtonInput.checked = false
}
tutorialNavigationButton.hidden = hideTutorialButtonInput.checked
observerLatitudeInput.value = String(observerCoordinates.latitude)
observerLongitudeInput.value = String(observerCoordinates.longitude)
constellationOverlayInput.checked = false
earthSky.setConstellationsVisible(false)
nebulaNamesOverlayInput.checked = false
earthSky.setNebulaNamesVisible(false)
constellationOverlayInput.addEventListener('change', () => {
  settingsPanel.classList.remove('storybook-highlight')
  constellationOverlayInput.closest('label')?.classList.remove('storybook-highlight')
  earthSky.setConstellationsVisible(constellationOverlayInput.checked)
  clearStorybookHighlight()
})
nebulaNamesOverlayInput.addEventListener('change', () => {
  earthSky.setNebulaNamesVisible(nebulaNamesOverlayInput.checked)
})
applyObserverLocationButton.addEventListener('click', () => {
  const latitude = Number(observerLatitudeInput.value)
  const longitude = Number(observerLongitudeInput.value)
  if (!Number.isFinite(latitude) || latitude < -90 || latitude > 90
    || !Number.isFinite(longitude) || longitude < -180 || longitude > 180) {
    status.textContent = 'INVALID OBSERVER COORDINATES · LAT −90…90 · LON −180…180'
    return
  }
  observerCoordinates.latitude = latitude
  observerCoordinates.longitude = longitude
  earthSky.updateObserver(observerCoordinates)
  if (viewMode === 'earth' || viewMode === 'mars') updateObjectFocusOptions()
  try {
    localStorage.setItem('stardrift.observer.latitude', String(latitude))
    localStorage.setItem('stardrift.observer.longitude', String(longitude))
  } catch {
    // The current session still uses the updated coordinates if storage is unavailable.
  }
  status.textContent = 'OBSERVER LOCATION UPDATED · ' + latitude.toFixed(4) + ', ' + longitude.toFixed(4)
})
/** @param {boolean} hidden */
function setTutorialButtonHidden(hidden) {
  hideTutorialButtonInput.checked = hidden
  tutorialNavigationButton.hidden = hidden
  try {
    localStorage.setItem('stardrift.hide-tutorial-button', String(hidden))
  } catch {
    // The preference still applies for the current session if storage is unavailable.
  }
}

hideTutorialButtonInput.addEventListener('change', () => {
  settingsPanel.classList.remove('storybook-highlight')
  hideTutorialButtonInput.closest('label')?.classList.remove('storybook-highlight')
  setTutorialButtonHidden(hideTutorialButtonInput.checked)
  clearStorybookHighlight()
})

languageSelect.addEventListener('change', () => {
  i18n.setLanguage(languageSelect.value)
  showThought(thoughtHistory[thoughtHistoryPosition])
  if (currentObjectDetails) {
    inspectName.textContent = currentObjectDetails.name
    inspectText.innerHTML = t(currentObjectDetails.details)
  }
  renderEnvironment(currentEnvironmentName)
  updateSurfaceBodyLabels()
  renderDriftSession(driftSession.getSnapshot())
})

/* Independently collapsible sidebar sections. */
document.querySelectorAll('.collapsible-section .section-toggle').forEach((toggle) => {
  toggle.addEventListener('click', () => {
    const isExpanded = toggle.getAttribute('aria-expanded') === 'true'
    const section = toggle.closest('.collapsible-section')
    if (!section) return

    toggle.setAttribute('aria-expanded', String(!isExpanded))
    section.classList.toggle('is-collapsed', isExpanded)
  })
})

// Gaia DR3 lookup: the compact display binary intentionally does not store source_id.
const searchInput = /** @type {HTMLInputElement} */ (
  getRequiredElement('#searchInput')
)
const searchButton = /** @type {HTMLButtonElement} */ (
  getRequiredElement('#searchButton')
)
const searchResult = /** @type {HTMLElement} */ (
  getRequiredElement('#searchResult')
)

/** @type {THREE.Group | null} */
let searchMarker = null

/**
 * @param {string} message
 * @param {boolean} [isError]
 */
function showSearchMessage(message, isError = false) {
  searchResult.textContent = message
  searchResult.style.display = 'block'
  searchResult.style.color = isError ? '#ff9b9b' : '#9fc8e3'
}

/**
 * @param {THREE.Vector3} point
 */
function flyToPoint(point) {
  const offset = camera.position.clone().sub(controls.target)

  if (offset.length() < .1) offset.set(0, 5, 12)

  const start = camera.position.clone()
  const startTarget = controls.target.clone()
  const endTarget = point.clone()
  const endCamera = endTarget.clone().add(offset)

  let t = 0

  function step() {
    t = Math.min(1, t + .025)
    const e = t * t * (3 - 2 * t)

    camera.position.copy(start).lerp(endCamera, e)
    controls.target.copy(startTarget).lerp(endTarget, e)

    if (t < 1) requestAnimationFrame(step)
  }

  step()
}

/**
 * @param {THREE.Vector3} point
 * @param {string} label
 * @param {THREE.ColorRepresentation} [color]
 */
function markSearchPoint(point, label, color = 0x75e7ff) {
  if (searchMarker) {
    galaxy.remove(searchMarker)
    searchMarker = null
  }

  const group = new THREE.Group()
  const sphere = new THREE.Mesh(
    new THREE.SphereGeometry(.12, 20, 16),
    new THREE.MeshBasicMaterial({ color })
  )
  group.add(sphere)

  const ring = new THREE.Mesh(
    new THREE.RingGeometry(.17, .21, 48),
    new THREE.MeshBasicMaterial({
      color,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: .9
    })
  )

  ring.rotation.x = -Math.PI / 2
  group.add(ring)
  group.position.copy(point)
  galaxy.add(group)
  searchMarker = group

  flyToPoint(point)
}

async function locateSearch() {
  const raw = searchInput.value.trim()

  if (!raw) return

  const key = raw.toLowerCase()

  const clusterMatch = starClusters.find(cluster =>
    cluster.name.toLowerCase() === key ||
    cluster.aliases.some(alias => alias.toLowerCase() === key)
  )

  if (clusterMatch) {
    // Use the same close-up camera framing as the object selector. A generic
    // search-marker fly-to preserves the overview distance and leaves clusters
    // effectively invisible at galactic scale.
    focusSelectedObject(clusterMatch.name)
    showSearchMessage('Located ' + clusterMatch.name + ' · Star cluster')
    return
  }


  const deepSpaceMatch = deepSpaceObjects.find(item =>
    item.name.toLowerCase() === key || item.aliases.some(alias => alias.toLowerCase() === key)
  )
  const cometMatch = comets.objects.find(item =>
    item.name.toLowerCase() === key || item.aliases.some(alias => alias.toLowerCase() === key)
  )
  if (cometMatch) {
    enterSolarSystem(false)
    showSearchMessage('Located ' + cometMatch.name + ' · Solar System view')
    showObjectInfo(cometMatch.name, cometMatch.description)
    focusSolarTarget(cometMatch.name)
    return
  }
  if (deepSpaceMatch) {
    enterSolarSystem(false)
    showSearchMessage('Located ' + deepSpaceMatch.name + ' · Solar System view')
    showObjectInfo(deepSpaceMatch.name, deepSpaceMatch.description)
    flyToPoint(new THREE.Vector3(...deepSpaceMatch.position))
    return
  }

  if (key === 'kuiper belt' || key === 'heliopause' || key === 'voyager 1 heliopause' || key === 'voyager 2 heliopause') {
    enterSolarSystem(false)
    showSearchMessage('Located ' + raw + ' · Solar System view')
    showObjectInfo(raw, 'Reference structure or historical event. Distances and geometry are illustrative.')
    return
  }

  if (key === 'sun' || key === 'sol' || key === 'the sun') {
    enterSolarSystem(false)
    showSearchMessage('Located the Sun · Solar System view')
    showObjectInfo(
      'Sun',
      'The star at the centre of our Solar System.'
    )
    return
  }

  if (
    key === 'sgr a*' ||
    key === 'sagittarius a*' ||
    key === 'galactic centre' ||
    key === 'galactic center'
  ) {
    if (viewMode === 'solar') exitSolarSystem(false)
    markSearchPoint(new THREE.Vector3(0, 0, 0), 'Sagittarius A*')
    showSearchMessage('Located Sagittarius A* · Galactic Centre')
    showObjectInfo(
      'Sagittarius A*',
      'The supermassive black hole at the Galactic Centre.'
    )
    return
  }

  if (!/^\d{5,20}$/.test(raw)) {
    showSearchMessage(
      'Enter a Gaia DR3 source_id, Sun, Sgr A*, a planet or moon, comet, Pluto, Charon, or spacecraft.',
      true
    )
    return
  }

  searchButton.disabled = true
  searchButton.textContent = 'QUERY…'
  showSearchMessage('Querying the ESA Gaia archive…')

  try {
    const source = await queryGaiaSource(raw)

    const point = galactocentricFromGaia(
      source.ra,
      source.dec,
      source.parallax
    )

    markSearchPoint(point, 'Gaia ' + raw, 0x70eaff)

    showSearchMessage(
      `Gaia DR3 ${raw} · G ${
        Number.isFinite(source.gMagnitude)
          ? source.gMagnitude.toFixed(2)
          : '—'
      } · BP−RP ${
        Number.isFinite(source.bpRp)
          ? source.bpRp.toFixed(2)
          : '—'
      } · distance ${(1 / source.parallax).toFixed(3)} kpc`
    )

    showObjectInfo(
      'Gaia DR3 ' + raw,
      `G magnitude: ${
        Number.isFinite(source.gMagnitude)
          ? source.gMagnitude.toFixed(2)
          : '—'
      }<br>
       BP−RP colour: ${
         Number.isFinite(source.bpRp)
           ? source.bpRp.toFixed(2)
           : '—'
       }<br>
       Distance: ${(1 / source.parallax).toFixed(3)} kpc`
    )

  } catch (error) {
    const message = error instanceof Error
      ? error.message
      : 'Gaia lookup failed.'

    showSearchMessage(message, true)

  } finally {
    searchButton.disabled = false
    searchButton.textContent = 'LOCATE'
  }
}

searchButton.addEventListener('click',locateSearch);
searchInput.addEventListener('keydown',e=>{if(e.key==='Enter')locateSearch();});
searchInput.addEventListener('input',()=>{if(!searchInput.value)searchResult.style.display='none';});

// Keyboard panning complements right-mouse dragging. WASD and arrow keys move the view.
addEventListener('keydown',e=>{
 if(e.target instanceof HTMLInputElement||e.target instanceof HTMLTextAreaElement)return;
 const key=e.key.toLowerCase();

 /** @type {Record<string, [number, number]>} */
 const directions = {
   arrowleft: [1, 0],
   a: [1, 0],
   arrowright: [-1, 0],
   d: [-1, 0],
   arrowup: [0, -1],
   w: [0, -1],
   arrowdown: [0, 1],
   s: [0, 1]
 }

 if(!directions[key])return;
 e.preventDefault();
 const [dx,dy]=directions[key],distance=camera.position.distanceTo(controls.target);
 const step=distance*(e.shiftKey ? .055 : .018);
 const right=new THREE.Vector3(1,0,0).applyQuaternion(camera.quaternion);
 const up=new THREE.Vector3(0,1,0).applyQuaternion(camera.quaternion);
 const delta=right.multiplyScalar(dx*step).add(up.multiplyScalar(dy*step));
 camera.position.add(delta);controls.target.add(delta);
});

const inspectName = /** @type {HTMLElement} */ (
  getRequiredElement('#inspectName')
)
const inspectText = /** @type {HTMLElement} */ (
  getRequiredElement('#inspectText')
)
const inspect = /** @type {HTMLElement} */ (
  getRequiredElement('#inspect')
)
const environmentPanel = /** @type {HTMLElement} */ (getRequiredElement('#environmentPanel'))
const environmentImage = /** @type {HTMLCanvasElement} */ (getRequiredElement('#environmentImage'))
const environmentName = getRequiredElement('#environmentName')
const environmentType = getRequiredElement('#environmentType')
const environmentFacts = getRequiredElement('#environmentFacts')
const environmentFloatingWidget = /** @type {HTMLElement} */ (getRequiredElement('#environmentFloatingWidget'))
const environmentWidgetImage = /** @type {HTMLCanvasElement} */ (getRequiredElement('#environmentWidgetImage'))
const environmentWidgetName = getRequiredElement('#environmentWidgetName')
const environmentWidgetType = getRequiredElement('#environmentWidgetType')
const environmentWidgetFacts = getRequiredElement('#environmentWidgetFacts')
const extractEnvironmentWidgetButton = /** @type {HTMLButtonElement} */ (getRequiredElement('#extractEnvironmentWidget'))
const removeEnvironmentWidgetButton = /** @type {HTMLButtonElement} */ (getRequiredElement('#removeEnvironmentWidget'))
const environmentWidgetStorageKey = 'stardrift.widget.environment'
/** @type {{created:boolean, x:number|null, y:number|null}} */
const environmentWidgetPreferences = { created:false, x:null, y:null }
try {
  const saved = JSON.parse(localStorage.getItem(environmentWidgetStorageKey) || 'null')
  if (saved && typeof saved === 'object') {
    environmentWidgetPreferences.created = saved.created === true
    if (Number.isFinite(saved.x) && Number.isFinite(saved.y)) {
      environmentWidgetPreferences.x = Math.max(0, Math.min(1, saved.x))
      environmentWidgetPreferences.y = Math.max(0, Math.min(1, saved.y))
    }
  }
} catch { /* Local storage may be unavailable. */ }
environmentFloatingWidget.hidden = !environmentWidgetPreferences.created
const showMainBodyLabelsInput = /** @type {HTMLInputElement} */ (
  getRequiredElement('#showMainBodyLabels')
)
let showMainBodyLabels = false
try {
  showMainBodyLabels = localStorage.getItem('stardrift.show-main-body-labels') === 'true'
} catch {
  showMainBodyLabels = false
}
showMainBodyLabelsInput.checked = showMainBodyLabels

/** Refresh translated labels already drawn into the Solar System scene. */
function updateSolarSystemBodyLabels() {
  solarSystem.traverse((object) => {
    const key = object.userData.localizationKey
    if (!key || !(object instanceof THREE.Sprite)) return
    const material = object.material
    if (!(material instanceof THREE.SpriteMaterial)) return
    material.map?.dispose()
    material.map = textTexture(t(key).toUpperCase())
    material.needsUpdate = true
  })
}

/** Apply the Settings preference to labels in the current surface sky. */
function updateSurfaceBodyLabels() {
  updateSolarSystemBodyLabels()
  earthSky.setMoonLabelText(t('Moon'))
  const visible = showMainBodyLabels || document.body.classList.contains('storybook-is-open')
  const names = visible ? { earth: t('EARTH'), sun: t('Sun') } : null
  if (viewMode === 'mars') marsSurface.setStoryLabels(names)
  else if (viewMode === 'moon') moonSurface.setStoryLabels(names)
  else if (viewMode === 'mercury') mercurySurface.setSunLabel(visible ? t('Sun') : null)
  else if (viewMode === 'earth') earthSky.setMoonLabelVisible(visible)
}

showMainBodyLabelsInput.addEventListener('change', () => {
  showMainBodyLabels = showMainBodyLabelsInput.checked
  try {
    localStorage.setItem('stardrift.show-main-body-labels', String(showMainBodyLabels))
  } catch {
    // The preference still applies for this session if storage is unavailable.
  }
  updateSurfaceBodyLabels()
})

/**
 * Approximate reference conditions for selected worlds.
 * Gas-giant temperatures and gravity refer to the visible cloud-top region;
 * solid-world values are broad global averages or representative ranges.
 * @type {Record<string, {type:string, temperature:string, atmosphere:string, pressure:string, gravity:string}>}
 */
const environmentData = {
  Sun: { type: 'Star · photosphere', temperature: '~5,500 °C', atmosphere: 'Hydrogen and helium', pressure: 'Not applicable', gravity: '27.94 g' },
  Mercury: { type: 'Rocky planet', temperature: '~167 °C average', atmosphere: 'Extremely thin exosphere', pressure: 'Near vacuum', gravity: '0.38 g' },
  Venus: { type: 'Rocky planet', temperature: '~465 °C', atmosphere: '96.5% CO₂ · 3.5% N₂', pressure: '~92 bar', gravity: '0.90 g' },
  Earth: { type: 'Rocky planet · our home', temperature: '~15 °C average', atmosphere: '78% N₂ · 21% O₂', pressure: '~1 bar', gravity: '1.00 g' },
  Moon: { type: 'Natural satellite', temperature: '−173 to +127 °C', atmosphere: 'Extremely thin exosphere', pressure: 'Near vacuum', gravity: '0.17 g' },
  Mars: { type: 'Rocky planet', temperature: '~−65 °C average', atmosphere: '95.3% CO₂', pressure: '~0.006 bar', gravity: '0.38 g' },
  Jupiter: { type: 'Gas giant · cloud tops', temperature: '~−110 °C', atmosphere: '~90% H₂ · ~10% He', pressure: '1-bar reference level', gravity: '2.53 g' },
  Saturn: { type: 'Gas giant · cloud tops', temperature: '~−140 °C', atmosphere: '~96% H₂ · ~3% He', pressure: '1-bar reference level', gravity: '1.06 g' },
  Uranus: { type: 'Ice giant · cloud tops', temperature: '~−195 °C', atmosphere: 'Hydrogen, helium, methane', pressure: '1-bar reference level', gravity: '0.89 g' },
  Neptune: { type: 'Ice giant · cloud tops', temperature: '~−200 °C', atmosphere: 'Hydrogen, helium, methane', pressure: '1-bar reference level', gravity: '1.14 g' },
  Pluto: { type: 'Dwarf planet', temperature: '~−225 °C', atmosphere: 'Nitrogen · methane · CO', pressure: 'A few microbars', gravity: '0.06 g' },
  Io: { type: 'Moon of Jupiter', temperature: '~−130 °C average', atmosphere: 'Very thin · mostly SO₂', pressure: 'Near vacuum', gravity: '0.18 g' },
  Europa: { type: 'Moon of Jupiter', temperature: '~−160 °C', atmosphere: 'Trace oxygen exosphere', pressure: 'Near vacuum', gravity: '0.13 g' },
  Ganymede: { type: 'Moon of Jupiter', temperature: '~−163 °C', atmosphere: 'Trace oxygen exosphere', pressure: 'Near vacuum', gravity: '0.15 g' },
  Callisto: { type: 'Moon of Jupiter', temperature: '~−139 °C', atmosphere: 'Extremely thin CO₂/O₂', pressure: 'Near vacuum', gravity: '0.13 g' },
  Enceladus: { type: 'Moon of Saturn', temperature: '~−201 °C', atmosphere: 'Very thin · water vapour', pressure: 'Near vacuum', gravity: '0.01 g' },
  Titan: { type: 'Moon of Saturn', temperature: '~−179 °C', atmosphere: '~95% N₂ · ~5% methane', pressure: '~1.5 bar', gravity: '0.14 g' },
  'Deep space': { type: 'Interstellar space', temperature: 'Cosmic microwave background: ~−270.4 °C', atmosphere: 'Diffuse gas and dust', pressure: 'Near vacuum', gravity: 'Varies by location' },
  'Interplanetary space': { type: 'Space between the planets', temperature: 'No single ambient temperature', atmosphere: 'Solar wind and sparse particles', pressure: 'Near vacuum', gravity: 'Varies by location' }
}

/** @type {Map<string, HTMLCanvasElement>} */
const environmentPortraits = new Map()

// Keep the selected environment independent from the currently inspected object.
// This matters for surface views, which set their own environment without opening
// an object-information panel.
let currentEnvironmentName = ''

/** Draw a small shaded globe using the same procedural surface texture as the 3D scene. @param {string} name */
function drawEnvironmentPortrait(name) {
  const cached = environmentPortraits.get(name)
  const context = environmentImage.getContext('2d')
  if (!context) return
  context.clearRect(0, 0, environmentImage.width, environmentImage.height)
  if (cached) {
    context.drawImage(cached, 0, 0)
    return
  }

  const portrait = document.createElement('canvas')
  portrait.width = 128
  portrait.height = 128
  const portraitContext = portrait.getContext('2d')
  if (!portraitContext) return
  const cx = 64, cy = 64, radius = 57
  portraitContext.save()
  portraitContext.beginPath()
  portraitContext.arc(cx, cy, radius, 0, Math.PI * 2)
  portraitContext.clip()
  if (name === 'Deep space' || name === 'Interplanetary space') {
    const background = portraitContext.createRadialGradient(48, 42, 4, 64, 64, 90)
    background.addColorStop(0, '#172b48')
    background.addColorStop(1, '#030711')
    portraitContext.fillStyle = background
    portraitContext.fillRect(0, 0, 128, 128)
    for (let i = 0; i < 42; i++) {
      const x = (Math.sin(i * 127.1 + 4.2) * 43758.5453 % 1 + 1) % 1 * 128
      const y = (Math.sin(i * 269.5 + 1.7) * 24634.6345 % 1 + 1) % 1 * 128
      const size = i % 9 === 0 ? 1.35 : 0.65
      portraitContext.beginPath()
      portraitContext.arc(x, y, size, 0, Math.PI * 2)
      portraitContext.fillStyle = i % 5 === 0 ? 'rgba(170,215,255,.95)' : 'rgba(235,242,255,.75)'
      portraitContext.fill()
    }
  } else {
    const source = name === 'Sun' ? createSunTexture().image : createPlanetTexture(name).image
    portraitContext.fillStyle = '#101b2c'
    portraitContext.fillRect(0, 0, 128, 128)
    // The equirectangular texture is cropped into a circular planetary portrait.
    portraitContext.drawImage(source, 0, 0, 1024, 512, 0, 0, 128, 128)
    const shade = portraitContext.createRadialGradient(42, 34, 5, 76, 72, 83)
    shade.addColorStop(0, 'rgba(255,255,255,.12)')
    shade.addColorStop(.58, 'rgba(8,15,28,.02)')
    shade.addColorStop(1, 'rgba(1,5,14,.82)')
    portraitContext.fillStyle = shade
    portraitContext.fillRect(0, 0, 128, 128)
  }
  portraitContext.restore()
  portraitContext.beginPath()
  portraitContext.arc(cx, cy, radius, 0, Math.PI * 2)
  portraitContext.strokeStyle = 'rgba(172,220,255,.42)'
  portraitContext.lineWidth = 2
  portraitContext.stroke()
  environmentPortraits.set(name, portrait)
  context.drawImage(portrait, 0, 0)
}

/** Keep the extracted card synchronized with the Learn drawer's current environment. */
function renderEnvironmentWidget() {
  if (environmentFloatingWidget.hidden) return
  const context = environmentWidgetImage.getContext('2d')
  if (context) {
    context.clearRect(0, 0, environmentWidgetImage.width, environmentWidgetImage.height)
    context.drawImage(environmentImage, 0, 0, environmentWidgetImage.width, environmentWidgetImage.height)
  }
  const data = environmentData[currentEnvironmentName] || environmentData['Deep space']
  environmentWidgetName.textContent = t(currentEnvironmentName)
  environmentWidgetType.textContent = t(data.type)
  const facts = [
    [t('Temperature'), t(data.temperature)],
    [t('Atmosphere'), t(data.atmosphere)],
    [t('Surface pressure'), t(data.pressure)],
    [t('Gravity'), t(data.gravity)]
  ]
  environmentWidgetFacts.replaceChildren()
  for (const [label, value] of facts) {
    const item = document.createElement('div')
    item.className = 'environment-widget-fact'
    const term = document.createElement('dt')
    term.textContent = label
    const description = document.createElement('dd')
    description.textContent = value
    item.append(term, description)
    environmentWidgetFacts.append(item)
  }
}

/** @param {string} name */
function renderEnvironment(name) {
  const resolvedName = environmentData[name]
    ? name
    : (viewMode === 'galaxy' ? 'Deep space' : 'Interplanetary space')
  currentEnvironmentName = resolvedName
  const data = environmentData[resolvedName] || environmentData['Deep space']
  environmentPanel.hidden = false
  environmentName.textContent = t(resolvedName)
  environmentType.textContent = t(data.type)
  drawEnvironmentPortrait(resolvedName)
  const facts = [
    [t('Temperature'), t(data.temperature)],
    [t('Atmosphere'), t(data.atmosphere)],
    [t('Surface pressure'), t(data.pressure)],
    [t('Gravity'), t(data.gravity)]
  ]
  environmentFacts.replaceChildren()
  for (const [label, value] of facts) {
    const item = document.createElement('div')
    item.className = 'environment-fact'
    const term = document.createElement('dt')
    term.textContent = label
    const description = document.createElement('dd')
    description.textContent = value
    item.append(term, description)
    environmentFacts.append(item)
  }
  renderEnvironmentWidget()
}

// The app opens in the Galaxy, so the Learn drawer has useful context immediately.
renderEnvironment('')

function persistEnvironmentWidgetPreferences() {
  try { localStorage.setItem(environmentWidgetStorageKey, JSON.stringify(environmentWidgetPreferences)) }
  catch { /* The widget remains available for the current session. */ }
}
function clampEnvironmentWidgetPosition(force = false) {
  if (environmentFloatingWidget.hidden || (environmentFloatingWidget.dataset.positioned === 'true' && !force)) return
  const rect = environmentFloatingWidget.getBoundingClientRect()
  const maxLeft = Math.max(8, window.innerWidth - rect.width - 8)
  const maxTop = Math.max(8, window.innerHeight - rect.height - 8)
  let left = rect.left, top = rect.top
  if (environmentWidgetPreferences.x !== null && environmentWidgetPreferences.y !== null) {
    left = 8 + environmentWidgetPreferences.x * Math.max(0, window.innerWidth - rect.width - 16)
    top = 8 + environmentWidgetPreferences.y * Math.max(0, window.innerHeight - rect.height - 16)
  }
  environmentFloatingWidget.style.left = `${Math.max(8, Math.min(left, maxLeft))}px`
  environmentFloatingWidget.style.top = `${Math.max(8, Math.min(top, maxTop))}px`
  environmentFloatingWidget.style.right = 'auto'
  environmentFloatingWidget.style.bottom = 'auto'
  environmentFloatingWidget.dataset.positioned = 'true'
}
if (!environmentFloatingWidget.hidden) clampEnvironmentWidgetPosition(true)
function saveEnvironmentWidgetPosition() {
  const rect = environmentFloatingWidget.getBoundingClientRect()
  environmentWidgetPreferences.x = Math.max(0, Math.min(1, (rect.left - 8) / Math.max(1, window.innerWidth - rect.width - 16)))
  environmentWidgetPreferences.y = Math.max(0, Math.min(1, (rect.top - 8) / Math.max(1, window.innerHeight - rect.height - 16)))
  persistEnvironmentWidgetPreferences()
}
/** @type {{pointerId:number, offsetX:number, offsetY:number}|null} */
let environmentWidgetDrag = null
environmentFloatingWidget.addEventListener('pointerdown', (event) => {
  if (event.button !== 0 || event.target instanceof Element && event.target.closest('button')) return
  const rect = environmentFloatingWidget.getBoundingClientRect()
  environmentWidgetDrag = { pointerId:event.pointerId, offsetX:event.clientX - rect.left, offsetY:event.clientY - rect.top }
  environmentFloatingWidget.setPointerCapture(event.pointerId)
  event.preventDefault()
})
environmentFloatingWidget.addEventListener('pointermove', (event) => {
  if (!environmentWidgetDrag || environmentWidgetDrag.pointerId !== event.pointerId) return
  const left = Math.max(8, Math.min(event.clientX - environmentWidgetDrag.offsetX, window.innerWidth - environmentFloatingWidget.offsetWidth - 8))
  const top = Math.max(8, Math.min(event.clientY - environmentWidgetDrag.offsetY, window.innerHeight - environmentFloatingWidget.offsetHeight - 8))
  environmentFloatingWidget.style.left = `${left}px`
  environmentFloatingWidget.style.top = `${top}px`
  environmentFloatingWidget.style.right = 'auto'
  environmentFloatingWidget.style.bottom = 'auto'
})
/** @param {PointerEvent} event */
function finishEnvironmentWidgetDrag(event) {
  if (!environmentWidgetDrag || environmentWidgetDrag.pointerId !== event.pointerId) return
  environmentWidgetDrag = null
  saveEnvironmentWidgetPosition()
}
environmentFloatingWidget.addEventListener('pointerup', finishEnvironmentWidgetDrag)
environmentFloatingWidget.addEventListener('pointercancel', finishEnvironmentWidgetDrag)
extractEnvironmentWidgetButton.addEventListener('click', () => {
  if (environmentWidgetPreferences.created && !environmentFloatingWidget.hidden) return
  environmentWidgetPreferences.created = true
  environmentFloatingWidget.hidden = false
  environmentFloatingWidget.dataset.positioned = 'false'
  renderEnvironmentWidget()
  clampEnvironmentWidgetPosition(true)
  persistEnvironmentWidgetPreferences()
})
removeEnvironmentWidgetButton.addEventListener('click', () => {
  environmentWidgetPreferences.created = false
  persistEnvironmentWidgetPreferences()
  environmentFloatingWidget.hidden = true
})
window.addEventListener('resize', () => {
  clampEnvironmentWidgetPosition(true)
  if (!environmentFloatingWidget.hidden) saveEnvironmentWidgetPosition()
})

/** @type {{ name: string, details: string } | null} */
let currentObjectDetails = null

/**
 * @param {string} name
 * @param {string} details
 */
function showObjectInfo(name, details) {
  currentObjectDetails = { name, details }
  inspectName.textContent = name
  inspectText.innerHTML = t(details)
  inspect.style.display = 'block'
  renderEnvironment(name)
}

renderer.domElement.addEventListener('click',ev=>{
  pointer.x=ev.clientX/innerWidth*2-1;
  pointer.y=-(ev.clientY/innerHeight)*2+1;

  raycaster.setFromCamera(pointer,camera);

  // Solar System: inspect planets and the Sun.
  if(viewMode==='solar'){
    const hits=raycaster.intersectObjects(solarSystem.children,true);
    const hit=hits.find(h => {
      let candidate = /** @type {THREE.Object3D | null} */ (h.object)
      while (candidate && !candidate.userData.name) candidate = candidate.parent
      return Boolean(candidate && candidate.userData.name)
    });

    if(!hit)return;

    let object = /** @type {THREE.Object3D | null} */ (hit.object)
    while (object && !object.userData.name) object = object.parent
    if (!object) return
    const name=object.userData.name;

    const worldPosition = object.getWorldPosition(new THREE.Vector3())
    const distance = worldPosition.length();
    const details = object.userData.description ||
      t('Solar System object<br>Distance from Sun: {distance} AU').replace('{distance}', distance.toFixed(3))

    showObjectInfo(name, details);
    return;
  }

  // Galaxy: inspect the visible Gaia catalogue point cloud.
  raycaster.params.Points.threshold =
    Math.max(.035, camera.position.distanceTo(controls.target) * .003)

  const candidates = []
  if (starPoints && starPositions && starMeta) {
    candidates.push(starPoints)
  }
  if (candidates.length === 0) return

  const hits = raycaster.intersectObjects(candidates)
  if (!hits.length) return

  const hit = hits[0]
  const i = hit.index
  if (i === undefined) return

  if (hit.object === starPoints && starPositions && starMeta) {
    const sourceIndex = starRenderIndices?.[i] ?? i
    const meta = sourceIndex * 2

    const p = new THREE.Vector3(
      starPositions[sourceIndex * 3],
      starPositions[sourceIndex * 3 + 1],
      starPositions[sourceIndex * 3 + 2]
    )

    showObjectInfo(
      'Gaia DR3 star',
      `Catalogue point (source_id unavailable)<br>
       Galactocentric position:<br>
       ${p.x.toFixed(3)}, ${p.z.toFixed(3)}, ${p.y.toFixed(3)} kpc<br>
       BP−RP colour: ${starMeta[meta].toFixed(2)}<br>
       G magnitude: ${starMeta[meta + 1].toFixed(2)}`
    )
  }
})

addEventListener('resize', () => {
  camera.aspect = innerWidth / innerHeight
  camera.updateProjectionMatrix()
  renderer.setSize(innerWidth, innerHeight)

  for (const object of [...starGroup.children, ...proceduralStarGroup.children]) {
    if (!(object instanceof THREE.Points)) continue

    const material = object.material

    if (Array.isArray(material) || !(material instanceof THREE.ShaderMaterial)) {
      continue
    }

    if (material.uniforms.uViewportHeight) {
      material.uniforms.uViewportHeight.value = innerHeight
    }

    if (material.uniforms.uPixelRatio) {
      material.uniforms.uPixelRatio.value = Math.min(devicePixelRatio, 2)
    }
  }
})

let lastEarthSkyMinute = -1

function animate() {
  requestAnimationFrame(animate)

  if (earthSky.group.visible) earthSky.update(performance.now() / 1000)
  if (earthSky.celestialGroup.visible) {
    const minute = Math.floor(Date.now() / 60000)
    if (minute !== lastEarthSkyMinute) {
      earthSky.updateObserver({ ...observerCoordinates, date: new Date() })
      lastEarthSkyMinute = minute
    }
  }

  if (sunSurface) sunSurface.rotation.y += .00088
  comets.update(performance.now() / 1000)
  blackHole.update(performance.now() / 1000)
  const driftSnapshot = driftSession.getSnapshot()
  if (driftSnapshot.status === 'running' || driftSnapshot.status === 'paused' || driftSnapshot.status === 'completed') {
    driftTravel.update(driftSnapshot.elapsedSeconds)
  }
  controls.update()
  if (viewMode === 'mars') earthSky.celestialGroup.position.copy(camera.position)
  surfaceCompass.hidden = viewMode !== 'earth' && viewMode !== 'mars' && viewMode !== 'venus' && viewMode !== 'mercury' && viewMode !== 'moon'
  if (viewMode === 'earth' || viewMode === 'mars' || viewMode === 'venus' || viewMode === 'mercury' || viewMode === 'moon') {
    camera.updateMatrixWorld()
    const north = new THREE.Vector3(0, 0, -1)
    const cameraRight = new THREE.Vector3().setFromMatrixColumn(camera.matrixWorld, 0)
    const horizontalForward = controls.target.clone().sub(camera.position)
    horizontalForward.y = 0
    if (horizontalForward.lengthSq() > 1e-8) horizontalForward.normalize()
    const screenX = north.dot(cameraRight)
    const screenY = north.dot(horizontalForward)
    const angle = Math.atan2(screenX, screenY) * 180 / Math.PI
    compassNeedle.style.transform = `translate(-50%, -50%) rotate(${angle}deg)`
  }
  renderer.render(scene, camera)
}
animate();

const showerThoughts = [
  'If we counted the Sun’s age in galactic years, it would be about 20. Dinosaurs appeared roughly one galactic year ago.',
  'Sunlight takes about 8 minutes and 20 seconds to reach Earth. When you see the Sun, you see it as it was a little while ago.',
  'The Moon is slowly drifting away from Earth by about 3.8 centimetres every year.',
  'The Sun travels around the Milky Way at roughly 230 kilometres per second, carrying the whole Solar System with it.',
  'When you look at the Andromeda Galaxy, you see it as it was about 2.5 million years ago.',
  'A year on Pluto lasts 248 Earth years. It has not yet completed one full orbit since its discovery in 1930.',
  'A day on Venus is longer than its year: one rotation takes about 243 Earth days, while one orbit takes about 225.',
  'Earth is moving around the Sun at about 30 kilometres per second. You are travelling through space even while sitting still.',
  'A day on Mercury, measured from one sunrise to the next, lasts 176 Earth days. Its year is only 88 days long.',
  'Mercury has almost no atmosphere to retain heat. Its surface can swing from about 430°C in daylight to −180°C at night.',
  'Jupiter spins so quickly that a day there lasts just under 10 hours, despite the planet being more than 11 times wider than Earth.',
  'Jupiter’s Great Red Spot is a gigantic storm that has been observed for almost two centuries. It is wider than Earth.',
  'Ganymede, a moon of Jupiter, is larger than the planet Mercury. It even has its own magnetic field.',
  'Beneath Europa’s icy crust may lie a global ocean containing more water than all of Earth’s oceans combined.',
  'Saturn’s moon Enceladus sprays plumes of water ice into space. Some of that material feeds one of Saturn’s rings.',
  'Titan, Saturn’s largest moon, has rivers, lakes and seas — but they are filled with liquid methane and ethane rather than water.',
  'Saturn’s rings are made mostly of water ice, from tiny grains to chunks many metres across.',
  'Saturn’s average density is lower than water’s. That does not mean it could literally float in any real ocean, but it is a remarkable property for a giant planet.',
  'Uranus is tilted by about 98 degrees, so it essentially rolls around the Sun on its side.',
  'Because Uranus is so tilted and takes 84 Earth years to orbit the Sun, each season lasts about 21 years.',
  'Neptune has some of the fastest winds measured in the Solar System, reaching over 2,000 kilometres per hour.',
  'Neptune’s position was predicted mathematically from irregularities in Uranus’s orbit before a telescope confirmed the planet.',
  'Sunsets on Mars can appear blue near the Sun. Its fine dust scatters light differently from the dust in Earth’s atmosphere.',
  'Olympus Mons on Mars rises about 22 kilometres above the surrounding plains — nearly three times the height of Everest.',
  'Valles Marineris, a vast canyon system on Mars, stretches for roughly 4,000 kilometres. It would span much of the United States.',
  'Mars has two tiny moons, Phobos and Deimos. Phobos is slowly spiralling inward and may eventually break apart.',
  'Pluto and its large moon Charon orbit a point in space that lies outside Pluto itself. They behave a little like a double world.',
  'Pluto’s thin atmosphere can partly freeze and settle onto its surface as the dwarf planet moves farther from the Sun.',
  'Ceres is the largest object in the asteroid belt — and is massive enough for gravity to have pulled it into a nearly round shape.',
  'The entire asteroid belt contains less than five per cent of the Moon’s mass. Despite the dramatic images, it is mostly empty space.',
  'Halley’s Comet returns to the inner Solar System about once every 75 to 76 years. Its next expected visit is in 2061.',
  'A comet’s tails do not simply trail behind it. They point generally away from the Sun, pushed by sunlight and the solar wind.',
  'Moonlight takes about 1.3 seconds to reach Earth. Even the nearest world is not quite as close as it feels.',
  'The Moon keeps nearly the same face turned toward Earth because it rotates once in almost exactly the time it takes to orbit us.',
  'The Moon has moonquakes. Some are caused by Earth’s gravity tugging on the lunar interior.',
  'The Sun contains about 99.86 per cent of all the mass in the Solar System. Everything else — planets, moons, asteroids and comets — shares the tiny remainder.',
  'Jupiter is about two and a half times as massive as all the other planets combined.',
  'Earth’s seasons are caused mainly by the tilt of its axis, not by changes in its distance from the Sun.',
  'The Sun blows a constant stream of charged particles into space. This solar wind inflates a vast bubble around the Solar System called the heliosphere.',
  'Voyager 1 and Voyager 2 have both crossed the heliopause, the boundary where the solar wind gives way to the interstellar environment.'
];

const thoughtText = /** @type {HTMLElement} */ (
  getRequiredElement('#thoughtText')
);
/** @type {number | undefined} */
let thoughtChangeTimeout;
/** @type {number | undefined} */
let thoughtRotationTimer;

/** Shuffle thought indices in place using Fisher–Yates. */
function shuffledThoughtIndices() {
  const indices = showerThoughts.map((_, index) => index);
  for (let i = indices.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [indices[i], indices[j]] = [indices[j], indices[i]];
  }
  return indices;
}

let thoughtQueue = shuffledThoughtIndices();
let thoughtQueuePosition = 0;
let thoughtHistory = [thoughtQueue[thoughtQueuePosition]];
let thoughtHistoryPosition = 0;

/** @param {number} index */
function showThought(index) {
  thoughtText.classList.add('is-changing');

  window.clearTimeout(thoughtChangeTimeout);
  thoughtChangeTimeout = window.setTimeout(() => {
    thoughtText.textContent = t(showerThoughts[index]);
    floatingWonderText.textContent = t(showerThoughts[index]);
    thoughtText.classList.remove('is-changing');
  }, 250);
}

/** Advance to a random thought, without repeats until the shuffled deck is exhausted. */
function showNextThought() {
  if (thoughtHistoryPosition < thoughtHistory.length - 1) {
    thoughtHistoryPosition++;
    showThought(thoughtHistory[thoughtHistoryPosition]);
    return;
  }

  thoughtQueuePosition++;
  if (thoughtQueuePosition >= thoughtQueue.length) {
    const previousThought = thoughtQueue[thoughtQueue.length - 1];
    thoughtQueue = shuffledThoughtIndices();
    if (thoughtQueue.length > 1 && thoughtQueue[0] === previousThought) {
      [thoughtQueue[0], thoughtQueue[1]] = [thoughtQueue[1], thoughtQueue[0]];
    }
    thoughtQueuePosition = 0;
  }

  const nextThought = thoughtQueue[thoughtQueuePosition];
  thoughtHistory = thoughtHistory.slice(0, thoughtHistoryPosition + 1);
  thoughtHistory.push(nextThought);
  thoughtHistoryPosition++;
  showThought(nextThought);
}

/** Return to the previously displayed thought, if one exists. */
function showPreviousThought() {
  if (thoughtHistoryPosition === 0) return;
  thoughtHistoryPosition--;
  showThought(thoughtHistory[thoughtHistoryPosition]);
}

/**
 * Restart the automatic rotation delay after every manual or automatic change.
 */
function scheduleThoughtRotation() {
  window.clearTimeout(thoughtRotationTimer);
  thoughtRotationTimer = window.setTimeout(() => {
    showNextThought();
    scheduleThoughtRotation();
  }, 60_000);
}

const floatingWonderText = getRequiredElement('#floatingWonderText');
const wonderFloatingWidget = /** @type {HTMLElement} */ (getRequiredElement('#wonderFloatingWidget'));
const extractWonderWidgetButton = /** @type {HTMLButtonElement} */ (getRequiredElement('#extractWonderWidget'));
const removeWonderWidgetButton = /** @type {HTMLButtonElement} */ (getRequiredElement('#removeWonderWidget'));
const floatingPreviousThoughtButton = /** @type {HTMLButtonElement} */ (getRequiredElement('#floatingPreviousThought'));
const floatingNextThoughtButton = /** @type {HTMLButtonElement} */ (getRequiredElement('#floatingNextThought'));
const wonderWidgetStorageKey = 'stardrift.widget.wonder';
/** @type {{created: boolean, x: number | null, y: number | null}} */
const wonderWidgetPreferences = { created: false, x: null, y: null };
try {
  const saved = JSON.parse(localStorage.getItem(wonderWidgetStorageKey) || 'null');
  if (saved && typeof saved === 'object') {
    wonderWidgetPreferences.created = saved.created === true;
    if (Number.isFinite(saved.x) && Number.isFinite(saved.y)) {
      wonderWidgetPreferences.x = Math.max(0, Math.min(1, saved.x));
      wonderWidgetPreferences.y = Math.max(0, Math.min(1, saved.y));
    }
  }
} catch { /* Local storage may be unavailable. */ }
wonderFloatingWidget.hidden = !wonderWidgetPreferences.created;

function persistWonderWidgetPreferences() {
  try { localStorage.setItem(wonderWidgetStorageKey, JSON.stringify(wonderWidgetPreferences)); }
  catch { /* The widget remains available for the current session. */ }
}
function clampWonderWidgetPosition(force = false) {
  if (wonderFloatingWidget.hidden || (wonderFloatingWidget.dataset.positioned === 'true' && !force)) return;
  const rect = wonderFloatingWidget.getBoundingClientRect();
  const maxLeft = Math.max(8, window.innerWidth - rect.width - 8);
  const maxTop = Math.max(8, window.innerHeight - rect.height - 8);
  let left = rect.left, top = rect.top;
  if (wonderWidgetPreferences.x !== null && wonderWidgetPreferences.y !== null) {
    left = 8 + wonderWidgetPreferences.x * Math.max(0, window.innerWidth - rect.width - 16);
    top = 8 + wonderWidgetPreferences.y * Math.max(0, window.innerHeight - rect.height - 16);
  }
  wonderFloatingWidget.style.left = `${Math.max(8, Math.min(left, maxLeft))}px`;
  wonderFloatingWidget.style.top = `${Math.max(8, Math.min(top, maxTop))}px`;
  wonderFloatingWidget.style.right = 'auto';
  wonderFloatingWidget.style.bottom = 'auto';
  wonderFloatingWidget.dataset.positioned = 'true';
}
if (!wonderFloatingWidget.hidden) clampWonderWidgetPosition(true);
function saveWonderWidgetPosition() {
  const rect = wonderFloatingWidget.getBoundingClientRect();
  wonderWidgetPreferences.x = Math.max(0, Math.min(1, (rect.left - 8) / Math.max(1, window.innerWidth - rect.width - 16)));
  wonderWidgetPreferences.y = Math.max(0, Math.min(1, (rect.top - 8) / Math.max(1, window.innerHeight - rect.height - 16)));
  persistWonderWidgetPreferences();
}
/** @type {{pointerId: number, offsetX: number, offsetY: number} | null} */
let wonderWidgetDrag = null;
wonderFloatingWidget.addEventListener('pointerdown', (event) => {
  if (event.button !== 0 || event.target instanceof Element && event.target.closest('button')) return;
  const rect = wonderFloatingWidget.getBoundingClientRect();
  wonderWidgetDrag = { pointerId: event.pointerId, offsetX: event.clientX - rect.left, offsetY: event.clientY - rect.top };
  wonderFloatingWidget.setPointerCapture(event.pointerId);
  event.preventDefault();
});
wonderFloatingWidget.addEventListener('pointermove', (event) => {
  if (!wonderWidgetDrag || wonderWidgetDrag.pointerId !== event.pointerId) return;
  const left = Math.max(8, Math.min(event.clientX - wonderWidgetDrag.offsetX, window.innerWidth - wonderFloatingWidget.offsetWidth - 8));
  const top = Math.max(8, Math.min(event.clientY - wonderWidgetDrag.offsetY, window.innerHeight - wonderFloatingWidget.offsetHeight - 8));
  wonderFloatingWidget.style.left = `${left}px`;
  wonderFloatingWidget.style.top = `${top}px`;
  wonderFloatingWidget.style.right = 'auto';
  wonderFloatingWidget.style.bottom = 'auto';
});
/** @param {PointerEvent} event */
function finishWonderWidgetDrag(event) {
  if (!wonderWidgetDrag || wonderWidgetDrag.pointerId !== event.pointerId) return;
  wonderWidgetDrag = null;
  saveWonderWidgetPosition();
}
wonderFloatingWidget.addEventListener('pointerup', finishWonderWidgetDrag);
wonderFloatingWidget.addEventListener('pointercancel', finishWonderWidgetDrag);
extractWonderWidgetButton.addEventListener('click', () => {
  extractWonderWidgetButton.classList.remove('storybook-highlight')
  if (wonderWidgetPreferences.created && !wonderFloatingWidget.hidden) return
  wonderWidgetPreferences.created = true;
  wonderFloatingWidget.hidden = false;
  wonderFloatingWidget.dataset.positioned = 'false';
  clampWonderWidgetPosition(true);
  persistWonderWidgetPreferences();
});
removeWonderWidgetButton.addEventListener('click', () => {
  wonderWidgetPreferences.created = false;
  persistWonderWidgetPreferences();
  wonderFloatingWidget.hidden = true;
});
floatingPreviousThoughtButton.addEventListener('click', () => {
  showPreviousThought();
  scheduleThoughtRotation();
});
floatingNextThoughtButton.addEventListener('click', () => {
  showNextThought();
  scheduleThoughtRotation();
});
window.addEventListener('resize', () => {
  clampWonderWidgetPosition(true);
  if (!wonderFloatingWidget.hidden) saveWonderWidgetPosition();
});

const previousThoughtButton = /** @type {HTMLButtonElement} */ (
  getRequiredElement('#previousThought')
);
const nextThoughtButton = /** @type {HTMLButtonElement} */ (
  getRequiredElement('#nextThought')
);

previousThoughtButton.addEventListener('click', () => {
  previousThoughtButton.classList.remove('storybook-highlight', 'storybook-thought-hint')
  nextThoughtButton.classList.remove('storybook-highlight', 'storybook-thought-hint')
  showPreviousThought();
  scheduleThoughtRotation();
});

nextThoughtButton.addEventListener('click', () => {
  previousThoughtButton.classList.remove('storybook-highlight', 'storybook-thought-hint')
  nextThoughtButton.classList.remove('storybook-highlight', 'storybook-thought-hint')
  showNextThought();
  scheduleThoughtRotation();
});

showThought(thoughtHistory[0]);
scheduleThoughtRotation();

/* Interactive storybook: narrative pages drive the real Stardrift scenes. */
const storybookOverlay = /** @type {HTMLElement} */ (
  getRequiredElement('#storybookOverlay')
)
function clearStorybookHighlight() {
  document.querySelectorAll('.storybook-highlight, .storybook-thought-hint').forEach((element) => {
    element.classList.remove('storybook-highlight', 'storybook-thought-hint')
  })
}

/** @param {'earth'|'moon'|'mars'|'solar'|'galaxy'} destination */
function moveToStoryDestination(destination) {
  if (viewTransitioning) {
    window.setTimeout(() => moveToStoryDestination(destination), 120)
    return
  }

  /** @param {() => void} [callback] */
  const returnToSolar = (callback = () => {}) => {
    if (viewMode === 'moon') returnToSolarFromMoon(callback)
    else if (viewMode === 'mars') returnToSolarFromMars(callback)
    else if (viewMode === 'venus') returnToSolarFromVenus(callback)
    else if (viewMode === 'mercury') returnToSolarFromMercury(callback)
    else callback()
  }

  if (destination === 'earth') {
    if (viewMode === 'earth') return
    if (['moon', 'mars', 'venus', 'mercury'].includes(viewMode)) {
      returnToSolar(() => enterEarthSkyView())
    } else {
      enterEarthSkyView()
    }
    return
  }

  if (destination === 'moon') {
    if (viewMode !== 'moon') enterMoonSurfaceView()
    return
  }

  if (destination === 'mars') {
    if (viewMode === 'mars') return
    if (['moon', 'venus', 'mercury'].includes(viewMode)) {
      returnToSolar(() => enterMarsSurfaceView())
    } else {
      enterMarsSurfaceView()
    }
    return
  }

  if (destination === 'solar') {
    if (viewMode === 'solar') return
    if (['moon', 'mars', 'venus', 'mercury'].includes(viewMode)) {
      returnToSolar()
    } else if (viewMode === 'earth') {
      controls.minDistance = .12
      controls.maxDistance = 220
      controls.enablePan = true
      animateCamera(solarSystemViewPosition, new THREE.Vector3(), activateSolarSystemView, 55)
    } else {
      enterSolarSystem()
    }
    return
  }

  if (destination === 'galaxy') {
    if (viewMode === 'galaxy') return
    if (['moon', 'mars', 'venus', 'mercury'].includes(viewMode)) {
      returnToSolar(() => exitSolarSystem())
    } else if (viewMode === 'earth') {
      controls.minDistance = .12
      controls.maxDistance = 220
      controls.enablePan = true
      animateCamera(solarSystemViewPosition, new THREE.Vector3(), () => {
        activateSolarSystemView()
        exitSolarSystem()
      }, 55)
    } else {
      exitSolarSystem()
    }
  }
}

let activeStoryTutorialId = ''
/**
 * @typedef {{
 *   begin: (language?: 'en'|'fr'|'de'|'nl'|'pt'|'es'|'it') => void,
 *   close: () => void,
 *   completeExternalAction: (actionId: string) => void
 * }} StorybookController
 */
/** @type {StorybookController | null} */
let storybook = null
/** @type {Promise<StorybookController> | null} */
let storybookLoadPromise = null

async function ensureStorybook() {
  if (storybook) return storybook
  if (storybookLoadPromise) return storybookLoadPromise

  storybookLoadPromise = (async () => {
    const { createStorybook, storyPages } = await import('./storybook.js')
    storybook = createStorybook({
  root: storybookOverlay,
  pages: storyPages,
  onPageChange: (page, index) => {
    clearStorybookHighlight()
    if (index === 0) {
      window.clearTimeout(thoughtRotationTimer)
    }

    // Keep the fireflies hidden while the camera travels to the page's world.
    const storyPage = storybookOverlay.querySelector('.storybook-page')
    storyPage?.classList.remove('storybook-arrived')

    if (page.id === 'moon-invitation' && viewMode === 'earth') {
      const observerNow = { ...observerCoordinates, date: new Date() }
      earthSky.updateObserver(observerNow)
      const moonDirection = earthSky.getMoonDirection(observerNow, true)
      // Aim along the Moon's local-sky direction while respecting the
      // close-distance limits of the observer-centred Earth view.
      const moonTarget = new THREE.Vector3(
        moonDirection.x, moonDirection.y, moonDirection.z
      )
      // Disable OrbitControls damping throughout the scripted reframe so no
      // residual pointer movement can pull the Moon away from the centre.
      const restoreDamping = controls.enableDamping
      controls.enableDamping = false
      controls.update()
      animateCamera(camera.position.clone(), moonTarget, () => {
        controls.target.copy(moonTarget)
        camera.lookAt(moonTarget)
        controls.update()
        requestAnimationFrame(() => {
          controls.target.copy(moonTarget)
          camera.lookAt(moonTarget)
          controls.enableDamping = restoreDamping
          storyPage?.classList.add('storybook-arrived')
        })
      }, 48)
      return
    }

    moveToStoryDestination(page.scene)
    let stableArrivalChecks = 0
    const arrivalStartedAt = performance.now()
    return new Promise((resolve) => {
      const waitForArrival = () => {
        if (viewMode === page.scene && !viewTransitioning) {
          stableArrivalChecks++
        } else {
          stableArrivalChecks = 0
        }

        // Entry-timed actions reveal the characters only after their camera
        // focus completes; other pages reveal them after the scene settles.
        if (stableArrivalChecks >= 8) {
          if (page.actionTiming !== 'on-entry') {
            storyPage?.classList.add('storybook-arrived')
          }
          resolve()
          return
        }

        // Keep the story usable if a scene transition reports an unexpected state.
        if (performance.now() - arrivalStartedAt > 15000 && viewMode === page.scene) {
          if (page.actionTiming !== 'on-entry') {
            storyPage?.classList.add('storybook-arrived')
          }
          resolve()
          return
        }
        window.setTimeout(waitForArrival, 100)
      }
      waitForArrival()
    })
  },
  onTutorial: (tutorialId) => {
    clearStorybookHighlight()
    activeStoryTutorialId = tutorialId

    /** @type {Record<string, string>} */
    const destinationByTutorial = {
      constellations: 'settings',
      'choose-moon': 'explore',
      'object-focus': 'explore',
      'search-object': 'explore',
      'galaxy-legend': 'explore',
      'galaxy-shortcut': 'explore',
      'where-are-we': 'discover',
      'shower-thoughts': 'discover',
      'learn-intro': 'discover',
      'drift-mode': 'drift',
      'hide-tutorial-button': 'settings',
    }
    const destination = destinationByTutorial[tutorialId]
    if (destination) {
      const button = document.querySelector(
        `.navigation-destination[data-destination="${destination}"]`
      )
      button?.classList.add('storybook-highlight')
      if (tutorialId === 'learn-intro') {
        previousThoughtButton.classList.add('storybook-thought-hint')
        nextThoughtButton.classList.add('storybook-thought-hint')
        extractWonderWidgetButton.classList.add('storybook-highlight')
      }
      return
    }

    if (tutorialId === 'surface-compass') {
      surfaceCompass.classList.add('storybook-highlight')
    }
  },
  onComplete: () => {
    setTutorialButtonHidden(true)
  },
  onAction: (actionId) => {
    if (actionId === 'show-constellations') {
      // The reader has already been guided through the settings and checkbox.
      clearStorybookHighlight()
      if (!constellationOverlayInput.checked) {
        constellationOverlayInput.checked = true
        earthSky.setConstellationsVisible(true)
      }
      return
    }
    if (actionId === 'travel-to-moon') {
      return new Promise((resolve) => {
        enterMoonSurfaceView()
        const waitForMoon = () => {
          if (viewMode === 'moon' && !viewTransitioning) resolve()
          else window.setTimeout(waitForMoon, 100)
        }
        waitForMoon()
        window.setTimeout(resolve, 9000)
      })
    }
    if (actionId.startsWith('focus:')) {
      const targetName = actionId.slice('focus:'.length)
      return new Promise((resolve) => {
        const finish = () => resolve()
        if (viewMode === 'solar') {
          focusSolarTarget(targetName, finish)
        } else {
          focusSelectedObject(targetName, finish)
        }
        // Unknown targets should never leave the story waiting indefinitely.
        window.setTimeout(finish, 1800)
      })
    }
  },
  onClose: () => {
    clearStorybookHighlight()
    document.querySelectorAll('.storybook-highlight').forEach((element) => element.classList.remove('storybook-highlight'))
    scheduleThoughtRotation()
    window.setTimeout(updateSurfaceBodyLabels, 0)
    try {
      localStorage.setItem('stardrift.storybook.intro-seen', 'true')
    } catch {
      // The storybook remains available from its sidebar button if storage is unavailable.
    }
  }
    })
    return storybook
  })()

  try {
    return await storybookLoadPromise
  } catch (error) {
    storybookLoadPromise = null
    throw error
  }
}

document.addEventListener('stardrift:open-tutorial', async (event) => {
  if (document.body.classList.contains('storybook-is-open')) {
    storybook?.close()
    return
  }
  const language = /** @type {CustomEvent<{ language?: 'en'|'fr'|'de'|'nl'|'pt'|'es'|'it' }> } */ (event).detail?.language || i18n.getLanguage()

  // Keep the entire experience in the language selected for the tutorial.
  i18n.setLanguage(language)
  languageSelect.value = language
  updateSurfaceBodyLabels()
  showThought(thoughtHistory[thoughtHistoryPosition])
  if (currentObjectDetails) showObjectInfo(currentObjectDetails.name, currentObjectDetails.details)
  renderDriftSession(driftSession.getSnapshot())

  const tutorial = await ensureStorybook()
  tutorial.begin(language)
})
document.addEventListener('stardrift:close-tutorial', () => {
  activeStoryTutorialId = ''
  storybook?.close()
})
document.addEventListener('stardrift:destination-opened', (event) => {
  if (!document.body.classList.contains('storybook-is-open')) return
  clearStorybookHighlight()

  const destination = /** @type {CustomEvent<{ destination: string }> } */ (event).detail?.destination
  if (activeStoryTutorialId === 'learn-intro' && destination === 'discover') {
    previousThoughtButton.classList.add('storybook-thought-hint')
    nextThoughtButton.classList.add('storybook-thought-hint')
    extractWonderWidgetButton.classList.add('storybook-highlight')
    return
  }

  if (activeStoryTutorialId === 'constellations' && destination === 'settings') {
    const toggle = /** @type {HTMLElement | null} */ (constellationOverlayInput.closest('label'))
    toggle?.classList.add('storybook-highlight')
    toggle?.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
    return
  }

  if (activeStoryTutorialId === 'hide-tutorial-button' && destination === 'settings') {
    const toggle = /** @type {HTMLElement | null} */ (hideTutorialButtonInput.closest('label'))
    toggle?.classList.add('storybook-highlight')
    toggle?.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
    return
  }

  if (activeStoryTutorialId === 'choose-moon' && destination === 'explore') {
    planetSurfaceSelect.classList.add('storybook-highlight')
    planetSurfaceSelect.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
    planetSurfaceSelect.focus()
    return
  }

  if (activeStoryTutorialId === 'galaxy-legend' && destination === 'explore') {
    const legend = document.querySelector('#legend')
    legend?.classList.add('storybook-highlight')
    legend?.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
    return
  }

  if (activeStoryTutorialId === 'galaxy-shortcut' && destination === 'explore') {
    const controlsSection = document.querySelector('#controls')
    controlsSection?.classList.remove('is-collapsed')
    controlsSection?.querySelector('.section-toggle')?.setAttribute('aria-expanded', 'true')
    galaxyViewButton.classList.add('storybook-highlight')
    galaxyViewButton.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
    return
  }

  if (activeStoryTutorialId === 'search-object' && destination === 'explore') {
    const searchSection = searchInput.closest('.collapsible-section')
    searchSection?.classList.remove('is-collapsed')
    searchSection?.querySelector('.section-toggle')?.setAttribute('aria-expanded', 'true')
    searchInput.classList.add('storybook-highlight')
    searchInput.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
    searchInput.focus()
  }
})

// Stardrift now opens directly into the interactive universe. The guided
// introduction remains available at any time from the Luma button.
