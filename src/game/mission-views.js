function paintAna(ctx,x,y,scale,mood=0) {
  ctx.save();ctx.translate(x,y);ctx.scale(scale,scale);
  const px=(x,y,w,h,color)=>{ctx.fillStyle=color;ctx.fillRect(x,y,w,h);};
  px(-4,-19,8,10,'#2e253a');px(-5,-17,10,9,'#342943');px(-3,-17,6,6,'#cd905f');
  px(-3,-18,5,2,'#342943');px(-3,-15,1,1,'#282437');px(2,-15,1,1,'#282437');
  if(mood===2){px(-2,-13,4,1,'#f8cf98');px(-1,-12,2,1,'#ac5245');}
  else if(mood===3){px(-2,-12,1,1,'#7f463e');px(-1,-13,3,1,'#7f463e');}
  else px(-1,-13,2,1,'#9a594b');
  px(-4,-11,8,7,'#517f86');px(-2,-11,3,1,'#e2cc99');px(3,-10,2,7,'#b58a66');
  px(-5,-8,1,5,'#cd905f');px(-3,-4,3,3,'#324456');px(1,-4,3,3,'#324456');
  px(-4,-1,4,1,'#312f3d');px(1,-1,4,1,'#312f3d');ctx.restore();
}

/* Small, stateful pixel scenes used by the workbench and the closing exhibit. */
function drawWorkScene(cv, i, view={}, t=1) {
  const g=cv.getContext('2d'), w=cv.width, h=cv.height;
  const {step=0,outcome,preview,bad,inspected,packed=[],history=[],items=[]}=view;
  const rect=(x,y,a,b,c)=>{g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),a,b);};
  const text=(label,x,y,c='#fff0c4',size=9)=>{g.fillStyle=c;g.font='bold '+size+'px monospace';g.fillText(label,x,y);};
  const line=(points,c,width=2)=>{g.strokeStyle=c;g.lineWidth=width;g.beginPath();points.forEach(([x,y],n)=>n?g.lineTo(x,y):g.moveTo(x,y));g.stroke();};
  const person=(x,y,j,mood=0,size=36)=>{
    g.imageSmoothingEnabled=false;
    g.drawImage(chFrame(CH[j%CH.length],'f',0,mood),Math.round(x-size/3),Math.round(y-size),Math.round(size*2/3),size);
  };
  const sign=(label,x,y,a,c='#182b3e')=>{rect(x,y,a,16,c);text(label,x+5,y+11);};
  const wash=(x,y,rx,color,alpha)=>{
    const glow=g.createRadialGradient(x,y,0,x,y,rx);
    glow.addColorStop(0,color);glow.addColorStop(1,color+'00');
    g.save();g.globalAlpha=alpha;g.fillStyle=glow;g.fillRect(x-rx,y-rx,rx*2,rx*2);g.restore();
  };
  const food=(x,y,kind)=>{
    if(kind==='fruit'){rect(x+3,y-3,3,3,'#86b76d');rect(x,y,9,8,'#c64344');rect(x+2,y+1,3,2,'#ef8f59');}
    else if(kind==='bread'){rect(x+1,y,12,7,'#d69a52');rect(x+3,y-2,8,2,'#eeb770');rect(x+4,y+1,2,4,'#f3d395');rect(x+8,y+1,2,4,'#f3d395');}
    else {rect(x,y-1,13,9,'#83bc99');rect(x+4,y+1,5,5,'#b87746');}
  };
  const book=(x,y,n)=>{
    const c=['#33436f','#47738a','#a8595d','#287c75'][n];
    rect(x+2,y+2,32,44,'#281c27');rect(x,y,32,43,c);
    rect(x+2,y+2,2,39,'#252746');rect(x+7,y+5,20,1,'#edd4a9');
    if(n===0){
      rect(x+12,y+17,10,10,'#f5c874');rect(x+16,y+16,8,7,c);
      rect(x+9,y+12,2,2,'#fff1c4');rect(x+25,y+26,2,2,'#fff1c4');
    }else if(n===1){
      line([[x+7,y+25],[x+24,y+15],[x+26,y+22],[x+10,y+32],[x+7,y+25]],'#c9e8e2',1);
      for(let j=0;j<4;j++)rect(x+10+j*4,y+28-j*4,2,2,'#f5e1b7');
    }else if(n===2){
      rect(x+15,y+12,10,10,'#f5d29d');rect(x+7,y+27,9,5,'#633c58');rect(x+9,y+23,5,4,'#713d57');
      rect(x+17,y+28,12,4,'#784454');
    }else{
      line([[x+8,y+17],[x+15,y+27],[x+20,y+18],[x+25,y+24]],'#a9d9c1',1);
      [[8,17],[15,27],[20,18],[25,24]].forEach(([a,b])=>rect(x+a-1,y+b-1,3,3,'#ffdc96'));
    }
    rect(x+9,y+35,15,2,'#e0c194');
  };
  g.clearRect(0,0,w,h);
  if(i===0){
    const green=preview==='fila'||outcome==='fila';
    const openRoute=green||view.route===1;
    const x=green?115-30*t:24+91*t, y=green?101-6*t:116-15*t;
    rect(0,0,w,144,'#9cd6db');rect(0,74,w,70,'#4f6470');rect(0,88,w,2,'#909b94');
    rect(20,51,202,9,'#0c638f');rect(18,37,206,16,'#268cba');rect(18,37,206,3,'#9ee6e7');
    [27,205].forEach(n=>rect(n,59,5,26,'#233d52'));
    text('POSTO DO BAIRRO',31,48);
    rect(33,58,163,3,'#f2bd83');wash(108,71,58,'#f6c881',.38);
    [78,144].forEach((n,j)=>{rect(n,64,19,21,j?'#e4b46a':'#b5d8c1');rect(n+3,67,13,8,'#263f4f');text(j?'03':'01',n+4,74);});
    for(const n of [130,145,160]){rect(n-1,95,10,2,'#323f4b');rect(n,92,8,3,'#e37642');rect(n+2,88,4,4,'#ed9557');rect(n+2,90,4,1,'#fff1c8');}
    const arrow=openRoute?[[26,128],[72,128],[85,116],[85,108]]:[[26,128],[104,128],[120,117],[145,117]];
    const head=openRoute?[[81,112],[85,108],[89,112]]:[[139,113],[145,117],[139,121]];
    line(arrow,openRoute?'#b0ebaa':'#ffe4a0',3);line(head,openRoute?'#b0ebaa':'#ffe4a0',2);
    person(245,95,1,green?2:0);rect(239,71,11,10,'#1c82be');rect(244,72,2,8,'#c4e0e6');
    rect(x-19,y,39,3,'#263749');rect(x-18,y-7,37,8,'#ab414d');rect(x-11,y-13,23,6,'#ab414d');rect(x-8,y-12,16,4,'#d0e7df');rect(x-13,y+1,7,4,'#1b2938');rect(x+9,y+1,7,4,'#1b2938');
    sign(green?'FILA REDIRECIONADA':'BOMBA 03 ISOLADA',177,8,133,green?'#1f5c52':'#324151');
  }else if(i===1){
    const plan=history[0]?.outcome||preview, lit=preview==='projetor'||outcome==='projetor';
    rect(0,0,w,144,'#b8cdbe');rect(0,102,w,42,'#687c81');rect(0,101,w,3,'#4d6471');
    rect(15,13,82,43,'#567582');rect(18,16,76,37,'#c5e9eb');rect(54,16,3,37,'#e4eddb');
    rect(18,37,76,2,'#e4eddb');rect(26,29,16,7,'#7fa6a6');rect(65,21,21,14,'#8cafad');
    [11,52].forEach((x,j)=>{rect(x,60,25,24,j?'#53878d':'#b76455');rect(x+4,64,7,6,'#f6d293');rect(x+4,73,17,2,'#f0dac2');rect(x+4,77,12,2,'#f0dac2');});
    rect(128,13,173,68,'#3d5366');rect(132,17,165,60,lit?'#ffebae':'#34485b');
    text(lit?'APRESENTAÇÃO PRONTA':step===1?'VÍDEO NÃO ABRIU':'FALTAM 5 MINUTOS',144,39,lit?'#30465c':'#ffe4a0');
    const order=plan==='demo'?'1. RAVI  2. LIA':plan==='slides'?'1. LIA  2. RAVI':'3 ARQUIVOS · 1 COMPUTADOR';
    text(order,144,57,lit?'#30465c':'#e7f5ee');
    if(lit){
      wash(213,68,73,'#ffe7a7',.25*t);rect(143,65,102,2,'#609294');rect(143,70,69,2,'#b36b5c');
      rect(262,30,22,27,'#dca864');rect(265,33,16,12,'#f4dfa0');rect(266,49,13,2,'#43545e');
    }
    for(const [x,y] of [[21,108],[168,114]]){rect(x,y,79,6,'#674b50');rect(x+2,y+6,4,16,'#4e4048');rect(x+73,y+6,4,16,'#4e4048');}
    rect(51,91,24,16,'#263d51');rect(54,94,18,10,'#a5ced0');
    for(const [x,color] of [[55,'#f4d18c'],[60,'#c57360'],[65,'#f1f2ce']])rect(x,96,4,4,color);
    rect(78,103,14,6,'#f4dbad');for(let j=0;j<3;j++)rect(80,104+j,9,1,'#91866a');
    const demoX=202+(lit?Math.round(32*t):0);
    rect(demoX,102,18,11,'#b96e58');rect(demoX+4,97,9,5,'#e49965');rect(demoX+9,100,4,6,'#c6e0dc');
    person(100+(plan==='slides'?31*t:0),115,3,lit?2:0);
    person(270-(plan==='demo'?36*t:plan==='slides'?23*t:0)+(lit?18*t:0),126,2,lit?2:0);
    person(33+((plan==='demo'||plan==='slides')?15*t:0),127,0,lit?2:0);
  }else if(i===2){
    const choice=history[0]?.outcome==='estrelas'?3:0, selected=step===0?(preview==='ceu'?0:preview==='estrelas'?3:-1):preview==='presente'?3-choice:-1;
    rect(0,0,w,144,'#a16b52');rect(0,101,w,43,'#6f4e4c');
    rect(8,10,77,85,'#6b4335');rect(12,14,69,76,'#ebad6a');rect(16,18,61,68,'#d4aa75');rect(16,18,61,31,'#697987');rect(47,18,4,68,'#b16b46');rect(16,49,61,3,'#b16b46');
    rect(93,19,216,99,'#684737');rect(97,24,208,88,'#87583f');rect(97,87,208,4,'#df9c68');
    for(let n=0;n<4;n++){const x=104+50*n;if(n===selected)rect(x-4,37,40,50,'#f9df9a');book(x,42,n);text('R$ '+[32,35,48,34][n],x+2,104);if(step===1&&n===choice){rect(x-2,50,36,18,'#3d2a37');text('SEM',x+4,58);text('ESTOQUE',x+2,65,'#ffe3b2',7);}}
    wash(47,52,57,'#ffc475',.32);
    paintAna(g,48,131,3,bad?3:preview?2:0);sign('LIVRARIA',101,6,84,'#933d39');
    if(selected>=0){
      const page=Math.max(1,Math.round(8*Math.sin(Math.PI*clamp(t,.1,.9))));
      rect(46,100,18,9,'#472f37');rect(47,99,8,8,'#f0d49e');rect(55,99,8,8,'#e7b58b');
      rect(55-page,97,Math.max(1,page),8,'#ffebbc');rect(54,98,1,9,'#77524a');
    }
  }else if(i===3){
    rect(0,0,w,h,'#263945');
    for(let x=0;x<w;x+=8)rect(x,0,1,h,'#344957');
    for(let y=0;y<h;y+=8)rect(0,y,w,1,'#344957');
    const measured=inspected||step>0, scale=25, furnitureW=1.5*scale, furnitureH=.7*scale;
    for(const {x,cx,door,turn} of [{x:10,cx:118,door:.85,turn:1.2},{x:170,cx:274,door:.95,turn:1.8}]){
      const good=x===170, y=78, threshold=x+31, swing=turn*scale, gap=door*scale, turnStart=cx-swing/2;
      const floor=good?'#526c72':'#7c7067', highlight=good?'#bcf1cf':'#ffd5a0';
      rect(x,y-gap/2,turnStart-x,gap,floor);
      rect(turnStart,y-swing/2,swing,swing,floor);
      rect(cx-gap/2,29,gap,y-swing/2-29,floor);
      sign(good?'B · DEPÓSITO':'A · VITRINE',x,7,101,good?'#1c5159':'#77504b');
      for(const edge of [-1,1])rect(threshold-2,y+edge*(gap/2+2)-2,4,4,'#dce8d7');
      if(measured){
        const end=turnStart+swing*(preview||step>0?1:t);
        line([[turnStart,113],[end,113]],'#f4d489',3);
        for(let k=turnStart;k<=end;k+=5)rect(k,111,1,4,'#54473c');
        line([[threshold+5,y-gap/2],[threshold+5,y+gap/2]],highlight,1);
        text((good?'0,95':'0,85')+' m',x+2,103,highlight,8);
        const dimension=good?'1,80':'1,20';
        text(dimension+' m × '+dimension+' m',x+37,128,highlight,8);
      }
      const moving=good?(preview==='rota-b'||preview==='movel'):(bad&&step===0);
      const approach=moving?clamp(t*3,0,1):0;
      const rotate=moving?clamp((t-.33)*3,0,good?1:.43):0;
      const px=lerp(x+53,cx,approach),py=y-(good&&preview==='movel'?clamp((t-.7)*3,0,1)*31:0);
      g.save();g.translate(px,py);g.rotate(-Math.PI*.5*rotate);
      g.fillStyle=bad&&moving?'#b25c50':'#c9956d';
      g.fillRect(-furnitureW/2,-furnitureH/2,furnitureW,furnitureH);
      g.strokeStyle=highlight;g.lineWidth=1;g.setLineDash([3,2]);
      g.strokeRect(-furnitureW/2,-furnitureH/2,furnitureW,furnitureH);
      line([[-furnitureW/2+2,0],[furnitureW/2-2,0]],'#724f46',1);
      if(good&&preview==='movel'){
        rect(-furnitureW/2-6,-3,5,6,'#d9ad7a');rect(furnitureW/2+1,-3,5,6,'#b87954');
      }
      g.restore();
      if(good&&preview==='movel'){
        const signal=t<.44?'PARE':t<.7?'VIRE':'SIGA';
        person(304,61,1,2,24);sign(signal,278,25,40,'#245853');
        rect(298-Math.round(t*7),44,9,3,'#ddaa7d');
      }
    }
    rect(151,135,25,2,'#e8d6a6');text('1 m',153,132,'#e8d6a6',7);
  }else if(i===4){
    const ready=preview==='sacolas'||outcome==='sacolas', updated=history[2]?.outcome||preview;
    const bag=(x,y,group,label)=>{
      rect(x+6,y,47,7,'#775446');rect(x+6,y,47,2,'#edc28a');rect(x,y+7,59,34,'#ad7b59');rect(x+3,y+8,54,29,'#cc9c6c');rect(x+3,y+34,54,3,'#ab7555');
      const inBag=items.filter(item=>item.group===group&&packed.includes(item.id));
      inBag.forEach((item,n)=>food(x+7+n*15,y+11,item.kind));
      if(ready){rect(x+8,y+26,43,10,'#f6dfad');text(label,x+12,y+34,'#263b48',8);}
    };
    rect(0,0,w,144,'#637781');rect(0,57,w,87,'#7c6158');
    for(let x=0;x<w;x+=24){rect(x,0,13,16,'#ad573b');rect(x+13,0,11,16,'#e09a59');}
    rect(0,16,w,3,'#dbad72');wash(171,32,105,'#ffc27e',.48);
    rect(0,85,w,59,'#976c53');rect(0,85,w,3,'#dfae75');
    const close=step===3, queue=preview==='prioridade'||history.length>0;
    if(close){g.save();g.translate(-12,-20);g.scale(1.08,1.22);}
    for(const [x,label,clock,group] of [[21,'ANA','17:40','ana'],[169,'BETO',updated==='18:15'?'18:15':'18:00','beto']]){
      rect(x,26,129,40,label==='ANA'?'#f9d994':'#c1e0b7');text(label,x+9,40,'#203b47',10);text(clock,x+86,40,'#203b47');
      food(x+9,50,'fruit');if(group==='ana')food(x+22,50,'fruit');food(x+42,50,group==='beto'&&updated==='troca'?'cookie':'bread');
      if(close)bag(x+32+(ready?(group==='ana'?-16:16)*t:0),77,group,label);
    }
    if(close)g.restore();
    else{
      const time=step===0?'17:30':step===1?'17:34':'17:50';
      sign(time,136,69,47,'#304354');
      person(queue?76:114,116,3,0,37);person(preview==='dupla'||history.length>1?220:263,119,2,0,37);
      rect(125,106,69,5,'#543c36');rect(123,97,74,9,'#c18a5e');rect(124,97,72,2,'#efbd7a');
      const product=updated==='troca'?'cookie':'bread', available=step<2||updated==='troca';
      if(available)food(145+(queue?-18*t:0),95,product);
      if(step===2&&updated!=='troca'){
        rect(266,79,41,37,'#354450');rect(272,91,29,15,'#835746');
        if(updated==='18:15'){wash(286,98,19,'#fbb968',.42);food(280,97,'bread');}
      }
      const status=updated==='troca'?'TROCA AUTORIZADA':step===2?'FORNADA · 18:10':'BALCÃO DE RETIRADA';
      sign(status,94,121,137);
    }
  }else{
    rect(0,0,w,144,'#101d3d');
    for(let n=0;n<24;n++)rect((n*71+9)%319,3+n*13%41,n%4?1:2,1,'#a0b6d0');
    rect(266,11,12,12,'#f7dc9e');rect(272,9,7,7,'#101d3d');
    rect(22,35,276,91,'#254455');rect(22,35,276,4,'#e9b269');rect(28,39,5,88,'#d3a074');rect(286,39,5,88,'#d3a074');
    rect(0,127,w,17,'#192f45');rect(33,118,253,9,'#7c5653');
    line([[24,41],[80,53],[160,58],[238,51],[294,41]],'#6b6659',1);
    for(let j=0;j<11;j++){const x=34+25*j,y=44+Math.round(Math.sin(j/10*Math.PI)*13);rect(x-2,y,5,5,'#e6a763');rect(x-1,y,3,3,'#fff2aa');}
    wash(163,85,91,'#efaa60',.29);
    wash(254,101,46,'#ffd381',.48);
    rect(106,62,116,42,'#152b41');rect(109,64,110,37,'#ffd793');text('MOSTRA DA TURMA',120,77,'#263d47',10);
    const order=history[0]?.outcome==='demo'?'DEMO → SLIDES':'SLIDES → DEMO';
    text(order,121,91,'#356064',8);
    rect(206,82,7,11,'#bd6d66');
    rect(46,85,48,28,'#b57657');rect(48,89,43,20,'#edaf75');rect(50,98,39,2,'#a26657');rect(56,92,4,5,'#497e83');rect(61,91,4,6,'#3d5966');rect(68,92,5,5,'#b75265');
    rect(233,103,48,5,'#eea86f');rect(236,108,4,12,'#a16655');rect(274,108,4,12,'#a16655');food(239,95,'fruit');food(253,95,'bread');food(269,95,'fruit');
    for(const x of [224,282]){rect(x,90,11,13,'#c79465');rect(x,94,11,2,'#ffdea3');rect(x+4,97,4,2,'#e5c39a');}
    [82,117,156,195,230].forEach((x,j)=>person(x,136,j,2,36));
  }
}

function mountWorkScene(section, work, refreshAvailability) {
  const canvas=$('.work-scene canvas',section);
  const field=$('.work-pack',section), facts=$('.work-facts',section);
  let preview, bad, frame, reaction, inspected=!!work.action.inspected||!!(work.factsOpen&&facts);
  let packed=work.action.packed||[];
  const paint=(animate=false)=> {
    cancelAnimationFrame(frame);
    const draw=t=>{
      drawWorkScene(canvas,work.i,{...work,preview,bad,inspected,packed},t);
      if(reaction)reaction.getContext('2d').drawImage(canvas,0,0);
    };
    if(!animate||SET.reduced){draw(1);return;}
    const start=performance.now();
    const run=now=>{
      if(!canvas.isConnected)return;
      const t=Math.min(1,(now-start)/650);draw(t);
      if(t<1)frame=requestAnimationFrame(run);
    };
    draw(0);frame=requestAnimationFrame(run);
  };
  if(facts){
    facts.open=inspected||work.factsOpen;
    facts.ontoggle=()=>{
      if(!facts.open||inspected)return;
      inspected=true;work.update({inspected});paint(true);refreshAvailability();
    };
  }
  if(field)field.onchange=()=>{
    packed=[...field.querySelectorAll('input:checked')].map(input=>input.value);
    work.update({packed});
    $('.pack-status',field).textContent=packed.length+' de '+work.items.length+' itens na sacola';
    paint();refreshAvailability();
  };
  paint(work.step===0&&work.i===0);
  return {
    ready:()=> (!facts||inspected)&&(!field||packed.length===work.items.length),
    lock:()=>{if(field)field.disabled=true;},
    react:(option,copy)=>{preview=option.outcome;bad=option.correct===false;reaction=copy;paint(true);}
  };
}

function postoMission(host, mission, action, save, complete) {
  const section=document.createElement('section');
  section.className='quiz-card work-card posto-card';
  section.setAttribute('role','dialog');section.setAttribute('aria-modal','true');
  section.setAttribute('aria-labelledby','posto-title');
  // An unfinished radio message from an older save already identifies the closed pump.
  action.route ??= action.message?.[1]==='1' ? 1 : 3;
  section.innerHTML=`
    <header class="quiz-header">
      <div><p class="quiz-kicker">${esc(mission.time)} · Posto Ochove</p><h2 id="posto-title" tabindex="-1">${esc(mission.title)}</h2></div>
      <button class="btn alt sm work-pause" type="button">Pausa</button>
    </header>
    <div class="work-card-body">
      <figure class="work-scene">
        <div class="posto-picture">
          <canvas width="320" height="144" aria-hidden="true"></canvas>
          <div class="posto-pumps" role="group" aria-label="Aponte a seta para uma bomba">
            <button type="button" class="posto-pump" style="--x:26%;--y:28%" data-pump="1" aria-pressed="false">01 · Aberta</button>
            <button type="button" class="posto-pump" style="--x:49%;--y:28%" data-pump="3" aria-pressed="false">03 · Isolada</button>
          </div>
        </div>
        <figcaption>${esc(mission.opening)}</figcaption>
      </figure>
      <div class="posto-actions">
        <p class="posto-instruction" role="status"></p>
        <button class="quiz-next posto-radio" type="button">Chamar Marta pelo rádio</button>
        <div class="quiz-feedback" role="status" tabindex="-1"></div>
        <button class="quiz-next posto-next" type="button" hidden>Receber postal</button>
      </div>
    </div>`;
  showQuestion(host,section);
  const scene=$('.posto-picture canvas',section), caption=$('.work-scene figcaption',section);
  const instruction=$('.posto-instruction',section), feedback=$('.quiz-feedback',section);
  const radio=$('.posto-radio',section), next=$('.posto-next',section);
  const pumps=[...section.querySelectorAll('.posto-pump')];
  let frame, advanced=false;
  const paint=(animate=false)=>{
    cancelAnimationFrame(frame);
    const view={route:action.route,outcome:action.sent?'fila':undefined};
    if(!animate||SET.reduced){drawWorkScene(scene,0,view);return;}
    let elapsed=0, previous;
    const tick=now=>{
      if(!scene.isConnected)return;
      if(previous!==undefined&&!W?.paused)elapsed+=Math.min(100,now-previous);
      previous=now;
      const progress=Math.min(1,elapsed/800);
      drawWorkScene(scene,0,view,progress);
      if(progress<1)frame=requestAnimationFrame(tick);
    };
    drawWorkScene(scene,0,view,0);frame=requestAnimationFrame(tick);
  };
  const render=()=>{
    for(const pump of pumps){
      pump.setAttribute('aria-pressed',String(Number(pump.dataset.pump)===action.route));
      pump.hidden=!!action.sent;
    }
    radio.hidden=!!action.sent;
    radio.disabled=action.route!==1;
    next.hidden=!action.sent;
    instruction.hidden=!!action.sent;
    instruction.textContent=action.route===1?'Seta corrigida! Chame Marta para orientar o carro.':'Toque na bomba aberta para virar a seta.';
    if(action.sent){
      caption.textContent='A fila anda. A bomba 03 continua isolada.';
      feedback.dataset.state='correct';
      feedback.innerHTML=`<strong>Fila liberada!</strong><p>${esc(mission.result.consequence)}</p>`;
    }
  };
  for(const pump of pumps)pump.onclick=()=>{
    if(action.sent)return;
    action.route=Number(pump.dataset.pump);
    save();render();paint();
    if(action.route===1){citySound('collect');radio.focus({preventScroll:true});}
  };
  radio.onclick=()=>{
    if(action.sent||action.route!==1)return;
    action.sent=true;save();citySound('ready');render();paint(true);
    next.focus({preventScroll:true});
  };
  $('.work-pause',section).onclick=toggleStagePause;
  next.onclick=()=>{if(!action.sent||advanced)return;advanced=true;complete();};
  render();paint();
  $('#posto-title',section).focus({preventScroll:true});
}
