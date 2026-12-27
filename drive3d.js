// Motor 3D V12: cidade InstancedMesh, veículos, trânsito, chuva, moedas e fumaça.
// cidade 3D aberta
(()=>{if(!window.THREE)return;const T=THREE;let R;try{R=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true})}catch(e){return}
R.setPixelRatio(Math.min(1.5,window.devicePixelRatio||1));R.setSize(560,640);if(window.MRZRenderer)window.MRZRenderer.configure(R,560,640);R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1.15;R.outputEncoding=T.sRGBEncoding;
const PI=Math.PI,rnd=(a,b)=>a+Math.random()*(b-a),M=(c,o={})=>new T.MeshStandardMaterial({color:c,roughness:.4,metalness:.5,...o}),G=c=>new T.MeshBasicMaterial({color:c,toneMapped:false}),B=(w,h,d)=>new T.BoxGeometry(w,h,d),C=(r,h,n=24)=>new T.CylinderGeometry(r,r,h,n),add=(p,g,m,x=0,y=0,z=0)=>{let o=new T.Mesh(g,m);o.position.set(x,y,z);p.add(o);return o};
const es=new T.Scene();es.background=new T.Color('#1a2148');[['#ffd9a0',-9,4,0],['#9cc0ff',9,5,-4],['#ff4fd0',0,3,9],['#ffffff',0,10,0],['#ffffff',-6,7,-7]].forEach(([c,x,y,z])=>add(es,B(6,2,6),G(c),x,y,z));
const env=new T.PMREMGenerator(R).fromScene(es,.04).texture;
const paint=c=>new T.MeshPhysicalMaterial({color:c,metalness:.7,roughness:.2,clearcoat:1,clearcoatRoughness:.05,envMap:env,envMapIntensity:1.7});
const black=M('#07070a',{roughness:.75,metalness:.2}),carbon=M('#1a1a22',{roughness:.3,envMap:env}),glass=M('#0a1428',{roughness:.03,metalness:1,envMap:env,envMapIntensity:2}),chrome=M('#dfe5f2',{metalness:1,roughness:.15,envMap:env}),red=G('#ff2038'),white=G('#f4f8ff');
const tex=(w,h,f)=>{let c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'));return new T.CanvasTexture(c)};
const halo=tex(64,64,x=>{let g=x.createRadialGradient(32,32,2,32,32,32);g.addColorStop(0,'#fff');g.addColorStop(1,'#000');x.fillStyle=g;x.fillRect(0,0,64,64)});
const under=(p,col,w,l)=>{if(col)add(p,new T.PlaneGeometry(w,l),new T.MeshBasicMaterial({color:col,map:halo,transparent:true,blending:T.AdditiveBlending,depthWrite:false}),0,.3,0).rotation.x=-PI/2};
// perfil lateral: +x é a frente do veículo, que aponta para -z
function solid(p,pts,w,mat,x=0,y=0){let s=new T.Shape();pts.forEach(([a,b,c,d],i)=>!i?s.moveTo(a,b):c===undefined?s.lineTo(a,b):s.quadraticCurveTo(c,d,a,b));let g=new T.ExtrudeGeometry(s,{depth:w,bevelEnabled:true,bevelSize:.07,bevelThickness:.12,bevelSegments:4,curveSegments:14});g.translate(0,0,-w/2);g.rotateY(PI/2);return add(p,g,mat,x,y,0)}
function wheel(p,x,y,z,r,rim){let w=new T.Group();w.position.set(x,y,z);p.add(w);[[r,.36,black],[r*.72,.37,rim],[r*.6,.38,black]].forEach(([a,h,m])=>add(w,C(a,h,28),m).rotation.z=PI/2);for(let i=0;i<5;i++)add(w,B(.4,r*1.3,.06),rim).rotation.x=i*PI/5;add(w,C(r*.14,.43,10),red).rotation.z=PI/2}
const BODY=[
[[-2.0,.36],[2.0,.36],[2.16,.6],[1,.94,1.8,.9],[.6,1.0],[-1.6,1.06],[-2.05,.9]],
[[-2.2,.32],[2.2,.32],[2.42,.48],[1.1,.84,2,.62],[-.6,.98],[-1.9,1.08,-1.2,1.1],[-2.3,.85]],
[[-2.25,.36],[2.2,.36],[2.36,.62,2.42,.4],[1,.96,2.1,.9],[.6,1.02],[-1.7,1.08],[-2.3,.9,-2.32,1.1]],
[[-2.2,.34],[2.25,.34],[2.4,.56],[1.1,.9,2,.7],[-.6,1.0],[-1.9,1.04],[-2.3,.8]],
[[-2.25,.42],[2.25,.42],[2.38,.84],[1.3,1.12],[-2.3,1.14]],
[[-2.2,.3],[2.3,.3],[2.45,.5],[1.2,.72,.5,.8],[-1.4,.92],[-2.25,.8]],
[[-2.3,.36],[2.35,.36],[2.5,.6],[1.5,1.0,2.2,.88],[-1.2,1.08],[-2.3,1.0]],
[[-2.3,.28],[2.35,.28],[2.5,.46],[1.2,.66],[-1.5,.88],[-2.35,.75]]],
CAB=[
[[.95,.98],[.25,1.62],[-1.4,1.64],[-1.9,1.05]],
[[1.2,.82],[0,1.38,.55,1.3],[-.6,1.34,-.3,1.45],[-1.7,1.02,-1.1,1.27]],
[[1.0,.98],[.15,1.54,.6,1.45],[-.7,1.52,-.3,1.62],[-1.7,1.05,-1.2,1.45]],
[[1.1,.9],[.2,1.45],[-.8,1.5,-.4,1.52],[-2.0,.98]],
[[1.1,1.1],[.6,1.85],[-2.0,1.85],[-2.2,1.12]],
[[.8,.8],[-.1,1.22],[-1.0,1.12],[-1.5,.85]],
[[.2,1.0],[-.4,1.52],[-1.3,1.52],[-1.8,1.04]],
[[.6,.78],[-.3,1.18],[-1.2,1.15],[-1.9,.8]]];
function car(col,v=0,neonCol,category='coupe'){let c=new T.Group(),m=paint(col),cats=['hatch','sedan','coupe','fastback','suv','supercar','muscle','hypercar'],ci=Math.max(0,cats.indexOf(category)),a=ci,rim=v%2?chrome:carbon,q=CAB[a];
const proportions=[ [1,.96,1],[1.08,1.02,1.08],[1,.94,.98],[1.12,.98,1.06],[1.18,1.22,1.16],[.94,.84,.92],[1.16,1.04,1.12],[.98,.82,.96] ][ci];
solid(c,BODY[a],1.85,m);solid(c,q,1.42,glass);solid(c,[[q[1][0],q[1][1]-.04],[q[2][0],q[2][1]-.04],[q[2][0]-.1,q[2][1]+.05],[q[1][0]-.05,q[1][1]+.05]],1.36,v%4===1?carbon:m);
if(v%4===2)[-.3,.3].forEach(x=>solid(c,BODY[a],.18,v%8===2?white:black,x,.02).scale.z=1.006);
add(c,B(2.14,.16,2.2),carbon,0,.4);add(c,B(1.95,.07,.5),carbon,0,.31,-2.25);add(c,B(1.7,.22,.3),black,0,.44,2.24);add(c,B(1.1,.18,.2),black,0,.52,-2.35);
[-.62,.62].forEach(x=>{add(c,B(.46,.09,.3),white,x,a===1?.62:.7,-2.31);if(v%2)[-.16,.16].forEach(d=>add(c,new T.RingGeometry(.07,.13,20),red,x+d,.82,2.43));else add(c,B(.54,.11,.1),red,x,.84,2.37);add(c,B(.32,.17,.25),m,x*1.75,1.1,-.75);add(c,C(.11,.2,14),chrome,x*.75,.45,2.38).rotation.x=PI/2;[-1.45,1.42].forEach(z=>wheel(c,x*1.58,.47,z,.47,rim));
if(v%6===5){add(c,B(.42,.2,.34),m,x,1,-1.7);add(c,B(.3,.11,.03),white,x,1.01,-1.89)}});
if(v%2===0)add(c,B(1.5,.04,.05),red,0,.85,2.4);
if(category==='supercar'||v%7===3||category==='muscle'||category==='hypercar'){add(c,B(category==='hypercar'?2.35:2.2,.07,.5),carbon,0,1.56,2);[-.65,.65].forEach(x=>add(c,B(.07,.54,.2),carbon,x,1.29,2));[-1.12,1.12].forEach(x=>add(c,B(.05,.28,.55),carbon,x,1.56,2))}else add(c,B(1.7,.07,.22),m,0,1.11,2.16);
// Capô, portas e para-choques como subpeças independentes para o efeito de impacto.
add(c,B(1.35,.09,.88),m,0,.96,-1.18);[-.94,.94].forEach(x=>{add(c,B(.09,.55,1.05),m,x,.72,-.02);add(c,B(.12,.1,.16),chrome,x*1.08,1.02,-.12)});add(c,B(1.82,.2,.18),carbon,0,.48,-2.38);add(c,B(1.82,.2,.18),carbon,0,.48,2.38);if(category==='suv'){add(c,B(1.82,.12,.42),carbon,0,1.58,-.15);add(c,B(.12,.48,.12),chrome,-.92,.72,-1.45);add(c,B(.12,.48,.12),chrome,.92,.72,-1.45)}else if(category==='muscle'){add(c,B(1.35,.22,.7),carbon,0,1.12,-1.6);[-.55,.55].forEach(x=>add(c,C(.09,.28,12),chrome,x,.43,2.5).rotation.x=PI/2)}else if(category==='hypercar'){[-.75,.75].forEach(x=>add(c,B(.28,.28,.5),carbon,x,.76,-.2));add(c,B(1.9,.08,.72),carbon,0,.32,2.35)}else if(category==='hatch'){add(c,B(1.55,.09,.3),m,0,1.02,1.7)}
c.scale.set(proportions[0],proportions[1],proportions[2]);c.userData.mrzCategory=category;under(c,neonCol,3.8,6);return c}
function moto(col,v=0,neonCol,category='superbike'){let c=new T.Group(),m=paint(col),acc=paint(['#e11d48','#2563eb','#f5f5f5','#84cc16'][v%4]),suit=M('#181822',{roughness:.6});const mi=['superbike','naked','adventure','touring','retro'].indexOf(category);const mt=Math.max(0,mi);

wheel(c,0,.55,-1.15,.55,v%2?chrome:carbon);wheel(c,0,.55,1.1,.55,carbon);
solid(c,[[-.35,.45],[.75,.5],[1.3,1.15,1.35,.8],[.85,1.5,1.2,1.42],[.35,1.3],[-.25,1.25],[-1.5,1.55,-.9,1.35],[-1.25,1.3],[-.55,.95]],.34,m);
[-.25,.25].forEach(x=>solid(c,[[-.1,.6],[.8,.65],[1.1,1.1],[.2,1.02]],.05,acc,x));solid(c,[[.85,1.48],[.55,1.88,.8,1.78],[.45,1.5]],.26,glass);
[-.3,.3].forEach(x=>{add(c,C(.05,.95,10),chrome,x*.6,.98,-.98).rotation.x=.44;add(c,B(.13,.13,.8),suit,x,1.68,-.38).rotation.x=-.7;add(c,B(.2,.2,.75),suit,x,1.16,.2).rotation.x=.55});
add(c,B(.56,.8,.36),suit,0,1.72,.15).rotation.x=-.65;add(c,B(.58,.2,.38),acc,0,1.84,.06).rotation.x=-.65;add(c,new T.SphereGeometry(.28,24,18),m,0,2.22,-.28);
add(c,B(.9,.06,.06),chrome,0,1.42,-.76);add(c,B(.3,.12,.18),white,0,1.18,-1.32);add(c,B(.24,.09,.1),red,0,1.5,1.55);add(c,C(.11,.9,14),chrome,.3,.72,.9).rotation.x=PI/2-.2;
// Carenagens laterais e rabeta são peças separadas no conjunto da moto.
[-.32,.32].forEach(x=>{add(c,B(.18,.36,.72),acc,x,1.02,.05);add(c,B(.16,.22,.42),m,x,1.52,.72)});
if(mt===1){add(c,B(.82,.35,.72),m,0,1.28,-.18);add(c,B(.72,.12,.3),suit,0,1.62,.34)}else if(mt===2){add(c,B(.9,.58,.65),m,0,1.45,-.15);add(c,B(.72,.38,.25),glass,0,2.05,-.4);add(c,B(.72,.1,.72),carbon,0,.7,.05)}else if(mt===3){add(c,B(.95,.58,.9),m,0,1.34,-.1);add(c,B(.9,.46,.12),glass,0,2.08,-.55);add(c,B(.78,.3,.42),suit,0,1.8,.55)}else if(mt===4){add(c,B(.78,.32,.62),m,0,1.3,-.1);add(c,C(.22,.28,18),chrome,0,1.25,.65).rotation.x=PI/2;add(c,B(.72,.08,.32),suit,0,1.65,.4)}
c.scale.set(mt===2||mt===3?1.12:1,mt===2?1.1:1,mt===3?1.12:1);c.userData.mrzCategory=category;under(c,neonCol,2.4,4.6);return c}
const UG={'Épica':'#a855f7','Lendária':'#ff1f3d',Exclusiva:'#00d9ff'};
function vehicleCategory(t,s){const d=((s.desc||'')+' '+(s.detail||'')+' '+(s.name||'')).toLowerCase();if(t==='car'){if(/hatch/.test(d))return'hatch';if(/sedã|sedan/.test(d))return'sedan';if(/fastback/.test(d))return'fastback';if(/suv/.test(d))return'suv';if(/muscle|mustang|camaro|charger/.test(d))return'muscle';if(/hyper|hipercarro|jesko|bolide|nevera|pista/.test(d))return'hypercar';if(/supercarro|supercar|motor central|mclarem|ferron|lambro|bugaro/.test(d))return'supercar';return'coupe'}if(/adventure|africa|tenere|himalayan|gs |v-strom|multistrada/.test(d))return'adventure';if(/touring|goldwing|tour|bagger/.test(d))return'touring';if(/retro|classic|continental|perak|nine t|iron 883/.test(d))return'retro';if(/naked|streetfighter|z900|mt-09|monster|super duke|brutale|cb650/.test(d))return'naked';return'superbike'}
const build=(t,s)=>{const idx=Math.max(0,SHOP[t].list().findIndex(a=>a.id===s.id)),cat=vehicleCategory(t,s);return(t==='moto'?moto:car)(s.color||s.bg,idx,UG[s.rarity],cat)};
// cidade infinita com esquinas
const W=40,S=new T.Scene();S.background=new T.Color('#10133a');S.fog=new T.Fog('#2b1d4c',40,130);
S.add(new T.HemisphereLight('#9ab0ff','#4a2438',1.05));const sun=new T.DirectionalLight('#ffd2a0',1.2);sun.position.set(-4,9,6);S.add(sun);
const cam=new T.PerspectiveCamera(62,560/640,.1,300);
const win=tex(64,128,x=>{x.fillStyle='#000';x.fillRect(0,0,64,128);for(let i=4;i<60;i+=10)for(let j=4;j<124;j+=11)if(Math.random()<.5){x.fillStyle=['#ffd489','#ffeccb','#8fc4ff','#c98a50'][Math.random()*4|0];x.fillRect(i,j,6,7)}});
const cells=[];for(let i=-3;i<=3;i++)for(let j=-3;j<=3;j++)cells.push([i,j]);
const city=new T.Group(),mirror=new T.Group(),layers=[],d=new T.Object3D();mirror.scale.y=-1;S.add(city,mirror);
function layer(g,m,per,f,refl){let n=cells.length*per,a=new T.InstancedMesh(g,m,n);a.frustumCulled=false;city.add(a);if(refl){let b=new T.InstancedMesh(g,m,n);b.instanceMatrix=a.instanceMatrix;b.frustumCulled=false;mirror.add(b)}layers.push([a,per,f])}
const hash=(i,j,k)=>{let v=Math.sin(i*127.1+j*311.7+k*74.7)*43758.5;return v-Math.floor(v)};
['#75606c','#4a5c84','#85624c','#5c5578'].forEach((col,k)=>layer(B(1,1,1),M(col,{roughness:.8,emissive:'#fff',emissiveMap:win,emissiveIntensity:.85}),1,(o,I,J)=>{let h=8+hash(I,J,k)*24;o.position.set(k%2?6:-6,h/2,k>1?6:-6);o.scale.set(10.5,h,10.5)},true));
layer(B(28,.24,28),M('#3d3a55',{roughness:.8}),1,o=>o.position.y=.08);
const lampAt=y=>(o,I,J,k)=>o.position.set(k?13.3:-13.3,y,k?13.3:-13.3);
layer(B(.2,6,.2),black,2,lampAt(3),true);layer(new T.SphereGeometry(.38,8,8),white,2,lampAt(6.1),true);
layer(new T.ConeGeometry(2.8,6,20,1,true),new T.MeshBasicMaterial({color:'#ffcf8a',transparent:true,opacity:.1,blending:T.AdditiveBlending,depthWrite:false}),2,lampAt(3));
['#ff3fc0','#27e0ff'].forEach((col,n)=>layer(B(4,1,.2),G(col),1,(o,I,J)=>{o.position.set(n?6:-6,3.5+hash(I,J,n+9)*3,n?11.4:-11.4)},true));
layer(B(2.4,.02,.22),G('#ffd23f'),12,(o,I,J,k)=>{let p=-12.5+(k%6)*5;if(k<6)o.position.set(p,.03,-20);else{o.position.set(-20,.03,p);o.rotation.y=PI/2}});
layer(B(2.2,.02,1),G('#aeb4c8'),16,(o,I,J,k)=>{let side=k>>2,p=-20+[-4.5,-1.5,1.5,4.5][k%4],e=side%2?-27.6:-12.4;if(side<2)o.position.set(e,.035,p);else{o.position.set(p,.035,e);o.rotation.y=PI/2}});
let at='';function place(cx,cz){if(at===cx+','+cz)return;at=cx+','+cz;layers.forEach(([a,per,f])=>{let n=0;for(const[i,j]of cells)for(let k=0;k<per;k++,n++){d.position.set(0,0,0);d.scale.set(1,1,1);d.rotation.set(0,0,0);f(d,cx+i,cz+j,k);d.position.x+=(cx+i+.5)*W;d.position.z+=(cz+j+.5)*W;d.updateMatrix();a.setMatrixAt(n,d.matrix)}a.instanceMatrix.needsUpdate=true})}
const ground=add(S,new T.PlaneGeometry(500,500),M('#141726',{metalness:.7,roughness:.25,transparent:true,opacity:.76,envMap:env}));ground.rotation.x=-PI/2;
const rain=new T.InstancedMesh(B(.02,.7,.02),new T.MeshBasicMaterial({color:'#aac4ff',transparent:true,opacity:.3}),450),drops=[...Array(450)].map(()=>[rnd(-22,22),rnd(0,16),rnd(-22,22)]);rain.frustumCulled=false;S.add(rain);
// trânsito na mão certa (direita)
const DIR=[[0,-1],[-1,0],[0,1],[1,0]],traffic=['#e0526a','#f0a030','#8b5cf6','#35b5a0','#e5e7eb','#2563eb','#111827','#dc2626','#16a34a','#f472b6','#94a3b8','#0ea5e9','#eab308','#7c3aed'].map((col,i)=>{let o=car(col,i);S.add(o);return o}),coins=[...Array(22)].map(()=>{let o=add(S,C(.7,.14),G('#ffd23f'));o.rotation.x=PI/2;return o});
function spawn(t,px,pz){do{t.k=Math.random()*4|0;const[fx,fz]=DIR[t.k],street=n=>(Math.round(n/W)+(Math.random()*3|0)-1)*W;if(fx){t.x=px+rnd(-100,100);t.z=street(pz)+fx*3}else{t.x=street(px)-fz*3;t.z=pz+rnd(-100,100)}}while(Math.hypot(t.x-px,t.z-pz)<28);return t}
const reset=st=>Object.assign(st,{px:3,pz:20,h:0,camH:0,v:0,tr:traffic.map(()=>spawn({},3,20)),cn:coins.map(()=>spawn({},3,20))}),off=n=>Math.abs(n-Math.round(n/W)*W),ok=(x,z)=>off(x)<6.2||off(z)<6.2;
// Efeito cinematográfico de colisão: peças visuais, faíscas e fumaça.
let crashRAF=0;
function crashFX(st){if(window.MRZCrash)window.MRZCrash.run({st,origin:me,scene:S,renderer:R,camera:cam,THREE:T,render:()=>R.render(S,cam),random:rnd});else{st.running=false;if(me)me.visible=false;}}
const cache={},low=document.createElement('canvas');low.width=140;low.height=160;let me,meKey;const base=drawDrive;
drawDrive=function(st){try{if(st.px===undefined)reset(st);const type=st.type,sk=eqSkin(type),key=type+sk.id,k=st.keys||{},now=performance.now();if(meKey!==key){if(me)S.remove(me);me=cache[key]||(cache[key]=build(type,sk));S.add(me);meKey=key}
me.position.set(st.px,0,st.pz);me.rotation.set(0,st.h,type==='moto'&&st.running?((k.left?1:0)-(k.right?1:0))*.3:0,'YXZ');place(Math.floor(st.px/W),Math.floor(st.pz/W));ground.position.set(st.px,0,st.pz);
traffic.forEach((o,i)=>{const t=st.tr[i];o.position.set(t.x,0,t.z);o.rotation.y=t.k*PI/2;o.visible=Math.hypot(t.x-st.px,t.z-st.pz)<90});coins.forEach((o,i)=>{o.position.set(st.cn[i].x,1,st.cn[i].z);o.rotation.z=now*.004});
drops.forEach((r,i)=>{d.position.set(st.px+r[0],((r[1]-now*.018)%16+16)%16,st.pz+r[2]);d.scale.set(1,1,1);d.rotation.set(.1,0,0);d.updateMatrix();rain.setMatrixAt(i,d.matrix)});rain.instanceMatrix.needsUpdate=true;
st.camH+=(st.h-st.camH)*.12;const sx=Math.sin(st.camH),sz=Math.cos(st.camH);let D=10,x,z;do{x=st.px+sx*D;z=st.pz+sz*D;D--}while(D>3&&off(x)>8&&off(z)>8);cam.position.set(x,4.8,z);cam.lookAt(st.px-sx*7,1,st.pz-sz*7);R.render(S,cam);
const c=st.ctx;c.drawImage(R.domElement,0,0,R.domElement.width,R.domElement.height,0,0,560,640);const b=low.getContext('2d');b.filter='brightness(.75) contrast(2.3) blur(3px)';b.drawImage(R.domElement,0,0,R.domElement.width,R.domElement.height,0,0,140,160);c.save();c.globalCompositeOperation='lighter';c.globalAlpha=.5;c.drawImage(low,0,0,560,640);c.globalCompositeOperation='soft-light';c.globalAlpha=.55;const g=c.createLinearGradient(0,0,0,640);g.addColorStop(0,'#2338b0');g.addColorStop(1,'#ff9a4a');c.fillStyle=g;c.fillRect(0,0,560,640);c.restore();
neon(c,280,82,62);c.textAlign='left';c.fillStyle='#fff';c.font='900 44px system-ui';c.fillText((st.running?Math.round(st.v*250):0)+' km/h',18,620);c.font='bold 20px system-ui';c.fillText(Math.floor(st.distance||0)+' m   🪙 '+(st.got||0),18,34)}catch(e){console.error(e);base(st)}};
const ts=new T.Scene();ts.background=new T.Color('#1b1533');ts.add(new T.HemisphereLight('#fff','#445',1.1));const tl=new T.DirectionalLight('#fff',1);tl.position.set(-3,6,-4);ts.add(tl);const tc=new T.PerspectiveCamera(32,4/3,.1,50),thumbs={};
window.thumb3d=(t,s)=>{const key=t+s.id;if(!thumbs[key]){const o=build(t,s),f=t==='moto'?.72:1;ts.add(o);R.setSize(240,180);tc.position.set(-6.2*f,3.4*f,-7.4*f);tc.lookAt(0,t==='moto'?1.1:.7,0);R.render(ts,tc);thumbs[key]=R.domElement.toDataURL('image/jpeg',.85);R.setSize(560,640);ts.remove(o);o.traverse(n=>n.geometry&&n.geometry.dispose())}return thumbs[key]};
for(const t of['car','moto'])drawDrive(driveState[t]);

// === v12 REALISMO + MOBILIDADE (inside 3D scope) ===
const smokePool=[];
function makeSmoke(){const g=new T.Group();const mat=new T.MeshBasicMaterial({color:'#c8c4d0',transparent:true,opacity:.35,depthWrite:false});for(let i=0;i<3;i++){const m=new T.Mesh(new T.SphereGeometry(rnd(.15,.35),6,6),mat.clone());m.position.set(rnd(-.3,.3),rnd(0,.2),rnd(-.2,.2));g.add(m)}g.visible=false;S.add(g);return{g,life:0,vx:0,vz:0}}
for(let i=0;i<28;i++)smokePool.push(makeSmoke());
function emitSmoke(x,z,h,power){if(power<.08)return;const p=smokePool.find(s=>s.life<=0);if(!p)return;p.g.visible=true;p.life=45+power*40;p.g.position.set(x+Math.sin(h)*1.4,.15,z+Math.cos(h)*1.4);p.vx=rnd(-.02,.02);p.vz=rnd(-.02,.02);p.g.scale.setScalar(.6+power*.8);p.g.children.forEach(c=>{c.material.opacity=.4;c.scale.setScalar(1)})}
function updateSmoke(){smokePool.forEach(p=>{if(p.life<=0){p.g.visible=false;return}p.life--;p.g.position.x+=p.vx;p.g.position.z+=p.vz;p.g.position.y+=.012;p.g.scale.multiplyScalar(1.012);p.g.children.forEach(c=>{c.material.opacity=Math.max(0,p.life/60*.4)})})}

const phys={accel:.72,coast:.28,brake:.05,accelRate:.045,brakeRate:.12,turnBase:.052,snapBack:.06,wallBounce:.88,leanMax:.4};
let wheelSpin=0,bouncePhase=0,lastV=0;

const _drawDrive=drawDrive;
drawDrive=function(st){try{if(st.px===undefined)reset(st);const type=st.type,sk=eqSkin(type),key=type+sk.id,k=st.keys||{},now=performance.now();if(meKey!==key){if(me)S.remove(me);me=cache[key]||(cache[key]=build(type,sk));S.add(me);meKey=key}
const speed=st.v||0;wheelSpin+=speed*.55;const accelDelta=speed-lastV;lastV=speed;bouncePhase+=.18;
const bounce=st.running?Math.sin(bouncePhase)*.02*Math.min(1,speed*3)+Math.max(0,accelDelta)*.9:0;
const lean=(type==='moto'&&st.running)?(st.leanAngle||0):0;
const carRoll=(type==='car'&&st.running)?(st.bodyRoll||0):0;
me.position.set(st.px,bounce,st.pz);me.rotation.set(carRoll,st.h,lean,'YXZ');
if(me&&st.running){me.traverse(o=>{if(o.isGroup&&o.children.length>=3){const hasCyl=o.children.some(c=>c.geometry&&c.geometry.type==='CylinderGeometry');if(hasCyl)o.rotation.x=wheelSpin}})}
if(st.running){const hardGas=k.gas&&speed>.12&&speed<.55;const hardBrake=k.brake&&speed>.18;if(hardGas||hardBrake)emitSmoke(st.px,st.pz,st.h,hardBrake?.75:.4)}
updateSmoke();
place(Math.floor(st.px/W),Math.floor(st.pz/W));ground.position.set(st.px,0,st.pz);
traffic.forEach((o,i)=>{const t=st.tr[i];o.position.set(t.x,0,t.z);o.rotation.y=t.k*PI/2;o.visible=Math.hypot(t.x-st.px,t.z-st.pz)<90});
coins.forEach((o,i)=>{o.position.set(st.cn[i].x,1.1+Math.sin(now*.005+i)*.18,st.cn[i].z);o.rotation.z=now*.004;o.rotation.y=now*.003});
drops.forEach((r,i)=>{d.position.set(st.px+r[0],((r[1]-now*.018)%16+16)%16,st.pz+r[2]);d.scale.set(1,1,1);d.rotation.set(.1,0,0);d.updateMatrix();rain.setMatrixAt(i,d.matrix)});rain.instanceMatrix.needsUpdate=true;
st.camH+=(st.h-st.camH)*.085;const sx=Math.sin(st.camH),sz=Math.cos(st.camH);const camDist=9.2+speed*3,camHgt=4.1+speed*1.4;let D=camDist,x,z;do{x=st.px+sx*D;z=st.pz+sz*D;D--}while(D>3&&off(x)>8&&off(z)>8);
cam.position.set(x,camHgt,z);cam.lookAt(st.px-sx*(8+speed*4),.7+bounce,st.pz-sz*(8+speed*4));R.render(S,cam);
const c=st.ctx;c.drawImage(R.domElement,0,0,R.domElement.width,R.domElement.height,0,0,560,640);const b=low.getContext('2d');b.filter='brightness(.72) contrast(2.4) blur(2.5px)';b.drawImage(R.domElement,0,0,R.domElement.width,R.domElement.height,0,0,140,160);
c.save();c.globalCompositeOperation='lighter';c.globalAlpha=.45;c.drawImage(low,0,0,560,640);c.globalCompositeOperation='soft-light';c.globalAlpha=.5;const g=c.createLinearGradient(0,0,0,640);g.addColorStop(0,'#1a2a88');g.addColorStop(1,'#ff8a3a');c.fillStyle=g;c.fillRect(0,0,560,640);c.restore();
if(typeof neon==='function')neon(c,280,82,62);c.textAlign='left';c.fillStyle='#fff';c.font='900 44px system-ui';c.fillText((st.running?Math.round(st.v*250):0)+' km/h',18,620);c.font='bold 20px system-ui';c.fillText(Math.floor(st.distance||0)+' m   🪙 '+(st.got||0),18,34);
if(st.running){const pct=Math.min(1,st.v/.72);c.fillStyle='#ffffff22';c.fillRect(18,580,120,6);c.fillStyle=pct>.8?'#ff5f7a':pct>.5?'#ffd23f':'#77e0ad';c.fillRect(18,580,120*pct,6)}
}catch(e){console.error('v12 draw',e);_drawDrive(st)}};

function improvedLoop(st,now){if(!st.running)return;const again=()=>st.raf=requestAnimationFrame(t=>improvedLoop(st,t));if(!st.canvas.offsetParent){st.last=0;if(window.MRZAudio)window.MRZAudio.stop();return again()}const rect=st.canvas.getBoundingClientRect();if(rect.bottom<0||rect.top>window.innerHeight){if(window.MRZAudio)window.MRZAudio.stop()} 
const dt=st.last?Math.min(3.2,(now-st.last)/16.7):1,k=st.keys||{},turn=(k.left?1:0)-(k.right?1:0),sq=PI/2;st.last=now;if(window.MRZQuality)window.MRZQuality.frame(now,R);if(window.MRZAudio){window.MRZAudio.setProfile(st.type,(eqSkin(st.type)||{}).name||st.vehicle||'');window.MRZAudio.update(st);if(k.left||k.right)window.MRZAudio.skid&&window.MRZAudio.skid()}
const game=st.type==='moto'?window.MRZMotoGame:window.MRZCarGame;if(game&&game.update)game.update(st,dt,k,phys);else{const target=k.brake?phys.brake:k.gas?phys.accel:phys.coast,rate=k.brake?phys.brakeRate:phys.accelRate;st.v+=(target-st.v)*rate*dt;if(turn)st.h+=turn*phys.turnBase*(.5+st.v*1.5)*dt;else st.h+=(Math.round(st.h/sq)*sq-st.h)*phys.snapBack*dt}
const nx=st.px-Math.sin(st.h)*st.v*dt,nz=st.pz-Math.cos(st.h)*st.v*dt;if(ok(nx,nz)){st.px=nx;st.pz=nz;st.distance+=st.v*dt}else{if(ok(nx,st.pz))st.px=nx;else if(ok(st.px,nz))st.pz=nz;st.v*=phys.wallBounce}
let hit=false;const bike=st.type==='moto';for(const t of st.tr){const[fx,fz]=DIR[t.k];t.x+=fx*.18*dt;t.z+=fz*.18*dt;const x=st.px-t.x,z=st.pz-t.z;if(Math.hypot(x,z)>120)spawn(t,st.px,st.pz);else if(Math.abs(x*fx+z*fz)<(bike?3:4.1)&&Math.abs(z*fx-x*fz)<(bike?1.3:1.9))hit=true}
for(const q of st.cn){const far=Math.hypot(st.px-q.x,st.pz-q.z);if(far<2.8){st.got++;save.coins++;persist();spawn(q,st.px,st.pz)}else if(far>120)spawn(q,st.px,st.pz)}
drawDrive(st);$(st.type+'Score').textContent=Math.floor(st.distance)+' m';
if(hit){const key='mrz_'+st.type+'_Best',m=Math.floor(st.distance);if(m>Number(localStorage.getItem(key)||0)){localStorage.setItem(key,m);$(st.type+'Best').textContent=m+' m'}$(st.type+'Message').textContent='Colisão! Peças espalhadas. Toque em Começar para reiniciar.';if(window.MRZAudio){window.MRZAudio.hit();window.MRZAudio.stop()}for(let i=0;i<6;i++)emitSmoke(st.px,st.pz,st.h,1);crashFX(st);return}again()}

function start3D(type){const st=driveState[type];if(!st)return;cancelAnimationFrame(st.raf);if(me)me.visible=true;smokePool.forEach(p=>{p.life=0;p.g.visible=false});reset(st);Object.assign(st,{running:true,distance:0,got:0,last:0,keys:{}});if(window.MRZAudio)window.MRZAudio.start(type);$(type+'Message').textContent='Segure os controles para dirigir!';st.canvas.scrollIntoView({behavior:'smooth',block:'start'});st.raf=requestAnimationFrame(t=>improvedLoop(st,t))};
document.addEventListener('visibilitychange',()=>{if(document.hidden){window.MRZ3DDrive&&window.MRZ3DDrive.pause()} });
window.MRZ3DDrive={start:start3D,state(type){return driveState[type]},resume(type){const st=driveState[type];if(st&&!document.hidden){st.running=true;st.last=0;st.raf=requestAnimationFrame(t=>improvedLoop(st,t))}},pause(){['car','moto'].forEach(type=>{const st=driveState[type];if(st){st.running=false;cancelAnimationFrame(st.raf);st.last=0}});if(window.MRZAudio)window.MRZAudio.stop()},reset(type){const st=driveState[type];if(!st)return;cancelAnimationFrame(st.raf);if(me)me.visible=true;smokePool.forEach(p=>{p.life=0;p.g.visible=false});if(window.MRZCrash)window.MRZCrash.reset&&window.MRZCrash.reset();reset(st);Object.assign(st,{running:false,distance:0,got:0,last:0,keys:{}});drawDrive(st)},scene:S,renderer:R,camera:cam};
window.startDrive=function(type){if(type==='car'&&window.MRZCarGame)return window.MRZCarGame.start();if(type==='moto'&&window.MRZMotoGame)return window.MRZMotoGame.start();return start3D(type)};
function renderDriveVehicleChoices(type){const host=document.getElementById(type+'VehicleChoices');if(!host||!window.SHOP)return;const c=SHOP[type],owned=save[c.own]||[],items=c.list().filter(v=>owned.includes(v.id));host.innerHTML=items.map(v=>`<button class="btn secondary" type="button" data-vehicle-id="${v.id}">${v.name}${save[c.eq]===v.id?' ✓':''}</button>`).join('');host.querySelectorAll('[data-vehicle-id]').forEach(b=>b.addEventListener('click',()=>{if(window.pick)window.pick(type,b.dataset.vehicleId);renderDriveVehicleChoices(type)}))}
renderDriveVehicleChoices('car');renderDriveVehicleChoices('moto');

// expose build for live garage
window.build=build;window.MRZVehicleCategory=vehicleCategory;window._mrzR=R;window._mrzT=T;if(window.MRZInput)window.MRZInput.install(driveState);if(window.MRZQuality)window.MRZQuality.attach(R);

})();
updateUI();

