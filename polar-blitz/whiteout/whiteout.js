(()=>{function lu(){let i=1;return(e,t,n,s,r,o,a,c,l=32)=>{let u=e.position.x,d=e.position.y,h=e.position.z,m=Math.sin(t),x=Math.cos(t),y=Math.cos(n),f=Math.sin(n),p=-s*y*m+r*x,_=o-s*f,w=s*y*x+r*m,S=1;if(!a(u+p,d+_,h+w)){let b=0,v=1;for(let g=0;g<7;g++){let M=(b+v)/2;a(u+p*M,d+_*M,h+w*M)?b=M:v=M}S=b}return i=Math.min(S,i+Math.max(c,0)*2.8),i*s<Math.min(s*.68,s>9?7:4.25)?!1:(e.position.set(u+p*i,d+_*i,h+w*i),e.lookAt(u+l*m*y,d+l*f,h-l*x*y),!0)}}function cu(i,e,t,n){let s=document.getElementById("perspective"),r=e+"-view",o;try{o=localStorage.getItem(r)}catch{}i.third=o?o==="third":e==="polar";function a(){s.textContent=i.third?"3P":"1P",s.title="Switch to "+(i.third?"first":"third")+" person (K)",s.setAttribute("aria-label",s.title)}function c(){if(t()){i.third=!i.third;try{localStorage.setItem(r,i.third?"third":"first")}catch{}a(),n(i.third?"Third person \xB7 Aim for first person":"First person")}}a(),s.onclick=c,addEventListener("keydown",l=>{l.code==="KeyK"&&!l.repeat&&c()})}var hu=[-40,-46,-38],Mp=[24,22,26];function bp(i){let e=[];for(let t of[1,-1])e.push({x:t*hu[i],z:128*t,d:Mp[i],w:14,j:t,name:["Blue Hollow","Freight Cut","Wolf Hollow"][i]}),e.push({x:73*t,z:[52,55,50][i]*t,d:[17,20,19][i],w:12,j:t,name:["Signal Gap","Salt Grotto","Fox Den"][i]});return e}function In(i,e,t=0){let n=Math.abs(e);if(n<=96||n>=160)return 0;let s=i*Math.sign(e),r=(n-96)*Math.PI/64,o=Math.sin(r),a=t===2?18*Math.sin(r*2):t===1?-10:3,c=(u,d)=>Math.max(0,1-Math.abs(s-a-u)/d);return Math.max(0,Math.min(1,(Math.abs(s-hu[t])-10)/15))*o*o*((t===2?23:t===1?19:21)*c(45,36)+(t===1?13:11)*c(-64,27)-4*c(0,22)+1.7*Math.sin(.21*s+2*r)*Math.cos(3*r))}var Jn=["Kestrel Relay","Drift Terminal","Ghost Pass"],uc=["Daybreak \u2022 Satellite array and a central transmitter hall","Blue hour \u2022 Freight cranes, stacked containers and loading bays","Overcast \u2022 Timber cabins, rock cuts and a forest road"];function ut(i,e,t=0){let n=e*Math.sign(i);return Math.abs(Math.abs(i)-48)<=5.1&&n>=37&&n<=65?Math.min(5,(65-n)*5/18):In(i,e,t)}var Sp={sled:100,heli:320,tank:480},uu={sled:30,heli:45,tank:60},$i={sled:"Snowmobile",heli:"Helicopter",tank:"Tank"};function Zo(i){let e=[],t=[],n=[],s=[],r=[],o=[],a=[],c=[],l=(f,p,_,w,S,b,v=0)=>e.push({x:f,z:p,w:_/2,d:w/2,h:S,k:b,base:v}),u=(f,p,_,w,S,b)=>{for(let v of[1,-1])l(f*v,p*v,_,w,S,b)},d=(f,p,_=6,w=2.6,S=2.7)=>u(f,p,_,w,S,"freight"),h=(f,p,_=6,w=1,S=1.06)=>u(f,p,_,w,S,"barrier"),m=(f,p,_=11,w=9,S=5.8,b=["lab","shed","lodge"][i])=>u(f,p,_,w,S,b),x=f=>f.forEach(([p,_])=>u(p,_,2,2,10,"pine"));for(let f of[1,-1]){let p=(_,w,...S)=>l(f*_,f*w,...S);for(let[_,w,S]of[["sled",-7,177],["heli",12,176]])n.push({x:f*w,z:f*S,y:0,yaw:f===1?0:Math.PI,type:_,driver:-1,hp:100,respawn:0,speed:0,ox:f*w,oz:f*S}),o.push({x:f*w,z:f*S,type:_});for(let[_,w]of[[-42,175],[43,145],[-49,119],[14,86],[-36,61],[31,25],[72,4],[-20,17]])r.push({x:f*_,z:f*w,cool:0});for(let[_,w]of[[-27,43],[28,89],[-24,172]]){let S=(v,g,...M)=>p(_+v,w+g,...M),b=c.length;s.push({x:_*f,z:w*f,type:"bunker"}),c.push({x:_*f,z:w*f,j:f,h:4.49,lx:(_-8.2)*f,lz:w*f});for(let v of[-4.5,4.5])S(v,-5,5,.7,4,"wall");S(0,-5,4,.7,1.08,"barrier"),S(0,-5,4,.7,4,"lintel",2.3),S(-6.65,0,.7,10,4,"wall"),S(6.65,-3,.7,4,4,"wall"),S(6.65,4,.7,2,4,"wall"),S(-4,5,6,.7,4,"wall"),S(5,5,4,.7,4,"wall"),S(-4,1,2,2,2,"case");for(let[v,g,M,E]of[[1,5,2,.34],[6.65,1,.34,2]])S(v,g,M*2,E*2,4,"lintel",3),a.push({x:(_+v)*f,z:(w+g)*f,w:M,d:E,h:3,base:0,k:"door",roof:b,open:!1});t.push({x:_*f,z:w*f,w:7.25,d:5.3,h:4.4,base:4,k:"roof"});for(let v of[-3.35,3.35])t.push({x:(_+v)*f,z:(w-4.85)*f,w:3.32,d:.25,base:4.4,h:5.42,k:"parapet",roof:b});t.push({x:(_+3.9)*f,z:(w+2)*f,w:1.3,d:1.1,base:4.4,h:6.28,k:"case",roof:b})}s.push({x:48*f,z:39*f,type:"deck"}),p(48,37,10.4,.55,5.96,"rail"),p(44.5,40,2,3,7.1,"case",5),p(51.3,45,2,2,7.1,"case",5);for(let _ of[43,53]){p(_,42,.56,10,5.97,"rail");for(let w=0;w<9;w++)p(_,48+w*2,.56,2,5-(w+.5)*5/9+1.1,"rail")}}m(31,177,14,12,7),m(-60,180,11,12,7),m(64,168,10,12,7,i===0?"radar":i===1?"shed":"lodge"),d(1,163,11,3);for(let f of[1,-1])l(0,163*f,24,2.9,5.4,"lintel",2.62);h(-10,166),d(18,159,3,8),d(-55,163,7),d(-12,89,10),h(-45,90,8),h(60,87,10),x([[-38,188],[47,182],[73,188],[-76,168],[-36,154],[55,155],[-65,94],[80,92],[9,103],[-29,115],[25,136],[-72,144],[70,111],[-78,128],[57,137],[-56,132]]);for(let[f,p,_,w,S]of[[-36,107,6,6,5],[31,111,7,8,6],[71,132,7,11,5],[-61,149,7,8,5],[-15,138,5,9,4],[14,122,4,7,4],[48,151,5,5,3],[-45,124,3,3,2.4]])u(f,p,_,w,S,"rock");if(i===2&&x([[-14,116],[34,126],[65,131],[30,145],[42,135],[-62,117],[-27,129],[-16,153],[78,117],[-42,145],[8,142],[26,103],[69,146],[-77,105],[-30,145]]),i===1&&(d(-5,109,9),d(18,144,8),d(6,128,3,9),d(-30,93),u(-64,165,3,4,12,"crane")),i===0&&(m(-59,85,11,10,7,"radar"),d(-12,144,9),h(6,116,7)),m(-20,70,11,10,6),m(30,69,12,10,6),d(1,55,11,3),h(-10,56,6),d(20,50,3,10),d(-43,52,6),m(65,47,11,14,7),m(-58,63,13,9),h(63,31,9),d(-71,48,9),h(32,43,6),d(-12,34,3,7),x([[-37,73],[40,80],[63,71],[-76,69],[78,39],[-56,43],[36,52],[-41,34],[75,15],[-65,28]]),i===0)m(19,26,14,12,8,"radar"),m(-10,18,9,12,5),m(-66,16,12,12,7,"radar"),m(57,7,9,18,5),d(3,34,3,12),d(37,11,5,10),h(-21,7),h(7,16,3,7),d(-34,23,5,3),d(68,22,8),d(78,0,3,12),u(10,0,2,10,6,"wall"),u(4,6,4,2,2,"case"),t.push({x:0,z:0,w:11.3,d:5.6,h:6.4,base:6,k:"roof"}),x([[31,34],[-38,5],[-15,25],[61,20],[-75,10]]);else if(i===1){m(9,30,13,9,7),m(-65,10,12,15,8);for(let f of[[-15,22,11,3,5.4],[-7,14,3,12],[1,21,3,10],[10,14,11,3],[20,5,3,13,5.4],[10,3,3,12],[-32,16,3,13],[36,27,3,11,5.4],[61,21,11,3],[57,10,3,11],[75,27,3,13],[74,8,11,3],[34,4,4,9]])d(...f);for(let f of[[-14,6],[5,8],[-37,28],[28,15],[-53,23]])h(...f);u(40,0,3,4,12,"crane")}else{for(let f of[[12,29],[27,11],[-17,11],[64,11],[-63,33],[-38,17]])m(...f);for(let f of[[-23,24,5,10,4],[5,6,6,7,4.6],[35,32,6,9,6],[59,25,8,7,4],[79,19,7,14,5],[10,17,4,4,3],[-35,7,7,6,4],[-12,24,6,5,4]])u(...f,"rock");x([[0,27],[3,23],[-6,29],[16,5],[33,22],[39,12],[-29,6],[23,35],[68,26],[57,5],[79,7],[-41,24],[-41,15],[-16,3],[-7,16],[28,26],[-56,15],[-71,15],[-70,10]])}for(let f of[1,-1]){let p=-14*f,_=180*f;n.push({x:p,z:_,y:0,yaw:f===1?0:Math.PI,type:"tank",driver:-1,respawn:0,speed:0,ox:p,oz:_}),o.push({x:p,z:_,type:"tank"})}for(let f of n)f.max=Sp[f.type],f.hp=f.max;for(let f of[1,-1]){let p=(i===2?13:12)*f,_=(i===2?69:70)*f,w=14.5,S=c.length;c.push({x:p,z:_,h:w,j:f,tower:!0,lx:p-8.2*f,lz:_,rx:p+8.2*f}),s.push({x:p,z:_,type:"tower"}),t.push({x:p,z:_,w:7.25,d:5.3,h:w-.09,base:w-.6,k:"roof"});for(let b of[-1,1]){t.push({x:p,z:_+b*4.95,w:7.14,d:.24,h:w+1,base:w-.15,k:"parapet",roof:S});for(let v of[-1,1])l(p+b*6,_+v*4,.74,.74,w-.6,"pylon"),t.push({x:p+b*6.92,z:_+v*3.1,w:.22,d:1.78,h:w+1,base:w-.1,k:"parapet",roof:S})}t.push({x:p+3*f,z:_+1.9*f,w:1.36,d:1,h:w+2.13,base:w-.1,k:"case",roof:S})}for(let{x:f,z:p}of e.filter(_=>_.k==="crane")){let w=c.length;c.push({x:f,z:p,h:14.15,j:1,crane:!0,lx:f,lz:p+4.4,rx:f,rz:p-4.4}),t.push({x:f,z:p,w:3.65,d:3.65,base:14.15-.52,h:14.15-.09,k:"roof"});for(let S of[-1,1]){t.push({x:f+S*3.52,z:p,w:.13,d:3.6,base:14.15-.1,h:14.15+.92,k:"parapet",roof:w});for(let b of[-1,1])t.push({x:f+b*2.35,z:p+S*3.52,w:1.25,d:.13,base:14.15-.1,h:14.15+.92,k:"parapet",roof:w})}}let y=bp(i);for(let f of y)e=e.filter(p=>Math.abs(p.x-f.x)>f.w+p.w+1||Math.abs(p.z-f.z)>f.d+p.d+5),r=r.filter(p=>Math.abs(p.x-f.x)>f.w+1||Math.abs(p.z-f.z)>f.d+2),r.push({x:f.x+7*f.j,z:f.z,cool:0});for(let f of e){let p=In(f.x,f.z,i);p&&(f.h+=p,f.base=p-3,f.slope=!0)}for(let f of r)f.y=ut(f.x,f.z,i);for(let f of y){let p=(_,w,S,b)=>l(f.x+_*(f.w+w)/2,f.z+S,f.w-w,2*b,7,"cliff",-3);p(-f.j,5.8,0,f.d),p(f.j,9.5,0,5);for(let _ of[-1,1])p(f.j,5.8,_*(f.d+5)/2,(f.d-5)/2),l(f.x+_*4.25,f.z+_*f.d*.48,3.1,4,2.75,"spire");for(let _=0;_<8;_++){let w=(_+.5)/4-1;t.push({x:f.x,z:f.z+w*f.d,w:f.w,d:f.d/8,h:9+15*(1-Math.abs(w)),k:"vault",base:6})}}return{map:i,caves:y,walls:e,ceilings:t,vehicles:n,posts:s,med:r,pads:o,doors:a,roofs:c,solid:e.concat(t,a)}}function $t(i,e,t,n=.45,s=!1){return Math.abs(e)>88-n||Math.abs(t)>200-n||!s&&i.doors.some(r=>!r.open&&Math.abs(r.x-e)<r.w+n&&Math.abs(r.z-t)<r.d+n)||i.walls.some(r=>r.k!=="lintel"&&Math.abs(r.x-e)<r.w+n&&Math.abs(r.z-t)<r.d+n)}var le=(i,e)=>Math.hypot(i.x-e.x,i.z-e.z),Xt=(i,e)=>Math.atan2(e.x-i.x,i.z-e.z),Ye=(i,e,t)=>Math.min(t,Math.max(e,i)),Pn=i=>Math.atan2(Math.sin(i),Math.cos(i));function ji(i,e,t,n,s,r,o,a=260,c=0,l=null){let u=null,d=a;for(let h of i.solid){if(h.open)continue;let m=h.x-e,x=h.z-n,y=h.w+c,f=h.d+c;if(Math.abs(m)>Math.abs(s)*d+y||Math.abs(x)>Math.abs(o)*d+f)continue;let p=0,_=d;if(s){let w=(m-y)/s,S=(m+y)/s;p=Math.max(p,Math.min(w,S)),_=Math.min(_,Math.max(w,S))}if(!(p>_)){if(o){let w=(x-f)/o,S=(x+f)/o;p=Math.max(p,Math.min(w,S)),_=Math.min(_,Math.max(w,S))}if(!(p>_)){if(r){let w=(h.base-t)/r,S=(h.h-t)/r;p=Math.max(p,Math.min(w,S)),_=Math.min(_,Math.max(w,S))}else if(t<h.base||t>h.h)continue;p<=_&&(d=p,u=h)}}}if(t+Math.min(0,d*r)<25){for(let h=0;h<d;h+=.75)if(t+h*r<In(e+h*s,n+h*o,i.map)-.001){let m=Math.max(0,h-1),x=h;for(let y=0;y<6;y++){let f=(m+x)*.5;t+r*f<In(e+f*s,n+f*o,i.map)?x=f:m=f}d=x,u=null;break}}if(r<0||t<5)for(let h of[-1,1]){let m=(5-t)/r;m>0&&m<d&&Math.abs(e+s*m-48*h)<5.1&&h*(n+o*m)>=37&&h*(n+o*m)<=47&&(d=m,u=null),m=(5*(65-h*n)-18*t)/(18*r+5*h*o),m>0&&m<d&&Math.abs(e+s*m-48*h)<5.1&&h*(n+o*m)>=47&&h*(n+o*m)<=65&&(d=m,u=null)}if(l&&d<a){let h=e+s*d,m=t+r*d,x=n+o*d;if(u){let y=u,f=Math.abs(Math.abs(h-y.x)-y.w),p=Math.abs(Math.abs(x-y.z)-y.d),w=Math.min(Math.abs(m-y.h),Math.abs(m-y.base))<Math.min(f,p)?"y":f<p?"x":"z";l.face=w==="x"?Math.sign(h-y.x):w==="y"?m>=(y.base+y.h)/2?2:-2:3*Math.sign(x-y.z),l.kind=l.face===2?"snow":y.k}else l.kind="snow",l.face=2}return d}function Dt(i,e,t,n,s,r=0){let o=le(e,t)||.001;return ji(i,e.x,n,e.z,(t.x-e.x)/o,(s-n)/o,(t.z-e.z)/o,o,r)>=o-.01}var hc=new WeakMap;function Qi(i,e,t){let n=y=>{let f=y.x-e.x,p=y.z-e.z;for(let _ of i.walls){if(_.k==="lintel")continue;let w=_.w+.45,S=_.d+.45,b=_.x-e.x,v=_.z-e.z;if(!(Math.abs(b)>w+Math.abs(f)||Math.abs(v)>S+Math.abs(p))&&Math.abs(b-f*.5)<=w+Math.abs(f*.5)&&Math.abs(v-p*.5)<=S+Math.abs(p*.5)&&Math.abs(b*p-v*f)<w*Math.abs(p)+S*Math.abs(f))return!1}return!0};if(n(t))return Xt(e,t);let s=177,r=s*401,o=y=>y%s-88,a=y=>Math.floor(y/s)-200;if(!hc.has(i)){let y=new Uint8Array(r);y.fill(1);for(let f=0;f<r;f++)(Math.abs(o(f))===88||Math.abs(a(f))===200)&&(y[f]=0);for(let f of i.walls)if(f.k!=="lintel")for(let p=Math.ceil(f.z-f.d-.49);p<=f.z+f.d+.49;p++)for(let _=Math.ceil(f.x-f.w-.49);_<=f.x+f.w+.49;_++)y[(p+200)*s+_+88]=0;hc.set(i,{free:y,prev:new Int32Array(r),q:new Int32Array(r)})}let{free:c,prev:l,q:u}=hc.get(i),d=Math.round(e.x)+88+(Math.round(e.z)+200)*s,h=1,m=d,x=1/0;u[0]=d,l.fill(-1),l[d]=d;for(let y=0;y<h;y++){let f=u[y],p=(o(f)-t.x)**2+(a(f)-t.z)**2;if(p<x&&(x=p,m=f,x<1))break;for(let _=0;_<4;_++){let w=f+(_===0?1:_===1?-1:_===2?s:-s);c[w]&&l[w]===-1&&(l[w]=f,u[h++]=w)}}for(;m!==d;){let y={x:o(m),z:a(m)};if(l[m]===d||le(e,y)<24&&n(y))return Xt(e,y);m=l[m]}return Xt(e,t)}var Ze=(i,e)=>(i&1)===(e&1),Jo=i=>i%2?-1:1,$s=i=>(i%2?"Ember":"Frost")+" "+(1+(i>>1)),Ts=(i,e)=>i.hold?Math.floor(i.clock[e%2]+1e-7):i.players.reduce((t,n)=>t+(Ze(e,n.i)?n.score:0),0),Ln={x:0,z:0,r:13};function fu(i,e){if(!i.hold||i.win>=0)return;let t=0;for(let n of i.players)!n.off&&!n.dead&&!n.shield&&!n.climb&&n.ride<0&&n.y<3&&le(n,Ln)<=Ln.r&&(t|=1<<n.i%2);if(i.control=t,t===1||t===2){let n=t-1;i.clock[n]=Math.min(60,i.clock[n]+e),i.clock[n]>=60-1e-7&&(i.clock[n]=60,i.win=n)}}function Sn(i,e,t=!1,n=!1){let s,r=1/0;for(let o of i.players)if(!Ze(e.i,o.i)){let a=le(e,o)+(o.off?5e3:o.dead?3e3:o.shield?2e3:0)+(n&&!o.air?1300:0);t&&(a+=310*Math.abs(Pn(Xt(e,o)-e.yaw))),a<r&&(r=a,s=o)}return s}var fc=i=>i.crane?"crane":i.tower?"sniper tower":"bunker";function Ko(i,e,t,n=!1){let s=i.roofs[t];if(!s)return null;let r=e.roof>=0,o=e.x-s.x,a=e.z-s.z,c=s.crane?1.5:7,l=s.crane?2:5.35,u=Math.hypot(Math.max(0,Math.abs(o)-c),Math.max(0,Math.abs(a)-l)),d=e.gun===1?12:6;if(r?e.roof!==t:u>d||!s.crane&&!s.tower&&Math.abs(o)<7&&Math.abs(a)<5.32)return null;let h=[];function m(x,y,f,p,_=!1){let w={n:t,down:r,x:s.x+x,z:s.z+y,tx:s.x+f,tz:s.z+p,rope:n||!_,gap:u},S=le(e,w);!r&&S>d+3||(w.cost=S-(_?2.5:0),h.push(w))}for(let x of[-1,1])if(s.crane){m(0,x*4.4,0,x*2.45,!0);let y=Ye(o,-2.64,2.64);m(y,x*4.4,y,x*2.35)}else if((s.tower||x===-s.j)&&m(x*8.2,0,x*5.65,0,!0),!r||n){for(let y of[Ye(a,-3.5,3.5),0,-2.6,2.6])m(x*8.25,y,x*5.85,y);for(let y of[Ye(o,-5.6,5.6),0,-3,3])m(y,x*6.45,y,x*3.6)}h.sort((x,y)=>x.cost-y.cost);for(let x of h)if(!$t(i,x.x,x.z,.48)&&!(!r&&!Dt(i,e,x,e.y+1,ut(x.x,x.z,i.map)+1,.33))&&!i.ceilings.some(y=>y.roof===t&&Math.abs(x.tx-y.x)<y.w+.46&&Math.abs(x.tz-y.z)<y.d+.46))return x;return null}function dc(i,e,t=!1){if(e.ride>=0||e.dead||e.climb)return null;if(e.roof>=0)return Ko(i,e,e.roof,t);let n=null;for(let s=0;s<i.roofs.length;s++){if(le(i.roofs[s],e)>22)continue;let r=Ko(i,e,s,t);r&&(!n||r.gap<n.gap)&&(n=r)}return n}function $o(i,e){if(!e)return!1;let t=e.rope;return i.climb={...e,elapsed:0,duration:t?.98:1.55,ox:i.x,oz:i.z,oy:i.y},i.low=i.prone=!1,i.lean=0,i.aim=!1,i.shield=0,i.blend=0,!0}function pc(i,e,t){let n=e.climb,s=i.roofs[n.n];n.elapsed+=t;let r=Math.min(1,n.elapsed/n.duration),o=n.down?1-r:r,a=(h,m,x)=>h+(m-h)*Ye(x,0,1),c=ut(n.x,n.z,i.map),l=o/.24,u=(o-.79)/.21;e.x=a(a(n.down?n.x:n.ox,n.x,l),n.down?n.ox:n.tx,u),e.z=a(a(n.down?n.z:n.oz,n.z,l),n.down?n.oz:n.tz,u);let d=s.h+(n.rope?1.07:.15);e.y=a(a(a(n.down?c:n.oy,c,l),d,(o-.24)/.55),s.h,u),r>=1&&(e.roof=n.down?-1:n.n,e.climb=null,e.y=n.down?c:s.h)}var du=75,wp=3.2,Tp=.46,js=16,mc=[[0,0],[-6,-3],[5,4],[0,-7],[-4,6],[7,-2]];function As(i){return Number.isFinite(i?.x)&&Number.isFinite(i?.z)&&Math.abs(i.x)<=88&&Math.abs(i.z)<=200}function pu(i,e){return{x:Math.round(Ye(i,0,1)*176-88),z:Math.round(Ye(e,0,1)*400-200)}}function mu(i,e,t){let n=mc.map(([s,r],o)=>{let a=Ye(t.x+s,-88,88),c=Ye(t.z+r,-200,200),l=ut(a,c,i.map);for(let u of i.solid)!u.open&&u.k!=="pine"&&Math.abs(u.x-a)<=u.w&&Math.abs(u.z-c)<=u.d&&(l=Math.max(l,u.h));return{x:a,z:c,y:l,at:i.time+wp+o*Tp}});return{i:e,x:t.x,z:t.z,shots:n,landed:0}}function Qs(i,e){return i.barrages.find(t=>t.i%2!==e.i%2&&le(e,t)<js)}var Ap=(i,e=!1)=>Ye(.285-i*.0045,.06,.26)*(e?.72:1);function Ep(i,e,t){let n=le(e,t);if(n>52)return e.wing=null,t;if(!e.slot)return n>22?t:null;if(!e.wing||le(e.wing.origin,t)>11||e.wing.id!==t.i){let s=Xt(i.players[e.i],t),r=e.slot===1?-1:1,o=Math.cos(s)*r,a=Math.sin(s)*r;e.wing=null;for(let c of[17,12,21,8])for(let l of[4,11,-6]){let u={x:t.x+o*c+a*l*r,z:t.z+a*c-o*l*r};if($t(i,u.x,u.z,.85))continue;let d=Dt(i,u,t,ut(u.x,u.z,i.map)+1.4,t.y+1.2);if((!e.wing||d)&&(e.wing={...u,id:t.i,origin:{x:t.x,z:t.z}}),d)return e.wing}}return e.wing&&le(e,e.wing)>2?e.wing:null}var gu=new WeakMap,Es=(i,e)=>Math.abs(e.x-i.x)<=17&&Math.abs(e.z-i.z)<=5,Cp=(i,e)=>!$t(i,e.x,e.z,1.15)&&!i.ceilings.some(t=>Math.abs(t.x-e.x)<t.w+1&&Math.abs(t.z-e.z)<t.d+1)&&!i.vehicles.some(t=>!t.respawn&&le(t,e)<4)&&!i.players.some(t=>le(t,e)<(t.i===e.i?3:10))&&!i.fires.some(t=>Es(t,e));function Rp(i,e,t){let n=[];for(let s=0;s<3;s++){let r=!1;e:for(let o of[6,11,15,20,26,33,42])for(let a=0;a<24;a++){let c=s*2.094+a*.262,l=t.x+o*Math.cos(c),u=t.z+o*Math.sin(c);if(!(!Cp(i,{x:l,z:u,i:e})||n.some(d=>le(d,{x:l,z:u})<5))){n.push({i:e,slot:s,x:l,z:u,y:ut(l,u,i.map)+27+3*s,hp:65,until:i.time+65,yaw:e?Math.PI:0,air:!0,walk:0,hit:0,next:0,think:0}),r=!0;break e}}if(!r)return[]}return n}function xu(i,e,t,n){let s=e.i;if(As(t.drop)&&i.dropAt[s]<=i.time){let r=Rp(i,s,t.drop);if(r.length!==3){n(i,"message",s,{text:"No clear drop zone \xB7 Choose open snow"});return}for(let o of i.players)Ze(o.i,s)&&(i.dropAt[o.i]=i.time+90);i.squad.push(...r),n(i,"drop",s,{x:t.drop.x,z:t.drop.z})}if(As(t.burn)&&e.napalm){if(i.fires.some(a=>Ze(s,a.i))){n(i,"message",s,{text:"Team napalm already active \xB7 Charge saved"});return}e.napalm=!1;let r=Ye(t.burn.x,-71,71),o=Ye(t.burn.z,-195,195);i.fires.push({x:r,z:o,i:s,start:i.time+2.4,end:i.time+11.4,next:i.time+2.4,lit:!1}),n(i,"napalm",s,{x:r,z:o})}}function es(i,e,t,n){e.hp<=0||(e.hp=Math.max(0,e.hp-t),e.hit=.22,n(i,"trooper",e.i,{x:e.x,y:e.y+1,z:e.z,down:!e.hp}))}function yu(i,e,{log:t,damage:n,eye:s,concealed:r,whiteout:o,sheltered:a,destroy:c}){i.fires=i.fires.filter(l=>{if(i.time>=l.end)return!1;if(i.time<l.next)return!0;if(!l.lit){l.lit=!0;for(let d of[-12,0,12])t(i,"burst",l.i,{x:l.x+d,y:ut(l.x+d,l.z,i.map),z:l.z})}l.next+=.5;let u=d=>Es(l,d)&&Math.abs(d.y-ut(d.x,d.z,i.map))<2.7&&!a(i,d);for(let d of i.players)!Ze(d.i,l.i)&&u(d)&&n(i,d.i,18,l.i,"Napalm");for(let d of i.squad)!Ze(d.i,l.i)&&u(d)&&es(i,d,18,t);for(let d of i.vehicles)!d.respawn&&d.driver<0&&u(d)&&(d.hp=Math.max(0,d.hp-18),d.hp||c(i,d,l.i));return!0});for(let l of i.squad){if(l.until<=i.time||!l.hp)continue;let u=Sn(i,l);if(l.hit=Math.max(0,l.hit-e),l.air){let h=ut(l.x,l.z,i.map);l.y=Math.max(h,l.y-6.5*e),l.y===h&&(l.air=!1,l.next=i.time+.65+.3*l.slot);continue}if(i.time>=l.think){l.think=i.time+.26+l.slot*.035;let h=o(i,l),m=p=>!h&&le(l,p)<65&&Dt(i,l,p,l.y+1.5,p===u?s(p)-.18:p.y+.96),x=i.players.filter(p=>!Ze(p.i,l.i)&&!p.dead&&!p.off&&!p.shield&&!r(l,p)&&!h&&le(l,p)<55&&Dt(i,l,p,l.y+1.5,s(p)-.18)).sort((p,_)=>le(l,p)-le(l,_)),y=!!x.length;y&&(u=x[0]);let f=i.squad.find(p=>!Ze(p.i,l.i)&&p.hp>0&&m(p));if(gu.set(l,y?u:f),l.dir=null,!h&&!u.dead&&!u.off&&!r(l,u)){let p=Ep(i,l,u);!p&&!y&&le(l,u)>3&&(p=u),p&&(l.dir=Qi(i,l,p))}}let d=gu.get(l);if(d&&i.players[d.i]===d&&(u=d),d&&d.hp&&!d.dead&&!d.shield&&(l.yaw=Xt(l,d),l.next<=i.time)){l.next=i.time+1.12+Math.random()*.82;let h=d===u?s(d)-.22:d.y+1;if(o(i,l)||d===u&&r(l,u)||!Dt(i,l,d,l.y+1.46,h))continue;let m=Math.random()<Ap(le(l,d),l.dir!=null);t(i,"squadFire",l.i,{x:l.x,y:l.y+1.46,z:l.z,X:d.x+(m?0:1.55*Math.cos(l.yaw)),Y:h+(m?0:.36),Z:d.z+(m?0:1.55*Math.sin(l.yaw))}),m&&(d===u?n(i,d.i,5,l.i,"Reinforcements",l):es(i,d,12,t))}if(l.dir!=null){d||(l.yaw+=Ye(Pn(l.dir-l.yaw),-e*8,e*8));let h=e*(7.2+l.slot*.4),m=Math.sin(l.dir)*h,x=-Math.cos(l.dir)*h;for(let y of i.squad)y!==l&&le(y,l)<1.4&&(m+=(l.x-y.x)*e*2,x+=(l.z-y.z)*e*2);$t(i,l.x+m,l.z,.4)||(l.x+=m),$t(i,l.x,l.z+x,.4)||(l.z+=x),l.y=ut(l.x,l.z,i.map),l.walk+=e*10}}i.squad=i.squad.filter(l=>l.hp>0&&l.until>i.time)}function _u({i,slot:e,x:t,y:n,z:s,yaw:r,air:o,hp:a,walk:c,hit:l,until:u}){return{i,slot:e,x:t,y:n,z:s,yaw:r,air:o,hp:a,walk:c,hit:l,until:u}}function Mu(i,e){let t=Math.sin(e.yaw),n=Math.cos(e.yaw);i.x=e.x+n*i.u-t*i.w,i.z=e.z+n*i.w+t*i.u,i.y=e.y+i.h}function Ip(i,e,t){for(let[n,s]of i.vehicles.entries()){if(s.respawn||le(e,s)>4)continue;let r=s.type==="tank",o=s.type==="heli",a=Math.sin(s.yaw),c=Math.cos(s.yaw),l=e.x-s.x,u=e.z-s.z,d=c*l+a*u,h=c*u-a*l,m=e.y-s.y,x=r?2.05:o?1.38:.72,y=r?3.05:o?2.53:1.54,f=r?2.68:o?2.86:1.37;if(!(Math.abs(d)>x||Math.abs(h)>y||m>f||m<0))return e.sticky?(Math.abs(d)/x>Math.abs(h)/y?d=(Math.sign(d)||1)*(r?2.22:x):h=(Math.sign(h)||1)*(r?h>0?2.9:3.1:y),Object.assign(e,{u:d,w:h,h:Ye(m,.52,r?1.26:o?1.7:.83),mount:n,rest:!0}),Mu(e,s),t(i,"message",e.i,{text:"C4 attached \xB7 "+$i[s.type]+" \xB7 Tap Detonate"}),!0):(e.at=i.time,!0)}return!1}function bu(i,e,t,n,s){let r=i.bombs.find(d=>d.sticky&&d.i===e.i);if(t.plastic&&r){i.time>=r.at&&!(e.ride>=0&&e.ride===r.mount)&&(r.trigger=!0);return}if(e.ride>=0||i.time<e.throwAt||e.shield||e.freeze)return;let o=!!t.plastic;if(o?!e.charges:!e.frags)return;o?e.charges--:e.frags--;let a=o?13:20,c=Ye(e.pitch+(o?.1:.085),-1.35,1.49),l=a*Math.cos(c),u={i:e.i,sticky:o,x:e.x,y:n(e)-.18,z:e.z,vx:Math.sin(e.yaw)*l,vz:-Math.cos(e.yaw)*l,vy:a*Math.sin(c),at:i.time+(o?.45:1.8),mount:-1,rest:!1};e.throwAt=i.time+.66,e.cd=Math.max(e.cd,.38),e.camo=e.blend=0,e.last=i.time,i.bombs.push(u),s(i,"toss",e.i,{x:e.x,y:u.y,z:e.z,sticky:o})}function Pp(i,e,t,n){e.vy-=16*t;let s=Math.hypot(e.vx,e.vy,e.vz),r=s*t;if(!s)return;let o=e.vx/s,a=e.vy/s,c=e.vz/s,l={},u=ji(i,e.x,e.y,e.z,o,a,c,r,.085,l),d=u<r?Math.max(0,u-.025):u;e.x+=d*o,e.y+=d*a,e.z+=d*c;let h=ut(e.x,e.z,i.map)+.115;if(!Ip(i,e,n)){if(!e.sticky)for(let m of i.players)m.i%2!==e.i%2&&!m.dead&&m.ride<0&&le(e,m)<.62&&e.y>m.y&&e.y<m.y+(m.low?1.1:2)&&(e.at=i.time);if(e.y<=h||u<r||Math.abs(e.x)>=88||Math.abs(e.z)>=200){let m=Math.abs(l.face)||2;if(e.y<=h&&(e.y=h,m=2),Math.abs(e.x)>=88||Math.abs(e.z)>=200||e.sticky||s<4||e.bounced){e.rest=!0;return}e.bounced=!0,e.vx*=m===1?-.26:.31,e.vz*=m===3?-.26:.31,e.vy*=m===2?-.28:.36}}}function Lp(i,e,{log:t,damage:n,destroy:s}){let r=e.sticky?"C4":"Grenade";t(i,"burst",e.i,{x:e.x,y:e.y,z:e.z});let o=(c,l=1)=>{let u=Math.hypot(le(e,c),e.y-c.y-l);return u>7||!Dt(i,e,c,e.y,c.y+l)?0:Math.max(0,Math.round((e.sticky?180:145)*(1-u/7)))};for(let c of i.players)if(c.i%2!==e.i%2&&c.ride<0&&!c.dead){let l=o(c,c.low?.55:.95);l&&n(i,c.i,l,e.i,r,e)}for(let[c,l]of i.vehicles.entries()){if(l.respawn||l.driver===e.i)continue;let u=c===e.mount?l.max:o(l);u&&(l.driver>=0?n(i,l.driver,u,e.i,r,e):(l.hp=Math.max(0,l.hp-u))===0&&s(i,l,e.i))}for(let c of i.squad)if(c.i%2!==e.i%2&&c.hp){let l=o(c);l&&es(i,c,l,t)}let a=i.yeti;if(a?.hp&&a.owner%2!==e.i%2){let c=o(a,1.3);c&&(a.hp=Math.max(0,a.hp-c),a.hit=.22,a.hp||(a.fall=1.15,t(i,"slain",e.i,{x:a.x,y:a.y+.8,z:a.z})))}}function Su(i,e,t){i.bombs.length&&(i.bombs=i.bombs.filter(n=>{let s=i.vehicles[n.mount];return s?.respawn||n.sticky&&i.players[n.i].dead?!1:(s?Mu(n,s):n.rest||Pp(i,n,e,t.log),n.trigger||!n.sticky&&i.time>=n.at?(Lp(i,n,t),!1):!0)}))}function wu(i,e,t){if(!i.wild)return;let n=a=>!a.off&&!a.dead&&!a.shield&&!a.climb&&a.ride<0&&a.roof<0&&Math.abs(a.z)<161;if(!i.bear){if(i.time<i.wild)return;let a=i.caves.flatMap(l=>[-1,1].map(u=>({x:l.x,z:l.z+u*(l.d+1)}))).filter(l=>!$t(i,l.x,l.z,1)&&i.players.every(u=>u.dead||le(l,u)>23));if(!a.length){i.wild=i.time+8;return}let c=a[Math.floor(Math.random()*a.length)];i.bear={...c,den:c,y:ut(c.x,c.z,i.map),walk:0,yaw:0,swipe:0,next:i.time+1,leave:i.time+38,target:-1,think:0},t(i,"roar",-1,c)}let s=i.bear;if(i.time>=s.think){s.think=i.time+.38;let a=d=>d.ping&&i.time-d.ping.at<4,c=d=>le(d,s)-(a(d)?32:0),l=i.time<s.leave&&i.players.filter(n).filter(d=>le(d,s)<(a(d)?115:75)&&(!d.camo&&d.blend<1||a(d)||le(d,s)<5)).sort((d,h)=>c(d)-c(h))[0];s.target=l?l.i:-1;let u=l||(i.time<s.leave?{x:0,z:0}:s.den);s.yaw=Qi(i,s,u),s.still=le(s,u)<2.4}if(i.time>=s.leave&&(le(s,s.den)<3||i.time>s.leave+15)){i.bear=null,i.wild=i.time+35+Math.random()*40;return}let r=i.players[s.target],o=r&&n(r)&&le(s,r)<3.15&&Math.abs(s.y-r.y)<2.2&&Dt(i,s,r,s.y+1,r.y+1);if(s.swipe>0)s.swipe=Math.max(0,s.swipe-e),!s.swipe&&o&&(r.slow=Math.max(r.slow,1.35),r.hit=.25,r.blend=r.camo=0,r.hp=Math.max(1,r.hp-15),r.last=i.time,t(i,"message",r.i,{text:"Bear swipe \xB7 Slowed!"}));else if(o)s.yaw=Xt(s,r),i.time>s.next&&(s.swipe=.85,s.next=i.time+4,t(i,"roar",r.i,{x:s.x,z:s.z}));else if(!s.still){let a=e*(r?8.4:6.6),c=s.x+Math.sin(s.yaw)*a,l=s.z-Math.cos(s.yaw)*a;$t(i,c,s.z,.43)||(s.x=c),$t(i,s.x,l,.43)||(s.z=l),s.y=ut(s.x,s.z,i.map),s.walk+=e*9}}var Bn=[{name:"Vektor 32",type:"Assault rifle",cap:32,cd:.105,power:24,spread:.009,load:1.65,zoom:42},{name:"Lynx 6",type:"Sniper rifle",cap:6,cd:1.15,power:96,spread:.001,load:2.2,zoom:13},{name:"Mistral 45",type:"Submachine gun",cap:45,cd:.072,power:17,spread:.022,load:1.35,zoom:46},{name:"Ridge 8",type:"Shotgun",cap:8,cd:.74,power:19,spread:.076,load:1.9,zoom:51},{name:"Skylance",type:"Door gun",cap:60,cd:.14,power:20,spread:.017,load:2.65,zoom:37},{name:"Frostbite AA",type:"Anti-air launcher",cap:1,cd:.6,power:180,load:4,zoom:43},{name:"Boreal 90",type:"Tank cannon",cap:5,cd:1.52,power:128,spread:.0014,load:3.7,zoom:24}],tr=["Arc snare","Tracker beacon","Ice trap","Echo decoy","Door charge"],pt=i=>i.y+(i.ride>=0?i.air?1.12:i.tank?1.82:1.48:i.prone?.415:i.low?.72:1.63),Dp=["58 damage + slow \xB7 3.6 m","Marks enemy on radar for 9s \xB7 9 m","Freezes for 3s \xB7 3.6 m","Fakes enemy radar contact every 3s","70 damage when the enemy opens the door"],Eu=(i,e)=>({i,x:[0,-8,8][i>>1]*Jo(i),y:0,z:Jo(i)*186,yaw:i%2?Math.PI:0,pitch:0,low:!1,prone:!1,lean:0,gun:e,clips:Bn.map(t=>t.cap),cd:0,reload:0,hp:100,score:0,streak:0,strike:!1,napalm:!1,tank:!1,launcher:!1,lock:0,dead:0,shield:0,shot:0,walk:0,hit:0,ride:-1,air:!1,kit:4,frags:2,charges:1,throwAt:0,roof:-1,climb:null,cool:0,blinkAt:0,camo:0,blend:0,armour:0,rush:0,ir:0,irCool:0,freeze:0,trap:0,slow:0,scan:0,ping:null,seq:0,last:-20,life:0,aim:!1}),Cu=(i=0,e=[0,0])=>{let t={...Zo(i),players:e.map((n,s)=>Eu(s,n)),time:-3,win:-1,events:[],id:0,bombs:[],traps:[],yeti:null,storms:[],rockets:[],barrages:[],hold:!1,control:0,clock:[0,0],reloadAt:e.map(()=>0),dropAt:e.map(()=>0),squad:[],fires:[]};return t.whistle=Nu(t),t};function it(i,e,t,n={}){i.events.push({k:e,i:t,id:++i.id,...n}),i.events.length>48&&i.events.shift()}var jo=(i,e)=>i.vehicles.findIndex(t=>t.driver<0&&!t.respawn&&Math.abs(e.y-t.y)<2&&le(t,e)<(t.type==="heli"?5.8:t.type==="tank"?4.6:3.5));function gc(i,e,t,n,s){if(e.roof>=0){let o=i.roofs[e.roof],a=(u,d)=>!i.ceilings.some(h=>h.roof===e.roof&&Math.abs(h.x-u)<h.w+s&&Math.abs(h.z-d)<h.d+s),c=o.crane?3.12:6.7,l=o.crane?3.12:4.85;a(e.x+t,e.z)&&(e.x=Ye(e.x+t,o.x-c,o.x+c)),a(e.x,e.z+n)&&(e.z=Ye(e.z+n,o.z-l,o.z+l)),e.y=o.h;return}let r=Math.max(1,Math.ceil(Math.hypot(t,n)/.28));for(let o=0;o<r;o++)$t(i,e.x+t/r,e.z,s)||(e.x+=t/r),$t(i,e.x,e.z+n/r,s)||(e.z+=n/r);e.y=ut(e.x,e.z,i.map)}function Yr(i,e,t){e.respawn||(e.hp=0,e.respawn=uu[e.type],it(i,"blast",t,{x:e.x,y:e.y,z:e.z,vehicle:e.type}))}function Ru(i,e,t=!1){let n=i.vehicles[e.ride];if(n){if(t)Yr(i,n,e.i);else{if(e.air&&($t(i,e.x,e.z,4.1)||Math.abs(e.z)<70&&ut(e.x,e.z,i.map)>0||i.ceilings.some(o=>Math.abs(o.x-e.x)<o.w+3&&Math.abs(o.z-e.z)<o.d+3))){it(i,"message",e.i,{text:"Land over open snow"});return}let s=e.air?4.2:e.tank?3.8:2.1,r;for(let o=0;o<12;o++){let a=e.yaw+o*Math.PI/6,c=e.x+Math.cos(a)*s,l=e.z+Math.sin(a)*s;if(!$t(i,c,l,.63)&&Dt(i,e,{x:c,z:l},ut(e.x,e.z,i.map)+.7,ut(c,l,i.map)+.7,.2)){r={x:c,z:l};break}}if(!r){it(i,"message",e.i,{text:"Move clear of cover to exit"});return}n.y=ut(n.x,n.z,i.map),Object.assign(e,r,{y:ut(r.x,r.z,i.map)})}n.driver=-1,n.speed=0,e.ride=-1,e.air=e.tank=!1,e.reload=0,e.cd=.3}}function Np(i,e){if(e.ride>=0){Ru(i,e);return}let{door:t,roof:n,route:s}=ta(i,e);if(t>=0)return Du(i,t,e);if(n>=0)return $o(e,s);let r=jo(i,e),o=i.vehicles[r];if(!o){it(i,"message",e.i,{text:"Move within 6 m of a tower, crane or bunker, or approach a door or vehicle"});return}e.launcher=!1,e.lock=0,e.camo=0,o.driver=e.i,e.ride=r,e.air=o.type==="heli",e.tank=o.type==="tank",e.flight=i.time,e.low=e.prone=!1,e.lean=0,e.reload=0,e.cd=.32,e.x=o.x,e.z=o.z,e.y=o.y,e.shield=0,it(i,"message",e.i,{text:e.air?"Auto climb  /  Aim down to fire":e.tank?"Boreal 90 \xB7 Aim to zoom \xB7 Fire cannon":"Snowmobile  /  Steer with your aim"})}var ir=i=>i.tank?6:i.air?4:i.launcher?5:i.gun;function Qo(i,e,t){let n=i.players[e];if(!(!n||n.off===t))if(t){if(n.ride>=0){let s=i.vehicles[n.ride];s.y=ut(s.x,s.z,i.map),s.driver=-1,s.speed=0}i.whistle.owner===e&&(i.whistle={owner:-2,next:i.time+8}),i.bombs=i.bombs.filter(s=>s.i!==e),Object.assign(n,{off:!0,hp:0,dead:2.8,ride:-1,air:!1,tank:!1,climb:null,streak:0})}else n.off=!1,n.dead=.1}function gi(i,e,t,n,s,r){let o=i.players[e],a=i.players[n];if(o.off||o.shield||o.dead||i.win!==-1||Ze(e,n))return;o.armour&&o.ride<0&&(t*=.5),o.camo=0;let c=i.vehicles[o.ride];c&&(t=Math.min(c.hp,Math.round(t)),c.hp-=t,c.hp||(o.hp=0)),o.blend=0,o.hit=.28,o.last=i.time,t=Math.round(t),c||(o.hp=Math.max(0,o.hp-t)),it(i,"hit",e,{source:n,value:t,kind:s,x:o.x,y:pt(o)-.35,z:o.z,from:Xt(o,r||a),armoured:!!o.armour||!!c}),o.hp||(i.whistle.owner===e&&(i.whistle={owner:-2,next:i.time+8}),o.fellFromAir=o.air,o.lock=0,o.streak=0,++a.streak%3===0&&(a.strike=!0),a.streak===4&&(a.napalm=!0),o.climb=null,Ru(i,o,!0),o.dead=2.8,a.score++,o.ping=null,it(i,"down",e,{source:n,kind:s}),!i.hold&&Ts(i,n)>=7&&(i.win=n%2))}function Up(i,e){if(e.ride>=0||!e.kit||e.shield){it(i,"message",e.i,{text:e.ride>=0?"Exit vehicle first":e.shield?"Wait for spawn shield":"Resupply at a field kit"});return}let t=e.trap===4?ta(i,e).door:-1;if(e.trap===4&&(!(t>=0)||i.doors[t].open||i.traps.some(s=>s.door===t))){it(i,"message",e.i,{text:"Stand beside a closed, unrigged bunker door"});return}let n=t>=0?i.doors[t]:e;if(i.traps.some(s=>le(s,n)<2&&Math.abs(s.y-e.y)<1.8&&s.i===e.i)){it(i,"message",e.i,{text:"Move farther from your other device"});return}e.blend=0,e.kit--,i.traps.push({x:n.x,z:n.z,y:t>=0?1.22:e.y,door:t,i:e.i,type:e.trap,arm:1.2,life:75}),i.traps.filter(s=>s.i===e.i).length>4&&i.traps.splice(i.traps.findIndex(s=>s.i===e.i),1),it(i,"message",e.i,{text:tr[e.trap]+" \xB7 Arms in 1.2s"})}function zn(i,e){return!e.dead&&!e.shield&&i.storms.some(t=>!Ze(t.i,e.i)&&t.timer<=0&&le(t,e)<kn&&!Dn(i,e))}function Rs(i,e){return!!(e.camo||e.blend>=1)&&!i.ir&&!e.scan&&le(i,e)>=6}function Fp(i,e){return e.gun===1&&!e.launcher&&e.ride<0&&!e.dead&&!e.climb&&!Dn(i,e)}function Op(i,e,t,n,s,r){let o=i.type==="heli",a=i.type==="tank",c=Math.cos(i.yaw),l=Math.sin(i.yaw),u=o?1.44:a?2.1:.66,d=o?1.38:a?1.42:.58,h=o?2.65:a?3.1:1.48,m=e.x-i.x,x=e.z-i.z,y=(m*c+x*l)/u,f=(t-i.y-(o?1.62:a?1.27:.72))/d,p=(x*c-m*l+(o?.34:0))/h,_=(n*c+r*l)/u,w=s/d,S=(r*c-n*l)/h,b=_*_+w*w+S*S,v=y*_+f*w+p*S,g=y*y+f*f+p*p-1,M=v*v-b*g;return M<0?1/0:(-v-Math.sqrt(M))/b}function er(i){return!i.lean||i.dead||i.ride>=0?i:{x:i.x+.5*i.lean*Math.cos(i.yaw),z:i.z+.5*i.lean*Math.sin(i.yaw)}}function zp(i,e,t){let n=er(e),s=Sn(i,e,!0),r=er(s),o=ir(e),a=Bn[o],c=le(n,r)||.01,l=pt(e),u=e.yaw,d=e.pitch,h=Pn(Xt(n,r)-u),m=Math.atan2(pt(s)-l-.13,c),x=(t.touch?.075:.019)*(e.aim?.57:1)+.19/c;e.camo=e.blend=0,!t.bot&&!s.dead&&!zn(i,e)&&!Rs(e,s)&&Math.abs(h)<x&&Math.abs(m-d)<(e.air?.2:x+.018)&&Dt(i,n,r,l,pt(s)-.13)&&(u+=h*.87,d=m),e.clips[o]--,e.cd=a.cd,e.shot=.125,e.ping={x:n.x,z:n.z,at:i.time},e.shield=0;let y=new Map,f,p=0,_=[],w=new Map;for(let S=0;S<(o===3?9:1);S++){let b=t.bot?t.scatter??a.spread:a.spread*(e.aim?.46:1)*(e.prone?.58:e.low?.8:1),v=u+(Math.random()*2-1)*b,g=d+(Math.random()*2-1)*b,M={},E=Math.sin(v),R=-Math.cos(v),I=Math.tan(g),N=ji(i,n.x,l,n.z,E,I,R,o===3?34:o===1?425:250,0,M),O=null,L=!1,H=i.yeti,B=!1;if(H&&H.hp>0&&!Ze(H.owner,e.i)){let D=H.x-n.x,J=H.z-n.z,te=D*E+J*R,fe=l+te*I-H.y;te>0&&te<N&&Math.abs(D*R-J*E)<1&&fe>=0&&fe<3.55&&(N=te,B=!0)}let U;for(let D of i.vehicles)if(D.driver<0&&!D.respawn){let J=Op(D,n,l,E,I,R);J>0&&J<N&&(N=J,U=D)}let P;for(let D of i.squad)if(!Ze(D.i,e.i)&&D.hp){let J=D.x-n.x,te=D.z-n.z,fe=J*E+te*R,De=l+fe*I-D.y;fe>0&&fe<N&&Math.abs(J*R-te*E)<.55&&De>=0&&De<1.96&&(N=fe,P=D)}for(let D of i.players){if(Ze(D.i,e.i)||D.dead||D.off)continue;let te=l+I*((D.x-n.x)*E+(D.z-n.z)*R)-D.y>(D.prone?.22:D.low?.4:.85)?er(D):D,fe=te.x-n.x,De=te.z-n.z,Q=fe*E+De*R,ve=l+I*Q-D.y;Q>0&&Q<N&&Math.abs(fe*R-De*E)<(D.air?1.55:D.tank?1.92:D.ride>=0?.84:.5)&&ve>=0&&ve<(D.air?2.6:D.tank?2.7:D.ride>=0?1.95:D.prone?.62:D.low?1.02:1.95)&&(O=D,N=Q,L=ve>(D.prone?.45:D.low?.82:1.67)&&D.ride<0&&(!t.bot||i.level===2))}if(O){let D=y.get(O)||{count:0,head:!1};D.count++,D.head||(D.head=L),y.set(O,D),M.kind=O.ride>=0?"vehicle":"suit",M.face=0}else P?(es(i,P,a.power,it),M.kind="suit",M.face=0):U?(w.set(U,(w.get(U)||0)+a.power),M.kind="vehicle",M.face=0):B&&(p++,M.kind="ice",M.face=0);if(i.bear&&i.bear.leave>i.time){let D=i.bear,J=D.x-n.x,te=D.z-n.z,fe=J*E+te*R;fe>0&&fe<N&&Math.abs(J*R-te*E)<1.25&&Math.abs(l+I*fe-D.y-1)<1.08&&(D.leave=i.time,D.swipe=0,D.think=0,it(i,"message",e.i,{text:"Polar bear scared off"}))}M.kind&&_.push([n.x+N*E,l+N*I,n.z+N*R,M.kind,M.face]),S||(f={x:n.x,y:l,z:n.z,X:n.x+N*E,Y:l+N*I,Z:n.z+N*R,gun:o});for(let D of i.traps)if(!Ze(D.i,e.i)){let J=(D.x-n.x)*E+(D.z-n.z)*R;J>0&&J<N+.25&&Math.hypot(D.x-n.x-J*E,D.z-n.z-J*R,l+I*J-D.y-.13)<.46&&(D.life=0)}}if(p){let S=i.yeti;S.hp=Math.max(0,S.hp-p*a.power),S.hit=.22,it(i,"ice",e.i,{x:S.x,y:S.y+1.65,z:S.z}),S.hp||(S.fall=1.15,it(i,"slain",e.i,{x:S.x,y:S.y+.8,z:S.z}))}it(i,"fire",e.i,{...f,impacts:_});for(let[S,b]of w)S.hp=Math.max(0,S.hp-b),S.hp||Yr(i,S,e.i);if(o===6&&_.length){let S={x:f.X,y:f.Y,z:f.Z};it(i,"burst",e.i,S);let b=v=>Math.round(68-12*Math.hypot(le(v,S),v.y+.8-S.y));for(let v of i.players)!Ze(e.i,v.i)&&!y.has(v)&&b(v)>0&&Dt(i,S,v,S.y+.1,pt(v))&&gi(i,v.i,b(v),e.i,a.name);for(let v of i.squad)!Ze(v.i,e.i)&&b(v)>0&&Dt(i,S,v,S.y+.1,v.y+1)&&es(i,v,b(v),it)}for(let[S,{count:b,head:v}]of y)gi(i,S.i,a.power*b*(v?1.5:1),e.i,v?"Precision hit":a.name)}function Bp(i,e,t){let n=e.yaw+Math.atan2(t.s||0,t.m||0),s=[0,.26,-.26,.52,-.52,.79,-.79,1.2,-1.2,1.57,-1.57,2.1,-2.1,2.62,-2.62,Math.PI];for(let r of s)for(let o=24;o>=10;o-=2){let a=e.x+Math.sin(n+r)*o,c=e.z-Math.cos(n+r)*o;if($t(i,a,c,1))continue;let l={x:a,z:c,y:ut(a,c,i.map),i:e.i,ride:-1};if(!i.vehicles.some(u=>!u.respawn&&Math.abs(u.y-l.y)<4&&le(u,l)<(u.type==="heli"?4:u.type==="tank"?3.7:2))&&!(i.players.some(u=>!u.dead&&le(l,u)<3)||i.traps.some(u=>!Ze(u.i,e.i)&&u.type!==3&&le(l,u)<4))&&!((Qs(i,l)||i.fires.some(u=>!Ze(u.i,e.i)&&Es(u,l))||i.storms.some(u=>!Ze(u.i,e.i)&&le(u,l)<kn))&&!Dn(i,l)))return it(i,"blink",e.i,{x:e.x,y:e.y,z:e.z,X:a,Y:l.y,Z:c}),Object.assign(e,{x:a,z:c,y:l.y,roof:-1,slow:0,freeze:0,camo:0,blend:0,blinkAt:i.time+30,lock:0,aim:!1,cd:Math.max(.28,e.cd)}),e.i||(i.lock=null),!0}return it(i,"message",e.i,{text:"No clear landing \xB7 Blink saved"}),!1}function Iu(i,e,t){if(!(i.win>=0)&&(i.time+=e,!(i.time<0))){for(let n of i.med)n.cool=Math.max(0,n.cool-e);for(let n of i.vehicles)n.respawn&&(n.respawn=Math.max(0,n.respawn-e))===0&&Object.assign(n,{x:n.ox,z:n.oz,y:0,hp:n.max,yaw:n.oz>0?0:Math.PI,speed:0});for(let n of i.players){if(i.win>=0)break;if(n.off)continue;let s=t[n.i]||{},r=Sn(i,n);if(n.dead){if(n.dead=Math.max(0,n.dead-e),!n.dead){let y=Jo(n.i),f=[[0,-8,8][n.i>>1],-37,44,-62,72].map(_=>({x:y*_,z:y*186})),p=f.find(_=>!$t(i,_.x,_.z,1)&&i.players.every(w=>w.dead||w.off||(Ze(w.i,n.i)?le(_,w)>3:le(_,w)>38&&!Dt(i,_,w,1.6,pt(w)))))||f.find(_=>!$t(i,_.x,_.z,1)&&!i.players.some(w=>!w.dead&&le(_,w)<3))||f[0];Object.assign(n,Eu(n.i,n.gun),p,{seq:s.seq||0,score:n.score,strike:n.strike,napalm:n.napalm,blinkAt:n.blinkAt,life:n.life+1,shield:3})}continue}for(let y of["cd","shot","shield","hit","slow","scan","freeze","cool","camo","rush","armour","ir","irCool"])n[y]=Math.max(0,n[y]-e);if(n.yaw=s.yaw??n.yaw,n.pitch=Ye(s.pitch||0,-1.28,1.28),n.climb){n.blend=0,pc(i,n,e);continue}if(s.blink&&n.ride<0&&i.time>=n.blinkAt&&Bp(i,n,s))continue;if(s.use&&Np(i,n),n.dead||n.climb){n.blend=0;continue}if(s.infra&&!n.irCool&&!zn(i,n)&&(n.ir=9,n.irCool=24),(s.drop||s.burn)&&!zn(i,n)&&xu(i,n,s,it),s.salvo&&As(s.salvo)&&i.time>=i.reloadAt[n.i]&&!zn(i,n))if(r.dead||r.shield)it(i,"message",n.i,{text:"Enemy shield active \xB7 Strike saved"});else{for(let f of i.players)Ze(n.i,f.i)&&(i.reloadAt[f.i]=i.time+du);let y=mu(i,n.i,s.salvo);i.barrages.push(y),it(i,"barrage",n.i,{x:y.x,z:y.z})}if(s.call&&Gp(i,n),s.blizzard&&n.strike&&!zn(i,n)&&!i.storms.some(y=>Ze(y.i,n.i))&&(r.dead||r.shield?it(i,"message",n.i,{text:"Wait for enemy deployment shield to clear"}):(n.strike=!1,i.storms.push({i:n.i,x:r.x,z:r.z,y:ut(r.x,r.z,i.map),timer:3,pulses:0}),it(i,"storm",n.i))),s.skill&&kp(i,n),n.climb){n.blend=0;continue}s.change&&(n.trap=(n.trap+1)%tr.length,it(i,"message",n.i,{text:tr[n.trap]+" \xB7 "+Dp[n.trap]})),s.command&&Up(i,n),(s.frag||s.plastic)&&bu(i,n,s,pt,it),s.launch&&n.ride<0&&(n.launcher=!n.launcher,n.lock=0,n.cd=.25,n.reload=0),!n.air&&!n.tank&&(s.swap||s.select)&&(n.launcher=!1,n.lock=0,n.gun=s.select?Ye(Math.round(s.select)-1,0,3):(n.gun+1)%4,n.cd=.22,n.reload=0);let o=ir(n),a=Bn[o];n.reload?(n.reload=Math.max(0,n.reload-e),n.reload||(n.clips[o]=a.cap)):(s.reload||!n.clips[o])&&n.clips[o]<a.cap&&(n.reload=a.load),n.aim=!!s.zoom&&!n.reload,n.prone=n.ride===-1&&!!s.prone,n.low=n.ride===-1&&!n.prone&&!!s.low;let c=s.m||0,l=s.s||0,u=Math.max(1,Math.hypot(l,c)),d=i.vehicles[n.ride];Fp(i,n)&&!c&&!l&&!n.shot&&!n.reload&&!n.scan&&!n.freeze&&i.time-n.last>1.6?(n.blend=Math.min(1,n.blend+e/1.25),n.blend===1&&(n.ping=null)):n.blend=0;let h=(s.bot?6.8:n.prone?1.65:n.low?3:n.aim?4:n.rush?18:s.run?12:8.8)*(n.freeze?0:n.slow?.23:1);if(d){n.freeze&&(c=l=d.speed=0);let y=c*(n.air?26:n.tank?13:32)*(n.slow?.28:1);d.speed+=(y-d.speed)*Math.min(1,e*(n.air?3.7:n.tank?2.4:4.6)),d.yaw+=Pn(n.yaw-d.yaw)*Math.min(1,e*(n.tank?2.7:6));let f=Math.sin(d.yaw)*d.speed+Math.cos(d.yaw)*l*(n.air?15:n.tank?4:6),p=-Math.cos(d.yaw)*d.speed+Math.sin(d.yaw)*l*(n.air?15:n.tank?4:6);n.air?(n.y=Math.min(30,n.y+e*12),n.y>26&&(n.x=Ye(n.x+f*e,-84,84),n.z=Ye(n.z+p*e,-196,196))):gc(i,n,f*e,p*e,n.tank?2.12:.95),Object.assign(d,{x:n.x,y:n.y,z:n.z})}else{let y=n.yaw,f=e*h/u;gc(i,n,(Math.sin(y)*c+Math.cos(y)*l)*f,(-Math.cos(y)*c+Math.sin(y)*l)*f,.45),n.walk+=e*Math.min(1,Math.hypot(c,l))*h*1.65;for(let p of i.med)!p.cool&&Math.abs(n.y-p.y)<2&&le(p,n)<2.05&&(n.hp<100||n.kit<4||n.frags<2||!n.charges&&!i.bombs.some(_=>_.i===n.i&&_.sticky))&&(n.hp=100,n.kit=4,n.frags=2,i.bombs.some(_=>_.i===n.i&&_.sticky)||(n.charges=1),p.cool=23,it(i,"message",n.i,{text:"Health and devices restored"}))}i.whistle.owner===-1&&le(n,i.whistle)<2.3&&Math.abs(n.y-i.whistle.y)<2.5&&n.ride<0&&(i.whistle.owner=n.i,it(i,"message",n.i,{text:"Secret whistle found \u2022 Call the Yeti"})),i.time-n.last>8&&(n.hp=Math.min(100,n.hp+e*6));let m=n.ride<0?Ye(s.lean||0,-1,1):0,x=n.lean+(m-n.lean)*Math.min(1,e*15);if(Math.abs(x)<.005)n.lean=0;else{let y=Math.sign(x);n.lean=y*ji(i,n.x,pt(n),n.z,y*Math.cos(n.yaw),0,y*Math.sin(n.yaw),Math.abs(x)*.5,.17)/.5}o===5?Hp(i,n,Sn(i,n,!0,!0),s,e):(s.fire||s.seq>n.seq)&&!n.reload&&!n.cd&&n.clips[o]>0&&(n.seq=s.seq||0,zp(i,n,s))}i.win>=0||(Su(i,e,{log:it,damage:gi,destroy:Yr}),!(i.win>=0)&&(Wp(i,e),Vp(i,e),i.traps=i.traps.filter(n=>{if(n.arm-=e,n.life-=e,n.life<=0)return!1;let s=Sn(i,n);return n.type===4||n.type===3?!0:n.arm<=0&&!s.dead&&!s.air&&!s.shield&&le(n,s)<(n.type===1?9:3.6)&&Math.abs(n.y-s.y)<2&&Dt(i,n,s,n.y+.32,pt(s))?(n.type===1?(s.scan=9,s.blend=0):n.type===2?(s.freeze=3,s.camo=s.blend=0):(s.slow=3.2,gi(i,s.i,58,n.i,"Arc snare")),it(i,"pulse",n.i,{x:n.x,y:n.y,z:n.z,type:n.type}),!1):!0}),wu(i,e,it),fu(i,e)))}}var nr=[{name:"Relaxed",reaction:1.05,track:.35,error:.042,floor:.62,spread:.038,burst:.18,pause:2.42,range:74},{name:"Regular",reaction:.66,track:.22,error:.024,floor:.35,spread:.021,burst:.29,pause:2.14,range:104},{name:"Veteran",reaction:.34,track:.12,error:.014,floor:.19,spread:.012,burst:.41,pause:1.94,range:145}];function Pu(i){let[e,t]=i.players,n=i.time,s=le(e,t),r=nr[i.level]||nr[0];if(t.dead||e.dead||n<0)return i.lock=null,{bot:!0,yaw:t.yaw};if(zn(i,t))return i.lock=i.sky=i.spotted=null,{bot:!0,yaw:t.yaw,pitch:t.pitch,m:1};let o=i.fires.find(h=>h.i!==t.i&&Es(h,t));if(o&&!Dn(i,t))return{bot:!0,yaw:t.z>o.z?Math.PI:0,m:1};let a=Qs(i,t);if(a&&a.shots[0].at-n<.6+(i.level||0)*.55&&!Dn(i,t))return i.lock=null,{bot:!0,yaw:le(t,a)<.1?t.yaw:Xt(a,t),m:1};for(let[h,m]of i.doors.entries())!m.open&&le(m,t)<2.8&&Du(i,h,t);let c=i.squad.find(h=>h.i===0&&h.hp&&!h.air&&le(h,t)<50&&Dt(i,t,h,pt(t),h.y+1.25));if(c&&(Rs(t,e)||le(t,c)<s||!Dt(i,t,e,pt(t),pt(e)))){i.lock=null;let h=Xt(t,c),m=t.yaw+Ye(Pn(h-t.yaw),-.061,.061);return{bot:!0,launch:t.launcher,yaw:m,pitch:Math.atan2(c.y+1.21-pt(t),le(t,c)),fire:Math.abs(Pn(m-h))<.04&&n%1.42<.21,scatter:r.error}}let l=i.yeti;if(l?.owner===0&&l.hp&&le(t,l)<34&&Dt(i,t,l,pt(t),l.y+1.6)){i.lock=null,i.spotted??(i.spotted=n);let h=t.yaw+Ye(Pn(Xt(t,l)-t.yaw),-.064,.064);return{bot:!0,launch:t.launcher,yaw:h,pitch:Math.atan2(l.y+1.6-pt(t),le(t,l)),fire:n>i.spotted+r.reaction&&Math.abs(Pn(h-Xt(t,l)))<.12&&(n-i.spotted)%1.3<.31,scatter:r.error*1.6}}if(i.spotted=null,e.air&&s<r.range+26&&Dt(i,t,e,pt(t),pt(e))){i.lock=null,i.sky??(i.sky=n);let h=t.yaw+Ye(Pn(Xt(t,e)-t.yaw),-.045,.045);return{bot:!0,launch:!t.launcher,yaw:h,pitch:Math.atan2(pt(e)-pt(t),s),fire:n-i.sky>r.reaction*3+.8}}if(i.sky=null,t.launcher)return{bot:!0,launch:!0,yaw:t.yaw};if(s<r.range&&!Rs(t,e)&&Dt(i,t,e,pt(t),pt(e))){i.lock||(i.lock={fireAt:n+r.reaction+Math.random()*.28,sampleAt:n});let h=i.lock;if(n>=h.sampleAt){let y=r.error+r.floor/Math.max(2,s);h.yaw=Xt(t,e)+(Math.random()*2-1)*y,h.pitch=Math.atan2(pt(e)-pt(t)-(e.prone?.12:e.low?.23:.43),s)+(Math.random()*2-1)*y*.55,h.sampleAt=n+r.track,i.target={x:e.x,z:e.z},i.expire=n+15}let m=t.yaw+Ye(Pn(h.yaw-t.yaw),-.061,.061),x=n>=h.fireAt&&(n-h.fireAt)%r.pause<r.burst&&Math.abs(Pn(m-h.yaw))<.04&&!e.shield;return{bot:!0,yaw:m,pitch:h.pitch,m:s>25?1:s<7?-.5:0,s:Math.cos(n*1.8)*.6,fire:x,scatter:r.spread+.28/Math.max(2,s)}}if(i.lock=null,i.hold)return le(t,Ln)<8?{bot:!0,yaw:Xt(t,e)}:(n>=(i.think??-4)&&(i.dir=Qi(i,t,Ln),i.think=n+.16),{bot:!0,yaw:i.dir,m:1});e.ping&&n-e.ping.at<1.5&&(i.target=e.ping,i.expire=n+40);let d=i.traps.find(h=>h.i===0&&h.type===3&&h.arm<0&&le(h,t)<90);if(d&&le(d,t)>3?(i.target=d,i.expire=n+5):d&&(d.life=0),!i.target||le(t,i.target)<2||n>i.expire){let h=[[0,0],[0,186],[-27,43],[-27,172],[45,135],[48,39],[0,186]],[m,x]=h[i.index||0];i.index=((i.index||0)+1)%h.length,i.target={x:m,z:x},i.expire=n+39}return n>=(i.think??-4)&&(i.dir=Qi(i,t,i.target),i.think=n+.16),{bot:!0,yaw:i.dir,m:1}}var ea=["Rush","Rappel","Camo","Armour"],Lu=["Sprint at high speed for 7s","Rappel within 12 m of a tower, crane or bunker. Hold still in snow for 1.25s to blend in.","Blend into snow for 10s","Absorb 50% damage for 8s"];function ta(i,e){if(e.climb)return{label:(e.climb.down?"Descending":e.climb.rope?"Rappelling":"Climbing")+" \xB7 "+Math.floor(100*e.climb.elapsed/e.climb.duration)+"%"};if(e.ride>=0)return{label:e.air?"Land":"Exit"};if(e.roof<0){let n=i.doors.findIndex(r=>le(r,e)<3.3);if(n>=0)return{door:n,label:i.doors[n].open?"Close door":"Open door"};let s=i.vehicles[jo(i,e)];if(s)return{label:$i[s.type]}}let t=dc(i,e);if(t){let n=t.n,s=i.roofs[n];return{roof:n,route:t,label:t.down?"Descend":s.tower?"Climb sniper tower":s.crane?"Climb crane":"Climb bunker"}}return{}}function Du(i,e,t){let n=i.doors[e];if(n.open&&[...i.players,...i.vehicles,i.yeti].some(s=>s&&!s.dead&&!s.respawn&&s.y<3&&Math.abs(n.x-s.x)<n.w+.6&&Math.abs(n.z-s.z)<n.d+.6)){it(i,"message",t.i,{text:"Doorway occupied"});return}if(n.open=!n.open,it(i,"door",t.i,{x:n.x,z:n.z}),!!n.open)for(let s of i.traps)s.door===e&&s.arm<=0&&!Ze(s.i,t.i)&&(gi(i,t.i,70,s.i,"Door charge"),t.slow=2.4,s.life=0,it(i,"pulse",s.i,{x:s.x,y:s.y,z:s.z,type:s.type}))}function Tu(i,e,t){return $o(e,Ko(i,e,t))}function kp(i,e){let t=n=>it(i,"message",e.i,{text:n});if(e.ride>=0)return t("Exit vehicle to use your skill");if(e.gun===1){if($o(e,dc(i,e,!0)))return;let n=i.roofs.reduce((r,o)=>le(o,e)<le(r,e)?o:r),s=Math.hypot(Math.max(0,Math.abs(e.x-n.x)-(n.crane?1.5:7)),Math.max(0,Math.abs(e.z-n.z)-(n.crane?2:5.35)));return t(s<=12?"Move outside to a clear side of the "+fc(n):"Nearest "+fc(n)+" \xB7 "+Math.ceil(s)+" m \xB7 Get within 12 m")}else{if(e.cool)return t("Skill ready in "+Math.ceil(e.cool)+"s");e.gun===0&&(e.rush=7),e.gun===2&&(e.camo=10),e.gun===3&&(e.armour=8),e.cool=23,t(ea[e.gun]+" active")}}function Nu(i){let e=[[18,133],[-48,94],[-29,66],[3,77],[54,119],[11,151],[39,81],[-11,108]].filter(([r,o])=>!$t(i,r,o,1.2)),[t,n]=e[Math.floor(Math.random()*e.length)],s=Math.random()<.5?-1:1;return t*=s,n*=s,{x:t,z:n,y:ut(t,n,i.map),owner:-1,next:0}}function Gp(i,e){if(i.whistle.owner!==e.i)return;let t=Sn(i,e);if(t.dead)return;let{x:n,z:s}=i.caves[1];i.yeti={x:n,z:s,y:ut(n,s,i.map),yaw:Xt({x:n,z:s},t),owner:e.i,target:t.i,roof:-1,walk:0,life:52,hp:120,cd:0,wake:1.6,hit:0,swing:0},i.whistle={owner:-2,next:i.time+62},i.track=0,it(i,"whistle",e.i)}function Vp(i,e){i.whistle.owner===-2&&i.time>=i.whistle.next&&(i.whistle=Nu(i));let t=i.yeti;if(!t)return;let n=i.players[t.target]||Sn(i,{...t,i:t.owner});if(t.fall){(t.fall-=e)<=0&&(i.yeti=null);return}if(n.dead||(t.life-=e)<=0){it(i,"message",n.i,{text:"Hunt over"}),i.yeti=null;return}if(t.hit=Math.max(0,t.hit-e),t.wake=Math.max(0,t.wake-e))return;if(t.climb){pc(i,t,e);return}t.cd=Math.max(0,t.cd-e);let s=n;if(t.roof!==n.roof){if(t.roof>=0){Tu(i,t,t.roof);return}let o=i.roofs[n.roof];if(s={x:o.lx,z:o.lz},le(t,s)<1.8&&Tu(i,t,n.roof))return}if(i.time>=i.track){i.track=i.time+.13;for(let o of i.doors)!o.open&&le(t,o)<3&&(o.open=!0);t.yaw=t.roof>=0?Xt(t,s):Qi(i,t,s)}let r=()=>le(t,n)<3.35&&Math.abs(t.y-n.y)<2.6&&Dt(i,t,n,t.y+1.42,pt(n))&&!n.air;if(t.swing)t.swing=Math.max(0,t.swing-e),t.swing||(r()&&gi(i,n.i,33,t.owner,"Yeti"),t.cd=1.25);else if(r())t.cd||(t.swing=.67);else{let o=e*11.5;gc(i,t,o*Math.sin(t.yaw),-o*Math.cos(t.yaw),.45),t.walk+=e*11}}var kn=16;function Dn(i,e){return i.ceilings.some(t=>(t.k==="roof"||t.k==="vault")&&pt(e)<t.base&&Math.abs(e.x-t.x)<=t.w&&Math.abs(e.z-t.z)<=t.d)}function Hp(i,e,t,n,s){let r=er(e),o=le(r,t),a=Math.atan2(pt(t)-pt(e),o),c=!zn(i,e)&&t.air&&o<195&&Math.abs(Pn(e.yaw-Xt(r,t)))<.18&&Math.abs(e.pitch-a)<.18&&Dt(i,r,t,pt(e),pt(t));e.lock=c&&!e.reload&&!e.cd?Math.min(1,e.lock+s/(n.bot?2.3:.82)):0,e.lock===1&&n.fire&&(e.seq=n.seq||0,e.camo=e.shield=e.clips[5]=e.lock=0,e.cd=.6,e.shot=.125,i.rockets.push({i:e.i,x:r.x,z:r.z,y:pt(e),life:5,target:t.i,ride:t.ride,flight:t.flight}),it(i,"launch",e.i))}function Wp(i,e){yu(i,e,{log:it,damage:gi,eye:pt,concealed:Rs,whiteout:zn,sheltered:Dn,destroy:Yr}),i.barrages=i.barrages.filter(t=>{for(;t.shots[t.landed]?.at<=i.time;){let n=t.shots[t.landed++];it(i,"blast",t.i,{x:n.x,y:n.y,z:n.z,round:t.landed});let s=r=>Math.max(0,Math.round(114-13*Math.hypot(le(r,n),r.y-n.y)));for(let r of i.players)!Ze(t.i,r.i)&&s(r)&&!Dn(i,r)&&Dt(i,n,r,n.y+.72,pt(r))&&gi(i,r.i,s(r),t.i,"Artillery");for(let r of i.squad)!Ze(r.i,t.i)&&s(r)&&!Dn(i,r)&&Dt(i,n,r,n.y+.72,r.y+1)&&es(i,r,s(r),it);for(let r of i.vehicles)r.driver<0&&!r.respawn&&s(r)&&Dt(i,n,r,n.y+.72,r.y+.8)&&(r.hp=Math.max(0,r.hp-s(r)),r.hp||Yr(i,r,t.i));for(let r of i.traps)le(r,n)<5&&Math.abs(r.y-n.y)<3&&(r.life=0)}return t.landed<t.shots.length}),i.rockets=i.rockets.filter(t=>{let n=i.players[t.target??1-t.i],s=Math.hypot(le(t,n),pt(n)-t.y),r=Math.min(1,e*61/Math.max(s,.01)),o={x:t.x+(n.x-t.x)*r,y:t.y+(pt(n)-t.y)*r,z:t.z+(n.z-t.z)*r};return!n.air||t.ride!==n.ride||t.flight!==n.flight||(t.life-=e)<=0||!Dt(i,t,o,t.y,o.y)?(it(i,"burst",t.i,{x:t.x,y:t.y,z:t.z}),!1):(Object.assign(t,o),s<=2?(gi(i,n.i,Bn[5].power,t.i,Bn[5].name),!1):!0)}),i.storms=i.storms.filter(t=>{if(t.timer-=e,t.pulses<4&&t.timer<=-1.15*t.pulses){t.pulses++;for(let n of i.players)!Ze(n.i,t.i)&&!n.dead&&!n.shield&&le(t,n)<kn&&!Dn(i,n)&&(n.slow=.32,n.lock=0,gi(i,n.i,30,t.i,"Blizzard strike"))}return t.timer>-4})}function Uu(){let i,e,t,n=0,s=new Uint8Array(512);return(r,o)=>{if(e!==o&&(i?.disconnect(),t?.disconnect(),t=i=null,e=o,n=0,r&&o))try{i=r.createMediaStreamSource(o),t=r.createAnalyser(),t.fftSize=s.length,i.connect(t)}catch{t=null}if(!t)return 0;t.getByteTimeDomainData(s);let a=0;for(let c of s)a+=(c-128)**2;return n=Math.min(1,Math.max(n*.82,(Math.sqrt(a/s.length)-.55)/10)),n}}function Fu(){let i=[Uu(),Uu()],e=0;return(t,n,s)=>{if(n&&s<e)return;e=s+64;let r=n?.voice,o=document.getElementById("mic"),a=document.getElementById("levels"),c=r?.state||"Mic off";o.textContent!==c&&(o.textContent=c),o.classList.toggle("talking",c==="Voice live"),o.classList.toggle("blocked",c==="Enable audio"||c==="Join voice"),a.hidden=!r?.local;for(let l=0;l<2;l++){let u=i[l](t,l?r?.other:r?.local);a.children[l].style.setProperty("--signal",Math.round(100*u)+"%")}}}function Ou(){let i=null,e=1,t=[];return(n,s,r)=>{for(;t.length&&n-t[0].at>=10;)t.shift();if(r.dead||r.ride>=0||r.climb)i=null;else if(!i||r.life!==i.life||le(r,i)>4||Math.abs(r.y-i.y)>1.35)i={x:r.x,y:r.y,z:r.z,life:r.life};else{let o=le(i,r);for(;o>=.85;){let a=(r.x-i.x)/o,c=(r.z-i.z)/o;i.x+=a*.85,i.z+=c*.85,i.y+=(r.y-i.y)*.85/o,t.push({x:i.x-c*.14*e,z:i.z+a*.14*e,y:i.y,yaw:Math.atan2(a,-c),at:n,roof:r.roof>=0}),e=-e,o-=.85,t.length>128&&t.shift()}}return s.ir&&!s.dead?t.filter(o=>Math.hypot(o.y-s.y,le(s,o))<36):[]}}function zu(i,e){return i.i%2!==e%2&&i.type===3&&i.arm<=0&&-i.arm%3<1.6}var Bu=()=>Array.from(crypto.getRandomValues(new Uint8Array(16)),i=>i.toString(16).padStart(2,"0")).join("");function xc(i,e,t,n,s,r=()=>{}){let o=i||Bu(),a="whiteout-v6-"+o.slice(0,20),c=o.slice(20),l=location.href.split(/[?#]/)[0]+"?alpine16#join="+o,u={secure:!0,config:{iceServers:[{urls:"stun:stun.l.google.com:19302"},{urls:"stun:stun.cloudflare.com:3478"}],sdpSemantics:"unified-plan"}},d=()=>performance.now(),h=new Map,m=new Map,x=new Map,y,f=!1,p=!1,_=!1,w,S,b,v=0,g,M=Bu(),E=i?-1:0,R,I=!1,N=0,O=[],L=new Set;if(i)try{M=sessionStorage.getItem(a)||M,sessionStorage.setItem(a,M)}catch{}function H(F){let $=x.get(F);$&&(x.delete(F),$.el.srcObject=null,$.call.close())}function B(){N++,I=!1,R?.getTracks().forEach(F=>F.stop()),R=null;for(let F of[...x.keys()])H(F)}function U(F,$){if(!F?.c.open||f||$.type==="state"&&F.c.dataChannel?.bufferedAmount>36e3)return!1;try{return F.c.send($),!0}catch{return Pt(F),!1}}function P(F,$){if(i||$!==void 0)return U(h.get(i?0:$),F);let he=!1;for(let Le of h.values())U(Le,F)&&(he=!0);return he}async function D(F){try{await F.el.play(),F.blocked=!1}catch{F.blocked=!0,s("Tap Enable audio to hear voice chat")}}function J(F,$){if(!$)return;let he=document.createElement?.("audio")||document.getElementById("voice");he.playsInline=!0,he.autoplay=!0;let Le={call:$,el:he};x.set(F,Le),$.on("stream",ue=>{R&&x.get(F)===Le&&(he.srcObject=ue,D(Le))});for(let ue of["error","close"])$.on(ue,()=>{x.get(F)===Le&&H(F)})}function te(F){O=F.filter($=>$.i!==E);for(let[$,he]of x)(!O.some(Le=>Le.i===$&&Le.peer===he.call.peer)||!R)&&H($);if(R){for(let $ of O)if(E<$.i&&!x.has($.i))try{J($.i,y.call($.peer,R,{metadata:{proof:c}}))}catch{s("Voice interrupted \xB7 Toggle the mic to retry")}}}function fe(){if(i||f)return;let F=R?[{i:0,peer:a}]:[];for(let[he,Le]of h)Le.voice&&F.push({i:he,peer:Le.c.peer});let $=he=>F.filter(Le=>m.size<=1||he%2===Le.i%2);for(let[he,Le]of h)U(Le,{type:"voices",list:$(he)});te($(0))}function De(){i?P({type:"voice",on:!!R}):fe()}async function Q(){if(!h.size)return;if(R||I){B(),De(),s("Voice off");return}let F=++N;I=!0;try{let $=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!0,noiseSuppression:!0},video:!1});if(F!==N||f||!h.size){$.getTracks().forEach(he=>he.stop());return}I=!1,R=$,$.getAudioTracks?.()[0]?.addEventListener?.("ended",()=>{R===$&&(B(),De(),s("Mic interrupted"))}),De()}catch{F===N&&(I=!1,s("Allow microphone access and retry"))}}function ve(){clearTimeout(S),clearTimeout(b);let F=y;y=null;let $=[...h.values()].map(he=>he.c).concat([...L]);h.clear(),L.clear(),B(),O=[];for(let he of $)he.close();F?.destroy()}function Pe(){f||(f=!0,clearTimeout(w),clearInterval(g),ve(),globalThis.removeEventListener?.("online",Je))}function Be(F){f||(Pe(),n(F))}function ge(){if(!(f||w)){if(!i&&h.size){for(let F of h.keys())t({type:"left"},F);p||m.clear()}if(ve(),++v>12&&(i||!_))return Be("Room unavailable. Keep the host tab open and retry your invite.");r(i?"Reconnecting to host\u2026":"Restoring the room\u2026"),w=setTimeout(_t,Math.min(6e3,1250*v))}}function Je(){!f&&w&&(clearTimeout(w),_t())}function Pt(F){if(h.get(F.i)===F&&(h.delete(F.i),F.c.close(),H(F.i),!f)){if(i)return ge();p||m.delete(F.ticket),t({type:"left"},F.i),h.size||(B(),p&&r("Waiting for players to rejoin\u2026")),fe()}}function He(F){if(!F)return ge();L.add(F);let $=setTimeout(()=>{L.delete(F)&&(F.close(),i&&ge())},18e3),he;function Le(){clearTimeout($),L.delete(F)&&i&&ge(),he&&Pt(he)}function ue(Ke){L.delete(F),clearTimeout($),he={c:F,i:Ke,ticket:F.metadata?.ticket,at:d(),ack:d(),ping:d(),voice:!1},h.set(Ke,he),v=0,clearTimeout(S),(i||h.size===1)&&r("")}for(let Ke of["close","error"])F.on(Ke,Le);F.on("open",()=>{L.has(F)&&!i&&F.send({type:"challenge"})});function Mt(){let Ke=F.metadata?.ticket;if(F.metadata?.proof!==c||typeof Ke!="string"||!/^([a-f0-9]{32})$/.test(Ke)){F.close();return}let ct=m.get(Ke),Bt=ct||[1,2,3,4,5].find(xn=>!h.has(xn));if(!Bt||!ct&&p||h.has(Bt)){F.send({type:"busy",reason:ct?"retry":p?"started":"full"}),setTimeout(()=>F.close(),300);return}m.set(Ke,Bt),ue(Bt),U(he,{type:"hello",i:Bt}),t({type:"joined",resumed:!!ct},Bt),fe()}F.on("data",Ke=>{if(!(f||!Ke)){if(!he){if(!L.has(F))return;if(!i){Ke.type==="accept"&&Mt();return}if(Ke.type==="challenge"){F.send({type:"accept"});return}if(Ke.type==="busy")return Ke.reason==="retry"?ge():Be(Ke.reason==="full"?"All six places are taken.":"Match in progress. Ask the host for the next lobby.");Ke.type==="hello"&&Number.isInteger(Ke.i)&&Ke.i>=1&&Ke.i<=5&&(E=Ke.i,ue(0));return}if(h.get(he.i)===he){if(he.at=d(),Ke.type==="ping")return void U(he,{type:"pong"});if(Ke.type==="pong"){he.ack=he.at;return}if(i&&Ke.type==="seat"){E=Ke.i;return}if(i&&Ke.type==="voices"){te(Ke.list);return}if(!i&&Ke.type==="voice"){he.voice=!!Ke.on,fe();return}(i?["offer","deploy","state","waiting"].includes(Ke.type):["ready","input"].includes(Ke.type))&&t(Ke,he.i)}}})}function _t(){if(w=null,f)return;let F;try{F=y=new Peer(i?void 0:a,u)}catch{return Be("WebRTC is unavailable. Try a current browser.")}S=setTimeout(ge,18e3),F.on("open",()=>{if(!(y!==F||f))if(clearTimeout(b),i){if(!h.size&&!L.size)try{He(F.connect(a,{reliable:!0,serialization:"json",metadata:{proof:c,ticket:M}}))}catch{ge()}}else clearTimeout(S),v=0,_||(_=!0,e(l),r(""))}),F.on("connection",$=>{y===F&&!i&&L.size<10?He($):$.close()}),F.on("call",$=>{let he=O.find(Le=>Le.peer===$.peer&&Le.i<E);if(y!==F||!he||!R||x.has(he.i)||$.metadata?.proof!==c)return $.close();J(he.i,$),$.answer(R)}),F.on("error",()=>{y===F&&!h.size&&(i||!_||!F.open)&&ge()}),F.on("close",()=>{y===F&&ge()}),F.on("disconnected",()=>{if(y===F){if(!h.size)return ge();clearTimeout(b),b=setTimeout(()=>{if(y===F&&F.disconnected)try{F.reconnect()}catch{}},2100)}})}return g=setInterval(()=>{if(!i){for(let F of L)if(F.open)try{F.send({type:"challenge"})}catch{}}for(let F of h.values()){let $=d();$-F.at>18e3||$-F.ack>22e3?Pt(F):$-F.ping>=2e3&&(F.ping=$,U(F,{type:"ping"}))}},1e3),globalThis.addEventListener?.("online",Je),_t(),{send:P,url:l,close:Pe,toggle:Q,listen:()=>Promise.all([...x.values()].map(D)),online:F=>h.has(F),lock(){p=!0;let F=[...h.values()].sort(($,he)=>$.i-he.i);h.clear(),m.clear(),F.forEach(($,he)=>{$.i=he+1,h.set($.i,$),m.set($.ticket,$.i),U($,{type:"seat",i:$.i})}),fe()},get voice(){let F=[...x.values()],$=F.find(Le=>Le.el.srcObject)?.el.srcObject;return{state:I?"Cancel mic":R?O.length?F.some(Le=>Le.blocked)?"Enable audio":$?"Voice live":"Connecting":"Waiting for friend":O.length?"Join voice":"Mic off",local:R,other:$}},reset:ge,get muted(){return!R},get connected(){return!!h.size},get modern(){return!0},get busy(){return!h.size||[...h.values()].every(F=>F.c.dataChannel?.bufferedAmount>16e3)}}}var yc=[],Xp=[["#133148","#345971","#6089a3","#abd7e6"],["#172240","#334073","#736b9c","#cfcdf4"],["#162e31","#325356","#60847a","#c1ded3"]],Kn=i=>document.getElementById(i);function ku(i){if(yc[i])return yc[i];let e=Zo(i),t=document.createElement("canvas");t.width=704,t.height=1600;let n=t.getContext("2d"),s=Xp[i];n.setTransform(4,0,0,4,352,800),n.fillStyle=s[0],n.fillRect(-88,-200,176,400);for(let r=-88;r<88;r++)for(let o=-160;o<160;o++){if(Math.abs(o)<96)continue;let a=In(r,o,i);a<.2&&a>-.7||(n.fillStyle=a<0?"#0c2235":s[a>12?2:1],n.globalAlpha=a<0?.8:Math.min(1,.28+a/25+(a%3<.55?.26:0)),n.fillRect(r,o,1,1))}n.globalAlpha=1;for(let r of[...e.walls,...e.ceilings])r.k!=="vault"&&(n.fillStyle=r.k==="pine"?"#59a193":r.k==="freight"?"#cd875b":r.k==="cliff"?s[1]:r.k==="rock"?s[2]:s[3],r.k==="pine"?(n.beginPath(),n.arc(r.x,r.z,1.6,0,Math.PI*2),n.fill()):n.fillRect(r.x-r.w,r.z-r.d,r.w*2,r.d*2));n.strokeStyle="#e4f5ff36",n.lineWidth=.36;for(let r=-88;r<88;r+=22)n.strokeRect(r,-200,.02,400);for(let r=-200;r<200;r+=25)n.strokeRect(-88,r,176,.02);for(let r of e.caves)n.fillStyle="#07121ccc",n.fillRect(r.x-r.w,r.z-r.d,r.w*2,r.d*2),n.fillStyle="#9be4f5",n.font="bold 7px Arial",n.textAlign="center",n.fillText("CAVE",r.x,r.z+2);for(let r of e.roofs)(r.tower||r.crane)&&(n.fillStyle="#112b3a",n.font="bold 8px Arial",n.textAlign="center",n.fillText(r.crane?"C":"\u271B",r.x,r.z+2.7));return yc[i]=t,t}function Gu(){for(let i=0;i<3;i++){let e=Kn("sector"+i),t=e.getContext("2d");t.setTransform(0,1,-1,0,400,0),t.drawImage(ku(i),0,0,176,400)}}function Vu(){let i,e,t=0,n,s,r,o=Kn("targetMap"),a=o.getContext("2d");function c(){r==="burn"&&(e.x=Ye(e.x,-71,71),e.z=Ye(e.z,-195,195)),a.setTransform(1,0,0,1,0,0),a.drawImage(ku(n.map),0,0),a.setTransform(4,0,0,4,352,800);function u(h,m,x,y,f=1.2){a.beginPath(),a.arc(h.x,h.z,m,0,Math.PI*2),a.fillStyle=x,a.fill(),a.strokeStyle=y,a.lineWidth=f,a.stroke()}if(r==="burn")a.fillStyle="#fd6b27a6",a.strokeStyle="#ffb958",a.lineWidth=1.1,a.fillRect(e.x-17,e.z-5,34,10),a.strokeRect(e.x-17,e.z-5,34,10);else if(r==="drop"){u(e,11,"#00fdeb48","#78fff4",1.1);for(let[h,m]of[[0,-5],[5,4],[-5,4]])u({x:e.x+h,z:e.z+m},1.4,"#afffff","#123337",.4)}else{u(e,js,"#ff9d262e","#ffb958",1);for(let[h,m]of mc)u({x:e.x+h,z:e.z+m},.95,"#ffb243","#ffd698",.3)}let d=n.players[s];u(d,4,"#45f5fe","#052c37"),u(i,5,"#ff4439","#fff"),u(i,8,"transparent","#ff4938",1.2),a.strokeStyle="#ffbc55",a.lineWidth=1.55;for(let h=0;h<4;h++)a.save(),a.translate(e.x,e.z),a.rotate(h*Math.PI/2),a.beginPath(),a.moveTo(0,10),a.lineTo(0,21),a.stroke(),a.restore();Kn("targetReadout").textContent=le(e,i)<1?"On enemy marker":Math.round(le(e,i))+" m from marker"}function l(u){let d=o.getBoundingClientRect();e=pu((u.clientX-d.left)/d.width,(u.clientY-d.top)/d.height),c()}return o.onpointerdown=u=>{o.setPointerCapture?.(u.pointerId),l(u)},o.onpointermove=u=>{o.hasPointerCapture?.(u.pointerId)&&l(u)},o.onclick=l,Kn("recenter").onclick=()=>{e={...i},c()},{get point(){return{x:e.x,z:e.z}},open(u,d,h){r=h;let m=r==="drop",x=r==="burn",y=m?"Squad drop":x?"Napalm":"Artillery";Kn("mission").textContent=y,Kn("targeting").setAttribute("aria-label",y+" targeting"),o.setAttribute("aria-label","Select "+y.toLowerCase()+" location"),Kn("launchData").textContent=m?"3 paratroopers \xB7 65s deployment":x?"34 m fire line \xB7 Burns for 9s":"6 missiles / 3.2 s to impact",Kn("targetHelp").textContent=m?"Tap a drop zone. Your squad lands on clear ground nearby and engages the enemy. You\u2019re in blue.":x?"Tap to place the fire line. It ignites in 2.4 seconds. Bunkers and caves provide cover.":"Tap the map to aim. The red marker shows your last enemy sighting. You\u2019re in blue.",Kn("sendStrike").textContent=m?"Deploy squad":x?"Call napalm":"Fire 6 missiles";let f=Sn(u,u.players[d]);if((n!==u||u.time-i.at>=15||i.i!==f.i||i.life!==f.life)&&(i={i:f.i,x:f.x,z:f.z,at:u.time,life:f.life}),n=u,s=d,e={...i},t=-1,m){let p=u.players[d];e={x:Ye(p.x+Math.sin(p.yaw)*13,-83,83),z:Ye(p.z-Math.cos(p.yaw)*13,-195,195)}}Kn("targetName").textContent=Jn[u.map],Kn("targeting").hidden=!1,c()},nudge(u,d){e={x:Ye(e.x+u,-88,88),z:Ye(e.z+d,-200,200)},c()},tick(u){u-t<.2||(t=u,Kn("fixAge").textContent="Enemy position \xB7 "+Math.floor(u-i.at)+"s ago",c())}}}function Hu(i,e,t,n){let s=new Set,r=null,o=new Set,a=new Map,c=0,l=0,u=0,d=0,h={touch:navigator.maxTouchPoints>0,yaw:0,pitch:0,s:0,m:0,low:!1,zoom:!1,fire:!1,seq:0},m=g=>document.getElementById(g);function x(){y(),s.clear(),r=null,o.clear(),a.clear(),u=d=0,m("pad").firstElementChild.style.transform="",Object.assign(h,{s:0,m:0,prone:!1,lean:0,tilt:0,zoom:!1,fire:!1,dash:!1,command:!1,swap:!1})}function y(){h.frag=h.plastic=!1,h.drop=h.burn=h.salvo=null,h.blink=!1,h.blizzard=h.launch=h.skill=h.infra=h.call=h.use=h.change=h.select=h.reload=h.command=h.swap=!1}function f(){return h.lean=s.has("Comma")?-1:s.has("Period")?1:h.tilt||0,h.run=h.dash||s.has("ShiftLeft")||s.has("Space"),h.s=Ye(u+Number(s.has("KeyD")||s.has("ArrowRight"))-Number(s.has("KeyA")||s.has("ArrowLeft")),-1,1),h.m=Ye(d+Number(s.has("KeyW")||s.has("ArrowUp"))-Number(s.has("KeyS")||s.has("ArrowDown")),-1,1),h}function p(g,M){let E=(h.zoom?h.precise?.16:.48:1)*(h.touch?4.3/Math.max(innerWidth,640):.0037);h.yaw+=g*E,h.pitch=Ye(h.pitch-M*E*.62,-1.28,1.28)}function _(){h.fire=!0,h.seq++}addEventListener("keydown",g=>{if(!(!i()||g.repeat))switch(s.add(g.code),g.code){case"Escape":case"KeyP":e();break;case"Digit1":case"Digit2":case"Digit3":case"Digit4":h.select=+g.code[5];break;case"KeyC":b();break;case"KeyL":v();break;case"KeyT":t();break;case"KeyQ":h.command=!0;break;case"KeyB":h.skill=!0;break;case"KeyI":h.infra=!0;break;case"KeyJ":h.blink=!0;break;case"KeyV":h.blizzard=!0;break;case"Digit6":h.frag=!0;break;case"Digit7":h.plastic=!0;break;case"Digit5":h.launch=!0;break;case"KeyH":h.call=!0;break;case"KeyE":h.use=!0;break;case"KeyG":h.change=!0;break;case"KeyR":h.reload=!0;break;case"KeyM":n();break;case"KeyF":_();break;case"KeyZ":h.zoom=!h.zoom;break}}),addEventListener("keyup",g=>{s.delete(g.code),g.code==="KeyF"&&(h.fire=o.size>0)}),addEventListener("contextmenu",g=>{i()&&g.preventDefault()}),addEventListener("pointerdown",g=>{if(!i())return;let M=g.target.closest("button")?.id,E=M==="blast"||M==="blastLeft";if(M&&!E)return;if(g.pointerType==="mouse"){if(g.button===2){h.zoom=!0;return}!E&&!document.pointerLockElement&&m("world").requestPointerLock?.()?.catch?.(()=>{})}let R=h.rightStick?g.clientX>innerWidth*.6:g.clientX<innerWidth*.4;if(g.pointerType!=="mouse"&&!M&&R&&r===null){r=g.pointerId;let I=m("pad").getBoundingClientRect();c=g.clientX,l=g.clientY,g.target.closest("#pad")&&(c=I.left+I.width/2,l=I.top+I.height/2,w(g));return}(E||g.pointerType==="mouse")&&(o.add(g.pointerId),_()),a.set(g.pointerId,{x:g.clientX,y:g.clientY,threshold:E?5:0})});function w(g){let M=g.clientX-c,E=g.clientY-l,R=Math.max(m("pad").clientWidth*.32,Math.hypot(M,E),1);u=M/R,d=-E/R,m("pad").firstElementChild.style.transform="translate("+u*72+"%,"+-d*72+"%)"}addEventListener("pointermove",g=>{if(i())if(g.pointerId===r)w(g);else if(document.pointerLockElement)p(g.movementX,g.movementY);else{let M=a.get(g.pointerId);if(!M||Math.hypot(g.clientX-M.x,g.clientY-M.y)<M.threshold)return;p(g.clientX-M.x,g.clientY-M.y),M.x=g.clientX,M.y=g.clientY,M.threshold=0}});function S(g){g.pointerId===r&&(r=null,u=d=0,m("pad").firstElementChild.style.transform=""),a.delete(g.pointerId),o.delete(g.pointerId)&&(h.fire=o.size>0||s.has("KeyF")),g.button===2&&(h.zoom=!1)}addEventListener("pointerup",S),addEventListener("pointercancel",S),addEventListener("blur",x),document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&i()&&e()});function b(){h.low=!h.low,h.prone=!1}function v(){h.prone=!h.prone,h.low=!1}m("prone").onpointerdown=v;for(let[g,M]of[["leftPeek",-1],["rightPeek",1]])m(g).onpointerdown=()=>h.tilt=h.tilt===M?0:M;m("duck").onpointerdown=b,m("dash").onpointerdown=()=>h.dash=!h.dash,m("scope").onpointerdown=()=>h.zoom=!h.zoom;for(let g of["frag","plastic"])m(g).onclick=()=>{i()&&(h[g]=!0)};return m("order").onclick=()=>h.command=!0,m("ammo").onclick=()=>h.swap=!0,{state:h,clear:x,spend:y,read:f}}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var _f=0,Kc=1,vf=2;var Bs=1,Mf=2,Fr=3,ms=0,vn=1,en=2,ks=0,Or=1,Gs=2,$c=3,jc=4,bf=5;var Vs=100,Sf=101,wf=102,Tf=103,Af=104,Ef=200,Cf=201,Rf=202,If=203,Qc=204,eh=205,Pf=206,Lf=207,Df=208,Nf=209,Uf=210,Ff=211,Of=212,zf=213,Bf=214,Ca=0,Ra=1,Ia=2,vr=3,Pa=4,La=5,Da=6,Na=7,il=0,kf=1,Gf=2,bi=0,th=1,nh=2,ih=3,sh=4,rh=5,oh=6,ah=7;var lh=300,Hs=301,zr=302,sl=303,rl=304,as=1e3,yi=1001,ls=1002,pn=1003,Vf=1004;var Mo=1005;var _n=1006,ol=1007;var Wi=1008;var Gn=1009,ch=1010,hh=1011,Br=1012,al=1013,fi=1014,ei=1015,di=1016,ll=1017,cl=1018,Ws=1020,uh=35902,fh=35899,dh=1021,ph=1022,pi=1023,zi=1026,Xi=1027,kr=1028,hl=1029,gs=1030,ul=1031;var fl=1033,bo=33776,So=33777,wo=33778,To=33779,dl=35840,pl=35841,ml=35842,gl=35843,xl=36196,yl=37492,_l=37496,vl=37488,Ml=37489,Ao=37490,bl=37491,Sl=37808,wl=37809,Tl=37810,Al=37811,El=37812,Cl=37813,Rl=37814,Il=37815,Pl=37816,Ll=37817,Dl=37818,Nl=37819,Ul=37820,Fl=37821,Ol=36492,zl=36494,Bl=36495,kl=36283,Gl=36284,Eo=36285,Vl=36286;var to=2300,Ua=2301,Ta=2302,Gc=2303,Vc=2400,Hc=2401,Wc=2402;var Hf=3200;var Hl=0,Wf=1,qi="",Zt="srgb",no="srgb-linear",io="linear",It="srgb";var Aa=7680;var Xf=519,qf=512,Yf=513,Zf=514,mh=515,Jf=516,Kf=517,gh=518,xh=519,$f=35044;var yh="300 es",jn=2e3,Mr=2001;function qp(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Yp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function br(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function jf(){let i=br("canvas");return i.style.display="block",i}var Wu={},Sr=null;function _h(...i){let e="THREE."+i.shift();Sr?Sr("log",e,...i):console.log(e,...i)}function Qf(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function $e(...i){i=Qf(i);let e="THREE."+i.shift();if(Sr)Sr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Qe(...i){i=Qf(i);let e="THREE."+i.shift();if(Sr)Sr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function eo(...i){let e=i.join(" ");e in Wu||(Wu[e]=!0,$e(...i))}function ed(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var td={[Ca]:Ca,[Ia]:Da,[Pa]:Pa,[vr]:La,[Ra]:Ra,[Da]:Ia,[Na]:Na,[La]:vr},_i=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},wn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var _c=Math.PI/180,Fa=180/Math.PI;function Co(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(wn[i&255]+wn[i>>8&255]+wn[i>>16&255]+wn[i>>24&255]+"-"+wn[e&255]+wn[e>>8&255]+"-"+wn[e>>16&15|64]+wn[e>>24&255]+"-"+wn[t&63|128]+wn[t>>8&255]+"-"+wn[t>>16&255]+wn[t>>24&255]+wn[n&255]+wn[n>>8&255]+wn[n>>16&255]+wn[n>>24&255]).toLowerCase()}function vt(i,e,t){return Math.max(e,Math.min(t,i))}function Zp(i,e){return(i%e+e)%e}function vc(i,e,t){return(1-t)*i+t*e}function nd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function vh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Jp(i,e){if(e.constructor===Float32Array)return i;let t=vh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Kp(i,e){if(e.constructor===Float32Array)return i;let t=vh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Th=class Th{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=vt(this.x,e.x,t.x),this.y=vt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=vt(this.x,e,t),this.y=vt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(vt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(vt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Th.prototype.isVector2=!0;var at=Th,vi=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],u=n[s+2],d=n[s+3],h=r[o+0],m=r[o+1],x=r[o+2],y=r[o+3];if(d!==y||c!==h||l!==m||u!==x){let f=c*h+l*m+u*x+d*y;f<0&&(h=-h,m=-m,x=-x,y=-y,f=-f);let p=1-a;if(f<.9995){let _=Math.acos(f),w=Math.sin(_);p=Math.sin(p*_)/w,a=Math.sin(a*_)/w,c=c*p+h*a,l=l*p+m*a,u=u*p+x*a,d=d*p+y*a}else{c=c*p+h*a,l=l*p+m*a,u=u*p+x*a,d=d*p+y*a;let _=1/Math.sqrt(c*c+l*l+u*u+d*d);c*=_,l*=_,u*=_,d*=_}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],u=n[s+3],d=r[o],h=r[o+1],m=r[o+2],x=r[o+3];return e[t]=a*x+u*d+c*m-l*h,e[t+1]=c*x+u*h+l*d-a*m,e[t+2]=l*x+u*m+a*h-c*d,e[t+3]=u*x-a*d-c*h-l*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(s/2),d=a(r/2),h=c(n/2),m=c(s/2),x=c(r/2);switch(o){case"XYZ":this._x=h*u*d+l*m*x,this._y=l*m*d-h*u*x,this._z=l*u*x+h*m*d,this._w=l*u*d-h*m*x;break;case"YXZ":this._x=h*u*d+l*m*x,this._y=l*m*d-h*u*x,this._z=l*u*x-h*m*d,this._w=l*u*d+h*m*x;break;case"ZXY":this._x=h*u*d-l*m*x,this._y=l*m*d+h*u*x,this._z=l*u*x+h*m*d,this._w=l*u*d-h*m*x;break;case"ZYX":this._x=h*u*d-l*m*x,this._y=l*m*d+h*u*x,this._z=l*u*x-h*m*d,this._w=l*u*d+h*m*x;break;case"YZX":this._x=h*u*d+l*m*x,this._y=l*m*d+h*u*x,this._z=l*u*x-h*m*d,this._w=l*u*d-h*m*x;break;case"XZY":this._x=h*u*d-l*m*x,this._y=l*m*d-h*u*x,this._z=l*u*x+h*m*d,this._w=l*u*d+h*m*x;break;default:$e("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],d=t[10],h=n+a+d;if(h>0){let m=.5/Math.sqrt(h+1);this._w=.25/m,this._x=(u-c)*m,this._y=(r-l)*m,this._z=(o-s)*m}else if(n>a&&n>d){let m=2*Math.sqrt(1+n-a-d);this._w=(u-c)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+l)/m}else if(a>d){let m=2*Math.sqrt(1+a-n-d);this._w=(r-l)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(c+u)/m}else{let m=2*Math.sqrt(1+d-n-a);this._w=(o-s)/m,this._x=(r+l)/m,this._y=(c+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(vt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-s*a,this._w=o*u-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let c=1-t;if(a<.9995){let l=Math.acos(a),u=Math.sin(l);c=Math.sin(c*l)/u,t=Math.sin(t*l)/u,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Ah=class Ah{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Xu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Xu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),u=2*(a*t-r*s),d=2*(r*n-o*t);return this.x=t+c*l+o*d-a*u,this.y=n+c*u+a*l-r*d,this.z=s+c*d+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=vt(this.x,e.x,t.x),this.y=vt(this.y,e.y,t.y),this.z=vt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=vt(this.x,e,t),this.y=vt(this.y,e,t),this.z=vt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(vt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Mc.copy(this).projectOnVector(e),this.sub(Mc)}reflect(e){return this.sub(Mc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(vt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Ah.prototype.isVector3=!0;var X=Ah,Mc=new X,Xu=new vi,Eh=class Eh{constructor(e,t,n,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],d=n[7],h=n[2],m=n[5],x=n[8],y=s[0],f=s[3],p=s[6],_=s[1],w=s[4],S=s[7],b=s[2],v=s[5],g=s[8];return r[0]=o*y+a*_+c*b,r[3]=o*f+a*w+c*v,r[6]=o*p+a*S+c*g,r[1]=l*y+u*_+d*b,r[4]=l*f+u*w+d*v,r[7]=l*p+u*S+d*g,r[2]=h*y+m*_+x*b,r[5]=h*f+m*w+x*v,r[8]=h*p+m*S+x*g,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*r*u+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],d=u*o-a*l,h=a*c-u*r,m=l*r-o*c,x=t*d+n*h+s*m;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/x;return e[0]=d*y,e[1]=(s*l-u*n)*y,e[2]=(a*n-s*o)*y,e[3]=h*y,e[4]=(u*t-s*c)*y,e[5]=(s*r-a*t)*y,e[6]=m*y,e[7]=(n*c-l*t)*y,e[8]=(o*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return eo("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(bc.makeScale(e,t)),this}rotate(e){return eo("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(bc.makeRotation(-e)),this}translate(e,t){return eo("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(bc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Eh.prototype.isMatrix3=!0;var et=Eh,bc=new et,qu=new et().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Yu=new et().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function $p(){let i={enabled:!0,workingColorSpace:no,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===It&&(s.r=Oi(s.r),s.g=Oi(s.g),s.b=Oi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===It&&(s.r=_r(s.r),s.g=_r(s.g),s.b=_r(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===qi?io:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[no]:{primaries:e,whitePoint:n,transfer:io,toXYZ:qu,fromXYZ:Yu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Zt},outputColorSpaceConfig:{drawingBufferColorSpace:Zt}},[Zt]:{primaries:e,whitePoint:n,transfer:It,toXYZ:qu,fromXYZ:Yu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Zt}}}),i}var xt=$p();function Oi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function _r(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var sr,Oa=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{sr===void 0&&(sr=br("canvas")),sr.width=e.width,sr.height=e.height;let s=sr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=sr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=br("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Oi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Oi(t[n]/255)*255):t[n]=Oi(t[n]);return{data:t,width:e.width,height:e.height}}else return $e("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},jp=0,wr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:jp++}),this.uuid=Co(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Sc(s[o].image)):r.push(Sc(s[o]))}else r=Sc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Sc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Oa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:($e("Texture: Unable to serialize Texture."),{})}var Qp=0,wc=new X,An=class i extends _i{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=yi,s=yi,r=_n,o=Wi,a=pi,c=Gn,l=i.DEFAULT_ANISOTROPY,u=qi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Qp++}),this.uuid=Co(),this.name="",this.source=new wr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new at(0,0),this.repeat=new at(1,1),this.center=new at(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new et,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(wc).x}get height(){return this.source.getSize(wc).y}get depth(){return this.source.getSize(wc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){$e(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){$e(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==lh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case as:e.x=e.x-Math.floor(e.x);break;case yi:e.x=e.x<0?0:1;break;case ls:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case as:e.y=e.y-Math.floor(e.y);break;case yi:e.y=e.y<0?0:1;break;case ls:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};An.DEFAULT_IMAGE=null;An.DEFAULT_MAPPING=lh;An.DEFAULT_ANISOTROPY=1;var Ch=class Ch{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],u=c[4],d=c[8],h=c[1],m=c[5],x=c[9],y=c[2],f=c[6],p=c[10];if(Math.abs(u-h)<.01&&Math.abs(d-y)<.01&&Math.abs(x-f)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+y)<.1&&Math.abs(x+f)<.1&&Math.abs(l+m+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(l+1)/2,S=(m+1)/2,b=(p+1)/2,v=(u+h)/4,g=(d+y)/4,M=(x+f)/4;return w>S&&w>b?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=v/n,r=g/n):S>b?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=v/s,r=M/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=g/r,s=M/r),this.set(n,s,r,t),this}let _=Math.sqrt((f-x)*(f-x)+(d-y)*(d-y)+(h-u)*(h-u));return Math.abs(_)<.001&&(_=1),this.x=(f-x)/_,this.y=(d-y)/_,this.z=(h-u)/_,this.w=Math.acos((l+m+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=vt(this.x,e.x,t.x),this.y=vt(this.y,e.y,t.y),this.z=vt(this.z,e.z,t.z),this.w=vt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=vt(this.x,e,t),this.y=vt(this.y,e,t),this.z=vt(this.z,e,t),this.w=vt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(vt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Ch.prototype.isVector4=!0;var Ht=Ch,za=class extends _i{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_n,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ht(0,0,e,t),this.scissorTest=!1,this.viewport=new Ht(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new An({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:_n,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new wr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Nn=class extends za{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},so=class extends An{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ba=class extends An{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var nl=class nl{constructor(e,t,n,s,r,o,a,c,l,u,d,h,m,x,y,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,u,d,h,m,x,y,f)}set(e,t,n,s,r,o,a,c,l,u,d,h,m,x,y,f){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=u,p[10]=d,p[14]=h,p[3]=m,p[7]=x,p[11]=y,p[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new nl().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/rr.setFromMatrixColumn(e,0).length(),r=1/rr.setFromMatrixColumn(e,1).length(),o=1/rr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let h=o*u,m=o*d,x=a*u,y=a*d;t[0]=c*u,t[4]=-c*d,t[8]=l,t[1]=m+x*l,t[5]=h-y*l,t[9]=-a*c,t[2]=y-h*l,t[6]=x+m*l,t[10]=o*c}else if(e.order==="YXZ"){let h=c*u,m=c*d,x=l*u,y=l*d;t[0]=h+y*a,t[4]=x*a-m,t[8]=o*l,t[1]=o*d,t[5]=o*u,t[9]=-a,t[2]=m*a-x,t[6]=y+h*a,t[10]=o*c}else if(e.order==="ZXY"){let h=c*u,m=c*d,x=l*u,y=l*d;t[0]=h-y*a,t[4]=-o*d,t[8]=x+m*a,t[1]=m+x*a,t[5]=o*u,t[9]=y-h*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let h=o*u,m=o*d,x=a*u,y=a*d;t[0]=c*u,t[4]=x*l-m,t[8]=h*l+y,t[1]=c*d,t[5]=y*l+h,t[9]=m*l-x,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let h=o*c,m=o*l,x=a*c,y=a*l;t[0]=c*u,t[4]=y-h*d,t[8]=x*d+m,t[1]=d,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=m*d+x,t[10]=h-y*d}else if(e.order==="XZY"){let h=o*c,m=o*l,x=a*c,y=a*l;t[0]=c*u,t[4]=-d,t[8]=l*u,t[1]=h*d+y,t[5]=o*u,t[9]=m*d-x,t[2]=x*d-m,t[6]=a*u,t[10]=y*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(em,e,tm)}lookAt(e,t,n){let s=this.elements;return Wn.subVectors(e,t),Wn.lengthSq()===0&&(Wn.z=1),Wn.normalize(),ts.crossVectors(n,Wn),ts.lengthSq()===0&&(Math.abs(n.z)===1?Wn.x+=1e-4:Wn.z+=1e-4,Wn.normalize(),ts.crossVectors(n,Wn)),ts.normalize(),na.crossVectors(Wn,ts),s[0]=ts.x,s[4]=na.x,s[8]=Wn.x,s[1]=ts.y,s[5]=na.y,s[9]=Wn.y,s[2]=ts.z,s[6]=na.z,s[10]=Wn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],d=n[5],h=n[9],m=n[13],x=n[2],y=n[6],f=n[10],p=n[14],_=n[3],w=n[7],S=n[11],b=n[15],v=s[0],g=s[4],M=s[8],E=s[12],R=s[1],I=s[5],N=s[9],O=s[13],L=s[2],H=s[6],B=s[10],U=s[14],P=s[3],D=s[7],J=s[11],te=s[15];return r[0]=o*v+a*R+c*L+l*P,r[4]=o*g+a*I+c*H+l*D,r[8]=o*M+a*N+c*B+l*J,r[12]=o*E+a*O+c*U+l*te,r[1]=u*v+d*R+h*L+m*P,r[5]=u*g+d*I+h*H+m*D,r[9]=u*M+d*N+h*B+m*J,r[13]=u*E+d*O+h*U+m*te,r[2]=x*v+y*R+f*L+p*P,r[6]=x*g+y*I+f*H+p*D,r[10]=x*M+y*N+f*B+p*J,r[14]=x*E+y*O+f*U+p*te,r[3]=_*v+w*R+S*L+b*P,r[7]=_*g+w*I+S*H+b*D,r[11]=_*M+w*N+S*B+b*J,r[15]=_*E+w*O+S*U+b*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],d=e[6],h=e[10],m=e[14],x=e[3],y=e[7],f=e[11],p=e[15],_=c*m-l*h,w=a*m-l*d,S=a*h-c*d,b=o*m-l*u,v=o*h-c*u,g=o*d-a*u;return t*(y*_-f*w+p*S)-n*(x*_-f*b+p*v)+s*(x*w-y*b+p*g)-r*(x*S-y*v+f*g)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],c=e[2],l=e[6],u=e[10];return t*(o*u-a*l)-n*(r*u-a*c)+s*(r*l-o*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],d=e[9],h=e[10],m=e[11],x=e[12],y=e[13],f=e[14],p=e[15],_=t*a-n*o,w=t*c-s*o,S=t*l-r*o,b=n*c-s*a,v=n*l-r*a,g=s*l-r*c,M=u*y-d*x,E=u*f-h*x,R=u*p-m*x,I=d*f-h*y,N=d*p-m*y,O=h*p-m*f,L=_*O-w*N+S*I+b*R-v*E+g*M;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/L;return e[0]=(a*O-c*N+l*I)*H,e[1]=(s*N-n*O-r*I)*H,e[2]=(y*g-f*v+p*b)*H,e[3]=(h*v-d*g-m*b)*H,e[4]=(c*R-o*O-l*E)*H,e[5]=(t*O-s*R+r*E)*H,e[6]=(f*S-x*g-p*w)*H,e[7]=(u*g-h*S+m*w)*H,e[8]=(o*N-a*R+l*M)*H,e[9]=(n*R-t*N-r*M)*H,e[10]=(x*v-y*S+p*_)*H,e[11]=(d*S-u*v-m*_)*H,e[12]=(a*E-o*I-c*M)*H,e[13]=(t*I-n*E+s*M)*H,e[14]=(y*w-x*b-f*_)*H,e[15]=(u*b-d*w+h*_)*H,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+n,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,d=a+a,h=r*l,m=r*u,x=r*d,y=o*u,f=o*d,p=a*d,_=c*l,w=c*u,S=c*d,b=n.x,v=n.y,g=n.z;return s[0]=(1-(y+p))*b,s[1]=(m+S)*b,s[2]=(x-w)*b,s[3]=0,s[4]=(m-S)*v,s[5]=(1-(h+p))*v,s[6]=(f+_)*v,s[7]=0,s[8]=(x+w)*g,s[9]=(f-_)*g,s[10]=(1-(h+y))*g,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=rr.set(s[0],s[1],s[2]).length(),a=rr.set(s[4],s[5],s[6]).length(),c=rr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),li.copy(this);let l=1/o,u=1/a,d=1/c;return li.elements[0]*=l,li.elements[1]*=l,li.elements[2]*=l,li.elements[4]*=u,li.elements[5]*=u,li.elements[6]*=u,li.elements[8]*=d,li.elements[9]*=d,li.elements[10]*=d,t.setFromRotationMatrix(li),n.x=o,n.y=a,n.z=c,this}makePerspective(e,t,n,s,r,o,a=jn,c=!1){let l=this.elements,u=2*r/(t-e),d=2*r/(n-s),h=(t+e)/(t-e),m=(n+s)/(n-s),x,y;if(c)x=r/(o-r),y=o*r/(o-r);else if(a===jn)x=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===Mr)x=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=d,l[9]=m,l[13]=0,l[2]=0,l[6]=0,l[10]=x,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=jn,c=!1){let l=this.elements,u=2/(t-e),d=2/(n-s),h=-(t+e)/(t-e),m=-(n+s)/(n-s),x,y;if(c)x=1/(o-r),y=o/(o-r);else if(a===jn)x=-2/(o-r),y=-(o+r)/(o-r);else if(a===Mr)x=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=d,l[9]=0,l[13]=m,l[2]=0,l[6]=0,l[10]=x,l[14]=y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};nl.prototype.isMatrix4=!0;var Ft=nl,rr=new X,li=new Ft,em=new X(0,0,0),tm=new X(1,1,1),ts=new X,na=new X,Wn=new X,Zu=new Ft,Ju=new vi,Bi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],d=s[2],h=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(vt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-vt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(vt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-vt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(vt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-vt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,m),this._y=0);break;default:$e("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Zu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Zu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ju.setFromEuler(this),this.setFromQuaternion(Ju,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Bi.DEFAULT_ORDER="XYZ";var ro=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},nm=0,Ku=new X,or=new vi,Pi=new Ft,ia=new X,Zr=new X,im=new X,sm=new vi,$u=new X(1,0,0),ju=new X(0,1,0),Qu=new X(0,0,1),ef={type:"added"},rm={type:"removed"},ar={type:"childadded",child:null},Tc={type:"childremoved",child:null},Qt=class i extends _i{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:nm++}),this.uuid=Co(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new X,t=new Bi,n=new vi,s=new X(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ft},normalMatrix:{value:new et}}),this.matrix=new Ft,this.matrixWorld=new Ft,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ro,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return or.setFromAxisAngle(e,t),this.quaternion.multiply(or),this}rotateOnWorldAxis(e,t){return or.setFromAxisAngle(e,t),this.quaternion.premultiply(or),this}rotateX(e){return this.rotateOnAxis($u,e)}rotateY(e){return this.rotateOnAxis(ju,e)}rotateZ(e){return this.rotateOnAxis(Qu,e)}translateOnAxis(e,t){return Ku.copy(e).applyQuaternion(this.quaternion),this.position.add(Ku.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis($u,e)}translateY(e){return this.translateOnAxis(ju,e)}translateZ(e){return this.translateOnAxis(Qu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Pi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ia.copy(e):ia.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Zr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pi.lookAt(Zr,ia,this.up):Pi.lookAt(ia,Zr,this.up),this.quaternion.setFromRotationMatrix(Pi),s&&(Pi.extractRotation(s.matrixWorld),or.setFromRotationMatrix(Pi),this.quaternion.premultiply(or.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Qe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ef),ar.child=e,this.dispatchEvent(ar),ar.child=null):Qe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(rm),Tc.child=e,this.dispatchEvent(Tc),Tc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Pi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Pi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Pi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ef),ar.child=e,this.dispatchEvent(ar),ar.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zr,e,im),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zr,sm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let d=c[l];r(e.shapes,d)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),d=o(e.shapes),h=o(e.skeletons),m=o(e.animations),x=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),m.length>0&&(n.animations=m),x.length>0&&(n.nodes=x)}return n.object=s,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Qt.DEFAULT_UP=new X(0,1,0);Qt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Qt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Fi=class extends Qt{constructor(){super(),this.isGroup=!0,this.type="Group"}},om={type:"move"},Tr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Fi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Fi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Fi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let y of e.hand.values()){let f=t.getJointPose(y,n),p=this._getHandJoint(l,y);f!==null&&(p.matrix.fromArray(f.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=f.radius),p.visible=f!==null}let u=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],h=u.position.distanceTo(d.position),m=.02,x=.005;l.inputState.pinching&&h>m+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=m-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(om)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Fi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},id={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ns={h:0,s:0,l:0},sa={h:0,s:0,l:0};function Ac(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var je=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Zt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,xt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=xt.workingColorSpace){return this.r=e,this.g=t,this.b=n,xt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=xt.workingColorSpace){if(e=Zp(e,1),t=vt(t,0,1),n=vt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Ac(o,r,e+1/3),this.g=Ac(o,r,e),this.b=Ac(o,r,e-1/3)}return xt.colorSpaceToWorking(this,s),this}setStyle(e,t=Zt){function n(r){r!==void 0&&parseFloat(r)<1&&$e("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:$e("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);$e("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Zt){let n=id[e.toLowerCase()];return n!==void 0?this.setHex(n,t):$e("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Oi(e.r),this.g=Oi(e.g),this.b=Oi(e.b),this}copyLinearToSRGB(e){return this.r=_r(e.r),this.g=_r(e.g),this.b=_r(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Zt){return xt.workingToColorSpace(Tn.copy(this),e),Math.round(vt(Tn.r*255,0,255))*65536+Math.round(vt(Tn.g*255,0,255))*256+Math.round(vt(Tn.b*255,0,255))}getHexString(e=Zt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=xt.workingColorSpace){xt.workingToColorSpace(Tn.copy(this),t);let n=Tn.r,s=Tn.g,r=Tn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let d=o-a;switch(l=u<=.5?d/(o+a):d/(2-o-a),o){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=xt.workingColorSpace){return xt.workingToColorSpace(Tn.copy(this),t),e.r=Tn.r,e.g=Tn.g,e.b=Tn.b,e}getStyle(e=Zt){xt.workingToColorSpace(Tn.copy(this),e);let t=Tn.r,n=Tn.g,s=Tn.b;return e!==Zt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ns),this.setHSL(ns.h+e,ns.s+t,ns.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ns),e.getHSL(sa);let n=vc(ns.h,sa.h,t),s=vc(ns.s,sa.s,t),r=vc(ns.l,sa.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Tn=new je;je.NAMES=id;var oo=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new je(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Ar=class extends Qt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Bi,this.environmentIntensity=1,this.environmentRotation=new Bi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ci=new X,Li=new X,Ec=new X,Di=new X,lr=new X,cr=new X,tf=new X,Cc=new X,Rc=new X,Ic=new X,Pc=new Ht,Lc=new Ht,Dc=new Ht,os=class i{constructor(e=new X,t=new X,n=new X){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ci.subVectors(e,t),s.cross(ci);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ci.subVectors(s,t),Li.subVectors(n,t),Ec.subVectors(e,t);let o=ci.dot(ci),a=ci.dot(Li),c=ci.dot(Ec),l=Li.dot(Li),u=Li.dot(Ec),d=o*l-a*a;if(d===0)return r.set(0,0,0),null;let h=1/d,m=(l*c-a*u)*h,x=(o*u-a*c)*h;return r.set(1-m-x,x,m)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Di)===null?!1:Di.x>=0&&Di.y>=0&&Di.x+Di.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,Di)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Di.x),c.addScaledVector(o,Di.y),c.addScaledVector(a,Di.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return Pc.setScalar(0),Lc.setScalar(0),Dc.setScalar(0),Pc.fromBufferAttribute(e,t),Lc.fromBufferAttribute(e,n),Dc.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Pc,r.x),o.addScaledVector(Lc,r.y),o.addScaledVector(Dc,r.z),o}static isFrontFacing(e,t,n,s){return ci.subVectors(n,t),Li.subVectors(e,t),ci.cross(Li).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ci.subVectors(this.c,this.b),Li.subVectors(this.a,this.b),ci.cross(Li).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;lr.subVectors(s,n),cr.subVectors(r,n),Cc.subVectors(e,n);let c=lr.dot(Cc),l=cr.dot(Cc);if(c<=0&&l<=0)return t.copy(n);Rc.subVectors(e,s);let u=lr.dot(Rc),d=cr.dot(Rc);if(u>=0&&d<=u)return t.copy(s);let h=c*d-u*l;if(h<=0&&c>=0&&u<=0&&c-u>0)return o=c/(c-u),t.copy(n).addScaledVector(lr,o);Ic.subVectors(e,r);let m=lr.dot(Ic),x=cr.dot(Ic);if(x>=0&&m<=x)return t.copy(r);let y=m*l-c*x;if(y<=0&&l>=0&&x<=0)return a=l/(l-x),t.copy(n).addScaledVector(cr,a);let f=u*x-m*d;if(f<=0&&d-u>=0&&m-x>=0)return tf.subVectors(r,s),a=(d-u)/(d-u+(m-x)),t.copy(s).addScaledVector(tf,a);let p=1/(f+y+h);return o=y*p,a=h*p,t.copy(n).addScaledVector(lr,o).addScaledVector(cr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Mi=class{constructor(e=new X(1/0,1/0,1/0),t=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(hi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(hi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=hi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,hi):hi.fromBufferAttribute(r,o),hi.applyMatrix4(e.matrixWorld),this.expandByPoint(hi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ra.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ra.copy(n.boundingBox)),ra.applyMatrix4(e.matrixWorld),this.union(ra)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,hi),hi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Jr),oa.subVectors(this.max,Jr),hr.subVectors(e.a,Jr),ur.subVectors(e.b,Jr),fr.subVectors(e.c,Jr),is.subVectors(ur,hr),ss.subVectors(fr,ur),Is.subVectors(hr,fr);let t=[0,-is.z,is.y,0,-ss.z,ss.y,0,-Is.z,Is.y,is.z,0,-is.x,ss.z,0,-ss.x,Is.z,0,-Is.x,-is.y,is.x,0,-ss.y,ss.x,0,-Is.y,Is.x,0];return!Nc(t,hr,ur,fr,oa)||(t=[1,0,0,0,1,0,0,0,1],!Nc(t,hr,ur,fr,oa))?!1:(aa.crossVectors(is,ss),t=[aa.x,aa.y,aa.z],Nc(t,hr,ur,fr,oa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,hi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(hi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ni[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ni[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ni[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ni[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ni[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ni[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ni[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ni[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ni),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ni=[new X,new X,new X,new X,new X,new X,new X,new X],hi=new X,ra=new Mi,hr=new X,ur=new X,fr=new X,is=new X,ss=new X,Is=new X,Jr=new X,oa=new X,aa=new X,Ps=new X;function Nc(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ps.fromArray(i,r);let a=s.x*Math.abs(Ps.x)+s.y*Math.abs(Ps.y)+s.z*Math.abs(Ps.z),c=e.dot(Ps),l=t.dot(Ps),u=n.dot(Ps);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var jt=new X,la=new at,am=0,sn=class extends _i{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:am++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=$f,this.updateRanges=[],this.gpuType=ei,this.version=0,this._normalizationScale=e!==void 0?vh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)la.fromBufferAttribute(this,t),la.applyMatrix3(e),this.setXY(t,la.x,la.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.applyMatrix3(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.applyMatrix4(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.applyNormalMatrix(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.transformDirection(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Jp(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Kp(e,this.array)}};var ao=class extends sn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var lo=class extends sn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var rt=class extends sn{constructor(e,t,n){super(new Float32Array(e),t,n)}},lm=new Mi,Kr=new X,Uc=new X,ki=class{constructor(e=new X,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):lm.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Kr.subVectors(e,this.center);let t=Kr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Kr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Uc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Kr.copy(e.center).add(Uc)),this.expandByPoint(Kr.copy(e.center).sub(Uc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},cm=0,$n=new Ft,Fc=new Qt,dr=new X,Xn=new Mi,$r=new Mi,fn=new X,zt=class i extends _i{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:cm++}),this.uuid=Co(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(qp(e)?lo:ao)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new et().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return $n.makeRotationFromQuaternion(e),this.applyMatrix4($n),this}rotateX(e){return $n.makeRotationX(e),this.applyMatrix4($n),this}rotateY(e){return $n.makeRotationY(e),this.applyMatrix4($n),this}rotateZ(e){return $n.makeRotationZ(e),this.applyMatrix4($n),this}translate(e,t,n){return $n.makeTranslation(e,t,n),this.applyMatrix4($n),this}scale(e,t,n){return $n.makeScale(e,t,n),this.applyMatrix4($n),this}lookAt(e){return Fc.lookAt(e),Fc.updateMatrix(),this.applyMatrix4(Fc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(dr).negate(),this.translate(dr.x,dr.y,dr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new rt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&$e("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Mi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Xn.setFromBufferAttribute(r),this.morphTargetsRelative?(fn.addVectors(this.boundingBox.min,Xn.min),this.boundingBox.expandByPoint(fn),fn.addVectors(this.boundingBox.max,Xn.max),this.boundingBox.expandByPoint(fn)):(this.boundingBox.expandByPoint(Xn.min),this.boundingBox.expandByPoint(Xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Qe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ki);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(e){let n=this.boundingSphere.center;if(Xn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];$r.setFromBufferAttribute(a),this.morphTargetsRelative?(fn.addVectors(Xn.min,$r.min),Xn.expandByPoint(fn),fn.addVectors(Xn.max,$r.max),Xn.expandByPoint(fn)):(Xn.expandByPoint($r.min),Xn.expandByPoint($r.max))}Xn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)fn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(fn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)fn.fromBufferAttribute(a,l),c&&(dr.fromBufferAttribute(e,l),fn.add(dr)),s=Math.max(s,n.distanceToSquared(fn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Qe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Qe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new sn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(n.count);for(let E=0;E<n.count;E++)a[E]=new X,c[E]=new X;let u=new X,d=new X,h=new X,m=new at,x=new at,y=new at,f=new X,p=new X;function _(E,R,I){l[E]=l[R]=l[I]=1,u.fromBufferAttribute(n,E),d.fromBufferAttribute(n,R),h.fromBufferAttribute(n,I),m.fromBufferAttribute(r,E),x.fromBufferAttribute(r,R),y.fromBufferAttribute(r,I),d.sub(u),h.sub(u),x.sub(m),y.sub(m);let N=1/(x.x*y.y-y.x*x.y);isFinite(N)&&(f.copy(d).multiplyScalar(y.y).addScaledVector(h,-x.y).multiplyScalar(N),p.copy(h).multiplyScalar(x.x).addScaledVector(d,-y.x).multiplyScalar(N),a[E].add(f),a[R].add(f),a[I].add(f),c[E].add(p),c[R].add(p),c[I].add(p))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let E=0,R=w.length;E<R;++E){let I=w[E],N=I.start,O=I.count;for(let L=N,H=N+O;L<H;L+=3)_(e.getX(L+0),e.getX(L+1),e.getX(L+2))}let S=new X,b=new X,v=new X,g=new X;function M(E){v.fromBufferAttribute(s,E),g.copy(v);let R=a[E];S.copy(R),S.sub(v.multiplyScalar(v.dot(R))).normalize(),b.crossVectors(g,R);let N=b.dot(c[E])<0?-1:1;o.setXYZW(E,S.x,S.y,S.z,N)}for(let E=0,R=n.count;E<R;++E)l[E]&&M(E);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new sn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,m=n.count;h<m;h++)n.setXYZ(h,0,0,0);let s=new X,r=new X,o=new X,a=new X,c=new X,l=new X,u=new X,d=new X;if(e)for(let h=0,m=e.count;h<m;h+=3){let x=e.getX(h+0),y=e.getX(h+1),f=e.getX(h+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,y),o.fromBufferAttribute(t,f),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),a.fromBufferAttribute(n,x),c.fromBufferAttribute(n,y),l.fromBufferAttribute(n,f),a.add(u),c.add(u),l.add(u),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(y,c.x,c.y,c.z),n.setXYZ(f,l.x,l.y,l.z)}else for(let h=0,m=t.count;h<m;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)fn.fromBufferAttribute(e,t),fn.normalize(),e.setXYZ(t,fn.x,fn.y,fn.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,d=a.normalized,h=new l.constructor(c.length*u),m=0,x=0;for(let y=0,f=c.length;y<f;y++){a.isInterleavedBufferAttribute?m=c[y]*a.data.stride+a.offset:m=c[y]*u;for(let p=0;p<u;p++)h[x++]=l[m++]}return new sn(h,u,d)}if(this.index===null)return $e("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,d=l.length;u<d;u++){let h=l[u],m=e(h,n);c.push(m)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let d=0,h=l.length;d<h;d++){let m=l[d];u.push(m.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],d=r[l];for(let h=0,m=d.length;h<m;h++)u.push(d[h].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Oc=new X,hm=new X,um=new et,ui=class{constructor(e=new X(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Oc.subVectors(n,t).cross(hm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Oc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||um.getNormalMatrix(e),s=this.coplanarPoint(Oc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},fm=0,Gi=class extends _i{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:fm++}),this.uuid=Co(),this.name="",this.type="Material",this.blending=Or,this.side=ms,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Qc,this.blendDst=eh,this.blendEquation=Vs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new je(0,0,0),this.blendAlpha=0,this.depthFunc=vr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Xf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Aa,this.stencilZFail=Aa,this.stencilZPass=Aa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){$e(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){$e(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new je().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new ui().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new at().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new at().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Ui=new X,zc=new X,ca=new X,ha=new X,co=class{constructor(e=new X,t=new X(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ui)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ui.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ui.copy(this.origin).addScaledVector(this.direction,t),Ui.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){zc.copy(e).add(t).multiplyScalar(.5),ca.copy(t).sub(e).normalize(),ha.copy(this.origin).sub(zc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(ca),a=ha.dot(this.direction),c=-ha.dot(ca),l=ha.lengthSq(),u=Math.abs(1-o*o),d,h,m,x;if(u>0)if(d=o*c-a,h=o*a-c,x=r*u,d>=0)if(h>=-x)if(h<=x){let y=1/u;d*=y,h*=y,m=d*(d+o*h+2*a)+h*(o*d+h+2*c)+l}else h=r,d=Math.max(0,-(o*h+a)),m=-d*d+h*(h+2*c)+l;else h=-r,d=Math.max(0,-(o*h+a)),m=-d*d+h*(h+2*c)+l;else h<=-x?(d=Math.max(0,-(-o*r+a)),h=d>0?-r:Math.min(Math.max(-r,-c),r),m=-d*d+h*(h+2*c)+l):h<=x?(d=0,h=Math.min(Math.max(-r,-c),r),m=h*(h+2*c)+l):(d=Math.max(0,-(o*r+a)),h=d>0?r:Math.min(Math.max(-r,-c),r),m=-d*d+h*(h+2*c)+l);else h=o>0?-r:r,d=Math.max(0,-(o*h+a)),m=-d*d+h*(h+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(zc).addScaledVector(ca,h),m}intersectSphere(e,t){if(e.radius<0)return null;Ui.subVectors(e.center,this.origin);let n=Ui.dot(this.direction),s=Ui.dot(Ui)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return l>=0?(n=(e.min.x-h.x)*l,s=(e.max.x-h.x)*l):(n=(e.max.x-h.x)*l,s=(e.min.x-h.x)*l),u>=0?(r=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(e.min.z-h.z)*d,c=(e.max.z-h.z)*d):(a=(e.max.z-h.z)*d,c=(e.min.z-h.z)*d),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ui)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,u=a.z,d=e.x-o.x,h=e.y-o.y,m=e.z-o.z,x=t.x-o.x,y=t.y-o.y,f=t.z-o.z,p=n.x-o.x,_=n.y-o.y,w=n.z-o.z,S=Math.abs(c),b=Math.abs(l),v=Math.abs(u),g,M,E,R,I,N,O,L,H,B,U,P;if(S>=b&&S>=v?(E=c,N=d,H=x,P=p,c>=0?(g=l,M=u,R=h,I=m,O=y,L=f,B=_,U=w):(g=u,M=l,R=m,I=h,O=f,L=y,B=w,U=_)):b>=v?(E=l,N=h,H=y,P=_,l>=0?(g=u,M=c,R=m,I=d,O=f,L=x,B=w,U=p):(g=c,M=u,R=d,I=m,O=x,L=f,B=p,U=w)):(E=u,N=m,H=f,P=w,u>=0?(g=c,M=l,R=d,I=h,O=x,L=y,B=p,U=_):(g=l,M=c,R=h,I=d,O=y,L=x,B=_,U=p)),E===0)return null;let D=g/E,J=M/E,te=1/E,fe=R-D*N,De=I-J*N,Q=O-D*H,ve=L-J*H,Pe=B-D*P,Be=U-J*P,ge=Pe*ve-Be*Q,Je=fe*Be-De*Pe,Pt=Q*De-ve*fe;if(s){if(ge<0||Je<0||Pt<0)return null}else if((ge<0||Je<0||Pt<0)&&(ge>0||Je>0||Pt>0))return null;let He=ge+Je+Pt;if(He===0)return null;let _t=te*(ge*N+Je*H+Pt*P);return(He>0?_t<0:_t>0)?null:this.at(_t/He,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},qt=class extends Gi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bi,this.combine=il,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},nf=new Ft,Ls=new co,ua=new ki,sf=new X,fa=new X,da=new X,pa=new X,Bc=new X,ma=new X,rf=new X,ga=new X,At=class extends Qt{constructor(e=new zt,t=new qt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){ma.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],d=r[c];u!==0&&(Bc.fromBufferAttribute(d,e),o?ma.addScaledVector(Bc,u):ma.addScaledVector(Bc.sub(t),u))}t.add(ma)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ua.copy(n.boundingSphere),ua.applyMatrix4(r),Ls.copy(e.ray).recast(e.near),!(ua.containsPoint(Ls.origin)===!1&&(Ls.intersectSphere(ua,sf)===null||Ls.origin.distanceToSquared(sf)>(e.far-e.near)**2))&&(nf.copy(r).invert(),Ls.copy(e.ray).applyMatrix4(nf),!(n.boundingBox!==null&&Ls.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ls)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,y=h.length;x<y;x++){let f=h[x],p=o[f.materialIndex],_=Math.max(f.start,m.start),w=Math.min(a.count,Math.min(f.start+f.count,m.start+m.count));for(let S=_,b=w;S<b;S+=3){let v=a.getX(S),g=a.getX(S+1),M=a.getX(S+2);s=xa(this,p,e,n,l,u,d,v,g,M),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let x=Math.max(0,m.start),y=Math.min(a.count,m.start+m.count);for(let f=x,p=y;f<p;f+=3){let _=a.getX(f),w=a.getX(f+1),S=a.getX(f+2);s=xa(this,o,e,n,l,u,d,_,w,S),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let x=0,y=h.length;x<y;x++){let f=h[x],p=o[f.materialIndex],_=Math.max(f.start,m.start),w=Math.min(c.count,Math.min(f.start+f.count,m.start+m.count));for(let S=_,b=w;S<b;S+=3){let v=S,g=S+1,M=S+2;s=xa(this,p,e,n,l,u,d,v,g,M),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let x=Math.max(0,m.start),y=Math.min(c.count,m.start+m.count);for(let f=x,p=y;f<p;f+=3){let _=f,w=f+1,S=f+2;s=xa(this,o,e,n,l,u,d,_,w,S),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}}};function dm(i,e,t,n,s,r,o,a){let c;if(e.side===vn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===ms,a),c===null)return null;ga.copy(a),ga.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(ga);return l<t.near||l>t.far?null:{distance:l,point:ga.clone(),object:i}}function xa(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,fa),i.getVertexPosition(c,da),i.getVertexPosition(l,pa);let u=dm(i,e,t,n,fa,da,pa,rf);if(u){let d=new X;os.getBarycoord(rf,fa,da,pa,d),s&&(u.uv=os.getInterpolatedAttribute(s,a,c,l,d,new at)),r&&(u.uv1=os.getInterpolatedAttribute(r,a,c,l,d,new at)),o&&(u.normal=os.getInterpolatedAttribute(o,a,c,l,d,new X),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:c,c:l,normal:new X,materialIndex:0};os.getNormal(fa,da,pa,h.normal),u.face=h,u.barycoord=d}return u}var Ns=class extends An{constructor(e=null,t=1,n=1,s,r,o,a,c,l=pn,u=pn,d,h){super(null,o,a,c,l,u,s,r,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Er=class extends sn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},pr=new Ft,of=new Ft,ya=[],af=new Mi,pm=new Ft,jr=new At,Qr=new ki,Us=class extends At{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Er(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,pm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Mi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,pr),af.copy(e.boundingBox).applyMatrix4(pr),this.boundingBox.union(af)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ki),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,pr),Qr.copy(e.boundingSphere).applyMatrix4(pr),this.boundingSphere.union(Qr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(jr.geometry=this.geometry,jr.material=this.material,jr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Qr.copy(this.boundingSphere),Qr.applyMatrix4(n),e.ray.intersectsSphere(Qr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,pr),of.multiplyMatrices(n,pr),jr.matrixWorld=of,jr.raycast(e,ya);for(let o=0,a=ya.length;o<a;o++){let c=ya[o];c.instanceId=r,c.object=this,t.push(c)}ya.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Er(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ns(new Float32Array(s*this.count),s,this.count,kr,ei));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;return r[c]=a,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ds=new ki,mm=new at(.5,.5),_a=new X,cs=class{constructor(e=new ui,t=new ui,n=new ui,s=new ui,r=new ui,o=new ui){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=jn,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],d=r[5],h=r[6],m=r[7],x=r[8],y=r[9],f=r[10],p=r[11],_=r[12],w=r[13],S=r[14],b=r[15];if(s[0].setComponents(l-o,m-u,p-x,b-_).normalize(),s[1].setComponents(l+o,m+u,p+x,b+_).normalize(),s[2].setComponents(l+a,m+d,p+y,b+w).normalize(),s[3].setComponents(l-a,m-d,p-y,b-w).normalize(),n)s[4].setComponents(c,h,f,S).normalize(),s[5].setComponents(l-c,m-h,p-f,b-S).normalize();else if(s[4].setComponents(l-c,m-h,p-f,b-S).normalize(),t===jn)s[5].setComponents(l+c,m+h,p+f,b+S).normalize();else if(t===Mr)s[5].setComponents(c,h,f,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ds.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ds.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ds)}intersectsSprite(e){Ds.center.set(0,0,0);let t=mm.distanceTo(e.center);return Ds.radius=.7071067811865476+t,Ds.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ds)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(_a.x=s.normal.x>0?e.max.x:e.min.x,_a.y=s.normal.y>0?e.max.y:e.min.y,_a.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(_a)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},lf=new Ft,ka=class i{constructor(){this.coordinateSystem=jn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];lf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new cs),n[s].setFromProjectionMatrix(lf,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new cs),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var hs=class extends Gi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new je(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},cf=new Ft,Xc=new co,va=new ki,Ma=new X,Vi=class extends Qt{constructor(e=new zt,t=new hs){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),va.copy(n.boundingSphere),va.applyMatrix4(s),va.radius+=r,e.ray.intersectsSphere(va)===!1)return;cf.copy(s).invert(),Xc.copy(e.ray).applyMatrix4(cf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,d=n.attributes.position;if(l!==null){let h=Math.max(0,o.start),m=Math.min(l.count,o.start+o.count);for(let x=h,y=m;x<y;x++){let f=l.getX(x);Ma.fromBufferAttribute(d,f),hf(Ma,f,c,s,e,t,this)}}else{let h=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let x=h,y=m;x<y;x++)Ma.fromBufferAttribute(d,x),hf(Ma,x,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function hf(i,e,t,n,s,r,o){let a=Xc.distanceSqToPoint(i);if(a<t){let c=new X;Xc.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var ho=class extends An{constructor(e=[],t=Hs,n,s,r,o,a,c,l,u){super(e,t,n,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},us=class extends An{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Hi=class extends An{constructor(e,t,n=fi,s,r,o,a=pn,c=pn,l,u=zi,d=1){if(u!==zi&&u!==Xi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:d};super(h,s,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new wr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},uo=class extends Hi{constructor(e,t=fi,n=Hs,s,r,o=pn,a=pn,c,l=zi){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,s,r,o,a,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},fo=class extends An{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Qn=class i extends zt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],d=[],h=0,m=0;x("z","y","x",-1,-1,n,t,e,o,r,0),x("z","y","x",1,-1,n,t,-e,o,r,1),x("x","z","y",1,1,e,n,t,s,o,2),x("x","z","y",1,-1,e,n,-t,s,o,3),x("x","y","z",1,-1,e,t,n,s,r,4),x("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new rt(l,3)),this.setAttribute("normal",new rt(u,3)),this.setAttribute("uv",new rt(d,2));function x(y,f,p,_,w,S,b,v,g,M,E){let R=S/g,I=b/M,N=S/2,O=b/2,L=v/2,H=g+1,B=M+1,U=0,P=0,D=new X;for(let J=0;J<B;J++){let te=J*I-O;for(let fe=0;fe<H;fe++){let De=fe*R-N;D[y]=De*_,D[f]=te*w,D[p]=L,l.push(D.x,D.y,D.z),D[y]=0,D[f]=0,D[p]=v>0?1:-1,u.push(D.x,D.y,D.z),d.push(fe/g),d.push(1-J/M),U+=1}}for(let J=0;J<M;J++)for(let te=0;te<g;te++){let fe=h+te+H*J,De=h+te+H*(J+1),Q=h+(te+1)+H*(J+1),ve=h+(te+1)+H*J;c.push(fe,De,ve),c.push(De,Q,ve),P+=6}a.addGroup(m,P,E),m+=P,h+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Cr=class i extends zt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new X,u=new at;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let d=0,h=3;d<=t;d++,h+=3){let m=n+d/t*s;l.x=e*Math.cos(m),l.y=e*Math.sin(m),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[h]/e+1)/2,u.y=(o[h+1]/e+1)/2,c.push(u.x,u.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new rt(o,3)),this.setAttribute("normal",new rt(a,3)),this.setAttribute("uv",new rt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Fs=class i extends zt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],d=[],h=[],m=[],x=0,y=[],f=n/2,p=0;_(),o===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(u),this.setAttribute("position",new rt(d,3)),this.setAttribute("normal",new rt(h,3)),this.setAttribute("uv",new rt(m,2));function _(){let S=new X,b=new X,v=0,g=(t-e)/n;for(let M=0;M<=r;M++){let E=[],R=M/r,I=R*(t-e)+e;for(let N=0;N<=s;N++){let O=N/s,L=O*c+a,H=Math.sin(L),B=Math.cos(L);b.x=I*H,b.y=-R*n+f,b.z=I*B,d.push(b.x,b.y,b.z),S.set(H,g,B).normalize(),h.push(S.x,S.y,S.z),m.push(O,1-R),E.push(x++)}y.push(E)}for(let M=0;M<s;M++)for(let E=0;E<r;E++){let R=y[E][M],I=y[E+1][M],N=y[E+1][M+1],O=y[E][M+1];(e>0||E!==0)&&(u.push(R,I,O),v+=3),(t>0||E!==r-1)&&(u.push(I,N,O),v+=3)}l.addGroup(p,v,0),p+=v}function w(S){let b=x,v=new at,g=new X,M=0,E=S===!0?e:t,R=S===!0?1:-1;for(let N=1;N<=s;N++)d.push(0,f*R,0),h.push(0,R,0),m.push(.5,.5),x++;let I=x;for(let N=0;N<=s;N++){let L=N/s*c+a,H=Math.cos(L),B=Math.sin(L);g.x=E*B,g.y=f*R,g.z=E*H,d.push(g.x,g.y,g.z),h.push(0,R,0),v.x=H*.5+.5,v.y=B*.5*R+.5,m.push(v.x,v.y),x++}for(let N=0;N<s;N++){let O=b+N,L=I+N;S===!0?u.push(L,L+1,O):u.push(L+1,L,O),M+=3}l.addGroup(p,M,S===!0?1:2),p+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},po=class i extends Fs{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ga=class i extends zt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),l(n),u(),this.setAttribute("position",new rt(r,3)),this.setAttribute("normal",new rt(r.slice(),3)),this.setAttribute("uv",new rt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let w=new X,S=new X,b=new X;for(let v=0;v<t.length;v+=3)m(t[v+0],w),m(t[v+1],S),m(t[v+2],b),c(w,S,b,_)}function c(_,w,S,b){let v=b+1,g=[];for(let M=0;M<=v;M++){g[M]=[];let E=_.clone().lerp(S,M/v),R=w.clone().lerp(S,M/v),I=v-M;for(let N=0;N<=I;N++)N===0&&M===v?g[M][N]=E:g[M][N]=E.clone().lerp(R,N/I)}for(let M=0;M<v;M++)for(let E=0;E<2*(v-M)-1;E++){let R=Math.floor(E/2);E%2===0?(h(g[M][R+1]),h(g[M+1][R]),h(g[M][R])):(h(g[M][R+1]),h(g[M+1][R+1]),h(g[M+1][R]))}}function l(_){let w=new X;for(let S=0;S<r.length;S+=3)w.x=r[S+0],w.y=r[S+1],w.z=r[S+2],w.normalize().multiplyScalar(_),r[S+0]=w.x,r[S+1]=w.y,r[S+2]=w.z}function u(){let _=new X;for(let w=0;w<r.length;w+=3){_.x=r[w+0],_.y=r[w+1],_.z=r[w+2];let S=f(_)/2/Math.PI+.5,b=p(_)/Math.PI+.5;o.push(S,1-b)}x(),d()}function d(){for(let _=0;_<o.length;_+=6){let w=o[_+0],S=o[_+2],b=o[_+4],v=Math.max(w,S,b),g=Math.min(w,S,b);v>.9&&g<.1&&(w<.2&&(o[_+0]+=1),S<.2&&(o[_+2]+=1),b<.2&&(o[_+4]+=1))}}function h(_){r.push(_.x,_.y,_.z)}function m(_,w){let S=_*3;w.x=e[S+0],w.y=e[S+1],w.z=e[S+2]}function x(){let _=new X,w=new X,S=new X,b=new X,v=new at,g=new at,M=new at;for(let E=0,R=0;E<r.length;E+=9,R+=6){_.set(r[E+0],r[E+1],r[E+2]),w.set(r[E+3],r[E+4],r[E+5]),S.set(r[E+6],r[E+7],r[E+8]),v.set(o[R+0],o[R+1]),g.set(o[R+2],o[R+3]),M.set(o[R+4],o[R+5]),b.copy(_).add(w).add(S).divideScalar(3);let I=f(b);y(v,R+0,_,I),y(g,R+2,w,I),y(M,R+4,S,I)}}function y(_,w,S,b){b<0&&_.x===1&&(o[w]=_.x-1),S.x===0&&S.z===0&&(o[w]=b/2/Math.PI+.5)}function f(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var Rr=class i extends Ga{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Un=class i extends zt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,u=c+1,d=e/a,h=t/c,m=[],x=[],y=[],f=[];for(let p=0;p<u;p++){let _=p*h-o;for(let w=0;w<l;w++){let S=w*d-r;x.push(S,-_,0),y.push(0,0,1),f.push(w/a),f.push(1-p/c)}}for(let p=0;p<c;p++)for(let _=0;_<a;_++){let w=_+l*p,S=_+l*(p+1),b=_+1+l*(p+1),v=_+1+l*p;m.push(w,S,v),m.push(S,b,v)}this.setIndex(m),this.setAttribute("position",new rt(x,3)),this.setAttribute("normal",new rt(y,3)),this.setAttribute("uv",new rt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Os=class i extends zt{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],u=[],d=e,h=(t-e)/s,m=new X,x=new at;for(let y=0;y<=s;y++){for(let f=0;f<=n;f++){let p=r+f/n*o;m.x=d*Math.cos(p),m.y=d*Math.sin(p),c.push(m.x,m.y,m.z),l.push(0,0,1),x.x=(m.x/t+1)/2,x.y=(m.y/t+1)/2,u.push(x.x,x.y)}d+=h}for(let y=0;y<s;y++){let f=y*(n+1);for(let p=0;p<n;p++){let _=p+f,w=_,S=_+n+1,b=_+n+2,v=_+1;a.push(w,S,v),a.push(S,b,v)}}this.setIndex(a),this.setAttribute("position",new rt(c,3)),this.setAttribute("normal",new rt(l,3)),this.setAttribute("uv",new rt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Ir=class i extends zt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,u=[],d=new X,h=new X,m=[],x=[],y=[],f=[];for(let p=0;p<=n;p++){let _=[],w=p/n,S=o+w*a,b=e*Math.cos(S),v=Math.sqrt(e*e-b*b),g=0;p===0&&o===0?g=.5/t:p===n&&c===Math.PI&&(g=-.5/t);for(let M=0;M<=t;M++){let E=M/t,R=s+E*r;d.x=-v*Math.cos(R),d.y=b,d.z=v*Math.sin(R),x.push(d.x,d.y,d.z),h.copy(d).normalize(),y.push(h.x,h.y,h.z),f.push(E+g,1-w),_.push(l++)}u.push(_)}for(let p=0;p<n;p++)for(let _=0;_<t;_++){let w=u[p][_+1],S=u[p][_],b=u[p+1][_],v=u[p+1][_+1];(p!==0||o>0)&&m.push(w,S,v),(p!==n-1||c<Math.PI)&&m.push(S,b,v)}this.setIndex(m),this.setAttribute("position",new rt(x,3)),this.setAttribute("normal",new rt(y,3)),this.setAttribute("uv",new rt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Pr=class i extends zt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let c=[],l=[],u=[],d=[],h=new X,m=new X,x=new X;for(let y=0;y<=n;y++){let f=o+y/n*a;for(let p=0;p<=s;p++){let _=p/s*r;m.x=(e+t*Math.cos(f))*Math.cos(_),m.y=(e+t*Math.cos(f))*Math.sin(_),m.z=t*Math.sin(f),l.push(m.x,m.y,m.z),h.x=e*Math.cos(_),h.y=e*Math.sin(_),x.subVectors(m,h).normalize(),u.push(x.x,x.y,x.z),d.push(p/s),d.push(y/n)}}for(let y=1;y<=n;y++)for(let f=1;f<=s;f++){let p=(s+1)*y+f-1,_=(s+1)*(y-1)+f-1,w=(s+1)*(y-1)+f,S=(s+1)*y+f;c.push(p,_,S),c.push(_,w,S)}this.setIndex(c),this.setAttribute("position",new rt(l,3)),this.setAttribute("normal",new rt(u,3)),this.setAttribute("uv",new rt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function Xs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(uf(s))s.isRenderTargetTexture?($e("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(uf(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function En(i){let e={};for(let t=0;t<i.length;t++){let n=Xs(i[t]);for(let s in n)e[s]=n[s]}return e}function uf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function gm(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Mh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:xt.workingColorSpace}var sd={clone:Xs,merge:En},xm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ym=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,mn=class extends Gi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=xm,this.fragmentShader=ym,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Xs(e.uniforms),this.uniformsGroups=gm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new je().setHex(s.value);break;case"v2":this.uniforms[n].value=new at().fromArray(s.value);break;case"v3":this.uniforms[n].value=new X().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ht().fromArray(s.value);break;case"m3":this.uniforms[n].value=new et().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ft().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Va=class extends mn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var qn=class extends Gi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Hl,this.normalScale=new at(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bi,this.combine=il,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ha=class extends Gi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Hf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Wa=class extends Gi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function mr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function ba(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var fs=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Xa=class extends fs{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Vc,endingEnd:Vc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Hc:r=e,a=2*t-n;break;case Wc:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Hc:o=e,c=2*n-t;break;case Wc:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,m=this._weightNext,x=(n-t)/(s-t),y=x*x,f=y*x,p=-h*f+2*h*y-h*x,_=(1+h)*f+(-1.5-2*h)*y+(-.5+h)*x+1,w=(-1-m)*f+(1.5+m)*y+.5*x,S=m*f-m*y;for(let b=0;b!==a;++b)r[b]=p*o[u+b]+_*o[l+b]+w*o[c+b]+S*o[d+b];return r}},qa=class extends fs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(n-t)/(s-t),d=1-u;for(let h=0;h!==a;++h)r[h]=o[l+h]*d+o[c+h]*u;return r}},Ya=class extends fs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Za=class extends fs{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this.inTangents,d=this.outTangents;if(!u||!d){let x=(n-t)/(s-t),y=1-x;for(let f=0;f!==a;++f)r[f]=o[l+f]*y+o[c+f]*x;return r}let h=a*2,m=e-1;for(let x=0;x!==a;++x){let y=o[l+x],f=o[c+x],p=m*h+x*2,_=d[p],w=d[p+1],S=e*h+x*2,b=u[S],v=u[S+1],g=vm(n,t,_,b,s);r[x]=rd(g,y,w,v,f)}return r}};function rd(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function _m(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function vm(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=rd(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let c=_m(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var Yn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=mr(t,this.TimeBufferType),this.values=mr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:mr(e.times,Array),values:mr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),ba(e.settings)&&(n.settings={inTangents:mr(e.settings.inTangents,Array),outTangents:mr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ya(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new qa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Xa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Za(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case to:t=this.InterpolantFactoryMethodDiscrete;break;case Ua:t=this.InterpolantFactoryMethodLinear;break;case Ta:t=this.InterpolantFactoryMethodSmooth;break;case Gc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return $e("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return to;case this.InterpolantFactoryMethodLinear:return Ua;case this.InterpolantFactoryMethodSmooth:return Ta;case this.InterpolantFactoryMethodBezier:return Gc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;ba(this.settings)&&(ff(this.settings.inTangents,e),ff(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;ba(this.settings)&&(df(this.settings.inTangents,e),df(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Qe("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Qe("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){Qe("KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){Qe("KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&Yp(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){Qe("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ta,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(s)c=!0;else{let d=a*n,h=d-n,m=d+n;for(let x=0;x!==n;++x){let y=t[d+x];if(y!==t[h+x]||y!==t[m+x]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let d=a*n,h=o*n;for(let m=0;m!==n;++m)t[h+m]=t[d+m]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,ba(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function ff(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function df(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Yn.prototype.ValueTypeName="";Yn.prototype.TimeBufferType=Float32Array;Yn.prototype.ValueBufferType=Float32Array;Yn.prototype.DefaultInterpolation=Ua;var ds=class extends Yn{constructor(e,t,n){super(e,t,n)}};ds.prototype.ValueTypeName="bool";ds.prototype.ValueBufferType=Array;ds.prototype.DefaultInterpolation=to;ds.prototype.InterpolantFactoryMethodLinear=void 0;ds.prototype.InterpolantFactoryMethodSmooth=void 0;var Ja=class extends Yn{constructor(e,t,n,s){super(e,t,n,s)}};Ja.prototype.ValueTypeName="color";var Ka=class extends Yn{constructor(e,t,n,s){super(e,t,n,s)}};Ka.prototype.ValueTypeName="number";var $a=class extends fs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let u=l+a;l!==u;l+=4)vi.slerpFlat(r,0,o,l-a,o,l,c);return r}},mo=class extends Yn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new $a(this.times,this.values,this.getValueSize(),e)}};mo.prototype.ValueTypeName="quaternion";mo.prototype.InterpolantFactoryMethodSmooth=void 0;var ps=class extends Yn{constructor(e,t,n){super(e,t,n)}};ps.prototype.ValueTypeName="string";ps.prototype.ValueBufferType=Array;ps.prototype.DefaultInterpolation=to;ps.prototype.InterpolantFactoryMethodLinear=void 0;ps.prototype.InterpolantFactoryMethodSmooth=void 0;var ja=class extends Yn{constructor(e,t,n,s){super(e,t,n,s)}};ja.prototype.ValueTypeName="vector";var Ea={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(pf(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!pf(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function pf(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Qa=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,d){return l.push(u,d),this},this.removeHandler=function(u){let d=l.indexOf(u);return d!==-1&&l.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=l.length;d<h;d+=2){let m=l[d],x=l[d+1];if(m.global&&(m.lastIndex=0),m.test(u))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},od=new Qa,Lr=class{constructor(e){this.manager=e!==void 0?e:od,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Lr.DEFAULT_MATERIAL_NAME="__DEFAULT";var gr=new WeakMap,el=class extends Lr{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Ea.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let d=gr.get(o);d===void 0&&(d=[],gr.set(o,d)),d.push({onLoad:t,onError:s})}return o}let a=br("img");function c(){u(),t&&t(this);let d=gr.get(this)||[];for(let h=0;h<d.length;h++){let m=d[h];m.onLoad&&m.onLoad(this)}gr.delete(this),r.manager.itemEnd(e)}function l(d){u(),s&&s(d),Ea.remove(`image:${e}`);let h=gr.get(this)||[];for(let m=0;m<h.length;m++){let x=h[m];x.onError&&x.onError(d)}gr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Ea.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var go=class extends Lr{constructor(e){super(e)}load(e,t,n,s){let r=new An,o=new el(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Dr=class extends Qt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new je(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Nr=class extends Dr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Qt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new je(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},kc=new Ft,mf=new X,gf=new X,xo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new at(512,512),this.mapType=Gn,this.map=null,this.mapPass=null,this.matrix=new Ft,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new cs,this._frameExtents=new at(1,1),this._viewportCount=1,this._viewports=[new Ht(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;mf.setFromMatrixPosition(e.matrixWorld),t.position.copy(mf),gf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(gf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){kc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(kc,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===Mr||e.reversedDepth?t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),t.multiply(kc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Sa=new X,wa=new vi,xi=new X,yo=class extends Qt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ft,this.projectionMatrix=new Ft,this.projectionMatrixInverse=new Ft,this.coordinateSystem=jn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Sa,wa,xi),xi.x===1&&xi.y===1&&xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Sa,wa,xi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Sa,wa,xi),xi.x===1&&xi.y===1&&xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Sa,wa,xi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},rs=new X,xf=new at,yf=new at,dn=class extends yo{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Fa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(_c*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Fa*2*Math.atan(Math.tan(_c*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){rs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(rs.x,rs.y).multiplyScalar(-e/rs.z),rs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(rs.x,rs.y).multiplyScalar(-e/rs.z)}getViewSize(e,t){return this.getViewBounds(e,xf,yf),t.subVectors(yf,xf)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(_c*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var qc=class extends xo{constructor(){super(new dn(90,1,.5,500)),this.isPointLightShadow=!0}},_o=class extends Dr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new qc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},vo=class extends yo{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Yc=class extends xo{constructor(){super(new vo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},zs=class extends Dr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Qt.DEFAULT_UP),this.updateMatrix(),this.target=new Qt,this.shadow=new Yc}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var xr=-90,yr=1,Ur=class extends Qt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new dn(xr,yr,e,t);s.layers=this.layers,this.add(s);let r=new dn(xr,yr,e,t);r.layers=this.layers,this.add(r);let o=new dn(xr,yr,e,t);o.layers=this.layers,this.add(o);let a=new dn(xr,yr,e,t);a.layers=this.layers,this.add(a);let c=new dn(xr,yr,e,t);c.layers=this.layers,this.add(c);let l=new dn(xr,yr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===jn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Mr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let f=!1;e.isWebGLRenderer===!0?f=e.state.buffers.depth.getReversed():f=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=y,e.setRenderTarget(n,5,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,h,m),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},tl=class extends dn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var bh="\\[\\]\\.:\\/",Mm=new RegExp("["+bh+"]","g"),Sh="[^"+bh+"]",bm="[^"+bh.replace("\\.","")+"]",Sm=/((?:WC+[\/:])*)/.source.replace("WC",Sh),wm=/(WCOD+)?/.source.replace("WCOD",bm),Tm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Sh),Am=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Sh),Em=new RegExp("^"+Sm+wm+Tm+Am+"$"),Cm=["material","materials","bones","map"],Zc=class{constructor(e,t,n){let s=n||Vt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Vt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Mm,"")}static parseTrackName(e){let t=Em.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Cm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){$e("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){Qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Qe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Qe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Qe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Qe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){Qe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;Qe("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Vt.Composite=Zc;Vt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Vt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Vt.prototype.GetterByBindingType=[Vt.prototype._getValue_direct,Vt.prototype._getValue_array,Vt.prototype._getValue_arrayElement,Vt.prototype._getValue_toArray];Vt.prototype.SetterByBindingTypeAndVersioning=[[Vt.prototype._setValue_direct,Vt.prototype._setValue_direct_setNeedsUpdate,Vt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Vt.prototype._setValue_array,Vt.prototype._setValue_array_setNeedsUpdate,Vt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Vt.prototype._setValue_arrayElement,Vt.prototype._setValue_arrayElement_setNeedsUpdate,Vt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Vt.prototype._setValue_fromArray,Vt.prototype._setValue_fromArray_setNeedsUpdate,Vt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var w1=new Float32Array(1);var Rh=class Rh{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};Rh.prototype.isMatrix2=!0;var Jc=Rh;function wh(i,e,t,n){let s=Rm(n);switch(t){case dh:return i*e;case kr:return i*e/s.components*s.byteLength;case hl:return i*e/s.components*s.byteLength;case gs:return i*e*2/s.components*s.byteLength;case ul:return i*e*2/s.components*s.byteLength;case ph:return i*e*3/s.components*s.byteLength;case pi:return i*e*4/s.components*s.byteLength;case fl:return i*e*4/s.components*s.byteLength;case bo:case So:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case wo:case To:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case pl:case gl:return Math.max(i,16)*Math.max(e,8)/4;case dl:case ml:return Math.max(i,8)*Math.max(e,8)/2;case xl:case yl:case vl:case Ml:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case _l:case Ao:case bl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Sl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case wl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Tl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Al:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case El:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Cl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Rl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Il:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Pl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ll:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Dl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Nl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Ul:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Fl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ol:case zl:case Bl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case kl:case Gl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Eo:case Vl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Rm(i){switch(i){case Gn:case ch:return{byteLength:1,components:1};case Br:case hh:case di:return{byteLength:2,components:1};case ll:case cl:return{byteLength:2,components:4};case fi:case al:case ei:return{byteLength:4,components:1};case uh:case fh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?$e("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Cd(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Om(i){let e=new WeakMap;function t(a,c){let l=a.array,u=a.usage,d=l.byteLength,h=i.createBuffer();i.bindBuffer(c,h),i.bufferData(c,l,u),a.onUploadCallback();let m;if(l instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)m=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)m=i.SHORT;else if(l instanceof Uint32Array)m=i.UNSIGNED_INT;else if(l instanceof Int32Array)m=i.INT;else if(l instanceof Int8Array)m=i.BYTE;else if(l instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:m,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,c,l){let u=c.array,d=c.updateRanges;if(i.bindBuffer(l,a),d.length===0)i.bufferSubData(l,0,u);else{d.sort((m,x)=>m.start-x.start);let h=0;for(let m=1;m<d.length;m++){let x=d[h],y=d[m];y.start<=x.start+x.count+1?x.count=Math.max(x.count,y.start+y.count-x.start):(++h,d[h]=y)}d.length=h+1;for(let m=0,x=d.length;m<x;m++){let y=d[m];i.bufferSubData(l,y.start*u.BYTES_PER_ELEMENT,u,y.start,y.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var zm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Bm=`#ifdef USE_ALPHAHASH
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
#endif`,km=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Gm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Vm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Hm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Wm=`#ifdef USE_AOMAP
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
#endif`,Xm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,qm=`#ifdef USE_BATCHING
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
#endif`,Ym=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Zm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Jm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Km=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,$m=`#ifdef USE_IRIDESCENCE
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
#endif`,jm=`#ifdef USE_BUMPMAP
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
#endif`,Qm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,e0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,t0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,n0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,i0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,s0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,r0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,o0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,a0=`#define PI 3.141592653589793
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
} // validated`,l0=`vec3 transformedNormal = objectNormal;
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
#endif`,c0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,h0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,u0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,f0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,d0="gl_FragColor = linearToOutputTexel( gl_FragColor );",p0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,m0=`#ifdef USE_ENVMAP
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
#endif`,g0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,x0=`#ifdef USE_ENVMAP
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
#endif`,y0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,_0=`#ifdef USE_ENVMAP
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
#endif`,v0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,M0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,b0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,S0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,w0=`#ifdef USE_GRADIENTMAP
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
}`,T0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,A0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,E0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,C0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,R0=`#ifdef USE_ENVMAP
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
#endif`,I0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,P0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,L0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,D0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,N0=`PhysicalMaterial material;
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
#endif`,U0=`uniform sampler2D dfgLUT;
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
}`,F0=`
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
#endif`,O0=`#if defined( RE_IndirectDiffuse )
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
#endif`,z0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,B0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,k0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,G0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,V0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,H0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,W0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,X0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,q0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Y0=`#if defined( USE_POINTS_UV )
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
#endif`,Z0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,J0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,K0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,$0=`#if defined( USE_MORPHCOLORS )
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
#endif`,j0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Q0=`#ifdef USE_MORPHTARGETS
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
#endif`,eg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ng=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ig=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,og=`#ifdef USE_NORMALMAP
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
#endif`,ag=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,lg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,cg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,hg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ug=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,fg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,dg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,pg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,mg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,gg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,xg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,yg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_g=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Mg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,bg=`float getShadowMask() {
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
}`,Sg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,wg=`#ifdef USE_SKINNING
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
#endif`,Tg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ag=`#ifdef USE_SKINNING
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
#endif`,Eg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Cg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Rg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ig=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Pg=`#ifdef USE_TRANSMISSION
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
#endif`,Lg=`#ifdef USE_TRANSMISSION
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
#endif`,Dg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ng=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ug=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Og=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,zg=`uniform sampler2D t2D;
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
}`,Bg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kg=`uniform float backgroundBlurriness;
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
}`,Gg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hg=`#include <common>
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
}`,Wg=`#if DEPTH_PACKING == 3200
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
}`,Xg=`#define DISTANCE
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
}`,qg=`#define DISTANCE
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
}`,Yg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Zg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jg=`uniform float scale;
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
}`,Kg=`uniform vec3 diffuse;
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
}`,$g=`#include <common>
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
}`,jg=`uniform vec3 diffuse;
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
}`,Qg=`#define LAMBERT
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
}`,ex=`#define LAMBERT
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
}`,tx=`#define MATCAP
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
}`,nx=`#define MATCAP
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
}`,ix=`#define NORMAL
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
}`,sx=`#define NORMAL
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
}`,rx=`#define PHONG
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
}`,ox=`#define PHONG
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
}`,ax=`#define STANDARD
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
}`,lx=`#define STANDARD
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
}`,cx=`#define TOON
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
}`,hx=`#define TOON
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
}`,ux=`uniform float size;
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
}`,fx=`uniform vec3 diffuse;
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
}`,dx=`#include <common>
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
}`,px=`uniform vec3 color;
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
}`,mx=`uniform float rotation;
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
}`,gx=`uniform vec3 diffuse;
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
}`,ft={alphahash_fragment:zm,alphahash_pars_fragment:Bm,alphamap_fragment:km,alphamap_pars_fragment:Gm,alphatest_fragment:Vm,alphatest_pars_fragment:Hm,aomap_fragment:Wm,aomap_pars_fragment:Xm,batching_pars_vertex:qm,batching_vertex:Ym,begin_vertex:Zm,beginnormal_vertex:Jm,bsdfs:Km,iridescence_fragment:$m,bumpmap_pars_fragment:jm,clipping_planes_fragment:Qm,clipping_planes_pars_fragment:e0,clipping_planes_pars_vertex:t0,clipping_planes_vertex:n0,color_fragment:i0,color_pars_fragment:s0,color_pars_vertex:r0,color_vertex:o0,common:a0,defaultnormal_vertex:l0,displacementmap_pars_vertex:c0,displacementmap_vertex:h0,emissivemap_fragment:u0,emissivemap_pars_fragment:f0,colorspace_fragment:d0,colorspace_pars_fragment:p0,envmap_fragment:m0,envmap_common_pars_fragment:g0,envmap_pars_fragment:x0,envmap_pars_vertex:y0,envmap_physical_pars_fragment:R0,envmap_vertex:_0,fog_vertex:v0,fog_pars_vertex:M0,fog_fragment:b0,fog_pars_fragment:S0,gradientmap_pars_fragment:w0,lightmap_pars_fragment:T0,lights_lambert_fragment:A0,lights_lambert_pars_fragment:E0,lights_pars_begin:C0,lights_toon_fragment:I0,lights_toon_pars_fragment:P0,lights_phong_fragment:L0,lights_phong_pars_fragment:D0,lights_physical_fragment:N0,lights_physical_pars_fragment:U0,lights_fragment_begin:F0,lights_fragment_maps:O0,lights_fragment_end:z0,lightprobes_pars_fragment:B0,logdepthbuf_fragment:k0,logdepthbuf_pars_fragment:G0,logdepthbuf_pars_vertex:V0,logdepthbuf_vertex:H0,map_fragment:W0,map_pars_fragment:X0,map_particle_fragment:q0,map_particle_pars_fragment:Y0,metalnessmap_fragment:Z0,metalnessmap_pars_fragment:J0,morphinstance_vertex:K0,morphcolor_vertex:$0,morphnormal_vertex:j0,morphtarget_pars_vertex:Q0,morphtarget_vertex:eg,normal_fragment_begin:tg,normal_fragment_maps:ng,normal_pars_fragment:ig,normal_pars_vertex:sg,normal_vertex:rg,normalmap_pars_fragment:og,clearcoat_normal_fragment_begin:ag,clearcoat_normal_fragment_maps:lg,clearcoat_pars_fragment:cg,iridescence_pars_fragment:hg,opaque_fragment:ug,packing:fg,premultiplied_alpha_fragment:dg,project_vertex:pg,dithering_fragment:mg,dithering_pars_fragment:gg,roughnessmap_fragment:xg,roughnessmap_pars_fragment:yg,shadowmap_pars_fragment:_g,shadowmap_pars_vertex:vg,shadowmap_vertex:Mg,shadowmask_pars_fragment:bg,skinbase_vertex:Sg,skinning_pars_vertex:wg,skinning_vertex:Tg,skinnormal_vertex:Ag,specularmap_fragment:Eg,specularmap_pars_fragment:Cg,tonemapping_fragment:Rg,tonemapping_pars_fragment:Ig,transmission_fragment:Pg,transmission_pars_fragment:Lg,uv_pars_fragment:Dg,uv_pars_vertex:Ng,uv_vertex:Ug,worldpos_vertex:Fg,background_vert:Og,background_frag:zg,backgroundCube_vert:Bg,backgroundCube_frag:kg,cube_vert:Gg,cube_frag:Vg,depth_vert:Hg,depth_frag:Wg,distance_vert:Xg,distance_frag:qg,equirect_vert:Yg,equirect_frag:Zg,linedashed_vert:Jg,linedashed_frag:Kg,meshbasic_vert:$g,meshbasic_frag:jg,meshlambert_vert:Qg,meshlambert_frag:ex,meshmatcap_vert:tx,meshmatcap_frag:nx,meshnormal_vert:ix,meshnormal_frag:sx,meshphong_vert:rx,meshphong_frag:ox,meshphysical_vert:ax,meshphysical_frag:lx,meshtoon_vert:cx,meshtoon_frag:hx,points_vert:ux,points_frag:fx,shadow_vert:dx,shadow_frag:px,sprite_vert:mx,sprite_frag:gx},Re={common:{diffuse:{value:new je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new et}},envmap:{envMap:{value:null},envMapRotation:{value:new et},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new et},normalScale:{value:new at(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new je(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0},uvTransform:{value:new et}},sprite:{diffuse:{value:new je(16777215)},opacity:{value:1},center:{value:new at(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}}},wi={basic:{uniforms:En([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.fog]),vertexShader:ft.meshbasic_vert,fragmentShader:ft.meshbasic_frag},lambert:{uniforms:En([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new je(0)},envMapIntensity:{value:1}}]),vertexShader:ft.meshlambert_vert,fragmentShader:ft.meshlambert_frag},phong:{uniforms:En([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new je(0)},specular:{value:new je(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ft.meshphong_vert,fragmentShader:ft.meshphong_frag},standard:{uniforms:En([Re.common,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.roughnessmap,Re.metalnessmap,Re.fog,Re.lights,{emissive:{value:new je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag},toon:{uniforms:En([Re.common,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.gradientmap,Re.fog,Re.lights,{emissive:{value:new je(0)}}]),vertexShader:ft.meshtoon_vert,fragmentShader:ft.meshtoon_frag},matcap:{uniforms:En([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,{matcap:{value:null}}]),vertexShader:ft.meshmatcap_vert,fragmentShader:ft.meshmatcap_frag},points:{uniforms:En([Re.points,Re.fog]),vertexShader:ft.points_vert,fragmentShader:ft.points_frag},dashed:{uniforms:En([Re.common,Re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ft.linedashed_vert,fragmentShader:ft.linedashed_frag},depth:{uniforms:En([Re.common,Re.displacementmap]),vertexShader:ft.depth_vert,fragmentShader:ft.depth_frag},normal:{uniforms:En([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,{opacity:{value:1}}]),vertexShader:ft.meshnormal_vert,fragmentShader:ft.meshnormal_frag},sprite:{uniforms:En([Re.sprite,Re.fog]),vertexShader:ft.sprite_vert,fragmentShader:ft.sprite_frag},background:{uniforms:{uvTransform:{value:new et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ft.background_vert,fragmentShader:ft.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new et}},vertexShader:ft.backgroundCube_vert,fragmentShader:ft.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ft.cube_vert,fragmentShader:ft.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ft.equirect_vert,fragmentShader:ft.equirect_frag},distance:{uniforms:En([Re.common,Re.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ft.distance_vert,fragmentShader:ft.distance_frag},shadow:{uniforms:En([Re.lights,Re.fog,{color:{value:new je(0)},opacity:{value:1}}]),vertexShader:ft.shadow_vert,fragmentShader:ft.shadow_frag}};wi.physical={uniforms:En([wi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new et},clearcoatNormalScale:{value:new at(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new et},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new et},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new et},sheen:{value:0},sheenColor:{value:new je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new et},transmissionSamplerSize:{value:new at},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new et},attenuationDistance:{value:0},attenuationColor:{value:new je(0)},specularColor:{value:new je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new et},anisotropyVector:{value:new at},anisotropyMap:{value:null},anisotropyMapTransform:{value:new et}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag};var Wl={r:0,b:0,g:0},xx=new Ft,Rd=new et;Rd.set(-1,0,0,0,1,0,0,0,1);function yx(i,e,t,n,s,r){let o=new je(0),a=s===!0?0:1,c,l,u=null,d=0,h=null;function m(_){let w=_.isScene===!0?_.background:null;if(w&&w.isTexture){let S=_.backgroundBlurriness>0;w=e.get(w,S)}return w}function x(_){let w=!1,S=m(_);S===null?f(o,a):S&&S.isColor&&(f(S,1),w=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(_,w){let S=m(w);S&&S.isCubeTexture?(l===void 0&&(l=new At(new Qn(1,1,1),new mn({name:"BackgroundCubeMaterial",uniforms:Xs(wi.backgroundCube.uniforms),vertexShader:wi.backgroundCube.vertexShader,fragmentShader:wi.backgroundCube.fragmentShader,side:vn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(b,v,g){this.matrixWorld.copyPosition(g.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=S,l.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(xx.makeRotationFromEuler(w.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Rd),l.material.toneMapped=xt.getTransfer(S.colorSpace)!==It,(u!==S||d!==S.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=S,d=S.version,h=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null)):S&&S.isTexture&&(c===void 0&&(c=new At(new Un(2,2),new mn({name:"BackgroundMaterial",uniforms:Xs(wi.background.uniforms),vertexShader:wi.background.vertexShader,fragmentShader:wi.background.fragmentShader,side:ms,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=S,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.toneMapped=xt.getTransfer(S.colorSpace)!==It,S.matrixAutoUpdate===!0&&S.updateMatrix(),c.material.uniforms.uvTransform.value.copy(S.matrix),(u!==S||d!==S.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=S,d=S.version,h=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function f(_,w){_.getRGB(Wl,Mh(i)),t.buffers.color.setClear(Wl.r,Wl.g,Wl.b,w,r)}function p(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(_,w=1){o.set(_),a=w,f(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(_){a=_,f(o,a)},render:x,addToRenderList:y,dispose:p}}function _x(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,o=!1;function a(I,N,O,L,H){let B=!1,U=d(I,L,O,N);r!==U&&(r=U,l(r.object)),B=m(I,L,O,H),B&&x(I,L,O,H),H!==null&&e.update(H,i.ELEMENT_ARRAY_BUFFER),(B||o)&&(o=!1,S(I,N,O,L),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function c(){return i.createVertexArray()}function l(I){return i.bindVertexArray(I)}function u(I){return i.deleteVertexArray(I)}function d(I,N,O,L){let H=L.wireframe===!0,B=n[N.id];B===void 0&&(B={},n[N.id]=B);let U=I.isInstancedMesh===!0?I.id:0,P=B[U];P===void 0&&(P={},B[U]=P);let D=P[O.id];D===void 0&&(D={},P[O.id]=D);let J=D[H];return J===void 0&&(J=h(c()),D[H]=J),J}function h(I){let N=[],O=[],L=[];for(let H=0;H<t;H++)N[H]=0,O[H]=0,L[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:O,attributeDivisors:L,object:I,attributes:{},index:null}}function m(I,N,O,L){let H=r.attributes,B=N.attributes,U=0,P=O.getAttributes();for(let D in P)if(P[D].location>=0){let te=H[D],fe=B[D];if(fe===void 0&&(D==="instanceMatrix"&&I.instanceMatrix&&(fe=I.instanceMatrix),D==="instanceColor"&&I.instanceColor&&(fe=I.instanceColor)),te===void 0||te.attribute!==fe||fe&&te.data!==fe.data)return!0;U++}return r.attributesNum!==U||r.index!==L}function x(I,N,O,L){let H={},B=N.attributes,U=0,P=O.getAttributes();for(let D in P)if(P[D].location>=0){let te=B[D];te===void 0&&(D==="instanceMatrix"&&I.instanceMatrix&&(te=I.instanceMatrix),D==="instanceColor"&&I.instanceColor&&(te=I.instanceColor));let fe={};fe.attribute=te,te&&te.data&&(fe.data=te.data),H[D]=fe,U++}r.attributes=H,r.attributesNum=U,r.index=L}function y(){let I=r.newAttributes;for(let N=0,O=I.length;N<O;N++)I[N]=0}function f(I){p(I,0)}function p(I,N){let O=r.newAttributes,L=r.enabledAttributes,H=r.attributeDivisors;O[I]=1,L[I]===0&&(i.enableVertexAttribArray(I),L[I]=1),H[I]!==N&&(i.vertexAttribDivisor(I,N),H[I]=N)}function _(){let I=r.newAttributes,N=r.enabledAttributes;for(let O=0,L=N.length;O<L;O++)N[O]!==I[O]&&(i.disableVertexAttribArray(O),N[O]=0)}function w(I,N,O,L,H,B,U){U===!0?i.vertexAttribIPointer(I,N,O,H,B):i.vertexAttribPointer(I,N,O,L,H,B)}function S(I,N,O,L){y();let H=L.attributes,B=O.getAttributes(),U=N.defaultAttributeValues;for(let P in B){let D=B[P];if(D.location>=0){let J=H[P];if(J===void 0&&(P==="instanceMatrix"&&I.instanceMatrix&&(J=I.instanceMatrix),P==="instanceColor"&&I.instanceColor&&(J=I.instanceColor)),J!==void 0){let te=J.normalized,fe=J.itemSize,De=e.get(J);if(De===void 0)continue;let Q=De.buffer,ve=De.type,Pe=De.bytesPerElement,Be=ve===i.INT||ve===i.UNSIGNED_INT||J.gpuType===al;if(J.isInterleavedBufferAttribute){let ge=J.data,Je=ge.isInterleavedBuffer===!0?ge.stride:ge.itemSize,Pt=J.offset;if(ge.isInstancedInterleavedBuffer||ge.isInstancedBufferAttribute){for(let He=0;He<D.locationSize;He++)p(D.location+He,ge.meshPerAttribute);I.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=ge.meshPerAttribute*ge.count)}else for(let He=0;He<D.locationSize;He++)f(D.location+He);i.bindBuffer(i.ARRAY_BUFFER,Q);for(let He=0;He<D.locationSize;He++)w(D.location+He,fe/D.locationSize,ve,te,Je*Pe,(Pt+fe/D.locationSize*He)*Pe,Be)}else{if(J.isInstancedBufferAttribute){for(let ge=0;ge<D.locationSize;ge++)p(D.location+ge,J.meshPerAttribute);I.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let ge=0;ge<D.locationSize;ge++)f(D.location+ge);i.bindBuffer(i.ARRAY_BUFFER,Q);for(let ge=0;ge<D.locationSize;ge++)w(D.location+ge,fe/D.locationSize,ve,te,fe*Pe,fe/D.locationSize*ge*Pe,Be)}}else if(U!==void 0){let te=U[P];if(te!==void 0)switch(te.length){case 2:i.vertexAttrib2fv(D.location,te);break;case 3:i.vertexAttrib3fv(D.location,te);break;case 4:i.vertexAttrib4fv(D.location,te);break;default:i.vertexAttrib1fv(D.location,te)}}}}_()}function b(){E();for(let I in n){let N=n[I];for(let O in N){let L=N[O];for(let H in L){let B=L[H];for(let U in B)u(B[U].object),delete B[U];delete L[H]}}delete n[I]}}function v(I){if(n[I.id]===void 0)return;let N=n[I.id];for(let O in N){let L=N[O];for(let H in L){let B=L[H];for(let U in B)u(B[U].object),delete B[U];delete L[H]}}delete n[I.id]}function g(I){for(let N in n){let O=n[N];for(let L in O){let H=O[L];if(H[I.id]===void 0)continue;let B=H[I.id];for(let U in B)u(B[U].object),delete B[U];delete H[I.id]}}}function M(I){for(let N in n){let O=n[N],L=I.isInstancedMesh===!0?I.id:0,H=O[L];if(H!==void 0){for(let B in H){let U=H[B];for(let P in U)u(U[P].object),delete U[P];delete H[B]}delete O[L],Object.keys(O).length===0&&delete n[N]}}}function E(){R(),o=!0,r!==s&&(r=s,l(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:E,resetDefaultState:R,dispose:b,releaseStatesOfGeometry:v,releaseStatesOfObject:M,releaseStatesOfProgram:g,initAttributes:y,enableAttribute:f,disableUnusedAttributes:_}}function vx(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function o(c,l,u){u!==0&&(i.drawArraysInstanced(n,c,l,u),t.update(l,n,u))}function a(c,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,u);let h=0;for(let m=0;m<u;m++)h+=l[m];t.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Mx(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let g=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(g){return!(g!==pi&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(g){let M=g===di&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(g!==Gn&&g!==ei&&!M&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&($e("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&$e("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&$e("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),f=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=i.getParameter(i.MAX_SAMPLES),v=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:m,maxVertexTextures:x,maxTextureSize:y,maxCubemapSize:f,maxAttributes:p,maxVertexUniforms:_,maxVaryings:w,maxFragmentUniforms:S,maxSamples:b,samples:v}}function bx(i){let e=this,t=null,n=0,s=!1,r=!1,o=new ui,a=new et,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let m=d.length!==0||h||n!==0||s;return s=h,n=d.length,m},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,m){let x=d.clippingPlanes,y=d.clipIntersection,f=d.clipShadows,p=i.get(d);if(!s||x===null||x.length===0||r&&!f)r?u(null):l();else{let _=r?0:n,w=_*4,S=p.clippingState||null;c.value=S,S=u(x,h,w,m);for(let b=0;b!==w;++b)S[b]=t[b];p.clippingState=S,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,h,m,x){let y=d!==null?d.length:0,f=null;if(y!==0){if(f=c.value,x!==!0||f===null){let p=m+y*4,_=h.matrixWorldInverse;a.getNormalMatrix(_),(f===null||f.length<p)&&(f=new Float32Array(p));for(let w=0,S=m;w!==y;++w,S+=4)o.copy(d[w]).applyMatrix4(_,a),o.normal.toArray(f,S),f[S+3]=o.constant}c.value=f,c.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,f}}var Po=class extends Nn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new ho(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Qn(5,5,5),r=new mn({name:"CubemapFromEquirect",uniforms:Xs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:vn,blending:ks});r.uniforms.tEquirect.value=t;let o=new At(s,r),a=t.minFilter;return t.minFilter===Wi&&(t.minFilter=_n),new Ur(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},ad=256,Sx=3,wx=20,Id=256,Pd=16,Tx=3,Ax=new X,Ex=new je,ql=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ur(1,10,null),this._boxMesh=new At(new Qn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=Ax}=r,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let d=c.autoClear,h=c.autoClearColor,m=c.autoClearDepth,x=c.autoClearStencil,y=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,y===null&&(e.background=c.getClearColor(Ex));let f=new Ur(n,s,u);return f.position.copy(a),f.update(c,e),c.autoClear=d,c.autoClearColor=h,c.autoClearDepth=m,c.autoClearStencil=x,e.background=y,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=hd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=cd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(ad,nd(e))}_fromTexture(e,t){e.mapping===Hs||e.mapping===zr?this._setSize(e.image.length===0?ad:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=ld(e,!1,!1),n=Math.log2(e)-Sx;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ld(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Hs||e.mapping===zr?(this._cubemapMaterial===null&&(this._cubemapMaterial=hd()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=cd()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Cx(),this._integrationMaterial=Rx());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Pd);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-Tx)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let c=a>0?Math.log2(t)+.5*Math.log2(6/(Id*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Ix());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function ld(i,e,t){return new Po(i,{minFilter:Wi,generateMipmaps:e,type:di,colorSpace:no,depthBuffer:t})}function Lo(i,e,t){return new mn({name:i,uniforms:e,vertexShader:ft.cube_vert,fragmentShader:t,side:vn,blending:ks,depthTest:!1,depthWrite:!1})}function Cx(){return Lo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Id}u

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
	`)}function Rx(){return Lo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Pd}},`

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
	`)}function Ix(){return Lo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${wx}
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
	`)}function cd(){return Lo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function hd(){return Lo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Px(i){let e=new WeakMap,t=new WeakMap,n=null;function s(h,m=!1){return h==null?null:m?o(h):r(h)}function r(h){if(h&&h.isTexture){let m=h.mapping;if(m===sl||m===rl)if(e.has(h)){let x=e.get(h).texture;return a(x,h.mapping)}else{let x=h.image;if(x&&x.height>0){let y=new Po(x.height);return y.fromEquirectangularTexture(i,h),e.set(h,y),h.addEventListener("dispose",l),a(y.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let m=h.mapping,x=m===sl||m===rl,y=m===Hs||m===zr;if(x||y){let f=t.get(h),p=f!==void 0?f.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==p)return n===null&&(n=new ql(i)),f=x?n.fromEquirectangular(h,f):n.fromCubemap(h,f),f.texture.pmremVersion=h.pmremVersion,t.set(h,f),f.texture;if(f!==void 0)return f.texture;{let _=h.image;return x&&_&&_.height>0||y&&_&&c(_)?(n===null&&(n=new ql(i)),f=x?n.fromEquirectangular(h):n.fromCubemap(h),f.texture.pmremVersion=h.pmremVersion,t.set(h,f),h.addEventListener("dispose",u),f.texture):null}}}return h}function a(h,m){return m===sl?h.mapping=Hs:m===rl&&(h.mapping=zr),h}function c(h){let m=0,x=6;for(let y=0;y<x;y++)h[y]!==void 0&&m++;return m===x}function l(h){let m=h.target;m.removeEventListener("dispose",l);let x=e.get(m);x!==void 0&&(e.delete(m),x.dispose())}function u(h){let m=h.target;m.removeEventListener("dispose",u);let x=t.get(m);x!==void 0&&(t.delete(m),x.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function Lx(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&eo("WebGLRenderer: "+n+" extension not supported."),s}}}function Dx(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(x=>delete s[x]);function a(x){c(x.target)}function c(x){x.index!==null&&e.remove(x.index);for(let f in x.attributes)e.remove(x.attributes[f]);x.removeEventListener("dispose",a),delete s[x.id],o.unregister(x);let y=r.get(x);y&&(e.remove(y),r.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,t.memory.geometries--}function l(x,y){return s[y.id]!==void 0||(y.addEventListener("dispose",a),s[y.id]=new WeakRef(y),o.register(y,y.id,y),t.memory.geometries++),y}function u(x){let y=x.attributes;for(let f in y)e.update(y[f],i.ARRAY_BUFFER)}function d(x){let y=x.index,f=x.attributes.position,p=0;if(f===void 0)return;let _=y!==null?y.array.length:f.array.length/3-1,w=f.count>=65535?lo:ao,S=new w(Math.ceil(_/3)*6,1),b=S.array;if(y!==null){let g=y.array;p=y.version;for(let M=0,E=0;M<_;M+=3){let R=g[M+0],I=g[M+1],N=g[M+2];b[E++]=R,b[E++]=I,b[E++]=I,b[E++]=N,b[E++]=N,b[E++]=R}}else{p=f.version;for(let g=0,M=0;g<_;g+=3){let E=g+0,R=g+1,I=g+2;b[M++]=E,b[M++]=R,b[M++]=R,b[M++]=I,b[M++]=I,b[M++]=E}}S.version=p;let v=r.get(x);v&&e.remove(v),r.set(x,S)}function h(x){let y=r.get(x);if(y){let f=x.index;f!==null&&y.version<f.version&&d(x)}else d(x);return r.get(x)}function m(){for(let x in s){let y=s[x].deref();y!==void 0&&c(y)}}return{get:l,update:u,getWireframeAttribute:h,dispose:m}}function Nx(i,e,t){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,h){i.drawElements(n,h,r,d*o),t.update(h,n,1)}function l(d,h,m){m!==0&&(i.drawElementsInstanced(n,h,r,d*o,m),t.update(h,n,m))}function u(d,h,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,d,0,m);let y=0;for(let f=0;f<m;f++)y+=h[f];t.update(y,n,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function Ux(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:Qe("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Fx(i,e,t){let n=new WeakMap,s=new Ht;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0,h=n.get(a);if(h===void 0||h.count!==d){let E=function(){g.dispose(),n.delete(a),a.removeEventListener("dispose",E)};h!==void 0&&h.texture.dispose();let m=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,f=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],w=0;m===!0&&(w=1),x===!0&&(w=2),y===!0&&(w=3);let S=a.attributes.position.count*w,b=1;S>e.maxTextureSize&&(b=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let v=new Float32Array(S*b*4*d),g=new so(v,S,b,d);g.type=ei,g.needsUpdate=!0;let M=w*4;for(let R=0;R<d;R++){let I=f[R],N=p[R],O=_[R],L=S*b*4*R;for(let H=0;H<I.count;H++){let B=H*M;m===!0&&(s.fromBufferAttribute(I,H),v[L+B+0]=s.x,v[L+B+1]=s.y,v[L+B+2]=s.z,v[L+B+3]=0),x===!0&&(s.fromBufferAttribute(N,H),v[L+B+4]=s.x,v[L+B+5]=s.y,v[L+B+6]=s.z,v[L+B+7]=0),y===!0&&(s.fromBufferAttribute(O,H),v[L+B+8]=s.x,v[L+B+9]=s.y,v[L+B+10]=s.z,v[L+B+11]=O.itemSize===4?s.w:1)}}h={count:d,texture:g,size:new at(S,b)},n.set(a,h),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let m=0;for(let y=0;y<l.length;y++)m+=l[y];let x=a.morphTargetsRelative?1:1-m;c.getUniforms().setValue(i,"morphTargetBaseInfluence",x),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function Ox(i,e,t,n,s){let r=new WeakMap;function o(l){let u=s.render.frame,d=l.geometry,h=e.get(l,d);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==u&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,u))),l.isSkinnedMesh){let m=l.skeleton;r.get(m)!==u&&(m.update(),r.set(m,u))}return h}function a(){r=new WeakMap}function c(l){let u=l.target;u.removeEventListener("dispose",c),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var zx={[th]:"LINEAR_TONE_MAPPING",[nh]:"REINHARD_TONE_MAPPING",[ih]:"CINEON_TONE_MAPPING",[sh]:"ACES_FILMIC_TONE_MAPPING",[oh]:"AGX_TONE_MAPPING",[ah]:"NEUTRAL_TONE_MAPPING",[rh]:"CUSTOM_TONE_MAPPING"};function Bx(i,e,t,n,s,r){let o=new Nn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,u=new zt;u.setAttribute("position",new rt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new rt([0,2,0,0,2,0],2));let d=new Va({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new At(u,d),m=new vo(-1,1,1,-1,0,1),x=null,y=null,f=!1,p,_=null,w=[],S=!1;this.setSize=function(b,v){o.setSize(b,v),a!==null&&a.setSize(b,v),c!==null&&c.setSize(b,v);for(let g=0;g<w.length;g++){let M=w[g];M.setSize&&M.setSize(b,v)}},this.setEffects=function(b){w=b,S=w.length>0&&w[0].isRenderPass===!0;let v=o.width,g=o.height;w.length>0&&a===null&&(a=new Nn(v,g,{type:di,depthBuffer:!1,stencilBuffer:!1}),c=new Nn(v,g,{type:di,depthBuffer:!1,stencilBuffer:!1}));let M=s===!0&&w.some(E=>E.needsDepthTexture===!0);M!==(o.depthTexture!==null)&&(M===!0&&l===null&&(l=new Hi(v,g),r===!0&&(l.format=Xi,l.type=Ws)),o.dispose(),o.depthTexture=M?l:null,o.resolveDepthBuffer=M,o.storeMultisampledDepthBuffer=M);for(let E=0;E<w.length;E++){let R=w[E];R.setSize&&R.setSize(v,g),M&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(l)}},this.begin=function(b,v){if(f||b.toneMapping===bi&&w.length===0)return!1;if(_=v,v!==null){let g=v.width,M=v.height;(o.width!==g||o.height!==M)&&this.setSize(g,M)}return S===!1&&b.setRenderTarget(o),p=b.toneMapping,b.toneMapping=bi,!0},this.hasRenderPass=function(){return S},this.end=function(b,v){b.toneMapping=p,f=!0;let g=o,M=a;for(let E=0;E<w.length;E++){let R=w[E];R.enabled!==!1&&(R.render(b,M,g,v),R.needsSwap!==!1&&(g=M,M=M===a?c:a))}if(x!==b.outputColorSpace||y!==b.toneMapping){x=b.outputColorSpace,y=b.toneMapping,d.defines={},xt.getTransfer(x)===It&&(d.defines.SRGB_TRANSFER="");let E=zx[y];E&&(d.defines[E]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=g.texture,b.setRenderTarget(_),b.render(h,m),_=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var Ld=new An,Dd=new Hi(1,1),Nd=new uo(1),Ud=new so,Fd=new Ba,Od=new ho,ud=[],fd=[],dd=new Float32Array(16),pd=new Float32Array(9),md=new Float32Array(4);function Vr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=ud[s];if(r===void 0&&(r=new Float32Array(s),ud[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function rn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function on(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Zl(i,e){let t=fd[e];t===void 0&&(t=new Int32Array(e),fd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function kx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Gx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(rn(t,e))return;i.uniform2fv(this.addr,e),on(t,e)}}function Vx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(rn(t,e))return;i.uniform3fv(this.addr,e),on(t,e)}}function Hx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(rn(t,e))return;i.uniform4fv(this.addr,e),on(t,e)}}function Wx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(rn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),on(t,e)}else{if(rn(t,n))return;md.set(n),i.uniformMatrix2fv(this.addr,!1,md),on(t,n)}}function Xx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(rn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),on(t,e)}else{if(rn(t,n))return;pd.set(n),i.uniformMatrix3fv(this.addr,!1,pd),on(t,n)}}function qx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(rn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),on(t,e)}else{if(rn(t,n))return;dd.set(n),i.uniformMatrix4fv(this.addr,!1,dd),on(t,n)}}function Yx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Zx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(rn(t,e))return;i.uniform2iv(this.addr,e),on(t,e)}}function Jx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(rn(t,e))return;i.uniform3iv(this.addr,e),on(t,e)}}function Kx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(rn(t,e))return;i.uniform4iv(this.addr,e),on(t,e)}}function $x(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function jx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(rn(t,e))return;i.uniform2uiv(this.addr,e),on(t,e)}}function Qx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(rn(t,e))return;i.uniform3uiv(this.addr,e),on(t,e)}}function ey(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(rn(t,e))return;i.uniform4uiv(this.addr,e),on(t,e)}}function Jl(i){return i.version===0&&(i.compareFunction=xh,i.needsUpdate=!0),i}function ty(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Jl(Dd):r=Ld,t.setTexture2D(e||r,s)}function ny(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Fd,s)}function iy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Jl(Nd):r=Od,t.setTextureCube(e||r,s)}function sy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Ud,s)}function ry(i){switch(i){case 5126:return kx;case 35664:return Gx;case 35665:return Vx;case 35666:return Hx;case 35674:return Wx;case 35675:return Xx;case 35676:return qx;case 5124:case 35670:return Yx;case 35667:case 35671:return Zx;case 35668:case 35672:return Jx;case 35669:case 35673:return Kx;case 5125:return $x;case 36294:return jx;case 36295:return Qx;case 36296:return ey;case 35678:case 36198:case 36298:case 36306:case 35682:return ty;case 35679:case 36299:case 36307:return ny;case 35680:case 36300:case 36308:case 36293:return iy;case 36289:case 36303:case 36311:case 36292:return sy}}function oy(i,e){i.uniform1fv(this.addr,e)}function ay(i,e){let t=Vr(e,this.size,2);i.uniform2fv(this.addr,t)}function ly(i,e){let t=Vr(e,this.size,3);i.uniform3fv(this.addr,t)}function cy(i,e){let t=Vr(e,this.size,4);i.uniform4fv(this.addr,t)}function hy(i,e){let t=Vr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function uy(i,e){let t=Vr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function fy(i,e){let t=Vr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function dy(i,e){i.uniform1iv(this.addr,e)}function py(i,e){i.uniform2iv(this.addr,e)}function my(i,e){i.uniform3iv(this.addr,e)}function gy(i,e){i.uniform4iv(this.addr,e)}function xy(i,e){i.uniform1uiv(this.addr,e)}function yy(i,e){i.uniform2uiv(this.addr,e)}function _y(i,e){i.uniform3uiv(this.addr,e)}function vy(i,e){i.uniform4uiv(this.addr,e)}function My(i,e,t){let n=this.cache,s=e.length,r=Zl(t,s);rn(n,r)||(i.uniform1iv(this.addr,r),on(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Jl(Dd):o=Ld;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function by(i,e,t){let n=this.cache,s=e.length,r=Zl(t,s);rn(n,r)||(i.uniform1iv(this.addr,r),on(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Fd,r[o])}function Sy(i,e,t){let n=this.cache,s=e.length,r=Zl(t,s);rn(n,r)||(i.uniform1iv(this.addr,r),on(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Jl(Nd):o=Od;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function wy(i,e,t){let n=this.cache,s=e.length,r=Zl(t,s);rn(n,r)||(i.uniform1iv(this.addr,r),on(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Ud,r[o])}function Ty(i){switch(i){case 5126:return oy;case 35664:return ay;case 35665:return ly;case 35666:return cy;case 35674:return hy;case 35675:return uy;case 35676:return fy;case 5124:case 35670:return dy;case 35667:case 35671:return py;case 35668:case 35672:return my;case 35669:case 35673:return gy;case 5125:return xy;case 36294:return yy;case 36295:return _y;case 36296:return vy;case 35678:case 36198:case 36298:case 36306:case 35682:return My;case 35679:case 36299:case 36307:return by;case 35680:case 36300:case 36308:case 36293:return Sy;case 36289:case 36303:case 36311:case 36292:return wy}}var Lh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=ry(t.type)}},Dh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ty(t.type)}},Nh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Ih=/(\w+)(\])?(\[|\.)?/g;function gd(i,e){i.seq.push(e),i.map[e.id]=e}function Ay(i,e,t){let n=i.name,s=n.length;for(Ih.lastIndex=0;;){let r=Ih.exec(n),o=Ih.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){gd(t,l===void 0?new Lh(a,i,e):new Dh(a,i,e));break}else{let d=t.map[a];d===void 0&&(d=new Nh(a),gd(t,d)),t=d}}}var Gr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),c=e.getUniformLocation(t,a.name);Ay(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function xd(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Ey=37297,Cy=0;function Ry(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var yd=new et;function Iy(i){xt._getMatrix(yd,xt.workingColorSpace,i);let e=`mat3( ${yd.elements.map(t=>t.toFixed(4))} )`;switch(xt.getTransfer(i)){case io:return[e,"LinearTransferOETF"];case It:return[e,"sRGBTransferOETF"];default:return $e("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function _d(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Ry(i.getShaderSource(e),a)}else return r}function Py(i,e){let t=Iy(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Ly={[th]:"Linear",[nh]:"Reinhard",[ih]:"Cineon",[sh]:"ACESFilmic",[oh]:"AgX",[ah]:"Neutral",[rh]:"Custom"};function Dy(i,e){let t=Ly[e];return t===void 0?($e("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Xl=new X;function Ny(){xt.getLuminanceCoefficients(Xl);let i=Xl.x.toFixed(4),e=Xl.y.toFixed(4),t=Xl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Uy(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Io).join(`
`)}function Fy(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Oy(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Io(i){return i!==""}function vd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Md(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var zy=/^[ \t]*#include +<([\w\d./]+)>/gm;function Uh(i){return i.replace(zy,By)}function By(i,e){let t=ft[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Uh(t)}var ky=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function bd(i){return i.replace(ky,Gy)}function Gy(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Sd(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var Vy={[Bs]:"SHADOWMAP_TYPE_PCF",[Fr]:"SHADOWMAP_TYPE_VSM"};function Hy(i){return Vy[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Wy={[zr]:"ENVMAP_MODE_REFRACTION"};function Xy(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Wy[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var qy={[il]:"ENVMAP_BLENDING_MULTIPLY",[kf]:"ENVMAP_BLENDING_MIX",[Gf]:"ENVMAP_BLENDING_ADD"};function Yy(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":qy[i.combine]||"ENVMAP_BLENDING_NONE"}function Zy(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=Hy(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Xy(t),d=Yy(t),h=Uy(t),m=Fy(r),x=s.createProgram(),y,f,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Io).join(`
`),y.length>0&&(y+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Io).join(`
`),f.length>0&&(f+=`
`)):(y=[Sd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Io).join(`
`),f=[Sd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==bi?"#define TONE_MAPPING":"",t.toneMapping!==bi?ft.tonemapping_pars_fragment:"",t.toneMapping!==bi?Dy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ft.colorspace_pars_fragment,Py("linearToOutputTexel",t.outputColorSpace),Ny(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Io).join(`
`)),o=Uh(o),o=vd(o,t),o=Md(o,t),a=Uh(a),a=vd(a,t),a=Md(a,t),o=bd(o),a=bd(a),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,y=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,f=["#define varying in",t.glslVersion===yh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===yh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let _=p+y+o,w=p+f+a,S=xd(s,s.VERTEX_SHADER,_),b=xd(s,s.FRAGMENT_SHADER,w);s.attachShader(x,S),s.attachShader(x,b),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function v(R){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(x)||"",N=s.getShaderInfoLog(S)||"",O=s.getShaderInfoLog(b)||"",L=I.trim(),H=N.trim(),B=O.trim(),U=!0,P=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,S,b);else{let D=_d(s,S,"vertex"),J=_d(s,b,"fragment");Qe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+L+`
`+D+`
`+J)}else L!==""?$e("WebGLProgram: Program Info Log:",L):(H===""||B==="")&&(P=!1);P&&(R.diagnostics={runnable:U,programLog:L,vertexShader:{log:H,prefix:y},fragmentShader:{log:B,prefix:f}})}s.deleteShader(S),s.deleteShader(b),g=new Gr(s,x),M=Oy(s,x)}let g;this.getUniforms=function(){return g===void 0&&v(this),g};let M;this.getAttributes=function(){return M===void 0&&v(this),M};let E=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=s.getProgramParameter(x,Ey)),E},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Cy++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=S,this.fragmentShader=b,this}var Jy=0,Fh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Oh(e),t.set(e,n)),n}},Oh=class{constructor(e){this.id=Jy++,this.code=e,this.usedTimes=0}};function Ky(i){return i===gs||i===Ao||i===Eo}function $y(i,e,t,n,s,r){let o=new ro,a=new Fh,c=new Set,l=[],u=new Map,d=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(g){return c.add(g),g===0?"uv":`uv${g}`}function x(g,M,E,R,I,N){let O=R.fog,L=I.geometry,H=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?R.environment:null,B=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,U=e.get(g.envMap||H,B),P=h[g.type],D=n.precision;g.precision!==null&&(D=n.getMaxPrecision(g.precision),D!==g.precision&&$e("WebGLProgram.getParameters:",g.precision,"not supported, using",D,"instead."));let J=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,te=J!==void 0?J.length:0,fe=0;L.morphAttributes.position!==void 0&&(fe=1),L.morphAttributes.normal!==void 0&&(fe=2),L.morphAttributes.color!==void 0&&(fe=3);let De,Q,ve,Pe;if(P){let Ce=wi[P];De=Ce.vertexShader,Q=Ce.fragmentShader}else{De=g.vertexShader,Q=g.fragmentShader;let Ce=a.getVertexShaderStage(g),Lt=a.getFragmentShaderStage(g);a.update(g,Ce,Lt),ve=Ce.id,Pe=Lt.id}let Be=i.getRenderTarget(),ge=i.state.buffers.depth.getReversed(),Je=I.isInstancedMesh===!0,Pt=I.isBatchedMesh===!0,He=!!g.map,_t=!!g.matcap,F=!!U,$=F&&U.isPMREMTexture===!0,he=!!g.aoMap,Le=!!g.lightMap,ue=!!g.bumpMap&&g.wireframe===!1,Mt=!!g.normalMap,Ke=!!g.displacementMap,ct=!!g.emissiveMap,Bt=!!g.metalnessMap,xn=!!g.roughnessMap,On=g.anisotropy>0,W=g.clearcoat>0,Cn=g.diffuseRoughness>0,Ct=g.dispersion>0,St=g.retroreflectivity>0,Te=g.iridescence>0,kt=g.sheen>0,Ge=g.transmission>0,We=On&&!!g.anisotropyMap,A=W&&!!g.clearcoatMap,T=W&&!!g.clearcoatNormalMap,G=W&&!!g.clearcoatRoughnessMap,oe=Cn&&!!g.diffuseRoughnessMap,ie=Te&&!!g.iridescenceMap,ae=Te&&!!g.iridescenceThicknessMap,de=kt&&!!g.sheenColorMap,ne=kt&&!!g.sheenRoughnessMap,se=!!g.specularMap,me=!!g.specularColorMap,z=!!g.specularIntensityMap,re=Ge&&!!g.transmissionMap,ee=Ge&&!!g.thicknessMap,be=!!g.gradientMap,ye=!!g.alphaMap,Me=g.alphaTest>0,ke=!!g.alphaHash,ht=!!g.extensions,pe=bi;g.toneMapped&&(Be===null||Be.isXRRenderTarget===!0)&&(pe=i.toneMapping);let Xe=$?U.isCompressedCubeTexture?U.image[0].mipmaps:U.mipmaps:null,ot={shaderID:P,shaderType:g.type,shaderName:g.name,vertexShader:De,fragmentShader:Q,defines:g.defines,customVertexShaderID:ve,customFragmentShaderID:Pe,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:D,batching:Pt,batchingColor:Pt&&I._colorsTexture!==null,instancing:Je,instancingColor:Je&&I.instanceColor!==null,instancingMorph:Je&&I.morphTexture!==null,outputColorSpace:Be===null?i.outputColorSpace:Be.isXRRenderTarget===!0?Be.texture.colorSpace:xt.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:He,matcap:_t,envMap:F,envMapMode:F&&U.mapping,envMapPMREM:$,envMapMaxLod:$?Xe.length-1:null,envMapSize:$?Xe[0].width:null,aoMap:he,lightMap:Le,bumpMap:ue,normalMap:Mt,displacementMap:Ke,emissiveMap:ct,normalMapObjectSpace:Mt&&g.normalMapType===Wf,normalMapTangentSpace:Mt&&g.normalMapType===Hl,packedNormalMap:Mt&&g.normalMapType===Hl&&Ky(g.normalMap.format),metalnessMap:Bt,roughnessMap:xn,anisotropy:On,anisotropyMap:We,clearcoat:W,clearcoatMap:A,clearcoatNormalMap:T,clearcoatRoughnessMap:G,diffuseRoughness:Cn,diffuseRoughnessMap:oe,dispersion:Ct,retroreflection:St,iridescence:Te,iridescenceMap:ie,iridescenceThicknessMap:ae,sheen:kt,sheenColorMap:de,sheenRoughnessMap:ne,specularMap:se,specularColorMap:me,specularIntensityMap:z,transmission:Ge,transmissionMap:re,thicknessMap:ee,gradientMap:be,opaque:g.transparent===!1&&g.blending===Or&&g.alphaToCoverage===!1,alphaMap:ye,alphaTest:Me,alphaHash:ke,combine:g.combine,mapUv:He&&m(g.map.channel),aoMapUv:he&&m(g.aoMap.channel),lightMapUv:Le&&m(g.lightMap.channel),bumpMapUv:ue&&m(g.bumpMap.channel),normalMapUv:Mt&&m(g.normalMap.channel),displacementMapUv:Ke&&m(g.displacementMap.channel),emissiveMapUv:ct&&m(g.emissiveMap.channel),metalnessMapUv:Bt&&m(g.metalnessMap.channel),roughnessMapUv:xn&&m(g.roughnessMap.channel),anisotropyMapUv:We&&m(g.anisotropyMap.channel),clearcoatMapUv:A&&m(g.clearcoatMap.channel),clearcoatNormalMapUv:T&&m(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&m(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:oe&&m(g.diffuseRoughnessMap.channel),iridescenceMapUv:ie&&m(g.iridescenceMap.channel),iridescenceThicknessMapUv:ae&&m(g.iridescenceThicknessMap.channel),sheenColorMapUv:de&&m(g.sheenColorMap.channel),sheenRoughnessMapUv:ne&&m(g.sheenRoughnessMap.channel),specularMapUv:se&&m(g.specularMap.channel),specularColorMapUv:me&&m(g.specularColorMap.channel),specularIntensityMapUv:z&&m(g.specularIntensityMap.channel),transmissionMapUv:re&&m(g.transmissionMap.channel),thicknessMapUv:ee&&m(g.thicknessMap.channel),alphaMapUv:ye&&m(g.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(Mt||On),vertexNormals:!!L.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!L.attributes.uv&&(He||ye),fog:!!O,useFog:g.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||L.attributes.normal===void 0&&Mt===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ge,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:te,morphTextureStride:fe,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:N.filter(Ce=>Ce.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&E.length>0,shadowMapType:i.shadowMap.type,toneMapping:pe,decodeVideoTexture:He&&g.map.isVideoTexture===!0&&xt.getTransfer(g.map.colorSpace)===It,decodeVideoTextureEmissive:ct&&g.emissiveMap.isVideoTexture===!0&&xt.getTransfer(g.emissiveMap.colorSpace)===It,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===en,flipSided:g.side===vn,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:ht&&g.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ht&&g.extensions.multiDraw===!0||Pt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return ot.vertexUv1s=c.has(1),ot.vertexUv2s=c.has(2),ot.vertexUv3s=c.has(3),c.clear(),ot}function y(g){let M=[];if(g.shaderID?M.push(g.shaderID):(M.push(g.customVertexShaderID),M.push(g.customFragmentShaderID)),g.defines!==void 0)for(let E in g.defines)M.push(E),M.push(g.defines[E]);return g.isRawShaderMaterial===!1&&(f(M,g),p(M,g),M.push(i.outputColorSpace)),M.push(g.customProgramCacheKey),M.join()}function f(g,M){g.push(M.precision),g.push(M.outputColorSpace),g.push(M.envMapMode),g.push(M.envMapPMREM),g.push(M.envMapMaxLod),g.push(M.envMapSize),g.push(M.mapUv),g.push(M.alphaMapUv),g.push(M.lightMapUv),g.push(M.aoMapUv),g.push(M.bumpMapUv),g.push(M.normalMapUv),g.push(M.displacementMapUv),g.push(M.emissiveMapUv),g.push(M.metalnessMapUv),g.push(M.roughnessMapUv),g.push(M.anisotropyMapUv),g.push(M.clearcoatMapUv),g.push(M.clearcoatNormalMapUv),g.push(M.clearcoatRoughnessMapUv),g.push(M.diffuseRoughnessMapUv),g.push(M.iridescenceMapUv),g.push(M.iridescenceThicknessMapUv),g.push(M.sheenColorMapUv),g.push(M.sheenRoughnessMapUv),g.push(M.specularMapUv),g.push(M.specularColorMapUv),g.push(M.specularIntensityMapUv),g.push(M.transmissionMapUv),g.push(M.thicknessMapUv),g.push(M.combine),g.push(M.fogExp2),g.push(M.sizeAttenuation),g.push(M.morphTargetsCount),g.push(M.numSunLights),g.push(M.numDirLights),g.push(M.numPointLights),g.push(M.numSpotLights),g.push(M.numSpotLightMaps),g.push(M.numHemiLights),g.push(M.numRectAreaLights),g.push(M.numSunLightShadows),g.push(M.numDirLightShadows),g.push(M.numPointLightShadows),g.push(M.numSpotLightShadows),g.push(M.numSpotLightShadowsWithMaps),g.push(M.numLightProbes),g.push(M.numLightProbeGrids),g.push(M.shadowMapType),g.push(M.toneMapping),g.push(M.numClippingPlanes),g.push(M.numClipIntersection),g.push(M.depthPacking)}function p(g,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.retroreflection&&o.enable(24),M.diffuseRoughness&&o.enable(25),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),g.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),g.push(o.mask)}function _(g){let M=h[g.type],E;if(M){let R=wi[M];E=sd.clone(R.uniforms)}else E=g.uniforms;return E}function w(g,M){let E=u.get(M);return E!==void 0?++E.usedTimes:(E=new Zy(i,M,g,s),l.push(E),u.set(M,E)),E}function S(g){if(--g.usedTimes===0){let M=l.indexOf(g);l[M]=l[l.length-1],l.pop(),u.delete(g.cacheKey),g.destroy()}}function b(g){a.remove(g)}function v(){a.dispose()}return{getParameters:x,getProgramCacheKey:y,getUniforms:_,acquireProgram:w,releaseProgram:S,releaseShaderCache:b,programs:l,dispose:v}}function jy(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Qy(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function wd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Td(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(h){let m=0;return h.isInstancedMesh&&(m+=2),h.isSkinnedMesh&&(m+=1),m}function a(h,m,x,y,f,p){let _=i[e];return _===void 0?(_={id:h.id,object:h,geometry:m,material:x,materialVariant:o(h),groupOrder:y,renderOrder:h.renderOrder,z:f,group:p},i[e]=_):(_.id=h.id,_.object=h,_.geometry=m,_.material=x,_.materialVariant=o(h),_.groupOrder=y,_.renderOrder=h.renderOrder,_.z=f,_.group=p),e++,_}function c(h,m,x,y,f,p,_){_.reversedDepth===!0&&(f=-f);let w=a(h,m,x,y,f,p);x.transmission>0?n.push(w):x.transparent===!0?s.push(w):t.push(w)}function l(h,m,x,y,f,p){let _=a(h,m,x,y,f,p);x.transmission>0?n.unshift(_):x.transparent===!0?s.unshift(_):t.unshift(_)}function u(h,m){t.length>1&&t.sort(h||Qy),n.length>1&&n.sort(m||wd),s.length>1&&s.sort(m||wd)}function d(){for(let h=e,m=i.length;h<m;h++){let x=i[h];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:d,sort:u}}function e_(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Td,i.set(n,[o])):s>=r.length?(o=new Td,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function t_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new X,color:new je};break;case"SpotLight":t={position:new X,direction:new X,color:new je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new X,color:new je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new X,skyColor:new je,groundColor:new je};break;case"RectAreaLight":t={color:new je,position:new X,halfWidth:new X,halfHeight:new X};break}return i[e.id]=t,t}}}function n_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var i_=0;function s_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function r_(i){let e=new t_,t=n_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new X);let s=new X,r=new Ft,o=new Ft;function a(l){let u=0,d=0,h=0;for(let N=0;N<9;N++)n.probe[N].set(0,0,0);let m=0,x=0,y=0,f=0,p=0,_=0,w=0,S=0,b=0,v=0,g=0,M=0,E=0,R=0;l.sort(s_);for(let N=0,O=l.length;N<O;N++){let L=l[N],H=L.color,B=L.intensity,U=L.distance,P=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===gs?P=L.shadow.map.texture:P=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)u+=H.r*B,d+=H.g*B,h+=H.b*B;else if(L.isLightProbe){for(let D=0;D<9;D++)n.probe[D].addScaledVector(L.sh.coefficients[D],B);R++}else if(L.isSunLight){let D=e.get(L);if(D.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let J=L.shadow,te=t.get(L);te.shadowIntensity=J.intensity,te.shadowBias=J.bias,te.shadowNormalBias=J.normalBias,te.shadowRadius=J.radius,te.shadowMapSize.copy(J.mapSize).multiply(J.getFrameExtents()),n.sunShadow[x]=te,n.sunShadowMap[x]=P;let fe=J.getViewportCount();for(let De=0;De<fe;De++)n.sunShadowMatrix[y+De]=J.getMatrix(De),n.sunShadowCascade[y+De]=J._cascadeData[De];y+=fe,x++}n.sun[m]=D,m++}else if(L.isDirectionalLight){let D=e.get(L);if(D.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let J=L.shadow,te=t.get(L);te.shadowIntensity=J.intensity,te.shadowBias=J.bias,te.shadowNormalBias=J.normalBias,te.shadowRadius=J.radius,te.shadowMapSize=J.mapSize,n.directionalShadow[f]=te,n.directionalShadowMap[f]=P,n.directionalShadowMatrix[f]=L.shadow.matrix,b++}n.directional[f]=D,f++}else if(L.isSpotLight){let D=e.get(L);D.position.setFromMatrixPosition(L.matrixWorld),D.color.copy(H).multiplyScalar(B),D.distance=U,D.coneCos=Math.cos(L.angle),D.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),D.decay=L.decay,n.spot[_]=D;let J=L.shadow;if(L.map&&(n.spotLightMap[M]=L.map,M++,J.updateMatrices(L),L.castShadow&&E++),n.spotLightMatrix[_]=J.matrix,L.castShadow){let te=t.get(L);te.shadowIntensity=J.intensity,te.shadowBias=J.bias,te.shadowNormalBias=J.normalBias,te.shadowRadius=J.radius,te.shadowMapSize=J.mapSize,n.spotShadow[_]=te,n.spotShadowMap[_]=P,g++}_++}else if(L.isRectAreaLight){let D=e.get(L);D.color.copy(H).multiplyScalar(B),D.halfWidth.set(L.width*.5,0,0),D.halfHeight.set(0,L.height*.5,0),n.rectArea[w]=D,w++}else if(L.isPointLight){let D=e.get(L);if(D.color.copy(L.color).multiplyScalar(L.intensity),D.distance=L.distance,D.decay=L.decay,L.castShadow){let J=L.shadow,te=t.get(L);te.shadowIntensity=J.intensity,te.shadowBias=J.bias,te.shadowNormalBias=J.normalBias,te.shadowRadius=J.radius,te.shadowMapSize=J.mapSize,te.shadowCameraNear=J.camera.near,te.shadowCameraFar=J.camera.far,n.pointShadow[p]=te,n.pointShadowMap[p]=P,n.pointShadowMatrix[p]=L.shadow.matrix,v++}n.point[p]=D,p++}else if(L.isHemisphereLight){let D=e.get(L);D.skyColor.copy(L.color).multiplyScalar(B),D.groundColor.copy(L.groundColor).multiplyScalar(B),n.hemi[S]=D,S++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Re.LTC_FLOAT_1,n.rectAreaLTC2=Re.LTC_FLOAT_2):(n.rectAreaLTC1=Re.LTC_HALF_1,n.rectAreaLTC2=Re.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=h;let I=n.hash;(I.sunLength!==m||I.directionalLength!==f||I.pointLength!==p||I.spotLength!==_||I.rectAreaLength!==w||I.hemiLength!==S||I.numSunShadows!==x||I.numDirectionalShadows!==b||I.numPointShadows!==v||I.numSpotShadows!==g||I.numSpotMaps!==M||I.numLightProbes!==R)&&(n.sun.length=m,n.directional.length=f,n.spot.length=_,n.rectArea.length=w,n.point.length=p,n.hemi.length=S,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=v,n.pointShadowMap.length=v,n.pointShadowMatrix.length=v,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+M-E,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=R,I.sunLength=m,I.directionalLength=f,I.pointLength=p,I.spotLength=_,I.rectAreaLength=w,I.hemiLength=S,I.numSunShadows=x,I.numDirectionalShadows=b,I.numPointShadows=v,I.numSpotShadows=g,I.numSpotMaps=M,I.numLightProbes=R,n.version=i_++)}function c(l,u){let d=0,h=0,m=0,x=0,y=0,f=0,p=u.matrixWorldInverse;for(let _=0,w=l.length;_<w;_++){let S=l[_];if(S.isSunLight){let b=n.sun[d];b.direction.setFromMatrixPosition(S.matrixWorld),b.direction.transformDirection(p),d++}else if(S.isDirectionalLight){let b=n.directional[h];b.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(p),h++}else if(S.isSpotLight){let b=n.spot[x];b.position.setFromMatrixPosition(S.matrixWorld),b.position.applyMatrix4(p),b.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(p),x++}else if(S.isRectAreaLight){let b=n.rectArea[y];b.position.setFromMatrixPosition(S.matrixWorld),b.position.applyMatrix4(p),o.identity(),r.copy(S.matrixWorld),r.premultiply(p),o.extractRotation(r),b.halfWidth.set(S.width*.5,0,0),b.halfHeight.set(0,S.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),y++}else if(S.isPointLight){let b=n.point[m];b.position.setFromMatrixPosition(S.matrixWorld),b.position.applyMatrix4(p),m++}else if(S.isHemisphereLight){let b=n.hemi[f];b.direction.setFromMatrixPosition(S.matrixWorld),b.direction.transformDirection(p),f++}}}return{setup:a,setupView:c,state:n}}function Ad(i){let e=new r_(i),t=[],n=[],s=[];function r(d){u.camera=d,t.length=0,n.length=0,s.length=0}function o(d){d.isLightProbeGrid?s.push(d):t.push(d)}function a(d){n.push(d)}function c(){e.setup(t),s.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function l(d){e.setupView(t,d)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function o_(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Ad(i),e.set(s,[a])):r>=o.length?(a=new Ad(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var a_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,l_=`uniform sampler2D shadow_pass;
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
}`,c_=[new X(1,0,0),new X(-1,0,0),new X(0,1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1)],h_=[new X(0,-1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1),new X(0,-1,0),new X(0,-1,0)],Ed=new Ft,Ro=new X,Ph=new X;function u_(i,e,t){let n=new cs,s=new at,r=new at,o=new Ht,a=new Ha,c=new Wa,l={},u=t.maxTextureSize,d={[ms]:vn,[vn]:ms,[en]:en},h=new mn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new at},radius:{value:4}},vertexShader:a_,fragmentShader:l_}),m=h.clone();m.defines.HORIZONTAL_PASS=1;let x=new zt;x.setAttribute("position",new sn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new At(x,h),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Bs;let p=this.type;this.render=function(v,g,M){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||v.length===0)return;this.type===Mf&&($e("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Bs);let E=i.getRenderTarget(),R=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),N=i.state;N.setBlending(ks),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let O=p!==this.type;O&&g.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(H=>H.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,H=v.length;L<H;L++){let B=v[L],U=B.shadow;if(U===void 0){$e("WebGLShadowMap:",B,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);let P=U.getFrameExtents();s.multiply(P),r.copy(U.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/P.x),s.x=r.x*P.x,U.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/P.y),s.y=r.y*P.y,U.mapSize.y=r.y));let D=i.state.buffers.depth.getReversed();if(U.camera._reversedDepth=D,U.map===null||O===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===Fr){if(B.isPointLight){$e("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new Nn(s.x,s.y,{format:gs,type:di,minFilter:_n,magFilter:_n,generateMipmaps:!1}),U.map.texture.name=B.name+".shadowMap",U.map.depthTexture=new Hi(s.x,s.y,ei),U.map.depthTexture.name=B.name+".shadowMapDepth",U.map.depthTexture.format=zi,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=pn,U.map.depthTexture.magFilter=pn}else B.isPointLight?(U.map=new Po(s.x),U.map.depthTexture=new uo(s.x,fi)):(U.map=new Nn(s.x,s.y),U.map.depthTexture=new Hi(s.x,s.y,fi)),U.map.depthTexture.name=B.name+".shadowMap",U.map.depthTexture.format=zi,this.type===Bs?(U.map.depthTexture.compareFunction=D?gh:mh,U.map.depthTexture.minFilter=_n,U.map.depthTexture.magFilter=_n):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=pn,U.map.depthTexture.magFilter=pn);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==s.x||U.map.height!==s.y)&&U.map.setSize(s.x,s.y);let J=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();B.isPointLight!==!0&&U.updateMatrices(B,M);let te=(U.camera.layers.mask&4294967294)!==0?U.camera.layers:M.layers;for(let fe=0;fe<J;fe++){let De=U.getCamera(fe);if(B.isPointLight){let Q=U.camera,ve=U.matrix,Pe=B.distance||Q.far;Pe!==Q.far&&(Q.far=Pe,Q.updateProjectionMatrix()),Ro.setFromMatrixPosition(B.matrixWorld),Q.position.copy(Ro),Ph.copy(Q.position),Ph.add(c_[fe]),Q.up.copy(h_[fe]),Q.lookAt(Ph),Q.updateMatrixWorld(),ve.makeTranslation(-Ro.x,-Ro.y,-Ro.z),Ed.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),U._frustum.setFromProjectionMatrix(Ed,Q.coordinateSystem,Q.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)i.setRenderTarget(U.map,fe),i.clear();else{fe===0&&(i.setRenderTarget(U.map),i.clear());let Q=U.getViewport(fe);o.set(r.x*Q.x,r.y*Q.y,r.x*Q.z,r.y*Q.w),N.viewport(o)}n=U.getFrustum(fe),S(g,M,De,B,te,this.type)}U.isPointLightShadow!==!0&&this.type===Fr&&_(U,M),U.needsUpdate=!1}p=this.type,f.needsUpdate=!1,i.setRenderTarget(E,R,I)};function _(v,g){let M=e.update(y);h.defines.VSM_SAMPLES!==v.blurSamples&&(h.defines.VSM_SAMPLES=v.blurSamples,m.defines.VSM_SAMPLES=v.blurSamples,h.needsUpdate=!0,m.needsUpdate=!0),v.mapPass===null?v.mapPass=new Nn(s.x,s.y,{format:gs,type:di}):(v.mapPass.width!==v.map.width||v.mapPass.height!==v.map.height)&&v.mapPass.setSize(v.map.width,v.map.height),h.uniforms.shadow_pass.value=v.map.depthTexture,h.uniforms.resolution.value.set(v.map.width,v.map.height),h.uniforms.radius.value=v.radius,i.setRenderTarget(v.mapPass),i.clear(),i.renderBufferDirect(g,null,M,h,y,null),m.uniforms.shadow_pass.value=v.mapPass.texture,m.uniforms.resolution.value.set(v.map.width,v.map.height),m.uniforms.radius.value=v.radius,i.setRenderTarget(v.map),i.clear(),i.renderBufferDirect(g,null,M,m,y,null)}function w(v,g,M,E){let R=null,I=M.isPointLight===!0?v.customDistanceMaterial:v.customDepthMaterial;if(I!==void 0)R=I;else if(R=M.isPointLight===!0?c:a,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let N=R.uuid,O=g.uuid,L=l[N];L===void 0&&(L={},l[N]=L);let H=L[O];H===void 0&&(H=R.clone(),L[O]=H,g.addEventListener("dispose",b)),R=H}if(R.visible=g.visible,R.wireframe=g.wireframe,E===Fr?R.side=g.shadowSide!==null?g.shadowSide:g.side:R.side=g.shadowSide!==null?g.shadowSide:d[g.side],R.alphaMap=g.alphaMap,R.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,R.map=g.map,R.clipShadows=g.clipShadows,R.clippingPlanes=g.clippingPlanes,R.clipIntersection=g.clipIntersection,R.displacementMap=g.displacementMap,R.displacementScale=g.displacementScale,R.displacementBias=g.displacementBias,R.wireframeLinewidth=g.wireframeLinewidth,R.linewidth=g.linewidth,M.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let N=i.properties.get(R);N.light=M}return R}function S(v,g,M,E,R,I){if(v.visible===!1)return;if(v.layers.test(R)&&(v.isMesh||v.isLine||v.isPoints)&&(v.castShadow||v.receiveShadow&&I===Fr)&&(!v.frustumCulled||v.intersectsFrustum(n))){v.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,v.matrixWorld);let L=e.update(v),H=v.material;if(Array.isArray(H)){let B=L.groups;for(let U=0,P=B.length;U<P;U++){let D=B[U],J=H[D.materialIndex];if(J&&J.visible){let te=w(v,J,E,I);v.onBeforeShadow(i,v,g,M,L,te,D),i.renderBufferDirect(M,null,L,te,v,D),v.onAfterShadow(i,v,g,M,L,te,D)}}}else if(H.visible){let B=w(v,H,E,I);v.onBeforeShadow(i,v,g,M,L,B,null),i.renderBufferDirect(M,null,L,B,v,null),v.onAfterShadow(i,v,g,M,L,B,null)}}let O=v.children;for(let L=0,H=O.length;L<H;L++)S(O[L],g,M,E,R,I)}function b(v){v.target.removeEventListener("dispose",b);for(let M in l){let E=l[M],R=v.target.uuid;R in E&&(E[R].dispose(),delete E[R])}}}function f_(i,e){function t(){let z=!1,re=new Ht,ee=null,be=new Ht(0,0,0,0);return{setMask:function(ye){ee!==ye&&!z&&(i.colorMask(ye,ye,ye,ye),ee=ye)},setLocked:function(ye){z=ye},setClear:function(ye,Me,ke,ht,pe){pe===!0&&(ye*=ht,Me*=ht,ke*=ht),re.set(ye,Me,ke,ht),be.equals(re)===!1&&(i.clearColor(ye,Me,ke,ht),be.copy(re))},reset:function(){z=!1,ee=null,be.set(-1,0,0,0)}}}function n(){let z=!1,re=!1,ee=null,be=null,ye=null;return{setReversed:function(Me){if(re!==Me){let ke=e.get("EXT_clip_control");Me?ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.ZERO_TO_ONE_EXT):ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.NEGATIVE_ONE_TO_ONE_EXT),re=Me;let ht=ye;ye=null,this.setClear(ht)}},getReversed:function(){return re},setTest:function(Me){Me?ge(i.DEPTH_TEST):Je(i.DEPTH_TEST)},setMask:function(Me){ee!==Me&&!z&&(i.depthMask(Me),ee=Me)},setFunc:function(Me){if(re&&(Me=td[Me]),be!==Me){switch(Me){case Ca:i.depthFunc(i.NEVER);break;case Ra:i.depthFunc(i.ALWAYS);break;case Ia:i.depthFunc(i.LESS);break;case vr:i.depthFunc(i.LEQUAL);break;case Pa:i.depthFunc(i.EQUAL);break;case La:i.depthFunc(i.GEQUAL);break;case Da:i.depthFunc(i.GREATER);break;case Na:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}be=Me}},setLocked:function(Me){z=Me},setClear:function(Me){ye!==Me&&(ye=Me,re&&(Me=1-Me),i.clearDepth(Me))},reset:function(){z=!1,ee=null,be=null,ye=null,re=!1}}}function s(){let z=!1,re=null,ee=null,be=null,ye=null,Me=null,ke=null,ht=null,pe=null;return{setTest:function(Xe){z||(Xe?ge(i.STENCIL_TEST):Je(i.STENCIL_TEST))},setMask:function(Xe){re!==Xe&&!z&&(i.stencilMask(Xe),re=Xe)},setFunc:function(Xe,ot,Ce){(ee!==Xe||be!==ot||ye!==Ce)&&(i.stencilFunc(Xe,ot,Ce),ee=Xe,be=ot,ye=Ce)},setOp:function(Xe,ot,Ce){(Me!==Xe||ke!==ot||ht!==Ce)&&(i.stencilOp(Xe,ot,Ce),Me=Xe,ke=ot,ht=Ce)},setLocked:function(Xe){z=Xe},setClear:function(Xe){pe!==Xe&&(i.clearStencil(Xe),pe=Xe)},reset:function(){z=!1,re=null,ee=null,be=null,ye=null,Me=null,ke=null,ht=null,pe=null}}}let r=new t,o=new n,a=new s,c={},l=new WeakMap,u={},d={},h={},m=new WeakMap,x=[],y=null,f=!1,p=null,_=null,w=null,S=null,b=null,v=null,g=null,M=new je(0,0,0),E=0,R=!1,I=null,N=null,O=null,L=null,H=null,B=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,P=0,D=i.getParameter(i.VERSION);D.indexOf("WebGL")!==-1?(P=parseFloat(/^WebGL (\d)/.exec(D)[1]),U=P>=1):D.indexOf("OpenGL ES")!==-1&&(P=parseFloat(/^OpenGL ES (\d)/.exec(D)[1]),U=P>=2);let J=null,te={},fe=i.getParameter(i.SCISSOR_BOX),De=i.getParameter(i.VIEWPORT),Q=new Ht().fromArray(fe),ve=new Ht().fromArray(De);function Pe(z,re,ee,be){let ye=new Uint8Array(4),Me=i.createTexture();i.bindTexture(z,Me),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ke=0;ke<ee;ke++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(re,0,i.RGBA,1,1,be,0,i.RGBA,i.UNSIGNED_BYTE,ye):i.texImage2D(re+ke,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ye);return Me}let Be={};Be[i.TEXTURE_2D]=Pe(i.TEXTURE_2D,i.TEXTURE_2D,1),Be[i.TEXTURE_CUBE_MAP]=Pe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Be[i.TEXTURE_2D_ARRAY]=Pe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Be[i.TEXTURE_3D]=Pe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ge(i.DEPTH_TEST),o.setFunc(vr),ue(!1),Mt(Kc),ge(i.CULL_FACE),he(ks);function ge(z){u[z]!==!0&&(i.enable(z),u[z]=!0)}function Je(z){u[z]!==!1&&(i.disable(z),u[z]=!1)}function Pt(z,re){return h[z]!==re?(i.bindFramebuffer(z,re),h[z]=re,z===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=re),z===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=re),!0):!1}function He(z,re){let ee=x,be=!1;if(z){ee=m.get(re),ee===void 0&&(ee=[],m.set(re,ee));let ye=z.textures;if(ee.length!==ye.length||ee[0]!==i.COLOR_ATTACHMENT0){for(let Me=0,ke=ye.length;Me<ke;Me++)ee[Me]=i.COLOR_ATTACHMENT0+Me;ee.length=ye.length,be=!0}}else ee[0]!==i.BACK&&(ee[0]=i.BACK,be=!0);be&&i.drawBuffers(ee)}function _t(z){return y!==z?(i.useProgram(z),y=z,!0):!1}let F={[Vs]:i.FUNC_ADD,[Sf]:i.FUNC_SUBTRACT,[wf]:i.FUNC_REVERSE_SUBTRACT};F[Tf]=i.MIN,F[Af]=i.MAX;let $={[Ef]:i.ZERO,[Cf]:i.ONE,[Rf]:i.SRC_COLOR,[Qc]:i.SRC_ALPHA,[Uf]:i.SRC_ALPHA_SATURATE,[Df]:i.DST_COLOR,[Pf]:i.DST_ALPHA,[If]:i.ONE_MINUS_SRC_COLOR,[eh]:i.ONE_MINUS_SRC_ALPHA,[Nf]:i.ONE_MINUS_DST_COLOR,[Lf]:i.ONE_MINUS_DST_ALPHA,[Ff]:i.CONSTANT_COLOR,[Of]:i.ONE_MINUS_CONSTANT_COLOR,[zf]:i.CONSTANT_ALPHA,[Bf]:i.ONE_MINUS_CONSTANT_ALPHA};function he(z,re,ee,be,ye,Me,ke,ht,pe,Xe){if(z===ks){f===!0&&(Je(i.BLEND),f=!1);return}if(f===!1&&(ge(i.BLEND),f=!0),z!==bf){if(z!==p||Xe!==R){if((_!==Vs||b!==Vs)&&(i.blendEquation(i.FUNC_ADD),_=Vs,b=Vs),Xe)switch(z){case Or:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Gs:i.blendFunc(i.ONE,i.ONE);break;case $c:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case jc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Qe("WebGLState: Invalid blending: ",z);break}else switch(z){case Or:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Gs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case $c:Qe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case jc:Qe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Qe("WebGLState: Invalid blending: ",z);break}w=null,S=null,v=null,g=null,M.set(0,0,0),E=0,p=z,R=Xe}return}ye=ye||re,Me=Me||ee,ke=ke||be,(re!==_||ye!==b)&&(i.blendEquationSeparate(F[re],F[ye]),_=re,b=ye),(ee!==w||be!==S||Me!==v||ke!==g)&&(i.blendFuncSeparate($[ee],$[be],$[Me],$[ke]),w=ee,S=be,v=Me,g=ke),(ht.equals(M)===!1||pe!==E)&&(i.blendColor(ht.r,ht.g,ht.b,pe),M.copy(ht),E=pe),p=z,R=!1}function Le(z,re){z.side===en?Je(i.CULL_FACE):ge(i.CULL_FACE);let ee=z.side===vn;re&&(ee=!ee),ue(ee),z.blending===Or&&z.transparent===!1?he(ks):he(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),r.setMask(z.colorWrite);let be=z.stencilWrite;a.setTest(be),be&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),ct(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?ge(i.SAMPLE_ALPHA_TO_COVERAGE):Je(i.SAMPLE_ALPHA_TO_COVERAGE)}function ue(z){I!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),I=z)}function Mt(z){z!==_f?(ge(i.CULL_FACE),z!==N&&(z===Kc?i.cullFace(i.BACK):z===vf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Je(i.CULL_FACE),N=z}function Ke(z){z!==O&&(U&&i.lineWidth(z),O=z)}function ct(z,re,ee){z?(ge(i.POLYGON_OFFSET_FILL),(L!==re||H!==ee)&&(L=re,H=ee,o.getReversed()&&(re=-re,ee=-ee),i.polygonOffset(re,ee))):Je(i.POLYGON_OFFSET_FILL)}function Bt(z){z?ge(i.SCISSOR_TEST):Je(i.SCISSOR_TEST)}function xn(z){z===void 0&&(z=i.TEXTURE0+B-1),J!==z&&(i.activeTexture(z),J=z)}function On(z,re,ee){ee===void 0&&(J===null?ee=i.TEXTURE0+B-1:ee=J);let be=te[ee];be===void 0&&(be={type:void 0,texture:void 0},te[ee]=be),(be.type!==z||be.texture!==re)&&(J!==ee&&(i.activeTexture(ee),J=ee),i.bindTexture(z,re||Be[z]),be.type=z,be.texture=re)}function W(){let z=te[J];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function Cn(){try{i.compressedTexImage2D(...arguments)}catch(z){Qe("WebGLState:",z)}}function Ct(){try{i.compressedTexImage3D(...arguments)}catch(z){Qe("WebGLState:",z)}}function St(){try{i.texSubImage2D(...arguments)}catch(z){Qe("WebGLState:",z)}}function Te(){try{i.texSubImage3D(...arguments)}catch(z){Qe("WebGLState:",z)}}function kt(){try{i.compressedTexSubImage2D(...arguments)}catch(z){Qe("WebGLState:",z)}}function Ge(){try{i.compressedTexSubImage3D(...arguments)}catch(z){Qe("WebGLState:",z)}}function We(){try{i.texStorage2D(...arguments)}catch(z){Qe("WebGLState:",z)}}function A(){try{i.texStorage3D(...arguments)}catch(z){Qe("WebGLState:",z)}}function T(){try{i.texImage2D(...arguments)}catch(z){Qe("WebGLState:",z)}}function G(){try{i.texImage3D(...arguments)}catch(z){Qe("WebGLState:",z)}}function oe(z){return d[z]!==void 0?d[z]:i.getParameter(z)}function ie(z,re){d[z]!==re&&(i.pixelStorei(z,re),d[z]=re)}function ae(z){Q.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),Q.copy(z))}function de(z){ve.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),ve.copy(z))}function ne(z,re){let ee=l.get(re);ee===void 0&&(ee=new WeakMap,l.set(re,ee));let be=ee.get(z);be===void 0&&(be=i.getUniformBlockIndex(re,z.name),i.uniformBlockBinding(re,be,be),ee.set(z,be))}function se(z,re,ee){let ye=l.get(re).get(z);c[ye]!==ee&&(i.bindBufferBase(i.UNIFORM_BUFFER,ye,ee),c[ye]=ee)}function me(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},d={},J=null,te={},h={},c={},m=new WeakMap,x=[],y=null,f=!1,p=null,_=null,w=null,S=null,b=null,v=null,g=null,M=new je(0,0,0),E=0,R=!1,I=null,N=null,O=null,L=null,H=null,Q.set(0,0,i.canvas.width,i.canvas.height),ve.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ge,disable:Je,bindFramebuffer:Pt,drawBuffers:He,useProgram:_t,setBlending:he,setMaterial:Le,setFlipSided:ue,setCullFace:Mt,setLineWidth:Ke,setPolygonOffset:ct,setScissorTest:Bt,activeTexture:xn,bindTexture:On,unbindTexture:W,compressedTexImage2D:Cn,compressedTexImage3D:Ct,texImage2D:T,texImage3D:G,pixelStorei:ie,getParameter:oe,updateUBOMapping:ne,uniformBlockBinding:se,texStorage2D:We,texStorage3D:A,texSubImage2D:St,texSubImage3D:Te,compressedTexSubImage2D:kt,compressedTexSubImage3D:Ge,scissor:ae,viewport:de,reset:me}}function d_(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new at,u=new WeakMap,d=new Set,h,m=new WeakMap,x=new Set,y=new FinalizationRegistry(A=>x.delete(A)),f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(A,T){return f?new OffscreenCanvas(A,T):br("canvas")}function _(A,T,G){let oe=1,ie=We(A);if((ie.width>G||ie.height>G)&&(oe=G/Math.max(ie.width,ie.height)),oe<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let ae=Math.floor(oe*ie.width),de=Math.floor(oe*ie.height);h===void 0&&(h=p(ae,de));let ne=T?p(ae,de):h;return ne.width=ae,ne.height=de,ne.getContext("2d").drawImage(A,0,0,ae,de),$e("WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+ae+"x"+de+")."),ne}else return"data"in A&&$e("WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),A;return A}function w(A){return A.generateMipmaps}function S(A){i.generateMipmap(A)}function b(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(A,T,G,oe,ie,ae=!1){if(A!==null){if(i[A]!==void 0)return i[A];$e("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let de;oe&&(de=e.get("EXT_texture_norm16"),de||$e("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ne=T;if(T===i.RED&&(G===i.FLOAT&&(ne=i.R32F),G===i.HALF_FLOAT&&(ne=i.R16F),G===i.UNSIGNED_BYTE&&(ne=i.R8),G===i.UNSIGNED_SHORT&&de&&(ne=de.R16_EXT),G===i.SHORT&&de&&(ne=de.R16_SNORM_EXT)),T===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(ne=i.R8UI),G===i.UNSIGNED_SHORT&&(ne=i.R16UI),G===i.UNSIGNED_INT&&(ne=i.R32UI),G===i.BYTE&&(ne=i.R8I),G===i.SHORT&&(ne=i.R16I),G===i.INT&&(ne=i.R32I)),T===i.RG&&(G===i.FLOAT&&(ne=i.RG32F),G===i.HALF_FLOAT&&(ne=i.RG16F),G===i.UNSIGNED_BYTE&&(ne=i.RG8),G===i.UNSIGNED_SHORT&&de&&(ne=de.RG16_EXT),G===i.SHORT&&de&&(ne=de.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(ne=i.RG8UI),G===i.UNSIGNED_SHORT&&(ne=i.RG16UI),G===i.UNSIGNED_INT&&(ne=i.RG32UI),G===i.BYTE&&(ne=i.RG8I),G===i.SHORT&&(ne=i.RG16I),G===i.INT&&(ne=i.RG32I)),T===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(ne=i.RGB8UI),G===i.UNSIGNED_SHORT&&(ne=i.RGB16UI),G===i.UNSIGNED_INT&&(ne=i.RGB32UI),G===i.BYTE&&(ne=i.RGB8I),G===i.SHORT&&(ne=i.RGB16I),G===i.INT&&(ne=i.RGB32I)),T===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(ne=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(ne=i.RGBA16UI),G===i.UNSIGNED_INT&&(ne=i.RGBA32UI),G===i.BYTE&&(ne=i.RGBA8I),G===i.SHORT&&(ne=i.RGBA16I),G===i.INT&&(ne=i.RGBA32I)),T===i.RGB&&(G===i.UNSIGNED_SHORT&&de&&(ne=de.RGB16_EXT),G===i.SHORT&&de&&(ne=de.RGB16_SNORM_EXT),G===i.UNSIGNED_INT_5_9_9_9_REV&&(ne=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(ne=i.R11F_G11F_B10F)),T===i.RGBA){let se=ae?io:xt.getTransfer(ie);G===i.FLOAT&&(ne=i.RGBA32F),G===i.HALF_FLOAT&&(ne=i.RGBA16F),G===i.UNSIGNED_BYTE&&(ne=se===It?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT&&de&&(ne=de.RGBA16_EXT),G===i.SHORT&&de&&(ne=de.RGBA16_SNORM_EXT),G===i.UNSIGNED_SHORT_4_4_4_4&&(ne=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(ne=i.RGB5_A1)}return(ne===i.R16F||ne===i.R32F||ne===i.RG16F||ne===i.RG32F||ne===i.RGBA16F||ne===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ne}function g(A,T){let G;return A?T===null||T===fi||T===Ws?G=i.DEPTH24_STENCIL8:T===ei?G=i.DEPTH32F_STENCIL8:T===Br&&(G=i.DEPTH24_STENCIL8,$e("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===fi||T===Ws?G=i.DEPTH_COMPONENT24:T===ei?G=i.DEPTH_COMPONENT32F:T===Br&&(G=i.DEPTH_COMPONENT16),G}function M(A,T){return w(A)===!0||A.isFramebufferTexture&&A.minFilter!==pn&&A.minFilter!==_n?Math.log2(Math.max(T.width,T.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?T.mipmaps.length:1}function E(A){let T=new WeakRef(A);n.get(A).__ref=T,x.add(T),y.register(A,T,T)}function R(A){let T=n.get(A).__ref;T!==void 0&&(x.delete(T),y.unregister(T))}function I(A){O(A.target)}function N(A){L(A.target)}function O(A){A.removeEventListener("dispose",I),R(A),B(A),A.isVideoTexture&&u.delete(A),A.isHTMLTexture&&d.delete(A)}function L(A){A.removeEventListener("dispose",N),R(A),P(A)}function H(){for(let A of x){let T=A.deref();T!==void 0&&(T.isRenderTarget===!0?L(T):O(T))}x.clear(),d.clear()}function B(A){let T=n.get(A);if(T.__webglInit===void 0)return;let G=A.source,oe=m.get(G);if(oe){let ie=oe[T.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&U(A),Object.keys(oe).length===0&&m.delete(G)}n.remove(A)}function U(A){let T=n.get(A);i.deleteTexture(T.__webglTexture);let G=A.source,oe=m.get(G);delete oe[T.__cacheKey],o.memory.textures--}function P(A){let T=n.get(A);T.__depthDisposeCallback&&T.__depthDisposeCallback();let G=A.depthTexture;if(G&&G.renderTarget===A&&O(G),A.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(T.__webglFramebuffer[ie]))for(let ae=0;ae<T.__webglFramebuffer[ie].length;ae++)i.deleteFramebuffer(T.__webglFramebuffer[ie][ae]);else i.deleteFramebuffer(T.__webglFramebuffer[ie]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[ie])}else{if(Array.isArray(T.__webglFramebuffer))for(let ie=0;ie<T.__webglFramebuffer.length;ie++)i.deleteFramebuffer(T.__webglFramebuffer[ie]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ie=0;ie<T.__webglColorRenderbuffer.length;ie++)T.__webglColorRenderbuffer[ie]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[ie]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let oe=A.textures;for(let ie=0,ae=oe.length;ie<ae;ie++){let de=n.get(oe[ie]);de.__webglTexture&&(i.deleteTexture(de.__webglTexture),o.memory.textures--),n.remove(oe[ie])}n.remove(A)}let D=0;function J(){D=0}function te(){return D}function fe(A){D=A}function De(){let A=D;return A>=s.maxTextures&&$e("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),D+=1,A}function Q(A){let T=[];return T.push(A.wrapS),T.push(A.wrapT),T.push(A.wrapR||0),T.push(A.magFilter),T.push(A.minFilter),T.push(A.anisotropy),T.push(A.internalFormat),T.push(A.format),T.push(A.type),T.push(A.generateMipmaps),T.push(A.mipmapsAutoUpdate),T.push(A.premultiplyAlpha),T.push(A.flipY),T.push(A.unpackAlignment),T.push(A.colorSpace),T.join()}function ve(A,T){let G=n.get(A);if(A.isVideoTexture&&kt(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&G.__version!==A.version){let oe=A.image;if(oe===null)$e("WebGLRenderer: Texture marked for update but no image data found.");else if(oe.complete===!1)$e("WebGLRenderer: Texture marked for update but image is incomplete");else{Le(G,A,T);return}}else A.isExternalTexture&&(G.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+T)}function Pe(A,T){let G=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&G.__version!==A.version){Le(G,A,T);return}else A.isExternalTexture&&(G.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+T)}function Be(A,T){let G=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&G.__version!==A.version){Le(G,A,T);return}t.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+T)}function ge(A,T){let G=n.get(A);if(A.version>0&&G.__version!==A.version){ue(G,A,T);return}t.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+T)}let Je={[as]:i.REPEAT,[yi]:i.CLAMP_TO_EDGE,[ls]:i.MIRRORED_REPEAT},Pt={[pn]:i.NEAREST,[Vf]:i.NEAREST_MIPMAP_NEAREST,[Mo]:i.NEAREST_MIPMAP_LINEAR,[_n]:i.LINEAR,[ol]:i.LINEAR_MIPMAP_NEAREST,[Wi]:i.LINEAR_MIPMAP_LINEAR},He={[qf]:i.NEVER,[xh]:i.ALWAYS,[Yf]:i.LESS,[mh]:i.LEQUAL,[Zf]:i.EQUAL,[gh]:i.GEQUAL,[Jf]:i.GREATER,[Kf]:i.NOTEQUAL};function _t(A,T){if(T.type===ei&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===_n||T.magFilter===ol||T.magFilter===Mo||T.magFilter===Wi||T.minFilter===_n||T.minFilter===ol||T.minFilter===Mo||T.minFilter===Wi)&&$e("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,Je[T.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,Je[T.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,Je[T.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,Pt[T.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,Pt[T.minFilter]),T.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,He[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===pn||T.minFilter!==Mo&&T.minFilter!==Wi||T.type===ei&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let G=e.get("EXT_texture_filter_anisotropic");i.texParameterf(A,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function F(A,T){let G=!1;A.__webglInit===void 0&&(A.__webglInit=!0,T.addEventListener("dispose",I),E(T));let oe=T.source,ie=m.get(oe);ie===void 0&&(ie={},m.set(oe,ie));let ae=Q(T);if(ae!==A.__cacheKey){ie[ae]===void 0&&(ie[ae]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,G=!0),ie[ae].usedTimes++;let de=ie[A.__cacheKey];de!==void 0&&(ie[A.__cacheKey].usedTimes--,de.usedTimes===0&&U(T)),A.__cacheKey=ae,A.__webglTexture=ie[ae].texture}return G}function $(A,T,G){return Math.floor(Math.floor(A/G)/T)}function he(A,T,G,oe){let ae=A.updateRanges;if(ae.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,G,oe,T.data);else{ae.sort((z,re)=>z.start-re.start);let de=0;for(let z=1;z<ae.length;z++){let re=ae[de],ee=ae[z],be=re.start+re.count,ye=$(ee.start,T.width,4),Me=$(re.start,T.width,4);ee.start<=be+1&&ye===Me&&$(ee.start+ee.count-1,T.width,4)===ye?re.count=Math.max(re.count,ee.start+ee.count-re.start):(++de,ae[de]=ee)}ae.length=de+1;let ne=t.getParameter(i.UNPACK_ROW_LENGTH),se=t.getParameter(i.UNPACK_SKIP_PIXELS),me=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let z=0,re=ae.length;z<re;z++){let ee=ae[z],be=Math.floor(ee.start/4),ye=Math.ceil(ee.count/4),Me=be%T.width,ke=Math.floor(be/T.width),ht=ye,pe=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Me),t.pixelStorei(i.UNPACK_SKIP_ROWS,ke),t.texSubImage2D(i.TEXTURE_2D,0,Me,ke,ht,pe,G,oe,T.data)}A.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ne),t.pixelStorei(i.UNPACK_SKIP_PIXELS,se),t.pixelStorei(i.UNPACK_SKIP_ROWS,me)}}function Le(A,T,G){let oe=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(oe=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(oe=i.TEXTURE_3D);let ie=F(A,T),ae=T.source;t.bindTexture(oe,A.__webglTexture,i.TEXTURE0+G);let de=n.get(ae);if(ae.version!==de.__version||ie===!0){if(t.activeTexture(i.TEXTURE0+G),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let pe=xt.getPrimaries(xt.workingColorSpace),Xe=T.colorSpace===qi?null:xt.getPrimaries(T.colorSpace),ot=T.colorSpace===qi||pe===Xe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ot)}t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let se=_(T.image,!1,s.maxTextureSize);se=Ge(T,se);let me=r.convert(T.format,T.colorSpace),z=r.convert(T.type),re=v(T.internalFormat,me,z,T.normalized,T.colorSpace,T.isVideoTexture);_t(oe,T);let ee,be=T.mipmaps,ye=T.isVideoTexture!==!0,Me=de.__version===void 0||ie===!0,ke=ae.dataReady,ht=M(T,se);if(T.isDepthTexture)re=g(T.format===Xi,T.type),Me&&(ye?t.texStorage2D(i.TEXTURE_2D,1,re,se.width,se.height):t.texImage2D(i.TEXTURE_2D,0,re,se.width,se.height,0,me,z,null));else if(T.isDataTexture)if(be.length>0){ye&&Me&&t.texStorage2D(i.TEXTURE_2D,ht,re,be[0].width,be[0].height);for(let pe=0,Xe=be.length;pe<Xe;pe++)ee=be[pe],ye?ke&&t.texSubImage2D(i.TEXTURE_2D,pe,0,0,ee.width,ee.height,me,z,ee.data):t.texImage2D(i.TEXTURE_2D,pe,re,ee.width,ee.height,0,me,z,ee.data);T.generateMipmaps=!1}else ye?(Me&&t.texStorage2D(i.TEXTURE_2D,ht,re,se.width,se.height),ke&&he(T,se,me,z)):t.texImage2D(i.TEXTURE_2D,0,re,se.width,se.height,0,me,z,se.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){ye&&Me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ht,re,be[0].width,be[0].height,se.depth);for(let pe=0,Xe=be.length;pe<Xe;pe++)if(ee=be[pe],T.format!==pi)if(me!==null)if(ye){if(ke)if(T.layerUpdates.size>0){let ot=wh(ee.width,ee.height,T.format,T.type);for(let Ce of T.layerUpdates){let Lt=ee.data.subarray(Ce*ot/ee.data.BYTES_PER_ELEMENT,(Ce+1)*ot/ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pe,0,0,Ce,ee.width,ee.height,1,me,Lt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pe,0,0,0,ee.width,ee.height,se.depth,me,ee.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,pe,re,ee.width,ee.height,se.depth,0,ee.data,0,0);else $e("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ye?ke&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,pe,0,0,0,ee.width,ee.height,se.depth,me,z,ee.data):t.texImage3D(i.TEXTURE_2D_ARRAY,pe,re,ee.width,ee.height,se.depth,0,me,z,ee.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{ye&&Me&&t.texStorage2D(i.TEXTURE_2D,ht,re,be[0].width,be[0].height);for(let pe=0,Xe=be.length;pe<Xe;pe++)ee=be[pe],T.format!==pi?me!==null?ye?ke&&t.compressedTexSubImage2D(i.TEXTURE_2D,pe,0,0,ee.width,ee.height,me,ee.data):t.compressedTexImage2D(i.TEXTURE_2D,pe,re,ee.width,ee.height,0,ee.data):$e("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ye?ke&&t.texSubImage2D(i.TEXTURE_2D,pe,0,0,ee.width,ee.height,me,z,ee.data):t.texImage2D(i.TEXTURE_2D,pe,re,ee.width,ee.height,0,me,z,ee.data)}else if(T.isDataArrayTexture)if(ye){if(Me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ht,re,se.width,se.height,se.depth),ke)if(T.layerUpdates.size>0){let pe=wh(se.width,se.height,T.format,T.type);for(let Xe of T.layerUpdates){let ot=se.data.subarray(Xe*pe/se.data.BYTES_PER_ELEMENT,(Xe+1)*pe/se.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Xe,se.width,se.height,1,me,z,ot)}T.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,me,z,se.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,re,se.width,se.height,se.depth,0,me,z,se.data);else if(T.isData3DTexture)ye?(Me&&t.texStorage3D(i.TEXTURE_3D,ht,re,se.width,se.height,se.depth),ke&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,me,z,se.data)):t.texImage3D(i.TEXTURE_3D,0,re,se.width,se.height,se.depth,0,me,z,se.data);else if(T.isFramebufferTexture){if(Me)if(ye)t.texStorage2D(i.TEXTURE_2D,ht,re,se.width,se.height);else{let pe=se.width,Xe=se.height;for(let ot=0;ot<ht;ot++)t.texImage2D(i.TEXTURE_2D,ot,re,pe,Xe,0,me,z,null),pe>>=1,Xe>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in i){let pe=i.canvas;if(pe.hasAttribute("layoutsubtree")||pe.setAttribute("layoutsubtree","true"),se.parentNode!==pe){pe.appendChild(se),d.add(T),pe.onpaint=Xe=>{let ot=Xe.changedElements;for(let Ce of d)ot.includes(Ce.image)&&(Ce.needsUpdate=!0)},pe.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,se);else{let ot=i.RGBA,Ce=i.RGBA,Lt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,ot,Ce,Lt,se)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(be.length>0){if(ye&&Me){let pe=We(be[0]);t.texStorage2D(i.TEXTURE_2D,ht,re,pe.width,pe.height)}for(let pe=0,Xe=be.length;pe<Xe;pe++)ee=be[pe],ye?ke&&t.texSubImage2D(i.TEXTURE_2D,pe,0,0,me,z,ee):t.texImage2D(i.TEXTURE_2D,pe,re,me,z,ee);T.generateMipmaps=!1}else if(ye){if(Me){let pe=We(se);t.texStorage2D(i.TEXTURE_2D,ht,re,pe.width,pe.height)}ke&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,me,z,se)}else t.texImage2D(i.TEXTURE_2D,0,re,me,z,se);w(T)&&T.mipmapsAutoUpdate===!0&&S(oe),de.__version=ae.version,T.onUpdate&&T.onUpdate(T)}A.__version=T.version}function ue(A,T,G){if(T.image.length!==6)return;let oe=F(A,T),ie=T.source;t.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+G);let ae=n.get(ie);if(ie.version!==ae.__version||oe===!0){t.activeTexture(i.TEXTURE0+G);let de=xt.getPrimaries(xt.workingColorSpace),ne=T.colorSpace===qi?null:xt.getPrimaries(T.colorSpace),se=T.colorSpace===qi||de===ne?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,se);let me=T.isCompressedTexture||T.image[0].isCompressedTexture,z=T.image[0]&&T.image[0].isDataTexture,re=[];for(let Ce=0;Ce<6;Ce++)!me&&!z?re[Ce]=_(T.image[Ce],!0,s.maxCubemapSize):re[Ce]=z?T.image[Ce].image:T.image[Ce],re[Ce]=Ge(T,re[Ce]);let ee=re[0],be=r.convert(T.format,T.colorSpace),ye=r.convert(T.type),Me=v(T.internalFormat,be,ye,T.normalized,T.colorSpace),ke=T.isVideoTexture!==!0,ht=ae.__version===void 0||oe===!0,pe=ie.dataReady,Xe=M(T,ee);_t(i.TEXTURE_CUBE_MAP,T);let ot;if(T.isDepthTexture){if(Me=g(T.format===Xi,T.type),ht)if(ke)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Me,ee.width,ee.height);else for(let Ce=0;Ce<6;Ce++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,Me,ee.width,ee.height,0,be,ye,null)}else if(me){ke&&ht&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Xe,Me,ee.width,ee.height);for(let Ce=0;Ce<6;Ce++){ot=re[Ce].mipmaps;for(let Lt=0;Lt<ot.length;Lt++){let hn=ot[Lt];T.format!==pi?be!==null?ke?pe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,Lt,0,0,hn.width,hn.height,be,hn.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,Lt,Me,hn.width,hn.height,0,hn.data):$e("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ke?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,Lt,0,0,hn.width,hn.height,be,ye,hn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,Lt,Me,hn.width,hn.height,0,be,ye,hn.data)}}}else{if(ot=T.mipmaps,ke&&ht){ot.length>0&&Xe++;let Ce=We(re[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Xe,Me,Ce.width,Ce.height)}for(let Ce=0;Ce<6;Ce++)if(z){ke?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,0,0,re[Ce].width,re[Ce].height,be,ye,re[Ce].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,Me,re[Ce].width,re[Ce].height,0,be,ye,re[Ce].data);for(let Lt=0;Lt<ot.length;Lt++){let Ji=ot[Lt].image[Ce].image;ke?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,Lt+1,0,0,Ji.width,Ji.height,be,ye,Ji.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,Lt+1,Me,Ji.width,Ji.height,0,be,ye,Ji.data)}}else{ke?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,0,0,be,ye,re[Ce]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,Me,be,ye,re[Ce]);for(let Lt=0;Lt<ot.length;Lt++){let hn=ot[Lt];ke?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,Lt+1,0,0,be,ye,hn.image[Ce]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,Lt+1,Me,be,ye,hn.image[Ce])}}}w(T)&&T.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),ae.__version=ie.version,T.onUpdate&&T.onUpdate(T)}A.__version=T.version}function Mt(A,T,G,oe,ie,ae){let de=r.convert(G.format,G.colorSpace),ne=r.convert(G.type),se=v(G.internalFormat,de,ne,G.normalized,G.colorSpace),me=n.get(T),z=n.get(G);if(z.__renderTarget=T,!me.__hasExternalTextures){let re=Math.max(1,T.width>>ae),ee=Math.max(1,T.height>>ae);ie===i.TEXTURE_3D||ie===i.TEXTURE_2D_ARRAY?t.texImage3D(ie,ae,se,re,ee,T.depth,0,de,ne,null):t.texImage2D(ie,ae,se,re,ee,0,de,ne,null)}t.bindFramebuffer(i.FRAMEBUFFER,A),Te(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,oe,ie,z.__webglTexture,0,St(T)):(ie===i.TEXTURE_2D||ie>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,oe,ie,z.__webglTexture,ae),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ke(A,T,G){if(i.bindRenderbuffer(i.RENDERBUFFER,A),T.depthBuffer){let oe=T.depthTexture,ie=oe&&oe.isDepthTexture?oe.type:null,ae=g(T.stencilBuffer,ie),de=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Te(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,St(T),ae,T.width,T.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,St(T),ae,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,ae,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,de,i.RENDERBUFFER,A)}else{let oe=T.textures;for(let ie=0;ie<oe.length;ie++){let ae=oe[ie],de=r.convert(ae.format,ae.colorSpace),ne=r.convert(ae.type),se=v(ae.internalFormat,de,ne,ae.normalized,ae.colorSpace);Te(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,St(T),se,T.width,T.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,St(T),se,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,se,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ct(A,T,G){let oe=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,A),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ie=n.get(T.depthTexture);ie.__renderTarget=T;let ae=oe?T.depthTexture.image[0]:T.depthTexture.image;(!ie.__webglTexture||ae.width!==T.width||ae.height!==T.height)&&(ae.width=T.width,ae.height=T.height,T.depthTexture.needsUpdate=!0),oe?ge(T.depthTexture,0):ve(T.depthTexture,0);let de=ie.__webglTexture,ne=St(T),se=oe?i.TEXTURE_CUBE_MAP_POSITIVE_X+G:i.TEXTURE_2D,me=T.depthTexture.format===Xi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===zi)Te(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,me,se,de,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,me,se,de,0);else if(T.depthTexture.format===Xi)Te(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,me,se,de,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,me,se,de,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Bt(A){let T=n.get(A),G=A.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==A.depthTexture){let oe=A.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),oe){let ie=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,oe.removeEventListener("dispose",ie)};oe.addEventListener("dispose",ie),T.__depthDisposeCallback=ie}T.__boundDepthTexture=oe}if(A.depthTexture&&!T.__autoAllocateDepthBuffer)if(G)for(let oe=0;oe<6;oe++)ct(T.__webglFramebuffer[oe],A,oe);else A.texture.mipmaps.length>0?ct(T.__webglFramebuffer[0],A,0):ct(T.__webglFramebuffer,A,0);else if(G){T.__webglDepthbuffer=[];for(let oe=0;oe<6;oe++)if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[oe]),T.__webglDepthbuffer[oe]===void 0)T.__webglDepthbuffer[oe]=i.createRenderbuffer(),Ke(T.__webglDepthbuffer[oe],A,!1);else{let ie=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=T.__webglDepthbuffer[oe];i.bindRenderbuffer(i.RENDERBUFFER,ae),i.framebufferRenderbuffer(i.FRAMEBUFFER,ie,i.RENDERBUFFER,ae)}}else if(A.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),Ke(T.__webglDepthbuffer,A,!1);else{let ie=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ae),i.framebufferRenderbuffer(i.FRAMEBUFFER,ie,i.RENDERBUFFER,ae)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function xn(A,T,G){let oe=n.get(A);T!==void 0&&Mt(oe.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&Bt(A)}function On(A){let T=A.texture,G=n.get(A),oe=n.get(T);A.addEventListener("dispose",N),E(A);let ie=A.textures,ae=A.isWebGLCubeRenderTarget===!0,de=ie.length>1;if(de||(oe.__webglTexture===void 0&&(oe.__webglTexture=i.createTexture()),oe.__version=T.version,o.memory.textures++),ae){G.__webglFramebuffer=[];for(let ne=0;ne<6;ne++)if(T.mipmaps.length>0){G.__webglFramebuffer[ne]=[];for(let se=0;se<T.mipmaps.length;se++)G.__webglFramebuffer[ne][se]=i.createFramebuffer()}else G.__webglFramebuffer[ne]=i.createFramebuffer()}else{if(T.mipmaps.length>0){G.__webglFramebuffer=[];for(let ne=0;ne<T.mipmaps.length;ne++)G.__webglFramebuffer[ne]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(de)for(let ne=0,se=ie.length;ne<se;ne++){let me=n.get(ie[ne]);me.__webglTexture===void 0&&(me.__webglTexture=i.createTexture(),o.memory.textures++)}if(A.samples>0&&Te(A)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let ne=0;ne<ie.length;ne++){let se=ie[ne];G.__webglColorRenderbuffer[ne]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[ne]);let me=r.convert(se.format,se.colorSpace),z=r.convert(se.type),re=v(se.internalFormat,me,z,se.normalized,se.colorSpace,A.isXRRenderTarget===!0),ee=St(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,ee,re,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ne,i.RENDERBUFFER,G.__webglColorRenderbuffer[ne])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),Ke(G.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ae){t.bindTexture(i.TEXTURE_CUBE_MAP,oe.__webglTexture),_t(i.TEXTURE_CUBE_MAP,T);for(let ne=0;ne<6;ne++)if(T.mipmaps.length>0)for(let se=0;se<T.mipmaps.length;se++)Mt(G.__webglFramebuffer[ne][se],A,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,se);else Mt(G.__webglFramebuffer[ne],A,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0);w(T)?S(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(de){for(let ne=0,se=ie.length;ne<se;ne++){let me=ie[ne],z=n.get(me),re=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(re=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(re,z.__webglTexture),_t(re,me),Mt(G.__webglFramebuffer,A,me,i.COLOR_ATTACHMENT0+ne,re,0),w(me)&&S(re)}t.unbindTexture()}else{let ne=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ne=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ne,oe.__webglTexture),_t(ne,T),T.mipmaps.length>0)for(let se=0;se<T.mipmaps.length;se++)Mt(G.__webglFramebuffer[se],A,T,i.COLOR_ATTACHMENT0,ne,se);else Mt(G.__webglFramebuffer,A,T,i.COLOR_ATTACHMENT0,ne,0);w(T)?S(ne):T.mipmaps.length>0&&i.texParameteri(ne,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}A.depthBuffer&&Bt(A)}function W(A){let T=A.textures;for(let G=0,oe=T.length;G<oe;G++){let ie=T[G];if(w(ie)&&ie.mipmapsAutoUpdate===!0){let ae=b(A),de=n.get(ie).__webglTexture;t.bindTexture(ae,de),S(ae),t.unbindTexture()}}}let Cn=[];function Ct(A){if(A.samples>0){if(Te(A)===!1){let T=A.textures,G=A.width,oe=A.height,ie=i.COLOR_BUFFER_BIT,ae=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,de=n.get(A),ne=T.length>1;if(ne)for(let me=0;me<T.length;me++)t.bindFramebuffer(i.FRAMEBUFFER,de.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,de.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,de.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,de.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,de.__webglFramebuffer);for(let me=0;me<T.length;me++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(ie|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(ie|=i.STENCIL_BUFFER_BIT)),ne){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,de.__webglColorRenderbuffer[me]);let z=n.get(T[me]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,z,0)}i.blitFramebuffer(0,0,G,oe,0,0,G,oe,ie,i.NEAREST),c===!0&&(Cn.length=0,Cn.push(i.COLOR_ATTACHMENT0+me),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&Cn.push(ae),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Cn))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ne)for(let me=0;me<T.length;me++){t.bindFramebuffer(i.FRAMEBUFFER,de.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.RENDERBUFFER,de.__webglColorRenderbuffer[me]);let z=n.get(T[me]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,de.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.TEXTURE_2D,z,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,de.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&c){let T=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function St(A){return Math.min(s.maxSamples,A.samples)}function Te(A){let T=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function kt(A){let T=o.render.frame;u.get(A)!==T&&(u.set(A,T),A.update())}function Ge(A,T){let G=A.colorSpace,oe=A.format,ie=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||G!==no&&G!==qi&&(xt.getTransfer(G)===It?(oe!==pi||ie!==Gn)&&$e("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Qe("WebGLTextures: Unsupported texture color space:",G)),T}function We(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(l.width=A.naturalWidth||A.width,l.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(l.width=A.displayWidth,l.height=A.displayHeight):(l.width=A.width,l.height=A.height),l}this.allocateTextureUnit=De,this.resetTextureUnits=J,this.getTextureUnits=te,this.setTextureUnits=fe,this.setTexture2D=ve,this.setTexture2DArray=Pe,this.setTexture3D=Be,this.setTextureCube=ge,this.rebindTextures=xn,this.setupRenderTarget=On,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=Ct,this.setupDepthRenderbuffer=Bt,this.setupFrameBufferTexture=Mt,this.useMultisampledRTT=Te,this.dispose=H}function p_(i,e){function t(n,s=qi){let r,o=xt.getTransfer(s);if(n===Gn)return i.UNSIGNED_BYTE;if(n===ll)return i.UNSIGNED_SHORT_4_4_4_4;if(n===cl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===uh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===fh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ch)return i.BYTE;if(n===hh)return i.SHORT;if(n===Br)return i.UNSIGNED_SHORT;if(n===al)return i.INT;if(n===fi)return i.UNSIGNED_INT;if(n===ei)return i.FLOAT;if(n===di)return i.HALF_FLOAT;if(n===dh)return i.ALPHA;if(n===ph)return i.RGB;if(n===pi)return i.RGBA;if(n===zi)return i.DEPTH_COMPONENT;if(n===Xi)return i.DEPTH_STENCIL;if(n===kr)return i.RED;if(n===hl)return i.RED_INTEGER;if(n===gs)return i.RG;if(n===ul)return i.RG_INTEGER;if(n===fl)return i.RGBA_INTEGER;if(n===bo||n===So||n===wo||n===To)if(o===It)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===bo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===So)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===wo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===To)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===bo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===So)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===wo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===To)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===dl||n===pl||n===ml||n===gl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===dl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===pl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ml)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===gl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===xl||n===yl||n===_l||n===vl||n===Ml||n===Ao||n===bl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===xl||n===yl)return o===It?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===_l)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===vl)return r.COMPRESSED_R11_EAC;if(n===Ml)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ao)return r.COMPRESSED_RG11_EAC;if(n===bl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Sl||n===wl||n===Tl||n===Al||n===El||n===Cl||n===Rl||n===Il||n===Pl||n===Ll||n===Dl||n===Nl||n===Ul||n===Fl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Sl)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===wl)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Tl)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Al)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===El)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Cl)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Rl)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Il)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Pl)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ll)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Dl)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Nl)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ul)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Fl)return o===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ol||n===zl||n===Bl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ol)return o===It?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===zl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Bl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===kl||n===Gl||n===Eo||n===Vl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===kl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Gl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Eo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Vl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ws?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var m_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,g_=`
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

}`,zh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new fo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new mn({vertexShader:m_,fragmentShader:g_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new At(new Un(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Bh=class extends _i{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,d=null,h=null,m=null,x=null,y=typeof XRWebGLBinding<"u",f=new zh,p={},_=t.getContextAttributes(),w=null,S=null,b=[],v=[],g=new at,M=null,E=null,R=new dn;R.viewport=new Ht;let I=new dn;I.viewport=new Ht;let N=[R,I],O=new tl,L=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let ve=b[Q];return ve===void 0&&(ve=new Tr,b[Q]=ve),ve.getTargetRaySpace()},this.getControllerGrip=function(Q){let ve=b[Q];return ve===void 0&&(ve=new Tr,b[Q]=ve),ve.getGripSpace()},this.getHand=function(Q){let ve=b[Q];return ve===void 0&&(ve=new Tr,b[Q]=ve),ve.getHandSpace()};function B(Q){let ve=v.indexOf(Q.inputSource);if(ve===-1)return;let Pe=b[ve];Pe!==void 0&&(Pe.update(Q.inputSource,Q.frame,l||o),Pe.dispatchEvent({type:Q.type,data:Q.inputSource}))}function U(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",P);for(let Q=0;Q<b.length;Q++){let ve=v[Q];ve!==null&&(v[Q]=null,b[Q].disconnect(ve))}L=null,H=null,f.reset();for(let Q in p)delete p[Q];if(e.setRenderTarget(w),m=null,h=null,d=null,s=null,S=null,De.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(g.width,g.height,!1),E!==null){let Q=E.camera;Q.fov=E.fov,Q.zoom=E.zoom,Q.updateProjectionMatrix(),E=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,n.isPresenting===!0&&$e("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){a=Q,n.isPresenting===!0&&$e("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Q){l=Q},this.getBaseLayer=function(){return h!==null?h:m},this.getBinding=function(){return d===null&&y&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(w=e.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",U),s.addEventListener("inputsourceschange",P),_.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(g),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Pe=null,Be=null,ge=null;_.depth&&(ge=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Pe=_.stencil?Xi:zi,Be=_.stencil?Ws:fi);let Je={colorFormat:t.RGBA8,depthFormat:ge,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(Je),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),S=new Nn(h.textureWidth,h.textureHeight,{format:pi,type:Gn,depthTexture:new Hi(h.textureWidth,h.textureHeight,Be,void 0,void 0,void 0,void 0,void 0,void 0,Pe),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let Pe={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,Pe),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),S=new Nn(m.framebufferWidth,m.framebufferHeight,{format:pi,type:Gn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),De.setContext(s),De.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function P(Q){for(let ve=0;ve<Q.removed.length;ve++){let Pe=Q.removed[ve],Be=v.indexOf(Pe);Be>=0&&(v[Be]=null,b[Be].disconnect(Pe))}for(let ve=0;ve<Q.added.length;ve++){let Pe=Q.added[ve],Be=v.indexOf(Pe);if(Be===-1){for(let Je=0;Je<b.length;Je++)if(Je>=v.length){v.push(Pe),Be=Je;break}else if(v[Je]===null){v[Je]=Pe,Be=Je;break}if(Be===-1)break}let ge=b[Be];ge&&ge.connect(Pe)}}function D(Q,ve){ve===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(ve.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let ve=Q.near,Pe=Q.far;f.texture!==null&&(f.depthNear>0&&(ve=f.depthNear),f.depthFar>0&&(Pe=f.depthFar)),O.near=I.near=R.near=ve,O.far=I.far=R.far=Pe,(L!==O.near||H!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),L=O.near,H=O.far),O.layers.mask=Q.layers.mask|6,R.layers.mask=O.layers.mask&-5,I.layers.mask=O.layers.mask&-3;let Be=Q.parent,ge=O.cameras;D(O,Be);for(let Je=0;Je<ge.length;Je++)D(ge[Je],Be);O.projectionMatrix.copy(R.projectionMatrix),O.projectionMatrixInverse.copy(R.projectionMatrixInverse),E===null&&Q.isPerspectiveCamera&&(E={camera:Q,fov:Q.fov,zoom:Q.zoom}),J(Q,O,Be)};function J(Q,ve,Pe){Pe===null?Q.matrix.copy(ve.matrixWorld):(Q.matrix.copy(Pe.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(ve.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(ve.projectionMatrix),Q.projectionMatrixInverse.copy(ve.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=Fa*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(h===null&&m===null))return c},this.setFoveation=function(Q){c=Q,h!==null&&(h.fixedFoveation=Q),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=Q)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(O)},this.getCameraTexture=function(Q){return p[Q]};let te=null;function fe(Q,ve){if(u=ve.getViewerPose(l||o),x=ve,u!==null){let Pe=u.views;m!==null&&(e.setRenderTargetFramebuffer(S,m.framebuffer),e.setRenderTarget(S));let Be=!1;Pe.length!==O.cameras.length&&(O.cameras.length=0,Be=!0);for(let He=0;He<Pe.length;He++){let _t=Pe[He],F=null;if(m!==null)F=m.getViewport(_t);else{let he=d.getViewSubImage(h,_t);F=he.viewport,He===0&&(e.setRenderTargetTextures(S,he.colorTexture,he.depthStencilTexture),e.setRenderTarget(S))}let $=N[He];$===void 0&&($=new dn,$.layers.enable(He),$.viewport=new Ht,N[He]=$),$.matrix.fromArray(_t.transform.matrix),$.matrix.decompose($.position,$.quaternion,$.scale),$.projectionMatrix.fromArray(_t.projectionMatrix),$.projectionMatrixInverse.copy($.projectionMatrix).invert(),$.viewport.set(F.x,F.y,F.width,F.height),He===0&&(O.matrix.copy($.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),Be===!0&&O.cameras.push($)}let ge=s.enabledFeatures;if(ge&&ge.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){d=n.getBinding();let He=d.getDepthInformation(Pe[0]);He&&He.isValid&&He.texture&&f.init(He,s.renderState)}if(ge&&ge.includes("camera-access")&&y){e.state.unbindTexture(),d=n.getBinding();for(let He=0;He<Pe.length;He++){let _t=Pe[He].camera;if(_t){let F=p[_t];F||(F=new fo,p[_t]=F);let $=d.getCameraImage(_t);F.sourceTexture=$}}}}for(let Pe=0;Pe<b.length;Pe++){let Be=v[Pe],ge=b[Pe];Be!==null&&ge!==void 0&&ge.update(Be,ve,l||o)}te&&te(Q,ve),ve.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ve}),x=null}let De=new Cd;De.setAnimationLoop(fe),this.setAnimationLoop=function(Q){te=Q},this.dispose=function(){}}},x_=new Ft,zd=new et;zd.set(-1,0,0,0,1,0,0,0,1);function y_(i,e){function t(f,p){f.matrixAutoUpdate===!0&&f.updateMatrix(),p.value.copy(f.matrix)}function n(f,p){p.color.getRGB(f.fogColor.value,Mh(i)),p.isFog?(f.fogNear.value=p.near,f.fogFar.value=p.far):p.isFogExp2&&(f.fogDensity.value=p.density)}function s(f,p,_,w,S){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(f,p):p.isMeshLambertMaterial?(r(f,p),p.envMap&&(f.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(f,p),d(f,p)):p.isMeshPhongMaterial?(r(f,p),u(f,p),p.envMap&&(f.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(f,p),h(f,p),p.isMeshPhysicalMaterial&&m(f,p,S)):p.isMeshMatcapMaterial?(r(f,p),x(f,p)):p.isMeshDepthMaterial?r(f,p):p.isMeshDistanceMaterial?(r(f,p),y(f,p)):p.isMeshNormalMaterial?r(f,p):p.isLineBasicMaterial?(o(f,p),p.isLineDashedMaterial&&a(f,p)):p.isPointsMaterial?c(f,p,_,w):p.isSpriteMaterial?l(f,p):p.isShadowMaterial?(f.color.value.copy(p.color),f.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(f,p){f.opacity.value=p.opacity,p.color&&f.diffuse.value.copy(p.color),p.emissive&&f.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(f.map.value=p.map,t(p.map,f.mapTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,t(p.alphaMap,f.alphaMapTransform)),p.bumpMap&&(f.bumpMap.value=p.bumpMap,t(p.bumpMap,f.bumpMapTransform),f.bumpScale.value=p.bumpScale,p.side===vn&&(f.bumpScale.value*=-1)),p.normalMap&&(f.normalMap.value=p.normalMap,t(p.normalMap,f.normalMapTransform),f.normalScale.value.copy(p.normalScale),p.side===vn&&f.normalScale.value.negate()),p.displacementMap&&(f.displacementMap.value=p.displacementMap,t(p.displacementMap,f.displacementMapTransform),f.displacementScale.value=p.displacementScale,f.displacementBias.value=p.displacementBias),p.emissiveMap&&(f.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,f.emissiveMapTransform)),p.specularMap&&(f.specularMap.value=p.specularMap,t(p.specularMap,f.specularMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest);let _=e.get(p),w=_.envMap,S=_.envMapRotation;w&&(f.envMap.value=w,f.envMapRotation.value.setFromMatrix4(x_.makeRotationFromEuler(S)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(zd),f.reflectivity.value=p.reflectivity,f.ior.value=p.ior,f.refractionRatio.value=p.refractionRatio),p.lightMap&&(f.lightMap.value=p.lightMap,f.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,f.lightMapTransform)),p.aoMap&&(f.aoMap.value=p.aoMap,f.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,f.aoMapTransform))}function o(f,p){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,p.map&&(f.map.value=p.map,t(p.map,f.mapTransform))}function a(f,p){f.dashSize.value=p.dashSize,f.totalSize.value=p.dashSize+p.gapSize,f.scale.value=p.scale}function c(f,p,_,w){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,f.size.value=p.size*_,f.scale.value=w*.5,p.map&&(f.map.value=p.map,t(p.map,f.uvTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,t(p.alphaMap,f.alphaMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest)}function l(f,p){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,f.rotation.value=p.rotation,p.map&&(f.map.value=p.map,t(p.map,f.mapTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,t(p.alphaMap,f.alphaMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest)}function u(f,p){f.specular.value.copy(p.specular),f.shininess.value=Math.max(p.shininess,1e-4)}function d(f,p){p.gradientMap&&(f.gradientMap.value=p.gradientMap)}function h(f,p){f.metalness.value=p.metalness,p.metalnessMap&&(f.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,f.metalnessMapTransform)),f.roughness.value=p.roughness,p.roughnessMap&&(f.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,f.roughnessMapTransform)),p.envMap&&(f.envMapIntensity.value=p.envMapIntensity)}function m(f,p,_){f.ior.value=p.ior,p.diffuseRoughness>0&&(f.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),p.sheen>0&&(f.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),f.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(f.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,f.sheenColorMapTransform)),p.sheenRoughnessMap&&(f.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,f.sheenRoughnessMapTransform))),p.clearcoat>0&&(f.clearcoat.value=p.clearcoat,f.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(f.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,f.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(f.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===vn&&f.clearcoatNormalScale.value.negate())),p.dispersion>0&&(f.dispersion.value=p.dispersion),p.retroreflectivity>0&&(f.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(f.iridescence.value=p.iridescence,f.iridescenceIOR.value=p.iridescenceIOR,f.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(f.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,f.iridescenceMapTransform)),p.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),p.transmission>0&&(f.transmission.value=p.transmission,f.transmissionSamplerMap.value=_.texture,f.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(f.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,f.transmissionMapTransform)),f.thickness.value=p.thickness,p.thicknessMap&&(f.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=p.attenuationDistance,f.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(f.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(f.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=p.specularIntensity,f.specularColor.value.copy(p.specularColor),p.specularColorMap&&(f.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,f.specularColorMapTransform)),p.specularIntensityMap&&(f.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,f.specularIntensityMapTransform))}function x(f,p){p.matcap&&(f.matcap.value=p.matcap)}function y(f,p){let _=e.get(p).light;f.referencePosition.value.setFromMatrixPosition(_.matrixWorld),f.nearDistance.value=_.shadow.camera.near,f.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function __(i,e,t,n){let s={},r={};function o(_,w){let S=w.program;n.uniformBlockBinding(_,S,s[_.id])}function a(_,w){let S=s[_.id];S===void 0&&(x(_),S=c(_),s[_.id]=S,_.addEventListener("dispose",f));let b=w.program;n.updateUBOMapping(_,b);let v=e.render.frame;r[_.id]!==v&&(l(_),r[_.id]=v)}function c(_){let w=i.createBuffer(),S=_.__size,b=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,S,b),i.bindBuffer(i.UNIFORM_BUFFER,null),w}function l(_){let w=s[_.id],S=_.uniforms,b=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let v=0,g=S.length;v<g;v++){let M=S[v];if(Array.isArray(M))for(let E=0,R=M.length;E<R;E++)u(M[E],v,E,b);else u(M,v,0,b)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(_,w,S,b){if(h(_,w,S,b)===!0){let v=_.__offset,g=_.value;if(Array.isArray(g)){let M=0;for(let E=0;E<g.length;E++){let R=g[E],I=y(R,!0);d(R,_.__data,M),M+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else d(g,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,v,_.__data)}}function d(_,w,S){typeof _=="number"||typeof _=="boolean"?w[S]=_:_.isMatrix3?(w[S]=_.elements[0],w[S+1]=_.elements[1],w[S+2]=_.elements[2],w[S+3]=0,w[S+4]=_.elements[3],w[S+5]=_.elements[4],w[S+6]=_.elements[5],w[S+7]=0,w[S+8]=_.elements[6],w[S+9]=_.elements[7],w[S+10]=_.elements[8],w[S+11]=0):ArrayBuffer.isView(_)?w.set(_.subarray(0,w.length-S),S):_.toArray(w,S)}function h(_,w,S,b){let v=_.value,g=w+"_"+S;if(Array.isArray(v)){b[g]===void 0&&(b[g]=[]);let M=b[g],E=!1;for(let R=0;R<v.length;R++)m(v[R],M,R)===!0&&(E=!0);return E}return m(v,b,g)}function m(_,w,S){if(w[S]===void 0)return typeof _=="number"||typeof _=="boolean"?w[S]=_:ArrayBuffer.isView(_)?w[S]=_.slice():w[S]=_.clone(),!0;{let b=w[S];if(typeof _=="number"||typeof _=="boolean"){if(b!==_)return w[S]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(b.equals(_)===!1)return b.copy(_),!0}}return!1}function x(_){let w=_.uniforms,S=0,b=16;for(let g=0,M=w.length;g<M;g++){let E=Array.isArray(w[g])?w[g]:[w[g]];for(let R=0,I=E.length;R<I;R++){let N=E[R],O=Array.isArray(N.value)?N.value:[N.value],L=Array.isArray(w[g])||Array.isArray(N.value),H=S;for(let U=0,P=O.length;U<P;U++){let D=O[U],J=y(D,L),te=S%b,fe=te%J.boundary,De=te+fe;S+=fe,De!==0&&b-De<J.storage&&(S+=b-De),U===0&&(H=S),S+=J.storage}let B=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new B((S-H)/Float32Array.BYTES_PER_ELEMENT),N.__offset=H}}let v=S%b;return v>0&&(S+=b-v),_.__size=S,_.__cache={},this}function y(_,w){let S={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(S.boundary=4,S.storage=4):_.isVector2?(S.boundary=8,S.storage=8):_.isVector3||_.isColor?(S.boundary=16,S.storage=12):_.isVector4?(S.boundary=16,S.storage=16):_.isMatrix3?(S.boundary=16,S.storage=48):_.isMatrix4?(S.boundary=16,S.storage=64):_.isTexture?$e("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(S.boundary=16,S.storage=_.byteLength):$e("WebGLRenderer: Unsupported uniform value type.",_),w===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function f(_){let w=_.target;w.removeEventListener("dispose",f),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function p(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:o,update:a,dispose:p}}var v_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Si=null;function M_(){return Si===null&&(Si=new Ns(v_,16,16,gs,di),Si.name="DFG_LUT",Si.minFilter=_n,Si.magFilter=_n,Si.wrapS=yi,Si.wrapT=yi,Si.generateMipmaps=!1,Si.needsUpdate=!0),Si}var Yl=class{constructor(e={}){let{canvas:t=jf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:m=Gn}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=o;let y=m,f=new Set([fl,ul,hl]),p=new Set([Gn,fi,Br,Ws,ll,cl]),_=new Uint32Array(4),w=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]},b=null,v=null,g=[],M=[],E=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=bi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,I=!1,N=null,O=null,L=null,H=null;this._outputColorSpace=Zt;let B=0,U=0,P=null,D=-1,J=null,te=new Ht,fe=new Ht,De=null,Q=new je(0),ve=0,Pe=t.width,Be=t.height,ge=1,Je=null,Pt=null,He=new Ht(0,0,Pe,Be),_t=new Ht(0,0,Pe,Be),F=!1,$=new cs,he=new ka,Le=!1,ue=!1,Mt=new Ft,Ke=new X,ct=new Ht,Bt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},xn=!1;function On(){return P===null?ge:1}let W=n;function Cn(C,k){return t.getContext(C,k)}let Ct,St,Te,kt,Ge,We,A,T,G,oe,ie,ae,de,ne,se,me,z,re,ee,be,ye,Me,ke;try{let C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Xe,!1),t.addEventListener("webglcontextrestored",ot,!1),t.addEventListener("webglcontextcreationerror",Ce,!1),W===null){let k="webgl2";if(W=Cn(k,C),W===null)throw Cn(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ht()}catch(C){throw t.removeEventListener("webglcontextlost",Xe,!1),t.removeEventListener("webglcontextrestored",ot,!1),t.removeEventListener("webglcontextcreationerror",Ce,!1),Qe("WebGLRenderer: "+C.message),C}function ht(){Ct=new Lx(W),Ct.init(),ye=new p_(W,Ct),St=new Mx(W,Ct,e,ye),Te=new f_(W,Ct),St.reversedDepthBuffer&&h&&Te.buffers.depth.setReversed(!0),O=W.createFramebuffer(),L=W.createFramebuffer(),H=W.createFramebuffer(),kt=new Ux(W),Ge=new jy,We=new d_(W,Ct,Te,Ge,St,ye,kt),A=new Px(R),T=new Om(W),Me=new _x(W,T),G=new Dx(W,T,kt,Me),oe=new Ox(W,G,T,Me,kt),re=new Fx(W,St,We),se=new bx(Ge),ie=new $y(R,A,Ct,St,Me,se),ae=new y_(R,Ge),de=new e_,ne=new o_(Ct),z=new yx(R,A,Te,oe,x,c),me=new u_(R,oe,St),ke=new __(W,kt,St,Te),ee=new vx(W,Ct,kt),be=new Nx(W,Ct,kt),kt.programs=ie.programs,R.capabilities=St,R.extensions=Ct,R.properties=Ge,R.renderLists=de,R.shadowMap=me,R.state=Te,R.info=kt}y!==Gn&&(E=new Bx(y,t.width,t.height,a,s,r));let pe=new Bh(R,W);this.xr=pe,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){let C=Ct.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=Ct.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return ge},this.setPixelRatio=function(C){C!==void 0&&(ge=C,this.setSize(Pe,Be,!1))},this.getSize=function(C){return C.set(Pe,Be)},this.setSize=function(C,k,K=!0){if(pe.isPresenting){$e("WebGLRenderer: Can't change size while VR device is presenting.");return}Pe=C,Be=k,t.width=Math.floor(C*ge),t.height=Math.floor(k*ge),K===!0&&(t.style.width=C+"px",t.style.height=k+"px"),E!==null&&E.setSize(t.width,t.height),this.setViewport(0,0,C,k)},this.getDrawingBufferSize=function(C){return C.set(Pe*ge,Be*ge).floor()},this.setDrawingBufferSize=function(C,k,K){Pe=C,Be=k,ge=K,t.width=Math.floor(C*K),t.height=Math.floor(k*K),this.setViewport(0,0,C,k)},this.setEffects=function(C){if(y===Gn){Qe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let k=0;k<C.length;k++)if(C[k].isOutputPass===!0){$e("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}E.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(te)},this.getViewport=function(C){return C.copy(He)},this.setViewport=function(C,k,K,q){C.isVector4?He.set(C.x,C.y,C.z,C.w):He.set(C,k,K,q),Te.viewport(te.copy(He).multiplyScalar(On()).round())},this.getScissor=function(C){return C.copy(_t)},this.setScissor=function(C,k,K,q){C.isVector4?_t.set(C.x,C.y,C.z,C.w):_t.set(C,k,K,q),Te.scissor(fe.copy(_t).multiplyScalar(On()).round())},this.getScissorTest=function(){return F},this.setScissorTest=function(C){Te.setScissorTest(F=C)},this.setOpaqueSort=function(C){Je=C},this.setTransparentSort=function(C){Pt=C},this.getClearColor=function(C){return C.copy(z.getClearColor())},this.setClearColor=function(){z.setClearColor(...arguments)},this.getClearAlpha=function(){return z.getClearAlpha()},this.setClearAlpha=function(){z.setClearAlpha(...arguments)},this.clear=function(C=!0,k=!0,K=!0){let q=0;if(C){let Z=!1;if(P!==null){let Ae=P.texture.format;Z=f.has(Ae)}if(Z){let Ae=P.texture.type,Ne=p.has(Ae),Se=z.getClearColor(),Ie=z.getClearAlpha(),Oe=Se.r,nt=Se.g,mt=Se.b;Ne?(_[0]=Oe,_[1]=nt,_[2]=mt,_[3]=Ie,W.clearBufferuiv(W.COLOR,0,_)):(w[0]=Oe,w[1]=nt,w[2]=mt,w[3]=Ie,W.clearBufferiv(W.COLOR,0,w))}else q|=W.COLOR_BUFFER_BIT}k&&(q|=W.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&(q|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&W.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),N=C},this.dispose=function(){t.removeEventListener("webglcontextlost",Xe,!1),t.removeEventListener("webglcontextrestored",ot,!1),t.removeEventListener("webglcontextcreationerror",Ce,!1),z.dispose(),de.dispose(),ne.dispose(),We.dispose(),Ge.dispose(),A.dispose(),oe.dispose(),G.dispose(),Me.dispose(),ke.dispose(),ie.dispose(),pe.dispose(),pe.removeEventListener("sessionstart",jh),pe.removeEventListener("sessionend",Qh),bs.stop()};function Xe(C){C.preventDefault(),_h("WebGLRenderer: Context Lost."),I=!0}function ot(){_h("WebGLRenderer: Context Restored."),I=!1;let C=kt.autoReset,k=me.enabled,K=me.autoUpdate,q=me.needsUpdate,Z=me.type;ht(),kt.autoReset=C,me.enabled=k,me.autoUpdate=K,me.needsUpdate=q,me.type=Z}function Ce(C){Qe("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Lt(C){let k=C.target;k.removeEventListener("dispose",Lt),hn(k)}function hn(C){Ji(C),Ge.remove(C)}function Ji(C){let k=Ge.get(C).programs;k!==void 0&&(k.forEach(function(K){ie.releaseProgram(K)}),C.isShaderMaterial&&ie.releaseShaderCache(C))}this.renderBufferDirect=function(C,k,K,q,Z,Ae){k===null&&(k=Bt);let Ne=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,Se=yp(C,k,K,q,Z);Te.setMaterial(q,Ne);let Ie=K.index,Oe=1;if(q.wireframe===!0){if(Ie=G.getWireframeAttribute(K),Ie===void 0)return;Oe=2}let nt=K.drawRange,mt=K.attributes.position,Ue=nt.start*Oe,gt=(nt.start+nt.count)*Oe;Ae!==null&&(Ue=Math.max(Ue,Ae.start*Oe),gt=Math.min(gt,(Ae.start+Ae.count)*Oe)),Ie!==null?(Ue=Math.max(Ue,0),gt=Math.min(gt,Ie.count)):mt!=null&&(Ue=Math.max(Ue,0),gt=Math.min(gt,mt.count));let Kt=gt-Ue;if(Kt<0||Kt===1/0)return;Me.setup(Z,q,Se,K,Ie);let Gt,Ot=ee;if(Ie!==null&&(Gt=T.get(Ie),Ot=be,Ot.setIndex(Gt)),Z.isMesh)q.wireframe===!0?(Te.setLineWidth(q.wireframeLinewidth*On()),Ot.setMode(W.LINES)):Ot.setMode(W.TRIANGLES);else if(Z.isLine){let Mn=q.linewidth;Mn===void 0&&(Mn=1),Te.setLineWidth(Mn*On()),Z.isLineSegments?Ot.setMode(W.LINES):Z.isLineLoop?Ot.setMode(W.LINE_LOOP):Ot.setMode(W.LINE_STRIP)}else Z.isPoints?Ot.setMode(W.POINTS):Z.isSprite&&Ot.setMode(W.TRIANGLES);if(Z.isBatchedMesh)if(Ct.get("WEBGL_multi_draw"))Ot.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let Mn=Z._multiDrawStarts,Fe=Z._multiDrawCounts,Rn=Z._multiDrawCount,Rt=Ie?T.get(Ie).bytesPerElement:1,Ss=Ge.get(q).currentProgram.getUniforms();for(let bn=0;bn<Rn;bn++)Ss.setValue(W,"_gl_DrawID",bn),Ot.render(Mn[bn]/Rt,Fe[bn])}else if(Z.isInstancedMesh)Ot.renderInstances(Ue,Kt,Z.count);else if(K.isInstancedBufferGeometry){let Mn=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Fe=Math.min(K.instanceCount,Mn);Ot.renderInstances(Ue,Kt,Fe)}else Ot.render(Ue,Kt)};function $h(C,k,K,q){N!==null&&C.isNodeMaterial&&N.setObject(q,C),Le===!0&&se.setState(C,K,!1),C.transparent===!0&&C.side===en&&C.forceSinglePass===!1?(C.side=vn,C.needsUpdate=!0,qr(C,k,q),C.side=ms,C.needsUpdate=!0,qr(C,k,q),C.side=en):qr(C,k,q)}this.compile=function(C,k,K=null){K===null&&(K=C),N!==null&&N.renderStart(C,k,K),v=ne.get(K),v.init(k),M.push(v),K.traverseVisible(function(Z){Z.isLight&&Z.layers.test(k.layers)&&(v.pushLight(Z),Z.castShadow&&v.pushShadow(Z))}),C!==K&&C.traverseVisible(function(Z){Z.isLight&&Z.layers.test(k.layers)&&(v.pushLight(Z),Z.castShadow&&v.pushShadow(Z))}),v.setupLights(),N!==null&&N.updateLights(v.state.lightsArray),ue=this.localClippingEnabled,Le=se.init(this.clippingPlanes,ue),Le===!0&&se.setGlobalState(this.clippingPlanes,k),N!==null&&me.render(v.state.shadowsArray,K,k);let q=new Set;return C.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let Ae=Z.material;if(Ae)if(Array.isArray(Ae))for(let Ne=0;Ne<Ae.length;Ne++){let Se=Ae[Ne];$h(Se,K,k,Z),q.add(Se)}else $h(Ae,K,k,Z),q.add(Ae)}),v=M.pop(),N!==null&&N.renderEnd(),q},this.compileAsync=function(C,k,K=null){let q=this.compile(C,k,K);return new Promise(Z=>{function Ae(){if(q.forEach(function(Ne){let Ie=Ge.get(Ne).currentProgram;(Ie===void 0||Ie.isReady())&&q.delete(Ne)}),q.size===0){Z(C);return}setTimeout(Ae,10)}Ct.get("KHR_parallel_shader_compile")!==null?Ae():setTimeout(Ae,10)})};let lc=null;function gp(C){lc&&lc(C)}function jh(){bs.stop()}function Qh(){bs.start()}let bs=new Cd;bs.setAnimationLoop(gp),typeof self<"u"&&bs.setContext(self),this.setAnimationLoop=function(C){lc=C,pe.setAnimationLoop(C),C===null?bs.stop():bs.start()},pe.addEventListener("sessionstart",jh),pe.addEventListener("sessionend",Qh),this.render=function(C,k){if(k!==void 0&&k.isCamera!==!0){Qe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;N!==null&&N.renderStart(C,k);let K=pe.enabled===!0&&pe.isPresenting===!0,q=E!==null&&(P===null||K)&&E.begin(R,P);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),pe.enabled===!0&&pe.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(pe.cameraAutoUpdate===!0&&pe.updateCamera(k),k=pe.getCamera()),C.isScene===!0&&C.onBeforeRender(R,C,k,P),v=ne.get(C,M.length),v.init(k),v.state.textureUnits=We.getTextureUnits(),M.push(v),Mt.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?he.setFromArrayCamera(k):$.setFromProjectionMatrix(Mt,jn,k.reversedDepth),ue=this.localClippingEnabled,Le=se.init(this.clippingPlanes,ue),b=de.get(C,g.length),b.init(),g.push(b),this.info.render.frame++,pe.enabled===!0&&pe.isPresenting===!0){let Ne=R.xr.getDepthSensingMesh();Ne!==null&&cc(Ne,k,-1/0,R.sortObjects)}cc(C,k,0,R.sortObjects),b.finish(),N!==null&&N.updateLights(v.state.lightsArray),R.sortObjects===!0&&b.sort(Je,Pt),xn=pe.enabled===!1||pe.isPresenting===!1||pe.hasDepthSensing()===!1,xn&&z.addToRenderList(b,C),this.info.autoReset===!0&&this.info.reset(),Le===!0&&se.beginShadows();let Z=v.state.shadowsArray;if(me.render(Z,C,k),Le===!0&&se.endShadows(),(q&&E.hasRenderPass())===!1){let Ne=b.opaque,Se=b.transmissive;if(v.setupLights(),k.isArrayCamera){let Ie=k.cameras;if(Se.length>0)for(let Oe=0,nt=Ie.length;Oe<nt;Oe++){let mt=Ie[Oe];tu(Ne,Se,C,mt)}xn&&z.render(C);for(let Oe=0,nt=Ie.length;Oe<nt;Oe++){let mt=Ie[Oe];eu(b,C,mt,mt.viewport)}}else Se.length>0&&tu(Ne,Se,C,k),xn&&z.render(C),eu(b,C,k)}P!==null&&U===0&&(We.updateMultisampleRenderTarget(P),We.updateRenderTargetMipmap(P)),q&&E.end(R),C.isScene===!0&&C.onAfterRender(R,C,k),Me.resetDefaultState(),D=-1,J=null,M.pop(),M.length>0?(v=M[M.length-1],We.setTextureUnits(v.state.textureUnits),Le===!0&&se.setGlobalState(R.clippingPlanes,v.state.camera)):v=null,g.pop(),g.length>0?b=g[g.length-1]:b=null,N!==null&&N.renderEnd()};function cc(C,k,K,q){if(C.visible===!1)return;if(C.layers.test(k.layers)){if(C.isGroup)K=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(k);else if(C.isLight)v.pushLight(C),C.castShadow&&v.pushShadow(C);else if(C.isSprite){let Ne=k.isArrayCamera?he:$;if(!C.frustumCulled||C.intersectsFrustum(Ne)){q&&ct.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Mt);let Se=oe.update(C),Ie=C.material;Ie.visible&&b.push(C,Se,Ie,K,ct.z,null,k)}}else if(C.isMesh||C.isLine||C.isPoints){let Ne=k.isArrayCamera?he:$;if(!C.frustumCulled||C.intersectsFrustum(Ne)){let Se=oe.update(C),Ie=C.material;if(q&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),ct.copy(C.boundingSphere.center)):(Se.boundingSphere===null&&Se.computeBoundingSphere(),ct.copy(Se.boundingSphere.center)),ct.applyMatrix4(C.matrixWorld).applyMatrix4(Mt)),Array.isArray(Ie)){let Oe=Se.groups;for(let nt=0,mt=Oe.length;nt<mt;nt++){let Ue=Oe[nt],gt=Ie[Ue.materialIndex];gt&&gt.visible&&b.push(C,Se,gt,K,ct.z,Ue,k)}}else Ie.visible&&b.push(C,Se,Ie,K,ct.z,null,k)}}}let Ae=C.children;for(let Ne=0,Se=Ae.length;Ne<Se;Ne++)cc(Ae[Ne],k,K,q)}function eu(C,k,K,q){let{opaque:Z,transmissive:Ae,transparent:Ne}=C;v.setupLightsView(K),Le===!0&&se.setGlobalState(R.clippingPlanes,K),q&&Te.viewport(te.copy(q)),Z.length>0&&qo(Z,k,K),Ae.length>0&&qo(Ae,k,K),Ne.length>0&&qo(Ne,k,K),Te.buffers.depth.setTest(!0),Te.buffers.depth.setMask(!0),Te.buffers.color.setMask(!0),Te.setPolygonOffset(!1)}function tu(C,k,K,q){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(v.state.transmissionRenderTarget[q.id]===void 0){let Ue=Ct.has("EXT_color_buffer_half_float")||Ct.has("EXT_color_buffer_float");v.state.transmissionRenderTarget[q.id]=new Nn(1,1,{generateMipmaps:!0,type:Ue?di:Gn,minFilter:Wi,samples:Math.max(4,St.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:xt.workingColorSpace})}let Ae=v.state.transmissionRenderTarget[q.id],Ne=q.viewport||te;Ae.setSize(Ne.z*R.transmissionResolutionScale,Ne.w*R.transmissionResolutionScale);let Se=R.getRenderTarget(),Ie=R.getActiveCubeFace(),Oe=R.getActiveMipmapLevel();R.setRenderTarget(Ae),R.getClearColor(Q),ve=R.getClearAlpha(),ve<1&&R.setClearColor(16777215,.5),R.clear(),xn&&z.render(K);let nt=R.toneMapping;R.toneMapping=bi;let mt=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),v.setupLightsView(q),Le===!0&&se.setGlobalState(R.clippingPlanes,q),qo(C,K,q),We.updateMultisampleRenderTarget(Ae),We.updateRenderTargetMipmap(Ae),Ct.has("WEBGL_multisampled_render_to_texture")===!1){let Ue=!1;for(let gt=0,Kt=k.length;gt<Kt;gt++){let Gt=k[gt],{object:Ot,geometry:Mn,material:Fe,group:Rn}=Gt;if(Fe.side===en&&Ot.layers.test(q.layers)){let Rt=Fe.side;Fe.side=vn,Fe.needsUpdate=!0,nu(Ot,K,q,Mn,Fe,Rn),Fe.side=Rt,Fe.needsUpdate=!0,Ue=!0}}Ue===!0&&(We.updateMultisampleRenderTarget(Ae),We.updateRenderTargetMipmap(Ae))}R.setRenderTarget(Se,Ie,Oe),R.setClearColor(Q,ve),mt!==void 0&&(q.viewport=mt),R.toneMapping=nt}function qo(C,k,K){let q=k.isScene===!0?k.overrideMaterial:null;for(let Z=0,Ae=C.length;Z<Ae;Z++){let Ne=C[Z],{object:Se,geometry:Ie,group:Oe}=Ne,nt=Ne.material;nt.allowOverride===!0&&q!==null&&(nt=q),Se.layers.test(K.layers)&&nu(Se,k,K,Ie,nt,Oe)}}function nu(C,k,K,q,Z,Ae){N!==null&&Z.isNodeMaterial&&N.setObject(C,Z),C.onBeforeRender(R,k,K,q,Z,Ae),C.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),Z.onBeforeRender(R,k,K,q,C,Ae),Z.transparent===!0&&Z.side===en&&Z.forceSinglePass===!1?(Z.side=vn,Z.needsUpdate=!0,R.renderBufferDirect(K,k,q,Z,C,Ae),Z.side=ms,Z.needsUpdate=!0,R.renderBufferDirect(K,k,q,Z,C,Ae),Z.side=en):R.renderBufferDirect(K,k,q,Z,C,Ae),C.onAfterRender(R,k,K,q,Z,Ae)}function iu(C){let k=0;for(let K of C)K.texture!==null&&k++;return k}function qr(C,k,K){k.isScene!==!0&&(k=Bt);let q=Ge.get(C),Z=v.state.lights,Ae=v.state.shadowsArray,Ne=Z.state.version,Se=ie.getParameters(C,Z.state,Ae,k,K,v.state.lightProbeGridArray),Ie=ie.getProgramCacheKey(Se),Oe=q.programs;q.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?k.environment:null,q.fog=k.fog;let nt=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;q.envMap=A.get(C.envMap||q.environment,nt),q.envMapRotation=q.environment!==null&&C.envMap===null?k.environmentRotation:C.envMapRotation,Oe===void 0&&(C.addEventListener("dispose",Lt),Oe=new Map,q.programs=Oe,q.programVariants=new Map);let mt=Oe.get(Ie);if(mt!==void 0){if(q.currentProgram===mt&&q.lightsStateVersion===Ne)return ru(C,Se),mt}else Se.uniforms=ie.getUniforms(C),N!==null&&C.isNodeMaterial&&N.build(C,K,Se),C.onBeforeCompile(Se,R),mt=ie.acquireProgram(Se,Ie),Oe.set(Ie,mt),q.uniforms=Se.uniforms;let Ue=q.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Ue.clippingPlanes=se.uniform),ru(C,Se),q.needsLights=vp(C),q.lightsStateVersion=Ne,q.needsLights&&(Ue.ambientLightColor.value=Z.state.ambient,Ue.lightProbe.value=Z.state.probe,Ue.sunLights.value=Z.state.sun,Ue.sunLightShadows.value=Z.state.sunShadow,Ue.directionalLights.value=Z.state.directional,Ue.directionalLightShadows.value=Z.state.directionalShadow,Ue.spotLights.value=Z.state.spot,Ue.spotLightShadows.value=Z.state.spotShadow,Ue.rectAreaLights.value=Z.state.rectArea,Ue.ltc_1.value=Z.state.rectAreaLTC1,Ue.ltc_2.value=Z.state.rectAreaLTC2,Ue.pointLights.value=Z.state.point,Ue.pointLightShadows.value=Z.state.pointShadow,Ue.hemisphereLights.value=Z.state.hemi,Ue.sunShadowMatrix.value=Z.state.sunShadowMatrix,Ue.sunShadowCascade.value=Z.state.sunShadowCascade,Ue.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Ue.spotLightMatrix.value=Z.state.spotLightMatrix,Ue.spotLightMap.value=Z.state.spotLightMap,Ue.pointShadowMatrix.value=Z.state.pointShadowMatrix),q.numLightProbeGrids=iu(v.state.lightProbeGridArray),q.currentProgram=mt,q.uniformsList=null,mt}function xp(C,k,K,q,Z){let Ae=Ge.get(C),Ne=Ae.currentProgram.id+","+q+","+Z,Se=Ae.programVariants.get(Ne);return Se===void 0?(Se=qr(C,k,K),Ae.programVariants.set(Ne,Se)):(Ae.currentProgram=Se,Ae.uniformsList=null,Ae.outputColorSpace=q,Ae.toneMapping=Z),Se}function su(C){if(C.uniformsList===null){let k=C.currentProgram.getUniforms();C.uniformsList=Gr.seqWithValue(k.seq,C.uniforms)}return C.uniformsList}function ru(C,k){let K=Ge.get(C);K.outputColorSpace=k.outputColorSpace,K.batching=k.batching,K.batchingColor=k.batchingColor,K.instancing=k.instancing,K.instancingColor=k.instancingColor,K.instancingMorph=k.instancingMorph,K.skinning=k.skinning,K.morphTargets=k.morphTargets,K.morphNormals=k.morphNormals,K.morphColors=k.morphColors,K.morphTargetsCount=k.morphTargetsCount,K.numClippingPlanes=k.numClippingPlanes,K.numIntersection=k.numClipIntersection,K.vertexAlphas=k.vertexAlphas,K.vertexTangents=k.vertexTangents,K.toneMapping=k.toneMapping}function yp(C,k,K,q,Z){k.isScene!==!0&&(k=Bt),We.resetTextureUnits();let Ae=k.fog,Ne=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?k.environment:null,Se=P===null?R.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:xt.workingColorSpace,Ie=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,Oe=A.get(q.envMap||Ne,Ie),nt=q.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,mt=!!K.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Ue=!!K.morphAttributes.position,gt=!!K.morphAttributes.normal,Kt=!!K.morphAttributes.color,Gt=bi;q.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Gt=R.toneMapping);let Ot=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Mn=Ot!==void 0?Ot.length:0,Fe=Ge.get(q),Rn=v.state.lights;if(Le===!0&&(ue===!0||C!==J)){let Wt=C===J&&q.id===D;se.setState(q,C,Wt)}let Rt=!1,Ss=!1;q.version===Fe.__version?Fe.needsLights&&Fe.lightsStateVersion!==Rn.state.version||Z.isBatchedMesh&&Fe.batching===!1||!Z.isBatchedMesh&&Fe.batching===!0||Z.isBatchedMesh&&Fe.batchingColor===!0&&Z._colorsTexture===null||Z.isBatchedMesh&&Fe.batchingColor===!1&&Z._colorsTexture!==null||Z.isInstancedMesh&&Fe.instancing===!1||!Z.isInstancedMesh&&Fe.instancing===!0||Z.isSkinnedMesh&&Fe.skinning===!1||!Z.isSkinnedMesh&&Fe.skinning===!0||Z.isInstancedMesh&&Fe.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Fe.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Fe.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Fe.instancingMorph===!1&&Z.morphTexture!==null||Fe.envMap!==Oe||q.fog===!0&&Fe.fog!==Ae||Fe.numClippingPlanes!==void 0&&(Fe.numClippingPlanes!==se.numPlanes||Fe.numIntersection!==se.numIntersection)||Fe.vertexAlphas!==nt||Fe.vertexTangents!==mt||Fe.morphTargets!==Ue||Fe.morphNormals!==gt||Fe.morphColors!==Kt||Fe.morphTargetsCount!==Mn||Fe.numLightProbeGrids!==iu(v.state.lightProbeGridArray)?Rt=!0:(Fe.outputColorSpace!==Se||Fe.toneMapping!==Gt)&&(Ss=!0):(Rt=!0,Fe.__version=q.version);let bn=Fe.currentProgram;(Rt===!0||Ss===!0)&&(bn=Ss===!0?xp(q,k,Z,Se,Gt):qr(q,k,Z),N&&q.isNodeMaterial&&N.onUpdateProgram(q,bn,Fe));let Yo=!1,Ki=!1,ws=!1,wt=bn.getUniforms(),yn=Fe.uniforms;if(Te.useProgram(bn.program)&&(Yo=!0,Ki=!0,ws=!0),q.id!==D&&(D=q.id,Ki=!0),Yo||J!==C){Te.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),wt.setValue(W,"projectionMatrix",C.projectionMatrix),wt.setValue(W,"viewMatrix",C.matrixWorldInverse);let un=wt.map.cameraPosition;un!==void 0&&un.setValue(W,Ke.setFromMatrixPosition(C.matrixWorld)),St.logarithmicDepthBuffer&&wt.setValue(W,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&wt.setValue(W,"isOrthographic",C.isOrthographicCamera===!0),J!==C&&(J=C,Ki=!0,ws=!0)}if(Fe.needsLights&&(Rn.state.sunShadowMap.length>0&&wt.setValue(W,"sunShadowMap",Rn.state.sunShadowMap,We),Rn.state.directionalShadowMap.length>0&&wt.setValue(W,"directionalShadowMap",Rn.state.directionalShadowMap,We),Rn.state.spotShadowMap.length>0&&wt.setValue(W,"spotShadowMap",Rn.state.spotShadowMap,We),Rn.state.pointShadowMap.length>0&&wt.setValue(W,"pointShadowMap",Rn.state.pointShadowMap,We)),Z.isSkinnedMesh){wt.setOptional(W,Z,"bindMatrix"),wt.setOptional(W,Z,"bindMatrixInverse");let Wt=Z.skeleton;Wt&&(Wt.boneTexture===null&&Wt.computeBoneTexture(),wt.setValue(W,"boneTexture",Wt.boneTexture,We))}Z.isBatchedMesh&&(wt.setOptional(W,Z,"batchingTexture"),wt.setValue(W,"batchingTexture",Z._matricesTexture,We),wt.setOptional(W,Z,"batchingIdTexture"),wt.setValue(W,"batchingIdTexture",Z._indirectTexture,We),wt.setOptional(W,Z,"batchingColorTexture"),Z._colorsTexture!==null&&wt.setValue(W,"batchingColorTexture",Z._colorsTexture,We));let ai=K.morphAttributes;if((ai.position!==void 0||ai.normal!==void 0||ai.color!==void 0)&&re.update(Z,K,bn),(Ki||Fe.receiveShadow!==Z.receiveShadow)&&(Fe.receiveShadow=Z.receiveShadow,wt.setValue(W,"receiveShadow",Z.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&k.environment!==null&&(yn.envMapIntensity.value=k.environmentIntensity),yn.dfgLUT!==void 0&&(yn.dfgLUT.value=M_()),Ki){if(wt.setValue(W,"toneMappingExposure",R.toneMappingExposure),Fe.needsLights&&_p(yn,ws),Ae&&q.fog===!0&&ae.refreshFogUniforms(yn,Ae),ae.refreshMaterialUniforms(yn,q,ge,Be,v.state.transmissionRenderTarget[C.id]),Fe.needsLights&&Fe.numLightProbeGrids>0){let Wt=S,un=0;for(let Ii of v.state.lightProbeGridArray)Ii.texture!==null&&(Wt.textures[un]=Ii.texture,Wt.min[un]=Ii.boundingBox.min,Wt.max[un]=Ii.boundingBox.max,Wt.resolution[un]=Ii.resolution,un++);for(let Ii in Wt)Wt[Ii].length=un;yn.probesSH.value=Wt.textures,yn.probesMin.value=Wt.min,yn.probesMax.value=Wt.max,yn.probesResolution.value=Wt.resolution}Gr.upload(W,su(Fe),yn,We)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Gr.upload(W,su(Fe),yn,We),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&wt.setValue(W,"center",Z.center),wt.setValue(W,"modelViewMatrix",Z.modelViewMatrix),wt.setValue(W,"normalMatrix",Z.normalMatrix),wt.setValue(W,"modelMatrix",Z.matrixWorld),q.uniformsGroups!==void 0){let Wt=q.uniformsGroups;for(let un=0,Ii=Wt.length;un<Ii;un++){let au=Wt[un];ke.update(au,bn),ke.bind(au,bn)}}return bn}function _p(C,k){C.ambientLightColor.needsUpdate=k,C.lightProbe.needsUpdate=k,C.sunLights.needsUpdate=k,C.sunLightShadows.needsUpdate=k,C.directionalLights.needsUpdate=k,C.directionalLightShadows.needsUpdate=k,C.pointLights.needsUpdate=k,C.pointLightShadows.needsUpdate=k,C.spotLights.needsUpdate=k,C.spotLightShadows.needsUpdate=k,C.rectAreaLights.needsUpdate=k,C.hemisphereLights.needsUpdate=k}function vp(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(C,k,K){let q=Ge.get(C);q.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),Ge.get(C.texture).__webglTexture=k,Ge.get(C.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:K,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,k){let K=Ge.get(C);K.__webglFramebuffer=k,K.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(C,k=0,K=0){P=C,B=k,U=K;let q=null,Z=!1,Ae=!1;if(C){let Se=Ge.get(C);if(Se.__useDefaultFramebuffer!==void 0){Te.bindFramebuffer(W.FRAMEBUFFER,Se.__webglFramebuffer),te.copy(C.viewport),fe.copy(C.scissor),De=C.scissorTest,Te.viewport(te),Te.scissor(fe),Te.setScissorTest(De),D=-1;return}else if(Se.__webglFramebuffer===void 0)We.setupRenderTarget(C);else if(Se.__hasExternalTextures)We.rebindTextures(C,Ge.get(C.texture).__webglTexture,Ge.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let nt=C.depthTexture;if(Se.__boundDepthTexture!==nt){if(nt!==null&&Ge.has(nt)&&(C.width!==nt.image.width||C.height!==nt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");We.setupDepthRenderbuffer(C)}}let Ie=C.texture;(Ie.isData3DTexture||Ie.isDataArrayTexture||Ie.isCompressedArrayTexture)&&(Ae=!0);let Oe=Ge.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Oe[k])?q=Oe[k][K]:q=Oe[k],Z=!0):C.samples>0&&We.useMultisampledRTT(C)===!1?q=Ge.get(C).__webglMultisampledFramebuffer:Array.isArray(Oe)?q=Oe[K]:q=Oe,te.copy(C.viewport),fe.copy(C.scissor),De=C.scissorTest}else te.copy(He).multiplyScalar(ge).floor(),fe.copy(_t).multiplyScalar(ge).floor(),De=F;if(K!==0&&(q=O),Te.bindFramebuffer(W.FRAMEBUFFER,q)&&Te.drawBuffers(C,q),Te.viewport(te),Te.scissor(fe),Te.setScissorTest(De),Z){let Se=Ge.get(C.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+k,Se.__webglTexture,K)}else if(Ae){let Se=k;for(let Ie=0;Ie<C.textures.length;Ie++){let Oe=Ge.get(C.textures[Ie]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+Ie,Oe.__webglTexture,K,Se)}}else if(C!==null&&K!==0){let Se=Ge.get(C.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Se.__webglTexture,K)}D=-1};function ou(C){let k=Ge.get(C);return(k.__readFormat!==C.format||k.__readType!==C.type)&&(k.__readFormat=C.format,k.__readType=C.type,k.__formatReadable=St.textureFormatReadable(C.format),k.__typeReadable=St.textureTypeReadable(C.type)),k}this.readRenderTargetPixels=function(C,k,K,q,Z,Ae,Ne,Se=0){if(!(C&&C.isWebGLRenderTarget)){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ie=Ge.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ne!==void 0&&(Ie=Ie[Ne],Array.isArray(Ie)&&(Ie=Ie[0])),Ie){Te.bindFramebuffer(W.FRAMEBUFFER,Ie);try{let Oe=C.textures[Se],nt=Oe.format,mt=Oe.type;C.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+Se);let Ue=ou(Oe);if(Ue.__formatReadable===!1){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ue.__typeReadable===!1){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=C.width-q&&K>=0&&K<=C.height-Z&&W.readPixels(k,K,q,Z,ye.convert(nt),ye.convert(mt),Ae)}finally{let Oe=P!==null?Ge.get(P).__webglFramebuffer:null;Te.bindFramebuffer(W.FRAMEBUFFER,Oe)}}},this.readRenderTargetPixelsAsync=async function(C,k,K,q,Z,Ae,Ne,Se=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ie=Ge.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ne!==void 0&&(Ie=Ie[Ne],Array.isArray(Ie)&&(Ie=Ie[0])),Ie)if(k>=0&&k<=C.width-q&&K>=0&&K<=C.height-Z){Te.bindFramebuffer(W.FRAMEBUFFER,Ie);let Oe=C.textures[Se],nt=Oe.format,mt=Oe.type;C.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+Se);let Ue=ou(Oe);if(Ue.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ue.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let gt=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,gt),W.bufferData(W.PIXEL_PACK_BUFFER,Ae.byteLength,W.STREAM_READ),W.readPixels(k,K,q,Z,ye.convert(nt),ye.convert(mt),0),W.bindBuffer(W.PIXEL_PACK_BUFFER,null);let Kt=P!==null?Ge.get(P).__webglFramebuffer:null;Te.bindFramebuffer(W.FRAMEBUFFER,Kt);let Gt=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await ed(W,Gt,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,gt),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,Ae),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),W.deleteBuffer(gt),W.deleteSync(Gt),Ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,k=null,K=0){let q=Math.pow(2,-K),Z=Math.floor(C.image.width*q),Ae=Math.floor(C.image.height*q),Ne=k!==null?k.x:0,Se=k!==null?k.y:0;We.setTexture2D(C,0),W.copyTexSubImage2D(W.TEXTURE_2D,K,0,0,Ne,Se,Z,Ae),Te.unbindTexture()},this.copyTextureToTexture=function(C,k,K=null,q=null,Z=0,Ae=0){let Ne,Se,Ie,Oe,nt,mt,Ue,gt,Kt,Gt=C.isCompressedTexture?C.mipmaps[Ae]:C.image;if(K!==null)Ne=K.max.x-K.min.x,Se=K.max.y-K.min.y,Ie=K.isBox3?K.max.z-K.min.z:1,Oe=K.min.x,nt=K.min.y,mt=K.isBox3?K.min.z:0;else{let wt=Math.pow(2,-Z);Ne=Math.floor(Gt.width*wt),Se=Math.floor(Gt.height*wt),C.isDataArrayTexture?Ie=Gt.depth:C.isData3DTexture?Ie=Math.floor(Gt.depth*wt):Ie=1,Oe=0,nt=0,mt=0}q!==null?(Ue=q.x,gt=q.y,Kt=q.z):(Ue=0,gt=0,Kt=0);let Ot=ye.convert(k.format),Mn=ye.convert(k.type),Fe;k.isData3DTexture?(We.setTexture3D(k,0),Fe=W.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(We.setTexture2DArray(k,0),Fe=W.TEXTURE_2D_ARRAY):(We.setTexture2D(k,0),Fe=W.TEXTURE_2D),Te.activeTexture(W.TEXTURE0),Te.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,k.flipY),Te.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),Te.pixelStorei(W.UNPACK_ALIGNMENT,k.unpackAlignment);let Rn=Te.getParameter(W.UNPACK_ROW_LENGTH),Rt=Te.getParameter(W.UNPACK_IMAGE_HEIGHT),Ss=Te.getParameter(W.UNPACK_SKIP_PIXELS),bn=Te.getParameter(W.UNPACK_SKIP_ROWS),Yo=Te.getParameter(W.UNPACK_SKIP_IMAGES);Te.pixelStorei(W.UNPACK_ROW_LENGTH,Gt.width),Te.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Gt.height),Te.pixelStorei(W.UNPACK_SKIP_PIXELS,Oe),Te.pixelStorei(W.UNPACK_SKIP_ROWS,nt),Te.pixelStorei(W.UNPACK_SKIP_IMAGES,mt);let Ki=C.isDataArrayTexture||C.isData3DTexture,ws=k.isDataArrayTexture||k.isData3DTexture;if(C.isDepthTexture){let wt=Ge.get(C),yn=Ge.get(k),ai=Ge.get(wt.__renderTarget),Wt=Ge.get(yn.__renderTarget);Te.bindFramebuffer(W.READ_FRAMEBUFFER,ai.__webglFramebuffer),Te.bindFramebuffer(W.DRAW_FRAMEBUFFER,Wt.__webglFramebuffer);for(let un=0;un<Ie;un++)Ki&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Ge.get(C).__webglTexture,Z,mt+un),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Ge.get(k).__webglTexture,Ae,Kt+un)),W.blitFramebuffer(Oe,nt,Oe+Ne,nt+Se,Ue,gt,Ue+Ne,gt+Se,W.DEPTH_BUFFER_BIT,W.NEAREST);Te.bindFramebuffer(W.READ_FRAMEBUFFER,null),Te.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(Z!==0||C.isRenderTargetTexture||Ge.has(C)){let wt=Ge.get(C),yn=Ge.get(k);Te.bindFramebuffer(W.READ_FRAMEBUFFER,L),Te.bindFramebuffer(W.DRAW_FRAMEBUFFER,H);for(let ai=0;ai<Ie;ai++)Ki?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,wt.__webglTexture,Z,mt+ai):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,wt.__webglTexture,Z),ws?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,yn.__webglTexture,Ae,Kt+ai):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,yn.__webglTexture,Ae),Z!==0?W.blitFramebuffer(Oe,nt,Oe+Ne,nt+Se,Ue,gt,Ue+Ne,gt+Se,W.COLOR_BUFFER_BIT,W.NEAREST):ws?W.copyTexSubImage3D(Fe,Ae,Ue,gt,Kt+ai,Oe,nt,Ne,Se):W.copyTexSubImage2D(Fe,Ae,Ue,gt,Oe,nt,Ne,Se);Te.bindFramebuffer(W.READ_FRAMEBUFFER,null),Te.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else ws?C.isDataTexture||C.isData3DTexture?W.texSubImage3D(Fe,Ae,Ue,gt,Kt,Ne,Se,Ie,Ot,Mn,Gt.data):k.isCompressedArrayTexture?W.compressedTexSubImage3D(Fe,Ae,Ue,gt,Kt,Ne,Se,Ie,Ot,Gt.data):W.texSubImage3D(Fe,Ae,Ue,gt,Kt,Ne,Se,Ie,Ot,Mn,Gt):C.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,Ae,Ue,gt,Ne,Se,Ot,Mn,Gt.data):C.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,Ae,Ue,gt,Gt.width,Gt.height,Ot,Gt.data):W.texSubImage2D(W.TEXTURE_2D,Ae,Ue,gt,Ne,Se,Ot,Mn,Gt);Te.pixelStorei(W.UNPACK_ROW_LENGTH,Rn),Te.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Rt),Te.pixelStorei(W.UNPACK_SKIP_PIXELS,Ss),Te.pixelStorei(W.UNPACK_SKIP_ROWS,bn),Te.pixelStorei(W.UNPACK_SKIP_IMAGES,Yo),Ae===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&W.generateMipmap(Fe),Te.unbindTexture()},this.initRenderTarget=function(C){Ge.get(C).__webglFramebuffer===void 0&&We.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?We.setTextureCube(C,0):C.isData3DTexture?We.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?We.setTexture2DArray(C,0):We.setTexture2D(C,0),Te.unbindTexture()},this.resetState=function(){B=0,U=0,P=null,Te.reset(),Me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=xt._getDrawingBufferColorSpace(e),t.unpackColorSpace=xt._getUnpackColorSpace()}};var No=new X;function ti(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;No.copy(e),No[n]=0,No.normalize();let l=.5*o/(o+a),u=1-No.angleTo(i)/c;return Math.sign(No[t])===1?u*l:a/(o+a)+l+l*(1-u)}var Uo=class i extends Qn{constructor(e=1,t=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new X,l=new X,u=new X(e,t,n).divideScalar(2).subScalar(r),d=this.attributes.position.array,h=this.attributes.normal.array,m=this.attributes.uv.array,x=d.length/6,y=new X,f=.5/o;for(let p=0,_=0;p<d.length;p+=3,_+=2)switch(c.fromArray(d,p),l.copy(c),l.x-=Math.sign(l.x)*f,l.y-=Math.sign(l.y)*f,l.z-=Math.sign(l.z)*f,l.normalize(),d[p+0]=u.x*Math.sign(c.x)+l.x*r,d[p+1]=u.y*Math.sign(c.y)+l.y*r,d[p+2]=u.z*Math.sign(c.z)+l.z*r,h[p+0]=l.x,h[p+1]=l.y,h[p+2]=l.z,Math.floor(p/x)){case 0:y.set(1,0,0),m[_+0]=ti(y,l,"z","y",r,n),m[_+1]=1-ti(y,l,"y","z",r,t);break;case 1:y.set(-1,0,0),m[_+0]=1-ti(y,l,"z","y",r,n),m[_+1]=1-ti(y,l,"y","z",r,t);break;case 2:y.set(0,1,0),m[_+0]=1-ti(y,l,"x","z",r,e),m[_+1]=ti(y,l,"z","x",r,n);break;case 3:y.set(0,-1,0),m[_+0]=1-ti(y,l,"x","z",r,e),m[_+1]=1-ti(y,l,"z","x",r,n);break;case 4:y.set(0,0,1),m[_+0]=1-ti(y,l,"x","y",r,e),m[_+1]=1-ti(y,l,"y","x",r,t);break;case 5:y.set(0,0,-1),m[_+0]=ti(y,l,"x","y",r,e),m[_+1]=1-ti(y,l,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};function Bd(i,e){let t=o=>{let a=i.load(o+".webp");return a.wrapS=a.wrapT=ls,a.anisotropy=2,a},n=t("stone"),s=t("metal");function r(o,a="station"){o.customProgramCacheKey=()=>"alpine16-"+a,o.onBeforeCompile=c=>{c.uniforms.powderTex={value:e},c.uniforms.rockTex={value:n},c.uniforms.paintTex={value:s},c.vertexShader=`varying vec3 slopeP; varying vec3 slopeN;
`+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
    slopeP=(modelMatrix*vec4(position,1.)).xyz;
    slopeN=mat3(modelMatrix)*normal;`);let l=`
    varying vec3 slopeP;
    varying vec3 slopeN;
    uniform sampler2D powderTex;
    uniform sampler2D rockTex;
    uniform sampler2D paintTex;
    vec3 strata(vec3 pos,vec3 face){
     vec3 w=face*face;w*=w;w/=max(.0001,w.x+w.y+w.z);
     return w.z*texture2D(rockTex,vec2(pos.x,-pos.y)).rgb
       + w.x*texture2D(rockTex,vec2(pos.z,-pos.y)).rgb
       + w.y*texture2D(rockTex,pos.xz).rgb;
    }
   `,u={ground:`
     vec2 run=slopeP.xz;
     float base=texture2D(powderTex,run*.069).r;
     float speck=texture2D(powderTex,run*.52+vec2(.26,.27)).r;
     float ice=texture2D(paintTex,run*1.5).r;
     float ridge=1.-smoothstep(.61,.9,face.y+.23*(base-.44));
     vec3 bed=vec3(0.);if(ridge>.001)bed=strata(slopeP*.096,face);
     vec3 snowAlbedo=diffuseColor.rgb*clamp(.49+.55*base+.51*speck+.39*(ice-.62),.46,1.32);
     diffuseColor.rgb=mix(snowAlbedo,bed*bed*vec3(.8,.93,1.1),ridge);
     float relief=.43*base+.21*speck+.13*ice;
     float glint=smoothstep(.73,.9,ice)*smoothstep(.49,.81,speck);
    `,ridge:`
     vec3 crag=strata(slopeP*.058,face);
     vec3 split=strata(slopeP*.195+vec3(.7,.2,.62),face);
     vec2 ridgeUV=slopeP.xz*.084+vec2(.7,.51)*slopeP.y*.092;
     float drift=texture2D(powderTex,ridgeUV).r;
     float grain=smoothstep(.31,.73,crag.r*.67+split.r*.33);
     float cap=smoothstep(.44,.77,face.y+.48*(grain-.47)+.15*drift+min(.18,slopeP.y*.0024));
     vec3 cliff=crag*crag*vec3(.72,.83,.94)*(.45+1.08*split);
     vec3 mantle=vec3(.63,.78,.94)*(.68+.52*drift+.11*grain);
     vec3 alpine=mix(cliff,mantle,cap);
     float cold=smoothstep(.12,.32,diffuseColor.b-diffuseColor.r)*(1.-smoothstep(.06,.45,diffuseColor.r));
     diffuseColor.rgb=mix(alpine,diffuseColor.rgb*(.53+split),cold*.94);
     float relief=.72*crag.r+.36*split.r+.13*drift;
     float glint=cap*.04;
    `,station:`
     vec2 uv=vec2(slopeP.x+slopeP.z,-slopeP.y);
     if(abs(face.y)>.66)uv=slopeP.xz;
     vec3 paint=texture2D(paintTex,uv*.21).rgb;
     float pit=texture2D(paintTex,uv*1.2).r;
     float dust=texture2D(powderTex,uv*.178).r;
     float bright=smoothstep(.64,.87,diffuseColor.b);
     float luminous=step(1.3,diffuseColor.r);
     float seam=1.-smoothstep(.02,.095,abs(fract(uv.y*.79+.07)-.5));
     float wet=clamp(1.-slopeP.y*.66+.85*(paint.r-.6),0.,1.);
     vec3 basePaint=diffuseColor.rgb*clamp(1.+3.8*(paint-.595)+1.9*(pit-.596),.39,1.48);
     basePaint*=1.-.12*seam*(1.-bright)-.25*wet;
     basePaint+=vec3(.14,.135,.12)*smoothstep(.635,.744,pit);
     float cap=clamp(bright*.48+smoothstep(.83,.97,face.y)*bright+.35*wet*smoothstep(.58,.88,dust),0.,1.);
     diffuseColor.rgb=mix(mix(basePaint,vec3(.62,.76,.91)*(.65+.54*dust),cap),diffuseColor.rgb,luminous);
     float relief=.19*pit+.24*paint.r+cap*.13*dust;
     float glint=.04*(1.-bright);
    `}[a==="horizon"?"ridge":a];c.fragmentShader=l+c.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
    vec3 face=normalize(slopeN);
    ${u}`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
    vec2 grad=vec2(dFdx(relief),dFdy(relief));
    normal=normalize(normal+vec3(clamp(grad*2.15,vec2(-.29),vec2(.29)),0.));`).replace("#include <opaque_fragment>",`
     vec3 viewRay=normalize(vViewPosition);
     float rim=pow(1.-abs(dot(normal,viewRay)),3.);
     outgoingLight+=vec3(.045,.072,.105)*rim*(.45+diffuseColor.rgb);
     outgoingLight+=vec3(.85,.92,1.)*glint*max(0.,normal.y+.15);
     outgoingLight*=vec3(.97,.99,1.018);
     #include <opaque_fragment>`),a==="horizon"&&(c.fragmentShader=c.fragmentShader.replace("#include <fog_fragment>",`
    #ifdef USE_FOG
     float h=smoothstep(5.,58.,slopeP.y);
     float a=1.-exp(-.68*fogDensity*fogDensity*vFogDepth*vFogDepth);
     gl_FragColor.rgb=mix(gl_FragColor.rgb,fogColor,a*(.86-.39*h));
    #endif`))}}return{metal:s,coat:r,dispose(){e.dispose(),s.dispose(),n.dispose()}}}function kd(i,e,t){i.customProgramCacheKey=()=>"whiteout-hardware16",i.onBeforeCompile=n=>{n.uniforms.weather={value:e},n.uniforms.snowWrap=t,n.vertexShader=`varying vec3 vLocal; varying vec3 vPartN;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
    vLocal=position;vPartN=normal;`),n.fragmentShader=`uniform sampler2D weather;uniform float snowWrap;varying vec3 vLocal;varying vec3 vPartN;
`+n.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
   vec2 surf=vec2(vLocal.x+vLocal.z,vLocal.y+.47*vLocal.x-.44*vLocal.z);
   float fleck=texture2D(weather,surf*3.2).r;
   float patina=texture2D(weather,surf*.84).r;
   float curve=1.-max(abs(vPartN.x),max(abs(vPartN.y),abs(vPartN.z)));
   float edge=smoothstep(.025,.24,curve);
   float nick=smoothstep(.615,.69,fleck+.32*(patina-.62));
   float led=step(1.28,diffuseColor.r);
   diffuseColor.rgb*=clamp(1.+5.9*(fleck-.595)+2.8*(patina-.596),.36,1.48);
   diffuseColor.rgb+=vec3(.26,.28,.3)*nick*(.49+edge*.81);
   if(snowWrap>0.){
    vec2 tile=floor(surf*88.)/88.;float m=sin(tile.x*37.+sin(tile.y*41.))+cos(tile.y*27.+cos(tile.x*45.));
    vec3 tint=m<-.91?vec3(.12,.17,.23):m<.26?vec3(.41,.52,.62):vec3(.84,.91,.96);
    diffuseColor.rgb=mix(diffuseColor.rgb,tint*(.43+.78*fleck),snowWrap*.89);
   }`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
   normal=normalize(normal+vec3(dFdx(fleck),dFdy(fleck),0.)*1.35);`).replace("#include <opaque_fragment>",`
   vec3 vv=normalize(vViewPosition);
   float rim=pow(1.-abs(dot(normal,vv)),3.4);
   vec3 R=reflect(-vv,normal);
   float response=pow(max(0.,dot(R,normalize(vec3(-.48,.81,.29)))),24.);
   outgoingLight+=vec3(.095,.132,.185)*(rim+.72*edge)*(.45+fleck);
   outgoingLight+=vec3(.38,.44,.53)*response*(.24+edge+.45*nick);
   outgoingLight+=led*vec3(.7,.34,.06);
   #include <opaque_fragment>`)}}function Gd(i,e,t){let n=[],s=[],r=[];for(let l=0;l<4;l++){let u=l*Math.PI/2,d=Math.cos(u),h=Math.sin(u),m=l%2?200:88,x=l%2?88:200,y=2*(m+89),f=Math.ceil(y/2.55),p=n.length/3,_=e*137+l*57;for(let w=0;w<=f;w++){let S=(w/f-.5)*y;for(let b=0;b<=12;b++){let v=b/12,g=S+_+3*v,M=Math.sin(1.81*g+v*17)+1.85*Math.sin(.68*g+v*7)+3.9*Math.cos(.29*g+v*5),E=52+17*Math.sin(.034*g+5)+13*Math.cos(.086*g)+7*Math.sin(.18*g),R=Math.sin(.08*g)*3.5+1.7*Math.sin(.29*g),I=x+7+v*53+R+v*(3*Math.cos(g*.1)+1.18*Math.sin(g*.27)),O=-6+Math.min(1,(y*.5-Math.abs(S))/33)*(Math.pow(v,1.27)*(E+7)+M*(.14+.76*v)+3.8*Math.sin(v*9+g*.11)*v);n.push(S*d+I*h,O,I*d-S*h),r.push(.33,.36,.405);let L=p+w*13+b;w&&b&&s.push(L-14,L-13,L,L-14,L,L-1)}}}let o=new zt;o.setAttribute("position",new rt(n,3)),o.setAttribute("color",new rt(r,3)),o.setIndex(s),o.computeVertexNormals();let a=new qn({vertexColors:!0,side:en});t(a,"horizon");let c=new At(o,a);c.receiveShadow=!0,i.add(c)}function Vd(i,e,t,n){let s=[],r=[],o=[],a=[],c=113,l=()=>(c=Math.imul(1664525,c)+1013904223>>>0)/4294967296;function u(h,m,x,y,f=!1){let p=l()*3.14159,_=y*(.195+.055*l()),w=m-.18,S=l()>.47?.5:0,b=(.77+l()*.21)*(t===1?.69:.98),v=f?2:3;for(let g=0;g<v;g++){let M=p+g*Math.PI/v,E=_*Math.cos(M),R=_*Math.sin(M),I=s.length/3;s.push(h-E,w,x-R,h+E,w,x+R,h+E,w+y,x+R,h-E,w+y,x-R);let N=S+.004,O=S+.496;r.push(N,0,O,0,O,1,N,1);for(let L of[.56,.56,1.23,1.23])o.push(.87*L*b,.96*L*b,1.1*L*b);a.push(I,I+1,I+2,I,I+2,I+3)}}function d(){let h=new zt;h.setAttribute("position",new rt(s,3)),h.setAttribute("uv",new rt(r,2)),h.setAttribute("color",new rt(o,3)),h.setIndex(a);let m=e.load("fir.webp",()=>{x.visible=!0,n()});m.colorSpace=Zt;let x=new At(h,new qt({map:m,alphaTest:.4,side:en,vertexColors:!0,alphaToCoverage:!0}));x.castShadow=!0,x.visible=!!m.image,i.add(x)}return{pine:u,finish:d}}function Kl(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new zt;c.morphTargetsRelative=a;let l=0;for(let u=0;u<i.length;++u){let d=i[u],h=0,m=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let x in d.attributes){if(!n.has(x))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+x+'" attribute exists among all geometries, or in none of them.'),null;r[x]===void 0&&(r[x]=[]),r[x].push(d.attributes[x]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let x in d.morphAttributes){if(!s.has(x))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[x].length!==i[0].morphAttributes[x].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+x+'" morph attribute.'),null;o[x]===void 0&&(o[x]=[]),o[x].push(d.morphAttributes[x]),m++}if(m!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let x;if(t)x=d.index.count;else if(d.attributes.position!==void 0)x=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,x,u),l+=x}}if(t){let u=0,d=[];for(let h=0;h<i.length;++h){let m=i[h].index;for(let x=0;x<m.count;++x)d.push(m.getX(x)+u);u+=i[h].attributes.position.count}c.setIndex(d)}for(let u in r){let d=Hd(r[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,d)}for(let u in o){let d=o[u][0].length;if(d!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let h=0;h<d;++h){let m=[];for(let y=0;y<o[u].length;++y)m.push(o[u][y][h]);let x=Hd(m);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(x)}}}return c}function Hd(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){let u=i[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let o=new e(r),a=new sn(o,t,n),c=0;for(let l=0;l<i.length;++l){let u=i[l];if(u.isInterleavedBufferAttribute){let d=c/t;for(let h=0,m=u.count;h<m;h++)for(let x=0;x<t;x++){let y=u.getComponent(h,x);a.setComponent(h+d,x,y)}}else o.set(u.array,c);c+=u.count*t}return s!==void 0&&(a.gpuType=s),a}function kh(i,e=1e-4){e=Math.max(e,Number.EPSILON);let t={},n=i.getIndex(),s=i.getAttribute("position"),r=n?n.count:s.count,o=0,a=Object.keys(i.attributes),c=[],l=new Map,u=[],d=["getX","getY","getZ","getW"],h=e*.5,m=Math.log10(1/e),x=Math.pow(10,m),y=h*x;for(let p=0;p<r;p++){let _=n?n.getX(p):p,w="";for(let S=0,b=a.length;S<b;S++){let v=a[S],g=i.getAttribute(v),M=g.itemSize;for(let E=0;E<M;E++)w+=`${Math.trunc(g[d[E]](_)*x+y)},`}w in t?u.push(t[w]):(c.push(_),t[w]=o,u.push(o),o++)}let f=i.clone();for(let p in i.attributes)f.setAttribute(p,Wd(i.attributes[p],c,l));for(let p in i.morphAttributes)f.morphAttributes[p]=i.morphAttributes[p].map(_=>Wd(_,c,l));return f.setIndex(u),f}function Wd(i,e,t=new Map){let n=i.isInterleavedBufferAttribute,s=n?i.data:i,r=n?s.stride:i.itemSize,o=n?t.get(s):void 0;if(o===void 0){let c=new s.array.constructor(e.length*r);for(let l=0;l<e.length;l++)for(let u=0;u<r;u++)c[l*r+u]=s.array[e[l]*r+u];o=n?new s.constructor(c,r,s.meshPerAttribute):new i.constructor(c,i.itemSize,i.normalized,i.meshPerAttribute),o.setUsage(s.usage),n&&t.set(s,o)}let a=n?new i.constructor(o,i.itemSize,i.offset,i.normalized):o;return a.name=i.name,n||(a.gpuType=i.gpuType),a}function Xd(i,e){let t=document.createElement("canvas");t.width=1024,t.height=512;let n=t.getContext("2d"),s=[],r=[],o=(l,u,d,h,m,x="#e3e9df")=>{n.fillStyle=x,n.font="900 "+h+"px Arial, sans-serif",n.fillText(l,u,d,m)},a=(l,...u)=>{n.fillStyle=l,n.fillRect(...u)};for(let l=0;l<2;l++){let u=l*160;a("#232f38",0,u,1024,160),a("#ec8534",810,u+6,207,148),o(["KESTREL","DRIFT","GHOST"][e],45,u+127,133,713),o("0"+(l+1),840,u+128,138,152,"#1a2930"),a("#839098",9,u+9,8,142),a("#d9e4e6",40,u+12,727,4)}a("#e3e4d8",0,327,426,178),o("N L X U   7 5 8 6 3 1",16,377,40,391,"#14232c");for(let l=19;l<410;l+=7)a("#282e32",l,393,2+Math.sin(l*.6)*1.9,66);o("MAX GROSS   32 500 KG",19,493,27,379,"#14232c"),o("NORTHLINE",452,433,103,556),o("A R C T I C    F R E I G H T",468,488,38,517);for(let l=0;l<1e4;l++)a(l%3?"#0f1f2740":"#cbc09c55",l*337.178%1024,l*1.173%512,1+l%6,1);function c(l,u,d,h,m,x,y,f,p,_){let w=new Un(m,x),S=w.attributes.uv;for(let b=0;b<S.count;b++)S.setXY(b,(y+S.getX(b)*p)/1024,1-(f+_*(1-S.getY(b)))/512);w.rotateY(h),w.translate(l,u,d),s.push(w)}return{beacon(l,u,d){r.push(l,u,d)},gate(l,u,d,h){c(l,u,d,h>0?0:Math.PI,8.13,1.26,3,h>0?4:164,1018,152)},cargo(l,u,d,h,m,x){for(let y of[-1,1]){let f=(p,_,w,S,...b)=>{let v=x+(y<0?Math.PI:0),g=Math.sin(v),M=Math.cos(v);c(l+M*p+g*(h+.13),_,u-g*p+M*(h+.13),v,w,S,...b)};f(-d*.61,m-.65,Math.min(1.04,d*.42),.43,4,332,416,169),d>2.6&&f(d*.21,1.34,Math.min(d,3.6),.99,449,334,572,167)}},finish(){let l=new us(t);l.colorSpace=Zt,l.anisotropy=4;let u=new At(Kl(s),new qn({map:l,alphaTest:.43}));u.receiveShadow=!0,i.add(u);let d=new zt;d.setAttribute("position",new rt(r,3));let h=new Vi(d,new mn({transparent:!0,blending:Gs,depthWrite:!1,vertexShader:`varying float gain;
     void main(){
      vec4 spot=modelViewMatrix*vec4(position,1.);
      gl_Position=projectionMatrix*spot;
      gl_PointSize=clamp(1380./max(1.,-spot.z),3.,146.);
      gain=1.-smoothstep(34.,124.,-spot.z);
     }`,fragmentShader:`varying float gain;
     void main(){
      vec2 v=gl_PointCoord-.5;
      float glow=pow(max(0.,1.-length(v)*2.),3.);
      float streak=max(0.,1.-abs(v.y)*47.)*max(0.,1.-abs(v.x)*2.);
      gl_FragColor=vec4(1.,.57,.16,gain*(.78*glow+.13*streak));
     }`}));i.add(h)}}}function qd(i){for(let[e,t]of[-77,-47,-9,0,9,47,77].entries())for(let n=-475;n<476;n++){let s=n*.42,r=e===3?1.1:2.35,o=c=>t+r*Math.sin(c*.077+e*4)+.67*Math.sin(c*.17),a=.68+.26*Math.cos(s*.34+e)+.15*Math.sin(n*45);i.save(),i.translate(o(s),s),i.rotate(-Math.atan(o(s+.5)-o(s-.5)));for(let c of[-1,1])i.save(),i.translate(.96*c,0),i.fillStyle="rgba(72,108,144,"+.15*a+")",i.fillRect(-.36,-.22,.72,.46),i.fillStyle="rgba(54,79,115,"+.34*a+")",i.rotate(c*.35),i.fillRect(-.23,-.095,.46,.19),i.restore();i.restore()}}var b_=`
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
}`,S_=`varying vec2 st;
void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,an=Math.random,ni=X;function Yd(i,e){let t=new Un,n=new Ns(Uint8Array.from({length:4096},()=>an()*256),64,64,kr);n.wrapS=n.wrapT=as,n.magFilter=n.minFilter=_n,n.needsUpdate=!0;let s=b=>(i.add(b),b.visible=!1,b),r=[],o=[],a=[],c=[],l=new _o(16744489,0,24,1.65);i.add(l);let u=0,d=new Qt,h=new ni(0,0,1),m=new je,x=s(new Us(new Qn,new qt,380)),y=s(new Us(t,new mn({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-1,vertexShader:"varying vec2 st;void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 st;
   void main(){
    vec2 p=st*2.-1.;float v=atan(p.y,p.x);
    float d=length(p)+.055*sin(v*17.)+.087*cos(7.*v);
    float edge=smoothstep(.37,.53,d);
    gl_FragColor=vec4(mix(vec3(.014,.019,.028),vec3(.56,.63,.7),edge),1.-smoothstep(.4,.93,d));
    #include <colorspace_fragment>
   }`}),80));x.frustumCulled=y.frustumCulled=!1;function f(b,v,g,M,E){let R=r.find(N=>!N.visible);if(!R&&r.length<76&&(R=s(new At(t,new mn({uniforms:{phase:{value:0},field:{value:n},seed:{value:0},heat:{value:0}},vertexShader:S_,fragmentShader:b_,transparent:!0,depthWrite:!1}))),r.push(R)),!R)return;let I=R.material.uniforms;I.heat.value=E,I.seed.value=an()*47,R.position.copy(b),Object.assign(R,{visible:!0,velocity:v,size:g,life:M,age:0,spin:an()*6})}function p(b,v,g,M,E,R,I){for(let N=0;N<g;N++){let O=new ni(an()-.5,an()-.4,an()-.5).normalize();O.dot(v)<0&&O.reflect(v),O.addScaledVector(v,.18).multiplyScalar(E*(.34+an()*.69)),a.length===x.instanceMatrix.count&&a.shift(),a.push({p:b.clone(),v:O,life:(.22+an()*.42)*(E>12?1.75:1),color:M[N%M.length],size:R*(.45+an()),hot:I})}}function _(b,v){if(b.k==="fire")for(let[O,L,H,B,U]of b.impacts||[]){if(b.i!==v&&["suit","vehicle"].includes(B))continue;let P=new ni;U&&P.setComponent(Math.abs(U)-1,Math.sign(U));let D=B==="snow"||B==="ice",J=B==="pine"||B==="lodge",te=["freight","door","rail","vehicle","crane","case"].includes(B),fe=new ni(O,L,H).addScaledVector(P,B==="freight"?.104:B==="snow"?.052:.03),De=b.gun===1?1.55:b.gun===3?.74:1;U&&!["pine","door"].includes(B)&&(c.length===80&&c.shift(),d.position.copy(fe),d.quaternion.setFromUnitVectors(h,P),d.rotateZ(an()*6),d.scale.setScalar(De*(D?.29:.21)),d.updateMatrix(),c.push({matrix:d.matrix.clone(),life:D?6:24}));let Q=D?[14874879,8826325,16777215]:J?[8934960,13804398,4731430]:te?[16757049,16740387,16775365]:B==="suit"?[16304539,5596538,13625851]:[11188167,5854552,15002354];p(fe,P,b.gun===3?5:te?17:11,Q,te?10:5,te?.022*De:.044*De,te),f(fe,P.clone().multiplyScalar(.56).add(new ni(.23,.61,0)),De*(D?1.3:.8),D?.61:.37,D?-1:0)}if(!["blast","burst","pulse"].includes(b.k))return;let g=b.k==="blast",M=b.k==="pulse"&&b.type!==4,E=g?1.48:M?.53:.91,R=new ni(b.x,b.y+.52,b.z);for(let O=0;O<(M?5:11);O++){let L=O*2.4,H=an()*1.55*E,B=new ni(Math.cos(L)*H,an()*1.7*E,Math.sin(L)*H);f(R.clone().addScaledVector(B,.52),B.add(new ni(.45,1.47,0)),E*(3+an()*4),M?.89:1.25+an()*1.1,M?-1:1)}let I=new ni;p(R,I,95,M?[13236991,5229300]:[16774565,16752676,16731919],20*E,.043,!0),p(R,I,34,[3490646,1778740,10001824],14*E,.13,!1);let N=o.find(O=>!O.visible);!N&&o.length<6&&(N=s(new At(new Os(.94,1,64),new qt({transparent:!0,side:en,depthWrite:!1,blending:Gs}))),o.push(N)),N&&(N.position.copy(R),N.rotation.x=-Math.PI/2,N.material.color.set(M?8977151:16763783),N.age=0,N.visible=!0,N.radius=E*8),l.position.copy(R),l.color.set(M?9038591:16746795),l.intensity=E*120,u=Math.max(u,.047*E*Math.max(0,1-e.position.distanceTo(R)/28))}let w=-1;function S(b,v){if(v.time-w>.14){w=v.time;for(let M of v.fires)if(v.time>=M.start)for(let E=-4;E<=4;E++){let R=M.x+3.75*E,I=M.z+(an()-.5)*5,N=ut(R,I,v.map);for(let L of v.ceilings)Math.abs(R-L.x)<L.w&&Math.abs(I-L.z)<L.d&&(N=Math.max(N,L.h));let O=new ni(R,N+.6,I);f(O,new ni(.5,4+an()*2,.18),5+an()*2,.79,1),p(O,new ni(0,1,0),2,[16759361,16730640],6,.034,!0)}}l.intensity*=Math.exp(-b*9),e.rotateX((an()-.5)*u),e.rotateZ((an()-.5)*u),u*=Math.exp(-b*7);for(let M of r)if(M.visible){let E=(M.age+=b)/M.life;if(E>=1){M.visible=!1;continue}M.material.uniforms.phase.value=E,M.position.addScaledVector(M.velocity,b),M.scale.setScalar(M.size*(.2+.53*(1-Math.exp(-E*10))+.44*E)),M.quaternion.copy(e.quaternion),M.rotateZ(M.spin+E*.55)}for(let M of o)if(M.visible){let E=(M.age+=b)/.49;M.scale.setScalar(M.radius*Math.sqrt(E)),M.visible=E<1,M.material.opacity=.69*(1-E)}let g=0;for(let M=a.length-1;M>=0;M--){let E=a[M];if((E.life-=b)<=0){a.splice(M,1);continue}E.v.y-=b*13,E.p.addScaledVector(E.v,b),E.v.multiplyScalar(Math.exp(-b*1.8));let R=E.size*Math.min(1,E.life*7);d.position.copy(E.p),d.quaternion.setFromUnitVectors(h,E.v.clone().normalize()),d.scale.set(R,R,E.hot?R*(1+E.v.length()*.72):R*1.55),d.updateMatrix(),x.setMatrixAt(g,d.matrix),x.setColorAt(g++,m.set(E.color))}x.visible=!!g,x.count=g,g&&(x.instanceMatrix.needsUpdate=x.instanceColor.needsUpdate=!0),g=0;for(let M=c.length-1;M>=0;M--)(c[M].life-=b)<=0?c.splice(M,1):y.setMatrixAt(g++,c[M].matrix);y.count=g,y.visible=!!g,y.instanceMatrix.needsUpdate=!0}return{event:_,draw:S,dispose(){n.dispose(),x.dispose(),y.dispose()}}}function Zd(i){let e=Array.from({length:6},Ou),t=new Qt,n=new je,s=new je(15017499),r=new je(16768323),o=new Us(new Un(.246,.49).rotateX(-Math.PI/2),new mn({depthWrite:!1,transparent:!0,vertexShader:`varying vec2 coords;varying vec3 tint;
   void main(){coords=uv;tint=instanceColor;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 coords;varying vec3 tint;
   void main(){
    vec2 p=coords*2.-1.;
    float sole=length(vec2(p.x,(p.y-.35)*1.56));
    float heel=length(vec2(p.x*1.29,(p.y+.63)*2.85));
    float edge=min(sole,heel);
    float tread=step(.23,fract((p.y-.23*abs(p.x))*4.));
    gl_FragColor=vec4(tint*(.52+.48*tread),(1.-smoothstep(.82,1.,edge))*tint.r);
    #include <colorspace_fragment>
   }`}),384);return o.frustumCulled=!1,o.visible=!1,i.add(o),{dispose(){o.dispose()},draw(a,c,l){let u=0;for(let d of a.players)if(d.i%2!==c.i%2)for(let h of e[d.i](a.time,c,d)){let m=(_,w)=>h.roof?h.y:ut(_,w,a.map),x=m(h.x,h.z),y=(m(h.x+.2,h.z)-m(h.x-.2,h.z))/.4,f=(m(h.x,h.z+.2)-m(h.x,h.z-.2))/.4;t.position.set(h.x,x+.068,h.z),t.quaternion.setFromUnitVectors(new X(0,1,0),new X(-y,1,-f).normalize()),t.rotateY(-h.yaw),t.updateMatrix();let p=Math.max(0,1-(a.time-h.at)/10);o.setMatrixAt(u,t.matrix),o.setColorAt(u++,n.copy(s).lerp(r,p*p).multiplyScalar(Math.min(1,p*3)))}o.visible=u>0,o.count=u,u&&(o.instanceMatrix.needsUpdate=o.instanceColor.needsUpdate=!0)}}}var qs=new Map,$l=new Map;function Ve(i,e=0,t=0,n=0){let s=new Fi;return i.add(s),s.position.set(e,t,n),s}function tn(i,e,t,n,s,r,o,a,c,l=0,u=0,d=0){$l.has(e)||$l.set(e,e==="edge"?new Uo(1,1,1,1,.095):e==="box"?new Qn:e==="orb"?new Ir(1,16,12):e==="puff"?new Rr(1,0):e==="ring"?new Pr(.54,.105,9,32):e==="cyl"?new Fs(1,1,1,16):new po(1,1,e==="peak"?5:12)),qs.has(t)||qs.set(t,t===tt?new qt({color:t}):new qn({color:t}));let h=new At($l.get(e),qs.get(t));return i.add(h),h.position.set(n,s,r),h.scale.set(o,a,c),h.rotation.set(l,u,d),h}var ce=(i,...e)=>tn(i,"edge",...e),Y=(i,...e)=>tn(i,"box",...e),yt=(i,...e)=>tn(i,"orb",...e),qe=(i,...e)=>tn(i,"cyl",...e),Fo=(i,...e)=>tn(i,"cone",...e),Ql=(i,...e)=>tn(i,"ring",...e);function Nt(i){let e=[],t=i.matrixWorld.clone();i.updateWorldMatrix(!0,!0),t.copy(i.matrixWorld).invert(),i.traverse(s=>{if(!s.isMesh)return;let r=s.geometry.index?s.geometry.toNonIndexed():s.geometry.clone();r.applyMatrix4(t.clone().multiply(s.matrixWorld)),r.deleteAttribute("uv");let o=new Float32Array(r.attributes.position.count*3),a=s.material.color.clone();s.material.isMeshBasicMaterial&&a.multiplyScalar(2.9);for(let c=0;c<o.length;c+=3)a.toArray(o,c);r.setAttribute("color",new sn(o,3)),e.push(r)}),i.clear();let n=new At(Kl(e),new qn({vertexColors:!0}));return n.castShadow=n.receiveShadow=!0,i.add(n),n}var tt=16760412,gn=14806522,Ee=5662069,bt=1251872,xe=2371645,Et=922910,Ys=2246234,st=15688994,Jt=12701146,xs=11962450,we=Math.PI;function dt(i,e,t,n,s,r=s){let o=new X(...t),a=new X(...n).sub(o),c=Y(i,e,...o.addScaledVector(a,.5).toArray(),s,a.length(),r);return c.quaternion.setFromUnitVectors(new X(0,1,0),a.normalize()),c}function w_(i,e){let t=91,n=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,s=Ve(e),r=Ve(e),o=Xd(e,i.map),a=new go,c=a.load("snow.webp");c.wrapS=c.wrapT=as,c.colorSpace=Zt,c.anisotropy=4;let l=Bd(a,c),u=l.coat,d=Vd(e,a,i.map,()=>{jl.shadowMap.needsUpdate=!0});Gd(e,i.map,u);let h=a.load("range.webp");h.wrapS=ls,h.repeat.set(2,1),h.colorSpace=Zt;let m=new At(new Ir(505,96,64),new qt({side:vn,map:h,color:[16775672,8492992,13952760][i.map],fog:!1})),x=m.geometry.attributes.uv;for(let b=0;b<x.count;b++){let v=x.getY(b)-.5;x.setY(b,.45+.55*Math.tanh(v*5.6))}m.rotation.y=.86,m.visible=!!h.image,e.add(m),m.userData.surfaces=l;let y=document.createElement("canvas");y.width=1024,y.height=2048;let f=y.getContext("2d");f.fillStyle="#fff",f.fillRect(0,0,1024,2048),f.translate(512,1024),f.scale(4,2048/448);for(let b=-88;b<88;b+=2)for(let v=-160;v<160;v+=2)In(b,v,i.map)<-.8&&(f.fillStyle="#98bfd3",f.fillRect(b,v,2.03,2.03));qd(f);for(let b of i.walls)if(!b.base)for(let v=0;v<7;v++){let g=v*.35;f.fillStyle="rgba(22,47,76,.115)",f.fillRect(b.x-b.w-g,b.z-b.d-g,2*(b.w+g),2*(b.d+g))}for(let b of i.caves){let v=f.createLinearGradient(b.x-6,b.z,b.x+6,b.z);v.addColorStop(0,"#235c82"),v.addColorStop(.5,"#6bb4c9"),v.addColorStop(1,"#22618a"),f.fillStyle=v,f.fillRect(b.x-10,b.z-b.d,20,b.d*2);for(let g=-1;g<=1;g+=2)f.fillStyle="#94dbea",f.fillRect(b.x-4,b.z+g*(b.d+1),8,.46)}let p=new Un(256,448,128,224),_=p.attributes.position;for(let b=0;b<_.count;b++)_.setZ(b,In(_.getX(b),-_.getY(b),i.map));p.computeVertexNormals();let w=new At(p,new qn({map:new us(y),color:14740983}));w.receiveShadow=!0,w.rotation.x=-we/2,e.add(w),w.material.map.colorSpace=Zt,w.material.map.anisotropy=4,u(w.material,"ground");for(let b of[1,-1]){let v=Ve(s,48*b,0,47*b);b<0&&(v.rotation.y=we),Y(v,Ee,0,2.49,-5,10,5,10),Y(v,Ee,0,2.32,9,10,.36,Math.hypot(18,5),Math.atan(5/18));for(let g=0;g<18;g++){Y(v,xe,0,5.02-g*5/18,g,9.9,.058,.14,.27);for(let M of[-1,1])Y(v,g%3?Jt:st,M*4.3,5.05-g*5/18,g,.38,.03,.87,.27)}}for(let b=0;b<4;b++){let v=Ve(s);v.rotation.y=b*we/2;let g=b%2?200:88,M=b%2?88:200;for(let E=-g;E<g;E+=8){let R=b%2?In(M,-E,i.map):0;Y(v,Ee,E,R+1,M+.5,.23,3.3,.23),Y(v,st,E,R+2.3,M+.5,.29,.4,.29);for(let I of[.5,1.7])dt(v,Ee,[E,R+I,M+.5],[E+8,I+(b%2?In(M,-E-8,i.map):0),M+.5],.09);for(let I=0;I<(i.map===2?5:3);I++){let N=E+n()*8,O=M+2+n()*9,L=Math.cos(v.rotation.y),H=Math.sin(v.rotation.y),B=L*N+H*O,U=L*O-H*N;d.pine(B,In(B,U,i.map),U,6+n()*(i.map===2?15:11),!0)}}}if(i.hold)for(let b=0;b<64;b++){let v=Ve(s);v.rotation.y=2*we*b/64,Y(v,tt,0,.082,Ln.r,1.07,.14,.29),b%8===0&&(qe(v,xe,0,.76,Ln.r,.105,1.54,.105),qe(v,tt,0,1.32,Ln.r,.133,.67,.133))}function S(b,v,g,M){let E=Ve(b,v,2.24,g);E.rotation.y=M,Y(E,xe,0,0,0,1.13,1.39,.074);for(let R of[-1,1]){Y(E,tt,R*.536,0,.052,.055,1.39,.04);for(let I of[-.2,.25])dt(E,7471079,[R*.353,I-.14,.064],[0,I+.15,.064],.135,.065)}}for(let b of i.roofs){let v=Ve(s,b.x,0,b.z);if(b.j<0&&(v.rotation.y=we),b.crane){for(let g of[-1,1]){for(let M of[-1,1]){Y(v,st,.64*M,7.46,g*3.83,.15,14.92,.16);for(let E of[1.1,5.4,9.6,13.77])Y(v,xe,.64*M,E,g*2.83,.13,.14,2);Y(v,tt,.63*M,2.4,g*3.94,.12,1,.09)}S(v,0,g*3.98,g<0?we:0);for(let M=.25;M<14.45;M+=.4)Y(v,Jt,0,M,g*3.85,1.24,.09,.15);Y(v,st,0,13.82,3.68*g,7.36,.24,.1),Y(v,st,3.68*g,13.82,0,.1,.24,7.36);for(let M=-3;M<=3;M+=1.5)Y(v,tt,M,13.82,3.75*g,.7,.13,.08),Y(v,tt,3.75*g,13.82,M,.08,.13,.7)}continue}if(b.tower){for(let g of[-1,1]){for(let M of[-1,1]){Y(v,st,7.48*g,7.64,.6*M,.16,15.28,.14),Y(v,Ee,6*g,7,4*M,.84,14,.84);for(let E=1;E<14;E+=4)Y(v,st,6*g,E,4*M,.9,.39,.9)}S(v,7.68*g,0,g*we/2);for(let M=.23;M<14.9;M+=.39)Y(v,Jt,g*7.52,M,0,.17,.087,1.24);for(let M of[6.4,13.7]){Y(v,xe,0,M,4*g,12.75,.43,.74),Y(v,Ee,6*g,M,0,.66,.46,8.4);for(let E of[-1,1])dt(v,Ee,[-6*E,M-6,4*g],[6*E,M,4*g],.22),dt(v,Ee,[6*g,M-6,-4*E],[6*g,M,4*E],.22)}Y(v,st,0,14.1,5.31*g,14.6,.29,.1);for(let M=-5;M<=5;M+=2)Y(v,tt,M,14.1,5.38*g,.85,.13,.12)}qe(v,xe,3.7,18,2,.075,5.8,.075),yt(v,tt,3.7,20.95,2,.18,.21,.18),Y(v,st,2.83,20.3,2,1.76,.85,.08),Y(v,Jt,2.83,20.3,2,.3,.85,.1);continue}for(let g of[-1,1]){Y(v,st,-7.49,2.68,g*.63,.14,5.34,.14);for(let M of[1,3.6])Y(v,xe,-7.23,M,g*.63,.51,.15,.15);Y(v,Ee,g*6.9,2.17,5.31,.25,4.4,.24),Y(v,tt,g*5.45,4.12,5.38,1.95,.18,.18),Y(v,st,g*4,5.16,-5.12,5.45,.18,.05)}S(v,-7.66,0,-we/2);for(let g=.24;g<4.75;g+=.39)Y(v,Jt,-7.52,g,0,.15,.082,1.28);for(let g of[[1,5],[6.65,1]]){let M=Ve(v,g[0],0,g[1]);g[0]>3&&(M.rotation.y=we/2);for(let E of[-1,1]){Y(M,xe,2.11*E,1.55,0,.25,3.1,.84);for(let R=0;R<6;R++)Y(M,st,2.11*E,.26+R*.47,0,.26,.2,.85,0,0,-.34)}Y(M,xe,0,3.21,0,4.62,.41,1);for(let E of[-1,1])Y(M,tt,0,3.24,.51*E,2.9,.107,.07)}}for(let b of i.solid){if(["door","cliff","spire","vault"].includes(b.k))continue;let{k:v,x:g,z:M,w:E,d:R,h:I,base:N}=b;if(v==="pine"){d.pine(g,In(g,M,i.map),M,8.5+n()*3);continue}let O=Ve(s,g,N,M);I-=N,E<R&&(O.rotation.y=we/2,[E,R]=[R,E]);let L=["lab","lodge","radar","shed"].includes(v),H=L?[9872817,4544880,6636601][i.map]:v==="freight"?[10963763,2775408,5333093,8806977][Math.floor(n()*4)]:v==="crane"?14710816:v==="case"?5067852:8622235;if(v==="rock"){let B=new Uo(2,2,2,3,.57),U=B.attributes.position;for(let D=0;D<U.count;D++){let J=U.getX(D),te=U.getY(D),fe=U.getZ(D),De=.99+.047*Math.sin(6*J+5*fe+M)*Math.cos(6*te+g)-.08*te;U.setXYZ(D,J*De,Math.min(1,te+.087*Math.sin(4*J+3*te+M)*Math.cos(4*fe+g)),fe*De)}B.deleteAttribute("uv"),B.deleteAttribute("normal");let P=tn(r,"puff",Ee,g,N+I*.32,M,b.w,I*.68,b.d);P.geometry=kh(B),P.geometry.computeVertexNormals();for(let D=0;D<3;D++)tn(r,"orb",Ee,g+Math.cos(2.1*D+g)*b.w*.79,N+I*.1,M+Math.sin(2.1*D+g)*b.d*.79,b.w*.32,I*(.22+.06*D),b.d*.29);continue}if(v==="freight"&&o.cargo(g,M,E,R,I,O.rotation.y),Y(O,H,0,I/2,0,E*2,I,R*2),Y(O,gn,0,I+.035,0,E*2+.07,.09,R*2+.07),!((v==="rail"||v==="barrier"||v==="roof")&&(Y(O,v==="barrier"?st:xe,0,I-.19,0,E*2+.05,.15,R*2+.06),v==="rail"))){if(v==="crane"&&(Y(O,H,0,I-1,-9,2,1.2,26),Y(O,xe,0,I-.8,-18,1,1.6,2),Y(O,bt,0,I-3.5,-18,.07,5,.07),Y(O,st,0,I-6,-18,1,.6,1),Y(O,Ee,0,I+1,0,3,2,4),dt(O,Ee,[0,I+2,0],[0,I,-20],.11)),v==="lab"||v==="shed"){let B=Ve(O,-E*.54,I,-R*.47);for(let U of[-1,1]){dt(B,Ee,[U*.97,0,0],[U*.32,8,0],.106);for(let P=0;P<4;P++)dt(B,Ee,[U*(.97-.163*P),2*P,0],[-U*(.81-.163*P),2*P+2,0],.064)}Y(B,bt,0,7.15,0,1.73,.12,.12),Y(B,tt,0,8.24,0,.19,.19,.19),dt(B,Ee,[0,0,0],[0,10,0],.07),o.beacon(...B.localToWorld(new X(0,8.24,0)).toArray())}if(v==="radar"){qe(O,xe,0,I+.66,0,3.75,1.32,3.75),tn(O,"puff",gn,0,I+3,0,5.7,5.7,5.7).geometry=T_;for(let B=0;B<10;B++)Y(O,B%2?tt:Ee,Math.cos(B*we/5)*3.78,I+.85,Math.sin(B*we/5)*3.78,.25,.25,.25)}if(L)if(Y(O,xe,0,I-.25,0,E*2+.36,.4,R*2+.36),v==="lodge"){for(let B of[-1,1])for(let U=0;U<12;U++)Y(O,H,B*(E-.04),I+U*.18,0,.13,.19,2*R*(1-U/12));for(let B of[-1,1])Y(O,gn,0,I+1.05,B*R*.52,2*E+1,.33,R*1.25,B*Math.atan(2.3/R));Y(O,bt,E*.5,I+.9,1,.9,3.6,.86)}else{Y(O,Ee,E*.42,I+.71,0,3,1.4,2.7),Y(O,gn,E*.42,I+1.44,0,3.15,.13,2.88);for(let B=0;B<6;B++)Y(O,xe,E*.42,I+.3+B*.15,1.37,2.61,.077,.04);Y(O,Ee,-E+.8,I+3,0,.14,6,.14);for(let B=0;B<4;B++)Y(O,B===3?tt:Ee,-E+.8,I+4.4+B*.5,0,B===3?.28:1.5,.16,.16)}for(let B of[-1,1]){let U=Ve(O,0,0,R*B);if(B===-1&&(U.rotation.y=we),L){for(let P=-E+.2;P<E;P+=.57)Y(U,H,P,I/2,.024,.058,I,.064);Y(U,xe,0,.4,.06,E*2,.8,.14),Y(U,v==="lodge"?3288619:st,0,I-1,.056,E*2,.48,.14);for(let P=-E+.7;P<E-1.6;P+=2.35){Y(U,xe,P+1,I-2.1,.105,2.21,1.33,.14);for(let D of[-1,1])Y(U,n()<.19?tt:Ys,P+1+.51*D,I-2.1,.186,.925,1.09,.04);Y(U,gn,P+1,I-2.78,.19,2.26,.1,.25)}Y(U,Ee,0,1.5,.2,2,3,.23),Y(U,bt,0,1.41,.32,1.69,2.79,.12),Y(U,tt,0,2.97,.39,1.48,.117,.19),o.beacon(...U.localToWorld(new X(0,2.97,.5)).toArray()),Y(U,xs,.5,1.2,.38,.29,.07,.15)}if(v==="freight"||v==="case"){for(let P=-E+.25;P<E;P+=.4)Y(U,new je(H).multiplyScalar(.72).getHex(),P,I/2,.035,.19,I-.24,.087);for(let P of[-1,1])Y(U,xe,P*(E-.12),I*.5,.066,.18,I,.16),Y(U,v==="case"?xs:Jt,P*(E-.32),I-.4,.108,.24,.39,.04),Y(O,xe,E*B,I*.5,P*R*.53,.08,I,.11);for(let P=0;P<=I;P+=2.7)Y(U,xe,0,P,.05,E*2,.14,.14);if(v==="freight"){for(let P of[-1,1]){Y(U,Ee,P*(E-.28),I*.5,.14,.07,I-.06,.08);for(let D of[.43,1.98])Y(U,xe,P*(E-.27),D,.18,.24,.14,.12);Y(U,xs,P*(E-.27),.9,.2,.1,.28,.08)}continue}Y(U,Jt,-E*.55,I-.7,.11,1,.62,.05);for(let P=0;P<4;P++)Y(U,xe,-E*.55,I-.52-.1*P,.14,.8-P%2*.25,.045,.03)}if(v==="lintel"&&E>9&&Math.abs(M)===163){for(let P of[.13,I-.17])Y(U,xe,0,P,.12,2*E,.28,.33),Y(U,Ee,0,P,.31,2*E,.066,.09);for(let P of[-1,1]){for(let D=0;D<4;D++){let J=4.25+D*1.9;Y(U,xe,P*J,I*.5,.12,.2,I,.27),dt(U,Ee,[P*J,D%2?.26:I-.26,.14],[P*(J+1.9),D%2?I-.26:.26,.14],.21,.21)}Y(U,xe,P*11.7,I*.5,.16,.57,I,.3);for(let D=0;D<5;D++)Y(U,D%2?Et:st,P*11.7,.54+D*.43,.325,.57,.28,.04,0,0,-P*.33);Y(U,bt,P*4.33,I-.69,.29,.77,.54,.36),Y(U,tt,P*4.33,I-.71,.49,.57,.28,.05);for(let D=0;D<4;D++)Y(U,Et,P*4.33-.24+D*.16,I-.71,.53,.028,.34,.03);Y(U,st,P*4.34,.84,.268,.18,.8,.09)}Y(U,xe,0,I*.5,.105,8.24,1.47,.24),o.gate(g,N+I*.5,M+B*(R+.25),B);for(let P of[-1,1])o.beacon(g+4.33*P,N+I-.71,M+B*(R+.57));continue}if(v==="wall"||v==="lintel"){for(let P=-E+.25;P<E;P+=2.1)Y(U,Ee,P,I*.5,.03,.16,I,.07);Y(U,st,0,I-.52,.05,2*E,.25,.08)}}}}for(let b of i.pads)if(b.type==="tank"){let v=Ve(s,b.x,.015,b.z);Y(v,Ee,0,0,0,5.8,.05,7.5);for(let g of[-1,1])for(let M=-3;M<=3;M++)Y(v,tt,g*2.53,.04,M,.56,.05,.48,0,-g*.3)}for(let b of i.pads)if(b.type==="heli"){let v=Ve(s,b.x,.01,b.z);qe(v,Ee,0,0,0,5.2,.04,5.2);for(let g of[-1,1])Y(v,Jt,g,.032,0,.48,.02,3.7);Y(v,Jt,0,.032,0,2,.02,.43);for(let g=0;g<32;g++){let M=g*we/16;Y(v,g%4?Jt:st,4.6*Math.sin(M),.032,4.6*Math.cos(M),.89,.03,.26,0,M)}}O_(e,s,i,u),u(Nt(s).material),d.finish(),o.finish(),r.children.length&&u(Nt(r).material,"ridge");for(let b of[-1,1]){let v=document.createElement("canvas");v.width=512,v.height=160;let g=v.getContext("2d");g.fillStyle="#18242f",g.fillRect(0,0,512,160),g.fillStyle="#e8edef",g.font="bold 92px Arial",g.fillText(["KST","DRF","GHP"][i.map]+"    "+(b>0?"01":"02"),25,103),g.fillStyle="#e17834";for(let E=0;E<10;E++)g.fillRect(24+47*E,124,33,11);let M=new At(new Un(3.34,1.04),new qn({map:new us(v)}));e.add(M),M.rotation.y=b===1?0:we,M.position.set(3*b,1.59,56.64*b)}return m}var T_=new Rr(1,3);function A_(i){let e=Ve(i),t=Ve(e),n=5465695,s=11846338;ce(t,xe,0,.8,0,3.52,1.14,5.45),ce(t,n,0,1.26,0,3.85,.56,5.64),ce(t,s,0,1.36,-2.77,3.68,.26,.94,-.42),ce(t,Ee,0,.97,-2.91,2.46,.35,.25);for(let a of[-1,1]){ce(t,bt,1.59*a,.57,0,.94,1.03,5.43);for(let c=-3;c<=3;c++)qe(t,Ee,2.056*a,.57,c*.737,.378,.086,.378,0,0,we/2),qe(t,xe,2.111*a,.57,c*.737,.184,.06,.184,0,0,we/2);for(let c=0;c<17;c++)ce(t,Et,1.64*a,.082,(c-8)*.33,.99,.14,.26);for(let c=-2;c<=2;c++)ce(t,c===0?s:n,2.07*a,1.22,c*1.05,.19,.74,1),ce(t,xe,2.17*a,1.3,c*1.05,.045,.073,.82);ce(t,tt,1.52*a,1.36,-3.03,.33,.17,.1),ce(t,st,1.44*a,1.26,2.85,.39,.135,.081)}for(let a=0;a<10;a++)ce(t,bt,0,1.56,1.24+a*.14,2.1,.05,.07);Nt(t);let r=Ve(e,0,1.52,0);e.turret=r,qe(r,xe,0,.12,0,1.49,.28,1.55),ce(r,n,0,.59,.19,2.67,.87,2.82),ce(r,s,0,1.02,.19,2.64,.11,2.79);for(let a of[-1,1])ce(r,Ee,a*1.32,.57,0,.34,.79,2.6,0,a*.11,a*.23),ce(r,s,a*.77,.68,-1.25,1.16,.65,.43,-.28,-a*.22),ce(r,st,a*1.51,.58,.52,.088,.48,.33),qe(r,Et,a*.67,1.21,1.15,.023,1.97,.023);qe(r,xe,.46,1.13,.49,.56,.16,.56),ce(r,Ys,-.51,1.23,-.49,.77,.32,.43),Nt(r);let o=Ve(r,0,.61,-1.26);e.gun=o,qe(o,xe,0,0,-1.72,.165,3.94,.165,we/2);for(let a of[.2,.81,2.86,3.56])qe(o,a===2.86?st:Ee,0,0,-a,.217,.24,.217,we/2);return qe(o,Et,0,0,-3.7,.119,.024,.119,we/2),Nt(o),e}function E_(i){let e=Ve(i),t=Ve(e),n=8778700;Y(t,Et,0,.56,-.82,3.4,.43,.24),Y(t,xe,0,.39,-.738,2.75,.087,.12),Y(t,bt,0,-.5,-.82,3.6,.47,.22),Y(t,Ee,0,-.293,-.73,2.5,.07,.17),Y(t,xe,0,-.351,-.673,1.96,.105,.18,-.26);for(let r of[-1,1]){Y(t,xe,.97*r,0,-.79,.44,1.1,.19,0,.22*r,-.15*r),dt(t,Ee,[r*.69,.38,-.75],[r*.815,-.31,-.75],.061,.075);for(let o=-4;o<=4;o++)qe(t,Ee,o*.16,.374,-.661,.015,.034,.015,we/2);Y(t,Et,r*.414,-.337,-.577,.335,.184,.036,-.21),Y(t,Ys,r*.414,-.329,-.549,.286,.14,.024,-.21);for(let o=0;o<10;o++)Y(t,o>7?tt:n,r*(.3+o*.026),-.3,-.534,.018,.037,.01);for(let o=0;o<3;o++)Y(t,Ee,r*.394,-.338-o*.013,-.521,.19-.031*o,.006,.008),Y(t,st,r*(.196+o*.027),-.329,-.54,.018,.034,.013);for(let o=0;o<7;o++)Y(t,Et,r*(.56+o*.019),-.317,-.542,.012,.079,.054,-.23);for(let o=0;o<3;o++)qe(t,o===2?st:Ee,r*(.072+o*.052),-.305,-.56,.018,.061,.018,we/2);for(let o=0;o<8;o++)Y(t,o%3?xe:tt,r*(.29+o*.035),.339,-.69,.024,.012,.01)}Y(t,Et,0,.347,-.655,.36,.095,.077);for(let r=-5;r<=5;r++)Y(t,r===0?tt:n,.022*r,.331,-.611,.006,r%2?.013:.024,.005);Nt(t);let s=Ve(e,0,-.33,0);e.barrel=s,qe(s,Ee,0,0,-1.83,.104,1.7,.104,we/2);for(let r of[-1.15,-1.71,-2.12,-2.54])qe(s,r===-2.12?st:xe,0,0,r,.118,.087,.118,we/2);return Nt(s),e}function C_(i){let e=Ve(i),t=Ve(e),n=Ve(e,0,1.49,-1.17),s=[],r=16052956;yt(t,r,0,1.07,0,.64,.74,1.4),yt(t,r,0,1.39,-.78,.6,.61,.82),yt(t,gn,0,1.12,1.28,.21,.23,.18),yt(n,r,0,0,-.22,.47,.47,.56),yt(n,14868172,0,-.09,-.66,.31,.25,.34),yt(n,Et,0,-.04,-.94,.17,.11,.1);for(let o of[-1,1]){yt(n,r,o*.35,.35,-.14,.14,.15,.1),yt(n,xe,o*.35,.35,-.2,.071,.08,.048),yt(n,Et,o*.24,.09,-.68,.06,.054,.052);for(let a of[-1,1]){let c=Ve(e,.39*o,.94,.85*a);yt(c,r,0,-.31,0,.26,.62,.32),yt(c,gn,0,-.8,-.085,.25,.15,.37),Nt(c),s.push({leg:c,phase:o*a})}}return Nt(t),Nt(n),o=>{if(e.visible=!!o,!o)return;let a=Math.sin(o.walk);e.position.set(o.x,o.y+.04*Math.abs(a),o.z),e.rotation.y=-o.yaw,n.rotation.x=o.swipe?.43*Math.sin(o.swipe*5):.08*a,t.rotation.x=o.swipe?.16:0;for(let{leg:c,phase:l}of s)c.rotation.x=a*.55*l}}function $d(i,e){let t=jd(i),n=Ve(t),s=Ve(t,0,4.65,0),r=e?4781020:16738358;for(let a of[-1,1])Y(n,r,a*.329,1.31,0,.11,.14,.31);ce(n,r,0,1.26,.402,.42,.096,.036),Nt(n);for(let a=-3;a<=3;a++){let c=a*.46,l=1.47-.33*c*c;yt(s,a===0||Math.abs(a)===3?r:6387590,c,l,0,.44,.49,1.72,0,0,-c*.52);for(let u of[-1,1])dt(s,Jt,[c,l-.07,1.27*u],[Math.sign(c)*.23,-3.29,.16*u],.021)}Nt(s),t.chute=s;let o=tn(t,"puff",r,0,2.35,0,.15,.18,.15);return o.material=new qt({color:r}),t.flag=o,t}function R_(i){let e=Array.from({length:6},(t,n)=>$d(i,n<3));return(t,n)=>{for(let s of e)s.visible=!1;for(let s of t.squad){let r=e[(Ze(s.i,n)?0:3)+s.slot];r.visible=!0,r.position.set(s.x,s.y,s.z),r.rotation.y=-s.yaw,r.chute.visible=s.air,r.chute.rotation.z=.088*Math.sin(t.time*2.3+s.slot),r.flag.visible=Ze(s.i,n)&&!s.air,r.chest.rotation.x=s.hit*1.6;for(let o of[-1,1])r[o].rotation.x=s.air?.22+o*.2:o*.52*Math.sin(s.walk)}}}function I_(i,e){if(e==="tank")return A_(i);let t=Ve(i),n=Ve(t),s=e==="heli";if(s){yt(n,xe,0,1.62,-.34,1.39,1.31,2.48),yt(n,Ys,0,1.87,-1.06,1.34,1.08,1.87),ce(n,xe,0,1.38,.24,2.72,1.63,2.37),ce(n,Ee,0,1.27,-1.96,2,.31,1.53,.08),dt(n,xe,[0,1.57,-2.93],[0,2.87,-1.86],.13),dt(n,xe,[0,1.66,1],[0,2.46,6.65],.47,.52),dt(n,xe,[0,2.17,6.06],[0,3.94,6.92],.23,.57),ce(n,st,0,3.76,6.84,.25,.24,.59),ce(n,Ee,0,2.54,5.76,3,.12,.48);for(let r of[-1,1]){ce(n,Ee,1.38*r,1.42,.18,.078,1.52,1.72),ce(n,Et,1.419*r,1.916,.14,.054,.794,1.62);for(let o of[-1,1])ce(n,Ys,1.45*r,1.92,.14+o*.39,.052,.676,.718);ce(n,bt,r*1.438,1.48,.734,.044,.067,.27);for(let o=0;o<8;o++)Y(n,Ee,r*1.177,2.71,.33+.105*o,.05,.442,.046,.27);ce(n,tt,r*1.46,1.03,-.51,.04,.1,.21),ce(n,st,r*1.437,1.07,.22,.04,.069,1.14),dt(n,Ee,[1.57*r,.39,-.89],[1.57*r,.39,.98],.078),dt(n,xe,[1.42*r,1.34,-1.24],[r,2.84,-.83],.15),ce(n,st,1.38*r,1.24,.14,.035,.23,2.52),qe(n,bt,r*.75,2.7,.93,.42,2.5,.42,we/2),qe(n,Ee,r*.75,2.7,2.04,.43,.13,.43,we/2);for(let o of[-1.13,1.13])dt(n,Ee,[1.5*r,.21,o],[.85*r,.94,o],.13);dt(n,xe,[r*1.55,.13,-2],[r*1.55,.13,2.2],.16),dt(n,xe,[r*1.55,.13,-2],[r*1.55,.43,-2.56],.16),ce(n,tt,r*.7,1.1,-2.46,.4,.15,.13)}qe(n,Ee,0,3.16,0,.18,1.1,.18)}else{ce(n,Et,0,.31,.58,.71,.54,1.65);for(let r=0;r<13;r++)ce(n,xe,0,.29,r*.126-.1,.78,.57,.06);ce(n,bt,0,.73,.64,.75,.32,1.4),ce(n,xe,0,.63,-.51,1.26,.52,1.48,.18),ce(n,st,0,.87,-.57,1.17,.33,1.23,.28),ce(n,Ys,0,1.19,-.52,.96,.59,.08,.61),ce(n,xe,0,1.23,-.04,1.14,.09,.1),ce(n,bt,0,1.03,-.04,.14,.46,.17);for(let r of[-1,1])ce(n,xe,r*.74,.09,-.77,.23,.12,1.59),ce(n,xe,r*.74,.19,-1.76,.23,.12,.52,.45),ce(n,tt,r*.31,.72,-1.26,.38,.21,.06,.2),dt(n,Ee,[r*.74,.15,-.7],[r*.35,.63,-.5],.16),dt(n,st,[r*.74,.15,-1.2],[r*.52,.76,-.61],.07),ce(n,Ee,r*.53,.48,.56,.32,.09,1.34);ce(n,xe,0,.61,1.38,.79,.24,.12),ce(n,14693650,0,.69,1.446,.54,.087,.042),ce(n,3160123,0,.938,.312,.611,.22,.945,.1),ce(n,bt,0,1.071,-.445,.82,.14,.336,.28),ce(n,Ee,0,1.294,-.445,.85,.044,.09,.54);for(let r of[-1,1]){dt(n,xe,[.48*r,.92,-.684],[.44*r,1.41,-.327],.06),ce(n,Et,r*.56,1.212,-.02,.304,.108,.123),ce(n,st,r*.625,.723,-.458,.094,.42,.87,.29,0,-r*.25);for(let o=0;o<4;o++)Y(n,bt,r*.671,.73,-.8+.12*o,.052,.24,.065,.54);for(let o=0;o<3;o++)qe(n,Ee,.39*r,.28,.16+o*.49,.202,.055,.202,0,0,we/2),qe(n,xe,.425*r,.28,.16+o*.49,.122,.05,.122,0,0,we/2);dt(n,Ee,[r*.36,.49,1.41],[r*.31,.99,1.114],.063),ce(n,xe,r*.33,.949,.955,.067,.084,.392,.15)}ce(n,bt,0,.976,1.115,.706,.063,.09)}if(Nt(n),s){t.rotor=Ve(t,0,3.72,0),t.tail=Ve(t,.24,3,6.68);for(let r=0;r<2;r++)ce(t.rotor,Et,0,0,0,12,.07,.25,0,r*we/2),ce(t.tail,Ee,0,0,0,.07,2,.13,r*we/2)}return t}function jd(i){let e=Ve(i),t=Ve(e);ce(t,6055269,0,1.12,0,.59,.72,.41),ce(t,xe,0,1.13,.27,.55,.62,.25),ce(t,Jt,0,1.36,0,.61,.23,.45),ce(t,4871514,0,1.026,.41,.48,.262,.11),ce(t,bt,0,1.119,.463,.47,.034,.02);for(let n=0;n<3;n++)Y(t,xe,0,.95+.048*n,.47,.434,.022,.027);qe(t,5464426,0,1.404,.297,.092,.59,.092,0,0,we/2),ce(t,xe,-.253,1.24,.222,.15,.313,.182),dt(t,Et,[-.261,1.36,.25],[-.316,1.91,.305],.017),qe(t,bt,0,1.718,0,.26,.041,.287);for(let n of[-1,1])Y(t,Et,.168*n,1.402,.29,.053,.206,.19),Y(t,Ee,.168*n,1.418,.388,.044,.074,.015),ce(t,bt,.218*n,1.62,.021,.098,.198,.168),ce(t,Ee,.235*n,1.626,.022,.092,.14,.13),dt(t,xe,[.19*n,1.47,.08],[.21*n,1.01,-.208],.078),ce(t,3687496,.32*n,1.365,-.041,.221,.22,.311);for(let n=-1;n<=1;n++)ce(t,xe,n*.158,1,-.22,.14,.26,.14);yt(t,bt,0,1.6,-.03,.213,.265,.24),yt(t,Ee,0,1.74,0,.258,.189,.284),ce(t,st,0,1.64,-.238,.356,.101,.054),ce(t,xe,0,1.86,-.23,.24,.13,.15);for(let n of[-1,1]){dt(t,Ee,[.31*n,1.38,0],[.37*n,1.1,-.29],.22),dt(t,Jt,[.37*n,1.1,-.29],[.12,1.37,-.6+n*.18],.17),ce(t,bt,.31*n,.81,0,.18,.18,.32);let s=Ve(e,n*.16,.84,0);e[n]=s,ce(s,Ee,0,-.237,0,.266,.402,.295,-.054),ce(s,4740705,0,-.535,0,.224,.332,.247,.046),ce(s,xe,0,-.6,0,.237,.059,.26),ce(s,3424329,.119*n,-.294,.019,.097,.235,.236),Y(s,bt,.128*n,-.242,.024,.108,.048,.242),ce(s,bt,0,-.669,0,.252,.146,.277),Y(s,3161417,0,-.825,-.069,.282,.047,.41),ce(s,xe,0,-.43,-.126,.25,.23,.14),ce(s,bt,0,-.753,-.066,.28,.2,.41),Nt(s)}return ce(t,Et,.12,1.39,-.54,.135,.19,.92),ce(t,xe,.12,1.32,-1,.08,.08,.43),Nt(t),e.chest=t,t.children[0].position.y=-.84,t.position.y=.84,e}function Gh(i,e){let t=Ve(i);dt(t,8952229,[e*.39,-.385,.63],[e*.049,-.065,.07],.165,.185),dt(t,4543330,[e*.26,-.26,.386],[e*.195,-.212,.31],.182,.198),dt(t,xe,[e*.118,-.128,.208],[e*.037,-.047,.051],.173,.18),dt(t,Ee,[e*.112,-.12,.196],[e*.087,-.099,.156],.18,.188),dt(t,st,[e*.064,-.078,.115],[e*.059,-.074,.104],.178,.182),yt(t,3160899,0,0,0,.091,.083,.121),ce(t,Et,.074*e,.013,.004,.03,.082,.134,-.06,.1*e,-.24*e);for(let n=0;n<4;n++)yt(t,bt,.008*e,.045,.057-n*.038,.074,.052,.023),yt(t,4740448,.057*e,.072,.057-n*.038,.025,.023,.018);return yt(t,2173235,-e*.047,.049,.069,.045,.04,.081,-.46,.32*e),Nt(t),t}function Jd(i,e){Nt(i);let t=i.mag=Ve(i);if(e===5||e===3){let s=e===5?.088:.029;qe(t,e===5?Ee:10041122,0,0,0,s,.24,s,we/2),qe(t,xs,0,0,.104,s*1.06,.035,s*1.06,we/2)}else{ce(t,bt,0,0,0,.092,.265,.144);for(let s=-1;s<=1;s++)ce(t,xe,0,0,s*.038,.097,.21,.021);ce(t,Ee,0,-.122,0,.102,.022,.154),ce(t,xs,0,.126,0,.075,.036,.13)}Nt(t),i.palm=Gh(i,-1),Gh(i,1).position.set(.059,-.133,-.116);let n=i.frost=Ve(i,0,e===5?.087:.078,0);for(let s=0;s<28;s++){let r=s/28*(e===1?.95:e===2?.52:.77);r>.145&&r<.37||tn(n,"puff",gn,.023*Math.sin(s*13),.002,-r,.027,.007+.012*(s%5)/5,.031)}if(Nt(n),i.powder=0,e!==5){let s=e===1,r=new At(s?new Cr(.072,48):new Un(.107,.081),new mn({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;void main(){
    float sky=smoothstep(.34,.67,v.y+.12*v.x);
    float reflection=pow(max(0.,1.-abs(v.y-.9+.38*v.x)*5.),2.);
    float edge=smoothstep(.29,.58,length(v-.5));
    vec3 tint=mix(vec3(.065,.18,.24),vec3(.29,.63,.79),sky);
    gl_FragColor=vec4(tint+reflection*vec3(.44,.31,.15),.19+.23*sky+.33*edge+.19*reflection);
   }`}));r.position.set(0,s?.181:.177,s?.089:-.242),i.add(r)}return i}function P_(i,e,t,n,s){let r=t.reload?Ye(1-t.reload/Bn[e].load,0,1):0,o=ii(r/.24)*(1-ii((r-.76)/.24)),a=Math.pow(Math.max(0,Math.sin(we*(r-.24)/.52)),2),c=e===5||e===3;i.mag.visible=!c||o>.04,i.mag.position.set(-.12*a,c?-.148-.32*a:-.135-.36*a,e===5?-.89-.25*a:-.312+.1*a),i.mag.rotation.set(c?-.16*a:-.19-.23*a,0,-.3*a),i.palm.position.set(-.094-.12*a,(e===5?-.169:-.105)-o*.086-.36*a,-.52+o*(e===5?-.37:.208)+.1*a),i.palm.rotation.set(.4*a,.1*o,-.28*o),i.powder=Ye(i.powder+n*(t.shot?-1.95:t.reload?-.44:s?-.12:.067),0,1),i.frost.scale.y=i.powder,i.frost.visible=i.powder>.04}function L_(i){let e=Ve(i);for(let t of[-1,1]){dt(e,xe,[t*.28,-.46,-.45],[t*.31,.19,-.51],.042,.024);for(let s=-1;s<2;s++)dt(e,Jt,[t*.31,.19,-.51],[t*(.56+s*.18),.94,-.66],.006);Y(e,st,t*.31,.18,-.51,.056,.053,.042),Y(e,Ee,t*.29,-.14,-.45,.061,.035,.042);let n=Gh(e,t);n.position.set(t*.334,-.034,-.474),n.rotation.x=1.1,n.scale.setScalar(.72)}return e}function D_(i,e,t){let n=Ve(i),s=Ve(i),r=new Nn(288,96),o=new dn(36,3,.1,460),a=new At(new Un(.26,.087),new qt({map:r.texture}));a.geometry.scale(-1,1,1),a.material.side=en,n.add(a),Y(n,Et,0,0,-.009,.276,.101,.014),Y(n,Ee,0,.055,-.022,.055,.022,.04),Y(n,4384473,.105,-.047,.001,.025,.003,.002),s.scale.set(1.52,.59,1),Y(s,Et,0,0,-.008,.176,.071,.013);let c=[0,1].map(u=>{for(let d=0;d<=12;d++)Y(s,Ee,-.072+d*.012,.027-u*.028,0,.0015,.005,.001);return Y(s,u?6943944:tt,0,.012-u*.028,.001,.14,.012,.003)}),l=0;return{draw(u,d,h,m){if(n.visible=s.visible=!!d,!d){l=0;return}n.position.set(Math.min(.44,m*.45-.16),.259,-.74),s.position.set(n.position.x,.184,-.74),c.forEach((x,y)=>{x.scale.x=.144*Ye(y?u.hp/u.max:Math.abs(u.speed)/(u.type==="tank"?13:u.type==="heli"?26:32),0,1),x.position.x=-.072+x.scale.x/2}),l-=h,!(l>0||!e.setRenderTarget)&&(l=.1,o.position.set(u.x,u.y+(u.type==="tank"?2.24:1.55),u.z),o.rotation.set(u.type==="heli"?-.36:-.09,we-u.yaw,0,"YXZ"),e.setRenderTarget(r),e.clear(),e.render(t,o),e.setRenderTarget(null))},dispose(){r.dispose()}}}function N_(i,e){let t=Ve(i),n=e===1,s=e===2,r=e===3,o=n?8681576:s?Ee:r?8210481:4608347;if(e===5){qe(t,4744049,0,-.045,-.31,.124,.98,.124,we/2);for(let c=0;c<10;c++)qe(t,c===3||c===8?st:xe,0,-.045,.13-c*.096,.131,c===0||c===9?.108:.022,.131,we/2);for(let c of[-1,1])ce(t,Et,.133*c,-.052,-.43,.019,.084,.41),ce(t,Ee,.101*c,.11,-.31,.032,.149,.114),ce(t,tt,.101*c,.12,-.25,.01,.055,.012);return ce(t,bt,0,.193,-.31,.234,.027,.114),ce(t,xe,0,.071,-.31,.212,.04,.17),ce(t,tt,0,.12,-.31,.012,.012,.012),Jd(t,e)}let a=n?1.02:s?.57:.84;ce(t,Et,0,-.04,-.25,.128,.14,.6),ce(t,o,0,.016,-.23,.132,.089,.53),ce(t,o,0,0,-.5-(a-.5)/2,.104,.119,a-.5),qe(t,Ee,0,.007,-a,.031,.34,.031,we/2),qe(t,Et,0,.007,-a-.19,.049,.182,.049,we/2),r&&qe(t,xe,0,-.052,-a,.032,.28,.032,we/2);for(let c=0;c<Math.floor(a*31);c++)ce(t,c%5===0?Ee:bt,0,.068,-c*.031,.078,.022,.019),c>14&&ce(t,Et,0,.018,-c*.031,.11,.029,.016);for(let c of[-1,1]){ce(t,Ee,c*.068,-.023,-.187,.018,.013,.28),ce(t,bt,c*.068,.021,-.27,.008,.046,.14);for(let l=0;l<4;l++)qe(t,Et,c*.071,-.044,-l*.129,.009,.004,.009,0,0,we/2);ce(t,st,.068*c,.024,-.076,.009,.017,.062)}ce(t,Et,0,.108,-.248,.127,.06,.182);for(let c of[-1,1]){ce(t,xe,c*.068,.022,-.109,.024,.061,.163);for(let l=0;l<5;l++)Y(t,8557474,c*.081,.032,-.075-l*.014,.004,.023,.006,-.26);for(let l of[-.048,-.154,-.211,-.318])qe(t,9016470,.082*c,.006,l,.009,.009,.009,0,0,we/2),qe(t,Et,.088*c,.006,l,.005,.004,.005,0,0,we/2)}qe(t,Ee,-.072,.108,-.23,.033,.024,.033,0,0,we/2),qe(t,Et,-.089,.108,-.23,.029,.018,.029,0,0,we/2),qe(t,Ee,-.1,.108,-.23,.02,.006,.02,0,0,we/2);for(let c=0;c<16;c++)Y(t,xe,-.086,.108+.032*Math.cos(c*we/8),-.23+.032*Math.sin(c*we/8),.024,.006,.006,c*we/8);if(Y(t,bt,-.104,.108,-.23,.005,.034,.005,.63),n){qe(t,bt,0,.181,-.258,.072,.536,.072,we/2);for(let c of[0,-.48])qe(t,xe,0,.181,c,.096,.137,.096,we/2);qe(t,Et,0,.181,.071,.084,.01,.084,we/2),qe(t,1323850,0,.181,.078,.071,.006,.071,we/2),qe(t,2444904,0,.181,.082,.059,.004,.059,we/2),qe(t,1386808,0,.181,.085,.055,.004,.055,we/2);for(let c=0;c<24;c++)Y(t,Ee,.097*Math.sin(c*we/12),.181+.097*Math.cos(c*we/12),.039,.009,.006,.047,0,0,-c*we/12);qe(t,bt,0,.26,-.233,.054,.096,.054);for(let c=0;c<6;c++)qe(t,Ee,0,.181,-c*.015,.098,.004,.098,we/2);qe(t,xs,0,.181,-.4,.079,.016,.079,we/2)}else{for(let c of[-1,1])ce(t,bt,c*.06,.17,-.238,.018,.114,.069,0,0,c*.12);ce(t,Et,0,.225,-.238,.129,.018,.069),ce(t,14034197,0,.174,-.228,.006,.006,.005),ce(t,Ee,0,.109,-.155,.121,.058,.014),ce(t,bt,0,.109,-.147,.11,.051,.009);for(let c of[-1,1]){ce(t,xe,c*.023,.111,-.141,.038,.03,.007),Y(t,Jt,c*.023,.111,-.136,.018,.003,.002),c>0&&Y(t,Jt,c*.023,.111,-.136,.003,.018,.002);for(let l of[.096,.124,.212]){let u=l>.2?.055:.048;qe(t,Ee,c*u,l,l>.2?-.202:-.141,.004,.006,.004,we/2),Y(t,Et,c*u,l,l>.2?-.198:-.137,.005,.001,.001,0,0,.5)}ce(t,4213073,c*.059,.177,-.209,.016,.086,.021,0,0,c*.12),dt(t,xe,[c*.044,.221,-.238],[c*.056,.205,-.238],.012,.068)}ce(t,xe,0,.222,-.204,.094,.014,.012);for(let c=0;c<4;c++)Y(t,c===3?xe:5236931,-.012+c*.008,.131,-.14,.006,.003,.002);ce(t,xe,0,.09,-a+.019,.061,.072,.042)}return Jd(t,e)}function Kd(i,e){let t=Ve(i);for(let n of[-1,1])e?dt(t,xe,[n*.54,-.45,-.78],[n*.75,.57,-.82],.078):dt(t,bt,[0,-.37,-.74],[n*.5,-.31,-.66],.053),Y(t,e?xe:st,.32*n,-.48,-.8,.48,.15,.28,0,0,n*.14);Y(t,xe,0,-.462,-.781,.384,.284,.22,-.42),Y(t,Ys,0,-.438,-.67,.294,.182,.033,-.42);for(let n=0;n<11;n++)Y(t,n<8?7728332:tt,-.12+n*.024,-.391,-.668,.017,.014,.015);return Nt(t),t}var jl;function Qd(i,e){let t=navigator.maxTouchPoints>0;jl||(jl=new Yl({canvas:i,antialias:!t,alpha:!1,powerPreference:"high-performance"}));let n=jl,s=new Ar,r=new dn(70,1,.046,540),o=new Ar,a=new dn(64,1,.02,5);n.autoClear=!1,n.shadowMap.enabled=!0,n.shadowMap.type=Bs,n.shadowMap.autoUpdate=!1,n.shadowMap.needsUpdate=!0;let c=[13031140,8690872,13622502][e.map];s.background=new je(c),s.fog=new oo(c,[.0061,.0071,.007][e.map]);let l=new zs([16769719,16761749,16771283][e.map],[3.02,2.36,2.03][e.map]);l.position.set(-169,[155,108,190][e.map],-118),l.castShadow=!0,Object.assign(l.shadow.camera,{left:-224,right:224,bottom:-224,top:224,near:1,far:540}),l.shadow.camera.updateProjectionMatrix(),l.shadow.bias=-18e-5,l.shadow.normalBias=.068,l.shadow.radius=2.25,l.shadow.mapSize.set(2048,2048),s.add(l,new Nr([11852031,8434431,13689855][e.map],9807804,1.42));let u=new zs(16770761,2.7);u.position.set(-3,5,-3);let d=new zs(9227007,1.87);d.position.set(3,1,-3),o.add(u,d,new Nr(13361919,9742524,1.15));let h=w_(e,s),m=e.players.map((F,$)=>$d(s,$%2===0)),x=C_(s),y=e.vehicles.map(F=>I_(s,F.type)),f=[0,1,2,3,5].map(F=>Object.assign(N_(o,F),{slot:F})),p=[Kd(o,!1),Kd(o,!0),E_(o)],_=R_(s),w=lu(),S=D_(o,n,s),b=L_(o),v=jd(s);v.chest.visible=!1;let g=0,M={value:0},E={value:0},R=e.players.map(()=>{let F=tn(s,"puff",7403486,0,0,0,.19,.23,.19);return F.material=new qt({color:7403486}),F});for(let F of[...m,...y,...f,...p])F.traverse($=>{$.isMesh&&($.castShadow=!1,$.material.vertexColors&&kd($.material,h.userData.surfaces.metal,F.slot===1?M:E))});let I=F_(e,s,m,y),N=new qt({color:1056305,transparent:!0,opacity:.68,depthWrite:!1});N.defines={USE_UV:""},N.onBeforeCompile=F=>{F.fragmentShader=F.fragmentShader.replace("#include <opaque_fragment>",`diffuseColor.a*=1.-smoothstep(.14,.5,length(vUv-.5));
 #include <opaque_fragment>`)};let O=[m[0],...y].map((F,$)=>{let he=new At(new Cr(1,20),N);return s.add(he),he.rotation.x=-we/2,he.scale.set($?F.turret?2.25:F.tail?1.86:.96:.69,$?F.turret?3.21:F.tail?2.88:1.57:.61,1),he.scale.multiplyScalar(1.32),he}),L=e.med.map(F=>{let $=Ve(s,F.x,.29+F.y,F.z);Y($,2447447,0,0,0,1.1,.58,.71);for(let he of[-1,1])Y($,Jt,0,0,he*.37,.39,.12,.04),Y($,Jt,0,0,he*.37,.12,.39,.04);return Y($,5766618,0,.34,0,1.12,.08,.73),Nt($),$}),H=new qt({color:16732430,fog:!1}),B=new qt({color:16772454,fog:!1}),U=Array.from({length:e.players.length*4},()=>{let F=Ve(s),$=Ve(F),he=Ve(F);Y($,xe,0,0,0,.43,.22,.26);for(let ue of[-.13,.13])Y($,xs,ue,0,0,.048,.241,.28);Y($,Ee,0,.122,0,.19,.048,.13),yt(he,4346433,0,0,0,.132,.152,.132),qe(he,st,0,.055,0,.132,.042,.132),Y(he,Ee,.035,.14,0,.16,.063,.074),Ql(he,xs,-.065,.165,0,.072,.072,.072),Nt($),Nt(he);let Le=yt(F,tt,0,.16,0,.05,.048,.05);return{m:F,pack:$,frag:he,led:Le}}),P=Array.from({length:e.players.length*4},()=>{let F=Ve(s);return qe(F,xe,0,.083,0,.33,.166,.33),qe(F,tt,0,.161,0,.09,.03,.09),F}),D=new zt,J=Float32Array.from({length:2700},()=>Math.random()*56-28);D.setAttribute("position",new sn(J,3));let te=new Vi(D,new hs({size:.059,transparent:!0,opacity:.76,depthWrite:!1}));s.add(te);let fe=tn(o,"puff",tt,0,0,0,.1,.13,.16),De=z_(s),Q=Yd(s,r),ve=Zd(s),Pe=[],Be=0,ge=Math.min(devicePixelRatio,t?1.15:1.55),Je=0;function Pt(){n.setPixelRatio(Math.min(ge,Math.sqrt(215e4/(innerWidth*innerHeight)))),n.setSize(innerWidth,innerHeight,!1),r.aspect=a.aspect=innerWidth/innerHeight,a.updateProjectionMatrix(),r.updateProjectionMatrix()}Pt(),addEventListener("resize",Pt);function He(F,$){if(Q.event(F,$),F.k==="blink")for(let he=0;he<=14;he++){let Le=he/14;De.spray(F.x+(F.X-F.x)*Le,F.y+(F.Y-F.y)*Le+.72,F.z+(F.Z-F.z)*Le,he===0||he===14?36:5,3.2,4)}if(["ice","hit","slain","burst","blast"].includes(F.k)){let he=F.k==="blast"||F.k==="burst",Le=he||F.k==="slain";(F.k!=="hit"||F.i!==$)&&De.spray(F.x,F.y,F.z,Le?30:9,he?11:Le?6:3,he?1:F.k==="hit"?2:0)}if(F.k==="trooper"&&De.spray(F.x,F.y,F.z,12,3,2),F.k==="fire"||F.k==="squadFire"){let he=new X(F.x,F.y,F.z),Le=new X(F.X,F.Y,F.Z);if(F.i===$&&F.k==="fire"){let Mt=new X(.19,-.19,-.95).applyQuaternion(r.quaternion);he.add(Mt)}let ue=dt(s,tt,he.toArray(),Le.toArray(),.016);Pe.push({m:ue,t:.061,first:!0})}}function _t(F,$,he,Le){let ue=F.players[$],Mt=Sn(F,ue),Ke=ir(ue),ct=(he.zoom??ue.aim)&&!ue.climb&&!ue.reload&&!ue.dead&&F.time>=0,Bt=ue.shot*8;if(s.fog.density=ue.ir?.002:ct&&Ke===1?.0035:[.005,.006,.006][F.map],++Be%100===0){let A=performance.now();Je&&A-Je>2650&&ge>.8&&(ge=Math.max(.79,ge-.2),Pt()),Je=A}r.fov+=((ct?Bn[Ke].zoom:ue.tank?64:70)-r.fov)*Math.min(1,Le*20),r.updateProjectionMatrix();let xn=A=>A.dead?2.8-A.dead+(F.ending||0):0,On=xn(ue),W=ii((On-.09)/.78),Cn=ue.dead?0:Math.sin(we*ue.hit/.28);r.position.set(ue.x,ue.y+((ue.dead?1.55:pt(ue)-ue.y)+.017*Math.sin(ue.walk))*(1-W)+.38*W,ue.z),r.rotation.set((ue.dead?ue.pitch:he.pitch)*(1-W)+Bt*(ue.tank?.048:.015)+Cn*.032+W*.14,-(ue.dead?ue.yaw:he.yaw),-.76*W+.023*Cn,"YXZ");let Ct=Math.max(0,-F.time*10),St=Ct>0,Te=er(ue);r.position.x=Te.x,r.position.z=Te.z,r.position.y+=Ct,r.rotation.z-=.18*(ue.lean||0),St&&(r.rotation.x-=.51*ii(Ct/7),r.rotation.z=.045*Math.sin(F.time*3));let kt=r.position.clone(),Ge=ue.air?15:ue.tank?11.9:ue.ride>=0?7.7:5.9,We=!!he.third&&!ct&&!ue.dead&&w(r,he.yaw,r.rotation.x,Ge,Ge*.275,Ge*.265,(A,T,G)=>{if(Math.abs(A)>kn||Math.abs(G)>200||T<ut(A,G,F.map)+.19)return!1;let oe=A-kt.x,ie=T-kt.y,ae=G-kt.z,de=Math.hypot(oe,ie,ae);return ji(F,kt.x,kt.y,kt.z,oe/de,ie/de,ae/de,de,.21)>=de},Le,Math.max(8,Math.min(55,le(ue,Mt))));b.visible=St&&!We,b.rotation.z=.042*Math.sin(F.time*3),v.visible=!We&&!ue.dead&&ue.ride<0&&!ue.prone&&!ue.climb&&r.rotation.x<-.5,v.position.set(ue.x,ue.y+Ct,ue.z),v.rotation.y=-he.yaw,v.scale.y=ue.low?.46:1;for(let A of[-1,1])v[A].rotation.x=St?.48+A*.12:A*Math.sin(ue.walk)*.39+.08;ve.draw(F,ue,Mt),M.value=ue.blend||0,Q.draw(Le,F),_(F,$),h.visible=!!h.material.map.image,h.position.copy(r.position),De.draw(F,Le),x(F.bear);for(let A of F.players){let T=m[A.i],G=R[A.i];if(G.visible=A.i!==$&&!A.dead&&!A.off&&Ze($,A.i),G.position.set(A.x,Ct+pt(A)+(A.ride>=0?2:.86),A.z),T.flag.visible=!1,T.chute.visible=St,T.chute.rotation.z=.08*Math.sin(F.time*3+A.i),A.i===$&&!We||A.off){T.visible=!1;continue}let oe=xn(A),ie=ii(oe/.34),ae=ii((oe-.21)/.58),de=ii((oe-.82)/.31),ne=A.dead?0:Math.sin(A.hit/.28*we),se=A.life%2?-1:1;T.visible=!A.tank&&!A.air&&(!A.dead||!A.fellFromAir&&oe<2.29),T.position.set(A.x,A.y+Ct+(A.ride>=0?.39:0)+.29*ae+.12*Math.sin(we*de),A.z),T.rotation.set(1.43*ae-.13*Math.sin(we*de),-A.yaw,se*(.16*ae+.09*ne),"YXZ"),T.scale.setScalar(1-ii((oe-1.77)/.52)),T.scale.y*=A.low?.52:A.ride>=0?.73:1-.33*ie*(1-ae),T.chest.rotation.set(.27*ne-.34*(ie-ae)+.14*ae,se*.165*ne,se*(.22*ie+.11*ne));for(let me of[-1,1])T[me].rotation.x=me*Math.sin(A.walk)*.42*(1-ie)+ie*(.69-.67*ae+me*.13);if(!A.dead){let me=A.i===$?he.yaw:A.yaw;if(T.rotation.y=-me,T.chest.rotation.z-=(A.lean||0)*.58,A.prone){T.rotation.x=-we/2,T.position.set(A.x-1.43*Math.sin(me),A.y+.305,A.z+1.43*Math.cos(me)),T.chest.rotation.x=.086;for(let z of[-1,1])T[z].rotation.x=.048*z*Math.sin(A.walk)}else if(A.ride<0&&(T.chest.rotation.x+=A.pitch*.38+A.shot*.46,St))for(let z of[-1,1])T[z].rotation.x=.52+z*.12}oe>.71&&T.landed!==A.life&&!A.fellFromAir&&(T.landed=A.life,De.spray(A.x,A.y+.24,A.z,20,3.4,0))}y.forEach((A,T)=>{let G=F.vehicles[T];A.visible=!G.respawn&&(We||G.driver!==$),A.position.set(G.x,G.y,G.z),A.rotation.y=-G.yaw,A.turret&&(A.turret.rotation.y=G.driver>=0?G.yaw-F.players[G.driver].yaw:0,A.gun.rotation.x=G.driver>=0?Ye(F.players[G.driver].pitch,-.38,.78):0),A.rotor&&(A.rotor.rotation.y+=Le*(G.driver<0?.16:21),A.tail.rotation.x+=Le*27)}),O.forEach((A,T)=>{let G=T?y[T-1]:m[Mt.i];A.visible=G.visible,A.position.set(G.position.x,(T?ut(G.position.x,G.position.z,F.map):Mt.y)+.044,G.position.z),A.rotation.z=G.rotation.y}),(I(F,ue,Mt,Le)||Mt===ue)&&(O[0].visible=!1);for(let A=0;A<L.length;A++)L[A].visible=!F.med[A].cool;U.forEach(({m:A,pack:T,frag:G,led:oe},ie)=>{let ae=F.bombs[ie];if(A.visible=!!ae,!ae)return;T.visible=ae.sticky,G.visible=!ae.sticky,A.position.set(ae.x,ae.y,ae.z);let de=F.vehicles[ae.mount];A.rotation.set(de?we/2:ae.rest?0:F.time*9,de?-de.yaw+Math.atan2(ae.u,ae.w):0,0,"YXZ"),oe.scale.setScalar(.049+.019*Math.cos(F.time*19)),oe.material=ue.ir?B:qs.get(tt)}),P.forEach((A,T)=>{let G=F.traps[T];if(A.visible=!!G,G){let oe=F.doors[G.door];A.position.set(G.x,G.y,G.z),A.scale.set(oe&&oe.w<1?1.4:1,1,oe&&oe.d<1?1.4:1),A.children[0].material=ue.ir?H:qs.get(xe),A.children[1].material=ue.ir?B:qs.get(G.i===$?tt:st)}}),te.position.copy(r.position);for(let A=0;A<J.length;A+=3)J[A]+=Le*.89,J[A+1]-=Le*2.2,J[A]>28&&(J[A]=-28),J[A+1]<-28&&(J[A+1]=28);if(D.attributes.position.needsUpdate=!0,Pe=Pe.filter(A=>A.first?(A.first=!1,!0):(A.t-=Le)>0?!0:(s.remove(A.m),!1)),p[0].visible=ue.ride>=0&&!ue.air&&!ue.tank&&!ct,p[1].visible=ue.air&&!ct,p[2].visible=ue.tank,p[2].barrel.visible=!ct,p[2].barrel.position.z=Bt*.23,p[2].position.y=Bt*.016+Math.sin(F.time*18)*(F.vehicles[ue.ride]?.speed||0)*23e-5,We||St)for(let A of p)A.visible=!1;g+=(Math.min(1,Math.hypot(he.s||0,he.m||0))*(he.run?1.75:1)-g)*Math.min(1,Le*10),f.forEach(A=>{let T=A.slot;if(A.visible=!We&&!St&&T===Ke&&!ue.dead&&!ue.climb&&!(ct&&T===1),!A.visible)return;let G=Math.sin(we*ue.reload/Bn[Ke].load);A.position.set(ct?0:.273+.012*Math.sin(ue.walk/2),ct?T===5?-.12:-.174:(T===1||T===5?-.344:-.301)+.009*Math.sin(ue.walk)-.25*G,(ct?-.33:T===1?-.52:-.411)+.049*Bt),A.rotation.set((ct?0:.056)+Bt*.088-G*.26,ct?0:.141+.24*G,(ct?0:.028)-G*.93),P_(A,Ke,ue,Le,Dn(F,ue)),ct||(A.position.y+=.005*Math.sin(F.time*2.55)+.014*g*Math.sin(ue.walk*2)+.31*G-.21*ii((-he.pitch-.58)/.64),A.position.x+=.027*g*Math.cos(ue.walk)-.18*G,A.rotation.z+=.032*g*Math.cos(ue.walk)+.16*(ue.lean||0))}),fe.visible=!We&&!St&&Bt>.59&&!ct&&!ue.tank&&!ue.air&&!ue.dead,fe.visible&&(fe.position.set(.113,-.236,-1.47),fe.rotation.z=Math.random()*we),!zn(F,ue)&&(S.draw(F.vehicles[ue.ride],ue.ride>=0&&!ct&&!We,Le,r.aspect),n.clear(),n.render(s,r),n.clearDepth(),n.render(o,a))}return{event:He,draw:_t,dispose(){removeEventListener("resize",Pt),l.shadow.dispose(),S.dispose(),Q.dispose(),ve.dispose(),H.dispose(),B.dispose();for(let F of[s,o])F.traverse($=>{$.geometry&&![...$l.values()].includes($.geometry)&&$.geometry.dispose(),$.material&&($.material.map?.dispose(),$.material.dispose())});h.userData.surfaces.dispose(),qs.clear(),n.renderLists.dispose()}}}function U_(i){let e=Ve(i),t=Ve(e);yt(t,gn,0,1.96,0,.98,1.12,.72),yt(t,10206933,0,1.92,-.24,.76,.86,.57),yt(t,gn,0,2.84,-.23,.74,.74,.66),yt(t,2639713,0,2.88,-.71,.53,.42,.28),yt(t,xe,0,2.66,-.85,.37,.23,.16);for(let n of[-1,1]){yt(t,tt,n*.227,2.97,-.957,.116,.054,.049,0,0,n*.28),Fo(t,Jt,n*.68,3.41,-.1,.18,.78,.18,0,0,-n*.54),Fo(t,gn,n*.198,2.69,-1,.076,.21,.071,we),yt(t,gn,n*.222,3.12,-.91,.292,.078,.106,0,0,n*.22);let s=Ve(e,n*.85,2.41,-.07),r=Ve(e,n*.45,1.13,0);yt(s,gn,.18*n,-.33,0,.47,.72,.47,0,0,n*.34),yt(s,gn,.29*n,-.98,-.21,.45,.59,.47,.3),yt(s,4350329,.28*n,-1.4,-.36,.32,.32,.37);for(let o=0;o<4;o++)tn(s,"peak",gn,n*.56,-.41-o*.24,-.1,.19,.52,.26,0,0,we+n*.36);yt(r,Jt,0,-.38,0,.36,.7,.38),yt(r,4809337,0,-.92,-.14,.4,.24,.53),Nt(r),Nt(s),e["arm"+n]=s,e["leg"+n]=r}return Nt(t),e}function F_(i,e,t,n){let s=i.doors.map(x=>{let y=Ve(e,x.x,0,x.z);x.d>x.w&&(y.rotation.y=we/2),Y(y,2704216,0,1.5,0,4,3,.46);for(let f of[-1,1]){for(let p=0;p<10;p++)Y(y,Ee,0,.14+.29*p,f*.24,3.92,.21,.06);Y(y,st,0,1.53,f*.28,3.97,.46,.09);for(let p=-1;p<=1;p++)Y(y,Jt,p*.54,1.54,f*.34,.21,.45,.05,0,0,-.36);Y(y,xe,1.36*f,1.52,f*.34,.44,.76,.09),Y(y,tt,1.36*f,1.68,f*.41,.29,.21,.07)}return Nt(y).castShadow=!1,y}),r=i.caves[1];for(let x of[-1,1]){let y=Ve(e,r.x,4.98,r.z+x*(r.d+.3));Y(y,xe,0,0,0,2.44,1.71,.26);for(let f of[-1,1])Y(y,tt,f*.27,.28,0,.14,.8,.34,0,0,-f*.76),Fo(y,gn,f*.9,.47,0,.19,1.42,.21,0,0,-f*.32);Y(y,tt,0,-.35,0,.14,.77,.34),Nt(y)}let o=U_(e),a=Ve(e);qe(a,16760631,0,0,0,.29,.28,.29,0,0,we/2),Y(a,16762188,0,.11,-.41,.26,.18,.53),Y(a,xe,0,.21,-.32,.16,.02,.16),Ql(a,tt,0,0,.34,.27,.27,.27,0,we/2);let c=Ql(a,tt,0,0,0,1.24,1.24,.38,we/2),l=new qt({color:16733975,fog:!1}),u=new qt({color:12972285,transparent:!0,opacity:.115,depthWrite:!1}),d=new qt({transparent:!0,opacity:.31,depthWrite:!1});d.onBeforeCompile=x=>{x.vertexShader=`varying vec3 panel;
`+x.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
panel=position;`),x.fragmentShader=`varying vec3 panel;
`+x.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
   vec2 p=floor((panel.xy+panel.z*vec2(.57,.72))*23.)*.72;
   float m=sin(p.x+sin(p.y*1.7))+cos(p.y+cos(p.x*2.));
   diffuseColor.rgb=m<-.93?vec3(.16,.24,.32):m<.36?vec3(.47,.61,.71):vec3(.85,.93,.99);`)};let h=qe(e,st,0,0,0,.044,5.35,.044);function m(x,y){x.special!==y&&(x.special=y,x.traverse(f=>{f.isMesh&&(f.normalMat??(f.normalMat=f.material),f.material=y||f.normalMat)}))}return(x,y,f,p)=>{let _=x.whistle;if(a.visible=_.owner===-1,a.visible&&(a.position.set(_.x,_.y+1.22+.13*Math.sin(x.time*3),_.z),a.rotation.y=x.time*1.8,c.rotation.x=we/2+.3*Math.sin(x.time*3)),s.forEach((b,v)=>{b.position.y+=((x.doors[v].open?3.05:0)-b.position.y)*Math.min(1,p*18),b.visible=b.position.y<2.94}),o.visible=!!x.yeti,x.yeti){let b=x.yeti,v=b.fall?1.15-b.fall:0,g=ii(v/.74);o.position.set(b.x,b.y+.057*Math.sin(b.walk*2)+.65*g,b.z),o.rotation.set(g*1.48+b.hit*.63,-b.yaw,.13*g,"YXZ"),o.scale.setScalar(1-ii((v-.78)/.37));for(let M of[-1,1])o["leg"+M].rotation.x=M*.62*Math.sin(b.walk),o["arm"+M].rotation.x=b.swing?1.3+1.23*Math.sin(we*(1-b.swing/.67)):b.cd>.96?1.6*(b.cd-.96)/.29:-M*.62*Math.sin(b.walk)+.32}let w=y.climb?.rope?y.climb:f.climb?.rope?f.climb:null;h.visible=!!w,w&&(h.scale.y=x.roofs[w.n].h+.8,h.position.set(w.x+.41,h.scale.y/2,w.z));let S=Rs(y,f);for(let b of x.players){let v=!Ze(b.i,y.i)&&Rs(y,b);m(t[b.i],y.ir&&!Ze(b.i,y.i)?l:v?b.blend>=1?d:u:null)}return m(o,y.ir||x.yeti?.hit>.135?l:null),n.forEach((b,v)=>m(b,y.ir&&x.vehicles[v].driver>=0?l:null)),S}}function O_(i,e,t,n){let s=[],r=[],o=137+t.map*11,a=()=>(o=Math.imul(o,1664525)+1013904223>>>0)/4294967296,c=[5465210,5464950,6649742,4280679,8885930],l=[3178394,2135988,4750230,6527152,3167088],u=[14479615,16121087,13229807,10864863],d=[1981268,2378080,2315633,1060427],h=w=>w[Math.floor(a()*w.length)];function m(w,S,b,v){let g=new je(v===l?2389401:v===d?1458535:8950426);for(let M of[w,S,b])s.push(...M),r.push(g.r,g.g,g.b)}function x(w,S,b,v,g){a()>.5?(m(w,S,b,g),m(w,b,v,g)):(m(w,S,v,g),m(v,S,b,g))}for(let w of t.caves){let E=function(N){let O=Math.abs(N)/v,L=10+14*(1-O),H=Math.abs(N)<5,B=g-.35+a()*.77,U=(J,te)=>[S+J*M,te,b+N],P=5.58+a()*.25,D=(H?9.26:5.58)+a()*.25;return[U(-P,-1),U(-P,2.3+a()*.8),U(-P+.8+a()*.7,4.72+a()*.4),U(-2,5.55+a()*.4),U(1,5.8+a()*.27),U(D-1.5,4.64+a()*.73),U(D,2.65+a()*.53),U(D,-1),U(B,-3),U(B,4.5+a()*2.2),U(B-1.4,L*.68+a()*2),U(B*.56,L*.86+a()*2.3),U(-1.5+3*a(),L+a()*2),U(-B*.57,L*.81+a()*2),U(-B+1.7,L*.67+a()*2),U(-B,4.5+a()*2.2),U(-B,-3)]},{x:S,z:b,d:v,w:g,j:M}=w,R=[-v,-v+1.6,-v+4,-10,-7,-5.1,-4.9,-2,1,3,4.9,5.1,8,11,v-3,v-1.3,v],I;for(let N of R){let O=E(N);if(I)for(let L=0;L<16;L++){let H=L<7?L===0||L===6?l:d:L>=10&&L<=13?u:c;x(I[L],I[L+1],O[L+1],O[L],H)}if(Math.abs(N)===v){let L=Math.sign(N);for(let[H,B,U,P,D]of[[0,1,15,16,c],[1,2,14,15,l],[2,3,13,14,l],[3,4,12,13,l],[4,5,11,12,l],[5,6,10,11,l],[6,7,8,9,c]])x(O[H],O[B],O[U],O[P],D);m(O[6],O[9],O[10],l);for(let H=-4;H<=4;H+=.57){let B=.34+a()*1.04;tn(e,"peak",9366271,S+H,5.76-.044*H*H-B*.48,b+N,.17,B,.15,we)}for(let H of[-1,1]){Y(e,xe,S+H*5.01,1.14,b+N+L*.54,.22,2.4,.22),Y(e,st,S+H*5.01,.92,b+N+L*.54,.246,.26,.25),Y(e,4648959,S+H*5.01,2.11,b+N+L*.54,.3,.86,.31);for(let B=0;B<4;B++)tn(e,"puff",gn,S+H*(6.5+B*1.89),.18,b+N+L*.34,1.8,.41+a()*.6,1.2);for(let B=0;B<3;B++)tn(e,"puff",gn,S+H*(1+B*2.55),O[12+H*B][1]-.47,b+N,2.3,.7,1.5)}}I=O}for(let N of[-1,1]){let O=S+N*4.25,L=b+N*v*.48;Y(e,3297386,O,1.13,L,2.87,2.28,3.72);for(let H=0;H<6;H++)tn(e,"puff",h(l),O+a()*.64-.32,1.13+a()*.53,L+a()-.5,1.62,1.55,1.96,a()*.25,a()*.33);tn(e,"puff",9620447,O,2.54,L,1.42,.4,1.72,0,.09);for(let H of[-v+5.8,-3.1,2.1,v-4.1]){let B=Math.abs(H)<5&&N===M?9:5.33;for(let U=0;U<4;U++){let P=.54+a()*1.96;tn(e,"peak",U%2?5693167:4687295,S+N*(B-.28),P*.38,b+H+U*.35,.29,P,.29,0,.3,N*.23)}}for(let H=0;H<7;H++)Y(e,6351610,S+N*2.1,.018,b+(H-3)*v*.28,.13,.025,.77)}}let y=new zt;y.setAttribute("position",new rt(s,3)),y.setAttribute("color",new rt(r,3));let f=kh(y);f.computeVertexNormals();let p=new qn({side:en,vertexColors:!0});n(p,"ridge");let _=new At(f,p);_.castShadow=_.receiveShadow=!0,i.add(_)}function ii(i){return i=Ye(i,0,1),i*i*(3-2*i)}function z_(i){let t=new Float32Array(660),n=new Float32Array(660);t.fill(-999);let s=new zt;s.setAttribute("position",new sn(t,3)),s.setAttribute("color",new sn(n,3));let r=new Vi(s,new hs({vertexColors:!0,size:.16,transparent:!0,opacity:.93,depthWrite:!1}));r.frustumCulled=!1,i.add(r);let o=0,a=Array.from({length:220},()=>({t:0}));function c(m,x,y,f,p,_){for(let w=0;w<f;w++){let S=o++%220,b=a[S],v=Math.random()*we*2,g=p*(.27+.73*Math.random());t.set([m,x,y],3*S),b.x=Math.sin(v)*g,b.z=Math.cos(v)*g,b.y=(Math.random()-.1)*p,b.t=_===3?.42:_===2?.18:.32+Math.random()*.41,b.g=_===3?-1:12,n.set(_===4?[.05,.8,1]:_===3?[.7,.79,.9]:_===0?[.74,1,1]:w%3?[1,.43,.04]:[1,1,.68],3*S)}}let l=Array.from({length:6},()=>yt(i,tt,0,0,0,.31,.31,.31)),u=Array.from({length:6},()=>{let m=Ve(i);qe(m,xe,0,0,0,.2,1.96,.2),Fo(m,st,0,-1.24,0,.21,.58,.21,Math.PI),qe(m,tt,0,.76,0,.215,.18,.215),Fo(m,tt,0,2.6,0,.17,3.2,.17);for(let x=0;x<2;x++)Y(m,Ee,0,.78,0,.85,.46,.065,0,x*Math.PI/2);return Nt(m),m}),d=Array.from({length:12},()=>{let m=new At(new Os(.92,1,40),new qt({color:16740898,transparent:!0,depthWrite:!1,side:en}));return i.add(m),m.rotation.x=-Math.PI/2,m}),h=[0,1].map(()=>{let m=Ve(i),x=new At(new Fs(kn,kn,43,60,1,!0),new qt({transparent:!0,depthWrite:!1,side:en,color:7724799}));m.add(x),x.position.y=18;let y=Ql(m,tt,0,.56,0,1,1,1,we/2);y.geometry=new Pr(kn,.11,5,72);let f=new zt,p=new Float32Array(5400);for(let w=0;w<p.length;w+=3){let S=Math.random()*we*2,b=Math.sqrt(Math.random())*kn;p[w]=b*Math.sin(S),p[w+1]=Math.random()*44-4,p[w+2]=b*Math.cos(S)}f.setAttribute("position",new sn(p,3));let _=new Vi(f,new hs({color:12516095,size:.31,transparent:!0,depthWrite:!1}));return m.add(_),{root:m,squall:_,band:x,rim:y,points:p}});return{spray:c,draw(m,x){let y=0,f=0;for(let p of m.barrages)for(let _ of p.shots){let w=_.at-m.time;if(w<=0)continue;let S=d[f++];if(S.visible=!0,S.position.set(_.x,_.y+.09,_.z),S.scale.setScalar(Math.max(.8,Math.min(3,w*2.4))),S.material.opacity=.56+.27*Math.sin(w*9),w>1.12)continue;let b=u[y++],v=p.i?-1:1;b.visible=!0,b.position.set(_.x+w*12*v,_.y+1.3+w*58,_.z+w*8),b.rotation.set(.137,0,-v*.204),c(b.position.x,b.position.y+2,b.position.z,3,1.3,3)}for(;y<u.length;y++)u[y].visible=!1;for(;f<d.length;f++)d[f].visible=!1;l.forEach((p,_)=>{let w=m.rockets[_];p.visible=!!w,w&&(p.position.set(w.x,w.y,w.z),c(w.x,w.y,w.z,4,1.25,3))}),h.forEach(({root:p,squall:_,band:w,rim:S,points:b},v)=>{let g=m.storms[v];if(p.visible=!!g,!g)return;p.position.set(g.x,g.y,g.z);let M=g.timer>0?.18:.95,E=ii((g.timer+4)/.54);S.position.y=.53+.3*Math.sin(m.time*7),w.material.opacity=(M*.58+.035*Math.sin(m.time*9))*E,_.rotation.y+=x*(.62+M*2.5),_.material.opacity=M*E;for(let R=1;R<b.length;R+=3)b[R]-=x*(8+M*37),b[R]<-4&&(b[R]+=44);_.geometry.attributes.position.needsUpdate=!0}),a.forEach((p,_)=>{p.t<=0||(p.t-=x,p.y-=x*p.g,t[_*3]+=p.x*x,t[_*3+1]+=p.y*x,t[_*3+2]+=p.z*x,p.t<=0&&(t[_*3+1]=-999))}),s.attributes.position.needsUpdate=s.attributes.color.needsUpdate=!0}}}var Xh=Fu(),j=i=>document.getElementById(i),nn=0,Yi=0,_e=0,lt,cn=!1,Vn=!1,ri=!1,V,Js,oi=!1,tc,Bo=0,Zs=0,qh=0,nc=0,Ti=0,Hr=0,Oo=0,ep=0,tp,Xr=!0,ln,zo,Zn,Vh,si=0;function rc(i,e){try{return e!==void 0&&localStorage.setItem("whiteout-"+i,String(e)),localStorage.getItem("whiteout-"+i)}catch{return null}}var vs=Number(rc("level"))||0;nr[vs]||(vs=0);function sp(){return Ut("difficulty","Bot difficulty <span>"+nr[vs].name+" &nbsp; \u203A</span>","difficulty")}function rp(){vs=(vs+1)%nr.length,rc("level",vs)}var Ci=!1,Yh=0,Go=Vu(),Zi=!1,Ho=()=>Vn&&!ri&&!Ci&&!Zi;function Ei(i){let e=j("network");if(!i){Ci&&(Hn.clear(),Zs=Bo=0,tc=performance.now()),Ci=!1,e.hidden=!0;return}if(Ci&&j("netTitle").textContent===i)return;Ks(),Ci=!0,Hn.clear(),Zn&&(Zn.gain.value=0),document.exitPointerLock?.(),e.hidden=!1,j("netTitle").textContent=i;let t=!_e&&lt?.url;j("netHint").textContent=_e?"Keep both game tabs in front. The host must keep this room open.":(Vn?"Your score and positions are saved in this tab. ":"")+"Keep this tab open. Your friend can reopen the original invite and tap Join match.",j("netAction").hidden=!_e&&!t,j("netAction").textContent=_e?"Retry connection":"Copy same invite",j("netAction").onclick=async()=>{if(_e){location.reload();return}if(lt)try{await navigator.clipboard.writeText(lt.url),j("netAction").textContent="Copied!"}catch{prompt("Copy this invite",lt.url)}},j("netLeave").onclick=Ri}var Hn=Hu(Ho,ys,ac,Kh),ze=Hn.state;cu(ze,"whiteout",Ho,Yt);function op(i){ze.rightStick=i,j("touch").classList.toggle("mirror",i)}op(rc("stick")==="right");function Yt(i){j("notice").textContent=i,clearTimeout(tp),tp=setTimeout(()=>j("notice").textContent="",2600)}function Wo(){if(!ln){let i=window.AudioContext||window.webkitAudioContext;if(!i)return;ln=new i,Vh=ln.createBuffer(1,Math.floor(ln.sampleRate*.55),ln.sampleRate);let e=Vh.getChannelData(0);for(let t=0;t<e.length;t++)e[t]=Math.random()*2-1;zo=ln.createOscillator(),zo.type="triangle",Zn=ln.createGain(),Zn.gain.value=0,zo.connect(Zn).connect(ln.destination),zo.start()}ln.resume().catch(()=>{})}function Tt(i,e,t,n,s=!1){if(!ln||!Xr)return;let r=ln.currentTime,o=ln.createGain(),a=s?ln.createBufferSource():ln.createOscillator();if(s){a.buffer=Vh;let c=ln.createBiquadFilter();c.frequency.value=i,c.frequency.exponentialRampToValueAtTime(e,r+t),a.connect(c).connect(o)}else a.frequency.value=i,a.frequency.exponentialRampToValueAtTime(e,r+t),a.connect(o);o.gain.value=n,o.gain.exponentialRampToValueAtTime(1e-4,r+t),o.connect(ln.destination),a.start(),a.stop(r+t)}function ap(){Xr=!Xr,j("audio").textContent="Sound "+(Xr?"on":"off"),Tt(800,300,.1,.12)}function Ut(i,e,t=""){return'<button id="'+i+'" class="'+t+'">'+e+"</button>"}function Ms(i,e,t){j("veil").hidden=!1,j("panel").innerHTML="<small>Whiteout &nbsp; / &nbsp; Adult Mode</small><h3>"+i+"</h3>"+e,j("panel").scrollTop=0;for(let[n,s]of Object.entries(t))j(n)&&(j(n).onclick=()=>{Wo(),s()})}function Ri(){Ks(),Xh(ln,null,0),Ei(""),Vn=!1,ri=!1,lt?.close(),lt=null,_e=0,cn=!1,si=0,Zn&&(Zn.gain.value=0),Js?.dispose(),Js=null,V=null,Hn.clear(),document.exitPointerLock?.(),j("hud").hidden=j("veil").hidden=!0,j("home").hidden=!1,j("panel").replaceChildren(),history.replaceState(null,"",location.href.split("#")[0])}function Zh(i){let e=_e&&location.hash.match(/^#join=([0-9a-f]{32})$/)?.[1];Ri(),e&&history.replaceState(null,"","#join="+e),Ms("Match interrupted",'<p id="reason"></p>'+(e?Ut("retry","Retry same invite","hot"):"")+Ut("okay","Main menu",e?"flat":"hot"),{retry:()=>cp(e),okay:Ri}),j("reason").textContent=i}function lp(i=Ri){Ms("Field manual","<p><b>Frost vs Ember</b> One host and up to five guests. The lobby alternates teams. Mint diamonds mark teammates and friendly fire is off. Eliminations ends at 7 team kills. In Hold Centre, stand inside A on foot for 60 total seconds. Both teams inside stops the clock. Vehicles and reinforcements cannot capture. Voice is team-only with three or more players. In a duel both players can talk. Switch maps in the match setup. Follow the blue cave symbols on your map to find tunnels through the mountains. Each has two exits and a field kit. Try Relaxed in solo training for a slower opponent.</p><p><b>View \xB7 K</b> Switch between first and third person. Aim to use your sights. Hold comma or period to lean around a corner. L toggles prone for a steady shot. On touch, tap 1P or 3P, the lean arrows or Prone. Tap again to cancel.</p><p><b>WASD</b> move \xB7 Shift sprint \xB7 C crouch \xB7 T map \xB7 M voice \xB7 P menu. Click to aim with your mouse. Left click or F fires. Right click or Z zooms. R reloads.</p><p><b>E</b> operates striped bunker doors, orange ladders and vehicles. E also returns you to the ladder from a roof. The helicopter climbs automatically. Exit over open ground.</p><p><b>1\u20134</b> switch weapon. B uses its skill. Rifle rushes, sniper rappels within 12 m of a bunker, tower or crane, SMG camouflages until hit or firing, shotgun grants armour. I or IR activates infrared for 9 seconds. Spot warm targets and devices, plus enemy boot prints within 36 m. Yellow prints cool to red, then fade after 10 seconds. Walls and active whiteouts block the view.</p><p><b>Climb \xB7 E</b> Walk within 6 m of a bunker, signal tower (\u271B) or orange crane (C). Tap Climb once. You automatically line up and go up. Tap Descend anywhere on top. The Lynx extends the range to 12 m with B or Rappel, even beside a door. Try the practice button in the solo pause menu.</p><p><b>Drift Terminal \xB7 C</b> The four orange cranes have ladders on both sides and a guarded platform above the cab. Crouch behind the ledge and stand to shoot. The signal towers on all three maps work the same way.</p><p><b>Lynx 6 \xB7 Snow camo</b> Stand still outdoors or on a snowy roof for 1.25 seconds. Your rifle turns white. Stay scoped to watch the approaches. Movement, reloading, firing or damage breaks cover. Enemies within 6 m, infrared and tracking beacons can spot you.</p><p><b>Grenade \xB7 6</b> Throw along your aim. Aim higher for distance. It explodes on contact with a rival or vehicle, or after 1.8s. A wall can shield you from the blast.</p><p><b>C4 \xB7 7</b> Face a tank, helicopter or sled and throw from close range. Check for the vehicle name on Detonate. Tap again or press 7 to destroy it, even after it moves. You can also stick C4 to the ground or a wall and wait for a rival. Charges disappear when you die. Green + restores your two grenades and one C4.</p><p><b>G or Kit</b> cycles devices. Use Q or tap the device name to place one at your feet. Devices arm in 1.2s and last up to 75s. Only you see the blue diamond. Rivals can spot the small device on the ground, find it with IR or shoot it. Green + refills your kit and health.</p><p><b>Arc snare</b> Within 3.6 m, deals 58 damage before armour and slows for 3.2s. Place it beyond a doorway.<br><b>Tracker beacon</b> Within 9 m, reveals the enemy on your map for 9s.<br><b>Ice trap</b> Freezes movement for 3s within 3.6 m.<br><b>Echo decoy</b> Mimics gunfire on enemy radar with a red dot every 3s. Place it and move away. It can distract the solo bot.<br><b>Door charge</b> Rig a closed striped door for 70 damage. Leave by the other exit.</p><p><b>Voice chat</b> To opt in, tap Mic off or press M and allow microphone access. Speak in turn. You shows your input and the second meter shows incoming audio. Tap Enable audio if prompted. Tap Voice live or press M to mute. After a reconnect, both players must opt in again.</p><p><b>Polar bear</b> A roaming bear occasionally leaves a cave. Gunfire draws it toward either team. Its swipe slows and takes up to 15 HP, but cannot eliminate you. Shoot to scare it away or climb to safety.</p><p><b>Secret whistle</b> Search the outer valley or ridge. A gold star appears nearby. Walk over the whistle, then press H to send the Abominable Snowman after your rival. It emerges from the gold Y cave every time. Shoot it for 120 damage or sidestep its raised arms.</p><p><b>Blink \xB7 J</b> On foot, tap Blink or press J to teleport up to 24 metres in your movement direction. Stand still to jump forward. If blocked, it searches nearby for a clear landing. It clears ice and snares, works in a whiteout and leaves a brief blue trail. Recharges in 30 seconds.</p><p><b>Armour</b> The tank is on the T pad to the left of spawn, past the sled. Board using E or Ride. Aim to steer, zoom with Z or Aim, and fire the main gun with either Fire button. Tank hull 480 HP, helicopter 320, sled 100. Hull absorbs damage first. Destruction eliminates the driver. Pad timers are 60, 45 and 30 seconds respectively, independent of respawns.</p><p><b>Reinforce \xB7 U</b> Tap the map to select a drop zone for three allies. They land on clear ground, pursue the opponent and fight for up to 65 seconds. Blue triangles mark your squad. Enemy troopers can be shot. Only player eliminations score. One distracts while two flank. The team shares a 90-second cooldown.</p><p><b>Napalm \xB7 N</b> Earn a charge at four eliminations in a row. Place a 34 m fire line on the map. After 2.4 seconds it burns for 9 seconds. Escape sideways, use Blink or take shelter. Try it in the solo pause menu.</p><p><b>Artillery \xB7 X</b> Each player starts with six missiles in one salvo. Tap Artillery or press X for a snapshot of the opponent. Drag the orange circle to aim or use the arrow keys. Tap Fire 6 missiles or press Enter. The match keeps running. Your marker refreshes on reopening after 15s. The first missile lands 3.2s after launch. Move out of the circle or shelter in a bunker or cave. Artillery recharges in 75s per team.</p><p><b>Blizzard strike \xB7 V</b> Earn a strike every three eliminations in a row. One charge can be saved through a respawn. Press V or tap Blizzard to mark the enemy\u2019s current location. The storm hits after 3 seconds. It blinds the target for up to 4 seconds, including infrared and radar. Try the escape drill in the solo pause menu. Leave the 16 m circle or get under a bunker or cave roof.</p><p><b>Frostbite \xB7 5</b> On foot, press 5 or tap Launcher when the helicopter takes off. Keep it in the crosshairs and hold Fire through lock. Two direct hits bring down a fresh helicopter. Press 5 again to switch back. If you\u2019re flying, break sight behind a peak or land over clear snow with E.</p><p><b>Touch</b> Hold either Fire button and drag to aim. In the pause menu, tap Move stick to change sides. With the stick on the right, drag left to look. Tap the weapon to switch and Kit to change devices. Tap the device to deploy it. Use handles doors, ladders and vehicles.</p>"+Ut("back","Back","hot"),{back:i})}function _s(){let i=Bn.slice(0,4).map((n,s)=>Ut("gun"+s,n.name,Yi===s?"selected":"")),e={back:Ri,difficulty:()=>{rp(),_s()},go:()=>cn?Vo():B_()},t="";_e?t="<p>"+Jn[nn]+" \xB7 "+uc[nn]+"</p>":t='<small>Choose map &nbsp; \xB7 &nbsp; 400 \xD7 176 m</small><div class="mapGrid">'+Jn.map((s,r)=>(e["pick"+r]=()=>{nn=r,_s()},'<button id="pick'+r+'" class="sector '+(nn===r?"selected":"")+'" aria-pressed="'+(nn===r)+'"><canvas aria-hidden="true" width="400" height="176" id="sector'+r+'"></canvas><b>'+s+"</b></button>")).join("")+'</div><p class="sectorDesc">'+uc[nn]+"</p>";for(let n=0;n<4;n++)e["gun"+n]=()=>{Yi=n,_s()};_e||(t+='<div class="row rules">'+Ut("kills","Eliminations",Fn?"":"selected")+Ut("hold","Hold centre",Fn?"selected":"")+"</div>",e.kills=()=>{Fn=!1,_s()},e.hold=()=>{Fn=!0,_s()}),t+='<p class="brief">'+(Fn?"Hold the centre on foot for 60 seconds total. Both teams inside stops the clock.":"First team to 7 eliminations wins. Shooting reinforcements earns no points.")+"</p>",_e&&(e.go=()=>{lt.send({type:"ready",gun:Yi}),Jh("Ready","Waiting for the host to start.")}),Ms(_e?"Join match":cn?"Solo training":"Private match",t+(cn?sp():"")+'<small>Starting weapon</small><div class="row">'+i.slice(0,2).join("")+'</div><div class="row">'+i.slice(2).join("")+'</div><p class="perk"><b>'+Bn[Yi].type+" &nbsp; / &nbsp; "+ea[Yi]+"</b>"+Lu[Yi]+"</p>"+Ut("go",_e?"Ready up":cn?"Deploy":"Create invite","hot")+Ut("back","Cancel","flat"),e),_e||Gu()}function Jh(i,e){Ms(i,"<p>"+e+"</p>"+Ut("cancel","Cancel"),{cancel:Ri})}var oc=()=>Fn?"Hold the centre \xB7 60s":"Eliminations \xB7 First to 7",Fn=!1,Wr=new Map,Ai=[],mi=[],ic=[],Hh=0;function ec(){let i=[...Wr].sort((s,r)=>s[0]-r[0]),e=i.length&&i.every(([,s])=>s!=null),t=(s,r)=>'<div class="seat '+(s%2?"ember":"")+'"><b>'+$s(s)+"</b><span>"+(s===0?"Host":r==null?"Choosing\u2026":"Ready")+"</span></div>",n=[t(0,Yi),...i.map(([,s],r)=>t(r+1,s))].join("");Ms("Squad lobby","<p>"+Jn[nn]+" \xB7 "+oc()+'</p><div class="lineup">'+n+"</div><p>"+(i.length+1)+' / 6 players \xB7 Share this link with up to five friends. Keep this tab open. Teams alternate as players join.</p><input readonly aria-label="Private invite"><div class="row">'+Ut("copy","Copy link","selected")+(navigator.share?Ut("share","Share"):"")+"</div>"+Ut("start",e?"Start match":"Waiting for players\u2026","hot")+Ut("cancel","Cancel","flat"),{cancel:Ri,copy:async()=>{try{await navigator.clipboard.writeText(lt.url),Yt("Invite copied")}catch{document.querySelector("input").select(),Yt("Copy the selected link")}},share:()=>navigator.share({title:"Whiteout",url:lt.url}).catch(()=>{}),start:()=>{e&&(Ai=[Yi,...i.map(([,s])=>s)],lt.lock(),Vo())}}),j("start").disabled=!e,document.querySelector("input").value=lt.url}function B_(){Wr.clear(),Jh("Private room","Creating invite\u2026"),lt=xc(null,ec,dp,Zh,Yt,Ei)}function cp(i){_e=1,Jh("Connecting","Looking for your host\u2026"),lt=xc(i,()=>{},dp,Zh,Yt,Ei)}var hp=["frag","plastic","command","change","swap","reload","use","select","skill","infra","call","launch","blink","blizzard","salvo","drop","burn"];function up(i=!1){let{players:e,vehicles:t,med:n,traps:s,time:r,win:o,whistle:a,yeti:c,storms:l,rockets:u,barrages:d,reloadAt:h,dropAt:m,fires:x}=V,y=i||!lt.modern?V.events:V.events.filter(p=>p.id>Yh),f=V.doors.reduce((p,_,w)=>_.open?p|1<<w:p,0);return{bear:V.bear,control:V.control,clock:V.clock,bombs:V.bombs,players:e,vehicles:t,events:y,med:n,traps:s,time:r,win:o,whistle:a,yeti:c,storms:l,rockets:u,barrages:d,reloadAt:h,dropAt:m,fires:x,squad:V.squad.map(_u),doors:f}}function np(i,e){for(let t of["players","vehicles","time","traps","med","win","whistle","yeti","storms","rockets"])V[t]=i[t];if(V.control=i.control,V.clock=i.clock,V.bear=i.bear,V.bombs=i.bombs||[],V.squad=i.squad||[],V.dropAt=i.dropAt||[1/0,1/0],V.fires=i.fires||[],V.barrages=i.barrages||[],V.reloadAt=i.reloadAt||[1/0,1/0],V.doors.forEach((t,n)=>t.open=!!(i.doors&1<<n)),V.events=e||!lt.modern?i.events:V.events.concat(i.events).slice(-48),e){let t=V.players[_e];Hn.clear(),Object.assign(ze,{yaw:t.yaw,pitch:t.pitch,seq:t.seq,prone:t.prone,low:t.low,flying:t.air}),nc=t.life,sc=V.events.at(-1)?.id||0}qh=performance.now()}function fp(i,e=!1){lt.send({type:"deploy",round:si,map:nn,hold:Fn,guns:Ai,seat:i,resume:e?up(!0):null},i)}function dp(i,e){if(_e)i.type==="offer"&&Jn[i.map]&&(nn=i.map,Fn=i.hold,_s()),i.type==="waiting"&&Ei("Waiting for the other team\u2026"),i.type==="deploy"&&Jn[i.map]&&(_e=i.seat,Ai=i.guns,Fn=i.hold,Ei(""),(!i.resume||!Vn||nn!==i.map||si!==i.round)&&(nn=i.map,si=i.round-1,Vo()),Vn&&i.resume&&(np(i.resume,!0),Yt("Back in the match \xB7 Voice off"))),i.type==="state"&&Vn&&i.round===si&&(Ci&&Ei(""),np(i,!1));else{if(i.type==="left"){if(!si){Wr.delete(e),ec();return}if(!V?.players[e])return;Qo(V,e,!0),mi[e]={},Yt($s(e)+" disconnected"),Vn&&!V.players.some(t=>t.i%2&&!t.off)&&(lt.send({type:"waiting"}),Ei("Waiting for the other team\u2026"));return}if(i.type==="joined"&&(V&&si>0?(Qo(V,e,!1),ic[e]=performance.now(),mi[e]={yaw:V.players[e].yaw},Zs=0,fp(e,!0),V.players.some(t=>t.i%2&&!t.off)&&Ei(""),Vn&&Yt($s(e)+" rejoined")):(Wr.set(e,null),lt.send({type:"offer",map:nn,hold:Fn},e),ec())),i.type==="ready"&&!si&&Wr.has(e)&&Number.isInteger(i.gun)&&i.gun>=0&&i.gun<4&&(Wr.set(e,i.gun),ec()),Vn&&i.type==="input"&&i.round===si&&V.players[e]&&!V.players[e].off){let t=i.c,n=mi[e];if(!t||!["yaw","pitch","m","s","seq"].every(s=>Number.isFinite(t[s])))return;ic[e]=performance.now();for(let s of["low","prone","zoom","fire","run","touch"])n[s]=!!t[s];for(let s of hp)t[s]&&(["salvo","burn","drop"].includes(s)?As(t[s])&&(n[s]={x:t[s].x,z:t[s].z}):n[s]=s==="select"?Ye(Math.round(Number(t[s])||1),1,4):!0);Object.assign(n,{lean:Ye(Number(t.lean)||0,-1,1),s:Ye(t.s,-1,1),m:Ye(t.m,-1,1),yaw:t.yaw,pitch:t.pitch,seq:t.seq})}}}function Vo(){if(Hh=0,Yh=0,Hn.clear(),si++,nc=0,Ti=Hr=Oo=0,j("hud").classList.remove("blinded"),Bo=0,Zs=0,sc=0,oi=!1,Object.assign(ze,{yaw:_e%2?Math.PI:0,pitch:0,seq:0,low:!1}),cn&&(Ai=[Yi,0]),V=Cu(nn,Ai),V.level=vs,V.hold=Fn,V.wild=22+Math.random()*23,mi=V.players.map(i=>({yaw:i.yaw})),ic=V.players.map(()=>performance.now()),lt&&!_e)for(let i=1;i<Ai.length;i++)lt.online(i)||Qo(V,i,!0);try{Js?.dispose(),Js=Qd(j("world"),V)}catch(i){console.error(i),Js=null,Zh("Could not load the 3D scene. Try a browser with WebGL 2.");return}if(Vn=!0,ri=!1,j("veil").hidden=j("home").hidden=!0,j("hud").hidden=!1,j("panel").replaceChildren(),j("touch").hidden=!ze.touch,j("mic").hidden=cn,j("zone").textContent=Jn[nn],j("plot").classList.remove("wide"),j("legend").hidden=!0,j("notice").textContent="",j("marker").style.opacity=0,!_e){if(lt)for(let i=1;i<Ai.length;i++)fp(i);ko()}j("goal").textContent=Fn?"HOLD \xB7 60s":"FIRST TO 7",j("levels").lastElementChild.textContent=Ai.length>2?"Team":"Friend",j("objective").hidden=!Fn,cn||Yt($s(_e)+" \xB7 "+oc()+(Ai.length>2?" \xB7 Team voice":"")),!_e&&lt&&!V.players.some(i=>i.i%2&&!i.off)&&Ei("Waiting for the other team\u2026"),qh=tc=performance.now()}function ko(){ze.touch||j("world").requestPointerLock?.()?.catch?.(()=>{})}function Ks(i=!1){Zi&&(Zi=!1,j("targeting").hidden=!0,Hn.clear(),i&&ko())}function Xo(i="salvo"){if(!Ho()||V.time<0||V.win>=0)return;let e=V.players[_e],t=Sn(V,e);if(!(e.dead||zn(V,e)||e.climb||i==="salvo"&&V.time<V.reloadAt[_e]||i==="burn"&&!e.napalm||i==="drop"&&V.time<V.dropAt[_e])){if(i!=="drop"&&(t.dead||t.shield)){Yt("Wait for the enemy shield to clear");return}oi&&ac(),Zi=i,Hn.clear(),document.exitPointerLock?.(),Go.open(V,_e,i),Go.tick(V.time),Tt(690,1350,.13,.1)}}function pp(){if(!Zi)return;let i=Go.point,e=Zi;Ks(!0),ze[e]=i}j("artillery").onclick=()=>Xo();j("reinforce").onclick=()=>Xo("drop");j("napalm").onclick=()=>Xo("burn");j("sendStrike").onclick=pp;j("abort").onclick=()=>Ks(!0);addEventListener("keydown",i=>{if(!Zi){let t={KeyX:"salvo",KeyU:"drop",KeyN:"burn"}[i.code];t&&!i.repeat&&Ho()&&(i.preventDefault(),t==="burn"&&!V.players[_e].napalm?Yt("Earn Napalm with 4 eliminations in a row"):Xo(t));return}let e={ArrowUp:[0,-2],ArrowDown:[0,2],ArrowRight:[2,0],ArrowLeft:[-2,0]}[i.code];e?(i.preventDefault(),Go.nudge(...e)):!i.repeat&&["Escape","KeyX","KeyP"].includes(i.code)?(i.preventDefault(),Ks(!0)):!i.repeat&&i.code==="Enter"&&document.activeElement?.id!=="abort"&&document.activeElement?.id!=="recenter"&&(i.preventDefault(),pp())});function ac(){!oi&&V&&zn(V,V.players[_e])||(oi=!oi,Wh=0,j("plot").classList.toggle("wide",oi),j("legend").hidden=!oi)}async function Kh(){lt&&(Wo(),lt.voice.state==="Enable audio"?await lt.listen():await lt.toggle())}function ys(){!Vn||Ci||(ri=!0,document.exitPointerLock?.(),Hn.clear(),Ms(cn?"Paused":"Live match","<p>"+Jn[nn]+" \xB7 "+oc()+(cn?"":" \xB7 Match continues while this menu is open")+'</p><div class="lineup">'+V.players.map(i=>'<div class="seat '+(i.i%2?"ember":"")+'"><b>'+$s(i.i)+(i.i===_e?" \xB7 You":"")+"</b><span>"+(i.off?"Away":i.score+" KO")+"</span></div>").join("")+"</div>"+Ut("resume","Resume","hot")+Ut("tips","Field manual")+(cn?sp()+(!V.players[0].dead&&!V.players[0].climb&&V.players[0].ride<0&&V.time>=0?Ut("climbDrill",nn===1?"Practice crane climb":"Practice tower climb"):"")+(!V.players[0].dead&&!V.players[0].shield&&!V.storms.length&&V.time>=0?Ut("drill","Blizzard escape drill")+(!V.fires.length&&!V.players[1].dead&&!V.players[1].shield?Ut("practiceFire","Practice napalm strike"):""):""):"")+Ut("touchMode","Touch controls "+(ze.touch?"on":"off"))+(ze.touch?Ut("hand","Move stick \xB7 "+(ze.rightStick?"Right":"Left")+"  \u203A"):"")+(cn?"":Ut("chat",lt.muted?"Turn mic on":"Turn mic off"))+Ut("audioMode","Sound "+(Xr?"on":"off"))+Ut("leave","Leave match","flat"),{climbDrill:()=>{if(!cn)return;let i=V.players[0],e=V.roofs.find(r=>nn===1?r.crane:r.tower);if(!e||i.ride>=0||i.dead||i.climb)return;let t=e.crane?e.x:e.lx-3,n=e.crane?e.z+7:e.z,s=Math.atan2(e.x-t,n-e.z);Object.assign(i,{x:t,z:n,y:ut(t,n,V.map),roof:-1,yaw:s,pitch:.38,aim:!1,low:!1,lean:0,prone:!1}),Object.assign(ze,{yaw:s,pitch:.38,low:!1,prone:!1,zoom:!1}),ri=!1,j("veil").hidden=!0,ko(),Yt(ze.touch?"Tap Climb once \xB7 No need to aim":"Press E once \xB7 No need to aim")},practiceFire:()=>{cn&&(V.players[0].napalm=!0,ri=!1,j("veil").hidden=!0,Xo("burn"))},drill:()=>{let i=V.players[0];V.storms.push({i:1,x:i.x,z:i.z,y:ut(i.x,i.z,V.map),timer:3,pulses:0}),Tt(410,970,.34,.16),ri=!1,j("veil").hidden=!0,ko()},difficulty:()=>{rp(),V.level=vs,V.lock=null,ys()},hand:()=>{op(!ze.rightStick),rc("stick",ze.rightStick?"right":"left"),ys()},resume:()=>{ri=!1,j("veil").hidden=!0,ko()},leave:Ri,tips:()=>lp(ys),touchMode:()=>{ze.touch=!ze.touch,j("touch").hidden=!ze.touch,ys()},chat:async()=>{await Kh(),ri&&Vn&&ys()},audioMode:()=>{ap(),ys()}}))}function k_(){Ks(),lt&&!lt.muted&&lt.toggle(),Xh(ln,null,0),Vn=!1,ri=!1,document.exitPointerLock?.(),Hn.clear(),Zn&&(Zn.gain.value=0),Ms(Ze(V.win,_e)?"Victory":"Defeat","<p>"+Jn[nn]+" &nbsp; / &nbsp; "+oc()+"</p><p>"+Ts(V,_e)+" \u2013 "+Ts(V,_e+1)+" \xB7 Your eliminations "+V.players[_e].score+"</p>"+(_e?"<p>Waiting for a rematch from your host.</p>":Ut("again","Rematch","hot")+Ut("next","Next map"))+Ut("leave","Leave match","flat"),{again:Vo,next:()=>{nn=(nn+1)%3,Vo()},leave:Ri})}j("ascend").onclick=()=>{Ho()&&(ze.use=!0)};j("host").onclick=()=>{Wo(),cn=!1,_s()};j("solo").onclick=()=>{Wo(),cn=!0,_s()};j("audio").onclick=()=>{Wo(),ap()};j("how").onclick=()=>lp();j("plot").onclick=ac;j("menu").onclick=ys;j("mic").onclick=Kh;for(let i of["use","reload","change","skill","infra","call","launch","blink","blizzard"])j(i).onclick=()=>ze[i]=!0;var ip=location.hash.match(/^#join=([0-9a-f]{32})$/);ip&&Ms("Private invite","<p>Join a private match with up to six players. In groups of three or more, voice chat is for teammates. Your mic starts off. Only join someone you know.</p>"+Ut("enter","Join match","hot")+Ut("cancel","Cancel","flat"),{enter:()=>cp(ip[1]),cancel:Ri});var sc=0,Wh=0;function G_(i,e){let t=j("radar"),n=oi?1200:560;t.height!==n&&(t.height=n);let s=t.getContext("2d");s.resetTransform(),s.clearRect(0,0,560,n),oi?s.setTransform(2.91,0,0,2.91,280,600):s.setTransform(4.1,0,0,4.1,280-i.x*4.1,280-i.z*4.1),s.fillStyle="#152f40",s.fillRect(-88,-200,176,400);for(let o=-88;o<88;o+=4)for(let a=96;a<160;a+=4){let c=In(o+2,a+2,V.map);s.fillStyle=c>10?"#7396a8":c>6?"#4a6b7d":c>2?"#2c5265":c<-.8?"#0a526c":"#152f40",s.fillRect(o,a,4,4),s.fillRect(-o-4,-a-4,4,4)}s.strokeStyle="#d6e7ff41",s.lineWidth=.46;for(let o=-88;o<=88;o+=22)s.strokeRect(o,-200,.05,400);for(let o=-200;o<=200;o+=20)s.strokeRect(-88,o,176,.05);for(let o of V.walls)s.fillStyle=o.k==="cliff"?"#516982":o.k==="pine"?"#467778":o.k==="freight"?"#728d9d":o.k==="barrier"?"#8b8274":"#a2b2be",s.fillRect(o.x-o.w,o.z-o.d,2*o.w,2*o.d);let r=(o,a,c)=>{s.fillStyle=c,s.font="bold "+(oi?8:9)+"px Arial",s.textAlign="center",s.textBaseline="middle",s.fillText(a,o.x,o.z)};for(let o of V.caves){s.fillStyle="#18677d",s.fillRect(o.x-5.8,o.z-o.d,11.6,2*o.d);for(let a of[-1,1])r({x:o.x,z:o.z+a*o.d},"\u25C9","#70f5ff")}Fn&&(s.beginPath(),s.arc(0,0,Ln.r,0,Math.PI*2),s.fillStyle="#ffd85b48",s.fill(),s.strokeStyle="#ffdf65",s.lineWidth=1.3,s.stroke(),r(Ln,"A","#fff5a1"));for(let o of V.posts)r(o,o.type==="tower"?"\u271B":o.type==="deck"?"\u25B3":"\u25A3","#ffc46a");for(let o of V.med)o.cool||r(o,"+","#6bffac");for(let o of V.vehicles){let a={heli:"H",tank:"T",sled:"S"}[o.type];o.respawn?r({x:o.ox,z:o.oz},a+Math.ceil(o.respawn),"#ffbb7d"):o.driver<0&&r(o,a,"#fff")}for(let o of V.squad)Ze(o.i,_e)&&r(o,"\u25B2","#6fffdc");for(let o of V.fires)s.fillStyle=Ze(o.i,_e)?"#ffb337ae":"#ff3e20c2",s.fillRect(o.x-17,o.z-5,34,10);for(let o of V.bombs)o.i===_e&&o.sticky&&r(o,"C4","#ffca62");for(let o of V.traps)o.i===_e&&r(o,"\u25C6","#67f8ff");for(let o of V.roofs){if(o.crane){r(o,"C","#ffbc52");continue}o.tower&&(s.fillStyle="#ff9538",s.fillRect(o.rx-1.4,o.lz-1.4,2.8,2.8)),s.fillStyle="#ff9538",s.fillRect(o.lx-1.4,o.lz-1.4,2.8,2.8)}for(let o of V.traps)zu(o,_e)&&r(o,"\u25CF","#ff5248");V.whistle.owner===-1&&le(i,V.whistle)<46&&r(V.whistle,"\u2605","#ffcc33"),r(V.caves[1],"Y","#ffba40"),V.bear&&le(V.bear,i)<45&&r(V.bear,"B","#ffda8b"),V.yeti?.hp&&r(V.yeti,"Y","#ff6652");for(let o of V.barrages){s.beginPath(),s.arc(o.x,o.z,js,0,Math.PI*2),s.fillStyle=Ze(o.i,_e)?"#ffad353d":"#ff352c65",s.fill(),s.strokeStyle=Ze(o.i,_e)?"#ffba54":"#ff5248",s.lineWidth=1.4,s.stroke();for(let a of o.shots.slice(o.landed))s.fillRect(a.x-1.4,a.z-1.4,2.8,2.8)}for(let o of V.storms)s.beginPath(),s.arc(o.x,o.z,kn,0,Math.PI*2),s.fillStyle="#73e7ff55",s.fill(),s.strokeStyle=Ze(o.i,_e)?"#73f3ff":"#ff6434",s.lineWidth=1.6,s.stroke();for(let o of V.players)if(!(o.i===_e||o.off||o.dead)){if(Ze(o.i,_e)){r(o,"\u25C6","#52ffcb");continue}(o.air||o.tank)&&r(o,o.air?"H":"T","#ff8043"),!o.dead&&(o.scan||o.ping&&V.time-o.ping.at<1.6)&&r(o.scan?o:o.ping,"\u25CF","#ff5248")}s.save(),s.translate(i.x,i.z),s.rotate(i.yaw),s.beginPath(),s.moveTo(0,-8),s.lineTo(5,5),s.lineTo(0,3),s.lineTo(-5,5),s.closePath(),s.fillStyle="#5bf7ff",s.strokeStyle="#091826",s.lineWidth=1,s.stroke(),s.fill(),s.restore()}function V_(i,e){let t=V.players[_e],n=Sn(V,t),s=ir(t),r=Bn[s],o=V.vehicles[t.ride],a=V.vehicles[jo(V,t)],c=zn(V,t);Zi&&(c||t.dead||Zi!=="drop"&&(n.dead||n.shield)||V.win>=0||t.climb||t.hit>0||Qs(V,t)?Ks():Go.tick(V.time)),c&&oi&&ac(),j("hud").classList.toggle("blinded",c),j("hud").classList.toggle("inTank",!!t.tank),c&&e>=ep&&(ep=e+300,Tt(1800,300,.54,.47,!0));let l=V.caves.find(P=>Math.abs(t.x-P.x)<=P.w&&Math.abs(t.z-P.z)<=P.d+3&&t.y<6);j("zone").textContent=l&&!oi?l===V.caves[1]?"Yeti lair":l.name:Jn[V.map],t.life!==nc&&(nc=t.life,Hn.clear(),Object.assign(ze,{yaw:_e%2?Math.PI:0,pitch:0,low:!1})),t.air&&!ze.flying&&Math.abs(ze.pitch)<.15?ze.pitch=-.33:!t.air&&ze.flying&&(ze.pitch=0),t.climb&&!t.climb.down&&ze.pitch>-.115&&t.climb.elapsed/t.climb.duration>.55&&(ze.pitch+=(-.115-ze.pitch)*Math.min(1,i*12)),ze.flying=t.air,ze.precise=s===1;for(let P of V.events)if(P.id>sc){if(sc=P.id,Js.event(P,_e),P.k==="fire"){let D=P.i===_e?.47:.19;Tt(148,35,.22,D),Tt(6600,210,P.gun===1?.51:.21,D,!0)}if(P.k==="ice"&&P.i===_e&&(j("marker").style.color="#83edff",Ti=.18,Tt(1820,760,.11,.13)),P.k==="slain"&&(Yt("Yeti defeated"),Tt(144,34,.78,.28),Tt(2150,100,.5,.21,!0)),P.k==="blink"&&((P.i===_e||Math.min(le(t,P),Math.hypot(t.x-P.X,t.z-P.Z))<36)&&(Tt(320,1740,.21,.18),Tt(3300,170,.42,.45,!0)),P.i===_e&&(j("hud").animate?.([{boxShadow:"inset 0 0 19vmin #4edfff"},{boxShadow:"inset 0 0 0 transparent"}],390),Yt("Blink \xB7 "+Math.round(Math.hypot(P.x-P.X,P.z-P.Z))+" m"))),P.k==="drop"||P.k==="napalm"){let D=Ze(P.i,_e);Yt(P.k==="drop"?D?"Squad inbound \xB7 3 allies":"Enemy paratroopers inbound":D?"Napalm inbound":"Enemy napalm inbound"),Tt(520,980,.43,.16)}if(P.k==="squadFire"&&le(P,t)<70&&Tt(1200,160,.16,.21,!0),P.k==="trooper"&&!Ze(P.i,_e)&&(Ti=.18,j("marker").style.color="#ffb64e",P.down&&Yt("Enemy trooper down")),P.k==="toss"&&le(P,t)<20&&(Tt(710,230,.24,.14,!0),P.i===_e&&P.sticky&&Yt("C4 thrown \xB7 Tap Detonate to trigger")),P.k==="barrage"&&(P.i===_e&&Yt("Artillery inbound \xB7 6 missiles"),(P.i===_e||le(P,t)<35)&&(Tt(830,410,.47,.22),Tt(126,47,.52,.25,!0))),(P.k==="storm"||P.k==="launch")&&(Tt(340,80,.6,.3,!0),Tt(410,970,.34,.16)),P.k==="roar"&&le(t,P)<70&&(Tt(133,35,.82,.33),Tt(490,110,.8,.4,!0)),P.k==="whistle"&&(Tt(1200,2300,.46,.18),Tt(76,30,.76,.37),Yt(Ze(P.i,_e)?"Yeti summoned":V.yeti?.target===_e?"The Yeti is hunting you":"Enemy Yeti released")),P.k==="door"&&le(P,t)<25&&(Tt(340,60,.32,.25,!0),Tt(90,36,.28,.13)),P.k==="message"&&P.i===_e&&Yt(P.text),P.k==="hit"&&P.source===_e){Ti=.22,Hr=.61;let D=P.kind==="Precision hit";j("damage").textContent=(D?"Precision \xB7 ":P.armoured?"Armour \xB7 ":"")+P.value,j("damage").style.color=j("marker").style.color=D?"#ffbe50":P.armoured?"#89eeff":"#fff",Tt(P.armoured?2270:1400,650,.13,.14),Tt(275,63,.17,.19)}else P.k==="hit"&&P.i===_e&&(Tt(460,55,.19,.37,!0),(Bn.some(D=>D.name===P.kind)||P.kind==="Precision hit")&&(Oo=.66,j("bearing").style.transform="translate(-50%,-50%) rotate("+(P.from-t.yaw)+"rad)"));if(P.k==="down"&&P.source===_e&&(Ti=.42,j("marker").style.color="#ff6b41",Tt(864,191,.32,.13)),P.k==="down"&&P.source===_e&&Yt(t.streak===4?"Napalm ready \xB7 4 streak":t.streak%3===0?"Blizzard strike ready":"Elimination  /  "+P.kind),["pulse","blast","burst"].includes(P.k)){let D=.75/(1+le(t,P)*.025);Tt(170,29,.89,D),Tt(4700,130,.54,D,!0),Tt(69,31,1.41,D*.59),P.vehicle&&Yt($i[P.vehicle]+" destroyed \xB7 See map for return time"),P.k==="pulse"&&P.i===_e&&Yt(tr[P.type]+" triggered")}}if(Zn&&(Zn.gain.value=o&&Xr&&!ri?.1:0,o&&(zo.frequency.value=(t.air?47+Math.sin(e*.047)*9:t.tank?39:59)+Math.abs(o.speed)*2)),Ti=Math.max(0,Ti-i),j("marker").style.opacity=Math.min(1,Ti*16),j("marker").style.scale=Ti?String(1+Math.max(0,Ti-.16)*1.42):"1",Hr=Math.max(0,Hr-i),Oo=Math.max(0,Oo-i),j("damage").style.opacity=Math.min(1,Hr*6),j("damage").style.transform="translateY("+Math.round(Hr*30-18)+"px)",j("bearing").style.opacity=Math.min(1,Oo*4),j("blood").style.opacity=t.hit*2.8+(t.hp<30?.25:0),j("scopeMask").hidden=!t.aim||s!==1||t.dead>0,j("us").textContent=Ts(V,_e),j("them").textContent=Ts(V,_e+1),Fn){let P=le(Ln,t)<=Ln.r,D=Math.atan2(-t.x,t.z)-t.yaw,J=["\u2191","\u2197","\u2192","\u2198","\u2193","\u2199","\u2190","\u2196"][(Math.round(D*4/Math.PI)%8+8)%8];j("objective").textContent="A  \xB7  "+(V.control===3?"Contested":V.control?V.control===1<<_e%2?"Holding":"Enemy holding":"Neutral")+(P?t.ride>=0?" \xB7 Exit vehicle":"":"  "+J+" "+Math.round(le(Ln,t))+" m"),j("objective").classList.toggle("hostile",!!(V.control&1<<(_e+1)%2))}if(j("count").textContent=V.win>=0?"":V.time<0?Math.ceil(-V.time):t.dead?"DEPLOY IN "+Math.ceil(t.dead):"",j("hp").textContent=Math.ceil(t.hp)+" HP",j("line").firstElementChild.style.width=t.hp+"%",j("posture").hidden=!ze.touch||t.ride>=0||!!t.dead||!!t.climb||V.time<0,(t.ride>=0||t.climb)&&(ze.tilt=0,ze.prone=!1),t.climb&&(ze.low=!1),ze.touch)for(let[P,D]of[["leftPeek",ze.lean<0],["rightPeek",ze.lean>0],["prone",!!ze.prone]])j(P).setAttribute("aria-pressed",String(D));j("condition").textContent=[V.time<0?"Descending \xB7 "+Math.ceil(10*-V.time)+" m":"",t.blend>=1?"Snow camo active":t.blend?"Snow camo "+Math.floor(t.blend*100)+"%":"",t.roof>=0?V.roofs[t.roof].crane?"Crane platform":V.roofs[t.roof].tower?"Sniper tower":"Rooftop":"",t.camo?"Camo":"",t.freeze?"Frozen":"",t.armour?"Armour":"",t.rush?"Rush":"",t.prone?"Prone":t.low?"Crouched":"",t.shield?"Shield":"",t.scan?"Tracked":"",t.slow?"Slowed":"",t.ir?"IR \xB7 10s trail":""].filter(Boolean).join("  /  ");let u=V.vehicles.find(P=>P.respawn&&Math.hypot(P.ox-t.x,P.oz-t.z)<10);j("ride").textContent=o?$i[o.type]+" \xB7 "+Math.ceil(o.hp)+"/"+o.max+" HP \xB7 "+Math.round(Math.abs(o.speed)*3.6)+" km/h \xB7 "+Math.round((o.yaw*180/Math.PI%360+360)%360)+"\xB0"+(t.air?" \xB7 "+Math.round(t.y-ut(t.x,t.z,V.map))+" m":""):u?$i[u.type]+" returns in "+Math.ceil(u.respawn)+"s":"",j("optic").hidden=!t.tank||ze.third&&!ze.zoom,t.tank&&(j("sightMode").textContent="BOREAL 90   /   "+(t.aim?"3\xD7":"1\xD7")+"   /   "+String(Math.round((t.yaw*180/Math.PI%360+360)%360)).padStart(3,"0")+"\xB0",j("breech").textContent=t.reload?"RELOADING":t.cd?"CYCLING":"READY");let d=ta(V,t),h=!!t.ir&&!t.dead&&!c;j("world").classList.toggle("thermal",h),j("hud").classList.toggle("thermal",h);let m=P=>P?" "+Math.ceil(P)+"s":"";j("skill").textContent=(ze.touch?"":"B  ")+ea[t.gun]+(t.gun===1?"":m(t.cool)),j("infra").textContent=(ze.touch?"":"I  ")+"IR"+m(t.ir||t.irCool),j("infra").classList.toggle("live",h),j("skill").classList.toggle("live",!!(t.rush||t.camo||t.armour||t.climb));let x=Math.ceil((t.blinkAt||0)-V.time);j("blink").hidden=t.ride>=0||!!t.climb||t.dead||V.time<0,j("blink").disabled=x>0,j("blink").textContent=(ze.touch?"":"J  ")+"Blink"+(x>0?" "+x+"s":""),j("call").hidden=V.whistle.owner!==_e,j("call").textContent=ze.touch?"Whistle":"H  Whistle";let y=V.whistle.owner===-1&&le(t,V.whistle)<46,f=V.yeti;j("hunt").hidden=!f&&!y,j("hunt").style.setProperty("--life",f?f.hp/1.2+"%":"0%"),j("hunt").textContent=f?f.hp?(f.wake?V.caves[1].name:Ze(f.owner,_e)?"Your Yeti":f.swing?"Dodge now":"Yeti")+" \xB7 "+f.hp+" HP \xB7 "+Math.round(le(t,f))+" m \xB7 "+Math.ceil(f.life)+"s":"Yeti defeated":y?"\u2605 Secret whistle \xB7 "+Math.round(le(t,V.whistle))+" m":"",j("run").textContent=t.napalm?"NAPALM READY":t.streak===3?"NAPALM 3 / 4":t.strike?"STRIKE READY":"STREAK "+t.streak%3+" / 3";let p=Math.ceil(V.dropAt[_e]-V.time),_=V.squad.filter(P=>Ze(P.i,_e));j("reinforce").hidden=c||t.dead||!!t.climb||V.time<0||!Number.isFinite(p),j("reinforce").disabled=p>0,j("reinforce").textContent=(ze.touch?"":"U  ")+(_.length?"Squad \xD7 "+_.length+" \xB7 "+Math.ceil(_[0].until-V.time)+"s":p>0?"Squad "+p+"s":"Reinforce"),j("napalm").hidden=c||!t.napalm||t.dead,j("napalm").textContent=(ze.touch?"":"N  ")+"Napalm";let w=V.players.find(P=>!Ze(P.i,_e)&&P.air);j("launch").hidden=t.ride>=0||t.dead||!w&&!t.launcher,j("launch").textContent=(ze.touch?"":"5  ")+(t.launcher?"Primary":"Launcher"),j("blizzard").hidden=c||!t.strike||t.dead,j("blizzard").textContent=(ze.touch?"":"V  ")+"Blizzard";let S=Math.ceil(V.reloadAt[_e]-V.time),b=j("artillery");b.hidden=c||t.dead||V.time<0||!!t.climb||!Number.isFinite(S),b.disabled=S>0,b.textContent=(ze.touch?"":"X  ")+"Artillery"+(S>0?" "+S+"s":"");let v=V.bombs.find(P=>P.i===_e&&P.sticky),g=V.vehicles[v?.mount],M=c||t.dead||!!t.climb||V.time<0||t.frags==null;j("frag").hidden=M||t.ride>=0,j("frag").disabled=!t.frags||V.time<t.throwAt||!!t.shield||!!t.freeze,j("frag").textContent=(ze.touch?"":"6  ")+"Grenade \xD7 "+t.frags,j("plastic").hidden=M||t.ride>=0&&!v,j("plastic").disabled=v?V.time<v.at||!!g&&t.ride===v.mount:!t.charges||V.time<t.throwAt||!!t.shield||!!t.freeze,j("plastic").classList.toggle("armed",!!v),j("plastic").textContent=(ze.touch?"":"7  ")+(v?g&&t.ride===v.mount?"Exit to trigger":V.time<v.at?"Arming\u2026":"Detonate"+(g?" \xB7 "+(g.type==="heli"?"Heli":g.type==="tank"?"Tank":"Sled"):""):"C4 \xD7 "+t.charges);let E=V.bombs.find(P=>!Ze(P.i,_e)&&(P.sticky?P.mount>=0&&P.mount===t.ride:Math.hypot(le(P,t),P.y-t.y)<7)),R=Qs(V,t),I=V.barrages.find(P=>P.i===_e),N="",O=!1,L=V.fires.find(P=>!Ze(P.i,_e)&&Es(P,t)),H=V.storms.find(P=>!Ze(P.i,_e)&&le(t,P)<kn)||V.storms.find(P=>!Ze(P.i,_e));if(c)O=!0,N="Move to escape \xB7 "+Math.max(0,4+H.timer).toFixed(1)+"s";else if(E)O=!0,N=E.sticky?"Enemy C4 attached \xB7 Exit now":"Grenade \xB7 Move! "+Math.max(0,E.at-V.time).toFixed(1)+"s";else if(L&&!Dn(V,t)&&!t.air)O=!0,N="Napalm \xB7 Move off the line \xB7 "+(L.start>V.time?(L.start-V.time).toFixed(1)+"s":Math.ceil(L.end-V.time)+"s left");else if(R){O=!Dn(V,t)&&!t.shield&&!t.air;let P=R.shots[0].at-V.time;O&&e>=Hh&&(Hh=e+460,Tt(1260,610,.3,.33),Tt(840,410,.32,.17)),N="\u26A0 ARTILLERY \xB7 "+(O?"Move "+Math.ceil(js-le(t,R))+" m":"In cover")+" \xB7 "+(P>0?P.toFixed(1)+"s":6-R.landed+" left")}else t.air&&(V.players.some(P=>!Ze(P.i,_e)&&P.lock)||V.rockets.some(P=>P.target===_e))?(O=!0,N=(V.rockets.some(P=>P.target===_e)?"Missile inbound":"Enemy locking on")+" \xB7 Land or break sight"):H?(O=le(H,t)<kn&&!Dn(V,t),N="Blizzard \xB7 "+(O?"Move "+Math.ceil(kn-le(H,t))+" m to escape":"Clear")+(H.timer>0?" \xB7 "+H.timer.toFixed(1)+"s":"")):t.launcher?N=w?t.reload?"Reloading launcher":t.lock===1?"Locked \xB7 Fire":t.lock?"Hold fire \xB7 "+Math.floor(t.lock*100)+"%":"Aim at heli \xB7 Hold fire":"No airborne target":V.bear&&le(V.bear,t)<19&&V.bear.leave>V.time&&t.ride<0?(O=V.bear.target===_e,N="Polar bear \xB7 "+Math.ceil(le(V.bear,t))+" m \xB7 "+(O&&V.bear.swipe?"Dodge!":"Shoot to scare away")):I?N="Artillery \xB7 "+I.landed+" / 6 impacts":V.storms.length&&(N="Blizzard \xB7 "+(V.storms[0].timer>0?V.storms[0].timer.toFixed(1)+"s":"Impact"));j("warning").hidden=!N||t.dead,j("warning").textContent=N,j("warning").classList.toggle("danger",O);let B=d.roof>=0&&V.time>=0&&!t.dead&&!c,U=j("ascend");if(U.hidden=!B||t.aim&&t.roof>=0,B&&(U.textContent=(t.roof>=0?"\u2193  ":"\u2191  ")+d.label+(ze.touch?"":"  \xB7  E")),j("use").classList.toggle("ready",B),j("hint").textContent=B||t.dead?"":t.climb?d.label:t.reload?"RELOADING":d.label?(ze.touch?"Use \xB7 ":"E \xB7 ")+d.label:V.time<1&&!t.aim&&!ze.touch?"K view \xB7 L prone \xB7 E use \xB7 P manual":"",j("ammo").textContent=r.name+"  /  "+t.clips[s]+" \xB7 "+r.cap,j("order").hidden=t.tank,j("order").textContent=(ze.touch?"":"Q  ")+tr[t.trap]+" \xD7 "+t.kit,j("deviceHint").textContent=t.tank?"BOREAL 90 \xB7 MAIN GUN":["58 DMG + SLOW \xB7 3.6 M","REVEAL \xB7 9 M / 9 S","FREEZE \xB7 3 S","FALSE RADAR PING","RIG CLOSED DOOR"][t.trap],lt&&Xh(ln,lt,e),ze.touch){for(let[P,D]of[["scope",t.aim],["dash",ze.dash],["duck",t.low]])j(P).setAttribute("aria-pressed",String(D));j("use").textContent=o?"Exit":d.door>=0?"Door":B?t.roof>=0?"Down":"Climb":a?"Ride":"Use"}!c&&e-Wh>80&&(G_(t,n),Wh=e)}function mp(i){if(requestAnimationFrame(mp),!Vn)return;let e=Ye((i-tc)/1e3,0,.1);if(tc=i,cn&&ri){Zn&&(Zn.gain.value=0);return}if(!cn){if(!lt.connected)return;let n=i-qh;if(_e&&n>3e3&&!Ci&&V.win<0&&Ei("Waiting for the host\u2026"),!lt.modern&&n>25e3){lt.reset();return}if(!_e&&Ci)return}let t=Hn.read();if(_e){if(i>Zs&&!lt.busy&&(lt.send({type:"input",round:si,c:t}),Hn.spend(),Zs=i+33),Ci)return}else{Bo+=e,mi[0]=t;for(let n=1;n<mi.length;n++)i-ic[n]>550&&(mi[n]={yaw:V.players[n].yaw,pitch:V.players[n].pitch});for(;Bo>=1/60&&V.win<0;)if(cn&&(mi[1]=Pu(V)),Iu(V,1/60,mi),Bo-=1/60,Hn.spend(),lt)for(let n=1;n<mi.length;n++)for(let s of hp)mi[n][s]=!1;lt&&!V.ending&&(V.win>=0||i>Zs&&!lt.busy)&&(lt.send({type:"state",round:si,...up()})&&(Yh=V.id),Zs=i+(Ai.length>2?66:45))}V_(e,i),Js.draw(V,_e,ze,e),V.win>=0&&(V.ending=(V.ending||0)+e)>1.48&&k_()}requestAnimationFrame(mp);})();
