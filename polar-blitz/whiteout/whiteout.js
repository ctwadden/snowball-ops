(()=>{function $h(){let i=1;return(e,t,n,s,r,o,a,c,l=32)=>{let u=e.position.x,p=e.position.y,h=e.position.z,m=Math.sin(t),_=Math.cos(t),v=Math.cos(n),d=Math.sin(n),f=-s*v*m+r*_,g=o-s*d,M=s*v*_+r*m,y=1;if(!a(u+f,p+g,h+M)){let b=0,w=1;for(let x=0;x<7;x++){let S=(b+w)/2;a(u+f*S,p+g*S,h+M*S)?b=S:w=S}y=b}return i=Math.min(y,i+Math.max(c,0)*2.8),i*s<Math.min(s*.68,s>9?7:4.25)?!1:(e.position.set(u+f*i,p+g*i,h+M*i),e.lookAt(u+l*m*v,p+l*d,h-l*_*v),!0)}}function jh(i,e,t,n){let s=document.getElementById("perspective"),r=e+"-view",o;try{o=localStorage.getItem(r)}catch{}i.third=o?o==="third":e==="polar";function a(){s.textContent=i.third?"3P":"1P",s.title="Switch to "+(i.third?"first":"third")+" person (K)",s.setAttribute("aria-label",s.title)}function c(){if(t()){i.third=!i.third;try{localStorage.setItem(r,i.third?"third":"first")}catch{}a(),n(i.third?"Third person \xB7 Aim for first person":"First person")}}a(),s.onclick=c,addEventListener("keydown",l=>{l.code==="KeyK"&&!l.repeat&&c()})}var Qh=[-40,-46,-38],op=[24,22,26];function ap(i){let e=[];for(let t of[1,-1])e.push({x:t*Qh[i],z:128*t,d:op[i],w:14,j:t,name:["Blue Hollow","Freight Cut","Wolf Hollow"][i]}),e.push({x:73*t,z:[52,55,50][i]*t,d:[17,20,19][i],w:12,j:t,name:["Signal Gap","Salt Grotto","Fox Den"][i]});return e}function Nn(i,e,t=0){let n=Math.abs(e);if(n<=96||n>=160)return 0;let s=i*Math.sign(e),r=(n-96)*Math.PI/64,o=Math.sin(r),a=t===2?18*Math.sin(r*2):t===1?-10:3,c=(u,p)=>Math.max(0,1-Math.abs(s-a-u)/p);return Math.max(0,Math.min(1,(Math.abs(s-Qh[t])-10)/15))*o*o*((t===2?23:t===1?19:21)*c(45,36)+(t===1?13:11)*c(-64,27)-4*c(0,22)+1.7*Math.sin(.21*s+2*r)*Math.cos(3*r))}var qn=["Kestrel Relay","Drift Terminal","Ghost Pass"],ic=["Daybreak \u2022 Satellite array and a central transmitter hall","Blue hour \u2022 Freight cranes, stacked containers and loading bays","Overcast \u2022 Timber cabins, rock cuts and a forest road"];function ft(i,e,t=0){let n=e*Math.sign(i);return Math.abs(Math.abs(i)-48)<=5.1&&n>=37&&n<=65?Math.min(5,(65-n)*5/18):Nn(i,e,t)}var lp={sled:100,heli:320,tank:480},eu={sled:30,heli:45,tank:60},Zi={sled:"Snowmobile",heli:"Helicopter",tank:"Tank"};function Go(i){let e=[],t=[],n=[],s=[],r=[],o=[],a=[],c=[],l=(d,f,g,M,y,b,w=0)=>e.push({x:d,z:f,w:g/2,d:M/2,h:y,k:b,base:w}),u=(d,f,g,M,y,b)=>{for(let w of[1,-1])l(d*w,f*w,g,M,y,b)},p=(d,f,g=6,M=2.6,y=2.7)=>u(d,f,g,M,y,"freight"),h=(d,f,g=6,M=1,y=1.06)=>u(d,f,g,M,y,"barrier"),m=(d,f,g=11,M=9,y=5.8,b=["lab","shed","lodge"][i])=>u(d,f,g,M,y,b),_=d=>d.forEach(([f,g])=>u(f,g,2,2,10,"pine"));for(let d of[1,-1]){let f=(g,M,...y)=>l(d*g,d*M,...y);for(let[g,M,y]of[["sled",-7,177],["heli",12,176]])n.push({x:d*M,z:d*y,y:0,yaw:d===1?0:Math.PI,type:g,driver:-1,hp:100,respawn:0,speed:0,ox:d*M,oz:d*y}),o.push({x:d*M,z:d*y,type:g});for(let[g,M]of[[-42,175],[43,145],[-49,119],[14,86],[-36,61],[31,25],[72,4],[-20,17]])r.push({x:d*g,z:d*M,cool:0});for(let[g,M]of[[-27,43],[28,89],[-24,172]]){let y=(w,x,...S)=>f(g+w,M+x,...S),b=c.length;s.push({x:g*d,z:M*d,type:"bunker"}),c.push({x:g*d,z:M*d,j:d,h:4.49,lx:(g-8.2)*d,lz:M*d});for(let w of[-4.5,4.5])y(w,-5,5,.7,4,"wall");y(0,-5,4,.7,1.08,"barrier"),y(0,-5,4,.7,4,"lintel",2.3),y(-6.65,0,.7,10,4,"wall"),y(6.65,-3,.7,4,4,"wall"),y(6.65,4,.7,2,4,"wall"),y(-4,5,6,.7,4,"wall"),y(5,5,4,.7,4,"wall"),y(-4,1,2,2,2,"case");for(let[w,x,S,R]of[[1,5,2,.34],[6.65,1,.34,2]])y(w,x,S*2,R*2,4,"lintel",3),a.push({x:(g+w)*d,z:(M+x)*d,w:S,d:R,h:3,base:0,k:"door",roof:b,open:!1});t.push({x:g*d,z:M*d,w:7.25,d:5.3,h:4.4,base:4,k:"roof"});for(let w of[-3.35,3.35])t.push({x:(g+w)*d,z:(M-4.85)*d,w:3.32,d:.25,base:4.4,h:5.42,k:"parapet",roof:b});t.push({x:(g+3.9)*d,z:(M+2)*d,w:1.3,d:1.1,base:4.4,h:6.28,k:"case",roof:b})}s.push({x:48*d,z:39*d,type:"deck"}),f(48,37,10.4,.55,5.96,"rail"),f(44.5,40,2,3,7.1,"case",5),f(51.3,45,2,2,7.1,"case",5);for(let g of[43,53]){f(g,42,.56,10,5.97,"rail");for(let M=0;M<9;M++)f(g,48+M*2,.56,2,5-(M+.5)*5/9+1.1,"rail")}}m(31,177,14,12,7),m(-60,180,11,12,7),m(64,168,10,12,7,i===0?"radar":i===1?"shed":"lodge"),p(1,163,11,3);for(let d of[1,-1])l(0,163*d,24,2.9,5.4,"lintel",2.62);h(-10,166),p(18,159,3,8),p(-55,163,7),p(-12,89,10),h(-45,90,8),h(60,87,10),_([[-38,188],[47,182],[73,188],[-76,168],[-36,154],[55,155],[-65,94],[80,92],[9,103],[-29,115],[25,136],[-72,144],[70,111],[-78,128],[57,137],[-56,132]]);for(let[d,f,g,M,y]of[[-36,107,6,6,5],[31,111,7,8,6],[71,132,7,11,5],[-61,149,7,8,5],[-15,138,5,9,4],[14,122,4,7,4],[48,151,5,5,3],[-45,124,3,3,2.4]])u(d,f,g,M,y,"rock");if(i===2&&_([[-14,116],[34,126],[65,131],[30,145],[42,135],[-62,117],[-27,129],[-16,153],[78,117],[-42,145],[8,142],[26,103],[69,146],[-77,105],[-30,145]]),i===1&&(p(-5,109,9),p(18,144,8),p(6,128,3,9),p(-30,93),u(-64,165,3,4,12,"crane")),i===0&&(m(-59,85,11,10,7,"radar"),p(-12,144,9),h(6,116,7)),m(-20,70,11,10,6),m(30,69,12,10,6),p(1,55,11,3),h(-10,56,6),p(20,50,3,10),p(-43,52,6),m(65,47,11,14,7),m(-58,63,13,9),h(63,31,9),p(-71,48,9),h(32,43,6),p(-12,34,3,7),_([[-37,73],[40,80],[63,71],[-76,69],[78,39],[-56,43],[36,52],[-41,34],[75,15],[-65,28]]),i===0)m(19,26,14,12,8,"radar"),m(-10,18,9,12,5),m(-66,16,12,12,7,"radar"),m(57,7,9,18,5),p(3,34,3,12),p(37,11,5,10),h(-21,7),h(7,16,3,7),p(-34,23,5,3),p(68,22,8),p(78,0,3,12),u(10,0,2,10,6,"wall"),u(4,6,4,2,2,"case"),t.push({x:0,z:0,w:11.3,d:5.6,h:6.4,base:6,k:"roof"}),_([[31,34],[-38,5],[-15,25],[61,20],[-75,10]]);else if(i===1){m(9,30,13,9,7),m(-65,10,12,15,8);for(let d of[[-15,22,11,3,5.4],[-7,14,3,12],[1,21,3,10],[10,14,11,3],[20,5,3,13,5.4],[10,3,3,12],[-32,16,3,13],[36,27,3,11,5.4],[61,21,11,3],[57,10,3,11],[75,27,3,13],[74,8,11,3],[34,4,4,9]])p(...d);for(let d of[[-14,6],[5,8],[-37,28],[28,15],[-53,23]])h(...d);u(40,0,3,4,12,"crane")}else{for(let d of[[12,29],[27,11],[-17,11],[64,11],[-63,33],[-38,17]])m(...d);for(let d of[[-23,24,5,10,4],[5,6,6,7,4.6],[35,32,6,9,6],[59,25,8,7,4],[79,19,7,14,5],[10,17,4,4,3],[-35,7,7,6,4],[-12,24,6,5,4]])u(...d,"rock");_([[0,27],[3,23],[-6,29],[16,5],[33,22],[39,12],[-29,6],[23,35],[68,26],[57,5],[79,7],[-41,24],[-41,15],[-16,3],[-7,16],[28,26],[-56,15],[-71,15],[-70,10]])}for(let d of[1,-1]){let f=-14*d,g=180*d;n.push({x:f,z:g,y:0,yaw:d===1?0:Math.PI,type:"tank",driver:-1,respawn:0,speed:0,ox:f,oz:g}),o.push({x:f,z:g,type:"tank"})}for(let d of n)d.max=lp[d.type],d.hp=d.max;for(let d of[1,-1]){let f=(i===2?13:12)*d,g=(i===2?69:70)*d,M=14.5,y=c.length;c.push({x:f,z:g,h:M,j:d,tower:!0,lx:f-8.2*d,lz:g,rx:f+8.2*d}),s.push({x:f,z:g,type:"tower"}),t.push({x:f,z:g,w:7.25,d:5.3,h:M-.09,base:M-.6,k:"roof"});for(let b of[-1,1]){t.push({x:f,z:g+b*4.95,w:7.14,d:.24,h:M+1,base:M-.15,k:"parapet",roof:y});for(let w of[-1,1])l(f+b*6,g+w*4,.74,.74,M-.6,"pylon"),t.push({x:f+b*6.92,z:g+w*3.1,w:.22,d:1.78,h:M+1,base:M-.1,k:"parapet",roof:y})}t.push({x:f+3*d,z:g+1.9*d,w:1.36,d:1,h:M+2.13,base:M-.1,k:"case",roof:y})}let v=ap(i);for(let d of v)e=e.filter(f=>Math.abs(f.x-d.x)>d.w+f.w+1||Math.abs(f.z-d.z)>d.d+f.d+5),r=r.filter(f=>Math.abs(f.x-d.x)>d.w+1||Math.abs(f.z-d.z)>d.d+2),r.push({x:d.x+7*d.j,z:d.z,cool:0});for(let d of e){let f=Nn(d.x,d.z,i);f&&(d.h+=f,d.base=f-3,d.slope=!0)}for(let d of r)d.y=ft(d.x,d.z,i);for(let d of v){let f=(g,M,y,b)=>l(d.x+g*(d.w+M)/2,d.z+y,d.w-M,2*b,7,"cliff",-3);f(-d.j,5.8,0,d.d),f(d.j,9.5,0,5);for(let g of[-1,1])f(d.j,5.8,g*(d.d+5)/2,(d.d-5)/2),l(d.x+g*4.25,d.z+g*d.d*.48,3.1,4,2.75,"spire");for(let g=0;g<8;g++){let M=(g+.5)/4-1;t.push({x:d.x,z:d.z+M*d.d,w:d.w,d:d.d/8,h:9+15*(1-Math.abs(M)),k:"vault",base:6})}}return{map:i,caves:v,walls:e,ceilings:t,vehicles:n,posts:s,med:r,pads:o,doors:a,roofs:c,solid:e.concat(t,a)}}function Qt(i,e,t,n=.45,s=!1){return Math.abs(e)>88-n||Math.abs(t)>200-n||!s&&i.doors.some(r=>!r.open&&Math.abs(r.x-e)<r.w+n&&Math.abs(r.z-t)<r.d+n)||i.walls.some(r=>r.k!=="lintel"&&Math.abs(r.x-e)<r.w+n&&Math.abs(r.z-t)<r.d+n)}var he=(i,e)=>Math.hypot(i.x-e.x,i.z-e.z),kt=(i,e)=>Math.atan2(e.x-i.x,i.z-e.z),qe=(i,e,t)=>Math.min(t,Math.max(e,i)),Rn=i=>Math.atan2(Math.sin(i),Math.cos(i));function Ji(i,e,t,n,s,r,o,a=260,c=0,l=null){let u=null,p=a;for(let h of i.solid){if(h.open)continue;let m=h.x-e,_=h.z-n,v=h.w+c,d=h.d+c;if(Math.abs(m)>Math.abs(s)*p+v||Math.abs(_)>Math.abs(o)*p+d)continue;let f=0,g=p;if(s){let M=(m-v)/s,y=(m+v)/s;f=Math.max(f,Math.min(M,y)),g=Math.min(g,Math.max(M,y))}if(!(f>g)){if(o){let M=(_-d)/o,y=(_+d)/o;f=Math.max(f,Math.min(M,y)),g=Math.min(g,Math.max(M,y))}if(!(f>g)){if(r){let M=(h.base-t)/r,y=(h.h-t)/r;f=Math.max(f,Math.min(M,y)),g=Math.min(g,Math.max(M,y))}else if(t<h.base||t>h.h)continue;f<=g&&(p=f,u=h)}}}if(t+Math.min(0,p*r)<25){for(let h=0;h<p;h+=.75)if(t+h*r<Nn(e+h*s,n+h*o,i.map)-.001){let m=Math.max(0,h-1),_=h;for(let v=0;v<6;v++){let d=(m+_)*.5;t+r*d<Nn(e+d*s,n+d*o,i.map)?_=d:m=d}p=_,u=null;break}}if(r<0||t<5)for(let h of[-1,1]){let m=(5-t)/r;m>0&&m<p&&Math.abs(e+s*m-48*h)<5.1&&h*(n+o*m)>=37&&h*(n+o*m)<=47&&(p=m,u=null),m=(5*(65-h*n)-18*t)/(18*r+5*h*o),m>0&&m<p&&Math.abs(e+s*m-48*h)<5.1&&h*(n+o*m)>=47&&h*(n+o*m)<=65&&(p=m,u=null)}if(l&&p<a){let h=e+s*p,m=t+r*p,_=n+o*p;if(u){let v=u,d=Math.abs(Math.abs(h-v.x)-v.w),f=Math.abs(Math.abs(_-v.z)-v.d),M=Math.min(Math.abs(m-v.h),Math.abs(m-v.base))<Math.min(d,f)?"y":d<f?"x":"z";l.face=M==="x"?Math.sign(h-v.x):M==="y"?m>=(v.base+v.h)/2?2:-2:3*Math.sign(_-v.z),l.kind=l.face===2?"snow":v.k}else l.kind="snow",l.face=2}return p}function Ct(i,e,t,n,s,r=0){let o=he(e,t)||.001;return Ji(i,e.x,n,e.z,(t.x-e.x)/o,(s-n)/o,(t.z-e.z)/o,o,r)>=o-.01}var nc=new WeakMap;function Ki(i,e,t){let n=v=>{let d=v.x-e.x,f=v.z-e.z;for(let g of i.walls){if(g.k==="lintel")continue;let M=g.w+.45,y=g.d+.45,b=g.x-e.x,w=g.z-e.z;if(!(Math.abs(b)>M+Math.abs(d)||Math.abs(w)>y+Math.abs(f))&&Math.abs(b-d*.5)<=M+Math.abs(d*.5)&&Math.abs(w-f*.5)<=y+Math.abs(f*.5)&&Math.abs(b*f-w*d)<M*Math.abs(f)+y*Math.abs(d))return!1}return!0};if(n(t))return kt(e,t);let s=177,r=s*401,o=v=>v%s-88,a=v=>Math.floor(v/s)-200;if(!nc.has(i)){let v=new Uint8Array(r);v.fill(1);for(let d=0;d<r;d++)(Math.abs(o(d))===88||Math.abs(a(d))===200)&&(v[d]=0);for(let d of i.walls)if(d.k!=="lintel")for(let f=Math.ceil(d.z-d.d-.49);f<=d.z+d.d+.49;f++)for(let g=Math.ceil(d.x-d.w-.49);g<=d.x+d.w+.49;g++)v[(f+200)*s+g+88]=0;nc.set(i,{free:v,prev:new Int32Array(r),q:new Int32Array(r)})}let{free:c,prev:l,q:u}=nc.get(i),p=Math.round(e.x)+88+(Math.round(e.z)+200)*s,h=1,m=p,_=1/0;u[0]=p,l.fill(-1),l[p]=p;for(let v=0;v<h;v++){let d=u[v],f=(o(d)-t.x)**2+(a(d)-t.z)**2;if(f<_&&(_=f,m=d,_<1))break;for(let g=0;g<4;g++){let M=d+(g===0?1:g===1?-1:g===2?s:-s);c[M]&&l[M]===-1&&(l[M]=d,u[h++]=M)}}for(;m!==p;){let v={x:o(m),z:a(m)};if(l[m]===p||he(e,v)<24&&n(v))return kt(e,v);m=l[m]}return kt(e,t)}var Xe=(i,e)=>(i&1)===(e&1),Vo=i=>i%2?-1:1,Xs=i=>(i%2?"Ember":"Frost")+" "+(1+(i>>1)),vs=(i,e)=>i.hold?Math.floor(i.clock[e%2]+1e-7):i.players.reduce((t,n)=>t+(Xe(e,n.i)?n.score:0),0),In={x:0,z:0,r:13};function tu(i,e){if(!i.hold||i.win>=0)return;let t=0;for(let n of i.players)!n.off&&!n.dead&&!n.shield&&!n.climb&&n.ride<0&&n.y<3&&he(n,In)<=In.r&&(t|=1<<n.i%2);if(i.control=t,t===1||t===2){let n=t-1;i.clock[n]=Math.min(60,i.clock[n]+e),i.clock[n]>=60-1e-7&&(i.clock[n]=60,i.win=n)}}function bn(i,e,t=!1,n=!1){let s,r=1/0;for(let o of i.players)if(!Xe(e.i,o.i)){let a=he(e,o)+(o.off?5e3:o.dead?3e3:o.shield?2e3:0)+(n&&!o.air?1300:0);t&&(a+=310*Math.abs(Rn(kt(e,o)-e.yaw))),a<r&&(r=a,s=o)}return s}var nu=75,cp=3.2,hp=.46,qs=16,sc=[[0,0],[-6,-3],[5,4],[0,-7],[-4,6],[7,-2]];function Ms(i){return Number.isFinite(i?.x)&&Number.isFinite(i?.z)&&Math.abs(i.x)<=88&&Math.abs(i.z)<=200}function iu(i,e){return{x:Math.round(qe(i,0,1)*176-88),z:Math.round(qe(e,0,1)*400-200)}}function su(i,e,t){let n=sc.map(([s,r],o)=>{let a=qe(t.x+s,-88,88),c=qe(t.z+r,-200,200),l=ft(a,c,i.map);for(let u of i.solid)!u.open&&u.k!=="pine"&&Math.abs(u.x-a)<=u.w&&Math.abs(u.z-c)<=u.d&&(l=Math.max(l,u.h));return{x:a,z:c,y:l,at:i.time+cp+o*hp}});return{i:e,x:t.x,z:t.z,shots:n,landed:0}}function Ys(i,e){return i.barrages.find(t=>t.i%2!==e.i%2&&he(e,t)<qs)}var up=(i,e=!1)=>qe(.285-i*.0045,.06,.26)*(e?.72:1);function fp(i,e,t){let n=he(e,t);if(n>52)return e.wing=null,t;if(!e.slot)return n>22?t:null;if(!e.wing||he(e.wing.origin,t)>11||e.wing.id!==t.i){let s=kt(i.players[e.i],t),r=e.slot===1?-1:1,o=Math.cos(s)*r,a=Math.sin(s)*r;e.wing=null;for(let c of[17,12,21,8])for(let l of[4,11,-6]){let u={x:t.x+o*c+a*l*r,z:t.z+a*c-o*l*r};if(Qt(i,u.x,u.z,.85))continue;let p=Ct(i,u,t,ft(u.x,u.z,i.map)+1.4,t.y+1.2);if((!e.wing||p)&&(e.wing={...u,id:t.i,origin:{x:t.x,z:t.z}}),p)return e.wing}}return e.wing&&he(e,e.wing)>2?e.wing:null}var ru=new WeakMap,bs=(i,e)=>Math.abs(e.x-i.x)<=17&&Math.abs(e.z-i.z)<=5,dp=(i,e)=>!Qt(i,e.x,e.z,1.15)&&!i.ceilings.some(t=>Math.abs(t.x-e.x)<t.w+1&&Math.abs(t.z-e.z)<t.d+1)&&!i.vehicles.some(t=>!t.respawn&&he(t,e)<4)&&!i.players.some(t=>he(t,e)<(t.i===e.i?3:10))&&!i.fires.some(t=>bs(t,e));function pp(i,e,t){let n=[];for(let s=0;s<3;s++){let r=!1;e:for(let o of[6,11,15,20,26,33,42])for(let a=0;a<24;a++){let c=s*2.094+a*.262,l=t.x+o*Math.cos(c),u=t.z+o*Math.sin(c);if(!(!dp(i,{x:l,z:u,i:e})||n.some(p=>he(p,{x:l,z:u})<5))){n.push({i:e,slot:s,x:l,z:u,y:ft(l,u,i.map)+27+3*s,hp:65,until:i.time+65,yaw:e?Math.PI:0,air:!0,walk:0,hit:0,next:0,think:0}),r=!0;break e}}if(!r)return[]}return n}function ou(i,e,t,n){let s=e.i;if(Ms(t.drop)&&i.dropAt[s]<=i.time){let r=pp(i,s,t.drop);if(r.length!==3){n(i,"message",s,{text:"No clear drop zone \xB7 Choose open snow"});return}for(let o of i.players)Xe(o.i,s)&&(i.dropAt[o.i]=i.time+90);i.squad.push(...r),n(i,"drop",s,{x:t.drop.x,z:t.drop.z})}if(Ms(t.burn)&&e.napalm){if(i.fires.some(a=>Xe(s,a.i))){n(i,"message",s,{text:"Team napalm already active \xB7 Charge saved"});return}e.napalm=!1;let r=qe(t.burn.x,-71,71),o=qe(t.burn.z,-195,195);i.fires.push({x:r,z:o,i:s,start:i.time+2.4,end:i.time+11.4,next:i.time+2.4,lit:!1}),n(i,"napalm",s,{x:r,z:o})}}function $i(i,e,t,n){e.hp<=0||(e.hp=Math.max(0,e.hp-t),e.hit=.22,n(i,"trooper",e.i,{x:e.x,y:e.y+1,z:e.z,down:!e.hp}))}function au(i,e,{log:t,damage:n,eye:s,concealed:r,whiteout:o,sheltered:a,destroy:c}){i.fires=i.fires.filter(l=>{if(i.time>=l.end)return!1;if(i.time<l.next)return!0;if(!l.lit){l.lit=!0;for(let p of[-12,0,12])t(i,"burst",l.i,{x:l.x+p,y:ft(l.x+p,l.z,i.map),z:l.z})}l.next+=.5;let u=p=>bs(l,p)&&Math.abs(p.y-ft(p.x,p.z,i.map))<2.7&&!a(i,p);for(let p of i.players)!Xe(p.i,l.i)&&u(p)&&n(i,p.i,18,l.i,"Napalm");for(let p of i.squad)!Xe(p.i,l.i)&&u(p)&&$i(i,p,18,t);for(let p of i.vehicles)!p.respawn&&p.driver<0&&u(p)&&(p.hp=Math.max(0,p.hp-18),p.hp||c(i,p,l.i));return!0});for(let l of i.squad){if(l.until<=i.time||!l.hp)continue;let u=bn(i,l);if(l.hit=Math.max(0,l.hit-e),l.air){let h=ft(l.x,l.z,i.map);l.y=Math.max(h,l.y-6.5*e),l.y===h&&(l.air=!1,l.next=i.time+.65+.3*l.slot);continue}if(i.time>=l.think){l.think=i.time+.26+l.slot*.035;let h=o(i,l),m=f=>!h&&he(l,f)<65&&Ct(i,l,f,l.y+1.5,f===u?s(f)-.18:f.y+.96),_=i.players.filter(f=>!Xe(f.i,l.i)&&!f.dead&&!f.off&&!f.shield&&!r(l,f)&&!h&&he(l,f)<55&&Ct(i,l,f,l.y+1.5,s(f)-.18)).sort((f,g)=>he(l,f)-he(l,g)),v=!!_.length;v&&(u=_[0]);let d=i.squad.find(f=>!Xe(f.i,l.i)&&f.hp>0&&m(f));if(ru.set(l,v?u:d),l.dir=null,!h&&!u.dead&&!u.off&&!r(l,u)){let f=fp(i,l,u);!f&&!v&&he(l,u)>3&&(f=u),f&&(l.dir=Ki(i,l,f))}}let p=ru.get(l);if(p&&i.players[p.i]===p&&(u=p),p&&p.hp&&!p.dead&&!p.shield&&(l.yaw=kt(l,p),l.next<=i.time)){l.next=i.time+1.12+Math.random()*.82;let h=p===u?s(p)-.22:p.y+1;if(o(i,l)||p===u&&r(l,u)||!Ct(i,l,p,l.y+1.46,h))continue;let m=Math.random()<up(he(l,p),l.dir!=null);t(i,"squadFire",l.i,{x:l.x,y:l.y+1.46,z:l.z,X:p.x+(m?0:1.55*Math.cos(l.yaw)),Y:h+(m?0:.36),Z:p.z+(m?0:1.55*Math.sin(l.yaw))}),m&&(p===u?n(i,p.i,5,l.i,"Reinforcements",l):$i(i,p,12,t))}if(l.dir!=null){p||(l.yaw+=qe(Rn(l.dir-l.yaw),-e*8,e*8));let h=e*(7.2+l.slot*.4),m=Math.sin(l.dir)*h,_=-Math.cos(l.dir)*h;for(let v of i.squad)v!==l&&he(v,l)<1.4&&(m+=(l.x-v.x)*e*2,_+=(l.z-v.z)*e*2);Qt(i,l.x+m,l.z,.4)||(l.x+=m),Qt(i,l.x,l.z+_,.4)||(l.z+=_),l.y=ft(l.x,l.z,i.map),l.walk+=e*10}}i.squad=i.squad.filter(l=>l.hp>0&&l.until>i.time)}function lu({i,slot:e,x:t,y:n,z:s,yaw:r,air:o,hp:a,walk:c,hit:l,until:u}){return{i,slot:e,x:t,y:n,z:s,yaw:r,air:o,hp:a,walk:c,hit:l,until:u}}function hu(i,e){let t=Math.sin(e.yaw),n=Math.cos(e.yaw);i.x=e.x+n*i.u-t*i.w,i.z=e.z+n*i.w+t*i.u,i.y=e.y+i.h}function mp(i,e,t){for(let[n,s]of i.vehicles.entries()){if(s.respawn||he(e,s)>4)continue;let r=s.type==="tank",o=s.type==="heli",a=Math.sin(s.yaw),c=Math.cos(s.yaw),l=e.x-s.x,u=e.z-s.z,p=c*l+a*u,h=c*u-a*l,m=e.y-s.y,_=r?2.05:o?1.38:.72,v=r?3.05:o?2.53:1.54,d=r?2.68:o?2.86:1.37;if(!(Math.abs(p)>_||Math.abs(h)>v||m>d||m<0))return e.sticky?(Math.abs(p)/_>Math.abs(h)/v?p=(Math.sign(p)||1)*(r?2.22:_):h=(Math.sign(h)||1)*(r?h>0?2.9:3.1:v),Object.assign(e,{u:p,w:h,h:qe(m,.52,r?1.26:o?1.7:.83),mount:n,rest:!0}),hu(e,s),t(i,"message",e.i,{text:"C4 attached \xB7 "+Zi[s.type]+" \xB7 Tap Detonate"}),!0):(e.at=i.time,!0)}return!1}function uu(i,e,t,n,s){let r=i.bombs.find(p=>p.sticky&&p.i===e.i);if(t.plastic&&r){i.time>=r.at&&!(e.ride>=0&&e.ride===r.mount)&&(r.trigger=!0);return}if(e.ride>=0||i.time<e.throwAt||e.shield||e.freeze)return;let o=!!t.plastic;if(o?!e.charges:!e.frags)return;o?e.charges--:e.frags--;let a=o?13:20,c=qe(e.pitch+(o?.1:.085),-1.35,1.49),l=a*Math.cos(c),u={i:e.i,sticky:o,x:e.x,y:n(e)-.18,z:e.z,vx:Math.sin(e.yaw)*l,vz:-Math.cos(e.yaw)*l,vy:a*Math.sin(c),at:i.time+(o?.45:1.8),mount:-1,rest:!1};e.throwAt=i.time+.66,e.cd=Math.max(e.cd,.38),e.camo=e.blend=0,e.last=i.time,i.bombs.push(u),s(i,"toss",e.i,{x:e.x,y:u.y,z:e.z,sticky:o})}function gp(i,e,t,n){e.vy-=16*t;let s=Math.hypot(e.vx,e.vy,e.vz),r=s*t;if(!s)return;let o=e.vx/s,a=e.vy/s,c=e.vz/s,l={},u=Ji(i,e.x,e.y,e.z,o,a,c,r,.085,l),p=u<r?Math.max(0,u-.025):u;e.x+=p*o,e.y+=p*a,e.z+=p*c;let h=ft(e.x,e.z,i.map)+.115;if(!mp(i,e,n)){if(!e.sticky)for(let m of i.players)m.i%2!==e.i%2&&!m.dead&&m.ride<0&&he(e,m)<.62&&e.y>m.y&&e.y<m.y+(m.low?1.1:2)&&(e.at=i.time);if(e.y<=h||u<r||Math.abs(e.x)>=88||Math.abs(e.z)>=200){let m=Math.abs(l.face)||2;if(e.y<=h&&(e.y=h,m=2),Math.abs(e.x)>=88||Math.abs(e.z)>=200||e.sticky||s<4||e.bounced){e.rest=!0;return}e.bounced=!0,e.vx*=m===1?-.26:.31,e.vz*=m===3?-.26:.31,e.vy*=m===2?-.28:.36}}}function xp(i,e,{log:t,damage:n,destroy:s}){let r=e.sticky?"C4":"Grenade";t(i,"burst",e.i,{x:e.x,y:e.y,z:e.z});let o=(c,l=1)=>{let u=Math.hypot(he(e,c),e.y-c.y-l);return u>7||!Ct(i,e,c,e.y,c.y+l)?0:Math.max(0,Math.round((e.sticky?180:145)*(1-u/7)))};for(let c of i.players)if(c.i%2!==e.i%2&&c.ride<0&&!c.dead){let l=o(c,c.low?.55:.95);l&&n(i,c.i,l,e.i,r,e)}for(let[c,l]of i.vehicles.entries()){if(l.respawn||l.driver===e.i)continue;let u=c===e.mount?l.max:o(l);u&&(l.driver>=0?n(i,l.driver,u,e.i,r,e):(l.hp=Math.max(0,l.hp-u))===0&&s(i,l,e.i))}for(let c of i.squad)if(c.i%2!==e.i%2&&c.hp){let l=o(c);l&&$i(i,c,l,t)}let a=i.yeti;if(a?.hp&&a.owner%2!==e.i%2){let c=o(a,1.3);c&&(a.hp=Math.max(0,a.hp-c),a.hit=.22,a.hp||(a.fall=1.15,t(i,"slain",e.i,{x:a.x,y:a.y+.8,z:a.z})))}}function fu(i,e,t){i.bombs.length&&(i.bombs=i.bombs.filter(n=>{let s=i.vehicles[n.mount];return s?.respawn||n.sticky&&i.players[n.i].dead?!1:(s?hu(n,s):n.rest||gp(i,n,e,t.log),n.trigger||!n.sticky&&i.time>=n.at?(xp(i,n,t),!1):!0)}))}function du(i,e,t){if(!i.wild)return;let n=a=>!a.off&&!a.dead&&!a.shield&&!a.climb&&a.ride<0&&a.roof<0&&Math.abs(a.z)<161;if(!i.bear){if(i.time<i.wild)return;let a=i.caves.flatMap(l=>[-1,1].map(u=>({x:l.x,z:l.z+u*(l.d+1)}))).filter(l=>!Qt(i,l.x,l.z,1)&&i.players.every(u=>u.dead||he(l,u)>23));if(!a.length){i.wild=i.time+8;return}let c=a[Math.floor(Math.random()*a.length)];i.bear={...c,den:c,y:ft(c.x,c.z,i.map),walk:0,yaw:0,swipe:0,next:i.time+1,leave:i.time+38,target:-1,think:0},t(i,"roar",-1,c)}let s=i.bear;if(i.time>=s.think){s.think=i.time+.38;let a=p=>p.ping&&i.time-p.ping.at<4,c=p=>he(p,s)-(a(p)?32:0),l=i.time<s.leave&&i.players.filter(n).filter(p=>he(p,s)<(a(p)?115:75)&&(!p.camo&&p.blend<1||a(p)||he(p,s)<5)).sort((p,h)=>c(p)-c(h))[0];s.target=l?l.i:-1;let u=l||(i.time<s.leave?{x:0,z:0}:s.den);s.yaw=Ki(i,s,u),s.still=he(s,u)<2.4}if(i.time>=s.leave&&(he(s,s.den)<3||i.time>s.leave+15)){i.bear=null,i.wild=i.time+35+Math.random()*40;return}let r=i.players[s.target],o=r&&n(r)&&he(s,r)<3.15&&Math.abs(s.y-r.y)<2.2&&Ct(i,s,r,s.y+1,r.y+1);if(s.swipe>0)s.swipe=Math.max(0,s.swipe-e),!s.swipe&&o&&(r.slow=Math.max(r.slow,1.35),r.hit=.25,r.blend=r.camo=0,r.hp=Math.max(1,r.hp-15),r.last=i.time,t(i,"message",r.i,{text:"Bear swipe \xB7 Slowed!"}));else if(o)s.yaw=kt(s,r),i.time>s.next&&(s.swipe=.85,s.next=i.time+4,t(i,"roar",r.i,{x:s.x,z:s.z}));else if(!s.still){let a=e*(r?8.4:6.6),c=s.x+Math.sin(s.yaw)*a,l=s.z-Math.cos(s.yaw)*a;Qt(i,c,s.z,.43)||(s.x=c),Qt(i,s.x,l,.43)||(s.z=l),s.y=ft(s.x,s.z,i.map),s.walk+=e*9}}var Fn=[{name:"Vektor 32",type:"Assault rifle",cap:32,cd:.105,power:24,spread:.009,load:1.65,zoom:42},{name:"Lynx 6",type:"Sniper rifle",cap:6,cd:1.15,power:96,spread:.001,load:2.2,zoom:13},{name:"Mistral 45",type:"Submachine gun",cap:45,cd:.072,power:17,spread:.022,load:1.35,zoom:46},{name:"Ridge 8",type:"Shotgun",cap:8,cd:.74,power:19,spread:.076,load:1.9,zoom:51},{name:"Skylance",type:"Door gun",cap:60,cd:.14,power:20,spread:.017,load:2.65,zoom:37},{name:"Frostbite AA",type:"Anti-air launcher",cap:1,cd:.6,power:180,load:4,zoom:43},{name:"Boreal 90",type:"Tank cannon",cap:5,cd:1.52,power:128,spread:.0014,load:3.7,zoom:24}],Js=["Arc snare","Tracker beacon","Ice trap","Echo decoy","Door charge"],lt=i=>i.y+(i.ride>=0?i.air?1.12:i.tank?1.82:1.48:i.prone?.415:i.low?.72:1.63),_p=["58 damage + slow \xB7 3.6 m","Marks enemy on radar for 9s \xB7 9 m","Freezes for 3s \xB7 3.6 m","Fakes enemy radar contact every 3s","70 damage when the enemy opens the door"],mu=(i,e)=>({i,x:[0,-8,8][i>>1]*Vo(i),y:0,z:Vo(i)*186,yaw:i%2?Math.PI:0,pitch:0,low:!1,prone:!1,lean:0,gun:e,clips:Fn.map(t=>t.cap),cd:0,reload:0,hp:100,score:0,streak:0,strike:!1,napalm:!1,tank:!1,launcher:!1,lock:0,dead:0,shield:0,shot:0,walk:0,hit:0,ride:-1,air:!1,kit:4,frags:2,charges:1,throwAt:0,roof:-1,climb:null,cool:0,blinkAt:0,camo:0,blend:0,armour:0,rush:0,ir:0,irCool:0,freeze:0,trap:0,slow:0,scan:0,ping:null,seq:0,last:-20,life:0,aim:!1}),gu=(i=0,e=[0,0])=>{let t={...Go(i),players:e.map((n,s)=>mu(s,n)),time:-3,win:-1,events:[],id:0,bombs:[],traps:[],yeti:null,storms:[],rockets:[],barrages:[],hold:!1,control:0,clock:[0,0],reloadAt:e.map(()=>0),dropAt:e.map(()=>0),squad:[],fires:[]};return t.whistle=Su(t),t};function et(i,e,t,n={}){i.events.push({k:e,i:t,id:++i.id,...n}),i.events.length>48&&i.events.shift()}var Wo=(i,e)=>i.vehicles.findIndex(t=>t.driver<0&&!t.respawn&&Math.abs(e.y-t.y)<2&&he(t,e)<(t.type==="heli"?5.8:t.type==="tank"?4.6:3.5));function rc(i,e,t,n,s){if(e.roof>=0){let o=i.roofs[e.roof],a=(c,l)=>!i.ceilings.some(u=>u.roof===e.roof&&Math.abs(u.x-c)<u.w+s&&Math.abs(u.z-l)<u.d+s);a(e.x+t,e.z)&&(e.x=qe(e.x+t,o.x-6.7,o.x+6.7)),a(e.x,e.z+n)&&(e.z=qe(e.z+n,o.z-4.85,o.z+4.85)),e.y=o.h;return}let r=Math.max(1,Math.ceil(Math.hypot(t,n)/.28));for(let o=0;o<r;o++)Qt(i,e.x+t/r,e.z,s)||(e.x+=t/r),Qt(i,e.x,e.z+n/r,s)||(e.z+=n/r);e.y=ft(e.x,e.z,i.map)}function Hr(i,e,t){e.respawn||(e.hp=0,e.respawn=eu[e.type],et(i,"blast",t,{x:e.x,y:e.y,z:e.z,vehicle:e.type}))}function xu(i,e,t=!1){let n=i.vehicles[e.ride];if(n){if(t)Hr(i,n,e.i);else{if(e.air&&(Qt(i,e.x,e.z,4.1)||Math.abs(e.z)<70&&ft(e.x,e.z,i.map)>0||i.ceilings.some(o=>Math.abs(o.x-e.x)<o.w+3&&Math.abs(o.z-e.z)<o.d+3))){et(i,"message",e.i,{text:"Land over open snow"});return}let s=e.air?4.2:e.tank?3.8:2.1,r;for(let o=0;o<12;o++){let a=e.yaw+o*Math.PI/6,c=e.x+Math.cos(a)*s,l=e.z+Math.sin(a)*s;if(!Qt(i,c,l,.63)&&Ct(i,e,{x:c,z:l},ft(e.x,e.z,i.map)+.7,ft(c,l,i.map)+.7,.2)){r={x:c,z:l};break}}if(!r){et(i,"message",e.i,{text:"Move clear of cover to exit"});return}n.y=ft(n.x,n.z,i.map),Object.assign(e,r,{y:ft(r.x,r.z,i.map)})}n.driver=-1,n.speed=0,e.ride=-1,e.air=e.tank=!1,e.reload=0,e.cd=.3}}function yp(i,e){if(e.ride>=0){xu(i,e);return}let{door:t,roof:n}=Yo(i,e);if(t>=0)return Mu(i,t,e);if(n>=0)return Ho(i,e,n);let s=Wo(i,e),r=i.vehicles[s];if(!r){et(i,"message",e.i,{text:"Move next to a door, ladder or vehicle"});return}e.launcher=!1,e.lock=0,e.camo=0,r.driver=e.i,e.ride=s,e.air=r.type==="heli",e.tank=r.type==="tank",e.flight=i.time,e.low=e.prone=!1,e.lean=0,e.reload=0,e.cd=.32,e.x=r.x,e.z=r.z,e.y=r.y,e.shield=0,et(i,"message",e.i,{text:e.air?"Auto climb  /  Aim down to fire":e.tank?"Boreal 90 \xB7 Aim to zoom \xB7 Fire cannon":"Snowmobile  /  Steer with your aim"})}var $s=i=>i.tank?6:i.air?4:i.launcher?5:i.gun;function Xo(i,e,t){let n=i.players[e];if(!(!n||n.off===t))if(t){if(n.ride>=0){let s=i.vehicles[n.ride];s.y=ft(s.x,s.z,i.map),s.driver=-1,s.speed=0}i.whistle.owner===e&&(i.whistle={owner:-2,next:i.time+8}),i.bombs=i.bombs.filter(s=>s.i!==e),Object.assign(n,{off:!0,hp:0,dead:2.8,ride:-1,air:!1,tank:!1,climb:null,streak:0})}else n.off=!1,n.dead=.1}function fi(i,e,t,n,s,r){let o=i.players[e],a=i.players[n];if(o.off||o.shield||o.dead||i.win!==-1||Xe(e,n))return;o.armour&&o.ride<0&&(t*=.5),o.camo=0;let c=i.vehicles[o.ride];c&&(t=Math.min(c.hp,Math.round(t)),c.hp-=t,c.hp||(o.hp=0)),o.blend=0,o.hit=.28,o.last=i.time,t=Math.round(t),c||(o.hp=Math.max(0,o.hp-t)),et(i,"hit",e,{source:n,value:t,kind:s,x:o.x,y:lt(o)-.35,z:o.z,from:kt(o,r||a),armoured:!!o.armour||!!c}),o.hp||(i.whistle.owner===e&&(i.whistle={owner:-2,next:i.time+8}),o.fellFromAir=o.air,o.lock=0,o.streak=0,++a.streak%3===0&&(a.strike=!0),a.streak===4&&(a.napalm=!0),o.climb=null,xu(i,o,!0),o.dead=2.8,a.score++,o.ping=null,et(i,"down",e,{source:n,kind:s}),!i.hold&&vs(i,n)>=7&&(i.win=n%2))}function vp(i,e){if(e.ride>=0||!e.kit||e.shield){et(i,"message",e.i,{text:e.ride>=0?"Exit vehicle first":e.shield?"Wait for spawn shield":"Resupply at a field kit"});return}let t=e.trap===4?Yo(i,e).door:-1;if(e.trap===4&&(!(t>=0)||i.doors[t].open||i.traps.some(s=>s.door===t))){et(i,"message",e.i,{text:"Stand beside a closed, unrigged bunker door"});return}let n=t>=0?i.doors[t]:e;if(i.traps.some(s=>he(s,n)<2&&Math.abs(s.y-e.y)<1.8&&s.i===e.i)){et(i,"message",e.i,{text:"Move farther from your other device"});return}e.blend=0,e.kit--,i.traps.push({x:n.x,z:n.z,y:t>=0?1.22:e.y,door:t,i:e.i,type:e.trap,arm:1.2,life:75}),i.traps.filter(s=>s.i===e.i).length>4&&i.traps.splice(i.traps.findIndex(s=>s.i===e.i),1),et(i,"message",e.i,{text:Js[e.trap]+" \xB7 Arms in 1.2s"})}function Un(i,e){return!e.dead&&!e.shield&&i.storms.some(t=>!Xe(t.i,e.i)&&t.timer<=0&&he(t,e)<On&&!Pn(i,e))}function ws(i,e){return!!(e.camo||e.blend>=1)&&!i.ir&&!e.scan&&he(i,e)>=6}function Mp(i,e){return e.gun===1&&!e.launcher&&e.ride<0&&!e.dead&&!e.climb&&!Pn(i,e)}function bp(i,e,t,n,s,r){let o=i.type==="heli",a=i.type==="tank",c=Math.cos(i.yaw),l=Math.sin(i.yaw),u=o?1.44:a?2.1:.66,p=o?1.38:a?1.42:.58,h=o?2.65:a?3.1:1.48,m=e.x-i.x,_=e.z-i.z,v=(m*c+_*l)/u,d=(t-i.y-(o?1.62:a?1.27:.72))/p,f=(_*c-m*l+(o?.34:0))/h,g=(n*c+r*l)/u,M=s/p,y=(r*c-n*l)/h,b=g*g+M*M+y*y,w=v*g+d*M+f*y,x=v*v+d*d+f*f-1,S=w*w-b*x;return S<0?1/0:(-w-Math.sqrt(S))/b}function Zs(i){return!i.lean||i.dead||i.ride>=0?i:{x:i.x+.5*i.lean*Math.cos(i.yaw),z:i.z+.5*i.lean*Math.sin(i.yaw)}}function Sp(i,e,t){let n=Zs(e),s=bn(i,e,!0),r=Zs(s),o=$s(e),a=Fn[o],c=he(n,r)||.01,l=lt(e),u=e.yaw,p=e.pitch,h=Rn(kt(n,r)-u),m=Math.atan2(lt(s)-l-.13,c),_=(t.touch?.075:.019)*(e.aim?.57:1)+.19/c;e.camo=e.blend=0,!t.bot&&!s.dead&&!Un(i,e)&&!ws(e,s)&&Math.abs(h)<_&&Math.abs(m-p)<(e.air?.2:_+.018)&&Ct(i,n,r,l,lt(s)-.13)&&(u+=h*.87,p=m),e.clips[o]--,e.cd=a.cd,e.shot=.125,e.ping={x:n.x,z:n.z,at:i.time},e.shield=0;let v=new Map,d,f=0,g=[],M=new Map;for(let y=0;y<(o===3?9:1);y++){let b=t.bot?t.scatter??a.spread:a.spread*(e.aim?.46:1)*(e.prone?.58:e.low?.8:1),w=u+(Math.random()*2-1)*b,x=p+(Math.random()*2-1)*b,S={},R=Math.sin(w),I=-Math.cos(w),N=Math.tan(x),L=Ji(i,n.x,l,n.z,R,N,I,o===3?34:o===1?425:250,0,S),D=null,P=!1,B=i.yeti,V=!1;if(B&&B.hp>0&&!Xe(B.owner,e.i)){let F=B.x-n.x,j=B.z-n.z,oe=F*R+j*I,fe=l+oe*N-B.y;oe>0&&oe<L&&Math.abs(F*I-j*R)<1&&fe>=0&&fe<3.55&&(L=oe,V=!0)}let C;for(let F of i.vehicles)if(F.driver<0&&!F.respawn){let j=bp(F,n,l,R,N,I);j>0&&j<L&&(L=j,C=F)}let J;for(let F of i.squad)if(!Xe(F.i,e.i)&&F.hp){let j=F.x-n.x,oe=F.z-n.z,fe=j*R+oe*I,De=l+fe*N-F.y;fe>0&&fe<L&&Math.abs(j*I-oe*R)<.55&&De>=0&&De<1.96&&(L=fe,J=F)}for(let F of i.players){if(Xe(F.i,e.i)||F.dead||F.off)continue;let oe=l+N*((F.x-n.x)*R+(F.z-n.z)*I)-F.y>(F.prone?.22:F.low?.4:.85)?Zs(F):F,fe=oe.x-n.x,De=oe.z-n.z,ne=fe*R+De*I,ve=l+N*ne-F.y;ne>0&&ne<L&&Math.abs(fe*I-De*R)<(F.air?1.55:F.tank?1.92:F.ride>=0?.84:.5)&&ve>=0&&ve<(F.air?2.6:F.tank?2.7:F.ride>=0?1.95:F.prone?.62:F.low?1.02:1.95)&&(D=F,L=ne,P=ve>(F.prone?.45:F.low?.82:1.67)&&F.ride<0&&(!t.bot||i.level===2))}if(D){let F=v.get(D)||{count:0,head:!1};F.count++,F.head||(F.head=P),v.set(D,F),S.kind=D.ride>=0?"vehicle":"suit",S.face=0}else J?($i(i,J,a.power,et),S.kind="suit",S.face=0):C?(M.set(C,(M.get(C)||0)+a.power),S.kind="vehicle",S.face=0):V&&(f++,S.kind="ice",S.face=0);if(i.bear&&i.bear.leave>i.time){let F=i.bear,j=F.x-n.x,oe=F.z-n.z,fe=j*R+oe*I;fe>0&&fe<L&&Math.abs(j*I-oe*R)<1.25&&Math.abs(l+N*fe-F.y-1)<1.08&&(F.leave=i.time,F.swipe=0,F.think=0,et(i,"message",e.i,{text:"Polar bear scared off"}))}S.kind&&g.push([n.x+L*R,l+L*N,n.z+L*I,S.kind,S.face]),y||(d={x:n.x,y:l,z:n.z,X:n.x+L*R,Y:l+L*N,Z:n.z+L*I,gun:o});for(let F of i.traps)if(!Xe(F.i,e.i)){let j=(F.x-n.x)*R+(F.z-n.z)*I;j>0&&j<L+.25&&Math.hypot(F.x-n.x-j*R,F.z-n.z-j*I,l+N*j-F.y-.13)<.46&&(F.life=0)}}if(f){let y=i.yeti;y.hp=Math.max(0,y.hp-f*a.power),y.hit=.22,et(i,"ice",e.i,{x:y.x,y:y.y+1.65,z:y.z}),y.hp||(y.fall=1.15,et(i,"slain",e.i,{x:y.x,y:y.y+.8,z:y.z}))}et(i,"fire",e.i,{...d,impacts:g});for(let[y,b]of M)y.hp=Math.max(0,y.hp-b),y.hp||Hr(i,y,e.i);if(o===6&&g.length){let y={x:d.X,y:d.Y,z:d.Z};et(i,"burst",e.i,y);let b=w=>Math.round(68-12*Math.hypot(he(w,y),w.y+.8-y.y));for(let w of i.players)!Xe(e.i,w.i)&&!v.has(w)&&b(w)>0&&Ct(i,y,w,y.y+.1,lt(w))&&fi(i,w.i,b(w),e.i,a.name);for(let w of i.squad)!Xe(w.i,e.i)&&b(w)>0&&Ct(i,y,w,y.y+.1,w.y+1)&&$i(i,w,b(w),et)}for(let[y,{count:b,head:w}]of v)fi(i,y.i,a.power*b*(w?1.5:1),e.i,w?"Precision hit":a.name)}function wp(i,e,t){let n=e.yaw+Math.atan2(t.s||0,t.m||0),s=[0,.26,-.26,.52,-.52,.79,-.79,1.2,-1.2,1.57,-1.57,2.1,-2.1,2.62,-2.62,Math.PI];for(let r of s)for(let o=24;o>=10;o-=2){let a=e.x+Math.sin(n+r)*o,c=e.z-Math.cos(n+r)*o;if(Qt(i,a,c,1))continue;let l={x:a,z:c,y:ft(a,c,i.map),i:e.i,ride:-1};if(!i.vehicles.some(u=>!u.respawn&&Math.abs(u.y-l.y)<4&&he(u,l)<(u.type==="heli"?4:u.type==="tank"?3.7:2))&&!(i.players.some(u=>!u.dead&&he(l,u)<3)||i.traps.some(u=>!Xe(u.i,e.i)&&u.type!==3&&he(l,u)<4))&&!((Ys(i,l)||i.fires.some(u=>!Xe(u.i,e.i)&&bs(u,l))||i.storms.some(u=>!Xe(u.i,e.i)&&he(u,l)<On))&&!Pn(i,l)))return et(i,"blink",e.i,{x:e.x,y:e.y,z:e.z,X:a,Y:l.y,Z:c}),Object.assign(e,{x:a,z:c,y:l.y,roof:-1,slow:0,freeze:0,camo:0,blend:0,blinkAt:i.time+30,lock:0,aim:!1,cd:Math.max(.28,e.cd)}),e.i||(i.lock=null),!0}return et(i,"message",e.i,{text:"No clear landing \xB7 Blink saved"}),!1}function _u(i,e,t){if(!(i.win>=0)&&(i.time+=e,!(i.time<0))){for(let n of i.med)n.cool=Math.max(0,n.cool-e);for(let n of i.vehicles)n.respawn&&(n.respawn=Math.max(0,n.respawn-e))===0&&Object.assign(n,{x:n.ox,z:n.oz,y:0,hp:n.max,yaw:n.oz>0?0:Math.PI,speed:0});for(let n of i.players){if(i.win>=0)break;if(n.off)continue;let s=t[n.i]||{},r=bn(i,n);if(n.dead){if(n.dead=Math.max(0,n.dead-e),!n.dead){let v=Vo(n.i),d=[[0,-8,8][n.i>>1],-37,44,-62,72].map(g=>({x:v*g,z:v*186})),f=d.find(g=>!Qt(i,g.x,g.z,1)&&i.players.every(M=>M.dead||M.off||(Xe(M.i,n.i)?he(g,M)>3:he(g,M)>38&&!Ct(i,g,M,1.6,lt(M)))))||d.find(g=>!Qt(i,g.x,g.z,1)&&!i.players.some(M=>!M.dead&&he(g,M)<3))||d[0];Object.assign(n,mu(n.i,n.gun),f,{seq:s.seq||0,score:n.score,strike:n.strike,napalm:n.napalm,blinkAt:n.blinkAt,life:n.life+1,shield:3})}continue}for(let v of["cd","shot","shield","hit","slow","scan","freeze","cool","camo","rush","armour","ir","irCool"])n[v]=Math.max(0,n[v]-e);if(n.yaw=s.yaw??n.yaw,n.pitch=qe(s.pitch||0,-1.28,1.28),n.climb){n.blend=0,bu(i,n,e);continue}if(s.blink&&n.ride<0&&i.time>=n.blinkAt&&wp(i,n,s))continue;if(s.use&&yp(i,n),n.dead||n.climb){n.blend=0;continue}if(s.infra&&!n.irCool&&!Un(i,n)&&(n.ir=9,n.irCool=24),(s.drop||s.burn)&&!Un(i,n)&&ou(i,n,s,et),s.salvo&&Ms(s.salvo)&&i.time>=i.reloadAt[n.i]&&!Un(i,n))if(r.dead||r.shield)et(i,"message",n.i,{text:"Enemy shield active \xB7 Strike saved"});else{for(let d of i.players)Xe(n.i,d.i)&&(i.reloadAt[d.i]=i.time+nu);let v=su(i,n.i,s.salvo);i.barrages.push(v),et(i,"barrage",n.i,{x:v.x,z:v.z})}if(s.call&&Ap(i,n),s.blizzard&&n.strike&&!Un(i,n)&&!i.storms.some(v=>Xe(v.i,n.i))&&(r.dead||r.shield?et(i,"message",n.i,{text:"Wait for enemy deployment shield to clear"}):(n.strike=!1,i.storms.push({i:n.i,x:r.x,z:r.z,y:ft(r.x,r.z,i.map),timer:3,pulses:0}),et(i,"storm",n.i))),s.skill&&Tp(i,n),n.climb){n.blend=0;continue}s.change&&(n.trap=(n.trap+1)%Js.length,et(i,"message",n.i,{text:Js[n.trap]+" \xB7 "+_p[n.trap]})),s.command&&vp(i,n),(s.frag||s.plastic)&&uu(i,n,s,lt,et),s.launch&&n.ride<0&&(n.launcher=!n.launcher,n.lock=0,n.cd=.25,n.reload=0),!n.air&&!n.tank&&(s.swap||s.select)&&(n.launcher=!1,n.lock=0,n.gun=s.select?qe(Math.round(s.select)-1,0,3):(n.gun+1)%4,n.cd=.22,n.reload=0);let o=$s(n),a=Fn[o];n.reload?(n.reload=Math.max(0,n.reload-e),n.reload||(n.clips[o]=a.cap)):(s.reload||!n.clips[o])&&n.clips[o]<a.cap&&(n.reload=a.load),n.aim=!!s.zoom&&!n.reload,n.prone=n.ride===-1&&!!s.prone,n.low=n.ride===-1&&!n.prone&&!!s.low;let c=s.m||0,l=s.s||0,u=Math.max(1,Math.hypot(l,c)),p=i.vehicles[n.ride];Mp(i,n)&&!c&&!l&&!n.shot&&!n.reload&&!n.scan&&!n.freeze&&i.time-n.last>1.6?(n.blend=Math.min(1,n.blend+e/1.25),n.blend===1&&(n.ping=null)):n.blend=0;let h=(s.bot?6.8:n.prone?1.65:n.low?3:n.aim?4:n.rush?18:s.run?12:8.8)*(n.freeze?0:n.slow?.23:1);if(p){n.freeze&&(c=l=p.speed=0);let v=c*(n.air?26:n.tank?13:32)*(n.slow?.28:1);p.speed+=(v-p.speed)*Math.min(1,e*(n.air?3.7:n.tank?2.4:4.6)),p.yaw+=Rn(n.yaw-p.yaw)*Math.min(1,e*(n.tank?2.7:6));let d=Math.sin(p.yaw)*p.speed+Math.cos(p.yaw)*l*(n.air?15:n.tank?4:6),f=-Math.cos(p.yaw)*p.speed+Math.sin(p.yaw)*l*(n.air?15:n.tank?4:6);n.air?(n.y=Math.min(30,n.y+e*12),n.y>26&&(n.x=qe(n.x+d*e,-84,84),n.z=qe(n.z+f*e,-196,196))):rc(i,n,d*e,f*e,n.tank?2.12:.95),Object.assign(p,{x:n.x,y:n.y,z:n.z})}else{let v=n.yaw,d=e*h/u;rc(i,n,(Math.sin(v)*c+Math.cos(v)*l)*d,(-Math.cos(v)*c+Math.sin(v)*l)*d,.45),n.walk+=e*Math.min(1,Math.hypot(c,l))*h*1.65;for(let f of i.med)!f.cool&&Math.abs(n.y-f.y)<2&&he(f,n)<2.05&&(n.hp<100||n.kit<4||n.frags<2||!n.charges&&!i.bombs.some(g=>g.i===n.i&&g.sticky))&&(n.hp=100,n.kit=4,n.frags=2,i.bombs.some(g=>g.i===n.i&&g.sticky)||(n.charges=1),f.cool=23,et(i,"message",n.i,{text:"Health and devices restored"}))}i.whistle.owner===-1&&he(n,i.whistle)<2.3&&Math.abs(n.y-i.whistle.y)<2.5&&n.ride<0&&(i.whistle.owner=n.i,et(i,"message",n.i,{text:"Secret whistle found \u2022 Call the Yeti"})),i.time-n.last>8&&(n.hp=Math.min(100,n.hp+e*6));let m=n.ride<0?qe(s.lean||0,-1,1):0,_=n.lean+(m-n.lean)*Math.min(1,e*15);if(Math.abs(_)<.005)n.lean=0;else{let v=Math.sign(_);n.lean=v*Ji(i,n.x,lt(n),n.z,v*Math.cos(n.yaw),0,v*Math.sin(n.yaw),Math.abs(_)*.5,.17)/.5}o===5?Cp(i,n,bn(i,n,!0,!0),s,e):(s.fire||s.seq>n.seq)&&!n.reload&&!n.cd&&n.clips[o]>0&&(n.seq=s.seq||0,Sp(i,n,s))}i.win>=0||(fu(i,e,{log:et,damage:fi,destroy:Hr}),!(i.win>=0)&&(Rp(i,e),Ep(i,e),i.traps=i.traps.filter(n=>{if(n.arm-=e,n.life-=e,n.life<=0)return!1;let s=bn(i,n);return n.type===4||n.type===3?!0:n.arm<=0&&!s.dead&&!s.air&&!s.shield&&he(n,s)<(n.type===1?9:3.6)&&Math.abs(n.y-s.y)<2&&Ct(i,n,s,n.y+.32,lt(s))?(n.type===1?(s.scan=9,s.blend=0):n.type===2?(s.freeze=3,s.camo=s.blend=0):(s.slow=3.2,fi(i,s.i,58,n.i,"Arc snare")),et(i,"pulse",n.i,{x:n.x,y:n.y,z:n.z,type:n.type}),!1):!0}),du(i,e,et),tu(i,e)))}}var Ks=[{name:"Relaxed",reaction:1.05,track:.35,error:.042,floor:.62,spread:.038,burst:.18,pause:2.42,range:74},{name:"Regular",reaction:.66,track:.22,error:.024,floor:.35,spread:.021,burst:.29,pause:2.14,range:104},{name:"Veteran",reaction:.34,track:.12,error:.014,floor:.19,spread:.012,burst:.41,pause:1.94,range:145}];function yu(i){let[e,t]=i.players,n=i.time,s=he(e,t),r=Ks[i.level]||Ks[0];if(t.dead||e.dead||n<0)return i.lock=null,{bot:!0,yaw:t.yaw};if(Un(i,t))return i.lock=i.sky=i.spotted=null,{bot:!0,yaw:t.yaw,pitch:t.pitch,m:1};let o=i.fires.find(h=>h.i!==t.i&&bs(h,t));if(o&&!Pn(i,t))return{bot:!0,yaw:t.z>o.z?Math.PI:0,m:1};let a=Ys(i,t);if(a&&a.shots[0].at-n<.6+(i.level||0)*.55&&!Pn(i,t))return i.lock=null,{bot:!0,yaw:he(t,a)<.1?t.yaw:kt(a,t),m:1};for(let[h,m]of i.doors.entries())!m.open&&he(m,t)<2.8&&Mu(i,h,t);let c=i.squad.find(h=>h.i===0&&h.hp&&!h.air&&he(h,t)<50&&Ct(i,t,h,lt(t),h.y+1.25));if(c&&(ws(t,e)||he(t,c)<s||!Ct(i,t,e,lt(t),lt(e)))){i.lock=null;let h=kt(t,c),m=t.yaw+qe(Rn(h-t.yaw),-.061,.061);return{bot:!0,launch:t.launcher,yaw:m,pitch:Math.atan2(c.y+1.21-lt(t),he(t,c)),fire:Math.abs(Rn(m-h))<.04&&n%1.42<.21,scatter:r.error}}let l=i.yeti;if(l?.owner===0&&l.hp&&he(t,l)<34&&Ct(i,t,l,lt(t),l.y+1.6)){i.lock=null,i.spotted??(i.spotted=n);let h=t.yaw+qe(Rn(kt(t,l)-t.yaw),-.064,.064);return{bot:!0,launch:t.launcher,yaw:h,pitch:Math.atan2(l.y+1.6-lt(t),he(t,l)),fire:n>i.spotted+r.reaction&&Math.abs(Rn(h-kt(t,l)))<.12&&(n-i.spotted)%1.3<.31,scatter:r.error*1.6}}if(i.spotted=null,e.air&&s<r.range+26&&Ct(i,t,e,lt(t),lt(e))){i.lock=null,i.sky??(i.sky=n);let h=t.yaw+qe(Rn(kt(t,e)-t.yaw),-.045,.045);return{bot:!0,launch:!t.launcher,yaw:h,pitch:Math.atan2(lt(e)-lt(t),s),fire:n-i.sky>r.reaction*3+.8}}if(i.sky=null,t.launcher)return{bot:!0,launch:!0,yaw:t.yaw};if(s<r.range&&!ws(t,e)&&Ct(i,t,e,lt(t),lt(e))){i.lock||(i.lock={fireAt:n+r.reaction+Math.random()*.28,sampleAt:n});let h=i.lock;if(n>=h.sampleAt){let v=r.error+r.floor/Math.max(2,s);h.yaw=kt(t,e)+(Math.random()*2-1)*v,h.pitch=Math.atan2(lt(e)-lt(t)-(e.prone?.12:e.low?.23:.43),s)+(Math.random()*2-1)*v*.55,h.sampleAt=n+r.track,i.target={x:e.x,z:e.z},i.expire=n+15}let m=t.yaw+qe(Rn(h.yaw-t.yaw),-.061,.061),_=n>=h.fireAt&&(n-h.fireAt)%r.pause<r.burst&&Math.abs(Rn(m-h.yaw))<.04&&!e.shield;return{bot:!0,yaw:m,pitch:h.pitch,m:s>25?1:s<7?-.5:0,s:Math.cos(n*1.8)*.6,fire:_,scatter:r.spread+.28/Math.max(2,s)}}if(i.lock=null,i.hold)return he(t,In)<8?{bot:!0,yaw:kt(t,e)}:(n>=(i.think??-4)&&(i.dir=Ki(i,t,In),i.think=n+.16),{bot:!0,yaw:i.dir,m:1});e.ping&&n-e.ping.at<1.5&&(i.target=e.ping,i.expire=n+40);let p=i.traps.find(h=>h.i===0&&h.type===3&&h.arm<0&&he(h,t)<90);if(p&&he(p,t)>3?(i.target=p,i.expire=n+5):p&&(p.life=0),!i.target||he(t,i.target)<2||n>i.expire){let h=[[0,0],[0,186],[-27,43],[-27,172],[45,135],[48,39],[0,186]],[m,_]=h[i.index||0];i.index=((i.index||0)+1)%h.length,i.target={x:m,z:_},i.expire=n+39}return n>=(i.think??-4)&&(i.dir=Ki(i,t,i.target),i.think=n+.16),{bot:!0,yaw:i.dir,m:1}}var qo=["Rush","Rappel","Camo","Armour"],vu=["Sprint at high speed for 7s","Rappel up walls. Hold still in snow for 1.25s to blend in.","Blend into snow for 10s","Absorb 50% damage for 8s"];function Yo(i,e){if(e.climb)return{label:e.climb.rope?"Rappelling":"Climbing"};if(e.ride>=0)return{label:e.air?"Land":"Exit"};if(e.roof>=0)return{label:"Descend ladder",roof:e.roof};let t=i.doors.findIndex(r=>he(r,e)<3.3);if(t>=0)return{door:t,label:i.doors[t].open?"Close door":"Open door"};let n=i.roofs.findIndex(r=>r.tower?Math.hypot(Math.abs(e.x-r.x)-8.2,e.z-r.z)<2.45:Math.hypot(e.x-r.lx,e.z-r.lz)<2.45&&r.j*(e.x-r.x)<-7);if(n>=0)return{roof:n,label:i.roofs[n].tower?"Climb sniper tower":"Climb ladder"};let s=i.vehicles[Wo(i,e)];return s?{label:Zi[s.type]}:{}}function Mu(i,e,t){let n=i.doors[e];if(n.open&&[...i.players,...i.vehicles,i.yeti].some(s=>s&&!s.dead&&!s.respawn&&s.y<3&&Math.abs(n.x-s.x)<n.w+.6&&Math.abs(n.z-s.z)<n.d+.6)){et(i,"message",t.i,{text:"Doorway occupied"});return}if(n.open=!n.open,et(i,"door",t.i,{x:n.x,z:n.z}),!!n.open)for(let s of i.traps)s.door===e&&s.arm<=0&&!Xe(s.i,t.i)&&(fi(i,t.i,70,s.i,"Door charge"),t.slow=2.4,s.life=0,et(i,"pulse",s.i,{x:s.x,y:s.y,z:s.z,type:s.type}))}function Ho(i,e,t,n=!1){let s=i.roofs[t],r=e.roof>=0;if(!s)return!1;let o=s.lx,a=s.lz,c=s.x-5.65*s.j,l=s.z;if(s.tower&&s.j*(e.x-s.x)>0&&(o=s.rx,c=s.x+5.65*s.j),n){let u=e.x-s.x,p=e.z-s.z;Math.abs(u)-7>Math.abs(p)-5?(o=s.x+Math.sign(u)*8.25,c=s.x+Math.sign(u)*5.95,a=l=s.z+qe(p,-3.8,3.8)):(a=s.z+Math.sign(p)*6.25,l=s.z+Math.sign(p)*3.65,o=c=s.x+qe(u,-5.8,5.8))}return Qt(i,o,a,.5)||!r&&(!s.tower&&Math.abs(e.x-s.x)<7&&Math.abs(e.z-s.z)<5.3||!Ct(i,e,{x:o,z:a},1,1,.1))?!1:(e.climb={n:t,rope:n,down:r,x:o,z:a,tx:c,tz:l,elapsed:0,duration:n?.92:s.tower?3.3:1.7,ox:e.x,oz:e.z},e.low=e.prone=!1,e.lean=0,e.aim=!1,e.shield=0,!0)}function bu(i,e,t){let n=e.climb;n.elapsed+=t;let s=Math.min(1,n.elapsed/n.duration),r=n.down?1-s:s,o=i.roofs[n.n],a=(c,l,u)=>c+(l-c)*qe(u,0,1);e.x=a(a(n.down?n.x:n.ox,n.x,r*6),n.down?n.ox:n.tx,(r-.79)*5),e.z=a(a(n.down?n.z:n.oz,n.z,r*6),n.down?n.oz:n.tz,(r-.79)*5),e.y=o.h*qe((r-.16)/.63,0,1),s>=1&&(e.roof=n.down?-1:n.n,e.climb=null)}function Tp(i,e){let t=n=>et(i,"message",e.i,{text:n});if(e.ride>=0)return t("Exit vehicle to use your skill");if(e.cool)return t("Skill ready in "+Math.ceil(e.cool)+"s");if(e.gun===1){let n=e.roof>=0?e.roof:i.roofs.map((s,r)=>({n:r,d:Math.hypot(Math.max(0,Math.abs(s.x-e.x)-7),Math.max(0,Math.abs(s.z-e.z)-5))})).filter(s=>s.d<8).sort((s,r)=>s.d-r.d)[0]?.n;if(!Ho(i,e,n,!0))return t("Move outside, within 8 m of a bunker or tower");e.cool=4}else e.gun===0&&(e.rush=7),e.gun===2&&(e.camo=10),e.gun===3&&(e.armour=8),e.cool=23,t(qo[e.gun]+" active")}function Su(i){let e=[[18,133],[-48,94],[-29,66],[3,77],[54,119],[11,151],[39,81],[-11,108]].filter(([r,o])=>!Qt(i,r,o,1.2)),[t,n]=e[Math.floor(Math.random()*e.length)],s=Math.random()<.5?-1:1;return t*=s,n*=s,{x:t,z:n,y:ft(t,n,i.map),owner:-1,next:0}}function Ap(i,e){if(i.whistle.owner!==e.i)return;let t=bn(i,e);if(t.dead)return;let{x:n,z:s}=i.caves[1];i.yeti={x:n,z:s,y:ft(n,s,i.map),yaw:kt({x:n,z:s},t),owner:e.i,target:t.i,roof:-1,walk:0,life:52,hp:120,cd:0,wake:1.6,hit:0,swing:0},i.whistle={owner:-2,next:i.time+62},i.track=0,et(i,"whistle",e.i)}function Ep(i,e){i.whistle.owner===-2&&i.time>=i.whistle.next&&(i.whistle=Su(i));let t=i.yeti;if(!t)return;let n=i.players[t.target]||bn(i,{...t,i:t.owner});if(t.fall){(t.fall-=e)<=0&&(i.yeti=null);return}if(n.dead||(t.life-=e)<=0){et(i,"message",n.i,{text:"Hunt over"}),i.yeti=null;return}if(t.hit=Math.max(0,t.hit-e),t.wake=Math.max(0,t.wake-e))return;if(t.climb){bu(i,t,e);return}t.cd=Math.max(0,t.cd-e);let s=n;if(t.roof!==n.roof){if(t.roof>=0){Ho(i,t,t.roof);return}let o=i.roofs[n.roof];if(s={x:o.lx,z:o.lz},he(t,s)<1.8&&Ho(i,t,n.roof))return}if(i.time>=i.track){i.track=i.time+.13;for(let o of i.doors)!o.open&&he(t,o)<3&&(o.open=!0);t.yaw=t.roof>=0?kt(t,s):Ki(i,t,s)}let r=()=>he(t,n)<3.35&&Math.abs(t.y-n.y)<2.6&&Ct(i,t,n,t.y+1.42,lt(n))&&!n.air;if(t.swing)t.swing=Math.max(0,t.swing-e),t.swing||(r()&&fi(i,n.i,33,t.owner,"Yeti"),t.cd=1.25);else if(r())t.cd||(t.swing=.67);else{let o=e*11.5;rc(i,t,o*Math.sin(t.yaw),-o*Math.cos(t.yaw),.45),t.walk+=e*11}}var On=16;function Pn(i,e){return i.ceilings.some(t=>(t.k==="roof"||t.k==="vault")&&lt(e)<t.base&&Math.abs(e.x-t.x)<=t.w&&Math.abs(e.z-t.z)<=t.d)}function Cp(i,e,t,n,s){let r=Zs(e),o=he(r,t),a=Math.atan2(lt(t)-lt(e),o),c=!Un(i,e)&&t.air&&o<195&&Math.abs(Rn(e.yaw-kt(r,t)))<.18&&Math.abs(e.pitch-a)<.18&&Ct(i,r,t,lt(e),lt(t));e.lock=c&&!e.reload&&!e.cd?Math.min(1,e.lock+s/(n.bot?2.3:.82)):0,e.lock===1&&n.fire&&(e.seq=n.seq||0,e.camo=e.shield=e.clips[5]=e.lock=0,e.cd=.6,e.shot=.125,i.rockets.push({i:e.i,x:r.x,z:r.z,y:lt(e),life:5,target:t.i,ride:t.ride,flight:t.flight}),et(i,"launch",e.i))}function Rp(i,e){au(i,e,{log:et,damage:fi,eye:lt,concealed:ws,whiteout:Un,sheltered:Pn,destroy:Hr}),i.barrages=i.barrages.filter(t=>{for(;t.shots[t.landed]?.at<=i.time;){let n=t.shots[t.landed++];et(i,"blast",t.i,{x:n.x,y:n.y,z:n.z,round:t.landed});let s=r=>Math.max(0,Math.round(114-13*Math.hypot(he(r,n),r.y-n.y)));for(let r of i.players)!Xe(t.i,r.i)&&s(r)&&!Pn(i,r)&&Ct(i,n,r,n.y+.72,lt(r))&&fi(i,r.i,s(r),t.i,"Artillery");for(let r of i.squad)!Xe(r.i,t.i)&&s(r)&&!Pn(i,r)&&Ct(i,n,r,n.y+.72,r.y+1)&&$i(i,r,s(r),et);for(let r of i.vehicles)r.driver<0&&!r.respawn&&s(r)&&Ct(i,n,r,n.y+.72,r.y+.8)&&(r.hp=Math.max(0,r.hp-s(r)),r.hp||Hr(i,r,t.i));for(let r of i.traps)he(r,n)<5&&Math.abs(r.y-n.y)<3&&(r.life=0)}return t.landed<t.shots.length}),i.rockets=i.rockets.filter(t=>{let n=i.players[t.target??1-t.i],s=Math.hypot(he(t,n),lt(n)-t.y),r=Math.min(1,e*61/Math.max(s,.01)),o={x:t.x+(n.x-t.x)*r,y:t.y+(lt(n)-t.y)*r,z:t.z+(n.z-t.z)*r};return!n.air||t.ride!==n.ride||t.flight!==n.flight||(t.life-=e)<=0||!Ct(i,t,o,t.y,o.y)?(et(i,"burst",t.i,{x:t.x,y:t.y,z:t.z}),!1):(Object.assign(t,o),s<=2?(fi(i,n.i,Fn[5].power,t.i,Fn[5].name),!1):!0)}),i.storms=i.storms.filter(t=>{if(t.timer-=e,t.pulses<4&&t.timer<=-1.15*t.pulses){t.pulses++;for(let n of i.players)!Xe(n.i,t.i)&&!n.dead&&!n.shield&&he(t,n)<On&&!Pn(i,n)&&(n.slow=.32,n.lock=0,fi(i,n.i,30,t.i,"Blizzard strike"))}return t.timer>-4})}function wu(){let i,e,t,n=0,s=new Uint8Array(512);return(r,o)=>{if(e!==o&&(i?.disconnect(),t?.disconnect(),t=i=null,e=o,n=0,r&&o))try{i=r.createMediaStreamSource(o),t=r.createAnalyser(),t.fftSize=s.length,i.connect(t)}catch{t=null}if(!t)return 0;t.getByteTimeDomainData(s);let a=0;for(let c of s)a+=(c-128)**2;return n=Math.min(1,Math.max(n*.82,(Math.sqrt(a/s.length)-.55)/10)),n}}function Tu(){let i=[wu(),wu()],e=0;return(t,n,s)=>{if(n&&s<e)return;e=s+64;let r=n?.voice,o=document.getElementById("mic"),a=document.getElementById("levels"),c=r?.state||"Mic off";o.textContent!==c&&(o.textContent=c),o.classList.toggle("talking",c==="Voice live"),o.classList.toggle("blocked",c==="Enable audio"||c==="Join voice"),a.hidden=!r?.local;for(let l=0;l<2;l++){let u=i[l](t,l?r?.other:r?.local);a.children[l].style.setProperty("--signal",Math.round(100*u)+"%")}}}function Au(){let i=null,e=1,t=[];return(n,s,r)=>{for(;t.length&&n-t[0].at>=10;)t.shift();if(r.dead||r.ride>=0||r.climb)i=null;else if(!i||r.life!==i.life||he(r,i)>4||Math.abs(r.y-i.y)>1.35)i={x:r.x,y:r.y,z:r.z,life:r.life};else{let o=he(i,r);for(;o>=.85;){let a=(r.x-i.x)/o,c=(r.z-i.z)/o;i.x+=a*.85,i.z+=c*.85,i.y+=(r.y-i.y)*.85/o,t.push({x:i.x-c*.14*e,z:i.z+a*.14*e,y:i.y,yaw:Math.atan2(a,-c),at:n,roof:r.roof>=0}),e=-e,o-=.85,t.length>128&&t.shift()}}return s.ir&&!s.dead?t.filter(o=>Math.hypot(o.y-s.y,he(s,o))<36):[]}}function Eu(i,e){return i.i%2!==e%2&&i.type===3&&i.arm<=0&&-i.arm%3<1.6}var Cu=()=>Array.from(crypto.getRandomValues(new Uint8Array(16)),i=>i.toString(16).padStart(2,"0")).join("");function oc(i,e,t,n,s,r=()=>{}){let o=i||Cu(),a="whiteout-v6-"+o.slice(0,20),c=o.slice(20),l=location.href.split(/[?#]/)[0]+"?view14#join="+o,u={secure:!0,config:{iceServers:[{urls:"stun:stun.l.google.com:19302"},{urls:"stun:stun.cloudflare.com:3478"}],sdpSemantics:"unified-plan"}},p=()=>performance.now(),h=new Map,m=new Map,_=new Map,v,d=!1,f=!1,g=!1,M,y,b,w=0,x,S=Cu(),R=i?-1:0,I,N=!1,L=0,D=[],P=new Set;if(i)try{S=sessionStorage.getItem(a)||S,sessionStorage.setItem(a,S)}catch{}function B(X){let K=_.get(X);K&&(_.delete(X),K.el.srcObject=null,K.call.close())}function V(){L++,N=!1,I?.getTracks().forEach(X=>X.stop()),I=null;for(let X of[..._.keys()])B(X)}function C(X,K){if(!X?.c.open||d||K.type==="state"&&X.c.dataChannel?.bufferedAmount>36e3)return!1;try{return X.c.send(K),!0}catch{return Dt(X),!1}}function J(X,K){if(i||K!==void 0)return C(h.get(i?0:K),X);let ge=!1;for(let le of h.values())C(le,X)&&(ge=!0);return ge}async function F(X){try{await X.el.play(),X.blocked=!1}catch{X.blocked=!0,s("Tap Enable audio to hear voice chat")}}function j(X,K){if(!K)return;let ge=document.createElement?.("audio")||document.getElementById("voice");ge.playsInline=!0,ge.autoplay=!0;let le={call:K,el:ge};_.set(X,le),K.on("stream",bt=>{I&&_.get(X)===le&&(ge.srcObject=bt,F(le))});for(let bt of["error","close"])K.on(bt,()=>{_.get(X)===le&&B(X)})}function oe(X){D=X.filter(K=>K.i!==R);for(let[K,ge]of _)(!D.some(le=>le.i===K&&le.peer===ge.call.peer)||!I)&&B(K);if(I){for(let K of D)if(R<K.i&&!_.has(K.i))try{j(K.i,v.call(K.peer,I,{metadata:{proof:c}}))}catch{s("Voice interrupted \xB7 Toggle the mic to retry")}}}function fe(){if(i||d)return;let X=I?[{i:0,peer:a}]:[];for(let[ge,le]of h)le.voice&&X.push({i:ge,peer:le.c.peer});let K=ge=>X.filter(le=>m.size<=1||ge%2===le.i%2);for(let[ge,le]of h)C(le,{type:"voices",list:K(ge)});oe(K(0))}function De(){i?J({type:"voice",on:!!I}):fe()}async function ne(){if(!h.size)return;if(I||N){V(),De(),s("Voice off");return}let X=++L;N=!0;try{let K=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!0,noiseSuppression:!0},video:!1});if(X!==L||d||!h.size){K.getTracks().forEach(ge=>ge.stop());return}N=!1,I=K,K.getAudioTracks?.()[0]?.addEventListener?.("ended",()=>{I===K&&(V(),De(),s("Mic interrupted"))}),De()}catch{X===L&&(N=!1,s("Allow microphone access and retry"))}}function ve(){clearTimeout(y),clearTimeout(b);let X=v;v=null;let K=[...h.values()].map(ge=>ge.c).concat([...P]);h.clear(),P.clear(),V(),D=[];for(let ge of K)ge.close();X?.destroy()}function Re(){d||(d=!0,clearTimeout(M),clearInterval(x),ve(),globalThis.removeEventListener?.("online",Ye))}function Fe(X){d||(Re(),n(X))}function pe(){if(!(d||M)){if(!i&&h.size){for(let X of h.keys())t({type:"left"},X);f||m.clear()}if(ve(),++w>12&&(i||!g))return Fe("Room unavailable. Keep the host tab open and retry your invite.");r(i?"Reconnecting to host\u2026":"Restoring the room\u2026"),M=setTimeout(ee,Math.min(6e3,1250*w))}}function Ye(){!d&&M&&(clearTimeout(M),ee())}function Dt(X){if(h.get(X.i)===X&&(h.delete(X.i),X.c.close(),B(X.i),!d)){if(i)return pe();f||m.delete(X.ticket),t({type:"left"},X.i),h.size||(V(),f&&r("Waiting for players to rejoin\u2026")),fe()}}function He(X){if(!X)return pe();P.add(X);let K=setTimeout(()=>{P.delete(X)&&(X.close(),i&&pe())},18e3),ge;function le(){clearTimeout(K),P.delete(X)&&i&&pe(),ge&&Dt(ge)}function bt(Oe){P.delete(X),clearTimeout(K),ge={c:X,i:Oe,ticket:X.metadata?.ticket,at:p(),ack:p(),ping:p(),voice:!1},h.set(Oe,ge),w=0,clearTimeout(y),(i||h.size===1)&&r("")}for(let Oe of["close","error"])X.on(Oe,le);X.on("open",()=>{P.has(X)&&!i&&X.send({type:"challenge"})});function vt(){let Oe=X.metadata?.ticket;if(X.metadata?.proof!==c||typeof Oe!="string"||!/^([a-f0-9]{32})$/.test(Oe)){X.close();return}let St=m.get(Oe),Gt=St||[1,2,3,4,5].find(yn=>!h.has(yn));if(!Gt||!St&&f||h.has(Gt)){X.send({type:"busy",reason:St?"retry":f?"started":"full"}),setTimeout(()=>X.close(),300);return}m.set(Oe,Gt),bt(Gt),C(ge,{type:"hello",i:Gt}),t({type:"joined",resumed:!!St},Gt),fe()}X.on("data",Oe=>{if(!(d||!Oe)){if(!ge){if(!P.has(X))return;if(!i){Oe.type==="accept"&&vt();return}if(Oe.type==="challenge"){X.send({type:"accept"});return}if(Oe.type==="busy")return Oe.reason==="retry"?pe():Fe(Oe.reason==="full"?"All six places are taken.":"Match in progress. Ask the host for the next lobby.");Oe.type==="hello"&&Number.isInteger(Oe.i)&&Oe.i>=1&&Oe.i<=5&&(R=Oe.i,bt(0));return}if(h.get(ge.i)===ge){if(ge.at=p(),Oe.type==="ping")return void C(ge,{type:"pong"});if(Oe.type==="pong"){ge.ack=ge.at;return}if(i&&Oe.type==="seat"){R=Oe.i;return}if(i&&Oe.type==="voices"){oe(Oe.list);return}if(!i&&Oe.type==="voice"){ge.voice=!!Oe.on,fe();return}(i?["offer","deploy","state","waiting"].includes(Oe.type):["ready","input"].includes(Oe.type))&&t(Oe,ge.i)}}})}function ee(){if(M=null,d)return;let X;try{X=v=new Peer(i?void 0:a,u)}catch{return Fe("WebRTC is unavailable. Try a current browser.")}y=setTimeout(pe,18e3),X.on("open",()=>{if(!(v!==X||d))if(clearTimeout(b),i){if(!h.size&&!P.size)try{He(X.connect(a,{reliable:!0,serialization:"json",metadata:{proof:c,ticket:S}}))}catch{pe()}}else clearTimeout(y),w=0,g||(g=!0,e(l),r(""))}),X.on("connection",K=>{v===X&&!i&&P.size<10?He(K):K.close()}),X.on("call",K=>{let ge=D.find(le=>le.peer===K.peer&&le.i<R);if(v!==X||!ge||!I||_.has(ge.i)||K.metadata?.proof!==c)return K.close();j(ge.i,K),K.answer(I)}),X.on("error",()=>{v===X&&!h.size&&(i||!g||!X.open)&&pe()}),X.on("close",()=>{v===X&&pe()}),X.on("disconnected",()=>{if(v===X){if(!h.size)return pe();clearTimeout(b),b=setTimeout(()=>{if(v===X&&X.disconnected)try{X.reconnect()}catch{}},2100)}})}return x=setInterval(()=>{if(!i){for(let X of P)if(X.open)try{X.send({type:"challenge"})}catch{}}for(let X of h.values()){let K=p();K-X.at>18e3||K-X.ack>22e3?Dt(X):K-X.ping>=2e3&&(X.ping=K,C(X,{type:"ping"}))}},1e3),globalThis.addEventListener?.("online",Ye),ee(),{send:J,url:l,close:Re,toggle:ne,listen:()=>Promise.all([..._.values()].map(F)),online:X=>h.has(X),lock(){f=!0;let X=[...h.values()].sort((K,ge)=>K.i-ge.i);h.clear(),m.clear(),X.forEach((K,ge)=>{K.i=ge+1,h.set(K.i,K),m.set(K.ticket,K.i),C(K,{type:"seat",i:K.i})}),fe()},get voice(){let X=[..._.values()],K=X.find(le=>le.el.srcObject)?.el.srcObject;return{state:N?"Cancel mic":I?D.length?X.some(le=>le.blocked)?"Enable audio":K?"Voice live":"Connecting":"Waiting for friend":D.length?"Join voice":"Mic off",local:I,other:K}},reset:pe,get muted(){return!I},get connected(){return!!h.size},get modern(){return!0},get busy(){return!h.size||[...h.values()].every(X=>X.c.dataChannel?.bufferedAmount>16e3)}}}var ac=[],Ip=[["#133148","#345971","#6089a3","#abd7e6"],["#172240","#334073","#736b9c","#cfcdf4"],["#162e31","#325356","#60847a","#c1ded3"]],Yn=i=>document.getElementById(i);function Ru(i){if(ac[i])return ac[i];let e=Go(i),t=document.createElement("canvas");t.width=704,t.height=1600;let n=t.getContext("2d"),s=Ip[i];n.setTransform(4,0,0,4,352,800),n.fillStyle=s[0],n.fillRect(-88,-200,176,400);for(let r=-88;r<88;r++)for(let o=-160;o<160;o++){if(Math.abs(o)<96)continue;let a=Nn(r,o,i);a<.2&&a>-.7||(n.fillStyle=a<0?"#0c2235":s[a>12?2:1],n.globalAlpha=a<0?.8:Math.min(1,.28+a/25+(a%3<.55?.26:0)),n.fillRect(r,o,1,1))}n.globalAlpha=1;for(let r of[...e.walls,...e.ceilings])r.k!=="vault"&&(n.fillStyle=r.k==="pine"?"#59a193":r.k==="freight"?"#cd875b":r.k==="cliff"?s[1]:r.k==="rock"?s[2]:s[3],r.k==="pine"?(n.beginPath(),n.arc(r.x,r.z,1.6,0,Math.PI*2),n.fill()):n.fillRect(r.x-r.w,r.z-r.d,r.w*2,r.d*2));n.strokeStyle="#e4f5ff36",n.lineWidth=.36;for(let r=-88;r<88;r+=22)n.strokeRect(r,-200,.02,400);for(let r=-200;r<200;r+=25)n.strokeRect(-88,r,176,.02);for(let r of e.caves)n.fillStyle="#07121ccc",n.fillRect(r.x-r.w,r.z-r.d,r.w*2,r.d*2),n.fillStyle="#9be4f5",n.font="bold 7px Arial",n.textAlign="center",n.fillText("CAVE",r.x,r.z+2);for(let r of e.roofs)r.tower&&(n.fillStyle="#112b3a",n.font="bold 8px Arial",n.textAlign="center",n.fillText("\u271B",r.x,r.z+2.7));return ac[i]=t,t}function Iu(){for(let i=0;i<3;i++){let e=Yn("sector"+i),t=e.getContext("2d");t.setTransform(0,1,-1,0,400,0),t.drawImage(Ru(i),0,0,176,400)}}function Pu(){let i,e,t=0,n,s,r,o=Yn("targetMap"),a=o.getContext("2d");function c(){r==="burn"&&(e.x=qe(e.x,-71,71),e.z=qe(e.z,-195,195)),a.setTransform(1,0,0,1,0,0),a.drawImage(Ru(n.map),0,0),a.setTransform(4,0,0,4,352,800);function u(h,m,_,v,d=1.2){a.beginPath(),a.arc(h.x,h.z,m,0,Math.PI*2),a.fillStyle=_,a.fill(),a.strokeStyle=v,a.lineWidth=d,a.stroke()}if(r==="burn")a.fillStyle="#fd6b27a6",a.strokeStyle="#ffb958",a.lineWidth=1.1,a.fillRect(e.x-17,e.z-5,34,10),a.strokeRect(e.x-17,e.z-5,34,10);else if(r==="drop"){u(e,11,"#00fdeb48","#78fff4",1.1);for(let[h,m]of[[0,-5],[5,4],[-5,4]])u({x:e.x+h,z:e.z+m},1.4,"#afffff","#123337",.4)}else{u(e,qs,"#ff9d262e","#ffb958",1);for(let[h,m]of sc)u({x:e.x+h,z:e.z+m},.95,"#ffb243","#ffd698",.3)}let p=n.players[s];u(p,4,"#45f5fe","#052c37"),u(i,5,"#ff4439","#fff"),u(i,8,"transparent","#ff4938",1.2),a.strokeStyle="#ffbc55",a.lineWidth=1.55;for(let h=0;h<4;h++)a.save(),a.translate(e.x,e.z),a.rotate(h*Math.PI/2),a.beginPath(),a.moveTo(0,10),a.lineTo(0,21),a.stroke(),a.restore();Yn("targetReadout").textContent=he(e,i)<1?"On enemy marker":Math.round(he(e,i))+" m from marker"}function l(u){let p=o.getBoundingClientRect();e=iu((u.clientX-p.left)/p.width,(u.clientY-p.top)/p.height),c()}return o.onpointerdown=u=>{o.setPointerCapture?.(u.pointerId),l(u)},o.onpointermove=u=>{o.hasPointerCapture?.(u.pointerId)&&l(u)},o.onclick=l,Yn("recenter").onclick=()=>{e={...i},c()},{get point(){return{x:e.x,z:e.z}},open(u,p,h){r=h;let m=r==="drop",_=r==="burn",v=m?"Squad drop":_?"Napalm":"Artillery";Yn("mission").textContent=v,Yn("targeting").setAttribute("aria-label",v+" targeting"),o.setAttribute("aria-label","Select "+v.toLowerCase()+" location"),Yn("launchData").textContent=m?"3 paratroopers \xB7 65s deployment":_?"34 m fire line \xB7 Burns for 9s":"6 missiles / 3.2 s to impact",Yn("targetHelp").textContent=m?"Tap a drop zone. Your squad lands on clear ground nearby and engages the enemy. You\u2019re in blue.":_?"Tap to place the fire line. It ignites in 2.4 seconds. Bunkers and caves provide cover.":"Tap the map to aim. The red marker shows your last enemy sighting. You\u2019re in blue.",Yn("sendStrike").textContent=m?"Deploy squad":_?"Call napalm":"Fire 6 missiles";let d=bn(u,u.players[p]);if((n!==u||u.time-i.at>=15||i.i!==d.i||i.life!==d.life)&&(i={i:d.i,x:d.x,z:d.z,at:u.time,life:d.life}),n=u,s=p,e={...i},t=-1,m){let f=u.players[p];e={x:qe(f.x+Math.sin(f.yaw)*13,-83,83),z:qe(f.z-Math.cos(f.yaw)*13,-195,195)}}Yn("targetName").textContent=qn[u.map],Yn("targeting").hidden=!1,c()},nudge(u,p){e={x:qe(e.x+u,-88,88),z:qe(e.z+p,-200,200)},c()},tick(u){u-t<.2||(t=u,Yn("fixAge").textContent="Enemy position \xB7 "+Math.floor(u-i.at)+"s ago",c())}}}function Lu(i,e,t,n){let s=new Set,r=null,o=new Set,a=new Map,c=0,l=0,u=0,p=0,h={touch:navigator.maxTouchPoints>0,yaw:0,pitch:0,s:0,m:0,low:!1,zoom:!1,fire:!1,seq:0},m=x=>document.getElementById(x);function _(){v(),s.clear(),r=null,o.clear(),a.clear(),u=p=0,m("pad").firstElementChild.style.transform="",Object.assign(h,{s:0,m:0,prone:!1,lean:0,tilt:0,zoom:!1,fire:!1,dash:!1,command:!1,swap:!1})}function v(){h.frag=h.plastic=!1,h.drop=h.burn=h.salvo=null,h.blink=!1,h.blizzard=h.launch=h.skill=h.infra=h.call=h.use=h.change=h.select=h.reload=h.command=h.swap=!1}function d(){return h.lean=s.has("Comma")?-1:s.has("Period")?1:h.tilt||0,h.run=h.dash||s.has("ShiftLeft")||s.has("Space"),h.s=qe(u+Number(s.has("KeyD")||s.has("ArrowRight"))-Number(s.has("KeyA")||s.has("ArrowLeft")),-1,1),h.m=qe(p+Number(s.has("KeyW")||s.has("ArrowUp"))-Number(s.has("KeyS")||s.has("ArrowDown")),-1,1),h}function f(x,S){let R=(h.zoom?h.precise?.16:.48:1)*(h.touch?4.3/Math.max(innerWidth,640):.0037);h.yaw+=x*R,h.pitch=qe(h.pitch-S*R*.62,-1.28,1.28)}function g(){h.fire=!0,h.seq++}addEventListener("keydown",x=>{if(!(!i()||x.repeat))switch(s.add(x.code),x.code){case"Escape":case"KeyP":e();break;case"Digit1":case"Digit2":case"Digit3":case"Digit4":h.select=+x.code[5];break;case"KeyC":b();break;case"KeyL":w();break;case"KeyT":t();break;case"KeyQ":h.command=!0;break;case"KeyB":h.skill=!0;break;case"KeyI":h.infra=!0;break;case"KeyJ":h.blink=!0;break;case"KeyV":h.blizzard=!0;break;case"Digit6":h.frag=!0;break;case"Digit7":h.plastic=!0;break;case"Digit5":h.launch=!0;break;case"KeyH":h.call=!0;break;case"KeyE":h.use=!0;break;case"KeyG":h.change=!0;break;case"KeyR":h.reload=!0;break;case"KeyM":n();break;case"KeyF":g();break;case"KeyZ":h.zoom=!h.zoom;break}}),addEventListener("keyup",x=>{s.delete(x.code),x.code==="KeyF"&&(h.fire=o.size>0)}),addEventListener("contextmenu",x=>{i()&&x.preventDefault()}),addEventListener("pointerdown",x=>{if(!i())return;let S=x.target.closest("button")?.id,R=S==="blast"||S==="blastLeft";if(S&&!R)return;if(x.pointerType==="mouse"){if(x.button===2){h.zoom=!0;return}!R&&!document.pointerLockElement&&m("world").requestPointerLock?.()?.catch?.(()=>{})}let I=h.rightStick?x.clientX>innerWidth*.6:x.clientX<innerWidth*.4;if(x.pointerType!=="mouse"&&!S&&I&&r===null){r=x.pointerId;let N=m("pad").getBoundingClientRect();c=x.clientX,l=x.clientY,x.target.closest("#pad")&&(c=N.left+N.width/2,l=N.top+N.height/2,M(x));return}(R||x.pointerType==="mouse")&&(o.add(x.pointerId),g()),a.set(x.pointerId,{x:x.clientX,y:x.clientY,threshold:R?5:0})});function M(x){let S=x.clientX-c,R=x.clientY-l,I=Math.max(m("pad").clientWidth*.32,Math.hypot(S,R),1);u=S/I,p=-R/I,m("pad").firstElementChild.style.transform="translate("+u*72+"%,"+-p*72+"%)"}addEventListener("pointermove",x=>{if(i())if(x.pointerId===r)M(x);else if(document.pointerLockElement)f(x.movementX,x.movementY);else{let S=a.get(x.pointerId);if(!S||Math.hypot(x.clientX-S.x,x.clientY-S.y)<S.threshold)return;f(x.clientX-S.x,x.clientY-S.y),S.x=x.clientX,S.y=x.clientY,S.threshold=0}});function y(x){x.pointerId===r&&(r=null,u=p=0,m("pad").firstElementChild.style.transform=""),a.delete(x.pointerId),o.delete(x.pointerId)&&(h.fire=o.size>0||s.has("KeyF")),x.button===2&&(h.zoom=!1)}addEventListener("pointerup",y),addEventListener("pointercancel",y),addEventListener("blur",_),document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&i()&&e()});function b(){h.low=!h.low,h.prone=!1}function w(){h.prone=!h.prone,h.low=!1}m("prone").onpointerdown=w;for(let[x,S]of[["leftPeek",-1],["rightPeek",1]])m(x).onpointerdown=()=>h.tilt=h.tilt===S?0:S;m("duck").onpointerdown=b,m("dash").onpointerdown=()=>h.dash=!h.dash,m("scope").onpointerdown=()=>h.zoom=!h.zoom;for(let x of["frag","plastic"])m(x).onclick=()=>{i()&&(h[x]=!0)};return m("order").onclick=()=>h.command=!0,m("ammo").onclick=()=>h.swap=!0,{state:h,clear:_,spend:v,read:d}}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var lf=0,Bc=1,cf=2;var Ns=1,hf=2,Lr=3,hs=0,xn=1,_n=2,Us=0,Dr=1,_o=2,kc=3,Gc=4,uf=5;var Fs=100,ff=101,df=102,pf=103,mf=104,gf=200,xf=201,_f=202,yf=203,Vc=204,Hc=205,vf=206,Mf=207,bf=208,Sf=209,wf=210,Tf=211,Af=212,Ef=213,Cf=214,va=0,Ma=1,ba=2,pr=3,Sa=4,wa=5,Ta=6,Aa=7,Ja=0,Rf=1,If=2,yi=0,Wc=1,Xc=2,qc=3,Yc=4,Zc=5,Jc=6,Kc=7;var $c=300,Os=301,Nr=302,Ka=303,$a=304,ss=1e3,pi=1001,mr=1002,un=1003,Pf=1004;var yo=1005;var gn=1006,ja=1007;var Gi=1008;var Bn=1009,jc=1010,Qc=1011,Ur=1012,Qa=1013,ai=1014,$n=1015,li=1016,el=1017,tl=1018,zs=1020,eh=35902,th=35899,nh=1021,ih=1022,ci=1023,Ui=1026,Vi=1027,Fr=1028,nl=1029,us=1030,il=1031;var sl=1033,vo=33776,Mo=33777,bo=33778,So=33779,rl=35840,ol=35841,al=35842,ll=35843,cl=36196,hl=37492,ul=37496,fl=37488,dl=37489,wo=37490,pl=37491,ml=37808,gl=37809,xl=37810,_l=37811,yl=37812,vl=37813,Ml=37814,bl=37815,Sl=37816,wl=37817,Tl=37818,Al=37819,El=37820,Cl=37821,Rl=36492,Il=36494,Pl=36495,Ll=36283,Dl=36284,To=36285,Nl=36286;var $r=2300,Ea=2301,xa=2302,Ic=2303,Pc=2400,Lc=2401,Dc=2402;var Lf=3200;var Ul=0,Df=1,Hi="",Tn="srgb",jr="srgb-linear",Qr="linear",wt="srgb";var _a=7680;var Nf=519,Uf=512,Ff=513,Of=514,sh=515,zf=516,Bf=517,rh=518,oh=519,kf=35044;var ah="300 es",Jn=2e3,gr=2001;function Pp(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Lp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function xr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Gf(){let i=xr("canvas");return i.style.display="block",i}var Du={},_r=null;function lh(...i){let e="THREE."+i.shift();_r?_r("log",e,...i):console.log(e,...i)}function Vf(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Je(...i){i=Vf(i);let e="THREE."+i.shift();if(_r)_r("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function $e(...i){i=Vf(i);let e="THREE."+i.shift();if(_r)_r("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Kr(...i){let e=i.join(" ");e in Du||(Du[e]=!0,Je(...i))}function Hf(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Wf={[va]:va,[ba]:Ta,[Sa]:Sa,[pr]:wa,[Ma]:Ma,[Ta]:ba,[Aa]:Aa,[wa]:pr},mi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var lc=Math.PI/180,Ca=180/Math.PI;function Ao(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Sn[i&255]+Sn[i>>8&255]+Sn[i>>16&255]+Sn[i>>24&255]+"-"+Sn[e&255]+Sn[e>>8&255]+"-"+Sn[e>>16&15|64]+Sn[e>>24&255]+"-"+Sn[t&63|128]+Sn[t>>8&255]+"-"+Sn[t>>16&255]+Sn[t>>24&255]+Sn[n&255]+Sn[n>>8&255]+Sn[n>>16&255]+Sn[n>>24&255]).toLowerCase()}function mt(i,e,t){return Math.max(e,Math.min(t,i))}function Dp(i,e){return(i%e+e)%e}function cc(i,e,t){return(1-t)*i+t*e}function Xf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function ch(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Np(i,e){if(e.constructor===Float32Array)return i;let t=ch(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Up(i,e){if(e.constructor===Float32Array)return i;let t=ch(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var ph=class ph{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(mt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};ph.prototype.isVector2=!0;var nt=ph,gi=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],u=n[s+2],p=n[s+3],h=r[o+0],m=r[o+1],_=r[o+2],v=r[o+3];if(p!==v||c!==h||l!==m||u!==_){let d=c*h+l*m+u*_+p*v;d<0&&(h=-h,m=-m,_=-_,v=-v,d=-d);let f=1-a;if(d<.9995){let g=Math.acos(d),M=Math.sin(g);f=Math.sin(f*g)/M,a=Math.sin(a*g)/M,c=c*f+h*a,l=l*f+m*a,u=u*f+_*a,p=p*f+v*a}else{c=c*f+h*a,l=l*f+m*a,u=u*f+_*a,p=p*f+v*a;let g=1/Math.sqrt(c*c+l*l+u*u+p*p);c*=g,l*=g,u*=g,p*=g}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=p}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],u=n[s+3],p=r[o],h=r[o+1],m=r[o+2],_=r[o+3];return e[t]=a*_+u*p+c*m-l*h,e[t+1]=c*_+u*h+l*p-a*m,e[t+2]=l*_+u*m+a*h-c*p,e[t+3]=u*_-a*p-c*h-l*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(s/2),p=a(r/2),h=c(n/2),m=c(s/2),_=c(r/2);switch(o){case"XYZ":this._x=h*u*p+l*m*_,this._y=l*m*p-h*u*_,this._z=l*u*_+h*m*p,this._w=l*u*p-h*m*_;break;case"YXZ":this._x=h*u*p+l*m*_,this._y=l*m*p-h*u*_,this._z=l*u*_-h*m*p,this._w=l*u*p+h*m*_;break;case"ZXY":this._x=h*u*p-l*m*_,this._y=l*m*p+h*u*_,this._z=l*u*_+h*m*p,this._w=l*u*p-h*m*_;break;case"ZYX":this._x=h*u*p-l*m*_,this._y=l*m*p+h*u*_,this._z=l*u*_-h*m*p,this._w=l*u*p+h*m*_;break;case"YZX":this._x=h*u*p+l*m*_,this._y=l*m*p+h*u*_,this._z=l*u*_-h*m*p,this._w=l*u*p-h*m*_;break;case"XZY":this._x=h*u*p-l*m*_,this._y=l*m*p-h*u*_,this._z=l*u*_+h*m*p,this._w=l*u*p+h*m*_;break;default:Je("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],p=t[10],h=n+a+p;if(h>0){let m=.5/Math.sqrt(h+1);this._w=.25/m,this._x=(u-c)*m,this._y=(r-l)*m,this._z=(o-s)*m}else if(n>a&&n>p){let m=2*Math.sqrt(1+n-a-p);this._w=(u-c)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+l)/m}else if(a>p){let m=2*Math.sqrt(1+a-n-p);this._w=(r-l)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(c+u)/m}else{let m=2*Math.sqrt(1+p-n-a);this._w=(o-s)/m,this._x=(r+l)/m,this._y=(c+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(mt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-s*a,this._w=o*u-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let c=1-t;if(a<.9995){let l=Math.acos(a),u=Math.sin(l);c=Math.sin(c*l)/u,t=Math.sin(t*l)/u,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},mh=class mh{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Nu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Nu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),u=2*(a*t-r*s),p=2*(r*n-o*t);return this.x=t+c*l+o*p-a*u,this.y=n+c*u+a*l-r*p,this.z=s+c*p+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this.z=mt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this.z=mt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return hc.copy(this).projectOnVector(e),this.sub(hc)}reflect(e){return this.sub(hc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(mt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};mh.prototype.isVector3=!0;var W=mh,hc=new W,Nu=new gi,gh=class gh{constructor(e,t,n,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],p=n[7],h=n[2],m=n[5],_=n[8],v=s[0],d=s[3],f=s[6],g=s[1],M=s[4],y=s[7],b=s[2],w=s[5],x=s[8];return r[0]=o*v+a*g+c*b,r[3]=o*d+a*M+c*w,r[6]=o*f+a*y+c*x,r[1]=l*v+u*g+p*b,r[4]=l*d+u*M+p*w,r[7]=l*f+u*y+p*x,r[2]=h*v+m*g+_*b,r[5]=h*d+m*M+_*w,r[8]=h*f+m*y+_*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*r*u+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],p=u*o-a*l,h=a*c-u*r,m=l*r-o*c,_=t*p+n*h+s*m;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/_;return e[0]=p*v,e[1]=(s*l-u*n)*v,e[2]=(a*n-s*o)*v,e[3]=h*v,e[4]=(u*t-s*c)*v,e[5]=(s*r-a*t)*v,e[6]=m*v,e[7]=(n*c-l*t)*v,e[8]=(o*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return Kr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(uc.makeScale(e,t)),this}rotate(e){return Kr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(uc.makeRotation(-e)),this}translate(e,t){return Kr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(uc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};gh.prototype.isMatrix3=!0;var je=gh,uc=new je,Uu=new je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Fu=new je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Fp(){let i={enabled:!0,workingColorSpace:jr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===wt&&(s.r=Ni(s.r),s.g=Ni(s.g),s.b=Ni(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===wt&&(s.r=dr(s.r),s.g=dr(s.g),s.b=dr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Hi?Qr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[jr]:{primaries:e,whitePoint:n,transfer:Qr,toXYZ:Uu,fromXYZ:Fu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Tn},outputColorSpaceConfig:{drawingBufferColorSpace:Tn}},[Tn]:{primaries:e,whitePoint:n,transfer:wt,toXYZ:Uu,fromXYZ:Fu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Tn}}}),i}var dt=Fp();function Ni(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function dr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var js,Ra=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{js===void 0&&(js=xr("canvas")),js.width=e.width,js.height=e.height;let s=js.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=js}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=xr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ni(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ni(t[n]/255)*255):t[n]=Ni(t[n]);return{data:t,width:e.width,height:e.height}}else return Je("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Op=0,yr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Op++}),this.uuid=Ao(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(fc(s[o].image)):r.push(fc(s[o]))}else r=fc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function fc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ra.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Je("Texture: Unable to serialize Texture."),{})}var zp=0,dc=new W,An=class i extends mi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=pi,s=pi,r=gn,o=Gi,a=ci,c=Bn,l=i.DEFAULT_ANISOTROPY,u=Hi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:zp++}),this.uuid=Ao(),this.name="",this.source=new yr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new nt(0,0),this.repeat=new nt(1,1),this.center=new nt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new je,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(dc).x}get height(){return this.source.getSize(dc).y}get depth(){return this.source.getSize(dc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Je(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Je(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==$c)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ss:e.x=e.x-Math.floor(e.x);break;case pi:e.x=e.x<0?0:1;break;case mr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ss:e.y=e.y-Math.floor(e.y);break;case pi:e.y=e.y<0?0:1;break;case mr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};An.DEFAULT_IMAGE=null;An.DEFAULT_MAPPING=$c;An.DEFAULT_ANISOTROPY=1;var xh=class xh{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],u=c[4],p=c[8],h=c[1],m=c[5],_=c[9],v=c[2],d=c[6],f=c[10];if(Math.abs(u-h)<.01&&Math.abs(p-v)<.01&&Math.abs(_-d)<.01){if(Math.abs(u+h)<.1&&Math.abs(p+v)<.1&&Math.abs(_+d)<.1&&Math.abs(l+m+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(l+1)/2,y=(m+1)/2,b=(f+1)/2,w=(u+h)/4,x=(p+v)/4,S=(_+d)/4;return M>y&&M>b?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=w/n,r=x/n):y>b?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=w/s,r=S/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=x/r,s=S/r),this.set(n,s,r,t),this}let g=Math.sqrt((d-_)*(d-_)+(p-v)*(p-v)+(h-u)*(h-u));return Math.abs(g)<.001&&(g=1),this.x=(d-_)/g,this.y=(p-v)/g,this.z=(h-u)/g,this.w=Math.acos((l+m+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this.z=mt(this.z,e.z,t.z),this.w=mt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this.z=mt(this.z,e,t),this.w=mt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};xh.prototype.isVector4=!0;var Ot=xh,Ia=class extends mi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ot(0,0,e,t),this.scissorTest=!1,this.viewport=new Ot(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new An({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:gn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new yr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ln=class extends Ia{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},eo=class extends An{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=un,this.minFilter=un,this.wrapR=pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Pa=class extends An{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=un,this.minFilter=un,this.wrapR=pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Za=class Za{constructor(e,t,n,s,r,o,a,c,l,u,p,h,m,_,v,d){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,u,p,h,m,_,v,d)}set(e,t,n,s,r,o,a,c,l,u,p,h,m,_,v,d){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=c,f[2]=l,f[6]=u,f[10]=p,f[14]=h,f[3]=m,f[7]=_,f[11]=v,f[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Za().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Qs.setFromMatrixColumn(e,0).length(),r=1/Qs.setFromMatrixColumn(e,1).length(),o=1/Qs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),p=Math.sin(r);if(e.order==="XYZ"){let h=o*u,m=o*p,_=a*u,v=a*p;t[0]=c*u,t[4]=-c*p,t[8]=l,t[1]=m+_*l,t[5]=h-v*l,t[9]=-a*c,t[2]=v-h*l,t[6]=_+m*l,t[10]=o*c}else if(e.order==="YXZ"){let h=c*u,m=c*p,_=l*u,v=l*p;t[0]=h+v*a,t[4]=_*a-m,t[8]=o*l,t[1]=o*p,t[5]=o*u,t[9]=-a,t[2]=m*a-_,t[6]=v+h*a,t[10]=o*c}else if(e.order==="ZXY"){let h=c*u,m=c*p,_=l*u,v=l*p;t[0]=h-v*a,t[4]=-o*p,t[8]=_+m*a,t[1]=m+_*a,t[5]=o*u,t[9]=v-h*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let h=o*u,m=o*p,_=a*u,v=a*p;t[0]=c*u,t[4]=_*l-m,t[8]=h*l+v,t[1]=c*p,t[5]=v*l+h,t[9]=m*l-_,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let h=o*c,m=o*l,_=a*c,v=a*l;t[0]=c*u,t[4]=v-h*p,t[8]=_*p+m,t[1]=p,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=m*p+_,t[10]=h-v*p}else if(e.order==="XZY"){let h=o*c,m=o*l,_=a*c,v=a*l;t[0]=c*u,t[4]=-p,t[8]=l*u,t[1]=h*p+v,t[5]=o*u,t[9]=m*p-_,t[2]=_*p-m,t[6]=a*u,t[10]=v*p+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Bp,e,kp)}lookAt(e,t,n){let s=this.elements;return Vn.subVectors(e,t),Vn.lengthSq()===0&&(Vn.z=1),Vn.normalize(),ji.crossVectors(n,Vn),ji.lengthSq()===0&&(Math.abs(n.z)===1?Vn.x+=1e-4:Vn.z+=1e-4,Vn.normalize(),ji.crossVectors(n,Vn)),ji.normalize(),Zo.crossVectors(Vn,ji),s[0]=ji.x,s[4]=Zo.x,s[8]=Vn.x,s[1]=ji.y,s[5]=Zo.y,s[9]=Vn.y,s[2]=ji.z,s[6]=Zo.z,s[10]=Vn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],p=n[5],h=n[9],m=n[13],_=n[2],v=n[6],d=n[10],f=n[14],g=n[3],M=n[7],y=n[11],b=n[15],w=s[0],x=s[4],S=s[8],R=s[12],I=s[1],N=s[5],L=s[9],D=s[13],P=s[2],B=s[6],V=s[10],C=s[14],J=s[3],F=s[7],j=s[11],oe=s[15];return r[0]=o*w+a*I+c*P+l*J,r[4]=o*x+a*N+c*B+l*F,r[8]=o*S+a*L+c*V+l*j,r[12]=o*R+a*D+c*C+l*oe,r[1]=u*w+p*I+h*P+m*J,r[5]=u*x+p*N+h*B+m*F,r[9]=u*S+p*L+h*V+m*j,r[13]=u*R+p*D+h*C+m*oe,r[2]=_*w+v*I+d*P+f*J,r[6]=_*x+v*N+d*B+f*F,r[10]=_*S+v*L+d*V+f*j,r[14]=_*R+v*D+d*C+f*oe,r[3]=g*w+M*I+y*P+b*J,r[7]=g*x+M*N+y*B+b*F,r[11]=g*S+M*L+y*V+b*j,r[15]=g*R+M*D+y*C+b*oe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],p=e[6],h=e[10],m=e[14],_=e[3],v=e[7],d=e[11],f=e[15],g=c*m-l*h,M=a*m-l*p,y=a*h-c*p,b=o*m-l*u,w=o*h-c*u,x=o*p-a*u;return t*(v*g-d*M+f*y)-n*(_*g-d*b+f*w)+s*(_*M-v*b+f*x)-r*(_*y-v*w+d*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],c=e[2],l=e[6],u=e[10];return t*(o*u-a*l)-n*(r*u-a*c)+s*(r*l-o*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],p=e[9],h=e[10],m=e[11],_=e[12],v=e[13],d=e[14],f=e[15],g=t*a-n*o,M=t*c-s*o,y=t*l-r*o,b=n*c-s*a,w=n*l-r*a,x=s*l-r*c,S=u*v-p*_,R=u*d-h*_,I=u*f-m*_,N=p*d-h*v,L=p*f-m*v,D=h*f-m*d,P=g*D-M*L+y*N+b*I-w*R+x*S;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/P;return e[0]=(a*D-c*L+l*N)*B,e[1]=(s*L-n*D-r*N)*B,e[2]=(v*x-d*w+f*b)*B,e[3]=(h*w-p*x-m*b)*B,e[4]=(c*I-o*D-l*R)*B,e[5]=(t*D-s*I+r*R)*B,e[6]=(d*y-_*x-f*M)*B,e[7]=(u*x-h*y+m*M)*B,e[8]=(o*L-a*I+l*S)*B,e[9]=(n*I-t*L-r*S)*B,e[10]=(_*w-v*y+f*g)*B,e[11]=(p*y-u*w-m*g)*B,e[12]=(a*R-o*N-c*S)*B,e[13]=(t*N-n*R+s*S)*B,e[14]=(v*M-_*b-d*g)*B,e[15]=(u*b-p*M+h*g)*B,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+n,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,p=a+a,h=r*l,m=r*u,_=r*p,v=o*u,d=o*p,f=a*p,g=c*l,M=c*u,y=c*p,b=n.x,w=n.y,x=n.z;return s[0]=(1-(v+f))*b,s[1]=(m+y)*b,s[2]=(_-M)*b,s[3]=0,s[4]=(m-y)*w,s[5]=(1-(h+f))*w,s[6]=(d+g)*w,s[7]=0,s[8]=(_+M)*x,s[9]=(d-g)*x,s[10]=(1-(h+v))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Qs.set(s[0],s[1],s[2]).length(),a=Qs.set(s[4],s[5],s[6]).length(),c=Qs.set(s[8],s[9],s[10]).length();r<0&&(o=-o),ii.copy(this);let l=1/o,u=1/a,p=1/c;return ii.elements[0]*=l,ii.elements[1]*=l,ii.elements[2]*=l,ii.elements[4]*=u,ii.elements[5]*=u,ii.elements[6]*=u,ii.elements[8]*=p,ii.elements[9]*=p,ii.elements[10]*=p,t.setFromRotationMatrix(ii),n.x=o,n.y=a,n.z=c,this}makePerspective(e,t,n,s,r,o,a=Jn,c=!1){let l=this.elements,u=2*r/(t-e),p=2*r/(n-s),h=(t+e)/(t-e),m=(n+s)/(n-s),_,v;if(c)_=r/(o-r),v=o*r/(o-r);else if(a===Jn)_=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===gr)_=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=p,l[9]=m,l[13]=0,l[2]=0,l[6]=0,l[10]=_,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Jn,c=!1){let l=this.elements,u=2/(t-e),p=2/(n-s),h=-(t+e)/(t-e),m=-(n+s)/(n-s),_,v;if(c)_=1/(o-r),v=o/(o-r);else if(a===Jn)_=-2/(o-r),v=-(o+r)/(o-r);else if(a===gr)_=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=p,l[9]=0,l[13]=m,l[2]=0,l[6]=0,l[10]=_,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Za.prototype.isMatrix4=!0;var Rt=Za,Qs=new W,ii=new Rt,Bp=new W(0,0,0),kp=new W(1,1,1),ji=new W,Zo=new W,Vn=new W,Ou=new Rt,zu=new gi,Fi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],p=s[2],h=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(mt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-mt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(mt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-p,m),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-mt(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(h,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(mt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-mt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,m),this._y=0);break;default:Je("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ou.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ou,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return zu.setFromEuler(this),this.setFromQuaternion(zu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Fi.DEFAULT_ORDER="XYZ";var to=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Gp=0,Bu=new W,er=new gi,Ci=new Rt,Jo=new W,Wr=new W,Vp=new W,Hp=new gi,ku=new W(1,0,0),Gu=new W(0,1,0),Vu=new W(0,0,1),Hu={type:"added"},Wp={type:"removed"},tr={type:"childadded",child:null},pc={type:"childremoved",child:null},$t=class i extends mi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Gp++}),this.uuid=Ao(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new W,t=new Fi,n=new gi,s=new W(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Rt},normalMatrix:{value:new je}}),this.matrix=new Rt,this.matrixWorld=new Rt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new to,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return er.setFromAxisAngle(e,t),this.quaternion.multiply(er),this}rotateOnWorldAxis(e,t){return er.setFromAxisAngle(e,t),this.quaternion.premultiply(er),this}rotateX(e){return this.rotateOnAxis(ku,e)}rotateY(e){return this.rotateOnAxis(Gu,e)}rotateZ(e){return this.rotateOnAxis(Vu,e)}translateOnAxis(e,t){return Bu.copy(e).applyQuaternion(this.quaternion),this.position.add(Bu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ku,e)}translateY(e){return this.translateOnAxis(Gu,e)}translateZ(e){return this.translateOnAxis(Vu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ci.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Jo.copy(e):Jo.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Wr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ci.lookAt(Wr,Jo,this.up):Ci.lookAt(Jo,Wr,this.up),this.quaternion.setFromRotationMatrix(Ci),s&&(Ci.extractRotation(s.matrixWorld),er.setFromRotationMatrix(Ci),this.quaternion.premultiply(er.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?($e("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Hu),tr.child=e,this.dispatchEvent(tr),tr.child=null):$e("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Wp),pc.child=e,this.dispatchEvent(pc),pc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ci.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ci.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ci),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Hu),tr.child=e,this.dispatchEvent(tr),tr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wr,e,Vp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wr,Hp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let p=c[l];r(e.shapes,p)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),p=o(e.shapes),h=o(e.skeletons),m=o(e.animations),_=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),p.length>0&&(n.shapes=p),h.length>0&&(n.skeletons=h),m.length>0&&(n.animations=m),_.length>0&&(n.nodes=_)}return n.object=s,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};$t.DEFAULT_UP=new W(0,1,0);$t.DEFAULT_MATRIX_AUTO_UPDATE=!0;$t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Di=class extends $t{constructor(){super(),this.isGroup=!0,this.type="Group"}},Xp={type:"move"},vr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Di,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Di,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Di,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let v of e.hand.values()){let d=t.getJointPose(v,n),f=this._getHandJoint(l,v);d!==null&&(f.matrix.fromArray(d.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=d.radius),f.visible=d!==null}let u=l.joints["index-finger-tip"],p=l.joints["thumb-tip"],h=u.position.distanceTo(p.position),m=.02,_=.005;l.inputState.pinching&&h>m+_?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=m-_&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Xp)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Di;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},qf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qi={h:0,s:0,l:0},Ko={h:0,s:0,l:0};function mc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ke=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Tn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,dt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=dt.workingColorSpace){return this.r=e,this.g=t,this.b=n,dt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=dt.workingColorSpace){if(e=Dp(e,1),t=mt(t,0,1),n=mt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=mc(o,r,e+1/3),this.g=mc(o,r,e),this.b=mc(o,r,e-1/3)}return dt.colorSpaceToWorking(this,s),this}setStyle(e,t=Tn){function n(r){r!==void 0&&parseFloat(r)<1&&Je("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Je("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Je("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Tn){let n=qf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Je("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ni(e.r),this.g=Ni(e.g),this.b=Ni(e.b),this}copyLinearToSRGB(e){return this.r=dr(e.r),this.g=dr(e.g),this.b=dr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Tn){return dt.workingToColorSpace(wn.copy(this),e),Math.round(mt(wn.r*255,0,255))*65536+Math.round(mt(wn.g*255,0,255))*256+Math.round(mt(wn.b*255,0,255))}getHexString(e=Tn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=dt.workingColorSpace){dt.workingToColorSpace(wn.copy(this),t);let n=wn.r,s=wn.g,r=wn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let p=o-a;switch(l=u<=.5?p/(o+a):p/(2-o-a),o){case n:c=(s-r)/p+(s<r?6:0);break;case s:c=(r-n)/p+2;break;case r:c=(n-s)/p+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=dt.workingColorSpace){return dt.workingToColorSpace(wn.copy(this),t),e.r=wn.r,e.g=wn.g,e.b=wn.b,e}getStyle(e=Tn){dt.workingToColorSpace(wn.copy(this),e);let t=wn.r,n=wn.g,s=wn.b;return e!==Tn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Qi),this.setHSL(Qi.h+e,Qi.s+t,Qi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Qi),e.getHSL(Ko);let n=cc(Qi.h,Ko.h,t),s=cc(Qi.s,Ko.s,t),r=cc(Qi.l,Ko.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},wn=new Ke;Ke.NAMES=qf;var no=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ke(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Mr=class extends $t{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Fi,this.environmentIntensity=1,this.environmentRotation=new Fi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},si=new W,Ri=new W,gc=new W,Ii=new W,nr=new W,ir=new W,Wu=new W,xc=new W,_c=new W,yc=new W,vc=new Ot,Mc=new Ot,bc=new Ot,is=class i{constructor(e=new W,t=new W,n=new W){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),si.subVectors(e,t),s.cross(si);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){si.subVectors(s,t),Ri.subVectors(n,t),gc.subVectors(e,t);let o=si.dot(si),a=si.dot(Ri),c=si.dot(gc),l=Ri.dot(Ri),u=Ri.dot(gc),p=o*l-a*a;if(p===0)return r.set(0,0,0),null;let h=1/p,m=(l*c-a*u)*h,_=(o*u-a*c)*h;return r.set(1-m-_,_,m)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ii)===null?!1:Ii.x>=0&&Ii.y>=0&&Ii.x+Ii.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,Ii)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ii.x),c.addScaledVector(o,Ii.y),c.addScaledVector(a,Ii.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return vc.setScalar(0),Mc.setScalar(0),bc.setScalar(0),vc.fromBufferAttribute(e,t),Mc.fromBufferAttribute(e,n),bc.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(vc,r.x),o.addScaledVector(Mc,r.y),o.addScaledVector(bc,r.z),o}static isFrontFacing(e,t,n,s){return si.subVectors(n,t),Ri.subVectors(e,t),si.cross(Ri).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return si.subVectors(this.c,this.b),Ri.subVectors(this.a,this.b),si.cross(Ri).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;nr.subVectors(s,n),ir.subVectors(r,n),xc.subVectors(e,n);let c=nr.dot(xc),l=ir.dot(xc);if(c<=0&&l<=0)return t.copy(n);_c.subVectors(e,s);let u=nr.dot(_c),p=ir.dot(_c);if(u>=0&&p<=u)return t.copy(s);let h=c*p-u*l;if(h<=0&&c>=0&&u<=0&&c-u>0)return o=c/(c-u),t.copy(n).addScaledVector(nr,o);yc.subVectors(e,r);let m=nr.dot(yc),_=ir.dot(yc);if(_>=0&&m<=_)return t.copy(r);let v=m*l-c*_;if(v<=0&&l>=0&&_<=0)return a=l/(l-_),t.copy(n).addScaledVector(ir,a);let d=u*_-m*p;if(d<=0&&p-u>=0&&m-_>=0)return Wu.subVectors(r,s),a=(p-u)/(p-u+(m-_)),t.copy(s).addScaledVector(Wu,a);let f=1/(d+v+h);return o=v*f,a=h*f,t.copy(n).addScaledVector(nr,o).addScaledVector(ir,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},xi=class{constructor(e=new W(1/0,1/0,1/0),t=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ri.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ri.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ri.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ri):ri.fromBufferAttribute(r,o),ri.applyMatrix4(e.matrixWorld),this.expandByPoint(ri);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),$o.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),$o.copy(n.boundingBox)),$o.applyMatrix4(e.matrixWorld),this.union($o)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ri),ri.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Xr),jo.subVectors(this.max,Xr),sr.subVectors(e.a,Xr),rr.subVectors(e.b,Xr),or.subVectors(e.c,Xr),es.subVectors(rr,sr),ts.subVectors(or,rr),Ts.subVectors(sr,or);let t=[0,-es.z,es.y,0,-ts.z,ts.y,0,-Ts.z,Ts.y,es.z,0,-es.x,ts.z,0,-ts.x,Ts.z,0,-Ts.x,-es.y,es.x,0,-ts.y,ts.x,0,-Ts.y,Ts.x,0];return!Sc(t,sr,rr,or,jo)||(t=[1,0,0,0,1,0,0,0,1],!Sc(t,sr,rr,or,jo))?!1:(Qo.crossVectors(es,ts),t=[Qo.x,Qo.y,Qo.z],Sc(t,sr,rr,or,jo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ri).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ri).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Pi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Pi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Pi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Pi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Pi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Pi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Pi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Pi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Pi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Pi=[new W,new W,new W,new W,new W,new W,new W,new W],ri=new W,$o=new xi,sr=new W,rr=new W,or=new W,es=new W,ts=new W,Ts=new W,Xr=new W,jo=new W,Qo=new W,As=new W;function Sc(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){As.fromArray(i,r);let a=s.x*Math.abs(As.x)+s.y*Math.abs(As.y)+s.z*Math.abs(As.z),c=e.dot(As),l=t.dot(As),u=n.dot(As);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var Kt=new W,ea=new nt,qp=0,en=class extends mi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:qp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=kf,this.updateRanges=[],this.gpuType=$n,this.version=0,this._normalizationScale=e!==void 0?ch(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ea.fromBufferAttribute(this,t),ea.applyMatrix3(e),this.setXY(t,ea.x,ea.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix3(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix4(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyNormalMatrix(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.transformDirection(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Np(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Up(e,this.array)}};var io=class extends en{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var so=class extends en{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var gt=class extends en{constructor(e,t,n){super(new Float32Array(e),t,n)}},Yp=new xi,qr=new W,wc=new W,Oi=class{constructor(e=new W,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Yp.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;qr.subVectors(e,this.center);let t=qr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(qr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(wc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(qr.copy(e.center).add(wc)),this.expandByPoint(qr.copy(e.center).sub(wc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Zp=0,Zn=new Rt,Tc=new $t,ar=new W,Hn=new xi,Yr=new xi,cn=new W,Vt=class i extends mi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Zp++}),this.uuid=Ao(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Pp(e)?so:io)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new je().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Zn.makeRotationFromQuaternion(e),this.applyMatrix4(Zn),this}rotateX(e){return Zn.makeRotationX(e),this.applyMatrix4(Zn),this}rotateY(e){return Zn.makeRotationY(e),this.applyMatrix4(Zn),this}rotateZ(e){return Zn.makeRotationZ(e),this.applyMatrix4(Zn),this}translate(e,t,n){return Zn.makeTranslation(e,t,n),this.applyMatrix4(Zn),this}scale(e,t,n){return Zn.makeScale(e,t,n),this.applyMatrix4(Zn),this}lookAt(e){return Tc.lookAt(e),Tc.updateMatrix(),this.applyMatrix4(Tc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ar).negate(),this.translate(ar.x,ar.y,ar.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new gt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Je("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){$e("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Hn.setFromBufferAttribute(r),this.morphTargetsRelative?(cn.addVectors(this.boundingBox.min,Hn.min),this.boundingBox.expandByPoint(cn),cn.addVectors(this.boundingBox.max,Hn.max),this.boundingBox.expandByPoint(cn)):(this.boundingBox.expandByPoint(Hn.min),this.boundingBox.expandByPoint(Hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&$e('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Oi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){$e("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(e){let n=this.boundingSphere.center;if(Hn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Yr.setFromBufferAttribute(a),this.morphTargetsRelative?(cn.addVectors(Hn.min,Yr.min),Hn.expandByPoint(cn),cn.addVectors(Hn.max,Yr.max),Hn.expandByPoint(cn)):(Hn.expandByPoint(Yr.min),Hn.expandByPoint(Yr.max))}Hn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)cn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(cn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)cn.fromBufferAttribute(a,l),c&&(ar.fromBufferAttribute(e,l),cn.add(ar)),s=Math.max(s,n.distanceToSquared(cn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&$e('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){$e("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new en(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(n.count);for(let R=0;R<n.count;R++)a[R]=new W,c[R]=new W;let u=new W,p=new W,h=new W,m=new nt,_=new nt,v=new nt,d=new W,f=new W;function g(R,I,N){l[R]=l[I]=l[N]=1,u.fromBufferAttribute(n,R),p.fromBufferAttribute(n,I),h.fromBufferAttribute(n,N),m.fromBufferAttribute(r,R),_.fromBufferAttribute(r,I),v.fromBufferAttribute(r,N),p.sub(u),h.sub(u),_.sub(m),v.sub(m);let L=1/(_.x*v.y-v.x*_.y);isFinite(L)&&(d.copy(p).multiplyScalar(v.y).addScaledVector(h,-_.y).multiplyScalar(L),f.copy(h).multiplyScalar(_.x).addScaledVector(p,-v.x).multiplyScalar(L),a[R].add(d),a[I].add(d),a[N].add(d),c[R].add(f),c[I].add(f),c[N].add(f))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let R=0,I=M.length;R<I;++R){let N=M[R],L=N.start,D=N.count;for(let P=L,B=L+D;P<B;P+=3)g(e.getX(P+0),e.getX(P+1),e.getX(P+2))}let y=new W,b=new W,w=new W,x=new W;function S(R){w.fromBufferAttribute(s,R),x.copy(w);let I=a[R];y.copy(I),y.sub(w.multiplyScalar(w.dot(I))).normalize(),b.crossVectors(x,I);let L=b.dot(c[R])<0?-1:1;o.setXYZW(R,y.x,y.y,y.z,L)}for(let R=0,I=n.count;R<I;++R)l[R]&&S(R);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new en(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,m=n.count;h<m;h++)n.setXYZ(h,0,0,0);let s=new W,r=new W,o=new W,a=new W,c=new W,l=new W,u=new W,p=new W;if(e)for(let h=0,m=e.count;h<m;h+=3){let _=e.getX(h+0),v=e.getX(h+1),d=e.getX(h+2);s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,d),u.subVectors(o,r),p.subVectors(s,r),u.cross(p),a.fromBufferAttribute(n,_),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,d),a.add(u),c.add(u),l.add(u),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(d,l.x,l.y,l.z)}else for(let h=0,m=t.count;h<m;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,r),p.subVectors(s,r),u.cross(p),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)cn.fromBufferAttribute(e,t),cn.normalize(),e.setXYZ(t,cn.x,cn.y,cn.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,p=a.normalized,h=new l.constructor(c.length*u),m=0,_=0;for(let v=0,d=c.length;v<d;v++){a.isInterleavedBufferAttribute?m=c[v]*a.data.stride+a.offset:m=c[v]*u;for(let f=0;f<u;f++)h[_++]=l[m++]}return new en(h,u,p)}if(this.index===null)return Je("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,p=l.length;u<p;u++){let h=l[u],m=e(h,n);c.push(m)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let p=0,h=l.length;p<h;p++){let m=l[p];u.push(m.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],p=r[l];for(let h=0,m=p.length;h<m;h++)u.push(p[h].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let p=o[l];this.addGroup(p.start,p.count,p.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Ac=new W,Jp=new W,Kp=new je,oi=class{constructor(e=new W(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Ac.subVectors(n,t).cross(Jp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Ac),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Kp.getNormalMatrix(e),s=this.coplanarPoint(Ac).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},$p=0,zi=class extends mi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$p++}),this.uuid=Ao(),this.name="",this.type="Material",this.blending=Dr,this.side=hs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Vc,this.blendDst=Hc,this.blendEquation=Fs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ke(0,0,0),this.blendAlpha=0,this.depthFunc=pr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Nf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_a,this.stencilZFail=_a,this.stencilZPass=_a,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Je(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Je(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ke().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new oi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new nt().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new nt().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Li=new W,Ec=new W,ta=new W,na=new W,ro=class{constructor(e=new W,t=new W(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Li)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Li.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Li.copy(this.origin).addScaledVector(this.direction,t),Li.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Ec.copy(e).add(t).multiplyScalar(.5),ta.copy(t).sub(e).normalize(),na.copy(this.origin).sub(Ec);let r=e.distanceTo(t)*.5,o=-this.direction.dot(ta),a=na.dot(this.direction),c=-na.dot(ta),l=na.lengthSq(),u=Math.abs(1-o*o),p,h,m,_;if(u>0)if(p=o*c-a,h=o*a-c,_=r*u,p>=0)if(h>=-_)if(h<=_){let v=1/u;p*=v,h*=v,m=p*(p+o*h+2*a)+h*(o*p+h+2*c)+l}else h=r,p=Math.max(0,-(o*h+a)),m=-p*p+h*(h+2*c)+l;else h=-r,p=Math.max(0,-(o*h+a)),m=-p*p+h*(h+2*c)+l;else h<=-_?(p=Math.max(0,-(-o*r+a)),h=p>0?-r:Math.min(Math.max(-r,-c),r),m=-p*p+h*(h+2*c)+l):h<=_?(p=0,h=Math.min(Math.max(-r,-c),r),m=h*(h+2*c)+l):(p=Math.max(0,-(o*r+a)),h=p>0?r:Math.min(Math.max(-r,-c),r),m=-p*p+h*(h+2*c)+l);else h=o>0?-r:r,p=Math.max(0,-(o*h+a)),m=-p*p+h*(h+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(Ec).addScaledVector(ta,h),m}intersectSphere(e,t){if(e.radius<0)return null;Li.subVectors(e.center,this.origin);let n=Li.dot(this.direction),s=Li.dot(Li)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,p=1/this.direction.z,h=this.origin;return l>=0?(n=(e.min.x-h.x)*l,s=(e.max.x-h.x)*l):(n=(e.max.x-h.x)*l,s=(e.min.x-h.x)*l),u>=0?(r=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),p>=0?(a=(e.min.z-h.z)*p,c=(e.max.z-h.z)*p):(a=(e.max.z-h.z)*p,c=(e.min.z-h.z)*p),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Li)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,u=a.z,p=e.x-o.x,h=e.y-o.y,m=e.z-o.z,_=t.x-o.x,v=t.y-o.y,d=t.z-o.z,f=n.x-o.x,g=n.y-o.y,M=n.z-o.z,y=Math.abs(c),b=Math.abs(l),w=Math.abs(u),x,S,R,I,N,L,D,P,B,V,C,J;if(y>=b&&y>=w?(R=c,L=p,B=_,J=f,c>=0?(x=l,S=u,I=h,N=m,D=v,P=d,V=g,C=M):(x=u,S=l,I=m,N=h,D=d,P=v,V=M,C=g)):b>=w?(R=l,L=h,B=v,J=g,l>=0?(x=u,S=c,I=m,N=p,D=d,P=_,V=M,C=f):(x=c,S=u,I=p,N=m,D=_,P=d,V=f,C=M)):(R=u,L=m,B=d,J=M,u>=0?(x=c,S=l,I=p,N=h,D=_,P=v,V=f,C=g):(x=l,S=c,I=h,N=p,D=v,P=_,V=g,C=f)),R===0)return null;let F=x/R,j=S/R,oe=1/R,fe=I-F*L,De=N-j*L,ne=D-F*B,ve=P-j*B,Re=V-F*J,Fe=C-j*J,pe=Re*ve-Fe*ne,Ye=fe*Fe-De*Re,Dt=ne*De-ve*fe;if(s){if(pe<0||Ye<0||Dt<0)return null}else if((pe<0||Ye<0||Dt<0)&&(pe>0||Ye>0||Dt>0))return null;let He=pe+Ye+Dt;if(He===0)return null;let ee=oe*(pe*L+Ye*B+Dt*J);return(He>0?ee<0:ee>0)?null:this.at(ee/He,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Yt=class extends zi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fi,this.combine=Ja,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Xu=new Rt,Es=new ro,ia=new Oi,qu=new W,sa=new W,ra=new W,oa=new W,Cc=new W,aa=new W,Yu=new W,la=new W,Ut=class extends $t{constructor(e=new Vt,t=new Yt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){aa.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],p=r[c];u!==0&&(Cc.fromBufferAttribute(p,e),o?aa.addScaledVector(Cc,u):aa.addScaledVector(Cc.sub(t),u))}t.add(aa)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ia.copy(n.boundingSphere),ia.applyMatrix4(r),Es.copy(e.ray).recast(e.near),!(ia.containsPoint(Es.origin)===!1&&(Es.intersectSphere(ia,qu)===null||Es.origin.distanceToSquared(qu)>(e.far-e.near)**2))&&(Xu.copy(r).invert(),Es.copy(e.ray).applyMatrix4(Xu),!(n.boundingBox!==null&&Es.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Es)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,p=r.attributes.normal,h=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,v=h.length;_<v;_++){let d=h[_],f=o[d.materialIndex],g=Math.max(d.start,m.start),M=Math.min(a.count,Math.min(d.start+d.count,m.start+m.count));for(let y=g,b=M;y<b;y+=3){let w=a.getX(y),x=a.getX(y+1),S=a.getX(y+2);s=ca(this,f,e,n,l,u,p,w,x,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=d.materialIndex,t.push(s))}}else{let _=Math.max(0,m.start),v=Math.min(a.count,m.start+m.count);for(let d=_,f=v;d<f;d+=3){let g=a.getX(d),M=a.getX(d+1),y=a.getX(d+2);s=ca(this,o,e,n,l,u,p,g,M,y),s&&(s.faceIndex=Math.floor(d/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let _=0,v=h.length;_<v;_++){let d=h[_],f=o[d.materialIndex],g=Math.max(d.start,m.start),M=Math.min(c.count,Math.min(d.start+d.count,m.start+m.count));for(let y=g,b=M;y<b;y+=3){let w=y,x=y+1,S=y+2;s=ca(this,f,e,n,l,u,p,w,x,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=d.materialIndex,t.push(s))}}else{let _=Math.max(0,m.start),v=Math.min(c.count,m.start+m.count);for(let d=_,f=v;d<f;d+=3){let g=d,M=d+1,y=d+2;s=ca(this,o,e,n,l,u,p,g,M,y),s&&(s.faceIndex=Math.floor(d/3),t.push(s))}}}};function jp(i,e,t,n,s,r,o,a){let c;if(e.side===xn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===hs,a),c===null)return null;la.copy(a),la.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(la);return l<t.near||l>t.far?null:{distance:l,point:la.clone(),object:i}}function ca(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,sa),i.getVertexPosition(c,ra),i.getVertexPosition(l,oa);let u=jp(i,e,t,n,sa,ra,oa,Yu);if(u){let p=new W;is.getBarycoord(Yu,sa,ra,oa,p),s&&(u.uv=is.getInterpolatedAttribute(s,a,c,l,p,new nt)),r&&(u.uv1=is.getInterpolatedAttribute(r,a,c,l,p,new nt)),o&&(u.normal=is.getInterpolatedAttribute(o,a,c,l,p,new W),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:c,c:l,normal:new W,materialIndex:0};is.getNormal(sa,ra,oa,h.normal),u.face=h,u.barycoord=p}return u}var Rs=class extends An{constructor(e=null,t=1,n=1,s,r,o,a,c,l=un,u=un,p,h){super(null,o,a,c,l,u,s,r,p,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var br=class extends en{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},lr=new Rt,Zu=new Rt,ha=[],Ju=new xi,Qp=new Rt,Zr=new Ut,Jr=new Oi,Is=class extends Ut{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new br(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Qp)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new xi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,lr),Ju.copy(e.boundingBox).applyMatrix4(lr),this.boundingBox.union(Ju)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Oi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,lr),Jr.copy(e.boundingSphere).applyMatrix4(lr),this.boundingSphere.union(Jr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Zr.geometry=this.geometry,Zr.material=this.material,Zr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Jr.copy(this.boundingSphere),Jr.applyMatrix4(n),e.ray.intersectsSphere(Jr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,lr),Zu.multiplyMatrices(n,lr),Zr.matrixWorld=Zu,Zr.raycast(e,ha);for(let o=0,a=ha.length;o<a;o++){let c=ha[o];c.instanceId=r,c.object=this,t.push(c)}ha.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new br(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Rs(new Float32Array(s*this.count),s,this.count,Fr,$n));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;return r[c]=a,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Cs=new Oi,em=new nt(.5,.5),ua=new W,rs=class{constructor(e=new oi,t=new oi,n=new oi,s=new oi,r=new oi,o=new oi){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Jn,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],p=r[5],h=r[6],m=r[7],_=r[8],v=r[9],d=r[10],f=r[11],g=r[12],M=r[13],y=r[14],b=r[15];if(s[0].setComponents(l-o,m-u,f-_,b-g).normalize(),s[1].setComponents(l+o,m+u,f+_,b+g).normalize(),s[2].setComponents(l+a,m+p,f+v,b+M).normalize(),s[3].setComponents(l-a,m-p,f-v,b-M).normalize(),n)s[4].setComponents(c,h,d,y).normalize(),s[5].setComponents(l-c,m-h,f-d,b-y).normalize();else if(s[4].setComponents(l-c,m-h,f-d,b-y).normalize(),t===Jn)s[5].setComponents(l+c,m+h,f+d,b+y).normalize();else if(t===gr)s[5].setComponents(c,h,d,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Cs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Cs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Cs)}intersectsSprite(e){Cs.center.set(0,0,0);let t=em.distanceTo(e.center);return Cs.radius=.7071067811865476+t,Cs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Cs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(ua.x=s.normal.x>0?e.max.x:e.min.x,ua.y=s.normal.y>0?e.max.y:e.min.y,ua.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ua)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ku=new Rt,La=class i{constructor(){this.coordinateSystem=Jn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Ku.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new rs),n[s].setFromProjectionMatrix(Ku,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new rs),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var os=class extends zi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ke(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},$u=new Rt,Nc=new ro,fa=new Oi,da=new W,Ps=class extends $t{constructor(e=new Vt,t=new os){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),fa.copy(n.boundingSphere),fa.applyMatrix4(s),fa.radius+=r,e.ray.intersectsSphere(fa)===!1)return;$u.copy(s).invert(),Nc.copy(e.ray).applyMatrix4($u);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,p=n.attributes.position;if(l!==null){let h=Math.max(0,o.start),m=Math.min(l.count,o.start+o.count);for(let _=h,v=m;_<v;_++){let d=l.getX(_);da.fromBufferAttribute(p,d),ju(da,d,c,s,e,t,this)}}else{let h=Math.max(0,o.start),m=Math.min(p.count,o.start+o.count);for(let _=h,v=m;_<v;_++)da.fromBufferAttribute(p,_),ju(da,_,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ju(i,e,t,n,s,r,o){let a=Nc.distanceSqToPoint(i);if(a<t){let c=new W;Nc.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var oo=class extends An{constructor(e=[],t=Os,n,s,r,o,a,c,l,u){super(e,t,n,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Sr=class extends An{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Bi=class extends An{constructor(e,t,n=ai,s,r,o,a=un,c=un,l,u=Ui,p=1){if(u!==Ui&&u!==Vi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:p};super(h,s,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new yr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ao=class extends Bi{constructor(e,t=ai,n=Os,s,r,o=un,a=un,c,l=Ui){let u={width:e,height:e,depth:1},p=[u,u,u,u,u,u];super(e,e,t,n,s,r,o,a,c,l),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},lo=class extends An{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},_i=class i extends Vt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],p=[],h=0,m=0;_("z","y","x",-1,-1,n,t,e,o,r,0),_("z","y","x",1,-1,n,t,-e,o,r,1),_("x","z","y",1,1,e,n,t,s,o,2),_("x","z","y",1,-1,e,n,-t,s,o,3),_("x","y","z",1,-1,e,t,n,s,r,4),_("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new gt(l,3)),this.setAttribute("normal",new gt(u,3)),this.setAttribute("uv",new gt(p,2));function _(v,d,f,g,M,y,b,w,x,S,R){let I=y/x,N=b/S,L=y/2,D=b/2,P=w/2,B=x+1,V=S+1,C=0,J=0,F=new W;for(let j=0;j<V;j++){let oe=j*N-D;for(let fe=0;fe<B;fe++){let De=fe*I-L;F[v]=De*g,F[d]=oe*M,F[f]=P,l.push(F.x,F.y,F.z),F[v]=0,F[d]=0,F[f]=w>0?1:-1,u.push(F.x,F.y,F.z),p.push(fe/x),p.push(1-j/S),C+=1}}for(let j=0;j<S;j++)for(let oe=0;oe<x;oe++){let fe=h+oe+B*j,De=h+oe+B*(j+1),ne=h+(oe+1)+B*(j+1),ve=h+(oe+1)+B*j;c.push(fe,De,ve),c.push(De,ne,ve),J+=6}a.addGroup(m,J,R),m+=J,h+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var co=class i extends Vt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new W,u=new nt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let p=0,h=3;p<=t;p++,h+=3){let m=n+p/t*s;l.x=e*Math.cos(m),l.y=e*Math.sin(m),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[h]/e+1)/2,u.y=(o[h+1]/e+1)/2,c.push(u.x,u.y)}for(let p=1;p<=t;p++)r.push(p,p+1,0);this.setIndex(r),this.setAttribute("position",new gt(o,3)),this.setAttribute("normal",new gt(a,3)),this.setAttribute("uv",new gt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Ls=class i extends Vt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],p=[],h=[],m=[],_=0,v=[],d=n/2,f=0;g(),o===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new gt(p,3)),this.setAttribute("normal",new gt(h,3)),this.setAttribute("uv",new gt(m,2));function g(){let y=new W,b=new W,w=0,x=(t-e)/n;for(let S=0;S<=r;S++){let R=[],I=S/r,N=I*(t-e)+e;for(let L=0;L<=s;L++){let D=L/s,P=D*c+a,B=Math.sin(P),V=Math.cos(P);b.x=N*B,b.y=-I*n+d,b.z=N*V,p.push(b.x,b.y,b.z),y.set(B,x,V).normalize(),h.push(y.x,y.y,y.z),m.push(D,1-I),R.push(_++)}v.push(R)}for(let S=0;S<s;S++)for(let R=0;R<r;R++){let I=v[R][S],N=v[R+1][S],L=v[R+1][S+1],D=v[R][S+1];(e>0||R!==0)&&(u.push(I,N,D),w+=3),(t>0||R!==r-1)&&(u.push(N,L,D),w+=3)}l.addGroup(f,w,0),f+=w}function M(y){let b=_,w=new nt,x=new W,S=0,R=y===!0?e:t,I=y===!0?1:-1;for(let L=1;L<=s;L++)p.push(0,d*I,0),h.push(0,I,0),m.push(.5,.5),_++;let N=_;for(let L=0;L<=s;L++){let P=L/s*c+a,B=Math.cos(P),V=Math.sin(P);x.x=R*V,x.y=d*I,x.z=R*B,p.push(x.x,x.y,x.z),h.push(0,I,0),w.x=B*.5+.5,w.y=V*.5*I+.5,m.push(w.x,w.y),_++}for(let L=0;L<s;L++){let D=b+L,P=N+L;y===!0?u.push(P,P+1,D):u.push(P+1,P,D),S+=3}l.addGroup(f,S,y===!0?1:2),f+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ho=class i extends Ls{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Da=class i extends Vt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),l(n),u(),this.setAttribute("position",new gt(r,3)),this.setAttribute("normal",new gt(r.slice(),3)),this.setAttribute("uv",new gt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(g){let M=new W,y=new W,b=new W;for(let w=0;w<t.length;w+=3)m(t[w+0],M),m(t[w+1],y),m(t[w+2],b),c(M,y,b,g)}function c(g,M,y,b){let w=b+1,x=[];for(let S=0;S<=w;S++){x[S]=[];let R=g.clone().lerp(y,S/w),I=M.clone().lerp(y,S/w),N=w-S;for(let L=0;L<=N;L++)L===0&&S===w?x[S][L]=R:x[S][L]=R.clone().lerp(I,L/N)}for(let S=0;S<w;S++)for(let R=0;R<2*(w-S)-1;R++){let I=Math.floor(R/2);R%2===0?(h(x[S][I+1]),h(x[S+1][I]),h(x[S][I])):(h(x[S][I+1]),h(x[S+1][I+1]),h(x[S+1][I]))}}function l(g){let M=new W;for(let y=0;y<r.length;y+=3)M.x=r[y+0],M.y=r[y+1],M.z=r[y+2],M.normalize().multiplyScalar(g),r[y+0]=M.x,r[y+1]=M.y,r[y+2]=M.z}function u(){let g=new W;for(let M=0;M<r.length;M+=3){g.x=r[M+0],g.y=r[M+1],g.z=r[M+2];let y=d(g)/2/Math.PI+.5,b=f(g)/Math.PI+.5;o.push(y,1-b)}_(),p()}function p(){for(let g=0;g<o.length;g+=6){let M=o[g+0],y=o[g+2],b=o[g+4],w=Math.max(M,y,b),x=Math.min(M,y,b);w>.9&&x<.1&&(M<.2&&(o[g+0]+=1),y<.2&&(o[g+2]+=1),b<.2&&(o[g+4]+=1))}}function h(g){r.push(g.x,g.y,g.z)}function m(g,M){let y=g*3;M.x=e[y+0],M.y=e[y+1],M.z=e[y+2]}function _(){let g=new W,M=new W,y=new W,b=new W,w=new nt,x=new nt,S=new nt;for(let R=0,I=0;R<r.length;R+=9,I+=6){g.set(r[R+0],r[R+1],r[R+2]),M.set(r[R+3],r[R+4],r[R+5]),y.set(r[R+6],r[R+7],r[R+8]),w.set(o[I+0],o[I+1]),x.set(o[I+2],o[I+3]),S.set(o[I+4],o[I+5]),b.copy(g).add(M).add(y).divideScalar(3);let N=d(b);v(w,I+0,g,N),v(x,I+2,M,N),v(S,I+4,y,N)}}function v(g,M,y,b){b<0&&g.x===1&&(o[M]=g.x-1),y.x===0&&y.z===0&&(o[M]=b/2/Math.PI+.5)}function d(g){return Math.atan2(g.z,-g.x)}function f(g){return Math.atan2(-g.y,Math.sqrt(g.x*g.x+g.z*g.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var wr=class i extends Da{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Kn=class i extends Vt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,u=c+1,p=e/a,h=t/c,m=[],_=[],v=[],d=[];for(let f=0;f<u;f++){let g=f*h-o;for(let M=0;M<l;M++){let y=M*p-r;_.push(y,-g,0),v.push(0,0,1),d.push(M/a),d.push(1-f/c)}}for(let f=0;f<c;f++)for(let g=0;g<a;g++){let M=g+l*f,y=g+l*(f+1),b=g+1+l*(f+1),w=g+1+l*f;m.push(M,y,w),m.push(y,b,w)}this.setIndex(m),this.setAttribute("position",new gt(_,3)),this.setAttribute("normal",new gt(v,3)),this.setAttribute("uv",new gt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Ds=class i extends Vt{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],u=[],p=e,h=(t-e)/s,m=new W,_=new nt;for(let v=0;v<=s;v++){for(let d=0;d<=n;d++){let f=r+d/n*o;m.x=p*Math.cos(f),m.y=p*Math.sin(f),c.push(m.x,m.y,m.z),l.push(0,0,1),_.x=(m.x/t+1)/2,_.y=(m.y/t+1)/2,u.push(_.x,_.y)}p+=h}for(let v=0;v<s;v++){let d=v*(n+1);for(let f=0;f<n;f++){let g=f+d,M=g,y=g+n+1,b=g+n+2,w=g+1;a.push(M,y,w),a.push(y,b,w)}}this.setIndex(a),this.setAttribute("position",new gt(c,3)),this.setAttribute("normal",new gt(l,3)),this.setAttribute("uv",new gt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Tr=class i extends Vt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,u=[],p=new W,h=new W,m=[],_=[],v=[],d=[];for(let f=0;f<=n;f++){let g=[],M=f/n,y=o+M*a,b=e*Math.cos(y),w=Math.sqrt(e*e-b*b),x=0;f===0&&o===0?x=.5/t:f===n&&c===Math.PI&&(x=-.5/t);for(let S=0;S<=t;S++){let R=S/t,I=s+R*r;p.x=-w*Math.cos(I),p.y=b,p.z=w*Math.sin(I),_.push(p.x,p.y,p.z),h.copy(p).normalize(),v.push(h.x,h.y,h.z),d.push(R+x,1-M),g.push(l++)}u.push(g)}for(let f=0;f<n;f++)for(let g=0;g<t;g++){let M=u[f][g+1],y=u[f][g],b=u[f+1][g],w=u[f+1][g+1];(f!==0||o>0)&&m.push(M,y,w),(f!==n-1||c<Math.PI)&&m.push(y,b,w)}this.setIndex(m),this.setAttribute("position",new gt(_,3)),this.setAttribute("normal",new gt(v,3)),this.setAttribute("uv",new gt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ar=class i extends Vt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let c=[],l=[],u=[],p=[],h=new W,m=new W,_=new W;for(let v=0;v<=n;v++){let d=o+v/n*a;for(let f=0;f<=s;f++){let g=f/s*r;m.x=(e+t*Math.cos(d))*Math.cos(g),m.y=(e+t*Math.cos(d))*Math.sin(g),m.z=t*Math.sin(d),l.push(m.x,m.y,m.z),h.x=e*Math.cos(g),h.y=e*Math.sin(g),_.subVectors(m,h).normalize(),u.push(_.x,_.y,_.z),p.push(f/s),p.push(v/n)}}for(let v=1;v<=n;v++)for(let d=1;d<=s;d++){let f=(s+1)*v+d-1,g=(s+1)*(v-1)+d-1,M=(s+1)*(v-1)+d,y=(s+1)*v+d;c.push(f,g,y),c.push(g,M,y)}this.setIndex(c),this.setAttribute("position",new gt(l,3)),this.setAttribute("normal",new gt(u,3)),this.setAttribute("uv",new gt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function Bs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Qu(s))s.isRenderTargetTexture?(Je("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Qu(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function En(i){let e={};for(let t=0;t<i.length;t++){let n=Bs(i[t]);for(let s in n)e[s]=n[s]}return e}function Qu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function tm(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function hh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:dt.workingColorSpace}var Yf={clone:Bs,merge:En},nm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,im=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,zn=class extends zi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=nm,this.fragmentShader=im,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Bs(e.uniforms),this.uniformsGroups=tm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ke().setHex(s.value);break;case"v2":this.uniforms[n].value=new nt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new W().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ot().fromArray(s.value);break;case"m3":this.uniforms[n].value=new je().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Rt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Na=class extends zn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var ki=class extends zi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ul,this.normalScale=new nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fi,this.combine=Ja,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ua=class extends zi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Lf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Fa=class extends zi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function cr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function pa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var as=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Oa=class extends as{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Pc,endingEnd:Pc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Lc:r=e,a=2*t-n;break;case Dc:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Lc:o=e,c=2*n-t;break;case Dc:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,p=this._offsetNext,h=this._weightPrev,m=this._weightNext,_=(n-t)/(s-t),v=_*_,d=v*_,f=-h*d+2*h*v-h*_,g=(1+h)*d+(-1.5-2*h)*v+(-.5+h)*_+1,M=(-1-m)*d+(1.5+m)*v+.5*_,y=m*d-m*v;for(let b=0;b!==a;++b)r[b]=f*o[u+b]+g*o[l+b]+M*o[c+b]+y*o[p+b];return r}},za=class extends as{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(n-t)/(s-t),p=1-u;for(let h=0;h!==a;++h)r[h]=o[l+h]*p+o[c+h]*u;return r}},Ba=class extends as{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ka=class extends as{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this.inTangents,p=this.outTangents;if(!u||!p){let _=(n-t)/(s-t),v=1-_;for(let d=0;d!==a;++d)r[d]=o[l+d]*v+o[c+d]*_;return r}let h=a*2,m=e-1;for(let _=0;_!==a;++_){let v=o[l+_],d=o[c+_],f=m*h+_*2,g=p[f],M=p[f+1],y=e*h+_*2,b=u[y],w=u[y+1],x=rm(n,t,g,b,s);r[_]=Zf(x,v,M,w,d)}return r}};function Zf(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function sm(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function rm(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=Zf(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let c=sm(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var Wn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=cr(t,this.TimeBufferType),this.values=cr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:cr(e.times,Array),values:cr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),pa(e.settings)&&(n.settings={inTangents:cr(e.settings.inTangents,Array),outTangents:cr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ba(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new za(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Oa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ka(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case $r:t=this.InterpolantFactoryMethodDiscrete;break;case Ea:t=this.InterpolantFactoryMethodLinear;break;case xa:t=this.InterpolantFactoryMethodSmooth;break;case Ic:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Je("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return $r;case this.InterpolantFactoryMethodLinear:return Ea;case this.InterpolantFactoryMethodSmooth:return xa;case this.InterpolantFactoryMethodBezier:return Ic}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;pa(this.settings)&&(ef(this.settings.inTangents,e),ef(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;pa(this.settings)&&(tf(this.settings.inTangents,e),tf(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&($e("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&($e("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){$e("KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){$e("KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&Lp(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){$e("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===xa,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(s)c=!0;else{let p=a*n,h=p-n,m=p+n;for(let _=0;_!==n;++_){let v=t[p+_];if(v!==t[h+_]||v!==t[m+_]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let p=a*n,h=o*n;for(let m=0;m!==n;++m)t[h+m]=t[p+m]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,pa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function ef(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function tf(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Wn.prototype.ValueTypeName="";Wn.prototype.TimeBufferType=Float32Array;Wn.prototype.ValueBufferType=Float32Array;Wn.prototype.DefaultInterpolation=Ea;var ls=class extends Wn{constructor(e,t,n){super(e,t,n)}};ls.prototype.ValueTypeName="bool";ls.prototype.ValueBufferType=Array;ls.prototype.DefaultInterpolation=$r;ls.prototype.InterpolantFactoryMethodLinear=void 0;ls.prototype.InterpolantFactoryMethodSmooth=void 0;var Ga=class extends Wn{constructor(e,t,n,s){super(e,t,n,s)}};Ga.prototype.ValueTypeName="color";var Va=class extends Wn{constructor(e,t,n,s){super(e,t,n,s)}};Va.prototype.ValueTypeName="number";var Ha=class extends as{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let u=l+a;l!==u;l+=4)gi.slerpFlat(r,0,o,l-a,o,l,c);return r}},uo=class extends Wn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Ha(this.times,this.values,this.getValueSize(),e)}};uo.prototype.ValueTypeName="quaternion";uo.prototype.InterpolantFactoryMethodSmooth=void 0;var cs=class extends Wn{constructor(e,t,n){super(e,t,n)}};cs.prototype.ValueTypeName="string";cs.prototype.ValueBufferType=Array;cs.prototype.DefaultInterpolation=$r;cs.prototype.InterpolantFactoryMethodLinear=void 0;cs.prototype.InterpolantFactoryMethodSmooth=void 0;var Wa=class extends Wn{constructor(e,t,n,s){super(e,t,n,s)}};Wa.prototype.ValueTypeName="vector";var ya={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(nf(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!nf(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function nf(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Xa=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,p){return l.push(u,p),this},this.removeHandler=function(u){let p=l.indexOf(u);return p!==-1&&l.splice(p,2),this},this.getHandler=function(u){for(let p=0,h=l.length;p<h;p+=2){let m=l[p],_=l[p+1];if(m.global&&(m.lastIndex=0),m.test(u))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Jf=new Xa,Er=class{constructor(e){this.manager=e!==void 0?e:Jf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Er.DEFAULT_MATERIAL_NAME="__DEFAULT";var hr=new WeakMap,qa=class extends Er{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=ya.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let p=hr.get(o);p===void 0&&(p=[],hr.set(o,p)),p.push({onLoad:t,onError:s})}return o}let a=xr("img");function c(){u(),t&&t(this);let p=hr.get(this)||[];for(let h=0;h<p.length;h++){let m=p[h];m.onLoad&&m.onLoad(this)}hr.delete(this),r.manager.itemEnd(e)}function l(p){u(),s&&s(p),ya.remove(`image:${e}`);let h=hr.get(this)||[];for(let m=0;m<h.length;m++){let _=h[m];_.onError&&_.onError(p)}hr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),ya.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var fo=class extends Er{constructor(e){super(e)}load(e,t,n,s){let r=new An,o=new qa(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Cr=class extends $t{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ke(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Rr=class extends Cr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy($t.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ke(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Rc=new Rt,sf=new W,rf=new W,po=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new nt(512,512),this.mapType=Bn,this.map=null,this.mapPass=null,this.matrix=new Rt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new rs,this._frameExtents=new nt(1,1),this._viewportCount=1,this._viewports=[new Ot(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;sf.setFromMatrixPosition(e.matrixWorld),t.position.copy(sf),rf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(rf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Rc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Rc,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===gr||e.reversedDepth?t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),t.multiply(Rc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ma=new W,ga=new gi,di=new W,mo=class extends $t{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Rt,this.projectionMatrix=new Rt,this.projectionMatrixInverse=new Rt,this.coordinateSystem=Jn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ma,ga,di),di.x===1&&di.y===1&&di.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ma,ga,di.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(ma,ga,di),di.x===1&&di.y===1&&di.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ma,ga,di.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ns=new W,of=new nt,af=new nt,hn=class extends mo{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ca*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(lc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ca*2*Math.atan(Math.tan(lc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ns.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ns.x,ns.y).multiplyScalar(-e/ns.z),ns.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ns.x,ns.y).multiplyScalar(-e/ns.z)}getViewSize(e,t){return this.getViewBounds(e,of,af),t.subVectors(af,of)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(lc*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Uc=class extends po{constructor(){super(new hn(90,1,.5,500)),this.isPointLightShadow=!0}},go=class extends Cr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Uc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},xo=class extends mo{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Fc=class extends po{constructor(){super(new xo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ir=class extends Cr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy($t.DEFAULT_UP),this.updateMatrix(),this.target=new $t,this.shadow=new Fc}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var ur=-90,fr=1,Pr=class extends $t{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new hn(ur,fr,e,t);s.layers=this.layers,this.add(s);let r=new hn(ur,fr,e,t);r.layers=this.layers,this.add(r);let o=new hn(ur,fr,e,t);o.layers=this.layers,this.add(o);let a=new hn(ur,fr,e,t);a.layers=this.layers,this.add(a);let c=new hn(ur,fr,e,t);c.layers=this.layers,this.add(c);let l=new hn(ur,fr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===Jn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===gr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,p=e.getRenderTarget(),h=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let d=!1;e.isWebGLRenderer===!0?d=e.state.buffers.depth.getReversed():d=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,s),d&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(p,h,m),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},Ya=class extends hn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var uh="\\[\\]\\.:\\/",om=new RegExp("["+uh+"]","g"),fh="[^"+uh+"]",am="[^"+uh.replace("\\.","")+"]",lm=/((?:WC+[\/:])*)/.source.replace("WC",fh),cm=/(WCOD+)?/.source.replace("WCOD",am),hm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",fh),um=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",fh),fm=new RegExp("^"+lm+cm+hm+um+"$"),dm=["material","materials","bones","map"],Oc=class{constructor(e,t,n){let s=n||Ft.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ft=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(om,"")}static parseTrackName(e){let t=fm.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);dm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Je("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){$e("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){$e("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){$e("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){$e("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){$e("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){$e("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){$e("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;$e("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){$e("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){$e("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ft.Composite=Oc;Ft.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ft.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ft.prototype.GetterByBindingType=[Ft.prototype._getValue_direct,Ft.prototype._getValue_array,Ft.prototype._getValue_arrayElement,Ft.prototype._getValue_toArray];Ft.prototype.SetterByBindingTypeAndVersioning=[[Ft.prototype._setValue_direct,Ft.prototype._setValue_direct_setNeedsUpdate,Ft.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_array,Ft.prototype._setValue_array_setNeedsUpdate,Ft.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_arrayElement,Ft.prototype._setValue_arrayElement_setNeedsUpdate,Ft.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_fromArray,Ft.prototype._setValue_fromArray_setNeedsUpdate,Ft.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ov=new Float32Array(1);var _h=class _h{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};_h.prototype.isMatrix2=!0;var zc=_h;function dh(i,e,t,n){let s=pm(n);switch(t){case nh:return i*e;case Fr:return i*e/s.components*s.byteLength;case nl:return i*e/s.components*s.byteLength;case us:return i*e*2/s.components*s.byteLength;case il:return i*e*2/s.components*s.byteLength;case ih:return i*e*3/s.components*s.byteLength;case ci:return i*e*4/s.components*s.byteLength;case sl:return i*e*4/s.components*s.byteLength;case vo:case Mo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case bo:case So:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ol:case ll:return Math.max(i,16)*Math.max(e,8)/4;case rl:case al:return Math.max(i,8)*Math.max(e,8)/2;case cl:case hl:case fl:case dl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ul:case wo:case pl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ml:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case gl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case xl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case _l:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case yl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case vl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ml:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case bl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Sl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case wl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Tl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Al:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case El:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Cl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Rl:case Il:case Pl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Ll:case Dl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case To:case Nl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function pm(i){switch(i){case Bn:case jc:return{byteLength:1,components:1};case Ur:case Qc:case li:return{byteLength:2,components:1};case el:case tl:return{byteLength:2,components:4};case ai:case Qa:case $n:return{byteLength:4,components:1};case eh:case th:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Je("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function xd(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function bm(i){let e=new WeakMap;function t(a,c){let l=a.array,u=a.usage,p=l.byteLength,h=i.createBuffer();i.bindBuffer(c,h),i.bufferData(c,l,u),a.onUploadCallback();let m;if(l instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)m=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)m=i.SHORT;else if(l instanceof Uint32Array)m=i.UNSIGNED_INT;else if(l instanceof Int32Array)m=i.INT;else if(l instanceof Int8Array)m=i.BYTE;else if(l instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:m,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:p}}function n(a,c,l){let u=c.array,p=c.updateRanges;if(i.bindBuffer(l,a),p.length===0)i.bufferSubData(l,0,u);else{p.sort((m,_)=>m.start-_.start);let h=0;for(let m=1;m<p.length;m++){let _=p[h],v=p[m];v.start<=_.start+_.count+1?_.count=Math.max(_.count,v.start+v.count-_.start):(++h,p[h]=v)}p.length=h+1;for(let m=0,_=p.length;m<_;m++){let v=p[m];i.bufferSubData(l,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Sm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,wm=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Tm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Am=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Em=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Cm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Rm=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Im=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Pm=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Lm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Dm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Nm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Um=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Fm=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Om=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,zm=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Bm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,km=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Gm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Vm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Hm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Wm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Xm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,qm=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Ym=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Zm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Jm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Km=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$m=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,jm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Qm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,e0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,t0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,n0=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,i0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,s0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,r0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,o0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,a0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,l0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,c0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,h0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,u0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,f0=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,d0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,p0=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,m0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,g0=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,x0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,_0=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,y0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,v0=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,M0=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,b0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,S0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,w0=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,T0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,A0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,E0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,C0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,R0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,I0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,P0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,L0=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,D0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,N0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,U0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,F0=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,O0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,z0=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,B0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,k0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,G0=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,V0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,H0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,W0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,X0=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,q0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Y0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Z0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,J0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,K0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,$0=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,j0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Q0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,eg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,tg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ng=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ig=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,sg=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,rg=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,og=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,ag=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,lg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,cg=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,hg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ug=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,fg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,dg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,pg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,mg=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,gg=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,xg=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,_g=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,yg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,vg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Mg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,bg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Sg=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tg=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ag=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Eg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Rg=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Ig=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Pg=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Lg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Dg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ng=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Ug=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Fg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Og=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,zg=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Bg=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,kg=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Gg=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Vg=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Hg=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Wg=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Xg=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,qg=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Yg=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Zg=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Jg=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Kg=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,$g=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,jg=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Qg=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,ex=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,tx=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ot={alphahash_fragment:Sm,alphahash_pars_fragment:wm,alphamap_fragment:Tm,alphamap_pars_fragment:Am,alphatest_fragment:Em,alphatest_pars_fragment:Cm,aomap_fragment:Rm,aomap_pars_fragment:Im,batching_pars_vertex:Pm,batching_vertex:Lm,begin_vertex:Dm,beginnormal_vertex:Nm,bsdfs:Um,iridescence_fragment:Fm,bumpmap_pars_fragment:Om,clipping_planes_fragment:zm,clipping_planes_pars_fragment:Bm,clipping_planes_pars_vertex:km,clipping_planes_vertex:Gm,color_fragment:Vm,color_pars_fragment:Hm,color_pars_vertex:Wm,color_vertex:Xm,common:qm,defaultnormal_vertex:Ym,displacementmap_pars_vertex:Zm,displacementmap_vertex:Jm,emissivemap_fragment:Km,emissivemap_pars_fragment:$m,colorspace_fragment:jm,colorspace_pars_fragment:Qm,envmap_fragment:e0,envmap_common_pars_fragment:t0,envmap_pars_fragment:n0,envmap_pars_vertex:i0,envmap_physical_pars_fragment:p0,envmap_vertex:s0,fog_vertex:r0,fog_pars_vertex:o0,fog_fragment:a0,fog_pars_fragment:l0,gradientmap_pars_fragment:c0,lightmap_pars_fragment:h0,lights_lambert_fragment:u0,lights_lambert_pars_fragment:f0,lights_pars_begin:d0,lights_toon_fragment:m0,lights_toon_pars_fragment:g0,lights_phong_fragment:x0,lights_phong_pars_fragment:_0,lights_physical_fragment:y0,lights_physical_pars_fragment:v0,lights_fragment_begin:M0,lights_fragment_maps:b0,lights_fragment_end:S0,lightprobes_pars_fragment:w0,logdepthbuf_fragment:T0,logdepthbuf_pars_fragment:A0,logdepthbuf_pars_vertex:E0,logdepthbuf_vertex:C0,map_fragment:R0,map_pars_fragment:I0,map_particle_fragment:P0,map_particle_pars_fragment:L0,metalnessmap_fragment:D0,metalnessmap_pars_fragment:N0,morphinstance_vertex:U0,morphcolor_vertex:F0,morphnormal_vertex:O0,morphtarget_pars_vertex:z0,morphtarget_vertex:B0,normal_fragment_begin:k0,normal_fragment_maps:G0,normal_pars_fragment:V0,normal_pars_vertex:H0,normal_vertex:W0,normalmap_pars_fragment:X0,clearcoat_normal_fragment_begin:q0,clearcoat_normal_fragment_maps:Y0,clearcoat_pars_fragment:Z0,iridescence_pars_fragment:J0,opaque_fragment:K0,packing:$0,premultiplied_alpha_fragment:j0,project_vertex:Q0,dithering_fragment:eg,dithering_pars_fragment:tg,roughnessmap_fragment:ng,roughnessmap_pars_fragment:ig,shadowmap_pars_fragment:sg,shadowmap_pars_vertex:rg,shadowmap_vertex:og,shadowmask_pars_fragment:ag,skinbase_vertex:lg,skinning_pars_vertex:cg,skinning_vertex:hg,skinnormal_vertex:ug,specularmap_fragment:fg,specularmap_pars_fragment:dg,tonemapping_fragment:pg,tonemapping_pars_fragment:mg,transmission_fragment:gg,transmission_pars_fragment:xg,uv_pars_fragment:_g,uv_pars_vertex:yg,uv_vertex:vg,worldpos_vertex:Mg,background_vert:bg,background_frag:Sg,backgroundCube_vert:wg,backgroundCube_frag:Tg,cube_vert:Ag,cube_frag:Eg,depth_vert:Cg,depth_frag:Rg,distance_vert:Ig,distance_frag:Pg,equirect_vert:Lg,equirect_frag:Dg,linedashed_vert:Ng,linedashed_frag:Ug,meshbasic_vert:Fg,meshbasic_frag:Og,meshlambert_vert:zg,meshlambert_frag:Bg,meshmatcap_vert:kg,meshmatcap_frag:Gg,meshnormal_vert:Vg,meshnormal_frag:Hg,meshphong_vert:Wg,meshphong_frag:Xg,meshphysical_vert:qg,meshphysical_frag:Yg,meshtoon_vert:Zg,meshtoon_frag:Jg,points_vert:Kg,points_frag:$g,shadow_vert:jg,shadow_frag:Qg,sprite_vert:ex,sprite_frag:tx},Ee={common:{diffuse:{value:new Ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new je}},envmap:{envMap:{value:null},envMapRotation:{value:new je},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new je},normalScale:{value:new nt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ke(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0},uvTransform:{value:new je}},sprite:{diffuse:{value:new Ke(16777215)},opacity:{value:1},center:{value:new nt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}}},Mi={basic:{uniforms:En([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.fog]),vertexShader:ot.meshbasic_vert,fragmentShader:ot.meshbasic_frag},lambert:{uniforms:En([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new Ke(0)},envMapIntensity:{value:1}}]),vertexShader:ot.meshlambert_vert,fragmentShader:ot.meshlambert_frag},phong:{uniforms:En([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new Ke(0)},specular:{value:new Ke(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ot.meshphong_vert,fragmentShader:ot.meshphong_frag},standard:{uniforms:En([Ee.common,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.roughnessmap,Ee.metalnessmap,Ee.fog,Ee.lights,{emissive:{value:new Ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag},toon:{uniforms:En([Ee.common,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.gradientmap,Ee.fog,Ee.lights,{emissive:{value:new Ke(0)}}]),vertexShader:ot.meshtoon_vert,fragmentShader:ot.meshtoon_frag},matcap:{uniforms:En([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,{matcap:{value:null}}]),vertexShader:ot.meshmatcap_vert,fragmentShader:ot.meshmatcap_frag},points:{uniforms:En([Ee.points,Ee.fog]),vertexShader:ot.points_vert,fragmentShader:ot.points_frag},dashed:{uniforms:En([Ee.common,Ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ot.linedashed_vert,fragmentShader:ot.linedashed_frag},depth:{uniforms:En([Ee.common,Ee.displacementmap]),vertexShader:ot.depth_vert,fragmentShader:ot.depth_frag},normal:{uniforms:En([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,{opacity:{value:1}}]),vertexShader:ot.meshnormal_vert,fragmentShader:ot.meshnormal_frag},sprite:{uniforms:En([Ee.sprite,Ee.fog]),vertexShader:ot.sprite_vert,fragmentShader:ot.sprite_frag},background:{uniforms:{uvTransform:{value:new je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ot.background_vert,fragmentShader:ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new je}},vertexShader:ot.backgroundCube_vert,fragmentShader:ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ot.cube_vert,fragmentShader:ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ot.equirect_vert,fragmentShader:ot.equirect_frag},distance:{uniforms:En([Ee.common,Ee.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ot.distance_vert,fragmentShader:ot.distance_frag},shadow:{uniforms:En([Ee.lights,Ee.fog,{color:{value:new Ke(0)},opacity:{value:1}}]),vertexShader:ot.shadow_vert,fragmentShader:ot.shadow_frag}};Mi.physical={uniforms:En([Mi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new je},clearcoatNormalScale:{value:new nt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new je},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new je},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new je},sheen:{value:0},sheenColor:{value:new Ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new je},transmissionSamplerSize:{value:new nt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new je},attenuationDistance:{value:0},attenuationColor:{value:new Ke(0)},specularColor:{value:new Ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new je},anisotropyVector:{value:new nt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new je}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag};var Fl={r:0,b:0,g:0},nx=new Rt,_d=new je;_d.set(-1,0,0,0,1,0,0,0,1);function ix(i,e,t,n,s,r){let o=new Ke(0),a=s===!0?0:1,c,l,u=null,p=0,h=null;function m(g){let M=g.isScene===!0?g.background:null;if(M&&M.isTexture){let y=g.backgroundBlurriness>0;M=e.get(M,y)}return M}function _(g){let M=!1,y=m(g);y===null?d(o,a):y&&y.isColor&&(d(y,1),M=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(g,M){let y=m(M);y&&y.isCubeTexture?(l===void 0&&(l=new Ut(new _i(1,1,1),new zn({name:"BackgroundCubeMaterial",uniforms:Bs(Mi.backgroundCube.uniforms),vertexShader:Mi.backgroundCube.vertexShader,fragmentShader:Mi.backgroundCube.fragmentShader,side:xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(b,w,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=y,l.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(nx.makeRotationFromEuler(M.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(_d),l.material.toneMapped=dt.getTransfer(y.colorSpace)!==wt,(u!==y||p!==y.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=y,p=y.version,h=i.toneMapping),l.layers.enableAll(),g.unshift(l,l.geometry,l.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new Ut(new Kn(2,2),new zn({name:"BackgroundMaterial",uniforms:Bs(Mi.background.uniforms),vertexShader:Mi.background.vertexShader,fragmentShader:Mi.background.fragmentShader,side:hs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=dt.getTransfer(y.colorSpace)!==wt,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||p!==y.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=y,p=y.version,h=i.toneMapping),c.layers.enableAll(),g.unshift(c,c.geometry,c.material,0,0,null))}function d(g,M){g.getRGB(Fl,hh(i)),t.buffers.color.setClear(Fl.r,Fl.g,Fl.b,M,r)}function f(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(g,M=1){o.set(g),a=M,d(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(g){a=g,d(o,a)},render:_,addToRenderList:v,dispose:f}}function sx(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,o=!1;function a(N,L,D,P,B){let V=!1,C=p(N,P,D,L);r!==C&&(r=C,l(r.object)),V=m(N,P,D,B),V&&_(N,P,D,B),B!==null&&e.update(B,i.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,y(N,L,D,P),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function c(){return i.createVertexArray()}function l(N){return i.bindVertexArray(N)}function u(N){return i.deleteVertexArray(N)}function p(N,L,D,P){let B=P.wireframe===!0,V=n[L.id];V===void 0&&(V={},n[L.id]=V);let C=N.isInstancedMesh===!0?N.id:0,J=V[C];J===void 0&&(J={},V[C]=J);let F=J[D.id];F===void 0&&(F={},J[D.id]=F);let j=F[B];return j===void 0&&(j=h(c()),F[B]=j),j}function h(N){let L=[],D=[],P=[];for(let B=0;B<t;B++)L[B]=0,D[B]=0,P[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:D,attributeDivisors:P,object:N,attributes:{},index:null}}function m(N,L,D,P){let B=r.attributes,V=L.attributes,C=0,J=D.getAttributes();for(let F in J)if(J[F].location>=0){let oe=B[F],fe=V[F];if(fe===void 0&&(F==="instanceMatrix"&&N.instanceMatrix&&(fe=N.instanceMatrix),F==="instanceColor"&&N.instanceColor&&(fe=N.instanceColor)),oe===void 0||oe.attribute!==fe||fe&&oe.data!==fe.data)return!0;C++}return r.attributesNum!==C||r.index!==P}function _(N,L,D,P){let B={},V=L.attributes,C=0,J=D.getAttributes();for(let F in J)if(J[F].location>=0){let oe=V[F];oe===void 0&&(F==="instanceMatrix"&&N.instanceMatrix&&(oe=N.instanceMatrix),F==="instanceColor"&&N.instanceColor&&(oe=N.instanceColor));let fe={};fe.attribute=oe,oe&&oe.data&&(fe.data=oe.data),B[F]=fe,C++}r.attributes=B,r.attributesNum=C,r.index=P}function v(){let N=r.newAttributes;for(let L=0,D=N.length;L<D;L++)N[L]=0}function d(N){f(N,0)}function f(N,L){let D=r.newAttributes,P=r.enabledAttributes,B=r.attributeDivisors;D[N]=1,P[N]===0&&(i.enableVertexAttribArray(N),P[N]=1),B[N]!==L&&(i.vertexAttribDivisor(N,L),B[N]=L)}function g(){let N=r.newAttributes,L=r.enabledAttributes;for(let D=0,P=L.length;D<P;D++)L[D]!==N[D]&&(i.disableVertexAttribArray(D),L[D]=0)}function M(N,L,D,P,B,V,C){C===!0?i.vertexAttribIPointer(N,L,D,B,V):i.vertexAttribPointer(N,L,D,P,B,V)}function y(N,L,D,P){v();let B=P.attributes,V=D.getAttributes(),C=L.defaultAttributeValues;for(let J in V){let F=V[J];if(F.location>=0){let j=B[J];if(j===void 0&&(J==="instanceMatrix"&&N.instanceMatrix&&(j=N.instanceMatrix),J==="instanceColor"&&N.instanceColor&&(j=N.instanceColor)),j!==void 0){let oe=j.normalized,fe=j.itemSize,De=e.get(j);if(De===void 0)continue;let ne=De.buffer,ve=De.type,Re=De.bytesPerElement,Fe=ve===i.INT||ve===i.UNSIGNED_INT||j.gpuType===Qa;if(j.isInterleavedBufferAttribute){let pe=j.data,Ye=pe.isInterleavedBuffer===!0?pe.stride:pe.itemSize,Dt=j.offset;if(pe.isInstancedInterleavedBuffer||pe.isInstancedBufferAttribute){for(let He=0;He<F.locationSize;He++)f(F.location+He,pe.meshPerAttribute);N.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=pe.meshPerAttribute*pe.count)}else for(let He=0;He<F.locationSize;He++)d(F.location+He);i.bindBuffer(i.ARRAY_BUFFER,ne);for(let He=0;He<F.locationSize;He++)M(F.location+He,fe/F.locationSize,ve,oe,Ye*Re,(Dt+fe/F.locationSize*He)*Re,Fe)}else{if(j.isInstancedBufferAttribute){for(let pe=0;pe<F.locationSize;pe++)f(F.location+pe,j.meshPerAttribute);N.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let pe=0;pe<F.locationSize;pe++)d(F.location+pe);i.bindBuffer(i.ARRAY_BUFFER,ne);for(let pe=0;pe<F.locationSize;pe++)M(F.location+pe,fe/F.locationSize,ve,oe,fe*Re,fe/F.locationSize*pe*Re,Fe)}}else if(C!==void 0){let oe=C[J];if(oe!==void 0)switch(oe.length){case 2:i.vertexAttrib2fv(F.location,oe);break;case 3:i.vertexAttrib3fv(F.location,oe);break;case 4:i.vertexAttrib4fv(F.location,oe);break;default:i.vertexAttrib1fv(F.location,oe)}}}}g()}function b(){R();for(let N in n){let L=n[N];for(let D in L){let P=L[D];for(let B in P){let V=P[B];for(let C in V)u(V[C].object),delete V[C];delete P[B]}}delete n[N]}}function w(N){if(n[N.id]===void 0)return;let L=n[N.id];for(let D in L){let P=L[D];for(let B in P){let V=P[B];for(let C in V)u(V[C].object),delete V[C];delete P[B]}}delete n[N.id]}function x(N){for(let L in n){let D=n[L];for(let P in D){let B=D[P];if(B[N.id]===void 0)continue;let V=B[N.id];for(let C in V)u(V[C].object),delete V[C];delete B[N.id]}}}function S(N){for(let L in n){let D=n[L],P=N.isInstancedMesh===!0?N.id:0,B=D[P];if(B!==void 0){for(let V in B){let C=B[V];for(let J in C)u(C[J].object),delete C[J];delete B[V]}delete D[P],Object.keys(D).length===0&&delete n[L]}}}function R(){I(),o=!0,r!==s&&(r=s,l(r.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:I,dispose:b,releaseStatesOfGeometry:w,releaseStatesOfObject:S,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:d,disableUnusedAttributes:g}}function rx(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function o(c,l,u){u!==0&&(i.drawArraysInstanced(n,c,l,u),t.update(l,n,u))}function a(c,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,u);let h=0;for(let m=0;m<u;m++)h+=l[m];t.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function ox(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==ci&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let S=x===li&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==Bn&&x!==$n&&!S&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(Je("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&p===!1;t.reversedDepthBuffer===!0&&p===!1&&Je("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&p===!0&&Je("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),d=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),g=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:p,maxTextures:m,maxVertexTextures:_,maxTextureSize:v,maxCubemapSize:d,maxAttributes:f,maxVertexUniforms:g,maxVaryings:M,maxFragmentUniforms:y,maxSamples:b,samples:w}}function ax(i){let e=this,t=null,n=0,s=!1,r=!1,o=new oi,a=new je,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(p,h){let m=p.length!==0||h||n!==0||s;return s=h,n=p.length,m},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,h){t=u(p,h,0)},this.setState=function(p,h,m){let _=p.clippingPlanes,v=p.clipIntersection,d=p.clipShadows,f=i.get(p);if(!s||_===null||_.length===0||r&&!d)r?u(null):l();else{let g=r?0:n,M=g*4,y=f.clippingState||null;c.value=y,y=u(_,h,M,m);for(let b=0;b!==M;++b)y[b]=t[b];f.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=g}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(p,h,m,_){let v=p!==null?p.length:0,d=null;if(v!==0){if(d=c.value,_!==!0||d===null){let f=m+v*4,g=h.matrixWorldInverse;a.getNormalMatrix(g),(d===null||d.length<f)&&(d=new Float32Array(f));for(let M=0,y=m;M!==v;++M,y+=4)o.copy(p[M]).applyMatrix4(g,a),o.normal.toArray(d,y),d[y+3]=o.constant}c.value=d,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,d}}var Ro=class extends Ln{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new oo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new _i(5,5,5),r=new zn({name:"CubemapFromEquirect",uniforms:Bs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:xn,blending:Us});r.uniforms.tEquirect.value=t;let o=new Ut(s,r),a=t.minFilter;return t.minFilter===Gi&&(t.minFilter=gn),new Pr(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Kf=256,lx=3,cx=20,yd=256,vd=16,hx=3,ux=new W,fx=new Ke,zl=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Pr(1,10,null),this._boxMesh=new Ut(new _i(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=ux}=r,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let p=c.autoClear,h=c.autoClearColor,m=c.autoClearDepth,_=c.autoClearStencil,v=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,v===null&&(e.background=c.getClearColor(fx));let d=new Pr(n,s,u);return d.position.copy(a),d.update(c,e),c.autoClear=p,c.autoClearColor=h,c.autoClearDepth=m,c.autoClearStencil=_,e.background=v,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Qf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=jf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Kf,Xf(e))}_fromTexture(e,t){e.mapping===Os||e.mapping===Nr?this._setSize(e.image.length===0?Kf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=$f(e,!1,!1),n=Math.log2(e)-lx;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=$f(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Os||e.mapping===Nr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Qf()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=jf()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=dx(),this._integrationMaterial=px());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/vd);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-hx)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let c=a>0?Math.log2(t)+.5*Math.log2(6/(yd*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=mx());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function $f(i,e,t){return new Ro(i,{minFilter:Gi,generateMipmaps:e,type:li,colorSpace:jr,depthBuffer:t})}function Io(i,e,t){return new zn({name:i,uniforms:e,vertexShader:ot.cube_vert,fragmentShader:t,side:xn,blending:Us,depthTest:!1,depthWrite:!1})}function dx(){return Io("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${yd}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function px(){return Io("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:vd}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function mx(){return Io("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${cx}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function jf(){return Io("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Qf(){return Io("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function gx(i){let e=new WeakMap,t=new WeakMap,n=null;function s(h,m=!1){return h==null?null:m?o(h):r(h)}function r(h){if(h&&h.isTexture){let m=h.mapping;if(m===Ka||m===$a)if(e.has(h)){let _=e.get(h).texture;return a(_,h.mapping)}else{let _=h.image;if(_&&_.height>0){let v=new Ro(_.height);return v.fromEquirectangularTexture(i,h),e.set(h,v),h.addEventListener("dispose",l),a(v.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let m=h.mapping,_=m===Ka||m===$a,v=m===Os||m===Nr;if(_||v){let d=t.get(h),f=d!==void 0?d.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==f)return n===null&&(n=new zl(i)),d=_?n.fromEquirectangular(h,d):n.fromCubemap(h,d),d.texture.pmremVersion=h.pmremVersion,t.set(h,d),d.texture;if(d!==void 0)return d.texture;{let g=h.image;return _&&g&&g.height>0||v&&g&&c(g)?(n===null&&(n=new zl(i)),d=_?n.fromEquirectangular(h):n.fromCubemap(h),d.texture.pmremVersion=h.pmremVersion,t.set(h,d),h.addEventListener("dispose",u),d.texture):null}}}return h}function a(h,m){return m===Ka?h.mapping=Os:m===$a&&(h.mapping=Nr),h}function c(h){let m=0,_=6;for(let v=0;v<_;v++)h[v]!==void 0&&m++;return m===_}function l(h){let m=h.target;m.removeEventListener("dispose",l);let _=e.get(m);_!==void 0&&(e.delete(m),_.dispose())}function u(h){let m=h.target;m.removeEventListener("dispose",u);let _=t.get(m);_!==void 0&&(t.delete(m),_.dispose())}function p(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:p}}function xx(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Kr("WebGLRenderer: "+n+" extension not supported."),s}}}function _x(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(_=>delete s[_]);function a(_){c(_.target)}function c(_){_.index!==null&&e.remove(_.index);for(let d in _.attributes)e.remove(_.attributes[d]);_.removeEventListener("dispose",a),delete s[_.id],o.unregister(_);let v=r.get(_);v&&(e.remove(v),r.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,t.memory.geometries--}function l(_,v){return s[v.id]!==void 0||(v.addEventListener("dispose",a),s[v.id]=new WeakRef(v),o.register(v,v.id,v),t.memory.geometries++),v}function u(_){let v=_.attributes;for(let d in v)e.update(v[d],i.ARRAY_BUFFER)}function p(_){let v=_.index,d=_.attributes.position,f=0;if(d===void 0)return;let g=v!==null?v.array.length:d.array.length/3-1,M=d.count>=65535?so:io,y=new M(Math.ceil(g/3)*6,1),b=y.array;if(v!==null){let x=v.array;f=v.version;for(let S=0,R=0;S<g;S+=3){let I=x[S+0],N=x[S+1],L=x[S+2];b[R++]=I,b[R++]=N,b[R++]=N,b[R++]=L,b[R++]=L,b[R++]=I}}else{f=d.version;for(let x=0,S=0;x<g;x+=3){let R=x+0,I=x+1,N=x+2;b[S++]=R,b[S++]=I,b[S++]=I,b[S++]=N,b[S++]=N,b[S++]=R}}y.version=f;let w=r.get(_);w&&e.remove(w),r.set(_,y)}function h(_){let v=r.get(_);if(v){let d=_.index;d!==null&&v.version<d.version&&p(_)}else p(_);return r.get(_)}function m(){for(let _ in s){let v=s[_].deref();v!==void 0&&c(v)}}return{get:l,update:u,getWireframeAttribute:h,dispose:m}}function yx(i,e,t){let n;function s(p){n=p}let r,o;function a(p){r=p.type,o=p.bytesPerElement}function c(p,h){i.drawElements(n,h,r,p*o),t.update(h,n,1)}function l(p,h,m){m!==0&&(i.drawElementsInstanced(n,h,r,p*o,m),t.update(h,n,m))}function u(p,h,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,p,0,m);let v=0;for(let d=0;d<m;d++)v+=h[d];t.update(v,n,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function vx(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:$e("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Mx(i,e,t){let n=new WeakMap,s=new Ot;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,p=u!==void 0?u.length:0,h=n.get(a);if(h===void 0||h.count!==p){let R=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",R)};h!==void 0&&h.texture.dispose();let m=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,d=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],g=a.morphAttributes.color||[],M=0;m===!0&&(M=1),_===!0&&(M=2),v===!0&&(M=3);let y=a.attributes.position.count*M,b=1;y>e.maxTextureSize&&(b=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let w=new Float32Array(y*b*4*p),x=new eo(w,y,b,p);x.type=$n,x.needsUpdate=!0;let S=M*4;for(let I=0;I<p;I++){let N=d[I],L=f[I],D=g[I],P=y*b*4*I;for(let B=0;B<N.count;B++){let V=B*S;m===!0&&(s.fromBufferAttribute(N,B),w[P+V+0]=s.x,w[P+V+1]=s.y,w[P+V+2]=s.z,w[P+V+3]=0),_===!0&&(s.fromBufferAttribute(L,B),w[P+V+4]=s.x,w[P+V+5]=s.y,w[P+V+6]=s.z,w[P+V+7]=0),v===!0&&(s.fromBufferAttribute(D,B),w[P+V+8]=s.x,w[P+V+9]=s.y,w[P+V+10]=s.z,w[P+V+11]=D.itemSize===4?s.w:1)}}h={count:p,texture:x,size:new nt(y,b)},n.set(a,h),a.addEventListener("dispose",R)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let m=0;for(let v=0;v<l.length;v++)m+=l[v];let _=a.morphTargetsRelative?1:1-m;c.getUniforms().setValue(i,"morphTargetBaseInfluence",_),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function bx(i,e,t,n,s){let r=new WeakMap;function o(l){let u=s.render.frame,p=l.geometry,h=e.get(l,p);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==u&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,u))),l.isSkinnedMesh){let m=l.skeleton;r.get(m)!==u&&(m.update(),r.set(m,u))}return h}function a(){r=new WeakMap}function c(l){let u=l.target;u.removeEventListener("dispose",c),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var Sx={[Wc]:"LINEAR_TONE_MAPPING",[Xc]:"REINHARD_TONE_MAPPING",[qc]:"CINEON_TONE_MAPPING",[Yc]:"ACES_FILMIC_TONE_MAPPING",[Jc]:"AGX_TONE_MAPPING",[Kc]:"NEUTRAL_TONE_MAPPING",[Zc]:"CUSTOM_TONE_MAPPING"};function wx(i,e,t,n,s,r){let o=new Ln(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,u=new Vt;u.setAttribute("position",new gt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new gt([0,2,0,0,2,0],2));let p=new Na({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),h=new Ut(u,p),m=new xo(-1,1,1,-1,0,1),_=null,v=null,d=!1,f,g=null,M=[],y=!1;this.setSize=function(b,w){o.setSize(b,w),a!==null&&a.setSize(b,w),c!==null&&c.setSize(b,w);for(let x=0;x<M.length;x++){let S=M[x];S.setSize&&S.setSize(b,w)}},this.setEffects=function(b){M=b,y=M.length>0&&M[0].isRenderPass===!0;let w=o.width,x=o.height;M.length>0&&a===null&&(a=new Ln(w,x,{type:li,depthBuffer:!1,stencilBuffer:!1}),c=new Ln(w,x,{type:li,depthBuffer:!1,stencilBuffer:!1}));let S=s===!0&&M.some(R=>R.needsDepthTexture===!0);S!==(o.depthTexture!==null)&&(S===!0&&l===null&&(l=new Bi(w,x),r===!0&&(l.format=Vi,l.type=zs)),o.dispose(),o.depthTexture=S?l:null,o.resolveDepthBuffer=S,o.storeMultisampledDepthBuffer=S);for(let R=0;R<M.length;R++){let I=M[R];I.setSize&&I.setSize(w,x),S&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(l)}},this.begin=function(b,w){if(d||b.toneMapping===yi&&M.length===0)return!1;if(g=w,w!==null){let x=w.width,S=w.height;(o.width!==x||o.height!==S)&&this.setSize(x,S)}return y===!1&&b.setRenderTarget(o),f=b.toneMapping,b.toneMapping=yi,!0},this.hasRenderPass=function(){return y},this.end=function(b,w){b.toneMapping=f,d=!0;let x=o,S=a;for(let R=0;R<M.length;R++){let I=M[R];I.enabled!==!1&&(I.render(b,S,x,w),I.needsSwap!==!1&&(x=S,S=S===a?c:a))}if(_!==b.outputColorSpace||v!==b.toneMapping){_=b.outputColorSpace,v=b.toneMapping,p.defines={},dt.getTransfer(_)===wt&&(p.defines.SRGB_TRANSFER="");let R=Sx[v];R&&(p.defines[R]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=x.texture,b.setRenderTarget(g),b.render(h,m),g=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),u.dispose(),p.dispose()}}var Md=new An,bd=new Bi(1,1),Sd=new ao(1),wd=new eo,Td=new Pa,Ad=new oo,ed=[],td=[],nd=new Float32Array(16),id=new Float32Array(9),sd=new Float32Array(4);function zr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=ed[s];if(r===void 0&&(r=new Float32Array(s),ed[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function tn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function nn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function kl(i,e){let t=td[e];t===void 0&&(t=new Int32Array(e),td[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Tx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Ax(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;i.uniform2fv(this.addr,e),nn(t,e)}}function Ex(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(tn(t,e))return;i.uniform3fv(this.addr,e),nn(t,e)}}function Cx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;i.uniform4fv(this.addr,e),nn(t,e)}}function Rx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(tn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,n))return;sd.set(n),i.uniformMatrix2fv(this.addr,!1,sd),nn(t,n)}}function Ix(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(tn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,n))return;id.set(n),i.uniformMatrix3fv(this.addr,!1,id),nn(t,n)}}function Px(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(tn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,n))return;nd.set(n),i.uniformMatrix4fv(this.addr,!1,nd),nn(t,n)}}function Lx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Dx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;i.uniform2iv(this.addr,e),nn(t,e)}}function Nx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(tn(t,e))return;i.uniform3iv(this.addr,e),nn(t,e)}}function Ux(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;i.uniform4iv(this.addr,e),nn(t,e)}}function Fx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Ox(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;i.uniform2uiv(this.addr,e),nn(t,e)}}function zx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(tn(t,e))return;i.uniform3uiv(this.addr,e),nn(t,e)}}function Bx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;i.uniform4uiv(this.addr,e),nn(t,e)}}function Gl(i){return i.version===0&&(i.compareFunction=oh,i.needsUpdate=!0),i}function kx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Gl(bd):r=Md,t.setTexture2D(e||r,s)}function Gx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Td,s)}function Vx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Gl(Sd):r=Ad,t.setTextureCube(e||r,s)}function Hx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||wd,s)}function Wx(i){switch(i){case 5126:return Tx;case 35664:return Ax;case 35665:return Ex;case 35666:return Cx;case 35674:return Rx;case 35675:return Ix;case 35676:return Px;case 5124:case 35670:return Lx;case 35667:case 35671:return Dx;case 35668:case 35672:return Nx;case 35669:case 35673:return Ux;case 5125:return Fx;case 36294:return Ox;case 36295:return zx;case 36296:return Bx;case 35678:case 36198:case 36298:case 36306:case 35682:return kx;case 35679:case 36299:case 36307:return Gx;case 35680:case 36300:case 36308:case 36293:return Vx;case 36289:case 36303:case 36311:case 36292:return Hx}}function Xx(i,e){i.uniform1fv(this.addr,e)}function qx(i,e){let t=zr(e,this.size,2);i.uniform2fv(this.addr,t)}function Yx(i,e){let t=zr(e,this.size,3);i.uniform3fv(this.addr,t)}function Zx(i,e){let t=zr(e,this.size,4);i.uniform4fv(this.addr,t)}function Jx(i,e){let t=zr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Kx(i,e){let t=zr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function $x(i,e){let t=zr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function jx(i,e){i.uniform1iv(this.addr,e)}function Qx(i,e){i.uniform2iv(this.addr,e)}function e_(i,e){i.uniform3iv(this.addr,e)}function t_(i,e){i.uniform4iv(this.addr,e)}function n_(i,e){i.uniform1uiv(this.addr,e)}function i_(i,e){i.uniform2uiv(this.addr,e)}function s_(i,e){i.uniform3uiv(this.addr,e)}function r_(i,e){i.uniform4uiv(this.addr,e)}function o_(i,e,t){let n=this.cache,s=e.length,r=kl(t,s);tn(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Gl(bd):o=Md;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function a_(i,e,t){let n=this.cache,s=e.length,r=kl(t,s);tn(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Td,r[o])}function l_(i,e,t){let n=this.cache,s=e.length,r=kl(t,s);tn(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Gl(Sd):o=Ad;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function c_(i,e,t){let n=this.cache,s=e.length,r=kl(t,s);tn(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||wd,r[o])}function h_(i){switch(i){case 5126:return Xx;case 35664:return qx;case 35665:return Yx;case 35666:return Zx;case 35674:return Jx;case 35675:return Kx;case 35676:return $x;case 5124:case 35670:return jx;case 35667:case 35671:return Qx;case 35668:case 35672:return e_;case 35669:case 35673:return t_;case 5125:return n_;case 36294:return i_;case 36295:return s_;case 36296:return r_;case 35678:case 36198:case 36298:case 36306:case 35682:return o_;case 35679:case 36299:case 36307:return a_;case 35680:case 36300:case 36308:case 36293:return l_;case 36289:case 36303:case 36311:case 36292:return c_}}var Mh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Wx(t.type)}},bh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=h_(t.type)}},Sh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},yh=/(\w+)(\])?(\[|\.)?/g;function rd(i,e){i.seq.push(e),i.map[e.id]=e}function u_(i,e,t){let n=i.name,s=n.length;for(yh.lastIndex=0;;){let r=yh.exec(n),o=yh.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){rd(t,l===void 0?new Mh(a,i,e):new bh(a,i,e));break}else{let p=t.map[a];p===void 0&&(p=new Sh(a),rd(t,p)),t=p}}}var Or=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),c=e.getUniformLocation(t,a.name);u_(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function od(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var f_=37297,d_=0;function p_(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var ad=new je;function m_(i){dt._getMatrix(ad,dt.workingColorSpace,i);let e=`mat3( ${ad.elements.map(t=>t.toFixed(4))} )`;switch(dt.getTransfer(i)){case Qr:return[e,"LinearTransferOETF"];case wt:return[e,"sRGBTransferOETF"];default:return Je("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function ld(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+p_(i.getShaderSource(e),a)}else return r}function g_(i,e){let t=m_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var x_={[Wc]:"Linear",[Xc]:"Reinhard",[qc]:"Cineon",[Yc]:"ACESFilmic",[Jc]:"AgX",[Kc]:"Neutral",[Zc]:"Custom"};function __(i,e){let t=x_[e];return t===void 0?(Je("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ol=new W;function y_(){dt.getLuminanceCoefficients(Ol);let i=Ol.x.toFixed(4),e=Ol.y.toFixed(4),t=Ol.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function v_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Co).join(`
`)}function M_(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function b_(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Co(i){return i!==""}function cd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function hd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var S_=/^[ \t]*#include +<([\w\d./]+)>/gm;function wh(i){return i.replace(S_,w_)}function w_(i,e){let t=ot[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return wh(t)}var T_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ud(i){return i.replace(T_,A_)}function A_(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function fd(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var E_={[Ns]:"SHADOWMAP_TYPE_PCF",[Lr]:"SHADOWMAP_TYPE_VSM"};function C_(i){return E_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var R_={[Nr]:"ENVMAP_MODE_REFRACTION"};function I_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":R_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var P_={[Ja]:"ENVMAP_BLENDING_MULTIPLY",[Rf]:"ENVMAP_BLENDING_MIX",[If]:"ENVMAP_BLENDING_ADD"};function L_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":P_[i.combine]||"ENVMAP_BLENDING_NONE"}function D_(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=C_(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=I_(t),p=L_(t),h=v_(t),m=M_(r),_=s.createProgram(),v,d,f=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Co).join(`
`),v.length>0&&(v+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Co).join(`
`),d.length>0&&(d+=`
`)):(v=[fd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Co).join(`
`),d=[fd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+p:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==yi?"#define TONE_MAPPING":"",t.toneMapping!==yi?ot.tonemapping_pars_fragment:"",t.toneMapping!==yi?__("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ot.colorspace_pars_fragment,g_("linearToOutputTexel",t.outputColorSpace),y_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Co).join(`
`)),o=wh(o),o=cd(o,t),o=hd(o,t),a=wh(a),a=cd(a,t),a=hd(a,t),o=ud(o),a=ud(a),t.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,v=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,d=["#define varying in",t.glslVersion===ah?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ah?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let g=f+v+o,M=f+d+a,y=od(s,s.VERTEX_SHADER,g),b=od(s,s.FRAGMENT_SHADER,M);s.attachShader(_,y),s.attachShader(_,b),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function w(I){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(_)||"",L=s.getShaderInfoLog(y)||"",D=s.getShaderInfoLog(b)||"",P=N.trim(),B=L.trim(),V=D.trim(),C=!0,J=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(C=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,y,b);else{let F=ld(s,y,"vertex"),j=ld(s,b,"fragment");$e("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+P+`
`+F+`
`+j)}else P!==""?Je("WebGLProgram: Program Info Log:",P):(B===""||V==="")&&(J=!1);J&&(I.diagnostics={runnable:C,programLog:P,vertexShader:{log:B,prefix:v},fragmentShader:{log:V,prefix:d}})}s.deleteShader(y),s.deleteShader(b),x=new Or(s,_),S=b_(s,_)}let x;this.getUniforms=function(){return x===void 0&&w(this),x};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(_,f_)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=d_++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=y,this.fragmentShader=b,this}var N_=0,Th=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Ah(e),t.set(e,n)),n}},Ah=class{constructor(e){this.id=N_++,this.code=e,this.usedTimes=0}};function U_(i){return i===us||i===wo||i===To}function F_(i,e,t,n,s,r){let o=new to,a=new Th,c=new Set,l=[],u=new Map,p=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(x){return c.add(x),x===0?"uv":`uv${x}`}function _(x,S,R,I,N,L){let D=I.fog,P=N.geometry,B=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?I.environment:null,V=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,C=e.get(x.envMap||B,V),J=h[x.type],F=n.precision;x.precision!==null&&(F=n.getMaxPrecision(x.precision),F!==x.precision&&Je("WebGLProgram.getParameters:",x.precision,"not supported, using",F,"instead."));let j=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,oe=j!==void 0?j.length:0,fe=0;P.morphAttributes.position!==void 0&&(fe=1),P.morphAttributes.normal!==void 0&&(fe=2),P.morphAttributes.color!==void 0&&(fe=3);let De,ne,ve,Re;if(J){let Ae=Mi[J];De=Ae.vertexShader,ne=Ae.fragmentShader}else{De=x.vertexShader,ne=x.fragmentShader;let Ae=a.getVertexShaderStage(x),At=a.getFragmentShaderStage(x);a.update(x,Ae,At),ve=Ae.id,Re=At.id}let Fe=i.getRenderTarget(),pe=i.state.buffers.depth.getReversed(),Ye=N.isInstancedMesh===!0,Dt=N.isBatchedMesh===!0,He=!!x.map,ee=!!x.matcap,X=!!C,K=X&&C.isPMREMTexture===!0,ge=!!x.aoMap,le=!!x.lightMap,bt=!!x.bumpMap&&x.wireframe===!1,vt=!!x.normalMap,Oe=!!x.displacementMap,St=!!x.emissiveMap,Gt=!!x.metalnessMap,yn=!!x.roughnessMap,on=x.anisotropy>0,G=x.clearcoat>0,jt=x.diffuseRoughness>0,xt=x.dispersion>0,Pt=x.retroreflectivity>0,Me=x.iridescence>0,zt=x.sheen>0,ze=x.transmission>0,Y=on&&!!x.anisotropyMap,E=G&&!!x.clearcoatMap,T=G&&!!x.clearcoatNormalMap,H=G&&!!x.clearcoatRoughnessMap,ce=jt&&!!x.diffuseRoughnessMap,Q=Me&&!!x.iridescenceMap,ue=Me&&!!x.iridescenceThicknessMap,ye=zt&&!!x.sheenColorMap,re=zt&&!!x.sheenRoughnessMap,se=!!x.specularMap,me=!!x.specularColorMap,U=!!x.specularIntensityMap,ae=ze&&!!x.transmissionMap,ie=ze&&!!x.thicknessMap,Se=!!x.gradientMap,xe=!!x.alphaMap,be=x.alphaTest>0,Ge=!!x.alphaHash,rt=!!x.extensions,de=yi;x.toneMapped&&(Fe===null||Fe.isXRRenderTarget===!0)&&(de=i.toneMapping);let We=K?C.isCompressedCubeTexture?C.image[0].mipmaps:C.mipmaps:null,tt={shaderID:J,shaderType:x.type,shaderName:x.name,vertexShader:De,fragmentShader:ne,defines:x.defines,customVertexShaderID:ve,customFragmentShaderID:Re,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:F,batching:Dt,batchingColor:Dt&&N._colorsTexture!==null,instancing:Ye,instancingColor:Ye&&N.instanceColor!==null,instancingMorph:Ye&&N.morphTexture!==null,outputColorSpace:Fe===null?i.outputColorSpace:Fe.isXRRenderTarget===!0?Fe.texture.colorSpace:dt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:He,matcap:ee,envMap:X,envMapMode:X&&C.mapping,envMapPMREM:K,envMapMaxLod:K?We.length-1:null,envMapSize:K?We[0].width:null,aoMap:ge,lightMap:le,bumpMap:bt,normalMap:vt,displacementMap:Oe,emissiveMap:St,normalMapObjectSpace:vt&&x.normalMapType===Df,normalMapTangentSpace:vt&&x.normalMapType===Ul,packedNormalMap:vt&&x.normalMapType===Ul&&U_(x.normalMap.format),metalnessMap:Gt,roughnessMap:yn,anisotropy:on,anisotropyMap:Y,clearcoat:G,clearcoatMap:E,clearcoatNormalMap:T,clearcoatRoughnessMap:H,diffuseRoughness:jt,diffuseRoughnessMap:ce,dispersion:xt,retroreflection:Pt,iridescence:Me,iridescenceMap:Q,iridescenceThicknessMap:ue,sheen:zt,sheenColorMap:ye,sheenRoughnessMap:re,specularMap:se,specularColorMap:me,specularIntensityMap:U,transmission:ze,transmissionMap:ae,thicknessMap:ie,gradientMap:Se,opaque:x.transparent===!1&&x.blending===Dr&&x.alphaToCoverage===!1,alphaMap:xe,alphaTest:be,alphaHash:Ge,combine:x.combine,mapUv:He&&m(x.map.channel),aoMapUv:ge&&m(x.aoMap.channel),lightMapUv:le&&m(x.lightMap.channel),bumpMapUv:bt&&m(x.bumpMap.channel),normalMapUv:vt&&m(x.normalMap.channel),displacementMapUv:Oe&&m(x.displacementMap.channel),emissiveMapUv:St&&m(x.emissiveMap.channel),metalnessMapUv:Gt&&m(x.metalnessMap.channel),roughnessMapUv:yn&&m(x.roughnessMap.channel),anisotropyMapUv:Y&&m(x.anisotropyMap.channel),clearcoatMapUv:E&&m(x.clearcoatMap.channel),clearcoatNormalMapUv:T&&m(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&m(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ce&&m(x.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&m(x.iridescenceMap.channel),iridescenceThicknessMapUv:ue&&m(x.iridescenceThicknessMap.channel),sheenColorMapUv:ye&&m(x.sheenColorMap.channel),sheenRoughnessMapUv:re&&m(x.sheenRoughnessMap.channel),specularMapUv:se&&m(x.specularMap.channel),specularColorMapUv:me&&m(x.specularColorMap.channel),specularIntensityMapUv:U&&m(x.specularIntensityMap.channel),transmissionMapUv:ae&&m(x.transmissionMap.channel),thicknessMapUv:ie&&m(x.thicknessMap.channel),alphaMapUv:xe&&m(x.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(vt||on),vertexNormals:!!P.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!P.attributes.uv&&(He||xe),fog:!!D,useFog:x.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||P.attributes.normal===void 0&&vt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:pe,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:oe,morphTextureStride:fe,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:L.filter(Ae=>Ae.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:de,decodeVideoTexture:He&&x.map.isVideoTexture===!0&&dt.getTransfer(x.map.colorSpace)===wt,decodeVideoTextureEmissive:St&&x.emissiveMap.isVideoTexture===!0&&dt.getTransfer(x.emissiveMap.colorSpace)===wt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===_n,flipSided:x.side===xn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:rt&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(rt&&x.extensions.multiDraw===!0||Dt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return tt.vertexUv1s=c.has(1),tt.vertexUv2s=c.has(2),tt.vertexUv3s=c.has(3),c.clear(),tt}function v(x){let S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(let R in x.defines)S.push(R),S.push(x.defines[R]);return x.isRawShaderMaterial===!1&&(d(S,x),f(S,x),S.push(i.outputColorSpace)),S.push(x.customProgramCacheKey),S.join()}function d(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapPMREM),x.push(S.envMapMaxLod),x.push(S.envMapSize),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.diffuseRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.numSunLights),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numSunLightShadows),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbes),x.push(S.numLightProbeGrids),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function f(x,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function g(x){let S=h[x.type],R;if(S){let I=Mi[S];R=Yf.clone(I.uniforms)}else R=x.uniforms;return R}function M(x,S){let R=u.get(S);return R!==void 0?++R.usedTimes:(R=new D_(i,S,x,s),l.push(R),u.set(S,R)),R}function y(x){if(--x.usedTimes===0){let S=l.indexOf(x);l[S]=l[l.length-1],l.pop(),u.delete(x.cacheKey),x.destroy()}}function b(x){a.remove(x)}function w(){a.dispose()}return{getParameters:_,getProgramCacheKey:v,getUniforms:g,acquireProgram:M,releaseProgram:y,releaseShaderCache:b,programs:l,dispose:w}}function O_(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function z_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function dd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function pd(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(h){let m=0;return h.isInstancedMesh&&(m+=2),h.isSkinnedMesh&&(m+=1),m}function a(h,m,_,v,d,f){let g=i[e];return g===void 0?(g={id:h.id,object:h,geometry:m,material:_,materialVariant:o(h),groupOrder:v,renderOrder:h.renderOrder,z:d,group:f},i[e]=g):(g.id=h.id,g.object=h,g.geometry=m,g.material=_,g.materialVariant=o(h),g.groupOrder=v,g.renderOrder=h.renderOrder,g.z=d,g.group=f),e++,g}function c(h,m,_,v,d,f,g){g.reversedDepth===!0&&(d=-d);let M=a(h,m,_,v,d,f);_.transmission>0?n.push(M):_.transparent===!0?s.push(M):t.push(M)}function l(h,m,_,v,d,f){let g=a(h,m,_,v,d,f);_.transmission>0?n.unshift(g):_.transparent===!0?s.unshift(g):t.unshift(g)}function u(h,m){t.length>1&&t.sort(h||z_),n.length>1&&n.sort(m||dd),s.length>1&&s.sort(m||dd)}function p(){for(let h=e,m=i.length;h<m;h++){let _=i[h];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:p,sort:u}}function B_(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new pd,i.set(n,[o])):s>=r.length?(o=new pd,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function k_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new W,color:new Ke};break;case"SpotLight":t={position:new W,direction:new W,color:new Ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new W,color:new Ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new W,skyColor:new Ke,groundColor:new Ke};break;case"RectAreaLight":t={color:new Ke,position:new W,halfWidth:new W,halfHeight:new W};break}return i[e.id]=t,t}}}function G_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var V_=0;function H_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function W_(i){let e=new k_,t=G_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new W);let s=new W,r=new Rt,o=new Rt;function a(l){let u=0,p=0,h=0;for(let L=0;L<9;L++)n.probe[L].set(0,0,0);let m=0,_=0,v=0,d=0,f=0,g=0,M=0,y=0,b=0,w=0,x=0,S=0,R=0,I=0;l.sort(H_);for(let L=0,D=l.length;L<D;L++){let P=l[L],B=P.color,V=P.intensity,C=P.distance,J=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===us?J=P.shadow.map.texture:J=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)u+=B.r*V,p+=B.g*V,h+=B.b*V;else if(P.isLightProbe){for(let F=0;F<9;F++)n.probe[F].addScaledVector(P.sh.coefficients[F],V);I++}else if(P.isSunLight){let F=e.get(P);if(F.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let j=P.shadow,oe=t.get(P);oe.shadowIntensity=j.intensity,oe.shadowBias=j.bias,oe.shadowNormalBias=j.normalBias,oe.shadowRadius=j.radius,oe.shadowMapSize.copy(j.mapSize).multiply(j.getFrameExtents()),n.sunShadow[_]=oe,n.sunShadowMap[_]=J;let fe=j.getViewportCount();for(let De=0;De<fe;De++)n.sunShadowMatrix[v+De]=j.getMatrix(De),n.sunShadowCascade[v+De]=j._cascadeData[De];v+=fe,_++}n.sun[m]=F,m++}else if(P.isDirectionalLight){let F=e.get(P);if(F.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let j=P.shadow,oe=t.get(P);oe.shadowIntensity=j.intensity,oe.shadowBias=j.bias,oe.shadowNormalBias=j.normalBias,oe.shadowRadius=j.radius,oe.shadowMapSize=j.mapSize,n.directionalShadow[d]=oe,n.directionalShadowMap[d]=J,n.directionalShadowMatrix[d]=P.shadow.matrix,b++}n.directional[d]=F,d++}else if(P.isSpotLight){let F=e.get(P);F.position.setFromMatrixPosition(P.matrixWorld),F.color.copy(B).multiplyScalar(V),F.distance=C,F.coneCos=Math.cos(P.angle),F.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),F.decay=P.decay,n.spot[g]=F;let j=P.shadow;if(P.map&&(n.spotLightMap[S]=P.map,S++,j.updateMatrices(P),P.castShadow&&R++),n.spotLightMatrix[g]=j.matrix,P.castShadow){let oe=t.get(P);oe.shadowIntensity=j.intensity,oe.shadowBias=j.bias,oe.shadowNormalBias=j.normalBias,oe.shadowRadius=j.radius,oe.shadowMapSize=j.mapSize,n.spotShadow[g]=oe,n.spotShadowMap[g]=J,x++}g++}else if(P.isRectAreaLight){let F=e.get(P);F.color.copy(B).multiplyScalar(V),F.halfWidth.set(P.width*.5,0,0),F.halfHeight.set(0,P.height*.5,0),n.rectArea[M]=F,M++}else if(P.isPointLight){let F=e.get(P);if(F.color.copy(P.color).multiplyScalar(P.intensity),F.distance=P.distance,F.decay=P.decay,P.castShadow){let j=P.shadow,oe=t.get(P);oe.shadowIntensity=j.intensity,oe.shadowBias=j.bias,oe.shadowNormalBias=j.normalBias,oe.shadowRadius=j.radius,oe.shadowMapSize=j.mapSize,oe.shadowCameraNear=j.camera.near,oe.shadowCameraFar=j.camera.far,n.pointShadow[f]=oe,n.pointShadowMap[f]=J,n.pointShadowMatrix[f]=P.shadow.matrix,w++}n.point[f]=F,f++}else if(P.isHemisphereLight){let F=e.get(P);F.skyColor.copy(P.color).multiplyScalar(V),F.groundColor.copy(P.groundColor).multiplyScalar(V),n.hemi[y]=F,y++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ee.LTC_FLOAT_1,n.rectAreaLTC2=Ee.LTC_FLOAT_2):(n.rectAreaLTC1=Ee.LTC_HALF_1,n.rectAreaLTC2=Ee.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=p,n.ambient[2]=h;let N=n.hash;(N.sunLength!==m||N.directionalLength!==d||N.pointLength!==f||N.spotLength!==g||N.rectAreaLength!==M||N.hemiLength!==y||N.numSunShadows!==_||N.numDirectionalShadows!==b||N.numPointShadows!==w||N.numSpotShadows!==x||N.numSpotMaps!==S||N.numLightProbes!==I)&&(n.sun.length=m,n.directional.length=d,n.spot.length=g,n.rectArea.length=M,n.point.length=f,n.hemi.length=y,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+S-R,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=I,N.sunLength=m,N.directionalLength=d,N.pointLength=f,N.spotLength=g,N.rectAreaLength=M,N.hemiLength=y,N.numSunShadows=_,N.numDirectionalShadows=b,N.numPointShadows=w,N.numSpotShadows=x,N.numSpotMaps=S,N.numLightProbes=I,n.version=V_++)}function c(l,u){let p=0,h=0,m=0,_=0,v=0,d=0,f=u.matrixWorldInverse;for(let g=0,M=l.length;g<M;g++){let y=l[g];if(y.isSunLight){let b=n.sun[p];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(f),p++}else if(y.isDirectionalLight){let b=n.directional[h];b.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(f),h++}else if(y.isSpotLight){let b=n.spot[_];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(f),b.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(f),_++}else if(y.isRectAreaLight){let b=n.rectArea[v];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(f),o.identity(),r.copy(y.matrixWorld),r.premultiply(f),o.extractRotation(r),b.halfWidth.set(y.width*.5,0,0),b.halfHeight.set(0,y.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),v++}else if(y.isPointLight){let b=n.point[m];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(f),m++}else if(y.isHemisphereLight){let b=n.hemi[d];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(f),d++}}}return{setup:a,setupView:c,state:n}}function md(i){let e=new W_(i),t=[],n=[],s=[];function r(p){u.camera=p,t.length=0,n.length=0,s.length=0}function o(p){p.isLightProbeGrid?s.push(p):t.push(p)}function a(p){n.push(p)}function c(){e.setup(t),s.sort((p,h)=>p.priority-h.priority||p.id-h.id)}function l(p){e.setupView(t,p)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function X_(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new md(i),e.set(s,[a])):r>=o.length?(a=new md(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var q_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Y_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Z_=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],J_=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],gd=new Rt,Eo=new W,vh=new W;function K_(i,e,t){let n=new rs,s=new nt,r=new nt,o=new Ot,a=new Ua,c=new Fa,l={},u=t.maxTextureSize,p={[hs]:xn,[xn]:hs,[_n]:_n},h=new zn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new nt},radius:{value:4}},vertexShader:q_,fragmentShader:Y_}),m=h.clone();m.defines.HORIZONTAL_PASS=1;let _=new Vt;_.setAttribute("position",new en(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Ut(_,h),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ns;let f=this.type;this.render=function(w,x,S){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||w.length===0)return;this.type===hf&&(Je("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ns);let R=i.getRenderTarget(),I=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),L=i.state;L.setBlending(Us),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let D=f!==this.type;D&&x.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(B=>B.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,B=w.length;P<B;P++){let V=w[P],C=V.shadow;if(C===void 0){Je("WebGLShadowMap:",V,"has no shadow.");continue}if(C.autoUpdate===!1&&C.needsUpdate===!1)continue;s.copy(C.mapSize);let J=C.getFrameExtents();s.multiply(J),r.copy(C.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/J.x),s.x=r.x*J.x,C.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/J.y),s.y=r.y*J.y,C.mapSize.y=r.y));let F=i.state.buffers.depth.getReversed();if(C.camera._reversedDepth=F,C.map===null||D===!0){if(C.map!==null&&(C.map.depthTexture!==null&&(C.map.depthTexture.dispose(),C.map.depthTexture=null),C.map.dispose()),this.type===Lr){if(V.isPointLight){Je("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}C.map=new Ln(s.x,s.y,{format:us,type:li,minFilter:gn,magFilter:gn,generateMipmaps:!1}),C.map.texture.name=V.name+".shadowMap",C.map.depthTexture=new Bi(s.x,s.y,$n),C.map.depthTexture.name=V.name+".shadowMapDepth",C.map.depthTexture.format=Ui,C.map.depthTexture.compareFunction=null,C.map.depthTexture.minFilter=un,C.map.depthTexture.magFilter=un}else V.isPointLight?(C.map=new Ro(s.x),C.map.depthTexture=new ao(s.x,ai)):(C.map=new Ln(s.x,s.y),C.map.depthTexture=new Bi(s.x,s.y,ai)),C.map.depthTexture.name=V.name+".shadowMap",C.map.depthTexture.format=Ui,this.type===Ns?(C.map.depthTexture.compareFunction=F?rh:sh,C.map.depthTexture.minFilter=gn,C.map.depthTexture.magFilter=gn):(C.map.depthTexture.compareFunction=null,C.map.depthTexture.minFilter=un,C.map.depthTexture.magFilter=un);C.camera.updateProjectionMatrix()}C.map.isWebGLCubeRenderTarget!==!0&&(C.map.width!==s.x||C.map.height!==s.y)&&C.map.setSize(s.x,s.y);let j=C.map.isWebGLCubeRenderTarget?6:C.getViewportCount();V.isPointLight!==!0&&C.updateMatrices(V,S);let oe=(C.camera.layers.mask&4294967294)!==0?C.camera.layers:S.layers;for(let fe=0;fe<j;fe++){let De=C.getCamera(fe);if(V.isPointLight){let ne=C.camera,ve=C.matrix,Re=V.distance||ne.far;Re!==ne.far&&(ne.far=Re,ne.updateProjectionMatrix()),Eo.setFromMatrixPosition(V.matrixWorld),ne.position.copy(Eo),vh.copy(ne.position),vh.add(Z_[fe]),ne.up.copy(J_[fe]),ne.lookAt(vh),ne.updateMatrixWorld(),ve.makeTranslation(-Eo.x,-Eo.y,-Eo.z),gd.multiplyMatrices(ne.projectionMatrix,ne.matrixWorldInverse),C._frustum.setFromProjectionMatrix(gd,ne.coordinateSystem,ne.reversedDepth)}if(C.map.isWebGLCubeRenderTarget)i.setRenderTarget(C.map,fe),i.clear();else{fe===0&&(i.setRenderTarget(C.map),i.clear());let ne=C.getViewport(fe);o.set(r.x*ne.x,r.y*ne.y,r.x*ne.z,r.y*ne.w),L.viewport(o)}n=C.getFrustum(fe),y(x,S,De,V,oe,this.type)}C.isPointLightShadow!==!0&&this.type===Lr&&g(C,S),C.needsUpdate=!1}f=this.type,d.needsUpdate=!1,i.setRenderTarget(R,I,N)};function g(w,x){let S=e.update(v);h.defines.VSM_SAMPLES!==w.blurSamples&&(h.defines.VSM_SAMPLES=w.blurSamples,m.defines.VSM_SAMPLES=w.blurSamples,h.needsUpdate=!0,m.needsUpdate=!0),w.mapPass===null?w.mapPass=new Ln(s.x,s.y,{format:us,type:li}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),h.uniforms.shadow_pass.value=w.map.depthTexture,h.uniforms.resolution.value.set(w.map.width,w.map.height),h.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(x,null,S,h,v,null),m.uniforms.shadow_pass.value=w.mapPass.texture,m.uniforms.resolution.value.set(w.map.width,w.map.height),m.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(x,null,S,m,v,null)}function M(w,x,S,R){let I=null,N=S.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(N!==void 0)I=N;else if(I=S.isPointLight===!0?c:a,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let L=I.uuid,D=x.uuid,P=l[L];P===void 0&&(P={},l[L]=P);let B=P[D];B===void 0&&(B=I.clone(),P[D]=B,x.addEventListener("dispose",b)),I=B}if(I.visible=x.visible,I.wireframe=x.wireframe,R===Lr?I.side=x.shadowSide!==null?x.shadowSide:x.side:I.side=x.shadowSide!==null?x.shadowSide:p[x.side],I.alphaMap=x.alphaMap,I.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,I.map=x.map,I.clipShadows=x.clipShadows,I.clippingPlanes=x.clippingPlanes,I.clipIntersection=x.clipIntersection,I.displacementMap=x.displacementMap,I.displacementScale=x.displacementScale,I.displacementBias=x.displacementBias,I.wireframeLinewidth=x.wireframeLinewidth,I.linewidth=x.linewidth,S.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let L=i.properties.get(I);L.light=S}return I}function y(w,x,S,R,I,N){if(w.visible===!1)return;if(w.layers.test(I)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&N===Lr)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,w.matrixWorld);let P=e.update(w),B=w.material;if(Array.isArray(B)){let V=P.groups;for(let C=0,J=V.length;C<J;C++){let F=V[C],j=B[F.materialIndex];if(j&&j.visible){let oe=M(w,j,R,N);w.onBeforeShadow(i,w,x,S,P,oe,F),i.renderBufferDirect(S,null,P,oe,w,F),w.onAfterShadow(i,w,x,S,P,oe,F)}}}else if(B.visible){let V=M(w,B,R,N);w.onBeforeShadow(i,w,x,S,P,V,null),i.renderBufferDirect(S,null,P,V,w,null),w.onAfterShadow(i,w,x,S,P,V,null)}}let D=w.children;for(let P=0,B=D.length;P<B;P++)y(D[P],x,S,R,I,N)}function b(w){w.target.removeEventListener("dispose",b);for(let S in l){let R=l[S],I=w.target.uuid;I in R&&(R[I].dispose(),delete R[I])}}}function $_(i,e){function t(){let U=!1,ae=new Ot,ie=null,Se=new Ot(0,0,0,0);return{setMask:function(xe){ie!==xe&&!U&&(i.colorMask(xe,xe,xe,xe),ie=xe)},setLocked:function(xe){U=xe},setClear:function(xe,be,Ge,rt,de){de===!0&&(xe*=rt,be*=rt,Ge*=rt),ae.set(xe,be,Ge,rt),Se.equals(ae)===!1&&(i.clearColor(xe,be,Ge,rt),Se.copy(ae))},reset:function(){U=!1,ie=null,Se.set(-1,0,0,0)}}}function n(){let U=!1,ae=!1,ie=null,Se=null,xe=null;return{setReversed:function(be){if(ae!==be){let Ge=e.get("EXT_clip_control");be?Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.ZERO_TO_ONE_EXT):Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.NEGATIVE_ONE_TO_ONE_EXT),ae=be;let rt=xe;xe=null,this.setClear(rt)}},getReversed:function(){return ae},setTest:function(be){be?pe(i.DEPTH_TEST):Ye(i.DEPTH_TEST)},setMask:function(be){ie!==be&&!U&&(i.depthMask(be),ie=be)},setFunc:function(be){if(ae&&(be=Wf[be]),Se!==be){switch(be){case va:i.depthFunc(i.NEVER);break;case Ma:i.depthFunc(i.ALWAYS);break;case ba:i.depthFunc(i.LESS);break;case pr:i.depthFunc(i.LEQUAL);break;case Sa:i.depthFunc(i.EQUAL);break;case wa:i.depthFunc(i.GEQUAL);break;case Ta:i.depthFunc(i.GREATER);break;case Aa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Se=be}},setLocked:function(be){U=be},setClear:function(be){xe!==be&&(xe=be,ae&&(be=1-be),i.clearDepth(be))},reset:function(){U=!1,ie=null,Se=null,xe=null,ae=!1}}}function s(){let U=!1,ae=null,ie=null,Se=null,xe=null,be=null,Ge=null,rt=null,de=null;return{setTest:function(We){U||(We?pe(i.STENCIL_TEST):Ye(i.STENCIL_TEST))},setMask:function(We){ae!==We&&!U&&(i.stencilMask(We),ae=We)},setFunc:function(We,tt,Ae){(ie!==We||Se!==tt||xe!==Ae)&&(i.stencilFunc(We,tt,Ae),ie=We,Se=tt,xe=Ae)},setOp:function(We,tt,Ae){(be!==We||Ge!==tt||rt!==Ae)&&(i.stencilOp(We,tt,Ae),be=We,Ge=tt,rt=Ae)},setLocked:function(We){U=We},setClear:function(We){de!==We&&(i.clearStencil(We),de=We)},reset:function(){U=!1,ae=null,ie=null,Se=null,xe=null,be=null,Ge=null,rt=null,de=null}}}let r=new t,o=new n,a=new s,c={},l=new WeakMap,u={},p={},h={},m=new WeakMap,_=[],v=null,d=!1,f=null,g=null,M=null,y=null,b=null,w=null,x=null,S=new Ke(0,0,0),R=0,I=!1,N=null,L=null,D=null,P=null,B=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),C=!1,J=0,F=i.getParameter(i.VERSION);F.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(F)[1]),C=J>=1):F.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),C=J>=2);let j=null,oe={},fe=i.getParameter(i.SCISSOR_BOX),De=i.getParameter(i.VIEWPORT),ne=new Ot().fromArray(fe),ve=new Ot().fromArray(De);function Re(U,ae,ie,Se){let xe=new Uint8Array(4),be=i.createTexture();i.bindTexture(U,be),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ge=0;Ge<ie;Ge++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(ae,0,i.RGBA,1,1,Se,0,i.RGBA,i.UNSIGNED_BYTE,xe):i.texImage2D(ae+Ge,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,xe);return be}let Fe={};Fe[i.TEXTURE_2D]=Re(i.TEXTURE_2D,i.TEXTURE_2D,1),Fe[i.TEXTURE_CUBE_MAP]=Re(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Fe[i.TEXTURE_2D_ARRAY]=Re(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Fe[i.TEXTURE_3D]=Re(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),pe(i.DEPTH_TEST),o.setFunc(pr),bt(!1),vt(Bc),pe(i.CULL_FACE),ge(Us);function pe(U){u[U]!==!0&&(i.enable(U),u[U]=!0)}function Ye(U){u[U]!==!1&&(i.disable(U),u[U]=!1)}function Dt(U,ae){return h[U]!==ae?(i.bindFramebuffer(U,ae),h[U]=ae,U===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=ae),U===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=ae),!0):!1}function He(U,ae){let ie=_,Se=!1;if(U){ie=m.get(ae),ie===void 0&&(ie=[],m.set(ae,ie));let xe=U.textures;if(ie.length!==xe.length||ie[0]!==i.COLOR_ATTACHMENT0){for(let be=0,Ge=xe.length;be<Ge;be++)ie[be]=i.COLOR_ATTACHMENT0+be;ie.length=xe.length,Se=!0}}else ie[0]!==i.BACK&&(ie[0]=i.BACK,Se=!0);Se&&i.drawBuffers(ie)}function ee(U){return v!==U?(i.useProgram(U),v=U,!0):!1}let X={[Fs]:i.FUNC_ADD,[ff]:i.FUNC_SUBTRACT,[df]:i.FUNC_REVERSE_SUBTRACT};X[pf]=i.MIN,X[mf]=i.MAX;let K={[gf]:i.ZERO,[xf]:i.ONE,[_f]:i.SRC_COLOR,[Vc]:i.SRC_ALPHA,[wf]:i.SRC_ALPHA_SATURATE,[bf]:i.DST_COLOR,[vf]:i.DST_ALPHA,[yf]:i.ONE_MINUS_SRC_COLOR,[Hc]:i.ONE_MINUS_SRC_ALPHA,[Sf]:i.ONE_MINUS_DST_COLOR,[Mf]:i.ONE_MINUS_DST_ALPHA,[Tf]:i.CONSTANT_COLOR,[Af]:i.ONE_MINUS_CONSTANT_COLOR,[Ef]:i.CONSTANT_ALPHA,[Cf]:i.ONE_MINUS_CONSTANT_ALPHA};function ge(U,ae,ie,Se,xe,be,Ge,rt,de,We){if(U===Us){d===!0&&(Ye(i.BLEND),d=!1);return}if(d===!1&&(pe(i.BLEND),d=!0),U!==uf){if(U!==f||We!==I){if((g!==Fs||b!==Fs)&&(i.blendEquation(i.FUNC_ADD),g=Fs,b=Fs),We)switch(U){case Dr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _o:i.blendFunc(i.ONE,i.ONE);break;case kc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Gc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:$e("WebGLState: Invalid blending: ",U);break}else switch(U){case Dr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _o:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case kc:$e("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Gc:$e("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:$e("WebGLState: Invalid blending: ",U);break}M=null,y=null,w=null,x=null,S.set(0,0,0),R=0,f=U,I=We}return}xe=xe||ae,be=be||ie,Ge=Ge||Se,(ae!==g||xe!==b)&&(i.blendEquationSeparate(X[ae],X[xe]),g=ae,b=xe),(ie!==M||Se!==y||be!==w||Ge!==x)&&(i.blendFuncSeparate(K[ie],K[Se],K[be],K[Ge]),M=ie,y=Se,w=be,x=Ge),(rt.equals(S)===!1||de!==R)&&(i.blendColor(rt.r,rt.g,rt.b,de),S.copy(rt),R=de),f=U,I=!1}function le(U,ae){U.side===_n?Ye(i.CULL_FACE):pe(i.CULL_FACE);let ie=U.side===xn;ae&&(ie=!ie),bt(ie),U.blending===Dr&&U.transparent===!1?ge(Us):ge(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);let Se=U.stencilWrite;a.setTest(Se),Se&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),St(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?pe(i.SAMPLE_ALPHA_TO_COVERAGE):Ye(i.SAMPLE_ALPHA_TO_COVERAGE)}function bt(U){N!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),N=U)}function vt(U){U!==lf?(pe(i.CULL_FACE),U!==L&&(U===Bc?i.cullFace(i.BACK):U===cf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ye(i.CULL_FACE),L=U}function Oe(U){U!==D&&(C&&i.lineWidth(U),D=U)}function St(U,ae,ie){U?(pe(i.POLYGON_OFFSET_FILL),(P!==ae||B!==ie)&&(P=ae,B=ie,o.getReversed()&&(ae=-ae,ie=-ie),i.polygonOffset(ae,ie))):Ye(i.POLYGON_OFFSET_FILL)}function Gt(U){U?pe(i.SCISSOR_TEST):Ye(i.SCISSOR_TEST)}function yn(U){U===void 0&&(U=i.TEXTURE0+V-1),j!==U&&(i.activeTexture(U),j=U)}function on(U,ae,ie){ie===void 0&&(j===null?ie=i.TEXTURE0+V-1:ie=j);let Se=oe[ie];Se===void 0&&(Se={type:void 0,texture:void 0},oe[ie]=Se),(Se.type!==U||Se.texture!==ae)&&(j!==ie&&(i.activeTexture(ie),j=ie),i.bindTexture(U,ae||Fe[U]),Se.type=U,Se.texture=ae)}function G(){let U=oe[j];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function jt(){try{i.compressedTexImage2D(...arguments)}catch(U){$e("WebGLState:",U)}}function xt(){try{i.compressedTexImage3D(...arguments)}catch(U){$e("WebGLState:",U)}}function Pt(){try{i.texSubImage2D(...arguments)}catch(U){$e("WebGLState:",U)}}function Me(){try{i.texSubImage3D(...arguments)}catch(U){$e("WebGLState:",U)}}function zt(){try{i.compressedTexSubImage2D(...arguments)}catch(U){$e("WebGLState:",U)}}function ze(){try{i.compressedTexSubImage3D(...arguments)}catch(U){$e("WebGLState:",U)}}function Y(){try{i.texStorage2D(...arguments)}catch(U){$e("WebGLState:",U)}}function E(){try{i.texStorage3D(...arguments)}catch(U){$e("WebGLState:",U)}}function T(){try{i.texImage2D(...arguments)}catch(U){$e("WebGLState:",U)}}function H(){try{i.texImage3D(...arguments)}catch(U){$e("WebGLState:",U)}}function ce(U){return p[U]!==void 0?p[U]:i.getParameter(U)}function Q(U,ae){p[U]!==ae&&(i.pixelStorei(U,ae),p[U]=ae)}function ue(U){ne.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),ne.copy(U))}function ye(U){ve.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),ve.copy(U))}function re(U,ae){let ie=l.get(ae);ie===void 0&&(ie=new WeakMap,l.set(ae,ie));let Se=ie.get(U);Se===void 0&&(Se=i.getUniformBlockIndex(ae,U.name),i.uniformBlockBinding(ae,Se,Se),ie.set(U,Se))}function se(U,ae,ie){let xe=l.get(ae).get(U);c[xe]!==ie&&(i.bindBufferBase(i.UNIFORM_BUFFER,xe,ie),c[xe]=ie)}function me(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},p={},j=null,oe={},h={},c={},m=new WeakMap,_=[],v=null,d=!1,f=null,g=null,M=null,y=null,b=null,w=null,x=null,S=new Ke(0,0,0),R=0,I=!1,N=null,L=null,D=null,P=null,B=null,ne.set(0,0,i.canvas.width,i.canvas.height),ve.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:pe,disable:Ye,bindFramebuffer:Dt,drawBuffers:He,useProgram:ee,setBlending:ge,setMaterial:le,setFlipSided:bt,setCullFace:vt,setLineWidth:Oe,setPolygonOffset:St,setScissorTest:Gt,activeTexture:yn,bindTexture:on,unbindTexture:G,compressedTexImage2D:jt,compressedTexImage3D:xt,texImage2D:T,texImage3D:H,pixelStorei:Q,getParameter:ce,updateUBOMapping:re,uniformBlockBinding:se,texStorage2D:Y,texStorage3D:E,texSubImage2D:Pt,texSubImage3D:Me,compressedTexSubImage2D:zt,compressedTexSubImage3D:ze,scissor:ue,viewport:ye,reset:me}}function j_(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new nt,u=new WeakMap,p=new Set,h,m=new WeakMap,_=new Set,v=new FinalizationRegistry(E=>_.delete(E)),d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(E,T){return d?new OffscreenCanvas(E,T):xr("canvas")}function g(E,T,H){let ce=1,Q=Y(E);if((Q.width>H||Q.height>H)&&(ce=H/Math.max(Q.width,Q.height)),ce<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let ue=Math.floor(ce*Q.width),ye=Math.floor(ce*Q.height);h===void 0&&(h=f(ue,ye));let re=T?f(ue,ye):h;return re.width=ue,re.height=ye,re.getContext("2d").drawImage(E,0,0,ue,ye),Je("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+ue+"x"+ye+")."),re}else return"data"in E&&Je("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),E;return E}function M(E){return E.generateMipmaps}function y(E){i.generateMipmap(E)}function b(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(E,T,H,ce,Q,ue=!1){if(E!==null){if(i[E]!==void 0)return i[E];Je("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let ye;ce&&(ye=e.get("EXT_texture_norm16"),ye||Je("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let re=T;if(T===i.RED&&(H===i.FLOAT&&(re=i.R32F),H===i.HALF_FLOAT&&(re=i.R16F),H===i.UNSIGNED_BYTE&&(re=i.R8),H===i.UNSIGNED_SHORT&&ye&&(re=ye.R16_EXT),H===i.SHORT&&ye&&(re=ye.R16_SNORM_EXT)),T===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(re=i.R8UI),H===i.UNSIGNED_SHORT&&(re=i.R16UI),H===i.UNSIGNED_INT&&(re=i.R32UI),H===i.BYTE&&(re=i.R8I),H===i.SHORT&&(re=i.R16I),H===i.INT&&(re=i.R32I)),T===i.RG&&(H===i.FLOAT&&(re=i.RG32F),H===i.HALF_FLOAT&&(re=i.RG16F),H===i.UNSIGNED_BYTE&&(re=i.RG8),H===i.UNSIGNED_SHORT&&ye&&(re=ye.RG16_EXT),H===i.SHORT&&ye&&(re=ye.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(re=i.RG8UI),H===i.UNSIGNED_SHORT&&(re=i.RG16UI),H===i.UNSIGNED_INT&&(re=i.RG32UI),H===i.BYTE&&(re=i.RG8I),H===i.SHORT&&(re=i.RG16I),H===i.INT&&(re=i.RG32I)),T===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(re=i.RGB8UI),H===i.UNSIGNED_SHORT&&(re=i.RGB16UI),H===i.UNSIGNED_INT&&(re=i.RGB32UI),H===i.BYTE&&(re=i.RGB8I),H===i.SHORT&&(re=i.RGB16I),H===i.INT&&(re=i.RGB32I)),T===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(re=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(re=i.RGBA16UI),H===i.UNSIGNED_INT&&(re=i.RGBA32UI),H===i.BYTE&&(re=i.RGBA8I),H===i.SHORT&&(re=i.RGBA16I),H===i.INT&&(re=i.RGBA32I)),T===i.RGB&&(H===i.UNSIGNED_SHORT&&ye&&(re=ye.RGB16_EXT),H===i.SHORT&&ye&&(re=ye.RGB16_SNORM_EXT),H===i.UNSIGNED_INT_5_9_9_9_REV&&(re=i.RGB9_E5),H===i.UNSIGNED_INT_10F_11F_11F_REV&&(re=i.R11F_G11F_B10F)),T===i.RGBA){let se=ue?Qr:dt.getTransfer(Q);H===i.FLOAT&&(re=i.RGBA32F),H===i.HALF_FLOAT&&(re=i.RGBA16F),H===i.UNSIGNED_BYTE&&(re=se===wt?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT&&ye&&(re=ye.RGBA16_EXT),H===i.SHORT&&ye&&(re=ye.RGBA16_SNORM_EXT),H===i.UNSIGNED_SHORT_4_4_4_4&&(re=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(re=i.RGB5_A1)}return(re===i.R16F||re===i.R32F||re===i.RG16F||re===i.RG32F||re===i.RGBA16F||re===i.RGBA32F)&&e.get("EXT_color_buffer_float"),re}function x(E,T){let H;return E?T===null||T===ai||T===zs?H=i.DEPTH24_STENCIL8:T===$n?H=i.DEPTH32F_STENCIL8:T===Ur&&(H=i.DEPTH24_STENCIL8,Je("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===ai||T===zs?H=i.DEPTH_COMPONENT24:T===$n?H=i.DEPTH_COMPONENT32F:T===Ur&&(H=i.DEPTH_COMPONENT16),H}function S(E,T){return M(E)===!0||E.isFramebufferTexture&&E.minFilter!==un&&E.minFilter!==gn?Math.log2(Math.max(T.width,T.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?T.mipmaps.length:1}function R(E){let T=new WeakRef(E);n.get(E).__ref=T,_.add(T),v.register(E,T,T)}function I(E){let T=n.get(E).__ref;T!==void 0&&(_.delete(T),v.unregister(T))}function N(E){D(E.target)}function L(E){P(E.target)}function D(E){E.removeEventListener("dispose",N),I(E),V(E),E.isVideoTexture&&u.delete(E),E.isHTMLTexture&&p.delete(E)}function P(E){E.removeEventListener("dispose",L),I(E),J(E)}function B(){for(let E of _){let T=E.deref();T!==void 0&&(T.isRenderTarget===!0?P(T):D(T))}_.clear(),p.clear()}function V(E){let T=n.get(E);if(T.__webglInit===void 0)return;let H=E.source,ce=m.get(H);if(ce){let Q=ce[T.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&C(E),Object.keys(ce).length===0&&m.delete(H)}n.remove(E)}function C(E){let T=n.get(E);i.deleteTexture(T.__webglTexture);let H=E.source,ce=m.get(H);delete ce[T.__cacheKey],o.memory.textures--}function J(E){let T=n.get(E);T.__depthDisposeCallback&&T.__depthDisposeCallback();let H=E.depthTexture;if(H&&H.renderTarget===E&&D(H),E.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(T.__webglFramebuffer[Q]))for(let ue=0;ue<T.__webglFramebuffer[Q].length;ue++)i.deleteFramebuffer(T.__webglFramebuffer[Q][ue]);else i.deleteFramebuffer(T.__webglFramebuffer[Q]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[Q])}else{if(Array.isArray(T.__webglFramebuffer))for(let Q=0;Q<T.__webglFramebuffer.length;Q++)i.deleteFramebuffer(T.__webglFramebuffer[Q]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let Q=0;Q<T.__webglColorRenderbuffer.length;Q++)T.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[Q]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let ce=E.textures;for(let Q=0,ue=ce.length;Q<ue;Q++){let ye=n.get(ce[Q]);ye.__webglTexture&&(i.deleteTexture(ye.__webglTexture),o.memory.textures--),n.remove(ce[Q])}n.remove(E)}let F=0;function j(){F=0}function oe(){return F}function fe(E){F=E}function De(){let E=F;return E>=s.maxTextures&&Je("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+s.maxTextures),F+=1,E}function ne(E){let T=[];return T.push(E.wrapS),T.push(E.wrapT),T.push(E.wrapR||0),T.push(E.magFilter),T.push(E.minFilter),T.push(E.anisotropy),T.push(E.internalFormat),T.push(E.format),T.push(E.type),T.push(E.generateMipmaps),T.push(E.mipmapsAutoUpdate),T.push(E.premultiplyAlpha),T.push(E.flipY),T.push(E.unpackAlignment),T.push(E.colorSpace),T.join()}function ve(E,T){let H=n.get(E);if(E.isVideoTexture&&zt(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&H.__version!==E.version){let ce=E.image;if(ce===null)Je("WebGLRenderer: Texture marked for update but no image data found.");else if(ce.complete===!1)Je("WebGLRenderer: Texture marked for update but image is incomplete");else{le(H,E,T);return}}else E.isExternalTexture&&(H.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+T)}function Re(E,T){let H=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&H.__version!==E.version){le(H,E,T);return}else E.isExternalTexture&&(H.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+T)}function Fe(E,T){let H=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&H.__version!==E.version){le(H,E,T);return}t.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+T)}function pe(E,T){let H=n.get(E);if(E.version>0&&H.__version!==E.version){bt(H,E,T);return}t.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+T)}let Ye={[ss]:i.REPEAT,[pi]:i.CLAMP_TO_EDGE,[mr]:i.MIRRORED_REPEAT},Dt={[un]:i.NEAREST,[Pf]:i.NEAREST_MIPMAP_NEAREST,[yo]:i.NEAREST_MIPMAP_LINEAR,[gn]:i.LINEAR,[ja]:i.LINEAR_MIPMAP_NEAREST,[Gi]:i.LINEAR_MIPMAP_LINEAR},He={[Uf]:i.NEVER,[oh]:i.ALWAYS,[Ff]:i.LESS,[sh]:i.LEQUAL,[Of]:i.EQUAL,[rh]:i.GEQUAL,[zf]:i.GREATER,[Bf]:i.NOTEQUAL};function ee(E,T){if(T.type===$n&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===gn||T.magFilter===ja||T.magFilter===yo||T.magFilter===Gi||T.minFilter===gn||T.minFilter===ja||T.minFilter===yo||T.minFilter===Gi)&&Je("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(E,i.TEXTURE_WRAP_S,Ye[T.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,Ye[T.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,Ye[T.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,Dt[T.magFilter]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,Dt[T.minFilter]),T.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,He[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===un||T.minFilter!==yo&&T.minFilter!==Gi||T.type===$n&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let H=e.get("EXT_texture_filter_anisotropic");i.texParameterf(E,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function X(E,T){let H=!1;E.__webglInit===void 0&&(E.__webglInit=!0,T.addEventListener("dispose",N),R(T));let ce=T.source,Q=m.get(ce);Q===void 0&&(Q={},m.set(ce,Q));let ue=ne(T);if(ue!==E.__cacheKey){Q[ue]===void 0&&(Q[ue]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,H=!0),Q[ue].usedTimes++;let ye=Q[E.__cacheKey];ye!==void 0&&(Q[E.__cacheKey].usedTimes--,ye.usedTimes===0&&C(T)),E.__cacheKey=ue,E.__webglTexture=Q[ue].texture}return H}function K(E,T,H){return Math.floor(Math.floor(E/H)/T)}function ge(E,T,H,ce){let ue=E.updateRanges;if(ue.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,H,ce,T.data);else{ue.sort((U,ae)=>U.start-ae.start);let ye=0;for(let U=1;U<ue.length;U++){let ae=ue[ye],ie=ue[U],Se=ae.start+ae.count,xe=K(ie.start,T.width,4),be=K(ae.start,T.width,4);ie.start<=Se+1&&xe===be&&K(ie.start+ie.count-1,T.width,4)===xe?ae.count=Math.max(ae.count,ie.start+ie.count-ae.start):(++ye,ue[ye]=ie)}ue.length=ye+1;let re=t.getParameter(i.UNPACK_ROW_LENGTH),se=t.getParameter(i.UNPACK_SKIP_PIXELS),me=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let U=0,ae=ue.length;U<ae;U++){let ie=ue[U],Se=Math.floor(ie.start/4),xe=Math.ceil(ie.count/4),be=Se%T.width,Ge=Math.floor(Se/T.width),rt=xe,de=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,be),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ge),t.texSubImage2D(i.TEXTURE_2D,0,be,Ge,rt,de,H,ce,T.data)}E.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,re),t.pixelStorei(i.UNPACK_SKIP_PIXELS,se),t.pixelStorei(i.UNPACK_SKIP_ROWS,me)}}function le(E,T,H){let ce=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ce=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ce=i.TEXTURE_3D);let Q=X(E,T),ue=T.source;t.bindTexture(ce,E.__webglTexture,i.TEXTURE0+H);let ye=n.get(ue);if(ue.version!==ye.__version||Q===!0){if(t.activeTexture(i.TEXTURE0+H),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let de=dt.getPrimaries(dt.workingColorSpace),We=T.colorSpace===Hi?null:dt.getPrimaries(T.colorSpace),tt=T.colorSpace===Hi||de===We?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt)}t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let se=g(T.image,!1,s.maxTextureSize);se=ze(T,se);let me=r.convert(T.format,T.colorSpace),U=r.convert(T.type),ae=w(T.internalFormat,me,U,T.normalized,T.colorSpace,T.isVideoTexture);ee(ce,T);let ie,Se=T.mipmaps,xe=T.isVideoTexture!==!0,be=ye.__version===void 0||Q===!0,Ge=ue.dataReady,rt=S(T,se);if(T.isDepthTexture)ae=x(T.format===Vi,T.type),be&&(xe?t.texStorage2D(i.TEXTURE_2D,1,ae,se.width,se.height):t.texImage2D(i.TEXTURE_2D,0,ae,se.width,se.height,0,me,U,null));else if(T.isDataTexture)if(Se.length>0){xe&&be&&t.texStorage2D(i.TEXTURE_2D,rt,ae,Se[0].width,Se[0].height);for(let de=0,We=Se.length;de<We;de++)ie=Se[de],xe?Ge&&t.texSubImage2D(i.TEXTURE_2D,de,0,0,ie.width,ie.height,me,U,ie.data):t.texImage2D(i.TEXTURE_2D,de,ae,ie.width,ie.height,0,me,U,ie.data);T.generateMipmaps=!1}else xe?(be&&t.texStorage2D(i.TEXTURE_2D,rt,ae,se.width,se.height),Ge&&ge(T,se,me,U)):t.texImage2D(i.TEXTURE_2D,0,ae,se.width,se.height,0,me,U,se.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){xe&&be&&t.texStorage3D(i.TEXTURE_2D_ARRAY,rt,ae,Se[0].width,Se[0].height,se.depth);for(let de=0,We=Se.length;de<We;de++)if(ie=Se[de],T.format!==ci)if(me!==null)if(xe){if(Ge)if(T.layerUpdates.size>0){let tt=dh(ie.width,ie.height,T.format,T.type);for(let Ae of T.layerUpdates){let At=ie.data.subarray(Ae*tt/ie.data.BYTES_PER_ELEMENT,(Ae+1)*tt/ie.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,Ae,ie.width,ie.height,1,me,At)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,0,ie.width,ie.height,se.depth,me,ie.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,de,ae,ie.width,ie.height,se.depth,0,ie.data,0,0);else Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else xe?Ge&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,0,ie.width,ie.height,se.depth,me,U,ie.data):t.texImage3D(i.TEXTURE_2D_ARRAY,de,ae,ie.width,ie.height,se.depth,0,me,U,ie.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{xe&&be&&t.texStorage2D(i.TEXTURE_2D,rt,ae,Se[0].width,Se[0].height);for(let de=0,We=Se.length;de<We;de++)ie=Se[de],T.format!==ci?me!==null?xe?Ge&&t.compressedTexSubImage2D(i.TEXTURE_2D,de,0,0,ie.width,ie.height,me,ie.data):t.compressedTexImage2D(i.TEXTURE_2D,de,ae,ie.width,ie.height,0,ie.data):Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):xe?Ge&&t.texSubImage2D(i.TEXTURE_2D,de,0,0,ie.width,ie.height,me,U,ie.data):t.texImage2D(i.TEXTURE_2D,de,ae,ie.width,ie.height,0,me,U,ie.data)}else if(T.isDataArrayTexture)if(xe){if(be&&t.texStorage3D(i.TEXTURE_2D_ARRAY,rt,ae,se.width,se.height,se.depth),Ge)if(T.layerUpdates.size>0){let de=dh(se.width,se.height,T.format,T.type);for(let We of T.layerUpdates){let tt=se.data.subarray(We*de/se.data.BYTES_PER_ELEMENT,(We+1)*de/se.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,We,se.width,se.height,1,me,U,tt)}T.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,me,U,se.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ae,se.width,se.height,se.depth,0,me,U,se.data);else if(T.isData3DTexture)xe?(be&&t.texStorage3D(i.TEXTURE_3D,rt,ae,se.width,se.height,se.depth),Ge&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,me,U,se.data)):t.texImage3D(i.TEXTURE_3D,0,ae,se.width,se.height,se.depth,0,me,U,se.data);else if(T.isFramebufferTexture){if(be)if(xe)t.texStorage2D(i.TEXTURE_2D,rt,ae,se.width,se.height);else{let de=se.width,We=se.height;for(let tt=0;tt<rt;tt++)t.texImage2D(i.TEXTURE_2D,tt,ae,de,We,0,me,U,null),de>>=1,We>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in i){let de=i.canvas;if(de.hasAttribute("layoutsubtree")||de.setAttribute("layoutsubtree","true"),se.parentNode!==de){de.appendChild(se),p.add(T),de.onpaint=We=>{let tt=We.changedElements;for(let Ae of p)tt.includes(Ae.image)&&(Ae.needsUpdate=!0)},de.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,se);else{let tt=i.RGBA,Ae=i.RGBA,At=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,tt,Ae,At,se)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Se.length>0){if(xe&&be){let de=Y(Se[0]);t.texStorage2D(i.TEXTURE_2D,rt,ae,de.width,de.height)}for(let de=0,We=Se.length;de<We;de++)ie=Se[de],xe?Ge&&t.texSubImage2D(i.TEXTURE_2D,de,0,0,me,U,ie):t.texImage2D(i.TEXTURE_2D,de,ae,me,U,ie);T.generateMipmaps=!1}else if(xe){if(be){let de=Y(se);t.texStorage2D(i.TEXTURE_2D,rt,ae,de.width,de.height)}Ge&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,me,U,se)}else t.texImage2D(i.TEXTURE_2D,0,ae,me,U,se);M(T)&&T.mipmapsAutoUpdate===!0&&y(ce),ye.__version=ue.version,T.onUpdate&&T.onUpdate(T)}E.__version=T.version}function bt(E,T,H){if(T.image.length!==6)return;let ce=X(E,T),Q=T.source;t.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+H);let ue=n.get(Q);if(Q.version!==ue.__version||ce===!0){t.activeTexture(i.TEXTURE0+H);let ye=dt.getPrimaries(dt.workingColorSpace),re=T.colorSpace===Hi?null:dt.getPrimaries(T.colorSpace),se=T.colorSpace===Hi||ye===re?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,se);let me=T.isCompressedTexture||T.image[0].isCompressedTexture,U=T.image[0]&&T.image[0].isDataTexture,ae=[];for(let Ae=0;Ae<6;Ae++)!me&&!U?ae[Ae]=g(T.image[Ae],!0,s.maxCubemapSize):ae[Ae]=U?T.image[Ae].image:T.image[Ae],ae[Ae]=ze(T,ae[Ae]);let ie=ae[0],Se=r.convert(T.format,T.colorSpace),xe=r.convert(T.type),be=w(T.internalFormat,Se,xe,T.normalized,T.colorSpace),Ge=T.isVideoTexture!==!0,rt=ue.__version===void 0||ce===!0,de=Q.dataReady,We=S(T,ie);ee(i.TEXTURE_CUBE_MAP,T);let tt;if(T.isDepthTexture){if(be=x(T.format===Vi,T.type),rt)if(Ge)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,be,ie.width,ie.height);else for(let Ae=0;Ae<6;Ae++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,be,ie.width,ie.height,0,Se,xe,null)}else if(me){Ge&&rt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,We,be,ie.width,ie.height);for(let Ae=0;Ae<6;Ae++){tt=ae[Ae].mipmaps;for(let At=0;At<tt.length;At++){let an=tt[At];T.format!==ci?Se!==null?Ge?de&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,At,0,0,an.width,an.height,Se,an.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,At,be,an.width,an.height,0,an.data):Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ge?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,At,0,0,an.width,an.height,Se,xe,an.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,At,be,an.width,an.height,0,Se,xe,an.data)}}}else{if(tt=T.mipmaps,Ge&&rt){tt.length>0&&We++;let Ae=Y(ae[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,We,be,Ae.width,Ae.height)}for(let Ae=0;Ae<6;Ae++)if(U){Ge?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,ae[Ae].width,ae[Ae].height,Se,xe,ae[Ae].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,be,ae[Ae].width,ae[Ae].height,0,Se,xe,ae[Ae].data);for(let At=0;At<tt.length;At++){let qi=tt[At].image[Ae].image;Ge?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,At+1,0,0,qi.width,qi.height,Se,xe,qi.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,At+1,be,qi.width,qi.height,0,Se,xe,qi.data)}}else{Ge?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,Se,xe,ae[Ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,be,Se,xe,ae[Ae]);for(let At=0;At<tt.length;At++){let an=tt[At];Ge?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,At+1,0,0,Se,xe,an.image[Ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,At+1,be,Se,xe,an.image[Ae])}}}M(T)&&T.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),ue.__version=Q.version,T.onUpdate&&T.onUpdate(T)}E.__version=T.version}function vt(E,T,H,ce,Q,ue){let ye=r.convert(H.format,H.colorSpace),re=r.convert(H.type),se=w(H.internalFormat,ye,re,H.normalized,H.colorSpace),me=n.get(T),U=n.get(H);if(U.__renderTarget=T,!me.__hasExternalTextures){let ae=Math.max(1,T.width>>ue),ie=Math.max(1,T.height>>ue);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?t.texImage3D(Q,ue,se,ae,ie,T.depth,0,ye,re,null):t.texImage2D(Q,ue,se,ae,ie,0,ye,re,null)}t.bindFramebuffer(i.FRAMEBUFFER,E),Me(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ce,Q,U.__webglTexture,0,Pt(T)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ce,Q,U.__webglTexture,ue),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Oe(E,T,H){if(i.bindRenderbuffer(i.RENDERBUFFER,E),T.depthBuffer){let ce=T.depthTexture,Q=ce&&ce.isDepthTexture?ce.type:null,ue=x(T.stencilBuffer,Q),ye=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Me(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Pt(T),ue,T.width,T.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,Pt(T),ue,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,ue,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ye,i.RENDERBUFFER,E)}else{let ce=T.textures;for(let Q=0;Q<ce.length;Q++){let ue=ce[Q],ye=r.convert(ue.format,ue.colorSpace),re=r.convert(ue.type),se=w(ue.internalFormat,ye,re,ue.normalized,ue.colorSpace);Me(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Pt(T),se,T.width,T.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,Pt(T),se,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,se,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function St(E,T,H){let ce=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,E),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=n.get(T.depthTexture);Q.__renderTarget=T;let ue=ce?T.depthTexture.image[0]:T.depthTexture.image;(!Q.__webglTexture||ue.width!==T.width||ue.height!==T.height)&&(ue.width=T.width,ue.height=T.height,T.depthTexture.needsUpdate=!0),ce?pe(T.depthTexture,0):ve(T.depthTexture,0);let ye=Q.__webglTexture,re=Pt(T),se=ce?i.TEXTURE_CUBE_MAP_POSITIVE_X+H:i.TEXTURE_2D,me=T.depthTexture.format===Vi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===Ui)Me(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,me,se,ye,0,re):i.framebufferTexture2D(i.FRAMEBUFFER,me,se,ye,0);else if(T.depthTexture.format===Vi)Me(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,me,se,ye,0,re):i.framebufferTexture2D(i.FRAMEBUFFER,me,se,ye,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Gt(E){let T=n.get(E),H=E.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==E.depthTexture){let ce=E.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ce){let Q=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ce.removeEventListener("dispose",Q)};ce.addEventListener("dispose",Q),T.__depthDisposeCallback=Q}T.__boundDepthTexture=ce}if(E.depthTexture&&!T.__autoAllocateDepthBuffer)if(H)for(let ce=0;ce<6;ce++)St(T.__webglFramebuffer[ce],E,ce);else E.texture.mipmaps.length>0?St(T.__webglFramebuffer[0],E,0):St(T.__webglFramebuffer,E,0);else if(H){T.__webglDepthbuffer=[];for(let ce=0;ce<6;ce++)if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[ce]),T.__webglDepthbuffer[ce]===void 0)T.__webglDepthbuffer[ce]=i.createRenderbuffer(),Oe(T.__webglDepthbuffer[ce],E,!1);else{let Q=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=T.__webglDepthbuffer[ce];i.bindRenderbuffer(i.RENDERBUFFER,ue),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,ue)}}else if(E.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),Oe(T.__webglDepthbuffer,E,!1);else{let Q=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ue),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,ue)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function yn(E,T,H){let ce=n.get(E);T!==void 0&&vt(ce.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&Gt(E)}function on(E){let T=E.texture,H=n.get(E),ce=n.get(T);E.addEventListener("dispose",L),R(E);let Q=E.textures,ue=E.isWebGLCubeRenderTarget===!0,ye=Q.length>1;if(ye||(ce.__webglTexture===void 0&&(ce.__webglTexture=i.createTexture()),ce.__version=T.version,o.memory.textures++),ue){H.__webglFramebuffer=[];for(let re=0;re<6;re++)if(T.mipmaps.length>0){H.__webglFramebuffer[re]=[];for(let se=0;se<T.mipmaps.length;se++)H.__webglFramebuffer[re][se]=i.createFramebuffer()}else H.__webglFramebuffer[re]=i.createFramebuffer()}else{if(T.mipmaps.length>0){H.__webglFramebuffer=[];for(let re=0;re<T.mipmaps.length;re++)H.__webglFramebuffer[re]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(ye)for(let re=0,se=Q.length;re<se;re++){let me=n.get(Q[re]);me.__webglTexture===void 0&&(me.__webglTexture=i.createTexture(),o.memory.textures++)}if(E.samples>0&&Me(E)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let re=0;re<Q.length;re++){let se=Q[re];H.__webglColorRenderbuffer[re]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[re]);let me=r.convert(se.format,se.colorSpace),U=r.convert(se.type),ae=w(se.internalFormat,me,U,se.normalized,se.colorSpace,E.isXRRenderTarget===!0),ie=Pt(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,ie,ae,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.RENDERBUFFER,H.__webglColorRenderbuffer[re])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),Oe(H.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ue){t.bindTexture(i.TEXTURE_CUBE_MAP,ce.__webglTexture),ee(i.TEXTURE_CUBE_MAP,T);for(let re=0;re<6;re++)if(T.mipmaps.length>0)for(let se=0;se<T.mipmaps.length;se++)vt(H.__webglFramebuffer[re][se],E,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+re,se);else vt(H.__webglFramebuffer[re],E,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0);M(T)?y(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(ye){for(let re=0,se=Q.length;re<se;re++){let me=Q[re],U=n.get(me),ae=i.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(ae=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ae,U.__webglTexture),ee(ae,me),vt(H.__webglFramebuffer,E,me,i.COLOR_ATTACHMENT0+re,ae,0),M(me)&&y(ae)}t.unbindTexture()}else{let re=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(re=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(re,ce.__webglTexture),ee(re,T),T.mipmaps.length>0)for(let se=0;se<T.mipmaps.length;se++)vt(H.__webglFramebuffer[se],E,T,i.COLOR_ATTACHMENT0,re,se);else vt(H.__webglFramebuffer,E,T,i.COLOR_ATTACHMENT0,re,0);M(T)?y(re):T.mipmaps.length>0&&i.texParameteri(re,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}E.depthBuffer&&Gt(E)}function G(E){let T=E.textures;for(let H=0,ce=T.length;H<ce;H++){let Q=T[H];if(M(Q)&&Q.mipmapsAutoUpdate===!0){let ue=b(E),ye=n.get(Q).__webglTexture;t.bindTexture(ue,ye),y(ue),t.unbindTexture()}}}let jt=[];function xt(E){if(E.samples>0){if(Me(E)===!1){let T=E.textures,H=E.width,ce=E.height,Q=i.COLOR_BUFFER_BIT,ue=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ye=n.get(E),re=T.length>1;if(re)for(let me=0;me<T.length;me++)t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ye.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ye.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let me=0;me<T.length;me++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),re){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ye.__webglColorRenderbuffer[me]);let U=n.get(T[me]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,U,0)}i.blitFramebuffer(0,0,H,ce,0,0,H,ce,Q,i.NEAREST),c===!0&&(jt.length=0,jt.push(i.COLOR_ATTACHMENT0+me),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&jt.push(ue),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,jt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),re)for(let me=0;me<T.length;me++){t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.RENDERBUFFER,ye.__webglColorRenderbuffer[me]);let U=n.get(T[me]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.TEXTURE_2D,U,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ye.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&c){let T=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function Pt(E){return Math.min(s.maxSamples,E.samples)}function Me(E){let T=n.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function zt(E){let T=o.render.frame;u.get(E)!==T&&(u.set(E,T),E.update())}function ze(E,T){let H=E.colorSpace,ce=E.format,Q=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||H!==jr&&H!==Hi&&(dt.getTransfer(H)===wt?(ce!==ci||Q!==Bn)&&Je("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):$e("WebGLTextures: Unsupported texture color space:",H)),T}function Y(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(l.width=E.naturalWidth||E.width,l.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(l.width=E.displayWidth,l.height=E.displayHeight):(l.width=E.width,l.height=E.height),l}this.allocateTextureUnit=De,this.resetTextureUnits=j,this.getTextureUnits=oe,this.setTextureUnits=fe,this.setTexture2D=ve,this.setTexture2DArray=Re,this.setTexture3D=Fe,this.setTextureCube=pe,this.rebindTextures=yn,this.setupRenderTarget=on,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=xt,this.setupDepthRenderbuffer=Gt,this.setupFrameBufferTexture=vt,this.useMultisampledRTT=Me,this.dispose=B}function Q_(i,e){function t(n,s=Hi){let r,o=dt.getTransfer(s);if(n===Bn)return i.UNSIGNED_BYTE;if(n===el)return i.UNSIGNED_SHORT_4_4_4_4;if(n===tl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===eh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===th)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===jc)return i.BYTE;if(n===Qc)return i.SHORT;if(n===Ur)return i.UNSIGNED_SHORT;if(n===Qa)return i.INT;if(n===ai)return i.UNSIGNED_INT;if(n===$n)return i.FLOAT;if(n===li)return i.HALF_FLOAT;if(n===nh)return i.ALPHA;if(n===ih)return i.RGB;if(n===ci)return i.RGBA;if(n===Ui)return i.DEPTH_COMPONENT;if(n===Vi)return i.DEPTH_STENCIL;if(n===Fr)return i.RED;if(n===nl)return i.RED_INTEGER;if(n===us)return i.RG;if(n===il)return i.RG_INTEGER;if(n===sl)return i.RGBA_INTEGER;if(n===vo||n===Mo||n===bo||n===So)if(o===wt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===vo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Mo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===So)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===vo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Mo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===bo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===So)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===rl||n===ol||n===al||n===ll)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===rl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ol)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===al)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ll)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===cl||n===hl||n===ul||n===fl||n===dl||n===wo||n===pl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===cl||n===hl)return o===wt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ul)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===fl)return r.COMPRESSED_R11_EAC;if(n===dl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===wo)return r.COMPRESSED_RG11_EAC;if(n===pl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ml||n===gl||n===xl||n===_l||n===yl||n===vl||n===Ml||n===bl||n===Sl||n===wl||n===Tl||n===Al||n===El||n===Cl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ml)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===gl)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===xl)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===_l)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===yl)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===vl)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ml)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===bl)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Sl)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===wl)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Tl)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Al)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===El)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Cl)return o===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Rl||n===Il||n===Pl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Rl)return o===wt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Il)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Pl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ll||n===Dl||n===To||n===Nl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ll)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Dl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===To)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Nl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===zs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var ey=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ty=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Eh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new lo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new zn({vertexShader:ey,fragmentShader:ty,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ut(new Kn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ch=class extends mi{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,p=null,h=null,m=null,_=null,v=typeof XRWebGLBinding<"u",d=new Eh,f={},g=t.getContextAttributes(),M=null,y=null,b=[],w=[],x=new nt,S=null,R=null,I=new hn;I.viewport=new Ot;let N=new hn;N.viewport=new Ot;let L=[I,N],D=new Ya,P=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ne){let ve=b[ne];return ve===void 0&&(ve=new vr,b[ne]=ve),ve.getTargetRaySpace()},this.getControllerGrip=function(ne){let ve=b[ne];return ve===void 0&&(ve=new vr,b[ne]=ve),ve.getGripSpace()},this.getHand=function(ne){let ve=b[ne];return ve===void 0&&(ve=new vr,b[ne]=ve),ve.getHandSpace()};function V(ne){let ve=w.indexOf(ne.inputSource);if(ve===-1)return;let Re=b[ve];Re!==void 0&&(Re.update(ne.inputSource,ne.frame,l||o),Re.dispatchEvent({type:ne.type,data:ne.inputSource}))}function C(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",C),s.removeEventListener("inputsourceschange",J);for(let ne=0;ne<b.length;ne++){let ve=w[ne];ve!==null&&(w[ne]=null,b[ne].disconnect(ve))}P=null,B=null,d.reset();for(let ne in f)delete f[ne];if(e.setRenderTarget(M),m=null,h=null,p=null,s=null,y=null,De.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(x.width,x.height,!1),R!==null){let ne=R.camera;ne.fov=R.fov,ne.zoom=R.zoom,ne.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ne){r=ne,n.isPresenting===!0&&Je("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ne){a=ne,n.isPresenting===!0&&Je("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(ne){l=ne},this.getBaseLayer=function(){return h!==null?h:m},this.getBinding=function(){return p===null&&v&&(p=new XRWebGLBinding(s,t)),p},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(ne){if(s=ne,s!==null){if(M=e.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",C),s.addEventListener("inputsourceschange",J),g.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Re=null,Fe=null,pe=null;g.depth&&(pe=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Re=g.stencil?Vi:Ui,Fe=g.stencil?zs:ai);let Ye={colorFormat:t.RGBA8,depthFormat:pe,scaleFactor:r};p=this.getBinding(),h=p.createProjectionLayer(Ye),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),y=new Ln(h.textureWidth,h.textureHeight,{format:ci,type:Bn,depthTexture:new Bi(h.textureWidth,h.textureHeight,Fe,void 0,void 0,void 0,void 0,void 0,void 0,Re),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let Re={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,Re),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),y=new Ln(m.framebufferWidth,m.framebufferHeight,{format:ci,type:Bn,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),De.setContext(s),De.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function J(ne){for(let ve=0;ve<ne.removed.length;ve++){let Re=ne.removed[ve],Fe=w.indexOf(Re);Fe>=0&&(w[Fe]=null,b[Fe].disconnect(Re))}for(let ve=0;ve<ne.added.length;ve++){let Re=ne.added[ve],Fe=w.indexOf(Re);if(Fe===-1){for(let Ye=0;Ye<b.length;Ye++)if(Ye>=w.length){w.push(Re),Fe=Ye;break}else if(w[Ye]===null){w[Ye]=Re,Fe=Ye;break}if(Fe===-1)break}let pe=b[Fe];pe&&pe.connect(Re)}}function F(ne,ve){ve===null?ne.matrixWorld.copy(ne.matrix):ne.matrixWorld.multiplyMatrices(ve.matrixWorld,ne.matrix),ne.matrixWorldInverse.copy(ne.matrixWorld).invert()}this.updateCamera=function(ne){if(s===null)return;let ve=ne.near,Re=ne.far;d.texture!==null&&(d.depthNear>0&&(ve=d.depthNear),d.depthFar>0&&(Re=d.depthFar)),D.near=N.near=I.near=ve,D.far=N.far=I.far=Re,(P!==D.near||B!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),P=D.near,B=D.far),D.layers.mask=ne.layers.mask|6,I.layers.mask=D.layers.mask&-5,N.layers.mask=D.layers.mask&-3;let Fe=ne.parent,pe=D.cameras;F(D,Fe);for(let Ye=0;Ye<pe.length;Ye++)F(pe[Ye],Fe);D.projectionMatrix.copy(I.projectionMatrix),D.projectionMatrixInverse.copy(I.projectionMatrixInverse),R===null&&ne.isPerspectiveCamera&&(R={camera:ne,fov:ne.fov,zoom:ne.zoom}),j(ne,D,Fe)};function j(ne,ve,Re){Re===null?ne.matrix.copy(ve.matrixWorld):(ne.matrix.copy(Re.matrixWorld),ne.matrix.invert(),ne.matrix.multiply(ve.matrixWorld)),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.updateMatrixWorld(!0),ne.projectionMatrix.copy(ve.projectionMatrix),ne.projectionMatrixInverse.copy(ve.projectionMatrixInverse),ne.isPerspectiveCamera&&(ne.fov=Ca*2*Math.atan(1/ne.projectionMatrix.elements[5]),ne.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(h===null&&m===null))return c},this.setFoveation=function(ne){c=ne,h!==null&&(h.fixedFoveation=ne),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=ne)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(D)},this.getCameraTexture=function(ne){return f[ne]};let oe=null;function fe(ne,ve){if(u=ve.getViewerPose(l||o),_=ve,u!==null){let Re=u.views;m!==null&&(e.setRenderTargetFramebuffer(y,m.framebuffer),e.setRenderTarget(y));let Fe=!1;Re.length!==D.cameras.length&&(D.cameras.length=0,Fe=!0);for(let He=0;He<Re.length;He++){let ee=Re[He],X=null;if(m!==null)X=m.getViewport(ee);else{let ge=p.getViewSubImage(h,ee);X=ge.viewport,He===0&&(e.setRenderTargetTextures(y,ge.colorTexture,ge.depthStencilTexture),e.setRenderTarget(y))}let K=L[He];K===void 0&&(K=new hn,K.layers.enable(He),K.viewport=new Ot,L[He]=K),K.matrix.fromArray(ee.transform.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale),K.projectionMatrix.fromArray(ee.projectionMatrix),K.projectionMatrixInverse.copy(K.projectionMatrix).invert(),K.viewport.set(X.x,X.y,X.width,X.height),He===0&&(D.matrix.copy(K.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Fe===!0&&D.cameras.push(K)}let pe=s.enabledFeatures;if(pe&&pe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){p=n.getBinding();let He=p.getDepthInformation(Re[0]);He&&He.isValid&&He.texture&&d.init(He,s.renderState)}if(pe&&pe.includes("camera-access")&&v){e.state.unbindTexture(),p=n.getBinding();for(let He=0;He<Re.length;He++){let ee=Re[He].camera;if(ee){let X=f[ee];X||(X=new lo,f[ee]=X);let K=p.getCameraImage(ee);X.sourceTexture=K}}}}for(let Re=0;Re<b.length;Re++){let Fe=w[Re],pe=b[Re];Fe!==null&&pe!==void 0&&pe.update(Fe,ve,l||o)}oe&&oe(ne,ve),ve.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ve}),_=null}let De=new xd;De.setAnimationLoop(fe),this.setAnimationLoop=function(ne){oe=ne},this.dispose=function(){}}},ny=new Rt,Ed=new je;Ed.set(-1,0,0,0,1,0,0,0,1);function iy(i,e){function t(d,f){d.matrixAutoUpdate===!0&&d.updateMatrix(),f.value.copy(d.matrix)}function n(d,f){f.color.getRGB(d.fogColor.value,hh(i)),f.isFog?(d.fogNear.value=f.near,d.fogFar.value=f.far):f.isFogExp2&&(d.fogDensity.value=f.density)}function s(d,f,g,M,y){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?r(d,f):f.isMeshLambertMaterial?(r(d,f),f.envMap&&(d.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(r(d,f),p(d,f)):f.isMeshPhongMaterial?(r(d,f),u(d,f),f.envMap&&(d.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(r(d,f),h(d,f),f.isMeshPhysicalMaterial&&m(d,f,y)):f.isMeshMatcapMaterial?(r(d,f),_(d,f)):f.isMeshDepthMaterial?r(d,f):f.isMeshDistanceMaterial?(r(d,f),v(d,f)):f.isMeshNormalMaterial?r(d,f):f.isLineBasicMaterial?(o(d,f),f.isLineDashedMaterial&&a(d,f)):f.isPointsMaterial?c(d,f,g,M):f.isSpriteMaterial?l(d,f):f.isShadowMaterial?(d.color.value.copy(f.color),d.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(d,f){d.opacity.value=f.opacity,f.color&&d.diffuse.value.copy(f.color),f.emissive&&d.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(d.map.value=f.map,t(f.map,d.mapTransform)),f.alphaMap&&(d.alphaMap.value=f.alphaMap,t(f.alphaMap,d.alphaMapTransform)),f.bumpMap&&(d.bumpMap.value=f.bumpMap,t(f.bumpMap,d.bumpMapTransform),d.bumpScale.value=f.bumpScale,f.side===xn&&(d.bumpScale.value*=-1)),f.normalMap&&(d.normalMap.value=f.normalMap,t(f.normalMap,d.normalMapTransform),d.normalScale.value.copy(f.normalScale),f.side===xn&&d.normalScale.value.negate()),f.displacementMap&&(d.displacementMap.value=f.displacementMap,t(f.displacementMap,d.displacementMapTransform),d.displacementScale.value=f.displacementScale,d.displacementBias.value=f.displacementBias),f.emissiveMap&&(d.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,d.emissiveMapTransform)),f.specularMap&&(d.specularMap.value=f.specularMap,t(f.specularMap,d.specularMapTransform)),f.alphaTest>0&&(d.alphaTest.value=f.alphaTest);let g=e.get(f),M=g.envMap,y=g.envMapRotation;M&&(d.envMap.value=M,d.envMapRotation.value.setFromMatrix4(ny.makeRotationFromEuler(y)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&d.envMapRotation.value.premultiply(Ed),d.reflectivity.value=f.reflectivity,d.ior.value=f.ior,d.refractionRatio.value=f.refractionRatio),f.lightMap&&(d.lightMap.value=f.lightMap,d.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,d.lightMapTransform)),f.aoMap&&(d.aoMap.value=f.aoMap,d.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,d.aoMapTransform))}function o(d,f){d.diffuse.value.copy(f.color),d.opacity.value=f.opacity,f.map&&(d.map.value=f.map,t(f.map,d.mapTransform))}function a(d,f){d.dashSize.value=f.dashSize,d.totalSize.value=f.dashSize+f.gapSize,d.scale.value=f.scale}function c(d,f,g,M){d.diffuse.value.copy(f.color),d.opacity.value=f.opacity,d.size.value=f.size*g,d.scale.value=M*.5,f.map&&(d.map.value=f.map,t(f.map,d.uvTransform)),f.alphaMap&&(d.alphaMap.value=f.alphaMap,t(f.alphaMap,d.alphaMapTransform)),f.alphaTest>0&&(d.alphaTest.value=f.alphaTest)}function l(d,f){d.diffuse.value.copy(f.color),d.opacity.value=f.opacity,d.rotation.value=f.rotation,f.map&&(d.map.value=f.map,t(f.map,d.mapTransform)),f.alphaMap&&(d.alphaMap.value=f.alphaMap,t(f.alphaMap,d.alphaMapTransform)),f.alphaTest>0&&(d.alphaTest.value=f.alphaTest)}function u(d,f){d.specular.value.copy(f.specular),d.shininess.value=Math.max(f.shininess,1e-4)}function p(d,f){f.gradientMap&&(d.gradientMap.value=f.gradientMap)}function h(d,f){d.metalness.value=f.metalness,f.metalnessMap&&(d.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,d.metalnessMapTransform)),d.roughness.value=f.roughness,f.roughnessMap&&(d.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,d.roughnessMapTransform)),f.envMap&&(d.envMapIntensity.value=f.envMapIntensity)}function m(d,f,g){d.ior.value=f.ior,f.diffuseRoughness>0&&(d.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(d.diffuseRoughnessMap.value=f.diffuseRoughnessMap,t(f.diffuseRoughnessMap,d.diffuseRoughnessMapTransform))),f.sheen>0&&(d.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),d.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(d.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,d.sheenColorMapTransform)),f.sheenRoughnessMap&&(d.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,d.sheenRoughnessMapTransform))),f.clearcoat>0&&(d.clearcoat.value=f.clearcoat,d.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(d.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,d.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(d.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===xn&&d.clearcoatNormalScale.value.negate())),f.dispersion>0&&(d.dispersion.value=f.dispersion),f.retroreflectivity>0&&(d.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(d.iridescence.value=f.iridescence,d.iridescenceIOR.value=f.iridescenceIOR,d.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,d.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(d.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,d.iridescenceMapTransform)),f.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),f.transmission>0&&(d.transmission.value=f.transmission,d.transmissionSamplerMap.value=g.texture,d.transmissionSamplerSize.value.set(g.width,g.height),f.transmissionMap&&(d.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,d.transmissionMapTransform)),d.thickness.value=f.thickness,f.thicknessMap&&(d.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=f.attenuationDistance,d.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(d.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(d.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=f.specularIntensity,d.specularColor.value.copy(f.specularColor),f.specularColorMap&&(d.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,d.specularColorMapTransform)),f.specularIntensityMap&&(d.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,d.specularIntensityMapTransform))}function _(d,f){f.matcap&&(d.matcap.value=f.matcap)}function v(d,f){let g=e.get(f).light;d.referencePosition.value.setFromMatrixPosition(g.matrixWorld),d.nearDistance.value=g.shadow.camera.near,d.farDistance.value=g.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function sy(i,e,t,n){let s={},r={};function o(g,M){let y=M.program;n.uniformBlockBinding(g,y,s[g.id])}function a(g,M){let y=s[g.id];y===void 0&&(_(g),y=c(g),s[g.id]=y,g.addEventListener("dispose",d));let b=M.program;n.updateUBOMapping(g,b);let w=e.render.frame;r[g.id]!==w&&(l(g),r[g.id]=w)}function c(g){let M=i.createBuffer(),y=g.__size,b=g.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,y,b),i.bindBuffer(i.UNIFORM_BUFFER,null),M}function l(g){let M=s[g.id],y=g.uniforms,b=g.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let w=0,x=y.length;w<x;w++){let S=y[w];if(Array.isArray(S))for(let R=0,I=S.length;R<I;R++)u(S[R],w,R,b);else u(S,w,0,b)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(g,M,y,b){if(h(g,M,y,b)===!0){let w=g.__offset,x=g.value;if(Array.isArray(x)){let S=0;for(let R=0;R<x.length;R++){let I=x[R],N=v(I,!0);p(I,g.__data,S),S+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else p(x,g.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,g.__data)}}function p(g,M,y){typeof g=="number"||typeof g=="boolean"?M[y]=g:g.isMatrix3?(M[y]=g.elements[0],M[y+1]=g.elements[1],M[y+2]=g.elements[2],M[y+3]=0,M[y+4]=g.elements[3],M[y+5]=g.elements[4],M[y+6]=g.elements[5],M[y+7]=0,M[y+8]=g.elements[6],M[y+9]=g.elements[7],M[y+10]=g.elements[8],M[y+11]=0):ArrayBuffer.isView(g)?M.set(g.subarray(0,M.length-y),y):g.toArray(M,y)}function h(g,M,y,b){let w=g.value,x=M+"_"+y;if(Array.isArray(w)){b[x]===void 0&&(b[x]=[]);let S=b[x],R=!1;for(let I=0;I<w.length;I++)m(w[I],S,I)===!0&&(R=!0);return R}return m(w,b,x)}function m(g,M,y){if(M[y]===void 0)return typeof g=="number"||typeof g=="boolean"?M[y]=g:ArrayBuffer.isView(g)?M[y]=g.slice():M[y]=g.clone(),!0;{let b=M[y];if(typeof g=="number"||typeof g=="boolean"){if(b!==g)return M[y]=g,!0}else{if(ArrayBuffer.isView(g))return!0;if(b.equals(g)===!1)return b.copy(g),!0}}return!1}function _(g){let M=g.uniforms,y=0,b=16;for(let x=0,S=M.length;x<S;x++){let R=Array.isArray(M[x])?M[x]:[M[x]];for(let I=0,N=R.length;I<N;I++){let L=R[I],D=Array.isArray(L.value)?L.value:[L.value],P=Array.isArray(M[x])||Array.isArray(L.value),B=y;for(let C=0,J=D.length;C<J;C++){let F=D[C],j=v(F,P),oe=y%b,fe=oe%j.boundary,De=oe+fe;y+=fe,De!==0&&b-De<j.storage&&(y+=b-De),C===0&&(B=y),y+=j.storage}let V=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new V((y-B)/Float32Array.BYTES_PER_ELEMENT),L.__offset=B}}let w=y%b;return w>0&&(y+=b-w),g.__size=y,g.__cache={},this}function v(g,M){let y={boundary:0,storage:0};return typeof g=="number"||typeof g=="boolean"?(y.boundary=4,y.storage=4):g.isVector2?(y.boundary=8,y.storage=8):g.isVector3||g.isColor?(y.boundary=16,y.storage=12):g.isVector4?(y.boundary=16,y.storage=16):g.isMatrix3?(y.boundary=16,y.storage=48):g.isMatrix4?(y.boundary=16,y.storage=64):g.isTexture?Je("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(g)?(y.boundary=16,y.storage=g.byteLength):Je("WebGLRenderer: Unsupported uniform value type.",g),M===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function d(g){let M=g.target;M.removeEventListener("dispose",d),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function f(){for(let g in s)i.deleteBuffer(s[g]);s={},r={}}return{bind:o,update:a,dispose:f}}var ry=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),vi=null;function oy(){return vi===null&&(vi=new Rs(ry,16,16,us,li),vi.name="DFG_LUT",vi.minFilter=gn,vi.magFilter=gn,vi.wrapS=pi,vi.wrapT=pi,vi.generateMipmaps=!1,vi.needsUpdate=!0),vi}var Bl=class{constructor(e={}){let{canvas:t=Gf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:h=!1,outputBufferType:m=Bn}=e;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=o;let v=m,d=new Set([sl,il,nl]),f=new Set([Bn,ai,Ur,zs,el,tl]),g=new Uint32Array(4),M=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},b=null,w=null,x=[],S=[],R=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=yi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,N=!1,L=null,D=null,P=null,B=null;this._outputColorSpace=Tn;let V=0,C=0,J=null,F=-1,j=null,oe=new Ot,fe=new Ot,De=null,ne=new Ke(0),ve=0,Re=t.width,Fe=t.height,pe=1,Ye=null,Dt=null,He=new Ot(0,0,Re,Fe),ee=new Ot(0,0,Re,Fe),X=!1,K=new rs,ge=new La,le=!1,bt=!1,vt=new Rt,Oe=new W,St=new Ot,Gt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},yn=!1;function on(){return J===null?pe:1}let G=n;function jt(A,O){return t.getContext(A,O)}let xt,Pt,Me,zt,ze,Y,E,T,H,ce,Q,ue,ye,re,se,me,U,ae,ie,Se,xe,be,Ge;try{let A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",We,!1),t.addEventListener("webglcontextrestored",tt,!1),t.addEventListener("webglcontextcreationerror",Ae,!1),G===null){let O="webgl2";if(G=jt(O,A),G===null)throw jt(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}rt()}catch(A){throw t.removeEventListener("webglcontextlost",We,!1),t.removeEventListener("webglcontextrestored",tt,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),$e("WebGLRenderer: "+A.message),A}function rt(){xt=new xx(G),xt.init(),xe=new Q_(G,xt),Pt=new ox(G,xt,e,xe),Me=new $_(G,xt),Pt.reversedDepthBuffer&&h&&Me.buffers.depth.setReversed(!0),D=G.createFramebuffer(),P=G.createFramebuffer(),B=G.createFramebuffer(),zt=new vx(G),ze=new O_,Y=new j_(G,xt,Me,ze,Pt,xe,zt),E=new gx(I),T=new bm(G),be=new sx(G,T),H=new _x(G,T,zt,be),ce=new bx(G,H,T,be,zt),ae=new Mx(G,Pt,Y),se=new ax(ze),Q=new F_(I,E,xt,Pt,be,se),ue=new iy(I,ze),ye=new B_,re=new X_(xt),U=new ix(I,E,Me,ce,_,c),me=new K_(I,ce,Pt),Ge=new sy(G,zt,Pt,Me),ie=new rx(G,xt,zt),Se=new yx(G,xt,zt),zt.programs=Q.programs,I.capabilities=Pt,I.extensions=xt,I.properties=ze,I.renderLists=ye,I.shadowMap=me,I.state=Me,I.info=zt}v!==Bn&&(R=new wx(v,t.width,t.height,a,s,r));let de=new Ch(I,G);this.xr=de,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let A=xt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=xt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return pe},this.setPixelRatio=function(A){A!==void 0&&(pe=A,this.setSize(Re,Fe,!1))},this.getSize=function(A){return A.set(Re,Fe)},this.setSize=function(A,O,$=!0){if(de.isPresenting){Je("WebGLRenderer: Can't change size while VR device is presenting.");return}Re=A,Fe=O,t.width=Math.floor(A*pe),t.height=Math.floor(O*pe),$===!0&&(t.style.width=A+"px",t.style.height=O+"px"),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,A,O)},this.getDrawingBufferSize=function(A){return A.set(Re*pe,Fe*pe).floor()},this.setDrawingBufferSize=function(A,O,$){Re=A,Fe=O,pe=$,t.width=Math.floor(A*$),t.height=Math.floor(O*$),this.setViewport(0,0,A,O)},this.setEffects=function(A){if(v===Bn){$e("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let O=0;O<A.length;O++)if(A[O].isOutputPass===!0){Je("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(oe)},this.getViewport=function(A){return A.copy(He)},this.setViewport=function(A,O,$,q){A.isVector4?He.set(A.x,A.y,A.z,A.w):He.set(A,O,$,q),Me.viewport(oe.copy(He).multiplyScalar(on()).round())},this.getScissor=function(A){return A.copy(ee)},this.setScissor=function(A,O,$,q){A.isVector4?ee.set(A.x,A.y,A.z,A.w):ee.set(A,O,$,q),Me.scissor(fe.copy(ee).multiplyScalar(on()).round())},this.getScissorTest=function(){return X},this.setScissorTest=function(A){Me.setScissorTest(X=A)},this.setOpaqueSort=function(A){Ye=A},this.setTransparentSort=function(A){Dt=A},this.getClearColor=function(A){return A.copy(U.getClearColor())},this.setClearColor=function(){U.setClearColor(...arguments)},this.getClearAlpha=function(){return U.getClearAlpha()},this.setClearAlpha=function(){U.setClearAlpha(...arguments)},this.clear=function(A=!0,O=!0,$=!0){let q=0;if(A){let Z=!1;if(J!==null){let Te=J.texture.format;Z=d.has(Te)}if(Z){let Te=J.texture.type,Le=f.has(Te),we=U.getClearColor(),Ce=U.getClearAlpha(),Be=we.r,Qe=we.g,ht=we.b;Le?(g[0]=Be,g[1]=Qe,g[2]=ht,g[3]=Ce,G.clearBufferuiv(G.COLOR,0,g)):(M[0]=Be,M[1]=Qe,M[2]=ht,M[3]=Ce,G.clearBufferiv(G.COLOR,0,M))}else q|=G.COLOR_BUFFER_BIT}O&&(q|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(q|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&G.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),L=A},this.dispose=function(){t.removeEventListener("webglcontextlost",We,!1),t.removeEventListener("webglcontextrestored",tt,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),U.dispose(),ye.dispose(),re.dispose(),Y.dispose(),ze.dispose(),E.dispose(),ce.dispose(),H.dispose(),be.dispose(),Ge.dispose(),Q.dispose(),de.dispose(),de.removeEventListener("sessionstart",Gh),de.removeEventListener("sessionend",Vh),xs.stop()};function We(A){A.preventDefault(),lh("WebGLRenderer: Context Lost."),N=!0}function tt(){lh("WebGLRenderer: Context Restored."),N=!1;let A=zt.autoReset,O=me.enabled,$=me.autoUpdate,q=me.needsUpdate,Z=me.type;rt(),zt.autoReset=A,me.enabled=O,me.autoUpdate=$,me.needsUpdate=q,me.type=Z}function Ae(A){$e("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function At(A){let O=A.target;O.removeEventListener("dispose",At),an(O)}function an(A){qi(A),ze.remove(A)}function qi(A){let O=ze.get(A).programs;O!==void 0&&(O.forEach(function($){Q.releaseProgram($)}),A.isShaderMaterial&&Q.releaseShaderCache(A))}this.renderBufferDirect=function(A,O,$,q,Z,Te){O===null&&(O=Gt);let Le=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,we=ip(A,O,$,q,Z);Me.setMaterial(q,Le);let Ce=$.index,Be=1;if(q.wireframe===!0){if(Ce=H.getWireframeAttribute($),Ce===void 0)return;Be=2}let Qe=$.drawRange,ht=$.attributes.position,Ne=Qe.start*Be,ut=(Qe.start+Qe.count)*Be;Te!==null&&(Ne=Math.max(Ne,Te.start*Be),ut=Math.min(ut,(Te.start+Te.count)*Be)),Ce!==null?(Ne=Math.max(Ne,0),ut=Math.min(ut,Ce.count)):ht!=null&&(Ne=Math.max(Ne,0),ut=Math.min(ut,ht.count));let Jt=ut-Ne;if(Jt<0||Jt===1/0)return;be.setup(Z,q,we,$,Ce);let Nt,Lt=ie;if(Ce!==null&&(Nt=T.get(Ce),Lt=Se,Lt.setIndex(Nt)),Z.isMesh)q.wireframe===!0?(Me.setLineWidth(q.wireframeLinewidth*on()),Lt.setMode(G.LINES)):Lt.setMode(G.TRIANGLES);else if(Z.isLine){let vn=q.linewidth;vn===void 0&&(vn=1),Me.setLineWidth(vn*on()),Z.isLineSegments?Lt.setMode(G.LINES):Z.isLineLoop?Lt.setMode(G.LINE_LOOP):Lt.setMode(G.LINE_STRIP)}else Z.isPoints?Lt.setMode(G.POINTS):Z.isSprite&&Lt.setMode(G.TRIANGLES);if(Z.isBatchedMesh)if(xt.get("WEBGL_multi_draw"))Lt.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let vn=Z._multiDrawStarts,Ue=Z._multiDrawCounts,Cn=Z._multiDrawCount,Mt=Ce?T.get(Ce).bytesPerElement:1,_s=ze.get(q).currentProgram.getUniforms();for(let Mn=0;Mn<Cn;Mn++)_s.setValue(G,"_gl_DrawID",Mn),Lt.render(vn[Mn]/Mt,Ue[Mn])}else if(Z.isInstancedMesh)Lt.renderInstances(Ne,Jt,Z.count);else if($.isInstancedBufferGeometry){let vn=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Ue=Math.min($.instanceCount,vn);Lt.renderInstances(Ne,Jt,Ue)}else Lt.render(Ne,Jt)};function kh(A,O,$,q){L!==null&&A.isNodeMaterial&&L.setObject(q,A),le===!0&&se.setState(A,$,!1),A.transparent===!0&&A.side===_n&&A.forceSinglePass===!1?(A.side=xn,A.needsUpdate=!0,Vr(A,O,q),A.side=hs,A.needsUpdate=!0,Vr(A,O,q),A.side=_n):Vr(A,O,q)}this.compile=function(A,O,$=null){$===null&&($=A),L!==null&&L.renderStart(A,O,$),w=re.get($),w.init(O),S.push(w),$.traverseVisible(function(Z){Z.isLight&&Z.layers.test(O.layers)&&(w.pushLight(Z),Z.castShadow&&w.pushShadow(Z))}),A!==$&&A.traverseVisible(function(Z){Z.isLight&&Z.layers.test(O.layers)&&(w.pushLight(Z),Z.castShadow&&w.pushShadow(Z))}),w.setupLights(),L!==null&&L.updateLights(w.state.lightsArray),bt=this.localClippingEnabled,le=se.init(this.clippingPlanes,bt),le===!0&&se.setGlobalState(this.clippingPlanes,O),L!==null&&me.render(w.state.shadowsArray,$,O);let q=new Set;return A.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let Te=Z.material;if(Te)if(Array.isArray(Te))for(let Le=0;Le<Te.length;Le++){let we=Te[Le];kh(we,$,O,Z),q.add(we)}else kh(Te,$,O,Z),q.add(Te)}),w=S.pop(),L!==null&&L.renderEnd(),q},this.compileAsync=function(A,O,$=null){let q=this.compile(A,O,$);return new Promise(Z=>{function Te(){if(q.forEach(function(Le){let Ce=ze.get(Le).currentProgram;(Ce===void 0||Ce.isReady())&&q.delete(Le)}),q.size===0){Z(A);return}setTimeout(Te,10)}xt.get("KHR_parallel_shader_compile")!==null?Te():setTimeout(Te,10)})};let ec=null;function tp(A){ec&&ec(A)}function Gh(){xs.stop()}function Vh(){xs.start()}let xs=new xd;xs.setAnimationLoop(tp),typeof self<"u"&&xs.setContext(self),this.setAnimationLoop=function(A){ec=A,de.setAnimationLoop(A),A===null?xs.stop():xs.start()},de.addEventListener("sessionstart",Gh),de.addEventListener("sessionend",Vh),this.render=function(A,O){if(O!==void 0&&O.isCamera!==!0){$e("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;L!==null&&L.renderStart(A,O);let $=de.enabled===!0&&de.isPresenting===!0,q=R!==null&&(J===null||$)&&R.begin(I,J);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),de.enabled===!0&&de.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(de.cameraAutoUpdate===!0&&de.updateCamera(O),O=de.getCamera()),A.isScene===!0&&A.onBeforeRender(I,A,O,J),w=re.get(A,S.length),w.init(O),w.state.textureUnits=Y.getTextureUnits(),S.push(w),vt.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?ge.setFromArrayCamera(O):K.setFromProjectionMatrix(vt,Jn,O.reversedDepth),bt=this.localClippingEnabled,le=se.init(this.clippingPlanes,bt),b=ye.get(A,x.length),b.init(),x.push(b),this.info.render.frame++,de.enabled===!0&&de.isPresenting===!0){let Le=I.xr.getDepthSensingMesh();Le!==null&&tc(Le,O,-1/0,I.sortObjects)}tc(A,O,0,I.sortObjects),b.finish(),L!==null&&L.updateLights(w.state.lightsArray),I.sortObjects===!0&&b.sort(Ye,Dt),yn=de.enabled===!1||de.isPresenting===!1||de.hasDepthSensing()===!1,yn&&U.addToRenderList(b,A),this.info.autoReset===!0&&this.info.reset(),le===!0&&se.beginShadows();let Z=w.state.shadowsArray;if(me.render(Z,A,O),le===!0&&se.endShadows(),(q&&R.hasRenderPass())===!1){let Le=b.opaque,we=b.transmissive;if(w.setupLights(),O.isArrayCamera){let Ce=O.cameras;if(we.length>0)for(let Be=0,Qe=Ce.length;Be<Qe;Be++){let ht=Ce[Be];Wh(Le,we,A,ht)}yn&&U.render(A);for(let Be=0,Qe=Ce.length;Be<Qe;Be++){let ht=Ce[Be];Hh(b,A,ht,ht.viewport)}}else we.length>0&&Wh(Le,we,A,O),yn&&U.render(A),Hh(b,A,O)}J!==null&&C===0&&(Y.updateMultisampleRenderTarget(J),Y.updateRenderTargetMipmap(J)),q&&R.end(I),A.isScene===!0&&A.onAfterRender(I,A,O),be.resetDefaultState(),F=-1,j=null,S.pop(),S.length>0?(w=S[S.length-1],Y.setTextureUnits(w.state.textureUnits),le===!0&&se.setGlobalState(I.clippingPlanes,w.state.camera)):w=null,x.pop(),x.length>0?b=x[x.length-1]:b=null,L!==null&&L.renderEnd()};function tc(A,O,$,q){if(A.visible===!1)return;if(A.layers.test(O.layers)){if(A.isGroup)$=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(O);else if(A.isLight)w.pushLight(A),A.castShadow&&w.pushShadow(A);else if(A.isSprite){let Le=O.isArrayCamera?ge:K;if(!A.frustumCulled||A.intersectsFrustum(Le)){q&&St.setFromMatrixPosition(A.matrixWorld).applyMatrix4(vt);let we=ce.update(A),Ce=A.material;Ce.visible&&b.push(A,we,Ce,$,St.z,null,O)}}else if(A.isMesh||A.isLine||A.isPoints){let Le=O.isArrayCamera?ge:K;if(!A.frustumCulled||A.intersectsFrustum(Le)){let we=ce.update(A),Ce=A.material;if(q&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),St.copy(A.boundingSphere.center)):(we.boundingSphere===null&&we.computeBoundingSphere(),St.copy(we.boundingSphere.center)),St.applyMatrix4(A.matrixWorld).applyMatrix4(vt)),Array.isArray(Ce)){let Be=we.groups;for(let Qe=0,ht=Be.length;Qe<ht;Qe++){let Ne=Be[Qe],ut=Ce[Ne.materialIndex];ut&&ut.visible&&b.push(A,we,ut,$,St.z,Ne,O)}}else Ce.visible&&b.push(A,we,Ce,$,St.z,null,O)}}}let Te=A.children;for(let Le=0,we=Te.length;Le<we;Le++)tc(Te[Le],O,$,q)}function Hh(A,O,$,q){let{opaque:Z,transmissive:Te,transparent:Le}=A;w.setupLightsView($),le===!0&&se.setGlobalState(I.clippingPlanes,$),q&&Me.viewport(oe.copy(q)),Z.length>0&&Bo(Z,O,$),Te.length>0&&Bo(Te,O,$),Le.length>0&&Bo(Le,O,$),Me.buffers.depth.setTest(!0),Me.buffers.depth.setMask(!0),Me.buffers.color.setMask(!0),Me.setPolygonOffset(!1)}function Wh(A,O,$,q){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[q.id]===void 0){let Ne=xt.has("EXT_color_buffer_half_float")||xt.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[q.id]=new Ln(1,1,{generateMipmaps:!0,type:Ne?li:Bn,minFilter:Gi,samples:Math.max(4,Pt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:dt.workingColorSpace})}let Te=w.state.transmissionRenderTarget[q.id],Le=q.viewport||oe;Te.setSize(Le.z*I.transmissionResolutionScale,Le.w*I.transmissionResolutionScale);let we=I.getRenderTarget(),Ce=I.getActiveCubeFace(),Be=I.getActiveMipmapLevel();I.setRenderTarget(Te),I.getClearColor(ne),ve=I.getClearAlpha(),ve<1&&I.setClearColor(16777215,.5),I.clear(),yn&&U.render($);let Qe=I.toneMapping;I.toneMapping=yi;let ht=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),w.setupLightsView(q),le===!0&&se.setGlobalState(I.clippingPlanes,q),Bo(A,$,q),Y.updateMultisampleRenderTarget(Te),Y.updateRenderTargetMipmap(Te),xt.has("WEBGL_multisampled_render_to_texture")===!1){let Ne=!1;for(let ut=0,Jt=O.length;ut<Jt;ut++){let Nt=O[ut],{object:Lt,geometry:vn,material:Ue,group:Cn}=Nt;if(Ue.side===_n&&Lt.layers.test(q.layers)){let Mt=Ue.side;Ue.side=xn,Ue.needsUpdate=!0,Xh(Lt,$,q,vn,Ue,Cn),Ue.side=Mt,Ue.needsUpdate=!0,Ne=!0}}Ne===!0&&(Y.updateMultisampleRenderTarget(Te),Y.updateRenderTargetMipmap(Te))}I.setRenderTarget(we,Ce,Be),I.setClearColor(ne,ve),ht!==void 0&&(q.viewport=ht),I.toneMapping=Qe}function Bo(A,O,$){let q=O.isScene===!0?O.overrideMaterial:null;for(let Z=0,Te=A.length;Z<Te;Z++){let Le=A[Z],{object:we,geometry:Ce,group:Be}=Le,Qe=Le.material;Qe.allowOverride===!0&&q!==null&&(Qe=q),we.layers.test($.layers)&&Xh(we,O,$,Ce,Qe,Be)}}function Xh(A,O,$,q,Z,Te){L!==null&&Z.isNodeMaterial&&L.setObject(A,Z),A.onBeforeRender(I,O,$,q,Z,Te),A.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),Z.onBeforeRender(I,O,$,q,A,Te),Z.transparent===!0&&Z.side===_n&&Z.forceSinglePass===!1?(Z.side=xn,Z.needsUpdate=!0,I.renderBufferDirect($,O,q,Z,A,Te),Z.side=hs,Z.needsUpdate=!0,I.renderBufferDirect($,O,q,Z,A,Te),Z.side=_n):I.renderBufferDirect($,O,q,Z,A,Te),A.onAfterRender(I,O,$,q,Z,Te)}function qh(A){let O=0;for(let $ of A)$.texture!==null&&O++;return O}function Vr(A,O,$){O.isScene!==!0&&(O=Gt);let q=ze.get(A),Z=w.state.lights,Te=w.state.shadowsArray,Le=Z.state.version,we=Q.getParameters(A,Z.state,Te,O,$,w.state.lightProbeGridArray),Ce=Q.getProgramCacheKey(we),Be=q.programs;q.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?O.environment:null,q.fog=O.fog;let Qe=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;q.envMap=E.get(A.envMap||q.environment,Qe),q.envMapRotation=q.environment!==null&&A.envMap===null?O.environmentRotation:A.envMapRotation,Be===void 0&&(A.addEventListener("dispose",At),Be=new Map,q.programs=Be,q.programVariants=new Map);let ht=Be.get(Ce);if(ht!==void 0){if(q.currentProgram===ht&&q.lightsStateVersion===Le)return Zh(A,we),ht}else we.uniforms=Q.getUniforms(A),L!==null&&A.isNodeMaterial&&L.build(A,$,we),A.onBeforeCompile(we,I),ht=Q.acquireProgram(we,Ce),Be.set(Ce,ht),q.uniforms=we.uniforms;let Ne=q.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ne.clippingPlanes=se.uniform),Zh(A,we),q.needsLights=rp(A),q.lightsStateVersion=Le,q.needsLights&&(Ne.ambientLightColor.value=Z.state.ambient,Ne.lightProbe.value=Z.state.probe,Ne.sunLights.value=Z.state.sun,Ne.sunLightShadows.value=Z.state.sunShadow,Ne.directionalLights.value=Z.state.directional,Ne.directionalLightShadows.value=Z.state.directionalShadow,Ne.spotLights.value=Z.state.spot,Ne.spotLightShadows.value=Z.state.spotShadow,Ne.rectAreaLights.value=Z.state.rectArea,Ne.ltc_1.value=Z.state.rectAreaLTC1,Ne.ltc_2.value=Z.state.rectAreaLTC2,Ne.pointLights.value=Z.state.point,Ne.pointLightShadows.value=Z.state.pointShadow,Ne.hemisphereLights.value=Z.state.hemi,Ne.sunShadowMatrix.value=Z.state.sunShadowMatrix,Ne.sunShadowCascade.value=Z.state.sunShadowCascade,Ne.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Ne.spotLightMatrix.value=Z.state.spotLightMatrix,Ne.spotLightMap.value=Z.state.spotLightMap,Ne.pointShadowMatrix.value=Z.state.pointShadowMatrix),q.numLightProbeGrids=qh(w.state.lightProbeGridArray),q.currentProgram=ht,q.uniformsList=null,ht}function np(A,O,$,q,Z){let Te=ze.get(A),Le=Te.currentProgram.id+","+q+","+Z,we=Te.programVariants.get(Le);return we===void 0?(we=Vr(A,O,$),Te.programVariants.set(Le,we)):(Te.currentProgram=we,Te.uniformsList=null,Te.outputColorSpace=q,Te.toneMapping=Z),we}function Yh(A){if(A.uniformsList===null){let O=A.currentProgram.getUniforms();A.uniformsList=Or.seqWithValue(O.seq,A.uniforms)}return A.uniformsList}function Zh(A,O){let $=ze.get(A);$.outputColorSpace=O.outputColorSpace,$.batching=O.batching,$.batchingColor=O.batchingColor,$.instancing=O.instancing,$.instancingColor=O.instancingColor,$.instancingMorph=O.instancingMorph,$.skinning=O.skinning,$.morphTargets=O.morphTargets,$.morphNormals=O.morphNormals,$.morphColors=O.morphColors,$.morphTargetsCount=O.morphTargetsCount,$.numClippingPlanes=O.numClippingPlanes,$.numIntersection=O.numClipIntersection,$.vertexAlphas=O.vertexAlphas,$.vertexTangents=O.vertexTangents,$.toneMapping=O.toneMapping}function ip(A,O,$,q,Z){O.isScene!==!0&&(O=Gt),Y.resetTextureUnits();let Te=O.fog,Le=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?O.environment:null,we=J===null?I.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:dt.workingColorSpace,Ce=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,Be=E.get(q.envMap||Le,Ce),Qe=q.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,ht=!!$.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Ne=!!$.morphAttributes.position,ut=!!$.morphAttributes.normal,Jt=!!$.morphAttributes.color,Nt=yi;q.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(Nt=I.toneMapping);let Lt=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,vn=Lt!==void 0?Lt.length:0,Ue=ze.get(q),Cn=w.state.lights;if(le===!0&&(bt===!0||A!==j)){let Bt=A===j&&q.id===F;se.setState(q,A,Bt)}let Mt=!1,_s=!1;q.version===Ue.__version?Ue.needsLights&&Ue.lightsStateVersion!==Cn.state.version||Z.isBatchedMesh&&Ue.batching===!1||!Z.isBatchedMesh&&Ue.batching===!0||Z.isBatchedMesh&&Ue.batchingColor===!0&&Z._colorsTexture===null||Z.isBatchedMesh&&Ue.batchingColor===!1&&Z._colorsTexture!==null||Z.isInstancedMesh&&Ue.instancing===!1||!Z.isInstancedMesh&&Ue.instancing===!0||Z.isSkinnedMesh&&Ue.skinning===!1||!Z.isSkinnedMesh&&Ue.skinning===!0||Z.isInstancedMesh&&Ue.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Ue.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Ue.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Ue.instancingMorph===!1&&Z.morphTexture!==null||Ue.envMap!==Be||q.fog===!0&&Ue.fog!==Te||Ue.numClippingPlanes!==void 0&&(Ue.numClippingPlanes!==se.numPlanes||Ue.numIntersection!==se.numIntersection)||Ue.vertexAlphas!==Qe||Ue.vertexTangents!==ht||Ue.morphTargets!==Ne||Ue.morphNormals!==ut||Ue.morphColors!==Jt||Ue.morphTargetsCount!==vn||Ue.numLightProbeGrids!==qh(w.state.lightProbeGridArray)?Mt=!0:(Ue.outputColorSpace!==we||Ue.toneMapping!==Nt)&&(_s=!0):(Mt=!0,Ue.__version=q.version);let Mn=Ue.currentProgram;(Mt===!0||_s===!0)&&(Mn=_s===!0?np(q,O,Z,we,Nt):Vr(q,O,Z),L&&q.isNodeMaterial&&L.onUpdateProgram(q,Mn,Ue));let ko=!1,Yi=!1,ys=!1,_t=Mn.getUniforms(),mn=Ue.uniforms;if(Me.useProgram(Mn.program)&&(ko=!0,Yi=!0,ys=!0),q.id!==F&&(F=q.id,Yi=!0),ko||j!==A){Me.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),_t.setValue(G,"projectionMatrix",A.projectionMatrix),_t.setValue(G,"viewMatrix",A.matrixWorldInverse);let ln=_t.map.cameraPosition;ln!==void 0&&ln.setValue(G,Oe.setFromMatrixPosition(A.matrixWorld)),Pt.logarithmicDepthBuffer&&_t.setValue(G,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&_t.setValue(G,"isOrthographic",A.isOrthographicCamera===!0),j!==A&&(j=A,Yi=!0,ys=!0)}if(Ue.needsLights&&(Cn.state.sunShadowMap.length>0&&_t.setValue(G,"sunShadowMap",Cn.state.sunShadowMap,Y),Cn.state.directionalShadowMap.length>0&&_t.setValue(G,"directionalShadowMap",Cn.state.directionalShadowMap,Y),Cn.state.spotShadowMap.length>0&&_t.setValue(G,"spotShadowMap",Cn.state.spotShadowMap,Y),Cn.state.pointShadowMap.length>0&&_t.setValue(G,"pointShadowMap",Cn.state.pointShadowMap,Y)),Z.isSkinnedMesh){_t.setOptional(G,Z,"bindMatrix"),_t.setOptional(G,Z,"bindMatrixInverse");let Bt=Z.skeleton;Bt&&(Bt.boneTexture===null&&Bt.computeBoneTexture(),_t.setValue(G,"boneTexture",Bt.boneTexture,Y))}Z.isBatchedMesh&&(_t.setOptional(G,Z,"batchingTexture"),_t.setValue(G,"batchingTexture",Z._matricesTexture,Y),_t.setOptional(G,Z,"batchingIdTexture"),_t.setValue(G,"batchingIdTexture",Z._indirectTexture,Y),_t.setOptional(G,Z,"batchingColorTexture"),Z._colorsTexture!==null&&_t.setValue(G,"batchingColorTexture",Z._colorsTexture,Y));let ni=$.morphAttributes;if((ni.position!==void 0||ni.normal!==void 0||ni.color!==void 0)&&ae.update(Z,$,Mn),(Yi||Ue.receiveShadow!==Z.receiveShadow)&&(Ue.receiveShadow=Z.receiveShadow,_t.setValue(G,"receiveShadow",Z.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&O.environment!==null&&(mn.envMapIntensity.value=O.environmentIntensity),mn.dfgLUT!==void 0&&(mn.dfgLUT.value=oy()),Yi){if(_t.setValue(G,"toneMappingExposure",I.toneMappingExposure),Ue.needsLights&&sp(mn,ys),Te&&q.fog===!0&&ue.refreshFogUniforms(mn,Te),ue.refreshMaterialUniforms(mn,q,pe,Fe,w.state.transmissionRenderTarget[A.id]),Ue.needsLights&&Ue.numLightProbeGrids>0){let Bt=y,ln=0;for(let Ei of w.state.lightProbeGridArray)Ei.texture!==null&&(Bt.textures[ln]=Ei.texture,Bt.min[ln]=Ei.boundingBox.min,Bt.max[ln]=Ei.boundingBox.max,Bt.resolution[ln]=Ei.resolution,ln++);for(let Ei in Bt)Bt[Ei].length=ln;mn.probesSH.value=Bt.textures,mn.probesMin.value=Bt.min,mn.probesMax.value=Bt.max,mn.probesResolution.value=Bt.resolution}Or.upload(G,Yh(Ue),mn,Y)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Or.upload(G,Yh(Ue),mn,Y),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&_t.setValue(G,"center",Z.center),_t.setValue(G,"modelViewMatrix",Z.modelViewMatrix),_t.setValue(G,"normalMatrix",Z.normalMatrix),_t.setValue(G,"modelMatrix",Z.matrixWorld),q.uniformsGroups!==void 0){let Bt=q.uniformsGroups;for(let ln=0,Ei=Bt.length;ln<Ei;ln++){let Kh=Bt[ln];Ge.update(Kh,Mn),Ge.bind(Kh,Mn)}}return Mn}function sp(A,O){A.ambientLightColor.needsUpdate=O,A.lightProbe.needsUpdate=O,A.sunLights.needsUpdate=O,A.sunLightShadows.needsUpdate=O,A.directionalLights.needsUpdate=O,A.directionalLightShadows.needsUpdate=O,A.pointLights.needsUpdate=O,A.pointLightShadows.needsUpdate=O,A.spotLights.needsUpdate=O,A.spotLightShadows.needsUpdate=O,A.rectAreaLights.needsUpdate=O,A.hemisphereLights.needsUpdate=O}function rp(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return J},this.setRenderTargetTextures=function(A,O,$){let q=ze.get(A);q.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),ze.get(A.texture).__webglTexture=O,ze.get(A.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:$,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,O){let $=ze.get(A);$.__webglFramebuffer=O,$.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(A,O=0,$=0){J=A,V=O,C=$;let q=null,Z=!1,Te=!1;if(A){let we=ze.get(A);if(we.__useDefaultFramebuffer!==void 0){Me.bindFramebuffer(G.FRAMEBUFFER,we.__webglFramebuffer),oe.copy(A.viewport),fe.copy(A.scissor),De=A.scissorTest,Me.viewport(oe),Me.scissor(fe),Me.setScissorTest(De),F=-1;return}else if(we.__webglFramebuffer===void 0)Y.setupRenderTarget(A);else if(we.__hasExternalTextures)Y.rebindTextures(A,ze.get(A.texture).__webglTexture,ze.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Qe=A.depthTexture;if(we.__boundDepthTexture!==Qe){if(Qe!==null&&ze.has(Qe)&&(A.width!==Qe.image.width||A.height!==Qe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Y.setupDepthRenderbuffer(A)}}let Ce=A.texture;(Ce.isData3DTexture||Ce.isDataArrayTexture||Ce.isCompressedArrayTexture)&&(Te=!0);let Be=ze.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Be[O])?q=Be[O][$]:q=Be[O],Z=!0):A.samples>0&&Y.useMultisampledRTT(A)===!1?q=ze.get(A).__webglMultisampledFramebuffer:Array.isArray(Be)?q=Be[$]:q=Be,oe.copy(A.viewport),fe.copy(A.scissor),De=A.scissorTest}else oe.copy(He).multiplyScalar(pe).floor(),fe.copy(ee).multiplyScalar(pe).floor(),De=X;if($!==0&&(q=D),Me.bindFramebuffer(G.FRAMEBUFFER,q)&&Me.drawBuffers(A,q),Me.viewport(oe),Me.scissor(fe),Me.setScissorTest(De),Z){let we=ze.get(A.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+O,we.__webglTexture,$)}else if(Te){let we=O;for(let Ce=0;Ce<A.textures.length;Ce++){let Be=ze.get(A.textures[Ce]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+Ce,Be.__webglTexture,$,we)}}else if(A!==null&&$!==0){let we=ze.get(A.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,we.__webglTexture,$)}F=-1};function Jh(A){let O=ze.get(A);return(O.__readFormat!==A.format||O.__readType!==A.type)&&(O.__readFormat=A.format,O.__readType=A.type,O.__formatReadable=Pt.textureFormatReadable(A.format),O.__typeReadable=Pt.textureTypeReadable(A.type)),O}this.readRenderTargetPixels=function(A,O,$,q,Z,Te,Le,we=0){if(!(A&&A.isWebGLRenderTarget)){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ce=ze.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Le!==void 0&&(Ce=Ce[Le],Array.isArray(Ce)&&(Ce=Ce[0])),Ce){Me.bindFramebuffer(G.FRAMEBUFFER,Ce);try{let Be=A.textures[we],Qe=Be.format,ht=Be.type;A.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+we);let Ne=Jh(Be);if(Ne.__formatReadable===!1){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ne.__typeReadable===!1){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=A.width-q&&$>=0&&$<=A.height-Z&&G.readPixels(O,$,q,Z,xe.convert(Qe),xe.convert(ht),Te)}finally{let Be=J!==null?ze.get(J).__webglFramebuffer:null;Me.bindFramebuffer(G.FRAMEBUFFER,Be)}}},this.readRenderTargetPixelsAsync=async function(A,O,$,q,Z,Te,Le,we=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ce=ze.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Le!==void 0&&(Ce=Ce[Le],Array.isArray(Ce)&&(Ce=Ce[0])),Ce)if(O>=0&&O<=A.width-q&&$>=0&&$<=A.height-Z){Me.bindFramebuffer(G.FRAMEBUFFER,Ce);let Be=A.textures[we],Qe=Be.format,ht=Be.type;A.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+we);let Ne=Jh(Be);if(Ne.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ne.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ut=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,ut),G.bufferData(G.PIXEL_PACK_BUFFER,Te.byteLength,G.STREAM_READ),G.readPixels(O,$,q,Z,xe.convert(Qe),xe.convert(ht),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null);let Jt=J!==null?ze.get(J).__webglFramebuffer:null;Me.bindFramebuffer(G.FRAMEBUFFER,Jt);let Nt=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await Hf(G,Nt,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,ut),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,Te),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(ut),G.deleteSync(Nt),Te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,O=null,$=0){let q=Math.pow(2,-$),Z=Math.floor(A.image.width*q),Te=Math.floor(A.image.height*q),Le=O!==null?O.x:0,we=O!==null?O.y:0;Y.setTexture2D(A,0),G.copyTexSubImage2D(G.TEXTURE_2D,$,0,0,Le,we,Z,Te),Me.unbindTexture()},this.copyTextureToTexture=function(A,O,$=null,q=null,Z=0,Te=0){let Le,we,Ce,Be,Qe,ht,Ne,ut,Jt,Nt=A.isCompressedTexture?A.mipmaps[Te]:A.image;if($!==null)Le=$.max.x-$.min.x,we=$.max.y-$.min.y,Ce=$.isBox3?$.max.z-$.min.z:1,Be=$.min.x,Qe=$.min.y,ht=$.isBox3?$.min.z:0;else{let _t=Math.pow(2,-Z);Le=Math.floor(Nt.width*_t),we=Math.floor(Nt.height*_t),A.isDataArrayTexture?Ce=Nt.depth:A.isData3DTexture?Ce=Math.floor(Nt.depth*_t):Ce=1,Be=0,Qe=0,ht=0}q!==null?(Ne=q.x,ut=q.y,Jt=q.z):(Ne=0,ut=0,Jt=0);let Lt=xe.convert(O.format),vn=xe.convert(O.type),Ue;O.isData3DTexture?(Y.setTexture3D(O,0),Ue=G.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Y.setTexture2DArray(O,0),Ue=G.TEXTURE_2D_ARRAY):(Y.setTexture2D(O,0),Ue=G.TEXTURE_2D),Me.activeTexture(G.TEXTURE0),Me.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,O.flipY),Me.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),Me.pixelStorei(G.UNPACK_ALIGNMENT,O.unpackAlignment);let Cn=Me.getParameter(G.UNPACK_ROW_LENGTH),Mt=Me.getParameter(G.UNPACK_IMAGE_HEIGHT),_s=Me.getParameter(G.UNPACK_SKIP_PIXELS),Mn=Me.getParameter(G.UNPACK_SKIP_ROWS),ko=Me.getParameter(G.UNPACK_SKIP_IMAGES);Me.pixelStorei(G.UNPACK_ROW_LENGTH,Nt.width),Me.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Nt.height),Me.pixelStorei(G.UNPACK_SKIP_PIXELS,Be),Me.pixelStorei(G.UNPACK_SKIP_ROWS,Qe),Me.pixelStorei(G.UNPACK_SKIP_IMAGES,ht);let Yi=A.isDataArrayTexture||A.isData3DTexture,ys=O.isDataArrayTexture||O.isData3DTexture;if(A.isDepthTexture){let _t=ze.get(A),mn=ze.get(O),ni=ze.get(_t.__renderTarget),Bt=ze.get(mn.__renderTarget);Me.bindFramebuffer(G.READ_FRAMEBUFFER,ni.__webglFramebuffer),Me.bindFramebuffer(G.DRAW_FRAMEBUFFER,Bt.__webglFramebuffer);for(let ln=0;ln<Ce;ln++)Yi&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,ze.get(A).__webglTexture,Z,ht+ln),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,ze.get(O).__webglTexture,Te,Jt+ln)),G.blitFramebuffer(Be,Qe,Be+Le,Qe+we,Ne,ut,Ne+Le,ut+we,G.DEPTH_BUFFER_BIT,G.NEAREST);Me.bindFramebuffer(G.READ_FRAMEBUFFER,null),Me.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(Z!==0||A.isRenderTargetTexture||ze.has(A)){let _t=ze.get(A),mn=ze.get(O);Me.bindFramebuffer(G.READ_FRAMEBUFFER,P),Me.bindFramebuffer(G.DRAW_FRAMEBUFFER,B);for(let ni=0;ni<Ce;ni++)Yi?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,_t.__webglTexture,Z,ht+ni):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,_t.__webglTexture,Z),ys?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,mn.__webglTexture,Te,Jt+ni):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,mn.__webglTexture,Te),Z!==0?G.blitFramebuffer(Be,Qe,Be+Le,Qe+we,Ne,ut,Ne+Le,ut+we,G.COLOR_BUFFER_BIT,G.NEAREST):ys?G.copyTexSubImage3D(Ue,Te,Ne,ut,Jt+ni,Be,Qe,Le,we):G.copyTexSubImage2D(Ue,Te,Ne,ut,Be,Qe,Le,we);Me.bindFramebuffer(G.READ_FRAMEBUFFER,null),Me.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else ys?A.isDataTexture||A.isData3DTexture?G.texSubImage3D(Ue,Te,Ne,ut,Jt,Le,we,Ce,Lt,vn,Nt.data):O.isCompressedArrayTexture?G.compressedTexSubImage3D(Ue,Te,Ne,ut,Jt,Le,we,Ce,Lt,Nt.data):G.texSubImage3D(Ue,Te,Ne,ut,Jt,Le,we,Ce,Lt,vn,Nt):A.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,Te,Ne,ut,Le,we,Lt,vn,Nt.data):A.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,Te,Ne,ut,Nt.width,Nt.height,Lt,Nt.data):G.texSubImage2D(G.TEXTURE_2D,Te,Ne,ut,Le,we,Lt,vn,Nt);Me.pixelStorei(G.UNPACK_ROW_LENGTH,Cn),Me.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Mt),Me.pixelStorei(G.UNPACK_SKIP_PIXELS,_s),Me.pixelStorei(G.UNPACK_SKIP_ROWS,Mn),Me.pixelStorei(G.UNPACK_SKIP_IMAGES,ko),Te===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&G.generateMipmap(Ue),Me.unbindTexture()},this.initRenderTarget=function(A){ze.get(A).__webglFramebuffer===void 0&&Y.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Y.setTextureCube(A,0):A.isData3DTexture?Y.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Y.setTexture2DArray(A,0):Y.setTexture2D(A,0),Me.unbindTexture()},this.resetState=function(){V=0,C=0,J=null,Me.reset(),be.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=dt._getUnpackColorSpace()}};function Id(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new Vt;c.morphTargetsRelative=a;let l=0;for(let u=0;u<i.length;++u){let p=i[u],h=0,m=0;if(t!==(p.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let _ in p.attributes){if(!n.has(_))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+_+'" attribute exists among all geometries, or in none of them.'),null;r[_]===void 0&&(r[_]=[]),r[_].push(p.attributes[_]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==p.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let _ in p.morphAttributes){if(!s.has(_))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(p.morphAttributes[_].length!==i[0].morphAttributes[_].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+_+'" morph attribute.'),null;o[_]===void 0&&(o[_]=[]),o[_].push(p.morphAttributes[_]),m++}if(m!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let _;if(t)_=p.index.count;else if(p.attributes.position!==void 0)_=p.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,_,u),l+=_}}if(t){let u=0,p=[];for(let h=0;h<i.length;++h){let m=i[h].index;for(let _=0;_<m.count;++_)p.push(m.getX(_)+u);u+=i[h].attributes.position.count}c.setIndex(p)}for(let u in r){let p=Rd(r[u]);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,p)}for(let u in o){let p=o[u][0].length;if(p!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let h=0;h<p;++h){let m=[];for(let v=0;v<o[u].length;++v)m.push(o[u][v][h]);let _=Rd(m);if(!_)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(_)}}}return c}function Rd(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){let u=i[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let o=new e(r),a=new en(o,t,n),c=0;for(let l=0;l<i.length;++l){let u=i[l];if(u.isInterleavedBufferAttribute){let p=c/t;for(let h=0,m=u.count;h<m;h++)for(let _=0;_<t;_++){let v=u.getComponent(h,_);a.setComponent(h+p,_,v)}}else o.set(u.array,c);c+=u.count*t}return s!==void 0&&(a.gpuType=s),a}var ay=`
uniform sampler2D field;
uniform float phase,seed,heat;
varying vec2 st;
void main(){
 vec2 p=2.*st-1.;
 vec2 q=p*.29+vec2(seed,seed*.32-phase*.47);
 float f=texture2D(field,q*.46).r*.55+texture2D(field,q+phase*.12).r*.29+texture2D(field,q*2.5).r*.16;
 float r=length(p)+(f-.5)*.68;
 float a=(1.-smoothstep(.39,1.,r))*(1.-smoothstep(.42,1.,phase));
 vec3 c=mix(vec3(.052,.063,.083),vec3(.36,.40,.47),clamp(f-p.y*.18+phase*.32,0.,1.));
 if(heat>0.){
  float t=1.22-1.7*phase-.65*r+(f-.5)*1.35;
  c=mix(c,vec3(.88,.078,.005),smoothstep(.03,.26,t));
  c=mix(c,vec3(1.,.45,.045),smoothstep(.27,.65,t));
  c=mix(c,vec3(1.,.97,.73),smoothstep(.61,.97,t));
 }else if(heat<0.){
  c=mix(vec3(.28,.42,.59),vec3(1.),f+.19-.18*p.y);
  a*=.76;
 }
 gl_FragColor=vec4(c,a);
 #include <colorspace_fragment>
}`,ly=`varying vec2 st;
void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,sn=Math.random,jn=W;function Pd(i,e){let t=new Kn,n=new Rs(Uint8Array.from({length:4096},()=>sn()*256),64,64,Fr);n.wrapS=n.wrapT=ss,n.magFilter=n.minFilter=gn,n.needsUpdate=!0;let s=b=>(i.add(b),b.visible=!1,b),r=[],o=[],a=[],c=[],l=new go(16744489,0,24,1.65);i.add(l);let u=0,p=new $t,h=new jn(0,0,1),m=new Ke,_=s(new Is(new _i,new Yt,380)),v=s(new Is(t,new zn({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-1,vertexShader:"varying vec2 st;void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 st;
   void main(){
    vec2 p=st*2.-1.;float v=atan(p.y,p.x);
    float d=length(p)+.055*sin(v*17.)+.087*cos(7.*v);
    float edge=smoothstep(.37,.53,d);
    gl_FragColor=vec4(mix(vec3(.014,.019,.028),vec3(.56,.63,.7),edge),1.-smoothstep(.4,.93,d));
    #include <colorspace_fragment>
   }`}),80));_.frustumCulled=v.frustumCulled=!1;function d(b,w,x,S,R){let I=r.find(L=>!L.visible);if(!I&&r.length<76&&(I=s(new Ut(t,new zn({uniforms:{phase:{value:0},field:{value:n},seed:{value:0},heat:{value:0}},vertexShader:ly,fragmentShader:ay,transparent:!0,depthWrite:!1}))),r.push(I)),!I)return;let N=I.material.uniforms;N.heat.value=R,N.seed.value=sn()*47,I.position.copy(b),Object.assign(I,{visible:!0,velocity:w,size:x,life:S,age:0,spin:sn()*6})}function f(b,w,x,S,R,I,N){for(let L=0;L<x;L++){let D=new jn(sn()-.5,sn()-.4,sn()-.5).normalize();D.dot(w)<0&&D.reflect(w),D.addScaledVector(w,.18).multiplyScalar(R*(.34+sn()*.69)),a.length===_.instanceMatrix.count&&a.shift(),a.push({p:b.clone(),v:D,life:(.22+sn()*.42)*(R>12?1.75:1),color:S[L%S.length],size:I*(.45+sn()),hot:N})}}function g(b,w){if(b.k==="fire")for(let[D,P,B,V,C]of b.impacts||[]){if(b.i!==w&&["suit","vehicle"].includes(V))continue;let J=new jn;C&&J.setComponent(Math.abs(C)-1,Math.sign(C));let F=V==="snow"||V==="ice",j=V==="pine"||V==="lodge",oe=["freight","door","rail","vehicle","crane","case"].includes(V),fe=new jn(D,P,B).addScaledVector(J,V==="freight"?.104:V==="snow"?.052:.03),De=b.gun===1?1.55:b.gun===3?.74:1;C&&!["pine","door"].includes(V)&&(c.length===80&&c.shift(),p.position.copy(fe),p.quaternion.setFromUnitVectors(h,J),p.rotateZ(sn()*6),p.scale.setScalar(De*(F?.29:.21)),p.updateMatrix(),c.push({matrix:p.matrix.clone(),life:F?6:24}));let ne=F?[14874879,8826325,16777215]:j?[8934960,13804398,4731430]:oe?[16757049,16740387,16775365]:V==="suit"?[16304539,5596538,13625851]:[11188167,5854552,15002354];f(fe,J,b.gun===3?5:oe?17:11,ne,oe?10:5,oe?.022*De:.044*De,oe),d(fe,J.clone().multiplyScalar(.56).add(new jn(.23,.61,0)),De*(F?1.3:.8),F?.61:.37,F?-1:0)}if(!["blast","burst","pulse"].includes(b.k))return;let x=b.k==="blast",S=b.k==="pulse"&&b.type!==4,R=x?1.48:S?.53:.91,I=new jn(b.x,b.y+.52,b.z);for(let D=0;D<(S?5:11);D++){let P=D*2.4,B=sn()*1.55*R,V=new jn(Math.cos(P)*B,sn()*1.7*R,Math.sin(P)*B);d(I.clone().addScaledVector(V,.52),V.add(new jn(.45,1.47,0)),R*(3+sn()*4),S?.89:1.25+sn()*1.1,S?-1:1)}let N=new jn;f(I,N,95,S?[13236991,5229300]:[16774565,16752676,16731919],20*R,.043,!0),f(I,N,34,[3490646,1778740,10001824],14*R,.13,!1);let L=o.find(D=>!D.visible);!L&&o.length<6&&(L=s(new Ut(new Ds(.94,1,64),new Yt({transparent:!0,side:_n,depthWrite:!1,blending:_o}))),o.push(L)),L&&(L.position.copy(I),L.rotation.x=-Math.PI/2,L.material.color.set(S?8977151:16763783),L.age=0,L.visible=!0,L.radius=R*8),l.position.copy(I),l.color.set(S?9038591:16746795),l.intensity=R*120,u=Math.max(u,.047*R*Math.max(0,1-e.position.distanceTo(I)/28))}let M=-1;function y(b,w){if(w.time-M>.14){M=w.time;for(let S of w.fires)if(w.time>=S.start)for(let R=-4;R<=4;R++){let I=S.x+3.75*R,N=S.z+(sn()-.5)*5,L=ft(I,N,w.map);for(let P of w.ceilings)Math.abs(I-P.x)<P.w&&Math.abs(N-P.z)<P.d&&(L=Math.max(L,P.h));let D=new jn(I,L+.6,N);d(D,new jn(.5,4+sn()*2,.18),5+sn()*2,.79,1),f(D,new jn(0,1,0),2,[16759361,16730640],6,.034,!0)}}l.intensity*=Math.exp(-b*9),e.rotateX((sn()-.5)*u),e.rotateZ((sn()-.5)*u),u*=Math.exp(-b*7);for(let S of r)if(S.visible){let R=(S.age+=b)/S.life;if(R>=1){S.visible=!1;continue}S.material.uniforms.phase.value=R,S.position.addScaledVector(S.velocity,b),S.scale.setScalar(S.size*(.2+.53*(1-Math.exp(-R*10))+.44*R)),S.quaternion.copy(e.quaternion),S.rotateZ(S.spin+R*.55)}for(let S of o)if(S.visible){let R=(S.age+=b)/.49;S.scale.setScalar(S.radius*Math.sqrt(R)),S.visible=R<1,S.material.opacity=.69*(1-R)}let x=0;for(let S=a.length-1;S>=0;S--){let R=a[S];if((R.life-=b)<=0){a.splice(S,1);continue}R.v.y-=b*13,R.p.addScaledVector(R.v,b),R.v.multiplyScalar(Math.exp(-b*1.8));let I=R.size*Math.min(1,R.life*7);p.position.copy(R.p),p.quaternion.setFromUnitVectors(h,R.v.clone().normalize()),p.scale.set(I,I,R.hot?I*(1+R.v.length()*.72):I*1.55),p.updateMatrix(),_.setMatrixAt(x,p.matrix),_.setColorAt(x++,m.set(R.color))}_.visible=!!x,_.count=x,x&&(_.instanceMatrix.needsUpdate=_.instanceColor.needsUpdate=!0),x=0;for(let S=c.length-1;S>=0;S--)(c[S].life-=b)<=0?c.splice(S,1):v.setMatrixAt(x++,c[S].matrix);v.count=x,v.visible=!!x,v.instanceMatrix.needsUpdate=!0}return{event:g,draw:y,dispose(){n.dispose(),_.dispose(),v.dispose()}}}function Ld(i){let e=Array.from({length:6},Au),t=new $t,n=new Ke,s=new Ke(15017499),r=new Ke(16768323),o=new Is(new Kn(.246,.49).rotateX(-Math.PI/2),new zn({depthWrite:!1,transparent:!0,vertexShader:`varying vec2 coords;varying vec3 tint;
   void main(){coords=uv;tint=instanceColor;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 coords;varying vec3 tint;
   void main(){
    vec2 p=coords*2.-1.;
    float sole=length(vec2(p.x,(p.y-.35)*1.56));
    float heel=length(vec2(p.x*1.29,(p.y+.63)*2.85));
    float edge=min(sole,heel);
    float tread=step(.23,fract((p.y-.23*abs(p.x))*4.));
    gl_FragColor=vec4(tint*(.52+.48*tread),(1.-smoothstep(.82,1.,edge))*tint.r);
    #include <colorspace_fragment>
   }`}),384);return o.frustumCulled=!1,o.visible=!1,i.add(o),{dispose(){o.dispose()},draw(a,c,l){let u=0;for(let p of a.players)if(p.i%2!==c.i%2)for(let h of e[p.i](a.time,c,p)){let m=(g,M)=>h.roof?h.y:ft(g,M,a.map),_=m(h.x,h.z),v=(m(h.x+.2,h.z)-m(h.x-.2,h.z))/.4,d=(m(h.x,h.z+.2)-m(h.x,h.z-.2))/.4;t.position.set(h.x,_+.068,h.z),t.quaternion.setFromUnitVectors(new W(0,1,0),new W(-v,1,-d).normalize()),t.rotateY(-h.yaw),t.updateMatrix();let f=Math.max(0,1-(a.time-h.at)/10);o.setMatrixAt(u,t.matrix),o.setColorAt(u++,n.copy(s).lerp(r,f*f).multiplyScalar(Math.min(1,f*3)))}o.visible=u>0,o.count=u,u&&(o.instanceMatrix.needsUpdate=o.instanceColor.needsUpdate=!0)}}}var ks=new Map,Vl=new Map;function Ve(i,e=0,t=0,n=0){let s=new Di;return i.add(s),s.position.set(e,t,n),s}function Wt(i,e,t,n,s,r,o,a,c,l=0,u=0,p=0){Vl.has(e)||Vl.set(e,e==="box"?new _i:e==="orb"?new Tr(1,16,12):e==="puff"?new wr(1,0):e==="ring"?new Ar(.54,.105,9,32):e==="cyl"?new Ls(1,1,1,16):new ho(1,1,e==="peak"?5:12)),ks.has(t)||ks.set(t,t===at?new Yt({color:t}):new ki({color:t}));let h=new Ut(Vl.get(e),ks.get(t));return i.add(h),h.position.set(n,s,r),h.scale.set(o,a,c),h.rotation.set(l,u,p),h}var z=(i,...e)=>Wt(i,"box",...e),pt=(i,...e)=>Wt(i,"orb",...e),it=(i,...e)=>Wt(i,"cyl",...e),Po=(i,...e)=>Wt(i,"cone",...e),Hl=(i,...e)=>Wt(i,"ring",...e);function Et(i){let e=[],t=i.matrixWorld.clone();i.updateWorldMatrix(!0,!0),t.copy(i.matrixWorld).invert(),i.traverse(s=>{if(!s.isMesh)return;let r=s.geometry.index?s.geometry.toNonIndexed():s.geometry.clone();r.applyMatrix4(t.clone().multiply(s.matrixWorld)),r.deleteAttribute("uv");let o=new Float32Array(r.attributes.position.count*3),a=s.material.color.clone();s.material.isMeshBasicMaterial&&a.multiplyScalar(2.9);for(let c=0;c<o.length;c+=3)a.toArray(o,c);r.setAttribute("color",new en(o,3)),e.push(r)}),i.clear();let n=new Ut(Id(e),new ki({vertexColors:!0}));return n.castShadow=n.receiveShadow=!0,i.add(n),n}var at=16760412,Zt=14806522,ke=5662069,Xt=1251872,Ie=2371645,Ht=922910,fs=2246234,ct=15688994,fn=12701146,Gs=11962450,Pe=Math.PI;function Tt(i,e,t,n,s,r=s){let o=new W(...t),a=new W(...n).sub(o),c=z(i,e,...o.addScaledVector(a,.5).toArray(),s,a.length(),r);return c.quaternion.setFromUnitVectors(new W(0,1,0),a.normalize()),c}function Dd(i,e,t,n,s){let r=Ve(i,e,0,t);r.scale.setScalar(n/10),z(r,4668729,0,4,0,.48,8,.48);for(let o=0;o<8;o++){let a=1.7-o*.19,c=1+o*1.06;Wt(r,"peak",2178370,0,c+1,0,a,3.7,a,0,o);for(let l=0;l<6;l++){let u=l*Pe/3+o,p=Math.cos(u)*a,h=Math.sin(u)*a;Wt(r,"puff",2377549,.62*p,c,.62*h,a*.41,.65,a*.73,.42,Pe/2-u,.1),Wt(r,"puff",s()<.3?12045534:Zt,.61*p,c+.47,.61*h,a*.43,.46,a*.71,.43,Pe/2-u,.1)}}}function cy(i,e){let t=91,n=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,s=Ve(e),r=Ve(e),o=new fo,a=o.load("snow.webp");a.wrapS=a.wrapT=ss,a.colorSpace=Tn,a.anisotropy=4;let c=o.load("range.webp");c.wrapS=mr,c.repeat.set(2,1),c.colorSpace=Tn;let l=new Ut(new Tr(505,96,64),new Yt({side:xn,map:c,color:[16775672,8492992,13952760][i.map],fog:!1})),u=l.geometry.attributes.uv;for(let f=0;f<u.count;f++){let g=u.getY(f)-.5;u.setY(f,.45+.55*Math.tanh(g*5.6))}l.rotation.y=.86,l.visible=!!c.image,e.add(l),l.userData.grain=a;let p=document.createElement("canvas");p.width=p.height=1024;let h=p.getContext("2d");h.fillStyle="#fff",h.fillRect(0,0,1024,1024),h.translate(512,512),h.scale(4,1024/448);for(let f=-88;f<88;f+=2)for(let g=-160;g<160;g+=2)Nn(f,g,i.map)<-.8&&(h.fillStyle="#98bfd3",h.fillRect(f,g,2.03,2.03));for(let f of[-77,-47,-7,0,7,47,77]){for(let g of[-.7,.7])h.fillStyle="#e0e7ed",h.fillRect(f+g,-200,.35,400);for(let g=-200;g<200;g+=.55)h.fillStyle="#e7ebef",h.fillRect(f-.35,g,.78,.25)}for(let f of i.walls)if(!f.base)for(let g=0;g<7;g++){let M=g*.35;h.fillStyle="rgba(22,47,76,.115)",h.fillRect(f.x-f.w-M,f.z-f.d-M,2*(f.w+M),2*(f.d+M))}for(let f of i.caves){let g=h.createLinearGradient(f.x-6,f.z,f.x+6,f.z);g.addColorStop(0,"#235c82"),g.addColorStop(.5,"#6bb4c9"),g.addColorStop(1,"#22618a"),h.fillStyle=g,h.fillRect(f.x-10,f.z-f.d,20,f.d*2);for(let M=-1;M<=1;M+=2)h.fillStyle="#94dbea",h.fillRect(f.x-4,f.z+M*(f.d+1),8,.46)}let m=new Kn(256,448,128,224),_=m.attributes.position;for(let f=0;f<_.count;f++)_.setZ(f,Nn(_.getX(f),-_.getY(f),i.map));m.computeVertexNormals();let v=new Ut(m,new ki({map:new Sr(p),color:14740983}));v.receiveShadow=!0,v.rotation.x=-Pe/2,e.add(v);function d(f){f.onBeforeCompile=g=>{g.uniforms.snowGrain={value:a},g.vertexShader=`varying vec3 vWorld;
`+g.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vWorld=(modelMatrix*vec4(position,1.)).xyz;`),g.fragmentShader=`uniform sampler2D snowGrain;varying vec3 vWorld;
`+g.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
   vec3 p=vWorld*.092; vec2 uv=p.xz+p.y*vec2(.75,.74);
   vec3 frost=texture2D(snowGrain,uv).rgb;
   vec3 flecks=texture2D(snowGrain,uv*4.1).rgb;
   diffuseColor.rgb *= (.39+.91*frost)*(.73+.47*flecks);
   float cap=smoothstep(.35,.94,diffuseColor.b);
   float drift=sin(uv.y*69.+uv.x*21.+frost.r*6.);
   diffuseColor.rgb+=cap*(vec3(.035,.054,.08)*drift+vec3(.17,.21,.24)*smoothstep(.77,.95,flecks.r));
   `)}}d(v.material);for(let f of[1,-1]){let g=Ve(s,48*f,0,47*f);f<0&&(g.rotation.y=Pe),z(g,ke,0,2.49,-5,10,5,10),z(g,ke,0,2.32,9,10,.36,Math.hypot(18,5),Math.atan(5/18));for(let M=0;M<18;M++){z(g,Ie,0,5.02-M*5/18,M,9.9,.058,.14,.27);for(let y of[-1,1])z(g,M%3?fn:ct,y*4.3,5.05-M*5/18,M,.38,.03,.87,.27)}}for(let f=0;f<4;f++){let g=Ve(s);g.rotation.y=f*Pe/2;let M=f%2?200:88,y=f%2?88:200;for(let b=-M;b<M;b+=8){let w=f%2?Nn(y,-b,i.map):0;z(g,ke,b,w+1,y+.5,.23,3.3,.23),z(g,ct,b,w+2.3,y+.5,.29,.4,.29);for(let x of[.5,1.7])Tt(g,ke,[b,w+x,y+.5],[b+8,x+(f%2?Nn(y,-b-8,i.map):0),y+.5],.09);Wt(g,"puff",n()<.5?9874105:Zt,b,0,y+14+n()*6,12,2+n()*12,11,0,n(),.16),n()<.35&&Dd(r,Math.cos(g.rotation.y)*b+Math.sin(g.rotation.y)*(y+6),Math.cos(g.rotation.y)*(y+6)-Math.sin(g.rotation.y)*b,9+n()*9,n)}}if(i.hold)for(let f=0;f<64;f++){let g=Ve(s);g.rotation.y=2*Pe*f/64,z(g,at,0,.082,In.r,1.07,.14,.29),f%8===0&&(it(g,Ie,0,.76,In.r,.105,1.54,.105),it(g,at,0,1.32,In.r,.133,.67,.133))}for(let f of i.roofs){let g=Ve(s,f.x,0,f.z);if(f.j<0&&(g.rotation.y=Pe),f.tower){for(let M of[-1,1]){for(let y of[-1,1]){z(g,ct,7.48*M,7.64,.6*y,.16,15.28,.14),z(g,ke,6*M,7,4*y,.84,14,.84);for(let b=1;b<14;b+=4)z(g,ct,6*M,b,4*y,.9,.39,.9)}for(let y=.23;y<14.9;y+=.39)z(g,fn,M*7.52,y,0,.17,.087,1.24);for(let y of[6.4,13.7]){z(g,Ie,0,y,4*M,12.75,.43,.74),z(g,ke,6*M,y,0,.66,.46,8.4);for(let b of[-1,1])Tt(g,ke,[-6*b,y-6,4*M],[6*b,y,4*M],.22),Tt(g,ke,[6*M,y-6,-4*b],[6*M,y,4*b],.22)}z(g,ct,0,14.1,5.31*M,14.6,.29,.1);for(let y=-5;y<=5;y+=2)z(g,at,y,14.1,5.38*M,.85,.13,.12)}it(g,Ie,3.7,18,2,.075,5.8,.075),pt(g,at,3.7,20.95,2,.18,.21,.18),z(g,ct,2.83,20.3,2,1.76,.85,.08),z(g,fn,2.83,20.3,2,.3,.85,.1);continue}for(let M of[-1,1]){z(g,ct,-7.49,2.68,M*.63,.14,5.34,.14);for(let y of[1,3.6])z(g,Ie,-7.23,y,M*.63,.51,.15,.15);z(g,ke,M*6.9,2.17,5.31,.25,4.4,.24),z(g,at,M*5.45,4.12,5.38,1.95,.18,.18),z(g,ct,M*4,5.16,-5.12,5.45,.18,.05)}for(let M=.24;M<4.75;M+=.39)z(g,fn,-7.52,M,0,.15,.082,1.28);for(let M of[[1,5],[6.65,1]]){let y=Ve(g,M[0],0,M[1]);M[0]>3&&(y.rotation.y=Pe/2);for(let b of[-1,1]){z(y,Ie,2.11*b,1.55,0,.25,3.1,.84);for(let w=0;w<6;w++)z(y,ct,2.11*b,.26+w*.47,0,.26,.2,.85,0,0,-.34)}z(y,Ie,0,3.21,0,4.62,.41,1);for(let b of[-1,1])z(y,at,0,3.24,.51*b,2.9,.107,.07)}}for(let f of i.solid){if(["door","cliff","spire","vault"].includes(f.k))continue;let{k:g,x:M,z:y,w:b,d:w,h:x,base:S}=f;if(g==="pine"){Dd(Ve(r,M,Nn(M,y,i.map),y),0,0,9+n()*4,n);continue}let R=Ve(s,M,S,y);x-=S,b<w&&(R.rotation.y=Pe/2,[b,w]=[w,b]);let I=["lab","lodge","radar","shed"].includes(g),N=I?[9872817,4544880,6636601][i.map]:g==="freight"?[10963763,2775408,5333093,8806977][Math.floor(n()*4)]:g==="crane"?14710816:g==="case"?5067852:8622235;if(z(R,N,0,x/2,0,b*2,x,w*2),z(R,Zt,0,x+.035,0,b*2+.07,.09,w*2+.07),!((g==="rail"||g==="barrier"||g==="roof")&&(z(R,g==="barrier"?ct:Ie,0,x-.19,0,b*2+.05,.15,w*2+.06),g==="rail"))){if(g==="rock")for(let L=0;L<6;L++)Wt(R,"puff",L<5?6450808:Zt,n()-.5,x*(L===5?.92:n()*.47),n()-.5,b*1.35,x*(L===5?.21:.64),w*1.32,.08,.25,n()*.32);if(g==="crane"&&(z(R,N,0,x-1,-9,2,1.2,26),z(R,Ie,0,x-.8,-18,1,1.6,2),z(R,Xt,0,x-3.5,-18,.07,5,.07),z(R,ct,0,x-6,-18,1,.6,1),z(R,ke,0,x+1,0,3,2,4),Tt(R,ke,[0,x+2,0],[0,x,-20],.11)),g==="lab"||g==="shed"){let L=Ve(R,-b*.54,x,-w*.47);for(let D of[-1,1]){Tt(L,ke,[D*.97,0,0],[D*.32,8,0],.106);for(let P=0;P<4;P++)Tt(L,ke,[D*(.97-.163*P),2*P,0],[-D*(.81-.163*P),2*P+2,0],.064)}z(L,Xt,0,7.15,0,1.73,.12,.12),z(L,at,0,8.24,0,.19,.19,.19),Tt(L,ke,[0,0,0],[0,10,0],.07)}if(g==="radar"){it(R,Ie,0,x+.66,0,3.75,1.32,3.75),Wt(R,"puff",Zt,0,x+3,0,5.7,5.7,5.7).geometry=hy;for(let L=0;L<10;L++)z(R,L%2?at:ke,Math.cos(L*Pe/5)*3.78,x+.85,Math.sin(L*Pe/5)*3.78,.25,.25,.25)}if(I)if(z(R,Ie,0,x-.25,0,b*2+.36,.4,w*2+.36),g==="lodge"){for(let L of[-1,1])for(let D=0;D<12;D++)z(R,N,L*(b-.04),x+D*.18,0,.13,.19,2*w*(1-D/12));for(let L of[-1,1])z(R,Zt,0,x+1.05,L*w*.52,2*b+1,.33,w*1.25,L*Math.atan(2.3/w));z(R,Xt,b*.5,x+.9,1,.9,3.6,.86)}else{z(R,ke,b*.42,x+.71,0,3,1.4,2.7),z(R,Zt,b*.42,x+1.44,0,3.15,.13,2.88);for(let L=0;L<6;L++)z(R,Ie,b*.42,x+.3+L*.15,1.37,2.61,.077,.04);z(R,ke,-b+.8,x+3,0,.14,6,.14);for(let L=0;L<4;L++)z(R,L===3?at:ke,-b+.8,x+4.4+L*.5,0,L===3?.28:1.5,.16,.16)}for(let L of[-1,1]){let D=Ve(R,0,0,w*L);if(L===-1&&(D.rotation.y=Pe),I){for(let P=-b+.2;P<b;P+=.57)z(D,N,P,x/2,.024,.058,x,.064);z(D,Ie,0,.4,.06,b*2,.8,.14),z(D,g==="lodge"?3288619:ct,0,x-1,.056,b*2,.48,.14);for(let P=-b+.7;P<b-1.6;P+=2.35){z(D,Ie,P+1,x-2.1,.105,2.21,1.33,.14);for(let B of[-1,1])z(D,n()<.19?at:fs,P+1+.51*B,x-2.1,.186,.925,1.09,.04);z(D,Zt,P+1,x-2.78,.19,2.26,.1,.25)}z(D,ke,0,1.5,.2,2,3,.23),z(D,Xt,0,1.41,.32,1.69,2.79,.12),z(D,at,0,2.97,.39,1.48,.117,.19),z(D,Gs,.5,1.2,.38,.29,.07,.15)}if(g==="freight"||g==="case"){for(let P=-b+.25;P<b;P+=.4)z(D,new Ke(N).multiplyScalar(.72).getHex(),P,x/2,.035,.19,x-.24,.087);for(let P of[-1,1])z(D,Ie,P*(b-.12),x*.5,.066,.18,x,.16),z(D,g==="case"?Gs:fn,P*(b-.32),x-.4,.108,.24,.39,.04),z(R,Ie,b*L,x*.5,P*w*.53,.08,x,.11);for(let P=0;P<=x;P+=2.7)z(D,Ie,0,P,.05,b*2,.14,.14);z(D,fn,-b*.55,x-.7,.11,1,.62,.05);for(let P=0;P<4;P++)z(D,Ie,-b*.55,x-.52-.1*P,.14,.8-P%2*.25,.045,.03)}if(g==="wall"||g==="lintel"){for(let P=-b+.25;P<b;P+=2.1)z(D,ke,P,x*.5,.03,.16,x,.07);z(D,ct,0,x-.52,.05,2*b,.25,.08)}}}}for(let f of i.pads)if(f.type==="tank"){let g=Ve(s,f.x,.015,f.z);z(g,ke,0,0,0,5.8,.05,7.5);for(let M of[-1,1])for(let y=-3;y<=3;y++)z(g,at,M*2.53,.04,y,.56,.05,.48,0,-M*.3)}for(let f of i.pads)if(f.type==="heli"){let g=Ve(s,f.x,.01,f.z);it(g,ke,0,0,0,5.2,.04,5.2);for(let M of[-1,1])z(g,fn,M,.032,0,.48,.02,3.7);z(g,fn,0,.032,0,2,.02,.43);for(let M=0;M<32;M++){let y=M*Pe/16;z(g,M%4?fn:ct,4.6*Math.sin(y),.032,4.6*Math.cos(y),.89,.03,.26,0,y)}}by(e,s,i,d),d(Et(s).material),Et(r);for(let f of[-1,1]){let g=document.createElement("canvas");g.width=512,g.height=160;let M=g.getContext("2d");M.fillStyle="#18242f",M.fillRect(0,0,512,160),M.fillStyle="#e8edef",M.font="bold 92px Arial",M.fillText(["KST","DRF","GHP"][i.map]+"    "+(f>0?"01":"02"),25,103),M.fillStyle="#e17834";for(let b=0;b<10;b++)M.fillRect(24+47*b,124,33,11);let y=new Ut(new Kn(3.34,1.04),new ki({map:new Sr(g)}));e.add(y),y.rotation.y=f===1?0:Pe,y.position.set(3*f,1.59,56.64*f)}return l}var hy=new wr(1,3);function uy(i){let e=Ve(i),t=Ve(e),n=5465695,s=11846338;z(t,Ie,0,.8,0,3.52,1.14,5.45),z(t,n,0,1.26,0,3.85,.56,5.64),z(t,s,0,1.36,-2.77,3.68,.26,.94,-.42),z(t,ke,0,.97,-2.91,2.46,.35,.25);for(let a of[-1,1]){z(t,Xt,1.59*a,.57,0,.94,1.03,5.43);for(let c=-3;c<=3;c++)it(t,ke,2.056*a,.57,c*.737,.378,.086,.378,0,0,Pe/2),it(t,Ie,2.111*a,.57,c*.737,.184,.06,.184,0,0,Pe/2);for(let c=0;c<17;c++)z(t,Ht,1.64*a,.082,(c-8)*.33,.99,.14,.26);for(let c=-2;c<=2;c++)z(t,c===0?s:n,2.07*a,1.22,c*1.05,.19,.74,1),z(t,Ie,2.17*a,1.3,c*1.05,.045,.073,.82);z(t,at,1.52*a,1.36,-3.03,.33,.17,.1),z(t,ct,1.44*a,1.26,2.85,.39,.135,.081)}for(let a=0;a<10;a++)z(t,Xt,0,1.56,1.24+a*.14,2.1,.05,.07);Et(t);let r=Ve(e,0,1.52,0);e.turret=r,it(r,Ie,0,.12,0,1.49,.28,1.55),z(r,n,0,.59,.19,2.67,.87,2.82),z(r,s,0,1.02,.19,2.64,.11,2.79);for(let a of[-1,1])z(r,ke,a*1.32,.57,0,.34,.79,2.6,0,a*.11,a*.23),z(r,s,a*.77,.68,-1.25,1.16,.65,.43,-.28,-a*.22),z(r,ct,a*1.51,.58,.52,.088,.48,.33),it(r,Ht,a*.67,1.21,1.15,.023,1.97,.023);it(r,Ie,.46,1.13,.49,.56,.16,.56),z(r,fs,-.51,1.23,-.49,.77,.32,.43),Et(r);let o=Ve(r,0,.61,-1.26);e.gun=o,it(o,Ie,0,0,-1.72,.165,3.94,.165,Pe/2);for(let a of[.2,.81,2.86,3.56])it(o,a===2.86?ct:ke,0,0,-a,.217,.24,.217,Pe/2);return it(o,Ht,0,0,-3.7,.119,.024,.119,Pe/2),Et(o),e}function fy(i){let e=Ve(i),t=Ve(e),n=8778700;z(t,Ht,0,.56,-.82,3.4,.43,.24),z(t,Ie,0,.39,-.738,2.75,.087,.12),z(t,Xt,0,-.5,-.82,3.6,.47,.22),z(t,ke,0,-.293,-.73,2.5,.07,.17),z(t,Ie,0,-.351,-.673,1.96,.105,.18,-.26);for(let r of[-1,1]){z(t,Ie,.97*r,0,-.79,.44,1.1,.19,0,.22*r,-.15*r),Tt(t,ke,[r*.69,.38,-.75],[r*.815,-.31,-.75],.061,.075);for(let o=-4;o<=4;o++)it(t,ke,o*.16,.374,-.661,.015,.034,.015,Pe/2);z(t,Ht,r*.414,-.337,-.577,.335,.184,.036,-.21),z(t,fs,r*.414,-.329,-.549,.286,.14,.024,-.21);for(let o=0;o<10;o++)z(t,o>7?at:n,r*(.3+o*.026),-.3,-.534,.018,.037,.01);for(let o=0;o<3;o++)z(t,ke,r*.394,-.338-o*.013,-.521,.19-.031*o,.006,.008),z(t,ct,r*(.196+o*.027),-.329,-.54,.018,.034,.013);for(let o=0;o<7;o++)z(t,Ht,r*(.56+o*.019),-.317,-.542,.012,.079,.054,-.23);for(let o=0;o<3;o++)it(t,o===2?ct:ke,r*(.072+o*.052),-.305,-.56,.018,.061,.018,Pe/2);for(let o=0;o<8;o++)z(t,o%3?Ie:at,r*(.29+o*.035),.339,-.69,.024,.012,.01)}z(t,Ht,0,.347,-.655,.36,.095,.077);for(let r=-5;r<=5;r++)z(t,r===0?at:n,.022*r,.331,-.611,.006,r%2?.013:.024,.005);Et(t);let s=Ve(e,0,-.33,0);e.barrel=s,it(s,ke,0,0,-1.83,.104,1.7,.104,Pe/2);for(let r of[-1.15,-1.71,-2.12,-2.54])it(s,r===-2.12?ct:Ie,0,0,r,.118,.087,.118,Pe/2);return Et(s),e}function dy(i){let e=Ve(i),t=Ve(e),n=Ve(e,0,1.49,-1.17),s=[],r=16052956;pt(t,r,0,1.07,0,.64,.74,1.4),pt(t,r,0,1.39,-.78,.6,.61,.82),pt(t,Zt,0,1.12,1.28,.21,.23,.18),pt(n,r,0,0,-.22,.47,.47,.56),pt(n,14868172,0,-.09,-.66,.31,.25,.34),pt(n,Ht,0,-.04,-.94,.17,.11,.1);for(let o of[-1,1]){pt(n,r,o*.35,.35,-.14,.14,.15,.1),pt(n,Ie,o*.35,.35,-.2,.071,.08,.048),pt(n,Ht,o*.24,.09,-.68,.06,.054,.052);for(let a of[-1,1]){let c=Ve(e,.39*o,.94,.85*a);pt(c,r,0,-.31,0,.26,.62,.32),pt(c,Zt,0,-.8,-.085,.25,.15,.37),Et(c),s.push({leg:c,phase:o*a})}}return Et(t),Et(n),o=>{if(e.visible=!!o,!o)return;let a=Math.sin(o.walk);e.position.set(o.x,o.y+.04*Math.abs(a),o.z),e.rotation.y=-o.yaw,n.rotation.x=o.swipe?.43*Math.sin(o.swipe*5):.08*a,t.rotation.x=o.swipe?.16:0;for(let{leg:c,phase:l}of s)c.rotation.x=a*.55*l}}function Fd(i,e){let t=Od(i),n=Ve(t),s=Ve(t,0,4.65,0),r=e?4781020:16738358;for(let a of[-1,1])z(n,r,a*.329,1.31,0,.11,.14,.31);z(n,r,0,1.23,.415,.45,.17,.044),Et(n);for(let a=-3;a<=3;a++){let c=a*.46,l=1.47-.33*c*c;pt(s,a===0||Math.abs(a)===3?r:6387590,c,l,0,.44,.49,1.72,0,0,-c*.52);for(let u of[-1,1])Tt(s,fn,[c,l-.07,1.27*u],[Math.sign(c)*.23,-3.29,.16*u],.021)}Et(s),t.chute=s;let o=Wt(t,"puff",r,0,2.35,0,.15,.18,.15);return o.material=new Yt({color:r}),t.flag=o,t}function py(i){let e=Array.from({length:6},(t,n)=>Fd(i,n<3));return(t,n)=>{for(let s of e)s.visible=!1;for(let s of t.squad){let r=e[(Xe(s.i,n)?0:3)+s.slot];r.visible=!0,r.position.set(s.x,s.y,s.z),r.rotation.y=-s.yaw,r.chute.visible=s.air,r.chute.rotation.z=.088*Math.sin(t.time*2.3+s.slot),r.flag.visible=Xe(s.i,n)&&!s.air,r.chest.rotation.x=s.hit*1.6;for(let o of[-1,1])r[o].rotation.x=s.air?.22+o*.2:o*.52*Math.sin(s.walk)}}}function my(i,e){if(e==="tank")return uy(i);let t=Ve(i),n=Ve(t),s=e==="heli";if(s){pt(n,Ie,0,1.62,-.34,1.39,1.31,2.48),pt(n,fs,0,1.87,-1.06,1.34,1.08,1.87),z(n,Ie,0,1.38,.24,2.72,1.63,2.37),z(n,ke,0,1.27,-1.96,2,.31,1.53,.08),Tt(n,Ie,[0,1.57,-2.93],[0,2.87,-1.86],.13),Tt(n,Ie,[0,1.66,1],[0,2.46,6.65],.47,.52),Tt(n,Ie,[0,2.17,6.06],[0,3.94,6.92],.23,.57),z(n,ct,0,3.76,6.84,.25,.24,.59),z(n,ke,0,2.54,5.76,3,.12,.48);for(let r of[-1,1]){z(n,fs,1.37*r,1.94,.19,.054,.68,1.51),Tt(n,Ie,[1.42*r,1.34,-1.24],[r,2.84,-.83],.15),z(n,ct,1.38*r,1.24,.14,.035,.23,2.52),it(n,Xt,r*.75,2.7,.93,.42,2.5,.42,Pe/2),it(n,ke,r*.75,2.7,2.04,.43,.13,.43,Pe/2);for(let o of[-1.13,1.13])Tt(n,ke,[1.5*r,.21,o],[.85*r,.94,o],.13);Tt(n,Ie,[r*1.55,.13,-2],[r*1.55,.13,2.2],.16),Tt(n,Ie,[r*1.55,.13,-2],[r*1.55,.43,-2.56],.16),z(n,at,r*.7,1.1,-2.46,.4,.15,.13)}it(n,ke,0,3.16,0,.18,1.1,.18)}else{z(n,Ht,0,.31,.58,.71,.54,1.65);for(let r=0;r<13;r++)z(n,Ie,0,.29,r*.126-.1,.78,.57,.06);z(n,Xt,0,.73,.64,.75,.32,1.4),z(n,Ie,0,.63,-.51,1.26,.52,1.48,.18),z(n,ct,0,.87,-.57,1.17,.33,1.23,.28),z(n,fs,0,1.19,-.52,.96,.59,.08,.61),z(n,Ie,0,1.23,-.04,1.14,.09,.1),z(n,Xt,0,1.03,-.04,.14,.46,.17);for(let r of[-1,1])z(n,Ie,r*.74,.09,-.77,.23,.12,1.59),z(n,Ie,r*.74,.19,-1.76,.23,.12,.52,.45),z(n,at,r*.31,.72,-1.26,.38,.21,.06,.2),Tt(n,ke,[r*.74,.15,-.7],[r*.35,.63,-.5],.16),Tt(n,ct,[r*.74,.15,-1.2],[r*.52,.76,-.61],.07),z(n,ke,r*.53,.48,.56,.32,.09,1.34);z(n,ct,0,.82,1.35,.65,.12,.07)}if(Et(n),s){t.rotor=Ve(t,0,3.72,0),t.tail=Ve(t,.24,3,6.68);for(let r=0;r<2;r++)z(t.rotor,Ht,0,0,0,12,.07,.25,0,r*Pe/2),z(t.tail,ke,0,0,0,.07,2,.13,r*Pe/2)}return t}function Od(i){let e=Ve(i),t=Ve(e);z(t,6055269,0,1.12,0,.59,.72,.41),z(t,Ie,0,1.13,.27,.55,.62,.25),z(t,fn,0,1.36,0,.61,.23,.45);for(let n=-1;n<=1;n++)z(t,Ie,n*.158,1,-.22,.14,.26,.14);pt(t,Xt,0,1.6,-.03,.213,.265,.24),pt(t,ke,0,1.74,0,.258,.189,.284),z(t,ct,0,1.64,-.238,.356,.101,.054),z(t,Ie,0,1.86,-.23,.24,.13,.15);for(let n of[-1,1]){Tt(t,ke,[.31*n,1.38,0],[.37*n,1.1,-.29],.22),Tt(t,fn,[.37*n,1.1,-.29],[.12,1.37,-.6+n*.18],.17),z(t,Xt,.31*n,.81,0,.18,.18,.32);let s=Ve(e,n*.16,.84,0);e[n]=s,z(s,ke,0,-.4,0,.26,.76,.27),z(s,Ie,0,-.43,-.126,.25,.23,.14),z(s,Xt,0,-.753,-.066,.28,.2,.41),Et(s)}return z(t,Ht,.12,1.39,-.54,.135,.19,.92),z(t,Ie,.12,1.32,-1,.08,.08,.43),Et(t),e.chest=t,t.children[0].position.y=-.84,t.position.y=.84,e}function Ih(i,e){let t=Ve(i);Tt(t,8952229,[e*.39,-.385,.63],[e*.049,-.065,.07],.165,.185),Tt(t,4543330,[e*.26,-.26,.386],[e*.195,-.212,.31],.182,.198),Tt(t,Ie,[e*.118,-.128,.208],[e*.037,-.047,.051],.173,.18),Tt(t,ke,[e*.112,-.12,.196],[e*.087,-.099,.156],.18,.188),Tt(t,ct,[e*.064,-.078,.115],[e*.059,-.074,.104],.178,.182),pt(t,3160899,0,0,0,.091,.083,.121),z(t,Ht,.074*e,.013,.004,.03,.082,.134,-.06,.1*e,-.24*e);for(let n=0;n<4;n++)pt(t,Xt,.008*e,.045,.057-n*.038,.074,.052,.023),pt(t,4740448,.057*e,.072,.057-n*.038,.025,.023,.018);return pt(t,2173235,-e*.047,.049,.069,.045,.04,.081,-.46,.32*e),Et(t),t}function Nd(i,e){Et(i);let t=i.mag=Ve(i);if(e===5||e===3){let s=e===5?.088:.029;it(t,e===5?ke:10041122,0,0,0,s,.24,s,Pe/2),it(t,Gs,0,0,.104,s*1.06,.035,s*1.06,Pe/2)}else{z(t,Xt,0,0,0,.092,.265,.144);for(let s=-1;s<=1;s++)z(t,Ie,0,0,s*.038,.097,.21,.021);z(t,ke,0,-.122,0,.102,.022,.154),z(t,Gs,0,.126,0,.075,.036,.13)}Et(t),i.palm=Ih(i,-1),Ih(i,1).position.set(.059,-.133,-.116);let n=i.frost=Ve(i,0,e===5?.087:.078,0);for(let s=0;s<28;s++){let r=s/28*(e===1?.95:e===2?.52:.77);r>.145&&r<.37||Wt(n,"puff",Zt,.023*Math.sin(s*13),.002,-r,.027,.007+.012*(s%5)/5,.031)}return Et(n),i.powder=0,i}function gy(i,e,t,n,s){let r=t.reload?qe(1-t.reload/Fn[e].load,0,1):0,o=Qn(r/.24)*(1-Qn((r-.76)/.24)),a=Math.pow(Math.max(0,Math.sin(Pe*(r-.24)/.52)),2),c=e===5||e===3;i.mag.visible=!c||o>.04,i.mag.position.set(-.12*a,c?-.148-.32*a:-.135-.36*a,e===5?-.89-.25*a:-.312+.1*a),i.mag.rotation.set(c?-.16*a:-.19-.23*a,0,-.3*a),i.palm.position.set(-.094-.12*a,(e===5?-.169:-.105)-o*.086-.36*a,-.52+o*(e===5?-.37:.208)+.1*a),i.palm.rotation.set(.4*a,.1*o,-.28*o),i.powder=qe(i.powder+n*(t.shot?-1.95:t.reload?-.44:s?-.12:.067),0,1),i.frost.scale.y=i.powder,i.frost.visible=i.powder>.04}function xy(i){let e=Ve(i);for(let t of[-1,1]){Tt(e,Ie,[t*.28,-.46,-.45],[t*.31,.19,-.51],.042,.024);for(let s=-1;s<2;s++)Tt(e,fn,[t*.31,.19,-.51],[t*(.56+s*.18),.94,-.66],.006);z(e,ct,t*.31,.18,-.51,.056,.053,.042),z(e,ke,t*.29,-.14,-.45,.061,.035,.042);let n=Ih(e,t);n.position.set(t*.334,-.034,-.474),n.rotation.x=1.1,n.scale.setScalar(.72)}return e}function _y(i,e,t){let n=Ve(i),s=Ve(i),r=new Ln(288,96),o=new hn(36,3,.1,460),a=new Ut(new Kn(.26,.087),new Yt({map:r.texture}));a.geometry.scale(-1,1,1),a.material.side=_n,n.add(a),z(n,Ht,0,0,-.009,.276,.101,.014),z(n,ke,0,.055,-.022,.055,.022,.04),z(n,4384473,.105,-.047,.001,.025,.003,.002),s.scale.set(1.52,.59,1),z(s,Ht,0,0,-.008,.176,.071,.013);let c=[0,1].map(u=>{for(let p=0;p<=12;p++)z(s,ke,-.072+p*.012,.027-u*.028,0,.0015,.005,.001);return z(s,u?6943944:at,0,.012-u*.028,.001,.14,.012,.003)}),l=0;return{draw(u,p,h,m){if(n.visible=s.visible=!!p,!p){l=0;return}n.position.set(Math.min(.44,m*.45-.16),.259,-.74),s.position.set(n.position.x,.184,-.74),c.forEach((_,v)=>{_.scale.x=.144*qe(v?u.hp/u.max:Math.abs(u.speed)/(u.type==="tank"?13:u.type==="heli"?26:32),0,1),_.position.x=-.072+_.scale.x/2}),l-=h,!(l>0||!e.setRenderTarget)&&(l=.1,o.position.set(u.x,u.y+(u.type==="tank"?2.24:1.55),u.z),o.rotation.set(u.type==="heli"?-.36:-.09,Pe-u.yaw,0,"YXZ"),e.setRenderTarget(r),e.clear(),e.render(t,o),e.setRenderTarget(null))},dispose(){r.dispose()}}}function yy(i,e){let t=Ve(i),n=e===1,s=e===2,r=e===3,o=n?8681576:s?ke:r?8210481:4608347;if(e===5){it(t,4744049,0,-.045,-.31,.124,.98,.124,Pe/2);for(let c=0;c<10;c++)it(t,c===3||c===8?ct:Ie,0,-.045,.13-c*.096,.131,c===0||c===9?.108:.022,.131,Pe/2);for(let c of[-1,1])z(t,Ht,.133*c,-.052,-.43,.019,.084,.41),z(t,ke,.101*c,.11,-.31,.032,.149,.114),z(t,at,.101*c,.12,-.25,.01,.055,.012);return z(t,Xt,0,.193,-.31,.234,.027,.114),z(t,Ie,0,.071,-.31,.212,.04,.17),z(t,at,0,.12,-.31,.012,.012,.012),Nd(t,e)}let a=n?1.02:s?.57:.84;z(t,Ht,0,-.04,-.25,.128,.14,.6),z(t,o,0,.016,-.23,.132,.089,.53),z(t,o,0,0,-.5-(a-.5)/2,.104,.119,a-.5),it(t,ke,0,.007,-a,.031,.34,.031,Pe/2),it(t,Ht,0,.007,-a-.19,.049,.182,.049,Pe/2),r&&it(t,Ie,0,-.052,-a,.032,.28,.032,Pe/2);for(let c=0;c<Math.floor(a*31);c++)z(t,c%5===0?ke:Xt,0,.068,-c*.031,.078,.022,.019),c>14&&z(t,Ht,0,.018,-c*.031,.11,.029,.016);for(let c of[-1,1]){z(t,ke,c*.068,-.023,-.187,.018,.013,.28),z(t,Xt,c*.068,.021,-.27,.008,.046,.14);for(let l=0;l<4;l++)it(t,Ht,c*.071,-.044,-l*.129,.009,.004,.009,0,0,Pe/2);z(t,ct,.068*c,.024,-.076,.009,.017,.062)}if(z(t,Ht,0,.108,-.248,.127,.06,.182),n){it(t,Xt,0,.181,-.258,.072,.536,.072,Pe/2);for(let c of[0,-.48])it(t,Ie,0,.181,c,.096,.137,.096,Pe/2);it(t,fs,0,.181,.071,.08,.01,.08,Pe/2),it(t,Xt,0,.26,-.233,.054,.096,.054);for(let c=0;c<6;c++)it(t,ke,0,.181,-c*.015,.098,.004,.098,Pe/2);it(t,Gs,0,.181,-.4,.079,.016,.079,Pe/2)}else{for(let c of[-1,1])z(t,Xt,c*.06,.17,-.238,.018,.114,.069,0,0,c*.12);z(t,Ht,0,.225,-.238,.129,.018,.069),z(t,at,0,.174,-.238,.009,.009,.012),z(t,Ie,0,.09,-a+.019,.061,.072,.042)}return Nd(t,e)}function Ud(i,e){let t=Ve(i);for(let n of[-1,1])e?Tt(t,Ie,[n*.54,-.45,-.78],[n*.75,.57,-.82],.078):Tt(t,Xt,[0,-.37,-.74],[n*.5,-.31,-.66],.053),z(t,e?Ie:ct,.32*n,-.48,-.8,.48,.15,.28,0,0,n*.14);z(t,Ie,0,-.462,-.781,.384,.284,.22,-.42),z(t,fs,0,-.438,-.67,.294,.182,.033,-.42);for(let n=0;n<11;n++)z(t,n<8?7728332:at,-.12+n*.024,-.391,-.668,.017,.014,.015);return Et(t),t}var Rh;function zd(i,e){let t=navigator.maxTouchPoints>0;Rh||(Rh=new Bl({canvas:i,antialias:!t,alpha:!1,powerPreference:"high-performance"}));let n=Rh,s=new Mr,r=new hn(70,1,.046,540),o=new Mr,a=new hn(64,1,.02,5);n.autoClear=!1,n.shadowMap.enabled=!0,n.shadowMap.type=Ns,n.shadowMap.autoUpdate=!1,n.shadowMap.needsUpdate=!0;let c=[13164532,8560323,14478325][e.map];s.background=new Ke(c),s.fog=new no(c,[.0061,.0071,.007][e.map]);let l=new Ir([16771792,16768691,16774636][e.map],[2.05,1.6,1.56][e.map]);l.position.set(-145,207,-115),l.castShadow=!0,Object.assign(l.shadow.camera,{left:-224,right:224,bottom:-224,top:224,near:1,far:540}),l.shadow.camera.updateProjectionMatrix(),l.shadow.bias=-31e-5,l.shadow.normalBias=.047,l.shadow.mapSize.set(2048,2048),s.add(l,new Rr(e.map===1?9681407:14084863,9544635,1.74));let u=new Ir(16772569,2.1);u.position.set(-3,6,-2),o.add(u,new Rr(15857663,12441845,1.65));let p=cy(e,s),h=e.players.map((ee,X)=>Fd(s,X%2===0)),m=dy(s),_=e.vehicles.map(ee=>my(s,ee.type)),v=[0,1,2,3,5].map(ee=>Object.assign(yy(o,ee),{slot:ee})),d=[Ud(o,!1),Ud(o,!0),fy(o)],f=py(s),g=$h(),M=_y(o,n,s),y=xy(o),b=Od(s);b.chest.visible=!1;let w=0,x={value:0},S={value:0},R=e.players.map(()=>{let ee=Wt(s,"puff",7403486,0,0,0,.19,.23,.19);return ee.material=new Yt({color:7403486}),ee});for(let ee of[...h,..._,...v,...d])ee.traverse(X=>{X.isMesh&&(X.castShadow=!1,X.material.vertexColors&&(X.material.onBeforeCompile=K=>{K.uniforms.snowWrap=ee.slot===1?x:S,K.uniforms.weather={value:p.userData.grain},K.vertexShader=`varying vec3 vLocal;
`+K.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vLocal=position;`),K.fragmentShader=`uniform sampler2D weather;uniform float snowWrap;varying vec3 vLocal;
`+K.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 vec2 surf=vLocal.xz+vLocal.y*vec2(.58,.7);float grain=texture2D(weather,surf*1.68).r; diffuseColor.rgb=diffuseColor.rgb*(.57+.66*grain)+vec3(.025,.036,.047)*pow(grain,6.); if(snowWrap>0.){vec2 tile=floor(surf*88.)/88.;float m=sin(tile.x*37.+sin(tile.y*41.))+cos(tile.y*27.+cos(tile.x*45.));vec3 tint=m<-.91?vec3(.12,.17,.23):m<.26?vec3(.41,.52,.62):vec3(.84,.91,.96);diffuseColor.rgb=mix(diffuseColor.rgb,tint*(.56+.72*grain),snowWrap*.89);}`).replace("#include <opaque_fragment>",`outgoingLight+=vec3(.071,.10,.13)*pow(1.-abs(dot(normal,normalize(vViewPosition))),3.2);
#include <opaque_fragment>`)}))});let I=My(e,s,h,_),N=new Yt({color:1319733,transparent:!0,opacity:.29,depthWrite:!1}),L=[h[0],..._].map((ee,X)=>{let K=new Ut(new co(1,20),N);return s.add(K),K.rotation.x=-Pe/2,K.scale.set(X?ee.turret?2.25:ee.tail?1.86:.96:.69,X?ee.turret?3.21:ee.tail?2.88:1.57:.61,1),K}),D=e.med.map(ee=>{let X=Ve(s,ee.x,.29+ee.y,ee.z);z(X,2447447,0,0,0,1.1,.58,.71);for(let K of[-1,1])z(X,fn,0,0,K*.37,.39,.12,.04),z(X,fn,0,0,K*.37,.12,.39,.04);return z(X,5766618,0,.34,0,1.12,.08,.73),Et(X),X}),P=new Yt({color:16732430,fog:!1}),B=new Yt({color:16772454,fog:!1}),V=Array.from({length:e.players.length*4},()=>{let ee=Ve(s),X=Ve(ee),K=Ve(ee);z(X,Ie,0,0,0,.43,.22,.26);for(let le of[-.13,.13])z(X,Gs,le,0,0,.048,.241,.28);z(X,ke,0,.122,0,.19,.048,.13),pt(K,4346433,0,0,0,.132,.152,.132),it(K,ct,0,.055,0,.132,.042,.132),z(K,ke,.035,.14,0,.16,.063,.074),Hl(K,Gs,-.065,.165,0,.072,.072,.072),Et(X),Et(K);let ge=pt(ee,at,0,.16,0,.05,.048,.05);return{m:ee,pack:X,frag:K,led:ge}}),C=Array.from({length:e.players.length*4},()=>{let ee=Ve(s);return it(ee,Ie,0,.083,0,.33,.166,.33),it(ee,at,0,.161,0,.09,.03,.09),ee}),J=new Vt,F=Float32Array.from({length:2700},()=>Math.random()*56-28);J.setAttribute("position",new en(F,3));let j=new Ps(J,new os({size:.059,transparent:!0,opacity:.76,depthWrite:!1}));s.add(j);let oe=Wt(o,"puff",at,0,0,0,.1,.13,.16),fe=Sy(s),De=Pd(s,r),ne=Ld(s),ve=[],Re=0,Fe=Math.min(devicePixelRatio,t?1.15:1.55),pe=0;function Ye(){n.setPixelRatio(Math.min(Fe,Math.sqrt(215e4/(innerWidth*innerHeight)))),n.setSize(innerWidth,innerHeight,!1),r.aspect=a.aspect=innerWidth/innerHeight,a.updateProjectionMatrix(),r.updateProjectionMatrix()}Ye(),addEventListener("resize",Ye);function Dt(ee,X){if(De.event(ee,X),ee.k==="blink")for(let K=0;K<=14;K++){let ge=K/14;fe.spray(ee.x+(ee.X-ee.x)*ge,ee.y+(ee.Y-ee.y)*ge+.72,ee.z+(ee.Z-ee.z)*ge,K===0||K===14?36:5,3.2,4)}if(["ice","hit","slain","burst","blast"].includes(ee.k)){let K=ee.k==="blast"||ee.k==="burst",ge=K||ee.k==="slain";(ee.k!=="hit"||ee.i!==X)&&fe.spray(ee.x,ee.y,ee.z,ge?30:9,K?11:ge?6:3,K?1:ee.k==="hit"?2:0)}if(ee.k==="trooper"&&fe.spray(ee.x,ee.y,ee.z,12,3,2),ee.k==="fire"||ee.k==="squadFire"){let K=new W(ee.x,ee.y,ee.z),ge=new W(ee.X,ee.Y,ee.Z);if(ee.i===X&&ee.k==="fire"){let bt=new W(.19,-.19,-.95).applyQuaternion(r.quaternion);K.add(bt)}let le=Tt(s,at,K.toArray(),ge.toArray(),.016);ve.push({m:le,t:.061,first:!0})}}function He(ee,X,K,ge){let le=ee.players[X],bt=bn(ee,le),vt=$s(le),Oe=(K.zoom??le.aim)&&!le.reload&&!le.dead&&ee.time>=0,St=le.shot*8;if(s.fog.density=le.ir?.002:Oe&&vt===1?.0035:[.005,.006,.006][ee.map],++Re%100===0){let Y=performance.now();pe&&Y-pe>2650&&Fe>.8&&(Fe=Math.max(.79,Fe-.2),Ye()),pe=Y}r.fov+=((Oe?Fn[vt].zoom:le.tank?64:70)-r.fov)*Math.min(1,ge*20),r.updateProjectionMatrix();let Gt=Y=>Y.dead?2.8-Y.dead+(ee.ending||0):0,yn=Gt(le),on=Qn((yn-.09)/.78),G=le.dead?0:Math.sin(Pe*le.hit/.28);r.position.set(le.x,le.y+((le.dead?1.55:lt(le)-le.y)+.017*Math.sin(le.walk))*(1-on)+.38*on,le.z),r.rotation.set((le.dead?le.pitch:K.pitch)*(1-on)+St*(le.tank?.048:.015)+G*.032+on*.14,-(le.dead?le.yaw:K.yaw),-.76*on+.023*G,"YXZ");let jt=Math.max(0,-ee.time*10),xt=jt>0,Pt=Zs(le);r.position.x=Pt.x,r.position.z=Pt.z,r.position.y+=jt,r.rotation.z-=.18*(le.lean||0),xt&&(r.rotation.x-=.51*Qn(jt/7),r.rotation.z=.045*Math.sin(ee.time*3));let Me=r.position.clone(),zt=le.air?15:le.tank?11.9:le.ride>=0?7.7:5.9,ze=!!K.third&&!Oe&&!le.dead&&g(r,K.yaw,r.rotation.x,zt,zt*.275,zt*.265,(Y,E,T)=>{if(Math.abs(Y)>On||Math.abs(T)>200||E<ft(Y,T,ee.map)+.19)return!1;let H=Y-Me.x,ce=E-Me.y,Q=T-Me.z,ue=Math.hypot(H,ce,Q);return Ji(ee,Me.x,Me.y,Me.z,H/ue,ce/ue,Q/ue,ue,.21)>=ue},ge,Math.max(8,Math.min(55,he(le,bt))));y.visible=xt&&!ze,y.rotation.z=.042*Math.sin(ee.time*3),b.visible=!ze&&!le.dead&&le.ride<0&&!le.prone&&!le.climb&&r.rotation.x<-.5,b.position.set(le.x,le.y+jt,le.z),b.rotation.y=-K.yaw,b.scale.y=le.low?.46:1;for(let Y of[-1,1])b[Y].rotation.x=xt?.48+Y*.12:Y*Math.sin(le.walk)*.39+.08;ne.draw(ee,le,bt),x.value=le.blend||0,De.draw(ge,ee),f(ee,X),p.visible=!!p.material.map.image,p.position.copy(r.position),fe.draw(ee,ge),m(ee.bear);for(let Y of ee.players){let E=h[Y.i],T=R[Y.i];if(T.visible=Y.i!==X&&!Y.dead&&!Y.off&&Xe(X,Y.i),T.position.set(Y.x,jt+lt(Y)+(Y.ride>=0?2:.86),Y.z),E.flag.visible=!1,E.chute.visible=xt,E.chute.rotation.z=.08*Math.sin(ee.time*3+Y.i),Y.i===X&&!ze||Y.off){E.visible=!1;continue}let H=Gt(Y),ce=Qn(H/.34),Q=Qn((H-.21)/.58),ue=Qn((H-.82)/.31),ye=Y.dead?0:Math.sin(Y.hit/.28*Pe),re=Y.life%2?-1:1;E.visible=!Y.tank&&!Y.air&&(!Y.dead||!Y.fellFromAir&&H<2.29),E.position.set(Y.x,Y.y+jt+(Y.ride>=0?.39:0)+.29*Q+.12*Math.sin(Pe*ue),Y.z),E.rotation.set(1.43*Q-.13*Math.sin(Pe*ue),-Y.yaw,re*(.16*Q+.09*ye),"YXZ"),E.scale.setScalar(1-Qn((H-1.77)/.52)),E.scale.y*=Y.low?.52:Y.ride>=0?.73:1-.33*ce*(1-Q),E.chest.rotation.set(.27*ye-.34*(ce-Q)+.14*Q,re*.165*ye,re*(.22*ce+.11*ye));for(let se of[-1,1])E[se].rotation.x=se*Math.sin(Y.walk)*.42*(1-ce)+ce*(.69-.67*Q+se*.13);if(!Y.dead){let se=Y.i===X?K.yaw:Y.yaw;if(E.rotation.y=-se,E.chest.rotation.z-=(Y.lean||0)*.58,Y.prone){E.rotation.x=-Pe/2,E.position.set(Y.x-1.43*Math.sin(se),Y.y+.305,Y.z+1.43*Math.cos(se)),E.chest.rotation.x=.086;for(let me of[-1,1])E[me].rotation.x=.048*me*Math.sin(Y.walk)}else if(Y.ride<0&&(E.chest.rotation.x+=Y.pitch*.38+Y.shot*.46,xt))for(let me of[-1,1])E[me].rotation.x=.52+me*.12}H>.71&&E.landed!==Y.life&&!Y.fellFromAir&&(E.landed=Y.life,fe.spray(Y.x,Y.y+.24,Y.z,20,3.4,0))}_.forEach((Y,E)=>{let T=ee.vehicles[E];Y.visible=!T.respawn&&(ze||T.driver!==X),Y.position.set(T.x,T.y,T.z),Y.rotation.y=-T.yaw,Y.turret&&(Y.turret.rotation.y=T.driver>=0?T.yaw-ee.players[T.driver].yaw:0,Y.gun.rotation.x=T.driver>=0?qe(ee.players[T.driver].pitch,-.38,.78):0),Y.rotor&&(Y.rotor.rotation.y+=ge*(T.driver<0?.16:21),Y.tail.rotation.x+=ge*27)}),L.forEach((Y,E)=>{let T=E?_[E-1]:h[bt.i];Y.visible=T.visible,Y.position.set(T.position.x,(E?ft(T.position.x,T.position.z,ee.map):bt.y)+.044,T.position.z),Y.rotation.z=T.rotation.y}),(I(ee,le,bt,ge)||bt===le)&&(L[0].visible=!1);for(let Y=0;Y<D.length;Y++)D[Y].visible=!ee.med[Y].cool;V.forEach(({m:Y,pack:E,frag:T,led:H},ce)=>{let Q=ee.bombs[ce];if(Y.visible=!!Q,!Q)return;E.visible=Q.sticky,T.visible=!Q.sticky,Y.position.set(Q.x,Q.y,Q.z);let ue=ee.vehicles[Q.mount];Y.rotation.set(ue?Pe/2:Q.rest?0:ee.time*9,ue?-ue.yaw+Math.atan2(Q.u,Q.w):0,0,"YXZ"),H.scale.setScalar(.049+.019*Math.cos(ee.time*19)),H.material=le.ir?B:ks.get(at)}),C.forEach((Y,E)=>{let T=ee.traps[E];if(Y.visible=!!T,T){let H=ee.doors[T.door];Y.position.set(T.x,T.y,T.z),Y.scale.set(H&&H.w<1?1.4:1,1,H&&H.d<1?1.4:1),Y.children[0].material=le.ir?P:ks.get(Ie),Y.children[1].material=le.ir?B:ks.get(T.i===X?at:ct)}}),j.position.copy(r.position);for(let Y=0;Y<F.length;Y+=3)F[Y]+=ge*.89,F[Y+1]-=ge*2.2,F[Y]>28&&(F[Y]=-28),F[Y+1]<-28&&(F[Y+1]=28);if(J.attributes.position.needsUpdate=!0,ve=ve.filter(Y=>Y.first?(Y.first=!1,!0):(Y.t-=ge)>0?!0:(s.remove(Y.m),!1)),d[0].visible=le.ride>=0&&!le.air&&!le.tank&&!Oe,d[1].visible=le.air&&!Oe,d[2].visible=le.tank,d[2].barrel.visible=!Oe,d[2].barrel.position.z=St*.23,d[2].position.y=St*.016+Math.sin(ee.time*18)*(ee.vehicles[le.ride]?.speed||0)*23e-5,ze||xt)for(let Y of d)Y.visible=!1;w+=(Math.min(1,Math.hypot(K.s||0,K.m||0))*(K.run?1.75:1)-w)*Math.min(1,ge*10),v.forEach(Y=>{let E=Y.slot;if(Y.visible=!ze&&!xt&&E===vt&&!le.dead&&!le.climb&&!(Oe&&E===1),!Y.visible)return;let T=Math.sin(Pe*le.reload/Fn[vt].load);Y.position.set(Oe?0:.273+.012*Math.sin(le.walk/2),Oe?E===5?-.12:-.174:(E===1||E===5?-.344:-.301)+.009*Math.sin(le.walk)-.25*T,(Oe?-.33:E===1?-.52:-.411)+.049*St),Y.rotation.set((Oe?0:.056)+St*.088-T*.26,Oe?0:.141+.24*T,(Oe?0:.028)-T*.93),gy(Y,vt,le,ge,Pn(ee,le)),Oe||(Y.position.y+=.005*Math.sin(ee.time*2.55)+.014*w*Math.sin(le.walk*2)+.31*T-.21*Qn((-K.pitch-.58)/.64),Y.position.x+=.027*w*Math.cos(le.walk)-.18*T,Y.rotation.z+=.032*w*Math.cos(le.walk)+.16*(le.lean||0))}),oe.visible=!ze&&!xt&&St>.59&&!Oe&&!le.tank&&!le.air&&!le.dead,oe.visible&&(oe.position.set(.113,-.236,-1.47),oe.rotation.z=Math.random()*Pe),!Un(ee,le)&&(M.draw(ee.vehicles[le.ride],le.ride>=0&&!Oe&&!ze,ge,r.aspect),n.clear(),n.render(s,r),n.clearDepth(),n.render(o,a))}return{event:Dt,draw:He,dispose(){removeEventListener("resize",Ye),l.shadow.dispose(),M.dispose(),De.dispose(),ne.dispose(),P.dispose(),B.dispose();for(let ee of[s,o])ee.traverse(X=>{X.geometry&&![...Vl.values()].includes(X.geometry)&&X.geometry.dispose(),X.material&&(X.material.map?.dispose(),X.material.dispose())});p.userData.grain.dispose(),ks.clear(),n.renderLists.dispose()}}}function vy(i){let e=Ve(i),t=Ve(e);pt(t,Zt,0,1.96,0,.98,1.12,.72),pt(t,10206933,0,1.92,-.24,.76,.86,.57),pt(t,Zt,0,2.84,-.23,.74,.74,.66),pt(t,2639713,0,2.88,-.71,.53,.42,.28),pt(t,Ie,0,2.66,-.85,.37,.23,.16);for(let n of[-1,1]){pt(t,at,n*.227,2.97,-.957,.116,.054,.049,0,0,n*.28),Po(t,fn,n*.68,3.41,-.1,.18,.78,.18,0,0,-n*.54),Po(t,Zt,n*.198,2.69,-1,.076,.21,.071,Pe),pt(t,Zt,n*.222,3.12,-.91,.292,.078,.106,0,0,n*.22);let s=Ve(e,n*.85,2.41,-.07),r=Ve(e,n*.45,1.13,0);pt(s,Zt,.18*n,-.33,0,.47,.72,.47,0,0,n*.34),pt(s,Zt,.29*n,-.98,-.21,.45,.59,.47,.3),pt(s,4350329,.28*n,-1.4,-.36,.32,.32,.37);for(let o=0;o<4;o++)Wt(s,"peak",Zt,n*.56,-.41-o*.24,-.1,.19,.52,.26,0,0,Pe+n*.36);pt(r,fn,0,-.38,0,.36,.7,.38),pt(r,4809337,0,-.92,-.14,.4,.24,.53),Et(r),Et(s),e["arm"+n]=s,e["leg"+n]=r}return Et(t),e}function My(i,e,t,n){let s=i.doors.map(_=>{let v=Ve(e,_.x,0,_.z);_.d>_.w&&(v.rotation.y=Pe/2),z(v,2704216,0,1.5,0,4,3,.46);for(let d of[-1,1]){for(let f=0;f<10;f++)z(v,ke,0,.14+.29*f,d*.24,3.92,.21,.06);z(v,ct,0,1.53,d*.28,3.97,.46,.09);for(let f=-1;f<=1;f++)z(v,fn,f*.54,1.54,d*.34,.21,.45,.05,0,0,-.36);z(v,Ie,1.36*d,1.52,d*.34,.44,.76,.09),z(v,at,1.36*d,1.68,d*.41,.29,.21,.07)}return Et(v).castShadow=!1,v}),r=i.caves[1];for(let _ of[-1,1]){let v=Ve(e,r.x,4.98,r.z+_*(r.d+.3));z(v,Ie,0,0,0,2.44,1.71,.26);for(let d of[-1,1])z(v,at,d*.27,.28,0,.14,.8,.34,0,0,-d*.76),Po(v,Zt,d*.9,.47,0,.19,1.42,.21,0,0,-d*.32);z(v,at,0,-.35,0,.14,.77,.34),Et(v)}let o=vy(e),a=Ve(e);it(a,16760631,0,0,0,.29,.28,.29,0,0,Pe/2),z(a,16762188,0,.11,-.41,.26,.18,.53),z(a,Ie,0,.21,-.32,.16,.02,.16),Hl(a,at,0,0,.34,.27,.27,.27,0,Pe/2);let c=Hl(a,at,0,0,0,1.24,1.24,.38,Pe/2),l=new Yt({color:16733975,fog:!1}),u=new Yt({color:12972285,transparent:!0,opacity:.115,depthWrite:!1}),p=new Yt({transparent:!0,opacity:.31,depthWrite:!1});p.onBeforeCompile=_=>{_.vertexShader=`varying vec3 panel;
`+_.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
panel=position;`),_.fragmentShader=`varying vec3 panel;
`+_.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
   vec2 p=floor((panel.xy+panel.z*vec2(.57,.72))*23.)*.72;
   float m=sin(p.x+sin(p.y*1.7))+cos(p.y+cos(p.x*2.));
   diffuseColor.rgb=m<-.93?vec3(.16,.24,.32):m<.36?vec3(.47,.61,.71):vec3(.85,.93,.99);`)};let h=it(e,ct,0,0,0,.044,5.35,.044);function m(_,v){_.special!==v&&(_.special=v,_.traverse(d=>{d.isMesh&&(d.normalMat??(d.normalMat=d.material),d.material=v||d.normalMat)}))}return(_,v,d,f)=>{let g=_.whistle;if(a.visible=g.owner===-1,a.visible&&(a.position.set(g.x,g.y+1.22+.13*Math.sin(_.time*3),g.z),a.rotation.y=_.time*1.8,c.rotation.x=Pe/2+.3*Math.sin(_.time*3)),s.forEach((b,w)=>{b.position.y+=((_.doors[w].open?3.05:0)-b.position.y)*Math.min(1,f*18),b.visible=b.position.y<2.94}),o.visible=!!_.yeti,_.yeti){let b=_.yeti,w=b.fall?1.15-b.fall:0,x=Qn(w/.74);o.position.set(b.x,b.y+.057*Math.sin(b.walk*2)+.65*x,b.z),o.rotation.set(x*1.48+b.hit*.63,-b.yaw,.13*x,"YXZ"),o.scale.setScalar(1-Qn((w-.78)/.37));for(let S of[-1,1])o["leg"+S].rotation.x=S*.62*Math.sin(b.walk),o["arm"+S].rotation.x=b.swing?1.3+1.23*Math.sin(Pe*(1-b.swing/.67)):b.cd>.96?1.6*(b.cd-.96)/.29:-S*.62*Math.sin(b.walk)+.32}let M=v.climb?.rope?v.climb:d.climb?.rope?d.climb:null;h.visible=!!M,M&&(h.scale.y=_.roofs[M.n].h+.8,h.position.set(M.x+.41,h.scale.y/2,M.z));let y=ws(v,d);for(let b of _.players){let w=!Xe(b.i,v.i)&&ws(v,b);m(t[b.i],v.ir&&!Xe(b.i,v.i)?l:w?b.blend>=1?p:u:null)}return m(o,v.ir||_.yeti?.hit>.135?l:null),n.forEach((b,w)=>m(b,v.ir&&_.vehicles[w].driver>=0?l:null)),y}}function by(i,e,t,n){let s=[],r=[],o=137+t.map*11,a=()=>(o=Math.imul(o,1664525)+1013904223>>>0)/4294967296,c=[5465210,5464950,6649742,4280679,8885930],l=[3178394,2135988,4750230,6527152,3167088],u=[14479615,16121087,13229807,10864863],p=[1981268,2378080,2315633,1060427],h=y=>y[Math.floor(a()*y.length)];function m(y,b,w,x){let S=new Ke(h(x));for(let R of[y,b,w])s.push(...R),r.push(S.r,S.g,S.b)}function _(y,b,w,x,S){a()>.5?(m(y,b,w,S),m(y,w,x,S)):(m(y,b,x,S),m(x,b,w,S))}function v(y,b,w){for(let x=0;x<y.length-1;x++)_(y[x],y[x+1],b[x+1],b[x],w)}function d(y,b,w,x,S){let R=11,I=[],N=(a()-.5)*w*.85,L=(a()-.5)*w*.82;for(let D=0;D<5;D++){let P=[];for(let B=0;B<R;B++){let V=2*Pe*B/R+.09*D,C=[0,.29,.59,.79,1][D],J=D===0?-5:x*(C+(a()-.5)*(D===4?0:.21)),F=(1-C)*w*(.71+.38*a());P.push([y+Math.cos(V)*F+N*C,J,b+Math.sin(V)*F*S+L*C])}P.push(P[0]),D>0&&v(I[D-1],P,D===4||D===3&&a()>.52?u:c),I.push(P)}}for(let y of[-1,1]){for(let b=-226;b<230;b+=16+a()*10)d(y*(128+a()*10),b,36+a()*5,31+a()*55,1.1);for(let b=-108;b<118;b+=23)d(b,y*(240+a()*10),37,38+a()*51,.94)}for(let y of t.caves){let I=function(D){let P=Math.abs(D)/x,B=10+14*(1-P),V=Math.abs(D)<5,C=S-.35+a()*.77,J=(oe,fe)=>[b+oe*R,fe,w+D],F=5.58+a()*.25,j=(V?9.26:5.58)+a()*.25;return[J(-F,-1),J(-F,2.3+a()*.8),J(-F+.8+a()*.7,4.72+a()*.4),J(-2,5.55+a()*.4),J(1,5.8+a()*.27),J(j-1.5,4.64+a()*.73),J(j,2.65+a()*.53),J(j,-1),J(C,-3),J(C,4.5+a()*2.2),J(C-1.4,B*.68+a()*2),J(C*.56,B*.86+a()*2.3),J(-1.5+3*a(),B+a()*2),J(-C*.57,B*.81+a()*2),J(-C+1.7,B*.67+a()*2),J(-C,4.5+a()*2.2),J(-C,-3)]},{x:b,z:w,d:x,w:S,j:R}=y,N=[-x,-x+1.6,-x+4,-10,-7,-5.1,-4.9,-2,1,3,4.9,5.1,8,11,x-3,x-1.3,x],L;for(let D of N){let P=I(D);if(L)for(let B=0;B<16;B++){let V=B<7?B===0||B===6?l:p:B>=10&&B<=13?u:c;_(L[B],L[B+1],P[B+1],P[B],V)}if(Math.abs(D)===x){let B=Math.sign(D);for(let[V,C,J,F,j]of[[0,1,15,16,c],[1,2,14,15,l],[2,3,13,14,l],[3,4,12,13,l],[4,5,11,12,l],[5,6,10,11,l],[6,7,8,9,c]])_(P[V],P[C],P[J],P[F],j);m(P[6],P[9],P[10],l);for(let V=-4;V<=4;V+=.57){let C=.34+a()*1.04;Wt(e,"peak",9366271,b+V,5.76-.044*V*V-C*.48,w+D,.17,C,.15,Pe)}for(let V of[-1,1]){z(e,Ie,b+V*5.01,1.14,w+D+B*.54,.22,2.4,.22),z(e,ct,b+V*5.01,.92,w+D+B*.54,.246,.26,.25),z(e,4648959,b+V*5.01,2.11,w+D+B*.54,.3,.86,.31);for(let C=0;C<4;C++)Wt(e,"puff",Zt,b+V*(6.5+C*1.89),.18,w+D+B*.34,1.8,.41+a()*.6,1.2);for(let C=0;C<3;C++)Wt(e,"puff",Zt,b+V*(1+C*2.55),P[12+V*C][1]-.47,w+D,2.3,.7,1.5)}}L=P}for(let D of[-1,1]){let P=b+D*4.25,B=w+D*x*.48;z(e,3297386,P,1.13,B,2.87,2.28,3.72);for(let V=0;V<6;V++)Wt(e,"puff",h(l),P+a()*.64-.32,1.13+a()*.53,B+a()-.5,1.62,1.55,1.96,a()*.25,a()*.33);Wt(e,"puff",9620447,P,2.54,B,1.42,.4,1.72,0,.09);for(let V of[-x+5.8,-3.1,2.1,x-4.1]){let C=Math.abs(V)<5&&D===R?9:5.33;for(let J=0;J<4;J++){let F=.54+a()*1.96;Wt(e,"peak",J%2?5693167:4687295,b+D*(C-.28),F*.38,w+V+J*.35,.29,F,.29,0,.3,D*.23)}}for(let V=0;V<7;V++)z(e,6351610,b+D*2.1,.018,w+(V-3)*x*.28,.13,.025,.77)}}let f=new Vt;f.setAttribute("position",new gt(s,3)),f.setAttribute("color",new gt(r,3)),f.computeVertexNormals();let g=new ki({side:_n,vertexColors:!0});n(g);let M=new Ut(f,g);M.castShadow=M.receiveShadow=!0,i.add(M)}function Qn(i){return i=qe(i,0,1),i*i*(3-2*i)}function Sy(i){let t=new Float32Array(660),n=new Float32Array(660);t.fill(-999);let s=new Vt;s.setAttribute("position",new en(t,3)),s.setAttribute("color",new en(n,3));let r=new Ps(s,new os({vertexColors:!0,size:.16,transparent:!0,opacity:.93,depthWrite:!1}));r.frustumCulled=!1,i.add(r);let o=0,a=Array.from({length:220},()=>({t:0}));function c(m,_,v,d,f,g){for(let M=0;M<d;M++){let y=o++%220,b=a[y],w=Math.random()*Pe*2,x=f*(.27+.73*Math.random());t.set([m,_,v],3*y),b.x=Math.sin(w)*x,b.z=Math.cos(w)*x,b.y=(Math.random()-.1)*f,b.t=g===3?.42:g===2?.18:.32+Math.random()*.41,b.g=g===3?-1:12,n.set(g===4?[.05,.8,1]:g===3?[.7,.79,.9]:g===0?[.74,1,1]:M%3?[1,.43,.04]:[1,1,.68],3*y)}}let l=Array.from({length:6},()=>pt(i,at,0,0,0,.31,.31,.31)),u=Array.from({length:6},()=>{let m=Ve(i);it(m,Ie,0,0,0,.2,1.96,.2),Po(m,ct,0,-1.24,0,.21,.58,.21,Math.PI),it(m,at,0,.76,0,.215,.18,.215),Po(m,at,0,2.6,0,.17,3.2,.17);for(let _=0;_<2;_++)z(m,ke,0,.78,0,.85,.46,.065,0,_*Math.PI/2);return Et(m),m}),p=Array.from({length:12},()=>{let m=new Ut(new Ds(.92,1,40),new Yt({color:16740898,transparent:!0,depthWrite:!1,side:_n}));return i.add(m),m.rotation.x=-Math.PI/2,m}),h=[0,1].map(()=>{let m=Ve(i),_=new Ut(new Ls(On,On,43,60,1,!0),new Yt({transparent:!0,depthWrite:!1,side:_n,color:7724799}));m.add(_),_.position.y=18;let v=Hl(m,at,0,.56,0,1,1,1,Pe/2);v.geometry=new Ar(On,.11,5,72);let d=new Vt,f=new Float32Array(5400);for(let M=0;M<f.length;M+=3){let y=Math.random()*Pe*2,b=Math.sqrt(Math.random())*On;f[M]=b*Math.sin(y),f[M+1]=Math.random()*44-4,f[M+2]=b*Math.cos(y)}d.setAttribute("position",new en(f,3));let g=new Ps(d,new os({color:12516095,size:.31,transparent:!0,depthWrite:!1}));return m.add(g),{root:m,squall:g,band:_,rim:v,points:f}});return{spray:c,draw(m,_){let v=0,d=0;for(let f of m.barrages)for(let g of f.shots){let M=g.at-m.time;if(M<=0)continue;let y=p[d++];if(y.visible=!0,y.position.set(g.x,g.y+.09,g.z),y.scale.setScalar(Math.max(.8,Math.min(3,M*2.4))),y.material.opacity=.56+.27*Math.sin(M*9),M>1.12)continue;let b=u[v++],w=f.i?-1:1;b.visible=!0,b.position.set(g.x+M*12*w,g.y+1.3+M*58,g.z+M*8),b.rotation.set(.137,0,-w*.204),c(b.position.x,b.position.y+2,b.position.z,3,1.3,3)}for(;v<u.length;v++)u[v].visible=!1;for(;d<p.length;d++)p[d].visible=!1;l.forEach((f,g)=>{let M=m.rockets[g];f.visible=!!M,M&&(f.position.set(M.x,M.y,M.z),c(M.x,M.y,M.z,4,1.25,3))}),h.forEach(({root:f,squall:g,band:M,rim:y,points:b},w)=>{let x=m.storms[w];if(f.visible=!!x,!x)return;f.position.set(x.x,x.y,x.z);let S=x.timer>0?.18:.95,R=Qn((x.timer+4)/.54);y.position.y=.53+.3*Math.sin(m.time*7),M.material.opacity=(S*.58+.035*Math.sin(m.time*9))*R,g.rotation.y+=_*(.62+S*2.5),g.material.opacity=S*R;for(let I=1;I<b.length;I+=3)b[I]-=_*(8+S*37),b[I]<-4&&(b[I]+=44);g.geometry.attributes.position.needsUpdate=!0}),a.forEach((f,g)=>{f.t<=0||(f.t-=_,f.y-=_*f.g,t[g*3]+=f.x*_,t[g*3+1]+=f.y*_,t[g*3+2]+=f.z*_,f.t<=0&&(t[g*3+1]=-999))}),s.attributes.position.needsUpdate=s.attributes.color.needsUpdate=!0}}}var Nh=Tu(),te=i=>document.getElementById(i),dn=0,Wi=0,_e=0,st,pn=!1,kn=!1,ui=!1,k,Hs,ti=!1,Xl,No=0,Vs=0,Uh=0,ql=0,bi=0,Br=0,Lo=0,Bd=0,kd,Gr=!0,rn,Do,Xn,Ph,ei=0;function Kl(i,e){try{return e!==void 0&&localStorage.setItem("whiteout-"+i,String(e)),localStorage.getItem("whiteout-"+i)}catch{return null}}var ms=Number(Kl("level"))||0;Ks[ms]||(ms=0);function Hd(){return It("difficulty","Bot difficulty <span>"+Ks[ms].name+" &nbsp; \u203A</span>","difficulty")}function Wd(){ms=(ms+1)%Ks.length,Kl("level",ms)}var Ti=!1,Fh=0,Uo=Pu(),Xi=!1,$l=()=>kn&&!ui&&!Ti&&!Xi;function wi(i){let e=te("network");if(!i){Ti&&(Gn.clear(),Vs=No=0,Xl=performance.now()),Ti=!1,e.hidden=!0;return}if(Ti&&te("netTitle").textContent===i)return;Ws(),Ti=!0,Gn.clear(),Xn&&(Xn.gain.value=0),document.exitPointerLock?.(),e.hidden=!1,te("netTitle").textContent=i;let t=!_e&&st?.url;te("netHint").textContent=_e?"Keep both game tabs in front. The host must keep this room open.":(kn?"Your score and positions are saved in this tab. ":"")+"Keep this tab open. Your friend can reopen the original invite and tap Join match.",te("netAction").hidden=!_e&&!t,te("netAction").textContent=_e?"Retry connection":"Copy same invite",te("netAction").onclick=async()=>{if(_e){location.reload();return}if(st)try{await navigator.clipboard.writeText(st.url),te("netAction").textContent="Copied!"}catch{prompt("Copy this invite",st.url)}},te("netLeave").onclick=Ai}var Gn=Lu($l,ds,Ql,Bh),Ze=Gn.state;jh(Ze,"whiteout",$l,qt);function Xd(i){Ze.rightStick=i,te("touch").classList.toggle("mirror",i)}Xd(Kl("stick")==="right");function qt(i){te("notice").textContent=i,clearTimeout(kd),kd=setTimeout(()=>te("notice").textContent="",2600)}function Oo(){if(!rn){let i=window.AudioContext||window.webkitAudioContext;if(!i)return;rn=new i,Ph=rn.createBuffer(1,Math.floor(rn.sampleRate*.55),rn.sampleRate);let e=Ph.getChannelData(0);for(let t=0;t<e.length;t++)e[t]=Math.random()*2-1;Do=rn.createOscillator(),Do.type="triangle",Xn=rn.createGain(),Xn.gain.value=0,Do.connect(Xn).connect(rn.destination),Do.start()}rn.resume().catch(()=>{})}function yt(i,e,t,n,s=!1){if(!rn||!Gr)return;let r=rn.currentTime,o=rn.createGain(),a=s?rn.createBufferSource():rn.createOscillator();if(s){a.buffer=Ph;let c=rn.createBiquadFilter();c.frequency.value=i,c.frequency.exponentialRampToValueAtTime(e,r+t),a.connect(c).connect(o)}else a.frequency.value=i,a.frequency.exponentialRampToValueAtTime(e,r+t),a.connect(o);o.gain.value=n,o.gain.exponentialRampToValueAtTime(1e-4,r+t),o.connect(rn.destination),a.start(),a.stop(r+t)}function qd(){Gr=!Gr,te("audio").textContent="Sound "+(Gr?"on":"off"),yt(800,300,.1,.12)}function It(i,e,t=""){return'<button id="'+i+'" class="'+t+'">'+e+"</button>"}function gs(i,e,t){te("veil").hidden=!1,te("panel").innerHTML="<small>Whiteout &nbsp; / &nbsp; Adult Mode</small><h3>"+i+"</h3>"+e,te("panel").scrollTop=0;for(let[n,s]of Object.entries(t))te(n)&&(te(n).onclick=()=>{Oo(),s()})}function Ai(){Ws(),Nh(rn,null,0),wi(""),kn=!1,ui=!1,st?.close(),st=null,_e=0,pn=!1,ei=0,Xn&&(Xn.gain.value=0),Hs?.dispose(),Hs=null,k=null,Gn.clear(),document.exitPointerLock?.(),te("hud").hidden=te("veil").hidden=!0,te("home").hidden=!1,te("panel").replaceChildren(),history.replaceState(null,"",location.href.split("#")[0])}function Oh(i){let e=_e&&location.hash.match(/^#join=([0-9a-f]{32})$/)?.[1];Ai(),e&&history.replaceState(null,"","#join="+e),gs("Match interrupted",'<p id="reason"></p>'+(e?It("retry","Retry same invite","hot"):"")+It("okay","Main menu",e?"flat":"hot"),{retry:()=>Zd(e),okay:Ai}),te("reason").textContent=i}function Yd(i=Ai){gs("Field manual","<p><b>Frost vs Ember</b> One host and up to five guests. The lobby alternates teams. Mint diamonds mark teammates and friendly fire is off. Eliminations ends at 7 team kills. In Hold Centre, stand inside A on foot for 60 total seconds. Both teams inside stops the clock. Vehicles and reinforcements cannot capture. Voice is team-only with three or more players. In a duel both players can talk. Switch maps in the match setup. Follow the blue cave symbols on your map to find tunnels through the mountains. Each has two exits and a field kit. Try Relaxed in solo training for a slower opponent.</p><p><b>View \xB7 K</b> Switch between first and third person. Aim to use your sights. Hold comma or period to lean around a corner. L toggles prone for a steady shot. On touch, tap 1P or 3P, the lean arrows or Prone. Tap again to cancel.</p><p><b>WASD</b> move \xB7 Shift sprint \xB7 C crouch \xB7 T map \xB7 M voice \xB7 P menu. Click to aim with your mouse. Left click or F fires. Right click or Z zooms. R reloads.</p><p><b>E</b> operates striped bunker doors, orange ladders and vehicles. E also returns you to the ladder from a roof. The helicopter climbs automatically. Exit over open ground.</p><p><b>1\u20134</b> switch weapon. B uses its skill. Rifle rushes, sniper rappels within 8 m of a bunker, SMG camouflages until hit or firing, shotgun grants armour. I or IR activates infrared for 9 seconds. Spot warm targets and devices, plus enemy boot prints within 36 m. Yellow prints cool to red, then fade after 10 seconds. Walls and active whiteouts block the view.</p><p><b>Sniper towers \xB7 \u271B</b> Climb either orange ladder with E or Use. The Lynx can rappel from outside with B. Crouch behind the snow ledge and stand at the front to shoot. The centre is 65 metres away. Descend on the nearer side.</p><p><b>Lynx 6 \xB7 Snow camo</b> Stand still outdoors or on a snowy roof for 1.25 seconds. Your rifle turns white. Stay scoped to watch the approaches. Movement, reloading, firing or damage breaks cover. Enemies within 6 m, infrared and tracking beacons can spot you.</p><p><b>Grenade \xB7 6</b> Throw along your aim. Aim higher for distance. It explodes on contact with a rival or vehicle, or after 1.8s. A wall can shield you from the blast.</p><p><b>C4 \xB7 7</b> Face a tank, helicopter or sled and throw from close range. Check for the vehicle name on Detonate. Tap again or press 7 to destroy it, even after it moves. You can also stick C4 to the ground or a wall and wait for a rival. Charges disappear when you die. Green + restores your two grenades and one C4.</p><p><b>G or Kit</b> cycles devices. Use Q or tap the device name to place one at your feet. Devices arm in 1.2s and last up to 75s. Only you see the blue diamond. Rivals can spot the small device on the ground, find it with IR or shoot it. Green + refills your kit and health.</p><p><b>Arc snare</b> Within 3.6 m, deals 58 damage before armour and slows for 3.2s. Place it beyond a doorway.<br><b>Tracker beacon</b> Within 9 m, reveals the enemy on your map for 9s.<br><b>Ice trap</b> Freezes movement for 3s within 3.6 m.<br><b>Echo decoy</b> Mimics gunfire on enemy radar with a red dot every 3s. Place it and move away. It can distract the solo bot.<br><b>Door charge</b> Rig a closed striped door for 70 damage. Leave by the other exit.</p><p><b>Voice chat</b> To opt in, tap Mic off or press M and allow microphone access. Speak in turn. You shows your input and the second meter shows incoming audio. Tap Enable audio if prompted. Tap Voice live or press M to mute. After a reconnect, both players must opt in again.</p><p><b>Polar bear</b> A roaming bear occasionally leaves a cave. Gunfire draws it toward either team. Its swipe slows and takes up to 15 HP, but cannot eliminate you. Shoot to scare it away or climb to safety.</p><p><b>Secret whistle</b> Search the outer valley or ridge. A gold star appears nearby. Walk over the whistle, then press H to send the Abominable Snowman after your rival. It emerges from the gold Y cave every time. Shoot it for 120 damage or sidestep its raised arms.</p><p><b>Blink \xB7 J</b> On foot, tap Blink or press J to teleport up to 24 metres in your movement direction. Stand still to jump forward. If blocked, it searches nearby for a clear landing. It clears ice and snares, works in a whiteout and leaves a brief blue trail. Recharges in 30 seconds.</p><p><b>Armour</b> The tank is on the T pad to the left of spawn, past the sled. Board using E or Ride. Aim to steer, zoom with Z or Aim, and fire the main gun with either Fire button. Tank hull 480 HP, helicopter 320, sled 100. Hull absorbs damage first. Destruction eliminates the driver. Pad timers are 60, 45 and 30 seconds respectively, independent of respawns.</p><p><b>Reinforce \xB7 U</b> Tap the map to select a drop zone for three allies. They land on clear ground, pursue the opponent and fight for up to 65 seconds. Blue triangles mark your squad. Enemy troopers can be shot. Only player eliminations score. One distracts while two flank. The team shares a 90-second cooldown.</p><p><b>Napalm \xB7 N</b> Earn a charge at four eliminations in a row. Place a 34 m fire line on the map. After 2.4 seconds it burns for 9 seconds. Escape sideways, use Blink or take shelter. Try it in the solo pause menu.</p><p><b>Artillery \xB7 X</b> Each player starts with six missiles in one salvo. Tap Artillery or press X for a snapshot of the opponent. Drag the orange circle to aim or use the arrow keys. Tap Fire 6 missiles or press Enter. The match keeps running. Your marker refreshes on reopening after 15s. The first missile lands 3.2s after launch. Move out of the circle or shelter in a bunker or cave. Artillery recharges in 75s per team.</p><p><b>Blizzard strike \xB7 V</b> Earn a strike every three eliminations in a row. One charge can be saved through a respawn. Press V or tap Blizzard to mark the enemy\u2019s current location. The storm hits after 3 seconds. It blinds the target for up to 4 seconds, including infrared and radar. Try the escape drill in the solo pause menu. Leave the 16 m circle or get under a bunker or cave roof.</p><p><b>Frostbite \xB7 5</b> On foot, press 5 or tap Launcher when the helicopter takes off. Keep it in the crosshairs and hold Fire through lock. Two direct hits bring down a fresh helicopter. Press 5 again to switch back. If you\u2019re flying, break sight behind a peak or land over clear snow with E.</p><p><b>Touch</b> Hold either Fire button and drag to aim. In the pause menu, tap Move stick to change sides. With the stick on the right, drag left to look. Tap the weapon to switch and Kit to change devices. Tap the device to deploy it. Use handles doors, ladders and vehicles.</p>"+It("back","Back","hot"),{back:i})}function ps(){let i=Fn.slice(0,4).map((n,s)=>It("gun"+s,n.name,Wi===s?"selected":"")),e={back:Ai,difficulty:()=>{Wd(),ps()},go:()=>pn?Fo():wy()},t="";_e?t="<p>"+qn[dn]+" \xB7 "+ic[dn]+"</p>":t='<small>Choose map &nbsp; \xB7 &nbsp; 400 \xD7 176 m</small><div class="mapGrid">'+qn.map((s,r)=>(e["pick"+r]=()=>{dn=r,ps()},'<button id="pick'+r+'" class="sector '+(dn===r?"selected":"")+'" aria-pressed="'+(dn===r)+'"><canvas aria-hidden="true" width="400" height="176" id="sector'+r+'"></canvas><b>'+s+"</b></button>")).join("")+'</div><p class="sectorDesc">'+ic[dn]+"</p>";for(let n=0;n<4;n++)e["gun"+n]=()=>{Wi=n,ps()};_e||(t+='<div class="row rules">'+It("kills","Eliminations",Dn?"":"selected")+It("hold","Hold centre",Dn?"selected":"")+"</div>",e.kills=()=>{Dn=!1,ps()},e.hold=()=>{Dn=!0,ps()}),t+='<p class="brief">'+(Dn?"Hold the centre on foot for 60 seconds total. Both teams inside stops the clock.":"First team to 7 eliminations wins. Shooting reinforcements earns no points.")+"</p>",_e&&(e.go=()=>{st.send({type:"ready",gun:Wi}),zh("Ready","Waiting for the host to start.")}),gs(_e?"Join match":pn?"Solo training":"Private match",t+(pn?Hd():"")+'<small>Starting weapon</small><div class="row">'+i.slice(0,2).join("")+'</div><div class="row">'+i.slice(2).join("")+'</div><p class="perk"><b>'+Fn[Wi].type+" &nbsp; / &nbsp; "+qo[Wi]+"</b>"+vu[Wi]+"</p>"+It("go",_e?"Ready up":pn?"Deploy":"Create invite","hot")+It("back","Cancel","flat"),e),_e||Iu()}function zh(i,e){gs(i,"<p>"+e+"</p>"+It("cancel","Cancel"),{cancel:Ai})}var jl=()=>Dn?"Hold the centre \xB7 60s":"Eliminations \xB7 First to 7",Dn=!1,kr=new Map,Si=[],hi=[],Yl=[],Lh=0;function Wl(){let i=[...kr].sort((s,r)=>s[0]-r[0]),e=i.length&&i.every(([,s])=>s!=null),t=(s,r)=>'<div class="seat '+(s%2?"ember":"")+'"><b>'+Xs(s)+"</b><span>"+(s===0?"Host":r==null?"Choosing\u2026":"Ready")+"</span></div>",n=[t(0,Wi),...i.map(([,s],r)=>t(r+1,s))].join("");gs("Squad lobby","<p>"+qn[dn]+" \xB7 "+jl()+'</p><div class="lineup">'+n+"</div><p>"+(i.length+1)+' / 6 players \xB7 Share this link with up to five friends. Keep this tab open. Teams alternate as players join.</p><input readonly aria-label="Private invite"><div class="row">'+It("copy","Copy link","selected")+(navigator.share?It("share","Share"):"")+"</div>"+It("start",e?"Start match":"Waiting for players\u2026","hot")+It("cancel","Cancel","flat"),{cancel:Ai,copy:async()=>{try{await navigator.clipboard.writeText(st.url),qt("Invite copied")}catch{document.querySelector("input").select(),qt("Copy the selected link")}},share:()=>navigator.share({title:"Whiteout",url:st.url}).catch(()=>{}),start:()=>{e&&(Si=[Wi,...i.map(([,s])=>s)],st.lock(),Fo())}}),te("start").disabled=!e,document.querySelector("input").value=st.url}function wy(){kr.clear(),zh("Private room","Creating invite\u2026"),st=oc(null,Wl,jd,Oh,qt,wi)}function Zd(i){_e=1,zh("Connecting","Looking for your host\u2026"),st=oc(i,()=>{},jd,Oh,qt,wi)}var Jd=["frag","plastic","command","change","swap","reload","use","select","skill","infra","call","launch","blink","blizzard","salvo","drop","burn"];function Kd(i=!1){let{players:e,vehicles:t,med:n,traps:s,time:r,win:o,whistle:a,yeti:c,storms:l,rockets:u,barrages:p,reloadAt:h,dropAt:m,fires:_}=k,v=i||!st.modern?k.events:k.events.filter(f=>f.id>Fh),d=k.doors.reduce((f,g,M)=>g.open?f|1<<M:f,0);return{bear:k.bear,control:k.control,clock:k.clock,bombs:k.bombs,players:e,vehicles:t,events:v,med:n,traps:s,time:r,win:o,whistle:a,yeti:c,storms:l,rockets:u,barrages:p,reloadAt:h,dropAt:m,fires:_,squad:k.squad.map(lu),doors:d}}function Gd(i,e){for(let t of["players","vehicles","time","traps","med","win","whistle","yeti","storms","rockets"])k[t]=i[t];if(k.control=i.control,k.clock=i.clock,k.bear=i.bear,k.bombs=i.bombs||[],k.squad=i.squad||[],k.dropAt=i.dropAt||[1/0,1/0],k.fires=i.fires||[],k.barrages=i.barrages||[],k.reloadAt=i.reloadAt||[1/0,1/0],k.doors.forEach((t,n)=>t.open=!!(i.doors&1<<n)),k.events=e||!st.modern?i.events:k.events.concat(i.events).slice(-48),e){let t=k.players[_e];Gn.clear(),Object.assign(Ze,{yaw:t.yaw,pitch:t.pitch,seq:t.seq,prone:t.prone,low:t.low,flying:t.air}),ql=t.life,Jl=k.events.at(-1)?.id||0}Uh=performance.now()}function $d(i,e=!1){st.send({type:"deploy",round:ei,map:dn,hold:Dn,guns:Si,seat:i,resume:e?Kd(!0):null},i)}function jd(i,e){if(_e)i.type==="offer"&&qn[i.map]&&(dn=i.map,Dn=i.hold,ps()),i.type==="waiting"&&wi("Waiting for the other team\u2026"),i.type==="deploy"&&qn[i.map]&&(_e=i.seat,Si=i.guns,Dn=i.hold,wi(""),(!i.resume||!kn||dn!==i.map||ei!==i.round)&&(dn=i.map,ei=i.round-1,Fo()),kn&&i.resume&&(Gd(i.resume,!0),qt("Back in the match \xB7 Voice off"))),i.type==="state"&&kn&&i.round===ei&&(Ti&&wi(""),Gd(i,!1));else{if(i.type==="left"){if(!ei){kr.delete(e),Wl();return}if(!k?.players[e])return;Xo(k,e,!0),hi[e]={},qt(Xs(e)+" disconnected"),kn&&!k.players.some(t=>t.i%2&&!t.off)&&(st.send({type:"waiting"}),wi("Waiting for the other team\u2026"));return}if(i.type==="joined"&&(k&&ei>0?(Xo(k,e,!1),Yl[e]=performance.now(),hi[e]={yaw:k.players[e].yaw},Vs=0,$d(e,!0),k.players.some(t=>t.i%2&&!t.off)&&wi(""),kn&&qt(Xs(e)+" rejoined")):(kr.set(e,null),st.send({type:"offer",map:dn,hold:Dn},e),Wl())),i.type==="ready"&&!ei&&kr.has(e)&&Number.isInteger(i.gun)&&i.gun>=0&&i.gun<4&&(kr.set(e,i.gun),Wl()),kn&&i.type==="input"&&i.round===ei&&k.players[e]&&!k.players[e].off){let t=i.c,n=hi[e];if(!t||!["yaw","pitch","m","s","seq"].every(s=>Number.isFinite(t[s])))return;Yl[e]=performance.now();for(let s of["low","prone","zoom","fire","run","touch"])n[s]=!!t[s];for(let s of Jd)t[s]&&(["salvo","burn","drop"].includes(s)?Ms(t[s])&&(n[s]={x:t[s].x,z:t[s].z}):n[s]=s==="select"?qe(Math.round(Number(t[s])||1),1,4):!0);Object.assign(n,{lean:qe(Number(t.lean)||0,-1,1),s:qe(t.s,-1,1),m:qe(t.m,-1,1),yaw:t.yaw,pitch:t.pitch,seq:t.seq})}}}function Fo(){if(Lh=0,Fh=0,Gn.clear(),ei++,ql=0,bi=Br=Lo=0,te("hud").classList.remove("blinded"),No=0,Vs=0,Jl=0,ti=!1,Object.assign(Ze,{yaw:_e%2?Math.PI:0,pitch:0,seq:0,low:!1}),pn&&(Si=[Wi,0]),k=gu(dn,Si),k.level=ms,k.hold=Dn,k.wild=22+Math.random()*23,hi=k.players.map(i=>({yaw:i.yaw})),Yl=k.players.map(()=>performance.now()),st&&!_e)for(let i=1;i<Si.length;i++)st.online(i)||Xo(k,i,!0);try{Hs?.dispose(),Hs=zd(te("world"),k)}catch(i){console.error(i),Hs=null,Oh("Could not load the 3D scene. Try a browser with WebGL 2.");return}if(kn=!0,ui=!1,te("veil").hidden=te("home").hidden=!0,te("hud").hidden=!1,te("panel").replaceChildren(),te("touch").hidden=!Ze.touch,te("mic").hidden=pn,te("zone").textContent=qn[dn],te("plot").classList.remove("wide"),te("legend").hidden=!0,te("notice").textContent="",te("marker").style.opacity=0,!_e){if(st)for(let i=1;i<Si.length;i++)$d(i);Zl()}te("goal").textContent=Dn?"HOLD \xB7 60s":"FIRST TO 7",te("levels").lastElementChild.textContent=Si.length>2?"Team":"Friend",te("objective").hidden=!Dn,pn||qt(Xs(_e)+" \xB7 "+jl()+(Si.length>2?" \xB7 Team voice":"")),!_e&&st&&!k.players.some(i=>i.i%2&&!i.off)&&wi("Waiting for the other team\u2026"),Uh=Xl=performance.now()}function Zl(){Ze.touch||te("world").requestPointerLock?.()?.catch?.(()=>{})}function Ws(i=!1){Xi&&(Xi=!1,te("targeting").hidden=!0,Gn.clear(),i&&Zl())}function zo(i="salvo"){if(!$l()||k.time<0||k.win>=0)return;let e=k.players[_e],t=bn(k,e);if(!(e.dead||Un(k,e)||e.climb||i==="salvo"&&k.time<k.reloadAt[_e]||i==="burn"&&!e.napalm||i==="drop"&&k.time<k.dropAt[_e])){if(i!=="drop"&&(t.dead||t.shield)){qt("Wait for the enemy shield to clear");return}ti&&Ql(),Xi=i,Gn.clear(),document.exitPointerLock?.(),Uo.open(k,_e,i),Uo.tick(k.time),yt(690,1350,.13,.1)}}function Qd(){if(!Xi)return;let i=Uo.point,e=Xi;Ws(!0),Ze[e]=i}te("artillery").onclick=()=>zo();te("reinforce").onclick=()=>zo("drop");te("napalm").onclick=()=>zo("burn");te("sendStrike").onclick=Qd;te("abort").onclick=()=>Ws(!0);addEventListener("keydown",i=>{if(!Xi){let t={KeyX:"salvo",KeyU:"drop",KeyN:"burn"}[i.code];t&&!i.repeat&&$l()&&(i.preventDefault(),t==="burn"&&!k.players[_e].napalm?qt("Earn Napalm with 4 eliminations in a row"):zo(t));return}let e={ArrowUp:[0,-2],ArrowDown:[0,2],ArrowRight:[2,0],ArrowLeft:[-2,0]}[i.code];e?(i.preventDefault(),Uo.nudge(...e)):!i.repeat&&["Escape","KeyX","KeyP"].includes(i.code)?(i.preventDefault(),Ws(!0)):!i.repeat&&i.code==="Enter"&&document.activeElement?.id!=="abort"&&document.activeElement?.id!=="recenter"&&(i.preventDefault(),Qd())});function Ql(){!ti&&k&&Un(k,k.players[_e])||(ti=!ti,Dh=0,te("plot").classList.toggle("wide",ti),te("legend").hidden=!ti)}async function Bh(){st&&(Oo(),st.voice.state==="Enable audio"?await st.listen():await st.toggle())}function ds(){!kn||Ti||(ui=!0,document.exitPointerLock?.(),Gn.clear(),gs(pn?"Paused":"Live match","<p>"+qn[dn]+" \xB7 "+jl()+(pn?"":" \xB7 Match continues while this menu is open")+'</p><div class="lineup">'+k.players.map(i=>'<div class="seat '+(i.i%2?"ember":"")+'"><b>'+Xs(i.i)+(i.i===_e?" \xB7 You":"")+"</b><span>"+(i.off?"Away":i.score+" KO")+"</span></div>").join("")+"</div>"+It("resume","Resume","hot")+It("tips","Field manual")+(pn?Hd()+(!k.players[0].dead&&!k.players[0].shield&&!k.storms.length&&k.time>=0?It("drill","Blizzard escape drill")+(!k.fires.length&&!k.players[1].dead&&!k.players[1].shield?It("practiceFire","Practice napalm strike"):""):""):"")+It("touchMode","Touch controls "+(Ze.touch?"on":"off"))+(Ze.touch?It("hand","Move stick \xB7 "+(Ze.rightStick?"Right":"Left")+"  \u203A"):"")+(pn?"":It("chat",st.muted?"Turn mic on":"Turn mic off"))+It("audioMode","Sound "+(Gr?"on":"off"))+It("leave","Leave match","flat"),{practiceFire:()=>{pn&&(k.players[0].napalm=!0,ui=!1,te("veil").hidden=!0,zo("burn"))},drill:()=>{let i=k.players[0];k.storms.push({i:1,x:i.x,z:i.z,y:ft(i.x,i.z,k.map),timer:3,pulses:0}),yt(410,970,.34,.16),ui=!1,te("veil").hidden=!0,Zl()},difficulty:()=>{Wd(),k.level=ms,k.lock=null,ds()},hand:()=>{Xd(!Ze.rightStick),Kl("stick",Ze.rightStick?"right":"left"),ds()},resume:()=>{ui=!1,te("veil").hidden=!0,Zl()},leave:Ai,tips:()=>Yd(ds),touchMode:()=>{Ze.touch=!Ze.touch,te("touch").hidden=!Ze.touch,ds()},chat:async()=>{await Bh(),ui&&kn&&ds()},audioMode:()=>{qd(),ds()}}))}function Ty(){Ws(),st&&!st.muted&&st.toggle(),Nh(rn,null,0),kn=!1,ui=!1,document.exitPointerLock?.(),Gn.clear(),Xn&&(Xn.gain.value=0),gs(Xe(k.win,_e)?"Victory":"Defeat","<p>"+qn[dn]+" &nbsp; / &nbsp; "+jl()+"</p><p>"+vs(k,_e)+" \u2013 "+vs(k,_e+1)+" \xB7 Your eliminations "+k.players[_e].score+"</p>"+(_e?"<p>Waiting for a rematch from your host.</p>":It("again","Rematch","hot")+It("next","Next map"))+It("leave","Leave match","flat"),{again:Fo,next:()=>{dn=(dn+1)%3,Fo()},leave:Ai})}te("host").onclick=()=>{Oo(),pn=!1,ps()};te("solo").onclick=()=>{Oo(),pn=!0,ps()};te("audio").onclick=()=>{Oo(),qd()};te("how").onclick=()=>Yd();te("plot").onclick=Ql;te("menu").onclick=ds;te("mic").onclick=Bh;for(let i of["use","reload","change","skill","infra","call","launch","blink","blizzard"])te(i).onclick=()=>Ze[i]=!0;var Vd=location.hash.match(/^#join=([0-9a-f]{32})$/);Vd&&gs("Private invite","<p>Join a private match with up to six players. In groups of three or more, voice chat is for teammates. Your mic starts off. Only join someone you know.</p>"+It("enter","Join match","hot")+It("cancel","Cancel","flat"),{enter:()=>Zd(Vd[1]),cancel:Ai});var Jl=0,Dh=0;function Ay(i,e){let t=te("radar"),n=ti?1200:560;t.height!==n&&(t.height=n);let s=t.getContext("2d");s.resetTransform(),s.clearRect(0,0,560,n),ti?s.setTransform(2.91,0,0,2.91,280,600):s.setTransform(4.1,0,0,4.1,280-i.x*4.1,280-i.z*4.1),s.fillStyle="#152f40",s.fillRect(-88,-200,176,400);for(let o=-88;o<88;o+=4)for(let a=96;a<160;a+=4){let c=Nn(o+2,a+2,k.map);s.fillStyle=c>10?"#7396a8":c>6?"#4a6b7d":c>2?"#2c5265":c<-.8?"#0a526c":"#152f40",s.fillRect(o,a,4,4),s.fillRect(-o-4,-a-4,4,4)}s.strokeStyle="#d6e7ff41",s.lineWidth=.46;for(let o=-88;o<=88;o+=22)s.strokeRect(o,-200,.05,400);for(let o=-200;o<=200;o+=20)s.strokeRect(-88,o,176,.05);for(let o of k.walls)s.fillStyle=o.k==="cliff"?"#516982":o.k==="pine"?"#467778":o.k==="freight"?"#728d9d":o.k==="barrier"?"#8b8274":"#a2b2be",s.fillRect(o.x-o.w,o.z-o.d,2*o.w,2*o.d);let r=(o,a,c)=>{s.fillStyle=c,s.font="bold "+(ti?8:9)+"px Arial",s.textAlign="center",s.textBaseline="middle",s.fillText(a,o.x,o.z)};for(let o of k.caves){s.fillStyle="#18677d",s.fillRect(o.x-5.8,o.z-o.d,11.6,2*o.d);for(let a of[-1,1])r({x:o.x,z:o.z+a*o.d},"\u25C9","#70f5ff")}Dn&&(s.beginPath(),s.arc(0,0,In.r,0,Math.PI*2),s.fillStyle="#ffd85b48",s.fill(),s.strokeStyle="#ffdf65",s.lineWidth=1.3,s.stroke(),r(In,"A","#fff5a1"));for(let o of k.posts)r(o,o.type==="tower"?"\u271B":o.type==="deck"?"\u25B3":"\u25A3","#ffc46a");for(let o of k.med)o.cool||r(o,"+","#6bffac");for(let o of k.vehicles){let a={heli:"H",tank:"T",sled:"S"}[o.type];o.respawn?r({x:o.ox,z:o.oz},a+Math.ceil(o.respawn),"#ffbb7d"):o.driver<0&&r(o,a,"#fff")}for(let o of k.squad)Xe(o.i,_e)&&r(o,"\u25B2","#6fffdc");for(let o of k.fires)s.fillStyle=Xe(o.i,_e)?"#ffb337ae":"#ff3e20c2",s.fillRect(o.x-17,o.z-5,34,10);for(let o of k.bombs)o.i===_e&&o.sticky&&r(o,"C4","#ffca62");for(let o of k.traps)o.i===_e&&r(o,"\u25C6","#67f8ff");for(let o of k.roofs)o.tower&&(s.fillStyle="#ff9538",s.fillRect(o.rx-1.4,o.lz-1.4,2.8,2.8)),s.fillStyle="#ff9538",s.fillRect(o.lx-1.4,o.lz-1.4,2.8,2.8);for(let o of k.traps)Eu(o,_e)&&r(o,"\u25CF","#ff5248");k.whistle.owner===-1&&he(i,k.whistle)<46&&r(k.whistle,"\u2605","#ffcc33"),r(k.caves[1],"Y","#ffba40"),k.bear&&he(k.bear,i)<45&&r(k.bear,"B","#ffda8b"),k.yeti?.hp&&r(k.yeti,"Y","#ff6652");for(let o of k.barrages){s.beginPath(),s.arc(o.x,o.z,qs,0,Math.PI*2),s.fillStyle=Xe(o.i,_e)?"#ffad353d":"#ff352c65",s.fill(),s.strokeStyle=Xe(o.i,_e)?"#ffba54":"#ff5248",s.lineWidth=1.4,s.stroke();for(let a of o.shots.slice(o.landed))s.fillRect(a.x-1.4,a.z-1.4,2.8,2.8)}for(let o of k.storms)s.beginPath(),s.arc(o.x,o.z,On,0,Math.PI*2),s.fillStyle="#73e7ff55",s.fill(),s.strokeStyle=Xe(o.i,_e)?"#73f3ff":"#ff6434",s.lineWidth=1.6,s.stroke();for(let o of k.players)if(!(o.i===_e||o.off||o.dead)){if(Xe(o.i,_e)){r(o,"\u25C6","#52ffcb");continue}(o.air||o.tank)&&r(o,o.air?"H":"T","#ff8043"),!o.dead&&(o.scan||o.ping&&k.time-o.ping.at<1.6)&&r(o.scan?o:o.ping,"\u25CF","#ff5248")}s.save(),s.translate(i.x,i.z),s.rotate(i.yaw),s.beginPath(),s.moveTo(0,-8),s.lineTo(5,5),s.lineTo(0,3),s.lineTo(-5,5),s.closePath(),s.fillStyle="#5bf7ff",s.strokeStyle="#091826",s.lineWidth=1,s.stroke(),s.fill(),s.restore()}function Ey(i,e){let t=k.players[_e],n=bn(k,t),s=$s(t),r=Fn[s],o=k.vehicles[t.ride],a=k.vehicles[Wo(k,t)],c=Un(k,t);Xi&&(c||t.dead||Xi!=="drop"&&(n.dead||n.shield)||k.win>=0||t.climb||t.hit>0||Ys(k,t)?Ws():Uo.tick(k.time)),c&&ti&&Ql(),te("hud").classList.toggle("blinded",c),te("hud").classList.toggle("inTank",!!t.tank),c&&e>=Bd&&(Bd=e+300,yt(1800,300,.54,.47,!0));let l=k.caves.find(C=>Math.abs(t.x-C.x)<=C.w&&Math.abs(t.z-C.z)<=C.d+3&&t.y<6);te("zone").textContent=l&&!ti?l===k.caves[1]?"Yeti lair":l.name:qn[k.map],t.life!==ql&&(ql=t.life,Gn.clear(),Object.assign(Ze,{yaw:_e%2?Math.PI:0,pitch:0,low:!1})),t.air&&!Ze.flying&&Math.abs(Ze.pitch)<.15?Ze.pitch=-.33:!t.air&&Ze.flying&&(Ze.pitch=0),Ze.flying=t.air,Ze.precise=s===1;for(let C of k.events)if(C.id>Jl){if(Jl=C.id,Hs.event(C,_e),C.k==="fire"){let J=C.i===_e?.47:.19;yt(148,35,.22,J),yt(6600,210,C.gun===1?.51:.21,J,!0)}if(C.k==="ice"&&C.i===_e&&(te("marker").style.color="#83edff",bi=.18,yt(1820,760,.11,.13)),C.k==="slain"&&(qt("Yeti defeated"),yt(144,34,.78,.28),yt(2150,100,.5,.21,!0)),C.k==="blink"&&((C.i===_e||Math.min(he(t,C),Math.hypot(t.x-C.X,t.z-C.Z))<36)&&(yt(320,1740,.21,.18),yt(3300,170,.42,.45,!0)),C.i===_e&&(te("hud").animate?.([{boxShadow:"inset 0 0 19vmin #4edfff"},{boxShadow:"inset 0 0 0 transparent"}],390),qt("Blink \xB7 "+Math.round(Math.hypot(C.x-C.X,C.z-C.Z))+" m"))),C.k==="drop"||C.k==="napalm"){let J=Xe(C.i,_e);qt(C.k==="drop"?J?"Squad inbound \xB7 3 allies":"Enemy paratroopers inbound":J?"Napalm inbound":"Enemy napalm inbound"),yt(520,980,.43,.16)}if(C.k==="squadFire"&&he(C,t)<70&&yt(1200,160,.16,.21,!0),C.k==="trooper"&&!Xe(C.i,_e)&&(bi=.18,te("marker").style.color="#ffb64e",C.down&&qt("Enemy trooper down")),C.k==="toss"&&he(C,t)<20&&(yt(710,230,.24,.14,!0),C.i===_e&&C.sticky&&qt("C4 thrown \xB7 Tap Detonate to trigger")),C.k==="barrage"&&(C.i===_e&&qt("Artillery inbound \xB7 6 missiles"),(C.i===_e||he(C,t)<35)&&(yt(830,410,.47,.22),yt(126,47,.52,.25,!0))),(C.k==="storm"||C.k==="launch")&&(yt(340,80,.6,.3,!0),yt(410,970,.34,.16)),C.k==="roar"&&he(t,C)<70&&(yt(133,35,.82,.33),yt(490,110,.8,.4,!0)),C.k==="whistle"&&(yt(1200,2300,.46,.18),yt(76,30,.76,.37),qt(Xe(C.i,_e)?"Yeti summoned":k.yeti?.target===_e?"The Yeti is hunting you":"Enemy Yeti released")),C.k==="door"&&he(C,t)<25&&(yt(340,60,.32,.25,!0),yt(90,36,.28,.13)),C.k==="message"&&C.i===_e&&qt(C.text),C.k==="hit"&&C.source===_e){bi=.22,Br=.61;let J=C.kind==="Precision hit";te("damage").textContent=(J?"Precision \xB7 ":C.armoured?"Armour \xB7 ":"")+C.value,te("damage").style.color=te("marker").style.color=J?"#ffbe50":C.armoured?"#89eeff":"#fff",yt(C.armoured?2270:1400,650,.13,.14),yt(275,63,.17,.19)}else C.k==="hit"&&C.i===_e&&(yt(460,55,.19,.37,!0),(Fn.some(J=>J.name===C.kind)||C.kind==="Precision hit")&&(Lo=.66,te("bearing").style.transform="translate(-50%,-50%) rotate("+(C.from-t.yaw)+"rad)"));if(C.k==="down"&&C.source===_e&&(bi=.42,te("marker").style.color="#ff6b41",yt(864,191,.32,.13)),C.k==="down"&&C.source===_e&&qt(t.streak===4?"Napalm ready \xB7 4 streak":t.streak%3===0?"Blizzard strike ready":"Elimination  /  "+C.kind),["pulse","blast","burst"].includes(C.k)){let J=.75/(1+he(t,C)*.025);yt(170,29,.89,J),yt(4700,130,.54,J,!0),yt(69,31,1.41,J*.59),C.vehicle&&qt(Zi[C.vehicle]+" destroyed \xB7 See map for return time"),C.k==="pulse"&&C.i===_e&&qt(Js[C.type]+" triggered")}}if(Xn&&(Xn.gain.value=o&&Gr&&!ui?.1:0,o&&(Do.frequency.value=(t.air?47+Math.sin(e*.047)*9:t.tank?39:59)+Math.abs(o.speed)*2)),bi=Math.max(0,bi-i),te("marker").style.opacity=Math.min(1,bi*16),te("marker").style.scale=bi?String(1+Math.max(0,bi-.16)*1.42):"1",Br=Math.max(0,Br-i),Lo=Math.max(0,Lo-i),te("damage").style.opacity=Math.min(1,Br*6),te("damage").style.transform="translateY("+Math.round(Br*30-18)+"px)",te("bearing").style.opacity=Math.min(1,Lo*4),te("blood").style.opacity=t.hit*2.8+(t.hp<30?.25:0),te("scopeMask").hidden=!t.aim||s!==1||t.dead>0,te("us").textContent=vs(k,_e),te("them").textContent=vs(k,_e+1),Dn){let C=he(In,t)<=In.r,J=Math.atan2(-t.x,t.z)-t.yaw,F=["\u2191","\u2197","\u2192","\u2198","\u2193","\u2199","\u2190","\u2196"][(Math.round(J*4/Math.PI)%8+8)%8];te("objective").textContent="A  \xB7  "+(k.control===3?"Contested":k.control?k.control===1<<_e%2?"Holding":"Enemy holding":"Neutral")+(C?t.ride>=0?" \xB7 Exit vehicle":"":"  "+F+" "+Math.round(he(In,t))+" m"),te("objective").classList.toggle("hostile",!!(k.control&1<<(_e+1)%2))}if(te("count").textContent=k.win>=0?"":k.time<0?Math.ceil(-k.time):t.dead?"DEPLOY IN "+Math.ceil(t.dead):"",te("hp").textContent=Math.ceil(t.hp)+" HP",te("line").firstElementChild.style.width=t.hp+"%",te("posture").hidden=!Ze.touch||t.ride>=0||!!t.dead||!!t.climb||k.time<0,(t.ride>=0||t.climb)&&(Ze.tilt=0,Ze.prone=!1),Ze.touch)for(let[C,J]of[["leftPeek",Ze.lean<0],["rightPeek",Ze.lean>0],["prone",!!Ze.prone]])te(C).setAttribute("aria-pressed",String(J));te("condition").textContent=[k.time<0?"Descending \xB7 "+Math.ceil(10*-k.time)+" m":"",t.blend>=1?"Snow camo active":t.blend?"Snow camo "+Math.floor(t.blend*100)+"%":"",t.roof>=0?k.roofs[t.roof].tower?"Sniper tower":"Rooftop":"",t.camo?"Camo":"",t.freeze?"Frozen":"",t.armour?"Armour":"",t.rush?"Rush":"",t.prone?"Prone":t.low?"Crouched":"",t.shield?"Shield":"",t.scan?"Tracked":"",t.slow?"Slowed":"",t.ir?"IR \xB7 10s trail":""].filter(Boolean).join("  /  ");let u=k.vehicles.find(C=>C.respawn&&Math.hypot(C.ox-t.x,C.oz-t.z)<10);te("ride").textContent=o?Zi[o.type]+" \xB7 "+Math.ceil(o.hp)+"/"+o.max+" HP \xB7 "+Math.round(Math.abs(o.speed)*3.6)+" km/h \xB7 "+Math.round((o.yaw*180/Math.PI%360+360)%360)+"\xB0"+(t.air?" \xB7 "+Math.round(t.y-ft(t.x,t.z,k.map))+" m":""):u?Zi[u.type]+" returns in "+Math.ceil(u.respawn)+"s":"",te("optic").hidden=!t.tank||Ze.third&&!Ze.zoom,t.tank&&(te("sightMode").textContent="BOREAL 90   /   "+(t.aim?"3\xD7":"1\xD7")+"   /   "+String(Math.round((t.yaw*180/Math.PI%360+360)%360)).padStart(3,"0")+"\xB0",te("breech").textContent=t.reload?"RELOADING":t.cd?"CYCLING":"READY");let p=Yo(k,t),h=!!t.ir&&!t.dead&&!c;te("world").classList.toggle("thermal",h),te("hud").classList.toggle("thermal",h);let m=C=>C?" "+Math.ceil(C)+"s":"";te("skill").textContent=(Ze.touch?"":"B  ")+qo[t.gun]+m(t.cool),te("infra").textContent=(Ze.touch?"":"I  ")+"IR"+m(t.ir||t.irCool),te("infra").classList.toggle("live",h),te("skill").classList.toggle("live",!!(t.rush||t.camo||t.armour||t.climb));let _=Math.ceil((t.blinkAt||0)-k.time);te("blink").hidden=t.ride>=0||!!t.climb||t.dead||k.time<0,te("blink").disabled=_>0,te("blink").textContent=(Ze.touch?"":"J  ")+"Blink"+(_>0?" "+_+"s":""),te("call").hidden=k.whistle.owner!==_e,te("call").textContent=Ze.touch?"Whistle":"H  Whistle";let v=k.whistle.owner===-1&&he(t,k.whistle)<46,d=k.yeti;te("hunt").hidden=!d&&!v,te("hunt").style.setProperty("--life",d?d.hp/1.2+"%":"0%"),te("hunt").textContent=d?d.hp?(d.wake?k.caves[1].name:Xe(d.owner,_e)?"Your Yeti":d.swing?"Dodge now":"Yeti")+" \xB7 "+d.hp+" HP \xB7 "+Math.round(he(t,d))+" m \xB7 "+Math.ceil(d.life)+"s":"Yeti defeated":v?"\u2605 Secret whistle \xB7 "+Math.round(he(t,k.whistle))+" m":"",te("run").textContent=t.napalm?"NAPALM READY":t.streak===3?"NAPALM 3 / 4":t.strike?"STRIKE READY":"STREAK "+t.streak%3+" / 3";let f=Math.ceil(k.dropAt[_e]-k.time),g=k.squad.filter(C=>Xe(C.i,_e));te("reinforce").hidden=c||t.dead||!!t.climb||k.time<0||!Number.isFinite(f),te("reinforce").disabled=f>0,te("reinforce").textContent=(Ze.touch?"":"U  ")+(g.length?"Squad \xD7 "+g.length+" \xB7 "+Math.ceil(g[0].until-k.time)+"s":f>0?"Squad "+f+"s":"Reinforce"),te("napalm").hidden=c||!t.napalm||t.dead,te("napalm").textContent=(Ze.touch?"":"N  ")+"Napalm";let M=k.players.find(C=>!Xe(C.i,_e)&&C.air);te("launch").hidden=t.ride>=0||t.dead||!M&&!t.launcher,te("launch").textContent=(Ze.touch?"":"5  ")+(t.launcher?"Primary":"Launcher"),te("blizzard").hidden=c||!t.strike||t.dead,te("blizzard").textContent=(Ze.touch?"":"V  ")+"Blizzard";let y=Math.ceil(k.reloadAt[_e]-k.time),b=te("artillery");b.hidden=c||t.dead||k.time<0||!!t.climb||!Number.isFinite(y),b.disabled=y>0,b.textContent=(Ze.touch?"":"X  ")+"Artillery"+(y>0?" "+y+"s":"");let w=k.bombs.find(C=>C.i===_e&&C.sticky),x=k.vehicles[w?.mount],S=c||t.dead||!!t.climb||k.time<0||t.frags==null;te("frag").hidden=S||t.ride>=0,te("frag").disabled=!t.frags||k.time<t.throwAt||!!t.shield||!!t.freeze,te("frag").textContent=(Ze.touch?"":"6  ")+"Grenade \xD7 "+t.frags,te("plastic").hidden=S||t.ride>=0&&!w,te("plastic").disabled=w?k.time<w.at||!!x&&t.ride===w.mount:!t.charges||k.time<t.throwAt||!!t.shield||!!t.freeze,te("plastic").classList.toggle("armed",!!w),te("plastic").textContent=(Ze.touch?"":"7  ")+(w?x&&t.ride===w.mount?"Exit to trigger":k.time<w.at?"Arming\u2026":"Detonate"+(x?" \xB7 "+(x.type==="heli"?"Heli":x.type==="tank"?"Tank":"Sled"):""):"C4 \xD7 "+t.charges);let R=k.bombs.find(C=>!Xe(C.i,_e)&&(C.sticky?C.mount>=0&&C.mount===t.ride:Math.hypot(he(C,t),C.y-t.y)<7)),I=Ys(k,t),N=k.barrages.find(C=>C.i===_e),L="",D=!1,P=k.fires.find(C=>!Xe(C.i,_e)&&bs(C,t)),B=k.storms.find(C=>!Xe(C.i,_e)&&he(t,C)<On)||k.storms.find(C=>!Xe(C.i,_e));if(c)D=!0,L="Move to escape \xB7 "+Math.max(0,4+B.timer).toFixed(1)+"s";else if(R)D=!0,L=R.sticky?"Enemy C4 attached \xB7 Exit now":"Grenade \xB7 Move! "+Math.max(0,R.at-k.time).toFixed(1)+"s";else if(P&&!Pn(k,t)&&!t.air)D=!0,L="Napalm \xB7 Move off the line \xB7 "+(P.start>k.time?(P.start-k.time).toFixed(1)+"s":Math.ceil(P.end-k.time)+"s left");else if(I){D=!Pn(k,t)&&!t.shield&&!t.air;let C=I.shots[0].at-k.time;D&&e>=Lh&&(Lh=e+460,yt(1260,610,.3,.33),yt(840,410,.32,.17)),L="\u26A0 ARTILLERY \xB7 "+(D?"Move "+Math.ceil(qs-he(t,I))+" m":"In cover")+" \xB7 "+(C>0?C.toFixed(1)+"s":6-I.landed+" left")}else t.air&&(k.players.some(C=>!Xe(C.i,_e)&&C.lock)||k.rockets.some(C=>C.target===_e))?(D=!0,L=(k.rockets.some(C=>C.target===_e)?"Missile inbound":"Enemy locking on")+" \xB7 Land or break sight"):B?(D=he(B,t)<On&&!Pn(k,t),L="Blizzard \xB7 "+(D?"Move "+Math.ceil(On-he(B,t))+" m to escape":"Clear")+(B.timer>0?" \xB7 "+B.timer.toFixed(1)+"s":"")):t.launcher?L=M?t.reload?"Reloading launcher":t.lock===1?"Locked \xB7 Fire":t.lock?"Hold fire \xB7 "+Math.floor(t.lock*100)+"%":"Aim at heli \xB7 Hold fire":"No airborne target":k.bear&&he(k.bear,t)<19&&k.bear.leave>k.time&&t.ride<0?(D=k.bear.target===_e,L="Polar bear \xB7 "+Math.ceil(he(k.bear,t))+" m \xB7 "+(D&&k.bear.swipe?"Dodge!":"Shoot to scare away")):N?L="Artillery \xB7 "+N.landed+" / 6 impacts":k.storms.length&&(L="Blizzard \xB7 "+(k.storms[0].timer>0?k.storms[0].timer.toFixed(1)+"s":"Impact"));te("warning").hidden=!L||t.dead,te("warning").textContent=L,te("warning").classList.toggle("danger",D);let V=t.gun===1&&!t.cool&&k.roofs.some(C=>he(t,C)<14)&&t.ride<0;if(te("hint").textContent=t.reload?"RELOADING":t.dead?"":p.label?(t.climb?"":Ze.touch?"Use \xB7 ":"E \xB7 ")+p.label:V?(Ze.touch?"Rappel":"B \xB7 Rappel")+" near exterior wall":k.time<1&&!t.aim&&!Ze.touch?"K view \xB7 L prone \xB7 E use \xB7 P manual":"",te("ammo").textContent=r.name+"  /  "+t.clips[s]+" \xB7 "+r.cap,te("order").hidden=t.tank,te("order").textContent=(Ze.touch?"":"Q  ")+Js[t.trap]+" \xD7 "+t.kit,te("deviceHint").textContent=t.tank?"BOREAL 90 \xB7 MAIN GUN":["58 DMG + SLOW \xB7 3.6 M","REVEAL \xB7 9 M / 9 S","FREEZE \xB7 3 S","FALSE RADAR PING","RIG CLOSED DOOR"][t.trap],st&&Nh(rn,st,e),Ze.touch){for(let[C,J]of[["scope",t.aim],["dash",Ze.dash],["duck",t.low]])te(C).setAttribute("aria-pressed",String(J));te("use").textContent=o?"Exit":p.door>=0?"Door":p.roof>=0?"Ladder":a?"Ride":"Use"}!c&&e-Dh>80&&(Ay(t,n),Dh=e)}function ep(i){if(requestAnimationFrame(ep),!kn)return;let e=qe((i-Xl)/1e3,0,.1);if(Xl=i,pn&&ui){Xn&&(Xn.gain.value=0);return}if(!pn){if(!st.connected)return;let n=i-Uh;if(_e&&n>3e3&&!Ti&&k.win<0&&wi("Waiting for the host\u2026"),!st.modern&&n>25e3){st.reset();return}if(!_e&&Ti)return}let t=Gn.read();if(_e){if(i>Vs&&!st.busy&&(st.send({type:"input",round:ei,c:t}),Gn.spend(),Vs=i+33),Ti)return}else{No+=e,hi[0]=t;for(let n=1;n<hi.length;n++)i-Yl[n]>550&&(hi[n]={yaw:k.players[n].yaw,pitch:k.players[n].pitch});for(;No>=1/60&&k.win<0;)if(pn&&(hi[1]=yu(k)),_u(k,1/60,hi),No-=1/60,Gn.spend(),st)for(let n=1;n<hi.length;n++)for(let s of Jd)hi[n][s]=!1;st&&!k.ending&&(k.win>=0||i>Vs&&!st.busy)&&(st.send({type:"state",round:ei,...Kd()})&&(Fh=k.id),Vs=i+(Si.length>2?66:45))}Ey(e,i),Hs.draw(k,_e,Ze,e),k.win>=0&&(k.ending=(k.ending||0)+e)>1.48&&Ty()}requestAnimationFrame(ep);})();
