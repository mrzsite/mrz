// Renderização das skins do MRZ Flyght (preservada do V12).
// skins do Flyght desenhadas
(()=>{const RC={Comum:'#9aa4b8',Rara:'#38bdf8','Épica':'#c084fc','Lendária':'#ffd23f',Exclusiva:'#ff5fd2'};
window.flyer=(c,s,x,y,k,t)=>{const i=Math.max(0,skins.findIndex(a=>a.id===s.id)),col=s.bg||s.color||'#a855f7',acc=RC[s.rarity]||'#fff',alt=`hsl(${i*47%360} 85% 62%)`,v=i%6,flap=Math.sin(t*.35)*6,fl=8+Math.sin(t*.7)*4;
c.save();c.translate(x,y);c.scale(k,k);c.lineJoin='round';c.strokeStyle='#0b0618';c.lineWidth=1.5;
const P=(p,f)=>{c.beginPath();p.forEach((q,n)=>n?c.lineTo(...q):c.moveTo(...q));c.closePath();c.fillStyle=f;c.fill();c.stroke()},O=(x,y,a,b,f)=>{c.beginPath();c.ellipse(x,y,a,b,0,0,7);c.fillStyle=f;c.fill();c.stroke()};
if(s.rarity==='Lendária'||s.rarity==='Exclusiva'){c.shadowColor=acc;c.shadowBlur=16}
P([[-12,-5],[-18-fl*1.6,0],[-12,5]],s.rarity==='Exclusiva'?`hsl(${t*6%360} 95% 60%)`:acc);
if(v===0){P([[-4,-3],[-14,-17],[5,-4]],alt);P([[-4,3],[-14,17],[5,4]],alt);P([[-14,-6],[4,-7],[20,0],[4,7],[-14,6]],col);O(6,-1,5,3,'#bff3ff')}
else if(v===1){P([[-13,-8],[-19,-16],[-3,-8]],acc);P([[-13,8],[-19,16],[-3,8]],acc);P([[-13,-8],[6,-8],[20,0],[6,8],[-13,8]],col);P([[9,-6],[20,0],[9,6]],alt);O(0,0,4.5,4.5,'#bff3ff')}
else if(v===2){O(2,-5,9,9,'#bff3ff');O(0,2,20,8,col);[-11,0,11].forEach(a=>O(a,3,2.2,2.2,alt))}
else if(v===3){P([[-10,-10],[9,-10],[14,-4],[14,8],[9,11],[-10,11]],col);O(6,-2,7,3.5,'#111');O(8,-2,2,2,alt);P([[-6,1],[-19,-8-flap],[3,0]],acc);P([[-2,-10],[1,-18],[4,-10]],alt)}
else if(v===4){P([[-6,-8],[-2,-18],[4,-9]],acc);O(0,1,13,10,col);P([[10,-2],[21,2],[10,5]],'#ffb020');O(6,-4,4,4,'#fff');O(7.5,-4,1.8,1.8,'#111');P([[-2,1],[-17,-7-flap],[-13,7]],alt)}
else{P([[-13,0],[-2,-14],[17,-5],[17,6],[-2,14]],col);P([[-2,-14],[4,0],[-2,14],[-13,0]],alt);O(9,0,4,4,'#fff')}
c.restore()};
drawScene=function(){ctx.clearRect(0,0,560,340);flightSky(ctx,frame);blocks.forEach(b=>{[[0,b.gapY],[b.gapY+112,228-b.gapY]].forEach(([y,h])=>{let g=ctx.createLinearGradient(b.x,0,b.x+48,0);g.addColorStop(0,'#6d3ff0');g.addColorStop(1,'#1c0f45');ctx.fillStyle=g;ctx.fillRect(b.x,y,48,h);ctx.fillStyle='#ffe9a8';for(let wy=y+8;wy<y+h-10;wy+=16)for(let wx=8;wx<40;wx+=13)if((wy+wx)%3)ctx.fillRect(b.x+wx,wy,6,8)});ctx.fillStyle='#ff5fd2';ctx.fillRect(b.x-4,b.gapY-6,56,6);ctx.fillRect(b.x-4,b.gapY+112,56,6)});flyer(ctx,skins.find(s=>s.id===save.equipped)||skins[0],player.x,player.y,1.05,frame)};
const ft={},fthumb=s=>{if(!ft[s.id]){let c=document.createElement('canvas');c.width=144;c.height=108;let x=c.getContext('2d');x.fillStyle='#1d0f42';x.fillRect(0,0,144,108);flyer(x,s,80,54,2.3,3);ft[s.id]=c.toDataURL()}return ft[s.id]},img=u=>`<img src="${u}" style="width:100%;display:block;border-radius:14px">`;
const shop0=renderShop;renderShop=function(){shop0();const g=$('flightSkinGrid');if(g)g.innerHTML=skins.filter(s=>save.owned.includes(s.id)).map(s=>`<button class="card sk" style="color:#fff" onclick="pick('flight','${s.id}')">${img(fthumb(s))}<b>${s.name}</b><small>${save.equipped===s.id?'Equipada ✓':'Equipar'}</small></button>`).join('');
if(!$('shop').classList.contains('active'))return;const c=SHOP[shopTab],list=c.list().filter(s=>!inv||save[c.own].includes(s.id)),f=shopTab==='flight'?fthumb:window.thumb3d&&(s=>thumb3d(shopTab,s));if(f)$('skinGrid').querySelectorAll('.sk .skp').forEach((el,i)=>{el.style.padding=0;el.innerHTML=img(f(list[i]))})};
const sp=showPage;showPage=function(p){sp(p);if(p==='shop')renderShop()}})();


