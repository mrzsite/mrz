// Abas e inventário da loja V12.

let inv=false,invGame='flight';
const row=document.querySelector('#shop [data-s]').parentNode;
row.style.gridTemplateColumns='repeat(4,1fr)';
row.querySelectorAll('[data-s]').forEach(b=>{b.textContent={flight:'🟪 Flyght',car:'🚗 Carro',moto:'🏍️ Moto'}[b.dataset.s];b.onclick=()=>{inv=false;shopTab=b.dataset.s;renderShop()}});
const ib=document.createElement('button');ib.id='invBtn';ib.textContent='🎒 Inventário';ib.onclick=()=>{inv=true;renderShop()};row.appendChild(ib);
const sel=document.createElement('div');sel.id='invSel';sel.className='tabs';sel.style.gridTemplateColumns='repeat(3,1fr)';
[['flight','Flyght'],['car','Carro'],['moto','Moto']].forEach(([k,n])=>{let b=document.createElement('button');b.dataset.i=k;b.textContent='Minhas: '+n;b.onclick=()=>{invGame=k;renderShop()};sel.appendChild(b)});
row.after(sel);
const baseShop=renderShop;
renderShop=function(){if(inv)shopTab=invGame;baseShop();sel.style.display=inv?'grid':'none';ib.classList.toggle('on',inv);sel.querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.i===invGame));if(!inv)return;
row.querySelectorAll('[data-s]').forEach(b=>b.classList.remove('on'));
const c=SHOP[invGame],cards=[...$('skinGrid').children];let n=0;c.list().forEach((s,i)=>{if(save[c.own].includes(s.id))n++;else cards[i].remove()});
$('skinGrid').insertAdjacentHTML('afterbegin',`<p id="invInfo">Você tem ${n} de ${c.list().length} skins</p>`)};
renderShop();

