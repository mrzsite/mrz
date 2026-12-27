// MRZ Drive Car — física específica de carro e entrada do jogo.
(()=>{const config={type:'car',vehicle:'BMW M4',turnScale:1,lean:false};
 function update(st,dt,k,phys){const target=k.brake?phys.brake:k.gas?phys.accel:phys.coast,rate=k.brake?phys.brakeRate:phys.accelRate;st.v+=(target-st.v)*rate*dt;const turn=(k.left?1:0)-(k.right?1:0),turnMul=.5+st.v*1.5;if(turn)st.h+=turn*phys.turnBase*turnMul*dt;else st.h+=(Math.round(st.h/(Math.PI/2))*(Math.PI/2)-st.h)*phys.snapBack*dt;st.bodyRoll=turn*.09*st.v;st.leanAngle=0}
 window.MRZCarGame={config,update,start(){if(window.MRZ3DDrive)window.MRZ3DDrive.start('car')},getState(){return window.MRZ3DDrive&&window.MRZ3DDrive.state?window.MRZ3DDrive.state('car'):null}};
})();
