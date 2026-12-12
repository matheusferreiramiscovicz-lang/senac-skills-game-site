/* Camadas de mundo e mecânicas. Sprites originais desenhados em canvas. */
const WORLD_STYLE=[
 {accent:'#a6f087',light:'#fff1b0',label:'JARDINS DA AURORA',hazard:'Pulso do relógio',tip:'Colete os cristais. Desvie dos círculos dourados.'},
 {accent:'#7ce4bd',light:'#b4ffd7',label:'BOSQUE DOS ECOS',hazard:'Raízes despertas',tip:'Memorize as placas. Os números ajudam a reconhecer cada cor.'},
 {accent:'#b8a0ff',light:'#99eaff',label:'GRUTA DOS REFLEXOS',hazard:'Ressonância cristalina',tip:'Ative os dois faróis e alcance o portal.'},
 {accent:'#55ffe0',light:'#ff72bd',label:'DISTRITO ELÉTRICO',hazard:'Descarga da central',tip:'Recolha as chaves e saia das áreas de descarga.'},
 {accent:'#ffd18b',light:'#ffe5a3',label:'VALE DAS RUNAS',hazard:'Areia movediça',tip:'Observe as runas. Use a esquiva para atravessar o perigo.'},
 {accent:'#ffb19b',light:'#ffdaac',label:'MARÉS DO ENTARDECER',hazard:'Impacto da maré',tip:'Ative os faróis. A maré anuncia onde vai atingir.'},
 {accent:'#f1adff',light:'#ffc886',label:'ARQUIVO CELESTE',hazard:'Selo arcano',tip:'Reúna os pergaminhos e evite os selos luminosos.'},
 {accent:'#a7c6ff',light:'#c4d5ff',label:'CUME DAS ESTRELAS',hazard:'Chuva estelar',tip:'Repita a sequência final sob as estrelas.'}
];
const WORLD_ART={};
function worldArt(i){if(WORLD_ART[i])return WORLD_ART[i];const c=WORLD_STYLE[i];return WORLD_ART[i]={
 lantern:spr2(9,22,()=>{R(4,4,1,18,'#3c4059');R(1,20,7,2,'#25293d');R(1,3,7,7,'#25293d');R(2,4,5,5,c.light);R(3,4,1,4,'#fff6dc');T(0,0,9,4,'#343a55');R(2,9,5,1,c.accent)}),
 fern:spr2(19,13,()=>{for(let k=0;k<5;k++){const x=9+(k-2)*3,y=Math.abs(k-2)*2;R(x,y,2,12-y,mix(c.accent,0,.62));R(x-2,y+2,3,2,mix(c.accent,0,.38));R(x+1,y+5,3,2,mix(c.accent,0,.48))}}),
 beacon:spr2(10,18,()=>{rk(1,12,8,6,'#54627e');rk(3,7,4,6,'#8693b1');disc(5,5,4,c.accent);disc(4,4,2,'#efffff');R(4,0,2,2,c.light)}),
 portal:spr2(17,27,()=>{rk(0,6,4,21,'#596583');rk(13,6,4,21,'#596583');rk(2,2,13,5,'#8c9bb4');R(5,0,7,2,c.accent);for(let y=8;y<27;y+=4){R(1,y,2,1,c.accent);R(14,y,2,1,c.accent)}R(5,8,7,19,c.accent+'55');R(7,9,2,16,c.light+'aa')})
}}
function glow(x,y,rx,ry,color,alpha){X.save();X.globalAlpha=alpha;const g=X.createRadialGradient(x,y,0,x,y,rx);g.addColorStop(0,color);g.addColorStop(1,color+'00');X.fillStyle=g;X.translate(x,y);X.scale(1,ry/rx);X.beginPath();X.arc(0,0,rx,0,Math.PI*2);X.fill();X.restore()}
const terrainCache=[];
function terrain(i){if(terrainCache[i])return terrainCache[i];const cv=document.createElement('canvas');cv.width=160;cv.height=100;const prev=X;X=cv.getContext('2d');
 const c=WORLD_STYLE[i];
 // Expanding tile rows make the walkable surface recede into the scene.
 if([0,2,3,6,7].includes(i)){const stone=['#c4b383','#498d72','#71668b','#37475c','#c4a270','#a16e48','#777d99','#657a98'][i];for(let y=65;y<100;y+=5){const depth=(y-60)/40,tw=7+Math.round(depth*9),left=i===6?62-(y-65)*.3:0,right=i===6?98+(y-65)*.3:160;for(let x=left-20;x<right;x+=tw){const xx=x+((y%2)*tw/2);if(xx<left||xx+tw>right)continue;R(xx,y,tw-1,4,stone+'45');R(xx,y,tw-1,1,c.light+'22');R(xx,y+4,tw,1,'#07132344')}}}
 if(i===1){for(let j=0;j<55;j++){const x=(j*53)%160,y=65+(j*17)%34;R(x,y,1,2,'#9fc87e44');R(x-1,y+1,3,1,'#76b97d33')}}
 if(i===4){for(let y=67;y<100;y+=6)for(let x=0;x<160;x+=3)R(x,y+Math.sin(x*.09+y)*2,2,1,'#fff2c333')}
 if(i===5){for(let y=66;y<100;y+=9){R(0,y,160,1,'#ffe5b333');for(let x=8;x<160;x+=23){R(x,y+2,1,1,'#392b38');R(x,y+6,1,1,'#392b38')}}}
 X=prev;return terrainCache[i]=cv}
const baseFar=drawFar;drawFar=function(i,t){baseFar(i,t);X.drawImage(terrain(i),0,0)};
const baseScene=drawScene;
drawScene=function(w,t){baseScene(w,t);const c=WORLD_STYLE[w.i],art=worldArt(w.i);
 // Light pools and anchored foreground move relative to the player, not the clock.
 if(!SET.reduced){glow(34,65,28,19,c.light,.14);glow(133,68,24,18,c.accent,.16)}
 const offset=(w.px-80)*.035;
 [-4,155].forEach((x,j)=>{glow(x+5,79,15,20,c.light,.22);putB(art.lantern,x+5,92+j*4)});
 [0,17,133,153].forEach((x,j)=>{X.save();X.globalAlpha=.92;putB(art.fern,x-offset,103+(j%2)*2);X.restore()});
 if(w.play&&w.dash>0){glow(w.px,w.py-5,12,8,c.accent,.5)}
};
// Replace the decorative drifting ground layer with fixed perspective details.
drawNear=function(i,t){if(SET.reduced)return;const c=WORLD_STYLE[i];for(let j=0;j<10;j++){const x=(j*47+i*19)%160,y=92+(j%3)*3;R(x,y,2,1,c.accent+'45')}};
cGoal=function(w,done){w.px=12;w.py=88;const art=worldArt(w.i),c=WORLD_STYLE[w.i],points=[{x:57,y:74,on:false},{x:109,y:91,on:false}];
 // Keep every checkpoint reachable even when random props spawn nearby.
 w.ob=w.ob.filter(o=>!points.some(p=>Math.abs(o.x-p.x)<16&&Math.abs(o.y-p.y)<12));
 w.draw=t=>{points.forEach(p=>{glow(p.x,p.y-6,12,12,c.accent,p.on?.45:.15);putB(art.beacon,p.x,p.y);if(p.on)R(p.x-2,p.y-5,4,2,'#fff')});glow(150,78,14,22,c.accent,points.every(p=>p.on)?.5:.12);putB(art.portal,150,92)};
 w.tick=()=>{points.forEach(p=>{if(!p.on&&Math.hypot(w.px-p.x,w.py-p.y)<8){p.on=true;w.checkpoint={x:p.x,y:p.y};w.hp=Math.min(3,w.hp+1);w.happy=30;w.fx.push({x:p.x,y:p.y-9,t:0,c:c.accent})}});const n=points.filter(p=>p.on).length;$('#chal').textContent=`Faróis: ${n}/2 · ${n===2?'Portal aberto!':'Ative os dois faróis.'}`;if(n===2&&w.px>142&&w.py>79)done()};
};
const baseHurt=hurt;hurt=function(w,e){const fatal=w.hp===1&&w.inv<=0;baseHurt(w,e);if(fatal&&w.checkpoint){w.px=w.checkpoint.x;w.py=w.checkpoint.y;w.inv=50}};
const baseMem=cMem;cMem=function(w,k,done){baseMem(w,k,done);const draw=w.draw;w.draw=t=>{draw(t);[32,64,96,128].forEach((x,i)=>{X.fillStyle='#ffffff';X.font='5px monospace';X.textAlign='center';X.fillText(String(i+1),x,86)})}};
// Sparkling collectible sprites with stronger silhouettes.
SPR.gemB=spr2(9,12,()=>{T(0,0,9,5,'#d2fbff');V(0,5,9,7,'#399dc8');T(3,1,4,4,'#fff');R(2,5,2,3,'#82eeff')});
SPR.key=spr2(13,8,()=>{disc(4,4,4,'#b77b35');disc(4,3,3,'#ffe199');disc(4,3,1,'#54465b');R(6,3,7,2,'#ffdc7c');R(9,4,2,3,'#e8af50');R(12,4,1,2,'#e8af50')});
