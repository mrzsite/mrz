// MRZ Drive Moto — física específica de moto, inclinação e entrada do jogo.
(()=>{const config={type:'moto',vehicle:'Kawasaki Ninja H2',turnScale:1.18,lean:true};
 function update(st,dt,k,phys){const target=k.brake?.035:k.gas?.78:.24,rate=k.brake?.15:.052;st.v+=(target-st.v)*rate*dt;const turn=(k.left?1:0)-(k.right?1:0),turnMul=.58+st.v*1.72;if(turn)st.h+=turn*phys.turnBase*config.turnScale*turnMul*dt;else st.h+=(Math.round(st.h/(Math.PI/2))*(Math.PI/2)-st.h)*phys.snapBack*1.12*dt;st.leanAngle=turn*.42*(.2+st.v*1.1);st.bodyRoll=0}
 window.MRZMotoGame={config,update,start(){if(window.MRZ3DDrive)window.MRZ3DDrive.start('moto')},getState(){return window.MRZ3DDrive&&window.MRZ3DDrive.state?window.MRZ3DDrive.state('moto'):null}};
})();
