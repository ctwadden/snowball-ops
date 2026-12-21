(()=>{function tu(){let i=1;return(e,t,n,s,r,o,a,c,l=32)=>{let u=e.position.x,d=e.position.y,h=e.position.z,m=Math.sin(t),g=Math.cos(t),M=Math.cos(n),f=Math.sin(n),p=-s*M*m+r*g,x=o-s*f,y=s*M*g+r*m,v=1;if(!a(u+p,d+x,h+y)){let S=0,w=1;for(let _=0;_<7;_++){let b=(S+w)/2;a(u+p*b,d+x*b,h+y*b)?S=b:w=b}v=S}return i=Math.min(v,i+Math.max(c,0)*2.8),i*s<Math.min(s*.68,s>9?7:4.25)?!1:(e.position.set(u+p*i,d+x*i,h+y*i),e.lookAt(u+l*m*M,d+l*f,h-l*g*M),!0)}}function nu(i,e,t,n){let s=document.getElementById("perspective"),r=e+"-view",o;try{o=localStorage.getItem(r)}catch{}i.third=o?o==="third":e==="polar";function a(){s.textContent=i.third?"3P":"1P",s.title="Switch to "+(i.third?"first":"third")+" person (K)",s.setAttribute("aria-label",s.title)}function c(){if(t()){i.third=!i.third;try{localStorage.setItem(r,i.third?"third":"first")}catch{}a(),n(i.third?"Third person \xB7 Aim for first person":"First person")}}a(),s.onclick=c,addEventListener("keydown",l=>{l.code==="KeyK"&&!l.repeat&&c()})}var iu=[-40,-46,-38],hp=[24,22,26];function up(i){let e=[];for(let t of[1,-1])e.push({x:t*iu[i],z:128*t,d:hp[i],w:14,j:t,name:["Blue Hollow","Freight Cut","Wolf Hollow"][i]}),e.push({x:73*t,z:[52,55,50][i]*t,d:[17,20,19][i],w:12,j:t,name:["Signal Gap","Salt Grotto","Fox Den"][i]});return e}function Nn(i,e,t=0){let n=Math.abs(e);if(n<=96||n>=160)return 0;let s=i*Math.sign(e),r=(n-96)*Math.PI/64,o=Math.sin(r),a=t===2?18*Math.sin(r*2):t===1?-10:3,c=(u,d)=>Math.max(0,1-Math.abs(s-a-u)/d);return Math.max(0,Math.min(1,(Math.abs(s-iu[t])-10)/15))*o*o*((t===2?23:t===1?19:21)*c(45,36)+(t===1?13:11)*c(-64,27)-4*c(0,22)+1.7*Math.sin(.21*s+2*r)*Math.cos(3*r))}var qn=["Kestrel Relay","Drift Terminal","Ghost Pass"],sc=["Daybreak \u2022 Satellite array and a central transmitter hall","Blue hour \u2022 Freight cranes, stacked containers and loading bays","Overcast \u2022 Timber cabins, rock cuts and a forest road"];function at(i,e,t=0){let n=e*Math.sign(i);return Math.abs(Math.abs(i)-48)<=5.1&&n>=37&&n<=65?Math.min(5,(65-n)*5/18):Nn(i,e,t)}var fp={sled:100,heli:320,tank:480},su={sled:30,heli:45,tank:60},Zi={sled:"Snowmobile",heli:"Helicopter",tank:"Tank"};function Ho(i){let e=[],t=[],n=[],s=[],r=[],o=[],a=[],c=[],l=(f,p,x,y,v,S,w=0)=>e.push({x:f,z:p,w:x/2,d:y/2,h:v,k:S,base:w}),u=(f,p,x,y,v,S)=>{for(let w of[1,-1])l(f*w,p*w,x,y,v,S)},d=(f,p,x=6,y=2.6,v=2.7)=>u(f,p,x,y,v,"freight"),h=(f,p,x=6,y=1,v=1.06)=>u(f,p,x,y,v,"barrier"),m=(f,p,x=11,y=9,v=5.8,S=["lab","shed","lodge"][i])=>u(f,p,x,y,v,S),g=f=>f.forEach(([p,x])=>u(p,x,2,2,10,"pine"));for(let f of[1,-1]){let p=(x,y,...v)=>l(f*x,f*y,...v);for(let[x,y,v]of[["sled",-7,177],["heli",12,176]])n.push({x:f*y,z:f*v,y:0,yaw:f===1?0:Math.PI,type:x,driver:-1,hp:100,respawn:0,speed:0,ox:f*y,oz:f*v}),o.push({x:f*y,z:f*v,type:x});for(let[x,y]of[[-42,175],[43,145],[-49,119],[14,86],[-36,61],[31,25],[72,4],[-20,17]])r.push({x:f*x,z:f*y,cool:0});for(let[x,y]of[[-27,43],[28,89],[-24,172]]){let v=(w,_,...b)=>p(x+w,y+_,...b),S=c.length;s.push({x:x*f,z:y*f,type:"bunker"}),c.push({x:x*f,z:y*f,j:f,h:4.49,lx:(x-8.2)*f,lz:y*f});for(let w of[-4.5,4.5])v(w,-5,5,.7,4,"wall");v(0,-5,4,.7,1.08,"barrier"),v(0,-5,4,.7,4,"lintel",2.3),v(-6.65,0,.7,10,4,"wall"),v(6.65,-3,.7,4,4,"wall"),v(6.65,4,.7,2,4,"wall"),v(-4,5,6,.7,4,"wall"),v(5,5,4,.7,4,"wall"),v(-4,1,2,2,2,"case");for(let[w,_,b,I]of[[1,5,2,.34],[6.65,1,.34,2]])v(w,_,b*2,I*2,4,"lintel",3),a.push({x:(x+w)*f,z:(y+_)*f,w:b,d:I,h:3,base:0,k:"door",roof:S,open:!1});t.push({x:x*f,z:y*f,w:7.25,d:5.3,h:4.4,base:4,k:"roof"});for(let w of[-3.35,3.35])t.push({x:(x+w)*f,z:(y-4.85)*f,w:3.32,d:.25,base:4.4,h:5.42,k:"parapet",roof:S});t.push({x:(x+3.9)*f,z:(y+2)*f,w:1.3,d:1.1,base:4.4,h:6.28,k:"case",roof:S})}s.push({x:48*f,z:39*f,type:"deck"}),p(48,37,10.4,.55,5.96,"rail"),p(44.5,40,2,3,7.1,"case",5),p(51.3,45,2,2,7.1,"case",5);for(let x of[43,53]){p(x,42,.56,10,5.97,"rail");for(let y=0;y<9;y++)p(x,48+y*2,.56,2,5-(y+.5)*5/9+1.1,"rail")}}m(31,177,14,12,7),m(-60,180,11,12,7),m(64,168,10,12,7,i===0?"radar":i===1?"shed":"lodge"),d(1,163,11,3);for(let f of[1,-1])l(0,163*f,24,2.9,5.4,"lintel",2.62);h(-10,166),d(18,159,3,8),d(-55,163,7),d(-12,89,10),h(-45,90,8),h(60,87,10),g([[-38,188],[47,182],[73,188],[-76,168],[-36,154],[55,155],[-65,94],[80,92],[9,103],[-29,115],[25,136],[-72,144],[70,111],[-78,128],[57,137],[-56,132]]);for(let[f,p,x,y,v]of[[-36,107,6,6,5],[31,111,7,8,6],[71,132,7,11,5],[-61,149,7,8,5],[-15,138,5,9,4],[14,122,4,7,4],[48,151,5,5,3],[-45,124,3,3,2.4]])u(f,p,x,y,v,"rock");if(i===2&&g([[-14,116],[34,126],[65,131],[30,145],[42,135],[-62,117],[-27,129],[-16,153],[78,117],[-42,145],[8,142],[26,103],[69,146],[-77,105],[-30,145]]),i===1&&(d(-5,109,9),d(18,144,8),d(6,128,3,9),d(-30,93),u(-64,165,3,4,12,"crane")),i===0&&(m(-59,85,11,10,7,"radar"),d(-12,144,9),h(6,116,7)),m(-20,70,11,10,6),m(30,69,12,10,6),d(1,55,11,3),h(-10,56,6),d(20,50,3,10),d(-43,52,6),m(65,47,11,14,7),m(-58,63,13,9),h(63,31,9),d(-71,48,9),h(32,43,6),d(-12,34,3,7),g([[-37,73],[40,80],[63,71],[-76,69],[78,39],[-56,43],[36,52],[-41,34],[75,15],[-65,28]]),i===0)m(19,26,14,12,8,"radar"),m(-10,18,9,12,5),m(-66,16,12,12,7,"radar"),m(57,7,9,18,5),d(3,34,3,12),d(37,11,5,10),h(-21,7),h(7,16,3,7),d(-34,23,5,3),d(68,22,8),d(78,0,3,12),u(10,0,2,10,6,"wall"),u(4,6,4,2,2,"case"),t.push({x:0,z:0,w:11.3,d:5.6,h:6.4,base:6,k:"roof"}),g([[31,34],[-38,5],[-15,25],[61,20],[-75,10]]);else if(i===1){m(9,30,13,9,7),m(-65,10,12,15,8);for(let f of[[-15,22,11,3,5.4],[-7,14,3,12],[1,21,3,10],[10,14,11,3],[20,5,3,13,5.4],[10,3,3,12],[-32,16,3,13],[36,27,3,11,5.4],[61,21,11,3],[57,10,3,11],[75,27,3,13],[74,8,11,3],[34,4,4,9]])d(...f);for(let f of[[-14,6],[5,8],[-37,28],[28,15],[-53,23]])h(...f);u(40,0,3,4,12,"crane")}else{for(let f of[[12,29],[27,11],[-17,11],[64,11],[-63,33],[-38,17]])m(...f);for(let f of[[-23,24,5,10,4],[5,6,6,7,4.6],[35,32,6,9,6],[59,25,8,7,4],[79,19,7,14,5],[10,17,4,4,3],[-35,7,7,6,4],[-12,24,6,5,4]])u(...f,"rock");g([[0,27],[3,23],[-6,29],[16,5],[33,22],[39,12],[-29,6],[23,35],[68,26],[57,5],[79,7],[-41,24],[-41,15],[-16,3],[-7,16],[28,26],[-56,15],[-71,15],[-70,10]])}for(let f of[1,-1]){let p=-14*f,x=180*f;n.push({x:p,z:x,y:0,yaw:f===1?0:Math.PI,type:"tank",driver:-1,respawn:0,speed:0,ox:p,oz:x}),o.push({x:p,z:x,type:"tank"})}for(let f of n)f.max=fp[f.type],f.hp=f.max;for(let f of[1,-1]){let p=(i===2?13:12)*f,x=(i===2?69:70)*f,y=14.5,v=c.length;c.push({x:p,z:x,h:y,j:f,tower:!0,lx:p-8.2*f,lz:x,rx:p+8.2*f}),s.push({x:p,z:x,type:"tower"}),t.push({x:p,z:x,w:7.25,d:5.3,h:y-.09,base:y-.6,k:"roof"});for(let S of[-1,1]){t.push({x:p,z:x+S*4.95,w:7.14,d:.24,h:y+1,base:y-.15,k:"parapet",roof:v});for(let w of[-1,1])l(p+S*6,x+w*4,.74,.74,y-.6,"pylon"),t.push({x:p+S*6.92,z:x+w*3.1,w:.22,d:1.78,h:y+1,base:y-.1,k:"parapet",roof:v})}t.push({x:p+3*f,z:x+1.9*f,w:1.36,d:1,h:y+2.13,base:y-.1,k:"case",roof:v})}for(let{x:f,z:p}of e.filter(x=>x.k==="crane")){let y=c.length;c.push({x:f,z:p,h:14.15,j:1,crane:!0,lx:f,lz:p+4.4,rx:f,rz:p-4.4}),t.push({x:f,z:p,w:3.65,d:3.65,base:14.15-.52,h:14.15-.09,k:"roof"});for(let v of[-1,1]){t.push({x:f+v*3.52,z:p,w:.13,d:3.6,base:14.15-.1,h:14.15+.92,k:"parapet",roof:y});for(let S of[-1,1])t.push({x:f+S*2.35,z:p+v*3.52,w:1.25,d:.13,base:14.15-.1,h:14.15+.92,k:"parapet",roof:y})}}let M=up(i);for(let f of M)e=e.filter(p=>Math.abs(p.x-f.x)>f.w+p.w+1||Math.abs(p.z-f.z)>f.d+p.d+5),r=r.filter(p=>Math.abs(p.x-f.x)>f.w+1||Math.abs(p.z-f.z)>f.d+2),r.push({x:f.x+7*f.j,z:f.z,cool:0});for(let f of e){let p=Nn(f.x,f.z,i);p&&(f.h+=p,f.base=p-3,f.slope=!0)}for(let f of r)f.y=at(f.x,f.z,i);for(let f of M){let p=(x,y,v,S)=>l(f.x+x*(f.w+y)/2,f.z+v,f.w-y,2*S,7,"cliff",-3);p(-f.j,5.8,0,f.d),p(f.j,9.5,0,5);for(let x of[-1,1])p(f.j,5.8,x*(f.d+5)/2,(f.d-5)/2),l(f.x+x*4.25,f.z+x*f.d*.48,3.1,4,2.75,"spire");for(let x=0;x<8;x++){let y=(x+.5)/4-1;t.push({x:f.x,z:f.z+y*f.d,w:f.w,d:f.d/8,h:9+15*(1-Math.abs(y)),k:"vault",base:6})}}return{map:i,caves:M,walls:e,ceilings:t,vehicles:n,posts:s,med:r,pads:o,doors:a,roofs:c,solid:e.concat(t,a)}}function Kt(i,e,t,n=.45,s=!1){return Math.abs(e)>88-n||Math.abs(t)>200-n||!s&&i.doors.some(r=>!r.open&&Math.abs(r.x-e)<r.w+n&&Math.abs(r.z-t)<r.d+n)||i.walls.some(r=>r.k!=="lintel"&&Math.abs(r.x-e)<r.w+n&&Math.abs(r.z-t)<r.d+n)}var ce=(i,e)=>Math.hypot(i.x-e.x,i.z-e.z),kt=(i,e)=>Math.atan2(e.x-i.x,i.z-e.z),qe=(i,e,t)=>Math.min(t,Math.max(e,i)),Rn=i=>Math.atan2(Math.sin(i),Math.cos(i));function Ji(i,e,t,n,s,r,o,a=260,c=0,l=null){let u=null,d=a;for(let h of i.solid){if(h.open)continue;let m=h.x-e,g=h.z-n,M=h.w+c,f=h.d+c;if(Math.abs(m)>Math.abs(s)*d+M||Math.abs(g)>Math.abs(o)*d+f)continue;let p=0,x=d;if(s){let y=(m-M)/s,v=(m+M)/s;p=Math.max(p,Math.min(y,v)),x=Math.min(x,Math.max(y,v))}if(!(p>x)){if(o){let y=(g-f)/o,v=(g+f)/o;p=Math.max(p,Math.min(y,v)),x=Math.min(x,Math.max(y,v))}if(!(p>x)){if(r){let y=(h.base-t)/r,v=(h.h-t)/r;p=Math.max(p,Math.min(y,v)),x=Math.min(x,Math.max(y,v))}else if(t<h.base||t>h.h)continue;p<=x&&(d=p,u=h)}}}if(t+Math.min(0,d*r)<25){for(let h=0;h<d;h+=.75)if(t+h*r<Nn(e+h*s,n+h*o,i.map)-.001){let m=Math.max(0,h-1),g=h;for(let M=0;M<6;M++){let f=(m+g)*.5;t+r*f<Nn(e+f*s,n+f*o,i.map)?g=f:m=f}d=g,u=null;break}}if(r<0||t<5)for(let h of[-1,1]){let m=(5-t)/r;m>0&&m<d&&Math.abs(e+s*m-48*h)<5.1&&h*(n+o*m)>=37&&h*(n+o*m)<=47&&(d=m,u=null),m=(5*(65-h*n)-18*t)/(18*r+5*h*o),m>0&&m<d&&Math.abs(e+s*m-48*h)<5.1&&h*(n+o*m)>=47&&h*(n+o*m)<=65&&(d=m,u=null)}if(l&&d<a){let h=e+s*d,m=t+r*d,g=n+o*d;if(u){let M=u,f=Math.abs(Math.abs(h-M.x)-M.w),p=Math.abs(Math.abs(g-M.z)-M.d),y=Math.min(Math.abs(m-M.h),Math.abs(m-M.base))<Math.min(f,p)?"y":f<p?"x":"z";l.face=y==="x"?Math.sign(h-M.x):y==="y"?m>=(M.base+M.h)/2?2:-2:3*Math.sign(g-M.z),l.kind=l.face===2?"snow":M.k}else l.kind="snow",l.face=2}return d}function Et(i,e,t,n,s,r=0){let o=ce(e,t)||.001;return Ji(i,e.x,n,e.z,(t.x-e.x)/o,(s-n)/o,(t.z-e.z)/o,o,r)>=o-.01}var ic=new WeakMap;function Ki(i,e,t){let n=M=>{let f=M.x-e.x,p=M.z-e.z;for(let x of i.walls){if(x.k==="lintel")continue;let y=x.w+.45,v=x.d+.45,S=x.x-e.x,w=x.z-e.z;if(!(Math.abs(S)>y+Math.abs(f)||Math.abs(w)>v+Math.abs(p))&&Math.abs(S-f*.5)<=y+Math.abs(f*.5)&&Math.abs(w-p*.5)<=v+Math.abs(p*.5)&&Math.abs(S*p-w*f)<y*Math.abs(p)+v*Math.abs(f))return!1}return!0};if(n(t))return kt(e,t);let s=177,r=s*401,o=M=>M%s-88,a=M=>Math.floor(M/s)-200;if(!ic.has(i)){let M=new Uint8Array(r);M.fill(1);for(let f=0;f<r;f++)(Math.abs(o(f))===88||Math.abs(a(f))===200)&&(M[f]=0);for(let f of i.walls)if(f.k!=="lintel")for(let p=Math.ceil(f.z-f.d-.49);p<=f.z+f.d+.49;p++)for(let x=Math.ceil(f.x-f.w-.49);x<=f.x+f.w+.49;x++)M[(p+200)*s+x+88]=0;ic.set(i,{free:M,prev:new Int32Array(r),q:new Int32Array(r)})}let{free:c,prev:l,q:u}=ic.get(i),d=Math.round(e.x)+88+(Math.round(e.z)+200)*s,h=1,m=d,g=1/0;u[0]=d,l.fill(-1),l[d]=d;for(let M=0;M<h;M++){let f=u[M],p=(o(f)-t.x)**2+(a(f)-t.z)**2;if(p<g&&(g=p,m=f,g<1))break;for(let x=0;x<4;x++){let y=f+(x===0?1:x===1?-1:x===2?s:-s);c[y]&&l[y]===-1&&(l[y]=f,u[h++]=y)}}for(;m!==d;){let M={x:o(m),z:a(m)};if(l[m]===d||ce(e,M)<24&&n(M))return kt(e,M);m=l[m]}return kt(e,t)}var Ye=(i,e)=>(i&1)===(e&1),Wo=i=>i%2?-1:1,Xs=i=>(i%2?"Ember":"Frost")+" "+(1+(i>>1)),vs=(i,e)=>i.hold?Math.floor(i.clock[e%2]+1e-7):i.players.reduce((t,n)=>t+(Ye(e,n.i)?n.score:0),0),In={x:0,z:0,r:13};function ru(i,e){if(!i.hold||i.win>=0)return;let t=0;for(let n of i.players)!n.off&&!n.dead&&!n.shield&&!n.climb&&n.ride<0&&n.y<3&&ce(n,In)<=In.r&&(t|=1<<n.i%2);if(i.control=t,t===1||t===2){let n=t-1;i.clock[n]=Math.min(60,i.clock[n]+e),i.clock[n]>=60-1e-7&&(i.clock[n]=60,i.win=n)}}function bn(i,e,t=!1,n=!1){let s,r=1/0;for(let o of i.players)if(!Ye(e.i,o.i)){let a=ce(e,o)+(o.off?5e3:o.dead?3e3:o.shield?2e3:0)+(n&&!o.air?1300:0);t&&(a+=310*Math.abs(Rn(kt(e,o)-e.yaw))),a<r&&(r=a,s=o)}return s}var rc=i=>i.crane?"crane":i.tower?"sniper tower":"bunker";function Xo(i,e,t,n=!1){let s=i.roofs[t];if(!s)return null;let r=e.roof>=0,o=e.x-s.x,a=e.z-s.z,c=s.crane?1.5:7,l=s.crane?2:5.35,u=Math.hypot(Math.max(0,Math.abs(o)-c),Math.max(0,Math.abs(a)-l)),d=e.gun===1?12:6;if(r?e.roof!==t:u>d||!s.crane&&!s.tower&&Math.abs(o)<7&&Math.abs(a)<5.32)return null;let h=[];function m(g,M,f,p,x=!1){let y={n:t,down:r,x:s.x+g,z:s.z+M,tx:s.x+f,tz:s.z+p,rope:n||!x,gap:u},v=ce(e,y);!r&&v>d+3||(y.cost=v-(x?2.5:0),h.push(y))}for(let g of[-1,1])if(s.crane){m(0,g*4.4,0,g*2.45,!0);let M=qe(o,-2.64,2.64);m(M,g*4.4,M,g*2.35)}else if((s.tower||g===-s.j)&&m(g*8.2,0,g*5.65,0,!0),!r||n){for(let M of[qe(a,-3.5,3.5),0,-2.6,2.6])m(g*8.25,M,g*5.85,M);for(let M of[qe(o,-5.6,5.6),0,-3,3])m(M,g*6.45,M,g*3.6)}h.sort((g,M)=>g.cost-M.cost);for(let g of h)if(!Kt(i,g.x,g.z,.48)&&!(!r&&!Et(i,e,g,e.y+1,at(g.x,g.z,i.map)+1,.33))&&!i.ceilings.some(M=>M.roof===t&&Math.abs(g.tx-M.x)<M.w+.46&&Math.abs(g.tz-M.z)<M.d+.46))return g;return null}function oc(i,e,t=!1){if(e.ride>=0||e.dead||e.climb)return null;if(e.roof>=0)return Xo(i,e,e.roof,t);let n=null;for(let s=0;s<i.roofs.length;s++){if(ce(i.roofs[s],e)>22)continue;let r=Xo(i,e,s,t);r&&(!n||r.gap<n.gap)&&(n=r)}return n}function qo(i,e){if(!e)return!1;let t=e.rope;return i.climb={...e,elapsed:0,duration:t?.98:1.55,ox:i.x,oz:i.z,oy:i.y},i.low=i.prone=!1,i.lean=0,i.aim=!1,i.shield=0,i.blend=0,!0}function ac(i,e,t){let n=e.climb,s=i.roofs[n.n];n.elapsed+=t;let r=Math.min(1,n.elapsed/n.duration),o=n.down?1-r:r,a=(h,m,g)=>h+(m-h)*qe(g,0,1),c=at(n.x,n.z,i.map),l=o/.24,u=(o-.79)/.21;e.x=a(a(n.down?n.x:n.ox,n.x,l),n.down?n.ox:n.tx,u),e.z=a(a(n.down?n.z:n.oz,n.z,l),n.down?n.oz:n.tz,u);let d=s.h+(n.rope?1.07:.15);e.y=a(a(a(n.down?c:n.oy,c,l),d,(o-.24)/.55),s.h,u),r>=1&&(e.roof=n.down?-1:n.n,e.climb=null,e.y=n.down?c:s.h)}var ou=75,dp=3.2,pp=.46,qs=16,lc=[[0,0],[-6,-3],[5,4],[0,-7],[-4,6],[7,-2]];function Ms(i){return Number.isFinite(i?.x)&&Number.isFinite(i?.z)&&Math.abs(i.x)<=88&&Math.abs(i.z)<=200}function au(i,e){return{x:Math.round(qe(i,0,1)*176-88),z:Math.round(qe(e,0,1)*400-200)}}function lu(i,e,t){let n=lc.map(([s,r],o)=>{let a=qe(t.x+s,-88,88),c=qe(t.z+r,-200,200),l=at(a,c,i.map);for(let u of i.solid)!u.open&&u.k!=="pine"&&Math.abs(u.x-a)<=u.w&&Math.abs(u.z-c)<=u.d&&(l=Math.max(l,u.h));return{x:a,z:c,y:l,at:i.time+dp+o*pp}});return{i:e,x:t.x,z:t.z,shots:n,landed:0}}function Ys(i,e){return i.barrages.find(t=>t.i%2!==e.i%2&&ce(e,t)<qs)}var mp=(i,e=!1)=>qe(.285-i*.0045,.06,.26)*(e?.72:1);function gp(i,e,t){let n=ce(e,t);if(n>52)return e.wing=null,t;if(!e.slot)return n>22?t:null;if(!e.wing||ce(e.wing.origin,t)>11||e.wing.id!==t.i){let s=kt(i.players[e.i],t),r=e.slot===1?-1:1,o=Math.cos(s)*r,a=Math.sin(s)*r;e.wing=null;for(let c of[17,12,21,8])for(let l of[4,11,-6]){let u={x:t.x+o*c+a*l*r,z:t.z+a*c-o*l*r};if(Kt(i,u.x,u.z,.85))continue;let d=Et(i,u,t,at(u.x,u.z,i.map)+1.4,t.y+1.2);if((!e.wing||d)&&(e.wing={...u,id:t.i,origin:{x:t.x,z:t.z}}),d)return e.wing}}return e.wing&&ce(e,e.wing)>2?e.wing:null}var cu=new WeakMap,bs=(i,e)=>Math.abs(e.x-i.x)<=17&&Math.abs(e.z-i.z)<=5,xp=(i,e)=>!Kt(i,e.x,e.z,1.15)&&!i.ceilings.some(t=>Math.abs(t.x-e.x)<t.w+1&&Math.abs(t.z-e.z)<t.d+1)&&!i.vehicles.some(t=>!t.respawn&&ce(t,e)<4)&&!i.players.some(t=>ce(t,e)<(t.i===e.i?3:10))&&!i.fires.some(t=>bs(t,e));function _p(i,e,t){let n=[];for(let s=0;s<3;s++){let r=!1;e:for(let o of[6,11,15,20,26,33,42])for(let a=0;a<24;a++){let c=s*2.094+a*.262,l=t.x+o*Math.cos(c),u=t.z+o*Math.sin(c);if(!(!xp(i,{x:l,z:u,i:e})||n.some(d=>ce(d,{x:l,z:u})<5))){n.push({i:e,slot:s,x:l,z:u,y:at(l,u,i.map)+27+3*s,hp:65,until:i.time+65,yaw:e?Math.PI:0,air:!0,walk:0,hit:0,next:0,think:0}),r=!0;break e}}if(!r)return[]}return n}function hu(i,e,t,n){let s=e.i;if(Ms(t.drop)&&i.dropAt[s]<=i.time){let r=_p(i,s,t.drop);if(r.length!==3){n(i,"message",s,{text:"No clear drop zone \xB7 Choose open snow"});return}for(let o of i.players)Ye(o.i,s)&&(i.dropAt[o.i]=i.time+90);i.squad.push(...r),n(i,"drop",s,{x:t.drop.x,z:t.drop.z})}if(Ms(t.burn)&&e.napalm){if(i.fires.some(a=>Ye(s,a.i))){n(i,"message",s,{text:"Team napalm already active \xB7 Charge saved"});return}e.napalm=!1;let r=qe(t.burn.x,-71,71),o=qe(t.burn.z,-195,195);i.fires.push({x:r,z:o,i:s,start:i.time+2.4,end:i.time+11.4,next:i.time+2.4,lit:!1}),n(i,"napalm",s,{x:r,z:o})}}function $i(i,e,t,n){e.hp<=0||(e.hp=Math.max(0,e.hp-t),e.hit=.22,n(i,"trooper",e.i,{x:e.x,y:e.y+1,z:e.z,down:!e.hp}))}function uu(i,e,{log:t,damage:n,eye:s,concealed:r,whiteout:o,sheltered:a,destroy:c}){i.fires=i.fires.filter(l=>{if(i.time>=l.end)return!1;if(i.time<l.next)return!0;if(!l.lit){l.lit=!0;for(let d of[-12,0,12])t(i,"burst",l.i,{x:l.x+d,y:at(l.x+d,l.z,i.map),z:l.z})}l.next+=.5;let u=d=>bs(l,d)&&Math.abs(d.y-at(d.x,d.z,i.map))<2.7&&!a(i,d);for(let d of i.players)!Ye(d.i,l.i)&&u(d)&&n(i,d.i,18,l.i,"Napalm");for(let d of i.squad)!Ye(d.i,l.i)&&u(d)&&$i(i,d,18,t);for(let d of i.vehicles)!d.respawn&&d.driver<0&&u(d)&&(d.hp=Math.max(0,d.hp-18),d.hp||c(i,d,l.i));return!0});for(let l of i.squad){if(l.until<=i.time||!l.hp)continue;let u=bn(i,l);if(l.hit=Math.max(0,l.hit-e),l.air){let h=at(l.x,l.z,i.map);l.y=Math.max(h,l.y-6.5*e),l.y===h&&(l.air=!1,l.next=i.time+.65+.3*l.slot);continue}if(i.time>=l.think){l.think=i.time+.26+l.slot*.035;let h=o(i,l),m=p=>!h&&ce(l,p)<65&&Et(i,l,p,l.y+1.5,p===u?s(p)-.18:p.y+.96),g=i.players.filter(p=>!Ye(p.i,l.i)&&!p.dead&&!p.off&&!p.shield&&!r(l,p)&&!h&&ce(l,p)<55&&Et(i,l,p,l.y+1.5,s(p)-.18)).sort((p,x)=>ce(l,p)-ce(l,x)),M=!!g.length;M&&(u=g[0]);let f=i.squad.find(p=>!Ye(p.i,l.i)&&p.hp>0&&m(p));if(cu.set(l,M?u:f),l.dir=null,!h&&!u.dead&&!u.off&&!r(l,u)){let p=gp(i,l,u);!p&&!M&&ce(l,u)>3&&(p=u),p&&(l.dir=Ki(i,l,p))}}let d=cu.get(l);if(d&&i.players[d.i]===d&&(u=d),d&&d.hp&&!d.dead&&!d.shield&&(l.yaw=kt(l,d),l.next<=i.time)){l.next=i.time+1.12+Math.random()*.82;let h=d===u?s(d)-.22:d.y+1;if(o(i,l)||d===u&&r(l,u)||!Et(i,l,d,l.y+1.46,h))continue;let m=Math.random()<mp(ce(l,d),l.dir!=null);t(i,"squadFire",l.i,{x:l.x,y:l.y+1.46,z:l.z,X:d.x+(m?0:1.55*Math.cos(l.yaw)),Y:h+(m?0:.36),Z:d.z+(m?0:1.55*Math.sin(l.yaw))}),m&&(d===u?n(i,d.i,5,l.i,"Reinforcements",l):$i(i,d,12,t))}if(l.dir!=null){d||(l.yaw+=qe(Rn(l.dir-l.yaw),-e*8,e*8));let h=e*(7.2+l.slot*.4),m=Math.sin(l.dir)*h,g=-Math.cos(l.dir)*h;for(let M of i.squad)M!==l&&ce(M,l)<1.4&&(m+=(l.x-M.x)*e*2,g+=(l.z-M.z)*e*2);Kt(i,l.x+m,l.z,.4)||(l.x+=m),Kt(i,l.x,l.z+g,.4)||(l.z+=g),l.y=at(l.x,l.z,i.map),l.walk+=e*10}}i.squad=i.squad.filter(l=>l.hp>0&&l.until>i.time)}function fu({i,slot:e,x:t,y:n,z:s,yaw:r,air:o,hp:a,walk:c,hit:l,until:u}){return{i,slot:e,x:t,y:n,z:s,yaw:r,air:o,hp:a,walk:c,hit:l,until:u}}function pu(i,e){let t=Math.sin(e.yaw),n=Math.cos(e.yaw);i.x=e.x+n*i.u-t*i.w,i.z=e.z+n*i.w+t*i.u,i.y=e.y+i.h}function yp(i,e,t){for(let[n,s]of i.vehicles.entries()){if(s.respawn||ce(e,s)>4)continue;let r=s.type==="tank",o=s.type==="heli",a=Math.sin(s.yaw),c=Math.cos(s.yaw),l=e.x-s.x,u=e.z-s.z,d=c*l+a*u,h=c*u-a*l,m=e.y-s.y,g=r?2.05:o?1.38:.72,M=r?3.05:o?2.53:1.54,f=r?2.68:o?2.86:1.37;if(!(Math.abs(d)>g||Math.abs(h)>M||m>f||m<0))return e.sticky?(Math.abs(d)/g>Math.abs(h)/M?d=(Math.sign(d)||1)*(r?2.22:g):h=(Math.sign(h)||1)*(r?h>0?2.9:3.1:M),Object.assign(e,{u:d,w:h,h:qe(m,.52,r?1.26:o?1.7:.83),mount:n,rest:!0}),pu(e,s),t(i,"message",e.i,{text:"C4 attached \xB7 "+Zi[s.type]+" \xB7 Tap Detonate"}),!0):(e.at=i.time,!0)}return!1}function mu(i,e,t,n,s){let r=i.bombs.find(d=>d.sticky&&d.i===e.i);if(t.plastic&&r){i.time>=r.at&&!(e.ride>=0&&e.ride===r.mount)&&(r.trigger=!0);return}if(e.ride>=0||i.time<e.throwAt||e.shield||e.freeze)return;let o=!!t.plastic;if(o?!e.charges:!e.frags)return;o?e.charges--:e.frags--;let a=o?13:20,c=qe(e.pitch+(o?.1:.085),-1.35,1.49),l=a*Math.cos(c),u={i:e.i,sticky:o,x:e.x,y:n(e)-.18,z:e.z,vx:Math.sin(e.yaw)*l,vz:-Math.cos(e.yaw)*l,vy:a*Math.sin(c),at:i.time+(o?.45:1.8),mount:-1,rest:!1};e.throwAt=i.time+.66,e.cd=Math.max(e.cd,.38),e.camo=e.blend=0,e.last=i.time,i.bombs.push(u),s(i,"toss",e.i,{x:e.x,y:u.y,z:e.z,sticky:o})}function vp(i,e,t,n){e.vy-=16*t;let s=Math.hypot(e.vx,e.vy,e.vz),r=s*t;if(!s)return;let o=e.vx/s,a=e.vy/s,c=e.vz/s,l={},u=Ji(i,e.x,e.y,e.z,o,a,c,r,.085,l),d=u<r?Math.max(0,u-.025):u;e.x+=d*o,e.y+=d*a,e.z+=d*c;let h=at(e.x,e.z,i.map)+.115;if(!yp(i,e,n)){if(!e.sticky)for(let m of i.players)m.i%2!==e.i%2&&!m.dead&&m.ride<0&&ce(e,m)<.62&&e.y>m.y&&e.y<m.y+(m.low?1.1:2)&&(e.at=i.time);if(e.y<=h||u<r||Math.abs(e.x)>=88||Math.abs(e.z)>=200){let m=Math.abs(l.face)||2;if(e.y<=h&&(e.y=h,m=2),Math.abs(e.x)>=88||Math.abs(e.z)>=200||e.sticky||s<4||e.bounced){e.rest=!0;return}e.bounced=!0,e.vx*=m===1?-.26:.31,e.vz*=m===3?-.26:.31,e.vy*=m===2?-.28:.36}}}function Mp(i,e,{log:t,damage:n,destroy:s}){let r=e.sticky?"C4":"Grenade";t(i,"burst",e.i,{x:e.x,y:e.y,z:e.z});let o=(c,l=1)=>{let u=Math.hypot(ce(e,c),e.y-c.y-l);return u>7||!Et(i,e,c,e.y,c.y+l)?0:Math.max(0,Math.round((e.sticky?180:145)*(1-u/7)))};for(let c of i.players)if(c.i%2!==e.i%2&&c.ride<0&&!c.dead){let l=o(c,c.low?.55:.95);l&&n(i,c.i,l,e.i,r,e)}for(let[c,l]of i.vehicles.entries()){if(l.respawn||l.driver===e.i)continue;let u=c===e.mount?l.max:o(l);u&&(l.driver>=0?n(i,l.driver,u,e.i,r,e):(l.hp=Math.max(0,l.hp-u))===0&&s(i,l,e.i))}for(let c of i.squad)if(c.i%2!==e.i%2&&c.hp){let l=o(c);l&&$i(i,c,l,t)}let a=i.yeti;if(a?.hp&&a.owner%2!==e.i%2){let c=o(a,1.3);c&&(a.hp=Math.max(0,a.hp-c),a.hit=.22,a.hp||(a.fall=1.15,t(i,"slain",e.i,{x:a.x,y:a.y+.8,z:a.z})))}}function gu(i,e,t){i.bombs.length&&(i.bombs=i.bombs.filter(n=>{let s=i.vehicles[n.mount];return s?.respawn||n.sticky&&i.players[n.i].dead?!1:(s?pu(n,s):n.rest||vp(i,n,e,t.log),n.trigger||!n.sticky&&i.time>=n.at?(Mp(i,n,t),!1):!0)}))}function xu(i,e,t){if(!i.wild)return;let n=a=>!a.off&&!a.dead&&!a.shield&&!a.climb&&a.ride<0&&a.roof<0&&Math.abs(a.z)<161;if(!i.bear){if(i.time<i.wild)return;let a=i.caves.flatMap(l=>[-1,1].map(u=>({x:l.x,z:l.z+u*(l.d+1)}))).filter(l=>!Kt(i,l.x,l.z,1)&&i.players.every(u=>u.dead||ce(l,u)>23));if(!a.length){i.wild=i.time+8;return}let c=a[Math.floor(Math.random()*a.length)];i.bear={...c,den:c,y:at(c.x,c.z,i.map),walk:0,yaw:0,swipe:0,next:i.time+1,leave:i.time+38,target:-1,think:0},t(i,"roar",-1,c)}let s=i.bear;if(i.time>=s.think){s.think=i.time+.38;let a=d=>d.ping&&i.time-d.ping.at<4,c=d=>ce(d,s)-(a(d)?32:0),l=i.time<s.leave&&i.players.filter(n).filter(d=>ce(d,s)<(a(d)?115:75)&&(!d.camo&&d.blend<1||a(d)||ce(d,s)<5)).sort((d,h)=>c(d)-c(h))[0];s.target=l?l.i:-1;let u=l||(i.time<s.leave?{x:0,z:0}:s.den);s.yaw=Ki(i,s,u),s.still=ce(s,u)<2.4}if(i.time>=s.leave&&(ce(s,s.den)<3||i.time>s.leave+15)){i.bear=null,i.wild=i.time+35+Math.random()*40;return}let r=i.players[s.target],o=r&&n(r)&&ce(s,r)<3.15&&Math.abs(s.y-r.y)<2.2&&Et(i,s,r,s.y+1,r.y+1);if(s.swipe>0)s.swipe=Math.max(0,s.swipe-e),!s.swipe&&o&&(r.slow=Math.max(r.slow,1.35),r.hit=.25,r.blend=r.camo=0,r.hp=Math.max(1,r.hp-15),r.last=i.time,t(i,"message",r.i,{text:"Bear swipe \xB7 Slowed!"}));else if(o)s.yaw=kt(s,r),i.time>s.next&&(s.swipe=.85,s.next=i.time+4,t(i,"roar",r.i,{x:s.x,z:s.z}));else if(!s.still){let a=e*(r?8.4:6.6),c=s.x+Math.sin(s.yaw)*a,l=s.z-Math.cos(s.yaw)*a;Kt(i,c,s.z,.43)||(s.x=c),Kt(i,s.x,l,.43)||(s.z=l),s.y=at(s.x,s.z,i.map),s.walk+=e*9}}var Fn=[{name:"Vektor 32",type:"Assault rifle",cap:32,cd:.105,power:24,spread:.009,load:1.65,zoom:42},{name:"Lynx 6",type:"Sniper rifle",cap:6,cd:1.15,power:96,spread:.001,load:2.2,zoom:13},{name:"Mistral 45",type:"Submachine gun",cap:45,cd:.072,power:17,spread:.022,load:1.35,zoom:46},{name:"Ridge 8",type:"Shotgun",cap:8,cd:.74,power:19,spread:.076,load:1.9,zoom:51},{name:"Skylance",type:"Door gun",cap:60,cd:.14,power:20,spread:.017,load:2.65,zoom:37},{name:"Frostbite AA",type:"Anti-air launcher",cap:1,cd:.6,power:180,load:4,zoom:43},{name:"Boreal 90",type:"Tank cannon",cap:5,cd:1.52,power:128,spread:.0014,load:3.7,zoom:24}],Js=["Arc snare","Tracker beacon","Ice trap","Echo decoy","Door charge"],ht=i=>i.y+(i.ride>=0?i.air?1.12:i.tank?1.82:1.48:i.prone?.415:i.low?.72:1.63),bp=["58 damage + slow \xB7 3.6 m","Marks enemy on radar for 9s \xB7 9 m","Freezes for 3s \xB7 3.6 m","Fakes enemy radar contact every 3s","70 damage when the enemy opens the door"],vu=(i,e)=>({i,x:[0,-8,8][i>>1]*Wo(i),y:0,z:Wo(i)*186,yaw:i%2?Math.PI:0,pitch:0,low:!1,prone:!1,lean:0,gun:e,clips:Fn.map(t=>t.cap),cd:0,reload:0,hp:100,score:0,streak:0,strike:!1,napalm:!1,tank:!1,launcher:!1,lock:0,dead:0,shield:0,shot:0,walk:0,hit:0,ride:-1,air:!1,kit:4,frags:2,charges:1,throwAt:0,roof:-1,climb:null,cool:0,blinkAt:0,camo:0,blend:0,armour:0,rush:0,ir:0,irCool:0,freeze:0,trap:0,slow:0,scan:0,ping:null,seq:0,last:-20,life:0,aim:!1}),Mu=(i=0,e=[0,0])=>{let t={...Ho(i),players:e.map((n,s)=>vu(s,n)),time:-3,win:-1,events:[],id:0,bombs:[],traps:[],yeti:null,storms:[],rockets:[],barrages:[],hold:!1,control:0,clock:[0,0],reloadAt:e.map(()=>0),dropAt:e.map(()=>0),squad:[],fires:[]};return t.whistle=Eu(t),t};function tt(i,e,t,n={}){i.events.push({k:e,i:t,id:++i.id,...n}),i.events.length>48&&i.events.shift()}var Yo=(i,e)=>i.vehicles.findIndex(t=>t.driver<0&&!t.respawn&&Math.abs(e.y-t.y)<2&&ce(t,e)<(t.type==="heli"?5.8:t.type==="tank"?4.6:3.5));function cc(i,e,t,n,s){if(e.roof>=0){let o=i.roofs[e.roof],a=(u,d)=>!i.ceilings.some(h=>h.roof===e.roof&&Math.abs(h.x-u)<h.w+s&&Math.abs(h.z-d)<h.d+s),c=o.crane?3.12:6.7,l=o.crane?3.12:4.85;a(e.x+t,e.z)&&(e.x=qe(e.x+t,o.x-c,o.x+c)),a(e.x,e.z+n)&&(e.z=qe(e.z+n,o.z-l,o.z+l)),e.y=o.h;return}let r=Math.max(1,Math.ceil(Math.hypot(t,n)/.28));for(let o=0;o<r;o++)Kt(i,e.x+t/r,e.z,s)||(e.x+=t/r),Kt(i,e.x,e.z+n/r,s)||(e.z+=n/r);e.y=at(e.x,e.z,i.map)}function Hr(i,e,t){e.respawn||(e.hp=0,e.respawn=su[e.type],tt(i,"blast",t,{x:e.x,y:e.y,z:e.z,vehicle:e.type}))}function bu(i,e,t=!1){let n=i.vehicles[e.ride];if(n){if(t)Hr(i,n,e.i);else{if(e.air&&(Kt(i,e.x,e.z,4.1)||Math.abs(e.z)<70&&at(e.x,e.z,i.map)>0||i.ceilings.some(o=>Math.abs(o.x-e.x)<o.w+3&&Math.abs(o.z-e.z)<o.d+3))){tt(i,"message",e.i,{text:"Land over open snow"});return}let s=e.air?4.2:e.tank?3.8:2.1,r;for(let o=0;o<12;o++){let a=e.yaw+o*Math.PI/6,c=e.x+Math.cos(a)*s,l=e.z+Math.sin(a)*s;if(!Kt(i,c,l,.63)&&Et(i,e,{x:c,z:l},at(e.x,e.z,i.map)+.7,at(c,l,i.map)+.7,.2)){r={x:c,z:l};break}}if(!r){tt(i,"message",e.i,{text:"Move clear of cover to exit"});return}n.y=at(n.x,n.z,i.map),Object.assign(e,r,{y:at(r.x,r.z,i.map)})}n.driver=-1,n.speed=0,e.ride=-1,e.air=e.tank=!1,e.reload=0,e.cd=.3}}function Sp(i,e){if(e.ride>=0){bu(i,e);return}let{door:t,roof:n,route:s}=Ko(i,e);if(t>=0)return Au(i,t,e);if(n>=0)return qo(e,s);let r=Yo(i,e),o=i.vehicles[r];if(!o){tt(i,"message",e.i,{text:"Move within 6 m of a tower, crane or bunker, or approach a door or vehicle"});return}e.launcher=!1,e.lock=0,e.camo=0,o.driver=e.i,e.ride=r,e.air=o.type==="heli",e.tank=o.type==="tank",e.flight=i.time,e.low=e.prone=!1,e.lean=0,e.reload=0,e.cd=.32,e.x=o.x,e.z=o.z,e.y=o.y,e.shield=0,tt(i,"message",e.i,{text:e.air?"Auto climb  /  Aim down to fire":e.tank?"Boreal 90 \xB7 Aim to zoom \xB7 Fire cannon":"Snowmobile  /  Steer with your aim"})}var $s=i=>i.tank?6:i.air?4:i.launcher?5:i.gun;function Zo(i,e,t){let n=i.players[e];if(!(!n||n.off===t))if(t){if(n.ride>=0){let s=i.vehicles[n.ride];s.y=at(s.x,s.z,i.map),s.driver=-1,s.speed=0}i.whistle.owner===e&&(i.whistle={owner:-2,next:i.time+8}),i.bombs=i.bombs.filter(s=>s.i!==e),Object.assign(n,{off:!0,hp:0,dead:2.8,ride:-1,air:!1,tank:!1,climb:null,streak:0})}else n.off=!1,n.dead=.1}function fi(i,e,t,n,s,r){let o=i.players[e],a=i.players[n];if(o.off||o.shield||o.dead||i.win!==-1||Ye(e,n))return;o.armour&&o.ride<0&&(t*=.5),o.camo=0;let c=i.vehicles[o.ride];c&&(t=Math.min(c.hp,Math.round(t)),c.hp-=t,c.hp||(o.hp=0)),o.blend=0,o.hit=.28,o.last=i.time,t=Math.round(t),c||(o.hp=Math.max(0,o.hp-t)),tt(i,"hit",e,{source:n,value:t,kind:s,x:o.x,y:ht(o)-.35,z:o.z,from:kt(o,r||a),armoured:!!o.armour||!!c}),o.hp||(i.whistle.owner===e&&(i.whistle={owner:-2,next:i.time+8}),o.fellFromAir=o.air,o.lock=0,o.streak=0,++a.streak%3===0&&(a.strike=!0),a.streak===4&&(a.napalm=!0),o.climb=null,bu(i,o,!0),o.dead=2.8,a.score++,o.ping=null,tt(i,"down",e,{source:n,kind:s}),!i.hold&&vs(i,n)>=7&&(i.win=n%2))}function wp(i,e){if(e.ride>=0||!e.kit||e.shield){tt(i,"message",e.i,{text:e.ride>=0?"Exit vehicle first":e.shield?"Wait for spawn shield":"Resupply at a field kit"});return}let t=e.trap===4?Ko(i,e).door:-1;if(e.trap===4&&(!(t>=0)||i.doors[t].open||i.traps.some(s=>s.door===t))){tt(i,"message",e.i,{text:"Stand beside a closed, unrigged bunker door"});return}let n=t>=0?i.doors[t]:e;if(i.traps.some(s=>ce(s,n)<2&&Math.abs(s.y-e.y)<1.8&&s.i===e.i)){tt(i,"message",e.i,{text:"Move farther from your other device"});return}e.blend=0,e.kit--,i.traps.push({x:n.x,z:n.z,y:t>=0?1.22:e.y,door:t,i:e.i,type:e.trap,arm:1.2,life:75}),i.traps.filter(s=>s.i===e.i).length>4&&i.traps.splice(i.traps.findIndex(s=>s.i===e.i),1),tt(i,"message",e.i,{text:Js[e.trap]+" \xB7 Arms in 1.2s"})}function Un(i,e){return!e.dead&&!e.shield&&i.storms.some(t=>!Ye(t.i,e.i)&&t.timer<=0&&ce(t,e)<On&&!Pn(i,e))}function ws(i,e){return!!(e.camo||e.blend>=1)&&!i.ir&&!e.scan&&ce(i,e)>=6}function Tp(i,e){return e.gun===1&&!e.launcher&&e.ride<0&&!e.dead&&!e.climb&&!Pn(i,e)}function Ap(i,e,t,n,s,r){let o=i.type==="heli",a=i.type==="tank",c=Math.cos(i.yaw),l=Math.sin(i.yaw),u=o?1.44:a?2.1:.66,d=o?1.38:a?1.42:.58,h=o?2.65:a?3.1:1.48,m=e.x-i.x,g=e.z-i.z,M=(m*c+g*l)/u,f=(t-i.y-(o?1.62:a?1.27:.72))/d,p=(g*c-m*l+(o?.34:0))/h,x=(n*c+r*l)/u,y=s/d,v=(r*c-n*l)/h,S=x*x+y*y+v*v,w=M*x+f*y+p*v,_=M*M+f*f+p*p-1,b=w*w-S*_;return b<0?1/0:(-w-Math.sqrt(b))/S}function Zs(i){return!i.lean||i.dead||i.ride>=0?i:{x:i.x+.5*i.lean*Math.cos(i.yaw),z:i.z+.5*i.lean*Math.sin(i.yaw)}}function Ep(i,e,t){let n=Zs(e),s=bn(i,e,!0),r=Zs(s),o=$s(e),a=Fn[o],c=ce(n,r)||.01,l=ht(e),u=e.yaw,d=e.pitch,h=Rn(kt(n,r)-u),m=Math.atan2(ht(s)-l-.13,c),g=(t.touch?.075:.019)*(e.aim?.57:1)+.19/c;e.camo=e.blend=0,!t.bot&&!s.dead&&!Un(i,e)&&!ws(e,s)&&Math.abs(h)<g&&Math.abs(m-d)<(e.air?.2:g+.018)&&Et(i,n,r,l,ht(s)-.13)&&(u+=h*.87,d=m),e.clips[o]--,e.cd=a.cd,e.shot=.125,e.ping={x:n.x,z:n.z,at:i.time},e.shield=0;let M=new Map,f,p=0,x=[],y=new Map;for(let v=0;v<(o===3?9:1);v++){let S=t.bot?t.scatter??a.spread:a.spread*(e.aim?.46:1)*(e.prone?.58:e.low?.8:1),w=u+(Math.random()*2-1)*S,_=d+(Math.random()*2-1)*S,b={},I=Math.sin(w),E=-Math.cos(w),F=Math.tan(_),N=Ji(i,n.x,l,n.z,I,F,E,o===3?34:o===1?425:250,0,b),L=null,R=!1,U=i.yeti,V=!1;if(U&&U.hp>0&&!Ye(U.owner,e.i)){let D=U.x-n.x,$=U.z-n.z,oe=D*I+$*E,fe=l+oe*F-U.y;oe>0&&oe<N&&Math.abs(D*E-$*I)<1&&fe>=0&&fe<3.55&&(N=oe,V=!0)}let G;for(let D of i.vehicles)if(D.driver<0&&!D.respawn){let $=Ap(D,n,l,I,F,E);$>0&&$<N&&(N=$,G=D)}let P;for(let D of i.squad)if(!Ye(D.i,e.i)&&D.hp){let $=D.x-n.x,oe=D.z-n.z,fe=$*I+oe*E,De=l+fe*F-D.y;fe>0&&fe<N&&Math.abs($*E-oe*I)<.55&&De>=0&&De<1.96&&(N=fe,P=D)}for(let D of i.players){if(Ye(D.i,e.i)||D.dead||D.off)continue;let oe=l+F*((D.x-n.x)*I+(D.z-n.z)*E)-D.y>(D.prone?.22:D.low?.4:.85)?Zs(D):D,fe=oe.x-n.x,De=oe.z-n.z,ne=fe*I+De*E,ve=l+F*ne-D.y;ne>0&&ne<N&&Math.abs(fe*E-De*I)<(D.air?1.55:D.tank?1.92:D.ride>=0?.84:.5)&&ve>=0&&ve<(D.air?2.6:D.tank?2.7:D.ride>=0?1.95:D.prone?.62:D.low?1.02:1.95)&&(L=D,N=ne,R=ve>(D.prone?.45:D.low?.82:1.67)&&D.ride<0&&(!t.bot||i.level===2))}if(L){let D=M.get(L)||{count:0,head:!1};D.count++,D.head||(D.head=R),M.set(L,D),b.kind=L.ride>=0?"vehicle":"suit",b.face=0}else P?($i(i,P,a.power,tt),b.kind="suit",b.face=0):G?(y.set(G,(y.get(G)||0)+a.power),b.kind="vehicle",b.face=0):V&&(p++,b.kind="ice",b.face=0);if(i.bear&&i.bear.leave>i.time){let D=i.bear,$=D.x-n.x,oe=D.z-n.z,fe=$*I+oe*E;fe>0&&fe<N&&Math.abs($*E-oe*I)<1.25&&Math.abs(l+F*fe-D.y-1)<1.08&&(D.leave=i.time,D.swipe=0,D.think=0,tt(i,"message",e.i,{text:"Polar bear scared off"}))}b.kind&&x.push([n.x+N*I,l+N*F,n.z+N*E,b.kind,b.face]),v||(f={x:n.x,y:l,z:n.z,X:n.x+N*I,Y:l+N*F,Z:n.z+N*E,gun:o});for(let D of i.traps)if(!Ye(D.i,e.i)){let $=(D.x-n.x)*I+(D.z-n.z)*E;$>0&&$<N+.25&&Math.hypot(D.x-n.x-$*I,D.z-n.z-$*E,l+F*$-D.y-.13)<.46&&(D.life=0)}}if(p){let v=i.yeti;v.hp=Math.max(0,v.hp-p*a.power),v.hit=.22,tt(i,"ice",e.i,{x:v.x,y:v.y+1.65,z:v.z}),v.hp||(v.fall=1.15,tt(i,"slain",e.i,{x:v.x,y:v.y+.8,z:v.z}))}tt(i,"fire",e.i,{...f,impacts:x});for(let[v,S]of y)v.hp=Math.max(0,v.hp-S),v.hp||Hr(i,v,e.i);if(o===6&&x.length){let v={x:f.X,y:f.Y,z:f.Z};tt(i,"burst",e.i,v);let S=w=>Math.round(68-12*Math.hypot(ce(w,v),w.y+.8-v.y));for(let w of i.players)!Ye(e.i,w.i)&&!M.has(w)&&S(w)>0&&Et(i,v,w,v.y+.1,ht(w))&&fi(i,w.i,S(w),e.i,a.name);for(let w of i.squad)!Ye(w.i,e.i)&&S(w)>0&&Et(i,v,w,v.y+.1,w.y+1)&&$i(i,w,S(w),tt)}for(let[v,{count:S,head:w}]of M)fi(i,v.i,a.power*S*(w?1.5:1),e.i,w?"Precision hit":a.name)}function Cp(i,e,t){let n=e.yaw+Math.atan2(t.s||0,t.m||0),s=[0,.26,-.26,.52,-.52,.79,-.79,1.2,-1.2,1.57,-1.57,2.1,-2.1,2.62,-2.62,Math.PI];for(let r of s)for(let o=24;o>=10;o-=2){let a=e.x+Math.sin(n+r)*o,c=e.z-Math.cos(n+r)*o;if(Kt(i,a,c,1))continue;let l={x:a,z:c,y:at(a,c,i.map),i:e.i,ride:-1};if(!i.vehicles.some(u=>!u.respawn&&Math.abs(u.y-l.y)<4&&ce(u,l)<(u.type==="heli"?4:u.type==="tank"?3.7:2))&&!(i.players.some(u=>!u.dead&&ce(l,u)<3)||i.traps.some(u=>!Ye(u.i,e.i)&&u.type!==3&&ce(l,u)<4))&&!((Ys(i,l)||i.fires.some(u=>!Ye(u.i,e.i)&&bs(u,l))||i.storms.some(u=>!Ye(u.i,e.i)&&ce(u,l)<On))&&!Pn(i,l)))return tt(i,"blink",e.i,{x:e.x,y:e.y,z:e.z,X:a,Y:l.y,Z:c}),Object.assign(e,{x:a,z:c,y:l.y,roof:-1,slow:0,freeze:0,camo:0,blend:0,blinkAt:i.time+30,lock:0,aim:!1,cd:Math.max(.28,e.cd)}),e.i||(i.lock=null),!0}return tt(i,"message",e.i,{text:"No clear landing \xB7 Blink saved"}),!1}function Su(i,e,t){if(!(i.win>=0)&&(i.time+=e,!(i.time<0))){for(let n of i.med)n.cool=Math.max(0,n.cool-e);for(let n of i.vehicles)n.respawn&&(n.respawn=Math.max(0,n.respawn-e))===0&&Object.assign(n,{x:n.ox,z:n.oz,y:0,hp:n.max,yaw:n.oz>0?0:Math.PI,speed:0});for(let n of i.players){if(i.win>=0)break;if(n.off)continue;let s=t[n.i]||{},r=bn(i,n);if(n.dead){if(n.dead=Math.max(0,n.dead-e),!n.dead){let M=Wo(n.i),f=[[0,-8,8][n.i>>1],-37,44,-62,72].map(x=>({x:M*x,z:M*186})),p=f.find(x=>!Kt(i,x.x,x.z,1)&&i.players.every(y=>y.dead||y.off||(Ye(y.i,n.i)?ce(x,y)>3:ce(x,y)>38&&!Et(i,x,y,1.6,ht(y)))))||f.find(x=>!Kt(i,x.x,x.z,1)&&!i.players.some(y=>!y.dead&&ce(x,y)<3))||f[0];Object.assign(n,vu(n.i,n.gun),p,{seq:s.seq||0,score:n.score,strike:n.strike,napalm:n.napalm,blinkAt:n.blinkAt,life:n.life+1,shield:3})}continue}for(let M of["cd","shot","shield","hit","slow","scan","freeze","cool","camo","rush","armour","ir","irCool"])n[M]=Math.max(0,n[M]-e);if(n.yaw=s.yaw??n.yaw,n.pitch=qe(s.pitch||0,-1.28,1.28),n.climb){n.blend=0,ac(i,n,e);continue}if(s.blink&&n.ride<0&&i.time>=n.blinkAt&&Cp(i,n,s))continue;if(s.use&&Sp(i,n),n.dead||n.climb){n.blend=0;continue}if(s.infra&&!n.irCool&&!Un(i,n)&&(n.ir=9,n.irCool=24),(s.drop||s.burn)&&!Un(i,n)&&hu(i,n,s,tt),s.salvo&&Ms(s.salvo)&&i.time>=i.reloadAt[n.i]&&!Un(i,n))if(r.dead||r.shield)tt(i,"message",n.i,{text:"Enemy shield active \xB7 Strike saved"});else{for(let f of i.players)Ye(n.i,f.i)&&(i.reloadAt[f.i]=i.time+ou);let M=lu(i,n.i,s.salvo);i.barrages.push(M),tt(i,"barrage",n.i,{x:M.x,z:M.z})}if(s.call&&Ip(i,n),s.blizzard&&n.strike&&!Un(i,n)&&!i.storms.some(M=>Ye(M.i,n.i))&&(r.dead||r.shield?tt(i,"message",n.i,{text:"Wait for enemy deployment shield to clear"}):(n.strike=!1,i.storms.push({i:n.i,x:r.x,z:r.z,y:at(r.x,r.z,i.map),timer:3,pulses:0}),tt(i,"storm",n.i))),s.skill&&Rp(i,n),n.climb){n.blend=0;continue}s.change&&(n.trap=(n.trap+1)%Js.length,tt(i,"message",n.i,{text:Js[n.trap]+" \xB7 "+bp[n.trap]})),s.command&&wp(i,n),(s.frag||s.plastic)&&mu(i,n,s,ht,tt),s.launch&&n.ride<0&&(n.launcher=!n.launcher,n.lock=0,n.cd=.25,n.reload=0),!n.air&&!n.tank&&(s.swap||s.select)&&(n.launcher=!1,n.lock=0,n.gun=s.select?qe(Math.round(s.select)-1,0,3):(n.gun+1)%4,n.cd=.22,n.reload=0);let o=$s(n),a=Fn[o];n.reload?(n.reload=Math.max(0,n.reload-e),n.reload||(n.clips[o]=a.cap)):(s.reload||!n.clips[o])&&n.clips[o]<a.cap&&(n.reload=a.load),n.aim=!!s.zoom&&!n.reload,n.prone=n.ride===-1&&!!s.prone,n.low=n.ride===-1&&!n.prone&&!!s.low;let c=s.m||0,l=s.s||0,u=Math.max(1,Math.hypot(l,c)),d=i.vehicles[n.ride];Tp(i,n)&&!c&&!l&&!n.shot&&!n.reload&&!n.scan&&!n.freeze&&i.time-n.last>1.6?(n.blend=Math.min(1,n.blend+e/1.25),n.blend===1&&(n.ping=null)):n.blend=0;let h=(s.bot?6.8:n.prone?1.65:n.low?3:n.aim?4:n.rush?18:s.run?12:8.8)*(n.freeze?0:n.slow?.23:1);if(d){n.freeze&&(c=l=d.speed=0);let M=c*(n.air?26:n.tank?13:32)*(n.slow?.28:1);d.speed+=(M-d.speed)*Math.min(1,e*(n.air?3.7:n.tank?2.4:4.6)),d.yaw+=Rn(n.yaw-d.yaw)*Math.min(1,e*(n.tank?2.7:6));let f=Math.sin(d.yaw)*d.speed+Math.cos(d.yaw)*l*(n.air?15:n.tank?4:6),p=-Math.cos(d.yaw)*d.speed+Math.sin(d.yaw)*l*(n.air?15:n.tank?4:6);n.air?(n.y=Math.min(30,n.y+e*12),n.y>26&&(n.x=qe(n.x+f*e,-84,84),n.z=qe(n.z+p*e,-196,196))):cc(i,n,f*e,p*e,n.tank?2.12:.95),Object.assign(d,{x:n.x,y:n.y,z:n.z})}else{let M=n.yaw,f=e*h/u;cc(i,n,(Math.sin(M)*c+Math.cos(M)*l)*f,(-Math.cos(M)*c+Math.sin(M)*l)*f,.45),n.walk+=e*Math.min(1,Math.hypot(c,l))*h*1.65;for(let p of i.med)!p.cool&&Math.abs(n.y-p.y)<2&&ce(p,n)<2.05&&(n.hp<100||n.kit<4||n.frags<2||!n.charges&&!i.bombs.some(x=>x.i===n.i&&x.sticky))&&(n.hp=100,n.kit=4,n.frags=2,i.bombs.some(x=>x.i===n.i&&x.sticky)||(n.charges=1),p.cool=23,tt(i,"message",n.i,{text:"Health and devices restored"}))}i.whistle.owner===-1&&ce(n,i.whistle)<2.3&&Math.abs(n.y-i.whistle.y)<2.5&&n.ride<0&&(i.whistle.owner=n.i,tt(i,"message",n.i,{text:"Secret whistle found \u2022 Call the Yeti"})),i.time-n.last>8&&(n.hp=Math.min(100,n.hp+e*6));let m=n.ride<0?qe(s.lean||0,-1,1):0,g=n.lean+(m-n.lean)*Math.min(1,e*15);if(Math.abs(g)<.005)n.lean=0;else{let M=Math.sign(g);n.lean=M*Ji(i,n.x,ht(n),n.z,M*Math.cos(n.yaw),0,M*Math.sin(n.yaw),Math.abs(g)*.5,.17)/.5}o===5?Lp(i,n,bn(i,n,!0,!0),s,e):(s.fire||s.seq>n.seq)&&!n.reload&&!n.cd&&n.clips[o]>0&&(n.seq=s.seq||0,Ep(i,n,s))}i.win>=0||(gu(i,e,{log:tt,damage:fi,destroy:Hr}),!(i.win>=0)&&(Dp(i,e),Pp(i,e),i.traps=i.traps.filter(n=>{if(n.arm-=e,n.life-=e,n.life<=0)return!1;let s=bn(i,n);return n.type===4||n.type===3?!0:n.arm<=0&&!s.dead&&!s.air&&!s.shield&&ce(n,s)<(n.type===1?9:3.6)&&Math.abs(n.y-s.y)<2&&Et(i,n,s,n.y+.32,ht(s))?(n.type===1?(s.scan=9,s.blend=0):n.type===2?(s.freeze=3,s.camo=s.blend=0):(s.slow=3.2,fi(i,s.i,58,n.i,"Arc snare")),tt(i,"pulse",n.i,{x:n.x,y:n.y,z:n.z,type:n.type}),!1):!0}),xu(i,e,tt),ru(i,e)))}}var Ks=[{name:"Relaxed",reaction:1.05,track:.35,error:.042,floor:.62,spread:.038,burst:.18,pause:2.42,range:74},{name:"Regular",reaction:.66,track:.22,error:.024,floor:.35,spread:.021,burst:.29,pause:2.14,range:104},{name:"Veteran",reaction:.34,track:.12,error:.014,floor:.19,spread:.012,burst:.41,pause:1.94,range:145}];function wu(i){let[e,t]=i.players,n=i.time,s=ce(e,t),r=Ks[i.level]||Ks[0];if(t.dead||e.dead||n<0)return i.lock=null,{bot:!0,yaw:t.yaw};if(Un(i,t))return i.lock=i.sky=i.spotted=null,{bot:!0,yaw:t.yaw,pitch:t.pitch,m:1};let o=i.fires.find(h=>h.i!==t.i&&bs(h,t));if(o&&!Pn(i,t))return{bot:!0,yaw:t.z>o.z?Math.PI:0,m:1};let a=Ys(i,t);if(a&&a.shots[0].at-n<.6+(i.level||0)*.55&&!Pn(i,t))return i.lock=null,{bot:!0,yaw:ce(t,a)<.1?t.yaw:kt(a,t),m:1};for(let[h,m]of i.doors.entries())!m.open&&ce(m,t)<2.8&&Au(i,h,t);let c=i.squad.find(h=>h.i===0&&h.hp&&!h.air&&ce(h,t)<50&&Et(i,t,h,ht(t),h.y+1.25));if(c&&(ws(t,e)||ce(t,c)<s||!Et(i,t,e,ht(t),ht(e)))){i.lock=null;let h=kt(t,c),m=t.yaw+qe(Rn(h-t.yaw),-.061,.061);return{bot:!0,launch:t.launcher,yaw:m,pitch:Math.atan2(c.y+1.21-ht(t),ce(t,c)),fire:Math.abs(Rn(m-h))<.04&&n%1.42<.21,scatter:r.error}}let l=i.yeti;if(l?.owner===0&&l.hp&&ce(t,l)<34&&Et(i,t,l,ht(t),l.y+1.6)){i.lock=null,i.spotted??(i.spotted=n);let h=t.yaw+qe(Rn(kt(t,l)-t.yaw),-.064,.064);return{bot:!0,launch:t.launcher,yaw:h,pitch:Math.atan2(l.y+1.6-ht(t),ce(t,l)),fire:n>i.spotted+r.reaction&&Math.abs(Rn(h-kt(t,l)))<.12&&(n-i.spotted)%1.3<.31,scatter:r.error*1.6}}if(i.spotted=null,e.air&&s<r.range+26&&Et(i,t,e,ht(t),ht(e))){i.lock=null,i.sky??(i.sky=n);let h=t.yaw+qe(Rn(kt(t,e)-t.yaw),-.045,.045);return{bot:!0,launch:!t.launcher,yaw:h,pitch:Math.atan2(ht(e)-ht(t),s),fire:n-i.sky>r.reaction*3+.8}}if(i.sky=null,t.launcher)return{bot:!0,launch:!0,yaw:t.yaw};if(s<r.range&&!ws(t,e)&&Et(i,t,e,ht(t),ht(e))){i.lock||(i.lock={fireAt:n+r.reaction+Math.random()*.28,sampleAt:n});let h=i.lock;if(n>=h.sampleAt){let M=r.error+r.floor/Math.max(2,s);h.yaw=kt(t,e)+(Math.random()*2-1)*M,h.pitch=Math.atan2(ht(e)-ht(t)-(e.prone?.12:e.low?.23:.43),s)+(Math.random()*2-1)*M*.55,h.sampleAt=n+r.track,i.target={x:e.x,z:e.z},i.expire=n+15}let m=t.yaw+qe(Rn(h.yaw-t.yaw),-.061,.061),g=n>=h.fireAt&&(n-h.fireAt)%r.pause<r.burst&&Math.abs(Rn(m-h.yaw))<.04&&!e.shield;return{bot:!0,yaw:m,pitch:h.pitch,m:s>25?1:s<7?-.5:0,s:Math.cos(n*1.8)*.6,fire:g,scatter:r.spread+.28/Math.max(2,s)}}if(i.lock=null,i.hold)return ce(t,In)<8?{bot:!0,yaw:kt(t,e)}:(n>=(i.think??-4)&&(i.dir=Ki(i,t,In),i.think=n+.16),{bot:!0,yaw:i.dir,m:1});e.ping&&n-e.ping.at<1.5&&(i.target=e.ping,i.expire=n+40);let d=i.traps.find(h=>h.i===0&&h.type===3&&h.arm<0&&ce(h,t)<90);if(d&&ce(d,t)>3?(i.target=d,i.expire=n+5):d&&(d.life=0),!i.target||ce(t,i.target)<2||n>i.expire){let h=[[0,0],[0,186],[-27,43],[-27,172],[45,135],[48,39],[0,186]],[m,g]=h[i.index||0];i.index=((i.index||0)+1)%h.length,i.target={x:m,z:g},i.expire=n+39}return n>=(i.think??-4)&&(i.dir=Ki(i,t,i.target),i.think=n+.16),{bot:!0,yaw:i.dir,m:1}}var Jo=["Rush","Rappel","Camo","Armour"],Tu=["Sprint at high speed for 7s","Rappel within 12 m of a tower, crane or bunker. Hold still in snow for 1.25s to blend in.","Blend into snow for 10s","Absorb 50% damage for 8s"];function Ko(i,e){if(e.climb)return{label:(e.climb.down?"Descending":e.climb.rope?"Rappelling":"Climbing")+" \xB7 "+Math.floor(100*e.climb.elapsed/e.climb.duration)+"%"};if(e.ride>=0)return{label:e.air?"Land":"Exit"};if(e.roof<0){let n=i.doors.findIndex(r=>ce(r,e)<3.3);if(n>=0)return{door:n,label:i.doors[n].open?"Close door":"Open door"};let s=i.vehicles[Yo(i,e)];if(s)return{label:Zi[s.type]}}let t=oc(i,e);if(t){let n=t.n,s=i.roofs[n];return{roof:n,route:t,label:t.down?"Descend":s.tower?"Climb sniper tower":s.crane?"Climb crane":"Climb bunker"}}return{}}function Au(i,e,t){let n=i.doors[e];if(n.open&&[...i.players,...i.vehicles,i.yeti].some(s=>s&&!s.dead&&!s.respawn&&s.y<3&&Math.abs(n.x-s.x)<n.w+.6&&Math.abs(n.z-s.z)<n.d+.6)){tt(i,"message",t.i,{text:"Doorway occupied"});return}if(n.open=!n.open,tt(i,"door",t.i,{x:n.x,z:n.z}),!!n.open)for(let s of i.traps)s.door===e&&s.arm<=0&&!Ye(s.i,t.i)&&(fi(i,t.i,70,s.i,"Door charge"),t.slow=2.4,s.life=0,tt(i,"pulse",s.i,{x:s.x,y:s.y,z:s.z,type:s.type}))}function _u(i,e,t){return qo(e,Xo(i,e,t))}function Rp(i,e){let t=n=>tt(i,"message",e.i,{text:n});if(e.ride>=0)return t("Exit vehicle to use your skill");if(e.gun===1){if(qo(e,oc(i,e,!0)))return;let n=i.roofs.reduce((r,o)=>ce(o,e)<ce(r,e)?o:r),s=Math.hypot(Math.max(0,Math.abs(e.x-n.x)-(n.crane?1.5:7)),Math.max(0,Math.abs(e.z-n.z)-(n.crane?2:5.35)));return t(s<=12?"Move outside to a clear side of the "+rc(n):"Nearest "+rc(n)+" \xB7 "+Math.ceil(s)+" m \xB7 Get within 12 m")}else{if(e.cool)return t("Skill ready in "+Math.ceil(e.cool)+"s");e.gun===0&&(e.rush=7),e.gun===2&&(e.camo=10),e.gun===3&&(e.armour=8),e.cool=23,t(Jo[e.gun]+" active")}}function Eu(i){let e=[[18,133],[-48,94],[-29,66],[3,77],[54,119],[11,151],[39,81],[-11,108]].filter(([r,o])=>!Kt(i,r,o,1.2)),[t,n]=e[Math.floor(Math.random()*e.length)],s=Math.random()<.5?-1:1;return t*=s,n*=s,{x:t,z:n,y:at(t,n,i.map),owner:-1,next:0}}function Ip(i,e){if(i.whistle.owner!==e.i)return;let t=bn(i,e);if(t.dead)return;let{x:n,z:s}=i.caves[1];i.yeti={x:n,z:s,y:at(n,s,i.map),yaw:kt({x:n,z:s},t),owner:e.i,target:t.i,roof:-1,walk:0,life:52,hp:120,cd:0,wake:1.6,hit:0,swing:0},i.whistle={owner:-2,next:i.time+62},i.track=0,tt(i,"whistle",e.i)}function Pp(i,e){i.whistle.owner===-2&&i.time>=i.whistle.next&&(i.whistle=Eu(i));let t=i.yeti;if(!t)return;let n=i.players[t.target]||bn(i,{...t,i:t.owner});if(t.fall){(t.fall-=e)<=0&&(i.yeti=null);return}if(n.dead||(t.life-=e)<=0){tt(i,"message",n.i,{text:"Hunt over"}),i.yeti=null;return}if(t.hit=Math.max(0,t.hit-e),t.wake=Math.max(0,t.wake-e))return;if(t.climb){ac(i,t,e);return}t.cd=Math.max(0,t.cd-e);let s=n;if(t.roof!==n.roof){if(t.roof>=0){_u(i,t,t.roof);return}let o=i.roofs[n.roof];if(s={x:o.lx,z:o.lz},ce(t,s)<1.8&&_u(i,t,n.roof))return}if(i.time>=i.track){i.track=i.time+.13;for(let o of i.doors)!o.open&&ce(t,o)<3&&(o.open=!0);t.yaw=t.roof>=0?kt(t,s):Ki(i,t,s)}let r=()=>ce(t,n)<3.35&&Math.abs(t.y-n.y)<2.6&&Et(i,t,n,t.y+1.42,ht(n))&&!n.air;if(t.swing)t.swing=Math.max(0,t.swing-e),t.swing||(r()&&fi(i,n.i,33,t.owner,"Yeti"),t.cd=1.25);else if(r())t.cd||(t.swing=.67);else{let o=e*11.5;cc(i,t,o*Math.sin(t.yaw),-o*Math.cos(t.yaw),.45),t.walk+=e*11}}var On=16;function Pn(i,e){return i.ceilings.some(t=>(t.k==="roof"||t.k==="vault")&&ht(e)<t.base&&Math.abs(e.x-t.x)<=t.w&&Math.abs(e.z-t.z)<=t.d)}function Lp(i,e,t,n,s){let r=Zs(e),o=ce(r,t),a=Math.atan2(ht(t)-ht(e),o),c=!Un(i,e)&&t.air&&o<195&&Math.abs(Rn(e.yaw-kt(r,t)))<.18&&Math.abs(e.pitch-a)<.18&&Et(i,r,t,ht(e),ht(t));e.lock=c&&!e.reload&&!e.cd?Math.min(1,e.lock+s/(n.bot?2.3:.82)):0,e.lock===1&&n.fire&&(e.seq=n.seq||0,e.camo=e.shield=e.clips[5]=e.lock=0,e.cd=.6,e.shot=.125,i.rockets.push({i:e.i,x:r.x,z:r.z,y:ht(e),life:5,target:t.i,ride:t.ride,flight:t.flight}),tt(i,"launch",e.i))}function Dp(i,e){uu(i,e,{log:tt,damage:fi,eye:ht,concealed:ws,whiteout:Un,sheltered:Pn,destroy:Hr}),i.barrages=i.barrages.filter(t=>{for(;t.shots[t.landed]?.at<=i.time;){let n=t.shots[t.landed++];tt(i,"blast",t.i,{x:n.x,y:n.y,z:n.z,round:t.landed});let s=r=>Math.max(0,Math.round(114-13*Math.hypot(ce(r,n),r.y-n.y)));for(let r of i.players)!Ye(t.i,r.i)&&s(r)&&!Pn(i,r)&&Et(i,n,r,n.y+.72,ht(r))&&fi(i,r.i,s(r),t.i,"Artillery");for(let r of i.squad)!Ye(r.i,t.i)&&s(r)&&!Pn(i,r)&&Et(i,n,r,n.y+.72,r.y+1)&&$i(i,r,s(r),tt);for(let r of i.vehicles)r.driver<0&&!r.respawn&&s(r)&&Et(i,n,r,n.y+.72,r.y+.8)&&(r.hp=Math.max(0,r.hp-s(r)),r.hp||Hr(i,r,t.i));for(let r of i.traps)ce(r,n)<5&&Math.abs(r.y-n.y)<3&&(r.life=0)}return t.landed<t.shots.length}),i.rockets=i.rockets.filter(t=>{let n=i.players[t.target??1-t.i],s=Math.hypot(ce(t,n),ht(n)-t.y),r=Math.min(1,e*61/Math.max(s,.01)),o={x:t.x+(n.x-t.x)*r,y:t.y+(ht(n)-t.y)*r,z:t.z+(n.z-t.z)*r};return!n.air||t.ride!==n.ride||t.flight!==n.flight||(t.life-=e)<=0||!Et(i,t,o,t.y,o.y)?(tt(i,"burst",t.i,{x:t.x,y:t.y,z:t.z}),!1):(Object.assign(t,o),s<=2?(fi(i,n.i,Fn[5].power,t.i,Fn[5].name),!1):!0)}),i.storms=i.storms.filter(t=>{if(t.timer-=e,t.pulses<4&&t.timer<=-1.15*t.pulses){t.pulses++;for(let n of i.players)!Ye(n.i,t.i)&&!n.dead&&!n.shield&&ce(t,n)<On&&!Pn(i,n)&&(n.slow=.32,n.lock=0,fi(i,n.i,30,t.i,"Blizzard strike"))}return t.timer>-4})}function Cu(){let i,e,t,n=0,s=new Uint8Array(512);return(r,o)=>{if(e!==o&&(i?.disconnect(),t?.disconnect(),t=i=null,e=o,n=0,r&&o))try{i=r.createMediaStreamSource(o),t=r.createAnalyser(),t.fftSize=s.length,i.connect(t)}catch{t=null}if(!t)return 0;t.getByteTimeDomainData(s);let a=0;for(let c of s)a+=(c-128)**2;return n=Math.min(1,Math.max(n*.82,(Math.sqrt(a/s.length)-.55)/10)),n}}function Ru(){let i=[Cu(),Cu()],e=0;return(t,n,s)=>{if(n&&s<e)return;e=s+64;let r=n?.voice,o=document.getElementById("mic"),a=document.getElementById("levels"),c=r?.state||"Mic off";o.textContent!==c&&(o.textContent=c),o.classList.toggle("talking",c==="Voice live"),o.classList.toggle("blocked",c==="Enable audio"||c==="Join voice"),a.hidden=!r?.local;for(let l=0;l<2;l++){let u=i[l](t,l?r?.other:r?.local);a.children[l].style.setProperty("--signal",Math.round(100*u)+"%")}}}function Iu(){let i=null,e=1,t=[];return(n,s,r)=>{for(;t.length&&n-t[0].at>=10;)t.shift();if(r.dead||r.ride>=0||r.climb)i=null;else if(!i||r.life!==i.life||ce(r,i)>4||Math.abs(r.y-i.y)>1.35)i={x:r.x,y:r.y,z:r.z,life:r.life};else{let o=ce(i,r);for(;o>=.85;){let a=(r.x-i.x)/o,c=(r.z-i.z)/o;i.x+=a*.85,i.z+=c*.85,i.y+=(r.y-i.y)*.85/o,t.push({x:i.x-c*.14*e,z:i.z+a*.14*e,y:i.y,yaw:Math.atan2(a,-c),at:n,roof:r.roof>=0}),e=-e,o-=.85,t.length>128&&t.shift()}}return s.ir&&!s.dead?t.filter(o=>Math.hypot(o.y-s.y,ce(s,o))<36):[]}}function Pu(i,e){return i.i%2!==e%2&&i.type===3&&i.arm<=0&&-i.arm%3<1.6}var Lu=()=>Array.from(crypto.getRandomValues(new Uint8Array(16)),i=>i.toString(16).padStart(2,"0")).join("");function hc(i,e,t,n,s,r=()=>{}){let o=i||Lu(),a="whiteout-v6-"+o.slice(0,20),c=o.slice(20),l=location.href.split(/[?#]/)[0]+"?climb15#join="+o,u={secure:!0,config:{iceServers:[{urls:"stun:stun.l.google.com:19302"},{urls:"stun:stun.cloudflare.com:3478"}],sdpSemantics:"unified-plan"}},d=()=>performance.now(),h=new Map,m=new Map,g=new Map,M,f=!1,p=!1,x=!1,y,v,S,w=0,_,b=Lu(),I=i?-1:0,E,F=!1,N=0,L=[],R=new Set;if(i)try{b=sessionStorage.getItem(a)||b,sessionStorage.setItem(a,b)}catch{}function U(q){let K=g.get(q);K&&(g.delete(q),K.el.srcObject=null,K.call.close())}function V(){N++,F=!1,E?.getTracks().forEach(q=>q.stop()),E=null;for(let q of[...g.keys()])U(q)}function G(q,K){if(!q?.c.open||f||K.type==="state"&&q.c.dataChannel?.bufferedAmount>36e3)return!1;try{return q.c.send(K),!0}catch{return Dt(q),!1}}function P(q,K){if(i||K!==void 0)return G(h.get(i?0:K),q);let ge=!1;for(let le of h.values())G(le,q)&&(ge=!0);return ge}async function D(q){try{await q.el.play(),q.blocked=!1}catch{q.blocked=!0,s("Tap Enable audio to hear voice chat")}}function $(q,K){if(!K)return;let ge=document.createElement?.("audio")||document.getElementById("voice");ge.playsInline=!0,ge.autoplay=!0;let le={call:K,el:ge};g.set(q,le),K.on("stream",St=>{E&&g.get(q)===le&&(ge.srcObject=St,D(le))});for(let St of["error","close"])K.on(St,()=>{g.get(q)===le&&U(q)})}function oe(q){L=q.filter(K=>K.i!==I);for(let[K,ge]of g)(!L.some(le=>le.i===K&&le.peer===ge.call.peer)||!E)&&U(K);if(E){for(let K of L)if(I<K.i&&!g.has(K.i))try{$(K.i,M.call(K.peer,E,{metadata:{proof:c}}))}catch{s("Voice interrupted \xB7 Toggle the mic to retry")}}}function fe(){if(i||f)return;let q=E?[{i:0,peer:a}]:[];for(let[ge,le]of h)le.voice&&q.push({i:ge,peer:le.c.peer});let K=ge=>q.filter(le=>m.size<=1||ge%2===le.i%2);for(let[ge,le]of h)G(le,{type:"voices",list:K(ge)});oe(K(0))}function De(){i?P({type:"voice",on:!!E}):fe()}async function ne(){if(!h.size)return;if(E||F){V(),De(),s("Voice off");return}let q=++N;F=!0;try{let K=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!0,noiseSuppression:!0},video:!1});if(q!==N||f||!h.size){K.getTracks().forEach(ge=>ge.stop());return}F=!1,E=K,K.getAudioTracks?.()[0]?.addEventListener?.("ended",()=>{E===K&&(V(),De(),s("Mic interrupted"))}),De()}catch{q===N&&(F=!1,s("Allow microphone access and retry"))}}function ve(){clearTimeout(v),clearTimeout(S);let q=M;M=null;let K=[...h.values()].map(ge=>ge.c).concat([...R]);h.clear(),R.clear(),V(),L=[];for(let ge of K)ge.close();q?.destroy()}function Ie(){f||(f=!0,clearTimeout(y),clearInterval(_),ve(),globalThis.removeEventListener?.("online",Ze))}function Fe(q){f||(Ie(),n(q))}function pe(){if(!(f||y)){if(!i&&h.size){for(let q of h.keys())t({type:"left"},q);p||m.clear()}if(ve(),++w>12&&(i||!x))return Fe("Room unavailable. Keep the host tab open and retry your invite.");r(i?"Reconnecting to host\u2026":"Restoring the room\u2026"),y=setTimeout(te,Math.min(6e3,1250*w))}}function Ze(){!f&&y&&(clearTimeout(y),te())}function Dt(q){if(h.get(q.i)===q&&(h.delete(q.i),q.c.close(),U(q.i),!f)){if(i)return pe();p||m.delete(q.ticket),t({type:"left"},q.i),h.size||(V(),p&&r("Waiting for players to rejoin\u2026")),fe()}}function We(q){if(!q)return pe();R.add(q);let K=setTimeout(()=>{R.delete(q)&&(q.close(),i&&pe())},18e3),ge;function le(){clearTimeout(K),R.delete(q)&&i&&pe(),ge&&Dt(ge)}function St(Oe){R.delete(q),clearTimeout(K),ge={c:q,i:Oe,ticket:q.metadata?.ticket,at:d(),ack:d(),ping:d(),voice:!1},h.set(Oe,ge),w=0,clearTimeout(v),(i||h.size===1)&&r("")}for(let Oe of["close","error"])q.on(Oe,le);q.on("open",()=>{R.has(q)&&!i&&q.send({type:"challenge"})});function vt(){let Oe=q.metadata?.ticket;if(q.metadata?.proof!==c||typeof Oe!="string"||!/^([a-f0-9]{32})$/.test(Oe)){q.close();return}let wt=m.get(Oe),Vt=wt||[1,2,3,4,5].find(yn=>!h.has(yn));if(!Vt||!wt&&p||h.has(Vt)){q.send({type:"busy",reason:wt?"retry":p?"started":"full"}),setTimeout(()=>q.close(),300);return}m.set(Oe,Vt),St(Vt),G(ge,{type:"hello",i:Vt}),t({type:"joined",resumed:!!wt},Vt),fe()}q.on("data",Oe=>{if(!(f||!Oe)){if(!ge){if(!R.has(q))return;if(!i){Oe.type==="accept"&&vt();return}if(Oe.type==="challenge"){q.send({type:"accept"});return}if(Oe.type==="busy")return Oe.reason==="retry"?pe():Fe(Oe.reason==="full"?"All six places are taken.":"Match in progress. Ask the host for the next lobby.");Oe.type==="hello"&&Number.isInteger(Oe.i)&&Oe.i>=1&&Oe.i<=5&&(I=Oe.i,St(0));return}if(h.get(ge.i)===ge){if(ge.at=d(),Oe.type==="ping")return void G(ge,{type:"pong"});if(Oe.type==="pong"){ge.ack=ge.at;return}if(i&&Oe.type==="seat"){I=Oe.i;return}if(i&&Oe.type==="voices"){oe(Oe.list);return}if(!i&&Oe.type==="voice"){ge.voice=!!Oe.on,fe();return}(i?["offer","deploy","state","waiting"].includes(Oe.type):["ready","input"].includes(Oe.type))&&t(Oe,ge.i)}}})}function te(){if(y=null,f)return;let q;try{q=M=new Peer(i?void 0:a,u)}catch{return Fe("WebRTC is unavailable. Try a current browser.")}v=setTimeout(pe,18e3),q.on("open",()=>{if(!(M!==q||f))if(clearTimeout(S),i){if(!h.size&&!R.size)try{We(q.connect(a,{reliable:!0,serialization:"json",metadata:{proof:c,ticket:b}}))}catch{pe()}}else clearTimeout(v),w=0,x||(x=!0,e(l),r(""))}),q.on("connection",K=>{M===q&&!i&&R.size<10?We(K):K.close()}),q.on("call",K=>{let ge=L.find(le=>le.peer===K.peer&&le.i<I);if(M!==q||!ge||!E||g.has(ge.i)||K.metadata?.proof!==c)return K.close();$(ge.i,K),K.answer(E)}),q.on("error",()=>{M===q&&!h.size&&(i||!x||!q.open)&&pe()}),q.on("close",()=>{M===q&&pe()}),q.on("disconnected",()=>{if(M===q){if(!h.size)return pe();clearTimeout(S),S=setTimeout(()=>{if(M===q&&q.disconnected)try{q.reconnect()}catch{}},2100)}})}return _=setInterval(()=>{if(!i){for(let q of R)if(q.open)try{q.send({type:"challenge"})}catch{}}for(let q of h.values()){let K=d();K-q.at>18e3||K-q.ack>22e3?Dt(q):K-q.ping>=2e3&&(q.ping=K,G(q,{type:"ping"}))}},1e3),globalThis.addEventListener?.("online",Ze),te(),{send:P,url:l,close:Ie,toggle:ne,listen:()=>Promise.all([...g.values()].map(D)),online:q=>h.has(q),lock(){p=!0;let q=[...h.values()].sort((K,ge)=>K.i-ge.i);h.clear(),m.clear(),q.forEach((K,ge)=>{K.i=ge+1,h.set(K.i,K),m.set(K.ticket,K.i),G(K,{type:"seat",i:K.i})}),fe()},get voice(){let q=[...g.values()],K=q.find(le=>le.el.srcObject)?.el.srcObject;return{state:F?"Cancel mic":E?L.length?q.some(le=>le.blocked)?"Enable audio":K?"Voice live":"Connecting":"Waiting for friend":L.length?"Join voice":"Mic off",local:E,other:K}},reset:pe,get muted(){return!E},get connected(){return!!h.size},get modern(){return!0},get busy(){return!h.size||[...h.values()].every(q=>q.c.dataChannel?.bufferedAmount>16e3)}}}var uc=[],Np=[["#133148","#345971","#6089a3","#abd7e6"],["#172240","#334073","#736b9c","#cfcdf4"],["#162e31","#325356","#60847a","#c1ded3"]],Yn=i=>document.getElementById(i);function Du(i){if(uc[i])return uc[i];let e=Ho(i),t=document.createElement("canvas");t.width=704,t.height=1600;let n=t.getContext("2d"),s=Np[i];n.setTransform(4,0,0,4,352,800),n.fillStyle=s[0],n.fillRect(-88,-200,176,400);for(let r=-88;r<88;r++)for(let o=-160;o<160;o++){if(Math.abs(o)<96)continue;let a=Nn(r,o,i);a<.2&&a>-.7||(n.fillStyle=a<0?"#0c2235":s[a>12?2:1],n.globalAlpha=a<0?.8:Math.min(1,.28+a/25+(a%3<.55?.26:0)),n.fillRect(r,o,1,1))}n.globalAlpha=1;for(let r of[...e.walls,...e.ceilings])r.k!=="vault"&&(n.fillStyle=r.k==="pine"?"#59a193":r.k==="freight"?"#cd875b":r.k==="cliff"?s[1]:r.k==="rock"?s[2]:s[3],r.k==="pine"?(n.beginPath(),n.arc(r.x,r.z,1.6,0,Math.PI*2),n.fill()):n.fillRect(r.x-r.w,r.z-r.d,r.w*2,r.d*2));n.strokeStyle="#e4f5ff36",n.lineWidth=.36;for(let r=-88;r<88;r+=22)n.strokeRect(r,-200,.02,400);for(let r=-200;r<200;r+=25)n.strokeRect(-88,r,176,.02);for(let r of e.caves)n.fillStyle="#07121ccc",n.fillRect(r.x-r.w,r.z-r.d,r.w*2,r.d*2),n.fillStyle="#9be4f5",n.font="bold 7px Arial",n.textAlign="center",n.fillText("CAVE",r.x,r.z+2);for(let r of e.roofs)(r.tower||r.crane)&&(n.fillStyle="#112b3a",n.font="bold 8px Arial",n.textAlign="center",n.fillText(r.crane?"C":"\u271B",r.x,r.z+2.7));return uc[i]=t,t}function Nu(){for(let i=0;i<3;i++){let e=Yn("sector"+i),t=e.getContext("2d");t.setTransform(0,1,-1,0,400,0),t.drawImage(Du(i),0,0,176,400)}}function Uu(){let i,e,t=0,n,s,r,o=Yn("targetMap"),a=o.getContext("2d");function c(){r==="burn"&&(e.x=qe(e.x,-71,71),e.z=qe(e.z,-195,195)),a.setTransform(1,0,0,1,0,0),a.drawImage(Du(n.map),0,0),a.setTransform(4,0,0,4,352,800);function u(h,m,g,M,f=1.2){a.beginPath(),a.arc(h.x,h.z,m,0,Math.PI*2),a.fillStyle=g,a.fill(),a.strokeStyle=M,a.lineWidth=f,a.stroke()}if(r==="burn")a.fillStyle="#fd6b27a6",a.strokeStyle="#ffb958",a.lineWidth=1.1,a.fillRect(e.x-17,e.z-5,34,10),a.strokeRect(e.x-17,e.z-5,34,10);else if(r==="drop"){u(e,11,"#00fdeb48","#78fff4",1.1);for(let[h,m]of[[0,-5],[5,4],[-5,4]])u({x:e.x+h,z:e.z+m},1.4,"#afffff","#123337",.4)}else{u(e,qs,"#ff9d262e","#ffb958",1);for(let[h,m]of lc)u({x:e.x+h,z:e.z+m},.95,"#ffb243","#ffd698",.3)}let d=n.players[s];u(d,4,"#45f5fe","#052c37"),u(i,5,"#ff4439","#fff"),u(i,8,"transparent","#ff4938",1.2),a.strokeStyle="#ffbc55",a.lineWidth=1.55;for(let h=0;h<4;h++)a.save(),a.translate(e.x,e.z),a.rotate(h*Math.PI/2),a.beginPath(),a.moveTo(0,10),a.lineTo(0,21),a.stroke(),a.restore();Yn("targetReadout").textContent=ce(e,i)<1?"On enemy marker":Math.round(ce(e,i))+" m from marker"}function l(u){let d=o.getBoundingClientRect();e=au((u.clientX-d.left)/d.width,(u.clientY-d.top)/d.height),c()}return o.onpointerdown=u=>{o.setPointerCapture?.(u.pointerId),l(u)},o.onpointermove=u=>{o.hasPointerCapture?.(u.pointerId)&&l(u)},o.onclick=l,Yn("recenter").onclick=()=>{e={...i},c()},{get point(){return{x:e.x,z:e.z}},open(u,d,h){r=h;let m=r==="drop",g=r==="burn",M=m?"Squad drop":g?"Napalm":"Artillery";Yn("mission").textContent=M,Yn("targeting").setAttribute("aria-label",M+" targeting"),o.setAttribute("aria-label","Select "+M.toLowerCase()+" location"),Yn("launchData").textContent=m?"3 paratroopers \xB7 65s deployment":g?"34 m fire line \xB7 Burns for 9s":"6 missiles / 3.2 s to impact",Yn("targetHelp").textContent=m?"Tap a drop zone. Your squad lands on clear ground nearby and engages the enemy. You\u2019re in blue.":g?"Tap to place the fire line. It ignites in 2.4 seconds. Bunkers and caves provide cover.":"Tap the map to aim. The red marker shows your last enemy sighting. You\u2019re in blue.",Yn("sendStrike").textContent=m?"Deploy squad":g?"Call napalm":"Fire 6 missiles";let f=bn(u,u.players[d]);if((n!==u||u.time-i.at>=15||i.i!==f.i||i.life!==f.life)&&(i={i:f.i,x:f.x,z:f.z,at:u.time,life:f.life}),n=u,s=d,e={...i},t=-1,m){let p=u.players[d];e={x:qe(p.x+Math.sin(p.yaw)*13,-83,83),z:qe(p.z-Math.cos(p.yaw)*13,-195,195)}}Yn("targetName").textContent=qn[u.map],Yn("targeting").hidden=!1,c()},nudge(u,d){e={x:qe(e.x+u,-88,88),z:qe(e.z+d,-200,200)},c()},tick(u){u-t<.2||(t=u,Yn("fixAge").textContent="Enemy position \xB7 "+Math.floor(u-i.at)+"s ago",c())}}}function Fu(i,e,t,n){let s=new Set,r=null,o=new Set,a=new Map,c=0,l=0,u=0,d=0,h={touch:navigator.maxTouchPoints>0,yaw:0,pitch:0,s:0,m:0,low:!1,zoom:!1,fire:!1,seq:0},m=_=>document.getElementById(_);function g(){M(),s.clear(),r=null,o.clear(),a.clear(),u=d=0,m("pad").firstElementChild.style.transform="",Object.assign(h,{s:0,m:0,prone:!1,lean:0,tilt:0,zoom:!1,fire:!1,dash:!1,command:!1,swap:!1})}function M(){h.frag=h.plastic=!1,h.drop=h.burn=h.salvo=null,h.blink=!1,h.blizzard=h.launch=h.skill=h.infra=h.call=h.use=h.change=h.select=h.reload=h.command=h.swap=!1}function f(){return h.lean=s.has("Comma")?-1:s.has("Period")?1:h.tilt||0,h.run=h.dash||s.has("ShiftLeft")||s.has("Space"),h.s=qe(u+Number(s.has("KeyD")||s.has("ArrowRight"))-Number(s.has("KeyA")||s.has("ArrowLeft")),-1,1),h.m=qe(d+Number(s.has("KeyW")||s.has("ArrowUp"))-Number(s.has("KeyS")||s.has("ArrowDown")),-1,1),h}function p(_,b){let I=(h.zoom?h.precise?.16:.48:1)*(h.touch?4.3/Math.max(innerWidth,640):.0037);h.yaw+=_*I,h.pitch=qe(h.pitch-b*I*.62,-1.28,1.28)}function x(){h.fire=!0,h.seq++}addEventListener("keydown",_=>{if(!(!i()||_.repeat))switch(s.add(_.code),_.code){case"Escape":case"KeyP":e();break;case"Digit1":case"Digit2":case"Digit3":case"Digit4":h.select=+_.code[5];break;case"KeyC":S();break;case"KeyL":w();break;case"KeyT":t();break;case"KeyQ":h.command=!0;break;case"KeyB":h.skill=!0;break;case"KeyI":h.infra=!0;break;case"KeyJ":h.blink=!0;break;case"KeyV":h.blizzard=!0;break;case"Digit6":h.frag=!0;break;case"Digit7":h.plastic=!0;break;case"Digit5":h.launch=!0;break;case"KeyH":h.call=!0;break;case"KeyE":h.use=!0;break;case"KeyG":h.change=!0;break;case"KeyR":h.reload=!0;break;case"KeyM":n();break;case"KeyF":x();break;case"KeyZ":h.zoom=!h.zoom;break}}),addEventListener("keyup",_=>{s.delete(_.code),_.code==="KeyF"&&(h.fire=o.size>0)}),addEventListener("contextmenu",_=>{i()&&_.preventDefault()}),addEventListener("pointerdown",_=>{if(!i())return;let b=_.target.closest("button")?.id,I=b==="blast"||b==="blastLeft";if(b&&!I)return;if(_.pointerType==="mouse"){if(_.button===2){h.zoom=!0;return}!I&&!document.pointerLockElement&&m("world").requestPointerLock?.()?.catch?.(()=>{})}let E=h.rightStick?_.clientX>innerWidth*.6:_.clientX<innerWidth*.4;if(_.pointerType!=="mouse"&&!b&&E&&r===null){r=_.pointerId;let F=m("pad").getBoundingClientRect();c=_.clientX,l=_.clientY,_.target.closest("#pad")&&(c=F.left+F.width/2,l=F.top+F.height/2,y(_));return}(I||_.pointerType==="mouse")&&(o.add(_.pointerId),x()),a.set(_.pointerId,{x:_.clientX,y:_.clientY,threshold:I?5:0})});function y(_){let b=_.clientX-c,I=_.clientY-l,E=Math.max(m("pad").clientWidth*.32,Math.hypot(b,I),1);u=b/E,d=-I/E,m("pad").firstElementChild.style.transform="translate("+u*72+"%,"+-d*72+"%)"}addEventListener("pointermove",_=>{if(i())if(_.pointerId===r)y(_);else if(document.pointerLockElement)p(_.movementX,_.movementY);else{let b=a.get(_.pointerId);if(!b||Math.hypot(_.clientX-b.x,_.clientY-b.y)<b.threshold)return;p(_.clientX-b.x,_.clientY-b.y),b.x=_.clientX,b.y=_.clientY,b.threshold=0}});function v(_){_.pointerId===r&&(r=null,u=d=0,m("pad").firstElementChild.style.transform=""),a.delete(_.pointerId),o.delete(_.pointerId)&&(h.fire=o.size>0||s.has("KeyF")),_.button===2&&(h.zoom=!1)}addEventListener("pointerup",v),addEventListener("pointercancel",v),addEventListener("blur",g),document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&i()&&e()});function S(){h.low=!h.low,h.prone=!1}function w(){h.prone=!h.prone,h.low=!1}m("prone").onpointerdown=w;for(let[_,b]of[["leftPeek",-1],["rightPeek",1]])m(_).onpointerdown=()=>h.tilt=h.tilt===b?0:b;m("duck").onpointerdown=S,m("dash").onpointerdown=()=>h.dash=!h.dash,m("scope").onpointerdown=()=>h.zoom=!h.zoom;for(let _ of["frag","plastic"])m(_).onclick=()=>{i()&&(h[_]=!0)};return m("order").onclick=()=>h.command=!0,m("ammo").onclick=()=>h.swap=!0,{state:h,clear:g,spend:M,read:f}}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var ff=0,Hc=1,df=2;var Ns=1,pf=2,Lr=3,hs=0,xn=1,_n=2,Us=0,Dr=1,_o=2,Wc=3,Xc=4,mf=5;var Fs=100,gf=101,xf=102,_f=103,yf=104,vf=200,Mf=201,bf=202,Sf=203,qc=204,Yc=205,wf=206,Tf=207,Af=208,Ef=209,Cf=210,Rf=211,If=212,Pf=213,Lf=214,Sa=0,wa=1,Ta=2,pr=3,Aa=4,Ea=5,Ca=6,Ra=7,ja=0,Df=1,Nf=2,yi=0,Zc=1,Jc=2,Kc=3,$c=4,jc=5,Qc=6,eh=7;var th=300,Os=301,Nr=302,Qa=303,el=304,ss=1e3,pi=1001,mr=1002,pn=1003,Uf=1004;var yo=1005;var gn=1006,tl=1007;var Gi=1008;var Bn=1009,nh=1010,ih=1011,Ur=1012,nl=1013,li=1014,$n=1015,ci=1016,il=1017,sl=1018,zs=1020,sh=35902,rh=35899,oh=1021,ah=1022,hi=1023,Ui=1026,Vi=1027,Fr=1028,rl=1029,us=1030,ol=1031;var al=1033,vo=33776,Mo=33777,bo=33778,So=33779,ll=35840,cl=35841,hl=35842,ul=35843,fl=36196,dl=37492,pl=37496,ml=37488,gl=37489,wo=37490,xl=37491,_l=37808,yl=37809,vl=37810,Ml=37811,bl=37812,Sl=37813,wl=37814,Tl=37815,Al=37816,El=37817,Cl=37818,Rl=37819,Il=37820,Pl=37821,Ll=36492,Dl=36494,Nl=36495,Ul=36283,Fl=36284,To=36285,Ol=36286;var $r=2300,Ia=2301,va=2302,Nc=2303,Uc=2400,Fc=2401,Oc=2402;var Ff=3200;var zl=0,Of=1,Hi="",Tn="srgb",jr="srgb-linear",Qr="linear",Tt="srgb";var Ma=7680;var zf=519,Bf=512,kf=513,Gf=514,lh=515,Vf=516,Hf=517,ch=518,hh=519,Wf=35044;var uh="300 es",Jn=2e3,gr=2001;function Up(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Fp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function xr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Xf(){let i=xr("canvas");return i.style.display="block",i}var Ou={},_r=null;function fh(...i){let e="THREE."+i.shift();_r?_r("log",e,...i):console.log(e,...i)}function qf(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Je(...i){i=qf(i);let e="THREE."+i.shift();if(_r)_r("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function $e(...i){i=qf(i);let e="THREE."+i.shift();if(_r)_r("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Kr(...i){let e=i.join(" ");e in Ou||(Ou[e]=!0,Je(...i))}function Yf(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Zf={[Sa]:Sa,[Ta]:Ca,[Aa]:Aa,[pr]:Ea,[wa]:wa,[Ca]:Ta,[Ra]:Ra,[Ea]:pr},mi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var fc=Math.PI/180,Pa=180/Math.PI;function Ao(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Sn[i&255]+Sn[i>>8&255]+Sn[i>>16&255]+Sn[i>>24&255]+"-"+Sn[e&255]+Sn[e>>8&255]+"-"+Sn[e>>16&15|64]+Sn[e>>24&255]+"-"+Sn[t&63|128]+Sn[t>>8&255]+"-"+Sn[t>>16&255]+Sn[t>>24&255]+Sn[n&255]+Sn[n>>8&255]+Sn[n>>16&255]+Sn[n>>24&255]).toLowerCase()}function mt(i,e,t){return Math.max(e,Math.min(t,i))}function Op(i,e){return(i%e+e)%e}function dc(i,e,t){return(1-t)*i+t*e}function Jf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function dh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function zp(i,e){if(e.constructor===Float32Array)return i;let t=dh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Bp(i,e){if(e.constructor===Float32Array)return i;let t=dh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var _h=class _h{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(mt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};_h.prototype.isVector2=!0;var it=_h,gi=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],u=n[s+2],d=n[s+3],h=r[o+0],m=r[o+1],g=r[o+2],M=r[o+3];if(d!==M||c!==h||l!==m||u!==g){let f=c*h+l*m+u*g+d*M;f<0&&(h=-h,m=-m,g=-g,M=-M,f=-f);let p=1-a;if(f<.9995){let x=Math.acos(f),y=Math.sin(x);p=Math.sin(p*x)/y,a=Math.sin(a*x)/y,c=c*p+h*a,l=l*p+m*a,u=u*p+g*a,d=d*p+M*a}else{c=c*p+h*a,l=l*p+m*a,u=u*p+g*a,d=d*p+M*a;let x=1/Math.sqrt(c*c+l*l+u*u+d*d);c*=x,l*=x,u*=x,d*=x}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],u=n[s+3],d=r[o],h=r[o+1],m=r[o+2],g=r[o+3];return e[t]=a*g+u*d+c*m-l*h,e[t+1]=c*g+u*h+l*d-a*m,e[t+2]=l*g+u*m+a*h-c*d,e[t+3]=u*g-a*d-c*h-l*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(s/2),d=a(r/2),h=c(n/2),m=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=h*u*d+l*m*g,this._y=l*m*d-h*u*g,this._z=l*u*g+h*m*d,this._w=l*u*d-h*m*g;break;case"YXZ":this._x=h*u*d+l*m*g,this._y=l*m*d-h*u*g,this._z=l*u*g-h*m*d,this._w=l*u*d+h*m*g;break;case"ZXY":this._x=h*u*d-l*m*g,this._y=l*m*d+h*u*g,this._z=l*u*g+h*m*d,this._w=l*u*d-h*m*g;break;case"ZYX":this._x=h*u*d-l*m*g,this._y=l*m*d+h*u*g,this._z=l*u*g-h*m*d,this._w=l*u*d+h*m*g;break;case"YZX":this._x=h*u*d+l*m*g,this._y=l*m*d+h*u*g,this._z=l*u*g-h*m*d,this._w=l*u*d-h*m*g;break;case"XZY":this._x=h*u*d-l*m*g,this._y=l*m*d-h*u*g,this._z=l*u*g+h*m*d,this._w=l*u*d+h*m*g;break;default:Je("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],d=t[10],h=n+a+d;if(h>0){let m=.5/Math.sqrt(h+1);this._w=.25/m,this._x=(u-c)*m,this._y=(r-l)*m,this._z=(o-s)*m}else if(n>a&&n>d){let m=2*Math.sqrt(1+n-a-d);this._w=(u-c)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+l)/m}else if(a>d){let m=2*Math.sqrt(1+a-n-d);this._w=(r-l)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(c+u)/m}else{let m=2*Math.sqrt(1+d-n-a);this._w=(o-s)/m,this._x=(r+l)/m,this._y=(c+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(mt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-s*a,this._w=o*u-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let c=1-t;if(a<.9995){let l=Math.acos(a),u=Math.sin(l);c=Math.sin(c*l)/u,t=Math.sin(t*l)/u,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},yh=class yh{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(zu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(zu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),u=2*(a*t-r*s),d=2*(r*n-o*t);return this.x=t+c*l+o*d-a*u,this.y=n+c*u+a*l-r*d,this.z=s+c*d+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this.z=mt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this.z=mt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return pc.copy(this).projectOnVector(e),this.sub(pc)}reflect(e){return this.sub(pc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(mt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};yh.prototype.isVector3=!0;var X=yh,pc=new X,zu=new gi,vh=class vh{constructor(e,t,n,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],d=n[7],h=n[2],m=n[5],g=n[8],M=s[0],f=s[3],p=s[6],x=s[1],y=s[4],v=s[7],S=s[2],w=s[5],_=s[8];return r[0]=o*M+a*x+c*S,r[3]=o*f+a*y+c*w,r[6]=o*p+a*v+c*_,r[1]=l*M+u*x+d*S,r[4]=l*f+u*y+d*w,r[7]=l*p+u*v+d*_,r[2]=h*M+m*x+g*S,r[5]=h*f+m*y+g*w,r[8]=h*p+m*v+g*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*r*u+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],d=u*o-a*l,h=a*c-u*r,m=l*r-o*c,g=t*d+n*h+s*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/g;return e[0]=d*M,e[1]=(s*l-u*n)*M,e[2]=(a*n-s*o)*M,e[3]=h*M,e[4]=(u*t-s*c)*M,e[5]=(s*r-a*t)*M,e[6]=m*M,e[7]=(n*c-l*t)*M,e[8]=(o*t-n*r)*M,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return Kr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(mc.makeScale(e,t)),this}rotate(e){return Kr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(mc.makeRotation(-e)),this}translate(e,t){return Kr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(mc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};vh.prototype.isMatrix3=!0;var je=vh,mc=new je,Bu=new je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ku=new je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function kp(){let i={enabled:!0,workingColorSpace:jr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Tt&&(s.r=Ni(s.r),s.g=Ni(s.g),s.b=Ni(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Tt&&(s.r=dr(s.r),s.g=dr(s.g),s.b=dr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Hi?Qr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[jr]:{primaries:e,whitePoint:n,transfer:Qr,toXYZ:Bu,fromXYZ:ku,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Tn},outputColorSpaceConfig:{drawingBufferColorSpace:Tn}},[Tn]:{primaries:e,whitePoint:n,transfer:Tt,toXYZ:Bu,fromXYZ:ku,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Tn}}}),i}var dt=kp();function Ni(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function dr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var js,La=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{js===void 0&&(js=xr("canvas")),js.width=e.width,js.height=e.height;let s=js.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=js}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=xr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ni(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ni(t[n]/255)*255):t[n]=Ni(t[n]);return{data:t,width:e.width,height:e.height}}else return Je("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Gp=0,yr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Gp++}),this.uuid=Ao(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(gc(s[o].image)):r.push(gc(s[o]))}else r=gc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function gc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?La.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Je("Texture: Unable to serialize Texture."),{})}var Vp=0,xc=new X,An=class i extends mi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=pi,s=pi,r=gn,o=Gi,a=hi,c=Bn,l=i.DEFAULT_ANISOTROPY,u=Hi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Vp++}),this.uuid=Ao(),this.name="",this.source=new yr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new it(0,0),this.repeat=new it(1,1),this.center=new it(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new je,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(xc).x}get height(){return this.source.getSize(xc).y}get depth(){return this.source.getSize(xc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Je(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Je(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==th)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ss:e.x=e.x-Math.floor(e.x);break;case pi:e.x=e.x<0?0:1;break;case mr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ss:e.y=e.y-Math.floor(e.y);break;case pi:e.y=e.y<0?0:1;break;case mr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};An.DEFAULT_IMAGE=null;An.DEFAULT_MAPPING=th;An.DEFAULT_ANISOTROPY=1;var Mh=class Mh{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],u=c[4],d=c[8],h=c[1],m=c[5],g=c[9],M=c[2],f=c[6],p=c[10];if(Math.abs(u-h)<.01&&Math.abs(d-M)<.01&&Math.abs(g-f)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+M)<.1&&Math.abs(g+f)<.1&&Math.abs(l+m+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(l+1)/2,v=(m+1)/2,S=(p+1)/2,w=(u+h)/4,_=(d+M)/4,b=(g+f)/4;return y>v&&y>S?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=w/n,r=_/n):v>S?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=w/s,r=b/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=_/r,s=b/r),this.set(n,s,r,t),this}let x=Math.sqrt((f-g)*(f-g)+(d-M)*(d-M)+(h-u)*(h-u));return Math.abs(x)<.001&&(x=1),this.x=(f-g)/x,this.y=(d-M)/x,this.z=(h-u)/x,this.w=Math.acos((l+m+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this.z=mt(this.z,e.z,t.z),this.w=mt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this.z=mt(this.z,e,t),this.w=mt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Mh.prototype.isVector4=!0;var Ot=Mh,Da=class extends mi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ot(0,0,e,t),this.scissorTest=!1,this.viewport=new Ot(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new An({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:gn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new yr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ln=class extends Da{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},eo=class extends An{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Na=class extends An{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var $a=class $a{constructor(e,t,n,s,r,o,a,c,l,u,d,h,m,g,M,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,u,d,h,m,g,M,f)}set(e,t,n,s,r,o,a,c,l,u,d,h,m,g,M,f){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=u,p[10]=d,p[14]=h,p[3]=m,p[7]=g,p[11]=M,p[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new $a().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Qs.setFromMatrixColumn(e,0).length(),r=1/Qs.setFromMatrixColumn(e,1).length(),o=1/Qs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let h=o*u,m=o*d,g=a*u,M=a*d;t[0]=c*u,t[4]=-c*d,t[8]=l,t[1]=m+g*l,t[5]=h-M*l,t[9]=-a*c,t[2]=M-h*l,t[6]=g+m*l,t[10]=o*c}else if(e.order==="YXZ"){let h=c*u,m=c*d,g=l*u,M=l*d;t[0]=h+M*a,t[4]=g*a-m,t[8]=o*l,t[1]=o*d,t[5]=o*u,t[9]=-a,t[2]=m*a-g,t[6]=M+h*a,t[10]=o*c}else if(e.order==="ZXY"){let h=c*u,m=c*d,g=l*u,M=l*d;t[0]=h-M*a,t[4]=-o*d,t[8]=g+m*a,t[1]=m+g*a,t[5]=o*u,t[9]=M-h*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let h=o*u,m=o*d,g=a*u,M=a*d;t[0]=c*u,t[4]=g*l-m,t[8]=h*l+M,t[1]=c*d,t[5]=M*l+h,t[9]=m*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let h=o*c,m=o*l,g=a*c,M=a*l;t[0]=c*u,t[4]=M-h*d,t[8]=g*d+m,t[1]=d,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=m*d+g,t[10]=h-M*d}else if(e.order==="XZY"){let h=o*c,m=o*l,g=a*c,M=a*l;t[0]=c*u,t[4]=-d,t[8]=l*u,t[1]=h*d+M,t[5]=o*u,t[9]=m*d-g,t[2]=g*d-m,t[6]=a*u,t[10]=M*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Hp,e,Wp)}lookAt(e,t,n){let s=this.elements;return Vn.subVectors(e,t),Vn.lengthSq()===0&&(Vn.z=1),Vn.normalize(),ji.crossVectors(n,Vn),ji.lengthSq()===0&&(Math.abs(n.z)===1?Vn.x+=1e-4:Vn.z+=1e-4,Vn.normalize(),ji.crossVectors(n,Vn)),ji.normalize(),$o.crossVectors(Vn,ji),s[0]=ji.x,s[4]=$o.x,s[8]=Vn.x,s[1]=ji.y,s[5]=$o.y,s[9]=Vn.y,s[2]=ji.z,s[6]=$o.z,s[10]=Vn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],d=n[5],h=n[9],m=n[13],g=n[2],M=n[6],f=n[10],p=n[14],x=n[3],y=n[7],v=n[11],S=n[15],w=s[0],_=s[4],b=s[8],I=s[12],E=s[1],F=s[5],N=s[9],L=s[13],R=s[2],U=s[6],V=s[10],G=s[14],P=s[3],D=s[7],$=s[11],oe=s[15];return r[0]=o*w+a*E+c*R+l*P,r[4]=o*_+a*F+c*U+l*D,r[8]=o*b+a*N+c*V+l*$,r[12]=o*I+a*L+c*G+l*oe,r[1]=u*w+d*E+h*R+m*P,r[5]=u*_+d*F+h*U+m*D,r[9]=u*b+d*N+h*V+m*$,r[13]=u*I+d*L+h*G+m*oe,r[2]=g*w+M*E+f*R+p*P,r[6]=g*_+M*F+f*U+p*D,r[10]=g*b+M*N+f*V+p*$,r[14]=g*I+M*L+f*G+p*oe,r[3]=x*w+y*E+v*R+S*P,r[7]=x*_+y*F+v*U+S*D,r[11]=x*b+y*N+v*V+S*$,r[15]=x*I+y*L+v*G+S*oe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],d=e[6],h=e[10],m=e[14],g=e[3],M=e[7],f=e[11],p=e[15],x=c*m-l*h,y=a*m-l*d,v=a*h-c*d,S=o*m-l*u,w=o*h-c*u,_=o*d-a*u;return t*(M*x-f*y+p*v)-n*(g*x-f*S+p*w)+s*(g*y-M*S+p*_)-r*(g*v-M*w+f*_)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],c=e[2],l=e[6],u=e[10];return t*(o*u-a*l)-n*(r*u-a*c)+s*(r*l-o*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],d=e[9],h=e[10],m=e[11],g=e[12],M=e[13],f=e[14],p=e[15],x=t*a-n*o,y=t*c-s*o,v=t*l-r*o,S=n*c-s*a,w=n*l-r*a,_=s*l-r*c,b=u*M-d*g,I=u*f-h*g,E=u*p-m*g,F=d*f-h*M,N=d*p-m*M,L=h*p-m*f,R=x*L-y*N+v*F+S*E-w*I+_*b;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/R;return e[0]=(a*L-c*N+l*F)*U,e[1]=(s*N-n*L-r*F)*U,e[2]=(M*_-f*w+p*S)*U,e[3]=(h*w-d*_-m*S)*U,e[4]=(c*E-o*L-l*I)*U,e[5]=(t*L-s*E+r*I)*U,e[6]=(f*v-g*_-p*y)*U,e[7]=(u*_-h*v+m*y)*U,e[8]=(o*N-a*E+l*b)*U,e[9]=(n*E-t*N-r*b)*U,e[10]=(g*w-M*v+p*x)*U,e[11]=(d*v-u*w-m*x)*U,e[12]=(a*I-o*F-c*b)*U,e[13]=(t*F-n*I+s*b)*U,e[14]=(M*y-g*S-f*x)*U,e[15]=(u*S-d*y+h*x)*U,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+n,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,d=a+a,h=r*l,m=r*u,g=r*d,M=o*u,f=o*d,p=a*d,x=c*l,y=c*u,v=c*d,S=n.x,w=n.y,_=n.z;return s[0]=(1-(M+p))*S,s[1]=(m+v)*S,s[2]=(g-y)*S,s[3]=0,s[4]=(m-v)*w,s[5]=(1-(h+p))*w,s[6]=(f+x)*w,s[7]=0,s[8]=(g+y)*_,s[9]=(f-x)*_,s[10]=(1-(h+M))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Qs.set(s[0],s[1],s[2]).length(),a=Qs.set(s[4],s[5],s[6]).length(),c=Qs.set(s[8],s[9],s[10]).length();r<0&&(o=-o),si.copy(this);let l=1/o,u=1/a,d=1/c;return si.elements[0]*=l,si.elements[1]*=l,si.elements[2]*=l,si.elements[4]*=u,si.elements[5]*=u,si.elements[6]*=u,si.elements[8]*=d,si.elements[9]*=d,si.elements[10]*=d,t.setFromRotationMatrix(si),n.x=o,n.y=a,n.z=c,this}makePerspective(e,t,n,s,r,o,a=Jn,c=!1){let l=this.elements,u=2*r/(t-e),d=2*r/(n-s),h=(t+e)/(t-e),m=(n+s)/(n-s),g,M;if(c)g=r/(o-r),M=o*r/(o-r);else if(a===Jn)g=-(o+r)/(o-r),M=-2*o*r/(o-r);else if(a===gr)g=-o/(o-r),M=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=d,l[9]=m,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=M,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Jn,c=!1){let l=this.elements,u=2/(t-e),d=2/(n-s),h=-(t+e)/(t-e),m=-(n+s)/(n-s),g,M;if(c)g=1/(o-r),M=o/(o-r);else if(a===Jn)g=-2/(o-r),M=-(o+r)/(o-r);else if(a===gr)g=-1/(o-r),M=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=d,l[9]=0,l[13]=m,l[2]=0,l[6]=0,l[10]=g,l[14]=M,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};$a.prototype.isMatrix4=!0;var It=$a,Qs=new X,si=new It,Hp=new X(0,0,0),Wp=new X(1,1,1),ji=new X,$o=new X,Vn=new X,Gu=new It,Vu=new gi,Fi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],d=s[2],h=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(mt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-mt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(mt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-mt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(mt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-mt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,m),this._y=0);break;default:Je("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Gu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Gu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Vu.setFromEuler(this),this.setFromQuaternion(Vu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Fi.DEFAULT_ORDER="XYZ";var to=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Xp=0,Hu=new X,er=new gi,Ci=new It,jo=new X,Wr=new X,qp=new X,Yp=new gi,Wu=new X(1,0,0),Xu=new X(0,1,0),qu=new X(0,0,1),Yu={type:"added"},Zp={type:"removed"},tr={type:"childadded",child:null},_c={type:"childremoved",child:null},jt=class i extends mi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Xp++}),this.uuid=Ao(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new X,t=new Fi,n=new gi,s=new X(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new It},normalMatrix:{value:new je}}),this.matrix=new It,this.matrixWorld=new It,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new to,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return er.setFromAxisAngle(e,t),this.quaternion.multiply(er),this}rotateOnWorldAxis(e,t){return er.setFromAxisAngle(e,t),this.quaternion.premultiply(er),this}rotateX(e){return this.rotateOnAxis(Wu,e)}rotateY(e){return this.rotateOnAxis(Xu,e)}rotateZ(e){return this.rotateOnAxis(qu,e)}translateOnAxis(e,t){return Hu.copy(e).applyQuaternion(this.quaternion),this.position.add(Hu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Wu,e)}translateY(e){return this.translateOnAxis(Xu,e)}translateZ(e){return this.translateOnAxis(qu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ci.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?jo.copy(e):jo.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Wr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ci.lookAt(Wr,jo,this.up):Ci.lookAt(jo,Wr,this.up),this.quaternion.setFromRotationMatrix(Ci),s&&(Ci.extractRotation(s.matrixWorld),er.setFromRotationMatrix(Ci),this.quaternion.premultiply(er.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?($e("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Yu),tr.child=e,this.dispatchEvent(tr),tr.child=null):$e("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Zp),_c.child=e,this.dispatchEvent(_c),_c.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ci.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ci.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ci),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Yu),tr.child=e,this.dispatchEvent(tr),tr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wr,e,qp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wr,Yp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let d=c[l];r(e.shapes,d)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),d=o(e.shapes),h=o(e.skeletons),m=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),m.length>0&&(n.animations=m),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};jt.DEFAULT_UP=new X(0,1,0);jt.DEFAULT_MATRIX_AUTO_UPDATE=!0;jt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Di=class extends jt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Jp={type:"move"},vr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Di,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Di,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Di,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let M of e.hand.values()){let f=t.getJointPose(M,n),p=this._getHandJoint(l,M);f!==null&&(p.matrix.fromArray(f.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=f.radius),p.visible=f!==null}let u=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],h=u.position.distanceTo(d.position),m=.02,g=.005;l.inputState.pinching&&h>m+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=m-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Jp)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Di;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Kf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qi={h:0,s:0,l:0},Qo={h:0,s:0,l:0};function yc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ke=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Tn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,dt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=dt.workingColorSpace){return this.r=e,this.g=t,this.b=n,dt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=dt.workingColorSpace){if(e=Op(e,1),t=mt(t,0,1),n=mt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=yc(o,r,e+1/3),this.g=yc(o,r,e),this.b=yc(o,r,e-1/3)}return dt.colorSpaceToWorking(this,s),this}setStyle(e,t=Tn){function n(r){r!==void 0&&parseFloat(r)<1&&Je("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Je("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Je("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Tn){let n=Kf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Je("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ni(e.r),this.g=Ni(e.g),this.b=Ni(e.b),this}copyLinearToSRGB(e){return this.r=dr(e.r),this.g=dr(e.g),this.b=dr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Tn){return dt.workingToColorSpace(wn.copy(this),e),Math.round(mt(wn.r*255,0,255))*65536+Math.round(mt(wn.g*255,0,255))*256+Math.round(mt(wn.b*255,0,255))}getHexString(e=Tn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=dt.workingColorSpace){dt.workingToColorSpace(wn.copy(this),t);let n=wn.r,s=wn.g,r=wn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let d=o-a;switch(l=u<=.5?d/(o+a):d/(2-o-a),o){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=dt.workingColorSpace){return dt.workingToColorSpace(wn.copy(this),t),e.r=wn.r,e.g=wn.g,e.b=wn.b,e}getStyle(e=Tn){dt.workingToColorSpace(wn.copy(this),e);let t=wn.r,n=wn.g,s=wn.b;return e!==Tn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Qi),this.setHSL(Qi.h+e,Qi.s+t,Qi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Qi),e.getHSL(Qo);let n=dc(Qi.h,Qo.h,t),s=dc(Qi.s,Qo.s,t),r=dc(Qi.l,Qo.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},wn=new Ke;Ke.NAMES=Kf;var no=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ke(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Mr=class extends jt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Fi,this.environmentIntensity=1,this.environmentRotation=new Fi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ri=new X,Ri=new X,vc=new X,Ii=new X,nr=new X,ir=new X,Zu=new X,Mc=new X,bc=new X,Sc=new X,wc=new Ot,Tc=new Ot,Ac=new Ot,is=class i{constructor(e=new X,t=new X,n=new X){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ri.subVectors(e,t),s.cross(ri);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ri.subVectors(s,t),Ri.subVectors(n,t),vc.subVectors(e,t);let o=ri.dot(ri),a=ri.dot(Ri),c=ri.dot(vc),l=Ri.dot(Ri),u=Ri.dot(vc),d=o*l-a*a;if(d===0)return r.set(0,0,0),null;let h=1/d,m=(l*c-a*u)*h,g=(o*u-a*c)*h;return r.set(1-m-g,g,m)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ii)===null?!1:Ii.x>=0&&Ii.y>=0&&Ii.x+Ii.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,Ii)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ii.x),c.addScaledVector(o,Ii.y),c.addScaledVector(a,Ii.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return wc.setScalar(0),Tc.setScalar(0),Ac.setScalar(0),wc.fromBufferAttribute(e,t),Tc.fromBufferAttribute(e,n),Ac.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(wc,r.x),o.addScaledVector(Tc,r.y),o.addScaledVector(Ac,r.z),o}static isFrontFacing(e,t,n,s){return ri.subVectors(n,t),Ri.subVectors(e,t),ri.cross(Ri).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ri.subVectors(this.c,this.b),Ri.subVectors(this.a,this.b),ri.cross(Ri).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;nr.subVectors(s,n),ir.subVectors(r,n),Mc.subVectors(e,n);let c=nr.dot(Mc),l=ir.dot(Mc);if(c<=0&&l<=0)return t.copy(n);bc.subVectors(e,s);let u=nr.dot(bc),d=ir.dot(bc);if(u>=0&&d<=u)return t.copy(s);let h=c*d-u*l;if(h<=0&&c>=0&&u<=0&&c-u>0)return o=c/(c-u),t.copy(n).addScaledVector(nr,o);Sc.subVectors(e,r);let m=nr.dot(Sc),g=ir.dot(Sc);if(g>=0&&m<=g)return t.copy(r);let M=m*l-c*g;if(M<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(ir,a);let f=u*g-m*d;if(f<=0&&d-u>=0&&m-g>=0)return Zu.subVectors(r,s),a=(d-u)/(d-u+(m-g)),t.copy(s).addScaledVector(Zu,a);let p=1/(f+M+h);return o=M*p,a=h*p,t.copy(n).addScaledVector(nr,o).addScaledVector(ir,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},xi=class{constructor(e=new X(1/0,1/0,1/0),t=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(oi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(oi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=oi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,oi):oi.fromBufferAttribute(r,o),oi.applyMatrix4(e.matrixWorld),this.expandByPoint(oi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ea.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ea.copy(n.boundingBox)),ea.applyMatrix4(e.matrixWorld),this.union(ea)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,oi),oi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Xr),ta.subVectors(this.max,Xr),sr.subVectors(e.a,Xr),rr.subVectors(e.b,Xr),or.subVectors(e.c,Xr),es.subVectors(rr,sr),ts.subVectors(or,rr),Ts.subVectors(sr,or);let t=[0,-es.z,es.y,0,-ts.z,ts.y,0,-Ts.z,Ts.y,es.z,0,-es.x,ts.z,0,-ts.x,Ts.z,0,-Ts.x,-es.y,es.x,0,-ts.y,ts.x,0,-Ts.y,Ts.x,0];return!Ec(t,sr,rr,or,ta)||(t=[1,0,0,0,1,0,0,0,1],!Ec(t,sr,rr,or,ta))?!1:(na.crossVectors(es,ts),t=[na.x,na.y,na.z],Ec(t,sr,rr,or,ta))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,oi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(oi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Pi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Pi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Pi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Pi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Pi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Pi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Pi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Pi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Pi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Pi=[new X,new X,new X,new X,new X,new X,new X,new X],oi=new X,ea=new xi,sr=new X,rr=new X,or=new X,es=new X,ts=new X,Ts=new X,Xr=new X,ta=new X,na=new X,As=new X;function Ec(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){As.fromArray(i,r);let a=s.x*Math.abs(As.x)+s.y*Math.abs(As.y)+s.z*Math.abs(As.z),c=e.dot(As),l=t.dot(As),u=n.dot(As);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var $t=new X,ia=new it,Kp=0,tn=class extends mi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Kp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Wf,this.updateRanges=[],this.gpuType=$n,this.version=0,this._normalizationScale=e!==void 0?dh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ia.fromBufferAttribute(this,t),ia.applyMatrix3(e),this.setXY(t,ia.x,ia.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix3(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix4(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyNormalMatrix(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.transformDirection(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):zp(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Bp(e,this.array)}};var io=class extends tn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var so=class extends tn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var gt=class extends tn{constructor(e,t,n){super(new Float32Array(e),t,n)}},$p=new xi,qr=new X,Cc=new X,Oi=class{constructor(e=new X,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):$p.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;qr.subVectors(e,this.center);let t=qr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(qr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Cc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(qr.copy(e.center).add(Cc)),this.expandByPoint(qr.copy(e.center).sub(Cc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},jp=0,Zn=new It,Rc=new jt,ar=new X,Hn=new xi,Yr=new xi,fn=new X,Ht=class i extends mi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:jp++}),this.uuid=Ao(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Up(e)?so:io)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new je().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Zn.makeRotationFromQuaternion(e),this.applyMatrix4(Zn),this}rotateX(e){return Zn.makeRotationX(e),this.applyMatrix4(Zn),this}rotateY(e){return Zn.makeRotationY(e),this.applyMatrix4(Zn),this}rotateZ(e){return Zn.makeRotationZ(e),this.applyMatrix4(Zn),this}translate(e,t,n){return Zn.makeTranslation(e,t,n),this.applyMatrix4(Zn),this}scale(e,t,n){return Zn.makeScale(e,t,n),this.applyMatrix4(Zn),this}lookAt(e){return Rc.lookAt(e),Rc.updateMatrix(),this.applyMatrix4(Rc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ar).negate(),this.translate(ar.x,ar.y,ar.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new gt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Je("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){$e("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Hn.setFromBufferAttribute(r),this.morphTargetsRelative?(fn.addVectors(this.boundingBox.min,Hn.min),this.boundingBox.expandByPoint(fn),fn.addVectors(this.boundingBox.max,Hn.max),this.boundingBox.expandByPoint(fn)):(this.boundingBox.expandByPoint(Hn.min),this.boundingBox.expandByPoint(Hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&$e('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Oi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){$e("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(e){let n=this.boundingSphere.center;if(Hn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Yr.setFromBufferAttribute(a),this.morphTargetsRelative?(fn.addVectors(Hn.min,Yr.min),Hn.expandByPoint(fn),fn.addVectors(Hn.max,Yr.max),Hn.expandByPoint(fn)):(Hn.expandByPoint(Yr.min),Hn.expandByPoint(Yr.max))}Hn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)fn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(fn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)fn.fromBufferAttribute(a,l),c&&(ar.fromBufferAttribute(e,l),fn.add(ar)),s=Math.max(s,n.distanceToSquared(fn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&$e('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){$e("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new tn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(n.count);for(let I=0;I<n.count;I++)a[I]=new X,c[I]=new X;let u=new X,d=new X,h=new X,m=new it,g=new it,M=new it,f=new X,p=new X;function x(I,E,F){l[I]=l[E]=l[F]=1,u.fromBufferAttribute(n,I),d.fromBufferAttribute(n,E),h.fromBufferAttribute(n,F),m.fromBufferAttribute(r,I),g.fromBufferAttribute(r,E),M.fromBufferAttribute(r,F),d.sub(u),h.sub(u),g.sub(m),M.sub(m);let N=1/(g.x*M.y-M.x*g.y);isFinite(N)&&(f.copy(d).multiplyScalar(M.y).addScaledVector(h,-g.y).multiplyScalar(N),p.copy(h).multiplyScalar(g.x).addScaledVector(d,-M.x).multiplyScalar(N),a[I].add(f),a[E].add(f),a[F].add(f),c[I].add(p),c[E].add(p),c[F].add(p))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let I=0,E=y.length;I<E;++I){let F=y[I],N=F.start,L=F.count;for(let R=N,U=N+L;R<U;R+=3)x(e.getX(R+0),e.getX(R+1),e.getX(R+2))}let v=new X,S=new X,w=new X,_=new X;function b(I){w.fromBufferAttribute(s,I),_.copy(w);let E=a[I];v.copy(E),v.sub(w.multiplyScalar(w.dot(E))).normalize(),S.crossVectors(_,E);let N=S.dot(c[I])<0?-1:1;o.setXYZW(I,v.x,v.y,v.z,N)}for(let I=0,E=n.count;I<E;++I)l[I]&&b(I);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new tn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,m=n.count;h<m;h++)n.setXYZ(h,0,0,0);let s=new X,r=new X,o=new X,a=new X,c=new X,l=new X,u=new X,d=new X;if(e)for(let h=0,m=e.count;h<m;h+=3){let g=e.getX(h+0),M=e.getX(h+1),f=e.getX(h+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,M),o.fromBufferAttribute(t,f),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,M),l.fromBufferAttribute(n,f),a.add(u),c.add(u),l.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(M,c.x,c.y,c.z),n.setXYZ(f,l.x,l.y,l.z)}else for(let h=0,m=t.count;h<m;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)fn.fromBufferAttribute(e,t),fn.normalize(),e.setXYZ(t,fn.x,fn.y,fn.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,d=a.normalized,h=new l.constructor(c.length*u),m=0,g=0;for(let M=0,f=c.length;M<f;M++){a.isInterleavedBufferAttribute?m=c[M]*a.data.stride+a.offset:m=c[M]*u;for(let p=0;p<u;p++)h[g++]=l[m++]}return new tn(h,u,d)}if(this.index===null)return Je("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,d=l.length;u<d;u++){let h=l[u],m=e(h,n);c.push(m)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let d=0,h=l.length;d<h;d++){let m=l[d];u.push(m.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],d=r[l];for(let h=0,m=d.length;h<m;h++)u.push(d[h].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Ic=new X,Qp=new X,em=new je,ai=class{constructor(e=new X(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Ic.subVectors(n,t).cross(Qp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Ic),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||em.getNormalMatrix(e),s=this.coplanarPoint(Ic).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},tm=0,zi=class extends mi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:tm++}),this.uuid=Ao(),this.name="",this.type="Material",this.blending=Dr,this.side=hs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=qc,this.blendDst=Yc,this.blendEquation=Fs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ke(0,0,0),this.blendAlpha=0,this.depthFunc=pr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=zf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ma,this.stencilZFail=Ma,this.stencilZPass=Ma,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Je(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Je(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ke().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new ai().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new it().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new it().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Li=new X,Pc=new X,sa=new X,ra=new X,ro=class{constructor(e=new X,t=new X(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Li)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Li.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Li.copy(this.origin).addScaledVector(this.direction,t),Li.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Pc.copy(e).add(t).multiplyScalar(.5),sa.copy(t).sub(e).normalize(),ra.copy(this.origin).sub(Pc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(sa),a=ra.dot(this.direction),c=-ra.dot(sa),l=ra.lengthSq(),u=Math.abs(1-o*o),d,h,m,g;if(u>0)if(d=o*c-a,h=o*a-c,g=r*u,d>=0)if(h>=-g)if(h<=g){let M=1/u;d*=M,h*=M,m=d*(d+o*h+2*a)+h*(o*d+h+2*c)+l}else h=r,d=Math.max(0,-(o*h+a)),m=-d*d+h*(h+2*c)+l;else h=-r,d=Math.max(0,-(o*h+a)),m=-d*d+h*(h+2*c)+l;else h<=-g?(d=Math.max(0,-(-o*r+a)),h=d>0?-r:Math.min(Math.max(-r,-c),r),m=-d*d+h*(h+2*c)+l):h<=g?(d=0,h=Math.min(Math.max(-r,-c),r),m=h*(h+2*c)+l):(d=Math.max(0,-(o*r+a)),h=d>0?r:Math.min(Math.max(-r,-c),r),m=-d*d+h*(h+2*c)+l);else h=o>0?-r:r,d=Math.max(0,-(o*h+a)),m=-d*d+h*(h+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Pc).addScaledVector(sa,h),m}intersectSphere(e,t){if(e.radius<0)return null;Li.subVectors(e.center,this.origin);let n=Li.dot(this.direction),s=Li.dot(Li)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return l>=0?(n=(e.min.x-h.x)*l,s=(e.max.x-h.x)*l):(n=(e.max.x-h.x)*l,s=(e.min.x-h.x)*l),u>=0?(r=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(e.min.z-h.z)*d,c=(e.max.z-h.z)*d):(a=(e.max.z-h.z)*d,c=(e.min.z-h.z)*d),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Li)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,u=a.z,d=e.x-o.x,h=e.y-o.y,m=e.z-o.z,g=t.x-o.x,M=t.y-o.y,f=t.z-o.z,p=n.x-o.x,x=n.y-o.y,y=n.z-o.z,v=Math.abs(c),S=Math.abs(l),w=Math.abs(u),_,b,I,E,F,N,L,R,U,V,G,P;if(v>=S&&v>=w?(I=c,N=d,U=g,P=p,c>=0?(_=l,b=u,E=h,F=m,L=M,R=f,V=x,G=y):(_=u,b=l,E=m,F=h,L=f,R=M,V=y,G=x)):S>=w?(I=l,N=h,U=M,P=x,l>=0?(_=u,b=c,E=m,F=d,L=f,R=g,V=y,G=p):(_=c,b=u,E=d,F=m,L=g,R=f,V=p,G=y)):(I=u,N=m,U=f,P=y,u>=0?(_=c,b=l,E=d,F=h,L=g,R=M,V=p,G=x):(_=l,b=c,E=h,F=d,L=M,R=g,V=x,G=p)),I===0)return null;let D=_/I,$=b/I,oe=1/I,fe=E-D*N,De=F-$*N,ne=L-D*U,ve=R-$*U,Ie=V-D*P,Fe=G-$*P,pe=Ie*ve-Fe*ne,Ze=fe*Fe-De*Ie,Dt=ne*De-ve*fe;if(s){if(pe<0||Ze<0||Dt<0)return null}else if((pe<0||Ze<0||Dt<0)&&(pe>0||Ze>0||Dt>0))return null;let We=pe+Ze+Dt;if(We===0)return null;let te=oe*(pe*N+Ze*U+Dt*P);return(We>0?te<0:te>0)?null:this.at(te/We,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Yt=class extends zi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fi,this.combine=ja,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ju=new It,Es=new ro,oa=new Oi,Ku=new X,aa=new X,la=new X,ca=new X,Lc=new X,ha=new X,$u=new X,ua=new X,Ut=class extends jt{constructor(e=new Ht,t=new Yt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){ha.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],d=r[c];u!==0&&(Lc.fromBufferAttribute(d,e),o?ha.addScaledVector(Lc,u):ha.addScaledVector(Lc.sub(t),u))}t.add(ha)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),oa.copy(n.boundingSphere),oa.applyMatrix4(r),Es.copy(e.ray).recast(e.near),!(oa.containsPoint(Es.origin)===!1&&(Es.intersectSphere(oa,Ku)===null||Es.origin.distanceToSquared(Ku)>(e.far-e.near)**2))&&(Ju.copy(r).invert(),Es.copy(e.ray).applyMatrix4(Ju),!(n.boundingBox!==null&&Es.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Es)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,M=h.length;g<M;g++){let f=h[g],p=o[f.materialIndex],x=Math.max(f.start,m.start),y=Math.min(a.count,Math.min(f.start+f.count,m.start+m.count));for(let v=x,S=y;v<S;v+=3){let w=a.getX(v),_=a.getX(v+1),b=a.getX(v+2);s=fa(this,p,e,n,l,u,d,w,_,b),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let g=Math.max(0,m.start),M=Math.min(a.count,m.start+m.count);for(let f=g,p=M;f<p;f+=3){let x=a.getX(f),y=a.getX(f+1),v=a.getX(f+2);s=fa(this,o,e,n,l,u,d,x,y,v),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,M=h.length;g<M;g++){let f=h[g],p=o[f.materialIndex],x=Math.max(f.start,m.start),y=Math.min(c.count,Math.min(f.start+f.count,m.start+m.count));for(let v=x,S=y;v<S;v+=3){let w=v,_=v+1,b=v+2;s=fa(this,p,e,n,l,u,d,w,_,b),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let g=Math.max(0,m.start),M=Math.min(c.count,m.start+m.count);for(let f=g,p=M;f<p;f+=3){let x=f,y=f+1,v=f+2;s=fa(this,o,e,n,l,u,d,x,y,v),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}}};function nm(i,e,t,n,s,r,o,a){let c;if(e.side===xn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===hs,a),c===null)return null;ua.copy(a),ua.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(ua);return l<t.near||l>t.far?null:{distance:l,point:ua.clone(),object:i}}function fa(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,aa),i.getVertexPosition(c,la),i.getVertexPosition(l,ca);let u=nm(i,e,t,n,aa,la,ca,$u);if(u){let d=new X;is.getBarycoord($u,aa,la,ca,d),s&&(u.uv=is.getInterpolatedAttribute(s,a,c,l,d,new it)),r&&(u.uv1=is.getInterpolatedAttribute(r,a,c,l,d,new it)),o&&(u.normal=is.getInterpolatedAttribute(o,a,c,l,d,new X),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:c,c:l,normal:new X,materialIndex:0};is.getNormal(aa,la,ca,h.normal),u.face=h,u.barycoord=d}return u}var Rs=class extends An{constructor(e=null,t=1,n=1,s,r,o,a,c,l=pn,u=pn,d,h){super(null,o,a,c,l,u,s,r,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var br=class extends tn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},lr=new It,ju=new It,da=[],Qu=new xi,im=new It,Zr=new Ut,Jr=new Oi,Is=class extends Ut{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new br(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,im)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new xi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,lr),Qu.copy(e.boundingBox).applyMatrix4(lr),this.boundingBox.union(Qu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Oi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,lr),Jr.copy(e.boundingSphere).applyMatrix4(lr),this.boundingSphere.union(Jr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Zr.geometry=this.geometry,Zr.material=this.material,Zr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Jr.copy(this.boundingSphere),Jr.applyMatrix4(n),e.ray.intersectsSphere(Jr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,lr),ju.multiplyMatrices(n,lr),Zr.matrixWorld=ju,Zr.raycast(e,da);for(let o=0,a=da.length;o<a;o++){let c=da[o];c.instanceId=r,c.object=this,t.push(c)}da.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new br(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Rs(new Float32Array(s*this.count),s,this.count,Fr,$n));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;return r[c]=a,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Cs=new Oi,sm=new it(.5,.5),pa=new X,rs=class{constructor(e=new ai,t=new ai,n=new ai,s=new ai,r=new ai,o=new ai){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Jn,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],d=r[5],h=r[6],m=r[7],g=r[8],M=r[9],f=r[10],p=r[11],x=r[12],y=r[13],v=r[14],S=r[15];if(s[0].setComponents(l-o,m-u,p-g,S-x).normalize(),s[1].setComponents(l+o,m+u,p+g,S+x).normalize(),s[2].setComponents(l+a,m+d,p+M,S+y).normalize(),s[3].setComponents(l-a,m-d,p-M,S-y).normalize(),n)s[4].setComponents(c,h,f,v).normalize(),s[5].setComponents(l-c,m-h,p-f,S-v).normalize();else if(s[4].setComponents(l-c,m-h,p-f,S-v).normalize(),t===Jn)s[5].setComponents(l+c,m+h,p+f,S+v).normalize();else if(t===gr)s[5].setComponents(c,h,f,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Cs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Cs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Cs)}intersectsSprite(e){Cs.center.set(0,0,0);let t=sm.distanceTo(e.center);return Cs.radius=.7071067811865476+t,Cs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Cs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(pa.x=s.normal.x>0?e.max.x:e.min.x,pa.y=s.normal.y>0?e.max.y:e.min.y,pa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(pa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ef=new It,Ua=class i{constructor(){this.coordinateSystem=Jn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];ef.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new rs),n[s].setFromProjectionMatrix(ef,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new rs),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var os=class extends zi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ke(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},tf=new It,zc=new ro,ma=new Oi,ga=new X,Ps=class extends jt{constructor(e=new Ht,t=new os){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ma.copy(n.boundingSphere),ma.applyMatrix4(s),ma.radius+=r,e.ray.intersectsSphere(ma)===!1)return;tf.copy(s).invert(),zc.copy(e.ray).applyMatrix4(tf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,d=n.attributes.position;if(l!==null){let h=Math.max(0,o.start),m=Math.min(l.count,o.start+o.count);for(let g=h,M=m;g<M;g++){let f=l.getX(g);ga.fromBufferAttribute(d,f),nf(ga,f,c,s,e,t,this)}}else{let h=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let g=h,M=m;g<M;g++)ga.fromBufferAttribute(d,g),nf(ga,g,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function nf(i,e,t,n,s,r,o){let a=zc.distanceSqToPoint(i);if(a<t){let c=new X;zc.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var oo=class extends An{constructor(e=[],t=Os,n,s,r,o,a,c,l,u){super(e,t,n,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Sr=class extends An{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Bi=class extends An{constructor(e,t,n=li,s,r,o,a=pn,c=pn,l,u=Ui,d=1){if(u!==Ui&&u!==Vi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:d};super(h,s,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new yr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ao=class extends Bi{constructor(e,t=li,n=Os,s,r,o=pn,a=pn,c,l=Ui){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,s,r,o,a,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},lo=class extends An{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},_i=class i extends Ht{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],d=[],h=0,m=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new gt(l,3)),this.setAttribute("normal",new gt(u,3)),this.setAttribute("uv",new gt(d,2));function g(M,f,p,x,y,v,S,w,_,b,I){let E=v/_,F=S/b,N=v/2,L=S/2,R=w/2,U=_+1,V=b+1,G=0,P=0,D=new X;for(let $=0;$<V;$++){let oe=$*F-L;for(let fe=0;fe<U;fe++){let De=fe*E-N;D[M]=De*x,D[f]=oe*y,D[p]=R,l.push(D.x,D.y,D.z),D[M]=0,D[f]=0,D[p]=w>0?1:-1,u.push(D.x,D.y,D.z),d.push(fe/_),d.push(1-$/b),G+=1}}for(let $=0;$<b;$++)for(let oe=0;oe<_;oe++){let fe=h+oe+U*$,De=h+oe+U*($+1),ne=h+(oe+1)+U*($+1),ve=h+(oe+1)+U*$;c.push(fe,De,ve),c.push(De,ne,ve),P+=6}a.addGroup(m,P,I),m+=P,h+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var co=class i extends Ht{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new X,u=new it;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let d=0,h=3;d<=t;d++,h+=3){let m=n+d/t*s;l.x=e*Math.cos(m),l.y=e*Math.sin(m),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[h]/e+1)/2,u.y=(o[h+1]/e+1)/2,c.push(u.x,u.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new gt(o,3)),this.setAttribute("normal",new gt(a,3)),this.setAttribute("uv",new gt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Ls=class i extends Ht{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],d=[],h=[],m=[],g=0,M=[],f=n/2,p=0;x(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new gt(d,3)),this.setAttribute("normal",new gt(h,3)),this.setAttribute("uv",new gt(m,2));function x(){let v=new X,S=new X,w=0,_=(t-e)/n;for(let b=0;b<=r;b++){let I=[],E=b/r,F=E*(t-e)+e;for(let N=0;N<=s;N++){let L=N/s,R=L*c+a,U=Math.sin(R),V=Math.cos(R);S.x=F*U,S.y=-E*n+f,S.z=F*V,d.push(S.x,S.y,S.z),v.set(U,_,V).normalize(),h.push(v.x,v.y,v.z),m.push(L,1-E),I.push(g++)}M.push(I)}for(let b=0;b<s;b++)for(let I=0;I<r;I++){let E=M[I][b],F=M[I+1][b],N=M[I+1][b+1],L=M[I][b+1];(e>0||I!==0)&&(u.push(E,F,L),w+=3),(t>0||I!==r-1)&&(u.push(F,N,L),w+=3)}l.addGroup(p,w,0),p+=w}function y(v){let S=g,w=new it,_=new X,b=0,I=v===!0?e:t,E=v===!0?1:-1;for(let N=1;N<=s;N++)d.push(0,f*E,0),h.push(0,E,0),m.push(.5,.5),g++;let F=g;for(let N=0;N<=s;N++){let R=N/s*c+a,U=Math.cos(R),V=Math.sin(R);_.x=I*V,_.y=f*E,_.z=I*U,d.push(_.x,_.y,_.z),h.push(0,E,0),w.x=U*.5+.5,w.y=V*.5*E+.5,m.push(w.x,w.y),g++}for(let N=0;N<s;N++){let L=S+N,R=F+N;v===!0?u.push(R,R+1,L):u.push(R+1,R,L),b+=3}l.addGroup(p,b,v===!0?1:2),p+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ho=class i extends Ls{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Fa=class i extends Ht{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),l(n),u(),this.setAttribute("position",new gt(r,3)),this.setAttribute("normal",new gt(r.slice(),3)),this.setAttribute("uv",new gt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(x){let y=new X,v=new X,S=new X;for(let w=0;w<t.length;w+=3)m(t[w+0],y),m(t[w+1],v),m(t[w+2],S),c(y,v,S,x)}function c(x,y,v,S){let w=S+1,_=[];for(let b=0;b<=w;b++){_[b]=[];let I=x.clone().lerp(v,b/w),E=y.clone().lerp(v,b/w),F=w-b;for(let N=0;N<=F;N++)N===0&&b===w?_[b][N]=I:_[b][N]=I.clone().lerp(E,N/F)}for(let b=0;b<w;b++)for(let I=0;I<2*(w-b)-1;I++){let E=Math.floor(I/2);I%2===0?(h(_[b][E+1]),h(_[b+1][E]),h(_[b][E])):(h(_[b][E+1]),h(_[b+1][E+1]),h(_[b+1][E]))}}function l(x){let y=new X;for(let v=0;v<r.length;v+=3)y.x=r[v+0],y.y=r[v+1],y.z=r[v+2],y.normalize().multiplyScalar(x),r[v+0]=y.x,r[v+1]=y.y,r[v+2]=y.z}function u(){let x=new X;for(let y=0;y<r.length;y+=3){x.x=r[y+0],x.y=r[y+1],x.z=r[y+2];let v=f(x)/2/Math.PI+.5,S=p(x)/Math.PI+.5;o.push(v,1-S)}g(),d()}function d(){for(let x=0;x<o.length;x+=6){let y=o[x+0],v=o[x+2],S=o[x+4],w=Math.max(y,v,S),_=Math.min(y,v,S);w>.9&&_<.1&&(y<.2&&(o[x+0]+=1),v<.2&&(o[x+2]+=1),S<.2&&(o[x+4]+=1))}}function h(x){r.push(x.x,x.y,x.z)}function m(x,y){let v=x*3;y.x=e[v+0],y.y=e[v+1],y.z=e[v+2]}function g(){let x=new X,y=new X,v=new X,S=new X,w=new it,_=new it,b=new it;for(let I=0,E=0;I<r.length;I+=9,E+=6){x.set(r[I+0],r[I+1],r[I+2]),y.set(r[I+3],r[I+4],r[I+5]),v.set(r[I+6],r[I+7],r[I+8]),w.set(o[E+0],o[E+1]),_.set(o[E+2],o[E+3]),b.set(o[E+4],o[E+5]),S.copy(x).add(y).add(v).divideScalar(3);let F=f(S);M(w,E+0,x,F),M(_,E+2,y,F),M(b,E+4,v,F)}}function M(x,y,v,S){S<0&&x.x===1&&(o[y]=x.x-1),v.x===0&&v.z===0&&(o[y]=S/2/Math.PI+.5)}function f(x){return Math.atan2(x.z,-x.x)}function p(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var wr=class i extends Fa{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Kn=class i extends Ht{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,u=c+1,d=e/a,h=t/c,m=[],g=[],M=[],f=[];for(let p=0;p<u;p++){let x=p*h-o;for(let y=0;y<l;y++){let v=y*d-r;g.push(v,-x,0),M.push(0,0,1),f.push(y/a),f.push(1-p/c)}}for(let p=0;p<c;p++)for(let x=0;x<a;x++){let y=x+l*p,v=x+l*(p+1),S=x+1+l*(p+1),w=x+1+l*p;m.push(y,v,w),m.push(v,S,w)}this.setIndex(m),this.setAttribute("position",new gt(g,3)),this.setAttribute("normal",new gt(M,3)),this.setAttribute("uv",new gt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Ds=class i extends Ht{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],u=[],d=e,h=(t-e)/s,m=new X,g=new it;for(let M=0;M<=s;M++){for(let f=0;f<=n;f++){let p=r+f/n*o;m.x=d*Math.cos(p),m.y=d*Math.sin(p),c.push(m.x,m.y,m.z),l.push(0,0,1),g.x=(m.x/t+1)/2,g.y=(m.y/t+1)/2,u.push(g.x,g.y)}d+=h}for(let M=0;M<s;M++){let f=M*(n+1);for(let p=0;p<n;p++){let x=p+f,y=x,v=x+n+1,S=x+n+2,w=x+1;a.push(y,v,w),a.push(v,S,w)}}this.setIndex(a),this.setAttribute("position",new gt(c,3)),this.setAttribute("normal",new gt(l,3)),this.setAttribute("uv",new gt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Tr=class i extends Ht{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,u=[],d=new X,h=new X,m=[],g=[],M=[],f=[];for(let p=0;p<=n;p++){let x=[],y=p/n,v=o+y*a,S=e*Math.cos(v),w=Math.sqrt(e*e-S*S),_=0;p===0&&o===0?_=.5/t:p===n&&c===Math.PI&&(_=-.5/t);for(let b=0;b<=t;b++){let I=b/t,E=s+I*r;d.x=-w*Math.cos(E),d.y=S,d.z=w*Math.sin(E),g.push(d.x,d.y,d.z),h.copy(d).normalize(),M.push(h.x,h.y,h.z),f.push(I+_,1-y),x.push(l++)}u.push(x)}for(let p=0;p<n;p++)for(let x=0;x<t;x++){let y=u[p][x+1],v=u[p][x],S=u[p+1][x],w=u[p+1][x+1];(p!==0||o>0)&&m.push(y,v,w),(p!==n-1||c<Math.PI)&&m.push(v,S,w)}this.setIndex(m),this.setAttribute("position",new gt(g,3)),this.setAttribute("normal",new gt(M,3)),this.setAttribute("uv",new gt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ar=class i extends Ht{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let c=[],l=[],u=[],d=[],h=new X,m=new X,g=new X;for(let M=0;M<=n;M++){let f=o+M/n*a;for(let p=0;p<=s;p++){let x=p/s*r;m.x=(e+t*Math.cos(f))*Math.cos(x),m.y=(e+t*Math.cos(f))*Math.sin(x),m.z=t*Math.sin(f),l.push(m.x,m.y,m.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),g.subVectors(m,h).normalize(),u.push(g.x,g.y,g.z),d.push(p/s),d.push(M/n)}}for(let M=1;M<=n;M++)for(let f=1;f<=s;f++){let p=(s+1)*M+f-1,x=(s+1)*(M-1)+f-1,y=(s+1)*(M-1)+f,v=(s+1)*M+f;c.push(p,x,v),c.push(x,y,v)}this.setIndex(c),this.setAttribute("position",new gt(l,3)),this.setAttribute("normal",new gt(u,3)),this.setAttribute("uv",new gt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function Bs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(sf(s))s.isRenderTargetTexture?(Je("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(sf(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function En(i){let e={};for(let t=0;t<i.length;t++){let n=Bs(i[t]);for(let s in n)e[s]=n[s]}return e}function sf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function rm(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function ph(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:dt.workingColorSpace}var $f={clone:Bs,merge:En},om=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,am=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,zn=class extends zi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=om,this.fragmentShader=am,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Bs(e.uniforms),this.uniformsGroups=rm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ke().setHex(s.value);break;case"v2":this.uniforms[n].value=new it().fromArray(s.value);break;case"v3":this.uniforms[n].value=new X().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ot().fromArray(s.value);break;case"m3":this.uniforms[n].value=new je().fromArray(s.value);break;case"m4":this.uniforms[n].value=new It().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Oa=class extends zn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var ki=class extends zi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=zl,this.normalScale=new it(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fi,this.combine=ja,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},za=class extends zi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ff,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ba=class extends zi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function cr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function xa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var as=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ka=class extends as{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Uc,endingEnd:Uc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Fc:r=e,a=2*t-n;break;case Oc:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Fc:o=e,c=2*n-t;break;case Oc:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,m=this._weightNext,g=(n-t)/(s-t),M=g*g,f=M*g,p=-h*f+2*h*M-h*g,x=(1+h)*f+(-1.5-2*h)*M+(-.5+h)*g+1,y=(-1-m)*f+(1.5+m)*M+.5*g,v=m*f-m*M;for(let S=0;S!==a;++S)r[S]=p*o[u+S]+x*o[l+S]+y*o[c+S]+v*o[d+S];return r}},Ga=class extends as{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(n-t)/(s-t),d=1-u;for(let h=0;h!==a;++h)r[h]=o[l+h]*d+o[c+h]*u;return r}},Va=class extends as{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Ha=class extends as{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this.inTangents,d=this.outTangents;if(!u||!d){let g=(n-t)/(s-t),M=1-g;for(let f=0;f!==a;++f)r[f]=o[l+f]*M+o[c+f]*g;return r}let h=a*2,m=e-1;for(let g=0;g!==a;++g){let M=o[l+g],f=o[c+g],p=m*h+g*2,x=d[p],y=d[p+1],v=e*h+g*2,S=u[v],w=u[v+1],_=cm(n,t,x,S,s);r[g]=jf(_,M,y,w,f)}return r}};function jf(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function lm(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function cm(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=jf(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let c=lm(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var Wn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=cr(t,this.TimeBufferType),this.values=cr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:cr(e.times,Array),values:cr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),xa(e.settings)&&(n.settings={inTangents:cr(e.settings.inTangents,Array),outTangents:cr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Va(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ga(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ka(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ha(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case $r:t=this.InterpolantFactoryMethodDiscrete;break;case Ia:t=this.InterpolantFactoryMethodLinear;break;case va:t=this.InterpolantFactoryMethodSmooth;break;case Nc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Je("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return $r;case this.InterpolantFactoryMethodLinear:return Ia;case this.InterpolantFactoryMethodSmooth:return va;case this.InterpolantFactoryMethodBezier:return Nc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;xa(this.settings)&&(rf(this.settings.inTangents,e),rf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;xa(this.settings)&&(of(this.settings.inTangents,e),of(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&($e("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&($e("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){$e("KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){$e("KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&Fp(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){$e("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===va,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(s)c=!0;else{let d=a*n,h=d-n,m=d+n;for(let g=0;g!==n;++g){let M=t[d+g];if(M!==t[h+g]||M!==t[m+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let d=a*n,h=o*n;for(let m=0;m!==n;++m)t[h+m]=t[d+m]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,xa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function rf(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function of(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Wn.prototype.ValueTypeName="";Wn.prototype.TimeBufferType=Float32Array;Wn.prototype.ValueBufferType=Float32Array;Wn.prototype.DefaultInterpolation=Ia;var ls=class extends Wn{constructor(e,t,n){super(e,t,n)}};ls.prototype.ValueTypeName="bool";ls.prototype.ValueBufferType=Array;ls.prototype.DefaultInterpolation=$r;ls.prototype.InterpolantFactoryMethodLinear=void 0;ls.prototype.InterpolantFactoryMethodSmooth=void 0;var Wa=class extends Wn{constructor(e,t,n,s){super(e,t,n,s)}};Wa.prototype.ValueTypeName="color";var Xa=class extends Wn{constructor(e,t,n,s){super(e,t,n,s)}};Xa.prototype.ValueTypeName="number";var qa=class extends as{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let u=l+a;l!==u;l+=4)gi.slerpFlat(r,0,o,l-a,o,l,c);return r}},uo=class extends Wn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new qa(this.times,this.values,this.getValueSize(),e)}};uo.prototype.ValueTypeName="quaternion";uo.prototype.InterpolantFactoryMethodSmooth=void 0;var cs=class extends Wn{constructor(e,t,n){super(e,t,n)}};cs.prototype.ValueTypeName="string";cs.prototype.ValueBufferType=Array;cs.prototype.DefaultInterpolation=$r;cs.prototype.InterpolantFactoryMethodLinear=void 0;cs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ya=class extends Wn{constructor(e,t,n,s){super(e,t,n,s)}};Ya.prototype.ValueTypeName="vector";var ba={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(af(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!af(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function af(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Za=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,d){return l.push(u,d),this},this.removeHandler=function(u){let d=l.indexOf(u);return d!==-1&&l.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=l.length;d<h;d+=2){let m=l[d],g=l[d+1];if(m.global&&(m.lastIndex=0),m.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Qf=new Za,Er=class{constructor(e){this.manager=e!==void 0?e:Qf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Er.DEFAULT_MATERIAL_NAME="__DEFAULT";var hr=new WeakMap,Ja=class extends Er{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=ba.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let d=hr.get(o);d===void 0&&(d=[],hr.set(o,d)),d.push({onLoad:t,onError:s})}return o}let a=xr("img");function c(){u(),t&&t(this);let d=hr.get(this)||[];for(let h=0;h<d.length;h++){let m=d[h];m.onLoad&&m.onLoad(this)}hr.delete(this),r.manager.itemEnd(e)}function l(d){u(),s&&s(d),ba.remove(`image:${e}`);let h=hr.get(this)||[];for(let m=0;m<h.length;m++){let g=h[m];g.onError&&g.onError(d)}hr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),ba.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var fo=class extends Er{constructor(e){super(e)}load(e,t,n,s){let r=new An,o=new Ja(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Cr=class extends jt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ke(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Rr=class extends Cr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(jt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ke(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Dc=new It,lf=new X,cf=new X,po=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new it(512,512),this.mapType=Bn,this.map=null,this.mapPass=null,this.matrix=new It,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new rs,this._frameExtents=new it(1,1),this._viewportCount=1,this._viewports=[new Ot(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;lf.setFromMatrixPosition(e.matrixWorld),t.position.copy(lf),cf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(cf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Dc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Dc,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===gr||e.reversedDepth?t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),t.multiply(Dc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},_a=new X,ya=new gi,di=new X,mo=class extends jt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new It,this.projectionMatrix=new It,this.projectionMatrixInverse=new It,this.coordinateSystem=Jn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(_a,ya,di),di.x===1&&di.y===1&&di.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(_a,ya,di.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(_a,ya,di),di.x===1&&di.y===1&&di.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(_a,ya,di.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ns=new X,hf=new it,uf=new it,dn=class extends mo{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Pa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(fc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Pa*2*Math.atan(Math.tan(fc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ns.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ns.x,ns.y).multiplyScalar(-e/ns.z),ns.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ns.x,ns.y).multiplyScalar(-e/ns.z)}getViewSize(e,t){return this.getViewBounds(e,hf,uf),t.subVectors(uf,hf)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(fc*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Bc=class extends po{constructor(){super(new dn(90,1,.5,500)),this.isPointLightShadow=!0}},go=class extends Cr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Bc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},xo=class extends mo{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},kc=class extends po{constructor(){super(new xo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ir=class extends Cr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(jt.DEFAULT_UP),this.updateMatrix(),this.target=new jt,this.shadow=new kc}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var ur=-90,fr=1,Pr=class extends jt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new dn(ur,fr,e,t);s.layers=this.layers,this.add(s);let r=new dn(ur,fr,e,t);r.layers=this.layers,this.add(r);let o=new dn(ur,fr,e,t);o.layers=this.layers,this.add(o);let a=new dn(ur,fr,e,t);a.layers=this.layers,this.add(a);let c=new dn(ur,fr,e,t);c.layers=this.layers,this.add(c);let l=new dn(ur,fr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===Jn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===gr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let M=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let f=!1;e.isWebGLRenderer===!0?f=e.state.buffers.depth.getReversed():f=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=M,e.setRenderTarget(n,5,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,h,m),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Ka=class extends dn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var mh="\\[\\]\\.:\\/",hm=new RegExp("["+mh+"]","g"),gh="[^"+mh+"]",um="[^"+mh.replace("\\.","")+"]",fm=/((?:WC+[\/:])*)/.source.replace("WC",gh),dm=/(WCOD+)?/.source.replace("WCOD",um),pm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",gh),mm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",gh),gm=new RegExp("^"+fm+dm+pm+mm+"$"),xm=["material","materials","bones","map"],Gc=class{constructor(e,t,n){let s=n||Ft.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ft=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(hm,"")}static parseTrackName(e){let t=gm.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);xm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Je("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){$e("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){$e("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){$e("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){$e("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){$e("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){$e("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){$e("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;$e("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){$e("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){$e("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ft.Composite=Gc;Ft.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ft.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ft.prototype.GetterByBindingType=[Ft.prototype._getValue_direct,Ft.prototype._getValue_array,Ft.prototype._getValue_arrayElement,Ft.prototype._getValue_toArray];Ft.prototype.SetterByBindingTypeAndVersioning=[[Ft.prototype._setValue_direct,Ft.prototype._setValue_direct_setNeedsUpdate,Ft.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_array,Ft.prototype._setValue_array_setNeedsUpdate,Ft.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_arrayElement,Ft.prototype._setValue_arrayElement_setNeedsUpdate,Ft.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_fromArray,Ft.prototype._setValue_fromArray_setNeedsUpdate,Ft.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var dv=new Float32Array(1);var bh=class bh{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};bh.prototype.isMatrix2=!0;var Vc=bh;function xh(i,e,t,n){let s=_m(n);switch(t){case oh:return i*e;case Fr:return i*e/s.components*s.byteLength;case rl:return i*e/s.components*s.byteLength;case us:return i*e*2/s.components*s.byteLength;case ol:return i*e*2/s.components*s.byteLength;case ah:return i*e*3/s.components*s.byteLength;case hi:return i*e*4/s.components*s.byteLength;case al:return i*e*4/s.components*s.byteLength;case vo:case Mo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case bo:case So:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case cl:case ul:return Math.max(i,16)*Math.max(e,8)/4;case ll:case hl:return Math.max(i,8)*Math.max(e,8)/2;case fl:case dl:case ml:case gl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case pl:case wo:case xl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case _l:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case yl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case vl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ml:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case bl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Sl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case wl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Tl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Al:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case El:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Cl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Rl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Il:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Pl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ll:case Dl:case Nl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Ul:case Fl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case To:case Ol:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function _m(i){switch(i){case Bn:case nh:return{byteLength:1,components:1};case Ur:case ih:case ci:return{byteLength:2,components:1};case il:case sl:return{byteLength:2,components:4};case li:case nl:case $n:return{byteLength:4,components:1};case sh:case rh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Je("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Md(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Am(i){let e=new WeakMap;function t(a,c){let l=a.array,u=a.usage,d=l.byteLength,h=i.createBuffer();i.bindBuffer(c,h),i.bufferData(c,l,u),a.onUploadCallback();let m;if(l instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)m=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)m=i.SHORT;else if(l instanceof Uint32Array)m=i.UNSIGNED_INT;else if(l instanceof Int32Array)m=i.INT;else if(l instanceof Int8Array)m=i.BYTE;else if(l instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:m,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,c,l){let u=c.array,d=c.updateRanges;if(i.bindBuffer(l,a),d.length===0)i.bufferSubData(l,0,u);else{d.sort((m,g)=>m.start-g.start);let h=0;for(let m=1;m<d.length;m++){let g=d[h],M=d[m];M.start<=g.start+g.count+1?g.count=Math.max(g.count,M.start+M.count-g.start):(++h,d[h]=M)}d.length=h+1;for(let m=0,g=d.length;m<g;m++){let M=d[m];i.bufferSubData(l,M.start*u.BYTES_PER_ELEMENT,u,M.start,M.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Em=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Cm=`#ifdef USE_ALPHAHASH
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
#endif`,Rm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Im=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Pm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Lm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Dm=`#ifdef USE_AOMAP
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
#endif`,Nm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Um=`#ifdef USE_BATCHING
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
#endif`,Fm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Om=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,zm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Bm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,km=`#ifdef USE_IRIDESCENCE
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
#endif`,Gm=`#ifdef USE_BUMPMAP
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
#endif`,Vm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Hm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Wm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Xm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,qm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ym=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Zm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Jm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Km=`#define PI 3.141592653589793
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
} // validated`,$m=`vec3 transformedNormal = objectNormal;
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
#endif`,jm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Qm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,e0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,t0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,n0="gl_FragColor = linearToOutputTexel( gl_FragColor );",i0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,s0=`#ifdef USE_ENVMAP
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
#endif`,r0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,o0=`#ifdef USE_ENVMAP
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
#endif`,a0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,l0=`#ifdef USE_ENVMAP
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
#endif`,c0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,h0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,u0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,f0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,d0=`#ifdef USE_GRADIENTMAP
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
}`,p0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,m0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,g0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,x0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,_0=`#ifdef USE_ENVMAP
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
#endif`,y0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,v0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,M0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,b0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,S0=`PhysicalMaterial material;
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
#endif`,w0=`uniform sampler2D dfgLUT;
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
}`,T0=`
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
#endif`,A0=`#if defined( RE_IndirectDiffuse )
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
#endif`,E0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,C0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,R0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,I0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,P0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,L0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,D0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,N0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,U0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,F0=`#if defined( USE_POINTS_UV )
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
#endif`,O0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,z0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,B0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,k0=`#if defined( USE_MORPHCOLORS )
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
#endif`,G0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,V0=`#ifdef USE_MORPHTARGETS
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
#endif`,H0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,W0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,X0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,q0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Y0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Z0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,J0=`#ifdef USE_NORMALMAP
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
#endif`,K0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,j0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Q0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,eg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,tg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ng=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ig=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,sg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,rg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,og=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ag=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,lg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,cg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,hg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ug=`float getShadowMask() {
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
}`,fg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,dg=`#ifdef USE_SKINNING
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
#endif`,pg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,mg=`#ifdef USE_SKINNING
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
#endif`,gg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,xg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,_g=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,yg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,vg=`#ifdef USE_TRANSMISSION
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
#endif`,Mg=`#ifdef USE_TRANSMISSION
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
#endif`,bg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ag=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Eg=`uniform sampler2D t2D;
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
}`,Cg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rg=`uniform float backgroundBlurriness;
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
}`,Ig=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Pg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lg=`#include <common>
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
}`,Dg=`#if DEPTH_PACKING == 3200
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
}`,Ng=`#define DISTANCE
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
}`,Ug=`#define DISTANCE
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
}`,Fg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Og=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zg=`uniform float scale;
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
}`,Bg=`uniform vec3 diffuse;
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
}`,kg=`#include <common>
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
}`,Gg=`uniform vec3 diffuse;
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
}`,Vg=`#define LAMBERT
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
}`,Hg=`#define LAMBERT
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
}`,Wg=`#define MATCAP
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
}`,Xg=`#define MATCAP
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
}`,qg=`#define NORMAL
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
}`,Yg=`#define NORMAL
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
}`,Zg=`#define PHONG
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
}`,Jg=`#define PHONG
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
}`,Kg=`#define STANDARD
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
}`,$g=`#define STANDARD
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
}`,jg=`#define TOON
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
}`,Qg=`#define TOON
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
}`,ex=`uniform float size;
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
}`,tx=`uniform vec3 diffuse;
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
}`,nx=`#include <common>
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
}`,ix=`uniform vec3 color;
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
}`,sx=`uniform float rotation;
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
}`,rx=`uniform vec3 diffuse;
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
}`,lt={alphahash_fragment:Em,alphahash_pars_fragment:Cm,alphamap_fragment:Rm,alphamap_pars_fragment:Im,alphatest_fragment:Pm,alphatest_pars_fragment:Lm,aomap_fragment:Dm,aomap_pars_fragment:Nm,batching_pars_vertex:Um,batching_vertex:Fm,begin_vertex:Om,beginnormal_vertex:zm,bsdfs:Bm,iridescence_fragment:km,bumpmap_pars_fragment:Gm,clipping_planes_fragment:Vm,clipping_planes_pars_fragment:Hm,clipping_planes_pars_vertex:Wm,clipping_planes_vertex:Xm,color_fragment:qm,color_pars_fragment:Ym,color_pars_vertex:Zm,color_vertex:Jm,common:Km,defaultnormal_vertex:$m,displacementmap_pars_vertex:jm,displacementmap_vertex:Qm,emissivemap_fragment:e0,emissivemap_pars_fragment:t0,colorspace_fragment:n0,colorspace_pars_fragment:i0,envmap_fragment:s0,envmap_common_pars_fragment:r0,envmap_pars_fragment:o0,envmap_pars_vertex:a0,envmap_physical_pars_fragment:_0,envmap_vertex:l0,fog_vertex:c0,fog_pars_vertex:h0,fog_fragment:u0,fog_pars_fragment:f0,gradientmap_pars_fragment:d0,lightmap_pars_fragment:p0,lights_lambert_fragment:m0,lights_lambert_pars_fragment:g0,lights_pars_begin:x0,lights_toon_fragment:y0,lights_toon_pars_fragment:v0,lights_phong_fragment:M0,lights_phong_pars_fragment:b0,lights_physical_fragment:S0,lights_physical_pars_fragment:w0,lights_fragment_begin:T0,lights_fragment_maps:A0,lights_fragment_end:E0,lightprobes_pars_fragment:C0,logdepthbuf_fragment:R0,logdepthbuf_pars_fragment:I0,logdepthbuf_pars_vertex:P0,logdepthbuf_vertex:L0,map_fragment:D0,map_pars_fragment:N0,map_particle_fragment:U0,map_particle_pars_fragment:F0,metalnessmap_fragment:O0,metalnessmap_pars_fragment:z0,morphinstance_vertex:B0,morphcolor_vertex:k0,morphnormal_vertex:G0,morphtarget_pars_vertex:V0,morphtarget_vertex:H0,normal_fragment_begin:W0,normal_fragment_maps:X0,normal_pars_fragment:q0,normal_pars_vertex:Y0,normal_vertex:Z0,normalmap_pars_fragment:J0,clearcoat_normal_fragment_begin:K0,clearcoat_normal_fragment_maps:$0,clearcoat_pars_fragment:j0,iridescence_pars_fragment:Q0,opaque_fragment:eg,packing:tg,premultiplied_alpha_fragment:ng,project_vertex:ig,dithering_fragment:sg,dithering_pars_fragment:rg,roughnessmap_fragment:og,roughnessmap_pars_fragment:ag,shadowmap_pars_fragment:lg,shadowmap_pars_vertex:cg,shadowmap_vertex:hg,shadowmask_pars_fragment:ug,skinbase_vertex:fg,skinning_pars_vertex:dg,skinning_vertex:pg,skinnormal_vertex:mg,specularmap_fragment:gg,specularmap_pars_fragment:xg,tonemapping_fragment:_g,tonemapping_pars_fragment:yg,transmission_fragment:vg,transmission_pars_fragment:Mg,uv_pars_fragment:bg,uv_pars_vertex:Sg,uv_vertex:wg,worldpos_vertex:Tg,background_vert:Ag,background_frag:Eg,backgroundCube_vert:Cg,backgroundCube_frag:Rg,cube_vert:Ig,cube_frag:Pg,depth_vert:Lg,depth_frag:Dg,distance_vert:Ng,distance_frag:Ug,equirect_vert:Fg,equirect_frag:Og,linedashed_vert:zg,linedashed_frag:Bg,meshbasic_vert:kg,meshbasic_frag:Gg,meshlambert_vert:Vg,meshlambert_frag:Hg,meshmatcap_vert:Wg,meshmatcap_frag:Xg,meshnormal_vert:qg,meshnormal_frag:Yg,meshphong_vert:Zg,meshphong_frag:Jg,meshphysical_vert:Kg,meshphysical_frag:$g,meshtoon_vert:jg,meshtoon_frag:Qg,points_vert:ex,points_frag:tx,shadow_vert:nx,shadow_frag:ix,sprite_vert:sx,sprite_frag:rx},Ee={common:{diffuse:{value:new Ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new je}},envmap:{envMap:{value:null},envMapRotation:{value:new je},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new je},normalScale:{value:new it(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ke(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0},uvTransform:{value:new je}},sprite:{diffuse:{value:new Ke(16777215)},opacity:{value:1},center:{value:new it(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}}},Mi={basic:{uniforms:En([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.fog]),vertexShader:lt.meshbasic_vert,fragmentShader:lt.meshbasic_frag},lambert:{uniforms:En([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new Ke(0)},envMapIntensity:{value:1}}]),vertexShader:lt.meshlambert_vert,fragmentShader:lt.meshlambert_frag},phong:{uniforms:En([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new Ke(0)},specular:{value:new Ke(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:lt.meshphong_vert,fragmentShader:lt.meshphong_frag},standard:{uniforms:En([Ee.common,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.roughnessmap,Ee.metalnessmap,Ee.fog,Ee.lights,{emissive:{value:new Ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag},toon:{uniforms:En([Ee.common,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.gradientmap,Ee.fog,Ee.lights,{emissive:{value:new Ke(0)}}]),vertexShader:lt.meshtoon_vert,fragmentShader:lt.meshtoon_frag},matcap:{uniforms:En([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,{matcap:{value:null}}]),vertexShader:lt.meshmatcap_vert,fragmentShader:lt.meshmatcap_frag},points:{uniforms:En([Ee.points,Ee.fog]),vertexShader:lt.points_vert,fragmentShader:lt.points_frag},dashed:{uniforms:En([Ee.common,Ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:lt.linedashed_vert,fragmentShader:lt.linedashed_frag},depth:{uniforms:En([Ee.common,Ee.displacementmap]),vertexShader:lt.depth_vert,fragmentShader:lt.depth_frag},normal:{uniforms:En([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,{opacity:{value:1}}]),vertexShader:lt.meshnormal_vert,fragmentShader:lt.meshnormal_frag},sprite:{uniforms:En([Ee.sprite,Ee.fog]),vertexShader:lt.sprite_vert,fragmentShader:lt.sprite_frag},background:{uniforms:{uvTransform:{value:new je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:lt.background_vert,fragmentShader:lt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new je}},vertexShader:lt.backgroundCube_vert,fragmentShader:lt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:lt.cube_vert,fragmentShader:lt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:lt.equirect_vert,fragmentShader:lt.equirect_frag},distance:{uniforms:En([Ee.common,Ee.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:lt.distance_vert,fragmentShader:lt.distance_frag},shadow:{uniforms:En([Ee.lights,Ee.fog,{color:{value:new Ke(0)},opacity:{value:1}}]),vertexShader:lt.shadow_vert,fragmentShader:lt.shadow_frag}};Mi.physical={uniforms:En([Mi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new je},clearcoatNormalScale:{value:new it(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new je},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new je},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new je},sheen:{value:0},sheenColor:{value:new Ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new je},transmissionSamplerSize:{value:new it},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new je},attenuationDistance:{value:0},attenuationColor:{value:new Ke(0)},specularColor:{value:new Ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new je},anisotropyVector:{value:new it},anisotropyMap:{value:null},anisotropyMapTransform:{value:new je}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag};var Bl={r:0,b:0,g:0},ox=new It,bd=new je;bd.set(-1,0,0,0,1,0,0,0,1);function ax(i,e,t,n,s,r){let o=new Ke(0),a=s===!0?0:1,c,l,u=null,d=0,h=null;function m(x){let y=x.isScene===!0?x.background:null;if(y&&y.isTexture){let v=x.backgroundBlurriness>0;y=e.get(y,v)}return y}function g(x){let y=!1,v=m(x);v===null?f(o,a):v&&v.isColor&&(f(v,1),y=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(x,y){let v=m(y);v&&v.isCubeTexture?(l===void 0&&(l=new Ut(new _i(1,1,1),new zn({name:"BackgroundCubeMaterial",uniforms:Bs(Mi.backgroundCube.uniforms),vertexShader:Mi.backgroundCube.vertexShader,fragmentShader:Mi.backgroundCube.fragmentShader,side:xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(S,w,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=v,l.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(ox.makeRotationFromEuler(y.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(bd),l.material.toneMapped=dt.getTransfer(v.colorSpace)!==Tt,(u!==v||d!==v.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=v,d=v.version,h=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new Ut(new Kn(2,2),new zn({name:"BackgroundMaterial",uniforms:Bs(Mi.background.uniforms),vertexShader:Mi.background.vertexShader,fragmentShader:Mi.background.fragmentShader,side:hs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=dt.getTransfer(v.colorSpace)!==Tt,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||d!==v.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=v,d=v.version,h=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function f(x,y){x.getRGB(Bl,ph(i)),t.buffers.color.setClear(Bl.r,Bl.g,Bl.b,y,r)}function p(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(x,y=1){o.set(x),a=y,f(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(x){a=x,f(o,a)},render:g,addToRenderList:M,dispose:p}}function lx(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,o=!1;function a(F,N,L,R,U){let V=!1,G=d(F,R,L,N);r!==G&&(r=G,l(r.object)),V=m(F,R,L,U),V&&g(F,R,L,U),U!==null&&e.update(U,i.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,v(F,N,L,R),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function c(){return i.createVertexArray()}function l(F){return i.bindVertexArray(F)}function u(F){return i.deleteVertexArray(F)}function d(F,N,L,R){let U=R.wireframe===!0,V=n[N.id];V===void 0&&(V={},n[N.id]=V);let G=F.isInstancedMesh===!0?F.id:0,P=V[G];P===void 0&&(P={},V[G]=P);let D=P[L.id];D===void 0&&(D={},P[L.id]=D);let $=D[U];return $===void 0&&($=h(c()),D[U]=$),$}function h(F){let N=[],L=[],R=[];for(let U=0;U<t;U++)N[U]=0,L[U]=0,R[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:L,attributeDivisors:R,object:F,attributes:{},index:null}}function m(F,N,L,R){let U=r.attributes,V=N.attributes,G=0,P=L.getAttributes();for(let D in P)if(P[D].location>=0){let oe=U[D],fe=V[D];if(fe===void 0&&(D==="instanceMatrix"&&F.instanceMatrix&&(fe=F.instanceMatrix),D==="instanceColor"&&F.instanceColor&&(fe=F.instanceColor)),oe===void 0||oe.attribute!==fe||fe&&oe.data!==fe.data)return!0;G++}return r.attributesNum!==G||r.index!==R}function g(F,N,L,R){let U={},V=N.attributes,G=0,P=L.getAttributes();for(let D in P)if(P[D].location>=0){let oe=V[D];oe===void 0&&(D==="instanceMatrix"&&F.instanceMatrix&&(oe=F.instanceMatrix),D==="instanceColor"&&F.instanceColor&&(oe=F.instanceColor));let fe={};fe.attribute=oe,oe&&oe.data&&(fe.data=oe.data),U[D]=fe,G++}r.attributes=U,r.attributesNum=G,r.index=R}function M(){let F=r.newAttributes;for(let N=0,L=F.length;N<L;N++)F[N]=0}function f(F){p(F,0)}function p(F,N){let L=r.newAttributes,R=r.enabledAttributes,U=r.attributeDivisors;L[F]=1,R[F]===0&&(i.enableVertexAttribArray(F),R[F]=1),U[F]!==N&&(i.vertexAttribDivisor(F,N),U[F]=N)}function x(){let F=r.newAttributes,N=r.enabledAttributes;for(let L=0,R=N.length;L<R;L++)N[L]!==F[L]&&(i.disableVertexAttribArray(L),N[L]=0)}function y(F,N,L,R,U,V,G){G===!0?i.vertexAttribIPointer(F,N,L,U,V):i.vertexAttribPointer(F,N,L,R,U,V)}function v(F,N,L,R){M();let U=R.attributes,V=L.getAttributes(),G=N.defaultAttributeValues;for(let P in V){let D=V[P];if(D.location>=0){let $=U[P];if($===void 0&&(P==="instanceMatrix"&&F.instanceMatrix&&($=F.instanceMatrix),P==="instanceColor"&&F.instanceColor&&($=F.instanceColor)),$!==void 0){let oe=$.normalized,fe=$.itemSize,De=e.get($);if(De===void 0)continue;let ne=De.buffer,ve=De.type,Ie=De.bytesPerElement,Fe=ve===i.INT||ve===i.UNSIGNED_INT||$.gpuType===nl;if($.isInterleavedBufferAttribute){let pe=$.data,Ze=pe.isInterleavedBuffer===!0?pe.stride:pe.itemSize,Dt=$.offset;if(pe.isInstancedInterleavedBuffer||pe.isInstancedBufferAttribute){for(let We=0;We<D.locationSize;We++)p(D.location+We,pe.meshPerAttribute);F.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=pe.meshPerAttribute*pe.count)}else for(let We=0;We<D.locationSize;We++)f(D.location+We);i.bindBuffer(i.ARRAY_BUFFER,ne);for(let We=0;We<D.locationSize;We++)y(D.location+We,fe/D.locationSize,ve,oe,Ze*Ie,(Dt+fe/D.locationSize*We)*Ie,Fe)}else{if($.isInstancedBufferAttribute){for(let pe=0;pe<D.locationSize;pe++)p(D.location+pe,$.meshPerAttribute);F.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let pe=0;pe<D.locationSize;pe++)f(D.location+pe);i.bindBuffer(i.ARRAY_BUFFER,ne);for(let pe=0;pe<D.locationSize;pe++)y(D.location+pe,fe/D.locationSize,ve,oe,fe*Ie,fe/D.locationSize*pe*Ie,Fe)}}else if(G!==void 0){let oe=G[P];if(oe!==void 0)switch(oe.length){case 2:i.vertexAttrib2fv(D.location,oe);break;case 3:i.vertexAttrib3fv(D.location,oe);break;case 4:i.vertexAttrib4fv(D.location,oe);break;default:i.vertexAttrib1fv(D.location,oe)}}}}x()}function S(){I();for(let F in n){let N=n[F];for(let L in N){let R=N[L];for(let U in R){let V=R[U];for(let G in V)u(V[G].object),delete V[G];delete R[U]}}delete n[F]}}function w(F){if(n[F.id]===void 0)return;let N=n[F.id];for(let L in N){let R=N[L];for(let U in R){let V=R[U];for(let G in V)u(V[G].object),delete V[G];delete R[U]}}delete n[F.id]}function _(F){for(let N in n){let L=n[N];for(let R in L){let U=L[R];if(U[F.id]===void 0)continue;let V=U[F.id];for(let G in V)u(V[G].object),delete V[G];delete U[F.id]}}}function b(F){for(let N in n){let L=n[N],R=F.isInstancedMesh===!0?F.id:0,U=L[R];if(U!==void 0){for(let V in U){let G=U[V];for(let P in G)u(G[P].object),delete G[P];delete U[V]}delete L[R],Object.keys(L).length===0&&delete n[N]}}}function I(){E(),o=!0,r!==s&&(r=s,l(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:E,dispose:S,releaseStatesOfGeometry:w,releaseStatesOfObject:b,releaseStatesOfProgram:_,initAttributes:M,enableAttribute:f,disableUnusedAttributes:x}}function cx(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function o(c,l,u){u!==0&&(i.drawArraysInstanced(n,c,l,u),t.update(l,n,u))}function a(c,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,u);let h=0;for(let m=0;m<u;m++)h+=l[m];t.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function hx(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(_){return!(_!==hi&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let b=_===ci&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==Bn&&_!==$n&&!b&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(Je("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&Je("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&Je("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),f=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:m,maxVertexTextures:g,maxTextureSize:M,maxCubemapSize:f,maxAttributes:p,maxVertexUniforms:x,maxVaryings:y,maxFragmentUniforms:v,maxSamples:S,samples:w}}function ux(i){let e=this,t=null,n=0,s=!1,r=!1,o=new ai,a=new je,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let m=d.length!==0||h||n!==0||s;return s=h,n=d.length,m},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,m){let g=d.clippingPlanes,M=d.clipIntersection,f=d.clipShadows,p=i.get(d);if(!s||g===null||g.length===0||r&&!f)r?u(null):l();else{let x=r?0:n,y=x*4,v=p.clippingState||null;c.value=v,v=u(g,h,y,m);for(let S=0;S!==y;++S)v[S]=t[S];p.clippingState=v,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,h,m,g){let M=d!==null?d.length:0,f=null;if(M!==0){if(f=c.value,g!==!0||f===null){let p=m+M*4,x=h.matrixWorldInverse;a.getNormalMatrix(x),(f===null||f.length<p)&&(f=new Float32Array(p));for(let y=0,v=m;y!==M;++y,v+=4)o.copy(d[y]).applyMatrix4(x,a),o.normal.toArray(f,v),f[v+3]=o.constant}c.value=f,c.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,f}}var Ro=class extends Ln{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new oo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new _i(5,5,5),r=new zn({name:"CubemapFromEquirect",uniforms:Bs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:xn,blending:Us});r.uniforms.tEquirect.value=t;let o=new Ut(s,r),a=t.minFilter;return t.minFilter===Gi&&(t.minFilter=gn),new Pr(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},ed=256,fx=3,dx=20,Sd=256,wd=16,px=3,mx=new X,gx=new Ke,Gl=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Pr(1,10,null),this._boxMesh=new Ut(new _i(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=mx}=r,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let d=c.autoClear,h=c.autoClearColor,m=c.autoClearDepth,g=c.autoClearStencil,M=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,M===null&&(e.background=c.getClearColor(gx));let f=new Pr(n,s,u);return f.position.copy(a),f.update(c,e),c.autoClear=d,c.autoClearColor=h,c.autoClearDepth=m,c.autoClearStencil=g,e.background=M,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=id(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=nd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(ed,Jf(e))}_fromTexture(e,t){e.mapping===Os||e.mapping===Nr?this._setSize(e.image.length===0?ed:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=td(e,!1,!1),n=Math.log2(e)-fx;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=td(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Os||e.mapping===Nr?(this._cubemapMaterial===null&&(this._cubemapMaterial=id()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=nd()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=xx(),this._integrationMaterial=_x());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/wd);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-px)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let c=a>0?Math.log2(t)+.5*Math.log2(6/(Sd*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=yx());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function td(i,e,t){return new Ro(i,{minFilter:Gi,generateMipmaps:e,type:ci,colorSpace:jr,depthBuffer:t})}function Io(i,e,t){return new zn({name:i,uniforms:e,vertexShader:lt.cube_vert,fragmentShader:t,side:xn,blending:Us,depthTest:!1,depthWrite:!1})}function xx(){return Io("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Sd}u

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
	`)}function _x(){return Io("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:wd}},`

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
	`)}function yx(){return Io("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${dx}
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
	`)}function nd(){return Io("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function id(){return Io("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function vx(i){let e=new WeakMap,t=new WeakMap,n=null;function s(h,m=!1){return h==null?null:m?o(h):r(h)}function r(h){if(h&&h.isTexture){let m=h.mapping;if(m===Qa||m===el)if(e.has(h)){let g=e.get(h).texture;return a(g,h.mapping)}else{let g=h.image;if(g&&g.height>0){let M=new Ro(g.height);return M.fromEquirectangularTexture(i,h),e.set(h,M),h.addEventListener("dispose",l),a(M.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let m=h.mapping,g=m===Qa||m===el,M=m===Os||m===Nr;if(g||M){let f=t.get(h),p=f!==void 0?f.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==p)return n===null&&(n=new Gl(i)),f=g?n.fromEquirectangular(h,f):n.fromCubemap(h,f),f.texture.pmremVersion=h.pmremVersion,t.set(h,f),f.texture;if(f!==void 0)return f.texture;{let x=h.image;return g&&x&&x.height>0||M&&x&&c(x)?(n===null&&(n=new Gl(i)),f=g?n.fromEquirectangular(h):n.fromCubemap(h),f.texture.pmremVersion=h.pmremVersion,t.set(h,f),h.addEventListener("dispose",u),f.texture):null}}}return h}function a(h,m){return m===Qa?h.mapping=Os:m===el&&(h.mapping=Nr),h}function c(h){let m=0,g=6;for(let M=0;M<g;M++)h[M]!==void 0&&m++;return m===g}function l(h){let m=h.target;m.removeEventListener("dispose",l);let g=e.get(m);g!==void 0&&(e.delete(m),g.dispose())}function u(h){let m=h.target;m.removeEventListener("dispose",u);let g=t.get(m);g!==void 0&&(t.delete(m),g.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function Mx(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Kr("WebGLRenderer: "+n+" extension not supported."),s}}}function bx(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function a(g){c(g.target)}function c(g){g.index!==null&&e.remove(g.index);for(let f in g.attributes)e.remove(g.attributes[f]);g.removeEventListener("dispose",a),delete s[g.id],o.unregister(g);let M=r.get(g);M&&(e.remove(M),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function l(g,M){return s[M.id]!==void 0||(M.addEventListener("dispose",a),s[M.id]=new WeakRef(M),o.register(M,M.id,M),t.memory.geometries++),M}function u(g){let M=g.attributes;for(let f in M)e.update(M[f],i.ARRAY_BUFFER)}function d(g){let M=g.index,f=g.attributes.position,p=0;if(f===void 0)return;let x=M!==null?M.array.length:f.array.length/3-1,y=f.count>=65535?so:io,v=new y(Math.ceil(x/3)*6,1),S=v.array;if(M!==null){let _=M.array;p=M.version;for(let b=0,I=0;b<x;b+=3){let E=_[b+0],F=_[b+1],N=_[b+2];S[I++]=E,S[I++]=F,S[I++]=F,S[I++]=N,S[I++]=N,S[I++]=E}}else{p=f.version;for(let _=0,b=0;_<x;_+=3){let I=_+0,E=_+1,F=_+2;S[b++]=I,S[b++]=E,S[b++]=E,S[b++]=F,S[b++]=F,S[b++]=I}}v.version=p;let w=r.get(g);w&&e.remove(w),r.set(g,v)}function h(g){let M=r.get(g);if(M){let f=g.index;f!==null&&M.version<f.version&&d(g)}else d(g);return r.get(g)}function m(){for(let g in s){let M=s[g].deref();M!==void 0&&c(M)}}return{get:l,update:u,getWireframeAttribute:h,dispose:m}}function Sx(i,e,t){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,h){i.drawElements(n,h,r,d*o),t.update(h,n,1)}function l(d,h,m){m!==0&&(i.drawElementsInstanced(n,h,r,d*o,m),t.update(h,n,m))}function u(d,h,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,d,0,m);let M=0;for(let f=0;f<m;f++)M+=h[f];t.update(M,n,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function wx(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:$e("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Tx(i,e,t){let n=new WeakMap,s=new Ot;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0,h=n.get(a);if(h===void 0||h.count!==d){let I=function(){_.dispose(),n.delete(a),a.removeEventListener("dispose",I)};h!==void 0&&h.texture.dispose();let m=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,M=a.morphAttributes.color!==void 0,f=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],y=0;m===!0&&(y=1),g===!0&&(y=2),M===!0&&(y=3);let v=a.attributes.position.count*y,S=1;v>e.maxTextureSize&&(S=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let w=new Float32Array(v*S*4*d),_=new eo(w,v,S,d);_.type=$n,_.needsUpdate=!0;let b=y*4;for(let E=0;E<d;E++){let F=f[E],N=p[E],L=x[E],R=v*S*4*E;for(let U=0;U<F.count;U++){let V=U*b;m===!0&&(s.fromBufferAttribute(F,U),w[R+V+0]=s.x,w[R+V+1]=s.y,w[R+V+2]=s.z,w[R+V+3]=0),g===!0&&(s.fromBufferAttribute(N,U),w[R+V+4]=s.x,w[R+V+5]=s.y,w[R+V+6]=s.z,w[R+V+7]=0),M===!0&&(s.fromBufferAttribute(L,U),w[R+V+8]=s.x,w[R+V+9]=s.y,w[R+V+10]=s.z,w[R+V+11]=L.itemSize===4?s.w:1)}}h={count:d,texture:_,size:new it(v,S)},n.set(a,h),a.addEventListener("dispose",I)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let m=0;for(let M=0;M<l.length;M++)m+=l[M];let g=a.morphTargetsRelative?1:1-m;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function Ax(i,e,t,n,s){let r=new WeakMap;function o(l){let u=s.render.frame,d=l.geometry,h=e.get(l,d);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==u&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,u))),l.isSkinnedMesh){let m=l.skeleton;r.get(m)!==u&&(m.update(),r.set(m,u))}return h}function a(){r=new WeakMap}function c(l){let u=l.target;u.removeEventListener("dispose",c),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var Ex={[Zc]:"LINEAR_TONE_MAPPING",[Jc]:"REINHARD_TONE_MAPPING",[Kc]:"CINEON_TONE_MAPPING",[$c]:"ACES_FILMIC_TONE_MAPPING",[Qc]:"AGX_TONE_MAPPING",[eh]:"NEUTRAL_TONE_MAPPING",[jc]:"CUSTOM_TONE_MAPPING"};function Cx(i,e,t,n,s,r){let o=new Ln(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,u=new Ht;u.setAttribute("position",new gt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new gt([0,2,0,0,2,0],2));let d=new Oa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new Ut(u,d),m=new xo(-1,1,1,-1,0,1),g=null,M=null,f=!1,p,x=null,y=[],v=!1;this.setSize=function(S,w){o.setSize(S,w),a!==null&&a.setSize(S,w),c!==null&&c.setSize(S,w);for(let _=0;_<y.length;_++){let b=y[_];b.setSize&&b.setSize(S,w)}},this.setEffects=function(S){y=S,v=y.length>0&&y[0].isRenderPass===!0;let w=o.width,_=o.height;y.length>0&&a===null&&(a=new Ln(w,_,{type:ci,depthBuffer:!1,stencilBuffer:!1}),c=new Ln(w,_,{type:ci,depthBuffer:!1,stencilBuffer:!1}));let b=s===!0&&y.some(I=>I.needsDepthTexture===!0);b!==(o.depthTexture!==null)&&(b===!0&&l===null&&(l=new Bi(w,_),r===!0&&(l.format=Vi,l.type=zs)),o.dispose(),o.depthTexture=b?l:null,o.resolveDepthBuffer=b,o.storeMultisampledDepthBuffer=b);for(let I=0;I<y.length;I++){let E=y[I];E.setSize&&E.setSize(w,_),b&&E.needsDepthTexture===!0&&E.setDepthTexture&&E.setDepthTexture(l)}},this.begin=function(S,w){if(f||S.toneMapping===yi&&y.length===0)return!1;if(x=w,w!==null){let _=w.width,b=w.height;(o.width!==_||o.height!==b)&&this.setSize(_,b)}return v===!1&&S.setRenderTarget(o),p=S.toneMapping,S.toneMapping=yi,!0},this.hasRenderPass=function(){return v},this.end=function(S,w){S.toneMapping=p,f=!0;let _=o,b=a;for(let I=0;I<y.length;I++){let E=y[I];E.enabled!==!1&&(E.render(S,b,_,w),E.needsSwap!==!1&&(_=b,b=b===a?c:a))}if(g!==S.outputColorSpace||M!==S.toneMapping){g=S.outputColorSpace,M=S.toneMapping,d.defines={},dt.getTransfer(g)===Tt&&(d.defines.SRGB_TRANSFER="");let I=Ex[M];I&&(d.defines[I]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=_.texture,S.setRenderTarget(x),S.render(h,m),x=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var Td=new An,Ad=new Bi(1,1),Ed=new ao(1),Cd=new eo,Rd=new Na,Id=new oo,sd=[],rd=[],od=new Float32Array(16),ad=new Float32Array(9),ld=new Float32Array(4);function zr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=sd[s];if(r===void 0&&(r=new Float32Array(s),sd[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function nn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function sn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Hl(i,e){let t=rd[e];t===void 0&&(t=new Int32Array(e),rd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Rx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Ix(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;i.uniform2fv(this.addr,e),sn(t,e)}}function Px(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(nn(t,e))return;i.uniform3fv(this.addr,e),sn(t,e)}}function Lx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;i.uniform4fv(this.addr,e),sn(t,e)}}function Dx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(nn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),sn(t,e)}else{if(nn(t,n))return;ld.set(n),i.uniformMatrix2fv(this.addr,!1,ld),sn(t,n)}}function Nx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(nn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),sn(t,e)}else{if(nn(t,n))return;ad.set(n),i.uniformMatrix3fv(this.addr,!1,ad),sn(t,n)}}function Ux(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(nn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),sn(t,e)}else{if(nn(t,n))return;od.set(n),i.uniformMatrix4fv(this.addr,!1,od),sn(t,n)}}function Fx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Ox(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;i.uniform2iv(this.addr,e),sn(t,e)}}function zx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(nn(t,e))return;i.uniform3iv(this.addr,e),sn(t,e)}}function Bx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;i.uniform4iv(this.addr,e),sn(t,e)}}function kx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Gx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;i.uniform2uiv(this.addr,e),sn(t,e)}}function Vx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(nn(t,e))return;i.uniform3uiv(this.addr,e),sn(t,e)}}function Hx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;i.uniform4uiv(this.addr,e),sn(t,e)}}function Wl(i){return i.version===0&&(i.compareFunction=hh,i.needsUpdate=!0),i}function Wx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Wl(Ad):r=Td,t.setTexture2D(e||r,s)}function Xx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Rd,s)}function qx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Wl(Ed):r=Id,t.setTextureCube(e||r,s)}function Yx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Cd,s)}function Zx(i){switch(i){case 5126:return Rx;case 35664:return Ix;case 35665:return Px;case 35666:return Lx;case 35674:return Dx;case 35675:return Nx;case 35676:return Ux;case 5124:case 35670:return Fx;case 35667:case 35671:return Ox;case 35668:case 35672:return zx;case 35669:case 35673:return Bx;case 5125:return kx;case 36294:return Gx;case 36295:return Vx;case 36296:return Hx;case 35678:case 36198:case 36298:case 36306:case 35682:return Wx;case 35679:case 36299:case 36307:return Xx;case 35680:case 36300:case 36308:case 36293:return qx;case 36289:case 36303:case 36311:case 36292:return Yx}}function Jx(i,e){i.uniform1fv(this.addr,e)}function Kx(i,e){let t=zr(e,this.size,2);i.uniform2fv(this.addr,t)}function $x(i,e){let t=zr(e,this.size,3);i.uniform3fv(this.addr,t)}function jx(i,e){let t=zr(e,this.size,4);i.uniform4fv(this.addr,t)}function Qx(i,e){let t=zr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function e_(i,e){let t=zr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function t_(i,e){let t=zr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function n_(i,e){i.uniform1iv(this.addr,e)}function i_(i,e){i.uniform2iv(this.addr,e)}function s_(i,e){i.uniform3iv(this.addr,e)}function r_(i,e){i.uniform4iv(this.addr,e)}function o_(i,e){i.uniform1uiv(this.addr,e)}function a_(i,e){i.uniform2uiv(this.addr,e)}function l_(i,e){i.uniform3uiv(this.addr,e)}function c_(i,e){i.uniform4uiv(this.addr,e)}function h_(i,e,t){let n=this.cache,s=e.length,r=Hl(t,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Wl(Ad):o=Td;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function u_(i,e,t){let n=this.cache,s=e.length,r=Hl(t,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Rd,r[o])}function f_(i,e,t){let n=this.cache,s=e.length,r=Hl(t,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Wl(Ed):o=Id;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function d_(i,e,t){let n=this.cache,s=e.length,r=Hl(t,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Cd,r[o])}function p_(i){switch(i){case 5126:return Jx;case 35664:return Kx;case 35665:return $x;case 35666:return jx;case 35674:return Qx;case 35675:return e_;case 35676:return t_;case 5124:case 35670:return n_;case 35667:case 35671:return i_;case 35668:case 35672:return s_;case 35669:case 35673:return r_;case 5125:return o_;case 36294:return a_;case 36295:return l_;case 36296:return c_;case 35678:case 36198:case 36298:case 36306:case 35682:return h_;case 35679:case 36299:case 36307:return u_;case 35680:case 36300:case 36308:case 36293:return f_;case 36289:case 36303:case 36311:case 36292:return d_}}var Th=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Zx(t.type)}},Ah=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=p_(t.type)}},Eh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Sh=/(\w+)(\])?(\[|\.)?/g;function cd(i,e){i.seq.push(e),i.map[e.id]=e}function m_(i,e,t){let n=i.name,s=n.length;for(Sh.lastIndex=0;;){let r=Sh.exec(n),o=Sh.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){cd(t,l===void 0?new Th(a,i,e):new Ah(a,i,e));break}else{let d=t.map[a];d===void 0&&(d=new Eh(a),cd(t,d)),t=d}}}var Or=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),c=e.getUniformLocation(t,a.name);m_(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function hd(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var g_=37297,x_=0;function __(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var ud=new je;function y_(i){dt._getMatrix(ud,dt.workingColorSpace,i);let e=`mat3( ${ud.elements.map(t=>t.toFixed(4))} )`;switch(dt.getTransfer(i)){case Qr:return[e,"LinearTransferOETF"];case Tt:return[e,"sRGBTransferOETF"];default:return Je("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function fd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+__(i.getShaderSource(e),a)}else return r}function v_(i,e){let t=y_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var M_={[Zc]:"Linear",[Jc]:"Reinhard",[Kc]:"Cineon",[$c]:"ACESFilmic",[Qc]:"AgX",[eh]:"Neutral",[jc]:"Custom"};function b_(i,e){let t=M_[e];return t===void 0?(Je("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var kl=new X;function S_(){dt.getLuminanceCoefficients(kl);let i=kl.x.toFixed(4),e=kl.y.toFixed(4),t=kl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function w_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Co).join(`
`)}function T_(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function A_(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Co(i){return i!==""}function dd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function pd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var E_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ch(i){return i.replace(E_,C_)}function C_(i,e){let t=lt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Ch(t)}var R_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function md(i){return i.replace(R_,I_)}function I_(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function gd(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var P_={[Ns]:"SHADOWMAP_TYPE_PCF",[Lr]:"SHADOWMAP_TYPE_VSM"};function L_(i){return P_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var D_={[Nr]:"ENVMAP_MODE_REFRACTION"};function N_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":D_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var U_={[ja]:"ENVMAP_BLENDING_MULTIPLY",[Df]:"ENVMAP_BLENDING_MIX",[Nf]:"ENVMAP_BLENDING_ADD"};function F_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":U_[i.combine]||"ENVMAP_BLENDING_NONE"}function O_(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=L_(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=N_(t),d=F_(t),h=w_(t),m=T_(r),g=s.createProgram(),M,f,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(M=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Co).join(`
`),M.length>0&&(M+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Co).join(`
`),f.length>0&&(f+=`
`)):(M=[gd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Co).join(`
`),f=[gd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==yi?"#define TONE_MAPPING":"",t.toneMapping!==yi?lt.tonemapping_pars_fragment:"",t.toneMapping!==yi?b_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",lt.colorspace_pars_fragment,v_("linearToOutputTexel",t.outputColorSpace),S_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Co).join(`
`)),o=Ch(o),o=dd(o,t),o=pd(o,t),a=Ch(a),a=dd(a,t),a=pd(a,t),o=md(o),a=md(a),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,M=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,f=["#define varying in",t.glslVersion===uh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===uh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let x=p+M+o,y=p+f+a,v=hd(s,s.VERTEX_SHADER,x),S=hd(s,s.FRAGMENT_SHADER,y);s.attachShader(g,v),s.attachShader(g,S),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function w(E){if(i.debug.checkShaderErrors){let F=s.getProgramInfoLog(g)||"",N=s.getShaderInfoLog(v)||"",L=s.getShaderInfoLog(S)||"",R=F.trim(),U=N.trim(),V=L.trim(),G=!0,P=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,v,S);else{let D=fd(s,v,"vertex"),$=fd(s,S,"fragment");$e("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+R+`
`+D+`
`+$)}else R!==""?Je("WebGLProgram: Program Info Log:",R):(U===""||V==="")&&(P=!1);P&&(E.diagnostics={runnable:G,programLog:R,vertexShader:{log:U,prefix:M},fragmentShader:{log:V,prefix:f}})}s.deleteShader(v),s.deleteShader(S),_=new Or(s,g),b=A_(s,g)}let _;this.getUniforms=function(){return _===void 0&&w(this),_};let b;this.getAttributes=function(){return b===void 0&&w(this),b};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(g,g_)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=x_++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=v,this.fragmentShader=S,this}var z_=0,Rh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Ih(e),t.set(e,n)),n}},Ih=class{constructor(e){this.id=z_++,this.code=e,this.usedTimes=0}};function B_(i){return i===us||i===wo||i===To}function k_(i,e,t,n,s,r){let o=new to,a=new Rh,c=new Set,l=[],u=new Map,d=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(_){return c.add(_),_===0?"uv":`uv${_}`}function g(_,b,I,E,F,N){let L=E.fog,R=F.geometry,U=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?E.environment:null,V=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,G=e.get(_.envMap||U,V),P=h[_.type],D=n.precision;_.precision!==null&&(D=n.getMaxPrecision(_.precision),D!==_.precision&&Je("WebGLProgram.getParameters:",_.precision,"not supported, using",D,"instead."));let $=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,oe=$!==void 0?$.length:0,fe=0;R.morphAttributes.position!==void 0&&(fe=1),R.morphAttributes.normal!==void 0&&(fe=2),R.morphAttributes.color!==void 0&&(fe=3);let De,ne,ve,Ie;if(P){let Ae=Mi[P];De=Ae.vertexShader,ne=Ae.fragmentShader}else{De=_.vertexShader,ne=_.fragmentShader;let Ae=a.getVertexShaderStage(_),At=a.getFragmentShaderStage(_);a.update(_,Ae,At),ve=Ae.id,Ie=At.id}let Fe=i.getRenderTarget(),pe=i.state.buffers.depth.getReversed(),Ze=F.isInstancedMesh===!0,Dt=F.isBatchedMesh===!0,We=!!_.map,te=!!_.matcap,q=!!G,K=q&&G.isPMREMTexture===!0,ge=!!_.aoMap,le=!!_.lightMap,St=!!_.bumpMap&&_.wireframe===!1,vt=!!_.normalMap,Oe=!!_.displacementMap,wt=!!_.emissiveMap,Vt=!!_.metalnessMap,yn=!!_.roughnessMap,cn=_.anisotropy>0,H=_.clearcoat>0,en=_.diffuseRoughness>0,xt=_.dispersion>0,Pt=_.retroreflectivity>0,Me=_.iridescence>0,zt=_.sheen>0,ze=_.transmission>0,Z=cn&&!!_.anisotropyMap,C=H&&!!_.clearcoatMap,T=H&&!!_.clearcoatNormalMap,W=H&&!!_.clearcoatRoughnessMap,he=en&&!!_.diffuseRoughnessMap,Q=Me&&!!_.iridescenceMap,ue=Me&&!!_.iridescenceThicknessMap,ye=zt&&!!_.sheenColorMap,re=zt&&!!_.sheenRoughnessMap,se=!!_.specularMap,me=!!_.specularColorMap,O=!!_.specularIntensityMap,ae=ze&&!!_.transmissionMap,ie=ze&&!!_.thicknessMap,Se=!!_.gradientMap,xe=!!_.alphaMap,be=_.alphaTest>0,Ve=!!_.alphaHash,ot=!!_.extensions,de=yi;_.toneMapped&&(Fe===null||Fe.isXRRenderTarget===!0)&&(de=i.toneMapping);let Xe=K?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,nt={shaderID:P,shaderType:_.type,shaderName:_.name,vertexShader:De,fragmentShader:ne,defines:_.defines,customVertexShaderID:ve,customFragmentShaderID:Ie,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:D,batching:Dt,batchingColor:Dt&&F._colorsTexture!==null,instancing:Ze,instancingColor:Ze&&F.instanceColor!==null,instancingMorph:Ze&&F.morphTexture!==null,outputColorSpace:Fe===null?i.outputColorSpace:Fe.isXRRenderTarget===!0?Fe.texture.colorSpace:dt.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:We,matcap:te,envMap:q,envMapMode:q&&G.mapping,envMapPMREM:K,envMapMaxLod:K?Xe.length-1:null,envMapSize:K?Xe[0].width:null,aoMap:ge,lightMap:le,bumpMap:St,normalMap:vt,displacementMap:Oe,emissiveMap:wt,normalMapObjectSpace:vt&&_.normalMapType===Of,normalMapTangentSpace:vt&&_.normalMapType===zl,packedNormalMap:vt&&_.normalMapType===zl&&B_(_.normalMap.format),metalnessMap:Vt,roughnessMap:yn,anisotropy:cn,anisotropyMap:Z,clearcoat:H,clearcoatMap:C,clearcoatNormalMap:T,clearcoatRoughnessMap:W,diffuseRoughness:en,diffuseRoughnessMap:he,dispersion:xt,retroreflection:Pt,iridescence:Me,iridescenceMap:Q,iridescenceThicknessMap:ue,sheen:zt,sheenColorMap:ye,sheenRoughnessMap:re,specularMap:se,specularColorMap:me,specularIntensityMap:O,transmission:ze,transmissionMap:ae,thicknessMap:ie,gradientMap:Se,opaque:_.transparent===!1&&_.blending===Dr&&_.alphaToCoverage===!1,alphaMap:xe,alphaTest:be,alphaHash:Ve,combine:_.combine,mapUv:We&&m(_.map.channel),aoMapUv:ge&&m(_.aoMap.channel),lightMapUv:le&&m(_.lightMap.channel),bumpMapUv:St&&m(_.bumpMap.channel),normalMapUv:vt&&m(_.normalMap.channel),displacementMapUv:Oe&&m(_.displacementMap.channel),emissiveMapUv:wt&&m(_.emissiveMap.channel),metalnessMapUv:Vt&&m(_.metalnessMap.channel),roughnessMapUv:yn&&m(_.roughnessMap.channel),anisotropyMapUv:Z&&m(_.anisotropyMap.channel),clearcoatMapUv:C&&m(_.clearcoatMap.channel),clearcoatNormalMapUv:T&&m(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&m(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:he&&m(_.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&m(_.iridescenceMap.channel),iridescenceThicknessMapUv:ue&&m(_.iridescenceThicknessMap.channel),sheenColorMapUv:ye&&m(_.sheenColorMap.channel),sheenRoughnessMapUv:re&&m(_.sheenRoughnessMap.channel),specularMapUv:se&&m(_.specularMap.channel),specularColorMapUv:me&&m(_.specularColorMap.channel),specularIntensityMapUv:O&&m(_.specularIntensityMap.channel),transmissionMapUv:ae&&m(_.transmissionMap.channel),thicknessMapUv:ie&&m(_.thicknessMap.channel),alphaMapUv:xe&&m(_.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(vt||cn),vertexNormals:!!R.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!R.attributes.uv&&(We||xe),fog:!!L,useFog:_.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||R.attributes.normal===void 0&&vt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:pe,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:R.attributes.position!==void 0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:oe,morphTextureStride:fe,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:N.filter(Ae=>Ae.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:de,decodeVideoTexture:We&&_.map.isVideoTexture===!0&&dt.getTransfer(_.map.colorSpace)===Tt,decodeVideoTextureEmissive:wt&&_.emissiveMap.isVideoTexture===!0&&dt.getTransfer(_.emissiveMap.colorSpace)===Tt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===_n,flipSided:_.side===xn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:ot&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ot&&_.extensions.multiDraw===!0||Dt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return nt.vertexUv1s=c.has(1),nt.vertexUv2s=c.has(2),nt.vertexUv3s=c.has(3),c.clear(),nt}function M(_){let b=[];if(_.shaderID?b.push(_.shaderID):(b.push(_.customVertexShaderID),b.push(_.customFragmentShaderID)),_.defines!==void 0)for(let I in _.defines)b.push(I),b.push(_.defines[I]);return _.isRawShaderMaterial===!1&&(f(b,_),p(b,_),b.push(i.outputColorSpace)),b.push(_.customProgramCacheKey),b.join()}function f(_,b){_.push(b.precision),_.push(b.outputColorSpace),_.push(b.envMapMode),_.push(b.envMapPMREM),_.push(b.envMapMaxLod),_.push(b.envMapSize),_.push(b.mapUv),_.push(b.alphaMapUv),_.push(b.lightMapUv),_.push(b.aoMapUv),_.push(b.bumpMapUv),_.push(b.normalMapUv),_.push(b.displacementMapUv),_.push(b.emissiveMapUv),_.push(b.metalnessMapUv),_.push(b.roughnessMapUv),_.push(b.anisotropyMapUv),_.push(b.clearcoatMapUv),_.push(b.clearcoatNormalMapUv),_.push(b.clearcoatRoughnessMapUv),_.push(b.diffuseRoughnessMapUv),_.push(b.iridescenceMapUv),_.push(b.iridescenceThicknessMapUv),_.push(b.sheenColorMapUv),_.push(b.sheenRoughnessMapUv),_.push(b.specularMapUv),_.push(b.specularColorMapUv),_.push(b.specularIntensityMapUv),_.push(b.transmissionMapUv),_.push(b.thicknessMapUv),_.push(b.combine),_.push(b.fogExp2),_.push(b.sizeAttenuation),_.push(b.morphTargetsCount),_.push(b.numSunLights),_.push(b.numDirLights),_.push(b.numPointLights),_.push(b.numSpotLights),_.push(b.numSpotLightMaps),_.push(b.numHemiLights),_.push(b.numRectAreaLights),_.push(b.numSunLightShadows),_.push(b.numDirLightShadows),_.push(b.numPointLightShadows),_.push(b.numSpotLightShadows),_.push(b.numSpotLightShadowsWithMaps),_.push(b.numLightProbes),_.push(b.numLightProbeGrids),_.push(b.shadowMapType),_.push(b.toneMapping),_.push(b.numClippingPlanes),_.push(b.numClipIntersection),_.push(b.depthPacking)}function p(_,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function x(_){let b=h[_.type],I;if(b){let E=Mi[b];I=$f.clone(E.uniforms)}else I=_.uniforms;return I}function y(_,b){let I=u.get(b);return I!==void 0?++I.usedTimes:(I=new O_(i,b,_,s),l.push(I),u.set(b,I)),I}function v(_){if(--_.usedTimes===0){let b=l.indexOf(_);l[b]=l[l.length-1],l.pop(),u.delete(_.cacheKey),_.destroy()}}function S(_){a.remove(_)}function w(){a.dispose()}return{getParameters:g,getProgramCacheKey:M,getUniforms:x,acquireProgram:y,releaseProgram:v,releaseShaderCache:S,programs:l,dispose:w}}function G_(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function V_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function xd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function _d(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(h){let m=0;return h.isInstancedMesh&&(m+=2),h.isSkinnedMesh&&(m+=1),m}function a(h,m,g,M,f,p){let x=i[e];return x===void 0?(x={id:h.id,object:h,geometry:m,material:g,materialVariant:o(h),groupOrder:M,renderOrder:h.renderOrder,z:f,group:p},i[e]=x):(x.id=h.id,x.object=h,x.geometry=m,x.material=g,x.materialVariant=o(h),x.groupOrder=M,x.renderOrder=h.renderOrder,x.z=f,x.group=p),e++,x}function c(h,m,g,M,f,p,x){x.reversedDepth===!0&&(f=-f);let y=a(h,m,g,M,f,p);g.transmission>0?n.push(y):g.transparent===!0?s.push(y):t.push(y)}function l(h,m,g,M,f,p){let x=a(h,m,g,M,f,p);g.transmission>0?n.unshift(x):g.transparent===!0?s.unshift(x):t.unshift(x)}function u(h,m){t.length>1&&t.sort(h||V_),n.length>1&&n.sort(m||xd),s.length>1&&s.sort(m||xd)}function d(){for(let h=e,m=i.length;h<m;h++){let g=i[h];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:d,sort:u}}function H_(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new _d,i.set(n,[o])):s>=r.length?(o=new _d,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function W_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new X,color:new Ke};break;case"SpotLight":t={position:new X,direction:new X,color:new Ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new X,color:new Ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new X,skyColor:new Ke,groundColor:new Ke};break;case"RectAreaLight":t={color:new Ke,position:new X,halfWidth:new X,halfHeight:new X};break}return i[e.id]=t,t}}}function X_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var q_=0;function Y_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Z_(i){let e=new W_,t=X_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new X);let s=new X,r=new It,o=new It;function a(l){let u=0,d=0,h=0;for(let N=0;N<9;N++)n.probe[N].set(0,0,0);let m=0,g=0,M=0,f=0,p=0,x=0,y=0,v=0,S=0,w=0,_=0,b=0,I=0,E=0;l.sort(Y_);for(let N=0,L=l.length;N<L;N++){let R=l[N],U=R.color,V=R.intensity,G=R.distance,P=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===us?P=R.shadow.map.texture:P=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)u+=U.r*V,d+=U.g*V,h+=U.b*V;else if(R.isLightProbe){for(let D=0;D<9;D++)n.probe[D].addScaledVector(R.sh.coefficients[D],V);E++}else if(R.isSunLight){let D=e.get(R);if(D.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let $=R.shadow,oe=t.get(R);oe.shadowIntensity=$.intensity,oe.shadowBias=$.bias,oe.shadowNormalBias=$.normalBias,oe.shadowRadius=$.radius,oe.shadowMapSize.copy($.mapSize).multiply($.getFrameExtents()),n.sunShadow[g]=oe,n.sunShadowMap[g]=P;let fe=$.getViewportCount();for(let De=0;De<fe;De++)n.sunShadowMatrix[M+De]=$.getMatrix(De),n.sunShadowCascade[M+De]=$._cascadeData[De];M+=fe,g++}n.sun[m]=D,m++}else if(R.isDirectionalLight){let D=e.get(R);if(D.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let $=R.shadow,oe=t.get(R);oe.shadowIntensity=$.intensity,oe.shadowBias=$.bias,oe.shadowNormalBias=$.normalBias,oe.shadowRadius=$.radius,oe.shadowMapSize=$.mapSize,n.directionalShadow[f]=oe,n.directionalShadowMap[f]=P,n.directionalShadowMatrix[f]=R.shadow.matrix,S++}n.directional[f]=D,f++}else if(R.isSpotLight){let D=e.get(R);D.position.setFromMatrixPosition(R.matrixWorld),D.color.copy(U).multiplyScalar(V),D.distance=G,D.coneCos=Math.cos(R.angle),D.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),D.decay=R.decay,n.spot[x]=D;let $=R.shadow;if(R.map&&(n.spotLightMap[b]=R.map,b++,$.updateMatrices(R),R.castShadow&&I++),n.spotLightMatrix[x]=$.matrix,R.castShadow){let oe=t.get(R);oe.shadowIntensity=$.intensity,oe.shadowBias=$.bias,oe.shadowNormalBias=$.normalBias,oe.shadowRadius=$.radius,oe.shadowMapSize=$.mapSize,n.spotShadow[x]=oe,n.spotShadowMap[x]=P,_++}x++}else if(R.isRectAreaLight){let D=e.get(R);D.color.copy(U).multiplyScalar(V),D.halfWidth.set(R.width*.5,0,0),D.halfHeight.set(0,R.height*.5,0),n.rectArea[y]=D,y++}else if(R.isPointLight){let D=e.get(R);if(D.color.copy(R.color).multiplyScalar(R.intensity),D.distance=R.distance,D.decay=R.decay,R.castShadow){let $=R.shadow,oe=t.get(R);oe.shadowIntensity=$.intensity,oe.shadowBias=$.bias,oe.shadowNormalBias=$.normalBias,oe.shadowRadius=$.radius,oe.shadowMapSize=$.mapSize,oe.shadowCameraNear=$.camera.near,oe.shadowCameraFar=$.camera.far,n.pointShadow[p]=oe,n.pointShadowMap[p]=P,n.pointShadowMatrix[p]=R.shadow.matrix,w++}n.point[p]=D,p++}else if(R.isHemisphereLight){let D=e.get(R);D.skyColor.copy(R.color).multiplyScalar(V),D.groundColor.copy(R.groundColor).multiplyScalar(V),n.hemi[v]=D,v++}}y>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ee.LTC_FLOAT_1,n.rectAreaLTC2=Ee.LTC_FLOAT_2):(n.rectAreaLTC1=Ee.LTC_HALF_1,n.rectAreaLTC2=Ee.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=h;let F=n.hash;(F.sunLength!==m||F.directionalLength!==f||F.pointLength!==p||F.spotLength!==x||F.rectAreaLength!==y||F.hemiLength!==v||F.numSunShadows!==g||F.numDirectionalShadows!==S||F.numPointShadows!==w||F.numSpotShadows!==_||F.numSpotMaps!==b||F.numLightProbes!==E)&&(n.sun.length=m,n.directional.length=f,n.spot.length=x,n.rectArea.length=y,n.point.length=p,n.hemi.length=v,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=M,n.sunShadowCascade.length=M,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+b-I,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=I,n.numLightProbes=E,F.sunLength=m,F.directionalLength=f,F.pointLength=p,F.spotLength=x,F.rectAreaLength=y,F.hemiLength=v,F.numSunShadows=g,F.numDirectionalShadows=S,F.numPointShadows=w,F.numSpotShadows=_,F.numSpotMaps=b,F.numLightProbes=E,n.version=q_++)}function c(l,u){let d=0,h=0,m=0,g=0,M=0,f=0,p=u.matrixWorldInverse;for(let x=0,y=l.length;x<y;x++){let v=l[x];if(v.isSunLight){let S=n.sun[d];S.direction.setFromMatrixPosition(v.matrixWorld),S.direction.transformDirection(p),d++}else if(v.isDirectionalLight){let S=n.directional[h];S.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(p),h++}else if(v.isSpotLight){let S=n.spot[g];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(p),S.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(p),g++}else if(v.isRectAreaLight){let S=n.rectArea[M];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(p),o.identity(),r.copy(v.matrixWorld),r.premultiply(p),o.extractRotation(r),S.halfWidth.set(v.width*.5,0,0),S.halfHeight.set(0,v.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),M++}else if(v.isPointLight){let S=n.point[m];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(p),m++}else if(v.isHemisphereLight){let S=n.hemi[f];S.direction.setFromMatrixPosition(v.matrixWorld),S.direction.transformDirection(p),f++}}}return{setup:a,setupView:c,state:n}}function yd(i){let e=new Z_(i),t=[],n=[],s=[];function r(d){u.camera=d,t.length=0,n.length=0,s.length=0}function o(d){d.isLightProbeGrid?s.push(d):t.push(d)}function a(d){n.push(d)}function c(){e.setup(t),s.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function l(d){e.setupView(t,d)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function J_(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new yd(i),e.set(s,[a])):r>=o.length?(a=new yd(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var K_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,$_=`uniform sampler2D shadow_pass;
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
}`,j_=[new X(1,0,0),new X(-1,0,0),new X(0,1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1)],Q_=[new X(0,-1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1),new X(0,-1,0),new X(0,-1,0)],vd=new It,Eo=new X,wh=new X;function ey(i,e,t){let n=new rs,s=new it,r=new it,o=new Ot,a=new za,c=new Ba,l={},u=t.maxTextureSize,d={[hs]:xn,[xn]:hs,[_n]:_n},h=new zn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new it},radius:{value:4}},vertexShader:K_,fragmentShader:$_}),m=h.clone();m.defines.HORIZONTAL_PASS=1;let g=new Ht;g.setAttribute("position",new tn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new Ut(g,h),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ns;let p=this.type;this.render=function(w,_,b){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||w.length===0)return;this.type===pf&&(Je("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ns);let I=i.getRenderTarget(),E=i.getActiveCubeFace(),F=i.getActiveMipmapLevel(),N=i.state;N.setBlending(Us),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let L=p!==this.type;L&&_.traverse(function(R){R.material&&(Array.isArray(R.material)?R.material.forEach(U=>U.needsUpdate=!0):R.material.needsUpdate=!0)});for(let R=0,U=w.length;R<U;R++){let V=w[R],G=V.shadow;if(G===void 0){Je("WebGLShadowMap:",V,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let P=G.getFrameExtents();s.multiply(P),r.copy(G.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/P.x),s.x=r.x*P.x,G.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/P.y),s.y=r.y*P.y,G.mapSize.y=r.y));let D=i.state.buffers.depth.getReversed();if(G.camera._reversedDepth=D,G.map===null||L===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===Lr){if(V.isPointLight){Je("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new Ln(s.x,s.y,{format:us,type:ci,minFilter:gn,magFilter:gn,generateMipmaps:!1}),G.map.texture.name=V.name+".shadowMap",G.map.depthTexture=new Bi(s.x,s.y,$n),G.map.depthTexture.name=V.name+".shadowMapDepth",G.map.depthTexture.format=Ui,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=pn,G.map.depthTexture.magFilter=pn}else V.isPointLight?(G.map=new Ro(s.x),G.map.depthTexture=new ao(s.x,li)):(G.map=new Ln(s.x,s.y),G.map.depthTexture=new Bi(s.x,s.y,li)),G.map.depthTexture.name=V.name+".shadowMap",G.map.depthTexture.format=Ui,this.type===Ns?(G.map.depthTexture.compareFunction=D?ch:lh,G.map.depthTexture.minFilter=gn,G.map.depthTexture.magFilter=gn):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=pn,G.map.depthTexture.magFilter=pn);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==s.x||G.map.height!==s.y)&&G.map.setSize(s.x,s.y);let $=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();V.isPointLight!==!0&&G.updateMatrices(V,b);let oe=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:b.layers;for(let fe=0;fe<$;fe++){let De=G.getCamera(fe);if(V.isPointLight){let ne=G.camera,ve=G.matrix,Ie=V.distance||ne.far;Ie!==ne.far&&(ne.far=Ie,ne.updateProjectionMatrix()),Eo.setFromMatrixPosition(V.matrixWorld),ne.position.copy(Eo),wh.copy(ne.position),wh.add(j_[fe]),ne.up.copy(Q_[fe]),ne.lookAt(wh),ne.updateMatrixWorld(),ve.makeTranslation(-Eo.x,-Eo.y,-Eo.z),vd.multiplyMatrices(ne.projectionMatrix,ne.matrixWorldInverse),G._frustum.setFromProjectionMatrix(vd,ne.coordinateSystem,ne.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)i.setRenderTarget(G.map,fe),i.clear();else{fe===0&&(i.setRenderTarget(G.map),i.clear());let ne=G.getViewport(fe);o.set(r.x*ne.x,r.y*ne.y,r.x*ne.z,r.y*ne.w),N.viewport(o)}n=G.getFrustum(fe),v(_,b,De,V,oe,this.type)}G.isPointLightShadow!==!0&&this.type===Lr&&x(G,b),G.needsUpdate=!1}p=this.type,f.needsUpdate=!1,i.setRenderTarget(I,E,F)};function x(w,_){let b=e.update(M);h.defines.VSM_SAMPLES!==w.blurSamples&&(h.defines.VSM_SAMPLES=w.blurSamples,m.defines.VSM_SAMPLES=w.blurSamples,h.needsUpdate=!0,m.needsUpdate=!0),w.mapPass===null?w.mapPass=new Ln(s.x,s.y,{format:us,type:ci}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),h.uniforms.shadow_pass.value=w.map.depthTexture,h.uniforms.resolution.value.set(w.map.width,w.map.height),h.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(_,null,b,h,M,null),m.uniforms.shadow_pass.value=w.mapPass.texture,m.uniforms.resolution.value.set(w.map.width,w.map.height),m.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(_,null,b,m,M,null)}function y(w,_,b,I){let E=null,F=b.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(F!==void 0)E=F;else if(E=b.isPointLight===!0?c:a,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let N=E.uuid,L=_.uuid,R=l[N];R===void 0&&(R={},l[N]=R);let U=R[L];U===void 0&&(U=E.clone(),R[L]=U,_.addEventListener("dispose",S)),E=U}if(E.visible=_.visible,E.wireframe=_.wireframe,I===Lr?E.side=_.shadowSide!==null?_.shadowSide:_.side:E.side=_.shadowSide!==null?_.shadowSide:d[_.side],E.alphaMap=_.alphaMap,E.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,E.map=_.map,E.clipShadows=_.clipShadows,E.clippingPlanes=_.clippingPlanes,E.clipIntersection=_.clipIntersection,E.displacementMap=_.displacementMap,E.displacementScale=_.displacementScale,E.displacementBias=_.displacementBias,E.wireframeLinewidth=_.wireframeLinewidth,E.linewidth=_.linewidth,b.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let N=i.properties.get(E);N.light=b}return E}function v(w,_,b,I,E,F){if(w.visible===!1)return;if(w.layers.test(E)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&F===Lr)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,w.matrixWorld);let R=e.update(w),U=w.material;if(Array.isArray(U)){let V=R.groups;for(let G=0,P=V.length;G<P;G++){let D=V[G],$=U[D.materialIndex];if($&&$.visible){let oe=y(w,$,I,F);w.onBeforeShadow(i,w,_,b,R,oe,D),i.renderBufferDirect(b,null,R,oe,w,D),w.onAfterShadow(i,w,_,b,R,oe,D)}}}else if(U.visible){let V=y(w,U,I,F);w.onBeforeShadow(i,w,_,b,R,V,null),i.renderBufferDirect(b,null,R,V,w,null),w.onAfterShadow(i,w,_,b,R,V,null)}}let L=w.children;for(let R=0,U=L.length;R<U;R++)v(L[R],_,b,I,E,F)}function S(w){w.target.removeEventListener("dispose",S);for(let b in l){let I=l[b],E=w.target.uuid;E in I&&(I[E].dispose(),delete I[E])}}}function ty(i,e){function t(){let O=!1,ae=new Ot,ie=null,Se=new Ot(0,0,0,0);return{setMask:function(xe){ie!==xe&&!O&&(i.colorMask(xe,xe,xe,xe),ie=xe)},setLocked:function(xe){O=xe},setClear:function(xe,be,Ve,ot,de){de===!0&&(xe*=ot,be*=ot,Ve*=ot),ae.set(xe,be,Ve,ot),Se.equals(ae)===!1&&(i.clearColor(xe,be,Ve,ot),Se.copy(ae))},reset:function(){O=!1,ie=null,Se.set(-1,0,0,0)}}}function n(){let O=!1,ae=!1,ie=null,Se=null,xe=null;return{setReversed:function(be){if(ae!==be){let Ve=e.get("EXT_clip_control");be?Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.ZERO_TO_ONE_EXT):Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.NEGATIVE_ONE_TO_ONE_EXT),ae=be;let ot=xe;xe=null,this.setClear(ot)}},getReversed:function(){return ae},setTest:function(be){be?pe(i.DEPTH_TEST):Ze(i.DEPTH_TEST)},setMask:function(be){ie!==be&&!O&&(i.depthMask(be),ie=be)},setFunc:function(be){if(ae&&(be=Zf[be]),Se!==be){switch(be){case Sa:i.depthFunc(i.NEVER);break;case wa:i.depthFunc(i.ALWAYS);break;case Ta:i.depthFunc(i.LESS);break;case pr:i.depthFunc(i.LEQUAL);break;case Aa:i.depthFunc(i.EQUAL);break;case Ea:i.depthFunc(i.GEQUAL);break;case Ca:i.depthFunc(i.GREATER);break;case Ra:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Se=be}},setLocked:function(be){O=be},setClear:function(be){xe!==be&&(xe=be,ae&&(be=1-be),i.clearDepth(be))},reset:function(){O=!1,ie=null,Se=null,xe=null,ae=!1}}}function s(){let O=!1,ae=null,ie=null,Se=null,xe=null,be=null,Ve=null,ot=null,de=null;return{setTest:function(Xe){O||(Xe?pe(i.STENCIL_TEST):Ze(i.STENCIL_TEST))},setMask:function(Xe){ae!==Xe&&!O&&(i.stencilMask(Xe),ae=Xe)},setFunc:function(Xe,nt,Ae){(ie!==Xe||Se!==nt||xe!==Ae)&&(i.stencilFunc(Xe,nt,Ae),ie=Xe,Se=nt,xe=Ae)},setOp:function(Xe,nt,Ae){(be!==Xe||Ve!==nt||ot!==Ae)&&(i.stencilOp(Xe,nt,Ae),be=Xe,Ve=nt,ot=Ae)},setLocked:function(Xe){O=Xe},setClear:function(Xe){de!==Xe&&(i.clearStencil(Xe),de=Xe)},reset:function(){O=!1,ae=null,ie=null,Se=null,xe=null,be=null,Ve=null,ot=null,de=null}}}let r=new t,o=new n,a=new s,c={},l=new WeakMap,u={},d={},h={},m=new WeakMap,g=[],M=null,f=!1,p=null,x=null,y=null,v=null,S=null,w=null,_=null,b=new Ke(0,0,0),I=0,E=!1,F=null,N=null,L=null,R=null,U=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,P=0,D=i.getParameter(i.VERSION);D.indexOf("WebGL")!==-1?(P=parseFloat(/^WebGL (\d)/.exec(D)[1]),G=P>=1):D.indexOf("OpenGL ES")!==-1&&(P=parseFloat(/^OpenGL ES (\d)/.exec(D)[1]),G=P>=2);let $=null,oe={},fe=i.getParameter(i.SCISSOR_BOX),De=i.getParameter(i.VIEWPORT),ne=new Ot().fromArray(fe),ve=new Ot().fromArray(De);function Ie(O,ae,ie,Se){let xe=new Uint8Array(4),be=i.createTexture();i.bindTexture(O,be),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ve=0;Ve<ie;Ve++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(ae,0,i.RGBA,1,1,Se,0,i.RGBA,i.UNSIGNED_BYTE,xe):i.texImage2D(ae+Ve,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,xe);return be}let Fe={};Fe[i.TEXTURE_2D]=Ie(i.TEXTURE_2D,i.TEXTURE_2D,1),Fe[i.TEXTURE_CUBE_MAP]=Ie(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Fe[i.TEXTURE_2D_ARRAY]=Ie(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Fe[i.TEXTURE_3D]=Ie(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),pe(i.DEPTH_TEST),o.setFunc(pr),St(!1),vt(Hc),pe(i.CULL_FACE),ge(Us);function pe(O){u[O]!==!0&&(i.enable(O),u[O]=!0)}function Ze(O){u[O]!==!1&&(i.disable(O),u[O]=!1)}function Dt(O,ae){return h[O]!==ae?(i.bindFramebuffer(O,ae),h[O]=ae,O===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=ae),O===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=ae),!0):!1}function We(O,ae){let ie=g,Se=!1;if(O){ie=m.get(ae),ie===void 0&&(ie=[],m.set(ae,ie));let xe=O.textures;if(ie.length!==xe.length||ie[0]!==i.COLOR_ATTACHMENT0){for(let be=0,Ve=xe.length;be<Ve;be++)ie[be]=i.COLOR_ATTACHMENT0+be;ie.length=xe.length,Se=!0}}else ie[0]!==i.BACK&&(ie[0]=i.BACK,Se=!0);Se&&i.drawBuffers(ie)}function te(O){return M!==O?(i.useProgram(O),M=O,!0):!1}let q={[Fs]:i.FUNC_ADD,[gf]:i.FUNC_SUBTRACT,[xf]:i.FUNC_REVERSE_SUBTRACT};q[_f]=i.MIN,q[yf]=i.MAX;let K={[vf]:i.ZERO,[Mf]:i.ONE,[bf]:i.SRC_COLOR,[qc]:i.SRC_ALPHA,[Cf]:i.SRC_ALPHA_SATURATE,[Af]:i.DST_COLOR,[wf]:i.DST_ALPHA,[Sf]:i.ONE_MINUS_SRC_COLOR,[Yc]:i.ONE_MINUS_SRC_ALPHA,[Ef]:i.ONE_MINUS_DST_COLOR,[Tf]:i.ONE_MINUS_DST_ALPHA,[Rf]:i.CONSTANT_COLOR,[If]:i.ONE_MINUS_CONSTANT_COLOR,[Pf]:i.CONSTANT_ALPHA,[Lf]:i.ONE_MINUS_CONSTANT_ALPHA};function ge(O,ae,ie,Se,xe,be,Ve,ot,de,Xe){if(O===Us){f===!0&&(Ze(i.BLEND),f=!1);return}if(f===!1&&(pe(i.BLEND),f=!0),O!==mf){if(O!==p||Xe!==E){if((x!==Fs||S!==Fs)&&(i.blendEquation(i.FUNC_ADD),x=Fs,S=Fs),Xe)switch(O){case Dr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _o:i.blendFunc(i.ONE,i.ONE);break;case Wc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Xc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:$e("WebGLState: Invalid blending: ",O);break}else switch(O){case Dr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _o:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Wc:$e("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Xc:$e("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:$e("WebGLState: Invalid blending: ",O);break}y=null,v=null,w=null,_=null,b.set(0,0,0),I=0,p=O,E=Xe}return}xe=xe||ae,be=be||ie,Ve=Ve||Se,(ae!==x||xe!==S)&&(i.blendEquationSeparate(q[ae],q[xe]),x=ae,S=xe),(ie!==y||Se!==v||be!==w||Ve!==_)&&(i.blendFuncSeparate(K[ie],K[Se],K[be],K[Ve]),y=ie,v=Se,w=be,_=Ve),(ot.equals(b)===!1||de!==I)&&(i.blendColor(ot.r,ot.g,ot.b,de),b.copy(ot),I=de),p=O,E=!1}function le(O,ae){O.side===_n?Ze(i.CULL_FACE):pe(i.CULL_FACE);let ie=O.side===xn;ae&&(ie=!ie),St(ie),O.blending===Dr&&O.transparent===!1?ge(Us):ge(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);let Se=O.stencilWrite;a.setTest(Se),Se&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),wt(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?pe(i.SAMPLE_ALPHA_TO_COVERAGE):Ze(i.SAMPLE_ALPHA_TO_COVERAGE)}function St(O){F!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),F=O)}function vt(O){O!==ff?(pe(i.CULL_FACE),O!==N&&(O===Hc?i.cullFace(i.BACK):O===df?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ze(i.CULL_FACE),N=O}function Oe(O){O!==L&&(G&&i.lineWidth(O),L=O)}function wt(O,ae,ie){O?(pe(i.POLYGON_OFFSET_FILL),(R!==ae||U!==ie)&&(R=ae,U=ie,o.getReversed()&&(ae=-ae,ie=-ie),i.polygonOffset(ae,ie))):Ze(i.POLYGON_OFFSET_FILL)}function Vt(O){O?pe(i.SCISSOR_TEST):Ze(i.SCISSOR_TEST)}function yn(O){O===void 0&&(O=i.TEXTURE0+V-1),$!==O&&(i.activeTexture(O),$=O)}function cn(O,ae,ie){ie===void 0&&($===null?ie=i.TEXTURE0+V-1:ie=$);let Se=oe[ie];Se===void 0&&(Se={type:void 0,texture:void 0},oe[ie]=Se),(Se.type!==O||Se.texture!==ae)&&($!==ie&&(i.activeTexture(ie),$=ie),i.bindTexture(O,ae||Fe[O]),Se.type=O,Se.texture=ae)}function H(){let O=oe[$];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function en(){try{i.compressedTexImage2D(...arguments)}catch(O){$e("WebGLState:",O)}}function xt(){try{i.compressedTexImage3D(...arguments)}catch(O){$e("WebGLState:",O)}}function Pt(){try{i.texSubImage2D(...arguments)}catch(O){$e("WebGLState:",O)}}function Me(){try{i.texSubImage3D(...arguments)}catch(O){$e("WebGLState:",O)}}function zt(){try{i.compressedTexSubImage2D(...arguments)}catch(O){$e("WebGLState:",O)}}function ze(){try{i.compressedTexSubImage3D(...arguments)}catch(O){$e("WebGLState:",O)}}function Z(){try{i.texStorage2D(...arguments)}catch(O){$e("WebGLState:",O)}}function C(){try{i.texStorage3D(...arguments)}catch(O){$e("WebGLState:",O)}}function T(){try{i.texImage2D(...arguments)}catch(O){$e("WebGLState:",O)}}function W(){try{i.texImage3D(...arguments)}catch(O){$e("WebGLState:",O)}}function he(O){return d[O]!==void 0?d[O]:i.getParameter(O)}function Q(O,ae){d[O]!==ae&&(i.pixelStorei(O,ae),d[O]=ae)}function ue(O){ne.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),ne.copy(O))}function ye(O){ve.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),ve.copy(O))}function re(O,ae){let ie=l.get(ae);ie===void 0&&(ie=new WeakMap,l.set(ae,ie));let Se=ie.get(O);Se===void 0&&(Se=i.getUniformBlockIndex(ae,O.name),i.uniformBlockBinding(ae,Se,Se),ie.set(O,Se))}function se(O,ae,ie){let xe=l.get(ae).get(O);c[xe]!==ie&&(i.bindBufferBase(i.UNIFORM_BUFFER,xe,ie),c[xe]=ie)}function me(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},d={},$=null,oe={},h={},c={},m=new WeakMap,g=[],M=null,f=!1,p=null,x=null,y=null,v=null,S=null,w=null,_=null,b=new Ke(0,0,0),I=0,E=!1,F=null,N=null,L=null,R=null,U=null,ne.set(0,0,i.canvas.width,i.canvas.height),ve.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:pe,disable:Ze,bindFramebuffer:Dt,drawBuffers:We,useProgram:te,setBlending:ge,setMaterial:le,setFlipSided:St,setCullFace:vt,setLineWidth:Oe,setPolygonOffset:wt,setScissorTest:Vt,activeTexture:yn,bindTexture:cn,unbindTexture:H,compressedTexImage2D:en,compressedTexImage3D:xt,texImage2D:T,texImage3D:W,pixelStorei:Q,getParameter:he,updateUBOMapping:re,uniformBlockBinding:se,texStorage2D:Z,texStorage3D:C,texSubImage2D:Pt,texSubImage3D:Me,compressedTexSubImage2D:zt,compressedTexSubImage3D:ze,scissor:ue,viewport:ye,reset:me}}function ny(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new it,u=new WeakMap,d=new Set,h,m=new WeakMap,g=new Set,M=new FinalizationRegistry(C=>g.delete(C)),f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(C,T){return f?new OffscreenCanvas(C,T):xr("canvas")}function x(C,T,W){let he=1,Q=Z(C);if((Q.width>W||Q.height>W)&&(he=W/Math.max(Q.width,Q.height)),he<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let ue=Math.floor(he*Q.width),ye=Math.floor(he*Q.height);h===void 0&&(h=p(ue,ye));let re=T?p(ue,ye):h;return re.width=ue,re.height=ye,re.getContext("2d").drawImage(C,0,0,ue,ye),Je("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+ue+"x"+ye+")."),re}else return"data"in C&&Je("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),C;return C}function y(C){return C.generateMipmaps}function v(C){i.generateMipmap(C)}function S(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(C,T,W,he,Q,ue=!1){if(C!==null){if(i[C]!==void 0)return i[C];Je("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let ye;he&&(ye=e.get("EXT_texture_norm16"),ye||Je("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let re=T;if(T===i.RED&&(W===i.FLOAT&&(re=i.R32F),W===i.HALF_FLOAT&&(re=i.R16F),W===i.UNSIGNED_BYTE&&(re=i.R8),W===i.UNSIGNED_SHORT&&ye&&(re=ye.R16_EXT),W===i.SHORT&&ye&&(re=ye.R16_SNORM_EXT)),T===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(re=i.R8UI),W===i.UNSIGNED_SHORT&&(re=i.R16UI),W===i.UNSIGNED_INT&&(re=i.R32UI),W===i.BYTE&&(re=i.R8I),W===i.SHORT&&(re=i.R16I),W===i.INT&&(re=i.R32I)),T===i.RG&&(W===i.FLOAT&&(re=i.RG32F),W===i.HALF_FLOAT&&(re=i.RG16F),W===i.UNSIGNED_BYTE&&(re=i.RG8),W===i.UNSIGNED_SHORT&&ye&&(re=ye.RG16_EXT),W===i.SHORT&&ye&&(re=ye.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(re=i.RG8UI),W===i.UNSIGNED_SHORT&&(re=i.RG16UI),W===i.UNSIGNED_INT&&(re=i.RG32UI),W===i.BYTE&&(re=i.RG8I),W===i.SHORT&&(re=i.RG16I),W===i.INT&&(re=i.RG32I)),T===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(re=i.RGB8UI),W===i.UNSIGNED_SHORT&&(re=i.RGB16UI),W===i.UNSIGNED_INT&&(re=i.RGB32UI),W===i.BYTE&&(re=i.RGB8I),W===i.SHORT&&(re=i.RGB16I),W===i.INT&&(re=i.RGB32I)),T===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(re=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(re=i.RGBA16UI),W===i.UNSIGNED_INT&&(re=i.RGBA32UI),W===i.BYTE&&(re=i.RGBA8I),W===i.SHORT&&(re=i.RGBA16I),W===i.INT&&(re=i.RGBA32I)),T===i.RGB&&(W===i.UNSIGNED_SHORT&&ye&&(re=ye.RGB16_EXT),W===i.SHORT&&ye&&(re=ye.RGB16_SNORM_EXT),W===i.UNSIGNED_INT_5_9_9_9_REV&&(re=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&(re=i.R11F_G11F_B10F)),T===i.RGBA){let se=ue?Qr:dt.getTransfer(Q);W===i.FLOAT&&(re=i.RGBA32F),W===i.HALF_FLOAT&&(re=i.RGBA16F),W===i.UNSIGNED_BYTE&&(re=se===Tt?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT&&ye&&(re=ye.RGBA16_EXT),W===i.SHORT&&ye&&(re=ye.RGBA16_SNORM_EXT),W===i.UNSIGNED_SHORT_4_4_4_4&&(re=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(re=i.RGB5_A1)}return(re===i.R16F||re===i.R32F||re===i.RG16F||re===i.RG32F||re===i.RGBA16F||re===i.RGBA32F)&&e.get("EXT_color_buffer_float"),re}function _(C,T){let W;return C?T===null||T===li||T===zs?W=i.DEPTH24_STENCIL8:T===$n?W=i.DEPTH32F_STENCIL8:T===Ur&&(W=i.DEPTH24_STENCIL8,Je("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===li||T===zs?W=i.DEPTH_COMPONENT24:T===$n?W=i.DEPTH_COMPONENT32F:T===Ur&&(W=i.DEPTH_COMPONENT16),W}function b(C,T){return y(C)===!0||C.isFramebufferTexture&&C.minFilter!==pn&&C.minFilter!==gn?Math.log2(Math.max(T.width,T.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?T.mipmaps.length:1}function I(C){let T=new WeakRef(C);n.get(C).__ref=T,g.add(T),M.register(C,T,T)}function E(C){let T=n.get(C).__ref;T!==void 0&&(g.delete(T),M.unregister(T))}function F(C){L(C.target)}function N(C){R(C.target)}function L(C){C.removeEventListener("dispose",F),E(C),V(C),C.isVideoTexture&&u.delete(C),C.isHTMLTexture&&d.delete(C)}function R(C){C.removeEventListener("dispose",N),E(C),P(C)}function U(){for(let C of g){let T=C.deref();T!==void 0&&(T.isRenderTarget===!0?R(T):L(T))}g.clear(),d.clear()}function V(C){let T=n.get(C);if(T.__webglInit===void 0)return;let W=C.source,he=m.get(W);if(he){let Q=he[T.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&G(C),Object.keys(he).length===0&&m.delete(W)}n.remove(C)}function G(C){let T=n.get(C);i.deleteTexture(T.__webglTexture);let W=C.source,he=m.get(W);delete he[T.__cacheKey],o.memory.textures--}function P(C){let T=n.get(C);T.__depthDisposeCallback&&T.__depthDisposeCallback();let W=C.depthTexture;if(W&&W.renderTarget===C&&L(W),C.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(T.__webglFramebuffer[Q]))for(let ue=0;ue<T.__webglFramebuffer[Q].length;ue++)i.deleteFramebuffer(T.__webglFramebuffer[Q][ue]);else i.deleteFramebuffer(T.__webglFramebuffer[Q]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[Q])}else{if(Array.isArray(T.__webglFramebuffer))for(let Q=0;Q<T.__webglFramebuffer.length;Q++)i.deleteFramebuffer(T.__webglFramebuffer[Q]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let Q=0;Q<T.__webglColorRenderbuffer.length;Q++)T.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[Q]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let he=C.textures;for(let Q=0,ue=he.length;Q<ue;Q++){let ye=n.get(he[Q]);ye.__webglTexture&&(i.deleteTexture(ye.__webglTexture),o.memory.textures--),n.remove(he[Q])}n.remove(C)}let D=0;function $(){D=0}function oe(){return D}function fe(C){D=C}function De(){let C=D;return C>=s.maxTextures&&Je("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),D+=1,C}function ne(C){let T=[];return T.push(C.wrapS),T.push(C.wrapT),T.push(C.wrapR||0),T.push(C.magFilter),T.push(C.minFilter),T.push(C.anisotropy),T.push(C.internalFormat),T.push(C.format),T.push(C.type),T.push(C.generateMipmaps),T.push(C.mipmapsAutoUpdate),T.push(C.premultiplyAlpha),T.push(C.flipY),T.push(C.unpackAlignment),T.push(C.colorSpace),T.join()}function ve(C,T){let W=n.get(C);if(C.isVideoTexture&&zt(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&W.__version!==C.version){let he=C.image;if(he===null)Je("WebGLRenderer: Texture marked for update but no image data found.");else if(he.complete===!1)Je("WebGLRenderer: Texture marked for update but image is incomplete");else{le(W,C,T);return}}else C.isExternalTexture&&(W.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+T)}function Ie(C,T){let W=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&W.__version!==C.version){le(W,C,T);return}else C.isExternalTexture&&(W.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+T)}function Fe(C,T){let W=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&W.__version!==C.version){le(W,C,T);return}t.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+T)}function pe(C,T){let W=n.get(C);if(C.version>0&&W.__version!==C.version){St(W,C,T);return}t.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+T)}let Ze={[ss]:i.REPEAT,[pi]:i.CLAMP_TO_EDGE,[mr]:i.MIRRORED_REPEAT},Dt={[pn]:i.NEAREST,[Uf]:i.NEAREST_MIPMAP_NEAREST,[yo]:i.NEAREST_MIPMAP_LINEAR,[gn]:i.LINEAR,[tl]:i.LINEAR_MIPMAP_NEAREST,[Gi]:i.LINEAR_MIPMAP_LINEAR},We={[Bf]:i.NEVER,[hh]:i.ALWAYS,[kf]:i.LESS,[lh]:i.LEQUAL,[Gf]:i.EQUAL,[ch]:i.GEQUAL,[Vf]:i.GREATER,[Hf]:i.NOTEQUAL};function te(C,T){if(T.type===$n&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===gn||T.magFilter===tl||T.magFilter===yo||T.magFilter===Gi||T.minFilter===gn||T.minFilter===tl||T.minFilter===yo||T.minFilter===Gi)&&Je("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,Ze[T.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,Ze[T.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,Ze[T.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,Dt[T.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,Dt[T.minFilter]),T.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,We[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===pn||T.minFilter!==yo&&T.minFilter!==Gi||T.type===$n&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let W=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function q(C,T){let W=!1;C.__webglInit===void 0&&(C.__webglInit=!0,T.addEventListener("dispose",F),I(T));let he=T.source,Q=m.get(he);Q===void 0&&(Q={},m.set(he,Q));let ue=ne(T);if(ue!==C.__cacheKey){Q[ue]===void 0&&(Q[ue]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,W=!0),Q[ue].usedTimes++;let ye=Q[C.__cacheKey];ye!==void 0&&(Q[C.__cacheKey].usedTimes--,ye.usedTimes===0&&G(T)),C.__cacheKey=ue,C.__webglTexture=Q[ue].texture}return W}function K(C,T,W){return Math.floor(Math.floor(C/W)/T)}function ge(C,T,W,he){let ue=C.updateRanges;if(ue.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,W,he,T.data);else{ue.sort((O,ae)=>O.start-ae.start);let ye=0;for(let O=1;O<ue.length;O++){let ae=ue[ye],ie=ue[O],Se=ae.start+ae.count,xe=K(ie.start,T.width,4),be=K(ae.start,T.width,4);ie.start<=Se+1&&xe===be&&K(ie.start+ie.count-1,T.width,4)===xe?ae.count=Math.max(ae.count,ie.start+ie.count-ae.start):(++ye,ue[ye]=ie)}ue.length=ye+1;let re=t.getParameter(i.UNPACK_ROW_LENGTH),se=t.getParameter(i.UNPACK_SKIP_PIXELS),me=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let O=0,ae=ue.length;O<ae;O++){let ie=ue[O],Se=Math.floor(ie.start/4),xe=Math.ceil(ie.count/4),be=Se%T.width,Ve=Math.floor(Se/T.width),ot=xe,de=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,be),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ve),t.texSubImage2D(i.TEXTURE_2D,0,be,Ve,ot,de,W,he,T.data)}C.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,re),t.pixelStorei(i.UNPACK_SKIP_PIXELS,se),t.pixelStorei(i.UNPACK_SKIP_ROWS,me)}}function le(C,T,W){let he=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(he=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(he=i.TEXTURE_3D);let Q=q(C,T),ue=T.source;t.bindTexture(he,C.__webglTexture,i.TEXTURE0+W);let ye=n.get(ue);if(ue.version!==ye.__version||Q===!0){if(t.activeTexture(i.TEXTURE0+W),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let de=dt.getPrimaries(dt.workingColorSpace),Xe=T.colorSpace===Hi?null:dt.getPrimaries(T.colorSpace),nt=T.colorSpace===Hi||de===Xe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt)}t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let se=x(T.image,!1,s.maxTextureSize);se=ze(T,se);let me=r.convert(T.format,T.colorSpace),O=r.convert(T.type),ae=w(T.internalFormat,me,O,T.normalized,T.colorSpace,T.isVideoTexture);te(he,T);let ie,Se=T.mipmaps,xe=T.isVideoTexture!==!0,be=ye.__version===void 0||Q===!0,Ve=ue.dataReady,ot=b(T,se);if(T.isDepthTexture)ae=_(T.format===Vi,T.type),be&&(xe?t.texStorage2D(i.TEXTURE_2D,1,ae,se.width,se.height):t.texImage2D(i.TEXTURE_2D,0,ae,se.width,se.height,0,me,O,null));else if(T.isDataTexture)if(Se.length>0){xe&&be&&t.texStorage2D(i.TEXTURE_2D,ot,ae,Se[0].width,Se[0].height);for(let de=0,Xe=Se.length;de<Xe;de++)ie=Se[de],xe?Ve&&t.texSubImage2D(i.TEXTURE_2D,de,0,0,ie.width,ie.height,me,O,ie.data):t.texImage2D(i.TEXTURE_2D,de,ae,ie.width,ie.height,0,me,O,ie.data);T.generateMipmaps=!1}else xe?(be&&t.texStorage2D(i.TEXTURE_2D,ot,ae,se.width,se.height),Ve&&ge(T,se,me,O)):t.texImage2D(i.TEXTURE_2D,0,ae,se.width,se.height,0,me,O,se.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){xe&&be&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ot,ae,Se[0].width,Se[0].height,se.depth);for(let de=0,Xe=Se.length;de<Xe;de++)if(ie=Se[de],T.format!==hi)if(me!==null)if(xe){if(Ve)if(T.layerUpdates.size>0){let nt=xh(ie.width,ie.height,T.format,T.type);for(let Ae of T.layerUpdates){let At=ie.data.subarray(Ae*nt/ie.data.BYTES_PER_ELEMENT,(Ae+1)*nt/ie.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,Ae,ie.width,ie.height,1,me,At)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,0,ie.width,ie.height,se.depth,me,ie.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,de,ae,ie.width,ie.height,se.depth,0,ie.data,0,0);else Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else xe?Ve&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,0,ie.width,ie.height,se.depth,me,O,ie.data):t.texImage3D(i.TEXTURE_2D_ARRAY,de,ae,ie.width,ie.height,se.depth,0,me,O,ie.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{xe&&be&&t.texStorage2D(i.TEXTURE_2D,ot,ae,Se[0].width,Se[0].height);for(let de=0,Xe=Se.length;de<Xe;de++)ie=Se[de],T.format!==hi?me!==null?xe?Ve&&t.compressedTexSubImage2D(i.TEXTURE_2D,de,0,0,ie.width,ie.height,me,ie.data):t.compressedTexImage2D(i.TEXTURE_2D,de,ae,ie.width,ie.height,0,ie.data):Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):xe?Ve&&t.texSubImage2D(i.TEXTURE_2D,de,0,0,ie.width,ie.height,me,O,ie.data):t.texImage2D(i.TEXTURE_2D,de,ae,ie.width,ie.height,0,me,O,ie.data)}else if(T.isDataArrayTexture)if(xe){if(be&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ot,ae,se.width,se.height,se.depth),Ve)if(T.layerUpdates.size>0){let de=xh(se.width,se.height,T.format,T.type);for(let Xe of T.layerUpdates){let nt=se.data.subarray(Xe*de/se.data.BYTES_PER_ELEMENT,(Xe+1)*de/se.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Xe,se.width,se.height,1,me,O,nt)}T.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,me,O,se.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ae,se.width,se.height,se.depth,0,me,O,se.data);else if(T.isData3DTexture)xe?(be&&t.texStorage3D(i.TEXTURE_3D,ot,ae,se.width,se.height,se.depth),Ve&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,me,O,se.data)):t.texImage3D(i.TEXTURE_3D,0,ae,se.width,se.height,se.depth,0,me,O,se.data);else if(T.isFramebufferTexture){if(be)if(xe)t.texStorage2D(i.TEXTURE_2D,ot,ae,se.width,se.height);else{let de=se.width,Xe=se.height;for(let nt=0;nt<ot;nt++)t.texImage2D(i.TEXTURE_2D,nt,ae,de,Xe,0,me,O,null),de>>=1,Xe>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in i){let de=i.canvas;if(de.hasAttribute("layoutsubtree")||de.setAttribute("layoutsubtree","true"),se.parentNode!==de){de.appendChild(se),d.add(T),de.onpaint=Xe=>{let nt=Xe.changedElements;for(let Ae of d)nt.includes(Ae.image)&&(Ae.needsUpdate=!0)},de.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,se);else{let nt=i.RGBA,Ae=i.RGBA,At=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,nt,Ae,At,se)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Se.length>0){if(xe&&be){let de=Z(Se[0]);t.texStorage2D(i.TEXTURE_2D,ot,ae,de.width,de.height)}for(let de=0,Xe=Se.length;de<Xe;de++)ie=Se[de],xe?Ve&&t.texSubImage2D(i.TEXTURE_2D,de,0,0,me,O,ie):t.texImage2D(i.TEXTURE_2D,de,ae,me,O,ie);T.generateMipmaps=!1}else if(xe){if(be){let de=Z(se);t.texStorage2D(i.TEXTURE_2D,ot,ae,de.width,de.height)}Ve&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,me,O,se)}else t.texImage2D(i.TEXTURE_2D,0,ae,me,O,se);y(T)&&T.mipmapsAutoUpdate===!0&&v(he),ye.__version=ue.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function St(C,T,W){if(T.image.length!==6)return;let he=q(C,T),Q=T.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+W);let ue=n.get(Q);if(Q.version!==ue.__version||he===!0){t.activeTexture(i.TEXTURE0+W);let ye=dt.getPrimaries(dt.workingColorSpace),re=T.colorSpace===Hi?null:dt.getPrimaries(T.colorSpace),se=T.colorSpace===Hi||ye===re?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,se);let me=T.isCompressedTexture||T.image[0].isCompressedTexture,O=T.image[0]&&T.image[0].isDataTexture,ae=[];for(let Ae=0;Ae<6;Ae++)!me&&!O?ae[Ae]=x(T.image[Ae],!0,s.maxCubemapSize):ae[Ae]=O?T.image[Ae].image:T.image[Ae],ae[Ae]=ze(T,ae[Ae]);let ie=ae[0],Se=r.convert(T.format,T.colorSpace),xe=r.convert(T.type),be=w(T.internalFormat,Se,xe,T.normalized,T.colorSpace),Ve=T.isVideoTexture!==!0,ot=ue.__version===void 0||he===!0,de=Q.dataReady,Xe=b(T,ie);te(i.TEXTURE_CUBE_MAP,T);let nt;if(T.isDepthTexture){if(be=_(T.format===Vi,T.type),ot)if(Ve)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,be,ie.width,ie.height);else for(let Ae=0;Ae<6;Ae++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,be,ie.width,ie.height,0,Se,xe,null)}else if(me){Ve&&ot&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Xe,be,ie.width,ie.height);for(let Ae=0;Ae<6;Ae++){nt=ae[Ae].mipmaps;for(let At=0;At<nt.length;At++){let hn=nt[At];T.format!==hi?Se!==null?Ve?de&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,At,0,0,hn.width,hn.height,Se,hn.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,At,be,hn.width,hn.height,0,hn.data):Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ve?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,At,0,0,hn.width,hn.height,Se,xe,hn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,At,be,hn.width,hn.height,0,Se,xe,hn.data)}}}else{if(nt=T.mipmaps,Ve&&ot){nt.length>0&&Xe++;let Ae=Z(ae[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Xe,be,Ae.width,Ae.height)}for(let Ae=0;Ae<6;Ae++)if(O){Ve?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,ae[Ae].width,ae[Ae].height,Se,xe,ae[Ae].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,be,ae[Ae].width,ae[Ae].height,0,Se,xe,ae[Ae].data);for(let At=0;At<nt.length;At++){let qi=nt[At].image[Ae].image;Ve?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,At+1,0,0,qi.width,qi.height,Se,xe,qi.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,At+1,be,qi.width,qi.height,0,Se,xe,qi.data)}}else{Ve?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,Se,xe,ae[Ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,be,Se,xe,ae[Ae]);for(let At=0;At<nt.length;At++){let hn=nt[At];Ve?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,At+1,0,0,Se,xe,hn.image[Ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,At+1,be,Se,xe,hn.image[Ae])}}}y(T)&&T.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),ue.__version=Q.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function vt(C,T,W,he,Q,ue){let ye=r.convert(W.format,W.colorSpace),re=r.convert(W.type),se=w(W.internalFormat,ye,re,W.normalized,W.colorSpace),me=n.get(T),O=n.get(W);if(O.__renderTarget=T,!me.__hasExternalTextures){let ae=Math.max(1,T.width>>ue),ie=Math.max(1,T.height>>ue);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?t.texImage3D(Q,ue,se,ae,ie,T.depth,0,ye,re,null):t.texImage2D(Q,ue,se,ae,ie,0,ye,re,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),Me(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,he,Q,O.__webglTexture,0,Pt(T)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,he,Q,O.__webglTexture,ue),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Oe(C,T,W){if(i.bindRenderbuffer(i.RENDERBUFFER,C),T.depthBuffer){let he=T.depthTexture,Q=he&&he.isDepthTexture?he.type:null,ue=_(T.stencilBuffer,Q),ye=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Me(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Pt(T),ue,T.width,T.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,Pt(T),ue,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,ue,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ye,i.RENDERBUFFER,C)}else{let he=T.textures;for(let Q=0;Q<he.length;Q++){let ue=he[Q],ye=r.convert(ue.format,ue.colorSpace),re=r.convert(ue.type),se=w(ue.internalFormat,ye,re,ue.normalized,ue.colorSpace);Me(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Pt(T),se,T.width,T.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,Pt(T),se,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,se,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function wt(C,T,W){let he=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=n.get(T.depthTexture);Q.__renderTarget=T;let ue=he?T.depthTexture.image[0]:T.depthTexture.image;(!Q.__webglTexture||ue.width!==T.width||ue.height!==T.height)&&(ue.width=T.width,ue.height=T.height,T.depthTexture.needsUpdate=!0),he?pe(T.depthTexture,0):ve(T.depthTexture,0);let ye=Q.__webglTexture,re=Pt(T),se=he?i.TEXTURE_CUBE_MAP_POSITIVE_X+W:i.TEXTURE_2D,me=T.depthTexture.format===Vi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===Ui)Me(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,me,se,ye,0,re):i.framebufferTexture2D(i.FRAMEBUFFER,me,se,ye,0);else if(T.depthTexture.format===Vi)Me(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,me,se,ye,0,re):i.framebufferTexture2D(i.FRAMEBUFFER,me,se,ye,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Vt(C){let T=n.get(C),W=C.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==C.depthTexture){let he=C.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),he){let Q=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,he.removeEventListener("dispose",Q)};he.addEventListener("dispose",Q),T.__depthDisposeCallback=Q}T.__boundDepthTexture=he}if(C.depthTexture&&!T.__autoAllocateDepthBuffer)if(W)for(let he=0;he<6;he++)wt(T.__webglFramebuffer[he],C,he);else C.texture.mipmaps.length>0?wt(T.__webglFramebuffer[0],C,0):wt(T.__webglFramebuffer,C,0);else if(W){T.__webglDepthbuffer=[];for(let he=0;he<6;he++)if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[he]),T.__webglDepthbuffer[he]===void 0)T.__webglDepthbuffer[he]=i.createRenderbuffer(),Oe(T.__webglDepthbuffer[he],C,!1);else{let Q=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=T.__webglDepthbuffer[he];i.bindRenderbuffer(i.RENDERBUFFER,ue),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,ue)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),Oe(T.__webglDepthbuffer,C,!1);else{let Q=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ue),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,ue)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function yn(C,T,W){let he=n.get(C);T!==void 0&&vt(he.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&Vt(C)}function cn(C){let T=C.texture,W=n.get(C),he=n.get(T);C.addEventListener("dispose",N),I(C);let Q=C.textures,ue=C.isWebGLCubeRenderTarget===!0,ye=Q.length>1;if(ye||(he.__webglTexture===void 0&&(he.__webglTexture=i.createTexture()),he.__version=T.version,o.memory.textures++),ue){W.__webglFramebuffer=[];for(let re=0;re<6;re++)if(T.mipmaps.length>0){W.__webglFramebuffer[re]=[];for(let se=0;se<T.mipmaps.length;se++)W.__webglFramebuffer[re][se]=i.createFramebuffer()}else W.__webglFramebuffer[re]=i.createFramebuffer()}else{if(T.mipmaps.length>0){W.__webglFramebuffer=[];for(let re=0;re<T.mipmaps.length;re++)W.__webglFramebuffer[re]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(ye)for(let re=0,se=Q.length;re<se;re++){let me=n.get(Q[re]);me.__webglTexture===void 0&&(me.__webglTexture=i.createTexture(),o.memory.textures++)}if(C.samples>0&&Me(C)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let re=0;re<Q.length;re++){let se=Q[re];W.__webglColorRenderbuffer[re]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[re]);let me=r.convert(se.format,se.colorSpace),O=r.convert(se.type),ae=w(se.internalFormat,me,O,se.normalized,se.colorSpace,C.isXRRenderTarget===!0),ie=Pt(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,ie,ae,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.RENDERBUFFER,W.__webglColorRenderbuffer[re])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),Oe(W.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ue){t.bindTexture(i.TEXTURE_CUBE_MAP,he.__webglTexture),te(i.TEXTURE_CUBE_MAP,T);for(let re=0;re<6;re++)if(T.mipmaps.length>0)for(let se=0;se<T.mipmaps.length;se++)vt(W.__webglFramebuffer[re][se],C,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+re,se);else vt(W.__webglFramebuffer[re],C,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0);y(T)?v(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(ye){for(let re=0,se=Q.length;re<se;re++){let me=Q[re],O=n.get(me),ae=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ae=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ae,O.__webglTexture),te(ae,me),vt(W.__webglFramebuffer,C,me,i.COLOR_ATTACHMENT0+re,ae,0),y(me)&&v(ae)}t.unbindTexture()}else{let re=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(re=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(re,he.__webglTexture),te(re,T),T.mipmaps.length>0)for(let se=0;se<T.mipmaps.length;se++)vt(W.__webglFramebuffer[se],C,T,i.COLOR_ATTACHMENT0,re,se);else vt(W.__webglFramebuffer,C,T,i.COLOR_ATTACHMENT0,re,0);y(T)?v(re):T.mipmaps.length>0&&i.texParameteri(re,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&Vt(C)}function H(C){let T=C.textures;for(let W=0,he=T.length;W<he;W++){let Q=T[W];if(y(Q)&&Q.mipmapsAutoUpdate===!0){let ue=S(C),ye=n.get(Q).__webglTexture;t.bindTexture(ue,ye),v(ue),t.unbindTexture()}}}let en=[];function xt(C){if(C.samples>0){if(Me(C)===!1){let T=C.textures,W=C.width,he=C.height,Q=i.COLOR_BUFFER_BIT,ue=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ye=n.get(C),re=T.length>1;if(re)for(let me=0;me<T.length;me++)t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ye.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ye.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let me=0;me<T.length;me++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),re){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ye.__webglColorRenderbuffer[me]);let O=n.get(T[me]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,O,0)}i.blitFramebuffer(0,0,W,he,0,0,W,he,Q,i.NEAREST),c===!0&&(en.length=0,en.push(i.COLOR_ATTACHMENT0+me),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&en.push(ue),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,en))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),re)for(let me=0;me<T.length;me++){t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.RENDERBUFFER,ye.__webglColorRenderbuffer[me]);let O=n.get(T[me]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.TEXTURE_2D,O,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ye.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&c){let T=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function Pt(C){return Math.min(s.maxSamples,C.samples)}function Me(C){let T=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function zt(C){let T=o.render.frame;u.get(C)!==T&&(u.set(C,T),C.update())}function ze(C,T){let W=C.colorSpace,he=C.format,Q=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||W!==jr&&W!==Hi&&(dt.getTransfer(W)===Tt?(he!==hi||Q!==Bn)&&Je("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):$e("WebGLTextures: Unsupported texture color space:",W)),T}function Z(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=De,this.resetTextureUnits=$,this.getTextureUnits=oe,this.setTextureUnits=fe,this.setTexture2D=ve,this.setTexture2DArray=Ie,this.setTexture3D=Fe,this.setTextureCube=pe,this.rebindTextures=yn,this.setupRenderTarget=cn,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=xt,this.setupDepthRenderbuffer=Vt,this.setupFrameBufferTexture=vt,this.useMultisampledRTT=Me,this.dispose=U}function iy(i,e){function t(n,s=Hi){let r,o=dt.getTransfer(s);if(n===Bn)return i.UNSIGNED_BYTE;if(n===il)return i.UNSIGNED_SHORT_4_4_4_4;if(n===sl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===sh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===rh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===nh)return i.BYTE;if(n===ih)return i.SHORT;if(n===Ur)return i.UNSIGNED_SHORT;if(n===nl)return i.INT;if(n===li)return i.UNSIGNED_INT;if(n===$n)return i.FLOAT;if(n===ci)return i.HALF_FLOAT;if(n===oh)return i.ALPHA;if(n===ah)return i.RGB;if(n===hi)return i.RGBA;if(n===Ui)return i.DEPTH_COMPONENT;if(n===Vi)return i.DEPTH_STENCIL;if(n===Fr)return i.RED;if(n===rl)return i.RED_INTEGER;if(n===us)return i.RG;if(n===ol)return i.RG_INTEGER;if(n===al)return i.RGBA_INTEGER;if(n===vo||n===Mo||n===bo||n===So)if(o===Tt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===vo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Mo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===So)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===vo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Mo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===bo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===So)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ll||n===cl||n===hl||n===ul)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ll)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===cl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===hl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ul)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===fl||n===dl||n===pl||n===ml||n===gl||n===wo||n===xl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===fl||n===dl)return o===Tt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===pl)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ml)return r.COMPRESSED_R11_EAC;if(n===gl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===wo)return r.COMPRESSED_RG11_EAC;if(n===xl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===_l||n===yl||n===vl||n===Ml||n===bl||n===Sl||n===wl||n===Tl||n===Al||n===El||n===Cl||n===Rl||n===Il||n===Pl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===_l)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===yl)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===vl)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ml)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===bl)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Sl)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===wl)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Tl)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Al)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===El)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Cl)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Rl)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Il)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Pl)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ll||n===Dl||n===Nl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ll)return o===Tt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Dl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Nl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ul||n===Fl||n===To||n===Ol)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ul)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Fl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===To)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ol)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===zs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var sy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ry=`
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

}`,Ph=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new lo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new zn({vertexShader:sy,fragmentShader:ry,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ut(new Kn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Lh=class extends mi{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,d=null,h=null,m=null,g=null,M=typeof XRWebGLBinding<"u",f=new Ph,p={},x=t.getContextAttributes(),y=null,v=null,S=[],w=[],_=new it,b=null,I=null,E=new dn;E.viewport=new Ot;let F=new dn;F.viewport=new Ot;let N=[E,F],L=new Ka,R=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ne){let ve=S[ne];return ve===void 0&&(ve=new vr,S[ne]=ve),ve.getTargetRaySpace()},this.getControllerGrip=function(ne){let ve=S[ne];return ve===void 0&&(ve=new vr,S[ne]=ve),ve.getGripSpace()},this.getHand=function(ne){let ve=S[ne];return ve===void 0&&(ve=new vr,S[ne]=ve),ve.getHandSpace()};function V(ne){let ve=w.indexOf(ne.inputSource);if(ve===-1)return;let Ie=S[ve];Ie!==void 0&&(Ie.update(ne.inputSource,ne.frame,l||o),Ie.dispatchEvent({type:ne.type,data:ne.inputSource}))}function G(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",P);for(let ne=0;ne<S.length;ne++){let ve=w[ne];ve!==null&&(w[ne]=null,S[ne].disconnect(ve))}R=null,U=null,f.reset();for(let ne in p)delete p[ne];if(e.setRenderTarget(y),m=null,h=null,d=null,s=null,v=null,De.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(_.width,_.height,!1),I!==null){let ne=I.camera;ne.fov=I.fov,ne.zoom=I.zoom,ne.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ne){r=ne,n.isPresenting===!0&&Je("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ne){a=ne,n.isPresenting===!0&&Je("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(ne){l=ne},this.getBaseLayer=function(){return h!==null?h:m},this.getBinding=function(){return d===null&&M&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(ne){if(s=ne,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",G),s.addEventListener("inputsourceschange",P),x.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(_),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ie=null,Fe=null,pe=null;x.depth&&(pe=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ie=x.stencil?Vi:Ui,Fe=x.stencil?zs:li);let Ze={colorFormat:t.RGBA8,depthFormat:pe,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(Ze),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),v=new Ln(h.textureWidth,h.textureHeight,{format:hi,type:Bn,depthTexture:new Bi(h.textureWidth,h.textureHeight,Fe,void 0,void 0,void 0,void 0,void 0,void 0,Ie),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let Ie={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,Ie),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),v=new Ln(m.framebufferWidth,m.framebufferHeight,{format:hi,type:Bn,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),De.setContext(s),De.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function P(ne){for(let ve=0;ve<ne.removed.length;ve++){let Ie=ne.removed[ve],Fe=w.indexOf(Ie);Fe>=0&&(w[Fe]=null,S[Fe].disconnect(Ie))}for(let ve=0;ve<ne.added.length;ve++){let Ie=ne.added[ve],Fe=w.indexOf(Ie);if(Fe===-1){for(let Ze=0;Ze<S.length;Ze++)if(Ze>=w.length){w.push(Ie),Fe=Ze;break}else if(w[Ze]===null){w[Ze]=Ie,Fe=Ze;break}if(Fe===-1)break}let pe=S[Fe];pe&&pe.connect(Ie)}}function D(ne,ve){ve===null?ne.matrixWorld.copy(ne.matrix):ne.matrixWorld.multiplyMatrices(ve.matrixWorld,ne.matrix),ne.matrixWorldInverse.copy(ne.matrixWorld).invert()}this.updateCamera=function(ne){if(s===null)return;let ve=ne.near,Ie=ne.far;f.texture!==null&&(f.depthNear>0&&(ve=f.depthNear),f.depthFar>0&&(Ie=f.depthFar)),L.near=F.near=E.near=ve,L.far=F.far=E.far=Ie,(R!==L.near||U!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),R=L.near,U=L.far),L.layers.mask=ne.layers.mask|6,E.layers.mask=L.layers.mask&-5,F.layers.mask=L.layers.mask&-3;let Fe=ne.parent,pe=L.cameras;D(L,Fe);for(let Ze=0;Ze<pe.length;Ze++)D(pe[Ze],Fe);L.projectionMatrix.copy(E.projectionMatrix),L.projectionMatrixInverse.copy(E.projectionMatrixInverse),I===null&&ne.isPerspectiveCamera&&(I={camera:ne,fov:ne.fov,zoom:ne.zoom}),$(ne,L,Fe)};function $(ne,ve,Ie){Ie===null?ne.matrix.copy(ve.matrixWorld):(ne.matrix.copy(Ie.matrixWorld),ne.matrix.invert(),ne.matrix.multiply(ve.matrixWorld)),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.updateMatrixWorld(!0),ne.projectionMatrix.copy(ve.projectionMatrix),ne.projectionMatrixInverse.copy(ve.projectionMatrixInverse),ne.isPerspectiveCamera&&(ne.fov=Pa*2*Math.atan(1/ne.projectionMatrix.elements[5]),ne.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(h===null&&m===null))return c},this.setFoveation=function(ne){c=ne,h!==null&&(h.fixedFoveation=ne),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=ne)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(L)},this.getCameraTexture=function(ne){return p[ne]};let oe=null;function fe(ne,ve){if(u=ve.getViewerPose(l||o),g=ve,u!==null){let Ie=u.views;m!==null&&(e.setRenderTargetFramebuffer(v,m.framebuffer),e.setRenderTarget(v));let Fe=!1;Ie.length!==L.cameras.length&&(L.cameras.length=0,Fe=!0);for(let We=0;We<Ie.length;We++){let te=Ie[We],q=null;if(m!==null)q=m.getViewport(te);else{let ge=d.getViewSubImage(h,te);q=ge.viewport,We===0&&(e.setRenderTargetTextures(v,ge.colorTexture,ge.depthStencilTexture),e.setRenderTarget(v))}let K=N[We];K===void 0&&(K=new dn,K.layers.enable(We),K.viewport=new Ot,N[We]=K),K.matrix.fromArray(te.transform.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale),K.projectionMatrix.fromArray(te.projectionMatrix),K.projectionMatrixInverse.copy(K.projectionMatrix).invert(),K.viewport.set(q.x,q.y,q.width,q.height),We===0&&(L.matrix.copy(K.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Fe===!0&&L.cameras.push(K)}let pe=s.enabledFeatures;if(pe&&pe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){d=n.getBinding();let We=d.getDepthInformation(Ie[0]);We&&We.isValid&&We.texture&&f.init(We,s.renderState)}if(pe&&pe.includes("camera-access")&&M){e.state.unbindTexture(),d=n.getBinding();for(let We=0;We<Ie.length;We++){let te=Ie[We].camera;if(te){let q=p[te];q||(q=new lo,p[te]=q);let K=d.getCameraImage(te);q.sourceTexture=K}}}}for(let Ie=0;Ie<S.length;Ie++){let Fe=w[Ie],pe=S[Ie];Fe!==null&&pe!==void 0&&pe.update(Fe,ve,l||o)}oe&&oe(ne,ve),ve.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ve}),g=null}let De=new Md;De.setAnimationLoop(fe),this.setAnimationLoop=function(ne){oe=ne},this.dispose=function(){}}},oy=new It,Pd=new je;Pd.set(-1,0,0,0,1,0,0,0,1);function ay(i,e){function t(f,p){f.matrixAutoUpdate===!0&&f.updateMatrix(),p.value.copy(f.matrix)}function n(f,p){p.color.getRGB(f.fogColor.value,ph(i)),p.isFog?(f.fogNear.value=p.near,f.fogFar.value=p.far):p.isFogExp2&&(f.fogDensity.value=p.density)}function s(f,p,x,y,v){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(f,p):p.isMeshLambertMaterial?(r(f,p),p.envMap&&(f.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(f,p),d(f,p)):p.isMeshPhongMaterial?(r(f,p),u(f,p),p.envMap&&(f.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(f,p),h(f,p),p.isMeshPhysicalMaterial&&m(f,p,v)):p.isMeshMatcapMaterial?(r(f,p),g(f,p)):p.isMeshDepthMaterial?r(f,p):p.isMeshDistanceMaterial?(r(f,p),M(f,p)):p.isMeshNormalMaterial?r(f,p):p.isLineBasicMaterial?(o(f,p),p.isLineDashedMaterial&&a(f,p)):p.isPointsMaterial?c(f,p,x,y):p.isSpriteMaterial?l(f,p):p.isShadowMaterial?(f.color.value.copy(p.color),f.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(f,p){f.opacity.value=p.opacity,p.color&&f.diffuse.value.copy(p.color),p.emissive&&f.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(f.map.value=p.map,t(p.map,f.mapTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,t(p.alphaMap,f.alphaMapTransform)),p.bumpMap&&(f.bumpMap.value=p.bumpMap,t(p.bumpMap,f.bumpMapTransform),f.bumpScale.value=p.bumpScale,p.side===xn&&(f.bumpScale.value*=-1)),p.normalMap&&(f.normalMap.value=p.normalMap,t(p.normalMap,f.normalMapTransform),f.normalScale.value.copy(p.normalScale),p.side===xn&&f.normalScale.value.negate()),p.displacementMap&&(f.displacementMap.value=p.displacementMap,t(p.displacementMap,f.displacementMapTransform),f.displacementScale.value=p.displacementScale,f.displacementBias.value=p.displacementBias),p.emissiveMap&&(f.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,f.emissiveMapTransform)),p.specularMap&&(f.specularMap.value=p.specularMap,t(p.specularMap,f.specularMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest);let x=e.get(p),y=x.envMap,v=x.envMapRotation;y&&(f.envMap.value=y,f.envMapRotation.value.setFromMatrix4(oy.makeRotationFromEuler(v)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(Pd),f.reflectivity.value=p.reflectivity,f.ior.value=p.ior,f.refractionRatio.value=p.refractionRatio),p.lightMap&&(f.lightMap.value=p.lightMap,f.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,f.lightMapTransform)),p.aoMap&&(f.aoMap.value=p.aoMap,f.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,f.aoMapTransform))}function o(f,p){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,p.map&&(f.map.value=p.map,t(p.map,f.mapTransform))}function a(f,p){f.dashSize.value=p.dashSize,f.totalSize.value=p.dashSize+p.gapSize,f.scale.value=p.scale}function c(f,p,x,y){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,f.size.value=p.size*x,f.scale.value=y*.5,p.map&&(f.map.value=p.map,t(p.map,f.uvTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,t(p.alphaMap,f.alphaMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest)}function l(f,p){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,f.rotation.value=p.rotation,p.map&&(f.map.value=p.map,t(p.map,f.mapTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,t(p.alphaMap,f.alphaMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest)}function u(f,p){f.specular.value.copy(p.specular),f.shininess.value=Math.max(p.shininess,1e-4)}function d(f,p){p.gradientMap&&(f.gradientMap.value=p.gradientMap)}function h(f,p){f.metalness.value=p.metalness,p.metalnessMap&&(f.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,f.metalnessMapTransform)),f.roughness.value=p.roughness,p.roughnessMap&&(f.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,f.roughnessMapTransform)),p.envMap&&(f.envMapIntensity.value=p.envMapIntensity)}function m(f,p,x){f.ior.value=p.ior,p.diffuseRoughness>0&&(f.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),p.sheen>0&&(f.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),f.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(f.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,f.sheenColorMapTransform)),p.sheenRoughnessMap&&(f.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,f.sheenRoughnessMapTransform))),p.clearcoat>0&&(f.clearcoat.value=p.clearcoat,f.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(f.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,f.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(f.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===xn&&f.clearcoatNormalScale.value.negate())),p.dispersion>0&&(f.dispersion.value=p.dispersion),p.retroreflectivity>0&&(f.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(f.iridescence.value=p.iridescence,f.iridescenceIOR.value=p.iridescenceIOR,f.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(f.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,f.iridescenceMapTransform)),p.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),p.transmission>0&&(f.transmission.value=p.transmission,f.transmissionSamplerMap.value=x.texture,f.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(f.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,f.transmissionMapTransform)),f.thickness.value=p.thickness,p.thicknessMap&&(f.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=p.attenuationDistance,f.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(f.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(f.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=p.specularIntensity,f.specularColor.value.copy(p.specularColor),p.specularColorMap&&(f.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,f.specularColorMapTransform)),p.specularIntensityMap&&(f.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,f.specularIntensityMapTransform))}function g(f,p){p.matcap&&(f.matcap.value=p.matcap)}function M(f,p){let x=e.get(p).light;f.referencePosition.value.setFromMatrixPosition(x.matrixWorld),f.nearDistance.value=x.shadow.camera.near,f.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ly(i,e,t,n){let s={},r={};function o(x,y){let v=y.program;n.uniformBlockBinding(x,v,s[x.id])}function a(x,y){let v=s[x.id];v===void 0&&(g(x),v=c(x),s[x.id]=v,x.addEventListener("dispose",f));let S=y.program;n.updateUBOMapping(x,S);let w=e.render.frame;r[x.id]!==w&&(l(x),r[x.id]=w)}function c(x){let y=i.createBuffer(),v=x.__size,S=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,v,S),i.bindBuffer(i.UNIFORM_BUFFER,null),y}function l(x){let y=s[x.id],v=x.uniforms,S=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let w=0,_=v.length;w<_;w++){let b=v[w];if(Array.isArray(b))for(let I=0,E=b.length;I<E;I++)u(b[I],w,I,S);else u(b,w,0,S)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(x,y,v,S){if(h(x,y,v,S)===!0){let w=x.__offset,_=x.value;if(Array.isArray(_)){let b=0;for(let I=0;I<_.length;I++){let E=_[I],F=M(E,!0);d(E,x.__data,b),b+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else d(_,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,x.__data)}}function d(x,y,v){typeof x=="number"||typeof x=="boolean"?y[v]=x:x.isMatrix3?(y[v]=x.elements[0],y[v+1]=x.elements[1],y[v+2]=x.elements[2],y[v+3]=0,y[v+4]=x.elements[3],y[v+5]=x.elements[4],y[v+6]=x.elements[5],y[v+7]=0,y[v+8]=x.elements[6],y[v+9]=x.elements[7],y[v+10]=x.elements[8],y[v+11]=0):ArrayBuffer.isView(x)?y.set(x.subarray(0,y.length-v),v):x.toArray(y,v)}function h(x,y,v,S){let w=x.value,_=y+"_"+v;if(Array.isArray(w)){S[_]===void 0&&(S[_]=[]);let b=S[_],I=!1;for(let E=0;E<w.length;E++)m(w[E],b,E)===!0&&(I=!0);return I}return m(w,S,_)}function m(x,y,v){if(y[v]===void 0)return typeof x=="number"||typeof x=="boolean"?y[v]=x:ArrayBuffer.isView(x)?y[v]=x.slice():y[v]=x.clone(),!0;{let S=y[v];if(typeof x=="number"||typeof x=="boolean"){if(S!==x)return y[v]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(S.equals(x)===!1)return S.copy(x),!0}}return!1}function g(x){let y=x.uniforms,v=0,S=16;for(let _=0,b=y.length;_<b;_++){let I=Array.isArray(y[_])?y[_]:[y[_]];for(let E=0,F=I.length;E<F;E++){let N=I[E],L=Array.isArray(N.value)?N.value:[N.value],R=Array.isArray(y[_])||Array.isArray(N.value),U=v;for(let G=0,P=L.length;G<P;G++){let D=L[G],$=M(D,R),oe=v%S,fe=oe%$.boundary,De=oe+fe;v+=fe,De!==0&&S-De<$.storage&&(v+=S-De),G===0&&(U=v),v+=$.storage}let V=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new V((v-U)/Float32Array.BYTES_PER_ELEMENT),N.__offset=U}}let w=v%S;return w>0&&(v+=S-w),x.__size=v,x.__cache={},this}function M(x,y){let v={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(v.boundary=4,v.storage=4):x.isVector2?(v.boundary=8,v.storage=8):x.isVector3||x.isColor?(v.boundary=16,v.storage=12):x.isVector4?(v.boundary=16,v.storage=16):x.isMatrix3?(v.boundary=16,v.storage=48):x.isMatrix4?(v.boundary=16,v.storage=64):x.isTexture?Je("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(v.boundary=16,v.storage=x.byteLength):Je("WebGLRenderer: Unsupported uniform value type.",x),y===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function f(x){let y=x.target;y.removeEventListener("dispose",f),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(let x in s)i.deleteBuffer(s[x]);s={},r={}}return{bind:o,update:a,dispose:p}}var cy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),vi=null;function hy(){return vi===null&&(vi=new Rs(cy,16,16,us,ci),vi.name="DFG_LUT",vi.minFilter=gn,vi.magFilter=gn,vi.wrapS=pi,vi.wrapT=pi,vi.generateMipmaps=!1,vi.needsUpdate=!0),vi}var Vl=class{constructor(e={}){let{canvas:t=Xf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:m=Bn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let M=m,f=new Set([al,ol,rl]),p=new Set([Bn,li,Ur,zs,il,sl]),x=new Uint32Array(4),y=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]},S=null,w=null,_=[],b=[],I=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=yi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,F=!1,N=null,L=null,R=null,U=null;this._outputColorSpace=Tn;let V=0,G=0,P=null,D=-1,$=null,oe=new Ot,fe=new Ot,De=null,ne=new Ke(0),ve=0,Ie=t.width,Fe=t.height,pe=1,Ze=null,Dt=null,We=new Ot(0,0,Ie,Fe),te=new Ot(0,0,Ie,Fe),q=!1,K=new rs,ge=new Ua,le=!1,St=!1,vt=new It,Oe=new X,wt=new Ot,Vt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},yn=!1;function cn(){return P===null?pe:1}let H=n;function en(A,B){return t.getContext(A,B)}let xt,Pt,Me,zt,ze,Z,C,T,W,he,Q,ue,ye,re,se,me,O,ae,ie,Se,xe,be,Ve;try{let A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Xe,!1),t.addEventListener("webglcontextrestored",nt,!1),t.addEventListener("webglcontextcreationerror",Ae,!1),H===null){let B="webgl2";if(H=en(B,A),H===null)throw en(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ot()}catch(A){throw t.removeEventListener("webglcontextlost",Xe,!1),t.removeEventListener("webglcontextrestored",nt,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),$e("WebGLRenderer: "+A.message),A}function ot(){xt=new Mx(H),xt.init(),xe=new iy(H,xt),Pt=new hx(H,xt,e,xe),Me=new ty(H,xt),Pt.reversedDepthBuffer&&h&&Me.buffers.depth.setReversed(!0),L=H.createFramebuffer(),R=H.createFramebuffer(),U=H.createFramebuffer(),zt=new wx(H),ze=new G_,Z=new ny(H,xt,Me,ze,Pt,xe,zt),C=new vx(E),T=new Am(H),be=new lx(H,T),W=new bx(H,T,zt,be),he=new Ax(H,W,T,be,zt),ae=new Tx(H,Pt,Z),se=new ux(ze),Q=new k_(E,C,xt,Pt,be,se),ue=new ay(E,ze),ye=new H_,re=new J_(xt),O=new ax(E,C,Me,he,g,c),me=new ey(E,he,Pt),Ve=new ly(H,zt,Pt,Me),ie=new cx(H,xt,zt),Se=new Sx(H,xt,zt),zt.programs=Q.programs,E.capabilities=Pt,E.extensions=xt,E.properties=ze,E.renderLists=ye,E.shadowMap=me,E.state=Me,E.info=zt}M!==Bn&&(I=new Cx(M,t.width,t.height,a,s,r));let de=new Lh(E,H);this.xr=de,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let A=xt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=xt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return pe},this.setPixelRatio=function(A){A!==void 0&&(pe=A,this.setSize(Ie,Fe,!1))},this.getSize=function(A){return A.set(Ie,Fe)},this.setSize=function(A,B,j=!0){if(de.isPresenting){Je("WebGLRenderer: Can't change size while VR device is presenting.");return}Ie=A,Fe=B,t.width=Math.floor(A*pe),t.height=Math.floor(B*pe),j===!0&&(t.style.width=A+"px",t.style.height=B+"px"),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,A,B)},this.getDrawingBufferSize=function(A){return A.set(Ie*pe,Fe*pe).floor()},this.setDrawingBufferSize=function(A,B,j){Ie=A,Fe=B,pe=j,t.width=Math.floor(A*j),t.height=Math.floor(B*j),this.setViewport(0,0,A,B)},this.setEffects=function(A){if(M===Bn){$e("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let B=0;B<A.length;B++)if(A[B].isOutputPass===!0){Je("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(oe)},this.getViewport=function(A){return A.copy(We)},this.setViewport=function(A,B,j,Y){A.isVector4?We.set(A.x,A.y,A.z,A.w):We.set(A,B,j,Y),Me.viewport(oe.copy(We).multiplyScalar(cn()).round())},this.getScissor=function(A){return A.copy(te)},this.setScissor=function(A,B,j,Y){A.isVector4?te.set(A.x,A.y,A.z,A.w):te.set(A,B,j,Y),Me.scissor(fe.copy(te).multiplyScalar(cn()).round())},this.getScissorTest=function(){return q},this.setScissorTest=function(A){Me.setScissorTest(q=A)},this.setOpaqueSort=function(A){Ze=A},this.setTransparentSort=function(A){Dt=A},this.getClearColor=function(A){return A.copy(O.getClearColor())},this.setClearColor=function(){O.setClearColor(...arguments)},this.getClearAlpha=function(){return O.getClearAlpha()},this.setClearAlpha=function(){O.setClearAlpha(...arguments)},this.clear=function(A=!0,B=!0,j=!0){let Y=0;if(A){let J=!1;if(P!==null){let Te=P.texture.format;J=f.has(Te)}if(J){let Te=P.texture.type,Le=p.has(Te),we=O.getClearColor(),Ce=O.getClearAlpha(),Be=we.r,Qe=we.g,ut=we.b;Le?(x[0]=Be,x[1]=Qe,x[2]=ut,x[3]=Ce,H.clearBufferuiv(H.COLOR,0,x)):(y[0]=Be,y[1]=Qe,y[2]=ut,y[3]=Ce,H.clearBufferiv(H.COLOR,0,y))}else Y|=H.COLOR_BUFFER_BIT}B&&(Y|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&(Y|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&H.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),N=A},this.dispose=function(){t.removeEventListener("webglcontextlost",Xe,!1),t.removeEventListener("webglcontextrestored",nt,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),O.dispose(),ye.dispose(),re.dispose(),Z.dispose(),ze.dispose(),C.dispose(),he.dispose(),W.dispose(),be.dispose(),Ve.dispose(),Q.dispose(),de.dispose(),de.removeEventListener("sessionstart",Xh),de.removeEventListener("sessionend",qh),xs.stop()};function Xe(A){A.preventDefault(),fh("WebGLRenderer: Context Lost."),F=!0}function nt(){fh("WebGLRenderer: Context Restored."),F=!1;let A=zt.autoReset,B=me.enabled,j=me.autoUpdate,Y=me.needsUpdate,J=me.type;ot(),zt.autoReset=A,me.enabled=B,me.autoUpdate=j,me.needsUpdate=Y,me.type=J}function Ae(A){$e("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function At(A){let B=A.target;B.removeEventListener("dispose",At),hn(B)}function hn(A){qi(A),ze.remove(A)}function qi(A){let B=ze.get(A).programs;B!==void 0&&(B.forEach(function(j){Q.releaseProgram(j)}),A.isShaderMaterial&&Q.releaseShaderCache(A))}this.renderBufferDirect=function(A,B,j,Y,J,Te){B===null&&(B=Vt);let Le=J.isMesh&&J.matrixWorld.determinantAffine()<0,we=ap(A,B,j,Y,J);Me.setMaterial(Y,Le);let Ce=j.index,Be=1;if(Y.wireframe===!0){if(Ce=W.getWireframeAttribute(j),Ce===void 0)return;Be=2}let Qe=j.drawRange,ut=j.attributes.position,Ne=Qe.start*Be,ft=(Qe.start+Qe.count)*Be;Te!==null&&(Ne=Math.max(Ne,Te.start*Be),ft=Math.min(ft,(Te.start+Te.count)*Be)),Ce!==null?(Ne=Math.max(Ne,0),ft=Math.min(ft,Ce.count)):ut!=null&&(Ne=Math.max(Ne,0),ft=Math.min(ft,ut.count));let Jt=ft-Ne;if(Jt<0||Jt===1/0)return;be.setup(J,Y,we,j,Ce);let Nt,Lt=ie;if(Ce!==null&&(Nt=T.get(Ce),Lt=Se,Lt.setIndex(Nt)),J.isMesh)Y.wireframe===!0?(Me.setLineWidth(Y.wireframeLinewidth*cn()),Lt.setMode(H.LINES)):Lt.setMode(H.TRIANGLES);else if(J.isLine){let vn=Y.linewidth;vn===void 0&&(vn=1),Me.setLineWidth(vn*cn()),J.isLineSegments?Lt.setMode(H.LINES):J.isLineLoop?Lt.setMode(H.LINE_LOOP):Lt.setMode(H.LINE_STRIP)}else J.isPoints?Lt.setMode(H.POINTS):J.isSprite&&Lt.setMode(H.TRIANGLES);if(J.isBatchedMesh)if(xt.get("WEBGL_multi_draw"))Lt.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let vn=J._multiDrawStarts,Ue=J._multiDrawCounts,Cn=J._multiDrawCount,Mt=Ce?T.get(Ce).bytesPerElement:1,_s=ze.get(Y).currentProgram.getUniforms();for(let Mn=0;Mn<Cn;Mn++)_s.setValue(H,"_gl_DrawID",Mn),Lt.render(vn[Mn]/Mt,Ue[Mn])}else if(J.isInstancedMesh)Lt.renderInstances(Ne,Jt,J.count);else if(j.isInstancedBufferGeometry){let vn=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Ue=Math.min(j.instanceCount,vn);Lt.renderInstances(Ne,Jt,Ue)}else Lt.render(Ne,Jt)};function Wh(A,B,j,Y){N!==null&&A.isNodeMaterial&&N.setObject(Y,A),le===!0&&se.setState(A,j,!1),A.transparent===!0&&A.side===_n&&A.forceSinglePass===!1?(A.side=xn,A.needsUpdate=!0,Vr(A,B,Y),A.side=hs,A.needsUpdate=!0,Vr(A,B,Y),A.side=_n):Vr(A,B,Y)}this.compile=function(A,B,j=null){j===null&&(j=A),N!==null&&N.renderStart(A,B,j),w=re.get(j),w.init(B),b.push(w),j.traverseVisible(function(J){J.isLight&&J.layers.test(B.layers)&&(w.pushLight(J),J.castShadow&&w.pushShadow(J))}),A!==j&&A.traverseVisible(function(J){J.isLight&&J.layers.test(B.layers)&&(w.pushLight(J),J.castShadow&&w.pushShadow(J))}),w.setupLights(),N!==null&&N.updateLights(w.state.lightsArray),St=this.localClippingEnabled,le=se.init(this.clippingPlanes,St),le===!0&&se.setGlobalState(this.clippingPlanes,B),N!==null&&me.render(w.state.shadowsArray,j,B);let Y=new Set;return A.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let Te=J.material;if(Te)if(Array.isArray(Te))for(let Le=0;Le<Te.length;Le++){let we=Te[Le];Wh(we,j,B,J),Y.add(we)}else Wh(Te,j,B,J),Y.add(Te)}),w=b.pop(),N!==null&&N.renderEnd(),Y},this.compileAsync=function(A,B,j=null){let Y=this.compile(A,B,j);return new Promise(J=>{function Te(){if(Y.forEach(function(Le){let Ce=ze.get(Le).currentProgram;(Ce===void 0||Ce.isReady())&&Y.delete(Le)}),Y.size===0){J(A);return}setTimeout(Te,10)}xt.get("KHR_parallel_shader_compile")!==null?Te():setTimeout(Te,10)})};let tc=null;function rp(A){tc&&tc(A)}function Xh(){xs.stop()}function qh(){xs.start()}let xs=new Md;xs.setAnimationLoop(rp),typeof self<"u"&&xs.setContext(self),this.setAnimationLoop=function(A){tc=A,de.setAnimationLoop(A),A===null?xs.stop():xs.start()},de.addEventListener("sessionstart",Xh),de.addEventListener("sessionend",qh),this.render=function(A,B){if(B!==void 0&&B.isCamera!==!0){$e("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;N!==null&&N.renderStart(A,B);let j=de.enabled===!0&&de.isPresenting===!0,Y=I!==null&&(P===null||j)&&I.begin(E,P);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),de.enabled===!0&&de.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(de.cameraAutoUpdate===!0&&de.updateCamera(B),B=de.getCamera()),A.isScene===!0&&A.onBeforeRender(E,A,B,P),w=re.get(A,b.length),w.init(B),w.state.textureUnits=Z.getTextureUnits(),b.push(w),vt.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?ge.setFromArrayCamera(B):K.setFromProjectionMatrix(vt,Jn,B.reversedDepth),St=this.localClippingEnabled,le=se.init(this.clippingPlanes,St),S=ye.get(A,_.length),S.init(),_.push(S),this.info.render.frame++,de.enabled===!0&&de.isPresenting===!0){let Le=E.xr.getDepthSensingMesh();Le!==null&&nc(Le,B,-1/0,E.sortObjects)}nc(A,B,0,E.sortObjects),S.finish(),N!==null&&N.updateLights(w.state.lightsArray),E.sortObjects===!0&&S.sort(Ze,Dt),yn=de.enabled===!1||de.isPresenting===!1||de.hasDepthSensing()===!1,yn&&O.addToRenderList(S,A),this.info.autoReset===!0&&this.info.reset(),le===!0&&se.beginShadows();let J=w.state.shadowsArray;if(me.render(J,A,B),le===!0&&se.endShadows(),(Y&&I.hasRenderPass())===!1){let Le=S.opaque,we=S.transmissive;if(w.setupLights(),B.isArrayCamera){let Ce=B.cameras;if(we.length>0)for(let Be=0,Qe=Ce.length;Be<Qe;Be++){let ut=Ce[Be];Zh(Le,we,A,ut)}yn&&O.render(A);for(let Be=0,Qe=Ce.length;Be<Qe;Be++){let ut=Ce[Be];Yh(S,A,ut,ut.viewport)}}else we.length>0&&Zh(Le,we,A,B),yn&&O.render(A),Yh(S,A,B)}P!==null&&G===0&&(Z.updateMultisampleRenderTarget(P),Z.updateRenderTargetMipmap(P)),Y&&I.end(E),A.isScene===!0&&A.onAfterRender(E,A,B),be.resetDefaultState(),D=-1,$=null,b.pop(),b.length>0?(w=b[b.length-1],Z.setTextureUnits(w.state.textureUnits),le===!0&&se.setGlobalState(E.clippingPlanes,w.state.camera)):w=null,_.pop(),_.length>0?S=_[_.length-1]:S=null,N!==null&&N.renderEnd()};function nc(A,B,j,Y){if(A.visible===!1)return;if(A.layers.test(B.layers)){if(A.isGroup)j=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(B);else if(A.isLight)w.pushLight(A),A.castShadow&&w.pushShadow(A);else if(A.isSprite){let Le=B.isArrayCamera?ge:K;if(!A.frustumCulled||A.intersectsFrustum(Le)){Y&&wt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(vt);let we=he.update(A),Ce=A.material;Ce.visible&&S.push(A,we,Ce,j,wt.z,null,B)}}else if(A.isMesh||A.isLine||A.isPoints){let Le=B.isArrayCamera?ge:K;if(!A.frustumCulled||A.intersectsFrustum(Le)){let we=he.update(A),Ce=A.material;if(Y&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),wt.copy(A.boundingSphere.center)):(we.boundingSphere===null&&we.computeBoundingSphere(),wt.copy(we.boundingSphere.center)),wt.applyMatrix4(A.matrixWorld).applyMatrix4(vt)),Array.isArray(Ce)){let Be=we.groups;for(let Qe=0,ut=Be.length;Qe<ut;Qe++){let Ne=Be[Qe],ft=Ce[Ne.materialIndex];ft&&ft.visible&&S.push(A,we,ft,j,wt.z,Ne,B)}}else Ce.visible&&S.push(A,we,Ce,j,wt.z,null,B)}}}let Te=A.children;for(let Le=0,we=Te.length;Le<we;Le++)nc(Te[Le],B,j,Y)}function Yh(A,B,j,Y){let{opaque:J,transmissive:Te,transparent:Le}=A;w.setupLightsView(j),le===!0&&se.setGlobalState(E.clippingPlanes,j),Y&&Me.viewport(oe.copy(Y)),J.length>0&&Go(J,B,j),Te.length>0&&Go(Te,B,j),Le.length>0&&Go(Le,B,j),Me.buffers.depth.setTest(!0),Me.buffers.depth.setMask(!0),Me.buffers.color.setMask(!0),Me.setPolygonOffset(!1)}function Zh(A,B,j,Y){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[Y.id]===void 0){let Ne=xt.has("EXT_color_buffer_half_float")||xt.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[Y.id]=new Ln(1,1,{generateMipmaps:!0,type:Ne?ci:Bn,minFilter:Gi,samples:Math.max(4,Pt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:dt.workingColorSpace})}let Te=w.state.transmissionRenderTarget[Y.id],Le=Y.viewport||oe;Te.setSize(Le.z*E.transmissionResolutionScale,Le.w*E.transmissionResolutionScale);let we=E.getRenderTarget(),Ce=E.getActiveCubeFace(),Be=E.getActiveMipmapLevel();E.setRenderTarget(Te),E.getClearColor(ne),ve=E.getClearAlpha(),ve<1&&E.setClearColor(16777215,.5),E.clear(),yn&&O.render(j);let Qe=E.toneMapping;E.toneMapping=yi;let ut=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),w.setupLightsView(Y),le===!0&&se.setGlobalState(E.clippingPlanes,Y),Go(A,j,Y),Z.updateMultisampleRenderTarget(Te),Z.updateRenderTargetMipmap(Te),xt.has("WEBGL_multisampled_render_to_texture")===!1){let Ne=!1;for(let ft=0,Jt=B.length;ft<Jt;ft++){let Nt=B[ft],{object:Lt,geometry:vn,material:Ue,group:Cn}=Nt;if(Ue.side===_n&&Lt.layers.test(Y.layers)){let Mt=Ue.side;Ue.side=xn,Ue.needsUpdate=!0,Jh(Lt,j,Y,vn,Ue,Cn),Ue.side=Mt,Ue.needsUpdate=!0,Ne=!0}}Ne===!0&&(Z.updateMultisampleRenderTarget(Te),Z.updateRenderTargetMipmap(Te))}E.setRenderTarget(we,Ce,Be),E.setClearColor(ne,ve),ut!==void 0&&(Y.viewport=ut),E.toneMapping=Qe}function Go(A,B,j){let Y=B.isScene===!0?B.overrideMaterial:null;for(let J=0,Te=A.length;J<Te;J++){let Le=A[J],{object:we,geometry:Ce,group:Be}=Le,Qe=Le.material;Qe.allowOverride===!0&&Y!==null&&(Qe=Y),we.layers.test(j.layers)&&Jh(we,B,j,Ce,Qe,Be)}}function Jh(A,B,j,Y,J,Te){N!==null&&J.isNodeMaterial&&N.setObject(A,J),A.onBeforeRender(E,B,j,Y,J,Te),A.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),J.onBeforeRender(E,B,j,Y,A,Te),J.transparent===!0&&J.side===_n&&J.forceSinglePass===!1?(J.side=xn,J.needsUpdate=!0,E.renderBufferDirect(j,B,Y,J,A,Te),J.side=hs,J.needsUpdate=!0,E.renderBufferDirect(j,B,Y,J,A,Te),J.side=_n):E.renderBufferDirect(j,B,Y,J,A,Te),A.onAfterRender(E,B,j,Y,J,Te)}function Kh(A){let B=0;for(let j of A)j.texture!==null&&B++;return B}function Vr(A,B,j){B.isScene!==!0&&(B=Vt);let Y=ze.get(A),J=w.state.lights,Te=w.state.shadowsArray,Le=J.state.version,we=Q.getParameters(A,J.state,Te,B,j,w.state.lightProbeGridArray),Ce=Q.getProgramCacheKey(we),Be=Y.programs;Y.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?B.environment:null,Y.fog=B.fog;let Qe=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;Y.envMap=C.get(A.envMap||Y.environment,Qe),Y.envMapRotation=Y.environment!==null&&A.envMap===null?B.environmentRotation:A.envMapRotation,Be===void 0&&(A.addEventListener("dispose",At),Be=new Map,Y.programs=Be,Y.programVariants=new Map);let ut=Be.get(Ce);if(ut!==void 0){if(Y.currentProgram===ut&&Y.lightsStateVersion===Le)return jh(A,we),ut}else we.uniforms=Q.getUniforms(A),N!==null&&A.isNodeMaterial&&N.build(A,j,we),A.onBeforeCompile(we,E),ut=Q.acquireProgram(we,Ce),Be.set(Ce,ut),Y.uniforms=we.uniforms;let Ne=Y.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ne.clippingPlanes=se.uniform),jh(A,we),Y.needsLights=cp(A),Y.lightsStateVersion=Le,Y.needsLights&&(Ne.ambientLightColor.value=J.state.ambient,Ne.lightProbe.value=J.state.probe,Ne.sunLights.value=J.state.sun,Ne.sunLightShadows.value=J.state.sunShadow,Ne.directionalLights.value=J.state.directional,Ne.directionalLightShadows.value=J.state.directionalShadow,Ne.spotLights.value=J.state.spot,Ne.spotLightShadows.value=J.state.spotShadow,Ne.rectAreaLights.value=J.state.rectArea,Ne.ltc_1.value=J.state.rectAreaLTC1,Ne.ltc_2.value=J.state.rectAreaLTC2,Ne.pointLights.value=J.state.point,Ne.pointLightShadows.value=J.state.pointShadow,Ne.hemisphereLights.value=J.state.hemi,Ne.sunShadowMatrix.value=J.state.sunShadowMatrix,Ne.sunShadowCascade.value=J.state.sunShadowCascade,Ne.directionalShadowMatrix.value=J.state.directionalShadowMatrix,Ne.spotLightMatrix.value=J.state.spotLightMatrix,Ne.spotLightMap.value=J.state.spotLightMap,Ne.pointShadowMatrix.value=J.state.pointShadowMatrix),Y.numLightProbeGrids=Kh(w.state.lightProbeGridArray),Y.currentProgram=ut,Y.uniformsList=null,ut}function op(A,B,j,Y,J){let Te=ze.get(A),Le=Te.currentProgram.id+","+Y+","+J,we=Te.programVariants.get(Le);return we===void 0?(we=Vr(A,B,j),Te.programVariants.set(Le,we)):(Te.currentProgram=we,Te.uniformsList=null,Te.outputColorSpace=Y,Te.toneMapping=J),we}function $h(A){if(A.uniformsList===null){let B=A.currentProgram.getUniforms();A.uniformsList=Or.seqWithValue(B.seq,A.uniforms)}return A.uniformsList}function jh(A,B){let j=ze.get(A);j.outputColorSpace=B.outputColorSpace,j.batching=B.batching,j.batchingColor=B.batchingColor,j.instancing=B.instancing,j.instancingColor=B.instancingColor,j.instancingMorph=B.instancingMorph,j.skinning=B.skinning,j.morphTargets=B.morphTargets,j.morphNormals=B.morphNormals,j.morphColors=B.morphColors,j.morphTargetsCount=B.morphTargetsCount,j.numClippingPlanes=B.numClippingPlanes,j.numIntersection=B.numClipIntersection,j.vertexAlphas=B.vertexAlphas,j.vertexTangents=B.vertexTangents,j.toneMapping=B.toneMapping}function ap(A,B,j,Y,J){B.isScene!==!0&&(B=Vt),Z.resetTextureUnits();let Te=B.fog,Le=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?B.environment:null,we=P===null?E.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:dt.workingColorSpace,Ce=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,Be=C.get(Y.envMap||Le,Ce),Qe=Y.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,ut=!!j.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Ne=!!j.morphAttributes.position,ft=!!j.morphAttributes.normal,Jt=!!j.morphAttributes.color,Nt=yi;Y.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Nt=E.toneMapping);let Lt=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,vn=Lt!==void 0?Lt.length:0,Ue=ze.get(Y),Cn=w.state.lights;if(le===!0&&(St===!0||A!==$)){let Bt=A===$&&Y.id===D;se.setState(Y,A,Bt)}let Mt=!1,_s=!1;Y.version===Ue.__version?Ue.needsLights&&Ue.lightsStateVersion!==Cn.state.version||J.isBatchedMesh&&Ue.batching===!1||!J.isBatchedMesh&&Ue.batching===!0||J.isBatchedMesh&&Ue.batchingColor===!0&&J._colorsTexture===null||J.isBatchedMesh&&Ue.batchingColor===!1&&J._colorsTexture!==null||J.isInstancedMesh&&Ue.instancing===!1||!J.isInstancedMesh&&Ue.instancing===!0||J.isSkinnedMesh&&Ue.skinning===!1||!J.isSkinnedMesh&&Ue.skinning===!0||J.isInstancedMesh&&Ue.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&Ue.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&Ue.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&Ue.instancingMorph===!1&&J.morphTexture!==null||Ue.envMap!==Be||Y.fog===!0&&Ue.fog!==Te||Ue.numClippingPlanes!==void 0&&(Ue.numClippingPlanes!==se.numPlanes||Ue.numIntersection!==se.numIntersection)||Ue.vertexAlphas!==Qe||Ue.vertexTangents!==ut||Ue.morphTargets!==Ne||Ue.morphNormals!==ft||Ue.morphColors!==Jt||Ue.morphTargetsCount!==vn||Ue.numLightProbeGrids!==Kh(w.state.lightProbeGridArray)?Mt=!0:(Ue.outputColorSpace!==we||Ue.toneMapping!==Nt)&&(_s=!0):(Mt=!0,Ue.__version=Y.version);let Mn=Ue.currentProgram;(Mt===!0||_s===!0)&&(Mn=_s===!0?op(Y,B,J,we,Nt):Vr(Y,B,J),N&&Y.isNodeMaterial&&N.onUpdateProgram(Y,Mn,Ue));let Vo=!1,Yi=!1,ys=!1,_t=Mn.getUniforms(),mn=Ue.uniforms;if(Me.useProgram(Mn.program)&&(Vo=!0,Yi=!0,ys=!0),Y.id!==D&&(D=Y.id,Yi=!0),Vo||$!==A){Me.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),_t.setValue(H,"projectionMatrix",A.projectionMatrix),_t.setValue(H,"viewMatrix",A.matrixWorldInverse);let un=_t.map.cameraPosition;un!==void 0&&un.setValue(H,Oe.setFromMatrixPosition(A.matrixWorld)),Pt.logarithmicDepthBuffer&&_t.setValue(H,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&_t.setValue(H,"isOrthographic",A.isOrthographicCamera===!0),$!==A&&($=A,Yi=!0,ys=!0)}if(Ue.needsLights&&(Cn.state.sunShadowMap.length>0&&_t.setValue(H,"sunShadowMap",Cn.state.sunShadowMap,Z),Cn.state.directionalShadowMap.length>0&&_t.setValue(H,"directionalShadowMap",Cn.state.directionalShadowMap,Z),Cn.state.spotShadowMap.length>0&&_t.setValue(H,"spotShadowMap",Cn.state.spotShadowMap,Z),Cn.state.pointShadowMap.length>0&&_t.setValue(H,"pointShadowMap",Cn.state.pointShadowMap,Z)),J.isSkinnedMesh){_t.setOptional(H,J,"bindMatrix"),_t.setOptional(H,J,"bindMatrixInverse");let Bt=J.skeleton;Bt&&(Bt.boneTexture===null&&Bt.computeBoneTexture(),_t.setValue(H,"boneTexture",Bt.boneTexture,Z))}J.isBatchedMesh&&(_t.setOptional(H,J,"batchingTexture"),_t.setValue(H,"batchingTexture",J._matricesTexture,Z),_t.setOptional(H,J,"batchingIdTexture"),_t.setValue(H,"batchingIdTexture",J._indirectTexture,Z),_t.setOptional(H,J,"batchingColorTexture"),J._colorsTexture!==null&&_t.setValue(H,"batchingColorTexture",J._colorsTexture,Z));let ii=j.morphAttributes;if((ii.position!==void 0||ii.normal!==void 0||ii.color!==void 0)&&ae.update(J,j,Mn),(Yi||Ue.receiveShadow!==J.receiveShadow)&&(Ue.receiveShadow=J.receiveShadow,_t.setValue(H,"receiveShadow",J.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&B.environment!==null&&(mn.envMapIntensity.value=B.environmentIntensity),mn.dfgLUT!==void 0&&(mn.dfgLUT.value=hy()),Yi){if(_t.setValue(H,"toneMappingExposure",E.toneMappingExposure),Ue.needsLights&&lp(mn,ys),Te&&Y.fog===!0&&ue.refreshFogUniforms(mn,Te),ue.refreshMaterialUniforms(mn,Y,pe,Fe,w.state.transmissionRenderTarget[A.id]),Ue.needsLights&&Ue.numLightProbeGrids>0){let Bt=v,un=0;for(let Ei of w.state.lightProbeGridArray)Ei.texture!==null&&(Bt.textures[un]=Ei.texture,Bt.min[un]=Ei.boundingBox.min,Bt.max[un]=Ei.boundingBox.max,Bt.resolution[un]=Ei.resolution,un++);for(let Ei in Bt)Bt[Ei].length=un;mn.probesSH.value=Bt.textures,mn.probesMin.value=Bt.min,mn.probesMax.value=Bt.max,mn.probesResolution.value=Bt.resolution}Or.upload(H,$h(Ue),mn,Z)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Or.upload(H,$h(Ue),mn,Z),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&_t.setValue(H,"center",J.center),_t.setValue(H,"modelViewMatrix",J.modelViewMatrix),_t.setValue(H,"normalMatrix",J.normalMatrix),_t.setValue(H,"modelMatrix",J.matrixWorld),Y.uniformsGroups!==void 0){let Bt=Y.uniformsGroups;for(let un=0,Ei=Bt.length;un<Ei;un++){let eu=Bt[un];Ve.update(eu,Mn),Ve.bind(eu,Mn)}}return Mn}function lp(A,B){A.ambientLightColor.needsUpdate=B,A.lightProbe.needsUpdate=B,A.sunLights.needsUpdate=B,A.sunLightShadows.needsUpdate=B,A.directionalLights.needsUpdate=B,A.directionalLightShadows.needsUpdate=B,A.pointLights.needsUpdate=B,A.pointLightShadows.needsUpdate=B,A.spotLights.needsUpdate=B,A.spotLightShadows.needsUpdate=B,A.rectAreaLights.needsUpdate=B,A.hemisphereLights.needsUpdate=B}function cp(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(A,B,j){let Y=ze.get(A);Y.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),ze.get(A.texture).__webglTexture=B,ze.get(A.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:j,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,B){let j=ze.get(A);j.__webglFramebuffer=B,j.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(A,B=0,j=0){P=A,V=B,G=j;let Y=null,J=!1,Te=!1;if(A){let we=ze.get(A);if(we.__useDefaultFramebuffer!==void 0){Me.bindFramebuffer(H.FRAMEBUFFER,we.__webglFramebuffer),oe.copy(A.viewport),fe.copy(A.scissor),De=A.scissorTest,Me.viewport(oe),Me.scissor(fe),Me.setScissorTest(De),D=-1;return}else if(we.__webglFramebuffer===void 0)Z.setupRenderTarget(A);else if(we.__hasExternalTextures)Z.rebindTextures(A,ze.get(A.texture).__webglTexture,ze.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Qe=A.depthTexture;if(we.__boundDepthTexture!==Qe){if(Qe!==null&&ze.has(Qe)&&(A.width!==Qe.image.width||A.height!==Qe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Z.setupDepthRenderbuffer(A)}}let Ce=A.texture;(Ce.isData3DTexture||Ce.isDataArrayTexture||Ce.isCompressedArrayTexture)&&(Te=!0);let Be=ze.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Be[B])?Y=Be[B][j]:Y=Be[B],J=!0):A.samples>0&&Z.useMultisampledRTT(A)===!1?Y=ze.get(A).__webglMultisampledFramebuffer:Array.isArray(Be)?Y=Be[j]:Y=Be,oe.copy(A.viewport),fe.copy(A.scissor),De=A.scissorTest}else oe.copy(We).multiplyScalar(pe).floor(),fe.copy(te).multiplyScalar(pe).floor(),De=q;if(j!==0&&(Y=L),Me.bindFramebuffer(H.FRAMEBUFFER,Y)&&Me.drawBuffers(A,Y),Me.viewport(oe),Me.scissor(fe),Me.setScissorTest(De),J){let we=ze.get(A.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+B,we.__webglTexture,j)}else if(Te){let we=B;for(let Ce=0;Ce<A.textures.length;Ce++){let Be=ze.get(A.textures[Ce]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+Ce,Be.__webglTexture,j,we)}}else if(A!==null&&j!==0){let we=ze.get(A.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,we.__webglTexture,j)}D=-1};function Qh(A){let B=ze.get(A);return(B.__readFormat!==A.format||B.__readType!==A.type)&&(B.__readFormat=A.format,B.__readType=A.type,B.__formatReadable=Pt.textureFormatReadable(A.format),B.__typeReadable=Pt.textureTypeReadable(A.type)),B}this.readRenderTargetPixels=function(A,B,j,Y,J,Te,Le,we=0){if(!(A&&A.isWebGLRenderTarget)){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ce=ze.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Le!==void 0&&(Ce=Ce[Le],Array.isArray(Ce)&&(Ce=Ce[0])),Ce){Me.bindFramebuffer(H.FRAMEBUFFER,Ce);try{let Be=A.textures[we],Qe=Be.format,ut=Be.type;A.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+we);let Ne=Qh(Be);if(Ne.__formatReadable===!1){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ne.__typeReadable===!1){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=A.width-Y&&j>=0&&j<=A.height-J&&H.readPixels(B,j,Y,J,xe.convert(Qe),xe.convert(ut),Te)}finally{let Be=P!==null?ze.get(P).__webglFramebuffer:null;Me.bindFramebuffer(H.FRAMEBUFFER,Be)}}},this.readRenderTargetPixelsAsync=async function(A,B,j,Y,J,Te,Le,we=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ce=ze.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Le!==void 0&&(Ce=Ce[Le],Array.isArray(Ce)&&(Ce=Ce[0])),Ce)if(B>=0&&B<=A.width-Y&&j>=0&&j<=A.height-J){Me.bindFramebuffer(H.FRAMEBUFFER,Ce);let Be=A.textures[we],Qe=Be.format,ut=Be.type;A.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+we);let Ne=Qh(Be);if(Ne.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ne.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ft=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,ft),H.bufferData(H.PIXEL_PACK_BUFFER,Te.byteLength,H.STREAM_READ),H.readPixels(B,j,Y,J,xe.convert(Qe),xe.convert(ut),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null);let Jt=P!==null?ze.get(P).__webglFramebuffer:null;Me.bindFramebuffer(H.FRAMEBUFFER,Jt);let Nt=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await Yf(H,Nt,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,ft),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,Te),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(ft),H.deleteSync(Nt),Te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,B=null,j=0){let Y=Math.pow(2,-j),J=Math.floor(A.image.width*Y),Te=Math.floor(A.image.height*Y),Le=B!==null?B.x:0,we=B!==null?B.y:0;Z.setTexture2D(A,0),H.copyTexSubImage2D(H.TEXTURE_2D,j,0,0,Le,we,J,Te),Me.unbindTexture()},this.copyTextureToTexture=function(A,B,j=null,Y=null,J=0,Te=0){let Le,we,Ce,Be,Qe,ut,Ne,ft,Jt,Nt=A.isCompressedTexture?A.mipmaps[Te]:A.image;if(j!==null)Le=j.max.x-j.min.x,we=j.max.y-j.min.y,Ce=j.isBox3?j.max.z-j.min.z:1,Be=j.min.x,Qe=j.min.y,ut=j.isBox3?j.min.z:0;else{let _t=Math.pow(2,-J);Le=Math.floor(Nt.width*_t),we=Math.floor(Nt.height*_t),A.isDataArrayTexture?Ce=Nt.depth:A.isData3DTexture?Ce=Math.floor(Nt.depth*_t):Ce=1,Be=0,Qe=0,ut=0}Y!==null?(Ne=Y.x,ft=Y.y,Jt=Y.z):(Ne=0,ft=0,Jt=0);let Lt=xe.convert(B.format),vn=xe.convert(B.type),Ue;B.isData3DTexture?(Z.setTexture3D(B,0),Ue=H.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(Z.setTexture2DArray(B,0),Ue=H.TEXTURE_2D_ARRAY):(Z.setTexture2D(B,0),Ue=H.TEXTURE_2D),Me.activeTexture(H.TEXTURE0),Me.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,B.flipY),Me.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),Me.pixelStorei(H.UNPACK_ALIGNMENT,B.unpackAlignment);let Cn=Me.getParameter(H.UNPACK_ROW_LENGTH),Mt=Me.getParameter(H.UNPACK_IMAGE_HEIGHT),_s=Me.getParameter(H.UNPACK_SKIP_PIXELS),Mn=Me.getParameter(H.UNPACK_SKIP_ROWS),Vo=Me.getParameter(H.UNPACK_SKIP_IMAGES);Me.pixelStorei(H.UNPACK_ROW_LENGTH,Nt.width),Me.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Nt.height),Me.pixelStorei(H.UNPACK_SKIP_PIXELS,Be),Me.pixelStorei(H.UNPACK_SKIP_ROWS,Qe),Me.pixelStorei(H.UNPACK_SKIP_IMAGES,ut);let Yi=A.isDataArrayTexture||A.isData3DTexture,ys=B.isDataArrayTexture||B.isData3DTexture;if(A.isDepthTexture){let _t=ze.get(A),mn=ze.get(B),ii=ze.get(_t.__renderTarget),Bt=ze.get(mn.__renderTarget);Me.bindFramebuffer(H.READ_FRAMEBUFFER,ii.__webglFramebuffer),Me.bindFramebuffer(H.DRAW_FRAMEBUFFER,Bt.__webglFramebuffer);for(let un=0;un<Ce;un++)Yi&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,ze.get(A).__webglTexture,J,ut+un),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,ze.get(B).__webglTexture,Te,Jt+un)),H.blitFramebuffer(Be,Qe,Be+Le,Qe+we,Ne,ft,Ne+Le,ft+we,H.DEPTH_BUFFER_BIT,H.NEAREST);Me.bindFramebuffer(H.READ_FRAMEBUFFER,null),Me.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(J!==0||A.isRenderTargetTexture||ze.has(A)){let _t=ze.get(A),mn=ze.get(B);Me.bindFramebuffer(H.READ_FRAMEBUFFER,R),Me.bindFramebuffer(H.DRAW_FRAMEBUFFER,U);for(let ii=0;ii<Ce;ii++)Yi?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,_t.__webglTexture,J,ut+ii):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,_t.__webglTexture,J),ys?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,mn.__webglTexture,Te,Jt+ii):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,mn.__webglTexture,Te),J!==0?H.blitFramebuffer(Be,Qe,Be+Le,Qe+we,Ne,ft,Ne+Le,ft+we,H.COLOR_BUFFER_BIT,H.NEAREST):ys?H.copyTexSubImage3D(Ue,Te,Ne,ft,Jt+ii,Be,Qe,Le,we):H.copyTexSubImage2D(Ue,Te,Ne,ft,Be,Qe,Le,we);Me.bindFramebuffer(H.READ_FRAMEBUFFER,null),Me.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else ys?A.isDataTexture||A.isData3DTexture?H.texSubImage3D(Ue,Te,Ne,ft,Jt,Le,we,Ce,Lt,vn,Nt.data):B.isCompressedArrayTexture?H.compressedTexSubImage3D(Ue,Te,Ne,ft,Jt,Le,we,Ce,Lt,Nt.data):H.texSubImage3D(Ue,Te,Ne,ft,Jt,Le,we,Ce,Lt,vn,Nt):A.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,Te,Ne,ft,Le,we,Lt,vn,Nt.data):A.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,Te,Ne,ft,Nt.width,Nt.height,Lt,Nt.data):H.texSubImage2D(H.TEXTURE_2D,Te,Ne,ft,Le,we,Lt,vn,Nt);Me.pixelStorei(H.UNPACK_ROW_LENGTH,Cn),Me.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Mt),Me.pixelStorei(H.UNPACK_SKIP_PIXELS,_s),Me.pixelStorei(H.UNPACK_SKIP_ROWS,Mn),Me.pixelStorei(H.UNPACK_SKIP_IMAGES,Vo),Te===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&H.generateMipmap(Ue),Me.unbindTexture()},this.initRenderTarget=function(A){ze.get(A).__webglFramebuffer===void 0&&Z.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Z.setTextureCube(A,0):A.isData3DTexture?Z.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Z.setTexture2DArray(A,0):Z.setTexture2D(A,0),Me.unbindTexture()},this.resetState=function(){V=0,G=0,P=null,Me.reset(),be.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=dt._getUnpackColorSpace()}};function Nd(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new Ht;c.morphTargetsRelative=a;let l=0;for(let u=0;u<i.length;++u){let d=i[u],h=0,m=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in d.attributes){if(!n.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(d.attributes[g]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in d.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[g].length!==i[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;o[g]===void 0&&(o[g]=[]),o[g].push(d.morphAttributes[g]),m++}if(m!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let g;if(t)g=d.index.count;else if(d.attributes.position!==void 0)g=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,g,u),l+=g}}if(t){let u=0,d=[];for(let h=0;h<i.length;++h){let m=i[h].index;for(let g=0;g<m.count;++g)d.push(m.getX(g)+u);u+=i[h].attributes.position.count}c.setIndex(d)}for(let u in r){let d=Dd(r[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,d)}for(let u in o){let d=o[u][0].length;if(d!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let h=0;h<d;++h){let m=[];for(let M=0;M<o[u].length;++M)m.push(o[u][M][h]);let g=Dd(m);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(g)}}}return c}function Dd(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){let u=i[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let o=new e(r),a=new tn(o,t,n),c=0;for(let l=0;l<i.length;++l){let u=i[l];if(u.isInterleavedBufferAttribute){let d=c/t;for(let h=0,m=u.count;h<m;h++)for(let g=0;g<t;g++){let M=u.getComponent(h,g);a.setComponent(h+d,g,M)}}else o.set(u.array,c);c+=u.count*t}return s!==void 0&&(a.gpuType=s),a}var uy=`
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
}`,fy=`varying vec2 st;
void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,rn=Math.random,jn=X;function Ud(i,e){let t=new Kn,n=new Rs(Uint8Array.from({length:4096},()=>rn()*256),64,64,Fr);n.wrapS=n.wrapT=ss,n.magFilter=n.minFilter=gn,n.needsUpdate=!0;let s=S=>(i.add(S),S.visible=!1,S),r=[],o=[],a=[],c=[],l=new go(16744489,0,24,1.65);i.add(l);let u=0,d=new jt,h=new jn(0,0,1),m=new Ke,g=s(new Is(new _i,new Yt,380)),M=s(new Is(t,new zn({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-1,vertexShader:"varying vec2 st;void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 st;
   void main(){
    vec2 p=st*2.-1.;float v=atan(p.y,p.x);
    float d=length(p)+.055*sin(v*17.)+.087*cos(7.*v);
    float edge=smoothstep(.37,.53,d);
    gl_FragColor=vec4(mix(vec3(.014,.019,.028),vec3(.56,.63,.7),edge),1.-smoothstep(.4,.93,d));
    #include <colorspace_fragment>
   }`}),80));g.frustumCulled=M.frustumCulled=!1;function f(S,w,_,b,I){let E=r.find(N=>!N.visible);if(!E&&r.length<76&&(E=s(new Ut(t,new zn({uniforms:{phase:{value:0},field:{value:n},seed:{value:0},heat:{value:0}},vertexShader:fy,fragmentShader:uy,transparent:!0,depthWrite:!1}))),r.push(E)),!E)return;let F=E.material.uniforms;F.heat.value=I,F.seed.value=rn()*47,E.position.copy(S),Object.assign(E,{visible:!0,velocity:w,size:_,life:b,age:0,spin:rn()*6})}function p(S,w,_,b,I,E,F){for(let N=0;N<_;N++){let L=new jn(rn()-.5,rn()-.4,rn()-.5).normalize();L.dot(w)<0&&L.reflect(w),L.addScaledVector(w,.18).multiplyScalar(I*(.34+rn()*.69)),a.length===g.instanceMatrix.count&&a.shift(),a.push({p:S.clone(),v:L,life:(.22+rn()*.42)*(I>12?1.75:1),color:b[N%b.length],size:E*(.45+rn()),hot:F})}}function x(S,w){if(S.k==="fire")for(let[L,R,U,V,G]of S.impacts||[]){if(S.i!==w&&["suit","vehicle"].includes(V))continue;let P=new jn;G&&P.setComponent(Math.abs(G)-1,Math.sign(G));let D=V==="snow"||V==="ice",$=V==="pine"||V==="lodge",oe=["freight","door","rail","vehicle","crane","case"].includes(V),fe=new jn(L,R,U).addScaledVector(P,V==="freight"?.104:V==="snow"?.052:.03),De=S.gun===1?1.55:S.gun===3?.74:1;G&&!["pine","door"].includes(V)&&(c.length===80&&c.shift(),d.position.copy(fe),d.quaternion.setFromUnitVectors(h,P),d.rotateZ(rn()*6),d.scale.setScalar(De*(D?.29:.21)),d.updateMatrix(),c.push({matrix:d.matrix.clone(),life:D?6:24}));let ne=D?[14874879,8826325,16777215]:$?[8934960,13804398,4731430]:oe?[16757049,16740387,16775365]:V==="suit"?[16304539,5596538,13625851]:[11188167,5854552,15002354];p(fe,P,S.gun===3?5:oe?17:11,ne,oe?10:5,oe?.022*De:.044*De,oe),f(fe,P.clone().multiplyScalar(.56).add(new jn(.23,.61,0)),De*(D?1.3:.8),D?.61:.37,D?-1:0)}if(!["blast","burst","pulse"].includes(S.k))return;let _=S.k==="blast",b=S.k==="pulse"&&S.type!==4,I=_?1.48:b?.53:.91,E=new jn(S.x,S.y+.52,S.z);for(let L=0;L<(b?5:11);L++){let R=L*2.4,U=rn()*1.55*I,V=new jn(Math.cos(R)*U,rn()*1.7*I,Math.sin(R)*U);f(E.clone().addScaledVector(V,.52),V.add(new jn(.45,1.47,0)),I*(3+rn()*4),b?.89:1.25+rn()*1.1,b?-1:1)}let F=new jn;p(E,F,95,b?[13236991,5229300]:[16774565,16752676,16731919],20*I,.043,!0),p(E,F,34,[3490646,1778740,10001824],14*I,.13,!1);let N=o.find(L=>!L.visible);!N&&o.length<6&&(N=s(new Ut(new Ds(.94,1,64),new Yt({transparent:!0,side:_n,depthWrite:!1,blending:_o}))),o.push(N)),N&&(N.position.copy(E),N.rotation.x=-Math.PI/2,N.material.color.set(b?8977151:16763783),N.age=0,N.visible=!0,N.radius=I*8),l.position.copy(E),l.color.set(b?9038591:16746795),l.intensity=I*120,u=Math.max(u,.047*I*Math.max(0,1-e.position.distanceTo(E)/28))}let y=-1;function v(S,w){if(w.time-y>.14){y=w.time;for(let b of w.fires)if(w.time>=b.start)for(let I=-4;I<=4;I++){let E=b.x+3.75*I,F=b.z+(rn()-.5)*5,N=at(E,F,w.map);for(let R of w.ceilings)Math.abs(E-R.x)<R.w&&Math.abs(F-R.z)<R.d&&(N=Math.max(N,R.h));let L=new jn(E,N+.6,F);f(L,new jn(.5,4+rn()*2,.18),5+rn()*2,.79,1),p(L,new jn(0,1,0),2,[16759361,16730640],6,.034,!0)}}l.intensity*=Math.exp(-S*9),e.rotateX((rn()-.5)*u),e.rotateZ((rn()-.5)*u),u*=Math.exp(-S*7);for(let b of r)if(b.visible){let I=(b.age+=S)/b.life;if(I>=1){b.visible=!1;continue}b.material.uniforms.phase.value=I,b.position.addScaledVector(b.velocity,S),b.scale.setScalar(b.size*(.2+.53*(1-Math.exp(-I*10))+.44*I)),b.quaternion.copy(e.quaternion),b.rotateZ(b.spin+I*.55)}for(let b of o)if(b.visible){let I=(b.age+=S)/.49;b.scale.setScalar(b.radius*Math.sqrt(I)),b.visible=I<1,b.material.opacity=.69*(1-I)}let _=0;for(let b=a.length-1;b>=0;b--){let I=a[b];if((I.life-=S)<=0){a.splice(b,1);continue}I.v.y-=S*13,I.p.addScaledVector(I.v,S),I.v.multiplyScalar(Math.exp(-S*1.8));let E=I.size*Math.min(1,I.life*7);d.position.copy(I.p),d.quaternion.setFromUnitVectors(h,I.v.clone().normalize()),d.scale.set(E,E,I.hot?E*(1+I.v.length()*.72):E*1.55),d.updateMatrix(),g.setMatrixAt(_,d.matrix),g.setColorAt(_++,m.set(I.color))}g.visible=!!_,g.count=_,_&&(g.instanceMatrix.needsUpdate=g.instanceColor.needsUpdate=!0),_=0;for(let b=c.length-1;b>=0;b--)(c[b].life-=S)<=0?c.splice(b,1):M.setMatrixAt(_++,c[b].matrix);M.count=_,M.visible=!!_,M.instanceMatrix.needsUpdate=!0}return{event:x,draw:v,dispose(){n.dispose(),g.dispose(),M.dispose()}}}function Fd(i){let e=Array.from({length:6},Iu),t=new jt,n=new Ke,s=new Ke(15017499),r=new Ke(16768323),o=new Is(new Kn(.246,.49).rotateX(-Math.PI/2),new zn({depthWrite:!1,transparent:!0,vertexShader:`varying vec2 coords;varying vec3 tint;
   void main(){coords=uv;tint=instanceColor;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 coords;varying vec3 tint;
   void main(){
    vec2 p=coords*2.-1.;
    float sole=length(vec2(p.x,(p.y-.35)*1.56));
    float heel=length(vec2(p.x*1.29,(p.y+.63)*2.85));
    float edge=min(sole,heel);
    float tread=step(.23,fract((p.y-.23*abs(p.x))*4.));
    gl_FragColor=vec4(tint*(.52+.48*tread),(1.-smoothstep(.82,1.,edge))*tint.r);
    #include <colorspace_fragment>
   }`}),384);return o.frustumCulled=!1,o.visible=!1,i.add(o),{dispose(){o.dispose()},draw(a,c,l){let u=0;for(let d of a.players)if(d.i%2!==c.i%2)for(let h of e[d.i](a.time,c,d)){let m=(x,y)=>h.roof?h.y:at(x,y,a.map),g=m(h.x,h.z),M=(m(h.x+.2,h.z)-m(h.x-.2,h.z))/.4,f=(m(h.x,h.z+.2)-m(h.x,h.z-.2))/.4;t.position.set(h.x,g+.068,h.z),t.quaternion.setFromUnitVectors(new X(0,1,0),new X(-M,1,-f).normalize()),t.rotateY(-h.yaw),t.updateMatrix();let p=Math.max(0,1-(a.time-h.at)/10);o.setMatrixAt(u,t.matrix),o.setColorAt(u++,n.copy(s).lerp(r,p*p).multiplyScalar(Math.min(1,p*3)))}o.visible=u>0,o.count=u,u&&(o.instanceMatrix.needsUpdate=o.instanceColor.needsUpdate=!0)}}}var ks=new Map,Xl=new Map;function He(i,e=0,t=0,n=0){let s=new Di;return i.add(s),s.position.set(e,t,n),s}function Xt(i,e,t,n,s,r,o,a,c,l=0,u=0,d=0){Xl.has(e)||Xl.set(e,e==="box"?new _i:e==="orb"?new Tr(1,16,12):e==="puff"?new wr(1,0):e==="ring"?new Ar(.54,.105,9,32):e==="cyl"?new Ls(1,1,1,16):new ho(1,1,e==="peak"?5:12)),ks.has(t)||ks.set(t,t===et?new Yt({color:t}):new ki({color:t}));let h=new Ut(Xl.get(e),ks.get(t));return i.add(h),h.position.set(n,s,r),h.scale.set(o,a,c),h.rotation.set(l,u,d),h}var z=(i,...e)=>Xt(i,"box",...e),pt=(i,...e)=>Xt(i,"orb",...e),st=(i,...e)=>Xt(i,"cyl",...e),Po=(i,...e)=>Xt(i,"cone",...e),ql=(i,...e)=>Xt(i,"ring",...e);function Ct(i){let e=[],t=i.matrixWorld.clone();i.updateWorldMatrix(!0,!0),t.copy(i.matrixWorld).invert(),i.traverse(s=>{if(!s.isMesh)return;let r=s.geometry.index?s.geometry.toNonIndexed():s.geometry.clone();r.applyMatrix4(t.clone().multiply(s.matrixWorld)),r.deleteAttribute("uv");let o=new Float32Array(r.attributes.position.count*3),a=s.material.color.clone();s.material.isMeshBasicMaterial&&a.multiplyScalar(2.9);for(let c=0;c<o.length;c+=3)a.toArray(o,c);r.setAttribute("color",new tn(o,3)),e.push(r)}),i.clear();let n=new Ut(Nd(e),new ki({vertexColors:!0}));return n.castShadow=n.receiveShadow=!0,i.add(n),n}var et=16760412,Zt=14806522,ke=5662069,qt=1251872,Re=2371645,Wt=922910,fs=2246234,ct=15688994,on=12701146,Gs=11962450,Pe=Math.PI;function bt(i,e,t,n,s,r=s){let o=new X(...t),a=new X(...n).sub(o),c=z(i,e,...o.addScaledVector(a,.5).toArray(),s,a.length(),r);return c.quaternion.setFromUnitVectors(new X(0,1,0),a.normalize()),c}function Od(i,e,t,n,s){let r=He(i,e,0,t);r.scale.setScalar(n/10),z(r,4668729,0,4,0,.48,8,.48);for(let o=0;o<8;o++){let a=1.7-o*.19,c=1+o*1.06;Xt(r,"peak",2178370,0,c+1,0,a,3.7,a,0,o);for(let l=0;l<6;l++){let u=l*Pe/3+o,d=Math.cos(u)*a,h=Math.sin(u)*a;Xt(r,"puff",2377549,.62*d,c,.62*h,a*.41,.65,a*.73,.42,Pe/2-u,.1),Xt(r,"puff",s()<.3?12045534:Zt,.61*d,c+.47,.61*h,a*.43,.46,a*.71,.43,Pe/2-u,.1)}}}function dy(i,e){let t=91,n=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,s=He(e),r=He(e),o=new fo,a=o.load("snow.webp");a.wrapS=a.wrapT=ss,a.colorSpace=Tn,a.anisotropy=4;let c=o.load("range.webp");c.wrapS=mr,c.repeat.set(2,1),c.colorSpace=Tn;let l=new Ut(new Tr(505,96,64),new Yt({side:xn,map:c,color:[16775672,8492992,13952760][i.map],fog:!1})),u=l.geometry.attributes.uv;for(let x=0;x<u.count;x++){let y=u.getY(x)-.5;u.setY(x,.45+.55*Math.tanh(y*5.6))}l.rotation.y=.86,l.visible=!!c.image,e.add(l),l.userData.grain=a;let d=document.createElement("canvas");d.width=d.height=1024;let h=d.getContext("2d");h.fillStyle="#fff",h.fillRect(0,0,1024,1024),h.translate(512,512),h.scale(4,1024/448);for(let x=-88;x<88;x+=2)for(let y=-160;y<160;y+=2)Nn(x,y,i.map)<-.8&&(h.fillStyle="#98bfd3",h.fillRect(x,y,2.03,2.03));for(let x of[-77,-47,-7,0,7,47,77]){for(let y of[-.7,.7])h.fillStyle="#e0e7ed",h.fillRect(x+y,-200,.35,400);for(let y=-200;y<200;y+=.55)h.fillStyle="#e7ebef",h.fillRect(x-.35,y,.78,.25)}for(let x of i.walls)if(!x.base)for(let y=0;y<7;y++){let v=y*.35;h.fillStyle="rgba(22,47,76,.115)",h.fillRect(x.x-x.w-v,x.z-x.d-v,2*(x.w+v),2*(x.d+v))}for(let x of i.caves){let y=h.createLinearGradient(x.x-6,x.z,x.x+6,x.z);y.addColorStop(0,"#235c82"),y.addColorStop(.5,"#6bb4c9"),y.addColorStop(1,"#22618a"),h.fillStyle=y,h.fillRect(x.x-10,x.z-x.d,20,x.d*2);for(let v=-1;v<=1;v+=2)h.fillStyle="#94dbea",h.fillRect(x.x-4,x.z+v*(x.d+1),8,.46)}let m=new Kn(256,448,128,224),g=m.attributes.position;for(let x=0;x<g.count;x++)g.setZ(x,Nn(g.getX(x),-g.getY(x),i.map));m.computeVertexNormals();let M=new Ut(m,new ki({map:new Sr(d),color:14740983}));M.receiveShadow=!0,M.rotation.x=-Pe/2,e.add(M);function f(x){x.onBeforeCompile=y=>{y.uniforms.snowGrain={value:a},y.vertexShader=`varying vec3 vWorld;
`+y.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vWorld=(modelMatrix*vec4(position,1.)).xyz;`),y.fragmentShader=`uniform sampler2D snowGrain;varying vec3 vWorld;
`+y.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
   vec3 p=vWorld*.092; vec2 uv=p.xz+p.y*vec2(.75,.74);
   vec3 frost=texture2D(snowGrain,uv).rgb;
   vec3 flecks=texture2D(snowGrain,uv*4.1).rgb;
   diffuseColor.rgb *= (.39+.91*frost)*(.73+.47*flecks);
   float cap=smoothstep(.35,.94,diffuseColor.b);
   float drift=sin(uv.y*69.+uv.x*21.+frost.r*6.);
   diffuseColor.rgb+=cap*(vec3(.035,.054,.08)*drift+vec3(.17,.21,.24)*smoothstep(.77,.95,flecks.r));
   `)}}f(M.material);for(let x of[1,-1]){let y=He(s,48*x,0,47*x);x<0&&(y.rotation.y=Pe),z(y,ke,0,2.49,-5,10,5,10),z(y,ke,0,2.32,9,10,.36,Math.hypot(18,5),Math.atan(5/18));for(let v=0;v<18;v++){z(y,Re,0,5.02-v*5/18,v,9.9,.058,.14,.27);for(let S of[-1,1])z(y,v%3?on:ct,S*4.3,5.05-v*5/18,v,.38,.03,.87,.27)}}for(let x=0;x<4;x++){let y=He(s);y.rotation.y=x*Pe/2;let v=x%2?200:88,S=x%2?88:200;for(let w=-v;w<v;w+=8){let _=x%2?Nn(S,-w,i.map):0;z(y,ke,w,_+1,S+.5,.23,3.3,.23),z(y,ct,w,_+2.3,S+.5,.29,.4,.29);for(let b of[.5,1.7])bt(y,ke,[w,_+b,S+.5],[w+8,b+(x%2?Nn(S,-w-8,i.map):0),S+.5],.09);Xt(y,"puff",n()<.5?9874105:Zt,w,0,S+14+n()*6,12,2+n()*12,11,0,n(),.16),n()<.35&&Od(r,Math.cos(y.rotation.y)*w+Math.sin(y.rotation.y)*(S+6),Math.cos(y.rotation.y)*(S+6)-Math.sin(y.rotation.y)*w,9+n()*9,n)}}if(i.hold)for(let x=0;x<64;x++){let y=He(s);y.rotation.y=2*Pe*x/64,z(y,et,0,.082,In.r,1.07,.14,.29),x%8===0&&(st(y,Re,0,.76,In.r,.105,1.54,.105),st(y,et,0,1.32,In.r,.133,.67,.133))}function p(x,y,v,S){let w=He(x,y,2.24,v);w.rotation.y=S,z(w,Re,0,0,0,1.13,1.39,.074);for(let _ of[-1,1]){z(w,et,_*.536,0,.052,.055,1.39,.04);for(let b of[-.2,.25])bt(w,7471079,[_*.353,b-.14,.064],[0,b+.15,.064],.135,.065)}}for(let x of i.roofs){let y=He(s,x.x,0,x.z);if(x.j<0&&(y.rotation.y=Pe),x.crane){for(let v of[-1,1]){for(let S of[-1,1]){z(y,ct,.64*S,7.46,v*3.83,.15,14.92,.16);for(let w of[1.1,5.4,9.6,13.77])z(y,Re,.64*S,w,v*2.83,.13,.14,2);z(y,et,.63*S,2.4,v*3.94,.12,1,.09)}p(y,0,v*3.98,v<0?Pe:0);for(let S=.25;S<14.45;S+=.4)z(y,on,0,S,v*3.85,1.24,.09,.15);z(y,ct,0,13.82,3.68*v,7.36,.24,.1),z(y,ct,3.68*v,13.82,0,.1,.24,7.36);for(let S=-3;S<=3;S+=1.5)z(y,et,S,13.82,3.75*v,.7,.13,.08),z(y,et,3.75*v,13.82,S,.08,.13,.7)}continue}if(x.tower){for(let v of[-1,1]){for(let S of[-1,1]){z(y,ct,7.48*v,7.64,.6*S,.16,15.28,.14),z(y,ke,6*v,7,4*S,.84,14,.84);for(let w=1;w<14;w+=4)z(y,ct,6*v,w,4*S,.9,.39,.9)}p(y,7.68*v,0,v*Pe/2);for(let S=.23;S<14.9;S+=.39)z(y,on,v*7.52,S,0,.17,.087,1.24);for(let S of[6.4,13.7]){z(y,Re,0,S,4*v,12.75,.43,.74),z(y,ke,6*v,S,0,.66,.46,8.4);for(let w of[-1,1])bt(y,ke,[-6*w,S-6,4*v],[6*w,S,4*v],.22),bt(y,ke,[6*v,S-6,-4*w],[6*v,S,4*w],.22)}z(y,ct,0,14.1,5.31*v,14.6,.29,.1);for(let S=-5;S<=5;S+=2)z(y,et,S,14.1,5.38*v,.85,.13,.12)}st(y,Re,3.7,18,2,.075,5.8,.075),pt(y,et,3.7,20.95,2,.18,.21,.18),z(y,ct,2.83,20.3,2,1.76,.85,.08),z(y,on,2.83,20.3,2,.3,.85,.1);continue}for(let v of[-1,1]){z(y,ct,-7.49,2.68,v*.63,.14,5.34,.14);for(let S of[1,3.6])z(y,Re,-7.23,S,v*.63,.51,.15,.15);z(y,ke,v*6.9,2.17,5.31,.25,4.4,.24),z(y,et,v*5.45,4.12,5.38,1.95,.18,.18),z(y,ct,v*4,5.16,-5.12,5.45,.18,.05)}p(y,-7.66,0,-Pe/2);for(let v=.24;v<4.75;v+=.39)z(y,on,-7.52,v,0,.15,.082,1.28);for(let v of[[1,5],[6.65,1]]){let S=He(y,v[0],0,v[1]);v[0]>3&&(S.rotation.y=Pe/2);for(let w of[-1,1]){z(S,Re,2.11*w,1.55,0,.25,3.1,.84);for(let _=0;_<6;_++)z(S,ct,2.11*w,.26+_*.47,0,.26,.2,.85,0,0,-.34)}z(S,Re,0,3.21,0,4.62,.41,1);for(let w of[-1,1])z(S,et,0,3.24,.51*w,2.9,.107,.07)}}for(let x of i.solid){if(["door","cliff","spire","vault"].includes(x.k))continue;let{k:y,x:v,z:S,w,d:_,h:b,base:I}=x;if(y==="pine"){Od(He(r,v,Nn(v,S,i.map),S),0,0,9+n()*4,n);continue}let E=He(s,v,I,S);b-=I,w<_&&(E.rotation.y=Pe/2,[w,_]=[_,w]);let F=["lab","lodge","radar","shed"].includes(y),N=F?[9872817,4544880,6636601][i.map]:y==="freight"?[10963763,2775408,5333093,8806977][Math.floor(n()*4)]:y==="crane"?14710816:y==="case"?5067852:8622235;if(z(E,N,0,b/2,0,w*2,b,_*2),z(E,Zt,0,b+.035,0,w*2+.07,.09,_*2+.07),!((y==="rail"||y==="barrier"||y==="roof")&&(z(E,y==="barrier"?ct:Re,0,b-.19,0,w*2+.05,.15,_*2+.06),y==="rail"))){if(y==="rock")for(let L=0;L<6;L++)Xt(E,"puff",L<5?6450808:Zt,n()-.5,b*(L===5?.92:n()*.47),n()-.5,w*1.35,b*(L===5?.21:.64),_*1.32,.08,.25,n()*.32);if(y==="crane"&&(z(E,N,0,b-1,-9,2,1.2,26),z(E,Re,0,b-.8,-18,1,1.6,2),z(E,qt,0,b-3.5,-18,.07,5,.07),z(E,ct,0,b-6,-18,1,.6,1),z(E,ke,0,b+1,0,3,2,4),bt(E,ke,[0,b+2,0],[0,b,-20],.11)),y==="lab"||y==="shed"){let L=He(E,-w*.54,b,-_*.47);for(let R of[-1,1]){bt(L,ke,[R*.97,0,0],[R*.32,8,0],.106);for(let U=0;U<4;U++)bt(L,ke,[R*(.97-.163*U),2*U,0],[-R*(.81-.163*U),2*U+2,0],.064)}z(L,qt,0,7.15,0,1.73,.12,.12),z(L,et,0,8.24,0,.19,.19,.19),bt(L,ke,[0,0,0],[0,10,0],.07)}if(y==="radar"){st(E,Re,0,b+.66,0,3.75,1.32,3.75),Xt(E,"puff",Zt,0,b+3,0,5.7,5.7,5.7).geometry=py;for(let L=0;L<10;L++)z(E,L%2?et:ke,Math.cos(L*Pe/5)*3.78,b+.85,Math.sin(L*Pe/5)*3.78,.25,.25,.25)}if(F)if(z(E,Re,0,b-.25,0,w*2+.36,.4,_*2+.36),y==="lodge"){for(let L of[-1,1])for(let R=0;R<12;R++)z(E,N,L*(w-.04),b+R*.18,0,.13,.19,2*_*(1-R/12));for(let L of[-1,1])z(E,Zt,0,b+1.05,L*_*.52,2*w+1,.33,_*1.25,L*Math.atan(2.3/_));z(E,qt,w*.5,b+.9,1,.9,3.6,.86)}else{z(E,ke,w*.42,b+.71,0,3,1.4,2.7),z(E,Zt,w*.42,b+1.44,0,3.15,.13,2.88);for(let L=0;L<6;L++)z(E,Re,w*.42,b+.3+L*.15,1.37,2.61,.077,.04);z(E,ke,-w+.8,b+3,0,.14,6,.14);for(let L=0;L<4;L++)z(E,L===3?et:ke,-w+.8,b+4.4+L*.5,0,L===3?.28:1.5,.16,.16)}for(let L of[-1,1]){let R=He(E,0,0,_*L);if(L===-1&&(R.rotation.y=Pe),F){for(let U=-w+.2;U<w;U+=.57)z(R,N,U,b/2,.024,.058,b,.064);z(R,Re,0,.4,.06,w*2,.8,.14),z(R,y==="lodge"?3288619:ct,0,b-1,.056,w*2,.48,.14);for(let U=-w+.7;U<w-1.6;U+=2.35){z(R,Re,U+1,b-2.1,.105,2.21,1.33,.14);for(let V of[-1,1])z(R,n()<.19?et:fs,U+1+.51*V,b-2.1,.186,.925,1.09,.04);z(R,Zt,U+1,b-2.78,.19,2.26,.1,.25)}z(R,ke,0,1.5,.2,2,3,.23),z(R,qt,0,1.41,.32,1.69,2.79,.12),z(R,et,0,2.97,.39,1.48,.117,.19),z(R,Gs,.5,1.2,.38,.29,.07,.15)}if(y==="freight"||y==="case"){for(let U=-w+.25;U<w;U+=.4)z(R,new Ke(N).multiplyScalar(.72).getHex(),U,b/2,.035,.19,b-.24,.087);for(let U of[-1,1])z(R,Re,U*(w-.12),b*.5,.066,.18,b,.16),z(R,y==="case"?Gs:on,U*(w-.32),b-.4,.108,.24,.39,.04),z(E,Re,w*L,b*.5,U*_*.53,.08,b,.11);for(let U=0;U<=b;U+=2.7)z(R,Re,0,U,.05,w*2,.14,.14);z(R,on,-w*.55,b-.7,.11,1,.62,.05);for(let U=0;U<4;U++)z(R,Re,-w*.55,b-.52-.1*U,.14,.8-U%2*.25,.045,.03)}if(y==="wall"||y==="lintel"){for(let U=-w+.25;U<w;U+=2.1)z(R,ke,U,b*.5,.03,.16,b,.07);z(R,ct,0,b-.52,.05,2*w,.25,.08)}}}}for(let x of i.pads)if(x.type==="tank"){let y=He(s,x.x,.015,x.z);z(y,ke,0,0,0,5.8,.05,7.5);for(let v of[-1,1])for(let S=-3;S<=3;S++)z(y,et,v*2.53,.04,S,.56,.05,.48,0,-v*.3)}for(let x of i.pads)if(x.type==="heli"){let y=He(s,x.x,.01,x.z);st(y,ke,0,0,0,5.2,.04,5.2);for(let v of[-1,1])z(y,on,v,.032,0,.48,.02,3.7);z(y,on,0,.032,0,2,.02,.43);for(let v=0;v<32;v++){let S=v*Pe/16;z(y,v%4?on:ct,4.6*Math.sin(S),.032,4.6*Math.cos(S),.89,.03,.26,0,S)}}Ay(e,s,i,f),f(Ct(s).material),Ct(r);for(let x of[-1,1]){let y=document.createElement("canvas");y.width=512,y.height=160;let v=y.getContext("2d");v.fillStyle="#18242f",v.fillRect(0,0,512,160),v.fillStyle="#e8edef",v.font="bold 92px Arial",v.fillText(["KST","DRF","GHP"][i.map]+"    "+(x>0?"01":"02"),25,103),v.fillStyle="#e17834";for(let w=0;w<10;w++)v.fillRect(24+47*w,124,33,11);let S=new Ut(new Kn(3.34,1.04),new ki({map:new Sr(y)}));e.add(S),S.rotation.y=x===1?0:Pe,S.position.set(3*x,1.59,56.64*x)}return l}var py=new wr(1,3);function my(i){let e=He(i),t=He(e),n=5465695,s=11846338;z(t,Re,0,.8,0,3.52,1.14,5.45),z(t,n,0,1.26,0,3.85,.56,5.64),z(t,s,0,1.36,-2.77,3.68,.26,.94,-.42),z(t,ke,0,.97,-2.91,2.46,.35,.25);for(let a of[-1,1]){z(t,qt,1.59*a,.57,0,.94,1.03,5.43);for(let c=-3;c<=3;c++)st(t,ke,2.056*a,.57,c*.737,.378,.086,.378,0,0,Pe/2),st(t,Re,2.111*a,.57,c*.737,.184,.06,.184,0,0,Pe/2);for(let c=0;c<17;c++)z(t,Wt,1.64*a,.082,(c-8)*.33,.99,.14,.26);for(let c=-2;c<=2;c++)z(t,c===0?s:n,2.07*a,1.22,c*1.05,.19,.74,1),z(t,Re,2.17*a,1.3,c*1.05,.045,.073,.82);z(t,et,1.52*a,1.36,-3.03,.33,.17,.1),z(t,ct,1.44*a,1.26,2.85,.39,.135,.081)}for(let a=0;a<10;a++)z(t,qt,0,1.56,1.24+a*.14,2.1,.05,.07);Ct(t);let r=He(e,0,1.52,0);e.turret=r,st(r,Re,0,.12,0,1.49,.28,1.55),z(r,n,0,.59,.19,2.67,.87,2.82),z(r,s,0,1.02,.19,2.64,.11,2.79);for(let a of[-1,1])z(r,ke,a*1.32,.57,0,.34,.79,2.6,0,a*.11,a*.23),z(r,s,a*.77,.68,-1.25,1.16,.65,.43,-.28,-a*.22),z(r,ct,a*1.51,.58,.52,.088,.48,.33),st(r,Wt,a*.67,1.21,1.15,.023,1.97,.023);st(r,Re,.46,1.13,.49,.56,.16,.56),z(r,fs,-.51,1.23,-.49,.77,.32,.43),Ct(r);let o=He(r,0,.61,-1.26);e.gun=o,st(o,Re,0,0,-1.72,.165,3.94,.165,Pe/2);for(let a of[.2,.81,2.86,3.56])st(o,a===2.86?ct:ke,0,0,-a,.217,.24,.217,Pe/2);return st(o,Wt,0,0,-3.7,.119,.024,.119,Pe/2),Ct(o),e}function gy(i){let e=He(i),t=He(e),n=8778700;z(t,Wt,0,.56,-.82,3.4,.43,.24),z(t,Re,0,.39,-.738,2.75,.087,.12),z(t,qt,0,-.5,-.82,3.6,.47,.22),z(t,ke,0,-.293,-.73,2.5,.07,.17),z(t,Re,0,-.351,-.673,1.96,.105,.18,-.26);for(let r of[-1,1]){z(t,Re,.97*r,0,-.79,.44,1.1,.19,0,.22*r,-.15*r),bt(t,ke,[r*.69,.38,-.75],[r*.815,-.31,-.75],.061,.075);for(let o=-4;o<=4;o++)st(t,ke,o*.16,.374,-.661,.015,.034,.015,Pe/2);z(t,Wt,r*.414,-.337,-.577,.335,.184,.036,-.21),z(t,fs,r*.414,-.329,-.549,.286,.14,.024,-.21);for(let o=0;o<10;o++)z(t,o>7?et:n,r*(.3+o*.026),-.3,-.534,.018,.037,.01);for(let o=0;o<3;o++)z(t,ke,r*.394,-.338-o*.013,-.521,.19-.031*o,.006,.008),z(t,ct,r*(.196+o*.027),-.329,-.54,.018,.034,.013);for(let o=0;o<7;o++)z(t,Wt,r*(.56+o*.019),-.317,-.542,.012,.079,.054,-.23);for(let o=0;o<3;o++)st(t,o===2?ct:ke,r*(.072+o*.052),-.305,-.56,.018,.061,.018,Pe/2);for(let o=0;o<8;o++)z(t,o%3?Re:et,r*(.29+o*.035),.339,-.69,.024,.012,.01)}z(t,Wt,0,.347,-.655,.36,.095,.077);for(let r=-5;r<=5;r++)z(t,r===0?et:n,.022*r,.331,-.611,.006,r%2?.013:.024,.005);Ct(t);let s=He(e,0,-.33,0);e.barrel=s,st(s,ke,0,0,-1.83,.104,1.7,.104,Pe/2);for(let r of[-1.15,-1.71,-2.12,-2.54])st(s,r===-2.12?ct:Re,0,0,r,.118,.087,.118,Pe/2);return Ct(s),e}function xy(i){let e=He(i),t=He(e),n=He(e,0,1.49,-1.17),s=[],r=16052956;pt(t,r,0,1.07,0,.64,.74,1.4),pt(t,r,0,1.39,-.78,.6,.61,.82),pt(t,Zt,0,1.12,1.28,.21,.23,.18),pt(n,r,0,0,-.22,.47,.47,.56),pt(n,14868172,0,-.09,-.66,.31,.25,.34),pt(n,Wt,0,-.04,-.94,.17,.11,.1);for(let o of[-1,1]){pt(n,r,o*.35,.35,-.14,.14,.15,.1),pt(n,Re,o*.35,.35,-.2,.071,.08,.048),pt(n,Wt,o*.24,.09,-.68,.06,.054,.052);for(let a of[-1,1]){let c=He(e,.39*o,.94,.85*a);pt(c,r,0,-.31,0,.26,.62,.32),pt(c,Zt,0,-.8,-.085,.25,.15,.37),Ct(c),s.push({leg:c,phase:o*a})}}return Ct(t),Ct(n),o=>{if(e.visible=!!o,!o)return;let a=Math.sin(o.walk);e.position.set(o.x,o.y+.04*Math.abs(a),o.z),e.rotation.y=-o.yaw,n.rotation.x=o.swipe?.43*Math.sin(o.swipe*5):.08*a,t.rotation.x=o.swipe?.16:0;for(let{leg:c,phase:l}of s)c.rotation.x=a*.55*l}}function kd(i,e){let t=Gd(i),n=He(t),s=He(t,0,4.65,0),r=e?4781020:16738358;for(let a of[-1,1])z(n,r,a*.329,1.31,0,.11,.14,.31);z(n,r,0,1.23,.415,.45,.17,.044),Ct(n);for(let a=-3;a<=3;a++){let c=a*.46,l=1.47-.33*c*c;pt(s,a===0||Math.abs(a)===3?r:6387590,c,l,0,.44,.49,1.72,0,0,-c*.52);for(let u of[-1,1])bt(s,on,[c,l-.07,1.27*u],[Math.sign(c)*.23,-3.29,.16*u],.021)}Ct(s),t.chute=s;let o=Xt(t,"puff",r,0,2.35,0,.15,.18,.15);return o.material=new Yt({color:r}),t.flag=o,t}function _y(i){let e=Array.from({length:6},(t,n)=>kd(i,n<3));return(t,n)=>{for(let s of e)s.visible=!1;for(let s of t.squad){let r=e[(Ye(s.i,n)?0:3)+s.slot];r.visible=!0,r.position.set(s.x,s.y,s.z),r.rotation.y=-s.yaw,r.chute.visible=s.air,r.chute.rotation.z=.088*Math.sin(t.time*2.3+s.slot),r.flag.visible=Ye(s.i,n)&&!s.air,r.chest.rotation.x=s.hit*1.6;for(let o of[-1,1])r[o].rotation.x=s.air?.22+o*.2:o*.52*Math.sin(s.walk)}}}function yy(i,e){if(e==="tank")return my(i);let t=He(i),n=He(t),s=e==="heli";if(s){pt(n,Re,0,1.62,-.34,1.39,1.31,2.48),pt(n,fs,0,1.87,-1.06,1.34,1.08,1.87),z(n,Re,0,1.38,.24,2.72,1.63,2.37),z(n,ke,0,1.27,-1.96,2,.31,1.53,.08),bt(n,Re,[0,1.57,-2.93],[0,2.87,-1.86],.13),bt(n,Re,[0,1.66,1],[0,2.46,6.65],.47,.52),bt(n,Re,[0,2.17,6.06],[0,3.94,6.92],.23,.57),z(n,ct,0,3.76,6.84,.25,.24,.59),z(n,ke,0,2.54,5.76,3,.12,.48);for(let r of[-1,1]){z(n,fs,1.37*r,1.94,.19,.054,.68,1.51),bt(n,Re,[1.42*r,1.34,-1.24],[r,2.84,-.83],.15),z(n,ct,1.38*r,1.24,.14,.035,.23,2.52),st(n,qt,r*.75,2.7,.93,.42,2.5,.42,Pe/2),st(n,ke,r*.75,2.7,2.04,.43,.13,.43,Pe/2);for(let o of[-1.13,1.13])bt(n,ke,[1.5*r,.21,o],[.85*r,.94,o],.13);bt(n,Re,[r*1.55,.13,-2],[r*1.55,.13,2.2],.16),bt(n,Re,[r*1.55,.13,-2],[r*1.55,.43,-2.56],.16),z(n,et,r*.7,1.1,-2.46,.4,.15,.13)}st(n,ke,0,3.16,0,.18,1.1,.18)}else{z(n,Wt,0,.31,.58,.71,.54,1.65);for(let r=0;r<13;r++)z(n,Re,0,.29,r*.126-.1,.78,.57,.06);z(n,qt,0,.73,.64,.75,.32,1.4),z(n,Re,0,.63,-.51,1.26,.52,1.48,.18),z(n,ct,0,.87,-.57,1.17,.33,1.23,.28),z(n,fs,0,1.19,-.52,.96,.59,.08,.61),z(n,Re,0,1.23,-.04,1.14,.09,.1),z(n,qt,0,1.03,-.04,.14,.46,.17);for(let r of[-1,1])z(n,Re,r*.74,.09,-.77,.23,.12,1.59),z(n,Re,r*.74,.19,-1.76,.23,.12,.52,.45),z(n,et,r*.31,.72,-1.26,.38,.21,.06,.2),bt(n,ke,[r*.74,.15,-.7],[r*.35,.63,-.5],.16),bt(n,ct,[r*.74,.15,-1.2],[r*.52,.76,-.61],.07),z(n,ke,r*.53,.48,.56,.32,.09,1.34);z(n,ct,0,.82,1.35,.65,.12,.07)}if(Ct(n),s){t.rotor=He(t,0,3.72,0),t.tail=He(t,.24,3,6.68);for(let r=0;r<2;r++)z(t.rotor,Wt,0,0,0,12,.07,.25,0,r*Pe/2),z(t.tail,ke,0,0,0,.07,2,.13,r*Pe/2)}return t}function Gd(i){let e=He(i),t=He(e);z(t,6055269,0,1.12,0,.59,.72,.41),z(t,Re,0,1.13,.27,.55,.62,.25),z(t,on,0,1.36,0,.61,.23,.45);for(let n=-1;n<=1;n++)z(t,Re,n*.158,1,-.22,.14,.26,.14);pt(t,qt,0,1.6,-.03,.213,.265,.24),pt(t,ke,0,1.74,0,.258,.189,.284),z(t,ct,0,1.64,-.238,.356,.101,.054),z(t,Re,0,1.86,-.23,.24,.13,.15);for(let n of[-1,1]){bt(t,ke,[.31*n,1.38,0],[.37*n,1.1,-.29],.22),bt(t,on,[.37*n,1.1,-.29],[.12,1.37,-.6+n*.18],.17),z(t,qt,.31*n,.81,0,.18,.18,.32);let s=He(e,n*.16,.84,0);e[n]=s,z(s,ke,0,-.4,0,.26,.76,.27),z(s,Re,0,-.43,-.126,.25,.23,.14),z(s,qt,0,-.753,-.066,.28,.2,.41),Ct(s)}return z(t,Wt,.12,1.39,-.54,.135,.19,.92),z(t,Re,.12,1.32,-1,.08,.08,.43),Ct(t),e.chest=t,t.children[0].position.y=-.84,t.position.y=.84,e}function Nh(i,e){let t=He(i);bt(t,8952229,[e*.39,-.385,.63],[e*.049,-.065,.07],.165,.185),bt(t,4543330,[e*.26,-.26,.386],[e*.195,-.212,.31],.182,.198),bt(t,Re,[e*.118,-.128,.208],[e*.037,-.047,.051],.173,.18),bt(t,ke,[e*.112,-.12,.196],[e*.087,-.099,.156],.18,.188),bt(t,ct,[e*.064,-.078,.115],[e*.059,-.074,.104],.178,.182),pt(t,3160899,0,0,0,.091,.083,.121),z(t,Wt,.074*e,.013,.004,.03,.082,.134,-.06,.1*e,-.24*e);for(let n=0;n<4;n++)pt(t,qt,.008*e,.045,.057-n*.038,.074,.052,.023),pt(t,4740448,.057*e,.072,.057-n*.038,.025,.023,.018);return pt(t,2173235,-e*.047,.049,.069,.045,.04,.081,-.46,.32*e),Ct(t),t}function zd(i,e){Ct(i);let t=i.mag=He(i);if(e===5||e===3){let s=e===5?.088:.029;st(t,e===5?ke:10041122,0,0,0,s,.24,s,Pe/2),st(t,Gs,0,0,.104,s*1.06,.035,s*1.06,Pe/2)}else{z(t,qt,0,0,0,.092,.265,.144);for(let s=-1;s<=1;s++)z(t,Re,0,0,s*.038,.097,.21,.021);z(t,ke,0,-.122,0,.102,.022,.154),z(t,Gs,0,.126,0,.075,.036,.13)}Ct(t),i.palm=Nh(i,-1),Nh(i,1).position.set(.059,-.133,-.116);let n=i.frost=He(i,0,e===5?.087:.078,0);for(let s=0;s<28;s++){let r=s/28*(e===1?.95:e===2?.52:.77);r>.145&&r<.37||Xt(n,"puff",Zt,.023*Math.sin(s*13),.002,-r,.027,.007+.012*(s%5)/5,.031)}return Ct(n),i.powder=0,i}function vy(i,e,t,n,s){let r=t.reload?qe(1-t.reload/Fn[e].load,0,1):0,o=Qn(r/.24)*(1-Qn((r-.76)/.24)),a=Math.pow(Math.max(0,Math.sin(Pe*(r-.24)/.52)),2),c=e===5||e===3;i.mag.visible=!c||o>.04,i.mag.position.set(-.12*a,c?-.148-.32*a:-.135-.36*a,e===5?-.89-.25*a:-.312+.1*a),i.mag.rotation.set(c?-.16*a:-.19-.23*a,0,-.3*a),i.palm.position.set(-.094-.12*a,(e===5?-.169:-.105)-o*.086-.36*a,-.52+o*(e===5?-.37:.208)+.1*a),i.palm.rotation.set(.4*a,.1*o,-.28*o),i.powder=qe(i.powder+n*(t.shot?-1.95:t.reload?-.44:s?-.12:.067),0,1),i.frost.scale.y=i.powder,i.frost.visible=i.powder>.04}function My(i){let e=He(i);for(let t of[-1,1]){bt(e,Re,[t*.28,-.46,-.45],[t*.31,.19,-.51],.042,.024);for(let s=-1;s<2;s++)bt(e,on,[t*.31,.19,-.51],[t*(.56+s*.18),.94,-.66],.006);z(e,ct,t*.31,.18,-.51,.056,.053,.042),z(e,ke,t*.29,-.14,-.45,.061,.035,.042);let n=Nh(e,t);n.position.set(t*.334,-.034,-.474),n.rotation.x=1.1,n.scale.setScalar(.72)}return e}function by(i,e,t){let n=He(i),s=He(i),r=new Ln(288,96),o=new dn(36,3,.1,460),a=new Ut(new Kn(.26,.087),new Yt({map:r.texture}));a.geometry.scale(-1,1,1),a.material.side=_n,n.add(a),z(n,Wt,0,0,-.009,.276,.101,.014),z(n,ke,0,.055,-.022,.055,.022,.04),z(n,4384473,.105,-.047,.001,.025,.003,.002),s.scale.set(1.52,.59,1),z(s,Wt,0,0,-.008,.176,.071,.013);let c=[0,1].map(u=>{for(let d=0;d<=12;d++)z(s,ke,-.072+d*.012,.027-u*.028,0,.0015,.005,.001);return z(s,u?6943944:et,0,.012-u*.028,.001,.14,.012,.003)}),l=0;return{draw(u,d,h,m){if(n.visible=s.visible=!!d,!d){l=0;return}n.position.set(Math.min(.44,m*.45-.16),.259,-.74),s.position.set(n.position.x,.184,-.74),c.forEach((g,M)=>{g.scale.x=.144*qe(M?u.hp/u.max:Math.abs(u.speed)/(u.type==="tank"?13:u.type==="heli"?26:32),0,1),g.position.x=-.072+g.scale.x/2}),l-=h,!(l>0||!e.setRenderTarget)&&(l=.1,o.position.set(u.x,u.y+(u.type==="tank"?2.24:1.55),u.z),o.rotation.set(u.type==="heli"?-.36:-.09,Pe-u.yaw,0,"YXZ"),e.setRenderTarget(r),e.clear(),e.render(t,o),e.setRenderTarget(null))},dispose(){r.dispose()}}}function Sy(i,e){let t=He(i),n=e===1,s=e===2,r=e===3,o=n?8681576:s?ke:r?8210481:4608347;if(e===5){st(t,4744049,0,-.045,-.31,.124,.98,.124,Pe/2);for(let c=0;c<10;c++)st(t,c===3||c===8?ct:Re,0,-.045,.13-c*.096,.131,c===0||c===9?.108:.022,.131,Pe/2);for(let c of[-1,1])z(t,Wt,.133*c,-.052,-.43,.019,.084,.41),z(t,ke,.101*c,.11,-.31,.032,.149,.114),z(t,et,.101*c,.12,-.25,.01,.055,.012);return z(t,qt,0,.193,-.31,.234,.027,.114),z(t,Re,0,.071,-.31,.212,.04,.17),z(t,et,0,.12,-.31,.012,.012,.012),zd(t,e)}let a=n?1.02:s?.57:.84;z(t,Wt,0,-.04,-.25,.128,.14,.6),z(t,o,0,.016,-.23,.132,.089,.53),z(t,o,0,0,-.5-(a-.5)/2,.104,.119,a-.5),st(t,ke,0,.007,-a,.031,.34,.031,Pe/2),st(t,Wt,0,.007,-a-.19,.049,.182,.049,Pe/2),r&&st(t,Re,0,-.052,-a,.032,.28,.032,Pe/2);for(let c=0;c<Math.floor(a*31);c++)z(t,c%5===0?ke:qt,0,.068,-c*.031,.078,.022,.019),c>14&&z(t,Wt,0,.018,-c*.031,.11,.029,.016);for(let c of[-1,1]){z(t,ke,c*.068,-.023,-.187,.018,.013,.28),z(t,qt,c*.068,.021,-.27,.008,.046,.14);for(let l=0;l<4;l++)st(t,Wt,c*.071,-.044,-l*.129,.009,.004,.009,0,0,Pe/2);z(t,ct,.068*c,.024,-.076,.009,.017,.062)}if(z(t,Wt,0,.108,-.248,.127,.06,.182),n){st(t,qt,0,.181,-.258,.072,.536,.072,Pe/2);for(let c of[0,-.48])st(t,Re,0,.181,c,.096,.137,.096,Pe/2);st(t,fs,0,.181,.071,.08,.01,.08,Pe/2),st(t,qt,0,.26,-.233,.054,.096,.054);for(let c=0;c<6;c++)st(t,ke,0,.181,-c*.015,.098,.004,.098,Pe/2);st(t,Gs,0,.181,-.4,.079,.016,.079,Pe/2)}else{for(let c of[-1,1])z(t,qt,c*.06,.17,-.238,.018,.114,.069,0,0,c*.12);z(t,Wt,0,.225,-.238,.129,.018,.069),z(t,et,0,.174,-.238,.009,.009,.012),z(t,Re,0,.09,-a+.019,.061,.072,.042)}return zd(t,e)}function Bd(i,e){let t=He(i);for(let n of[-1,1])e?bt(t,Re,[n*.54,-.45,-.78],[n*.75,.57,-.82],.078):bt(t,qt,[0,-.37,-.74],[n*.5,-.31,-.66],.053),z(t,e?Re:ct,.32*n,-.48,-.8,.48,.15,.28,0,0,n*.14);z(t,Re,0,-.462,-.781,.384,.284,.22,-.42),z(t,fs,0,-.438,-.67,.294,.182,.033,-.42);for(let n=0;n<11;n++)z(t,n<8?7728332:et,-.12+n*.024,-.391,-.668,.017,.014,.015);return Ct(t),t}var Dh;function Vd(i,e){let t=navigator.maxTouchPoints>0;Dh||(Dh=new Vl({canvas:i,antialias:!t,alpha:!1,powerPreference:"high-performance"}));let n=Dh,s=new Mr,r=new dn(70,1,.046,540),o=new Mr,a=new dn(64,1,.02,5);n.autoClear=!1,n.shadowMap.enabled=!0,n.shadowMap.type=Ns,n.shadowMap.autoUpdate=!1,n.shadowMap.needsUpdate=!0;let c=[13164532,8560323,14478325][e.map];s.background=new Ke(c),s.fog=new no(c,[.0061,.0071,.007][e.map]);let l=new Ir([16771792,16768691,16774636][e.map],[2.05,1.6,1.56][e.map]);l.position.set(-145,207,-115),l.castShadow=!0,Object.assign(l.shadow.camera,{left:-224,right:224,bottom:-224,top:224,near:1,far:540}),l.shadow.camera.updateProjectionMatrix(),l.shadow.bias=-31e-5,l.shadow.normalBias=.047,l.shadow.mapSize.set(2048,2048),s.add(l,new Rr(e.map===1?9681407:14084863,9544635,1.74));let u=new Ir(16772569,2.1);u.position.set(-3,6,-2),o.add(u,new Rr(15857663,12441845,1.65));let d=dy(e,s),h=e.players.map((te,q)=>kd(s,q%2===0)),m=xy(s),g=e.vehicles.map(te=>yy(s,te.type)),M=[0,1,2,3,5].map(te=>Object.assign(Sy(o,te),{slot:te})),f=[Bd(o,!1),Bd(o,!0),gy(o)],p=_y(s),x=tu(),y=by(o,n,s),v=My(o),S=Gd(s);S.chest.visible=!1;let w=0,_={value:0},b={value:0},I=e.players.map(()=>{let te=Xt(s,"puff",7403486,0,0,0,.19,.23,.19);return te.material=new Yt({color:7403486}),te});for(let te of[...h,...g,...M,...f])te.traverse(q=>{q.isMesh&&(q.castShadow=!1,q.material.vertexColors&&(q.material.onBeforeCompile=K=>{K.uniforms.snowWrap=te.slot===1?_:b,K.uniforms.weather={value:d.userData.grain},K.vertexShader=`varying vec3 vLocal;
`+K.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vLocal=position;`),K.fragmentShader=`uniform sampler2D weather;uniform float snowWrap;varying vec3 vLocal;
`+K.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 vec2 surf=vLocal.xz+vLocal.y*vec2(.58,.7);float grain=texture2D(weather,surf*1.68).r; diffuseColor.rgb=diffuseColor.rgb*(.57+.66*grain)+vec3(.025,.036,.047)*pow(grain,6.); if(snowWrap>0.){vec2 tile=floor(surf*88.)/88.;float m=sin(tile.x*37.+sin(tile.y*41.))+cos(tile.y*27.+cos(tile.x*45.));vec3 tint=m<-.91?vec3(.12,.17,.23):m<.26?vec3(.41,.52,.62):vec3(.84,.91,.96);diffuseColor.rgb=mix(diffuseColor.rgb,tint*(.56+.72*grain),snowWrap*.89);}`).replace("#include <opaque_fragment>",`outgoingLight+=vec3(.071,.10,.13)*pow(1.-abs(dot(normal,normalize(vViewPosition))),3.2);
#include <opaque_fragment>`)}))});let E=Ty(e,s,h,g),F=new Yt({color:1319733,transparent:!0,opacity:.29,depthWrite:!1}),N=[h[0],...g].map((te,q)=>{let K=new Ut(new co(1,20),F);return s.add(K),K.rotation.x=-Pe/2,K.scale.set(q?te.turret?2.25:te.tail?1.86:.96:.69,q?te.turret?3.21:te.tail?2.88:1.57:.61,1),K}),L=e.med.map(te=>{let q=He(s,te.x,.29+te.y,te.z);z(q,2447447,0,0,0,1.1,.58,.71);for(let K of[-1,1])z(q,on,0,0,K*.37,.39,.12,.04),z(q,on,0,0,K*.37,.12,.39,.04);return z(q,5766618,0,.34,0,1.12,.08,.73),Ct(q),q}),R=new Yt({color:16732430,fog:!1}),U=new Yt({color:16772454,fog:!1}),V=Array.from({length:e.players.length*4},()=>{let te=He(s),q=He(te),K=He(te);z(q,Re,0,0,0,.43,.22,.26);for(let le of[-.13,.13])z(q,Gs,le,0,0,.048,.241,.28);z(q,ke,0,.122,0,.19,.048,.13),pt(K,4346433,0,0,0,.132,.152,.132),st(K,ct,0,.055,0,.132,.042,.132),z(K,ke,.035,.14,0,.16,.063,.074),ql(K,Gs,-.065,.165,0,.072,.072,.072),Ct(q),Ct(K);let ge=pt(te,et,0,.16,0,.05,.048,.05);return{m:te,pack:q,frag:K,led:ge}}),G=Array.from({length:e.players.length*4},()=>{let te=He(s);return st(te,Re,0,.083,0,.33,.166,.33),st(te,et,0,.161,0,.09,.03,.09),te}),P=new Ht,D=Float32Array.from({length:2700},()=>Math.random()*56-28);P.setAttribute("position",new tn(D,3));let $=new Ps(P,new os({size:.059,transparent:!0,opacity:.76,depthWrite:!1}));s.add($);let oe=Xt(o,"puff",et,0,0,0,.1,.13,.16),fe=Ey(s),De=Ud(s,r),ne=Fd(s),ve=[],Ie=0,Fe=Math.min(devicePixelRatio,t?1.15:1.55),pe=0;function Ze(){n.setPixelRatio(Math.min(Fe,Math.sqrt(215e4/(innerWidth*innerHeight)))),n.setSize(innerWidth,innerHeight,!1),r.aspect=a.aspect=innerWidth/innerHeight,a.updateProjectionMatrix(),r.updateProjectionMatrix()}Ze(),addEventListener("resize",Ze);function Dt(te,q){if(De.event(te,q),te.k==="blink")for(let K=0;K<=14;K++){let ge=K/14;fe.spray(te.x+(te.X-te.x)*ge,te.y+(te.Y-te.y)*ge+.72,te.z+(te.Z-te.z)*ge,K===0||K===14?36:5,3.2,4)}if(["ice","hit","slain","burst","blast"].includes(te.k)){let K=te.k==="blast"||te.k==="burst",ge=K||te.k==="slain";(te.k!=="hit"||te.i!==q)&&fe.spray(te.x,te.y,te.z,ge?30:9,K?11:ge?6:3,K?1:te.k==="hit"?2:0)}if(te.k==="trooper"&&fe.spray(te.x,te.y,te.z,12,3,2),te.k==="fire"||te.k==="squadFire"){let K=new X(te.x,te.y,te.z),ge=new X(te.X,te.Y,te.Z);if(te.i===q&&te.k==="fire"){let St=new X(.19,-.19,-.95).applyQuaternion(r.quaternion);K.add(St)}let le=bt(s,et,K.toArray(),ge.toArray(),.016);ve.push({m:le,t:.061,first:!0})}}function We(te,q,K,ge){let le=te.players[q],St=bn(te,le),vt=$s(le),Oe=(K.zoom??le.aim)&&!le.climb&&!le.reload&&!le.dead&&te.time>=0,wt=le.shot*8;if(s.fog.density=le.ir?.002:Oe&&vt===1?.0035:[.005,.006,.006][te.map],++Ie%100===0){let Z=performance.now();pe&&Z-pe>2650&&Fe>.8&&(Fe=Math.max(.79,Fe-.2),Ze()),pe=Z}r.fov+=((Oe?Fn[vt].zoom:le.tank?64:70)-r.fov)*Math.min(1,ge*20),r.updateProjectionMatrix();let Vt=Z=>Z.dead?2.8-Z.dead+(te.ending||0):0,yn=Vt(le),cn=Qn((yn-.09)/.78),H=le.dead?0:Math.sin(Pe*le.hit/.28);r.position.set(le.x,le.y+((le.dead?1.55:ht(le)-le.y)+.017*Math.sin(le.walk))*(1-cn)+.38*cn,le.z),r.rotation.set((le.dead?le.pitch:K.pitch)*(1-cn)+wt*(le.tank?.048:.015)+H*.032+cn*.14,-(le.dead?le.yaw:K.yaw),-.76*cn+.023*H,"YXZ");let en=Math.max(0,-te.time*10),xt=en>0,Pt=Zs(le);r.position.x=Pt.x,r.position.z=Pt.z,r.position.y+=en,r.rotation.z-=.18*(le.lean||0),xt&&(r.rotation.x-=.51*Qn(en/7),r.rotation.z=.045*Math.sin(te.time*3));let Me=r.position.clone(),zt=le.air?15:le.tank?11.9:le.ride>=0?7.7:5.9,ze=!!K.third&&!Oe&&!le.dead&&x(r,K.yaw,r.rotation.x,zt,zt*.275,zt*.265,(Z,C,T)=>{if(Math.abs(Z)>On||Math.abs(T)>200||C<at(Z,T,te.map)+.19)return!1;let W=Z-Me.x,he=C-Me.y,Q=T-Me.z,ue=Math.hypot(W,he,Q);return Ji(te,Me.x,Me.y,Me.z,W/ue,he/ue,Q/ue,ue,.21)>=ue},ge,Math.max(8,Math.min(55,ce(le,St))));v.visible=xt&&!ze,v.rotation.z=.042*Math.sin(te.time*3),S.visible=!ze&&!le.dead&&le.ride<0&&!le.prone&&!le.climb&&r.rotation.x<-.5,S.position.set(le.x,le.y+en,le.z),S.rotation.y=-K.yaw,S.scale.y=le.low?.46:1;for(let Z of[-1,1])S[Z].rotation.x=xt?.48+Z*.12:Z*Math.sin(le.walk)*.39+.08;ne.draw(te,le,St),_.value=le.blend||0,De.draw(ge,te),p(te,q),d.visible=!!d.material.map.image,d.position.copy(r.position),fe.draw(te,ge),m(te.bear);for(let Z of te.players){let C=h[Z.i],T=I[Z.i];if(T.visible=Z.i!==q&&!Z.dead&&!Z.off&&Ye(q,Z.i),T.position.set(Z.x,en+ht(Z)+(Z.ride>=0?2:.86),Z.z),C.flag.visible=!1,C.chute.visible=xt,C.chute.rotation.z=.08*Math.sin(te.time*3+Z.i),Z.i===q&&!ze||Z.off){C.visible=!1;continue}let W=Vt(Z),he=Qn(W/.34),Q=Qn((W-.21)/.58),ue=Qn((W-.82)/.31),ye=Z.dead?0:Math.sin(Z.hit/.28*Pe),re=Z.life%2?-1:1;C.visible=!Z.tank&&!Z.air&&(!Z.dead||!Z.fellFromAir&&W<2.29),C.position.set(Z.x,Z.y+en+(Z.ride>=0?.39:0)+.29*Q+.12*Math.sin(Pe*ue),Z.z),C.rotation.set(1.43*Q-.13*Math.sin(Pe*ue),-Z.yaw,re*(.16*Q+.09*ye),"YXZ"),C.scale.setScalar(1-Qn((W-1.77)/.52)),C.scale.y*=Z.low?.52:Z.ride>=0?.73:1-.33*he*(1-Q),C.chest.rotation.set(.27*ye-.34*(he-Q)+.14*Q,re*.165*ye,re*(.22*he+.11*ye));for(let se of[-1,1])C[se].rotation.x=se*Math.sin(Z.walk)*.42*(1-he)+he*(.69-.67*Q+se*.13);if(!Z.dead){let se=Z.i===q?K.yaw:Z.yaw;if(C.rotation.y=-se,C.chest.rotation.z-=(Z.lean||0)*.58,Z.prone){C.rotation.x=-Pe/2,C.position.set(Z.x-1.43*Math.sin(se),Z.y+.305,Z.z+1.43*Math.cos(se)),C.chest.rotation.x=.086;for(let me of[-1,1])C[me].rotation.x=.048*me*Math.sin(Z.walk)}else if(Z.ride<0&&(C.chest.rotation.x+=Z.pitch*.38+Z.shot*.46,xt))for(let me of[-1,1])C[me].rotation.x=.52+me*.12}W>.71&&C.landed!==Z.life&&!Z.fellFromAir&&(C.landed=Z.life,fe.spray(Z.x,Z.y+.24,Z.z,20,3.4,0))}g.forEach((Z,C)=>{let T=te.vehicles[C];Z.visible=!T.respawn&&(ze||T.driver!==q),Z.position.set(T.x,T.y,T.z),Z.rotation.y=-T.yaw,Z.turret&&(Z.turret.rotation.y=T.driver>=0?T.yaw-te.players[T.driver].yaw:0,Z.gun.rotation.x=T.driver>=0?qe(te.players[T.driver].pitch,-.38,.78):0),Z.rotor&&(Z.rotor.rotation.y+=ge*(T.driver<0?.16:21),Z.tail.rotation.x+=ge*27)}),N.forEach((Z,C)=>{let T=C?g[C-1]:h[St.i];Z.visible=T.visible,Z.position.set(T.position.x,(C?at(T.position.x,T.position.z,te.map):St.y)+.044,T.position.z),Z.rotation.z=T.rotation.y}),(E(te,le,St,ge)||St===le)&&(N[0].visible=!1);for(let Z=0;Z<L.length;Z++)L[Z].visible=!te.med[Z].cool;V.forEach(({m:Z,pack:C,frag:T,led:W},he)=>{let Q=te.bombs[he];if(Z.visible=!!Q,!Q)return;C.visible=Q.sticky,T.visible=!Q.sticky,Z.position.set(Q.x,Q.y,Q.z);let ue=te.vehicles[Q.mount];Z.rotation.set(ue?Pe/2:Q.rest?0:te.time*9,ue?-ue.yaw+Math.atan2(Q.u,Q.w):0,0,"YXZ"),W.scale.setScalar(.049+.019*Math.cos(te.time*19)),W.material=le.ir?U:ks.get(et)}),G.forEach((Z,C)=>{let T=te.traps[C];if(Z.visible=!!T,T){let W=te.doors[T.door];Z.position.set(T.x,T.y,T.z),Z.scale.set(W&&W.w<1?1.4:1,1,W&&W.d<1?1.4:1),Z.children[0].material=le.ir?R:ks.get(Re),Z.children[1].material=le.ir?U:ks.get(T.i===q?et:ct)}}),$.position.copy(r.position);for(let Z=0;Z<D.length;Z+=3)D[Z]+=ge*.89,D[Z+1]-=ge*2.2,D[Z]>28&&(D[Z]=-28),D[Z+1]<-28&&(D[Z+1]=28);if(P.attributes.position.needsUpdate=!0,ve=ve.filter(Z=>Z.first?(Z.first=!1,!0):(Z.t-=ge)>0?!0:(s.remove(Z.m),!1)),f[0].visible=le.ride>=0&&!le.air&&!le.tank&&!Oe,f[1].visible=le.air&&!Oe,f[2].visible=le.tank,f[2].barrel.visible=!Oe,f[2].barrel.position.z=wt*.23,f[2].position.y=wt*.016+Math.sin(te.time*18)*(te.vehicles[le.ride]?.speed||0)*23e-5,ze||xt)for(let Z of f)Z.visible=!1;w+=(Math.min(1,Math.hypot(K.s||0,K.m||0))*(K.run?1.75:1)-w)*Math.min(1,ge*10),M.forEach(Z=>{let C=Z.slot;if(Z.visible=!ze&&!xt&&C===vt&&!le.dead&&!le.climb&&!(Oe&&C===1),!Z.visible)return;let T=Math.sin(Pe*le.reload/Fn[vt].load);Z.position.set(Oe?0:.273+.012*Math.sin(le.walk/2),Oe?C===5?-.12:-.174:(C===1||C===5?-.344:-.301)+.009*Math.sin(le.walk)-.25*T,(Oe?-.33:C===1?-.52:-.411)+.049*wt),Z.rotation.set((Oe?0:.056)+wt*.088-T*.26,Oe?0:.141+.24*T,(Oe?0:.028)-T*.93),vy(Z,vt,le,ge,Pn(te,le)),Oe||(Z.position.y+=.005*Math.sin(te.time*2.55)+.014*w*Math.sin(le.walk*2)+.31*T-.21*Qn((-K.pitch-.58)/.64),Z.position.x+=.027*w*Math.cos(le.walk)-.18*T,Z.rotation.z+=.032*w*Math.cos(le.walk)+.16*(le.lean||0))}),oe.visible=!ze&&!xt&&wt>.59&&!Oe&&!le.tank&&!le.air&&!le.dead,oe.visible&&(oe.position.set(.113,-.236,-1.47),oe.rotation.z=Math.random()*Pe),!Un(te,le)&&(y.draw(te.vehicles[le.ride],le.ride>=0&&!Oe&&!ze,ge,r.aspect),n.clear(),n.render(s,r),n.clearDepth(),n.render(o,a))}return{event:Dt,draw:We,dispose(){removeEventListener("resize",Ze),l.shadow.dispose(),y.dispose(),De.dispose(),ne.dispose(),R.dispose(),U.dispose();for(let te of[s,o])te.traverse(q=>{q.geometry&&![...Xl.values()].includes(q.geometry)&&q.geometry.dispose(),q.material&&(q.material.map?.dispose(),q.material.dispose())});d.userData.grain.dispose(),ks.clear(),n.renderLists.dispose()}}}function wy(i){let e=He(i),t=He(e);pt(t,Zt,0,1.96,0,.98,1.12,.72),pt(t,10206933,0,1.92,-.24,.76,.86,.57),pt(t,Zt,0,2.84,-.23,.74,.74,.66),pt(t,2639713,0,2.88,-.71,.53,.42,.28),pt(t,Re,0,2.66,-.85,.37,.23,.16);for(let n of[-1,1]){pt(t,et,n*.227,2.97,-.957,.116,.054,.049,0,0,n*.28),Po(t,on,n*.68,3.41,-.1,.18,.78,.18,0,0,-n*.54),Po(t,Zt,n*.198,2.69,-1,.076,.21,.071,Pe),pt(t,Zt,n*.222,3.12,-.91,.292,.078,.106,0,0,n*.22);let s=He(e,n*.85,2.41,-.07),r=He(e,n*.45,1.13,0);pt(s,Zt,.18*n,-.33,0,.47,.72,.47,0,0,n*.34),pt(s,Zt,.29*n,-.98,-.21,.45,.59,.47,.3),pt(s,4350329,.28*n,-1.4,-.36,.32,.32,.37);for(let o=0;o<4;o++)Xt(s,"peak",Zt,n*.56,-.41-o*.24,-.1,.19,.52,.26,0,0,Pe+n*.36);pt(r,on,0,-.38,0,.36,.7,.38),pt(r,4809337,0,-.92,-.14,.4,.24,.53),Ct(r),Ct(s),e["arm"+n]=s,e["leg"+n]=r}return Ct(t),e}function Ty(i,e,t,n){let s=i.doors.map(g=>{let M=He(e,g.x,0,g.z);g.d>g.w&&(M.rotation.y=Pe/2),z(M,2704216,0,1.5,0,4,3,.46);for(let f of[-1,1]){for(let p=0;p<10;p++)z(M,ke,0,.14+.29*p,f*.24,3.92,.21,.06);z(M,ct,0,1.53,f*.28,3.97,.46,.09);for(let p=-1;p<=1;p++)z(M,on,p*.54,1.54,f*.34,.21,.45,.05,0,0,-.36);z(M,Re,1.36*f,1.52,f*.34,.44,.76,.09),z(M,et,1.36*f,1.68,f*.41,.29,.21,.07)}return Ct(M).castShadow=!1,M}),r=i.caves[1];for(let g of[-1,1]){let M=He(e,r.x,4.98,r.z+g*(r.d+.3));z(M,Re,0,0,0,2.44,1.71,.26);for(let f of[-1,1])z(M,et,f*.27,.28,0,.14,.8,.34,0,0,-f*.76),Po(M,Zt,f*.9,.47,0,.19,1.42,.21,0,0,-f*.32);z(M,et,0,-.35,0,.14,.77,.34),Ct(M)}let o=wy(e),a=He(e);st(a,16760631,0,0,0,.29,.28,.29,0,0,Pe/2),z(a,16762188,0,.11,-.41,.26,.18,.53),z(a,Re,0,.21,-.32,.16,.02,.16),ql(a,et,0,0,.34,.27,.27,.27,0,Pe/2);let c=ql(a,et,0,0,0,1.24,1.24,.38,Pe/2),l=new Yt({color:16733975,fog:!1}),u=new Yt({color:12972285,transparent:!0,opacity:.115,depthWrite:!1}),d=new Yt({transparent:!0,opacity:.31,depthWrite:!1});d.onBeforeCompile=g=>{g.vertexShader=`varying vec3 panel;
`+g.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
panel=position;`),g.fragmentShader=`varying vec3 panel;
`+g.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
   vec2 p=floor((panel.xy+panel.z*vec2(.57,.72))*23.)*.72;
   float m=sin(p.x+sin(p.y*1.7))+cos(p.y+cos(p.x*2.));
   diffuseColor.rgb=m<-.93?vec3(.16,.24,.32):m<.36?vec3(.47,.61,.71):vec3(.85,.93,.99);`)};let h=st(e,ct,0,0,0,.044,5.35,.044);function m(g,M){g.special!==M&&(g.special=M,g.traverse(f=>{f.isMesh&&(f.normalMat??(f.normalMat=f.material),f.material=M||f.normalMat)}))}return(g,M,f,p)=>{let x=g.whistle;if(a.visible=x.owner===-1,a.visible&&(a.position.set(x.x,x.y+1.22+.13*Math.sin(g.time*3),x.z),a.rotation.y=g.time*1.8,c.rotation.x=Pe/2+.3*Math.sin(g.time*3)),s.forEach((S,w)=>{S.position.y+=((g.doors[w].open?3.05:0)-S.position.y)*Math.min(1,p*18),S.visible=S.position.y<2.94}),o.visible=!!g.yeti,g.yeti){let S=g.yeti,w=S.fall?1.15-S.fall:0,_=Qn(w/.74);o.position.set(S.x,S.y+.057*Math.sin(S.walk*2)+.65*_,S.z),o.rotation.set(_*1.48+S.hit*.63,-S.yaw,.13*_,"YXZ"),o.scale.setScalar(1-Qn((w-.78)/.37));for(let b of[-1,1])o["leg"+b].rotation.x=b*.62*Math.sin(S.walk),o["arm"+b].rotation.x=S.swing?1.3+1.23*Math.sin(Pe*(1-S.swing/.67)):S.cd>.96?1.6*(S.cd-.96)/.29:-b*.62*Math.sin(S.walk)+.32}let y=M.climb?.rope?M.climb:f.climb?.rope?f.climb:null;h.visible=!!y,y&&(h.scale.y=g.roofs[y.n].h+.8,h.position.set(y.x+.41,h.scale.y/2,y.z));let v=ws(M,f);for(let S of g.players){let w=!Ye(S.i,M.i)&&ws(M,S);m(t[S.i],M.ir&&!Ye(S.i,M.i)?l:w?S.blend>=1?d:u:null)}return m(o,M.ir||g.yeti?.hit>.135?l:null),n.forEach((S,w)=>m(S,M.ir&&g.vehicles[w].driver>=0?l:null)),v}}function Ay(i,e,t,n){let s=[],r=[],o=137+t.map*11,a=()=>(o=Math.imul(o,1664525)+1013904223>>>0)/4294967296,c=[5465210,5464950,6649742,4280679,8885930],l=[3178394,2135988,4750230,6527152,3167088],u=[14479615,16121087,13229807,10864863],d=[1981268,2378080,2315633,1060427],h=v=>v[Math.floor(a()*v.length)];function m(v,S,w,_){let b=new Ke(h(_));for(let I of[v,S,w])s.push(...I),r.push(b.r,b.g,b.b)}function g(v,S,w,_,b){a()>.5?(m(v,S,w,b),m(v,w,_,b)):(m(v,S,_,b),m(_,S,w,b))}function M(v,S,w){for(let _=0;_<v.length-1;_++)g(v[_],v[_+1],S[_+1],S[_],w)}function f(v,S,w,_,b){let I=11,E=[],F=(a()-.5)*w*.85,N=(a()-.5)*w*.82;for(let L=0;L<5;L++){let R=[];for(let U=0;U<I;U++){let V=2*Pe*U/I+.09*L,G=[0,.29,.59,.79,1][L],P=L===0?-5:_*(G+(a()-.5)*(L===4?0:.21)),D=(1-G)*w*(.71+.38*a());R.push([v+Math.cos(V)*D+F*G,P,S+Math.sin(V)*D*b+N*G])}R.push(R[0]),L>0&&M(E[L-1],R,L===4||L===3&&a()>.52?u:c),E.push(R)}}for(let v of[-1,1]){for(let S=-226;S<230;S+=16+a()*10)f(v*(128+a()*10),S,36+a()*5,31+a()*55,1.1);for(let S=-108;S<118;S+=23)f(S,v*(240+a()*10),37,38+a()*51,.94)}for(let v of t.caves){let E=function(L){let R=Math.abs(L)/_,U=10+14*(1-R),V=Math.abs(L)<5,G=b-.35+a()*.77,P=(oe,fe)=>[S+oe*I,fe,w+L],D=5.58+a()*.25,$=(V?9.26:5.58)+a()*.25;return[P(-D,-1),P(-D,2.3+a()*.8),P(-D+.8+a()*.7,4.72+a()*.4),P(-2,5.55+a()*.4),P(1,5.8+a()*.27),P($-1.5,4.64+a()*.73),P($,2.65+a()*.53),P($,-1),P(G,-3),P(G,4.5+a()*2.2),P(G-1.4,U*.68+a()*2),P(G*.56,U*.86+a()*2.3),P(-1.5+3*a(),U+a()*2),P(-G*.57,U*.81+a()*2),P(-G+1.7,U*.67+a()*2),P(-G,4.5+a()*2.2),P(-G,-3)]},{x:S,z:w,d:_,w:b,j:I}=v,F=[-_,-_+1.6,-_+4,-10,-7,-5.1,-4.9,-2,1,3,4.9,5.1,8,11,_-3,_-1.3,_],N;for(let L of F){let R=E(L);if(N)for(let U=0;U<16;U++){let V=U<7?U===0||U===6?l:d:U>=10&&U<=13?u:c;g(N[U],N[U+1],R[U+1],R[U],V)}if(Math.abs(L)===_){let U=Math.sign(L);for(let[V,G,P,D,$]of[[0,1,15,16,c],[1,2,14,15,l],[2,3,13,14,l],[3,4,12,13,l],[4,5,11,12,l],[5,6,10,11,l],[6,7,8,9,c]])g(R[V],R[G],R[P],R[D],$);m(R[6],R[9],R[10],l);for(let V=-4;V<=4;V+=.57){let G=.34+a()*1.04;Xt(e,"peak",9366271,S+V,5.76-.044*V*V-G*.48,w+L,.17,G,.15,Pe)}for(let V of[-1,1]){z(e,Re,S+V*5.01,1.14,w+L+U*.54,.22,2.4,.22),z(e,ct,S+V*5.01,.92,w+L+U*.54,.246,.26,.25),z(e,4648959,S+V*5.01,2.11,w+L+U*.54,.3,.86,.31);for(let G=0;G<4;G++)Xt(e,"puff",Zt,S+V*(6.5+G*1.89),.18,w+L+U*.34,1.8,.41+a()*.6,1.2);for(let G=0;G<3;G++)Xt(e,"puff",Zt,S+V*(1+G*2.55),R[12+V*G][1]-.47,w+L,2.3,.7,1.5)}}N=R}for(let L of[-1,1]){let R=S+L*4.25,U=w+L*_*.48;z(e,3297386,R,1.13,U,2.87,2.28,3.72);for(let V=0;V<6;V++)Xt(e,"puff",h(l),R+a()*.64-.32,1.13+a()*.53,U+a()-.5,1.62,1.55,1.96,a()*.25,a()*.33);Xt(e,"puff",9620447,R,2.54,U,1.42,.4,1.72,0,.09);for(let V of[-_+5.8,-3.1,2.1,_-4.1]){let G=Math.abs(V)<5&&L===I?9:5.33;for(let P=0;P<4;P++){let D=.54+a()*1.96;Xt(e,"peak",P%2?5693167:4687295,S+L*(G-.28),D*.38,w+V+P*.35,.29,D,.29,0,.3,L*.23)}}for(let V=0;V<7;V++)z(e,6351610,S+L*2.1,.018,w+(V-3)*_*.28,.13,.025,.77)}}let p=new Ht;p.setAttribute("position",new gt(s,3)),p.setAttribute("color",new gt(r,3)),p.computeVertexNormals();let x=new ki({side:_n,vertexColors:!0});n(x);let y=new Ut(p,x);y.castShadow=y.receiveShadow=!0,i.add(y)}function Qn(i){return i=qe(i,0,1),i*i*(3-2*i)}function Ey(i){let t=new Float32Array(660),n=new Float32Array(660);t.fill(-999);let s=new Ht;s.setAttribute("position",new tn(t,3)),s.setAttribute("color",new tn(n,3));let r=new Ps(s,new os({vertexColors:!0,size:.16,transparent:!0,opacity:.93,depthWrite:!1}));r.frustumCulled=!1,i.add(r);let o=0,a=Array.from({length:220},()=>({t:0}));function c(m,g,M,f,p,x){for(let y=0;y<f;y++){let v=o++%220,S=a[v],w=Math.random()*Pe*2,_=p*(.27+.73*Math.random());t.set([m,g,M],3*v),S.x=Math.sin(w)*_,S.z=Math.cos(w)*_,S.y=(Math.random()-.1)*p,S.t=x===3?.42:x===2?.18:.32+Math.random()*.41,S.g=x===3?-1:12,n.set(x===4?[.05,.8,1]:x===3?[.7,.79,.9]:x===0?[.74,1,1]:y%3?[1,.43,.04]:[1,1,.68],3*v)}}let l=Array.from({length:6},()=>pt(i,et,0,0,0,.31,.31,.31)),u=Array.from({length:6},()=>{let m=He(i);st(m,Re,0,0,0,.2,1.96,.2),Po(m,ct,0,-1.24,0,.21,.58,.21,Math.PI),st(m,et,0,.76,0,.215,.18,.215),Po(m,et,0,2.6,0,.17,3.2,.17);for(let g=0;g<2;g++)z(m,ke,0,.78,0,.85,.46,.065,0,g*Math.PI/2);return Ct(m),m}),d=Array.from({length:12},()=>{let m=new Ut(new Ds(.92,1,40),new Yt({color:16740898,transparent:!0,depthWrite:!1,side:_n}));return i.add(m),m.rotation.x=-Math.PI/2,m}),h=[0,1].map(()=>{let m=He(i),g=new Ut(new Ls(On,On,43,60,1,!0),new Yt({transparent:!0,depthWrite:!1,side:_n,color:7724799}));m.add(g),g.position.y=18;let M=ql(m,et,0,.56,0,1,1,1,Pe/2);M.geometry=new Ar(On,.11,5,72);let f=new Ht,p=new Float32Array(5400);for(let y=0;y<p.length;y+=3){let v=Math.random()*Pe*2,S=Math.sqrt(Math.random())*On;p[y]=S*Math.sin(v),p[y+1]=Math.random()*44-4,p[y+2]=S*Math.cos(v)}f.setAttribute("position",new tn(p,3));let x=new Ps(f,new os({color:12516095,size:.31,transparent:!0,depthWrite:!1}));return m.add(x),{root:m,squall:x,band:g,rim:M,points:p}});return{spray:c,draw(m,g){let M=0,f=0;for(let p of m.barrages)for(let x of p.shots){let y=x.at-m.time;if(y<=0)continue;let v=d[f++];if(v.visible=!0,v.position.set(x.x,x.y+.09,x.z),v.scale.setScalar(Math.max(.8,Math.min(3,y*2.4))),v.material.opacity=.56+.27*Math.sin(y*9),y>1.12)continue;let S=u[M++],w=p.i?-1:1;S.visible=!0,S.position.set(x.x+y*12*w,x.y+1.3+y*58,x.z+y*8),S.rotation.set(.137,0,-w*.204),c(S.position.x,S.position.y+2,S.position.z,3,1.3,3)}for(;M<u.length;M++)u[M].visible=!1;for(;f<d.length;f++)d[f].visible=!1;l.forEach((p,x)=>{let y=m.rockets[x];p.visible=!!y,y&&(p.position.set(y.x,y.y,y.z),c(y.x,y.y,y.z,4,1.25,3))}),h.forEach(({root:p,squall:x,band:y,rim:v,points:S},w)=>{let _=m.storms[w];if(p.visible=!!_,!_)return;p.position.set(_.x,_.y,_.z);let b=_.timer>0?.18:.95,I=Qn((_.timer+4)/.54);v.position.y=.53+.3*Math.sin(m.time*7),y.material.opacity=(b*.58+.035*Math.sin(m.time*9))*I,x.rotation.y+=g*(.62+b*2.5),x.material.opacity=b*I;for(let E=1;E<S.length;E+=3)S[E]-=g*(8+b*37),S[E]<-4&&(S[E]+=44);x.geometry.attributes.position.needsUpdate=!0}),a.forEach((p,x)=>{p.t<=0||(p.t-=g,p.y-=g*p.g,t[x*3]+=p.x*g,t[x*3+1]+=p.y*g,t[x*3+2]+=p.z*g,p.t<=0&&(t[x*3+1]=-999))}),s.attributes.position.needsUpdate=s.attributes.color.needsUpdate=!0}}}var zh=Ru(),ee=i=>document.getElementById(i),Qt=0,Wi=0,_e=0,rt,ln=!1,kn=!1,ti=!1,k,Hs,ni=!1,Zl,No=0,Vs=0,Bh=0,Jl=0,bi=0,Br=0,Lo=0,Hd=0,Wd,Gr=!0,an,Do,Xn,Uh,ei=0;function jl(i,e){try{return e!==void 0&&localStorage.setItem("whiteout-"+i,String(e)),localStorage.getItem("whiteout-"+i)}catch{return null}}var ms=Number(jl("level"))||0;Ks[ms]||(ms=0);function Yd(){return Rt("difficulty","Bot difficulty <span>"+Ks[ms].name+" &nbsp; \u203A</span>","difficulty")}function Zd(){ms=(ms+1)%Ks.length,jl("level",ms)}var Ti=!1,kh=0,Fo=Uu(),Xi=!1,zo=()=>kn&&!ti&&!Ti&&!Xi;function wi(i){let e=ee("network");if(!i){Ti&&(Gn.clear(),Vs=No=0,Zl=performance.now()),Ti=!1,e.hidden=!0;return}if(Ti&&ee("netTitle").textContent===i)return;Ws(),Ti=!0,Gn.clear(),Xn&&(Xn.gain.value=0),document.exitPointerLock?.(),e.hidden=!1,ee("netTitle").textContent=i;let t=!_e&&rt?.url;ee("netHint").textContent=_e?"Keep both game tabs in front. The host must keep this room open.":(kn?"Your score and positions are saved in this tab. ":"")+"Keep this tab open. Your friend can reopen the original invite and tap Join match.",ee("netAction").hidden=!_e&&!t,ee("netAction").textContent=_e?"Retry connection":"Copy same invite",ee("netAction").onclick=async()=>{if(_e){location.reload();return}if(rt)try{await navigator.clipboard.writeText(rt.url),ee("netAction").textContent="Copied!"}catch{prompt("Copy this invite",rt.url)}},ee("netLeave").onclick=Ai}var Gn=Fu(zo,ds,ec,Hh),Ge=Gn.state;nu(Ge,"whiteout",zo,Gt);function Jd(i){Ge.rightStick=i,ee("touch").classList.toggle("mirror",i)}Jd(jl("stick")==="right");function Gt(i){ee("notice").textContent=i,clearTimeout(Wd),Wd=setTimeout(()=>ee("notice").textContent="",2600)}function Bo(){if(!an){let i=window.AudioContext||window.webkitAudioContext;if(!i)return;an=new i,Uh=an.createBuffer(1,Math.floor(an.sampleRate*.55),an.sampleRate);let e=Uh.getChannelData(0);for(let t=0;t<e.length;t++)e[t]=Math.random()*2-1;Do=an.createOscillator(),Do.type="triangle",Xn=an.createGain(),Xn.gain.value=0,Do.connect(Xn).connect(an.destination),Do.start()}an.resume().catch(()=>{})}function yt(i,e,t,n,s=!1){if(!an||!Gr)return;let r=an.currentTime,o=an.createGain(),a=s?an.createBufferSource():an.createOscillator();if(s){a.buffer=Uh;let c=an.createBiquadFilter();c.frequency.value=i,c.frequency.exponentialRampToValueAtTime(e,r+t),a.connect(c).connect(o)}else a.frequency.value=i,a.frequency.exponentialRampToValueAtTime(e,r+t),a.connect(o);o.gain.value=n,o.gain.exponentialRampToValueAtTime(1e-4,r+t),o.connect(an.destination),a.start(),a.stop(r+t)}function Kd(){Gr=!Gr,ee("audio").textContent="Sound "+(Gr?"on":"off"),yt(800,300,.1,.12)}function Rt(i,e,t=""){return'<button id="'+i+'" class="'+t+'">'+e+"</button>"}function gs(i,e,t){ee("veil").hidden=!1,ee("panel").innerHTML="<small>Whiteout &nbsp; / &nbsp; Adult Mode</small><h3>"+i+"</h3>"+e,ee("panel").scrollTop=0;for(let[n,s]of Object.entries(t))ee(n)&&(ee(n).onclick=()=>{Bo(),s()})}function Ai(){Ws(),zh(an,null,0),wi(""),kn=!1,ti=!1,rt?.close(),rt=null,_e=0,ln=!1,ei=0,Xn&&(Xn.gain.value=0),Hs?.dispose(),Hs=null,k=null,Gn.clear(),document.exitPointerLock?.(),ee("hud").hidden=ee("veil").hidden=!0,ee("home").hidden=!1,ee("panel").replaceChildren(),history.replaceState(null,"",location.href.split("#")[0])}function Gh(i){let e=_e&&location.hash.match(/^#join=([0-9a-f]{32})$/)?.[1];Ai(),e&&history.replaceState(null,"","#join="+e),gs("Match interrupted",'<p id="reason"></p>'+(e?Rt("retry","Retry same invite","hot"):"")+Rt("okay","Main menu",e?"flat":"hot"),{retry:()=>jd(e),okay:Ai}),ee("reason").textContent=i}function $d(i=Ai){gs("Field manual","<p><b>Frost vs Ember</b> One host and up to five guests. The lobby alternates teams. Mint diamonds mark teammates and friendly fire is off. Eliminations ends at 7 team kills. In Hold Centre, stand inside A on foot for 60 total seconds. Both teams inside stops the clock. Vehicles and reinforcements cannot capture. Voice is team-only with three or more players. In a duel both players can talk. Switch maps in the match setup. Follow the blue cave symbols on your map to find tunnels through the mountains. Each has two exits and a field kit. Try Relaxed in solo training for a slower opponent.</p><p><b>View \xB7 K</b> Switch between first and third person. Aim to use your sights. Hold comma or period to lean around a corner. L toggles prone for a steady shot. On touch, tap 1P or 3P, the lean arrows or Prone. Tap again to cancel.</p><p><b>WASD</b> move \xB7 Shift sprint \xB7 C crouch \xB7 T map \xB7 M voice \xB7 P menu. Click to aim with your mouse. Left click or F fires. Right click or Z zooms. R reloads.</p><p><b>E</b> operates striped bunker doors, orange ladders and vehicles. E also returns you to the ladder from a roof. The helicopter climbs automatically. Exit over open ground.</p><p><b>1\u20134</b> switch weapon. B uses its skill. Rifle rushes, sniper rappels within 12 m of a bunker, tower or crane, SMG camouflages until hit or firing, shotgun grants armour. I or IR activates infrared for 9 seconds. Spot warm targets and devices, plus enemy boot prints within 36 m. Yellow prints cool to red, then fade after 10 seconds. Walls and active whiteouts block the view.</p><p><b>Climb \xB7 E</b> Walk within 6 m of a bunker, signal tower (\u271B) or orange crane (C). Tap Climb once. You automatically line up and go up. Tap Descend anywhere on top. The Lynx extends the range to 12 m with B or Rappel, even beside a door. Try the practice button in the solo pause menu.</p><p><b>Drift Terminal \xB7 C</b> The four orange cranes have ladders on both sides and a guarded platform above the cab. Crouch behind the ledge and stand to shoot. The signal towers on all three maps work the same way.</p><p><b>Lynx 6 \xB7 Snow camo</b> Stand still outdoors or on a snowy roof for 1.25 seconds. Your rifle turns white. Stay scoped to watch the approaches. Movement, reloading, firing or damage breaks cover. Enemies within 6 m, infrared and tracking beacons can spot you.</p><p><b>Grenade \xB7 6</b> Throw along your aim. Aim higher for distance. It explodes on contact with a rival or vehicle, or after 1.8s. A wall can shield you from the blast.</p><p><b>C4 \xB7 7</b> Face a tank, helicopter or sled and throw from close range. Check for the vehicle name on Detonate. Tap again or press 7 to destroy it, even after it moves. You can also stick C4 to the ground or a wall and wait for a rival. Charges disappear when you die. Green + restores your two grenades and one C4.</p><p><b>G or Kit</b> cycles devices. Use Q or tap the device name to place one at your feet. Devices arm in 1.2s and last up to 75s. Only you see the blue diamond. Rivals can spot the small device on the ground, find it with IR or shoot it. Green + refills your kit and health.</p><p><b>Arc snare</b> Within 3.6 m, deals 58 damage before armour and slows for 3.2s. Place it beyond a doorway.<br><b>Tracker beacon</b> Within 9 m, reveals the enemy on your map for 9s.<br><b>Ice trap</b> Freezes movement for 3s within 3.6 m.<br><b>Echo decoy</b> Mimics gunfire on enemy radar with a red dot every 3s. Place it and move away. It can distract the solo bot.<br><b>Door charge</b> Rig a closed striped door for 70 damage. Leave by the other exit.</p><p><b>Voice chat</b> To opt in, tap Mic off or press M and allow microphone access. Speak in turn. You shows your input and the second meter shows incoming audio. Tap Enable audio if prompted. Tap Voice live or press M to mute. After a reconnect, both players must opt in again.</p><p><b>Polar bear</b> A roaming bear occasionally leaves a cave. Gunfire draws it toward either team. Its swipe slows and takes up to 15 HP, but cannot eliminate you. Shoot to scare it away or climb to safety.</p><p><b>Secret whistle</b> Search the outer valley or ridge. A gold star appears nearby. Walk over the whistle, then press H to send the Abominable Snowman after your rival. It emerges from the gold Y cave every time. Shoot it for 120 damage or sidestep its raised arms.</p><p><b>Blink \xB7 J</b> On foot, tap Blink or press J to teleport up to 24 metres in your movement direction. Stand still to jump forward. If blocked, it searches nearby for a clear landing. It clears ice and snares, works in a whiteout and leaves a brief blue trail. Recharges in 30 seconds.</p><p><b>Armour</b> The tank is on the T pad to the left of spawn, past the sled. Board using E or Ride. Aim to steer, zoom with Z or Aim, and fire the main gun with either Fire button. Tank hull 480 HP, helicopter 320, sled 100. Hull absorbs damage first. Destruction eliminates the driver. Pad timers are 60, 45 and 30 seconds respectively, independent of respawns.</p><p><b>Reinforce \xB7 U</b> Tap the map to select a drop zone for three allies. They land on clear ground, pursue the opponent and fight for up to 65 seconds. Blue triangles mark your squad. Enemy troopers can be shot. Only player eliminations score. One distracts while two flank. The team shares a 90-second cooldown.</p><p><b>Napalm \xB7 N</b> Earn a charge at four eliminations in a row. Place a 34 m fire line on the map. After 2.4 seconds it burns for 9 seconds. Escape sideways, use Blink or take shelter. Try it in the solo pause menu.</p><p><b>Artillery \xB7 X</b> Each player starts with six missiles in one salvo. Tap Artillery or press X for a snapshot of the opponent. Drag the orange circle to aim or use the arrow keys. Tap Fire 6 missiles or press Enter. The match keeps running. Your marker refreshes on reopening after 15s. The first missile lands 3.2s after launch. Move out of the circle or shelter in a bunker or cave. Artillery recharges in 75s per team.</p><p><b>Blizzard strike \xB7 V</b> Earn a strike every three eliminations in a row. One charge can be saved through a respawn. Press V or tap Blizzard to mark the enemy\u2019s current location. The storm hits after 3 seconds. It blinds the target for up to 4 seconds, including infrared and radar. Try the escape drill in the solo pause menu. Leave the 16 m circle or get under a bunker or cave roof.</p><p><b>Frostbite \xB7 5</b> On foot, press 5 or tap Launcher when the helicopter takes off. Keep it in the crosshairs and hold Fire through lock. Two direct hits bring down a fresh helicopter. Press 5 again to switch back. If you\u2019re flying, break sight behind a peak or land over clear snow with E.</p><p><b>Touch</b> Hold either Fire button and drag to aim. In the pause menu, tap Move stick to change sides. With the stick on the right, drag left to look. Tap the weapon to switch and Kit to change devices. Tap the device to deploy it. Use handles doors, ladders and vehicles.</p>"+Rt("back","Back","hot"),{back:i})}function ps(){let i=Fn.slice(0,4).map((n,s)=>Rt("gun"+s,n.name,Wi===s?"selected":"")),e={back:Ai,difficulty:()=>{Zd(),ps()},go:()=>ln?Oo():Cy()},t="";_e?t="<p>"+qn[Qt]+" \xB7 "+sc[Qt]+"</p>":t='<small>Choose map &nbsp; \xB7 &nbsp; 400 \xD7 176 m</small><div class="mapGrid">'+qn.map((s,r)=>(e["pick"+r]=()=>{Qt=r,ps()},'<button id="pick'+r+'" class="sector '+(Qt===r?"selected":"")+'" aria-pressed="'+(Qt===r)+'"><canvas aria-hidden="true" width="400" height="176" id="sector'+r+'"></canvas><b>'+s+"</b></button>")).join("")+'</div><p class="sectorDesc">'+sc[Qt]+"</p>";for(let n=0;n<4;n++)e["gun"+n]=()=>{Wi=n,ps()};_e||(t+='<div class="row rules">'+Rt("kills","Eliminations",Dn?"":"selected")+Rt("hold","Hold centre",Dn?"selected":"")+"</div>",e.kills=()=>{Dn=!1,ps()},e.hold=()=>{Dn=!0,ps()}),t+='<p class="brief">'+(Dn?"Hold the centre on foot for 60 seconds total. Both teams inside stops the clock.":"First team to 7 eliminations wins. Shooting reinforcements earns no points.")+"</p>",_e&&(e.go=()=>{rt.send({type:"ready",gun:Wi}),Vh("Ready","Waiting for the host to start.")}),gs(_e?"Join match":ln?"Solo training":"Private match",t+(ln?Yd():"")+'<small>Starting weapon</small><div class="row">'+i.slice(0,2).join("")+'</div><div class="row">'+i.slice(2).join("")+'</div><p class="perk"><b>'+Fn[Wi].type+" &nbsp; / &nbsp; "+Jo[Wi]+"</b>"+Tu[Wi]+"</p>"+Rt("go",_e?"Ready up":ln?"Deploy":"Create invite","hot")+Rt("back","Cancel","flat"),e),_e||Nu()}function Vh(i,e){gs(i,"<p>"+e+"</p>"+Rt("cancel","Cancel"),{cancel:Ai})}var Ql=()=>Dn?"Hold the centre \xB7 60s":"Eliminations \xB7 First to 7",Dn=!1,kr=new Map,Si=[],ui=[],Kl=[],Fh=0;function Yl(){let i=[...kr].sort((s,r)=>s[0]-r[0]),e=i.length&&i.every(([,s])=>s!=null),t=(s,r)=>'<div class="seat '+(s%2?"ember":"")+'"><b>'+Xs(s)+"</b><span>"+(s===0?"Host":r==null?"Choosing\u2026":"Ready")+"</span></div>",n=[t(0,Wi),...i.map(([,s],r)=>t(r+1,s))].join("");gs("Squad lobby","<p>"+qn[Qt]+" \xB7 "+Ql()+'</p><div class="lineup">'+n+"</div><p>"+(i.length+1)+' / 6 players \xB7 Share this link with up to five friends. Keep this tab open. Teams alternate as players join.</p><input readonly aria-label="Private invite"><div class="row">'+Rt("copy","Copy link","selected")+(navigator.share?Rt("share","Share"):"")+"</div>"+Rt("start",e?"Start match":"Waiting for players\u2026","hot")+Rt("cancel","Cancel","flat"),{cancel:Ai,copy:async()=>{try{await navigator.clipboard.writeText(rt.url),Gt("Invite copied")}catch{document.querySelector("input").select(),Gt("Copy the selected link")}},share:()=>navigator.share({title:"Whiteout",url:rt.url}).catch(()=>{}),start:()=>{e&&(Si=[Wi,...i.map(([,s])=>s)],rt.lock(),Oo())}}),ee("start").disabled=!e,document.querySelector("input").value=rt.url}function Cy(){kr.clear(),Vh("Private room","Creating invite\u2026"),rt=hc(null,Yl,np,Gh,Gt,wi)}function jd(i){_e=1,Vh("Connecting","Looking for your host\u2026"),rt=hc(i,()=>{},np,Gh,Gt,wi)}var Qd=["frag","plastic","command","change","swap","reload","use","select","skill","infra","call","launch","blink","blizzard","salvo","drop","burn"];function ep(i=!1){let{players:e,vehicles:t,med:n,traps:s,time:r,win:o,whistle:a,yeti:c,storms:l,rockets:u,barrages:d,reloadAt:h,dropAt:m,fires:g}=k,M=i||!rt.modern?k.events:k.events.filter(p=>p.id>kh),f=k.doors.reduce((p,x,y)=>x.open?p|1<<y:p,0);return{bear:k.bear,control:k.control,clock:k.clock,bombs:k.bombs,players:e,vehicles:t,events:M,med:n,traps:s,time:r,win:o,whistle:a,yeti:c,storms:l,rockets:u,barrages:d,reloadAt:h,dropAt:m,fires:g,squad:k.squad.map(fu),doors:f}}function Xd(i,e){for(let t of["players","vehicles","time","traps","med","win","whistle","yeti","storms","rockets"])k[t]=i[t];if(k.control=i.control,k.clock=i.clock,k.bear=i.bear,k.bombs=i.bombs||[],k.squad=i.squad||[],k.dropAt=i.dropAt||[1/0,1/0],k.fires=i.fires||[],k.barrages=i.barrages||[],k.reloadAt=i.reloadAt||[1/0,1/0],k.doors.forEach((t,n)=>t.open=!!(i.doors&1<<n)),k.events=e||!rt.modern?i.events:k.events.concat(i.events).slice(-48),e){let t=k.players[_e];Gn.clear(),Object.assign(Ge,{yaw:t.yaw,pitch:t.pitch,seq:t.seq,prone:t.prone,low:t.low,flying:t.air}),Jl=t.life,$l=k.events.at(-1)?.id||0}Bh=performance.now()}function tp(i,e=!1){rt.send({type:"deploy",round:ei,map:Qt,hold:Dn,guns:Si,seat:i,resume:e?ep(!0):null},i)}function np(i,e){if(_e)i.type==="offer"&&qn[i.map]&&(Qt=i.map,Dn=i.hold,ps()),i.type==="waiting"&&wi("Waiting for the other team\u2026"),i.type==="deploy"&&qn[i.map]&&(_e=i.seat,Si=i.guns,Dn=i.hold,wi(""),(!i.resume||!kn||Qt!==i.map||ei!==i.round)&&(Qt=i.map,ei=i.round-1,Oo()),kn&&i.resume&&(Xd(i.resume,!0),Gt("Back in the match \xB7 Voice off"))),i.type==="state"&&kn&&i.round===ei&&(Ti&&wi(""),Xd(i,!1));else{if(i.type==="left"){if(!ei){kr.delete(e),Yl();return}if(!k?.players[e])return;Zo(k,e,!0),ui[e]={},Gt(Xs(e)+" disconnected"),kn&&!k.players.some(t=>t.i%2&&!t.off)&&(rt.send({type:"waiting"}),wi("Waiting for the other team\u2026"));return}if(i.type==="joined"&&(k&&ei>0?(Zo(k,e,!1),Kl[e]=performance.now(),ui[e]={yaw:k.players[e].yaw},Vs=0,tp(e,!0),k.players.some(t=>t.i%2&&!t.off)&&wi(""),kn&&Gt(Xs(e)+" rejoined")):(kr.set(e,null),rt.send({type:"offer",map:Qt,hold:Dn},e),Yl())),i.type==="ready"&&!ei&&kr.has(e)&&Number.isInteger(i.gun)&&i.gun>=0&&i.gun<4&&(kr.set(e,i.gun),Yl()),kn&&i.type==="input"&&i.round===ei&&k.players[e]&&!k.players[e].off){let t=i.c,n=ui[e];if(!t||!["yaw","pitch","m","s","seq"].every(s=>Number.isFinite(t[s])))return;Kl[e]=performance.now();for(let s of["low","prone","zoom","fire","run","touch"])n[s]=!!t[s];for(let s of Qd)t[s]&&(["salvo","burn","drop"].includes(s)?Ms(t[s])&&(n[s]={x:t[s].x,z:t[s].z}):n[s]=s==="select"?qe(Math.round(Number(t[s])||1),1,4):!0);Object.assign(n,{lean:qe(Number(t.lean)||0,-1,1),s:qe(t.s,-1,1),m:qe(t.m,-1,1),yaw:t.yaw,pitch:t.pitch,seq:t.seq})}}}function Oo(){if(Fh=0,kh=0,Gn.clear(),ei++,Jl=0,bi=Br=Lo=0,ee("hud").classList.remove("blinded"),No=0,Vs=0,$l=0,ni=!1,Object.assign(Ge,{yaw:_e%2?Math.PI:0,pitch:0,seq:0,low:!1}),ln&&(Si=[Wi,0]),k=Mu(Qt,Si),k.level=ms,k.hold=Dn,k.wild=22+Math.random()*23,ui=k.players.map(i=>({yaw:i.yaw})),Kl=k.players.map(()=>performance.now()),rt&&!_e)for(let i=1;i<Si.length;i++)rt.online(i)||Zo(k,i,!0);try{Hs?.dispose(),Hs=Vd(ee("world"),k)}catch(i){console.error(i),Hs=null,Gh("Could not load the 3D scene. Try a browser with WebGL 2.");return}if(kn=!0,ti=!1,ee("veil").hidden=ee("home").hidden=!0,ee("hud").hidden=!1,ee("panel").replaceChildren(),ee("touch").hidden=!Ge.touch,ee("mic").hidden=ln,ee("zone").textContent=qn[Qt],ee("plot").classList.remove("wide"),ee("legend").hidden=!0,ee("notice").textContent="",ee("marker").style.opacity=0,!_e){if(rt)for(let i=1;i<Si.length;i++)tp(i);Uo()}ee("goal").textContent=Dn?"HOLD \xB7 60s":"FIRST TO 7",ee("levels").lastElementChild.textContent=Si.length>2?"Team":"Friend",ee("objective").hidden=!Dn,ln||Gt(Xs(_e)+" \xB7 "+Ql()+(Si.length>2?" \xB7 Team voice":"")),!_e&&rt&&!k.players.some(i=>i.i%2&&!i.off)&&wi("Waiting for the other team\u2026"),Bh=Zl=performance.now()}function Uo(){Ge.touch||ee("world").requestPointerLock?.()?.catch?.(()=>{})}function Ws(i=!1){Xi&&(Xi=!1,ee("targeting").hidden=!0,Gn.clear(),i&&Uo())}function ko(i="salvo"){if(!zo()||k.time<0||k.win>=0)return;let e=k.players[_e],t=bn(k,e);if(!(e.dead||Un(k,e)||e.climb||i==="salvo"&&k.time<k.reloadAt[_e]||i==="burn"&&!e.napalm||i==="drop"&&k.time<k.dropAt[_e])){if(i!=="drop"&&(t.dead||t.shield)){Gt("Wait for the enemy shield to clear");return}ni&&ec(),Xi=i,Gn.clear(),document.exitPointerLock?.(),Fo.open(k,_e,i),Fo.tick(k.time),yt(690,1350,.13,.1)}}function ip(){if(!Xi)return;let i=Fo.point,e=Xi;Ws(!0),Ge[e]=i}ee("artillery").onclick=()=>ko();ee("reinforce").onclick=()=>ko("drop");ee("napalm").onclick=()=>ko("burn");ee("sendStrike").onclick=ip;ee("abort").onclick=()=>Ws(!0);addEventListener("keydown",i=>{if(!Xi){let t={KeyX:"salvo",KeyU:"drop",KeyN:"burn"}[i.code];t&&!i.repeat&&zo()&&(i.preventDefault(),t==="burn"&&!k.players[_e].napalm?Gt("Earn Napalm with 4 eliminations in a row"):ko(t));return}let e={ArrowUp:[0,-2],ArrowDown:[0,2],ArrowRight:[2,0],ArrowLeft:[-2,0]}[i.code];e?(i.preventDefault(),Fo.nudge(...e)):!i.repeat&&["Escape","KeyX","KeyP"].includes(i.code)?(i.preventDefault(),Ws(!0)):!i.repeat&&i.code==="Enter"&&document.activeElement?.id!=="abort"&&document.activeElement?.id!=="recenter"&&(i.preventDefault(),ip())});function ec(){!ni&&k&&Un(k,k.players[_e])||(ni=!ni,Oh=0,ee("plot").classList.toggle("wide",ni),ee("legend").hidden=!ni)}async function Hh(){rt&&(Bo(),rt.voice.state==="Enable audio"?await rt.listen():await rt.toggle())}function ds(){!kn||Ti||(ti=!0,document.exitPointerLock?.(),Gn.clear(),gs(ln?"Paused":"Live match","<p>"+qn[Qt]+" \xB7 "+Ql()+(ln?"":" \xB7 Match continues while this menu is open")+'</p><div class="lineup">'+k.players.map(i=>'<div class="seat '+(i.i%2?"ember":"")+'"><b>'+Xs(i.i)+(i.i===_e?" \xB7 You":"")+"</b><span>"+(i.off?"Away":i.score+" KO")+"</span></div>").join("")+"</div>"+Rt("resume","Resume","hot")+Rt("tips","Field manual")+(ln?Yd()+(!k.players[0].dead&&!k.players[0].climb&&k.players[0].ride<0&&k.time>=0?Rt("climbDrill",Qt===1?"Practice crane climb":"Practice tower climb"):"")+(!k.players[0].dead&&!k.players[0].shield&&!k.storms.length&&k.time>=0?Rt("drill","Blizzard escape drill")+(!k.fires.length&&!k.players[1].dead&&!k.players[1].shield?Rt("practiceFire","Practice napalm strike"):""):""):"")+Rt("touchMode","Touch controls "+(Ge.touch?"on":"off"))+(Ge.touch?Rt("hand","Move stick \xB7 "+(Ge.rightStick?"Right":"Left")+"  \u203A"):"")+(ln?"":Rt("chat",rt.muted?"Turn mic on":"Turn mic off"))+Rt("audioMode","Sound "+(Gr?"on":"off"))+Rt("leave","Leave match","flat"),{climbDrill:()=>{if(!ln)return;let i=k.players[0],e=k.roofs.find(r=>Qt===1?r.crane:r.tower);if(!e||i.ride>=0||i.dead||i.climb)return;let t=e.crane?e.x:e.lx-3,n=e.crane?e.z+7:e.z,s=Math.atan2(e.x-t,n-e.z);Object.assign(i,{x:t,z:n,y:at(t,n,k.map),roof:-1,yaw:s,pitch:.38,aim:!1,low:!1,lean:0,prone:!1}),Object.assign(Ge,{yaw:s,pitch:.38,low:!1,prone:!1,zoom:!1}),ti=!1,ee("veil").hidden=!0,Uo(),Gt(Ge.touch?"Tap Climb once \xB7 No need to aim":"Press E once \xB7 No need to aim")},practiceFire:()=>{ln&&(k.players[0].napalm=!0,ti=!1,ee("veil").hidden=!0,ko("burn"))},drill:()=>{let i=k.players[0];k.storms.push({i:1,x:i.x,z:i.z,y:at(i.x,i.z,k.map),timer:3,pulses:0}),yt(410,970,.34,.16),ti=!1,ee("veil").hidden=!0,Uo()},difficulty:()=>{Zd(),k.level=ms,k.lock=null,ds()},hand:()=>{Jd(!Ge.rightStick),jl("stick",Ge.rightStick?"right":"left"),ds()},resume:()=>{ti=!1,ee("veil").hidden=!0,Uo()},leave:Ai,tips:()=>$d(ds),touchMode:()=>{Ge.touch=!Ge.touch,ee("touch").hidden=!Ge.touch,ds()},chat:async()=>{await Hh(),ti&&kn&&ds()},audioMode:()=>{Kd(),ds()}}))}function Ry(){Ws(),rt&&!rt.muted&&rt.toggle(),zh(an,null,0),kn=!1,ti=!1,document.exitPointerLock?.(),Gn.clear(),Xn&&(Xn.gain.value=0),gs(Ye(k.win,_e)?"Victory":"Defeat","<p>"+qn[Qt]+" &nbsp; / &nbsp; "+Ql()+"</p><p>"+vs(k,_e)+" \u2013 "+vs(k,_e+1)+" \xB7 Your eliminations "+k.players[_e].score+"</p>"+(_e?"<p>Waiting for a rematch from your host.</p>":Rt("again","Rematch","hot")+Rt("next","Next map"))+Rt("leave","Leave match","flat"),{again:Oo,next:()=>{Qt=(Qt+1)%3,Oo()},leave:Ai})}ee("ascend").onclick=()=>{zo()&&(Ge.use=!0)};ee("host").onclick=()=>{Bo(),ln=!1,ps()};ee("solo").onclick=()=>{Bo(),ln=!0,ps()};ee("audio").onclick=()=>{Bo(),Kd()};ee("how").onclick=()=>$d();ee("plot").onclick=ec;ee("menu").onclick=ds;ee("mic").onclick=Hh;for(let i of["use","reload","change","skill","infra","call","launch","blink","blizzard"])ee(i).onclick=()=>Ge[i]=!0;var qd=location.hash.match(/^#join=([0-9a-f]{32})$/);qd&&gs("Private invite","<p>Join a private match with up to six players. In groups of three or more, voice chat is for teammates. Your mic starts off. Only join someone you know.</p>"+Rt("enter","Join match","hot")+Rt("cancel","Cancel","flat"),{enter:()=>jd(qd[1]),cancel:Ai});var $l=0,Oh=0;function Iy(i,e){let t=ee("radar"),n=ni?1200:560;t.height!==n&&(t.height=n);let s=t.getContext("2d");s.resetTransform(),s.clearRect(0,0,560,n),ni?s.setTransform(2.91,0,0,2.91,280,600):s.setTransform(4.1,0,0,4.1,280-i.x*4.1,280-i.z*4.1),s.fillStyle="#152f40",s.fillRect(-88,-200,176,400);for(let o=-88;o<88;o+=4)for(let a=96;a<160;a+=4){let c=Nn(o+2,a+2,k.map);s.fillStyle=c>10?"#7396a8":c>6?"#4a6b7d":c>2?"#2c5265":c<-.8?"#0a526c":"#152f40",s.fillRect(o,a,4,4),s.fillRect(-o-4,-a-4,4,4)}s.strokeStyle="#d6e7ff41",s.lineWidth=.46;for(let o=-88;o<=88;o+=22)s.strokeRect(o,-200,.05,400);for(let o=-200;o<=200;o+=20)s.strokeRect(-88,o,176,.05);for(let o of k.walls)s.fillStyle=o.k==="cliff"?"#516982":o.k==="pine"?"#467778":o.k==="freight"?"#728d9d":o.k==="barrier"?"#8b8274":"#a2b2be",s.fillRect(o.x-o.w,o.z-o.d,2*o.w,2*o.d);let r=(o,a,c)=>{s.fillStyle=c,s.font="bold "+(ni?8:9)+"px Arial",s.textAlign="center",s.textBaseline="middle",s.fillText(a,o.x,o.z)};for(let o of k.caves){s.fillStyle="#18677d",s.fillRect(o.x-5.8,o.z-o.d,11.6,2*o.d);for(let a of[-1,1])r({x:o.x,z:o.z+a*o.d},"\u25C9","#70f5ff")}Dn&&(s.beginPath(),s.arc(0,0,In.r,0,Math.PI*2),s.fillStyle="#ffd85b48",s.fill(),s.strokeStyle="#ffdf65",s.lineWidth=1.3,s.stroke(),r(In,"A","#fff5a1"));for(let o of k.posts)r(o,o.type==="tower"?"\u271B":o.type==="deck"?"\u25B3":"\u25A3","#ffc46a");for(let o of k.med)o.cool||r(o,"+","#6bffac");for(let o of k.vehicles){let a={heli:"H",tank:"T",sled:"S"}[o.type];o.respawn?r({x:o.ox,z:o.oz},a+Math.ceil(o.respawn),"#ffbb7d"):o.driver<0&&r(o,a,"#fff")}for(let o of k.squad)Ye(o.i,_e)&&r(o,"\u25B2","#6fffdc");for(let o of k.fires)s.fillStyle=Ye(o.i,_e)?"#ffb337ae":"#ff3e20c2",s.fillRect(o.x-17,o.z-5,34,10);for(let o of k.bombs)o.i===_e&&o.sticky&&r(o,"C4","#ffca62");for(let o of k.traps)o.i===_e&&r(o,"\u25C6","#67f8ff");for(let o of k.roofs){if(o.crane){r(o,"C","#ffbc52");continue}o.tower&&(s.fillStyle="#ff9538",s.fillRect(o.rx-1.4,o.lz-1.4,2.8,2.8)),s.fillStyle="#ff9538",s.fillRect(o.lx-1.4,o.lz-1.4,2.8,2.8)}for(let o of k.traps)Pu(o,_e)&&r(o,"\u25CF","#ff5248");k.whistle.owner===-1&&ce(i,k.whistle)<46&&r(k.whistle,"\u2605","#ffcc33"),r(k.caves[1],"Y","#ffba40"),k.bear&&ce(k.bear,i)<45&&r(k.bear,"B","#ffda8b"),k.yeti?.hp&&r(k.yeti,"Y","#ff6652");for(let o of k.barrages){s.beginPath(),s.arc(o.x,o.z,qs,0,Math.PI*2),s.fillStyle=Ye(o.i,_e)?"#ffad353d":"#ff352c65",s.fill(),s.strokeStyle=Ye(o.i,_e)?"#ffba54":"#ff5248",s.lineWidth=1.4,s.stroke();for(let a of o.shots.slice(o.landed))s.fillRect(a.x-1.4,a.z-1.4,2.8,2.8)}for(let o of k.storms)s.beginPath(),s.arc(o.x,o.z,On,0,Math.PI*2),s.fillStyle="#73e7ff55",s.fill(),s.strokeStyle=Ye(o.i,_e)?"#73f3ff":"#ff6434",s.lineWidth=1.6,s.stroke();for(let o of k.players)if(!(o.i===_e||o.off||o.dead)){if(Ye(o.i,_e)){r(o,"\u25C6","#52ffcb");continue}(o.air||o.tank)&&r(o,o.air?"H":"T","#ff8043"),!o.dead&&(o.scan||o.ping&&k.time-o.ping.at<1.6)&&r(o.scan?o:o.ping,"\u25CF","#ff5248")}s.save(),s.translate(i.x,i.z),s.rotate(i.yaw),s.beginPath(),s.moveTo(0,-8),s.lineTo(5,5),s.lineTo(0,3),s.lineTo(-5,5),s.closePath(),s.fillStyle="#5bf7ff",s.strokeStyle="#091826",s.lineWidth=1,s.stroke(),s.fill(),s.restore()}function Py(i,e){let t=k.players[_e],n=bn(k,t),s=$s(t),r=Fn[s],o=k.vehicles[t.ride],a=k.vehicles[Yo(k,t)],c=Un(k,t);Xi&&(c||t.dead||Xi!=="drop"&&(n.dead||n.shield)||k.win>=0||t.climb||t.hit>0||Ys(k,t)?Ws():Fo.tick(k.time)),c&&ni&&ec(),ee("hud").classList.toggle("blinded",c),ee("hud").classList.toggle("inTank",!!t.tank),c&&e>=Hd&&(Hd=e+300,yt(1800,300,.54,.47,!0));let l=k.caves.find(P=>Math.abs(t.x-P.x)<=P.w&&Math.abs(t.z-P.z)<=P.d+3&&t.y<6);ee("zone").textContent=l&&!ni?l===k.caves[1]?"Yeti lair":l.name:qn[k.map],t.life!==Jl&&(Jl=t.life,Gn.clear(),Object.assign(Ge,{yaw:_e%2?Math.PI:0,pitch:0,low:!1})),t.air&&!Ge.flying&&Math.abs(Ge.pitch)<.15?Ge.pitch=-.33:!t.air&&Ge.flying&&(Ge.pitch=0),t.climb&&!t.climb.down&&Ge.pitch>-.115&&t.climb.elapsed/t.climb.duration>.55&&(Ge.pitch+=(-.115-Ge.pitch)*Math.min(1,i*12)),Ge.flying=t.air,Ge.precise=s===1;for(let P of k.events)if(P.id>$l){if($l=P.id,Hs.event(P,_e),P.k==="fire"){let D=P.i===_e?.47:.19;yt(148,35,.22,D),yt(6600,210,P.gun===1?.51:.21,D,!0)}if(P.k==="ice"&&P.i===_e&&(ee("marker").style.color="#83edff",bi=.18,yt(1820,760,.11,.13)),P.k==="slain"&&(Gt("Yeti defeated"),yt(144,34,.78,.28),yt(2150,100,.5,.21,!0)),P.k==="blink"&&((P.i===_e||Math.min(ce(t,P),Math.hypot(t.x-P.X,t.z-P.Z))<36)&&(yt(320,1740,.21,.18),yt(3300,170,.42,.45,!0)),P.i===_e&&(ee("hud").animate?.([{boxShadow:"inset 0 0 19vmin #4edfff"},{boxShadow:"inset 0 0 0 transparent"}],390),Gt("Blink \xB7 "+Math.round(Math.hypot(P.x-P.X,P.z-P.Z))+" m"))),P.k==="drop"||P.k==="napalm"){let D=Ye(P.i,_e);Gt(P.k==="drop"?D?"Squad inbound \xB7 3 allies":"Enemy paratroopers inbound":D?"Napalm inbound":"Enemy napalm inbound"),yt(520,980,.43,.16)}if(P.k==="squadFire"&&ce(P,t)<70&&yt(1200,160,.16,.21,!0),P.k==="trooper"&&!Ye(P.i,_e)&&(bi=.18,ee("marker").style.color="#ffb64e",P.down&&Gt("Enemy trooper down")),P.k==="toss"&&ce(P,t)<20&&(yt(710,230,.24,.14,!0),P.i===_e&&P.sticky&&Gt("C4 thrown \xB7 Tap Detonate to trigger")),P.k==="barrage"&&(P.i===_e&&Gt("Artillery inbound \xB7 6 missiles"),(P.i===_e||ce(P,t)<35)&&(yt(830,410,.47,.22),yt(126,47,.52,.25,!0))),(P.k==="storm"||P.k==="launch")&&(yt(340,80,.6,.3,!0),yt(410,970,.34,.16)),P.k==="roar"&&ce(t,P)<70&&(yt(133,35,.82,.33),yt(490,110,.8,.4,!0)),P.k==="whistle"&&(yt(1200,2300,.46,.18),yt(76,30,.76,.37),Gt(Ye(P.i,_e)?"Yeti summoned":k.yeti?.target===_e?"The Yeti is hunting you":"Enemy Yeti released")),P.k==="door"&&ce(P,t)<25&&(yt(340,60,.32,.25,!0),yt(90,36,.28,.13)),P.k==="message"&&P.i===_e&&Gt(P.text),P.k==="hit"&&P.source===_e){bi=.22,Br=.61;let D=P.kind==="Precision hit";ee("damage").textContent=(D?"Precision \xB7 ":P.armoured?"Armour \xB7 ":"")+P.value,ee("damage").style.color=ee("marker").style.color=D?"#ffbe50":P.armoured?"#89eeff":"#fff",yt(P.armoured?2270:1400,650,.13,.14),yt(275,63,.17,.19)}else P.k==="hit"&&P.i===_e&&(yt(460,55,.19,.37,!0),(Fn.some(D=>D.name===P.kind)||P.kind==="Precision hit")&&(Lo=.66,ee("bearing").style.transform="translate(-50%,-50%) rotate("+(P.from-t.yaw)+"rad)"));if(P.k==="down"&&P.source===_e&&(bi=.42,ee("marker").style.color="#ff6b41",yt(864,191,.32,.13)),P.k==="down"&&P.source===_e&&Gt(t.streak===4?"Napalm ready \xB7 4 streak":t.streak%3===0?"Blizzard strike ready":"Elimination  /  "+P.kind),["pulse","blast","burst"].includes(P.k)){let D=.75/(1+ce(t,P)*.025);yt(170,29,.89,D),yt(4700,130,.54,D,!0),yt(69,31,1.41,D*.59),P.vehicle&&Gt(Zi[P.vehicle]+" destroyed \xB7 See map for return time"),P.k==="pulse"&&P.i===_e&&Gt(Js[P.type]+" triggered")}}if(Xn&&(Xn.gain.value=o&&Gr&&!ti?.1:0,o&&(Do.frequency.value=(t.air?47+Math.sin(e*.047)*9:t.tank?39:59)+Math.abs(o.speed)*2)),bi=Math.max(0,bi-i),ee("marker").style.opacity=Math.min(1,bi*16),ee("marker").style.scale=bi?String(1+Math.max(0,bi-.16)*1.42):"1",Br=Math.max(0,Br-i),Lo=Math.max(0,Lo-i),ee("damage").style.opacity=Math.min(1,Br*6),ee("damage").style.transform="translateY("+Math.round(Br*30-18)+"px)",ee("bearing").style.opacity=Math.min(1,Lo*4),ee("blood").style.opacity=t.hit*2.8+(t.hp<30?.25:0),ee("scopeMask").hidden=!t.aim||s!==1||t.dead>0,ee("us").textContent=vs(k,_e),ee("them").textContent=vs(k,_e+1),Dn){let P=ce(In,t)<=In.r,D=Math.atan2(-t.x,t.z)-t.yaw,$=["\u2191","\u2197","\u2192","\u2198","\u2193","\u2199","\u2190","\u2196"][(Math.round(D*4/Math.PI)%8+8)%8];ee("objective").textContent="A  \xB7  "+(k.control===3?"Contested":k.control?k.control===1<<_e%2?"Holding":"Enemy holding":"Neutral")+(P?t.ride>=0?" \xB7 Exit vehicle":"":"  "+$+" "+Math.round(ce(In,t))+" m"),ee("objective").classList.toggle("hostile",!!(k.control&1<<(_e+1)%2))}if(ee("count").textContent=k.win>=0?"":k.time<0?Math.ceil(-k.time):t.dead?"DEPLOY IN "+Math.ceil(t.dead):"",ee("hp").textContent=Math.ceil(t.hp)+" HP",ee("line").firstElementChild.style.width=t.hp+"%",ee("posture").hidden=!Ge.touch||t.ride>=0||!!t.dead||!!t.climb||k.time<0,(t.ride>=0||t.climb)&&(Ge.tilt=0,Ge.prone=!1),t.climb&&(Ge.low=!1),Ge.touch)for(let[P,D]of[["leftPeek",Ge.lean<0],["rightPeek",Ge.lean>0],["prone",!!Ge.prone]])ee(P).setAttribute("aria-pressed",String(D));ee("condition").textContent=[k.time<0?"Descending \xB7 "+Math.ceil(10*-k.time)+" m":"",t.blend>=1?"Snow camo active":t.blend?"Snow camo "+Math.floor(t.blend*100)+"%":"",t.roof>=0?k.roofs[t.roof].crane?"Crane platform":k.roofs[t.roof].tower?"Sniper tower":"Rooftop":"",t.camo?"Camo":"",t.freeze?"Frozen":"",t.armour?"Armour":"",t.rush?"Rush":"",t.prone?"Prone":t.low?"Crouched":"",t.shield?"Shield":"",t.scan?"Tracked":"",t.slow?"Slowed":"",t.ir?"IR \xB7 10s trail":""].filter(Boolean).join("  /  ");let u=k.vehicles.find(P=>P.respawn&&Math.hypot(P.ox-t.x,P.oz-t.z)<10);ee("ride").textContent=o?Zi[o.type]+" \xB7 "+Math.ceil(o.hp)+"/"+o.max+" HP \xB7 "+Math.round(Math.abs(o.speed)*3.6)+" km/h \xB7 "+Math.round((o.yaw*180/Math.PI%360+360)%360)+"\xB0"+(t.air?" \xB7 "+Math.round(t.y-at(t.x,t.z,k.map))+" m":""):u?Zi[u.type]+" returns in "+Math.ceil(u.respawn)+"s":"",ee("optic").hidden=!t.tank||Ge.third&&!Ge.zoom,t.tank&&(ee("sightMode").textContent="BOREAL 90   /   "+(t.aim?"3\xD7":"1\xD7")+"   /   "+String(Math.round((t.yaw*180/Math.PI%360+360)%360)).padStart(3,"0")+"\xB0",ee("breech").textContent=t.reload?"RELOADING":t.cd?"CYCLING":"READY");let d=Ko(k,t),h=!!t.ir&&!t.dead&&!c;ee("world").classList.toggle("thermal",h),ee("hud").classList.toggle("thermal",h);let m=P=>P?" "+Math.ceil(P)+"s":"";ee("skill").textContent=(Ge.touch?"":"B  ")+Jo[t.gun]+(t.gun===1?"":m(t.cool)),ee("infra").textContent=(Ge.touch?"":"I  ")+"IR"+m(t.ir||t.irCool),ee("infra").classList.toggle("live",h),ee("skill").classList.toggle("live",!!(t.rush||t.camo||t.armour||t.climb));let g=Math.ceil((t.blinkAt||0)-k.time);ee("blink").hidden=t.ride>=0||!!t.climb||t.dead||k.time<0,ee("blink").disabled=g>0,ee("blink").textContent=(Ge.touch?"":"J  ")+"Blink"+(g>0?" "+g+"s":""),ee("call").hidden=k.whistle.owner!==_e,ee("call").textContent=Ge.touch?"Whistle":"H  Whistle";let M=k.whistle.owner===-1&&ce(t,k.whistle)<46,f=k.yeti;ee("hunt").hidden=!f&&!M,ee("hunt").style.setProperty("--life",f?f.hp/1.2+"%":"0%"),ee("hunt").textContent=f?f.hp?(f.wake?k.caves[1].name:Ye(f.owner,_e)?"Your Yeti":f.swing?"Dodge now":"Yeti")+" \xB7 "+f.hp+" HP \xB7 "+Math.round(ce(t,f))+" m \xB7 "+Math.ceil(f.life)+"s":"Yeti defeated":M?"\u2605 Secret whistle \xB7 "+Math.round(ce(t,k.whistle))+" m":"",ee("run").textContent=t.napalm?"NAPALM READY":t.streak===3?"NAPALM 3 / 4":t.strike?"STRIKE READY":"STREAK "+t.streak%3+" / 3";let p=Math.ceil(k.dropAt[_e]-k.time),x=k.squad.filter(P=>Ye(P.i,_e));ee("reinforce").hidden=c||t.dead||!!t.climb||k.time<0||!Number.isFinite(p),ee("reinforce").disabled=p>0,ee("reinforce").textContent=(Ge.touch?"":"U  ")+(x.length?"Squad \xD7 "+x.length+" \xB7 "+Math.ceil(x[0].until-k.time)+"s":p>0?"Squad "+p+"s":"Reinforce"),ee("napalm").hidden=c||!t.napalm||t.dead,ee("napalm").textContent=(Ge.touch?"":"N  ")+"Napalm";let y=k.players.find(P=>!Ye(P.i,_e)&&P.air);ee("launch").hidden=t.ride>=0||t.dead||!y&&!t.launcher,ee("launch").textContent=(Ge.touch?"":"5  ")+(t.launcher?"Primary":"Launcher"),ee("blizzard").hidden=c||!t.strike||t.dead,ee("blizzard").textContent=(Ge.touch?"":"V  ")+"Blizzard";let v=Math.ceil(k.reloadAt[_e]-k.time),S=ee("artillery");S.hidden=c||t.dead||k.time<0||!!t.climb||!Number.isFinite(v),S.disabled=v>0,S.textContent=(Ge.touch?"":"X  ")+"Artillery"+(v>0?" "+v+"s":"");let w=k.bombs.find(P=>P.i===_e&&P.sticky),_=k.vehicles[w?.mount],b=c||t.dead||!!t.climb||k.time<0||t.frags==null;ee("frag").hidden=b||t.ride>=0,ee("frag").disabled=!t.frags||k.time<t.throwAt||!!t.shield||!!t.freeze,ee("frag").textContent=(Ge.touch?"":"6  ")+"Grenade \xD7 "+t.frags,ee("plastic").hidden=b||t.ride>=0&&!w,ee("plastic").disabled=w?k.time<w.at||!!_&&t.ride===w.mount:!t.charges||k.time<t.throwAt||!!t.shield||!!t.freeze,ee("plastic").classList.toggle("armed",!!w),ee("plastic").textContent=(Ge.touch?"":"7  ")+(w?_&&t.ride===w.mount?"Exit to trigger":k.time<w.at?"Arming\u2026":"Detonate"+(_?" \xB7 "+(_.type==="heli"?"Heli":_.type==="tank"?"Tank":"Sled"):""):"C4 \xD7 "+t.charges);let I=k.bombs.find(P=>!Ye(P.i,_e)&&(P.sticky?P.mount>=0&&P.mount===t.ride:Math.hypot(ce(P,t),P.y-t.y)<7)),E=Ys(k,t),F=k.barrages.find(P=>P.i===_e),N="",L=!1,R=k.fires.find(P=>!Ye(P.i,_e)&&bs(P,t)),U=k.storms.find(P=>!Ye(P.i,_e)&&ce(t,P)<On)||k.storms.find(P=>!Ye(P.i,_e));if(c)L=!0,N="Move to escape \xB7 "+Math.max(0,4+U.timer).toFixed(1)+"s";else if(I)L=!0,N=I.sticky?"Enemy C4 attached \xB7 Exit now":"Grenade \xB7 Move! "+Math.max(0,I.at-k.time).toFixed(1)+"s";else if(R&&!Pn(k,t)&&!t.air)L=!0,N="Napalm \xB7 Move off the line \xB7 "+(R.start>k.time?(R.start-k.time).toFixed(1)+"s":Math.ceil(R.end-k.time)+"s left");else if(E){L=!Pn(k,t)&&!t.shield&&!t.air;let P=E.shots[0].at-k.time;L&&e>=Fh&&(Fh=e+460,yt(1260,610,.3,.33),yt(840,410,.32,.17)),N="\u26A0 ARTILLERY \xB7 "+(L?"Move "+Math.ceil(qs-ce(t,E))+" m":"In cover")+" \xB7 "+(P>0?P.toFixed(1)+"s":6-E.landed+" left")}else t.air&&(k.players.some(P=>!Ye(P.i,_e)&&P.lock)||k.rockets.some(P=>P.target===_e))?(L=!0,N=(k.rockets.some(P=>P.target===_e)?"Missile inbound":"Enemy locking on")+" \xB7 Land or break sight"):U?(L=ce(U,t)<On&&!Pn(k,t),N="Blizzard \xB7 "+(L?"Move "+Math.ceil(On-ce(U,t))+" m to escape":"Clear")+(U.timer>0?" \xB7 "+U.timer.toFixed(1)+"s":"")):t.launcher?N=y?t.reload?"Reloading launcher":t.lock===1?"Locked \xB7 Fire":t.lock?"Hold fire \xB7 "+Math.floor(t.lock*100)+"%":"Aim at heli \xB7 Hold fire":"No airborne target":k.bear&&ce(k.bear,t)<19&&k.bear.leave>k.time&&t.ride<0?(L=k.bear.target===_e,N="Polar bear \xB7 "+Math.ceil(ce(k.bear,t))+" m \xB7 "+(L&&k.bear.swipe?"Dodge!":"Shoot to scare away")):F?N="Artillery \xB7 "+F.landed+" / 6 impacts":k.storms.length&&(N="Blizzard \xB7 "+(k.storms[0].timer>0?k.storms[0].timer.toFixed(1)+"s":"Impact"));ee("warning").hidden=!N||t.dead,ee("warning").textContent=N,ee("warning").classList.toggle("danger",L);let V=d.roof>=0&&k.time>=0&&!t.dead&&!c,G=ee("ascend");if(G.hidden=!V||t.aim&&t.roof>=0,V&&(G.textContent=(t.roof>=0?"\u2193  ":"\u2191  ")+d.label+(Ge.touch?"":"  \xB7  E")),ee("use").classList.toggle("ready",V),ee("hint").textContent=V||t.dead?"":t.climb?d.label:t.reload?"RELOADING":d.label?(Ge.touch?"Use \xB7 ":"E \xB7 ")+d.label:k.time<1&&!t.aim&&!Ge.touch?"K view \xB7 L prone \xB7 E use \xB7 P manual":"",ee("ammo").textContent=r.name+"  /  "+t.clips[s]+" \xB7 "+r.cap,ee("order").hidden=t.tank,ee("order").textContent=(Ge.touch?"":"Q  ")+Js[t.trap]+" \xD7 "+t.kit,ee("deviceHint").textContent=t.tank?"BOREAL 90 \xB7 MAIN GUN":["58 DMG + SLOW \xB7 3.6 M","REVEAL \xB7 9 M / 9 S","FREEZE \xB7 3 S","FALSE RADAR PING","RIG CLOSED DOOR"][t.trap],rt&&zh(an,rt,e),Ge.touch){for(let[P,D]of[["scope",t.aim],["dash",Ge.dash],["duck",t.low]])ee(P).setAttribute("aria-pressed",String(D));ee("use").textContent=o?"Exit":d.door>=0?"Door":V?t.roof>=0?"Down":"Climb":a?"Ride":"Use"}!c&&e-Oh>80&&(Iy(t,n),Oh=e)}function sp(i){if(requestAnimationFrame(sp),!kn)return;let e=qe((i-Zl)/1e3,0,.1);if(Zl=i,ln&&ti){Xn&&(Xn.gain.value=0);return}if(!ln){if(!rt.connected)return;let n=i-Bh;if(_e&&n>3e3&&!Ti&&k.win<0&&wi("Waiting for the host\u2026"),!rt.modern&&n>25e3){rt.reset();return}if(!_e&&Ti)return}let t=Gn.read();if(_e){if(i>Vs&&!rt.busy&&(rt.send({type:"input",round:ei,c:t}),Gn.spend(),Vs=i+33),Ti)return}else{No+=e,ui[0]=t;for(let n=1;n<ui.length;n++)i-Kl[n]>550&&(ui[n]={yaw:k.players[n].yaw,pitch:k.players[n].pitch});for(;No>=1/60&&k.win<0;)if(ln&&(ui[1]=wu(k)),Su(k,1/60,ui),No-=1/60,Gn.spend(),rt)for(let n=1;n<ui.length;n++)for(let s of Qd)ui[n][s]=!1;rt&&!k.ending&&(k.win>=0||i>Vs&&!rt.busy)&&(rt.send({type:"state",round:ei,...ep()})&&(kh=k.id),Vs=i+(Si.length>2?66:45))}Py(e,i),Hs.draw(k,_e,Ge,e),k.win>=0&&(k.ending=(k.ending||0)+e)>1.48&&Ry()}requestAnimationFrame(sp);})();
