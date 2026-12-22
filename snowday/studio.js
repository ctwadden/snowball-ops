const artNames=['Moon fox','A little friend','Sled dog','Cocoa on ice','Pond hockey','Gingerbread lane','Ice fishing','Christmas kitten','Mountain express','Aurora palace','Skating sisters','The night flight']
const crayons=['#ffffff','#a8e6ff','#1ba6ff','#2255e2','#162043','#792bd4','#bc85ff','#ff4b98','#ffacba','#f32443','#ff8219','#ffcf27','#fff396','#ffbc86','#8d4923','#743331','#047357','#11c778','#68f6db','#87879b']
let selectedInk=0,freeInk=9,instrument='fill',radius=18,magnify=1,sceneKey='',boardArt,paintFlight=0,inProgress,paintDone=false,artTab=0
const W=760,H=504
function paintInit(n=-1){let old=mode==='net'?{}:read('book3-'+n,{})
return {id:0,n,numbers:old.numbers??true,sets:old.sets||[[],[]],redo:[[],[]]}}
function moves(){return g.sets[+g.numbers]}
function solved(){return new Set(g.sets[1].map(o=>o.id))}
function paintAct(t,v,p){
if(t==='pic'&&!p&&Number.isInteger(v)&&v>=-1&&v<12){g=paintInit(v);return true}
if(g.n<0)return false
let a=moves(),r=g.redo[+g.numbers],s=sheets[g.n]
if(t==='mark'){
 if(!v||typeof v!=='object'||v.pic!==g.n||v.num!==g.numbers||!Number.isInteger(v.c))return false
 if(g.numbers){if(!Number.isInteger(v.id)||s.labels[v.id]?.c!==v.c||solved().has(v.id)||v.pts)return false}
 else if(!crayons[v.c]||v.pts&&(!Array.isArray(v.pts)||v.pts.length>6500||!v.pts.every(n=>Number.isFinite(n)&&Math.abs(n)<4000)||![6,18,42].includes(v.w))||!v.pts&&!s.labels[v.id])return false
 a.push(v);r.length=0}
else if(t==='undo'&&a.length)r.push(a.pop())
else if(t==='redo'&&r.length)a.push(r.pop())
else if(t==='clear'){a.length=0;r.length=0}
else if(t==='numbers')g.numbers=!g.numbers
else return false
if(mode!=='net')save('book3-'+g.n,{numbers:g.numbers,sets:g.sets});return true}
function gallery(){
frame('<div class="arttabs wrap">'+['All pictures','Easy','Moderate','Hard'].map((t,i)=>btn(t,'artTab='+i+';gallery()',artTab===i?'sun':'glass')).join('')+'</div>'+(me?'<p class="center">Your friend chooses the picture.</p>':'')+'<div class="newgallery">'+artNames.map((t,i)=>{
if(artTab&&Math.floor(i/4)!==artTab-1)return ''
let num=read('book3-'+i,{}).sets?.[1]?.length||0,total=sheets[i].labels.length
return '<button class="pagecard" onclick="act(\'pic\','+i+')" '+(me?'disabled':'')+'><img src="art'+i+'.webp" alt=""><span class="bar">'+t+'<small>'+['Easy','Moderate','Hard'][Math.floor(i/4)]+'</small></span><span class="bar miniInfo">'+(num&&mode!=='net'?num+' / ':'')+total+' spaces'+(num===total?' ★':'')+'</span></button>'}).join('')+'</div>'+(mode==='net'?'':'<div class="center pad"><a class="tag" href="./legacy.html">Original sketchbook & saved pictures</a></div>'))}
function getPixels(url){return new Promise((ok,fail)=>{let img=new Image;img.onload=()=>{let c=document.createElement('canvas');c.width=W;c.height=H;let z=c.getContext('2d');z.drawImage(img,0,0);ok(z.getImageData(0,0,W,H))};img.onerror=fail;img.src=url})}
async function loadArt(n){
let [a,b]=await Promise.all([getPixels('art'+n+'.webp'),getPixels('map'+n+'.png')]),ids=new Int16Array(W*H),base=new ImageData(W,H),spots=sheets[n].labels.map(()=>[])
for(let i=0;i<W*H;i++){let k=i*4,id=ids[i]=b.data[k]+256*b.data[k+1]-2
if(id>=0)spots[id].push(k)
for(let j=0;j<3;j++)base.data[k+j]=id<0?a.data[k+j]:245;base.data[k+3]=255}
return {n,a,ids,base,spots}}
function colourThumb(){modal('<h2>'+artNames[g.n]+'</h2><img src="art'+g.n+'.webp" class="wide" alt="Colour guide">'+btn('Back to painting','dismiss()','wide blue'))}
function paintStroke(ctx,o){let pts=o.pts;ctx.beginPath();ctx.lineCap=ctx.lineJoin='round';ctx.strokeStyle=crayons[o.c];ctx.lineWidth=o.w;ctx.moveTo(pts[0],pts[1]);ctx.lineTo(pts[0]+.01,pts[1]);for(let i=2;i<pts.length;i+=2)ctx.lineTo(pts[i],pts[i+1]);ctx.stroke()}
function paintPage(){
let s=sheets[g.n],key=g.n+'-'+g.numbers,done=solved(),rem=s.labels.length-done.size
let wrap=$('.illustration'),x=wrap?.scrollLeft||0,y=wrap?.scrollTop||0
let open=i=>s.labels.some((l,j)=>l.c===i&&!done.has(j))
if(sceneKey!==key){sceneKey=key;instrument='fill';magnify=1;x=y=0;selectedInk=0;paintDone=rem===0;inProgress=null}
if(g.numbers&&rem&&!open(selectedInk))selectedInk=s.colors.findIndex((c,i)=>open(i))
let colors=g.numbers?s.colors:crayons
function control(label,ico,cmd,disabled=false,active=false){return btn('',cmd,'round '+(active?'on':''),ico,disabled).replace('<button','<button aria-label="'+label+'" title="'+label+'"')}
let palette=colors.map((c,i)=>{let complete=g.numbers&&!open(i),active=(g.numbers?selectedInk:freeInk)===i
return '<button class="swatch '+(active?'chosen':'')+'" style="background:'+c+';color:'+(parseInt(c.slice(1,3),16)*.299+parseInt(c.slice(3,5),16)*.587+parseInt(c.slice(5),16)*.114>152?'#123':'white')+'" onclick="selectPaint('+i+')" aria-label="Colour '+(i+1)+'" '+(complete?'disabled':'')+'>'+(complete?'✓':g.numbers?i+1:active?'✓':'')+'</button>'}).join('')
let tools=g.numbers?btn('Find a space','hintSpace()','tiny','search',!rem):['fill','brush','erase'].map((t,i)=>control(t,['paint-bucket','paintbrush','eraser'][i],"instrument='"+t+"';paintPage()",false,t===instrument)).join('')
frame('<div class="stage paint newpaint"><div class="illustration"><canvas id="paper" width="760" height="504" style="width:'+magnify*100+'%;touch-action:'+(instrument==='pan'?'auto':'none')+'"></canvas></div><div class="box side col"><div class="bar">'+btn('Scenes',"act('pic',-1)",'tiny','arrow-left',!!me)+btn('Guide','colourThumb()','tiny','eye')+'</div><h3>'+artNames[g.n]+'</h3><div class="row">'+btn('Numbers',"act('numbers')",g.numbers?'on':'','',g.numbers)+btn('Free paint',"act('numbers')",!g.numbers?'on':'','',!g.numbers)+'</div><div class="swatches">'+palette+'</div><div class="row">'+tools+(g.numbers?'<small>'+(rem?rem+' left':'Complete!')+'</small>':'')+'</div>'+(['brush','erase'].includes(instrument)?'<div class="row">'+[6,18,42].map((i,j)=>btn(['Fine','Mid','Big'][j],'radius='+i+';paintPage()',radius===i?'on':'')).join('')+'</div>':'')+'<div class="wrap">'+control('Undo','undo-2',"act('undo')",!moves().length)+control('Redo','redo-2',"act('redo')",!g.redo[+g.numbers].length)+control('Zoom in','zoom-in','scalePage(1)',magnify>=4)+control('Zoom out','zoom-out','scalePage(-1)',magnify===1)+control('Move picture','hand',"instrument=instrument==='pan'?'fill':'pan';paintPage()",magnify===1,instrument==='pan')+'</div><div class="row">'+btn('Save PNG','exportPage()','tiny','download')+control('Start over','trash-2','clearPic()')+'</div><small>'+(instrument==='pan'?'Drag to move. Tap the hand again to paint.':g.numbers?'Tap a number, then its matching spaces.':'Use the bucket or draw with a brush.')+'</small></div></div>')
wrap=$('.illustration');wrap.scrollLeft=x;wrap.scrollTop=y
let c=$('#paper'),ctx=c.getContext('2d'),{base,spots,a,ids}=boardArt,buf=new ImageData(new Uint8ClampedArray(base.data),W,H)
function flush(){ctx.putImageData(buf,0,0)}
let dirty=false
for(let o of moves()){
if(o.pts){if(!dirty)flush();paintStroke(ctx,o);dirty=true;continue}
if(dirty){buf=ctx.getImageData(0,0,W,H);dirty=false}
let rgb=colors[o.c].slice(1).match(/../g).map(h=>parseInt(h,16))
for(let k of spots[o.id])for(let b=0;b<3;b++)buf.data[k+b]=g.numbers?a.data[k+b]:rgb[b]}
if(dirty)buf=ctx.getImageData(0,0,W,H)
if(!g.numbers){for(let j=0;j<ids.length;j++)if(ids[j]===-2)for(let b=0;b<3;b++)buf.data[4*j+b]=a.data[4*j+b]}
flush()
c.saveArt=()=>{flush();let link=document.createElement('a');link.download=artNames[g.n]+'.png';link.href=c.toDataURL('image/png');link.click();paintPage()}
if(g.numbers){ctx.textAlign='center';ctx.textBaseline='middle'
s.labels.forEach((l,i)=>{if(done.has(i))return;let r=Math.min(l.r*.94,14);ctx.beginPath();ctx.arc(l.x,l.y,r,0,Math.PI*2);ctx.fillStyle=l.c===selectedInk?'#ffdf61':'#fff';ctx.fill();ctx.fillStyle='#17294c';ctx.font=(r*(l.c>8?1.1:1.42))+'px Pop';ctx.fillText(l.c+1,l.x,l.y+.3)})
if(!rem&&!paintDone){paintDone=true;win()}if(rem)paintDone=false}
function xy(e){let r=c.getBoundingClientRect();return [Math.min(W-1,Math.max(0,Math.floor((e.clientX-r.left)*W/r.width))),Math.min(H-1,Math.max(0,Math.floor((e.clientY-r.top)*H/r.height)))]}
function send(obj){act('mark',{...obj,num:g.numbers,pic:g.n})}
c.onpointerdown=e=>{if(!e.isPrimary||instrument==='pan')return;let [x,y]=xy(e)
if(instrument==='fill'){let id=ids[y*W+x]
if(g.numbers){let near=s.labels.findIndex((l,i)=>!done.has(i)&&l.c===selectedInk&&Math.hypot(l.x-x,l.y-y)<Math.min(18/magnify,Math.max(8,l.r+3)));if(near>=0)id=near}
if(id<0)return toast('Tap inside the outline')
if(g.numbers&&(done.has(id)||s.labels[id].c!==selectedInk))return toast(done.has(id)?'Already painted!':'Use colour '+(s.labels[id].c+1))
beep(530+id%7*48);send({id,c:g.numbers?selectedInk:freeInk})}
else{c.setPointerCapture(e.pointerId);inProgress={pts:[x,y],c:instrument==='erase'?0:freeInk,w:radius};paintStroke(ctx,inProgress)}}
c.onpointermove=e=>{if(!inProgress||!e.isPrimary||inProgress.pts.length>6400)return;let a=xy(e);paintStroke(ctx,{...inProgress,pts:[...inProgress.pts.slice(-2),...a]});inProgress.pts.push(...a)}
c.onpointercancel=c.onpointerup=e=>{if(inProgress&&e.isPrimary){let o=inProgress;inProgress=null;send(o)}}}
function selectPaint(i){if(g.numbers)selectedInk=i;else freeInk=i;if(['pan','erase'].includes(instrument))instrument=g.numbers?'fill':'brush';paintPage()}
function scalePage(d){let r=$('.illustration'),a=(r.scrollLeft+r.clientWidth/2)/r.scrollWidth,b=(r.scrollTop+r.clientHeight/2)/r.scrollHeight;magnify=Math.min(4,Math.max(1,magnify*2**d));if(magnify===1&&instrument==='pan')instrument='fill';paintPage();centreAt(a,b)}
function centreAt(a,b){let r=$('.illustration');r.scrollLeft=a*r.scrollWidth-r.clientWidth/2;r.scrollTop=b*r.scrollHeight-r.clientHeight/2}
function hintSpace(){let d=solved(),l=sheets[g.n].labels.find((l,i)=>l.c===selectedInk&&!d.has(i));if(!l)return;magnify=4;instrument='fill';paintPage();centreAt(l.x/W,l.y/H);let z=$('#paper').getContext('2d');z.beginPath();z.arc(l.x,l.y,Math.min(21,l.r+5),0,7);z.lineWidth=2;z.strokeStyle='#fc3176';z.stroke()}
function exportPage(){$('#paper').saveArt()}
function clearPic(){modal('<h2>Start over?</h2><p>Only this painting mode will be cleared.</p>'+btn('Clear picture',"dismiss();act('clear')",'wide blue')+btn('Cancel','dismiss()','wide'))}
async function studio(){let v=++paintFlight;if(g.n<0){sceneKey='';return gallery()}if(boardArt?.n!==g.n){frame('<h2 class="center">Opening your sketchbook…</h2>');try{let a=await loadArt(g.n);if(v!==paintFlight||g.id!==0)return;boardArt=a}catch{if(g.id===0)frame(btn('Try again','studio()'));return}}
inProgress=null;paintPage()}
