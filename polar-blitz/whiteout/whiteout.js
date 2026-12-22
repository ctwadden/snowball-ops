(()=>{function fu(){let i=1;return(e,t,n,s,r,o,a,c,l=32)=>{let u=e.position.x,f=e.position.y,h=e.position.z,p=Math.sin(t),x=Math.cos(t),v=Math.cos(n),m=Math.sin(n),g=-s*v*p+r*x,y=o-s*m,T=s*v*x+r*p,S=1;if(!a(u+g,f+y,h+T)){let M=0,b=1;for(let d=0;d<7;d++){let _=(M+b)/2;a(u+g*_,f+y*_,h+T*_)?M=_:b=_}S=M}return i=Math.min(S,i+Math.max(c,0)*2.8),i*s<Math.min(s*.68,s>9?7:4.25)?!1:(e.position.set(u+g*i,f+y*i,h+T*i),e.lookAt(u+l*p*v,f+l*m,h-l*x*v),!0)}}function du(i,e,t,n){let s=document.getElementById("perspective"),r=e+"-view",o;try{o=localStorage.getItem(r)}catch{}i.third=o?o==="third":e==="polar";function a(){s.textContent=i.third?"3P":"1P",s.title="Switch to "+(i.third?"first":"third")+" person (K)",s.setAttribute("aria-label",s.title)}function c(){if(t()){i.third=!i.third;try{localStorage.setItem(r,i.third?"third":"first")}catch{}a(),n(i.third?"Third person \xB7 Aim for first person":"First person")}}a(),s.onclick=c,addEventListener("keydown",l=>{l.code==="KeyK"&&!l.repeat&&c()})}function pu(i,e,t,n,s){let r=[],o=[],a=[[31,177],[-20,70],[-58,63],[[19,26],[9,30],[12,29]][i]];for(let[c,[l,u]]of a.entries())for(let f of[1,-1]){let T=function(S,M,b,d,_,A,E="wall"){let I={x:p+S,z:x+M,w:b/2,d:d/2,h:A,base:_,k:E,hut:g};(E==="roof"?t:e).push(I),y.parts.push(I)},h=e.findIndex(S=>S.x===f*l&&S.z===f*u&&["radar","lab","shed","lodge"].includes(S.k));if(h<0)throw Error("Missing armory site");let{x:p,z:x,w:v,d:m}=e.splice(h,1)[0],g=r.length,y={id:g,x:p,z:x,w:v,d:m,j:f,hp:200,parts:[]};r.push(y);for(let S of[-1,1]){let M=S*(m-.22),b=S*(v-.22);n.push({x:p,z:x+M,w:2,d:.25,h:3,base:0,k:"door",hut:g,open:!1,j:S}),T(0,M,4,.44,3,4.15,"lintel");for(let d of[-1,1]){let _=v-2,A=d*(2+_/2);T(A,M,_,.44,0,1.07,"sill"),T(A,M,_,.44,2.44,4.15,"lintel");for(let E of[-1,1])T(A+E*(_/2-.31),M,.62,.44,1.07,2.44,"lintel");T(b,d*(m+2)/2,.44,m-2,0,4.15)}T(b,0,.44,4,0,1.07,"sill"),T(b,0,.44,4,2.44,4.15,"lintel")}T(0,0,2*v+.4,2*m+.4,4.15,4.56,"roof"),T(-f*2.25,-f*1.3,.38,3.35,0,2.62,"partition"),s.push({x:p-3*f,z:x-2*f,y:0,cool:0,hut:g}),o.push({x:p+3*f,z:x-f,y:0,k:c%2?9:8,at:0})}for(let c of[1,-1])o.push({x:-4*c,z:182*c,y:0,k:7,at:0}),o.push({x:-29*c,z:45*c,y:0,k:7,at:0});return{huts:r,loot:o}}function mu(i,e){if(!(e.ride>=0||e.climb||e.dead||e.roof>=0))return i.loot.find(t=>t.at<=i.time&&(t.k!==7||!e.cannon)&&ce(e,t)<2.4&&Et(i,e,t,1.25,1.25))}function pc(i,e){return i.huts.find(t=>t.hp&&Math.abs(e.x-t.x)<t.w&&Math.abs(e.z-t.z)<t.d&&e.y<4)}function gu(i,e,t,n,s){t.at=i.time+(t.k===7?45:30),t.k===7?e.cannon=!0:(e.rare=t.k,e.special=!0),e.launcher=!1,e.lock=0,e.reload=0,e.cd=.26,e.clips[t.k]=s[t.k].cap,n(i,"message",e.i,{text:t.k===7?"Cannon packed \xB7 Mount on snow or a roof":s[t.k].name+" \xB7 Added to weapon cycle"})}function xu(i,e,t){if(!e.cannon||e.ride>=0||e.dead||e.climb)return;let n=s=>t(i,"message",e.i,{text:s});if(!e.mounted&&e.freeze)return n("Frozen \xB7 Wait to mount");e.mounted=!e.mounted,e.cd=e.mounted?.83:.37,e.reload=0,e.aim=!1,e.launcher=!1,e.lock=0,e.lean=0,e.camo=e.blend=e.shield=0,e.prone=e.low=!1,n(e.mounted?"Cannon braced \xB7 Pack to move":"Cannon packed")}function js(i,e,t,n,s,r){for(let o of i.huts){if(!o.hp)continue;let a=Math.max(0,Math.abs(e.x-o.x)-o.w),c=Math.max(0,Math.abs(e.z-o.z)-o.d),l=Math.max(0,e.y-4.65,-e.y);if(Math.hypot(a,c,l)>n)continue;let u=Math.max(0,o.hp-t);if(i.structure(o.id,u),u)r(i,"message",s,{text:"Armory hit \xB7 "+u+" / 200"});else{r(i,"collapse",s,{x:o.x,y:1.6,z:o.z,hut:o.id});for(let f of i.players)!f.off&&!f.dead&&ce(f,o)<10&&r(i,"message",f.i,{text:"Roof gone \xB7 Find new cover"})}}}function yu(i){return{sites:i.huts.map(e=>e.hp),stock:i.loot.map(e=>e.at)}}function _u(i,e){e.sites?.forEach((t,n)=>i.structure(n,t)),e.stock?.forEach((t,n)=>i.loot[n].at=t)}var $o=88,Bn=200,mc=186,vu=[-40,-46,-38],Ip=[24,22,26];function Pp(i){let e=[];for(let t of[1,-1])e.push({x:t*vu[i],z:128*t,d:Ip[i],w:14,j:t,name:["Blue Hollow","Freight Cut","Wolf Hollow"][i]}),e.push({x:73*t,z:[52,55,50][i]*t,d:[17,20,19][i],w:12,j:t,name:["Signal Gap","Salt Grotto","Fox Den"][i]});return e}function Ln(i,e,t=0){let n=Math.abs(e);if(n<=96||n>=160)return 0;let s=i*Math.sign(e),r=(n-96)*Math.PI/64,o=Math.sin(r),a=t===2?18*Math.sin(r*2):t===1?-10:3,c=(u,f)=>Math.max(0,1-Math.abs(s-a-u)/f);return Math.max(0,Math.min(1,(Math.abs(s-vu[t])-10)/15))*o*o*((t===2?23:t===1?19:21)*c(45,36)+(t===1?13:11)*c(-64,27)-4*c(0,22)+1.7*Math.sin(.21*s+2*r)*Math.cos(3*r))}var jn=["Kestrel Relay","Drift Terminal","Ghost Pass"],gc=["Daybreak \u2022 Satellite array and a central transmitter hall","Blue hour \u2022 Freight cranes, stacked containers and loading bays","Overcast \u2022 Timber cabins, rock cuts and a forest road"];function lt(i,e,t=0){let n=e*Math.sign(i);return Math.abs(Math.abs(i)-48)<=5.1&&n>=37&&n<=65?Math.min(5,(65-n)*5/18):Ln(i,e,t)}var Lp={sled:100,heli:320,tank:480},Mu={sled:30,heli:45,tank:60},es={sled:"Snowmobile",heli:"Helicopter",tank:"Tank"};function jo(i){let e=[],t=[],n=[],s=[],r=[],o=[],a=[],c=[],l=(y,T,S,M,b,d,_=0)=>e.push({x:y,z:T,w:S/2,d:M/2,h:b,k:d,base:_}),u=(y,T,S,M,b,d)=>{for(let _ of[1,-1])l(y*_,T*_,S,M,b,d)},f=(y,T,S=6,M=2.6,b=2.7)=>u(y,T,S,M,b,"freight"),h=(y,T,S=6,M=1,b=1.06)=>u(y,T,S,M,b,"barrier"),p=(y,T,S=11,M=9,b=5.8,d=["lab","shed","lodge"][i])=>u(y,T,S,M,b,d),x=y=>y.forEach(([T,S])=>u(T,S,2,2,10,"pine"));for(let y of[1,-1]){let T=(S,M,...b)=>l(y*S,y*M,...b);for(let[S,M,b]of[["sled",-7,177],["heli",12,176]])n.push({x:y*M,z:y*b,y:0,yaw:y===1?0:Math.PI,type:S,driver:-1,hp:100,respawn:0,speed:0,ox:y*M,oz:y*b}),o.push({x:y*M,z:y*b,type:S});for(let[S,M]of[[-42,175],[43,145],[-49,119],[14,86],[-36,61],[31,25],[72,4],[-20,17]])r.push({x:y*S,z:y*M,cool:0});for(let[S,M]of[[-27,43],[28,89],[-24,172]]){let b=(_,A,...E)=>T(S+_,M+A,...E),d=c.length;s.push({x:S*y,z:M*y,type:"bunker"}),c.push({x:S*y,z:M*y,j:y,h:4.49,lx:(S-8.2)*y,lz:M*y});for(let _ of[-4.5,4.5])b(_,-5,5,.7,4,"wall");b(0,-5,4,.7,1.08,"barrier"),b(0,-5,4,.7,4,"lintel",2.3),b(-6.65,0,.7,10,4,"wall"),b(6.65,-3,.7,4,4,"wall"),b(6.65,4,.7,2,4,"wall"),b(-4,5,6,.7,4,"wall"),b(5,5,4,.7,4,"wall"),b(-4,1,2,2,2,"case");for(let[_,A,E,I]of[[1,5,2,.34],[6.65,1,.34,2]])b(_,A,E*2,I*2,4,"lintel",3),a.push({x:(S+_)*y,z:(M+A)*y,w:E,d:I,h:3,base:0,k:"door",roof:d,open:!1});t.push({x:S*y,z:M*y,w:7.25,d:5.3,h:4.4,base:4,k:"roof"});for(let _ of[-3.35,3.35])t.push({x:(S+_)*y,z:(M-4.85)*y,w:3.32,d:.25,base:4.4,h:5.42,k:"parapet",roof:d});t.push({x:(S+3.9)*y,z:(M+2)*y,w:1.3,d:1.1,base:4.4,h:6.28,k:"case",roof:d})}s.push({x:48*y,z:39*y,type:"deck"}),T(48,37,10.4,.55,5.96,"rail"),T(44.5,40,2,3,7.1,"case",5),T(51.3,45,2,2,7.1,"case",5);for(let S of[43,53]){T(S,42,.56,10,5.97,"rail");for(let M=0;M<9;M++)T(S,48+M*2,.56,2,5-(M+.5)*5/9+1.1,"rail")}}p(31,177,14,12,7),p(-60,180,11,12,7),p(64,168,10,12,7,i===0?"radar":i===1?"shed":"lodge"),f(1,163,11,3);for(let y of[1,-1])l(0,163*y,24,2.9,5.4,"lintel",2.62);h(-10,166),f(18,159,3,8),f(-55,163,7),f(-12,89,10),h(-45,90,8),h(60,87,10),x([[-38,188],[47,182],[73,188],[-76,168],[-36,154],[55,155],[-65,94],[80,92],[9,103],[-29,115],[25,136],[-72,144],[70,111],[-78,128],[57,137],[-56,132]]);for(let[y,T,S,M,b]of[[-36,107,6,6,5],[31,111,7,8,6],[71,132,7,11,5],[-61,149,7,8,5],[-15,138,5,9,4],[14,122,4,7,4],[48,151,5,5,3],[-45,124,3,3,2.4]])u(y,T,S,M,b,"rock");if(i===2&&x([[-14,116],[34,126],[65,131],[30,145],[42,135],[-62,117],[-27,129],[-16,153],[78,117],[-42,145],[8,142],[26,103],[69,146],[-77,105],[-30,145]]),i===1&&(f(-5,109,9),f(18,144,8),f(6,128,3,9),f(-30,93),u(-64,165,3,4,12,"crane")),i===0&&(p(-59,85,11,10,7,"radar"),f(-12,144,9),h(6,116,7)),p(-20,70,11,10,6),p(30,69,12,10,6),f(1,55,11,3),h(-10,56,6),f(20,50,3,10),f(-43,52,6),p(65,47,11,14,7),p(-58,63,13,9),h(63,31,9),f(-71,48,9),h(32,43,6),f(-12,34,3,7),x([[-37,73],[40,80],[63,71],[-76,69],[78,39],[-56,43],[36,52],[-41,34],[75,15],[-65,28]]),i===0)p(19,26,14,12,8,"radar"),p(-10,18,9,12,5),p(-66,16,12,12,7,"radar"),p(57,7,9,18,5),f(3,34,3,12),f(37,11,5,10),h(-21,7),h(7,16,3,7),f(-34,23,5,3),f(68,22,8),f(78,0,3,12),u(10,0,2,10,6,"wall"),u(4,6,4,2,2,"case"),t.push({x:0,z:0,w:11.3,d:5.6,h:6.4,base:6,k:"roof"}),x([[31,34],[-38,5],[-15,25],[61,20],[-75,10]]);else if(i===1){p(9,30,13,9,7),p(-65,10,12,15,8);for(let y of[[-15,22,11,3,5.4],[-7,14,3,12],[1,21,3,10],[10,14,11,3],[20,5,3,13,5.4],[10,3,3,12],[-32,16,3,13],[36,27,3,11,5.4],[61,21,11,3],[57,10,3,11],[75,27,3,13],[74,8,11,3],[34,4,4,9]])f(...y);for(let y of[[-14,6],[5,8],[-37,28],[28,15],[-53,23]])h(...y);u(40,0,3,4,12,"crane")}else{for(let y of[[12,29],[27,11],[-17,11],[64,11],[-63,33],[-38,17]])p(...y);for(let y of[[-23,24,5,10,4],[5,6,6,7,4.6],[35,32,6,9,6],[59,25,8,7,4],[79,19,7,14,5],[10,17,4,4,3],[-35,7,7,6,4],[-12,24,6,5,4]])u(...y,"rock");x([[0,27],[3,23],[-6,29],[16,5],[33,22],[39,12],[-29,6],[23,35],[68,26],[57,5],[79,7],[-41,24],[-41,15],[-16,3],[-7,16],[28,26],[-56,15],[-71,15],[-70,10]])}for(let y of[1,-1]){let T=-14*y,S=180*y;n.push({x:T,z:S,y:0,yaw:y===1?0:Math.PI,type:"tank",driver:-1,respawn:0,speed:0,ox:T,oz:S}),o.push({x:T,z:S,type:"tank"})}for(let y of n)y.max=Lp[y.type],y.hp=y.max,y.type==="heli"&&(y.flares=1,y.jam=0);for(let y of[1,-1]){let T=(i===2?13:12)*y,S=(i===2?69:70)*y,M=14.5,b=c.length;c.push({x:T,z:S,h:M,j:y,tower:!0,lx:T-8.2*y,lz:S,rx:T+8.2*y}),s.push({x:T,z:S,type:"tower"}),t.push({x:T,z:S,w:7.25,d:5.3,h:M-.09,base:M-.6,k:"roof"});for(let d of[-1,1]){t.push({x:T,z:S+d*4.95,w:7.14,d:.24,h:M+1,base:M-.15,k:"parapet",roof:b});for(let _ of[-1,1])l(T+d*6,S+_*4,.74,.74,M-.6,"pylon"),t.push({x:T+d*6.92,z:S+_*3.1,w:.22,d:1.78,h:M+1,base:M-.1,k:"parapet",roof:b})}t.push({x:T+3*y,z:S+1.9*y,w:1.36,d:1,h:M+2.13,base:M-.1,k:"case",roof:b})}for(let{x:y,z:T}of e.filter(S=>S.k==="crane")){let M=c.length;c.push({x:y,z:T,h:14.15,j:1,crane:!0,lx:y,lz:T+4.4,rx:y,rz:T-4.4}),t.push({x:y,z:T,w:3.65,d:3.65,base:14.15-.52,h:14.15-.09,k:"roof"});for(let b of[-1,1]){t.push({x:y+b*3.52,z:T,w:.13,d:3.6,base:14.15-.1,h:14.15+.92,k:"parapet",roof:M});for(let d of[-1,1])t.push({x:y+d*2.35,z:T+b*3.52,w:1.25,d:.13,base:14.15-.1,h:14.15+.92,k:"parapet",roof:M})}}let v=Pp(i);for(let y of v)e=e.filter(T=>Math.abs(T.x-y.x)>y.w+T.w+1||Math.abs(T.z-y.z)>y.d+T.d+5),r=r.filter(T=>Math.abs(T.x-y.x)>y.w+1||Math.abs(T.z-y.z)>y.d+2),r.push({x:y.x+7*y.j,z:y.z,cool:0});let{huts:m,loot:g}=pu(i,e,t,a,r);for(let y of e){let T=Ln(y.x,y.z,i);T&&(y.h+=T,y.base=T-3,y.slope=!0)}for(let y of r)y.y=lt(y.x,y.z,i);for(let y of v){let T=(S,M,b,d)=>l(y.x+S*(y.w+M)/2,y.z+b,y.w-M,2*d,7,"cliff",-3);T(-y.j,5.8,0,y.d),T(y.j,9.5,0,5);for(let S of[-1,1])T(y.j,5.8,S*(y.d+5)/2,(y.d-5)/2),l(y.x+S*4.25,y.z+S*y.d*.48,3.1,4,2.75,"spire");for(let S=0;S<8;S++){let M=(S+.5)/4-1;t.push({x:y.x,z:y.z+M*y.d,w:y.w,d:y.d/8,h:9+15*(1-Math.abs(M)),k:"vault",base:6})}}return{map:i,caves:v,walls:e,ceilings:t,vehicles:n,posts:s,med:r,pads:o,doors:a,roofs:c,huts:m,loot:g,solid:e.concat(t,a),structure(y,T){let S=m[y];if(!S||S.hp===T)return;let M=!!S.hp!=!!T;if(S.hp=T,!M)return;let b=d=>d.hut==null||m[d.hut].hp;this.walls=e.filter(b),this.ceilings=t.filter(b);for(let d of a)d.hut===y&&(d.broken=!T,T||(d.open=!0));this.solid=this.walls.concat(this.ceilings,a),this.traps&&(this.traps=this.traps.filter(d=>!a[d.door]?.broken)),Ko.delete(this)}}}function en(i,e,t,n=.45,s=!1){return Math.abs(e)>$o-n||Math.abs(t)>Bn-n||!s&&i.doors.some(r=>!r.open&&Math.abs(r.x-e)<r.w+n&&Math.abs(r.z-t)<r.d+n)||i.walls.some(r=>r.k!=="lintel"&&Math.abs(r.x-e)<r.w+n&&Math.abs(r.z-t)<r.d+n)}var ce=(i,e)=>Math.hypot(i.x-e.x,i.z-e.z),qt=(i,e)=>Math.atan2(e.x-i.x,i.z-e.z),Ye=(i,e,t)=>Math.min(t,Math.max(e,i)),Dn=i=>Math.atan2(Math.sin(i),Math.cos(i));function ts(i,e,t,n,s,r,o,a=260,c=0,l=null){let u=null,f=a;for(let h of i.solid){if(h.open)continue;let p=h.x-e,x=h.z-n,v=h.w+c,m=h.d+c;if(Math.abs(p)>Math.abs(s)*f+v||Math.abs(x)>Math.abs(o)*f+m)continue;let g=0,y=f;if(s){let T=(p-v)/s,S=(p+v)/s;g=Math.max(g,Math.min(T,S)),y=Math.min(y,Math.max(T,S))}if(!(g>y)){if(o){let T=(x-m)/o,S=(x+m)/o;g=Math.max(g,Math.min(T,S)),y=Math.min(y,Math.max(T,S))}if(!(g>y)){if(r){let T=(h.base-t)/r,S=(h.h-t)/r;g=Math.max(g,Math.min(T,S)),y=Math.min(y,Math.max(T,S))}else if(t<h.base||t>h.h)continue;g<=y&&(f=g,u=h)}}}if(t+Math.min(0,f*r)<25){for(let h=0;h<f;h+=.75)if(t+h*r<Ln(e+h*s,n+h*o,i.map)-.001){let p=Math.max(0,h-1),x=h;for(let v=0;v<6;v++){let m=(p+x)*.5;t+r*m<Ln(e+m*s,n+m*o,i.map)?x=m:p=m}f=x,u=null;break}}if(r<0||t<5)for(let h of[-1,1]){let p=(5-t)/r;p>0&&p<f&&Math.abs(e+s*p-48*h)<5.1&&h*(n+o*p)>=37&&h*(n+o*p)<=47&&(f=p,u=null),p=(5*(65-h*n)-18*t)/(18*r+5*h*o),p>0&&p<f&&Math.abs(e+s*p-48*h)<5.1&&h*(n+o*p)>=47&&h*(n+o*p)<=65&&(f=p,u=null)}if(l&&f<a){let h=e+s*f,p=t+r*f,x=n+o*f;if(u){let v=u,m=Math.abs(Math.abs(h-v.x)-v.w),g=Math.abs(Math.abs(x-v.z)-v.d),T=Math.min(Math.abs(p-v.h),Math.abs(p-v.base))<Math.min(m,g)?"y":m<g?"x":"z";l.face=T==="x"?Math.sign(h-v.x):T==="y"?p>=(v.base+v.h)/2?2:-2:3*Math.sign(x-v.z),l.kind=l.face===2?"snow":v.k}else l.kind="snow",l.face=2}return f}function Et(i,e,t,n,s,r=0){let o=ce(e,t)||.001;return ts(i,e.x,n,e.z,(t.x-e.x)/o,(s-n)/o,(t.z-e.z)/o,o,r)>=o-.01}var Ko=new WeakMap;function ns(i,e,t){let n=v=>{let m=v.x-e.x,g=v.z-e.z;for(let y of i.walls){if(y.k==="lintel")continue;let T=y.w+.45,S=y.d+.45,M=y.x-e.x,b=y.z-e.z;if(!(Math.abs(M)>T+Math.abs(m)||Math.abs(b)>S+Math.abs(g))&&Math.abs(M-m*.5)<=T+Math.abs(m*.5)&&Math.abs(b-g*.5)<=S+Math.abs(g*.5)&&Math.abs(M*g-b*m)<T*Math.abs(g)+S*Math.abs(m))return!1}return!0};if(n(t))return qt(e,t);let s=177,r=s*(Bn*2+1),o=v=>v%s-88,a=v=>Math.floor(v/s)-Bn;if(!Ko.has(i)){let v=new Uint8Array(r);v.fill(1);for(let m=0;m<r;m++)(Math.abs(o(m))===88||Math.abs(a(m))===Bn)&&(v[m]=0);for(let m of i.walls)if(m.k!=="lintel")for(let g=Math.ceil(m.z-m.d-.49);g<=m.z+m.d+.49;g++)for(let y=Math.ceil(m.x-m.w-.49);y<=m.x+m.w+.49;y++)v[(g+Bn)*s+y+88]=0;Ko.set(i,{free:v,prev:new Int32Array(r),q:new Int32Array(r)})}let{free:c,prev:l,q:u}=Ko.get(i),f=Math.round(e.x)+88+(Math.round(e.z)+Bn)*s,h=1,p=f,x=1/0;u[0]=f,l.fill(-1),l[f]=f;for(let v=0;v<h;v++){let m=u[v],g=(o(m)-t.x)**2+(a(m)-t.z)**2;if(g<x&&(x=g,p=m,x<1))break;for(let y=0;y<4;y++){let T=m+(y===0?1:y===1?-1:y===2?s:-s);c[T]&&l[T]===-1&&(l[T]=m,u[h++]=T)}}for(;p!==f;){let v={x:o(p),z:a(p)};if(l[p]===f||ce(e,v)<24&&n(v))return qt(e,v);p=l[p]}return qt(e,t)}var Ze=(i,e)=>(i&1)===(e&1),Qo=i=>i%2?-1:1,Qs=i=>(i%2?"Ember":"Frost")+" "+(1+(i>>1)),Es=(i,e)=>i.hold?Math.floor(i.clock[e%2]+1e-7):i.players.reduce((t,n)=>t+(Ze(e,n.i)?n.score:0),0),Nn={x:0,z:0,r:13};function bu(i,e){if(!i.hold||i.win>=0)return;let t=0;for(let n of i.players)!n.off&&!n.dead&&!n.shield&&!n.climb&&n.ride<0&&n.y<3&&ce(n,Nn)<=Nn.r&&(t|=1<<n.i%2);if(i.control=t,t===1||t===2){let n=t-1;i.clock[n]=Math.min(60,i.clock[n]+e),i.clock[n]>=60-1e-7&&(i.clock[n]=60,i.win=n)}}function Tn(i,e,t=!1,n=!1){let s,r=1/0;for(let o of i.players)if(!Ze(e.i,o.i)){let a=ce(e,o)+(o.off?5e3:o.dead?3e3:o.shield?2e3:0)+(n&&!o.air?1300:0);t&&(a+=310*Math.abs(Dn(qt(e,o)-e.yaw))),a<r&&(r=a,s=o)}return s}var xc=i=>i.crane?"crane":i.tower?"sniper tower":"bunker";function ea(i,e,t,n=!1){let s=i.roofs[t];if(!s)return null;let r=e.roof>=0,o=e.x-s.x,a=e.z-s.z,c=s.crane?1.5:7,l=s.crane?2:5.35,u=Math.hypot(Math.max(0,Math.abs(o)-c),Math.max(0,Math.abs(a)-l)),f=e.gun===1?12:6;if(r?e.roof!==t:u>f||!s.crane&&!s.tower&&Math.abs(o)<7&&Math.abs(a)<5.32)return null;let h=[];function p(x,v,m,g,y=!1){let T={n:t,down:r,x:s.x+x,z:s.z+v,tx:s.x+m,tz:s.z+g,rope:n||!y,gap:u},S=ce(e,T);!r&&S>f+3||(T.cost=S-(y?2.5:0),h.push(T))}for(let x of[-1,1])if(s.crane){p(0,x*4.4,0,x*2.45,!0);let v=Ye(o,-2.64,2.64);p(v,x*4.4,v,x*2.35)}else if((s.tower||x===-s.j)&&p(x*8.2,0,x*5.65,0,!0),!r||n){for(let v of[Ye(a,-3.5,3.5),0,-2.6,2.6])p(x*8.25,v,x*5.85,v);for(let v of[Ye(o,-5.6,5.6),0,-3,3])p(v,x*6.45,v,x*3.6)}h.sort((x,v)=>x.cost-v.cost);for(let x of h)if(!en(i,x.x,x.z,.48)&&!(!r&&!Et(i,e,x,e.y+1,lt(x.x,x.z,i.map)+1,.33))&&!i.ceilings.some(v=>v.roof===t&&Math.abs(x.tx-v.x)<v.w+.46&&Math.abs(x.tz-v.z)<v.d+.46))return x;return null}function yc(i,e,t=!1){if(e.ride>=0||e.dead||e.climb)return null;if(e.roof>=0)return ea(i,e,e.roof,t);let n=null;for(let s=0;s<i.roofs.length;s++){if(ce(i.roofs[s],e)>22)continue;let r=ea(i,e,s,t);r&&(!n||r.gap<n.gap)&&(n=r)}return n}function ta(i,e){if(!e)return!1;let t=e.rope;return i.climb={...e,elapsed:0,duration:t?.98:1.55,ox:i.x,oz:i.z,oy:i.y},i.low=i.prone=!1,i.lean=0,i.aim=!1,i.shield=0,i.blend=0,!0}function _c(i,e,t){let n=e.climb,s=i.roofs[n.n];n.elapsed+=t;let r=Math.min(1,n.elapsed/n.duration),o=n.down?1-r:r,a=(h,p,x)=>h+(p-h)*Ye(x,0,1),c=lt(n.x,n.z,i.map),l=o/.24,u=(o-.79)/.21;e.x=a(a(n.down?n.x:n.ox,n.x,l),n.down?n.ox:n.tx,u),e.z=a(a(n.down?n.z:n.oz,n.z,l),n.down?n.oz:n.tz,u);let f=s.h+(n.rope?1.07:.15);e.y=a(a(a(n.down?c:n.oy,c,l),f,(o-.24)/.55),s.h,u),r>=1&&(e.roof=n.down?-1:n.n,e.climb=null,e.y=n.down?c:s.h)}var Su=75,Dp=3.2,Np=.46,er=16,vc=[[0,0],[-6,-3],[5,4],[0,-7],[-4,6],[7,-2]];function Cs(i){return Number.isFinite(i?.x)&&Number.isFinite(i?.z)&&Math.abs(i.x)<=88&&Math.abs(i.z)<=200}function wu(i,e){return{x:Math.round(Ye(i,0,1)*176-88),z:Math.round(Ye(e,0,1)*400-200)}}function Tu(i,e,t){let n=vc.map(([s,r],o)=>{let a=Ye(t.x+s,-88,88),c=Ye(t.z+r,-200,200),l=lt(a,c,i.map);for(let u of i.solid)!u.open&&u.k!=="pine"&&Math.abs(u.x-a)<=u.w&&Math.abs(u.z-c)<=u.d&&(l=Math.max(l,u.h));return{x:a,z:c,y:l,at:i.time+Dp+o*Np}});return{i:e,x:t.x,z:t.z,shots:n,landed:0}}function tr(i,e){return i.barrages.find(t=>t.i%2!==e.i%2&&ce(e,t)<er)}var Up=(i,e=!1)=>Ye(.285-i*.0045,.06,.26)*(e?.72:1);function Fp(i,e,t){let n=ce(e,t);if(n>52)return e.wing=null,t;if(!e.slot)return n>22?t:null;if(!e.wing||ce(e.wing.origin,t)>11||e.wing.id!==t.i){let s=qt(i.players[e.i],t),r=e.slot===1?-1:1,o=Math.cos(s)*r,a=Math.sin(s)*r;e.wing=null;for(let c of[17,12,21,8])for(let l of[4,11,-6]){let u={x:t.x+o*c+a*l*r,z:t.z+a*c-o*l*r};if(en(i,u.x,u.z,.85))continue;let f=Et(i,u,t,lt(u.x,u.z,i.map)+1.4,t.y+1.2);if((!e.wing||f)&&(e.wing={...u,id:t.i,origin:{x:t.x,z:t.z}}),f)return e.wing}}return e.wing&&ce(e,e.wing)>2?e.wing:null}var Au=new WeakMap,Rs=(i,e)=>Math.abs(e.x-i.x)<=17&&Math.abs(e.z-i.z)<=5,Op=(i,e)=>!en(i,e.x,e.z,1.15)&&!i.ceilings.some(t=>Math.abs(t.x-e.x)<t.w+1&&Math.abs(t.z-e.z)<t.d+1)&&!i.vehicles.some(t=>!t.respawn&&ce(t,e)<4)&&!i.players.some(t=>ce(t,e)<(t.i===e.i?3:10))&&!i.fires.some(t=>Rs(t,e));function zp(i,e,t){let n=[];for(let s=0;s<3;s++){let r=!1;e:for(let o of[6,11,15,20,26,33,42])for(let a=0;a<24;a++){let c=s*2.094+a*.262,l=t.x+o*Math.cos(c),u=t.z+o*Math.sin(c);if(!(!Op(i,{x:l,z:u,i:e})||n.some(f=>ce(f,{x:l,z:u})<5))){n.push({i:e,slot:s,x:l,z:u,y:lt(l,u,i.map)+27+3*s,hp:65,until:i.time+65,yaw:e?Math.PI:0,air:!0,walk:0,hit:0,next:0,think:0}),r=!0;break e}}if(!r)return[]}return n}function Eu(i,e,t,n){let s=e.i;if(Cs(t.drop)&&i.dropAt[s]<=i.time){let r=zp(i,s,t.drop);if(r.length!==3){n(i,"message",s,{text:"No clear drop zone \xB7 Choose open snow"});return}for(let o of i.players)Ze(o.i,s)&&(i.dropAt[o.i]=i.time+90);i.squad.push(...r),n(i,"drop",s,{x:t.drop.x,z:t.drop.z})}if(Cs(t.burn)&&e.napalm){if(i.fires.some(a=>Ze(s,a.i))){n(i,"message",s,{text:"Team napalm already active \xB7 Charge saved"});return}e.napalm=!1;let r=Ye(t.burn.x,-71,71),o=Ye(t.burn.z,-195,195);i.fires.push({x:r,z:o,i:s,start:i.time+2.4,end:i.time+11.4,next:i.time+2.4,lit:!1}),n(i,"napalm",s,{x:r,z:o})}}function is(i,e,t,n){e.hp<=0||(e.hp=Math.max(0,e.hp-t),e.hit=.22,n(i,"trooper",e.i,{x:e.x,y:e.y+1,z:e.z,down:!e.hp}))}function Cu(i,e,{log:t,damage:n,eye:s,concealed:r,whiteout:o,sheltered:a,destroy:c}){i.fires=i.fires.filter(l=>{if(i.time>=l.end)return!1;if(i.time<l.next)return!0;if(!l.lit){l.lit=!0;for(let f of[-12,0,12])t(i,"burst",l.i,{x:l.x+f,y:lt(l.x+f,l.z,i.map),z:l.z})}l.next+=.5;let u=f=>Rs(l,f)&&Math.abs(f.y-lt(f.x,f.z,i.map))<2.7&&!a(i,f);for(let f of i.players)!Ze(f.i,l.i)&&u(f)&&n(i,f.i,18,l.i,"Napalm");for(let f of i.squad)!Ze(f.i,l.i)&&u(f)&&is(i,f,18,t);for(let f of i.vehicles)!f.respawn&&f.driver<0&&u(f)&&(f.hp=Math.max(0,f.hp-18),f.hp||c(i,f,l.i));return!0});for(let l of i.squad){if(l.until<=i.time||!l.hp)continue;let u=Tn(i,l);if(l.hit=Math.max(0,l.hit-e),l.air){let h=lt(l.x,l.z,i.map);l.y=Math.max(h,l.y-6.5*e),l.y===h&&(l.air=!1,l.next=i.time+.65+.3*l.slot);continue}if(i.time>=l.think){l.think=i.time+.26+l.slot*.035;let h=o(i,l),p=g=>!h&&ce(l,g)<65&&Et(i,l,g,l.y+1.5,g===u?s(g)-.18:g.y+.96),x=i.players.filter(g=>!Ze(g.i,l.i)&&!g.dead&&!g.off&&!g.shield&&!r(l,g)&&!h&&ce(l,g)<55&&Et(i,l,g,l.y+1.5,s(g)-.18)).sort((g,y)=>ce(l,g)-ce(l,y)),v=!!x.length;v&&(u=x[0]);let m=i.squad.find(g=>!Ze(g.i,l.i)&&g.hp>0&&p(g));if(Au.set(l,v?u:m),l.dir=null,!h&&!u.dead&&!u.off&&!r(l,u)){let g=Fp(i,l,u);!g&&!v&&ce(l,u)>3&&(g=u),g&&(l.dir=ns(i,l,g))}}let f=Au.get(l);if(f&&i.players[f.i]===f&&(u=f),f&&f.hp&&!f.dead&&!f.shield&&(l.yaw=qt(l,f),l.next<=i.time)){l.next=i.time+1.12+Math.random()*.82;let h=f===u?s(f)-.22:f.y+1;if(o(i,l)||f===u&&r(l,u)||!Et(i,l,f,l.y+1.46,h))continue;let p=Math.random()<Up(ce(l,f),l.dir!=null);t(i,"squadFire",l.i,{x:l.x,y:l.y+1.46,z:l.z,X:f.x+(p?0:1.55*Math.cos(l.yaw)),Y:h+(p?0:.36),Z:f.z+(p?0:1.55*Math.sin(l.yaw))}),p&&(f===u?n(i,f.i,5,l.i,"Reinforcements",l):is(i,f,12,t))}if(l.dir!=null){f||(l.yaw+=Ye(Dn(l.dir-l.yaw),-e*8,e*8));let h=e*(7.2+l.slot*.4),p=Math.sin(l.dir)*h,x=-Math.cos(l.dir)*h;for(let v of i.squad)v!==l&&ce(v,l)<1.4&&(p+=(l.x-v.x)*e*2,x+=(l.z-v.z)*e*2);en(i,l.x+p,l.z,.4)||(l.x+=p),en(i,l.x,l.z+x,.4)||(l.z+=x),l.y=lt(l.x,l.z,i.map),l.walk+=e*10}}i.squad=i.squad.filter(l=>l.hp>0&&l.until>i.time)}function Ru({i,slot:e,x:t,y:n,z:s,yaw:r,air:o,hp:a,walk:c,hit:l,until:u}){return{i,slot:e,x:t,y:n,z:s,yaw:r,air:o,hp:a,walk:c,hit:l,until:u}}function Iu(i,e){let t=Math.sin(e.yaw),n=Math.cos(e.yaw);i.x=e.x+n*i.u-t*i.w,i.z=e.z+n*i.w+t*i.u,i.y=e.y+i.h}function Bp(i,e,t){for(let[n,s]of i.vehicles.entries()){if(s.respawn||ce(e,s)>4)continue;let r=s.type==="tank",o=s.type==="heli",a=Math.sin(s.yaw),c=Math.cos(s.yaw),l=e.x-s.x,u=e.z-s.z,f=c*l+a*u,h=c*u-a*l,p=e.y-s.y,x=r?2.05:o?1.38:.72,v=r?3.05:o?2.53:1.54,m=r?2.68:o?2.86:1.37;if(!(Math.abs(f)>x||Math.abs(h)>v||p>m||p<0))return e.sticky?(Math.abs(f)/x>Math.abs(h)/v?f=(Math.sign(f)||1)*(r?2.22:x):h=(Math.sign(h)||1)*(r?h>0?2.9:3.1:v),Object.assign(e,{u:f,w:h,h:Ye(p,.52,r?1.26:o?1.7:.83),mount:n,rest:!0}),Iu(e,s),t(i,"message",e.i,{text:"C4 attached \xB7 "+es[s.type]+" \xB7 Tap Detonate"}),!0):(e.at=i.time,!0)}return!1}function Pu(i,e,t,n,s){let r=i.bombs.find(f=>f.sticky&&f.i===e.i);if(t.plastic&&r){i.time>=r.at&&!(e.ride>=0&&e.ride===r.mount)&&(r.trigger=!0);return}if(e.ride>=0||i.time<e.throwAt||e.shield||e.freeze)return;let o=!!t.plastic;if(o?!e.charges:!e.frags)return;o?e.charges--:e.frags--;let a=o?13:20,c=Ye(e.pitch+(o?.1:.085),-1.35,1.49),l=a*Math.cos(c),u={i:e.i,sticky:o,x:e.x,y:n(e)-.18,z:e.z,vx:Math.sin(e.yaw)*l,vz:-Math.cos(e.yaw)*l,vy:a*Math.sin(c),at:i.time+(o?.45:1.8),mount:-1,rest:!1};e.throwAt=i.time+.66,e.cd=Math.max(e.cd,.38),e.camo=e.blend=0,e.last=i.time,i.bombs.push(u),s(i,"toss",e.i,{x:e.x,y:u.y,z:e.z,sticky:o})}function kp(i,e,t,n){e.vy-=16*t;let s=Math.hypot(e.vx,e.vy,e.vz),r=s*t;if(!s)return;let o=e.vx/s,a=e.vy/s,c=e.vz/s,l={},u=ts(i,e.x,e.y,e.z,o,a,c,r,.085,l),f=u<r?Math.max(0,u-.025):u;e.x+=f*o,e.y+=f*a,e.z+=f*c;let h=lt(e.x,e.z,i.map)+.115;if(!Bp(i,e,n)){if(!e.sticky)for(let p of i.players)p.i%2!==e.i%2&&!p.dead&&p.ride<0&&ce(e,p)<.62&&e.y>p.y&&e.y<p.y+(p.low?1.1:2)&&(e.at=i.time);if(e.y<=h||u<r||Math.abs(e.x)>=$o||Math.abs(e.z)>=Bn){let p=Math.abs(l.face)||2;if(e.y<=h&&(e.y=h,p=2),Math.abs(e.x)>=$o||Math.abs(e.z)>=Bn||e.sticky||s<4||e.bounced){e.rest=!0;return}e.bounced=!0,e.vx*=p===1?-.26:.31,e.vz*=p===3?-.26:.31,e.vy*=p===2?-.28:.36}}}function Gp(i,e,{log:t,damage:n,destroy:s}){let r=e.sticky?"C4":"Grenade";t(i,"burst",e.i,{x:e.x,y:e.y,z:e.z});let o=(c,l=1)=>{let u=Math.hypot(ce(e,c),e.y-c.y-l);return u>7||!Et(i,e,c,e.y,c.y+l)?0:Math.max(0,Math.round((e.sticky?180:145)*(1-u/7)))};for(let c of i.players)if(c.i%2!==e.i%2&&c.ride<0&&!c.dead){let l=o(c,c.low?.55:.95);l&&n(i,c.i,l,e.i,r,e)}for(let[c,l]of i.vehicles.entries()){if(l.respawn||l.driver===e.i)continue;let u=c===e.mount?l.max:o(l);u&&(l.driver>=0?n(i,l.driver,u,e.i,r,e):(l.hp=Math.max(0,l.hp-u))===0&&s(i,l,e.i))}for(let c of i.squad)if(c.i%2!==e.i%2&&c.hp){let l=o(c);l&&is(i,c,l,t)}js(i,e,e.sticky?200:55,e.sticky?1.6:3,e.i,t);let a=i.yeti;if(a?.hp&&a.owner%2!==e.i%2){let c=o(a,1.3);c&&(a.hp=Math.max(0,a.hp-c),a.hit=.22,a.hp||(a.fall=1.15,t(i,"slain",e.i,{x:a.x,y:a.y+.8,z:a.z})))}}function Lu(i,e,t){i.bombs.length&&(i.bombs=i.bombs.filter(n=>{let s=i.vehicles[n.mount];return s?.respawn||n.sticky&&i.players[n.i].dead?!1:(s?Iu(n,s):n.rest||kp(i,n,e,t.log),n.trigger||!n.sticky&&i.time>=n.at?(Gp(i,n,t),!1):!0)}))}function Du(i,e,t){if(!i.wild)return;let n=a=>!a.off&&!a.dead&&!a.shield&&!a.climb&&a.ride<0&&a.roof<0&&Math.abs(a.z)<161;if(!i.bear){if(i.time<i.wild)return;let a=i.caves.flatMap(l=>[-1,1].map(u=>({x:l.x,z:l.z+u*(l.d+1)}))).filter(l=>!en(i,l.x,l.z,1)&&i.players.every(u=>u.dead||ce(l,u)>23));if(!a.length){i.wild=i.time+8;return}let c=a[Math.floor(Math.random()*a.length)];i.bear={...c,den:c,y:lt(c.x,c.z,i.map),walk:0,yaw:0,swipe:0,next:i.time+1,leave:i.time+38,target:-1,think:0},t(i,"roar",-1,c)}let s=i.bear;if(i.time>=s.think){s.think=i.time+.38;let a=f=>f.ping&&i.time-f.ping.at<4,c=f=>ce(f,s)-(a(f)?32:0),l=i.time<s.leave&&i.players.filter(n).filter(f=>ce(f,s)<(a(f)?115:75)&&(!f.camo&&f.blend<1||a(f)||ce(f,s)<5)).sort((f,h)=>c(f)-c(h))[0];s.target=l?l.i:-1;let u=l||(i.time<s.leave?{x:0,z:0}:s.den);s.yaw=ns(i,s,u),s.still=ce(s,u)<2.4}if(i.time>=s.leave&&(ce(s,s.den)<3||i.time>s.leave+15)){i.bear=null,i.wild=i.time+35+Math.random()*40;return}let r=i.players[s.target],o=r&&n(r)&&ce(s,r)<3.15&&Math.abs(s.y-r.y)<2.2&&Et(i,s,r,s.y+1,r.y+1);if(s.swipe>0)s.swipe=Math.max(0,s.swipe-e),!s.swipe&&o&&(r.slow=Math.max(r.slow,1.35),r.hit=.25,r.blend=r.camo=0,r.hp=Math.max(1,r.hp-15),r.last=i.time,t(i,"message",r.i,{text:"Bear swipe \xB7 Slowed!"}));else if(o)s.yaw=qt(s,r),i.time>s.next&&(s.swipe=.85,s.next=i.time+4,t(i,"roar",r.i,{x:s.x,z:s.z}));else if(!s.still){let a=e*(r?8.4:6.6),c=s.x+Math.sin(s.yaw)*a,l=s.z-Math.cos(s.yaw)*a;en(i,c,s.z,.43)||(s.x=c),en(i,s.x,l,.43)||(s.z=l),s.y=lt(s.x,s.z,i.map),s.walk+=e*9}}var vn=[{name:"Vektor 32",type:"Assault rifle",cap:32,cd:.105,power:24,spread:.009,load:1.65,zoom:42},{name:"Lynx 6",type:"Sniper rifle",cap:6,cd:1.15,power:96,spread:.001,load:2.2,zoom:13},{name:"Mistral 45",type:"Submachine gun",cap:45,cd:.072,power:17,spread:.022,load:1.35,zoom:46},{name:"Ridge 8",type:"Shotgun",cap:8,cd:.74,power:19,spread:.076,load:1.9,zoom:51},{name:"Skylance",type:"Door gun",cap:60,cd:.14,power:20,spread:.017,load:2.65,zoom:37},{name:"Frostbite AA",type:"Anti-air launcher",cap:1,cd:.6,power:180,load:4,zoom:43},{name:"Boreal 90",type:"Tank cannon",cap:5,cd:1.52,power:128,spread:.0014,load:3.7,zoom:24},{name:"Atlas 12",type:"Tripod cannon",cap:12,cd:.35,power:79,spread:.003,load:3.4,zoom:30},{name:"Aurora 18",type:"Marksman rifle",cap:18,cd:.26,power:51,spread:.004,load:2.05,zoom:25},{name:"Tempest 60",type:"Light machine gun",cap:60,cd:.092,power:22,spread:.016,load:3.05,zoom:41}],ir=["Arc snare","Tracker beacon","Ice trap","Echo decoy","Door charge"],gt=i=>i.y+(i.ride>=0?i.air?1.12:i.tank?1.82:1.48:i.prone?.415:i.low?.72:1.63),Vp=["58 damage + slow \xB7 3.6 m","Marks enemy on radar for 9s \xB7 9 m","Freezes for 3s \xB7 3.6 m","Fakes enemy radar contact every 3s","70 damage when the enemy opens the door"],Uu=(i,e)=>({i,x:[0,-8,8][i>>1]*Qo(i),y:0,z:Qo(i)*mc,yaw:i%2?Math.PI:0,pitch:0,low:!1,prone:!1,lean:0,cannon:!1,mounted:!1,special:!1,rare:0,gun:e,clips:vn.map(t=>t.cap),cd:0,reload:0,hp:100,score:0,streak:0,strike:!1,napalm:!1,tank:!1,launcher:!1,lock:0,dead:0,shield:0,shot:0,walk:0,hit:0,ride:-1,air:!1,kit:4,frags:2,charges:1,throwAt:0,roof:-1,climb:null,cool:0,blinkAt:0,camo:0,blend:0,armour:0,rush:0,ir:0,irCool:0,freeze:0,trap:0,slow:0,scan:0,ping:null,seq:0,last:-20,life:0,aim:!1}),Fu=(i=0,e=[0,0])=>{let t={...jo(i),players:e.map((n,s)=>Uu(s,n)),time:-3,win:-1,events:[],id:0,bombs:[],traps:[],yeti:null,storms:[],rockets:[],barrages:[],hold:!1,control:0,clock:[0,0],reloadAt:e.map(()=>0),dropAt:e.map(()=>0),squad:[],fires:[]};return t.whistle=Vu(t),t};function Ke(i,e,t,n={}){i.events.push({k:e,i:t,id:++i.id,...n}),i.events.length>48&&i.events.shift()}var na=(i,e)=>i.vehicles.findIndex(t=>t.driver<0&&!t.respawn&&Math.abs(e.y-t.y)<2&&ce(t,e)<(t.type==="heli"?5.8:t.type==="tank"?4.6:3.5));function Mc(i,e,t,n,s){if(e.roof>=0){let o=i.roofs[e.roof],a=(u,f)=>!i.ceilings.some(h=>h.roof===e.roof&&Math.abs(h.x-u)<h.w+s&&Math.abs(h.z-f)<h.d+s),c=o.crane?3.12:6.7,l=o.crane?3.12:4.85;a(e.x+t,e.z)&&(e.x=Ye(e.x+t,o.x-c,o.x+c)),a(e.x,e.z+n)&&(e.z=Ye(e.z+n,o.z-l,o.z+l)),e.y=o.h;return}let r=Math.max(1,Math.ceil(Math.hypot(t,n)/.28));for(let o=0;o<r;o++)en(i,e.x+t/r,e.z,s)||(e.x+=t/r),en(i,e.x,e.z+n/r,s)||(e.z+=n/r);e.y=lt(e.x,e.z,i.map)}function Jr(i,e,t){e.respawn||(e.hp=0,e.respawn=Mu[e.type],Ke(i,"blast",t,{x:e.x,y:e.y,z:e.z,vehicle:e.type}))}function Ou(i,e,t=!1){let n=i.vehicles[e.ride];if(n){if(t)Jr(i,n,e.i);else{if(e.air&&(en(i,e.x,e.z,4.1)||Math.abs(e.z)<70&&lt(e.x,e.z,i.map)>0||i.ceilings.some(o=>Math.abs(o.x-e.x)<o.w+3&&Math.abs(o.z-e.z)<o.d+3))){Ke(i,"message",e.i,{text:"Land over open snow"});return}let s=e.air?4.2:e.tank?3.8:2.1,r;for(let o=0;o<12;o++){let a=e.yaw+o*Math.PI/6,c=e.x+Math.cos(a)*s,l=e.z+Math.sin(a)*s;if(!en(i,c,l,.63)&&Et(i,e,{x:c,z:l},lt(e.x,e.z,i.map)+.7,lt(c,l,i.map)+.7,.2)){r={x:c,z:l};break}}if(!r){Ke(i,"message",e.i,{text:"Move clear of cover to exit"});return}n.y=lt(n.x,n.z,i.map),Object.assign(e,r,{y:lt(r.x,r.z,i.map)})}n.driver=-1,n.speed=0,e.ride=-1,e.air=e.tank=!1,e.reload=0,e.cd=.3}}function Hp(i,e){if(e.ride>=0){Ou(i,e);return}let{door:t,roof:n,route:s,pickup:r}=ra(i,e);if(r)return gu(i,e,r,Ke,vn);if(t>=0)return Gu(i,t,e);if(n>=0)return ta(e,s);let o=na(i,e),a=i.vehicles[o];if(!a){Ke(i,"message",e.i,{text:"Move within 6 m of a tower, crane or bunker, or approach a door or vehicle"});return}e.launcher=!1,e.lock=0,e.camo=0,a.driver=e.i,e.ride=o,e.air=a.type==="heli",e.tank=a.type==="tank",e.flight=i.time,e.low=e.prone=!1,e.lean=0,e.reload=0,e.cd=.32,e.x=a.x,e.z=a.z,e.y=a.y,e.shield=0,Ke(i,"message",e.i,{text:e.air?"Auto climb \xB7 One set of flares per helicopter":e.tank?"Boreal 90 \xB7 Aim to zoom \xB7 Fire cannon":"Snowmobile  /  Steer with your aim"})}var rr=i=>i.tank?6:i.air?4:i.mounted?7:i.launcher?5:i.special?i.rare:i.gun;function ia(i,e,t){let n=i.players[e];if(!(!n||n.off===t))if(t){if(n.ride>=0){let s=i.vehicles[n.ride];s.y=lt(s.x,s.z,i.map),s.driver=-1,s.speed=0}i.whistle.owner===e&&(i.whistle={owner:-2,next:i.time+8}),i.bombs=i.bombs.filter(s=>s.i!==e),Object.assign(n,{off:!0,mounted:!1,hp:0,dead:2.8,ride:-1,air:!1,tank:!1,climb:null,streak:0})}else n.off=!1,n.dead=.1}function yi(i,e,t,n,s,r){let o=i.players[e],a=i.players[n];if(o.off||o.shield||o.dead||i.win!==-1||Ze(e,n))return;o.armour&&o.ride<0&&(t*=.5),o.camo=0;let c=i.vehicles[o.ride];c&&(t=Math.min(c.hp,Math.round(t)),c.hp-=t,c.hp||(o.hp=0)),o.blend=0,o.hit=.28,o.last=i.time,t=Math.round(t),c||(o.hp=Math.max(0,o.hp-t)),Ke(i,"hit",e,{source:n,value:t,kind:s,x:o.x,y:gt(o)-.35,z:o.z,from:qt(o,r||a),armoured:!!o.armour||!!c}),o.hp||(i.whistle.owner===e&&(i.whistle={owner:-2,next:i.time+8}),o.mounted=!1,o.fellFromAir=o.air,o.lock=0,o.streak=0,++a.streak%3===0&&(a.strike=!0),a.streak===4&&(a.napalm=!0),o.climb=null,Ou(i,o,!0),o.dead=2.8,a.score++,o.ping=null,Ke(i,"down",e,{source:n,kind:s}),!i.hold&&Es(i,n)>=7&&(i.win=n%2))}function Wp(i,e){if(e.ride>=0||!e.kit||e.shield){Ke(i,"message",e.i,{text:e.ride>=0?"Exit vehicle first":e.shield?"Wait for spawn shield":"Resupply at a field kit"});return}let t=e.trap===4?ra(i,e).door:-1;if(e.trap===4&&(!(t>=0)||i.doors[t].open||i.traps.some(s=>s.door===t))){Ke(i,"message",e.i,{text:"Stand beside a closed, unrigged bunker door"});return}let n=t>=0?i.doors[t]:e;if(i.traps.some(s=>ce(s,n)<2&&Math.abs(s.y-e.y)<1.8&&s.i===e.i)){Ke(i,"message",e.i,{text:"Move farther from your other device"});return}e.blend=0,e.kit--,i.traps.push({x:n.x,z:n.z,y:t>=0?1.22:e.y,door:t,i:e.i,type:e.trap,arm:1.2,life:75}),i.traps.filter(s=>s.i===e.i).length>4&&i.traps.splice(i.traps.findIndex(s=>s.i===e.i),1),Ke(i,"message",e.i,{text:ir[e.trap]+" \xB7 Arms in 1.2s"})}function kn(i,e){return!e.dead&&!e.shield&&i.storms.some(t=>!Ze(t.i,e.i)&&t.timer<=0&&ce(t,e)<Gn&&!Un(i,e))}function Is(i,e){return!!(e.camo||e.blend>=1)&&!i.ir&&!e.scan&&ce(i,e)>=6}function Xp(i,e){return e.gun===1&&!e.special&&!e.mounted&&!e.launcher&&e.ride<0&&!e.dead&&!e.climb&&!Un(i,e)}function qp(i,e,t,n,s,r){let o=i.type==="heli",a=i.type==="tank",c=Math.cos(i.yaw),l=Math.sin(i.yaw),u=o?1.44:a?2.1:.66,f=o?1.38:a?1.42:.58,h=o?2.65:a?3.1:1.48,p=e.x-i.x,x=e.z-i.z,v=(p*c+x*l)/u,m=(t-i.y-(o?1.62:a?1.27:.72))/f,g=(x*c-p*l+(o?.34:0))/h,y=(n*c+r*l)/u,T=s/f,S=(r*c-n*l)/h,M=y*y+T*T+S*S,b=v*y+m*T+g*S,d=v*v+m*m+g*g-1,_=b*b-M*d;return _<0?1/0:(-b-Math.sqrt(_))/M}function nr(i){return!i.lean||i.dead||i.ride>=0?i:{x:i.x+.5*i.lean*Math.cos(i.yaw),z:i.z+.5*i.lean*Math.sin(i.yaw)}}function Yp(i,e,t){let n=nr(e),s=Tn(i,e,!0),r=nr(s),o=rr(e),a=vn[o],c=ce(n,r)||.01,l=gt(e),u=e.yaw,f=e.pitch,h=Dn(qt(n,r)-u),p=Math.atan2(gt(s)-l-.13,c),x=(t.touch?.075:.019)*(e.aim?.57:1)+.19/c;e.camo=e.blend=0,!t.bot&&!s.dead&&!kn(i,e)&&!Is(e,s)&&Math.abs(h)<x&&Math.abs(p-f)<(e.air?.2:x+.018)&&Et(i,n,r,l,gt(s)-.13)&&(u+=h*.87,f=p),e.clips[o]--,e.cd=a.cd,e.shot=.125,e.ping={x:n.x,z:n.z,at:i.time},e.shield=0;let v=new Map,m,g=0,y=[],T=new Map;for(let S=0;S<(o===3?9:1);S++){let M=t.bot?t.scatter??a.spread:a.spread*(e.aim?.46:1)*(e.prone?.58:e.low?.8:1),b=u+(Math.random()*2-1)*M,d=f+(Math.random()*2-1)*M,_={},A=Math.sin(b),E=-Math.cos(b),I=Math.tan(d),D=ts(i,n.x,l,n.z,A,I,E,o===3?34:o===1?425:250,0,_),N=null,R=!1,B=i.yeti,F=!1;if(B&&B.hp>0&&!Ze(B.owner,e.i)){let U=B.x-n.x,K=B.z-n.z,ie=U*A+K*E,k=l+ie*I-B.y;ie>0&&ie<D&&Math.abs(U*E-K*A)<1&&k>=0&&k<3.55&&(D=ie,F=!0)}let L;for(let U of i.vehicles)if(U.driver<0&&!U.respawn){let K=qp(U,n,l,A,I,E);K>0&&K<D&&(D=K,L=U)}let W;for(let U of i.squad)if(!Ze(U.i,e.i)&&U.hp){let K=U.x-n.x,ie=U.z-n.z,k=K*A+ie*E,ge=l+k*I-U.y;k>0&&k<D&&Math.abs(K*E-ie*A)<.55&&ge>=0&&ge<1.96&&(D=k,W=U)}for(let U of i.players){if(Ze(U.i,e.i)||U.dead||U.off)continue;let ie=l+I*((U.x-n.x)*A+(U.z-n.z)*E)-U.y>(U.prone?.22:U.low?.4:.85)?nr(U):U,k=ie.x-n.x,ge=ie.z-n.z,Q=k*A+ge*E,Se=l+I*Q-U.y;Q>0&&Q<D&&Math.abs(k*E-ge*A)<(U.air?1.55:U.tank?1.92:U.ride>=0?.84:.5)&&Se>=0&&Se<(U.air?2.6:U.tank?2.7:U.ride>=0?1.95:U.prone?.62:U.low?1.02:1.95)&&(N=U,D=Q,R=Se>(U.prone?.45:U.low?.82:1.67)&&U.ride<0&&(!t.bot||i.level===2))}if(N){let U=v.get(N)||{count:0,head:!1};U.count++,U.head||(U.head=R),v.set(N,U),_.kind=N.ride>=0?"vehicle":"suit",_.face=0}else W?(is(i,W,a.power,Ke),_.kind="suit",_.face=0):L?(T.set(L,(T.get(L)||0)+a.power),_.kind="vehicle",_.face=0):F&&(g++,_.kind="ice",_.face=0);if(i.bear&&i.bear.leave>i.time){let U=i.bear,K=U.x-n.x,ie=U.z-n.z,k=K*A+ie*E;k>0&&k<D&&Math.abs(K*E-ie*A)<1.25&&Math.abs(l+I*k-U.y-1)<1.08&&(U.leave=i.time,U.swipe=0,U.think=0,Ke(i,"message",e.i,{text:"Polar bear scared off"}))}_.kind&&y.push([n.x+D*A,l+D*I,n.z+D*E,_.kind,_.face]),S||(m={x:n.x,y:l,z:n.z,X:n.x+D*A,Y:l+D*I,Z:n.z+D*E,gun:o});for(let U of i.traps)if(!Ze(U.i,e.i)){let K=(U.x-n.x)*A+(U.z-n.z)*E;K>0&&K<D+.25&&Math.hypot(U.x-n.x-K*A,U.z-n.z-K*E,l+I*K-U.y-.13)<.46&&(U.life=0)}}if(g){let S=i.yeti;S.hp=Math.max(0,S.hp-g*a.power),S.hit=.22,Ke(i,"ice",e.i,{x:S.x,y:S.y+1.65,z:S.z}),S.hp||(S.fall=1.15,Ke(i,"slain",e.i,{x:S.x,y:S.y+.8,z:S.z}))}Ke(i,"fire",e.i,{...m,impacts:y});for(let[S,M]of T)S.hp=Math.max(0,S.hp-M),S.hp||Jr(i,S,e.i);if(o===6&&y.length){let S={x:m.X,y:m.Y,z:m.Z};js(i,S,105,1.6,e.i,Ke),Ke(i,"burst",e.i,S);let M=b=>Math.round(68-12*Math.hypot(ce(b,S),b.y+.8-S.y));for(let b of i.players)!Ze(e.i,b.i)&&!v.has(b)&&M(b)>0&&Et(i,S,b,S.y+.1,gt(b))&&yi(i,b.i,M(b),e.i,a.name);for(let b of i.squad)!Ze(b.i,e.i)&&M(b)>0&&Et(i,S,b,S.y+.1,b.y+1)&&is(i,b,M(b),Ke)}o===7&&y.length&&!v.size&&!T.size&&["wall","sill","partition","roof","door","lintel"].includes(y[0][3])&&js(i,{x:m.X,y:m.Y,z:m.Z},25,.35,e.i,Ke);for(let[S,{count:M,head:b}]of v)yi(i,S.i,a.power*M*(b?1.5:1),e.i,b?"Precision hit":a.name)}function Zp(i,e,t){let n=e.yaw+Math.atan2(t.s||0,t.m||0),s=[0,.26,-.26,.52,-.52,.79,-.79,1.2,-1.2,1.57,-1.57,2.1,-2.1,2.62,-2.62,Math.PI];for(let r of s)for(let o=24;o>=10;o-=2){let a=e.x+Math.sin(n+r)*o,c=e.z-Math.cos(n+r)*o;if(en(i,a,c,1))continue;let l={x:a,z:c,y:lt(a,c,i.map),i:e.i,ride:-1};if(!i.vehicles.some(u=>!u.respawn&&Math.abs(u.y-l.y)<4&&ce(u,l)<(u.type==="heli"?4:u.type==="tank"?3.7:2))&&!(i.players.some(u=>!u.dead&&ce(l,u)<3)||i.traps.some(u=>!Ze(u.i,e.i)&&u.type!==3&&ce(l,u)<4))&&!((tr(i,l)||i.fires.some(u=>!Ze(u.i,e.i)&&Rs(u,l))||i.storms.some(u=>!Ze(u.i,e.i)&&ce(u,l)<Gn))&&!Un(i,l)))return Ke(i,"blink",e.i,{x:e.x,y:e.y,z:e.z,X:a,Y:l.y,Z:c}),Object.assign(e,{x:a,z:c,y:l.y,roof:-1,slow:0,freeze:0,camo:0,blend:0,blinkAt:i.time+30,lock:0,aim:!1,cd:Math.max(.28,e.cd)}),e.i||(i.lock=null),!0}return Ke(i,"message",e.i,{text:"No clear landing \xB7 Blink saved"}),!1}function zu(i,e,t){if(!(i.win>=0)&&(i.time+=e,!(i.time<0))){for(let n of i.med)n.cool=Math.max(0,n.cool-e);for(let n of i.vehicles)n.respawn&&(n.respawn=Math.max(0,n.respawn-e))===0&&Object.assign(n,{...n.type==="heli"?{flares:1,jam:0}:{},x:n.ox,z:n.oz,y:0,hp:n.max,yaw:n.oz>0?0:Math.PI,speed:0});for(let n of i.players){if(i.win>=0)break;if(n.off)continue;let s=t[n.i]||{},r=Tn(i,n);if(n.dead){if(n.dead=Math.max(0,n.dead-e),!n.dead){let v=Qo(n.i),m=[[0,-8,8][n.i>>1],-37,44,-62,72].map(y=>({x:v*y,z:v*mc})),g=m.find(y=>!en(i,y.x,y.z,1)&&i.players.every(T=>T.dead||T.off||(Ze(T.i,n.i)?ce(y,T)>3:ce(y,T)>38&&!Et(i,y,T,1.6,gt(T)))))||m.find(y=>!en(i,y.x,y.z,1)&&!i.players.some(T=>!T.dead&&ce(y,T)<3))||m[0];Object.assign(n,Uu(n.i,n.gun),g,{seq:s.seq||0,score:n.score,strike:n.strike,napalm:n.napalm,blinkAt:n.blinkAt,life:n.life+1,shield:3})}continue}for(let v of["cd","shot","shield","hit","slow","scan","freeze","cool","camo","rush","armour","ir","irCool"])n[v]=Math.max(0,n[v]-e);if(n.yaw=s.yaw??n.yaw,n.pitch=Ye(s.pitch||0,-1.28,1.28),n.climb){n.blend=0,_c(i,n,e);continue}if(s.mount&&xu(i,n,Ke),n.mounted&&((s.blink||s.use||s.skill||s.launch||s.swap||s.select)&&Ke(i,"message",n.i,{text:"Pack cannon first"}),s={...s,m:0,s:0,lean:0,blink:!1,skill:!1,launch:!1,use:!1,swap:!1,select:0,low:!1,prone:!1}),s.blink&&n.ride<0&&i.time>=n.blinkAt&&Zp(i,n,s))continue;if(s.use&&Hp(i,n),n.dead||n.climb){n.blend=0;continue}if(s.infra&&!n.irCool&&!kn(i,n)&&(n.ir=9,n.irCool=24),(s.drop||s.burn)&&!kn(i,n)&&Eu(i,n,s,Ke),s.salvo&&Cs(s.salvo)&&i.time>=i.reloadAt[n.i]&&!kn(i,n))if(r.dead||r.shield)Ke(i,"message",n.i,{text:"Enemy shield active \xB7 Strike saved"});else{for(let m of i.players)Ze(n.i,m.i)&&(i.reloadAt[m.i]=i.time+Su);let v=Tu(i,n.i,s.salvo);i.barrages.push(v),Ke(i,"barrage",n.i,{x:v.x,z:v.z})}if(s.call&&Kp(i,n),s.blizzard&&n.strike&&!kn(i,n)&&!i.storms.some(v=>Ze(v.i,n.i))&&(r.dead||r.shield?Ke(i,"message",n.i,{text:"Wait for enemy deployment shield to clear"}):(n.strike=!1,i.storms.push({i:n.i,x:r.x,z:r.z,y:lt(r.x,r.z,i.map),timer:3,pulses:0}),Ke(i,"storm",n.i))),s.skill&&Jp(i,n),n.climb){n.blend=0;continue}if(s.change&&(n.trap=(n.trap+1)%ir.length,Ke(i,"message",n.i,{text:ir[n.trap]+" \xB7 "+Vp[n.trap]})),s.command&&Wp(i,n),(s.frag||s.plastic)&&Pu(i,n,s,gt,Ke),s.launch&&n.ride<0&&(n.launcher=!n.launcher,n.lock=0,n.cd=.25,n.reload=0),!n.air&&!n.tank&&(s.swap||s.select)){n.launcher=!1,n.lock=0;let v=n.special;n.special=!!(!s.select&&n.rare&&!v&&n.gun===3),n.special||(n.gun=s.select?Ye(Math.round(s.select)-1,0,3):v?0:(n.gun+1)%4),n.cd=.22,n.reload=0}let o=rr(n),a=vn[o];n.reload?(n.reload=Math.max(0,n.reload-e),n.reload||(n.clips[o]=a.cap)):(s.reload||!n.clips[o])&&n.clips[o]<a.cap&&(n.reload=a.load),n.aim=!!s.zoom&&!n.reload,n.prone=n.ride===-1&&!!s.prone,n.low=n.ride===-1&&!n.prone&&!!s.low;let c=s.m||0,l=s.s||0,u=Math.max(1,Math.hypot(l,c)),f=i.vehicles[n.ride];Xp(i,n)&&!c&&!l&&!n.shot&&!n.reload&&!n.scan&&!n.freeze&&i.time-n.last>1.6?(n.blend=Math.min(1,n.blend+e/1.25),n.blend===1&&(n.ping=null)):n.blend=0;let h=(s.bot?6.8:n.prone?1.65:n.low?3:n.aim?4:n.rush?18:s.run?12:8.8)*(n.freeze?0:n.slow?.23:1);if(f){n.freeze&&(c=l=f.speed=0);let v=c*(n.air?26:n.tank?13:32)*(n.slow?.28:1);f.speed+=(v-f.speed)*Math.min(1,e*(n.air?3.7:n.tank?2.4:4.6)),f.yaw+=Dn(n.yaw-f.yaw)*Math.min(1,e*(n.tank?2.7:6));let m=Math.sin(f.yaw)*f.speed+Math.cos(f.yaw)*l*(n.air?15:n.tank?4:6),g=-Math.cos(f.yaw)*f.speed+Math.sin(f.yaw)*l*(n.air?15:n.tank?4:6);n.air?(n.y=Math.min(30,n.y+e*12),n.y>26&&(n.x=Ye(n.x+m*e,-84,84),n.z=Ye(n.z+g*e,-Bn+4,Bn-4))):Mc(i,n,m*e,g*e,n.tank?2.12:.95),Object.assign(f,{x:n.x,y:n.y,z:n.z})}else{let v=n.yaw,m=e*h/u;Mc(i,n,(Math.sin(v)*c+Math.cos(v)*l)*m,(-Math.cos(v)*c+Math.sin(v)*l)*m,.45),n.walk+=e*Math.min(1,Math.hypot(c,l))*h*1.65;for(let g of i.med)!g.cool&&Math.abs(n.y-g.y)<2&&ce(g,n)<2.05&&Et(i,n,g,n.y+.9,g.y+.55)&&(n.hp<100||n.kit<4||n.frags<2||!n.charges&&!i.bombs.some(y=>y.i===n.i&&y.sticky))&&(n.hp=100,n.kit=4,n.frags=2,i.bombs.some(y=>y.i===n.i&&y.sticky)||(n.charges=1),g.cool=23,Ke(i,"message",n.i,{text:"Health and devices restored"}))}i.whistle.owner===-1&&ce(n,i.whistle)<2.3&&Math.abs(n.y-i.whistle.y)<2.5&&n.ride<0&&(i.whistle.owner=n.i,Ke(i,"message",n.i,{text:"Secret whistle found \u2022 Call the Yeti"})),i.time-n.last>8&&(n.hp=Math.min(100,n.hp+e*6));let p=n.ride<0?Ye(s.lean||0,-1,1):0,x=n.lean+(p-n.lean)*Math.min(1,e*15);if(Math.abs(x)<.005)n.lean=0;else{let v=Math.sign(x);n.lean=v*ts(i,n.x,gt(n),n.z,v*Math.cos(n.yaw),0,v*Math.sin(n.yaw),Math.abs(x)*.5,.17)/.5}o===5?jp(i,n,Tn(i,n,!0,!0),s,e):(s.fire||s.seq>n.seq)&&!n.reload&&!n.cd&&n.clips[o]>0&&(n.seq=s.seq||0,Yp(i,n,s))}i.win>=0||(Lu(i,e,{log:Ke,damage:yi,destroy:Jr}),!(i.win>=0)&&(Qp(i,e),$p(i,e),i.traps=i.traps.filter(n=>{if(n.arm-=e,n.life-=e,n.life<=0)return!1;let s=Tn(i,n);return n.type===4||n.type===3?!0:n.arm<=0&&!s.dead&&!s.air&&!s.shield&&ce(n,s)<(n.type===1?9:3.6)&&Math.abs(n.y-s.y)<2&&Et(i,n,s,n.y+.32,gt(s))?(n.type===1?(s.scan=9,s.blend=0):n.type===2?(s.freeze=3,s.camo=s.blend=0):(s.slow=3.2,yi(i,s.i,58,n.i,"Arc snare")),Ke(i,"pulse",n.i,{x:n.x,y:n.y,z:n.z,type:n.type}),!1):!0}),Du(i,e,Ke),bu(i,e)))}}var sr=[{name:"Relaxed",reaction:1.05,track:.35,error:.042,floor:.62,spread:.038,burst:.18,pause:2.42,range:74},{name:"Regular",reaction:.66,track:.22,error:.024,floor:.35,spread:.021,burst:.29,pause:2.14,range:104},{name:"Veteran",reaction:.34,track:.12,error:.014,floor:.19,spread:.012,burst:.41,pause:1.94,range:145}];function Bu(i){let[e,t]=i.players,n=i.time,s=ce(e,t),r=sr[i.level]||sr[0];if(t.dead||e.dead||n<0)return i.lock=null,{bot:!0,yaw:t.yaw};if(kn(i,t))return i.lock=i.sky=i.spotted=null,{bot:!0,yaw:t.yaw,pitch:t.pitch,m:1};let o=i.fires.find(h=>h.i!==t.i&&Rs(h,t));if(o&&!Un(i,t))return{bot:!0,yaw:t.z>o.z?Math.PI:0,m:1};let a=tr(i,t);if(a&&a.shots[0].at-n<.6+(i.level||0)*.55&&!Un(i,t))return i.lock=null,{bot:!0,yaw:ce(t,a)<.1?t.yaw:qt(a,t),m:1};for(let[h,p]of i.doors.entries())!p.open&&ce(p,t)<2.8&&Gu(i,h,t);let c=i.squad.find(h=>h.i===0&&h.hp&&!h.air&&ce(h,t)<50&&Et(i,t,h,gt(t),h.y+1.25));if(c&&(Is(t,e)||ce(t,c)<s||!Et(i,t,e,gt(t),gt(e)))){i.lock=null;let h=qt(t,c),p=t.yaw+Ye(Dn(h-t.yaw),-.061,.061);return{bot:!0,launch:t.launcher,yaw:p,pitch:Math.atan2(c.y+1.21-gt(t),ce(t,c)),fire:Math.abs(Dn(p-h))<.04&&n%1.42<.21,scatter:r.error}}let l=i.yeti;if(l?.owner===0&&l.hp&&ce(t,l)<34&&Et(i,t,l,gt(t),l.y+1.6)){i.lock=null,i.spotted??(i.spotted=n);let h=t.yaw+Ye(Dn(qt(t,l)-t.yaw),-.064,.064);return{bot:!0,launch:t.launcher,yaw:h,pitch:Math.atan2(l.y+1.6-gt(t),ce(t,l)),fire:n>i.spotted+r.reaction&&Math.abs(Dn(h-qt(t,l)))<.12&&(n-i.spotted)%1.3<.31,scatter:r.error*1.6}}if(i.spotted=null,e.air&&s<r.range+26&&Et(i,t,e,gt(t),gt(e))){i.lock=null,i.sky??(i.sky=n);let h=t.yaw+Ye(Dn(qt(t,e)-t.yaw),-.045,.045);return{bot:!0,launch:!t.launcher,yaw:h,pitch:Math.atan2(gt(e)-gt(t),s),fire:n-i.sky>r.reaction*3+.8}}if(i.sky=null,t.launcher)return{bot:!0,launch:!0,yaw:t.yaw};if(s<r.range&&!Is(t,e)&&Et(i,t,e,gt(t),gt(e))){i.lock||(i.lock={fireAt:n+r.reaction+Math.random()*.28,sampleAt:n});let h=i.lock;if(n>=h.sampleAt){let v=r.error+r.floor/Math.max(2,s);h.yaw=qt(t,e)+(Math.random()*2-1)*v,h.pitch=Math.atan2(gt(e)-gt(t)-(e.prone?.12:e.low?.23:.43),s)+(Math.random()*2-1)*v*.55,h.sampleAt=n+r.track,i.target={x:e.x,z:e.z},i.expire=n+15}let p=t.yaw+Ye(Dn(h.yaw-t.yaw),-.061,.061),x=n>=h.fireAt&&(n-h.fireAt)%r.pause<r.burst&&Math.abs(Dn(p-h.yaw))<.04&&!e.shield;return{bot:!0,yaw:p,pitch:h.pitch,m:s>25?1:s<7?-.5:0,s:Math.cos(n*1.8)*.6,fire:x,scatter:r.spread+.28/Math.max(2,s)}}if(i.lock=null,i.hold)return ce(t,Nn)<8?{bot:!0,yaw:qt(t,e)}:(n>=(i.think??-4)&&(i.dir=ns(i,t,Nn),i.think=n+.16),{bot:!0,yaw:i.dir,m:1});e.ping&&n-e.ping.at<1.5&&(i.target=e.ping,i.expire=n+40);let f=i.traps.find(h=>h.i===0&&h.type===3&&h.arm<0&&ce(h,t)<90);if(f&&ce(f,t)>3?(i.target=f,i.expire=n+5):f&&(f.life=0),!i.target||ce(t,i.target)<2||n>i.expire){let h=[[0,0],[0,186],[-27,43],[-27,172],[45,135],[48,39],[0,186]],[p,x]=h[i.index||0];i.index=((i.index||0)+1)%h.length,i.target={x:p,z:x},i.expire=n+39}return n>=(i.think??-4)&&(i.dir=ns(i,t,i.target),i.think=n+.16),{bot:!0,yaw:i.dir,m:1}}var sa=["Rush","Rappel","Camo","Armour"],ku=["Sprint at high speed for 7s","Rappel within 12 m of a tower, crane or bunker. Hold still in snow for 1.25s to blend in.","Blend into snow for 10s","Absorb 50% damage for 8s"];function ra(i,e){if(e.climb)return{label:(e.climb.down?"Descending":e.climb.rope?"Rappelling":"Climbing")+" \xB7 "+Math.floor(100*e.climb.elapsed/e.climb.duration)+"%"};if(e.mounted)return{};if(e.ride>=0)return{label:e.air?"Land":"Exit"};if(e.roof<0){let n=mu(i,e);if(n)return{pickup:n,label:"Take "+vn[n.k].name};let s=i.doors.findIndex(o=>!o.broken&&ce(o,e)<3.3);if(s>=0)return{door:s,label:i.doors[s].open?"Close door":"Open door"};let r=i.vehicles[na(i,e)];if(r)return{label:es[r.type]}}let t=yc(i,e);if(t){let n=t.n,s=i.roofs[n];return{roof:n,route:t,label:t.down?"Descend":s.tower?"Climb sniper tower":s.crane?"Climb crane":"Climb bunker"}}return{}}function Gu(i,e,t){let n=i.doors[e];if(!n.broken){if(n.open&&[...i.players,...i.vehicles,i.yeti].some(s=>s&&!s.dead&&!s.respawn&&s.y<3&&Math.abs(n.x-s.x)<n.w+.6&&Math.abs(n.z-s.z)<n.d+.6)){Ke(i,"message",t.i,{text:"Doorway occupied"});return}if(n.open=!n.open,Ke(i,"door",t.i,{x:n.x,z:n.z}),!!n.open)for(let s of i.traps)s.door===e&&s.arm<=0&&!Ze(s.i,t.i)&&(yi(i,t.i,70,s.i,"Door charge"),t.slow=2.4,s.life=0,Ke(i,"pulse",s.i,{x:s.x,y:s.y,z:s.z,type:s.type}))}}function Nu(i,e,t){return ta(e,ea(i,e,t))}function Jp(i,e){let t=n=>Ke(i,"message",e.i,{text:n});if(e.air){let n=i.vehicles[e.ride];if(!n.flares)return t("Flares spent \xB7 Break sight");n.flares=0,n.jam=i.time+3,n.fxX=n.x,n.fxY=n.y+1,n.fxZ=n.z,n.fxYaw=e.yaw;let s={x:e.x,y:e.y+1,z:e.z,yaw:e.yaw};Ke(i,"flares",e.i,s);for(let r of i.players)r.lockTarget===e.i&&(r.lock=0);for(let r of i.rockets)if(r.target===e.i&&r.ride===e.ride&&!r.decoy){let o=r.i%4<2?1:-1;r.decoy={x:e.x+Math.cos(e.yaw)*o*11,y:e.y-5,z:e.z+Math.sin(e.yaw)*o*11},r.life=Math.min(1.55,r.life)}return t("Flares out \xB7 Lock broken for 3s")}if(e.ride>=0)return t("Exit vehicle to use your skill");if(e.gun===1){if(ta(e,yc(i,e,!0)))return;let n=i.roofs.reduce((r,o)=>ce(o,e)<ce(r,e)?o:r),s=Math.hypot(Math.max(0,Math.abs(e.x-n.x)-(n.crane?1.5:7)),Math.max(0,Math.abs(e.z-n.z)-(n.crane?2:5.35)));return t(s<=12?"Move outside to a clear side of the "+xc(n):"Nearest "+xc(n)+" \xB7 "+Math.ceil(s)+" m \xB7 Get within 12 m")}else{if(e.cool)return t("Skill ready in "+Math.ceil(e.cool)+"s");e.gun===0&&(e.rush=7),e.gun===2&&(e.camo=10),e.gun===3&&(e.armour=8),e.cool=23,t(sa[e.gun]+" active")}}function Vu(i){let e=[[18,133],[-48,94],[-29,66],[3,77],[54,119],[11,151],[39,81],[-11,108]].filter(([r,o])=>!en(i,r,o,1.2)),[t,n]=e[Math.floor(Math.random()*e.length)],s=Math.random()<.5?-1:1;return t*=s,n*=s,{x:t,z:n,y:lt(t,n,i.map),owner:-1,next:0}}function Kp(i,e){if(i.whistle.owner!==e.i)return;let t=Tn(i,e);if(t.dead)return;let{x:n,z:s}=i.caves[1];i.yeti={x:n,z:s,y:lt(n,s,i.map),yaw:qt({x:n,z:s},t),owner:e.i,target:t.i,roof:-1,walk:0,life:52,hp:120,cd:0,wake:1.6,hit:0,swing:0},i.whistle={owner:-2,next:i.time+62},i.track=0,Ke(i,"whistle",e.i)}function $p(i,e){i.whistle.owner===-2&&i.time>=i.whistle.next&&(i.whistle=Vu(i));let t=i.yeti;if(!t)return;let n=i.players[t.target]||Tn(i,{...t,i:t.owner});if(t.fall){(t.fall-=e)<=0&&(i.yeti=null);return}if(n.dead||(t.life-=e)<=0){Ke(i,"message",n.i,{text:"Hunt over"}),i.yeti=null;return}if(t.hit=Math.max(0,t.hit-e),t.wake=Math.max(0,t.wake-e))return;if(t.climb){_c(i,t,e);return}t.cd=Math.max(0,t.cd-e);let s=n;if(t.roof!==n.roof){if(t.roof>=0){Nu(i,t,t.roof);return}let o=i.roofs[n.roof];if(s={x:o.lx,z:o.lz},ce(t,s)<1.8&&Nu(i,t,n.roof))return}if(i.time>=i.track){i.track=i.time+.13;for(let o of i.doors)!o.open&&ce(t,o)<3&&(o.open=!0);t.yaw=t.roof>=0?qt(t,s):ns(i,t,s)}let r=()=>ce(t,n)<3.35&&Math.abs(t.y-n.y)<2.6&&Et(i,t,n,t.y+1.42,gt(n))&&!n.air;if(t.swing)t.swing=Math.max(0,t.swing-e),t.swing||(r()&&yi(i,n.i,33,t.owner,"Yeti"),t.cd=1.25);else if(r())t.cd||(t.swing=.67);else{let o=e*11.5;Mc(i,t,o*Math.sin(t.yaw),-o*Math.cos(t.yaw),.45),t.walk+=e*11}}var Gn=16;function Un(i,e){return i.ceilings.some(t=>(t.k==="roof"||t.k==="vault")&&gt(e)<t.base&&Math.abs(e.x-t.x)<=t.w&&Math.abs(e.z-t.z)<=t.d)}function jp(i,e,t,n,s){let r=nr(e),o=ce(r,t),a=Math.atan2(gt(t)-gt(e),o);e.lockTarget!==t.i&&(e.lock=0),e.lockTarget=t.i;let c=!kn(i,e)&&t.air&&!(i.vehicles[t.ride]?.jam>i.time)&&o<195&&Math.abs(Dn(e.yaw-qt(r,t)))<.18&&Math.abs(e.pitch-a)<.18&&Et(i,r,t,gt(e),gt(t));e.lock=c&&!e.reload&&!e.cd?Math.min(1,e.lock+s/(n.bot?2.3:.82)):0,e.lock===1&&n.fire&&(e.seq=n.seq||0,e.camo=e.shield=e.clips[5]=e.lock=0,e.cd=.6,e.shot=.125,i.rockets.push({i:e.i,x:r.x,z:r.z,y:gt(e),life:5,target:t.i,ride:t.ride,flight:t.flight}),Ke(i,"launch",e.i))}function Qp(i,e){Cu(i,e,{log:Ke,damage:yi,eye:gt,concealed:Is,whiteout:kn,sheltered:Un,destroy:Jr}),i.barrages=i.barrages.filter(t=>{for(;t.shots[t.landed]?.at<=i.time;){let n=t.shots[t.landed++];i.huts.some(r=>!r.hp&&Math.abs(r.x-n.x)<r.w+.21&&Math.abs(r.z-n.z)<r.d+.21)&&(n.y=lt(n.x,n.z,i.map)),Ke(i,"blast",t.i,{x:n.x,y:n.y,z:n.z,round:t.landed});let s=r=>Math.max(0,Math.round(114-13*Math.hypot(ce(r,n),r.y-n.y)));for(let r of i.players)!Ze(t.i,r.i)&&s(r)&&!Un(i,r)&&Et(i,n,r,n.y+.72,gt(r))&&yi(i,r.i,s(r),t.i,"Artillery");for(let r of i.squad)!Ze(r.i,t.i)&&s(r)&&!Un(i,r)&&Et(i,n,r,n.y+.72,r.y+1)&&is(i,r,s(r),Ke);for(let r of i.vehicles)r.driver<0&&!r.respawn&&s(r)&&Et(i,n,r,n.y+.72,r.y+.8)&&(r.hp=Math.max(0,r.hp-s(r)),r.hp||Jr(i,r,t.i));js(i,n,80,2.6,t.i,Ke);for(let r of i.traps)ce(r,n)<5&&Math.abs(r.y-n.y)<3&&(r.life=0)}return t.landed<t.shots.length}),i.rockets=i.rockets.filter(t=>{if(t.decoy){let a=t.decoy,c=Math.hypot(ce(t,a),a.y-t.y),l=Math.min(1,e*61/Math.max(.01,c));for(let u of["x","y","z"])t[u]+=(a[u]-t[u])*l;return c<=2||(t.life-=e)<=0?(Ke(i,"burst",t.i,{x:t.x,y:t.y,z:t.z}),!1):!0}let n=i.players[t.target??1-t.i],s=Math.hypot(ce(t,n),gt(n)-t.y),r=Math.min(1,e*61/Math.max(s,.01)),o={x:t.x+(n.x-t.x)*r,y:t.y+(gt(n)-t.y)*r,z:t.z+(n.z-t.z)*r};return!n.air||t.ride!==n.ride||t.flight!==n.flight||(t.life-=e)<=0||!Et(i,t,o,t.y,o.y)?(Ke(i,"burst",t.i,{x:t.x,y:t.y,z:t.z}),!1):(Object.assign(t,o),s<=2?(yi(i,n.i,vn[5].power,t.i,vn[5].name),!1):!0)}),i.storms=i.storms.filter(t=>{if(t.timer-=e,t.pulses<4&&t.timer<=-1.15*t.pulses){t.pulses++;for(let n of i.players)!Ze(n.i,t.i)&&!n.dead&&!n.shield&&ce(t,n)<Gn&&!Un(i,n)&&(n.slow=.32,n.lock=0,yi(i,n.i,30,t.i,"Blizzard strike"))}return t.timer>-4})}function Hu(){let i,e,t,n=0,s=new Uint8Array(512);return(r,o)=>{if(e!==o&&(i?.disconnect(),t?.disconnect(),t=i=null,e=o,n=0,r&&o))try{i=r.createMediaStreamSource(o),t=r.createAnalyser(),t.fftSize=s.length,i.connect(t)}catch{t=null}if(!t)return 0;t.getByteTimeDomainData(s);let a=0;for(let c of s)a+=(c-128)**2;return n=Math.min(1,Math.max(n*.82,(Math.sqrt(a/s.length)-.55)/10)),n}}function Wu(){let i=[Hu(),Hu()],e=0;return(t,n,s)=>{if(n&&s<e)return;e=s+64;let r=n?.voice,o=document.getElementById("mic"),a=document.getElementById("levels"),c=r?.state||"Mic off";o.textContent!==c&&(o.textContent=c),o.classList.toggle("talking",c==="Voice live"),o.classList.toggle("blocked",c==="Enable audio"||c==="Join voice"),a.hidden=!r?.local;for(let l=0;l<2;l++){let u=i[l](t,l?r?.other:r?.local);a.children[l].style.setProperty("--signal",Math.round(100*u)+"%")}}}function Xu(){let i=null,e=1,t=[];return(n,s,r)=>{for(;t.length&&n-t[0].at>=10;)t.shift();if(r.dead||r.ride>=0||r.climb)i=null;else if(!i||r.life!==i.life||ce(r,i)>4||Math.abs(r.y-i.y)>1.35)i={x:r.x,y:r.y,z:r.z,life:r.life};else{let o=ce(i,r);for(;o>=.85;){let a=(r.x-i.x)/o,c=(r.z-i.z)/o;i.x+=a*.85,i.z+=c*.85,i.y+=(r.y-i.y)*.85/o,t.push({x:i.x-c*.14*e,z:i.z+a*.14*e,y:i.y,yaw:Math.atan2(a,-c),at:n,roof:r.roof>=0}),e=-e,o-=.85,t.length>128&&t.shift()}}return s.ir&&!s.dead?t.filter(o=>Math.hypot(o.y-s.y,ce(s,o))<36):[]}}function qu(i,e){return i.i%2!==e%2&&i.type===3&&i.arm<=0&&-i.arm%3<1.6}var Yu=()=>Array.from(crypto.getRandomValues(new Uint8Array(16)),i=>i.toString(16).padStart(2,"0")).join("");function bc(i,e,t,n,s,r=()=>{}){let o=i||Yu(),a="whiteout-v6-"+o.slice(0,20),c=o.slice(20),l=location.href.split(/[?#]/)[0]+"?breach17#join="+o,u={secure:!0,config:{iceServers:[{urls:"stun:stun.l.google.com:19302"},{urls:"stun:stun.cloudflare.com:3478"}],sdpSemantics:"unified-plan"}},f=()=>performance.now(),h=new Map,p=new Map,x=new Map,v,m=!1,g=!1,y=!1,T,S,M,b=0,d,_=Yu(),A=i?-1:0,E,I=!1,D=0,N=[],R=new Set;if(i)try{_=sessionStorage.getItem(a)||_,sessionStorage.setItem(a,_)}catch{}function B(se){let G=x.get(se);G&&(x.delete(se),G.el.srcObject=null,G.call.close())}function F(){D++,I=!1,E?.getTracks().forEach(se=>se.stop()),E=null;for(let se of[...x.keys()])B(se)}function L(se,G){if(!se?.c.open||m||G.type==="state"&&se.c.dataChannel?.bufferedAmount>36e3)return!1;try{return se.c.send(G),!0}catch{return Ut(se),!1}}function W(se,G){if(i||G!==void 0)return L(h.get(i?0:G),se);let he=!1;for(let xe of h.values())L(xe,se)&&(he=!0);return he}async function U(se){try{await se.el.play(),se.blocked=!1}catch{se.blocked=!0,s("Tap Enable audio to hear voice chat")}}function K(se,G){if(!G)return;let he=document.createElement?.("audio")||document.getElementById("voice");he.playsInline=!0,he.autoplay=!0;let xe={call:G,el:he};x.set(se,xe),G.on("stream",$e=>{E&&x.get(se)===xe&&(he.srcObject=$e,U(xe))});for(let $e of["error","close"])G.on($e,()=>{x.get(se)===xe&&B(se)})}function ie(se){N=se.filter(G=>G.i!==A);for(let[G,he]of x)(!N.some(xe=>xe.i===G&&xe.peer===he.call.peer)||!E)&&B(G);if(E){for(let G of N)if(A<G.i&&!x.has(G.i))try{K(G.i,v.call(G.peer,E,{metadata:{proof:c}}))}catch{s("Voice interrupted \xB7 Toggle the mic to retry")}}}function k(){if(i||m)return;let se=E?[{i:0,peer:a}]:[];for(let[he,xe]of h)xe.voice&&se.push({i:he,peer:xe.c.peer});let G=he=>se.filter(xe=>p.size<=1||he%2===xe.i%2);for(let[he,xe]of h)L(xe,{type:"voices",list:G(he)});ie(G(0))}function ge(){i?W({type:"voice",on:!!E}):k()}async function Q(){if(!h.size)return;if(E||I){F(),ge(),s("Voice off");return}let se=++D;I=!0;try{let G=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!0,noiseSuppression:!0},video:!1});if(se!==D||m||!h.size){G.getTracks().forEach(he=>he.stop());return}I=!1,E=G,G.getAudioTracks?.()[0]?.addEventListener?.("ended",()=>{E===G&&(F(),ge(),s("Mic interrupted"))}),ge()}catch{se===D&&(I=!1,s("Allow microphone access and retry"))}}function Se(){clearTimeout(S),clearTimeout(M);let se=v;v=null;let G=[...h.values()].map(he=>he.c).concat([...R]);h.clear(),R.clear(),F(),N=[];for(let he of G)he.close();se?.destroy()}function De(){m||(m=!0,clearTimeout(T),clearInterval(d),Se(),globalThis.removeEventListener?.("online",Je))}function ze(se){m||(De(),n(se))}function Me(){if(!(m||T)){if(!i&&h.size){for(let se of h.keys())t({type:"left"},se);g||p.clear()}if(Se(),++b>12&&(i||!y))return ze("Room unavailable. Keep the host tab open and retry your invite.");r(i?"Reconnecting to host\u2026":"Restoring the room\u2026"),T=setTimeout(Mt,Math.min(6e3,1250*b))}}function Je(){!m&&T&&(clearTimeout(T),Mt())}function Ut(se){if(h.get(se.i)===se&&(h.delete(se.i),se.c.close(),B(se.i),!m)){if(i)return Me();g||p.delete(se.ticket),t({type:"left"},se.i),h.size||(F(),g&&r("Waiting for players to rejoin\u2026")),k()}}function Ve(se){if(!se)return Me();R.add(se);let G=setTimeout(()=>{R.delete(se)&&(se.close(),i&&Me())},18e3),he;function xe(){clearTimeout(G),R.delete(se)&&i&&Me(),he&&Ut(he)}function $e(Xe){R.delete(se),clearTimeout(G),he={c:se,i:Xe,ticket:se.metadata?.ticket,at:f(),ack:f(),ping:f(),voice:!1},h.set(Xe,he),b=0,clearTimeout(S),(i||h.size===1)&&r("")}for(let Xe of["close","error"])se.on(Xe,xe);se.on("open",()=>{R.has(se)&&!i&&se.send({type:"challenge",build:17})});function de(){if(se.metadata?.build!==17){se.send({type:"busy",reason:"update"}),setTimeout(()=>se.close(),300);return}let Xe=se.metadata?.ticket;if(se.metadata?.proof!==c||typeof Xe!="string"||!/^([a-f0-9]{32})$/.test(Xe)){se.close();return}let St=p.get(Xe),mt=St||[1,2,3,4,5].find(Wt=>!h.has(Wt));if(!mt||!St&&g||h.has(mt)){se.send({type:"busy",reason:St?"retry":g?"started":"full"}),setTimeout(()=>se.close(),300);return}p.set(Xe,mt),$e(mt),L(he,{type:"hello",i:mt}),t({type:"joined",resumed:!!St},mt),k()}se.on("data",Xe=>{if(!(m||!Xe)){if(!he){if(!R.has(se))return;if(!i){Xe.type==="accept"&&de();return}if(Xe.type==="challenge"){if(Xe.build!==17)return ze("Your host needs to refresh Whiteout and send a new invite.");se.send({type:"accept"});return}if(Xe.type==="busy")return Xe.reason==="update"?ze("Refresh Whiteout and reopen the latest invite."):Xe.reason==="retry"?Me():ze(Xe.reason==="full"?"All six places are taken.":"Match in progress. Ask the host for the next lobby.");Xe.type==="hello"&&Number.isInteger(Xe.i)&&Xe.i>=1&&Xe.i<=5&&(A=Xe.i,$e(0));return}if(h.get(he.i)===he){if(he.at=f(),Xe.type==="ping")return void L(he,{type:"pong"});if(Xe.type==="pong"){he.ack=he.at;return}if(i&&Xe.type==="seat"){A=Xe.i;return}if(i&&Xe.type==="voices"){ie(Xe.list);return}if(!i&&Xe.type==="voice"){he.voice=!!Xe.on,k();return}(i?["offer","deploy","state","waiting"].includes(Xe.type):["ready","input"].includes(Xe.type))&&t(Xe,he.i)}}})}function Mt(){if(T=null,m)return;let se;try{se=v=new Peer(i?void 0:a,u)}catch{return ze("WebRTC is unavailable. Try a current browser.")}S=setTimeout(Me,18e3),se.on("open",()=>{if(!(v!==se||m))if(clearTimeout(M),i){if(!h.size&&!R.size)try{Ve(se.connect(a,{reliable:!0,serialization:"json",metadata:{proof:c,ticket:_,build:17}}))}catch{Me()}}else clearTimeout(S),b=0,y||(y=!0,e(l),r(""))}),se.on("connection",G=>{v===se&&!i&&R.size<10?Ve(G):G.close()}),se.on("call",G=>{let he=N.find(xe=>xe.peer===G.peer&&xe.i<A);if(v!==se||!he||!E||x.has(he.i)||G.metadata?.proof!==c)return G.close();K(he.i,G),G.answer(E)}),se.on("error",()=>{v===se&&!h.size&&(i||!y||!se.open)&&Me()}),se.on("close",()=>{v===se&&Me()}),se.on("disconnected",()=>{if(v===se){if(!h.size)return Me();clearTimeout(M),M=setTimeout(()=>{if(v===se&&se.disconnected)try{se.reconnect()}catch{}},2100)}})}return d=setInterval(()=>{if(!i){for(let se of R)if(se.open)try{se.send({type:"challenge",build:17})}catch{}}for(let se of h.values()){let G=f();G-se.at>18e3||G-se.ack>22e3?Ut(se):G-se.ping>=2e3&&(se.ping=G,L(se,{type:"ping"}))}},1e3),globalThis.addEventListener?.("online",Je),Mt(),{send:W,url:l,close:De,toggle:Q,listen:()=>Promise.all([...x.values()].map(U)),online:se=>h.has(se),lock(){g=!0;let se=[...h.values()].sort((G,he)=>G.i-he.i);h.clear(),p.clear(),se.forEach((G,he)=>{G.i=he+1,h.set(G.i,G),p.set(G.ticket,G.i),L(G,{type:"seat",i:G.i})}),k()},get voice(){let se=[...x.values()],G=se.find(xe=>xe.el.srcObject)?.el.srcObject;return{state:I?"Cancel mic":E?N.length?se.some(xe=>xe.blocked)?"Enable audio":G?"Voice live":"Connecting":"Waiting for friend":N.length?"Join voice":"Mic off",local:E,other:G}},reset:Me,get muted(){return!E},get connected(){return!!h.size},get modern(){return!0},get busy(){return!h.size||[...h.values()].every(se=>se.c.dataChannel?.bufferedAmount>16e3)}}}var Sc=[],em=[["#133148","#345971","#6089a3","#abd7e6"],["#172240","#334073","#736b9c","#cfcdf4"],["#162e31","#325356","#60847a","#c1ded3"]],Qn=i=>document.getElementById(i);function Zu(i){if(Sc[i])return Sc[i];let e=jo(i),t=document.createElement("canvas");t.width=704,t.height=1600;let n=t.getContext("2d"),s=em[i];n.setTransform(4,0,0,4,352,800),n.fillStyle=s[0],n.fillRect(-88,-200,176,400);for(let r=-88;r<88;r++)for(let o=-160;o<160;o++){if(Math.abs(o)<96)continue;let a=Ln(r,o,i);a<.2&&a>-.7||(n.fillStyle=a<0?"#0c2235":s[a>12?2:1],n.globalAlpha=a<0?.8:Math.min(1,.28+a/25+(a%3<.55?.26:0)),n.fillRect(r,o,1,1))}n.globalAlpha=1;for(let r of[...e.walls,...e.ceilings])r.k!=="vault"&&(n.fillStyle=r.k==="pine"?"#59a193":r.k==="freight"?"#cd875b":r.k==="cliff"?s[1]:r.k==="rock"?s[2]:s[3],r.k==="pine"?(n.beginPath(),n.arc(r.x,r.z,1.6,0,Math.PI*2),n.fill()):n.fillRect(r.x-r.w,r.z-r.d,r.w*2,r.d*2));n.strokeStyle="#e4f5ff36",n.lineWidth=.36;for(let r=-88;r<88;r+=22)n.strokeRect(r,-200,.02,400);for(let r=-200;r<200;r+=25)n.strokeRect(-88,r,176,.02);for(let r of e.caves)n.fillStyle="#07121ccc",n.fillRect(r.x-r.w,r.z-r.d,r.w*2,r.d*2),n.fillStyle="#9be4f5",n.font="bold 7px Arial",n.textAlign="center",n.fillText("CAVE",r.x,r.z+2);for(let r of e.roofs)(r.tower||r.crane)&&(n.fillStyle="#112b3a",n.font="bold 8px Arial",n.textAlign="center",n.fillText(r.crane?"C":"\u271B",r.x,r.z+2.7));return Sc[i]=t,t}function Ju(){for(let i=0;i<3;i++){let e=Qn("sector"+i),t=e.getContext("2d");t.setTransform(0,1,-1,0,400,0),t.drawImage(Zu(i),0,0,176,400)}}function Ku(){let i,e,t=0,n,s,r,o=Qn("targetMap"),a=o.getContext("2d");function c(){r==="burn"&&(e.x=Ye(e.x,-71,71),e.z=Ye(e.z,-195,195)),a.setTransform(1,0,0,1,0,0),a.drawImage(Zu(n.map),0,0),a.setTransform(4,0,0,4,352,800);for(let h of n.huts)a.fillStyle=h.hp?h.hp<=100?"#bc6036":"#247f84":"#203a49",a.fillRect(h.x-h.w-.3,h.z-h.d-.3,h.w*2+.6,h.d*2+.6),a.fillStyle="#dcffef",a.font="bold 7px Arial",a.textAlign="center",a.fillText(h.hp?"W":"\xD7",h.x,h.z+2.5);function u(h,p,x,v,m=1.2){a.beginPath(),a.arc(h.x,h.z,p,0,Math.PI*2),a.fillStyle=x,a.fill(),a.strokeStyle=v,a.lineWidth=m,a.stroke()}if(r==="burn")a.fillStyle="#fd6b27a6",a.strokeStyle="#ffb958",a.lineWidth=1.1,a.fillRect(e.x-17,e.z-5,34,10),a.strokeRect(e.x-17,e.z-5,34,10);else if(r==="drop"){u(e,11,"#00fdeb48","#78fff4",1.1);for(let[h,p]of[[0,-5],[5,4],[-5,4]])u({x:e.x+h,z:e.z+p},1.4,"#afffff","#123337",.4)}else{u(e,er,"#ff9d262e","#ffb958",1);for(let[h,p]of vc)u({x:e.x+h,z:e.z+p},.95,"#ffb243","#ffd698",.3)}let f=n.players[s];u(f,4,"#45f5fe","#052c37"),u(i,5,"#ff4439","#fff"),u(i,8,"transparent","#ff4938",1.2),a.strokeStyle="#ffbc55",a.lineWidth=1.55;for(let h=0;h<4;h++)a.save(),a.translate(e.x,e.z),a.rotate(h*Math.PI/2),a.beginPath(),a.moveTo(0,10),a.lineTo(0,21),a.stroke(),a.restore();Qn("targetReadout").textContent=ce(e,i)<1?"On enemy marker":Math.round(ce(e,i))+" m from marker"}function l(u){let f=o.getBoundingClientRect();e=wu((u.clientX-f.left)/f.width,(u.clientY-f.top)/f.height),c()}return o.onpointerdown=u=>{o.setPointerCapture?.(u.pointerId),l(u)},o.onpointermove=u=>{o.hasPointerCapture?.(u.pointerId)&&l(u)},o.onclick=l,Qn("recenter").onclick=()=>{e={...i},c()},{get point(){return{x:e.x,z:e.z}},open(u,f,h){r=h;let p=r==="drop",x=r==="burn",v=p?"Squad drop":x?"Napalm":"Artillery";Qn("mission").textContent=v,Qn("targeting").setAttribute("aria-label",v+" targeting"),o.setAttribute("aria-label","Select "+v.toLowerCase()+" location"),Qn("launchData").textContent=p?"3 paratroopers \xB7 65s deployment":x?"34 m fire line \xB7 Burns for 9s":"6 missiles / 3.2 s to impact",Qn("targetHelp").textContent=p?"Tap a drop zone. Your squad lands on clear ground nearby and engages the enemy. You\u2019re in blue.":x?"Tap to place the fire line. It ignites in 2.4 seconds. Bunkers and caves provide cover.":"Tap the map to aim. The red marker shows your last enemy sighting. You\u2019re in blue.",Qn("sendStrike").textContent=p?"Deploy squad":x?"Call napalm":"Fire 6 missiles";let m=Tn(u,u.players[f]);if((n!==u||u.time-i.at>=15||i.i!==m.i||i.life!==m.life)&&(i={i:m.i,x:m.x,z:m.z,at:u.time,life:m.life}),n=u,s=f,e={...i},t=-1,p){let g=u.players[f];e={x:Ye(g.x+Math.sin(g.yaw)*13,-83,83),z:Ye(g.z-Math.cos(g.yaw)*13,-195,195)}}Qn("targetName").textContent=jn[u.map],Qn("targeting").hidden=!1,c()},nudge(u,f){e={x:Ye(e.x+u,-88,88),z:Ye(e.z+f,-200,200)},c()},tick(u){u-t<.2||(t=u,Qn("fixAge").textContent="Enemy position \xB7 "+Math.floor(u-i.at)+"s ago",c())}}}function $u(i,e,t,n){let s=new Set,r=null,o=new Set,a=new Map,c=0,l=0,u=0,f=0,h={touch:navigator.maxTouchPoints>0,yaw:0,pitch:0,s:0,m:0,low:!1,zoom:!1,fire:!1,seq:0},p=d=>document.getElementById(d);function x(){v(),s.clear(),r=null,o.clear(),a.clear(),u=f=0,p("pad").firstElementChild.style.transform="",Object.assign(h,{s:0,m:0,prone:!1,lean:0,tilt:0,zoom:!1,fire:!1,dash:!1,command:!1,swap:!1})}function v(){h.mount=h.frag=h.plastic=!1,h.drop=h.burn=h.salvo=null,h.blink=!1,h.blizzard=h.launch=h.skill=h.infra=h.call=h.use=h.change=h.select=h.reload=h.command=h.swap=!1}function m(){return h.lean=s.has("Comma")?-1:s.has("Period")?1:h.tilt||0,h.run=h.dash||s.has("ShiftLeft")||s.has("Space"),h.s=Ye(u+Number(s.has("KeyD")||s.has("ArrowRight"))-Number(s.has("KeyA")||s.has("ArrowLeft")),-1,1),h.m=Ye(f+Number(s.has("KeyW")||s.has("ArrowUp"))-Number(s.has("KeyS")||s.has("ArrowDown")),-1,1),h}function g(d,_){let A=(h.zoom?h.precise?.16:.48:1)*(h.touch?4.3/Math.max(innerWidth,640):.0037);h.yaw+=d*A,h.pitch=Ye(h.pitch-_*A*.62,-1.28,1.28)}function y(){h.fire=!0,h.seq++}addEventListener("keydown",d=>{if(!(!i()||d.repeat))switch(s.add(d.code),d.code){case"Escape":case"KeyP":e();break;case"Digit1":case"Digit2":case"Digit3":case"Digit4":h.select=+d.code[5];break;case"KeyC":M();break;case"KeyL":b();break;case"KeyT":t();break;case"KeyY":h.mount=!0;break;case"KeyQ":h.command=!0;break;case"KeyB":h.skill=!0;break;case"KeyI":h.infra=!0;break;case"KeyJ":h.blink=!0;break;case"KeyV":h.blizzard=!0;break;case"Digit6":h.frag=!0;break;case"Digit7":h.plastic=!0;break;case"Digit5":h.launch=!0;break;case"KeyH":h.call=!0;break;case"KeyE":h.use=!0;break;case"KeyG":h.change=!0;break;case"KeyR":h.reload=!0;break;case"KeyM":n();break;case"KeyF":y();break;case"KeyZ":h.zoom=!h.zoom;break}}),addEventListener("keyup",d=>{s.delete(d.code),d.code==="KeyF"&&(h.fire=o.size>0)}),addEventListener("contextmenu",d=>{i()&&d.preventDefault()}),addEventListener("pointerdown",d=>{if(!i())return;let _=d.target.closest("button")?.id,A=_==="blast"||_==="blastLeft";if(_&&!A)return;if(d.pointerType==="mouse"){if(d.button===2){h.zoom=!0;return}!A&&!document.pointerLockElement&&p("world").requestPointerLock?.()?.catch?.(()=>{})}let E=h.rightStick?d.clientX>innerWidth*.6:d.clientX<innerWidth*.4;if(d.pointerType!=="mouse"&&!_&&E&&r===null){r=d.pointerId;let I=p("pad").getBoundingClientRect();c=d.clientX,l=d.clientY,d.target.closest("#pad")&&(c=I.left+I.width/2,l=I.top+I.height/2,T(d));return}(A||d.pointerType==="mouse")&&(o.add(d.pointerId),y()),a.set(d.pointerId,{x:d.clientX,y:d.clientY,threshold:A?5:0})});function T(d){let _=d.clientX-c,A=d.clientY-l,E=Math.max(p("pad").clientWidth*.32,Math.hypot(_,A),1);u=_/E,f=-A/E,p("pad").firstElementChild.style.transform="translate("+u*72+"%,"+-f*72+"%)"}addEventListener("pointermove",d=>{if(i())if(d.pointerId===r)T(d);else if(document.pointerLockElement)g(d.movementX,d.movementY);else{let _=a.get(d.pointerId);if(!_||Math.hypot(d.clientX-_.x,d.clientY-_.y)<_.threshold)return;g(d.clientX-_.x,d.clientY-_.y),_.x=d.clientX,_.y=d.clientY,_.threshold=0}});function S(d){d.pointerId===r&&(r=null,u=f=0,p("pad").firstElementChild.style.transform=""),a.delete(d.pointerId),o.delete(d.pointerId)&&(h.fire=o.size>0||s.has("KeyF")),d.button===2&&(h.zoom=!1)}addEventListener("pointerup",S),addEventListener("pointercancel",S),addEventListener("blur",x),document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&i()&&e()});function M(){h.low=!h.low,h.prone=!1}function b(){h.prone=!h.prone,h.low=!1}p("prone").onpointerdown=b;for(let[d,_]of[["leftPeek",-1],["rightPeek",1]])p(d).onpointerdown=()=>h.tilt=h.tilt===_?0:_;p("duck").onpointerdown=M,p("dash").onpointerdown=()=>h.dash=!h.dash,p("scope").onpointerdown=()=>h.zoom=!h.zoom;for(let d of["frag","plastic"])p(d).onclick=()=>{i()&&(h[d]=!0)};return p("order").onclick=()=>h.command=!0,p("ammo").onclick=()=>h.swap=!0,{state:h,clear:x,spend:v,read:m}}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Ef=0,th=1,Cf=2;var ks=1,Rf=2,zr=3,ys=0,bn=1,sn=2,Gs=0,Br=1,qi=2,nh=3,ih=4,If=5;var Vs=100,Pf=101,Lf=102,Df=103,Nf=104,Uf=200,Ff=201,Of=202,zf=203,sh=204,rh=205,Bf=206,kf=207,Gf=208,Vf=209,Hf=210,Wf=211,Xf=212,qf=213,Yf=214,La=0,Da=1,Na=2,br=3,Ua=4,Fa=5,Oa=6,za=7,al=0,Zf=1,Jf=2,Ti=0,oh=1,ah=2,lh=3,ch=4,hh=5,uh=6,fh=7;var dh=300,Hs=301,kr=302,ll=303,cl=304,hs=1e3,vi=1001,us=1002,xn=1003,Kf=1004;var So=1005;var Mn=1006,hl=1007;var Yi=1008;var Vn=1009,ph=1010,mh=1011,Gr=1012,ul=1013,di=1014,ii=1015,pi=1016,fl=1017,dl=1018,Ws=1020,gh=35902,xh=35899,yh=1021,_h=1022,mi=1023,Gi=1026,Zi=1027,Vr=1028,pl=1029,_s=1030,ml=1031;var gl=1033,wo=33776,To=33777,Ao=33778,Eo=33779,xl=35840,yl=35841,_l=35842,vl=35843,Ml=36196,bl=37492,Sl=37496,wl=37488,Tl=37489,Co=37490,Al=37491,El=37808,Cl=37809,Rl=37810,Il=37811,Pl=37812,Ll=37813,Dl=37814,Nl=37815,Ul=37816,Fl=37817,Ol=37818,zl=37819,Bl=37820,kl=37821,Gl=36492,Vl=36494,Hl=36495,Wl=36283,Xl=36284,Ro=36285,ql=36286;var io=2300,Ba=2301,Ra=2302,qc=2303,Yc=2400,Zc=2401,Jc=2402;var $f=3200;var Yl=0,jf=1,Ji="",Jt="srgb",so="srgb-linear",ro="linear",Lt="srgb";var Ia=7680;var Qf=519,ed=512,td=513,nd=514,vh=515,id=516,sd=517,Mh=518,bh=519,rd=35044;var Sh="300 es",ti=2e3,Sr=2001;function tm(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function nm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function wr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function od(){let i=wr("canvas");return i.style.display="block",i}var ju={},Tr=null;function wh(...i){let e="THREE."+i.shift();Tr?Tr("log",e,...i):console.log(e,...i)}function ad(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Qe(...i){i=ad(i);let e="THREE."+i.shift();if(Tr)Tr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function tt(...i){i=ad(i);let e="THREE."+i.shift();if(Tr)Tr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function no(...i){let e=i.join(" ");e in ju||(ju[e]=!0,Qe(...i))}function ld(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var cd={[La]:La,[Na]:Oa,[Ua]:Ua,[br]:Fa,[Da]:Da,[Oa]:Na,[za]:za,[Fa]:br},Mi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},An=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var wc=Math.PI/180,ka=180/Math.PI;function Io(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(An[i&255]+An[i>>8&255]+An[i>>16&255]+An[i>>24&255]+"-"+An[e&255]+An[e>>8&255]+"-"+An[e>>16&15|64]+An[e>>24&255]+"-"+An[t&63|128]+An[t>>8&255]+"-"+An[t>>16&255]+An[t>>24&255]+An[n&255]+An[n>>8&255]+An[n>>16&255]+An[n>>24&255]).toLowerCase()}function bt(i,e,t){return Math.max(e,Math.min(t,i))}function im(i,e){return(i%e+e)%e}function Tc(i,e,t){return(1-t)*i+t*e}function hd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Th(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function sm(i,e){if(e.constructor===Float32Array)return i;let t=Th(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function rm(i,e){if(e.constructor===Float32Array)return i;let t=Th(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Ih=class Ih{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=bt(this.x,e.x,t.x),this.y=bt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=bt(this.x,e,t),this.y=bt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(bt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(bt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Ih.prototype.isVector2=!0;var ct=Ih,bi=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],u=n[s+2],f=n[s+3],h=r[o+0],p=r[o+1],x=r[o+2],v=r[o+3];if(f!==v||c!==h||l!==p||u!==x){let m=c*h+l*p+u*x+f*v;m<0&&(h=-h,p=-p,x=-x,v=-v,m=-m);let g=1-a;if(m<.9995){let y=Math.acos(m),T=Math.sin(y);g=Math.sin(g*y)/T,a=Math.sin(a*y)/T,c=c*g+h*a,l=l*g+p*a,u=u*g+x*a,f=f*g+v*a}else{c=c*g+h*a,l=l*g+p*a,u=u*g+x*a,f=f*g+v*a;let y=1/Math.sqrt(c*c+l*l+u*u+f*f);c*=y,l*=y,u*=y,f*=y}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],u=n[s+3],f=r[o],h=r[o+1],p=r[o+2],x=r[o+3];return e[t]=a*x+u*f+c*p-l*h,e[t+1]=c*x+u*h+l*f-a*p,e[t+2]=l*x+u*p+a*h-c*f,e[t+3]=u*x-a*f-c*h-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(s/2),f=a(r/2),h=c(n/2),p=c(s/2),x=c(r/2);switch(o){case"XYZ":this._x=h*u*f+l*p*x,this._y=l*p*f-h*u*x,this._z=l*u*x+h*p*f,this._w=l*u*f-h*p*x;break;case"YXZ":this._x=h*u*f+l*p*x,this._y=l*p*f-h*u*x,this._z=l*u*x-h*p*f,this._w=l*u*f+h*p*x;break;case"ZXY":this._x=h*u*f-l*p*x,this._y=l*p*f+h*u*x,this._z=l*u*x+h*p*f,this._w=l*u*f-h*p*x;break;case"ZYX":this._x=h*u*f-l*p*x,this._y=l*p*f+h*u*x,this._z=l*u*x-h*p*f,this._w=l*u*f+h*p*x;break;case"YZX":this._x=h*u*f+l*p*x,this._y=l*p*f+h*u*x,this._z=l*u*x-h*p*f,this._w=l*u*f-h*p*x;break;case"XZY":this._x=h*u*f-l*p*x,this._y=l*p*f-h*u*x,this._z=l*u*x+h*p*f,this._w=l*u*f+h*p*x;break;default:Qe("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],f=t[10],h=n+a+f;if(h>0){let p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(u-c)*p,this._y=(r-l)*p,this._z=(o-s)*p}else if(n>a&&n>f){let p=2*Math.sqrt(1+n-a-f);this._w=(u-c)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+l)/p}else if(a>f){let p=2*Math.sqrt(1+a-n-f);this._w=(r-l)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(c+u)/p}else{let p=2*Math.sqrt(1+f-n-a);this._w=(o-s)/p,this._x=(r+l)/p,this._y=(c+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(bt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-s*a,this._w=o*u-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let c=1-t;if(a<.9995){let l=Math.acos(a),u=Math.sin(l);c=Math.sin(c*l)/u,t=Math.sin(t*l)/u,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Ph=class Ph{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Qu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Qu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),u=2*(a*t-r*s),f=2*(r*n-o*t);return this.x=t+c*l+o*f-a*u,this.y=n+c*u+a*l-r*f,this.z=s+c*f+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=bt(this.x,e.x,t.x),this.y=bt(this.y,e.y,t.y),this.z=bt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=bt(this.x,e,t),this.y=bt(this.y,e,t),this.z=bt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(bt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ac.copy(this).projectOnVector(e),this.sub(Ac)}reflect(e){return this.sub(Ac.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(bt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Ph.prototype.isVector3=!0;var q=Ph,Ac=new q,Qu=new bi,Lh=class Lh{constructor(e,t,n,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],f=n[7],h=n[2],p=n[5],x=n[8],v=s[0],m=s[3],g=s[6],y=s[1],T=s[4],S=s[7],M=s[2],b=s[5],d=s[8];return r[0]=o*v+a*y+c*M,r[3]=o*m+a*T+c*b,r[6]=o*g+a*S+c*d,r[1]=l*v+u*y+f*M,r[4]=l*m+u*T+f*b,r[7]=l*g+u*S+f*d,r[2]=h*v+p*y+x*M,r[5]=h*m+p*T+x*b,r[8]=h*g+p*S+x*d,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*r*u+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],f=u*o-a*l,h=a*c-u*r,p=l*r-o*c,x=t*f+n*h+s*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/x;return e[0]=f*v,e[1]=(s*l-u*n)*v,e[2]=(a*n-s*o)*v,e[3]=h*v,e[4]=(u*t-s*c)*v,e[5]=(s*r-a*t)*v,e[6]=p*v,e[7]=(n*c-l*t)*v,e[8]=(o*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return no("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ec.makeScale(e,t)),this}rotate(e){return no("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ec.makeRotation(-e)),this}translate(e,t){return no("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ec.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Lh.prototype.isMatrix3=!0;var nt=Lh,Ec=new nt,ef=new nt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),tf=new nt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function om(){let i={enabled:!0,workingColorSpace:so,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Lt&&(s.r=ki(s.r),s.g=ki(s.g),s.b=ki(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Lt&&(s.r=Mr(s.r),s.g=Mr(s.g),s.b=Mr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ji?ro:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[so]:{primaries:e,whitePoint:n,transfer:ro,toXYZ:ef,fromXYZ:tf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Jt},outputColorSpaceConfig:{drawingBufferColorSpace:Jt}},[Jt]:{primaries:e,whitePoint:n,transfer:Lt,toXYZ:ef,fromXYZ:tf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Jt}}}),i}var _t=om();function ki(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Mr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var or,Ga=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{or===void 0&&(or=wr("canvas")),or.width=e.width,or.height=e.height;let s=or.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=or}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=wr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ki(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ki(t[n]/255)*255):t[n]=ki(t[n]);return{data:t,width:e.width,height:e.height}}else return Qe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},am=0,Ar=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:am++}),this.uuid=Io(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Cc(s[o].image)):r.push(Cc(s[o]))}else r=Cc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Cc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ga.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Qe("Texture: Unable to serialize Texture."),{})}var lm=0,Rc=new q,Cn=class i extends Mi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=vi,s=vi,r=Mn,o=Yi,a=mi,c=Vn,l=i.DEFAULT_ANISOTROPY,u=Ji){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:lm++}),this.uuid=Io(),this.name="",this.source=new Ar(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ct(0,0),this.repeat=new ct(1,1),this.center=new ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new nt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Rc).x}get height(){return this.source.getSize(Rc).y}get depth(){return this.source.getSize(Rc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Qe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Qe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==dh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case hs:e.x=e.x-Math.floor(e.x);break;case vi:e.x=e.x<0?0:1;break;case us:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case hs:e.y=e.y-Math.floor(e.y);break;case vi:e.y=e.y<0?0:1;break;case us:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Cn.DEFAULT_IMAGE=null;Cn.DEFAULT_MAPPING=dh;Cn.DEFAULT_ANISOTROPY=1;var Dh=class Dh{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],u=c[4],f=c[8],h=c[1],p=c[5],x=c[9],v=c[2],m=c[6],g=c[10];if(Math.abs(u-h)<.01&&Math.abs(f-v)<.01&&Math.abs(x-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+v)<.1&&Math.abs(x+m)<.1&&Math.abs(l+p+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(l+1)/2,S=(p+1)/2,M=(g+1)/2,b=(u+h)/4,d=(f+v)/4,_=(x+m)/4;return T>S&&T>M?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=b/n,r=d/n):S>M?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=b/s,r=_/s):M<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),n=d/r,s=_/r),this.set(n,s,r,t),this}let y=Math.sqrt((m-x)*(m-x)+(f-v)*(f-v)+(h-u)*(h-u));return Math.abs(y)<.001&&(y=1),this.x=(m-x)/y,this.y=(f-v)/y,this.z=(h-u)/y,this.w=Math.acos((l+p+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=bt(this.x,e.x,t.x),this.y=bt(this.y,e.y,t.y),this.z=bt(this.z,e.z,t.z),this.w=bt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=bt(this.x,e,t),this.y=bt(this.y,e,t),this.z=bt(this.z,e,t),this.w=bt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(bt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Dh.prototype.isVector4=!0;var Ht=Dh,Va=class extends Mi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ht(0,0,e,t),this.scissorTest=!1,this.viewport=new Ht(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Cn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Mn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ar(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Fn=class extends Va{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},oo=class extends Cn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=xn,this.minFilter=xn,this.wrapR=vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ha=class extends Cn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=xn,this.minFilter=xn,this.wrapR=vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var ol=class ol{constructor(e,t,n,s,r,o,a,c,l,u,f,h,p,x,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,u,f,h,p,x,v,m)}set(e,t,n,s,r,o,a,c,l,u,f,h,p,x,v,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=c,g[2]=l,g[6]=u,g[10]=f,g[14]=h,g[3]=p,g[7]=x,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ol().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/ar.setFromMatrixColumn(e,0).length(),r=1/ar.setFromMatrixColumn(e,1).length(),o=1/ar.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let h=o*u,p=o*f,x=a*u,v=a*f;t[0]=c*u,t[4]=-c*f,t[8]=l,t[1]=p+x*l,t[5]=h-v*l,t[9]=-a*c,t[2]=v-h*l,t[6]=x+p*l,t[10]=o*c}else if(e.order==="YXZ"){let h=c*u,p=c*f,x=l*u,v=l*f;t[0]=h+v*a,t[4]=x*a-p,t[8]=o*l,t[1]=o*f,t[5]=o*u,t[9]=-a,t[2]=p*a-x,t[6]=v+h*a,t[10]=o*c}else if(e.order==="ZXY"){let h=c*u,p=c*f,x=l*u,v=l*f;t[0]=h-v*a,t[4]=-o*f,t[8]=x+p*a,t[1]=p+x*a,t[5]=o*u,t[9]=v-h*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let h=o*u,p=o*f,x=a*u,v=a*f;t[0]=c*u,t[4]=x*l-p,t[8]=h*l+v,t[1]=c*f,t[5]=v*l+h,t[9]=p*l-x,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let h=o*c,p=o*l,x=a*c,v=a*l;t[0]=c*u,t[4]=v-h*f,t[8]=x*f+p,t[1]=f,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=p*f+x,t[10]=h-v*f}else if(e.order==="XZY"){let h=o*c,p=o*l,x=a*c,v=a*l;t[0]=c*u,t[4]=-f,t[8]=l*u,t[1]=h*f+v,t[5]=o*u,t[9]=p*f-x,t[2]=x*f-p,t[6]=a*u,t[10]=v*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(cm,e,hm)}lookAt(e,t,n){let s=this.elements;return qn.subVectors(e,t),qn.lengthSq()===0&&(qn.z=1),qn.normalize(),ss.crossVectors(n,qn),ss.lengthSq()===0&&(Math.abs(n.z)===1?qn.x+=1e-4:qn.z+=1e-4,qn.normalize(),ss.crossVectors(n,qn)),ss.normalize(),oa.crossVectors(qn,ss),s[0]=ss.x,s[4]=oa.x,s[8]=qn.x,s[1]=ss.y,s[5]=oa.y,s[9]=qn.y,s[2]=ss.z,s[6]=oa.z,s[10]=qn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],f=n[5],h=n[9],p=n[13],x=n[2],v=n[6],m=n[10],g=n[14],y=n[3],T=n[7],S=n[11],M=n[15],b=s[0],d=s[4],_=s[8],A=s[12],E=s[1],I=s[5],D=s[9],N=s[13],R=s[2],B=s[6],F=s[10],L=s[14],W=s[3],U=s[7],K=s[11],ie=s[15];return r[0]=o*b+a*E+c*R+l*W,r[4]=o*d+a*I+c*B+l*U,r[8]=o*_+a*D+c*F+l*K,r[12]=o*A+a*N+c*L+l*ie,r[1]=u*b+f*E+h*R+p*W,r[5]=u*d+f*I+h*B+p*U,r[9]=u*_+f*D+h*F+p*K,r[13]=u*A+f*N+h*L+p*ie,r[2]=x*b+v*E+m*R+g*W,r[6]=x*d+v*I+m*B+g*U,r[10]=x*_+v*D+m*F+g*K,r[14]=x*A+v*N+m*L+g*ie,r[3]=y*b+T*E+S*R+M*W,r[7]=y*d+T*I+S*B+M*U,r[11]=y*_+T*D+S*F+M*K,r[15]=y*A+T*N+S*L+M*ie,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],f=e[6],h=e[10],p=e[14],x=e[3],v=e[7],m=e[11],g=e[15],y=c*p-l*h,T=a*p-l*f,S=a*h-c*f,M=o*p-l*u,b=o*h-c*u,d=o*f-a*u;return t*(v*y-m*T+g*S)-n*(x*y-m*M+g*b)+s*(x*T-v*M+g*d)-r*(x*S-v*b+m*d)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],c=e[2],l=e[6],u=e[10];return t*(o*u-a*l)-n*(r*u-a*c)+s*(r*l-o*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],f=e[9],h=e[10],p=e[11],x=e[12],v=e[13],m=e[14],g=e[15],y=t*a-n*o,T=t*c-s*o,S=t*l-r*o,M=n*c-s*a,b=n*l-r*a,d=s*l-r*c,_=u*v-f*x,A=u*m-h*x,E=u*g-p*x,I=f*m-h*v,D=f*g-p*v,N=h*g-p*m,R=y*N-T*D+S*I+M*E-b*A+d*_;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/R;return e[0]=(a*N-c*D+l*I)*B,e[1]=(s*D-n*N-r*I)*B,e[2]=(v*d-m*b+g*M)*B,e[3]=(h*b-f*d-p*M)*B,e[4]=(c*E-o*N-l*A)*B,e[5]=(t*N-s*E+r*A)*B,e[6]=(m*S-x*d-g*T)*B,e[7]=(u*d-h*S+p*T)*B,e[8]=(o*D-a*E+l*_)*B,e[9]=(n*E-t*D-r*_)*B,e[10]=(x*b-v*S+g*y)*B,e[11]=(f*S-u*b-p*y)*B,e[12]=(a*A-o*I-c*_)*B,e[13]=(t*I-n*A+s*_)*B,e[14]=(v*T-x*M-m*y)*B,e[15]=(u*M-f*T+h*y)*B,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+n,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,f=a+a,h=r*l,p=r*u,x=r*f,v=o*u,m=o*f,g=a*f,y=c*l,T=c*u,S=c*f,M=n.x,b=n.y,d=n.z;return s[0]=(1-(v+g))*M,s[1]=(p+S)*M,s[2]=(x-T)*M,s[3]=0,s[4]=(p-S)*b,s[5]=(1-(h+g))*b,s[6]=(m+y)*b,s[7]=0,s[8]=(x+T)*d,s[9]=(m-y)*d,s[10]=(1-(h+v))*d,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=ar.set(s[0],s[1],s[2]).length(),a=ar.set(s[4],s[5],s[6]).length(),c=ar.set(s[8],s[9],s[10]).length();r<0&&(o=-o),ci.copy(this);let l=1/o,u=1/a,f=1/c;return ci.elements[0]*=l,ci.elements[1]*=l,ci.elements[2]*=l,ci.elements[4]*=u,ci.elements[5]*=u,ci.elements[6]*=u,ci.elements[8]*=f,ci.elements[9]*=f,ci.elements[10]*=f,t.setFromRotationMatrix(ci),n.x=o,n.y=a,n.z=c,this}makePerspective(e,t,n,s,r,o,a=ti,c=!1){let l=this.elements,u=2*r/(t-e),f=2*r/(n-s),h=(t+e)/(t-e),p=(n+s)/(n-s),x,v;if(c)x=r/(o-r),v=o*r/(o-r);else if(a===ti)x=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===Sr)x=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=f,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=x,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=ti,c=!1){let l=this.elements,u=2/(t-e),f=2/(n-s),h=-(t+e)/(t-e),p=-(n+s)/(n-s),x,v;if(c)x=1/(o-r),v=o/(o-r);else if(a===ti)x=-2/(o-r),v=-(o+r)/(o-r);else if(a===Sr)x=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=f,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=x,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};ol.prototype.isMatrix4=!0;var Ft=ol,ar=new q,ci=new Ft,cm=new q(0,0,0),hm=new q(1,1,1),ss=new q,oa=new q,qn=new q,nf=new Ft,sf=new bi,Vi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],f=s[2],h=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(bt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-bt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(bt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-bt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(bt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-bt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:Qe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return nf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(nf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return sf.setFromEuler(this),this.setFromQuaternion(sf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Vi.DEFAULT_ORDER="XYZ";var ao=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},um=0,rf=new q,lr=new bi,Ni=new Ft,aa=new q,Kr=new q,fm=new q,dm=new bi,of=new q(1,0,0),af=new q(0,1,0),lf=new q(0,0,1),cf={type:"added"},pm={type:"removed"},cr={type:"childadded",child:null},Ic={type:"childremoved",child:null},nn=class i extends Mi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:um++}),this.uuid=Io(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new q,t=new Vi,n=new bi,s=new q(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ft},normalMatrix:{value:new nt}}),this.matrix=new Ft,this.matrixWorld=new Ft,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ao,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return lr.setFromAxisAngle(e,t),this.quaternion.multiply(lr),this}rotateOnWorldAxis(e,t){return lr.setFromAxisAngle(e,t),this.quaternion.premultiply(lr),this}rotateX(e){return this.rotateOnAxis(of,e)}rotateY(e){return this.rotateOnAxis(af,e)}rotateZ(e){return this.rotateOnAxis(lf,e)}translateOnAxis(e,t){return rf.copy(e).applyQuaternion(this.quaternion),this.position.add(rf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(of,e)}translateY(e){return this.translateOnAxis(af,e)}translateZ(e){return this.translateOnAxis(lf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ni.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?aa.copy(e):aa.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Kr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ni.lookAt(Kr,aa,this.up):Ni.lookAt(aa,Kr,this.up),this.quaternion.setFromRotationMatrix(Ni),s&&(Ni.extractRotation(s.matrixWorld),lr.setFromRotationMatrix(Ni),this.quaternion.premultiply(lr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(tt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(cf),cr.child=e,this.dispatchEvent(cr),cr.child=null):tt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(pm),Ic.child=e,this.dispatchEvent(Ic),Ic.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ni.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ni.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ni),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(cf),cr.child=e,this.dispatchEvent(cr),cr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Kr,e,fm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Kr,dm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let f=c[l];r(e.shapes,f)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),f=o(e.shapes),h=o(e.skeletons),p=o(e.animations),x=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),p.length>0&&(n.animations=p),x.length>0&&(n.nodes=x)}return n.object=s,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};nn.DEFAULT_UP=new q(0,1,0);nn.DEFAULT_MATRIX_AUTO_UPDATE=!0;nn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Bi=class extends nn{constructor(){super(),this.isGroup=!0,this.type="Group"}},mm={type:"move"},Er=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Bi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Bi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Bi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,n),g=this._getHandJoint(l,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],h=u.position.distanceTo(f.position),p=.02,x=.005;l.inputState.pinching&&h>p+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=p-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(mm)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Bi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ud={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},rs={h:0,s:0,l:0},la={h:0,s:0,l:0};function Pc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var et=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Jt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,_t.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=_t.workingColorSpace){return this.r=e,this.g=t,this.b=n,_t.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=_t.workingColorSpace){if(e=im(e,1),t=bt(t,0,1),n=bt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Pc(o,r,e+1/3),this.g=Pc(o,r,e),this.b=Pc(o,r,e-1/3)}return _t.colorSpaceToWorking(this,s),this}setStyle(e,t=Jt){function n(r){r!==void 0&&parseFloat(r)<1&&Qe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Qe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Qe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Jt){let n=ud[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Qe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ki(e.r),this.g=ki(e.g),this.b=ki(e.b),this}copyLinearToSRGB(e){return this.r=Mr(e.r),this.g=Mr(e.g),this.b=Mr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Jt){return _t.workingToColorSpace(En.copy(this),e),Math.round(bt(En.r*255,0,255))*65536+Math.round(bt(En.g*255,0,255))*256+Math.round(bt(En.b*255,0,255))}getHexString(e=Jt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=_t.workingColorSpace){_t.workingToColorSpace(En.copy(this),t);let n=En.r,s=En.g,r=En.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let f=o-a;switch(l=u<=.5?f/(o+a):f/(2-o-a),o){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=_t.workingColorSpace){return _t.workingToColorSpace(En.copy(this),t),e.r=En.r,e.g=En.g,e.b=En.b,e}getStyle(e=Jt){_t.workingToColorSpace(En.copy(this),e);let t=En.r,n=En.g,s=En.b;return e!==Jt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(rs),this.setHSL(rs.h+e,rs.s+t,rs.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(rs),e.getHSL(la);let n=Tc(rs.h,la.h,t),s=Tc(rs.s,la.s,t),r=Tc(rs.l,la.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},En=new et;et.NAMES=ud;var lo=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new et(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Cr=class extends nn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Vi,this.environmentIntensity=1,this.environmentRotation=new Vi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},hi=new q,Ui=new q,Lc=new q,Fi=new q,hr=new q,ur=new q,hf=new q,Dc=new q,Nc=new q,Uc=new q,Fc=new Ht,Oc=new Ht,zc=new Ht,cs=class i{constructor(e=new q,t=new q,n=new q){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),hi.subVectors(e,t),s.cross(hi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){hi.subVectors(s,t),Ui.subVectors(n,t),Lc.subVectors(e,t);let o=hi.dot(hi),a=hi.dot(Ui),c=hi.dot(Lc),l=Ui.dot(Ui),u=Ui.dot(Lc),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;let h=1/f,p=(l*c-a*u)*h,x=(o*u-a*c)*h;return r.set(1-p-x,x,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Fi)===null?!1:Fi.x>=0&&Fi.y>=0&&Fi.x+Fi.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,Fi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Fi.x),c.addScaledVector(o,Fi.y),c.addScaledVector(a,Fi.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return Fc.setScalar(0),Oc.setScalar(0),zc.setScalar(0),Fc.fromBufferAttribute(e,t),Oc.fromBufferAttribute(e,n),zc.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Fc,r.x),o.addScaledVector(Oc,r.y),o.addScaledVector(zc,r.z),o}static isFrontFacing(e,t,n,s){return hi.subVectors(n,t),Ui.subVectors(e,t),hi.cross(Ui).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return hi.subVectors(this.c,this.b),Ui.subVectors(this.a,this.b),hi.cross(Ui).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;hr.subVectors(s,n),ur.subVectors(r,n),Dc.subVectors(e,n);let c=hr.dot(Dc),l=ur.dot(Dc);if(c<=0&&l<=0)return t.copy(n);Nc.subVectors(e,s);let u=hr.dot(Nc),f=ur.dot(Nc);if(u>=0&&f<=u)return t.copy(s);let h=c*f-u*l;if(h<=0&&c>=0&&u<=0&&c-u>0)return o=c/(c-u),t.copy(n).addScaledVector(hr,o);Uc.subVectors(e,r);let p=hr.dot(Uc),x=ur.dot(Uc);if(x>=0&&p<=x)return t.copy(r);let v=p*l-c*x;if(v<=0&&l>=0&&x<=0)return a=l/(l-x),t.copy(n).addScaledVector(ur,a);let m=u*x-p*f;if(m<=0&&f-u>=0&&p-x>=0)return hf.subVectors(r,s),a=(f-u)/(f-u+(p-x)),t.copy(s).addScaledVector(hf,a);let g=1/(m+v+h);return o=v*g,a=h*g,t.copy(n).addScaledVector(hr,o).addScaledVector(ur,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Si=class{constructor(e=new q(1/0,1/0,1/0),t=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ui.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ui.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ui.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ui):ui.fromBufferAttribute(r,o),ui.applyMatrix4(e.matrixWorld),this.expandByPoint(ui);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ca.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ca.copy(n.boundingBox)),ca.applyMatrix4(e.matrixWorld),this.union(ca)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ui),ui.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter($r),ha.subVectors(this.max,$r),fr.subVectors(e.a,$r),dr.subVectors(e.b,$r),pr.subVectors(e.c,$r),os.subVectors(dr,fr),as.subVectors(pr,dr),Ps.subVectors(fr,pr);let t=[0,-os.z,os.y,0,-as.z,as.y,0,-Ps.z,Ps.y,os.z,0,-os.x,as.z,0,-as.x,Ps.z,0,-Ps.x,-os.y,os.x,0,-as.y,as.x,0,-Ps.y,Ps.x,0];return!Bc(t,fr,dr,pr,ha)||(t=[1,0,0,0,1,0,0,0,1],!Bc(t,fr,dr,pr,ha))?!1:(ua.crossVectors(os,as),t=[ua.x,ua.y,ua.z],Bc(t,fr,dr,pr,ha))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ui).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ui).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Oi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Oi=[new q,new q,new q,new q,new q,new q,new q,new q],ui=new q,ca=new Si,fr=new q,dr=new q,pr=new q,os=new q,as=new q,Ps=new q,$r=new q,ha=new q,ua=new q,Ls=new q;function Bc(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ls.fromArray(i,r);let a=s.x*Math.abs(Ls.x)+s.y*Math.abs(Ls.y)+s.z*Math.abs(Ls.z),c=e.dot(Ls),l=t.dot(Ls),u=n.dot(Ls);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var tn=new q,fa=new ct,gm=0,Kt=class extends Mi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:gm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=rd,this.updateRanges=[],this.gpuType=ii,this.version=0,this._normalizationScale=e!==void 0?Th(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)fa.fromBufferAttribute(this,t),fa.applyMatrix3(e),this.setXY(t,fa.x,fa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.applyMatrix3(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.applyMatrix4(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.applyNormalMatrix(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.transformDirection(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):sm(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):rm(e,this.array)}};var co=class extends Kt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ho=class extends Kt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ot=class extends Kt{constructor(e,t,n){super(new Float32Array(e),t,n)}},xm=new Si,jr=new q,kc=new q,Hi=class{constructor(e=new q,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):xm.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;jr.subVectors(e,this.center);let t=jr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(jr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(kc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(jr.copy(e.center).add(kc)),this.expandByPoint(jr.copy(e.center).sub(kc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ym=0,ei=new Ft,Gc=new nn,mr=new q,Yn=new Si,Qr=new Si,mn=new q,Ot=class i extends Mi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ym++}),this.uuid=Io(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(tm(e)?ho:co)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new nt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ei.makeRotationFromQuaternion(e),this.applyMatrix4(ei),this}rotateX(e){return ei.makeRotationX(e),this.applyMatrix4(ei),this}rotateY(e){return ei.makeRotationY(e),this.applyMatrix4(ei),this}rotateZ(e){return ei.makeRotationZ(e),this.applyMatrix4(ei),this}translate(e,t,n){return ei.makeTranslation(e,t,n),this.applyMatrix4(ei),this}scale(e,t,n){return ei.makeScale(e,t,n),this.applyMatrix4(ei),this}lookAt(e){return Gc.lookAt(e),Gc.updateMatrix(),this.applyMatrix4(Gc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(mr).negate(),this.translate(mr.x,mr.y,mr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ot(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Qe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Si);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){tt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Yn.setFromBufferAttribute(r),this.morphTargetsRelative?(mn.addVectors(this.boundingBox.min,Yn.min),this.boundingBox.expandByPoint(mn),mn.addVectors(this.boundingBox.max,Yn.max),this.boundingBox.expandByPoint(mn)):(this.boundingBox.expandByPoint(Yn.min),this.boundingBox.expandByPoint(Yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&tt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Hi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){tt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(e){let n=this.boundingSphere.center;if(Yn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Qr.setFromBufferAttribute(a),this.morphTargetsRelative?(mn.addVectors(Yn.min,Qr.min),Yn.expandByPoint(mn),mn.addVectors(Yn.max,Qr.max),Yn.expandByPoint(mn)):(Yn.expandByPoint(Qr.min),Yn.expandByPoint(Qr.max))}Yn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)mn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(mn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)mn.fromBufferAttribute(a,l),c&&(mr.fromBufferAttribute(e,l),mn.add(mr)),s=Math.max(s,n.distanceToSquared(mn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&tt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){tt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Kt(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(n.count);for(let A=0;A<n.count;A++)a[A]=new q,c[A]=new q;let u=new q,f=new q,h=new q,p=new ct,x=new ct,v=new ct,m=new q,g=new q;function y(A,E,I){l[A]=l[E]=l[I]=1,u.fromBufferAttribute(n,A),f.fromBufferAttribute(n,E),h.fromBufferAttribute(n,I),p.fromBufferAttribute(r,A),x.fromBufferAttribute(r,E),v.fromBufferAttribute(r,I),f.sub(u),h.sub(u),x.sub(p),v.sub(p);let D=1/(x.x*v.y-v.x*x.y);isFinite(D)&&(m.copy(f).multiplyScalar(v.y).addScaledVector(h,-x.y).multiplyScalar(D),g.copy(h).multiplyScalar(x.x).addScaledVector(f,-v.x).multiplyScalar(D),a[A].add(m),a[E].add(m),a[I].add(m),c[A].add(g),c[E].add(g),c[I].add(g))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let A=0,E=T.length;A<E;++A){let I=T[A],D=I.start,N=I.count;for(let R=D,B=D+N;R<B;R+=3)y(e.getX(R+0),e.getX(R+1),e.getX(R+2))}let S=new q,M=new q,b=new q,d=new q;function _(A){b.fromBufferAttribute(s,A),d.copy(b);let E=a[A];S.copy(E),S.sub(b.multiplyScalar(b.dot(E))).normalize(),M.crossVectors(d,E);let D=M.dot(c[A])<0?-1:1;o.setXYZW(A,S.x,S.y,S.z,D)}for(let A=0,E=n.count;A<E;++A)l[A]&&_(A);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Kt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,p=n.count;h<p;h++)n.setXYZ(h,0,0,0);let s=new q,r=new q,o=new q,a=new q,c=new q,l=new q,u=new q,f=new q;if(e)for(let h=0,p=e.count;h<p;h+=3){let x=e.getX(h+0),v=e.getX(h+1),m=e.getX(h+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,m),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),a.fromBufferAttribute(n,x),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,m),a.add(u),c.add(u),l.add(u),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let h=0,p=t.count;h<p;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)mn.fromBufferAttribute(e,t),mn.normalize(),e.setXYZ(t,mn.x,mn.y,mn.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,f=a.normalized,h=new l.constructor(c.length*u),p=0,x=0;for(let v=0,m=c.length;v<m;v++){a.isInterleavedBufferAttribute?p=c[v]*a.data.stride+a.offset:p=c[v]*u;for(let g=0;g<u;g++)h[x++]=l[p++]}return new Kt(h,u,f)}if(this.index===null)return Qe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,f=l.length;u<f;u++){let h=l[u],p=e(h,n);c.push(p)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let f=0,h=l.length;f<h;f++){let p=l[f];u.push(p.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],f=r[l];for(let h=0,p=f.length;h<p;h++)u.push(f[h].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Vc=new q,_m=new q,vm=new nt,fi=class{constructor(e=new q(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Vc.subVectors(n,t).cross(_m.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Vc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||vm.getNormalMatrix(e),s=this.coplanarPoint(Vc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Mm=0,Wi=class extends Mi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Mm++}),this.uuid=Io(),this.name="",this.type="Material",this.blending=Br,this.side=ys,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=sh,this.blendDst=rh,this.blendEquation=Vs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new et(0,0,0),this.blendAlpha=0,this.depthFunc=br,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Qf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ia,this.stencilZFail=Ia,this.stencilZPass=Ia,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Qe(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Qe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new et().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new fi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ct().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ct().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var zi=new q,Hc=new q,da=new q,pa=new q,uo=class{constructor(e=new q,t=new q(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,zi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=zi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(zi.copy(this.origin).addScaledVector(this.direction,t),zi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Hc.copy(e).add(t).multiplyScalar(.5),da.copy(t).sub(e).normalize(),pa.copy(this.origin).sub(Hc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(da),a=pa.dot(this.direction),c=-pa.dot(da),l=pa.lengthSq(),u=Math.abs(1-o*o),f,h,p,x;if(u>0)if(f=o*c-a,h=o*a-c,x=r*u,f>=0)if(h>=-x)if(h<=x){let v=1/u;f*=v,h*=v,p=f*(f+o*h+2*a)+h*(o*f+h+2*c)+l}else h=r,f=Math.max(0,-(o*h+a)),p=-f*f+h*(h+2*c)+l;else h=-r,f=Math.max(0,-(o*h+a)),p=-f*f+h*(h+2*c)+l;else h<=-x?(f=Math.max(0,-(-o*r+a)),h=f>0?-r:Math.min(Math.max(-r,-c),r),p=-f*f+h*(h+2*c)+l):h<=x?(f=0,h=Math.min(Math.max(-r,-c),r),p=h*(h+2*c)+l):(f=Math.max(0,-(o*r+a)),h=f>0?r:Math.min(Math.max(-r,-c),r),p=-f*f+h*(h+2*c)+l);else h=o>0?-r:r,f=Math.max(0,-(o*h+a)),p=-f*f+h*(h+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Hc).addScaledVector(da,h),p}intersectSphere(e,t){if(e.radius<0)return null;zi.subVectors(e.center,this.origin);let n=zi.dot(this.direction),s=zi.dot(zi)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return l>=0?(n=(e.min.x-h.x)*l,s=(e.max.x-h.x)*l):(n=(e.max.x-h.x)*l,s=(e.min.x-h.x)*l),u>=0?(r=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(e.min.z-h.z)*f,c=(e.max.z-h.z)*f):(a=(e.max.z-h.z)*f,c=(e.min.z-h.z)*f),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,zi)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,u=a.z,f=e.x-o.x,h=e.y-o.y,p=e.z-o.z,x=t.x-o.x,v=t.y-o.y,m=t.z-o.z,g=n.x-o.x,y=n.y-o.y,T=n.z-o.z,S=Math.abs(c),M=Math.abs(l),b=Math.abs(u),d,_,A,E,I,D,N,R,B,F,L,W;if(S>=M&&S>=b?(A=c,D=f,B=x,W=g,c>=0?(d=l,_=u,E=h,I=p,N=v,R=m,F=y,L=T):(d=u,_=l,E=p,I=h,N=m,R=v,F=T,L=y)):M>=b?(A=l,D=h,B=v,W=y,l>=0?(d=u,_=c,E=p,I=f,N=m,R=x,F=T,L=g):(d=c,_=u,E=f,I=p,N=x,R=m,F=g,L=T)):(A=u,D=p,B=m,W=T,u>=0?(d=c,_=l,E=f,I=h,N=x,R=v,F=g,L=y):(d=l,_=c,E=h,I=f,N=v,R=x,F=y,L=g)),A===0)return null;let U=d/A,K=_/A,ie=1/A,k=E-U*D,ge=I-K*D,Q=N-U*B,Se=R-K*B,De=F-U*W,ze=L-K*W,Me=De*Se-ze*Q,Je=k*ze-ge*De,Ut=Q*ge-Se*k;if(s){if(Me<0||Je<0||Ut<0)return null}else if((Me<0||Je<0||Ut<0)&&(Me>0||Je>0||Ut>0))return null;let Ve=Me+Je+Ut;if(Ve===0)return null;let Mt=ie*(Me*D+Je*B+Ut*W);return(Ve>0?Mt<0:Mt>0)?null:this.at(Mt/Ve,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Yt=class extends Wi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vi,this.combine=al,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},uf=new Ft,Ds=new uo,ma=new Hi,ff=new q,ga=new q,xa=new q,ya=new q,Wc=new q,_a=new q,df=new q,va=new q,Ct=class extends nn{constructor(e=new Ot,t=new Yt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){_a.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],f=r[c];u!==0&&(Wc.fromBufferAttribute(f,e),o?_a.addScaledVector(Wc,u):_a.addScaledVector(Wc.sub(t),u))}t.add(_a)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ma.copy(n.boundingSphere),ma.applyMatrix4(r),Ds.copy(e.ray).recast(e.near),!(ma.containsPoint(Ds.origin)===!1&&(Ds.intersectSphere(ma,ff)===null||Ds.origin.distanceToSquared(ff)>(e.far-e.near)**2))&&(uf.copy(r).invert(),Ds.copy(e.ray).applyMatrix4(uf),!(n.boundingBox!==null&&Ds.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ds)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,h=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,v=h.length;x<v;x++){let m=h[x],g=o[m.materialIndex],y=Math.max(m.start,p.start),T=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let S=y,M=T;S<M;S+=3){let b=a.getX(S),d=a.getX(S+1),_=a.getX(S+2);s=Ma(this,g,e,n,l,u,f,b,d,_),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let x=Math.max(0,p.start),v=Math.min(a.count,p.start+p.count);for(let m=x,g=v;m<g;m+=3){let y=a.getX(m),T=a.getX(m+1),S=a.getX(m+2);s=Ma(this,o,e,n,l,u,f,y,T,S),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let x=0,v=h.length;x<v;x++){let m=h[x],g=o[m.materialIndex],y=Math.max(m.start,p.start),T=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let S=y,M=T;S<M;S+=3){let b=S,d=S+1,_=S+2;s=Ma(this,g,e,n,l,u,f,b,d,_),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let x=Math.max(0,p.start),v=Math.min(c.count,p.start+p.count);for(let m=x,g=v;m<g;m+=3){let y=m,T=m+1,S=m+2;s=Ma(this,o,e,n,l,u,f,y,T,S),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function bm(i,e,t,n,s,r,o,a){let c;if(e.side===bn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===ys,a),c===null)return null;va.copy(a),va.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(va);return l<t.near||l>t.far?null:{distance:l,point:va.clone(),object:i}}function Ma(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,ga),i.getVertexPosition(c,xa),i.getVertexPosition(l,ya);let u=bm(i,e,t,n,ga,xa,ya,df);if(u){let f=new q;cs.getBarycoord(df,ga,xa,ya,f),s&&(u.uv=cs.getInterpolatedAttribute(s,a,c,l,f,new ct)),r&&(u.uv1=cs.getInterpolatedAttribute(r,a,c,l,f,new ct)),o&&(u.normal=cs.getInterpolatedAttribute(o,a,c,l,f,new q),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:c,c:l,normal:new q,materialIndex:0};cs.getNormal(ga,xa,ya,h.normal),u.face=h,u.barycoord=f}return u}var Us=class extends Cn{constructor(e=null,t=1,n=1,s,r,o,a,c,l=xn,u=xn,f,h){super(null,o,a,c,l,u,s,r,f,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Rr=class extends Kt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},gr=new Ft,pf=new Ft,ba=[],mf=new Si,Sm=new Ft,eo=new Ct,to=new Hi,Fs=class extends Ct{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Rr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Sm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Si),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,gr),mf.copy(e.boundingBox).applyMatrix4(gr),this.boundingBox.union(mf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Hi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,gr),to.copy(e.boundingSphere).applyMatrix4(gr),this.boundingSphere.union(to)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(eo.geometry=this.geometry,eo.material=this.material,eo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),to.copy(this.boundingSphere),to.applyMatrix4(n),e.ray.intersectsSphere(to)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,gr),pf.multiplyMatrices(n,gr),eo.matrixWorld=pf,eo.raycast(e,ba);for(let o=0,a=ba.length;o<a;o++){let c=ba[o];c.instanceId=r,c.object=this,t.push(c)}ba.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Rr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Us(new Float32Array(s*this.count),s,this.count,Vr,ii));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;return r[c]=a,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ns=new Hi,wm=new ct(.5,.5),Sa=new q,fs=class{constructor(e=new fi,t=new fi,n=new fi,s=new fi,r=new fi,o=new fi){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ti,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],f=r[5],h=r[6],p=r[7],x=r[8],v=r[9],m=r[10],g=r[11],y=r[12],T=r[13],S=r[14],M=r[15];if(s[0].setComponents(l-o,p-u,g-x,M-y).normalize(),s[1].setComponents(l+o,p+u,g+x,M+y).normalize(),s[2].setComponents(l+a,p+f,g+v,M+T).normalize(),s[3].setComponents(l-a,p-f,g-v,M-T).normalize(),n)s[4].setComponents(c,h,m,S).normalize(),s[5].setComponents(l-c,p-h,g-m,M-S).normalize();else if(s[4].setComponents(l-c,p-h,g-m,M-S).normalize(),t===ti)s[5].setComponents(l+c,p+h,g+m,M+S).normalize();else if(t===Sr)s[5].setComponents(c,h,m,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ns.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ns.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ns)}intersectsSprite(e){Ns.center.set(0,0,0);let t=wm.distanceTo(e.center);return Ns.radius=.7071067811865476+t,Ns.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ns)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Sa.x=s.normal.x>0?e.max.x:e.min.x,Sa.y=s.normal.y>0?e.max.y:e.min.y,Sa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Sa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},gf=new Ft,Wa=class i{constructor(){this.coordinateSystem=ti,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];gf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new fs),n[s].setFromProjectionMatrix(gf,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new fs),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var ds=class extends Wi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new et(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},xf=new Ft,Kc=new uo,wa=new Hi,Ta=new q,wi=class extends nn{constructor(e=new Ot,t=new ds){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),wa.copy(n.boundingSphere),wa.applyMatrix4(s),wa.radius+=r,e.ray.intersectsSphere(wa)===!1)return;xf.copy(s).invert(),Kc.copy(e.ray).applyMatrix4(xf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,f=n.attributes.position;if(l!==null){let h=Math.max(0,o.start),p=Math.min(l.count,o.start+o.count);for(let x=h,v=p;x<v;x++){let m=l.getX(x);Ta.fromBufferAttribute(f,m),yf(Ta,m,c,s,e,t,this)}}else{let h=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let x=h,v=p;x<v;x++)Ta.fromBufferAttribute(f,x),yf(Ta,x,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function yf(i,e,t,n,s,r,o){let a=Kc.distanceSqToPoint(i);if(a<t){let c=new q;Kc.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var fo=class extends Cn{constructor(e=[],t=Hs,n,s,r,o,a,c,l,u){super(e,t,n,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ps=class extends Cn{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Xi=class extends Cn{constructor(e,t,n=di,s,r,o,a=xn,c=xn,l,u=Gi,f=1){if(u!==Gi&&u!==Zi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:f};super(h,s,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ar(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},po=class extends Xi{constructor(e,t=di,n=Hs,s,r,o=xn,a=xn,c,l=Gi){let u={width:e,height:e,depth:1},f=[u,u,u,u,u,u];super(e,e,t,n,s,r,o,a,c,l),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},mo=class extends Cn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ni=class i extends Ot{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],f=[],h=0,p=0;x("z","y","x",-1,-1,n,t,e,o,r,0),x("z","y","x",1,-1,n,t,-e,o,r,1),x("x","z","y",1,1,e,n,t,s,o,2),x("x","z","y",1,-1,e,n,-t,s,o,3),x("x","y","z",1,-1,e,t,n,s,r,4),x("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ot(l,3)),this.setAttribute("normal",new ot(u,3)),this.setAttribute("uv",new ot(f,2));function x(v,m,g,y,T,S,M,b,d,_,A){let E=S/d,I=M/_,D=S/2,N=M/2,R=b/2,B=d+1,F=_+1,L=0,W=0,U=new q;for(let K=0;K<F;K++){let ie=K*I-N;for(let k=0;k<B;k++){let ge=k*E-D;U[v]=ge*y,U[m]=ie*T,U[g]=R,l.push(U.x,U.y,U.z),U[v]=0,U[m]=0,U[g]=b>0?1:-1,u.push(U.x,U.y,U.z),f.push(k/d),f.push(1-K/_),L+=1}}for(let K=0;K<_;K++)for(let ie=0;ie<d;ie++){let k=h+ie+B*K,ge=h+ie+B*(K+1),Q=h+(ie+1)+B*(K+1),Se=h+(ie+1)+B*K;c.push(k,ge,Se),c.push(ge,Q,Se),W+=6}a.addGroup(p,W,A),p+=W,h+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Ir=class i extends Ot{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new q,u=new ct;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let f=0,h=3;f<=t;f++,h+=3){let p=n+f/t*s;l.x=e*Math.cos(p),l.y=e*Math.sin(p),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[h]/e+1)/2,u.y=(o[h+1]/e+1)/2,c.push(u.x,u.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new ot(o,3)),this.setAttribute("normal",new ot(a,3)),this.setAttribute("uv",new ot(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Os=class i extends Ot{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],f=[],h=[],p=[],x=0,v=[],m=n/2,g=0;y(),o===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(u),this.setAttribute("position",new ot(f,3)),this.setAttribute("normal",new ot(h,3)),this.setAttribute("uv",new ot(p,2));function y(){let S=new q,M=new q,b=0,d=(t-e)/n;for(let _=0;_<=r;_++){let A=[],E=_/r,I=E*(t-e)+e;for(let D=0;D<=s;D++){let N=D/s,R=N*c+a,B=Math.sin(R),F=Math.cos(R);M.x=I*B,M.y=-E*n+m,M.z=I*F,f.push(M.x,M.y,M.z),S.set(B,d,F).normalize(),h.push(S.x,S.y,S.z),p.push(N,1-E),A.push(x++)}v.push(A)}for(let _=0;_<s;_++)for(let A=0;A<r;A++){let E=v[A][_],I=v[A+1][_],D=v[A+1][_+1],N=v[A][_+1];(e>0||A!==0)&&(u.push(E,I,N),b+=3),(t>0||A!==r-1)&&(u.push(I,D,N),b+=3)}l.addGroup(g,b,0),g+=b}function T(S){let M=x,b=new ct,d=new q,_=0,A=S===!0?e:t,E=S===!0?1:-1;for(let D=1;D<=s;D++)f.push(0,m*E,0),h.push(0,E,0),p.push(.5,.5),x++;let I=x;for(let D=0;D<=s;D++){let R=D/s*c+a,B=Math.cos(R),F=Math.sin(R);d.x=A*F,d.y=m*E,d.z=A*B,f.push(d.x,d.y,d.z),h.push(0,E,0),b.x=B*.5+.5,b.y=F*.5*E+.5,p.push(b.x,b.y),x++}for(let D=0;D<s;D++){let N=M+D,R=I+D;S===!0?u.push(R,R+1,N):u.push(R+1,R,N),_+=3}l.addGroup(g,_,S===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},go=class i extends Os{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Xa=class i extends Ot{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),l(n),u(),this.setAttribute("position",new ot(r,3)),this.setAttribute("normal",new ot(r.slice(),3)),this.setAttribute("uv",new ot(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let T=new q,S=new q,M=new q;for(let b=0;b<t.length;b+=3)p(t[b+0],T),p(t[b+1],S),p(t[b+2],M),c(T,S,M,y)}function c(y,T,S,M){let b=M+1,d=[];for(let _=0;_<=b;_++){d[_]=[];let A=y.clone().lerp(S,_/b),E=T.clone().lerp(S,_/b),I=b-_;for(let D=0;D<=I;D++)D===0&&_===b?d[_][D]=A:d[_][D]=A.clone().lerp(E,D/I)}for(let _=0;_<b;_++)for(let A=0;A<2*(b-_)-1;A++){let E=Math.floor(A/2);A%2===0?(h(d[_][E+1]),h(d[_+1][E]),h(d[_][E])):(h(d[_][E+1]),h(d[_+1][E+1]),h(d[_+1][E]))}}function l(y){let T=new q;for(let S=0;S<r.length;S+=3)T.x=r[S+0],T.y=r[S+1],T.z=r[S+2],T.normalize().multiplyScalar(y),r[S+0]=T.x,r[S+1]=T.y,r[S+2]=T.z}function u(){let y=new q;for(let T=0;T<r.length;T+=3){y.x=r[T+0],y.y=r[T+1],y.z=r[T+2];let S=m(y)/2/Math.PI+.5,M=g(y)/Math.PI+.5;o.push(S,1-M)}x(),f()}function f(){for(let y=0;y<o.length;y+=6){let T=o[y+0],S=o[y+2],M=o[y+4],b=Math.max(T,S,M),d=Math.min(T,S,M);b>.9&&d<.1&&(T<.2&&(o[y+0]+=1),S<.2&&(o[y+2]+=1),M<.2&&(o[y+4]+=1))}}function h(y){r.push(y.x,y.y,y.z)}function p(y,T){let S=y*3;T.x=e[S+0],T.y=e[S+1],T.z=e[S+2]}function x(){let y=new q,T=new q,S=new q,M=new q,b=new ct,d=new ct,_=new ct;for(let A=0,E=0;A<r.length;A+=9,E+=6){y.set(r[A+0],r[A+1],r[A+2]),T.set(r[A+3],r[A+4],r[A+5]),S.set(r[A+6],r[A+7],r[A+8]),b.set(o[E+0],o[E+1]),d.set(o[E+2],o[E+3]),_.set(o[E+4],o[E+5]),M.copy(y).add(T).add(S).divideScalar(3);let I=m(M);v(b,E+0,y,I),v(d,E+2,T,I),v(_,E+4,S,I)}}function v(y,T,S,M){M<0&&y.x===1&&(o[T]=y.x-1),S.x===0&&S.z===0&&(o[T]=M/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function g(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var Pr=class i extends Xa{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var On=class i extends Ot{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,u=c+1,f=e/a,h=t/c,p=[],x=[],v=[],m=[];for(let g=0;g<u;g++){let y=g*h-o;for(let T=0;T<l;T++){let S=T*f-r;x.push(S,-y,0),v.push(0,0,1),m.push(T/a),m.push(1-g/c)}}for(let g=0;g<c;g++)for(let y=0;y<a;y++){let T=y+l*g,S=y+l*(g+1),M=y+1+l*(g+1),b=y+1+l*g;p.push(T,S,b),p.push(S,M,b)}this.setIndex(p),this.setAttribute("position",new ot(x,3)),this.setAttribute("normal",new ot(v,3)),this.setAttribute("uv",new ot(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},zs=class i extends Ot{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],u=[],f=e,h=(t-e)/s,p=new q,x=new ct;for(let v=0;v<=s;v++){for(let m=0;m<=n;m++){let g=r+m/n*o;p.x=f*Math.cos(g),p.y=f*Math.sin(g),c.push(p.x,p.y,p.z),l.push(0,0,1),x.x=(p.x/t+1)/2,x.y=(p.y/t+1)/2,u.push(x.x,x.y)}f+=h}for(let v=0;v<s;v++){let m=v*(n+1);for(let g=0;g<n;g++){let y=g+m,T=y,S=y+n+1,M=y+n+2,b=y+1;a.push(T,S,b),a.push(S,M,b)}}this.setIndex(a),this.setAttribute("position",new ot(c,3)),this.setAttribute("normal",new ot(l,3)),this.setAttribute("uv",new ot(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Lr=class i extends Ot{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,u=[],f=new q,h=new q,p=[],x=[],v=[],m=[];for(let g=0;g<=n;g++){let y=[],T=g/n,S=o+T*a,M=e*Math.cos(S),b=Math.sqrt(e*e-M*M),d=0;g===0&&o===0?d=.5/t:g===n&&c===Math.PI&&(d=-.5/t);for(let _=0;_<=t;_++){let A=_/t,E=s+A*r;f.x=-b*Math.cos(E),f.y=M,f.z=b*Math.sin(E),x.push(f.x,f.y,f.z),h.copy(f).normalize(),v.push(h.x,h.y,h.z),m.push(A+d,1-T),y.push(l++)}u.push(y)}for(let g=0;g<n;g++)for(let y=0;y<t;y++){let T=u[g][y+1],S=u[g][y],M=u[g+1][y],b=u[g+1][y+1];(g!==0||o>0)&&p.push(T,S,b),(g!==n-1||c<Math.PI)&&p.push(S,M,b)}this.setIndex(p),this.setAttribute("position",new ot(x,3)),this.setAttribute("normal",new ot(v,3)),this.setAttribute("uv",new ot(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Dr=class i extends Ot{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let c=[],l=[],u=[],f=[],h=new q,p=new q,x=new q;for(let v=0;v<=n;v++){let m=o+v/n*a;for(let g=0;g<=s;g++){let y=g/s*r;p.x=(e+t*Math.cos(m))*Math.cos(y),p.y=(e+t*Math.cos(m))*Math.sin(y),p.z=t*Math.sin(m),l.push(p.x,p.y,p.z),h.x=e*Math.cos(y),h.y=e*Math.sin(y),x.subVectors(p,h).normalize(),u.push(x.x,x.y,x.z),f.push(g/s),f.push(v/n)}}for(let v=1;v<=n;v++)for(let m=1;m<=s;m++){let g=(s+1)*v+m-1,y=(s+1)*(v-1)+m-1,T=(s+1)*(v-1)+m,S=(s+1)*v+m;c.push(g,y,S),c.push(y,T,S)}this.setIndex(c),this.setAttribute("position",new ot(l,3)),this.setAttribute("normal",new ot(u,3)),this.setAttribute("uv",new ot(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function Xs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(_f(s))s.isRenderTargetTexture?(Qe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(_f(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Rn(i){let e={};for(let t=0;t<i.length;t++){let n=Xs(i[t]);for(let s in n)e[s]=n[s]}return e}function _f(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Tm(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Ah(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:_t.workingColorSpace}var fd={clone:Xs,merge:Rn},Am=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Em=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,an=class extends Wi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Am,this.fragmentShader=Em,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Xs(e.uniforms),this.uniformsGroups=Tm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new et().setHex(s.value);break;case"v2":this.uniforms[n].value=new ct().fromArray(s.value);break;case"v3":this.uniforms[n].value=new q().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ht().fromArray(s.value);break;case"m3":this.uniforms[n].value=new nt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ft().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},qa=class extends an{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Zn=class extends Wi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Yl,this.normalScale=new ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vi,this.combine=al,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ya=class extends Wi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=$f,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Za=class extends Wi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function xr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Aa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ms=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ja=class extends ms{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Yc,endingEnd:Yc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Zc:r=e,a=2*t-n;break;case Jc:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Zc:o=e,c=2*n-t;break;case Jc:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,p=this._weightNext,x=(n-t)/(s-t),v=x*x,m=v*x,g=-h*m+2*h*v-h*x,y=(1+h)*m+(-1.5-2*h)*v+(-.5+h)*x+1,T=(-1-p)*m+(1.5+p)*v+.5*x,S=p*m-p*v;for(let M=0;M!==a;++M)r[M]=g*o[u+M]+y*o[l+M]+T*o[c+M]+S*o[f+M];return r}},Ka=class extends ms{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(n-t)/(s-t),f=1-u;for(let h=0;h!==a;++h)r[h]=o[l+h]*f+o[c+h]*u;return r}},$a=class extends ms{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ja=class extends ms{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this.inTangents,f=this.outTangents;if(!u||!f){let x=(n-t)/(s-t),v=1-x;for(let m=0;m!==a;++m)r[m]=o[l+m]*v+o[c+m]*x;return r}let h=a*2,p=e-1;for(let x=0;x!==a;++x){let v=o[l+x],m=o[c+x],g=p*h+x*2,y=f[g],T=f[g+1],S=e*h+x*2,M=u[S],b=u[S+1],d=Rm(n,t,y,M,s);r[x]=dd(d,v,T,b,m)}return r}};function dd(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Cm(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Rm(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=dd(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let c=Cm(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var Jn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=xr(t,this.TimeBufferType),this.values=xr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:xr(e.times,Array),values:xr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Aa(e.settings)&&(n.settings={inTangents:xr(e.settings.inTangents,Array),outTangents:xr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new $a(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ka(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ja(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ja(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case io:t=this.InterpolantFactoryMethodDiscrete;break;case Ba:t=this.InterpolantFactoryMethodLinear;break;case Ra:t=this.InterpolantFactoryMethodSmooth;break;case qc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Qe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return io;case this.InterpolantFactoryMethodLinear:return Ba;case this.InterpolantFactoryMethodSmooth:return Ra;case this.InterpolantFactoryMethodBezier:return qc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Aa(this.settings)&&(vf(this.settings.inTangents,e),vf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Aa(this.settings)&&(Mf(this.settings.inTangents,e),Mf(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(tt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(tt("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){tt("KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){tt("KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&nm(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){tt("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ra,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(s)c=!0;else{let f=a*n,h=f-n,p=f+n;for(let x=0;x!==n;++x){let v=t[f+x];if(v!==t[h+x]||v!==t[p+x]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let f=a*n,h=o*n;for(let p=0;p!==n;++p)t[h+p]=t[f+p]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Aa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function vf(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Mf(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Jn.prototype.ValueTypeName="";Jn.prototype.TimeBufferType=Float32Array;Jn.prototype.ValueBufferType=Float32Array;Jn.prototype.DefaultInterpolation=Ba;var gs=class extends Jn{constructor(e,t,n){super(e,t,n)}};gs.prototype.ValueTypeName="bool";gs.prototype.ValueBufferType=Array;gs.prototype.DefaultInterpolation=io;gs.prototype.InterpolantFactoryMethodLinear=void 0;gs.prototype.InterpolantFactoryMethodSmooth=void 0;var Qa=class extends Jn{constructor(e,t,n,s){super(e,t,n,s)}};Qa.prototype.ValueTypeName="color";var el=class extends Jn{constructor(e,t,n,s){super(e,t,n,s)}};el.prototype.ValueTypeName="number";var tl=class extends ms{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let u=l+a;l!==u;l+=4)bi.slerpFlat(r,0,o,l-a,o,l,c);return r}},xo=class extends Jn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new tl(this.times,this.values,this.getValueSize(),e)}};xo.prototype.ValueTypeName="quaternion";xo.prototype.InterpolantFactoryMethodSmooth=void 0;var xs=class extends Jn{constructor(e,t,n){super(e,t,n)}};xs.prototype.ValueTypeName="string";xs.prototype.ValueBufferType=Array;xs.prototype.DefaultInterpolation=io;xs.prototype.InterpolantFactoryMethodLinear=void 0;xs.prototype.InterpolantFactoryMethodSmooth=void 0;var nl=class extends Jn{constructor(e,t,n,s){super(e,t,n,s)}};nl.prototype.ValueTypeName="vector";var Pa={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(bf(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!bf(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function bf(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var il=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,f){return l.push(u,f),this},this.removeHandler=function(u){let f=l.indexOf(u);return f!==-1&&l.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=l.length;f<h;f+=2){let p=l[f],x=l[f+1];if(p.global&&(p.lastIndex=0),p.test(u))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},pd=new il,Nr=class{constructor(e){this.manager=e!==void 0?e:pd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Nr.DEFAULT_MATERIAL_NAME="__DEFAULT";var yr=new WeakMap,sl=class extends Nr{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Pa.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let f=yr.get(o);f===void 0&&(f=[],yr.set(o,f)),f.push({onLoad:t,onError:s})}return o}let a=wr("img");function c(){u(),t&&t(this);let f=yr.get(this)||[];for(let h=0;h<f.length;h++){let p=f[h];p.onLoad&&p.onLoad(this)}yr.delete(this),r.manager.itemEnd(e)}function l(f){u(),s&&s(f),Pa.remove(`image:${e}`);let h=yr.get(this)||[];for(let p=0;p<h.length;p++){let x=h[p];x.onError&&x.onError(f)}yr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Pa.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var yo=class extends Nr{constructor(e){super(e)}load(e,t,n,s){let r=new Cn,o=new sl(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Ur=class extends nn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new et(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Fr=class extends Ur{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(nn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new et(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Xc=new Ft,Sf=new q,wf=new q,_o=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ct(512,512),this.mapType=Vn,this.map=null,this.mapPass=null,this.matrix=new Ft,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new fs,this._frameExtents=new ct(1,1),this._viewportCount=1,this._viewports=[new Ht(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Sf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Sf),wf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(wf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Xc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Xc,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===Sr||e.reversedDepth?t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),t.multiply(Xc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ea=new q,Ca=new bi,_i=new q,vo=class extends nn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ft,this.projectionMatrix=new Ft,this.projectionMatrixInverse=new Ft,this.coordinateSystem=ti,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ea,Ca,_i),_i.x===1&&_i.y===1&&_i.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ea,Ca,_i.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Ea,Ca,_i),_i.x===1&&_i.y===1&&_i.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ea,Ca,_i.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ls=new q,Tf=new ct,Af=new ct,gn=class extends vo{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ka*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(wc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ka*2*Math.atan(Math.tan(wc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ls.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ls.x,ls.y).multiplyScalar(-e/ls.z),ls.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ls.x,ls.y).multiplyScalar(-e/ls.z)}getViewSize(e,t){return this.getViewBounds(e,Tf,Af),t.subVectors(Af,Tf)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(wc*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var $c=class extends _o{constructor(){super(new gn(90,1,.5,500)),this.isPointLightShadow=!0}},Mo=class extends Ur{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new $c}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},bo=class extends vo{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},jc=class extends _o{constructor(){super(new bo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Bs=class extends Ur{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(nn.DEFAULT_UP),this.updateMatrix(),this.target=new nn,this.shadow=new jc}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var _r=-90,vr=1,Or=class extends nn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new gn(_r,vr,e,t);s.layers=this.layers,this.add(s);let r=new gn(_r,vr,e,t);r.layers=this.layers,this.add(r);let o=new gn(_r,vr,e,t);o.layers=this.layers,this.add(o);let a=new gn(_r,vr,e,t);a.layers=this.layers,this.add(a);let c=new gn(_r,vr,e,t);c.layers=this.layers,this.add(c);let l=new gn(_r,vr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===ti)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Sr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(f,h,p),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},rl=class extends gn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Eh="\\[\\]\\.:\\/",Im=new RegExp("["+Eh+"]","g"),Ch="[^"+Eh+"]",Pm="[^"+Eh.replace("\\.","")+"]",Lm=/((?:WC+[\/:])*)/.source.replace("WC",Ch),Dm=/(WCOD+)?/.source.replace("WCOD",Pm),Nm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ch),Um=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ch),Fm=new RegExp("^"+Lm+Dm+Nm+Um+"$"),Om=["material","materials","bones","map"],Qc=class{constructor(e,t,n){let s=n||Vt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Vt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Im,"")}static parseTrackName(e){let t=Fm.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Om.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Qe("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){tt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){tt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){tt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){tt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){tt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){tt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){tt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;tt("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){tt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){tt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Vt.Composite=Qc;Vt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Vt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Vt.prototype.GetterByBindingType=[Vt.prototype._getValue_direct,Vt.prototype._getValue_array,Vt.prototype._getValue_arrayElement,Vt.prototype._getValue_toArray];Vt.prototype.SetterByBindingTypeAndVersioning=[[Vt.prototype._setValue_direct,Vt.prototype._setValue_direct_setNeedsUpdate,Vt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Vt.prototype._setValue_array,Vt.prototype._setValue_array_setNeedsUpdate,Vt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Vt.prototype._setValue_arrayElement,Vt.prototype._setValue_arrayElement_setNeedsUpdate,Vt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Vt.prototype._setValue_fromArray,Vt.prototype._setValue_fromArray_setNeedsUpdate,Vt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var z_=new Float32Array(1);var Nh=class Nh{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};Nh.prototype.isMatrix2=!0;var eh=Nh;function Rh(i,e,t,n){let s=zm(n);switch(t){case yh:return i*e;case Vr:return i*e/s.components*s.byteLength;case pl:return i*e/s.components*s.byteLength;case _s:return i*e*2/s.components*s.byteLength;case ml:return i*e*2/s.components*s.byteLength;case _h:return i*e*3/s.components*s.byteLength;case mi:return i*e*4/s.components*s.byteLength;case gl:return i*e*4/s.components*s.byteLength;case wo:case To:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ao:case Eo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case yl:case vl:return Math.max(i,16)*Math.max(e,8)/4;case xl:case _l:return Math.max(i,8)*Math.max(e,8)/2;case Ml:case bl:case wl:case Tl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Sl:case Co:case Al:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case El:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Cl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Rl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Il:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Pl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ll:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Dl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Nl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ul:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Fl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ol:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case zl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Bl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case kl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Gl:case Vl:case Hl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Wl:case Xl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ro:case ql:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function zm(i){switch(i){case Vn:case ph:return{byteLength:1,components:1};case Gr:case mh:case pi:return{byteLength:2,components:1};case fl:case dl:return{byteLength:2,components:4};case di:case ul:case ii:return{byteLength:4,components:1};case gh:case xh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Qe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Fd(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function qm(i){let e=new WeakMap;function t(a,c){let l=a.array,u=a.usage,f=l.byteLength,h=i.createBuffer();i.bindBuffer(c,h),i.bufferData(c,l,u),a.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,c,l){let u=c.array,f=c.updateRanges;if(i.bindBuffer(l,a),f.length===0)i.bufferSubData(l,0,u);else{f.sort((p,x)=>p.start-x.start);let h=0;for(let p=1;p<f.length;p++){let x=f[h],v=f[p];v.start<=x.start+x.count+1?x.count=Math.max(x.count,v.start+v.count-x.start):(++h,f[h]=v)}f.length=h+1;for(let p=0,x=f.length;p<x;p++){let v=f[p];i.bufferSubData(l,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Ym=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Zm=`#ifdef USE_ALPHAHASH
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
#endif`,Jm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Km=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,$m=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,jm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Qm=`#ifdef USE_AOMAP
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
#endif`,e0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,t0=`#ifdef USE_BATCHING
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
#endif`,n0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,i0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,s0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,r0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,o0=`#ifdef USE_IRIDESCENCE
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
#endif`,a0=`#ifdef USE_BUMPMAP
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
#endif`,l0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,c0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,h0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,u0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,f0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,d0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,p0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,m0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,g0=`#define PI 3.141592653589793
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
} // validated`,x0=`vec3 transformedNormal = objectNormal;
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
#endif`,y0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,_0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,v0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,M0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,b0="gl_FragColor = linearToOutputTexel( gl_FragColor );",S0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,w0=`#ifdef USE_ENVMAP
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
#endif`,T0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,A0=`#ifdef USE_ENVMAP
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
#endif`,E0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,C0=`#ifdef USE_ENVMAP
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
#endif`,R0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,I0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,P0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,L0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,D0=`#ifdef USE_GRADIENTMAP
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
}`,N0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,U0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,F0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,O0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,z0=`#ifdef USE_ENVMAP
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
#endif`,B0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,k0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,G0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,V0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,H0=`PhysicalMaterial material;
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
#endif`,W0=`uniform sampler2D dfgLUT;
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
}`,X0=`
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
#endif`,q0=`#if defined( RE_IndirectDiffuse )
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
#endif`,Y0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Z0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,J0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,K0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,j0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Q0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,eg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,tg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ng=`#if defined( USE_POINTS_UV )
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
#endif`,ig=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,sg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,rg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,og=`#if defined( USE_MORPHCOLORS )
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
#endif`,ag=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lg=`#ifdef USE_MORPHTARGETS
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
#endif`,cg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ug=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,fg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,mg=`#ifdef USE_NORMALMAP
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
#endif`,gg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,xg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,yg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,_g=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,vg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Mg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,bg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Sg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,wg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Tg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ag=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Eg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Cg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Rg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ig=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Pg=`float getShadowMask() {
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
}`,Lg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Dg=`#ifdef USE_SKINNING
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
#endif`,Ng=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ug=`#ifdef USE_SKINNING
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
#endif`,Fg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Og=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,zg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Bg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,kg=`#ifdef USE_TRANSMISSION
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
#endif`,Gg=`#ifdef USE_TRANSMISSION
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
#endif`,Vg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,qg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Yg=`uniform sampler2D t2D;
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
}`,Zg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jg=`uniform float backgroundBlurriness;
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
}`,Kg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$g=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jg=`#include <common>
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
}`,Qg=`#if DEPTH_PACKING == 3200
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
}`,ex=`#define DISTANCE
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
}`,tx=`#define DISTANCE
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
}`,nx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ix=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sx=`uniform float scale;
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
}`,rx=`uniform vec3 diffuse;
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
}`,ox=`#include <common>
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
}`,ax=`uniform vec3 diffuse;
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
}`,lx=`#define LAMBERT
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
}`,cx=`#define LAMBERT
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
}`,hx=`#define MATCAP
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
}`,ux=`#define MATCAP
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
}`,fx=`#define NORMAL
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
}`,dx=`#define NORMAL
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
}`,px=`#define PHONG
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
}`,mx=`#define PHONG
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
}`,gx=`#define STANDARD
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
}`,xx=`#define STANDARD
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
}`,yx=`#define TOON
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
}`,_x=`#define TOON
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
}`,vx=`uniform float size;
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
}`,Mx=`uniform vec3 diffuse;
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
}`,bx=`#include <common>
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
}`,Sx=`uniform vec3 color;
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
}`,wx=`uniform float rotation;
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
}`,Tx=`uniform vec3 diffuse;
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
}`,ft={alphahash_fragment:Ym,alphahash_pars_fragment:Zm,alphamap_fragment:Jm,alphamap_pars_fragment:Km,alphatest_fragment:$m,alphatest_pars_fragment:jm,aomap_fragment:Qm,aomap_pars_fragment:e0,batching_pars_vertex:t0,batching_vertex:n0,begin_vertex:i0,beginnormal_vertex:s0,bsdfs:r0,iridescence_fragment:o0,bumpmap_pars_fragment:a0,clipping_planes_fragment:l0,clipping_planes_pars_fragment:c0,clipping_planes_pars_vertex:h0,clipping_planes_vertex:u0,color_fragment:f0,color_pars_fragment:d0,color_pars_vertex:p0,color_vertex:m0,common:g0,defaultnormal_vertex:x0,displacementmap_pars_vertex:y0,displacementmap_vertex:_0,emissivemap_fragment:v0,emissivemap_pars_fragment:M0,colorspace_fragment:b0,colorspace_pars_fragment:S0,envmap_fragment:w0,envmap_common_pars_fragment:T0,envmap_pars_fragment:A0,envmap_pars_vertex:E0,envmap_physical_pars_fragment:z0,envmap_vertex:C0,fog_vertex:R0,fog_pars_vertex:I0,fog_fragment:P0,fog_pars_fragment:L0,gradientmap_pars_fragment:D0,lightmap_pars_fragment:N0,lights_lambert_fragment:U0,lights_lambert_pars_fragment:F0,lights_pars_begin:O0,lights_toon_fragment:B0,lights_toon_pars_fragment:k0,lights_phong_fragment:G0,lights_phong_pars_fragment:V0,lights_physical_fragment:H0,lights_physical_pars_fragment:W0,lights_fragment_begin:X0,lights_fragment_maps:q0,lights_fragment_end:Y0,lightprobes_pars_fragment:Z0,logdepthbuf_fragment:J0,logdepthbuf_pars_fragment:K0,logdepthbuf_pars_vertex:$0,logdepthbuf_vertex:j0,map_fragment:Q0,map_pars_fragment:eg,map_particle_fragment:tg,map_particle_pars_fragment:ng,metalnessmap_fragment:ig,metalnessmap_pars_fragment:sg,morphinstance_vertex:rg,morphcolor_vertex:og,morphnormal_vertex:ag,morphtarget_pars_vertex:lg,morphtarget_vertex:cg,normal_fragment_begin:hg,normal_fragment_maps:ug,normal_pars_fragment:fg,normal_pars_vertex:dg,normal_vertex:pg,normalmap_pars_fragment:mg,clearcoat_normal_fragment_begin:gg,clearcoat_normal_fragment_maps:xg,clearcoat_pars_fragment:yg,iridescence_pars_fragment:_g,opaque_fragment:vg,packing:Mg,premultiplied_alpha_fragment:bg,project_vertex:Sg,dithering_fragment:wg,dithering_pars_fragment:Tg,roughnessmap_fragment:Ag,roughnessmap_pars_fragment:Eg,shadowmap_pars_fragment:Cg,shadowmap_pars_vertex:Rg,shadowmap_vertex:Ig,shadowmask_pars_fragment:Pg,skinbase_vertex:Lg,skinning_pars_vertex:Dg,skinning_vertex:Ng,skinnormal_vertex:Ug,specularmap_fragment:Fg,specularmap_pars_fragment:Og,tonemapping_fragment:zg,tonemapping_pars_fragment:Bg,transmission_fragment:kg,transmission_pars_fragment:Gg,uv_pars_fragment:Vg,uv_pars_vertex:Hg,uv_vertex:Wg,worldpos_vertex:Xg,background_vert:qg,background_frag:Yg,backgroundCube_vert:Zg,backgroundCube_frag:Jg,cube_vert:Kg,cube_frag:$g,depth_vert:jg,depth_frag:Qg,distance_vert:ex,distance_frag:tx,equirect_vert:nx,equirect_frag:ix,linedashed_vert:sx,linedashed_frag:rx,meshbasic_vert:ox,meshbasic_frag:ax,meshlambert_vert:lx,meshlambert_frag:cx,meshmatcap_vert:hx,meshmatcap_frag:ux,meshnormal_vert:fx,meshnormal_frag:dx,meshphong_vert:px,meshphong_frag:mx,meshphysical_vert:gx,meshphysical_frag:xx,meshtoon_vert:yx,meshtoon_frag:_x,points_vert:vx,points_frag:Mx,shadow_vert:bx,shadow_frag:Sx,sprite_vert:wx,sprite_frag:Tx},Pe={common:{diffuse:{value:new et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new nt}},envmap:{envMap:{value:null},envMapRotation:{value:new nt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new nt},normalScale:{value:new ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new et(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0},uvTransform:{value:new nt}},sprite:{diffuse:{value:new et(16777215)},opacity:{value:1},center:{value:new ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}}},Ei={basic:{uniforms:Rn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.fog]),vertexShader:ft.meshbasic_vert,fragmentShader:ft.meshbasic_frag},lambert:{uniforms:Rn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new et(0)},envMapIntensity:{value:1}}]),vertexShader:ft.meshlambert_vert,fragmentShader:ft.meshlambert_frag},phong:{uniforms:Rn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new et(0)},specular:{value:new et(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ft.meshphong_vert,fragmentShader:ft.meshphong_frag},standard:{uniforms:Rn([Pe.common,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.roughnessmap,Pe.metalnessmap,Pe.fog,Pe.lights,{emissive:{value:new et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag},toon:{uniforms:Rn([Pe.common,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.gradientmap,Pe.fog,Pe.lights,{emissive:{value:new et(0)}}]),vertexShader:ft.meshtoon_vert,fragmentShader:ft.meshtoon_frag},matcap:{uniforms:Rn([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,{matcap:{value:null}}]),vertexShader:ft.meshmatcap_vert,fragmentShader:ft.meshmatcap_frag},points:{uniforms:Rn([Pe.points,Pe.fog]),vertexShader:ft.points_vert,fragmentShader:ft.points_frag},dashed:{uniforms:Rn([Pe.common,Pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ft.linedashed_vert,fragmentShader:ft.linedashed_frag},depth:{uniforms:Rn([Pe.common,Pe.displacementmap]),vertexShader:ft.depth_vert,fragmentShader:ft.depth_frag},normal:{uniforms:Rn([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,{opacity:{value:1}}]),vertexShader:ft.meshnormal_vert,fragmentShader:ft.meshnormal_frag},sprite:{uniforms:Rn([Pe.sprite,Pe.fog]),vertexShader:ft.sprite_vert,fragmentShader:ft.sprite_frag},background:{uniforms:{uvTransform:{value:new nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ft.background_vert,fragmentShader:ft.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new nt}},vertexShader:ft.backgroundCube_vert,fragmentShader:ft.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ft.cube_vert,fragmentShader:ft.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ft.equirect_vert,fragmentShader:ft.equirect_frag},distance:{uniforms:Rn([Pe.common,Pe.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ft.distance_vert,fragmentShader:ft.distance_frag},shadow:{uniforms:Rn([Pe.lights,Pe.fog,{color:{value:new et(0)},opacity:{value:1}}]),vertexShader:ft.shadow_vert,fragmentShader:ft.shadow_frag}};Ei.physical={uniforms:Rn([Ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new nt},clearcoatNormalScale:{value:new ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new nt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new nt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new nt},sheen:{value:0},sheenColor:{value:new et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new nt},transmissionSamplerSize:{value:new ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new nt},attenuationDistance:{value:0},attenuationColor:{value:new et(0)},specularColor:{value:new et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new nt},anisotropyVector:{value:new ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new nt}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag};var Zl={r:0,b:0,g:0},Ax=new Ft,Od=new nt;Od.set(-1,0,0,0,1,0,0,0,1);function Ex(i,e,t,n,s,r){let o=new et(0),a=s===!0?0:1,c,l,u=null,f=0,h=null;function p(y){let T=y.isScene===!0?y.background:null;if(T&&T.isTexture){let S=y.backgroundBlurriness>0;T=e.get(T,S)}return T}function x(y){let T=!1,S=p(y);S===null?m(o,a):S&&S.isColor&&(m(S,1),T=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||T)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(y,T){let S=p(T);S&&S.isCubeTexture?(l===void 0&&(l=new Ct(new ni(1,1,1),new an({name:"BackgroundCubeMaterial",uniforms:Xs(Ei.backgroundCube.uniforms),vertexShader:Ei.backgroundCube.vertexShader,fragmentShader:Ei.backgroundCube.fragmentShader,side:bn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(M,b,d){this.matrixWorld.copyPosition(d.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=S,l.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Ax.makeRotationFromEuler(T.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Od),l.material.toneMapped=_t.getTransfer(S.colorSpace)!==Lt,(u!==S||f!==S.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=S,f=S.version,h=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null)):S&&S.isTexture&&(c===void 0&&(c=new Ct(new On(2,2),new an({name:"BackgroundMaterial",uniforms:Xs(Ei.background.uniforms),vertexShader:Ei.background.vertexShader,fragmentShader:Ei.background.fragmentShader,side:ys,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=S,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.toneMapped=_t.getTransfer(S.colorSpace)!==Lt,S.matrixAutoUpdate===!0&&S.updateMatrix(),c.material.uniforms.uvTransform.value.copy(S.matrix),(u!==S||f!==S.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=S,f=S.version,h=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function m(y,T){y.getRGB(Zl,Ah(i)),t.buffers.color.setClear(Zl.r,Zl.g,Zl.b,T,r)}function g(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,T=1){o.set(y),a=T,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,m(o,a)},render:x,addToRenderList:v,dispose:g}}function Cx(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,o=!1;function a(I,D,N,R,B){let F=!1,L=f(I,R,N,D);r!==L&&(r=L,l(r.object)),F=p(I,R,N,B),F&&x(I,R,N,B),B!==null&&e.update(B,i.ELEMENT_ARRAY_BUFFER),(F||o)&&(o=!1,S(I,D,N,R),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function c(){return i.createVertexArray()}function l(I){return i.bindVertexArray(I)}function u(I){return i.deleteVertexArray(I)}function f(I,D,N,R){let B=R.wireframe===!0,F=n[D.id];F===void 0&&(F={},n[D.id]=F);let L=I.isInstancedMesh===!0?I.id:0,W=F[L];W===void 0&&(W={},F[L]=W);let U=W[N.id];U===void 0&&(U={},W[N.id]=U);let K=U[B];return K===void 0&&(K=h(c()),U[B]=K),K}function h(I){let D=[],N=[],R=[];for(let B=0;B<t;B++)D[B]=0,N[B]=0,R[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:N,attributeDivisors:R,object:I,attributes:{},index:null}}function p(I,D,N,R){let B=r.attributes,F=D.attributes,L=0,W=N.getAttributes();for(let U in W)if(W[U].location>=0){let ie=B[U],k=F[U];if(k===void 0&&(U==="instanceMatrix"&&I.instanceMatrix&&(k=I.instanceMatrix),U==="instanceColor"&&I.instanceColor&&(k=I.instanceColor)),ie===void 0||ie.attribute!==k||k&&ie.data!==k.data)return!0;L++}return r.attributesNum!==L||r.index!==R}function x(I,D,N,R){let B={},F=D.attributes,L=0,W=N.getAttributes();for(let U in W)if(W[U].location>=0){let ie=F[U];ie===void 0&&(U==="instanceMatrix"&&I.instanceMatrix&&(ie=I.instanceMatrix),U==="instanceColor"&&I.instanceColor&&(ie=I.instanceColor));let k={};k.attribute=ie,ie&&ie.data&&(k.data=ie.data),B[U]=k,L++}r.attributes=B,r.attributesNum=L,r.index=R}function v(){let I=r.newAttributes;for(let D=0,N=I.length;D<N;D++)I[D]=0}function m(I){g(I,0)}function g(I,D){let N=r.newAttributes,R=r.enabledAttributes,B=r.attributeDivisors;N[I]=1,R[I]===0&&(i.enableVertexAttribArray(I),R[I]=1),B[I]!==D&&(i.vertexAttribDivisor(I,D),B[I]=D)}function y(){let I=r.newAttributes,D=r.enabledAttributes;for(let N=0,R=D.length;N<R;N++)D[N]!==I[N]&&(i.disableVertexAttribArray(N),D[N]=0)}function T(I,D,N,R,B,F,L){L===!0?i.vertexAttribIPointer(I,D,N,B,F):i.vertexAttribPointer(I,D,N,R,B,F)}function S(I,D,N,R){v();let B=R.attributes,F=N.getAttributes(),L=D.defaultAttributeValues;for(let W in F){let U=F[W];if(U.location>=0){let K=B[W];if(K===void 0&&(W==="instanceMatrix"&&I.instanceMatrix&&(K=I.instanceMatrix),W==="instanceColor"&&I.instanceColor&&(K=I.instanceColor)),K!==void 0){let ie=K.normalized,k=K.itemSize,ge=e.get(K);if(ge===void 0)continue;let Q=ge.buffer,Se=ge.type,De=ge.bytesPerElement,ze=Se===i.INT||Se===i.UNSIGNED_INT||K.gpuType===ul;if(K.isInterleavedBufferAttribute){let Me=K.data,Je=Me.isInterleavedBuffer===!0?Me.stride:Me.itemSize,Ut=K.offset;if(Me.isInstancedInterleavedBuffer||Me.isInstancedBufferAttribute){for(let Ve=0;Ve<U.locationSize;Ve++)g(U.location+Ve,Me.meshPerAttribute);I.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=Me.meshPerAttribute*Me.count)}else for(let Ve=0;Ve<U.locationSize;Ve++)m(U.location+Ve);i.bindBuffer(i.ARRAY_BUFFER,Q);for(let Ve=0;Ve<U.locationSize;Ve++)T(U.location+Ve,k/U.locationSize,Se,ie,Je*De,(Ut+k/U.locationSize*Ve)*De,ze)}else{if(K.isInstancedBufferAttribute){for(let Me=0;Me<U.locationSize;Me++)g(U.location+Me,K.meshPerAttribute);I.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let Me=0;Me<U.locationSize;Me++)m(U.location+Me);i.bindBuffer(i.ARRAY_BUFFER,Q);for(let Me=0;Me<U.locationSize;Me++)T(U.location+Me,k/U.locationSize,Se,ie,k*De,k/U.locationSize*Me*De,ze)}}else if(L!==void 0){let ie=L[W];if(ie!==void 0)switch(ie.length){case 2:i.vertexAttrib2fv(U.location,ie);break;case 3:i.vertexAttrib3fv(U.location,ie);break;case 4:i.vertexAttrib4fv(U.location,ie);break;default:i.vertexAttrib1fv(U.location,ie)}}}}y()}function M(){A();for(let I in n){let D=n[I];for(let N in D){let R=D[N];for(let B in R){let F=R[B];for(let L in F)u(F[L].object),delete F[L];delete R[B]}}delete n[I]}}function b(I){if(n[I.id]===void 0)return;let D=n[I.id];for(let N in D){let R=D[N];for(let B in R){let F=R[B];for(let L in F)u(F[L].object),delete F[L];delete R[B]}}delete n[I.id]}function d(I){for(let D in n){let N=n[D];for(let R in N){let B=N[R];if(B[I.id]===void 0)continue;let F=B[I.id];for(let L in F)u(F[L].object),delete F[L];delete B[I.id]}}}function _(I){for(let D in n){let N=n[D],R=I.isInstancedMesh===!0?I.id:0,B=N[R];if(B!==void 0){for(let F in B){let L=B[F];for(let W in L)u(L[W].object),delete L[W];delete B[F]}delete N[R],Object.keys(N).length===0&&delete n[D]}}}function A(){E(),o=!0,r!==s&&(r=s,l(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:E,dispose:M,releaseStatesOfGeometry:b,releaseStatesOfObject:_,releaseStatesOfProgram:d,initAttributes:v,enableAttribute:m,disableUnusedAttributes:y}}function Rx(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function o(c,l,u){u!==0&&(i.drawArraysInstanced(n,c,l,u),t.update(l,n,u))}function a(c,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,u);let h=0;for(let p=0;p<u;p++)h+=l[p];t.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Ix(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let d=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(d){return!(d!==mi&&n.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(d){let _=d===pi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(d!==Vn&&d!==ii&&!_&&n.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(d){if(d==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(Qe("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&Qe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&Qe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),M=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:x,maxTextureSize:v,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:y,maxVaryings:T,maxFragmentUniforms:S,maxSamples:M,samples:b}}function Px(i){let e=this,t=null,n=0,s=!1,r=!1,o=new fi,a=new nt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let p=f.length!==0||h||n!==0||s;return s=h,n=f.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){t=u(f,h,0)},this.setState=function(f,h,p){let x=f.clippingPlanes,v=f.clipIntersection,m=f.clipShadows,g=i.get(f);if(!s||x===null||x.length===0||r&&!m)r?u(null):l();else{let y=r?0:n,T=y*4,S=g.clippingState||null;c.value=S,S=u(x,h,T,p);for(let M=0;M!==T;++M)S[M]=t[M];g.clippingState=S,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(f,h,p,x){let v=f!==null?f.length:0,m=null;if(v!==0){if(m=c.value,x!==!0||m===null){let g=p+v*4,y=h.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<g)&&(m=new Float32Array(g));for(let T=0,S=p;T!==v;++T,S+=4)o.copy(f[T]).applyMatrix4(y,a),o.normal.toArray(m,S),m[S+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}var Do=class extends Fn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new fo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ni(5,5,5),r=new an({name:"CubemapFromEquirect",uniforms:Xs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:bn,blending:Gs});r.uniforms.tEquirect.value=t;let o=new Ct(s,r),a=t.minFilter;return t.minFilter===Yi&&(t.minFilter=Mn),new Or(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},md=256,Lx=3,Dx=20,zd=256,Bd=16,Nx=3,Ux=new q,Fx=new et,Kl=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Or(1,10,null),this._boxMesh=new Ct(new ni(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=Ux}=r,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let f=c.autoClear,h=c.autoClearColor,p=c.autoClearDepth,x=c.autoClearStencil,v=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,v===null&&(e.background=c.getClearColor(Fx));let m=new Or(n,s,u);return m.position.copy(a),m.update(c,e),c.autoClear=f,c.autoClearColor=h,c.autoClearDepth=p,c.autoClearStencil=x,e.background=v,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=yd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=xd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(md,hd(e))}_fromTexture(e,t){e.mapping===Hs||e.mapping===kr?this._setSize(e.image.length===0?md:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=gd(e,!1,!1),n=Math.log2(e)-Lx;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=gd(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Hs||e.mapping===kr?(this._cubemapMaterial===null&&(this._cubemapMaterial=yd()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=xd()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Ox(),this._integrationMaterial=zx());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Bd);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-Nx)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let c=a>0?Math.log2(t)+.5*Math.log2(6/(zd*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Bx());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function gd(i,e,t){return new Do(i,{minFilter:Yi,generateMipmaps:e,type:pi,colorSpace:so,depthBuffer:t})}function No(i,e,t){return new an({name:i,uniforms:e,vertexShader:ft.cube_vert,fragmentShader:t,side:bn,blending:Gs,depthTest:!1,depthWrite:!1})}function Ox(){return No("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${zd}u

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
	`)}function zx(){return No("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Bd}},`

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
	`)}function Bx(){return No("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Dx}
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
	`)}function xd(){return No("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function yd(){return No("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function kx(i){let e=new WeakMap,t=new WeakMap,n=null;function s(h,p=!1){return h==null?null:p?o(h):r(h)}function r(h){if(h&&h.isTexture){let p=h.mapping;if(p===ll||p===cl)if(e.has(h)){let x=e.get(h).texture;return a(x,h.mapping)}else{let x=h.image;if(x&&x.height>0){let v=new Do(x.height);return v.fromEquirectangularTexture(i,h),e.set(h,v),h.addEventListener("dispose",l),a(v.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let p=h.mapping,x=p===ll||p===cl,v=p===Hs||p===kr;if(x||v){let m=t.get(h),g=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==g)return n===null&&(n=new Kl(i)),m=x?n.fromEquirectangular(h,m):n.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),m.texture;if(m!==void 0)return m.texture;{let y=h.image;return x&&y&&y.height>0||v&&y&&c(y)?(n===null&&(n=new Kl(i)),m=x?n.fromEquirectangular(h):n.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),h.addEventListener("dispose",u),m.texture):null}}}return h}function a(h,p){return p===ll?h.mapping=Hs:p===cl&&(h.mapping=kr),h}function c(h){let p=0,x=6;for(let v=0;v<x;v++)h[v]!==void 0&&p++;return p===x}function l(h){let p=h.target;p.removeEventListener("dispose",l);let x=e.get(p);x!==void 0&&(e.delete(p),x.dispose())}function u(h){let p=h.target;p.removeEventListener("dispose",u);let x=t.get(p);x!==void 0&&(t.delete(p),x.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function Gx(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&no("WebGLRenderer: "+n+" extension not supported."),s}}}function Vx(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(x=>delete s[x]);function a(x){c(x.target)}function c(x){x.index!==null&&e.remove(x.index);for(let m in x.attributes)e.remove(x.attributes[m]);x.removeEventListener("dispose",a),delete s[x.id],o.unregister(x);let v=r.get(x);v&&(e.remove(v),r.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,t.memory.geometries--}function l(x,v){return s[v.id]!==void 0||(v.addEventListener("dispose",a),s[v.id]=new WeakRef(v),o.register(v,v.id,v),t.memory.geometries++),v}function u(x){let v=x.attributes;for(let m in v)e.update(v[m],i.ARRAY_BUFFER)}function f(x){let v=x.index,m=x.attributes.position,g=0;if(m===void 0)return;let y=v!==null?v.array.length:m.array.length/3-1,T=m.count>=65535?ho:co,S=new T(Math.ceil(y/3)*6,1),M=S.array;if(v!==null){let d=v.array;g=v.version;for(let _=0,A=0;_<y;_+=3){let E=d[_+0],I=d[_+1],D=d[_+2];M[A++]=E,M[A++]=I,M[A++]=I,M[A++]=D,M[A++]=D,M[A++]=E}}else{g=m.version;for(let d=0,_=0;d<y;d+=3){let A=d+0,E=d+1,I=d+2;M[_++]=A,M[_++]=E,M[_++]=E,M[_++]=I,M[_++]=I,M[_++]=A}}S.version=g;let b=r.get(x);b&&e.remove(b),r.set(x,S)}function h(x){let v=r.get(x);if(v){let m=x.index;m!==null&&v.version<m.version&&f(x)}else f(x);return r.get(x)}function p(){for(let x in s){let v=s[x].deref();v!==void 0&&c(v)}}return{get:l,update:u,getWireframeAttribute:h,dispose:p}}function Hx(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,h){i.drawElements(n,h,r,f*o),t.update(h,n,1)}function l(f,h,p){p!==0&&(i.drawElementsInstanced(n,h,r,f*o,p),t.update(h,n,p))}function u(f,h,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,f,0,p);let v=0;for(let m=0;m<p;m++)v+=h[m];t.update(v,n,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function Wx(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:tt("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Xx(i,e,t){let n=new WeakMap,s=new Ht;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0,h=n.get(a);if(h===void 0||h.count!==f){let A=function(){d.dispose(),n.delete(a),a.removeEventListener("dispose",A)};h!==void 0&&h.texture.dispose();let p=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],T=0;p===!0&&(T=1),x===!0&&(T=2),v===!0&&(T=3);let S=a.attributes.position.count*T,M=1;S>e.maxTextureSize&&(M=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let b=new Float32Array(S*M*4*f),d=new oo(b,S,M,f);d.type=ii,d.needsUpdate=!0;let _=T*4;for(let E=0;E<f;E++){let I=m[E],D=g[E],N=y[E],R=S*M*4*E;for(let B=0;B<I.count;B++){let F=B*_;p===!0&&(s.fromBufferAttribute(I,B),b[R+F+0]=s.x,b[R+F+1]=s.y,b[R+F+2]=s.z,b[R+F+3]=0),x===!0&&(s.fromBufferAttribute(D,B),b[R+F+4]=s.x,b[R+F+5]=s.y,b[R+F+6]=s.z,b[R+F+7]=0),v===!0&&(s.fromBufferAttribute(N,B),b[R+F+8]=s.x,b[R+F+9]=s.y,b[R+F+10]=s.z,b[R+F+11]=N.itemSize===4?s.w:1)}}h={count:f,texture:d,size:new ct(S,M)},n.set(a,h),a.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let p=0;for(let v=0;v<l.length;v++)p+=l[v];let x=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",x),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function qx(i,e,t,n,s){let r=new WeakMap;function o(l){let u=s.render.frame,f=l.geometry,h=e.get(l,f);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==u&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,u))),l.isSkinnedMesh){let p=l.skeleton;r.get(p)!==u&&(p.update(),r.set(p,u))}return h}function a(){r=new WeakMap}function c(l){let u=l.target;u.removeEventListener("dispose",c),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var Yx={[oh]:"LINEAR_TONE_MAPPING",[ah]:"REINHARD_TONE_MAPPING",[lh]:"CINEON_TONE_MAPPING",[ch]:"ACES_FILMIC_TONE_MAPPING",[uh]:"AGX_TONE_MAPPING",[fh]:"NEUTRAL_TONE_MAPPING",[hh]:"CUSTOM_TONE_MAPPING"};function Zx(i,e,t,n,s,r){let o=new Fn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,u=new Ot;u.setAttribute("position",new ot([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new ot([0,2,0,0,2,0],2));let f=new qa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new Ct(u,f),p=new bo(-1,1,1,-1,0,1),x=null,v=null,m=!1,g,y=null,T=[],S=!1;this.setSize=function(M,b){o.setSize(M,b),a!==null&&a.setSize(M,b),c!==null&&c.setSize(M,b);for(let d=0;d<T.length;d++){let _=T[d];_.setSize&&_.setSize(M,b)}},this.setEffects=function(M){T=M,S=T.length>0&&T[0].isRenderPass===!0;let b=o.width,d=o.height;T.length>0&&a===null&&(a=new Fn(b,d,{type:pi,depthBuffer:!1,stencilBuffer:!1}),c=new Fn(b,d,{type:pi,depthBuffer:!1,stencilBuffer:!1}));let _=s===!0&&T.some(A=>A.needsDepthTexture===!0);_!==(o.depthTexture!==null)&&(_===!0&&l===null&&(l=new Xi(b,d),r===!0&&(l.format=Zi,l.type=Ws)),o.dispose(),o.depthTexture=_?l:null,o.resolveDepthBuffer=_,o.storeMultisampledDepthBuffer=_);for(let A=0;A<T.length;A++){let E=T[A];E.setSize&&E.setSize(b,d),_&&E.needsDepthTexture===!0&&E.setDepthTexture&&E.setDepthTexture(l)}},this.begin=function(M,b){if(m||M.toneMapping===Ti&&T.length===0)return!1;if(y=b,b!==null){let d=b.width,_=b.height;(o.width!==d||o.height!==_)&&this.setSize(d,_)}return S===!1&&M.setRenderTarget(o),g=M.toneMapping,M.toneMapping=Ti,!0},this.hasRenderPass=function(){return S},this.end=function(M,b){M.toneMapping=g,m=!0;let d=o,_=a;for(let A=0;A<T.length;A++){let E=T[A];E.enabled!==!1&&(E.render(M,_,d,b),E.needsSwap!==!1&&(d=_,_=_===a?c:a))}if(x!==M.outputColorSpace||v!==M.toneMapping){x=M.outputColorSpace,v=M.toneMapping,f.defines={},_t.getTransfer(x)===Lt&&(f.defines.SRGB_TRANSFER="");let A=Yx[v];A&&(f.defines[A]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=d.texture,M.setRenderTarget(y),M.render(h,p),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),u.dispose(),f.dispose()}}var kd=new Cn,Gd=new Xi(1,1),Vd=new po(1),Hd=new oo,Wd=new Ha,Xd=new fo,_d=[],vd=[],Md=new Float32Array(16),bd=new Float32Array(9),Sd=new Float32Array(4);function Wr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=_d[s];if(r===void 0&&(r=new Float32Array(s),_d[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function ln(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function cn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function jl(i,e){let t=vd[e];t===void 0&&(t=new Int32Array(e),vd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Jx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Kx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ln(t,e))return;i.uniform2fv(this.addr,e),cn(t,e)}}function $x(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(ln(t,e))return;i.uniform3fv(this.addr,e),cn(t,e)}}function jx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ln(t,e))return;i.uniform4fv(this.addr,e),cn(t,e)}}function Qx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(ln(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),cn(t,e)}else{if(ln(t,n))return;Sd.set(n),i.uniformMatrix2fv(this.addr,!1,Sd),cn(t,n)}}function e1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(ln(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),cn(t,e)}else{if(ln(t,n))return;bd.set(n),i.uniformMatrix3fv(this.addr,!1,bd),cn(t,n)}}function t1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(ln(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),cn(t,e)}else{if(ln(t,n))return;Md.set(n),i.uniformMatrix4fv(this.addr,!1,Md),cn(t,n)}}function n1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function i1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ln(t,e))return;i.uniform2iv(this.addr,e),cn(t,e)}}function s1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ln(t,e))return;i.uniform3iv(this.addr,e),cn(t,e)}}function r1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ln(t,e))return;i.uniform4iv(this.addr,e),cn(t,e)}}function o1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function a1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ln(t,e))return;i.uniform2uiv(this.addr,e),cn(t,e)}}function l1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ln(t,e))return;i.uniform3uiv(this.addr,e),cn(t,e)}}function c1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ln(t,e))return;i.uniform4uiv(this.addr,e),cn(t,e)}}function Ql(i){return i.version===0&&(i.compareFunction=bh,i.needsUpdate=!0),i}function h1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Ql(Gd):r=kd,t.setTexture2D(e||r,s)}function u1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Wd,s)}function f1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Ql(Vd):r=Xd,t.setTextureCube(e||r,s)}function d1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Hd,s)}function p1(i){switch(i){case 5126:return Jx;case 35664:return Kx;case 35665:return $x;case 35666:return jx;case 35674:return Qx;case 35675:return e1;case 35676:return t1;case 5124:case 35670:return n1;case 35667:case 35671:return i1;case 35668:case 35672:return s1;case 35669:case 35673:return r1;case 5125:return o1;case 36294:return a1;case 36295:return l1;case 36296:return c1;case 35678:case 36198:case 36298:case 36306:case 35682:return h1;case 35679:case 36299:case 36307:return u1;case 35680:case 36300:case 36308:case 36293:return f1;case 36289:case 36303:case 36311:case 36292:return d1}}function m1(i,e){i.uniform1fv(this.addr,e)}function g1(i,e){let t=Wr(e,this.size,2);i.uniform2fv(this.addr,t)}function x1(i,e){let t=Wr(e,this.size,3);i.uniform3fv(this.addr,t)}function y1(i,e){let t=Wr(e,this.size,4);i.uniform4fv(this.addr,t)}function _1(i,e){let t=Wr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function v1(i,e){let t=Wr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function M1(i,e){let t=Wr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function b1(i,e){i.uniform1iv(this.addr,e)}function S1(i,e){i.uniform2iv(this.addr,e)}function w1(i,e){i.uniform3iv(this.addr,e)}function T1(i,e){i.uniform4iv(this.addr,e)}function A1(i,e){i.uniform1uiv(this.addr,e)}function E1(i,e){i.uniform2uiv(this.addr,e)}function C1(i,e){i.uniform3uiv(this.addr,e)}function R1(i,e){i.uniform4uiv(this.addr,e)}function I1(i,e,t){let n=this.cache,s=e.length,r=jl(t,s);ln(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Ql(Gd):o=kd;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function P1(i,e,t){let n=this.cache,s=e.length,r=jl(t,s);ln(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Wd,r[o])}function L1(i,e,t){let n=this.cache,s=e.length,r=jl(t,s);ln(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Ql(Vd):o=Xd;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function D1(i,e,t){let n=this.cache,s=e.length,r=jl(t,s);ln(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Hd,r[o])}function N1(i){switch(i){case 5126:return m1;case 35664:return g1;case 35665:return x1;case 35666:return y1;case 35674:return _1;case 35675:return v1;case 35676:return M1;case 5124:case 35670:return b1;case 35667:case 35671:return S1;case 35668:case 35672:return w1;case 35669:case 35673:return T1;case 5125:return A1;case 36294:return E1;case 36295:return C1;case 36296:return R1;case 35678:case 36198:case 36298:case 36306:case 35682:return I1;case 35679:case 36299:case 36307:return P1;case 35680:case 36300:case 36308:case 36293:return L1;case 36289:case 36303:case 36311:case 36292:return D1}}var Oh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=p1(t.type)}},zh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=N1(t.type)}},Bh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Uh=/(\w+)(\])?(\[|\.)?/g;function wd(i,e){i.seq.push(e),i.map[e.id]=e}function U1(i,e,t){let n=i.name,s=n.length;for(Uh.lastIndex=0;;){let r=Uh.exec(n),o=Uh.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){wd(t,l===void 0?new Oh(a,i,e):new zh(a,i,e));break}else{let f=t.map[a];f===void 0&&(f=new Bh(a),wd(t,f)),t=f}}}var Hr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),c=e.getUniformLocation(t,a.name);U1(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Td(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var F1=37297,O1=0;function z1(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Ad=new nt;function B1(i){_t._getMatrix(Ad,_t.workingColorSpace,i);let e=`mat3( ${Ad.elements.map(t=>t.toFixed(4))} )`;switch(_t.getTransfer(i)){case ro:return[e,"LinearTransferOETF"];case Lt:return[e,"sRGBTransferOETF"];default:return Qe("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Ed(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+z1(i.getShaderSource(e),a)}else return r}function k1(i,e){let t=B1(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var G1={[oh]:"Linear",[ah]:"Reinhard",[lh]:"Cineon",[ch]:"ACESFilmic",[uh]:"AgX",[fh]:"Neutral",[hh]:"Custom"};function V1(i,e){let t=G1[e];return t===void 0?(Qe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Jl=new q;function H1(){_t.getLuminanceCoefficients(Jl);let i=Jl.x.toFixed(4),e=Jl.y.toFixed(4),t=Jl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function W1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Lo).join(`
`)}function X1(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function q1(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Lo(i){return i!==""}function Cd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Rd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Y1=/^[ \t]*#include +<([\w\d./]+)>/gm;function kh(i){return i.replace(Y1,Z1)}function Z1(i,e){let t=ft[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return kh(t)}var J1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Id(i){return i.replace(J1,K1)}function K1(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Pd(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var $1={[ks]:"SHADOWMAP_TYPE_PCF",[zr]:"SHADOWMAP_TYPE_VSM"};function j1(i){return $1[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Q1={[kr]:"ENVMAP_MODE_REFRACTION"};function ey(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Q1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var ty={[al]:"ENVMAP_BLENDING_MULTIPLY",[Zf]:"ENVMAP_BLENDING_MIX",[Jf]:"ENVMAP_BLENDING_ADD"};function ny(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":ty[i.combine]||"ENVMAP_BLENDING_NONE"}function iy(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=j1(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=ey(t),f=ny(t),h=W1(t),p=X1(r),x=s.createProgram(),v,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Lo).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Lo).join(`
`),m.length>0&&(m+=`
`)):(v=[Pd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Lo).join(`
`),m=[Pd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ti?"#define TONE_MAPPING":"",t.toneMapping!==Ti?ft.tonemapping_pars_fragment:"",t.toneMapping!==Ti?V1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ft.colorspace_pars_fragment,k1("linearToOutputTexel",t.outputColorSpace),H1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Lo).join(`
`)),o=kh(o),o=Cd(o,t),o=Rd(o,t),a=kh(a),a=Cd(a,t),a=Rd(a,t),o=Id(o),a=Id(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",t.glslVersion===Sh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Sh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=g+v+o,T=g+m+a,S=Td(s,s.VERTEX_SHADER,y),M=Td(s,s.FRAGMENT_SHADER,T);s.attachShader(x,S),s.attachShader(x,M),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function b(E){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(x)||"",D=s.getShaderInfoLog(S)||"",N=s.getShaderInfoLog(M)||"",R=I.trim(),B=D.trim(),F=N.trim(),L=!0,W=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(L=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,S,M);else{let U=Ed(s,S,"vertex"),K=Ed(s,M,"fragment");tt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+R+`
`+U+`
`+K)}else R!==""?Qe("WebGLProgram: Program Info Log:",R):(B===""||F==="")&&(W=!1);W&&(E.diagnostics={runnable:L,programLog:R,vertexShader:{log:B,prefix:v},fragmentShader:{log:F,prefix:m}})}s.deleteShader(S),s.deleteShader(M),d=new Hr(s,x),_=q1(s,x)}let d;this.getUniforms=function(){return d===void 0&&b(this),d};let _;this.getAttributes=function(){return _===void 0&&b(this),_};let A=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(x,F1)),A},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=O1++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=S,this.fragmentShader=M,this}var sy=0,Gh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Vh(e),t.set(e,n)),n}},Vh=class{constructor(e){this.id=sy++,this.code=e,this.usedTimes=0}};function ry(i){return i===_s||i===Co||i===Ro}function oy(i,e,t,n,s,r){let o=new ao,a=new Gh,c=new Set,l=[],u=new Map,f=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(d){return c.add(d),d===0?"uv":`uv${d}`}function x(d,_,A,E,I,D){let N=E.fog,R=I.geometry,B=d.isMeshStandardMaterial||d.isMeshLambertMaterial||d.isMeshPhongMaterial?E.environment:null,F=d.isMeshStandardMaterial||d.isMeshLambertMaterial&&!d.envMap||d.isMeshPhongMaterial&&!d.envMap,L=e.get(d.envMap||B,F),W=h[d.type],U=n.precision;d.precision!==null&&(U=n.getMaxPrecision(d.precision),U!==d.precision&&Qe("WebGLProgram.getParameters:",d.precision,"not supported, using",U,"instead."));let K=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,ie=K!==void 0?K.length:0,k=0;R.morphAttributes.position!==void 0&&(k=1),R.morphAttributes.normal!==void 0&&(k=2),R.morphAttributes.color!==void 0&&(k=3);let ge,Q,Se,De;if(W){let Ie=Ei[W];ge=Ie.vertexShader,Q=Ie.fragmentShader}else{ge=d.vertexShader,Q=d.fragmentShader;let Ie=a.getVertexShaderStage(d),Nt=a.getFragmentShaderStage(d);a.update(d,Ie,Nt),Se=Ie.id,De=Nt.id}let ze=i.getRenderTarget(),Me=i.state.buffers.depth.getReversed(),Je=I.isInstancedMesh===!0,Ut=I.isBatchedMesh===!0,Ve=!!d.map,Mt=!!d.matcap,se=!!L,G=se&&L.isPMREMTexture===!0,he=!!d.aoMap,xe=!!d.lightMap,$e=!!d.bumpMap&&d.wireframe===!1,de=!!d.normalMap,Xe=!!d.displacementMap,St=!!d.emissiveMap,mt=!!d.metalnessMap,Wt=!!d.roughnessMap,In=d.anisotropy>0,X=d.clearcoat>0,fn=d.diffuseRoughness>0,zt=d.dispersion>0,Rt=d.retroreflectivity>0,be=d.iridescence>0,Zt=d.sheen>0,Ge=d.transmission>0,je=In&&!!d.anisotropyMap,P=X&&!!d.clearcoatMap,w=X&&!!d.clearcoatNormalMap,H=X&&!!d.clearcoatRoughnessMap,te=fn&&!!d.diffuseRoughnessMap,ne=be&&!!d.iridescenceMap,fe=be&&!!d.iridescenceThicknessMap,ue=Zt&&!!d.sheenColorMap,ee=Zt&&!!d.sheenRoughnessMap,re=!!d.specularMap,ye=!!d.specularColorMap,O=!!d.specularIntensityMap,ae=Ge&&!!d.transmissionMap,oe=Ge&&!!d.thicknessMap,Ae=!!d.gradientMap,ve=!!d.alphaMap,Te=d.alphaTest>0,He=!!d.alphaHash,ut=!!d.extensions,pe=Ti;d.toneMapped&&(ze===null||ze.isXRRenderTarget===!0)&&(pe=i.toneMapping);let qe=G?L.isCompressedCubeTexture?L.image[0].mipmaps:L.mipmaps:null,at={shaderID:W,shaderType:d.type,shaderName:d.name,vertexShader:ge,fragmentShader:Q,defines:d.defines,customVertexShaderID:Se,customFragmentShaderID:De,isRawShaderMaterial:d.isRawShaderMaterial===!0,glslVersion:d.glslVersion,precision:U,batching:Ut,batchingColor:Ut&&I._colorsTexture!==null,instancing:Je,instancingColor:Je&&I.instanceColor!==null,instancingMorph:Je&&I.morphTexture!==null,outputColorSpace:ze===null?i.outputColorSpace:ze.isXRRenderTarget===!0?ze.texture.colorSpace:_t.workingColorSpace,alphaToCoverage:!!d.alphaToCoverage,map:Ve,matcap:Mt,envMap:se,envMapMode:se&&L.mapping,envMapPMREM:G,envMapMaxLod:G?qe.length-1:null,envMapSize:G?qe[0].width:null,aoMap:he,lightMap:xe,bumpMap:$e,normalMap:de,displacementMap:Xe,emissiveMap:St,normalMapObjectSpace:de&&d.normalMapType===jf,normalMapTangentSpace:de&&d.normalMapType===Yl,packedNormalMap:de&&d.normalMapType===Yl&&ry(d.normalMap.format),metalnessMap:mt,roughnessMap:Wt,anisotropy:In,anisotropyMap:je,clearcoat:X,clearcoatMap:P,clearcoatNormalMap:w,clearcoatRoughnessMap:H,diffuseRoughness:fn,diffuseRoughnessMap:te,dispersion:zt,retroreflection:Rt,iridescence:be,iridescenceMap:ne,iridescenceThicknessMap:fe,sheen:Zt,sheenColorMap:ue,sheenRoughnessMap:ee,specularMap:re,specularColorMap:ye,specularIntensityMap:O,transmission:Ge,transmissionMap:ae,thicknessMap:oe,gradientMap:Ae,opaque:d.transparent===!1&&d.blending===Br&&d.alphaToCoverage===!1,alphaMap:ve,alphaTest:Te,alphaHash:He,combine:d.combine,mapUv:Ve&&p(d.map.channel),aoMapUv:he&&p(d.aoMap.channel),lightMapUv:xe&&p(d.lightMap.channel),bumpMapUv:$e&&p(d.bumpMap.channel),normalMapUv:de&&p(d.normalMap.channel),displacementMapUv:Xe&&p(d.displacementMap.channel),emissiveMapUv:St&&p(d.emissiveMap.channel),metalnessMapUv:mt&&p(d.metalnessMap.channel),roughnessMapUv:Wt&&p(d.roughnessMap.channel),anisotropyMapUv:je&&p(d.anisotropyMap.channel),clearcoatMapUv:P&&p(d.clearcoatMap.channel),clearcoatNormalMapUv:w&&p(d.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&p(d.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:te&&p(d.diffuseRoughnessMap.channel),iridescenceMapUv:ne&&p(d.iridescenceMap.channel),iridescenceThicknessMapUv:fe&&p(d.iridescenceThicknessMap.channel),sheenColorMapUv:ue&&p(d.sheenColorMap.channel),sheenRoughnessMapUv:ee&&p(d.sheenRoughnessMap.channel),specularMapUv:re&&p(d.specularMap.channel),specularColorMapUv:ye&&p(d.specularColorMap.channel),specularIntensityMapUv:O&&p(d.specularIntensityMap.channel),transmissionMapUv:ae&&p(d.transmissionMap.channel),thicknessMapUv:oe&&p(d.thicknessMap.channel),alphaMapUv:ve&&p(d.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(de||In),vertexNormals:!!R.attributes.normal,vertexColors:d.vertexColors,vertexAlphas:d.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!R.attributes.uv&&(Ve||ve),fog:!!N,useFog:d.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:d.wireframe===!1&&(d.flatShading===!0||R.attributes.normal===void 0&&de===!1&&(d.isMeshLambertMaterial||d.isMeshPhongMaterial||d.isMeshStandardMaterial||d.isMeshPhysicalMaterial)),sizeAttenuation:d.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Me,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:R.attributes.position!==void 0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:ie,morphTextureStride:k,numSunLights:_.sun.length,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numSunLightShadows:_.sunShadowMap.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numLightProbeGrids:D.filter(Ie=>Ie.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:d.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:pe,decodeVideoTexture:Ve&&d.map.isVideoTexture===!0&&_t.getTransfer(d.map.colorSpace)===Lt,decodeVideoTextureEmissive:St&&d.emissiveMap.isVideoTexture===!0&&_t.getTransfer(d.emissiveMap.colorSpace)===Lt,premultipliedAlpha:d.premultipliedAlpha,doubleSided:d.side===sn,flipSided:d.side===bn,useDepthPacking:d.depthPacking>=0,depthPacking:d.depthPacking||0,index0AttributeName:d.index0AttributeName,extensionClipCullDistance:ut&&d.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ut&&d.extensions.multiDraw===!0||Ut)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:d.customProgramCacheKey()};return at.vertexUv1s=c.has(1),at.vertexUv2s=c.has(2),at.vertexUv3s=c.has(3),c.clear(),at}function v(d){let _=[];if(d.shaderID?_.push(d.shaderID):(_.push(d.customVertexShaderID),_.push(d.customFragmentShaderID)),d.defines!==void 0)for(let A in d.defines)_.push(A),_.push(d.defines[A]);return d.isRawShaderMaterial===!1&&(m(_,d),g(_,d),_.push(i.outputColorSpace)),_.push(d.customProgramCacheKey),_.join()}function m(d,_){d.push(_.precision),d.push(_.outputColorSpace),d.push(_.envMapMode),d.push(_.envMapPMREM),d.push(_.envMapMaxLod),d.push(_.envMapSize),d.push(_.mapUv),d.push(_.alphaMapUv),d.push(_.lightMapUv),d.push(_.aoMapUv),d.push(_.bumpMapUv),d.push(_.normalMapUv),d.push(_.displacementMapUv),d.push(_.emissiveMapUv),d.push(_.metalnessMapUv),d.push(_.roughnessMapUv),d.push(_.anisotropyMapUv),d.push(_.clearcoatMapUv),d.push(_.clearcoatNormalMapUv),d.push(_.clearcoatRoughnessMapUv),d.push(_.diffuseRoughnessMapUv),d.push(_.iridescenceMapUv),d.push(_.iridescenceThicknessMapUv),d.push(_.sheenColorMapUv),d.push(_.sheenRoughnessMapUv),d.push(_.specularMapUv),d.push(_.specularColorMapUv),d.push(_.specularIntensityMapUv),d.push(_.transmissionMapUv),d.push(_.thicknessMapUv),d.push(_.combine),d.push(_.fogExp2),d.push(_.sizeAttenuation),d.push(_.morphTargetsCount),d.push(_.numSunLights),d.push(_.numDirLights),d.push(_.numPointLights),d.push(_.numSpotLights),d.push(_.numSpotLightMaps),d.push(_.numHemiLights),d.push(_.numRectAreaLights),d.push(_.numSunLightShadows),d.push(_.numDirLightShadows),d.push(_.numPointLightShadows),d.push(_.numSpotLightShadows),d.push(_.numSpotLightShadowsWithMaps),d.push(_.numLightProbes),d.push(_.numLightProbeGrids),d.push(_.shadowMapType),d.push(_.toneMapping),d.push(_.numClippingPlanes),d.push(_.numClipIntersection),d.push(_.depthPacking)}function g(d,_){o.disableAll(),_.instancing&&o.enable(0),_.instancingColor&&o.enable(1),_.instancingMorph&&o.enable(2),_.matcap&&o.enable(3),_.envMap&&o.enable(4),_.normalMapObjectSpace&&o.enable(5),_.normalMapTangentSpace&&o.enable(6),_.clearcoat&&o.enable(7),_.iridescence&&o.enable(8),_.alphaTest&&o.enable(9),_.vertexColors&&o.enable(10),_.vertexAlphas&&o.enable(11),_.vertexUv1s&&o.enable(12),_.vertexUv2s&&o.enable(13),_.vertexUv3s&&o.enable(14),_.vertexTangents&&o.enable(15),_.anisotropy&&o.enable(16),_.alphaHash&&o.enable(17),_.batching&&o.enable(18),_.dispersion&&o.enable(19),_.retroreflection&&o.enable(24),_.diffuseRoughness&&o.enable(25),_.batchingColor&&o.enable(20),_.gradientMap&&o.enable(21),_.packedNormalMap&&o.enable(22),_.vertexNormals&&o.enable(23),d.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reversedDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),_.numLightProbeGrids>0&&o.enable(22),_.hasPositionAttribute&&o.enable(23),d.push(o.mask)}function y(d){let _=h[d.type],A;if(_){let E=Ei[_];A=fd.clone(E.uniforms)}else A=d.uniforms;return A}function T(d,_){let A=u.get(_);return A!==void 0?++A.usedTimes:(A=new iy(i,_,d,s),l.push(A),u.set(_,A)),A}function S(d){if(--d.usedTimes===0){let _=l.indexOf(d);l[_]=l[l.length-1],l.pop(),u.delete(d.cacheKey),d.destroy()}}function M(d){a.remove(d)}function b(){a.dispose()}return{getParameters:x,getProgramCacheKey:v,getUniforms:y,acquireProgram:T,releaseProgram:S,releaseShaderCache:M,programs:l,dispose:b}}function ay(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function ly(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Ld(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Dd(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(h){let p=0;return h.isInstancedMesh&&(p+=2),h.isSkinnedMesh&&(p+=1),p}function a(h,p,x,v,m,g){let y=i[e];return y===void 0?(y={id:h.id,object:h,geometry:p,material:x,materialVariant:o(h),groupOrder:v,renderOrder:h.renderOrder,z:m,group:g},i[e]=y):(y.id=h.id,y.object=h,y.geometry=p,y.material=x,y.materialVariant=o(h),y.groupOrder=v,y.renderOrder=h.renderOrder,y.z=m,y.group=g),e++,y}function c(h,p,x,v,m,g,y){y.reversedDepth===!0&&(m=-m);let T=a(h,p,x,v,m,g);x.transmission>0?n.push(T):x.transparent===!0?s.push(T):t.push(T)}function l(h,p,x,v,m,g){let y=a(h,p,x,v,m,g);x.transmission>0?n.unshift(y):x.transparent===!0?s.unshift(y):t.unshift(y)}function u(h,p){t.length>1&&t.sort(h||ly),n.length>1&&n.sort(p||Ld),s.length>1&&s.sort(p||Ld)}function f(){for(let h=e,p=i.length;h<p;h++){let x=i[h];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:f,sort:u}}function cy(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Dd,i.set(n,[o])):s>=r.length?(o=new Dd,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function hy(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new q,color:new et};break;case"SpotLight":t={position:new q,direction:new q,color:new et,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new q,color:new et,distance:0,decay:0};break;case"HemisphereLight":t={direction:new q,skyColor:new et,groundColor:new et};break;case"RectAreaLight":t={color:new et,position:new q,halfWidth:new q,halfHeight:new q};break}return i[e.id]=t,t}}}function uy(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var fy=0;function dy(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function py(i){let e=new hy,t=uy(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new q);let s=new q,r=new Ft,o=new Ft;function a(l){let u=0,f=0,h=0;for(let D=0;D<9;D++)n.probe[D].set(0,0,0);let p=0,x=0,v=0,m=0,g=0,y=0,T=0,S=0,M=0,b=0,d=0,_=0,A=0,E=0;l.sort(dy);for(let D=0,N=l.length;D<N;D++){let R=l[D],B=R.color,F=R.intensity,L=R.distance,W=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===_s?W=R.shadow.map.texture:W=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)u+=B.r*F,f+=B.g*F,h+=B.b*F;else if(R.isLightProbe){for(let U=0;U<9;U++)n.probe[U].addScaledVector(R.sh.coefficients[U],F);E++}else if(R.isSunLight){let U=e.get(R);if(U.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let K=R.shadow,ie=t.get(R);ie.shadowIntensity=K.intensity,ie.shadowBias=K.bias,ie.shadowNormalBias=K.normalBias,ie.shadowRadius=K.radius,ie.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),n.sunShadow[x]=ie,n.sunShadowMap[x]=W;let k=K.getViewportCount();for(let ge=0;ge<k;ge++)n.sunShadowMatrix[v+ge]=K.getMatrix(ge),n.sunShadowCascade[v+ge]=K._cascadeData[ge];v+=k,x++}n.sun[p]=U,p++}else if(R.isDirectionalLight){let U=e.get(R);if(U.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let K=R.shadow,ie=t.get(R);ie.shadowIntensity=K.intensity,ie.shadowBias=K.bias,ie.shadowNormalBias=K.normalBias,ie.shadowRadius=K.radius,ie.shadowMapSize=K.mapSize,n.directionalShadow[m]=ie,n.directionalShadowMap[m]=W,n.directionalShadowMatrix[m]=R.shadow.matrix,M++}n.directional[m]=U,m++}else if(R.isSpotLight){let U=e.get(R);U.position.setFromMatrixPosition(R.matrixWorld),U.color.copy(B).multiplyScalar(F),U.distance=L,U.coneCos=Math.cos(R.angle),U.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),U.decay=R.decay,n.spot[y]=U;let K=R.shadow;if(R.map&&(n.spotLightMap[_]=R.map,_++,K.updateMatrices(R),R.castShadow&&A++),n.spotLightMatrix[y]=K.matrix,R.castShadow){let ie=t.get(R);ie.shadowIntensity=K.intensity,ie.shadowBias=K.bias,ie.shadowNormalBias=K.normalBias,ie.shadowRadius=K.radius,ie.shadowMapSize=K.mapSize,n.spotShadow[y]=ie,n.spotShadowMap[y]=W,d++}y++}else if(R.isRectAreaLight){let U=e.get(R);U.color.copy(B).multiplyScalar(F),U.halfWidth.set(R.width*.5,0,0),U.halfHeight.set(0,R.height*.5,0),n.rectArea[T]=U,T++}else if(R.isPointLight){let U=e.get(R);if(U.color.copy(R.color).multiplyScalar(R.intensity),U.distance=R.distance,U.decay=R.decay,R.castShadow){let K=R.shadow,ie=t.get(R);ie.shadowIntensity=K.intensity,ie.shadowBias=K.bias,ie.shadowNormalBias=K.normalBias,ie.shadowRadius=K.radius,ie.shadowMapSize=K.mapSize,ie.shadowCameraNear=K.camera.near,ie.shadowCameraFar=K.camera.far,n.pointShadow[g]=ie,n.pointShadowMap[g]=W,n.pointShadowMatrix[g]=R.shadow.matrix,b++}n.point[g]=U,g++}else if(R.isHemisphereLight){let U=e.get(R);U.skyColor.copy(R.color).multiplyScalar(F),U.groundColor.copy(R.groundColor).multiplyScalar(F),n.hemi[S]=U,S++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Pe.LTC_FLOAT_1,n.rectAreaLTC2=Pe.LTC_FLOAT_2):(n.rectAreaLTC1=Pe.LTC_HALF_1,n.rectAreaLTC2=Pe.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=h;let I=n.hash;(I.sunLength!==p||I.directionalLength!==m||I.pointLength!==g||I.spotLength!==y||I.rectAreaLength!==T||I.hemiLength!==S||I.numSunShadows!==x||I.numDirectionalShadows!==M||I.numPointShadows!==b||I.numSpotShadows!==d||I.numSpotMaps!==_||I.numLightProbes!==E)&&(n.sun.length=p,n.directional.length=m,n.spot.length=y,n.rectArea.length=T,n.point.length=g,n.hemi.length=S,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.directionalShadowMatrix.length=M,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=d,n.spotShadowMap.length=d,n.spotLightMatrix.length=d+_-A,n.spotLightMap.length=_,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=E,I.sunLength=p,I.directionalLength=m,I.pointLength=g,I.spotLength=y,I.rectAreaLength=T,I.hemiLength=S,I.numSunShadows=x,I.numDirectionalShadows=M,I.numPointShadows=b,I.numSpotShadows=d,I.numSpotMaps=_,I.numLightProbes=E,n.version=fy++)}function c(l,u){let f=0,h=0,p=0,x=0,v=0,m=0,g=u.matrixWorldInverse;for(let y=0,T=l.length;y<T;y++){let S=l[y];if(S.isSunLight){let M=n.sun[f];M.direction.setFromMatrixPosition(S.matrixWorld),M.direction.transformDirection(g),f++}else if(S.isDirectionalLight){let M=n.directional[h];M.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),h++}else if(S.isSpotLight){let M=n.spot[x];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(g),M.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),x++}else if(S.isRectAreaLight){let M=n.rectArea[v];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(g),o.identity(),r.copy(S.matrixWorld),r.premultiply(g),o.extractRotation(r),M.halfWidth.set(S.width*.5,0,0),M.halfHeight.set(0,S.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),v++}else if(S.isPointLight){let M=n.point[p];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(g),p++}else if(S.isHemisphereLight){let M=n.hemi[m];M.direction.setFromMatrixPosition(S.matrixWorld),M.direction.transformDirection(g),m++}}}return{setup:a,setupView:c,state:n}}function Nd(i){let e=new py(i),t=[],n=[],s=[];function r(f){u.camera=f,t.length=0,n.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):t.push(f)}function a(f){n.push(f)}function c(){e.setup(t),s.sort((f,h)=>f.priority-h.priority||f.id-h.id)}function l(f){e.setupView(t,f)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function my(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Nd(i),e.set(s,[a])):r>=o.length?(a=new Nd(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var gy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,xy=`uniform sampler2D shadow_pass;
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
}`,yy=[new q(1,0,0),new q(-1,0,0),new q(0,1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1)],_y=[new q(0,-1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1),new q(0,-1,0),new q(0,-1,0)],Ud=new Ft,Po=new q,Fh=new q;function vy(i,e,t){let n=new fs,s=new ct,r=new ct,o=new Ht,a=new Ya,c=new Za,l={},u=t.maxTextureSize,f={[ys]:bn,[bn]:ys,[sn]:sn},h=new an({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ct},radius:{value:4}},vertexShader:gy,fragmentShader:xy}),p=h.clone();p.defines.HORIZONTAL_PASS=1;let x=new Ot;x.setAttribute("position",new Kt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Ct(x,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ks;let g=this.type;this.render=function(b,d,_){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;this.type===Rf&&(Qe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ks);let A=i.getRenderTarget(),E=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),D=i.state;D.setBlending(Gs),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let N=g!==this.type;N&&d.traverse(function(R){R.material&&(Array.isArray(R.material)?R.material.forEach(B=>B.needsUpdate=!0):R.material.needsUpdate=!0)});for(let R=0,B=b.length;R<B;R++){let F=b[R],L=F.shadow;if(L===void 0){Qe("WebGLShadowMap:",F,"has no shadow.");continue}if(L.autoUpdate===!1&&L.needsUpdate===!1)continue;s.copy(L.mapSize);let W=L.getFrameExtents();s.multiply(W),r.copy(L.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/W.x),s.x=r.x*W.x,L.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/W.y),s.y=r.y*W.y,L.mapSize.y=r.y));let U=i.state.buffers.depth.getReversed();if(L.camera._reversedDepth=U,L.map===null||N===!0){if(L.map!==null&&(L.map.depthTexture!==null&&(L.map.depthTexture.dispose(),L.map.depthTexture=null),L.map.dispose()),this.type===zr){if(F.isPointLight){Qe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}L.map=new Fn(s.x,s.y,{format:_s,type:pi,minFilter:Mn,magFilter:Mn,generateMipmaps:!1}),L.map.texture.name=F.name+".shadowMap",L.map.depthTexture=new Xi(s.x,s.y,ii),L.map.depthTexture.name=F.name+".shadowMapDepth",L.map.depthTexture.format=Gi,L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=xn,L.map.depthTexture.magFilter=xn}else F.isPointLight?(L.map=new Do(s.x),L.map.depthTexture=new po(s.x,di)):(L.map=new Fn(s.x,s.y),L.map.depthTexture=new Xi(s.x,s.y,di)),L.map.depthTexture.name=F.name+".shadowMap",L.map.depthTexture.format=Gi,this.type===ks?(L.map.depthTexture.compareFunction=U?Mh:vh,L.map.depthTexture.minFilter=Mn,L.map.depthTexture.magFilter=Mn):(L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=xn,L.map.depthTexture.magFilter=xn);L.camera.updateProjectionMatrix()}L.map.isWebGLCubeRenderTarget!==!0&&(L.map.width!==s.x||L.map.height!==s.y)&&L.map.setSize(s.x,s.y);let K=L.map.isWebGLCubeRenderTarget?6:L.getViewportCount();F.isPointLight!==!0&&L.updateMatrices(F,_);let ie=(L.camera.layers.mask&4294967294)!==0?L.camera.layers:_.layers;for(let k=0;k<K;k++){let ge=L.getCamera(k);if(F.isPointLight){let Q=L.camera,Se=L.matrix,De=F.distance||Q.far;De!==Q.far&&(Q.far=De,Q.updateProjectionMatrix()),Po.setFromMatrixPosition(F.matrixWorld),Q.position.copy(Po),Fh.copy(Q.position),Fh.add(yy[k]),Q.up.copy(_y[k]),Q.lookAt(Fh),Q.updateMatrixWorld(),Se.makeTranslation(-Po.x,-Po.y,-Po.z),Ud.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),L._frustum.setFromProjectionMatrix(Ud,Q.coordinateSystem,Q.reversedDepth)}if(L.map.isWebGLCubeRenderTarget)i.setRenderTarget(L.map,k),i.clear();else{k===0&&(i.setRenderTarget(L.map),i.clear());let Q=L.getViewport(k);o.set(r.x*Q.x,r.y*Q.y,r.x*Q.z,r.y*Q.w),D.viewport(o)}n=L.getFrustum(k),S(d,_,ge,F,ie,this.type)}L.isPointLightShadow!==!0&&this.type===zr&&y(L,_),L.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(A,E,I)};function y(b,d){let _=e.update(v);h.defines.VSM_SAMPLES!==b.blurSamples&&(h.defines.VSM_SAMPLES=b.blurSamples,p.defines.VSM_SAMPLES=b.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),b.mapPass===null?b.mapPass=new Fn(s.x,s.y,{format:_s,type:pi}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),h.uniforms.shadow_pass.value=b.map.depthTexture,h.uniforms.resolution.value.set(b.map.width,b.map.height),h.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(d,null,_,h,v,null),p.uniforms.shadow_pass.value=b.mapPass.texture,p.uniforms.resolution.value.set(b.map.width,b.map.height),p.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(d,null,_,p,v,null)}function T(b,d,_,A){let E=null,I=_.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(I!==void 0)E=I;else if(E=_.isPointLight===!0?c:a,i.localClippingEnabled&&d.clipShadows===!0&&Array.isArray(d.clippingPlanes)&&d.clippingPlanes.length!==0||d.displacementMap&&d.displacementScale!==0||d.alphaMap&&d.alphaTest>0||d.map&&d.alphaTest>0||d.alphaToCoverage===!0){let D=E.uuid,N=d.uuid,R=l[D];R===void 0&&(R={},l[D]=R);let B=R[N];B===void 0&&(B=E.clone(),R[N]=B,d.addEventListener("dispose",M)),E=B}if(E.visible=d.visible,E.wireframe=d.wireframe,A===zr?E.side=d.shadowSide!==null?d.shadowSide:d.side:E.side=d.shadowSide!==null?d.shadowSide:f[d.side],E.alphaMap=d.alphaMap,E.alphaTest=d.alphaToCoverage===!0?.5:d.alphaTest,E.map=d.map,E.clipShadows=d.clipShadows,E.clippingPlanes=d.clippingPlanes,E.clipIntersection=d.clipIntersection,E.displacementMap=d.displacementMap,E.displacementScale=d.displacementScale,E.displacementBias=d.displacementBias,E.wireframeLinewidth=d.wireframeLinewidth,E.linewidth=d.linewidth,_.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let D=i.properties.get(E);D.light=_}return E}function S(b,d,_,A,E,I){if(b.visible===!1)return;if(b.layers.test(E)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&I===zr)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,b.matrixWorld);let R=e.update(b),B=b.material;if(Array.isArray(B)){let F=R.groups;for(let L=0,W=F.length;L<W;L++){let U=F[L],K=B[U.materialIndex];if(K&&K.visible){let ie=T(b,K,A,I);b.onBeforeShadow(i,b,d,_,R,ie,U),i.renderBufferDirect(_,null,R,ie,b,U),b.onAfterShadow(i,b,d,_,R,ie,U)}}}else if(B.visible){let F=T(b,B,A,I);b.onBeforeShadow(i,b,d,_,R,F,null),i.renderBufferDirect(_,null,R,F,b,null),b.onAfterShadow(i,b,d,_,R,F,null)}}let N=b.children;for(let R=0,B=N.length;R<B;R++)S(N[R],d,_,A,E,I)}function M(b){b.target.removeEventListener("dispose",M);for(let _ in l){let A=l[_],E=b.target.uuid;E in A&&(A[E].dispose(),delete A[E])}}}function My(i,e){function t(){let O=!1,ae=new Ht,oe=null,Ae=new Ht(0,0,0,0);return{setMask:function(ve){oe!==ve&&!O&&(i.colorMask(ve,ve,ve,ve),oe=ve)},setLocked:function(ve){O=ve},setClear:function(ve,Te,He,ut,pe){pe===!0&&(ve*=ut,Te*=ut,He*=ut),ae.set(ve,Te,He,ut),Ae.equals(ae)===!1&&(i.clearColor(ve,Te,He,ut),Ae.copy(ae))},reset:function(){O=!1,oe=null,Ae.set(-1,0,0,0)}}}function n(){let O=!1,ae=!1,oe=null,Ae=null,ve=null;return{setReversed:function(Te){if(ae!==Te){let He=e.get("EXT_clip_control");Te?He.clipControlEXT(He.LOWER_LEFT_EXT,He.ZERO_TO_ONE_EXT):He.clipControlEXT(He.LOWER_LEFT_EXT,He.NEGATIVE_ONE_TO_ONE_EXT),ae=Te;let ut=ve;ve=null,this.setClear(ut)}},getReversed:function(){return ae},setTest:function(Te){Te?Me(i.DEPTH_TEST):Je(i.DEPTH_TEST)},setMask:function(Te){oe!==Te&&!O&&(i.depthMask(Te),oe=Te)},setFunc:function(Te){if(ae&&(Te=cd[Te]),Ae!==Te){switch(Te){case La:i.depthFunc(i.NEVER);break;case Da:i.depthFunc(i.ALWAYS);break;case Na:i.depthFunc(i.LESS);break;case br:i.depthFunc(i.LEQUAL);break;case Ua:i.depthFunc(i.EQUAL);break;case Fa:i.depthFunc(i.GEQUAL);break;case Oa:i.depthFunc(i.GREATER);break;case za:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ae=Te}},setLocked:function(Te){O=Te},setClear:function(Te){ve!==Te&&(ve=Te,ae&&(Te=1-Te),i.clearDepth(Te))},reset:function(){O=!1,oe=null,Ae=null,ve=null,ae=!1}}}function s(){let O=!1,ae=null,oe=null,Ae=null,ve=null,Te=null,He=null,ut=null,pe=null;return{setTest:function(qe){O||(qe?Me(i.STENCIL_TEST):Je(i.STENCIL_TEST))},setMask:function(qe){ae!==qe&&!O&&(i.stencilMask(qe),ae=qe)},setFunc:function(qe,at,Ie){(oe!==qe||Ae!==at||ve!==Ie)&&(i.stencilFunc(qe,at,Ie),oe=qe,Ae=at,ve=Ie)},setOp:function(qe,at,Ie){(Te!==qe||He!==at||ut!==Ie)&&(i.stencilOp(qe,at,Ie),Te=qe,He=at,ut=Ie)},setLocked:function(qe){O=qe},setClear:function(qe){pe!==qe&&(i.clearStencil(qe),pe=qe)},reset:function(){O=!1,ae=null,oe=null,Ae=null,ve=null,Te=null,He=null,ut=null,pe=null}}}let r=new t,o=new n,a=new s,c={},l=new WeakMap,u={},f={},h={},p=new WeakMap,x=[],v=null,m=!1,g=null,y=null,T=null,S=null,M=null,b=null,d=null,_=new et(0,0,0),A=0,E=!1,I=null,D=null,N=null,R=null,B=null,F=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),L=!1,W=0,U=i.getParameter(i.VERSION);U.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(U)[1]),L=W>=1):U.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),L=W>=2);let K=null,ie={},k=i.getParameter(i.SCISSOR_BOX),ge=i.getParameter(i.VIEWPORT),Q=new Ht().fromArray(k),Se=new Ht().fromArray(ge);function De(O,ae,oe,Ae){let ve=new Uint8Array(4),Te=i.createTexture();i.bindTexture(O,Te),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let He=0;He<oe;He++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(ae,0,i.RGBA,1,1,Ae,0,i.RGBA,i.UNSIGNED_BYTE,ve):i.texImage2D(ae+He,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ve);return Te}let ze={};ze[i.TEXTURE_2D]=De(i.TEXTURE_2D,i.TEXTURE_2D,1),ze[i.TEXTURE_CUBE_MAP]=De(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ze[i.TEXTURE_2D_ARRAY]=De(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ze[i.TEXTURE_3D]=De(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Me(i.DEPTH_TEST),o.setFunc(br),$e(!1),de(th),Me(i.CULL_FACE),he(Gs);function Me(O){u[O]!==!0&&(i.enable(O),u[O]=!0)}function Je(O){u[O]!==!1&&(i.disable(O),u[O]=!1)}function Ut(O,ae){return h[O]!==ae?(i.bindFramebuffer(O,ae),h[O]=ae,O===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=ae),O===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=ae),!0):!1}function Ve(O,ae){let oe=x,Ae=!1;if(O){oe=p.get(ae),oe===void 0&&(oe=[],p.set(ae,oe));let ve=O.textures;if(oe.length!==ve.length||oe[0]!==i.COLOR_ATTACHMENT0){for(let Te=0,He=ve.length;Te<He;Te++)oe[Te]=i.COLOR_ATTACHMENT0+Te;oe.length=ve.length,Ae=!0}}else oe[0]!==i.BACK&&(oe[0]=i.BACK,Ae=!0);Ae&&i.drawBuffers(oe)}function Mt(O){return v!==O?(i.useProgram(O),v=O,!0):!1}let se={[Vs]:i.FUNC_ADD,[Pf]:i.FUNC_SUBTRACT,[Lf]:i.FUNC_REVERSE_SUBTRACT};se[Df]=i.MIN,se[Nf]=i.MAX;let G={[Uf]:i.ZERO,[Ff]:i.ONE,[Of]:i.SRC_COLOR,[sh]:i.SRC_ALPHA,[Hf]:i.SRC_ALPHA_SATURATE,[Gf]:i.DST_COLOR,[Bf]:i.DST_ALPHA,[zf]:i.ONE_MINUS_SRC_COLOR,[rh]:i.ONE_MINUS_SRC_ALPHA,[Vf]:i.ONE_MINUS_DST_COLOR,[kf]:i.ONE_MINUS_DST_ALPHA,[Wf]:i.CONSTANT_COLOR,[Xf]:i.ONE_MINUS_CONSTANT_COLOR,[qf]:i.CONSTANT_ALPHA,[Yf]:i.ONE_MINUS_CONSTANT_ALPHA};function he(O,ae,oe,Ae,ve,Te,He,ut,pe,qe){if(O===Gs){m===!0&&(Je(i.BLEND),m=!1);return}if(m===!1&&(Me(i.BLEND),m=!0),O!==If){if(O!==g||qe!==E){if((y!==Vs||M!==Vs)&&(i.blendEquation(i.FUNC_ADD),y=Vs,M=Vs),qe)switch(O){case Br:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case qi:i.blendFunc(i.ONE,i.ONE);break;case nh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ih:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:tt("WebGLState: Invalid blending: ",O);break}else switch(O){case Br:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case qi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case nh:tt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ih:tt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:tt("WebGLState: Invalid blending: ",O);break}T=null,S=null,b=null,d=null,_.set(0,0,0),A=0,g=O,E=qe}return}ve=ve||ae,Te=Te||oe,He=He||Ae,(ae!==y||ve!==M)&&(i.blendEquationSeparate(se[ae],se[ve]),y=ae,M=ve),(oe!==T||Ae!==S||Te!==b||He!==d)&&(i.blendFuncSeparate(G[oe],G[Ae],G[Te],G[He]),T=oe,S=Ae,b=Te,d=He),(ut.equals(_)===!1||pe!==A)&&(i.blendColor(ut.r,ut.g,ut.b,pe),_.copy(ut),A=pe),g=O,E=!1}function xe(O,ae){O.side===sn?Je(i.CULL_FACE):Me(i.CULL_FACE);let oe=O.side===bn;ae&&(oe=!oe),$e(oe),O.blending===Br&&O.transparent===!1?he(Gs):he(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);let Ae=O.stencilWrite;a.setTest(Ae),Ae&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),St(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?Me(i.SAMPLE_ALPHA_TO_COVERAGE):Je(i.SAMPLE_ALPHA_TO_COVERAGE)}function $e(O){I!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),I=O)}function de(O){O!==Ef?(Me(i.CULL_FACE),O!==D&&(O===th?i.cullFace(i.BACK):O===Cf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Je(i.CULL_FACE),D=O}function Xe(O){O!==N&&(L&&i.lineWidth(O),N=O)}function St(O,ae,oe){O?(Me(i.POLYGON_OFFSET_FILL),(R!==ae||B!==oe)&&(R=ae,B=oe,o.getReversed()&&(ae=-ae,oe=-oe),i.polygonOffset(ae,oe))):Je(i.POLYGON_OFFSET_FILL)}function mt(O){O?Me(i.SCISSOR_TEST):Je(i.SCISSOR_TEST)}function Wt(O){O===void 0&&(O=i.TEXTURE0+F-1),K!==O&&(i.activeTexture(O),K=O)}function In(O,ae,oe){oe===void 0&&(K===null?oe=i.TEXTURE0+F-1:oe=K);let Ae=ie[oe];Ae===void 0&&(Ae={type:void 0,texture:void 0},ie[oe]=Ae),(Ae.type!==O||Ae.texture!==ae)&&(K!==oe&&(i.activeTexture(oe),K=oe),i.bindTexture(O,ae||ze[O]),Ae.type=O,Ae.texture=ae)}function X(){let O=ie[K];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function fn(){try{i.compressedTexImage2D(...arguments)}catch(O){tt("WebGLState:",O)}}function zt(){try{i.compressedTexImage3D(...arguments)}catch(O){tt("WebGLState:",O)}}function Rt(){try{i.texSubImage2D(...arguments)}catch(O){tt("WebGLState:",O)}}function be(){try{i.texSubImage3D(...arguments)}catch(O){tt("WebGLState:",O)}}function Zt(){try{i.compressedTexSubImage2D(...arguments)}catch(O){tt("WebGLState:",O)}}function Ge(){try{i.compressedTexSubImage3D(...arguments)}catch(O){tt("WebGLState:",O)}}function je(){try{i.texStorage2D(...arguments)}catch(O){tt("WebGLState:",O)}}function P(){try{i.texStorage3D(...arguments)}catch(O){tt("WebGLState:",O)}}function w(){try{i.texImage2D(...arguments)}catch(O){tt("WebGLState:",O)}}function H(){try{i.texImage3D(...arguments)}catch(O){tt("WebGLState:",O)}}function te(O){return f[O]!==void 0?f[O]:i.getParameter(O)}function ne(O,ae){f[O]!==ae&&(i.pixelStorei(O,ae),f[O]=ae)}function fe(O){Q.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),Q.copy(O))}function ue(O){Se.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),Se.copy(O))}function ee(O,ae){let oe=l.get(ae);oe===void 0&&(oe=new WeakMap,l.set(ae,oe));let Ae=oe.get(O);Ae===void 0&&(Ae=i.getUniformBlockIndex(ae,O.name),i.uniformBlockBinding(ae,Ae,Ae),oe.set(O,Ae))}function re(O,ae,oe){let ve=l.get(ae).get(O);c[ve]!==oe&&(i.bindBufferBase(i.UNIFORM_BUFFER,ve,oe),c[ve]=oe)}function ye(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},f={},K=null,ie={},h={},c={},p=new WeakMap,x=[],v=null,m=!1,g=null,y=null,T=null,S=null,M=null,b=null,d=null,_=new et(0,0,0),A=0,E=!1,I=null,D=null,N=null,R=null,B=null,Q.set(0,0,i.canvas.width,i.canvas.height),Se.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Me,disable:Je,bindFramebuffer:Ut,drawBuffers:Ve,useProgram:Mt,setBlending:he,setMaterial:xe,setFlipSided:$e,setCullFace:de,setLineWidth:Xe,setPolygonOffset:St,setScissorTest:mt,activeTexture:Wt,bindTexture:In,unbindTexture:X,compressedTexImage2D:fn,compressedTexImage3D:zt,texImage2D:w,texImage3D:H,pixelStorei:ne,getParameter:te,updateUBOMapping:ee,uniformBlockBinding:re,texStorage2D:je,texStorage3D:P,texSubImage2D:Rt,texSubImage3D:be,compressedTexSubImage2D:Zt,compressedTexSubImage3D:Ge,scissor:fe,viewport:ue,reset:ye}}function by(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ct,u=new WeakMap,f=new Set,h,p=new WeakMap,x=new Set,v=new FinalizationRegistry(P=>x.delete(P)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,w){return m?new OffscreenCanvas(P,w):wr("canvas")}function y(P,w,H){let te=1,ne=je(P);if((ne.width>H||ne.height>H)&&(te=H/Math.max(ne.width,ne.height)),te<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let fe=Math.floor(te*ne.width),ue=Math.floor(te*ne.height);h===void 0&&(h=g(fe,ue));let ee=w?g(fe,ue):h;return ee.width=fe,ee.height=ue,ee.getContext("2d").drawImage(P,0,0,fe,ue),Qe("WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+fe+"x"+ue+")."),ee}else return"data"in P&&Qe("WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),P;return P}function T(P){return P.generateMipmaps}function S(P){i.generateMipmap(P)}function M(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(P,w,H,te,ne,fe=!1){if(P!==null){if(i[P]!==void 0)return i[P];Qe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let ue;te&&(ue=e.get("EXT_texture_norm16"),ue||Qe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ee=w;if(w===i.RED&&(H===i.FLOAT&&(ee=i.R32F),H===i.HALF_FLOAT&&(ee=i.R16F),H===i.UNSIGNED_BYTE&&(ee=i.R8),H===i.UNSIGNED_SHORT&&ue&&(ee=ue.R16_EXT),H===i.SHORT&&ue&&(ee=ue.R16_SNORM_EXT)),w===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(ee=i.R8UI),H===i.UNSIGNED_SHORT&&(ee=i.R16UI),H===i.UNSIGNED_INT&&(ee=i.R32UI),H===i.BYTE&&(ee=i.R8I),H===i.SHORT&&(ee=i.R16I),H===i.INT&&(ee=i.R32I)),w===i.RG&&(H===i.FLOAT&&(ee=i.RG32F),H===i.HALF_FLOAT&&(ee=i.RG16F),H===i.UNSIGNED_BYTE&&(ee=i.RG8),H===i.UNSIGNED_SHORT&&ue&&(ee=ue.RG16_EXT),H===i.SHORT&&ue&&(ee=ue.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(ee=i.RG8UI),H===i.UNSIGNED_SHORT&&(ee=i.RG16UI),H===i.UNSIGNED_INT&&(ee=i.RG32UI),H===i.BYTE&&(ee=i.RG8I),H===i.SHORT&&(ee=i.RG16I),H===i.INT&&(ee=i.RG32I)),w===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(ee=i.RGB8UI),H===i.UNSIGNED_SHORT&&(ee=i.RGB16UI),H===i.UNSIGNED_INT&&(ee=i.RGB32UI),H===i.BYTE&&(ee=i.RGB8I),H===i.SHORT&&(ee=i.RGB16I),H===i.INT&&(ee=i.RGB32I)),w===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(ee=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(ee=i.RGBA16UI),H===i.UNSIGNED_INT&&(ee=i.RGBA32UI),H===i.BYTE&&(ee=i.RGBA8I),H===i.SHORT&&(ee=i.RGBA16I),H===i.INT&&(ee=i.RGBA32I)),w===i.RGB&&(H===i.UNSIGNED_SHORT&&ue&&(ee=ue.RGB16_EXT),H===i.SHORT&&ue&&(ee=ue.RGB16_SNORM_EXT),H===i.UNSIGNED_INT_5_9_9_9_REV&&(ee=i.RGB9_E5),H===i.UNSIGNED_INT_10F_11F_11F_REV&&(ee=i.R11F_G11F_B10F)),w===i.RGBA){let re=fe?ro:_t.getTransfer(ne);H===i.FLOAT&&(ee=i.RGBA32F),H===i.HALF_FLOAT&&(ee=i.RGBA16F),H===i.UNSIGNED_BYTE&&(ee=re===Lt?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT&&ue&&(ee=ue.RGBA16_EXT),H===i.SHORT&&ue&&(ee=ue.RGBA16_SNORM_EXT),H===i.UNSIGNED_SHORT_4_4_4_4&&(ee=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(ee=i.RGB5_A1)}return(ee===i.R16F||ee===i.R32F||ee===i.RG16F||ee===i.RG32F||ee===i.RGBA16F||ee===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function d(P,w){let H;return P?w===null||w===di||w===Ws?H=i.DEPTH24_STENCIL8:w===ii?H=i.DEPTH32F_STENCIL8:w===Gr&&(H=i.DEPTH24_STENCIL8,Qe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===di||w===Ws?H=i.DEPTH_COMPONENT24:w===ii?H=i.DEPTH_COMPONENT32F:w===Gr&&(H=i.DEPTH_COMPONENT16),H}function _(P,w){return T(P)===!0||P.isFramebufferTexture&&P.minFilter!==xn&&P.minFilter!==Mn?Math.log2(Math.max(w.width,w.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?w.mipmaps.length:1}function A(P){let w=new WeakRef(P);n.get(P).__ref=w,x.add(w),v.register(P,w,w)}function E(P){let w=n.get(P).__ref;w!==void 0&&(x.delete(w),v.unregister(w))}function I(P){N(P.target)}function D(P){R(P.target)}function N(P){P.removeEventListener("dispose",I),E(P),F(P),P.isVideoTexture&&u.delete(P),P.isHTMLTexture&&f.delete(P)}function R(P){P.removeEventListener("dispose",D),E(P),W(P)}function B(){for(let P of x){let w=P.deref();w!==void 0&&(w.isRenderTarget===!0?R(w):N(w))}x.clear(),f.clear()}function F(P){let w=n.get(P);if(w.__webglInit===void 0)return;let H=P.source,te=p.get(H);if(te){let ne=te[w.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&L(P),Object.keys(te).length===0&&p.delete(H)}n.remove(P)}function L(P){let w=n.get(P);i.deleteTexture(w.__webglTexture);let H=P.source,te=p.get(H);delete te[w.__cacheKey],o.memory.textures--}function W(P){let w=n.get(P);w.__depthDisposeCallback&&w.__depthDisposeCallback();let H=P.depthTexture;if(H&&H.renderTarget===P&&N(H),P.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(w.__webglFramebuffer[ne]))for(let fe=0;fe<w.__webglFramebuffer[ne].length;fe++)i.deleteFramebuffer(w.__webglFramebuffer[ne][fe]);else i.deleteFramebuffer(w.__webglFramebuffer[ne]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[ne])}else{if(Array.isArray(w.__webglFramebuffer))for(let ne=0;ne<w.__webglFramebuffer.length;ne++)i.deleteFramebuffer(w.__webglFramebuffer[ne]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let ne=0;ne<w.__webglColorRenderbuffer.length;ne++)w.__webglColorRenderbuffer[ne]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[ne]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let te=P.textures;for(let ne=0,fe=te.length;ne<fe;ne++){let ue=n.get(te[ne]);ue.__webglTexture&&(i.deleteTexture(ue.__webglTexture),o.memory.textures--),n.remove(te[ne])}n.remove(P)}let U=0;function K(){U=0}function ie(){return U}function k(P){U=P}function ge(){let P=U;return P>=s.maxTextures&&Qe("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),U+=1,P}function Q(P){let w=[];return w.push(P.wrapS),w.push(P.wrapT),w.push(P.wrapR||0),w.push(P.magFilter),w.push(P.minFilter),w.push(P.anisotropy),w.push(P.internalFormat),w.push(P.format),w.push(P.type),w.push(P.generateMipmaps),w.push(P.mipmapsAutoUpdate),w.push(P.premultiplyAlpha),w.push(P.flipY),w.push(P.unpackAlignment),w.push(P.colorSpace),w.join()}function Se(P,w){let H=n.get(P);if(P.isVideoTexture&&Zt(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&H.__version!==P.version){let te=P.image;if(te===null)Qe("WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)Qe("WebGLRenderer: Texture marked for update but image is incomplete");else{xe(H,P,w);return}}else P.isExternalTexture&&(H.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+w)}function De(P,w){let H=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&H.__version!==P.version){xe(H,P,w);return}else P.isExternalTexture&&(H.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+w)}function ze(P,w){let H=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&H.__version!==P.version){xe(H,P,w);return}t.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+w)}function Me(P,w){let H=n.get(P);if(P.version>0&&H.__version!==P.version){$e(H,P,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+w)}let Je={[hs]:i.REPEAT,[vi]:i.CLAMP_TO_EDGE,[us]:i.MIRRORED_REPEAT},Ut={[xn]:i.NEAREST,[Kf]:i.NEAREST_MIPMAP_NEAREST,[So]:i.NEAREST_MIPMAP_LINEAR,[Mn]:i.LINEAR,[hl]:i.LINEAR_MIPMAP_NEAREST,[Yi]:i.LINEAR_MIPMAP_LINEAR},Ve={[ed]:i.NEVER,[bh]:i.ALWAYS,[td]:i.LESS,[vh]:i.LEQUAL,[nd]:i.EQUAL,[Mh]:i.GEQUAL,[id]:i.GREATER,[sd]:i.NOTEQUAL};function Mt(P,w){if(w.type===ii&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===Mn||w.magFilter===hl||w.magFilter===So||w.magFilter===Yi||w.minFilter===Mn||w.minFilter===hl||w.minFilter===So||w.minFilter===Yi)&&Qe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,Je[w.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,Je[w.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,Je[w.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,Ut[w.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,Ut[w.minFilter]),w.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,Ve[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===xn||w.minFilter!==So&&w.minFilter!==Yi||w.type===ii&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let H=e.get("EXT_texture_filter_anisotropic");i.texParameterf(P,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function se(P,w){let H=!1;P.__webglInit===void 0&&(P.__webglInit=!0,w.addEventListener("dispose",I),A(w));let te=w.source,ne=p.get(te);ne===void 0&&(ne={},p.set(te,ne));let fe=Q(w);if(fe!==P.__cacheKey){ne[fe]===void 0&&(ne[fe]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,H=!0),ne[fe].usedTimes++;let ue=ne[P.__cacheKey];ue!==void 0&&(ne[P.__cacheKey].usedTimes--,ue.usedTimes===0&&L(w)),P.__cacheKey=fe,P.__webglTexture=ne[fe].texture}return H}function G(P,w,H){return Math.floor(Math.floor(P/H)/w)}function he(P,w,H,te){let fe=P.updateRanges;if(fe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,H,te,w.data);else{fe.sort((O,ae)=>O.start-ae.start);let ue=0;for(let O=1;O<fe.length;O++){let ae=fe[ue],oe=fe[O],Ae=ae.start+ae.count,ve=G(oe.start,w.width,4),Te=G(ae.start,w.width,4);oe.start<=Ae+1&&ve===Te&&G(oe.start+oe.count-1,w.width,4)===ve?ae.count=Math.max(ae.count,oe.start+oe.count-ae.start):(++ue,fe[ue]=oe)}fe.length=ue+1;let ee=t.getParameter(i.UNPACK_ROW_LENGTH),re=t.getParameter(i.UNPACK_SKIP_PIXELS),ye=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let O=0,ae=fe.length;O<ae;O++){let oe=fe[O],Ae=Math.floor(oe.start/4),ve=Math.ceil(oe.count/4),Te=Ae%w.width,He=Math.floor(Ae/w.width),ut=ve,pe=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Te),t.pixelStorei(i.UNPACK_SKIP_ROWS,He),t.texSubImage2D(i.TEXTURE_2D,0,Te,He,ut,pe,H,te,w.data)}P.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ee),t.pixelStorei(i.UNPACK_SKIP_PIXELS,re),t.pixelStorei(i.UNPACK_SKIP_ROWS,ye)}}function xe(P,w,H){let te=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(te=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(te=i.TEXTURE_3D);let ne=se(P,w),fe=w.source;t.bindTexture(te,P.__webglTexture,i.TEXTURE0+H);let ue=n.get(fe);if(fe.version!==ue.__version||ne===!0){if(t.activeTexture(i.TEXTURE0+H),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let pe=_t.getPrimaries(_t.workingColorSpace),qe=w.colorSpace===Ji?null:_t.getPrimaries(w.colorSpace),at=w.colorSpace===Ji||pe===qe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,at)}t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let re=y(w.image,!1,s.maxTextureSize);re=Ge(w,re);let ye=r.convert(w.format,w.colorSpace),O=r.convert(w.type),ae=b(w.internalFormat,ye,O,w.normalized,w.colorSpace,w.isVideoTexture);Mt(te,w);let oe,Ae=w.mipmaps,ve=w.isVideoTexture!==!0,Te=ue.__version===void 0||ne===!0,He=fe.dataReady,ut=_(w,re);if(w.isDepthTexture)ae=d(w.format===Zi,w.type),Te&&(ve?t.texStorage2D(i.TEXTURE_2D,1,ae,re.width,re.height):t.texImage2D(i.TEXTURE_2D,0,ae,re.width,re.height,0,ye,O,null));else if(w.isDataTexture)if(Ae.length>0){ve&&Te&&t.texStorage2D(i.TEXTURE_2D,ut,ae,Ae[0].width,Ae[0].height);for(let pe=0,qe=Ae.length;pe<qe;pe++)oe=Ae[pe],ve?He&&t.texSubImage2D(i.TEXTURE_2D,pe,0,0,oe.width,oe.height,ye,O,oe.data):t.texImage2D(i.TEXTURE_2D,pe,ae,oe.width,oe.height,0,ye,O,oe.data);w.generateMipmaps=!1}else ve?(Te&&t.texStorage2D(i.TEXTURE_2D,ut,ae,re.width,re.height),He&&he(w,re,ye,O)):t.texImage2D(i.TEXTURE_2D,0,ae,re.width,re.height,0,ye,O,re.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){ve&&Te&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ut,ae,Ae[0].width,Ae[0].height,re.depth);for(let pe=0,qe=Ae.length;pe<qe;pe++)if(oe=Ae[pe],w.format!==mi)if(ye!==null)if(ve){if(He)if(w.layerUpdates.size>0){let at=Rh(oe.width,oe.height,w.format,w.type);for(let Ie of w.layerUpdates){let Nt=oe.data.subarray(Ie*at/oe.data.BYTES_PER_ELEMENT,(Ie+1)*at/oe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pe,0,0,Ie,oe.width,oe.height,1,ye,Nt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pe,0,0,0,oe.width,oe.height,re.depth,ye,oe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,pe,ae,oe.width,oe.height,re.depth,0,oe.data,0,0);else Qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ve?He&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,pe,0,0,0,oe.width,oe.height,re.depth,ye,O,oe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,pe,ae,oe.width,oe.height,re.depth,0,ye,O,oe.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{ve&&Te&&t.texStorage2D(i.TEXTURE_2D,ut,ae,Ae[0].width,Ae[0].height);for(let pe=0,qe=Ae.length;pe<qe;pe++)oe=Ae[pe],w.format!==mi?ye!==null?ve?He&&t.compressedTexSubImage2D(i.TEXTURE_2D,pe,0,0,oe.width,oe.height,ye,oe.data):t.compressedTexImage2D(i.TEXTURE_2D,pe,ae,oe.width,oe.height,0,oe.data):Qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ve?He&&t.texSubImage2D(i.TEXTURE_2D,pe,0,0,oe.width,oe.height,ye,O,oe.data):t.texImage2D(i.TEXTURE_2D,pe,ae,oe.width,oe.height,0,ye,O,oe.data)}else if(w.isDataArrayTexture)if(ve){if(Te&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ut,ae,re.width,re.height,re.depth),He)if(w.layerUpdates.size>0){let pe=Rh(re.width,re.height,w.format,w.type);for(let qe of w.layerUpdates){let at=re.data.subarray(qe*pe/re.data.BYTES_PER_ELEMENT,(qe+1)*pe/re.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,qe,re.width,re.height,1,ye,O,at)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,ye,O,re.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ae,re.width,re.height,re.depth,0,ye,O,re.data);else if(w.isData3DTexture)ve?(Te&&t.texStorage3D(i.TEXTURE_3D,ut,ae,re.width,re.height,re.depth),He&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,ye,O,re.data)):t.texImage3D(i.TEXTURE_3D,0,ae,re.width,re.height,re.depth,0,ye,O,re.data);else if(w.isFramebufferTexture){if(Te)if(ve)t.texStorage2D(i.TEXTURE_2D,ut,ae,re.width,re.height);else{let pe=re.width,qe=re.height;for(let at=0;at<ut;at++)t.texImage2D(i.TEXTURE_2D,at,ae,pe,qe,0,ye,O,null),pe>>=1,qe>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in i){let pe=i.canvas;if(pe.hasAttribute("layoutsubtree")||pe.setAttribute("layoutsubtree","true"),re.parentNode!==pe){pe.appendChild(re),f.add(w),pe.onpaint=qe=>{let at=qe.changedElements;for(let Ie of f)at.includes(Ie.image)&&(Ie.needsUpdate=!0)},pe.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,re);else{let at=i.RGBA,Ie=i.RGBA,Nt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,at,Ie,Nt,re)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Ae.length>0){if(ve&&Te){let pe=je(Ae[0]);t.texStorage2D(i.TEXTURE_2D,ut,ae,pe.width,pe.height)}for(let pe=0,qe=Ae.length;pe<qe;pe++)oe=Ae[pe],ve?He&&t.texSubImage2D(i.TEXTURE_2D,pe,0,0,ye,O,oe):t.texImage2D(i.TEXTURE_2D,pe,ae,ye,O,oe);w.generateMipmaps=!1}else if(ve){if(Te){let pe=je(re);t.texStorage2D(i.TEXTURE_2D,ut,ae,pe.width,pe.height)}He&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ye,O,re)}else t.texImage2D(i.TEXTURE_2D,0,ae,ye,O,re);T(w)&&w.mipmapsAutoUpdate===!0&&S(te),ue.__version=fe.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function $e(P,w,H){if(w.image.length!==6)return;let te=se(P,w),ne=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+H);let fe=n.get(ne);if(ne.version!==fe.__version||te===!0){t.activeTexture(i.TEXTURE0+H);let ue=_t.getPrimaries(_t.workingColorSpace),ee=w.colorSpace===Ji?null:_t.getPrimaries(w.colorSpace),re=w.colorSpace===Ji||ue===ee?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,re);let ye=w.isCompressedTexture||w.image[0].isCompressedTexture,O=w.image[0]&&w.image[0].isDataTexture,ae=[];for(let Ie=0;Ie<6;Ie++)!ye&&!O?ae[Ie]=y(w.image[Ie],!0,s.maxCubemapSize):ae[Ie]=O?w.image[Ie].image:w.image[Ie],ae[Ie]=Ge(w,ae[Ie]);let oe=ae[0],Ae=r.convert(w.format,w.colorSpace),ve=r.convert(w.type),Te=b(w.internalFormat,Ae,ve,w.normalized,w.colorSpace),He=w.isVideoTexture!==!0,ut=fe.__version===void 0||te===!0,pe=ne.dataReady,qe=_(w,oe);Mt(i.TEXTURE_CUBE_MAP,w);let at;if(w.isDepthTexture){if(Te=d(w.format===Zi,w.type),ut)if(He)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Te,oe.width,oe.height);else for(let Ie=0;Ie<6;Ie++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,Te,oe.width,oe.height,0,Ae,ve,null)}else if(ye){He&&ut&&t.texStorage2D(i.TEXTURE_CUBE_MAP,qe,Te,oe.width,oe.height);for(let Ie=0;Ie<6;Ie++){at=ae[Ie].mipmaps;for(let Nt=0;Nt<at.length;Nt++){let dn=at[Nt];w.format!==mi?Ae!==null?He?pe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,Nt,0,0,dn.width,dn.height,Ae,dn.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,Nt,Te,dn.width,dn.height,0,dn.data):Qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):He?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,Nt,0,0,dn.width,dn.height,Ae,ve,dn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,Nt,Te,dn.width,dn.height,0,Ae,ve,dn.data)}}}else{if(at=w.mipmaps,He&&ut){at.length>0&&qe++;let Ie=je(ae[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,qe,Te,Ie.width,Ie.height)}for(let Ie=0;Ie<6;Ie++)if(O){He?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,0,0,ae[Ie].width,ae[Ie].height,Ae,ve,ae[Ie].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,Te,ae[Ie].width,ae[Ie].height,0,Ae,ve,ae[Ie].data);for(let Nt=0;Nt<at.length;Nt++){let ji=at[Nt].image[Ie].image;He?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,Nt+1,0,0,ji.width,ji.height,Ae,ve,ji.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,Nt+1,Te,ji.width,ji.height,0,Ae,ve,ji.data)}}else{He?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,0,0,Ae,ve,ae[Ie]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,Te,Ae,ve,ae[Ie]);for(let Nt=0;Nt<at.length;Nt++){let dn=at[Nt];He?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,Nt+1,0,0,Ae,ve,dn.image[Ie]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,Nt+1,Te,Ae,ve,dn.image[Ie])}}}T(w)&&w.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),fe.__version=ne.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function de(P,w,H,te,ne,fe){let ue=r.convert(H.format,H.colorSpace),ee=r.convert(H.type),re=b(H.internalFormat,ue,ee,H.normalized,H.colorSpace),ye=n.get(w),O=n.get(H);if(O.__renderTarget=w,!ye.__hasExternalTextures){let ae=Math.max(1,w.width>>fe),oe=Math.max(1,w.height>>fe);ne===i.TEXTURE_3D||ne===i.TEXTURE_2D_ARRAY?t.texImage3D(ne,fe,re,ae,oe,w.depth,0,ue,ee,null):t.texImage2D(ne,fe,re,ae,oe,0,ue,ee,null)}t.bindFramebuffer(i.FRAMEBUFFER,P),be(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,te,ne,O.__webglTexture,0,Rt(w)):(ne===i.TEXTURE_2D||ne>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,te,ne,O.__webglTexture,fe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Xe(P,w,H){if(i.bindRenderbuffer(i.RENDERBUFFER,P),w.depthBuffer){let te=w.depthTexture,ne=te&&te.isDepthTexture?te.type:null,fe=d(w.stencilBuffer,ne),ue=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;be(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Rt(w),fe,w.width,w.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,Rt(w),fe,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,fe,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ue,i.RENDERBUFFER,P)}else{let te=w.textures;for(let ne=0;ne<te.length;ne++){let fe=te[ne],ue=r.convert(fe.format,fe.colorSpace),ee=r.convert(fe.type),re=b(fe.internalFormat,ue,ee,fe.normalized,fe.colorSpace);be(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Rt(w),re,w.width,w.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,Rt(w),re,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,re,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function St(P,w,H){let te=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,P),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ne=n.get(w.depthTexture);ne.__renderTarget=w;let fe=te?w.depthTexture.image[0]:w.depthTexture.image;(!ne.__webglTexture||fe.width!==w.width||fe.height!==w.height)&&(fe.width=w.width,fe.height=w.height,w.depthTexture.needsUpdate=!0),te?Me(w.depthTexture,0):Se(w.depthTexture,0);let ue=ne.__webglTexture,ee=Rt(w),re=te?i.TEXTURE_CUBE_MAP_POSITIVE_X+H:i.TEXTURE_2D,ye=w.depthTexture.format===Zi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===Gi)be(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ye,re,ue,0,ee):i.framebufferTexture2D(i.FRAMEBUFFER,ye,re,ue,0);else if(w.depthTexture.format===Zi)be(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ye,re,ue,0,ee):i.framebufferTexture2D(i.FRAMEBUFFER,ye,re,ue,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function mt(P){let w=n.get(P),H=P.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==P.depthTexture){let te=P.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),te){let ne=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,te.removeEventListener("dispose",ne)};te.addEventListener("dispose",ne),w.__depthDisposeCallback=ne}w.__boundDepthTexture=te}if(P.depthTexture&&!w.__autoAllocateDepthBuffer)if(H)for(let te=0;te<6;te++)St(w.__webglFramebuffer[te],P,te);else P.texture.mipmaps.length>0?St(w.__webglFramebuffer[0],P,0):St(w.__webglFramebuffer,P,0);else if(H){w.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[te]),w.__webglDepthbuffer[te]===void 0)w.__webglDepthbuffer[te]=i.createRenderbuffer(),Xe(w.__webglDepthbuffer[te],P,!1);else{let ne=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,fe=w.__webglDepthbuffer[te];i.bindRenderbuffer(i.RENDERBUFFER,fe),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,fe)}}else if(P.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),Xe(w.__webglDepthbuffer,P,!1);else{let ne=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,fe=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,fe),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,fe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Wt(P,w,H){let te=n.get(P);w!==void 0&&de(te.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&mt(P)}function In(P){let w=P.texture,H=n.get(P),te=n.get(w);P.addEventListener("dispose",D),A(P);let ne=P.textures,fe=P.isWebGLCubeRenderTarget===!0,ue=ne.length>1;if(ue||(te.__webglTexture===void 0&&(te.__webglTexture=i.createTexture()),te.__version=w.version,o.memory.textures++),fe){H.__webglFramebuffer=[];for(let ee=0;ee<6;ee++)if(w.mipmaps.length>0){H.__webglFramebuffer[ee]=[];for(let re=0;re<w.mipmaps.length;re++)H.__webglFramebuffer[ee][re]=i.createFramebuffer()}else H.__webglFramebuffer[ee]=i.createFramebuffer()}else{if(w.mipmaps.length>0){H.__webglFramebuffer=[];for(let ee=0;ee<w.mipmaps.length;ee++)H.__webglFramebuffer[ee]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(ue)for(let ee=0,re=ne.length;ee<re;ee++){let ye=n.get(ne[ee]);ye.__webglTexture===void 0&&(ye.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&be(P)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let ee=0;ee<ne.length;ee++){let re=ne[ee];H.__webglColorRenderbuffer[ee]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[ee]);let ye=r.convert(re.format,re.colorSpace),O=r.convert(re.type),ae=b(re.internalFormat,ye,O,re.normalized,re.colorSpace,P.isXRRenderTarget===!0),oe=Rt(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,oe,ae,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ee,i.RENDERBUFFER,H.__webglColorRenderbuffer[ee])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),Xe(H.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(fe){t.bindTexture(i.TEXTURE_CUBE_MAP,te.__webglTexture),Mt(i.TEXTURE_CUBE_MAP,w);for(let ee=0;ee<6;ee++)if(w.mipmaps.length>0)for(let re=0;re<w.mipmaps.length;re++)de(H.__webglFramebuffer[ee][re],P,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,re);else de(H.__webglFramebuffer[ee],P,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0);T(w)?S(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}else if(ue){for(let ee=0,re=ne.length;ee<re;ee++){let ye=ne[ee],O=n.get(ye),ae=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ae=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ae,O.__webglTexture),Mt(ae,ye),de(H.__webglFramebuffer,P,ye,i.COLOR_ATTACHMENT0+ee,ae,0),T(ye)&&S(ae)}t.unbindTexture()}else{let ee=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ee=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ee,te.__webglTexture),Mt(ee,w),w.mipmaps.length>0)for(let re=0;re<w.mipmaps.length;re++)de(H.__webglFramebuffer[re],P,w,i.COLOR_ATTACHMENT0,ee,re);else de(H.__webglFramebuffer,P,w,i.COLOR_ATTACHMENT0,ee,0);T(w)?S(ee):w.mipmaps.length>0&&i.texParameteri(ee,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}P.depthBuffer&&mt(P)}function X(P){let w=P.textures;for(let H=0,te=w.length;H<te;H++){let ne=w[H];if(T(ne)&&ne.mipmapsAutoUpdate===!0){let fe=M(P),ue=n.get(ne).__webglTexture;t.bindTexture(fe,ue),S(fe),t.unbindTexture()}}}let fn=[];function zt(P){if(P.samples>0){if(be(P)===!1){let w=P.textures,H=P.width,te=P.height,ne=i.COLOR_BUFFER_BIT,fe=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=n.get(P),ee=w.length>1;if(ee)for(let ye=0;ye<w.length;ye++)t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ue.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ue.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ue.__webglFramebuffer);for(let ye=0;ye<w.length;ye++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ne|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ne|=i.STENCIL_BUFFER_BIT)),ee){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ue.__webglColorRenderbuffer[ye]);let O=n.get(w[ye]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,O,0)}i.blitFramebuffer(0,0,H,te,0,0,H,te,ne,i.NEAREST),c===!0&&(fn.length=0,fn.push(i.COLOR_ATTACHMENT0+ye),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&fn.push(fe),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,fn))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ee)for(let ye=0;ye<w.length;ye++){t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.RENDERBUFFER,ue.__webglColorRenderbuffer[ye]);let O=n.get(w[ye]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.TEXTURE_2D,O,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ue.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&c){let w=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function Rt(P){return Math.min(s.maxSamples,P.samples)}function be(P){let w=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Zt(P){let w=o.render.frame;u.get(P)!==w&&(u.set(P,w),P.update())}function Ge(P,w){let H=P.colorSpace,te=P.format,ne=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||H!==so&&H!==Ji&&(_t.getTransfer(H)===Lt?(te!==mi||ne!==Vn)&&Qe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):tt("WebGLTextures: Unsupported texture color space:",H)),w}function je(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=ge,this.resetTextureUnits=K,this.getTextureUnits=ie,this.setTextureUnits=k,this.setTexture2D=Se,this.setTexture2DArray=De,this.setTexture3D=ze,this.setTextureCube=Me,this.rebindTextures=Wt,this.setupRenderTarget=In,this.updateRenderTargetMipmap=X,this.updateMultisampleRenderTarget=zt,this.setupDepthRenderbuffer=mt,this.setupFrameBufferTexture=de,this.useMultisampledRTT=be,this.dispose=B}function Sy(i,e){function t(n,s=Ji){let r,o=_t.getTransfer(s);if(n===Vn)return i.UNSIGNED_BYTE;if(n===fl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===dl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===gh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===xh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ph)return i.BYTE;if(n===mh)return i.SHORT;if(n===Gr)return i.UNSIGNED_SHORT;if(n===ul)return i.INT;if(n===di)return i.UNSIGNED_INT;if(n===ii)return i.FLOAT;if(n===pi)return i.HALF_FLOAT;if(n===yh)return i.ALPHA;if(n===_h)return i.RGB;if(n===mi)return i.RGBA;if(n===Gi)return i.DEPTH_COMPONENT;if(n===Zi)return i.DEPTH_STENCIL;if(n===Vr)return i.RED;if(n===pl)return i.RED_INTEGER;if(n===_s)return i.RG;if(n===ml)return i.RG_INTEGER;if(n===gl)return i.RGBA_INTEGER;if(n===wo||n===To||n===Ao||n===Eo)if(o===Lt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===wo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===To)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ao)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===wo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===To)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ao)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Eo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===xl||n===yl||n===_l||n===vl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===xl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===yl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===_l)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===vl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ml||n===bl||n===Sl||n===wl||n===Tl||n===Co||n===Al)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ml||n===bl)return o===Lt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Sl)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===wl)return r.COMPRESSED_R11_EAC;if(n===Tl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Co)return r.COMPRESSED_RG11_EAC;if(n===Al)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===El||n===Cl||n===Rl||n===Il||n===Pl||n===Ll||n===Dl||n===Nl||n===Ul||n===Fl||n===Ol||n===zl||n===Bl||n===kl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===El)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Cl)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Rl)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Il)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Pl)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ll)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Dl)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Nl)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ul)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Fl)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ol)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===zl)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Bl)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===kl)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Gl||n===Vl||n===Hl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Gl)return o===Lt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Vl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Hl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Wl||n===Xl||n===Ro||n===ql)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Wl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Xl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ro)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ql)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ws?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var wy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ty=`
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

}`,Hh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new mo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new an({vertexShader:wy,fragmentShader:Ty,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ct(new On(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Wh=class extends Mi{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,f=null,h=null,p=null,x=null,v=typeof XRWebGLBinding<"u",m=new Hh,g={},y=t.getContextAttributes(),T=null,S=null,M=[],b=[],d=new ct,_=null,A=null,E=new gn;E.viewport=new Ht;let I=new gn;I.viewport=new Ht;let D=[E,I],N=new rl,R=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let Se=M[Q];return Se===void 0&&(Se=new Er,M[Q]=Se),Se.getTargetRaySpace()},this.getControllerGrip=function(Q){let Se=M[Q];return Se===void 0&&(Se=new Er,M[Q]=Se),Se.getGripSpace()},this.getHand=function(Q){let Se=M[Q];return Se===void 0&&(Se=new Er,M[Q]=Se),Se.getHandSpace()};function F(Q){let Se=b.indexOf(Q.inputSource);if(Se===-1)return;let De=M[Se];De!==void 0&&(De.update(Q.inputSource,Q.frame,l||o),De.dispatchEvent({type:Q.type,data:Q.inputSource}))}function L(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",L),s.removeEventListener("inputsourceschange",W);for(let Q=0;Q<M.length;Q++){let Se=b[Q];Se!==null&&(b[Q]=null,M[Q].disconnect(Se))}R=null,B=null,m.reset();for(let Q in g)delete g[Q];if(e.setRenderTarget(T),p=null,h=null,f=null,s=null,S=null,ge.stop(),n.isPresenting=!1,e.setPixelRatio(_),e.setSize(d.width,d.height,!1),A!==null){let Q=A.camera;Q.fov=A.fov,Q.zoom=A.zoom,Q.updateProjectionMatrix(),A=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,n.isPresenting===!0&&Qe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){a=Q,n.isPresenting===!0&&Qe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Q){l=Q},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",L),s.addEventListener("inputsourceschange",W),y.xrCompatible!==!0&&await t.makeXRCompatible(),_=e.getPixelRatio(),e.getSize(d),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let De=null,ze=null,Me=null;y.depth&&(Me=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,De=y.stencil?Zi:Gi,ze=y.stencil?Ws:di);let Je={colorFormat:t.RGBA8,depthFormat:Me,scaleFactor:r};f=this.getBinding(),h=f.createProjectionLayer(Je),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),S=new Fn(h.textureWidth,h.textureHeight,{format:mi,type:Vn,depthTexture:new Xi(h.textureWidth,h.textureHeight,ze,void 0,void 0,void 0,void 0,void 0,void 0,De),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let De={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,De),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new Fn(p.framebufferWidth,p.framebufferHeight,{format:mi,type:Vn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),ge.setContext(s),ge.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function W(Q){for(let Se=0;Se<Q.removed.length;Se++){let De=Q.removed[Se],ze=b.indexOf(De);ze>=0&&(b[ze]=null,M[ze].disconnect(De))}for(let Se=0;Se<Q.added.length;Se++){let De=Q.added[Se],ze=b.indexOf(De);if(ze===-1){for(let Je=0;Je<M.length;Je++)if(Je>=b.length){b.push(De),ze=Je;break}else if(b[Je]===null){b[Je]=De,ze=Je;break}if(ze===-1)break}let Me=M[ze];Me&&Me.connect(De)}}function U(Q,Se){Se===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(Se.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let Se=Q.near,De=Q.far;m.texture!==null&&(m.depthNear>0&&(Se=m.depthNear),m.depthFar>0&&(De=m.depthFar)),N.near=I.near=E.near=Se,N.far=I.far=E.far=De,(R!==N.near||B!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),R=N.near,B=N.far),N.layers.mask=Q.layers.mask|6,E.layers.mask=N.layers.mask&-5,I.layers.mask=N.layers.mask&-3;let ze=Q.parent,Me=N.cameras;U(N,ze);for(let Je=0;Je<Me.length;Je++)U(Me[Je],ze);N.projectionMatrix.copy(E.projectionMatrix),N.projectionMatrixInverse.copy(E.projectionMatrixInverse),A===null&&Q.isPerspectiveCamera&&(A={camera:Q,fov:Q.fov,zoom:Q.zoom}),K(Q,N,ze)};function K(Q,Se,De){De===null?Q.matrix.copy(Se.matrixWorld):(Q.matrix.copy(De.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(Se.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(Se.projectionMatrix),Q.projectionMatrixInverse.copy(Se.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=ka*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(h===null&&p===null))return c},this.setFoveation=function(Q){c=Q,h!==null&&(h.fixedFoveation=Q),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function(Q){return g[Q]};let ie=null;function k(Q,Se){if(u=Se.getViewerPose(l||o),x=Se,u!==null){let De=u.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let ze=!1;De.length!==N.cameras.length&&(N.cameras.length=0,ze=!0);for(let Ve=0;Ve<De.length;Ve++){let Mt=De[Ve],se=null;if(p!==null)se=p.getViewport(Mt);else{let he=f.getViewSubImage(h,Mt);se=he.viewport,Ve===0&&(e.setRenderTargetTextures(S,he.colorTexture,he.depthStencilTexture),e.setRenderTarget(S))}let G=D[Ve];G===void 0&&(G=new gn,G.layers.enable(Ve),G.viewport=new Ht,D[Ve]=G),G.matrix.fromArray(Mt.transform.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale),G.projectionMatrix.fromArray(Mt.projectionMatrix),G.projectionMatrixInverse.copy(G.projectionMatrix).invert(),G.viewport.set(se.x,se.y,se.width,se.height),Ve===0&&(N.matrix.copy(G.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),ze===!0&&N.cameras.push(G)}let Me=s.enabledFeatures;if(Me&&Me.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){f=n.getBinding();let Ve=f.getDepthInformation(De[0]);Ve&&Ve.isValid&&Ve.texture&&m.init(Ve,s.renderState)}if(Me&&Me.includes("camera-access")&&v){e.state.unbindTexture(),f=n.getBinding();for(let Ve=0;Ve<De.length;Ve++){let Mt=De[Ve].camera;if(Mt){let se=g[Mt];se||(se=new mo,g[Mt]=se);let G=f.getCameraImage(Mt);se.sourceTexture=G}}}}for(let De=0;De<M.length;De++){let ze=b[De],Me=M[De];ze!==null&&Me!==void 0&&Me.update(ze,Se,l||o)}ie&&ie(Q,Se),Se.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Se}),x=null}let ge=new Fd;ge.setAnimationLoop(k),this.setAnimationLoop=function(Q){ie=Q},this.dispose=function(){}}},Ay=new Ft,qd=new nt;qd.set(-1,0,0,0,1,0,0,0,1);function Ey(i,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Ah(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,y,T,S){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),f(m,g)):g.isMeshPhongMaterial?(r(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),h(m,g),g.isMeshPhysicalMaterial&&p(m,g,S)):g.isMeshMatcapMaterial?(r(m,g),x(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),v(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?c(m,g,y,T):g.isSpriteMaterial?l(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===bn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===bn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let y=e.get(g),T=y.envMap,S=y.envMapRotation;T&&(m.envMap.value=T,m.envMapRotation.value.setFromMatrix4(Ay.makeRotationFromEuler(S)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(qd),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function c(m,g,y,T){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*y,m.scale.value=T*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function l(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function f(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function h(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function p(m,g,y){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===bn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,g){g.matcap&&(m.matcap.value=g.matcap)}function v(m,g){let y=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Cy(i,e,t,n){let s={},r={};function o(y,T){let S=T.program;n.uniformBlockBinding(y,S,s[y.id])}function a(y,T){let S=s[y.id];S===void 0&&(x(y),S=c(y),s[y.id]=S,y.addEventListener("dispose",m));let M=T.program;n.updateUBOMapping(y,M);let b=e.render.frame;r[y.id]!==b&&(l(y),r[y.id]=b)}function c(y){let T=i.createBuffer(),S=y.__size,M=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,S,M),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function l(y){let T=s[y.id],S=y.uniforms,M=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let b=0,d=S.length;b<d;b++){let _=S[b];if(Array.isArray(_))for(let A=0,E=_.length;A<E;A++)u(_[A],b,A,M);else u(_,b,0,M)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(y,T,S,M){if(h(y,T,S,M)===!0){let b=y.__offset,d=y.value;if(Array.isArray(d)){let _=0;for(let A=0;A<d.length;A++){let E=d[A],I=v(E,!0);f(E,y.__data,_),_+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else f(d,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,y.__data)}}function f(y,T,S){typeof y=="number"||typeof y=="boolean"?T[S]=y:y.isMatrix3?(T[S]=y.elements[0],T[S+1]=y.elements[1],T[S+2]=y.elements[2],T[S+3]=0,T[S+4]=y.elements[3],T[S+5]=y.elements[4],T[S+6]=y.elements[5],T[S+7]=0,T[S+8]=y.elements[6],T[S+9]=y.elements[7],T[S+10]=y.elements[8],T[S+11]=0):ArrayBuffer.isView(y)?T.set(y.subarray(0,T.length-S),S):y.toArray(T,S)}function h(y,T,S,M){let b=y.value,d=T+"_"+S;if(Array.isArray(b)){M[d]===void 0&&(M[d]=[]);let _=M[d],A=!1;for(let E=0;E<b.length;E++)p(b[E],_,E)===!0&&(A=!0);return A}return p(b,M,d)}function p(y,T,S){if(T[S]===void 0)return typeof y=="number"||typeof y=="boolean"?T[S]=y:ArrayBuffer.isView(y)?T[S]=y.slice():T[S]=y.clone(),!0;{let M=T[S];if(typeof y=="number"||typeof y=="boolean"){if(M!==y)return T[S]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(M.equals(y)===!1)return M.copy(y),!0}}return!1}function x(y){let T=y.uniforms,S=0,M=16;for(let d=0,_=T.length;d<_;d++){let A=Array.isArray(T[d])?T[d]:[T[d]];for(let E=0,I=A.length;E<I;E++){let D=A[E],N=Array.isArray(D.value)?D.value:[D.value],R=Array.isArray(T[d])||Array.isArray(D.value),B=S;for(let L=0,W=N.length;L<W;L++){let U=N[L],K=v(U,R),ie=S%M,k=ie%K.boundary,ge=ie+k;S+=k,ge!==0&&M-ge<K.storage&&(S+=M-ge),L===0&&(B=S),S+=K.storage}let F=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new F((S-B)/Float32Array.BYTES_PER_ELEMENT),D.__offset=B}}let b=S%M;return b>0&&(S+=M-b),y.__size=S,y.__cache={},this}function v(y,T){let S={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(S.boundary=4,S.storage=4):y.isVector2?(S.boundary=8,S.storage=8):y.isVector3||y.isColor?(S.boundary=16,S.storage=12):y.isVector4?(S.boundary=16,S.storage=16):y.isMatrix3?(S.boundary=16,S.storage=48):y.isMatrix4?(S.boundary=16,S.storage=64):y.isTexture?Qe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(S.boundary=16,S.storage=y.byteLength):Qe("WebGLRenderer: Unsupported uniform value type.",y),T===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function m(y){let T=y.target;T.removeEventListener("dispose",m),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function g(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:a,dispose:g}}var Ry=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ai=null;function Iy(){return Ai===null&&(Ai=new Us(Ry,16,16,_s,pi),Ai.name="DFG_LUT",Ai.minFilter=Mn,Ai.magFilter=Mn,Ai.wrapS=vi,Ai.wrapT=vi,Ai.generateMipmaps=!1,Ai.needsUpdate=!0),Ai}var $l=class{constructor(e={}){let{canvas:t=od(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:p=Vn}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=o;let v=p,m=new Set([gl,ml,pl]),g=new Set([Vn,di,Gr,Ws,fl,dl]),y=new Uint32Array(4),T=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]},M=null,b=null,d=[],_=[],A=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ti,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,I=!1,D=null,N=null,R=null,B=null;this._outputColorSpace=Jt;let F=0,L=0,W=null,U=-1,K=null,ie=new Ht,k=new Ht,ge=null,Q=new et(0),Se=0,De=t.width,ze=t.height,Me=1,Je=null,Ut=null,Ve=new Ht(0,0,De,ze),Mt=new Ht(0,0,De,ze),se=!1,G=new fs,he=new Wa,xe=!1,$e=!1,de=new Ft,Xe=new q,St=new Ht,mt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Wt=!1;function In(){return W===null?Me:1}let X=n;function fn(C,V){return t.getContext(C,V)}let zt,Rt,be,Zt,Ge,je,P,w,H,te,ne,fe,ue,ee,re,ye,O,ae,oe,Ae,ve,Te,He;try{let C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",qe,!1),t.addEventListener("webglcontextrestored",at,!1),t.addEventListener("webglcontextcreationerror",Ie,!1),X===null){let V="webgl2";if(X=fn(V,C),X===null)throw fn(V)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ut()}catch(C){throw t.removeEventListener("webglcontextlost",qe,!1),t.removeEventListener("webglcontextrestored",at,!1),t.removeEventListener("webglcontextcreationerror",Ie,!1),tt("WebGLRenderer: "+C.message),C}function ut(){zt=new Gx(X),zt.init(),ve=new Sy(X,zt),Rt=new Ix(X,zt,e,ve),be=new My(X,zt),Rt.reversedDepthBuffer&&h&&be.buffers.depth.setReversed(!0),N=X.createFramebuffer(),R=X.createFramebuffer(),B=X.createFramebuffer(),Zt=new Wx(X),Ge=new ay,je=new by(X,zt,be,Ge,Rt,ve,Zt),P=new kx(E),w=new qm(X),Te=new Cx(X,w),H=new Vx(X,w,Zt,Te),te=new qx(X,H,w,Te,Zt),ae=new Xx(X,Rt,je),re=new Px(Ge),ne=new oy(E,P,zt,Rt,Te,re),fe=new Ey(E,Ge),ue=new cy,ee=new my(zt),O=new Ex(E,P,be,te,x,c),ye=new vy(E,te,Rt),He=new Cy(X,Zt,Rt,be),oe=new Rx(X,zt,Zt),Ae=new Hx(X,zt,Zt),Zt.programs=ne.programs,E.capabilities=Rt,E.extensions=zt,E.properties=Ge,E.renderLists=ue,E.shadowMap=ye,E.state=be,E.info=Zt}v!==Vn&&(A=new Zx(v,t.width,t.height,a,s,r));let pe=new Wh(E,X);this.xr=pe,this.getContext=function(){return X},this.getContextAttributes=function(){return X.getContextAttributes()},this.forceContextLoss=function(){let C=zt.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=zt.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return Me},this.setPixelRatio=function(C){C!==void 0&&(Me=C,this.setSize(De,ze,!1))},this.getSize=function(C){return C.set(De,ze)},this.setSize=function(C,V,j=!0){if(pe.isPresenting){Qe("WebGLRenderer: Can't change size while VR device is presenting.");return}De=C,ze=V,t.width=Math.floor(C*Me),t.height=Math.floor(V*Me),j===!0&&(t.style.width=C+"px",t.style.height=V+"px"),A!==null&&A.setSize(t.width,t.height),this.setViewport(0,0,C,V)},this.getDrawingBufferSize=function(C){return C.set(De*Me,ze*Me).floor()},this.setDrawingBufferSize=function(C,V,j){De=C,ze=V,Me=j,t.width=Math.floor(C*j),t.height=Math.floor(V*j),this.setViewport(0,0,C,V)},this.setEffects=function(C){if(v===Vn){tt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let V=0;V<C.length;V++)if(C[V].isOutputPass===!0){Qe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(ie)},this.getViewport=function(C){return C.copy(Ve)},this.setViewport=function(C,V,j,Z){C.isVector4?Ve.set(C.x,C.y,C.z,C.w):Ve.set(C,V,j,Z),be.viewport(ie.copy(Ve).multiplyScalar(In()).round())},this.getScissor=function(C){return C.copy(Mt)},this.setScissor=function(C,V,j,Z){C.isVector4?Mt.set(C.x,C.y,C.z,C.w):Mt.set(C,V,j,Z),be.scissor(k.copy(Mt).multiplyScalar(In()).round())},this.getScissorTest=function(){return se},this.setScissorTest=function(C){be.setScissorTest(se=C)},this.setOpaqueSort=function(C){Je=C},this.setTransparentSort=function(C){Ut=C},this.getClearColor=function(C){return C.copy(O.getClearColor())},this.setClearColor=function(){O.setClearColor(...arguments)},this.getClearAlpha=function(){return O.getClearAlpha()},this.setClearAlpha=function(){O.setClearAlpha(...arguments)},this.clear=function(C=!0,V=!0,j=!0){let Z=0;if(C){let J=!1;if(W!==null){let Ce=W.texture.format;J=m.has(Ce)}if(J){let Ce=W.texture.type,Ne=g.has(Ce),Ee=O.getClearColor(),Le=O.getClearAlpha(),Be=Ee.r,rt=Ee.g,xt=Ee.b;Ne?(y[0]=Be,y[1]=rt,y[2]=xt,y[3]=Le,X.clearBufferuiv(X.COLOR,0,y)):(T[0]=Be,T[1]=rt,T[2]=xt,T[3]=Le,X.clearBufferiv(X.COLOR,0,T))}else Z|=X.COLOR_BUFFER_BIT}V&&(Z|=X.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&(Z|=X.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z!==0&&X.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),D=C},this.dispose=function(){t.removeEventListener("webglcontextlost",qe,!1),t.removeEventListener("webglcontextrestored",at,!1),t.removeEventListener("webglcontextcreationerror",Ie,!1),O.dispose(),ue.dispose(),ee.dispose(),je.dispose(),Ge.dispose(),P.dispose(),te.dispose(),H.dispose(),Te.dispose(),He.dispose(),ne.dispose(),pe.dispose(),pe.removeEventListener("sessionstart",nu),pe.removeEventListener("sessionend",iu),ws.stop()};function qe(C){C.preventDefault(),wh("WebGLRenderer: Context Lost."),I=!0}function at(){wh("WebGLRenderer: Context Restored."),I=!1;let C=Zt.autoReset,V=ye.enabled,j=ye.autoUpdate,Z=ye.needsUpdate,J=ye.type;ut(),Zt.autoReset=C,ye.enabled=V,ye.autoUpdate=j,ye.needsUpdate=Z,ye.type=J}function Ie(C){tt("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Nt(C){let V=C.target;V.removeEventListener("dispose",Nt),dn(V)}function dn(C){ji(C),Ge.remove(C)}function ji(C){let V=Ge.get(C).programs;V!==void 0&&(V.forEach(function(j){ne.releaseProgram(j)}),C.isShaderMaterial&&ne.releaseShaderCache(C))}this.renderBufferDirect=function(C,V,j,Z,J,Ce){V===null&&(V=mt);let Ne=J.isMesh&&J.matrixWorld.determinantAffine()<0,Ee=Ep(C,V,j,Z,J);be.setMaterial(Z,Ne);let Le=j.index,Be=1;if(Z.wireframe===!0){if(Le=H.getWireframeAttribute(j),Le===void 0)return;Be=2}let rt=j.drawRange,xt=j.attributes.position,Ue=rt.start*Be,yt=(rt.start+rt.count)*Be;Ce!==null&&(Ue=Math.max(Ue,Ce.start*Be),yt=Math.min(yt,(Ce.start+Ce.count)*Be)),Le!==null?(Ue=Math.max(Ue,0),yt=Math.min(yt,Le.count)):xt!=null&&(Ue=Math.max(Ue,0),yt=Math.min(yt,xt.count));let Qt=yt-Ue;if(Qt<0||Qt===1/0)return;Te.setup(J,Z,Ee,j,Le);let Gt,Bt=oe;if(Le!==null&&(Gt=w.get(Le),Bt=Ae,Bt.setIndex(Gt)),J.isMesh)Z.wireframe===!0?(be.setLineWidth(Z.wireframeLinewidth*In()),Bt.setMode(X.LINES)):Bt.setMode(X.TRIANGLES);else if(J.isLine){let Sn=Z.linewidth;Sn===void 0&&(Sn=1),be.setLineWidth(Sn*In()),J.isLineSegments?Bt.setMode(X.LINES):J.isLineLoop?Bt.setMode(X.LINE_LOOP):Bt.setMode(X.LINE_STRIP)}else J.isPoints?Bt.setMode(X.POINTS):J.isSprite&&Bt.setMode(X.TRIANGLES);if(J.isBatchedMesh)if(zt.get("WEBGL_multi_draw"))Bt.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let Sn=J._multiDrawStarts,Fe=J._multiDrawCounts,Pn=J._multiDrawCount,It=Le?w.get(Le).bytesPerElement:1,Ts=Ge.get(Z).currentProgram.getUniforms();for(let wn=0;wn<Pn;wn++)Ts.setValue(X,"_gl_DrawID",wn),Bt.render(Sn[wn]/It,Fe[wn])}else if(J.isInstancedMesh)Bt.renderInstances(Ue,Qt,J.count);else if(j.isInstancedBufferGeometry){let Sn=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Fe=Math.min(j.instanceCount,Sn);Bt.renderInstances(Ue,Qt,Fe)}else Bt.render(Ue,Qt)};function tu(C,V,j,Z){D!==null&&C.isNodeMaterial&&D.setObject(Z,C),xe===!0&&re.setState(C,j,!1),C.transparent===!0&&C.side===sn&&C.forceSinglePass===!1?(C.side=bn,C.needsUpdate=!0,Zr(C,V,Z),C.side=ys,C.needsUpdate=!0,Zr(C,V,Z),C.side=sn):Zr(C,V,Z)}this.compile=function(C,V,j=null){j===null&&(j=C),D!==null&&D.renderStart(C,V,j),b=ee.get(j),b.init(V),_.push(b),j.traverseVisible(function(J){J.isLight&&J.layers.test(V.layers)&&(b.pushLight(J),J.castShadow&&b.pushShadow(J))}),C!==j&&C.traverseVisible(function(J){J.isLight&&J.layers.test(V.layers)&&(b.pushLight(J),J.castShadow&&b.pushShadow(J))}),b.setupLights(),D!==null&&D.updateLights(b.state.lightsArray),$e=this.localClippingEnabled,xe=re.init(this.clippingPlanes,$e),xe===!0&&re.setGlobalState(this.clippingPlanes,V),D!==null&&ye.render(b.state.shadowsArray,j,V);let Z=new Set;return C.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let Ce=J.material;if(Ce)if(Array.isArray(Ce))for(let Ne=0;Ne<Ce.length;Ne++){let Ee=Ce[Ne];tu(Ee,j,V,J),Z.add(Ee)}else tu(Ce,j,V,J),Z.add(Ce)}),b=_.pop(),D!==null&&D.renderEnd(),Z},this.compileAsync=function(C,V,j=null){let Z=this.compile(C,V,j);return new Promise(J=>{function Ce(){if(Z.forEach(function(Ne){let Le=Ge.get(Ne).currentProgram;(Le===void 0||Le.isReady())&&Z.delete(Ne)}),Z.size===0){J(C);return}setTimeout(Ce,10)}zt.get("KHR_parallel_shader_compile")!==null?Ce():setTimeout(Ce,10)})};let fc=null;function Tp(C){fc&&fc(C)}function nu(){ws.stop()}function iu(){ws.start()}let ws=new Fd;ws.setAnimationLoop(Tp),typeof self<"u"&&ws.setContext(self),this.setAnimationLoop=function(C){fc=C,pe.setAnimationLoop(C),C===null?ws.stop():ws.start()},pe.addEventListener("sessionstart",nu),pe.addEventListener("sessionend",iu),this.render=function(C,V){if(V!==void 0&&V.isCamera!==!0){tt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;D!==null&&D.renderStart(C,V);let j=pe.enabled===!0&&pe.isPresenting===!0,Z=A!==null&&(W===null||j)&&A.begin(E,W);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),pe.enabled===!0&&pe.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(pe.cameraAutoUpdate===!0&&pe.updateCamera(V),V=pe.getCamera()),C.isScene===!0&&C.onBeforeRender(E,C,V,W),b=ee.get(C,_.length),b.init(V),b.state.textureUnits=je.getTextureUnits(),_.push(b),de.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),V.isArrayCamera?he.setFromArrayCamera(V):G.setFromProjectionMatrix(de,ti,V.reversedDepth),$e=this.localClippingEnabled,xe=re.init(this.clippingPlanes,$e),M=ue.get(C,d.length),M.init(),d.push(M),this.info.render.frame++,pe.enabled===!0&&pe.isPresenting===!0){let Ne=E.xr.getDepthSensingMesh();Ne!==null&&dc(Ne,V,-1/0,E.sortObjects)}dc(C,V,0,E.sortObjects),M.finish(),D!==null&&D.updateLights(b.state.lightsArray),E.sortObjects===!0&&M.sort(Je,Ut),Wt=pe.enabled===!1||pe.isPresenting===!1||pe.hasDepthSensing()===!1,Wt&&O.addToRenderList(M,C),this.info.autoReset===!0&&this.info.reset(),xe===!0&&re.beginShadows();let J=b.state.shadowsArray;if(ye.render(J,C,V),xe===!0&&re.endShadows(),(Z&&A.hasRenderPass())===!1){let Ne=M.opaque,Ee=M.transmissive;if(b.setupLights(),V.isArrayCamera){let Le=V.cameras;if(Ee.length>0)for(let Be=0,rt=Le.length;Be<rt;Be++){let xt=Le[Be];ru(Ne,Ee,C,xt)}Wt&&O.render(C);for(let Be=0,rt=Le.length;Be<rt;Be++){let xt=Le[Be];su(M,C,xt,xt.viewport)}}else Ee.length>0&&ru(Ne,Ee,C,V),Wt&&O.render(C),su(M,C,V)}W!==null&&L===0&&(je.updateMultisampleRenderTarget(W),je.updateRenderTargetMipmap(W)),Z&&A.end(E),C.isScene===!0&&C.onAfterRender(E,C,V),Te.resetDefaultState(),U=-1,K=null,_.pop(),_.length>0?(b=_[_.length-1],je.setTextureUnits(b.state.textureUnits),xe===!0&&re.setGlobalState(E.clippingPlanes,b.state.camera)):b=null,d.pop(),d.length>0?M=d[d.length-1]:M=null,D!==null&&D.renderEnd()};function dc(C,V,j,Z){if(C.visible===!1)return;if(C.layers.test(V.layers)){if(C.isGroup)j=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(V);else if(C.isLight)b.pushLight(C),C.castShadow&&b.pushShadow(C);else if(C.isSprite){let Ne=V.isArrayCamera?he:G;if(!C.frustumCulled||C.intersectsFrustum(Ne)){Z&&St.setFromMatrixPosition(C.matrixWorld).applyMatrix4(de);let Ee=te.update(C),Le=C.material;Le.visible&&M.push(C,Ee,Le,j,St.z,null,V)}}else if(C.isMesh||C.isLine||C.isPoints){let Ne=V.isArrayCamera?he:G;if(!C.frustumCulled||C.intersectsFrustum(Ne)){let Ee=te.update(C),Le=C.material;if(Z&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),St.copy(C.boundingSphere.center)):(Ee.boundingSphere===null&&Ee.computeBoundingSphere(),St.copy(Ee.boundingSphere.center)),St.applyMatrix4(C.matrixWorld).applyMatrix4(de)),Array.isArray(Le)){let Be=Ee.groups;for(let rt=0,xt=Be.length;rt<xt;rt++){let Ue=Be[rt],yt=Le[Ue.materialIndex];yt&&yt.visible&&M.push(C,Ee,yt,j,St.z,Ue,V)}}else Le.visible&&M.push(C,Ee,Le,j,St.z,null,V)}}}let Ce=C.children;for(let Ne=0,Ee=Ce.length;Ne<Ee;Ne++)dc(Ce[Ne],V,j,Z)}function su(C,V,j,Z){let{opaque:J,transmissive:Ce,transparent:Ne}=C;b.setupLightsView(j),xe===!0&&re.setGlobalState(E.clippingPlanes,j),Z&&be.viewport(ie.copy(Z)),J.length>0&&Zo(J,V,j),Ce.length>0&&Zo(Ce,V,j),Ne.length>0&&Zo(Ne,V,j),be.buffers.depth.setTest(!0),be.buffers.depth.setMask(!0),be.buffers.color.setMask(!0),be.setPolygonOffset(!1)}function ru(C,V,j,Z){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[Z.id]===void 0){let Ue=zt.has("EXT_color_buffer_half_float")||zt.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[Z.id]=new Fn(1,1,{generateMipmaps:!0,type:Ue?pi:Vn,minFilter:Yi,samples:Math.max(4,Rt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:_t.workingColorSpace})}let Ce=b.state.transmissionRenderTarget[Z.id],Ne=Z.viewport||ie;Ce.setSize(Ne.z*E.transmissionResolutionScale,Ne.w*E.transmissionResolutionScale);let Ee=E.getRenderTarget(),Le=E.getActiveCubeFace(),Be=E.getActiveMipmapLevel();E.setRenderTarget(Ce),E.getClearColor(Q),Se=E.getClearAlpha(),Se<1&&E.setClearColor(16777215,.5),E.clear(),Wt&&O.render(j);let rt=E.toneMapping;E.toneMapping=Ti;let xt=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),b.setupLightsView(Z),xe===!0&&re.setGlobalState(E.clippingPlanes,Z),Zo(C,j,Z),je.updateMultisampleRenderTarget(Ce),je.updateRenderTargetMipmap(Ce),zt.has("WEBGL_multisampled_render_to_texture")===!1){let Ue=!1;for(let yt=0,Qt=V.length;yt<Qt;yt++){let Gt=V[yt],{object:Bt,geometry:Sn,material:Fe,group:Pn}=Gt;if(Fe.side===sn&&Bt.layers.test(Z.layers)){let It=Fe.side;Fe.side=bn,Fe.needsUpdate=!0,ou(Bt,j,Z,Sn,Fe,Pn),Fe.side=It,Fe.needsUpdate=!0,Ue=!0}}Ue===!0&&(je.updateMultisampleRenderTarget(Ce),je.updateRenderTargetMipmap(Ce))}E.setRenderTarget(Ee,Le,Be),E.setClearColor(Q,Se),xt!==void 0&&(Z.viewport=xt),E.toneMapping=rt}function Zo(C,V,j){let Z=V.isScene===!0?V.overrideMaterial:null;for(let J=0,Ce=C.length;J<Ce;J++){let Ne=C[J],{object:Ee,geometry:Le,group:Be}=Ne,rt=Ne.material;rt.allowOverride===!0&&Z!==null&&(rt=Z),Ee.layers.test(j.layers)&&ou(Ee,V,j,Le,rt,Be)}}function ou(C,V,j,Z,J,Ce){D!==null&&J.isNodeMaterial&&D.setObject(C,J),C.onBeforeRender(E,V,j,Z,J,Ce),C.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),J.onBeforeRender(E,V,j,Z,C,Ce),J.transparent===!0&&J.side===sn&&J.forceSinglePass===!1?(J.side=bn,J.needsUpdate=!0,E.renderBufferDirect(j,V,Z,J,C,Ce),J.side=ys,J.needsUpdate=!0,E.renderBufferDirect(j,V,Z,J,C,Ce),J.side=sn):E.renderBufferDirect(j,V,Z,J,C,Ce),C.onAfterRender(E,V,j,Z,J,Ce)}function au(C){let V=0;for(let j of C)j.texture!==null&&V++;return V}function Zr(C,V,j){V.isScene!==!0&&(V=mt);let Z=Ge.get(C),J=b.state.lights,Ce=b.state.shadowsArray,Ne=J.state.version,Ee=ne.getParameters(C,J.state,Ce,V,j,b.state.lightProbeGridArray),Le=ne.getProgramCacheKey(Ee),Be=Z.programs;Z.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?V.environment:null,Z.fog=V.fog;let rt=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;Z.envMap=P.get(C.envMap||Z.environment,rt),Z.envMapRotation=Z.environment!==null&&C.envMap===null?V.environmentRotation:C.envMapRotation,Be===void 0&&(C.addEventListener("dispose",Nt),Be=new Map,Z.programs=Be,Z.programVariants=new Map);let xt=Be.get(Le);if(xt!==void 0){if(Z.currentProgram===xt&&Z.lightsStateVersion===Ne)return cu(C,Ee),xt}else Ee.uniforms=ne.getUniforms(C),D!==null&&C.isNodeMaterial&&D.build(C,j,Ee),C.onBeforeCompile(Ee,E),xt=ne.acquireProgram(Ee,Le),Be.set(Le,xt),Z.uniforms=Ee.uniforms;let Ue=Z.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Ue.clippingPlanes=re.uniform),cu(C,Ee),Z.needsLights=Rp(C),Z.lightsStateVersion=Ne,Z.needsLights&&(Ue.ambientLightColor.value=J.state.ambient,Ue.lightProbe.value=J.state.probe,Ue.sunLights.value=J.state.sun,Ue.sunLightShadows.value=J.state.sunShadow,Ue.directionalLights.value=J.state.directional,Ue.directionalLightShadows.value=J.state.directionalShadow,Ue.spotLights.value=J.state.spot,Ue.spotLightShadows.value=J.state.spotShadow,Ue.rectAreaLights.value=J.state.rectArea,Ue.ltc_1.value=J.state.rectAreaLTC1,Ue.ltc_2.value=J.state.rectAreaLTC2,Ue.pointLights.value=J.state.point,Ue.pointLightShadows.value=J.state.pointShadow,Ue.hemisphereLights.value=J.state.hemi,Ue.sunShadowMatrix.value=J.state.sunShadowMatrix,Ue.sunShadowCascade.value=J.state.sunShadowCascade,Ue.directionalShadowMatrix.value=J.state.directionalShadowMatrix,Ue.spotLightMatrix.value=J.state.spotLightMatrix,Ue.spotLightMap.value=J.state.spotLightMap,Ue.pointShadowMatrix.value=J.state.pointShadowMatrix),Z.numLightProbeGrids=au(b.state.lightProbeGridArray),Z.currentProgram=xt,Z.uniformsList=null,xt}function Ap(C,V,j,Z,J){let Ce=Ge.get(C),Ne=Ce.currentProgram.id+","+Z+","+J,Ee=Ce.programVariants.get(Ne);return Ee===void 0?(Ee=Zr(C,V,j),Ce.programVariants.set(Ne,Ee)):(Ce.currentProgram=Ee,Ce.uniformsList=null,Ce.outputColorSpace=Z,Ce.toneMapping=J),Ee}function lu(C){if(C.uniformsList===null){let V=C.currentProgram.getUniforms();C.uniformsList=Hr.seqWithValue(V.seq,C.uniforms)}return C.uniformsList}function cu(C,V){let j=Ge.get(C);j.outputColorSpace=V.outputColorSpace,j.batching=V.batching,j.batchingColor=V.batchingColor,j.instancing=V.instancing,j.instancingColor=V.instancingColor,j.instancingMorph=V.instancingMorph,j.skinning=V.skinning,j.morphTargets=V.morphTargets,j.morphNormals=V.morphNormals,j.morphColors=V.morphColors,j.morphTargetsCount=V.morphTargetsCount,j.numClippingPlanes=V.numClippingPlanes,j.numIntersection=V.numClipIntersection,j.vertexAlphas=V.vertexAlphas,j.vertexTangents=V.vertexTangents,j.toneMapping=V.toneMapping}function Ep(C,V,j,Z,J){V.isScene!==!0&&(V=mt),je.resetTextureUnits();let Ce=V.fog,Ne=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?V.environment:null,Ee=W===null?E.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:_t.workingColorSpace,Le=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap,Be=P.get(Z.envMap||Ne,Le),rt=Z.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,xt=!!j.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Ue=!!j.morphAttributes.position,yt=!!j.morphAttributes.normal,Qt=!!j.morphAttributes.color,Gt=Ti;Z.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(Gt=E.toneMapping);let Bt=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,Sn=Bt!==void 0?Bt.length:0,Fe=Ge.get(Z),Pn=b.state.lights;if(xe===!0&&($e===!0||C!==K)){let Xt=C===K&&Z.id===U;re.setState(Z,C,Xt)}let It=!1,Ts=!1;Z.version===Fe.__version?Fe.needsLights&&Fe.lightsStateVersion!==Pn.state.version||J.isBatchedMesh&&Fe.batching===!1||!J.isBatchedMesh&&Fe.batching===!0||J.isBatchedMesh&&Fe.batchingColor===!0&&J._colorsTexture===null||J.isBatchedMesh&&Fe.batchingColor===!1&&J._colorsTexture!==null||J.isInstancedMesh&&Fe.instancing===!1||!J.isInstancedMesh&&Fe.instancing===!0||J.isSkinnedMesh&&Fe.skinning===!1||!J.isSkinnedMesh&&Fe.skinning===!0||J.isInstancedMesh&&Fe.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&Fe.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&Fe.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&Fe.instancingMorph===!1&&J.morphTexture!==null||Fe.envMap!==Be||Z.fog===!0&&Fe.fog!==Ce||Fe.numClippingPlanes!==void 0&&(Fe.numClippingPlanes!==re.numPlanes||Fe.numIntersection!==re.numIntersection)||Fe.vertexAlphas!==rt||Fe.vertexTangents!==xt||Fe.morphTargets!==Ue||Fe.morphNormals!==yt||Fe.morphColors!==Qt||Fe.morphTargetsCount!==Sn||Fe.numLightProbeGrids!==au(b.state.lightProbeGridArray)?It=!0:(Fe.outputColorSpace!==Ee||Fe.toneMapping!==Gt)&&(Ts=!0):(It=!0,Fe.__version=Z.version);let wn=Fe.currentProgram;(It===!0||Ts===!0)&&(wn=Ts===!0?Ap(Z,V,J,Ee,Gt):Zr(Z,V,J),D&&Z.isNodeMaterial&&D.onUpdateProgram(Z,wn,Fe));let Jo=!1,Qi=!1,As=!1,At=wn.getUniforms(),_n=Fe.uniforms;if(be.useProgram(wn.program)&&(Jo=!0,Qi=!0,As=!0),Z.id!==U&&(U=Z.id,Qi=!0),Jo||K!==C){be.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),At.setValue(X,"projectionMatrix",C.projectionMatrix),At.setValue(X,"viewMatrix",C.matrixWorldInverse);let pn=At.map.cameraPosition;pn!==void 0&&pn.setValue(X,Xe.setFromMatrixPosition(C.matrixWorld)),Rt.logarithmicDepthBuffer&&At.setValue(X,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&At.setValue(X,"isOrthographic",C.isOrthographicCamera===!0),K!==C&&(K=C,Qi=!0,As=!0)}if(Fe.needsLights&&(Pn.state.sunShadowMap.length>0&&At.setValue(X,"sunShadowMap",Pn.state.sunShadowMap,je),Pn.state.directionalShadowMap.length>0&&At.setValue(X,"directionalShadowMap",Pn.state.directionalShadowMap,je),Pn.state.spotShadowMap.length>0&&At.setValue(X,"spotShadowMap",Pn.state.spotShadowMap,je),Pn.state.pointShadowMap.length>0&&At.setValue(X,"pointShadowMap",Pn.state.pointShadowMap,je)),J.isSkinnedMesh){At.setOptional(X,J,"bindMatrix"),At.setOptional(X,J,"bindMatrixInverse");let Xt=J.skeleton;Xt&&(Xt.boneTexture===null&&Xt.computeBoneTexture(),At.setValue(X,"boneTexture",Xt.boneTexture,je))}J.isBatchedMesh&&(At.setOptional(X,J,"batchingTexture"),At.setValue(X,"batchingTexture",J._matricesTexture,je),At.setOptional(X,J,"batchingIdTexture"),At.setValue(X,"batchingIdTexture",J._indirectTexture,je),At.setOptional(X,J,"batchingColorTexture"),J._colorsTexture!==null&&At.setValue(X,"batchingColorTexture",J._colorsTexture,je));let li=j.morphAttributes;if((li.position!==void 0||li.normal!==void 0||li.color!==void 0)&&ae.update(J,j,wn),(Qi||Fe.receiveShadow!==J.receiveShadow)&&(Fe.receiveShadow=J.receiveShadow,At.setValue(X,"receiveShadow",J.receiveShadow)),(Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial)&&Z.envMap===null&&V.environment!==null&&(_n.envMapIntensity.value=V.environmentIntensity),_n.dfgLUT!==void 0&&(_n.dfgLUT.value=Iy()),Qi){if(At.setValue(X,"toneMappingExposure",E.toneMappingExposure),Fe.needsLights&&Cp(_n,As),Ce&&Z.fog===!0&&fe.refreshFogUniforms(_n,Ce),fe.refreshMaterialUniforms(_n,Z,Me,ze,b.state.transmissionRenderTarget[C.id]),Fe.needsLights&&Fe.numLightProbeGrids>0){let Xt=S,pn=0;for(let Di of b.state.lightProbeGridArray)Di.texture!==null&&(Xt.textures[pn]=Di.texture,Xt.min[pn]=Di.boundingBox.min,Xt.max[pn]=Di.boundingBox.max,Xt.resolution[pn]=Di.resolution,pn++);for(let Di in Xt)Xt[Di].length=pn;_n.probesSH.value=Xt.textures,_n.probesMin.value=Xt.min,_n.probesMax.value=Xt.max,_n.probesResolution.value=Xt.resolution}Hr.upload(X,lu(Fe),_n,je)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(Hr.upload(X,lu(Fe),_n,je),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&At.setValue(X,"center",J.center),At.setValue(X,"modelViewMatrix",J.modelViewMatrix),At.setValue(X,"normalMatrix",J.normalMatrix),At.setValue(X,"modelMatrix",J.matrixWorld),Z.uniformsGroups!==void 0){let Xt=Z.uniformsGroups;for(let pn=0,Di=Xt.length;pn<Di;pn++){let uu=Xt[pn];He.update(uu,wn),He.bind(uu,wn)}}return wn}function Cp(C,V){C.ambientLightColor.needsUpdate=V,C.lightProbe.needsUpdate=V,C.sunLights.needsUpdate=V,C.sunLightShadows.needsUpdate=V,C.directionalLights.needsUpdate=V,C.directionalLightShadows.needsUpdate=V,C.pointLights.needsUpdate=V,C.pointLightShadows.needsUpdate=V,C.spotLights.needsUpdate=V,C.spotLightShadows.needsUpdate=V,C.rectAreaLights.needsUpdate=V,C.hemisphereLights.needsUpdate=V}function Rp(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return W},this.setRenderTargetTextures=function(C,V,j){let Z=Ge.get(C);Z.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),Ge.get(C.texture).__webglTexture=V,Ge.get(C.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:j,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,V){let j=Ge.get(C);j.__webglFramebuffer=V,j.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(C,V=0,j=0){W=C,F=V,L=j;let Z=null,J=!1,Ce=!1;if(C){let Ee=Ge.get(C);if(Ee.__useDefaultFramebuffer!==void 0){be.bindFramebuffer(X.FRAMEBUFFER,Ee.__webglFramebuffer),ie.copy(C.viewport),k.copy(C.scissor),ge=C.scissorTest,be.viewport(ie),be.scissor(k),be.setScissorTest(ge),U=-1;return}else if(Ee.__webglFramebuffer===void 0)je.setupRenderTarget(C);else if(Ee.__hasExternalTextures)je.rebindTextures(C,Ge.get(C.texture).__webglTexture,Ge.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let rt=C.depthTexture;if(Ee.__boundDepthTexture!==rt){if(rt!==null&&Ge.has(rt)&&(C.width!==rt.image.width||C.height!==rt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");je.setupDepthRenderbuffer(C)}}let Le=C.texture;(Le.isData3DTexture||Le.isDataArrayTexture||Le.isCompressedArrayTexture)&&(Ce=!0);let Be=Ge.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Be[V])?Z=Be[V][j]:Z=Be[V],J=!0):C.samples>0&&je.useMultisampledRTT(C)===!1?Z=Ge.get(C).__webglMultisampledFramebuffer:Array.isArray(Be)?Z=Be[j]:Z=Be,ie.copy(C.viewport),k.copy(C.scissor),ge=C.scissorTest}else ie.copy(Ve).multiplyScalar(Me).floor(),k.copy(Mt).multiplyScalar(Me).floor(),ge=se;if(j!==0&&(Z=N),be.bindFramebuffer(X.FRAMEBUFFER,Z)&&be.drawBuffers(C,Z),be.viewport(ie),be.scissor(k),be.setScissorTest(ge),J){let Ee=Ge.get(C.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_CUBE_MAP_POSITIVE_X+V,Ee.__webglTexture,j)}else if(Ce){let Ee=V;for(let Le=0;Le<C.textures.length;Le++){let Be=Ge.get(C.textures[Le]);X.framebufferTextureLayer(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0+Le,Be.__webglTexture,j,Ee)}}else if(C!==null&&j!==0){let Ee=Ge.get(C.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,Ee.__webglTexture,j)}U=-1};function hu(C){let V=Ge.get(C);return(V.__readFormat!==C.format||V.__readType!==C.type)&&(V.__readFormat=C.format,V.__readType=C.type,V.__formatReadable=Rt.textureFormatReadable(C.format),V.__typeReadable=Rt.textureTypeReadable(C.type)),V}this.readRenderTargetPixels=function(C,V,j,Z,J,Ce,Ne,Ee=0){if(!(C&&C.isWebGLRenderTarget)){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Le=Ge.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ne!==void 0&&(Le=Le[Ne],Array.isArray(Le)&&(Le=Le[0])),Le){be.bindFramebuffer(X.FRAMEBUFFER,Le);try{let Be=C.textures[Ee],rt=Be.format,xt=Be.type;C.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+Ee);let Ue=hu(Be);if(Ue.__formatReadable===!1){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ue.__typeReadable===!1){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=C.width-Z&&j>=0&&j<=C.height-J&&X.readPixels(V,j,Z,J,ve.convert(rt),ve.convert(xt),Ce)}finally{let Be=W!==null?Ge.get(W).__webglFramebuffer:null;be.bindFramebuffer(X.FRAMEBUFFER,Be)}}},this.readRenderTargetPixelsAsync=async function(C,V,j,Z,J,Ce,Ne,Ee=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Le=Ge.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ne!==void 0&&(Le=Le[Ne],Array.isArray(Le)&&(Le=Le[0])),Le)if(V>=0&&V<=C.width-Z&&j>=0&&j<=C.height-J){be.bindFramebuffer(X.FRAMEBUFFER,Le);let Be=C.textures[Ee],rt=Be.format,xt=Be.type;C.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+Ee);let Ue=hu(Be);if(Ue.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ue.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let yt=X.createBuffer();X.bindBuffer(X.PIXEL_PACK_BUFFER,yt),X.bufferData(X.PIXEL_PACK_BUFFER,Ce.byteLength,X.STREAM_READ),X.readPixels(V,j,Z,J,ve.convert(rt),ve.convert(xt),0),X.bindBuffer(X.PIXEL_PACK_BUFFER,null);let Qt=W!==null?Ge.get(W).__webglFramebuffer:null;be.bindFramebuffer(X.FRAMEBUFFER,Qt);let Gt=X.fenceSync(X.SYNC_GPU_COMMANDS_COMPLETE,0);return X.flush(),await ld(X,Gt,4),X.bindBuffer(X.PIXEL_PACK_BUFFER,yt),X.getBufferSubData(X.PIXEL_PACK_BUFFER,0,Ce),X.bindBuffer(X.PIXEL_PACK_BUFFER,null),X.deleteBuffer(yt),X.deleteSync(Gt),Ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,V=null,j=0){let Z=Math.pow(2,-j),J=Math.floor(C.image.width*Z),Ce=Math.floor(C.image.height*Z),Ne=V!==null?V.x:0,Ee=V!==null?V.y:0;je.setTexture2D(C,0),X.copyTexSubImage2D(X.TEXTURE_2D,j,0,0,Ne,Ee,J,Ce),be.unbindTexture()},this.copyTextureToTexture=function(C,V,j=null,Z=null,J=0,Ce=0){let Ne,Ee,Le,Be,rt,xt,Ue,yt,Qt,Gt=C.isCompressedTexture?C.mipmaps[Ce]:C.image;if(j!==null)Ne=j.max.x-j.min.x,Ee=j.max.y-j.min.y,Le=j.isBox3?j.max.z-j.min.z:1,Be=j.min.x,rt=j.min.y,xt=j.isBox3?j.min.z:0;else{let At=Math.pow(2,-J);Ne=Math.floor(Gt.width*At),Ee=Math.floor(Gt.height*At),C.isDataArrayTexture?Le=Gt.depth:C.isData3DTexture?Le=Math.floor(Gt.depth*At):Le=1,Be=0,rt=0,xt=0}Z!==null?(Ue=Z.x,yt=Z.y,Qt=Z.z):(Ue=0,yt=0,Qt=0);let Bt=ve.convert(V.format),Sn=ve.convert(V.type),Fe;V.isData3DTexture?(je.setTexture3D(V,0),Fe=X.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(je.setTexture2DArray(V,0),Fe=X.TEXTURE_2D_ARRAY):(je.setTexture2D(V,0),Fe=X.TEXTURE_2D),be.activeTexture(X.TEXTURE0),be.pixelStorei(X.UNPACK_FLIP_Y_WEBGL,V.flipY),be.pixelStorei(X.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),be.pixelStorei(X.UNPACK_ALIGNMENT,V.unpackAlignment);let Pn=be.getParameter(X.UNPACK_ROW_LENGTH),It=be.getParameter(X.UNPACK_IMAGE_HEIGHT),Ts=be.getParameter(X.UNPACK_SKIP_PIXELS),wn=be.getParameter(X.UNPACK_SKIP_ROWS),Jo=be.getParameter(X.UNPACK_SKIP_IMAGES);be.pixelStorei(X.UNPACK_ROW_LENGTH,Gt.width),be.pixelStorei(X.UNPACK_IMAGE_HEIGHT,Gt.height),be.pixelStorei(X.UNPACK_SKIP_PIXELS,Be),be.pixelStorei(X.UNPACK_SKIP_ROWS,rt),be.pixelStorei(X.UNPACK_SKIP_IMAGES,xt);let Qi=C.isDataArrayTexture||C.isData3DTexture,As=V.isDataArrayTexture||V.isData3DTexture;if(C.isDepthTexture){let At=Ge.get(C),_n=Ge.get(V),li=Ge.get(At.__renderTarget),Xt=Ge.get(_n.__renderTarget);be.bindFramebuffer(X.READ_FRAMEBUFFER,li.__webglFramebuffer),be.bindFramebuffer(X.DRAW_FRAMEBUFFER,Xt.__webglFramebuffer);for(let pn=0;pn<Le;pn++)Qi&&(X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Ge.get(C).__webglTexture,J,xt+pn),X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Ge.get(V).__webglTexture,Ce,Qt+pn)),X.blitFramebuffer(Be,rt,Be+Ne,rt+Ee,Ue,yt,Ue+Ne,yt+Ee,X.DEPTH_BUFFER_BIT,X.NEAREST);be.bindFramebuffer(X.READ_FRAMEBUFFER,null),be.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else if(J!==0||C.isRenderTargetTexture||Ge.has(C)){let At=Ge.get(C),_n=Ge.get(V);be.bindFramebuffer(X.READ_FRAMEBUFFER,R),be.bindFramebuffer(X.DRAW_FRAMEBUFFER,B);for(let li=0;li<Le;li++)Qi?X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,At.__webglTexture,J,xt+li):X.framebufferTexture2D(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,At.__webglTexture,J),As?X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,_n.__webglTexture,Ce,Qt+li):X.framebufferTexture2D(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,_n.__webglTexture,Ce),J!==0?X.blitFramebuffer(Be,rt,Be+Ne,rt+Ee,Ue,yt,Ue+Ne,yt+Ee,X.COLOR_BUFFER_BIT,X.NEAREST):As?X.copyTexSubImage3D(Fe,Ce,Ue,yt,Qt+li,Be,rt,Ne,Ee):X.copyTexSubImage2D(Fe,Ce,Ue,yt,Be,rt,Ne,Ee);be.bindFramebuffer(X.READ_FRAMEBUFFER,null),be.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else As?C.isDataTexture||C.isData3DTexture?X.texSubImage3D(Fe,Ce,Ue,yt,Qt,Ne,Ee,Le,Bt,Sn,Gt.data):V.isCompressedArrayTexture?X.compressedTexSubImage3D(Fe,Ce,Ue,yt,Qt,Ne,Ee,Le,Bt,Gt.data):X.texSubImage3D(Fe,Ce,Ue,yt,Qt,Ne,Ee,Le,Bt,Sn,Gt):C.isDataTexture?X.texSubImage2D(X.TEXTURE_2D,Ce,Ue,yt,Ne,Ee,Bt,Sn,Gt.data):C.isCompressedTexture?X.compressedTexSubImage2D(X.TEXTURE_2D,Ce,Ue,yt,Gt.width,Gt.height,Bt,Gt.data):X.texSubImage2D(X.TEXTURE_2D,Ce,Ue,yt,Ne,Ee,Bt,Sn,Gt);be.pixelStorei(X.UNPACK_ROW_LENGTH,Pn),be.pixelStorei(X.UNPACK_IMAGE_HEIGHT,It),be.pixelStorei(X.UNPACK_SKIP_PIXELS,Ts),be.pixelStorei(X.UNPACK_SKIP_ROWS,wn),be.pixelStorei(X.UNPACK_SKIP_IMAGES,Jo),Ce===0&&V.generateMipmaps===!0&&V.mipmapsAutoUpdate===!0&&X.generateMipmap(Fe),be.unbindTexture()},this.initRenderTarget=function(C){Ge.get(C).__webglFramebuffer===void 0&&je.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?je.setTextureCube(C,0):C.isData3DTexture?je.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?je.setTexture2DArray(C,0):je.setTexture2D(C,0),be.unbindTexture()},this.resetState=function(){F=0,L=0,W=null,be.reset(),Te.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=_t._getDrawingBufferColorSpace(e),t.unpackColorSpace=_t._getUnpackColorSpace()}};var Fo=new q;function si(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;Fo.copy(e),Fo[n]=0,Fo.normalize();let l=.5*o/(o+a),u=1-Fo.angleTo(i)/c;return Math.sign(Fo[t])===1?u*l:a/(o+a)+l+l*(1-u)}var Oo=class i extends ni{constructor(e=1,t=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new q,l=new q,u=new q(e,t,n).divideScalar(2).subScalar(r),f=this.attributes.position.array,h=this.attributes.normal.array,p=this.attributes.uv.array,x=f.length/6,v=new q,m=.5/o;for(let g=0,y=0;g<f.length;g+=3,y+=2)switch(c.fromArray(f,g),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),f[g+0]=u.x*Math.sign(c.x)+l.x*r,f[g+1]=u.y*Math.sign(c.y)+l.y*r,f[g+2]=u.z*Math.sign(c.z)+l.z*r,h[g+0]=l.x,h[g+1]=l.y,h[g+2]=l.z,Math.floor(g/x)){case 0:v.set(1,0,0),p[y+0]=si(v,l,"z","y",r,n),p[y+1]=1-si(v,l,"y","z",r,t);break;case 1:v.set(-1,0,0),p[y+0]=1-si(v,l,"z","y",r,n),p[y+1]=1-si(v,l,"y","z",r,t);break;case 2:v.set(0,1,0),p[y+0]=1-si(v,l,"x","z",r,e),p[y+1]=si(v,l,"z","x",r,n);break;case 3:v.set(0,-1,0),p[y+0]=1-si(v,l,"x","z",r,e),p[y+1]=1-si(v,l,"z","x",r,n);break;case 4:v.set(0,0,1),p[y+0]=1-si(v,l,"x","y",r,e),p[y+1]=1-si(v,l,"y","x",r,t);break;case 5:v.set(0,0,-1),p[y+0]=si(v,l,"x","y",r,e),p[y+1]=1-si(v,l,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};function Yd(i,e){let t=o=>{let a=i.load(o+".webp");return a.wrapS=a.wrapT=us,a.anisotropy=2,a},n=t("stone"),s=t("metal");function r(o,a="station"){o.customProgramCacheKey=()=>"alpine16-"+a,o.onBeforeCompile=c=>{c.uniforms.powderTex={value:e},c.uniforms.rockTex={value:n},c.uniforms.paintTex={value:s},c.vertexShader=`varying vec3 slopeP; varying vec3 slopeN;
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
    #endif`))}}return{metal:s,coat:r,dispose(){e.dispose(),s.dispose(),n.dispose()}}}function Zd(i,e,t){i.customProgramCacheKey=()=>"whiteout-hardware16",i.onBeforeCompile=n=>{n.uniforms.weather={value:e},n.uniforms.snowWrap=t,n.vertexShader=`varying vec3 vLocal; varying vec3 vPartN;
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
   #include <opaque_fragment>`)}}function Jd(i,e,t){let n=[],s=[],r=[];for(let l=0;l<4;l++){let u=l*Math.PI/2,f=Math.cos(u),h=Math.sin(u),p=l%2?200:88,x=l%2?88:200,v=2*(p+89),m=Math.ceil(v/2.55),g=n.length/3,y=e*137+l*57;for(let T=0;T<=m;T++){let S=(T/m-.5)*v;for(let M=0;M<=12;M++){let b=M/12,d=S+y+3*b,_=Math.sin(1.81*d+b*17)+1.85*Math.sin(.68*d+b*7)+3.9*Math.cos(.29*d+b*5),A=52+17*Math.sin(.034*d+5)+13*Math.cos(.086*d)+7*Math.sin(.18*d),E=Math.sin(.08*d)*3.5+1.7*Math.sin(.29*d),I=x+7+b*53+E+b*(3*Math.cos(d*.1)+1.18*Math.sin(d*.27)),N=-6+Math.min(1,(v*.5-Math.abs(S))/33)*(Math.pow(b,1.27)*(A+7)+_*(.14+.76*b)+3.8*Math.sin(b*9+d*.11)*b);n.push(S*f+I*h,N,I*f-S*h),r.push(.33,.36,.405);let R=g+T*13+M;T&&M&&s.push(R-14,R-13,R,R-14,R,R-1)}}}let o=new Ot;o.setAttribute("position",new ot(n,3)),o.setAttribute("color",new ot(r,3)),o.setIndex(s),o.computeVertexNormals();let a=new Zn({vertexColors:!0,side:sn});t(a,"horizon");let c=new Ct(o,a);c.receiveShadow=!0,i.add(c)}function Kd(i,e,t,n){let s=[],r=[],o=[],a=[],c=113,l=()=>(c=Math.imul(1664525,c)+1013904223>>>0)/4294967296;function u(h,p,x,v,m=!1){let g=l()*3.14159,y=v*(.195+.055*l()),T=p-.18,S=l()>.47?.5:0,M=(.77+l()*.21)*(t===1?.69:.98),b=m?2:3;for(let d=0;d<b;d++){let _=g+d*Math.PI/b,A=y*Math.cos(_),E=y*Math.sin(_),I=s.length/3;s.push(h-A,T,x-E,h+A,T,x+E,h+A,T+v,x+E,h-A,T+v,x-E);let D=S+.004,N=S+.496;r.push(D,0,N,0,N,1,D,1);for(let R of[.56,.56,1.23,1.23])o.push(.87*R*M,.96*R*M,1.1*R*M);a.push(I,I+1,I+2,I,I+2,I+3)}}function f(){let h=new Ot;h.setAttribute("position",new ot(s,3)),h.setAttribute("uv",new ot(r,2)),h.setAttribute("color",new ot(o,3)),h.setIndex(a);let p=e.load("fir.webp",()=>{x.visible=!0,n()});p.colorSpace=Jt;let x=new Ct(h,new Yt({map:p,alphaTest:.4,side:sn,vertexColors:!0,alphaToCoverage:!0}));x.castShadow=!0,x.visible=!!p.image,i.add(x)}return{pine:u,finish:f}}function $d(i,e,t){let{box:n,bar:s,cyl:r,edge:o,group:a,batch:c,coat:l,light:u}=t,f=1280129,h=8650723,p=16754743,x=14740982,v=4543333,m=1517109,g=e.huts.map(S=>{let{x:M,z:b,w:d,d:_}=S,A=a(i,M,0,b),E=a(A),I=a(A),D=a(A),N=[10006201,6521235,7753789][e.map];for(let R of S.parts){let B=R.k==="partition"?v:R.k==="roof"?m:N;n(E,B,R.x-M,(R.base+R.h)/2,R.z-b,2*R.w,R.h-R.base,2*R.d)}n(E,x,0,4.61,0,d*2+.53,.15,_*2+.54),n(E,3689306,0,.018,0,2*d-.6,.04,2*_-.6);for(let R=-Math.floor(d)+1;R<d-.6;R++)n(E,2701126,R,.042,0,.035,.012,2*_-.86);for(let R of[-1,1]){let B=a(E,0,0,R*(_-.22));R<0&&(B.rotation.y=Math.PI),n(B,f,0,3.53,0,d*2+.02,.91,.48),n(B,m,0,4.07,0,2*d+.16,.19,.64),n(B,m,0,3.59,.28,2.06,.91,.11);for(let L of[-1,1]){s(B,x,[L*.63,3.88,.36],[L*.34,3.29,.36],.129,.04),s(B,x,[L*.34,3.29,.36],[0,3.78,.36],.129,.04),n(B,m,L*2.14,1.51,0,.28,3.02,.66),n(B,h,L*2.145,1.66,0,.08,1.9,.68),n(B,m,L*(d-.25),2,0,.48,4,.65),n(B,m,L*(d+2)/2,1,0,d-2,.13,.69),n(B,x,L*(d+2)/2,1.085,.22,d-2.31,.052,.24),n(B,v,L*(d+2)/2,2.5,0,d-2,.17,.62);for(let W=0;W<4;W++)n(B,v,L*(d+2)/2,2.68+W*.09,.24,d-2.85,.038,.045);n(B,u,L*(d-.79),3.55,.26,.52,.18,.1),n(B,f,L*(d+2)/2,.35,0,d-2,.48,.48)}n(B,u,0,3.056,0,3.48,.075,.61),n(E,f,(d-.22)*R,3.53,0,.49,.91,2*_),n(E,m,(d-.22)*R,1,0,.63,.14,4.48),n(E,f,(d-.22)*R,.35,0,.48,.48,2*_),n(E,m,(d-.22)*R,2.48,0,.63,.14,4.48);for(let L of[-1,1])n(E,m,(d-.22)*R,1.75,2.08*L,.56,1.52,.18),n(E,v,R*(d-.54),2.03,L*(_-.58),.44,4,.44);n(E,m,0,3.99,R*2.5,2*d-.4,.29,.22);for(let L of[-1,1])n(E,v,L*2.33,3.82,R*2.5,2.7,.16,.48),n(E,u,L*2.33,3.73,R*2.5,2.4,.04,.32);n(E,p,R*1.64,.05,0,.096,.016,2*_-.62);let F=-S.j*2.25;n(E,m,F,2.07,R*1.72-1.3*S.j,.99,1.07,.105),n(E,2545552,F,2.07,R*1.78-1.3*S.j,.89,.97,.09),n(E,x,F,2.07,R*1.84-1.3*S.j,.66,.21,.048),n(E,x,F,2.07,R*1.84-1.3*S.j,.21,.66,.048);for(let L=0;L<7;L++){let W=(L-3)*d*.28;s(I,2497814,[W,4.5,_*R],[W+.51,2.61+.41*Math.sin(L),R*(_+.27)],.09,.09),n(I,3024932,W,4.69,R*(_-.54),1.36,.15,1.45,.07,L*.2,.17)}}for(let R=0;R<12;R++)n(E,2174778,-2.25*S.j,.21+R*.19,-1.3*S.j,.398,.067,3.32);n(E,h,-2.25*S.j,2.37,-1.3*S.j,.403,.16,3.31),n(E,h,-2.25*S.j,2.37,-1.3*S.j,.405,.47,.16);for(let R=0;R<52;R++){let B=R*2.39996,F=(d-.57)*Math.cos(B),L=(_-.56)*Math.sin(B),W=R%2?Math.sign(F)*(d-.35):F,U=R%2?L:Math.sign(L)*(_-.35);n(D,[v,m,7829365,N][R%4],W,.018,U,.5+R%6*.18,.08+R%4*.044,.46,B*.053,B,.075)}for(let R=0;R<7;R++)n(D,4275515,Math.cos(R*4)*d*.52,.012,Math.sin(R*3)*_*.68,d*.8,.035,1.33,0,R);return l(c(E).material),c(I).castShadow=!1,c(D).castShadow=!1,{shell:E,damage:I,ruin:D,was:!!S.hp,fall:0}}),y=e.loot.map(S=>{let M=S.k===7,b=M?p:3202259,d=a(i,S.x,S.y,S.z),_=a(d),A=a(d,0,.86,0);o(_,m,0,.26,0,1.93,.45,.82),n(_,b,0,.39,0,1.94,.11,.83),n(_,v,0,.51,0,1.95,.08,.87);for(let E of[-1,1])n(_,m,E*.71,.29,0,.137,.53,.91),n(_,u,E*.71,.33,.46,.077,.082,.048),n(_,b,0,.56,E*.33,1.14,.03,.05);if(o(A,M?5002588:m,-.14,0,0,.79,.197,.19),n(A,b,-.17,.042,0,.72,.064,.205),r(A,v,.59,.021,0,M?.08:.037,.89,M?.08:.037,0,0,Math.PI/2),r(A,m,1.024,.02,0,M?.108:.05,.19,M?.108:.05,0,0,Math.PI/2),M){for(let E of[-1,1])s(A,v,[0,-.1,.08*E],[-.95,-.21,.09*E],.076);n(A,p,-.38,-.127,0,.3,.21,.27)}else n(A,v,-.72,0,0,.46,.132,.115,0,0,.14),n(A,m,-.05,-.16,0,.123,.22,.124),r(A,v,-.23,.15,0,.065,.49,.065,0,0,Math.PI/2);return c(_).castShadow=!1,c(A).castShadow=!1,{crate:d,item:A}}),T=e.players.map(()=>{let S=a(i),M=a(S,0,1.38,-.54);for(let b=0;b<3;b++){let d=2*Math.PI*b/3;s(S,v,[0,1.32,-.54],[.69*Math.sin(d),.04,-.54-.69*Math.cos(d)],.095)}S.remove(M),c(S).castShadow=!1,S.add(M),o(M,v,0,0,0,.32,.38,.97),o(M,p,.216,0,.06,.21,.27,.49),r(M,m,0,.07,-1,.105,1.54,.105,Math.PI/2);for(let b=0;b<6;b++)r(M,b===5?p:v,0,.07,-.61-b*.194,.119,.076,.119,Math.PI/2);return c(M).castShadow=!1,{base:S,gun:M}});return(S,M,b,d,_,A)=>{g.forEach((E,I)=>{let D=S.huts[I],N=D.hp>0;if(N!==E.was&&(E.fall=N?0:.66,E.was=N,_.shadowMap.needsUpdate=!0,E.shell.children[0].castShadow=N),E.fall=Math.max(0,E.fall-d),E.shell.visible=N||E.fall>0,E.damage.visible=N&&D.hp<=100,E.ruin.visible=!N,E.shell.scale.y=N?1:Math.max(.002,1-Math.pow(1-E.fall/.66,2)),E.fall>0){E.shell.rotation.z=.055*Math.sin(E.fall*6);for(let R=-1;R<=1;R+=2)A(D.x+R*D.w,1,D.z+Math.sin(E.fall*14)*D.d,5,7,0)}}),y.forEach(({crate:E,item:I},D)=>{E.visible=S.loot[D].at<=S.time,I.position.y=.91+.055*Math.sin(2.32*S.time+D),I.rotation.y=.25*Math.cos(S.time+D)}),T.forEach(({base:E,gun:I},D)=>{let N=S.players[D];E.visible=!!N.mounted&&(b||D!==M)&&!N.dead,E.visible&&(E.position.set(N.x,N.y,N.z),E.rotation.y=-N.yaw,I.rotation.x=N.pitch,I.position.z=-.54+N.shot*.64)})}}function ec(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new Ot;c.morphTargetsRelative=a;let l=0;for(let u=0;u<i.length;++u){let f=i[u],h=0,p=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let x in f.attributes){if(!n.has(x))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+x+'" attribute exists among all geometries, or in none of them.'),null;r[x]===void 0&&(r[x]=[]),r[x].push(f.attributes[x]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let x in f.morphAttributes){if(!s.has(x))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[x].length!==i[0].morphAttributes[x].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+x+'" morph attribute.'),null;o[x]===void 0&&(o[x]=[]),o[x].push(f.morphAttributes[x]),p++}if(p!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let x;if(t)x=f.index.count;else if(f.attributes.position!==void 0)x=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,x,u),l+=x}}if(t){let u=0,f=[];for(let h=0;h<i.length;++h){let p=i[h].index;for(let x=0;x<p.count;++x)f.push(p.getX(x)+u);u+=i[h].attributes.position.count}c.setIndex(f)}for(let u in r){let f=jd(r[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,f)}for(let u in o){let f=o[u][0].length;if(f!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let h=0;h<f;++h){let p=[];for(let v=0;v<o[u].length;++v)p.push(o[u][v][h]);let x=jd(p);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(x)}}}return c}function jd(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){let u=i[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let o=new e(r),a=new Kt(o,t,n),c=0;for(let l=0;l<i.length;++l){let u=i[l];if(u.isInterleavedBufferAttribute){let f=c/t;for(let h=0,p=u.count;h<p;h++)for(let x=0;x<t;x++){let v=u.getComponent(h,x);a.setComponent(h+f,x,v)}}else o.set(u.array,c);c+=u.count*t}return s!==void 0&&(a.gpuType=s),a}function Xh(i,e=1e-4){e=Math.max(e,Number.EPSILON);let t={},n=i.getIndex(),s=i.getAttribute("position"),r=n?n.count:s.count,o=0,a=Object.keys(i.attributes),c=[],l=new Map,u=[],f=["getX","getY","getZ","getW"],h=e*.5,p=Math.log10(1/e),x=Math.pow(10,p),v=h*x;for(let g=0;g<r;g++){let y=n?n.getX(g):g,T="";for(let S=0,M=a.length;S<M;S++){let b=a[S],d=i.getAttribute(b),_=d.itemSize;for(let A=0;A<_;A++)T+=`${Math.trunc(d[f[A]](y)*x+v)},`}T in t?u.push(t[T]):(c.push(y),t[T]=o,u.push(o),o++)}let m=i.clone();for(let g in i.attributes)m.setAttribute(g,Qd(i.attributes[g],c,l));for(let g in i.morphAttributes)m.morphAttributes[g]=i.morphAttributes[g].map(y=>Qd(y,c,l));return m.setIndex(u),m}function Qd(i,e,t=new Map){let n=i.isInterleavedBufferAttribute,s=n?i.data:i,r=n?s.stride:i.itemSize,o=n?t.get(s):void 0;if(o===void 0){let c=new s.array.constructor(e.length*r);for(let l=0;l<e.length;l++)for(let u=0;u<r;u++)c[l*r+u]=s.array[e[l]*r+u];o=n?new s.constructor(c,r,s.meshPerAttribute):new i.constructor(c,i.itemSize,i.normalized,i.meshPerAttribute),o.setUsage(s.usage),n&&t.set(s,o)}let a=n?new i.constructor(o,i.itemSize,i.offset,i.normalized):o;return a.name=i.name,n||(a.gpuType=i.gpuType),a}function ep(i,e){let t=document.createElement("canvas");t.width=1024,t.height=512;let n=t.getContext("2d"),s=[],r=[],o=(l,u,f,h,p,x="#e3e9df")=>{n.fillStyle=x,n.font="900 "+h+"px Arial, sans-serif",n.fillText(l,u,f,p)},a=(l,...u)=>{n.fillStyle=l,n.fillRect(...u)};for(let l=0;l<2;l++){let u=l*160;a("#232f38",0,u,1024,160),a("#ec8534",810,u+6,207,148),o(["KESTREL","DRIFT","GHOST"][e],45,u+127,133,713),o("0"+(l+1),840,u+128,138,152,"#1a2930"),a("#839098",9,u+9,8,142),a("#d9e4e6",40,u+12,727,4)}a("#e3e4d8",0,327,426,178),o("N L X U   7 5 8 6 3 1",16,377,40,391,"#14232c");for(let l=19;l<410;l+=7)a("#282e32",l,393,2+Math.sin(l*.6)*1.9,66);o("MAX GROSS   32 500 KG",19,493,27,379,"#14232c"),o("NORTHLINE",452,433,103,556),o("A R C T I C    F R E I G H T",468,488,38,517);for(let l=0;l<1e4;l++)a(l%3?"#0f1f2740":"#cbc09c55",l*337.178%1024,l*1.173%512,1+l%6,1);function c(l,u,f,h,p,x,v,m,g,y){let T=new On(p,x),S=T.attributes.uv;for(let M=0;M<S.count;M++)S.setXY(M,(v+S.getX(M)*g)/1024,1-(m+y*(1-S.getY(M)))/512);T.rotateY(h),T.translate(l,u,f),s.push(T)}return{beacon(l,u,f){r.push(l,u,f)},gate(l,u,f,h){c(l,u,f,h>0?0:Math.PI,8.13,1.26,3,h>0?4:164,1018,152)},cargo(l,u,f,h,p,x){for(let v of[-1,1]){let m=(g,y,T,S,...M)=>{let b=x+(v<0?Math.PI:0),d=Math.sin(b),_=Math.cos(b);c(l+_*g+d*(h+.13),y,u-d*g+_*(h+.13),b,T,S,...M)};m(-f*.61,p-.65,Math.min(1.04,f*.42),.43,4,332,416,169),f>2.6&&m(f*.21,1.34,Math.min(f,3.6),.99,449,334,572,167)}},finish(){let l=new ps(t);l.colorSpace=Jt,l.anisotropy=4;let u=new Ct(ec(s),new Zn({map:l,alphaTest:.43}));u.receiveShadow=!0,i.add(u);let f=new Ot;f.setAttribute("position",new ot(r,3));let h=new wi(f,new an({transparent:!0,blending:qi,depthWrite:!1,vertexShader:`varying float gain;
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
     }`}));i.add(h)}}}function tp(i){for(let[e,t]of[-77,-47,-9,0,9,47,77].entries())for(let n=-475;n<476;n++){let s=n*.42,r=e===3?1.1:2.35,o=c=>t+r*Math.sin(c*.077+e*4)+.67*Math.sin(c*.17),a=.68+.26*Math.cos(s*.34+e)+.15*Math.sin(n*45);i.save(),i.translate(o(s),s),i.rotate(-Math.atan(o(s+.5)-o(s-.5)));for(let c of[-1,1])i.save(),i.translate(.96*c,0),i.fillStyle="rgba(72,108,144,"+.15*a+")",i.fillRect(-.36,-.22,.72,.46),i.fillStyle="rgba(54,79,115,"+.34*a+")",i.rotate(c*.35),i.fillRect(-.23,-.095,.46,.19),i.restore();i.restore()}}var Py=`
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
}`,Ly=`varying vec2 st;
void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,hn=Math.random,ri=q;function np(i,e){let t=new On,n=new Us(Uint8Array.from({length:4096},()=>hn()*256),64,64,Vr);n.wrapS=n.wrapT=hs,n.magFilter=n.minFilter=Mn,n.needsUpdate=!0;let s=M=>(i.add(M),M.visible=!1,M),r=[],o=[],a=[],c=[],l=new Mo(16744489,0,24,1.65);i.add(l);let u=0,f=new nn,h=new ri(0,0,1),p=new et,x=s(new Fs(new ni,new Yt,380)),v=s(new Fs(t,new an({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-1,vertexShader:"varying vec2 st;void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 st;
   void main(){
    vec2 p=st*2.-1.;float v=atan(p.y,p.x);
    float d=length(p)+.055*sin(v*17.)+.087*cos(7.*v);
    float edge=smoothstep(.37,.53,d);
    gl_FragColor=vec4(mix(vec3(.014,.019,.028),vec3(.56,.63,.7),edge),1.-smoothstep(.4,.93,d));
    #include <colorspace_fragment>
   }`}),80));x.frustumCulled=v.frustumCulled=!1;function m(M,b,d,_,A){let E=r.find(D=>!D.visible);if(!E&&r.length<76&&(E=s(new Ct(t,new an({uniforms:{phase:{value:0},field:{value:n},seed:{value:0},heat:{value:0}},vertexShader:Ly,fragmentShader:Py,transparent:!0,depthWrite:!1}))),r.push(E)),!E)return;let I=E.material.uniforms;I.heat.value=A,I.seed.value=hn()*47,E.position.copy(M),Object.assign(E,{visible:!0,velocity:b,size:d,life:_,age:0,spin:hn()*6})}function g(M,b,d,_,A,E,I){for(let D=0;D<d;D++){let N=new ri(hn()-.5,hn()-.4,hn()-.5).normalize();N.dot(b)<0&&N.reflect(b),N.addScaledVector(b,.18).multiplyScalar(A*(.34+hn()*.69)),a.length===x.instanceMatrix.count&&a.shift(),a.push({p:M.clone(),v:N,life:(.22+hn()*.42)*(A>12?1.75:1),color:_[D%_.length],size:E*(.45+hn()),hot:I})}}function y(M,b){if(M.k==="collapse")for(let N of c){let R=N.matrix.elements;Math.abs(R[12]-M.x)<7.5&&Math.abs(R[14]-M.z)<6.5&&R[13]<5&&(N.life=0)}if(M.k==="fire")for(let[N,R,B,F,L]of M.impacts||[]){if(M.i!==b&&["suit","vehicle"].includes(F))continue;let W=new ri;L&&W.setComponent(Math.abs(L)-1,Math.sign(L));let U=F==="snow"||F==="ice",K=F==="pine"||F==="lodge",ie=["freight","door","rail","vehicle","crane","case"].includes(F),k=new ri(N,R,B).addScaledVector(W,F==="freight"?.104:F==="snow"?.052:.03),ge=M.gun===7?2.2:M.gun===1?1.55:M.gun===3?.74:1;L&&!["pine","door"].includes(F)&&(c.length===80&&c.shift(),f.position.copy(k),f.quaternion.setFromUnitVectors(h,W),f.rotateZ(hn()*6),f.scale.setScalar(ge*(U?.29:.21)),f.updateMatrix(),c.push({matrix:f.matrix.clone(),life:U?6:24}));let Q=U?[14874879,8826325,16777215]:K?[8934960,13804398,4731430]:ie?[16757049,16740387,16775365]:F==="suit"?[16304539,5596538,13625851]:[11188167,5854552,15002354];g(k,W,M.gun===3?5:ie?17:11,Q,ie?10:5,ie?.022*ge:.044*ge,ie),m(k,W.clone().multiplyScalar(.56).add(new ri(.23,.61,0)),ge*(U?1.3:.8),U?.61:.37,U?-1:0)}if(!["blast","burst","pulse"].includes(M.k))return;let d=M.k==="blast",_=M.k==="pulse"&&M.type!==4,A=d?1.48:_?.53:.91,E=new ri(M.x,M.y+.52,M.z);for(let N=0;N<(_?5:11);N++){let R=N*2.4,B=hn()*1.55*A,F=new ri(Math.cos(R)*B,hn()*1.7*A,Math.sin(R)*B);m(E.clone().addScaledVector(F,.52),F.add(new ri(.45,1.47,0)),A*(3+hn()*4),_?.89:1.25+hn()*1.1,_?-1:1)}let I=new ri;g(E,I,95,_?[13236991,5229300]:[16774565,16752676,16731919],20*A,.043,!0),g(E,I,34,[3490646,1778740,10001824],14*A,.13,!1);let D=o.find(N=>!N.visible);!D&&o.length<6&&(D=s(new Ct(new zs(.94,1,64),new Yt({transparent:!0,side:sn,depthWrite:!1,blending:qi}))),o.push(D)),D&&(D.position.copy(E),D.rotation.x=-Math.PI/2,D.material.color.set(_?8977151:16763783),D.age=0,D.visible=!0,D.radius=A*8),l.position.copy(E),l.color.set(_?9038591:16746795),l.intensity=A*120,u=Math.max(u,.047*A*Math.max(0,1-e.position.distanceTo(E)/28))}let T=-1;function S(M,b){if(b.time-T>.14){T=b.time;for(let _ of b.fires)if(b.time>=_.start)for(let A=-4;A<=4;A++){let E=_.x+3.75*A,I=_.z+(hn()-.5)*5,D=lt(E,I,b.map);for(let R of b.ceilings)Math.abs(E-R.x)<R.w&&Math.abs(I-R.z)<R.d&&(D=Math.max(D,R.h));let N=new ri(E,D+.6,I);m(N,new ri(.5,4+hn()*2,.18),5+hn()*2,.79,1),g(N,new ri(0,1,0),2,[16759361,16730640],6,.034,!0)}}l.intensity*=Math.exp(-M*9),e.rotateX((hn()-.5)*u),e.rotateZ((hn()-.5)*u),u*=Math.exp(-M*7);for(let _ of r)if(_.visible){let A=(_.age+=M)/_.life;if(A>=1){_.visible=!1;continue}_.material.uniforms.phase.value=A,_.position.addScaledVector(_.velocity,M),_.scale.setScalar(_.size*(.2+.53*(1-Math.exp(-A*10))+.44*A)),_.quaternion.copy(e.quaternion),_.rotateZ(_.spin+A*.55)}for(let _ of o)if(_.visible){let A=(_.age+=M)/.49;_.scale.setScalar(_.radius*Math.sqrt(A)),_.visible=A<1,_.material.opacity=.69*(1-A)}let d=0;for(let _=a.length-1;_>=0;_--){let A=a[_];if((A.life-=M)<=0){a.splice(_,1);continue}A.v.y-=M*13,A.p.addScaledVector(A.v,M),A.v.multiplyScalar(Math.exp(-M*1.8));let E=A.size*Math.min(1,A.life*7);f.position.copy(A.p),f.quaternion.setFromUnitVectors(h,A.v.clone().normalize()),f.scale.set(E,E,A.hot?E*(1+A.v.length()*.72):E*1.55),f.updateMatrix(),x.setMatrixAt(d,f.matrix),x.setColorAt(d++,p.set(A.color))}x.visible=!!d,x.count=d,d&&(x.instanceMatrix.needsUpdate=x.instanceColor.needsUpdate=!0),d=0;for(let _=c.length-1;_>=0;_--)(c[_].life-=M)<=0?c.splice(_,1):v.setMatrixAt(d++,c[_].matrix);v.count=d,v.visible=!!d,v.instanceMatrix.needsUpdate=!0}return{event:y,draw:S,dispose(){n.dispose(),x.dispose(),v.dispose()}}}function ip(i){let e=Array.from({length:6},Xu),t=new nn,n=new et,s=new et(15017499),r=new et(16768323),o=new Fs(new On(.246,.49).rotateX(-Math.PI/2),new an({depthWrite:!1,transparent:!0,vertexShader:`varying vec2 coords;varying vec3 tint;
   void main(){coords=uv;tint=instanceColor;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 coords;varying vec3 tint;
   void main(){
    vec2 p=coords*2.-1.;
    float sole=length(vec2(p.x,(p.y-.35)*1.56));
    float heel=length(vec2(p.x*1.29,(p.y+.63)*2.85));
    float edge=min(sole,heel);
    float tread=step(.23,fract((p.y-.23*abs(p.x))*4.));
    gl_FragColor=vec4(tint*(.52+.48*tread),(1.-smoothstep(.82,1.,edge))*tint.r);
    #include <colorspace_fragment>
   }`}),384);return o.frustumCulled=!1,o.visible=!1,i.add(o),{dispose(){o.dispose()},draw(a,c,l){let u=0;for(let f of a.players)if(f.i%2!==c.i%2)for(let h of e[f.i](a.time,c,f)){let p=(y,T)=>h.roof?h.y:lt(y,T,a.map),x=p(h.x,h.z),v=(p(h.x+.2,h.z)-p(h.x-.2,h.z))/.4,m=(p(h.x,h.z+.2)-p(h.x,h.z-.2))/.4;t.position.set(h.x,x+.068,h.z),t.quaternion.setFromUnitVectors(new q(0,1,0),new q(-v,1,-m).normalize()),t.rotateY(-h.yaw),t.updateMatrix();let g=Math.max(0,1-(a.time-h.at)/10);o.setMatrixAt(u,t.matrix),o.setColorAt(u++,n.copy(s).lerp(r,g*g).multiplyScalar(Math.min(1,g*3)))}o.visible=u>0,o.count=u,u&&(o.instanceMatrix.needsUpdate=o.instanceColor.needsUpdate=!0)}}}var qs=new Map,tc=new Map;function We(i,e=0,t=0,n=0){let s=new Bi;return i.add(s),s.position.set(e,t,n),s}function rn(i,e,t,n,s,r,o,a,c,l=0,u=0,f=0){tc.has(e)||tc.set(e,e==="edge"?new Oo(1,1,1,1,.095):e==="box"?new ni:e==="orb"?new Lr(1,16,12):e==="puff"?new Pr(1,0):e==="ring"?new Dr(.54,.105,9,32):e==="cyl"?new Os(1,1,1,16):new go(1,1,e==="peak"?5:12)),qs.has(t)||qs.set(t,t===it?new Yt({color:t}):new Zn({color:t}));let h=new Ct(tc.get(e),qs.get(t));return i.add(h),h.position.set(n,s,r),h.scale.set(o,a,c),h.rotation.set(l,u,f),h}var le=(i,...e)=>rn(i,"edge",...e),Y=(i,...e)=>rn(i,"box",...e),vt=(i,...e)=>rn(i,"orb",...e),ke=(i,...e)=>rn(i,"cyl",...e),zo=(i,...e)=>rn(i,"cone",...e),ic=(i,...e)=>rn(i,"ring",...e);function Dt(i){let e=[],t=i.matrixWorld.clone();i.updateWorldMatrix(!0,!0),t.copy(i.matrixWorld).invert(),i.traverse(s=>{if(!s.isMesh)return;let r=s.geometry.index?s.geometry.toNonIndexed():s.geometry.clone();r.applyMatrix4(t.clone().multiply(s.matrixWorld)),r.deleteAttribute("uv");let o=new Float32Array(r.attributes.position.count*3),a=s.material.color.clone();s.material.isMeshBasicMaterial&&a.multiplyScalar(2.9);for(let c=0;c<o.length;c+=3)a.toArray(o,c);r.setAttribute("color",new Kt(o,3)),e.push(r)}),i.clear();let n=new Ct(ec(e),new Zn({vertexColors:!0}));return n.castShadow=n.receiveShadow=!0,i.add(n),n}var it=16760412,yn=14806522,Re=5662069,Tt=1251872,me=2371645,wt=922910,Ys=2246234,st=15688994,$t=12701146,gi=11962450,we=Math.PI;function dt(i,e,t,n,s,r=s){let o=new q(...t),a=new q(...n).sub(o),c=Y(i,e,...o.addScaledVector(a,.5).toArray(),s,a.length(),r);return c.quaternion.setFromUnitVectors(new q(0,1,0),a.normalize()),c}function Dy(i,e){let t=91,n=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,s=We(e),r=We(e),o=ep(e,i.map),a=new yo,c=a.load("snow.webp");c.wrapS=c.wrapT=hs,c.colorSpace=Jt,c.anisotropy=4;let l=Yd(a,c),u=l.coat,f=Kd(e,a,i.map,()=>{nc.shadowMap.needsUpdate=!0});Jd(e,i.map,u);let h=a.load("range.webp");h.wrapS=us,h.repeat.set(2,1),h.colorSpace=Jt;let p=new Ct(new Lr(505,96,64),new Yt({side:bn,map:h,color:[16775672,8492992,13952760][i.map],fog:!1})),x=p.geometry.attributes.uv;for(let M=0;M<x.count;M++){let b=x.getY(M)-.5;x.setY(M,.45+.55*Math.tanh(b*5.6))}p.rotation.y=.86,p.visible=!!h.image,e.add(p),p.userData.surfaces=l;let v=document.createElement("canvas");v.width=1024,v.height=2048;let m=v.getContext("2d");m.fillStyle="#fff",m.fillRect(0,0,1024,2048),m.translate(512,1024),m.scale(4,2048/448);for(let M=-88;M<88;M+=2)for(let b=-160;b<160;b+=2)Ln(M,b,i.map)<-.8&&(m.fillStyle="#98bfd3",m.fillRect(M,b,2.03,2.03));tp(m);for(let M of i.walls)if(!(M.base||M.hut!=null))for(let b=0;b<7;b++){let d=b*.35;m.fillStyle="rgba(22,47,76,.115)",m.fillRect(M.x-M.w-d,M.z-M.d-d,2*(M.w+d),2*(M.d+d))}for(let M of i.caves){let b=m.createLinearGradient(M.x-6,M.z,M.x+6,M.z);b.addColorStop(0,"#235c82"),b.addColorStop(.5,"#6bb4c9"),b.addColorStop(1,"#22618a"),m.fillStyle=b,m.fillRect(M.x-10,M.z-M.d,20,M.d*2);for(let d=-1;d<=1;d+=2)m.fillStyle="#94dbea",m.fillRect(M.x-4,M.z+d*(M.d+1),8,.46)}let g=new On(256,448,128,224),y=g.attributes.position;for(let M=0;M<y.count;M++)y.setZ(M,Ln(y.getX(M),-y.getY(M),i.map));g.computeVertexNormals();let T=new Ct(g,new Zn({map:new ps(v),color:14740983}));T.receiveShadow=!0,T.rotation.x=-we/2,e.add(T),T.material.map.colorSpace=Jt,T.material.map.anisotropy=4,u(T.material,"ground");for(let M of[1,-1]){let b=We(s,48*M,0,47*M);M<0&&(b.rotation.y=we),Y(b,Re,0,2.49,-5,10,5,10),Y(b,Re,0,2.32,9,10,.36,Math.hypot(18,5),Math.atan(5/18));for(let d=0;d<18;d++){Y(b,me,0,5.02-d*5/18,d,9.9,.058,.14,.27);for(let _ of[-1,1])Y(b,d%3?$t:st,_*4.3,5.05-d*5/18,d,.38,.03,.87,.27)}}for(let M=0;M<4;M++){let b=We(s);b.rotation.y=M*we/2;let d=M%2?200:88,_=M%2?88:200;for(let A=-d;A<d;A+=8){let E=M%2?Ln(_,-A,i.map):0;Y(b,Re,A,E+1,_+.5,.23,3.3,.23),Y(b,st,A,E+2.3,_+.5,.29,.4,.29);for(let I of[.5,1.7])dt(b,Re,[A,E+I,_+.5],[A+8,I+(M%2?Ln(_,-A-8,i.map):0),_+.5],.09);for(let I=0;I<(i.map===2?5:3);I++){let D=A+n()*8,N=_+2+n()*9,R=Math.cos(b.rotation.y),B=Math.sin(b.rotation.y),F=R*D+B*N,L=R*N-B*D;f.pine(F,Ln(F,L,i.map),L,6+n()*(i.map===2?15:11),!0)}}}if(i.hold)for(let M=0;M<64;M++){let b=We(s);b.rotation.y=2*we*M/64,Y(b,it,0,.082,Nn.r,1.07,.14,.29),M%8===0&&(ke(b,me,0,.76,Nn.r,.105,1.54,.105),ke(b,it,0,1.32,Nn.r,.133,.67,.133))}function S(M,b,d,_){let A=We(M,b,2.24,d);A.rotation.y=_,Y(A,me,0,0,0,1.13,1.39,.074);for(let E of[-1,1]){Y(A,it,E*.536,0,.052,.055,1.39,.04);for(let I of[-.2,.25])dt(A,7471079,[E*.353,I-.14,.064],[0,I+.15,.064],.135,.065)}}for(let M of i.roofs){let b=We(s,M.x,0,M.z);if(M.j<0&&(b.rotation.y=we),M.crane){for(let d of[-1,1]){for(let _ of[-1,1]){Y(b,st,.64*_,7.46,d*3.83,.15,14.92,.16);for(let A of[1.1,5.4,9.6,13.77])Y(b,me,.64*_,A,d*2.83,.13,.14,2);Y(b,it,.63*_,2.4,d*3.94,.12,1,.09)}S(b,0,d*3.98,d<0?we:0);for(let _=.25;_<14.45;_+=.4)Y(b,$t,0,_,d*3.85,1.24,.09,.15);Y(b,st,0,13.82,3.68*d,7.36,.24,.1),Y(b,st,3.68*d,13.82,0,.1,.24,7.36);for(let _=-3;_<=3;_+=1.5)Y(b,it,_,13.82,3.75*d,.7,.13,.08),Y(b,it,3.75*d,13.82,_,.08,.13,.7)}continue}if(M.tower){for(let d of[-1,1]){for(let _ of[-1,1]){Y(b,st,7.48*d,7.64,.6*_,.16,15.28,.14),Y(b,Re,6*d,7,4*_,.84,14,.84);for(let A=1;A<14;A+=4)Y(b,st,6*d,A,4*_,.9,.39,.9)}S(b,7.68*d,0,d*we/2);for(let _=.23;_<14.9;_+=.39)Y(b,$t,d*7.52,_,0,.17,.087,1.24);for(let _ of[6.4,13.7]){Y(b,me,0,_,4*d,12.75,.43,.74),Y(b,Re,6*d,_,0,.66,.46,8.4);for(let A of[-1,1])dt(b,Re,[-6*A,_-6,4*d],[6*A,_,4*d],.22),dt(b,Re,[6*d,_-6,-4*A],[6*d,_,4*A],.22)}Y(b,st,0,14.1,5.31*d,14.6,.29,.1);for(let _=-5;_<=5;_+=2)Y(b,it,_,14.1,5.38*d,.85,.13,.12)}ke(b,me,3.7,18,2,.075,5.8,.075),vt(b,it,3.7,20.95,2,.18,.21,.18),Y(b,st,2.83,20.3,2,1.76,.85,.08),Y(b,$t,2.83,20.3,2,.3,.85,.1);continue}for(let d of[-1,1]){Y(b,st,-7.49,2.68,d*.63,.14,5.34,.14);for(let _ of[1,3.6])Y(b,me,-7.23,_,d*.63,.51,.15,.15);Y(b,Re,d*6.9,2.17,5.31,.25,4.4,.24),Y(b,it,d*5.45,4.12,5.38,1.95,.18,.18),Y(b,st,d*4,5.16,-5.12,5.45,.18,.05)}S(b,-7.66,0,-we/2);for(let d=.24;d<4.75;d+=.39)Y(b,$t,-7.52,d,0,.15,.082,1.28);for(let d of[[1,5],[6.65,1]]){let _=We(b,d[0],0,d[1]);d[0]>3&&(_.rotation.y=we/2);for(let A of[-1,1]){Y(_,me,2.11*A,1.55,0,.25,3.1,.84);for(let E=0;E<6;E++)Y(_,st,2.11*A,.26+E*.47,0,.26,.2,.85,0,0,-.34)}Y(_,me,0,3.21,0,4.62,.41,1);for(let A of[-1,1])Y(_,it,0,3.24,.51*A,2.9,.107,.07)}}for(let M of i.solid){if(M.hut!=null||["door","cliff","spire","vault"].includes(M.k))continue;let{k:b,x:d,z:_,w:A,d:E,h:I,base:D}=M;if(b==="pine"){f.pine(d,Ln(d,_,i.map),_,8.5+n()*3);continue}let N=We(s,d,D,_);I-=D,A<E&&(N.rotation.y=we/2,[A,E]=[E,A]);let R=["lab","lodge","radar","shed"].includes(b),B=R?[9872817,4544880,6636601][i.map]:b==="freight"?[10963763,2775408,5333093,8806977][Math.floor(n()*4)]:b==="crane"?14710816:b==="case"?5067852:8622235;if(b==="rock"){let F=new Oo(2,2,2,3,.57),L=F.attributes.position;for(let U=0;U<L.count;U++){let K=L.getX(U),ie=L.getY(U),k=L.getZ(U),ge=.99+.047*Math.sin(6*K+5*k+_)*Math.cos(6*ie+d)-.08*ie;L.setXYZ(U,K*ge,Math.min(1,ie+.087*Math.sin(4*K+3*ie+_)*Math.cos(4*k+d)),k*ge)}F.deleteAttribute("uv"),F.deleteAttribute("normal");let W=rn(r,"puff",Re,d,D+I*.32,_,M.w,I*.68,M.d);W.geometry=Xh(F),W.geometry.computeVertexNormals();for(let U=0;U<3;U++)rn(r,"orb",Re,d+Math.cos(2.1*U+d)*M.w*.79,D+I*.1,_+Math.sin(2.1*U+d)*M.d*.79,M.w*.32,I*(.22+.06*U),M.d*.29);continue}if(b==="freight"&&o.cargo(d,_,A,E,I,N.rotation.y),Y(N,B,0,I/2,0,A*2,I,E*2),Y(N,yn,0,I+.035,0,A*2+.07,.09,E*2+.07),!((b==="rail"||b==="barrier"||b==="roof")&&(Y(N,b==="barrier"?st:me,0,I-.19,0,A*2+.05,.15,E*2+.06),b==="rail"))){if(b==="crane"&&(Y(N,B,0,I-1,-9,2,1.2,26),Y(N,me,0,I-.8,-18,1,1.6,2),Y(N,Tt,0,I-3.5,-18,.07,5,.07),Y(N,st,0,I-6,-18,1,.6,1),Y(N,Re,0,I+1,0,3,2,4),dt(N,Re,[0,I+2,0],[0,I,-20],.11)),b==="lab"||b==="shed"){let F=We(N,-A*.54,I,-E*.47);for(let L of[-1,1]){dt(F,Re,[L*.97,0,0],[L*.32,8,0],.106);for(let W=0;W<4;W++)dt(F,Re,[L*(.97-.163*W),2*W,0],[-L*(.81-.163*W),2*W+2,0],.064)}Y(F,Tt,0,7.15,0,1.73,.12,.12),Y(F,it,0,8.24,0,.19,.19,.19),dt(F,Re,[0,0,0],[0,10,0],.07),o.beacon(...F.localToWorld(new q(0,8.24,0)).toArray())}if(b==="radar"){ke(N,me,0,I+.66,0,3.75,1.32,3.75),rn(N,"puff",yn,0,I+3,0,5.7,5.7,5.7).geometry=Ny;for(let F=0;F<10;F++)Y(N,F%2?it:Re,Math.cos(F*we/5)*3.78,I+.85,Math.sin(F*we/5)*3.78,.25,.25,.25)}if(R)if(Y(N,me,0,I-.25,0,A*2+.36,.4,E*2+.36),b==="lodge"){for(let F of[-1,1])for(let L=0;L<12;L++)Y(N,B,F*(A-.04),I+L*.18,0,.13,.19,2*E*(1-L/12));for(let F of[-1,1])Y(N,yn,0,I+1.05,F*E*.52,2*A+1,.33,E*1.25,F*Math.atan(2.3/E));Y(N,Tt,A*.5,I+.9,1,.9,3.6,.86)}else{Y(N,Re,A*.42,I+.71,0,3,1.4,2.7),Y(N,yn,A*.42,I+1.44,0,3.15,.13,2.88);for(let F=0;F<6;F++)Y(N,me,A*.42,I+.3+F*.15,1.37,2.61,.077,.04);Y(N,Re,-A+.8,I+3,0,.14,6,.14);for(let F=0;F<4;F++)Y(N,F===3?it:Re,-A+.8,I+4.4+F*.5,0,F===3?.28:1.5,.16,.16)}for(let F of[-1,1]){let L=We(N,0,0,E*F);if(F===-1&&(L.rotation.y=we),R){for(let W=-A+.2;W<A;W+=.57)Y(L,B,W,I/2,.024,.058,I,.064);Y(L,me,0,.4,.06,A*2,.8,.14),Y(L,b==="lodge"?3288619:st,0,I-1,.056,A*2,.48,.14);for(let W=-A+.7;W<A-1.6;W+=2.35){Y(L,me,W+1,I-2.1,.105,2.21,1.33,.14);for(let U of[-1,1])Y(L,n()<.19?it:Ys,W+1+.51*U,I-2.1,.186,.925,1.09,.04);Y(L,yn,W+1,I-2.78,.19,2.26,.1,.25)}Y(L,Re,0,1.5,.2,2,3,.23),Y(L,Tt,0,1.41,.32,1.69,2.79,.12),Y(L,it,0,2.97,.39,1.48,.117,.19),o.beacon(...L.localToWorld(new q(0,2.97,.5)).toArray()),Y(L,gi,.5,1.2,.38,.29,.07,.15)}if(b==="freight"||b==="case"){for(let W=-A+.25;W<A;W+=.4)Y(L,new et(B).multiplyScalar(.72).getHex(),W,I/2,.035,.19,I-.24,.087);for(let W of[-1,1])Y(L,me,W*(A-.12),I*.5,.066,.18,I,.16),Y(L,b==="case"?gi:$t,W*(A-.32),I-.4,.108,.24,.39,.04),Y(N,me,A*F,I*.5,W*E*.53,.08,I,.11);for(let W=0;W<=I;W+=2.7)Y(L,me,0,W,.05,A*2,.14,.14);if(b==="freight"){for(let W of[-1,1]){Y(L,Re,W*(A-.28),I*.5,.14,.07,I-.06,.08);for(let U of[.43,1.98])Y(L,me,W*(A-.27),U,.18,.24,.14,.12);Y(L,gi,W*(A-.27),.9,.2,.1,.28,.08)}continue}Y(L,$t,-A*.55,I-.7,.11,1,.62,.05);for(let W=0;W<4;W++)Y(L,me,-A*.55,I-.52-.1*W,.14,.8-W%2*.25,.045,.03)}if(b==="lintel"&&A>9&&Math.abs(_)===163){for(let W of[.13,I-.17])Y(L,me,0,W,.12,2*A,.28,.33),Y(L,Re,0,W,.31,2*A,.066,.09);for(let W of[-1,1]){for(let U=0;U<4;U++){let K=4.25+U*1.9;Y(L,me,W*K,I*.5,.12,.2,I,.27),dt(L,Re,[W*K,U%2?.26:I-.26,.14],[W*(K+1.9),U%2?I-.26:.26,.14],.21,.21)}Y(L,me,W*11.7,I*.5,.16,.57,I,.3);for(let U=0;U<5;U++)Y(L,U%2?wt:st,W*11.7,.54+U*.43,.325,.57,.28,.04,0,0,-W*.33);Y(L,Tt,W*4.33,I-.69,.29,.77,.54,.36),Y(L,it,W*4.33,I-.71,.49,.57,.28,.05);for(let U=0;U<4;U++)Y(L,wt,W*4.33-.24+U*.16,I-.71,.53,.028,.34,.03);Y(L,st,W*4.34,.84,.268,.18,.8,.09)}Y(L,me,0,I*.5,.105,8.24,1.47,.24),o.gate(d,D+I*.5,_+F*(E+.25),F);for(let W of[-1,1])o.beacon(d+4.33*W,D+I-.71,_+F*(E+.57));continue}if(b==="wall"||b==="lintel"){for(let W=-A+.25;W<A;W+=2.1)Y(L,Re,W,I*.5,.03,.16,I,.07);Y(L,st,0,I-.52,.05,2*A,.25,.08)}}}}for(let M of i.pads)if(M.type==="tank"){let b=We(s,M.x,.015,M.z);Y(b,Re,0,0,0,5.8,.05,7.5);for(let d of[-1,1])for(let _=-3;_<=3;_++)Y(b,it,d*2.53,.04,_,.56,.05,.48,0,-d*.3)}for(let M of i.pads)if(M.type==="heli"){let b=We(s,M.x,.01,M.z);ke(b,Re,0,0,0,5.2,.04,5.2);for(let d of[-1,1])Y(b,$t,d,.032,0,.48,.02,3.7);Y(b,$t,0,.032,0,2,.02,.43);for(let d=0;d<32;d++){let _=d*we/16;Y(b,d%4?$t:st,4.6*Math.sin(_),.032,4.6*Math.cos(_),.89,.03,.26,0,_)}}qy(e,s,i,u),u(Dt(s).material),f.finish(),o.finish(),r.children.length&&u(Dt(r).material,"ridge");for(let M of[-1,1]){let b=document.createElement("canvas");b.width=512,b.height=160;let d=b.getContext("2d");d.fillStyle="#18242f",d.fillRect(0,0,512,160),d.fillStyle="#e8edef",d.font="bold 92px Arial",d.fillText(["KST","DRF","GHP"][i.map]+"    "+(M>0?"01":"02"),25,103),d.fillStyle="#e17834";for(let A=0;A<10;A++)d.fillRect(24+47*A,124,33,11);let _=new Ct(new On(3.34,1.04),new Zn({map:new ps(b)}));e.add(_),_.rotation.y=M===1?0:we,_.position.set(3*M,1.59,56.64*M)}return p}var Ny=new Pr(1,3);function Uy(i){let e=We(i),t=We(e),n=5465695,s=11846338;le(t,me,0,.8,0,3.52,1.14,5.45),le(t,n,0,1.26,0,3.85,.56,5.64),le(t,s,0,1.36,-2.77,3.68,.26,.94,-.42),le(t,Re,0,.97,-2.91,2.46,.35,.25);for(let a of[-1,1]){le(t,Tt,1.59*a,.57,0,.94,1.03,5.43);for(let c=-3;c<=3;c++)ke(t,Re,2.056*a,.57,c*.737,.378,.086,.378,0,0,we/2),ke(t,me,2.111*a,.57,c*.737,.184,.06,.184,0,0,we/2);for(let c=0;c<17;c++)le(t,wt,1.64*a,.082,(c-8)*.33,.99,.14,.26);for(let c=-2;c<=2;c++)le(t,c===0?s:n,2.07*a,1.22,c*1.05,.19,.74,1),le(t,me,2.17*a,1.3,c*1.05,.045,.073,.82);le(t,it,1.52*a,1.36,-3.03,.33,.17,.1),le(t,st,1.44*a,1.26,2.85,.39,.135,.081)}for(let a=0;a<10;a++)le(t,Tt,0,1.56,1.24+a*.14,2.1,.05,.07);Dt(t);let r=We(e,0,1.52,0);e.turret=r,ke(r,me,0,.12,0,1.49,.28,1.55),le(r,n,0,.59,.19,2.67,.87,2.82),le(r,s,0,1.02,.19,2.64,.11,2.79);for(let a of[-1,1])le(r,Re,a*1.32,.57,0,.34,.79,2.6,0,a*.11,a*.23),le(r,s,a*.77,.68,-1.25,1.16,.65,.43,-.28,-a*.22),le(r,st,a*1.51,.58,.52,.088,.48,.33),ke(r,wt,a*.67,1.21,1.15,.023,1.97,.023);ke(r,me,.46,1.13,.49,.56,.16,.56),le(r,Ys,-.51,1.23,-.49,.77,.32,.43),Dt(r);let o=We(r,0,.61,-1.26);e.gun=o,ke(o,me,0,0,-1.72,.165,3.94,.165,we/2);for(let a of[.2,.81,2.86,3.56])ke(o,a===2.86?st:Re,0,0,-a,.217,.24,.217,we/2);return ke(o,wt,0,0,-3.7,.119,.024,.119,we/2),Dt(o),e}function Fy(i){let e=We(i),t=We(e),n=8778700;Y(t,wt,0,.56,-.82,3.4,.43,.24),Y(t,me,0,.39,-.738,2.75,.087,.12),Y(t,Tt,0,-.5,-.82,3.6,.47,.22),Y(t,Re,0,-.293,-.73,2.5,.07,.17),Y(t,me,0,-.351,-.673,1.96,.105,.18,-.26);for(let r of[-1,1]){Y(t,me,.97*r,0,-.79,.44,1.1,.19,0,.22*r,-.15*r),dt(t,Re,[r*.69,.38,-.75],[r*.815,-.31,-.75],.061,.075);for(let o=-4;o<=4;o++)ke(t,Re,o*.16,.374,-.661,.015,.034,.015,we/2);Y(t,wt,r*.414,-.337,-.577,.335,.184,.036,-.21),Y(t,Ys,r*.414,-.329,-.549,.286,.14,.024,-.21);for(let o=0;o<10;o++)Y(t,o>7?it:n,r*(.3+o*.026),-.3,-.534,.018,.037,.01);for(let o=0;o<3;o++)Y(t,Re,r*.394,-.338-o*.013,-.521,.19-.031*o,.006,.008),Y(t,st,r*(.196+o*.027),-.329,-.54,.018,.034,.013);for(let o=0;o<7;o++)Y(t,wt,r*(.56+o*.019),-.317,-.542,.012,.079,.054,-.23);for(let o=0;o<3;o++)ke(t,o===2?st:Re,r*(.072+o*.052),-.305,-.56,.018,.061,.018,we/2);for(let o=0;o<8;o++)Y(t,o%3?me:it,r*(.29+o*.035),.339,-.69,.024,.012,.01)}Y(t,wt,0,.347,-.655,.36,.095,.077);for(let r=-5;r<=5;r++)Y(t,r===0?it:n,.022*r,.331,-.611,.006,r%2?.013:.024,.005);Dt(t);let s=We(e,0,-.33,0);e.barrel=s,ke(s,Re,0,0,-1.83,.104,1.7,.104,we/2);for(let r of[-1.15,-1.71,-2.12,-2.54])ke(s,r===-2.12?st:me,0,0,r,.118,.087,.118,we/2);return Dt(s),e}function Oy(i){let e=We(i),t=We(e),n=We(e,0,1.49,-1.17),s=[],r=16052956;vt(t,r,0,1.07,0,.64,.74,1.4),vt(t,r,0,1.39,-.78,.6,.61,.82),vt(t,yn,0,1.12,1.28,.21,.23,.18),vt(n,r,0,0,-.22,.47,.47,.56),vt(n,14868172,0,-.09,-.66,.31,.25,.34),vt(n,wt,0,-.04,-.94,.17,.11,.1);for(let o of[-1,1]){vt(n,r,o*.35,.35,-.14,.14,.15,.1),vt(n,me,o*.35,.35,-.2,.071,.08,.048),vt(n,wt,o*.24,.09,-.68,.06,.054,.052);for(let a of[-1,1]){let c=We(e,.39*o,.94,.85*a);vt(c,r,0,-.31,0,.26,.62,.32),vt(c,yn,0,-.8,-.085,.25,.15,.37),Dt(c),s.push({leg:c,phase:o*a})}}return Dt(t),Dt(n),o=>{if(e.visible=!!o,!o)return;let a=Math.sin(o.walk);e.position.set(o.x,o.y+.04*Math.abs(a),o.z),e.rotation.y=-o.yaw,n.rotation.x=o.swipe?.43*Math.sin(o.swipe*5):.08*a,t.rotation.x=o.swipe?.16:0;for(let{leg:c,phase:l}of s)c.rotation.x=a*.55*l}}function op(i,e){let t=ap(i),n=We(t),s=We(t,0,4.65,0),r=e?4781020:16738358;for(let a of[-1,1])Y(n,r,a*.329,1.31,0,.11,.14,.31);le(n,r,0,1.26,.402,.42,.096,.036),Dt(n);for(let a=-3;a<=3;a++){let c=a*.46,l=1.47-.33*c*c;vt(s,a===0||Math.abs(a)===3?r:6387590,c,l,0,.44,.49,1.72,0,0,-c*.52);for(let u of[-1,1])dt(s,$t,[c,l-.07,1.27*u],[Math.sign(c)*.23,-3.29,.16*u],.021)}Dt(s),t.chute=s;let o=rn(t,"puff",r,0,2.35,0,.15,.18,.15);return o.material=new Yt({color:r}),t.flag=o,t}function zy(i){let e=Array.from({length:6},(t,n)=>op(i,n<3));return(t,n)=>{for(let s of e)s.visible=!1;for(let s of t.squad){let r=e[(Ze(s.i,n)?0:3)+s.slot];r.visible=!0,r.position.set(s.x,s.y,s.z),r.rotation.y=-s.yaw,r.chute.visible=s.air,r.chute.rotation.z=.088*Math.sin(t.time*2.3+s.slot),r.flag.visible=Ze(s.i,n)&&!s.air,r.chest.rotation.x=s.hit*1.6;for(let o of[-1,1])r[o].rotation.x=s.air?.22+o*.2:o*.52*Math.sin(s.walk)}}}function By(i,e){if(e==="tank")return Uy(i);let t=We(i),n=We(t),s=e==="heli";if(s){vt(n,me,0,1.62,-.34,1.39,1.31,2.48),vt(n,Ys,0,1.87,-1.06,1.34,1.08,1.87),le(n,me,0,1.38,.24,2.72,1.63,2.37),le(n,Re,0,1.27,-1.96,2,.31,1.53,.08),dt(n,me,[0,1.57,-2.93],[0,2.87,-1.86],.13),dt(n,me,[0,1.66,1],[0,2.46,6.65],.47,.52),dt(n,me,[0,2.17,6.06],[0,3.94,6.92],.23,.57),le(n,st,0,3.76,6.84,.25,.24,.59),le(n,Re,0,2.54,5.76,3,.12,.48);for(let r of[-1,1]){le(n,Re,1.38*r,1.42,.18,.078,1.52,1.72),le(n,wt,1.419*r,1.916,.14,.054,.794,1.62);for(let o of[-1,1])le(n,Ys,1.45*r,1.92,.14+o*.39,.052,.676,.718);le(n,Tt,r*1.438,1.48,.734,.044,.067,.27);for(let o=0;o<8;o++)Y(n,Re,r*1.177,2.71,.33+.105*o,.05,.442,.046,.27);le(n,it,r*1.46,1.03,-.51,.04,.1,.21),le(n,st,r*1.437,1.07,.22,.04,.069,1.14),dt(n,Re,[1.57*r,.39,-.89],[1.57*r,.39,.98],.078),dt(n,me,[1.42*r,1.34,-1.24],[r,2.84,-.83],.15),le(n,st,1.38*r,1.24,.14,.035,.23,2.52),ke(n,Tt,r*.75,2.7,.93,.42,2.5,.42,we/2),ke(n,Re,r*.75,2.7,2.04,.43,.13,.43,we/2);for(let o of[-1.13,1.13])dt(n,Re,[1.5*r,.21,o],[.85*r,.94,o],.13);dt(n,me,[r*1.55,.13,-2],[r*1.55,.13,2.2],.16),dt(n,me,[r*1.55,.13,-2],[r*1.55,.43,-2.56],.16),le(n,it,r*.7,1.1,-2.46,.4,.15,.13)}ke(n,Re,0,3.16,0,.18,1.1,.18)}else{le(n,wt,0,.31,.58,.71,.54,1.65);for(let r=0;r<13;r++)le(n,me,0,.29,r*.126-.1,.78,.57,.06);le(n,Tt,0,.73,.64,.75,.32,1.4),le(n,me,0,.63,-.51,1.26,.52,1.48,.18),le(n,st,0,.87,-.57,1.17,.33,1.23,.28),le(n,Ys,0,1.19,-.52,.96,.59,.08,.61),le(n,me,0,1.23,-.04,1.14,.09,.1),le(n,Tt,0,1.03,-.04,.14,.46,.17);for(let r of[-1,1])le(n,me,r*.74,.09,-.77,.23,.12,1.59),le(n,me,r*.74,.19,-1.76,.23,.12,.52,.45),le(n,it,r*.31,.72,-1.26,.38,.21,.06,.2),dt(n,Re,[r*.74,.15,-.7],[r*.35,.63,-.5],.16),dt(n,st,[r*.74,.15,-1.2],[r*.52,.76,-.61],.07),le(n,Re,r*.53,.48,.56,.32,.09,1.34);le(n,me,0,.61,1.38,.79,.24,.12),le(n,14693650,0,.69,1.446,.54,.087,.042),le(n,3160123,0,.938,.312,.611,.22,.945,.1),le(n,Tt,0,1.071,-.445,.82,.14,.336,.28),le(n,Re,0,1.294,-.445,.85,.044,.09,.54);for(let r of[-1,1]){dt(n,me,[.48*r,.92,-.684],[.44*r,1.41,-.327],.06),le(n,wt,r*.56,1.212,-.02,.304,.108,.123),le(n,st,r*.625,.723,-.458,.094,.42,.87,.29,0,-r*.25);for(let o=0;o<4;o++)Y(n,Tt,r*.671,.73,-.8+.12*o,.052,.24,.065,.54);for(let o=0;o<3;o++)ke(n,Re,.39*r,.28,.16+o*.49,.202,.055,.202,0,0,we/2),ke(n,me,.425*r,.28,.16+o*.49,.122,.05,.122,0,0,we/2);dt(n,Re,[r*.36,.49,1.41],[r*.31,.99,1.114],.063),le(n,me,r*.33,.949,.955,.067,.084,.392,.15)}le(n,Tt,0,.976,1.115,.706,.063,.09)}if(Dt(n),s){t.rotor=We(t,0,3.72,0),t.tail=We(t,.24,3,6.68);for(let r=0;r<2;r++)le(t.rotor,wt,0,0,0,12,.07,.25,0,r*we/2),le(t.tail,Re,0,0,0,.07,2,.13,r*we/2)}return t}function ap(i){let e=We(i),t=We(e);le(t,6055269,0,1.12,0,.59,.72,.41),le(t,me,0,1.13,.27,.55,.62,.25),le(t,$t,0,1.36,0,.61,.23,.45),le(t,4871514,0,1.026,.41,.48,.262,.11),le(t,Tt,0,1.119,.463,.47,.034,.02);for(let n=0;n<3;n++)Y(t,me,0,.95+.048*n,.47,.434,.022,.027);ke(t,5464426,0,1.404,.297,.092,.59,.092,0,0,we/2),le(t,me,-.253,1.24,.222,.15,.313,.182),dt(t,wt,[-.261,1.36,.25],[-.316,1.91,.305],.017),ke(t,Tt,0,1.718,0,.26,.041,.287);for(let n of[-1,1])Y(t,wt,.168*n,1.402,.29,.053,.206,.19),Y(t,Re,.168*n,1.418,.388,.044,.074,.015),le(t,Tt,.218*n,1.62,.021,.098,.198,.168),le(t,Re,.235*n,1.626,.022,.092,.14,.13),dt(t,me,[.19*n,1.47,.08],[.21*n,1.01,-.208],.078),le(t,3687496,.32*n,1.365,-.041,.221,.22,.311);for(let n=-1;n<=1;n++)le(t,me,n*.158,1,-.22,.14,.26,.14);vt(t,Tt,0,1.6,-.03,.213,.265,.24),vt(t,Re,0,1.74,0,.258,.189,.284),le(t,st,0,1.64,-.238,.356,.101,.054),le(t,me,0,1.86,-.23,.24,.13,.15);for(let n of[-1,1]){dt(t,Re,[.31*n,1.38,0],[.37*n,1.1,-.29],.22),dt(t,$t,[.37*n,1.1,-.29],[.12,1.37,-.6+n*.18],.17),le(t,Tt,.31*n,.81,0,.18,.18,.32);let s=We(e,n*.16,.84,0);e[n]=s,le(s,Re,0,-.237,0,.266,.402,.295,-.054),le(s,4740705,0,-.535,0,.224,.332,.247,.046),le(s,me,0,-.6,0,.237,.059,.26),le(s,3424329,.119*n,-.294,.019,.097,.235,.236),Y(s,Tt,.128*n,-.242,.024,.108,.048,.242),le(s,Tt,0,-.669,0,.252,.146,.277),Y(s,3161417,0,-.825,-.069,.282,.047,.41),le(s,me,0,-.43,-.126,.25,.23,.14),le(s,Tt,0,-.753,-.066,.28,.2,.41),Dt(s)}return le(t,wt,.12,1.39,-.54,.135,.19,.92),le(t,me,.12,1.32,-1,.08,.08,.43),Dt(t),e.chest=t,t.children[0].position.y=-.84,t.position.y=.84,e}function qh(i,e){let t=We(i);dt(t,8952229,[e*.39,-.385,.63],[e*.049,-.065,.07],.165,.185),dt(t,4543330,[e*.26,-.26,.386],[e*.195,-.212,.31],.182,.198),dt(t,me,[e*.118,-.128,.208],[e*.037,-.047,.051],.173,.18),dt(t,Re,[e*.112,-.12,.196],[e*.087,-.099,.156],.18,.188),dt(t,st,[e*.064,-.078,.115],[e*.059,-.074,.104],.178,.182),vt(t,3160899,0,0,0,.091,.083,.121),le(t,wt,.074*e,.013,.004,.03,.082,.134,-.06,.1*e,-.24*e);for(let n=0;n<4;n++)vt(t,Tt,.008*e,.045,.057-n*.038,.074,.052,.023),vt(t,4740448,.057*e,.072,.057-n*.038,.025,.023,.018);return vt(t,2173235,-e*.047,.049,.069,.045,.04,.081,-.46,.32*e),Dt(t),t}function sp(i,e){Dt(i);let t=i.mag=We(i);if(e===5||e===3){let s=e===5?.088:.029;ke(t,e===5?Re:10041122,0,0,0,s,.24,s,we/2),ke(t,gi,0,0,.104,s*1.06,.035,s*1.06,we/2)}else{le(t,Tt,0,0,0,.092,.265,.144);for(let s=-1;s<=1;s++)le(t,me,0,0,s*.038,.097,.21,.021);le(t,Re,0,-.122,0,.102,.022,.154),le(t,gi,0,.126,0,.075,.036,.13)}Dt(t),i.palm=qh(i,-1),qh(i,1).position.set(.059,-.133,-.116);let n=i.frost=We(i,0,e===5?.087:.078,0);for(let s=0;s<28;s++){let r=s/28*(e===1?.95:e===2?.52:.77);r>.145&&r<.37||rn(n,"puff",yn,.023*Math.sin(s*13),.002,-r,.027,.007+.012*(s%5)/5,.031)}if(Dt(n),i.powder=0,e!==5){let s=e===1,r=new Ct(s?new Ir(.072,48):new On(.107,.081),new an({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;void main(){
    float sky=smoothstep(.34,.67,v.y+.12*v.x);
    float reflection=pow(max(0.,1.-abs(v.y-.9+.38*v.x)*5.),2.);
    float edge=smoothstep(.29,.58,length(v-.5));
    vec3 tint=mix(vec3(.065,.18,.24),vec3(.29,.63,.79),sky);
    gl_FragColor=vec4(tint+reflection*vec3(.44,.31,.15),.19+.23*sky+.33*edge+.19*reflection);
   }`}));r.position.set(0,s?.181:.177,s?.089:-.242),i.add(r)}return i}function ky(i,e,t,n,s){let r=t.reload?Ye(1-t.reload/vn[e].load,0,1):0,o=oi(r/.24)*(1-oi((r-.76)/.24)),a=Math.pow(Math.max(0,Math.sin(we*(r-.24)/.52)),2),c=e===5||e===3;i.mag.visible=!c||o>.04,i.mag.position.set(-.12*a,c?-.148-.32*a:-.135-.36*a,e===5?-.89-.25*a:-.312+.1*a),i.mag.rotation.set(c?-.16*a:-.19-.23*a,0,-.3*a),i.palm.position.set(-.094-.12*a,(e===5?-.169:-.105)-o*.086-.36*a,-.52+o*(e===5?-.37:.208)+.1*a),i.palm.rotation.set(.4*a,.1*o,-.28*o),i.powder=Ye(i.powder+n*(t.shot?-1.95:t.reload?-.44:s?-.12:.067),0,1),i.frost.scale.y=i.powder,i.frost.visible=i.powder>.04}function Gy(i){let e=We(i);for(let t of[-1,1]){dt(e,me,[t*.28,-.46,-.45],[t*.31,.19,-.51],.042,.024);for(let s=-1;s<2;s++)dt(e,$t,[t*.31,.19,-.51],[t*(.56+s*.18),.94,-.66],.006);Y(e,st,t*.31,.18,-.51,.056,.053,.042),Y(e,Re,t*.29,-.14,-.45,.061,.035,.042);let n=qh(e,t);n.position.set(t*.334,-.034,-.474),n.rotation.x=1.1,n.scale.setScalar(.72)}return e}function Vy(i,e,t){let n=We(i),s=We(i),r=new Fn(288,96),o=new gn(36,3,.1,460),a=new Ct(new On(.26,.087),new Yt({map:r.texture}));a.geometry.scale(-1,1,1),a.material.side=sn,n.add(a),Y(n,wt,0,0,-.009,.276,.101,.014),Y(n,Re,0,.055,-.022,.055,.022,.04),Y(n,4384473,.105,-.047,.001,.025,.003,.002),s.scale.set(1.52,.59,1),Y(s,wt,0,0,-.008,.176,.071,.013);let c=[0,1].map(u=>{for(let f=0;f<=12;f++)Y(s,Re,-.072+f*.012,.027-u*.028,0,.0015,.005,.001);return Y(s,u?6943944:it,0,.012-u*.028,.001,.14,.012,.003)}),l=0;return{draw(u,f,h,p){if(n.visible=s.visible=!!f,!f){l=0;return}n.position.set(Math.min(.44,p*.45-.16),.259,-.74),s.position.set(n.position.x,.184,-.74),c.forEach((x,v)=>{x.scale.x=.144*Ye(v?u.hp/u.max:Math.abs(u.speed)/(u.type==="tank"?13:u.type==="heli"?26:32),0,1),x.position.x=-.072+x.scale.x/2}),l-=h,!(l>0||!e.setRenderTarget)&&(l=.1,o.position.set(u.x,u.y+(u.type==="tank"?2.24:1.55),u.z),o.rotation.set(u.type==="heli"?-.36:-.09,we-u.yaw,0,"YXZ"),e.setRenderTarget(r),e.clear(),e.render(t,o),e.setRenderTarget(null))},dispose(){r.dispose()}}}function Hy(i,e){let t=We(i),n=e===1,s=e===2,r=e===3,o=n?8681576:s?Re:r?8210481:4608347;if(e===5){ke(t,4744049,0,-.045,-.31,.124,.98,.124,we/2);for(let c=0;c<10;c++)ke(t,c===3||c===8?st:me,0,-.045,.13-c*.096,.131,c===0||c===9?.108:.022,.131,we/2);for(let c of[-1,1])le(t,wt,.133*c,-.052,-.43,.019,.084,.41),le(t,Re,.101*c,.11,-.31,.032,.149,.114),le(t,it,.101*c,.12,-.25,.01,.055,.012);return le(t,Tt,0,.193,-.31,.234,.027,.114),le(t,me,0,.071,-.31,.212,.04,.17),le(t,it,0,.12,-.31,.012,.012,.012),sp(t,e)}let a=n?1.02:s?.57:e===8?1.17:e===9?.96:.84;if((e===8||e===9)&&(o=e===8?5471868:8482891),e===7){le(t,me,0,-.09,-.36,.31,.182,.69),le(t,Re,0,-.03,-.76,.216,.186,.52),ke(t,wt,0,.008,-1.098,.068,.94,.068,we/2);for(let c=0;c<9;c++)ke(t,c===7?st:Re,0,.008,-.94-c*.079,.083,.036,.083,we/2);for(let c of[-1,1])le(t,Re,c*.116,-.007,-.31,.095,.134,.465),le(t,st,c*.118,.054,-.31,.081,.024,.33),dt(t,me,[c*.112,-.128,-.51],[c*.37,-.315,-.455],.078),le(t,wt,c*.119,.104,-.46,.091,.207,.021,0,c*.3),le(t,gi,c*.121,.173,-.449,.066,.02,.012);le(t,6054988,-.241,-.105,-.415,.19,.192,.376);for(let c=0;c<6;c++)ke(t,gi,-.15-.03*c,.02,-.428,.014,.146,.014,we/2)}if(e===9){le(t,me,-.115,-.064,-.36,.19,.192,.24);for(let c=0;c<5;c++)ke(t,gi,-.083-c*.026,.024,-.389,.012,.136,.012,we/2)}if(e===8)for(let c=0;c<7;c++)le(t,9619906,0,.025,-.53-.057*c,.124,.042,.025);le(t,wt,0,-.04,-.25,.128,.14,.6),le(t,o,0,.016,-.23,.132,.089,.53),le(t,o,0,0,-.5-(a-.5)/2,.104,.119,a-.5),ke(t,Re,0,.007,-a,.031,.34,.031,we/2),ke(t,wt,0,.007,-a-.19,.049,.182,.049,we/2),r&&ke(t,me,0,-.052,-a,.032,.28,.032,we/2);for(let c=0;c<Math.floor(a*31);c++)le(t,c%5===0?Re:Tt,0,.068,-c*.031,.078,.022,.019),c>14&&le(t,wt,0,.018,-c*.031,.11,.029,.016);for(let c of[-1,1]){le(t,Re,c*.068,-.023,-.187,.018,.013,.28),le(t,Tt,c*.068,.021,-.27,.008,.046,.14);for(let l=0;l<4;l++)ke(t,wt,c*.071,-.044,-l*.129,.009,.004,.009,0,0,we/2);le(t,st,.068*c,.024,-.076,.009,.017,.062)}le(t,wt,0,.108,-.248,.127,.06,.182);for(let c of[-1,1]){le(t,me,c*.068,.022,-.109,.024,.061,.163);for(let l=0;l<5;l++)Y(t,8557474,c*.081,.032,-.075-l*.014,.004,.023,.006,-.26);for(let l of[-.048,-.154,-.211,-.318])ke(t,9016470,.082*c,.006,l,.009,.009,.009,0,0,we/2),ke(t,wt,.088*c,.006,l,.005,.004,.005,0,0,we/2)}ke(t,Re,-.072,.108,-.23,.033,.024,.033,0,0,we/2),ke(t,wt,-.089,.108,-.23,.029,.018,.029,0,0,we/2),ke(t,Re,-.1,.108,-.23,.02,.006,.02,0,0,we/2);for(let c=0;c<16;c++)Y(t,me,-.086,.108+.032*Math.cos(c*we/8),-.23+.032*Math.sin(c*we/8),.024,.006,.006,c*we/8);if(Y(t,Tt,-.104,.108,-.23,.005,.034,.005,.63),n){ke(t,Tt,0,.181,-.258,.072,.536,.072,we/2);for(let c of[0,-.48])ke(t,me,0,.181,c,.096,.137,.096,we/2);ke(t,wt,0,.181,.071,.084,.01,.084,we/2),ke(t,1323850,0,.181,.078,.071,.006,.071,we/2),ke(t,2444904,0,.181,.082,.059,.004,.059,we/2),ke(t,1386808,0,.181,.085,.055,.004,.055,we/2);for(let c=0;c<24;c++)Y(t,Re,.097*Math.sin(c*we/12),.181+.097*Math.cos(c*we/12),.039,.009,.006,.047,0,0,-c*we/12);ke(t,Tt,0,.26,-.233,.054,.096,.054);for(let c=0;c<6;c++)ke(t,Re,0,.181,-c*.015,.098,.004,.098,we/2);ke(t,gi,0,.181,-.4,.079,.016,.079,we/2)}else{for(let c of[-1,1])le(t,Tt,c*.06,.17,-.238,.018,.114,.069,0,0,c*.12);le(t,wt,0,.225,-.238,.129,.018,.069),le(t,14034197,0,.174,-.228,.006,.006,.005),le(t,Re,0,.109,-.155,.121,.058,.014),le(t,Tt,0,.109,-.147,.11,.051,.009);for(let c of[-1,1]){le(t,me,c*.023,.111,-.141,.038,.03,.007),Y(t,$t,c*.023,.111,-.136,.018,.003,.002),c>0&&Y(t,$t,c*.023,.111,-.136,.003,.018,.002);for(let l of[.096,.124,.212]){let u=l>.2?.055:.048;ke(t,Re,c*u,l,l>.2?-.202:-.141,.004,.006,.004,we/2),Y(t,wt,c*u,l,l>.2?-.198:-.137,.005,.001,.001,0,0,.5)}le(t,4213073,c*.059,.177,-.209,.016,.086,.021,0,0,c*.12),dt(t,me,[c*.044,.221,-.238],[c*.056,.205,-.238],.012,.068)}le(t,me,0,.222,-.204,.094,.014,.012);for(let c=0;c<4;c++)Y(t,c===3?me:5236931,-.012+c*.008,.131,-.14,.006,.003,.002);le(t,me,0,.09,-a+.019,.061,.072,.042)}return sp(t,e)}function rp(i,e){let t=We(i);for(let n of[-1,1])e?dt(t,me,[n*.54,-.45,-.78],[n*.75,.57,-.82],.078):dt(t,Tt,[0,-.37,-.74],[n*.5,-.31,-.66],.053),Y(t,e?me:st,.32*n,-.48,-.8,.48,.15,.28,0,0,n*.14);Y(t,me,0,-.462,-.781,.384,.284,.22,-.42),Y(t,Ys,0,-.438,-.67,.294,.182,.033,-.42);for(let n=0;n<11;n++)Y(t,n<8?7728332:it,-.12+n*.024,-.391,-.668,.017,.014,.015);return Dt(t),t}var nc;function lp(i,e){let t=navigator.maxTouchPoints>0;nc||(nc=new $l({canvas:i,antialias:!t,alpha:!1,powerPreference:"high-performance"}));let n=nc,s=new Cr,r=new gn(70,1,.046,540),o=new Cr,a=new gn(64,1,.02,5);n.autoClear=!1,n.shadowMap.enabled=!0,n.shadowMap.type=ks,n.shadowMap.autoUpdate=!1,n.shadowMap.needsUpdate=!0;let c=[13031140,8690872,13622502][e.map];s.background=new et(c),s.fog=new lo(c,[.0061,.0071,.007][e.map]);let l=new Bs([16769719,16761749,16771283][e.map],[3.02,2.36,2.03][e.map]);l.position.set(-169,[155,108,190][e.map],-118),l.castShadow=!0,Object.assign(l.shadow.camera,{left:-224,right:224,bottom:-224,top:224,near:1,far:540}),l.shadow.camera.updateProjectionMatrix(),l.shadow.bias=-18e-5,l.shadow.normalBias=.068,l.shadow.radius=2.25,l.shadow.mapSize.set(2048,2048),s.add(l,new Fr([11852031,8434431,13689855][e.map],9807804,1.42));let u=new Bs(16770761,2.7);u.position.set(-3,5,-3);let f=new Bs(9227007,1.87);f.position.set(3,1,-3),o.add(u,f,new Fr(13361919,9742524,1.15));let h=Dy(e,s),p=e.players.map((G,he)=>op(s,he%2===0)),x=Oy(s),v=e.vehicles.map(G=>By(s,G.type)),m=[0,1,2,3,5,7,8,9].map(G=>Object.assign(Hy(o,G),{slot:G})),g=[rp(o,!1),rp(o,!0),Fy(o)],y=zy(s),T=fu(),S=Vy(o,n,s),M=Gy(o),b=ap(s);b.chest.visible=!1;let d=0,_={value:0},A={value:0},E=e.players.map(()=>{let G=rn(s,"puff",7403486,0,0,0,.19,.23,.19);return G.material=new Yt({color:7403486}),G});for(let G of[...p,...v,...m,...g])G.traverse(he=>{he.isMesh&&(he.castShadow=!1,he.material.vertexColors&&Zd(he.material,h.userData.surfaces.metal,G.slot===1?_:A))});let I=$d(s,e,{box:Y,bar:dt,cyl:ke,edge:le,group:We,batch:Dt,light:it,coat:h.userData.surfaces.coat}),D=Xy(e,s,p,v),N=new Yt({color:1056305,transparent:!0,opacity:.68,depthWrite:!1});N.defines={USE_UV:""},N.onBeforeCompile=G=>{G.fragmentShader=G.fragmentShader.replace("#include <opaque_fragment>",`diffuseColor.a*=1.-smoothstep(.14,.5,length(vUv-.5));
 #include <opaque_fragment>`)};let R=[p[0],...v].map((G,he)=>{let xe=new Ct(new Ir(1,20),N);return s.add(xe),xe.rotation.x=-we/2,xe.scale.set(he?G.turret?2.25:G.tail?1.86:.96:.69,he?G.turret?3.21:G.tail?2.88:1.57:.61,1),xe.scale.multiplyScalar(1.32),xe}),B=e.med.map(G=>{let he=We(s,G.x,.29+G.y,G.z);Y(he,2447447,0,0,0,1.1,.58,.71);for(let xe of[-1,1])Y(he,$t,0,0,xe*.37,.39,.12,.04),Y(he,$t,0,0,xe*.37,.12,.39,.04);return Y(he,5766618,0,.34,0,1.12,.08,.73),Dt(he),he}),F=new Yt({color:16732430,fog:!1}),L=new Yt({color:16772454,fog:!1}),W=Array.from({length:e.players.length*4},()=>{let G=We(s),he=We(G),xe=We(G);Y(he,me,0,0,0,.43,.22,.26);for(let de of[-.13,.13])Y(he,gi,de,0,0,.048,.241,.28);Y(he,Re,0,.122,0,.19,.048,.13),vt(xe,4346433,0,0,0,.132,.152,.132),ke(xe,st,0,.055,0,.132,.042,.132),Y(xe,Re,.035,.14,0,.16,.063,.074),ic(xe,gi,-.065,.165,0,.072,.072,.072),Dt(he),Dt(xe);let $e=vt(G,it,0,.16,0,.05,.048,.05);return{m:G,pack:he,frag:xe,led:$e}}),U=Array.from({length:e.players.length*4},()=>{let G=We(s);return ke(G,me,0,.083,0,.33,.166,.33),ke(G,it,0,.161,0,.09,.03,.09),G}),K=new Ot,ie=Float32Array.from({length:2700},()=>Math.random()*56-28);K.setAttribute("position",new Kt(ie,3));let k=new wi(K,new ds({size:.059,transparent:!0,opacity:.76,depthWrite:!1}));s.add(k);let ge=rn(o,"puff",it,0,0,0,.1,.13,.16),Q=Yy(s),Se=np(s,r),De=ip(s),ze=[],Me=0,Je=Math.min(devicePixelRatio,t?1.15:1.55),Ut=0;function Ve(){n.setPixelRatio(Math.min(Je,Math.sqrt(215e4/(innerWidth*innerHeight)))),n.setSize(innerWidth,innerHeight,!1),r.aspect=a.aspect=innerWidth/innerHeight,a.updateProjectionMatrix(),r.updateProjectionMatrix()}Ve(),addEventListener("resize",Ve);function Mt(G,he){if(Se.event(G,he),G.k==="collapse"){let xe=e.huts[G.hut];for(let $e of[-1,1])Se.event({...G,k:"blast",x:xe.x+$e*xe.w*.57,z:xe.z+$e*xe.d*.4},he)}if(G.k==="blink")for(let xe=0;xe<=14;xe++){let $e=xe/14;Q.spray(G.x+(G.X-G.x)*$e,G.y+(G.Y-G.y)*$e+.72,G.z+(G.Z-G.z)*$e,xe===0||xe===14?36:5,3.2,4)}if(["ice","hit","slain","burst","blast"].includes(G.k)){let xe=G.k==="blast"||G.k==="burst",$e=xe||G.k==="slain";(G.k!=="hit"||G.i!==he)&&Q.spray(G.x,G.y,G.z,$e?30:9,xe?11:$e?6:3,xe?1:G.k==="hit"?2:0)}if(G.k==="trooper"&&Q.spray(G.x,G.y,G.z,12,3,2),G.k==="fire"||G.k==="squadFire"){let xe=new q(G.x,G.y,G.z),$e=new q(G.X,G.Y,G.Z);if(G.i===he&&G.k==="fire"){let Xe=new q(.19,-.19,-.95).applyQuaternion(r.quaternion);xe.add(Xe)}let de=dt(s,it,xe.toArray(),$e.toArray(),.016);ze.push({m:de,t:.061,first:!0})}}function se(G,he,xe,$e){let de=G.players[he],Xe=Tn(G,de),St=rr(de),mt=(xe.zoom??de.aim)&&!de.climb&&!de.reload&&!de.dead&&G.time>=0,Wt=de.shot*8;if(s.fog.density=de.ir?.002:mt&&St===1?.0035:[.005,.006,.006][G.map],++Me%100===0){let w=performance.now();Ut&&w-Ut>2650&&Je>.8&&(Je=Math.max(.79,Je-.2),Ve()),Ut=w}r.fov+=((mt?vn[St].zoom:de.tank?64:70)-r.fov)*Math.min(1,$e*20),r.updateProjectionMatrix();let In=w=>w.dead?2.8-w.dead+(G.ending||0):0,X=In(de),fn=oi((X-.09)/.78),zt=de.dead?0:Math.sin(we*de.hit/.28);r.position.set(de.x,de.y+((de.dead?1.55:gt(de)-de.y)+.017*Math.sin(de.walk))*(1-fn)+.38*fn,de.z),r.rotation.set((de.dead?de.pitch:xe.pitch)*(1-fn)+Wt*(de.tank?.048:.015)+zt*.032+fn*.14,-(de.dead?de.yaw:xe.yaw),-.76*fn+.023*zt,"YXZ");let Rt=Math.max(0,-G.time*10),be=Rt>0,Zt=nr(de);r.position.x=Zt.x,r.position.z=Zt.z,r.position.y+=Rt,r.rotation.z-=.18*(de.lean||0),be&&(r.rotation.x-=.51*oi(Rt/7),r.rotation.z=.045*Math.sin(G.time*3));let Ge=r.position.clone(),je=de.air?15:de.tank?11.9:de.ride>=0?7.7:5.9,P=!!xe.third&&!mt&&!de.dead&&T(r,xe.yaw,r.rotation.x,je,je*.275,je*.265,(w,H,te)=>{if(Math.abs(w)>Gn||Math.abs(te)>Bn||H<lt(w,te,G.map)+.19)return!1;let ne=w-Ge.x,fe=H-Ge.y,ue=te-Ge.z,ee=Math.hypot(ne,fe,ue);return ts(G,Ge.x,Ge.y,Ge.z,ne/ee,fe/ee,ue/ee,ee,.21)>=ee},$e,Math.max(8,Math.min(55,ce(de,Xe))));M.visible=be&&!P,M.rotation.z=.042*Math.sin(G.time*3),b.visible=!P&&!de.dead&&de.ride<0&&!de.prone&&!de.climb&&r.rotation.x<-.5,b.position.set(de.x,de.y+Rt,de.z),b.rotation.y=-xe.yaw,b.scale.y=de.low?.46:1;for(let w of[-1,1])b[w].rotation.x=be?.48+w*.12:w*Math.sin(de.walk)*.39+.08;De.draw(G,de,Xe),_.value=de.blend||0,Se.draw($e,G),y(G,he),h.visible=!!h.material.map.image,h.position.copy(r.position),Q.draw(G,$e),I(G,he,P,$e,n,Q.spray);for(let w of G.vehicles)if(w.type==="heli"&&w.jam>0&&w.jam>G.time){let H=3-(w.jam-G.time);for(let te of[-1,1])for(let ne=0;ne<5;ne++){let fe=H-ne*.09;if(fe<0||fe>2.56)continue;let ue=w.fxYaw+te*(.51+ne*.39),ee=(1-Math.exp(-fe*1.45))*(12+ne*1.75),re=w.fxX+Math.sin(ue)*ee,ye=w.fxZ-Math.cos(ue)*ee,O=w.fxY+(.71+ne)*fe-5.44*fe*fe;O>0&&(Q.spray(re,O,ye,5,1.34,1),Q.spray(re,O,ye,2,1.26,3),Q.flare(re,O,ye,1-fe*.31))}}x(G.bear);for(let w of G.players){let H=p[w.i],te=E[w.i];if(te.visible=w.i!==he&&!w.dead&&!w.off&&Ze(he,w.i),te.position.set(w.x,Rt+gt(w)+(w.ride>=0?2:.86),w.z),H.flag.visible=!1,H.chute.visible=be,H.chute.rotation.z=.08*Math.sin(G.time*3+w.i),w.i===he&&!P||w.off){H.visible=!1;continue}let ne=In(w),fe=oi(ne/.34),ue=oi((ne-.21)/.58),ee=oi((ne-.82)/.31),re=w.dead?0:Math.sin(w.hit/.28*we),ye=w.life%2?-1:1;H.visible=!w.tank&&!w.air&&(!w.dead||!w.fellFromAir&&ne<2.29),H.position.set(w.x,w.y+Rt+(w.ride>=0?.39:0)+.29*ue+.12*Math.sin(we*ee),w.z),H.rotation.set(1.43*ue-.13*Math.sin(we*ee),-w.yaw,ye*(.16*ue+.09*re),"YXZ"),H.scale.setScalar(1-oi((ne-1.77)/.52)),H.scale.y*=w.low?.52:w.ride>=0?.73:1-.33*fe*(1-ue),H.chest.rotation.set(.27*re-.34*(fe-ue)+.14*ue,ye*.165*re,ye*(.22*fe+.11*re));for(let O of[-1,1])H[O].rotation.x=O*Math.sin(w.walk)*.42*(1-fe)+fe*(.69-.67*ue+O*.13);if(!w.dead){let O=w.i===he?xe.yaw:w.yaw;if(H.rotation.y=-O,H.chest.rotation.z-=(w.lean||0)*.58,w.prone){H.rotation.x=-we/2,H.position.set(w.x-1.43*Math.sin(O),w.y+.305,w.z+1.43*Math.cos(O)),H.chest.rotation.x=.086;for(let ae of[-1,1])H[ae].rotation.x=.048*ae*Math.sin(w.walk)}else if(w.ride<0&&(H.chest.rotation.x+=w.pitch*.38+w.shot*.46,be))for(let ae of[-1,1])H[ae].rotation.x=.52+ae*.12}ne>.71&&H.landed!==w.life&&!w.fellFromAir&&(H.landed=w.life,Q.spray(w.x,w.y+.24,w.z,20,3.4,0))}v.forEach((w,H)=>{let te=G.vehicles[H];w.visible=!te.respawn&&(P||te.driver!==he),w.position.set(te.x,te.y,te.z),w.rotation.y=-te.yaw,w.turret&&(w.turret.rotation.y=te.driver>=0?te.yaw-G.players[te.driver].yaw:0,w.gun.rotation.x=te.driver>=0?Ye(G.players[te.driver].pitch,-.38,.78):0),w.rotor&&(w.rotor.rotation.y+=$e*(te.driver<0?.16:21),w.tail.rotation.x+=$e*27)}),R.forEach((w,H)=>{let te=H?v[H-1]:p[Xe.i];w.visible=te.visible,w.position.set(te.position.x,(H?lt(te.position.x,te.position.z,G.map):Xe.y)+.044,te.position.z),w.rotation.z=te.rotation.y}),(D(G,de,Xe,$e)||Xe===de)&&(R[0].visible=!1);for(let w=0;w<B.length;w++)B[w].visible=!G.med[w].cool;W.forEach(({m:w,pack:H,frag:te,led:ne},fe)=>{let ue=G.bombs[fe];if(w.visible=!!ue,!ue)return;H.visible=ue.sticky,te.visible=!ue.sticky,w.position.set(ue.x,ue.y,ue.z);let ee=G.vehicles[ue.mount];w.rotation.set(ee?we/2:ue.rest?0:G.time*9,ee?-ee.yaw+Math.atan2(ue.u,ue.w):0,0,"YXZ"),ne.scale.setScalar(.049+.019*Math.cos(G.time*19)),ne.material=de.ir?L:qs.get(it)}),U.forEach((w,H)=>{let te=G.traps[H];if(w.visible=!!te,te){let ne=G.doors[te.door];w.position.set(te.x,te.y,te.z),w.scale.set(ne&&ne.w<1?1.4:1,1,ne&&ne.d<1?1.4:1),w.children[0].material=de.ir?F:qs.get(me),w.children[1].material=de.ir?L:qs.get(te.i===he?it:st)}}),k.position.copy(r.position);for(let w=0;w<ie.length;w+=3)ie[w]+=$e*.89,ie[w+1]-=$e*2.2,ie[w]>28&&(ie[w]=-28),ie[w+1]<-28&&(ie[w+1]=28);if(K.attributes.position.needsUpdate=!0,ze=ze.filter(w=>w.first?(w.first=!1,!0):(w.t-=$e)>0?!0:(s.remove(w.m),!1)),g[0].visible=de.ride>=0&&!de.air&&!de.tank&&!mt,g[1].visible=de.air&&!mt,g[2].visible=de.tank,g[2].barrel.visible=!mt,g[2].barrel.position.z=Wt*.23,g[2].position.y=Wt*.016+Math.sin(G.time*18)*(G.vehicles[de.ride]?.speed||0)*23e-5,P||be)for(let w of g)w.visible=!1;d+=(Math.min(1,Math.hypot(xe.s||0,xe.m||0))*(xe.run?1.75:1)-d)*Math.min(1,$e*10),m.forEach(w=>{let H=w.slot;if(w.visible=!P&&!be&&H===St&&!de.dead&&!de.climb&&!(mt&&H===1),!w.visible)return;let te=Math.sin(we*de.reload/vn[St].load);if(w.position.set(mt?0:.273+.012*Math.sin(de.walk/2),mt?H===5?-.12:-.174:(H===1||H===5?-.344:-.301)+.009*Math.sin(de.walk)-.25*te,(mt?-.33:H===1?-.52:-.411)+.049*Wt),w.rotation.set((mt?0:.056)+Wt*.088-te*.26,mt?0:.141+.24*te,(mt?0:.028)-te*.93),ky(w,St,de,$e,Un(G,de)),St===7){w.position.set(0,mt?-.174:-.311-.34*Ye((de.cd-.35)/.48,0,1)-te*.17,mt?-.38:-.49+Wt*.093),w.rotation.set(Wt*.094,0,0);return}mt||(w.position.y+=.005*Math.sin(G.time*2.55)+.014*d*Math.sin(de.walk*2)+.31*te-.21*oi((-xe.pitch-.58)/.64),w.position.x+=.027*d*Math.cos(de.walk)-.18*te,w.rotation.z+=.032*d*Math.cos(de.walk)+.16*(de.lean||0))}),ge.visible=!P&&!be&&Wt>.59&&!mt&&!de.tank&&!de.air&&!de.dead,ge.visible&&(ge.scale.setScalar(St===7?.32:.124),ge.position.set(St===7?0:.113,St===7?-.267:-.236,St===7?-2.15:-1.47),ge.rotation.z=Math.random()*we),!kn(G,de)&&(S.draw(G.vehicles[de.ride],de.ride>=0&&!mt&&!P,$e,r.aspect),n.clear(),n.render(s,r),n.clearDepth(),n.render(o,a))}return{event:Mt,draw:se,dispose(){removeEventListener("resize",Ve),l.shadow.dispose(),S.dispose(),Se.dispose(),De.dispose(),F.dispose(),L.dispose();for(let G of[s,o])G.traverse(he=>{he.geometry&&![...tc.values()].includes(he.geometry)&&he.geometry.dispose(),he.material&&(he.material.map?.dispose(),he.material.dispose())});h.userData.surfaces.dispose(),qs.clear(),n.renderLists.dispose()}}}function Wy(i){let e=We(i),t=We(e);vt(t,yn,0,1.96,0,.98,1.12,.72),vt(t,10206933,0,1.92,-.24,.76,.86,.57),vt(t,yn,0,2.84,-.23,.74,.74,.66),vt(t,2639713,0,2.88,-.71,.53,.42,.28),vt(t,me,0,2.66,-.85,.37,.23,.16);for(let n of[-1,1]){vt(t,it,n*.227,2.97,-.957,.116,.054,.049,0,0,n*.28),zo(t,$t,n*.68,3.41,-.1,.18,.78,.18,0,0,-n*.54),zo(t,yn,n*.198,2.69,-1,.076,.21,.071,we),vt(t,yn,n*.222,3.12,-.91,.292,.078,.106,0,0,n*.22);let s=We(e,n*.85,2.41,-.07),r=We(e,n*.45,1.13,0);vt(s,yn,.18*n,-.33,0,.47,.72,.47,0,0,n*.34),vt(s,yn,.29*n,-.98,-.21,.45,.59,.47,.3),vt(s,4350329,.28*n,-1.4,-.36,.32,.32,.37);for(let o=0;o<4;o++)rn(s,"peak",yn,n*.56,-.41-o*.24,-.1,.19,.52,.26,0,0,we+n*.36);vt(r,$t,0,-.38,0,.36,.7,.38),vt(r,4809337,0,-.92,-.14,.4,.24,.53),Dt(r),Dt(s),e["arm"+n]=s,e["leg"+n]=r}return Dt(t),e}function Xy(i,e,t,n){let s=i.doors.map(x=>{let v=We(e,x.x,0,x.z);x.d>x.w&&(v.rotation.y=we/2),Y(v,2704216,0,1.5,0,4,3,.46);for(let m of[-1,1]){for(let g=0;g<10;g++)Y(v,Re,0,.14+.29*g,m*.24,3.92,.21,.06);Y(v,st,0,1.53,m*.28,3.97,.46,.09);for(let g=-1;g<=1;g++)Y(v,$t,g*.54,1.54,m*.34,.21,.45,.05,0,0,-.36);Y(v,me,1.36*m,1.52,m*.34,.44,.76,.09),Y(v,it,1.36*m,1.68,m*.41,.29,.21,.07)}return Dt(v).castShadow=!1,v}),r=i.caves[1];for(let x of[-1,1]){let v=We(e,r.x,4.98,r.z+x*(r.d+.3));Y(v,me,0,0,0,2.44,1.71,.26);for(let m of[-1,1])Y(v,it,m*.27,.28,0,.14,.8,.34,0,0,-m*.76),zo(v,yn,m*.9,.47,0,.19,1.42,.21,0,0,-m*.32);Y(v,it,0,-.35,0,.14,.77,.34),Dt(v)}let o=Wy(e),a=We(e);ke(a,16760631,0,0,0,.29,.28,.29,0,0,we/2),Y(a,16762188,0,.11,-.41,.26,.18,.53),Y(a,me,0,.21,-.32,.16,.02,.16),ic(a,it,0,0,.34,.27,.27,.27,0,we/2);let c=ic(a,it,0,0,0,1.24,1.24,.38,we/2),l=new Yt({color:16733975,fog:!1}),u=new Yt({color:12972285,transparent:!0,opacity:.115,depthWrite:!1}),f=new Yt({transparent:!0,opacity:.31,depthWrite:!1});f.onBeforeCompile=x=>{x.vertexShader=`varying vec3 panel;
`+x.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
panel=position;`),x.fragmentShader=`varying vec3 panel;
`+x.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
   vec2 p=floor((panel.xy+panel.z*vec2(.57,.72))*23.)*.72;
   float m=sin(p.x+sin(p.y*1.7))+cos(p.y+cos(p.x*2.));
   diffuseColor.rgb=m<-.93?vec3(.16,.24,.32):m<.36?vec3(.47,.61,.71):vec3(.85,.93,.99);`)};let h=ke(e,st,0,0,0,.044,5.35,.044);function p(x,v){x.special!==v&&(x.special=v,x.traverse(m=>{m.isMesh&&(m.normalMat??(m.normalMat=m.material),m.material=v||m.normalMat)}))}return(x,v,m,g)=>{let y=x.whistle;if(a.visible=y.owner===-1,a.visible&&(a.position.set(y.x,y.y+1.22+.13*Math.sin(x.time*3),y.z),a.rotation.y=x.time*1.8,c.rotation.x=we/2+.3*Math.sin(x.time*3)),s.forEach((M,b)=>{M.position.y+=((x.doors[b].open?3.05:0)-M.position.y)*Math.min(1,g*18),M.visible=!x.doors[b].broken&&M.position.y<2.94}),o.visible=!!x.yeti,x.yeti){let M=x.yeti,b=M.fall?1.15-M.fall:0,d=oi(b/.74);o.position.set(M.x,M.y+.057*Math.sin(M.walk*2)+.65*d,M.z),o.rotation.set(d*1.48+M.hit*.63,-M.yaw,.13*d,"YXZ"),o.scale.setScalar(1-oi((b-.78)/.37));for(let _ of[-1,1])o["leg"+_].rotation.x=_*.62*Math.sin(M.walk),o["arm"+_].rotation.x=M.swing?1.3+1.23*Math.sin(we*(1-M.swing/.67)):M.cd>.96?1.6*(M.cd-.96)/.29:-_*.62*Math.sin(M.walk)+.32}let T=v.climb?.rope?v.climb:m.climb?.rope?m.climb:null;h.visible=!!T,T&&(h.scale.y=x.roofs[T.n].h+.8,h.position.set(T.x+.41,h.scale.y/2,T.z));let S=Is(v,m);for(let M of x.players){let b=!Ze(M.i,v.i)&&Is(v,M);p(t[M.i],v.ir&&!Ze(M.i,v.i)?l:b?M.blend>=1?f:u:null)}return p(o,v.ir||x.yeti?.hit>.135?l:null),n.forEach((M,b)=>p(M,v.ir&&x.vehicles[b].driver>=0?l:null)),S}}function qy(i,e,t,n){let s=[],r=[],o=137+t.map*11,a=()=>(o=Math.imul(o,1664525)+1013904223>>>0)/4294967296,c=[5465210,5464950,6649742,4280679,8885930],l=[3178394,2135988,4750230,6527152,3167088],u=[14479615,16121087,13229807,10864863],f=[1981268,2378080,2315633,1060427],h=T=>T[Math.floor(a()*T.length)];function p(T,S,M,b){let d=new et(b===l?2389401:b===f?1458535:8950426);for(let _ of[T,S,M])s.push(..._),r.push(d.r,d.g,d.b)}function x(T,S,M,b,d){a()>.5?(p(T,S,M,d),p(T,M,b,d)):(p(T,S,b,d),p(b,S,M,d))}for(let T of t.caves){let A=function(D){let N=Math.abs(D)/b,R=10+14*(1-N),B=Math.abs(D)<5,F=d-.35+a()*.77,L=(K,ie)=>[S+K*_,ie,M+D],W=5.58+a()*.25,U=(B?9.26:5.58)+a()*.25;return[L(-W,-1),L(-W,2.3+a()*.8),L(-W+.8+a()*.7,4.72+a()*.4),L(-2,5.55+a()*.4),L(1,5.8+a()*.27),L(U-1.5,4.64+a()*.73),L(U,2.65+a()*.53),L(U,-1),L(F,-3),L(F,4.5+a()*2.2),L(F-1.4,R*.68+a()*2),L(F*.56,R*.86+a()*2.3),L(-1.5+3*a(),R+a()*2),L(-F*.57,R*.81+a()*2),L(-F+1.7,R*.67+a()*2),L(-F,4.5+a()*2.2),L(-F,-3)]},{x:S,z:M,d:b,w:d,j:_}=T,E=[-b,-b+1.6,-b+4,-10,-7,-5.1,-4.9,-2,1,3,4.9,5.1,8,11,b-3,b-1.3,b],I;for(let D of E){let N=A(D);if(I)for(let R=0;R<16;R++){let B=R<7?R===0||R===6?l:f:R>=10&&R<=13?u:c;x(I[R],I[R+1],N[R+1],N[R],B)}if(Math.abs(D)===b){let R=Math.sign(D);for(let[B,F,L,W,U]of[[0,1,15,16,c],[1,2,14,15,l],[2,3,13,14,l],[3,4,12,13,l],[4,5,11,12,l],[5,6,10,11,l],[6,7,8,9,c]])x(N[B],N[F],N[L],N[W],U);p(N[6],N[9],N[10],l);for(let B=-4;B<=4;B+=.57){let F=.34+a()*1.04;rn(e,"peak",9366271,S+B,5.76-.044*B*B-F*.48,M+D,.17,F,.15,we)}for(let B of[-1,1]){Y(e,me,S+B*5.01,1.14,M+D+R*.54,.22,2.4,.22),Y(e,st,S+B*5.01,.92,M+D+R*.54,.246,.26,.25),Y(e,4648959,S+B*5.01,2.11,M+D+R*.54,.3,.86,.31);for(let F=0;F<4;F++)rn(e,"puff",yn,S+B*(6.5+F*1.89),.18,M+D+R*.34,1.8,.41+a()*.6,1.2);for(let F=0;F<3;F++)rn(e,"puff",yn,S+B*(1+F*2.55),N[12+B*F][1]-.47,M+D,2.3,.7,1.5)}}I=N}for(let D of[-1,1]){let N=S+D*4.25,R=M+D*b*.48;Y(e,3297386,N,1.13,R,2.87,2.28,3.72);for(let B=0;B<6;B++)rn(e,"puff",h(l),N+a()*.64-.32,1.13+a()*.53,R+a()-.5,1.62,1.55,1.96,a()*.25,a()*.33);rn(e,"puff",9620447,N,2.54,R,1.42,.4,1.72,0,.09);for(let B of[-b+5.8,-3.1,2.1,b-4.1]){let F=Math.abs(B)<5&&D===_?9:5.33;for(let L=0;L<4;L++){let W=.54+a()*1.96;rn(e,"peak",L%2?5693167:4687295,S+D*(F-.28),W*.38,M+B+L*.35,.29,W,.29,0,.3,D*.23)}}for(let B=0;B<7;B++)Y(e,6351610,S+D*2.1,.018,M+(B-3)*b*.28,.13,.025,.77)}}let v=new Ot;v.setAttribute("position",new ot(s,3)),v.setAttribute("color",new ot(r,3));let m=Xh(v);m.computeVertexNormals();let g=new Zn({side:sn,vertexColors:!0});n(g,"ridge");let y=new Ct(m,g);y.castShadow=y.receiveShadow=!0,i.add(y)}function oi(i){return i=Ye(i,0,1),i*i*(3-2*i)}function Yy(i){let t=new Float32Array(660),n=new Float32Array(660);t.fill(-999);let s=new Ot;s.setAttribute("position",new Kt(t,3)),s.setAttribute("color",new Kt(n,3));let r=new wi(s,new ds({vertexColors:!0,size:.16,transparent:!0,opacity:.93,depthWrite:!1}));r.frustumCulled=!1,i.add(r);let o=0,a=Array.from({length:220},()=>({t:0}));function c(T,S,M,b,d,_){for(let A=0;A<b;A++){let E=o++%220,I=a[E],D=Math.random()*we*2,N=d*(.27+.73*Math.random());t.set([T,S,M],3*E),I.x=Math.sin(D)*N,I.z=Math.cos(D)*N,I.y=(Math.random()-.1)*d,I.t=_===3?.42:_===2?.18:.32+Math.random()*.41,I.g=_===3?-1:12,n.set(_===4?[.05,.8,1]:_===3?[.7,.79,.9]:_===0?[.74,1,1]:A%3?[1,.43,.04]:[1,1,.68],3*E)}}let l=new Ot,u=new Float32Array(60),f=new Float32Array(20);l.setAttribute("position",new Kt(u,3)),l.setAttribute("power",new Kt(f,1));let h=new wi(l,new an({blending:qi,transparent:!0,depthWrite:!1,vertexShader:`attribute float power;varying float strength;
  void main(){
   vec4 pt=modelViewMatrix*vec4(position,1.);
   gl_Position=projectionMatrix*pt;gl_PointSize=clamp(600./max(1.,-pt.z),6.,92.);
   strength=power;
  }`,fragmentShader:`varying float strength;
   void main(){
    vec2 v=gl_PointCoord-.5;float d=length(v);
    float glow=pow(max(0.,1.-2.*d),3.);
    float tail=pow(max(0.,1.-abs(v.x*v.y)*84.),5.)*glow;
    gl_FragColor=vec4(vec3(1.,.35,.055)*glow+vec3(1.,.86,.55)*tail,strength);
   }`}));h.frustumCulled=!1,h.visible=!1,i.add(h);let p=0;function x(T,S,M,b){u.set([T,S,M],p*3),f[p++]=b,l.attributes.position.needsUpdate=l.attributes.power.needsUpdate=!0,l.setDrawRange(0,p),h.visible=!0}let v=Array.from({length:6},()=>vt(i,it,0,0,0,.31,.31,.31)),m=Array.from({length:6},()=>{let T=We(i);ke(T,me,0,0,0,.2,1.96,.2),zo(T,st,0,-1.24,0,.21,.58,.21,Math.PI),ke(T,it,0,.76,0,.215,.18,.215),zo(T,it,0,2.6,0,.17,3.2,.17);for(let S=0;S<2;S++)Y(T,Re,0,.78,0,.85,.46,.065,0,S*Math.PI/2);return Dt(T),T}),g=Array.from({length:12},()=>{let T=new Ct(new zs(.92,1,40),new Yt({color:16740898,transparent:!0,depthWrite:!1,side:sn}));return i.add(T),T.rotation.x=-Math.PI/2,T}),y=[0,1].map(()=>{let T=We(i),S=new Ct(new Os(Gn,Gn,43,60,1,!0),new Yt({transparent:!0,depthWrite:!1,side:sn,color:7724799}));T.add(S),S.position.y=18;let M=ic(T,it,0,.56,0,1,1,1,we/2);M.geometry=new Dr(Gn,.11,5,72);let b=new Ot,d=new Float32Array(5400);for(let A=0;A<d.length;A+=3){let E=Math.random()*we*2,I=Math.sqrt(Math.random())*Gn;d[A]=I*Math.sin(E),d[A+1]=Math.random()*44-4,d[A+2]=I*Math.cos(E)}b.setAttribute("position",new Kt(d,3));let _=new wi(b,new ds({color:12516095,size:.31,transparent:!0,depthWrite:!1}));return T.add(_),{root:T,squall:_,band:S,rim:M,points:d}});return{spray:c,flare:x,draw(T,S){p=0,h.visible=!1;let M=0,b=0;for(let d of T.barrages)for(let _ of d.shots){let A=_.at-T.time;if(A<=0)continue;let E=g[b++];if(E.visible=!0,E.position.set(_.x,_.y+.09,_.z),E.scale.setScalar(Math.max(.8,Math.min(3,A*2.4))),E.material.opacity=.56+.27*Math.sin(A*9),A>1.12)continue;let I=m[M++],D=d.i?-1:1;I.visible=!0,I.position.set(_.x+A*12*D,_.y+1.3+A*58,_.z+A*8),I.rotation.set(.137,0,-D*.204),c(I.position.x,I.position.y+2,I.position.z,3,1.3,3)}for(;M<m.length;M++)m[M].visible=!1;for(;b<g.length;b++)g[b].visible=!1;v.forEach((d,_)=>{let A=T.rockets[_];d.visible=!!A,A&&(d.position.set(A.x,A.y,A.z),c(A.x,A.y,A.z,4,1.25,3))}),y.forEach(({root:d,squall:_,band:A,rim:E,points:I},D)=>{let N=T.storms[D];if(d.visible=!!N,!N)return;d.position.set(N.x,N.y,N.z);let R=N.timer>0?.18:.95,B=oi((N.timer+4)/.54);E.position.y=.53+.3*Math.sin(T.time*7),A.material.opacity=(R*.58+.035*Math.sin(T.time*9))*B,_.rotation.y+=S*(.62+R*2.5),_.material.opacity=R*B;for(let F=1;F<I.length;F+=3)I[F]-=S*(8+R*37),I[F]<-4&&(I[F]+=44);_.geometry.attributes.position.needsUpdate=!0}),a.forEach((d,_)=>{d.t<=0||(d.t-=S,d.y-=S*d.g,t[_*3]+=d.x*S,t[_*3+1]+=d.y*S,t[_*3+2]+=d.z*S,d.t<=0&&(t[_*3+1]=-999))}),s.attributes.position.needsUpdate=s.attributes.color.needsUpdate=!0}}}var Jh=Wu(),$=i=>document.getElementById(i),on=0,Ki=0,_e=0,ht,jt=!1,Wn=!1,Hn=!1,z,Ks,Kn=!1,rc,Vo=0,Js=0,Kh=0,oc=0,Ci=0,Xr=0,Bo=0,cp=0,hp,Yr=!0,un,ko,$n,Yh,ai=0;function cc(i,e){try{return e!==void 0&&localStorage.setItem("whiteout-"+i,String(e)),localStorage.getItem("whiteout-"+i)}catch{return null}}var bs=Number(cc("level"))||0;sr[bs]||(bs=0);function dp(){return Pt("difficulty","Bot difficulty <span>"+sr[bs].name+" &nbsp; \u203A</span>","difficulty")}function pp(){bs=(bs+1)%sr.length,cc("level",bs)}var Pi=!1,$h=0,Ho=Ku(),$i=!1,Xo=()=>Wn&&!Hn&&!Pi&&!$i;function Ii(i){let e=$("network");if(!i){Pi&&(Xn.clear(),Js=Vo=0,rc=performance.now()),Pi=!1,e.hidden=!0;return}if(Pi&&$("netTitle").textContent===i)return;$s(),Pi=!0,Xn.clear(),$n&&($n.gain.value=0),document.exitPointerLock?.(),e.hidden=!1,$("netTitle").textContent=i;let t=!_e&&ht?.url;$("netHint").textContent=_e?"Keep both game tabs in front. The host must keep this room open.":(Wn?"Your score and positions are saved in this tab. ":"")+"Keep this tab open. Your friend can reopen the original invite and tap Join match.",$("netAction").hidden=!_e&&!t,$("netAction").textContent=_e?"Retry connection":"Copy same invite",$("netAction").onclick=async()=>{if(_e){location.reload();return}if(ht)try{await navigator.clipboard.writeText(ht.url),$("netAction").textContent="Copied!"}catch{prompt("Copy this invite",ht.url)}},$("netLeave").onclick=Li}var Xn=$u(Xo,vs,uc,eu),Oe=Xn.state;du(Oe,"whiteout",Xo,kt);function mp(i){Oe.rightStick=i,$("touch").classList.toggle("mirror",i)}mp(cc("stick")==="right");function kt(i){$("notice").textContent=i,clearTimeout(hp),hp=setTimeout(()=>$("notice").textContent="",2600)}function qo(){if(!un){let i=window.AudioContext||window.webkitAudioContext;if(!i)return;un=new i,Yh=un.createBuffer(1,Math.floor(un.sampleRate*.55),un.sampleRate);let e=Yh.getChannelData(0);for(let t=0;t<e.length;t++)e[t]=Math.random()*2-1;ko=un.createOscillator(),ko.type="triangle",$n=un.createGain(),$n.gain.value=0,ko.connect($n).connect(un.destination),ko.start()}un.resume().catch(()=>{})}function pt(i,e,t,n,s=!1){if(!un||!Yr)return;let r=un.currentTime,o=un.createGain(),a=s?un.createBufferSource():un.createOscillator();if(s){a.buffer=Yh;let c=un.createBiquadFilter();c.frequency.value=i,c.frequency.exponentialRampToValueAtTime(e,r+t),a.connect(c).connect(o)}else a.frequency.value=i,a.frequency.exponentialRampToValueAtTime(e,r+t),a.connect(o);o.gain.value=n,o.gain.exponentialRampToValueAtTime(1e-4,r+t),o.connect(un.destination),a.start(),a.stop(r+t)}function gp(){Yr=!Yr,$("audio").textContent="Sound "+(Yr?"on":"off"),pt(800,300,.1,.12)}function Pt(i,e,t=""){return'<button id="'+i+'" class="'+t+'">'+e+"</button>"}function Ss(i,e,t){$("veil").hidden=!1,$("panel").innerHTML="<small>Whiteout &nbsp; / &nbsp; Adult Mode</small><h3>"+i+"</h3>"+e,$("panel").scrollTop=0;for(let[n,s]of Object.entries(t))$(n)&&($(n).onclick=()=>{qo(),s()})}function Li(){$s(),Jh(un,null,0),Ii(""),Wn=!1,Hn=!1,ht?.close(),ht=null,_e=0,jt=!1,ai=0,$n&&($n.gain.value=0),Ks?.dispose(),Ks=null,z=null,Xn.clear(),document.exitPointerLock?.(),$("hud").hidden=$("veil").hidden=!0,$("home").hidden=!1,$("panel").replaceChildren(),history.replaceState(null,"",location.href.split("#")[0])}function jh(i){let e=_e&&location.hash.match(/^#join=([0-9a-f]{32})$/)?.[1];Li(),e&&history.replaceState(null,"","#join="+e),Ss("Match interrupted",'<p id="reason"></p>'+(e?Pt("retry","Retry same invite","hot"):"")+Pt("okay","Main menu",e?"flat":"hot"),{retry:()=>yp(e),okay:Li}),$("reason").textContent=i}function xp(i=Li){Ss("Field manual","<p><b>Frost vs Ember</b> One host and up to five guests. The lobby alternates teams. Mint diamonds mark teammates and friendly fire is off. Eliminations ends at 7 team kills. In Hold Centre, stand inside A on foot for 60 total seconds. Both teams inside stops the clock. Vehicles and reinforcements cannot capture. Voice is team-only with three or more players. In a duel both players can talk. Switch maps in the match setup. Follow the blue cave symbols on your map to find tunnels through the mountains. Each has two exits and a field kit. Try Relaxed in solo training for a slower opponent.</p><p><b>Armories \xB7 W on map</b> Each teal-striped building has two sliding doors. Use E or tap the prompt to open or close. Stand to shoot through the windows, crouch to hide. A green kit behind the partition heals you. Take the Aurora 18 marksman rifle or Tempest 60 machine gun from the blue case. Tap ammo to cycle back to your loot after the shotgun. Your original class skill stays with you. Weapon cases restock in 30 seconds.</p><p><b>Demolition</b> A planted C4, two direct tank shells or eight Atlas hits bring down an armory. Grenades and artillery also damage it. The roof and walls stay down for the round. Climbable bunkers and towers are reinforced.</p><p><b>Atlas 12 \xB7 G on map</b> Look left of spawn near the sled or in the inner bunkers for the gold case. Take it with E, then use Y or Mount to brace it. Fire either button. Press Y or Pack before moving. You can carry it up ladders. Cases restock in 45 seconds.</p><p><b>Flares \xB7 B</b> Each helicopter carries one set until it is destroyed and rebuilt. Tap Flares on a missile warning to divert incoming rockets and break locks for 3 seconds.</p><p><b>View \xB7 K</b> Switch between first and third person. Aim to use your sights. Hold comma or period to lean around a corner. L toggles prone for a steady shot. On touch, tap 1P or 3P, the lean arrows or Prone. Tap again to cancel.</p><p><b>WASD</b> move \xB7 Shift sprint \xB7 C crouch \xB7 T map \xB7 M voice \xB7 P menu. Click to aim with your mouse. Left click or F fires. Right click or Z zooms. R reloads.</p><p><b>E</b> operates striped bunker doors, orange ladders and vehicles. E also returns you to the ladder from a roof. The helicopter climbs automatically. Exit over open ground.</p><p><b>1\u20134</b> switch weapon. B uses its skill. Rifle rushes, sniper rappels within 12 m of a bunker, tower or crane, SMG camouflages until hit or firing, shotgun grants armour. I or IR activates infrared for 9 seconds. Spot warm targets and devices, plus enemy boot prints within 36 m. Yellow prints cool to red, then fade after 10 seconds. Walls and active whiteouts block the view.</p><p><b>Climb \xB7 E</b> Walk within 6 m of a bunker, signal tower (\u271B) or orange crane (C). Tap Climb once. You automatically line up and go up. Tap Descend anywhere on top. The Lynx extends the range to 12 m with B or Rappel, even beside a door. Try the practice button in the solo pause menu.</p><p><b>Drift Terminal \xB7 C</b> The four orange cranes have ladders on both sides and a guarded platform above the cab. Crouch behind the ledge and stand to shoot. The signal towers on all three maps work the same way.</p><p><b>Lynx 6 \xB7 Snow camo</b> Stand still outdoors or on a snowy roof for 1.25 seconds. Your rifle turns white. Stay scoped to watch the approaches. Movement, reloading, firing or damage breaks cover. Enemies within 6 m, infrared and tracking beacons can spot you.</p><p><b>Grenade \xB7 6</b> Throw along your aim. Aim higher for distance. It explodes on contact with a rival or vehicle, or after 1.8s. A wall can shield you from the blast.</p><p><b>C4 \xB7 7</b> Face a tank, helicopter or sled and throw from close range. Check for the vehicle name on Detonate. Tap again or press 7 to destroy it, even after it moves. You can also stick C4 to the ground or a wall and wait for a rival. Charges disappear when you die. Green + restores your two grenades and one C4.</p><p><b>G or Kit</b> cycles devices. Use Q or tap the device name to place one at your feet. Devices arm in 1.2s and last up to 75s. Only you see the blue diamond. Rivals can spot the small device on the ground, find it with IR or shoot it. Green + refills your kit and health.</p><p><b>Arc snare</b> Within 3.6 m, deals 58 damage before armour and slows for 3.2s. Place it beyond a doorway.<br><b>Tracker beacon</b> Within 9 m, reveals the enemy on your map for 9s.<br><b>Ice trap</b> Freezes movement for 3s within 3.6 m.<br><b>Echo decoy</b> Mimics gunfire on enemy radar with a red dot every 3s. Place it and move away. It can distract the solo bot.<br><b>Door charge</b> Rig a closed striped door for 70 damage. Leave by the other exit.</p><p><b>Voice chat</b> To opt in, tap Mic off or press M and allow microphone access. Speak in turn. You shows your input and the second meter shows incoming audio. Tap Enable audio if prompted. Tap Voice live or press M to mute. After a reconnect, both players must opt in again.</p><p><b>Polar bear</b> A roaming bear occasionally leaves a cave. Gunfire draws it toward either team. Its swipe slows and takes up to 15 HP, but cannot eliminate you. Shoot to scare it away or climb to safety.</p><p><b>Secret whistle</b> Search the outer valley or ridge. A gold star appears nearby. Walk over the whistle, then press H to send the Abominable Snowman after your rival. It emerges from the gold Y cave every time. Shoot it for 120 damage or sidestep its raised arms.</p><p><b>Blink \xB7 J</b> On foot, tap Blink or press J to teleport up to 24 metres in your movement direction. Stand still to jump forward. If blocked, it searches nearby for a clear landing. It clears ice and snares, works in a whiteout and leaves a brief blue trail. Recharges in 30 seconds.</p><p><b>Armour</b> The tank is on the T pad to the left of spawn, past the sled. Board using E or Ride. Aim to steer, zoom with Z or Aim, and fire the main gun with either Fire button. Tank hull 480 HP, helicopter 320, sled 100. Hull absorbs damage first. Destruction eliminates the driver. Pad timers are 60, 45 and 30 seconds respectively, independent of respawns.</p><p><b>Reinforce \xB7 U</b> Tap the map to select a drop zone for three allies. They land on clear ground, pursue the opponent and fight for up to 65 seconds. Blue triangles mark your squad. Enemy troopers can be shot. Only player eliminations score. One distracts while two flank. The team shares a 90-second cooldown.</p><p><b>Napalm \xB7 N</b> Earn a charge at four eliminations in a row. Place a 34 m fire line on the map. After 2.4 seconds it burns for 9 seconds. Escape sideways, use Blink or take shelter. Try it in the solo pause menu.</p><p><b>Artillery \xB7 X</b> Each player starts with six missiles in one salvo. Tap Artillery or press X for a snapshot of the opponent. Drag the orange circle to aim or use the arrow keys. Tap Fire 6 missiles or press Enter. The match keeps running. Your marker refreshes on reopening after 15s. The first missile lands 3.2s after launch. Move out of the circle or shelter in a bunker or cave. Artillery recharges in 75s per team.</p><p><b>Blizzard strike \xB7 V</b> Earn a strike every three eliminations in a row. One charge can be saved through a respawn. Press V or tap Blizzard to mark the enemy\u2019s current location. The storm hits after 3 seconds. It blinds the target for up to 4 seconds, including infrared and radar. Try the escape drill in the solo pause menu. Leave the 16 m circle or get under a bunker or cave roof.</p><p><b>Frostbite \xB7 5</b> On foot, press 5 or tap Launcher when the helicopter takes off. Keep it in the crosshairs and hold Fire through lock. Two direct hits bring down a fresh helicopter. Press 5 again to switch back. If you\u2019re flying, break sight behind a peak or land over clear snow with E.</p><p><b>Touch</b> Hold either Fire button and drag to aim. In the pause menu, tap Move stick to change sides. With the stick on the right, drag left to look. Tap the weapon to switch and Kit to change devices. Tap the device to deploy it. Use handles doors, loot, ladders and vehicles.</p>"+Pt("back","Back","hot"),{back:i})}function Ms(){let i=vn.slice(0,4).map((n,s)=>Pt("gun"+s,n.name,Ki===s?"selected":"")),e={back:Li,difficulty:()=>{pp(),Ms()},go:()=>jt?Wo():Zy()},t="";_e?t="<p>"+jn[on]+" \xB7 "+gc[on]+"</p>":t='<small>Choose map &nbsp; \xB7 &nbsp; 400 \xD7 176 m</small><div class="mapGrid">'+jn.map((s,r)=>(e["pick"+r]=()=>{on=r,Ms()},'<button id="pick'+r+'" class="sector '+(on===r?"selected":"")+'" aria-pressed="'+(on===r)+'"><canvas aria-hidden="true" width="400" height="176" id="sector'+r+'"></canvas><b>'+s+"</b></button>")).join("")+'</div><p class="sectorDesc">'+gc[on]+"</p>";for(let n=0;n<4;n++)e["gun"+n]=()=>{Ki=n,Ms()};_e||(t+='<div class="row rules">'+Pt("kills","Eliminations",zn?"":"selected")+Pt("hold","Hold centre",zn?"selected":"")+"</div>",e.kills=()=>{zn=!1,Ms()},e.hold=()=>{zn=!0,Ms()}),t+='<p class="brief">'+(zn?"Hold the centre on foot for 60 seconds total. Both teams inside stops the clock.":"First team to 7 eliminations wins. Shooting reinforcements earns no points.")+"</p>",_e&&(e.go=()=>{ht.send({type:"ready",gun:Ki}),Qh("Ready","Waiting for the host to start.")}),Ss(_e?"Join match":jt?"Solo training":"Private match",t+(jt?dp():"")+'<small>Starting weapon</small><div class="row">'+i.slice(0,2).join("")+'</div><div class="row">'+i.slice(2).join("")+'</div><p class="perk"><b>'+vn[Ki].type+" &nbsp; / &nbsp; "+sa[Ki]+"</b>"+ku[Ki]+"</p>"+Pt("go",_e?"Ready up":jt?"Deploy":"Create invite","hot")+Pt("back","Cancel","flat"),e),_e||Ju()}function Qh(i,e){Ss(i,"<p>"+e+"</p>"+Pt("cancel","Cancel"),{cancel:Li})}var hc=()=>zn?"Hold the centre \xB7 60s":"Eliminations \xB7 First to 7",zn=!1,qr=new Map,Ri=[],xi=[],ac=[],Go=0;function sc(){let i=[...qr].sort((s,r)=>s[0]-r[0]),e=i.length&&i.every(([,s])=>s!=null),t=(s,r)=>'<div class="seat '+(s%2?"ember":"")+'"><b>'+Qs(s)+"</b><span>"+(s===0?"Host":r==null?"Choosing\u2026":"Ready")+"</span></div>",n=[t(0,Ki),...i.map(([,s],r)=>t(r+1,s))].join("");Ss("Squad lobby","<p>"+jn[on]+" \xB7 "+hc()+'</p><div class="lineup">'+n+"</div><p>"+(i.length+1)+' / 6 players \xB7 Share this link with up to five friends. Keep this tab open. Teams alternate as players join.</p><input readonly aria-label="Private invite"><div class="row">'+Pt("copy","Copy link","selected")+(navigator.share?Pt("share","Share"):"")+"</div>"+Pt("start",e?"Start match":"Waiting for players\u2026","hot")+Pt("cancel","Cancel","flat"),{cancel:Li,copy:async()=>{try{await navigator.clipboard.writeText(ht.url),kt("Invite copied")}catch{document.querySelector("input").select(),kt("Copy the selected link")}},share:()=>navigator.share({title:"Whiteout",url:ht.url}).catch(()=>{}),start:()=>{e&&(Ri=[Ki,...i.map(([,s])=>s)],ht.lock(),Wo())}}),$("start").disabled=!e,document.querySelector("input").value=ht.url}function Zy(){qr.clear(),Qh("Private room","Creating invite\u2026"),ht=bc(null,sc,bp,jh,kt,Ii)}function yp(i){_e=1,Qh("Connecting","Looking for your host\u2026"),ht=bc(i,()=>{},bp,jh,kt,Ii)}var _p=["mount","frag","plastic","command","change","swap","reload","use","select","skill","infra","call","launch","blink","blizzard","salvo","drop","burn"];function vp(i=!1){let{players:e,vehicles:t,med:n,traps:s,time:r,win:o,whistle:a,yeti:c,storms:l,rockets:u,barrages:f,reloadAt:h,dropAt:p,fires:x}=z,v=i||!ht.modern?z.events:z.events.filter(g=>g.id>$h),m=z.doors.reduce((g,y,T)=>y.open?g|1<<T:g,0);return{...yu(z),bear:z.bear,control:z.control,clock:z.clock,bombs:z.bombs,players:e,vehicles:t,events:v,med:n,traps:s,time:r,win:o,whistle:a,yeti:c,storms:l,rockets:u,barrages:f,reloadAt:h,dropAt:p,fires:x,squad:z.squad.map(Ru),doors:m}}function up(i,e){for(let t of["players","vehicles","time","traps","med","win","whistle","yeti","storms","rockets"])z[t]=i[t];if(z.control=i.control,z.clock=i.clock,z.bear=i.bear,z.bombs=i.bombs||[],z.squad=i.squad||[],z.dropAt=i.dropAt||[1/0,1/0],z.fires=i.fires||[],z.barrages=i.barrages||[],z.reloadAt=i.reloadAt||[1/0,1/0],_u(z,i),z.doors.forEach((t,n)=>t.open=!!t.broken||!!(i.doors&1<<n)),z.events=e||!ht.modern?i.events:z.events.concat(i.events).slice(-48),e){let t=z.players[_e];Xn.clear(),Object.assign(Oe,{yaw:t.yaw,pitch:t.pitch,seq:t.seq,prone:t.prone,low:t.low,flying:t.air}),oc=t.life,lc=z.events.at(-1)?.id||0}Kh=performance.now()}function Mp(i,e=!1){ht.send({type:"deploy",round:ai,map:on,hold:zn,guns:Ri,seat:i,resume:e?vp(!0):null},i)}function bp(i,e){if(_e)i.type==="offer"&&jn[i.map]&&(on=i.map,zn=i.hold,Ms()),i.type==="waiting"&&Ii("Waiting for the other team\u2026"),i.type==="deploy"&&jn[i.map]&&(_e=i.seat,Ri=i.guns,zn=i.hold,Ii(""),(!i.resume||!Wn||on!==i.map||ai!==i.round)&&(on=i.map,ai=i.round-1,Wo()),Wn&&i.resume&&(up(i.resume,!0),kt("Back in the match \xB7 Voice off"))),i.type==="state"&&Wn&&i.round===ai&&(Pi&&Ii(""),up(i,!1));else{if(i.type==="left"){if(!ai){qr.delete(e),sc();return}if(!z?.players[e])return;ia(z,e,!0),xi[e]={},kt(Qs(e)+" disconnected"),Wn&&!z.players.some(t=>t.i%2&&!t.off)&&(ht.send({type:"waiting"}),Ii("Waiting for the other team\u2026"));return}if(i.type==="joined"&&(z&&ai>0?(ia(z,e,!1),ac[e]=performance.now(),xi[e]={yaw:z.players[e].yaw},Js=0,Mp(e,!0),z.players.some(t=>t.i%2&&!t.off)&&Ii(""),Wn&&kt(Qs(e)+" rejoined")):(qr.set(e,null),ht.send({type:"offer",map:on,hold:zn},e),sc())),i.type==="ready"&&!ai&&qr.has(e)&&Number.isInteger(i.gun)&&i.gun>=0&&i.gun<4&&(qr.set(e,i.gun),sc()),Wn&&i.type==="input"&&i.round===ai&&z.players[e]&&!z.players[e].off){let t=i.c,n=xi[e];if(!t||!["yaw","pitch","m","s","seq"].every(s=>Number.isFinite(t[s])))return;ac[e]=performance.now();for(let s of["low","prone","zoom","fire","run","touch"])n[s]=!!t[s];for(let s of _p)t[s]&&(["salvo","burn","drop"].includes(s)?Cs(t[s])&&(n[s]={x:t[s].x,z:t[s].z}):n[s]=s==="select"?Ye(Math.round(Number(t[s])||1),1,4):!0);Object.assign(n,{lean:Ye(Number(t.lean)||0,-1,1),s:Ye(t.s,-1,1),m:Ye(t.m,-1,1),yaw:t.yaw,pitch:t.pitch,seq:t.seq})}}}function Wo(){if(Go=0,$h=0,Xn.clear(),ai++,oc=0,Ci=Xr=Bo=0,$("hud").classList.remove("blinded"),Vo=0,Js=0,lc=0,Kn=!1,Object.assign(Oe,{yaw:_e%2?Math.PI:0,pitch:0,seq:0,low:!1}),jt&&(Ri=[Ki,0]),z=Fu(on,Ri),z.level=bs,z.hold=zn,z.wild=22+Math.random()*23,xi=z.players.map(i=>({yaw:i.yaw})),ac=z.players.map(()=>performance.now()),ht&&!_e)for(let i=1;i<Ri.length;i++)ht.online(i)||ia(z,i,!0);try{Ks?.dispose(),Ks=lp($("world"),z)}catch(i){console.error(i),Ks=null,jh("Could not load the 3D scene. Try a browser with WebGL 2.");return}if(Wn=!0,Hn=!1,$("veil").hidden=$("home").hidden=!0,$("hud").hidden=!1,$("panel").replaceChildren(),$("touch").hidden=!Oe.touch,$("mic").hidden=jt,$("zone").textContent=jn[on],$("plot").classList.remove("wide"),$("legend").hidden=!0,$("notice").textContent="",$("marker").style.opacity=0,!_e){if(ht)for(let i=1;i<Ri.length;i++)Mp(i);Zs()}$("goal").textContent=zn?"HOLD \xB7 60s":"FIRST TO 7",$("levels").lastElementChild.textContent=Ri.length>2?"Team":"Friend",$("objective").hidden=!zn,jt||kt(Qs(_e)+" \xB7 "+hc()+(Ri.length>2?" \xB7 Team voice":"")),!_e&&ht&&!z.players.some(i=>i.i%2&&!i.off)&&Ii("Waiting for the other team\u2026"),Kh=rc=performance.now()}function Zs(){Oe.touch||$("world").requestPointerLock?.()?.catch?.(()=>{})}function $s(i=!1){$i&&($i=!1,$("targeting").hidden=!0,Xn.clear(),i&&Zs())}function Yo(i="salvo"){if(!Xo()||z.time<0||z.win>=0)return;let e=z.players[_e],t=Tn(z,e);if(!(e.dead||kn(z,e)||e.climb||i==="salvo"&&z.time<z.reloadAt[_e]||i==="burn"&&!e.napalm||i==="drop"&&z.time<z.dropAt[_e])){if(i!=="drop"&&(t.dead||t.shield)){kt("Wait for the enemy shield to clear");return}Kn&&uc(),$i=i,Xn.clear(),document.exitPointerLock?.(),Ho.open(z,_e,i),Ho.tick(z.time),pt(690,1350,.13,.1)}}function Sp(){if(!$i)return;let i=Ho.point,e=$i;$s(!0),Oe[e]=i}$("artillery").onclick=()=>Yo();$("reinforce").onclick=()=>Yo("drop");$("napalm").onclick=()=>Yo("burn");$("sendStrike").onclick=Sp;$("abort").onclick=()=>$s(!0);addEventListener("keydown",i=>{if(!$i){let t={KeyX:"salvo",KeyU:"drop",KeyN:"burn"}[i.code];t&&!i.repeat&&Xo()&&(i.preventDefault(),t==="burn"&&!z.players[_e].napalm?kt("Earn Napalm with 4 eliminations in a row"):Yo(t));return}let e={ArrowUp:[0,-2],ArrowDown:[0,2],ArrowRight:[2,0],ArrowLeft:[-2,0]}[i.code];e?(i.preventDefault(),Ho.nudge(...e)):!i.repeat&&["Escape","KeyX","KeyP"].includes(i.code)?(i.preventDefault(),$s(!0)):!i.repeat&&i.code==="Enter"&&document.activeElement?.id!=="abort"&&document.activeElement?.id!=="recenter"&&(i.preventDefault(),Sp())});function uc(){!Kn&&z&&kn(z,z.players[_e])||(Kn=!Kn,Zh=0,$("plot").classList.toggle("wide",Kn),$("legend").hidden=!Kn)}async function eu(){ht&&(qo(),ht.voice.state==="Enable audio"?await ht.listen():await ht.toggle())}function vs(){!Wn||Pi||(Hn=!0,document.exitPointerLock?.(),Xn.clear(),Ss(jt?"Paused":"Live match","<p>"+jn[on]+" \xB7 "+hc()+(jt?"":" \xB7 Match continues while this menu is open")+'</p><div class="lineup">'+z.players.map(i=>'<div class="seat '+(i.i%2?"ember":"")+'"><b>'+Qs(i.i)+(i.i===_e?" \xB7 You":"")+"</b><span>"+(i.off?"Away":i.score+" KO")+"</span></div>").join("")+"</div>"+Pt("resume","Resume","hot")+Pt("tips","Field manual")+(jt?dp()+(z.time>=0&&!z.players[0].dead&&!z.players[0].climb&&z.players[0].ride<0&&z.vehicles[1].flares&&!z.vehicles[1].respawn?Pt("flareDrill","Practice flares"):"")+(!z.players[0].dead&&!z.players[0].climb&&z.players[0].ride<0&&z.time>=0?Pt("armoryDrill","Practice armory & cannon")+Pt("climbDrill",on===1?"Practice crane climb":"Practice tower climb"):"")+(!z.players[0].dead&&!z.players[0].shield&&!z.storms.length&&z.time>=0?Pt("drill","Blizzard escape drill")+(!z.fires.length&&!z.players[1].dead&&!z.players[1].shield?Pt("practiceFire","Practice napalm strike"):""):""):"")+Pt("touchMode","Touch controls "+(Oe.touch?"on":"off"))+(Oe.touch?Pt("hand","Move stick \xB7 "+(Oe.rightStick?"Right":"Left")+"  \u203A"):"")+(jt?"":Pt("chat",ht.muted?"Turn mic on":"Turn mic off"))+Pt("audioMode","Sound "+(Yr?"on":"off"))+Pt("leave","Leave match","flat"),{armoryDrill:()=>{let i=z.players[0],e=z.huts.find(t=>t.hp&&t.j===1);if(!jt||!e)return kt("Start a new round to restore armories");Object.assign(i,{x:e.x,z:e.z+e.d+2.25,y:0,yaw:0,pitch:-.04,roof:-1,low:!1,prone:!1,lean:0,mounted:!1,cannon:!0,launcher:!1,shield:0,aim:!1,reload:0,charges:1}),i.clips[7]=vn[7].cap,Object.assign(Oe,{yaw:0,pitch:-.04,low:!1,prone:!1,zoom:!1}),Hn=!1,$("veil").hidden=!0,Zs(),kt("Atlas packed \xB7 Open the door or mount and fire")},flareDrill:()=>{if(!jt)return;let i=z.players[0],e=z.vehicles[1];!e.flares||e.respawn||e.driver>=0||(Object.assign(e,{driver:0,y:30,speed:0,yaw:0}),Object.assign(i,{x:e.x,z:e.z,y:30,air:!0,tank:!1,ride:1,flight:z.time,roof:-1,mounted:!1,launcher:!1,lock:0,shield:0,aim:!1,prone:!1,low:!1,lean:0,reload:0}),Object.assign(Oe,{yaw:0,pitch:-.2,low:!1,prone:!1,zoom:!1}),z.rockets.push({i:1,target:0,ride:1,flight:i.flight,x:e.x,z:e.z-186,y:32,life:5}),Hn=!1,$("veil").hidden=!0,Zs(),kt(Oe.touch?"Tap Flares now":"B \xB7 Release flares now"))},climbDrill:()=>{if(!jt)return;let i=z.players[0],e=z.roofs.find(r=>on===1?r.crane:r.tower);if(!e||i.ride>=0||i.dead||i.climb)return;let t=e.crane?e.x:e.lx-3,n=e.crane?e.z+7:e.z,s=Math.atan2(e.x-t,n-e.z);Object.assign(i,{x:t,z:n,y:lt(t,n,z.map),mounted:!1,roof:-1,yaw:s,pitch:.38,aim:!1,low:!1,lean:0,prone:!1}),Object.assign(Oe,{yaw:s,pitch:.38,low:!1,prone:!1,zoom:!1}),Hn=!1,$("veil").hidden=!0,Zs(),kt(Oe.touch?"Tap Climb once \xB7 No need to aim":"Press E once \xB7 No need to aim")},practiceFire:()=>{jt&&(z.players[0].napalm=!0,Hn=!1,$("veil").hidden=!0,Yo("burn"))},drill:()=>{let i=z.players[0];z.storms.push({i:1,x:i.x,z:i.z,y:lt(i.x,i.z,z.map),timer:3,pulses:0}),pt(410,970,.34,.16),Hn=!1,$("veil").hidden=!0,Zs()},difficulty:()=>{pp(),z.level=bs,z.lock=null,vs()},hand:()=>{mp(!Oe.rightStick),cc("stick",Oe.rightStick?"right":"left"),vs()},resume:()=>{Hn=!1,$("veil").hidden=!0,Zs()},leave:Li,tips:()=>xp(vs),touchMode:()=>{Oe.touch=!Oe.touch,$("touch").hidden=!Oe.touch,vs()},chat:async()=>{await eu(),Hn&&Wn&&vs()},audioMode:()=>{gp(),vs()}}))}function Jy(){$s(),ht&&!ht.muted&&ht.toggle(),Jh(un,null,0),Wn=!1,Hn=!1,document.exitPointerLock?.(),Xn.clear(),$n&&($n.gain.value=0),Ss(Ze(z.win,_e)?"Victory":"Defeat","<p>"+jn[on]+" &nbsp; / &nbsp; "+hc()+"</p><p>"+Es(z,_e)+" \u2013 "+Es(z,_e+1)+" \xB7 Your eliminations "+z.players[_e].score+"</p>"+(_e?"<p>Waiting for a rematch from your host.</p>":Pt("again","Rematch","hot")+Pt("next","Next map"))+Pt("leave","Leave match","flat"),{again:Wo,next:()=>{on=(on+1)%3,Wo()},leave:Li})}$("ascend").onclick=()=>{Xo()&&(Oe.use=!0)};$("host").onclick=()=>{qo(),jt=!1,Ms()};$("solo").onclick=()=>{qo(),jt=!0,Ms()};$("audio").onclick=()=>{qo(),gp()};$("how").onclick=()=>xp();$("plot").onclick=uc;$("menu").onclick=vs;$("mic").onclick=eu;for(let i of["mount","use","reload","change","skill","infra","call","launch","blink","blizzard"])$(i).onclick=()=>Oe[i]=!0;var fp=location.hash.match(/^#join=([0-9a-f]{32})$/);fp&&Ss("Private invite","<p>Join a private match with up to six players. In groups of three or more, voice chat is for teammates. Your mic starts off. Only join someone you know.</p>"+Pt("enter","Join match","hot")+Pt("cancel","Cancel","flat"),{enter:()=>yp(fp[1]),cancel:Li});var lc=0,Zh=0;function Ky(i,e){let t=$("radar"),n=Kn?1200:560;t.height!==n&&(t.height=n);let s=t.getContext("2d");s.resetTransform(),s.clearRect(0,0,560,n),Kn?s.setTransform(2.91,0,0,2.91,280,600):s.setTransform(4.1,0,0,4.1,280-i.x*4.1,280-i.z*4.1),s.fillStyle="#152f40",s.fillRect(-88,-200,176,400);for(let o=-88;o<88;o+=4)for(let a=96;a<160;a+=4){let c=Ln(o+2,a+2,z.map);s.fillStyle=c>10?"#7396a8":c>6?"#4a6b7d":c>2?"#2c5265":c<-.8?"#0a526c":"#152f40",s.fillRect(o,a,4,4),s.fillRect(-o-4,-a-4,4,4)}s.strokeStyle="#d6e7ff41",s.lineWidth=.46;for(let o=-88;o<=88;o+=22)s.strokeRect(o,-200,.05,400);for(let o=-200;o<=200;o+=20)s.strokeRect(-88,o,176,.05);for(let o of z.walls)s.fillStyle=o.k==="cliff"?"#516982":o.k==="pine"?"#467778":o.k==="freight"?"#728d9d":o.k==="barrier"?"#8b8274":"#a2b2be",s.fillRect(o.x-o.w,o.z-o.d,2*o.w,2*o.d);let r=(o,a,c)=>{s.fillStyle=c,s.font="bold "+(Kn?8:9)+"px Arial",s.textAlign="center",s.textBaseline="middle",s.fillText(a,o.x,o.z)};for(let o of z.caves){s.fillStyle="#18677d",s.fillRect(o.x-5.8,o.z-o.d,11.6,2*o.d);for(let a of[-1,1])r({x:o.x,z:o.z+a*o.d},"\u25C9","#70f5ff")}zn&&(s.beginPath(),s.arc(0,0,Nn.r,0,Math.PI*2),s.fillStyle="#ffd85b48",s.fill(),s.strokeStyle="#ffdf65",s.lineWidth=1.3,s.stroke(),r(Nn,"A","#fff5a1"));for(let o of z.posts)r(o,o.type==="tower"?"\u271B":o.type==="deck"?"\u25B3":"\u25A3","#ffc46a");for(let o of z.med)o.cool||r(o,"+","#6bffac");for(let o of z.huts)o.hp&&r({x:o.x+1,z:o.z},"W",o.hp<=100?"#ff9863":"#7ffff1");for(let o of z.loot)o.at<=z.time&&(o.k===7?r(o,"G","#ffce55"):pc(z,o)||r(o,"W","#7ffff1"));for(let o of z.vehicles){let a={heli:"H",tank:"T",sled:"S"}[o.type];o.respawn?r({x:o.ox,z:o.oz},a+Math.ceil(o.respawn),"#ffbb7d"):o.driver<0&&r(o,a,"#fff")}for(let o of z.squad)Ze(o.i,_e)&&r(o,"\u25B2","#6fffdc");for(let o of z.fires)s.fillStyle=Ze(o.i,_e)?"#ffb337ae":"#ff3e20c2",s.fillRect(o.x-17,o.z-5,34,10);for(let o of z.bombs)o.i===_e&&o.sticky&&r(o,"C4","#ffca62");for(let o of z.traps)o.i===_e&&r(o,"\u25C6","#67f8ff");for(let o of z.roofs){if(o.crane){r(o,"C","#ffbc52");continue}o.tower&&(s.fillStyle="#ff9538",s.fillRect(o.rx-1.4,o.lz-1.4,2.8,2.8)),s.fillStyle="#ff9538",s.fillRect(o.lx-1.4,o.lz-1.4,2.8,2.8)}for(let o of z.traps)qu(o,_e)&&r(o,"\u25CF","#ff5248");z.whistle.owner===-1&&ce(i,z.whistle)<46&&r(z.whistle,"\u2605","#ffcc33"),r(z.caves[1],"Y","#ffba40"),z.bear&&ce(z.bear,i)<45&&r(z.bear,"B","#ffda8b"),z.yeti?.hp&&r(z.yeti,"Y","#ff6652");for(let o of z.barrages){s.beginPath(),s.arc(o.x,o.z,er,0,Math.PI*2),s.fillStyle=Ze(o.i,_e)?"#ffad353d":"#ff352c65",s.fill(),s.strokeStyle=Ze(o.i,_e)?"#ffba54":"#ff5248",s.lineWidth=1.4,s.stroke();for(let a of o.shots.slice(o.landed))s.fillRect(a.x-1.4,a.z-1.4,2.8,2.8)}for(let o of z.storms)s.beginPath(),s.arc(o.x,o.z,Gn,0,Math.PI*2),s.fillStyle="#73e7ff55",s.fill(),s.strokeStyle=Ze(o.i,_e)?"#73f3ff":"#ff6434",s.lineWidth=1.6,s.stroke();for(let o of z.players)if(!(o.i===_e||o.off||o.dead)){if(Ze(o.i,_e)){r(o,"\u25C6","#52ffcb");continue}(o.air||o.tank)&&r(o,o.air?"H":"T","#ff8043"),!o.dead&&(o.scan||o.ping&&z.time-o.ping.at<1.6)&&r(o.scan?o:o.ping,"\u25CF","#ff5248")}s.save(),s.translate(i.x,i.z),s.rotate(i.yaw),s.beginPath(),s.moveTo(0,-8),s.lineTo(5,5),s.lineTo(0,3),s.lineTo(-5,5),s.closePath(),s.fillStyle="#5bf7ff",s.strokeStyle="#091826",s.lineWidth=1,s.stroke(),s.fill(),s.restore()}function $y(i,e){let t=z.players[_e],n=Tn(z,t),s=rr(t),r=vn[s],o=z.vehicles[t.ride],a=z.vehicles[na(z,t)],c=kn(z,t),l=pc(z,t),u=!!(t.air&&o?.jam>z.time),f=t.air&&z.rockets.some(k=>k.target===_e&&!k.decoy),h=t.air&&z.players.some(k=>!Ze(k.i,_e)&&k.lock&&k.lockTarget===_e);$i&&(c||t.dead||$i!=="drop"&&(n.dead||n.shield)||z.win>=0||t.climb||t.hit>0||tr(z,t)?$s():Ho.tick(z.time)),c&&Kn&&uc(),$("hud").classList.toggle("blinded",c),$("hud").classList.toggle("inTank",!!t.tank),c&&e>=cp&&(cp=e+300,pt(1800,300,.54,.47,!0));let p=z.caves.find(k=>Math.abs(t.x-k.x)<=k.w&&Math.abs(t.z-k.z)<=k.d+3&&t.y<6);$("zone").textContent=l&&!Kn?"Armory \xB7 "+l.hp+" HP":p&&!Kn?p===z.caves[1]?"Yeti lair":p.name:jn[z.map],t.life!==oc&&(oc=t.life,Xn.clear(),Object.assign(Oe,{yaw:_e%2?Math.PI:0,pitch:0,low:!1})),t.air&&!Oe.flying&&Math.abs(Oe.pitch)<.15?Oe.pitch=-.33:!t.air&&Oe.flying&&(Oe.pitch=0),t.climb&&!t.climb.down&&Oe.pitch>-.115&&t.climb.elapsed/t.climb.duration>.55&&(Oe.pitch+=(-.115-Oe.pitch)*Math.min(1,i*12)),Oe.flying=t.air,Oe.precise=s===1;for(let k of z.events)if(k.id>lc){if(lc=k.id,Ks.event(k,_e),k.k==="fire"){let ge=k.i===_e?.47:.19;k.gun===7&&(pt(116,29,.58,ge*1.5),pt(4400,85,.44,ge,!0)),pt(148,35,.22,ge),pt(6600,210,k.gun===1?.51:.21,ge,!0)}if(k.k==="flares"&&ce(t,k)<90&&(pt(5100,155,.89,.39,!0),pt(2200,120,.61,.16)),k.k==="collapse"&&ce(t,k)<95&&(pt(104,22,1.47,.56),pt(1450,70,1.18,.52,!0),k.i===_e&&kt("Armory destroyed")),k.k==="ice"&&k.i===_e&&($("marker").style.color="#83edff",Ci=.18,pt(1820,760,.11,.13)),k.k==="slain"&&(kt("Yeti defeated"),pt(144,34,.78,.28),pt(2150,100,.5,.21,!0)),k.k==="blink"&&((k.i===_e||Math.min(ce(t,k),Math.hypot(t.x-k.X,t.z-k.Z))<36)&&(pt(320,1740,.21,.18),pt(3300,170,.42,.45,!0)),k.i===_e&&($("hud").animate?.([{boxShadow:"inset 0 0 19vmin #4edfff"},{boxShadow:"inset 0 0 0 transparent"}],390),kt("Blink \xB7 "+Math.round(Math.hypot(k.x-k.X,k.z-k.Z))+" m"))),k.k==="drop"||k.k==="napalm"){let ge=Ze(k.i,_e);kt(k.k==="drop"?ge?"Squad inbound \xB7 3 allies":"Enemy paratroopers inbound":ge?"Napalm inbound":"Enemy napalm inbound"),pt(520,980,.43,.16)}if(k.k==="squadFire"&&ce(k,t)<70&&pt(1200,160,.16,.21,!0),k.k==="trooper"&&!Ze(k.i,_e)&&(Ci=.18,$("marker").style.color="#ffb64e",k.down&&kt("Enemy trooper down")),k.k==="toss"&&ce(k,t)<20&&(pt(710,230,.24,.14,!0),k.i===_e&&k.sticky&&kt("C4 thrown \xB7 Tap Detonate to trigger")),k.k==="barrage"&&(k.i===_e&&kt("Artillery inbound \xB7 6 missiles"),(k.i===_e||ce(k,t)<35)&&(pt(830,410,.47,.22),pt(126,47,.52,.25,!0))),(k.k==="storm"||k.k==="launch")&&(pt(340,80,.6,.3,!0),pt(410,970,.34,.16)),k.k==="roar"&&ce(t,k)<70&&(pt(133,35,.82,.33),pt(490,110,.8,.4,!0)),k.k==="whistle"&&(pt(1200,2300,.46,.18),pt(76,30,.76,.37),kt(Ze(k.i,_e)?"Yeti summoned":z.yeti?.target===_e?"The Yeti is hunting you":"Enemy Yeti released")),k.k==="door"&&ce(k,t)<25&&(pt(340,60,.32,.25,!0),pt(90,36,.28,.13)),k.k==="message"&&k.i===_e&&kt(k.text),k.k==="hit"&&k.source===_e){Ci=.22,Xr=.61;let ge=k.kind==="Precision hit";$("damage").textContent=(ge?"Precision \xB7 ":k.armoured?"Armour \xB7 ":"")+k.value,$("damage").style.color=$("marker").style.color=ge?"#ffbe50":k.armoured?"#89eeff":"#fff",pt(k.armoured?2270:1400,650,.13,.14),pt(275,63,.17,.19)}else k.k==="hit"&&k.i===_e&&(pt(460,55,.19,.37,!0),(vn.some(ge=>ge.name===k.kind)||k.kind==="Precision hit")&&(Bo=.66,$("bearing").style.transform="translate(-50%,-50%) rotate("+(k.from-t.yaw)+"rad)"));if(k.k==="down"&&k.source===_e&&(Ci=.42,$("marker").style.color="#ff6b41",pt(864,191,.32,.13)),k.k==="down"&&k.source===_e&&kt(t.streak===4?"Napalm ready \xB7 4 streak":t.streak%3===0?"Blizzard strike ready":"Elimination  /  "+k.kind),["pulse","blast","burst"].includes(k.k)){let ge=.75/(1+ce(t,k)*.025);pt(170,29,.89,ge),pt(4700,130,.54,ge,!0),pt(69,31,1.41,ge*.59),k.vehicle&&kt(es[k.vehicle]+" destroyed \xB7 See map for return time"),k.k==="pulse"&&k.i===_e&&kt(ir[k.type]+" triggered")}}if($n&&($n.gain.value=o&&Yr&&!Hn?.1:0,o&&(ko.frequency.value=(t.air?47+Math.sin(e*.047)*9:t.tank?39:59)+Math.abs(o.speed)*2)),Ci=Math.max(0,Ci-i),$("marker").style.opacity=Math.min(1,Ci*16),$("marker").style.scale=Ci?String(1+Math.max(0,Ci-.16)*1.42):"1",Xr=Math.max(0,Xr-i),Bo=Math.max(0,Bo-i),$("damage").style.opacity=Math.min(1,Xr*6),$("damage").style.transform="translateY("+Math.round(Xr*30-18)+"px)",$("bearing").style.opacity=Math.min(1,Bo*4),$("blood").style.opacity=t.hit*2.8+(t.hp<30?.25:0),$("scopeMask").hidden=!t.aim||s!==1||t.dead>0,$("us").textContent=Es(z,_e),$("them").textContent=Es(z,_e+1),zn){let k=ce(Nn,t)<=Nn.r,ge=Math.atan2(-t.x,t.z)-t.yaw,Q=["\u2191","\u2197","\u2192","\u2198","\u2193","\u2199","\u2190","\u2196"][(Math.round(ge*4/Math.PI)%8+8)%8];$("objective").textContent="A  \xB7  "+(z.control===3?"Contested":z.control?z.control===1<<_e%2?"Holding":"Enemy holding":"Neutral")+(k?t.ride>=0?" \xB7 Exit vehicle":"":"  "+Q+" "+Math.round(ce(Nn,t))+" m"),$("objective").classList.toggle("hostile",!!(z.control&1<<(_e+1)%2))}if($("count").textContent=z.win>=0?"":z.time<0?Math.ceil(-z.time):t.dead?"DEPLOY IN "+Math.ceil(t.dead):"",$("hp").textContent=Math.ceil(t.hp)+" HP",$("line").firstElementChild.style.width=t.hp+"%",$("posture").hidden=t.mounted||!Oe.touch||t.ride>=0||!!t.dead||!!t.climb||z.time<0,(t.ride>=0||t.climb||t.mounted)&&(Oe.tilt=0,Oe.prone=!1),(t.climb||t.mounted)&&(Oe.low=!1),Oe.touch)for(let[k,ge]of[["leftPeek",Oe.lean<0],["rightPeek",Oe.lean>0],["prone",!!Oe.prone]])$(k).setAttribute("aria-pressed",String(ge));$("condition").textContent=[z.time<0?"Descending \xB7 "+Math.ceil(10*-z.time)+" m":"",t.blend>=1?"Snow camo active":t.blend?"Snow camo "+Math.floor(t.blend*100)+"%":"",t.roof>=0?z.roofs[t.roof].crane?"Crane platform":z.roofs[t.roof].tower?"Sniper tower":"Rooftop":"",t.camo?"Camo":"",t.freeze?"Frozen":"",t.armour?"Armour":"",t.rush?"Rush":"",t.prone?"Prone":t.low?"Crouched":"",t.shield?"Shield":"",t.scan?"Tracked":"",t.slow?"Slowed":"",t.ir?"IR \xB7 10s trail":""].filter(Boolean).join("  /  ");let x=z.vehicles.find(k=>k.respawn&&Math.hypot(k.ox-t.x,k.oz-t.z)<10);$("ride").textContent=o?es[o.type]+" \xB7 "+Math.ceil(o.hp)+"/"+o.max+" HP \xB7 "+Math.round(Math.abs(o.speed)*3.6)+" km/h \xB7 "+Math.round((o.yaw*180/Math.PI%360+360)%360)+"\xB0"+(t.air?" \xB7 "+Math.round(t.y-lt(t.x,t.z,z.map))+" m":""):x?es[x.type]+" returns in "+Math.ceil(x.respawn)+"s":"",$("optic").hidden=!t.tank||Oe.third&&!Oe.zoom,t.tank&&($("sightMode").textContent="BOREAL 90   /   "+(t.aim?"3\xD7":"1\xD7")+"   /   "+String(Math.round((t.yaw*180/Math.PI%360+360)%360)).padStart(3,"0")+"\xB0",$("breech").textContent=t.reload?"RELOADING":t.cd?"CYCLING":"READY");let v=ra(z,t),m=!!t.ir&&!t.dead&&!c;$("world").classList.toggle("thermal",m),$("hud").classList.toggle("thermal",m);let g=k=>k?" "+Math.ceil(k)+"s":"";$("skill").hidden=!!t.mounted,$("skill").disabled=t.air&&!o.flares,$("skill").classList.toggle("pilot",t.air),$("hud").classList.toggle("braced",!!t.mounted),$("skill").classList.toggle("inbound",!!f&&!!o?.flares),$("skill").textContent=(Oe.touch?"":"B  ")+(t.air?o.flares?"Flares \xD7 1":u?"Flares active":"Flares spent":sa[t.gun]+(t.gun===1?"":g(t.cool))),$("mount").hidden=!t.cannon||t.ride>=0||t.dead||!!t.climb||z.time<0,$("mount").textContent=(Oe.touch?"":"Y  ")+(t.mounted?"Pack cannon":"Mount cannon"),$("infra").textContent=(Oe.touch?"":"I  ")+"IR"+g(t.ir||t.irCool),$("infra").classList.toggle("live",m),$("skill").classList.toggle("live",!!(t.rush||t.camo||t.armour||t.climb));let y=Math.ceil((t.blinkAt||0)-z.time);$("blink").hidden=t.mounted||t.ride>=0||!!t.climb||t.dead||z.time<0,$("blink").disabled=y>0,$("blink").textContent=(Oe.touch?"":"J  ")+"Blink"+(y>0?" "+y+"s":""),$("call").hidden=z.whistle.owner!==_e,$("call").textContent=Oe.touch?"Whistle":"H  Whistle";let T=z.whistle.owner===-1&&ce(t,z.whistle)<46,S=z.yeti;$("hunt").hidden=!S&&!T,$("hunt").style.setProperty("--life",S?S.hp/1.2+"%":"0%"),$("hunt").textContent=S?S.hp?(S.wake?z.caves[1].name:Ze(S.owner,_e)?"Your Yeti":S.swing?"Dodge now":"Yeti")+" \xB7 "+S.hp+" HP \xB7 "+Math.round(ce(t,S))+" m \xB7 "+Math.ceil(S.life)+"s":"Yeti defeated":T?"\u2605 Secret whistle \xB7 "+Math.round(ce(t,z.whistle))+" m":"",$("run").textContent=t.napalm?"NAPALM READY":t.streak===3?"NAPALM 3 / 4":t.strike?"STRIKE READY":"STREAK "+t.streak%3+" / 3";let M=Math.ceil(z.dropAt[_e]-z.time),b=z.squad.filter(k=>Ze(k.i,_e));$("reinforce").hidden=c||t.dead||!!t.climb||z.time<0||!Number.isFinite(M),$("reinforce").disabled=M>0,$("reinforce").textContent=(Oe.touch?"":"U  ")+(b.length?"Squad \xD7 "+b.length+" \xB7 "+Math.ceil(b[0].until-z.time)+"s":M>0?"Squad "+M+"s":"Reinforce"),$("napalm").hidden=c||!t.napalm||t.dead,$("napalm").textContent=(Oe.touch?"":"N  ")+"Napalm";let d=z.players.find(k=>!Ze(k.i,_e)&&k.air);$("launch").hidden=t.mounted||t.ride>=0||t.dead||!d&&!t.launcher,$("launch").textContent=(Oe.touch?"":"5  ")+(t.launcher?"Primary":"Launcher"),$("blizzard").hidden=c||!t.strike||t.dead,$("blizzard").textContent=(Oe.touch?"":"V  ")+"Blizzard";let _=Math.ceil(z.reloadAt[_e]-z.time),A=$("artillery");A.hidden=c||t.dead||z.time<0||!!t.climb||!Number.isFinite(_),A.disabled=_>0,A.textContent=(Oe.touch?"":"X  ")+"Artillery"+(_>0?" "+_+"s":"");let E=z.bombs.find(k=>k.i===_e&&k.sticky),I=z.vehicles[E?.mount],D=c||t.dead||!!t.climb||z.time<0||t.frags==null;$("frag").hidden=D||t.ride>=0,$("frag").disabled=!t.frags||z.time<t.throwAt||!!t.shield||!!t.freeze,$("frag").textContent=(Oe.touch?"":"6  ")+"Grenade \xD7 "+t.frags,$("plastic").hidden=D||t.ride>=0&&!E,$("plastic").disabled=E?z.time<E.at||!!I&&t.ride===E.mount:!t.charges||z.time<t.throwAt||!!t.shield||!!t.freeze,$("plastic").classList.toggle("armed",!!E),$("plastic").textContent=(Oe.touch?"":"7  ")+(E?I&&t.ride===E.mount?"Exit to trigger":z.time<E.at?"Arming\u2026":"Detonate"+(I?" \xB7 "+(I.type==="heli"?"Heli":I.type==="tank"?"Tank":"Sled"):""):"C4 \xD7 "+t.charges);let N=z.bombs.find(k=>!Ze(k.i,_e)&&(k.sticky?k.mount>=0&&k.mount===t.ride:Math.hypot(ce(k,t),k.y-t.y)<7)),R=tr(z,t),B=z.barrages.find(k=>k.i===_e),F="",L=!1,W=z.fires.find(k=>!Ze(k.i,_e)&&Rs(k,t)),U=z.storms.find(k=>!Ze(k.i,_e)&&ce(t,k)<Gn)||z.storms.find(k=>!Ze(k.i,_e));if(c)L=!0,F="Move to escape \xB7 "+Math.max(0,4+U.timer).toFixed(1)+"s";else if(f||h||u)L=!u,f&&e>=Go&&(Go=e+290,pt(1480,780,.21,.3)),F=u?"Lock broken \xB7 "+Math.ceil(o.jam-z.time)+"s":(f?"Missile inbound":"Enemy locking on")+" \xB7 "+(o.flares?Oe.touch?"Tap Flares":"B for flares":"Break sight or land");else if(N)L=!0,F=N.sticky?"Enemy C4 attached \xB7 Exit now":"Grenade \xB7 Move! "+Math.max(0,N.at-z.time).toFixed(1)+"s";else if(W&&!Un(z,t)&&!t.air)L=!0,F="Napalm \xB7 Move off the line \xB7 "+(W.start>z.time?(W.start-z.time).toFixed(1)+"s":Math.ceil(W.end-z.time)+"s left");else if(R){L=(!!l||!Un(z,t))&&!t.shield&&!t.air;let k=R.shots[0].at-z.time;L&&e>=Go&&(Go=e+460,pt(1260,610,.3,.33),pt(840,410,.32,.17)),F="\u26A0 ARTILLERY \xB7 "+(L?"Move "+Math.ceil(er-ce(t,R))+" m":"In cover")+" \xB7 "+(k>0?k.toFixed(1)+"s":6-R.landed+" left")}else U?(L=ce(U,t)<Gn&&!Un(z,t),F="Blizzard \xB7 "+(L?"Move "+Math.ceil(Gn-ce(U,t))+" m to escape":"Clear")+(U.timer>0?" \xB7 "+U.timer.toFixed(1)+"s":"")):t.launcher?F=d?t.reload?"Reloading launcher":t.lock===1?"Locked \xB7 Fire":t.lock?"Hold fire \xB7 "+Math.floor(t.lock*100)+"%":"Aim at heli \xB7 Hold fire":"No airborne target":z.bear&&ce(z.bear,t)<19&&z.bear.leave>z.time&&t.ride<0?(L=z.bear.target===_e,F="Polar bear \xB7 "+Math.ceil(ce(z.bear,t))+" m \xB7 "+(L&&z.bear.swipe?"Dodge!":"Shoot to scare away")):B?F="Artillery \xB7 "+B.landed+" / 6 impacts":z.storms.length&&(F="Blizzard \xB7 "+(z.storms[0].timer>0?z.storms[0].timer.toFixed(1)+"s":"Impact"));$("warning").hidden=!F||t.dead,$("warning").textContent=F,$("warning").classList.toggle("danger",L);let K=(v.roof>=0||v.door>=0||!!v.pickup)&&z.time>=0&&!t.dead&&!c,ie=$("ascend");if(ie.hidden=!K||t.aim,K&&(ie.textContent=(v.roof>=0?t.roof>=0?"\u2193  ":"\u2191  ":"")+v.label+(Oe.touch?"":"  \xB7  E")),$("use").classList.toggle("ready",K),$("hint").textContent=K||t.dead?"":t.climb?v.label:t.reload?"RELOADING":v.label?(Oe.touch?"Use \xB7 ":"E \xB7 ")+v.label:z.time<1&&!t.aim&&!Oe.touch?"K view \xB7 L prone \xB7 E use \xB7 P manual":"",$("ammo").textContent=r.name+"  /  "+t.clips[s]+" \xB7 "+r.cap,$("order").hidden=t.tank||t.mounted||t.air,$("order").textContent=(Oe.touch?"":"Q  ")+ir[t.trap]+" \xD7 "+t.kit,$("deviceHint").textContent=t.air?o.flares?"COUNTERMEASURES \xB7 1":"COUNTERMEASURES \xB7 0":t.mounted?t.cd>.35?"BRACING\u2026":"MOUNTED \xB7 PACK TO MOVE":t.tank?"BOREAL 90 \xB7 MAIN GUN":["58 DMG + SLOW \xB7 3.6 M","REVEAL \xB7 9 M / 9 S","FREEZE \xB7 3 S","FALSE RADAR PING","RIG CLOSED DOOR"][t.trap],ht&&Jh(un,ht,e),Oe.touch){for(let[k,ge]of[["scope",t.aim],["dash",Oe.dash],["duck",t.low]])$(k).setAttribute("aria-pressed",String(ge));$("use").textContent=o?"Exit":v.pickup?"Take":v.door>=0?"Door":K?t.roof>=0?"Down":"Climb":a?"Ride":"Use"}!c&&e-Zh>80&&(Ky(t,n),Zh=e)}function wp(i){if(requestAnimationFrame(wp),!Wn)return;let e=Ye((i-rc)/1e3,0,.1);if(rc=i,jt&&Hn){$n&&($n.gain.value=0);return}if(!jt){if(!ht.connected)return;let n=i-Kh;if(_e&&n>3e3&&!Pi&&z.win<0&&Ii("Waiting for the host\u2026"),!ht.modern&&n>25e3){ht.reset();return}if(!_e&&Pi)return}let t=Xn.read();if(_e){if(i>Js&&!ht.busy&&(ht.send({type:"input",round:ai,c:t}),Xn.spend(),Js=i+33),Pi)return}else{Vo+=e,xi[0]=t;for(let n=1;n<xi.length;n++)i-ac[n]>550&&(xi[n]={yaw:z.players[n].yaw,pitch:z.players[n].pitch});for(;Vo>=1/60&&z.win<0;)if(jt&&(xi[1]=Bu(z)),zu(z,1/60,xi),Vo-=1/60,Xn.spend(),ht)for(let n=1;n<xi.length;n++)for(let s of _p)xi[n][s]=!1;ht&&!z.ending&&(z.win>=0||i>Js&&!ht.busy)&&(ht.send({type:"state",round:ai,...vp()})&&($h=z.id),Js=i+(Ri.length>2?66:45))}$y(e,i),Ks.draw(z,_e,Oe,e),z.win>=0&&(z.ending=(z.ending||0)+e)>1.48&&Jy()}requestAnimationFrame(wp);})();
