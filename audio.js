// mrz Audio V14 — síntese Web Audio com perfis de carro e moto.
(()=>{
 let ctx=null,master=null,osc=[],gains=[],muted=localStorage.getItem('mrzMuted')==='1',started=false,lastGear=0,lastSpeed=0,lastBrake=false,profile='v12',lastBackfire=0;
 const AC=window.AudioContext||window.webkitAudioContext;
 const profiles={v12:{base:42,cyl:12,shape:'sawtooth',volume:.20},four:{base:30,cyl:4,shape:'triangle',volume:.16},turbo:{base:36,cyl:4,shape:'sawtooth',volume:.19},bike:{base:58,cyl:4,shape:'sawtooth',volume:.17}};
 function start(type='car'){if(!AC)return false;profile=type==='moto'?'bike':(type==='car'?'v12':type);if(!profiles[profile])profile='v12';if(!ctx){ctx=new AC();master=ctx.createGain();master.gain.value=muted?0:profiles[profile].volume;master.connect(ctx.destination);for(let i=0;i<12;i++){const o=ctx.createOscillator(),g=ctx.createGain();o.type=profiles[profile].shape;o.frequency.value=55*(i+1);g.gain.value=0;o.connect(g);g.connect(master);o.start();osc.push(o);gains.push(g)}}if(ctx.state==='suspended')ctx.resume();started=true;return true}
 function setProfile(type,vehicle=''){const n=String(vehicle).toLowerCase();profile=type==='moto'?'bike':(/hatch|street|compact|civic|golf|rs3/.test(n)?'turbo':(/sedan|sedã|suv|four|4 cilindros/.test(n)?'four':'v12'))}
 function update(st){if(!started||!ctx||ctx.state!=='running')return;const pr=profiles[profile]||profiles.v12,speed=Math.max(0,Number(st.v)||0),keys=st.keys||{},max=profile==='bike'?1.15:1,rpm=Math.min(profile==='bike'?14500:8500,900+speed*(profile==='bike'?11200:7600)),gear=Math.max(1,Math.min(6,Math.floor(speed*6)+1)),throttle=keys.gas?1:keys.brake?.05:.48;
  if(keys.brake&&!lastBrake)brake();lastBrake=!!keys.brake;
  osc.forEach((o,i)=>{const active=i<pr.cyl;const harmonic=(i+1);o.frequency.setTargetAtTime((rpm/60)*harmonic*(profile==='bike'?1.12:1),ctx.currentTime,.045);gains[i].gain.setTargetAtTime(active?(1/harmonic**1.25)*(.025+throttle*.075+speed*.035):0,ctx.currentTime,.06)});
  if(gear!==lastGear&&lastGear&&Math.abs(speed-lastSpeed)>.025)blip(gear>lastGear?1.16:.82,.09);lastGear=gear;
  if(lastSpeed-speed>.16&&speed>.15&&performance.now()-lastBackfire>500){backfire();lastBackfire=performance.now()}lastSpeed=speed;
 }
 function blip(mult=1,dur=.1){if(!ctx||!started)return;osc.forEach(o=>o.frequency.setTargetAtTime(o.frequency.value*mult,ctx.currentTime,.012));setTimeout(()=>{if(ctx&&started)osc.forEach((o,i)=>o.frequency.setTargetAtTime((profiles[profile].base/60)*(i+1),ctx.currentTime,.07))},dur*1000)}
 function noise(freq,dur,vol){if(!ctx||!started||ctx.state!=='running')return;const n=ctx.createBufferSource(),b=ctx.createBuffer(1,Math.ceil(ctx.sampleRate*dur),ctx.sampleRate),a=b.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=(Math.random()*2-1)*(1-i/a.length)**2;n.buffer=b;const f=ctx.createBiquadFilter();f.type='lowpass';f.frequency.value=freq;const g=ctx.createGain();g.gain.value=vol;n.connect(f);f.connect(g);g.connect(master);n.start();n.stop(ctx.currentTime+dur)}
 function backfire(){noise(1350,.13,.12)}function hit(){noise(260,.38,.36);blip(.42,.16)}function brake(){noise(850,.1,.045)}function skid(){noise(520,.16,.035)}
 function toggle(){muted=!muted;localStorage.setItem('mrzMuted',muted?'1':'0');if(master&&ctx)master.gain.setTargetAtTime(muted?0:(profiles[profile].volume),ctx.currentTime,.04);return muted}
 function stop(){started=false;lastGear=0;lastSpeed=0;lastBrake=false;if(ctx&&ctx.state==='running')ctx.suspend()}
 window.MRZAudio={start,update,hit,brake,skid,toggle,stop,setProfile,get muted(){return muted},get started(){return started}};
})();