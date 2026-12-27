// mrz — navegação, economia, Flyght base e persistência V12.

const $=id=>document.getElementById(id);
function normalizeSave(raw){const s=raw&&typeof raw==='object'?raw:{};s.coins=Number(s.coins)||0;s.owned=Array.isArray(s.owned)?s.owned:['skin-default'];if(!s.owned.includes('skin-default'))s.owned.unshift('skin-default');if(!s.owned.includes(s.equipped))s.equipped='skin-default';s.best=Number(s.best)||0;return s}
function load(){try{return normalizeSave(JSON.parse(localStorage.getItem('mrzSave')))}catch(e){return normalizeSave(null)}}
let save=load();
function persist(){localStorage.setItem('mrzSave',JSON.stringify(save));updateUI()}
function updateUI(){$('coinCount').textContent=save.coins;$('best').textContent=save.best||0;$('year').textContent=new Date().getFullYear();renderShop();renderFlightSkins();checkSpin()}
function toast(msg){let t=$('toast');t.textContent=msg;t.style.display='block';clearTimeout(window.toastTimer);window.toastTimer=setTimeout(()=>t.style.display='none',2400)}
function showPage(id){if(id!=='games'&&window.MRZ3DDrive)window.MRZ3DDrive.pause();document.querySelectorAll('.page').forEach(p=>p.classList.toggle('active',p.id===id));document.querySelectorAll('[data-page]').forEach(b=>b.classList.toggle('active',b.dataset.page===id));window.scrollTo({top:0,behavior:'smooth'});if(id==='shop')renderShop()}
const skins=[
{id:'skin-default',name:'Original',rarity:'Comum',price:0,emoji:'🟪',bg:'#b98cff'},
{id:'skin-cloud',name:'Nuvem',rarity:'Comum',price:10,emoji:'☁️',bg:'#8ddcff'},
{id:'skin-mint',name:'Menta',rarity:'Comum',price:10,emoji:'🟩',bg:'#62dca4'},
{id:'skin-berry',name:'Amora',rarity:'Rara',price:20,emoji:'🫐',bg:'#8a73e8'},
{id:'skin-ice',name:'Gelo',rarity:'Rara',price:20,emoji:'🧊',bg:'#6bdcff'},
{id:'skin-neon',name:'Neon',rarity:'Lendária',price:50,emoji:'💜',bg:'#c45cff'},
{id:'skin-crown',name:'Coroa',rarity:'Lendária',price:50,emoji:'👑',bg:'#f4c84f'},
{id:'skin-sun',name:'Solzinho',rarity:'Comum',price:10,emoji:'🌞',bg:'#ffbd4a'},
{id:'skin-watermelon',name:'Melancia',rarity:'Comum',price:10,emoji:'🍉',bg:'#ff718c'},
{id:'skin-lemon',name:'Limão',rarity:'Comum',price:10,emoji:'🍋',bg:'#d7ec54'},
{id:'skin-orange',name:'Laranja',rarity:'Comum',price:10,emoji:'🍊',bg:'#ff9d42'},
{id:'skin-frog',name:'Sapinho',rarity:'Comum',price:10,emoji:'🐸',bg:'#78d85e'},
{id:'skin-chick',name:'Pintinho',rarity:'Comum',price:10,emoji:'🐥',bg:'#ffe16a'},
{id:'skin-panda',name:'Panda',rarity:'Comum',price:10,emoji:'🐼',bg:'#d8d8e8'},
{id:'skin-ghost',name:'Fantasma',rarity:'Comum',price:10,emoji:'👻',bg:'#c7c9ff'},
{id:'skin-heart',name:'Coração',rarity:'Comum',price:10,emoji:'💖',bg:'#ff78bd'},
{id:'skin-star',name:'Estrelinha',rarity:'Comum',price:10,emoji:'⭐',bg:'#ffd65b'},
{id:'skin-mushroom',name:'Cogumelo',rarity:'Comum',price:10,emoji:'🍄',bg:'#f27b70'},
{id:'skin-turtle',name:'Tartaruga',rarity:'Comum',price:10,emoji:'🐢',bg:'#63c99a'},
{id:'skin-robot',name:'Robô',rarity:'Rara',price:20,emoji:'🤖',bg:'#69b9e8'},
{id:'skin-alien',name:'Alien',rarity:'Rara',price:20,emoji:'👽',bg:'#83d66a'},
{id:'skin-fox',name:'Raposa',rarity:'Rara',price:20,emoji:'🦊',bg:'#ff9855'},
{id:'skin-cat',name:'Gatinho',rarity:'Rara',price:20,emoji:'🐱',bg:'#e9a6d0'},
{id:'skin-shark',name:'Tubarão',rarity:'Rara',price:20,emoji:'🦈',bg:'#67b9d9'},
{id:'skin-bat',name:'Morcego',rarity:'Rara',price:20,emoji:'🦇',bg:'#9b83d8'},
{id:'skin-unicorn',name:'Unicórnio',rarity:'Rara',price:20,emoji:'🦄',bg:'#e8a4ed'},
{id:'skin-koala',name:'Coala',rarity:'Rara',price:20,emoji:'🐨',bg:'#aeb9c9'},
{id:'skin-octopus',name:'Polvinho',rarity:'Rara',price:20,emoji:'🐙',bg:'#e77ba9'},
{id:'skin-dragon',name:'Dragão',rarity:'Lendária',price:50,emoji:'🐉',bg:'#e75a62'},
{id:'skin-phoenix',name:'Fênix',rarity:'Lendária',price:50,emoji:'🔥',bg:'#ff914d'},
{id:'skin-galaxy',name:'Galáxia',rarity:'Lendária',price:50,emoji:'🌌',bg:'#8062e9'},
{id:'skin-diamond',name:'Diamante',rarity:'Lendária',price:50,emoji:'💎',bg:'#5bdcf0'},
{id:'skin-lightning',name:'Trovão',rarity:'Lendária',price:50,emoji:'⚡',bg:'#f5d34e'},
{id:'skin-king',name:'Rei',rarity:'Lendária',price:50,emoji:'🤴',bg:'#f0b94f'},
{id:'skin-rocket',name:'Foguete',rarity:'Lendária',price:50,emoji:'🚀',bg:'#ed8060'},
{id:'skin-rainbow',name:'Arco-íris',rarity:'Lendária',price:50,emoji:'🌈',bg:'#e58acb'},
{id:'skin-crystal',name:'Cristal',rarity:'Lendária',price:50,emoji:'🔮',bg:'#b18aff'},
{id:'skin-shadow',name:'Sombra',rarity:'Épica',price:30,emoji:'🌑',bg:'#635b83'},
{id:'skin-samurai',name:'Samurai',rarity:'Épica',price:30,emoji:'🥷',bg:'#b94f63'},
{id:'skin-cyber',name:'Cyber',rarity:'Épica',price:30,emoji:'🦾',bg:'#42b9c9'},
{id:'skin-volcano',name:'Vulcão',rarity:'Épica',price:30,emoji:'🌋',bg:'#ef684c'},
{id:'skin-portal',name:'Portal',rarity:'Épica',price:30,emoji:'🌀',bg:'#8265d9'},
{id:'skin-ninja',name:'Ninja',rarity:'Épica',price:30,emoji:'🗡️',bg:'#34394c'},
{id:'skin-comet',name:'Cometa',rarity:'Épica',price:30,emoji:'☄️',bg:'#e68b52'},
{id:'skin-aurora',name:'Aurora',rarity:'Épica',price:30,emoji:'✨',bg:'#57b8a7'},
{id:'skin-magma',name:'Magma',rarity:'Épica',price:30,emoji:'🌋',bg:'#ed563d'},
{id:'skin-astral',name:'Astral',rarity:'Lendária',price:50,emoji:'🌠',bg:'#6751c9'},
{id:'skin-pirata',name:'Pirata',rarity:'Rara',price:20,emoji:'🏴‍☠️',bg:'#9a7548'},
{id:'skin-bolha',name:'Bolha',rarity:'Comum',price:10,emoji:'🫧',bg:'#72d9e9'},
{id:'skin-robot-gold',name:'Robô Dourado',rarity:'Lendária',price:50,emoji:'🤖',bg:'#d9a72e'}
];
function rarityClass(r){return ({'Comum':'common','Rara':'rare','Épica':'epic','Lendária':'legendary'})[r]||'common'}
function skinCard(s,owned,forFlight=false){return `<div class="skin ${owned?'owned':''}"><div class="avatar" style="--skin-bg:${s.bg||'#b98cff'}">${s.emoji}</div><b>${s.name}</b><p class="rarity-${rarityClass(s.rarity)}">${s.rarity}</p>${forFlight?(save.equipped===s.id?'<button disabled>Equipada ✓</button>':`<button onclick="equipSkin('${s.id}')">Equipar</button>`):(owned?`<button onclick="equipSkin('${s.id}')">${save.equipped===s.id?'Equipada ✓':'Equipar'}</button>`:`<button onclick="buySkin('${s.id}')">🪙 ${s.price} moedas</button>`)}</div>`}
function renderShop(){$('skinGrid').innerHTML=skins.map(s=>skinCard(s,save.owned.includes(s.id))).join('')}
function renderFlightSkins(){let grid=$('flightSkinGrid');if(!grid)return;grid.innerHTML=skins.filter(s=>save.owned.includes(s.id)).map(s=>skinCard(s,true,true)).join('')}
function equipSkin(id){if(!save.owned.includes(id))return;save.equipped=id;persist();toast('Skin equipada!')}
function buySkin(id){let s=skins.find(x=>x.id===id);if(!s||save.owned.includes(id))return;if(save.coins<s.price){toast('Moedas insuficientes!');return}save.coins-=s.price;save.owned.push(id);persist();toast('Skin '+s.name+' desbloqueada!')}
function checkSpin(){let today=new Date().toLocaleDateString('en-CA');let available=save.lastSpin!==today;$('spinBtn').disabled=!available;$('spinBtn').style.opacity=available?'1':'.5';$('spinStatus').textContent=available?'Disponível agora':'Volte amanhã'}
const PRIZES=[['5 🪙','coins',5,.40],['10 🪙','coins',10,.22],['Comum','skin','Comum',.14],['Rara','skin','Rara',.11],['Épica','skin','Épica',.06],['50 🪙','coins',50,.045],['Lendária','skin','Lendária',.015],['100 🪙','coins',100,.01]];
function spinWheel(){let today=new Date().toLocaleDateString('en-CA');if(save.lastSpin===today){toast('Volte amanhã!');return}let r=Math.random(),i=0;while(i<7&&r>PRIZES[i][3]){r-=PRIZES[i][3];i++}let [,type,v]=PRIZES[i],result;if(type==='coins'){save.coins+=v;result='Você ganhou '+v+' moedas!'}else{let c=skins.filter(x=>x.rarity===v&&!save.owned.includes(x.id));if(c.length){let k=c[Math.floor(Math.random()*c.length)];save.owned.push(k.id);result='Você ganhou '+k.emoji+' '+k.name+' ('+v+')!'}else{let f={Comum:10,Rara:20,'Épica':30,'Lendária':50}[v];save.coins+=f;result='Skins repetidas: +'+f+' moedas.'}}save.lastSpin=today;localStorage.setItem('mrzSave',JSON.stringify(save));$('spinBtn').disabled=true;$('wheelMessage').textContent='Girando...';$('wheel').style.transform=`rotate(${1800-i*45-22.5}deg)`;setTimeout(()=>{updateUI();$('wheelMessage').textContent=result;toast(result)},3100)}
PRIZES.forEach((p,i)=>{let e=document.createElement('i');e.textContent=p[0];e.style.transform=`translate(-50%,-50%) rotate(${i*45+22.5}deg) translateY(-92px)`;$('wheel').appendChild(e)});
// MRZ FLYGHT: jogo de habilidade simples, sem apostas ou compras.
const canvas=$('flightCanvas'),ctx=canvas.getContext('2d');let player,blocks,score,running,frame,raf,waiting;
function drawIdle(){ctx.clearRect(0,0,560,340);flightSky(ctx,0);ctx.fillStyle='#a98aff';ctx.font='bold 20px system-ui';ctx.textAlign='center';ctx.fillText('MRZ FLYGHT',280,150);ctx.fillStyle='#c8bddb';ctx.font='14px system-ui';ctx.fillText('Toque em Começar para jogar',280,175)}
function startFlight(){cancelAnimationFrame(raf);player={x:115,y:165,vy:0};blocks=[];score=0;frame=0;running=true;waiting=true;$('score').textContent=0;$('gameMessage').textContent='Boa sorte! Desvie dos blocos.';raf=requestAnimationFrame(loop)}
function flap(){if(!running){startFlight();return}waiting=false;player.vy=-5.4}
function endFlight(){running=false;cancelAnimationFrame(raf);if(score>save.best){save.best=score;persist()}$('gameMessage').textContent='Fim de jogo! Você fez '+score+' ponto(s). Toque em Começar para tentar de novo.';drawScene()}
function drawScene(){ctx.clearRect(0,0,560,340);flightSky(ctx,frame);blocks.forEach(b=>{ctx.fillStyle='#8b5cf6';ctx.fillRect(b.x,0,48,b.gapY);ctx.fillRect(b.x,b.gapY+112,48,340);ctx.fillStyle='#b99aff';ctx.fillRect(b.x-4,b.gapY-12,56,12);ctx.fillRect(b.x-4,b.gapY+112,56,12)});let activeSkin=skins.find(s=>s.id===save.equipped)||skins[0];if(activeSkin.id==='skin-default'){ctx.fillStyle='#d7c2ff';ctx.fillRect(player.x-14,player.y-14,28,28);ctx.fillStyle='#35234d';ctx.fillRect(player.x-7,player.y-5,5,6);ctx.fillRect(player.x+4,player.y-5,5,6)}else{ctx.font='30px system-ui';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(activeSkin.emoji,player.x,player.y);ctx.textBaseline='alphabetic'}ctx.fillStyle='#fff';ctx.font='bold 18px system-ui';ctx.textAlign='left';ctx.fillText(score,18,28)}
function loop(){if(!running)return;if(waiting){drawScene();ctx.textAlign='center';ctx.fillText('Toque para voar',280,110);raf=requestAnimationFrame(loop);return}frame++;player.vy+=.27;player.y+=player.vy;if(frame%92===0)blocks.push({x:580,gapY:65+Math.random()*130,passed:false});blocks.forEach(b=>{b.x-=2.7;if(!b.passed&&b.x+48<player.x){b.passed=true;score++;$('score').textContent=score}});blocks=blocks.filter(b=>b.x>-60);let hit=player.y<10||player.y>330||blocks.some(b=>player.x+12>b.x&&player.x-12<b.x+48&&(player.y-12<b.gapY||player.y+12>b.gapY+112));drawScene();if(hit){endFlight();return}raf=requestAnimationFrame(loop)}
canvas.addEventListener('pointerdown',e=>{e.preventDefault();flap()});document.addEventListener('keydown',e=>{if(e.code==='Space'&&$('games').classList.contains('active')&&$('flightArea').classList.contains('on')){e.preventDefault();flap()}});

// Estado e controles básicos: a simulação de carro/moto é carregada pelo motor 3D.
const driveState={car:null,moto:null};
function driveSetup(type){const canvas=$(type==='car'?'carCanvas':'motoCanvas');return {type,canvas,ctx:canvas.getContext('2d'),running:false,raf:0,keys:{left:false,right:false,gas:false,brake:false},vehicle:type==='car'?'BMW M4':'Kawasaki Ninja H2',distance:0,got:0,last:0}}
function drawDrive(st){} // O módulo drive3d.js substitui esta função após o WebGL inicializar.
function selectVehicle(type,name){const st=driveState[type]||(driveState[type]=driveSetup(type));st.vehicle=name;$(type+'Vehicle').textContent=name;if(window.MRZ3DDrive&&window.drawDrive)drawDrive(st)}
function openDrive(type){$('drive'+(type==='car'?'Car':'Moto')+'Area').scrollIntoView({behavior:'smooth',block:'start'});const st=driveState[type]||(driveState[type]=driveSetup(type));if(window.MRZ3DDrive)drawDrive(st)}
function holdDrive(type,key,on){const st=driveState[type]||(driveState[type]=driveSetup(type));st.keys[key]=on}
['car','moto'].forEach(type=>{const st=driveState[type]=driveSetup(type);$(type+'Best').textContent=(localStorage.getItem('mrz_'+type+'_Best')||'0')+' m'});
function openGame(g){showPage('games');if(g!=='car'&&g!=='moto'&&window.MRZ3DDrive)window.MRZ3DDrive.pause();else if(window.MRZ3DDrive){const other=g==='car'?'moto':'car';const os=window.MRZ3DDrive.state(other);if(os&&os.running){os.running=false;cancelAnimationFrame(os.raf)}}let id={flight:'flightArea',car:'driveCarArea',moto:'driveMotoArea',wheel:'rouletteArea'}[g];document.querySelectorAll('.gp').forEach(p=>p.classList.toggle('on',p.id===id));document.querySelectorAll('[data-g]').forEach(b=>b.classList.toggle('on',b.dataset.g===g));if(g!=='flight'&&running){running=false;cancelAnimationFrame(raf);drawIdle()}if(driveState[g])drawDrive(driveState[g])}
drawIdle();updateUI();document.querySelector('[data-g=flight]').classList.add('on');

