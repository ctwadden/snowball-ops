// Local finger tracking and animation. Checkpoints travel with the shared shift.
function lab10(type,u){
 const el=$('#procedure'),pic=type==='quick'||type==='mask'?portrait9(u.i):type==='support'?'<div class="model"></div>':''
 el.innerHTML=pic+'<canvas width="1000" height="1000"></canvas>'
 const z=el.querySelector('canvas').getContext('2d'),hint=$('#progress'),seed=u.seed,h=g.shift,part=g.parts
 z.scale(2,2);z.lineCap=z.lineJoin='round'
 const white='#fff',dark='#092440',cyan='#3eedf1',mint='#31e7ac',gold='#ffd364',navy='#072139e8',pink='#fb697c',pi=Math.PI,clamp=(n,l,b)=>Math.min(b,Math.max(l,n))
 const line=(x,y,X,Y,c,w=4)=>{z.beginPath();z.moveTo(x,y);z.lineTo(X,Y);z.lineWidth=w;z.strokeStyle=c;z.stroke()}
 const circle=(x,y,r,c,b,w=3)=>{z.beginPath();z.arc(x,y,r,0,2*pi);z.fillStyle=c;z.fill();if(b){z.lineWidth=w;z.strokeStyle=b;z.stroke()}}
 const rect=(x,y,w,b,c,r=12)=>{z.fillStyle=c;z.beginPath();z.roundRect(x,y,w,b,r);z.fill()}
 const label=(s,x,y,size=20,c=white,max=440)=>{z.fillStyle=c;z.textBaseline='middle';z.textAlign='center';z.font='bold '+size+'px Round, sans-serif';z.fillText(s,x,y,max)}
 const near=([x,y],q,r)=>Math.hypot(x-q[0],y-q[1])<=r
 const xy=e=>{let r=el.getBoundingClientRect();return [(e.clientX-r.left)*500/r.width,(e.clientY-r.top)*500/r.height]}
 let start=performance.now(),last=start,t=0,amount=0,drag=false,pt=[250,250],active=true,raf,grab=false,fail='',failUntil=0,axis=55,prior
 let whiteCells=range(4+h).map((i)=>[[133,161],[311,122],[380,276],[209,359],[216,214],[273,293]][i].map((p,j)=>p+((seed*(i+2+j))%29)-14))
 let found=[],goals=type==='quick'?['temp','pulse','pressure'].filter(k=>!u.checked.includes(k)):null
 let count=({quick:goals?.length,mask:3,support:3,scope:2+h,tubes:1,ultrasound:2+h,focus:2,fluids:1,comfort:1,cells:1})[type]
 const ring=(x,y,r,c=cyan)=>{circle(x,y,r+Math.sin(t*.005)*3,'#ffffff24',white,7);circle(x,y,r+Math.sin(t*.005)*3,'#0000',c,4)}
 const msg=(s)=>{rect(10,440,480,50,navy);label(t<failUntil?fail:s,250,466,21,t<failUntil?gold:white)}
 const warn=s=>{if(t>failUntil)beep(155,.12);fail=s;failUntil=t+1100}
 function progress(s){if(hint.textContent!==s)hint.textContent=s}
 function complete(){
  if(!active)return
  active=false;cancelAnimationFrame(raf);beep(760,.14);act(part+1>=count?'task':'part')
 }
 function bar(n){rect(60,411,380,17,navy);rect(63,414,Math.max(1,374*clamp(n,0,1)),11,mint)}
 const code=100+seed,correct=seed%3,tube=i=>[104+146*i,300]
 const token=(x,y,txt)=>{rect(x-22,y-60,44,124,'#b7dbea',16);rect(x-17,y-45,34,104,'#952f59',14);rect(x-26,y-69,52,28,'#8960c7',6);rect(x-38,y-20,76,45,white,8);label(txt,x,y+3,25,dark)}
 const fixed=type==='mask'?[[90,363],[232,208],[266,208]]:[[126,233],[126,301],[126,369]]
 const ends=type==='mask'?[[250,211],[139,166],[361,166]]:[[366,233],[366,301],[366,369]]
 const block=[[220,159],[290,327],[330,195],[160,313]].slice(0,2+h)
 const piece=[part%2?390:110,part%2?290:207],tray=[part%2?102:400,245]
 function resetPiece(){grab=false;drag=false;warn('Bumper! Try a path through the middle.')}
 function move(p){
  if(type==='scope'&&grab){
   let steps=Math.ceil(Math.hypot(p[0]-pt[0],p[1]-pt[1])/5)
   for(let j=1;j<=steps;j++){
    let q=p.map((v,i)=>pt[i]+(v-pt[i])*j/steps)
    if(q[0]<55||q[0]>445||q[1]<92||q[1]>395||block.some(b=>near(q,b,38)))return resetPiece()
   }
   if(near(p,tray,34))return complete()
  }
  pt=p
  if(type==='mask'||type==='support'){if(near(pt,ends[part],40))return complete()}
  if(type==='tubes'&&near(pt,[250,121],65))return complete()
  if(type==='focus'||type==='ultrasound')axis=clamp(pt[0],50,450)
 }
 el.onpointerdown=e=>{
  if(!active||e.isPrimary===false||drag)return
  let p=xy(e)
  if(type==='cells'){
   let i=whiteCells.findIndex(o=>near(o,p,31))
   if(i<0)return warn('Find a purple cell with a dark centre.')
   if(!found.includes(i)){found.push(i);beep(480+60*found.length)}
   if(found.length===whiteCells.length)complete()
   return
  }
  if(type==='tubes'&&!near(p,tube(correct),67))return warn('Match all three digits on the band.')
  if((type==='mask'||type==='support')&&!near(p,fixed[part],48))return warn('Start on the blue handle.')
  if(type==='scope'){if(!near(p,piece,42))return warn('Start on the gold piece.');grab=true}
  drag=true;pt=p;el.setPointerCapture(e.pointerId);move(p)
 }
 el.onpointermove=e=>{if(active&&drag&&e.isPrimary!==false)move(xy(e))}
 el.onpointerup=e=>{if(drag&&active)move(xy(e));drag=grab=false}
 el.onpointercancel=()=>drag=grab=false
 function draw(){
  if(!active)return
  let now=performance.now(),dt=Math.min(60,now-last);last=now;t=now-start;z.clearRect(0,0,500,500)
  if(!pic&&type!=='scope'){
   let bg=z.createRadialGradient(220,190,30,240,220,340);bg.addColorStop(0,'#185671');bg.addColorStop(1,'#041b32');rect(0,0,500,500,bg,0)
   for(let j=0;j<500;j+=25){line(j,0,j,500,'#d0f3ff0e',1);line(0,j,500,j,'#d0f3ff0e',1)}
  }
  progress(type==='cells'?found.length+' / '+whiteCells.length+' cells':(part+1)+' of '+count+' · '+jobs[type][1])
  if(type==='quick'){
   let key=goals[part],idx=['pressure','temp','pulse'].indexOf(key),p=[[392,365],[250,111],[280,345]][idx]
   ring(...p,39,drag?mint:cyan)
   rect(12,12,476,58,navy);label(signs9[idx]+'   '+(amount>420?case9(u).v[idx]+['',' °C',' bpm'][idx]:'– –'),250,42,26,mint)
   if(drag&&near(pt,p,62))amount+=dt
   else amount=Math.max(0,amount-dt*.4)
   bar(amount/880);msg('Hold the glowing ring · '+signs9[idx])
   if(amount>=880)return complete()
  }else if(type==='tubes'){
   rect(27,20,446,48,white);label('Wristband   •   '+name9(u)+'     '+code,250,44,24,dark)
   rect(162,78,176,102,dark);rect(169,85,162,88,'#135d74');label('LAB',250,130,28,mint)
   for(let i=0;i<3;i++)if(!drag||i!==correct)token(...tube(i),code+((i-correct+3)%3)*(h?1:10))
   if(drag)token(...pt,code)
   msg('Move the matching tube into LAB')
  }else if(type==='cells'){
   circle(250,223,212,'#8299b7',white,4);circle(250,223,202,'#ffe1ce',dark,10)
   for(let i=0;i<68;i++){
    let r=Math.sqrt(i)*22,a=i*2.39+seed,x=250+r*Math.cos(a),y=223+r*Math.sin(a)
    if(whiteCells.some(p=>near([x,y],p,39)))continue
    circle(x,y,15,'#f48d8d','#c95c6c',2);circle(x,y,8,'#ffc3b3')
   }
   whiteCells.forEach(([x,y],i)=>{circle(x,y,23,'#dbb2ff','#8e61c2',2);for(let k=0;k<3;k++)circle(x+8*Math.cos(k*2),y+7*Math.sin(k*2),8,'#55338e')
    if(found.includes(i)){circle(x,y,24,'#056950');label('✓',x,y,26)}})
   msg('Tap the purple cells · '+found.length+' / '+whiteCells.length)
  }else if(type==='ultrasound'||type==='focus'){
   let scan=type==='ultrasound',target=(part%2?290:86)+(seed+part*53)%118,delta=axis-target,fit=Math.abs(delta)<29-4*h
   if(scan){
    rect(22,15,456,296,'#030e18')
    z.save();z.beginPath();z.moveTo(250,20);z.arc(250,20,270,pi*.25,pi*.75);z.closePath();z.clip()
    for(let k=0;k<1900;k++){let x=250+210*Math.sin(k*783.8),y=28+255*Math.abs(Math.sin(k*4.91));rect(x,y,3,3,'rgba(188,219,246,'+(.09+.24*Math.abs(Math.sin(k*42+axis*.03)))+')',0)}
    for(let k=0;k<10;k++){z.beginPath();z.ellipse(250+delta*.4,178,45+k,24+k,-.55,0,pi*2);z.strokeStyle='rgba(225,240,255,'+(fit?.32:.1)+')';z.lineWidth=2;z.stroke()}
    z.restore();line(250,126,250,230,'#54e1ce80',2);line(183,179,317,179,'#54e1ce80',2)
   }else{
    rect(50,40,400,242,'#f0faff')
    for(let [a,c] of [[0,'#00779a99'],[delta*.65,'#bf347899']]){
     label('E',250+a,99,78,c);label('S   N   O   W',250+a,175,41,c);label('P   E   N   G   U   I   N',250+a,241,23,c)}
   }
   line(50,355,450,355,'#8dbacc',14);line(target-22,355,target+22,355,mint,19)
   rect(axis-24,319,48,69,white);rect(axis-18,326,36,24,fit?'#009d82':'#1e6989')
   amount=drag&&fit?amount+dt:0
   bar(amount/980);msg(fit?'Hold steady':delta<0?'Slide right →':'← Slide left')
   if(amount>=980)return complete()
  }else if(type==='scope'){
   rect(30,65,440,356,'#1d3949',60);rect(42,77,416,332,'#77c0bb',53)
   for(let [x,y] of block){circle(x+3,y+5,27,'#285e65');circle(x,y,25,'#de455a',white,3);label('×',x,y,28)}
   circle(...tray,39,'#035748',mint,5);label('✓',...tray,27)
   let [x,y]=grab?pt:piece
   if(!grab)ring(x,y,29,gold)
   circle(x,y,18,'#ffae31','#fff5a0');circle(x-6,y-5,6,'#fffbc8')
   line(315,513,x,y+28,'#1c3851',22);line(315,513,x,y+28,'#adc6d2',13)
   for(let k of [-1,1])line(x,y+29,x+k*(grab?16:24),y-8,'#f0fafb',6)
   msg('Gold piece → green tray · Avoid red')
  }else if(type==='mask'||type==='support'){
   let mask=type==='mask'
   for(let i=mask?1:0;i<part;i++)line(...fixed[i],...ends[i],mask?white:'#3f81be',mask?9:39)
   let a=fixed[part],b=ends[part]
   ring(...b,32,gold)
   if(mask){
    let [x,y]=part?ends[0]:drag?pt:a
    line(x,y+42,x-60,495,'#a3e9fa',12)
    z.beginPath();z.ellipse(x,y,54,62,0,0,pi*2);z.fillStyle='#bcf5ffa8';z.fill();z.strokeStyle='#42cde8';z.lineWidth=9;z.stroke();circle(x,y+23,14,white)
   }
   if(part||!mask){line(...a,...(drag?pt:[a[0]+2,a[1]+2]),mask?white:'#4385bb',mask?9:39);circle(...(drag?pt:a),20,'#0870d4',white)}
   msg(mask&&!part?'Slide the mask to the gold ring':'Slide from blue to gold')
  }else{
   let fluid=type==='fluids',a=t*.00155
   let target=fluid?[250+115*Math.sin(a),102+239*((t%4000)/4000)]:[250+126*Math.cos(a),215+126*Math.sin(a)]
   if(fluid){
    for(let k=0;k<4000;k+=40)line(250+115*Math.sin((k+t-t%4000)*.00155),102+239*k/4000,250+115*Math.sin((k+40+t-t%4000)*.00155),102+239*(k+40)/4000,'#94d8f0aa',22)
    label('Nurse monitoring',250,50,21)
   }else{circle(250,215,126,'#88ffff0d','#6095b2',10);label('Breathe slowly',250,215,20)}
   ring(...target,39,mint);label(fluid?'●':'★',...target,38,gold)
   if(drag&&near(pt,target,60))amount+=dt
   bar(amount/2800);msg(fluid?'Follow the drop':'Follow the star')
   if(amount>=2800)return complete()
  }
  raf=requestAnimationFrame(draw)
 }
 clean=()=>{active=false;cancelAnimationFrame(raf)}
 draw()
}
