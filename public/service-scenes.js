import * as THREE from './vendor/three/three.module.min.js';
import {RoundedBoxGeometry} from './vendor/three/RoundedBoxGeometry.js';
import {RoomEnvironment} from './vendor/three/RoomEnvironment.js';

const kinds=['website','webapp','mobile','ai','chat','automation','software','design','api'];
export {kinds};

function makeModel(kind,index,invalidate) {
 const model=new THREE.Group();
 const palettes=[
  [0x8361d0,0xbda5ff,0xd6c9ff],
  [0x4b82c5,0x8bcaff,0xc4e4ff],
  [0xb66e87,0xffb5a5,0xffdbbd]
 ];
 const [shellColor,accentColor,metalColor]=palettes[index%3];
 const mat=(color,metalness,roughness,extra={})=>new THREE.MeshPhysicalMaterial({color,metalness,roughness,...extra});
 const shell=mat(shellColor,.56,.24,{clearcoat:.65,clearcoatRoughness:.22});
 const accent=mat(accentColor,.28,.25,{clearcoat:.6});
 const metal=mat(metalColor,.82,.22);
 const base=mat(0x494052,.56,.28,{clearcoat:.35});
 const paper=mat(0xf4efff,.05,.3,{emissive:0xb8a8e8,emissiveIntensity:.12});
 const ink=mat(0x51466c,.18,.32);
 const geometryCache=new Map();
 function add(geometry,material,x,y,z) {
  const obj=new THREE.Mesh(geometry,material);
  obj.position.set(x,y,z);obj.castShadow=true;obj.receiveShadow=true;model.add(obj);return obj;
 }
 function box(x,y,z,w,h,d,material,r=.06) {
  const radius=Math.min(r,w*.44,h*.44,d*.44),key=[w,h,d,radius].join(',');
  if(!geometryCache.has(key))geometryCache.set(key,new RoundedBoxGeometry(w,h,d,3,radius));
  return add(geometryCache.get(key),material,x,y,z);
 }
 function sphere(x,y,z,r,material) {
  return add(new THREE.SphereGeometry(r,28,18),material,x,y,z);
 }
 function disc(x,y,z,r,h,material,front=false) {
  const o=add(new THREE.CylinderGeometry(r,r,h,40),material,x,y,z);
  if(front)o.rotation.x=Math.PI/2;
  return o;
 }
 function cable(points,r,material) {
  const path=new THREE.CatmullRomCurve3(points.map(p=>new THREE.Vector3(...p)));
  return add(new THREE.TubeGeometry(path,36,r,12,false),material,0,0,0);
 }
 function face(x,y,w,h,material,z=.145) {return box(x,y,z,w,h,.035,material,.025)}
 function photoFace(x,y,w,h,src,z) {
  const display=mat(0xffffff,.02,.36);
  face(x,y,w,h,display,z);
  new THREE.TextureLoader().load(src,texture=>{
   texture.colorSpace=THREE.SRGBColorSpace;
   texture.anisotropy=4;display.map=texture;display.needsUpdate=true;invalidate();
  });
 }
 function screen(w,h,y) {
  box(0,y,0,w,h,.24,shell,.13);
  face(0,y,w-.16,h-.16,paper,.125);
  face(0,y+h/2-.19,w-.23,.15,accent,.151);
  for(let i=0;i<3;i++)sphere(-w/2+.22+i*.12,y+h/2-.19,.18,.035,ink);
 }
 // Machined display base and its fine metallic edge.
 box(0,.13,0,3.55,.24,2.04,base,.13);
 box(0,.255,0,3.49,.045,1.99,metal,.02);
 box(0,.30,0,3.45,.07,1.95,base,.035);
 switch(kind) {
  case 'website':
   box(0,.55,-.1,.25,.45,.25,metal);
   screen(2.65,1.75,1.5);
   photoFace(-.68,1.46,1.02,.73,'/photo-discover.webp',.157);
   for(const [y,w] of [[1.72,.78],[1.51,.67],[1.30,.73]])face(.55,y,w,.085,ink,.158);
   face(.36,1.06,.38,.13,shell,.159);
   break;
  case 'webapp':
   screen(2.75,1.77,1.48);
   face(-1.00,1.40,.31,1.22,ink,.158);
   for(const x of [-.52,.04,.60])face(x,1.82,.42,.28,accent,.16);
   for(const [i,h] of [.22,.42,.56,.34].entries())face(-.52+i*.36,.98+h/2,.22,h,shell,.16);
   break;
  case 'mobile':
   box(0,1.52,0,1.12,2.34,.26,shell,.16);
   face(0,1.52,.98,2.17,paper,.143);
   face(0,2.46,.39,.075,ink,.17);
   photoFace(0,1.88,.76,.57,'/tendnest-hero.webp',.17);
   for(const [y,w] of [[1.40,.73],[1.17,.54],[.96,.67]])face(-(.73-w)/2,y,w,.075,ink,.17);
   box(.575,1.88,0,.045,.30,.10,metal,.02);
   break;
  case 'ai':
   box(0,.52,0,2.0,.31,1.57,shell,.13);
   for(let i=0;i<7;i++)for(const z of [-.85,.85])box(-.80+i*.265,.52,z,.13,.12,.29,metal,.04);
   box(0,.76,0,1.32,.23,1.14,accent,.11);
   for(const x of [-.39,0,.39])for(const z of [-.32,0,.32])box(x,.90,z,.22,.075,.19,paper,.035);
   sphere(0,1.12,0,.22,metal);
   break;
  case 'chat':
   box(-.34,1.62,-.14,2.04,1.08,.37,shell,.19);
   face(-.34,1.62,1.80,.83,paper,.055);
   for(const x of [-.86,-.34,.18])sphere(x,1.62,.13,.14,accent);
   box(.53,.92,.27,1.46,.76,.34,accent,.17);
   face(.53,.99,.98,.095,paper,.46);face(.37,.78,.66,.07,paper,.46);
   break;
  case 'automation':
   for(const [x,z] of [[-.91,-.22],[.91,.22]]) {
    box(x,.64,z,.83,.62,.79,shell,.12);
    disc(x,1.00,z,.25,.13,accent);disc(x,1.09,z,.12,.07,paper);
   }
   cable([[-.51,.65,-.22],[-.17,.68,-.12],[.14,.68,.13],[.51,.65,.22]],.09,metal);
   break;
  case 'software':
   for(const [x,y,z] of [[-.66,.73,-.24],[.48,.73,-.24],[-.08,.73,.51],[-.08,1.56,0]]) {
    box(x,y,z,.91,.76,.79,y>1?accent:shell,.12);
    box(x,y+.39,z,.57,.045,.48,paper,.02);
   }
   break;
  case 'design':
   for(const [i,m] of [shell,accent,paper].entries()) {
    const card=box(-.35+i*.30,.49+i*.18,-.18+i*.17,1.75,.15,1.19,m,.07);
    card.rotation.y=(i-1)*.10;
   }
   for(const [x,z,m] of [[-.03,-.20,shell],[.43,-.20,accent],[-.03,.26,ink],[.43,.26,metal]])
    box(x,.94,z,.36,.07,.35,m,.035);
   break;
  case 'api':
   for(const [x,z] of [[-1,-.22],[1,.22]]) {
    box(x,.69,z,.78,.75,.75,shell,.13);
    disc(x,1.09,z,.20,.10,accent);
   }
   cable([[-.65,.73,-.22],[-.24,1.06,-.10],[.22,1.06,.12],[.65,.73,.22]],.085,metal);
   sphere(0,1.06,0,.15,paper);
   break;
 }
 return model;
}

export function createViewer() {
 const renderer=new THREE.WebGLRenderer({alpha:true,antialias:true,powerPreference:'low-power'});
 renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.75));
 renderer.outputColorSpace=THREE.SRGBColorSpace;
 renderer.toneMapping=THREE.ACESFilmicToneMapping;
 renderer.toneMappingExposure=1;
 renderer.shadowMap.enabled=true;
 renderer.shadowMap.type=THREE.PCFSoftShadowMap;
 renderer.domElement.className='sx-webgl';
 renderer.domElement.setAttribute('aria-hidden','true');
 const scene=new THREE.Scene(),camera=new THREE.OrthographicCamera(-3,3,2,-2,.1,60);
 camera.position.set(4.1,3.4,6.3);camera.lookAt(0,1.08,0);
 const pmrem=new THREE.PMREMGenerator(renderer);
 const room=new RoomEnvironment(),env=pmrem.fromScene(room,.04);
 scene.environment=env.texture;scene.environmentIntensity=.8;
 room.dispose();pmrem.dispose();
 scene.add(new THREE.HemisphereLight(0xece4ff,0x594d70,1.0));
 const key=new THREE.DirectionalLight(0xf0e9ff,2.4);
 key.position.set(3,6,4);key.castShadow=true;key.shadow.mapSize.set(1024,1024);
 Object.assign(key.shadow.camera,{left:-4,right:4,top:4,bottom:-4,near:.5,far:20});
 key.shadow.bias=-.0003;key.shadow.normalBias=.025;scene.add(key);
 const rim=new THREE.DirectionalLight(0xaacaff,1.5);
 rim.position.set(-4,3,-3);scene.add(rim);
 const warm=new THREE.DirectionalLight(0xffb8a6,.9);
 warm.position.set(1,2,-4);scene.add(warm);
 const floor=new THREE.Mesh(new THREE.PlaneGeometry(30,30),new THREE.ShadowMaterial({opacity:.32}));
 floor.rotation.x=-Math.PI/2;floor.position.y=.005;floor.receiveShadow=true;scene.add(floor);
 const pivot=new THREE.Group();scene.add(pivot);
 const cache=new Map(),reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
 let host=null,model=null,angle=0,targetAngle=0,drag=null,frame=0,visible=true,last=0,lost=false;
 const resize=()=>{
  if(!host)return;
  const w=host.clientWidth,h=host.clientHeight;if(!w||!h)return;
  renderer.setSize(w,h,false);
  const aspect=w/h,half=Math.max(1.75,2.55/aspect);
  camera.left=-half*aspect;camera.right=half*aspect;camera.top=half;camera.bottom=-half;
  camera.updateProjectionMatrix();draw();
 };
 function draw(time=0) {
  if(!host||!visible||document.hidden)return;
  const dt=last?Math.min((time-last)/1000,.05):0;last=time;
  angle=reduced.matches?targetAngle:angle+(targetAngle-angle)*Math.min(1,dt*10||1);
  pivot.rotation.y=angle+(reduced.matches||drag?0:Math.sin(time*.00065)*.035);
  renderer.render(scene,camera);
 }
 function loop(time){
  frame=0;if(!host||!visible||document.hidden)return;
  if(reduced.matches||!last||time-last>=33)draw(time);
  if(!reduced.matches)frame=requestAnimationFrame(loop);
 }
 function wake(){if(!frame&&host&&visible&&!document.hidden)frame=requestAnimationFrame(loop)}
 const observer=new ResizeObserver(resize);
 const intersection=new IntersectionObserver(entries=>{
  visible=entries[0].isIntersecting;
  if(visible){last=0;wake()}else if(frame){cancelAnimationFrame(frame);frame=0}
 });
 const canvas=renderer.domElement;
 canvas.addEventListener('webglcontextlost',e=>{
  e.preventDefault();lost=true;
  if(frame)cancelAnimationFrame(frame);
  frame=0;if(host)host.classList.remove('has-webgl');
  canvas.remove();host=null;
 });
 canvas.addEventListener('pointerdown',e=>{
  if(e.button!==0)return;
  drag={x:e.clientX,angle:targetAngle};canvas.setPointerCapture(e.pointerId);
 });
 canvas.addEventListener('pointermove',e=>{
  if(!drag)return;
  targetAngle=drag.angle+(e.clientX-drag.x)*.012;wake();
 });
 const end=()=>{drag=null;wake()};
 canvas.addEventListener('pointerup',end);canvas.addEventListener('pointercancel',end);
 document.addEventListener('visibilitychange',()=>{last=0;if(!document.hidden)wake()});
 return {
  show(nextHost,index) {
   if(lost)return;
   if(host===nextHost)return;
   if(host)host.classList.remove('has-webgl');
   observer.disconnect();intersection.disconnect();
   if(model)pivot.remove(model);
   host=nextHost;angle=0;targetAngle=0;last=0;visible=true;
   if(!cache.has(index))cache.set(index,makeModel(kinds[index],index,wake));
   model=cache.get(index);pivot.add(model);host.appendChild(canvas);host.classList.add('has-webgl');
   observer.observe(host);intersection.observe(host);resize();wake();
  },
  rotate(on){targetAngle=on?Math.PI/3:0;wake()}
 };
}
