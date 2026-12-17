import * as THREE from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';

const scene=new THREE.Scene(); scene.background=new THREE.Color(0x050812);
const camera=new THREE.PerspectiveCamera(48,innerWidth/innerHeight,.01,250);
camera.position.set(0,27,0.01);
const renderer=new THREE.WebGLRenderer({antialias:true,powerPreference:'high-performance'});
renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.setSize(innerWidth,innerHeight);
renderer.outputColorSpace=THREE.SRGBColorSpace;document.querySelector('#scene').appendChild(renderer.domElement);
const controls=new OrbitControls(camera,renderer.domElement);controls.enableDamping=true;controls.dampingFactor=.065;controls.enablePan=true;controls.screenSpacePanning=true;controls.minDistance=.12;controls.maxDistance=100;controls.target.set(0,0,0);
const galaxy=new THREE.Group();scene.add(galaxy);
const starGroup=new THREE.Group();galaxy.add(starGroup);
const armGroup=new THREE.Group();galaxy.add(armGroup);
const markerGroup=new THREE.Group();galaxy.add(markerGroup);
// Separate local coordinate system: 1 scene unit = 1 AU.
const solarSystem=new THREE.Group();
solarSystem.visible=false;
scene.add(solarSystem);
let viewMode='galaxy';
const raycaster=new THREE.Raycaster();raycaster.params.Points.threshold=.11;
const pointer=new THREE.Vector2();let starPoints=null,starPositions=null,starMeta=null;
let starsVisible=true,armsVisible=true;

function makePointCloud(positions,colors,sizes=1.0){
 const geo=new THREE.BufferGeometry();
 geo.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));
 if(colors)geo.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));
 const mat=new THREE.ShaderMaterial({
  uniforms:{uPixelRatio:{value:Math.min(devicePixelRatio,2)},uViewportHeight:{value:innerHeight},uPointSize:{value:sizes*2.0}},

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
 void main(){
   vec2 q=gl_PointCoord-vec2(0.5);
   float r=length(q)*2.0;
   if(r>1.0)discard;

   // Bright stellar core with a soft outer falloff.
   float core=1.0-smoothstep(0.0,0.42,r);
   float halo=1.0-smoothstep(0.15,1.0,r);
   float alpha=core*0.95+halo*0.18;

   vec3 color=vColor*(0.75+core*0.65);
   gl_FragColor=vec4(color,alpha);
 }`,

  transparent:true,depthWrite:false,vertexColors:false,blending:THREE.AdditiveBlending
 });
 const points=new THREE.Points(geo,mat);points.frustumCulled=false;return points;
}
function line(points,color,opacity=.55){
 const g=new THREE.BufferGeometry().setFromPoints(points);
 const m=new THREE.LineBasicMaterial({color,transparent:true,opacity});
 return new THREE.Line(g,m);
}
// Galaxy disk and subtle rings, all in galactocentric kpc.
function addDisk(){
 const ringMat=new THREE.LineBasicMaterial({color:0x29415f,transparent:true,opacity:.22});
 for(const r of [2,4,6,8,10,12,14,16]){
  const pts=[];for(let i=0;i<=256;i++){const a=i/256*Math.PI*2;pts.push(new THREE.Vector3(r*Math.cos(a),0,r*Math.sin(a)));}
  armGroup.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts),ringMat));
 }
 const arms=[
   {name:'Perseus',start:.25},
   {name:'Scutum–Centaurus',start:2.05},
   {name:'Sagittarius–Carina',start:3.8},
   {name:'Norma–Outer',start:5.45}
  ];
 const armColor=0x78b8d8;
 const pitch= Math.tan(12.5*Math.PI/180),r0=2.5;
 for(const arm of arms){
  const pts=[];
  for(let i=0;i<=260;i++){
   const r=2.2+i/260*14.5;
   const a=arm.start+Math.log(r/r0)/pitch;
   pts.push(new THREE.Vector3(r*Math.cos(a),0.015,r*Math.sin(a)));
  }
  armGroup.add(line(pts,armColor,.42));
  // Faint ribbon-like neighboring curves
  for(const offset of [-.035,.035]){
   const q=pts.map((p)=>new THREE.Vector3(p.x*Math.cos(offset)-p.z*Math.sin(offset),p.y,p.x*Math.sin(offset)+p.z*Math.cos(offset)));
   armGroup.add(line(q,armColor,.10));
  }
 }
}
function addMarker(x,y,z,color,size,label){
 const mesh=new THREE.Mesh(new THREE.SphereGeometry(size,16,12),new THREE.MeshBasicMaterial({color}));
 mesh.position.set(x,y,z);markerGroup.add(mesh);
 const sprite=new THREE.Sprite(new THREE.SpriteMaterial({map:textTexture(label),transparent:true,depthWrite:false}));
 sprite.position.set(x,y+size*2.8,z);sprite.scale.set(Math.max(1.1,label.length*.12),.28,1);markerGroup.add(sprite);
}
function textTexture(text){
 const c=document.createElement('canvas');c.width=512;c.height=96;const x=c.getContext('2d');
 x.font='bold 42px system-ui';x.fillStyle='#d9f4ff';x.shadowColor='#58cfff';x.shadowBlur=12;x.fillText(text,8,60);
 const t=new THREE.CanvasTexture(c);return t;
}
function addSolarSystem(){
  const orbitMaterial=new THREE.LineBasicMaterial({
    color:0x31516d,
    transparent:true,
    opacity:.55
  });

  const sunMaterial=new THREE.MeshBasicMaterial({
    color:0xffd27a
  });

  // The Sun is deliberately enlarged so it remains visible.
  const sun=new THREE.Mesh(
    new THREE.SphereGeometry(.55,32,24),
    sunMaterial
  );
  sun.userData.name='Sun';
  solarSystem.add(sun);

  const glow=new THREE.PointLight(0xffd18a,3,100);
  solarSystem.add(glow);
  solarSystem.add(
    new THREE.AmbientLight(0xffffff,.45)
  );

  const planets=[
    {name:'Mercury',a:.387,size:.075,color:0xb5a99b,angle:.4},
    {name:'Venus',a:.723,size:.12,color:0xe6c18a,angle:2.1},
    {name:'Earth',a:1.000,size:.13,color:0x4b9de8,angle:4.0},
    {name:'Mars',a:1.524,size:.10,color:0xd66b4e,angle:5.2},
    {name:'Jupiter',a:5.203,size:.28,color:0xd9ad83,angle:1.2},
    {name:'Saturn',a:9.537,size:.24,color:0xe3d09b,angle:3.2},
    {name:'Uranus',a:19.19,size:.19,color:0x8bd6df,angle:4.6},
    {name:'Neptune',a:30.07,size:.19,color:0x527de0,angle:5.8}
  ];

  for(const p of planets){
    // Circular orbit guides; distances are in AU.
    const orbit=new THREE.Mesh(
      new THREE.RingGeometry(p.a-.008,p.a+.008,160),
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
        color:p.color,
        roughness:.85,
        metalness:.02
      })
    );

    planet.position.set(
      Math.cos(p.angle)*p.a,
      0,
      Math.sin(p.angle)*p.a
    );
    planet.userData.name=p.name;
    solarSystem.add(planet);

    const label=new THREE.Sprite(
      new THREE.SpriteMaterial({
        map:textTexture(p.name),
        transparent:true,
        depthWrite:false
      })
    );
    label.position.copy(planet.position);
    label.position.y=p.size*2.5;
    label.scale.set(1.5,.28,1);
    solarSystem.add(label);

    // Saturn's rings.
    if(p.name==='Saturn'){
      const rings=new THREE.Mesh(
        new THREE.RingGeometry(.34,.52,64),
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

  const sunLabel=new THREE.Sprite(
    new THREE.SpriteMaterial({
      map:textTexture('SUN'),
      transparent:true,
      depthWrite:false
    })
  );
  sunLabel.position.set(0,1.1,0);
  sunLabel.scale.set(1.2,.3,1);
  solarSystem.add(sunLabel);
}

addSolarSystem();
addDisk();
addMarker(0,0,0,0x7de4ff,.19,'Sagittarius A*');
addMarker(-8.122,.0208,0,0xffdf91,.13,'Sun');
const sunRing=new THREE.Mesh(new THREE.RingGeometry(.19,.23,48),new THREE.MeshBasicMaterial({color:0xffdf91,side:THREE.DoubleSide,transparent:true,opacity:.8}));
sunRing.rotation.x=-Math.PI/2;sunRing.position.set(-8.122,.025,0);markerGroup.add(sunRing);

function loadMaserAnchors(){
 // Public Reid+2019 maser catalog distributed with the reference implementation.
 fetch('https://raw.githubusercontent.com/hertjo/milky-way-sim/main/public/milkyway/masers.json')
 .then(r=>r.json()).then(rows=>{
  if(!Array.isArray(rows))return;
  const pos=[],col=[];
  for(const d of rows){
   const x=Number(d.x??d.x_kpc),y=Number(d.y??d.y_kpc??0),z=Number(d.z??d.z_kpc);
   if(!Number.isFinite(x)||!Number.isFinite(z))continue;
   pos.push(x,y,z);col.push(.95,.62,.36);
  }
  if(pos.length){const p=makePointCloud(pos,col,.095);p.name='maser-anchors';armGroup.add(p);}
 }).catch(()=>{});
}
loadMaserAnchors();

function bpRpToColor(bpRp){
  const stops=[
    [-0.5,0x9bbcff], // Blue
    [ 0.0,0xdce8ff], // Blue-white
    [ 0.5,0xffedcf], // White-yellow
    [ 1.0,0xffbd78], // Orange
    [ 1.8,0xff795f], // Red-orange
    [ 2.5,0xe85b58]  // Red
  ];

  const value=THREE.MathUtils.clamp(bpRp,-0.5,2.5);

  for(let i=0;i<stops.length-1;i++){
    const [v1,c1]=stops[i];
    const [v2,c2]=stops[i+1];

    if(value<=v2){
      const t=(value-v1)/(v2-v1);
      const color=new THREE.Color(c1).lerp(new THREE.Color(c2),t);
      return [color.r,color.g,color.b];
    }
  }

  const color=new THREE.Color(stops.at(-1)[1]);
  return [color.r,color.g,color.b];
}

const status = document.querySelector('#status');
async function loadGaia(){
 status.textContent='DOWNLOADING PRECOMPILED GAIA DR3 CATALOGUE…';
 const url='https://media.githubusercontent.com/media/hertjo/milky-way-sim/main/public/milkyway/stars.bin';
 try{
  const response=await fetch(url);
  if(!response.ok)throw new Error('HTTP '+response.status);
  const buf=await response.arrayBuffer();
  if(buf.byteLength<32 || buf.byteLength%32!==0)throw new Error('Unexpected Gaia binary format (expected 32 bytes per star).');
  const data=new Float32Array(buf),n=data.length/8;
  const positions=new Float32Array(n*3),colors=new Float32Array(n*3);
  starMeta=new Float32Array(n*2);

  for(let i=0;i<n;i++){
   const s=i*8,o=i*3;
  
   positions[o]=data[s];
   positions[o+1]=data[s+2];
   positions[o+2]=data[s+1];
  
   const bpRp=data[s+3];
   const color=bpRpToColor(bpRp);
  
   colors[o]=color[0];
   colors[o+1]=color[1];
   colors[o+2]=color[2];
  
   starMeta[i*2]=bpRp;
   starMeta[i*2+1]=data[s+4];
  }

  starPositions=positions;starPoints=makePointCloud(positions,colors,.055);starPoints.name='Gaia DR3';
  starGroup.add(starPoints);
  status.textContent=n.toLocaleString('en-US')+' Gaia DR3 stars loaded · public precompiled catalogue';
 }catch(err){
  console.error(err);
  status.textContent='Remote Gaia catalogue unavailable. Check your connection or see README for local setup.';
 }
}
loadGaia();

function animateCamera(position,target,onComplete){
  const startPosition=camera.position.clone();
  const startTarget=controls.target.clone();
  let t=0;

  function step(){
    t=Math.min(1,t+.025);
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

function enterSolarSystem(){
  if(viewMode==='solar')return;

  viewMode='solar';
  galaxy.visible=false;
  solarSystem.visible=true;

  camera.near=.001;
  camera.far=150;
  camera.updateProjectionMatrix();

  controls.minDistance=.2;
  controls.maxDistance=80;

  document.querySelector('#scale').innerHTML=
    'SOLAR SYSTEM SCALE<br>1 UNIT = 1 AU';

  const position=new THREE.Vector3(0,12,40);
  const target=new THREE.Vector3(0,0,0);

  animateCamera(position,target);
  status.textContent='SOLAR SYSTEM · PLANET SIZES EXAGGERATED';
}

function exitSolarSystem(kind='top'){
  if(viewMode==='galaxy'){
    setGalaxyCamera(kind);
    return;
  }

  viewMode='galaxy';
  solarSystem.visible=false;
  galaxy.visible=true;

  camera.near=.01;
  camera.far=250;
  camera.updateProjectionMatrix();

  controls.minDistance=.12;
  controls.maxDistance=100;

  document.querySelector('#scale').innerHTML=
    'GALACTOCENTRIC SCALE<br>1 UNIT = 1 kpc';

  setGalaxyCamera(kind);
}

function setGalaxyCamera(kind){
  const dest={
    top:[0,27,.01],
    edge:[0,.35,27]
  }[kind] || [0,27,.01];

  animateCamera(
    new THREE.Vector3(...dest),
    new THREE.Vector3(0,0,0)
  );
}

function setView(kind){
  if(kind==='sun'){
    enterSolarSystem();
  }else{
    exitSolarSystem(kind);
  }
}
document.querySelector('#top').onclick=()=>setView('top');
document.querySelector('#edge').onclick=()=>setView('edge');
document.querySelector('#sun').onclick=()=>setView('sun');
document.querySelector('#arms').onclick=e=>{armsVisible=!armsVisible;armGroup.visible=armsVisible;e.currentTarget.classList.toggle('active',armsVisible)};
document.querySelector('#stars').onclick=e=>{starsVisible=!starsVisible;starGroup.visible=starsVisible;e.currentTarget.classList.toggle('active',starsVisible)};
for(const id of ['top','edge','sun'])document.getElementById(id).onclick=()=>{document.querySelectorAll('#controls button').forEach(b=>{if(['top','edge','sun'].includes(b.id))b.classList.toggle('active',b.id===id)});setView(id)};

// Gaia DR3 lookup: the compact display binary intentionally does not store source_id.
const searchInput=document.querySelector('#searchInput');
const searchButton=document.querySelector('#searchButton');
const searchResult=document.querySelector('#searchResult');
let searchMarker=null;
function showSearchMessage(message,isError=false){
 searchResult.textContent=message;searchResult.style.display='block';
 searchResult.style.color=isError?'#ff9b9b':'#9fc8e3';
}
function galactocentricFromGaia(raDeg,decDeg,parallaxMas){
 const d=1/parallaxMas,ra=THREE.MathUtils.degToRad(raDeg),dec=THREE.MathUtils.degToRad(decDeg);
 const cd=Math.cos(dec),xeq=d*cd*Math.cos(ra),yeq=d*cd*Math.sin(ra),zeq=d*Math.sin(dec);
 const m=[-.0548755604,-.8734370902,-.4838350155,.4941094279,-.4448296300,.7469822445,-.8676661490,-.1980763734,.4559837762];
 const xg=m[0]*xeq+m[1]*yeq+m[2]*zeq;
 const yg=m[3]*xeq+m[4]*yeq+m[5]*zeq;
 const zg=m[6]*xeq+m[7]*yeq+m[8]*zeq;
 // Scene axes: X = Galactic X, Y = Galactic Z (height), Z = Galactic Y.
 return new THREE.Vector3(xg-8.122,zg+.0208,yg);
}
function flyToPoint(point){
 const offset=camera.position.clone().sub(controls.target);
 if(offset.length()<.1)offset.set(0,5,12);
 const start=camera.position.clone(),startTarget=controls.target.clone(),endTarget=point.clone();
 const endCamera=endTarget.clone().add(offset);
 let t=0;
 function step(){t=Math.min(1,t+.025);const e=t*t*(3-2*t);
  camera.position.copy(start).lerp(endCamera,e);controls.target.copy(startTarget).lerp(endTarget,e);
  if(t<1)requestAnimationFrame(step);
 }
 step();
}
function markSearchPoint(point,label,color=0x75e7ff){
 if(searchMarker){galaxy.remove(searchMarker);searchMarker=null;}
 const group=new THREE.Group();
 const sphere=new THREE.Mesh(new THREE.SphereGeometry(.12,20,16),new THREE.MeshBasicMaterial({color}));
 group.add(sphere);
 const ring=new THREE.Mesh(new THREE.RingGeometry(.17,.21,48),new THREE.MeshBasicMaterial({color,side:THREE.DoubleSide,transparent:true,opacity:.9}));
 ring.rotation.x=-Math.PI/2;group.add(ring);
 group.position.copy(point);galaxy.add(group);searchMarker=group;
 flyToPoint(point);
}
async function locateSearch(){
 const raw=searchInput.value.trim();if(!raw)return;
 const key=raw.toLowerCase();
 if(key==='sun'||key==='sol'||key==='the sun'){
  enterSolarSystem();
  showSearchMessage('Located the Sun · Solar System view');
  showObjectInfo(
    'Sun',
    'The star at the centre of our Solar System.'
  );
  return;
}
 if(key==='sgr a*'||key==='sagittarius a*'||key==='galactic centre'||key==='galactic center'){
  markSearchPoint(new THREE.Vector3(0,0,0),'Sagittarius A*');
  showSearchMessage('Located Sagittarius A* · Galactic Centre');
  showObjectInfo(
    'Sagittarius A*',
    'The supermassive black hole at the Galactic Centre.'
  );
  return;
 }
 if(!/^\d{5,20}$/.test(raw)){showSearchMessage('Enter a Gaia DR3 numeric source_id, “Sun”, or “Sgr A*”.',true);return;}
 searchButton.disabled=true;searchButton.textContent='QUERY…';showSearchMessage('Querying the ESA Gaia archive…');
 try{
  const adql=`SELECT TOP 1 source_id,ra,dec,parallax,phot_g_mean_mag,bp_rp FROM gaiadr3.gaia_source WHERE source_id=${raw} AND parallax>0`;
  const url='https://gea.esac.esa.int/tap-server/tap/sync?'+new URLSearchParams({REQUEST:'doQuery',LANG:'ADQL',FORMAT:'csv',QUERY:adql});
  const response=await fetch(url);if(!response.ok)throw new Error('Gaia TAP returned HTTP '+response.status);
  const csv=(await response.text()).trim().split(/\r?\n/);
  if(csv.length<2||csv[1].startsWith('ERROR'))throw new Error('No matching source with a positive parallax was returned.');
  const fields=csv[1].split(',').map(Number);
  const [sourceId,ra,dec,parallax,gmag,bprp]=fields;
  if(![ra,dec,parallax].every(Number.isFinite)||parallax<=0)throw new Error('The Gaia result has no usable positive parallax.');
  const point=galactocentricFromGaia(ra,dec,parallax);
  markSearchPoint(point,'Gaia '+raw,0x70eaff);
  showSearchMessage(`Gaia DR3 ${raw} · G ${Number.isFinite(gmag)?gmag.toFixed(2):'—'} · BP−RP ${Number.isFinite(bprp)?bprp.toFixed(2):'—'} · distance ${ (1/parallax).toFixed(3)} kpc`);
    showObjectInfo(
    'Gaia DR3 '+raw,
    `G magnitude: ${gmag.toFixed(2)}<br>
     BP−RP colour: ${bprp.toFixed(2)}<br>
     Distance: ${(1/parallax).toFixed(3)} kpc`
  );
 }catch(error){showSearchMessage(error.message||'Gaia lookup failed.',true);}
 finally{searchButton.disabled=false;searchButton.textContent='LOCATE';}
}
searchButton.addEventListener('click',locateSearch);
searchInput.addEventListener('keydown',e=>{if(e.key==='Enter')locateSearch();});
searchInput.addEventListener('input',()=>{if(!searchInput.value)searchResult.style.display='none';});

// Keyboard panning complements right-mouse dragging. WASD and arrow keys move the view.
addEventListener('keydown',e=>{
 if(e.target instanceof HTMLInputElement||e.target instanceof HTMLTextAreaElement)return;
 const key=e.key.toLowerCase();
 const directions={arrowleft:[1,0],a:[1,0],arrowright:[-1,0],d:[-1,0],arrowup:[0,-1],w:[0,-1],arrowdown:[0,1],s:[0,1]};
 if(!directions[key])return;
 e.preventDefault();
 const [dx,dy]=directions[key],distance=camera.position.distanceTo(controls.target);
 const step=distance*(e.shiftKey ? .055 : .018);
 const right=new THREE.Vector3(1,0,0).applyQuaternion(camera.quaternion);
 const up=new THREE.Vector3(0,1,0).applyQuaternion(camera.quaternion);
 const delta=right.multiplyScalar(dx*step).add(up.multiplyScalar(dy*step));
 camera.position.add(delta);controls.target.add(delta);
});

function showObjectInfo(name,details){
  document.querySelector('#inspectName').textContent=name;
  document.querySelector('#inspectText').innerHTML=details;
  document.querySelector('#inspect').style.display='block';
}

renderer.domElement.addEventListener('click',ev=>{
  pointer.x=ev.clientX/innerWidth*2-1;
  pointer.y=-(ev.clientY/innerHeight)*2+1;

  raycaster.setFromCamera(pointer,camera);

  // Solar System: inspect planets and the Sun.
  if(viewMode==='solar'){
    const hits=raycaster.intersectObjects(solarSystem.children,false);
    const hit=hits.find(h=>h.object.userData.name);

    if(!hit)return;

    const object=hit.object;
    const name=object.userData.name;

    const distance=object.position.length();

    showObjectInfo(
      name,
      `Solar System object<br>
       Distance from Sun: ${distance.toFixed(3)} AU`
    );
    return;
  }

  // Galaxy: inspect Gaia catalogue stars.
  if(!starPoints||!starsVisible)return;

  raycaster.params.Points.threshold=
    Math.max(.035,camera.position.distanceTo(controls.target)*.003);

  const hits=raycaster.intersectObject(starPoints);
  if(!hits.length)return;

  const i=hits[0].index;
  const meta=i*2;

  const p=new THREE.Vector3(
    starPositions[i*3],
    starPositions[i*3+1],
    starPositions[i*3+2]
  );

  showObjectInfo(
    'Gaia DR3 star',
    `Catalogue point (source_id unavailable)<br>
     Galactocentric position:<br>
     ${p.x.toFixed(3)}, ${p.z.toFixed(3)}, ${p.y.toFixed(3)} kpc<br>
     BP−RP colour: ${starMeta[meta].toFixed(2)}<br>
     G magnitude: ${starMeta[meta+1].toFixed(2)}`
  );
});

addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);for(const p of starGroup.children){if(p.material?.uniforms?.uViewportHeight)p.material.uniforms.uViewportHeight.value=innerHeight;if(p.material?.uniforms?.uPixelRatio)p.material.uniforms.uPixelRatio.value=Math.min(devicePixelRatio,2);}});
function animate(){requestAnimationFrame(animate);controls.update();renderer.render(scene,camera)}animate();

const sidebar = document.querySelector('#sidebar');
const sidebarToggle = document.querySelector('#sidebarToggle');

sidebarToggle.addEventListener('click', () => {
  const collapsed = sidebar.classList.toggle('sidebar-collapsed');

  sidebarToggle.textContent = collapsed ? '☰' : '×';
  sidebarToggle.setAttribute(
    'aria-label',
    collapsed ? 'Expand sidebar' : 'Collapse sidebar'
  );
});
