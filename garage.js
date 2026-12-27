// mrz — Garagem 3D interativa (viewer showroom)
(()=>{
'use strict';
if(!window.THREE||!window.build){console.warn('Garagem 3D indisponível: Three.js/build não carregado.');return}
const T=window.THREE;
let renderer,scene,camera,vehicle=null,raf=0,angle=.65,typeLive='car',distance=7.4,height=2.6,autoRotate=true;
let drag=null,pinch=null,lastFrame=0;
const views={front:[0,2.1,8],side:[8,2.1,0],rear:[0,2.1,-8],top:[0,10,.01]};
function init(){
 if(renderer)return true;
 const host=document.getElementById('garagePreview');if(!host)return false;
 try{renderer=new T.WebGLRenderer({antialias:true,alpha:true,powerPreference:'low-power'});renderer.setPixelRatio(Math.min(1.5,window.devicePixelRatio||1));renderer.setSize(Math.max(320,host.clientWidth||480),Math.max(205,host.clientHeight||250));renderer.outputEncoding=T.sRGBEncoding;renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.2}catch(e){console.warn('WebGL garagem:',e);return false}
 scene=new T.Scene();scene.add(new T.HemisphereLight('#e4d7ff','#171020',1.2));
 const key=new T.DirectionalLight('#fff4e8',1.65);key.position.set(-4,8,5);scene.add(key);
 const rim=new T.DirectionalLight('#9b70ff',1.1);rim.position.set(5,4,-5);scene.add(rim);
 const floor=new T.Mesh(new T.CircleGeometry(4.1,64),new T.MeshStandardMaterial({color:'#100d18',metalness:.65,roughness:.32}));floor.rotation.x=-Math.PI/2;floor.position.y=-.03;scene.add(floor);
 const ring=new T.Mesh(new T.RingGeometry(2.4,3.6,64),new T.MeshBasicMaterial({color:'#9b6cff',transparent:true,opacity:.22,side:T.DoubleSide}));ring.rotation.x=-Math.PI/2;ring.position.y=.005;scene.add(ring);
 camera=new T.PerspectiveCamera(36,1,.1,60);host.innerHTML='';renderer.domElement.className='garage-live';renderer.domElement.setAttribute('aria-label','Visualização 3D do veículo. Arraste para girar e use a roda ou pinça para aproximar.');renderer.domElement.style.cssText='position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:none;z-index:1';host.style.position='relative';host.appendChild(renderer.domElement);addControls(host);bindViewer(renderer.domElement);resize();window.addEventListener('resize',resize,{passive:true});return true;
}
function addControls(host){
 const bar=document.createElement('div');bar.className='garage-view-controls';bar.style.cssText='position:absolute;z-index:4;left:8px;right:8px;top:8px;display:flex;gap:5px;flex-wrap:wrap;justify-content:center;pointer-events:auto';
 const specs=[['front','Frente'],['side','Lado'],['rear','Traseira'],['top','Topo']];
 specs.forEach(([v,label])=>{const b=document.createElement('button');b.type='button';b.textContent=label;b.dataset.view=v;b.style.cssText='border:1px solid #8062b8;background:#171323eF;color:#fff;border-radius:8px;padding:6px 9px;font-size:11px;font-weight:800';b.addEventListener('click',()=>setView(v));bar.appendChild(b)});
 const spin=document.createElement('button');spin.type='button';spin.textContent='⟳ Giro: ligado';spin.style.cssText='border:1px solid #8062b8;background:#171323eF;color:#fff;border-radius:8px;padding:6px 9px;font-size:11px;font-weight:800';spin.addEventListener('click',()=>{autoRotate=!autoRotate;spin.textContent='⟳ Giro: '+(autoRotate?'ligado':'pausado')});bar.appendChild(spin);host.appendChild(bar);
 const hint=document.createElement('div');hint.textContent='ARRASTE PARA GIRAR • PINÇA/RODA PARA ZOOM';hint.style.cssText='position:absolute;z-index:3;bottom:7px;left:0;right:0;text-align:center;color:#d7c8f7;font:800 9px system-ui;letter-spacing:1px;pointer-events:none;text-shadow:0 1px 4px #000';host.appendChild(hint);
}
function resize(){if(!renderer||!camera)return;const h=document.getElementById('garagePreview');if(!h)return;const w=Math.max(1,h.clientWidth),z=Math.max(1,h.clientHeight);renderer.setSize(w,z,false);camera.aspect=w/z;camera.updateProjectionMatrix()}
function setView(v){const p=views[v];if(!p)return;angle=Math.atan2(p[0],p[2]);distance=Math.hypot(p[0],p[2]);height=p[1];autoRotate=false;renderCamera()}
function renderCamera(){if(!camera)return;camera.position.set(Math.sin(angle)*distance,height,Math.cos(angle)*distance);camera.lookAt(0,typeLive==='moto'?.92:.68,0)}
function bindViewer(el){
 el.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'&&e.button!==0)return;el.setPointerCapture?.(e.pointerId);drag={id:e.pointerId,x:e.clientX,y:e.clientY};autoRotate=false});
 el.addEventListener('pointermove',e=>{if(!drag||drag.id!==e.pointerId)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;drag.x=e.clientX;drag.y=e.clientY;angle-=dx*.009;height=Math.max(.8,Math.min(11,height+dy*.018));renderCamera()});
 const end=e=>{if(drag&&(!e||drag.id===e.pointerId))drag=null};['pointerup','pointercancel','lostpointercapture'].forEach(n=>el.addEventListener(n,end));
 el.addEventListener('wheel',e=>{e.preventDefault();distance=Math.max(3.3,Math.min(13,distance+Math.sign(e.deltaY)*.45));renderCamera()},{passive:false});
 el.addEventListener('touchstart',e=>{if(e.touches.length===2)pinch=Math.hypot(e.touches[0].clientX-e.touches[1].clientX,e.touches[0].clientY-e.touches[1].clientY)},{passive:true});
 el.addEventListener('touchmove',e=>{if(e.touches.length===2&&pinch){const d=Math.hypot(e.touches[0].clientX-e.touches[1].clientX,e.touches[0].clientY-e.touches[1].clientY);distance=Math.max(3.3,Math.min(13,distance+(pinch-d)*.012));pinch=d;renderCamera()}},{passive:true});
 el.addEventListener('touchend',()=>{pinch=null},{passive:true});
}
function disposeVehicle(o){if(!o)return;scene.remove(o);o.traverse(n=>{if(n.geometry)n.geometry.dispose()})}
function loop(now){raf=requestAnimationFrame(loop);if(!renderer||!vehicle)return;if(document.hidden)return;if(autoRotate&&now-lastFrame>12)angle+=.006;lastFrame=now;renderCamera();renderer.render(scene,camera)}
window.showGarageLive=function(type,skin){if(!init())return false;try{disposeVehicle(vehicle);typeLive=type;vehicle=window.build(type,skin);scene.add(vehicle);angle=.65;distance=type==='moto'?5.8:7.4;height=type==='moto'?2.2:2.6;renderCamera();cancelAnimationFrame(raf);raf=requestAnimationFrame(loop);return true}catch(e){console.error('Falha ao montar veículo na garagem:',e);return false}};
const oldSelect=window.selectGarageSkin;window.selectGarageSkin=function(id){if(oldSelect)oldSelect(id);try{const t=document.getElementById('garageCarTab')?.classList.contains('on')?'car':'moto';const s=window.SHOP[t].list().find(x=>x.id===id);if(s)window.showGarageLive(t,s)}catch(e){}};
const oldType=window.setGarageType;window.setGarageType=function(type){if(oldType)oldType(type);try{const s=window.SHOP[type].list().find(x=>x.id===window.save[window.SHOP[type].eq])||window.SHOP[type].list()[0];if(s)window.showGarageLive(type,s)}catch(e){}};
const oldOpen=window.openGame;window.openGame=function(g){if(oldOpen)oldOpen(g);if(g==='garage'){setTimeout(()=>{try{const t=document.getElementById('garageCarTab')?.classList.contains('on')?'car':'moto';const s=window.SHOP[t].list().find(x=>x.id===window.save[window.SHOP[t].eq])||window.SHOP[t].list()[0];if(s)window.showGarageLive(t,s)}catch(e){}},180)}else cancelAnimationFrame(raf)};
window.addEventListener('pagehide',()=>cancelAnimationFrame(raf));
console.log('MRZ Garage 3D interativa carregada');
})();
