const scenes=['Frosty morning','Pine hill','Little penguin','Cozy cabin','Snowy neighbours','Gifts in the woods','Moonlit village','Skating pond','Mountain express','Starry forest','Penguin parade','Winter festival']
const ink=['#f04460','#ff9039','#ffda47','#46c67c','#0a817b','#88dfff','#4085ef','#6747c9','#eb72bd','#aa6544','#253556','#d5f2ff','#ffffff']
const paintNames=['Red','Orange','Gold','Green','Pine','Sky','Blue','Purple','Pink','Brown','Navy','Ice','White']
function scene(n){
let arr=[],level=Math.floor(n/4)
function put(c,d){arr.push({c,d})}
function rect(c,x,y,w,h,r=3){let d=new Path2D;d.roundRect(x,y,w,h,r);put(c,d)}
function oval(c,x,y,a,b=a){let d=new Path2D;d.ellipse(x,y,a,b,0,0,7);put(c,d)}
function path(c,d){put(c,new Path2D(d))}
function poly(c,...a){path(c,'M'+a.join(' ')+'Z')}
function star(x,y,r,c=2){let a=[];for(let i=0;i<10;i++){let t=i*Math.PI/5,s=i%2?r*.49:r;a.push(x+Math.sin(t)*s,y-Math.cos(t)*s)}poly(c,...a)}
function tree(x,y,u,fancy=false){rect(9,x-17*u,y-105*u,34*u,110*u);for(let i=0;i<3;i++){let w=(116-i*20)*u,v=y-(45+78*i)*u;poly(i%2?4:3,x-w,v,x,v-160*u,x+w,v);if(fancy){for(let j of [-1,1])oval((i+(j+1)*3)%9,x+j*w*.44,v-28*u,15*u)}}
if(fancy)star(x,y-355*u,40*u)}
function person(x,y,u,hat,peng=false){function o(c,a,b,w,h=w){oval(c,x+a*u,y+b*u,w*u,h*u)}
if(peng){o(1,-46,-10,42,21);o(1,46,-10,42,21);o(10,-80,-126,32,74);o(10,80,-126,32,74);o(10,0,-124,91,123);o(11,0,-105,68,86)}
else{for(let j of [-1,1]){poly(9,x+72*u*j,y-128*u,x+149*u*j,y-213*u,x+160*u*j,y-198*u,x+85*u*j,y-109*u);o(hat,j*151,-210,26,33)}o(11,0,-105,112,107)}
o(peng?10:11,0,-252,88,82);if(peng)o(11,0,-246,71,58)
for(let j of [-1,1]){o(-1,j*33,-256,9,12);o(8,j*55,-230,13,10)}
poly(1,x-14*u,y-239*u,x+(peng?14:47)*u,y-233*u,x-7*u,y-215*u)
o(hat,0,-333,80,44);rect(2,x-90*u,y-339*u,180*u,37*u,15*u);o(12,0,-383,25)
rect(hat,x-83*u,y-201*u,166*u,39*u,17*u);rect(hat,x+25*u,y-173*u,37*u,87*u,10*u)
if(!peng)for(let i=0;i<3;i++)o(-1,0,-125+i*40,9)}
function house(x,y,u,c){rect(c,x-138*u,y-204*u,276*u,204*u);rect(9,x+62*u,y-293*u,48*u,110*u);poly(0,x-165*u,y-186*u,x,y-326*u,x+165*u,y-186*u);poly(12,x-165*u,y-186*u,x,y-326*u,x+165*u,y-186*u,x+108*u,y-186*u,x,y-276*u,x-112*u,y-186*u)
rect(9,x-33*u,y-118*u,66*u,118*u,8*u);oval(-1,x+15*u,y-50*u,5*u)
for(let j of [-1,1]){rect(2,x+(j*84-29)*u,y-143*u,58*u,72*u,6*u);rect(12,x+(j*84-36)*u,y-77*u,72*u,20*u,8*u)}}
function gift(x,y,u,c){rect(c,x,y,132*u,102*u);rect(2,x+50*u,y,34*u,102*u);oval(c,x+37*u,y-18*u,31*u,19*u);oval(c,x+95*u,y-18*u,31*u,19*u);rect(8,x-6*u,y-6*u,144*u,27*u)}
let night=[5,6,9,11].includes(n)
rect(night?10:5,0,0,900,650,0);oval(night?11:2,n%2?755:135,104,64)
if(level){for(let i=0;i<3;i++){let x=120+300*i,y=135+((i+n)%3)*38;poly(i%2?7:6,x-292,480,x,y,x+292,480);poly(12,x-91,y+110,x,y,x+91,y+110,x+42,y+86,x,y+123,x-43,y+89)}}
path(11,'M0 390 Q230 300 505 392 T900 363 V650H0Z');path(12,'M0 489 Q261 550 478 478 T900 461 V650H0Z')
switch(n){
case 0:person(438,579,1.16,0);break
case 1:tree(240,500,.79);tree(676,531,.65);tree(433,572,1.35);star(433,94,51);break
case 2:person(450,578,1.23,7,true);break
case 3:house(451,537,1.41,1);break
case 4:tree(462,439,.89);person(256,591,.97,0);person(659,553,.81,7,true);break
case 5:tree(455,523,1.12,true);gift(130,456,1.2,6);gift(604,429,1.4,0);gift(474,520,.95,7);break
case 6:house(183,471,.85,8);house(702,486,.89,1);tree(437,497,1.07);person(344,598,.55,0);break
case 7:tree(168,425,.82);tree(736,438,.91);oval(5,459,519,390,97);person(453,550,1,8,true);break
case 8:for(let x=35;x<900;x+=105)rect(9,x,551,60,53);rect(10,-4,538,910,25);for(let i=0;i<3;i++){let x=59+i*230;rect([7,0,4][i],x,330,210,176,13);rect(12,x-6,314,223,33,13);for(let j=0;j<2;j++){rect(2,x+24+j*95,370,67,72,10);oval(10,x+47+j*113,510,37);oval(6,x+47+j*113,510,17)}}rect(1,715,376,129,127,16);rect(9,750,294,50,82);rect(0,733,269,84,36,10);oval(10,780,510,37);oval(2,780,510,18);for(let i=0;i<3;i++)oval(12,754-56*i,229-44*i,29+i*4);break
case 9:for(let i=0;i<5;i++)tree(99+i*177,480+(i%2)*85,.72+i%2*.23,true);gift(360,503,1.1,0);break
case 10:for(let x of [113,775])tree(x,439,.84,true);for(let i=0;i<3;i++)person(255+i*205,549+i%2*56,.79+i%2*.2,[0,8,3][i],true);break
case 11:house(153,434,.76,1);house(712,433,.79,8);tree(445,470,1.04,true);person(209,595,.76,6);person(660,586,.72,7,true);gift(365,502,1,4);break}
let points=[[270,86],[570,59],[845,233],[75,249],[360,142],[618,143],[839,61],[42,60],[226,183],[473,52],[328,49]]
for(let [x,y] of points.slice(0,2+level*4)){let p=arr.slice(2).some(o=>ctxTest.isPointInPath(o.d,x,y));if(!p)star(x,y,level===2?24:31,night?2:12)}
return arr}
const ctxTest=document.createElement('canvas').getContext('2d')
function paintInit(n=-1){let old=mode==='net'?{}:read('picture'+n,{});return {id:0,n,ops:old.ops||[],redo:[],numbers:old.numbers??true}}
let stamp=null;let outlines=document.createElement('canvas');outlines.width=1350;outlines.height=975;let pen=0,tool='fill',size=22,zoom=1,art,labels,paintKey='',draft=null
function paintAct(t,v,p){if(t==='pic'&&!p&&Number.isInteger(v)&&v>=-1&&v<12){g=paintInit(v);return true}
if(g.n<0)return false
if(t==='mark'){if(!v||!Number.isInteger(v.c)||v.c<0||v.c>12)return false
if(v.pts){if(!Array.isArray(v.pts)||v.pts.length>5000||!v.pts.every(a=>typeof a==='number'&&Math.abs(a)<3000)||![9,22,44].includes(v.w)||g.numbers)return false}
else if(!Number.isInteger(v.i)||!art[v.i]||art[v.i].c<0||g.numbers&&v.c!==art[v.i].c)return false
g.ops.push(v);g.redo=[]}
else if(t==='undo'&&g.ops.length)g.redo.push(g.ops.pop())
else if(t==='redo'&&g.redo.length)g.ops.push(g.redo.pop())
else if(t==='clear'){g.ops=[];g.redo=[]}
else if(t==='numbers')g.numbers=!g.numbers
else return false
if(mode!=='net')save('picture'+g.n,{ops:g.ops,numbers:g.numbers});return true}
function base(ctx,shapes,filled=false){shapes.forEach(({d,c},i)=>{ctx.fillStyle=c<0?'#253556':filled?ink[c]:'white';ctx.fill(d);ctx.lineWidth=4;ctx.lineJoin='round';ctx.strokeStyle='#263655';ctx.stroke(d)})}
// Pick a label inside the widest visible part of each shape, after occlusion.
function centres(shapes){let c=document.createElement('canvas'),w=c.width=450,h=c.height=325,z=c.getContext('2d');z.scale(.5,.5);shapes.forEach(({d},i)=>{z.fillStyle='rgb('+(i+1)+',0,0)';z.fill(d);z.strokeStyle='black';z.lineWidth=5;z.stroke(d)})
let a=z.getImageData(0,0,w,h).data,m=new Uint16Array(w*h),out=shapes.map(()=>({r:0}));for(let j=w+1;j<w*(h-1);j++)if(a[j*4])m[j]=1+Math.min(m[j-1],m[j-w],m[j-w-1],m[j-w+1])
for(let j=w*(h-1)-1;j>w;j--){let b=out[a[j*4]-1];if(!b)continue;let r=m[j]=Math.min(m[j],1+Math.min(m[j+1],m[j+w],m[j+w-1],m[j+w+1]));if(r>b.r)Object.assign(b,{r,x:2*(j%w),y:2*Math.floor(j/w)})}return out}
function stroke(z,o){z.beginPath();z.lineJoin=z.lineCap='round';z.strokeStyle=ink[o.c];z.lineWidth=o.w;let a=o.pts;z.moveTo(a[0],a[1]);z.lineTo(a[0]+.01,a[1]);for(let i=2;i<a.length;i+=2)z.lineTo(a[i],a[i+1]);z.stroke()}
function drawPage(show=true){let canvas=$('#paper'),z=canvas.getContext('2d');z.setTransform(1.5,0,0,1.5,0,0);let fills={};g.ops.forEach((o,j)=>{if(!o.pts)fills[o.i]=j})
z.lineWidth=4;z.lineJoin='round';z.strokeStyle='#263655';let todo=[];art.forEach(({c,d},i)=>{let color=g.ops[fills[i]]?.c;z.fillStyle=c<0?ink[10]:ink[color]||(g.numbers&&labels[i].r<4?ink[c]:'#fff');z.fill(d);z.stroke(d)
if(c>=0&&color!==c&&labels[i].r>=4)todo.push(i)})
if(!g.numbers)for(let o of g.ops)if(o.pts)stroke(z,o)
if(draft)stroke(z,draft)
if(!g.numbers&&(draft||g.ops.some(o=>o.pts))){z.save();z.globalCompositeOperation='multiply';z.drawImage(outlines,0,0,900,650);z.restore()}
if(g.numbers&&show){z.textAlign='center';z.textBaseline='middle';for(let i of todo){let {x,y,r}=labels[i],c=art[i].c,s=Math.min(17,r*1.65);z.beginPath();z.arc(x,y,s,0,7);z.fillStyle=c===pen?'#ffe885':'#ffffffdd';z.fill();z.font=(s*1.52)+'px Pop';z.fillStyle='#203559';z.fillText(c+1,x,y)}
$('#remaining').textContent=todo.length?todo.length+' left':'Complete!';if(!todo.length&&show===true&&g.ops.length&&stamp!==g.ops){stamp=g.ops;win()}else if(todo.length)stamp=null}
return todo}
function swatches(){return ink.map((c,i)=>'<button title="'+paintNames[i]+'" aria-label="'+paintNames[i]+' '+(i+1)+'" class="swatch '+(i===pen?'chosen':'')+'" style="background:'+c+';color:'+([0,4,6,7,9,10].includes(i)?'white':'#122546')+'" onclick="pen='+i+';if(tool===\'erase\')tool=\'brush\';studio()">'+(g.numbers?i+1:pen===i?'✓':'')+'</button>').join('')}
function studio(){if(g.n<0){paintKey='';frame('<div class="gallery">'+scenes.map((a,i)=>'<button class="thumb" onclick="act(\'pic\','+i+')" '+(me?'disabled':'')+'><canvas id="t'+i+'" width="450" height="325"></canvas><div>'+a+'<small>'+['Easy','Moderate','Hard'][Math.floor(i/4)]+'</small></div></button>').join('')+'</div>'+(me?'<p class="center">Your friend picks a picture.</p>':''));for(let i=0;i<12;i++){let z=$('#t'+i).getContext('2d');z.scale(.5,.5);base(z,scene(i),true)}return}
let prev=$('.paperwrap'),sx=prev?.scrollLeft||0,sy=prev?.scrollTop||0
if(paintKey!==g.n){paintKey=g.n;art=scene(g.n);labels=centres(art);let ctx=outlines.getContext('2d');ctx.setTransform(1.5,0,0,1.5,0,0);base(ctx,art);zoom=1;pen=art[0].c;draft=null;tool='fill';sx=sy=0}
if(g.numbers&&tool!=='pan')tool='fill'
let b=(t,i,s,off)=>btn('',s,'round '+(tool===t?'on':''),i,off).replace('<button','<button title="'+t+'" aria-label="'+t+'"')
frame('<div class="stage paint"><div class="paperwrap"><canvas id="paper" width="1350" height="975" style="width:'+zoom*100+'%;touch-action:'+(tool==='pan'?'auto':'none')+'"></canvas></div><div class="box side col"><div class="bar">'+btn('Scenes',"act('pic',-1)",'tiny','arrow-left',!!me)+'<span id="remaining" class="tag tiny">'+(g.numbers?'':'Free paint')+'</span></div><h3>'+scenes[g.n]+'</h3><div class="row">'+btn('Numbers',"act('numbers')",g.numbers?'on':'','',g.numbers)+btn('Free paint',"act('numbers')",g.numbers?'':'on','',!g.numbers)+'</div><div class="swatches">'+swatches()+'</div><div class="wrap">'+['fill','brush','erase','pan'].map((a,i)=>b(a,['paint-bucket','paintbrush','eraser','hand'][i],"tool='"+a+"';studio()",g.numbers&&(i===1||i===2)||i===3&&zoom===1)).join('')+'</div>'+(tool==='brush'||tool==='erase'?'<div class="row">'+[9,22,44].map((v,i)=>btn(['Fine','Mid','Big'][i],'size='+v+';studio()',size===v?'on tiny':'tiny')).join('')+'</div>':'')+'<div class="wrap">'+b('undo','undo-2',"act('undo')",!g.ops.length)+b('redo','redo-2',"act('redo')",!g.redo.length)+b('zoom','zoom-'+(zoom===1?'in':'out'),"zoom=zoom===1?2.3:1;tool='fill';studio()")+b('save','download','exportPic()')+b('clear','trash-2','clearPic()')+'</div><small>'+(g.numbers?'Pick a number and tap its spaces.':'Fill a shape or draw with a brush.')+(zoom>1?' Use the hand to move.':'')+'</small></div></div>')
let wrap=$('.paperwrap');wrap.scrollLeft=sx;wrap.scrollTop=sy
let c=$('#paper'),todo=drawPage(),xy=e=>{let r=c.getBoundingClientRect();return [Math.round((e.clientX-r.left)*900/r.width),Math.round((e.clientY-r.top)*650/r.height)]}
c.onpointerdown=e=>{if(tool==='pan'||!e.isPrimary)return;let a=xy(e)
if(tool==='fill'){let i=art.findLastIndex(o=>ctxTest.isPointInPath(o.d,...a));if(i<0||art[i].c<0)return
if(g.numbers&&!todo.includes(i))return
if(g.numbers&&pen!==art[i].c)return toast('Try colour '+(art[i].c+1));beep(390+pen*30);act('mark',{i,c:pen})}
else{c.setPointerCapture(e.pointerId);draft={pts:a,c:tool==='erase'?12:pen,w:size};drawPage()}}
c.onpointermove=e=>{if(draft&&e.isPrimary&&draft.pts.length<4998){draft.pts.push(...xy(e));drawPage()}}
c.onpointerup=c.onpointercancel=e=>{if(draft&&e.isPrimary){let o=draft;draft=null;act('mark',o)}}}
function clearPic(){modal('<h2>Start over?</h2><p>This clears this picture for everyone playing.</p>'+btn('Clear picture',"dismiss();act('clear')",'wide blue')+btn('Cancel','dismiss()','wide'))}
function exportPic(){drawPage(false);let a=document.createElement('a');a.href=$('#paper').toDataURL();a.download=scenes[g.n]+'.png';a.click();drawPage()}
