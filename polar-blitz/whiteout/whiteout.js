(()=>{function zu(n,e,t){let i=[];for(let r of[1,-1])for(let[s,o,a]of[[34,69,3],[-50,180,2]]){let p=function(b,m,y,S,M,w,x,v=!1){let d={hall:h,x:l+b,z:c+m,w:y/2,d:S/2,h:w,base:M,k:x};f.parts.push(d),(v?n:e).push(d)},_=function(b,m){t.push({hall:h,x:l,z:c+b,w:2,d:.25,base:m,h:m+3,j:b<0?-1:1,k:"door",open:!1}),p(0,b,4,.4,m+3,m+4,"lintel")},l=s*r,c=o*r,h=i.length,f={id:h,x:l,z:c,levels:a,parts:[]};i.push(f);let u=n.findIndex(b=>b.x===l&&b.z===c);if(u<0)throw Error("Missing lodge");n.splice(u,1);for(let b=0;b<a;b++){let m=4*b;if(b){let y=b===1?1:-1;p(-y*1.7,0,8.6,12,m-.25,m,"deck");for(let S of[-1,1])p(y*4.3,S*4.5,3.4,3,m-.25,m,"deck");_(0,m);for(let S of[-1,1])p(S*2.27,0,.54,.4,m,m+4,"wall")}for(let y of[-1,1]){b?(p(0,y*5.8,4,.4,m,m+1,"sill"),p(0,y*5.8,4,.4,m+2.5,m+4,"lintel")):_(y*5.8,m);for(let S of[-1,1]){p(S*4,y*5.8,4,.4,m,m+1,"sill",!b),p(S*4,y*5.8,4,.4,m+2.5,m+4,"lintel");for(let M of[2.22,5.66])p(S*M,y*5.8,M<3?.44:.68,.4,m+1,m+2.5,"post")}p(y*5.8,0,.4,11.2,m,m+4,"wall",!b)}if(b<a-1){let y=b?-1:1;p(y*2.6,0,.2,6,m,m+5,"divider",!b);for(let S=0;S<20;S++)p(y*4.15,y*(2.85-.3*S),2.9,.3,m,m+(S+1)*.2,"tread")}}p(0,0,12.35,12.35,a*4-.24,a*4,"roof")}return i}function $n(n,e){return n.halls?.find(t=>t.hp&&Math.abs(e.x-t.x)<6&&Math.abs(e.z-t.z)<6&&e.y<t.levels*4)}function Dm(n,e,t,i){for(let r of n.halls){if(!r.hp)continue;let s=e-r.x,o=t-r.z;if(Math.abs(s)>=6||Math.abs(o)>=6)continue;let a=Math.round(i/4),l=a*4;if(Math.abs(s)>2.1&&Math.abs(o)<3.38){let c=s>0?0:1,h=s>0?1:-1;if(c<r.levels-1&&(a===c||a===c+1)){if(Math.abs(s)<3.13)return null;l=c*4+4*Math.min(1,Math.max(0,.5-o*h/6))}}return Math.abs(l-i)>.55?null:l}}function us(n,e,t,i,r,s,o){let a=Dm(n,t,i,e.y);a===null||s(n,t,i,r,!1,a??0)||(e.x=t,e.z=i,e.y=a??o(t,i,n.map))}function ku(n,e,t,i,r){let s=[],o=[],a=[[31,177],[-20,70],[-58,63],[[19,26],[9,30],[12,29]][n]];for(let[l,[c,h]]of a.entries())for(let f of[1,-1]){let M=function(w,x,v,d,g,T,E="wall"){let A={x:p+w,z:_+x,w:v/2,d:d/2,h:T,base:g,k:E,hut:y};(E==="roof"?t:e).push(A),S.parts.push(A)},u=e.findIndex(w=>w.x===f*c&&w.z===f*h&&["radar","lab","shed","lodge"].includes(w.k));if(u<0)throw Error("Missing armory site");let{x:p,z:_,w:b,d:m}=e.splice(u,1)[0],y=s.length,S={id:y,x:p,z:_,w:b,d:m,j:f,hp:200,parts:[]};s.push(S);for(let w of[-1,1]){let x=w*(m-.22),v=w*(b-.22);i.push({x:p,z:_+x,w:2,d:.25,h:3,base:0,k:"door",hut:y,open:!1,j:w}),M(0,x,4,.44,3,4.15,"lintel");for(let d of[-1,1]){let g=b-2,T=d*(2+g/2);M(T,x,g,.44,0,1.07,"sill"),M(T,x,g,.44,2.44,4.15,"lintel");for(let E of[-1,1])M(T+E*(g/2-.31),x,.62,.44,1.07,2.44,"lintel");M(v,d*(m+2)/2,.44,m-2,0,4.15)}M(v,0,.44,4,0,1.07,"sill"),M(v,0,.44,4,2.44,4.15,"lintel")}M(0,0,2*b+.4,2*m+.4,4.15,4.56,"roof"),M(-f*2.25,-f*1.3,.38,3.35,0,2.62,"partition"),r.push({x:p-3*f,z:_-2*f,y:0,cool:0,hut:y}),o.push({x:p+3*f,z:_-f,y:0,k:l%2?9:8,at:0})}for(let l of[1,-1])o.push({x:-4*l,z:182*l,y:0,k:7,at:0}),o.push({x:-29*l,z:45*l,y:0,k:7,at:0});return{huts:s,loot:o}}function Ou(n,e){if(!(e.ride>=0||e.climb||e.dead||e.roof>=0))return n.loot.find(t=>t.at<=n.time&&(t.k!==10||!e.superScope&&n.halls[t.hall].hp)&&(t.k!==7||!e.cannon)&&Math.abs(e.y-t.y)<1.2&&te(e,t)<2.4&&_t(n,e,t,e.y+1.25,t.y+1.25))}function Lc(n,e){return n.huts.find(t=>t.hp&&Math.abs(e.x-t.x)<t.w&&Math.abs(e.z-t.z)<t.d&&e.y<4)}function Bu(n,e,t,i,r){if(t.at=n.time+(t.k===7?45:30),e.knife=!1,t.k===10){t.at=n.time+60,e.superScope=!0,e.gun=1,e.special=e.launcher=!1,e.lock=e.reload=0,e.cd=.25,e.longZoom=!0,i(n,"message",e.i,{text:"Polar 16\xD7 fitted \xB7 Aim then tap Thermal or Zoom"});return}t.k===7?e.cannon=!0:(e.rare=t.k,e.special=!0),e.launcher=!1,e.lock=0,e.reload=0,e.cd=.26,e.clips[t.k]=r[t.k].cap,i(n,"message",e.i,{text:t.k===7?"Cannon packed \xB7 Mount on snow or a roof":r[t.k].name+" \xB7 Added to weapon cycle"})}function Gu(n,e,t){if(!e.cannon||e.ride>=0||e.dead||e.climb)return;let i=r=>t(n,"message",e.i,{text:r});if(!e.mounted&&e.freeze)return i("Frozen \xB7 Wait to mount");e.knife=!1,e.mounted=!e.mounted,e.cd=e.mounted?.83:.37,e.reload=0,e.aim=!1,e.launcher=!1,e.lock=0,e.lean=0,e.camo=e.blend=e.shield=0,e.prone=e.low=!1,i(e.mounted?"Cannon braced \xB7 Pack to move":"Cannon packed")}function fs(n,e,t,i,r,s){for(let o of[...n.huts,...n.halls]){if(!o.hp)continue;let a=Math.max(0,Math.abs(e.x-o.x)-o.w),l=Math.max(0,Math.abs(e.z-o.z)-o.d),c=Math.max(0,e.y-(o.levels?4*o.levels+.12:4.65),-e.y);if(Math.hypot(a,l,c)>i)continue;let h=Math.max(0,o.hp-t),f=o.levels?"Watch house":"Armory";if(h||n.collapse?.(o,r),n.structure(o.id,h,!!o.levels),h)s(n,"message",r,{text:f+" hit \xB7 "+h+" / "+o.maxHP});else{s(n,"collapse",r,{x:o.x,y:1.6,z:o.z,hut:o.id,house:!!o.levels});for(let u of n.players)!u.off&&!u.dead&&te(u,o)<10&&s(n,"message",u.i,{text:"Roof gone \xB7 Find new cover"})}}}function Vu(n){return{houses:n.halls.map(e=>e.hp),sites:n.huts.map(e=>e.hp),stock:n.loot.map(e=>e.at)}}function Hu(n,e){e.houses?.forEach((t,i)=>n.structure(i,t,!0)),e.sites?.forEach((t,i)=>n.structure(i,t)),e.stock?.forEach((t,i)=>n.loot[i].at=t)}var ga=88,Xn=200,Dc=186,Wu=[-40,-46,-38],Nm=[24,22,26];function Um(n){let e=[];for(let t of[1,-1])e.push({x:t*Wu[n],z:128*t,d:Nm[n],w:14,j:t,name:["Blue Hollow","Freight Cut","Wolf Hollow"][n]}),e.push({x:73*t,z:[52,55,50][n]*t,d:[17,20,19][n],w:12,j:t,name:["Signal Gap","Salt Grotto","Fox Den"][n]});return e}function On(n,e,t=0){let i=Math.abs(e);if(i<=96||i>=160)return 0;let r=n*Math.sign(e),s=(i-96)*Math.PI/64,o=Math.sin(s),a=t===2?18*Math.sin(s*2):t===1?-10:3,l=(h,f)=>Math.max(0,1-Math.abs(r-a-h)/f);return Math.max(0,Math.min(1,(Math.abs(r-Wu[t])-10)/15))*o*o*((t===2?23:t===1?19:21)*l(45,36)+(t===1?13:11)*l(-64,27)-4*l(0,22)+1.7*Math.sin(.21*r+2*s)*Math.cos(3*s))}var Qn=["Kestrel Relay","Drift Terminal","Ghost Pass"],Nc=["Daybreak \u2022 Satellite array and a central transmitter hall","Blue hour \u2022 Freight cranes, stacked containers and loading bays","Overcast \u2022 Timber cabins, rock cuts and a forest road"];function it(n,e,t=0){let i=e*Math.sign(n);return Math.abs(Math.abs(n)-48)<=5.1&&i>=37&&i<=65?Math.min(5,(65-i)*5/18):On(n,e,t)}var Fm={sled:100,heli:320,tank:480},Xu={sled:30,heli:45,tank:60},dr={sled:"Snowmobile",heli:"Helicopter",tank:"Tank"};function xa(n){let e=[],t=[],i=[],r=[],s=[],o=[],a=[],l=[],c=(M,w,x,v,d,g,T=0)=>e.push({x:M,z:w,w:x/2,d:v/2,h:d,k:g,base:T}),h=(M,w,x,v,d,g)=>{for(let T of[1,-1])c(M*T,w*T,x,v,d,g)},f=(M,w,x=6,v=2.6,d=2.7)=>h(M,w,x,v,d,"freight"),u=(M,w,x=6,v=1,d=1.06)=>h(M,w,x,v,d,"barrier"),p=(M,w,x=11,v=9,d=5.8,g=["lab","shed","lodge"][n])=>h(M,w,x,v,d,g),_=M=>M.forEach(([w,x])=>h(w,x,2,2,10,"pine"));for(let M of[1,-1]){let w=(x,v,...d)=>c(M*x,M*v,...d);for(let[x,v,d]of[["sled",-7,177],["heli",12,176]])i.push({x:M*v,z:M*d,y:0,yaw:M===1?0:Math.PI,type:x,driver:-1,hp:100,respawn:0,speed:0,ox:M*v,oz:M*d}),o.push({x:M*v,z:M*d,type:x});for(let[x,v]of[[-42,175],[43,145],[-49,119],[14,86],[-36,61],[31,25],[72,4],[-20,17]])s.push({x:M*x,z:M*v,cool:0});for(let[x,v]of[[-27,43],[28,89],[-24,172]]){let d=(T,E,...A)=>w(x+T,v+E,...A),g=l.length;r.push({x:x*M,z:v*M,type:"bunker"}),l.push({x:x*M,z:v*M,j:M,h:4.49,lx:(x-8.2)*M,lz:v*M});for(let T of[-4.5,4.5])d(T,-5,5,.7,4,"wall");d(0,-5,4,.7,1.08,"barrier"),d(0,-5,4,.7,4,"lintel",2.3),d(-6.65,0,.7,10,4,"wall"),d(6.65,-3,.7,4,4,"wall"),d(6.65,4,.7,2,4,"wall"),d(-4,5,6,.7,4,"wall"),d(5,5,4,.7,4,"wall"),d(-4,1,2,2,2,"case");for(let[T,E,A,R]of[[1,5,2,.34],[6.65,1,.34,2]])d(T,E,A*2,R*2,4,"lintel",3),a.push({x:(x+T)*M,z:(v+E)*M,w:A,d:R,h:3,base:0,k:"door",roof:g,open:!1});t.push({x:x*M,z:v*M,w:7.25,d:5.3,h:4.4,base:4,k:"roof"});for(let T of[-3.35,3.35])t.push({x:(x+T)*M,z:(v-4.85)*M,w:3.32,d:.25,base:4.4,h:5.42,k:"parapet",roof:g});t.push({x:(x+3.9)*M,z:(v+2)*M,w:1.3,d:1.1,base:4.4,h:6.28,k:"case",roof:g})}r.push({x:48*M,z:39*M,type:"deck"}),w(48,37,10.4,.55,5.96,"rail"),w(44.5,40,2,3,7.1,"case",5),w(51.3,45,2,2,7.1,"case",5);for(let x of[43,53]){w(x,42,.56,10,5.97,"rail");for(let v=0;v<9;v++)w(x,48+v*2,.56,2,5-(v+.5)*5/9+1.1,"rail")}}p(31,177,14,12,7),p(-50,180,11,12,7),p(64,168,10,12,7,n===0?"radar":n===1?"shed":"lodge"),f(1,163,11,3);for(let M of[1,-1])c(0,163*M,24,2.9,5.4,"lintel",2.62);u(-10,166),f(18,159,3,8),f(-55,163,7),f(-12,89,10),u(-45,90,8),u(60,87,10),_([[-38,188],[47,182],[73,188],[-76,168],[-36,154],[55,155],[-65,94],[80,92],[9,103],[-29,115],[25,136],[-72,144],[70,111],[-78,128],[57,137],[-56,132]]);for(let[M,w,x,v,d]of[[-36,107,6,6,5],[31,111,7,8,6],[71,132,7,11,5],[-61,149,7,8,5],[-15,138,5,9,4],[14,122,4,7,4],[48,151,5,5,3],[-45,124,3,3,2.4]])h(M,w,x,v,d,"rock");if(n===2&&_([[-14,116],[34,126],[65,131],[30,145],[42,135],[-62,117],[-27,129],[-16,153],[78,117],[-42,145],[8,142],[26,103],[69,146],[-77,105],[-30,145]]),n===1&&(f(-5,109,9),f(18,144,8),f(6,128,3,9),f(-30,93),h(-64,165,3,4,12,"crane")),n===0&&(p(-59,85,11,10,7,"radar"),f(-12,144,9),u(6,116,7)),p(-20,70,11,10,6),p(34,69,12,10,6),f(1,55,11,3),u(-10,56,6),f(20,50,3,10),f(-43,52,6),p(65,47,11,14,7),p(-58,63,13,9),u(63,31,9),f(-71,48,9),u(32,43,6),f(-12,34,3,7),_([[-37,73],[40,80],[63,71],[-76,69],[78,39],[-56,43],[36,52],[-41,34],[75,15],[-65,28]]),n===0)p(19,26,14,12,8,"radar"),p(-10,18,9,12,5),p(-66,16,12,12,7,"radar"),p(57,7,9,18,5),f(3,34,3,12),f(37,11,5,10),u(-21,7),u(7,16,3,7),f(-34,23,5,3),f(68,22,8),f(78,0,3,12),h(10,0,2,10,6,"wall"),h(4,6,4,2,2,"case"),t.push({x:0,z:0,w:11.3,d:5.6,h:6.4,base:6,k:"roof"}),_([[31,34],[-38,5],[-15,25],[61,20],[-75,10]]);else if(n===1){p(9,30,13,9,7),p(-65,10,12,15,8);for(let M of[[-15,22,11,3,5.4],[-7,14,3,12],[1,21,3,10],[10,14,11,3],[20,5,3,13,5.4],[10,3,3,12],[-32,16,3,13],[36,27,3,11,5.4],[61,21,11,3],[57,10,3,11],[75,27,3,13],[74,8,11,3],[34,4,4,9]])f(...M);for(let M of[[-14,6],[5,8],[-37,28],[28,15],[-53,23]])u(...M);h(40,0,3,4,12,"crane")}else{for(let M of[[12,29],[27,11],[-17,11],[64,11],[-63,33],[-38,17]])p(...M);for(let M of[[-23,24,5,10,4],[5,6,6,7,4.6],[35,32,6,9,6],[59,25,8,7,4],[79,19,7,14,5],[10,17,4,4,3],[-35,7,7,6,4],[-12,24,6,5,4]])h(...M,"rock");_([[0,27],[3,23],[-6,29],[16,5],[33,22],[39,12],[-29,6],[23,35],[68,26],[57,5],[79,7],[-41,24],[-41,15],[-16,3],[-7,16],[28,26],[-56,15],[-71,15],[-70,10]])}for(let M of[1,-1]){let w=-14*M,x=180*M;i.push({x:w,z:x,y:0,yaw:M===1?0:Math.PI,type:"tank",driver:-1,respawn:0,speed:0,ox:w,oz:x}),o.push({x:w,z:x,type:"tank"})}for(let M of i)M.max=Fm[M.type],M.hp=M.max,M.type==="heli"&&(M.flares=1,M.jam=0);for(let M of[1,-1]){let w=(n===2?13:12)*M,x=(n===2?69:70)*M,v=14.5,d=l.length;l.push({x:w,z:x,h:v,j:M,tower:!0,lx:w-8.2*M,lz:x,rx:w+8.2*M}),r.push({x:w,z:x,type:"tower"}),t.push({x:w,z:x,w:7.25,d:5.3,h:v-.09,base:v-.6,k:"roof"});for(let g of[-1,1]){t.push({x:w,z:x+g*4.95,w:7.14,d:.24,h:v+1,base:v-.15,k:"parapet",roof:d});for(let T of[-1,1])c(w+g*6,x+T*4,.74,.74,v-.6,"pylon"),t.push({x:w+g*6.92,z:x+T*3.1,w:.22,d:1.78,h:v+1,base:v-.1,k:"parapet",roof:d})}t.push({x:w+3*M,z:x+1.9*M,w:1.36,d:1,h:v+2.13,base:v-.1,k:"case",roof:d})}for(let{x:M,z:w}of e.filter(x=>x.k==="crane")){let v=l.length;l.push({x:M,z:w,h:14.15,j:1,crane:!0,lx:M,lz:w+4.4,rx:M,rz:w-4.4}),t.push({x:M,z:w,w:3.65,d:3.65,base:14.15-.52,h:14.15-.09,k:"roof"});for(let d of[-1,1]){t.push({x:M+d*3.52,z:w,w:.13,d:3.6,base:14.15-.1,h:14.15+.92,k:"parapet",roof:v});for(let g of[-1,1])t.push({x:M+g*2.35,z:w+d*3.52,w:1.25,d:.13,base:14.15-.1,h:14.15+.92,k:"parapet",roof:v})}}let b=Um(n);for(let M of b)e=e.filter(w=>Math.abs(w.x-M.x)>M.w+w.w+1||Math.abs(w.z-M.z)>M.d+w.d+5),s=s.filter(w=>Math.abs(w.x-M.x)>M.w+1||Math.abs(w.z-M.z)>M.d+2),s.push({x:M.x+7*M.j,z:M.z,cool:0});let m=zu(e,t,a),{huts:y,loot:S}=ku(n,e,t,a,s);for(let M of y)M.maxHP=M.hp;for(let M of m)Object.assign(M,{w:6,d:6,hp:320,maxHP:320}),M.levels===3&&S.push({x:M.x+4,z:M.z+4,y:8,hall:M.id,k:10,at:0});for(let M of[...m,...y]){let w=!!M.levels,x=w?6:M.w,v=w?6:M.d,d={x:M.x,z:M.z,w:x,d:v,h:w?M.levels*4+.06:4.64,lx:M.x-x-1.25,lz:M.z,building:!0};w?(d.hall=M.id,d.hatch={x:M.x+.92,z:M.z+(M.levels===3?4.35:-4.35)}):d.hut=M.id,l.push(d)}for(let M of e){let w=On(M.x,M.z,n);w&&(M.h+=w,M.base=w-3,M.slope=!0)}for(let M of s)M.y=it(M.x,M.z,n);for(let M of b){let w=(x,v,d,g)=>c(M.x+x*(M.w+v)/2,M.z+d,M.w-v,2*g,7,"cliff",-3);w(-M.j,5.8,0,M.d),w(M.j,9.5,0,5);for(let x of[-1,1])w(M.j,5.8,x*(M.d+5)/2,(M.d-5)/2),c(M.x+x*4.25,M.z+x*M.d*.48,3.1,4,2.75,"spire");for(let x=0;x<8;x++){let v=(x+.5)/4-1;t.push({x:M.x,z:M.z+v*M.d,w:M.w,d:M.d/8,h:9+15*(1-Math.abs(v)),k:"vault",base:6})}}return{map:n,halls:m,caves:b,walls:e,ceilings:t,vehicles:i,posts:r,med:s,pads:o,doors:a,roofs:l,huts:y,loot:S,solid:e.concat(t,a),structure(M,w,x=!1){let v=(x?m:y)[M],d=x?"hall":"hut";if(!v||v.hp===w)return;let g=!!v.hp!=!!w;if(v.hp=w,!g)return;let T=E=>(E.hut==null||y[E.hut].hp)&&(E.hall==null||m[E.hall].hp);this.walls=e.filter(T),this.ceilings=t.filter(T);for(let E of a)E[d]===M&&(E.broken=!w,E.open=!w);if(this.solid=this.walls.concat(this.ceilings,a),!w)for(let E of[...this.players||[],...this.squad||[],this.yeti])E&&([E.roof,E.climb?.n].some(A=>l[A]?.[d]===M)||x&&!E.air&&Math.abs(E.x-v.x)<6.3&&Math.abs(E.z-v.z)<6.3&&E.y<=4*v.levels+1)&&(E.roof=-1,E.climb=null,E.leap=null,E.mounted=!1,E.y=it(E.x,E.z,n));this.traps&&(this.traps=this.traps.filter(E=>!a[E.door]?.broken)),ma.delete(this)}}}function zt(n,e,t,i=.45,r=!1,s=0){return s>0&&n.halls?.some(o=>o.hp&&Math.abs(e-o.x)<6+i&&Math.abs(t-o.z)<6+i&&(Math.abs(e-o.x)>5.6-i||Math.abs(t-o.z)>5.6-i||Math.abs(t-o.z)<.2+i&&Math.abs(e-o.x)>2-i&&Math.abs(e-o.x)<2.54+i))||Math.abs(e)>ga-i||Math.abs(t)>Xn-i||!r&&n.doors.some(o=>!o.open&&Math.abs(o.base-s)<2.1&&Math.abs(o.x-e)<o.w+i&&Math.abs(o.z-t)<o.d+i)||n.walls.some(o=>o.k!=="lintel"&&(o.k!=="divider"||o.h>s)&&Math.abs(o.x-e)<o.w+i&&Math.abs(o.z-t)<o.d+i)}var te=(n,e)=>Math.hypot(n.x-e.x,n.z-e.z),Gt=(n,e)=>Math.atan2(e.x-n.x,n.z-e.z),Ge=(n,e,t)=>Math.min(t,Math.max(e,n)),en=n=>Math.atan2(Math.sin(n),Math.cos(n));function yi(n,e,t,i,r,s,o,a=260,l=0,c=null){let h=null,f=a;for(let u of n.solid){if(u.open)continue;let p=u.x-e,_=u.z-i,b=u.w+l,m=u.d+l;if(Math.abs(p)>Math.abs(r)*f+b||Math.abs(_)>Math.abs(o)*f+m)continue;let y=0,S=f;if(r){let M=(p-b)/r,w=(p+b)/r;y=Math.max(y,Math.min(M,w)),S=Math.min(S,Math.max(M,w))}if(!(y>S)){if(o){let M=(_-m)/o,w=(_+m)/o;y=Math.max(y,Math.min(M,w)),S=Math.min(S,Math.max(M,w))}if(!(y>S)){if(s){let M=(u.base-t)/s,w=(u.h-t)/s;y=Math.max(y,Math.min(M,w)),S=Math.min(S,Math.max(M,w))}else if(t<u.base||t>u.h)continue;y<=S&&(f=y,h=u)}}}if(t+Math.min(0,f*s)<25){for(let u=0;u<f;u+=.75)if(t+u*s<On(e+u*r,i+u*o,n.map)-.001){let p=Math.max(0,u-1),_=u;for(let b=0;b<6;b++){let m=(p+_)*.5;t+s*m<On(e+m*r,i+m*o,n.map)?_=m:p=m}f=_,h=null;break}}if(s<0||t<5)for(let u of[-1,1]){let p=(5-t)/s;p>0&&p<f&&Math.abs(e+r*p-48*u)<5.1&&u*(i+o*p)>=37&&u*(i+o*p)<=47&&(f=p,h=null),p=(5*(65-u*i)-18*t)/(18*s+5*u*o),p>0&&p<f&&Math.abs(e+r*p-48*u)<5.1&&u*(i+o*p)>=47&&u*(i+o*p)<=65&&(f=p,h=null)}if(c&&f<a){let u=e+r*f,p=t+s*f,_=i+o*f;if(h){let b=h,m=Math.abs(Math.abs(u-b.x)-b.w),y=Math.abs(Math.abs(_-b.z)-b.d),M=Math.min(Math.abs(p-b.h),Math.abs(p-b.base))<Math.min(m,y)?"y":m<y?"x":"z";c.face=M==="x"?Math.sign(u-b.x):M==="y"?p>=(b.base+b.h)/2?2:-2:3*Math.sign(_-b.z),c.kind=c.face===2?"snow":b.k}else c.kind="snow",c.face=2}return f}function _t(n,e,t,i,r,s=0){let o=te(e,t)||.001;return yi(n,e.x,i,e.z,(t.x-e.x)/o,(r-i)/o,(t.z-e.z)/o,o,s)>=o-.01}var ma=new WeakMap;function pr(n,e,t){let i=b=>{let m=b.x-e.x,y=b.z-e.z;for(let S of n.walls){if(S.k==="lintel")continue;let M=S.w+.45,w=S.d+.45,x=S.x-e.x,v=S.z-e.z;if(!(Math.abs(x)>M+Math.abs(m)||Math.abs(v)>w+Math.abs(y))&&Math.abs(x-m*.5)<=M+Math.abs(m*.5)&&Math.abs(v-y*.5)<=w+Math.abs(y*.5)&&Math.abs(x*y-v*m)<M*Math.abs(y)+w*Math.abs(m))return!1}return!0};if(i(t))return Gt(e,t);let r=177,s=r*(Xn*2+1),o=b=>b%r-88,a=b=>Math.floor(b/r)-Xn;if(!ma.has(n)){let b=new Uint8Array(s);b.fill(1);for(let m=0;m<s;m++)(Math.abs(o(m))===88||Math.abs(a(m))===Xn)&&(b[m]=0);for(let m of n.walls)if(m.k!=="lintel")for(let y=Math.ceil(m.z-m.d-.49);y<=m.z+m.d+.49;y++)for(let S=Math.ceil(m.x-m.w-.49);S<=m.x+m.w+.49;S++)b[(y+Xn)*r+S+88]=0;ma.set(n,{free:b,prev:new Int32Array(s),q:new Int32Array(s)})}let{free:l,prev:c,q:h}=ma.get(n),f=Math.round(e.x)+88+(Math.round(e.z)+Xn)*r,u=1,p=f,_=1/0;h[0]=f,c.fill(-1),c[f]=f;for(let b=0;b<u;b++){let m=h[b],y=(o(m)-t.x)**2+(a(m)-t.z)**2;if(y<_&&(_=y,p=m,_<1))break;for(let S=0;S<4;S++){let M=m+(S===0?1:S===1?-1:S===2?r:-r);l[M]&&c[M]===-1&&(c[M]=m,h[u++]=M)}}for(;p!==f;){let b={x:o(p),z:a(p)};if(c[p]===f||te(e,b)<24&&i(b))return Gt(e,b);p=c[p]}return Gt(e,t)}var ze=(n,e)=>(n&1)===(e&1),ds=n=>n%2?-1:1,ps=n=>(n%2?"Ember":"Frost")+" "+(1+(n>>1)),Vr=(n,e)=>n.hold?Math.floor(n.clock[e%2]+1e-7):n.players.reduce((t,i)=>t+(ze(e,i.i)?i.score:0),0),Bn={x:0,z:0,r:13};function Yu(n,e){if(!n.hold||n.win>=0)return;let t=0;for(let i of n.players)!i.off&&!i.dead&&!i.shield&&!i.climb&&i.ride<0&&i.y<3&&te(i,Bn)<=Bn.r&&(t|=1<<i.i%2);if(n.control=t,t===1||t===2){let i=t-1,r=n.long?90:60;n.clock[i]=Math.min(r,n.clock[i]+e),n.clock[i]>=r-1e-7&&(n.clock[i]=r,n.win=i)}}function Ln(n,e,t=!1,i=!1){let r,s=1/0;for(let o of n.players)if(!ze(e.i,o.i)){let a=te(e,o)+(o.off?5e3:o.dead?3e3:o.shield?2e3:0)+(i&&!o.air?1300:0);t&&(a+=310*Math.abs(en(Gt(e,o)-e.yaw))),a<s&&(s=a,r=o)}return r}var Uc=(n,e)=>n.vehicles.find(t=>t.type==="heli"&&Math.sign(t.oz)===ds(e));function qu(n,e,t,i){let r=Uc(n,e.i);if(!r||r.driver>=0||r.respawn||r.patrol||r.nextPatrol>n.time){i(n,"message",e.i,{text:"Helicopter unavailable"});return}r.patrol={i:e.i,x:t.x,z:t.z,since:n.time,until:0,next:0,burst:0},r.nextPatrol=n.time+90,i(n,"sortie",e.i,{x:t.x,z:t.z})}function Zu(n,e,{damage:t,eye:i,log:r,concealed:s,sheltered:o}){for(let a of n.vehicles){let l=a.patrol;if(!l)continue;if(a.respawn||a.driver>=0){delete a.patrol;continue}let c=l.until&&n.time>=l.until,h=n.time*.45+Math.PI*(l.i%2),f=c?{x:a.ox,z:a.oz}:l.until?{x:Ge(l.x+20*Math.sin(h),-84,84),z:Ge(l.z+20*Math.cos(h),-196,196)}:l,u=te(a,f);if(c&&u<.6){a.y=Math.max(0,a.y-11*e),a.y||(Object.assign(a,{x:a.ox,z:a.oz,speed:0,yaw:a.oz>0?0:Math.PI}),delete a.patrol,r(n,"message",l.i,{text:"Pilot landed \xB7 Helicopter available"}));continue}if(a.y=Math.min(32,a.y+e*12),a.y<31)continue;!l.until&&u<8&&(l.until=n.time+30,l.next=n.time+.95),a.speed=Math.min(u/e,c||!l.until?39:14);let p=a.speed*e/Math.max(.001,u);a.x+=(f.x-a.x)*p,a.z+=(f.z-a.z)*p;let _=!c&&l.until&&n.players.filter(m=>!m.off&&!m.dead&&!m.shield&&!ze(l.i,m.i)&&te(l,m)<55&&!s(a,m)&&!o(n,m)&&_t(n,a,m,a.y+1.3,i(m)-.12)).sort((m,y)=>te(l,m)-te(l,y))[0];if(a.yaw+=Ge(en(Gt(a,_||f)-a.yaw),-e*3,e*3),!_||n.time<l.next)continue;let b=Math.random()<.36;l.burst=(l.burst+1)%3,l.next=n.time+(l.burst?.16:2.1),r(n,"squadFire",l.i,{x:a.x,y:a.y+1.3,z:a.z,X:_.x+(b?0:2),Y:i(_)-.15,Z:_.z+(b?0:1.5)}),b&&t(n,_.i,10,l.i,"Air support",a)}}function Ju(n,e,t){let i=t,r=s=>Math.abs(en(Gt(e,s)-e.yaw))+Math.abs(Math.atan2(s.y+1.4-e.y-1.5,te(e,s))-e.pitch);for(let[s,o]of n.vehicles.entries())o.patrol&&!ze(e.i,o.patrol.i)&&!o.respawn&&(!i.air||r(o)<r(i))&&(i={...o,i:100+s,air:!0,ride:s,flight:o.patrol.since});return i}function Fc(n,e){return!e.knife||e.scan||e.dead||e.ride>=0||!e.silent||n.ir||n.thermal&&n.aim?!1:Math.abs(en(Gt(n,e)-(n.yaw||0)))>1.48}function Ku(n,e,t,i,r,s){e.shield=e.camo=e.blend=0,e.seq=t.seq||0,e.cd=.68,e.swing=.39;let o=c=>!ze(e.i,c.i)&&!c.dead&&!c.off&&c.hp>0&&!c.shield&&!(c.ride>=0)&&!c.air&&Math.abs(c.y-e.y)<1.25&&te(e,c)<2.45&&Math.abs(en(Gt(e,c)-e.yaw))<.84&&_t(n,e,c,e.y+(e.prone?.4:e.low?.7:1.24),c.y+(c.prone?.4:c.low?.7:1.16)),a=[...n.players,...n.squad].filter(o).sort((c,h)=>te(e,c)-te(e,h))[0],l=a&&Math.abs(en(Gt(a,e)-a.yaw))>2.19;r(n,"slash",e.i,{rear:!!l,hit:!!a}),a&&(a.slot!=null?s(n,a,l?a.hp:44,r):i(n,a.i,44,e.i,l?"Silent takedown":"Knife",e,!1,l))}function ju(n,e,t,i,r,s){let o=a=>Math.abs(a.x-e.x)<e.w+.2&&Math.abs(a.z-e.z)<e.d+.2&&a.y<=(e.levels?4*e.levels:4.6)+.6&&!a.air;for(let a of n.players)!a.dead&&!a.off&&o(a)&&!ze(a.i,t)&&a.ride<0&&i(n,a.i,150,t,"Building collapse",e,!1,!0);for(let a of n.squad)!ze(a.i,t)&&o(a)&&s(n,a,a.hp,r);e.repair=n.time+3.1}function $u(n){for(let e of[...n.huts,...n.halls])!e.repair||n.time<e.repair||[...n.players,...n.squad,...n.vehicles,n.yeti].some(t=>t&&!t.dead&&!t.off&&!t.respawn&&t.y<=(e.levels?4*e.levels:4.6)+1&&Math.abs(t.x-e.x)<e.w+(t.type?3:1)&&Math.abs(t.z-e.z)<e.d+(t.type?3:1))||(n.structure(e.id,e.maxHP,!!e.levels),e.repair=0)}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Cf=0,ph=1,Rf=2;var jr=1,Pf=2,Ys=3,Pr=0,An=1,rn=2,$r=0,qs=1,or=2,mh=3,gh=4,If=5;var Qr=100,Lf=101,Df=102,Nf=103,Uf=104,Ff=200,zf=201,kf=202,Of=203,xh=204,yh=205,Bf=206,Gf=207,Vf=208,Hf=209,Wf=210,Xf=211,Yf=212,qf=213,Zf=214,Wa=0,Xa=1,Ya=2,Is=3,qa=4,Za=5,Ja=6,Ka=7,Go=0,Jf=1,Kf=2,Bi=0,vh=1,_h=2,Mh=3,bh=4,Sh=5,wh=6,Th=7;var Ah=300,es=301,Zs=302,vl=303,_l=304,Mr=1e3,Di=1001,br=1002,bn=1003,jf=1004;var Vo=1005;var Tn=1006,Ml=1007;var ar=1008;var Yn=1009,Eh=1010,Ch=1011,Js=1012,bl=1013,Si=1014,hi=1015,wi=1016,Sl=1017,wl=1018,ts=1020,Rh=35902,Ph=35899,Ih=1021,Lh=1022,Ti=1023,nr=1026,lr=1027,Ks=1028,Tl=1029,Ir=1030,Al=1031;var El=1033,Ho=33776,Wo=33777,Xo=33778,Yo=33779,Cl=35840,Rl=35841,Pl=35842,Il=35843,Ll=36196,Dl=37492,Nl=37496,Ul=37488,Fl=37489,qo=37490,zl=37491,kl=37808,Ol=37809,Bl=37810,Gl=37811,Vl=37812,Hl=37813,Wl=37814,Xl=37815,Yl=37816,ql=37817,Zl=37818,Jl=37819,Kl=37820,jl=37821,$l=36492,Ql=36494,ec=36495,tc=36283,nc=36284,Zo=36285,ic=36286;var Mo=2300,ja=2301,Ga=2302,sh=2303,oh=2400,ah=2401,lh=2402;var $f=3200;var Jo=0,Qf=1,cr="",tn="srgb",bo="srgb-linear",So="linear",Ot="srgb";var Va=7680;var ed=519,td=512,nd=513,id=514,Dh=515,rd=516,sd=517,Nh=518,Uh=519,od=35044;var Fh="300 es",li=2e3,Ls=2001;function zm(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function km(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Ds(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function ad(){let n=Ds("canvas");return n.style.display="block",n}var Qu={},Ns=null;function zh(...n){let e="THREE."+n.shift();Ns?Ns("log",e,...n):console.log(e,...n)}function ld(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function at(...n){n=ld(n);let e="THREE."+n.shift();if(Ns)Ns("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function ct(...n){n=ld(n);let e="THREE."+n.shift();if(Ns)Ns("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function _o(...n){let e=n.join(" ");e in Qu||(Qu[e]=!0,at(...n))}function cd(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}var hd={[Wa]:Wa,[Ya]:Ja,[qa]:qa,[Is]:Za,[Xa]:Xa,[Ja]:Ya,[Ka]:Ka,[Za]:Is},Ni=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},Dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var zc=Math.PI/180,$a=180/Math.PI;function Ko(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Dn[n&255]+Dn[n>>8&255]+Dn[n>>16&255]+Dn[n>>24&255]+"-"+Dn[e&255]+Dn[e>>8&255]+"-"+Dn[e>>16&15|64]+Dn[e>>24&255]+"-"+Dn[t&63|128]+Dn[t>>8&255]+"-"+Dn[t>>16&255]+Dn[t>>24&255]+Dn[i&255]+Dn[i>>8&255]+Dn[i>>16&255]+Dn[i>>24&255]).toLowerCase()}function Rt(n,e,t){return Math.max(e,Math.min(t,n))}function Om(n,e){return(n%e+e)%e}function kc(n,e,t){return(1-t)*n+t*e}function ud(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function kh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Bm(n,e){if(e.constructor===Float32Array)return n;let t=kh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Gm(n,e){if(e.constructor===Float32Array)return n;let t=kh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var Hh=class Hh{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Rt(this.x,e.x,t.x),this.y=Rt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Rt(this.x,e,t),this.y=Rt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Rt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Rt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Hh.prototype.isVector2=!0;var xt=Hh,Ui=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let l=i[r+0],c=i[r+1],h=i[r+2],f=i[r+3],u=s[o+0],p=s[o+1],_=s[o+2],b=s[o+3];if(f!==b||l!==u||c!==p||h!==_){let m=l*u+c*p+h*_+f*b;m<0&&(u=-u,p=-p,_=-_,b=-b,m=-m);let y=1-a;if(m<.9995){let S=Math.acos(m),M=Math.sin(S);y=Math.sin(y*S)/M,a=Math.sin(a*S)/M,l=l*y+u*a,c=c*y+p*a,h=h*y+_*a,f=f*y+b*a}else{l=l*y+u*a,c=c*y+p*a,h=h*y+_*a,f=f*y+b*a;let S=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=S,c*=S,h*=S,f*=S}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,r,s,o){let a=i[r],l=i[r+1],c=i[r+2],h=i[r+3],f=s[o],u=s[o+1],p=s[o+2],_=s[o+3];return e[t]=a*_+h*f+l*p-c*u,e[t+1]=l*_+h*u+c*f-a*p,e[t+2]=c*_+h*p+a*u-l*f,e[t+3]=h*_-a*f-l*u-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(r/2),f=a(s/2),u=l(i/2),p=l(r/2),_=l(s/2);switch(o){case"XYZ":this._x=u*h*f+c*p*_,this._y=c*p*f-u*h*_,this._z=c*h*_+u*p*f,this._w=c*h*f-u*p*_;break;case"YXZ":this._x=u*h*f+c*p*_,this._y=c*p*f-u*h*_,this._z=c*h*_-u*p*f,this._w=c*h*f+u*p*_;break;case"ZXY":this._x=u*h*f-c*p*_,this._y=c*p*f+u*h*_,this._z=c*h*_+u*p*f,this._w=c*h*f-u*p*_;break;case"ZYX":this._x=u*h*f-c*p*_,this._y=c*p*f+u*h*_,this._z=c*h*_-u*p*f,this._w=c*h*f+u*p*_;break;case"YZX":this._x=u*h*f+c*p*_,this._y=c*p*f+u*h*_,this._z=c*h*_-u*p*f,this._w=c*h*f-u*p*_;break;case"XZY":this._x=u*h*f-c*p*_,this._y=c*p*f-u*h*_,this._z=c*h*_+u*p*f,this._w=c*h*f+u*p*_;break;default:at("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],f=t[10],u=i+a+f;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(s-c)*p,this._z=(o-r)*p}else if(i>a&&i>f){let p=2*Math.sqrt(1+i-a-f);this._w=(h-l)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+c)/p}else if(a>f){let p=2*Math.sqrt(1+a-i-f);this._w=(s-c)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+f-i-a);this._w=(o-r)/p,this._x=(s+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Rt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+o*a+r*c-s*l,this._y=r*h+o*l+s*a-i*c,this._z=s*h+o*c+i*l-r*a,this._w=o*h-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,r=-r,s=-s,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Wh=class Wh{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ef.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ef.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*i),h=2*(a*t-s*r),f=2*(s*i-o*t);return this.x=t+l*c+o*f-a*h,this.y=i+l*h+a*c-s*f,this.z=r+l*f+s*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Rt(this.x,e.x,t.x),this.y=Rt(this.y,e.y,t.y),this.z=Rt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Rt(this.x,e,t),this.y=Rt(this.y,e,t),this.z=Rt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Rt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Oc.copy(this).projectOnVector(e),this.sub(Oc)}reflect(e){return this.sub(Oc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Rt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Wh.prototype.isVector3=!0;var $=Wh,Oc=new $,ef=new Ui,Xh=class Xh{constructor(e,t,i,r,s,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c)}set(e,t,i,r,s,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=r,h[2]=a,h[3]=t,h[4]=s,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],f=i[7],u=i[2],p=i[5],_=i[8],b=r[0],m=r[3],y=r[6],S=r[1],M=r[4],w=r[7],x=r[2],v=r[5],d=r[8];return s[0]=o*b+a*S+l*x,s[3]=o*m+a*M+l*v,s[6]=o*y+a*w+l*d,s[1]=c*b+h*S+f*x,s[4]=c*m+h*M+f*v,s[7]=c*y+h*w+f*d,s[2]=u*b+p*S+_*x,s[5]=u*m+p*M+_*v,s[8]=u*y+p*w+_*d,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-i*s*h+i*a*l+r*s*c-r*o*l}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],f=h*o-a*c,u=a*l-h*s,p=c*s-o*l,_=t*f+i*u+r*p;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/_;return e[0]=f*b,e[1]=(r*c-h*i)*b,e[2]=(a*i-r*o)*b,e[3]=u*b,e[4]=(h*t-r*l)*b,e[5]=(r*s-a*t)*b,e[6]=p*b,e[7]=(i*l-c*t)*b,e[8]=(o*t-i*s)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return _o("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Bc.makeScale(e,t)),this}rotate(e){return _o("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Bc.makeRotation(-e)),this}translate(e,t){return _o("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Bc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Xh.prototype.isMatrix3=!0;var ht=Xh,Bc=new ht,tf=new ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),nf=new ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Vm(){let n={enabled:!0,workingColorSpace:bo,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Ot&&(r.r=tr(r.r),r.g=tr(r.g),r.b=tr(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ot&&(r.r=Ps(r.r),r.g=Ps(r.g),r.b=Ps(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===cr?So:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[bo]:{primaries:e,whitePoint:i,transfer:So,toXYZ:tf,fromXYZ:nf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:tn},outputColorSpaceConfig:{drawingBufferColorSpace:tn}},[tn]:{primaries:e,whitePoint:i,transfer:Ot,toXYZ:tf,fromXYZ:nf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:tn}}}),n}var Ct=Vm();function tr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ps(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var ms,Qa=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{ms===void 0&&(ms=Ds("canvas")),ms.width=e.width,ms.height=e.height;let r=ms.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=ms}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ds("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=tr(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(tr(t[i]/255)*255):t[i]=tr(t[i]);return{data:t,width:e.width,height:e.height}}else return at("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Hm=0,Us=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Hm++}),this.uuid=Ko(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Gc(r[o].image)):s.push(Gc(r[o]))}else s=Gc(r);i.url=s}return t||(e.images[this.uuid]=i),i}};function Gc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Qa.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(at("Texture: Unable to serialize Texture."),{})}var Wm=0,Vc=new $,Un=class n extends Ni{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Di,r=Di,s=Tn,o=ar,a=Ti,l=Yn,c=n.DEFAULT_ANISOTROPY,h=cr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Wm++}),this.uuid=Ko(),this.name="",this.source=new Us(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new xt(0,0),this.repeat=new xt(1,1),this.center=new xt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ht,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Vc).x}get height(){return this.source.getSize(Vc).y}get depth(){return this.source.getSize(Vc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){at(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){at(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ah)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Mr:e.x=e.x-Math.floor(e.x);break;case Di:e.x=e.x<0?0:1;break;case br:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Mr:e.y=e.y-Math.floor(e.y);break;case Di:e.y=e.y<0?0:1;break;case br:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Un.DEFAULT_IMAGE=null;Un.DEFAULT_MAPPING=Ah;Un.DEFAULT_ANISOTROPY=1;var Yh=class Yh{constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,l=e.elements,c=l[0],h=l[4],f=l[8],u=l[1],p=l[5],_=l[9],b=l[2],m=l[6],y=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-b)<.01&&Math.abs(_-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+b)<.1&&Math.abs(_+m)<.1&&Math.abs(c+p+y-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,w=(p+1)/2,x=(y+1)/2,v=(h+u)/4,d=(f+b)/4,g=(_+m)/4;return M>w&&M>x?M<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(M),r=v/i,s=d/i):w>x?w<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(w),i=v/r,s=g/r):x<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(x),i=d/s,r=g/s),this.set(i,r,s,t),this}let S=Math.sqrt((m-_)*(m-_)+(f-b)*(f-b)+(u-h)*(u-h));return Math.abs(S)<.001&&(S=1),this.x=(m-_)/S,this.y=(f-b)/S,this.z=(u-h)/S,this.w=Math.acos((c+p+y-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Rt(this.x,e.x,t.x),this.y=Rt(this.y,e.y,t.y),this.z=Rt(this.z,e.z,t.z),this.w=Rt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Rt(this.x,e,t),this.y=Rt(this.y,e,t),this.z=Rt(this.z,e,t),this.w=Rt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Rt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Yh.prototype.isVector4=!0;var Jt=Yh,el=class extends Ni{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Tn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Jt(0,0,e,t),this.scissorTest=!1,this.viewport=new Jt(0,0,e,t),this.textures=[];let r=i.count;for(let s=0;s<r;s++)this.textures[s]=new Un({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Tn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Us(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Gn=class extends el{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},wo=class extends Un{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=bn,this.minFilter=bn,this.wrapR=Di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var tl=class extends Un{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=bn,this.minFilter=bn,this.wrapR=Di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var yl=class yl{constructor(e,t,i,r,s,o,a,l,c,h,f,u,p,_,b,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c,h,f,u,p,_,b,m)}set(e,t,i,r,s,o,a,l,c,h,f,u,p,_,b,m){let y=this.elements;return y[0]=e,y[4]=t,y[8]=i,y[12]=r,y[1]=s,y[5]=o,y[9]=a,y[13]=l,y[2]=c,y[6]=h,y[10]=f,y[14]=u,y[3]=p,y[7]=_,y[11]=b,y[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new yl().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,r=1/gs.setFromMatrixColumn(e,0).length(),s=1/gs.setFromMatrixColumn(e,1).length(),o=1/gs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){let u=o*h,p=o*f,_=a*h,b=a*f;t[0]=l*h,t[4]=-l*f,t[8]=c,t[1]=p+_*c,t[5]=u-b*c,t[9]=-a*l,t[2]=b-u*c,t[6]=_+p*c,t[10]=o*l}else if(e.order==="YXZ"){let u=l*h,p=l*f,_=c*h,b=c*f;t[0]=u+b*a,t[4]=_*a-p,t[8]=o*c,t[1]=o*f,t[5]=o*h,t[9]=-a,t[2]=p*a-_,t[6]=b+u*a,t[10]=o*l}else if(e.order==="ZXY"){let u=l*h,p=l*f,_=c*h,b=c*f;t[0]=u-b*a,t[4]=-o*f,t[8]=_+p*a,t[1]=p+_*a,t[5]=o*h,t[9]=b-u*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let u=o*h,p=o*f,_=a*h,b=a*f;t[0]=l*h,t[4]=_*c-p,t[8]=u*c+b,t[1]=l*f,t[5]=b*c+u,t[9]=p*c-_,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let u=o*l,p=o*c,_=a*l,b=a*c;t[0]=l*h,t[4]=b-u*f,t[8]=_*f+p,t[1]=f,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=p*f+_,t[10]=u-b*f}else if(e.order==="XZY"){let u=o*l,p=o*c,_=a*l,b=a*c;t[0]=l*h,t[4]=-f,t[8]=c*h,t[1]=u*f+b,t[5]=o*h,t[9]=p*f-_,t[2]=_*f-p,t[6]=a*h,t[10]=b*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Xm,e,Ym)}lookAt(e,t,i){let r=this.elements;return ei.subVectors(e,t),ei.lengthSq()===0&&(ei.z=1),ei.normalize(),mr.crossVectors(i,ei),mr.lengthSq()===0&&(Math.abs(i.z)===1?ei.x+=1e-4:ei.z+=1e-4,ei.normalize(),mr.crossVectors(i,ei)),mr.normalize(),ya.crossVectors(ei,mr),r[0]=mr.x,r[4]=ya.x,r[8]=ei.x,r[1]=mr.y,r[5]=ya.y,r[9]=ei.y,r[2]=mr.z,r[6]=ya.z,r[10]=ei.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],f=i[5],u=i[9],p=i[13],_=i[2],b=i[6],m=i[10],y=i[14],S=i[3],M=i[7],w=i[11],x=i[15],v=r[0],d=r[4],g=r[8],T=r[12],E=r[1],A=r[5],R=r[9],D=r[13],C=r[2],L=r[6],N=r[10],U=r[14],G=r[3],H=r[7],re=r[11],ce=r[15];return s[0]=o*v+a*E+l*C+c*G,s[4]=o*d+a*A+l*L+c*H,s[8]=o*g+a*R+l*N+c*re,s[12]=o*T+a*D+l*U+c*ce,s[1]=h*v+f*E+u*C+p*G,s[5]=h*d+f*A+u*L+p*H,s[9]=h*g+f*R+u*N+p*re,s[13]=h*T+f*D+u*U+p*ce,s[2]=_*v+b*E+m*C+y*G,s[6]=_*d+b*A+m*L+y*H,s[10]=_*g+b*R+m*N+y*re,s[14]=_*T+b*D+m*U+y*ce,s[3]=S*v+M*E+w*C+x*G,s[7]=S*d+M*A+w*L+x*H,s[11]=S*g+M*R+w*N+x*re,s[15]=S*T+M*D+w*U+x*ce,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],f=e[6],u=e[10],p=e[14],_=e[3],b=e[7],m=e[11],y=e[15],S=l*p-c*u,M=a*p-c*f,w=a*u-l*f,x=o*p-c*h,v=o*u-l*h,d=o*f-a*h;return t*(b*S-m*M+y*w)-i*(_*S-m*x+y*v)+r*(_*M-b*x+y*d)-s*(_*w-b*v+m*d)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-i*(s*h-a*l)+r*(s*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],f=e[9],u=e[10],p=e[11],_=e[12],b=e[13],m=e[14],y=e[15],S=t*a-i*o,M=t*l-r*o,w=t*c-s*o,x=i*l-r*a,v=i*c-s*a,d=r*c-s*l,g=h*b-f*_,T=h*m-u*_,E=h*y-p*_,A=f*m-u*b,R=f*y-p*b,D=u*y-p*m,C=S*D-M*R+w*A+x*E-v*T+d*g;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/C;return e[0]=(a*D-l*R+c*A)*L,e[1]=(r*R-i*D-s*A)*L,e[2]=(b*d-m*v+y*x)*L,e[3]=(u*v-f*d-p*x)*L,e[4]=(l*E-o*D-c*T)*L,e[5]=(t*D-r*E+s*T)*L,e[6]=(m*w-_*d-y*M)*L,e[7]=(h*d-u*w+p*M)*L,e[8]=(o*R-a*E+c*g)*L,e[9]=(i*E-t*R-s*g)*L,e[10]=(_*v-b*w+y*S)*L,e[11]=(f*w-h*v-p*S)*L,e[12]=(a*T-o*A-l*g)*L,e[13]=(t*A-i*T+r*g)*L,e[14]=(b*M-_*x-m*S)*L,e[15]=(h*x-f*M+u*S)*L,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,l=e.z,c=s*o,h=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,h*a+i,h*l-r*o,0,c*l-r*a,h*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,h=o+o,f=a+a,u=s*c,p=s*h,_=s*f,b=o*h,m=o*f,y=a*f,S=l*c,M=l*h,w=l*f,x=i.x,v=i.y,d=i.z;return r[0]=(1-(b+y))*x,r[1]=(p+w)*x,r[2]=(_-M)*x,r[3]=0,r[4]=(p-w)*v,r[5]=(1-(u+y))*v,r[6]=(m+S)*v,r[7]=0,r[8]=(_+M)*d,r[9]=(m-S)*d,r[10]=(1-(u+b))*d,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let o=gs.set(r[0],r[1],r[2]).length(),a=gs.set(r[4],r[5],r[6]).length(),l=gs.set(r[8],r[9],r[10]).length();s<0&&(o=-o),vi.copy(this);let c=1/o,h=1/a,f=1/l;return vi.elements[0]*=c,vi.elements[1]*=c,vi.elements[2]*=c,vi.elements[4]*=h,vi.elements[5]*=h,vi.elements[6]*=h,vi.elements[8]*=f,vi.elements[9]*=f,vi.elements[10]*=f,t.setFromRotationMatrix(vi),i.x=o,i.y=a,i.z=l,this}makePerspective(e,t,i,r,s,o,a=li,l=!1){let c=this.elements,h=2*s/(t-e),f=2*s/(i-r),u=(t+e)/(t-e),p=(i+r)/(i-r),_,b;if(l)_=s/(o-s),b=o*s/(o-s);else if(a===li)_=-(o+s)/(o-s),b=-2*o*s/(o-s);else if(a===Ls)_=-o/(o-s),b=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=b,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=li,l=!1){let c=this.elements,h=2/(t-e),f=2/(i-r),u=-(t+e)/(t-e),p=-(i+r)/(i-r),_,b;if(l)_=1/(o-s),b=o/(o-s);else if(a===li)_=-2/(o-s),b=-(o+s)/(o-s);else if(a===Ls)_=-1/(o-s),b=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=_,c[14]=b,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};yl.prototype.isMatrix4=!0;var Ht=yl,gs=new $,vi=new Ht,Xm=new $(0,0,0),Ym=new $(1,1,1),mr=new $,ya=new $,ei=new $,rf=new Ht,sf=new Ui,Fi=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],h=r[9],f=r[2],u=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(Rt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Rt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(Rt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Rt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Rt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Rt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,p),this._y=0);break;default:at("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return rf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(rf,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return sf.setFromEuler(this),this.setFromQuaternion(sf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Fi.DEFAULT_ORDER="XYZ";var To=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},qm=0,of=new $,xs=new Ui,Ji=new Ht,va=new $,po=new $,Zm=new $,Jm=new Ui,af=new $(1,0,0),lf=new $(0,1,0),cf=new $(0,0,1),hf={type:"added"},Km={type:"removed"},ys={type:"childadded",child:null},Hc={type:"childremoved",child:null},Qt=class n extends Ni{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:qm++}),this.uuid=Ko(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new $,t=new Fi,i=new Ui,r=new $(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ht},normalMatrix:{value:new ht}}),this.matrix=new Ht,this.matrixWorld=new Ht,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new To,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return xs.setFromAxisAngle(e,t),this.quaternion.multiply(xs),this}rotateOnWorldAxis(e,t){return xs.setFromAxisAngle(e,t),this.quaternion.premultiply(xs),this}rotateX(e){return this.rotateOnAxis(af,e)}rotateY(e){return this.rotateOnAxis(lf,e)}rotateZ(e){return this.rotateOnAxis(cf,e)}translateOnAxis(e,t){return of.copy(e).applyQuaternion(this.quaternion),this.position.add(of.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(af,e)}translateY(e){return this.translateOnAxis(lf,e)}translateZ(e){return this.translateOnAxis(cf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ji.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?va.copy(e):va.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),po.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ji.lookAt(po,va,this.up):Ji.lookAt(va,po,this.up),this.quaternion.setFromRotationMatrix(Ji),r&&(Ji.extractRotation(r.matrixWorld),xs.setFromRotationMatrix(Ji),this.quaternion.premultiply(xs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ct("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(hf),ys.child=e,this.dispatchEvent(ys),ys.child=null):ct("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Km),Hc.child=e,this.dispatchEvent(Hc),Hc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ji.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ji.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ji),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(hf),ys.child=e,this.dispatchEvent(ys),ys.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(po,e,Zm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(po,Jm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];s(e.shapes,f)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),f=o(e.shapes),u=o(e.skeletons),p=o(e.animations),_=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),p.length>0&&(i.animations=p),_.length>0&&(i.nodes=_)}return i.object=r,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Qt.DEFAULT_UP=new $(0,1,0);Qt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Qt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var er=class extends Qt{constructor(){super(),this.isGroup=!0,this.type="Group"}},jm={type:"move"},Fs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new er,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new er,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new $,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new $),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new er,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new $,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new $,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let b of e.hand.values()){let m=t.getJointPose(b,i),y=this._getHandJoint(c,b);m!==null&&(y.matrix.fromArray(m.transform.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=m.radius),y.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),p=.02,_=.005;c.inputState.pinching&&u>p+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=p-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(jm)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new er;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},fd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gr={h:0,s:0,l:0},_a={h:0,s:0,l:0};function Wc(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var rt=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=tn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ct.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=Ct.workingColorSpace){return this.r=e,this.g=t,this.b=i,Ct.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=Ct.workingColorSpace){if(e=Om(e,1),t=Rt(t,0,1),i=Rt(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=Wc(o,s,e+1/3),this.g=Wc(o,s,e),this.b=Wc(o,s,e-1/3)}return Ct.colorSpaceToWorking(this,r),this}setStyle(e,t=tn){function i(s){s!==void 0&&parseFloat(s)<1&&at("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:at("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);at("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=tn){let i=fd[e.toLowerCase()];return i!==void 0?this.setHex(i,t):at("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=tr(e.r),this.g=tr(e.g),this.b=tr(e.b),this}copyLinearToSRGB(e){return this.r=Ps(e.r),this.g=Ps(e.g),this.b=Ps(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=tn){return Ct.workingToColorSpace(Nn.copy(this),e),Math.round(Rt(Nn.r*255,0,255))*65536+Math.round(Rt(Nn.g*255,0,255))*256+Math.round(Rt(Nn.b*255,0,255))}getHexString(e=tn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ct.workingColorSpace){Ct.workingToColorSpace(Nn.copy(this),t);let i=Nn.r,r=Nn.g,s=Nn.b,o=Math.max(i,r,s),a=Math.min(i,r,s),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case i:l=(r-s)/f+(r<s?6:0);break;case r:l=(s-i)/f+2;break;case s:l=(i-r)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Ct.workingColorSpace){return Ct.workingToColorSpace(Nn.copy(this),t),e.r=Nn.r,e.g=Nn.g,e.b=Nn.b,e}getStyle(e=tn){Ct.workingToColorSpace(Nn.copy(this),e);let t=Nn.r,i=Nn.g,r=Nn.b;return e!==tn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(gr),this.setHSL(gr.h+e,gr.s+t,gr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(gr),e.getHSL(_a);let i=kc(gr.h,_a.h,t),r=kc(gr.s,_a.s,t),s=kc(gr.l,_a.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Nn=new rt;rt.NAMES=fd;var Ao=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new rt(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var zs=class extends Qt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Fi,this.environmentIntensity=1,this.environmentRotation=new Fi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},_i=new $,Ki=new $,Xc=new $,ji=new $,vs=new $,_s=new $,uf=new $,Yc=new $,qc=new $,Zc=new $,Jc=new Jt,Kc=new Jt,jc=new Jt,_r=class n{constructor(e=new $,t=new $,i=new $){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),_i.subVectors(e,t),r.cross(_i);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){_i.subVectors(r,t),Ki.subVectors(i,t),Xc.subVectors(e,t);let o=_i.dot(_i),a=_i.dot(Ki),l=_i.dot(Xc),c=Ki.dot(Ki),h=Ki.dot(Xc),f=o*c-a*a;if(f===0)return s.set(0,0,0),null;let u=1/f,p=(c*l-a*h)*u,_=(o*h-a*l)*u;return s.set(1-p-_,_,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,ji)===null?!1:ji.x>=0&&ji.y>=0&&ji.x+ji.y<=1}static getInterpolation(e,t,i,r,s,o,a,l){return this.getBarycoord(e,t,i,r,ji)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,ji.x),l.addScaledVector(o,ji.y),l.addScaledVector(a,ji.z),l)}static getInterpolatedAttribute(e,t,i,r,s,o){return Jc.setScalar(0),Kc.setScalar(0),jc.setScalar(0),Jc.fromBufferAttribute(e,t),Kc.fromBufferAttribute(e,i),jc.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Jc,s.x),o.addScaledVector(Kc,s.y),o.addScaledVector(jc,s.z),o}static isFrontFacing(e,t,i,r){return _i.subVectors(i,t),Ki.subVectors(e,t),_i.cross(Ki).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return _i.subVectors(this.c,this.b),Ki.subVectors(this.a,this.b),_i.cross(Ki).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,o,a;vs.subVectors(r,i),_s.subVectors(s,i),Yc.subVectors(e,i);let l=vs.dot(Yc),c=_s.dot(Yc);if(l<=0&&c<=0)return t.copy(i);qc.subVectors(e,r);let h=vs.dot(qc),f=_s.dot(qc);if(h>=0&&f<=h)return t.copy(r);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(i).addScaledVector(vs,o);Zc.subVectors(e,s);let p=vs.dot(Zc),_=_s.dot(Zc);if(_>=0&&p<=_)return t.copy(s);let b=p*c-l*_;if(b<=0&&c>=0&&_<=0)return a=c/(c-_),t.copy(i).addScaledVector(_s,a);let m=h*_-p*f;if(m<=0&&f-h>=0&&p-_>=0)return uf.subVectors(s,r),a=(f-h)/(f-h+(p-_)),t.copy(r).addScaledVector(uf,a);let y=1/(m+b+u);return o=b*y,a=u*y,t.copy(i).addScaledVector(vs,o).addScaledVector(_s,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},zi=class{constructor(e=new $(1/0,1/0,1/0),t=new $(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Mi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Mi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Mi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Mi):Mi.fromBufferAttribute(s,o),Mi.applyMatrix4(e.matrixWorld),this.expandByPoint(Mi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ma.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ma.copy(i.boundingBox)),Ma.applyMatrix4(e.matrixWorld),this.union(Ma)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Mi),Mi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(mo),ba.subVectors(this.max,mo),Ms.subVectors(e.a,mo),bs.subVectors(e.b,mo),Ss.subVectors(e.c,mo),xr.subVectors(bs,Ms),yr.subVectors(Ss,bs),Hr.subVectors(Ms,Ss);let t=[0,-xr.z,xr.y,0,-yr.z,yr.y,0,-Hr.z,Hr.y,xr.z,0,-xr.x,yr.z,0,-yr.x,Hr.z,0,-Hr.x,-xr.y,xr.x,0,-yr.y,yr.x,0,-Hr.y,Hr.x,0];return!$c(t,Ms,bs,Ss,ba)||(t=[1,0,0,0,1,0,0,0,1],!$c(t,Ms,bs,Ss,ba))?!1:(Sa.crossVectors(xr,yr),t=[Sa.x,Sa.y,Sa.z],$c(t,Ms,bs,Ss,ba))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Mi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Mi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:($i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),$i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),$i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),$i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),$i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),$i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),$i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),$i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints($i),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},$i=[new $,new $,new $,new $,new $,new $,new $,new $],Mi=new $,Ma=new zi,Ms=new $,bs=new $,Ss=new $,xr=new $,yr=new $,Hr=new $,mo=new $,ba=new $,Sa=new $,Wr=new $;function $c(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){Wr.fromArray(n,s);let a=r.x*Math.abs(Wr.x)+r.y*Math.abs(Wr.y)+r.z*Math.abs(Wr.z),l=e.dot(Wr),c=t.dot(Wr),h=i.dot(Wr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var ln=new $,wa=new xt,$m=0,nn=class extends Ni{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:$m++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=od,this.updateRanges=[],this.gpuType=hi,this.version=0,this._normalizationScale=e!==void 0?kh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)wa.fromBufferAttribute(this,t),wa.applyMatrix3(e),this.setXY(t,wa.x,wa.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)ln.fromBufferAttribute(this,t),ln.applyMatrix3(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)ln.fromBufferAttribute(this,t),ln.applyMatrix4(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)ln.fromBufferAttribute(this,t),ln.applyNormalMatrix(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)ln.fromBufferAttribute(this,t),ln.transformDirection(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Bm(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Gm(e,this.array)}};var Eo=class extends nn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Co=class extends nn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var gt=class extends nn{constructor(e,t,i){super(new Float32Array(e),t,i)}},Qm=new zi,go=new $,Qc=new $,ir=class{constructor(e=new $,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Qm.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;go.subVectors(e,this.center);let t=go.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(go,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Qc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(go.copy(e.center).add(Qc)),this.expandByPoint(go.copy(e.center).sub(Qc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},e0=0,ai=new Ht,eh=new Qt,ws=new $,ti=new zi,xo=new zi,_n=new $,Vt=class n extends Ni{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:e0++}),this.uuid=Ko(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(zm(e)?Co:Eo)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new ht().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ai.makeRotationFromQuaternion(e),this.applyMatrix4(ai),this}rotateX(e){return ai.makeRotationX(e),this.applyMatrix4(ai),this}rotateY(e){return ai.makeRotationY(e),this.applyMatrix4(ai),this}rotateZ(e){return ai.makeRotationZ(e),this.applyMatrix4(ai),this}translate(e,t,i){return ai.makeTranslation(e,t,i),this.applyMatrix4(ai),this}scale(e,t,i){return ai.makeScale(e,t,i),this.applyMatrix4(ai),this}lookAt(e){return eh.lookAt(e),eh.updateMatrix(),this.applyMatrix4(eh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ws).negate(),this.translate(ws.x,ws.y,ws.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new gt(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&at("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new zi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ct("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new $(-1/0,-1/0,-1/0),new $(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];ti.setFromBufferAttribute(s),this.morphTargetsRelative?(_n.addVectors(this.boundingBox.min,ti.min),this.boundingBox.expandByPoint(_n),_n.addVectors(this.boundingBox.max,ti.max),this.boundingBox.expandByPoint(_n)):(this.boundingBox.expandByPoint(ti.min),this.boundingBox.expandByPoint(ti.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ct('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ir);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ct("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new $,1/0);return}if(e){let i=this.boundingSphere.center;if(ti.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];xo.setFromBufferAttribute(a),this.morphTargetsRelative?(_n.addVectors(ti.min,xo.min),ti.expandByPoint(_n),_n.addVectors(ti.max,xo.max),ti.expandByPoint(_n)):(ti.expandByPoint(xo.min),ti.expandByPoint(xo.max))}ti.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)_n.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(_n));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)_n.fromBufferAttribute(a,c),l&&(ws.fromBufferAttribute(e,c),_n.add(ws)),r=Math.max(r,i.distanceToSquared(_n))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&ct('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ct("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new nn(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let T=0;T<i.count;T++)a[T]=new $,l[T]=new $;let h=new $,f=new $,u=new $,p=new xt,_=new xt,b=new xt,m=new $,y=new $;function S(T,E,A){c[T]=c[E]=c[A]=1,h.fromBufferAttribute(i,T),f.fromBufferAttribute(i,E),u.fromBufferAttribute(i,A),p.fromBufferAttribute(s,T),_.fromBufferAttribute(s,E),b.fromBufferAttribute(s,A),f.sub(h),u.sub(h),_.sub(p),b.sub(p);let R=1/(_.x*b.y-b.x*_.y);isFinite(R)&&(m.copy(f).multiplyScalar(b.y).addScaledVector(u,-_.y).multiplyScalar(R),y.copy(u).multiplyScalar(_.x).addScaledVector(f,-b.x).multiplyScalar(R),a[T].add(m),a[E].add(m),a[A].add(m),l[T].add(y),l[E].add(y),l[A].add(y))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let T=0,E=M.length;T<E;++T){let A=M[T],R=A.start,D=A.count;for(let C=R,L=R+D;C<L;C+=3)S(e.getX(C+0),e.getX(C+1),e.getX(C+2))}let w=new $,x=new $,v=new $,d=new $;function g(T){v.fromBufferAttribute(r,T),d.copy(v);let E=a[T];w.copy(E),w.sub(v.multiplyScalar(v.dot(E))).normalize(),x.crossVectors(d,E);let R=x.dot(l[T])<0?-1:1;o.setXYZW(T,w.x,w.y,w.z,R)}for(let T=0,E=i.count;T<E;++T)c[T]&&g(T);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new nn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,p=i.count;u<p;u++)i.setXYZ(u,0,0,0);let r=new $,s=new $,o=new $,a=new $,l=new $,c=new $,h=new $,f=new $;if(e)for(let u=0,p=e.count;u<p;u+=3){let _=e.getX(u+0),b=e.getX(u+1),m=e.getX(u+2);r.fromBufferAttribute(t,_),s.fromBufferAttribute(t,b),o.fromBufferAttribute(t,m),h.subVectors(o,s),f.subVectors(r,s),h.cross(f),a.fromBufferAttribute(i,_),l.fromBufferAttribute(i,b),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(_,a.x,a.y,a.z),i.setXYZ(b,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,p=t.count;u<p;u+=3)r.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),h.subVectors(o,s),f.subVectors(r,s),h.cross(f),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)_n.fromBufferAttribute(e,t),_n.normalize(),e.setXYZ(t,_n.x,_n.y,_n.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,f=a.normalized,u=new c.constructor(l.length*h),p=0,_=0;for(let b=0,m=l.length;b<m;b++){a.isInterleavedBufferAttribute?p=l[b]*a.data.stride+a.offset:p=l[b]*h;for(let y=0;y<h;y++)u[_++]=c[p++]}return new nn(u,h,f)}if(this.index===null)return at("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=e(l,i);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let h=0,f=c.length;h<f;h++){let u=c[h],p=e(u,i);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let p=c[f];h.push(p.toJSON(e.data))}h.length>0&&(r[l]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(t))}let s=e.morphAttributes;for(let c in s){let h=[],f=s[c];for(let u=0,p=f.length;u<p;u++)h.push(f[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var th=new $,t0=new $,n0=new ht,bi=class{constructor(e=new $(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=th.subVectors(i,t).cross(t0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let r=e.delta(th),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(r,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||n0.getNormalMatrix(e),r=this.coplanarPoint(th).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},i0=0,ki=class extends Ni{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:i0++}),this.uuid=Ko(),this.name="",this.type="Material",this.blending=qs,this.side=Pr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=xh,this.blendDst=yh,this.blendEquation=Qr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new rt(0,0,0),this.blendAlpha=0,this.depthFunc=Is,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ed,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Va,this.stencilZFail=Va,this.stencilZPass=Va,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){at(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){at(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new rt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new bi().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new xt().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new xt().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Qi=new $,nh=new $,Ta=new $,Aa=new $,Ro=class{constructor(e=new $,t=new $(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Qi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Qi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Qi.copy(this.origin).addScaledVector(this.direction,t),Qi.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){nh.copy(e).add(t).multiplyScalar(.5),Ta.copy(t).sub(e).normalize(),Aa.copy(this.origin).sub(nh);let s=e.distanceTo(t)*.5,o=-this.direction.dot(Ta),a=Aa.dot(this.direction),l=-Aa.dot(Ta),c=Aa.lengthSq(),h=Math.abs(1-o*o),f,u,p,_;if(h>0)if(f=o*l-a,u=o*a-l,_=s*h,f>=0)if(u>=-_)if(u<=_){let b=1/h;f*=b,u*=b,p=f*(f+o*u+2*a)+u*(o*f+u+2*l)+c}else u=s,f=Math.max(0,-(o*u+a)),p=-f*f+u*(u+2*l)+c;else u=-s,f=Math.max(0,-(o*u+a)),p=-f*f+u*(u+2*l)+c;else u<=-_?(f=Math.max(0,-(-o*s+a)),u=f>0?-s:Math.min(Math.max(-s,-l),s),p=-f*f+u*(u+2*l)+c):u<=_?(f=0,u=Math.min(Math.max(-s,-l),s),p=u*(u+2*l)+c):(f=Math.max(0,-(o*s+a)),u=f>0?s:Math.min(Math.max(-s,-l),s),p=-f*f+u*(u+2*l)+c);else u=o>0?-s:s,f=Math.max(0,-(o*u+a)),p=-f*f+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(nh).addScaledVector(Ta,u),p}intersectSphere(e,t){if(e.radius<0)return null;Qi.subVectors(e.center,this.origin);let i=Qi.dot(this.direction),r=Qi.dot(Qi)-i*i,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,r=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,r=(e.min.x-u.x)*c),h>=0?(s=(e.min.y-u.y)*h,o=(e.max.y-u.y)*h):(s=(e.max.y-u.y)*h,o=(e.min.y-u.y)*h),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),f>=0?(a=(e.min.z-u.z)*f,l=(e.max.z-u.z)*f):(a=(e.max.z-u.z)*f,l=(e.min.z-u.z)*f),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Qi)!==null}intersectTriangle(e,t,i,r,s){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,f=e.x-o.x,u=e.y-o.y,p=e.z-o.z,_=t.x-o.x,b=t.y-o.y,m=t.z-o.z,y=i.x-o.x,S=i.y-o.y,M=i.z-o.z,w=Math.abs(l),x=Math.abs(c),v=Math.abs(h),d,g,T,E,A,R,D,C,L,N,U,G;if(w>=x&&w>=v?(T=l,R=f,L=_,G=y,l>=0?(d=c,g=h,E=u,A=p,D=b,C=m,N=S,U=M):(d=h,g=c,E=p,A=u,D=m,C=b,N=M,U=S)):x>=v?(T=c,R=u,L=b,G=S,c>=0?(d=h,g=l,E=p,A=f,D=m,C=_,N=M,U=y):(d=l,g=h,E=f,A=p,D=_,C=m,N=y,U=M)):(T=h,R=p,L=m,G=M,h>=0?(d=l,g=c,E=f,A=u,D=_,C=b,N=y,U=S):(d=c,g=l,E=u,A=f,D=b,C=_,N=S,U=y)),T===0)return null;let H=d/T,re=g/T,ce=1/T,Ie=E-H*R,ke=A-re*R,le=D-H*L,W=C-re*L,J=N-H*G,Z=U-re*G,X=J*W-Z*le,oe=Ie*Z-ke*J,_e=le*ke-W*Ie;if(r){if(X<0||oe<0||_e<0)return null}else if((X<0||oe<0||_e<0)&&(X>0||oe>0||_e>0))return null;let ve=X+oe+_e;if(ve===0)return null;let B=ce*(X*R+oe*L+_e*G);return(ve>0?B<0:B>0)?null:this.at(B/ve,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},qt=class extends ki{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fi,this.combine=Go,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ff=new Ht,Xr=new Ro,Ea=new ir,df=new $,Ca=new $,Ra=new $,Pa=new $,ih=new $,Ia=new $,pf=new $,La=new $,Nt=class extends Qt{constructor(e=new Vt,t=new qt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){Ia.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=a[l],f=s[l];h!==0&&(ih.fromBufferAttribute(f,e),o?Ia.addScaledVector(ih,h):Ia.addScaledVector(ih.sub(t),h))}t.add(Ia)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ea.copy(i.boundingSphere),Ea.applyMatrix4(s),Xr.copy(e.ray).recast(e.near),!(Ea.containsPoint(Xr.origin)===!1&&(Xr.intersectSphere(Ea,df)===null||Xr.origin.distanceToSquared(df)>(e.far-e.near)**2))&&(ff.copy(s).invert(),Xr.copy(e.ray).applyMatrix4(ff),!(i.boundingBox!==null&&Xr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Xr)))}_computeIntersections(e,t,i){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,f=s.attributes.normal,u=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,b=u.length;_<b;_++){let m=u[_],y=o[m.materialIndex],S=Math.max(m.start,p.start),M=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let w=S,x=M;w<x;w+=3){let v=a.getX(w),d=a.getX(w+1),g=a.getX(w+2);r=Da(this,y,e,i,c,h,f,v,d,g),r&&(r.faceIndex=Math.floor(w/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let _=Math.max(0,p.start),b=Math.min(a.count,p.start+p.count);for(let m=_,y=b;m<y;m+=3){let S=a.getX(m),M=a.getX(m+1),w=a.getX(m+2);r=Da(this,o,e,i,c,h,f,S,M,w),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let _=0,b=u.length;_<b;_++){let m=u[_],y=o[m.materialIndex],S=Math.max(m.start,p.start),M=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let w=S,x=M;w<x;w+=3){let v=w,d=w+1,g=w+2;r=Da(this,y,e,i,c,h,f,v,d,g),r&&(r.faceIndex=Math.floor(w/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let _=Math.max(0,p.start),b=Math.min(l.count,p.start+p.count);for(let m=_,y=b;m<y;m+=3){let S=m,M=m+1,w=m+2;r=Da(this,o,e,i,c,h,f,S,M,w),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function r0(n,e,t,i,r,s,o,a){let l;if(e.side===An?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===Pr,a),l===null)return null;La.copy(a),La.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(La);return c<t.near||c>t.far?null:{distance:c,point:La.clone(),object:n}}function Da(n,e,t,i,r,s,o,a,l,c){n.getVertexPosition(a,Ca),n.getVertexPosition(l,Ra),n.getVertexPosition(c,Pa);let h=r0(n,e,t,i,Ca,Ra,Pa,pf);if(h){let f=new $;_r.getBarycoord(pf,Ca,Ra,Pa,f),r&&(h.uv=_r.getInterpolatedAttribute(r,a,l,c,f,new xt)),s&&(h.uv1=_r.getInterpolatedAttribute(s,a,l,c,f,new xt)),o&&(h.normal=_r.getInterpolatedAttribute(o,a,l,c,f,new $),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new $,materialIndex:0};_r.getNormal(Ca,Ra,Pa,u.normal),h.face=u,h.barycoord=f}return h}var qr=class extends Un{constructor(e=null,t=1,i=1,r,s,o,a,l,c=bn,h=bn,f,u){super(null,o,a,l,c,h,r,s,f,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ks=class extends nn{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ts=new Ht,mf=new Ht,Na=[],gf=new zi,s0=new Ht,yo=new Nt,vo=new ir,rr=class extends Nt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ks(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,s0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new zi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ts),gf.copy(e.boundingBox).applyMatrix4(Ts),this.boundingBox.union(gf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ir),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ts),vo.copy(e.boundingSphere).applyMatrix4(Ts),this.boundingSphere.union(vo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(yo.geometry=this.geometry,yo.material=this.material,yo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),vo.copy(this.boundingSphere),vo.applyMatrix4(i),e.ray.intersectsSphere(vo)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Ts),mf.multiplyMatrices(i,Ts),yo.matrixWorld=mf,yo.raycast(e,Na);for(let o=0,a=Na.length;o<a;o++){let l=Na[o];l.instanceId=s,l.object=this,t.push(l)}Na.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ks(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new qr(new Float32Array(r*this.count),r,this.count,Ks,hi));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;return s[l]=a,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Yr=new ir,o0=new xt(.5,.5),Ua=new $,Sr=class{constructor(e=new bi,t=new bi,i=new bi,r=new bi,s=new bi,o=new bi){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=li,i=!1){let r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],h=s[4],f=s[5],u=s[6],p=s[7],_=s[8],b=s[9],m=s[10],y=s[11],S=s[12],M=s[13],w=s[14],x=s[15];if(r[0].setComponents(c-o,p-h,y-_,x-S).normalize(),r[1].setComponents(c+o,p+h,y+_,x+S).normalize(),r[2].setComponents(c+a,p+f,y+b,x+M).normalize(),r[3].setComponents(c-a,p-f,y-b,x-M).normalize(),i)r[4].setComponents(l,u,m,w).normalize(),r[5].setComponents(c-l,p-u,y-m,x-w).normalize();else if(r[4].setComponents(c-l,p-u,y-m,x-w).normalize(),t===li)r[5].setComponents(c+l,p+u,y+m,x+w).normalize();else if(t===Ls)r[5].setComponents(l,u,m,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Yr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Yr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Yr)}intersectsSprite(e){Yr.center.set(0,0,0);let t=o0.distanceTo(e.center);return Yr.radius=.7071067811865476+t,Yr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Yr)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(Ua.x=r.normal.x>0?e.max.x:e.min.x,Ua.y=r.normal.y>0?e.max.y:e.min.y,Ua.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ua)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},xf=new Ht,nl=class n{constructor(){this.coordinateSystem=li,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){let s=t[r];xf.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new Sr),i[r].setFromProjectionMatrix(xf,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Sr),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new n().copy(this)}};var wr=class extends ki{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new rt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},yf=new Ht,ch=new Ro,Fa=new ir,za=new $,Oi=class extends Qt{constructor(e=new Vt,t=new wr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Fa.copy(i.boundingSphere),Fa.applyMatrix4(r),Fa.radius+=s,e.ray.intersectsSphere(Fa)===!1)return;yf.copy(r).invert(),ch.copy(e.ray).applyMatrix4(yf);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,f=i.attributes.position;if(c!==null){let u=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let _=u,b=p;_<b;_++){let m=c.getX(_);za.fromBufferAttribute(f,m),vf(za,m,l,r,e,t,this)}}else{let u=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let _=u,b=p;_<b;_++)za.fromBufferAttribute(f,_),vf(za,_,l,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function vf(n,e,t,i,r,s,o){let a=ch.distanceSqToPoint(n);if(a<t){let l=new $;ch.closestPointToPoint(n,l),l.applyMatrix4(i);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Po=class extends Un{constructor(e=[],t=es,i,r,s,o,a,l,c,h){super(e,t,i,r,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Tr=class extends Un{constructor(e,t,i,r,s,o,a,l,c){super(e,t,i,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var sr=class extends Un{constructor(e,t,i=Si,r,s,o,a=bn,l=bn,c,h=nr,f=1){if(h!==nr&&h!==lr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:f};super(u,r,s,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Us(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Io=class extends sr{constructor(e,t=Si,i=es,r,s,o=bn,a=bn,l,c=nr){let h={width:e,height:e,depth:1},f=[h,h,h,h,h,h];super(e,e,t,i,r,s,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Lo=class extends Un{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ci=class n extends Vt{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],h=[],f=[],u=0,p=0;_("z","y","x",-1,-1,i,t,e,o,s,0),_("z","y","x",1,-1,i,t,-e,o,s,1),_("x","z","y",1,1,e,i,t,r,o,2),_("x","z","y",1,-1,e,i,-t,r,o,3),_("x","y","z",1,-1,e,t,i,r,s,4),_("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new gt(c,3)),this.setAttribute("normal",new gt(h,3)),this.setAttribute("uv",new gt(f,2));function _(b,m,y,S,M,w,x,v,d,g,T){let E=w/d,A=x/g,R=w/2,D=x/2,C=v/2,L=d+1,N=g+1,U=0,G=0,H=new $;for(let re=0;re<N;re++){let ce=re*A-D;for(let Ie=0;Ie<L;Ie++){let ke=Ie*E-R;H[b]=ke*S,H[m]=ce*M,H[y]=C,c.push(H.x,H.y,H.z),H[b]=0,H[m]=0,H[y]=v>0?1:-1,h.push(H.x,H.y,H.z),f.push(Ie/d),f.push(1-re/g),U+=1}}for(let re=0;re<g;re++)for(let ce=0;ce<d;ce++){let Ie=u+ce+L*re,ke=u+ce+L*(re+1),le=u+(ce+1)+L*(re+1),W=u+(ce+1)+L*re;l.push(Ie,ke,W),l.push(ke,le,W),G+=6}a.addGroup(p,G,T),p+=G,u+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Os=class n extends Vt{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);let s=[],o=[],a=[],l=[],c=new $,h=new xt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=t;f++,u+=3){let p=i+f/t*r;c.x=e*Math.cos(p),c.y=e*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/e+1)/2,h.y=(o[u+1]/e+1)/2,l.push(h.x,h.y)}for(let f=1;f<=t;f++)s.push(f,f+1,0);this.setIndex(s),this.setAttribute("position",new gt(o,3)),this.setAttribute("normal",new gt(a,3)),this.setAttribute("uv",new gt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Zr=class n extends Vt{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let h=[],f=[],u=[],p=[],_=0,b=[],m=i/2,y=0;S(),o===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new gt(f,3)),this.setAttribute("normal",new gt(u,3)),this.setAttribute("uv",new gt(p,2));function S(){let w=new $,x=new $,v=0,d=(t-e)/i;for(let g=0;g<=s;g++){let T=[],E=g/s,A=E*(t-e)+e;for(let R=0;R<=r;R++){let D=R/r,C=D*l+a,L=Math.sin(C),N=Math.cos(C);x.x=A*L,x.y=-E*i+m,x.z=A*N,f.push(x.x,x.y,x.z),w.set(L,d,N).normalize(),u.push(w.x,w.y,w.z),p.push(D,1-E),T.push(_++)}b.push(T)}for(let g=0;g<r;g++)for(let T=0;T<s;T++){let E=b[T][g],A=b[T+1][g],R=b[T+1][g+1],D=b[T][g+1];(e>0||T!==0)&&(h.push(E,A,D),v+=3),(t>0||T!==s-1)&&(h.push(A,R,D),v+=3)}c.addGroup(y,v,0),y+=v}function M(w){let x=_,v=new xt,d=new $,g=0,T=w===!0?e:t,E=w===!0?1:-1;for(let R=1;R<=r;R++)f.push(0,m*E,0),u.push(0,E,0),p.push(.5,.5),_++;let A=_;for(let R=0;R<=r;R++){let C=R/r*l+a,L=Math.cos(C),N=Math.sin(C);d.x=T*N,d.y=m*E,d.z=T*L,f.push(d.x,d.y,d.z),u.push(0,E,0),v.x=L*.5+.5,v.y=N*.5*E+.5,p.push(v.x,v.y),_++}for(let R=0;R<r;R++){let D=x+R,C=A+R;w===!0?h.push(C,C+1,D):h.push(C+1,C,D),g+=3}c.addGroup(y,g,w===!0?1:2),y+=g}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Do=class n extends Zr{constructor(e=1,t=1,i=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,e,t,i,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},il=class n extends Vt{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};let s=[],o=[];a(r),c(i),h(),this.setAttribute("position",new gt(s,3)),this.setAttribute("normal",new gt(s.slice(),3)),this.setAttribute("uv",new gt(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(S){let M=new $,w=new $,x=new $;for(let v=0;v<t.length;v+=3)p(t[v+0],M),p(t[v+1],w),p(t[v+2],x),l(M,w,x,S)}function l(S,M,w,x){let v=x+1,d=[];for(let g=0;g<=v;g++){d[g]=[];let T=S.clone().lerp(w,g/v),E=M.clone().lerp(w,g/v),A=v-g;for(let R=0;R<=A;R++)R===0&&g===v?d[g][R]=T:d[g][R]=T.clone().lerp(E,R/A)}for(let g=0;g<v;g++)for(let T=0;T<2*(v-g)-1;T++){let E=Math.floor(T/2);T%2===0?(u(d[g][E+1]),u(d[g+1][E]),u(d[g][E])):(u(d[g][E+1]),u(d[g+1][E+1]),u(d[g+1][E]))}}function c(S){let M=new $;for(let w=0;w<s.length;w+=3)M.x=s[w+0],M.y=s[w+1],M.z=s[w+2],M.normalize().multiplyScalar(S),s[w+0]=M.x,s[w+1]=M.y,s[w+2]=M.z}function h(){let S=new $;for(let M=0;M<s.length;M+=3){S.x=s[M+0],S.y=s[M+1],S.z=s[M+2];let w=m(S)/2/Math.PI+.5,x=y(S)/Math.PI+.5;o.push(w,1-x)}_(),f()}function f(){for(let S=0;S<o.length;S+=6){let M=o[S+0],w=o[S+2],x=o[S+4],v=Math.max(M,w,x),d=Math.min(M,w,x);v>.9&&d<.1&&(M<.2&&(o[S+0]+=1),w<.2&&(o[S+2]+=1),x<.2&&(o[S+4]+=1))}}function u(S){s.push(S.x,S.y,S.z)}function p(S,M){let w=S*3;M.x=e[w+0],M.y=e[w+1],M.z=e[w+2]}function _(){let S=new $,M=new $,w=new $,x=new $,v=new xt,d=new xt,g=new xt;for(let T=0,E=0;T<s.length;T+=9,E+=6){S.set(s[T+0],s[T+1],s[T+2]),M.set(s[T+3],s[T+4],s[T+5]),w.set(s[T+6],s[T+7],s[T+8]),v.set(o[E+0],o[E+1]),d.set(o[E+2],o[E+3]),g.set(o[E+4],o[E+5]),x.copy(S).add(M).add(w).divideScalar(3);let A=m(x);b(v,E+0,S,A),b(d,E+2,M,A),b(g,E+4,w,A)}}function b(S,M,w,x){x<0&&S.x===1&&(o[M]=S.x-1),w.x===0&&w.z===0&&(o[M]=x/2/Math.PI+.5)}function m(S){return Math.atan2(S.z,-S.x)}function y(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}};var Ar=class n extends il{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var Vn=class n extends Vt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(i),l=Math.floor(r),c=a+1,h=l+1,f=e/a,u=t/l,p=[],_=[],b=[],m=[];for(let y=0;y<h;y++){let S=y*u-o;for(let M=0;M<c;M++){let w=M*f-s;_.push(w,-S,0),b.push(0,0,1),m.push(M/a),m.push(1-y/l)}}for(let y=0;y<l;y++)for(let S=0;S<a;S++){let M=S+c*y,w=S+c*(y+1),x=S+1+c*(y+1),v=S+1+c*y;p.push(M,w,v),p.push(w,x,v)}this.setIndex(p),this.setAttribute("position",new gt(_,3)),this.setAttribute("normal",new gt(b,3)),this.setAttribute("uv",new gt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Jr=class n extends Vt{constructor(e=.5,t=1,i=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:o},i=Math.max(3,i),r=Math.max(1,r);let a=[],l=[],c=[],h=[],f=e,u=(t-e)/r,p=new $,_=new xt;for(let b=0;b<=r;b++){for(let m=0;m<=i;m++){let y=s+m/i*o;p.x=f*Math.cos(y),p.y=f*Math.sin(y),l.push(p.x,p.y,p.z),c.push(0,0,1),_.x=(p.x/t+1)/2,_.y=(p.y/t+1)/2,h.push(_.x,_.y)}f+=u}for(let b=0;b<r;b++){let m=b*(i+1);for(let y=0;y<i;y++){let S=y+m,M=S,w=S+i+1,x=S+i+2,v=S+1;a.push(M,w,v),a.push(w,x,v)}}this.setIndex(a),this.setAttribute("position",new gt(l,3)),this.setAttribute("normal",new gt(c,3)),this.setAttribute("uv",new gt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Bs=class n extends Vt{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new $,u=new $,p=[],_=[],b=[],m=[];for(let y=0;y<=i;y++){let S=[],M=y/i,w=o+M*a,x=e*Math.cos(w),v=Math.sqrt(e*e-x*x),d=0;y===0&&o===0?d=.5/t:y===i&&l===Math.PI&&(d=-.5/t);for(let g=0;g<=t;g++){let T=g/t,E=r+T*s;f.x=-v*Math.cos(E),f.y=x,f.z=v*Math.sin(E),_.push(f.x,f.y,f.z),u.copy(f).normalize(),b.push(u.x,u.y,u.z),m.push(T+d,1-M),S.push(c++)}h.push(S)}for(let y=0;y<i;y++)for(let S=0;S<t;S++){let M=h[y][S+1],w=h[y][S],x=h[y+1][S],v=h[y+1][S+1];(y!==0||o>0)&&p.push(M,w,v),(y!==i-1||l<Math.PI)&&p.push(w,x,v)}this.setIndex(p),this.setAttribute("position",new gt(_,3)),this.setAttribute("normal",new gt(b,3)),this.setAttribute("uv",new gt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Gs=class n extends Vt{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s,thetaStart:o,thetaLength:a},i=Math.floor(i),r=Math.floor(r);let l=[],c=[],h=[],f=[],u=new $,p=new $,_=new $;for(let b=0;b<=i;b++){let m=o+b/i*a;for(let y=0;y<=r;y++){let S=y/r*s;p.x=(e+t*Math.cos(m))*Math.cos(S),p.y=(e+t*Math.cos(m))*Math.sin(S),p.z=t*Math.sin(m),c.push(p.x,p.y,p.z),u.x=e*Math.cos(S),u.y=e*Math.sin(S),_.subVectors(p,u).normalize(),h.push(_.x,_.y,_.z),f.push(y/r),f.push(b/i)}}for(let b=1;b<=i;b++)for(let m=1;m<=r;m++){let y=(r+1)*b+m-1,S=(r+1)*(b-1)+m-1,M=(r+1)*(b-1)+m,w=(r+1)*b+m;l.push(y,S,w),l.push(S,M,w)}this.setIndex(l),this.setAttribute("position",new gt(c,3)),this.setAttribute("normal",new gt(h,3)),this.setAttribute("uv",new gt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function ns(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];if(_f(r))r.isRenderTargetTexture?(at("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(_f(r[0])){let s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();e[t][i]=s}else e[t][i]=r.slice();else e[t][i]=r}}return e}function Fn(n){let e={};for(let t=0;t<n.length;t++){let i=ns(n[t]);for(let r in i)e[r]=i[r]}return e}function _f(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function a0(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Oh(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ct.workingColorSpace}var dd={clone:ns,merge:Fn},l0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,c0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,dn=class extends ki{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=l0,this.fragmentShader=c0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ns(e.uniforms),this.uniformsGroups=a0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new rt().setHex(r.value);break;case"v2":this.uniforms[i].value=new xt().fromArray(r.value);break;case"v3":this.uniforms[i].value=new $().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Jt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new ht().fromArray(r.value);break;case"m4":this.uniforms[i].value=new Ht().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},rl=class extends dn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var No=class extends ki{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new rt(16777215),this.specular=new rt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jo,this.normalScale=new xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fi,this.combine=Go,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var ni=class extends ki{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jo,this.normalScale=new xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fi,this.combine=Go,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},sl=class extends ki{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=$f,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ol=class extends ki{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function As(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function ka(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Er=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];e:{t:{let o;n:{i:if(!(e<r)){for(let a=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=t[++i],e<r)break t}o=t.length;break n}if(!(e>=s)){let a=t[1];e<a&&(i=2,s=a);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=t[--i-1],e>=s)break t}o=i,i=0;break n}break e}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=i[s+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},al=class extends Er{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:oh,endingEnd:oh}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case ah:s=e,a=2*t-i;break;case lh:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case ah:o=e,l=2*i-t;break;case lh:o=1,l=i+r[1]-r[0];break;default:o=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,p=this._weightNext,_=(i-t)/(r-t),b=_*_,m=b*_,y=-u*m+2*u*b-u*_,S=(1+u)*m+(-1.5-2*u)*b+(-.5+u)*_+1,M=(-1-p)*m+(1.5+p)*b+.5*_,w=p*m-p*b;for(let x=0;x!==a;++x)s[x]=y*o[h+x]+S*o[c+x]+M*o[l+x]+w*o[f+x];return s}},ll=class extends Er{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(i-t)/(r-t),f=1-h;for(let u=0;u!==a;++u)s[u]=o[c+u]*f+o[l+u]*h;return s}},cl=class extends Er{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},hl=class extends Er{interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,f=this.outTangents;if(!h||!f){let _=(i-t)/(r-t),b=1-_;for(let m=0;m!==a;++m)s[m]=o[c+m]*b+o[l+m]*_;return s}let u=a*2,p=e-1;for(let _=0;_!==a;++_){let b=o[c+_],m=o[l+_],y=p*u+_*2,S=f[y],M=f[y+1],w=e*u+_*2,x=h[w],v=h[w+1],d=u0(i,t,S,x,r);s[_]=pd(d,b,M,v,m)}return s}};function pd(n,e,t,i,r){let s=1-n;return s*s*s*e+3*s*s*n*t+3*s*n*n*i+n*n*n*r}function h0(n,e,t,i,r){let s=1-n;return 3*s*s*(t-e)+6*s*n*(i-t)+3*n*n*(r-i)}function u0(n,e,t,i,r){let s=(n-e)/(r-e);for(let o=0;o<8;o++){let a=pd(s,e,t,i,r)-n;if(Math.abs(a)<1e-10)break;let l=h0(s,e,t,i,r);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-a/l))}return s}var ii=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=As(t,this.TimeBufferType),this.values=As(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:As(e.times,Array),values:As(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r),ka(e.settings)&&(i.settings={inTangents:As(e.settings.inTangents,Array),outTangents:As(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new cl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ll(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new al(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new hl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Mo:t=this.InterpolantFactoryMethodDiscrete;break;case ja:t=this.InterpolantFactoryMethodLinear;break;case Ga:t=this.InterpolantFactoryMethodSmooth;break;case sh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return at("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Mo;case this.InterpolantFactoryMethodLinear:return ja;case this.InterpolantFactoryMethodSmooth:return Ga;case this.InterpolantFactoryMethodBezier:return sh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e;ka(this.settings)&&(Mf(this.settings.inTangents,e),Mf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e;ka(this.settings)&&(bf(this.settings.inTangents,e),bf(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<e;)++s;for(;o!==-1&&i[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ct("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(ct("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){ct("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){ct("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(r!==void 0&&km(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){ct("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Ga,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(r)l=!0;else{let f=a*i,u=f-i,p=f+i;for(let _=0;_!==i;++_){let b=t[f+_];if(b!==t[u+_]||b!==t[p+_]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let f=a*i,u=o*i;for(let p=0;p!==i;++p)t[u+p]=t[f+p]}++o}}if(s>0){e[o]=e[s];for(let a=s*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,ka(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function Mf(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function bf(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}ii.prototype.ValueTypeName="";ii.prototype.TimeBufferType=Float32Array;ii.prototype.ValueBufferType=Float32Array;ii.prototype.DefaultInterpolation=ja;var Cr=class extends ii{constructor(e,t,i){super(e,t,i)}};Cr.prototype.ValueTypeName="bool";Cr.prototype.ValueBufferType=Array;Cr.prototype.DefaultInterpolation=Mo;Cr.prototype.InterpolantFactoryMethodLinear=void 0;Cr.prototype.InterpolantFactoryMethodSmooth=void 0;var ul=class extends ii{constructor(e,t,i,r){super(e,t,i,r)}};ul.prototype.ValueTypeName="color";var fl=class extends ii{constructor(e,t,i,r){super(e,t,i,r)}};fl.prototype.ValueTypeName="number";var dl=class extends Er{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(r-t),c=e*a;for(let h=c+a;c!==h;c+=4)Ui.slerpFlat(s,0,o,c-a,o,c,l);return s}},Uo=class extends ii{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new dl(this.times,this.values,this.getValueSize(),e)}};Uo.prototype.ValueTypeName="quaternion";Uo.prototype.InterpolantFactoryMethodSmooth=void 0;var Rr=class extends ii{constructor(e,t,i){super(e,t,i)}};Rr.prototype.ValueTypeName="string";Rr.prototype.ValueBufferType=Array;Rr.prototype.DefaultInterpolation=Mo;Rr.prototype.InterpolantFactoryMethodLinear=void 0;Rr.prototype.InterpolantFactoryMethodSmooth=void 0;var pl=class extends ii{constructor(e,t,i,r){super(e,t,i,r)}};pl.prototype.ValueTypeName="vector";var Ha={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(Sf(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!Sf(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function Sf(n){try{let e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var ml=class{constructor(e,t,i){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let p=c[f],_=c[f+1];if(p.global&&(p.lastIndex=0),p.test(h))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},md=new ml,Vs=class{constructor(e){this.manager=e!==void 0?e:md,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Vs.DEFAULT_MATERIAL_NAME="__DEFAULT";var Es=new WeakMap,gl=class extends Vs{constructor(e){super(e)}load(e,t,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=Ha.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0);else{let f=Es.get(o);f===void 0&&(f=[],Es.set(o,f)),f.push({onLoad:t,onError:r})}return o}let a=Ds("img");function l(){h(),t&&t(this);let f=Es.get(this)||[];for(let u=0;u<f.length;u++){let p=f[u];p.onLoad&&p.onLoad(this)}Es.delete(this),s.manager.itemEnd(e)}function c(f){h(),r&&r(f),Ha.remove(`image:${e}`);let u=Es.get(this)||[];for(let p=0;p<u.length;p++){let _=u[p];_.onError&&_.onError(f)}Es.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Ha.add(`image:${e}`,a),s.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var Fo=class extends Vs{constructor(e){super(e)}load(e,t,i,r){let s=new Un,o=new gl(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},i,r),s}},Hs=class extends Qt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new rt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Ws=class extends Hs{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Qt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new rt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},rh=new Ht,wf=new $,Tf=new $,zo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new xt(512,512),this.mapType=Yn,this.map=null,this.mapPass=null,this.matrix=new Ht,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Sr,this._frameExtents=new xt(1,1),this._viewportCount=1,this._viewports=[new Jt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;wf.setFromMatrixPosition(e.matrixWorld),t.position.copy(wf),Tf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Tf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,r){rh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(rh,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,o=r?r.z/s.x:1,a=r?r.w/s.y:1,l=r?r.x/s.x:0,c=r?r.y/s.y:0;e.coordinateSystem===Ls||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(rh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Oa=new $,Ba=new Ui,Li=new $,ko=class extends Qt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ht,this.projectionMatrix=new Ht,this.projectionMatrixInverse=new Ht,this.coordinateSystem=li,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Oa,Ba,Li),Li.x===1&&Li.y===1&&Li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Oa,Ba,Li.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Oa,Ba,Li),Li.x===1&&Li.y===1&&Li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Oa,Ba,Li.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},vr=new $,Af=new xt,Ef=new xt,Mn=class extends ko{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=$a*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(zc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return $a*2*Math.atan(Math.tan(zc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){vr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(vr.x,vr.y).multiplyScalar(-e/vr.z),vr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(vr.x,vr.y).multiplyScalar(-e/vr.z)}getViewSize(e,t){return this.getViewBounds(e,Af,Ef),t.subVectors(Ef,Af)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(zc*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var hh=class extends zo{constructor(){super(new Mn(90,1,.5,500)),this.isPointLightShadow=!0}},Oo=class extends Hs{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new hh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Bo=class extends ko{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,o=i+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},uh=class extends zo{constructor(){super(new Bo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Kr=class extends Hs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Qt.DEFAULT_UP),this.updateMatrix(),this.target=new Qt,this.shadow=new uh}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Cs=-90,Rs=1,Xs=class extends Qt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Mn(Cs,Rs,e,t);r.layers=this.layers,this.add(r);let s=new Mn(Cs,Rs,e,t);s.layers=this.layers,this.add(s);let o=new Mn(Cs,Rs,e,t);o.layers=this.layers,this.add(o);let a=new Mn(Cs,Rs,e,t);a.layers=this.layers,this.add(a);let l=new Mn(Cs,Rs,e,t);l.layers=this.layers,this.add(l);let c=new Mn(Cs,Rs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,l]=t;for(let c of t)this.remove(c);if(e===li)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ls)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,h]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;let b=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=b,e.setRenderTarget(i,5,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(f,u,p),e.xr.enabled=_,i.texture.needsPMREMUpdate=!0}},xl=class extends Mn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Bh="\\[\\]\\.:\\/",f0=new RegExp("["+Bh+"]","g"),Gh="[^"+Bh+"]",d0="[^"+Bh.replace("\\.","")+"]",p0=/((?:WC+[\/:])*)/.source.replace("WC",Gh),m0=/(WCOD+)?/.source.replace("WCOD",d0),g0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Gh),x0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Gh),y0=new RegExp("^"+p0+m0+g0+x0+"$"),v0=["material","materials","bones","map"],fh=class{constructor(e,t,i){let r=i||Yt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Yt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(f0,"")}static parseTrackName(e){let t=y0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);v0.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){at("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){ct("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ct("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ct("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ct("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ct("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){ct("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){ct("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[r];if(o===void 0){let c=t.nodeName;ct("PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){ct("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ct("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Yt.Composite=fh;Yt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Yt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Yt.prototype.GetterByBindingType=[Yt.prototype._getValue_direct,Yt.prototype._getValue_array,Yt.prototype._getValue_arrayElement,Yt.prototype._getValue_toArray];Yt.prototype.SetterByBindingTypeAndVersioning=[[Yt.prototype._setValue_direct,Yt.prototype._setValue_direct_setNeedsUpdate,Yt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Yt.prototype._setValue_array,Yt.prototype._setValue_array_setNeedsUpdate,Yt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Yt.prototype._setValue_arrayElement,Yt.prototype._setValue_arrayElement_setNeedsUpdate,Yt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Yt.prototype._setValue_fromArray,Yt.prototype._setValue_fromArray_setNeedsUpdate,Yt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var T_=new Float32Array(1);var qh=class qh{constructor(e,t,i,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,r){let s=this.elements;return s[0]=e,s[2]=t,s[1]=i,s[3]=r,this}};qh.prototype.isMatrix2=!0;var dh=qh;function Vh(n,e,t,i){let r=_0(i);switch(t){case Ih:return n*e;case Ks:return n*e/r.components*r.byteLength;case Tl:return n*e/r.components*r.byteLength;case Ir:return n*e*2/r.components*r.byteLength;case Al:return n*e*2/r.components*r.byteLength;case Lh:return n*e*3/r.components*r.byteLength;case Ti:return n*e*4/r.components*r.byteLength;case El:return n*e*4/r.components*r.byteLength;case Ho:case Wo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Xo:case Yo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Rl:case Il:return Math.max(n,16)*Math.max(e,8)/4;case Cl:case Pl:return Math.max(n,8)*Math.max(e,8)/2;case Ll:case Dl:case Ul:case Fl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Nl:case qo:case zl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case kl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ol:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Bl:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Gl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Vl:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Hl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Wl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Xl:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Yl:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case ql:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Zl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Jl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Kl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case jl:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case $l:case Ql:case ec:return Math.ceil(n/4)*Math.ceil(e/4)*16;case tc:case nc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Zo:case ic:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function _0(n){switch(n){case Yn:case Eh:return{byteLength:1,components:1};case Js:case Ch:case wi:return{byteLength:2,components:1};case Sl:case wl:return{byteLength:2,components:4};case Si:case bl:case hi:return{byteLength:4,components:1};case Rh:case Ph:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?at("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function zd(){let n=null,e=!1,t=null,i=null;function r(s,o){i=n.requestAnimationFrame(r),t(s,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function C0(n){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,f=c.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,c,h),a.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,l,c){let h=l.array,f=l.updateRanges;if(n.bindBuffer(c,a),f.length===0)n.bufferSubData(c,0,h);else{f.sort((p,_)=>p.start-_.start);let u=0;for(let p=1;p<f.length;p++){let _=f[u],b=f[p];b.start<=_.start+_.count+1?_.count=Math.max(_.count,b.start+b.count-_.start):(++u,f[u]=b)}f.length=u+1;for(let p=0,_=f.length;p<_;p++){let b=f[p];n.bufferSubData(c,b.start*h.BYTES_PER_ELEMENT,h,b.start,b.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var R0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,P0=`#ifdef USE_ALPHAHASH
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
#endif`,I0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,L0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,D0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,N0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,U0=`#ifdef USE_AOMAP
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
#endif`,F0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,z0=`#ifdef USE_BATCHING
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
#endif`,k0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,O0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,B0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,G0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,V0=`#ifdef USE_IRIDESCENCE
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
#endif`,H0=`#ifdef USE_BUMPMAP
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
#endif`,W0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,X0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Y0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,q0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Z0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,J0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,K0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,j0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,$0=`#define PI 3.141592653589793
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
} // validated`,Q0=`vec3 transformedNormal = objectNormal;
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
#endif`,eg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,tg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ng=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ig=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,rg="gl_FragColor = linearToOutputTexel( gl_FragColor );",sg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,og=`#ifdef USE_ENVMAP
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
#endif`,ag=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,lg=`#ifdef USE_ENVMAP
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
#endif`,cg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,hg=`#ifdef USE_ENVMAP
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
#endif`,ug=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,dg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,pg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,mg=`#ifdef USE_GRADIENTMAP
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
}`,gg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,xg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,yg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,vg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,_g=`#ifdef USE_ENVMAP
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
#endif`,Mg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,bg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Sg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,wg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Tg=`PhysicalMaterial material;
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
#endif`,Ag=`uniform sampler2D dfgLUT;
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
}`,Eg=`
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
#endif`,Cg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Rg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Pg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Ig=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Lg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ng=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ug=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Fg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,zg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,kg=`#if defined( USE_POINTS_UV )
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
#endif`,Og=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Bg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Gg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Vg=`#if defined( USE_MORPHCOLORS )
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
#endif`,Hg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wg=`#ifdef USE_MORPHTARGETS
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
#endif`,Xg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,qg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Zg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Kg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,jg=`#ifdef USE_NORMALMAP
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
#endif`,$g=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Qg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,e1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,t1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,n1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,i1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,r1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,s1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,o1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,a1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,l1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,c1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,h1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,u1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,f1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,d1=`float getShadowMask() {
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
}`,p1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,m1=`#ifdef USE_SKINNING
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
#endif`,g1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,x1=`#ifdef USE_SKINNING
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
#endif`,y1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,v1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,_1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,M1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,b1=`#ifdef USE_TRANSMISSION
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
#endif`,S1=`#ifdef USE_TRANSMISSION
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
#endif`,w1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,T1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,A1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,E1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,C1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,R1=`uniform sampler2D t2D;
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
}`,P1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,I1=`uniform float backgroundBlurriness;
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
}`,L1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,D1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,N1=`#include <common>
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
}`,U1=`#if DEPTH_PACKING == 3200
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
}`,F1=`#define DISTANCE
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
}`,z1=`#define DISTANCE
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
}`,k1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,O1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,B1=`uniform float scale;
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
}`,G1=`uniform vec3 diffuse;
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
}`,V1=`#include <common>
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
}`,H1=`uniform vec3 diffuse;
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
}`,W1=`#define LAMBERT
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
}`,X1=`#define LAMBERT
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
}`,Y1=`#define MATCAP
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
}`,q1=`#define MATCAP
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
}`,Z1=`#define NORMAL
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
}`,J1=`#define NORMAL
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
}`,K1=`#define PHONG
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
}`,j1=`#define PHONG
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
}`,$1=`#define STANDARD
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
}`,Q1=`#define STANDARD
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
}`,ex=`#define TOON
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
}`,tx=`#define TOON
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
}`,nx=`uniform float size;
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
}`,ix=`uniform vec3 diffuse;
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
}`,rx=`#include <common>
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
}`,sx=`uniform vec3 color;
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
}`,ox=`uniform float rotation;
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
}`,ax=`uniform vec3 diffuse;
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
}`,bt={alphahash_fragment:R0,alphahash_pars_fragment:P0,alphamap_fragment:I0,alphamap_pars_fragment:L0,alphatest_fragment:D0,alphatest_pars_fragment:N0,aomap_fragment:U0,aomap_pars_fragment:F0,batching_pars_vertex:z0,batching_vertex:k0,begin_vertex:O0,beginnormal_vertex:B0,bsdfs:G0,iridescence_fragment:V0,bumpmap_pars_fragment:H0,clipping_planes_fragment:W0,clipping_planes_pars_fragment:X0,clipping_planes_pars_vertex:Y0,clipping_planes_vertex:q0,color_fragment:Z0,color_pars_fragment:J0,color_pars_vertex:K0,color_vertex:j0,common:$0,defaultnormal_vertex:Q0,displacementmap_pars_vertex:eg,displacementmap_vertex:tg,emissivemap_fragment:ng,emissivemap_pars_fragment:ig,colorspace_fragment:rg,colorspace_pars_fragment:sg,envmap_fragment:og,envmap_common_pars_fragment:ag,envmap_pars_fragment:lg,envmap_pars_vertex:cg,envmap_physical_pars_fragment:_g,envmap_vertex:hg,fog_vertex:ug,fog_pars_vertex:fg,fog_fragment:dg,fog_pars_fragment:pg,gradientmap_pars_fragment:mg,lightmap_pars_fragment:gg,lights_lambert_fragment:xg,lights_lambert_pars_fragment:yg,lights_pars_begin:vg,lights_toon_fragment:Mg,lights_toon_pars_fragment:bg,lights_phong_fragment:Sg,lights_phong_pars_fragment:wg,lights_physical_fragment:Tg,lights_physical_pars_fragment:Ag,lights_fragment_begin:Eg,lights_fragment_maps:Cg,lights_fragment_end:Rg,lightprobes_pars_fragment:Pg,logdepthbuf_fragment:Ig,logdepthbuf_pars_fragment:Lg,logdepthbuf_pars_vertex:Dg,logdepthbuf_vertex:Ng,map_fragment:Ug,map_pars_fragment:Fg,map_particle_fragment:zg,map_particle_pars_fragment:kg,metalnessmap_fragment:Og,metalnessmap_pars_fragment:Bg,morphinstance_vertex:Gg,morphcolor_vertex:Vg,morphnormal_vertex:Hg,morphtarget_pars_vertex:Wg,morphtarget_vertex:Xg,normal_fragment_begin:Yg,normal_fragment_maps:qg,normal_pars_fragment:Zg,normal_pars_vertex:Jg,normal_vertex:Kg,normalmap_pars_fragment:jg,clearcoat_normal_fragment_begin:$g,clearcoat_normal_fragment_maps:Qg,clearcoat_pars_fragment:e1,iridescence_pars_fragment:t1,opaque_fragment:n1,packing:i1,premultiplied_alpha_fragment:r1,project_vertex:s1,dithering_fragment:o1,dithering_pars_fragment:a1,roughnessmap_fragment:l1,roughnessmap_pars_fragment:c1,shadowmap_pars_fragment:h1,shadowmap_pars_vertex:u1,shadowmap_vertex:f1,shadowmask_pars_fragment:d1,skinbase_vertex:p1,skinning_pars_vertex:m1,skinning_vertex:g1,skinnormal_vertex:x1,specularmap_fragment:y1,specularmap_pars_fragment:v1,tonemapping_fragment:_1,tonemapping_pars_fragment:M1,transmission_fragment:b1,transmission_pars_fragment:S1,uv_pars_fragment:w1,uv_pars_vertex:T1,uv_vertex:A1,worldpos_vertex:E1,background_vert:C1,background_frag:R1,backgroundCube_vert:P1,backgroundCube_frag:I1,cube_vert:L1,cube_frag:D1,depth_vert:N1,depth_frag:U1,distance_vert:F1,distance_frag:z1,equirect_vert:k1,equirect_frag:O1,linedashed_vert:B1,linedashed_frag:G1,meshbasic_vert:V1,meshbasic_frag:H1,meshlambert_vert:W1,meshlambert_frag:X1,meshmatcap_vert:Y1,meshmatcap_frag:q1,meshnormal_vert:Z1,meshnormal_frag:J1,meshphong_vert:K1,meshphong_frag:j1,meshphysical_vert:$1,meshphysical_frag:Q1,meshtoon_vert:ex,meshtoon_frag:tx,points_vert:nx,points_frag:ix,shadow_vert:rx,shadow_frag:sx,sprite_vert:ox,sprite_frag:ax},Oe={common:{diffuse:{value:new rt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ht}},envmap:{envMap:{value:null},envMapRotation:{value:new ht},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ht},normalScale:{value:new xt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new rt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new rt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0},uvTransform:{value:new ht}},sprite:{diffuse:{value:new rt(16777215)},opacity:{value:1},center:{value:new xt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}}},Vi={basic:{uniforms:Fn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.fog]),vertexShader:bt.meshbasic_vert,fragmentShader:bt.meshbasic_frag},lambert:{uniforms:Fn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new rt(0)},envMapIntensity:{value:1}}]),vertexShader:bt.meshlambert_vert,fragmentShader:bt.meshlambert_frag},phong:{uniforms:Fn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new rt(0)},specular:{value:new rt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:bt.meshphong_vert,fragmentShader:bt.meshphong_frag},standard:{uniforms:Fn([Oe.common,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.roughnessmap,Oe.metalnessmap,Oe.fog,Oe.lights,{emissive:{value:new rt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:bt.meshphysical_vert,fragmentShader:bt.meshphysical_frag},toon:{uniforms:Fn([Oe.common,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.gradientmap,Oe.fog,Oe.lights,{emissive:{value:new rt(0)}}]),vertexShader:bt.meshtoon_vert,fragmentShader:bt.meshtoon_frag},matcap:{uniforms:Fn([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,{matcap:{value:null}}]),vertexShader:bt.meshmatcap_vert,fragmentShader:bt.meshmatcap_frag},points:{uniforms:Fn([Oe.points,Oe.fog]),vertexShader:bt.points_vert,fragmentShader:bt.points_frag},dashed:{uniforms:Fn([Oe.common,Oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:bt.linedashed_vert,fragmentShader:bt.linedashed_frag},depth:{uniforms:Fn([Oe.common,Oe.displacementmap]),vertexShader:bt.depth_vert,fragmentShader:bt.depth_frag},normal:{uniforms:Fn([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,{opacity:{value:1}}]),vertexShader:bt.meshnormal_vert,fragmentShader:bt.meshnormal_frag},sprite:{uniforms:Fn([Oe.sprite,Oe.fog]),vertexShader:bt.sprite_vert,fragmentShader:bt.sprite_frag},background:{uniforms:{uvTransform:{value:new ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:bt.background_vert,fragmentShader:bt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ht}},vertexShader:bt.backgroundCube_vert,fragmentShader:bt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:bt.cube_vert,fragmentShader:bt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:bt.equirect_vert,fragmentShader:bt.equirect_frag},distance:{uniforms:Fn([Oe.common,Oe.displacementmap,{referencePosition:{value:new $},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:bt.distance_vert,fragmentShader:bt.distance_frag},shadow:{uniforms:Fn([Oe.lights,Oe.fog,{color:{value:new rt(0)},opacity:{value:1}}]),vertexShader:bt.shadow_vert,fragmentShader:bt.shadow_frag}};Vi.physical={uniforms:Fn([Vi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ht},clearcoatNormalScale:{value:new xt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ht},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ht},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ht},sheen:{value:0},sheenColor:{value:new rt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ht},transmissionSamplerSize:{value:new xt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ht},attenuationDistance:{value:0},attenuationColor:{value:new rt(0)},specularColor:{value:new rt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ht},anisotropyVector:{value:new xt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ht}}]),vertexShader:bt.meshphysical_vert,fragmentShader:bt.meshphysical_frag};var rc={r:0,b:0,g:0},lx=new Ht,kd=new ht;kd.set(-1,0,0,0,1,0,0,0,1);function cx(n,e,t,i,r,s){let o=new rt(0),a=r===!0?0:1,l,c,h=null,f=0,u=null;function p(S){let M=S.isScene===!0?S.background:null;if(M&&M.isTexture){let w=S.backgroundBlurriness>0;M=e.get(M,w)}return M}function _(S){let M=!1,w=p(S);w===null?m(o,a):w&&w.isColor&&(m(w,1),M=!0);let x=n.xr.getEnvironmentBlendMode();x==="additive"?t.buffers.color.setClear(0,0,0,1,s):x==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function b(S,M){let w=p(M);w&&w.isCubeTexture?(c===void 0&&(c=new Nt(new ci(1,1,1),new dn({name:"BackgroundCubeMaterial",uniforms:ns(Vi.backgroundCube.uniforms),vertexShader:Vi.backgroundCube.vertexShader,fragmentShader:Vi.backgroundCube.fragmentShader,side:An,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(x,v,d){this.matrixWorld.copyPosition(d.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=w,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(lx.makeRotationFromEuler(M.backgroundRotation)).transpose(),w.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(kd),c.material.toneMapped=Ct.getTransfer(w.colorSpace)!==Ot,(h!==w||f!==w.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=w,f=w.version,u=n.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):w&&w.isTexture&&(l===void 0&&(l=new Nt(new Vn(2,2),new dn({name:"BackgroundMaterial",uniforms:ns(Vi.background.uniforms),vertexShader:Vi.background.vertexShader,fragmentShader:Vi.background.fragmentShader,side:Pr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=w,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=Ct.getTransfer(w.colorSpace)!==Ot,w.matrixAutoUpdate===!0&&w.updateMatrix(),l.material.uniforms.uvTransform.value.copy(w.matrix),(h!==w||f!==w.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=w,f=w.version,u=n.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function m(S,M){S.getRGB(rc,Oh(n)),t.buffers.color.setClear(rc.r,rc.g,rc.b,M,s)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(S,M=1){o.set(S),a=M,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(S){a=S,m(o,a)},render:_,addToRenderList:b,dispose:y}}function hx(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=u(null),s=r,o=!1;function a(A,R,D,C,L){let N=!1,U=f(A,C,D,R);s!==U&&(s=U,c(s.object)),N=p(A,C,D,L),N&&_(A,C,D,L),L!==null&&e.update(L,n.ELEMENT_ARRAY_BUFFER),(N||o)&&(o=!1,w(A,R,D,C),L!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(L).buffer))}function l(){return n.createVertexArray()}function c(A){return n.bindVertexArray(A)}function h(A){return n.deleteVertexArray(A)}function f(A,R,D,C){let L=C.wireframe===!0,N=i[R.id];N===void 0&&(N={},i[R.id]=N);let U=A.isInstancedMesh===!0?A.id:0,G=N[U];G===void 0&&(G={},N[U]=G);let H=G[D.id];H===void 0&&(H={},G[D.id]=H);let re=H[L];return re===void 0&&(re=u(l()),H[L]=re),re}function u(A){let R=[],D=[],C=[];for(let L=0;L<t;L++)R[L]=0,D[L]=0,C[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:D,attributeDivisors:C,object:A,attributes:{},index:null}}function p(A,R,D,C){let L=s.attributes,N=R.attributes,U=0,G=D.getAttributes();for(let H in G)if(G[H].location>=0){let ce=L[H],Ie=N[H];if(Ie===void 0&&(H==="instanceMatrix"&&A.instanceMatrix&&(Ie=A.instanceMatrix),H==="instanceColor"&&A.instanceColor&&(Ie=A.instanceColor)),ce===void 0||ce.attribute!==Ie||Ie&&ce.data!==Ie.data)return!0;U++}return s.attributesNum!==U||s.index!==C}function _(A,R,D,C){let L={},N=R.attributes,U=0,G=D.getAttributes();for(let H in G)if(G[H].location>=0){let ce=N[H];ce===void 0&&(H==="instanceMatrix"&&A.instanceMatrix&&(ce=A.instanceMatrix),H==="instanceColor"&&A.instanceColor&&(ce=A.instanceColor));let Ie={};Ie.attribute=ce,ce&&ce.data&&(Ie.data=ce.data),L[H]=Ie,U++}s.attributes=L,s.attributesNum=U,s.index=C}function b(){let A=s.newAttributes;for(let R=0,D=A.length;R<D;R++)A[R]=0}function m(A){y(A,0)}function y(A,R){let D=s.newAttributes,C=s.enabledAttributes,L=s.attributeDivisors;D[A]=1,C[A]===0&&(n.enableVertexAttribArray(A),C[A]=1),L[A]!==R&&(n.vertexAttribDivisor(A,R),L[A]=R)}function S(){let A=s.newAttributes,R=s.enabledAttributes;for(let D=0,C=R.length;D<C;D++)R[D]!==A[D]&&(n.disableVertexAttribArray(D),R[D]=0)}function M(A,R,D,C,L,N,U){U===!0?n.vertexAttribIPointer(A,R,D,L,N):n.vertexAttribPointer(A,R,D,C,L,N)}function w(A,R,D,C){b();let L=C.attributes,N=D.getAttributes(),U=R.defaultAttributeValues;for(let G in N){let H=N[G];if(H.location>=0){let re=L[G];if(re===void 0&&(G==="instanceMatrix"&&A.instanceMatrix&&(re=A.instanceMatrix),G==="instanceColor"&&A.instanceColor&&(re=A.instanceColor)),re!==void 0){let ce=re.normalized,Ie=re.itemSize,ke=e.get(re);if(ke===void 0)continue;let le=ke.buffer,W=ke.type,J=ke.bytesPerElement,Z=W===n.INT||W===n.UNSIGNED_INT||re.gpuType===bl;if(re.isInterleavedBufferAttribute){let X=re.data,oe=X.isInterleavedBuffer===!0?X.stride:X.itemSize,_e=re.offset;if(X.isInstancedInterleavedBuffer||X.isInstancedBufferAttribute){for(let ve=0;ve<H.locationSize;ve++)y(H.location+ve,X.meshPerAttribute);A.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let ve=0;ve<H.locationSize;ve++)m(H.location+ve);n.bindBuffer(n.ARRAY_BUFFER,le);for(let ve=0;ve<H.locationSize;ve++)M(H.location+ve,Ie/H.locationSize,W,ce,oe*J,(_e+Ie/H.locationSize*ve)*J,Z)}else{if(re.isInstancedBufferAttribute){for(let X=0;X<H.locationSize;X++)y(H.location+X,re.meshPerAttribute);A.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let X=0;X<H.locationSize;X++)m(H.location+X);n.bindBuffer(n.ARRAY_BUFFER,le);for(let X=0;X<H.locationSize;X++)M(H.location+X,Ie/H.locationSize,W,ce,Ie*J,Ie/H.locationSize*X*J,Z)}}else if(U!==void 0){let ce=U[G];if(ce!==void 0)switch(ce.length){case 2:n.vertexAttrib2fv(H.location,ce);break;case 3:n.vertexAttrib3fv(H.location,ce);break;case 4:n.vertexAttrib4fv(H.location,ce);break;default:n.vertexAttrib1fv(H.location,ce)}}}}S()}function x(){T();for(let A in i){let R=i[A];for(let D in R){let C=R[D];for(let L in C){let N=C[L];for(let U in N)h(N[U].object),delete N[U];delete C[L]}}delete i[A]}}function v(A){if(i[A.id]===void 0)return;let R=i[A.id];for(let D in R){let C=R[D];for(let L in C){let N=C[L];for(let U in N)h(N[U].object),delete N[U];delete C[L]}}delete i[A.id]}function d(A){for(let R in i){let D=i[R];for(let C in D){let L=D[C];if(L[A.id]===void 0)continue;let N=L[A.id];for(let U in N)h(N[U].object),delete N[U];delete L[A.id]}}}function g(A){for(let R in i){let D=i[R],C=A.isInstancedMesh===!0?A.id:0,L=D[C];if(L!==void 0){for(let N in L){let U=L[N];for(let G in U)h(U[G].object),delete U[G];delete L[N]}delete D[C],Object.keys(D).length===0&&delete i[R]}}}function T(){E(),o=!0,s!==r&&(s=r,c(s.object))}function E(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:v,releaseStatesOfObject:g,releaseStatesOfProgram:d,initAttributes:b,enableAttribute:m,disableUnusedAttributes:S}}function ux(n,e,t){let i;function r(l){i=l}function s(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function o(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let p=0;p<h;p++)u+=c[p];t.update(u,i,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function fx(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let d=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(d){return!(d!==Ti&&i.convert(d)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(d){let g=d===wi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(d!==Yn&&d!==hi&&!g&&i.convert(d)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(d){if(d==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(at("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&at("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&at("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),y=n.getParameter(n.MAX_VERTEX_ATTRIBS),S=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),w=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),x=n.getParameter(n.MAX_SAMPLES),v=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:_,maxTextureSize:b,maxCubemapSize:m,maxAttributes:y,maxVertexUniforms:S,maxVaryings:M,maxFragmentUniforms:w,maxSamples:x,samples:v}}function dx(n){let e=this,t=null,i=0,r=!1,s=!1,o=new bi,a=new ht,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let p=f.length!==0||u||i!==0||r;return r=u,i=f.length,p},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,u){t=h(f,u,0)},this.setState=function(f,u,p){let _=f.clippingPlanes,b=f.clipIntersection,m=f.clipShadows,y=n.get(f);if(!r||_===null||_.length===0||s&&!m)s?h(null):c();else{let S=s?0:i,M=S*4,w=y.clippingState||null;l.value=w,w=h(_,u,M,p);for(let x=0;x!==M;++x)w[x]=t[x];y.clippingState=w,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(f,u,p,_){let b=f!==null?f.length:0,m=null;if(b!==0){if(m=l.value,_!==!0||m===null){let y=p+b*4,S=u.matrixWorldInverse;a.getNormalMatrix(S),(m===null||m.length<y)&&(m=new Float32Array(y));for(let M=0,w=p;M!==b;++M,w+=4)o.copy(f[M]).applyMatrix4(S,a),o.normal.toArray(m,w),m[w+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,m}}var Qo=class extends Gn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Po(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ci(5,5,5),s=new dn({name:"CubemapFromEquirect",uniforms:ns(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:An,blending:$r});s.uniforms.tEquirect.value=t;let o=new Nt(r,s),a=t.minFilter;return t.minFilter===ar&&(t.minFilter=Tn),new Xs(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}},gd=256,px=3,mx=20,Od=256,Bd=16,gx=3,xx=new $,yx=new rt,oc=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Xs(1,10,null),this._boxMesh=new Nt(new ci(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){let{size:o=256,position:a=xx}=s,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,p=l.autoClearDepth,_=l.autoClearStencil,b=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,b===null&&(e.background=l.getClearColor(yx));let m=new Xs(i,r,h);return m.position.copy(a),m.update(l,e),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=p,l.autoClearStencil=_,e.background=b,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=vd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=yd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(gd,ud(e))}_fromTexture(e,t){e.mapping===es||e.mapping===Zs?this._setSize(e.image.length===0?gd:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=xd(e,!1,!1),i=Math.log2(e)-px;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=xd(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===es||e.mapping===Zs?(this._cubemapMaterial===null&&(this._cubemapMaterial=vd()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=yd()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=vx(),this._integrationMaterial=_x());let t=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/Bd);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-gx)s.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(Od*Math.pow(a,4)))+.5:0;r.roughness.value=a,r.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Mx());let i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,i),r.envMap.value=e.texture,this._renderCube(s,0,i)}};function xd(n,e,t){return new Qo(n,{minFilter:ar,generateMipmaps:e,type:wi,colorSpace:bo,depthBuffer:t})}function ea(n,e,t){return new dn({name:n,uniforms:e,vertexShader:bt.cube_vert,fragmentShader:t,side:An,blending:$r,depthTest:!1,depthWrite:!1})}function vx(){return ea("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Od}u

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
	`)}function _x(){return ea("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Bd}},`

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
	`)}function Mx(){return ea("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${mx}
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
	`)}function yd(){return ea("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function vd(){return ea("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function bx(n){let e=new WeakMap,t=new WeakMap,i=null;function r(u,p=!1){return u==null?null:p?o(u):s(u)}function s(u){if(u&&u.isTexture){let p=u.mapping;if(p===vl||p===_l)if(e.has(u)){let _=e.get(u).texture;return a(_,u.mapping)}else{let _=u.image;if(_&&_.height>0){let b=new Qo(_.height);return b.fromEquirectangularTexture(n,u),e.set(u,b),u.addEventListener("dispose",c),a(b.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let p=u.mapping,_=p===vl||p===_l,b=p===es||p===Zs;if(_||b){let m=t.get(u),y=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==y)return i===null&&(i=new oc(n)),m=_?i.fromEquirectangular(u,m):i.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),m.texture;if(m!==void 0)return m.texture;{let S=u.image;return _&&S&&S.height>0||b&&S&&l(S)?(i===null&&(i=new oc(n)),m=_?i.fromEquirectangular(u):i.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function a(u,p){return p===vl?u.mapping=es:p===_l&&(u.mapping=Zs),u}function l(u){let p=0,_=6;for(let b=0;b<_;b++)u[b]!==void 0&&p++;return p===_}function c(u){let p=u.target;p.removeEventListener("dispose",c);let _=e.get(p);_!==void 0&&(e.delete(p),_.dispose())}function h(u){let p=u.target;p.removeEventListener("dispose",h);let _=t.get(p);_!==void 0&&(t.delete(p),_.dispose())}function f(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:f}}function Sx(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&_o("WebGLRenderer: "+i+" extension not supported."),r}}}function wx(n,e,t,i){let r={},s=new WeakMap,o=new FinalizationRegistry(_=>delete r[_]);function a(_){l(_.target)}function l(_){_.index!==null&&e.remove(_.index);for(let m in _.attributes)e.remove(_.attributes[m]);_.removeEventListener("dispose",a),delete r[_.id],o.unregister(_);let b=s.get(_);b&&(e.remove(b),s.delete(_)),i.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,t.memory.geometries--}function c(_,b){return r[b.id]!==void 0||(b.addEventListener("dispose",a),r[b.id]=new WeakRef(b),o.register(b,b.id,b),t.memory.geometries++),b}function h(_){let b=_.attributes;for(let m in b)e.update(b[m],n.ARRAY_BUFFER)}function f(_){let b=_.index,m=_.attributes.position,y=0;if(m===void 0)return;let S=b!==null?b.array.length:m.array.length/3-1,M=m.count>=65535?Co:Eo,w=new M(Math.ceil(S/3)*6,1),x=w.array;if(b!==null){let d=b.array;y=b.version;for(let g=0,T=0;g<S;g+=3){let E=d[g+0],A=d[g+1],R=d[g+2];x[T++]=E,x[T++]=A,x[T++]=A,x[T++]=R,x[T++]=R,x[T++]=E}}else{y=m.version;for(let d=0,g=0;d<S;d+=3){let T=d+0,E=d+1,A=d+2;x[g++]=T,x[g++]=E,x[g++]=E,x[g++]=A,x[g++]=A,x[g++]=T}}w.version=y;let v=s.get(_);v&&e.remove(v),s.set(_,w)}function u(_){let b=s.get(_);if(b){let m=_.index;m!==null&&b.version<m.version&&f(_)}else f(_);return s.get(_)}function p(){for(let _ in r){let b=r[_].deref();b!==void 0&&l(b)}}return{get:c,update:h,getWireframeAttribute:u,dispose:p}}function Tx(n,e,t){let i;function r(f){i=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function l(f,u){n.drawElements(i,u,s,f*o),t.update(u,i,1)}function c(f,u,p){p!==0&&(n.drawElementsInstanced(i,u,s,f*o,p),t.update(u,i,p))}function h(f,u,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,s,f,0,p);let b=0;for(let m=0;m<p;m++)b+=u[m];t.update(b,i,1)}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Ax(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:ct("WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function Ex(n,e,t){let i=new WeakMap,r=new Jt;function s(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=i.get(a);if(u===void 0||u.count!==f){let T=function(){d.dispose(),i.delete(a),a.removeEventListener("dispose",T)};u!==void 0&&u.texture.dispose();let p=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,b=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],y=a.morphAttributes.normal||[],S=a.morphAttributes.color||[],M=0;p===!0&&(M=1),_===!0&&(M=2),b===!0&&(M=3);let w=a.attributes.position.count*M,x=1;w>e.maxTextureSize&&(x=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);let v=new Float32Array(w*x*4*f),d=new wo(v,w,x,f);d.type=hi,d.needsUpdate=!0;let g=M*4;for(let E=0;E<f;E++){let A=m[E],R=y[E],D=S[E],C=w*x*4*E;for(let L=0;L<A.count;L++){let N=L*g;p===!0&&(r.fromBufferAttribute(A,L),v[C+N+0]=r.x,v[C+N+1]=r.y,v[C+N+2]=r.z,v[C+N+3]=0),_===!0&&(r.fromBufferAttribute(R,L),v[C+N+4]=r.x,v[C+N+5]=r.y,v[C+N+6]=r.z,v[C+N+7]=0),b===!0&&(r.fromBufferAttribute(D,L),v[C+N+8]=r.x,v[C+N+9]=r.y,v[C+N+10]=r.z,v[C+N+11]=D.itemSize===4?r.w:1)}}u={count:f,texture:d,size:new xt(w,x)},i.set(a,u),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let p=0;for(let b=0;b<c.length;b++)p+=c[b];let _=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",_),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:s}}function Cx(n,e,t,i,r){let s=new WeakMap;function o(c){let h=r.render.frame,f=c.geometry,u=e.get(c,f);if(s.get(u)!==h&&(e.update(u),s.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==h&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;s.get(p)!==h&&(p.update(),s.set(p,h))}return u}function a(){s=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var Rx={[vh]:"LINEAR_TONE_MAPPING",[_h]:"REINHARD_TONE_MAPPING",[Mh]:"CINEON_TONE_MAPPING",[bh]:"ACES_FILMIC_TONE_MAPPING",[wh]:"AGX_TONE_MAPPING",[Th]:"NEUTRAL_TONE_MAPPING",[Sh]:"CUSTOM_TONE_MAPPING"};function Px(n,e,t,i,r,s){let o=new Gn(e,t,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Vt;h.setAttribute("position",new gt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new gt([0,2,0,0,2,0],2));let f=new rl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Nt(h,f),p=new Bo(-1,1,1,-1,0,1),_=null,b=null,m=!1,y,S=null,M=[],w=!1;this.setSize=function(x,v){o.setSize(x,v),a!==null&&a.setSize(x,v),l!==null&&l.setSize(x,v);for(let d=0;d<M.length;d++){let g=M[d];g.setSize&&g.setSize(x,v)}},this.setEffects=function(x){M=x,w=M.length>0&&M[0].isRenderPass===!0;let v=o.width,d=o.height;M.length>0&&a===null&&(a=new Gn(v,d,{type:wi,depthBuffer:!1,stencilBuffer:!1}),l=new Gn(v,d,{type:wi,depthBuffer:!1,stencilBuffer:!1}));let g=r===!0&&M.some(T=>T.needsDepthTexture===!0);g!==(o.depthTexture!==null)&&(g===!0&&c===null&&(c=new sr(v,d),s===!0&&(c.format=lr,c.type=ts)),o.dispose(),o.depthTexture=g?c:null,o.resolveDepthBuffer=g,o.storeMultisampledDepthBuffer=g);for(let T=0;T<M.length;T++){let E=M[T];E.setSize&&E.setSize(v,d),g&&E.needsDepthTexture===!0&&E.setDepthTexture&&E.setDepthTexture(c)}},this.begin=function(x,v){if(m||x.toneMapping===Bi&&M.length===0)return!1;if(S=v,v!==null){let d=v.width,g=v.height;(o.width!==d||o.height!==g)&&this.setSize(d,g)}return w===!1&&x.setRenderTarget(o),y=x.toneMapping,x.toneMapping=Bi,!0},this.hasRenderPass=function(){return w},this.end=function(x,v){x.toneMapping=y,m=!0;let d=o,g=a;for(let T=0;T<M.length;T++){let E=M[T];E.enabled!==!1&&(E.render(x,g,d,v),E.needsSwap!==!1&&(d=g,g=g===a?l:a))}if(_!==x.outputColorSpace||b!==x.toneMapping){_=x.outputColorSpace,b=x.toneMapping,f.defines={},Ct.getTransfer(_)===Ot&&(f.defines.SRGB_TRANSFER="");let T=Rx[b];T&&(f.defines[T]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=d.texture,x.setRenderTarget(S),x.render(u,p),S=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),f.dispose()}}var Gd=new Un,Vd=new sr(1,1),Hd=new Io(1),Wd=new wo,Xd=new tl,Yd=new Po,_d=[],Md=[],bd=new Float32Array(16),Sd=new Float32Array(9),wd=new Float32Array(4);function $s(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=_d[r];if(s===void 0&&(s=new Float32Array(r),_d[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function pn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function mn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function lc(n,e){let t=Md[e];t===void 0&&(t=new Int32Array(e),Md[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Ix(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Lx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pn(t,e))return;n.uniform2fv(this.addr,e),mn(t,e)}}function Dx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(pn(t,e))return;n.uniform3fv(this.addr,e),mn(t,e)}}function Nx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pn(t,e))return;n.uniform4fv(this.addr,e),mn(t,e)}}function Ux(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(pn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),mn(t,e)}else{if(pn(t,i))return;wd.set(i),n.uniformMatrix2fv(this.addr,!1,wd),mn(t,i)}}function Fx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(pn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),mn(t,e)}else{if(pn(t,i))return;Sd.set(i),n.uniformMatrix3fv(this.addr,!1,Sd),mn(t,i)}}function zx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(pn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),mn(t,e)}else{if(pn(t,i))return;bd.set(i),n.uniformMatrix4fv(this.addr,!1,bd),mn(t,i)}}function kx(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Ox(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pn(t,e))return;n.uniform2iv(this.addr,e),mn(t,e)}}function Bx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(pn(t,e))return;n.uniform3iv(this.addr,e),mn(t,e)}}function Gx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pn(t,e))return;n.uniform4iv(this.addr,e),mn(t,e)}}function Vx(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Hx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pn(t,e))return;n.uniform2uiv(this.addr,e),mn(t,e)}}function Wx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(pn(t,e))return;n.uniform3uiv(this.addr,e),mn(t,e)}}function Xx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pn(t,e))return;n.uniform4uiv(this.addr,e),mn(t,e)}}function cc(n){return n.version===0&&(n.compareFunction=Uh,n.needsUpdate=!0),n}function Yx(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?s=cc(Vd):s=Gd,t.setTexture2D(e||s,r)}function qx(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Xd,r)}function Zx(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=cc(Hd):s=Yd,t.setTextureCube(e||s,r)}function Jx(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Wd,r)}function Kx(n){switch(n){case 5126:return Ix;case 35664:return Lx;case 35665:return Dx;case 35666:return Nx;case 35674:return Ux;case 35675:return Fx;case 35676:return zx;case 5124:case 35670:return kx;case 35667:case 35671:return Ox;case 35668:case 35672:return Bx;case 35669:case 35673:return Gx;case 5125:return Vx;case 36294:return Hx;case 36295:return Wx;case 36296:return Xx;case 35678:case 36198:case 36298:case 36306:case 35682:return Yx;case 35679:case 36299:case 36307:return qx;case 35680:case 36300:case 36308:case 36293:return Zx;case 36289:case 36303:case 36311:case 36292:return Jx}}function jx(n,e){n.uniform1fv(this.addr,e)}function $x(n,e){let t=$s(e,this.size,2);n.uniform2fv(this.addr,t)}function Qx(n,e){let t=$s(e,this.size,3);n.uniform3fv(this.addr,t)}function ey(n,e){let t=$s(e,this.size,4);n.uniform4fv(this.addr,t)}function ty(n,e){let t=$s(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function ny(n,e){let t=$s(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function iy(n,e){let t=$s(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function ry(n,e){n.uniform1iv(this.addr,e)}function sy(n,e){n.uniform2iv(this.addr,e)}function oy(n,e){n.uniform3iv(this.addr,e)}function ay(n,e){n.uniform4iv(this.addr,e)}function ly(n,e){n.uniform1uiv(this.addr,e)}function cy(n,e){n.uniform2uiv(this.addr,e)}function hy(n,e){n.uniform3uiv(this.addr,e)}function uy(n,e){n.uniform4uiv(this.addr,e)}function fy(n,e,t){let i=this.cache,r=e.length,s=lc(t,r);pn(i,s)||(n.uniform1iv(this.addr,s),mn(i,s));let o;this.type===n.SAMPLER_2D_SHADOW?o=cc(Vd):o=Gd;for(let a=0;a!==r;++a)t.setTexture2D(e[a]||o,s[a])}function dy(n,e,t){let i=this.cache,r=e.length,s=lc(t,r);pn(i,s)||(n.uniform1iv(this.addr,s),mn(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||Xd,s[o])}function py(n,e,t){let i=this.cache,r=e.length,s=lc(t,r);pn(i,s)||(n.uniform1iv(this.addr,s),mn(i,s));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=cc(Hd):o=Yd;for(let a=0;a!==r;++a)t.setTextureCube(e[a]||o,s[a])}function my(n,e,t){let i=this.cache,r=e.length,s=lc(t,r);pn(i,s)||(n.uniform1iv(this.addr,s),mn(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||Wd,s[o])}function gy(n){switch(n){case 5126:return jx;case 35664:return $x;case 35665:return Qx;case 35666:return ey;case 35674:return ty;case 35675:return ny;case 35676:return iy;case 5124:case 35670:return ry;case 35667:case 35671:return sy;case 35668:case 35672:return oy;case 35669:case 35673:return ay;case 5125:return ly;case 36294:return cy;case 36295:return hy;case 36296:return uy;case 35678:case 36198:case 36298:case 36306:case 35682:return fy;case 35679:case 36299:case 36307:return dy;case 35680:case 36300:case 36308:case 36293:return py;case 36289:case 36303:case 36311:case 36292:return my}}var Kh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Kx(t.type)}},jh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=gy(t.type)}},$h=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],i)}}},Zh=/(\w+)(\])?(\[|\.)?/g;function Td(n,e){n.seq.push(e),n.map[e.id]=e}function xy(n,e,t){let i=n.name,r=i.length;for(Zh.lastIndex=0;;){let s=Zh.exec(i),o=Zh.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){Td(t,c===void 0?new Kh(a,n,e):new jh(a,n,e));break}else{let f=t.map[a];f===void 0&&(f=new $h(a),Td(t,f)),t=f}}}var js=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);xy(a,l,this)}let r=[],s=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&i.push(o)}return i}};function Ad(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var yy=37297,vy=0;function _y(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var Ed=new ht;function My(n){Ct._getMatrix(Ed,Ct.workingColorSpace,n);let e=`mat3( ${Ed.elements.map(t=>t.toFixed(4))} )`;switch(Ct.getTransfer(n)){case So:return[e,"LinearTransferOETF"];case Ot:return[e,"sRGBTransferOETF"];default:return at("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Cd(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+_y(n.getShaderSource(e),a)}else return s}function by(n,e){let t=My(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Sy={[vh]:"Linear",[_h]:"Reinhard",[Mh]:"Cineon",[bh]:"ACESFilmic",[wh]:"AgX",[Th]:"Neutral",[Sh]:"Custom"};function wy(n,e){let t=Sy[e];return t===void 0?(at("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var sc=new $;function Ty(){Ct.getLuminanceCoefficients(sc);let n=sc.x.toFixed(4),e=sc.y.toFixed(4),t=sc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ay(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter($o).join(`
`)}function Ey(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Cy(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),o=s.name,a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function $o(n){return n!==""}function Rd(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Pd(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Ry=/^[ \t]*#include +<([\w\d./]+)>/gm;function Qh(n){return n.replace(Ry,Py)}function Py(n,e){let t=bt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Qh(t)}var Iy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Id(n){return n.replace(Iy,Ly)}function Ly(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Ld(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var Dy={[jr]:"SHADOWMAP_TYPE_PCF",[Ys]:"SHADOWMAP_TYPE_VSM"};function Ny(n){return Dy[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Uy={[Zs]:"ENVMAP_MODE_REFRACTION"};function Fy(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Uy[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var zy={[Go]:"ENVMAP_BLENDING_MULTIPLY",[Jf]:"ENVMAP_BLENDING_MIX",[Kf]:"ENVMAP_BLENDING_ADD"};function ky(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":zy[n.combine]||"ENVMAP_BLENDING_NONE"}function Oy(n,e,t,i){let r=n.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Ny(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Fy(t),f=ky(t),u=Ay(t),p=Ey(s),_=r.createProgram(),b,m,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(b=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter($o).join(`
`),b.length>0&&(b+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter($o).join(`
`),m.length>0&&(m+=`
`)):(b=[Ld(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter($o).join(`
`),m=[Ld(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Bi?"#define TONE_MAPPING":"",t.toneMapping!==Bi?bt.tonemapping_pars_fragment:"",t.toneMapping!==Bi?wy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",bt.colorspace_pars_fragment,by("linearToOutputTexel",t.outputColorSpace),Ty(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter($o).join(`
`)),o=Qh(o),o=Rd(o,t),o=Pd(o,t),a=Qh(a),a=Rd(a,t),a=Pd(a,t),o=Id(o),a=Id(a),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,b=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,m=["#define varying in",t.glslVersion===Fh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Fh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let S=y+b+o,M=y+m+a,w=Ad(r,r.VERTEX_SHADER,S),x=Ad(r,r.FRAGMENT_SHADER,M);r.attachShader(_,w),r.attachShader(_,x),t.index0AttributeName!==void 0?r.bindAttribLocation(_,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_);function v(E){if(n.debug.checkShaderErrors){let A=r.getProgramInfoLog(_)||"",R=r.getShaderInfoLog(w)||"",D=r.getShaderInfoLog(x)||"",C=A.trim(),L=R.trim(),N=D.trim(),U=!0,G=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if(U=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,_,w,x);else{let H=Cd(r,w,"vertex"),re=Cd(r,x,"fragment");ct("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+C+`
`+H+`
`+re)}else C!==""?at("WebGLProgram: Program Info Log:",C):(L===""||N==="")&&(G=!1);G&&(E.diagnostics={runnable:U,programLog:C,vertexShader:{log:L,prefix:b},fragmentShader:{log:N,prefix:m}})}r.deleteShader(w),r.deleteShader(x),d=new js(r,_),g=Cy(r,_)}let d;this.getUniforms=function(){return d===void 0&&v(this),d};let g;this.getAttributes=function(){return g===void 0&&v(this),g};let T=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=r.getProgramParameter(_,yy)),T},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=vy++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=w,this.fragmentShader=x,this}var By=0,eu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new tu(e),t.set(e,i)),i}},tu=class{constructor(e){this.id=By++,this.code=e,this.usedTimes=0}};function Gy(n){return n===Ir||n===qo||n===Zo}function Vy(n,e,t,i,r,s){let o=new To,a=new eu,l=new Set,c=[],h=new Map,f=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(d){return l.add(d),d===0?"uv":`uv${d}`}function _(d,g,T,E,A,R){let D=E.fog,C=A.geometry,L=d.isMeshStandardMaterial||d.isMeshLambertMaterial||d.isMeshPhongMaterial?E.environment:null,N=d.isMeshStandardMaterial||d.isMeshLambertMaterial&&!d.envMap||d.isMeshPhongMaterial&&!d.envMap,U=e.get(d.envMap||L,N),G=u[d.type],H=i.precision;d.precision!==null&&(H=i.getMaxPrecision(d.precision),H!==d.precision&&at("WebGLProgram.getParameters:",d.precision,"not supported, using",H,"instead."));let re=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,ce=re!==void 0?re.length:0,Ie=0;C.morphAttributes.position!==void 0&&(Ie=1),C.morphAttributes.normal!==void 0&&(Ie=2),C.morphAttributes.color!==void 0&&(Ie=3);let ke,le,W,J;if(G){let Ne=Vi[G];ke=Ne.vertexShader,le=Ne.fragmentShader}else{ke=d.vertexShader,le=d.fragmentShader;let Ne=a.getVertexShaderStage(d),Bt=a.getFragmentShaderStage(d);a.update(d,Ne,Bt),W=Ne.id,J=Bt.id}let Z=n.getRenderTarget(),X=n.state.buffers.depth.getReversed(),oe=A.isInstancedMesh===!0,_e=A.isBatchedMesh===!0,ve=!!d.map,B=!!d.matcap,K=!!U,fe=K&&U.isPMREMTexture===!0,ge=!!d.aoMap,We=!!d.lightMap,St=!!d.bumpMap&&d.wireframe===!1,kt=!!d.normalMap,st=!!d.displacementMap,se=!!d.emissiveMap,Ve=!!d.metalnessMap,He=!!d.roughnessMap,ut=d.anisotropy>0,F=d.clearcoat>0,jt=d.diffuseRoughness>0,vt=d.dispersion>0,dt=d.retroreflectivity>0,Re=d.iridescence>0,$t=d.sheen>0,et=d.transmission>0,ot=ut&&!!d.anisotropyMap,z=F&&!!d.clearcoatMap,P=F&&!!d.clearcoatNormalMap,ee=F&&!!d.clearcoatRoughnessMap,we=jt&&!!d.diffuseRoughnessMap,me=Re&&!!d.iridescenceMap,Te=Re&&!!d.iridescenceThicknessMap,Pe=$t&&!!d.sheenColorMap,he=$t&&!!d.sheenRoughnessMap,de=!!d.specularMap,Ae=!!d.specularColorMap,V=!!d.specularIntensityMap,k=et&&!!d.transmissionMap,j=et&&!!d.thicknessMap,ue=!!d.gradientMap,xe=!!d.alphaMap,Me=d.alphaTest>0,Le=!!d.alphaHash,Qe=!!d.extensions,be=Bi;d.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(be=n.toneMapping);let Ze=fe?U.isCompressedCubeTexture?U.image[0].mipmaps:U.mipmaps:null,nt={shaderID:G,shaderType:d.type,shaderName:d.name,vertexShader:ke,fragmentShader:le,defines:d.defines,customVertexShaderID:W,customFragmentShaderID:J,isRawShaderMaterial:d.isRawShaderMaterial===!0,glslVersion:d.glslVersion,precision:H,batching:_e,batchingColor:_e&&A._colorsTexture!==null,instancing:oe,instancingColor:oe&&A.instanceColor!==null,instancingMorph:oe&&A.morphTexture!==null,outputColorSpace:Z===null?n.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:Ct.workingColorSpace,alphaToCoverage:!!d.alphaToCoverage,map:ve,matcap:B,envMap:K,envMapMode:K&&U.mapping,envMapPMREM:fe,envMapMaxLod:fe?Ze.length-1:null,envMapSize:fe?Ze[0].width:null,aoMap:ge,lightMap:We,bumpMap:St,normalMap:kt,displacementMap:st,emissiveMap:se,normalMapObjectSpace:kt&&d.normalMapType===Qf,normalMapTangentSpace:kt&&d.normalMapType===Jo,packedNormalMap:kt&&d.normalMapType===Jo&&Gy(d.normalMap.format),metalnessMap:Ve,roughnessMap:He,anisotropy:ut,anisotropyMap:ot,clearcoat:F,clearcoatMap:z,clearcoatNormalMap:P,clearcoatRoughnessMap:ee,diffuseRoughness:jt,diffuseRoughnessMap:we,dispersion:vt,retroreflection:dt,iridescence:Re,iridescenceMap:me,iridescenceThicknessMap:Te,sheen:$t,sheenColorMap:Pe,sheenRoughnessMap:he,specularMap:de,specularColorMap:Ae,specularIntensityMap:V,transmission:et,transmissionMap:k,thicknessMap:j,gradientMap:ue,opaque:d.transparent===!1&&d.blending===qs&&d.alphaToCoverage===!1,alphaMap:xe,alphaTest:Me,alphaHash:Le,combine:d.combine,mapUv:ve&&p(d.map.channel),aoMapUv:ge&&p(d.aoMap.channel),lightMapUv:We&&p(d.lightMap.channel),bumpMapUv:St&&p(d.bumpMap.channel),normalMapUv:kt&&p(d.normalMap.channel),displacementMapUv:st&&p(d.displacementMap.channel),emissiveMapUv:se&&p(d.emissiveMap.channel),metalnessMapUv:Ve&&p(d.metalnessMap.channel),roughnessMapUv:He&&p(d.roughnessMap.channel),anisotropyMapUv:ot&&p(d.anisotropyMap.channel),clearcoatMapUv:z&&p(d.clearcoatMap.channel),clearcoatNormalMapUv:P&&p(d.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ee&&p(d.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:we&&p(d.diffuseRoughnessMap.channel),iridescenceMapUv:me&&p(d.iridescenceMap.channel),iridescenceThicknessMapUv:Te&&p(d.iridescenceThicknessMap.channel),sheenColorMapUv:Pe&&p(d.sheenColorMap.channel),sheenRoughnessMapUv:he&&p(d.sheenRoughnessMap.channel),specularMapUv:de&&p(d.specularMap.channel),specularColorMapUv:Ae&&p(d.specularColorMap.channel),specularIntensityMapUv:V&&p(d.specularIntensityMap.channel),transmissionMapUv:k&&p(d.transmissionMap.channel),thicknessMapUv:j&&p(d.thicknessMap.channel),alphaMapUv:xe&&p(d.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(kt||ut),vertexNormals:!!C.attributes.normal,vertexColors:d.vertexColors,vertexAlphas:d.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:A.isPoints===!0&&!!C.attributes.uv&&(ve||xe),fog:!!D,useFog:d.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:d.wireframe===!1&&(d.flatShading===!0||C.attributes.normal===void 0&&kt===!1&&(d.isMeshLambertMaterial||d.isMeshPhongMaterial||d.isMeshStandardMaterial||d.isMeshPhysicalMaterial)),sizeAttenuation:d.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:X,skinning:A.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:ce,morphTextureStride:Ie,numSunLights:g.sun.length,numDirLights:g.directional.length,numPointLights:g.point.length,numSpotLights:g.spot.length,numSpotLightMaps:g.spotLightMap.length,numRectAreaLights:g.rectArea.length,numHemiLights:g.hemi.length,numSunLightShadows:g.sunShadowMap.length,numDirLightShadows:g.directionalShadowMap.length,numPointLightShadows:g.pointShadowMap.length,numSpotLightShadows:g.spotShadowMap.length,numSpotLightShadowsWithMaps:g.numSpotLightShadowsWithMaps,numLightProbes:g.numLightProbes,numLightProbeGrids:R.filter(Ne=>Ne.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:d.dithering,shadowMapEnabled:n.shadowMap.enabled&&T.length>0,shadowMapType:n.shadowMap.type,toneMapping:be,decodeVideoTexture:ve&&d.map.isVideoTexture===!0&&Ct.getTransfer(d.map.colorSpace)===Ot,decodeVideoTextureEmissive:se&&d.emissiveMap.isVideoTexture===!0&&Ct.getTransfer(d.emissiveMap.colorSpace)===Ot,premultipliedAlpha:d.premultipliedAlpha,doubleSided:d.side===rn,flipSided:d.side===An,useDepthPacking:d.depthPacking>=0,depthPacking:d.depthPacking||0,index0AttributeName:d.index0AttributeName,extensionClipCullDistance:Qe&&d.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Qe&&d.extensions.multiDraw===!0||_e)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:d.customProgramCacheKey()};return nt.vertexUv1s=l.has(1),nt.vertexUv2s=l.has(2),nt.vertexUv3s=l.has(3),l.clear(),nt}function b(d){let g=[];if(d.shaderID?g.push(d.shaderID):(g.push(d.customVertexShaderID),g.push(d.customFragmentShaderID)),d.defines!==void 0)for(let T in d.defines)g.push(T),g.push(d.defines[T]);return d.isRawShaderMaterial===!1&&(m(g,d),y(g,d),g.push(n.outputColorSpace)),g.push(d.customProgramCacheKey),g.join()}function m(d,g){d.push(g.precision),d.push(g.outputColorSpace),d.push(g.envMapMode),d.push(g.envMapPMREM),d.push(g.envMapMaxLod),d.push(g.envMapSize),d.push(g.mapUv),d.push(g.alphaMapUv),d.push(g.lightMapUv),d.push(g.aoMapUv),d.push(g.bumpMapUv),d.push(g.normalMapUv),d.push(g.displacementMapUv),d.push(g.emissiveMapUv),d.push(g.metalnessMapUv),d.push(g.roughnessMapUv),d.push(g.anisotropyMapUv),d.push(g.clearcoatMapUv),d.push(g.clearcoatNormalMapUv),d.push(g.clearcoatRoughnessMapUv),d.push(g.diffuseRoughnessMapUv),d.push(g.iridescenceMapUv),d.push(g.iridescenceThicknessMapUv),d.push(g.sheenColorMapUv),d.push(g.sheenRoughnessMapUv),d.push(g.specularMapUv),d.push(g.specularColorMapUv),d.push(g.specularIntensityMapUv),d.push(g.transmissionMapUv),d.push(g.thicknessMapUv),d.push(g.combine),d.push(g.fogExp2),d.push(g.sizeAttenuation),d.push(g.morphTargetsCount),d.push(g.numSunLights),d.push(g.numDirLights),d.push(g.numPointLights),d.push(g.numSpotLights),d.push(g.numSpotLightMaps),d.push(g.numHemiLights),d.push(g.numRectAreaLights),d.push(g.numSunLightShadows),d.push(g.numDirLightShadows),d.push(g.numPointLightShadows),d.push(g.numSpotLightShadows),d.push(g.numSpotLightShadowsWithMaps),d.push(g.numLightProbes),d.push(g.numLightProbeGrids),d.push(g.shadowMapType),d.push(g.toneMapping),d.push(g.numClippingPlanes),d.push(g.numClipIntersection),d.push(g.depthPacking)}function y(d,g){o.disableAll(),g.instancing&&o.enable(0),g.instancingColor&&o.enable(1),g.instancingMorph&&o.enable(2),g.matcap&&o.enable(3),g.envMap&&o.enable(4),g.normalMapObjectSpace&&o.enable(5),g.normalMapTangentSpace&&o.enable(6),g.clearcoat&&o.enable(7),g.iridescence&&o.enable(8),g.alphaTest&&o.enable(9),g.vertexColors&&o.enable(10),g.vertexAlphas&&o.enable(11),g.vertexUv1s&&o.enable(12),g.vertexUv2s&&o.enable(13),g.vertexUv3s&&o.enable(14),g.vertexTangents&&o.enable(15),g.anisotropy&&o.enable(16),g.alphaHash&&o.enable(17),g.batching&&o.enable(18),g.dispersion&&o.enable(19),g.retroreflection&&o.enable(24),g.diffuseRoughness&&o.enable(25),g.batchingColor&&o.enable(20),g.gradientMap&&o.enable(21),g.packedNormalMap&&o.enable(22),g.vertexNormals&&o.enable(23),d.push(o.mask),o.disableAll(),g.fog&&o.enable(0),g.useFog&&o.enable(1),g.flatShading&&o.enable(2),g.logarithmicDepthBuffer&&o.enable(3),g.reversedDepthBuffer&&o.enable(4),g.skinning&&o.enable(5),g.morphTargets&&o.enable(6),g.morphNormals&&o.enable(7),g.morphColors&&o.enable(8),g.premultipliedAlpha&&o.enable(9),g.shadowMapEnabled&&o.enable(10),g.doubleSided&&o.enable(11),g.flipSided&&o.enable(12),g.useDepthPacking&&o.enable(13),g.dithering&&o.enable(14),g.transmission&&o.enable(15),g.sheen&&o.enable(16),g.opaque&&o.enable(17),g.pointsUvs&&o.enable(18),g.decodeVideoTexture&&o.enable(19),g.decodeVideoTextureEmissive&&o.enable(20),g.alphaToCoverage&&o.enable(21),g.numLightProbeGrids>0&&o.enable(22),g.hasPositionAttribute&&o.enable(23),d.push(o.mask)}function S(d){let g=u[d.type],T;if(g){let E=Vi[g];T=dd.clone(E.uniforms)}else T=d.uniforms;return T}function M(d,g){let T=h.get(g);return T!==void 0?++T.usedTimes:(T=new Oy(n,g,d,r),c.push(T),h.set(g,T)),T}function w(d){if(--d.usedTimes===0){let g=c.indexOf(d);c[g]=c[c.length-1],c.pop(),h.delete(d.cacheKey),d.destroy()}}function x(d){a.remove(d)}function v(){a.dispose()}return{getParameters:_,getProgramCacheKey:b,getUniforms:S,acquireProgram:M,releaseProgram:w,releaseShaderCache:x,programs:c,dispose:v}}function Hy(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,l){n.get(o)[a]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function Wy(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Dd(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Nd(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function a(u,p,_,b,m,y){let S=n[e];return S===void 0?(S={id:u.id,object:u,geometry:p,material:_,materialVariant:o(u),groupOrder:b,renderOrder:u.renderOrder,z:m,group:y},n[e]=S):(S.id=u.id,S.object=u,S.geometry=p,S.material=_,S.materialVariant=o(u),S.groupOrder=b,S.renderOrder=u.renderOrder,S.z=m,S.group=y),e++,S}function l(u,p,_,b,m,y,S){S.reversedDepth===!0&&(m=-m);let M=a(u,p,_,b,m,y);_.transmission>0?i.push(M):_.transparent===!0?r.push(M):t.push(M)}function c(u,p,_,b,m,y){let S=a(u,p,_,b,m,y);_.transmission>0?i.unshift(S):_.transparent===!0?r.unshift(S):t.unshift(S)}function h(u,p){t.length>1&&t.sort(u||Wy),i.length>1&&i.sort(p||Dd),r.length>1&&r.sort(p||Dd)}function f(){for(let u=e,p=n.length;u<p;u++){let _=n[u];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:l,unshift:c,finish:f,sort:h}}function Xy(){let n=new WeakMap;function e(i,r){let s=n.get(i),o;return s===void 0?(o=new Nd,n.set(i,[o])):r>=s.length?(o=new Nd,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function Yy(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new $,color:new rt};break;case"SpotLight":t={position:new $,direction:new $,color:new rt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new $,color:new rt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new $,skyColor:new rt,groundColor:new rt};break;case"RectAreaLight":t={color:new rt,position:new $,halfWidth:new $,halfHeight:new $};break}return n[e.id]=t,t}}}function qy(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Zy=0;function Jy(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Ky(n){let e=new Yy,t=qy(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new $);let r=new $,s=new Ht,o=new Ht;function a(c){let h=0,f=0,u=0;for(let R=0;R<9;R++)i.probe[R].set(0,0,0);let p=0,_=0,b=0,m=0,y=0,S=0,M=0,w=0,x=0,v=0,d=0,g=0,T=0,E=0;c.sort(Jy);for(let R=0,D=c.length;R<D;R++){let C=c[R],L=C.color,N=C.intensity,U=C.distance,G=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===Ir?G=C.shadow.map.texture:G=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)h+=L.r*N,f+=L.g*N,u+=L.b*N;else if(C.isLightProbe){for(let H=0;H<9;H++)i.probe[H].addScaledVector(C.sh.coefficients[H],N);E++}else if(C.isSunLight){let H=e.get(C);if(H.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let re=C.shadow,ce=t.get(C);ce.shadowIntensity=re.intensity,ce.shadowBias=re.bias,ce.shadowNormalBias=re.normalBias,ce.shadowRadius=re.radius,ce.shadowMapSize.copy(re.mapSize).multiply(re.getFrameExtents()),i.sunShadow[_]=ce,i.sunShadowMap[_]=G;let Ie=re.getViewportCount();for(let ke=0;ke<Ie;ke++)i.sunShadowMatrix[b+ke]=re.getMatrix(ke),i.sunShadowCascade[b+ke]=re._cascadeData[ke];b+=Ie,_++}i.sun[p]=H,p++}else if(C.isDirectionalLight){let H=e.get(C);if(H.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let re=C.shadow,ce=t.get(C);ce.shadowIntensity=re.intensity,ce.shadowBias=re.bias,ce.shadowNormalBias=re.normalBias,ce.shadowRadius=re.radius,ce.shadowMapSize=re.mapSize,i.directionalShadow[m]=ce,i.directionalShadowMap[m]=G,i.directionalShadowMatrix[m]=C.shadow.matrix,x++}i.directional[m]=H,m++}else if(C.isSpotLight){let H=e.get(C);H.position.setFromMatrixPosition(C.matrixWorld),H.color.copy(L).multiplyScalar(N),H.distance=U,H.coneCos=Math.cos(C.angle),H.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),H.decay=C.decay,i.spot[S]=H;let re=C.shadow;if(C.map&&(i.spotLightMap[g]=C.map,g++,re.updateMatrices(C),C.castShadow&&T++),i.spotLightMatrix[S]=re.matrix,C.castShadow){let ce=t.get(C);ce.shadowIntensity=re.intensity,ce.shadowBias=re.bias,ce.shadowNormalBias=re.normalBias,ce.shadowRadius=re.radius,ce.shadowMapSize=re.mapSize,i.spotShadow[S]=ce,i.spotShadowMap[S]=G,d++}S++}else if(C.isRectAreaLight){let H=e.get(C);H.color.copy(L).multiplyScalar(N),H.halfWidth.set(C.width*.5,0,0),H.halfHeight.set(0,C.height*.5,0),i.rectArea[M]=H,M++}else if(C.isPointLight){let H=e.get(C);if(H.color.copy(C.color).multiplyScalar(C.intensity),H.distance=C.distance,H.decay=C.decay,C.castShadow){let re=C.shadow,ce=t.get(C);ce.shadowIntensity=re.intensity,ce.shadowBias=re.bias,ce.shadowNormalBias=re.normalBias,ce.shadowRadius=re.radius,ce.shadowMapSize=re.mapSize,ce.shadowCameraNear=re.camera.near,ce.shadowCameraFar=re.camera.far,i.pointShadow[y]=ce,i.pointShadowMap[y]=G,i.pointShadowMatrix[y]=C.shadow.matrix,v++}i.point[y]=H,y++}else if(C.isHemisphereLight){let H=e.get(C);H.skyColor.copy(C.color).multiplyScalar(N),H.groundColor.copy(C.groundColor).multiplyScalar(N),i.hemi[w]=H,w++}}M>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Oe.LTC_FLOAT_1,i.rectAreaLTC2=Oe.LTC_FLOAT_2):(i.rectAreaLTC1=Oe.LTC_HALF_1,i.rectAreaLTC2=Oe.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=u;let A=i.hash;(A.sunLength!==p||A.directionalLength!==m||A.pointLength!==y||A.spotLength!==S||A.rectAreaLength!==M||A.hemiLength!==w||A.numSunShadows!==_||A.numDirectionalShadows!==x||A.numPointShadows!==v||A.numSpotShadows!==d||A.numSpotMaps!==g||A.numLightProbes!==E)&&(i.sun.length=p,i.directional.length=m,i.spot.length=S,i.rectArea.length=M,i.point.length=y,i.hemi.length=w,i.sunShadow.length=_,i.sunShadowMap.length=_,i.sunShadowMatrix.length=b,i.sunShadowCascade.length=b,i.directionalShadow.length=x,i.directionalShadowMap.length=x,i.directionalShadowMatrix.length=x,i.pointShadow.length=v,i.pointShadowMap.length=v,i.pointShadowMatrix.length=v,i.spotShadow.length=d,i.spotShadowMap.length=d,i.spotLightMatrix.length=d+g-T,i.spotLightMap.length=g,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=E,A.sunLength=p,A.directionalLength=m,A.pointLength=y,A.spotLength=S,A.rectAreaLength=M,A.hemiLength=w,A.numSunShadows=_,A.numDirectionalShadows=x,A.numPointShadows=v,A.numSpotShadows=d,A.numSpotMaps=g,A.numLightProbes=E,i.version=Zy++)}function l(c,h){let f=0,u=0,p=0,_=0,b=0,m=0,y=h.matrixWorldInverse;for(let S=0,M=c.length;S<M;S++){let w=c[S];if(w.isSunLight){let x=i.sun[f];x.direction.setFromMatrixPosition(w.matrixWorld),x.direction.transformDirection(y),f++}else if(w.isDirectionalLight){let x=i.directional[u];x.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(y),u++}else if(w.isSpotLight){let x=i.spot[_];x.position.setFromMatrixPosition(w.matrixWorld),x.position.applyMatrix4(y),x.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(y),_++}else if(w.isRectAreaLight){let x=i.rectArea[b];x.position.setFromMatrixPosition(w.matrixWorld),x.position.applyMatrix4(y),o.identity(),s.copy(w.matrixWorld),s.premultiply(y),o.extractRotation(s),x.halfWidth.set(w.width*.5,0,0),x.halfHeight.set(0,w.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),b++}else if(w.isPointLight){let x=i.point[p];x.position.setFromMatrixPosition(w.matrixWorld),x.position.applyMatrix4(y),p++}else if(w.isHemisphereLight){let x=i.hemi[m];x.direction.setFromMatrixPosition(w.matrixWorld),x.direction.transformDirection(y),m++}}}return{setup:a,setupView:l,state:i}}function Ud(n){let e=new Ky(n),t=[],i=[],r=[];function s(f){h.camera=f,t.length=0,i.length=0,r.length=0}function o(f){f.isLightProbeGrid?r.push(f):t.push(f)}function a(f){i.push(f)}function l(){e.setup(t),r.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){e.setupView(t,f)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function jy(n){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new Ud(n),e.set(r,[a])):s>=o.length?(a=new Ud(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var $y=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Qy=`uniform sampler2D shadow_pass;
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
}`,ev=[new $(1,0,0),new $(-1,0,0),new $(0,1,0),new $(0,-1,0),new $(0,0,1),new $(0,0,-1)],tv=[new $(0,-1,0),new $(0,-1,0),new $(0,0,1),new $(0,0,-1),new $(0,-1,0),new $(0,-1,0)],Fd=new Ht,jo=new $,Jh=new $;function nv(n,e,t){let i=new Sr,r=new xt,s=new xt,o=new Jt,a=new sl,l=new ol,c={},h=t.maxTextureSize,f={[Pr]:An,[An]:Pr,[rn]:rn},u=new dn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xt},radius:{value:4}},vertexShader:$y,fragmentShader:Qy}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let _=new Vt;_.setAttribute("position",new nn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new Nt(_,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=jr;let y=this.type;this.render=function(v,d,g){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||v.length===0)return;this.type===Pf&&(at("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=jr);let T=n.getRenderTarget(),E=n.getActiveCubeFace(),A=n.getActiveMipmapLevel(),R=n.state;R.setBlending($r),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let D=y!==this.type;D&&d.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(L=>L.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,L=v.length;C<L;C++){let N=v[C],U=N.shadow;if(U===void 0){at("WebGLShadowMap:",N,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;r.copy(U.mapSize);let G=U.getFrameExtents();r.multiply(G),s.copy(U.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/G.x),r.x=s.x*G.x,U.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/G.y),r.y=s.y*G.y,U.mapSize.y=s.y));let H=n.state.buffers.depth.getReversed();if(U.camera._reversedDepth=H,U.map===null||D===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===Ys){if(N.isPointLight){at("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new Gn(r.x,r.y,{format:Ir,type:wi,minFilter:Tn,magFilter:Tn,generateMipmaps:!1}),U.map.texture.name=N.name+".shadowMap",U.map.depthTexture=new sr(r.x,r.y,hi),U.map.depthTexture.name=N.name+".shadowMapDepth",U.map.depthTexture.format=nr,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=bn,U.map.depthTexture.magFilter=bn}else N.isPointLight?(U.map=new Qo(r.x),U.map.depthTexture=new Io(r.x,Si)):(U.map=new Gn(r.x,r.y),U.map.depthTexture=new sr(r.x,r.y,Si)),U.map.depthTexture.name=N.name+".shadowMap",U.map.depthTexture.format=nr,this.type===jr?(U.map.depthTexture.compareFunction=H?Nh:Dh,U.map.depthTexture.minFilter=Tn,U.map.depthTexture.magFilter=Tn):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=bn,U.map.depthTexture.magFilter=bn);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==r.x||U.map.height!==r.y)&&U.map.setSize(r.x,r.y);let re=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();N.isPointLight!==!0&&U.updateMatrices(N,g);let ce=(U.camera.layers.mask&4294967294)!==0?U.camera.layers:g.layers;for(let Ie=0;Ie<re;Ie++){let ke=U.getCamera(Ie);if(N.isPointLight){let le=U.camera,W=U.matrix,J=N.distance||le.far;J!==le.far&&(le.far=J,le.updateProjectionMatrix()),jo.setFromMatrixPosition(N.matrixWorld),le.position.copy(jo),Jh.copy(le.position),Jh.add(ev[Ie]),le.up.copy(tv[Ie]),le.lookAt(Jh),le.updateMatrixWorld(),W.makeTranslation(-jo.x,-jo.y,-jo.z),Fd.multiplyMatrices(le.projectionMatrix,le.matrixWorldInverse),U._frustum.setFromProjectionMatrix(Fd,le.coordinateSystem,le.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)n.setRenderTarget(U.map,Ie),n.clear();else{Ie===0&&(n.setRenderTarget(U.map),n.clear());let le=U.getViewport(Ie);o.set(s.x*le.x,s.y*le.y,s.x*le.z,s.y*le.w),R.viewport(o)}i=U.getFrustum(Ie),w(d,g,ke,N,ce,this.type)}U.isPointLightShadow!==!0&&this.type===Ys&&S(U,g),U.needsUpdate=!1}y=this.type,m.needsUpdate=!1,n.setRenderTarget(T,E,A)};function S(v,d){let g=e.update(b);u.defines.VSM_SAMPLES!==v.blurSamples&&(u.defines.VSM_SAMPLES=v.blurSamples,p.defines.VSM_SAMPLES=v.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),v.mapPass===null?v.mapPass=new Gn(r.x,r.y,{format:Ir,type:wi}):(v.mapPass.width!==v.map.width||v.mapPass.height!==v.map.height)&&v.mapPass.setSize(v.map.width,v.map.height),u.uniforms.shadow_pass.value=v.map.depthTexture,u.uniforms.resolution.value.set(v.map.width,v.map.height),u.uniforms.radius.value=v.radius,n.setRenderTarget(v.mapPass),n.clear(),n.renderBufferDirect(d,null,g,u,b,null),p.uniforms.shadow_pass.value=v.mapPass.texture,p.uniforms.resolution.value.set(v.map.width,v.map.height),p.uniforms.radius.value=v.radius,n.setRenderTarget(v.map),n.clear(),n.renderBufferDirect(d,null,g,p,b,null)}function M(v,d,g,T){let E=null,A=g.isPointLight===!0?v.customDistanceMaterial:v.customDepthMaterial;if(A!==void 0)E=A;else if(E=g.isPointLight===!0?l:a,n.localClippingEnabled&&d.clipShadows===!0&&Array.isArray(d.clippingPlanes)&&d.clippingPlanes.length!==0||d.displacementMap&&d.displacementScale!==0||d.alphaMap&&d.alphaTest>0||d.map&&d.alphaTest>0||d.alphaToCoverage===!0){let R=E.uuid,D=d.uuid,C=c[R];C===void 0&&(C={},c[R]=C);let L=C[D];L===void 0&&(L=E.clone(),C[D]=L,d.addEventListener("dispose",x)),E=L}if(E.visible=d.visible,E.wireframe=d.wireframe,T===Ys?E.side=d.shadowSide!==null?d.shadowSide:d.side:E.side=d.shadowSide!==null?d.shadowSide:f[d.side],E.alphaMap=d.alphaMap,E.alphaTest=d.alphaToCoverage===!0?.5:d.alphaTest,E.map=d.map,E.clipShadows=d.clipShadows,E.clippingPlanes=d.clippingPlanes,E.clipIntersection=d.clipIntersection,E.displacementMap=d.displacementMap,E.displacementScale=d.displacementScale,E.displacementBias=d.displacementBias,E.wireframeLinewidth=d.wireframeLinewidth,E.linewidth=d.linewidth,g.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let R=n.properties.get(E);R.light=g}return E}function w(v,d,g,T,E,A){if(v.visible===!1)return;if(v.layers.test(E)&&(v.isMesh||v.isLine||v.isPoints)&&(v.castShadow||v.receiveShadow&&A===Ys)&&(!v.frustumCulled||v.intersectsFrustum(i))){v.modelViewMatrix.multiplyMatrices(g.matrixWorldInverse,v.matrixWorld);let C=e.update(v),L=v.material;if(Array.isArray(L)){let N=C.groups;for(let U=0,G=N.length;U<G;U++){let H=N[U],re=L[H.materialIndex];if(re&&re.visible){let ce=M(v,re,T,A);v.onBeforeShadow(n,v,d,g,C,ce,H),n.renderBufferDirect(g,null,C,ce,v,H),v.onAfterShadow(n,v,d,g,C,ce,H)}}}else if(L.visible){let N=M(v,L,T,A);v.onBeforeShadow(n,v,d,g,C,N,null),n.renderBufferDirect(g,null,C,N,v,null),v.onAfterShadow(n,v,d,g,C,N,null)}}let D=v.children;for(let C=0,L=D.length;C<L;C++)w(D[C],d,g,T,E,A)}function x(v){v.target.removeEventListener("dispose",x);for(let g in c){let T=c[g],E=v.target.uuid;E in T&&(T[E].dispose(),delete T[E])}}}function iv(n,e){function t(){let V=!1,k=new Jt,j=null,ue=new Jt(0,0,0,0);return{setMask:function(xe){j!==xe&&!V&&(n.colorMask(xe,xe,xe,xe),j=xe)},setLocked:function(xe){V=xe},setClear:function(xe,Me,Le,Qe,be){be===!0&&(xe*=Qe,Me*=Qe,Le*=Qe),k.set(xe,Me,Le,Qe),ue.equals(k)===!1&&(n.clearColor(xe,Me,Le,Qe),ue.copy(k))},reset:function(){V=!1,j=null,ue.set(-1,0,0,0)}}}function i(){let V=!1,k=!1,j=null,ue=null,xe=null;return{setReversed:function(Me){if(k!==Me){let Le=e.get("EXT_clip_control");Me?Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.ZERO_TO_ONE_EXT):Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.NEGATIVE_ONE_TO_ONE_EXT),k=Me;let Qe=xe;xe=null,this.setClear(Qe)}},getReversed:function(){return k},setTest:function(Me){Me?X(n.DEPTH_TEST):oe(n.DEPTH_TEST)},setMask:function(Me){j!==Me&&!V&&(n.depthMask(Me),j=Me)},setFunc:function(Me){if(k&&(Me=hd[Me]),ue!==Me){switch(Me){case Wa:n.depthFunc(n.NEVER);break;case Xa:n.depthFunc(n.ALWAYS);break;case Ya:n.depthFunc(n.LESS);break;case Is:n.depthFunc(n.LEQUAL);break;case qa:n.depthFunc(n.EQUAL);break;case Za:n.depthFunc(n.GEQUAL);break;case Ja:n.depthFunc(n.GREATER);break;case Ka:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ue=Me}},setLocked:function(Me){V=Me},setClear:function(Me){xe!==Me&&(xe=Me,k&&(Me=1-Me),n.clearDepth(Me))},reset:function(){V=!1,j=null,ue=null,xe=null,k=!1}}}function r(){let V=!1,k=null,j=null,ue=null,xe=null,Me=null,Le=null,Qe=null,be=null;return{setTest:function(Ze){V||(Ze?X(n.STENCIL_TEST):oe(n.STENCIL_TEST))},setMask:function(Ze){k!==Ze&&!V&&(n.stencilMask(Ze),k=Ze)},setFunc:function(Ze,nt,Ne){(j!==Ze||ue!==nt||xe!==Ne)&&(n.stencilFunc(Ze,nt,Ne),j=Ze,ue=nt,xe=Ne)},setOp:function(Ze,nt,Ne){(Me!==Ze||Le!==nt||Qe!==Ne)&&(n.stencilOp(Ze,nt,Ne),Me=Ze,Le=nt,Qe=Ne)},setLocked:function(Ze){V=Ze},setClear:function(Ze){be!==Ze&&(n.clearStencil(Ze),be=Ze)},reset:function(){V=!1,k=null,j=null,ue=null,xe=null,Me=null,Le=null,Qe=null,be=null}}}let s=new t,o=new i,a=new r,l={},c=new WeakMap,h={},f={},u={},p=new WeakMap,_=[],b=null,m=!1,y=null,S=null,M=null,w=null,x=null,v=null,d=null,g=new rt(0,0,0),T=0,E=!1,A=null,R=null,D=null,C=null,L=null,N=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,G=0,H=n.getParameter(n.VERSION);H.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(H)[1]),U=G>=1):H.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),U=G>=2);let re=null,ce={},Ie=n.getParameter(n.SCISSOR_BOX),ke=n.getParameter(n.VIEWPORT),le=new Jt().fromArray(Ie),W=new Jt().fromArray(ke);function J(V,k,j,ue){let xe=new Uint8Array(4),Me=n.createTexture();n.bindTexture(V,Me),n.texParameteri(V,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(V,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Le=0;Le<j;Le++)V===n.TEXTURE_3D||V===n.TEXTURE_2D_ARRAY?n.texImage3D(k,0,n.RGBA,1,1,ue,0,n.RGBA,n.UNSIGNED_BYTE,xe):n.texImage2D(k+Le,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,xe);return Me}let Z={};Z[n.TEXTURE_2D]=J(n.TEXTURE_2D,n.TEXTURE_2D,1),Z[n.TEXTURE_CUBE_MAP]=J(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[n.TEXTURE_2D_ARRAY]=J(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Z[n.TEXTURE_3D]=J(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),X(n.DEPTH_TEST),o.setFunc(Is),St(!1),kt(ph),X(n.CULL_FACE),ge($r);function X(V){h[V]!==!0&&(n.enable(V),h[V]=!0)}function oe(V){h[V]!==!1&&(n.disable(V),h[V]=!1)}function _e(V,k){return u[V]!==k?(n.bindFramebuffer(V,k),u[V]=k,V===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=k),V===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=k),!0):!1}function ve(V,k){let j=_,ue=!1;if(V){j=p.get(k),j===void 0&&(j=[],p.set(k,j));let xe=V.textures;if(j.length!==xe.length||j[0]!==n.COLOR_ATTACHMENT0){for(let Me=0,Le=xe.length;Me<Le;Me++)j[Me]=n.COLOR_ATTACHMENT0+Me;j.length=xe.length,ue=!0}}else j[0]!==n.BACK&&(j[0]=n.BACK,ue=!0);ue&&n.drawBuffers(j)}function B(V){return b!==V?(n.useProgram(V),b=V,!0):!1}let K={[Qr]:n.FUNC_ADD,[Lf]:n.FUNC_SUBTRACT,[Df]:n.FUNC_REVERSE_SUBTRACT};K[Nf]=n.MIN,K[Uf]=n.MAX;let fe={[Ff]:n.ZERO,[zf]:n.ONE,[kf]:n.SRC_COLOR,[xh]:n.SRC_ALPHA,[Wf]:n.SRC_ALPHA_SATURATE,[Vf]:n.DST_COLOR,[Bf]:n.DST_ALPHA,[Of]:n.ONE_MINUS_SRC_COLOR,[yh]:n.ONE_MINUS_SRC_ALPHA,[Hf]:n.ONE_MINUS_DST_COLOR,[Gf]:n.ONE_MINUS_DST_ALPHA,[Xf]:n.CONSTANT_COLOR,[Yf]:n.ONE_MINUS_CONSTANT_COLOR,[qf]:n.CONSTANT_ALPHA,[Zf]:n.ONE_MINUS_CONSTANT_ALPHA};function ge(V,k,j,ue,xe,Me,Le,Qe,be,Ze){if(V===$r){m===!0&&(oe(n.BLEND),m=!1);return}if(m===!1&&(X(n.BLEND),m=!0),V!==If){if(V!==y||Ze!==E){if((S!==Qr||x!==Qr)&&(n.blendEquation(n.FUNC_ADD),S=Qr,x=Qr),Ze)switch(V){case qs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case or:n.blendFunc(n.ONE,n.ONE);break;case mh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case gh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:ct("WebGLState: Invalid blending: ",V);break}else switch(V){case qs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case or:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case mh:ct("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case gh:ct("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ct("WebGLState: Invalid blending: ",V);break}M=null,w=null,v=null,d=null,g.set(0,0,0),T=0,y=V,E=Ze}return}xe=xe||k,Me=Me||j,Le=Le||ue,(k!==S||xe!==x)&&(n.blendEquationSeparate(K[k],K[xe]),S=k,x=xe),(j!==M||ue!==w||Me!==v||Le!==d)&&(n.blendFuncSeparate(fe[j],fe[ue],fe[Me],fe[Le]),M=j,w=ue,v=Me,d=Le),(Qe.equals(g)===!1||be!==T)&&(n.blendColor(Qe.r,Qe.g,Qe.b,be),g.copy(Qe),T=be),y=V,E=!1}function We(V,k){V.side===rn?oe(n.CULL_FACE):X(n.CULL_FACE);let j=V.side===An;k&&(j=!j),St(j),V.blending===qs&&V.transparent===!1?ge($r):ge(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),o.setFunc(V.depthFunc),o.setTest(V.depthTest),o.setMask(V.depthWrite),s.setMask(V.colorWrite);let ue=V.stencilWrite;a.setTest(ue),ue&&(a.setMask(V.stencilWriteMask),a.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),a.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),se(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?X(n.SAMPLE_ALPHA_TO_COVERAGE):oe(n.SAMPLE_ALPHA_TO_COVERAGE)}function St(V){A!==V&&(V?n.frontFace(n.CW):n.frontFace(n.CCW),A=V)}function kt(V){V!==Cf?(X(n.CULL_FACE),V!==R&&(V===ph?n.cullFace(n.BACK):V===Rf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):oe(n.CULL_FACE),R=V}function st(V){V!==D&&(U&&n.lineWidth(V),D=V)}function se(V,k,j){V?(X(n.POLYGON_OFFSET_FILL),(C!==k||L!==j)&&(C=k,L=j,o.getReversed()&&(k=-k,j=-j),n.polygonOffset(k,j))):oe(n.POLYGON_OFFSET_FILL)}function Ve(V){V?X(n.SCISSOR_TEST):oe(n.SCISSOR_TEST)}function He(V){V===void 0&&(V=n.TEXTURE0+N-1),re!==V&&(n.activeTexture(V),re=V)}function ut(V,k,j){j===void 0&&(re===null?j=n.TEXTURE0+N-1:j=re);let ue=ce[j];ue===void 0&&(ue={type:void 0,texture:void 0},ce[j]=ue),(ue.type!==V||ue.texture!==k)&&(re!==j&&(n.activeTexture(j),re=j),n.bindTexture(V,k||Z[V]),ue.type=V,ue.texture=k)}function F(){let V=ce[re];V!==void 0&&V.type!==void 0&&(n.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function jt(){try{n.compressedTexImage2D(...arguments)}catch(V){ct("WebGLState:",V)}}function vt(){try{n.compressedTexImage3D(...arguments)}catch(V){ct("WebGLState:",V)}}function dt(){try{n.texSubImage2D(...arguments)}catch(V){ct("WebGLState:",V)}}function Re(){try{n.texSubImage3D(...arguments)}catch(V){ct("WebGLState:",V)}}function $t(){try{n.compressedTexSubImage2D(...arguments)}catch(V){ct("WebGLState:",V)}}function et(){try{n.compressedTexSubImage3D(...arguments)}catch(V){ct("WebGLState:",V)}}function ot(){try{n.texStorage2D(...arguments)}catch(V){ct("WebGLState:",V)}}function z(){try{n.texStorage3D(...arguments)}catch(V){ct("WebGLState:",V)}}function P(){try{n.texImage2D(...arguments)}catch(V){ct("WebGLState:",V)}}function ee(){try{n.texImage3D(...arguments)}catch(V){ct("WebGLState:",V)}}function we(V){return f[V]!==void 0?f[V]:n.getParameter(V)}function me(V,k){f[V]!==k&&(n.pixelStorei(V,k),f[V]=k)}function Te(V){le.equals(V)===!1&&(n.scissor(V.x,V.y,V.z,V.w),le.copy(V))}function Pe(V){W.equals(V)===!1&&(n.viewport(V.x,V.y,V.z,V.w),W.copy(V))}function he(V,k){let j=c.get(k);j===void 0&&(j=new WeakMap,c.set(k,j));let ue=j.get(V);ue===void 0&&(ue=n.getUniformBlockIndex(k,V.name),n.uniformBlockBinding(k,ue,ue),j.set(V,ue))}function de(V,k,j){let xe=c.get(k).get(V);l[xe]!==j&&(n.bindBufferBase(n.UNIFORM_BUFFER,xe,j),l[xe]=j)}function Ae(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},f={},re=null,ce={},u={},l={},p=new WeakMap,_=[],b=null,m=!1,y=null,S=null,M=null,w=null,x=null,v=null,d=null,g=new rt(0,0,0),T=0,E=!1,A=null,R=null,D=null,C=null,L=null,le.set(0,0,n.canvas.width,n.canvas.height),W.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:X,disable:oe,bindFramebuffer:_e,drawBuffers:ve,useProgram:B,setBlending:ge,setMaterial:We,setFlipSided:St,setCullFace:kt,setLineWidth:st,setPolygonOffset:se,setScissorTest:Ve,activeTexture:He,bindTexture:ut,unbindTexture:F,compressedTexImage2D:jt,compressedTexImage3D:vt,texImage2D:P,texImage3D:ee,pixelStorei:me,getParameter:we,updateUBOMapping:he,uniformBlockBinding:de,texStorage2D:ot,texStorage3D:z,texSubImage2D:dt,texSubImage3D:Re,compressedTexSubImage2D:$t,compressedTexSubImage3D:et,scissor:Te,viewport:Pe,reset:Ae}}function rv(n,e,t,i,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new xt,h=new WeakMap,f=new Set,u,p=new WeakMap,_=new Set,b=new FinalizationRegistry(z=>_.delete(z)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(z,P){return m?new OffscreenCanvas(z,P):Ds("canvas")}function S(z,P,ee){let we=1,me=ot(z);if((me.width>ee||me.height>ee)&&(we=ee/Math.max(me.width,me.height)),we<1)if(typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&z instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&z instanceof ImageBitmap||typeof VideoFrame<"u"&&z instanceof VideoFrame){let Te=Math.floor(we*me.width),Pe=Math.floor(we*me.height);u===void 0&&(u=y(Te,Pe));let he=P?y(Te,Pe):u;return he.width=Te,he.height=Pe,he.getContext("2d").drawImage(z,0,0,Te,Pe),at("WebGLRenderer: Texture has been resized from ("+me.width+"x"+me.height+") to ("+Te+"x"+Pe+")."),he}else return"data"in z&&at("WebGLRenderer: Image in DataTexture is too big ("+me.width+"x"+me.height+")."),z;return z}function M(z){return z.generateMipmaps}function w(z){n.generateMipmap(z)}function x(z){return z.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:z.isWebGL3DRenderTarget?n.TEXTURE_3D:z.isWebGLArrayRenderTarget||z.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(z,P,ee,we,me,Te=!1){if(z!==null){if(n[z]!==void 0)return n[z];at("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+z+"'")}let Pe;we&&(Pe=e.get("EXT_texture_norm16"),Pe||at("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let he=P;if(P===n.RED&&(ee===n.FLOAT&&(he=n.R32F),ee===n.HALF_FLOAT&&(he=n.R16F),ee===n.UNSIGNED_BYTE&&(he=n.R8),ee===n.UNSIGNED_SHORT&&Pe&&(he=Pe.R16_EXT),ee===n.SHORT&&Pe&&(he=Pe.R16_SNORM_EXT)),P===n.RED_INTEGER&&(ee===n.UNSIGNED_BYTE&&(he=n.R8UI),ee===n.UNSIGNED_SHORT&&(he=n.R16UI),ee===n.UNSIGNED_INT&&(he=n.R32UI),ee===n.BYTE&&(he=n.R8I),ee===n.SHORT&&(he=n.R16I),ee===n.INT&&(he=n.R32I)),P===n.RG&&(ee===n.FLOAT&&(he=n.RG32F),ee===n.HALF_FLOAT&&(he=n.RG16F),ee===n.UNSIGNED_BYTE&&(he=n.RG8),ee===n.UNSIGNED_SHORT&&Pe&&(he=Pe.RG16_EXT),ee===n.SHORT&&Pe&&(he=Pe.RG16_SNORM_EXT)),P===n.RG_INTEGER&&(ee===n.UNSIGNED_BYTE&&(he=n.RG8UI),ee===n.UNSIGNED_SHORT&&(he=n.RG16UI),ee===n.UNSIGNED_INT&&(he=n.RG32UI),ee===n.BYTE&&(he=n.RG8I),ee===n.SHORT&&(he=n.RG16I),ee===n.INT&&(he=n.RG32I)),P===n.RGB_INTEGER&&(ee===n.UNSIGNED_BYTE&&(he=n.RGB8UI),ee===n.UNSIGNED_SHORT&&(he=n.RGB16UI),ee===n.UNSIGNED_INT&&(he=n.RGB32UI),ee===n.BYTE&&(he=n.RGB8I),ee===n.SHORT&&(he=n.RGB16I),ee===n.INT&&(he=n.RGB32I)),P===n.RGBA_INTEGER&&(ee===n.UNSIGNED_BYTE&&(he=n.RGBA8UI),ee===n.UNSIGNED_SHORT&&(he=n.RGBA16UI),ee===n.UNSIGNED_INT&&(he=n.RGBA32UI),ee===n.BYTE&&(he=n.RGBA8I),ee===n.SHORT&&(he=n.RGBA16I),ee===n.INT&&(he=n.RGBA32I)),P===n.RGB&&(ee===n.UNSIGNED_SHORT&&Pe&&(he=Pe.RGB16_EXT),ee===n.SHORT&&Pe&&(he=Pe.RGB16_SNORM_EXT),ee===n.UNSIGNED_INT_5_9_9_9_REV&&(he=n.RGB9_E5),ee===n.UNSIGNED_INT_10F_11F_11F_REV&&(he=n.R11F_G11F_B10F)),P===n.RGBA){let de=Te?So:Ct.getTransfer(me);ee===n.FLOAT&&(he=n.RGBA32F),ee===n.HALF_FLOAT&&(he=n.RGBA16F),ee===n.UNSIGNED_BYTE&&(he=de===Ot?n.SRGB8_ALPHA8:n.RGBA8),ee===n.UNSIGNED_SHORT&&Pe&&(he=Pe.RGBA16_EXT),ee===n.SHORT&&Pe&&(he=Pe.RGBA16_SNORM_EXT),ee===n.UNSIGNED_SHORT_4_4_4_4&&(he=n.RGBA4),ee===n.UNSIGNED_SHORT_5_5_5_1&&(he=n.RGB5_A1)}return(he===n.R16F||he===n.R32F||he===n.RG16F||he===n.RG32F||he===n.RGBA16F||he===n.RGBA32F)&&e.get("EXT_color_buffer_float"),he}function d(z,P){let ee;return z?P===null||P===Si||P===ts?ee=n.DEPTH24_STENCIL8:P===hi?ee=n.DEPTH32F_STENCIL8:P===Js&&(ee=n.DEPTH24_STENCIL8,at("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):P===null||P===Si||P===ts?ee=n.DEPTH_COMPONENT24:P===hi?ee=n.DEPTH_COMPONENT32F:P===Js&&(ee=n.DEPTH_COMPONENT16),ee}function g(z,P){return M(z)===!0||z.isFramebufferTexture&&z.minFilter!==bn&&z.minFilter!==Tn?Math.log2(Math.max(P.width,P.height))+1:z.mipmaps.length>0?z.mipmaps.length:z.isCompressedTexture&&Array.isArray(z.image)?P.mipmaps.length:1}function T(z){let P=new WeakRef(z);i.get(z).__ref=P,_.add(P),b.register(z,P,P)}function E(z){let P=i.get(z).__ref;P!==void 0&&(_.delete(P),b.unregister(P))}function A(z){D(z.target)}function R(z){C(z.target)}function D(z){z.removeEventListener("dispose",A),E(z),N(z),z.isVideoTexture&&h.delete(z),z.isHTMLTexture&&f.delete(z)}function C(z){z.removeEventListener("dispose",R),E(z),G(z)}function L(){for(let z of _){let P=z.deref();P!==void 0&&(P.isRenderTarget===!0?C(P):D(P))}_.clear(),f.clear()}function N(z){let P=i.get(z);if(P.__webglInit===void 0)return;let ee=z.source,we=p.get(ee);if(we){let me=we[P.__cacheKey];me.usedTimes--,me.usedTimes===0&&U(z),Object.keys(we).length===0&&p.delete(ee)}i.remove(z)}function U(z){let P=i.get(z);n.deleteTexture(P.__webglTexture);let ee=z.source,we=p.get(ee);delete we[P.__cacheKey],o.memory.textures--}function G(z){let P=i.get(z);P.__depthDisposeCallback&&P.__depthDisposeCallback();let ee=z.depthTexture;if(ee&&ee.renderTarget===z&&D(ee),z.isWebGLCubeRenderTarget)for(let me=0;me<6;me++){if(Array.isArray(P.__webglFramebuffer[me]))for(let Te=0;Te<P.__webglFramebuffer[me].length;Te++)n.deleteFramebuffer(P.__webglFramebuffer[me][Te]);else n.deleteFramebuffer(P.__webglFramebuffer[me]);P.__webglDepthbuffer&&n.deleteRenderbuffer(P.__webglDepthbuffer[me])}else{if(Array.isArray(P.__webglFramebuffer))for(let me=0;me<P.__webglFramebuffer.length;me++)n.deleteFramebuffer(P.__webglFramebuffer[me]);else n.deleteFramebuffer(P.__webglFramebuffer);if(P.__webglDepthbuffer&&n.deleteRenderbuffer(P.__webglDepthbuffer),P.__webglMultisampledFramebuffer&&n.deleteFramebuffer(P.__webglMultisampledFramebuffer),P.__webglColorRenderbuffer)for(let me=0;me<P.__webglColorRenderbuffer.length;me++)P.__webglColorRenderbuffer[me]&&n.deleteRenderbuffer(P.__webglColorRenderbuffer[me]);P.__webglDepthRenderbuffer&&n.deleteRenderbuffer(P.__webglDepthRenderbuffer)}let we=z.textures;for(let me=0,Te=we.length;me<Te;me++){let Pe=i.get(we[me]);Pe.__webglTexture&&(n.deleteTexture(Pe.__webglTexture),o.memory.textures--),i.remove(we[me])}i.remove(z)}let H=0;function re(){H=0}function ce(){return H}function Ie(z){H=z}function ke(){let z=H;return z>=r.maxTextures&&at("WebGLTextures: Trying to use "+(z+1)+" texture units while this GPU supports only "+r.maxTextures),H+=1,z}function le(z){let P=[];return P.push(z.wrapS),P.push(z.wrapT),P.push(z.wrapR||0),P.push(z.magFilter),P.push(z.minFilter),P.push(z.anisotropy),P.push(z.internalFormat),P.push(z.format),P.push(z.type),P.push(z.generateMipmaps),P.push(z.mipmapsAutoUpdate),P.push(z.premultiplyAlpha),P.push(z.flipY),P.push(z.unpackAlignment),P.push(z.colorSpace),P.join()}function W(z,P){let ee=i.get(z);if(z.isVideoTexture&&$t(z),z.isRenderTargetTexture===!1&&z.isExternalTexture!==!0&&z.version>0&&ee.__version!==z.version){let we=z.image;if(we===null)at("WebGLRenderer: Texture marked for update but no image data found.");else if(we.complete===!1)at("WebGLRenderer: Texture marked for update but image is incomplete");else{We(ee,z,P);return}}else z.isExternalTexture&&(ee.__webglTexture=z.sourceTexture?z.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,ee.__webglTexture,n.TEXTURE0+P)}function J(z,P){let ee=i.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&ee.__version!==z.version){We(ee,z,P);return}else z.isExternalTexture&&(ee.__webglTexture=z.sourceTexture?z.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,ee.__webglTexture,n.TEXTURE0+P)}function Z(z,P){let ee=i.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&ee.__version!==z.version){We(ee,z,P);return}t.bindTexture(n.TEXTURE_3D,ee.__webglTexture,n.TEXTURE0+P)}function X(z,P){let ee=i.get(z);if(z.version>0&&ee.__version!==z.version){St(ee,z,P);return}t.bindTexture(n.TEXTURE_CUBE_MAP,ee.__webglTexture,n.TEXTURE0+P)}let oe={[Mr]:n.REPEAT,[Di]:n.CLAMP_TO_EDGE,[br]:n.MIRRORED_REPEAT},_e={[bn]:n.NEAREST,[jf]:n.NEAREST_MIPMAP_NEAREST,[Vo]:n.NEAREST_MIPMAP_LINEAR,[Tn]:n.LINEAR,[Ml]:n.LINEAR_MIPMAP_NEAREST,[ar]:n.LINEAR_MIPMAP_LINEAR},ve={[td]:n.NEVER,[Uh]:n.ALWAYS,[nd]:n.LESS,[Dh]:n.LEQUAL,[id]:n.EQUAL,[Nh]:n.GEQUAL,[rd]:n.GREATER,[sd]:n.NOTEQUAL};function B(z,P){if(P.type===hi&&e.has("OES_texture_float_linear")===!1&&(P.magFilter===Tn||P.magFilter===Ml||P.magFilter===Vo||P.magFilter===ar||P.minFilter===Tn||P.minFilter===Ml||P.minFilter===Vo||P.minFilter===ar)&&at("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(z,n.TEXTURE_WRAP_S,oe[P.wrapS]),n.texParameteri(z,n.TEXTURE_WRAP_T,oe[P.wrapT]),(z===n.TEXTURE_3D||z===n.TEXTURE_2D_ARRAY)&&n.texParameteri(z,n.TEXTURE_WRAP_R,oe[P.wrapR]),n.texParameteri(z,n.TEXTURE_MAG_FILTER,_e[P.magFilter]),n.texParameteri(z,n.TEXTURE_MIN_FILTER,_e[P.minFilter]),P.compareFunction&&(n.texParameteri(z,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(z,n.TEXTURE_COMPARE_FUNC,ve[P.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(P.magFilter===bn||P.minFilter!==Vo&&P.minFilter!==ar||P.type===hi&&e.has("OES_texture_float_linear")===!1)return;if(P.anisotropy>1||i.get(P).__currentAnisotropy){let ee=e.get("EXT_texture_filter_anisotropic");n.texParameterf(z,ee.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(P.anisotropy,r.getMaxAnisotropy())),i.get(P).__currentAnisotropy=P.anisotropy}}}function K(z,P){let ee=!1;z.__webglInit===void 0&&(z.__webglInit=!0,P.addEventListener("dispose",A),T(P));let we=P.source,me=p.get(we);me===void 0&&(me={},p.set(we,me));let Te=le(P);if(Te!==z.__cacheKey){me[Te]===void 0&&(me[Te]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,ee=!0),me[Te].usedTimes++;let Pe=me[z.__cacheKey];Pe!==void 0&&(me[z.__cacheKey].usedTimes--,Pe.usedTimes===0&&U(P)),z.__cacheKey=Te,z.__webglTexture=me[Te].texture}return ee}function fe(z,P,ee){return Math.floor(Math.floor(z/ee)/P)}function ge(z,P,ee,we){let Te=z.updateRanges;if(Te.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,P.width,P.height,ee,we,P.data);else{Te.sort((V,k)=>V.start-k.start);let Pe=0;for(let V=1;V<Te.length;V++){let k=Te[Pe],j=Te[V],ue=k.start+k.count,xe=fe(j.start,P.width,4),Me=fe(k.start,P.width,4);j.start<=ue+1&&xe===Me&&fe(j.start+j.count-1,P.width,4)===xe?k.count=Math.max(k.count,j.start+j.count-k.start):(++Pe,Te[Pe]=j)}Te.length=Pe+1;let he=t.getParameter(n.UNPACK_ROW_LENGTH),de=t.getParameter(n.UNPACK_SKIP_PIXELS),Ae=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,P.width);for(let V=0,k=Te.length;V<k;V++){let j=Te[V],ue=Math.floor(j.start/4),xe=Math.ceil(j.count/4),Me=ue%P.width,Le=Math.floor(ue/P.width),Qe=xe,be=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Me),t.pixelStorei(n.UNPACK_SKIP_ROWS,Le),t.texSubImage2D(n.TEXTURE_2D,0,Me,Le,Qe,be,ee,we,P.data)}z.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,he),t.pixelStorei(n.UNPACK_SKIP_PIXELS,de),t.pixelStorei(n.UNPACK_SKIP_ROWS,Ae)}}function We(z,P,ee){let we=n.TEXTURE_2D;(P.isDataArrayTexture||P.isCompressedArrayTexture)&&(we=n.TEXTURE_2D_ARRAY),P.isData3DTexture&&(we=n.TEXTURE_3D);let me=K(z,P),Te=P.source;t.bindTexture(we,z.__webglTexture,n.TEXTURE0+ee);let Pe=i.get(Te);if(Te.version!==Pe.__version||me===!0){if(t.activeTexture(n.TEXTURE0+ee),(typeof ImageBitmap<"u"&&P.image instanceof ImageBitmap)===!1){let be=Ct.getPrimaries(Ct.workingColorSpace),Ze=P.colorSpace===cr?null:Ct.getPrimaries(P.colorSpace),nt=P.colorSpace===cr||be===Ze?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,P.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt)}t.pixelStorei(n.UNPACK_ALIGNMENT,P.unpackAlignment);let de=S(P.image,!1,r.maxTextureSize);de=et(P,de);let Ae=s.convert(P.format,P.colorSpace),V=s.convert(P.type),k=v(P.internalFormat,Ae,V,P.normalized,P.colorSpace,P.isVideoTexture);B(we,P);let j,ue=P.mipmaps,xe=P.isVideoTexture!==!0,Me=Pe.__version===void 0||me===!0,Le=Te.dataReady,Qe=g(P,de);if(P.isDepthTexture)k=d(P.format===lr,P.type),Me&&(xe?t.texStorage2D(n.TEXTURE_2D,1,k,de.width,de.height):t.texImage2D(n.TEXTURE_2D,0,k,de.width,de.height,0,Ae,V,null));else if(P.isDataTexture)if(ue.length>0){xe&&Me&&t.texStorage2D(n.TEXTURE_2D,Qe,k,ue[0].width,ue[0].height);for(let be=0,Ze=ue.length;be<Ze;be++)j=ue[be],xe?Le&&t.texSubImage2D(n.TEXTURE_2D,be,0,0,j.width,j.height,Ae,V,j.data):t.texImage2D(n.TEXTURE_2D,be,k,j.width,j.height,0,Ae,V,j.data);P.generateMipmaps=!1}else xe?(Me&&t.texStorage2D(n.TEXTURE_2D,Qe,k,de.width,de.height),Le&&ge(P,de,Ae,V)):t.texImage2D(n.TEXTURE_2D,0,k,de.width,de.height,0,Ae,V,de.data);else if(P.isCompressedTexture)if(P.isCompressedArrayTexture){xe&&Me&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Qe,k,ue[0].width,ue[0].height,de.depth);for(let be=0,Ze=ue.length;be<Ze;be++)if(j=ue[be],P.format!==Ti)if(Ae!==null)if(xe){if(Le)if(P.layerUpdates.size>0){let nt=Vh(j.width,j.height,P.format,P.type);for(let Ne of P.layerUpdates){let Bt=j.data.subarray(Ne*nt/j.data.BYTES_PER_ELEMENT,(Ne+1)*nt/j.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,be,0,0,Ne,j.width,j.height,1,Ae,Bt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,be,0,0,0,j.width,j.height,de.depth,Ae,j.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,be,k,j.width,j.height,de.depth,0,j.data,0,0);else at("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else xe?Le&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,be,0,0,0,j.width,j.height,de.depth,Ae,V,j.data):t.texImage3D(n.TEXTURE_2D_ARRAY,be,k,j.width,j.height,de.depth,0,Ae,V,j.data);P.layerUpdates.size>0&&P.clearLayerUpdates()}else{xe&&Me&&t.texStorage2D(n.TEXTURE_2D,Qe,k,ue[0].width,ue[0].height);for(let be=0,Ze=ue.length;be<Ze;be++)j=ue[be],P.format!==Ti?Ae!==null?xe?Le&&t.compressedTexSubImage2D(n.TEXTURE_2D,be,0,0,j.width,j.height,Ae,j.data):t.compressedTexImage2D(n.TEXTURE_2D,be,k,j.width,j.height,0,j.data):at("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):xe?Le&&t.texSubImage2D(n.TEXTURE_2D,be,0,0,j.width,j.height,Ae,V,j.data):t.texImage2D(n.TEXTURE_2D,be,k,j.width,j.height,0,Ae,V,j.data)}else if(P.isDataArrayTexture)if(xe){if(Me&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Qe,k,de.width,de.height,de.depth),Le)if(P.layerUpdates.size>0){let be=Vh(de.width,de.height,P.format,P.type);for(let Ze of P.layerUpdates){let nt=de.data.subarray(Ze*be/de.data.BYTES_PER_ELEMENT,(Ze+1)*be/de.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ze,de.width,de.height,1,Ae,V,nt)}P.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,de.width,de.height,de.depth,Ae,V,de.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,k,de.width,de.height,de.depth,0,Ae,V,de.data);else if(P.isData3DTexture)xe?(Me&&t.texStorage3D(n.TEXTURE_3D,Qe,k,de.width,de.height,de.depth),Le&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,de.width,de.height,de.depth,Ae,V,de.data)):t.texImage3D(n.TEXTURE_3D,0,k,de.width,de.height,de.depth,0,Ae,V,de.data);else if(P.isFramebufferTexture){if(Me)if(xe)t.texStorage2D(n.TEXTURE_2D,Qe,k,de.width,de.height);else{let be=de.width,Ze=de.height;for(let nt=0;nt<Qe;nt++)t.texImage2D(n.TEXTURE_2D,nt,k,be,Ze,0,Ae,V,null),be>>=1,Ze>>=1}}else if(P.isHTMLTexture){if("texElementImage2D"in n){let be=n.canvas;if(be.hasAttribute("layoutsubtree")||be.setAttribute("layoutsubtree","true"),de.parentNode!==be){be.appendChild(de),f.add(P),be.onpaint=Ze=>{let nt=Ze.changedElements;for(let Ne of f)nt.includes(Ne.image)&&(Ne.needsUpdate=!0)},be.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,de);else{let nt=n.RGBA,Ne=n.RGBA,Bt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,nt,Ne,Bt,de)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ue.length>0){if(xe&&Me){let be=ot(ue[0]);t.texStorage2D(n.TEXTURE_2D,Qe,k,be.width,be.height)}for(let be=0,Ze=ue.length;be<Ze;be++)j=ue[be],xe?Le&&t.texSubImage2D(n.TEXTURE_2D,be,0,0,Ae,V,j):t.texImage2D(n.TEXTURE_2D,be,k,Ae,V,j);P.generateMipmaps=!1}else if(xe){if(Me){let be=ot(de);t.texStorage2D(n.TEXTURE_2D,Qe,k,be.width,be.height)}Le&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ae,V,de)}else t.texImage2D(n.TEXTURE_2D,0,k,Ae,V,de);M(P)&&P.mipmapsAutoUpdate===!0&&w(we),Pe.__version=Te.version,P.onUpdate&&P.onUpdate(P)}z.__version=P.version}function St(z,P,ee){if(P.image.length!==6)return;let we=K(z,P),me=P.source;t.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture,n.TEXTURE0+ee);let Te=i.get(me);if(me.version!==Te.__version||we===!0){t.activeTexture(n.TEXTURE0+ee);let Pe=Ct.getPrimaries(Ct.workingColorSpace),he=P.colorSpace===cr?null:Ct.getPrimaries(P.colorSpace),de=P.colorSpace===cr||Pe===he?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,P.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,P.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,de);let Ae=P.isCompressedTexture||P.image[0].isCompressedTexture,V=P.image[0]&&P.image[0].isDataTexture,k=[];for(let Ne=0;Ne<6;Ne++)!Ae&&!V?k[Ne]=S(P.image[Ne],!0,r.maxCubemapSize):k[Ne]=V?P.image[Ne].image:P.image[Ne],k[Ne]=et(P,k[Ne]);let j=k[0],ue=s.convert(P.format,P.colorSpace),xe=s.convert(P.type),Me=v(P.internalFormat,ue,xe,P.normalized,P.colorSpace),Le=P.isVideoTexture!==!0,Qe=Te.__version===void 0||we===!0,be=me.dataReady,Ze=g(P,j);B(n.TEXTURE_CUBE_MAP,P);let nt;if(P.isDepthTexture){if(Me=d(P.format===lr,P.type),Qe)if(Le)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,Me,j.width,j.height);else for(let Ne=0;Ne<6;Ne++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,Me,j.width,j.height,0,ue,xe,null)}else if(Ae){Le&&Qe&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ze,Me,j.width,j.height);for(let Ne=0;Ne<6;Ne++){nt=k[Ne].mipmaps;for(let Bt=0;Bt<nt.length;Bt++){let yn=nt[Bt];P.format!==Ti?ue!==null?Le?be&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,Bt,0,0,yn.width,yn.height,ue,yn.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,Bt,Me,yn.width,yn.height,0,yn.data):at("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Le?be&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,Bt,0,0,yn.width,yn.height,ue,xe,yn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,Bt,Me,yn.width,yn.height,0,ue,xe,yn.data)}}}else{if(nt=P.mipmaps,Le&&Qe){nt.length>0&&Ze++;let Ne=ot(k[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ze,Me,Ne.width,Ne.height)}for(let Ne=0;Ne<6;Ne++)if(V){Le?be&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,0,0,k[Ne].width,k[Ne].height,ue,xe,k[Ne].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,Me,k[Ne].width,k[Ne].height,0,ue,xe,k[Ne].data);for(let Bt=0;Bt<nt.length;Bt++){let ur=nt[Bt].image[Ne].image;Le?be&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,Bt+1,0,0,ur.width,ur.height,ue,xe,ur.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,Bt+1,Me,ur.width,ur.height,0,ue,xe,ur.data)}}else{Le?be&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,0,0,ue,xe,k[Ne]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,Me,ue,xe,k[Ne]);for(let Bt=0;Bt<nt.length;Bt++){let yn=nt[Bt];Le?be&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,Bt+1,0,0,ue,xe,yn.image[Ne]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,Bt+1,Me,ue,xe,yn.image[Ne])}}}M(P)&&P.mipmapsAutoUpdate===!0&&w(n.TEXTURE_CUBE_MAP),Te.__version=me.version,P.onUpdate&&P.onUpdate(P)}z.__version=P.version}function kt(z,P,ee,we,me,Te){let Pe=s.convert(ee.format,ee.colorSpace),he=s.convert(ee.type),de=v(ee.internalFormat,Pe,he,ee.normalized,ee.colorSpace),Ae=i.get(P),V=i.get(ee);if(V.__renderTarget=P,!Ae.__hasExternalTextures){let k=Math.max(1,P.width>>Te),j=Math.max(1,P.height>>Te);me===n.TEXTURE_3D||me===n.TEXTURE_2D_ARRAY?t.texImage3D(me,Te,de,k,j,P.depth,0,Pe,he,null):t.texImage2D(me,Te,de,k,j,0,Pe,he,null)}t.bindFramebuffer(n.FRAMEBUFFER,z),Re(P)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,we,me,V.__webglTexture,0,dt(P)):(me===n.TEXTURE_2D||me>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&me<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,we,me,V.__webglTexture,Te),t.bindFramebuffer(n.FRAMEBUFFER,null)}function st(z,P,ee){if(n.bindRenderbuffer(n.RENDERBUFFER,z),P.depthBuffer){let we=P.depthTexture,me=we&&we.isDepthTexture?we.type:null,Te=d(P.stencilBuffer,me),Pe=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Re(P)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,dt(P),Te,P.width,P.height):ee?n.renderbufferStorageMultisample(n.RENDERBUFFER,dt(P),Te,P.width,P.height):n.renderbufferStorage(n.RENDERBUFFER,Te,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Pe,n.RENDERBUFFER,z)}else{let we=P.textures;for(let me=0;me<we.length;me++){let Te=we[me],Pe=s.convert(Te.format,Te.colorSpace),he=s.convert(Te.type),de=v(Te.internalFormat,Pe,he,Te.normalized,Te.colorSpace);Re(P)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,dt(P),de,P.width,P.height):ee?n.renderbufferStorageMultisample(n.RENDERBUFFER,dt(P),de,P.width,P.height):n.renderbufferStorage(n.RENDERBUFFER,de,P.width,P.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function se(z,P,ee){let we=P.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,z),!(P.depthTexture&&P.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let me=i.get(P.depthTexture);me.__renderTarget=P;let Te=we?P.depthTexture.image[0]:P.depthTexture.image;(!me.__webglTexture||Te.width!==P.width||Te.height!==P.height)&&(Te.width=P.width,Te.height=P.height,P.depthTexture.needsUpdate=!0),we?X(P.depthTexture,0):W(P.depthTexture,0);let Pe=me.__webglTexture,he=dt(P),de=we?n.TEXTURE_CUBE_MAP_POSITIVE_X+ee:n.TEXTURE_2D,Ae=P.depthTexture.format===lr?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(P.depthTexture.format===nr)Re(P)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Ae,de,Pe,0,he):n.framebufferTexture2D(n.FRAMEBUFFER,Ae,de,Pe,0);else if(P.depthTexture.format===lr)Re(P)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Ae,de,Pe,0,he):n.framebufferTexture2D(n.FRAMEBUFFER,Ae,de,Pe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ve(z){let P=i.get(z),ee=z.isWebGLCubeRenderTarget===!0;if(P.__boundDepthTexture!==z.depthTexture){let we=z.depthTexture;if(P.__depthDisposeCallback&&P.__depthDisposeCallback(),we){let me=()=>{delete P.__boundDepthTexture,delete P.__depthDisposeCallback,we.removeEventListener("dispose",me)};we.addEventListener("dispose",me),P.__depthDisposeCallback=me}P.__boundDepthTexture=we}if(z.depthTexture&&!P.__autoAllocateDepthBuffer)if(ee)for(let we=0;we<6;we++)se(P.__webglFramebuffer[we],z,we);else z.texture.mipmaps.length>0?se(P.__webglFramebuffer[0],z,0):se(P.__webglFramebuffer,z,0);else if(ee){P.__webglDepthbuffer=[];for(let we=0;we<6;we++)if(t.bindFramebuffer(n.FRAMEBUFFER,P.__webglFramebuffer[we]),P.__webglDepthbuffer[we]===void 0)P.__webglDepthbuffer[we]=n.createRenderbuffer(),st(P.__webglDepthbuffer[we],z,!1);else{let me=z.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Te=P.__webglDepthbuffer[we];n.bindRenderbuffer(n.RENDERBUFFER,Te),n.framebufferRenderbuffer(n.FRAMEBUFFER,me,n.RENDERBUFFER,Te)}}else if(z.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,P.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,P.__webglFramebuffer),P.__webglDepthbuffer===void 0)P.__webglDepthbuffer=n.createRenderbuffer(),st(P.__webglDepthbuffer,z,!1);else{let me=z.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Te=P.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Te),n.framebufferRenderbuffer(n.FRAMEBUFFER,me,n.RENDERBUFFER,Te)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function He(z,P,ee){let we=i.get(z);P!==void 0&&kt(we.__webglFramebuffer,z,z.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),ee!==void 0&&Ve(z)}function ut(z){let P=z.texture,ee=i.get(z),we=i.get(P);z.addEventListener("dispose",R),T(z);let me=z.textures,Te=z.isWebGLCubeRenderTarget===!0,Pe=me.length>1;if(Pe||(we.__webglTexture===void 0&&(we.__webglTexture=n.createTexture()),we.__version=P.version,o.memory.textures++),Te){ee.__webglFramebuffer=[];for(let he=0;he<6;he++)if(P.mipmaps.length>0){ee.__webglFramebuffer[he]=[];for(let de=0;de<P.mipmaps.length;de++)ee.__webglFramebuffer[he][de]=n.createFramebuffer()}else ee.__webglFramebuffer[he]=n.createFramebuffer()}else{if(P.mipmaps.length>0){ee.__webglFramebuffer=[];for(let he=0;he<P.mipmaps.length;he++)ee.__webglFramebuffer[he]=n.createFramebuffer()}else ee.__webglFramebuffer=n.createFramebuffer();if(Pe)for(let he=0,de=me.length;he<de;he++){let Ae=i.get(me[he]);Ae.__webglTexture===void 0&&(Ae.__webglTexture=n.createTexture(),o.memory.textures++)}if(z.samples>0&&Re(z)===!1){ee.__webglMultisampledFramebuffer=n.createFramebuffer(),ee.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,ee.__webglMultisampledFramebuffer);for(let he=0;he<me.length;he++){let de=me[he];ee.__webglColorRenderbuffer[he]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,ee.__webglColorRenderbuffer[he]);let Ae=s.convert(de.format,de.colorSpace),V=s.convert(de.type),k=v(de.internalFormat,Ae,V,de.normalized,de.colorSpace,z.isXRRenderTarget===!0),j=dt(z);n.renderbufferStorageMultisample(n.RENDERBUFFER,j,k,z.width,z.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+he,n.RENDERBUFFER,ee.__webglColorRenderbuffer[he])}n.bindRenderbuffer(n.RENDERBUFFER,null),z.depthBuffer&&(ee.__webglDepthRenderbuffer=n.createRenderbuffer(),st(ee.__webglDepthRenderbuffer,z,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Te){t.bindTexture(n.TEXTURE_CUBE_MAP,we.__webglTexture),B(n.TEXTURE_CUBE_MAP,P);for(let he=0;he<6;he++)if(P.mipmaps.length>0)for(let de=0;de<P.mipmaps.length;de++)kt(ee.__webglFramebuffer[he][de],z,P,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+he,de);else kt(ee.__webglFramebuffer[he],z,P,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+he,0);M(P)?w(n.TEXTURE_CUBE_MAP):P.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,P.mipmaps.length-1),t.unbindTexture()}else if(Pe){for(let he=0,de=me.length;he<de;he++){let Ae=me[he],V=i.get(Ae),k=n.TEXTURE_2D;(z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(k=z.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(k,V.__webglTexture),B(k,Ae),kt(ee.__webglFramebuffer,z,Ae,n.COLOR_ATTACHMENT0+he,k,0),M(Ae)&&w(k)}t.unbindTexture()}else{let he=n.TEXTURE_2D;if((z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(he=z.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(he,we.__webglTexture),B(he,P),P.mipmaps.length>0)for(let de=0;de<P.mipmaps.length;de++)kt(ee.__webglFramebuffer[de],z,P,n.COLOR_ATTACHMENT0,he,de);else kt(ee.__webglFramebuffer,z,P,n.COLOR_ATTACHMENT0,he,0);M(P)?w(he):P.mipmaps.length>0&&n.texParameteri(he,n.TEXTURE_MAX_LEVEL,P.mipmaps.length-1),t.unbindTexture()}z.depthBuffer&&Ve(z)}function F(z){let P=z.textures;for(let ee=0,we=P.length;ee<we;ee++){let me=P[ee];if(M(me)&&me.mipmapsAutoUpdate===!0){let Te=x(z),Pe=i.get(me).__webglTexture;t.bindTexture(Te,Pe),w(Te),t.unbindTexture()}}}let jt=[];function vt(z){if(z.samples>0){if(Re(z)===!1){let P=z.textures,ee=z.width,we=z.height,me=n.COLOR_BUFFER_BIT,Te=z.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Pe=i.get(z),he=P.length>1;if(he)for(let Ae=0;Ae<P.length;Ae++)t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ae,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ae,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),z.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let Ae=0;Ae<P.length;Ae++){if(z.resolveDepthBuffer&&(z.depthBuffer&&(me|=n.DEPTH_BUFFER_BIT),z.stencilBuffer&&z.resolveStencilBuffer&&(me|=n.STENCIL_BUFFER_BIT)),he){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Pe.__webglColorRenderbuffer[Ae]);let V=i.get(P[Ae]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,V,0)}n.blitFramebuffer(0,0,ee,we,0,0,ee,we,me,n.NEAREST),l===!0&&(jt.length=0,jt.push(n.COLOR_ATTACHMENT0+Ae),z.depthBuffer&&z.storeMultisampledDepthBuffer===!1&&jt.push(Te),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,jt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),he)for(let Ae=0;Ae<P.length;Ae++){t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ae,n.RENDERBUFFER,Pe.__webglColorRenderbuffer[Ae]);let V=i.get(P[Ae]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ae,n.TEXTURE_2D,V,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer)}else if(z.depthBuffer&&z.storeMultisampledDepthBuffer===!1&&l){let P=z.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[P])}}}function dt(z){return Math.min(r.maxSamples,z.samples)}function Re(z){let P=i.get(z);return z.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&P.__useRenderToTexture!==!1}function $t(z){let P=o.render.frame;h.get(z)!==P&&(h.set(z,P),z.update())}function et(z,P){let ee=z.colorSpace,we=z.format,me=z.type;return z.isCompressedTexture===!0||z.isVideoTexture===!0||ee!==bo&&ee!==cr&&(Ct.getTransfer(ee)===Ot?(we!==Ti||me!==Yn)&&at("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ct("WebGLTextures: Unsupported texture color space:",ee)),P}function ot(z){return typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement?(c.width=z.naturalWidth||z.width,c.height=z.naturalHeight||z.height):typeof VideoFrame<"u"&&z instanceof VideoFrame?(c.width=z.displayWidth,c.height=z.displayHeight):(c.width=z.width,c.height=z.height),c}this.allocateTextureUnit=ke,this.resetTextureUnits=re,this.getTextureUnits=ce,this.setTextureUnits=Ie,this.setTexture2D=W,this.setTexture2DArray=J,this.setTexture3D=Z,this.setTextureCube=X,this.rebindTextures=He,this.setupRenderTarget=ut,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=vt,this.setupDepthRenderbuffer=Ve,this.setupFrameBufferTexture=kt,this.useMultisampledRTT=Re,this.dispose=L}function sv(n,e){function t(i,r=cr){let s,o=Ct.getTransfer(r);if(i===Yn)return n.UNSIGNED_BYTE;if(i===Sl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===wl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Rh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Ph)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Eh)return n.BYTE;if(i===Ch)return n.SHORT;if(i===Js)return n.UNSIGNED_SHORT;if(i===bl)return n.INT;if(i===Si)return n.UNSIGNED_INT;if(i===hi)return n.FLOAT;if(i===wi)return n.HALF_FLOAT;if(i===Ih)return n.ALPHA;if(i===Lh)return n.RGB;if(i===Ti)return n.RGBA;if(i===nr)return n.DEPTH_COMPONENT;if(i===lr)return n.DEPTH_STENCIL;if(i===Ks)return n.RED;if(i===Tl)return n.RED_INTEGER;if(i===Ir)return n.RG;if(i===Al)return n.RG_INTEGER;if(i===El)return n.RGBA_INTEGER;if(i===Ho||i===Wo||i===Xo||i===Yo)if(o===Ot)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Ho)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Wo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Xo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Yo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Ho)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Wo)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Xo)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Yo)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Cl||i===Rl||i===Pl||i===Il)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Cl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Rl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Pl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Il)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ll||i===Dl||i===Nl||i===Ul||i===Fl||i===qo||i===zl)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Ll||i===Dl)return o===Ot?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Nl)return o===Ot?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===Ul)return s.COMPRESSED_R11_EAC;if(i===Fl)return s.COMPRESSED_SIGNED_R11_EAC;if(i===qo)return s.COMPRESSED_RG11_EAC;if(i===zl)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===kl||i===Ol||i===Bl||i===Gl||i===Vl||i===Hl||i===Wl||i===Xl||i===Yl||i===ql||i===Zl||i===Jl||i===Kl||i===jl)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===kl)return o===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ol)return o===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Bl)return o===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Gl)return o===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Vl)return o===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Hl)return o===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Wl)return o===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Xl)return o===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Yl)return o===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ql)return o===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Zl)return o===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Jl)return o===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Kl)return o===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===jl)return o===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===$l||i===Ql||i===ec)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===$l)return o===Ot?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ql)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ec)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===tc||i===nc||i===Zo||i===ic)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===tc)return s.COMPRESSED_RED_RGTC1_EXT;if(i===nc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Zo)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ic)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ts?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var ov=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,av=`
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

}`,nu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Lo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new dn({vertexShader:ov,fragmentShader:av,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Nt(new Vn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},iu=class extends Ni{constructor(e,t){super();let i=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,u=null,p=null,_=null,b=typeof XRWebGLBinding<"u",m=new nu,y={},S=t.getContextAttributes(),M=null,w=null,x=[],v=[],d=new xt,g=null,T=null,E=new Mn;E.viewport=new Jt;let A=new Mn;A.viewport=new Jt;let R=[E,A],D=new xl,C=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(le){let W=x[le];return W===void 0&&(W=new Fs,x[le]=W),W.getTargetRaySpace()},this.getControllerGrip=function(le){let W=x[le];return W===void 0&&(W=new Fs,x[le]=W),W.getGripSpace()},this.getHand=function(le){let W=x[le];return W===void 0&&(W=new Fs,x[le]=W),W.getHandSpace()};function N(le){let W=v.indexOf(le.inputSource);if(W===-1)return;let J=x[W];J!==void 0&&(J.update(le.inputSource,le.frame,c||o),J.dispatchEvent({type:le.type,data:le.inputSource}))}function U(){r.removeEventListener("select",N),r.removeEventListener("selectstart",N),r.removeEventListener("selectend",N),r.removeEventListener("squeeze",N),r.removeEventListener("squeezestart",N),r.removeEventListener("squeezeend",N),r.removeEventListener("end",U),r.removeEventListener("inputsourceschange",G);for(let le=0;le<x.length;le++){let W=v[le];W!==null&&(v[le]=null,x[le].disconnect(W))}C=null,L=null,m.reset();for(let le in y)delete y[le];if(e.setRenderTarget(M),p=null,u=null,f=null,r=null,w=null,ke.stop(),i.isPresenting=!1,e.setPixelRatio(g),e.setSize(d.width,d.height,!1),T!==null){let le=T.camera;le.fov=T.fov,le.zoom=T.zoom,le.updateProjectionMatrix(),T=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(le){s=le,i.isPresenting===!0&&at("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(le){a=le,i.isPresenting===!0&&at("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(le){c=le},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return f===null&&b&&(f=new XRWebGLBinding(r,t)),f},this.getFrame=function(){return _},this.getSession=function(){return r},this.setSession=async function(le){if(r=le,r!==null){if(M=e.getRenderTarget(),r.addEventListener("select",N),r.addEventListener("selectstart",N),r.addEventListener("selectend",N),r.addEventListener("squeeze",N),r.addEventListener("squeezestart",N),r.addEventListener("squeezeend",N),r.addEventListener("end",U),r.addEventListener("inputsourceschange",G),S.xrCompatible!==!0&&await t.makeXRCompatible(),g=e.getPixelRatio(),e.getSize(d),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let J=null,Z=null,X=null;S.depth&&(X=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,J=S.stencil?lr:nr,Z=S.stencil?ts:Si);let oe={colorFormat:t.RGBA8,depthFormat:X,scaleFactor:s};f=this.getBinding(),u=f.createProjectionLayer(oe),r.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),w=new Gn(u.textureWidth,u.textureHeight,{format:Ti,type:Yn,depthTexture:new sr(u.textureWidth,u.textureHeight,Z,void 0,void 0,void 0,void 0,void 0,void 0,J),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let J={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,J),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),w=new Gn(p.framebufferWidth,p.framebufferHeight,{format:Ti,type:Yn,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),ke.setContext(r),ke.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function G(le){for(let W=0;W<le.removed.length;W++){let J=le.removed[W],Z=v.indexOf(J);Z>=0&&(v[Z]=null,x[Z].disconnect(J))}for(let W=0;W<le.added.length;W++){let J=le.added[W],Z=v.indexOf(J);if(Z===-1){for(let oe=0;oe<x.length;oe++)if(oe>=v.length){v.push(J),Z=oe;break}else if(v[oe]===null){v[oe]=J,Z=oe;break}if(Z===-1)break}let X=x[Z];X&&X.connect(J)}}function H(le,W){W===null?le.matrixWorld.copy(le.matrix):le.matrixWorld.multiplyMatrices(W.matrixWorld,le.matrix),le.matrixWorldInverse.copy(le.matrixWorld).invert()}this.updateCamera=function(le){if(r===null)return;let W=le.near,J=le.far;m.texture!==null&&(m.depthNear>0&&(W=m.depthNear),m.depthFar>0&&(J=m.depthFar)),D.near=A.near=E.near=W,D.far=A.far=E.far=J,(C!==D.near||L!==D.far)&&(r.updateRenderState({depthNear:D.near,depthFar:D.far}),C=D.near,L=D.far),D.layers.mask=le.layers.mask|6,E.layers.mask=D.layers.mask&-5,A.layers.mask=D.layers.mask&-3;let Z=le.parent,X=D.cameras;H(D,Z);for(let oe=0;oe<X.length;oe++)H(X[oe],Z);D.projectionMatrix.copy(E.projectionMatrix),D.projectionMatrixInverse.copy(E.projectionMatrixInverse),T===null&&le.isPerspectiveCamera&&(T={camera:le,fov:le.fov,zoom:le.zoom}),re(le,D,Z)};function re(le,W,J){J===null?le.matrix.copy(W.matrixWorld):(le.matrix.copy(J.matrixWorld),le.matrix.invert(),le.matrix.multiply(W.matrixWorld)),le.matrix.decompose(le.position,le.quaternion,le.scale),le.updateMatrixWorld(!0),le.projectionMatrix.copy(W.projectionMatrix),le.projectionMatrixInverse.copy(W.projectionMatrixInverse),le.isPerspectiveCamera&&(le.fov=$a*2*Math.atan(1/le.projectionMatrix.elements[5]),le.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(le){l=le,u!==null&&(u.fixedFoveation=le),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=le)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(le){return y[le]};let ce=null;function Ie(le,W){if(h=W.getViewerPose(c||o),_=W,h!==null){let J=h.views;p!==null&&(e.setRenderTargetFramebuffer(w,p.framebuffer),e.setRenderTarget(w));let Z=!1;J.length!==D.cameras.length&&(D.cameras.length=0,Z=!0);for(let ve=0;ve<J.length;ve++){let B=J[ve],K=null;if(p!==null)K=p.getViewport(B);else{let ge=f.getViewSubImage(u,B);K=ge.viewport,ve===0&&(e.setRenderTargetTextures(w,ge.colorTexture,ge.depthStencilTexture),e.setRenderTarget(w))}let fe=R[ve];fe===void 0&&(fe=new Mn,fe.layers.enable(ve),fe.viewport=new Jt,R[ve]=fe),fe.matrix.fromArray(B.transform.matrix),fe.matrix.decompose(fe.position,fe.quaternion,fe.scale),fe.projectionMatrix.fromArray(B.projectionMatrix),fe.projectionMatrixInverse.copy(fe.projectionMatrix).invert(),fe.viewport.set(K.x,K.y,K.width,K.height),ve===0&&(D.matrix.copy(fe.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Z===!0&&D.cameras.push(fe)}let X=r.enabledFeatures;if(X&&X.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&b){f=i.getBinding();let ve=f.getDepthInformation(J[0]);ve&&ve.isValid&&ve.texture&&m.init(ve,r.renderState)}if(X&&X.includes("camera-access")&&b){e.state.unbindTexture(),f=i.getBinding();for(let ve=0;ve<J.length;ve++){let B=J[ve].camera;if(B){let K=y[B];K||(K=new Lo,y[B]=K);let fe=f.getCameraImage(B);K.sourceTexture=fe}}}}for(let J=0;J<x.length;J++){let Z=v[J],X=x[J];Z!==null&&X!==void 0&&X.update(Z,W,c||o)}ce&&ce(le,W),W.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:W}),_=null}let ke=new zd;ke.setAnimationLoop(Ie),this.setAnimationLoop=function(le){ce=le},this.dispose=function(){}}},lv=new Ht,qd=new ht;qd.set(-1,0,0,0,1,0,0,0,1);function cv(n,e){function t(m,y){m.matrixAutoUpdate===!0&&m.updateMatrix(),y.value.copy(m.matrix)}function i(m,y){y.color.getRGB(m.fogColor.value,Oh(n)),y.isFog?(m.fogNear.value=y.near,m.fogFar.value=y.far):y.isFogExp2&&(m.fogDensity.value=y.density)}function r(m,y,S,M,w){y.isNodeMaterial?y.uniformsNeedUpdate=!1:y.isMeshBasicMaterial?s(m,y):y.isMeshLambertMaterial?(s(m,y),y.envMap&&(m.envMapIntensity.value=y.envMapIntensity)):y.isMeshToonMaterial?(s(m,y),f(m,y)):y.isMeshPhongMaterial?(s(m,y),h(m,y),y.envMap&&(m.envMapIntensity.value=y.envMapIntensity)):y.isMeshStandardMaterial?(s(m,y),u(m,y),y.isMeshPhysicalMaterial&&p(m,y,w)):y.isMeshMatcapMaterial?(s(m,y),_(m,y)):y.isMeshDepthMaterial?s(m,y):y.isMeshDistanceMaterial?(s(m,y),b(m,y)):y.isMeshNormalMaterial?s(m,y):y.isLineBasicMaterial?(o(m,y),y.isLineDashedMaterial&&a(m,y)):y.isPointsMaterial?l(m,y,S,M):y.isSpriteMaterial?c(m,y):y.isShadowMaterial?(m.color.value.copy(y.color),m.opacity.value=y.opacity):y.isShaderMaterial&&(y.uniformsNeedUpdate=!1)}function s(m,y){m.opacity.value=y.opacity,y.color&&m.diffuse.value.copy(y.color),y.emissive&&m.emissive.value.copy(y.emissive).multiplyScalar(y.emissiveIntensity),y.map&&(m.map.value=y.map,t(y.map,m.mapTransform)),y.alphaMap&&(m.alphaMap.value=y.alphaMap,t(y.alphaMap,m.alphaMapTransform)),y.bumpMap&&(m.bumpMap.value=y.bumpMap,t(y.bumpMap,m.bumpMapTransform),m.bumpScale.value=y.bumpScale,y.side===An&&(m.bumpScale.value*=-1)),y.normalMap&&(m.normalMap.value=y.normalMap,t(y.normalMap,m.normalMapTransform),m.normalScale.value.copy(y.normalScale),y.side===An&&m.normalScale.value.negate()),y.displacementMap&&(m.displacementMap.value=y.displacementMap,t(y.displacementMap,m.displacementMapTransform),m.displacementScale.value=y.displacementScale,m.displacementBias.value=y.displacementBias),y.emissiveMap&&(m.emissiveMap.value=y.emissiveMap,t(y.emissiveMap,m.emissiveMapTransform)),y.specularMap&&(m.specularMap.value=y.specularMap,t(y.specularMap,m.specularMapTransform)),y.alphaTest>0&&(m.alphaTest.value=y.alphaTest);let S=e.get(y),M=S.envMap,w=S.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(lv.makeRotationFromEuler(w)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(qd),m.reflectivity.value=y.reflectivity,m.ior.value=y.ior,m.refractionRatio.value=y.refractionRatio),y.lightMap&&(m.lightMap.value=y.lightMap,m.lightMapIntensity.value=y.lightMapIntensity,t(y.lightMap,m.lightMapTransform)),y.aoMap&&(m.aoMap.value=y.aoMap,m.aoMapIntensity.value=y.aoMapIntensity,t(y.aoMap,m.aoMapTransform))}function o(m,y){m.diffuse.value.copy(y.color),m.opacity.value=y.opacity,y.map&&(m.map.value=y.map,t(y.map,m.mapTransform))}function a(m,y){m.dashSize.value=y.dashSize,m.totalSize.value=y.dashSize+y.gapSize,m.scale.value=y.scale}function l(m,y,S,M){m.diffuse.value.copy(y.color),m.opacity.value=y.opacity,m.size.value=y.size*S,m.scale.value=M*.5,y.map&&(m.map.value=y.map,t(y.map,m.uvTransform)),y.alphaMap&&(m.alphaMap.value=y.alphaMap,t(y.alphaMap,m.alphaMapTransform)),y.alphaTest>0&&(m.alphaTest.value=y.alphaTest)}function c(m,y){m.diffuse.value.copy(y.color),m.opacity.value=y.opacity,m.rotation.value=y.rotation,y.map&&(m.map.value=y.map,t(y.map,m.mapTransform)),y.alphaMap&&(m.alphaMap.value=y.alphaMap,t(y.alphaMap,m.alphaMapTransform)),y.alphaTest>0&&(m.alphaTest.value=y.alphaTest)}function h(m,y){m.specular.value.copy(y.specular),m.shininess.value=Math.max(y.shininess,1e-4)}function f(m,y){y.gradientMap&&(m.gradientMap.value=y.gradientMap)}function u(m,y){m.metalness.value=y.metalness,y.metalnessMap&&(m.metalnessMap.value=y.metalnessMap,t(y.metalnessMap,m.metalnessMapTransform)),m.roughness.value=y.roughness,y.roughnessMap&&(m.roughnessMap.value=y.roughnessMap,t(y.roughnessMap,m.roughnessMapTransform)),y.envMap&&(m.envMapIntensity.value=y.envMapIntensity)}function p(m,y,S){m.ior.value=y.ior,y.diffuseRoughness>0&&(m.diffuseRoughness.value=y.diffuseRoughness,y.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=y.diffuseRoughnessMap,t(y.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),y.sheen>0&&(m.sheenColor.value.copy(y.sheenColor).multiplyScalar(y.sheen),m.sheenRoughness.value=y.sheenRoughness,y.sheenColorMap&&(m.sheenColorMap.value=y.sheenColorMap,t(y.sheenColorMap,m.sheenColorMapTransform)),y.sheenRoughnessMap&&(m.sheenRoughnessMap.value=y.sheenRoughnessMap,t(y.sheenRoughnessMap,m.sheenRoughnessMapTransform))),y.clearcoat>0&&(m.clearcoat.value=y.clearcoat,m.clearcoatRoughness.value=y.clearcoatRoughness,y.clearcoatMap&&(m.clearcoatMap.value=y.clearcoatMap,t(y.clearcoatMap,m.clearcoatMapTransform)),y.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=y.clearcoatRoughnessMap,t(y.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),y.clearcoatNormalMap&&(m.clearcoatNormalMap.value=y.clearcoatNormalMap,t(y.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(y.clearcoatNormalScale),y.side===An&&m.clearcoatNormalScale.value.negate())),y.dispersion>0&&(m.dispersion.value=y.dispersion),y.retroreflectivity>0&&(m.retroreflectivity.value=y.retroreflectivity),y.iridescence>0&&(m.iridescence.value=y.iridescence,m.iridescenceIOR.value=y.iridescenceIOR,m.iridescenceThicknessMinimum.value=y.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=y.iridescenceThicknessMaximum,y.iridescenceMap&&(m.iridescenceMap.value=y.iridescenceMap,t(y.iridescenceMap,m.iridescenceMapTransform)),y.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=y.iridescenceThicknessMap,t(y.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),y.transmission>0&&(m.transmission.value=y.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),y.transmissionMap&&(m.transmissionMap.value=y.transmissionMap,t(y.transmissionMap,m.transmissionMapTransform)),m.thickness.value=y.thickness,y.thicknessMap&&(m.thicknessMap.value=y.thicknessMap,t(y.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=y.attenuationDistance,m.attenuationColor.value.copy(y.attenuationColor)),y.anisotropy>0&&(m.anisotropyVector.value.set(y.anisotropy*Math.cos(y.anisotropyRotation),y.anisotropy*Math.sin(y.anisotropyRotation)),y.anisotropyMap&&(m.anisotropyMap.value=y.anisotropyMap,t(y.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=y.specularIntensity,m.specularColor.value.copy(y.specularColor),y.specularColorMap&&(m.specularColorMap.value=y.specularColorMap,t(y.specularColorMap,m.specularColorMapTransform)),y.specularIntensityMap&&(m.specularIntensityMap.value=y.specularIntensityMap,t(y.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,y){y.matcap&&(m.matcap.value=y.matcap)}function b(m,y){let S=e.get(y).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function hv(n,e,t,i){let r={},s={};function o(S,M){let w=M.program;i.uniformBlockBinding(S,w,r[S.id])}function a(S,M){let w=r[S.id];w===void 0&&(_(S),w=l(S),r[S.id]=w,S.addEventListener("dispose",m));let x=M.program;i.updateUBOMapping(S,x);let v=e.render.frame;s[S.id]!==v&&(c(S),s[S.id]=v)}function l(S){let M=n.createBuffer(),w=S.__size,x=S.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,w,x),n.bindBuffer(n.UNIFORM_BUFFER,null),M}function c(S){let M=r[S.id],w=S.uniforms,x=S.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let v=0,d=w.length;v<d;v++){let g=w[v];if(Array.isArray(g))for(let T=0,E=g.length;T<E;T++)h(g[T],v,T,x);else h(g,v,0,x)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(S,M,w,x){if(u(S,M,w,x)===!0){let v=S.__offset,d=S.value;if(Array.isArray(d)){let g=0;for(let T=0;T<d.length;T++){let E=d[T],A=b(E,!0);f(E,S.__data,g),g+=A.storage/Float32Array.BYTES_PER_ELEMENT}}else f(d,S.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,v,S.__data)}}function f(S,M,w){typeof S=="number"||typeof S=="boolean"?M[w]=S:S.isMatrix3?(M[w]=S.elements[0],M[w+1]=S.elements[1],M[w+2]=S.elements[2],M[w+3]=0,M[w+4]=S.elements[3],M[w+5]=S.elements[4],M[w+6]=S.elements[5],M[w+7]=0,M[w+8]=S.elements[6],M[w+9]=S.elements[7],M[w+10]=S.elements[8],M[w+11]=0):ArrayBuffer.isView(S)?M.set(S.subarray(0,M.length-w),w):S.toArray(M,w)}function u(S,M,w,x){let v=S.value,d=M+"_"+w;if(Array.isArray(v)){x[d]===void 0&&(x[d]=[]);let g=x[d],T=!1;for(let E=0;E<v.length;E++)p(v[E],g,E)===!0&&(T=!0);return T}return p(v,x,d)}function p(S,M,w){if(M[w]===void 0)return typeof S=="number"||typeof S=="boolean"?M[w]=S:ArrayBuffer.isView(S)?M[w]=S.slice():M[w]=S.clone(),!0;{let x=M[w];if(typeof S=="number"||typeof S=="boolean"){if(x!==S)return M[w]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(x.equals(S)===!1)return x.copy(S),!0}}return!1}function _(S){let M=S.uniforms,w=0,x=16;for(let d=0,g=M.length;d<g;d++){let T=Array.isArray(M[d])?M[d]:[M[d]];for(let E=0,A=T.length;E<A;E++){let R=T[E],D=Array.isArray(R.value)?R.value:[R.value],C=Array.isArray(M[d])||Array.isArray(R.value),L=w;for(let U=0,G=D.length;U<G;U++){let H=D[U],re=b(H,C),ce=w%x,Ie=ce%re.boundary,ke=ce+Ie;w+=Ie,ke!==0&&x-ke<re.storage&&(w+=x-ke),U===0&&(L=w),w+=re.storage}let N=R.type==="int"?Int32Array:R.type==="uint"?Uint32Array:Float32Array;R.__data=new N((w-L)/Float32Array.BYTES_PER_ELEMENT),R.__offset=L}}let v=w%x;return v>0&&(w+=x-v),S.__size=w,S.__cache={},this}function b(S,M){let w={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(w.boundary=4,w.storage=4):S.isVector2?(w.boundary=8,w.storage=8):S.isVector3||S.isColor?(w.boundary=16,w.storage=12):S.isVector4?(w.boundary=16,w.storage=16):S.isMatrix3?(w.boundary=16,w.storage=48):S.isMatrix4?(w.boundary=16,w.storage=64):S.isTexture?at("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(w.boundary=16,w.storage=S.byteLength):at("WebGLRenderer: Unsupported uniform value type.",S),M===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function m(S){let M=S.target;M.removeEventListener("dispose",m),n.deleteBuffer(r[M.id]),delete r[M.id],delete s[M.id]}function y(){for(let S in r)n.deleteBuffer(r[S]);r={},s={}}return{bind:o,update:a,dispose:y}}var uv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Gi=null;function fv(){return Gi===null&&(Gi=new qr(uv,16,16,Ir,wi),Gi.name="DFG_LUT",Gi.minFilter=Tn,Gi.magFilter=Tn,Gi.wrapS=Di,Gi.wrapT=Di,Gi.generateMipmaps=!1,Gi.needsUpdate=!0),Gi}var ac=class{constructor(e={}){let{canvas:t=ad(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:p=Yn}=e;this.isWebGLRenderer=!0;let _;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=i.getContextAttributes().alpha}else _=o;let b=p,m=new Set([El,Al,Tl]),y=new Set([Yn,Si,Js,ts,Sl,wl]),S=new Uint32Array(4),M=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[]},x=null,v=null,d=[],g=[],T=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Bi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,A=!1,R=null,D=null,C=null,L=null;this._outputColorSpace=tn;let N=0,U=0,G=null,H=-1,re=null,ce=new Jt,Ie=new Jt,ke=null,le=new rt(0),W=0,J=t.width,Z=t.height,X=1,oe=null,_e=null,ve=new Jt(0,0,J,Z),B=new Jt(0,0,J,Z),K=!1,fe=new Sr,ge=new nl,We=!1,St=!1,kt=new Ht,st=new $,se=new Jt,Ve={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},He=!1;function ut(){return G===null?X:1}let F=i;function jt(I,Y){return t.getContext(I,Y)}let vt,dt,Re,$t,et,ot,z,P,ee,we,me,Te,Pe,he,de,Ae,V,k,j,ue,xe,Me,Le;try{let I={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Ze,!1),t.addEventListener("webglcontextrestored",nt,!1),t.addEventListener("webglcontextcreationerror",Ne,!1),F===null){let Y="webgl2";if(F=jt(Y,I),F===null)throw jt(Y)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Qe()}catch(I){throw t.removeEventListener("webglcontextlost",Ze,!1),t.removeEventListener("webglcontextrestored",nt,!1),t.removeEventListener("webglcontextcreationerror",Ne,!1),ct("WebGLRenderer: "+I.message),I}function Qe(){vt=new Sx(F),vt.init(),xe=new sv(F,vt),dt=new fx(F,vt,e,xe),Re=new iv(F,vt),dt.reversedDepthBuffer&&u&&Re.buffers.depth.setReversed(!0),D=F.createFramebuffer(),C=F.createFramebuffer(),L=F.createFramebuffer(),$t=new Ax(F),et=new Hy,ot=new rv(F,vt,Re,et,dt,xe,$t),z=new bx(E),P=new C0(F),Me=new hx(F,P),ee=new wx(F,P,$t,Me),we=new Cx(F,ee,P,Me,$t),k=new Ex(F,dt,ot),de=new dx(et),me=new Vy(E,z,vt,dt,Me,de),Te=new cv(E,et),Pe=new Xy,he=new jy(vt),V=new cx(E,z,Re,we,_,l),Ae=new nv(E,we,dt),Le=new hv(F,$t,dt,Re),j=new ux(F,vt,$t),ue=new Tx(F,vt,$t),$t.programs=me.programs,E.capabilities=dt,E.extensions=vt,E.properties=et,E.renderLists=Pe,E.shadowMap=Ae,E.state=Re,E.info=$t}b!==Yn&&(T=new Px(b,t.width,t.height,a,r,s));let be=new iu(E,F);this.xr=be,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let I=vt.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=vt.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(I){I!==void 0&&(X=I,this.setSize(J,Z,!1))},this.getSize=function(I){return I.set(J,Z)},this.setSize=function(I,Y,ae=!0){if(be.isPresenting){at("WebGLRenderer: Can't change size while VR device is presenting.");return}J=I,Z=Y,t.width=Math.floor(I*X),t.height=Math.floor(Y*X),ae===!0&&(t.style.width=I+"px",t.style.height=Y+"px"),T!==null&&T.setSize(t.width,t.height),this.setViewport(0,0,I,Y)},this.getDrawingBufferSize=function(I){return I.set(J*X,Z*X).floor()},this.setDrawingBufferSize=function(I,Y,ae){J=I,Z=Y,X=ae,t.width=Math.floor(I*ae),t.height=Math.floor(Y*ae),this.setViewport(0,0,I,Y)},this.setEffects=function(I){if(b===Yn){ct("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(I){for(let Y=0;Y<I.length;Y++)if(I[Y].isOutputPass===!0){at("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(I||[])},this.getCurrentViewport=function(I){return I.copy(ce)},this.getViewport=function(I){return I.copy(ve)},this.setViewport=function(I,Y,ae,ne){I.isVector4?ve.set(I.x,I.y,I.z,I.w):ve.set(I,Y,ae,ne),Re.viewport(ce.copy(ve).multiplyScalar(ut()).round())},this.getScissor=function(I){return I.copy(B)},this.setScissor=function(I,Y,ae,ne){I.isVector4?B.set(I.x,I.y,I.z,I.w):B.set(I,Y,ae,ne),Re.scissor(Ie.copy(B).multiplyScalar(ut()).round())},this.getScissorTest=function(){return K},this.setScissorTest=function(I){Re.setScissorTest(K=I)},this.setOpaqueSort=function(I){oe=I},this.setTransparentSort=function(I){_e=I},this.getClearColor=function(I){return I.copy(V.getClearColor())},this.setClearColor=function(){V.setClearColor(...arguments)},this.getClearAlpha=function(){return V.getClearAlpha()},this.setClearAlpha=function(){V.setClearAlpha(...arguments)},this.clear=function(I=!0,Y=!0,ae=!0){let ne=0;if(I){let ie=!1;if(G!==null){let Ue=G.texture.format;ie=m.has(Ue)}if(ie){let Ue=G.texture.type,Xe=y.has(Ue),De=V.getClearColor(),Be=V.getClearAlpha(),je=De.r,pt=De.g,At=De.b;Xe?(S[0]=je,S[1]=pt,S[2]=At,S[3]=Be,F.clearBufferuiv(F.COLOR,0,S)):(M[0]=je,M[1]=pt,M[2]=At,M[3]=Be,F.clearBufferiv(F.COLOR,0,M))}else ne|=F.COLOR_BUFFER_BIT}Y&&(ne|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ae&&(ne|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ne!==0&&F.clear(ne)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(I){I.setRenderer(this),R=I},this.dispose=function(){t.removeEventListener("webglcontextlost",Ze,!1),t.removeEventListener("webglcontextrestored",nt,!1),t.removeEventListener("webglcontextcreationerror",Ne,!1),V.dispose(),Pe.dispose(),he.dispose(),ot.dispose(),et.dispose(),z.dispose(),we.dispose(),ee.dispose(),Me.dispose(),Le.dispose(),me.dispose(),be.dispose(),be.removeEventListener("sessionstart",Eu),be.removeEventListener("sessionend",Cu),Or.stop()};function Ze(I){I.preventDefault(),zh("WebGLRenderer: Context Lost."),A=!0}function nt(){zh("WebGLRenderer: Context Restored."),A=!1;let I=$t.autoReset,Y=Ae.enabled,ae=Ae.autoUpdate,ne=Ae.needsUpdate,ie=Ae.type;Qe(),$t.autoReset=I,Ae.enabled=Y,Ae.autoUpdate=ae,Ae.needsUpdate=ne,Ae.type=ie}function Ne(I){ct("WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function Bt(I){let Y=I.target;Y.removeEventListener("dispose",Bt),yn(Y)}function yn(I){ur(I),et.remove(I)}function ur(I){let Y=et.get(I).programs;Y!==void 0&&(Y.forEach(function(ae){me.releaseProgram(ae)}),I.isShaderMaterial&&me.releaseShaderCache(I))}this.renderBufferDirect=function(I,Y,ae,ne,ie,Ue){Y===null&&(Y=Ve);let Xe=ie.isMesh&&ie.matrixWorld.determinantAffine()<0,De=Pm(I,Y,ae,ne,ie);Re.setMaterial(ne,Xe);let Be=ae.index,je=1;if(ne.wireframe===!0){if(Be=ee.getWireframeAttribute(ae),Be===void 0)return;je=2}let pt=ae.drawRange,At=ae.attributes.position,Ye=pt.start*je,Et=(pt.start+pt.count)*je;Ue!==null&&(Ye=Math.max(Ye,Ue.start*je),Et=Math.min(Et,(Ue.start+Ue.count)*je)),Be!==null?(Ye=Math.max(Ye,0),Et=Math.min(Et,Be.count)):At!=null&&(Ye=Math.max(Ye,0),Et=Math.min(Et,At.count));let an=Et-Ye;if(an<0||an===1/0)return;Me.setup(ie,ne,De,ae,Be);let Xt,Wt=j;if(Be!==null&&(Xt=P.get(Be),Wt=ue,Wt.setIndex(Xt)),ie.isMesh)ne.wireframe===!0?(Re.setLineWidth(ne.wireframeLinewidth*ut()),Wt.setMode(F.LINES)):Wt.setMode(F.TRIANGLES);else if(ie.isLine){let Pn=ne.linewidth;Pn===void 0&&(Pn=1),Re.setLineWidth(Pn*ut()),ie.isLineSegments?Wt.setMode(F.LINES):ie.isLineLoop?Wt.setMode(F.LINE_LOOP):Wt.setMode(F.LINE_STRIP)}else ie.isPoints?Wt.setMode(F.POINTS):ie.isSprite&&Wt.setMode(F.TRIANGLES);if(ie.isBatchedMesh)if(vt.get("WEBGL_multi_draw"))Wt.renderMultiDraw(ie._multiDrawStarts,ie._multiDrawCounts,ie._multiDrawCount);else{let Pn=ie._multiDrawStarts,qe=ie._multiDrawCounts,kn=ie._multiDrawCount,Ft=Be?P.get(Be).bytesPerElement:1,Br=et.get(ne).currentProgram.getUniforms();for(let In=0;In<kn;In++)Br.setValue(F,"_gl_DrawID",In),Wt.render(Pn[In]/Ft,qe[In])}else if(ie.isInstancedMesh)Wt.renderInstances(Ye,an,ie.count);else if(ae.isInstancedBufferGeometry){let Pn=ae._maxInstanceCount!==void 0?ae._maxInstanceCount:1/0,qe=Math.min(ae.instanceCount,Pn);Wt.renderInstances(Ye,an,qe)}else Wt.render(Ye,an)};function Au(I,Y,ae,ne){R!==null&&I.isNodeMaterial&&R.setObject(ne,I),We===!0&&de.setState(I,ae,!1),I.transparent===!0&&I.side===rn&&I.forceSinglePass===!1?(I.side=An,I.needsUpdate=!0,fo(I,Y,ne),I.side=Pr,I.needsUpdate=!0,fo(I,Y,ne),I.side=rn):fo(I,Y,ne)}this.compile=function(I,Y,ae=null){ae===null&&(ae=I),R!==null&&R.renderStart(I,Y,ae),v=he.get(ae),v.init(Y),g.push(v),ae.traverseVisible(function(ie){ie.isLight&&ie.layers.test(Y.layers)&&(v.pushLight(ie),ie.castShadow&&v.pushShadow(ie))}),I!==ae&&I.traverseVisible(function(ie){ie.isLight&&ie.layers.test(Y.layers)&&(v.pushLight(ie),ie.castShadow&&v.pushShadow(ie))}),v.setupLights(),R!==null&&R.updateLights(v.state.lightsArray),St=this.localClippingEnabled,We=de.init(this.clippingPlanes,St),We===!0&&de.setGlobalState(this.clippingPlanes,Y),R!==null&&Ae.render(v.state.shadowsArray,ae,Y);let ne=new Set;return I.traverse(function(ie){if(!(ie.isMesh||ie.isPoints||ie.isLine||ie.isSprite))return;let Ue=ie.material;if(Ue)if(Array.isArray(Ue))for(let Xe=0;Xe<Ue.length;Xe++){let De=Ue[Xe];Au(De,ae,Y,ie),ne.add(De)}else Au(Ue,ae,Y,ie),ne.add(Ue)}),v=g.pop(),R!==null&&R.renderEnd(),ne},this.compileAsync=function(I,Y,ae=null){let ne=this.compile(I,Y,ae);return new Promise(ie=>{function Ue(){if(ne.forEach(function(Xe){let Be=et.get(Xe).currentProgram;(Be===void 0||Be.isReady())&&ne.delete(Xe)}),ne.size===0){ie(I);return}setTimeout(Ue,10)}vt.get("KHR_parallel_shader_compile")!==null?Ue():setTimeout(Ue,10)})};let Pc=null;function Cm(I){Pc&&Pc(I)}function Eu(){Or.stop()}function Cu(){Or.start()}let Or=new zd;Or.setAnimationLoop(Cm),typeof self<"u"&&Or.setContext(self),this.setAnimationLoop=function(I){Pc=I,be.setAnimationLoop(I),I===null?Or.stop():Or.start()},be.addEventListener("sessionstart",Eu),be.addEventListener("sessionend",Cu),this.render=function(I,Y){if(Y!==void 0&&Y.isCamera!==!0){ct("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;R!==null&&R.renderStart(I,Y);let ae=be.enabled===!0&&be.isPresenting===!0,ne=T!==null&&(G===null||ae)&&T.begin(E,G);if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),be.enabled===!0&&be.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(be.cameraAutoUpdate===!0&&be.updateCamera(Y),Y=be.getCamera()),I.isScene===!0&&I.onBeforeRender(E,I,Y,G),v=he.get(I,g.length),v.init(Y),v.state.textureUnits=ot.getTextureUnits(),g.push(v),kt.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),Y.isArrayCamera?ge.setFromArrayCamera(Y):fe.setFromProjectionMatrix(kt,li,Y.reversedDepth),St=this.localClippingEnabled,We=de.init(this.clippingPlanes,St),x=Pe.get(I,d.length),x.init(),d.push(x),this.info.render.frame++,be.enabled===!0&&be.isPresenting===!0){let Xe=E.xr.getDepthSensingMesh();Xe!==null&&Ic(Xe,Y,-1/0,E.sortObjects)}Ic(I,Y,0,E.sortObjects),x.finish(),R!==null&&R.updateLights(v.state.lightsArray),E.sortObjects===!0&&x.sort(oe,_e),He=be.enabled===!1||be.isPresenting===!1||be.hasDepthSensing()===!1,He&&V.addToRenderList(x,I),this.info.autoReset===!0&&this.info.reset(),We===!0&&de.beginShadows();let ie=v.state.shadowsArray;if(Ae.render(ie,I,Y),We===!0&&de.endShadows(),(ne&&T.hasRenderPass())===!1){let Xe=x.opaque,De=x.transmissive;if(v.setupLights(),Y.isArrayCamera){let Be=Y.cameras;if(De.length>0)for(let je=0,pt=Be.length;je<pt;je++){let At=Be[je];Pu(Xe,De,I,At)}He&&V.render(I);for(let je=0,pt=Be.length;je<pt;je++){let At=Be[je];Ru(x,I,At,At.viewport)}}else De.length>0&&Pu(Xe,De,I,Y),He&&V.render(I),Ru(x,I,Y)}G!==null&&U===0&&(ot.updateMultisampleRenderTarget(G),ot.updateRenderTargetMipmap(G)),ne&&T.end(E),I.isScene===!0&&I.onAfterRender(E,I,Y),Me.resetDefaultState(),H=-1,re=null,g.pop(),g.length>0?(v=g[g.length-1],ot.setTextureUnits(v.state.textureUnits),We===!0&&de.setGlobalState(E.clippingPlanes,v.state.camera)):v=null,d.pop(),d.length>0?x=d[d.length-1]:x=null,R!==null&&R.renderEnd()};function Ic(I,Y,ae,ne){if(I.visible===!1)return;if(I.layers.test(Y.layers)){if(I.isGroup)ae=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(Y);else if(I.isLight)v.pushLight(I),I.castShadow&&v.pushShadow(I);else if(I.isSprite){let Xe=Y.isArrayCamera?ge:fe;if(!I.frustumCulled||I.intersectsFrustum(Xe)){ne&&se.setFromMatrixPosition(I.matrixWorld).applyMatrix4(kt);let De=we.update(I),Be=I.material;Be.visible&&x.push(I,De,Be,ae,se.z,null,Y)}}else if(I.isMesh||I.isLine||I.isPoints){let Xe=Y.isArrayCamera?ge:fe;if(!I.frustumCulled||I.intersectsFrustum(Xe)){let De=we.update(I),Be=I.material;if(ne&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),se.copy(I.boundingSphere.center)):(De.boundingSphere===null&&De.computeBoundingSphere(),se.copy(De.boundingSphere.center)),se.applyMatrix4(I.matrixWorld).applyMatrix4(kt)),Array.isArray(Be)){let je=De.groups;for(let pt=0,At=je.length;pt<At;pt++){let Ye=je[pt],Et=Be[Ye.materialIndex];Et&&Et.visible&&x.push(I,De,Et,ae,se.z,Ye,Y)}}else Be.visible&&x.push(I,De,Be,ae,se.z,null,Y)}}}let Ue=I.children;for(let Xe=0,De=Ue.length;Xe<De;Xe++)Ic(Ue[Xe],Y,ae,ne)}function Ru(I,Y,ae,ne){let{opaque:ie,transmissive:Ue,transparent:Xe}=I;v.setupLightsView(ae),We===!0&&de.setGlobalState(E.clippingPlanes,ae),ne&&Re.viewport(ce.copy(ne)),ie.length>0&&da(ie,Y,ae),Ue.length>0&&da(Ue,Y,ae),Xe.length>0&&da(Xe,Y,ae),Re.buffers.depth.setTest(!0),Re.buffers.depth.setMask(!0),Re.buffers.color.setMask(!0),Re.setPolygonOffset(!1)}function Pu(I,Y,ae,ne){if((ae.isScene===!0?ae.overrideMaterial:null)!==null)return;if(v.state.transmissionRenderTarget[ne.id]===void 0){let Ye=vt.has("EXT_color_buffer_half_float")||vt.has("EXT_color_buffer_float");v.state.transmissionRenderTarget[ne.id]=new Gn(1,1,{generateMipmaps:!0,type:Ye?wi:Yn,minFilter:ar,samples:Math.max(4,dt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ct.workingColorSpace})}let Ue=v.state.transmissionRenderTarget[ne.id],Xe=ne.viewport||ce;Ue.setSize(Xe.z*E.transmissionResolutionScale,Xe.w*E.transmissionResolutionScale);let De=E.getRenderTarget(),Be=E.getActiveCubeFace(),je=E.getActiveMipmapLevel();E.setRenderTarget(Ue),E.getClearColor(le),W=E.getClearAlpha(),W<1&&E.setClearColor(16777215,.5),E.clear(),He&&V.render(ae);let pt=E.toneMapping;E.toneMapping=Bi;let At=ne.viewport;if(ne.viewport!==void 0&&(ne.viewport=void 0),v.setupLightsView(ne),We===!0&&de.setGlobalState(E.clippingPlanes,ne),da(I,ae,ne),ot.updateMultisampleRenderTarget(Ue),ot.updateRenderTargetMipmap(Ue),vt.has("WEBGL_multisampled_render_to_texture")===!1){let Ye=!1;for(let Et=0,an=Y.length;Et<an;Et++){let Xt=Y[Et],{object:Wt,geometry:Pn,material:qe,group:kn}=Xt;if(qe.side===rn&&Wt.layers.test(ne.layers)){let Ft=qe.side;qe.side=An,qe.needsUpdate=!0,Iu(Wt,ae,ne,Pn,qe,kn),qe.side=Ft,qe.needsUpdate=!0,Ye=!0}}Ye===!0&&(ot.updateMultisampleRenderTarget(Ue),ot.updateRenderTargetMipmap(Ue))}E.setRenderTarget(De,Be,je),E.setClearColor(le,W),At!==void 0&&(ne.viewport=At),E.toneMapping=pt}function da(I,Y,ae){let ne=Y.isScene===!0?Y.overrideMaterial:null;for(let ie=0,Ue=I.length;ie<Ue;ie++){let Xe=I[ie],{object:De,geometry:Be,group:je}=Xe,pt=Xe.material;pt.allowOverride===!0&&ne!==null&&(pt=ne),De.layers.test(ae.layers)&&Iu(De,Y,ae,Be,pt,je)}}function Iu(I,Y,ae,ne,ie,Ue){R!==null&&ie.isNodeMaterial&&R.setObject(I,ie),I.onBeforeRender(E,Y,ae,ne,ie,Ue),I.modelViewMatrix.multiplyMatrices(ae.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),ie.onBeforeRender(E,Y,ae,ne,I,Ue),ie.transparent===!0&&ie.side===rn&&ie.forceSinglePass===!1?(ie.side=An,ie.needsUpdate=!0,E.renderBufferDirect(ae,Y,ne,ie,I,Ue),ie.side=Pr,ie.needsUpdate=!0,E.renderBufferDirect(ae,Y,ne,ie,I,Ue),ie.side=rn):E.renderBufferDirect(ae,Y,ne,ie,I,Ue),I.onAfterRender(E,Y,ae,ne,ie,Ue)}function Lu(I){let Y=0;for(let ae of I)ae.texture!==null&&Y++;return Y}function fo(I,Y,ae){Y.isScene!==!0&&(Y=Ve);let ne=et.get(I),ie=v.state.lights,Ue=v.state.shadowsArray,Xe=ie.state.version,De=me.getParameters(I,ie.state,Ue,Y,ae,v.state.lightProbeGridArray),Be=me.getProgramCacheKey(De),je=ne.programs;ne.environment=I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial?Y.environment:null,ne.fog=Y.fog;let pt=I.isMeshStandardMaterial||I.isMeshLambertMaterial&&!I.envMap||I.isMeshPhongMaterial&&!I.envMap;ne.envMap=z.get(I.envMap||ne.environment,pt),ne.envMapRotation=ne.environment!==null&&I.envMap===null?Y.environmentRotation:I.envMapRotation,je===void 0&&(I.addEventListener("dispose",Bt),je=new Map,ne.programs=je,ne.programVariants=new Map);let At=je.get(Be);if(At!==void 0){if(ne.currentProgram===At&&ne.lightsStateVersion===Xe)return Nu(I,De),At}else De.uniforms=me.getUniforms(I),R!==null&&I.isNodeMaterial&&R.build(I,ae,De),I.onBeforeCompile(De,E),At=me.acquireProgram(De,Be),je.set(Be,At),ne.uniforms=De.uniforms;let Ye=ne.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(Ye.clippingPlanes=de.uniform),Nu(I,De),ne.needsLights=Lm(I),ne.lightsStateVersion=Xe,ne.needsLights&&(Ye.ambientLightColor.value=ie.state.ambient,Ye.lightProbe.value=ie.state.probe,Ye.sunLights.value=ie.state.sun,Ye.sunLightShadows.value=ie.state.sunShadow,Ye.directionalLights.value=ie.state.directional,Ye.directionalLightShadows.value=ie.state.directionalShadow,Ye.spotLights.value=ie.state.spot,Ye.spotLightShadows.value=ie.state.spotShadow,Ye.rectAreaLights.value=ie.state.rectArea,Ye.ltc_1.value=ie.state.rectAreaLTC1,Ye.ltc_2.value=ie.state.rectAreaLTC2,Ye.pointLights.value=ie.state.point,Ye.pointLightShadows.value=ie.state.pointShadow,Ye.hemisphereLights.value=ie.state.hemi,Ye.sunShadowMatrix.value=ie.state.sunShadowMatrix,Ye.sunShadowCascade.value=ie.state.sunShadowCascade,Ye.directionalShadowMatrix.value=ie.state.directionalShadowMatrix,Ye.spotLightMatrix.value=ie.state.spotLightMatrix,Ye.spotLightMap.value=ie.state.spotLightMap,Ye.pointShadowMatrix.value=ie.state.pointShadowMatrix),ne.numLightProbeGrids=Lu(v.state.lightProbeGridArray),ne.currentProgram=At,ne.uniformsList=null,At}function Rm(I,Y,ae,ne,ie){let Ue=et.get(I),Xe=Ue.currentProgram.id+","+ne+","+ie,De=Ue.programVariants.get(Xe);return De===void 0?(De=fo(I,Y,ae),Ue.programVariants.set(Xe,De)):(Ue.currentProgram=De,Ue.uniformsList=null,Ue.outputColorSpace=ne,Ue.toneMapping=ie),De}function Du(I){if(I.uniformsList===null){let Y=I.currentProgram.getUniforms();I.uniformsList=js.seqWithValue(Y.seq,I.uniforms)}return I.uniformsList}function Nu(I,Y){let ae=et.get(I);ae.outputColorSpace=Y.outputColorSpace,ae.batching=Y.batching,ae.batchingColor=Y.batchingColor,ae.instancing=Y.instancing,ae.instancingColor=Y.instancingColor,ae.instancingMorph=Y.instancingMorph,ae.skinning=Y.skinning,ae.morphTargets=Y.morphTargets,ae.morphNormals=Y.morphNormals,ae.morphColors=Y.morphColors,ae.morphTargetsCount=Y.morphTargetsCount,ae.numClippingPlanes=Y.numClippingPlanes,ae.numIntersection=Y.numClipIntersection,ae.vertexAlphas=Y.vertexAlphas,ae.vertexTangents=Y.vertexTangents,ae.toneMapping=Y.toneMapping}function Pm(I,Y,ae,ne,ie){Y.isScene!==!0&&(Y=Ve),ot.resetTextureUnits();let Ue=Y.fog,Xe=ne.isMeshStandardMaterial||ne.isMeshLambertMaterial||ne.isMeshPhongMaterial?Y.environment:null,De=G===null?E.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:Ct.workingColorSpace,Be=ne.isMeshStandardMaterial||ne.isMeshLambertMaterial&&!ne.envMap||ne.isMeshPhongMaterial&&!ne.envMap,je=z.get(ne.envMap||Xe,Be),pt=ne.vertexColors===!0&&!!ae.attributes.color&&ae.attributes.color.itemSize===4,At=!!ae.attributes.tangent&&(!!ne.normalMap||ne.anisotropy>0),Ye=!!ae.morphAttributes.position,Et=!!ae.morphAttributes.normal,an=!!ae.morphAttributes.color,Xt=Bi;ne.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(Xt=E.toneMapping);let Wt=ae.morphAttributes.position||ae.morphAttributes.normal||ae.morphAttributes.color,Pn=Wt!==void 0?Wt.length:0,qe=et.get(ne),kn=v.state.lights;if(We===!0&&(St===!0||I!==re)){let Kt=I===re&&ne.id===H;de.setState(ne,I,Kt)}let Ft=!1,Br=!1;ne.version===qe.__version?qe.needsLights&&qe.lightsStateVersion!==kn.state.version||ie.isBatchedMesh&&qe.batching===!1||!ie.isBatchedMesh&&qe.batching===!0||ie.isBatchedMesh&&qe.batchingColor===!0&&ie._colorsTexture===null||ie.isBatchedMesh&&qe.batchingColor===!1&&ie._colorsTexture!==null||ie.isInstancedMesh&&qe.instancing===!1||!ie.isInstancedMesh&&qe.instancing===!0||ie.isSkinnedMesh&&qe.skinning===!1||!ie.isSkinnedMesh&&qe.skinning===!0||ie.isInstancedMesh&&qe.instancingColor===!0&&ie.instanceColor===null||ie.isInstancedMesh&&qe.instancingColor===!1&&ie.instanceColor!==null||ie.isInstancedMesh&&qe.instancingMorph===!0&&ie.morphTexture===null||ie.isInstancedMesh&&qe.instancingMorph===!1&&ie.morphTexture!==null||qe.envMap!==je||ne.fog===!0&&qe.fog!==Ue||qe.numClippingPlanes!==void 0&&(qe.numClippingPlanes!==de.numPlanes||qe.numIntersection!==de.numIntersection)||qe.vertexAlphas!==pt||qe.vertexTangents!==At||qe.morphTargets!==Ye||qe.morphNormals!==Et||qe.morphColors!==an||qe.morphTargetsCount!==Pn||qe.numLightProbeGrids!==Lu(v.state.lightProbeGridArray)?Ft=!0:(qe.outputColorSpace!==De||qe.toneMapping!==Xt)&&(Br=!0):(Ft=!0,qe.__version=ne.version);let In=qe.currentProgram;(Ft===!0||Br===!0)&&(In=Br===!0?Rm(ne,Y,ie,De,Xt):fo(ne,Y,ie),R&&ne.isNodeMaterial&&R.onUpdateProgram(ne,In,qe));let pa=!1,fr=!1,Gr=!1,Dt=In.getUniforms(),wn=qe.uniforms;if(Re.useProgram(In.program)&&(pa=!0,fr=!0,Gr=!0),ne.id!==H&&(H=ne.id,fr=!0),pa||re!==I){Re.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),Dt.setValue(F,"projectionMatrix",I.projectionMatrix),Dt.setValue(F,"viewMatrix",I.matrixWorldInverse);let vn=Dt.map.cameraPosition;vn!==void 0&&vn.setValue(F,st.setFromMatrixPosition(I.matrixWorld)),dt.logarithmicDepthBuffer&&Dt.setValue(F,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(ne.isMeshPhongMaterial||ne.isMeshToonMaterial||ne.isMeshLambertMaterial||ne.isMeshBasicMaterial||ne.isMeshStandardMaterial||ne.isShaderMaterial)&&Dt.setValue(F,"isOrthographic",I.isOrthographicCamera===!0),re!==I&&(re=I,fr=!0,Gr=!0)}if(qe.needsLights&&(kn.state.sunShadowMap.length>0&&Dt.setValue(F,"sunShadowMap",kn.state.sunShadowMap,ot),kn.state.directionalShadowMap.length>0&&Dt.setValue(F,"directionalShadowMap",kn.state.directionalShadowMap,ot),kn.state.spotShadowMap.length>0&&Dt.setValue(F,"spotShadowMap",kn.state.spotShadowMap,ot),kn.state.pointShadowMap.length>0&&Dt.setValue(F,"pointShadowMap",kn.state.pointShadowMap,ot)),ie.isSkinnedMesh){Dt.setOptional(F,ie,"bindMatrix"),Dt.setOptional(F,ie,"bindMatrixInverse");let Kt=ie.skeleton;Kt&&(Kt.boneTexture===null&&Kt.computeBoneTexture(),Dt.setValue(F,"boneTexture",Kt.boneTexture,ot))}ie.isBatchedMesh&&(Dt.setOptional(F,ie,"batchingTexture"),Dt.setValue(F,"batchingTexture",ie._matricesTexture,ot),Dt.setOptional(F,ie,"batchingIdTexture"),Dt.setValue(F,"batchingIdTexture",ie._indirectTexture,ot),Dt.setOptional(F,ie,"batchingColorTexture"),ie._colorsTexture!==null&&Dt.setValue(F,"batchingColorTexture",ie._colorsTexture,ot));let xi=ae.morphAttributes;if((xi.position!==void 0||xi.normal!==void 0||xi.color!==void 0)&&k.update(ie,ae,In),(fr||qe.receiveShadow!==ie.receiveShadow)&&(qe.receiveShadow=ie.receiveShadow,Dt.setValue(F,"receiveShadow",ie.receiveShadow)),(ne.isMeshStandardMaterial||ne.isMeshLambertMaterial||ne.isMeshPhongMaterial)&&ne.envMap===null&&Y.environment!==null&&(wn.envMapIntensity.value=Y.environmentIntensity),wn.dfgLUT!==void 0&&(wn.dfgLUT.value=fv()),fr){if(Dt.setValue(F,"toneMappingExposure",E.toneMappingExposure),qe.needsLights&&Im(wn,Gr),Ue&&ne.fog===!0&&Te.refreshFogUniforms(wn,Ue),Te.refreshMaterialUniforms(wn,ne,X,Z,v.state.transmissionRenderTarget[I.id]),qe.needsLights&&qe.numLightProbeGrids>0){let Kt=w,vn=0;for(let Zi of v.state.lightProbeGridArray)Zi.texture!==null&&(Kt.textures[vn]=Zi.texture,Kt.min[vn]=Zi.boundingBox.min,Kt.max[vn]=Zi.boundingBox.max,Kt.resolution[vn]=Zi.resolution,vn++);for(let Zi in Kt)Kt[Zi].length=vn;wn.probesSH.value=Kt.textures,wn.probesMin.value=Kt.min,wn.probesMax.value=Kt.max,wn.probesResolution.value=Kt.resolution}js.upload(F,Du(qe),wn,ot)}if(ne.isShaderMaterial&&ne.uniformsNeedUpdate===!0&&(js.upload(F,Du(qe),wn,ot),ne.uniformsNeedUpdate=!1),ne.isSpriteMaterial&&Dt.setValue(F,"center",ie.center),Dt.setValue(F,"modelViewMatrix",ie.modelViewMatrix),Dt.setValue(F,"normalMatrix",ie.normalMatrix),Dt.setValue(F,"modelMatrix",ie.matrixWorld),ne.uniformsGroups!==void 0){let Kt=ne.uniformsGroups;for(let vn=0,Zi=Kt.length;vn<Zi;vn++){let Fu=Kt[vn];Le.update(Fu,In),Le.bind(Fu,In)}}return In}function Im(I,Y){I.ambientLightColor.needsUpdate=Y,I.lightProbe.needsUpdate=Y,I.sunLights.needsUpdate=Y,I.sunLightShadows.needsUpdate=Y,I.directionalLights.needsUpdate=Y,I.directionalLightShadows.needsUpdate=Y,I.pointLights.needsUpdate=Y,I.pointLightShadows.needsUpdate=Y,I.spotLights.needsUpdate=Y,I.spotLightShadows.needsUpdate=Y,I.rectAreaLights.needsUpdate=Y,I.hemisphereLights.needsUpdate=Y}function Lm(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return N},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(I,Y,ae){let ne=et.get(I);ne.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,ne.__autoAllocateDepthBuffer===!1&&(ne.__useRenderToTexture=!1),et.get(I.texture).__webglTexture=Y,et.get(I.depthTexture).__webglTexture=ne.__autoAllocateDepthBuffer?void 0:ae,ne.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,Y){let ae=et.get(I);ae.__webglFramebuffer=Y,ae.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(I,Y=0,ae=0){G=I,N=Y,U=ae;let ne=null,ie=!1,Ue=!1;if(I){let De=et.get(I);if(De.__useDefaultFramebuffer!==void 0){Re.bindFramebuffer(F.FRAMEBUFFER,De.__webglFramebuffer),ce.copy(I.viewport),Ie.copy(I.scissor),ke=I.scissorTest,Re.viewport(ce),Re.scissor(Ie),Re.setScissorTest(ke),H=-1;return}else if(De.__webglFramebuffer===void 0)ot.setupRenderTarget(I);else if(De.__hasExternalTextures)ot.rebindTextures(I,et.get(I.texture).__webglTexture,et.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let pt=I.depthTexture;if(De.__boundDepthTexture!==pt){if(pt!==null&&et.has(pt)&&(I.width!==pt.image.width||I.height!==pt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ot.setupDepthRenderbuffer(I)}}let Be=I.texture;(Be.isData3DTexture||Be.isDataArrayTexture||Be.isCompressedArrayTexture)&&(Ue=!0);let je=et.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(je[Y])?ne=je[Y][ae]:ne=je[Y],ie=!0):I.samples>0&&ot.useMultisampledRTT(I)===!1?ne=et.get(I).__webglMultisampledFramebuffer:Array.isArray(je)?ne=je[ae]:ne=je,ce.copy(I.viewport),Ie.copy(I.scissor),ke=I.scissorTest}else ce.copy(ve).multiplyScalar(X).floor(),Ie.copy(B).multiplyScalar(X).floor(),ke=K;if(ae!==0&&(ne=D),Re.bindFramebuffer(F.FRAMEBUFFER,ne)&&Re.drawBuffers(I,ne),Re.viewport(ce),Re.scissor(Ie),Re.setScissorTest(ke),ie){let De=et.get(I.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+Y,De.__webglTexture,ae)}else if(Ue){let De=Y;for(let Be=0;Be<I.textures.length;Be++){let je=et.get(I.textures[Be]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Be,je.__webglTexture,ae,De)}}else if(I!==null&&ae!==0){let De=et.get(I.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,De.__webglTexture,ae)}H=-1};function Uu(I){let Y=et.get(I);return(Y.__readFormat!==I.format||Y.__readType!==I.type)&&(Y.__readFormat=I.format,Y.__readType=I.type,Y.__formatReadable=dt.textureFormatReadable(I.format),Y.__typeReadable=dt.textureTypeReadable(I.type)),Y}this.readRenderTargetPixels=function(I,Y,ae,ne,ie,Ue,Xe,De=0){if(!(I&&I.isWebGLRenderTarget)){ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Be=et.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Xe!==void 0&&(Be=Be[Xe],Array.isArray(Be)&&(Be=Be[0])),Be){Re.bindFramebuffer(F.FRAMEBUFFER,Be);try{let je=I.textures[De],pt=je.format,At=je.type;I.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+De);let Ye=Uu(je);if(Ye.__formatReadable===!1){ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ye.__typeReadable===!1){ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=I.width-ne&&ae>=0&&ae<=I.height-ie&&F.readPixels(Y,ae,ne,ie,xe.convert(pt),xe.convert(At),Ue)}finally{let je=G!==null?et.get(G).__webglFramebuffer:null;Re.bindFramebuffer(F.FRAMEBUFFER,je)}}},this.readRenderTargetPixelsAsync=async function(I,Y,ae,ne,ie,Ue,Xe,De=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Be=et.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Xe!==void 0&&(Be=Be[Xe],Array.isArray(Be)&&(Be=Be[0])),Be)if(Y>=0&&Y<=I.width-ne&&ae>=0&&ae<=I.height-ie){Re.bindFramebuffer(F.FRAMEBUFFER,Be);let je=I.textures[De],pt=je.format,At=je.type;I.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+De);let Ye=Uu(je);if(Ye.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ye.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Et=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Et),F.bufferData(F.PIXEL_PACK_BUFFER,Ue.byteLength,F.STREAM_READ),F.readPixels(Y,ae,ne,ie,xe.convert(pt),xe.convert(At),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);let an=G!==null?et.get(G).__webglFramebuffer:null;Re.bindFramebuffer(F.FRAMEBUFFER,an);let Xt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await cd(F,Xt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Et),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,Ue),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(Et),F.deleteSync(Xt),Ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,Y=null,ae=0){let ne=Math.pow(2,-ae),ie=Math.floor(I.image.width*ne),Ue=Math.floor(I.image.height*ne),Xe=Y!==null?Y.x:0,De=Y!==null?Y.y:0;ot.setTexture2D(I,0),F.copyTexSubImage2D(F.TEXTURE_2D,ae,0,0,Xe,De,ie,Ue),Re.unbindTexture()},this.copyTextureToTexture=function(I,Y,ae=null,ne=null,ie=0,Ue=0){let Xe,De,Be,je,pt,At,Ye,Et,an,Xt=I.isCompressedTexture?I.mipmaps[Ue]:I.image;if(ae!==null)Xe=ae.max.x-ae.min.x,De=ae.max.y-ae.min.y,Be=ae.isBox3?ae.max.z-ae.min.z:1,je=ae.min.x,pt=ae.min.y,At=ae.isBox3?ae.min.z:0;else{let Dt=Math.pow(2,-ie);Xe=Math.floor(Xt.width*Dt),De=Math.floor(Xt.height*Dt),I.isDataArrayTexture?Be=Xt.depth:I.isData3DTexture?Be=Math.floor(Xt.depth*Dt):Be=1,je=0,pt=0,At=0}ne!==null?(Ye=ne.x,Et=ne.y,an=ne.z):(Ye=0,Et=0,an=0);let Wt=xe.convert(Y.format),Pn=xe.convert(Y.type),qe;Y.isData3DTexture?(ot.setTexture3D(Y,0),qe=F.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(ot.setTexture2DArray(Y,0),qe=F.TEXTURE_2D_ARRAY):(ot.setTexture2D(Y,0),qe=F.TEXTURE_2D),Re.activeTexture(F.TEXTURE0),Re.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,Y.flipY),Re.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),Re.pixelStorei(F.UNPACK_ALIGNMENT,Y.unpackAlignment);let kn=Re.getParameter(F.UNPACK_ROW_LENGTH),Ft=Re.getParameter(F.UNPACK_IMAGE_HEIGHT),Br=Re.getParameter(F.UNPACK_SKIP_PIXELS),In=Re.getParameter(F.UNPACK_SKIP_ROWS),pa=Re.getParameter(F.UNPACK_SKIP_IMAGES);Re.pixelStorei(F.UNPACK_ROW_LENGTH,Xt.width),Re.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Xt.height),Re.pixelStorei(F.UNPACK_SKIP_PIXELS,je),Re.pixelStorei(F.UNPACK_SKIP_ROWS,pt),Re.pixelStorei(F.UNPACK_SKIP_IMAGES,At);let fr=I.isDataArrayTexture||I.isData3DTexture,Gr=Y.isDataArrayTexture||Y.isData3DTexture;if(I.isDepthTexture){let Dt=et.get(I),wn=et.get(Y),xi=et.get(Dt.__renderTarget),Kt=et.get(wn.__renderTarget);Re.bindFramebuffer(F.READ_FRAMEBUFFER,xi.__webglFramebuffer),Re.bindFramebuffer(F.DRAW_FRAMEBUFFER,Kt.__webglFramebuffer);for(let vn=0;vn<Be;vn++)fr&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,et.get(I).__webglTexture,ie,At+vn),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,et.get(Y).__webglTexture,Ue,an+vn)),F.blitFramebuffer(je,pt,je+Xe,pt+De,Ye,Et,Ye+Xe,Et+De,F.DEPTH_BUFFER_BIT,F.NEAREST);Re.bindFramebuffer(F.READ_FRAMEBUFFER,null),Re.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(ie!==0||I.isRenderTargetTexture||et.has(I)){let Dt=et.get(I),wn=et.get(Y);Re.bindFramebuffer(F.READ_FRAMEBUFFER,C),Re.bindFramebuffer(F.DRAW_FRAMEBUFFER,L);for(let xi=0;xi<Be;xi++)fr?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Dt.__webglTexture,ie,At+xi):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Dt.__webglTexture,ie),Gr?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,wn.__webglTexture,Ue,an+xi):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,wn.__webglTexture,Ue),ie!==0?F.blitFramebuffer(je,pt,je+Xe,pt+De,Ye,Et,Ye+Xe,Et+De,F.COLOR_BUFFER_BIT,F.NEAREST):Gr?F.copyTexSubImage3D(qe,Ue,Ye,Et,an+xi,je,pt,Xe,De):F.copyTexSubImage2D(qe,Ue,Ye,Et,je,pt,Xe,De);Re.bindFramebuffer(F.READ_FRAMEBUFFER,null),Re.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Gr?I.isDataTexture||I.isData3DTexture?F.texSubImage3D(qe,Ue,Ye,Et,an,Xe,De,Be,Wt,Pn,Xt.data):Y.isCompressedArrayTexture?F.compressedTexSubImage3D(qe,Ue,Ye,Et,an,Xe,De,Be,Wt,Xt.data):F.texSubImage3D(qe,Ue,Ye,Et,an,Xe,De,Be,Wt,Pn,Xt):I.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,Ue,Ye,Et,Xe,De,Wt,Pn,Xt.data):I.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,Ue,Ye,Et,Xt.width,Xt.height,Wt,Xt.data):F.texSubImage2D(F.TEXTURE_2D,Ue,Ye,Et,Xe,De,Wt,Pn,Xt);Re.pixelStorei(F.UNPACK_ROW_LENGTH,kn),Re.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Ft),Re.pixelStorei(F.UNPACK_SKIP_PIXELS,Br),Re.pixelStorei(F.UNPACK_SKIP_ROWS,In),Re.pixelStorei(F.UNPACK_SKIP_IMAGES,pa),Ue===0&&Y.generateMipmaps===!0&&Y.mipmapsAutoUpdate===!0&&F.generateMipmap(qe),Re.unbindTexture()},this.initRenderTarget=function(I){et.get(I).__webglFramebuffer===void 0&&ot.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?ot.setTextureCube(I,0):I.isData3DTexture?ot.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?ot.setTexture2DArray(I,0):ot.setTexture2D(I,0),Re.unbindTexture()},this.resetState=function(){N=0,U=0,G=null,Re.reset(),Me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return li}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ct._getUnpackColorSpace()}};var ru=n=>[n.w??(n.crane?3.65:7.15),n.d??(n.crane?3.65:5.3)],dv=(n,e)=>e?.hall!=null&&!n.halls[e.hall].hp||e?.hut!=null&&!n.huts[e.hut].hp;function Zd(n,e,t,i){let r=n.roofs[t],s=e.roof>=0;if(dv(n,r)||s&&e.roof!==t)return null;let o=e.x-r.x,a=e.z-r.z,l=r.hall!=null,c=Math.hypot(Math.max(0,Math.abs(o)-r.w),Math.max(0,Math.abs(a)-r.d));if(!s&&!c)return!l||Math.abs(e.y-r.h+4.06)>.35||te(e,r.hatch)>3.7?null:{n:t,down:!1,hatch:!0,...r.hatch,tx:r.hatch.x,tz:r.hatch.z,rope:!1,gap:0};if(s&&l&&te(e,r.hatch)<2.1)return{n:t,down:!0,hatch:!0,...r.hatch,tx:e.x,tz:e.z,rope:!1,gap:0};if(!s&&(c>(i?12:4)||Math.abs(e.y)>.5))return null;let h=[];for(let f of[-1,1]){let u=Ge(o,1-r.w,r.w-1)+r.x,p=Ge(a,1-r.d,r.d-1)+r.z;h.push({x:r.x+f*(r.w+1.25),z:p,tx:r.x+f*(r.w-1.12),tz:p},{x:u,z:r.z+f*(r.d+1.25),tx:u,tz:r.z+f*(r.d-1.12)})}for(let f of h.sort((u,p)=>te(e,u)-te(e,p)))if(!zt(n,f.x,f.z,.52)&&!(!s&&(te(e,f)>c+3||!Jd(n,e,f))))return{...f,n:t,down:s,gap:c,rope:!0};return null}function Jd(n,e,t){let i=Math.ceil(te(e,t)*3);for(let r=1;r<i;r++)if(zt(n,e.x+(t.x-e.x)*r/i,e.z+(t.z-e.z)*r/i,.38))return!1;return!0}function pv(n,e){let t=$n(n,e);if(t&&Math.abs(e.y%4)<.05){let i=Math.abs(e.x-t.x),r=Math.abs(e.z-t.z);if(r>=3.05&&(i<1.65&&e.y>=4||i>2.55&&i<5.05))return[0,Math.sign(e.z-t.z),6-r]}for(let i of n.huts){if(!i.hp||Math.abs(e.y)>.2)continue;let r=Math.abs(e.x-i.x),s=Math.abs(e.z-i.z);if(!(r>i.w||s>i.d)){if(s>i.d-2.4&&r>2.8&&r<i.w-.8)return[0,Math.sign(e.z-i.z),i.d-s];if(r>i.w-2.4&&s<1.6)return[Math.sign(e.x-i.x),0,i.w-r]}}}function ta(n,e,t={}){if(e.roof<0)return pv(n,e);let i=n.roofs[e.roof],[r,s]=ru(i),o=e.yaw+Math.atan2(t.s||0,t.m||0),a=Math.sin(o),l=-Math.cos(o),c=[];for(let f of[-1,1])c.push([f,0,r-f*(e.x-i.x)],[0,f,s-f*(e.z-i.z)]);let h=([f,u,p])=>p-(f*a+u*l)*1.55;return c.filter(f=>f[2]<=3.35).sort((f,u)=>h(f)-h(u))[0]}function Kd(n,e,t,i){if(e.dead||e.climb||e.ride>=0||e.mounted||e.freeze||e.leap||e.jumpAt>n.time)return;let r=ta(n,e,t),s=n.roofs[e.roof],o={x:e.x,y:e.y,z:e.z,t:0,roof:e.roof};if(r){let[a,l,c]=r,h=!s;for(let f of[3.1,2.15,1.2]){let u=e.x+a*(c+f),p=e.z+l*(c+f),_=it(u,p,n.map);if(zt(n,u,p,.57)||n.vehicles.some(m=>!m.respawn&&Math.abs(m.y-_)<3&&te(m,{x:u,z:p})<2.2))continue;let b={x:e.x+a*(c+.77),z:e.z+l*(c+.77)};if(Jd(n,b,{x:u,z:p})&&!(s&&n.ceilings.some(m=>m.roof===e.roof&&m.k==="case"&&Math.abs(m.x-e.x-a*c*.5)<m.w+.32+Math.abs(a*c*.5)&&Math.abs(m.z-e.z-l*c*.5)<m.d+.32+Math.abs(l*c*.5)))){Object.assign(o,{window:h,edge:b,X:u,Y:_,Z:p,up:h?.32:.39,fall:Math.sqrt(2*Math.max(1,e.y+(h?1.15:1.38)-_)/22)});break}}if(!o.edge)return i(n,"message",e.i,{text:"Landing blocked \xB7 Try another edge"})}else o.hop=!0;e.leap=o,e.blend=e.camo=e.lean=0,e.prone=e.low=!1}function jd(n,e,t,i,r){let s=e.leap;if(s.t+=t,s.hop){let o=Math.min(1,s.t/.56);e.y=s.y;let a=r.m||0,l=r.s||0,c=t*7/Math.max(1,Math.hypot(a,l));i(n,e,(Math.sin(e.yaw)*a+Math.cos(e.yaw)*l)*c,(-Math.cos(e.yaw)*a+Math.sin(e.yaw)*l)*c,.45),s.y=e.y,e.y+=3.6*o*(1-o),o>=1&&(e.leap=null)}else{let o=Math.min(1,s.t/s.up),a=Ge((s.t-s.up)/s.fall,0,1),l=s.y+(s.window?1.14:1.42);e.x=s.x+(s.edge.x-s.x)*o+(s.X-s.edge.x)*a,e.z=s.z+(s.edge.z-s.z)*o+(s.Z-s.edge.z)*a,e.y=l-(l-s.y)*(1-o)**3-(l-s.Y)*a*a,e.low=s.window&&o<1,o>=1&&(e.roof=-1),a===1&&(e.leap=null,e.y=s.Y)}e.leap||(e.jumpAt=n.time+.18,e.low=!1)}var su=n=>document.getElementById(n),mv=n=>n!=null&&n.hp>0&&!n.dead&&!n.off;function gv(){let n=[],e=new Map;return function(i){for(;n.length&&i.time-n[0].time>=9;)n.shift();for(let r of[...i.players,...i.squad]){let s=r.slot==null?"p"+r.i:"s"+r.i+"-"+r.slot,o=e.get(s);if(!mv(r)||r.air||r.leap||r.climb||r.ride>=0||r.hp>=(r.slot==null?125:110)||i.time-(r.lastHit??r.last??-100)>12){e.delete(s);continue}let a=o?te(o,r):1/0;if(a<1.32||(e.set(s,{x:r.x,y:r.y,z:r.z,time:i.time,life:r.life}),a>4||Math.abs(o.y-r.y)>1||o.life!==r.life||i.time-o.time>2))continue;let l=Math.sin(27*r.x+9*r.z);n.push({x:r.x+.12*l,z:r.z,y:r.y+.046,time:i.time,side:l,roof:r.roof,inside:!!$n(i,r)}),n.length>210&&n.shift()}return n}}function $d(n){let e=gv(),t=new rr(new Ar(1,0),new qt({color:16777215}),768);t.frustumCulled=!1,n.add(t);let i=new Qt,r=new rt,s=0;function o(a,l,c,h,f,u,p){s>=768||(i.position.set(a,l,c),i.scale.set(h,f,u),i.updateMatrix(),t.setMatrixAt(s,i.matrix),t.setColorAt(s++,r.set(p)))}return(a,l,c)=>{s=0;for(let h of e(a)){if(te(l,h)>48)continue;let f=.155*Math.min(1,(9-a.time+h.time)/3),u=h.y+(h.inside?.025:0);o(h.x,u,h.z,f,.026,f*1.2,9311520),o(h.x+.17*h.side,u,h.z+.16,f*.43,.017,f*.52,7410464),o(h.x-.17,u,h.z-.13,f*.32,.015,f*.35,11937316)}for(let h of a.signals){let f=a.time-h.start,u=Math.min(1,h.end-a.time),p=h.z,_=h.x,b=Math.min(h.high-h.y,Math.max(0,26*f)),m=h.y+b*(1-.025*f);for(let y=0;y<10;y++){let S=y/10;o(_+.13*Math.sin(f*3+y),h.y+(m-h.y)*S,p,.085*u,.24*u,.085*u,16740403)}o(_,m,p,.39*u,.49*u,.39*u,16772488),te(h,l)<130&&(c.spray(_,m,p,2,1.1,1),c.spray(_,h.y+.25,p,1,1.7,1),c.flare(_,m,p,u))}t.count=s,t.visible=!!s,s&&(t.instanceMatrix.needsUpdate=t.instanceColor.needsUpdate=!0)}}function Qd(n,e,t,i){for(let r of n.signals)ze(r.i,e)&&(t.beginPath(),t.arc(r.x,r.z,5+2*Math.sin(n.time*4),0,Math.PI*2),t.strokeStyle="#ffce4e",t.lineWidth=.92,t.stroke(),i(r,"!","#ffdb65"))}function ep(n,e,t,i){let r=!e.dead&&!e.climb&&e.ride<0&&!e.mounted&&n.time>=0,s=su("jump"),o=su("signal"),a=su("summitMarker"),l=r&&ta(n,e,t);s.hidden=!r||!!e.leap||!t.touch&&!l,s.disabled=!!e.freeze,s.textContent=(t.touch?"":"Space \xB7 ")+(l?e.roof>=0?"Jump down":"Vault out":"Jump"),o.hidden=i||!r;let c=Math.ceil(e.signalAt-n.time);o.disabled=c>0||!!e.shield||!!e.freeze,o.textContent=(t.touch?"":"8  ")+"Signal"+(c>0?" "+c+"s":" flare");let h=n.signals.filter(f=>ze(f.i,e.i)).at(-1);if(a.hidden=i||!h||!!e.dead,h&&!a.hidden){let f=Math.atan2(h.x-e.x,e.z-h.z)-e.yaw,u=["\u2191","\u2197","\u2192","\u2198","\u2193","\u2199","\u2190","\u2196"][(Math.round(f*4/Math.PI)%8+8)%8];a.textContent="Team flare  "+u+"  "+Math.round(te(e,h))+" m  \xB7  "+Math.ceil(h.end-n.time)+"s"}}var tp=75,xv=3.2,yv=.46,eo=16,ou=[[0,0],[-6,-3],[5,4],[0,-7],[-4,6],[7,-2]];function ri(n){return Number.isFinite(n?.x)&&Number.isFinite(n?.z)&&Math.abs(n.x)<=88&&Math.abs(n.z)<=200}function np(n,e){return{x:Math.round(Ge(n,0,1)*176-88),z:Math.round(Ge(e,0,1)*400-200)}}function ip(n,e,t){let i=ou.map(([r,s],o)=>{let a=Ge(t.x+r,-88,88),l=Ge(t.z+s,-200,200),c=it(a,l,n.map);for(let h of n.solid)!h.open&&h.k!=="pine"&&Math.abs(h.x-a)<=h.w&&Math.abs(h.z-l)<=h.d&&(c=Math.max(c,h.h));return{x:a,z:l,y:c,at:n.time+xv+o*yv}});return{i:e,x:t.x,z:t.z,shots:i,landed:0}}function to(n,e){return n.barrages.find(t=>t.i%2!==e.i%2&&te(e,t)<eo)}var no=["Cover","Attack","Protect","Medic"],rp=60;function Lr(n){if(!ri(n))return[];let e={x:Ge(n.x,-71,71),z:Ge(n.z,-195,195)},t=[{x:e.x-17,z:e.z},{x:e.x+17,z:e.z}];if(!Array.isArray(n.line))return t;let i=[],r=rp;for(let s of n.line.slice(0,42)){if(!ri(s))return[];let o={x:Ge(s.x,-83,83),z:Ge(s.z,-195,195)},a=i.at(-1);if(!a){i.push(o);continue}let l=te(a,o);if(!(l<.75)){if(l>=r){i.push({x:a.x+(o.x-a.x)*r/l,z:a.z+(o.z-a.z)*r/l}),r=0;break}i.push(o),r-=l}}return r>rp-3?t:i}var Dr=n=>n.reduce((e,t,i)=>i?e+te(t,n[i-1]):0,0);function na(n,e){for(let t=1;t<n.length;t++){let i=n[t-1],r=n[t],s=te(i,r);if(s>=e)return{x:i.x+(r.x-i.x)*e/s,z:i.z+(r.z-i.z)*e/s};e-=s}return n.at(-1)}function Hi(n,e){let t=n.line||Lr(n);return t.some((i,r)=>{if(!r)return!1;let s=t[r-1],o=i.x-s.x,a=i.z-s.z,l=Ge(((e.x-s.x)*o+(e.z-s.z)*a)/(o*o+a*a||1),0,1);return(e.x-s.x-l*o)**2+(e.z-s.z-l*a)**2<=25})}function hc(n,e,t){n.save(),n.lineWidth=10,n.lineJoin=n.lineCap="round",n.strokeStyle=t,n.beginPath(),e.forEach((i,r)=>r?n.lineTo(i.x,i.z):n.moveTo(i.x,i.z)),n.stroke(),n.lineWidth=.7,n.strokeStyle="#ffe3a8",n.stroke(),n.restore()}function sp(){let n=1;return(e,t,i,r,s,o,a,l,c=32)=>{let h=e.position.x,f=e.position.y,u=e.position.z,p=Math.sin(t),_=Math.cos(t),b=Math.cos(i),m=Math.sin(i),y=-r*b*p+s*_,S=o-r*m,M=r*b*_+s*p,w=1;if(!a(h+y,f+S,u+M)){let x=0,v=1;for(let d=0;d<7;d++){let g=(x+v)/2;a(h+y*g,f+S*g,u+M*g)?x=g:v=g}w=x}return n=Math.min(w,n+Math.max(l,0)*2.8),n*r<Math.min(r*.68,r>9?7:4.25)?!1:(e.position.set(h+y*n,f+S*n,u+M*n),e.lookAt(h+c*p*b,f+c*m,u-c*_*b),!0)}}function op(n,e,t,i){let r=document.getElementById("perspective"),s=e+"-view",o;try{o=localStorage.getItem(s)}catch{}n.third=o?o==="third":e==="polar";function a(){r.textContent=n.third?"3P":"1P",r.title="Switch to "+(n.third?"first":"third")+" person (K)",r.setAttribute("aria-label",r.title)}function l(){if(t()){n.third=!n.third;try{localStorage.setItem(s,n.third?"third":"first")}catch{}a(),i(n.third?"Third person \xB7 Aim for first person":"First person")}}a(),r.onclick=l,addEventListener("keydown",c=>{c.code==="KeyK"&&!c.repeat&&l()})}function ap(n,e,t,i,r,s){if(e.dead||e.ride>=0||e.freeze||e.shield||e.mounted||e.signalAt>n.time)return;let o=t(e),a=Math.sin(e.yaw),l=-Math.cos(e.yaw),c=e.pitch>1?0:Ge(42+55*e.pitch,4,82),h=e.x,f=e.z,u=o;for(let S=0;S<c;S+=.5){let M=Math.min(.5,c-S),w=Math.tan(e.pitch)+.13-(S+M*.5)*.0095,x=yi(n,h,u,f,a,w,l,M,.04);if(x<M){let v=Math.max(0,x-.18);h+=a*v,u+=w*v,f+=l*v;break}if(h+=a*M,f+=l*M,u+=w*M,u<=it(h,f,n.map)+.18||Math.abs(h)>=87||Math.abs(f)>=199)break}let p=it(h,f,n.map);u=Math.max(p+.17,u);let _=p+.17;for(let S of n.solid)!S.open&&Math.abs(S.x-h)<S.w&&Math.abs(S.z-f)<S.d&&S.h<u+.12&&(_=Math.max(_,S.h+.17));let b={i:e.i,x:h,z:f,y:_,start:n.time,end:n.time+12},m=_+24;for(let S of n.solid)!S.open&&Math.abs(S.x-h)<S.w&&Math.abs(S.z-f)<S.d&&S.base>_&&(m=Math.min(m,S.base-.18));b.high=Math.max(_,m),n.signals.push(b),e.signalAt=n.time+25,e.camo=e.blend=0,s(n,"signal",e.i,{x:h,z:f,y:_});let y=S=>!ze(S.i,e.i)&&Math.hypot(te(b,S),_-S.y)<4.5&&_t(n,b,S,_+.16,S.y+.86);for(let S of n.players)!S.off&&!S.dead&&S.ride<0&&y(S)&&i(n,S.i,28,e.i,"Signal flare",b);for(let S of n.squad)S.hp&&y(S)&&r(n,S,28,s)}function lp(n,e,t,i){let r=n.players[e.target];if(!r||e.timer>0||e.timer<=-2||e.lost)return;let s=te(r,e);if(r.off||r.dead||r.shield||r.life!==e.life||s>=16||i(n,r)){e.lost=!0;return}let o=Math.min(1,t*5.6/(s||1));e.x+=(r.x-e.x)*o,e.z+=(r.z-e.z)*o,e.y=it(e.x,e.z,n.map)}var au=n=>n.crane?"crane":n.tower?"sniper tower":n.hall!=null?"watch house":n.hut!=null?"armory":"bunker";function uc(n,e,t,i=!1){let r=n.roofs[t];if(!r)return null;if(r.building)return Zd(n,e,t,i);let s=e.roof>=0,o=e.x-r.x,a=e.z-r.z,l=r.crane?1.5:7,c=r.crane?2:5.35,h=Math.hypot(Math.max(0,Math.abs(o)-l),Math.max(0,Math.abs(a)-c)),f=e.gun===1?12:6;if(s?e.roof!==t:h>f||!r.crane&&!r.tower&&Math.abs(o)<7&&Math.abs(a)<5.32)return null;let u=[];function p(_,b,m,y,S=!1){let M={n:t,down:s,x:r.x+_,z:r.z+b,tx:r.x+m,tz:r.z+y,rope:i||!S,gap:h},w=te(e,M);!s&&w>f+3||(M.cost=w-(S?2.5:0),u.push(M))}for(let _ of[-1,1])if(r.crane){p(0,_*4.4,0,_*2.45,!0);let b=Ge(o,-2.64,2.64);p(b,_*4.4,b,_*2.35)}else if((r.tower||_===-r.j)&&p(_*8.2,0,_*5.65,0,!0),!s||i){for(let b of[Ge(a,-3.5,3.5),0,-2.6,2.6])p(_*8.25,b,_*5.85,b);for(let b of[Ge(o,-5.6,5.6),0,-3,3])p(b,_*6.45,b,_*3.6)}u.sort((_,b)=>_.cost-b.cost);for(let _ of u)if(!zt(n,_.x,_.z,.48)&&!(!s&&!_t(n,e,_,e.y+1,it(_.x,_.z,n.map)+1,.33))&&!n.ceilings.some(b=>b.roof===t&&Math.abs(_.tx-b.x)<b.w+.46&&Math.abs(_.tz-b.z)<b.d+.46))return _;return null}function lu(n,e,t=!1){if(e.ride>=0||e.dead||e.climb||e.leap)return null;if(e.roof>=0)return uc(n,e,e.roof,t);let i=null;for(let r=0;r<n.roofs.length;r++){if(te(n.roofs[r],e)>22)continue;let s=uc(n,e,r,t);s&&(!i||s.gap<i.gap)&&(i=s)}return i}function fc(n,e){if(!e)return!1;let t=e.rope;return n.climb={...e,elapsed:0,duration:t?.98:1.55,ox:n.x,oz:n.z,oy:n.y},n.low=n.prone=!1,n.lean=0,n.aim=!1,n.shield=0,n.blend=0,!0}function cu(n,e,t){let i=e.climb,r=n.roofs[i.n];i.elapsed+=t;let s=Math.min(1,i.elapsed/i.duration),o=i.down?1-s:s,a=(u,p,_)=>u+(p-u)*Ge(_,0,1),l=i.hatch?r.h-4.06:it(i.x,i.z,n.map),c=o/.24,h=(o-.79)/.21;e.x=a(a(i.down?i.x:i.ox,i.x,c),i.down?i.ox:i.tx,h),e.z=a(a(i.down?i.z:i.oz,i.z,c),i.down?i.oz:i.tz,h);let f=r.h+(i.rope?1.07:.15);e.y=a(a(a(i.down?l:i.oy,l,c),f,(o-.24)/.55),r.h,h),s>=1&&(e.roof=i.down?-1:i.n,e.climb=null,e.y=i.down?l:r.h)}function cp(n,e,t,i){if(!ri(t)||!no.includes(t.job))return;let r=n.squad.filter(s=>ze(s.i,e.i)&&s.hp);if(r.length){if(t.job==="Medic"&&!r.some(s=>s.slot===0))return i(n,"message",e.i,{text:"Medic down"});if(t.job==="Medic")return bv(n,e,r.find(s=>s.slot===0),i);for(let s of r)s.order=t.job,s.leader=e.i,s.mark={x:t.x,z:t.z},s.think=0,s.wing=null;i(n,"message",e.i,{text:"Orders received \xB7 "+t.job})}}function vv(n,e,t){let i=$n(n,e),r=$n(n,t);if(i){let s=i,o=e.x-s.x,a=e.z-s.z,l=r===s?Math.round(t.y/4):0,c=Math.round(e.y/4),h=Math.abs(o)>3&&Math.abs(a)<3.65&&(o>0?e.y<=4:s.levels===3&&e.y>=4);if(h||l!==c){let f=h?o>0?0:1:Math.min(c,l<c?c-1:c),u=f?-1:1,p=l>f?1:-1,_=s.x+u*4.1,b=s.z+u*p*4.3;return h||Math.abs(e.x-_)<.72&&Math.abs(e.z-b)<.85?{x:_,z:s.z-u*p*4.45}:Math.abs(e.z-b)>.75?{x:s.x,z:b}:{x:_,z:b}}if(r!==s)return{x:s.x,z:s.z+Math.sign(t.z-s.z||1)*7};if(Math.sign(t.z-s.z)!==Math.sign(a)&&Math.abs(a)>1)return{x:s.x,z:s.z}}else if(r){let s=e.z>r.z?1:-1;return Math.abs(e.x-r.x)>1.2||Math.abs(e.z-r.z)>7.8?{x:r.x,z:r.z+s*7}:{x:r.x,z:r.z+s*4}}return t}function is(n,e,t,i=1.6){if(!t||te(e,t)<i&&Math.abs((t.y??e.y)-e.y)<2)return null;let r=vv(n,e,t);return $n(n,e)?(e.waypoint=r,Math.atan2(r.x-e.x,e.z-r.z)):pr(n,e,r)}var dc=n=>n!=null&&n.hp>0&&!n.dead&&!n.off;function rs(n,e){return e.patientSlot!=null?n.squad.find(t=>t.i===e.i&&t.slot===e.patientSlot):n.players[e.patient]}function _v(n,e,t){let i=[];for(let r of[...n.players,...n.squad]){if(!ze(r.i,e.i)||!dc(r)||r===e||r.air||r.climb||r.leap||r.ride>=0||r.roof>=0)continue;let s=r.slot==null?t:110;if(r.hp>=s-.15)continue;let o=te(e,r);if(r===e.unreachable&&e.retryAt>n.time&&!(r.i===e.call&&r.slot==null&&e.request>n.time))continue;let l=(1-r.hp/s)*100+(r.retreat?16:0)+(r.i===e.call&&r.slot==null&&e.request>n.time?28:0)-Math.min(47,o*.44)+(r===rs(n,e)?e.healing?26:12:0);i.push({p:r,score:l})}return i.sort((r,s)=>s.score-r.score)[0]?.p}function Mv(n,e,t){let i=null,r=-1/0,s=n.squad.find(o=>o.i===e.i&&!o.slot&&dc(o));for(let o of n.walls)if(!(o.h<1||o.k==="lintel"||te(e,o)>26||o.k==="pine"))for(let a of[-1,1])for(let l of["x","z"]){let c=o.x+(l==="x"?a*(o.w+1):0),h=o.z+(l==="z"?a*(o.d+1):0),f={x:c,z:h,y:it(c,h,n.map)};if(zt(n,c,h,.61)||te(e,f)>23||Math.abs(e.y-f.y)>4||n.fires.some(p=>!ze(p.i,e.i)&&Hi(p,f))||_t(n,f,t,f.y+1.35,t.y+1.4))continue;let u=-te(e,f)-.22*te(f,s||e)+.35*te(t,f);u>r&&(r=u,i=f)}return i||(s&&s!==e?{x:s.x,z:s.z,y:s.y}:null)}function hp(n,e,t,i,r,s){let o=n.players[e.leader]||n.players[e.i],a=!o.off&&!o.dead,l=e.slot===0,c=l?_v(n,e,s):null;if(e.patient=e.patientSlot=null,e.hp<=49&&!e.retreat&&(e.retreat=!0,e.nextCover=0),e.retreat)if(e.hp>=91||n.time-e.lastHit>13)e.retreat=!1,e.cover=null;else{if(n.time>=e.nextCover&&(e.cover=Mv(n,e,t),e.nextCover=n.time+4),e.cover&&te(e,e.cover)>1.05)return is(n,e,e.cover,.8);if(!l||!c||te(e,c)>3.5)return null}if(c){let f=te(e,c)+Math.abs(e.y-c.y);if(e.seeking!==c||f<e.bestDistance-.8||e.healing)e.seeking=c,e.bestDistance=f,e.progressAt=n.time;else if(n.time-e.progressAt>5)return e.unreachable=c,e.retryAt=n.time+9,e.seeking=null,e.request=0,null;c.slot==null?e.patient=c.i:e.patientSlot=c.slot;let u=_t(n,e,c,e.y+1.1,c.y+.86);return is(n,e,c,u?2.55:.55)}if(l){e.seeking=null;let u=n.squad.filter(_=>_.i===e.i&&_.slot&&dc(_)&&!_.air)[0]||o,p=Math.atan2(t.x-u.x,t.z-u.z);for(let _ of[0,.95,-.95,1.6,-1.6]){let b=u.x-7*Math.sin(p+_),m=u.z-7*Math.cos(p+_),y={x:b,z:m,y:it(b,m,n.map)};if(!(zt(n,b,m,.65)||te(y,o)<5.5))return is(n,e,y,1.8)}return null}if(e.order==="Cover"&&e.mark){let f=e.mark.x+(e.slot===1?-4:4),u=e.mark.z;return is(n,e,zt(n,f,u,.5)?e.mark:{x:f,z:u})}if(e.order==="Protect"&&a){let f=o.x+(e.slot===1?-5:5),u=o.z;return is(n,e,$n(n,o)||zt(n,f,u,.5)?o:{x:f,z:u,y:o.y},2.3)}if(e.mark&&e.order==="Attack"){if(te(e,e.mark)>5&&!i)return is(n,e,e.mark,3);e.mark=null}if(t.dead||t.off)return null;let h=r(n,e,t);return e.slot===1&&e.wing&&te(e,t)<25&&i&&(h=null),is(n,e,h)}function up(n,e,t,i){e.healing=!1;let r=rs(n,e),s=r?.slot==null?i:110;!dc(r)||r.hp>=s||r.ride>=0||r.leap||r.climb||r.roof>=0||e.hit||r.hit||n.time-(r.lastHit??r.last??-20)<1.5||te(e,r)>3.6||Math.abs(r.y-e.y)>1.75||!_t(n,e,r,e.y+1.1,r.y+.86)||(r.hp=Math.min(s,r.hp+t*14),e.healing=!0,r.hp>s-.25&&(r.hp=s,e.think=0,e.patient===e.call&&(e.request=0)))}function bv(n,e,t,i){t.request=n.time+12,t.call=e.i,t.think=0,i(n,"message",e.i,{text:e.hp>=125?"Full health \xB7 Medic on team duty":e.roof>=0?"Meet medic at ground level":"Medic requested \xB7 Find cover"})}var Sv=(n,e=!1)=>Ge(.285-n*.0045,.06,.26)*(e?.72:1);function wv(n,e,t){let i=te(e,t);if(i>52)return e.wing=null,t;if(!e.slot)return i>22?t:null;if(!e.wing||te(e.wing.origin,t)>11||e.wing.id!==t.i){let r=Gt(n.players[e.i],t),s=e.slot===1?-1:1,o=Math.cos(r)*s,a=Math.sin(r)*s;e.wing=null;for(let l of[17,12,21,8])for(let c of[4,11,-6]){let h={x:t.x+o*l+a*c*s,z:t.z+a*l-o*c*s};if(zt(n,h.x,h.z,.85))continue;let f=_t(n,h,t,it(h.x,h.z,n.map)+1.4,t.y+1.2);if((!e.wing||f)&&(e.wing={...h,id:t.i,origin:{x:t.x,z:t.z}}),f)return e.wing}}return e.wing&&te(e,e.wing)>2?e.wing:null}var fp=new WeakMap;var Tv=(n,e)=>!zt(n,e.x,e.z,1.15)&&!n.ceilings.some(t=>Math.abs(t.x-e.x)<t.w+1&&Math.abs(t.z-e.z)<t.d+1)&&!n.vehicles.some(t=>!t.respawn&&te(t,e)<4)&&!n.players.some(t=>te(t,e)<(t.i===e.i?3:10))&&!n.fires.some(t=>Hi(t,e));function Av(n,e,t){let i=[];for(let r=0;r<3;r++){let s=!1;e:for(let o of[6,11,15,20,26,33,42])for(let a=0;a<24;a++){let l=r*2.094+a*.262,c=t.x+o*Math.cos(l),h=t.z+o*Math.sin(l);if(!(!Tv(n,{x:c,z:h,i:e})||i.some(f=>te(f,{x:c,z:h})<5))){i.push({i:e,slot:r,x:c,z:h,y:it(c,h,n.map)+27+3*r,hp:110,order:"Attack",leader:e,until:n.time+80,yaw:e?Math.PI:0,air:!0,walk:0,hit:0,next:0,think:0}),s=!0;break e}}if(!s)return[]}return i}function dp(n,e,t,i){let r=e.i;if(t.directive&&cp(n,e,t.directive,i),ri(t.drop)&&n.dropAt[r]<=n.time){let s=Av(n,r,t.drop);if(s.length!==3){i(n,"message",r,{text:"No clear drop zone \xB7 Choose open snow"});return}for(let o of n.players)ze(o.i,r)&&(n.dropAt[o.i]=n.time+90);n.squad.push(...s),i(n,"drop",r,{x:t.drop.x,z:t.drop.z})}if(ri(t.burn)&&e.napalm){if(n.fires.some(l=>ze(r,l.i))){i(n,"message",r,{text:"Team napalm already active \xB7 Charge saved"});return}let s=Lr(t.burn);if(!s.length)return;e.napalm=!1;let{x:o,z:a}=na(s,Dr(s)/2);n.fires.push({x:o,z:a,i:r,line:s,start:n.time+2.4,end:n.time+11.4,next:n.time+2.4,lit:!1}),i(n,"napalm",r,{x:o,z:a})}}function ui(n,e,t,i,r=!1){e.hp<=0||(e.hp=Math.max(0,e.hp-t),e.hit=.22,e.lastHit=n.time,e.think=0,i(n,"trooper",e.i,{head:r,x:e.x,y:e.y+(r?1.68:1),z:e.z,down:!e.hp}))}function pp(n,e,{log:t,damage:i,eye:r,concealed:s,whiteout:o,sheltered:a,destroy:l,maxHP:c}){n.fires=n.fires.filter(h=>{if(n.time>=h.end)return!1;if(n.time<h.next)return!0;if(!h.lit){h.lit=!0;for(let u=0;u<=Dr(h.line);u+=12){let{x:p,z:_}=na(h.line,u);t(n,"burst",h.i,{x:p,y:it(p,_,n.map),z:_})}}h.next+=.5;let f=u=>Hi(h,u)&&Math.abs(u.y-it(u.x,u.z,n.map))<2.7&&!a(n,u);for(let u of n.players)!ze(u.i,h.i)&&f(u)&&i(n,u.i,18,h.i,"Napalm");for(let u of n.squad)!ze(u.i,h.i)&&f(u)&&ui(n,u,18,t);for(let u of n.vehicles)!u.respawn&&u.driver<0&&f(u)&&(u.hp=Math.max(0,u.hp-18),u.hp||l(n,u,h.i));return!0});for(let h of n.squad){if(h.until<=n.time||!h.hp)continue;let f=Ln(n,h);if(h.hit=Math.max(0,h.hit-e),h.air){let p=it(h.x,h.z,n.map);h.y=Math.max(p,h.y-6.5*e),h.y===p&&(h.air=!1,h.next=n.time+.65+.3*h.slot);continue}if(n.time>=h.think){h.think=n.time+.26+h.slot*.035;let p=o(n,h),_=S=>!p&&te(h,S)<65&&_t(n,h,S,h.y+1.5,S===f?r(S)-.18:S.y+.96),b=n.players.filter(S=>!ze(S.i,h.i)&&!S.dead&&!S.off&&!S.shield&&!s(h,S)&&!p&&te(h,S)<55&&_t(n,h,S,h.y+1.5,r(S)-.18)).sort((S,M)=>te(h,S)-te(h,M)),m=!!b.length;m&&(f=b[0]);let y=n.squad.find(S=>!ze(S.i,h.i)&&S.hp>0&&_(S));fp.set(h,m?f:y),h.dir=null,h.waypoint=null,!p&&(h.retreat||h.hp<=49||h.order!=="Attack"||h.slot===0||h.mark||!s(h,f))&&(h.dir=hp(n,h,f,m,wv,c))}h.slot===0&&up(n,h,e,c),h.retreat&&n.time-h.lastHit>5&&(!h.slot||!n.squad.some(p=>p.i===h.i&&!p.slot&&p.hp))&&(h.hp=Math.min(110,h.hp+e*6));let u=h.healing||h.retreat?null:fp.get(h);if(u&&n.players[u.i]===u&&(f=u),u&&u.hp&&!u.dead&&!u.shield&&(h.yaw=Gt(h,u),h.next<=n.time)){h.next=n.time+1.12+Math.random()*.82;let p=u===f?r(u)-.22:u.y+1;if(o(n,h)||u===f&&s(h,f)||!_t(n,h,u,h.y+1.46,p))continue;let _=Math.random()<Sv(te(h,u),h.dir!=null);t(n,"squadFire",h.i,{x:h.x,y:h.y+1.46,z:h.z,X:u.x+(_?0:1.55*Math.cos(h.yaw)),Y:p+(_?0:.36),Z:u.z+(_?0:1.55*Math.sin(h.yaw))}),_&&(u===f?i(n,u.i,5,h.i,"Reinforcements",h):ui(n,u,12,t))}if(h.dir!=null){if(h.healing&&te(h,rs(n,h))<2.6){h.dir=null;continue}if(h.waypoint&&te(h,h.waypoint)<.22){h.think=0;continue}u||(h.yaw+=Ge(en(h.dir-h.yaw),-e*8,e*8));let p=e*(h.retreat||h.slot===0&&rs(n,h)?9:7.2+h.slot*.4),_=Math.sin(h.dir)*p,b=-Math.cos(h.dir)*p;for(let m of n.squad)!h.waypoint&&m!==h&&te(m,h)<1.4&&(_+=(h.x-m.x)*e*2,b+=(h.z-m.z)*e*2);for(let m of n.doors)if(!m.open&&Math.abs(m.base-h.y)<1.5&&te(h,m)<2.25&&_*(m.x-h.x)+b*(m.z-h.z)>0){m.open=!0,t(n,"door",h.i,{x:m.x,z:m.z});for(let y of n.traps)n.doors[y.door]===m&&!ze(y.i,h.i)&&y.arm<=0&&(ui(n,h,70,t),y.life=0)}us(n,h,h.x+_,h.z,.4,zt,it),us(n,h,h.x,h.z+b,.4,zt,it),h.walk+=e*10}}n.squad=n.squad.filter(h=>h.hp>0&&h.until>n.time)}function mp({i:n,slot:e,x:t,y:i,z:r,yaw:s,air:o,hp:a,walk:l,hit:c,until:h,order:f,leader:u,mark:p,patient:_,patientSlot:b,healing:m,retreat:y,lastHit:S}){return{i:n,slot:e,x:t,y:i,z:r,yaw:s,air:o,hp:a,walk:l,hit:c,until:h,order:f,leader:u,mark:p,patient:_,patientSlot:b,healing:m,retreat:y,lastHit:S}}function gp(n,e){let t=Math.sin(e.yaw),i=Math.cos(e.yaw);n.x=e.x+i*n.u-t*n.w,n.z=e.z+i*n.w+t*n.u,n.y=e.y+n.h}function Ev(n,e,t){for(let[i,r]of n.vehicles.entries()){if(r.respawn||te(e,r)>4)continue;let s=r.type==="tank",o=r.type==="heli",a=Math.sin(r.yaw),l=Math.cos(r.yaw),c=e.x-r.x,h=e.z-r.z,f=l*c+a*h,u=l*h-a*c,p=e.y-r.y,_=s?2.05:o?1.38:.72,b=s?3.05:o?2.53:1.54,m=s?2.68:o?2.86:1.37;if(!(Math.abs(f)>_||Math.abs(u)>b||p>m||p<0))return e.sticky?(Math.abs(f)/_>Math.abs(u)/b?f=(Math.sign(f)||1)*(s?2.22:_):u=(Math.sign(u)||1)*(s?u>0?2.9:3.1:b),Object.assign(e,{u:f,w:u,h:Ge(p,.52,s?1.26:o?1.7:.83),mount:i,rest:!0}),gp(e,r),t(n,"message",e.i,{text:"C4 attached \xB7 "+dr[r.type]+" \xB7 Tap Detonate"}),!0):(e.at=n.time,!0)}return!1}function xp(n,e,t,i,r){let s=n.bombs.find(f=>f.sticky&&f.i===e.i);if(t.plastic&&s){n.time>=s.at&&!(e.ride>=0&&e.ride===s.mount)&&(s.trigger=!0);return}if(e.ride>=0||n.time<e.throwAt||e.shield||e.freeze)return;let o=!!t.plastic;if(o?!e.charges:!e.frags)return;o?e.charges--:e.frags--;let a=o?13:20,l=Ge(e.pitch+(o?.1:.085),-1.35,1.49),c=a*Math.cos(l),h={i:e.i,sticky:o,x:e.x,y:i(e)-.18,z:e.z,vx:Math.sin(e.yaw)*c,vz:-Math.cos(e.yaw)*c,vy:a*Math.sin(l),at:n.time+(o?.45:1.8),mount:-1,rest:!1};e.throwAt=n.time+.66,e.cd=Math.max(e.cd,.38),e.camo=e.blend=0,e.last=n.time,n.bombs.push(h),r(n,"toss",e.i,{x:e.x,y:h.y,z:e.z,sticky:o})}function Cv(n,e,t,i){e.vy-=16*t;let r=Math.hypot(e.vx,e.vy,e.vz),s=r*t;if(!r)return;let o=e.vx/r,a=e.vy/r,l=e.vz/r,c={},h=yi(n,e.x,e.y,e.z,o,a,l,s,.085,c),f=h<s?Math.max(0,h-.025):h;e.x+=f*o,e.y+=f*a,e.z+=f*l;let u=it(e.x,e.z,n.map)+.115;if(!Ev(n,e,i)){if(!e.sticky)for(let p of n.players)p.i%2!==e.i%2&&!p.dead&&p.ride<0&&te(e,p)<.62&&e.y>p.y&&e.y<p.y+(p.low?1.1:2)&&(e.at=n.time);if(e.y<=u||h<s||Math.abs(e.x)>=ga||Math.abs(e.z)>=Xn){let p=Math.abs(c.face)||2;if(e.y<=u&&(e.y=u,p=2),Math.abs(e.x)>=ga||Math.abs(e.z)>=Xn||e.sticky||r<4||e.bounced){e.rest=!0;return}e.bounced=!0,e.vx*=p===1?-.26:.31,e.vz*=p===3?-.26:.31,e.vy*=p===2?-.28:.36}}}function Rv(n,e,{log:t,damage:i,destroy:r}){let s=e.sticky?"C4":"Grenade";t(n,"burst",e.i,{x:e.x,y:e.y,z:e.z});let o=(l,c=1)=>{let h=Math.hypot(te(e,l),e.y-l.y-c);return h>7||!_t(n,e,l,e.y,l.y+c)?0:Math.max(0,Math.round((e.sticky?180:145)*(1-h/7)))};for(let l of n.players)if(l.i%2!==e.i%2&&l.ride<0&&!l.dead){let c=o(l,l.low?.55:.95);c&&i(n,l.i,c,e.i,s,e)}for(let[l,c]of n.vehicles.entries()){if(c.respawn||c.driver===e.i)continue;let h=l===e.mount?c.max:o(c);h&&(c.driver>=0?i(n,c.driver,h,e.i,s,e):(c.hp=Math.max(0,c.hp-h))===0&&r(n,c,e.i))}for(let l of n.squad)if(l.i%2!==e.i%2&&l.hp){let c=o(l);c&&ui(n,l,c,t)}fs(n,e,e.sticky?200:55,e.sticky?1.6:3,e.i,t);let a=n.yeti;if(a?.hp&&a.owner%2!==e.i%2){let l=o(a,1.3);l&&(a.hp=Math.max(0,a.hp-l),a.hit=.22,a.hp||(a.fall=1.15,t(n,"slain",e.i,{x:a.x,y:a.y+.8,z:a.z})))}}function yp(n,e,t){n.bombs.length&&(n.bombs=n.bombs.filter(i=>{let r=n.vehicles[i.mount];return r?.respawn||i.sticky&&n.players[i.i].dead?!1:(r?gp(i,r):i.rest||Cv(n,i,e,t.log),i.trigger||!i.sticky&&n.time>=i.at?(Rv(n,i,t),!1):!0)}))}function vp(n,e,t){if(!n.wild)return;let i=a=>!a.off&&!a.dead&&!a.shield&&!a.climb&&a.ride<0&&a.roof<0&&Math.abs(a.z)<161;if(!n.bear){if(n.time<n.wild)return;let a=n.caves.flatMap(c=>[-1,1].map(h=>({x:c.x,z:c.z+h*(c.d+1)}))).filter(c=>!zt(n,c.x,c.z,1)&&n.players.every(h=>h.dead||te(c,h)>23));if(!a.length){n.wild=n.time+8;return}let l=a[Math.floor(Math.random()*a.length)];n.bear={...l,den:l,y:it(l.x,l.z,n.map),walk:0,yaw:0,swipe:0,next:n.time+1,leave:n.time+38,target:-1,think:0},t(n,"roar",-1,l)}let r=n.bear;if(n.time>=r.think){r.think=n.time+.38;let a=f=>f.ping&&n.time-f.ping.at<4,l=f=>te(f,r)-(a(f)?32:0),c=n.time<r.leave&&n.players.filter(i).filter(f=>te(f,r)<(a(f)?115:75)&&(!f.camo&&f.blend<1||a(f)||te(f,r)<5)).sort((f,u)=>l(f)-l(u))[0];r.target=c?c.i:-1;let h=c||(n.time<r.leave?{x:0,z:0}:r.den);r.yaw=pr(n,r,h),r.still=te(r,h)<2.4}if(n.time>=r.leave&&(te(r,r.den)<3||n.time>r.leave+15)){n.bear=null,n.wild=n.time+35+Math.random()*40;return}let s=n.players[r.target],o=s&&i(s)&&te(r,s)<3.15&&Math.abs(r.y-s.y)<2.2&&_t(n,r,s,r.y+1,s.y+1);if(r.swipe>0)r.swipe=Math.max(0,r.swipe-e),!r.swipe&&o&&(s.slow=Math.max(s.slow,1.35),s.hit=.25,s.blend=s.camo=0,s.hp=Math.max(1,s.hp-15),s.last=n.time,t(n,"message",s.i,{text:"Bear swipe \xB7 Slowed!"}));else if(o)r.yaw=Gt(r,s),n.time>r.next&&(r.swipe=.85,r.next=n.time+4,t(n,"roar",s.i,{x:r.x,z:r.z}));else if(!r.still){let a=e*(s?8.4:6.6),l=r.x+Math.sin(r.yaw)*a,c=r.z-Math.cos(r.yaw)*a;zt(n,l,r.z,.43)||(r.x=l),zt(n,r.x,c,.43)||(r.z=c),r.y=it(r.x,r.z,n.map),r.walk+=e*9}}var Nr=125,gn=[{name:"Vektor 32",type:"Assault rifle",cap:32,cd:.105,power:22,spread:.009,load:1.65,zoom:42},{name:"Lynx 6",type:"Sniper rifle",cap:6,cd:1.15,power:96,spread:.001,load:2.2,zoom:13},{name:"Mistral 45",type:"Submachine gun",cap:45,cd:.072,power:15,spread:.022,load:1.35,zoom:46},{name:"Ridge 8",type:"Shotgun",cap:8,cd:.74,power:16,spread:.076,load:1.9,zoom:51},{name:"Skylance",type:"Door gun",cap:60,cd:.14,power:20,spread:.017,load:2.65,zoom:37},{name:"Frostbite AA",type:"Anti-air launcher",cap:1,cd:.6,power:180,load:4,zoom:43},{name:"Boreal 90",type:"Tank cannon",cap:5,cd:1.52,power:128,spread:.0014,load:3.7,zoom:24},{name:"Atlas 12",type:"Tripod cannon",cap:12,cd:.35,power:79,spread:.003,load:3.4,zoom:30},{name:"Aurora 18",type:"Marksman rifle",cap:18,cd:.26,power:51,spread:.004,load:2.05,zoom:25},{name:"Tempest 60",type:"Light machine gun",cap:60,cd:.092,power:20,spread:.016,load:3.05,zoom:41}],ro=["Arc snare","Tracker beacon","Ice trap","Echo decoy","Door charge"],wt=n=>n.y+(n.ride>=0?n.air?1.12:n.tank?1.82:1.48:n.prone?.415:n.low?.72:1.63),Pv=["58 damage + slow \xB7 3.6 m","Marks enemy on radar for 9s \xB7 9 m","Freezes for 3s \xB7 3.6 m","Fakes enemy radar contact every 3s","70 damage when the enemy opens the door"],Mp=(n,e)=>({i:n,x:[0,-8,8][n>>1]*ds(n),y:0,z:ds(n)*Dc,yaw:n%2?Math.PI:0,pitch:0,low:!1,prone:!1,lean:0,cannon:!1,mounted:!1,special:!1,rare:0,gun:e,clips:gn.map(t=>t.cap),cd:0,reload:0,hp:Nr,score:0,streak:0,strike:!1,napalm:!1,tank:!1,launcher:!1,lock:0,dead:0,shield:0,shot:0,walk:0,hit:0,ride:-1,air:!1,kit:4,frags:2,charges:1,throwAt:0,roof:-1,climb:null,leap:null,knife:!1,swing:0,silent:!1,superScope:!1,longZoom:!1,thermal:!1,signalAt:0,jumpAt:0,cool:0,blinkAt:0,camo:0,blend:0,armour:0,rush:0,ir:0,irCool:0,freeze:0,trap:0,slow:0,scan:0,ping:null,seq:0,last:-20,life:0,aim:!1}),bp=(n=0,e=[0,0])=>{let t={...xa(n),players:e.map((i,r)=>Mp(r,i)),time:-3,win:-1,events:[],id:0,bombs:[],traps:[],yeti:null,signals:[],rounds:[],storms:[],rockets:[],barrages:[],hold:!1,control:0,clock:[0,0],reloadAt:e.map(()=>0),dropAt:e.map(()=>0),squad:[],fires:[]};return t.collapse=(i,r)=>ju(t,i,r,zn,$e,ui),t.whistle=Pp(t),t};function $e(n,e,t,i={}){n.events.push({k:e,i:t,id:++n.id,...i}),n.events.length>48&&n.events.shift()}var mc=(n,e)=>n.vehicles.findIndex(t=>t.driver<0&&!t.respawn&&!t.patrol&&Math.abs(e.y-t.y)<2&&te(t,e)<(t.type==="heli"?5.8:t.type==="tank"?4.6:3.5));function pc(n,e,t,i,r){if(e.roof>=0){let o=n.roofs[e.roof],a=(u,p)=>!n.ceilings.some(_=>_.roof===e.roof&&Math.abs(_.x-u)<_.w+r&&Math.abs(_.z-p)<_.d+r),[l,c]=ru(o),h=l-r,f=c-r;a(e.x+t,e.z)&&(e.x=Ge(e.x+t,o.x-h,o.x+h)),a(e.x,e.z+i)&&(e.z=Ge(e.z+i,o.z-f,o.z+f)),e.y=o.h;return}let s=Math.max(1,Math.ceil(Math.hypot(t,i)/.28));for(let o=0;o<s;o++){if(e.ride<0||e.ride==null){us(n,e,e.x+t/s,e.z,r,zt,it),us(n,e,e.x,e.z+i/s,r,zt,it);continue}zt(n,e.x+t/s,e.z,r)||(e.x+=t/s),zt(n,e.x,e.z+i/s,r)||(e.z+=i/s)}e.ride>=0&&(e.y=it(e.x,e.z,n.map))}function io(n,e,t){e.respawn||(delete e.patrol,e.hp=0,e.respawn=Xu[e.type],$e(n,"blast",t,{x:e.x,y:e.y,z:e.z,vehicle:e.type}))}function Sp(n,e,t=!1){let i=n.vehicles[e.ride];if(i){if(t)io(n,i,e.i);else{if(e.air&&(zt(n,e.x,e.z,4.1)||Math.abs(e.z)<70&&it(e.x,e.z,n.map)>0||n.ceilings.some(o=>Math.abs(o.x-e.x)<o.w+3&&Math.abs(o.z-e.z)<o.d+3))){$e(n,"message",e.i,{text:"Land over open snow"});return}let r=e.air?4.2:e.tank?3.8:2.1,s;for(let o=0;o<12;o++){let a=e.yaw+o*Math.PI/6,l=e.x+Math.cos(a)*r,c=e.z+Math.sin(a)*r;if(!zt(n,l,c,.63)&&_t(n,e,{x:l,z:c},it(e.x,e.z,n.map)+.7,it(l,c,n.map)+.7,.2)){s={x:l,z:c};break}}if(!s){$e(n,"message",e.i,{text:"Move clear of cover to exit"});return}i.y=it(i.x,i.z,n.map),Object.assign(e,s,{y:it(s.x,s.z,n.map)})}i.driver=-1,i.speed=0,e.ride=-1,e.air=e.tank=!1,e.reload=0,e.cd=.3}}function Iv(n,e){if(e.ride>=0){Sp(n,e);return}let{door:t,roof:i,route:r,pickup:s}=yc(n,e);if(s)return Bu(n,e,s,$e,gn);if(t>=0)return Rp(n,t,e);if(i>=0)return fc(e,r);let o=mc(n,e),a=n.vehicles[o];if(!a){$e(n,"message",e.i,{text:"Move within 6 m of a tower, crane or bunker, or approach a door or vehicle"});return}e.knife=!1,e.launcher=!1,e.lock=0,e.camo=0,a.driver=e.i,e.ride=o,e.air=a.type==="heli",e.tank=a.type==="tank",e.flight=n.time,e.low=e.prone=!1,e.lean=0,e.reload=0,e.cd=.32,e.x=a.x,e.z=a.z,e.y=a.y,e.shield=0,$e(n,"message",e.i,{text:e.air?"Auto climb \xB7 One set of flares per helicopter":e.tank?"Boreal 90 \xB7 Aim to zoom \xB7 Fire cannon":"Snowmobile  /  Steer with your aim"})}var hr=n=>n.tank?6:n.air?4:n.mounted?7:n.launcher?5:n.special?n.rare:n.gun;function gc(n,e,t){let i=n.players[e];if(!(!i||i.off===t))if(t){if(i.ride>=0){let r=n.vehicles[i.ride];r.y=it(r.x,r.z,n.map),r.driver=-1,r.speed=0}n.whistle.owner===e&&(n.whistle={owner:-2,next:n.time+8}),n.bombs=n.bombs.filter(r=>r.i!==e),Object.assign(i,{off:!0,mounted:!1,hp:0,dead:2.8,ride:-1,air:!1,tank:!1,climb:null,streak:0})}else i.off=!1,i.dead=.1}function zn(n,e,t,i,r,s,o=!1,a=!1){let l=n.players[e],c=n.players[i];if(l.off||l.shield||l.dead||n.win!==-1||ze(e,i))return;a&&l.ride<0?t=Math.ceil(l.hp):l.armour&&l.ride<0&&(t*=.5),l.camo=0;let h=n.vehicles[l.ride];h&&(t=Math.min(h.hp,Math.round(t)),h.hp-=t,h.hp||(l.hp=0)),l.blend=0,l.hit=.28,l.last=n.time,t=Math.round(t),h||(l.hp=Math.max(0,l.hp-t)),$e(n,"hit",e,{source:i,value:t,kind:r,head:o,x:Fr(l).x,y:wt(l)+(o?.06:-.35),z:Fr(l).z,from:Gt(l,s||c),armoured:!!l.armour||!!h}),l.hp||(n.whistle.owner===e&&(n.whistle={owner:-2,next:n.time+8}),l.mounted=!1,l.fellFromAir=l.air,l.lock=0,l.streak=0,++c.streak%3===0&&(c.strike=!0),c.streak===4&&(c.napalm=!0),l.leap=null,l.climb=null,Sp(n,l,!0),l.dead=2.8,c.score++,l.ping=null,$e(n,"down",e,{source:i,kind:r}),!n.hold&&Vr(n,i)>=(n.long?12:7)&&(n.win=i%2))}function Lv(n,e){if(e.ride>=0||!e.kit||e.shield){$e(n,"message",e.i,{text:e.ride>=0?"Exit vehicle first":e.shield?"Wait for spawn shield":"Resupply at a field kit"});return}let t=e.trap===4?yc(n,e).door:-1;if(e.trap===4&&(!(t>=0)||n.doors[t].open||n.traps.some(r=>r.door===t))){$e(n,"message",e.i,{text:"Stand beside a closed, unrigged bunker door"});return}let i=t>=0?n.doors[t]:e;if(n.traps.some(r=>te(r,i)<2&&Math.abs(r.y-e.y)<1.8&&r.i===e.i)){$e(n,"message",e.i,{text:"Move farther from your other device"});return}e.blend=0,e.kit--,n.traps.push({x:i.x,z:i.z,y:t>=0?i.base+1.22:e.y,door:t,i:e.i,type:e.trap,arm:1.2,life:75}),n.traps.filter(r=>r.i===e.i).length>4&&n.traps.splice(n.traps.findIndex(r=>r.i===e.i),1),$e(n,"message",e.i,{text:ro[e.trap]+" \xB7 Arms in 1.2s"})}function Hn(n,e){return!e.dead&&!e.shield&&n.storms.some(t=>!ze(t.i,e.i)&&t.timer<=0&&te(t,e)<qn&&!En(n,e))}function Ur(n,e){return Fc(n,e)||!!(e.camo||e.blend>=1)&&!(n.thermal&&n.aim&&hr(n)===1)&&!n.ir&&!e.scan&&te(n,e)>=6}function Dv(n,e){return!e.knife&&e.gun===1&&!e.special&&!e.mounted&&!e.launcher&&e.ride<0&&!e.dead&&!e.climb&&!e.leap&&!En(n,e)}function Nv(n,e,t,i,r,s){let o=n.type==="heli",a=n.type==="tank",l=Math.cos(n.yaw),c=Math.sin(n.yaw),h=o?1.44:a?2.1:.66,f=o?1.38:a?1.42:.58,u=o?2.65:a?3.1:1.48,p=e.x-n.x,_=e.z-n.z,b=(p*l+_*c)/h,m=(t-n.y-(o?1.62:a?1.27:.72))/f,y=(_*l-p*c+(o?.34:0))/u,S=(i*l+s*c)/h,M=r/f,w=(s*l-i*c)/u,x=S*S+M*M+w*w,v=b*S+m*M+y*w,d=b*b+m*m+y*y-1,g=v*v-x*d;return g<0?1/0:(-v-Math.sqrt(g))/x}function Fr(n){return!n.lean||n.dead||n.ride>=0?n:{x:n.x+.5*n.lean*Math.cos(n.yaw),z:n.z+.5*n.lean*Math.sin(n.yaw)}}function Uv(n,e,t){let i=Fr(e),r=Ln(n,e,!0),s=Fr(r),o=hr(e),a=gn[o],l=te(i,s)||.01,c=wt(e),h=e.yaw,f=e.pitch,u=en(Gt(i,s)-h),p=Math.atan2(wt(r)-c-.13,l),_=(t.touch?.075:.019)*(e.aim?.57:1)+.19/l;if(e.camo=e.blend=0,!t.bot&&!r.dead&&!Hn(n,e)&&!Ur(e,r)&&Math.abs(u)<_&&Math.abs(p-f)<(e.air?.2:_+.018)&&_t(n,i,s,c,wt(r)-.13)&&(h+=u*.87,o!==1&&Math.abs(f-p)*l>.29&&(f=p)),e.clips[o]--,e.cd=a.cd,e.shot=.125,e.ping={x:i.x,z:i.z,at:n.time},e.shield=0,o===1){let b=t.bot?t.scatter??a.spread:a.spread*(e.aim?.46:1)*(e.prone?.58:e.low?.8:1);h+=(Math.random()*2-1)*b,f+=(Math.random()*2-1)*b;let m=i.x,y=i.z,S=Math.sin(h),M=-Math.cos(h),w=Math.tan(f),x=yi(n,m,c,y,S,w,M,455),v={i:e.i,x:m,y:c,z:y,yaw:h,pitch:f,dx:S,dz:M,dy:w,left:455,bot:!!t.bot};$e(n,"fire",e.i,{x:m,y:c,z:y,X:m+S*x,Y:c+w*x,Z:y+M*x,gun:1,impacts:[]}),wp(n,v,1/60)&&n.rounds.push(v)}else Tp(n,e,t,o,i,c,h,f)}function wp(n,e,t){let i=Math.min(e.left,850*t/Math.hypot(1,e.dy));return Tp(n,n.players[e.i],e,1,e,e.y,e.yaw,Math.atan(e.dy),i)?!1:(e.x+=e.dx*i,e.z+=e.dz*i,e.y+=e.dy*i,e.left-=i,e.dy-=9.81*i/(850*850),e.left>.001)}function Tp(n,e,t,i,r,s,o,a,l){let c=gn[i],h=new Map,f,u=0,p=[],_=new Map;for(let b=0;b<(i===3?9:1);b++){let m=i===1?0:t.bot?t.scatter??c.spread:c.spread*(e.aim?.46:1)*(e.prone?.58:e.low?.8:1),y=i===1?o:o+(Math.random()*2-1)*m,S=i===1?a:a+(Math.random()*2-1)*m,M={},w=Math.sin(y),x=-Math.cos(y),v=Math.tan(S),d=yi(n,r.x,s,r.z,w,v,x,i===3?34:i===1?l:250,0,M),g=null,T=!1,E=n.yeti,A=!1;if(E&&E.hp>0&&!ze(E.owner,e.i)){let C=E.x-r.x,L=E.z-r.z,N=C*w+L*x,U=s+N*v-E.y;N>0&&N<d&&Math.abs(C*x-L*w)<1&&U>=0&&U<3.55&&(d=N,A=!0)}let R;for(let C of n.vehicles)if(C.driver<0&&!C.respawn){let L=Nv(C,r,s,w,v,x);L>0&&L<d&&(d=L,R=C)}let D;for(let C of n.squad)if(!ze(C.i,e.i)&&C.hp){let L=C.x-r.x,N=C.z-r.z,U=L*w+N*x,G=s+U*v-C.y;U>0&&U<d&&Math.abs(L*x-N*w)<.55&&G>=0&&G<1.96&&(d=U,D=C)}for(let C of n.players){if(ze(C.i,e.i)||C.dead||C.off)continue;let N=s+v*((C.x-r.x)*w+(C.z-r.z)*x)-C.y>(C.prone?.22:C.low?.4:.85)?Fr(C):C,U=N.x-r.x,G=N.z-r.z,H=U*w+G*x,re=s+v*H-C.y;H>0&&H<d&&Math.abs(U*x-G*w)<(C.air?1.55:C.tank?1.92:C.ride>=0?.84:.5)&&re>=0&&re<(C.air?2.6:C.tank?2.7:C.ride>=0?1.95:C.prone?.62:C.low?1.02:1.95)&&(g=C,d=H,T=Math.abs(U*x-G*w)<.25&&re>(C.prone?.35:C.low?.65:1.55)&&C.ride<0&&(!t.bot||n.level===2))}if(g){let C=h.get(g)||{count:0,head:0};C.count++,C.head+=Number(T),h.set(g,C),M.kind=g.ride>=0?"vehicle":"suit",M.face=0}else if(D){let C=D,L=s+d*v-C.y>1.55&&Math.abs((C.x-r.x)*x-(C.z-r.z)*w)<.25;ui(n,C,L&&i===1?C.hp:c.power*(L?1.5:1),$e,L),M.kind="suit",M.face=0}else R?(_.set(R,(_.get(R)||0)+c.power),M.kind="vehicle",M.face=0):A&&(u++,M.kind="ice",M.face=0);if(n.bear&&n.bear.leave>n.time){let C=n.bear,L=C.x-r.x,N=C.z-r.z,U=L*w+N*x;U>0&&U<d&&Math.abs(L*x-N*w)<1.25&&Math.abs(s+v*U-C.y-1)<1.08&&(C.leave=n.time,C.swipe=0,C.think=0,$e(n,"message",e.i,{text:"Polar bear scared off"}))}M.kind&&p.push([r.x+d*w,s+d*v,r.z+d*x,M.kind,M.face]),b||(f={x:r.x,y:s,z:r.z,X:r.x+d*w,Y:s+d*v,Z:r.z+d*x,gun:i});for(let C of n.traps)if(!ze(C.i,e.i)){let L=(C.x-r.x)*w+(C.z-r.z)*x;L>0&&L<d+.25&&Math.hypot(C.x-r.x-L*w,C.z-r.z-L*x,s+v*L-C.y-.13)<.46&&(C.life=0)}}if(u){let b=n.yeti;b.hp=Math.max(0,b.hp-u*c.power),b.hit=.22,$e(n,"ice",e.i,{x:b.x,y:b.y+1.65,z:b.z}),b.hp||(b.fall=1.15,$e(n,"slain",e.i,{x:b.x,y:b.y+.8,z:b.z}))}(i!==1||p.length)&&$e(n,i===1?"arrival":"fire",e.i,{...f,impacts:p});for(let[b,m]of _)b.hp=Math.max(0,b.hp-m),b.hp||io(n,b,e.i);if(i===6&&p.length){let b={x:f.X,y:f.Y,z:f.Z};fs(n,b,105,1.6,e.i,$e),$e(n,"burst",e.i,b);let m=y=>Math.round(68-12*Math.hypot(te(y,b),y.y+.8-b.y));for(let y of n.players)!ze(e.i,y.i)&&!h.has(y)&&m(y)>0&&_t(n,b,y,b.y+.1,wt(y))&&zn(n,y.i,m(y),e.i,c.name);for(let y of n.squad)!ze(y.i,e.i)&&m(y)>0&&_t(n,b,y,b.y+.1,y.y+1)&&ui(n,y,m(y),$e)}i===7&&p.length&&!h.size&&!_.size&&["wall","sill","partition","roof","door","lintel"].includes(p[0][3])&&fs(n,{x:f.X,y:f.Y,z:f.Z},25,.35,e.i,$e);for(let[b,{count:m,head:y}]of h)zn(n,b.i,c.power*(m+.5*y),e.i,y?"Headshot":c.name,null,!!y,i===1&&y>0);return!!p.length}function Fv(n,e,t){let i=e.yaw+Math.atan2(t.s||0,t.m||0),r=[0,.26,-.26,.52,-.52,.79,-.79,1.2,-1.2,1.57,-1.57,2.1,-2.1,2.62,-2.62,Math.PI];for(let s of r)for(let o=24;o>=10;o-=2){let a=e.x+Math.sin(i+s)*o,l=e.z-Math.cos(i+s)*o;if(zt(n,a,l,1))continue;let c={x:a,z:l,y:it(a,l,n.map),i:e.i,ride:-1};if(!n.vehicles.some(h=>!h.respawn&&Math.abs(h.y-c.y)<4&&te(h,c)<(h.type==="heli"?4:h.type==="tank"?3.7:2))&&!(n.players.some(h=>!h.dead&&te(c,h)<3)||n.traps.some(h=>!ze(h.i,e.i)&&h.type!==3&&te(c,h)<4))&&!((to(n,c)||n.fires.some(h=>!ze(h.i,e.i)&&Hi(h,c))||n.storms.some(h=>!ze(h.i,e.i)&&te(h,c)<qn))&&!En(n,c)))return $e(n,"blink",e.i,{x:e.x,y:e.y,z:e.z,X:a,Y:c.y,Z:l}),Object.assign(e,{x:a,z:l,y:c.y,roof:-1,slow:0,freeze:0,camo:0,blend:0,blinkAt:n.time+30,lock:0,aim:!1,cd:Math.max(.28,e.cd)}),e.i||(n.lock=null),!0}return $e(n,"message",e.i,{text:"No clear landing \xB7 Blink saved"}),!1}function Ap(n,e,t){if(!(n.win>=0)&&(n.time+=e,!(n.time<0))){$u(n),n.rounds=n.rounds.filter(i=>wp(n,i,e)),n.signals=n.signals.filter(i=>i.end>n.time);for(let i of n.med)i.cool=Math.max(0,i.cool-e);for(let i of n.vehicles)i.respawn&&(i.respawn=Math.max(0,i.respawn-e))===0&&Object.assign(i,{...i.type==="heli"?{flares:1,jam:0}:{},x:i.ox,z:i.oz,y:0,hp:i.max,yaw:i.oz>0?0:Math.PI,speed:0});for(let i of n.players){if(n.win>=0)break;if(i.off)continue;let r=t[i.i]||{},s=Ln(n,i);if(i.dead){if(i.dead=Math.max(0,i.dead-e),!i.dead){let b=ds(i.i),m=[[0,-8,8][i.i>>1],-37,44,-62,72].map(S=>({x:b*S,z:b*Dc})),y=m.find(S=>!zt(n,S.x,S.z,1)&&n.players.every(M=>M.dead||M.off||(ze(M.i,i.i)?te(S,M)>3:te(S,M)>38&&!_t(n,S,M,1.6,wt(M)))))||m.find(S=>!zt(n,S.x,S.z,1)&&!n.players.some(M=>!M.dead&&te(S,M)<3))||m[0];Object.assign(i,Mp(i.i,i.gun),y,{seq:r.seq||0,score:i.score,strike:i.strike,napalm:i.napalm,blinkAt:i.blinkAt,life:i.life+1,shield:3})}continue}for(let b of["swing","cd","shot","shield","hit","slow","scan","freeze","cool","camo","rush","armour","ir","irCool"])i[b]=Math.max(0,i[b]-e);if(i.yaw=r.yaw??i.yaw,i.pitch=Ge(r.pitch||0,-1.28,1.28),i.climb){i.blend=0,cu(n,i,e);continue}if(r.jump&&Kd(n,i,r,$e),i.leap&&(r={...r,command:!1,skill:!1,blink:!1,mount:!1,use:!1,low:!1,prone:!1,lean:0}),r.signal&&ap(n,i,wt,zn,ui,$e),r.mount&&Gu(n,i,$e),i.mounted&&((r.blink||r.use||r.skill||r.launch||r.swap||r.select)&&$e(n,"message",i.i,{text:"Pack cannon first"}),r={...r,m:0,s:0,lean:0,blink:!1,skill:!1,launch:!1,use:!1,swap:!1,select:0,low:!1,prone:!1}),r.blink&&i.ride<0&&n.time>=i.blinkAt&&Fv(n,i,r))continue;if(r.use&&Iv(n,i),i.dead||i.climb){i.blend=0;continue}if(r.patrol&&ri(r.patrol)&&!Hn(n,i)&&qu(n,i,r.patrol,$e),r.knife&&i.ride<0&&!i.mounted&&!i.leap&&(i.knife=!i.knife,i.launcher=!1,i.lock=i.reload=i.rush=0,i.cd=.23,i.aim=!1,i.ping=null,$e(n,"message",i.i,{text:i.knife?"Covert \xB7 Close in from behind and press Fire":"Primary equipped"})),r.power&&i.superScope&&hr(i)===1&&(i.longZoom=!i.longZoom),r.infra&&!Hn(n,i)&&(r.zoom&&!i.knife&&hr(i)===1?i.thermal=!i.thermal:i.irCool||(i.ir=9,i.irCool=24)),(r.drop||r.burn||r.directive)&&!Hn(n,i)&&dp(n,i,r,$e),r.salvo&&ri(r.salvo)&&n.time>=n.reloadAt[i.i]&&!Hn(n,i))if(s.dead||s.shield)$e(n,"message",i.i,{text:"Enemy shield active \xB7 Strike saved"});else{for(let m of n.players)ze(i.i,m.i)&&(n.reloadAt[m.i]=n.time+tp);let b=ip(n,i.i,r.salvo);n.barrages.push(b),$e(n,"barrage",i.i,{x:b.x,z:b.z})}if(r.call&&kv(n,i),r.blizzard&&i.strike&&!Hn(n,i)&&!n.storms.some(b=>ze(b.i,i.i))&&(s.dead||s.shield?$e(n,"message",i.i,{text:"Wait for enemy deployment shield to clear"}):(i.strike=!1,n.storms.push({i:i.i,x:s.x,z:s.z,y:it(s.x,s.z,n.map),timer:3,pulses:0,target:s.i,life:s.life}),$e(n,"storm",i.i))),r.skill&&zv(n,i),i.climb){i.blend=0;continue}if(r.change&&(i.trap=(i.trap+1)%ro.length,$e(n,"message",i.i,{text:ro[i.trap]+" \xB7 "+Pv[i.trap]})),r.command&&Lv(n,i),(r.frag||r.plastic)&&xp(n,i,r,wt,$e),r.launch&&i.ride<0&&(i.knife=!1,i.launcher=!i.launcher,i.lock=0,i.cd=.25,i.reload=0),!i.air&&!i.tank&&(r.swap||r.select)){i.launcher=!1,i.lock=0,i.knife=!1;let b=i.special;i.special=!!(!r.select&&i.rare&&!b&&i.gun===3),i.special||(i.gun=r.select?Ge(Math.round(r.select)-1,0,3):b?0:(i.gun+1)%4),i.cd=.22,i.reload=0}let o=hr(i),a=gn[o];i.reload?(i.reload=Math.max(0,i.reload-e),i.reload||(i.clips[o]=a.cap)):(r.reload||!i.clips[o])&&i.clips[o]<a.cap&&(i.reload=a.load),i.aim=!!r.zoom&&!i.reload&&!i.knife,i.prone=i.ride===-1&&!!r.prone,i.low=i.ride===-1&&!i.prone&&!!r.low;let l=r.m||0,c=r.s||0,h=Math.max(1,Math.hypot(c,l)),f=n.vehicles[i.ride];i.silent=i.knife&&!i.scan&&!i.swing&&!i.hit&&!i.leap,Dv(n,i)&&!l&&!c&&!i.shot&&!i.reload&&!i.scan&&!i.freeze&&n.time-i.last>1.6?(i.blend=Math.min(1,i.blend+e/1.25),i.blend===1&&(i.ping=null)):i.blend=0;let u=(r.bot?6.8:i.prone?1.65:i.low?3:i.knife?4.8:i.aim?4:i.rush?18:r.run?12:8.8)*(i.freeze?0:i.slow?.23:1);if(f){i.freeze&&(l=c=f.speed=0);let b=l*(i.air?26:i.tank?13:32)*(i.slow?.28:1);f.speed+=(b-f.speed)*Math.min(1,e*(i.air?3.7:i.tank?2.4:4.6)),f.yaw+=en(i.yaw-f.yaw)*Math.min(1,e*(i.tank?2.7:6));let m=Math.sin(f.yaw)*f.speed+Math.cos(f.yaw)*c*(i.air?15:i.tank?4:6),y=-Math.cos(f.yaw)*f.speed+Math.sin(f.yaw)*c*(i.air?15:i.tank?4:6);i.air?(i.y=Math.min(30,i.y+e*12),i.y>26&&(i.x=Ge(i.x+m*e,-84,84),i.z=Ge(i.z+y*e,-Xn+4,Xn-4))):pc(n,i,m*e,y*e,i.tank?2.12:.95),Object.assign(f,{x:i.x,y:i.y,z:i.z})}else{let b=i.yaw,m=e*u/h;i.leap?jd(n,i,e,pc,r):pc(n,i,(Math.sin(b)*l+Math.cos(b)*c)*m,(-Math.cos(b)*l+Math.sin(b)*c)*m,.45),i.walk+=e*Math.min(1,Math.hypot(l,c))*u*1.65;for(let y of n.med)!i.leap&&!y.cool&&Math.abs(i.y-y.y)<2&&te(y,i)<2.05&&_t(n,i,y,i.y+.9,y.y+.55)&&(i.hp<Nr||i.kit<4||i.frags<2||!i.charges&&!n.bombs.some(S=>S.i===i.i&&S.sticky))&&(i.hp=Nr,i.kit=4,i.frags=2,n.bombs.some(S=>S.i===i.i&&S.sticky)||(i.charges=1),y.cool=23,$e(n,"message",i.i,{text:"Health and devices restored"}))}n.whistle.owner===-1&&te(i,n.whistle)<2.3&&Math.abs(i.y-n.whistle.y)<2.5&&i.ride<0&&(n.whistle.owner=i.i,$e(n,"message",i.i,{text:"Secret whistle found \u2022 Call the Yeti"})),n.time-i.last>13&&!n.squad.some(b=>b.healing&&b.patient===i.i)&&(i.hp=Math.min(Nr,i.hp+e*3));let p=i.ride<0?Ge(r.lean||0,-1,1):0,_=i.lean+(p-i.lean)*Math.min(1,e*15);if(Math.abs(_)<.005)i.lean=0;else{let b=Math.sign(_);i.lean=b*yi(n,i.x,wt(i),i.z,b*Math.cos(i.yaw),0,b*Math.sin(i.yaw),Math.abs(_)*.5,.17)/.5}i.knife?(r.fire||r.seq>i.seq)&&!i.cd&&!i.freeze&&!i.leap&&Ku(n,i,r,zn,$e,ui):o===5?Bv(n,i,Ju(n,i,Ln(n,i,!0,!0)),r,e):(r.fire||r.seq>i.seq)&&!i.reload&&!i.cd&&i.clips[o]>0&&(i.seq=r.seq||0,Uv(n,i,r))}n.win>=0||(yp(n,e,{log:$e,damage:zn,destroy:io}),!(n.win>=0)&&(Gv(n,e),Ov(n,e),n.traps=n.traps.filter(i=>{if(i.arm-=e,i.life-=e,i.life<=0)return!1;let r=Ln(n,i);return i.type===4||i.type===3?!0:i.arm<=0&&!r.dead&&!r.air&&!r.shield&&te(i,r)<(i.type===1?9:3.6)&&Math.abs(i.y-r.y)<2&&_t(n,i,r,i.y+.32,wt(r))?(i.type===1?(r.scan=9,r.blend=0,zn(n,r.i,12,i.i,"Tracker beacon",i)):i.type===2?(r.freeze=3,r.camo=r.blend=0,zn(n,r.i,24,i.i,"Ice trap",i)):(r.slow=3.2,zn(n,r.i,58,i.i,"Arc snare")),$e(n,"pulse",i.i,{x:i.x,y:i.y,z:i.z,type:i.type}),!1):!0}),vp(n,e,$e),Yu(n,e)))}}var so=[{name:"Relaxed",reaction:1.05,track:.35,error:.042,floor:.62,spread:.038,burst:.18,pause:2.42,range:74},{name:"Regular",reaction:.66,track:.22,error:.024,floor:.35,spread:.021,burst:.29,pause:2.14,range:104},{name:"Veteran",reaction:.34,track:.12,error:.014,floor:.19,spread:.012,burst:.41,pause:1.94,range:145}];function Ep(n){let[e,t]=n.players,i=n.time,r=te(e,t),s=so[n.level]||so[0];if(t.dead||e.dead||i<0)return n.lock=null,{bot:!0,yaw:t.yaw};if(Hn(n,t))return n.lock=n.sky=n.spotted=null,{bot:!0,yaw:t.yaw,pitch:t.pitch,m:1};let o=n.fires.find(u=>u.i!==t.i&&Hi(u,t));if(o&&!En(n,t))return{bot:!0,yaw:t.z>o.z?Math.PI:0,m:1};let a=to(n,t);if(a&&a.shots[0].at-i<.6+(n.level||0)*.55&&!En(n,t))return n.lock=null,{bot:!0,yaw:te(t,a)<.1?t.yaw:Gt(a,t),m:1};for(let[u,p]of n.doors.entries())!p.open&&Math.abs(p.base-t.y)<1.5&&te(p,t)<2.8&&Rp(n,u,t);let l=n.squad.find(u=>u.i===0&&u.hp&&!u.air&&te(u,t)<50&&_t(n,t,u,wt(t),u.y+1.25));if(l&&(Ur(t,e)||te(t,l)<r||!_t(n,t,e,wt(t),wt(e)))){n.lock=null;let u=Gt(t,l),p=t.yaw+Ge(en(u-t.yaw),-.061,.061);return{bot:!0,launch:t.launcher,yaw:p,pitch:Math.atan2(l.y+1.21-wt(t),te(t,l)),fire:Math.abs(en(p-u))<.04&&i%1.42<.21,scatter:s.error}}let c=n.yeti;if(c?.owner===0&&c.hp&&te(t,c)<34&&_t(n,t,c,wt(t),c.y+1.6)){n.lock=null,n.spotted??(n.spotted=i);let u=t.yaw+Ge(en(Gt(t,c)-t.yaw),-.064,.064);return{bot:!0,launch:t.launcher,yaw:u,pitch:Math.atan2(c.y+1.6-wt(t),te(t,c)),fire:i>n.spotted+s.reaction&&Math.abs(en(u-Gt(t,c)))<.12&&(i-n.spotted)%1.3<.31,scatter:s.error*1.6}}if(n.spotted=null,e.air&&r<s.range+26&&_t(n,t,e,wt(t),wt(e))){n.lock=null,n.sky??(n.sky=i);let u=t.yaw+Ge(en(Gt(t,e)-t.yaw),-.045,.045);return{bot:!0,launch:!t.launcher,yaw:u,pitch:Math.atan2(wt(e)-wt(t),r),fire:i-n.sky>s.reaction*3+.8}}if(n.sky=null,t.launcher)return{bot:!0,launch:!0,yaw:t.yaw};if(r<s.range&&!Ur(t,e)&&_t(n,t,e,wt(t),wt(e))){n.lock||(n.lock={fireAt:i+s.reaction+Math.random()*.28,sampleAt:i});let u=n.lock;if(i>=u.sampleAt){let b=s.error+s.floor/Math.max(2,r);u.yaw=Gt(t,e)+(Math.random()*2-1)*b,u.pitch=Math.atan2(wt(e)-wt(t)-(e.prone?.12:e.low?.23:.43),r)+(Math.random()*2-1)*b*.55,u.sampleAt=i+s.track,n.target={x:e.x,z:e.z},n.expire=i+15}let p=t.yaw+Ge(en(u.yaw-t.yaw),-.061,.061),_=i>=u.fireAt&&(i-u.fireAt)%s.pause<s.burst&&Math.abs(en(p-u.yaw))<.04&&!e.shield;return{bot:!0,yaw:p,pitch:u.pitch,m:r>25?1:r<7?-.5:0,s:Math.cos(i*1.8)*.6,fire:_,scatter:s.spread+.28/Math.max(2,r)}}if(n.lock=null,Fc(t,e)&&!n.target)return{bot:!0,yaw:t.yaw,m:.38};if(n.hold)return te(t,Bn)<8?{bot:!0,yaw:Gt(t,e)}:(i>=(n.think??-4)&&(n.dir=pr(n,t,Bn),n.think=i+.16),{bot:!0,yaw:n.dir,m:1});e.ping&&i-e.ping.at<1.5&&(n.target=e.ping,n.expire=i+40);let f=n.traps.find(u=>u.i===0&&u.type===3&&u.arm<0&&te(u,t)<90);if(f&&te(f,t)>3?(n.target=f,n.expire=i+5):f&&(f.life=0),!n.target||te(t,n.target)<2||i>n.expire){let u=[[0,0],[0,186],[-27,43],[-27,172],[45,135],[48,39],[0,186]],[p,_]=u[n.index||0];n.index=((n.index||0)+1)%u.length,n.target={x:p,z:_},n.expire=i+39}return i>=(n.think??-4)&&(n.dir=pr(n,t,n.target),n.think=i+.16),{bot:!0,yaw:n.dir,m:1}}var xc=["Rush","Rappel","Camo","Armour"],Cp=["Sprint at high speed for 7s","Rappel within 12 m of a tower, crane or bunker. Hold still in snow for 1.25s to blend in.","Blend into snow for 10s","Absorb 50% damage for 8s"];function yc(n,e){if(e.climb)return{label:(e.climb.down?"Descending":e.climb.rope?"Rappelling":"Climbing")+" \xB7 "+Math.floor(100*e.climb.elapsed/e.climb.duration)+"%"};if(e.mounted||e.leap)return{};if(e.ride>=0)return{label:e.air?"Land":"Exit"};if(e.roof<0){let i=Ou(n,e);if(i)return{pickup:i,label:i.k===10?"Fit Polar 16\xD7":"Take "+gn[i.k].name};let r=n.doors.findIndex(o=>!o.broken&&Math.abs(e.y-o.base)<1.5&&te(o,e)<3.3);if(r>=0)return{door:r,label:n.doors[r].open?"Close door":"Open door"};let s=n.vehicles[mc(n,e)];if(s)return{label:dr[s.type]}}if($n(n,e)&&e.y<4)return{};let t=lu(n,e);if(t){let i=t.n,r=n.roofs[i];return{roof:i,route:t,label:t.hatch?t.down?"Enter hatch":"Roof hatch":t.down?"Descend":r.building?"Climb roof":r.tower?"Climb sniper tower":r.crane?"Climb crane":"Climb bunker"}}return{}}function Rp(n,e,t){let i=n.doors[e];if(!i.broken){if(i.open&&[...n.players,...n.vehicles,...n.squad,n.yeti].some(r=>r&&!r.dead&&!r.respawn&&Math.abs(i.base-r.y)<2.6&&Math.abs(i.x-r.x)<i.w+.6&&Math.abs(i.z-r.z)<i.d+.6)){$e(n,"message",t.i,{text:"Doorway occupied"});return}if(i.open=!i.open,$e(n,"door",t.i,{x:i.x,z:i.z}),!!i.open)for(let r of n.traps)r.door===e&&r.arm<=0&&!ze(r.i,t.i)&&(zn(n,t.i,70,r.i,"Door charge"),t.slow=2.4,r.life=0,$e(n,"pulse",r.i,{x:r.x,y:r.y,z:r.z,type:r.type}))}}function _p(n,e,t){return fc(e,uc(n,e,t))}function zv(n,e){let t=i=>$e(n,"message",e.i,{text:i});if(e.air){let i=n.vehicles[e.ride];if(!i.flares)return t("Flares spent \xB7 Break sight");i.flares=0,i.jam=n.time+3,i.fxX=i.x,i.fxY=i.y+1,i.fxZ=i.z,i.fxYaw=e.yaw;let r={x:e.x,y:e.y+1,z:e.z,yaw:e.yaw};$e(n,"flares",e.i,r);for(let s of n.players)s.lockTarget===e.i&&(s.lock=0);for(let s of n.rockets)if(s.target===e.i&&s.ride===e.ride&&!s.decoy){let o=s.i%4<2?1:-1;s.decoy={x:e.x+Math.cos(e.yaw)*o*11,y:e.y-5,z:e.z+Math.sin(e.yaw)*o*11},s.life=Math.min(1.55,s.life)}return t("Flares out \xB7 Lock broken for 3s")}if(e.ride>=0)return t("Exit vehicle to use your skill");if(e.gun===1){if(fc(e,lu(n,e,!0)))return;let i=n.roofs.reduce((s,o)=>te(o,e)<te(s,e)?o:s),r=Math.hypot(Math.max(0,Math.abs(e.x-i.x)-(i.crane?1.5:7)),Math.max(0,Math.abs(e.z-i.z)-(i.crane?2:5.35)));return t(r<=12?"Move outside to a clear side of the "+au(i):"Nearest "+au(i)+" \xB7 "+Math.ceil(r)+" m \xB7 Get within 12 m")}else{if(e.cool)return t("Skill ready in "+Math.ceil(e.cool)+"s");e.gun===0&&(e.rush=7),e.gun===2&&(e.camo=10),e.gun===3&&(e.armour=8),e.cool=23,t(xc[e.gun]+" active")}}function Pp(n){let e=[[18,133],[-48,94],[-29,66],[3,77],[54,119],[11,151],[39,81],[-11,108]].filter(([s,o])=>!zt(n,s,o,1.2)),[t,i]=e[Math.floor(Math.random()*e.length)],r=Math.random()<.5?-1:1;return t*=r,i*=r,{x:t,z:i,y:it(t,i,n.map),owner:-1,next:0}}function kv(n,e){if(n.whistle.owner!==e.i)return;let t=Ln(n,e);if(t.dead)return;let{x:i,z:r}=n.caves[1];n.yeti={x:i,z:r,y:it(i,r,n.map),yaw:Gt({x:i,z:r},t),owner:e.i,target:t.i,roof:-1,walk:0,life:52,hp:120,cd:0,wake:1.6,hit:0,swing:0},n.whistle={owner:-2,next:n.time+62},n.track=0,$e(n,"whistle",e.i)}function Ov(n,e){n.whistle.owner===-2&&n.time>=n.whistle.next&&(n.whistle=Pp(n));let t=n.yeti;if(!t)return;let i=n.players[t.target]||Ln(n,{...t,i:t.owner});if(t.fall){(t.fall-=e)<=0&&(n.yeti=null);return}if(i.dead||(t.life-=e)<=0){$e(n,"message",i.i,{text:"Hunt over"}),n.yeti=null;return}if(t.hit=Math.max(0,t.hit-e),t.wake=Math.max(0,t.wake-e))return;if(t.climb){cu(n,t,e);return}t.cd=Math.max(0,t.cd-e);let r=i;if(t.roof!==i.roof){if(t.roof>=0){_p(n,t,t.roof);return}let o=n.roofs[i.roof];if(r={x:o.lx,z:o.lz},te(t,r)<1.8&&_p(n,t,i.roof))return}if(n.time>=n.track){n.track=n.time+.13;for(let o of n.doors)!o.open&&Math.abs(o.base-t.y)<1.6&&te(t,o)<3&&(o.open=!0);t.yaw=t.roof>=0?Gt(t,r):pr(n,t,r)}let s=()=>te(t,i)<3.35&&Math.abs(t.y-i.y)<2.6&&_t(n,t,i,t.y+1.42,wt(i))&&!i.air;if(t.swing)t.swing=Math.max(0,t.swing-e),t.swing||(s()&&zn(n,i.i,33,t.owner,"Yeti"),t.cd=1.25);else if(s())t.cd||(t.swing=.67);else{let o=e*11.5;pc(n,t,o*Math.sin(t.yaw),-o*Math.cos(t.yaw),.45),t.walk+=e*11}}var qn=16;function En(n,e){return n.ceilings.some(t=>(t.k==="roof"||t.k==="vault")&&wt(e)<t.base&&Math.abs(e.x-t.x)<=t.w&&Math.abs(e.z-t.z)<=t.d)}function Bv(n,e,t,i,r){let s=Fr(e),o=te(s,t),a=Math.atan2(wt(t)-wt(e),o);e.lockTarget!==t.i&&(e.lock=0),e.lockTarget=t.i;let l=!Hn(n,e)&&t.air&&!(n.vehicles[t.ride]?.jam>n.time)&&o<195&&Math.abs(en(e.yaw-Gt(s,t)))<.18&&Math.abs(e.pitch-a)<.18&&_t(n,s,t,wt(e),wt(t));e.lock=l&&!e.reload&&!e.cd?Math.min(1,e.lock+r/(i.bot?2.3:.82)):0,e.lock===1&&i.fire&&(e.seq=i.seq||0,e.camo=e.shield=e.clips[5]=e.lock=0,e.cd=.6,e.shot=.125,n.rockets.push({i:e.i,x:s.x,z:s.z,y:wt(e),life:5,target:t.i,ride:t.ride,flight:t.flight}),$e(n,"launch",e.i))}function Gv(n,e){Zu(n,e,{damage:zn,eye:wt,log:$e,concealed:Ur,sheltered:En}),pp(n,e,{log:$e,damage:zn,eye:wt,concealed:Ur,whiteout:Hn,sheltered:En,destroy:io,maxHP:Nr}),n.barrages=n.barrages.filter(t=>{for(;t.shots[t.landed]?.at<=n.time;){let i=t.shots[t.landed++];[...n.huts,...n.halls].some(s=>!s.hp&&Math.abs(s.x-i.x)<s.w+.21&&Math.abs(s.z-i.z)<s.d+.21)&&(i.y=it(i.x,i.z,n.map)),$e(n,"blast",t.i,{x:i.x,y:i.y,z:i.z,round:t.landed});let r=s=>Math.max(0,Math.round(114-13*Math.hypot(te(s,i),s.y-i.y)));for(let s of n.players)!ze(t.i,s.i)&&r(s)&&!En(n,s)&&_t(n,i,s,i.y+.72,wt(s))&&zn(n,s.i,r(s),t.i,"Artillery");for(let s of n.squad)!ze(s.i,t.i)&&r(s)&&!En(n,s)&&_t(n,i,s,i.y+.72,s.y+1)&&ui(n,s,r(s),$e);for(let s of n.vehicles)s.driver<0&&!s.respawn&&r(s)&&_t(n,i,s,i.y+.72,s.y+.8)&&(s.hp=Math.max(0,s.hp-r(s)),s.hp||io(n,s,t.i));fs(n,i,80,2.6,t.i,$e);for(let s of n.traps)te(s,i)<5&&Math.abs(s.y-i.y)<3&&(s.life=0)}return t.landed<t.shots.length}),n.rockets=n.rockets.filter(t=>{if(t.decoy){let l=t.decoy,c=Math.hypot(te(t,l),l.y-t.y),h=Math.min(1,e*61/Math.max(.01,c));for(let f of["x","y","z"])t[f]+=(l[f]-t[f])*h;return c<=2||(t.life-=e)<=0?($e(n,"burst",t.i,{x:t.x,y:t.y,z:t.z}),!1):!0}let i=n.vehicles[t.ride],r=t.target>=100?{...i,air:!!i?.patrol,ride:t.ride,flight:i?.patrol?.since}:n.players[t.target??1-t.i],s=Math.hypot(te(t,r),wt(r)-t.y),o=Math.min(1,e*61/Math.max(s,.01)),a={x:t.x+(r.x-t.x)*o,y:t.y+(wt(r)-t.y)*o,z:t.z+(r.z-t.z)*o};return!r.air||t.ride!==r.ride||t.flight!==r.flight||(t.life-=e)<=0||!_t(n,t,a,t.y,a.y)?($e(n,"burst",t.i,{x:t.x,y:t.y,z:t.z}),!1):(Object.assign(t,a),s<=2?(t.target>=100?(i.hp=Math.max(0,i.hp-gn[5].power),$e(n,"burst",t.i,a),i.hp||io(n,i,t.i)):zn(n,r.i,gn[5].power,t.i,gn[5].name),!1):!0)}),n.storms=n.storms.filter(t=>{if(t.timer-=e,lp(n,t,e,En),t.pulses<4&&t.timer<=-1.15*t.pulses){t.pulses++;for(let i of n.players)!ze(i.i,t.i)&&!i.dead&&!i.shield&&te(t,i)<qn&&!En(n,i)&&(i.slow=.32,i.lock=0,zn(n,i.i,32,t.i,"Blizzard strike"))}return t.timer>-4})}function Ip(){let n,e,t,i=0,r=new Uint8Array(512);return(s,o)=>{if(e!==o&&(n?.disconnect(),t?.disconnect(),t=n=null,e=o,i=0,s&&o))try{n=s.createMediaStreamSource(o),t=s.createAnalyser(),t.fftSize=r.length,n.connect(t)}catch{t=null}if(!t)return 0;t.getByteTimeDomainData(r);let a=0;for(let l of r)a+=(l-128)**2;return i=Math.min(1,Math.max(i*.82,(Math.sqrt(a/r.length)-.55)/10)),i}}function Lp(){let n=[Ip(),Ip()],e=0;return(t,i,r)=>{if(i&&r<e)return;e=r+64;let s=i?.voice,o=document.getElementById("mic"),a=document.getElementById("levels"),l=s?.state||"Mic off";o.textContent!==l&&(o.textContent=l),o.classList.toggle("talking",l==="Voice live"),o.classList.toggle("blocked",l==="Enable audio"||l==="Join voice"),a.hidden=!s?.local;for(let c=0;c<2;c++){let h=n[c](t,c?s?.other:s?.local);a.children[c].style.setProperty("--signal",Math.round(100*h)+"%")}}}function Dp(){let n=null,e=1,t=[];return(i,r,s)=>{for(;t.length&&i-t[0].at>=10;)t.shift();if(s.dead||s.ride>=0||s.climb)n=null;else if(!n||s.life!==n.life||te(s,n)>4||Math.abs(s.y-n.y)>1.35)n={x:s.x,y:s.y,z:s.z,life:s.life};else{let o=te(n,s);for(;o>=.85;){let a=(s.x-n.x)/o,l=(s.z-n.z)/o;n.x+=a*.85,n.z+=l*.85,n.y+=(s.y-n.y)*.85/o,t.push({x:n.x-l*.14*e,z:n.z+a*.14*e,y:n.y,yaw:Math.atan2(a,-l),at:i,roof:s.roof>=0}),e=-e,o-=.85,t.length>128&&t.shift()}}return r.ir&&!r.dead?t.filter(o=>Math.hypot(o.y-r.y,te(r,o))<36):[]}}function Np(n,e){return n.i%2!==e%2&&n.type===3&&n.arm<=0&&-n.arm%3<1.6}var Up={name:"ECDSA",namedCurve:"P-256"},Fp={name:"ECDSA",hash:"SHA-256"},hu=n=>new TextEncoder().encode(n),ss=n=>btoa(String.fromCharCode(...new Uint8Array(n))).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,""),uu=n=>Uint8Array.from(atob(n.replace(/-/g,"+").replace(/_/g,"/")),e=>e.charCodeAt(0)),Vv=n=>crypto.getRandomValues(new Uint8Array(n));async function Hv(n,e){let t=await crypto.subtle.importKey("raw",hu(n),"PBKDF2",!1,["deriveKey"]);return crypto.subtle.deriveKey({name:"PBKDF2",hash:"SHA-256",iterations:6e5,salt:e},t,{name:"AES-GCM",length:256},!1,["encrypt","decrypt"])}async function zp(n){let e=new Uint8Array(await crypto.subtle.digest("SHA-256",hu("classic-room-1/"+n))),t=i=>Array.from(i,r=>r.toString(16).padStart(2,"0")).join("");return{pub:n,id:"wo-club-"+t(e.slice(0,16)),proof:t(e.slice(16))}}async function kp(n,e){let t=uu(n);if(t.length!==140||!/^\d{4}$/.test(e))throw Error("Invalid card or PIN");let i=await Hv(e,t.slice(0,16)),r=new Uint8Array(await crypto.subtle.decrypt({name:"AES-GCM",iv:t.slice(16,28)},i,t.slice(28))),s={kty:"EC",crv:"P-256",x:ss(r.slice(0,32)),y:ss(r.slice(32,64)),d:ss(r.slice(64))},o=await crypto.subtle.importKey("jwk",s,Up,!1,["sign"]);return{...await zp(ss(r.slice(0,64))),signer:o}}async function Op(n){let e=uu(n);if(e.length!==64||ss(e)!==n)throw Error("Invalid guest card");let t=await crypto.subtle.importKey("raw",new Uint8Array([4,...e]),Up,!1,["verify"]);return{...await zp(n),verifier:t}}var Bp=(n,e,t)=>hu((t==="last-stand"?"whiteout-basin-1/":"whiteout-lobby-1/")+n+"/"+e),Gp={secure:!0,config:{iceServers:[{urls:"stun:stun.l.google.com:19302"},{urls:"stun:stun.cloudflare.com:3478"}]}};function Vp(n,e,t,i="whiteout"){let r,s=!1,o,a;function l(){clearTimeout(o),clearTimeout(a);let h=r;r=null,h?.destroy()}function c(){if(s)return;let h,f=u=>{s||r!==h||(l(),t(u?.type==="unavailable-id"?"Room in use. Close the other host tab. Retrying\u2026":"Restoring friend link\u2026"),o=setTimeout(c,3800))};try{h=r=new Peer(n.id,Gp)}catch{t("Room unavailable. Reopen in Safari.");return}a=setTimeout(f,15e3),h.on("open",()=>{h===r&&(clearTimeout(a),t("Friend link active"))}),h.on("error",u=>{(!h.open||h.disconnected||u.type==="unavailable-id")&&f(u)}),h.on("close",f),h.on("disconnected",f),h.on("connection",u=>{if(h!==r||u.metadata?.proof!==n.proof||!/^[\w-]{22}$/.test(u.metadata?.nonce||""))return u.close();let p=setTimeout(()=>u.close(),12e3);u.on("close",()=>clearTimeout(p)),u.on("error",()=>u.close()),u.on("open",async()=>{try{let _=ss(await crypto.subtle.sign(Fp,n.signer,Bp(u.metadata.nonce,e,i)));r===h&&u.open&&u.send({key:e,signature:_,mode:i})}catch{u.close()}})})}return c(),()=>{s=!0,l()}}function Hp(n,e,t){let i,r=!1,s,o;function a(){clearTimeout(s),clearTimeout(o);let h=i;i=null,h?.destroy()}function l(){r=!0,a()}function c(){if(r)return;let h,f=ss(Vv(16)),u=p=>{r||h!==i||(a(),e(p?.type==="peer-unavailable"?"Waiting for the host to open the lobby\u2026":"Looking for the room again\u2026"),s=setTimeout(c,5500))};try{h=i=new Peer(void 0,Gp)}catch{e("Connection unavailable. Reopen in Safari.");return}o=setTimeout(u,16e3),h.on("error",u),h.on("close",u),h.on("disconnected",u),h.on("open",()=>{if(h!==i)return;let p;try{p=h.connect(n.id,{serialization:"json",reliable:!0,metadata:{nonce:f,proof:n.proof}})}catch{return u()}if(!p)return u();p.on("error",u),p.on("close",u),p.on("data",async _=>{if(h===i)try{if(!/^[a-f0-9]{32}$/.test(_?.key)||!/^[\w-]{86}$/.test(_.signature))return u();let b=_.mode??"whiteout";if(b!=="whiteout"&&b!=="last-stand")return u();let m=await crypto.subtle.verify(Fp,n.verifier,uu(_.signature),Bp(f,_.key,b));if(h!==i)return;if(!m)return u();l(),t(_.key,b)}catch{u()}})})}return c(),l}var Wp=(function(){var n=function(S,M){var w=236,x=17,v=S,d=t[M],g=null,T=0,E=null,A=[],R={},D=function(W,J){T=v*4+17,g=(function(Z){for(var X=new Array(Z),oe=0;oe<Z;oe+=1){X[oe]=new Array(Z);for(var _e=0;_e<Z;_e+=1)X[oe][_e]=null}return X})(T),C(0,0),C(T-7,0),C(0,T-7),U(),N(),H(W,J),v>=7&&G(W),E==null&&(E=Ie(v,d,A)),re(E,J)},C=function(W,J){for(var Z=-1;Z<=7;Z+=1)if(!(W+Z<=-1||T<=W+Z))for(var X=-1;X<=7;X+=1)J+X<=-1||T<=J+X||(0<=Z&&Z<=6&&(X==0||X==6)||0<=X&&X<=6&&(Z==0||Z==6)||2<=Z&&Z<=4&&2<=X&&X<=4?g[W+Z][J+X]=!0:g[W+Z][J+X]=!1)},L=function(){for(var W=0,J=0,Z=0;Z<8;Z+=1){D(!0,Z);var X=r.getLostPoint(R);(Z==0||W>X)&&(W=X,J=Z)}return J},N=function(){for(var W=8;W<T-8;W+=1)g[W][6]==null&&(g[W][6]=W%2==0);for(var J=8;J<T-8;J+=1)g[6][J]==null&&(g[6][J]=J%2==0)},U=function(){for(var W=r.getPatternPosition(v),J=0;J<W.length;J+=1)for(var Z=0;Z<W.length;Z+=1){var X=W[J],oe=W[Z];if(g[X][oe]==null)for(var _e=-2;_e<=2;_e+=1)for(var ve=-2;ve<=2;ve+=1)_e==-2||_e==2||ve==-2||ve==2||_e==0&&ve==0?g[X+_e][oe+ve]=!0:g[X+_e][oe+ve]=!1}},G=function(W){for(var J=r.getBCHTypeNumber(v),Z=0;Z<18;Z+=1){var X=!W&&(J>>Z&1)==1;g[Math.floor(Z/3)][Z%3+T-8-3]=X}for(var Z=0;Z<18;Z+=1){var X=!W&&(J>>Z&1)==1;g[Z%3+T-8-3][Math.floor(Z/3)]=X}},H=function(W,J){for(var Z=d<<3|J,X=r.getBCHTypeInfo(Z),oe=0;oe<15;oe+=1){var _e=!W&&(X>>oe&1)==1;oe<6?g[oe][8]=_e:oe<8?g[oe+1][8]=_e:g[T-15+oe][8]=_e}for(var oe=0;oe<15;oe+=1){var _e=!W&&(X>>oe&1)==1;oe<8?g[8][T-oe-1]=_e:oe<9?g[8][15-oe-1+1]=_e:g[8][15-oe-1]=_e}g[T-8][8]=!W},re=function(W,J){for(var Z=-1,X=T-1,oe=7,_e=0,ve=r.getMaskFunction(J),B=T-1;B>0;B-=2)for(B==6&&(B-=1);;){for(var K=0;K<2;K+=1)if(g[X][B-K]==null){var fe=!1;_e<W.length&&(fe=(W[_e]>>>oe&1)==1);var ge=ve(X,B-K);ge&&(fe=!fe),g[X][B-K]=fe,oe-=1,oe==-1&&(_e+=1,oe=7)}if(X+=Z,X<0||T<=X){X-=Z,Z=-Z;break}}},ce=function(W,J){for(var Z=0,X=0,oe=0,_e=new Array(J.length),ve=new Array(J.length),B=0;B<J.length;B+=1){var K=J[B].dataCount,fe=J[B].totalCount-K;X=Math.max(X,K),oe=Math.max(oe,fe),_e[B]=new Array(K);for(var ge=0;ge<_e[B].length;ge+=1)_e[B][ge]=255&W.getBuffer()[ge+Z];Z+=K;var We=r.getErrorCorrectPolynomial(fe),St=o(_e[B],We.getLength()-1),kt=St.mod(We);ve[B]=new Array(We.getLength()-1);for(var ge=0;ge<ve[B].length;ge+=1){var st=ge+kt.getLength()-ve[B].length;ve[B][ge]=st>=0?kt.getAt(st):0}}for(var se=0,ge=0;ge<J.length;ge+=1)se+=J[ge].totalCount;for(var Ve=new Array(se),He=0,ge=0;ge<X;ge+=1)for(var B=0;B<J.length;B+=1)ge<_e[B].length&&(Ve[He]=_e[B][ge],He+=1);for(var ge=0;ge<oe;ge+=1)for(var B=0;B<J.length;B+=1)ge<ve[B].length&&(Ve[He]=ve[B][ge],He+=1);return Ve},Ie=function(W,J,Z){for(var X=a.getRSBlocks(W,J),oe=l(),_e=0;_e<Z.length;_e+=1){var ve=Z[_e];oe.put(ve.getMode(),4),oe.put(ve.getLength(),r.getLengthInBits(ve.getMode(),W)),ve.write(oe)}for(var B=0,_e=0;_e<X.length;_e+=1)B+=X[_e].dataCount;if(oe.getLengthInBits()>B*8)throw"code length overflow. ("+oe.getLengthInBits()+">"+B*8+")";for(oe.getLengthInBits()+4<=B*8&&oe.put(0,4);oe.getLengthInBits()%8!=0;)oe.putBit(!1);for(;!(oe.getLengthInBits()>=B*8||(oe.put(w,8),oe.getLengthInBits()>=B*8));)oe.put(x,8);return ce(oe,X)};R.addData=function(W,J){J=J||"Byte";var Z=null;switch(J){case"Numeric":Z=c(W);break;case"Alphanumeric":Z=h(W);break;case"Byte":Z=f(W);break;case"Kanji":Z=u(W);break;default:throw"mode:"+J}A.push(Z),E=null},R.isDark=function(W,J){if(W<0||T<=W||J<0||T<=J)throw W+","+J;return g[W][J]},R.getModuleCount=function(){return T},R.make=function(){if(v<1){for(var W=1;W<40;W++){for(var J=a.getRSBlocks(W,d),Z=l(),X=0;X<A.length;X++){var oe=A[X];Z.put(oe.getMode(),4),Z.put(oe.getLength(),r.getLengthInBits(oe.getMode(),W)),oe.write(Z)}for(var _e=0,X=0;X<J.length;X++)_e+=J[X].dataCount;if(Z.getLengthInBits()<=_e*8)break}v=W}D(!1,L())},R.createTableTag=function(W,J){W=W||2,J=typeof J>"u"?W*4:J;var Z="";Z+='<table style="',Z+=" border-width: 0px; border-style: none;",Z+=" border-collapse: collapse;",Z+=" padding: 0px; margin: "+J+"px;",Z+='">',Z+="<tbody>";for(var X=0;X<R.getModuleCount();X+=1){Z+="<tr>";for(var oe=0;oe<R.getModuleCount();oe+=1)Z+='<td style="',Z+=" border-width: 0px; border-style: none;",Z+=" border-collapse: collapse;",Z+=" padding: 0px; margin: 0px;",Z+=" width: "+W+"px;",Z+=" height: "+W+"px;",Z+=" background-color: ",Z+=R.isDark(X,oe)?"#000000":"#ffffff",Z+=";",Z+='"/>';Z+="</tr>"}return Z+="</tbody>",Z+="</table>",Z},R.createSvgTag=function(W,J,Z,X){var oe={};typeof arguments[0]=="object"&&(oe=arguments[0],W=oe.cellSize,J=oe.margin,Z=oe.alt,X=oe.title),W=W||2,J=typeof J>"u"?W*4:J,Z=typeof Z=="string"?{text:Z}:Z||{},Z.text=Z.text||null,Z.id=Z.text?Z.id||"qrcode-description":null,X=typeof X=="string"?{text:X}:X||{},X.text=X.text||null,X.id=X.text?X.id||"qrcode-title":null;var _e=R.getModuleCount()*W+J*2,ve,B,K,fe,ge="",We;for(We="l"+W+",0 0,"+W+" -"+W+",0 0,-"+W+"z ",ge+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',ge+=oe.scalable?"":' width="'+_e+'px" height="'+_e+'px"',ge+=' viewBox="0 0 '+_e+" "+_e+'" ',ge+=' preserveAspectRatio="xMinYMin meet"',ge+=X.text||Z.text?' role="img" aria-labelledby="'+ke([X.id,Z.id].join(" ").trim())+'"':"",ge+=">",ge+=X.text?'<title id="'+ke(X.id)+'">'+ke(X.text)+"</title>":"",ge+=Z.text?'<description id="'+ke(Z.id)+'">'+ke(Z.text)+"</description>":"",ge+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',ge+='<path d="',K=0;K<R.getModuleCount();K+=1)for(fe=K*W+J,ve=0;ve<R.getModuleCount();ve+=1)R.isDark(K,ve)&&(B=ve*W+J,ge+="M"+B+","+fe+We);return ge+='" stroke="transparent" fill="black"/>',ge+="</svg>",ge},R.createDataURL=function(W,J){W=W||2,J=typeof J>"u"?W*4:J;var Z=R.getModuleCount()*W+J*2,X=J,oe=Z-J;return y(Z,Z,function(_e,ve){if(X<=_e&&_e<oe&&X<=ve&&ve<oe){var B=Math.floor((_e-X)/W),K=Math.floor((ve-X)/W);return R.isDark(K,B)?0:1}else return 1})},R.createImgTag=function(W,J,Z){W=W||2,J=typeof J>"u"?W*4:J;var X=R.getModuleCount()*W+J*2,oe="";return oe+="<img",oe+=' src="',oe+=R.createDataURL(W,J),oe+='"',oe+=' width="',oe+=X,oe+='"',oe+=' height="',oe+=X,oe+='"',Z&&(oe+=' alt="',oe+=ke(Z),oe+='"'),oe+="/>",oe};var ke=function(W){for(var J="",Z=0;Z<W.length;Z+=1){var X=W.charAt(Z);switch(X){case"<":J+="&lt;";break;case">":J+="&gt;";break;case"&":J+="&amp;";break;case'"':J+="&quot;";break;default:J+=X;break}}return J},le=function(W){var J=1;W=typeof W>"u"?J*2:W;var Z=R.getModuleCount()*J+W*2,X=W,oe=Z-W,_e,ve,B,K,fe,ge={"\u2588\u2588":"\u2588","\u2588 ":"\u2580"," \u2588":"\u2584","  ":" "},We={"\u2588\u2588":"\u2580","\u2588 ":"\u2580"," \u2588":" ","  ":" "},St="";for(_e=0;_e<Z;_e+=2){for(B=Math.floor((_e-X)/J),K=Math.floor((_e+1-X)/J),ve=0;ve<Z;ve+=1)fe="\u2588",X<=ve&&ve<oe&&X<=_e&&_e<oe&&R.isDark(B,Math.floor((ve-X)/J))&&(fe=" "),X<=ve&&ve<oe&&X<=_e+1&&_e+1<oe&&R.isDark(K,Math.floor((ve-X)/J))?fe+=" ":fe+="\u2588",St+=W<1&&_e+1>=oe?We[fe]:ge[fe];St+=`
`}return Z%2&&W>0?St.substring(0,St.length-Z-1)+Array(Z+1).join("\u2580"):St.substring(0,St.length-1)};return R.createASCII=function(W,J){if(W=W||1,W<2)return le(J);W-=1,J=typeof J>"u"?W*2:J;var Z=R.getModuleCount()*W+J*2,X=J,oe=Z-J,_e,ve,B,K,fe=Array(W+1).join("\u2588\u2588"),ge=Array(W+1).join("  "),We="",St="";for(_e=0;_e<Z;_e+=1){for(B=Math.floor((_e-X)/W),St="",ve=0;ve<Z;ve+=1)K=1,X<=ve&&ve<oe&&X<=_e&&_e<oe&&R.isDark(B,Math.floor((ve-X)/W))&&(K=0),St+=K?fe:ge;for(B=0;B<W;B+=1)We+=St+`
`}return We.substring(0,We.length-1)},R.renderTo2dContext=function(W,J){J=J||2;for(var Z=R.getModuleCount(),X=0;X<Z;X++)for(var oe=0;oe<Z;oe++)W.fillStyle=R.isDark(X,oe)?"black":"white",W.fillRect(X*J,oe*J,J,J)},R};n.stringToBytesFuncs={default:function(S){for(var M=[],w=0;w<S.length;w+=1){var x=S.charCodeAt(w);M.push(x&255)}return M}},n.stringToBytes=n.stringToBytesFuncs.default,n.createStringToBytes=function(S,M){var w=(function(){for(var v=b(S),d=function(){var N=v.read();if(N==-1)throw"eof";return N},g=0,T={};;){var E=v.read();if(E==-1)break;var A=d(),R=d(),D=d(),C=String.fromCharCode(E<<8|A),L=R<<8|D;T[C]=L,g+=1}if(g!=M)throw g+" != "+M;return T})(),x=63;return function(v){for(var d=[],g=0;g<v.length;g+=1){var T=v.charCodeAt(g);if(T<128)d.push(T);else{var E=w[v.charAt(g)];typeof E=="number"?(E&255)==E?d.push(E):(d.push(E>>>8),d.push(E&255)):d.push(x)}}return d}};var e={MODE_NUMBER:1,MODE_ALPHA_NUM:2,MODE_8BIT_BYTE:4,MODE_KANJI:8},t={L:1,M:0,Q:3,H:2},i={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7},r=(function(){var S=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],M=1335,w=7973,x=21522,v={},d=function(g){for(var T=0;g!=0;)T+=1,g>>>=1;return T};return v.getBCHTypeInfo=function(g){for(var T=g<<10;d(T)-d(M)>=0;)T^=M<<d(T)-d(M);return(g<<10|T)^x},v.getBCHTypeNumber=function(g){for(var T=g<<12;d(T)-d(w)>=0;)T^=w<<d(T)-d(w);return g<<12|T},v.getPatternPosition=function(g){return S[g-1]},v.getMaskFunction=function(g){switch(g){case i.PATTERN000:return function(T,E){return(T+E)%2==0};case i.PATTERN001:return function(T,E){return T%2==0};case i.PATTERN010:return function(T,E){return E%3==0};case i.PATTERN011:return function(T,E){return(T+E)%3==0};case i.PATTERN100:return function(T,E){return(Math.floor(T/2)+Math.floor(E/3))%2==0};case i.PATTERN101:return function(T,E){return T*E%2+T*E%3==0};case i.PATTERN110:return function(T,E){return(T*E%2+T*E%3)%2==0};case i.PATTERN111:return function(T,E){return(T*E%3+(T+E)%2)%2==0};default:throw"bad maskPattern:"+g}},v.getErrorCorrectPolynomial=function(g){for(var T=o([1],0),E=0;E<g;E+=1)T=T.multiply(o([1,s.gexp(E)],0));return T},v.getLengthInBits=function(g,T){if(1<=T&&T<10)switch(g){case e.MODE_NUMBER:return 10;case e.MODE_ALPHA_NUM:return 9;case e.MODE_8BIT_BYTE:return 8;case e.MODE_KANJI:return 8;default:throw"mode:"+g}else if(T<27)switch(g){case e.MODE_NUMBER:return 12;case e.MODE_ALPHA_NUM:return 11;case e.MODE_8BIT_BYTE:return 16;case e.MODE_KANJI:return 10;default:throw"mode:"+g}else if(T<41)switch(g){case e.MODE_NUMBER:return 14;case e.MODE_ALPHA_NUM:return 13;case e.MODE_8BIT_BYTE:return 16;case e.MODE_KANJI:return 12;default:throw"mode:"+g}else throw"type:"+T},v.getLostPoint=function(g){for(var T=g.getModuleCount(),E=0,A=0;A<T;A+=1)for(var R=0;R<T;R+=1){for(var D=0,C=g.isDark(A,R),L=-1;L<=1;L+=1)if(!(A+L<0||T<=A+L))for(var N=-1;N<=1;N+=1)R+N<0||T<=R+N||L==0&&N==0||C==g.isDark(A+L,R+N)&&(D+=1);D>5&&(E+=3+D-5)}for(var A=0;A<T-1;A+=1)for(var R=0;R<T-1;R+=1){var U=0;g.isDark(A,R)&&(U+=1),g.isDark(A+1,R)&&(U+=1),g.isDark(A,R+1)&&(U+=1),g.isDark(A+1,R+1)&&(U+=1),(U==0||U==4)&&(E+=3)}for(var A=0;A<T;A+=1)for(var R=0;R<T-6;R+=1)g.isDark(A,R)&&!g.isDark(A,R+1)&&g.isDark(A,R+2)&&g.isDark(A,R+3)&&g.isDark(A,R+4)&&!g.isDark(A,R+5)&&g.isDark(A,R+6)&&(E+=40);for(var R=0;R<T;R+=1)for(var A=0;A<T-6;A+=1)g.isDark(A,R)&&!g.isDark(A+1,R)&&g.isDark(A+2,R)&&g.isDark(A+3,R)&&g.isDark(A+4,R)&&!g.isDark(A+5,R)&&g.isDark(A+6,R)&&(E+=40);for(var G=0,R=0;R<T;R+=1)for(var A=0;A<T;A+=1)g.isDark(A,R)&&(G+=1);var H=Math.abs(100*G/T/T-50)/5;return E+=H*10,E},v})(),s=(function(){for(var S=new Array(256),M=new Array(256),w=0;w<8;w+=1)S[w]=1<<w;for(var w=8;w<256;w+=1)S[w]=S[w-4]^S[w-5]^S[w-6]^S[w-8];for(var w=0;w<255;w+=1)M[S[w]]=w;var x={};return x.glog=function(v){if(v<1)throw"glog("+v+")";return M[v]},x.gexp=function(v){for(;v<0;)v+=255;for(;v>=256;)v-=255;return S[v]},x})();function o(S,M){if(typeof S.length>"u")throw S.length+"/"+M;var w=(function(){for(var v=0;v<S.length&&S[v]==0;)v+=1;for(var d=new Array(S.length-v+M),g=0;g<S.length-v;g+=1)d[g]=S[g+v];return d})(),x={};return x.getAt=function(v){return w[v]},x.getLength=function(){return w.length},x.multiply=function(v){for(var d=new Array(x.getLength()+v.getLength()-1),g=0;g<x.getLength();g+=1)for(var T=0;T<v.getLength();T+=1)d[g+T]^=s.gexp(s.glog(x.getAt(g))+s.glog(v.getAt(T)));return o(d,0)},x.mod=function(v){if(x.getLength()-v.getLength()<0)return x;for(var d=s.glog(x.getAt(0))-s.glog(v.getAt(0)),g=new Array(x.getLength()),T=0;T<x.getLength();T+=1)g[T]=x.getAt(T);for(var T=0;T<v.getLength();T+=1)g[T]^=s.gexp(s.glog(v.getAt(T))+d);return o(g,0).mod(v)},x}var a=(function(){var S=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],M=function(v,d){var g={};return g.totalCount=v,g.dataCount=d,g},w={},x=function(v,d){switch(d){case t.L:return S[(v-1)*4+0];case t.M:return S[(v-1)*4+1];case t.Q:return S[(v-1)*4+2];case t.H:return S[(v-1)*4+3];default:return}};return w.getRSBlocks=function(v,d){var g=x(v,d);if(typeof g>"u")throw"bad rs block @ typeNumber:"+v+"/errorCorrectionLevel:"+d;for(var T=g.length/3,E=[],A=0;A<T;A+=1)for(var R=g[A*3+0],D=g[A*3+1],C=g[A*3+2],L=0;L<R;L+=1)E.push(M(D,C));return E},w})(),l=function(){var S=[],M=0,w={};return w.getBuffer=function(){return S},w.getAt=function(x){var v=Math.floor(x/8);return(S[v]>>>7-x%8&1)==1},w.put=function(x,v){for(var d=0;d<v;d+=1)w.putBit((x>>>v-d-1&1)==1)},w.getLengthInBits=function(){return M},w.putBit=function(x){var v=Math.floor(M/8);S.length<=v&&S.push(0),x&&(S[v]|=128>>>M%8),M+=1},w},c=function(S){var M=e.MODE_NUMBER,w=S,x={};x.getMode=function(){return M},x.getLength=function(g){return w.length},x.write=function(g){for(var T=w,E=0;E+2<T.length;)g.put(v(T.substring(E,E+3)),10),E+=3;E<T.length&&(T.length-E==1?g.put(v(T.substring(E,E+1)),4):T.length-E==2&&g.put(v(T.substring(E,E+2)),7))};var v=function(g){for(var T=0,E=0;E<g.length;E+=1)T=T*10+d(g.charAt(E));return T},d=function(g){if("0"<=g&&g<="9")return g.charCodeAt(0)-48;throw"illegal char :"+g};return x},h=function(S){var M=e.MODE_ALPHA_NUM,w=S,x={};x.getMode=function(){return M},x.getLength=function(d){return w.length},x.write=function(d){for(var g=w,T=0;T+1<g.length;)d.put(v(g.charAt(T))*45+v(g.charAt(T+1)),11),T+=2;T<g.length&&d.put(v(g.charAt(T)),6)};var v=function(d){if("0"<=d&&d<="9")return d.charCodeAt(0)-48;if("A"<=d&&d<="Z")return d.charCodeAt(0)-65+10;switch(d){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+d}};return x},f=function(S){var M=e.MODE_8BIT_BYTE,w=S,x=n.stringToBytes(S),v={};return v.getMode=function(){return M},v.getLength=function(d){return x.length},v.write=function(d){for(var g=0;g<x.length;g+=1)d.put(x[g],8)},v},u=function(S){var M=e.MODE_KANJI,w=S,x=n.stringToBytesFuncs.SJIS;if(!x)throw"sjis not supported.";(function(g,T){var E=x(g);if(E.length!=2||(E[0]<<8|E[1])!=T)throw"sjis not supported."})("\u53CB",38726);var v=x(S),d={};return d.getMode=function(){return M},d.getLength=function(g){return~~(v.length/2)},d.write=function(g){for(var T=v,E=0;E+1<T.length;){var A=(255&T[E])<<8|255&T[E+1];if(33088<=A&&A<=40956)A-=33088;else if(57408<=A&&A<=60351)A-=49472;else throw"illegal char at "+(E+1)+"/"+A;A=(A>>>8&255)*192+(A&255),g.put(A,13),E+=2}if(E<T.length)throw"illegal char at "+(E+1)},d},p=function(){var S=[],M={};return M.writeByte=function(w){S.push(w&255)},M.writeShort=function(w){M.writeByte(w),M.writeByte(w>>>8)},M.writeBytes=function(w,x,v){x=x||0,v=v||w.length;for(var d=0;d<v;d+=1)M.writeByte(w[d+x])},M.writeString=function(w){for(var x=0;x<w.length;x+=1)M.writeByte(w.charCodeAt(x))},M.toByteArray=function(){return S},M.toString=function(){var w="";w+="[";for(var x=0;x<S.length;x+=1)x>0&&(w+=","),w+=S[x];return w+="]",w},M},_=function(){var S=0,M=0,w=0,x="",v={},d=function(T){x+=String.fromCharCode(g(T&63))},g=function(T){if(!(T<0)){if(T<26)return 65+T;if(T<52)return 97+(T-26);if(T<62)return 48+(T-52);if(T==62)return 43;if(T==63)return 47}throw"n:"+T};return v.writeByte=function(T){for(S=S<<8|T&255,M+=8,w+=1;M>=6;)d(S>>>M-6),M-=6},v.flush=function(){if(M>0&&(d(S<<6-M),S=0,M=0),w%3!=0)for(var T=3-w%3,E=0;E<T;E+=1)x+="="},v.toString=function(){return x},v},b=function(S){var M=S,w=0,x=0,v=0,d={};d.read=function(){for(;v<8;){if(w>=M.length){if(v==0)return-1;throw"unexpected end of file./"+v}var T=M.charAt(w);if(w+=1,T=="=")return v=0,-1;if(T.match(/^\s$/))continue;x=x<<6|g(T.charCodeAt(0)),v+=6}var E=x>>>v-8&255;return v-=8,E};var g=function(T){if(65<=T&&T<=90)return T-65;if(97<=T&&T<=122)return T-97+26;if(48<=T&&T<=57)return T-48+52;if(T==43)return 62;if(T==47)return 63;throw"c:"+T};return d},m=function(S,M){var w=S,x=M,v=new Array(S*M),d={};d.setPixel=function(A,R,D){v[R*w+A]=D},d.write=function(A){A.writeString("GIF87a"),A.writeShort(w),A.writeShort(x),A.writeByte(128),A.writeByte(0),A.writeByte(0),A.writeByte(0),A.writeByte(0),A.writeByte(0),A.writeByte(255),A.writeByte(255),A.writeByte(255),A.writeString(","),A.writeShort(0),A.writeShort(0),A.writeShort(w),A.writeShort(x),A.writeByte(0);var R=2,D=T(R);A.writeByte(R);for(var C=0;D.length-C>255;)A.writeByte(255),A.writeBytes(D,C,255),C+=255;A.writeByte(D.length-C),A.writeBytes(D,C,D.length-C),A.writeByte(0),A.writeString(";")};var g=function(A){var R=A,D=0,C=0,L={};return L.write=function(N,U){if(N>>>U)throw"length over";for(;D+U>=8;)R.writeByte(255&(N<<D|C)),U-=8-D,N>>>=8-D,C=0,D=0;C=N<<D|C,D=D+U},L.flush=function(){D>0&&R.writeByte(C)},L},T=function(A){for(var R=1<<A,D=(1<<A)+1,C=A+1,L=E(),N=0;N<R;N+=1)L.add(String.fromCharCode(N));L.add(String.fromCharCode(R)),L.add(String.fromCharCode(D));var U=p(),G=g(U);G.write(R,C);var H=0,re=String.fromCharCode(v[H]);for(H+=1;H<v.length;){var ce=String.fromCharCode(v[H]);H+=1,L.contains(re+ce)?re=re+ce:(G.write(L.indexOf(re),C),L.size()<4095&&(L.size()==1<<C&&(C+=1),L.add(re+ce)),re=ce)}return G.write(L.indexOf(re),C),G.write(D,C),G.flush(),U.toByteArray()},E=function(){var A={},R=0,D={};return D.add=function(C){if(D.contains(C))throw"dup key:"+C;A[C]=R,R+=1},D.size=function(){return R},D.indexOf=function(C){return A[C]},D.contains=function(C){return typeof A[C]<"u"},D};return d},y=function(S,M,w){for(var x=m(S,M),v=0;v<M;v+=1)for(var d=0;d<S;d+=1)x.setPixel(d,v,w(d,v));var g=p();x.write(g);for(var T=_(),E=g.toByteArray(),A=0;A<E.length;A+=1)T.writeByte(E[A]);return T.flush(),"data:image/gif;base64,"+T};return n})();(function(){Wp.stringToBytesFuncs["UTF-8"]=function(n){function e(t){for(var i=[],r=0;r<t.length;r++){var s=t.charCodeAt(r);s<128?i.push(s):s<2048?i.push(192|s>>6,128|s&63):s<55296||s>=57344?i.push(224|s>>12,128|s>>6&63,128|s&63):(r++,s=65536+((s&1023)<<10|t.charCodeAt(r)&1023),i.push(240|s>>18,128|s>>12&63,128|s>>6&63,128|s&63))}return i}return e(n)}})();var Xp=Wp;var fi=n=>document.getElementById(n);function fu({modal:n,btn:e,home:t,setup:i,join:r,unlock:s,mode:o="whiteout"}){let a=location.hash.match(/^#(captain|squad)=([\w-]+)$/),l=a?.[1]==="captain",c,h,f=0,u,p,_=()=>{t(),history.replaceState(null,"",location.pathname+location.search),location.reload()},b=(A,R)=>new URL("../"+A+"/?club"+R,location.href).href,m=()=>b("whiteout","#squad="+c.pub),y="whiteout-pending-squad";function S(A,R){if(R===o){r(A);return}try{sessionStorage.setItem(y,JSON.stringify({key:A,destination:R,pub:a[2],until:Date.now()+3e4}))}catch{}location.replace(b(R,location.hash))}function M(){try{let A=JSON.parse(sessionStorage.getItem(y));if(sessionStorage.removeItem(y),A?.destination===o&&A.pub===a[2]&&A.until>Date.now()&&/^[a-f0-9]{32}$/.test(A.key))return A.key}catch{}}let w='<div id="clubModes" role="group" aria-label="Select your game">'+[["whiteout","Classic","Three maps"],["last-stand","Last Stand","Big map \xB7 800 m"]].map(([A,R,D])=>'<button type="button" id="play-'+A+'" aria-pressed="'+(o===A)+'"><b>'+R+"</b><small>"+D+"</small></button>").join("")+"</div>";function x(){f++,h?.(),h=c=p=null,u="Opening friend link\u2026"}function v(A){u=A,fi("clubStatus")&&(fi("clubStatus").textContent=A)}function d(){if(x(),!a)return;if(!crypto.subtle||a[2].length!==(l?187:86)){n("Check your card","<p>Scan the full QR again in Safari or open the original link.</p>"+e("quitClub","Main menu"),{quitClub:_});return}if(!l){let L=M();if(L){r(L);return}n("Join squad",'<p class="clubFlag">Classic &nbsp; / &nbsp; Last Stand</p><p>Use this same link for both games. Join Squad finds the game your host picked. If you arrive early, leave this page open.</p><p>Your mic starts off. Only join people you know.</p>'+e("squadEnter","Join squad","hot")+e("quitClub","Main menu","flat"),{squadEnter:g,quitClub:_});return}n("Host sign-in",'<p class="clubFlag">Choose a game</p>'+w+'<form id="pinForm"><label for="pinEntry">Four-digit host PIN</label><input id="pinEntry" type="password" inputmode="numeric" autocomplete="off" maxlength="4" placeholder="\u2013 \u2013 \u2013 \u2013" enterkeyhint="go"><div id="pinNote" role="status">Keep your host QR and PIN private.</div>'+e("unlockClub","Unlock room","hot")+"</form><p>Bookmark this page on your iPad. Use the friend link inside the lobby to invite players.</p>"+e("quitClub","Main menu","flat"),{quitClub:_});for(let L of["whiteout","last-stand"])fi("play-"+L).onclick=()=>{L!==o&&location.replace(b(L,location.hash))};let A=fi("pinEntry"),R=fi("pinNote"),D=fi("unlockClub"),C=f;A.oninput=()=>{A.value=A.value.replace(/\D/g,"").slice(0,4)},fi("pinForm").onsubmit=async L=>{if(L.preventDefault(),D.disabled)return;if(A.value.length!==4){R.textContent="Enter all four digits.",A.focus();return}s();let N=A.value;A.value="",A.blur(),D.disabled=!0,R.textContent="Unlocking\u2026";try{let U=await kp(a[2],N);if(C!==f)return;c=U,i()}catch{R.textContent="PIN did not match this card. Try again.",setTimeout(()=>{D.disabled=!1},1250)}}}async function g(){x();let A=f;n("Finding squad",'<p id="clubStatus" role="status">Looking for the host\u2026</p><p>This page checks automatically. Keep it open.</p>'+e("cancelClub","Cancel"),{cancelClub:t});try{let R=await Op(a[2]);if(A!==f)return;h=Hp(R,v,(D,C)=>{A===f&&S(D,C)})}catch{A===f&&v("This link is incomplete. Open the original friend link.")}}function T(A){!c||h||(h=Vp(c,A.split("#join=")[1],v,o))}function E(){if(!c)return;let A=m();if(!p){let L=Xp(0,"M");L.addData(A),L.make(),p=L.createDataURL(6,24)}let R=document.createElement("div");R.className="clubInvite",R.innerHTML='<img alt="Reusable friend QR"><div><strong>Friend pass</strong><p role="status" id="clubStatus"></p><p>One saved link works for Classic and Last Stand.</p></div>',R.querySelector("img").src=p,fi("start").after(R),v(u);let D=document.createElement("div");D.className="row",D.innerHTML=(navigator.share?e("textClub","Share friend link","selected"):"")+e("copyClub","Copy friend link"),R.after(D);let C=async()=>{try{await navigator.clipboard.writeText(A),fi("copyClub").textContent="Copied"}catch{prompt("Copy this friend link",A)}};fi("copyClub").onclick=C,fi("textClub")&&(fi("textClub").onclick=async()=>{try{await navigator.share({url:A})}catch(L){L.name!=="AbortError"&&await C()}})}return{entrance:d,publish:T,links:E,guestURL:m,clear:x,get active(){return!!a},get unlocked(){return!!c}}}var Yp=()=>Array.from(crypto.getRandomValues(new Uint8Array(16)),n=>n.toString(16).padStart(2,"0")).join("");function du(n,e,t,i,r,s=()=>{}){let o=n||Yp(),a="whiteout-v6-"+o.slice(0,20),l=o.slice(20),c=location.href.split(/[?#]/)[0]+"?summit20#join="+o,h={secure:!0,config:{iceServers:[{urls:"stun:stun.l.google.com:19302"},{urls:"stun:stun.cloudflare.com:3478"}],sdpSemantics:"unified-plan"}},f=()=>performance.now(),u=new Map,p=new Map,_=new Map,b,m=!1,y=!1,S=!1,M,w,x,v=0,d,g=Yp(),T=n?-1:0,E,A=!1,R=0,D=[],C=new Set;if(n)try{g=sessionStorage.getItem(a)||g,sessionStorage.setItem(a,g)}catch{}function L(K){let fe=_.get(K);fe&&(_.delete(K),fe.el.srcObject=null,fe.call.close())}function N(){R++,A=!1,E?.getTracks().forEach(K=>K.stop()),E=null;for(let K of[..._.keys()])L(K)}function U(K,fe){if(!K?.c.open||m||fe.type==="state"&&K.c.dataChannel?.bufferedAmount>36e3)return!1;try{return K.c.send(fe),!0}catch{return _e(K),!1}}function G(K,fe){if(n||fe!==void 0)return U(u.get(n?0:fe),K);let ge=!1;for(let We of u.values())U(We,K)&&(ge=!0);return ge}async function H(K){try{await K.el.play(),K.blocked=!1}catch{K.blocked=!0,r("Tap Enable audio to hear voice chat")}}function re(K,fe){if(!fe)return;let ge=document.createElement?.("audio")||document.getElementById("voice");ge.playsInline=!0,ge.autoplay=!0;let We={call:fe,el:ge};_.set(K,We),fe.on("stream",St=>{E&&_.get(K)===We&&(ge.srcObject=St,H(We))});for(let St of["error","close"])fe.on(St,()=>{_.get(K)===We&&L(K)})}function ce(K){D=K.filter(fe=>fe.i!==T);for(let[fe,ge]of _)(!D.some(We=>We.i===fe&&We.peer===ge.call.peer)||!E)&&L(fe);if(E){for(let fe of D)if(T<fe.i&&!_.has(fe.i))try{re(fe.i,b.call(fe.peer,E,{metadata:{proof:l}}))}catch{r("Voice interrupted \xB7 Toggle the mic to retry")}}}function Ie(){if(n||m)return;let K=E?[{i:0,peer:a}]:[];for(let[ge,We]of u)We.voice&&K.push({i:ge,peer:We.c.peer});let fe=ge=>K.filter(We=>p.size<=1||ge%2===We.i%2);for(let[ge,We]of u)U(We,{type:"voices",list:fe(ge)});ce(fe(0))}function ke(){n?G({type:"voice",on:!!E}):Ie()}async function le(){if(!u.size)return;if(E||A){N(),ke(),r("Voice off");return}let K=++R;A=!0;try{let fe=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!0,noiseSuppression:!0},video:!1});if(K!==R||m||!u.size){fe.getTracks().forEach(ge=>ge.stop());return}A=!1,E=fe,fe.getAudioTracks?.()[0]?.addEventListener?.("ended",()=>{E===fe&&(N(),ke(),r("Mic interrupted"))}),ke()}catch{K===R&&(A=!1,r("Allow microphone access and retry"))}}function W(){clearTimeout(w),clearTimeout(x);let K=b;b=null;let fe=[...u.values()].map(ge=>ge.c).concat([...C]);u.clear(),C.clear(),N(),D=[];for(let ge of fe)ge.close();K?.destroy()}function J(){m||(m=!0,clearTimeout(M),clearInterval(d),W(),globalThis.removeEventListener?.("online",oe))}function Z(K){m||(J(),i(K))}function X(){if(!(m||M)){if(!n&&u.size){for(let K of u.keys())t({type:"left"},K);y||p.clear()}if(W(),++v>12&&(n||!S))return Z("Room unavailable. Keep the host tab open and retry your invite.");s(n?"Reconnecting to host\u2026":"Restoring the room\u2026"),M=setTimeout(B,Math.min(6e3,1250*v))}}function oe(){!m&&M&&(clearTimeout(M),B())}function _e(K){if(u.get(K.i)===K&&(u.delete(K.i),K.c.close(),L(K.i),!m)){if(n)return X();y||p.delete(K.ticket),t({type:"left"},K.i),u.size||(N(),y&&s("Waiting for players to rejoin\u2026")),Ie()}}function ve(K){if(!K)return X();C.add(K);let fe=setTimeout(()=>{C.delete(K)&&(K.close(),n&&X())},18e3),ge;function We(){clearTimeout(fe),C.delete(K)&&n&&X(),ge&&_e(ge)}function St(st){C.delete(K),clearTimeout(fe),ge={c:K,i:st,ticket:K.metadata?.ticket,at:f(),ack:f(),ping:f(),voice:!1},u.set(st,ge),v=0,clearTimeout(w),(n||u.size===1)&&s("")}for(let st of["close","error"])K.on(st,We);K.on("open",()=>{C.has(K)&&!n&&K.send({type:"challenge",build:20})});function kt(){if(K.metadata?.build!==20){K.send({type:"busy",reason:"update"}),setTimeout(()=>K.close(),300);return}let st=K.metadata?.ticket;if(K.metadata?.proof!==l||typeof st!="string"||!/^([a-f0-9]{32})$/.test(st)){K.close();return}let se=p.get(st),Ve=se||[1,2,3,4,5].find(He=>!u.has(He));if(!Ve||!se&&y||u.has(Ve)){K.send({type:"busy",reason:se?"retry":y?"started":"full"}),setTimeout(()=>K.close(),300);return}p.set(st,Ve),St(Ve),U(ge,{type:"hello",i:Ve}),t({type:"joined",resumed:!!se},Ve),Ie()}K.on("data",st=>{if(!(m||!st)){if(!ge){if(!C.has(K))return;if(!n){st.type==="accept"&&kt();return}if(st.type==="challenge"){if(st.build!==20)return Z("Your host needs to refresh Whiteout and send a new invite.");K.send({type:"accept"});return}if(st.type==="busy")return st.reason==="update"?Z("Refresh Whiteout and reopen the latest invite."):st.reason==="retry"?X():Z(st.reason==="full"?"All six places are taken.":"Match in progress. Ask the host for the next lobby.");st.type==="hello"&&Number.isInteger(st.i)&&st.i>=1&&st.i<=5&&(T=st.i,St(0));return}if(u.get(ge.i)===ge){if(ge.at=f(),st.type==="ping")return void U(ge,{type:"pong"});if(st.type==="pong"){ge.ack=ge.at;return}if(n&&st.type==="seat"){T=st.i;return}if(n&&st.type==="voices"){ce(st.list);return}if(!n&&st.type==="voice"){ge.voice=!!st.on,Ie();return}(n?["offer","deploy","state","waiting"].includes(st.type):["ready","input"].includes(st.type))&&t(st,ge.i)}}})}function B(){if(M=null,m)return;let K;try{K=b=new Peer(n?void 0:a,h)}catch{return Z("WebRTC is unavailable. Try a current browser.")}w=setTimeout(X,18e3),K.on("open",()=>{if(!(b!==K||m))if(clearTimeout(x),n){if(!u.size&&!C.size)try{ve(K.connect(a,{reliable:!0,serialization:"json",metadata:{proof:l,ticket:g,build:20}}))}catch{X()}}else clearTimeout(w),v=0,S||(S=!0,e(c),s(""))}),K.on("connection",fe=>{b===K&&!n&&C.size<10?ve(fe):fe.close()}),K.on("call",fe=>{let ge=D.find(We=>We.peer===fe.peer&&We.i<T);if(b!==K||!ge||!E||_.has(ge.i)||fe.metadata?.proof!==l)return fe.close();re(ge.i,fe),fe.answer(E)}),K.on("error",()=>{b===K&&!u.size&&(n||!S||!K.open)&&X()}),K.on("close",()=>{b===K&&X()}),K.on("disconnected",()=>{if(b===K){if(!u.size)return X();clearTimeout(x),x=setTimeout(()=>{if(b===K&&K.disconnected)try{K.reconnect()}catch{}},2100)}})}return d=setInterval(()=>{if(!n){for(let K of C)if(K.open)try{K.send({type:"challenge",build:20})}catch{}}for(let K of u.values()){let fe=f();fe-K.at>18e3||fe-K.ack>22e3?_e(K):fe-K.ping>=2e3&&(K.ping=fe,U(K,{type:"ping"}))}},1e3),globalThis.addEventListener?.("online",oe),B(),{send:G,url:c,close:J,toggle:le,listen:()=>Promise.all([..._.values()].map(H)),online:K=>u.has(K),lock(){y=!0;let K=[...u.values()].sort((fe,ge)=>fe.i-ge.i);u.clear(),p.clear(),K.forEach((fe,ge)=>{fe.i=ge+1,u.set(fe.i,fe),p.set(fe.ticket,fe.i),U(fe,{type:"seat",i:fe.i})}),Ie()},get voice(){let K=[..._.values()],fe=K.find(We=>We.el.srcObject)?.el.srcObject;return{state:A?"Cancel mic":E?D.length?K.some(We=>We.blocked)?"Enable audio":fe?"Voice live":"Connecting":"Waiting for friend":D.length?"Join voice":"Mic off",local:E,other:fe}},reset:X,get muted(){return!E},get connected(){return!!u.size},get modern(){return!0},get busy(){return!u.size||[...u.values()].every(K=>K.c.dataChannel?.bufferedAmount>16e3)}}}var pu=[],Wv=[["#133148","#345971","#6089a3","#abd7e6"],["#172240","#334073","#736b9c","#cfcdf4"],["#162e31","#325356","#60847a","#c1ded3"]],cn=n=>document.getElementById(n);function qp(n){if(pu[n])return pu[n];let e=xa(n),t=document.createElement("canvas");t.width=704,t.height=1600;let i=t.getContext("2d"),r=Wv[n];i.setTransform(4,0,0,4,352,800),i.fillStyle=r[0],i.fillRect(-88,-200,176,400);for(let s=-88;s<88;s++)for(let o=-160;o<160;o++){if(Math.abs(o)<96)continue;let a=On(s,o,n);a<.2&&a>-.7||(i.fillStyle=a<0?"#0c2235":r[a>12?2:1],i.globalAlpha=a<0?.8:Math.min(1,.28+a/25+(a%3<.55?.26:0)),i.fillRect(s,o,1,1))}i.globalAlpha=1;for(let s of[...e.walls,...e.ceilings])s.k!=="vault"&&(i.fillStyle=s.k==="pine"?"#59a193":s.k==="freight"?"#cd875b":s.k==="cliff"?r[1]:s.k==="rock"?r[2]:r[3],s.k==="pine"?(i.beginPath(),i.arc(s.x,s.z,1.6,0,Math.PI*2),i.fill()):i.fillRect(s.x-s.w,s.z-s.d,s.w*2,s.d*2));i.strokeStyle="#e4f5ff36",i.lineWidth=.36;for(let s=-88;s<88;s+=22)i.strokeRect(s,-200,.02,400);for(let s=-200;s<200;s+=25)i.strokeRect(-88,s,176,.02);for(let s of e.caves)i.fillStyle="#07121ccc",i.fillRect(s.x-s.w,s.z-s.d,s.w*2,s.d*2),i.fillStyle="#9be4f5",i.font="bold 7px Arial",i.textAlign="center",i.fillText("CAVE",s.x,s.z+2);for(let s of e.roofs)(s.tower||s.crane)&&(i.fillStyle="#112b3a",i.font="bold 8px Arial",i.textAlign="center",i.fillText(s.crane?"C":"\u271B",s.x,s.z+2.7));return pu[n]=t,t}function Zp(){for(let n=0;n<3;n++){let e=cn("sector"+n),t=e.getContext("2d");t.setTransform(0,1,-1,0,400,0),t.drawImage(qp(n),0,0,176,400)}}function Jp(){let n,e,t=0,i,r,s,o=[],a="Cover",l=Array.from(cn("jobs").children);l.forEach((p,_)=>p.onclick=()=>{a=no[_],f()});let c=cn("targetMap"),h=c.getContext("2d");function f(){let p=s==="burn"?Lr({...e,line:o}):null;h.setTransform(1,0,0,1,0,0),h.drawImage(qp(i.map),0,0),h.setTransform(4,0,0,4,352,800);for(let y of i.huts)h.fillStyle=y.hp?y.hp<=100?"#bc6036":"#247f84":"#203a49",h.fillRect(y.x-y.w-.3,y.z-y.d-.3,y.w*2+.6,y.d*2+.6),h.fillStyle="#dcffef",h.font="bold 7px Arial",h.textAlign="center",h.fillText(y.hp?"W":"\xD7",y.x,y.z+2.5);function _(y,S,M,w,x=1.2){h.beginPath(),h.arc(y.x,y.z,S,0,Math.PI*2),h.fillStyle=M,h.fill(),h.strokeStyle=w,h.lineWidth=x,h.stroke()}if(s==="burn")hc(h,p,"#ff7010d9"),_(p[0],2,"#fff4de","#f93"),_(p.at(-1),2,"#ff8c11","#fff");else if(s==="directive"){let y=i.squad.filter(M=>ze(M.i,r)),S=a==="Medic"||a==="Protect";for(let M of l)M.setAttribute("aria-pressed",String(M.textContent===a)),M.disabled=M.textContent==="Medic"&&!y.some(w=>w.slot===0);cn("targetHelp").textContent={Cover:"Tap a position to hold. Your squad watches the approaches.",Attack:"Tap an assault point. The rifle team advances and flanks contacts.",Protect:"Regroup around you and follow as you move.",Medic:"Call the medic to you. Take cover for 1.5s to begin treatment."}[a],cn("launchData").textContent=y.map(M=>["Medic","Rifle","Flank"][M.slot]+" "+Math.ceil(M.hp)).join("  \xB7  "),cn("sendStrike").textContent=S?"Call "+(a==="Medic"?"medic":"escort"):"Order "+a.toLowerCase(),cn("sendStrike").disabled=!y.length||l.find(M=>M.textContent===a)?.disabled,S&&(e={x:i.players[r].x,z:i.players[r].z}),_(e,7,"#57fbcc40","#5affea");for(let M of y)_(M,2,M.slot===0?"#7eff80":"#23d2c4","#fff",.5)}else if(s==="patrol")_(e,55,"#6fe4ff38","#79ddff",1.2);else if(s==="drop"){_(e,11,"#00fdeb48","#78fff4",1.1);for(let[y,S]of[[0,-5],[5,4],[-5,4]])_({x:e.x+y,z:e.z+S},1.4,"#afffff","#123337",.4)}else{_(e,eo,"#ff9d262e","#ffb958",1);for(let[y,S]of ou)_({x:e.x+y,z:e.z+S},.95,"#ffb243","#ffd698",.3)}for(let y of i.halls)h.fillStyle="#132736",h.font="bold 9px Arial",h.textAlign="center",h.fillText(y.hp?y.levels:"\xD7",y.x,y.z+3);let b=i.players[r];if(_(b,4,"#45f5fe","#052c37"),_(n,5,"#ff4439","#fff"),_(n,8,"transparent","#ff4938",1.2),h.strokeStyle="#ffbc55",h.lineWidth=1.55,!p)for(let y=0;y<4;y++)h.save(),h.translate(e.x,e.z),h.rotate(y*Math.PI/2),h.beginPath(),h.moveTo(0,10),h.lineTo(0,21),h.stroke(),h.restore();let m=[...i.huts,...i.halls].find(y=>Math.abs(e.x-y.x)<=y.w&&Math.abs(e.z-y.z)<=y.d);cn("targetReadout").textContent=m&&s==="salvo"?(m.levels?"Watch house":"Armory")+" \xB7 "+Math.ceil(100*m.hp/m.maxHP)+"% intact":p?Math.round(Dr(p))+" / 60 m  \xB7  Drag to redraw":s==="directive"?a+"  \xB7  "+Math.round(te(e,b))+" m away":te(e,n)<1?"On enemy marker":Math.round(te(e,n))+" m from marker"}function u(p){let _=c.getBoundingClientRect();e=np((p.clientX-_.left)/_.width,(p.clientY-_.top)/_.height),s==="burn"&&(o.length?o.length<42&&Dr(o)<60&&te(e,o.at(-1))>=2&&o.push(e):o.push(e)),f()}return c.onpointerdown=p=>{c.setPointerCapture?.(p.pointerId),o=[],u(p)},c.onpointermove=p=>{c.hasPointerCapture?.(p.pointerId)&&u(p)},c.onpointerup=p=>{c.hasPointerCapture?.(p.pointerId)&&(u(p),c.releasePointerCapture(p.pointerId))},cn("recenter").onclick=()=>{o=[],e={...n},f()},{get point(){return{x:e.x,z:e.z,...s==="burn"?{line:Lr({...e,line:o})}:s==="directive"?{job:a}:{}}},open(p,_,b){s=b,o=[],a="Cover",cn("jobs").hidden=s!=="directive",cn("recenter").hidden=s==="directive",cn("sendStrike").disabled=!1;let m=s==="drop",y=s==="burn",S=s==="patrol"?"Air support":s==="directive"?"Squad orders":m?"Squad drop":y?"Napalm":"Artillery";cn("mission").textContent=S,cn("targeting").setAttribute("aria-label",S+" targeting"),c.setAttribute("aria-label","Select "+S.toLowerCase()+" location"),cn("launchData").textContent=s==="patrol"?"30s on station \xB7 90s cooldown":m?"Medic, rifleman & flanker \xB7 80s":y?"Draw up to 60 m \xB7 Burns for 9s":"6 missiles / 3.2 s to impact",cn("targetHelp").textContent=s==="patrol"?"Choose an area to patrol. Your helicopter will engage exposed enemies inside the blue circle.":m?"Tap a drop zone. Your squad lands on clear ground nearby and engages the enemy. You\u2019re in blue.":y?"Draw a path with your finger or mouse. Tap for a straight line. Ignition in 2.4s.":"Tap the map to aim. The red marker shows your last enemy sighting. You\u2019re in blue.",cn("sendStrike").textContent=s==="patrol"?"Dispatch pilot":m?"Deploy squad":y?"Call napalm":"Fire 6 missiles";let M=Ln(p,p.players[_]);if((i!==p||p.time-n.at>=15||n.i!==M.i||n.life!==M.life)&&(n={i:M.i,x:M.x,z:M.z,at:p.time,life:M.life}),i=p,r=_,e={...n},t=-1,m||s==="directive"){let w=p.players[_];e={x:Ge(w.x+Math.sin(w.yaw)*13,-83,83),z:Ge(w.z-Math.cos(w.yaw)*13,-195,195)}}cn("targetName").textContent=Qn[p.map],cn("targeting").hidden=!1,f()},nudge(p,_){o=o.map(b=>({x:Ge(b.x+p,-83,83),z:Ge(b.z+_,-195,195)})),e={x:Ge(e.x+p,-88,88),z:Ge(e.z+_,-200,200)},f()},tick(p){p-t<.2||(t=p,cn("fixAge").textContent="Enemy position \xB7 "+Math.floor(p-n.at)+"s ago",f())}}}function Kp(n,e,t,i){let r=new Set,s=null,o=new Set,a=new Map,l=0,c=0,h=0,f=0,u={touch:navigator.maxTouchPoints>0,yaw:0,pitch:0,s:0,m:0,low:!1,zoom:!1,fire:!1,seq:0},p=d=>document.getElementById(d);function _(){b(),r.clear(),s=null,o.clear(),a.clear(),h=f=0,p("pad").firstElementChild.style.transform="",Object.assign(u,{s:0,m:0,prone:!1,lean:0,tilt:0,zoom:!1,fire:!1,dash:!1,command:!1,swap:!1})}function b(){u.knife=u.power=!1,u.patrol=null,u.jump=u.signal=!1,u.mount=u.frag=u.plastic=!1,u.directive=u.drop=u.burn=u.salvo=null,u.blink=!1,u.blizzard=u.launch=u.skill=u.infra=u.call=u.use=u.change=u.select=u.reload=u.command=u.swap=!1}function m(){return u.lean=r.has("Comma")?-1:r.has("Period")?1:u.tilt||0,u.run=u.dash||r.has("ShiftLeft")||r.has("ShiftRight"),u.s=Ge(h+Number(r.has("KeyD")||r.has("ArrowRight"))-Number(r.has("KeyA")||r.has("ArrowLeft")),-1,1),u.m=Ge(f+Number(r.has("KeyW")||r.has("ArrowUp"))-Number(r.has("KeyS")||r.has("ArrowDown")),-1,1),u}function y(d,g){let T=(u.zoom?u.far?.062:u.precise?.16:.48:1)*(u.touch?4.3/Math.max(innerWidth,640):.0037);u.yaw+=d*T,u.pitch=Ge(u.pitch-g*T*.62,-1.28,1.28)}function S(){u.fire=!0,u.seq++}addEventListener("keydown",d=>{if(!(!n()||d.repeat))switch(r.add(d.code),d.code){case"Escape":case"KeyP":e();break;case"Digit1":case"Digit2":case"Digit3":case"Digit4":u.select=+d.code[5];break;case"Space":d.preventDefault(),u.jump=!0;break;case"Digit8":u.signal=!0;break;case"KeyC":x();break;case"KeyL":v();break;case"KeyT":t();break;case"KeyY":u.mount=!0;break;case"KeyQ":u.command=!0;break;case"KeyB":u.skill=!0;break;case"Digit9":u.knife=!0;break;case"KeyO":u.power=!0;break;case"KeyI":u.infra=!0;break;case"KeyJ":u.blink=!0;break;case"KeyV":u.blizzard=!0;break;case"Digit6":u.frag=!0;break;case"Digit7":u.plastic=!0;break;case"Digit5":u.launch=!0;break;case"KeyH":u.call=!0;break;case"KeyE":u.use=!0;break;case"KeyG":u.change=!0;break;case"KeyR":u.reload=!0;break;case"KeyM":i();break;case"KeyF":S();break;case"KeyZ":u.zoom=!u.zoom;break}}),addEventListener("keyup",d=>{r.delete(d.code),d.code==="KeyF"&&(u.fire=o.size>0)}),addEventListener("contextmenu",d=>{n()&&d.preventDefault()}),addEventListener("pointerdown",d=>{if(!n())return;let g=d.target.closest("button")?.id,T=g==="blast"||g==="blastLeft";if(g&&!T)return;if(d.pointerType==="mouse"){if(d.button===2){u.zoom=!0;return}!T&&!document.pointerLockElement&&p("world").requestPointerLock?.()?.catch?.(()=>{})}let E=u.rightStick?d.clientX>innerWidth*.6:d.clientX<innerWidth*.4;if(d.pointerType!=="mouse"&&!g&&E&&s===null){s=d.pointerId;let A=p("pad").getBoundingClientRect();l=d.clientX,c=d.clientY,d.target.closest("#pad")&&(l=A.left+A.width/2,c=A.top+A.height/2,M(d));return}(T||d.pointerType==="mouse")&&(o.add(d.pointerId),S()),a.set(d.pointerId,{x:d.clientX,y:d.clientY,threshold:T?5:0})});function M(d){let g=d.clientX-l,T=d.clientY-c,E=Math.max(p("pad").clientWidth*.32,Math.hypot(g,T),1);h=g/E,f=-T/E,p("pad").firstElementChild.style.transform="translate("+h*72+"%,"+-f*72+"%)"}addEventListener("pointermove",d=>{if(n())if(d.pointerId===s)M(d);else if(document.pointerLockElement)y(d.movementX,d.movementY);else{let g=a.get(d.pointerId);if(!g||Math.hypot(d.clientX-g.x,d.clientY-g.y)<g.threshold)return;y(d.clientX-g.x,d.clientY-g.y),g.x=d.clientX,g.y=d.clientY,g.threshold=0}});function w(d){d.pointerId===s&&(s=null,h=f=0,p("pad").firstElementChild.style.transform=""),a.delete(d.pointerId),o.delete(d.pointerId)&&(u.fire=o.size>0||r.has("KeyF")),d.button===2&&(u.zoom=!1)}addEventListener("pointerup",w),addEventListener("pointercancel",w),addEventListener("blur",_),document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&n()&&e()});function x(){u.low=!u.low,u.prone=!1}function v(){u.prone=!u.prone,u.low=!1}p("prone").onpointerdown=v;for(let[d,g]of[["leftPeek",-1],["rightPeek",1]])p(d).onpointerdown=()=>u.tilt=u.tilt===g?0:g;p("duck").onpointerdown=x,p("dash").onpointerdown=()=>u.dash=!u.dash,p("scope").onpointerdown=()=>u.zoom=!u.zoom;for(let d of["frag","plastic"])p(d).onclick=()=>{n()&&(u[d]=!0)};return p("order").onclick=()=>u.command=!0,p("ammo").onclick=()=>u.swap=!0,{state:u,clear:_,spend:b,read:m}}var ia=new $;function di(n,e,t,i,r,s){let o=2*Math.PI*r/4,a=Math.max(s-2*r,0),l=Math.PI/4;ia.copy(e),ia[i]=0,ia.normalize();let c=.5*o/(o+a),h=1-ia.angleTo(n)/l;return Math.sign(ia[t])===1?h*c:a/(o+a)+c+c*(1-h)}var ra=class n extends ci{constructor(e=1,t=1,i=1,r=2,s=.1){let o=r*2+1;if(s=Math.min(e/2,t/2,i/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:r,radius:s},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new $,c=new $,h=new $(e,t,i).divideScalar(2).subScalar(s),f=this.attributes.position.array,u=this.attributes.normal.array,p=this.attributes.uv.array,_=f.length/6,b=new $,m=.5/o;for(let y=0,S=0;y<f.length;y+=3,S+=2)switch(l.fromArray(f,y),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),f[y+0]=h.x*Math.sign(l.x)+c.x*s,f[y+1]=h.y*Math.sign(l.y)+c.y*s,f[y+2]=h.z*Math.sign(l.z)+c.z*s,u[y+0]=c.x,u[y+1]=c.y,u[y+2]=c.z,Math.floor(y/_)){case 0:b.set(1,0,0),p[S+0]=di(b,c,"z","y",s,i),p[S+1]=1-di(b,c,"y","z",s,t);break;case 1:b.set(-1,0,0),p[S+0]=1-di(b,c,"z","y",s,i),p[S+1]=1-di(b,c,"y","z",s,t);break;case 2:b.set(0,1,0),p[S+0]=1-di(b,c,"x","z",s,e),p[S+1]=di(b,c,"z","x",s,i);break;case 3:b.set(0,-1,0),p[S+0]=1-di(b,c,"x","z",s,e),p[S+1]=1-di(b,c,"z","x",s,i);break;case 4:b.set(0,0,1),p[S+0]=1-di(b,c,"x","y",s,e),p[S+1]=1-di(b,c,"y","x",s,t);break;case 5:b.set(0,0,-1),p[S+0]=di(b,c,"x","y",s,e),p[S+1]=1-di(b,c,"y","x",s,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};function jp(n,e){let t=o=>{let a=n.load(o+".webp");return a.wrapS=a.wrapT=br,a.anisotropy=2,a},i=t("stone"),r=t("metal");function s(o,a="station"){o.customProgramCacheKey=()=>"alpine16-"+a,o.onBeforeCompile=l=>{l.uniforms.powderTex={value:e},l.uniforms.rockTex={value:i},l.uniforms.paintTex={value:r},l.vertexShader=`varying vec3 slopeP; varying vec3 slopeN;
`+l.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
    slopeP=(modelMatrix*vec4(position,1.)).xyz;
    slopeN=mat3(modelMatrix)*normal;`);let c=`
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
   `,h={ground:`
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
    `}[a==="horizon"?"ridge":a];l.fragmentShader=c+l.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
    vec3 face=normalize(slopeN);
    ${h}`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
    vec2 grad=vec2(dFdx(relief),dFdy(relief));
    normal=normalize(normal+vec3(clamp(grad*2.15,vec2(-.29),vec2(.29)),0.));`).replace("#include <opaque_fragment>",`
     vec3 viewRay=normalize(vViewPosition);
     float rim=pow(1.-abs(dot(normal,viewRay)),3.);
     outgoingLight+=vec3(.045,.072,.105)*rim*(.45+diffuseColor.rgb);
     outgoingLight+=vec3(.85,.92,1.)*glint*max(0.,normal.y+.15);
     outgoingLight*=vec3(.97,.99,1.018);
     #include <opaque_fragment>`),a==="horizon"&&(l.fragmentShader=l.fragmentShader.replace("#include <fog_fragment>",`
    #ifdef USE_FOG
     float h=smoothstep(5.,58.,slopeP.y);
     float a=1.-exp(-.68*fogDensity*fogDensity*vFogDepth*vFogDepth);
     gl_FragColor.rgb=mix(gl_FragColor.rgb,fogColor,a*(.86-.39*h));
    #endif`))}}return{metal:r,coat:s,dispose(){e.dispose(),r.dispose(),i.dispose()}}}function $p(n,e,t){n.customProgramCacheKey=()=>"whiteout-hardware16",n.onBeforeCompile=i=>{i.uniforms.weather={value:e},i.uniforms.snowWrap=t,i.vertexShader=`varying vec3 vLocal; varying vec3 vPartN;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
    vLocal=position;vPartN=normal;`),i.fragmentShader=`uniform sampler2D weather;uniform float snowWrap;varying vec3 vLocal;varying vec3 vPartN;
`+i.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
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
   #include <opaque_fragment>`)}}function Qp(n,e,t){let i=[],r=[],s=[];for(let c=0;c<4;c++){let h=c*Math.PI/2,f=Math.cos(h),u=Math.sin(h),p=c%2?200:88,_=c%2?88:200,b=2*(p+89),m=Math.ceil(b/2.55),y=i.length/3,S=e*137+c*57;for(let M=0;M<=m;M++){let w=(M/m-.5)*b;for(let x=0;x<=12;x++){let v=x/12,d=w+S+3*v,g=Math.sin(1.81*d+v*17)+1.85*Math.sin(.68*d+v*7)+3.9*Math.cos(.29*d+v*5),T=52+17*Math.sin(.034*d+5)+13*Math.cos(.086*d)+7*Math.sin(.18*d),E=Math.sin(.08*d)*3.5+1.7*Math.sin(.29*d),A=_+7+v*53+E+v*(3*Math.cos(d*.1)+1.18*Math.sin(d*.27)),D=-6+Math.min(1,(b*.5-Math.abs(w))/33)*(Math.pow(v,1.27)*(T+7)+g*(.14+.76*v)+3.8*Math.sin(v*9+d*.11)*v);i.push(w*f+A*u,D,A*f-w*u),s.push(.33,.36,.405);let C=y+M*13+x;M&&x&&r.push(C-14,C-13,C,C-14,C,C-1)}}}let o=new Vt;o.setAttribute("position",new gt(i,3)),o.setAttribute("color",new gt(s,3)),o.setIndex(r),o.computeVertexNormals();let a=new ni({vertexColors:!0,side:rn});t(a,"horizon");let l=new Nt(o,a);l.receiveShadow=!0,n.add(l)}function em(n,e,t,i){let r=[],s=[],o=[],a=[],l=113,c=()=>(l=Math.imul(1664525,l)+1013904223>>>0)/4294967296;function h(u,p,_,b,m=!1){let y=c()*3.14159,S=b*(.195+.055*c()),M=p-.18,w=c()>.47?.5:0,x=(.77+c()*.21)*(t===1?.69:.98),v=m?2:3;for(let d=0;d<v;d++){let g=y+d*Math.PI/v,T=S*Math.cos(g),E=S*Math.sin(g),A=r.length/3;r.push(u-T,M,_-E,u+T,M,_+E,u+T,M+b,_+E,u-T,M+b,_-E);let R=w+.004,D=w+.496;s.push(R,0,D,0,D,1,R,1);for(let C of[.56,.56,1.23,1.23])o.push(.87*C*x,.96*C*x,1.1*C*x);a.push(A,A+1,A+2,A,A+2,A+3)}}function f(){let u=new Vt;u.setAttribute("position",new gt(r,3)),u.setAttribute("uv",new gt(s,2)),u.setAttribute("color",new gt(o,3)),u.setIndex(a);let p=e.load("fir.webp",()=>{_.visible=!0,i()});p.colorSpace=tn;let _=new Nt(u,new qt({map:p,alphaTest:.4,side:rn,vertexColors:!0,alphaToCoverage:!0}));_.castShadow=!0,_.visible=!!p.image,n.add(_)}return{pine:h,finish:f}}function tm(n,e,t){let{box:i,bar:r,cyl:s,edge:o,group:a,batch:l,coat:c,light:h}=t,f=1280129,u=8650723,p=16754743,_=14740982,b=4543333,m=1517109,y=e.huts.map(x=>{let{x:v,z:d,w:g,d:T}=x,E=a(n,v,0,d),A=a(E),R=a(E),D=a(E),C=[10006201,6521235,7753789][e.map];for(let L of x.parts){let N=L.k==="partition"?b:L.k==="roof"?m:C;i(A,N,L.x-v,(L.base+L.h)/2,L.z-d,2*L.w,L.h-L.base,2*L.d)}i(A,_,0,4.61,0,g*2+.53,.15,T*2+.54),i(A,3689306,0,.018,0,2*g-.6,.04,2*T-.6);for(let L=-Math.floor(g)+1;L<g-.6;L++)i(A,2701126,L,.042,0,.035,.012,2*T-.86);for(let L of[-1,1]){let N=a(A,0,0,L*(T-.22));L<0&&(N.rotation.y=Math.PI),i(N,f,0,3.53,0,g*2+.02,.91,.48),i(N,m,0,4.07,0,2*g+.16,.19,.64),i(N,m,0,3.59,.28,2.06,.91,.11);for(let G of[-1,1]){r(N,_,[G*.63,3.88,.36],[G*.34,3.29,.36],.129,.04),r(N,_,[G*.34,3.29,.36],[0,3.78,.36],.129,.04),i(N,m,G*2.14,1.51,0,.28,3.02,.66),i(N,u,G*2.145,1.66,0,.08,1.9,.68),i(N,m,G*(g-.25),2,0,.48,4,.65),i(N,m,G*(g+2)/2,1,0,g-2,.13,.69),i(N,_,G*(g+2)/2,1.085,.22,g-2.31,.052,.24),i(N,b,G*(g+2)/2,2.5,0,g-2,.17,.62);for(let H=0;H<4;H++)i(N,b,G*(g+2)/2,2.68+H*.09,.24,g-2.85,.038,.045);i(N,h,G*(g-.79),3.55,.26,.52,.18,.1),i(N,f,G*(g+2)/2,.35,0,g-2,.48,.48)}i(N,h,0,3.056,0,3.48,.075,.61),i(A,f,(g-.22)*L,3.53,0,.49,.91,2*T),i(A,m,(g-.22)*L,1,0,.63,.14,4.48),i(A,f,(g-.22)*L,.35,0,.48,.48,2*T),i(A,m,(g-.22)*L,2.48,0,.63,.14,4.48);for(let G of[-1,1])i(A,m,(g-.22)*L,1.75,2.08*G,.56,1.52,.18),i(A,b,L*(g-.54),2.03,G*(T-.58),.44,4,.44);i(A,m,0,3.99,L*2.5,2*g-.4,.29,.22);for(let G of[-1,1])i(A,b,G*2.33,3.82,L*2.5,2.7,.16,.48),i(A,h,G*2.33,3.73,L*2.5,2.4,.04,.32);i(A,p,L*1.64,.05,0,.096,.016,2*T-.62);let U=-x.j*2.25;i(A,m,U,2.07,L*1.72-1.3*x.j,.99,1.07,.105),i(A,2545552,U,2.07,L*1.78-1.3*x.j,.89,.97,.09),i(A,_,U,2.07,L*1.84-1.3*x.j,.66,.21,.048),i(A,_,U,2.07,L*1.84-1.3*x.j,.21,.66,.048);for(let G=0;G<7;G++){let H=(G-3)*g*.28;r(R,2497814,[H,4.5,T*L],[H+.51,2.61+.41*Math.sin(G),L*(T+.27)],.09,.09),i(R,3024932,H,4.69,L*(T-.54),1.36,.15,1.45,.07,G*.2,.17)}}for(let L=0;L<12;L++)i(A,2174778,-2.25*x.j,.21+L*.19,-1.3*x.j,.398,.067,3.32);i(A,u,-2.25*x.j,2.37,-1.3*x.j,.403,.16,3.31),i(A,u,-2.25*x.j,2.37,-1.3*x.j,.405,.47,.16);for(let L=0;L<52;L++){let N=L*2.39996,U=(g-.57)*Math.cos(N),G=(T-.56)*Math.sin(N),H=L%2?Math.sign(U)*(g-.35):U,re=L%2?G:Math.sign(G)*(T-.35);i(D,[b,m,7829365,C][L%4],H,.018,re,.5+L%6*.18,.08+L%4*.044,.46,N*.053,N,.075)}for(let L=0;L<7;L++)i(D,4275515,Math.cos(L*4)*g*.52,.012,Math.sin(L*3)*T*.68,g*.8,.035,1.33,0,L);return c(l(A).material),l(R).castShadow=!1,l(D).castShadow=!1,{shell:A,damage:R,ruin:D,was:!!x.hp,fall:0}}),S=[...e.huts,...e.halls].map(x=>{let v=x.levels?x.levels*4:4.65,d=[0,1,2].map(T=>{let E=a(n,x.x,0,x.z);for(let A of[-1,1])for(let R of[0,1]){let D=a(E);D.rotation.y=R?A*Math.PI/2:A===1?0:Math.PI;let C=R?x.d:x.w,L=(R?x.w:x.d)+(x.levels?.14:.155),N=v-.12-(x.levels&&T?4*(T%x.levels):0),U=(T===1?-1:1)*(T===2?.67:.38)*C;for(let G=0;G<6;G++){let H=U+(G%2?.28:-.43),re=N-G*.23;r(D,2104349,[U,re,L],[H,re-.23,L],.066,.055),G===2&&r(D,2563356,[U,re,L],[U+.48,re-.28,L],.042,.048),U=H}for(let G=0;G<4;G++)r(D,3158837,[U+G*.18,v+.057,L-.1-G*.92],[U+(G+1)*.18,v+.057,L-1.02-G*.92],.09,.066)}return l(E).castShadow=!1,E});if(!x.levels)return{h:x,split:d};let g=a(n,x.x,0,x.z);for(let T=0;T<50;T++)i(g,T%2?b:m,5.4*Math.sin(T*3.9),.07,5.35*Math.cos(T*1.32),.73+T%5*.2,.21,.81,.08,T,.13);return l(g).castShadow=!1,{h:x,split:d,rubble:g,was:!0,fall:0}}),M=e.loot.map(x=>{let v=x.k===7,d=x.k===10?6732543:v?p:3202259,g=a(n,x.x,x.y,x.z),T=a(g),E=a(g,0,.86,0);o(T,m,0,.26,0,1.93,.45,.82),i(T,d,0,.39,0,1.94,.11,.83),i(T,b,0,.51,0,1.95,.08,.87);for(let A of[-1,1])i(T,m,A*.71,.29,0,.137,.53,.91),i(T,h,A*.71,.33,.46,.077,.082,.048),i(T,d,0,.56,A*.33,1.14,.03,.05);if(x.k===10){for(let A=-2;A<=2;A++)s(E,A===-2?d:b,.17*A,.08,0,Math.abs(A)===2?.18:.113,.19,Math.abs(A)===2?.18:.113,0,0,Math.PI/2);for(let A of[-1,1])s(E,d,A*.445,.08,0,.143,.032,.143,0,0,Math.PI/2);s(E,p,0,.21,0,.08,.12,.08)}else if(o(E,v?5002588:m,-.14,0,0,.79,.197,.19),i(E,d,-.17,.042,0,.72,.064,.205),s(E,b,.59,.021,0,v?.08:.037,.89,v?.08:.037,0,0,Math.PI/2),s(E,m,1.024,.02,0,v?.108:.05,.19,v?.108:.05,0,0,Math.PI/2),v){for(let A of[-1,1])r(E,b,[0,-.1,.08*A],[-.95,-.21,.09*A],.076);i(E,p,-.38,-.127,0,.3,.21,.27)}else i(E,b,-.72,0,0,.46,.132,.115,0,0,.14),i(E,m,-.05,-.16,0,.123,.22,.124),s(E,b,-.23,.15,0,.065,.49,.065,0,0,Math.PI/2);return l(T).castShadow=!1,l(E).castShadow=!1,{crate:g,item:E}}),w=e.players.map(()=>{let x=a(n),v=a(x,0,1.38,-.54);for(let d=0;d<3;d++){let g=2*Math.PI*d/3;r(x,b,[0,1.32,-.54],[.69*Math.sin(g),.04,-.54-.69*Math.cos(g)],.095)}x.remove(v),l(x).castShadow=!1,x.add(v),o(v,b,0,0,0,.32,.38,.97),o(v,p,.216,0,.06,.21,.27,.49),s(v,m,0,.07,-1,.105,1.54,.105,Math.PI/2);for(let d=0;d<6;d++)s(v,d===5?p:b,0,.07,-.61-d*.194,.119,.076,.119,Math.PI/2);return l(v).castShadow=!1,{base:x,gun:v}});return(x,v,d,g,T,E)=>{for(let A of S){let{h:R}=A,D=R.hp>0;A.split.forEach((C,L)=>C.visible=D&&R.hp/R.maxHP<[1,.72,.42][L]),A.rubble&&(A.was!==D&&(A.was=D,A.fall=D?0:.85,T.shadowMap.needsUpdate=!0),A.fall=Math.max(0,A.fall-g),R.shell.visible=D||A.fall>0,A.rubble.visible=!D,R.shell.scale.y=D?1:Math.max(.001,1-(1-A.fall/.85)**2),R.shell.rotation.z=D?0:.05*Math.sin(A.fall*6),A.fall>0&&(T.shadowMap.needsUpdate=!0,E(R.x,1,R.z,7,10,0)))}y.forEach((A,R)=>{let D=x.huts[R],C=D.hp>0;if(C!==A.was&&(A.fall=C?0:.66,A.was=C,T.shadowMap.needsUpdate=!0,A.shell.children[0].castShadow=C),A.fall=Math.max(0,A.fall-g),A.shell.visible=C||A.fall>0,A.damage.visible=C&&D.hp<=100,A.ruin.visible=!C,C&&(A.shell.rotation.z=0),A.shell.scale.y=C?1:Math.max(.002,1-Math.pow(1-A.fall/.66,2)),A.fall>0){A.shell.rotation.z=.055*Math.sin(A.fall*6);for(let L=-1;L<=1;L+=2)E(D.x+L*D.w,1,D.z+Math.sin(A.fall*14)*D.d,5,7,0)}}),M.forEach(({crate:A,item:R},D)=>{A.visible=x.loot[D].at<=x.time&&(x.loot[D].k!==10||!!x.halls[x.loot[D].hall].hp),R.position.y=.91+.055*Math.sin(2.32*x.time+D),R.rotation.y=.25*Math.cos(x.time+D)}),w.forEach(({base:A,gun:R},D)=>{let C=x.players[D];A.visible=!!C.mounted&&(d||D!==v)&&!C.dead,A.visible&&(A.position.set(C.x,C.y,C.z),A.rotation.y=-C.yaw,R.rotation.x=C.pitch,R.position.z=-.54+C.shot*.64)})}}function vc(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},o={},a=n[0].morphTargetsRelative,l=new Vt;l.morphTargetsRelative=a;let c=0;for(let h=0;h<n.length;++h){let f=n[h],u=0,p=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let _ in f.attributes){if(!i.has(_))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+_+'" attribute exists among all geometries, or in none of them.'),null;s[_]===void 0&&(s[_]=[]),s[_].push(f.attributes[_]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let _ in f.morphAttributes){if(!r.has(_))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[_].length!==n[0].morphAttributes[_].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+_+'" morph attribute.'),null;o[_]===void 0&&(o[_]=[]),o[_].push(f.morphAttributes[_]),p++}if(p!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let _;if(t)_=f.index.count;else if(f.attributes.position!==void 0)_=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,_,h),c+=_}}if(t){let h=0,f=[];for(let u=0;u<n.length;++u){let p=n[u].index;for(let _=0;_<p.count;++_)f.push(p.getX(_)+h);h+=n[u].attributes.position.count}l.setIndex(f)}for(let h in s){let f=nm(s[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in o){let f=o[h][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<f;++u){let p=[];for(let b=0;b<o[h].length;++b)p.push(o[h][b][u]);let _=nm(p);if(!_)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(_)}}}return l}function nm(n){let e,t,i,r=-1,s=0;for(let c=0;c<n.length;++c){let h=n[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=h.gpuType),r!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*t}let o=new e(s),a=new nn(o,t,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let f=l/t;for(let u=0,p=h.count;u<p;u++)for(let _=0;_<t;_++){let b=h.getComponent(u,_);a.setComponent(u+f,_,b)}}else o.set(h.array,l);l+=h.count*t}return r!==void 0&&(a.gpuType=r),a}function mu(n,e=1e-4){e=Math.max(e,Number.EPSILON);let t={},i=n.getIndex(),r=n.getAttribute("position"),s=i?i.count:r.count,o=0,a=Object.keys(n.attributes),l=[],c=new Map,h=[],f=["getX","getY","getZ","getW"],u=e*.5,p=Math.log10(1/e),_=Math.pow(10,p),b=u*_;for(let y=0;y<s;y++){let S=i?i.getX(y):y,M="";for(let w=0,x=a.length;w<x;w++){let v=a[w],d=n.getAttribute(v),g=d.itemSize;for(let T=0;T<g;T++)M+=`${Math.trunc(d[f[T]](S)*_+b)},`}M in t?h.push(t[M]):(l.push(S),t[M]=o,h.push(o),o++)}let m=n.clone();for(let y in n.attributes)m.setAttribute(y,im(n.attributes[y],l,c));for(let y in n.morphAttributes)m.morphAttributes[y]=n.morphAttributes[y].map(S=>im(S,l,c));return m.setIndex(h),m}function im(n,e,t=new Map){let i=n.isInterleavedBufferAttribute,r=i?n.data:n,s=i?r.stride:n.itemSize,o=i?t.get(r):void 0;if(o===void 0){let l=new r.array.constructor(e.length*s);for(let c=0;c<e.length;c++)for(let h=0;h<s;h++)l[c*s+h]=r.array[e[c]*s+h];o=i?new r.constructor(l,s,r.meshPerAttribute):new n.constructor(l,n.itemSize,n.normalized,n.meshPerAttribute),o.setUsage(r.usage),i&&t.set(r,o)}let a=i?new n.constructor(o,n.itemSize,n.offset,n.normalized):o;return a.name=n.name,i||(a.gpuType=n.gpuType),a}function rm(n,e){let t=document.createElement("canvas");t.width=1024,t.height=512;let i=t.getContext("2d"),r=[],s=[],o=(c,h,f,u,p,_="#e3e9df")=>{i.fillStyle=_,i.font="900 "+u+"px Arial, sans-serif",i.fillText(c,h,f,p)},a=(c,...h)=>{i.fillStyle=c,i.fillRect(...h)};for(let c=0;c<2;c++){let h=c*160;a("#232f38",0,h,1024,160),a("#ec8534",810,h+6,207,148),o(["KESTREL","DRIFT","GHOST"][e],45,h+127,133,713),o("0"+(c+1),840,h+128,138,152,"#1a2930"),a("#839098",9,h+9,8,142),a("#d9e4e6",40,h+12,727,4)}a("#e3e4d8",0,327,426,178),o("N L X U   7 5 8 6 3 1",16,377,40,391,"#14232c");for(let c=19;c<410;c+=7)a("#282e32",c,393,2+Math.sin(c*.6)*1.9,66);o("MAX GROSS   32 500 KG",19,493,27,379,"#14232c"),o("NORTHLINE",452,433,103,556),o("A R C T I C    F R E I G H T",468,488,38,517);for(let c=0;c<1e4;c++)a(c%3?"#0f1f2740":"#cbc09c55",c*337.178%1024,c*1.173%512,1+c%6,1);function l(c,h,f,u,p,_,b,m,y,S){let M=new Vn(p,_),w=M.attributes.uv;for(let x=0;x<w.count;x++)w.setXY(x,(b+w.getX(x)*y)/1024,1-(m+S*(1-w.getY(x)))/512);M.rotateY(u),M.translate(c,h,f),r.push(M)}return{beacon(c,h,f){s.push(c,h,f)},gate(c,h,f,u){l(c,h,f,u>0?0:Math.PI,8.13,1.26,3,u>0?4:164,1018,152)},cargo(c,h,f,u,p,_){for(let b of[-1,1]){let m=(y,S,M,w,...x)=>{let v=_+(b<0?Math.PI:0),d=Math.sin(v),g=Math.cos(v);l(c+g*y+d*(u+.13),S,h-d*y+g*(u+.13),v,M,w,...x)};m(-f*.61,p-.65,Math.min(1.04,f*.42),.43,4,332,416,169),f>2.6&&m(f*.21,1.34,Math.min(f,3.6),.99,449,334,572,167)}},finish(){let c=new Tr(t);c.colorSpace=tn,c.anisotropy=4;let h=new Nt(vc(r),new ni({map:c,alphaTest:.43}));h.receiveShadow=!0,n.add(h);let f=new Vt;f.setAttribute("position",new gt(s,3));let u=new Oi(f,new dn({transparent:!0,blending:or,depthWrite:!1,vertexShader:`varying float gain;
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
     }`}));n.add(u)}}}function sm(n){for(let[e,t]of[-77,-47,-9,0,9,47,77].entries())for(let i=-475;i<476;i++){let r=i*.42,s=e===3?1.1:2.35,o=l=>t+s*Math.sin(l*.077+e*4)+.67*Math.sin(l*.17),a=.68+.26*Math.cos(r*.34+e)+.15*Math.sin(i*45);n.save(),n.translate(o(r),r),n.rotate(-Math.atan(o(r+.5)-o(r-.5)));for(let l of[-1,1])n.save(),n.translate(.96*l,0),n.fillStyle="rgba(72,108,144,"+.15*a+")",n.fillRect(-.36,-.22,.72,.46),n.fillStyle="rgba(54,79,115,"+.34*a+")",n.rotate(l*.35),n.fillRect(-.23,-.095,.46,.19),n.restore();n.restore()}}var Xv=`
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
}`,Yv=`varying vec2 st;
void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,hn=Math.random,pi=$;function om(n,e){let t=new Vn,i=new qr(Uint8Array.from({length:4096},()=>hn()*256),64,64,Ks);i.wrapS=i.wrapT=Mr,i.magFilter=i.minFilter=Tn,i.needsUpdate=!0;let r=x=>(n.add(x),x.visible=!1,x),s=[],o=[],a=[],l=[],c=new Oo(16744489,0,24,1.65);n.add(c);let h=0,f=new Qt,u=new pi(0,0,1),p=new rt,_=r(new rr(new ci,new qt,380)),b=r(new rr(t,new dn({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-1,vertexShader:"varying vec2 st;void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 st;
   void main(){
    vec2 p=st*2.-1.;float v=atan(p.y,p.x);
    float d=length(p)+.055*sin(v*17.)+.087*cos(7.*v);
    float edge=smoothstep(.37,.53,d);
    gl_FragColor=vec4(mix(vec3(.014,.019,.028),vec3(.56,.63,.7),edge),1.-smoothstep(.4,.93,d));
    #include <colorspace_fragment>
   }`}),80));_.frustumCulled=b.frustumCulled=!1;function m(x,v,d,g,T){let E=s.find(R=>!R.visible);if(!E&&s.length<76&&(E=r(new Nt(t,new dn({uniforms:{phase:{value:0},field:{value:i},seed:{value:0},heat:{value:0}},vertexShader:Yv,fragmentShader:Xv,transparent:!0,depthWrite:!1}))),s.push(E)),!E)return;let A=E.material.uniforms;A.heat.value=T,A.seed.value=hn()*47,E.position.copy(x),Object.assign(E,{visible:!0,velocity:v,size:d,life:g,age:0,spin:hn()*6})}function y(x,v,d,g,T,E,A){for(let R=0;R<d;R++){let D=new pi(hn()-.5,hn()-.4,hn()-.5).normalize();D.dot(v)<0&&D.reflect(v),D.addScaledVector(v,.18).multiplyScalar(T*(.34+hn()*.69)),a.length===_.instanceMatrix.count&&a.shift(),a.push({p:x.clone(),v:D,life:(.22+hn()*.42)*(T>12?1.75:1),color:g[R%g.length],size:E*(.45+hn()),hot:A})}}function S(x,v){if(x.k==="collapse")for(let D of l){let C=D.matrix.elements;Math.abs(C[12]-x.x)<7.5&&Math.abs(C[14]-x.z)<6.5&&C[13]<(x.house?13:5)&&(D.life=0)}if(x.k==="fire"||x.k==="arrival")for(let[D,C,L,N,U]of x.impacts||[]){if(x.i!==v&&["suit","vehicle"].includes(N))continue;let G=new pi;U&&G.setComponent(Math.abs(U)-1,Math.sign(U));let H=N==="snow"||N==="ice",re=N==="pine"||N==="lodge",ce=["freight","door","rail","vehicle","crane","case"].includes(N),Ie=new pi(D,C,L).addScaledVector(G,N==="freight"?.104:N==="snow"?.052:.03),ke=x.gun===7?2.2:x.gun===1?1.55:x.gun===3?.74:1;U&&!["pine","door"].includes(N)&&(l.length===80&&l.shift(),f.position.copy(Ie),f.quaternion.setFromUnitVectors(u,G),f.rotateZ(hn()*6),f.scale.setScalar(ke*(H?.29:.21)),f.updateMatrix(),l.push({matrix:f.matrix.clone(),life:H?6:24}));let le=H?[14874879,8826325,16777215]:re?[8934960,13804398,4731430]:ce?[16757049,16740387,16775365]:N==="suit"?[16304539,5596538,13625851]:[11188167,5854552,15002354];y(Ie,G,x.gun===3?5:ce?17:11,le,ce?10:5,ce?.022*ke:.044*ke,ce),m(Ie,G.clone().multiplyScalar(.56).add(new pi(.23,.61,0)),ke*(H?1.3:.8),H?.61:.37,H?-1:0)}if(!["blast","burst","pulse"].includes(x.k))return;let d=x.k==="blast",g=x.k==="pulse"&&x.type!==4,T=d?1.48:g?.53:.91,E=new pi(x.x,x.y+.52,x.z);for(let D=0;D<(g?5:11);D++){let C=D*2.4,L=hn()*1.55*T,N=new pi(Math.cos(C)*L,hn()*1.7*T,Math.sin(C)*L);m(E.clone().addScaledVector(N,.52),N.add(new pi(.45,1.47,0)),T*(3+hn()*4),g?.89:1.25+hn()*1.1,g?-1:1)}let A=new pi;y(E,A,95,g?[13236991,5229300]:[16774565,16752676,16731919],20*T,.043,!0),y(E,A,34,[3490646,1778740,10001824],14*T,.13,!1);let R=o.find(D=>!D.visible);!R&&o.length<6&&(R=r(new Nt(new Jr(.94,1,64),new qt({transparent:!0,side:rn,depthWrite:!1,blending:or}))),o.push(R)),R&&(R.position.copy(E),R.rotation.x=-Math.PI/2,R.material.color.set(g?8977151:16763783),R.age=0,R.visible=!0,R.radius=T*8),c.position.copy(E),c.color.set(g?9038591:16746795),c.intensity=T*120,h=Math.max(h,.047*T*Math.max(0,1-e.position.distanceTo(E)/28))}let M=-1;function w(x,v){if(v.time-M>.14){M=v.time;for(let g of v.fires)if(v.time>=g.start){let T=Dr(g.line);for(let E=0;E<=T;E+=3.4){let A=na(g.line,E),R=A.x+(hn()-.5)*3,D=A.z+(hn()-.5)*3,C=it(R,D,v.map);for(let N of v.ceilings)Math.abs(R-N.x)<N.w&&Math.abs(D-N.z)<N.d&&(C=Math.max(C,N.h));let L=new pi(R,C+.6,D);m(L,new pi(.5,4+hn()*2,.18),5+hn()*2,.79,1),y(L,new pi(0,1,0),2,[16759361,16730640],6,.034,!0)}}}c.intensity*=Math.exp(-x*9),e.rotateX((hn()-.5)*h),e.rotateZ((hn()-.5)*h),h*=Math.exp(-x*7);for(let g of s)if(g.visible){let T=(g.age+=x)/g.life;if(T>=1){g.visible=!1;continue}g.material.uniforms.phase.value=T,g.position.addScaledVector(g.velocity,x),g.scale.setScalar(g.size*(.2+.53*(1-Math.exp(-T*10))+.44*T)),g.quaternion.copy(e.quaternion),g.rotateZ(g.spin+T*.55)}for(let g of o)if(g.visible){let T=(g.age+=x)/.49;g.scale.setScalar(g.radius*Math.sqrt(T)),g.visible=T<1,g.material.opacity=.69*(1-T)}let d=0;for(let g=a.length-1;g>=0;g--){let T=a[g];if((T.life-=x)<=0){a.splice(g,1);continue}T.v.y-=x*13,T.p.addScaledVector(T.v,x),T.v.multiplyScalar(Math.exp(-x*1.8));let E=T.size*Math.min(1,T.life*7);f.position.copy(T.p),f.quaternion.setFromUnitVectors(u,T.v.clone().normalize()),f.scale.set(E,E,T.hot?E*(1+T.v.length()*.72):E*1.55),f.updateMatrix(),_.setMatrixAt(d,f.matrix),_.setColorAt(d++,p.set(T.color))}_.visible=!!d,_.count=d,d&&(_.instanceMatrix.needsUpdate=_.instanceColor.needsUpdate=!0),d=0;for(let g=l.length-1;g>=0;g--)(l[g].life-=x)<=0?l.splice(g,1):b.setMatrixAt(d++,l[g].matrix);b.count=d,b.visible=!!d,b.instanceMatrix.needsUpdate=!0}return{event:S,draw:w,dispose(){i.dispose(),_.dispose(),b.dispose()}}}function am(n){let e=Array.from({length:6},Dp),t=new Qt,i=new rt,r=new rt(15017499),s=new rt(16768323),o=new rr(new Vn(.246,.49).rotateX(-Math.PI/2),new dn({depthWrite:!1,transparent:!0,vertexShader:`varying vec2 coords;varying vec3 tint;
   void main(){coords=uv;tint=instanceColor;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 coords;varying vec3 tint;
   void main(){
    vec2 p=coords*2.-1.;
    float sole=length(vec2(p.x,(p.y-.35)*1.56));
    float heel=length(vec2(p.x*1.29,(p.y+.63)*2.85));
    float edge=min(sole,heel);
    float tread=step(.23,fract((p.y-.23*abs(p.x))*4.));
    gl_FragColor=vec4(tint*(.52+.48*tread),(1.-smoothstep(.82,1.,edge))*tint.r);
    #include <colorspace_fragment>
   }`}),384);return o.frustumCulled=!1,o.visible=!1,n.add(o),{dispose(){o.dispose()},draw(a,l,c){let h=0;for(let f of a.players)if(f.i%2!==l.i%2)for(let u of e[f.i](a.time,l,f)){let p=(S,M)=>u.roof?u.y:it(S,M,a.map),_=p(u.x,u.z),b=(p(u.x+.2,u.z)-p(u.x-.2,u.z))/.4,m=(p(u.x,u.z+.2)-p(u.x,u.z-.2))/.4;t.position.set(u.x,_+.068,u.z),t.quaternion.setFromUnitVectors(new $(0,1,0),new $(-b,1,-m).normalize()),t.rotateY(-u.yaw),t.updateMatrix();let y=Math.max(0,1-(a.time-u.at)/10);o.setMatrixAt(h,t.matrix),o.setColorAt(h++,i.copy(r).lerp(s,y*y).multiplyScalar(Math.min(1,y*3)))}o.visible=h>0,o.count=h,h&&(o.instanceMatrix.needsUpdate=o.instanceColor.needsUpdate=!0)}}}var os=new Map,_c=new Map;function Ke(n,e=0,t=0,i=0){let r=new er;return n.add(r),r.position.set(e,t,i),r}function fn(n,e,t,i,r,s,o,a,l,c=0,h=0,f=0){_c.has(e)||_c.set(e,e==="edge"?new ra(1,1,1,1,.095):e==="box"?new ci:e==="orb"?new Bs(1,16,12):e==="puff"?new Ar(1,0):e==="ring"?new Gs(.54,.105,9,32):e==="cyl"?new Zr(1,1,1,16):new Do(1,1,e==="peak"?5:12)),os.has(t)||os.set(t,t===tt?new qt({color:t}):new ni({color:t}));let u=new Nt(_c.get(e),os.get(t));return n.add(u),u.position.set(i,r,s),u.scale.set(o,a,l),u.rotation.set(c,h,f),u}var pe=(n,...e)=>fn(n,"edge",...e),q=(n,...e)=>fn(n,"box",...e),Tt=(n,...e)=>fn(n,"orb",...e),Je=(n,...e)=>fn(n,"cyl",...e),sa=(n,...e)=>fn(n,"cone",...e),bc=(n,...e)=>fn(n,"ring",...e);function Ut(n){let e=[],t=n.matrixWorld.clone();n.updateWorldMatrix(!0,!0),t.copy(n.matrixWorld).invert(),n.traverse(r=>{if(!r.isMesh)return;let s=r.geometry.index?r.geometry.toNonIndexed():r.geometry.clone();s.applyMatrix4(t.clone().multiply(r.matrixWorld)),s.deleteAttribute("uv");let o=new Float32Array(s.attributes.position.count*3),a=r.material.color.clone();r.material.isMeshBasicMaterial&&a.multiplyScalar(2.9);for(let l=0;l<o.length;l+=3)a.toArray(o,l);s.setAttribute("color",new nn(o,3)),e.push(s)}),n.clear();let i=new Nt(vc(e),new ni({vertexColors:!0}));return i.castShadow=i.receiveShadow=!0,n.add(i),i}var tt=16760412,un=14806522,Ce=5662069,Pt=1251872,ye=2371645,Lt=922910,as=2246234,ft=15688994,Zt=12701146,Zn=11962450,Ee=Math.PI;function mt(n,e,t,i,r,s=r){let o=new $(...t),a=new $(...i).sub(o),l=q(n,e,...o.addScaledVector(a,.5).toArray(),r,a.length(),s);return l.quaternion.setFromUnitVectors(new $(0,1,0),a.normalize()),l}function qv(n,e,t){let i=Ke(n,e.x,0,e.z),r=[12013348,1535369,9662795][t],s=[8491675,5795460,8221032][t];for(let o of e.parts){let a=o.x-e.x,l=o.z-e.z,c=2*o.w,h=2*o.d,f={tread:Ce,roof:un,deck:4542037,divider:ye,sill:s,post:ye,lintel:r}[o.k]||s;q(i,f,a,(o.h+o.base)/2,l,c,o.h-o.base,h),o.k==="tread"&&(q(i,ye,a,o.h+.008,l,c,.016,.294),q(i,tt,a,o.h+.022,l+Math.sign(a)*.112,c-.22,.031,.038)),o.k==="sill"&&q(i,ye,a,o.h-.04,l,c,.095,h+.14)}q(i,Ce,0,.012,0,11.4,.024,11.4);for(let o=0;o<e.levels;o++){let a=o*4;for(let l of[-1,1]){let c=Ke(i,0,a,l*5.8);c.rotation.y=l===1?0:Ee,q(c,ye,0,3.82,.26,12.28,.31,.36),q(c,un,0,3.99,.27,12.37,.082,.4);for(let f of[-1,1]){q(c,ye,f*5.67,1.83,.16,.67,3.66,.49),q(c,Zt,f*5.67,2.06,.41,.16,1.68,.024);for(let u=0;u<3;u++)q(c,ye,f*4,.23+u*.25,.21,3.2,.031,.031)}if(!o)for(let f of[-1,1]){q(c,tt,0,3.23,f*.34,3.78,.105,.12);for(let u of[-1,1])q(c,r,2.14*u,1.5,f*.31,.2,3,.17)}let h=Ke(i,l*5.8,a,0);h.rotation.y=l*Ee/2,q(h,r,0,3.12,.22,11.5,.98,.05);for(let f=-5;f<=5;f++)q(h,Ce,f,1.98,.27,.073,3.96,.1);for(let f of[-1,1]){q(i,ye,0,a+3.68,f*3.75,3.5,.15,.44),q(i,tt,0,a+3.58,f*3.75,3.2,.045,.3),q(i,ye,0,a+.036,f*4.44,3.98,.03,1.27);for(let u=-2;u<=2;u++)q(i,Ce,u*.71,a+.053,f*4.44,.065,.014,1.26)}for(let f=0;f<=o;f++)for(let u of[-.25,.25])q(c,tt,(f-o/2)*.3,3.15,u,.15,.47,.045);for(let f=0;f<=o;f++)q(h,tt,(f-o/2)*.34,2,-.24,.16,1.16,.055)}if(o<e.levels-1){let l=o?-1:1;for(let c=0;c<3;c++)for(let h of[-1,1])mt(i,tt,[l*4.05+h*.55,a+.07,l*(4.7-.44*c)],[l*4.05,a+.07,l*(4.41-.44*c)],.09);q(i,r,l*2.6,a+4.89,0,.25,.21,6.04),mt(i,Zn,[l*5.41,a+1,l*3],[l*5.41,a+5,-l*3],.096);for(let c of[-1,1])q(i,tt,l*2.6,a+2.5,c*3.01,.13,4.8,.031)}}return Ut(i),i}function Zv(n,e){for(let x of n.halls)x.shell=qv(e,x,n.map);let t=91,i=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,r=Ke(e),s=Ke(e),o=rm(e,n.map),a=new Fo,l=a.load("snow.webp");l.wrapS=l.wrapT=Mr,l.colorSpace=tn,l.anisotropy=4;let c=jp(a,l),h=c.coat,f=em(e,a,n.map,()=>{Mc.shadowMap.needsUpdate=!0});Qp(e,n.map,h);let u=a.load("range.webp");u.wrapS=br,u.repeat.set(2,1),u.colorSpace=tn;let p=new Nt(new Bs(505,96,64),new qt({side:An,map:u,color:[16775672,8492992,13952760][n.map],fog:!1})),_=p.geometry.attributes.uv;for(let x=0;x<_.count;x++){let v=_.getY(x)-.5;_.setY(x,.45+.55*Math.tanh(v*5.6))}p.rotation.y=.86,p.visible=!!u.image,e.add(p),p.userData.surfaces=c;let b=document.createElement("canvas");b.width=1024,b.height=2048;let m=b.getContext("2d");m.fillStyle="#fff",m.fillRect(0,0,1024,2048),m.translate(512,1024),m.scale(4,2048/448);for(let x=-88;x<88;x+=2)for(let v=-160;v<160;v+=2)On(x,v,n.map)<-.8&&(m.fillStyle="#98bfd3",m.fillRect(x,v,2.03,2.03));sm(m);for(let x of n.walls)if(!(x.hall!=null||x.base||x.hut!=null))for(let v=0;v<7;v++){let d=v*.35;m.fillStyle="rgba(22,47,76,.115)",m.fillRect(x.x-x.w-d,x.z-x.d-d,2*(x.w+d),2*(x.d+d))}for(let x of n.caves){let v=m.createLinearGradient(x.x-6,x.z,x.x+6,x.z);v.addColorStop(0,"#235c82"),v.addColorStop(.5,"#6bb4c9"),v.addColorStop(1,"#22618a"),m.fillStyle=v,m.fillRect(x.x-10,x.z-x.d,20,x.d*2);for(let d=-1;d<=1;d+=2)m.fillStyle="#94dbea",m.fillRect(x.x-4,x.z+d*(x.d+1),8,.46)}let y=new Vn(256,448,128,224),S=y.attributes.position;for(let x=0;x<S.count;x++)S.setZ(x,On(S.getX(x),-S.getY(x),n.map));y.computeVertexNormals();let M=new Nt(y,new ni({map:new Tr(b),color:14740983}));M.receiveShadow=!0,M.rotation.x=-Ee/2,e.add(M),M.material.map.colorSpace=tn,M.material.map.anisotropy=4,h(M.material,"ground");for(let x of[1,-1]){let v=Ke(r,48*x,0,47*x);x<0&&(v.rotation.y=Ee),q(v,Ce,0,2.49,-5,10,5,10),q(v,Ce,0,2.32,9,10,.36,Math.hypot(18,5),Math.atan(5/18));for(let d=0;d<18;d++){q(v,ye,0,5.02-d*5/18,d,9.9,.058,.14,.27);for(let g of[-1,1])q(v,d%3?Zt:ft,g*4.3,5.05-d*5/18,d,.38,.03,.87,.27)}}for(let x=0;x<4;x++){let v=Ke(r);v.rotation.y=x*Ee/2;let d=x%2?200:88,g=x%2?88:200;for(let T=-d;T<d;T+=8){let E=x%2?On(g,-T,n.map):0;q(v,Ce,T,E+1,g+.5,.23,3.3,.23),q(v,ft,T,E+2.3,g+.5,.29,.4,.29);for(let A of[.5,1.7])mt(v,Ce,[T,E+A,g+.5],[T+8,A+(x%2?On(g,-T-8,n.map):0),g+.5],.09);for(let A=0;A<(n.map===2?5:3);A++){let R=T+i()*8,D=g+2+i()*9,C=Math.cos(v.rotation.y),L=Math.sin(v.rotation.y),N=C*R+L*D,U=C*D-L*R;f.pine(N,On(N,U,n.map),U,6+i()*(n.map===2?15:11),!0)}}}if(n.hold)for(let x=0;x<64;x++){let v=Ke(r);v.rotation.y=2*Ee*x/64,q(v,tt,0,.082,Bn.r,1.07,.14,.29),x%8===0&&(Je(v,ye,0,.76,Bn.r,.105,1.54,.105),Je(v,tt,0,1.32,Bn.r,.133,.67,.133))}function w(x,v,d,g){let T=Ke(x,v,2.24,d);T.rotation.y=g,q(T,ye,0,0,0,1.13,1.39,.074);for(let E of[-1,1]){q(T,tt,E*.536,0,.052,.055,1.39,.04);for(let A of[-.2,.25])mt(T,7471079,[E*.353,A-.14,.064],[0,A+.15,.064],.135,.065)}}for(let x of n.roofs){if(x.building){if(x.hatch){let d=Ke(n.halls[x.hall].shell,x.hatch.x-x.x,x.h-4.06,x.hatch.z-x.z);for(let g of[-1,1])q(d,ft,g*.59,2,0,.086,4,.1),q(d,tt,g*.71,4.02,0,.08,.04,1.46),q(d,Zn,0,4.02,g*.7,1.45,.04,.08);for(let g=0;g<10;g++)q(d,Zt,0,.25+g*.365,0,1.22,.066,.1);q(d,ye,0,3.75,0,1.5,.06,1.5),q(d,ye,0,4,0,1.42,.04,1.41),Ut(d)}continue}let v=Ke(r,x.x,0,x.z);if(x.j<0&&(v.rotation.y=Ee),x.crane){for(let d of[-1,1]){for(let g of[-1,1]){q(v,ft,.64*g,7.46,d*3.83,.15,14.92,.16);for(let T of[1.1,5.4,9.6,13.77])q(v,ye,.64*g,T,d*2.83,.13,.14,2);q(v,tt,.63*g,2.4,d*3.94,.12,1,.09)}w(v,0,d*3.98,d<0?Ee:0);for(let g=.25;g<14.45;g+=.4)q(v,Zt,0,g,d*3.85,1.24,.09,.15);q(v,ft,0,13.82,3.68*d,7.36,.24,.1),q(v,ft,3.68*d,13.82,0,.1,.24,7.36);for(let g=-3;g<=3;g+=1.5)q(v,tt,g,13.82,3.75*d,.7,.13,.08),q(v,tt,3.75*d,13.82,g,.08,.13,.7)}continue}if(x.tower){for(let d of[-1,1]){for(let g of[-1,1]){q(v,ft,7.48*d,7.64,.6*g,.16,15.28,.14),q(v,Ce,6*d,7,4*g,.84,14,.84);for(let T=1;T<14;T+=4)q(v,ft,6*d,T,4*g,.9,.39,.9)}w(v,7.68*d,0,d*Ee/2);for(let g=.23;g<14.9;g+=.39)q(v,Zt,d*7.52,g,0,.17,.087,1.24);for(let g of[6.4,13.7]){q(v,ye,0,g,4*d,12.75,.43,.74),q(v,Ce,6*d,g,0,.66,.46,8.4);for(let T of[-1,1])mt(v,Ce,[-6*T,g-6,4*d],[6*T,g,4*d],.22),mt(v,Ce,[6*d,g-6,-4*T],[6*d,g,4*T],.22)}q(v,ft,0,14.1,5.31*d,14.6,.29,.1);for(let g=-5;g<=5;g+=2)q(v,tt,g,14.1,5.38*d,.85,.13,.12)}Je(v,ye,3.7,18,2,.075,5.8,.075),Tt(v,tt,3.7,20.95,2,.18,.21,.18),q(v,ft,2.83,20.3,2,1.76,.85,.08),q(v,Zt,2.83,20.3,2,.3,.85,.1);continue}for(let d of[-1,1]){q(v,ft,-7.49,2.68,d*.63,.14,5.34,.14);for(let g of[1,3.6])q(v,ye,-7.23,g,d*.63,.51,.15,.15);q(v,Ce,d*6.9,2.17,5.31,.25,4.4,.24),q(v,tt,d*5.45,4.12,5.38,1.95,.18,.18),q(v,ft,d*4,5.16,-5.12,5.45,.18,.05)}w(v,-7.66,0,-Ee/2);for(let d=.24;d<4.75;d+=.39)q(v,Zt,-7.52,d,0,.15,.082,1.28);for(let d of[[1,5],[6.65,1]]){let g=Ke(v,d[0],0,d[1]);d[0]>3&&(g.rotation.y=Ee/2);for(let T of[-1,1]){q(g,ye,2.11*T,1.55,0,.25,3.1,.84);for(let E=0;E<6;E++)q(g,ft,2.11*T,.26+E*.47,0,.26,.2,.85,0,0,-.34)}q(g,ye,0,3.21,0,4.62,.41,1);for(let T of[-1,1])q(g,tt,0,3.24,.51*T,2.9,.107,.07)}}for(let x of n.solid){if(x.hall!=null||x.hut!=null||["door","cliff","spire","vault"].includes(x.k))continue;let{k:v,x:d,z:g,w:T,d:E,h:A,base:R}=x;if(v==="pine"){f.pine(d,On(d,g,n.map),g,8.5+i()*3);continue}let D=Ke(r,d,R,g);A-=R,T<E&&(D.rotation.y=Ee/2,[T,E]=[E,T]);let C=["lab","lodge","radar","shed"].includes(v),L=C?[9872817,4544880,6636601][n.map]:v==="freight"?[10963763,2775408,5333093,8806977][Math.floor(i()*4)]:v==="crane"?14710816:v==="case"?5067852:8622235;if(v==="rock"){let N=new ra(2,2,2,3,.57),U=N.attributes.position;for(let H=0;H<U.count;H++){let re=U.getX(H),ce=U.getY(H),Ie=U.getZ(H),ke=.99+.047*Math.sin(6*re+5*Ie+g)*Math.cos(6*ce+d)-.08*ce;U.setXYZ(H,re*ke,Math.min(1,ce+.087*Math.sin(4*re+3*ce+g)*Math.cos(4*Ie+d)),Ie*ke)}N.deleteAttribute("uv"),N.deleteAttribute("normal");let G=fn(s,"puff",Ce,d,R+A*.32,g,x.w,A*.68,x.d);G.geometry=mu(N),G.geometry.computeVertexNormals();for(let H=0;H<3;H++)fn(s,"orb",Ce,d+Math.cos(2.1*H+d)*x.w*.79,R+A*.1,g+Math.sin(2.1*H+d)*x.d*.79,x.w*.32,A*(.22+.06*H),x.d*.29);continue}if(v==="freight"&&o.cargo(d,g,T,E,A,D.rotation.y),q(D,L,0,A/2,0,T*2,A,E*2),q(D,un,0,A+.035,0,T*2+.07,.09,E*2+.07),!((v==="rail"||v==="barrier"||v==="roof")&&(q(D,v==="barrier"?ft:ye,0,A-.19,0,T*2+.05,.15,E*2+.06),v==="rail"))){if(v==="crane"&&(q(D,L,0,A-1,-9,2,1.2,26),q(D,ye,0,A-.8,-18,1,1.6,2),q(D,Pt,0,A-3.5,-18,.07,5,.07),q(D,ft,0,A-6,-18,1,.6,1),q(D,Ce,0,A+1,0,3,2,4),mt(D,Ce,[0,A+2,0],[0,A,-20],.11)),v==="lab"||v==="shed"){let N=Ke(D,-T*.54,A,-E*.47);for(let U of[-1,1]){mt(N,Ce,[U*.97,0,0],[U*.32,8,0],.106);for(let G=0;G<4;G++)mt(N,Ce,[U*(.97-.163*G),2*G,0],[-U*(.81-.163*G),2*G+2,0],.064)}q(N,Pt,0,7.15,0,1.73,.12,.12),q(N,tt,0,8.24,0,.19,.19,.19),mt(N,Ce,[0,0,0],[0,10,0],.07),o.beacon(...N.localToWorld(new $(0,8.24,0)).toArray())}if(v==="radar"){Je(D,ye,0,A+.66,0,3.75,1.32,3.75),fn(D,"puff",un,0,A+3,0,5.7,5.7,5.7).geometry=Jv;for(let N=0;N<10;N++)q(D,N%2?tt:Ce,Math.cos(N*Ee/5)*3.78,A+.85,Math.sin(N*Ee/5)*3.78,.25,.25,.25)}if(C)if(q(D,ye,0,A-.25,0,T*2+.36,.4,E*2+.36),v==="lodge"){for(let N of[-1,1])for(let U=0;U<12;U++)q(D,L,N*(T-.04),A+U*.18,0,.13,.19,2*E*(1-U/12));for(let N of[-1,1])q(D,un,0,A+1.05,N*E*.52,2*T+1,.33,E*1.25,N*Math.atan(2.3/E));q(D,Pt,T*.5,A+.9,1,.9,3.6,.86)}else{q(D,Ce,T*.42,A+.71,0,3,1.4,2.7),q(D,un,T*.42,A+1.44,0,3.15,.13,2.88);for(let N=0;N<6;N++)q(D,ye,T*.42,A+.3+N*.15,1.37,2.61,.077,.04);q(D,Ce,-T+.8,A+3,0,.14,6,.14);for(let N=0;N<4;N++)q(D,N===3?tt:Ce,-T+.8,A+4.4+N*.5,0,N===3?.28:1.5,.16,.16)}for(let N of[-1,1]){let U=Ke(D,0,0,E*N);if(N===-1&&(U.rotation.y=Ee),C){for(let G=-T+.2;G<T;G+=.57)q(U,L,G,A/2,.024,.058,A,.064);q(U,ye,0,.4,.06,T*2,.8,.14),q(U,v==="lodge"?3288619:ft,0,A-1,.056,T*2,.48,.14);for(let G=-T+.7;G<T-1.6;G+=2.35){q(U,ye,G+1,A-2.1,.105,2.21,1.33,.14);for(let H of[-1,1])q(U,i()<.19?tt:as,G+1+.51*H,A-2.1,.186,.925,1.09,.04);q(U,un,G+1,A-2.78,.19,2.26,.1,.25)}q(U,Ce,0,1.5,.2,2,3,.23),q(U,Pt,0,1.41,.32,1.69,2.79,.12),q(U,tt,0,2.97,.39,1.48,.117,.19),o.beacon(...U.localToWorld(new $(0,2.97,.5)).toArray()),q(U,Zn,.5,1.2,.38,.29,.07,.15)}if(v==="freight"||v==="case"){for(let G=-T+.25;G<T;G+=.4)q(U,new rt(L).multiplyScalar(.72).getHex(),G,A/2,.035,.19,A-.24,.087);for(let G of[-1,1])q(U,ye,G*(T-.12),A*.5,.066,.18,A,.16),q(U,v==="case"?Zn:Zt,G*(T-.32),A-.4,.108,.24,.39,.04),q(D,ye,T*N,A*.5,G*E*.53,.08,A,.11);for(let G=0;G<=A;G+=2.7)q(U,ye,0,G,.05,T*2,.14,.14);if(v==="freight"){for(let G of[-1,1]){q(U,Ce,G*(T-.28),A*.5,.14,.07,A-.06,.08);for(let H of[.43,1.98])q(U,ye,G*(T-.27),H,.18,.24,.14,.12);q(U,Zn,G*(T-.27),.9,.2,.1,.28,.08)}continue}q(U,Zt,-T*.55,A-.7,.11,1,.62,.05);for(let G=0;G<4;G++)q(U,ye,-T*.55,A-.52-.1*G,.14,.8-G%2*.25,.045,.03)}if(v==="lintel"&&T>9&&Math.abs(g)===163){for(let G of[.13,A-.17])q(U,ye,0,G,.12,2*T,.28,.33),q(U,Ce,0,G,.31,2*T,.066,.09);for(let G of[-1,1]){for(let H=0;H<4;H++){let re=4.25+H*1.9;q(U,ye,G*re,A*.5,.12,.2,A,.27),mt(U,Ce,[G*re,H%2?.26:A-.26,.14],[G*(re+1.9),H%2?A-.26:.26,.14],.21,.21)}q(U,ye,G*11.7,A*.5,.16,.57,A,.3);for(let H=0;H<5;H++)q(U,H%2?Lt:ft,G*11.7,.54+H*.43,.325,.57,.28,.04,0,0,-G*.33);q(U,Pt,G*4.33,A-.69,.29,.77,.54,.36),q(U,tt,G*4.33,A-.71,.49,.57,.28,.05);for(let H=0;H<4;H++)q(U,Lt,G*4.33-.24+H*.16,A-.71,.53,.028,.34,.03);q(U,ft,G*4.34,.84,.268,.18,.8,.09)}q(U,ye,0,A*.5,.105,8.24,1.47,.24),o.gate(d,R+A*.5,g+N*(E+.25),N);for(let G of[-1,1])o.beacon(d+4.33*G,R+A-.71,g+N*(E+.57));continue}if(v==="wall"||v==="lintel"){for(let G=-T+.25;G<T;G+=2.1)q(U,Ce,G,A*.5,.03,.16,A,.07);q(U,ft,0,A-.52,.05,2*T,.25,.08)}}}}for(let x of n.pads)if(x.type==="tank"){let v=Ke(r,x.x,.015,x.z);q(v,Ce,0,0,0,5.8,.05,7.5);for(let d of[-1,1])for(let g=-3;g<=3;g++)q(v,tt,d*2.53,.04,g,.56,.05,.48,0,-d*.3)}for(let x of n.pads)if(x.type==="heli"){let v=Ke(r,x.x,.01,x.z);Je(v,Ce,0,0,0,5.2,.04,5.2);for(let d of[-1,1])q(v,Zt,d,.032,0,.48,.02,3.7);q(v,Zt,0,.032,0,2,.02,.43);for(let d=0;d<32;d++){let g=d*Ee/16;q(v,d%4?Zt:ft,4.6*Math.sin(g),.032,4.6*Math.cos(g),.89,.03,.26,0,g)}}a_(e,r,n,h),h(Ut(r).material),f.finish(),o.finish(),s.children.length&&h(Ut(s).material,"ridge");for(let x of[-1,1]){let v=document.createElement("canvas");v.width=512,v.height=160;let d=v.getContext("2d");d.fillStyle="#18242f",d.fillRect(0,0,512,160),d.fillStyle="#e8edef",d.font="bold 92px Arial",d.fillText(["KST","DRF","GHP"][n.map]+"    "+(x>0?"01":"02"),25,103),d.fillStyle="#e17834";for(let T=0;T<10;T++)d.fillRect(24+47*T,124,33,11);let g=new Nt(new Vn(3.34,1.04),new ni({map:new Tr(v)}));e.add(g),g.rotation.y=x===1?0:Ee,g.position.set(3*x,1.59,56.64*x)}return p}var Jv=new Ar(1,3);function Kv(n){let e=Ke(n),t=Ke(e),i=5465695,r=11846338;pe(t,ye,0,.8,0,3.52,1.14,5.45),pe(t,i,0,1.26,0,3.85,.56,5.64),pe(t,r,0,1.36,-2.77,3.68,.26,.94,-.42),pe(t,Ce,0,.97,-2.91,2.46,.35,.25);for(let a of[-1,1]){pe(t,Pt,1.59*a,.57,0,.94,1.03,5.43);for(let l=-3;l<=3;l++)Je(t,Ce,2.056*a,.57,l*.737,.378,.086,.378,0,0,Ee/2),Je(t,ye,2.111*a,.57,l*.737,.184,.06,.184,0,0,Ee/2);for(let l=0;l<17;l++)pe(t,Lt,1.64*a,.082,(l-8)*.33,.99,.14,.26);for(let l=-2;l<=2;l++)pe(t,l===0?r:i,2.07*a,1.22,l*1.05,.19,.74,1),pe(t,ye,2.17*a,1.3,l*1.05,.045,.073,.82);pe(t,tt,1.52*a,1.36,-3.03,.33,.17,.1),pe(t,ft,1.44*a,1.26,2.85,.39,.135,.081)}for(let a=0;a<10;a++)pe(t,Pt,0,1.56,1.24+a*.14,2.1,.05,.07);Ut(t);let s=Ke(e,0,1.52,0);e.turret=s,Je(s,ye,0,.12,0,1.49,.28,1.55),pe(s,i,0,.59,.19,2.67,.87,2.82),pe(s,r,0,1.02,.19,2.64,.11,2.79);for(let a of[-1,1])pe(s,Ce,a*1.32,.57,0,.34,.79,2.6,0,a*.11,a*.23),pe(s,r,a*.77,.68,-1.25,1.16,.65,.43,-.28,-a*.22),pe(s,ft,a*1.51,.58,.52,.088,.48,.33),Je(s,Lt,a*.67,1.21,1.15,.023,1.97,.023);Je(s,ye,.46,1.13,.49,.56,.16,.56),pe(s,as,-.51,1.23,-.49,.77,.32,.43),Ut(s);let o=Ke(s,0,.61,-1.26);e.gun=o,Je(o,ye,0,0,-1.72,.165,3.94,.165,Ee/2);for(let a of[.2,.81,2.86,3.56])Je(o,a===2.86?ft:Ce,0,0,-a,.217,.24,.217,Ee/2);return Je(o,Lt,0,0,-3.7,.119,.024,.119,Ee/2),Ut(o),e}function jv(n){let e=Ke(n),t=Ke(e),i=8778700;q(t,Lt,0,.56,-.82,3.4,.43,.24),q(t,ye,0,.39,-.738,2.75,.087,.12),q(t,Pt,0,-.5,-.82,3.6,.47,.22),q(t,Ce,0,-.293,-.73,2.5,.07,.17),q(t,ye,0,-.351,-.673,1.96,.105,.18,-.26);for(let s of[-1,1]){q(t,ye,.97*s,0,-.79,.44,1.1,.19,0,.22*s,-.15*s),mt(t,Ce,[s*.69,.38,-.75],[s*.815,-.31,-.75],.061,.075);for(let o=-4;o<=4;o++)Je(t,Ce,o*.16,.374,-.661,.015,.034,.015,Ee/2);q(t,Lt,s*.414,-.337,-.577,.335,.184,.036,-.21),q(t,as,s*.414,-.329,-.549,.286,.14,.024,-.21);for(let o=0;o<10;o++)q(t,o>7?tt:i,s*(.3+o*.026),-.3,-.534,.018,.037,.01);for(let o=0;o<3;o++)q(t,Ce,s*.394,-.338-o*.013,-.521,.19-.031*o,.006,.008),q(t,ft,s*(.196+o*.027),-.329,-.54,.018,.034,.013);for(let o=0;o<7;o++)q(t,Lt,s*(.56+o*.019),-.317,-.542,.012,.079,.054,-.23);for(let o=0;o<3;o++)Je(t,o===2?ft:Ce,s*(.072+o*.052),-.305,-.56,.018,.061,.018,Ee/2);for(let o=0;o<8;o++)q(t,o%3?ye:tt,s*(.29+o*.035),.339,-.69,.024,.012,.01)}q(t,Lt,0,.347,-.655,.36,.095,.077);for(let s=-5;s<=5;s++)q(t,s===0?tt:i,.022*s,.331,-.611,.006,s%2?.013:.024,.005);Ut(t);let r=Ke(e,0,-.33,0);e.barrel=r,Je(r,Ce,0,0,-1.83,.104,1.7,.104,Ee/2);for(let s of[-1.15,-1.71,-2.12,-2.54])Je(r,s===-2.12?ft:ye,0,0,s,.118,.087,.118,Ee/2);return Ut(r),e}function $v(n){let e=Ke(n),t=Ke(e),i=Ke(e,0,1.49,-1.17),r=[],s=16052956;Tt(t,s,0,1.07,0,.64,.74,1.4),Tt(t,s,0,1.39,-.78,.6,.61,.82),Tt(t,un,0,1.12,1.28,.21,.23,.18),Tt(i,s,0,0,-.22,.47,.47,.56),Tt(i,14868172,0,-.09,-.66,.31,.25,.34),Tt(i,Lt,0,-.04,-.94,.17,.11,.1);for(let o of[-1,1]){Tt(i,s,o*.35,.35,-.14,.14,.15,.1),Tt(i,ye,o*.35,.35,-.2,.071,.08,.048),Tt(i,Lt,o*.24,.09,-.68,.06,.054,.052);for(let a of[-1,1]){let l=Ke(e,.39*o,.94,.85*a);Tt(l,s,0,-.31,0,.26,.62,.32),Tt(l,un,0,-.8,-.085,.25,.15,.37),Ut(l),r.push({leg:l,phase:o*a})}}return Ut(t),Ut(i),o=>{if(e.visible=!!o,!o)return;let a=Math.sin(o.walk);e.position.set(o.x,o.y+.04*Math.abs(a),o.z),e.rotation.y=-o.yaw,i.rotation.x=o.swipe?.43*Math.sin(o.swipe*5):.08*a,t.rotation.x=o.swipe?.16:0;for(let{leg:l,phase:c}of r)l.rotation.x=a*.55*c}}function hm(n,e,t=-1){let i=um(n,e,t),r=Ke(i),s=Ke(i,0,4.65,0),o=e?4781020:16738358;for(let l of[-1,1])q(r,o,l*.329,1.31,0,.11,.14,.31);if(pe(r,o,0,1.26,.402,.42,.096,.036),t===0){for(let l of[.49,-.29])q(r,1270347,0,1.17,l,.33,.33,.06),q(r,15663088,0,1.17,l,.084,.25,.074),q(r,15663088,0,1.17,l,.25,.084,.074);for(let l of[-1,1])q(r,1471057,.444*l,1.35,-.046,.02,.2,.206),q(r,Zt,.445*l,1.35,-.046,.032,.14,.05),q(r,Zt,.445*l,1.35,-.046,.032,.05,.14)}Ut(r);for(let l=-3;l<=3;l++){let c=l*.46,h=1.47-.33*c*c;Tt(s,l===0||Math.abs(l)===3?o:6387590,c,h,0,.44,.49,1.72,0,0,-c*.52);for(let f of[-1,1])mt(s,Zt,[c,h-.07,1.27*f],[Math.sign(c)*.23,-3.29,.16*f],.021)}Ut(s),i.chute=s;let a=fn(i,"puff",o,0,2.35,0,.15,.18,.15);return a.material=new qt({color:o}),i.flag=a,i}function Qv(n){let e=Array.from({length:6},(t,i)=>hm(n,i<3,i%3));return(t,i)=>{for(let r of e)r.visible=!1;for(let r of t.squad){let s=e[(ze(r.i,i)?0:3)+r.slot];s.visible=!0,s.position.set(r.x,r.y,r.z),s.rotation.y=-r.yaw,s.chute.visible=r.air,s.chute.rotation.z=.088*Math.sin(t.time*2.3+r.slot);let o=te(r,t.players[i]);s.flag.visible=ze(r.i,i)&&!r.air&&o>2.6,s.flag.material.color.setHex(r.slot?4781020:7077753),s.flag.scale.setScalar(Math.min(1,o/9)*(r.healing?.18+.035*Math.sin(t.time*9):.15));let a=rs(t,r);r.healing&&a&&(s.rotation.y=-Math.atan2(a.x-r.x,r.z-a.z)),s.chest.rotation.x=(r.retreat?-.22:0)+r.hit*1.6-(r.healing?.36:.024*Math.cos(t.time*3)),s.scale.y=r.healing?.78:1;for(let l of[-1,1])s[l].rotation.x=r.air?.22+l*.2:l*.52*Math.sin(r.walk)}}}function e_(n,e){if(e==="tank")return Kv(n);let t=Ke(n),i=Ke(t),r=e==="heli";if(r){Tt(i,ye,0,1.62,-.34,1.39,1.31,2.48),Tt(i,as,0,1.87,-1.06,1.34,1.08,1.87),pe(i,ye,0,1.38,.24,2.72,1.63,2.37),pe(i,Ce,0,1.27,-1.96,2,.31,1.53,.08),mt(i,ye,[0,1.57,-2.93],[0,2.87,-1.86],.13),mt(i,ye,[0,1.66,1],[0,2.46,6.65],.47,.52),mt(i,ye,[0,2.17,6.06],[0,3.94,6.92],.23,.57),pe(i,ft,0,3.76,6.84,.25,.24,.59),pe(i,Ce,0,2.54,5.76,3,.12,.48);for(let s of[-1,1]){pe(i,Ce,1.38*s,1.42,.18,.078,1.52,1.72),pe(i,Lt,1.419*s,1.916,.14,.054,.794,1.62);for(let o of[-1,1])pe(i,as,1.45*s,1.92,.14+o*.39,.052,.676,.718);pe(i,Pt,s*1.438,1.48,.734,.044,.067,.27);for(let o=0;o<8;o++)q(i,Ce,s*1.177,2.71,.33+.105*o,.05,.442,.046,.27);pe(i,tt,s*1.46,1.03,-.51,.04,.1,.21),pe(i,ft,s*1.437,1.07,.22,.04,.069,1.14),mt(i,Ce,[1.57*s,.39,-.89],[1.57*s,.39,.98],.078),mt(i,ye,[1.42*s,1.34,-1.24],[s,2.84,-.83],.15),pe(i,ft,1.38*s,1.24,.14,.035,.23,2.52),Je(i,Pt,s*.75,2.7,.93,.42,2.5,.42,Ee/2),Je(i,Ce,s*.75,2.7,2.04,.43,.13,.43,Ee/2);for(let o of[-1.13,1.13])mt(i,Ce,[1.5*s,.21,o],[.85*s,.94,o],.13);mt(i,ye,[s*1.55,.13,-2],[s*1.55,.13,2.2],.16),mt(i,ye,[s*1.55,.13,-2],[s*1.55,.43,-2.56],.16),pe(i,tt,s*.7,1.1,-2.46,.4,.15,.13)}Je(i,Ce,0,3.16,0,.18,1.1,.18)}else{pe(i,Lt,0,.31,.58,.71,.54,1.65);for(let s=0;s<13;s++)pe(i,ye,0,.29,s*.126-.1,.78,.57,.06);pe(i,Pt,0,.73,.64,.75,.32,1.4),pe(i,ye,0,.63,-.51,1.26,.52,1.48,.18),pe(i,ft,0,.87,-.57,1.17,.33,1.23,.28),pe(i,as,0,1.19,-.52,.96,.59,.08,.61),pe(i,ye,0,1.23,-.04,1.14,.09,.1),pe(i,Pt,0,1.03,-.04,.14,.46,.17);for(let s of[-1,1])pe(i,ye,s*.74,.09,-.77,.23,.12,1.59),pe(i,ye,s*.74,.19,-1.76,.23,.12,.52,.45),pe(i,tt,s*.31,.72,-1.26,.38,.21,.06,.2),mt(i,Ce,[s*.74,.15,-.7],[s*.35,.63,-.5],.16),mt(i,ft,[s*.74,.15,-1.2],[s*.52,.76,-.61],.07),pe(i,Ce,s*.53,.48,.56,.32,.09,1.34);pe(i,ye,0,.61,1.38,.79,.24,.12),pe(i,14693650,0,.69,1.446,.54,.087,.042),pe(i,3160123,0,.938,.312,.611,.22,.945,.1),pe(i,Pt,0,1.071,-.445,.82,.14,.336,.28),pe(i,Ce,0,1.294,-.445,.85,.044,.09,.54);for(let s of[-1,1]){mt(i,ye,[.48*s,.92,-.684],[.44*s,1.41,-.327],.06),pe(i,Lt,s*.56,1.212,-.02,.304,.108,.123),pe(i,ft,s*.625,.723,-.458,.094,.42,.87,.29,0,-s*.25);for(let o=0;o<4;o++)q(i,Pt,s*.671,.73,-.8+.12*o,.052,.24,.065,.54);for(let o=0;o<3;o++)Je(i,Ce,.39*s,.28,.16+o*.49,.202,.055,.202,0,0,Ee/2),Je(i,ye,.425*s,.28,.16+o*.49,.122,.05,.122,0,0,Ee/2);mt(i,Ce,[s*.36,.49,1.41],[s*.31,.99,1.114],.063),pe(i,ye,s*.33,.949,.955,.067,.084,.392,.15)}pe(i,Pt,0,.976,1.115,.706,.063,.09)}if(Ut(i),r){t.rotor=Ke(t,0,3.72,0),t.tail=Ke(t,.24,3,6.68);for(let s=0;s<2;s++)pe(t.rotor,Lt,0,0,0,12,.07,.25,0,s*Ee/2),pe(t.tail,Ce,0,0,0,.07,2,.13,s*Ee/2)}return t}function um(n,e=!0,t=-1){let i=Ke(n),r=Ke(i),s=e?8886949:7826275,o=e?9952489:16747595;Tt(r,s,0,1.14,0,.352,.404,.269),pe(r,ye,0,1.12,-.053,.55,.56,.421);for(let a of[-1,1]){Tt(r,s,a*.313,1.34,-.023,.139,.153,.18),pe(r,o,a*.33,1.326,-.157,.164,.055,.088);for(let l=0;l<4;l++)q(r,Ce,.154*a,1.18+.04*l,-.267,.21,.017,.026);for(let l=0;l<3;l++)q(r,8622490,.13*a,1.19+.051*l,.405,.21,.023,.023)}pe(r,ye,0,1.13,.27,.55,.62,.25),pe(r,Zt,0,1.36,0,.61,.23,.45),pe(r,4871514,0,1.026,.41,.48,.262,.11),pe(r,Pt,0,1.119,.463,.47,.034,.02);for(let a=0;a<3;a++)q(r,ye,0,.95+.048*a,.47,.434,.022,.027);Je(r,5464426,0,1.404,.297,.092,.59,.092,0,0,Ee/2),pe(r,ye,-.253,1.24,.222,.15,.313,.182),mt(r,Lt,[-.261,1.36,.25],[-.316,1.91,.305],.017),Je(r,Pt,0,1.718,0,.26,.041,.287);for(let a of[-1,1])q(r,Lt,.168*a,1.402,.29,.053,.206,.19),q(r,Ce,.168*a,1.418,.388,.044,.074,.015),pe(r,Pt,.218*a,1.62,.021,.098,.198,.168),pe(r,s,.235*a,1.626,.022,.092,.14,.13),mt(r,ye,[.19*a,1.47,.08],[.21*a,1.01,-.208],.078),pe(r,3687496,.32*a,1.365,-.041,.221,.22,.311);for(let a=-1;a<=1;a++)pe(r,ye,a*.158,1,-.22,.14,.26,.14);Tt(r,Pt,0,1.6,-.03,.213,.265,.24),Tt(r,s,0,1.74,0,.26,.19,.285);for(let a of[-1,1]){pe(r,ye,a*.247,1.747,0,.032,.076,.291);for(let l=0;l<3;l++)q(r,s,a*.267,1.75,.082-l*.078,.015,.035,.042);pe(r,ye,a*.097,1.64,-.232,.223,.158,.117,0,-a*.29),pe(r,e?2725550:14972441,a*.098,1.643,-.25,.192,.122,.107,0,-a*.29),pe(r,e?11529466:16764269,a*.098,1.674,-.305,.159,.018,.01,0,-a*.29),mt(r,Ce,[a*.184,1.59,-.123],[a*.08,1.493,-.257],.048);for(let l=0;l<3;l++)q(r,Ce,a*.059,1.493+l*.026,-.265,.074,.012,.018);Tt(r,ye,.112,1.36,-.625+a*.161,.088,.085,.101)}pe(r,3161671,0,1.516,-.21,.202,.116,.098),pe(r,o,0,1.83,.238,.16,.034,.034);for(let a=-1;a<=1;a++)q(r,Ce,a*.151,1.075,-.291,.111,.046,.024);pe(r,ye,0,1.86,-.23,.24,.13,.15);for(let a of[-1,1]){mt(r,Ce,[.31*a,1.38,0],[.37*a,1.1,-.29],.22),mt(r,Zt,[.37*a,1.1,-.29],[.12,1.37,-.6+a*.18],.17),pe(r,Pt,.31*a,.81,0,.18,.18,.32);let l=Ke(i,a*.16,.84,0);i[a]=l,pe(l,Ce,0,-.237,0,.266,.402,.295,-.054),pe(l,4740705,0,-.535,0,.224,.332,.247,.046),pe(l,ye,0,-.6,0,.237,.059,.26),pe(l,3424329,.119*a,-.294,.019,.097,.235,.236),q(l,Pt,.128*a,-.242,.024,.108,.048,.242),pe(l,Pt,0,-.669,0,.252,.146,.277),q(l,3161417,0,-.825,-.069,.282,.047,.41),pe(l,ye,0,-.43,-.126,.25,.23,.14),pe(l,Pt,0,-.753,-.066,.28,.2,.41),Ut(l)}pe(r,Lt,.12,1.39,-.54,.135,.17,.92),pe(r,ye,.12,1.345,-1,.08,.08,.48),pe(r,Ce,.12,1.27,-.586,.086,.24,.149,-.18),Je(r,ye,.12,1.51,-.48,.066,.23,.066,Ee/2),Je(r,o,.12,1.51,-.6,.048,.012,.048,Ee/2);for(let a=0;a<6;a++)q(r,Ce,.12,1.446,-.737-.04*a,.148,.046,.022);return Je(r,Pt,.12,1.345,-1.21,.052,.14,.052,Ee/2),t===2&&pe(r,Ce,0,1.07,.433,.51,.26,.15),Ut(r),i.chest=r,r.children[0].position.y=-.84,r.position.y=.84,i}function gu(n,e){let t=Ke(n);mt(t,8952229,[e*.39,-.385,.63],[e*.049,-.065,.07],.165,.185),mt(t,4543330,[e*.26,-.26,.386],[e*.195,-.212,.31],.182,.198),mt(t,ye,[e*.118,-.128,.208],[e*.037,-.047,.051],.173,.18),mt(t,Ce,[e*.112,-.12,.196],[e*.087,-.099,.156],.18,.188),mt(t,ft,[e*.064,-.078,.115],[e*.059,-.074,.104],.178,.182),Tt(t,3160899,0,0,0,.091,.083,.121),pe(t,Lt,.074*e,.013,.004,.03,.082,.134,-.06,.1*e,-.24*e);for(let i=0;i<4;i++)Tt(t,Pt,.008*e,.045,.057-i*.038,.074,.052,.023),Tt(t,4740448,.057*e,.072,.057-i*.038,.025,.023,.018);return Tt(t,2173235,-e*.047,.049,.069,.045,.04,.081,-.46,.32*e),Ut(t),t}function lm(n,e){Ut(n);let t=n.mag=Ke(n);if(e===5||e===3){let r=e===5?.088:.029;Je(t,e===5?Ce:10041122,0,0,0,r,.24,r,Ee/2),Je(t,Zn,0,0,.104,r*1.06,.035,r*1.06,Ee/2)}else{pe(t,Pt,0,0,0,.092,.265,.144);for(let r=-1;r<=1;r++)pe(t,ye,0,0,r*.038,.097,.21,.021);pe(t,Ce,0,-.122,0,.102,.022,.154),pe(t,Zn,0,.126,0,.075,.036,.13)}Ut(t),n.palm=gu(n,-1),gu(n,1).position.set(.059,-.133,-.116);let i=n.frost=Ke(n,0,e===5?.087:.078,0);for(let r=0;r<28;r++){let s=r/28*(e===1?.95:e===2?.52:.77);s>.145&&s<.37||fn(i,"puff",un,.023*Math.sin(r*13),.002,-s,.027,.007+.012*(r%5)/5,.031)}if(Ut(i),n.powder=0,e!==5){let r=e===1,s=new Nt(r?new Os(.072,48):new Vn(.107,.081),new dn({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;void main(){
    float sky=smoothstep(.34,.67,v.y+.12*v.x);
    float reflection=pow(max(0.,1.-abs(v.y-.9+.38*v.x)*5.),2.);
    float edge=smoothstep(.29,.58,length(v-.5));
    vec3 tint=mix(vec3(.065,.18,.24),vec3(.29,.63,.79),sky);
    gl_FragColor=vec4(tint+reflection*vec3(.44,.31,.15),.19+.23*sky+.33*edge+.19*reflection);
   }`}));s.position.set(0,r?.181:.177,r?.089:-.242),n.add(s)}return n}function t_(n,e,t,i,r){let s=t.reload?Ge(1-t.reload/gn[e].load,0,1):0,o=mi(s/.24)*(1-mi((s-.76)/.24)),a=Math.pow(Math.max(0,Math.sin(Ee*(s-.24)/.52)),2),l=e===5||e===3;n.mag.visible=!l||o>.04,n.mag.position.set(-.12*a,l?-.148-.32*a:-.135-.36*a,e===5?-.89-.25*a:-.312+.1*a),n.mag.rotation.set(l?-.16*a:-.19-.23*a,0,-.3*a),n.palm.position.set(-.094-.12*a,(e===5?-.169:-.105)-o*.086-.36*a,-.52+o*(e===5?-.37:.208)+.1*a),n.palm.rotation.set(.4*a,.1*o,-.28*o),n.powder=Ge(n.powder+i*(t.shot?-1.95:t.reload?-.44:r?-.12:.067),0,1),n.frost.scale.y=n.powder,n.frost.visible=n.powder>.04}function n_(n){let e=Ke(n);for(let t of[-1,1]){mt(e,ye,[t*.28,-.46,-.45],[t*.31,.19,-.51],.042,.024);for(let r=-1;r<2;r++)mt(e,Zt,[t*.31,.19,-.51],[t*(.56+r*.18),.94,-.66],.006);q(e,ft,t*.31,.18,-.51,.056,.053,.042),q(e,Ce,t*.29,-.14,-.45,.061,.035,.042);let i=gu(e,t);i.position.set(t*.334,-.034,-.474),i.rotation.x=1.1,i.scale.setScalar(.72)}return e}function i_(n,e,t){let i=Ke(n),r=Ke(n),s=new Gn(288,96),o=new Mn(36,3,.1,460),a=new Nt(new Vn(.26,.087),new qt({map:s.texture}));a.geometry.scale(-1,1,1),a.material.side=rn,i.add(a),q(i,Lt,0,0,-.009,.276,.101,.014),q(i,Ce,0,.055,-.022,.055,.022,.04),q(i,4384473,.105,-.047,.001,.025,.003,.002),r.scale.set(1.52,.59,1),q(r,Lt,0,0,-.008,.176,.071,.013);let l=[0,1].map(h=>{for(let f=0;f<=12;f++)q(r,Ce,-.072+f*.012,.027-h*.028,0,.0015,.005,.001);return q(r,h?6943944:tt,0,.012-h*.028,.001,.14,.012,.003)}),c=0;return{draw(h,f,u,p){if(i.visible=r.visible=!!f,!f){c=0;return}i.position.set(Math.min(.44,p*.45-.16),.259,-.74),r.position.set(i.position.x,.184,-.74),l.forEach((_,b)=>{_.scale.x=.144*Ge(b?h.hp/h.max:Math.abs(h.speed)/(h.type==="tank"?13:h.type==="heli"?26:32),0,1),_.position.x=-.072+_.scale.x/2}),c-=u,!(c>0||!e.setRenderTarget)&&(c=.1,o.position.set(h.x,h.y+(h.type==="tank"?2.24:1.55),h.z),o.rotation.set(h.type==="heli"?-.36:-.09,Ee-h.yaw,0,"YXZ"),e.setRenderTarget(s),e.clear(),e.render(t,o),e.setRenderTarget(null))},dispose(){s.dispose()}}}function r_(n,e){let t=Ke(n),i=e===1,r=e===2,s=e===3,o=i?8681576:r?Ce:s?8210481:4608347;if(e===5){Je(t,4744049,0,-.045,-.31,.124,.98,.124,Ee/2);for(let l=0;l<10;l++)Je(t,l===3||l===8?ft:ye,0,-.045,.13-l*.096,.131,l===0||l===9?.108:.022,.131,Ee/2);for(let l of[-1,1])pe(t,Lt,.133*l,-.052,-.43,.019,.084,.41),pe(t,Ce,.101*l,.11,-.31,.032,.149,.114),pe(t,tt,.101*l,.12,-.25,.01,.055,.012);return pe(t,Pt,0,.193,-.31,.234,.027,.114),pe(t,ye,0,.071,-.31,.212,.04,.17),pe(t,tt,0,.12,-.31,.012,.012,.012),lm(t,e)}let a=i?1.02:r?.57:e===8?1.17:e===9?.96:.84;if((e===8||e===9)&&(o=e===8?5471868:8482891),e===7){pe(t,ye,0,-.09,-.36,.31,.182,.69),pe(t,Ce,0,-.03,-.76,.216,.186,.52),Je(t,Lt,0,.008,-1.098,.068,.94,.068,Ee/2);for(let l=0;l<9;l++)Je(t,l===7?ft:Ce,0,.008,-.94-l*.079,.083,.036,.083,Ee/2);for(let l of[-1,1])pe(t,Ce,l*.116,-.007,-.31,.095,.134,.465),pe(t,ft,l*.118,.054,-.31,.081,.024,.33),mt(t,ye,[l*.112,-.128,-.51],[l*.37,-.315,-.455],.078),pe(t,Lt,l*.119,.104,-.46,.091,.207,.021,0,l*.3),pe(t,Zn,l*.121,.173,-.449,.066,.02,.012);pe(t,6054988,-.241,-.105,-.415,.19,.192,.376);for(let l=0;l<6;l++)Je(t,Zn,-.15-.03*l,.02,-.428,.014,.146,.014,Ee/2)}if(e===9){pe(t,ye,-.115,-.064,-.36,.19,.192,.24);for(let l=0;l<5;l++)Je(t,Zn,-.083-l*.026,.024,-.389,.012,.136,.012,Ee/2)}if(e===8)for(let l=0;l<7;l++)pe(t,9619906,0,.025,-.53-.057*l,.124,.042,.025);pe(t,Lt,0,-.04,-.25,.128,.14,.6),pe(t,o,0,.016,-.23,.132,.089,.53),pe(t,o,0,0,-.5-(a-.5)/2,.104,.119,a-.5),Je(t,Ce,0,.007,-a,.031,.34,.031,Ee/2),Je(t,Lt,0,.007,-a-.19,.049,.182,.049,Ee/2),s&&Je(t,ye,0,-.052,-a,.032,.28,.032,Ee/2);for(let l=0;l<Math.floor(a*31);l++)pe(t,l%5===0?Ce:Pt,0,.068,-l*.031,.078,.022,.019),l>14&&pe(t,Lt,0,.018,-l*.031,.11,.029,.016);for(let l of[-1,1]){pe(t,Ce,l*.068,-.023,-.187,.018,.013,.28),pe(t,Pt,l*.068,.021,-.27,.008,.046,.14);for(let c=0;c<4;c++)Je(t,Lt,l*.071,-.044,-c*.129,.009,.004,.009,0,0,Ee/2);pe(t,ft,.068*l,.024,-.076,.009,.017,.062)}pe(t,Lt,0,.108,-.248,.127,.06,.182);for(let l of[-1,1]){pe(t,ye,l*.068,.022,-.109,.024,.061,.163);for(let c=0;c<5;c++)q(t,8557474,l*.081,.032,-.075-c*.014,.004,.023,.006,-.26);for(let c of[-.048,-.154,-.211,-.318])Je(t,9016470,.082*l,.006,c,.009,.009,.009,0,0,Ee/2),Je(t,Lt,.088*l,.006,c,.005,.004,.005,0,0,Ee/2)}Je(t,Ce,-.072,.108,-.23,.033,.024,.033,0,0,Ee/2),Je(t,Lt,-.089,.108,-.23,.029,.018,.029,0,0,Ee/2),Je(t,Ce,-.1,.108,-.23,.02,.006,.02,0,0,Ee/2);for(let l=0;l<16;l++)q(t,ye,-.086,.108+.032*Math.cos(l*Ee/8),-.23+.032*Math.sin(l*Ee/8),.024,.006,.006,l*Ee/8);if(q(t,Pt,-.104,.108,-.23,.005,.034,.005,.63),i){Je(t,Pt,0,.181,-.258,.072,.536,.072,Ee/2);for(let l of[0,-.48])Je(t,ye,0,.181,l,.096,.137,.096,Ee/2);Je(t,Lt,0,.181,.071,.084,.01,.084,Ee/2),Je(t,1323850,0,.181,.078,.071,.006,.071,Ee/2),Je(t,2444904,0,.181,.082,.059,.004,.059,Ee/2),Je(t,1386808,0,.181,.085,.055,.004,.055,Ee/2);for(let l=0;l<24;l++)q(t,Ce,.097*Math.sin(l*Ee/12),.181+.097*Math.cos(l*Ee/12),.039,.009,.006,.047,0,0,-l*Ee/12);Je(t,Pt,0,.26,-.233,.054,.096,.054);for(let l=0;l<6;l++)Je(t,Ce,0,.181,-l*.015,.098,.004,.098,Ee/2);Je(t,Zn,0,.181,-.4,.079,.016,.079,Ee/2)}else{for(let l of[-1,1])pe(t,Pt,l*.06,.17,-.238,.018,.114,.069,0,0,l*.12);pe(t,Lt,0,.225,-.238,.129,.018,.069),pe(t,14034197,0,.174,-.228,.006,.006,.005),pe(t,Ce,0,.109,-.155,.121,.058,.014),pe(t,Pt,0,.109,-.147,.11,.051,.009);for(let l of[-1,1]){pe(t,ye,l*.023,.111,-.141,.038,.03,.007),q(t,Zt,l*.023,.111,-.136,.018,.003,.002),l>0&&q(t,Zt,l*.023,.111,-.136,.003,.018,.002);for(let c of[.096,.124,.212]){let h=c>.2?.055:.048;Je(t,Ce,l*h,c,c>.2?-.202:-.141,.004,.006,.004,Ee/2),q(t,Lt,l*h,c,c>.2?-.198:-.137,.005,.001,.001,0,0,.5)}pe(t,4213073,l*.059,.177,-.209,.016,.086,.021,0,0,l*.12),mt(t,ye,[l*.044,.221,-.238],[l*.056,.205,-.238],.012,.068)}pe(t,ye,0,.222,-.204,.094,.014,.012);for(let l=0;l<4;l++)q(t,l===3?ye:5236931,-.012+l*.008,.131,-.14,.006,.003,.002);pe(t,ye,0,.09,-a+.019,.061,.072,.042)}return lm(t,e)}function cm(n,e){let t=Ke(n);for(let i of[-1,1])e?mt(t,ye,[i*.54,-.45,-.78],[i*.75,.57,-.82],.078):mt(t,Pt,[0,-.37,-.74],[i*.5,-.31,-.66],.053),q(t,e?ye:ft,.32*i,-.48,-.8,.48,.15,.28,0,0,i*.14);q(t,ye,0,-.462,-.781,.384,.284,.22,-.42),q(t,as,0,-.438,-.67,.294,.182,.033,-.42);for(let i=0;i<11;i++)q(t,i<8?7728332:tt,-.12+i*.024,-.391,-.668,.017,.014,.015);return Ut(t),t}var Mc;function fm(n,e){let t=navigator.maxTouchPoints>0;Mc||(Mc=new ac({canvas:n,antialias:!t,alpha:!1,powerPreference:"high-performance"}));let i=Mc,r=new zs,s=new Mn(70,1,.046,540),o=new zs,a=new Mn(64,1,.02,5);i.autoClear=!1,i.shadowMap.enabled=!0,i.shadowMap.type=jr,i.shadowMap.autoUpdate=!1,i.shadowMap.needsUpdate=!0;let l=[13031140,8690872,13622502][e.map];r.background=new rt(l),r.fog=new Ao(l,[.0061,.0071,.007][e.map]);let c=new Kr([16769719,16761749,16771283][e.map],[3.02,2.36,2.03][e.map]);c.position.set(-169,[155,108,190][e.map],-118),c.castShadow=!0,Object.assign(c.shadow.camera,{left:-224,right:224,bottom:-224,top:224,near:1,far:540}),c.shadow.camera.updateProjectionMatrix(),c.shadow.bias=-18e-5,c.shadow.normalBias=.068,c.shadow.radius=2.25,c.shadow.mapSize.set(2048,2048),r.add(c,new Ws([11852031,8434431,13689855][e.map],9807804,1.42));let h=new Kr(16770761,2.7);h.position.set(-3,5,-3);let f=new Kr(9227007,1.87);f.position.set(3,1,-3),o.add(h,f,new Ws(13361919,9742524,1.15));let u=Zv(e,r),p=e.players.map((se,Ve)=>hm(r,Ve%2===0)),_=$v(r),b=e.vehicles.map(se=>e_(r,se.type)),m=[0,1,2,3,5,7,8,9].map(se=>Object.assign(r_(o,se),{slot:se})),y=[cm(o,!1),cm(o,!0),jv(o)],S=Qv(r),M=sp(),w=i_(o,i,r),x=n_(o),v=um(r);v.chest.visible=!1;let d=0,g={value:0},T={value:0},E=e.players.map(()=>{let se=fn(r,"puff",7403486,0,0,0,.19,.23,.19);return se.material=new qt({color:7403486}),se});for(let se of[...p,...b,...m,...y])se.traverse(Ve=>{Ve.isMesh&&(Ve.castShadow=!1,Ve.material.vertexColors&&$p(Ve.material,u.userData.surfaces.metal,se.slot===1?g:T))});let A=tm(r,e,{box:q,bar:mt,cyl:Je,edge:pe,group:Ke,batch:Ut,light:tt,coat:u.userData.surfaces.coat}),R=o_(e,r,p,b),D=new qt({color:1056305,transparent:!0,opacity:.68,depthWrite:!1});D.defines={USE_UV:""},D.onBeforeCompile=se=>{se.fragmentShader=se.fragmentShader.replace("#include <opaque_fragment>",`diffuseColor.a*=1.-smoothstep(.14,.5,length(vUv-.5));
 #include <opaque_fragment>`)};let C=[p[0],...b].map((se,Ve)=>{let He=new Nt(new Os(1,20),D);return r.add(He),He.rotation.x=-Ee/2,He.scale.set(Ve?se.turret?2.25:se.tail?1.86:.96:.69,Ve?se.turret?3.21:se.tail?2.88:1.57:.61,1),He.scale.multiplyScalar(1.32),He}),L=e.med.map(se=>{let Ve=Ke(r,se.x,.29+se.y,se.z);q(Ve,2447447,0,0,0,1.1,.58,.71);for(let He of[-1,1])q(Ve,Zt,0,0,He*.37,.39,.12,.04),q(Ve,Zt,0,0,He*.37,.12,.39,.04);return q(Ve,5766618,0,.34,0,1.12,.08,.73),Ut(Ve),Ve}),N=new qt({color:16732430,fog:!1}),U=new qt({color:16772454,fog:!1}),G=Array.from({length:e.players.length*4},()=>{let se=Ke(r),Ve=Ke(se),He=Ke(se);q(Ve,ye,0,0,0,.43,.22,.26);for(let F of[-.13,.13])q(Ve,Zn,F,0,0,.048,.241,.28);q(Ve,Ce,0,.122,0,.19,.048,.13),Tt(He,4346433,0,0,0,.132,.152,.132),Je(He,ft,0,.055,0,.132,.042,.132),q(He,Ce,.035,.14,0,.16,.063,.074),bc(He,Zn,-.065,.165,0,.072,.072,.072),Ut(Ve),Ut(He);let ut=Tt(se,tt,0,.16,0,.05,.048,.05);return{m:se,pack:Ve,frag:He,led:ut}}),H=Array.from({length:e.players.length*4},()=>{let se=Ke(r);return Je(se,ye,0,.083,0,.33,.166,.33),Je(se,tt,0,.161,0,.09,.03,.09),se}),re=new Vt,ce=Float32Array.from({length:2700},()=>Math.random()*56-28);re.setAttribute("position",new nn(ce,3));let Ie=new Oi(re,new wr({size:.059,transparent:!0,opacity:.76,depthWrite:!1}));r.add(Ie);let ke=fn(o,"puff",tt,0,0,0,.1,.13,.16),le=l_(r),W=om(r,s),J=am(r),Z=$d(r),X=Ke(o),oe=[-.035,0,0,.035,0,0,0,0,.012,-.034,.21,0,.024,.21,0,0,.21,.012,-.019,.325,0],_e=new Vt;_e.setAttribute("position",new gt(oe,3)),_e.setIndex([0,2,3,2,5,3,2,1,4,2,4,5,3,5,6,5,4,6]),_e.computeVertexNormals();let ve=new Nt(_e,new No({color:12111834,side:rn,shininess:66,specular:15005695}));pe(X,ye,0,-.108,0,.064,.209,.049),pe(X,Zn,0,-.008,0,.125,.026,.048),pe(X,2701893,.031,-.141,.068,.128,.186,.13,-.1,.18);for(let se=0;se<4;se++)pe(X,4346209,-.016,-.049-se*.039,.032,.087,.04,.084,0,-.08,-.15);pe(X,8493738,.066,-.263,.14,.175,.167,.21,-.82,0,.17),Ut(X),X.add(ve);let B=0,K=[],fe=0,ge=Math.min(devicePixelRatio,t?1.15:1.55),We=0;function St(){i.setPixelRatio(Math.min(ge,Math.sqrt(215e4/(innerWidth*innerHeight)))),i.setSize(innerWidth,innerHeight,!1),s.aspect=a.aspect=innerWidth/innerHeight,a.updateProjectionMatrix(),s.updateProjectionMatrix()}St(),addEventListener("resize",St);function kt(se,Ve){if(W.event(se,Ve),se.k==="collapse"){let He=(se.house?e.halls:e.huts)[se.hut];for(let ut of[-1,1])W.event({...se,k:"blast",x:He.x+ut*He.w*.57,z:He.z+ut*He.d*.4},Ve)}if(se.k==="blink")for(let He=0;He<=14;He++){let ut=He/14;le.spray(se.x+(se.X-se.x)*ut,se.y+(se.Y-se.y)*ut+.72,se.z+(se.Z-se.z)*ut,He===0||He===14?36:5,3.2,4)}if(se.head&&(se.k==="trooper"||se.i!==Ve))le.spray(se.x,se.y,se.z,21,3.1,5,se.from);else if(["ice","hit","slain","burst","blast"].includes(se.k)){let He=se.k==="blast"||se.k==="burst",ut=He||se.k==="slain";(se.k!=="hit"||se.i!==Ve)&&le.spray(se.x,se.y,se.z,ut?30:9,He?11:ut?6:3,He?1:se.k==="hit"?2:0)}if(se.k==="trooper"&&!se.head&&le.spray(se.x,se.y,se.z,12,3,2),se.k==="fire"||se.k==="squadFire"){let He=new $(se.x,se.y,se.z),ut=new $(se.X,se.Y,se.Z);if(se.i===Ve&&se.k==="fire"){let F=new $(.19,-.19,-.95).applyQuaternion(s.quaternion);He.add(F)}if(se.gun===1){let F=He.distanceTo(ut),jt=Ge(F/790,.065,.51);se.i===Ve&&(B=.86);let vt=mt(r,tt,He.toArray(),ut.toArray(),.025);K.push({m:vt,t:jt,a:He,b:ut,life:jt,length:F})}else{let F=mt(r,tt,He.toArray(),ut.toArray(),.016);K.push({m:F,t:.061,first:!0})}}}function st(se,Ve,He,ut){let F=se.players[Ve],jt=Ln(se,F),vt=hr(F),dt=!F.knife&&(He.zoom??F.aim)&&!F.climb&&!F.reload&&!F.dead&&se.time>=0,Re=F.shot*8,$t=F.ir||F.thermal&&dt&&vt===1,et=F.superScope&&F.longZoom&&vt===1;B=Math.max(0,B-ut);let ot=vt===1&&!F.knife?Math.sin(Ee*Ge((.61-B)/.44,0,1)):0;if(r.fog.density=$t?.0015:dt&&vt===1?et?.00185:.0027:[.005,.006,.006][se.map],++fe%100===0){let k=performance.now();We&&k-We>2650&&ge>.8&&(ge=Math.max(.79,ge-.2),St()),We=k}s.fov+=((dt?et?4.95:gn[vt].zoom:F.tank?64:70)-s.fov)*Math.min(1,ut*20),s.updateProjectionMatrix();let z=k=>k.dead?2.8-k.dead+(se.ending||0):0,P=z(F),ee=mi((P-.09)/.78),we=F.dead?0:Math.sin(Ee*F.hit/.28);s.position.set(F.x,F.y+((F.dead?1.55:wt(F)-F.y)+.017*Math.sin(F.walk))*(1-ee)+.38*ee,F.z),s.rotation.set((F.dead?F.pitch:He.pitch)*(1-ee)+Re*(F.tank?.048:vt===1?et?.014:.031:.015)+ot*.006+we*.032+ee*.14,-(F.dead?F.yaw:He.yaw),-.76*ee+.023*we,"YXZ");let me=Math.max(0,-se.time*10),Te=me>0,Pe=Fr(F);s.position.x=Pe.x,s.position.z=Pe.z,s.position.y+=me,s.rotation.z-=.18*(F.lean||0),Te&&(s.rotation.x-=.51*mi(me/7),s.rotation.z=.045*Math.sin(se.time*3));let he=s.position.clone(),de=F.air?15:F.tank?11.9:F.ride>=0?7.7:5.9,Ae=!!He.third&&!dt&&!F.dead&&M(s,He.yaw,s.rotation.x,de,de*.275,de*.265,(k,j,ue)=>{if(Math.abs(k)>qn||Math.abs(ue)>Xn||j<it(k,ue,se.map)+.19)return!1;let xe=k-he.x,Me=j-he.y,Le=ue-he.z,Qe=Math.hypot(xe,Me,Le);return yi(se,he.x,he.y,he.z,xe/Qe,Me/Qe,Le/Qe,Qe,.21)>=Qe},ut,Math.max(8,Math.min(55,te(F,jt))));x.visible=Te&&!Ae,x.rotation.z=.042*Math.sin(se.time*3),v.visible=!Ae&&!F.dead&&F.ride<0&&!F.prone&&!F.climb&&s.rotation.x<-.5,v.position.set(F.x,F.y+me,F.z),v.rotation.y=-He.yaw,v.scale.y=F.low?.46:1;for(let k of[-1,1])v[k].rotation.x=Te?.48+k*.12:k*Math.sin(F.walk)*.39+.08;let V=$t&&!F.ir?{...F,ir:1}:F;J.draw(se,V,jt),g.value=F.blend||0,W.draw(ut,se),S(se,Ve),u.visible=!!u.material.map.image,u.position.copy(s.position),le.draw(se,ut),Z(se,F,le),A(se,Ve,Ae,ut,i,le.spray);for(let k of se.vehicles)if(k.type==="heli"&&k.jam>0&&k.jam>se.time){let j=3-(k.jam-se.time);for(let ue of[-1,1])for(let xe=0;xe<5;xe++){let Me=j-xe*.09;if(Me<0||Me>2.56)continue;let Le=k.fxYaw+ue*(.51+xe*.39),Qe=(1-Math.exp(-Me*1.45))*(12+xe*1.75),be=k.fxX+Math.sin(Le)*Qe,Ze=k.fxZ-Math.cos(Le)*Qe,nt=k.fxY+(.71+xe)*Me-5.44*Me*Me;nt>0&&(le.spray(be,nt,Ze,5,1.34,1),le.spray(be,nt,Ze,2,1.26,3),le.flare(be,nt,Ze,1-Me*.31))}}_(se.bear);for(let k of se.players){let j=p[k.i],ue=E[k.i];if(ue.visible=k.i!==Ve&&!k.dead&&!k.off&&ze(Ve,k.i),ue.position.set(k.x,me+wt(k)+(k.ride>=0?2:.86),k.z),j.flag.visible=!1,j.chute.visible=Te,j.chute.rotation.z=.08*Math.sin(se.time*3+k.i),k.i===Ve&&!Ae||k.off){j.visible=!1;continue}let xe=z(k),Me=mi(xe/.34),Le=mi((xe-.21)/.58),Qe=mi((xe-.82)/.31),be=k.dead?0:Math.sin(k.hit/.28*Ee),Ze=k.life%2?-1:1;j.visible=!k.tank&&!k.air&&(!k.dead||!k.fellFromAir&&xe<2.29),j.position.set(k.x,k.y+me+(k.ride>=0?.39:0)+.29*Le+.12*Math.sin(Ee*Qe),k.z),j.rotation.set(1.43*Le-.13*Math.sin(Ee*Qe),-k.yaw,Ze*(.16*Le+.09*be),"YXZ"),j.scale.setScalar(1-mi((xe-1.77)/.52)),j.scale.y*=k.low?.52:k.ride>=0?.73:1-.33*Me*(1-Le),j.chest.rotation.set(.27*be-.34*(Me-Le)+.14*Le,Ze*.165*be,Ze*(.22*Me+.11*be));for(let nt of[-1,1])j[nt].rotation.x=nt*Math.sin(k.walk)*.42*(1-Me)+Me*(.69-.67*Le+nt*.13);if(!k.dead){let nt=k.i===Ve?He.yaw:k.yaw;if(j.rotation.y=-nt,j.chest.rotation.z-=(k.lean||0)*.58,k.prone){j.rotation.x=-Ee/2,j.position.set(k.x-1.43*Math.sin(nt),k.y+.305,k.z+1.43*Math.cos(nt)),j.chest.rotation.x=.086;for(let Ne of[-1,1])j[Ne].rotation.x=.048*Ne*Math.sin(k.walk)}else if(k.ride<0&&(j.chest.rotation.x+=k.pitch*.38+k.shot*.46,k.leap&&(j.chest.rotation.x-=.23,j[1].rotation.x=-.72,j[-1].rotation.x=.48),Te))for(let Ne of[-1,1])j[Ne].rotation.x=.52+Ne*.12}xe>.71&&j.landed!==k.life&&!k.fellFromAir&&(j.landed=k.life,le.spray(k.x,k.y+.24,k.z,20,3.4,0))}b.forEach((k,j)=>{let ue=se.vehicles[j];k.visible=!ue.respawn&&(Ae||ue.driver!==Ve),k.position.set(ue.x,ue.y,ue.z),k.rotation.y=-ue.yaw,k.turret&&(k.turret.rotation.y=ue.driver>=0?ue.yaw-se.players[ue.driver].yaw:0,k.gun.rotation.x=ue.driver>=0?Ge(se.players[ue.driver].pitch,-.38,.78):0),k.rotor&&(k.rotor.rotation.y+=ut*(ue.driver<0&&!ue.patrol?.16:21),k.tail.rotation.x+=ut*27)}),C.forEach((k,j)=>{let ue=j?b[j-1]:p[jt.i];k.visible=ue.visible,k.position.set(ue.position.x,(j?it(ue.position.x,ue.position.z,se.map):jt.y)+.044,ue.position.z),k.rotation.z=ue.rotation.y}),(R(se,V,jt,ut)||jt===F)&&(C[0].visible=!1);for(let k=0;k<L.length;k++)L[k].visible=!se.med[k].cool;G.forEach(({m:k,pack:j,frag:ue,led:xe},Me)=>{let Le=se.bombs[Me];if(k.visible=!!Le,!Le)return;j.visible=Le.sticky,ue.visible=!Le.sticky,k.position.set(Le.x,Le.y,Le.z);let Qe=se.vehicles[Le.mount];k.rotation.set(Qe?Ee/2:Le.rest?0:se.time*9,Qe?-Qe.yaw+Math.atan2(Le.u,Le.w):0,0,"YXZ"),xe.scale.setScalar(.049+.019*Math.cos(se.time*19)),xe.material=F.ir?U:os.get(tt)}),H.forEach((k,j)=>{let ue=se.traps[j];if(k.visible=!!ue,ue){let xe=se.doors[ue.door];k.position.set(ue.x,ue.y,ue.z),k.scale.set(xe&&xe.w<1?1.4:1,1,xe&&xe.d<1?1.4:1),k.children[0].material=F.ir?N:os.get(ye),k.children[1].material=F.ir?U:os.get(ue.i===Ve?tt:ft)}}),Ie.position.copy(s.position);for(let k=0;k<ce.length;k+=3)ce[k]+=ut*.89,ce[k+1]-=ut*2.2,ce[k]>28&&(ce[k]=-28),ce[k+1]<-28&&(ce[k+1]=28);if(re.attributes.position.needsUpdate=!0,K=K.filter(k=>{if(k.a){let j=Ge(1-k.t/k.life+.05,0,1),ue=Math.max(0,j-.13);k.m.position.lerpVectors(k.a,k.b,(j+ue)*.5),k.m.scale.y=k.length*(j-ue)}return k.first?(k.first=!1,!0):(k.t-=ut)>0?!0:(r.remove(k.m),!1)}),y[0].visible=F.ride>=0&&!F.air&&!F.tank&&!dt,y[1].visible=F.air&&!dt,y[2].visible=F.tank,y[2].barrel.visible=!dt,y[2].barrel.position.z=Re*.23,y[2].position.y=Re*.016+Math.sin(se.time*18)*(se.vehicles[F.ride]?.speed||0)*23e-5,Ae||Te)for(let k of y)k.visible=!1;if(d+=(Math.min(1,Math.hypot(He.s||0,He.m||0))*(He.run?1.75:1)-d)*Math.min(1,ut*10),X.visible=F.knife&&!Ae&&!Te&&!F.dead&&!F.climb,X.visible){let k=Math.sin(Ee*F.swing/.39);X.position.set(.24-.29*k,-.154+.051*k+.01*Math.sin(F.walk),-.56-.32*k),X.rotation.set(-.36-k*.88,.21,-.24+.83*k)}m.forEach(k=>{let j=k.slot;if(k.visible=!F.knife&&!Ae&&!Te&&j===vt&&!F.dead&&!F.climb&&!(dt&&j===1),!k.visible)return;let ue=Math.sin(Ee*F.reload/gn[vt].load);if(k.position.set(dt?0:.273+.012*Math.sin(F.walk/2),dt?j===5?-.12:-.174:(j===1||j===5?-.344:-.301)+.009*Math.sin(F.walk)-.25*ue,(dt?-.33:j===1?-.52:-.411)+.049*Re),k.rotation.set((dt?0:.056)+Re*.088-ue*.26,dt?0:.141+.24*ue,(dt?0:.028)-ue*.93),t_(k,vt,F,ut,En(se,F)),j===1&&(k.rotation.z-=ot*.18,k.position.z+=ot*.072),vt===7){k.position.set(0,dt?-.174:-.311-.34*Ge((F.cd-.35)/.48,0,1)-ue*.17,dt?-.38:-.49+Re*.093),k.rotation.set(Re*.094,0,0);return}dt||(k.position.y+=.005*Math.sin(se.time*2.55)+.014*d*Math.sin(F.walk*2)+.31*ue-.21*mi((-He.pitch-.58)/.64),k.position.x+=.027*d*Math.cos(F.walk)-.18*ue,k.rotation.z+=.032*d*Math.cos(F.walk)+.16*(F.lean||0))}),ke.visible=!F.knife&&!Ae&&!Te&&Re>.59&&!dt&&!F.tank&&!F.air&&!F.dead,ke.visible&&(ke.scale.setScalar(vt===7?.32:.124),ke.position.set(vt===7?0:.113,vt===7?-.267:-.236,vt===7?-2.15:-1.47),ke.rotation.z=Math.random()*Ee),!Hn(se,F)&&(w.draw(se.vehicles[F.ride],F.ride>=0&&!dt&&!Ae,ut,s.aspect),i.clear(),i.render(r,s),i.clearDepth(),i.render(o,a))}return{event:kt,draw:st,dispose(){removeEventListener("resize",St),c.shadow.dispose(),w.dispose(),W.dispose(),J.dispose(),N.dispose(),U.dispose();for(let se of[r,o])se.traverse(Ve=>{Ve.geometry&&![..._c.values()].includes(Ve.geometry)&&Ve.geometry.dispose(),Ve.material&&(Ve.material.map?.dispose(),Ve.material.dispose())});u.userData.surfaces.dispose(),os.clear(),i.renderLists.dispose()}}}function s_(n){let e=Ke(n),t=Ke(e);Tt(t,un,0,1.96,0,.98,1.12,.72),Tt(t,10206933,0,1.92,-.24,.76,.86,.57),Tt(t,un,0,2.84,-.23,.74,.74,.66),Tt(t,2639713,0,2.88,-.71,.53,.42,.28),Tt(t,ye,0,2.66,-.85,.37,.23,.16);for(let i of[-1,1]){Tt(t,tt,i*.227,2.97,-.957,.116,.054,.049,0,0,i*.28),sa(t,Zt,i*.68,3.41,-.1,.18,.78,.18,0,0,-i*.54),sa(t,un,i*.198,2.69,-1,.076,.21,.071,Ee),Tt(t,un,i*.222,3.12,-.91,.292,.078,.106,0,0,i*.22);let r=Ke(e,i*.85,2.41,-.07),s=Ke(e,i*.45,1.13,0);Tt(r,un,.18*i,-.33,0,.47,.72,.47,0,0,i*.34),Tt(r,un,.29*i,-.98,-.21,.45,.59,.47,.3),Tt(r,4350329,.28*i,-1.4,-.36,.32,.32,.37);for(let o=0;o<4;o++)fn(r,"peak",un,i*.56,-.41-o*.24,-.1,.19,.52,.26,0,0,Ee+i*.36);Tt(s,Zt,0,-.38,0,.36,.7,.38),Tt(s,4809337,0,-.92,-.14,.4,.24,.53),Ut(s),Ut(r),e["arm"+i]=r,e["leg"+i]=s}return Ut(t),e}function o_(n,e,t,i){let r=n.doors.map(_=>{let b=Ke(e,_.x,_.base,_.z);_.d>_.w&&(b.rotation.y=Ee/2),q(b,2704216,0,1.5,0,4,3,.46);for(let m of[-1,1]){for(let y=0;y<10;y++)q(b,Ce,0,.14+.29*y,m*.24,3.92,.21,.06);q(b,ft,0,1.53,m*.28,3.97,.46,.09);for(let y=-1;y<=1;y++)q(b,Zt,y*.54,1.54,m*.34,.21,.45,.05,0,0,-.36);q(b,ye,1.36*m,1.52,m*.34,.44,.76,.09),q(b,tt,1.36*m,1.68,m*.41,.29,.21,.07)}return Ut(b).castShadow=!1,b}),s=n.caves[1];for(let _ of[-1,1]){let b=Ke(e,s.x,4.98,s.z+_*(s.d+.3));q(b,ye,0,0,0,2.44,1.71,.26);for(let m of[-1,1])q(b,tt,m*.27,.28,0,.14,.8,.34,0,0,-m*.76),sa(b,un,m*.9,.47,0,.19,1.42,.21,0,0,-m*.32);q(b,tt,0,-.35,0,.14,.77,.34),Ut(b)}let o=s_(e),a=Ke(e);Je(a,16760631,0,0,0,.29,.28,.29,0,0,Ee/2),q(a,16762188,0,.11,-.41,.26,.18,.53),q(a,ye,0,.21,-.32,.16,.02,.16),bc(a,tt,0,0,.34,.27,.27,.27,0,Ee/2);let l=bc(a,tt,0,0,0,1.24,1.24,.38,Ee/2),c=new qt({color:16733975,fog:!1}),h=new qt({color:12972285,transparent:!0,opacity:.115,depthWrite:!1}),f=new qt({transparent:!0,opacity:.31,depthWrite:!1});f.onBeforeCompile=_=>{_.vertexShader=`varying vec3 panel;
`+_.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
panel=position;`),_.fragmentShader=`varying vec3 panel;
`+_.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
   vec2 p=floor((panel.xy+panel.z*vec2(.57,.72))*23.)*.72;
   float m=sin(p.x+sin(p.y*1.7))+cos(p.y+cos(p.x*2.));
   diffuseColor.rgb=m<-.93?vec3(.16,.24,.32):m<.36?vec3(.47,.61,.71):vec3(.85,.93,.99);`)};let u=Je(e,ft,0,0,0,.044,5.35,.044);function p(_,b){_.special!==b&&(_.special=b,_.traverse(m=>{m.isMesh&&(m.normalMat??(m.normalMat=m.material),m.material=b||m.normalMat)}))}return(_,b,m,y)=>{let S=_.whistle;if(a.visible=S.owner===-1,a.visible&&(a.position.set(S.x,S.y+1.22+.13*Math.sin(_.time*3),S.z),a.rotation.y=_.time*1.8,l.rotation.x=Ee/2+.3*Math.sin(_.time*3)),r.forEach((x,v)=>{x.position.y+=(_.doors[v].base+(_.doors[v].open?3.05:0)-x.position.y)*Math.min(1,y*18),x.visible=!_.doors[v].broken&&x.position.y<_.doors[v].base+2.94}),o.visible=!!_.yeti,_.yeti){let x=_.yeti,v=x.fall?1.15-x.fall:0,d=mi(v/.74);o.position.set(x.x,x.y+.057*Math.sin(x.walk*2)+.65*d,x.z),o.rotation.set(d*1.48+x.hit*.63,-x.yaw,.13*d,"YXZ"),o.scale.setScalar(1-mi((v-.78)/.37));for(let g of[-1,1])o["leg"+g].rotation.x=g*.62*Math.sin(x.walk),o["arm"+g].rotation.x=x.swing?1.3+1.23*Math.sin(Ee*(1-x.swing/.67)):x.cd>.96?1.6*(x.cd-.96)/.29:-g*.62*Math.sin(x.walk)+.32}let M=b.climb?.rope?b.climb:m.climb?.rope?m.climb:null;u.visible=!!M,M&&(u.scale.y=_.roofs[M.n].h+.8,u.position.set(M.x+.41,u.scale.y/2,M.z));let w=Ur(b,m);for(let x of _.players){let v=!ze(x.i,b.i)&&Ur(b,x);p(t[x.i],b.ir&&!ze(x.i,b.i)?c:v?x.blend>=1?f:h:null)}return p(o,b.ir||_.yeti?.hit>.135?c:null),i.forEach((x,v)=>p(x,b.ir&&(_.vehicles[v].driver>=0||_.vehicles[v].patrol)?c:null)),w}}function a_(n,e,t,i){let r=[],s=[],o=137+t.map*11,a=()=>(o=Math.imul(o,1664525)+1013904223>>>0)/4294967296,l=[5465210,5464950,6649742,4280679,8885930],c=[3178394,2135988,4750230,6527152,3167088],h=[14479615,16121087,13229807,10864863],f=[1981268,2378080,2315633,1060427],u=M=>M[Math.floor(a()*M.length)];function p(M,w,x,v){let d=new rt(v===c?2389401:v===f?1458535:8950426);for(let g of[M,w,x])r.push(...g),s.push(d.r,d.g,d.b)}function _(M,w,x,v,d){a()>.5?(p(M,w,x,d),p(M,x,v,d)):(p(M,w,v,d),p(v,w,x,d))}for(let M of t.caves){let T=function(R){let D=Math.abs(R)/v,C=10+14*(1-D),L=Math.abs(R)<5,N=d-.35+a()*.77,U=(re,ce)=>[w+re*g,ce,x+R],G=5.58+a()*.25,H=(L?9.26:5.58)+a()*.25;return[U(-G,-1),U(-G,2.3+a()*.8),U(-G+.8+a()*.7,4.72+a()*.4),U(-2,5.55+a()*.4),U(1,5.8+a()*.27),U(H-1.5,4.64+a()*.73),U(H,2.65+a()*.53),U(H,-1),U(N,-3),U(N,4.5+a()*2.2),U(N-1.4,C*.68+a()*2),U(N*.56,C*.86+a()*2.3),U(-1.5+3*a(),C+a()*2),U(-N*.57,C*.81+a()*2),U(-N+1.7,C*.67+a()*2),U(-N,4.5+a()*2.2),U(-N,-3)]},{x:w,z:x,d:v,w:d,j:g}=M,E=[-v,-v+1.6,-v+4,-10,-7,-5.1,-4.9,-2,1,3,4.9,5.1,8,11,v-3,v-1.3,v],A;for(let R of E){let D=T(R);if(A)for(let C=0;C<16;C++){let L=C<7?C===0||C===6?c:f:C>=10&&C<=13?h:l;_(A[C],A[C+1],D[C+1],D[C],L)}if(Math.abs(R)===v){let C=Math.sign(R);for(let[L,N,U,G,H]of[[0,1,15,16,l],[1,2,14,15,c],[2,3,13,14,c],[3,4,12,13,c],[4,5,11,12,c],[5,6,10,11,c],[6,7,8,9,l]])_(D[L],D[N],D[U],D[G],H);p(D[6],D[9],D[10],c);for(let L=-4;L<=4;L+=.57){let N=.34+a()*1.04;fn(e,"peak",9366271,w+L,5.76-.044*L*L-N*.48,x+R,.17,N,.15,Ee)}for(let L of[-1,1]){q(e,ye,w+L*5.01,1.14,x+R+C*.54,.22,2.4,.22),q(e,ft,w+L*5.01,.92,x+R+C*.54,.246,.26,.25),q(e,4648959,w+L*5.01,2.11,x+R+C*.54,.3,.86,.31);for(let N=0;N<4;N++)fn(e,"puff",un,w+L*(6.5+N*1.89),.18,x+R+C*.34,1.8,.41+a()*.6,1.2);for(let N=0;N<3;N++)fn(e,"puff",un,w+L*(1+N*2.55),D[12+L*N][1]-.47,x+R,2.3,.7,1.5)}}A=D}for(let R of[-1,1]){let D=w+R*4.25,C=x+R*v*.48;q(e,3297386,D,1.13,C,2.87,2.28,3.72);for(let L=0;L<6;L++)fn(e,"puff",u(c),D+a()*.64-.32,1.13+a()*.53,C+a()-.5,1.62,1.55,1.96,a()*.25,a()*.33);fn(e,"puff",9620447,D,2.54,C,1.42,.4,1.72,0,.09);for(let L of[-v+5.8,-3.1,2.1,v-4.1]){let N=Math.abs(L)<5&&R===g?9:5.33;for(let U=0;U<4;U++){let G=.54+a()*1.96;fn(e,"peak",U%2?5693167:4687295,w+R*(N-.28),G*.38,x+L+U*.35,.29,G,.29,0,.3,R*.23)}}for(let L=0;L<7;L++)q(e,6351610,w+R*2.1,.018,x+(L-3)*v*.28,.13,.025,.77)}}let b=new Vt;b.setAttribute("position",new gt(r,3)),b.setAttribute("color",new gt(s,3));let m=mu(b);m.computeVertexNormals();let y=new ni({side:rn,vertexColors:!0});i(y,"ridge");let S=new Nt(m,y);S.castShadow=S.receiveShadow=!0,n.add(S)}function mi(n){return n=Ge(n,0,1),n*n*(3-2*n)}function l_(n){let t=new Float32Array(660),i=new Float32Array(660);t.fill(-999);let r=new Vt;r.setAttribute("position",new nn(t,3)),r.setAttribute("color",new nn(i,3));let s=new Oi(r,new wr({vertexColors:!0,size:.16,transparent:!0,opacity:.93,depthWrite:!1}));s.frustumCulled=!1,n.add(s);let o=0,a=Array.from({length:220},()=>({t:0}));function l(M,w,x,v,d,g,T=0){for(let E=0;E<v;E++){let A=o++%220,R=a[A],D=Math.random()*Ee*2,C=d*(.27+.73*Math.random());t.set([M,w,x],3*A),R.x=Math.sin(D)*C,R.z=Math.cos(D)*C,R.y=(Math.random()-.1)*d,R.t=g===3?.42:g===2?.18:.32+Math.random()*.41,R.g=g===3?-1:12,g===5&&(R.x=R.x*.45-Math.sin(T)*C,R.z=R.z*.45+Math.cos(T)*C,R.y=1.2+Math.random()*2.3,R.t=.21+Math.random()*.23,R.g=17),i.set(g===5?[E%3?.56:.24,.002,.009]:g===4?[.05,.8,1]:g===3?[.7,.79,.9]:g===0?[.74,1,1]:E%3?[1,.43,.04]:[1,1,.68],3*A)}}let c=new Vt,h=new Float32Array(60),f=new Float32Array(20);c.setAttribute("position",new nn(h,3)),c.setAttribute("power",new nn(f,1));let u=new Oi(c,new dn({blending:or,transparent:!0,depthWrite:!1,vertexShader:`attribute float power;varying float strength;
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
   }`}));u.frustumCulled=!1,u.visible=!1,n.add(u);let p=0;function _(M,w,x,v){h.set([M,w,x],p*3),f[p++]=v,c.attributes.position.needsUpdate=c.attributes.power.needsUpdate=!0,c.setDrawRange(0,p),u.visible=!0}let b=Array.from({length:6},()=>Tt(n,tt,0,0,0,.31,.31,.31)),m=Array.from({length:6},()=>{let M=Ke(n);Je(M,ye,0,0,0,.2,1.96,.2),sa(M,ft,0,-1.24,0,.21,.58,.21,Math.PI),Je(M,tt,0,.76,0,.215,.18,.215),sa(M,tt,0,2.6,0,.17,3.2,.17);for(let w=0;w<2;w++)q(M,Ce,0,.78,0,.85,.46,.065,0,w*Math.PI/2);return Ut(M),M}),y=Array.from({length:12},()=>{let M=new Nt(new Jr(.92,1,40),new qt({color:16740898,transparent:!0,depthWrite:!1,side:rn}));return n.add(M),M.rotation.x=-Math.PI/2,M}),S=[0,1].map(()=>{let M=Ke(n),w=new Nt(new Zr(qn,qn,43,60,1,!0),new qt({transparent:!0,depthWrite:!1,side:rn,color:7724799}));M.add(w),w.position.y=18;let x=bc(M,tt,0,.56,0,1,1,1,Ee/2);x.geometry=new Gs(qn,.11,5,72);let v=new Vt,d=new Float32Array(5400);for(let T=0;T<d.length;T+=3){let E=Math.random()*Ee*2,A=Math.sqrt(Math.random())*qn;d[T]=A*Math.sin(E),d[T+1]=Math.random()*44-4,d[T+2]=A*Math.cos(E)}v.setAttribute("position",new nn(d,3));let g=new Oi(v,new wr({color:12516095,size:.31,transparent:!0,depthWrite:!1}));return M.add(g),{root:M,squall:g,band:w,rim:x,points:d}});return{spray:l,flare:_,draw(M,w){p=0,u.visible=!1;let x=0,v=0;for(let d of M.barrages)for(let g of d.shots){let T=g.at-M.time;if(T<=0)continue;let E=y[v++];if(E.visible=!0,E.position.set(g.x,g.y+.09,g.z),E.scale.setScalar(Math.max(.8,Math.min(3,T*2.4))),E.material.opacity=.56+.27*Math.sin(T*9),T>1.12)continue;let A=m[x++],R=d.i?-1:1;A.visible=!0,A.position.set(g.x+T*12*R,g.y+1.3+T*58,g.z+T*8),A.rotation.set(.137,0,-R*.204),l(A.position.x,A.position.y+2,A.position.z,3,1.3,3)}for(;x<m.length;x++)m[x].visible=!1;for(;v<y.length;v++)y[v].visible=!1;b.forEach((d,g)=>{let T=M.rockets[g];d.visible=!!T,T&&(d.position.set(T.x,T.y,T.z),l(T.x,T.y,T.z,4,1.25,3))}),S.forEach(({root:d,squall:g,band:T,rim:E,points:A},R)=>{let D=M.storms[R];if(d.visible=!!D,!D)return;d.position.set(D.x,D.y,D.z);let C=D.timer>0?.18:.95,L=mi((D.timer+4)/.54);E.position.y=.53+.3*Math.sin(M.time*7),T.material.opacity=(C*.58+.035*Math.sin(M.time*9))*L,g.rotation.y+=w*(.62+C*2.5),g.material.opacity=C*L;for(let N=1;N<A.length;N+=3)A[N]-=w*(8+C*37),A[N]<-4&&(A[N]+=44);g.geometry.attributes.position.needsUpdate=!0}),a.forEach((d,g)=>{d.t<=0||(d.t-=w,d.y-=w*d.g,t[g*3]+=d.x*w,t[g*3+1]+=d.y*w,t[g*3+2]+=d.z*w,d.t<=0&&(t[g*3+1]=-999))}),r.attributes.position.needsUpdate=r.attributes.color.needsUpdate=!0}}}var vu=Lp(),Q=n=>document.getElementById(n),on=0,Xi=0,Se=0,yt,sn=!1,Rn=!1,Sn=!1,O,cs,si=!1,wc,ca=0,ls=0,_u=0,Tc=0,Wi=0,oo=0,oa=0,dm=0,pm,lo=!0,xn,aa,oi,xu,gi=0;function Cc(n,e){try{return e!==void 0&&localStorage.setItem("whiteout-"+n,String(e)),localStorage.getItem("whiteout-"+n)}catch{return null}}var kr=Number(Cc("level"))||0;so[kr]||(kr=0);function xm(){return Mt("difficulty","Bot difficulty <span>"+so[kr].name+" &nbsp; \u203A</span>","difficulty")}function ym(){kr=(kr+1)%so.length,Cc("level",kr)}var qi=!1,Mu=0,ha=Jp(),Pi=!1,fa=()=>Rn&&!Sn&&!qi&&!Pi;function Yi(n){let e=Q("network");if(!n){qi&&(Kn.clear(),ls=ca=0,wc=performance.now()),qi=!1,e.hidden=!0;return}if(qi&&Q("netTitle").textContent===n)return;hs(),qi=!0,Kn.clear(),oi&&(oi.gain.value=0),document.exitPointerLock?.(),e.hidden=!1,Q("netTitle").textContent=n;let t=!Se&&yt?.url;Q("netHint").textContent=Se?"Keep both game tabs in front. The host must keep this room open.":(Rn?"Your score and positions are saved in this tab. ":"")+"Keep this tab open. Your friend can reopen the original invite and tap Join match.",Q("netAction").hidden=!Se&&!t,Q("netAction").textContent=Se?"Retry connection":"Copy same invite",Q("netAction").onclick=async()=>{if(Se){location.reload();return}if(!yt)return;let i=jn.unlocked?jn.guestURL():yt.url;try{await navigator.clipboard.writeText(i),Q("netAction").textContent="Copied!"}catch{prompt("Copy this invite",i)}},Q("netLeave").onclick=Jn}var Kn=Kp(fa,zr,Rc,Tu),Fe=Kn.state;op(Fe,"whiteout",fa,It);function vm(n){Fe.rightStick=n,Q("touch").classList.toggle("mirror",n)}vm(Cc("stick")==="right");function It(n){Q("notice").textContent=n,clearTimeout(pm),pm=setTimeout(()=>Q("notice").textContent="",2600)}function ho(){if(!xn){let n=window.AudioContext||window.webkitAudioContext;if(!n)return;xn=new n,xu=xn.createBuffer(1,Math.floor(xn.sampleRate*.55),xn.sampleRate);let e=xu.getChannelData(0);for(let t=0;t<e.length;t++)e[t]=Math.random()*2-1;aa=xn.createOscillator(),aa.type="triangle",oi=xn.createGain(),oi.gain.value=0,aa.connect(oi).connect(xn.destination),aa.start()}xn.resume().catch(()=>{})}function lt(n,e,t,i,r=!1){if(!xn||!lo)return;let s=xn.currentTime,o=xn.createGain(),a=r?xn.createBufferSource():xn.createOscillator();if(r){a.buffer=xu;let l=xn.createBiquadFilter();l.frequency.value=n,l.frequency.exponentialRampToValueAtTime(e,s+t),a.connect(l).connect(o)}else a.frequency.value=n,a.frequency.exponentialRampToValueAtTime(e,s+t),a.connect(o);o.gain.value=i,o.gain.exponentialRampToValueAtTime(1e-4,s+t),o.connect(xn.destination),a.start(),a.stop(s+t)}function _m(){lo=!lo,Q("audio").textContent="Sound "+(lo?"on":"off"),lt(800,300,.1,.12)}function Mt(n,e,t=""){return'<button id="'+n+'" class="'+t+'">'+e+"</button>"}function Ii(n,e,t){Q("veil").hidden=!1,Q("panel").innerHTML="<small>Whiteout &nbsp; / &nbsp; Adult Mode</small><h3>"+n+"</h3>"+e,Q("panel").scrollTop=0;for(let[i,r]of Object.entries(t))Q(i)&&(Q(i).onclick=()=>{ho(),r()})}function Jn(){if(hs(),vu(xn,null,0),Yi(""),Rn=!1,Sn=!1,yt?.close(),yt=null,Se=0,sn=!1,gi=0,oi&&(oi.gain.value=0),cs?.dispose(),cs=null,O=null,Kn.clear(),document.exitPointerLock?.(),Q("hud").hidden=Q("veil").hidden=!0,Q("home").hidden=!1,Q("panel").replaceChildren(),jn.active){jn.entrance();return}history.replaceState(null,"",location.href.split("#")[0])}function bu(n){if(jn.active){Jn(),Ii("Match interrupted",'<p id="reason"></p>'+Mt("retryClub","Back to squad","hot"),{retryClub:Jn}),Q("reason").textContent=n;return}let e=Se&&location.hash.match(/^#join=([0-9a-f]{32})$/)?.[1];Jn(),e&&history.replaceState(null,"","#join="+e),Ii("Match interrupted",'<p id="reason"></p>'+(e?Mt("retry","Retry same invite","hot"):"")+Mt("okay","Main menu",e?"flat":"hot"),{retry:()=>wu(e),okay:Jn}),Q("reason").textContent=n}function Mm(n=Jn){Ii("Field manual","<p><b>Air support \xB7 0</b> Pick a patrol centre on the map. A pilot flies your team\u2019s available helicopter there for 30 seconds. It fires in short bursts at exposed opponents. Cover and the launcher counter it. The team can call again after 90 seconds once the helicopter is available. Reinforce (U) still drops three paratroopers.</p><p><b>Demolition \xB7 X</b> Centre artillery on W armories or numbered watch houses. Cracks spread with each hit. Leave before collapse, including if you\u2019re on the roof. The building resets after the respawn delay once clear.</p><p><b>Sniping</b> Choose Lynx 6. Tap Aim or Z, then switch between Thermal and Optical with I or the onscreen button. Find a blue Polar scope on the top floor of either building marked 3. Use Take or E. Zoom switches between 6\xD7 and 16\xD7 with O while aiming. The scope is lost on death. Lynx rounds take time to travel. Lead moving targets at long range.</p><p><b>Covert \xB7 9</b> Equip Knife and move behind an opponent. Fire inside 2.45 m for a silent rear takedown. Other strikes deal 44 damage. Scans and thermal optics can expose you. Tap Rifle or press 9 again to switch back.</p><p><b>Signal flare \xB7 8</b> Aim to mark a location for your team for 12 seconds. The impact deals 28 damage within 4.5 m. The flare recharges in 25 seconds.</p><p><b>Jump \xB7 Space</b> Walk near an edge or window to jump down or vault out. Use E or Climb roof by a watch house wall. A gold ladder marks the top-floor hatch.</p><p><b>Field medicine</b> Wounds leave brief marks. Injured troops seek cover and the medic prioritizes casualties.</p><p><b>Winter patrol</b> You have 125 HP. After 13 seconds without damage, recover 3 HP per second. A field kit heals immediately. A Lynx 6 headshot drops a player on foot even with armour. Spawn shields still protect you.</p><p><b>Damage per body hit</b> Vektor 22 \xB7 Lynx 96 \xB7 Mistral 15 \xB7 Ridge 16 per pellet \xB7 Aurora 51 \xB7 Tempest 20 \xB7 Atlas 79.</p><p><b>Watch houses \xB7 2 and 3</b> The number on the map shows the floors. Open the striped door and follow the gold chevrons up the stairs. Cross the landing to the next flight. Crouch below a window for cover. These houses are reinforced.</p><p><b>Frost vs Ember</b> One host and up to five guests. The lobby alternates teams. Mint diamonds mark teammates and friendly fire is off. Extended matches go to 12 eliminations or 90 seconds at A. Quick matches go to 7 or 60 seconds. Stand inside A on foot to score. Both teams inside stops the clock. Vehicles and reinforcements cannot capture. Voice is team-only with three or more players. In a duel both players can talk. Switch maps in the match setup. Follow the blue cave symbols on your map to find tunnels through the mountains. Each has two exits and a field kit. Try Relaxed in solo training for a slower opponent.</p><p><b>Armories \xB7 W on map</b> Each teal-striped building has two sliding doors. Use E or tap the prompt to open or close. Stand to shoot through the windows, crouch to hide. A green kit behind the partition heals you. Take the Aurora 18 marksman rifle or Tempest 60 machine gun from the blue case. Tap ammo to cycle back to your loot after the shotgun. Your original class skill stays with you. Weapon cases restock in 30 seconds.</p><p><b>Demolition</b> A planted C4, two direct tank shells or eight Atlas hits bring down an armory. Grenades and artillery also damage it. The roof and walls rebuild once the rubble is clear. Climbable bunkers and towers are reinforced.</p><p><b>Atlas 12 \xB7 G on map</b> Look left of spawn near the sled or in the inner bunkers for the gold case. Take it with E, then use Y or Mount to brace it. Fire either button. Press Y or Pack before moving. You can carry it up ladders. Cases restock in 45 seconds.</p><p><b>Flares \xB7 B</b> Each helicopter carries one set until it is destroyed and rebuilt. Tap Flares on a missile warning to divert incoming rockets and break locks for 3 seconds.</p><p><b>View \xB7 K</b> Switch between first and third person. Aim to use your sights. Hold comma or period to lean around a corner. L toggles prone for a steady shot. On touch, tap 1P or 3P, the lean arrows or Prone. Tap again to cancel.</p><p><b>WASD</b> move \xB7 Shift sprint \xB7 C crouch \xB7 T map \xB7 M voice \xB7 P menu. Click to aim with your mouse. Left click or F fires. Right click or Z zooms. R reloads.</p><p><b>E</b> operates striped bunker doors, orange ladders and vehicles. E also returns you to the ladder from a roof. The helicopter climbs automatically. Exit over open ground.</p><p><b>1\u20134</b> switch weapon. B uses its skill. Rifle rushes, sniper rappels within 12 m of a bunker, tower or crane, SMG camouflages until hit or firing, shotgun grants armour. I or IR activates infrared for 9 seconds. Spot warm targets and devices, plus enemy boot prints within 36 m. Yellow prints cool to red, then fade after 10 seconds. Walls and active whiteouts block the view.</p><p><b>Climb \xB7 E</b> Walk within 6 m of a bunker, signal tower (\u271B) or orange crane (C). Tap Climb once. You automatically line up and go up. Tap Descend anywhere on top. The Lynx extends the range to 12 m with B or Rappel, even beside a door. Try the practice button in the solo pause menu.</p><p><b>Drift Terminal \xB7 C</b> The four orange cranes have ladders on both sides and a guarded platform above the cab. Crouch behind the ledge and stand to shoot. The signal towers on all three maps work the same way.</p><p><b>Lynx 6 \xB7 Snow camo</b> Stand still outdoors or on a snowy roof for 1.25 seconds. Your rifle turns white. Stay scoped to watch the approaches. Movement, reloading, firing or damage breaks cover. Enemies within 6 m, infrared and tracking beacons can spot you.</p><p><b>Grenade \xB7 6</b> Throw along your aim. Aim higher for distance. It explodes on contact with a rival or vehicle, or after 1.8s. A wall can shield you from the blast.</p><p><b>C4 \xB7 7</b> Face a tank, helicopter or sled and throw from close range. Check for the vehicle name on Detonate. Tap again or press 7 to destroy it, even after it moves. You can also stick C4 to the ground or a wall and wait for a rival. Charges disappear when you die. Green + restores your two grenades and one C4.</p><p><b>G or Kit</b> cycles devices. Use Q or tap the device name to place one at your feet. Devices arm in 1.2s and last up to 75s. Only you see the blue diamond. Rivals can spot the small device on the ground, find it with IR or shoot it. Green + refills your kit and health.</p><p><b>Arc snare</b> Within 3.6 m, deals 58 damage before armour and slows for 3.2s. Place it beyond a doorway.<br><b>Tracker beacon</b> Within 9 m, deals 12 damage and reveals the enemy on your map for 9s.<br><b>Ice trap</b> Deals 24 damage and freezes movement for 3s within 3.6 m.<br><b>Echo decoy</b> Mimics gunfire on enemy radar with a red dot every 3s. Place it and move away. It can distract the solo bot.<br><b>Door charge</b> Rig a closed striped door for 70 damage. Leave by the other exit.</p><p><b>Voice chat</b> To opt in, tap Mic off or press M and allow microphone access. Speak in turn. You shows your input and the second meter shows incoming audio. Tap Enable audio if prompted. Tap Voice live or press M to mute. After a reconnect, both players must opt in again.</p><p><b>Polar bear</b> A roaming bear occasionally leaves a cave. Gunfire draws it toward either team. Its swipe slows and takes up to 15 HP, but cannot eliminate you. Shoot to scare it away or climb to safety.</p><p><b>Secret whistle</b> Search the outer valley or ridge. A gold star appears nearby. Walk over the whistle, then press H to send the Abominable Snowman after your rival. It emerges from the gold Y cave every time. Shoot it for 120 damage or sidestep its raised arms.</p><p><b>Blink \xB7 J</b> On foot, tap Blink or press J to teleport up to 24 metres in your movement direction. Stand still to jump forward. If blocked, it searches nearby for a clear landing. It clears ice and snares, works in a whiteout and leaves a brief blue trail. Recharges in 30 seconds.</p><p><b>Armour</b> The tank is on the T pad to the left of spawn, past the sled. Board using E or Ride. Aim to steer, zoom with Z or Aim, and fire the main gun with either Fire button. Tank hull 480 HP, helicopter 320, sled 100. Hull absorbs damage first. Destruction eliminates the driver. Pad timers are 60, 45 and 30 seconds respectively, independent of respawns.</p><p><b>Reinforce \xB7 U</b> Tap the map to select a drop zone for three allies. They have 110 HP each and serve for 80 seconds. Only player eliminations score. Tap Orders or U again. Cover holds a point. Attack sends the rifleman and flanker forward. Pick the position on the map. Protect escorts you. Medic calls the green cross to you for 14 HP per second after 1.5 seconds out of fire. Stay close and on foot. The medic also seeks injured teammates. The team shares a 90-second cooldown.</p><p><b>Napalm \xB7 N</b> Earn a charge at four eliminations in a row. Draw up to 60 m on the map with your finger or mouse. Tap for a straight 34 m line. After 2.4 seconds it burns for 9 seconds. Escape sideways, use Blink or take shelter. Try it in the solo pause menu.</p><p><b>Artillery \xB7 X</b> Each player starts with six missiles in one salvo. Tap Artillery or press X for a snapshot of the opponent. Drag the orange circle to aim or use the arrow keys. Tap Fire 6 missiles or press Enter. The match keeps running. Your marker refreshes on reopening after 15s. The first missile lands 3.2s after launch. Move out of the circle or shelter in a bunker or cave. Artillery recharges in 75s per team.</p><p><b>Blizzard strike \xB7 V</b> Earn a strike every three eliminations in a row. One charge can be saved through a respawn. Press V or tap Blizzard to mark the enemy\u2019s current location. The storm hits after 3 seconds and follows anyone caught for up to 2 seconds. It blinds the target for up to 4 seconds, including infrared and radar. Try the escape drill in the solo pause menu. Leave the 16 m circle or get under a bunker or cave roof.</p><p><b>Frostbite \xB7 5</b> On foot, press 5 or tap Launcher when the helicopter takes off. Keep it in the crosshairs and hold Fire through lock. Two direct hits bring down a fresh helicopter. Press 5 again to switch back. If you\u2019re flying, break sight behind a peak or land over clear snow with E.</p><p><b>Touch</b> Hold either Fire button and drag to aim. In the pause menu, tap Move stick to change sides. With the stick on the right, drag left to look. Tap the weapon to switch and Kit to change devices. Tap the device to deploy it. Use handles doors, loot, ladders and vehicles.</p>"+Mt("back","Back","hot"),{back:n})}function Ei(){let n=gn.slice(0,4).map((i,r)=>Mt("gun"+r,i.name,Xi===r?"selected":"")),e={back:Jn,difficulty:()=>{ym(),Ei()},go:()=>sn?co():c_()},t="";Se?t="<p>"+Qn[on]+" \xB7 "+Nc[on]+"</p>":t='<small>Choose map &nbsp; \xB7 &nbsp; 400 \xD7 176 m</small><div class="mapGrid">'+Qn.map((r,s)=>(e["pick"+s]=()=>{on=s,Ei()},'<button id="pick'+s+'" class="sector '+(on===s?"selected":"")+'" aria-pressed="'+(on===s)+'"><canvas aria-hidden="true" width="400" height="176" id="sector'+s+'"></canvas><b>'+r+"</b></button>")).join("")+'</div><p class="sectorDesc">'+Nc[on]+"</p>";for(let i=0;i<4;i++)e["gun"+i]=()=>{Xi=i,Ei()};Se||(t+='<div class="row rules">'+Mt("kills","Eliminations",Cn?"":"selected")+Mt("hold","Hold centre",Cn?"selected":"")+"</div>",t+='<div class="row rules">'+Mt("quick","Quick \xB7 "+(Cn?"60s":"7 KO"),Wn?"":"selected")+Mt("extended","Extended \xB7 "+(Cn?"90s":"12 KO"),Wn?"selected":"")+"</div>",e.quick=()=>{Wn=!1,Ei()},e.extended=()=>{Wn=!0,Ei()},e.kills=()=>{Cn=!1,Ei()},e.hold=()=>{Cn=!0,Ei()}),t+='<p class="brief">'+(Cn?"Hold the centre on foot for "+(Wn?90:60)+" seconds total. Both teams inside stops the clock.":"First team to "+(Wn?12:7)+" eliminations wins. Shooting reinforcements earns no points.")+"</p>",Se&&(e.go=()=>{yt.send({type:"ready",gun:Xi}),Su("Ready","Waiting for the host to start.")}),Ii(Se?"Join match":sn?"Solo training":jn.unlocked?"Host squad":"Private match",t+(sn?xm():"")+'<small>Starting weapon</small><div class="row">'+n.slice(0,2).join("")+'</div><div class="row">'+n.slice(2).join("")+'</div><p class="perk"><b>'+gn[Xi].type+" &nbsp; / &nbsp; "+xc[Xi]+"</b>"+Cp[Xi]+"</p>"+Mt("go",Se?"Ready up":sn?"Deploy":jn.unlocked?"Open lobby":"Create invite","hot")+Mt("back","Cancel","flat"),e),Se||Zp()}function Su(n,e){Ii(n,"<p>"+e+"</p>"+Mt("cancel","Cancel"),{cancel:Jn})}var ua=()=>Cn?"Hold the centre \xB7 "+(Wn?90:60)+"s":"Eliminations \xB7 First to "+(Wn?12:7),Wn=!0,Cn=!1,ao=new Map,Ri=[],Ci=[],Ac=[],la=0;function Sc(){let n=[...ao].sort((r,s)=>r[0]-s[0]),e=n.length&&n.every(([,r])=>r!=null),t=(r,s)=>'<div class="seat '+(r%2?"ember":"")+'"><b>'+ps(r)+"</b><span>"+(r===0?"Host":s==null?"Choosing\u2026":"Ready")+"</span></div>",i=[t(0,Xi),...n.map(([,r],s)=>t(s+1,r))].join("");if(jn.unlocked){jn.publish(yt.url),Ii("Squad lobby","<p>"+Qn[on]+" \xB7 "+ua()+'</p><div class="lineup">'+i+"</div><p>"+(n.length+1)+" / 6 players \xB7 Keep this tab open while you play.</p>"+Mt("start",e?"Start match":"Waiting for players\u2026","hot")+Mt("lockClub","Close room & sign out","flat"),{lockClub:Jn,start:()=>{e&&(Ri=[Xi,...n.map(([,r])=>r)],yt.lock(),co())}}),Q("start").disabled=!e,jn.links();return}Ii("Squad lobby","<p>"+Qn[on]+" \xB7 "+ua()+'</p><div class="lineup">'+i+"</div><p>"+(n.length+1)+' / 6 players \xB7 Share this link with up to five friends. Keep this tab open. Teams alternate as players join.</p><input readonly aria-label="Private invite"><div class="row">'+Mt("copy","Copy link","selected")+(navigator.share?Mt("share","Share"):"")+"</div>"+Mt("start",e?"Start match":"Waiting for players\u2026","hot")+Mt("cancel","Cancel","flat"),{cancel:Jn,copy:async()=>{try{await navigator.clipboard.writeText(yt.url),It("Invite copied")}catch{document.querySelector("input").select(),It("Copy the selected link")}},share:()=>navigator.share({title:"Whiteout",url:yt.url}).catch(()=>{}),start:()=>{e&&(Ri=[Xi,...n.map(([,r])=>r)],yt.lock(),co())}}),Q("start").disabled=!e,document.querySelector("input").value=yt.url}function c_(){ao.clear(),Su("Private room",jn.unlocked?"Opening squad lobby\u2026":"Creating invite\u2026"),yt=du(null,Sc,Tm,bu,It,Yi)}function wu(n){Se=1,Su("Connecting","Looking for your host\u2026"),yt=du(n,()=>{},Tm,bu,It,Yi)}var bm=["knife","power","patrol","jump","signal","directive","mount","frag","plastic","command","change","swap","reload","use","select","skill","infra","call","launch","blink","blizzard","salvo","drop","burn"];function Sm(n=!1){let{players:e,vehicles:t,med:i,traps:r,time:s,win:o,whistle:a,yeti:l,storms:c,rockets:h,barrages:f,reloadAt:u,dropAt:p,fires:_}=O,b=n||!yt.modern?O.events:O.events.filter(y=>y.id>Mu),m=O.doors.map(y=>y.open?1:0).join("");return{...Vu(O),signals:O.signals,bear:O.bear,control:O.control,clock:O.clock,bombs:O.bombs,players:e,vehicles:t,events:b,med:i,traps:r,time:s,win:o,whistle:a,yeti:l,storms:c,rockets:h,barrages:f,reloadAt:u,dropAt:p,fires:_,squad:O.squad.map(mp),doors:m}}function mm(n,e){for(let t of["players","vehicles","time","traps","med","win","whistle","yeti","storms","rockets"])O[t]=n[t];if(O.control=n.control,O.clock=n.clock,O.bear=n.bear,O.signals=n.signals||[],O.bombs=n.bombs||[],O.squad=n.squad||[],O.dropAt=n.dropAt||[1/0,1/0],O.fires=n.fires||[],O.barrages=n.barrages||[],O.reloadAt=n.reloadAt||[1/0,1/0],Hu(O,n),O.doors.forEach((t,i)=>t.open=!!t.broken||n.doors[i]==="1"),O.events=e||!yt.modern?n.events:O.events.concat(n.events).slice(-48),e){let t=O.players[Se];Kn.clear(),Object.assign(Fe,{yaw:t.yaw,pitch:t.pitch,seq:t.seq,prone:t.prone,low:t.low,flying:t.air}),Tc=t.life,Ec=O.events.at(-1)?.id||0}_u=performance.now()}function wm(n,e=!1){yt.send({type:"deploy",round:gi,map:on,hold:Cn,long:Wn,guns:Ri,seat:n,resume:e?Sm(!0):null},n)}function Tm(n,e){if(Se)n.type==="offer"&&Qn[n.map]&&(on=n.map,Cn=n.hold,Wn=!!n.long,Ei()),n.type==="waiting"&&Yi("Waiting for the other team\u2026"),n.type==="deploy"&&Qn[n.map]&&(Se=n.seat,Ri=n.guns,Cn=n.hold,Wn=!!n.long,Yi(""),(!n.resume||!Rn||on!==n.map||gi!==n.round)&&(on=n.map,gi=n.round-1,co()),Rn&&n.resume&&(mm(n.resume,!0),It("Back in the match \xB7 Voice off"))),n.type==="state"&&Rn&&n.round===gi&&(qi&&Yi(""),mm(n,!1));else{if(n.type==="left"){if(!gi){ao.delete(e),Sc();return}if(!O?.players[e])return;gc(O,e,!0),Ci[e]={},It(ps(e)+" disconnected"),Rn&&!O.players.some(t=>t.i%2&&!t.off)&&(yt.send({type:"waiting"}),Yi("Waiting for the other team\u2026"));return}if(n.type==="joined"&&(O&&gi>0?(gc(O,e,!1),Ac[e]=performance.now(),Ci[e]={yaw:O.players[e].yaw},ls=0,wm(e,!0),O.players.some(t=>t.i%2&&!t.off)&&Yi(""),Rn&&It(ps(e)+" rejoined")):(ao.set(e,null),yt.send({type:"offer",map:on,hold:Cn,long:Wn},e),Sc())),n.type==="ready"&&!gi&&ao.has(e)&&Number.isInteger(n.gun)&&n.gun>=0&&n.gun<4&&(ao.set(e,n.gun),Sc()),Rn&&n.type==="input"&&n.round===gi&&O.players[e]&&!O.players[e].off){let t=n.c,i=Ci[e];if(!t||!["yaw","pitch","m","s","seq"].every(r=>Number.isFinite(t[r])))return;Ac[e]=performance.now();for(let r of["low","prone","zoom","fire","run","touch"])i[r]=!!t[r];for(let r of bm)if(t[r])if(["salvo","burn","drop","directive","patrol"].includes(r)){let s=t[r];if(!ri(s))continue;let o={x:s.x,z:s.z};if(r==="burn"&&(o.line=Lr(s),!o.line.length))continue;if(r==="directive"){if(!no.includes(s.job))continue;o.job=s.job}i[r]=o}else i[r]=r==="select"?Ge(Math.round(Number(t[r])||1),1,4):!0;Object.assign(i,{lean:Ge(Number(t.lean)||0,-1,1),s:Ge(t.s,-1,1),m:Ge(t.m,-1,1),yaw:t.yaw,pitch:t.pitch,seq:t.seq})}}}function co(){if(la=0,Mu=0,Kn.clear(),gi++,Tc=0,Wi=oo=oa=0,Q("hud").classList.remove("blinded"),ca=0,ls=0,Ec=0,si=!1,Object.assign(Fe,{yaw:Se%2?Math.PI:0,pitch:0,seq:0,low:!1}),sn&&(Ri=[Xi,0]),O=bp(on,Ri),O.level=kr,O.hold=Cn,O.long=Wn,O.wild=22+Math.random()*23,Ci=O.players.map(n=>({yaw:n.yaw})),Ac=O.players.map(()=>performance.now()),yt&&!Se)for(let n=1;n<Ri.length;n++)yt.online(n)||gc(O,n,!0);try{cs?.dispose(),cs=fm(Q("world"),O)}catch(n){console.error(n),cs=null,bu("Could not load the 3D scene. Try a browser with WebGL 2.");return}if(Rn=!0,Sn=!1,Q("veil").hidden=Q("home").hidden=!0,Q("hud").hidden=!1,Q("panel").replaceChildren(),Q("touch").hidden=!Fe.touch,Q("mic").hidden=sn,Q("zone").textContent=Qn[on],Q("plot").classList.remove("wide"),Q("legend").hidden=!0,Q("notice").textContent="",Q("marker").style.opacity=0,!Se){if(yt)for(let n=1;n<Ri.length;n++)wm(n);Ai()}Q("goal").textContent=Cn?"HOLD \xB7 "+(Wn?90:60)+"s":"FIRST TO "+(Wn?12:7),Q("levels").lastElementChild.textContent=Ri.length>2?"Team":"Friend",Q("objective").hidden=!Cn,sn||It(ps(Se)+" \xB7 "+ua()+(Ri.length>2?" \xB7 Team voice":"")),!Se&&yt&&!O.players.some(n=>n.i%2&&!n.off)&&Yi("Waiting for the other team\u2026"),_u=wc=performance.now()}function Ai(){Fe.touch||Q("world").requestPointerLock?.()?.catch?.(()=>{})}function hs(n=!1){Pi&&(Pi=!1,Q("targeting").hidden=!0,Kn.clear(),n&&Ai())}function uo(n="salvo"){if(!fa()||O.time<0||O.win>=0)return;let e=O.players[Se],t=Ln(O,e);if(!(n==="patrol"&&Q("patrol").disabled)&&(n==="drop"&&O.squad.some(i=>ze(i.i,Se))&&(n="directive"),!(e.dead||Hn(O,e)||e.climb||n==="salvo"&&O.time<O.reloadAt[Se]||n==="burn"&&!e.napalm||n==="drop"&&O.time<O.dropAt[Se]))){if(n!=="patrol"&&n!=="drop"&&n!=="directive"&&(t.dead||t.shield)){It("Wait for the enemy shield to clear");return}si&&Rc(),Pi=n,Kn.clear(),document.exitPointerLock?.(),ha.open(O,Se,n),ha.tick(O.time),lt(690,1350,.13,.1)}}function Am(){if(!Pi||Q("sendStrike").disabled)return;let n=ha.point,e=Pi;hs(!0),Fe[e]=n}Q("artillery").onclick=()=>uo();Q("patrol").onclick=()=>uo("patrol");Q("blade").onclick=()=>{Fe.knife=!0,Fe.zoom=!1};Q("power").onclick=()=>Fe.power=!0;Q("reinforce").onclick=()=>uo("drop");Q("napalm").onclick=()=>uo("burn");Q("sendStrike").onclick=Am;Q("abort").onclick=()=>hs(!0);addEventListener("keydown",n=>{if(!Pi){let t={Digit0:"patrol",KeyX:"salvo",KeyU:"drop",KeyN:"burn"}[n.code];t&&!n.repeat&&fa()&&(n.preventDefault(),t==="burn"&&!O.players[Se].napalm?It("Earn Napalm with 4 eliminations in a row"):uo(t));return}let e={ArrowUp:[0,-2],ArrowDown:[0,2],ArrowRight:[2,0],ArrowLeft:[-2,0]}[n.code];e?(n.preventDefault(),ha.nudge(...e)):!n.repeat&&["Escape","KeyX","KeyP"].includes(n.code)?(n.preventDefault(),hs(!0)):!n.repeat&&n.code==="Enter"&&document.activeElement?.id!=="abort"&&document.activeElement?.id!=="recenter"&&(n.preventDefault(),Am())});function Rc(){!si&&O&&Hn(O,O.players[Se])||(si=!si,yu=0,Q("plot").classList.toggle("wide",si),Q("legend").hidden=!si)}async function Tu(){yt&&(ho(),yt.voice.state==="Enable audio"?await yt.listen():await yt.toggle())}function zr(){!Rn||qi||(Sn=!0,document.exitPointerLock?.(),Kn.clear(),Ii(sn?"Paused":"Live match","<p>"+Qn[on]+" \xB7 "+ua()+(sn?"":" \xB7 Match continues while this menu is open")+'</p><div class="lineup">'+O.players.map(n=>'<div class="seat '+(n.i%2?"ember":"")+'"><b>'+ps(n.i)+(n.i===Se?" \xB7 You":"")+"</b><span>"+(n.off?"Away":n.score+" KO")+"</span></div>").join("")+"</div>"+Mt("resume","Resume","hot")+Mt("tips","Field manual")+(sn?xm()+(O.time>=0&&!O.players[0].dead&&!O.players[0].climb&&O.players[0].ride<0&&O.vehicles[1].flares&&!O.vehicles[1].patrol&&!O.vehicles[1].respawn?Mt("flareDrill","Practice flares"):"")+(!O.players[0].dead&&!O.players[0].climb&&O.players[0].ride<0&&O.time>=0?Mt("opticDrill","Practice Polar scope")+Mt("summitDrill","Practice roof jumps")+Mt("houseDrill","Practice stairs")+Mt("squadDrill","Practice squad orders")+Mt("armoryDrill","Practice armory & cannon")+Mt("climbDrill",on===1?"Practice crane climb":"Practice tower climb"):"")+(!O.players[0].dead&&!O.players[0].shield&&!O.storms.length&&O.time>=0?Mt("drill","Blizzard escape drill")+(!O.fires.length&&!O.players[1].dead&&!O.players[1].shield?Mt("practiceFire","Practice napalm strike"):""):""):"")+Mt("touchMode","Touch controls "+(Fe.touch?"on":"off"))+(Fe.touch?Mt("hand","Move stick \xB7 "+(Fe.rightStick?"Right":"Left")+"  \u203A"):"")+(sn?"":Mt("chat",yt.muted?"Turn mic on":"Turn mic off"))+Mt("audioMode","Sound "+(lo?"on":"off"))+Mt("leave","Leave match","flat"),{opticDrill:()=>{let n=O.players[0],e=O.loot.find(t=>t.k===10&&O.halls[t.hall].hp);if(!e)return It("Wait for the watch houses to rebuild");e.at=0,Object.assign(n,{x:e.x-1.55,z:e.z,y:e.y,yaw:Math.PI,pitch:-.07,roof:-1,lean:0,mounted:!1,aim:!1,prone:!1,low:!1,leap:null,knife:!1,superScope:!1}),Object.assign(Fe,{yaw:Math.PI,pitch:-.07,low:!1,prone:!1,zoom:!1}),Sn=!1,Q("veil").hidden=!0,Ai(),It("Take the Polar scope \xB7 Aim to switch zoom and thermal")},summitDrill:()=>{let n=O.players[0],e=O.roofs.find(t=>t.hall!=null&&O.halls[t.hall].hp);if(!e)return It("Wait for a clear watch house");Object.assign(n,{x:e.x,z:e.z-4,y:e.h,roof:O.roofs.indexOf(e),yaw:0,pitch:-.24,lean:0,mounted:!1,aim:!1,prone:!1,low:!1,leap:null,jumpAt:0,signalAt:0}),Object.assign(Fe,{yaw:0,pitch:-.24,low:!1,prone:!1,zoom:!1}),Sn=!1,Q("veil").hidden=!0,Ai(),It("Jump down \xB7 Walk to the side wall to climb back")},houseDrill:()=>{let n=O.players[0],e=O.halls[0];Object.assign(n,{x:e.x+4,z:e.z+4.63,y:0,yaw:0,pitch:.22,roof:-1,leap:null,lean:0,mounted:!1,aim:!1,prone:!1,low:!1}),Object.assign(Fe,{yaw:0,pitch:.22,low:!1,prone:!1,zoom:!1}),Sn=!1,Q("veil").hidden=!0,Ai(),It("Walk up \xB7 Cross left on the landing for floor 3")},squadDrill:()=>{let n=O.players[0];O.squad=[],O.dropAt[0]=0,Object.assign(n,{x:0,z:186,y:0,yaw:0,pitch:.05,roof:-1,leap:null,lean:0,mounted:!1,aim:!1,prone:!1,low:!1,hp:42,last:O.time}),Object.assign(Fe,{yaw:0,pitch:.05,low:!1,prone:!1,zoom:!1,drop:{x:0,z:175}}),Sn=!1,Q("veil").hidden=!0,Ai(),It("Tap Orders or U to direct your squad")},armoryDrill:()=>{let n=O.players[0],e=O.huts.find(t=>t.hp&&t.j===1);if(!sn||!e)return It("Wait for an armory to rebuild");Object.assign(n,{x:e.x,z:e.z+e.d+2.25,y:0,yaw:0,pitch:-.04,roof:-1,leap:null,low:!1,prone:!1,lean:0,mounted:!1,cannon:!0,launcher:!1,shield:0,aim:!1,reload:0,charges:1}),n.clips[7]=gn[7].cap,Object.assign(Fe,{yaw:0,pitch:-.04,low:!1,prone:!1,zoom:!1}),Sn=!1,Q("veil").hidden=!0,Ai(),It("Atlas packed \xB7 Open the door or mount and fire")},flareDrill:()=>{if(!sn)return;let n=O.players[0],e=O.vehicles[1];!e.flares||e.respawn||e.patrol||e.driver>=0||(Object.assign(e,{driver:0,y:30,speed:0,yaw:0}),Object.assign(n,{x:e.x,z:e.z,y:30,air:!0,tank:!1,ride:1,flight:O.time,roof:-1,leap:null,mounted:!1,launcher:!1,lock:0,shield:0,aim:!1,prone:!1,low:!1,lean:0,reload:0}),Object.assign(Fe,{yaw:0,pitch:-.2,low:!1,prone:!1,zoom:!1}),O.rockets.push({i:1,target:0,ride:1,flight:n.flight,x:e.x,z:e.z-186,y:32,life:5}),Sn=!1,Q("veil").hidden=!0,Ai(),It(Fe.touch?"Tap Flares now":"B \xB7 Release flares now"))},climbDrill:()=>{if(!sn)return;let n=O.players[0],e=O.roofs.find(s=>on===1?s.crane:s.tower);if(!e||n.ride>=0||n.dead||n.climb)return;let t=e.crane?e.x:e.lx-3,i=e.crane?e.z+7:e.z,r=Math.atan2(e.x-t,i-e.z);Object.assign(n,{x:t,z:i,y:it(t,i,O.map),mounted:!1,roof:-1,leap:null,yaw:r,pitch:.38,aim:!1,low:!1,lean:0,prone:!1}),Object.assign(Fe,{yaw:r,pitch:.38,low:!1,prone:!1,zoom:!1}),Sn=!1,Q("veil").hidden=!0,Ai(),It(Fe.touch?"Tap Climb once \xB7 No need to aim":"Press E once \xB7 No need to aim")},practiceFire:()=>{sn&&(O.players[0].napalm=!0,Sn=!1,Q("veil").hidden=!0,uo("burn"))},drill:()=>{let n=O.players[0];O.storms.push({i:1,x:n.x,z:n.z,y:it(n.x,n.z,O.map),timer:3,pulses:0}),lt(410,970,.34,.16),Sn=!1,Q("veil").hidden=!0,Ai()},difficulty:()=>{ym(),O.level=kr,O.lock=null,zr()},hand:()=>{vm(!Fe.rightStick),Cc("stick",Fe.rightStick?"right":"left"),zr()},resume:()=>{Sn=!1,Q("veil").hidden=!0,Ai()},leave:Jn,tips:()=>Mm(zr),touchMode:()=>{Fe.touch=!Fe.touch,Q("touch").hidden=!Fe.touch,zr()},chat:async()=>{await Tu(),Sn&&Rn&&zr()},audioMode:()=>{_m(),zr()}}))}function h_(){hs(),yt&&!yt.muted&&yt.toggle(),vu(xn,null,0),Rn=!1,Sn=!1,document.exitPointerLock?.(),Kn.clear(),oi&&(oi.gain.value=0),Ii(ze(O.win,Se)?"Victory":"Defeat","<p>"+Qn[on]+" &nbsp; / &nbsp; "+ua()+"</p><p>"+Vr(O,Se)+" \u2013 "+Vr(O,Se+1)+" \xB7 Your eliminations "+O.players[Se].score+"</p>"+(Se?"<p>Waiting for a rematch from your host.</p>":Mt("again","Rematch","hot")+Mt("next","Next map"))+Mt("leave","Leave match","flat"),{again:co,next:()=>{on=(on+1)%3,co()},leave:Jn})}Q("ascend").onclick=()=>{fa()&&(Fe.use=!0)};Q("host").onclick=()=>{ho(),sn=!1,Ei()};Q("solo").onclick=()=>{ho(),sn=!0,Ei()};Q("audio").onclick=()=>{ho(),_m()};Q("how").onclick=()=>Mm();Q("plot").onclick=Rc;Q("menu").onclick=zr;Q("mic").onclick=Tu;for(let n of["jump","signal","mount","use","reload","change","skill","infra","call","launch","blink","blizzard"])Q(n).onclick=()=>Fe[n]=!0;var jn=fu({modal:Ii,btn:Mt,home:Jn,setup:Ei,join:wu,unlock:ho});jn.active&&jn.entrance();addEventListener("hashchange",()=>{!Rn&&(jn.active||/^#(captain|squad)=/.test(location.hash))&&location.reload()});var gm=location.hash.match(/^#join=([0-9a-f]{32})$/);gm&&Ii("Private invite","<p>Join a private match with up to six players. In groups of three or more, voice chat is for teammates. Your mic starts off. Only join someone you know.</p>"+Mt("enter","Join match","hot")+Mt("cancel","Cancel","flat"),{enter:()=>wu(gm[1]),cancel:Jn});var Ec=0,yu=0;function u_(n,e){let t=Q("radar"),i=si?1200:560;t.height!==i&&(t.height=i);let r=t.getContext("2d");r.resetTransform(),r.clearRect(0,0,560,i),si?r.setTransform(2.91,0,0,2.91,280,600):r.setTransform(4.1,0,0,4.1,280-n.x*4.1,280-n.z*4.1),r.fillStyle="#152f40",r.fillRect(-88,-200,176,400);for(let o=-88;o<88;o+=4)for(let a=96;a<160;a+=4){let l=On(o+2,a+2,O.map);r.fillStyle=l>10?"#7396a8":l>6?"#4a6b7d":l>2?"#2c5265":l<-.8?"#0a526c":"#152f40",r.fillRect(o,a,4,4),r.fillRect(-o-4,-a-4,4,4)}r.strokeStyle="#d6e7ff41",r.lineWidth=.46;for(let o=-88;o<=88;o+=22)r.strokeRect(o,-200,.05,400);for(let o=-200;o<=200;o+=20)r.strokeRect(-88,o,176,.05);for(let o of O.walls)r.fillStyle=o.k==="cliff"?"#516982":o.k==="pine"?"#467778":o.k==="freight"?"#728d9d":o.k==="barrier"?"#8b8274":"#a2b2be",r.fillRect(o.x-o.w,o.z-o.d,2*o.w,2*o.d);let s=(o,a,l)=>{r.fillStyle=l,r.font="bold "+(si?8:9)+"px Arial",r.textAlign="center",r.textBaseline="middle",r.fillText(a,o.x,o.z)};for(let o of O.caves){r.fillStyle="#18677d",r.fillRect(o.x-5.8,o.z-o.d,11.6,2*o.d);for(let a of[-1,1])s({x:o.x,z:o.z+a*o.d},"\u25C9","#70f5ff")}Cn&&(r.beginPath(),r.arc(0,0,Bn.r,0,Math.PI*2),r.fillStyle="#ffd85b48",r.fill(),r.strokeStyle="#ffdf65",r.lineWidth=1.3,r.stroke(),s(Bn,"A","#fff5a1"));for(let o of O.posts)s(o,o.type==="tower"?"\u271B":o.type==="deck"?"\u25B3":"\u25A3","#ffc46a");for(let o of O.med)o.cool||s(o,"+","#6bffac");for(let o of O.huts)o.hp&&s({x:o.x+1,z:o.z},"W",o.hp<=100?"#ff9863":"#7ffff1");for(let o of O.loot)if(o.at<=O.time){if(o.k===10)continue;o.k===7?s(o,"G","#ffce55"):Lc(O,o)||s(o,"W","#7ffff1")}for(let o of O.vehicles){let a={heli:"H",tank:"T",sled:"S"}[o.type];o.respawn?s({x:o.ox,z:o.oz},a+Math.ceil(o.respawn),"#ffbb7d"):o.patrol?s(o,"H",ze(o.patrol.i,Se)?"#68dfff":"#ff8245"):o.driver<0&&s(o,a,"#fff")}for(let o of O.halls)s(o,o.hp?String(o.levels):"\xD7",o.hp<o.maxHP?"#ff8253":"#ffc767");for(let o of O.squad)ze(o.i,Se)&&(s(o,o.slot?"\u25B2":"+",o.slot?"#6fffdc":"#63ff78"),o.mark&&["Cover","Attack"].includes(o.order)&&s(o.mark,"\u25CE","#fff"));for(let o of O.fires)hc(r,o.line,ze(o.i,Se)?"#ffb337ae":"#ff3e20c2");for(let o of O.bombs)o.i===Se&&o.sticky&&s(o,"C4","#ffca62");for(let o of O.traps)o.i===Se&&s(o,"\u25C6","#67f8ff");Qd(O,Se,r,s);for(let o of O.roofs)if(!o.building){if(o.crane){s(o,"C","#ffbc52");continue}o.tower&&(r.fillStyle="#ff9538",r.fillRect(o.rx-1.4,o.lz-1.4,2.8,2.8)),r.fillStyle="#ff9538",r.fillRect(o.lx-1.4,o.lz-1.4,2.8,2.8)}for(let o of O.traps)Np(o,Se)&&s(o,"\u25CF","#ff5248");O.whistle.owner===-1&&te(n,O.whistle)<46&&s(O.whistle,"\u2605","#ffcc33"),s(O.caves[1],"Y","#ffba40"),O.bear&&te(O.bear,n)<45&&s(O.bear,"B","#ffda8b"),O.yeti?.hp&&s(O.yeti,"Y","#ff6652");for(let o of O.barrages){r.beginPath(),r.arc(o.x,o.z,eo,0,Math.PI*2),r.fillStyle=ze(o.i,Se)?"#ffad353d":"#ff352c65",r.fill(),r.strokeStyle=ze(o.i,Se)?"#ffba54":"#ff5248",r.lineWidth=1.4,r.stroke();for(let a of o.shots.slice(o.landed))r.fillRect(a.x-1.4,a.z-1.4,2.8,2.8)}for(let o of O.storms)r.beginPath(),r.arc(o.x,o.z,qn,0,Math.PI*2),r.fillStyle="#73e7ff55",r.fill(),r.strokeStyle=ze(o.i,Se)?"#73f3ff":"#ff6434",r.lineWidth=1.6,r.stroke();for(let o of O.players)if(!(o.i===Se||o.off||o.dead)){if(ze(o.i,Se)){s(o,"\u25C6","#52ffcb");continue}(o.air||o.tank)&&s(o,o.air?"H":"T","#ff8043"),!o.dead&&(o.scan||o.ping&&O.time-o.ping.at<1.6)&&s(o.scan?o:o.ping,"\u25CF","#ff5248")}r.save(),r.translate(n.x,n.z),r.rotate(n.yaw),r.beginPath(),r.moveTo(0,-8),r.lineTo(5,5),r.lineTo(0,3),r.lineTo(-5,5),r.closePath(),r.fillStyle="#5bf7ff",r.strokeStyle="#091826",r.lineWidth=1,r.stroke(),r.fill(),r.restore()}function f_(n,e){let t=O.players[Se],i=Ln(O,t),r=hr(t),s=gn[r],o=O.vehicles[t.ride],a=O.vehicles[mc(O,t)],l=Hn(O,t),c=Lc(O,t),h=!!(t.air&&o?.jam>O.time),f=t.air&&O.rockets.some(B=>B.target===Se&&!B.decoy),u=t.air&&O.players.some(B=>!ze(B.i,Se)&&B.lock&&B.lockTarget===Se);Pi&&(l||t.dead||Pi!=="patrol"&&Pi!=="drop"&&Pi!=="directive"&&(i.dead||i.shield)||O.win>=0||t.climb||t.hit>0||to(O,t)?hs():ha.tick(O.time)),l&&si&&Rc(),Q("hud").classList.toggle("blinded",l),Q("hud").classList.toggle("inTank",!!t.tank),l&&e>=dm&&(dm=e+300,lt(1800,300,.54,.47,!0));let p=O.caves.find(B=>Math.abs(t.x-B.x)<=B.w&&Math.abs(t.z-B.z)<=B.d+3&&t.y<6);Q("zone").textContent=c&&!si?"Armory \xB7 "+c.hp+" HP":p&&!si?p===O.caves[1]?"Yeti lair":p.name:Qn[O.map],t.life!==Tc&&(Tc=t.life,Kn.clear(),Object.assign(Fe,{yaw:Se%2?Math.PI:0,pitch:0,low:!1})),t.air&&!Fe.flying&&Math.abs(Fe.pitch)<.15?Fe.pitch=-.33:!t.air&&Fe.flying&&(Fe.pitch=0),t.climb&&!t.climb.down&&Fe.pitch>-.115&&t.climb.elapsed/t.climb.duration>.55&&(Fe.pitch+=(-.115-Fe.pitch)*Math.min(1,n*12)),Fe.flying=t.air,Fe.precise=r===1,Fe.far=r===1&&t.superScope&&t.longZoom,t.knife&&(Fe.zoom=!1);for(let B of O.events)if(B.id>Ec){if(Ec=B.id,cs.event(B,Se),B.k==="sortie"&&It(ze(Se,B.i)?"Pilot inbound \xB7 30s on station":"Enemy helicopter inbound \xB7 Equip launcher"),B.k==="slash"&&B.i===Se&&(lt(1300,92,.16,.2,!0),B.hit&&(lt(172,37,.2,.35),B.rear&&It("Silent takedown"))),B.k==="signal"&&ze(B.i,Se)&&lt(450,1800,.4,.21),B.k==="fire"){if(B.gun===1){let fe=B.i===Se,ge=fe?.56:Math.max(.03,.34-te(t,B)/800);lt(89,28,.59,ge),lt(3400,380,.089,ge,!0);let We=O;setTimeout(()=>{O===We&&Rn&&lt(810,86,.47,ge*.39,!0)},138),fe&&setTimeout(()=>{O===We&&Rn&&(lt(1350,480,.09,.16,!0),lt(680,148,.12,.13))},530)}let K=B.i===Se?.47:.19;B.gun===7&&(lt(116,29,.58,K*1.5),lt(4400,85,.44,K,!0)),lt(148,35,.22,K),lt(6600,210,B.gun===1?.51:.21,K,!0)}if(B.k==="flares"&&te(t,B)<90&&(lt(5100,155,.89,.39,!0),lt(2200,120,.61,.16)),B.k==="collapse"&&te(t,B)<95&&(lt(104,22,1.47,.56),lt(1450,70,1.18,.52,!0),B.i===Se&&It(B.house?"Watch house destroyed":"Armory destroyed")),B.k==="ice"&&B.i===Se&&(Q("marker").style.color="#83edff",Wi=.18,lt(1820,760,.11,.13)),B.k==="slain"&&(It("Yeti defeated"),lt(144,34,.78,.28),lt(2150,100,.5,.21,!0)),B.k==="blink"&&((B.i===Se||Math.min(te(t,B),Math.hypot(t.x-B.X,t.z-B.Z))<36)&&(lt(320,1740,.21,.18),lt(3300,170,.42,.45,!0)),B.i===Se&&(Q("hud").animate?.([{boxShadow:"inset 0 0 19vmin #4edfff"},{boxShadow:"inset 0 0 0 transparent"}],390),It("Blink \xB7 "+Math.round(Math.hypot(B.x-B.X,B.z-B.Z))+" m"))),B.k==="drop"||B.k==="napalm"){let K=ze(B.i,Se);It(B.k==="drop"?K?"Squad inbound \xB7 Tap Orders or press U":"Enemy paratroopers inbound":K?"Napalm inbound":"Enemy napalm inbound"),lt(520,980,.43,.16)}if(B.k==="squadFire"&&te(B,t)<70&&lt(1200,160,.16,.21,!0),B.k==="trooper"&&!ze(B.i,Se)&&(Wi=.18,Q("marker").style.color="#ffb64e",B.down&&It("Enemy trooper down")),B.k==="toss"&&te(B,t)<20&&(lt(710,230,.24,.14,!0),B.i===Se&&B.sticky&&It("C4 thrown \xB7 Tap Detonate to trigger")),B.k==="barrage"&&(B.i===Se&&It("Artillery inbound \xB7 6 missiles"),(B.i===Se||te(B,t)<35)&&(lt(830,410,.47,.22),lt(126,47,.52,.25,!0))),(B.k==="storm"||B.k==="launch")&&(lt(340,80,.6,.3,!0),lt(410,970,.34,.16)),B.k==="roar"&&te(t,B)<70&&(lt(133,35,.82,.33),lt(490,110,.8,.4,!0)),B.k==="whistle"&&(lt(1200,2300,.46,.18),lt(76,30,.76,.37),It(ze(B.i,Se)?"Yeti summoned":O.yeti?.target===Se?"The Yeti is hunting you":"Enemy Yeti released")),B.k==="door"&&te(B,t)<25&&(lt(340,60,.32,.25,!0),lt(90,36,.28,.13)),B.k==="message"&&B.i===Se&&It(B.text),B.k==="hit"&&B.source===Se){Wi=.22,oo=.61;let K=B.kind==="Headshot";Q("damage").textContent=(K?"Headshot \xB7 ":B.armoured?"Armour \xB7 ":"")+B.value,Q("damage").style.color=Q("marker").style.color=K?"#ffbe50":B.armoured?"#89eeff":"#fff",lt(B.armoured?2270:1400,650,.13,.14),lt(275,63,.17,.19)}else B.k==="hit"&&B.i===Se&&(lt(460,55,.19,.37,!0),(gn.some(K=>K.name===B.kind)||B.kind==="Headshot")&&(oa=.66,Q("bearing").style.transform="translate(-50%,-50%) rotate("+(B.from-t.yaw)+"rad)"));if(B.k==="down"&&B.source===Se&&(Wi=.42,Q("marker").style.color="#ff6b41",lt(864,191,.32,.13)),B.k==="down"&&B.source===Se&&It(t.streak===4?"Napalm ready \xB7 4 streak":t.streak%3===0?"Blizzard strike ready":"Elimination  /  "+B.kind),["pulse","blast","burst"].includes(B.k)){let K=.75/(1+te(t,B)*.025);lt(170,29,.89,K),lt(4700,130,.54,K,!0),lt(69,31,1.41,K*.59),B.vehicle&&It(dr[B.vehicle]+" destroyed \xB7 See map for return time"),B.k==="pulse"&&B.i===Se&&It(ro[B.type]+" triggered")}}oi&&(oi.gain.value=o&&lo&&!Sn?.1:0,o&&(aa.frequency.value=(t.air?47+Math.sin(e*.047)*9:t.tank?39:59)+Math.abs(o.speed)*2)),Wi=Math.max(0,Wi-n),Q("marker").style.opacity=Math.min(1,Wi*16),Q("marker").style.scale=Wi?String(1+Math.max(0,Wi-.16)*1.42):"1",oo=Math.max(0,oo-n),oa=Math.max(0,oa-n),Q("damage").style.opacity=Math.min(1,oo*6),Q("damage").style.transform="translateY("+Math.round(oo*30-18)+"px)",Q("bearing").style.opacity=Math.min(1,oa*4),Q("blood").style.opacity=t.hit*2.8+(t.hp<30?.25:0);let _=t.aim&&r===1&&!t.dead&&!t.knife;if(Q("scopeMask").hidden=!_,Q("glassLabel").textContent=(t.longZoom&&t.superScope?"POLAR 16\xD7":"LYNX 6\xD7")+(t.thermal||t.ir?"  /  THERMAL":"  /  OPTICAL"),Q("power").hidden=!_||!t.superScope||l,Q("power").textContent=(Fe.touch?"":"O  ")+(t.longZoom?"Zoom 6\xD7":"Zoom 16\xD7"),Q("blade").hidden=!!t.dead||t.mounted||!!t.climb||t.ride>=0||O.time<0||_,Q("blade").textContent=(Fe.touch?"":"9  ")+(t.knife?"Rifle":"Knife"),Q("blade").classList.toggle("live",t.knife),Q("us").textContent=Vr(O,Se),Q("them").textContent=Vr(O,Se+1),Cn){let B=te(Bn,t)<=Bn.r,K=Math.atan2(-t.x,t.z)-t.yaw,fe=["\u2191","\u2197","\u2192","\u2198","\u2193","\u2199","\u2190","\u2196"][(Math.round(K*4/Math.PI)%8+8)%8];Q("objective").textContent="A  \xB7  "+(O.control===3?"Contested":O.control?O.control===1<<Se%2?"Holding":"Enemy holding":"Neutral")+(B?t.ride>=0?" \xB7 Exit vehicle":"":"  "+fe+" "+Math.round(te(Bn,t))+" m"),Q("objective").classList.toggle("hostile",!!(O.control&1<<(Se+1)%2))}if(Q("count").textContent=O.win>=0?"":O.time<0?Math.ceil(-O.time):t.dead?"DEPLOY IN "+Math.ceil(t.dead):"",Q("hp").textContent=Math.ceil(t.hp)+" HP",Q("line").firstElementChild.style.width=100*t.hp/Nr+"%",Q("posture").hidden=t.mounted||!Fe.touch||t.ride>=0||!!t.dead||!!t.climb||O.time<0,(t.ride>=0||t.climb||t.mounted)&&(Fe.tilt=0,Fe.prone=!1),(t.climb||t.mounted)&&(Fe.low=!1),Fe.touch)for(let[B,K]of[["leftPeek",Fe.lean<0],["rightPeek",Fe.lean>0],["prone",!!Fe.prone]])Q(B).setAttribute("aria-pressed",String(K));let b=$n(O,t),m=O.squad.find(B=>!B.slot&&B.patient===Se);Q("condition").textContent=[t.knife?"Covert \xB7 Rear strike":t.superScope&&r===1?"Polar 16\xD7":"",m&&t.hp<Nr?m.healing?"Medic healing +14/s":"Medic "+Math.round(te(m,t))+" m":"",b?"Floor "+(Math.round(t.y/4)+1)+" / "+b.levels:"",O.time<0?"Descending \xB7 "+Math.ceil(10*-O.time)+" m":"",t.blend>=1?"Snow camo active":t.blend?"Snow camo "+Math.floor(t.blend*100)+"%":"",t.leap?"Jump":t.roof>=0?O.roofs[t.roof].crane?"Crane platform":O.roofs[t.roof].tower?"Sniper tower":"Rooftop":"",t.camo?"Camo":"",t.freeze?"Frozen":"",t.armour?"Armour":"",t.rush?"Rush":"",t.prone?"Prone":t.low?"Crouched":"",t.shield?"Shield":"",t.scan?"Tracked":"",t.slow?"Slowed":"",t.ir?"IR \xB7 10s trail":""].filter(Boolean).join("  /  ");let y=O.vehicles.find(B=>B.respawn&&Math.hypot(B.ox-t.x,B.oz-t.z)<10);Q("ride").textContent=o?dr[o.type]+" \xB7 "+Math.ceil(o.hp)+"/"+o.max+" HP \xB7 "+Math.round(Math.abs(o.speed)*3.6)+" km/h \xB7 "+Math.round((o.yaw*180/Math.PI%360+360)%360)+"\xB0"+(t.air?" \xB7 "+Math.round(t.y-it(t.x,t.z,O.map))+" m":""):y?dr[y.type]+" returns in "+Math.ceil(y.respawn)+"s":"",Q("optic").hidden=!t.tank||Fe.third&&!Fe.zoom,t.tank&&(Q("sightMode").textContent="BOREAL 90   /   "+(t.aim?"3\xD7":"1\xD7")+"   /   "+String(Math.round((t.yaw*180/Math.PI%360+360)%360)).padStart(3,"0")+"\xB0",Q("breech").textContent=t.reload?"RELOADING":t.cd?"CYCLING":"READY");let S=!t.mounted&&t.ride<0&&!t.dead&&!t.climb&&!t.leap&&O.time>=0,M=S&&ta(O,t,Fe);Q("jump").hidden=!S||!Fe.touch&&!M,Q("jump").textContent=(Fe.touch?"":"Space \xB7 ")+(M?t.roof>=0?"Jump down":"Vault out":"Jump"),ep(O,t,Fe,l);let w=yc(O,t),x=!!(t.ir||_&&t.thermal)&&!t.dead&&!l;Q("world").classList.toggle("thermal",x),Q("hud").classList.toggle("thermal",x);let v=B=>B?" "+Math.ceil(B)+"s":"";Q("skill").hidden=!!t.mounted,Q("skill").disabled=t.air&&!o.flares,Q("skill").classList.toggle("pilot",t.air),Q("hud").classList.toggle("braced",!!t.mounted),Q("skill").classList.toggle("inbound",!!f&&!!o?.flares),Q("skill").textContent=(Fe.touch?"":"B  ")+(t.air?o.flares?"Flares \xD7 1":h?"Flares active":"Flares spent":xc[t.gun]+(t.gun===1?"":v(t.cool))),Q("mount").hidden=!t.cannon||t.ride>=0||t.dead||!!t.climb||O.time<0,Q("mount").textContent=(Fe.touch?"":"Y  ")+(t.mounted?"Pack cannon":"Mount cannon"),Q("infra").textContent=(Fe.touch?"":"I  ")+(_?t.thermal?"Optical":"Thermal":"IR"+v(t.ir||t.irCool)),Q("infra").classList.toggle("live",x),Q("skill").classList.toggle("live",!!(t.rush||t.camo||t.armour||t.climb));let d=Math.ceil((t.blinkAt||0)-O.time);Q("blink").hidden=t.mounted||t.ride>=0||!!t.climb||t.dead||O.time<0,Q("blink").disabled=d>0,Q("blink").textContent=(Fe.touch?"":"J  ")+"Blink"+(d>0?" "+d+"s":""),Q("call").hidden=O.whistle.owner!==Se,Q("call").textContent=Fe.touch?"Whistle":"H  Whistle";let g=O.whistle.owner===-1&&te(t,O.whistle)<46,T=O.yeti;Q("hunt").hidden=!T&&!g,Q("hunt").style.setProperty("--life",T?T.hp/1.2+"%":"0%"),Q("hunt").textContent=T?T.hp?(T.wake?O.caves[1].name:ze(T.owner,Se)?"Your Yeti":T.swing?"Dodge now":"Yeti")+" \xB7 "+T.hp+" HP \xB7 "+Math.round(te(t,T))+" m \xB7 "+Math.ceil(T.life)+"s":"Yeti defeated":g?"\u2605 Secret whistle \xB7 "+Math.round(te(t,O.whistle))+" m":"",Q("run").textContent=t.napalm?"NAPALM READY":t.streak===3?"NAPALM 3 / 4":t.strike?"STRIKE READY":"STREAK "+t.streak%3+" / 3";let E=Math.ceil(O.dropAt[Se]-O.time),A=O.squad.filter(B=>ze(B.i,Se));Q("reinforce").hidden=l||t.dead||!!t.climb||O.time<0||!Number.isFinite(E),Q("reinforce").disabled=!A.length&&E>0,Q("reinforce").textContent=(Fe.touch?"":"U  ")+(A.length?"Orders \xB7 "+A[0].order+" "+A.length:E>0?"Squad "+E+"s":"Reinforce"),Q("napalm").hidden=l||!t.napalm||t.dead,Q("napalm").textContent=(Fe.touch?"":"N  ")+"Napalm";let R=O.players.find(B=>!ze(B.i,Se)&&B.air)||O.vehicles.find(B=>B.patrol&&!ze(B.patrol.i,Se)),D=Uc(O,Se),C=D?.patrol,L=Math.ceil((D?.nextPatrol||0)-O.time),N=Q("patrol");N.hidden=l||!!t.dead||!!t.climb||O.time<0||!D||t.air,N.disabled=!!C||D.driver>=0||!!D.respawn||L>0,N.textContent=C?C.until?C.until<=O.time?"Returning":"Pilot "+Math.ceil(C.until-O.time)+"s":"Pilot inbound":D.driver>=0?"Heli in use":D.respawn?"Heli "+Math.ceil(D.respawn)+"s":L>0?"Pilot "+L+"s":(Fe.touch?"":"0  ")+"Air support",Q("launch").hidden=t.mounted||t.ride>=0||t.dead||!R&&!t.launcher,Q("launch").textContent=(Fe.touch?"":"5  ")+(t.launcher?"Primary":"Launcher"),Q("blizzard").hidden=l||!t.strike||t.dead,Q("blizzard").textContent=(Fe.touch?"":"V  ")+"Blizzard";let U=Math.ceil(O.reloadAt[Se]-O.time),G=Q("artillery");G.hidden=l||t.dead||O.time<0||!!t.climb||!Number.isFinite(U),G.disabled=U>0,G.textContent=(Fe.touch?"":"X  ")+"Artillery"+(U>0?" "+U+"s":"");let H=O.bombs.find(B=>B.i===Se&&B.sticky),re=O.vehicles[H?.mount],ce=l||t.dead||!!t.climb||O.time<0||t.frags==null;Q("frag").hidden=ce||t.ride>=0,Q("frag").disabled=!t.frags||O.time<t.throwAt||!!t.shield||!!t.freeze,Q("frag").textContent=(Fe.touch?"":"6  ")+"Grenade \xD7 "+t.frags,Q("plastic").hidden=ce||t.ride>=0&&!H,Q("plastic").disabled=H?O.time<H.at||!!re&&t.ride===H.mount:!t.charges||O.time<t.throwAt||!!t.shield||!!t.freeze,Q("plastic").classList.toggle("armed",!!H),Q("plastic").textContent=(Fe.touch?"":"7  ")+(H?re&&t.ride===H.mount?"Exit to trigger":O.time<H.at?"Arming\u2026":"Detonate"+(re?" \xB7 "+(re.type==="heli"?"Heli":re.type==="tank"?"Tank":"Sled"):""):"C4 \xD7 "+t.charges);let Ie=O.bombs.find(B=>!ze(B.i,Se)&&(B.sticky?B.mount>=0&&B.mount===t.ride:Math.hypot(te(B,t),B.y-t.y)<7)),ke=to(O,t),le=O.barrages.find(B=>B.i===Se),W="",J=!1,Z=c||b||[...O.halls,...O.huts].find(B=>B.hp&&Math.abs(B.x-t.x)<B.w&&Math.abs(B.z-t.z)<B.d&&!t.air),X=O.fires.find(B=>!ze(B.i,Se)&&Hi(B,t)),oe=O.storms.find(B=>!ze(B.i,Se)&&te(t,B)<qn)||O.storms.find(B=>!ze(B.i,Se));if(l)J=!0,W="Move to escape \xB7 "+Math.max(0,4+oe.timer).toFixed(1)+"s";else if(f||u||h)J=!h,f&&e>=la&&(la=e+290,lt(1480,780,.21,.3)),W=h?"Lock broken \xB7 "+Math.ceil(o.jam-O.time)+"s":(f?"Missile inbound":"Enemy locking on")+" \xB7 "+(o.flares?Fe.touch?"Tap Flares":"B for flares":"Break sight or land");else if(Ie)J=!0,W=Ie.sticky?"Enemy C4 attached \xB7 Exit now":"Grenade \xB7 Move! "+Math.max(0,Ie.at-O.time).toFixed(1)+"s";else if(X&&!En(O,t)&&!t.air)J=!0,W="Napalm \xB7 Move off the line \xB7 "+(X.start>O.time?(X.start-O.time).toFixed(1)+"s":Math.ceil(X.end-O.time)+"s left");else if(Z&&Z.hp<Z.maxHP)J=!0,W="Evacuate \xB7 "+Math.ceil(100*Z.hp/Z.maxHP)+"% structure"+(ke?" \xB7 Artillery":"");else if(ke){J=(!!Z||!En(O,t))&&!t.shield&&!t.air;let B=ke.shots[0].at-O.time;J&&e>=la&&(la=e+460,lt(1260,610,.3,.33),lt(840,410,.32,.17)),W="\u26A0 ARTILLERY \xB7 "+(J?"Move "+Math.ceil(eo-te(t,ke))+" m":"In cover")+" \xB7 "+(B>0?B.toFixed(1)+"s":6-ke.landed+" left")}else oe?(J=te(oe,t)<qn&&!En(O,t),W="Blizzard \xB7 "+(J?"Move "+Math.ceil(qn-te(oe,t))+" m to escape":"Clear")+(oe.timer>0?" \xB7 "+oe.timer.toFixed(1)+"s":"")):t.launcher?W=R?t.reload?"Reloading launcher":t.lock===1?"Locked \xB7 Fire":t.lock?"Hold fire \xB7 "+Math.floor(t.lock*100)+"%":"Aim at heli \xB7 Hold fire":"No airborne target":O.bear&&te(O.bear,t)<19&&O.bear.leave>O.time&&t.ride<0?(J=O.bear.target===Se,W="Polar bear \xB7 "+Math.ceil(te(O.bear,t))+" m \xB7 "+(J&&O.bear.swipe?"Dodge!":"Shoot to scare away")):le?W="Artillery \xB7 "+le.landed+" / 6 impacts":O.storms.length&&(W="Blizzard \xB7 "+(O.storms[0].timer>0?O.storms[0].timer.toFixed(1)+"s":"Impact"));Q("warning").hidden=!W||t.dead,Q("warning").textContent=W,Q("warning").classList.toggle("danger",J);let _e=(w.roof>=0||w.door>=0||!!w.pickup)&&O.time>=0&&!t.dead&&!l,ve=Q("ascend");if(ve.hidden=!_e||t.aim,_e&&(ve.textContent=(w.roof>=0?t.roof>=0?"\u2193  ":"\u2191  ":"")+w.label+(Fe.touch?"":"  \xB7  E")),Q("use").classList.toggle("ready",_e),Q("hint").textContent=_e||t.dead?"":t.climb?w.label:t.reload?"RELOADING":w.label?(Fe.touch?"Use \xB7 ":"E \xB7 ")+w.label:O.time<1&&!t.aim&&!Fe.touch?"K view \xB7 L prone \xB7 E use \xB7 P manual":"",Q("ammo").textContent=t.knife?"Knife  /  Covert":s.name+"  /  "+t.clips[r]+" \xB7 "+s.cap,Q("order").hidden=t.tank||t.mounted||t.air,Q("order").textContent=(Fe.touch?"":"Q  ")+ro[t.trap]+" \xD7 "+t.kit,Q("deviceHint").textContent=t.air?o.flares?"COUNTERMEASURES \xB7 1":"COUNTERMEASURES \xB7 0":t.mounted?t.cd>.35?"BRACING\u2026":"MOUNTED \xB7 PACK TO MOVE":t.tank?"BOREAL 90 \xB7 MAIN GUN":["58 DMG + SLOW \xB7 3.6 M","REVEAL \xB7 9 M / 9 S","FREEZE \xB7 3 S","FALSE RADAR PING","RIG CLOSED DOOR"][t.trap],yt&&vu(xn,yt,e),Fe.touch){for(let[B,K]of[["scope",t.aim],["dash",Fe.dash],["duck",t.low]])Q(B).setAttribute("aria-pressed",String(K));Q("use").textContent=o?"Exit":w.pickup?"Take":w.door>=0?"Door":_e?t.roof>=0?"Down":"Climb":a?"Ride":"Use"}!l&&e-yu>80&&(u_(t,i),yu=e)}function Em(n){if(requestAnimationFrame(Em),!Rn)return;let e=Ge((n-wc)/1e3,0,.1);if(wc=n,sn&&Sn){oi&&(oi.gain.value=0);return}if(!sn){if(!yt.connected)return;let i=n-_u;if(Se&&i>3e3&&!qi&&O.win<0&&Yi("Waiting for the host\u2026"),!yt.modern&&i>25e3){yt.reset();return}if(!Se&&qi)return}let t=Kn.read();if(Se){if(n>ls&&!yt.busy&&(yt.send({type:"input",round:gi,c:t}),Kn.spend(),ls=n+33),qi)return}else{ca+=e,Ci[0]=t;for(let i=1;i<Ci.length;i++)n-Ac[i]>550&&(Ci[i]={yaw:O.players[i].yaw,pitch:O.players[i].pitch});for(;ca>=1/60&&O.win<0;)if(sn&&(Ci[1]=Ep(O)),Ap(O,1/60,Ci),ca-=1/60,Kn.spend(),yt)for(let i=1;i<Ci.length;i++)for(let r of bm)Ci[i][r]=!1;yt&&!O.ending&&(O.win>=0||n>ls&&!yt.busy)&&(yt.send({type:"state",round:gi,...Sm()})&&(Mu=O.id),ls=n+(Ri.length>2?66:45))}f_(e,n),cs.draw(O,Se,Fe,e),O.win>=0&&(O.ending=(O.ending||0)+e)>1.48&&h_()}requestAnimationFrame(Em);})();
