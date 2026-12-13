/* Street characters remain available independently of the former work missions. */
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

/* Align the atlas poses by the torso and soles before animating them. */
const heroPoses=new Map();
const heroTransitions=new Map();
SENAC_HERO_ART_READY.then(()=>{heroPoses.clear();heroTransitions.clear();});

function poseCanvas(){
  const cv=document.createElement('canvas');
  cv.width=256;cv.height=320;
  return cv;
}

function alignedHeroPose(index,direction,frame){
  const key=[index,direction,frame].join('/');
  if(heroPoses.has(key))return heroPoses.get(key);
  const raw=poseCanvas(),ctx=raw.getContext('2d');
  ctx.drawImage(chFrame(CH[index],direction,frame,0),32,32,192,288);
  const pixels=ctx.getImageData(0,0,256,320).data;
  let top=320,bottom=-1;
  for(let y=0;y<320;y++)for(let x=0;x<256;x++){
    if(pixels[(y*256+x)*4+3]<128)continue;
    top=Math.min(top,y);bottom=y;break;
  }
  if(bottom<top)return raw;
  let centerSum=0,rows=0;
  const height=bottom-top+1;
  for(let y=top+Math.floor(height*.18);y<=top+height*.32;y++){
    let left=256,right=-1;
    for(let x=0;x<256;x++)if(pixels[(y*256+x)*4+3]>=128){
      left=Math.min(left,x);right=x;
    }
    if(right>=left){centerSum+=(left+right)/2;rows++;}
  }
  const anchor=rows?centerSum/rows:128;
  const aligned=poseCanvas(),g=aligned.getContext('2d');
  g.drawImage(raw,Math.round(128-anchor),318-bottom);
  heroPoses.set(key,aligned);
  return aligned;
}

// Follow the transparent gap between the shoes, which is off-center in
// several profile poses. Split the artwork once, before moving either leg.
const legLayers=new WeakMap();
function walkingLegs(source){
  if(legLayers.has(source))return legLayers.get(source);
  const hip=211,height=source.height-hip;
  const data=source.getContext('2d').getImageData(0,hip,256,height);
  const left=poseCanvas(),right=poseCanvas(),a=left.getContext('2d'),b=right.getContext('2d');
  let split=128;
  for(let y=0;y<height;y++){
    const runs=[];
    for(let x=0;x<256;x++){
      if(data.data[(y*256+x)*4+3]<32)continue;
      const start=x;
      while(x+1<256&&data.data[(y*256+x+1)*4+3]>=32)x++;
      if(x-start>=2)runs.push([start,x]);
    }
    if(runs.length>=2){
      const nearest=runs.slice(1).map(([start],j)=>(runs[j][1]+start)/2)
        .reduce((best,mid)=>Math.abs(mid-split)<Math.abs(best-split)?mid:best);
      split=Math.round(nearest);
    }else if(y<height*.48&&runs.length){
      split=Math.round((runs[0][0]+runs[0][1])/2);
    }
    a.drawImage(source,0,hip+y,split,1,0,hip+y,split,1);
    b.drawImage(source,split,hip+y,256-split,1,split,hip+y,256-split,1);
  }
  const layers=[left,right].map(image=>{
    const pixels=image.getContext('2d').getImageData(0,hip,256,height).data;
    let i=pixels.length-1;
    while(i>=3&&pixels[i]<128)i-=4;
    return {image,length:Math.max(1,Math.floor(i/(256*4)))};
  });legLayers.set(source,layers);return layers;
}

function heroPose(index,direction,frame,action,phase=0,weight=1,stepLength=action==='run'?RUN_STEP:WALK_STEP,
  dx=direction==='s'?1:0,dy=direction==='f'?1:direction==='b'?-1:0,lean=true,bend=0){
  const walking=action==='walk'||action==='run'||(action==='idle'&&weight>.01);
  if(!walking&&!bend)return alignedHeroPose(index,direction,action==='jump'||action==='dash'?1:0);
  const key=index+'/'+direction;
  let pose=heroTransitions.get(key);
  if(!pose){pose=poseCanvas();heroTransitions.set(key,pose);}
  const g=pose.getContext('2d');
  g.clearRect(0,0,256,320);
  const cycle=((phase%4)+4)%4;
  const side=direction==='s',source=alignedHeroPose(index,direction,side&&walking?1:0);
  const hip=211,sole=318,legs=walkingLegs(source);
  const run=clamp((stepLength-WALK_STEP)/(RUN_STEP-WALK_STEP),0,1);
  // Each half-cycle covers one step. Only the recovering shoe lifts.
  const feet=legs.map((leg,i)=>{
    const t=(cycle/2+1-i)%2,u=t-1;
    const along=weight*stepLength*(t>1?-.5+u*u*(3-2*u):.5-t);
    const lift=t>1?weight*Math.sin(Math.PI*u)**2*(.9+.5*run):0;
    return {x:along*dx*256/HERO_WIDTH+(side?(i?-32:32):0),
      y:(along*dy-lift)*320/HERO_HEIGHT};
  });
  // Normalize to the lowest sole for the pose canvas and restore its
  // world position in the scene, including when walking in depth.
  const offset=Math.max(feet[0].y,feet[1].y);
  pose.groundOffset=offset*HERO_HEIGHT/320;
  // Move the hips and flex each knee while the supporting sole stays planted.
  const drop=34*bend+(lean?5*weight*Math.cos(cycle*Math.PI)**2:0);
  g.save();g.translate(0,-offset);
  legs.forEach(({image,length},i)=>{
    const ankleX=feet[i].x, ankleY=sole+feet[i].y;
    const kneeX=ankleX*.5+bend*(side?16:i?11:-11);
    const kneeY=(hip+drop+ankleY)*.5, half=length/2;
    g.save();g.translate(0,hip+drop);
    g.transform(1,0,kneeX/half,(kneeY-hip-drop)/half,0,0);
    g.drawImage(image,0,hip,256,half,0,0,256,half);g.restore();
    g.save();g.translate(kneeX,kneeY);
    g.transform(1,0,(ankleX-kneeX)/half,(ankleY-kneeY)/half,0,0);
    g.drawImage(image,0,hip+half,256,half+2,0,0,256,half+2);g.restore();
  });
  g.translate(0,hip+drop);
  if(lean)g.transform(1,0,-.075*run*dx-(side?.08*bend:0),1-.025*run*Math.abs(dy),0,0);
  g.drawImage(source,0,0,256,hip,0,-hip,256,hip);
  g.restore();
  if(weight<1&&!bend){
    g.save();g.globalCompositeOperation='destination-in';g.globalAlpha=weight;g.fillRect(0,0,256,320);
    g.globalCompositeOperation='lighter';g.globalAlpha=1-weight;
    g.drawImage(alignedHeroPose(index,direction,0),0,0);g.restore();
  }
  return pose;
}

function guardianTool(ctx,key,x,y,width,height,dir,phase,progress){
  if(!phase||phase==='patrol')return;
  const swing=phase==='windup'?-1.3*progress:phase==='active'?.95+progress*.47:.62*(1-progress);
  const raise=phase==='windup'?progress:phase==='recover'?(1-progress)*.24:.34;
  ctx.save();
  ctx.translate(x+dir*width*.28,y-height*(.42+raise*.22));
  ctx.scale(dir,1);
  ctx.rotate(swing);
  const r=(x,y,w,h,c)=>{ctx.fillStyle=c;ctx.fillRect(x,y,w,h);};
  const wood='#784934',steel='#b4cdd3',edge='#283b53',gold='#f4ce80';
  if(key==='ia'||key==='nevoa'){
    const open=phase==='windup'?1+Math.round(progress*4):phase==='active'?6:2;
    r(-open-6,-8,7,9,edge);r(-open-5,-7,6,7,key==='ia'?'#a36142':'#528394');
    r(open-1,-8,7,9,edge);r(open-1,-7,6,7,key==='ia'?'#deac65':'#7db7bb');
    r(-open-4,-6,4,1,gold);r(open,-6,4,1,gold);
    r(-.65,-7,1.3,8,'#f4e5bf');
  }else{
    r(-.85,-10,1.7,14,wood);r(-1,-11,2,3,edge);
    if(key==='esfinge'){
      r(-4.8,-12,9.6,3.6,edge);r(-4.5,-12,8.7,2.2,steel);r(-4.4,-12,.8,2.2,gold);
    }else if(key==='fenix'){
      r(-5.8,-11,11.6,2.2,edge);r(-5.1,-11,10.2,1.15,gold);r(-5.5,-9,1.3,3,steel);r(4.2,-9,1.3,3,steel);
    }else{
      r(-1.9,-13,3.8,4,steel);r(-.9,-13,1.8,2,edge);r(-1.45,-8,2.9,5,gold);
    }
  }
  ctx.restore();
}
