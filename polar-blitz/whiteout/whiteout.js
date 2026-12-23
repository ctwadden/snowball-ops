(()=>{var va=[0,1,2,3,8,9],_a=[["Optic","Recon","Closer view when aiming",1],["Muzzle","Suppressor","Hide gunfire on radar",2],["Magazine","Extended","50% more rounds",4],["Magazine","Quick","35% faster reload",8],["Muzzle","Brake","Faster follow-up shots",16],["Ammunition","Match","Tighter groups or +8% Lynx damage",32]];function Fc(n){n.classId=n.gun,n.weapons=1<<n.gun,n.parts=0,n.build=Array(10).fill(0)}function Vu(n,e){let t=e.k===10?1:e.k;n.weapons|=1<<t,e.mod&&(n.parts|=_a[e.mod-1][3])}var fs=(n,e,t)=>n.build?.[e]&4?Math.floor(1.5*t.cap):t.cap;function Hu(n,e){return!va.includes(e)||!(n.weapons&1<<e)?!1:(n.special=e>=8,n.special?n.rare=e:n.gun=e,n.cd=Math.max(n.cd,.23),n.knife=n.launcher=!1,n.reload=n.lock=0,!0)}function Wu(n,e){let t=va.filter(r=>n.weapons&1<<r),i=n.special?n.rare:n.gun;return Hu(n,e?e-1:t[(t.indexOf(i)+1)%t.length])}function Xu(n,e){!Number.isInteger(e.gun)||!Number.isInteger(e.bits)||e.bits<0||e.bits>63||e.bits&~n.parts||(e.bits&12)===12||(e.bits&18)===18||e.life!==n.life||!Hu(n,e.gun)||(n.build[e.gun]=e.bits)}function Yu(n,e,t){let i=[];for(let r of[1,-1])for(let[s,o,a]of[[34,69,3],[-50,180,2]]){let m=function(M,x,y,S,A,T,p,_=!1){let f={hall:h,x:l+M,z:c+x,w:y/2,d:S/2,h:T,base:A,k:p};d.parts.push(f),(_?n:e).push(f)},v=function(M,x){t.push({hall:h,x:l,z:c+M,w:2,d:.25,base:x,h:x+3,j:M<0?-1:1,k:"door",open:!1}),m(0,M,4,.4,x+3,x+4,"lintel")},l=s*r,c=o*r,h=i.length,d={id:h,x:l,z:c,levels:a,parts:[]};i.push(d);let u=n.findIndex(M=>M.x===l&&M.z===c);if(u<0)throw Error("Missing lodge");n.splice(u,1);for(let M=0;M<a;M++){let x=4*M;if(M){let y=M===1?1:-1;m(-y*1.7,0,8.6,12,x-.25,x,"deck");for(let S of[-1,1])m(y*4.3,S*4.5,3.4,3,x-.25,x,"deck");v(0,x);for(let S of[-1,1])m(S*2.27,0,.54,.4,x,x+4,"wall")}for(let y of[-1,1]){M?(m(0,y*5.8,4,.4,x,x+1,"sill"),m(0,y*5.8,4,.4,x+2.5,x+4,"lintel")):v(y*5.8,x);for(let S of[-1,1]){m(S*4,y*5.8,4,.4,x,x+1,"sill",!M),m(S*4,y*5.8,4,.4,x+2.5,x+4,"lintel");for(let A of[2.22,5.66])m(S*A,y*5.8,A<3?.44:.68,.4,x+1,x+2.5,"post")}m(y*5.8,0,.4,11.2,x,x+4,"wall",!M)}if(M<a-1){let y=M?-1:1;m(y*2.6,0,.2,6,x,x+5,"divider",!M);for(let S=0;S<20;S++)m(y*4.15,y*(2.85-.3*S),2.9,.3,x,x+(S+1)*.2,"tread")}}m(0,0,12.35,12.35,a*4-.24,a*4,"roof")}return i}function jn(n,e){return n.halls?.find(t=>t.hp&&Math.abs(e.x-t.x)<6&&Math.abs(e.z-t.z)<6&&e.y<t.levels*4)}function Hm(n,e,t,i){for(let r of n.halls){if(!r.hp)continue;let s=e-r.x,o=t-r.z;if(Math.abs(s)>=6||Math.abs(o)>=6)continue;let a=Math.round(i/4),l=a*4;if(Math.abs(s)>2.1&&Math.abs(o)<3.38){let c=s>0?0:1,h=s>0?1:-1;if(c<r.levels-1&&(a===c||a===c+1)){if(Math.abs(s)<3.13)return null;l=c*4+4*Math.min(1,Math.max(0,.5-o*h/6))}}return Math.abs(l-i)>.55?null:l}}function ds(n,e,t,i,r,s,o){let a=Hm(n,t,i,e.y);a===null||s(n,t,i,r,!1,a??0)||(e.x=t,e.z=i,e.y=a??o(t,i,n.map))}function qu(n,e,t,i,r,s){let o=[],a=[],l=[[31,177],[-20,70],[-58,63],[[19,26],[9,30],[12,29]][n]];s&&l.push([99,78],[-99,35]);for(let[c,[h,d]]of l.entries())for(let u of[1,-1]){let T=function(p,_,f,g,b,E,w="wall"){let R={x:v+p,z:M+_,w:f/2,d:g/2,h:E,base:b,k:w,hut:S};(w==="roof"?t:e).push(R),A.parts.push(R)},m=e.findIndex(p=>p.x===u*h&&p.z===u*d&&["radar","lab","shed","lodge"].includes(p.k));if(m<0)throw Error("Missing armory site");let{x:v,z:M,w:x,d:y}=e.splice(m,1)[0],S=o.length,A={id:S,x:v,z:M,w:x,d:y,j:u,hp:200,parts:[]};o.push(A);for(let p of[-1,1]){let _=p*(y-.22),f=p*(x-.22);i.push({x:v,z:M+_,w:2,d:.25,h:3,base:0,k:"door",hut:S,open:!1,j:p}),T(0,_,4,.44,3,4.15,"lintel");for(let g of[-1,1]){let b=x-2,E=g*(2+b/2);T(E,_,b,.44,0,1.07,"sill"),T(E,_,b,.44,2.44,4.15,"lintel");for(let w of[-1,1])T(E+w*(b/2-.31),_,.62,.44,1.07,2.44,"lintel");T(f,g*(y+2)/2,.44,y-2,0,4.15)}T(f,0,.44,4,0,1.07,"sill"),T(f,0,.44,4,2.44,4.15,"lintel")}T(0,0,2*x+.4,2*y+.4,4.15,4.56,"roof"),T(-u*2.25,-u*1.3,.38,3.35,0,2.62,"partition"),r.push({x:v-3*u,z:M-2*u,y:0,cool:0,hut:S}),a.push({x:v+3*u,z:M-u,y:0,k:c%2?9:8,at:0})}for(let c of[1,-1])a.push({x:-4*c,z:182*c,y:0,k:7,at:0}),a.push({x:-29*c,z:45*c,y:0,k:7,at:0});if(s){for(let c of[1,-1])for(let[h,d,u]of[[5,180,1],[-20,181,2],[8,165,3],[-34,164,0],[96,171,0],[-99,156,1],[99,58,2],[-101,71,3],[95,22,1],[-95,16,0]])a.push({x:h*c,z:d*c,k:u,y:0,at:0});a.forEach((c,h)=>{c.k!==7&&(c.mod=1+(h>>1)%6)})}return{huts:o,loot:a}}function Zu(n,e){if(!(e.ride>=0||e.climb||e.dead||e.roof>=0))return n.loot.find(t=>t.at<=n.time&&(t.k!==10||!e.superScope&&n.halls[t.hall].hp)&&(t.k!==7||!e.cannon)&&Math.abs(e.y-t.y)<1.2&&te(e,t)<2.4&&Mt(n,e,t,e.y+1.25,t.y+1.25))}function zc(n,e){return n.huts.find(t=>t.hp&&Math.abs(e.x-t.x)<t.w&&Math.abs(e.z-t.z)<t.d&&e.y<4)}function Ju(n,e,t,i,r){if(t.at=n.time+(t.k===7?45:30),e.knife=!1,n.frontier&&t.k!==7&&Vu(e,t),t.k===10){t.at=n.time+60,e.superScope=!0,e.gun=1,e.special=e.launcher=!1,e.lock=e.reload=0,e.cd=.25,e.longZoom=!0,i(n,"message",e.i,{text:"Polar 16\xD7 fitted \xB7 Aim then tap Thermal or Zoom"});return}t.k===7?e.cannon=!0:t.k<4?(e.gun=t.k,e.special=!1):(e.rare=t.k,e.special=!0),e.launcher=!1,e.lock=0,e.reload=0,e.cd=.26,e.clips[t.k]=r[t.k].cap,i(n,"message",e.i,{text:t.k===7?"Cannon packed \xB7 Mount on snow or a roof":r[t.k].name+(n.frontier?" + part \xB7 P \u2192 Pack":" \xB7 Added to weapon cycle")})}function Ku(n,e,t){if(!e.cannon||e.ride>=0||e.dead||e.climb)return;let i=r=>t(n,"message",e.i,{text:r});if(!e.mounted&&e.freeze)return i("Frozen \xB7 Wait to mount");e.knife=!1,e.mounted=!e.mounted,e.cd=e.mounted?.83:.37,e.reload=0,e.aim=!1,e.launcher=!1,e.lock=0,e.lean=0,e.camo=e.blend=e.shield=0,e.prone=e.low=!1,i(e.mounted?"Cannon braced \xB7 Pack to move":"Cannon packed")}function ps(n,e,t,i,r,s){for(let o of[...n.huts,...n.halls]){if(!o.hp)continue;let a=Math.max(0,Math.abs(e.x-o.x)-o.w),l=Math.max(0,Math.abs(e.z-o.z)-o.d),c=Math.max(0,e.y-(o.levels?4*o.levels+.12:4.65),-e.y);if(Math.hypot(a,l,c)>i)continue;let h=Math.max(0,o.hp-t),d=o.levels?"Watch house":"Armory";if(h||n.collapse?.(o,r),n.structure(o.id,h,!!o.levels),h)s(n,"message",r,{text:d+" hit \xB7 "+h+" / "+o.maxHP});else{s(n,"collapse",r,{x:o.x,y:1.6,z:o.z,hut:o.id,house:!!o.levels});for(let u of n.players)!u.off&&!u.dead&&te(u,o)<10&&s(n,"message",u.i,{text:"Roof gone \xB7 Find new cover"})}}}function ju(n){return{houses:n.halls.map(e=>e.hp),sites:n.huts.map(e=>e.hp),stock:n.loot.map(e=>e.at)}}function $u(n,e){e.houses?.forEach((t,i)=>n.structure(i,t,!0)),e.sites?.forEach((t,i)=>n.structure(i,t)),e.stock?.forEach((t,i)=>n.loot[i].at=t)}var ms=88,Yn=200,kc=186,Qu=[-40,-46,-38],Wm=[24,22,26];function Xm(n){let e=[];for(let t of[1,-1])e.push({x:t*Qu[n],z:128*t,d:Wm[n],w:14,j:t,name:["Blue Hollow","Freight Cut","Wolf Hollow"][n]}),e.push({x:73*t,z:[52,55,50][n]*t,d:[17,20,19][n],w:12,j:t,name:["Signal Gap","Salt Grotto","Fox Den"][n]});return e}function On(n,e,t=0){let i=Math.abs(e);if(i<=96||i>=160)return 0;let r=n*Math.sign(e),s=(i-96)*Math.PI/64,o=Math.sin(s),a=t===2?18*Math.sin(s*2):t===1?-10:3,l=(h,d)=>Math.max(0,1-Math.abs(r-a-h)/d);return Math.max(0,Math.min(1,(Math.abs(r-Qu[t])-10)/15))*o*o*((t===2?23:t===1?19:21)*l(45,36)+(t===1?13:11)*l(-64,27)-4*l(0,22)+1.7*Math.sin(.21*r+2*s)*Math.cos(3*s))}var $n=["Kestrel Relay","Drift Terminal","Ghost Pass"],Oc=["Daybreak \u2022 Satellite array and a central transmitter hall","Blue hour \u2022 Freight cranes, stacked containers and loading bays","Overcast \u2022 Timber cabins, rock cuts and a forest road"];function it(n,e,t=0){let i=e*Math.sign(n);return Math.abs(Math.abs(n)-48)<=5.1&&i>=37&&i<=65?Math.min(5,(65-i)*5/18):On(n,e,t)}var Ym={sled:100,heli:320,tank:480},ef={sled:30,heli:45,tank:60},mr={sled:"Snowmobile",heli:"Helicopter",tank:"Tank"};function ba(n,e=!1){let t=e?112:ms,i=[],r=[],s=[],o=[],a=[],l=[],c=[],h=[],d=(p,_,f,g,b,E,w=0)=>i.push({x:p,z:_,w:f/2,d:g/2,h:b,k:E,base:w}),u=(p,_,f,g,b,E)=>{for(let w of[1,-1])d(p*w,_*w,f,g,b,E)},m=(p,_,f=6,g=2.6,b=2.7)=>u(p,_,f,g,b,"freight"),v=(p,_,f=6,g=1,b=1.06)=>u(p,_,f,g,b,"barrier"),M=(p,_,f=11,g=9,b=5.8,E=["lab","shed","lodge"][n])=>u(p,_,f,g,b,E),x=p=>p.forEach(([_,f])=>u(_,f,2,2,10,"pine"));for(let p of[1,-1]){let _=(f,g,...b)=>d(p*f,p*g,...b);for(let[f,g,b]of[["sled",-7,177],["heli",12,176]])s.push({x:p*g,z:p*b,y:0,yaw:p===1?0:Math.PI,type:f,driver:-1,hp:100,respawn:0,speed:0,ox:p*g,oz:p*b}),l.push({x:p*g,z:p*b,type:f});for(let[f,g]of[[-42,175],[43,145],[-49,119],[14,86],[-36,61],[31,25],[72,4],[-20,17]])a.push({x:p*f,z:p*g,cool:0});for(let[f,g]of[[-27,43],[28,89],[-24,172]]){let b=(w,R,...L)=>_(f+w,g+R,...L),E=h.length;o.push({x:f*p,z:g*p,type:"bunker"}),h.push({x:f*p,z:g*p,j:p,h:4.49,lx:(f-8.2)*p,lz:g*p});for(let w of[-4.5,4.5])b(w,-5,5,.7,4,"wall");b(0,-5,4,.7,1.08,"barrier"),b(0,-5,4,.7,4,"lintel",2.3),b(-6.65,0,.7,10,4,"wall"),b(6.65,-3,.7,4,4,"wall"),b(6.65,4,.7,2,4,"wall"),b(-4,5,6,.7,4,"wall"),b(5,5,4,.7,4,"wall"),b(-4,1,2,2,2,"case");for(let[w,R,L,C]of[[1,5,2,.34],[6.65,1,.34,2]])b(w,R,L*2,C*2,4,"lintel",3),c.push({x:(f+w)*p,z:(g+R)*p,w:L,d:C,h:3,base:0,k:"door",roof:E,open:!1});r.push({x:f*p,z:g*p,w:7.25,d:5.3,h:4.4,base:4,k:"roof"});for(let w of[-3.35,3.35])r.push({x:(f+w)*p,z:(g-4.85)*p,w:3.32,d:.25,base:4.4,h:5.42,k:"parapet",roof:E});r.push({x:(f+3.9)*p,z:(g+2)*p,w:1.3,d:1.1,base:4.4,h:6.28,k:"case",roof:E})}o.push({x:48*p,z:39*p,type:"deck"}),_(48,37,10.4,.55,5.96,"rail"),_(44.5,40,2,3,7.1,"case",5),_(51.3,45,2,2,7.1,"case",5);for(let f of[43,53]){_(f,42,.56,10,5.97,"rail");for(let g=0;g<9;g++)_(f,48+g*2,.56,2,5-(g+.5)*5/9+1.1,"rail")}}M(31,177,14,12,7),M(-50,180,11,12,7),M(64,168,10,12,7,n===0?"radar":n===1?"shed":"lodge"),m(1,163,11,3);for(let p of[1,-1])d(0,163*p,24,2.9,5.4,"lintel",2.62);v(-10,166),m(18,159,3,8),m(-55,163,7),m(-12,89,10),v(-45,90,8),v(60,87,10),x([[-38,188],[47,182],[73,188],[-76,168],[-36,154],[55,155],[-65,94],[80,92],[9,103],[-29,115],[25,136],[-72,144],[70,111],[-78,128],[57,137],[-56,132]]);for(let[p,_,f,g,b]of[[-36,107,6,6,5],[31,111,7,8,6],[71,132,7,11,5],[-61,149,7,8,5],[-15,138,5,9,4],[14,122,4,7,4],[48,151,5,5,3],[-45,124,3,3,2.4]])u(p,_,f,g,b,"rock");if(n===2&&x([[-14,116],[34,126],[65,131],[30,145],[42,135],[-62,117],[-27,129],[-16,153],[78,117],[-42,145],[8,142],[26,103],[69,146],[-77,105],[-30,145]]),n===1&&(m(-5,109,9),m(18,144,8),m(6,128,3,9),m(-30,93),u(-64,165,3,4,12,"crane")),n===0&&(M(-59,85,11,10,7,"radar"),m(-12,144,9),v(6,116,7)),M(-20,70,11,10,6),M(34,69,12,10,6),m(1,55,11,3),v(-10,56,6),m(20,50,3,10),m(-43,52,6),M(65,47,11,14,7),M(-58,63,13,9),v(63,31,9),m(-71,48,9),v(32,43,6),m(-12,34,3,7),x([[-37,73],[40,80],[63,71],[-76,69],[78,39],[-56,43],[36,52],[-41,34],[75,15],[-65,28]]),n===0)M(19,26,14,12,8,"radar"),M(-10,18,9,12,5),M(-66,16,12,12,7,"radar"),M(57,7,9,18,5),m(3,34,3,12),m(37,11,5,10),v(-21,7),v(7,16,3,7),m(-34,23,5,3),m(68,22,8),m(78,0,3,12),u(10,0,2,10,6,"wall"),u(4,6,4,2,2,"case"),r.push({x:0,z:0,w:11.3,d:5.6,h:6.4,base:6,k:"roof"}),x([[31,34],[-38,5],[-15,25],[61,20],[-75,10]]);else if(n===1){M(9,30,13,9,7),M(-65,10,12,15,8);for(let p of[[-15,22,11,3,5.4],[-7,14,3,12],[1,21,3,10],[10,14,11,3],[20,5,3,13,5.4],[10,3,3,12],[-32,16,3,13],[36,27,3,11,5.4],[61,21,11,3],[57,10,3,11],[75,27,3,13],[74,8,11,3],[34,4,4,9]])m(...p);for(let p of[[-14,6],[5,8],[-37,28],[28,15],[-53,23]])v(...p);u(40,0,3,4,12,"crane")}else{for(let p of[[12,29],[27,11],[-17,11],[64,11],[-63,33],[-38,17]])M(...p);for(let p of[[-23,24,5,10,4],[5,6,6,7,4.6],[35,32,6,9,6],[59,25,8,7,4],[79,19,7,14,5],[10,17,4,4,3],[-35,7,7,6,4],[-12,24,6,5,4]])u(...p,"rock");x([[0,27],[3,23],[-6,29],[16,5],[33,22],[39,12],[-29,6],[23,35],[68,26],[57,5],[79,7],[-41,24],[-41,15],[-16,3],[-7,16],[28,26],[-56,15],[-71,15],[-70,10]])}for(let p of[1,-1]){let _=-14*p,f=180*p;s.push({x:_,z:f,y:0,yaw:p===1?0:Math.PI,type:"tank",driver:-1,respawn:0,speed:0,ox:_,oz:f}),l.push({x:_,z:f,type:"tank"})}for(let p of s)p.max=Ym[p.type],p.hp=p.max,p.type==="heli"&&(p.flares=1,p.jam=0);for(let p of[1,-1]){let _=(n===2?13:12)*p,f=(n===2?69:70)*p,g=14.5,b=h.length;h.push({x:_,z:f,h:g,j:p,tower:!0,lx:_-8.2*p,lz:f,rx:_+8.2*p}),o.push({x:_,z:f,type:"tower"}),r.push({x:_,z:f,w:7.25,d:5.3,h:g-.09,base:g-.6,k:"roof"});for(let E of[-1,1]){r.push({x:_,z:f+E*4.95,w:7.14,d:.24,h:g+1,base:g-.15,k:"parapet",roof:b});for(let w of[-1,1])d(_+E*6,f+w*4,.74,.74,g-.6,"pylon"),r.push({x:_+E*6.92,z:f+w*3.1,w:.22,d:1.78,h:g+1,base:g-.1,k:"parapet",roof:b})}r.push({x:_+3*p,z:f+1.9*p,w:1.36,d:1,h:g+2.13,base:g-.1,k:"case",roof:b})}for(let{x:p,z:_}of i.filter(f=>f.k==="crane")){let g=h.length;h.push({x:p,z:_,h:14.15,j:1,crane:!0,lx:p,lz:_+4.4,rx:p,rz:_-4.4}),r.push({x:p,z:_,w:3.65,d:3.65,base:14.15-.52,h:14.15-.09,k:"roof"});for(let b of[-1,1]){r.push({x:p+b*3.52,z:_,w:.13,d:3.6,base:14.15-.1,h:14.15+.92,k:"parapet",roof:g});for(let E of[-1,1])r.push({x:p+E*2.35,z:_+b*3.52,w:1.25,d:.13,base:14.15-.1,h:14.15+.92,k:"parapet",roof:g})}}let y=Xm(n);for(let p of y)i=i.filter(_=>Math.abs(_.x-p.x)>p.w+_.w+1||Math.abs(_.z-p.z)>p.d+_.d+5),a=a.filter(_=>Math.abs(_.x-p.x)>p.w+1||Math.abs(_.z-p.z)>p.d+2),a.push({x:p.x+7*p.j,z:p.z,cool:0});e&&(M(99,78,12,10),M(-99,35,12,10),m(97,166,9),m(-96,91,9),m(95,17,8),v(98,54,7),v(-100,152,8),v(-99,66,9),v(98,103,8),x([[96,188],[-92,177],[104,144],[-105,134],[94,121],[-92,115],[106,92],[-105,86],[90,68],[-93,49],[106,27],[-94,9],[104,5]]));let S=Yu(i,r,c),{huts:A,loot:T}=qu(n,i,r,c,a,e);for(let p of A)p.maxHP=p.hp;for(let p of S)Object.assign(p,{w:6,d:6,hp:320,maxHP:320}),p.levels===3&&T.push({x:p.x+4,z:p.z+4,y:8,hall:p.id,k:10,at:0});for(let p of[...S,...A]){let _=!!p.levels,f=_?6:p.w,g=_?6:p.d,b={x:p.x,z:p.z,w:f,d:g,h:_?p.levels*4+.06:4.64,lx:p.x-f-1.25,lz:p.z,building:!0};_?(b.hall=p.id,b.hatch={x:p.x+.92,z:p.z+(p.levels===3?4.35:-4.35)}):b.hut=p.id,h.push(b)}for(let p of i){let _=On(p.x,p.z,n);_&&(p.h+=_,p.base=_-3,p.slope=!0)}for(let p of a)p.y=it(p.x,p.z,n);for(let p of y){let _=(f,g,b,E)=>d(p.x+f*(p.w+g)/2,p.z+b,p.w-g,2*E,7,"cliff",-3);_(-p.j,5.8,0,p.d),_(p.j,9.5,0,5);for(let f of[-1,1])_(p.j,5.8,f*(p.d+5)/2,(p.d-5)/2),d(p.x+f*4.25,p.z+f*p.d*.48,3.1,4,2.75,"spire");for(let f=0;f<8;f++){let g=(f+.5)/4-1;r.push({x:p.x,z:p.z+g*p.d,w:p.w,d:p.d/8,h:9+15*(1-Math.abs(g)),k:"vault",base:6})}}return{map:n,span:t,frontier:e,halls:S,caves:y,walls:i,ceilings:r,vehicles:s,posts:o,med:a,pads:l,doors:c,roofs:h,huts:A,loot:T,solid:i.concat(r,c),structure(p,_,f=!1){let g=(f?S:A)[p],b=f?"hall":"hut";if(!g||g.hp===_)return;let E=!!g.hp!=!!_;if(g.hp=_,!E)return;let w=R=>(R.hut==null||A[R.hut].hp)&&(R.hall==null||S[R.hall].hp);this.walls=i.filter(w),this.ceilings=r.filter(w);for(let R of c)R[b]===p&&(R.broken=!_,R.open=!_);if(this.solid=this.walls.concat(this.ceilings,c),!_)for(let R of[...this.players||[],...this.squad||[],this.yeti])R&&([R.roof,R.climb?.n].some(L=>h[L]?.[b]===p)||f&&!R.air&&Math.abs(R.x-g.x)<6.3&&Math.abs(R.z-g.z)<6.3&&R.y<=4*g.levels+1)&&(R.roof=-1,R.climb=null,R.leap=null,R.mounted=!1,R.y=it(R.x,R.z,n));this.traps&&(this.traps=this.traps.filter(R=>!c[R.door]?.broken)),Ma.delete(this)}}}function zt(n,e,t,i=.45,r=!1,s=0){return s>0&&n.halls?.some(o=>o.hp&&Math.abs(e-o.x)<6+i&&Math.abs(t-o.z)<6+i&&(Math.abs(e-o.x)>5.6-i||Math.abs(t-o.z)>5.6-i||Math.abs(t-o.z)<.2+i&&Math.abs(e-o.x)>2-i&&Math.abs(e-o.x)<2.54+i))||Math.abs(e)>(n.span||ms)-i||Math.abs(t)>Yn-i||!r&&n.doors.some(o=>!o.open&&Math.abs(o.base-s)<2.1&&Math.abs(o.x-e)<o.w+i&&Math.abs(o.z-t)<o.d+i)||n.walls.some(o=>o.k!=="lintel"&&(o.k!=="divider"||o.h>s)&&Math.abs(o.x-e)<o.w+i&&Math.abs(o.z-t)<o.d+i)}var te=(n,e)=>Math.hypot(n.x-e.x,n.z-e.z),Gt=(n,e)=>Math.atan2(e.x-n.x,n.z-e.z),Ge=(n,e,t)=>Math.min(t,Math.max(e,n)),nn=n=>Math.atan2(Math.sin(n),Math.cos(n));function bi(n,e,t,i,r,s,o,a=260,l=0,c=null){let h=null,d=a;for(let u of n.solid){if(u.open)continue;let m=u.x-e,v=u.z-i,M=u.w+l,x=u.d+l;if(Math.abs(m)>Math.abs(r)*d+M||Math.abs(v)>Math.abs(o)*d+x)continue;let y=0,S=d;if(r){let A=(m-M)/r,T=(m+M)/r;y=Math.max(y,Math.min(A,T)),S=Math.min(S,Math.max(A,T))}if(!(y>S)){if(o){let A=(v-x)/o,T=(v+x)/o;y=Math.max(y,Math.min(A,T)),S=Math.min(S,Math.max(A,T))}if(!(y>S)){if(s){let A=(u.base-t)/s,T=(u.h-t)/s;y=Math.max(y,Math.min(A,T)),S=Math.min(S,Math.max(A,T))}else if(t<u.base||t>u.h)continue;y<=S&&(d=y,h=u)}}}if(t+Math.min(0,d*s)<25){for(let u=0;u<d;u+=.75)if(t+u*s<On(e+u*r,i+u*o,n.map)-.001){let m=Math.max(0,u-1),v=u;for(let M=0;M<6;M++){let x=(m+v)*.5;t+s*x<On(e+x*r,i+x*o,n.map)?v=x:m=x}d=v,h=null;break}}if(s<0||t<5)for(let u of[-1,1]){let m=(5-t)/s;m>0&&m<d&&Math.abs(e+r*m-48*u)<5.1&&u*(i+o*m)>=37&&u*(i+o*m)<=47&&(d=m,h=null),m=(5*(65-u*i)-18*t)/(18*s+5*u*o),m>0&&m<d&&Math.abs(e+r*m-48*u)<5.1&&u*(i+o*m)>=47&&u*(i+o*m)<=65&&(d=m,h=null)}if(c&&d<a){let u=e+r*d,m=t+s*d,v=i+o*d;if(h){let M=h,x=Math.abs(Math.abs(u-M.x)-M.w),y=Math.abs(Math.abs(v-M.z)-M.d),A=Math.min(Math.abs(m-M.h),Math.abs(m-M.base))<Math.min(x,y)?"y":x<y?"x":"z";c.face=A==="x"?Math.sign(u-M.x):A==="y"?m>=(M.base+M.h)/2?2:-2:3*Math.sign(v-M.z),c.kind=c.face===2?"snow":M.k}else c.kind="snow",c.face=2}return d}function Mt(n,e,t,i,r,s=0){let o=te(e,t)||.001;return bi(n,e.x,i,e.z,(t.x-e.x)/o,(r-i)/o,(t.z-e.z)/o,o,s)>=o-.01}var Ma=new WeakMap;function gr(n,e,t){let i=x=>{let y=x.x-e.x,S=x.z-e.z;for(let A of n.walls){if(A.k==="lintel")continue;let T=A.w+.45,p=A.d+.45,_=A.x-e.x,f=A.z-e.z;if(!(Math.abs(_)>T+Math.abs(y)||Math.abs(f)>p+Math.abs(S))&&Math.abs(_-y*.5)<=T+Math.abs(y*.5)&&Math.abs(f-S*.5)<=p+Math.abs(S*.5)&&Math.abs(_*S-f*y)<T*Math.abs(S)+p*Math.abs(y))return!1}return!0};if(i(t))return Gt(e,t);let r=n.span||ms,s=2*r+1,o=s*(Yn*2+1),a=x=>x%s-r,l=x=>Math.floor(x/s)-Yn;if(!Ma.has(n)){let x=new Uint8Array(o);x.fill(1);for(let y=0;y<o;y++)(Math.abs(a(y))===r||Math.abs(l(y))===Yn)&&(x[y]=0);for(let y of n.walls)if(y.k!=="lintel")for(let S=Math.ceil(y.z-y.d-.49);S<=y.z+y.d+.49;S++)for(let A=Math.ceil(y.x-y.w-.49);A<=y.x+y.w+.49;A++)x[(S+Yn)*s+A+r]=0;Ma.set(n,{free:x,prev:new Int32Array(o),q:new Int32Array(o)})}let{free:c,prev:h,q:d}=Ma.get(n),u=Math.round(e.x)+r+(Math.round(e.z)+Yn)*s,m=1,v=u,M=1/0;d[0]=u,h.fill(-1),h[u]=u;for(let x=0;x<m;x++){let y=d[x],S=(a(y)-t.x)**2+(l(y)-t.z)**2;if(S<M&&(M=S,v=y,M<1))break;for(let A=0;A<4;A++){let T=y+(A===0?1:A===1?-1:A===2?s:-s);c[T]&&h[T]===-1&&(h[T]=y,d[m++]=T)}}for(;v!==u;){let x={x:a(v),z:l(v)};if(h[v]===u||te(e,x)<24&&i(x))return Gt(e,x);v=h[v]}return Gt(e,t)}var ze=(n,e)=>(n&1)===(e&1),gs=n=>n%2?-1:1,xs=n=>(n%2?"Ember":"Frost")+" "+(1+(n>>1)),Hr=(n,e)=>n.hold?Math.floor(n.clock[e%2]+1e-7):n.players.reduce((t,i)=>t+(ze(e,i.i)?i.score:0),0),Bn={x:0,z:0,r:13};function tf(n,e){if(!n.hold||n.win>=0)return;let t=0;for(let i of n.players)!i.off&&!i.dead&&!i.shield&&!i.climb&&i.ride<0&&i.y<3&&te(i,Bn)<=Bn.r&&(t|=1<<i.i%2);if(n.control=t,t===1||t===2){let i=t-1,r=n.long?90:60;n.clock[i]=Math.min(r,n.clock[i]+e),n.clock[i]>=r-1e-7&&(n.clock[i]=r,n.win=i)}}function Ln(n,e,t=!1,i=!1){let r,s=1/0;for(let o of n.players)if(!ze(e.i,o.i)){let a=te(e,o)+(o.off?5e3:o.dead?3e3:o.shield?2e3:0)+(i&&!o.air?1300:0);t&&(a+=310*Math.abs(nn(Gt(e,o)-e.yaw))),a<s&&(s=a,r=o)}return r}var Bc=(n,e)=>n.vehicles.find(t=>t.type==="heli"&&Math.sign(t.oz)===gs(e));function nf(n,e,t,i){let r=Bc(n,e.i);if(!r||r.driver>=0||r.respawn||r.patrol||r.nextPatrol>n.time){i(n,"message",e.i,{text:"Helicopter unavailable"});return}r.patrol={i:e.i,x:t.x,z:t.z,since:n.time,until:0,next:0,burst:0},r.nextPatrol=n.time+90,i(n,"sortie",e.i,{x:t.x,z:t.z})}function rf(n,e,{damage:t,eye:i,log:r,concealed:s,sheltered:o}){for(let a of n.vehicles){let l=a.patrol;if(!l)continue;if(a.respawn||a.driver>=0){delete a.patrol;continue}let c=l.until&&n.time>=l.until,h=n.time*.45+Math.PI*(l.i%2),d=c?{x:a.ox,z:a.oz}:l.until?{x:Ge(l.x+20*Math.sin(h),4-n.span,n.span-4),z:Ge(l.z+20*Math.cos(h),-196,196)}:l,u=te(a,d);if(c&&u<.6){a.y=Math.max(0,a.y-11*e),a.y||(Object.assign(a,{x:a.ox,z:a.oz,speed:0,yaw:a.oz>0?0:Math.PI}),delete a.patrol,r(n,"message",l.i,{text:"Pilot landed \xB7 Helicopter available"}));continue}if(a.y=Math.min(32,a.y+e*12),a.y<31)continue;!l.until&&u<8&&(l.until=n.time+30,l.next=n.time+.95),a.speed=Math.min(u/e,c||!l.until?39:14);let m=a.speed*e/Math.max(.001,u);a.x+=(d.x-a.x)*m,a.z+=(d.z-a.z)*m;let v=!c&&l.until&&n.players.filter(x=>!x.off&&!x.dead&&!x.shield&&!ze(l.i,x.i)&&te(l,x)<55&&!s(a,x)&&!o(n,x)&&Mt(n,a,x,a.y+1.3,i(x)-.12)).sort((x,y)=>te(l,x)-te(l,y))[0];if(a.yaw+=Ge(nn(Gt(a,v||d)-a.yaw),-e*3,e*3),!v||n.time<l.next)continue;let M=Math.random()<.36;l.burst=(l.burst+1)%3,l.next=n.time+(l.burst?.16:2.1),r(n,"squadFire",l.i,{x:a.x,y:a.y+1.3,z:a.z,X:v.x+(M?0:2),Y:i(v)-.15,Z:v.z+(M?0:1.5)}),M&&t(n,v.i,10,l.i,"Air support",a)}}function sf(n,e,t){let i=t,r=s=>Math.abs(nn(Gt(e,s)-e.yaw))+Math.abs(Math.atan2(s.y+1.4-e.y-1.5,te(e,s))-e.pitch);for(let[s,o]of n.vehicles.entries())o.patrol&&!ze(e.i,o.patrol.i)&&!o.respawn&&(!i.air||r(o)<r(i))&&(i={...o,i:100+s,air:!0,ride:s,flight:o.patrol.since});return i}function Gc(n,e){return!e.knife||e.scan||e.dead||e.ride>=0||!e.silent||n.ir||n.thermal&&n.aim?!1:Math.abs(nn(Gt(n,e)-(n.yaw||0)))>1.48}function of(n,e,t,i,r,s){e.shield=e.camo=e.blend=0,e.seq=t.seq||0,e.cd=.68,e.swing=.39;let o=c=>!ze(e.i,c.i)&&!c.dead&&!c.off&&c.hp>0&&!c.shield&&!(c.ride>=0)&&!c.air&&Math.abs(c.y-e.y)<1.25&&te(e,c)<2.45&&Math.abs(nn(Gt(e,c)-e.yaw))<.84&&Mt(n,e,c,e.y+(e.prone?.4:e.low?.7:1.24),c.y+(c.prone?.4:c.low?.7:1.16)),a=[...n.players,...n.squad].filter(o).sort((c,h)=>te(e,c)-te(e,h))[0],l=a&&Math.abs(nn(Gt(a,e)-a.yaw))>2.19;r(n,"slash",e.i,{rear:!!l,hit:!!a}),a&&(a.slot!=null?s(n,a,l?a.hp:44,r):i(n,a.i,44,e.i,l?"Silent takedown":"Knife",e,!1,l))}function af(n,e,t,i,r,s){let o=a=>Math.abs(a.x-e.x)<e.w+.2&&Math.abs(a.z-e.z)<e.d+.2&&a.y<=(e.levels?4*e.levels:4.6)+.6&&!a.air;for(let a of n.players)!a.dead&&!a.off&&o(a)&&!ze(a.i,t)&&a.ride<0&&i(n,a.i,150,t,"Building collapse",e,!1,!0);for(let a of n.squad)!ze(a.i,t)&&o(a)&&s(n,a,a.hp,r);e.repair=n.time+3.1}function lf(n){for(let e of[...n.huts,...n.halls])!e.repair||n.time<e.repair||[...n.players,...n.squad,...n.vehicles,n.yeti].some(t=>t&&!t.dead&&!t.off&&!t.respawn&&t.y<=(e.levels?4*e.levels:4.6)+1&&Math.abs(t.x-e.x)<e.w+(t.type?3:1)&&Math.abs(t.z-e.z)<e.d+(t.type?3:1))||(n.structure(e.id,e.maxHP,!!e.levels),e.repair=0)}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var zf=0,vh=1,kf=2;var $r=1,Of=2,Js=3,Lr=0,An=1,on=2,Qr=0,Ks=1,ar=2,_h=3,Mh=4,Bf=5;var es=100,Gf=101,Vf=102,Hf=103,Wf=104,Xf=200,Yf=201,qf=202,Zf=203,bh=204,Sh=205,Jf=206,Kf=207,jf=208,$f=209,Qf=210,ed=211,td=212,nd=213,id=214,Ja=0,Ka=1,ja=2,Ns=3,$a=4,Qa=5,el=6,tl=7,Xo=0,rd=1,sd=2,Gi=0,wh=1,Th=2,Ah=3,Eh=4,Ch=5,Rh=6,Ph=7;var Ih=300,ts=301,js=302,wl=303,Tl=304,Sr=1e3,Ni=1001,wr=1002,Sn=1003,od=1004;var Yo=1005;var Tn=1006,Al=1007;var lr=1008;var qn=1009,Lh=1010,Dh=1011,$s=1012,El=1013,Ei=1014,ui=1015,Ci=1016,Cl=1017,Rl=1018,ns=1020,Nh=35902,Uh=35899,Fh=1021,zh=1022,Ri=1023,ir=1026,cr=1027,Qs=1028,Pl=1029,Dr=1030,Il=1031;var Ll=1033,qo=33776,Zo=33777,Jo=33778,Ko=33779,Dl=35840,Nl=35841,Ul=35842,Fl=35843,zl=36196,kl=37492,Ol=37496,Bl=37488,Gl=37489,jo=37490,Vl=37491,Hl=37808,Wl=37809,Xl=37810,Yl=37811,ql=37812,Zl=37813,Jl=37814,Kl=37815,jl=37816,$l=37817,Ql=37818,ec=37819,tc=37820,nc=37821,ic=36492,rc=36494,sc=36495,oc=36283,ac=36284,$o=36285,lc=36286;var To=2300,nl=2301,Ya=2302,hh=2303,uh=2400,fh=2401,dh=2402;var ad=3200;var Qo=0,ld=1,hr="",rn="srgb",Ao="srgb-linear",Eo="linear",Ot="srgb";var qa=7680;var cd=519,hd=512,ud=513,fd=514,kh=515,dd=516,pd=517,Oh=518,Bh=519,md=35044;var Gh="300 es",ci=2e3,Us=2001;function qm(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Zm(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Fs(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function gd(){let n=Fs("canvas");return n.style.display="block",n}var cf={},zs=null;function Vh(...n){let e="THREE."+n.shift();zs?zs("log",e,...n):console.log(e,...n)}function xd(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function at(...n){n=xd(n);let e="THREE."+n.shift();if(zs)zs("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function ct(...n){n=xd(n);let e="THREE."+n.shift();if(zs)zs("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function wo(...n){let e=n.join(" ");e in cf||(cf[e]=!0,at(...n))}function yd(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}var vd={[Ja]:Ja,[ja]:el,[$a]:$a,[Ns]:Qa,[Ka]:Ka,[el]:ja,[tl]:tl,[Qa]:Ns},Ui=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},Dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Vc=Math.PI/180,il=180/Math.PI;function ea(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Dn[n&255]+Dn[n>>8&255]+Dn[n>>16&255]+Dn[n>>24&255]+"-"+Dn[e&255]+Dn[e>>8&255]+"-"+Dn[e>>16&15|64]+Dn[e>>24&255]+"-"+Dn[t&63|128]+Dn[t>>8&255]+"-"+Dn[t>>16&255]+Dn[t>>24&255]+Dn[i&255]+Dn[i>>8&255]+Dn[i>>16&255]+Dn[i>>24&255]).toLowerCase()}function Pt(n,e,t){return Math.max(e,Math.min(t,n))}function Jm(n,e){return(n%e+e)%e}function Hc(n,e,t){return(1-t)*n+t*e}function _d(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Hh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Km(n,e){if(e.constructor===Float32Array)return n;let t=Hh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function jm(n,e){if(e.constructor===Float32Array)return n;let t=Hh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var Zh=class Zh{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Pt(this.x,e.x,t.x),this.y=Pt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Pt(this.x,e,t),this.y=Pt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Pt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Pt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Zh.prototype.isVector2=!0;var vt=Zh,Fi=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let l=i[r+0],c=i[r+1],h=i[r+2],d=i[r+3],u=s[o+0],m=s[o+1],v=s[o+2],M=s[o+3];if(d!==M||l!==u||c!==m||h!==v){let x=l*u+c*m+h*v+d*M;x<0&&(u=-u,m=-m,v=-v,M=-M,x=-x);let y=1-a;if(x<.9995){let S=Math.acos(x),A=Math.sin(S);y=Math.sin(y*S)/A,a=Math.sin(a*S)/A,l=l*y+u*a,c=c*y+m*a,h=h*y+v*a,d=d*y+M*a}else{l=l*y+u*a,c=c*y+m*a,h=h*y+v*a,d=d*y+M*a;let S=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=S,c*=S,h*=S,d*=S}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,r,s,o){let a=i[r],l=i[r+1],c=i[r+2],h=i[r+3],d=s[o],u=s[o+1],m=s[o+2],v=s[o+3];return e[t]=a*v+h*d+l*m-c*u,e[t+1]=l*v+h*u+c*d-a*m,e[t+2]=c*v+h*m+a*u-l*d,e[t+3]=h*v-a*d-l*u-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(r/2),d=a(s/2),u=l(i/2),m=l(r/2),v=l(s/2);switch(o){case"XYZ":this._x=u*h*d+c*m*v,this._y=c*m*d-u*h*v,this._z=c*h*v+u*m*d,this._w=c*h*d-u*m*v;break;case"YXZ":this._x=u*h*d+c*m*v,this._y=c*m*d-u*h*v,this._z=c*h*v-u*m*d,this._w=c*h*d+u*m*v;break;case"ZXY":this._x=u*h*d-c*m*v,this._y=c*m*d+u*h*v,this._z=c*h*v+u*m*d,this._w=c*h*d-u*m*v;break;case"ZYX":this._x=u*h*d-c*m*v,this._y=c*m*d+u*h*v,this._z=c*h*v-u*m*d,this._w=c*h*d+u*m*v;break;case"YZX":this._x=u*h*d+c*m*v,this._y=c*m*d+u*h*v,this._z=c*h*v-u*m*d,this._w=c*h*d-u*m*v;break;case"XZY":this._x=u*h*d-c*m*v,this._y=c*m*d-u*h*v,this._z=c*h*v+u*m*d,this._w=c*h*d+u*m*v;break;default:at("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=i+a+d;if(u>0){let m=.5/Math.sqrt(u+1);this._w=.25/m,this._x=(h-l)*m,this._y=(s-c)*m,this._z=(o-r)*m}else if(i>a&&i>d){let m=2*Math.sqrt(1+i-a-d);this._w=(h-l)/m,this._x=.25*m,this._y=(r+o)/m,this._z=(s+c)/m}else if(a>d){let m=2*Math.sqrt(1+a-i-d);this._w=(s-c)/m,this._x=(r+o)/m,this._y=.25*m,this._z=(l+h)/m}else{let m=2*Math.sqrt(1+d-i-a);this._w=(o-r)/m,this._x=(s+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Pt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+o*a+r*c-s*l,this._y=r*h+o*l+s*a-i*c,this._z=s*h+o*c+i*l-r*a,this._w=o*h-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,r=-r,s=-s,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Jh=class Jh{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(hf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(hf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*i),h=2*(a*t-s*r),d=2*(s*i-o*t);return this.x=t+l*c+o*d-a*h,this.y=i+l*h+a*c-s*d,this.z=r+l*d+s*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Pt(this.x,e.x,t.x),this.y=Pt(this.y,e.y,t.y),this.z=Pt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Pt(this.x,e,t),this.y=Pt(this.y,e,t),this.z=Pt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Pt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Wc.copy(this).projectOnVector(e),this.sub(Wc)}reflect(e){return this.sub(Wc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Pt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Jh.prototype.isVector3=!0;var $=Jh,Wc=new $,hf=new Fi,Kh=class Kh{constructor(e,t,i,r,s,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c)}set(e,t,i,r,s,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=r,h[2]=a,h[3]=t,h[4]=s,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],d=i[7],u=i[2],m=i[5],v=i[8],M=r[0],x=r[3],y=r[6],S=r[1],A=r[4],T=r[7],p=r[2],_=r[5],f=r[8];return s[0]=o*M+a*S+l*p,s[3]=o*x+a*A+l*_,s[6]=o*y+a*T+l*f,s[1]=c*M+h*S+d*p,s[4]=c*x+h*A+d*_,s[7]=c*y+h*T+d*f,s[2]=u*M+m*S+v*p,s[5]=u*x+m*A+v*_,s[8]=u*y+m*T+v*f,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-i*s*h+i*a*l+r*s*c-r*o*l}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],d=h*o-a*c,u=a*l-h*s,m=c*s-o*l,v=t*d+i*u+r*m;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/v;return e[0]=d*M,e[1]=(r*c-h*i)*M,e[2]=(a*i-r*o)*M,e[3]=u*M,e[4]=(h*t-r*l)*M,e[5]=(r*s-a*t)*M,e[6]=m*M,e[7]=(i*l-c*t)*M,e[8]=(o*t-i*s)*M,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return wo("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Xc.makeScale(e,t)),this}rotate(e){return wo("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Xc.makeRotation(-e)),this}translate(e,t){return wo("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Xc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Kh.prototype.isMatrix3=!0;var ut=Kh,Xc=new ut,uf=new ut().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ff=new ut().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function $m(){let n={enabled:!0,workingColorSpace:Ao,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Ot&&(r.r=nr(r.r),r.g=nr(r.g),r.b=nr(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ot&&(r.r=Ds(r.r),r.g=Ds(r.g),r.b=Ds(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===hr?Eo:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ao]:{primaries:e,whitePoint:i,transfer:Eo,toXYZ:uf,fromXYZ:ff,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:rn},outputColorSpaceConfig:{drawingBufferColorSpace:rn}},[rn]:{primaries:e,whitePoint:i,transfer:Ot,toXYZ:uf,fromXYZ:ff,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:rn}}}),n}var Rt=$m();function nr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ds(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var ys,rl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{ys===void 0&&(ys=Fs("canvas")),ys.width=e.width,ys.height=e.height;let r=ys.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=ys}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Fs("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=nr(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(nr(t[i]/255)*255):t[i]=nr(t[i]);return{data:t,width:e.width,height:e.height}}else return at("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Qm=0,ks=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Qm++}),this.uuid=ea(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Yc(r[o].image)):s.push(Yc(r[o]))}else s=Yc(r);i.url=s}return t||(e.images[this.uuid]=i),i}};function Yc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?rl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(at("Texture: Unable to serialize Texture."),{})}var e0=0,qc=new $,Un=class n extends Ui{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Ni,r=Ni,s=Tn,o=lr,a=Ri,l=qn,c=n.DEFAULT_ANISOTROPY,h=hr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:e0++}),this.uuid=ea(),this.name="",this.source=new ks(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new vt(0,0),this.repeat=new vt(1,1),this.center=new vt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ut,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(qc).x}get height(){return this.source.getSize(qc).y}get depth(){return this.source.getSize(qc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){at(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){at(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ih)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Sr:e.x=e.x-Math.floor(e.x);break;case Ni:e.x=e.x<0?0:1;break;case wr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Sr:e.y=e.y-Math.floor(e.y);break;case Ni:e.y=e.y<0?0:1;break;case wr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Un.DEFAULT_IMAGE=null;Un.DEFAULT_MAPPING=Ih;Un.DEFAULT_ANISOTROPY=1;var jh=class jh{constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],m=l[5],v=l[9],M=l[2],x=l[6],y=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-M)<.01&&Math.abs(v-x)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+M)<.1&&Math.abs(v+x)<.1&&Math.abs(c+m+y-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let A=(c+1)/2,T=(m+1)/2,p=(y+1)/2,_=(h+u)/4,f=(d+M)/4,g=(v+x)/4;return A>T&&A>p?A<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(A),r=_/i,s=f/i):T>p?T<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(T),i=_/r,s=g/r):p<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(p),i=f/s,r=g/s),this.set(i,r,s,t),this}let S=Math.sqrt((x-v)*(x-v)+(d-M)*(d-M)+(u-h)*(u-h));return Math.abs(S)<.001&&(S=1),this.x=(x-v)/S,this.y=(d-M)/S,this.z=(u-h)/S,this.w=Math.acos((c+m+y-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Pt(this.x,e.x,t.x),this.y=Pt(this.y,e.y,t.y),this.z=Pt(this.z,e.z,t.z),this.w=Pt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Pt(this.x,e,t),this.y=Pt(this.y,e,t),this.z=Pt(this.z,e,t),this.w=Pt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Pt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};jh.prototype.isVector4=!0;var Jt=jh,sl=class extends Ui{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Tn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Jt(0,0,e,t),this.scissorTest=!1,this.viewport=new Jt(0,0,e,t),this.textures=[];let r=i.count;for(let s=0;s<r;s++)this.textures[s]=new Un({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Tn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new ks(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Gn=class extends sl{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Co=class extends Un{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=Ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ol=class extends Un{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=Ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Sl=class Sl{constructor(e,t,i,r,s,o,a,l,c,h,d,u,m,v,M,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c,h,d,u,m,v,M,x)}set(e,t,i,r,s,o,a,l,c,h,d,u,m,v,M,x){let y=this.elements;return y[0]=e,y[4]=t,y[8]=i,y[12]=r,y[1]=s,y[5]=o,y[9]=a,y[13]=l,y[2]=c,y[6]=h,y[10]=d,y[14]=u,y[3]=m,y[7]=v,y[11]=M,y[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Sl().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,r=1/vs.setFromMatrixColumn(e,0).length(),s=1/vs.setFromMatrixColumn(e,1).length(),o=1/vs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){let u=o*h,m=o*d,v=a*h,M=a*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=m+v*c,t[5]=u-M*c,t[9]=-a*l,t[2]=M-u*c,t[6]=v+m*c,t[10]=o*l}else if(e.order==="YXZ"){let u=l*h,m=l*d,v=c*h,M=c*d;t[0]=u+M*a,t[4]=v*a-m,t[8]=o*c,t[1]=o*d,t[5]=o*h,t[9]=-a,t[2]=m*a-v,t[6]=M+u*a,t[10]=o*l}else if(e.order==="ZXY"){let u=l*h,m=l*d,v=c*h,M=c*d;t[0]=u-M*a,t[4]=-o*d,t[8]=v+m*a,t[1]=m+v*a,t[5]=o*h,t[9]=M-u*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let u=o*h,m=o*d,v=a*h,M=a*d;t[0]=l*h,t[4]=v*c-m,t[8]=u*c+M,t[1]=l*d,t[5]=M*c+u,t[9]=m*c-v,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let u=o*l,m=o*c,v=a*l,M=a*c;t[0]=l*h,t[4]=M-u*d,t[8]=v*d+m,t[1]=d,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=m*d+v,t[10]=u-M*d}else if(e.order==="XZY"){let u=o*l,m=o*c,v=a*l,M=a*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+M,t[5]=o*h,t[9]=m*d-v,t[2]=v*d-m,t[6]=a*h,t[10]=M*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(t0,e,n0)}lookAt(e,t,i){let r=this.elements;return Qn.subVectors(e,t),Qn.lengthSq()===0&&(Qn.z=1),Qn.normalize(),xr.crossVectors(i,Qn),xr.lengthSq()===0&&(Math.abs(i.z)===1?Qn.x+=1e-4:Qn.z+=1e-4,Qn.normalize(),xr.crossVectors(i,Qn)),xr.normalize(),Sa.crossVectors(Qn,xr),r[0]=xr.x,r[4]=Sa.x,r[8]=Qn.x,r[1]=xr.y,r[5]=Sa.y,r[9]=Qn.y,r[2]=xr.z,r[6]=Sa.z,r[10]=Qn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],d=i[5],u=i[9],m=i[13],v=i[2],M=i[6],x=i[10],y=i[14],S=i[3],A=i[7],T=i[11],p=i[15],_=r[0],f=r[4],g=r[8],b=r[12],E=r[1],w=r[5],R=r[9],L=r[13],C=r[2],D=r[6],N=r[10],U=r[14],G=r[3],H=r[7],se=r[11],ce=r[15];return s[0]=o*_+a*E+l*C+c*G,s[4]=o*f+a*w+l*D+c*H,s[8]=o*g+a*R+l*N+c*se,s[12]=o*b+a*L+l*U+c*ce,s[1]=h*_+d*E+u*C+m*G,s[5]=h*f+d*w+u*D+m*H,s[9]=h*g+d*R+u*N+m*se,s[13]=h*b+d*L+u*U+m*ce,s[2]=v*_+M*E+x*C+y*G,s[6]=v*f+M*w+x*D+y*H,s[10]=v*g+M*R+x*N+y*se,s[14]=v*b+M*L+x*U+y*ce,s[3]=S*_+A*E+T*C+p*G,s[7]=S*f+A*w+T*D+p*H,s[11]=S*g+A*R+T*N+p*se,s[15]=S*b+A*L+T*U+p*ce,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],m=e[14],v=e[3],M=e[7],x=e[11],y=e[15],S=l*m-c*u,A=a*m-c*d,T=a*u-l*d,p=o*m-c*h,_=o*u-l*h,f=o*d-a*h;return t*(M*S-x*A+y*T)-i*(v*S-x*p+y*_)+r*(v*A-M*p+y*f)-s*(v*T-M*_+x*f)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-i*(s*h-a*l)+r*(s*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],m=e[11],v=e[12],M=e[13],x=e[14],y=e[15],S=t*a-i*o,A=t*l-r*o,T=t*c-s*o,p=i*l-r*a,_=i*c-s*a,f=r*c-s*l,g=h*M-d*v,b=h*x-u*v,E=h*y-m*v,w=d*x-u*M,R=d*y-m*M,L=u*y-m*x,C=S*L-A*R+T*w+p*E-_*b+f*g;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/C;return e[0]=(a*L-l*R+c*w)*D,e[1]=(r*R-i*L-s*w)*D,e[2]=(M*f-x*_+y*p)*D,e[3]=(u*_-d*f-m*p)*D,e[4]=(l*E-o*L-c*b)*D,e[5]=(t*L-r*E+s*b)*D,e[6]=(x*T-v*f-y*A)*D,e[7]=(h*f-u*T+m*A)*D,e[8]=(o*R-a*E+c*g)*D,e[9]=(i*E-t*R-s*g)*D,e[10]=(v*_-M*T+y*S)*D,e[11]=(d*T-h*_-m*S)*D,e[12]=(a*b-o*w-l*g)*D,e[13]=(t*w-i*b+r*g)*D,e[14]=(M*A-v*p-x*S)*D,e[15]=(h*p-d*A+u*S)*D,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,l=e.z,c=s*o,h=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,h*a+i,h*l-r*o,0,c*l-r*a,h*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,h=o+o,d=a+a,u=s*c,m=s*h,v=s*d,M=o*h,x=o*d,y=a*d,S=l*c,A=l*h,T=l*d,p=i.x,_=i.y,f=i.z;return r[0]=(1-(M+y))*p,r[1]=(m+T)*p,r[2]=(v-A)*p,r[3]=0,r[4]=(m-T)*_,r[5]=(1-(u+y))*_,r[6]=(x+S)*_,r[7]=0,r[8]=(v+A)*f,r[9]=(x-S)*f,r[10]=(1-(u+M))*f,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let o=vs.set(r[0],r[1],r[2]).length(),a=vs.set(r[4],r[5],r[6]).length(),l=vs.set(r[8],r[9],r[10]).length();s<0&&(o=-o),Si.copy(this);let c=1/o,h=1/a,d=1/l;return Si.elements[0]*=c,Si.elements[1]*=c,Si.elements[2]*=c,Si.elements[4]*=h,Si.elements[5]*=h,Si.elements[6]*=h,Si.elements[8]*=d,Si.elements[9]*=d,Si.elements[10]*=d,t.setFromRotationMatrix(Si),i.x=o,i.y=a,i.z=l,this}makePerspective(e,t,i,r,s,o,a=ci,l=!1){let c=this.elements,h=2*s/(t-e),d=2*s/(i-r),u=(t+e)/(t-e),m=(i+r)/(i-r),v,M;if(l)v=s/(o-s),M=o*s/(o-s);else if(a===ci)v=-(o+s)/(o-s),M=-2*o*s/(o-s);else if(a===Us)v=-o/(o-s),M=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=v,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=ci,l=!1){let c=this.elements,h=2/(t-e),d=2/(i-r),u=-(t+e)/(t-e),m=-(i+r)/(i-r),v,M;if(l)v=1/(o-s),M=o/(o-s);else if(a===ci)v=-2/(o-s),M=-(o+s)/(o-s);else if(a===Us)v=-1/(o-s),M=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=v,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Sl.prototype.isMatrix4=!0;var Ht=Sl,vs=new $,Si=new Ht,t0=new $(0,0,0),n0=new $(1,1,1),xr=new $,Sa=new $,Qn=new $,df=new Ht,pf=new Fi,zi=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],h=r[9],d=r[2],u=r[6],m=r[10];switch(t){case"XYZ":this._y=Math.asin(Pt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Pt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(Pt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Pt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,m),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Pt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-Pt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,m),this._y=0);break;default:at("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return df.makeRotationFromQuaternion(e),this.setFromRotationMatrix(df,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return pf.setFromEuler(this),this.setFromQuaternion(pf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};zi.DEFAULT_ORDER="XYZ";var Ro=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},i0=0,mf=new $,_s=new Fi,Ki=new Ht,wa=new $,yo=new $,r0=new $,s0=new Fi,gf=new $(1,0,0),xf=new $(0,1,0),yf=new $(0,0,1),vf={type:"added"},o0={type:"removed"},Ms={type:"childadded",child:null},Zc={type:"childremoved",child:null},en=class n extends Ui{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:i0++}),this.uuid=ea(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new $,t=new zi,i=new Fi,r=new $(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ht},normalMatrix:{value:new ut}}),this.matrix=new Ht,this.matrixWorld=new Ht,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ro,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return _s.setFromAxisAngle(e,t),this.quaternion.multiply(_s),this}rotateOnWorldAxis(e,t){return _s.setFromAxisAngle(e,t),this.quaternion.premultiply(_s),this}rotateX(e){return this.rotateOnAxis(gf,e)}rotateY(e){return this.rotateOnAxis(xf,e)}rotateZ(e){return this.rotateOnAxis(yf,e)}translateOnAxis(e,t){return mf.copy(e).applyQuaternion(this.quaternion),this.position.add(mf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(gf,e)}translateY(e){return this.translateOnAxis(xf,e)}translateZ(e){return this.translateOnAxis(yf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ki.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?wa.copy(e):wa.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),yo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ki.lookAt(yo,wa,this.up):Ki.lookAt(wa,yo,this.up),this.quaternion.setFromRotationMatrix(Ki),r&&(Ki.extractRotation(r.matrixWorld),_s.setFromRotationMatrix(Ki),this.quaternion.premultiply(_s.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ct("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(vf),Ms.child=e,this.dispatchEvent(Ms),Ms.child=null):ct("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(o0),Zc.child=e,this.dispatchEvent(Zc),Zc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ki.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ki.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ki),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(vf),Ms.child=e,this.dispatchEvent(Ms),Ms.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yo,e,r0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yo,s0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),d=o(e.shapes),u=o(e.skeletons),m=o(e.animations),v=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),m.length>0&&(i.animations=m),v.length>0&&(i.nodes=v)}return i.object=r,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};en.DEFAULT_UP=new $(0,1,0);en.DEFAULT_MATRIX_AUTO_UPDATE=!0;en.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var tr=class extends en{constructor(){super(),this.isGroup=!0,this.type="Group"}},a0={type:"move"},Os=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new tr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new tr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new $,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new $),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new tr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new $,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new $,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let M of e.hand.values()){let x=t.getJointPose(M,i),y=this._getHandJoint(c,M);x!==null&&(y.matrix.fromArray(x.transform.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=x.radius),y.visible=x!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),m=.02,v=.005;c.inputState.pinching&&u>m+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=m-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(a0)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new tr;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Md={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},yr={h:0,s:0,l:0},Ta={h:0,s:0,l:0};function Jc(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var rt=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=rn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Rt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=Rt.workingColorSpace){return this.r=e,this.g=t,this.b=i,Rt.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=Rt.workingColorSpace){if(e=Jm(e,1),t=Pt(t,0,1),i=Pt(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=Jc(o,s,e+1/3),this.g=Jc(o,s,e),this.b=Jc(o,s,e-1/3)}return Rt.colorSpaceToWorking(this,r),this}setStyle(e,t=rn){function i(s){s!==void 0&&parseFloat(s)<1&&at("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:at("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);at("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=rn){let i=Md[e.toLowerCase()];return i!==void 0?this.setHex(i,t):at("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=nr(e.r),this.g=nr(e.g),this.b=nr(e.b),this}copyLinearToSRGB(e){return this.r=Ds(e.r),this.g=Ds(e.g),this.b=Ds(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=rn){return Rt.workingToColorSpace(Nn.copy(this),e),Math.round(Pt(Nn.r*255,0,255))*65536+Math.round(Pt(Nn.g*255,0,255))*256+Math.round(Pt(Nn.b*255,0,255))}getHexString(e=rn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Rt.workingColorSpace){Rt.workingToColorSpace(Nn.copy(this),t);let i=Nn.r,r=Nn.g,s=Nn.b,o=Math.max(i,r,s),a=Math.min(i,r,s),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case i:l=(r-s)/d+(r<s?6:0);break;case r:l=(s-i)/d+2;break;case s:l=(i-r)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Rt.workingColorSpace){return Rt.workingToColorSpace(Nn.copy(this),t),e.r=Nn.r,e.g=Nn.g,e.b=Nn.b,e}getStyle(e=rn){Rt.workingToColorSpace(Nn.copy(this),e);let t=Nn.r,i=Nn.g,r=Nn.b;return e!==rn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(yr),this.setHSL(yr.h+e,yr.s+t,yr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(yr),e.getHSL(Ta);let i=Hc(yr.h,Ta.h,t),r=Hc(yr.s,Ta.s,t),s=Hc(yr.l,Ta.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Nn=new rt;rt.NAMES=Md;var Po=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new rt(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Bs=class extends en{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new zi,this.environmentIntensity=1,this.environmentRotation=new zi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},wi=new $,ji=new $,Kc=new $,$i=new $,bs=new $,Ss=new $,_f=new $,jc=new $,$c=new $,Qc=new $,eh=new Jt,th=new Jt,nh=new Jt,br=class n{constructor(e=new $,t=new $,i=new $){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),wi.subVectors(e,t),r.cross(wi);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){wi.subVectors(r,t),ji.subVectors(i,t),Kc.subVectors(e,t);let o=wi.dot(wi),a=wi.dot(ji),l=wi.dot(Kc),c=ji.dot(ji),h=ji.dot(Kc),d=o*c-a*a;if(d===0)return s.set(0,0,0),null;let u=1/d,m=(c*l-a*h)*u,v=(o*h-a*l)*u;return s.set(1-m-v,v,m)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,$i)===null?!1:$i.x>=0&&$i.y>=0&&$i.x+$i.y<=1}static getInterpolation(e,t,i,r,s,o,a,l){return this.getBarycoord(e,t,i,r,$i)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,$i.x),l.addScaledVector(o,$i.y),l.addScaledVector(a,$i.z),l)}static getInterpolatedAttribute(e,t,i,r,s,o){return eh.setScalar(0),th.setScalar(0),nh.setScalar(0),eh.fromBufferAttribute(e,t),th.fromBufferAttribute(e,i),nh.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(eh,s.x),o.addScaledVector(th,s.y),o.addScaledVector(nh,s.z),o}static isFrontFacing(e,t,i,r){return wi.subVectors(i,t),ji.subVectors(e,t),wi.cross(ji).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return wi.subVectors(this.c,this.b),ji.subVectors(this.a,this.b),wi.cross(ji).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,o,a;bs.subVectors(r,i),Ss.subVectors(s,i),jc.subVectors(e,i);let l=bs.dot(jc),c=Ss.dot(jc);if(l<=0&&c<=0)return t.copy(i);$c.subVectors(e,r);let h=bs.dot($c),d=Ss.dot($c);if(h>=0&&d<=h)return t.copy(r);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(i).addScaledVector(bs,o);Qc.subVectors(e,s);let m=bs.dot(Qc),v=Ss.dot(Qc);if(v>=0&&m<=v)return t.copy(s);let M=m*c-l*v;if(M<=0&&c>=0&&v<=0)return a=c/(c-v),t.copy(i).addScaledVector(Ss,a);let x=h*v-m*d;if(x<=0&&d-h>=0&&m-v>=0)return _f.subVectors(s,r),a=(d-h)/(d-h+(m-v)),t.copy(r).addScaledVector(_f,a);let y=1/(x+M+u);return o=M*y,a=u*y,t.copy(i).addScaledVector(bs,o).addScaledVector(Ss,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ki=class{constructor(e=new $(1/0,1/0,1/0),t=new $(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Ti.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Ti.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Ti.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Ti):Ti.fromBufferAttribute(s,o),Ti.applyMatrix4(e.matrixWorld),this.expandByPoint(Ti);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Aa.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Aa.copy(i.boundingBox)),Aa.applyMatrix4(e.matrixWorld),this.union(Aa)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ti),Ti.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(vo),Ea.subVectors(this.max,vo),ws.subVectors(e.a,vo),Ts.subVectors(e.b,vo),As.subVectors(e.c,vo),vr.subVectors(Ts,ws),_r.subVectors(As,Ts),Wr.subVectors(ws,As);let t=[0,-vr.z,vr.y,0,-_r.z,_r.y,0,-Wr.z,Wr.y,vr.z,0,-vr.x,_r.z,0,-_r.x,Wr.z,0,-Wr.x,-vr.y,vr.x,0,-_r.y,_r.x,0,-Wr.y,Wr.x,0];return!ih(t,ws,Ts,As,Ea)||(t=[1,0,0,0,1,0,0,0,1],!ih(t,ws,Ts,As,Ea))?!1:(Ca.crossVectors(vr,_r),t=[Ca.x,Ca.y,Ca.z],ih(t,ws,Ts,As,Ea))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ti).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ti).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Qi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Qi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Qi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Qi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Qi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Qi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Qi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Qi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Qi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Qi=[new $,new $,new $,new $,new $,new $,new $,new $],Ti=new $,Aa=new ki,ws=new $,Ts=new $,As=new $,vr=new $,_r=new $,Wr=new $,vo=new $,Ea=new $,Ca=new $,Xr=new $;function ih(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){Xr.fromArray(n,s);let a=r.x*Math.abs(Xr.x)+r.y*Math.abs(Xr.y)+r.z*Math.abs(Xr.z),l=e.dot(Xr),c=t.dot(Xr),h=i.dot(Xr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var cn=new $,Ra=new vt,l0=0,sn=class extends Ui{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:l0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=md,this.updateRanges=[],this.gpuType=ui,this.version=0,this._normalizationScale=e!==void 0?Hh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ra.fromBufferAttribute(this,t),Ra.applyMatrix3(e),this.setXY(t,Ra.x,Ra.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)cn.fromBufferAttribute(this,t),cn.applyMatrix3(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)cn.fromBufferAttribute(this,t),cn.applyMatrix4(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)cn.fromBufferAttribute(this,t),cn.applyNormalMatrix(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)cn.fromBufferAttribute(this,t),cn.transformDirection(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Km(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):jm(e,this.array)}};var Io=class extends sn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Lo=class extends sn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var xt=class extends sn{constructor(e,t,i){super(new Float32Array(e),t,i)}},c0=new ki,_o=new $,rh=new $,rr=class{constructor(e=new $,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):c0.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;_o.subVectors(e,this.center);let t=_o.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(_o,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(rh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(_o.copy(e.center).add(rh)),this.expandByPoint(_o.copy(e.center).sub(rh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},h0=0,li=new Ht,sh=new en,Es=new $,ei=new ki,Mo=new ki,Mn=new $,Vt=class n extends Ui{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:h0++}),this.uuid=ea(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(qm(e)?Lo:Io)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new ut().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return li.makeRotationFromQuaternion(e),this.applyMatrix4(li),this}rotateX(e){return li.makeRotationX(e),this.applyMatrix4(li),this}rotateY(e){return li.makeRotationY(e),this.applyMatrix4(li),this}rotateZ(e){return li.makeRotationZ(e),this.applyMatrix4(li),this}translate(e,t,i){return li.makeTranslation(e,t,i),this.applyMatrix4(li),this}scale(e,t,i){return li.makeScale(e,t,i),this.applyMatrix4(li),this}lookAt(e){return sh.lookAt(e),sh.updateMatrix(),this.applyMatrix4(sh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Es).negate(),this.translate(Es.x,Es.y,Es.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new xt(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&at("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ki);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ct("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new $(-1/0,-1/0,-1/0),new $(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];ei.setFromBufferAttribute(s),this.morphTargetsRelative?(Mn.addVectors(this.boundingBox.min,ei.min),this.boundingBox.expandByPoint(Mn),Mn.addVectors(this.boundingBox.max,ei.max),this.boundingBox.expandByPoint(Mn)):(this.boundingBox.expandByPoint(ei.min),this.boundingBox.expandByPoint(ei.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ct('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new rr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ct("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new $,1/0);return}if(e){let i=this.boundingSphere.center;if(ei.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];Mo.setFromBufferAttribute(a),this.morphTargetsRelative?(Mn.addVectors(ei.min,Mo.min),ei.expandByPoint(Mn),Mn.addVectors(ei.max,Mo.max),ei.expandByPoint(Mn)):(ei.expandByPoint(Mo.min),ei.expandByPoint(Mo.max))}ei.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)Mn.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Mn));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Mn.fromBufferAttribute(a,c),l&&(Es.fromBufferAttribute(e,c),Mn.add(Es)),r=Math.max(r,i.distanceToSquared(Mn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&ct('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ct("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new sn(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let b=0;b<i.count;b++)a[b]=new $,l[b]=new $;let h=new $,d=new $,u=new $,m=new vt,v=new vt,M=new vt,x=new $,y=new $;function S(b,E,w){c[b]=c[E]=c[w]=1,h.fromBufferAttribute(i,b),d.fromBufferAttribute(i,E),u.fromBufferAttribute(i,w),m.fromBufferAttribute(s,b),v.fromBufferAttribute(s,E),M.fromBufferAttribute(s,w),d.sub(h),u.sub(h),v.sub(m),M.sub(m);let R=1/(v.x*M.y-M.x*v.y);isFinite(R)&&(x.copy(d).multiplyScalar(M.y).addScaledVector(u,-v.y).multiplyScalar(R),y.copy(u).multiplyScalar(v.x).addScaledVector(d,-M.x).multiplyScalar(R),a[b].add(x),a[E].add(x),a[w].add(x),l[b].add(y),l[E].add(y),l[w].add(y))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let b=0,E=A.length;b<E;++b){let w=A[b],R=w.start,L=w.count;for(let C=R,D=R+L;C<D;C+=3)S(e.getX(C+0),e.getX(C+1),e.getX(C+2))}let T=new $,p=new $,_=new $,f=new $;function g(b){_.fromBufferAttribute(r,b),f.copy(_);let E=a[b];T.copy(E),T.sub(_.multiplyScalar(_.dot(E))).normalize(),p.crossVectors(f,E);let R=p.dot(l[b])<0?-1:1;o.setXYZW(b,T.x,T.y,T.z,R)}for(let b=0,E=i.count;b<E;++b)c[b]&&g(b);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new sn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,m=i.count;u<m;u++)i.setXYZ(u,0,0,0);let r=new $,s=new $,o=new $,a=new $,l=new $,c=new $,h=new $,d=new $;if(e)for(let u=0,m=e.count;u<m;u+=3){let v=e.getX(u+0),M=e.getX(u+1),x=e.getX(u+2);r.fromBufferAttribute(t,v),s.fromBufferAttribute(t,M),o.fromBufferAttribute(t,x),h.subVectors(o,s),d.subVectors(r,s),h.cross(d),a.fromBufferAttribute(i,v),l.fromBufferAttribute(i,M),c.fromBufferAttribute(i,x),a.add(h),l.add(h),c.add(h),i.setXYZ(v,a.x,a.y,a.z),i.setXYZ(M,l.x,l.y,l.z),i.setXYZ(x,c.x,c.y,c.z)}else for(let u=0,m=t.count;u<m;u+=3)r.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),h.subVectors(o,s),d.subVectors(r,s),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Mn.fromBufferAttribute(e,t),Mn.normalize(),e.setXYZ(t,Mn.x,Mn.y,Mn.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,d=a.normalized,u=new c.constructor(l.length*h),m=0,v=0;for(let M=0,x=l.length;M<x;M++){a.isInterleavedBufferAttribute?m=l[M]*a.data.stride+a.offset:m=l[M]*h;for(let y=0;y<h;y++)u[v++]=c[m++]}return new sn(u,h,d)}if(this.index===null)return at("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=e(l,i);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let h=0,d=c.length;h<d;h++){let u=c[h],m=e(u,i);l.push(m)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let m=c[d];h.push(m.toJSON(e.data))}h.length>0&&(r[l]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(t))}let s=e.morphAttributes;for(let c in s){let h=[],d=s[c];for(let u=0,m=d.length;u<m;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var oh=new $,u0=new $,f0=new ut,Ai=class{constructor(e=new $(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=oh.subVectors(i,t).cross(u0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let r=e.delta(oh),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(r,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||f0.getNormalMatrix(e),r=this.coplanarPoint(oh).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},d0=0,Oi=class extends Ui{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:d0++}),this.uuid=ea(),this.name="",this.type="Material",this.blending=Ks,this.side=Lr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=bh,this.blendDst=Sh,this.blendEquation=es,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new rt(0,0,0),this.blendAlpha=0,this.depthFunc=Ns,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=cd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=qa,this.stencilZFail=qa,this.stencilZPass=qa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){at(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){at(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new rt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Ai().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new vt().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new vt().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var er=new $,ah=new $,Pa=new $,Ia=new $,Do=class{constructor(e=new $,t=new $(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,er)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=er.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(er.copy(this.origin).addScaledVector(this.direction,t),er.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){ah.copy(e).add(t).multiplyScalar(.5),Pa.copy(t).sub(e).normalize(),Ia.copy(this.origin).sub(ah);let s=e.distanceTo(t)*.5,o=-this.direction.dot(Pa),a=Ia.dot(this.direction),l=-Ia.dot(Pa),c=Ia.lengthSq(),h=Math.abs(1-o*o),d,u,m,v;if(h>0)if(d=o*l-a,u=o*a-l,v=s*h,d>=0)if(u>=-v)if(u<=v){let M=1/h;d*=M,u*=M,m=d*(d+o*u+2*a)+u*(o*d+u+2*l)+c}else u=s,d=Math.max(0,-(o*u+a)),m=-d*d+u*(u+2*l)+c;else u=-s,d=Math.max(0,-(o*u+a)),m=-d*d+u*(u+2*l)+c;else u<=-v?(d=Math.max(0,-(-o*s+a)),u=d>0?-s:Math.min(Math.max(-s,-l),s),m=-d*d+u*(u+2*l)+c):u<=v?(d=0,u=Math.min(Math.max(-s,-l),s),m=u*(u+2*l)+c):(d=Math.max(0,-(o*s+a)),u=d>0?s:Math.min(Math.max(-s,-l),s),m=-d*d+u*(u+2*l)+c);else u=o>0?-s:s,d=Math.max(0,-(o*u+a)),m=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(ah).addScaledVector(Pa,u),m}intersectSphere(e,t){if(e.radius<0)return null;er.subVectors(e.center,this.origin);let i=er.dot(this.direction),r=er.dot(er)-i*i,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,r=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,r=(e.min.x-u.x)*c),h>=0?(s=(e.min.y-u.y)*h,o=(e.max.y-u.y)*h):(s=(e.max.y-u.y)*h,o=(e.min.y-u.y)*h),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),d>=0?(a=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(a=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,er)!==null}intersectTriangle(e,t,i,r,s){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,d=e.x-o.x,u=e.y-o.y,m=e.z-o.z,v=t.x-o.x,M=t.y-o.y,x=t.z-o.z,y=i.x-o.x,S=i.y-o.y,A=i.z-o.z,T=Math.abs(l),p=Math.abs(c),_=Math.abs(h),f,g,b,E,w,R,L,C,D,N,U,G;if(T>=p&&T>=_?(b=l,R=d,D=v,G=y,l>=0?(f=c,g=h,E=u,w=m,L=M,C=x,N=S,U=A):(f=h,g=c,E=m,w=u,L=x,C=M,N=A,U=S)):p>=_?(b=c,R=u,D=M,G=S,c>=0?(f=h,g=l,E=m,w=d,L=x,C=v,N=A,U=y):(f=l,g=h,E=d,w=m,L=v,C=x,N=y,U=A)):(b=h,R=m,D=x,G=A,h>=0?(f=l,g=c,E=d,w=u,L=v,C=M,N=y,U=S):(f=c,g=l,E=u,w=d,L=M,C=v,N=S,U=y)),b===0)return null;let H=f/b,se=g/b,ce=1/b,Ie=E-H*R,ke=w-se*R,le=L-H*D,W=C-se*D,J=N-H*G,Z=U-se*G,X=J*W-Z*le,oe=Ie*Z-ke*J,_e=le*ke-W*Ie;if(r){if(X<0||oe<0||_e<0)return null}else if((X<0||oe<0||_e<0)&&(X>0||oe>0||_e>0))return null;let ve=X+oe+_e;if(ve===0)return null;let B=ce*(X*R+oe*D+_e*G);return(ve>0?B<0:B>0)?null:this.at(B/ve,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},qt=class extends Oi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zi,this.combine=Xo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Mf=new Ht,Yr=new Do,La=new rr,bf=new $,Da=new $,Na=new $,Ua=new $,lh=new $,Fa=new $,Sf=new $,za=new $,Nt=class extends en{constructor(e=new Vt,t=new qt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){Fa.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=a[l],d=s[l];h!==0&&(lh.fromBufferAttribute(d,e),o?Fa.addScaledVector(lh,h):Fa.addScaledVector(lh.sub(t),h))}t.add(Fa)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),La.copy(i.boundingSphere),La.applyMatrix4(s),Yr.copy(e.ray).recast(e.near),!(La.containsPoint(Yr.origin)===!1&&(Yr.intersectSphere(La,bf)===null||Yr.origin.distanceToSquared(bf)>(e.far-e.near)**2))&&(Mf.copy(s).invert(),Yr.copy(e.ray).applyMatrix4(Mf),!(i.boundingBox!==null&&Yr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Yr)))}_computeIntersections(e,t,i){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,d=s.attributes.normal,u=s.groups,m=s.drawRange;if(a!==null)if(Array.isArray(o))for(let v=0,M=u.length;v<M;v++){let x=u[v],y=o[x.materialIndex],S=Math.max(x.start,m.start),A=Math.min(a.count,Math.min(x.start+x.count,m.start+m.count));for(let T=S,p=A;T<p;T+=3){let _=a.getX(T),f=a.getX(T+1),g=a.getX(T+2);r=ka(this,y,e,i,c,h,d,_,f,g),r&&(r.faceIndex=Math.floor(T/3),r.face.materialIndex=x.materialIndex,t.push(r))}}else{let v=Math.max(0,m.start),M=Math.min(a.count,m.start+m.count);for(let x=v,y=M;x<y;x+=3){let S=a.getX(x),A=a.getX(x+1),T=a.getX(x+2);r=ka(this,o,e,i,c,h,d,S,A,T),r&&(r.faceIndex=Math.floor(x/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let v=0,M=u.length;v<M;v++){let x=u[v],y=o[x.materialIndex],S=Math.max(x.start,m.start),A=Math.min(l.count,Math.min(x.start+x.count,m.start+m.count));for(let T=S,p=A;T<p;T+=3){let _=T,f=T+1,g=T+2;r=ka(this,y,e,i,c,h,d,_,f,g),r&&(r.faceIndex=Math.floor(T/3),r.face.materialIndex=x.materialIndex,t.push(r))}}else{let v=Math.max(0,m.start),M=Math.min(l.count,m.start+m.count);for(let x=v,y=M;x<y;x+=3){let S=x,A=x+1,T=x+2;r=ka(this,o,e,i,c,h,d,S,A,T),r&&(r.faceIndex=Math.floor(x/3),t.push(r))}}}};function p0(n,e,t,i,r,s,o,a){let l;if(e.side===An?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===Lr,a),l===null)return null;za.copy(a),za.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(za);return c<t.near||c>t.far?null:{distance:c,point:za.clone(),object:n}}function ka(n,e,t,i,r,s,o,a,l,c){n.getVertexPosition(a,Da),n.getVertexPosition(l,Na),n.getVertexPosition(c,Ua);let h=p0(n,e,t,i,Da,Na,Ua,Sf);if(h){let d=new $;br.getBarycoord(Sf,Da,Na,Ua,d),r&&(h.uv=br.getInterpolatedAttribute(r,a,l,c,d,new vt)),s&&(h.uv1=br.getInterpolatedAttribute(s,a,l,c,d,new vt)),o&&(h.normal=br.getInterpolatedAttribute(o,a,l,c,d,new $),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new $,materialIndex:0};br.getNormal(Da,Na,Ua,u.normal),h.face=u,h.barycoord=d}return h}var Zr=class extends Un{constructor(e=null,t=1,i=1,r,s,o,a,l,c=Sn,h=Sn,d,u){super(null,o,a,l,c,h,r,s,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Gs=class extends sn{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Cs=new Ht,wf=new Ht,Oa=[],Tf=new ki,m0=new Ht,bo=new Nt,So=new rr,sr=class extends Nt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Gs(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,m0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ki),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Cs),Tf.copy(e.boundingBox).applyMatrix4(Cs),this.boundingBox.union(Tf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new rr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Cs),So.copy(e.boundingSphere).applyMatrix4(Cs),this.boundingSphere.union(So)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(bo.geometry=this.geometry,bo.material=this.material,bo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),So.copy(this.boundingSphere),So.applyMatrix4(i),e.ray.intersectsSphere(So)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Cs),wf.multiplyMatrices(i,Cs),bo.matrixWorld=wf,bo.raycast(e,Oa);for(let o=0,a=Oa.length;o<a;o++){let l=Oa[o];l.instanceId=s,l.object=this,t.push(l)}Oa.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Gs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Zr(new Float32Array(r*this.count),r,this.count,Qs,ui));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;return s[l]=a,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},qr=new rr,g0=new vt(.5,.5),Ba=new $,Tr=class{constructor(e=new Ai,t=new Ai,i=new Ai,r=new Ai,s=new Ai,o=new Ai){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ci,i=!1){let r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],h=s[4],d=s[5],u=s[6],m=s[7],v=s[8],M=s[9],x=s[10],y=s[11],S=s[12],A=s[13],T=s[14],p=s[15];if(r[0].setComponents(c-o,m-h,y-v,p-S).normalize(),r[1].setComponents(c+o,m+h,y+v,p+S).normalize(),r[2].setComponents(c+a,m+d,y+M,p+A).normalize(),r[3].setComponents(c-a,m-d,y-M,p-A).normalize(),i)r[4].setComponents(l,u,x,T).normalize(),r[5].setComponents(c-l,m-u,y-x,p-T).normalize();else if(r[4].setComponents(c-l,m-u,y-x,p-T).normalize(),t===ci)r[5].setComponents(c+l,m+u,y+x,p+T).normalize();else if(t===Us)r[5].setComponents(l,u,x,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),qr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),qr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(qr)}intersectsSprite(e){qr.center.set(0,0,0);let t=g0.distanceTo(e.center);return qr.radius=.7071067811865476+t,qr.applyMatrix4(e.matrixWorld),this.intersectsSphere(qr)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(Ba.x=r.normal.x>0?e.max.x:e.min.x,Ba.y=r.normal.y>0?e.max.y:e.min.y,Ba.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ba)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Af=new Ht,al=class n{constructor(){this.coordinateSystem=ci,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){let s=t[r];Af.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new Tr),i[r].setFromProjectionMatrix(Af,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Tr),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new n().copy(this)}};var Ar=class extends Oi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new rt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ef=new Ht,ph=new Do,Ga=new rr,Va=new $,Bi=class extends en{constructor(e=new Vt,t=new Ar){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ga.copy(i.boundingSphere),Ga.applyMatrix4(r),Ga.radius+=s,e.ray.intersectsSphere(Ga)===!1)return;Ef.copy(r).invert(),ph.copy(e.ray).applyMatrix4(Ef);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,d=i.attributes.position;if(c!==null){let u=Math.max(0,o.start),m=Math.min(c.count,o.start+o.count);for(let v=u,M=m;v<M;v++){let x=c.getX(v);Va.fromBufferAttribute(d,x),Cf(Va,x,l,r,e,t,this)}}else{let u=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let v=u,M=m;v<M;v++)Va.fromBufferAttribute(d,v),Cf(Va,v,l,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Cf(n,e,t,i,r,s,o){let a=ph.distanceSqToPoint(n);if(a<t){let l=new $;ph.closestPointToPoint(n,l),l.applyMatrix4(i);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var No=class extends Un{constructor(e=[],t=ts,i,r,s,o,a,l,c,h){super(e,t,i,r,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Er=class extends Un{constructor(e,t,i,r,s,o,a,l,c){super(e,t,i,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var or=class extends Un{constructor(e,t,i=Ei,r,s,o,a=Sn,l=Sn,c,h=ir,d=1){if(h!==ir&&h!==cr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,r,s,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ks(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Uo=class extends or{constructor(e,t=Ei,i=ts,r,s,o=Sn,a=Sn,l,c=ir){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,i,r,s,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Fo=class extends Un{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},hi=class n extends Vt{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],h=[],d=[],u=0,m=0;v("z","y","x",-1,-1,i,t,e,o,s,0),v("z","y","x",1,-1,i,t,-e,o,s,1),v("x","z","y",1,1,e,i,t,r,o,2),v("x","z","y",1,-1,e,i,-t,r,o,3),v("x","y","z",1,-1,e,t,i,r,s,4),v("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new xt(c,3)),this.setAttribute("normal",new xt(h,3)),this.setAttribute("uv",new xt(d,2));function v(M,x,y,S,A,T,p,_,f,g,b){let E=T/f,w=p/g,R=T/2,L=p/2,C=_/2,D=f+1,N=g+1,U=0,G=0,H=new $;for(let se=0;se<N;se++){let ce=se*w-L;for(let Ie=0;Ie<D;Ie++){let ke=Ie*E-R;H[M]=ke*S,H[x]=ce*A,H[y]=C,c.push(H.x,H.y,H.z),H[M]=0,H[x]=0,H[y]=_>0?1:-1,h.push(H.x,H.y,H.z),d.push(Ie/f),d.push(1-se/g),U+=1}}for(let se=0;se<g;se++)for(let ce=0;ce<f;ce++){let Ie=u+ce+D*se,ke=u+ce+D*(se+1),le=u+(ce+1)+D*(se+1),W=u+(ce+1)+D*se;l.push(Ie,ke,W),l.push(ke,le,W),G+=6}a.addGroup(m,G,b),m+=G,u+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Vs=class n extends Vt{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);let s=[],o=[],a=[],l=[],c=new $,h=new vt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){let m=i+d/t*r;c.x=e*Math.cos(m),c.y=e*Math.sin(m),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/e+1)/2,h.y=(o[u+1]/e+1)/2,l.push(h.x,h.y)}for(let d=1;d<=t;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new xt(o,3)),this.setAttribute("normal",new xt(a,3)),this.setAttribute("uv",new xt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Jr=class n extends Vt{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let h=[],d=[],u=[],m=[],v=0,M=[],x=i/2,y=0;S(),o===!1&&(e>0&&A(!0),t>0&&A(!1)),this.setIndex(h),this.setAttribute("position",new xt(d,3)),this.setAttribute("normal",new xt(u,3)),this.setAttribute("uv",new xt(m,2));function S(){let T=new $,p=new $,_=0,f=(t-e)/i;for(let g=0;g<=s;g++){let b=[],E=g/s,w=E*(t-e)+e;for(let R=0;R<=r;R++){let L=R/r,C=L*l+a,D=Math.sin(C),N=Math.cos(C);p.x=w*D,p.y=-E*i+x,p.z=w*N,d.push(p.x,p.y,p.z),T.set(D,f,N).normalize(),u.push(T.x,T.y,T.z),m.push(L,1-E),b.push(v++)}M.push(b)}for(let g=0;g<r;g++)for(let b=0;b<s;b++){let E=M[b][g],w=M[b+1][g],R=M[b+1][g+1],L=M[b][g+1];(e>0||b!==0)&&(h.push(E,w,L),_+=3),(t>0||b!==s-1)&&(h.push(w,R,L),_+=3)}c.addGroup(y,_,0),y+=_}function A(T){let p=v,_=new vt,f=new $,g=0,b=T===!0?e:t,E=T===!0?1:-1;for(let R=1;R<=r;R++)d.push(0,x*E,0),u.push(0,E,0),m.push(.5,.5),v++;let w=v;for(let R=0;R<=r;R++){let C=R/r*l+a,D=Math.cos(C),N=Math.sin(C);f.x=b*N,f.y=x*E,f.z=b*D,d.push(f.x,f.y,f.z),u.push(0,E,0),_.x=D*.5+.5,_.y=N*.5*E+.5,m.push(_.x,_.y),v++}for(let R=0;R<r;R++){let L=p+R,C=w+R;T===!0?h.push(C,C+1,L):h.push(C+1,C,L),g+=3}c.addGroup(y,g,T===!0?1:2),y+=g}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},zo=class n extends Jr{constructor(e=1,t=1,i=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,e,t,i,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ll=class n extends Vt{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};let s=[],o=[];a(r),c(i),h(),this.setAttribute("position",new xt(s,3)),this.setAttribute("normal",new xt(s.slice(),3)),this.setAttribute("uv",new xt(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(S){let A=new $,T=new $,p=new $;for(let _=0;_<t.length;_+=3)m(t[_+0],A),m(t[_+1],T),m(t[_+2],p),l(A,T,p,S)}function l(S,A,T,p){let _=p+1,f=[];for(let g=0;g<=_;g++){f[g]=[];let b=S.clone().lerp(T,g/_),E=A.clone().lerp(T,g/_),w=_-g;for(let R=0;R<=w;R++)R===0&&g===_?f[g][R]=b:f[g][R]=b.clone().lerp(E,R/w)}for(let g=0;g<_;g++)for(let b=0;b<2*(_-g)-1;b++){let E=Math.floor(b/2);b%2===0?(u(f[g][E+1]),u(f[g+1][E]),u(f[g][E])):(u(f[g][E+1]),u(f[g+1][E+1]),u(f[g+1][E]))}}function c(S){let A=new $;for(let T=0;T<s.length;T+=3)A.x=s[T+0],A.y=s[T+1],A.z=s[T+2],A.normalize().multiplyScalar(S),s[T+0]=A.x,s[T+1]=A.y,s[T+2]=A.z}function h(){let S=new $;for(let A=0;A<s.length;A+=3){S.x=s[A+0],S.y=s[A+1],S.z=s[A+2];let T=x(S)/2/Math.PI+.5,p=y(S)/Math.PI+.5;o.push(T,1-p)}v(),d()}function d(){for(let S=0;S<o.length;S+=6){let A=o[S+0],T=o[S+2],p=o[S+4],_=Math.max(A,T,p),f=Math.min(A,T,p);_>.9&&f<.1&&(A<.2&&(o[S+0]+=1),T<.2&&(o[S+2]+=1),p<.2&&(o[S+4]+=1))}}function u(S){s.push(S.x,S.y,S.z)}function m(S,A){let T=S*3;A.x=e[T+0],A.y=e[T+1],A.z=e[T+2]}function v(){let S=new $,A=new $,T=new $,p=new $,_=new vt,f=new vt,g=new vt;for(let b=0,E=0;b<s.length;b+=9,E+=6){S.set(s[b+0],s[b+1],s[b+2]),A.set(s[b+3],s[b+4],s[b+5]),T.set(s[b+6],s[b+7],s[b+8]),_.set(o[E+0],o[E+1]),f.set(o[E+2],o[E+3]),g.set(o[E+4],o[E+5]),p.copy(S).add(A).add(T).divideScalar(3);let w=x(p);M(_,E+0,S,w),M(f,E+2,A,w),M(g,E+4,T,w)}}function M(S,A,T,p){p<0&&S.x===1&&(o[A]=S.x-1),T.x===0&&T.z===0&&(o[A]=p/2/Math.PI+.5)}function x(S){return Math.atan2(S.z,-S.x)}function y(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}};var Cr=class n extends ll{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var Vn=class n extends Vt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(i),l=Math.floor(r),c=a+1,h=l+1,d=e/a,u=t/l,m=[],v=[],M=[],x=[];for(let y=0;y<h;y++){let S=y*u-o;for(let A=0;A<c;A++){let T=A*d-s;v.push(T,-S,0),M.push(0,0,1),x.push(A/a),x.push(1-y/l)}}for(let y=0;y<l;y++)for(let S=0;S<a;S++){let A=S+c*y,T=S+c*(y+1),p=S+1+c*(y+1),_=S+1+c*y;m.push(A,T,_),m.push(T,p,_)}this.setIndex(m),this.setAttribute("position",new xt(v,3)),this.setAttribute("normal",new xt(M,3)),this.setAttribute("uv",new xt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Kr=class n extends Vt{constructor(e=.5,t=1,i=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:o},i=Math.max(3,i),r=Math.max(1,r);let a=[],l=[],c=[],h=[],d=e,u=(t-e)/r,m=new $,v=new vt;for(let M=0;M<=r;M++){for(let x=0;x<=i;x++){let y=s+x/i*o;m.x=d*Math.cos(y),m.y=d*Math.sin(y),l.push(m.x,m.y,m.z),c.push(0,0,1),v.x=(m.x/t+1)/2,v.y=(m.y/t+1)/2,h.push(v.x,v.y)}d+=u}for(let M=0;M<r;M++){let x=M*(i+1);for(let y=0;y<i;y++){let S=y+x,A=S,T=S+i+1,p=S+i+2,_=S+1;a.push(A,T,_),a.push(T,p,_)}}this.setIndex(a),this.setAttribute("position",new xt(l,3)),this.setAttribute("normal",new xt(c,3)),this.setAttribute("uv",new xt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Hs=class n extends Vt{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],d=new $,u=new $,m=[],v=[],M=[],x=[];for(let y=0;y<=i;y++){let S=[],A=y/i,T=o+A*a,p=e*Math.cos(T),_=Math.sqrt(e*e-p*p),f=0;y===0&&o===0?f=.5/t:y===i&&l===Math.PI&&(f=-.5/t);for(let g=0;g<=t;g++){let b=g/t,E=r+b*s;d.x=-_*Math.cos(E),d.y=p,d.z=_*Math.sin(E),v.push(d.x,d.y,d.z),u.copy(d).normalize(),M.push(u.x,u.y,u.z),x.push(b+f,1-A),S.push(c++)}h.push(S)}for(let y=0;y<i;y++)for(let S=0;S<t;S++){let A=h[y][S+1],T=h[y][S],p=h[y+1][S],_=h[y+1][S+1];(y!==0||o>0)&&m.push(A,T,_),(y!==i-1||l<Math.PI)&&m.push(T,p,_)}this.setIndex(m),this.setAttribute("position",new xt(v,3)),this.setAttribute("normal",new xt(M,3)),this.setAttribute("uv",new xt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ws=class n extends Vt{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s,thetaStart:o,thetaLength:a},i=Math.floor(i),r=Math.floor(r);let l=[],c=[],h=[],d=[],u=new $,m=new $,v=new $;for(let M=0;M<=i;M++){let x=o+M/i*a;for(let y=0;y<=r;y++){let S=y/r*s;m.x=(e+t*Math.cos(x))*Math.cos(S),m.y=(e+t*Math.cos(x))*Math.sin(S),m.z=t*Math.sin(x),c.push(m.x,m.y,m.z),u.x=e*Math.cos(S),u.y=e*Math.sin(S),v.subVectors(m,u).normalize(),h.push(v.x,v.y,v.z),d.push(y/r),d.push(M/i)}}for(let M=1;M<=i;M++)for(let x=1;x<=r;x++){let y=(r+1)*M+x-1,S=(r+1)*(M-1)+x-1,A=(r+1)*(M-1)+x,T=(r+1)*M+x;l.push(y,S,T),l.push(S,A,T)}this.setIndex(l),this.setAttribute("position",new xt(c,3)),this.setAttribute("normal",new xt(h,3)),this.setAttribute("uv",new xt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function is(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];if(Rf(r))r.isRenderTargetTexture?(at("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(Rf(r[0])){let s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();e[t][i]=s}else e[t][i]=r.slice();else e[t][i]=r}}return e}function Fn(n){let e={};for(let t=0;t<n.length;t++){let i=is(n[t]);for(let r in i)e[r]=i[r]}return e}function Rf(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function x0(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Wh(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Rt.workingColorSpace}var bd={clone:is,merge:Fn},y0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,v0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,mn=class extends Oi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=y0,this.fragmentShader=v0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=is(e.uniforms),this.uniformsGroups=x0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new rt().setHex(r.value);break;case"v2":this.uniforms[i].value=new vt().fromArray(r.value);break;case"v3":this.uniforms[i].value=new $().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Jt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new ut().fromArray(r.value);break;case"m4":this.uniforms[i].value=new Ht().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},cl=class extends mn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var ko=class extends Oi{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new rt(16777215),this.specular=new rt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qo,this.normalScale=new vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zi,this.combine=Xo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var ti=class extends Oi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qo,this.normalScale=new vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zi,this.combine=Xo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},hl=class extends Oi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ad,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ul=class extends Oi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Rs(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Ha(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Rr=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];e:{t:{let o;n:{i:if(!(e<r)){for(let a=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=t[++i],e<r)break t}o=t.length;break n}if(!(e>=s)){let a=t[1];e<a&&(i=2,s=a);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=t[--i-1],e>=s)break t}o=i,i=0;break n}break e}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=i[s+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},fl=class extends Rr{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:uh,endingEnd:uh}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case fh:s=e,a=2*t-i;break;case dh:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case fh:o=e,l=2*i-t;break;case dh:o=1,l=i+r[1]-r[0];break;default:o=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,m=this._weightNext,v=(i-t)/(r-t),M=v*v,x=M*v,y=-u*x+2*u*M-u*v,S=(1+u)*x+(-1.5-2*u)*M+(-.5+u)*v+1,A=(-1-m)*x+(1.5+m)*M+.5*v,T=m*x-m*M;for(let p=0;p!==a;++p)s[p]=y*o[h+p]+S*o[c+p]+A*o[l+p]+T*o[d+p];return s}},dl=class extends Rr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(i-t)/(r-t),d=1-h;for(let u=0;u!==a;++u)s[u]=o[c+u]*d+o[l+u]*h;return s}},pl=class extends Rr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},ml=class extends Rr{interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,d=this.outTangents;if(!h||!d){let v=(i-t)/(r-t),M=1-v;for(let x=0;x!==a;++x)s[x]=o[c+x]*M+o[l+x]*v;return s}let u=a*2,m=e-1;for(let v=0;v!==a;++v){let M=o[c+v],x=o[l+v],y=m*u+v*2,S=d[y],A=d[y+1],T=e*u+v*2,p=h[T],_=h[T+1],f=M0(i,t,S,p,r);s[v]=Sd(f,M,A,_,x)}return s}};function Sd(n,e,t,i,r){let s=1-n;return s*s*s*e+3*s*s*n*t+3*s*n*n*i+n*n*n*r}function _0(n,e,t,i,r){let s=1-n;return 3*s*s*(t-e)+6*s*n*(i-t)+3*n*n*(r-i)}function M0(n,e,t,i,r){let s=(n-e)/(r-e);for(let o=0;o<8;o++){let a=Sd(s,e,t,i,r)-n;if(Math.abs(a)<1e-10)break;let l=_0(s,e,t,i,r);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-a/l))}return s}var ni=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Rs(t,this.TimeBufferType),this.values=Rs(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Rs(e.times,Array),values:Rs(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r),Ha(e.settings)&&(i.settings={inTangents:Rs(e.settings.inTangents,Array),outTangents:Rs(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new pl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new dl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new fl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ml(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case To:t=this.InterpolantFactoryMethodDiscrete;break;case nl:t=this.InterpolantFactoryMethodLinear;break;case Ya:t=this.InterpolantFactoryMethodSmooth;break;case hh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return at("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return To;case this.InterpolantFactoryMethodLinear:return nl;case this.InterpolantFactoryMethodSmooth:return Ya;case this.InterpolantFactoryMethodBezier:return hh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e;Ha(this.settings)&&(Pf(this.settings.inTangents,e),Pf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e;Ha(this.settings)&&(If(this.settings.inTangents,e),If(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<e;)++s;for(;o!==-1&&i[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ct("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(ct("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){ct("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){ct("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(r!==void 0&&Zm(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){ct("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Ya,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(r)l=!0;else{let d=a*i,u=d-i,m=d+i;for(let v=0;v!==i;++v){let M=t[d+v];if(M!==t[u+v]||M!==t[m+v]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let d=a*i,u=o*i;for(let m=0;m!==i;++m)t[u+m]=t[d+m]}++o}}if(s>0){e[o]=e[s];for(let a=s*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,Ha(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function Pf(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function If(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}ni.prototype.ValueTypeName="";ni.prototype.TimeBufferType=Float32Array;ni.prototype.ValueBufferType=Float32Array;ni.prototype.DefaultInterpolation=nl;var Pr=class extends ni{constructor(e,t,i){super(e,t,i)}};Pr.prototype.ValueTypeName="bool";Pr.prototype.ValueBufferType=Array;Pr.prototype.DefaultInterpolation=To;Pr.prototype.InterpolantFactoryMethodLinear=void 0;Pr.prototype.InterpolantFactoryMethodSmooth=void 0;var gl=class extends ni{constructor(e,t,i,r){super(e,t,i,r)}};gl.prototype.ValueTypeName="color";var xl=class extends ni{constructor(e,t,i,r){super(e,t,i,r)}};xl.prototype.ValueTypeName="number";var yl=class extends Rr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(r-t),c=e*a;for(let h=c+a;c!==h;c+=4)Fi.slerpFlat(s,0,o,c-a,o,c,l);return s}},Oo=class extends ni{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new yl(this.times,this.values,this.getValueSize(),e)}};Oo.prototype.ValueTypeName="quaternion";Oo.prototype.InterpolantFactoryMethodSmooth=void 0;var Ir=class extends ni{constructor(e,t,i){super(e,t,i)}};Ir.prototype.ValueTypeName="string";Ir.prototype.ValueBufferType=Array;Ir.prototype.DefaultInterpolation=To;Ir.prototype.InterpolantFactoryMethodLinear=void 0;Ir.prototype.InterpolantFactoryMethodSmooth=void 0;var vl=class extends ni{constructor(e,t,i,r){super(e,t,i,r)}};vl.prototype.ValueTypeName="vector";var Za={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(Lf(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!Lf(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function Lf(n){try{let e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var _l=class{constructor(e,t,i){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let m=c[d],v=c[d+1];if(m.global&&(m.lastIndex=0),m.test(h))return v}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},wd=new _l,Xs=class{constructor(e){this.manager=e!==void 0?e:wd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Xs.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ps=new WeakMap,Ml=class extends Xs{constructor(e){super(e)}load(e,t,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=Za.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0);else{let d=Ps.get(o);d===void 0&&(d=[],Ps.set(o,d)),d.push({onLoad:t,onError:r})}return o}let a=Fs("img");function l(){h(),t&&t(this);let d=Ps.get(this)||[];for(let u=0;u<d.length;u++){let m=d[u];m.onLoad&&m.onLoad(this)}Ps.delete(this),s.manager.itemEnd(e)}function c(d){h(),r&&r(d),Za.remove(`image:${e}`);let u=Ps.get(this)||[];for(let m=0;m<u.length;m++){let v=u[m];v.onError&&v.onError(d)}Ps.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Za.add(`image:${e}`,a),s.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var Bo=class extends Xs{constructor(e){super(e)}load(e,t,i,r){let s=new Un,o=new Ml(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},i,r),s}},Ys=class extends en{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new rt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},qs=class extends Ys{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.groundColor=new rt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},ch=new Ht,Df=new $,Nf=new $,Go=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new vt(512,512),this.mapType=qn,this.map=null,this.mapPass=null,this.matrix=new Ht,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Tr,this._frameExtents=new vt(1,1),this._viewportCount=1,this._viewports=[new Jt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Df.setFromMatrixPosition(e.matrixWorld),t.position.copy(Df),Nf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Nf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,r){ch.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(ch,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,o=r?r.z/s.x:1,a=r?r.w/s.y:1,l=r?r.x/s.x:0,c=r?r.y/s.y:0;e.coordinateSystem===Us||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(ch)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Wa=new $,Xa=new Fi,Di=new $,Vo=class extends en{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ht,this.projectionMatrix=new Ht,this.projectionMatrixInverse=new Ht,this.coordinateSystem=ci,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Wa,Xa,Di),Di.x===1&&Di.y===1&&Di.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Wa,Xa,Di.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Wa,Xa,Di),Di.x===1&&Di.y===1&&Di.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Wa,Xa,Di.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Mr=new $,Uf=new vt,Ff=new vt,bn=class extends Vo{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=il*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Vc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return il*2*Math.atan(Math.tan(Vc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Mr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Mr.x,Mr.y).multiplyScalar(-e/Mr.z),Mr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Mr.x,Mr.y).multiplyScalar(-e/Mr.z)}getViewSize(e,t){return this.getViewBounds(e,Uf,Ff),t.subVectors(Ff,Uf)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Vc*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var mh=class extends Go{constructor(){super(new bn(90,1,.5,500)),this.isPointLightShadow=!0}},Ho=class extends Ys{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new mh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Wo=class extends Vo{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,o=i+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},gh=class extends Go{constructor(){super(new Wo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},jr=class extends Ys{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.target=new en,this.shadow=new gh}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Is=-90,Ls=1,Zs=class extends en{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new bn(Is,Ls,e,t);r.layers=this.layers,this.add(r);let s=new bn(Is,Ls,e,t);s.layers=this.layers,this.add(s);let o=new bn(Is,Ls,e,t);o.layers=this.layers,this.add(o);let a=new bn(Is,Ls,e,t);a.layers=this.layers,this.add(a);let l=new bn(Is,Ls,e,t);l.layers=this.layers,this.add(l);let c=new bn(Is,Ls,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,l]=t;for(let c of t)this.remove(c);if(e===ci)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Us)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;let M=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let x=!1;e.isWebGLRenderer===!0?x=e.state.buffers.depth.getReversed():x=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=M,e.setRenderTarget(i,5,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,u,m),e.xr.enabled=v,i.texture.needsPMREMUpdate=!0}},bl=class extends bn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Xh="\\[\\]\\.:\\/",b0=new RegExp("["+Xh+"]","g"),Yh="[^"+Xh+"]",S0="[^"+Xh.replace("\\.","")+"]",w0=/((?:WC+[\/:])*)/.source.replace("WC",Yh),T0=/(WCOD+)?/.source.replace("WCOD",S0),A0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Yh),E0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Yh),C0=new RegExp("^"+w0+T0+A0+E0+"$"),R0=["material","materials","bones","map"],xh=class{constructor(e,t,i){let r=i||Yt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Yt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(b0,"")}static parseTrackName(e){let t=C0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);R0.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){at("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){ct("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ct("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ct("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ct("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ct("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){ct("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){ct("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[r];if(o===void 0){let c=t.nodeName;ct("PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){ct("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ct("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Yt.Composite=xh;Yt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Yt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Yt.prototype.GetterByBindingType=[Yt.prototype._getValue_direct,Yt.prototype._getValue_array,Yt.prototype._getValue_arrayElement,Yt.prototype._getValue_toArray];Yt.prototype.SetterByBindingTypeAndVersioning=[[Yt.prototype._setValue_direct,Yt.prototype._setValue_direct_setNeedsUpdate,Yt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Yt.prototype._setValue_array,Yt.prototype._setValue_array_setNeedsUpdate,Yt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Yt.prototype._setValue_arrayElement,Yt.prototype._setValue_arrayElement_setNeedsUpdate,Yt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Yt.prototype._setValue_fromArray,Yt.prototype._setValue_fromArray_setNeedsUpdate,Yt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var k_=new Float32Array(1);var $h=class $h{constructor(e,t,i,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,r){let s=this.elements;return s[0]=e,s[2]=t,s[1]=i,s[3]=r,this}};$h.prototype.isMatrix2=!0;var yh=$h;function qh(n,e,t,i){let r=P0(i);switch(t){case Fh:return n*e;case Qs:return n*e/r.components*r.byteLength;case Pl:return n*e/r.components*r.byteLength;case Dr:return n*e*2/r.components*r.byteLength;case Il:return n*e*2/r.components*r.byteLength;case zh:return n*e*3/r.components*r.byteLength;case Ri:return n*e*4/r.components*r.byteLength;case Ll:return n*e*4/r.components*r.byteLength;case qo:case Zo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Jo:case Ko:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Nl:case Fl:return Math.max(n,16)*Math.max(e,8)/4;case Dl:case Ul:return Math.max(n,8)*Math.max(e,8)/2;case zl:case kl:case Bl:case Gl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ol:case jo:case Vl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Hl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Wl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Xl:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Yl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case ql:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Zl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Jl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Kl:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case jl:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case $l:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Ql:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case ec:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case tc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case nc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case ic:case rc:case sc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case oc:case ac:return Math.ceil(n/4)*Math.ceil(e/4)*8;case $o:case lc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function P0(n){switch(n){case qn:case Lh:return{byteLength:1,components:1};case $s:case Dh:case Ci:return{byteLength:2,components:1};case Cl:case Rl:return{byteLength:2,components:4};case Ei:case El:case ui:return{byteLength:4,components:1};case Nh:case Uh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?at("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Yd(){let n=null,e=!1,t=null,i=null;function r(s,o){i=n.requestAnimationFrame(r),t(s,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function k0(n){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,d=c.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,c,h),a.onUploadCallback();let m;if(c instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)m=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?m=n.HALF_FLOAT:m=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=n.SHORT;else if(c instanceof Uint32Array)m=n.UNSIGNED_INT;else if(c instanceof Int32Array)m=n.INT;else if(c instanceof Int8Array)m=n.BYTE;else if(c instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,l,c){let h=l.array,d=l.updateRanges;if(n.bindBuffer(c,a),d.length===0)n.bufferSubData(c,0,h);else{d.sort((m,v)=>m.start-v.start);let u=0;for(let m=1;m<d.length;m++){let v=d[u],M=d[m];M.start<=v.start+v.count+1?v.count=Math.max(v.count,M.start+M.count-v.start):(++u,d[u]=M)}d.length=u+1;for(let m=0,v=d.length;m<v;m++){let M=d[m];n.bufferSubData(c,M.start*h.BYTES_PER_ELEMENT,h,M.start,M.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var O0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,B0=`#ifdef USE_ALPHAHASH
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
#endif`,G0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,V0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,H0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,W0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,X0=`#ifdef USE_AOMAP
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
#endif`,Y0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,q0=`#ifdef USE_BATCHING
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
#endif`,Z0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,J0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,K0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,j0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,$0=`#ifdef USE_IRIDESCENCE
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
#endif`,Q0=`#ifdef USE_BUMPMAP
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
#endif`,eg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,tg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ng=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ig=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,rg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,sg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,og=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ag=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,lg=`#define PI 3.141592653589793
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
} // validated`,cg=`vec3 transformedNormal = objectNormal;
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
#endif`,hg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ug=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,fg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,dg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,pg="gl_FragColor = linearToOutputTexel( gl_FragColor );",mg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,gg=`#ifdef USE_ENVMAP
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
#endif`,xg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,yg=`#ifdef USE_ENVMAP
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
#endif`,vg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,_g=`#ifdef USE_ENVMAP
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
#endif`,Mg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,bg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Sg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,wg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Tg=`#ifdef USE_GRADIENTMAP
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
}`,Ag=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Eg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Cg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Rg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Pg=`#ifdef USE_ENVMAP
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
#endif`,Ig=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Lg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Dg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ng=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ug=`PhysicalMaterial material;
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
#endif`,Fg=`uniform sampler2D dfgLUT;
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
}`,zg=`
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
#endif`,kg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Og=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Bg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Gg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Vg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Xg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Yg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,qg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Zg=`#if defined( USE_POINTS_UV )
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
#endif`,Jg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Kg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,jg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,$g=`#if defined( USE_MORPHCOLORS )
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
#endif`,Qg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,e1=`#ifdef USE_MORPHTARGETS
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
#endif`,t1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,n1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,i1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,r1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,s1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,o1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,a1=`#ifdef USE_NORMALMAP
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
#endif`,l1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,c1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,h1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,u1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,f1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,d1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,p1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,m1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,g1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,x1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,y1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,v1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,M1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,b1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,S1=`float getShadowMask() {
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
}`,w1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,T1=`#ifdef USE_SKINNING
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
#endif`,A1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,E1=`#ifdef USE_SKINNING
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
#endif`,C1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,R1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,P1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,I1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,L1=`#ifdef USE_TRANSMISSION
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
#endif`,D1=`#ifdef USE_TRANSMISSION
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
#endif`,N1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,U1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,F1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,z1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,k1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,O1=`uniform sampler2D t2D;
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
}`,B1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,G1=`uniform float backgroundBlurriness;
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
}`,V1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,H1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,W1=`#include <common>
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
}`,X1=`#if DEPTH_PACKING == 3200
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
}`,Y1=`#define DISTANCE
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
}`,q1=`#define DISTANCE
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
}`,Z1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,J1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,K1=`uniform float scale;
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
}`,j1=`uniform vec3 diffuse;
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
}`,$1=`#include <common>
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
}`,Q1=`uniform vec3 diffuse;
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
}`,ex=`#define LAMBERT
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
}`,tx=`#define LAMBERT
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
}`,nx=`#define MATCAP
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
}`,ix=`#define MATCAP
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
}`,rx=`#define NORMAL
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
}`,ox=`#define PHONG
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
}`,ax=`#define PHONG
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
}`,lx=`#define STANDARD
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
}`,cx=`#define STANDARD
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
}`,hx=`#define TOON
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
}`,ux=`#define TOON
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
}`,fx=`uniform float size;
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
}`,dx=`uniform vec3 diffuse;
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
}`,px=`#include <common>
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
}`,mx=`uniform vec3 color;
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
}`,gx=`uniform float rotation;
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
}`,xx=`uniform vec3 diffuse;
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
}`,bt={alphahash_fragment:O0,alphahash_pars_fragment:B0,alphamap_fragment:G0,alphamap_pars_fragment:V0,alphatest_fragment:H0,alphatest_pars_fragment:W0,aomap_fragment:X0,aomap_pars_fragment:Y0,batching_pars_vertex:q0,batching_vertex:Z0,begin_vertex:J0,beginnormal_vertex:K0,bsdfs:j0,iridescence_fragment:$0,bumpmap_pars_fragment:Q0,clipping_planes_fragment:eg,clipping_planes_pars_fragment:tg,clipping_planes_pars_vertex:ng,clipping_planes_vertex:ig,color_fragment:rg,color_pars_fragment:sg,color_pars_vertex:og,color_vertex:ag,common:lg,defaultnormal_vertex:cg,displacementmap_pars_vertex:hg,displacementmap_vertex:ug,emissivemap_fragment:fg,emissivemap_pars_fragment:dg,colorspace_fragment:pg,colorspace_pars_fragment:mg,envmap_fragment:gg,envmap_common_pars_fragment:xg,envmap_pars_fragment:yg,envmap_pars_vertex:vg,envmap_physical_pars_fragment:Pg,envmap_vertex:_g,fog_vertex:Mg,fog_pars_vertex:bg,fog_fragment:Sg,fog_pars_fragment:wg,gradientmap_pars_fragment:Tg,lightmap_pars_fragment:Ag,lights_lambert_fragment:Eg,lights_lambert_pars_fragment:Cg,lights_pars_begin:Rg,lights_toon_fragment:Ig,lights_toon_pars_fragment:Lg,lights_phong_fragment:Dg,lights_phong_pars_fragment:Ng,lights_physical_fragment:Ug,lights_physical_pars_fragment:Fg,lights_fragment_begin:zg,lights_fragment_maps:kg,lights_fragment_end:Og,lightprobes_pars_fragment:Bg,logdepthbuf_fragment:Gg,logdepthbuf_pars_fragment:Vg,logdepthbuf_pars_vertex:Hg,logdepthbuf_vertex:Wg,map_fragment:Xg,map_pars_fragment:Yg,map_particle_fragment:qg,map_particle_pars_fragment:Zg,metalnessmap_fragment:Jg,metalnessmap_pars_fragment:Kg,morphinstance_vertex:jg,morphcolor_vertex:$g,morphnormal_vertex:Qg,morphtarget_pars_vertex:e1,morphtarget_vertex:t1,normal_fragment_begin:n1,normal_fragment_maps:i1,normal_pars_fragment:r1,normal_pars_vertex:s1,normal_vertex:o1,normalmap_pars_fragment:a1,clearcoat_normal_fragment_begin:l1,clearcoat_normal_fragment_maps:c1,clearcoat_pars_fragment:h1,iridescence_pars_fragment:u1,opaque_fragment:f1,packing:d1,premultiplied_alpha_fragment:p1,project_vertex:m1,dithering_fragment:g1,dithering_pars_fragment:x1,roughnessmap_fragment:y1,roughnessmap_pars_fragment:v1,shadowmap_pars_fragment:_1,shadowmap_pars_vertex:M1,shadowmap_vertex:b1,shadowmask_pars_fragment:S1,skinbase_vertex:w1,skinning_pars_vertex:T1,skinning_vertex:A1,skinnormal_vertex:E1,specularmap_fragment:C1,specularmap_pars_fragment:R1,tonemapping_fragment:P1,tonemapping_pars_fragment:I1,transmission_fragment:L1,transmission_pars_fragment:D1,uv_pars_fragment:N1,uv_pars_vertex:U1,uv_vertex:F1,worldpos_vertex:z1,background_vert:k1,background_frag:O1,backgroundCube_vert:B1,backgroundCube_frag:G1,cube_vert:V1,cube_frag:H1,depth_vert:W1,depth_frag:X1,distance_vert:Y1,distance_frag:q1,equirect_vert:Z1,equirect_frag:J1,linedashed_vert:K1,linedashed_frag:j1,meshbasic_vert:$1,meshbasic_frag:Q1,meshlambert_vert:ex,meshlambert_frag:tx,meshmatcap_vert:nx,meshmatcap_frag:ix,meshnormal_vert:rx,meshnormal_frag:sx,meshphong_vert:ox,meshphong_frag:ax,meshphysical_vert:lx,meshphysical_frag:cx,meshtoon_vert:hx,meshtoon_frag:ux,points_vert:fx,points_frag:dx,shadow_vert:px,shadow_frag:mx,sprite_vert:gx,sprite_frag:xx},Oe={common:{diffuse:{value:new rt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ut},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ut}},envmap:{envMap:{value:null},envMapRotation:{value:new ut},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ut}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ut}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ut},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ut},normalScale:{value:new vt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ut},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ut}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ut}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ut}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new rt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new rt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0},uvTransform:{value:new ut}},sprite:{diffuse:{value:new rt(16777215)},opacity:{value:1},center:{value:new vt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ut},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0}}},Hi={basic:{uniforms:Fn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.fog]),vertexShader:bt.meshbasic_vert,fragmentShader:bt.meshbasic_frag},lambert:{uniforms:Fn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new rt(0)},envMapIntensity:{value:1}}]),vertexShader:bt.meshlambert_vert,fragmentShader:bt.meshlambert_frag},phong:{uniforms:Fn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new rt(0)},specular:{value:new rt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:bt.meshphong_vert,fragmentShader:bt.meshphong_frag},standard:{uniforms:Fn([Oe.common,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.roughnessmap,Oe.metalnessmap,Oe.fog,Oe.lights,{emissive:{value:new rt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:bt.meshphysical_vert,fragmentShader:bt.meshphysical_frag},toon:{uniforms:Fn([Oe.common,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.gradientmap,Oe.fog,Oe.lights,{emissive:{value:new rt(0)}}]),vertexShader:bt.meshtoon_vert,fragmentShader:bt.meshtoon_frag},matcap:{uniforms:Fn([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,{matcap:{value:null}}]),vertexShader:bt.meshmatcap_vert,fragmentShader:bt.meshmatcap_frag},points:{uniforms:Fn([Oe.points,Oe.fog]),vertexShader:bt.points_vert,fragmentShader:bt.points_frag},dashed:{uniforms:Fn([Oe.common,Oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:bt.linedashed_vert,fragmentShader:bt.linedashed_frag},depth:{uniforms:Fn([Oe.common,Oe.displacementmap]),vertexShader:bt.depth_vert,fragmentShader:bt.depth_frag},normal:{uniforms:Fn([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,{opacity:{value:1}}]),vertexShader:bt.meshnormal_vert,fragmentShader:bt.meshnormal_frag},sprite:{uniforms:Fn([Oe.sprite,Oe.fog]),vertexShader:bt.sprite_vert,fragmentShader:bt.sprite_frag},background:{uniforms:{uvTransform:{value:new ut},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:bt.background_vert,fragmentShader:bt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ut}},vertexShader:bt.backgroundCube_vert,fragmentShader:bt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:bt.cube_vert,fragmentShader:bt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:bt.equirect_vert,fragmentShader:bt.equirect_frag},distance:{uniforms:Fn([Oe.common,Oe.displacementmap,{referencePosition:{value:new $},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:bt.distance_vert,fragmentShader:bt.distance_frag},shadow:{uniforms:Fn([Oe.lights,Oe.fog,{color:{value:new rt(0)},opacity:{value:1}}]),vertexShader:bt.shadow_vert,fragmentShader:bt.shadow_frag}};Hi.physical={uniforms:Fn([Hi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ut},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ut},clearcoatNormalScale:{value:new vt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ut},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ut},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ut},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ut},sheen:{value:0},sheenColor:{value:new rt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ut},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ut},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ut},transmissionSamplerSize:{value:new vt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ut},attenuationDistance:{value:0},attenuationColor:{value:new rt(0)},specularColor:{value:new rt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ut},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ut},anisotropyVector:{value:new vt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ut}}]),vertexShader:bt.meshphysical_vert,fragmentShader:bt.meshphysical_frag};var cc={r:0,b:0,g:0},yx=new Ht,qd=new ut;qd.set(-1,0,0,0,1,0,0,0,1);function vx(n,e,t,i,r,s){let o=new rt(0),a=r===!0?0:1,l,c,h=null,d=0,u=null;function m(S){let A=S.isScene===!0?S.background:null;if(A&&A.isTexture){let T=S.backgroundBlurriness>0;A=e.get(A,T)}return A}function v(S){let A=!1,T=m(S);T===null?x(o,a):T&&T.isColor&&(x(T,1),A=!0);let p=n.xr.getEnvironmentBlendMode();p==="additive"?t.buffers.color.setClear(0,0,0,1,s):p==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||A)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function M(S,A){let T=m(A);T&&T.isCubeTexture?(c===void 0&&(c=new Nt(new hi(1,1,1),new mn({name:"BackgroundCubeMaterial",uniforms:is(Hi.backgroundCube.uniforms),vertexShader:Hi.backgroundCube.vertexShader,fragmentShader:Hi.backgroundCube.fragmentShader,side:An,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(p,_,f){this.matrixWorld.copyPosition(f.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=T,c.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(yx.makeRotationFromEuler(A.backgroundRotation)).transpose(),T.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(qd),c.material.toneMapped=Rt.getTransfer(T.colorSpace)!==Ot,(h!==T||d!==T.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=T,d=T.version,u=n.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):T&&T.isTexture&&(l===void 0&&(l=new Nt(new Vn(2,2),new mn({name:"BackgroundMaterial",uniforms:is(Hi.background.uniforms),vertexShader:Hi.background.vertexShader,fragmentShader:Hi.background.fragmentShader,side:Lr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=T,l.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,l.material.toneMapped=Rt.getTransfer(T.colorSpace)!==Ot,T.matrixAutoUpdate===!0&&T.updateMatrix(),l.material.uniforms.uvTransform.value.copy(T.matrix),(h!==T||d!==T.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=T,d=T.version,u=n.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function x(S,A){S.getRGB(cc,Wh(n)),t.buffers.color.setClear(cc.r,cc.g,cc.b,A,s)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(S,A=1){o.set(S),a=A,x(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(S){a=S,x(o,a)},render:v,addToRenderList:M,dispose:y}}function _x(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=u(null),s=r,o=!1;function a(w,R,L,C,D){let N=!1,U=d(w,C,L,R);s!==U&&(s=U,c(s.object)),N=m(w,C,L,D),N&&v(w,C,L,D),D!==null&&e.update(D,n.ELEMENT_ARRAY_BUFFER),(N||o)&&(o=!1,T(w,R,L,C),D!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(D).buffer))}function l(){return n.createVertexArray()}function c(w){return n.bindVertexArray(w)}function h(w){return n.deleteVertexArray(w)}function d(w,R,L,C){let D=C.wireframe===!0,N=i[R.id];N===void 0&&(N={},i[R.id]=N);let U=w.isInstancedMesh===!0?w.id:0,G=N[U];G===void 0&&(G={},N[U]=G);let H=G[L.id];H===void 0&&(H={},G[L.id]=H);let se=H[D];return se===void 0&&(se=u(l()),H[D]=se),se}function u(w){let R=[],L=[],C=[];for(let D=0;D<t;D++)R[D]=0,L[D]=0,C[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:L,attributeDivisors:C,object:w,attributes:{},index:null}}function m(w,R,L,C){let D=s.attributes,N=R.attributes,U=0,G=L.getAttributes();for(let H in G)if(G[H].location>=0){let ce=D[H],Ie=N[H];if(Ie===void 0&&(H==="instanceMatrix"&&w.instanceMatrix&&(Ie=w.instanceMatrix),H==="instanceColor"&&w.instanceColor&&(Ie=w.instanceColor)),ce===void 0||ce.attribute!==Ie||Ie&&ce.data!==Ie.data)return!0;U++}return s.attributesNum!==U||s.index!==C}function v(w,R,L,C){let D={},N=R.attributes,U=0,G=L.getAttributes();for(let H in G)if(G[H].location>=0){let ce=N[H];ce===void 0&&(H==="instanceMatrix"&&w.instanceMatrix&&(ce=w.instanceMatrix),H==="instanceColor"&&w.instanceColor&&(ce=w.instanceColor));let Ie={};Ie.attribute=ce,ce&&ce.data&&(Ie.data=ce.data),D[H]=Ie,U++}s.attributes=D,s.attributesNum=U,s.index=C}function M(){let w=s.newAttributes;for(let R=0,L=w.length;R<L;R++)w[R]=0}function x(w){y(w,0)}function y(w,R){let L=s.newAttributes,C=s.enabledAttributes,D=s.attributeDivisors;L[w]=1,C[w]===0&&(n.enableVertexAttribArray(w),C[w]=1),D[w]!==R&&(n.vertexAttribDivisor(w,R),D[w]=R)}function S(){let w=s.newAttributes,R=s.enabledAttributes;for(let L=0,C=R.length;L<C;L++)R[L]!==w[L]&&(n.disableVertexAttribArray(L),R[L]=0)}function A(w,R,L,C,D,N,U){U===!0?n.vertexAttribIPointer(w,R,L,D,N):n.vertexAttribPointer(w,R,L,C,D,N)}function T(w,R,L,C){M();let D=C.attributes,N=L.getAttributes(),U=R.defaultAttributeValues;for(let G in N){let H=N[G];if(H.location>=0){let se=D[G];if(se===void 0&&(G==="instanceMatrix"&&w.instanceMatrix&&(se=w.instanceMatrix),G==="instanceColor"&&w.instanceColor&&(se=w.instanceColor)),se!==void 0){let ce=se.normalized,Ie=se.itemSize,ke=e.get(se);if(ke===void 0)continue;let le=ke.buffer,W=ke.type,J=ke.bytesPerElement,Z=W===n.INT||W===n.UNSIGNED_INT||se.gpuType===El;if(se.isInterleavedBufferAttribute){let X=se.data,oe=X.isInterleavedBuffer===!0?X.stride:X.itemSize,_e=se.offset;if(X.isInstancedInterleavedBuffer||X.isInstancedBufferAttribute){for(let ve=0;ve<H.locationSize;ve++)y(H.location+ve,X.meshPerAttribute);w.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let ve=0;ve<H.locationSize;ve++)x(H.location+ve);n.bindBuffer(n.ARRAY_BUFFER,le);for(let ve=0;ve<H.locationSize;ve++)A(H.location+ve,Ie/H.locationSize,W,ce,oe*J,(_e+Ie/H.locationSize*ve)*J,Z)}else{if(se.isInstancedBufferAttribute){for(let X=0;X<H.locationSize;X++)y(H.location+X,se.meshPerAttribute);w.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let X=0;X<H.locationSize;X++)x(H.location+X);n.bindBuffer(n.ARRAY_BUFFER,le);for(let X=0;X<H.locationSize;X++)A(H.location+X,Ie/H.locationSize,W,ce,Ie*J,Ie/H.locationSize*X*J,Z)}}else if(U!==void 0){let ce=U[G];if(ce!==void 0)switch(ce.length){case 2:n.vertexAttrib2fv(H.location,ce);break;case 3:n.vertexAttrib3fv(H.location,ce);break;case 4:n.vertexAttrib4fv(H.location,ce);break;default:n.vertexAttrib1fv(H.location,ce)}}}}S()}function p(){b();for(let w in i){let R=i[w];for(let L in R){let C=R[L];for(let D in C){let N=C[D];for(let U in N)h(N[U].object),delete N[U];delete C[D]}}delete i[w]}}function _(w){if(i[w.id]===void 0)return;let R=i[w.id];for(let L in R){let C=R[L];for(let D in C){let N=C[D];for(let U in N)h(N[U].object),delete N[U];delete C[D]}}delete i[w.id]}function f(w){for(let R in i){let L=i[R];for(let C in L){let D=L[C];if(D[w.id]===void 0)continue;let N=D[w.id];for(let U in N)h(N[U].object),delete N[U];delete D[w.id]}}}function g(w){for(let R in i){let L=i[R],C=w.isInstancedMesh===!0?w.id:0,D=L[C];if(D!==void 0){for(let N in D){let U=D[N];for(let G in U)h(U[G].object),delete U[G];delete D[N]}delete L[C],Object.keys(L).length===0&&delete i[R]}}}function b(){E(),o=!0,s!==r&&(s=r,c(s.object))}function E(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:b,resetDefaultState:E,dispose:p,releaseStatesOfGeometry:_,releaseStatesOfObject:g,releaseStatesOfProgram:f,initAttributes:M,enableAttribute:x,disableUnusedAttributes:S}}function Mx(n,e,t){let i;function r(l){i=l}function s(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function o(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let m=0;m<h;m++)u+=c[m];t.update(u,i,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function bx(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let f=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(f.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(f){return!(f!==Ri&&i.convert(f)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(f){let g=f===Ci&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(f!==qn&&f!==ui&&!g&&i.convert(f)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(f){if(f==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";f="mediump"}return f==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(at("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&at("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&at("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=n.getParameter(n.MAX_TEXTURE_SIZE),x=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),y=n.getParameter(n.MAX_VERTEX_ATTRIBS),S=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),A=n.getParameter(n.MAX_VARYING_VECTORS),T=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),p=n.getParameter(n.MAX_SAMPLES),_=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:m,maxVertexTextures:v,maxTextureSize:M,maxCubemapSize:x,maxAttributes:y,maxVertexUniforms:S,maxVaryings:A,maxFragmentUniforms:T,maxSamples:p,samples:_}}function Sx(n){let e=this,t=null,i=0,r=!1,s=!1,o=new Ai,a=new ut,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let m=d.length!==0||u||i!==0||r;return r=u,i=d.length,m},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,m){let v=d.clippingPlanes,M=d.clipIntersection,x=d.clipShadows,y=n.get(d);if(!r||v===null||v.length===0||s&&!x)s?h(null):c();else{let S=s?0:i,A=S*4,T=y.clippingState||null;l.value=T,T=h(v,u,A,m);for(let p=0;p!==A;++p)T[p]=t[p];y.clippingState=T,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(d,u,m,v){let M=d!==null?d.length:0,x=null;if(M!==0){if(x=l.value,v!==!0||x===null){let y=m+M*4,S=u.matrixWorldInverse;a.getNormalMatrix(S),(x===null||x.length<y)&&(x=new Float32Array(y));for(let A=0,T=m;A!==M;++A,T+=4)o.copy(d[A]).applyMatrix4(S,a),o.normal.toArray(x,T),x[T+3]=o.constant}l.value=x,l.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,x}}var ia=class extends Gn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new No(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new hi(5,5,5),s=new mn({name:"CubemapFromEquirect",uniforms:is(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:An,blending:Qr});s.uniforms.tEquirect.value=t;let o=new Nt(r,s),a=t.minFilter;return t.minFilter===lr&&(t.minFilter=Tn),new Zs(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}},Td=256,wx=3,Tx=20,Zd=256,Jd=16,Ax=3,Ex=new $,Cx=new rt,uc=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Zs(1,10,null),this._boxMesh=new Nt(new hi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){let{size:o=256,position:a=Ex}=s,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,m=l.autoClearDepth,v=l.autoClearStencil,M=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,M===null&&(e.background=l.getClearColor(Cx));let x=new Zs(i,r,h);return x.position.copy(a),x.update(l,e),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=m,l.autoClearStencil=v,e.background=M,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Cd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ed(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Td,_d(e))}_fromTexture(e,t){e.mapping===ts||e.mapping===js?this._setSize(e.image.length===0?Td:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Ad(e,!1,!1),i=Math.log2(e)-wx;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Ad(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===ts||e.mapping===js?(this._cubemapMaterial===null&&(this._cubemapMaterial=Cd()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ed()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Rx(),this._integrationMaterial=Px());let t=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/Jd);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-Ax)s.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(Zd*Math.pow(a,4)))+.5:0;r.roughness.value=a,r.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Ix());let i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,i),r.envMap.value=e.texture,this._renderCube(s,0,i)}};function Ad(n,e,t){return new ia(n,{minFilter:lr,generateMipmaps:e,type:Ci,colorSpace:Ao,depthBuffer:t})}function ra(n,e,t){return new mn({name:n,uniforms:e,vertexShader:bt.cube_vert,fragmentShader:t,side:An,blending:Qr,depthTest:!1,depthWrite:!1})}function Rx(){return ra("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Zd}u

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
	`)}function Px(){return ra("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Jd}},`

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
	`)}function Ix(){return ra("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Tx}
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
	`)}function Ed(){return ra("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Cd(){return ra("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Lx(n){let e=new WeakMap,t=new WeakMap,i=null;function r(u,m=!1){return u==null?null:m?o(u):s(u)}function s(u){if(u&&u.isTexture){let m=u.mapping;if(m===wl||m===Tl)if(e.has(u)){let v=e.get(u).texture;return a(v,u.mapping)}else{let v=u.image;if(v&&v.height>0){let M=new ia(v.height);return M.fromEquirectangularTexture(n,u),e.set(u,M),u.addEventListener("dispose",c),a(M.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let m=u.mapping,v=m===wl||m===Tl,M=m===ts||m===js;if(v||M){let x=t.get(u),y=x!==void 0?x.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==y)return i===null&&(i=new uc(n)),x=v?i.fromEquirectangular(u,x):i.fromCubemap(u,x),x.texture.pmremVersion=u.pmremVersion,t.set(u,x),x.texture;if(x!==void 0)return x.texture;{let S=u.image;return v&&S&&S.height>0||M&&S&&l(S)?(i===null&&(i=new uc(n)),x=v?i.fromEquirectangular(u):i.fromCubemap(u),x.texture.pmremVersion=u.pmremVersion,t.set(u,x),u.addEventListener("dispose",h),x.texture):null}}}return u}function a(u,m){return m===wl?u.mapping=ts:m===Tl&&(u.mapping=js),u}function l(u){let m=0,v=6;for(let M=0;M<v;M++)u[M]!==void 0&&m++;return m===v}function c(u){let m=u.target;m.removeEventListener("dispose",c);let v=e.get(m);v!==void 0&&(e.delete(m),v.dispose())}function h(u){let m=u.target;m.removeEventListener("dispose",h);let v=t.get(m);v!==void 0&&(t.delete(m),v.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:d}}function Dx(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&wo("WebGLRenderer: "+i+" extension not supported."),r}}}function Nx(n,e,t,i){let r={},s=new WeakMap,o=new FinalizationRegistry(v=>delete r[v]);function a(v){l(v.target)}function l(v){v.index!==null&&e.remove(v.index);for(let x in v.attributes)e.remove(v.attributes[x]);v.removeEventListener("dispose",a),delete r[v.id],o.unregister(v);let M=s.get(v);M&&(e.remove(M),s.delete(v)),i.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,t.memory.geometries--}function c(v,M){return r[M.id]!==void 0||(M.addEventListener("dispose",a),r[M.id]=new WeakRef(M),o.register(M,M.id,M),t.memory.geometries++),M}function h(v){let M=v.attributes;for(let x in M)e.update(M[x],n.ARRAY_BUFFER)}function d(v){let M=v.index,x=v.attributes.position,y=0;if(x===void 0)return;let S=M!==null?M.array.length:x.array.length/3-1,A=x.count>=65535?Lo:Io,T=new A(Math.ceil(S/3)*6,1),p=T.array;if(M!==null){let f=M.array;y=M.version;for(let g=0,b=0;g<S;g+=3){let E=f[g+0],w=f[g+1],R=f[g+2];p[b++]=E,p[b++]=w,p[b++]=w,p[b++]=R,p[b++]=R,p[b++]=E}}else{y=x.version;for(let f=0,g=0;f<S;f+=3){let b=f+0,E=f+1,w=f+2;p[g++]=b,p[g++]=E,p[g++]=E,p[g++]=w,p[g++]=w,p[g++]=b}}T.version=y;let _=s.get(v);_&&e.remove(_),s.set(v,T)}function u(v){let M=s.get(v);if(M){let x=v.index;x!==null&&M.version<x.version&&d(v)}else d(v);return s.get(v)}function m(){for(let v in r){let M=r[v].deref();M!==void 0&&l(M)}}return{get:c,update:h,getWireframeAttribute:u,dispose:m}}function Ux(n,e,t){let i;function r(d){i=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function l(d,u){n.drawElements(i,u,s,d*o),t.update(u,i,1)}function c(d,u,m){m!==0&&(n.drawElementsInstanced(i,u,s,d*o,m),t.update(u,i,m))}function h(d,u,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,s,d,0,m);let M=0;for(let x=0;x<m;x++)M+=u[x];t.update(M,i,1)}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Fx(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:ct("WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function zx(n,e,t){let i=new WeakMap,r=new Jt;function s(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,u=i.get(a);if(u===void 0||u.count!==d){let b=function(){f.dispose(),i.delete(a),a.removeEventListener("dispose",b)};u!==void 0&&u.texture.dispose();let m=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,M=a.morphAttributes.color!==void 0,x=a.morphAttributes.position||[],y=a.morphAttributes.normal||[],S=a.morphAttributes.color||[],A=0;m===!0&&(A=1),v===!0&&(A=2),M===!0&&(A=3);let T=a.attributes.position.count*A,p=1;T>e.maxTextureSize&&(p=Math.ceil(T/e.maxTextureSize),T=e.maxTextureSize);let _=new Float32Array(T*p*4*d),f=new Co(_,T,p,d);f.type=ui,f.needsUpdate=!0;let g=A*4;for(let E=0;E<d;E++){let w=x[E],R=y[E],L=S[E],C=T*p*4*E;for(let D=0;D<w.count;D++){let N=D*g;m===!0&&(r.fromBufferAttribute(w,D),_[C+N+0]=r.x,_[C+N+1]=r.y,_[C+N+2]=r.z,_[C+N+3]=0),v===!0&&(r.fromBufferAttribute(R,D),_[C+N+4]=r.x,_[C+N+5]=r.y,_[C+N+6]=r.z,_[C+N+7]=0),M===!0&&(r.fromBufferAttribute(L,D),_[C+N+8]=r.x,_[C+N+9]=r.y,_[C+N+10]=r.z,_[C+N+11]=L.itemSize===4?r.w:1)}}u={count:d,texture:f,size:new vt(T,p)},i.set(a,u),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let m=0;for(let M=0;M<c.length;M++)m+=c[M];let v=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(n,"morphTargetBaseInfluence",v),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:s}}function kx(n,e,t,i,r){let s=new WeakMap;function o(c){let h=r.render.frame,d=c.geometry,u=e.get(c,d);if(s.get(u)!==h&&(e.update(u),s.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==h&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){let m=c.skeleton;s.get(m)!==h&&(m.update(),s.set(m,h))}return u}function a(){s=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var Ox={[wh]:"LINEAR_TONE_MAPPING",[Th]:"REINHARD_TONE_MAPPING",[Ah]:"CINEON_TONE_MAPPING",[Eh]:"ACES_FILMIC_TONE_MAPPING",[Rh]:"AGX_TONE_MAPPING",[Ph]:"NEUTRAL_TONE_MAPPING",[Ch]:"CUSTOM_TONE_MAPPING"};function Bx(n,e,t,i,r,s){let o=new Gn(e,t,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Vt;h.setAttribute("position",new xt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new xt([0,2,0,0,2,0],2));let d=new cl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Nt(h,d),m=new Wo(-1,1,1,-1,0,1),v=null,M=null,x=!1,y,S=null,A=[],T=!1;this.setSize=function(p,_){o.setSize(p,_),a!==null&&a.setSize(p,_),l!==null&&l.setSize(p,_);for(let f=0;f<A.length;f++){let g=A[f];g.setSize&&g.setSize(p,_)}},this.setEffects=function(p){A=p,T=A.length>0&&A[0].isRenderPass===!0;let _=o.width,f=o.height;A.length>0&&a===null&&(a=new Gn(_,f,{type:Ci,depthBuffer:!1,stencilBuffer:!1}),l=new Gn(_,f,{type:Ci,depthBuffer:!1,stencilBuffer:!1}));let g=r===!0&&A.some(b=>b.needsDepthTexture===!0);g!==(o.depthTexture!==null)&&(g===!0&&c===null&&(c=new or(_,f),s===!0&&(c.format=cr,c.type=ns)),o.dispose(),o.depthTexture=g?c:null,o.resolveDepthBuffer=g,o.storeMultisampledDepthBuffer=g);for(let b=0;b<A.length;b++){let E=A[b];E.setSize&&E.setSize(_,f),g&&E.needsDepthTexture===!0&&E.setDepthTexture&&E.setDepthTexture(c)}},this.begin=function(p,_){if(x||p.toneMapping===Gi&&A.length===0)return!1;if(S=_,_!==null){let f=_.width,g=_.height;(o.width!==f||o.height!==g)&&this.setSize(f,g)}return T===!1&&p.setRenderTarget(o),y=p.toneMapping,p.toneMapping=Gi,!0},this.hasRenderPass=function(){return T},this.end=function(p,_){p.toneMapping=y,x=!0;let f=o,g=a;for(let b=0;b<A.length;b++){let E=A[b];E.enabled!==!1&&(E.render(p,g,f,_),E.needsSwap!==!1&&(f=g,g=g===a?l:a))}if(v!==p.outputColorSpace||M!==p.toneMapping){v=p.outputColorSpace,M=p.toneMapping,d.defines={},Rt.getTransfer(v)===Ot&&(d.defines.SRGB_TRANSFER="");let b=Ox[M];b&&(d.defines[b]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=f.texture,p.setRenderTarget(S),p.render(u,m),S=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}var Kd=new Un,jd=new or(1,1),$d=new Uo(1),Qd=new Co,ep=new ol,tp=new No,Rd=[],Pd=[],Id=new Float32Array(16),Ld=new Float32Array(9),Dd=new Float32Array(4);function to(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=Rd[r];if(s===void 0&&(s=new Float32Array(r),Rd[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function gn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function xn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function dc(n,e){let t=Pd[e];t===void 0&&(t=new Int32Array(e),Pd[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Gx(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Vx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gn(t,e))return;n.uniform2fv(this.addr,e),xn(t,e)}}function Hx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(gn(t,e))return;n.uniform3fv(this.addr,e),xn(t,e)}}function Wx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gn(t,e))return;n.uniform4fv(this.addr,e),xn(t,e)}}function Xx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(gn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),xn(t,e)}else{if(gn(t,i))return;Dd.set(i),n.uniformMatrix2fv(this.addr,!1,Dd),xn(t,i)}}function Yx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(gn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),xn(t,e)}else{if(gn(t,i))return;Ld.set(i),n.uniformMatrix3fv(this.addr,!1,Ld),xn(t,i)}}function qx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(gn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),xn(t,e)}else{if(gn(t,i))return;Id.set(i),n.uniformMatrix4fv(this.addr,!1,Id),xn(t,i)}}function Zx(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Jx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gn(t,e))return;n.uniform2iv(this.addr,e),xn(t,e)}}function Kx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(gn(t,e))return;n.uniform3iv(this.addr,e),xn(t,e)}}function jx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gn(t,e))return;n.uniform4iv(this.addr,e),xn(t,e)}}function $x(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Qx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gn(t,e))return;n.uniform2uiv(this.addr,e),xn(t,e)}}function ey(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(gn(t,e))return;n.uniform3uiv(this.addr,e),xn(t,e)}}function ty(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gn(t,e))return;n.uniform4uiv(this.addr,e),xn(t,e)}}function pc(n){return n.version===0&&(n.compareFunction=Bh,n.needsUpdate=!0),n}function ny(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?s=pc(jd):s=Kd,t.setTexture2D(e||s,r)}function iy(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||ep,r)}function ry(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=pc($d):s=tp,t.setTextureCube(e||s,r)}function sy(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Qd,r)}function oy(n){switch(n){case 5126:return Gx;case 35664:return Vx;case 35665:return Hx;case 35666:return Wx;case 35674:return Xx;case 35675:return Yx;case 35676:return qx;case 5124:case 35670:return Zx;case 35667:case 35671:return Jx;case 35668:case 35672:return Kx;case 35669:case 35673:return jx;case 5125:return $x;case 36294:return Qx;case 36295:return ey;case 36296:return ty;case 35678:case 36198:case 36298:case 36306:case 35682:return ny;case 35679:case 36299:case 36307:return iy;case 35680:case 36300:case 36308:case 36293:return ry;case 36289:case 36303:case 36311:case 36292:return sy}}function ay(n,e){n.uniform1fv(this.addr,e)}function ly(n,e){let t=to(e,this.size,2);n.uniform2fv(this.addr,t)}function cy(n,e){let t=to(e,this.size,3);n.uniform3fv(this.addr,t)}function hy(n,e){let t=to(e,this.size,4);n.uniform4fv(this.addr,t)}function uy(n,e){let t=to(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function fy(n,e){let t=to(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function dy(n,e){let t=to(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function py(n,e){n.uniform1iv(this.addr,e)}function my(n,e){n.uniform2iv(this.addr,e)}function gy(n,e){n.uniform3iv(this.addr,e)}function xy(n,e){n.uniform4iv(this.addr,e)}function yy(n,e){n.uniform1uiv(this.addr,e)}function vy(n,e){n.uniform2uiv(this.addr,e)}function _y(n,e){n.uniform3uiv(this.addr,e)}function My(n,e){n.uniform4uiv(this.addr,e)}function by(n,e,t){let i=this.cache,r=e.length,s=dc(t,r);gn(i,s)||(n.uniform1iv(this.addr,s),xn(i,s));let o;this.type===n.SAMPLER_2D_SHADOW?o=pc(jd):o=Kd;for(let a=0;a!==r;++a)t.setTexture2D(e[a]||o,s[a])}function Sy(n,e,t){let i=this.cache,r=e.length,s=dc(t,r);gn(i,s)||(n.uniform1iv(this.addr,s),xn(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||ep,s[o])}function wy(n,e,t){let i=this.cache,r=e.length,s=dc(t,r);gn(i,s)||(n.uniform1iv(this.addr,s),xn(i,s));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=pc($d):o=tp;for(let a=0;a!==r;++a)t.setTextureCube(e[a]||o,s[a])}function Ty(n,e,t){let i=this.cache,r=e.length,s=dc(t,r);gn(i,s)||(n.uniform1iv(this.addr,s),xn(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||Qd,s[o])}function Ay(n){switch(n){case 5126:return ay;case 35664:return ly;case 35665:return cy;case 35666:return hy;case 35674:return uy;case 35675:return fy;case 35676:return dy;case 5124:case 35670:return py;case 35667:case 35671:return my;case 35668:case 35672:return gy;case 35669:case 35673:return xy;case 5125:return yy;case 36294:return vy;case 36295:return _y;case 36296:return My;case 35678:case 36198:case 36298:case 36306:case 35682:return by;case 35679:case 36299:case 36307:return Sy;case 35680:case 36300:case 36308:case 36293:return wy;case 36289:case 36303:case 36311:case 36292:return Ty}}var tu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=oy(t.type)}},nu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ay(t.type)}},iu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],i)}}},Qh=/(\w+)(\])?(\[|\.)?/g;function Nd(n,e){n.seq.push(e),n.map[e.id]=e}function Ey(n,e,t){let i=n.name,r=i.length;for(Qh.lastIndex=0;;){let s=Qh.exec(i),o=Qh.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){Nd(t,c===void 0?new tu(a,n,e):new nu(a,n,e));break}else{let d=t.map[a];d===void 0&&(d=new iu(a),Nd(t,d)),t=d}}}var eo=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);Ey(a,l,this)}let r=[],s=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&i.push(o)}return i}};function Ud(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Cy=37297,Ry=0;function Py(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var Fd=new ut;function Iy(n){Rt._getMatrix(Fd,Rt.workingColorSpace,n);let e=`mat3( ${Fd.elements.map(t=>t.toFixed(4))} )`;switch(Rt.getTransfer(n)){case Eo:return[e,"LinearTransferOETF"];case Ot:return[e,"sRGBTransferOETF"];default:return at("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function zd(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+Py(n.getShaderSource(e),a)}else return s}function Ly(n,e){let t=Iy(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Dy={[wh]:"Linear",[Th]:"Reinhard",[Ah]:"Cineon",[Eh]:"ACESFilmic",[Rh]:"AgX",[Ph]:"Neutral",[Ch]:"Custom"};function Ny(n,e){let t=Dy[e];return t===void 0?(at("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var hc=new $;function Uy(){Rt.getLuminanceCoefficients(hc);let n=hc.x.toFixed(4),e=hc.y.toFixed(4),t=hc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Fy(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(na).join(`
`)}function zy(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function ky(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),o=s.name,a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function na(n){return n!==""}function kd(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Od(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Oy=/^[ \t]*#include +<([\w\d./]+)>/gm;function ru(n){return n.replace(Oy,By)}function By(n,e){let t=bt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return ru(t)}var Gy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Bd(n){return n.replace(Gy,Vy)}function Vy(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Gd(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var Hy={[$r]:"SHADOWMAP_TYPE_PCF",[Js]:"SHADOWMAP_TYPE_VSM"};function Wy(n){return Hy[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Xy={[js]:"ENVMAP_MODE_REFRACTION"};function Yy(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Xy[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var qy={[Xo]:"ENVMAP_BLENDING_MULTIPLY",[rd]:"ENVMAP_BLENDING_MIX",[sd]:"ENVMAP_BLENDING_ADD"};function Zy(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":qy[n.combine]||"ENVMAP_BLENDING_NONE"}function Jy(n,e,t,i){let r=n.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Wy(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Yy(t),d=Zy(t),u=Fy(t),m=zy(s),v=r.createProgram(),M,x,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(M=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(na).join(`
`),M.length>0&&(M+=`
`),x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(na).join(`
`),x.length>0&&(x+=`
`)):(M=[Gd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(na).join(`
`),x=[Gd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Gi?"#define TONE_MAPPING":"",t.toneMapping!==Gi?bt.tonemapping_pars_fragment:"",t.toneMapping!==Gi?Ny("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",bt.colorspace_pars_fragment,Ly("linearToOutputTexel",t.outputColorSpace),Uy(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(na).join(`
`)),o=ru(o),o=kd(o,t),o=Od(o,t),a=ru(a),a=kd(a,t),a=Od(a,t),o=Bd(o),a=Bd(a),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,M=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,x=["#define varying in",t.glslVersion===Gh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Gh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let S=y+M+o,A=y+x+a,T=Ud(r,r.VERTEX_SHADER,S),p=Ud(r,r.FRAGMENT_SHADER,A);r.attachShader(v,T),r.attachShader(v,p),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function _(E){if(n.debug.checkShaderErrors){let w=r.getProgramInfoLog(v)||"",R=r.getShaderInfoLog(T)||"",L=r.getShaderInfoLog(p)||"",C=w.trim(),D=R.trim(),N=L.trim(),U=!0,G=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(U=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,v,T,p);else{let H=zd(r,T,"vertex"),se=zd(r,p,"fragment");ct("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+C+`
`+H+`
`+se)}else C!==""?at("WebGLProgram: Program Info Log:",C):(D===""||N==="")&&(G=!1);G&&(E.diagnostics={runnable:U,programLog:C,vertexShader:{log:D,prefix:M},fragmentShader:{log:N,prefix:x}})}r.deleteShader(T),r.deleteShader(p),f=new eo(r,v),g=ky(r,v)}let f;this.getUniforms=function(){return f===void 0&&_(this),f};let g;this.getAttributes=function(){return g===void 0&&_(this),g};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=r.getProgramParameter(v,Cy)),b},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Ry++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=T,this.fragmentShader=p,this}var Ky=0,su=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new ou(e),t.set(e,i)),i}},ou=class{constructor(e){this.id=Ky++,this.code=e,this.usedTimes=0}};function jy(n){return n===Dr||n===jo||n===$o}function $y(n,e,t,i,r,s){let o=new Ro,a=new su,l=new Set,c=[],h=new Map,d=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(f){return l.add(f),f===0?"uv":`uv${f}`}function v(f,g,b,E,w,R){let L=E.fog,C=w.geometry,D=f.isMeshStandardMaterial||f.isMeshLambertMaterial||f.isMeshPhongMaterial?E.environment:null,N=f.isMeshStandardMaterial||f.isMeshLambertMaterial&&!f.envMap||f.isMeshPhongMaterial&&!f.envMap,U=e.get(f.envMap||D,N),G=u[f.type],H=i.precision;f.precision!==null&&(H=i.getMaxPrecision(f.precision),H!==f.precision&&at("WebGLProgram.getParameters:",f.precision,"not supported, using",H,"instead."));let se=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,ce=se!==void 0?se.length:0,Ie=0;C.morphAttributes.position!==void 0&&(Ie=1),C.morphAttributes.normal!==void 0&&(Ie=2),C.morphAttributes.color!==void 0&&(Ie=3);let ke,le,W,J;if(G){let Ne=Hi[G];ke=Ne.vertexShader,le=Ne.fragmentShader}else{ke=f.vertexShader,le=f.fragmentShader;let Ne=a.getVertexShaderStage(f),Bt=a.getFragmentShaderStage(f);a.update(f,Ne,Bt),W=Ne.id,J=Bt.id}let Z=n.getRenderTarget(),X=n.state.buffers.depth.getReversed(),oe=w.isInstancedMesh===!0,_e=w.isBatchedMesh===!0,ve=!!f.map,B=!!f.matcap,K=!!U,fe=K&&U.isPMREMTexture===!0,ge=!!f.aoMap,We=!!f.lightMap,St=!!f.bumpMap&&f.wireframe===!1,kt=!!f.normalMap,st=!!f.displacementMap,re=!!f.emissiveMap,Ve=!!f.metalnessMap,He=!!f.roughnessMap,ft=f.anisotropy>0,F=f.clearcoat>0,$t=f.diffuseRoughness>0,yt=f.dispersion>0,pt=f.retroreflectivity>0,Re=f.iridescence>0,Qt=f.sheen>0,et=f.transmission>0,ot=ft&&!!f.anisotropyMap,z=F&&!!f.clearcoatMap,P=F&&!!f.clearcoatNormalMap,ee=F&&!!f.clearcoatRoughnessMap,we=$t&&!!f.diffuseRoughnessMap,me=Re&&!!f.iridescenceMap,Te=Re&&!!f.iridescenceThicknessMap,Pe=Qt&&!!f.sheenColorMap,he=Qt&&!!f.sheenRoughnessMap,de=!!f.specularMap,Ae=!!f.specularColorMap,V=!!f.specularIntensityMap,O=et&&!!f.transmissionMap,j=et&&!!f.thicknessMap,ue=!!f.gradientMap,xe=!!f.alphaMap,Me=f.alphaTest>0,Le=!!f.alphaHash,Qe=!!f.extensions,Se=Gi;f.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(Se=n.toneMapping);let Ze=fe?U.isCompressedCubeTexture?U.image[0].mipmaps:U.mipmaps:null,nt={shaderID:G,shaderType:f.type,shaderName:f.name,vertexShader:ke,fragmentShader:le,defines:f.defines,customVertexShaderID:W,customFragmentShaderID:J,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:H,batching:_e,batchingColor:_e&&w._colorsTexture!==null,instancing:oe,instancingColor:oe&&w.instanceColor!==null,instancingMorph:oe&&w.morphTexture!==null,outputColorSpace:Z===null?n.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:Rt.workingColorSpace,alphaToCoverage:!!f.alphaToCoverage,map:ve,matcap:B,envMap:K,envMapMode:K&&U.mapping,envMapPMREM:fe,envMapMaxLod:fe?Ze.length-1:null,envMapSize:fe?Ze[0].width:null,aoMap:ge,lightMap:We,bumpMap:St,normalMap:kt,displacementMap:st,emissiveMap:re,normalMapObjectSpace:kt&&f.normalMapType===ld,normalMapTangentSpace:kt&&f.normalMapType===Qo,packedNormalMap:kt&&f.normalMapType===Qo&&jy(f.normalMap.format),metalnessMap:Ve,roughnessMap:He,anisotropy:ft,anisotropyMap:ot,clearcoat:F,clearcoatMap:z,clearcoatNormalMap:P,clearcoatRoughnessMap:ee,diffuseRoughness:$t,diffuseRoughnessMap:we,dispersion:yt,retroreflection:pt,iridescence:Re,iridescenceMap:me,iridescenceThicknessMap:Te,sheen:Qt,sheenColorMap:Pe,sheenRoughnessMap:he,specularMap:de,specularColorMap:Ae,specularIntensityMap:V,transmission:et,transmissionMap:O,thicknessMap:j,gradientMap:ue,opaque:f.transparent===!1&&f.blending===Ks&&f.alphaToCoverage===!1,alphaMap:xe,alphaTest:Me,alphaHash:Le,combine:f.combine,mapUv:ve&&m(f.map.channel),aoMapUv:ge&&m(f.aoMap.channel),lightMapUv:We&&m(f.lightMap.channel),bumpMapUv:St&&m(f.bumpMap.channel),normalMapUv:kt&&m(f.normalMap.channel),displacementMapUv:st&&m(f.displacementMap.channel),emissiveMapUv:re&&m(f.emissiveMap.channel),metalnessMapUv:Ve&&m(f.metalnessMap.channel),roughnessMapUv:He&&m(f.roughnessMap.channel),anisotropyMapUv:ot&&m(f.anisotropyMap.channel),clearcoatMapUv:z&&m(f.clearcoatMap.channel),clearcoatNormalMapUv:P&&m(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ee&&m(f.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:we&&m(f.diffuseRoughnessMap.channel),iridescenceMapUv:me&&m(f.iridescenceMap.channel),iridescenceThicknessMapUv:Te&&m(f.iridescenceThicknessMap.channel),sheenColorMapUv:Pe&&m(f.sheenColorMap.channel),sheenRoughnessMapUv:he&&m(f.sheenRoughnessMap.channel),specularMapUv:de&&m(f.specularMap.channel),specularColorMapUv:Ae&&m(f.specularColorMap.channel),specularIntensityMapUv:V&&m(f.specularIntensityMap.channel),transmissionMapUv:O&&m(f.transmissionMap.channel),thicknessMapUv:j&&m(f.thicknessMap.channel),alphaMapUv:xe&&m(f.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(kt||ft),vertexNormals:!!C.attributes.normal,vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:w.isPoints===!0&&!!C.attributes.uv&&(ve||xe),fog:!!L,useFog:f.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:f.wireframe===!1&&(f.flatShading===!0||C.attributes.normal===void 0&&kt===!1&&(f.isMeshLambertMaterial||f.isMeshPhongMaterial||f.isMeshStandardMaterial||f.isMeshPhysicalMaterial)),sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:X,skinning:w.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:ce,morphTextureStride:Ie,numSunLights:g.sun.length,numDirLights:g.directional.length,numPointLights:g.point.length,numSpotLights:g.spot.length,numSpotLightMaps:g.spotLightMap.length,numRectAreaLights:g.rectArea.length,numHemiLights:g.hemi.length,numSunLightShadows:g.sunShadowMap.length,numDirLightShadows:g.directionalShadowMap.length,numPointLightShadows:g.pointShadowMap.length,numSpotLightShadows:g.spotShadowMap.length,numSpotLightShadowsWithMaps:g.numSpotLightShadowsWithMaps,numLightProbes:g.numLightProbes,numLightProbeGrids:R.filter(Ne=>Ne.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:f.dithering,shadowMapEnabled:n.shadowMap.enabled&&b.length>0,shadowMapType:n.shadowMap.type,toneMapping:Se,decodeVideoTexture:ve&&f.map.isVideoTexture===!0&&Rt.getTransfer(f.map.colorSpace)===Ot,decodeVideoTextureEmissive:re&&f.emissiveMap.isVideoTexture===!0&&Rt.getTransfer(f.emissiveMap.colorSpace)===Ot,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===on,flipSided:f.side===An,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:Qe&&f.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Qe&&f.extensions.multiDraw===!0||_e)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return nt.vertexUv1s=l.has(1),nt.vertexUv2s=l.has(2),nt.vertexUv3s=l.has(3),l.clear(),nt}function M(f){let g=[];if(f.shaderID?g.push(f.shaderID):(g.push(f.customVertexShaderID),g.push(f.customFragmentShaderID)),f.defines!==void 0)for(let b in f.defines)g.push(b),g.push(f.defines[b]);return f.isRawShaderMaterial===!1&&(x(g,f),y(g,f),g.push(n.outputColorSpace)),g.push(f.customProgramCacheKey),g.join()}function x(f,g){f.push(g.precision),f.push(g.outputColorSpace),f.push(g.envMapMode),f.push(g.envMapPMREM),f.push(g.envMapMaxLod),f.push(g.envMapSize),f.push(g.mapUv),f.push(g.alphaMapUv),f.push(g.lightMapUv),f.push(g.aoMapUv),f.push(g.bumpMapUv),f.push(g.normalMapUv),f.push(g.displacementMapUv),f.push(g.emissiveMapUv),f.push(g.metalnessMapUv),f.push(g.roughnessMapUv),f.push(g.anisotropyMapUv),f.push(g.clearcoatMapUv),f.push(g.clearcoatNormalMapUv),f.push(g.clearcoatRoughnessMapUv),f.push(g.diffuseRoughnessMapUv),f.push(g.iridescenceMapUv),f.push(g.iridescenceThicknessMapUv),f.push(g.sheenColorMapUv),f.push(g.sheenRoughnessMapUv),f.push(g.specularMapUv),f.push(g.specularColorMapUv),f.push(g.specularIntensityMapUv),f.push(g.transmissionMapUv),f.push(g.thicknessMapUv),f.push(g.combine),f.push(g.fogExp2),f.push(g.sizeAttenuation),f.push(g.morphTargetsCount),f.push(g.numSunLights),f.push(g.numDirLights),f.push(g.numPointLights),f.push(g.numSpotLights),f.push(g.numSpotLightMaps),f.push(g.numHemiLights),f.push(g.numRectAreaLights),f.push(g.numSunLightShadows),f.push(g.numDirLightShadows),f.push(g.numPointLightShadows),f.push(g.numSpotLightShadows),f.push(g.numSpotLightShadowsWithMaps),f.push(g.numLightProbes),f.push(g.numLightProbeGrids),f.push(g.shadowMapType),f.push(g.toneMapping),f.push(g.numClippingPlanes),f.push(g.numClipIntersection),f.push(g.depthPacking)}function y(f,g){o.disableAll(),g.instancing&&o.enable(0),g.instancingColor&&o.enable(1),g.instancingMorph&&o.enable(2),g.matcap&&o.enable(3),g.envMap&&o.enable(4),g.normalMapObjectSpace&&o.enable(5),g.normalMapTangentSpace&&o.enable(6),g.clearcoat&&o.enable(7),g.iridescence&&o.enable(8),g.alphaTest&&o.enable(9),g.vertexColors&&o.enable(10),g.vertexAlphas&&o.enable(11),g.vertexUv1s&&o.enable(12),g.vertexUv2s&&o.enable(13),g.vertexUv3s&&o.enable(14),g.vertexTangents&&o.enable(15),g.anisotropy&&o.enable(16),g.alphaHash&&o.enable(17),g.batching&&o.enable(18),g.dispersion&&o.enable(19),g.retroreflection&&o.enable(24),g.diffuseRoughness&&o.enable(25),g.batchingColor&&o.enable(20),g.gradientMap&&o.enable(21),g.packedNormalMap&&o.enable(22),g.vertexNormals&&o.enable(23),f.push(o.mask),o.disableAll(),g.fog&&o.enable(0),g.useFog&&o.enable(1),g.flatShading&&o.enable(2),g.logarithmicDepthBuffer&&o.enable(3),g.reversedDepthBuffer&&o.enable(4),g.skinning&&o.enable(5),g.morphTargets&&o.enable(6),g.morphNormals&&o.enable(7),g.morphColors&&o.enable(8),g.premultipliedAlpha&&o.enable(9),g.shadowMapEnabled&&o.enable(10),g.doubleSided&&o.enable(11),g.flipSided&&o.enable(12),g.useDepthPacking&&o.enable(13),g.dithering&&o.enable(14),g.transmission&&o.enable(15),g.sheen&&o.enable(16),g.opaque&&o.enable(17),g.pointsUvs&&o.enable(18),g.decodeVideoTexture&&o.enable(19),g.decodeVideoTextureEmissive&&o.enable(20),g.alphaToCoverage&&o.enable(21),g.numLightProbeGrids>0&&o.enable(22),g.hasPositionAttribute&&o.enable(23),f.push(o.mask)}function S(f){let g=u[f.type],b;if(g){let E=Hi[g];b=bd.clone(E.uniforms)}else b=f.uniforms;return b}function A(f,g){let b=h.get(g);return b!==void 0?++b.usedTimes:(b=new Jy(n,g,f,r),c.push(b),h.set(g,b)),b}function T(f){if(--f.usedTimes===0){let g=c.indexOf(f);c[g]=c[c.length-1],c.pop(),h.delete(f.cacheKey),f.destroy()}}function p(f){a.remove(f)}function _(){a.dispose()}return{getParameters:v,getProgramCacheKey:M,getUniforms:S,acquireProgram:A,releaseProgram:T,releaseShaderCache:p,programs:c,dispose:_}}function Qy(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,l){n.get(o)[a]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function ev(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Vd(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Hd(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(u){let m=0;return u.isInstancedMesh&&(m+=2),u.isSkinnedMesh&&(m+=1),m}function a(u,m,v,M,x,y){let S=n[e];return S===void 0?(S={id:u.id,object:u,geometry:m,material:v,materialVariant:o(u),groupOrder:M,renderOrder:u.renderOrder,z:x,group:y},n[e]=S):(S.id=u.id,S.object=u,S.geometry=m,S.material=v,S.materialVariant=o(u),S.groupOrder=M,S.renderOrder=u.renderOrder,S.z=x,S.group=y),e++,S}function l(u,m,v,M,x,y,S){S.reversedDepth===!0&&(x=-x);let A=a(u,m,v,M,x,y);v.transmission>0?i.push(A):v.transparent===!0?r.push(A):t.push(A)}function c(u,m,v,M,x,y){let S=a(u,m,v,M,x,y);v.transmission>0?i.unshift(S):v.transparent===!0?r.unshift(S):t.unshift(S)}function h(u,m){t.length>1&&t.sort(u||ev),i.length>1&&i.sort(m||Vd),r.length>1&&r.sort(m||Vd)}function d(){for(let u=e,m=n.length;u<m;u++){let v=n[u];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:l,unshift:c,finish:d,sort:h}}function tv(){let n=new WeakMap;function e(i,r){let s=n.get(i),o;return s===void 0?(o=new Hd,n.set(i,[o])):r>=s.length?(o=new Hd,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function nv(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new $,color:new rt};break;case"SpotLight":t={position:new $,direction:new $,color:new rt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new $,color:new rt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new $,skyColor:new rt,groundColor:new rt};break;case"RectAreaLight":t={color:new rt,position:new $,halfWidth:new $,halfHeight:new $};break}return n[e.id]=t,t}}}function iv(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var rv=0;function sv(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function ov(n){let e=new nv,t=iv(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new $);let r=new $,s=new Ht,o=new Ht;function a(c){let h=0,d=0,u=0;for(let R=0;R<9;R++)i.probe[R].set(0,0,0);let m=0,v=0,M=0,x=0,y=0,S=0,A=0,T=0,p=0,_=0,f=0,g=0,b=0,E=0;c.sort(sv);for(let R=0,L=c.length;R<L;R++){let C=c[R],D=C.color,N=C.intensity,U=C.distance,G=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===Dr?G=C.shadow.map.texture:G=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)h+=D.r*N,d+=D.g*N,u+=D.b*N;else if(C.isLightProbe){for(let H=0;H<9;H++)i.probe[H].addScaledVector(C.sh.coefficients[H],N);E++}else if(C.isSunLight){let H=e.get(C);if(H.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let se=C.shadow,ce=t.get(C);ce.shadowIntensity=se.intensity,ce.shadowBias=se.bias,ce.shadowNormalBias=se.normalBias,ce.shadowRadius=se.radius,ce.shadowMapSize.copy(se.mapSize).multiply(se.getFrameExtents()),i.sunShadow[v]=ce,i.sunShadowMap[v]=G;let Ie=se.getViewportCount();for(let ke=0;ke<Ie;ke++)i.sunShadowMatrix[M+ke]=se.getMatrix(ke),i.sunShadowCascade[M+ke]=se._cascadeData[ke];M+=Ie,v++}i.sun[m]=H,m++}else if(C.isDirectionalLight){let H=e.get(C);if(H.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let se=C.shadow,ce=t.get(C);ce.shadowIntensity=se.intensity,ce.shadowBias=se.bias,ce.shadowNormalBias=se.normalBias,ce.shadowRadius=se.radius,ce.shadowMapSize=se.mapSize,i.directionalShadow[x]=ce,i.directionalShadowMap[x]=G,i.directionalShadowMatrix[x]=C.shadow.matrix,p++}i.directional[x]=H,x++}else if(C.isSpotLight){let H=e.get(C);H.position.setFromMatrixPosition(C.matrixWorld),H.color.copy(D).multiplyScalar(N),H.distance=U,H.coneCos=Math.cos(C.angle),H.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),H.decay=C.decay,i.spot[S]=H;let se=C.shadow;if(C.map&&(i.spotLightMap[g]=C.map,g++,se.updateMatrices(C),C.castShadow&&b++),i.spotLightMatrix[S]=se.matrix,C.castShadow){let ce=t.get(C);ce.shadowIntensity=se.intensity,ce.shadowBias=se.bias,ce.shadowNormalBias=se.normalBias,ce.shadowRadius=se.radius,ce.shadowMapSize=se.mapSize,i.spotShadow[S]=ce,i.spotShadowMap[S]=G,f++}S++}else if(C.isRectAreaLight){let H=e.get(C);H.color.copy(D).multiplyScalar(N),H.halfWidth.set(C.width*.5,0,0),H.halfHeight.set(0,C.height*.5,0),i.rectArea[A]=H,A++}else if(C.isPointLight){let H=e.get(C);if(H.color.copy(C.color).multiplyScalar(C.intensity),H.distance=C.distance,H.decay=C.decay,C.castShadow){let se=C.shadow,ce=t.get(C);ce.shadowIntensity=se.intensity,ce.shadowBias=se.bias,ce.shadowNormalBias=se.normalBias,ce.shadowRadius=se.radius,ce.shadowMapSize=se.mapSize,ce.shadowCameraNear=se.camera.near,ce.shadowCameraFar=se.camera.far,i.pointShadow[y]=ce,i.pointShadowMap[y]=G,i.pointShadowMatrix[y]=C.shadow.matrix,_++}i.point[y]=H,y++}else if(C.isHemisphereLight){let H=e.get(C);H.skyColor.copy(C.color).multiplyScalar(N),H.groundColor.copy(C.groundColor).multiplyScalar(N),i.hemi[T]=H,T++}}A>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Oe.LTC_FLOAT_1,i.rectAreaLTC2=Oe.LTC_FLOAT_2):(i.rectAreaLTC1=Oe.LTC_HALF_1,i.rectAreaLTC2=Oe.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;let w=i.hash;(w.sunLength!==m||w.directionalLength!==x||w.pointLength!==y||w.spotLength!==S||w.rectAreaLength!==A||w.hemiLength!==T||w.numSunShadows!==v||w.numDirectionalShadows!==p||w.numPointShadows!==_||w.numSpotShadows!==f||w.numSpotMaps!==g||w.numLightProbes!==E)&&(i.sun.length=m,i.directional.length=x,i.spot.length=S,i.rectArea.length=A,i.point.length=y,i.hemi.length=T,i.sunShadow.length=v,i.sunShadowMap.length=v,i.sunShadowMatrix.length=M,i.sunShadowCascade.length=M,i.directionalShadow.length=p,i.directionalShadowMap.length=p,i.directionalShadowMatrix.length=p,i.pointShadow.length=_,i.pointShadowMap.length=_,i.pointShadowMatrix.length=_,i.spotShadow.length=f,i.spotShadowMap.length=f,i.spotLightMatrix.length=f+g-b,i.spotLightMap.length=g,i.numSpotLightShadowsWithMaps=b,i.numLightProbes=E,w.sunLength=m,w.directionalLength=x,w.pointLength=y,w.spotLength=S,w.rectAreaLength=A,w.hemiLength=T,w.numSunShadows=v,w.numDirectionalShadows=p,w.numPointShadows=_,w.numSpotShadows=f,w.numSpotMaps=g,w.numLightProbes=E,i.version=rv++)}function l(c,h){let d=0,u=0,m=0,v=0,M=0,x=0,y=h.matrixWorldInverse;for(let S=0,A=c.length;S<A;S++){let T=c[S];if(T.isSunLight){let p=i.sun[d];p.direction.setFromMatrixPosition(T.matrixWorld),p.direction.transformDirection(y),d++}else if(T.isDirectionalLight){let p=i.directional[u];p.direction.setFromMatrixPosition(T.matrixWorld),r.setFromMatrixPosition(T.target.matrixWorld),p.direction.sub(r),p.direction.transformDirection(y),u++}else if(T.isSpotLight){let p=i.spot[v];p.position.setFromMatrixPosition(T.matrixWorld),p.position.applyMatrix4(y),p.direction.setFromMatrixPosition(T.matrixWorld),r.setFromMatrixPosition(T.target.matrixWorld),p.direction.sub(r),p.direction.transformDirection(y),v++}else if(T.isRectAreaLight){let p=i.rectArea[M];p.position.setFromMatrixPosition(T.matrixWorld),p.position.applyMatrix4(y),o.identity(),s.copy(T.matrixWorld),s.premultiply(y),o.extractRotation(s),p.halfWidth.set(T.width*.5,0,0),p.halfHeight.set(0,T.height*.5,0),p.halfWidth.applyMatrix4(o),p.halfHeight.applyMatrix4(o),M++}else if(T.isPointLight){let p=i.point[m];p.position.setFromMatrixPosition(T.matrixWorld),p.position.applyMatrix4(y),m++}else if(T.isHemisphereLight){let p=i.hemi[x];p.direction.setFromMatrixPosition(T.matrixWorld),p.direction.transformDirection(y),x++}}}return{setup:a,setupView:l,state:i}}function Wd(n){let e=new ov(n),t=[],i=[],r=[];function s(d){h.camera=d,t.length=0,i.length=0,r.length=0}function o(d){d.isLightProbeGrid?r.push(d):t.push(d)}function a(d){i.push(d)}function l(){e.setup(t),r.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){e.setupView(t,d)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function av(n){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new Wd(n),e.set(r,[a])):s>=o.length?(a=new Wd(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var lv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,cv=`uniform sampler2D shadow_pass;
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
}`,hv=[new $(1,0,0),new $(-1,0,0),new $(0,1,0),new $(0,-1,0),new $(0,0,1),new $(0,0,-1)],uv=[new $(0,-1,0),new $(0,-1,0),new $(0,0,1),new $(0,0,-1),new $(0,-1,0),new $(0,-1,0)],Xd=new Ht,ta=new $,eu=new $;function fv(n,e,t){let i=new Tr,r=new vt,s=new vt,o=new Jt,a=new hl,l=new ul,c={},h=t.maxTextureSize,d={[Lr]:An,[An]:Lr,[on]:on},u=new mn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new vt},radius:{value:4}},vertexShader:lv,fragmentShader:cv}),m=u.clone();m.defines.HORIZONTAL_PASS=1;let v=new Vt;v.setAttribute("position",new sn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new Nt(v,u),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$r;let y=this.type;this.render=function(_,f,g){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||_.length===0)return;this.type===Of&&(at("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=$r);let b=n.getRenderTarget(),E=n.getActiveCubeFace(),w=n.getActiveMipmapLevel(),R=n.state;R.setBlending(Qr),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let L=y!==this.type;L&&f.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(D=>D.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,D=_.length;C<D;C++){let N=_[C],U=N.shadow;if(U===void 0){at("WebGLShadowMap:",N,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;r.copy(U.mapSize);let G=U.getFrameExtents();r.multiply(G),s.copy(U.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/G.x),r.x=s.x*G.x,U.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/G.y),r.y=s.y*G.y,U.mapSize.y=s.y));let H=n.state.buffers.depth.getReversed();if(U.camera._reversedDepth=H,U.map===null||L===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===Js){if(N.isPointLight){at("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new Gn(r.x,r.y,{format:Dr,type:Ci,minFilter:Tn,magFilter:Tn,generateMipmaps:!1}),U.map.texture.name=N.name+".shadowMap",U.map.depthTexture=new or(r.x,r.y,ui),U.map.depthTexture.name=N.name+".shadowMapDepth",U.map.depthTexture.format=ir,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Sn,U.map.depthTexture.magFilter=Sn}else N.isPointLight?(U.map=new ia(r.x),U.map.depthTexture=new Uo(r.x,Ei)):(U.map=new Gn(r.x,r.y),U.map.depthTexture=new or(r.x,r.y,Ei)),U.map.depthTexture.name=N.name+".shadowMap",U.map.depthTexture.format=ir,this.type===$r?(U.map.depthTexture.compareFunction=H?Oh:kh,U.map.depthTexture.minFilter=Tn,U.map.depthTexture.magFilter=Tn):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Sn,U.map.depthTexture.magFilter=Sn);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==r.x||U.map.height!==r.y)&&U.map.setSize(r.x,r.y);let se=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();N.isPointLight!==!0&&U.updateMatrices(N,g);let ce=(U.camera.layers.mask&4294967294)!==0?U.camera.layers:g.layers;for(let Ie=0;Ie<se;Ie++){let ke=U.getCamera(Ie);if(N.isPointLight){let le=U.camera,W=U.matrix,J=N.distance||le.far;J!==le.far&&(le.far=J,le.updateProjectionMatrix()),ta.setFromMatrixPosition(N.matrixWorld),le.position.copy(ta),eu.copy(le.position),eu.add(hv[Ie]),le.up.copy(uv[Ie]),le.lookAt(eu),le.updateMatrixWorld(),W.makeTranslation(-ta.x,-ta.y,-ta.z),Xd.multiplyMatrices(le.projectionMatrix,le.matrixWorldInverse),U._frustum.setFromProjectionMatrix(Xd,le.coordinateSystem,le.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)n.setRenderTarget(U.map,Ie),n.clear();else{Ie===0&&(n.setRenderTarget(U.map),n.clear());let le=U.getViewport(Ie);o.set(s.x*le.x,s.y*le.y,s.x*le.z,s.y*le.w),R.viewport(o)}i=U.getFrustum(Ie),T(f,g,ke,N,ce,this.type)}U.isPointLightShadow!==!0&&this.type===Js&&S(U,g),U.needsUpdate=!1}y=this.type,x.needsUpdate=!1,n.setRenderTarget(b,E,w)};function S(_,f){let g=e.update(M);u.defines.VSM_SAMPLES!==_.blurSamples&&(u.defines.VSM_SAMPLES=_.blurSamples,m.defines.VSM_SAMPLES=_.blurSamples,u.needsUpdate=!0,m.needsUpdate=!0),_.mapPass===null?_.mapPass=new Gn(r.x,r.y,{format:Dr,type:Ci}):(_.mapPass.width!==_.map.width||_.mapPass.height!==_.map.height)&&_.mapPass.setSize(_.map.width,_.map.height),u.uniforms.shadow_pass.value=_.map.depthTexture,u.uniforms.resolution.value.set(_.map.width,_.map.height),u.uniforms.radius.value=_.radius,n.setRenderTarget(_.mapPass),n.clear(),n.renderBufferDirect(f,null,g,u,M,null),m.uniforms.shadow_pass.value=_.mapPass.texture,m.uniforms.resolution.value.set(_.map.width,_.map.height),m.uniforms.radius.value=_.radius,n.setRenderTarget(_.map),n.clear(),n.renderBufferDirect(f,null,g,m,M,null)}function A(_,f,g,b){let E=null,w=g.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(w!==void 0)E=w;else if(E=g.isPointLight===!0?l:a,n.localClippingEnabled&&f.clipShadows===!0&&Array.isArray(f.clippingPlanes)&&f.clippingPlanes.length!==0||f.displacementMap&&f.displacementScale!==0||f.alphaMap&&f.alphaTest>0||f.map&&f.alphaTest>0||f.alphaToCoverage===!0){let R=E.uuid,L=f.uuid,C=c[R];C===void 0&&(C={},c[R]=C);let D=C[L];D===void 0&&(D=E.clone(),C[L]=D,f.addEventListener("dispose",p)),E=D}if(E.visible=f.visible,E.wireframe=f.wireframe,b===Js?E.side=f.shadowSide!==null?f.shadowSide:f.side:E.side=f.shadowSide!==null?f.shadowSide:d[f.side],E.alphaMap=f.alphaMap,E.alphaTest=f.alphaToCoverage===!0?.5:f.alphaTest,E.map=f.map,E.clipShadows=f.clipShadows,E.clippingPlanes=f.clippingPlanes,E.clipIntersection=f.clipIntersection,E.displacementMap=f.displacementMap,E.displacementScale=f.displacementScale,E.displacementBias=f.displacementBias,E.wireframeLinewidth=f.wireframeLinewidth,E.linewidth=f.linewidth,g.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let R=n.properties.get(E);R.light=g}return E}function T(_,f,g,b,E,w){if(_.visible===!1)return;if(_.layers.test(E)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&w===Js)&&(!_.frustumCulled||_.intersectsFrustum(i))){_.modelViewMatrix.multiplyMatrices(g.matrixWorldInverse,_.matrixWorld);let C=e.update(_),D=_.material;if(Array.isArray(D)){let N=C.groups;for(let U=0,G=N.length;U<G;U++){let H=N[U],se=D[H.materialIndex];if(se&&se.visible){let ce=A(_,se,b,w);_.onBeforeShadow(n,_,f,g,C,ce,H),n.renderBufferDirect(g,null,C,ce,_,H),_.onAfterShadow(n,_,f,g,C,ce,H)}}}else if(D.visible){let N=A(_,D,b,w);_.onBeforeShadow(n,_,f,g,C,N,null),n.renderBufferDirect(g,null,C,N,_,null),_.onAfterShadow(n,_,f,g,C,N,null)}}let L=_.children;for(let C=0,D=L.length;C<D;C++)T(L[C],f,g,b,E,w)}function p(_){_.target.removeEventListener("dispose",p);for(let g in c){let b=c[g],E=_.target.uuid;E in b&&(b[E].dispose(),delete b[E])}}}function dv(n,e){function t(){let V=!1,O=new Jt,j=null,ue=new Jt(0,0,0,0);return{setMask:function(xe){j!==xe&&!V&&(n.colorMask(xe,xe,xe,xe),j=xe)},setLocked:function(xe){V=xe},setClear:function(xe,Me,Le,Qe,Se){Se===!0&&(xe*=Qe,Me*=Qe,Le*=Qe),O.set(xe,Me,Le,Qe),ue.equals(O)===!1&&(n.clearColor(xe,Me,Le,Qe),ue.copy(O))},reset:function(){V=!1,j=null,ue.set(-1,0,0,0)}}}function i(){let V=!1,O=!1,j=null,ue=null,xe=null;return{setReversed:function(Me){if(O!==Me){let Le=e.get("EXT_clip_control");Me?Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.ZERO_TO_ONE_EXT):Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.NEGATIVE_ONE_TO_ONE_EXT),O=Me;let Qe=xe;xe=null,this.setClear(Qe)}},getReversed:function(){return O},setTest:function(Me){Me?X(n.DEPTH_TEST):oe(n.DEPTH_TEST)},setMask:function(Me){j!==Me&&!V&&(n.depthMask(Me),j=Me)},setFunc:function(Me){if(O&&(Me=vd[Me]),ue!==Me){switch(Me){case Ja:n.depthFunc(n.NEVER);break;case Ka:n.depthFunc(n.ALWAYS);break;case ja:n.depthFunc(n.LESS);break;case Ns:n.depthFunc(n.LEQUAL);break;case $a:n.depthFunc(n.EQUAL);break;case Qa:n.depthFunc(n.GEQUAL);break;case el:n.depthFunc(n.GREATER);break;case tl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ue=Me}},setLocked:function(Me){V=Me},setClear:function(Me){xe!==Me&&(xe=Me,O&&(Me=1-Me),n.clearDepth(Me))},reset:function(){V=!1,j=null,ue=null,xe=null,O=!1}}}function r(){let V=!1,O=null,j=null,ue=null,xe=null,Me=null,Le=null,Qe=null,Se=null;return{setTest:function(Ze){V||(Ze?X(n.STENCIL_TEST):oe(n.STENCIL_TEST))},setMask:function(Ze){O!==Ze&&!V&&(n.stencilMask(Ze),O=Ze)},setFunc:function(Ze,nt,Ne){(j!==Ze||ue!==nt||xe!==Ne)&&(n.stencilFunc(Ze,nt,Ne),j=Ze,ue=nt,xe=Ne)},setOp:function(Ze,nt,Ne){(Me!==Ze||Le!==nt||Qe!==Ne)&&(n.stencilOp(Ze,nt,Ne),Me=Ze,Le=nt,Qe=Ne)},setLocked:function(Ze){V=Ze},setClear:function(Ze){Se!==Ze&&(n.clearStencil(Ze),Se=Ze)},reset:function(){V=!1,O=null,j=null,ue=null,xe=null,Me=null,Le=null,Qe=null,Se=null}}}let s=new t,o=new i,a=new r,l={},c=new WeakMap,h={},d={},u={},m=new WeakMap,v=[],M=null,x=!1,y=null,S=null,A=null,T=null,p=null,_=null,f=null,g=new rt(0,0,0),b=0,E=!1,w=null,R=null,L=null,C=null,D=null,N=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,G=0,H=n.getParameter(n.VERSION);H.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(H)[1]),U=G>=1):H.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),U=G>=2);let se=null,ce={},Ie=n.getParameter(n.SCISSOR_BOX),ke=n.getParameter(n.VIEWPORT),le=new Jt().fromArray(Ie),W=new Jt().fromArray(ke);function J(V,O,j,ue){let xe=new Uint8Array(4),Me=n.createTexture();n.bindTexture(V,Me),n.texParameteri(V,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(V,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Le=0;Le<j;Le++)V===n.TEXTURE_3D||V===n.TEXTURE_2D_ARRAY?n.texImage3D(O,0,n.RGBA,1,1,ue,0,n.RGBA,n.UNSIGNED_BYTE,xe):n.texImage2D(O+Le,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,xe);return Me}let Z={};Z[n.TEXTURE_2D]=J(n.TEXTURE_2D,n.TEXTURE_2D,1),Z[n.TEXTURE_CUBE_MAP]=J(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[n.TEXTURE_2D_ARRAY]=J(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Z[n.TEXTURE_3D]=J(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),X(n.DEPTH_TEST),o.setFunc(Ns),St(!1),kt(vh),X(n.CULL_FACE),ge(Qr);function X(V){h[V]!==!0&&(n.enable(V),h[V]=!0)}function oe(V){h[V]!==!1&&(n.disable(V),h[V]=!1)}function _e(V,O){return u[V]!==O?(n.bindFramebuffer(V,O),u[V]=O,V===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=O),V===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=O),!0):!1}function ve(V,O){let j=v,ue=!1;if(V){j=m.get(O),j===void 0&&(j=[],m.set(O,j));let xe=V.textures;if(j.length!==xe.length||j[0]!==n.COLOR_ATTACHMENT0){for(let Me=0,Le=xe.length;Me<Le;Me++)j[Me]=n.COLOR_ATTACHMENT0+Me;j.length=xe.length,ue=!0}}else j[0]!==n.BACK&&(j[0]=n.BACK,ue=!0);ue&&n.drawBuffers(j)}function B(V){return M!==V?(n.useProgram(V),M=V,!0):!1}let K={[es]:n.FUNC_ADD,[Gf]:n.FUNC_SUBTRACT,[Vf]:n.FUNC_REVERSE_SUBTRACT};K[Hf]=n.MIN,K[Wf]=n.MAX;let fe={[Xf]:n.ZERO,[Yf]:n.ONE,[qf]:n.SRC_COLOR,[bh]:n.SRC_ALPHA,[Qf]:n.SRC_ALPHA_SATURATE,[jf]:n.DST_COLOR,[Jf]:n.DST_ALPHA,[Zf]:n.ONE_MINUS_SRC_COLOR,[Sh]:n.ONE_MINUS_SRC_ALPHA,[$f]:n.ONE_MINUS_DST_COLOR,[Kf]:n.ONE_MINUS_DST_ALPHA,[ed]:n.CONSTANT_COLOR,[td]:n.ONE_MINUS_CONSTANT_COLOR,[nd]:n.CONSTANT_ALPHA,[id]:n.ONE_MINUS_CONSTANT_ALPHA};function ge(V,O,j,ue,xe,Me,Le,Qe,Se,Ze){if(V===Qr){x===!0&&(oe(n.BLEND),x=!1);return}if(x===!1&&(X(n.BLEND),x=!0),V!==Bf){if(V!==y||Ze!==E){if((S!==es||p!==es)&&(n.blendEquation(n.FUNC_ADD),S=es,p=es),Ze)switch(V){case Ks:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ar:n.blendFunc(n.ONE,n.ONE);break;case _h:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Mh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:ct("WebGLState: Invalid blending: ",V);break}else switch(V){case Ks:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ar:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case _h:ct("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Mh:ct("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ct("WebGLState: Invalid blending: ",V);break}A=null,T=null,_=null,f=null,g.set(0,0,0),b=0,y=V,E=Ze}return}xe=xe||O,Me=Me||j,Le=Le||ue,(O!==S||xe!==p)&&(n.blendEquationSeparate(K[O],K[xe]),S=O,p=xe),(j!==A||ue!==T||Me!==_||Le!==f)&&(n.blendFuncSeparate(fe[j],fe[ue],fe[Me],fe[Le]),A=j,T=ue,_=Me,f=Le),(Qe.equals(g)===!1||Se!==b)&&(n.blendColor(Qe.r,Qe.g,Qe.b,Se),g.copy(Qe),b=Se),y=V,E=!1}function We(V,O){V.side===on?oe(n.CULL_FACE):X(n.CULL_FACE);let j=V.side===An;O&&(j=!j),St(j),V.blending===Ks&&V.transparent===!1?ge(Qr):ge(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),o.setFunc(V.depthFunc),o.setTest(V.depthTest),o.setMask(V.depthWrite),s.setMask(V.colorWrite);let ue=V.stencilWrite;a.setTest(ue),ue&&(a.setMask(V.stencilWriteMask),a.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),a.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),re(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?X(n.SAMPLE_ALPHA_TO_COVERAGE):oe(n.SAMPLE_ALPHA_TO_COVERAGE)}function St(V){w!==V&&(V?n.frontFace(n.CW):n.frontFace(n.CCW),w=V)}function kt(V){V!==zf?(X(n.CULL_FACE),V!==R&&(V===vh?n.cullFace(n.BACK):V===kf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):oe(n.CULL_FACE),R=V}function st(V){V!==L&&(U&&n.lineWidth(V),L=V)}function re(V,O,j){V?(X(n.POLYGON_OFFSET_FILL),(C!==O||D!==j)&&(C=O,D=j,o.getReversed()&&(O=-O,j=-j),n.polygonOffset(O,j))):oe(n.POLYGON_OFFSET_FILL)}function Ve(V){V?X(n.SCISSOR_TEST):oe(n.SCISSOR_TEST)}function He(V){V===void 0&&(V=n.TEXTURE0+N-1),se!==V&&(n.activeTexture(V),se=V)}function ft(V,O,j){j===void 0&&(se===null?j=n.TEXTURE0+N-1:j=se);let ue=ce[j];ue===void 0&&(ue={type:void 0,texture:void 0},ce[j]=ue),(ue.type!==V||ue.texture!==O)&&(se!==j&&(n.activeTexture(j),se=j),n.bindTexture(V,O||Z[V]),ue.type=V,ue.texture=O)}function F(){let V=ce[se];V!==void 0&&V.type!==void 0&&(n.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function $t(){try{n.compressedTexImage2D(...arguments)}catch(V){ct("WebGLState:",V)}}function yt(){try{n.compressedTexImage3D(...arguments)}catch(V){ct("WebGLState:",V)}}function pt(){try{n.texSubImage2D(...arguments)}catch(V){ct("WebGLState:",V)}}function Re(){try{n.texSubImage3D(...arguments)}catch(V){ct("WebGLState:",V)}}function Qt(){try{n.compressedTexSubImage2D(...arguments)}catch(V){ct("WebGLState:",V)}}function et(){try{n.compressedTexSubImage3D(...arguments)}catch(V){ct("WebGLState:",V)}}function ot(){try{n.texStorage2D(...arguments)}catch(V){ct("WebGLState:",V)}}function z(){try{n.texStorage3D(...arguments)}catch(V){ct("WebGLState:",V)}}function P(){try{n.texImage2D(...arguments)}catch(V){ct("WebGLState:",V)}}function ee(){try{n.texImage3D(...arguments)}catch(V){ct("WebGLState:",V)}}function we(V){return d[V]!==void 0?d[V]:n.getParameter(V)}function me(V,O){d[V]!==O&&(n.pixelStorei(V,O),d[V]=O)}function Te(V){le.equals(V)===!1&&(n.scissor(V.x,V.y,V.z,V.w),le.copy(V))}function Pe(V){W.equals(V)===!1&&(n.viewport(V.x,V.y,V.z,V.w),W.copy(V))}function he(V,O){let j=c.get(O);j===void 0&&(j=new WeakMap,c.set(O,j));let ue=j.get(V);ue===void 0&&(ue=n.getUniformBlockIndex(O,V.name),n.uniformBlockBinding(O,ue,ue),j.set(V,ue))}function de(V,O,j){let xe=c.get(O).get(V);l[xe]!==j&&(n.bindBufferBase(n.UNIFORM_BUFFER,xe,j),l[xe]=j)}function Ae(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},d={},se=null,ce={},u={},l={},m=new WeakMap,v=[],M=null,x=!1,y=null,S=null,A=null,T=null,p=null,_=null,f=null,g=new rt(0,0,0),b=0,E=!1,w=null,R=null,L=null,C=null,D=null,le.set(0,0,n.canvas.width,n.canvas.height),W.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:X,disable:oe,bindFramebuffer:_e,drawBuffers:ve,useProgram:B,setBlending:ge,setMaterial:We,setFlipSided:St,setCullFace:kt,setLineWidth:st,setPolygonOffset:re,setScissorTest:Ve,activeTexture:He,bindTexture:ft,unbindTexture:F,compressedTexImage2D:$t,compressedTexImage3D:yt,texImage2D:P,texImage3D:ee,pixelStorei:me,getParameter:we,updateUBOMapping:he,uniformBlockBinding:de,texStorage2D:ot,texStorage3D:z,texSubImage2D:pt,texSubImage3D:Re,compressedTexSubImage2D:Qt,compressedTexSubImage3D:et,scissor:Te,viewport:Pe,reset:Ae}}function pv(n,e,t,i,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new vt,h=new WeakMap,d=new Set,u,m=new WeakMap,v=new Set,M=new FinalizationRegistry(z=>v.delete(z)),x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(z,P){return x?new OffscreenCanvas(z,P):Fs("canvas")}function S(z,P,ee){let we=1,me=ot(z);if((me.width>ee||me.height>ee)&&(we=ee/Math.max(me.width,me.height)),we<1)if(typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&z instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&z instanceof ImageBitmap||typeof VideoFrame<"u"&&z instanceof VideoFrame){let Te=Math.floor(we*me.width),Pe=Math.floor(we*me.height);u===void 0&&(u=y(Te,Pe));let he=P?y(Te,Pe):u;return he.width=Te,he.height=Pe,he.getContext("2d").drawImage(z,0,0,Te,Pe),at("WebGLRenderer: Texture has been resized from ("+me.width+"x"+me.height+") to ("+Te+"x"+Pe+")."),he}else return"data"in z&&at("WebGLRenderer: Image in DataTexture is too big ("+me.width+"x"+me.height+")."),z;return z}function A(z){return z.generateMipmaps}function T(z){n.generateMipmap(z)}function p(z){return z.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:z.isWebGL3DRenderTarget?n.TEXTURE_3D:z.isWebGLArrayRenderTarget||z.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function _(z,P,ee,we,me,Te=!1){if(z!==null){if(n[z]!==void 0)return n[z];at("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+z+"'")}let Pe;we&&(Pe=e.get("EXT_texture_norm16"),Pe||at("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let he=P;if(P===n.RED&&(ee===n.FLOAT&&(he=n.R32F),ee===n.HALF_FLOAT&&(he=n.R16F),ee===n.UNSIGNED_BYTE&&(he=n.R8),ee===n.UNSIGNED_SHORT&&Pe&&(he=Pe.R16_EXT),ee===n.SHORT&&Pe&&(he=Pe.R16_SNORM_EXT)),P===n.RED_INTEGER&&(ee===n.UNSIGNED_BYTE&&(he=n.R8UI),ee===n.UNSIGNED_SHORT&&(he=n.R16UI),ee===n.UNSIGNED_INT&&(he=n.R32UI),ee===n.BYTE&&(he=n.R8I),ee===n.SHORT&&(he=n.R16I),ee===n.INT&&(he=n.R32I)),P===n.RG&&(ee===n.FLOAT&&(he=n.RG32F),ee===n.HALF_FLOAT&&(he=n.RG16F),ee===n.UNSIGNED_BYTE&&(he=n.RG8),ee===n.UNSIGNED_SHORT&&Pe&&(he=Pe.RG16_EXT),ee===n.SHORT&&Pe&&(he=Pe.RG16_SNORM_EXT)),P===n.RG_INTEGER&&(ee===n.UNSIGNED_BYTE&&(he=n.RG8UI),ee===n.UNSIGNED_SHORT&&(he=n.RG16UI),ee===n.UNSIGNED_INT&&(he=n.RG32UI),ee===n.BYTE&&(he=n.RG8I),ee===n.SHORT&&(he=n.RG16I),ee===n.INT&&(he=n.RG32I)),P===n.RGB_INTEGER&&(ee===n.UNSIGNED_BYTE&&(he=n.RGB8UI),ee===n.UNSIGNED_SHORT&&(he=n.RGB16UI),ee===n.UNSIGNED_INT&&(he=n.RGB32UI),ee===n.BYTE&&(he=n.RGB8I),ee===n.SHORT&&(he=n.RGB16I),ee===n.INT&&(he=n.RGB32I)),P===n.RGBA_INTEGER&&(ee===n.UNSIGNED_BYTE&&(he=n.RGBA8UI),ee===n.UNSIGNED_SHORT&&(he=n.RGBA16UI),ee===n.UNSIGNED_INT&&(he=n.RGBA32UI),ee===n.BYTE&&(he=n.RGBA8I),ee===n.SHORT&&(he=n.RGBA16I),ee===n.INT&&(he=n.RGBA32I)),P===n.RGB&&(ee===n.UNSIGNED_SHORT&&Pe&&(he=Pe.RGB16_EXT),ee===n.SHORT&&Pe&&(he=Pe.RGB16_SNORM_EXT),ee===n.UNSIGNED_INT_5_9_9_9_REV&&(he=n.RGB9_E5),ee===n.UNSIGNED_INT_10F_11F_11F_REV&&(he=n.R11F_G11F_B10F)),P===n.RGBA){let de=Te?Eo:Rt.getTransfer(me);ee===n.FLOAT&&(he=n.RGBA32F),ee===n.HALF_FLOAT&&(he=n.RGBA16F),ee===n.UNSIGNED_BYTE&&(he=de===Ot?n.SRGB8_ALPHA8:n.RGBA8),ee===n.UNSIGNED_SHORT&&Pe&&(he=Pe.RGBA16_EXT),ee===n.SHORT&&Pe&&(he=Pe.RGBA16_SNORM_EXT),ee===n.UNSIGNED_SHORT_4_4_4_4&&(he=n.RGBA4),ee===n.UNSIGNED_SHORT_5_5_5_1&&(he=n.RGB5_A1)}return(he===n.R16F||he===n.R32F||he===n.RG16F||he===n.RG32F||he===n.RGBA16F||he===n.RGBA32F)&&e.get("EXT_color_buffer_float"),he}function f(z,P){let ee;return z?P===null||P===Ei||P===ns?ee=n.DEPTH24_STENCIL8:P===ui?ee=n.DEPTH32F_STENCIL8:P===$s&&(ee=n.DEPTH24_STENCIL8,at("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):P===null||P===Ei||P===ns?ee=n.DEPTH_COMPONENT24:P===ui?ee=n.DEPTH_COMPONENT32F:P===$s&&(ee=n.DEPTH_COMPONENT16),ee}function g(z,P){return A(z)===!0||z.isFramebufferTexture&&z.minFilter!==Sn&&z.minFilter!==Tn?Math.log2(Math.max(P.width,P.height))+1:z.mipmaps.length>0?z.mipmaps.length:z.isCompressedTexture&&Array.isArray(z.image)?P.mipmaps.length:1}function b(z){let P=new WeakRef(z);i.get(z).__ref=P,v.add(P),M.register(z,P,P)}function E(z){let P=i.get(z).__ref;P!==void 0&&(v.delete(P),M.unregister(P))}function w(z){L(z.target)}function R(z){C(z.target)}function L(z){z.removeEventListener("dispose",w),E(z),N(z),z.isVideoTexture&&h.delete(z),z.isHTMLTexture&&d.delete(z)}function C(z){z.removeEventListener("dispose",R),E(z),G(z)}function D(){for(let z of v){let P=z.deref();P!==void 0&&(P.isRenderTarget===!0?C(P):L(P))}v.clear(),d.clear()}function N(z){let P=i.get(z);if(P.__webglInit===void 0)return;let ee=z.source,we=m.get(ee);if(we){let me=we[P.__cacheKey];me.usedTimes--,me.usedTimes===0&&U(z),Object.keys(we).length===0&&m.delete(ee)}i.remove(z)}function U(z){let P=i.get(z);n.deleteTexture(P.__webglTexture);let ee=z.source,we=m.get(ee);delete we[P.__cacheKey],o.memory.textures--}function G(z){let P=i.get(z);P.__depthDisposeCallback&&P.__depthDisposeCallback();let ee=z.depthTexture;if(ee&&ee.renderTarget===z&&L(ee),z.isWebGLCubeRenderTarget)for(let me=0;me<6;me++){if(Array.isArray(P.__webglFramebuffer[me]))for(let Te=0;Te<P.__webglFramebuffer[me].length;Te++)n.deleteFramebuffer(P.__webglFramebuffer[me][Te]);else n.deleteFramebuffer(P.__webglFramebuffer[me]);P.__webglDepthbuffer&&n.deleteRenderbuffer(P.__webglDepthbuffer[me])}else{if(Array.isArray(P.__webglFramebuffer))for(let me=0;me<P.__webglFramebuffer.length;me++)n.deleteFramebuffer(P.__webglFramebuffer[me]);else n.deleteFramebuffer(P.__webglFramebuffer);if(P.__webglDepthbuffer&&n.deleteRenderbuffer(P.__webglDepthbuffer),P.__webglMultisampledFramebuffer&&n.deleteFramebuffer(P.__webglMultisampledFramebuffer),P.__webglColorRenderbuffer)for(let me=0;me<P.__webglColorRenderbuffer.length;me++)P.__webglColorRenderbuffer[me]&&n.deleteRenderbuffer(P.__webglColorRenderbuffer[me]);P.__webglDepthRenderbuffer&&n.deleteRenderbuffer(P.__webglDepthRenderbuffer)}let we=z.textures;for(let me=0,Te=we.length;me<Te;me++){let Pe=i.get(we[me]);Pe.__webglTexture&&(n.deleteTexture(Pe.__webglTexture),o.memory.textures--),i.remove(we[me])}i.remove(z)}let H=0;function se(){H=0}function ce(){return H}function Ie(z){H=z}function ke(){let z=H;return z>=r.maxTextures&&at("WebGLTextures: Trying to use "+(z+1)+" texture units while this GPU supports only "+r.maxTextures),H+=1,z}function le(z){let P=[];return P.push(z.wrapS),P.push(z.wrapT),P.push(z.wrapR||0),P.push(z.magFilter),P.push(z.minFilter),P.push(z.anisotropy),P.push(z.internalFormat),P.push(z.format),P.push(z.type),P.push(z.generateMipmaps),P.push(z.mipmapsAutoUpdate),P.push(z.premultiplyAlpha),P.push(z.flipY),P.push(z.unpackAlignment),P.push(z.colorSpace),P.join()}function W(z,P){let ee=i.get(z);if(z.isVideoTexture&&Qt(z),z.isRenderTargetTexture===!1&&z.isExternalTexture!==!0&&z.version>0&&ee.__version!==z.version){let we=z.image;if(we===null)at("WebGLRenderer: Texture marked for update but no image data found.");else if(we.complete===!1)at("WebGLRenderer: Texture marked for update but image is incomplete");else{We(ee,z,P);return}}else z.isExternalTexture&&(ee.__webglTexture=z.sourceTexture?z.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,ee.__webglTexture,n.TEXTURE0+P)}function J(z,P){let ee=i.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&ee.__version!==z.version){We(ee,z,P);return}else z.isExternalTexture&&(ee.__webglTexture=z.sourceTexture?z.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,ee.__webglTexture,n.TEXTURE0+P)}function Z(z,P){let ee=i.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&ee.__version!==z.version){We(ee,z,P);return}t.bindTexture(n.TEXTURE_3D,ee.__webglTexture,n.TEXTURE0+P)}function X(z,P){let ee=i.get(z);if(z.version>0&&ee.__version!==z.version){St(ee,z,P);return}t.bindTexture(n.TEXTURE_CUBE_MAP,ee.__webglTexture,n.TEXTURE0+P)}let oe={[Sr]:n.REPEAT,[Ni]:n.CLAMP_TO_EDGE,[wr]:n.MIRRORED_REPEAT},_e={[Sn]:n.NEAREST,[od]:n.NEAREST_MIPMAP_NEAREST,[Yo]:n.NEAREST_MIPMAP_LINEAR,[Tn]:n.LINEAR,[Al]:n.LINEAR_MIPMAP_NEAREST,[lr]:n.LINEAR_MIPMAP_LINEAR},ve={[hd]:n.NEVER,[Bh]:n.ALWAYS,[ud]:n.LESS,[kh]:n.LEQUAL,[fd]:n.EQUAL,[Oh]:n.GEQUAL,[dd]:n.GREATER,[pd]:n.NOTEQUAL};function B(z,P){if(P.type===ui&&e.has("OES_texture_float_linear")===!1&&(P.magFilter===Tn||P.magFilter===Al||P.magFilter===Yo||P.magFilter===lr||P.minFilter===Tn||P.minFilter===Al||P.minFilter===Yo||P.minFilter===lr)&&at("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(z,n.TEXTURE_WRAP_S,oe[P.wrapS]),n.texParameteri(z,n.TEXTURE_WRAP_T,oe[P.wrapT]),(z===n.TEXTURE_3D||z===n.TEXTURE_2D_ARRAY)&&n.texParameteri(z,n.TEXTURE_WRAP_R,oe[P.wrapR]),n.texParameteri(z,n.TEXTURE_MAG_FILTER,_e[P.magFilter]),n.texParameteri(z,n.TEXTURE_MIN_FILTER,_e[P.minFilter]),P.compareFunction&&(n.texParameteri(z,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(z,n.TEXTURE_COMPARE_FUNC,ve[P.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(P.magFilter===Sn||P.minFilter!==Yo&&P.minFilter!==lr||P.type===ui&&e.has("OES_texture_float_linear")===!1)return;if(P.anisotropy>1||i.get(P).__currentAnisotropy){let ee=e.get("EXT_texture_filter_anisotropic");n.texParameterf(z,ee.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(P.anisotropy,r.getMaxAnisotropy())),i.get(P).__currentAnisotropy=P.anisotropy}}}function K(z,P){let ee=!1;z.__webglInit===void 0&&(z.__webglInit=!0,P.addEventListener("dispose",w),b(P));let we=P.source,me=m.get(we);me===void 0&&(me={},m.set(we,me));let Te=le(P);if(Te!==z.__cacheKey){me[Te]===void 0&&(me[Te]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,ee=!0),me[Te].usedTimes++;let Pe=me[z.__cacheKey];Pe!==void 0&&(me[z.__cacheKey].usedTimes--,Pe.usedTimes===0&&U(P)),z.__cacheKey=Te,z.__webglTexture=me[Te].texture}return ee}function fe(z,P,ee){return Math.floor(Math.floor(z/ee)/P)}function ge(z,P,ee,we){let Te=z.updateRanges;if(Te.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,P.width,P.height,ee,we,P.data);else{Te.sort((V,O)=>V.start-O.start);let Pe=0;for(let V=1;V<Te.length;V++){let O=Te[Pe],j=Te[V],ue=O.start+O.count,xe=fe(j.start,P.width,4),Me=fe(O.start,P.width,4);j.start<=ue+1&&xe===Me&&fe(j.start+j.count-1,P.width,4)===xe?O.count=Math.max(O.count,j.start+j.count-O.start):(++Pe,Te[Pe]=j)}Te.length=Pe+1;let he=t.getParameter(n.UNPACK_ROW_LENGTH),de=t.getParameter(n.UNPACK_SKIP_PIXELS),Ae=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,P.width);for(let V=0,O=Te.length;V<O;V++){let j=Te[V],ue=Math.floor(j.start/4),xe=Math.ceil(j.count/4),Me=ue%P.width,Le=Math.floor(ue/P.width),Qe=xe,Se=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Me),t.pixelStorei(n.UNPACK_SKIP_ROWS,Le),t.texSubImage2D(n.TEXTURE_2D,0,Me,Le,Qe,Se,ee,we,P.data)}z.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,he),t.pixelStorei(n.UNPACK_SKIP_PIXELS,de),t.pixelStorei(n.UNPACK_SKIP_ROWS,Ae)}}function We(z,P,ee){let we=n.TEXTURE_2D;(P.isDataArrayTexture||P.isCompressedArrayTexture)&&(we=n.TEXTURE_2D_ARRAY),P.isData3DTexture&&(we=n.TEXTURE_3D);let me=K(z,P),Te=P.source;t.bindTexture(we,z.__webglTexture,n.TEXTURE0+ee);let Pe=i.get(Te);if(Te.version!==Pe.__version||me===!0){if(t.activeTexture(n.TEXTURE0+ee),(typeof ImageBitmap<"u"&&P.image instanceof ImageBitmap)===!1){let Se=Rt.getPrimaries(Rt.workingColorSpace),Ze=P.colorSpace===hr?null:Rt.getPrimaries(P.colorSpace),nt=P.colorSpace===hr||Se===Ze?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,P.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt)}t.pixelStorei(n.UNPACK_ALIGNMENT,P.unpackAlignment);let de=S(P.image,!1,r.maxTextureSize);de=et(P,de);let Ae=s.convert(P.format,P.colorSpace),V=s.convert(P.type),O=_(P.internalFormat,Ae,V,P.normalized,P.colorSpace,P.isVideoTexture);B(we,P);let j,ue=P.mipmaps,xe=P.isVideoTexture!==!0,Me=Pe.__version===void 0||me===!0,Le=Te.dataReady,Qe=g(P,de);if(P.isDepthTexture)O=f(P.format===cr,P.type),Me&&(xe?t.texStorage2D(n.TEXTURE_2D,1,O,de.width,de.height):t.texImage2D(n.TEXTURE_2D,0,O,de.width,de.height,0,Ae,V,null));else if(P.isDataTexture)if(ue.length>0){xe&&Me&&t.texStorage2D(n.TEXTURE_2D,Qe,O,ue[0].width,ue[0].height);for(let Se=0,Ze=ue.length;Se<Ze;Se++)j=ue[Se],xe?Le&&t.texSubImage2D(n.TEXTURE_2D,Se,0,0,j.width,j.height,Ae,V,j.data):t.texImage2D(n.TEXTURE_2D,Se,O,j.width,j.height,0,Ae,V,j.data);P.generateMipmaps=!1}else xe?(Me&&t.texStorage2D(n.TEXTURE_2D,Qe,O,de.width,de.height),Le&&ge(P,de,Ae,V)):t.texImage2D(n.TEXTURE_2D,0,O,de.width,de.height,0,Ae,V,de.data);else if(P.isCompressedTexture)if(P.isCompressedArrayTexture){xe&&Me&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Qe,O,ue[0].width,ue[0].height,de.depth);for(let Se=0,Ze=ue.length;Se<Ze;Se++)if(j=ue[Se],P.format!==Ri)if(Ae!==null)if(xe){if(Le)if(P.layerUpdates.size>0){let nt=qh(j.width,j.height,P.format,P.type);for(let Ne of P.layerUpdates){let Bt=j.data.subarray(Ne*nt/j.data.BYTES_PER_ELEMENT,(Ne+1)*nt/j.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Se,0,0,Ne,j.width,j.height,1,Ae,Bt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Se,0,0,0,j.width,j.height,de.depth,Ae,j.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Se,O,j.width,j.height,de.depth,0,j.data,0,0);else at("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else xe?Le&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,Se,0,0,0,j.width,j.height,de.depth,Ae,V,j.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Se,O,j.width,j.height,de.depth,0,Ae,V,j.data);P.layerUpdates.size>0&&P.clearLayerUpdates()}else{xe&&Me&&t.texStorage2D(n.TEXTURE_2D,Qe,O,ue[0].width,ue[0].height);for(let Se=0,Ze=ue.length;Se<Ze;Se++)j=ue[Se],P.format!==Ri?Ae!==null?xe?Le&&t.compressedTexSubImage2D(n.TEXTURE_2D,Se,0,0,j.width,j.height,Ae,j.data):t.compressedTexImage2D(n.TEXTURE_2D,Se,O,j.width,j.height,0,j.data):at("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):xe?Le&&t.texSubImage2D(n.TEXTURE_2D,Se,0,0,j.width,j.height,Ae,V,j.data):t.texImage2D(n.TEXTURE_2D,Se,O,j.width,j.height,0,Ae,V,j.data)}else if(P.isDataArrayTexture)if(xe){if(Me&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Qe,O,de.width,de.height,de.depth),Le)if(P.layerUpdates.size>0){let Se=qh(de.width,de.height,P.format,P.type);for(let Ze of P.layerUpdates){let nt=de.data.subarray(Ze*Se/de.data.BYTES_PER_ELEMENT,(Ze+1)*Se/de.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ze,de.width,de.height,1,Ae,V,nt)}P.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,de.width,de.height,de.depth,Ae,V,de.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,O,de.width,de.height,de.depth,0,Ae,V,de.data);else if(P.isData3DTexture)xe?(Me&&t.texStorage3D(n.TEXTURE_3D,Qe,O,de.width,de.height,de.depth),Le&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,de.width,de.height,de.depth,Ae,V,de.data)):t.texImage3D(n.TEXTURE_3D,0,O,de.width,de.height,de.depth,0,Ae,V,de.data);else if(P.isFramebufferTexture){if(Me)if(xe)t.texStorage2D(n.TEXTURE_2D,Qe,O,de.width,de.height);else{let Se=de.width,Ze=de.height;for(let nt=0;nt<Qe;nt++)t.texImage2D(n.TEXTURE_2D,nt,O,Se,Ze,0,Ae,V,null),Se>>=1,Ze>>=1}}else if(P.isHTMLTexture){if("texElementImage2D"in n){let Se=n.canvas;if(Se.hasAttribute("layoutsubtree")||Se.setAttribute("layoutsubtree","true"),de.parentNode!==Se){Se.appendChild(de),d.add(P),Se.onpaint=Ze=>{let nt=Ze.changedElements;for(let Ne of d)nt.includes(Ne.image)&&(Ne.needsUpdate=!0)},Se.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,de);else{let nt=n.RGBA,Ne=n.RGBA,Bt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,nt,Ne,Bt,de)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ue.length>0){if(xe&&Me){let Se=ot(ue[0]);t.texStorage2D(n.TEXTURE_2D,Qe,O,Se.width,Se.height)}for(let Se=0,Ze=ue.length;Se<Ze;Se++)j=ue[Se],xe?Le&&t.texSubImage2D(n.TEXTURE_2D,Se,0,0,Ae,V,j):t.texImage2D(n.TEXTURE_2D,Se,O,Ae,V,j);P.generateMipmaps=!1}else if(xe){if(Me){let Se=ot(de);t.texStorage2D(n.TEXTURE_2D,Qe,O,Se.width,Se.height)}Le&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ae,V,de)}else t.texImage2D(n.TEXTURE_2D,0,O,Ae,V,de);A(P)&&P.mipmapsAutoUpdate===!0&&T(we),Pe.__version=Te.version,P.onUpdate&&P.onUpdate(P)}z.__version=P.version}function St(z,P,ee){if(P.image.length!==6)return;let we=K(z,P),me=P.source;t.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture,n.TEXTURE0+ee);let Te=i.get(me);if(me.version!==Te.__version||we===!0){t.activeTexture(n.TEXTURE0+ee);let Pe=Rt.getPrimaries(Rt.workingColorSpace),he=P.colorSpace===hr?null:Rt.getPrimaries(P.colorSpace),de=P.colorSpace===hr||Pe===he?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,P.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,P.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,de);let Ae=P.isCompressedTexture||P.image[0].isCompressedTexture,V=P.image[0]&&P.image[0].isDataTexture,O=[];for(let Ne=0;Ne<6;Ne++)!Ae&&!V?O[Ne]=S(P.image[Ne],!0,r.maxCubemapSize):O[Ne]=V?P.image[Ne].image:P.image[Ne],O[Ne]=et(P,O[Ne]);let j=O[0],ue=s.convert(P.format,P.colorSpace),xe=s.convert(P.type),Me=_(P.internalFormat,ue,xe,P.normalized,P.colorSpace),Le=P.isVideoTexture!==!0,Qe=Te.__version===void 0||we===!0,Se=me.dataReady,Ze=g(P,j);B(n.TEXTURE_CUBE_MAP,P);let nt;if(P.isDepthTexture){if(Me=f(P.format===cr,P.type),Qe)if(Le)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,Me,j.width,j.height);else for(let Ne=0;Ne<6;Ne++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,Me,j.width,j.height,0,ue,xe,null)}else if(Ae){Le&&Qe&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ze,Me,j.width,j.height);for(let Ne=0;Ne<6;Ne++){nt=O[Ne].mipmaps;for(let Bt=0;Bt<nt.length;Bt++){let vn=nt[Bt];P.format!==Ri?ue!==null?Le?Se&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,Bt,0,0,vn.width,vn.height,ue,vn.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,Bt,Me,vn.width,vn.height,0,vn.data):at("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Le?Se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,Bt,0,0,vn.width,vn.height,ue,xe,vn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,Bt,Me,vn.width,vn.height,0,ue,xe,vn.data)}}}else{if(nt=P.mipmaps,Le&&Qe){nt.length>0&&Ze++;let Ne=ot(O[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ze,Me,Ne.width,Ne.height)}for(let Ne=0;Ne<6;Ne++)if(V){Le?Se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,0,0,O[Ne].width,O[Ne].height,ue,xe,O[Ne].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,Me,O[Ne].width,O[Ne].height,0,ue,xe,O[Ne].data);for(let Bt=0;Bt<nt.length;Bt++){let dr=nt[Bt].image[Ne].image;Le?Se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,Bt+1,0,0,dr.width,dr.height,ue,xe,dr.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,Bt+1,Me,dr.width,dr.height,0,ue,xe,dr.data)}}else{Le?Se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,0,0,ue,xe,O[Ne]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,Me,ue,xe,O[Ne]);for(let Bt=0;Bt<nt.length;Bt++){let vn=nt[Bt];Le?Se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,Bt+1,0,0,ue,xe,vn.image[Ne]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,Bt+1,Me,ue,xe,vn.image[Ne])}}}A(P)&&P.mipmapsAutoUpdate===!0&&T(n.TEXTURE_CUBE_MAP),Te.__version=me.version,P.onUpdate&&P.onUpdate(P)}z.__version=P.version}function kt(z,P,ee,we,me,Te){let Pe=s.convert(ee.format,ee.colorSpace),he=s.convert(ee.type),de=_(ee.internalFormat,Pe,he,ee.normalized,ee.colorSpace),Ae=i.get(P),V=i.get(ee);if(V.__renderTarget=P,!Ae.__hasExternalTextures){let O=Math.max(1,P.width>>Te),j=Math.max(1,P.height>>Te);me===n.TEXTURE_3D||me===n.TEXTURE_2D_ARRAY?t.texImage3D(me,Te,de,O,j,P.depth,0,Pe,he,null):t.texImage2D(me,Te,de,O,j,0,Pe,he,null)}t.bindFramebuffer(n.FRAMEBUFFER,z),Re(P)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,we,me,V.__webglTexture,0,pt(P)):(me===n.TEXTURE_2D||me>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&me<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,we,me,V.__webglTexture,Te),t.bindFramebuffer(n.FRAMEBUFFER,null)}function st(z,P,ee){if(n.bindRenderbuffer(n.RENDERBUFFER,z),P.depthBuffer){let we=P.depthTexture,me=we&&we.isDepthTexture?we.type:null,Te=f(P.stencilBuffer,me),Pe=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Re(P)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,pt(P),Te,P.width,P.height):ee?n.renderbufferStorageMultisample(n.RENDERBUFFER,pt(P),Te,P.width,P.height):n.renderbufferStorage(n.RENDERBUFFER,Te,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Pe,n.RENDERBUFFER,z)}else{let we=P.textures;for(let me=0;me<we.length;me++){let Te=we[me],Pe=s.convert(Te.format,Te.colorSpace),he=s.convert(Te.type),de=_(Te.internalFormat,Pe,he,Te.normalized,Te.colorSpace);Re(P)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,pt(P),de,P.width,P.height):ee?n.renderbufferStorageMultisample(n.RENDERBUFFER,pt(P),de,P.width,P.height):n.renderbufferStorage(n.RENDERBUFFER,de,P.width,P.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function re(z,P,ee){let we=P.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,z),!(P.depthTexture&&P.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let me=i.get(P.depthTexture);me.__renderTarget=P;let Te=we?P.depthTexture.image[0]:P.depthTexture.image;(!me.__webglTexture||Te.width!==P.width||Te.height!==P.height)&&(Te.width=P.width,Te.height=P.height,P.depthTexture.needsUpdate=!0),we?X(P.depthTexture,0):W(P.depthTexture,0);let Pe=me.__webglTexture,he=pt(P),de=we?n.TEXTURE_CUBE_MAP_POSITIVE_X+ee:n.TEXTURE_2D,Ae=P.depthTexture.format===cr?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(P.depthTexture.format===ir)Re(P)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Ae,de,Pe,0,he):n.framebufferTexture2D(n.FRAMEBUFFER,Ae,de,Pe,0);else if(P.depthTexture.format===cr)Re(P)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Ae,de,Pe,0,he):n.framebufferTexture2D(n.FRAMEBUFFER,Ae,de,Pe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ve(z){let P=i.get(z),ee=z.isWebGLCubeRenderTarget===!0;if(P.__boundDepthTexture!==z.depthTexture){let we=z.depthTexture;if(P.__depthDisposeCallback&&P.__depthDisposeCallback(),we){let me=()=>{delete P.__boundDepthTexture,delete P.__depthDisposeCallback,we.removeEventListener("dispose",me)};we.addEventListener("dispose",me),P.__depthDisposeCallback=me}P.__boundDepthTexture=we}if(z.depthTexture&&!P.__autoAllocateDepthBuffer)if(ee)for(let we=0;we<6;we++)re(P.__webglFramebuffer[we],z,we);else z.texture.mipmaps.length>0?re(P.__webglFramebuffer[0],z,0):re(P.__webglFramebuffer,z,0);else if(ee){P.__webglDepthbuffer=[];for(let we=0;we<6;we++)if(t.bindFramebuffer(n.FRAMEBUFFER,P.__webglFramebuffer[we]),P.__webglDepthbuffer[we]===void 0)P.__webglDepthbuffer[we]=n.createRenderbuffer(),st(P.__webglDepthbuffer[we],z,!1);else{let me=z.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Te=P.__webglDepthbuffer[we];n.bindRenderbuffer(n.RENDERBUFFER,Te),n.framebufferRenderbuffer(n.FRAMEBUFFER,me,n.RENDERBUFFER,Te)}}else if(z.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,P.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,P.__webglFramebuffer),P.__webglDepthbuffer===void 0)P.__webglDepthbuffer=n.createRenderbuffer(),st(P.__webglDepthbuffer,z,!1);else{let me=z.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Te=P.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Te),n.framebufferRenderbuffer(n.FRAMEBUFFER,me,n.RENDERBUFFER,Te)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function He(z,P,ee){let we=i.get(z);P!==void 0&&kt(we.__webglFramebuffer,z,z.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),ee!==void 0&&Ve(z)}function ft(z){let P=z.texture,ee=i.get(z),we=i.get(P);z.addEventListener("dispose",R),b(z);let me=z.textures,Te=z.isWebGLCubeRenderTarget===!0,Pe=me.length>1;if(Pe||(we.__webglTexture===void 0&&(we.__webglTexture=n.createTexture()),we.__version=P.version,o.memory.textures++),Te){ee.__webglFramebuffer=[];for(let he=0;he<6;he++)if(P.mipmaps.length>0){ee.__webglFramebuffer[he]=[];for(let de=0;de<P.mipmaps.length;de++)ee.__webglFramebuffer[he][de]=n.createFramebuffer()}else ee.__webglFramebuffer[he]=n.createFramebuffer()}else{if(P.mipmaps.length>0){ee.__webglFramebuffer=[];for(let he=0;he<P.mipmaps.length;he++)ee.__webglFramebuffer[he]=n.createFramebuffer()}else ee.__webglFramebuffer=n.createFramebuffer();if(Pe)for(let he=0,de=me.length;he<de;he++){let Ae=i.get(me[he]);Ae.__webglTexture===void 0&&(Ae.__webglTexture=n.createTexture(),o.memory.textures++)}if(z.samples>0&&Re(z)===!1){ee.__webglMultisampledFramebuffer=n.createFramebuffer(),ee.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,ee.__webglMultisampledFramebuffer);for(let he=0;he<me.length;he++){let de=me[he];ee.__webglColorRenderbuffer[he]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,ee.__webglColorRenderbuffer[he]);let Ae=s.convert(de.format,de.colorSpace),V=s.convert(de.type),O=_(de.internalFormat,Ae,V,de.normalized,de.colorSpace,z.isXRRenderTarget===!0),j=pt(z);n.renderbufferStorageMultisample(n.RENDERBUFFER,j,O,z.width,z.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+he,n.RENDERBUFFER,ee.__webglColorRenderbuffer[he])}n.bindRenderbuffer(n.RENDERBUFFER,null),z.depthBuffer&&(ee.__webglDepthRenderbuffer=n.createRenderbuffer(),st(ee.__webglDepthRenderbuffer,z,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Te){t.bindTexture(n.TEXTURE_CUBE_MAP,we.__webglTexture),B(n.TEXTURE_CUBE_MAP,P);for(let he=0;he<6;he++)if(P.mipmaps.length>0)for(let de=0;de<P.mipmaps.length;de++)kt(ee.__webglFramebuffer[he][de],z,P,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+he,de);else kt(ee.__webglFramebuffer[he],z,P,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+he,0);A(P)?T(n.TEXTURE_CUBE_MAP):P.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,P.mipmaps.length-1),t.unbindTexture()}else if(Pe){for(let he=0,de=me.length;he<de;he++){let Ae=me[he],V=i.get(Ae),O=n.TEXTURE_2D;(z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(O=z.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(O,V.__webglTexture),B(O,Ae),kt(ee.__webglFramebuffer,z,Ae,n.COLOR_ATTACHMENT0+he,O,0),A(Ae)&&T(O)}t.unbindTexture()}else{let he=n.TEXTURE_2D;if((z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(he=z.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(he,we.__webglTexture),B(he,P),P.mipmaps.length>0)for(let de=0;de<P.mipmaps.length;de++)kt(ee.__webglFramebuffer[de],z,P,n.COLOR_ATTACHMENT0,he,de);else kt(ee.__webglFramebuffer,z,P,n.COLOR_ATTACHMENT0,he,0);A(P)?T(he):P.mipmaps.length>0&&n.texParameteri(he,n.TEXTURE_MAX_LEVEL,P.mipmaps.length-1),t.unbindTexture()}z.depthBuffer&&Ve(z)}function F(z){let P=z.textures;for(let ee=0,we=P.length;ee<we;ee++){let me=P[ee];if(A(me)&&me.mipmapsAutoUpdate===!0){let Te=p(z),Pe=i.get(me).__webglTexture;t.bindTexture(Te,Pe),T(Te),t.unbindTexture()}}}let $t=[];function yt(z){if(z.samples>0){if(Re(z)===!1){let P=z.textures,ee=z.width,we=z.height,me=n.COLOR_BUFFER_BIT,Te=z.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Pe=i.get(z),he=P.length>1;if(he)for(let Ae=0;Ae<P.length;Ae++)t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ae,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ae,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),z.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let Ae=0;Ae<P.length;Ae++){if(z.resolveDepthBuffer&&(z.depthBuffer&&(me|=n.DEPTH_BUFFER_BIT),z.stencilBuffer&&z.resolveStencilBuffer&&(me|=n.STENCIL_BUFFER_BIT)),he){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Pe.__webglColorRenderbuffer[Ae]);let V=i.get(P[Ae]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,V,0)}n.blitFramebuffer(0,0,ee,we,0,0,ee,we,me,n.NEAREST),l===!0&&($t.length=0,$t.push(n.COLOR_ATTACHMENT0+Ae),z.depthBuffer&&z.storeMultisampledDepthBuffer===!1&&$t.push(Te),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,$t))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),he)for(let Ae=0;Ae<P.length;Ae++){t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ae,n.RENDERBUFFER,Pe.__webglColorRenderbuffer[Ae]);let V=i.get(P[Ae]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ae,n.TEXTURE_2D,V,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer)}else if(z.depthBuffer&&z.storeMultisampledDepthBuffer===!1&&l){let P=z.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[P])}}}function pt(z){return Math.min(r.maxSamples,z.samples)}function Re(z){let P=i.get(z);return z.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&P.__useRenderToTexture!==!1}function Qt(z){let P=o.render.frame;h.get(z)!==P&&(h.set(z,P),z.update())}function et(z,P){let ee=z.colorSpace,we=z.format,me=z.type;return z.isCompressedTexture===!0||z.isVideoTexture===!0||ee!==Ao&&ee!==hr&&(Rt.getTransfer(ee)===Ot?(we!==Ri||me!==qn)&&at("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ct("WebGLTextures: Unsupported texture color space:",ee)),P}function ot(z){return typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement?(c.width=z.naturalWidth||z.width,c.height=z.naturalHeight||z.height):typeof VideoFrame<"u"&&z instanceof VideoFrame?(c.width=z.displayWidth,c.height=z.displayHeight):(c.width=z.width,c.height=z.height),c}this.allocateTextureUnit=ke,this.resetTextureUnits=se,this.getTextureUnits=ce,this.setTextureUnits=Ie,this.setTexture2D=W,this.setTexture2DArray=J,this.setTexture3D=Z,this.setTextureCube=X,this.rebindTextures=He,this.setupRenderTarget=ft,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=yt,this.setupDepthRenderbuffer=Ve,this.setupFrameBufferTexture=kt,this.useMultisampledRTT=Re,this.dispose=D}function mv(n,e){function t(i,r=hr){let s,o=Rt.getTransfer(r);if(i===qn)return n.UNSIGNED_BYTE;if(i===Cl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Rl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Nh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Uh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Lh)return n.BYTE;if(i===Dh)return n.SHORT;if(i===$s)return n.UNSIGNED_SHORT;if(i===El)return n.INT;if(i===Ei)return n.UNSIGNED_INT;if(i===ui)return n.FLOAT;if(i===Ci)return n.HALF_FLOAT;if(i===Fh)return n.ALPHA;if(i===zh)return n.RGB;if(i===Ri)return n.RGBA;if(i===ir)return n.DEPTH_COMPONENT;if(i===cr)return n.DEPTH_STENCIL;if(i===Qs)return n.RED;if(i===Pl)return n.RED_INTEGER;if(i===Dr)return n.RG;if(i===Il)return n.RG_INTEGER;if(i===Ll)return n.RGBA_INTEGER;if(i===qo||i===Zo||i===Jo||i===Ko)if(o===Ot)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===qo)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Zo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Jo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ko)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===qo)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Zo)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Jo)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ko)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Dl||i===Nl||i===Ul||i===Fl)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Dl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Nl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ul)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Fl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===zl||i===kl||i===Ol||i===Bl||i===Gl||i===jo||i===Vl)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===zl||i===kl)return o===Ot?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Ol)return o===Ot?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===Bl)return s.COMPRESSED_R11_EAC;if(i===Gl)return s.COMPRESSED_SIGNED_R11_EAC;if(i===jo)return s.COMPRESSED_RG11_EAC;if(i===Vl)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Hl||i===Wl||i===Xl||i===Yl||i===ql||i===Zl||i===Jl||i===Kl||i===jl||i===$l||i===Ql||i===ec||i===tc||i===nc)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Hl)return o===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Wl)return o===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Xl)return o===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Yl)return o===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ql)return o===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Zl)return o===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Jl)return o===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Kl)return o===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===jl)return o===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===$l)return o===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ql)return o===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ec)return o===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===tc)return o===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===nc)return o===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ic||i===rc||i===sc)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===ic)return o===Ot?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===rc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===sc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===oc||i===ac||i===$o||i===lc)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===oc)return s.COMPRESSED_RED_RGTC1_EXT;if(i===ac)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===$o)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===lc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ns?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var gv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,xv=`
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

}`,au=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Fo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new mn({vertexShader:gv,fragmentShader:xv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Nt(new Vn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},lu=class extends Ui{constructor(e,t){super();let i=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,u=null,m=null,v=null,M=typeof XRWebGLBinding<"u",x=new au,y={},S=t.getContextAttributes(),A=null,T=null,p=[],_=[],f=new vt,g=null,b=null,E=new bn;E.viewport=new Jt;let w=new bn;w.viewport=new Jt;let R=[E,w],L=new bl,C=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(le){let W=p[le];return W===void 0&&(W=new Os,p[le]=W),W.getTargetRaySpace()},this.getControllerGrip=function(le){let W=p[le];return W===void 0&&(W=new Os,p[le]=W),W.getGripSpace()},this.getHand=function(le){let W=p[le];return W===void 0&&(W=new Os,p[le]=W),W.getHandSpace()};function N(le){let W=_.indexOf(le.inputSource);if(W===-1)return;let J=p[W];J!==void 0&&(J.update(le.inputSource,le.frame,c||o),J.dispatchEvent({type:le.type,data:le.inputSource}))}function U(){r.removeEventListener("select",N),r.removeEventListener("selectstart",N),r.removeEventListener("selectend",N),r.removeEventListener("squeeze",N),r.removeEventListener("squeezestart",N),r.removeEventListener("squeezeend",N),r.removeEventListener("end",U),r.removeEventListener("inputsourceschange",G);for(let le=0;le<p.length;le++){let W=_[le];W!==null&&(_[le]=null,p[le].disconnect(W))}C=null,D=null,x.reset();for(let le in y)delete y[le];if(e.setRenderTarget(A),m=null,u=null,d=null,r=null,T=null,ke.stop(),i.isPresenting=!1,e.setPixelRatio(g),e.setSize(f.width,f.height,!1),b!==null){let le=b.camera;le.fov=b.fov,le.zoom=b.zoom,le.updateProjectionMatrix(),b=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(le){s=le,i.isPresenting===!0&&at("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(le){a=le,i.isPresenting===!0&&at("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(le){c=le},this.getBaseLayer=function(){return u!==null?u:m},this.getBinding=function(){return d===null&&M&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return v},this.getSession=function(){return r},this.setSession=async function(le){if(r=le,r!==null){if(A=e.getRenderTarget(),r.addEventListener("select",N),r.addEventListener("selectstart",N),r.addEventListener("selectend",N),r.addEventListener("squeeze",N),r.addEventListener("squeezestart",N),r.addEventListener("squeezeend",N),r.addEventListener("end",U),r.addEventListener("inputsourceschange",G),S.xrCompatible!==!0&&await t.makeXRCompatible(),g=e.getPixelRatio(),e.getSize(f),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let J=null,Z=null,X=null;S.depth&&(X=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,J=S.stencil?cr:ir,Z=S.stencil?ns:Ei);let oe={colorFormat:t.RGBA8,depthFormat:X,scaleFactor:s};d=this.getBinding(),u=d.createProjectionLayer(oe),r.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),T=new Gn(u.textureWidth,u.textureHeight,{format:Ri,type:qn,depthTexture:new or(u.textureWidth,u.textureHeight,Z,void 0,void 0,void 0,void 0,void 0,void 0,J),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let J={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:s};m=new XRWebGLLayer(r,t,J),r.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),T=new Gn(m.framebufferWidth,m.framebufferHeight,{format:Ri,type:qn,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),ke.setContext(r),ke.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function G(le){for(let W=0;W<le.removed.length;W++){let J=le.removed[W],Z=_.indexOf(J);Z>=0&&(_[Z]=null,p[Z].disconnect(J))}for(let W=0;W<le.added.length;W++){let J=le.added[W],Z=_.indexOf(J);if(Z===-1){for(let oe=0;oe<p.length;oe++)if(oe>=_.length){_.push(J),Z=oe;break}else if(_[oe]===null){_[oe]=J,Z=oe;break}if(Z===-1)break}let X=p[Z];X&&X.connect(J)}}function H(le,W){W===null?le.matrixWorld.copy(le.matrix):le.matrixWorld.multiplyMatrices(W.matrixWorld,le.matrix),le.matrixWorldInverse.copy(le.matrixWorld).invert()}this.updateCamera=function(le){if(r===null)return;let W=le.near,J=le.far;x.texture!==null&&(x.depthNear>0&&(W=x.depthNear),x.depthFar>0&&(J=x.depthFar)),L.near=w.near=E.near=W,L.far=w.far=E.far=J,(C!==L.near||D!==L.far)&&(r.updateRenderState({depthNear:L.near,depthFar:L.far}),C=L.near,D=L.far),L.layers.mask=le.layers.mask|6,E.layers.mask=L.layers.mask&-5,w.layers.mask=L.layers.mask&-3;let Z=le.parent,X=L.cameras;H(L,Z);for(let oe=0;oe<X.length;oe++)H(X[oe],Z);L.projectionMatrix.copy(E.projectionMatrix),L.projectionMatrixInverse.copy(E.projectionMatrixInverse),b===null&&le.isPerspectiveCamera&&(b={camera:le,fov:le.fov,zoom:le.zoom}),se(le,L,Z)};function se(le,W,J){J===null?le.matrix.copy(W.matrixWorld):(le.matrix.copy(J.matrixWorld),le.matrix.invert(),le.matrix.multiply(W.matrixWorld)),le.matrix.decompose(le.position,le.quaternion,le.scale),le.updateMatrixWorld(!0),le.projectionMatrix.copy(W.projectionMatrix),le.projectionMatrixInverse.copy(W.projectionMatrixInverse),le.isPerspectiveCamera&&(le.fov=il*2*Math.atan(1/le.projectionMatrix.elements[5]),le.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(u===null&&m===null))return l},this.setFoveation=function(le){l=le,u!==null&&(u.fixedFoveation=le),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=le)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(L)},this.getCameraTexture=function(le){return y[le]};let ce=null;function Ie(le,W){if(h=W.getViewerPose(c||o),v=W,h!==null){let J=h.views;m!==null&&(e.setRenderTargetFramebuffer(T,m.framebuffer),e.setRenderTarget(T));let Z=!1;J.length!==L.cameras.length&&(L.cameras.length=0,Z=!0);for(let ve=0;ve<J.length;ve++){let B=J[ve],K=null;if(m!==null)K=m.getViewport(B);else{let ge=d.getViewSubImage(u,B);K=ge.viewport,ve===0&&(e.setRenderTargetTextures(T,ge.colorTexture,ge.depthStencilTexture),e.setRenderTarget(T))}let fe=R[ve];fe===void 0&&(fe=new bn,fe.layers.enable(ve),fe.viewport=new Jt,R[ve]=fe),fe.matrix.fromArray(B.transform.matrix),fe.matrix.decompose(fe.position,fe.quaternion,fe.scale),fe.projectionMatrix.fromArray(B.projectionMatrix),fe.projectionMatrixInverse.copy(fe.projectionMatrix).invert(),fe.viewport.set(K.x,K.y,K.width,K.height),ve===0&&(L.matrix.copy(fe.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Z===!0&&L.cameras.push(fe)}let X=r.enabledFeatures;if(X&&X.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&M){d=i.getBinding();let ve=d.getDepthInformation(J[0]);ve&&ve.isValid&&ve.texture&&x.init(ve,r.renderState)}if(X&&X.includes("camera-access")&&M){e.state.unbindTexture(),d=i.getBinding();for(let ve=0;ve<J.length;ve++){let B=J[ve].camera;if(B){let K=y[B];K||(K=new Fo,y[B]=K);let fe=d.getCameraImage(B);K.sourceTexture=fe}}}}for(let J=0;J<p.length;J++){let Z=_[J],X=p[J];Z!==null&&X!==void 0&&X.update(Z,W,c||o)}ce&&ce(le,W),W.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:W}),v=null}let ke=new Yd;ke.setAnimationLoop(Ie),this.setAnimationLoop=function(le){ce=le},this.dispose=function(){}}},yv=new Ht,np=new ut;np.set(-1,0,0,0,1,0,0,0,1);function vv(n,e){function t(x,y){x.matrixAutoUpdate===!0&&x.updateMatrix(),y.value.copy(x.matrix)}function i(x,y){y.color.getRGB(x.fogColor.value,Wh(n)),y.isFog?(x.fogNear.value=y.near,x.fogFar.value=y.far):y.isFogExp2&&(x.fogDensity.value=y.density)}function r(x,y,S,A,T){y.isNodeMaterial?y.uniformsNeedUpdate=!1:y.isMeshBasicMaterial?s(x,y):y.isMeshLambertMaterial?(s(x,y),y.envMap&&(x.envMapIntensity.value=y.envMapIntensity)):y.isMeshToonMaterial?(s(x,y),d(x,y)):y.isMeshPhongMaterial?(s(x,y),h(x,y),y.envMap&&(x.envMapIntensity.value=y.envMapIntensity)):y.isMeshStandardMaterial?(s(x,y),u(x,y),y.isMeshPhysicalMaterial&&m(x,y,T)):y.isMeshMatcapMaterial?(s(x,y),v(x,y)):y.isMeshDepthMaterial?s(x,y):y.isMeshDistanceMaterial?(s(x,y),M(x,y)):y.isMeshNormalMaterial?s(x,y):y.isLineBasicMaterial?(o(x,y),y.isLineDashedMaterial&&a(x,y)):y.isPointsMaterial?l(x,y,S,A):y.isSpriteMaterial?c(x,y):y.isShadowMaterial?(x.color.value.copy(y.color),x.opacity.value=y.opacity):y.isShaderMaterial&&(y.uniformsNeedUpdate=!1)}function s(x,y){x.opacity.value=y.opacity,y.color&&x.diffuse.value.copy(y.color),y.emissive&&x.emissive.value.copy(y.emissive).multiplyScalar(y.emissiveIntensity),y.map&&(x.map.value=y.map,t(y.map,x.mapTransform)),y.alphaMap&&(x.alphaMap.value=y.alphaMap,t(y.alphaMap,x.alphaMapTransform)),y.bumpMap&&(x.bumpMap.value=y.bumpMap,t(y.bumpMap,x.bumpMapTransform),x.bumpScale.value=y.bumpScale,y.side===An&&(x.bumpScale.value*=-1)),y.normalMap&&(x.normalMap.value=y.normalMap,t(y.normalMap,x.normalMapTransform),x.normalScale.value.copy(y.normalScale),y.side===An&&x.normalScale.value.negate()),y.displacementMap&&(x.displacementMap.value=y.displacementMap,t(y.displacementMap,x.displacementMapTransform),x.displacementScale.value=y.displacementScale,x.displacementBias.value=y.displacementBias),y.emissiveMap&&(x.emissiveMap.value=y.emissiveMap,t(y.emissiveMap,x.emissiveMapTransform)),y.specularMap&&(x.specularMap.value=y.specularMap,t(y.specularMap,x.specularMapTransform)),y.alphaTest>0&&(x.alphaTest.value=y.alphaTest);let S=e.get(y),A=S.envMap,T=S.envMapRotation;A&&(x.envMap.value=A,x.envMapRotation.value.setFromMatrix4(yv.makeRotationFromEuler(T)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(np),x.reflectivity.value=y.reflectivity,x.ior.value=y.ior,x.refractionRatio.value=y.refractionRatio),y.lightMap&&(x.lightMap.value=y.lightMap,x.lightMapIntensity.value=y.lightMapIntensity,t(y.lightMap,x.lightMapTransform)),y.aoMap&&(x.aoMap.value=y.aoMap,x.aoMapIntensity.value=y.aoMapIntensity,t(y.aoMap,x.aoMapTransform))}function o(x,y){x.diffuse.value.copy(y.color),x.opacity.value=y.opacity,y.map&&(x.map.value=y.map,t(y.map,x.mapTransform))}function a(x,y){x.dashSize.value=y.dashSize,x.totalSize.value=y.dashSize+y.gapSize,x.scale.value=y.scale}function l(x,y,S,A){x.diffuse.value.copy(y.color),x.opacity.value=y.opacity,x.size.value=y.size*S,x.scale.value=A*.5,y.map&&(x.map.value=y.map,t(y.map,x.uvTransform)),y.alphaMap&&(x.alphaMap.value=y.alphaMap,t(y.alphaMap,x.alphaMapTransform)),y.alphaTest>0&&(x.alphaTest.value=y.alphaTest)}function c(x,y){x.diffuse.value.copy(y.color),x.opacity.value=y.opacity,x.rotation.value=y.rotation,y.map&&(x.map.value=y.map,t(y.map,x.mapTransform)),y.alphaMap&&(x.alphaMap.value=y.alphaMap,t(y.alphaMap,x.alphaMapTransform)),y.alphaTest>0&&(x.alphaTest.value=y.alphaTest)}function h(x,y){x.specular.value.copy(y.specular),x.shininess.value=Math.max(y.shininess,1e-4)}function d(x,y){y.gradientMap&&(x.gradientMap.value=y.gradientMap)}function u(x,y){x.metalness.value=y.metalness,y.metalnessMap&&(x.metalnessMap.value=y.metalnessMap,t(y.metalnessMap,x.metalnessMapTransform)),x.roughness.value=y.roughness,y.roughnessMap&&(x.roughnessMap.value=y.roughnessMap,t(y.roughnessMap,x.roughnessMapTransform)),y.envMap&&(x.envMapIntensity.value=y.envMapIntensity)}function m(x,y,S){x.ior.value=y.ior,y.diffuseRoughness>0&&(x.diffuseRoughness.value=y.diffuseRoughness,y.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=y.diffuseRoughnessMap,t(y.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),y.sheen>0&&(x.sheenColor.value.copy(y.sheenColor).multiplyScalar(y.sheen),x.sheenRoughness.value=y.sheenRoughness,y.sheenColorMap&&(x.sheenColorMap.value=y.sheenColorMap,t(y.sheenColorMap,x.sheenColorMapTransform)),y.sheenRoughnessMap&&(x.sheenRoughnessMap.value=y.sheenRoughnessMap,t(y.sheenRoughnessMap,x.sheenRoughnessMapTransform))),y.clearcoat>0&&(x.clearcoat.value=y.clearcoat,x.clearcoatRoughness.value=y.clearcoatRoughness,y.clearcoatMap&&(x.clearcoatMap.value=y.clearcoatMap,t(y.clearcoatMap,x.clearcoatMapTransform)),y.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=y.clearcoatRoughnessMap,t(y.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),y.clearcoatNormalMap&&(x.clearcoatNormalMap.value=y.clearcoatNormalMap,t(y.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(y.clearcoatNormalScale),y.side===An&&x.clearcoatNormalScale.value.negate())),y.dispersion>0&&(x.dispersion.value=y.dispersion),y.retroreflectivity>0&&(x.retroreflectivity.value=y.retroreflectivity),y.iridescence>0&&(x.iridescence.value=y.iridescence,x.iridescenceIOR.value=y.iridescenceIOR,x.iridescenceThicknessMinimum.value=y.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=y.iridescenceThicknessMaximum,y.iridescenceMap&&(x.iridescenceMap.value=y.iridescenceMap,t(y.iridescenceMap,x.iridescenceMapTransform)),y.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=y.iridescenceThicknessMap,t(y.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),y.transmission>0&&(x.transmission.value=y.transmission,x.transmissionSamplerMap.value=S.texture,x.transmissionSamplerSize.value.set(S.width,S.height),y.transmissionMap&&(x.transmissionMap.value=y.transmissionMap,t(y.transmissionMap,x.transmissionMapTransform)),x.thickness.value=y.thickness,y.thicknessMap&&(x.thicknessMap.value=y.thicknessMap,t(y.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=y.attenuationDistance,x.attenuationColor.value.copy(y.attenuationColor)),y.anisotropy>0&&(x.anisotropyVector.value.set(y.anisotropy*Math.cos(y.anisotropyRotation),y.anisotropy*Math.sin(y.anisotropyRotation)),y.anisotropyMap&&(x.anisotropyMap.value=y.anisotropyMap,t(y.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=y.specularIntensity,x.specularColor.value.copy(y.specularColor),y.specularColorMap&&(x.specularColorMap.value=y.specularColorMap,t(y.specularColorMap,x.specularColorMapTransform)),y.specularIntensityMap&&(x.specularIntensityMap.value=y.specularIntensityMap,t(y.specularIntensityMap,x.specularIntensityMapTransform))}function v(x,y){y.matcap&&(x.matcap.value=y.matcap)}function M(x,y){let S=e.get(y).light;x.referencePosition.value.setFromMatrixPosition(S.matrixWorld),x.nearDistance.value=S.shadow.camera.near,x.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function _v(n,e,t,i){let r={},s={};function o(S,A){let T=A.program;i.uniformBlockBinding(S,T,r[S.id])}function a(S,A){let T=r[S.id];T===void 0&&(v(S),T=l(S),r[S.id]=T,S.addEventListener("dispose",x));let p=A.program;i.updateUBOMapping(S,p);let _=e.render.frame;s[S.id]!==_&&(c(S),s[S.id]=_)}function l(S){let A=n.createBuffer(),T=S.__size,p=S.usage;return n.bindBuffer(n.UNIFORM_BUFFER,A),n.bufferData(n.UNIFORM_BUFFER,T,p),n.bindBuffer(n.UNIFORM_BUFFER,null),A}function c(S){let A=r[S.id],T=S.uniforms,p=S.__cache;n.bindBuffer(n.UNIFORM_BUFFER,A);for(let _=0,f=T.length;_<f;_++){let g=T[_];if(Array.isArray(g))for(let b=0,E=g.length;b<E;b++)h(g[b],_,b,p);else h(g,_,0,p)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(S,A,T,p){if(u(S,A,T,p)===!0){let _=S.__offset,f=S.value;if(Array.isArray(f)){let g=0;for(let b=0;b<f.length;b++){let E=f[b],w=M(E,!0);d(E,S.__data,g),g+=w.storage/Float32Array.BYTES_PER_ELEMENT}}else d(f,S.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,_,S.__data)}}function d(S,A,T){typeof S=="number"||typeof S=="boolean"?A[T]=S:S.isMatrix3?(A[T]=S.elements[0],A[T+1]=S.elements[1],A[T+2]=S.elements[2],A[T+3]=0,A[T+4]=S.elements[3],A[T+5]=S.elements[4],A[T+6]=S.elements[5],A[T+7]=0,A[T+8]=S.elements[6],A[T+9]=S.elements[7],A[T+10]=S.elements[8],A[T+11]=0):ArrayBuffer.isView(S)?A.set(S.subarray(0,A.length-T),T):S.toArray(A,T)}function u(S,A,T,p){let _=S.value,f=A+"_"+T;if(Array.isArray(_)){p[f]===void 0&&(p[f]=[]);let g=p[f],b=!1;for(let E=0;E<_.length;E++)m(_[E],g,E)===!0&&(b=!0);return b}return m(_,p,f)}function m(S,A,T){if(A[T]===void 0)return typeof S=="number"||typeof S=="boolean"?A[T]=S:ArrayBuffer.isView(S)?A[T]=S.slice():A[T]=S.clone(),!0;{let p=A[T];if(typeof S=="number"||typeof S=="boolean"){if(p!==S)return A[T]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(p.equals(S)===!1)return p.copy(S),!0}}return!1}function v(S){let A=S.uniforms,T=0,p=16;for(let f=0,g=A.length;f<g;f++){let b=Array.isArray(A[f])?A[f]:[A[f]];for(let E=0,w=b.length;E<w;E++){let R=b[E],L=Array.isArray(R.value)?R.value:[R.value],C=Array.isArray(A[f])||Array.isArray(R.value),D=T;for(let U=0,G=L.length;U<G;U++){let H=L[U],se=M(H,C),ce=T%p,Ie=ce%se.boundary,ke=ce+Ie;T+=Ie,ke!==0&&p-ke<se.storage&&(T+=p-ke),U===0&&(D=T),T+=se.storage}let N=R.type==="int"?Int32Array:R.type==="uint"?Uint32Array:Float32Array;R.__data=new N((T-D)/Float32Array.BYTES_PER_ELEMENT),R.__offset=D}}let _=T%p;return _>0&&(T+=p-_),S.__size=T,S.__cache={},this}function M(S,A){let T={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(T.boundary=4,T.storage=4):S.isVector2?(T.boundary=8,T.storage=8):S.isVector3||S.isColor?(T.boundary=16,T.storage=12):S.isVector4?(T.boundary=16,T.storage=16):S.isMatrix3?(T.boundary=16,T.storage=48):S.isMatrix4?(T.boundary=16,T.storage=64):S.isTexture?at("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(T.boundary=16,T.storage=S.byteLength):at("WebGLRenderer: Unsupported uniform value type.",S),A===!0&&(T.boundary=16,T.storage=Math.ceil(T.storage/16)*16),T}function x(S){let A=S.target;A.removeEventListener("dispose",x),n.deleteBuffer(r[A.id]),delete r[A.id],delete s[A.id]}function y(){for(let S in r)n.deleteBuffer(r[S]);r={},s={}}return{bind:o,update:a,dispose:y}}var Mv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Vi=null;function bv(){return Vi===null&&(Vi=new Zr(Mv,16,16,Dr,Ci),Vi.name="DFG_LUT",Vi.minFilter=Tn,Vi.magFilter=Tn,Vi.wrapS=Ni,Vi.wrapT=Ni,Vi.generateMipmaps=!1,Vi.needsUpdate=!0),Vi}var fc=class{constructor(e={}){let{canvas:t=gd(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:m=qn}=e;this.isWebGLRenderer=!0;let v;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=i.getContextAttributes().alpha}else v=o;let M=m,x=new Set([Ll,Il,Pl]),y=new Set([qn,Ei,$s,ns,Cl,Rl]),S=new Uint32Array(4),A=new Int32Array(4),T={textures:[],min:[],max:[],resolution:[]},p=null,_=null,f=[],g=[],b=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Gi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,w=!1,R=null,L=null,C=null,D=null;this._outputColorSpace=rn;let N=0,U=0,G=null,H=-1,se=null,ce=new Jt,Ie=new Jt,ke=null,le=new rt(0),W=0,J=t.width,Z=t.height,X=1,oe=null,_e=null,ve=new Jt(0,0,J,Z),B=new Jt(0,0,J,Z),K=!1,fe=new Tr,ge=new al,We=!1,St=!1,kt=new Ht,st=new $,re=new Jt,Ve={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},He=!1;function ft(){return G===null?X:1}let F=i;function $t(I,Y){return t.getContext(I,Y)}let yt,pt,Re,Qt,et,ot,z,P,ee,we,me,Te,Pe,he,de,Ae,V,O,j,ue,xe,Me,Le;try{let I={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Ze,!1),t.addEventListener("webglcontextrestored",nt,!1),t.addEventListener("webglcontextcreationerror",Ne,!1),F===null){let Y="webgl2";if(F=$t(Y,I),F===null)throw $t(Y)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Qe()}catch(I){throw t.removeEventListener("webglcontextlost",Ze,!1),t.removeEventListener("webglcontextrestored",nt,!1),t.removeEventListener("webglcontextcreationerror",Ne,!1),ct("WebGLRenderer: "+I.message),I}function Qe(){yt=new Dx(F),yt.init(),xe=new mv(F,yt),pt=new bx(F,yt,e,xe),Re=new dv(F,yt),pt.reversedDepthBuffer&&u&&Re.buffers.depth.setReversed(!0),L=F.createFramebuffer(),C=F.createFramebuffer(),D=F.createFramebuffer(),Qt=new Fx(F),et=new Qy,ot=new pv(F,yt,Re,et,pt,xe,Qt),z=new Lx(E),P=new k0(F),Me=new _x(F,P),ee=new Nx(F,P,Qt,Me),we=new kx(F,ee,P,Me,Qt),O=new zx(F,pt,ot),de=new Sx(et),me=new $y(E,z,yt,pt,Me,de),Te=new vv(E,et),Pe=new tv,he=new av(yt),V=new vx(E,z,Re,we,v,l),Ae=new fv(E,we,pt),Le=new _v(F,Qt,pt,Re),j=new Mx(F,yt,Qt),ue=new Ux(F,yt,Qt),Qt.programs=me.programs,E.capabilities=pt,E.extensions=yt,E.properties=et,E.renderLists=Pe,E.shadowMap=Ae,E.state=Re,E.info=Qt}M!==qn&&(b=new Bx(M,t.width,t.height,a,r,s));let Se=new lu(E,F);this.xr=Se,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let I=yt.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=yt.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(I){I!==void 0&&(X=I,this.setSize(J,Z,!1))},this.getSize=function(I){return I.set(J,Z)},this.setSize=function(I,Y,ae=!0){if(Se.isPresenting){at("WebGLRenderer: Can't change size while VR device is presenting.");return}J=I,Z=Y,t.width=Math.floor(I*X),t.height=Math.floor(Y*X),ae===!0&&(t.style.width=I+"px",t.style.height=Y+"px"),b!==null&&b.setSize(t.width,t.height),this.setViewport(0,0,I,Y)},this.getDrawingBufferSize=function(I){return I.set(J*X,Z*X).floor()},this.setDrawingBufferSize=function(I,Y,ae){J=I,Z=Y,X=ae,t.width=Math.floor(I*ae),t.height=Math.floor(Y*ae),this.setViewport(0,0,I,Y)},this.setEffects=function(I){if(M===qn){ct("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(I){for(let Y=0;Y<I.length;Y++)if(I[Y].isOutputPass===!0){at("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}b.setEffects(I||[])},this.getCurrentViewport=function(I){return I.copy(ce)},this.getViewport=function(I){return I.copy(ve)},this.setViewport=function(I,Y,ae,ne){I.isVector4?ve.set(I.x,I.y,I.z,I.w):ve.set(I,Y,ae,ne),Re.viewport(ce.copy(ve).multiplyScalar(ft()).round())},this.getScissor=function(I){return I.copy(B)},this.setScissor=function(I,Y,ae,ne){I.isVector4?B.set(I.x,I.y,I.z,I.w):B.set(I,Y,ae,ne),Re.scissor(Ie.copy(B).multiplyScalar(ft()).round())},this.getScissorTest=function(){return K},this.setScissorTest=function(I){Re.setScissorTest(K=I)},this.setOpaqueSort=function(I){oe=I},this.setTransparentSort=function(I){_e=I},this.getClearColor=function(I){return I.copy(V.getClearColor())},this.setClearColor=function(){V.setClearColor(...arguments)},this.getClearAlpha=function(){return V.getClearAlpha()},this.setClearAlpha=function(){V.setClearAlpha(...arguments)},this.clear=function(I=!0,Y=!0,ae=!0){let ne=0;if(I){let ie=!1;if(G!==null){let Ue=G.texture.format;ie=x.has(Ue)}if(ie){let Ue=G.texture.type,Xe=y.has(Ue),De=V.getClearColor(),Be=V.getClearAlpha(),$e=De.r,mt=De.g,Et=De.b;Xe?(S[0]=$e,S[1]=mt,S[2]=Et,S[3]=Be,F.clearBufferuiv(F.COLOR,0,S)):(A[0]=$e,A[1]=mt,A[2]=Et,A[3]=Be,F.clearBufferiv(F.COLOR,0,A))}else ne|=F.COLOR_BUFFER_BIT}Y&&(ne|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ae&&(ne|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ne!==0&&F.clear(ne)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(I){I.setRenderer(this),R=I},this.dispose=function(){t.removeEventListener("webglcontextlost",Ze,!1),t.removeEventListener("webglcontextrestored",nt,!1),t.removeEventListener("webglcontextcreationerror",Ne,!1),V.dispose(),Pe.dispose(),he.dispose(),ot.dispose(),et.dispose(),z.dispose(),we.dispose(),ee.dispose(),Me.dispose(),Le.dispose(),me.dispose(),Se.dispose(),Se.removeEventListener("sessionstart",Lu),Se.removeEventListener("sessionend",Du),Br.stop()};function Ze(I){I.preventDefault(),Vh("WebGLRenderer: Context Lost."),w=!0}function nt(){Vh("WebGLRenderer: Context Restored."),w=!1;let I=Qt.autoReset,Y=Ae.enabled,ae=Ae.autoUpdate,ne=Ae.needsUpdate,ie=Ae.type;Qe(),Qt.autoReset=I,Ae.enabled=Y,Ae.autoUpdate=ae,Ae.needsUpdate=ne,Ae.type=ie}function Ne(I){ct("WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function Bt(I){let Y=I.target;Y.removeEventListener("dispose",Bt),vn(Y)}function vn(I){dr(I),et.remove(I)}function dr(I){let Y=et.get(I).programs;Y!==void 0&&(Y.forEach(function(ae){me.releaseProgram(ae)}),I.isShaderMaterial&&me.releaseShaderCache(I))}this.renderBufferDirect=function(I,Y,ae,ne,ie,Ue){Y===null&&(Y=Ve);let Xe=ie.isMesh&&ie.matrixWorld.determinantAffine()<0,De=Bm(I,Y,ae,ne,ie);Re.setMaterial(ne,Xe);let Be=ae.index,$e=1;if(ne.wireframe===!0){if(Be=ee.getWireframeAttribute(ae),Be===void 0)return;$e=2}let mt=ae.drawRange,Et=ae.attributes.position,Ye=mt.start*$e,Ct=(mt.start+mt.count)*$e;Ue!==null&&(Ye=Math.max(Ye,Ue.start*$e),Ct=Math.min(Ct,(Ue.start+Ue.count)*$e)),Be!==null?(Ye=Math.max(Ye,0),Ct=Math.min(Ct,Be.count)):Et!=null&&(Ye=Math.max(Ye,0),Ct=Math.min(Ct,Et.count));let ln=Ct-Ye;if(ln<0||ln===1/0)return;Me.setup(ie,ne,De,ae,Be);let Xt,Wt=j;if(Be!==null&&(Xt=P.get(Be),Wt=ue,Wt.setIndex(Xt)),ie.isMesh)ne.wireframe===!0?(Re.setLineWidth(ne.wireframeLinewidth*ft()),Wt.setMode(F.LINES)):Wt.setMode(F.TRIANGLES);else if(ie.isLine){let Pn=ne.linewidth;Pn===void 0&&(Pn=1),Re.setLineWidth(Pn*ft()),ie.isLineSegments?Wt.setMode(F.LINES):ie.isLineLoop?Wt.setMode(F.LINE_LOOP):Wt.setMode(F.LINE_STRIP)}else ie.isPoints?Wt.setMode(F.POINTS):ie.isSprite&&Wt.setMode(F.TRIANGLES);if(ie.isBatchedMesh)if(yt.get("WEBGL_multi_draw"))Wt.renderMultiDraw(ie._multiDrawStarts,ie._multiDrawCounts,ie._multiDrawCount);else{let Pn=ie._multiDrawStarts,qe=ie._multiDrawCounts,kn=ie._multiDrawCount,Ft=Be?P.get(Be).bytesPerElement:1,Gr=et.get(ne).currentProgram.getUniforms();for(let In=0;In<kn;In++)Gr.setValue(F,"_gl_DrawID",In),Wt.render(Pn[In]/Ft,qe[In])}else if(ie.isInstancedMesh)Wt.renderInstances(Ye,ln,ie.count);else if(ae.isInstancedBufferGeometry){let Pn=ae._maxInstanceCount!==void 0?ae._maxInstanceCount:1/0,qe=Math.min(ae.instanceCount,Pn);Wt.renderInstances(Ye,ln,qe)}else Wt.render(Ye,ln)};function Iu(I,Y,ae,ne){R!==null&&I.isNodeMaterial&&R.setObject(ne,I),We===!0&&de.setState(I,ae,!1),I.transparent===!0&&I.side===on&&I.forceSinglePass===!1?(I.side=An,I.needsUpdate=!0,xo(I,Y,ne),I.side=Lr,I.needsUpdate=!0,xo(I,Y,ne),I.side=on):xo(I,Y,ne)}this.compile=function(I,Y,ae=null){ae===null&&(ae=I),R!==null&&R.renderStart(I,Y,ae),_=he.get(ae),_.init(Y),g.push(_),ae.traverseVisible(function(ie){ie.isLight&&ie.layers.test(Y.layers)&&(_.pushLight(ie),ie.castShadow&&_.pushShadow(ie))}),I!==ae&&I.traverseVisible(function(ie){ie.isLight&&ie.layers.test(Y.layers)&&(_.pushLight(ie),ie.castShadow&&_.pushShadow(ie))}),_.setupLights(),R!==null&&R.updateLights(_.state.lightsArray),St=this.localClippingEnabled,We=de.init(this.clippingPlanes,St),We===!0&&de.setGlobalState(this.clippingPlanes,Y),R!==null&&Ae.render(_.state.shadowsArray,ae,Y);let ne=new Set;return I.traverse(function(ie){if(!(ie.isMesh||ie.isPoints||ie.isLine||ie.isSprite))return;let Ue=ie.material;if(Ue)if(Array.isArray(Ue))for(let Xe=0;Xe<Ue.length;Xe++){let De=Ue[Xe];Iu(De,ae,Y,ie),ne.add(De)}else Iu(Ue,ae,Y,ie),ne.add(Ue)}),_=g.pop(),R!==null&&R.renderEnd(),ne},this.compileAsync=function(I,Y,ae=null){let ne=this.compile(I,Y,ae);return new Promise(ie=>{function Ue(){if(ne.forEach(function(Xe){let Be=et.get(Xe).currentProgram;(Be===void 0||Be.isReady())&&ne.delete(Xe)}),ne.size===0){ie(I);return}setTimeout(Ue,10)}yt.get("KHR_parallel_shader_compile")!==null?Ue():setTimeout(Ue,10)})};let Nc=null;function km(I){Nc&&Nc(I)}function Lu(){Br.stop()}function Du(){Br.start()}let Br=new Yd;Br.setAnimationLoop(km),typeof self<"u"&&Br.setContext(self),this.setAnimationLoop=function(I){Nc=I,Se.setAnimationLoop(I),I===null?Br.stop():Br.start()},Se.addEventListener("sessionstart",Lu),Se.addEventListener("sessionend",Du),this.render=function(I,Y){if(Y!==void 0&&Y.isCamera!==!0){ct("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;R!==null&&R.renderStart(I,Y);let ae=Se.enabled===!0&&Se.isPresenting===!0,ne=b!==null&&(G===null||ae)&&b.begin(E,G);if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),Se.enabled===!0&&Se.isPresenting===!0&&(b===null||b.isCompositing()===!1)&&(Se.cameraAutoUpdate===!0&&Se.updateCamera(Y),Y=Se.getCamera()),I.isScene===!0&&I.onBeforeRender(E,I,Y,G),_=he.get(I,g.length),_.init(Y),_.state.textureUnits=ot.getTextureUnits(),g.push(_),kt.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),Y.isArrayCamera?ge.setFromArrayCamera(Y):fe.setFromProjectionMatrix(kt,ci,Y.reversedDepth),St=this.localClippingEnabled,We=de.init(this.clippingPlanes,St),p=Pe.get(I,f.length),p.init(),f.push(p),this.info.render.frame++,Se.enabled===!0&&Se.isPresenting===!0){let Xe=E.xr.getDepthSensingMesh();Xe!==null&&Uc(Xe,Y,-1/0,E.sortObjects)}Uc(I,Y,0,E.sortObjects),p.finish(),R!==null&&R.updateLights(_.state.lightsArray),E.sortObjects===!0&&p.sort(oe,_e),He=Se.enabled===!1||Se.isPresenting===!1||Se.hasDepthSensing()===!1,He&&V.addToRenderList(p,I),this.info.autoReset===!0&&this.info.reset(),We===!0&&de.beginShadows();let ie=_.state.shadowsArray;if(Ae.render(ie,I,Y),We===!0&&de.endShadows(),(ne&&b.hasRenderPass())===!1){let Xe=p.opaque,De=p.transmissive;if(_.setupLights(),Y.isArrayCamera){let Be=Y.cameras;if(De.length>0)for(let $e=0,mt=Be.length;$e<mt;$e++){let Et=Be[$e];Uu(Xe,De,I,Et)}He&&V.render(I);for(let $e=0,mt=Be.length;$e<mt;$e++){let Et=Be[$e];Nu(p,I,Et,Et.viewport)}}else De.length>0&&Uu(Xe,De,I,Y),He&&V.render(I),Nu(p,I,Y)}G!==null&&U===0&&(ot.updateMultisampleRenderTarget(G),ot.updateRenderTargetMipmap(G)),ne&&b.end(E),I.isScene===!0&&I.onAfterRender(E,I,Y),Me.resetDefaultState(),H=-1,se=null,g.pop(),g.length>0?(_=g[g.length-1],ot.setTextureUnits(_.state.textureUnits),We===!0&&de.setGlobalState(E.clippingPlanes,_.state.camera)):_=null,f.pop(),f.length>0?p=f[f.length-1]:p=null,R!==null&&R.renderEnd()};function Uc(I,Y,ae,ne){if(I.visible===!1)return;if(I.layers.test(Y.layers)){if(I.isGroup)ae=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(Y);else if(I.isLight)_.pushLight(I),I.castShadow&&_.pushShadow(I);else if(I.isSprite){let Xe=Y.isArrayCamera?ge:fe;if(!I.frustumCulled||I.intersectsFrustum(Xe)){ne&&re.setFromMatrixPosition(I.matrixWorld).applyMatrix4(kt);let De=we.update(I),Be=I.material;Be.visible&&p.push(I,De,Be,ae,re.z,null,Y)}}else if(I.isMesh||I.isLine||I.isPoints){let Xe=Y.isArrayCamera?ge:fe;if(!I.frustumCulled||I.intersectsFrustum(Xe)){let De=we.update(I),Be=I.material;if(ne&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),re.copy(I.boundingSphere.center)):(De.boundingSphere===null&&De.computeBoundingSphere(),re.copy(De.boundingSphere.center)),re.applyMatrix4(I.matrixWorld).applyMatrix4(kt)),Array.isArray(Be)){let $e=De.groups;for(let mt=0,Et=$e.length;mt<Et;mt++){let Ye=$e[mt],Ct=Be[Ye.materialIndex];Ct&&Ct.visible&&p.push(I,De,Ct,ae,re.z,Ye,Y)}}else Be.visible&&p.push(I,De,Be,ae,re.z,null,Y)}}}let Ue=I.children;for(let Xe=0,De=Ue.length;Xe<De;Xe++)Uc(Ue[Xe],Y,ae,ne)}function Nu(I,Y,ae,ne){let{opaque:ie,transmissive:Ue,transparent:Xe}=I;_.setupLightsView(ae),We===!0&&de.setGlobalState(E.clippingPlanes,ae),ne&&Re.viewport(ce.copy(ne)),ie.length>0&&xa(ie,Y,ae),Ue.length>0&&xa(Ue,Y,ae),Xe.length>0&&xa(Xe,Y,ae),Re.buffers.depth.setTest(!0),Re.buffers.depth.setMask(!0),Re.buffers.color.setMask(!0),Re.setPolygonOffset(!1)}function Uu(I,Y,ae,ne){if((ae.isScene===!0?ae.overrideMaterial:null)!==null)return;if(_.state.transmissionRenderTarget[ne.id]===void 0){let Ye=yt.has("EXT_color_buffer_half_float")||yt.has("EXT_color_buffer_float");_.state.transmissionRenderTarget[ne.id]=new Gn(1,1,{generateMipmaps:!0,type:Ye?Ci:qn,minFilter:lr,samples:Math.max(4,pt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Rt.workingColorSpace})}let Ue=_.state.transmissionRenderTarget[ne.id],Xe=ne.viewport||ce;Ue.setSize(Xe.z*E.transmissionResolutionScale,Xe.w*E.transmissionResolutionScale);let De=E.getRenderTarget(),Be=E.getActiveCubeFace(),$e=E.getActiveMipmapLevel();E.setRenderTarget(Ue),E.getClearColor(le),W=E.getClearAlpha(),W<1&&E.setClearColor(16777215,.5),E.clear(),He&&V.render(ae);let mt=E.toneMapping;E.toneMapping=Gi;let Et=ne.viewport;if(ne.viewport!==void 0&&(ne.viewport=void 0),_.setupLightsView(ne),We===!0&&de.setGlobalState(E.clippingPlanes,ne),xa(I,ae,ne),ot.updateMultisampleRenderTarget(Ue),ot.updateRenderTargetMipmap(Ue),yt.has("WEBGL_multisampled_render_to_texture")===!1){let Ye=!1;for(let Ct=0,ln=Y.length;Ct<ln;Ct++){let Xt=Y[Ct],{object:Wt,geometry:Pn,material:qe,group:kn}=Xt;if(qe.side===on&&Wt.layers.test(ne.layers)){let Ft=qe.side;qe.side=An,qe.needsUpdate=!0,Fu(Wt,ae,ne,Pn,qe,kn),qe.side=Ft,qe.needsUpdate=!0,Ye=!0}}Ye===!0&&(ot.updateMultisampleRenderTarget(Ue),ot.updateRenderTargetMipmap(Ue))}E.setRenderTarget(De,Be,$e),E.setClearColor(le,W),Et!==void 0&&(ne.viewport=Et),E.toneMapping=mt}function xa(I,Y,ae){let ne=Y.isScene===!0?Y.overrideMaterial:null;for(let ie=0,Ue=I.length;ie<Ue;ie++){let Xe=I[ie],{object:De,geometry:Be,group:$e}=Xe,mt=Xe.material;mt.allowOverride===!0&&ne!==null&&(mt=ne),De.layers.test(ae.layers)&&Fu(De,Y,ae,Be,mt,$e)}}function Fu(I,Y,ae,ne,ie,Ue){R!==null&&ie.isNodeMaterial&&R.setObject(I,ie),I.onBeforeRender(E,Y,ae,ne,ie,Ue),I.modelViewMatrix.multiplyMatrices(ae.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),ie.onBeforeRender(E,Y,ae,ne,I,Ue),ie.transparent===!0&&ie.side===on&&ie.forceSinglePass===!1?(ie.side=An,ie.needsUpdate=!0,E.renderBufferDirect(ae,Y,ne,ie,I,Ue),ie.side=Lr,ie.needsUpdate=!0,E.renderBufferDirect(ae,Y,ne,ie,I,Ue),ie.side=on):E.renderBufferDirect(ae,Y,ne,ie,I,Ue),I.onAfterRender(E,Y,ae,ne,ie,Ue)}function zu(I){let Y=0;for(let ae of I)ae.texture!==null&&Y++;return Y}function xo(I,Y,ae){Y.isScene!==!0&&(Y=Ve);let ne=et.get(I),ie=_.state.lights,Ue=_.state.shadowsArray,Xe=ie.state.version,De=me.getParameters(I,ie.state,Ue,Y,ae,_.state.lightProbeGridArray),Be=me.getProgramCacheKey(De),$e=ne.programs;ne.environment=I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial?Y.environment:null,ne.fog=Y.fog;let mt=I.isMeshStandardMaterial||I.isMeshLambertMaterial&&!I.envMap||I.isMeshPhongMaterial&&!I.envMap;ne.envMap=z.get(I.envMap||ne.environment,mt),ne.envMapRotation=ne.environment!==null&&I.envMap===null?Y.environmentRotation:I.envMapRotation,$e===void 0&&(I.addEventListener("dispose",Bt),$e=new Map,ne.programs=$e,ne.programVariants=new Map);let Et=$e.get(Be);if(Et!==void 0){if(ne.currentProgram===Et&&ne.lightsStateVersion===Xe)return Ou(I,De),Et}else De.uniforms=me.getUniforms(I),R!==null&&I.isNodeMaterial&&R.build(I,ae,De),I.onBeforeCompile(De,E),Et=me.acquireProgram(De,Be),$e.set(Be,Et),ne.uniforms=De.uniforms;let Ye=ne.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(Ye.clippingPlanes=de.uniform),Ou(I,De),ne.needsLights=Vm(I),ne.lightsStateVersion=Xe,ne.needsLights&&(Ye.ambientLightColor.value=ie.state.ambient,Ye.lightProbe.value=ie.state.probe,Ye.sunLights.value=ie.state.sun,Ye.sunLightShadows.value=ie.state.sunShadow,Ye.directionalLights.value=ie.state.directional,Ye.directionalLightShadows.value=ie.state.directionalShadow,Ye.spotLights.value=ie.state.spot,Ye.spotLightShadows.value=ie.state.spotShadow,Ye.rectAreaLights.value=ie.state.rectArea,Ye.ltc_1.value=ie.state.rectAreaLTC1,Ye.ltc_2.value=ie.state.rectAreaLTC2,Ye.pointLights.value=ie.state.point,Ye.pointLightShadows.value=ie.state.pointShadow,Ye.hemisphereLights.value=ie.state.hemi,Ye.sunShadowMatrix.value=ie.state.sunShadowMatrix,Ye.sunShadowCascade.value=ie.state.sunShadowCascade,Ye.directionalShadowMatrix.value=ie.state.directionalShadowMatrix,Ye.spotLightMatrix.value=ie.state.spotLightMatrix,Ye.spotLightMap.value=ie.state.spotLightMap,Ye.pointShadowMatrix.value=ie.state.pointShadowMatrix),ne.numLightProbeGrids=zu(_.state.lightProbeGridArray),ne.currentProgram=Et,ne.uniformsList=null,Et}function Om(I,Y,ae,ne,ie){let Ue=et.get(I),Xe=Ue.currentProgram.id+","+ne+","+ie,De=Ue.programVariants.get(Xe);return De===void 0?(De=xo(I,Y,ae),Ue.programVariants.set(Xe,De)):(Ue.currentProgram=De,Ue.uniformsList=null,Ue.outputColorSpace=ne,Ue.toneMapping=ie),De}function ku(I){if(I.uniformsList===null){let Y=I.currentProgram.getUniforms();I.uniformsList=eo.seqWithValue(Y.seq,I.uniforms)}return I.uniformsList}function Ou(I,Y){let ae=et.get(I);ae.outputColorSpace=Y.outputColorSpace,ae.batching=Y.batching,ae.batchingColor=Y.batchingColor,ae.instancing=Y.instancing,ae.instancingColor=Y.instancingColor,ae.instancingMorph=Y.instancingMorph,ae.skinning=Y.skinning,ae.morphTargets=Y.morphTargets,ae.morphNormals=Y.morphNormals,ae.morphColors=Y.morphColors,ae.morphTargetsCount=Y.morphTargetsCount,ae.numClippingPlanes=Y.numClippingPlanes,ae.numIntersection=Y.numClipIntersection,ae.vertexAlphas=Y.vertexAlphas,ae.vertexTangents=Y.vertexTangents,ae.toneMapping=Y.toneMapping}function Bm(I,Y,ae,ne,ie){Y.isScene!==!0&&(Y=Ve),ot.resetTextureUnits();let Ue=Y.fog,Xe=ne.isMeshStandardMaterial||ne.isMeshLambertMaterial||ne.isMeshPhongMaterial?Y.environment:null,De=G===null?E.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:Rt.workingColorSpace,Be=ne.isMeshStandardMaterial||ne.isMeshLambertMaterial&&!ne.envMap||ne.isMeshPhongMaterial&&!ne.envMap,$e=z.get(ne.envMap||Xe,Be),mt=ne.vertexColors===!0&&!!ae.attributes.color&&ae.attributes.color.itemSize===4,Et=!!ae.attributes.tangent&&(!!ne.normalMap||ne.anisotropy>0),Ye=!!ae.morphAttributes.position,Ct=!!ae.morphAttributes.normal,ln=!!ae.morphAttributes.color,Xt=Gi;ne.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(Xt=E.toneMapping);let Wt=ae.morphAttributes.position||ae.morphAttributes.normal||ae.morphAttributes.color,Pn=Wt!==void 0?Wt.length:0,qe=et.get(ne),kn=_.state.lights;if(We===!0&&(St===!0||I!==se)){let jt=I===se&&ne.id===H;de.setState(ne,I,jt)}let Ft=!1,Gr=!1;ne.version===qe.__version?qe.needsLights&&qe.lightsStateVersion!==kn.state.version||ie.isBatchedMesh&&qe.batching===!1||!ie.isBatchedMesh&&qe.batching===!0||ie.isBatchedMesh&&qe.batchingColor===!0&&ie._colorsTexture===null||ie.isBatchedMesh&&qe.batchingColor===!1&&ie._colorsTexture!==null||ie.isInstancedMesh&&qe.instancing===!1||!ie.isInstancedMesh&&qe.instancing===!0||ie.isSkinnedMesh&&qe.skinning===!1||!ie.isSkinnedMesh&&qe.skinning===!0||ie.isInstancedMesh&&qe.instancingColor===!0&&ie.instanceColor===null||ie.isInstancedMesh&&qe.instancingColor===!1&&ie.instanceColor!==null||ie.isInstancedMesh&&qe.instancingMorph===!0&&ie.morphTexture===null||ie.isInstancedMesh&&qe.instancingMorph===!1&&ie.morphTexture!==null||qe.envMap!==$e||ne.fog===!0&&qe.fog!==Ue||qe.numClippingPlanes!==void 0&&(qe.numClippingPlanes!==de.numPlanes||qe.numIntersection!==de.numIntersection)||qe.vertexAlphas!==mt||qe.vertexTangents!==Et||qe.morphTargets!==Ye||qe.morphNormals!==Ct||qe.morphColors!==ln||qe.morphTargetsCount!==Pn||qe.numLightProbeGrids!==zu(_.state.lightProbeGridArray)?Ft=!0:(qe.outputColorSpace!==De||qe.toneMapping!==Xt)&&(Gr=!0):(Ft=!0,qe.__version=ne.version);let In=qe.currentProgram;(Ft===!0||Gr===!0)&&(In=Gr===!0?Om(ne,Y,ie,De,Xt):xo(ne,Y,ie),R&&ne.isNodeMaterial&&R.onUpdateProgram(ne,In,qe));let ya=!1,pr=!1,Vr=!1,Dt=In.getUniforms(),wn=qe.uniforms;if(Re.useProgram(In.program)&&(ya=!0,pr=!0,Vr=!0),ne.id!==H&&(H=ne.id,pr=!0),ya||se!==I){Re.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),Dt.setValue(F,"projectionMatrix",I.projectionMatrix),Dt.setValue(F,"viewMatrix",I.matrixWorldInverse);let _n=Dt.map.cameraPosition;_n!==void 0&&_n.setValue(F,st.setFromMatrixPosition(I.matrixWorld)),pt.logarithmicDepthBuffer&&Dt.setValue(F,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(ne.isMeshPhongMaterial||ne.isMeshToonMaterial||ne.isMeshLambertMaterial||ne.isMeshBasicMaterial||ne.isMeshStandardMaterial||ne.isShaderMaterial)&&Dt.setValue(F,"isOrthographic",I.isOrthographicCamera===!0),se!==I&&(se=I,pr=!0,Vr=!0)}if(qe.needsLights&&(kn.state.sunShadowMap.length>0&&Dt.setValue(F,"sunShadowMap",kn.state.sunShadowMap,ot),kn.state.directionalShadowMap.length>0&&Dt.setValue(F,"directionalShadowMap",kn.state.directionalShadowMap,ot),kn.state.spotShadowMap.length>0&&Dt.setValue(F,"spotShadowMap",kn.state.spotShadowMap,ot),kn.state.pointShadowMap.length>0&&Dt.setValue(F,"pointShadowMap",kn.state.pointShadowMap,ot)),ie.isSkinnedMesh){Dt.setOptional(F,ie,"bindMatrix"),Dt.setOptional(F,ie,"bindMatrixInverse");let jt=ie.skeleton;jt&&(jt.boneTexture===null&&jt.computeBoneTexture(),Dt.setValue(F,"boneTexture",jt.boneTexture,ot))}ie.isBatchedMesh&&(Dt.setOptional(F,ie,"batchingTexture"),Dt.setValue(F,"batchingTexture",ie._matricesTexture,ot),Dt.setOptional(F,ie,"batchingIdTexture"),Dt.setValue(F,"batchingIdTexture",ie._indirectTexture,ot),Dt.setOptional(F,ie,"batchingColorTexture"),ie._colorsTexture!==null&&Dt.setValue(F,"batchingColorTexture",ie._colorsTexture,ot));let Mi=ae.morphAttributes;if((Mi.position!==void 0||Mi.normal!==void 0||Mi.color!==void 0)&&O.update(ie,ae,In),(pr||qe.receiveShadow!==ie.receiveShadow)&&(qe.receiveShadow=ie.receiveShadow,Dt.setValue(F,"receiveShadow",ie.receiveShadow)),(ne.isMeshStandardMaterial||ne.isMeshLambertMaterial||ne.isMeshPhongMaterial)&&ne.envMap===null&&Y.environment!==null&&(wn.envMapIntensity.value=Y.environmentIntensity),wn.dfgLUT!==void 0&&(wn.dfgLUT.value=bv()),pr){if(Dt.setValue(F,"toneMappingExposure",E.toneMappingExposure),qe.needsLights&&Gm(wn,Vr),Ue&&ne.fog===!0&&Te.refreshFogUniforms(wn,Ue),Te.refreshMaterialUniforms(wn,ne,X,Z,_.state.transmissionRenderTarget[I.id]),qe.needsLights&&qe.numLightProbeGrids>0){let jt=T,_n=0;for(let Ji of _.state.lightProbeGridArray)Ji.texture!==null&&(jt.textures[_n]=Ji.texture,jt.min[_n]=Ji.boundingBox.min,jt.max[_n]=Ji.boundingBox.max,jt.resolution[_n]=Ji.resolution,_n++);for(let Ji in jt)jt[Ji].length=_n;wn.probesSH.value=jt.textures,wn.probesMin.value=jt.min,wn.probesMax.value=jt.max,wn.probesResolution.value=jt.resolution}eo.upload(F,ku(qe),wn,ot)}if(ne.isShaderMaterial&&ne.uniformsNeedUpdate===!0&&(eo.upload(F,ku(qe),wn,ot),ne.uniformsNeedUpdate=!1),ne.isSpriteMaterial&&Dt.setValue(F,"center",ie.center),Dt.setValue(F,"modelViewMatrix",ie.modelViewMatrix),Dt.setValue(F,"normalMatrix",ie.normalMatrix),Dt.setValue(F,"modelMatrix",ie.matrixWorld),ne.uniformsGroups!==void 0){let jt=ne.uniformsGroups;for(let _n=0,Ji=jt.length;_n<Ji;_n++){let Gu=jt[_n];Le.update(Gu,In),Le.bind(Gu,In)}}return In}function Gm(I,Y){I.ambientLightColor.needsUpdate=Y,I.lightProbe.needsUpdate=Y,I.sunLights.needsUpdate=Y,I.sunLightShadows.needsUpdate=Y,I.directionalLights.needsUpdate=Y,I.directionalLightShadows.needsUpdate=Y,I.pointLights.needsUpdate=Y,I.pointLightShadows.needsUpdate=Y,I.spotLights.needsUpdate=Y,I.spotLightShadows.needsUpdate=Y,I.rectAreaLights.needsUpdate=Y,I.hemisphereLights.needsUpdate=Y}function Vm(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return N},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(I,Y,ae){let ne=et.get(I);ne.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,ne.__autoAllocateDepthBuffer===!1&&(ne.__useRenderToTexture=!1),et.get(I.texture).__webglTexture=Y,et.get(I.depthTexture).__webglTexture=ne.__autoAllocateDepthBuffer?void 0:ae,ne.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,Y){let ae=et.get(I);ae.__webglFramebuffer=Y,ae.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(I,Y=0,ae=0){G=I,N=Y,U=ae;let ne=null,ie=!1,Ue=!1;if(I){let De=et.get(I);if(De.__useDefaultFramebuffer!==void 0){Re.bindFramebuffer(F.FRAMEBUFFER,De.__webglFramebuffer),ce.copy(I.viewport),Ie.copy(I.scissor),ke=I.scissorTest,Re.viewport(ce),Re.scissor(Ie),Re.setScissorTest(ke),H=-1;return}else if(De.__webglFramebuffer===void 0)ot.setupRenderTarget(I);else if(De.__hasExternalTextures)ot.rebindTextures(I,et.get(I.texture).__webglTexture,et.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let mt=I.depthTexture;if(De.__boundDepthTexture!==mt){if(mt!==null&&et.has(mt)&&(I.width!==mt.image.width||I.height!==mt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ot.setupDepthRenderbuffer(I)}}let Be=I.texture;(Be.isData3DTexture||Be.isDataArrayTexture||Be.isCompressedArrayTexture)&&(Ue=!0);let $e=et.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray($e[Y])?ne=$e[Y][ae]:ne=$e[Y],ie=!0):I.samples>0&&ot.useMultisampledRTT(I)===!1?ne=et.get(I).__webglMultisampledFramebuffer:Array.isArray($e)?ne=$e[ae]:ne=$e,ce.copy(I.viewport),Ie.copy(I.scissor),ke=I.scissorTest}else ce.copy(ve).multiplyScalar(X).floor(),Ie.copy(B).multiplyScalar(X).floor(),ke=K;if(ae!==0&&(ne=L),Re.bindFramebuffer(F.FRAMEBUFFER,ne)&&Re.drawBuffers(I,ne),Re.viewport(ce),Re.scissor(Ie),Re.setScissorTest(ke),ie){let De=et.get(I.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+Y,De.__webglTexture,ae)}else if(Ue){let De=Y;for(let Be=0;Be<I.textures.length;Be++){let $e=et.get(I.textures[Be]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Be,$e.__webglTexture,ae,De)}}else if(I!==null&&ae!==0){let De=et.get(I.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,De.__webglTexture,ae)}H=-1};function Bu(I){let Y=et.get(I);return(Y.__readFormat!==I.format||Y.__readType!==I.type)&&(Y.__readFormat=I.format,Y.__readType=I.type,Y.__formatReadable=pt.textureFormatReadable(I.format),Y.__typeReadable=pt.textureTypeReadable(I.type)),Y}this.readRenderTargetPixels=function(I,Y,ae,ne,ie,Ue,Xe,De=0){if(!(I&&I.isWebGLRenderTarget)){ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Be=et.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Xe!==void 0&&(Be=Be[Xe],Array.isArray(Be)&&(Be=Be[0])),Be){Re.bindFramebuffer(F.FRAMEBUFFER,Be);try{let $e=I.textures[De],mt=$e.format,Et=$e.type;I.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+De);let Ye=Bu($e);if(Ye.__formatReadable===!1){ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ye.__typeReadable===!1){ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=I.width-ne&&ae>=0&&ae<=I.height-ie&&F.readPixels(Y,ae,ne,ie,xe.convert(mt),xe.convert(Et),Ue)}finally{let $e=G!==null?et.get(G).__webglFramebuffer:null;Re.bindFramebuffer(F.FRAMEBUFFER,$e)}}},this.readRenderTargetPixelsAsync=async function(I,Y,ae,ne,ie,Ue,Xe,De=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Be=et.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Xe!==void 0&&(Be=Be[Xe],Array.isArray(Be)&&(Be=Be[0])),Be)if(Y>=0&&Y<=I.width-ne&&ae>=0&&ae<=I.height-ie){Re.bindFramebuffer(F.FRAMEBUFFER,Be);let $e=I.textures[De],mt=$e.format,Et=$e.type;I.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+De);let Ye=Bu($e);if(Ye.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ye.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ct=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Ct),F.bufferData(F.PIXEL_PACK_BUFFER,Ue.byteLength,F.STREAM_READ),F.readPixels(Y,ae,ne,ie,xe.convert(mt),xe.convert(Et),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);let ln=G!==null?et.get(G).__webglFramebuffer:null;Re.bindFramebuffer(F.FRAMEBUFFER,ln);let Xt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await yd(F,Xt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Ct),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,Ue),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(Ct),F.deleteSync(Xt),Ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,Y=null,ae=0){let ne=Math.pow(2,-ae),ie=Math.floor(I.image.width*ne),Ue=Math.floor(I.image.height*ne),Xe=Y!==null?Y.x:0,De=Y!==null?Y.y:0;ot.setTexture2D(I,0),F.copyTexSubImage2D(F.TEXTURE_2D,ae,0,0,Xe,De,ie,Ue),Re.unbindTexture()},this.copyTextureToTexture=function(I,Y,ae=null,ne=null,ie=0,Ue=0){let Xe,De,Be,$e,mt,Et,Ye,Ct,ln,Xt=I.isCompressedTexture?I.mipmaps[Ue]:I.image;if(ae!==null)Xe=ae.max.x-ae.min.x,De=ae.max.y-ae.min.y,Be=ae.isBox3?ae.max.z-ae.min.z:1,$e=ae.min.x,mt=ae.min.y,Et=ae.isBox3?ae.min.z:0;else{let Dt=Math.pow(2,-ie);Xe=Math.floor(Xt.width*Dt),De=Math.floor(Xt.height*Dt),I.isDataArrayTexture?Be=Xt.depth:I.isData3DTexture?Be=Math.floor(Xt.depth*Dt):Be=1,$e=0,mt=0,Et=0}ne!==null?(Ye=ne.x,Ct=ne.y,ln=ne.z):(Ye=0,Ct=0,ln=0);let Wt=xe.convert(Y.format),Pn=xe.convert(Y.type),qe;Y.isData3DTexture?(ot.setTexture3D(Y,0),qe=F.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(ot.setTexture2DArray(Y,0),qe=F.TEXTURE_2D_ARRAY):(ot.setTexture2D(Y,0),qe=F.TEXTURE_2D),Re.activeTexture(F.TEXTURE0),Re.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,Y.flipY),Re.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),Re.pixelStorei(F.UNPACK_ALIGNMENT,Y.unpackAlignment);let kn=Re.getParameter(F.UNPACK_ROW_LENGTH),Ft=Re.getParameter(F.UNPACK_IMAGE_HEIGHT),Gr=Re.getParameter(F.UNPACK_SKIP_PIXELS),In=Re.getParameter(F.UNPACK_SKIP_ROWS),ya=Re.getParameter(F.UNPACK_SKIP_IMAGES);Re.pixelStorei(F.UNPACK_ROW_LENGTH,Xt.width),Re.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Xt.height),Re.pixelStorei(F.UNPACK_SKIP_PIXELS,$e),Re.pixelStorei(F.UNPACK_SKIP_ROWS,mt),Re.pixelStorei(F.UNPACK_SKIP_IMAGES,Et);let pr=I.isDataArrayTexture||I.isData3DTexture,Vr=Y.isDataArrayTexture||Y.isData3DTexture;if(I.isDepthTexture){let Dt=et.get(I),wn=et.get(Y),Mi=et.get(Dt.__renderTarget),jt=et.get(wn.__renderTarget);Re.bindFramebuffer(F.READ_FRAMEBUFFER,Mi.__webglFramebuffer),Re.bindFramebuffer(F.DRAW_FRAMEBUFFER,jt.__webglFramebuffer);for(let _n=0;_n<Be;_n++)pr&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,et.get(I).__webglTexture,ie,Et+_n),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,et.get(Y).__webglTexture,Ue,ln+_n)),F.blitFramebuffer($e,mt,$e+Xe,mt+De,Ye,Ct,Ye+Xe,Ct+De,F.DEPTH_BUFFER_BIT,F.NEAREST);Re.bindFramebuffer(F.READ_FRAMEBUFFER,null),Re.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(ie!==0||I.isRenderTargetTexture||et.has(I)){let Dt=et.get(I),wn=et.get(Y);Re.bindFramebuffer(F.READ_FRAMEBUFFER,C),Re.bindFramebuffer(F.DRAW_FRAMEBUFFER,D);for(let Mi=0;Mi<Be;Mi++)pr?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Dt.__webglTexture,ie,Et+Mi):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Dt.__webglTexture,ie),Vr?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,wn.__webglTexture,Ue,ln+Mi):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,wn.__webglTexture,Ue),ie!==0?F.blitFramebuffer($e,mt,$e+Xe,mt+De,Ye,Ct,Ye+Xe,Ct+De,F.COLOR_BUFFER_BIT,F.NEAREST):Vr?F.copyTexSubImage3D(qe,Ue,Ye,Ct,ln+Mi,$e,mt,Xe,De):F.copyTexSubImage2D(qe,Ue,Ye,Ct,$e,mt,Xe,De);Re.bindFramebuffer(F.READ_FRAMEBUFFER,null),Re.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Vr?I.isDataTexture||I.isData3DTexture?F.texSubImage3D(qe,Ue,Ye,Ct,ln,Xe,De,Be,Wt,Pn,Xt.data):Y.isCompressedArrayTexture?F.compressedTexSubImage3D(qe,Ue,Ye,Ct,ln,Xe,De,Be,Wt,Xt.data):F.texSubImage3D(qe,Ue,Ye,Ct,ln,Xe,De,Be,Wt,Pn,Xt):I.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,Ue,Ye,Ct,Xe,De,Wt,Pn,Xt.data):I.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,Ue,Ye,Ct,Xt.width,Xt.height,Wt,Xt.data):F.texSubImage2D(F.TEXTURE_2D,Ue,Ye,Ct,Xe,De,Wt,Pn,Xt);Re.pixelStorei(F.UNPACK_ROW_LENGTH,kn),Re.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Ft),Re.pixelStorei(F.UNPACK_SKIP_PIXELS,Gr),Re.pixelStorei(F.UNPACK_SKIP_ROWS,In),Re.pixelStorei(F.UNPACK_SKIP_IMAGES,ya),Ue===0&&Y.generateMipmaps===!0&&Y.mipmapsAutoUpdate===!0&&F.generateMipmap(qe),Re.unbindTexture()},this.initRenderTarget=function(I){et.get(I).__webglFramebuffer===void 0&&ot.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?ot.setTextureCube(I,0):I.isData3DTexture?ot.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?ot.setTexture2DArray(I,0):ot.setTexture2D(I,0),Re.unbindTexture()},this.resetState=function(){N=0,U=0,G=null,Re.reset(),Me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ci}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Rt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Rt._getUnpackColorSpace()}};var cu=n=>[n.w??(n.crane?3.65:7.15),n.d??(n.crane?3.65:5.3)],Sv=(n,e)=>e?.hall!=null&&!n.halls[e.hall].hp||e?.hut!=null&&!n.huts[e.hut].hp;function ip(n,e,t,i){let r=n.roofs[t],s=e.roof>=0;if(Sv(n,r)||s&&e.roof!==t)return null;let o=e.x-r.x,a=e.z-r.z,l=r.hall!=null,c=Math.hypot(Math.max(0,Math.abs(o)-r.w),Math.max(0,Math.abs(a)-r.d));if(!s&&!c)return!l||Math.abs(e.y-r.h+4.06)>.35||te(e,r.hatch)>3.7?null:{n:t,down:!1,hatch:!0,...r.hatch,tx:r.hatch.x,tz:r.hatch.z,rope:!1,gap:0};if(s&&l&&te(e,r.hatch)<2.1)return{n:t,down:!0,hatch:!0,...r.hatch,tx:e.x,tz:e.z,rope:!1,gap:0};if(!s&&(c>(i?12:4)||Math.abs(e.y)>.5))return null;let h=[];for(let d of[-1,1]){let u=Ge(o,1-r.w,r.w-1)+r.x,m=Ge(a,1-r.d,r.d-1)+r.z;h.push({x:r.x+d*(r.w+1.25),z:m,tx:r.x+d*(r.w-1.12),tz:m},{x:u,z:r.z+d*(r.d+1.25),tx:u,tz:r.z+d*(r.d-1.12)})}for(let d of h.sort((u,m)=>te(e,u)-te(e,m)))if(!zt(n,d.x,d.z,.52)&&!(!s&&(te(e,d)>c+3||!rp(n,e,d))))return{...d,n:t,down:s,gap:c,rope:!0};return null}function rp(n,e,t){let i=Math.ceil(te(e,t)*3);for(let r=1;r<i;r++)if(zt(n,e.x+(t.x-e.x)*r/i,e.z+(t.z-e.z)*r/i,.38))return!1;return!0}function wv(n,e){let t=jn(n,e);if(t&&Math.abs(e.y%4)<.05){let i=Math.abs(e.x-t.x),r=Math.abs(e.z-t.z);if(r>=3.05&&(i<1.65&&e.y>=4||i>2.55&&i<5.05))return[0,Math.sign(e.z-t.z),6-r]}for(let i of n.huts){if(!i.hp||Math.abs(e.y)>.2)continue;let r=Math.abs(e.x-i.x),s=Math.abs(e.z-i.z);if(!(r>i.w||s>i.d)){if(s>i.d-2.4&&r>2.8&&r<i.w-.8)return[0,Math.sign(e.z-i.z),i.d-s];if(r>i.w-2.4&&s<1.6)return[Math.sign(e.x-i.x),0,i.w-r]}}}function sa(n,e,t={}){if(e.roof<0)return wv(n,e);let i=n.roofs[e.roof],[r,s]=cu(i),o=e.yaw+Math.atan2(t.s||0,t.m||0),a=Math.sin(o),l=-Math.cos(o),c=[];for(let d of[-1,1])c.push([d,0,r-d*(e.x-i.x)],[0,d,s-d*(e.z-i.z)]);let h=([d,u,m])=>m-(d*a+u*l)*1.55;return c.filter(d=>d[2]<=3.35).sort((d,u)=>h(d)-h(u))[0]}function sp(n,e,t,i){if(e.dead||e.climb||e.ride>=0||e.mounted||e.freeze||e.leap||e.jumpAt>n.time)return;let r=sa(n,e,t),s=n.roofs[e.roof],o={x:e.x,y:e.y,z:e.z,t:0,roof:e.roof};if(r){let[a,l,c]=r,h=!s;for(let d of[3.1,2.15,1.2]){let u=e.x+a*(c+d),m=e.z+l*(c+d),v=it(u,m,n.map);if(zt(n,u,m,.57)||n.vehicles.some(x=>!x.respawn&&Math.abs(x.y-v)<3&&te(x,{x:u,z:m})<2.2))continue;let M={x:e.x+a*(c+.77),z:e.z+l*(c+.77)};if(rp(n,M,{x:u,z:m})&&!(s&&n.ceilings.some(x=>x.roof===e.roof&&x.k==="case"&&Math.abs(x.x-e.x-a*c*.5)<x.w+.32+Math.abs(a*c*.5)&&Math.abs(x.z-e.z-l*c*.5)<x.d+.32+Math.abs(l*c*.5)))){Object.assign(o,{window:h,edge:M,X:u,Y:v,Z:m,up:h?.32:.39,fall:Math.sqrt(2*Math.max(1,e.y+(h?1.15:1.38)-v)/22)});break}}if(!o.edge)return i(n,"message",e.i,{text:"Landing blocked \xB7 Try another edge"})}else o.hop=!0;e.leap=o,e.blend=e.camo=e.lean=0,e.prone=e.low=!1}function op(n,e,t,i,r){let s=e.leap;if(s.t+=t,s.hop){let o=Math.min(1,s.t/.56);e.y=s.y;let a=r.m||0,l=r.s||0,c=t*7/Math.max(1,Math.hypot(a,l));i(n,e,(Math.sin(e.yaw)*a+Math.cos(e.yaw)*l)*c,(-Math.cos(e.yaw)*a+Math.sin(e.yaw)*l)*c,.45),s.y=e.y,e.y+=3.6*o*(1-o),o>=1&&(e.leap=null)}else{let o=Math.min(1,s.t/s.up),a=Ge((s.t-s.up)/s.fall,0,1),l=s.y+(s.window?1.14:1.42);e.x=s.x+(s.edge.x-s.x)*o+(s.X-s.edge.x)*a,e.z=s.z+(s.edge.z-s.z)*o+(s.Z-s.edge.z)*a,e.y=l-(l-s.y)*(1-o)**3-(l-s.Y)*a*a,e.low=s.window&&o<1,o>=1&&(e.roof=-1),a===1&&(e.leap=null,e.y=s.Y)}e.leap||(e.jumpAt=n.time+.18,e.low=!1)}var hu=n=>document.getElementById(n),Tv=n=>n!=null&&n.hp>0&&!n.dead&&!n.off;function Av(){let n=[],e=new Map;return function(i){for(;n.length&&i.time-n[0].time>=9;)n.shift();for(let r of[...i.players,...i.squad]){let s=r.slot==null?"p"+r.i:"s"+r.i+"-"+r.slot,o=e.get(s);if(!Tv(r)||r.air||r.leap||r.climb||r.ride>=0||r.hp>=(r.slot==null?125:110)||i.time-(r.lastHit??r.last??-100)>12){e.delete(s);continue}let a=o?te(o,r):1/0;if(a<1.32||(e.set(s,{x:r.x,y:r.y,z:r.z,time:i.time,life:r.life}),a>4||Math.abs(o.y-r.y)>1||o.life!==r.life||i.time-o.time>2))continue;let l=Math.sin(27*r.x+9*r.z);n.push({x:r.x+.12*l,z:r.z,y:r.y+.046,time:i.time,side:l,roof:r.roof,inside:!!jn(i,r)}),n.length>210&&n.shift()}return n}}function ap(n){let e=Av(),t=new sr(new Cr(1,0),new qt({color:16777215}),768);t.frustumCulled=!1,n.add(t);let i=new en,r=new rt,s=0;function o(a,l,c,h,d,u,m){s>=768||(i.position.set(a,l,c),i.scale.set(h,d,u),i.updateMatrix(),t.setMatrixAt(s,i.matrix),t.setColorAt(s++,r.set(m)))}return(a,l,c)=>{s=0;for(let h of e(a)){if(te(l,h)>48)continue;let d=.155*Math.min(1,(9-a.time+h.time)/3),u=h.y+(h.inside?.025:0);o(h.x,u,h.z,d,.026,d*1.2,9311520),o(h.x+.17*h.side,u,h.z+.16,d*.43,.017,d*.52,7410464),o(h.x-.17,u,h.z-.13,d*.32,.015,d*.35,11937316)}for(let h of a.signals){let d=a.time-h.start,u=Math.min(1,h.end-a.time),m=h.z,v=h.x,M=Math.min(h.high-h.y,Math.max(0,26*d)),x=h.y+M*(1-.025*d);for(let y=0;y<10;y++){let S=y/10;o(v+.13*Math.sin(d*3+y),h.y+(x-h.y)*S,m,.085*u,.24*u,.085*u,16740403)}o(v,x,m,.39*u,.49*u,.39*u,16772488),te(h,l)<130&&(c.spray(v,x,m,2,1.1,1),c.spray(v,h.y+.25,m,1,1.7,1),c.flare(v,x,m,u))}t.count=s,t.visible=!!s,s&&(t.instanceMatrix.needsUpdate=t.instanceColor.needsUpdate=!0)}}function lp(n,e,t,i){for(let r of n.signals)ze(r.i,e)&&(t.beginPath(),t.arc(r.x,r.z,5+2*Math.sin(n.time*4),0,Math.PI*2),t.strokeStyle="#ffce4e",t.lineWidth=.92,t.stroke(),i(r,"!","#ffdb65"))}function cp(n,e,t,i){let r=!e.dead&&!e.climb&&e.ride<0&&!e.mounted&&n.time>=0,s=hu("jump"),o=hu("signal"),a=hu("summitMarker"),l=r&&sa(n,e,t);s.hidden=!r||!!e.leap||!t.touch&&!l,s.disabled=!!e.freeze,s.textContent=(t.touch?"":"Space \xB7 ")+(l?e.roof>=0?"Jump down":"Vault out":"Jump"),o.hidden=i||!r;let c=Math.ceil(e.signalAt-n.time);o.disabled=c>0||!!e.shield||!!e.freeze,o.textContent=(t.touch?"":"8  ")+"Signal"+(c>0?" "+c+"s":" flare");let h=n.signals.filter(d=>ze(d.i,e.i)).at(-1);if(a.hidden=i||!h||!!e.dead,h&&!a.hidden){let d=Math.atan2(h.x-e.x,e.z-h.z)-e.yaw,u=["\u2191","\u2197","\u2192","\u2198","\u2193","\u2199","\u2190","\u2196"][(Math.round(d*4/Math.PI)%8+8)%8];a.textContent="Team flare  "+u+"  "+Math.round(te(e,h))+" m  \xB7  "+Math.ceil(h.end-n.time)+"s"}}var hp=75,Ev=3.2,Cv=.46,io=16,uu=[[0,0],[-6,-3],[5,4],[0,-7],[-4,6],[7,-2]];function ii(n,e=88){return Number.isFinite(n?.x)&&Number.isFinite(n?.z)&&Math.abs(n.x)<=e&&Math.abs(n.z)<=200}function up(n,e,t=88){return{x:Math.round(Ge(n,0,1)*2*t-t),z:Math.round(Ge(e,0,1)*400-200)}}function fp(n,e,t){let i=uu.map(([r,s],o)=>{let a=Ge(t.x+r,-n.span,n.span),l=Ge(t.z+s,-200,200),c=it(a,l,n.map);for(let h of n.solid)!h.open&&h.k!=="pine"&&Math.abs(h.x-a)<=h.w&&Math.abs(h.z-l)<=h.d&&(c=Math.max(c,h.h));return{x:a,z:l,y:c,at:n.time+Ev+o*Cv}});return{i:e,x:t.x,z:t.z,shots:i,landed:0}}function ro(n,e){return n.barrages.find(t=>t.i%2!==e.i%2&&te(e,t)<io)}var so=["Cover","Attack","Protect","Medic"],dp=60;function Nr(n,e=88){if(!ii(n,e))return[];let t={x:Ge(n.x,17-e,e-17),z:Ge(n.z,-195,195)},i=[{x:t.x-17,z:t.z},{x:t.x+17,z:t.z}];if(!Array.isArray(n.line))return i;let r=[],s=dp;for(let o of n.line.slice(0,42)){if(!ii(o,e))return[];let a={x:Ge(o.x,5-e,e-5),z:Ge(o.z,-195,195)},l=r.at(-1);if(!l){r.push(a);continue}let c=te(l,a);if(!(c<.75)){if(c>=s){r.push({x:l.x+(a.x-l.x)*s/c,z:l.z+(a.z-l.z)*s/c}),s=0;break}r.push(a),s-=c}}return s>dp-3?i:r}var Ur=n=>n.reduce((e,t,i)=>i?e+te(t,n[i-1]):0,0);function oa(n,e){for(let t=1;t<n.length;t++){let i=n[t-1],r=n[t],s=te(i,r);if(s>=e)return{x:i.x+(r.x-i.x)*e/s,z:i.z+(r.z-i.z)*e/s};e-=s}return n.at(-1)}function Wi(n,e){let t=n.line||Nr(n);return t.some((i,r)=>{if(!r)return!1;let s=t[r-1],o=i.x-s.x,a=i.z-s.z,l=Ge(((e.x-s.x)*o+(e.z-s.z)*a)/(o*o+a*a||1),0,1);return(e.x-s.x-l*o)**2+(e.z-s.z-l*a)**2<=25})}function mc(n,e,t){n.save(),n.lineWidth=10,n.lineJoin=n.lineCap="round",n.strokeStyle=t,n.beginPath(),e.forEach((i,r)=>r?n.lineTo(i.x,i.z):n.moveTo(i.x,i.z)),n.stroke(),n.lineWidth=.7,n.strokeStyle="#ffe3a8",n.stroke(),n.restore()}function pp(){let n=1;return(e,t,i,r,s,o,a,l,c=32)=>{let h=e.position.x,d=e.position.y,u=e.position.z,m=Math.sin(t),v=Math.cos(t),M=Math.cos(i),x=Math.sin(i),y=-r*M*m+s*v,S=o-r*x,A=r*M*v+s*m,T=1;if(!a(h+y,d+S,u+A)){let p=0,_=1;for(let f=0;f<7;f++){let g=(p+_)/2;a(h+y*g,d+S*g,u+A*g)?p=g:_=g}T=p}return n=Math.min(T,n+Math.max(l,0)*2.8),n*r<Math.min(r*.68,r>9?7:4.25)?!1:(e.position.set(h+y*n,d+S*n,u+A*n),e.lookAt(h+c*m*M,d+c*x,u-c*v*M),!0)}}function mp(n,e,t,i){let r=document.getElementById("perspective"),s=e+"-view",o;try{o=localStorage.getItem(s)}catch{}n.third=o?o==="third":e==="polar";function a(){r.textContent=n.third?"3P":"1P",r.title="Switch to "+(n.third?"first":"third")+" person (K)",r.setAttribute("aria-label",r.title)}function l(){if(t()){n.third=!n.third;try{localStorage.setItem(s,n.third?"third":"first")}catch{}a(),i(n.third?"Third person \xB7 Aim for first person":"First person")}}a(),r.onclick=l,addEventListener("keydown",c=>{c.code==="KeyK"&&!c.repeat&&l()})}function gp(n,e,t,i,r,s){if(e.dead||e.ride>=0||e.freeze||e.shield||e.mounted||e.signalAt>n.time)return;let o=t(e),a=Math.sin(e.yaw),l=-Math.cos(e.yaw),c=e.pitch>1?0:Ge(42+55*e.pitch,4,82),h=e.x,d=e.z,u=o;for(let S=0;S<c;S+=.5){let A=Math.min(.5,c-S),T=Math.tan(e.pitch)+.13-(S+A*.5)*.0095,p=bi(n,h,u,d,a,T,l,A,.04);if(p<A){let _=Math.max(0,p-.18);h+=a*_,u+=T*_,d+=l*_;break}if(h+=a*A,d+=l*A,u+=T*A,u<=it(h,d,n.map)+.18||Math.abs(h)>=n.span-1||Math.abs(d)>=199)break}let m=it(h,d,n.map);u=Math.max(m+.17,u);let v=m+.17;for(let S of n.solid)!S.open&&Math.abs(S.x-h)<S.w&&Math.abs(S.z-d)<S.d&&S.h<u+.12&&(v=Math.max(v,S.h+.17));let M={i:e.i,x:h,z:d,y:v,start:n.time,end:n.time+12},x=v+24;for(let S of n.solid)!S.open&&Math.abs(S.x-h)<S.w&&Math.abs(S.z-d)<S.d&&S.base>v&&(x=Math.min(x,S.base-.18));M.high=Math.max(v,x),n.signals.push(M),e.signalAt=n.time+25,e.camo=e.blend=0,s(n,"signal",e.i,{x:h,z:d,y:v});let y=S=>!ze(S.i,e.i)&&Math.hypot(te(M,S),v-S.y)<4.5&&Mt(n,M,S,v+.16,S.y+.86);for(let S of n.players)!S.off&&!S.dead&&S.ride<0&&y(S)&&i(n,S.i,28,e.i,"Signal flare",M);for(let S of n.squad)S.hp&&y(S)&&r(n,S,28,s)}function xp(n,e,t,i){let r=n.players[e.target];if(!r||e.timer>0||e.timer<=-2||e.lost)return;let s=te(r,e);if(r.off||r.dead||r.shield||r.life!==e.life||s>=16||i(n,r)){e.lost=!0;return}let o=Math.min(1,t*5.6/(s||1));e.x+=(r.x-e.x)*o,e.z+=(r.z-e.z)*o,e.y=it(e.x,e.z,n.map)}var fu=n=>n.crane?"crane":n.tower?"sniper tower":n.hall!=null?"watch house":n.hut!=null?"armory":"bunker";function gc(n,e,t,i=!1){let r=n.roofs[t];if(!r)return null;if(r.building)return ip(n,e,t,i);let s=e.roof>=0,o=e.x-r.x,a=e.z-r.z,l=r.crane?1.5:7,c=r.crane?2:5.35,h=Math.hypot(Math.max(0,Math.abs(o)-l),Math.max(0,Math.abs(a)-c)),d=(e.classId??e.gun)===1?12:6;if(s?e.roof!==t:h>d||!r.crane&&!r.tower&&Math.abs(o)<7&&Math.abs(a)<5.32)return null;let u=[];function m(v,M,x,y,S=!1){let A={n:t,down:s,x:r.x+v,z:r.z+M,tx:r.x+x,tz:r.z+y,rope:i||!S,gap:h},T=te(e,A);!s&&T>d+3||(A.cost=T-(S?2.5:0),u.push(A))}for(let v of[-1,1])if(r.crane){m(0,v*4.4,0,v*2.45,!0);let M=Ge(o,-2.64,2.64);m(M,v*4.4,M,v*2.35)}else if((r.tower||v===-r.j)&&m(v*8.2,0,v*5.65,0,!0),!s||i){for(let M of[Ge(a,-3.5,3.5),0,-2.6,2.6])m(v*8.25,M,v*5.85,M);for(let M of[Ge(o,-5.6,5.6),0,-3,3])m(M,v*6.45,M,v*3.6)}u.sort((v,M)=>v.cost-M.cost);for(let v of u)if(!zt(n,v.x,v.z,.48)&&!(!s&&!Mt(n,e,v,e.y+1,it(v.x,v.z,n.map)+1,.33))&&!n.ceilings.some(M=>M.roof===t&&Math.abs(v.tx-M.x)<M.w+.46&&Math.abs(v.tz-M.z)<M.d+.46))return v;return null}function du(n,e,t=!1){if(e.ride>=0||e.dead||e.climb||e.leap)return null;if(e.roof>=0)return gc(n,e,e.roof,t);let i=null;for(let r=0;r<n.roofs.length;r++){if(te(n.roofs[r],e)>22)continue;let s=gc(n,e,r,t);s&&(!i||s.gap<i.gap)&&(i=s)}return i}function xc(n,e){if(!e)return!1;let t=e.rope;return n.climb={...e,elapsed:0,duration:t?.98:1.55,ox:n.x,oz:n.z,oy:n.y},n.low=n.prone=!1,n.lean=0,n.aim=!1,n.shield=0,n.blend=0,!0}function pu(n,e,t){let i=e.climb,r=n.roofs[i.n];i.elapsed+=t;let s=Math.min(1,i.elapsed/i.duration),o=i.down?1-s:s,a=(u,m,v)=>u+(m-u)*Ge(v,0,1),l=i.hatch?r.h-4.06:it(i.x,i.z,n.map),c=o/.24,h=(o-.79)/.21;e.x=a(a(i.down?i.x:i.ox,i.x,c),i.down?i.ox:i.tx,h),e.z=a(a(i.down?i.z:i.oz,i.z,c),i.down?i.oz:i.tz,h);let d=r.h+(i.rope?1.07:.15);e.y=a(a(a(i.down?l:i.oy,l,c),d,(o-.24)/.55),r.h,h),s>=1&&(e.roof=i.down?-1:i.n,e.climb=null,e.y=i.down?l:r.h)}function yp(n,e,t,i){if(!ii(t,n.span)||!so.includes(t.job))return;let r=n.squad.filter(s=>ze(s.i,e.i)&&s.hp);if(r.length){if(t.job==="Medic"&&!r.some(s=>s.slot===0))return i(n,"message",e.i,{text:"Medic down"});if(t.job==="Medic")return Lv(n,e,r.find(s=>s.slot===0),i);for(let s of r)s.order=t.job,s.leader=e.i,s.mark={x:t.x,z:t.z},s.think=0,s.wing=null;i(n,"message",e.i,{text:"Orders received \xB7 "+t.job})}}function Rv(n,e,t){let i=jn(n,e),r=jn(n,t);if(i){let s=i,o=e.x-s.x,a=e.z-s.z,l=r===s?Math.round(t.y/4):0,c=Math.round(e.y/4),h=Math.abs(o)>3&&Math.abs(a)<3.65&&(o>0?e.y<=4:s.levels===3&&e.y>=4);if(h||l!==c){let d=h?o>0?0:1:Math.min(c,l<c?c-1:c),u=d?-1:1,m=l>d?1:-1,v=s.x+u*4.1,M=s.z+u*m*4.3;return h||Math.abs(e.x-v)<.72&&Math.abs(e.z-M)<.85?{x:v,z:s.z-u*m*4.45}:Math.abs(e.z-M)>.75?{x:s.x,z:M}:{x:v,z:M}}if(r!==s)return{x:s.x,z:s.z+Math.sign(t.z-s.z||1)*7};if(Math.sign(t.z-s.z)!==Math.sign(a)&&Math.abs(a)>1)return{x:s.x,z:s.z}}else if(r){let s=e.z>r.z?1:-1;return Math.abs(e.x-r.x)>1.2||Math.abs(e.z-r.z)>7.8?{x:r.x,z:r.z+s*7}:{x:r.x,z:r.z+s*4}}return t}function rs(n,e,t,i=1.6){if(!t||te(e,t)<i&&Math.abs((t.y??e.y)-e.y)<2)return null;let r=Rv(n,e,t);return jn(n,e)?(e.waypoint=r,Math.atan2(r.x-e.x,e.z-r.z)):gr(n,e,r)}var yc=n=>n!=null&&n.hp>0&&!n.dead&&!n.off;function ss(n,e){return e.patientSlot!=null?n.squad.find(t=>t.i===e.i&&t.slot===e.patientSlot):n.players[e.patient]}function Pv(n,e,t){let i=[];for(let r of[...n.players,...n.squad]){if(!ze(r.i,e.i)||!yc(r)||r===e||r.air||r.climb||r.leap||r.ride>=0||r.roof>=0)continue;let s=r.slot==null?t:110;if(r.hp>=s-.15)continue;let o=te(e,r);if(r===e.unreachable&&e.retryAt>n.time&&!(r.i===e.call&&r.slot==null&&e.request>n.time))continue;let l=(1-r.hp/s)*100+(r.retreat?16:0)+(r.i===e.call&&r.slot==null&&e.request>n.time?28:0)-Math.min(47,o*.44)+(r===ss(n,e)?e.healing?26:12:0);i.push({p:r,score:l})}return i.sort((r,s)=>s.score-r.score)[0]?.p}function Iv(n,e,t){let i=null,r=-1/0,s=n.squad.find(o=>o.i===e.i&&!o.slot&&yc(o));for(let o of n.walls)if(!(o.h<1||o.k==="lintel"||te(e,o)>26||o.k==="pine"))for(let a of[-1,1])for(let l of["x","z"]){let c=o.x+(l==="x"?a*(o.w+1):0),h=o.z+(l==="z"?a*(o.d+1):0),d={x:c,z:h,y:it(c,h,n.map)};if(zt(n,c,h,.61)||te(e,d)>23||Math.abs(e.y-d.y)>4||n.fires.some(m=>!ze(m.i,e.i)&&Wi(m,d))||Mt(n,d,t,d.y+1.35,t.y+1.4))continue;let u=-te(e,d)-.22*te(d,s||e)+.35*te(t,d);u>r&&(r=u,i=d)}return i||(s&&s!==e?{x:s.x,z:s.z,y:s.y}:null)}function vp(n,e,t,i,r,s){let o=n.players[e.leader]||n.players[e.i],a=!o.off&&!o.dead,l=e.slot===0,c=l?Pv(n,e,s):null;if(e.patient=e.patientSlot=null,e.hp<=49&&!e.retreat&&(e.retreat=!0,e.nextCover=0),e.retreat)if(e.hp>=91||n.time-e.lastHit>13)e.retreat=!1,e.cover=null;else{if(n.time>=e.nextCover&&(e.cover=Iv(n,e,t),e.nextCover=n.time+4),e.cover&&te(e,e.cover)>1.05)return rs(n,e,e.cover,.8);if(!l||!c||te(e,c)>3.5)return null}if(c){let d=te(e,c)+Math.abs(e.y-c.y);if(e.seeking!==c||d<e.bestDistance-.8||e.healing)e.seeking=c,e.bestDistance=d,e.progressAt=n.time;else if(n.time-e.progressAt>5)return e.unreachable=c,e.retryAt=n.time+9,e.seeking=null,e.request=0,null;c.slot==null?e.patient=c.i:e.patientSlot=c.slot;let u=Mt(n,e,c,e.y+1.1,c.y+.86);return rs(n,e,c,u?2.55:.55)}if(l){e.seeking=null;let u=n.squad.filter(v=>v.i===e.i&&v.slot&&yc(v)&&!v.air)[0]||o,m=Math.atan2(t.x-u.x,t.z-u.z);for(let v of[0,.95,-.95,1.6,-1.6]){let M=u.x-7*Math.sin(m+v),x=u.z-7*Math.cos(m+v),y={x:M,z:x,y:it(M,x,n.map)};if(!(zt(n,M,x,.65)||te(y,o)<5.5))return rs(n,e,y,1.8)}return null}if(e.order==="Cover"&&e.mark){let d=e.mark.x+(e.slot===1?-4:4),u=e.mark.z;return rs(n,e,zt(n,d,u,.5)?e.mark:{x:d,z:u})}if(e.order==="Protect"&&a){let d=o.x+(e.slot===1?-5:5),u=o.z;return rs(n,e,jn(n,o)||zt(n,d,u,.5)?o:{x:d,z:u,y:o.y},2.3)}if(e.mark&&e.order==="Attack"){if(te(e,e.mark)>5&&!i)return rs(n,e,e.mark,3);e.mark=null}if(t.dead||t.off)return null;let h=r(n,e,t);return e.slot===1&&e.wing&&te(e,t)<25&&i&&(h=null),rs(n,e,h)}function _p(n,e,t,i){e.healing=!1;let r=ss(n,e),s=r?.slot==null?i:110;!yc(r)||r.hp>=s||r.ride>=0||r.leap||r.climb||r.roof>=0||e.hit||r.hit||n.time-(r.lastHit??r.last??-20)<1.5||te(e,r)>3.6||Math.abs(r.y-e.y)>1.75||!Mt(n,e,r,e.y+1.1,r.y+.86)||(r.hp=Math.min(s,r.hp+t*14),e.healing=!0,r.hp>s-.25&&(r.hp=s,e.think=0,e.patient===e.call&&(e.request=0)))}function Lv(n,e,t,i){t.request=n.time+12,t.call=e.i,t.think=0,i(n,"message",e.i,{text:e.hp>=125?"Full health \xB7 Medic on team duty":e.roof>=0?"Meet medic at ground level":"Medic requested \xB7 Find cover"})}var Dv=(n,e=!1)=>Ge(.285-n*.0045,.06,.26)*(e?.72:1);function Nv(n,e,t){let i=te(e,t);if(i>52)return e.wing=null,t;if(!e.slot)return i>22?t:null;if(!e.wing||te(e.wing.origin,t)>11||e.wing.id!==t.i){let r=Gt(n.players[e.i],t),s=e.slot===1?-1:1,o=Math.cos(r)*s,a=Math.sin(r)*s;e.wing=null;for(let l of[17,12,21,8])for(let c of[4,11,-6]){let h={x:t.x+o*l+a*c*s,z:t.z+a*l-o*c*s};if(zt(n,h.x,h.z,.85))continue;let d=Mt(n,h,t,it(h.x,h.z,n.map)+1.4,t.y+1.2);if((!e.wing||d)&&(e.wing={...h,id:t.i,origin:{x:t.x,z:t.z}}),d)return e.wing}}return e.wing&&te(e,e.wing)>2?e.wing:null}var Mp=new WeakMap;var Uv=(n,e)=>!zt(n,e.x,e.z,1.15)&&!n.ceilings.some(t=>Math.abs(t.x-e.x)<t.w+1&&Math.abs(t.z-e.z)<t.d+1)&&!n.vehicles.some(t=>!t.respawn&&te(t,e)<4)&&!n.players.some(t=>te(t,e)<(t.i===e.i?3:10))&&!n.fires.some(t=>Wi(t,e));function Fv(n,e,t){let i=[];for(let r=0;r<3;r++){let s=!1;e:for(let o of[6,11,15,20,26,33,42])for(let a=0;a<24;a++){let l=r*2.094+a*.262,c=t.x+o*Math.cos(l),h=t.z+o*Math.sin(l);if(!(!Uv(n,{x:c,z:h,i:e})||i.some(d=>te(d,{x:c,z:h})<5))){i.push({i:e,slot:r,x:c,z:h,y:it(c,h,n.map)+27+3*r,hp:110,order:"Attack",leader:e,until:n.time+80,yaw:e?Math.PI:0,air:!0,walk:0,hit:0,next:0,think:0}),s=!0;break e}}if(!s)return[]}return i}function bp(n,e,t,i){let r=e.i;if(t.directive&&yp(n,e,t.directive,i),ii(t.drop,n.span)&&n.dropAt[r]<=n.time){let s=Fv(n,r,t.drop);if(s.length!==3){i(n,"message",r,{text:"No clear drop zone \xB7 Choose open snow"});return}for(let o of n.players)ze(o.i,r)&&(n.dropAt[o.i]=n.time+90);n.squad.push(...s),i(n,"drop",r,{x:t.drop.x,z:t.drop.z})}if(ii(t.burn,n.span)&&e.napalm){if(n.fires.some(l=>ze(r,l.i))){i(n,"message",r,{text:"Team napalm already active \xB7 Charge saved"});return}let s=Nr(t.burn,n.span);if(!s.length)return;e.napalm=!1;let{x:o,z:a}=oa(s,Ur(s)/2);n.fires.push({x:o,z:a,i:r,line:s,start:n.time+2.4,end:n.time+11.4,next:n.time+2.4,lit:!1}),i(n,"napalm",r,{x:o,z:a})}}function fi(n,e,t,i,r=!1){e.hp<=0||(e.hp=Math.max(0,e.hp-t),e.hit=.22,e.lastHit=n.time,e.think=0,i(n,"trooper",e.i,{head:r,x:e.x,y:e.y+(r?1.68:1),z:e.z,down:!e.hp}))}function Sp(n,e,{log:t,damage:i,eye:r,concealed:s,whiteout:o,sheltered:a,destroy:l,maxHP:c}){n.fires=n.fires.filter(h=>{if(n.time>=h.end)return!1;if(n.time<h.next)return!0;if(!h.lit){h.lit=!0;for(let u=0;u<=Ur(h.line);u+=12){let{x:m,z:v}=oa(h.line,u);t(n,"burst",h.i,{x:m,y:it(m,v,n.map),z:v})}}h.next+=.5;let d=u=>Wi(h,u)&&Math.abs(u.y-it(u.x,u.z,n.map))<2.7&&!a(n,u);for(let u of n.players)!ze(u.i,h.i)&&d(u)&&i(n,u.i,18,h.i,"Napalm");for(let u of n.squad)!ze(u.i,h.i)&&d(u)&&fi(n,u,18,t);for(let u of n.vehicles)!u.respawn&&u.driver<0&&d(u)&&(u.hp=Math.max(0,u.hp-18),u.hp||l(n,u,h.i));return!0});for(let h of n.squad){if(h.until<=n.time||!h.hp)continue;let d=Ln(n,h);if(h.hit=Math.max(0,h.hit-e),h.air){let m=it(h.x,h.z,n.map);h.y=Math.max(m,h.y-6.5*e),h.y===m&&(h.air=!1,h.next=n.time+.65+.3*h.slot);continue}if(n.time>=h.think){h.think=n.time+.26+h.slot*.035;let m=o(n,h),v=S=>!m&&te(h,S)<65&&Mt(n,h,S,h.y+1.5,S===d?r(S)-.18:S.y+.96),M=n.players.filter(S=>!ze(S.i,h.i)&&!S.dead&&!S.off&&!S.shield&&!s(h,S)&&!m&&te(h,S)<55&&Mt(n,h,S,h.y+1.5,r(S)-.18)).sort((S,A)=>te(h,S)-te(h,A)),x=!!M.length;x&&(d=M[0]);let y=n.squad.find(S=>!ze(S.i,h.i)&&S.hp>0&&v(S));Mp.set(h,x?d:y),h.dir=null,h.waypoint=null,!m&&(h.retreat||h.hp<=49||h.order!=="Attack"||h.slot===0||h.mark||!s(h,d))&&(h.dir=vp(n,h,d,x,Nv,c))}h.slot===0&&_p(n,h,e,c),h.retreat&&n.time-h.lastHit>5&&(!h.slot||!n.squad.some(m=>m.i===h.i&&!m.slot&&m.hp))&&(h.hp=Math.min(110,h.hp+e*6));let u=h.healing||h.retreat?null:Mp.get(h);if(u&&n.players[u.i]===u&&(d=u),u&&u.hp&&!u.dead&&!u.shield&&(h.yaw=Gt(h,u),h.next<=n.time)){h.next=n.time+1.12+Math.random()*.82;let m=u===d?r(u)-.22:u.y+1;if(o(n,h)||u===d&&s(h,d)||!Mt(n,h,u,h.y+1.46,m))continue;let v=Math.random()<Dv(te(h,u),h.dir!=null);t(n,"squadFire",h.i,{x:h.x,y:h.y+1.46,z:h.z,X:u.x+(v?0:1.55*Math.cos(h.yaw)),Y:m+(v?0:.36),Z:u.z+(v?0:1.55*Math.sin(h.yaw))}),v&&(u===d?i(n,u.i,5,h.i,"Reinforcements",h):fi(n,u,12,t))}if(h.dir!=null){if(h.healing&&te(h,ss(n,h))<2.6){h.dir=null;continue}if(h.waypoint&&te(h,h.waypoint)<.22){h.think=0;continue}u||(h.yaw+=Ge(nn(h.dir-h.yaw),-e*8,e*8));let m=e*(h.retreat||h.slot===0&&ss(n,h)?9:7.2+h.slot*.4),v=Math.sin(h.dir)*m,M=-Math.cos(h.dir)*m;for(let x of n.squad)!h.waypoint&&x!==h&&te(x,h)<1.4&&(v+=(h.x-x.x)*e*2,M+=(h.z-x.z)*e*2);for(let x of n.doors)if(!x.open&&Math.abs(x.base-h.y)<1.5&&te(h,x)<2.25&&v*(x.x-h.x)+M*(x.z-h.z)>0){x.open=!0,t(n,"door",h.i,{x:x.x,z:x.z});for(let y of n.traps)n.doors[y.door]===x&&!ze(y.i,h.i)&&y.arm<=0&&(fi(n,h,70,t),y.life=0)}ds(n,h,h.x+v,h.z,.4,zt,it),ds(n,h,h.x,h.z+M,.4,zt,it),h.walk+=e*10}}n.squad=n.squad.filter(h=>h.hp>0&&h.until>n.time)}function wp({i:n,slot:e,x:t,y:i,z:r,yaw:s,air:o,hp:a,walk:l,hit:c,until:h,order:d,leader:u,mark:m,patient:v,patientSlot:M,healing:x,retreat:y,lastHit:S}){return{i:n,slot:e,x:t,y:i,z:r,yaw:s,air:o,hp:a,walk:l,hit:c,until:h,order:d,leader:u,mark:m,patient:v,patientSlot:M,healing:x,retreat:y,lastHit:S}}function Tp(n,e){let t=Math.sin(e.yaw),i=Math.cos(e.yaw);n.x=e.x+i*n.u-t*n.w,n.z=e.z+i*n.w+t*n.u,n.y=e.y+n.h}function zv(n,e,t){for(let[i,r]of n.vehicles.entries()){if(r.respawn||te(e,r)>4)continue;let s=r.type==="tank",o=r.type==="heli",a=Math.sin(r.yaw),l=Math.cos(r.yaw),c=e.x-r.x,h=e.z-r.z,d=l*c+a*h,u=l*h-a*c,m=e.y-r.y,v=s?2.05:o?1.38:.72,M=s?3.05:o?2.53:1.54,x=s?2.68:o?2.86:1.37;if(!(Math.abs(d)>v||Math.abs(u)>M||m>x||m<0))return e.sticky?(Math.abs(d)/v>Math.abs(u)/M?d=(Math.sign(d)||1)*(s?2.22:v):u=(Math.sign(u)||1)*(s?u>0?2.9:3.1:M),Object.assign(e,{u:d,w:u,h:Ge(m,.52,s?1.26:o?1.7:.83),mount:i,rest:!0}),Tp(e,r),t(n,"message",e.i,{text:"C4 attached \xB7 "+mr[r.type]+" \xB7 Tap Detonate"}),!0):(e.at=n.time,!0)}return!1}function Ap(n,e,t,i,r){let s=n.bombs.find(d=>d.sticky&&d.i===e.i);if(t.plastic&&s){n.time>=s.at&&!(e.ride>=0&&e.ride===s.mount)&&(s.trigger=!0);return}if(e.ride>=0||n.time<e.throwAt||e.shield||e.freeze)return;let o=!!t.plastic;if(o?!e.charges:!e.frags)return;o?e.charges--:e.frags--;let a=o?13:20,l=Ge(e.pitch+(o?.1:.085),-1.35,1.49),c=a*Math.cos(l),h={i:e.i,sticky:o,x:e.x,y:i(e)-.18,z:e.z,vx:Math.sin(e.yaw)*c,vz:-Math.cos(e.yaw)*c,vy:a*Math.sin(l),at:n.time+(o?.45:1.8),mount:-1,rest:!1};e.throwAt=n.time+.66,e.cd=Math.max(e.cd,.38),e.camo=e.blend=0,e.last=n.time,n.bombs.push(h),r(n,"toss",e.i,{x:e.x,y:h.y,z:e.z,sticky:o})}function kv(n,e,t,i){e.vy-=16*t;let r=Math.hypot(e.vx,e.vy,e.vz),s=r*t;if(!r)return;let o=e.vx/r,a=e.vy/r,l=e.vz/r,c={},h=bi(n,e.x,e.y,e.z,o,a,l,s,.085,c),d=h<s?Math.max(0,h-.025):h;e.x+=d*o,e.y+=d*a,e.z+=d*l;let u=it(e.x,e.z,n.map)+.115;if(!zv(n,e,i)){if(!e.sticky)for(let m of n.players)m.i%2!==e.i%2&&!m.dead&&m.ride<0&&te(e,m)<.62&&e.y>m.y&&e.y<m.y+(m.low?1.1:2)&&(e.at=n.time);if(e.y<=u||h<s||Math.abs(e.x)>=ms||Math.abs(e.z)>=Yn){let m=Math.abs(c.face)||2;if(e.y<=u&&(e.y=u,m=2),Math.abs(e.x)>=ms||Math.abs(e.z)>=Yn||e.sticky||r<4||e.bounced){e.rest=!0;return}e.bounced=!0,e.vx*=m===1?-.26:.31,e.vz*=m===3?-.26:.31,e.vy*=m===2?-.28:.36}}}function Ov(n,e,{log:t,damage:i,destroy:r}){let s=e.sticky?"C4":"Grenade";t(n,"burst",e.i,{x:e.x,y:e.y,z:e.z});let o=(l,c=1)=>{let h=Math.hypot(te(e,l),e.y-l.y-c);return h>7||!Mt(n,e,l,e.y,l.y+c)?0:Math.max(0,Math.round((e.sticky?180:145)*(1-h/7)))};for(let l of n.players)if(l.i%2!==e.i%2&&l.ride<0&&!l.dead){let c=o(l,l.low?.55:.95);c&&i(n,l.i,c,e.i,s,e)}for(let[l,c]of n.vehicles.entries()){if(c.respawn||c.driver===e.i)continue;let h=l===e.mount?c.max:o(c);h&&(c.driver>=0?i(n,c.driver,h,e.i,s,e):(c.hp=Math.max(0,c.hp-h))===0&&r(n,c,e.i))}for(let l of n.squad)if(l.i%2!==e.i%2&&l.hp){let c=o(l);c&&fi(n,l,c,t)}ps(n,e,e.sticky?200:55,e.sticky?1.6:3,e.i,t);let a=n.yeti;if(a?.hp&&a.owner%2!==e.i%2){let l=o(a,1.3);l&&(a.hp=Math.max(0,a.hp-l),a.hit=.22,a.hp||(a.fall=1.15,t(n,"slain",e.i,{x:a.x,y:a.y+.8,z:a.z})))}}function Ep(n,e,t){n.bombs.length&&(n.bombs=n.bombs.filter(i=>{let r=n.vehicles[i.mount];return r?.respawn||i.sticky&&n.players[i.i].dead?!1:(r?Tp(i,r):i.rest||kv(n,i,e,t.log),i.trigger||!i.sticky&&n.time>=i.at?(Ov(n,i,t),!1):!0)}))}function Cp(n,e,t){if(!n.wild)return;let i=a=>!a.off&&!a.dead&&!a.shield&&!a.climb&&a.ride<0&&a.roof<0&&Math.abs(a.z)<161;if(!n.bear){if(n.time<n.wild)return;let a=n.caves.flatMap(c=>[-1,1].map(h=>({x:c.x,z:c.z+h*(c.d+1)}))).filter(c=>!zt(n,c.x,c.z,1)&&n.players.every(h=>h.dead||te(c,h)>23));if(!a.length){n.wild=n.time+8;return}let l=a[Math.floor(Math.random()*a.length)];n.bear={...l,den:l,y:it(l.x,l.z,n.map),walk:0,yaw:0,swipe:0,next:n.time+1,leave:n.time+38,target:-1,think:0},t(n,"roar",-1,l)}let r=n.bear;if(n.time>=r.think){r.think=n.time+.38;let a=d=>d.ping&&n.time-d.ping.at<4,l=d=>te(d,r)-(a(d)?32:0),c=n.time<r.leave&&n.players.filter(i).filter(d=>te(d,r)<(a(d)?115:75)&&(!d.camo&&d.blend<1||a(d)||te(d,r)<5)).sort((d,u)=>l(d)-l(u))[0];r.target=c?c.i:-1;let h=c||(n.time<r.leave?{x:0,z:0}:r.den);r.yaw=gr(n,r,h),r.still=te(r,h)<2.4}if(n.time>=r.leave&&(te(r,r.den)<3||n.time>r.leave+15)){n.bear=null,n.wild=n.time+35+Math.random()*40;return}let s=n.players[r.target],o=s&&i(s)&&te(r,s)<3.15&&Math.abs(r.y-s.y)<2.2&&Mt(n,r,s,r.y+1,s.y+1);if(r.swipe>0)r.swipe=Math.max(0,r.swipe-e),!r.swipe&&o&&(s.slow=Math.max(s.slow,1.35),s.hit=.25,s.blend=s.camo=0,s.hp=Math.max(1,s.hp-15),s.last=n.time,t(n,"message",s.i,{text:"Bear swipe \xB7 Slowed!"}));else if(o)r.yaw=Gt(r,s),n.time>r.next&&(r.swipe=.85,r.next=n.time+4,t(n,"roar",s.i,{x:r.x,z:r.z}));else if(!r.still){let a=e*(s?8.4:6.6),l=r.x+Math.sin(r.yaw)*a,c=r.z-Math.cos(r.yaw)*a;zt(n,l,r.z,.43)||(r.x=l),zt(n,r.x,c,.43)||(r.z=c),r.y=it(r.x,r.z,n.map),r.walk+=e*9}}var Fr=125,Kt=[{name:"Vektor 32",type:"Assault rifle",cap:32,cd:.105,power:22,spread:.009,load:1.65,zoom:42},{name:"Lynx 6",type:"Sniper rifle",cap:6,cd:1.15,power:96,spread:.001,load:2.2,zoom:13},{name:"Mistral 45",type:"Submachine gun",cap:45,cd:.072,power:15,spread:.022,load:1.35,zoom:46},{name:"Ridge 8",type:"Shotgun",cap:8,cd:.74,power:16,spread:.076,load:1.9,zoom:51},{name:"Skylance",type:"Door gun",cap:60,cd:.14,power:20,spread:.017,load:2.65,zoom:37},{name:"Frostbite AA",type:"Anti-air launcher",cap:1,cd:.6,power:180,load:4,zoom:43},{name:"Boreal 90",type:"Tank cannon",cap:5,cd:1.52,power:128,spread:.0014,load:3.7,zoom:24},{name:"Atlas 12",type:"Tripod cannon",cap:12,cd:.35,power:79,spread:.003,load:3.4,zoom:30},{name:"Aurora 18",type:"Marksman rifle",cap:18,cd:.26,power:51,spread:.004,load:2.05,zoom:25},{name:"Tempest 60",type:"Light machine gun",cap:60,cd:.092,power:20,spread:.016,load:3.05,zoom:41}],ao=["Arc snare","Tracker beacon","Ice trap","Echo decoy","Door charge"],wt=n=>n.y+(n.ride>=0?n.air?1.12:n.tank?1.82:1.48:n.prone?.415:n.low?.72:1.63),Bv=["58 damage + slow \xB7 3.6 m","Marks enemy on radar for 9s \xB7 9 m","Freezes for 3s \xB7 3.6 m","Fakes enemy radar contact every 3s","70 damage when the enemy opens the door"],Pp=(n,e)=>({i:n,x:[0,-8,8][n>>1]*gs(n),y:0,z:gs(n)*kc,yaw:n%2?Math.PI:0,pitch:0,low:!1,prone:!1,lean:0,cannon:!1,mounted:!1,special:!1,rare:0,gun:e,clips:Kt.map(t=>t.cap),cd:0,reload:0,hp:Fr,score:0,streak:0,strike:!1,napalm:!1,tank:!1,launcher:!1,lock:0,dead:0,shield:0,shot:0,walk:0,hit:0,ride:-1,air:!1,kit:4,frags:2,charges:1,throwAt:0,roof:-1,climb:null,leap:null,knife:!1,swing:0,silent:!1,superScope:!1,longZoom:!1,thermal:!1,signalAt:0,jumpAt:0,cool:0,blinkAt:0,camo:0,blend:0,armour:0,rush:0,ir:0,irCool:0,freeze:0,trap:0,slow:0,scan:0,ping:null,seq:0,last:-20,life:0,aim:!1}),Ip=(n=0,e=[0,0],t=!1)=>{let i={...ba(n,t),players:e.map((r,s)=>Pp(s,r)),time:-3,win:-1,events:[],id:0,bombs:[],traps:[],yeti:null,signals:[],rounds:[],storms:[],rockets:[],barrages:[],hold:!1,control:0,clock:[0,0],reloadAt:e.map(()=>0),dropAt:e.map(()=>0),squad:[],fires:[]};if(t)for(let r of i.players)Fc(r);return i.collapse=(r,s)=>af(i,r,s,zn,Ke,fi),i.whistle=Op(i),i};function Ke(n,e,t,i={}){n.events.push({k:e,i:t,id:++n.id,...i}),n.events.length>48&&n.events.shift()}var _c=(n,e)=>n.vehicles.findIndex(t=>t.driver<0&&!t.respawn&&!t.patrol&&Math.abs(e.y-t.y)<2&&te(t,e)<(t.type==="heli"?5.8:t.type==="tank"?4.6:3.5));function vc(n,e,t,i,r){if(e.roof>=0){let o=n.roofs[e.roof],a=(u,m)=>!n.ceilings.some(v=>v.roof===e.roof&&Math.abs(v.x-u)<v.w+r&&Math.abs(v.z-m)<v.d+r),[l,c]=cu(o),h=l-r,d=c-r;a(e.x+t,e.z)&&(e.x=Ge(e.x+t,o.x-h,o.x+h)),a(e.x,e.z+i)&&(e.z=Ge(e.z+i,o.z-d,o.z+d)),e.y=o.h;return}let s=Math.max(1,Math.ceil(Math.hypot(t,i)/.28));for(let o=0;o<s;o++){if(e.ride<0||e.ride==null){ds(n,e,e.x+t/s,e.z,r,zt,it),ds(n,e,e.x,e.z+i/s,r,zt,it);continue}zt(n,e.x+t/s,e.z,r)||(e.x+=t/s),zt(n,e.x,e.z+i/s,r)||(e.z+=i/s)}e.ride>=0&&(e.y=it(e.x,e.z,n.map))}function oo(n,e,t){e.respawn||(delete e.patrol,e.hp=0,e.respawn=ef[e.type],Ke(n,"blast",t,{x:e.x,y:e.y,z:e.z,vehicle:e.type}))}function Lp(n,e,t=!1){let i=n.vehicles[e.ride];if(i){if(t)oo(n,i,e.i);else{if(e.air&&(zt(n,e.x,e.z,4.1)||Math.abs(e.z)<70&&it(e.x,e.z,n.map)>0||n.ceilings.some(o=>Math.abs(o.x-e.x)<o.w+3&&Math.abs(o.z-e.z)<o.d+3))){Ke(n,"message",e.i,{text:"Land over open snow"});return}let r=e.air?4.2:e.tank?3.8:2.1,s;for(let o=0;o<12;o++){let a=e.yaw+o*Math.PI/6,l=e.x+Math.cos(a)*r,c=e.z+Math.sin(a)*r;if(!zt(n,l,c,.63)&&Mt(n,e,{x:l,z:c},it(e.x,e.z,n.map)+.7,it(l,c,n.map)+.7,.2)){s={x:l,z:c};break}}if(!s){Ke(n,"message",e.i,{text:"Move clear of cover to exit"});return}i.y=it(i.x,i.z,n.map),Object.assign(e,s,{y:it(s.x,s.z,n.map)})}i.driver=-1,i.speed=0,e.ride=-1,e.air=e.tank=!1,e.reload=0,e.cd=.3}}function Gv(n,e){if(e.ride>=0){Lp(n,e);return}let{door:t,roof:i,route:r,pickup:s}=bc(n,e);if(s)return Ju(n,e,s,Ke,Kt);if(t>=0)return kp(n,t,e);if(i>=0)return xc(e,r);let o=_c(n,e),a=n.vehicles[o];if(!a){Ke(n,"message",e.i,{text:"Move within 6 m of a tower, crane or bunker, or approach a door or vehicle"});return}e.knife=!1,e.launcher=!1,e.lock=0,e.camo=0,a.driver=e.i,e.ride=o,e.air=a.type==="heli",e.tank=a.type==="tank",e.flight=n.time,e.low=e.prone=!1,e.lean=0,e.reload=0,e.cd=.32,e.x=a.x,e.z=a.z,e.y=a.y,e.shield=0,Ke(n,"message",e.i,{text:e.air?"Auto climb \xB7 One set of flares per helicopter":e.tank?"Boreal 90 \xB7 Aim to zoom \xB7 Fire cannon":"Snowmobile  /  Steer with your aim"})}var ur=n=>n.tank?6:n.air?4:n.mounted?7:n.launcher?5:n.special?n.rare:n.gun;function Mc(n,e,t){let i=n.players[e];if(!(!i||i.off===t))if(t){if(i.ride>=0){let r=n.vehicles[i.ride];r.y=it(r.x,r.z,n.map),r.driver=-1,r.speed=0}n.whistle.owner===e&&(n.whistle={owner:-2,next:n.time+8}),n.bombs=n.bombs.filter(r=>r.i!==e),Object.assign(i,{off:!0,mounted:!1,hp:0,dead:2.8,ride:-1,air:!1,tank:!1,climb:null,streak:0})}else i.off=!1,i.dead=.1}function zn(n,e,t,i,r,s,o=!1,a=!1){let l=n.players[e],c=n.players[i];if(l.off||l.shield||l.dead||n.win!==-1||ze(e,i))return;a&&l.ride<0?t=Math.ceil(l.hp):l.armour&&l.ride<0&&(t*=.5),l.camo=0;let h=n.vehicles[l.ride];h&&(t=Math.min(h.hp,Math.round(t)),h.hp-=t,h.hp||(l.hp=0)),l.blend=0,l.hit=.28,l.last=n.time,t=Math.round(t),h||(l.hp=Math.max(0,l.hp-t)),Ke(n,"hit",e,{source:i,value:t,kind:r,head:o,x:kr(l).x,y:wt(l)+(o?.06:-.35),z:kr(l).z,from:Gt(l,s||c),armoured:!!l.armour||!!h}),l.hp||(n.whistle.owner===e&&(n.whistle={owner:-2,next:n.time+8}),l.mounted=!1,l.fellFromAir=l.air,l.lock=0,l.streak=0,++c.streak%3===0&&(c.strike=!0),c.streak===4&&(c.napalm=!0),l.leap=null,l.climb=null,Lp(n,l,!0),l.dead=2.8,c.score++,l.ping=null,Ke(n,"down",e,{source:i,kind:r}),!n.hold&&Hr(n,i)>=(n.long?12:7)&&(n.win=i%2))}function Vv(n,e){if(e.ride>=0||!e.kit||e.shield){Ke(n,"message",e.i,{text:e.ride>=0?"Exit vehicle first":e.shield?"Wait for spawn shield":"Resupply at a field kit"});return}let t=e.trap===4?bc(n,e).door:-1;if(e.trap===4&&(!(t>=0)||n.doors[t].open||n.traps.some(r=>r.door===t))){Ke(n,"message",e.i,{text:"Stand beside a closed, unrigged bunker door"});return}let i=t>=0?n.doors[t]:e;if(n.traps.some(r=>te(r,i)<2&&Math.abs(r.y-e.y)<1.8&&r.i===e.i)){Ke(n,"message",e.i,{text:"Move farther from your other device"});return}e.blend=0,e.kit--,n.traps.push({x:i.x,z:i.z,y:t>=0?i.base+1.22:e.y,door:t,i:e.i,type:e.trap,arm:1.2,life:75}),n.traps.filter(r=>r.i===e.i).length>4&&n.traps.splice(n.traps.findIndex(r=>r.i===e.i),1),Ke(n,"message",e.i,{text:ao[e.trap]+" \xB7 Arms in 1.2s"})}function Hn(n,e){return!e.dead&&!e.shield&&n.storms.some(t=>!ze(t.i,e.i)&&t.timer<=0&&te(t,e)<ri&&!En(n,e))}function zr(n,e){return Gc(n,e)||!!(e.camo||e.blend>=1)&&!(n.thermal&&n.aim&&ur(n)===1)&&!n.ir&&!e.scan&&te(n,e)>=6}function Hv(n,e){return!e.knife&&e.gun===1&&!e.special&&!e.mounted&&!e.launcher&&e.ride<0&&!e.dead&&!e.climb&&!e.leap&&!En(n,e)}function Wv(n,e,t,i,r,s){let o=n.type==="heli",a=n.type==="tank",l=Math.cos(n.yaw),c=Math.sin(n.yaw),h=o?1.44:a?2.1:.66,d=o?1.38:a?1.42:.58,u=o?2.65:a?3.1:1.48,m=e.x-n.x,v=e.z-n.z,M=(m*l+v*c)/h,x=(t-n.y-(o?1.62:a?1.27:.72))/d,y=(v*l-m*c+(o?.34:0))/u,S=(i*l+s*c)/h,A=r/d,T=(s*l-i*c)/u,p=S*S+A*A+T*T,_=M*S+x*A+y*T,f=M*M+x*x+y*y-1,g=_*_-p*f;return g<0?1/0:(-_-Math.sqrt(g))/p}function kr(n){return!n.lean||n.dead||n.ride>=0?n:{x:n.x+.5*n.lean*Math.cos(n.yaw),z:n.z+.5*n.lean*Math.sin(n.yaw)}}function Xv(n,e,t){let i=kr(e),r=Ln(n,e,!0),s=kr(r),o=ur(e),a=Kt[o],l=te(i,s)||.01,c=wt(e),h=e.yaw,d=e.pitch,u=nn(Gt(i,s)-h),m=Math.atan2(wt(r)-c-.13,l),v=(t.touch?.075:.019)*(e.aim?.57:1)+.19/l;if(e.camo=e.blend=0,!t.bot&&!r.dead&&!Hn(n,e)&&!zr(e,r)&&Math.abs(u)<v&&Math.abs(m-d)<(e.air?.2:v+.018)&&Mt(n,i,s,c,wt(r)-.13)&&(h+=u*.87,o!==1&&Math.abs(d-m)*l>.29&&(d=m)),e.clips[o]--,e.cd=a.cd*(e.build?.[o]&16?.84:1),e.shot=.125,e.ping=e.build?.[o]&2?null:{x:i.x,z:i.z,at:n.time},e.shield=0,o===1){let M=t.bot?t.scatter??a.spread:a.spread*(e.build?.[o]&32?.62:1)*(e.aim?.46:1)*(e.prone?.58:e.low?.8:1);h+=(Math.random()*2-1)*M,d+=(Math.random()*2-1)*M;let x=i.x,y=i.z,S=Math.sin(h),A=-Math.cos(h),T=Math.tan(d),p=bi(n,x,c,y,S,T,A,455),_={i:e.i,x,y:c,z:y,yaw:h,pitch:d,dx:S,dz:A,dy:T,left:455,bot:!!t.bot};Ke(n,"fire",e.i,{x,y:c,z:y,X:x+S*p,Y:c+T*p,Z:y+A*p,gun:1,impacts:[]}),Dp(n,_,1/60)&&n.rounds.push(_)}else Np(n,e,t,o,i,c,h,d)}function Dp(n,e,t){let i=Math.min(e.left,850*t/Math.hypot(1,e.dy));return Np(n,n.players[e.i],e,1,e,e.y,e.yaw,Math.atan(e.dy),i)?!1:(e.x+=e.dx*i,e.z+=e.dz*i,e.y+=e.dy*i,e.left-=i,e.dy-=9.81*i/(850*850),e.left>.001)}function Np(n,e,t,i,r,s,o,a,l){let c=Kt[i],h=new Map,d,u=0,m=[],v=new Map;for(let M=0;M<(i===3?9:1);M++){let x=i===1?0:t.bot?t.scatter??c.spread:c.spread*(e.build?.[i]&32?.62:1)*(e.aim?.46:1)*(e.prone?.58:e.low?.8:1),y=i===1?o:o+(Math.random()*2-1)*x,S=i===1?a:a+(Math.random()*2-1)*x,A={},T=Math.sin(y),p=-Math.cos(y),_=Math.tan(S),f=bi(n,r.x,s,r.z,T,_,p,i===3?34:i===1?l:250,0,A),g=null,b=!1,E=n.yeti,w=!1;if(E&&E.hp>0&&!ze(E.owner,e.i)){let C=E.x-r.x,D=E.z-r.z,N=C*T+D*p,U=s+N*_-E.y;N>0&&N<f&&Math.abs(C*p-D*T)<1&&U>=0&&U<3.55&&(f=N,w=!0)}let R;for(let C of n.vehicles)if(C.driver<0&&!C.respawn){let D=Wv(C,r,s,T,_,p);D>0&&D<f&&(f=D,R=C)}let L;for(let C of n.squad)if(!ze(C.i,e.i)&&C.hp){let D=C.x-r.x,N=C.z-r.z,U=D*T+N*p,G=s+U*_-C.y;U>0&&U<f&&Math.abs(D*p-N*T)<.55&&G>=0&&G<1.96&&(f=U,L=C)}for(let C of n.players){if(ze(C.i,e.i)||C.dead||C.off)continue;let N=s+_*((C.x-r.x)*T+(C.z-r.z)*p)-C.y>(C.prone?.22:C.low?.4:.85)?kr(C):C,U=N.x-r.x,G=N.z-r.z,H=U*T+G*p,se=s+_*H-C.y;H>0&&H<f&&Math.abs(U*p-G*T)<(C.air?1.55:C.tank?1.92:C.ride>=0?.84:.5)&&se>=0&&se<(C.air?2.6:C.tank?2.7:C.ride>=0?1.95:C.prone?.62:C.low?1.02:1.95)&&(g=C,f=H,b=Math.abs(U*p-G*T)<.25&&se>(C.prone?.35:C.low?.65:1.55)&&C.ride<0&&(!t.bot||n.level===2))}if(g){let C=h.get(g)||{count:0,head:0};C.count++,C.head+=Number(b),h.set(g,C),A.kind=g.ride>=0?"vehicle":"suit",A.face=0}else if(L){let C=L,D=s+f*_-C.y>1.55&&Math.abs((C.x-r.x)*p-(C.z-r.z)*T)<.25;fi(n,C,D&&i===1?C.hp:c.power*(D?1.5:1),Ke,D),A.kind="suit",A.face=0}else R?(v.set(R,(v.get(R)||0)+c.power),A.kind="vehicle",A.face=0):w&&(u++,A.kind="ice",A.face=0);if(n.bear&&n.bear.leave>n.time){let C=n.bear,D=C.x-r.x,N=C.z-r.z,U=D*T+N*p;U>0&&U<f&&Math.abs(D*p-N*T)<1.25&&Math.abs(s+_*U-C.y-1)<1.08&&(C.leave=n.time,C.swipe=0,C.think=0,Ke(n,"message",e.i,{text:"Polar bear scared off"}))}A.kind&&m.push([r.x+f*T,s+f*_,r.z+f*p,A.kind,A.face]),M||(d={x:r.x,y:s,z:r.z,X:r.x+f*T,Y:s+f*_,Z:r.z+f*p,gun:i});for(let C of n.traps)if(!ze(C.i,e.i)){let D=(C.x-r.x)*T+(C.z-r.z)*p;D>0&&D<f+.25&&Math.hypot(C.x-r.x-D*T,C.z-r.z-D*p,s+_*D-C.y-.13)<.46&&(C.life=0)}}if(u){let M=n.yeti;M.hp=Math.max(0,M.hp-u*c.power),M.hit=.22,Ke(n,"ice",e.i,{x:M.x,y:M.y+1.65,z:M.z}),M.hp||(M.fall=1.15,Ke(n,"slain",e.i,{x:M.x,y:M.y+.8,z:M.z}))}(i!==1||m.length)&&Ke(n,i===1?"arrival":"fire",e.i,{...d,impacts:m});for(let[M,x]of v)M.hp=Math.max(0,M.hp-x),M.hp||oo(n,M,e.i);if(i===6&&m.length){let M={x:d.X,y:d.Y,z:d.Z};ps(n,M,105,1.6,e.i,Ke),Ke(n,"burst",e.i,M);let x=y=>Math.round(68-12*Math.hypot(te(y,M),y.y+.8-M.y));for(let y of n.players)!ze(e.i,y.i)&&!h.has(y)&&x(y)>0&&Mt(n,M,y,M.y+.1,wt(y))&&zn(n,y.i,x(y),e.i,c.name);for(let y of n.squad)!ze(y.i,e.i)&&x(y)>0&&Mt(n,M,y,M.y+.1,y.y+1)&&fi(n,y,x(y),Ke)}i===7&&m.length&&!h.size&&!v.size&&["wall","sill","partition","roof","door","lintel"].includes(m[0][3])&&ps(n,{x:d.X,y:d.Y,z:d.Z},25,.35,e.i,Ke);for(let[M,{count:x,head:y}]of h)zn(n,M.i,c.power*(x+.5*y)*(i===1&&e.build?.[i]&32?1.08:1),e.i,y?"Headshot":c.name,null,!!y,i===1&&y>0);return!!m.length}function Yv(n,e,t){let i=e.yaw+Math.atan2(t.s||0,t.m||0),r=[0,.26,-.26,.52,-.52,.79,-.79,1.2,-1.2,1.57,-1.57,2.1,-2.1,2.62,-2.62,Math.PI];for(let s of r)for(let o=24;o>=10;o-=2){let a=e.x+Math.sin(i+s)*o,l=e.z-Math.cos(i+s)*o;if(zt(n,a,l,1))continue;let c={x:a,z:l,y:it(a,l,n.map),i:e.i,ride:-1};if(!n.vehicles.some(h=>!h.respawn&&Math.abs(h.y-c.y)<4&&te(h,c)<(h.type==="heli"?4:h.type==="tank"?3.7:2))&&!(n.players.some(h=>!h.dead&&te(c,h)<3)||n.traps.some(h=>!ze(h.i,e.i)&&h.type!==3&&te(c,h)<4))&&!((ro(n,c)||n.fires.some(h=>!ze(h.i,e.i)&&Wi(h,c))||n.storms.some(h=>!ze(h.i,e.i)&&te(h,c)<ri))&&!En(n,c)))return Ke(n,"blink",e.i,{x:e.x,y:e.y,z:e.z,X:a,Y:c.y,Z:l}),Object.assign(e,{x:a,z:l,y:c.y,roof:-1,slow:0,freeze:0,camo:0,blend:0,blinkAt:n.time+30,lock:0,aim:!1,cd:Math.max(.28,e.cd)}),e.i||(n.lock=null),!0}return Ke(n,"message",e.i,{text:"No clear landing \xB7 Blink saved"}),!1}function Up(n,e,t){if(!(n.win>=0)&&(n.time+=e,!(n.time<0))){lf(n),n.rounds=n.rounds.filter(i=>Dp(n,i,e)),n.signals=n.signals.filter(i=>i.end>n.time);for(let i of n.med)i.cool=Math.max(0,i.cool-e);for(let i of n.vehicles)i.respawn&&(i.respawn=Math.max(0,i.respawn-e))===0&&Object.assign(i,{...i.type==="heli"?{flares:1,jam:0}:{},x:i.ox,z:i.oz,y:0,hp:i.max,yaw:i.oz>0?0:Math.PI,speed:0});for(let i of n.players){if(n.win>=0)break;if(i.off)continue;let r=t[i.i]||{},s=Ln(n,i);if(i.dead){if(i.dead=Math.max(0,i.dead-e),!i.dead){let M=gs(i.i),x=[[0,-8,8][i.i>>1],-37,44,-62,72].map(S=>({x:M*S,z:M*kc})),y=x.find(S=>!zt(n,S.x,S.z,1)&&n.players.every(A=>A.dead||A.off||(ze(A.i,i.i)?te(S,A)>3:te(S,A)>38&&!Mt(n,S,A,1.6,wt(A)))))||x.find(S=>!zt(n,S.x,S.z,1)&&!n.players.some(A=>!A.dead&&te(S,A)<3))||x[0];Object.assign(i,Pp(i.i,i.classId??i.gun),y,{seq:r.seq||0,score:i.score,strike:i.strike,napalm:i.napalm,blinkAt:i.blinkAt,life:i.life+1,shield:3}),n.frontier&&Fc(i)}continue}for(let M of["swing","cd","shot","shield","hit","slow","scan","freeze","cool","camo","rush","armour","ir","irCool"])i[M]=Math.max(0,i[M]-e);if(i.yaw=r.yaw??i.yaw,i.pitch=Ge(r.pitch||0,-1.28,1.28),i.climb){i.blend=0,pu(n,i,e);continue}if(r.jump&&sp(n,i,r,Ke),i.leap&&(r={...r,command:!1,skill:!1,blink:!1,mount:!1,use:!1,low:!1,prone:!1,lean:0}),r.signal&&gp(n,i,wt,zn,fi,Ke),r.mount&&Ku(n,i,Ke),i.mounted&&((r.blink||r.use||r.skill||r.launch||r.swap||r.select)&&Ke(n,"message",i.i,{text:"Pack cannon first"}),r={...r,m:0,s:0,lean:0,blink:!1,skill:!1,launch:!1,use:!1,swap:!1,select:0,low:!1,prone:!1}),r.blink&&i.ride<0&&n.time>=i.blinkAt&&Yv(n,i,r))continue;if(r.use&&Gv(n,i),i.dead||i.climb){i.blend=0;continue}if(r.patrol&&ii(r.patrol,n.span)&&!Hn(n,i)&&nf(n,i,r.patrol,Ke),r.knife&&i.ride<0&&!i.mounted&&!i.leap&&(i.knife=!i.knife,i.launcher=!1,i.lock=i.reload=i.rush=0,i.cd=.23,i.aim=!1,i.ping=null,Ke(n,"message",i.i,{text:i.knife?"Covert \xB7 Close in from behind and press Fire":"Primary equipped"})),r.power&&i.superScope&&ur(i)===1&&(i.longZoom=!i.longZoom),r.infra&&!Hn(n,i)&&(r.zoom&&!i.knife&&ur(i)===1?i.thermal=!i.thermal:i.irCool||(i.ir=9,i.irCool=24)),(r.drop||r.burn||r.directive)&&!Hn(n,i)&&bp(n,i,r,Ke),r.salvo&&ii(r.salvo,n.span)&&n.time>=n.reloadAt[i.i]&&!Hn(n,i))if(s.dead||s.shield)Ke(n,"message",i.i,{text:"Enemy shield active \xB7 Strike saved"});else{for(let x of n.players)ze(i.i,x.i)&&(n.reloadAt[x.i]=n.time+hp);let M=fp(n,i.i,r.salvo);n.barrages.push(M),Ke(n,"barrage",i.i,{x:M.x,z:M.z})}if(r.call&&Zv(n,i),r.blizzard&&i.strike&&!Hn(n,i)&&!n.storms.some(M=>ze(M.i,i.i))&&(s.dead||s.shield?Ke(n,"message",i.i,{text:"Wait for enemy deployment shield to clear"}):(i.strike=!1,n.storms.push({i:i.i,x:s.x,z:s.z,y:it(s.x,s.z,n.map),timer:3,pulses:0,target:s.i,life:s.life}),Ke(n,"storm",i.i))),r.skill&&qv(n,i),i.climb){i.blend=0;continue}if(r.change&&(i.trap=(i.trap+1)%ao.length,Ke(n,"message",i.i,{text:ao[i.trap]+" \xB7 "+Bv[i.trap]})),r.command&&Vv(n,i),(r.frag||r.plastic)&&Ap(n,i,r,wt,Ke),r.launch&&i.ride<0&&(i.knife=!1,i.launcher=!i.launcher,i.lock=0,i.cd=.25,i.reload=0),n.frontier){if(i.ride<0&&!i.mounted&&r.fit){Xu(i,r.fit);for(let M of[0,1,2,3,8,9])i.clips[M]=Math.min(i.clips[M],fs(i,M,Kt[M]))}!i.air&&!i.tank&&!i.mounted&&(r.swap||r.select)&&!Wu(i,r.select)&&!i.bot&&Ke(n,"message",i.i,{text:"Find that weapon at a W marker"})}else if(!i.air&&!i.tank&&(r.swap||r.select)){i.launcher=!1,i.lock=0,i.knife=!1;let M=i.special;i.special=!!(!r.select&&i.rare&&!M&&i.gun===3),i.special||(i.gun=r.select?Ge(Math.round(r.select)-1,0,3):M?0:(i.gun+1)%4),i.cd=.22,i.reload=0}let o=ur(i),a=Kt[o];i.reload?(i.reload=Math.max(0,i.reload-e),i.reload||(i.clips[o]=fs(i,o,a))):(r.reload||!i.clips[o])&&i.clips[o]<fs(i,o,a)&&(i.reload=a.load*(i.build?.[o]&8?.65:1)),i.aim=!!r.zoom&&!i.reload&&!i.knife,i.prone=i.ride===-1&&!!r.prone,i.low=i.ride===-1&&!i.prone&&!!r.low;let l=r.m||0,c=r.s||0,h=Math.max(1,Math.hypot(c,l)),d=n.vehicles[i.ride];i.silent=i.knife&&!i.scan&&!i.swing&&!i.hit&&!i.leap,Hv(n,i)&&!l&&!c&&!i.shot&&!i.reload&&!i.scan&&!i.freeze&&n.time-i.last>1.6?(i.blend=Math.min(1,i.blend+e/1.25),i.blend===1&&(i.ping=null)):i.blend=0;let u=(r.bot?6.8:i.prone?1.65:i.low?3:i.knife?4.8:i.aim?4:i.rush?18:r.run?12:8.8)*(i.freeze?0:i.slow?.23:1);if(d){i.freeze&&(l=c=d.speed=0);let M=l*(i.air?26:i.tank?13:32)*(i.slow?.28:1);d.speed+=(M-d.speed)*Math.min(1,e*(i.air?3.7:i.tank?2.4:4.6)),d.yaw+=nn(i.yaw-d.yaw)*Math.min(1,e*(i.tank?2.7:6));let x=Math.sin(d.yaw)*d.speed+Math.cos(d.yaw)*c*(i.air?15:i.tank?4:6),y=-Math.cos(d.yaw)*d.speed+Math.sin(d.yaw)*c*(i.air?15:i.tank?4:6);i.air?(i.y=Math.min(30,i.y+e*12),i.y>26&&(i.x=Ge(i.x+x*e,4-n.span,n.span-4),i.z=Ge(i.z+y*e,-Yn+4,Yn-4))):vc(n,i,x*e,y*e,i.tank?2.12:.95),Object.assign(d,{x:i.x,y:i.y,z:i.z})}else{let M=i.yaw,x=e*u/h;i.leap?op(n,i,e,vc,r):vc(n,i,(Math.sin(M)*l+Math.cos(M)*c)*x,(-Math.cos(M)*l+Math.sin(M)*c)*x,.45),i.walk+=e*Math.min(1,Math.hypot(l,c))*u*1.65;for(let y of n.med)!i.leap&&!y.cool&&Math.abs(i.y-y.y)<2&&te(y,i)<2.05&&Mt(n,i,y,i.y+.9,y.y+.55)&&(i.hp<Fr||i.kit<4||i.frags<2||!i.charges&&!n.bombs.some(S=>S.i===i.i&&S.sticky))&&(i.hp=Fr,i.kit=4,i.frags=2,n.bombs.some(S=>S.i===i.i&&S.sticky)||(i.charges=1),y.cool=23,Ke(n,"message",i.i,{text:"Health and devices restored"}))}n.whistle.owner===-1&&te(i,n.whistle)<2.3&&Math.abs(i.y-n.whistle.y)<2.5&&i.ride<0&&(n.whistle.owner=i.i,Ke(n,"message",i.i,{text:"Secret whistle found \u2022 Call the Yeti"})),n.time-i.last>13&&!n.squad.some(M=>M.healing&&M.patient===i.i)&&(i.hp=Math.min(Fr,i.hp+e*3));let m=i.ride<0?Ge(r.lean||0,-1,1):0,v=i.lean+(m-i.lean)*Math.min(1,e*15);if(Math.abs(v)<.005)i.lean=0;else{let M=Math.sign(v);i.lean=M*bi(n,i.x,wt(i),i.z,M*Math.cos(i.yaw),0,M*Math.sin(i.yaw),Math.abs(v)*.5,.17)/.5}i.knife?(r.fire||r.seq>i.seq)&&!i.cd&&!i.freeze&&!i.leap&&of(n,i,r,zn,Ke,fi):o===5?Kv(n,i,sf(n,i,Ln(n,i,!0,!0)),r,e):(r.fire||r.seq>i.seq)&&!i.reload&&!i.cd&&i.clips[o]>0&&(i.seq=r.seq||0,Xv(n,i,r))}n.win>=0||(Ep(n,e,{log:Ke,damage:zn,destroy:oo}),!(n.win>=0)&&(jv(n,e),Jv(n,e),n.traps=n.traps.filter(i=>{if(i.arm-=e,i.life-=e,i.life<=0)return!1;let r=Ln(n,i);return i.type===4||i.type===3?!0:i.arm<=0&&!r.dead&&!r.air&&!r.shield&&te(i,r)<(i.type===1?9:3.6)&&Math.abs(i.y-r.y)<2&&Mt(n,i,r,i.y+.32,wt(r))?(i.type===1?(r.scan=9,r.blend=0,zn(n,r.i,12,i.i,"Tracker beacon",i)):i.type===2?(r.freeze=3,r.camo=r.blend=0,zn(n,r.i,24,i.i,"Ice trap",i)):(r.slow=3.2,zn(n,r.i,58,i.i,"Arc snare")),Ke(n,"pulse",i.i,{x:i.x,y:i.y,z:i.z,type:i.type}),!1):!0}),Cp(n,e,Ke),tf(n,e)))}}var lo=[{name:"Relaxed",reaction:1.05,track:.35,error:.042,floor:.62,spread:.038,burst:.18,pause:2.42,range:74},{name:"Regular",reaction:.66,track:.22,error:.024,floor:.35,spread:.021,burst:.29,pause:2.14,range:104},{name:"Veteran",reaction:.34,track:.12,error:.014,floor:.19,spread:.012,burst:.41,pause:1.94,range:145}];function Fp(n){let[e,t]=n.players,i=n.time,r=te(e,t),s=lo[n.level]||lo[0];if(t.dead||e.dead||i<0)return n.lock=null,{bot:!0,yaw:t.yaw};if(Hn(n,t))return n.lock=n.sky=n.spotted=null,{bot:!0,yaw:t.yaw,pitch:t.pitch,m:1};let o=n.fires.find(u=>u.i!==t.i&&Wi(u,t));if(o&&!En(n,t))return{bot:!0,yaw:t.z>o.z?Math.PI:0,m:1};let a=ro(n,t);if(a&&a.shots[0].at-i<.6+(n.level||0)*.55&&!En(n,t))return n.lock=null,{bot:!0,yaw:te(t,a)<.1?t.yaw:Gt(a,t),m:1};for(let[u,m]of n.doors.entries())!m.open&&Math.abs(m.base-t.y)<1.5&&te(m,t)<2.8&&kp(n,u,t);let l=n.squad.find(u=>u.i===0&&u.hp&&!u.air&&te(u,t)<50&&Mt(n,t,u,wt(t),u.y+1.25));if(l&&(zr(t,e)||te(t,l)<r||!Mt(n,t,e,wt(t),wt(e)))){n.lock=null;let u=Gt(t,l),m=t.yaw+Ge(nn(u-t.yaw),-.061,.061);return{bot:!0,launch:t.launcher,yaw:m,pitch:Math.atan2(l.y+1.21-wt(t),te(t,l)),fire:Math.abs(nn(m-u))<.04&&i%1.42<.21,scatter:s.error}}let c=n.yeti;if(c?.owner===0&&c.hp&&te(t,c)<34&&Mt(n,t,c,wt(t),c.y+1.6)){n.lock=null,n.spotted??(n.spotted=i);let u=t.yaw+Ge(nn(Gt(t,c)-t.yaw),-.064,.064);return{bot:!0,launch:t.launcher,yaw:u,pitch:Math.atan2(c.y+1.6-wt(t),te(t,c)),fire:i>n.spotted+s.reaction&&Math.abs(nn(u-Gt(t,c)))<.12&&(i-n.spotted)%1.3<.31,scatter:s.error*1.6}}if(n.spotted=null,e.air&&r<s.range+26&&Mt(n,t,e,wt(t),wt(e))){n.lock=null,n.sky??(n.sky=i);let u=t.yaw+Ge(nn(Gt(t,e)-t.yaw),-.045,.045);return{bot:!0,launch:!t.launcher,yaw:u,pitch:Math.atan2(wt(e)-wt(t),r),fire:i-n.sky>s.reaction*3+.8}}if(n.sky=null,t.launcher)return{bot:!0,launch:!0,yaw:t.yaw};if(r<s.range&&!zr(t,e)&&Mt(n,t,e,wt(t),wt(e))){n.lock||(n.lock={fireAt:i+s.reaction+Math.random()*.28,sampleAt:i});let u=n.lock;if(i>=u.sampleAt){let M=s.error+s.floor/Math.max(2,r);u.yaw=Gt(t,e)+(Math.random()*2-1)*M,u.pitch=Math.atan2(wt(e)-wt(t)-(e.prone?.12:e.low?.23:.43),r)+(Math.random()*2-1)*M*.55,u.sampleAt=i+s.track,n.target={x:e.x,z:e.z},n.expire=i+15}let m=t.yaw+Ge(nn(u.yaw-t.yaw),-.061,.061),v=i>=u.fireAt&&(i-u.fireAt)%s.pause<s.burst&&Math.abs(nn(m-u.yaw))<.04&&!e.shield;return{bot:!0,yaw:m,pitch:u.pitch,m:r>25?1:r<7?-.5:0,s:Math.cos(i*1.8)*.6,fire:v,scatter:s.spread+.28/Math.max(2,r)}}if(n.lock=null,Gc(t,e)&&!n.target)return{bot:!0,yaw:t.yaw,m:.38};if(n.hold)return te(t,Bn)<8?{bot:!0,yaw:Gt(t,e)}:(i>=(n.think??-4)&&(n.dir=gr(n,t,Bn),n.think=i+.16),{bot:!0,yaw:n.dir,m:1});e.ping&&i-e.ping.at<1.5&&(n.target=e.ping,n.expire=i+40);let d=n.traps.find(u=>u.i===0&&u.type===3&&u.arm<0&&te(u,t)<90);if(d&&te(d,t)>3?(n.target=d,n.expire=i+5):d&&(d.life=0),!n.target||te(t,n.target)<2||i>n.expire){let u=[[0,0],[0,186],[-27,43],[-27,172],[45,135],[48,39],[0,186]],[m,v]=u[n.index||0];n.index=((n.index||0)+1)%u.length,n.target={x:m,z:v},n.expire=i+39}return i>=(n.think??-4)&&(n.dir=gr(n,t,n.target),n.think=i+.16),{bot:!0,yaw:n.dir,m:1}}var aa=["Rush","Rappel","Camo","Armour"],zp=["Sprint at high speed for 7s","Rappel within 12 m of a tower, crane or bunker. Hold still in snow for 1.25s to blend in.","Blend into snow for 10s","Absorb 50% damage for 8s"];function bc(n,e){if(e.climb)return{label:(e.climb.down?"Descending":e.climb.rope?"Rappelling":"Climbing")+" \xB7 "+Math.floor(100*e.climb.elapsed/e.climb.duration)+"%"};if(e.mounted||e.leap)return{};if(e.ride>=0)return{label:e.air?"Land":"Exit"};if(e.roof<0){let i=Zu(n,e);if(i)return{pickup:i,label:i.k===10?"Fit Polar 16\xD7":"Take "+Kt[i.k].name};let r=n.doors.findIndex(o=>!o.broken&&Math.abs(e.y-o.base)<1.5&&te(o,e)<3.3);if(r>=0)return{door:r,label:n.doors[r].open?"Close door":"Open door"};let s=n.vehicles[_c(n,e)];if(s)return{label:mr[s.type]}}if(jn(n,e)&&e.y<4)return{};let t=du(n,e);if(t){let i=t.n,r=n.roofs[i];return{roof:i,route:t,label:t.hatch?t.down?"Enter hatch":"Roof hatch":t.down?"Descend":r.building?"Climb roof":r.tower?"Climb sniper tower":r.crane?"Climb crane":"Climb bunker"}}return{}}function kp(n,e,t){let i=n.doors[e];if(!i.broken){if(i.open&&[...n.players,...n.vehicles,...n.squad,n.yeti].some(r=>r&&!r.dead&&!r.respawn&&Math.abs(i.base-r.y)<2.6&&Math.abs(i.x-r.x)<i.w+.6&&Math.abs(i.z-r.z)<i.d+.6)){Ke(n,"message",t.i,{text:"Doorway occupied"});return}if(i.open=!i.open,Ke(n,"door",t.i,{x:i.x,z:i.z}),!!i.open)for(let r of n.traps)r.door===e&&r.arm<=0&&!ze(r.i,t.i)&&(zn(n,t.i,70,r.i,"Door charge"),t.slow=2.4,r.life=0,Ke(n,"pulse",r.i,{x:r.x,y:r.y,z:r.z,type:r.type}))}}function Rp(n,e,t){return xc(e,gc(n,e,t))}function qv(n,e){let t=r=>Ke(n,"message",e.i,{text:r});if(e.air){let r=n.vehicles[e.ride];if(!r.flares)return t("Flares spent \xB7 Break sight");r.flares=0,r.jam=n.time+3,r.fxX=r.x,r.fxY=r.y+1,r.fxZ=r.z,r.fxYaw=e.yaw;let s={x:e.x,y:e.y+1,z:e.z,yaw:e.yaw};Ke(n,"flares",e.i,s);for(let o of n.players)o.lockTarget===e.i&&(o.lock=0);for(let o of n.rockets)if(o.target===e.i&&o.ride===e.ride&&!o.decoy){let a=o.i%4<2?1:-1;o.decoy={x:e.x+Math.cos(e.yaw)*a*11,y:e.y-5,z:e.z+Math.sin(e.yaw)*a*11},o.life=Math.min(1.55,o.life)}return t("Flares out \xB7 Lock broken for 3s")}if(e.ride>=0)return t("Exit vehicle to use your skill");let i=e.classId??e.gun;if(i===1){if(xc(e,du(n,e,!0)))return;let r=n.roofs.reduce((o,a)=>te(a,e)<te(o,e)?a:o),s=Math.hypot(Math.max(0,Math.abs(e.x-r.x)-(r.crane?1.5:7)),Math.max(0,Math.abs(e.z-r.z)-(r.crane?2:5.35)));return t(s<=12?"Move outside to a clear side of the "+fu(r):"Nearest "+fu(r)+" \xB7 "+Math.ceil(s)+" m \xB7 Get within 12 m")}else{if(e.cool)return t("Skill ready in "+Math.ceil(e.cool)+"s");i===0&&(e.rush=7),i===2&&(e.camo=10),i===3&&(e.armour=8),e.cool=23,t(aa[i]+" active")}}function Op(n){let e=[[18,133],[-48,94],[-29,66],[3,77],[54,119],[11,151],[39,81],[-11,108]].filter(([s,o])=>!zt(n,s,o,1.2)),[t,i]=e[Math.floor(Math.random()*e.length)],r=Math.random()<.5?-1:1;return t*=r,i*=r,{x:t,z:i,y:it(t,i,n.map),owner:-1,next:0}}function Zv(n,e){if(n.whistle.owner!==e.i)return;let t=Ln(n,e);if(t.dead)return;let{x:i,z:r}=n.caves[1];n.yeti={x:i,z:r,y:it(i,r,n.map),yaw:Gt({x:i,z:r},t),owner:e.i,target:t.i,roof:-1,walk:0,life:52,hp:120,cd:0,wake:1.6,hit:0,swing:0},n.whistle={owner:-2,next:n.time+62},n.track=0,Ke(n,"whistle",e.i)}function Jv(n,e){n.whistle.owner===-2&&n.time>=n.whistle.next&&(n.whistle=Op(n));let t=n.yeti;if(!t)return;let i=n.players[t.target]||Ln(n,{...t,i:t.owner});if(t.fall){(t.fall-=e)<=0&&(n.yeti=null);return}if(i.dead||(t.life-=e)<=0){Ke(n,"message",i.i,{text:"Hunt over"}),n.yeti=null;return}if(t.hit=Math.max(0,t.hit-e),t.wake=Math.max(0,t.wake-e))return;if(t.climb){pu(n,t,e);return}t.cd=Math.max(0,t.cd-e);let r=i;if(t.roof!==i.roof){if(t.roof>=0){Rp(n,t,t.roof);return}let o=n.roofs[i.roof];if(r={x:o.lx,z:o.lz},te(t,r)<1.8&&Rp(n,t,i.roof))return}if(n.time>=n.track){n.track=n.time+.13;for(let o of n.doors)!o.open&&Math.abs(o.base-t.y)<1.6&&te(t,o)<3&&(o.open=!0);t.yaw=t.roof>=0?Gt(t,r):gr(n,t,r)}let s=()=>te(t,i)<3.35&&Math.abs(t.y-i.y)<2.6&&Mt(n,t,i,t.y+1.42,wt(i))&&!i.air;if(t.swing)t.swing=Math.max(0,t.swing-e),t.swing||(s()&&zn(n,i.i,33,t.owner,"Yeti"),t.cd=1.25);else if(s())t.cd||(t.swing=.67);else{let o=e*11.5;vc(n,t,o*Math.sin(t.yaw),-o*Math.cos(t.yaw),.45),t.walk+=e*11}}var ri=16;function En(n,e){return n.ceilings.some(t=>(t.k==="roof"||t.k==="vault")&&wt(e)<t.base&&Math.abs(e.x-t.x)<=t.w&&Math.abs(e.z-t.z)<=t.d)}function Kv(n,e,t,i,r){let s=kr(e),o=te(s,t),a=Math.atan2(wt(t)-wt(e),o);e.lockTarget!==t.i&&(e.lock=0),e.lockTarget=t.i;let l=!Hn(n,e)&&t.air&&!(n.vehicles[t.ride]?.jam>n.time)&&o<195&&Math.abs(nn(e.yaw-Gt(s,t)))<.18&&Math.abs(e.pitch-a)<.18&&Mt(n,s,t,wt(e),wt(t));e.lock=l&&!e.reload&&!e.cd?Math.min(1,e.lock+r/(i.bot?2.3:.82)):0,e.lock===1&&i.fire&&(e.seq=i.seq||0,e.camo=e.shield=e.clips[5]=e.lock=0,e.cd=.6,e.shot=.125,n.rockets.push({i:e.i,x:s.x,z:s.z,y:wt(e),life:5,target:t.i,ride:t.ride,flight:t.flight}),Ke(n,"launch",e.i))}function jv(n,e){rf(n,e,{damage:zn,eye:wt,log:Ke,concealed:zr,sheltered:En}),Sp(n,e,{log:Ke,damage:zn,eye:wt,concealed:zr,whiteout:Hn,sheltered:En,destroy:oo,maxHP:Fr}),n.barrages=n.barrages.filter(t=>{for(;t.shots[t.landed]?.at<=n.time;){let i=t.shots[t.landed++];[...n.huts,...n.halls].some(s=>!s.hp&&Math.abs(s.x-i.x)<s.w+.21&&Math.abs(s.z-i.z)<s.d+.21)&&(i.y=it(i.x,i.z,n.map)),Ke(n,"blast",t.i,{x:i.x,y:i.y,z:i.z,round:t.landed});let r=s=>Math.max(0,Math.round(114-13*Math.hypot(te(s,i),s.y-i.y)));for(let s of n.players)!ze(t.i,s.i)&&r(s)&&!En(n,s)&&Mt(n,i,s,i.y+.72,wt(s))&&zn(n,s.i,r(s),t.i,"Artillery");for(let s of n.squad)!ze(s.i,t.i)&&r(s)&&!En(n,s)&&Mt(n,i,s,i.y+.72,s.y+1)&&fi(n,s,r(s),Ke);for(let s of n.vehicles)s.driver<0&&!s.respawn&&r(s)&&Mt(n,i,s,i.y+.72,s.y+.8)&&(s.hp=Math.max(0,s.hp-r(s)),s.hp||oo(n,s,t.i));ps(n,i,80,2.6,t.i,Ke);for(let s of n.traps)te(s,i)<5&&Math.abs(s.y-i.y)<3&&(s.life=0)}return t.landed<t.shots.length}),n.rockets=n.rockets.filter(t=>{if(t.decoy){let l=t.decoy,c=Math.hypot(te(t,l),l.y-t.y),h=Math.min(1,e*61/Math.max(.01,c));for(let d of["x","y","z"])t[d]+=(l[d]-t[d])*h;return c<=2||(t.life-=e)<=0?(Ke(n,"burst",t.i,{x:t.x,y:t.y,z:t.z}),!1):!0}let i=n.vehicles[t.ride],r=t.target>=100?{...i,air:!!i?.patrol,ride:t.ride,flight:i?.patrol?.since}:n.players[t.target??1-t.i],s=Math.hypot(te(t,r),wt(r)-t.y),o=Math.min(1,e*61/Math.max(s,.01)),a={x:t.x+(r.x-t.x)*o,y:t.y+(wt(r)-t.y)*o,z:t.z+(r.z-t.z)*o};return!r.air||t.ride!==r.ride||t.flight!==r.flight||(t.life-=e)<=0||!Mt(n,t,a,t.y,a.y)?(Ke(n,"burst",t.i,{x:t.x,y:t.y,z:t.z}),!1):(Object.assign(t,a),s<=2?(t.target>=100?(i.hp=Math.max(0,i.hp-Kt[5].power),Ke(n,"burst",t.i,a),i.hp||oo(n,i,t.i)):zn(n,r.i,Kt[5].power,t.i,Kt[5].name),!1):!0)}),n.storms=n.storms.filter(t=>{if(t.timer-=e,xp(n,t,e,En),t.pulses<4&&t.timer<=-1.15*t.pulses){t.pulses++;for(let i of n.players)!ze(i.i,t.i)&&!i.dead&&!i.shield&&te(t,i)<ri&&!En(n,i)&&(i.slow=.32,i.lock=0,zn(n,i.i,32,t.i,"Blizzard strike"))}return t.timer>-4})}function Bp(){let n,e,t,i=0,r=new Uint8Array(512);return(s,o)=>{if(e!==o&&(n?.disconnect(),t?.disconnect(),t=n=null,e=o,i=0,s&&o))try{n=s.createMediaStreamSource(o),t=s.createAnalyser(),t.fftSize=r.length,n.connect(t)}catch{t=null}if(!t)return 0;t.getByteTimeDomainData(r);let a=0;for(let l of r)a+=(l-128)**2;return i=Math.min(1,Math.max(i*.82,(Math.sqrt(a/r.length)-.55)/10)),i}}function Gp(){let n=[Bp(),Bp()],e=0;return(t,i,r)=>{if(i&&r<e)return;e=r+64;let s=i?.voice,o=document.getElementById("mic"),a=document.getElementById("levels"),l=s?.state||"Mic off";o.textContent!==l&&(o.textContent=l),o.classList.toggle("talking",l==="Voice live"),o.classList.toggle("blocked",l==="Enable audio"||l==="Join voice"),a.hidden=!s?.local;for(let c=0;c<2;c++){let h=n[c](t,c?s?.other:s?.local);a.children[c].style.setProperty("--signal",Math.round(100*h)+"%")}}}function Vp(){let n=null,e=1,t=[];return(i,r,s)=>{for(;t.length&&i-t[0].at>=10;)t.shift();if(s.dead||s.ride>=0||s.climb)n=null;else if(!n||s.life!==n.life||te(s,n)>4||Math.abs(s.y-n.y)>1.35)n={x:s.x,y:s.y,z:s.z,life:s.life};else{let o=te(n,s);for(;o>=.85;){let a=(s.x-n.x)/o,l=(s.z-n.z)/o;n.x+=a*.85,n.z+=l*.85,n.y+=(s.y-n.y)*.85/o,t.push({x:n.x-l*.14*e,z:n.z+a*.14*e,y:n.y,yaw:Math.atan2(a,-l),at:i,roof:s.roof>=0}),e=-e,o-=.85,t.length>128&&t.shift()}}return r.ir&&!r.dead?t.filter(o=>Math.hypot(o.y-r.y,te(r,o))<36):[]}}function Hp(n,e){return n.i%2!==e%2&&n.type===3&&n.arm<=0&&-n.arm%3<1.6}var Wp={name:"ECDSA",namedCurve:"P-256"},Xp={name:"ECDSA",hash:"SHA-256"},mu=n=>new TextEncoder().encode(n),os=n=>btoa(String.fromCharCode(...new Uint8Array(n))).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,""),gu=n=>Uint8Array.from(atob(n.replace(/-/g,"+").replace(/_/g,"/")),e=>e.charCodeAt(0)),$v=n=>crypto.getRandomValues(new Uint8Array(n));async function Qv(n,e){let t=await crypto.subtle.importKey("raw",mu(n),"PBKDF2",!1,["deriveKey"]);return crypto.subtle.deriveKey({name:"PBKDF2",hash:"SHA-256",iterations:6e5,salt:e},t,{name:"AES-GCM",length:256},!1,["encrypt","decrypt"])}async function Yp(n){let e=new Uint8Array(await crypto.subtle.digest("SHA-256",mu("classic-room-1/"+n))),t=i=>Array.from(i,r=>r.toString(16).padStart(2,"0")).join("");return{pub:n,id:"wo-club-"+t(e.slice(0,16)),proof:t(e.slice(16))}}async function qp(n,e){let t=gu(n);if(t.length!==140||!/^\d{4}$/.test(e))throw Error("Invalid card or PIN");let i=await Qv(e,t.slice(0,16)),r=new Uint8Array(await crypto.subtle.decrypt({name:"AES-GCM",iv:t.slice(16,28)},i,t.slice(28))),s={kty:"EC",crv:"P-256",x:os(r.slice(0,32)),y:os(r.slice(32,64)),d:os(r.slice(64))},o=await crypto.subtle.importKey("jwk",s,Wp,!1,["sign"]);return{...await Yp(os(r.slice(0,64))),signer:o}}async function Zp(n){let e=gu(n);if(e.length!==64||os(e)!==n)throw Error("Invalid guest card");let t=await crypto.subtle.importKey("raw",new Uint8Array([4,...e]),Wp,!1,["verify"]);return{...await Yp(n),verifier:t}}var Jp=(n,e,t)=>mu((t==="last-stand"?"whiteout-basin-1/":"whiteout-lobby-1/")+n+"/"+e),Kp={secure:!0,config:{iceServers:[{urls:"stun:stun.l.google.com:19302"},{urls:"stun:stun.cloudflare.com:3478"}]}};function jp(n,e,t,i="whiteout"){let r,s=!1,o,a;function l(){clearTimeout(o),clearTimeout(a);let h=r;r=null,h?.destroy()}function c(){if(s)return;let h,d=u=>{s||r!==h||(l(),t(u?.type==="unavailable-id"?"Room in use. Close the other host tab. Retrying\u2026":"Restoring friend link\u2026"),o=setTimeout(c,3800))};try{h=r=new Peer(n.id,Kp)}catch{t("Room unavailable. Reopen in Safari.");return}a=setTimeout(d,15e3),h.on("open",()=>{h===r&&(clearTimeout(a),t("Friend link active"))}),h.on("error",u=>{(!h.open||h.disconnected||u.type==="unavailable-id")&&d(u)}),h.on("close",d),h.on("disconnected",d),h.on("connection",u=>{if(h!==r||u.metadata?.proof!==n.proof||!/^[\w-]{22}$/.test(u.metadata?.nonce||""))return u.close();let m=setTimeout(()=>u.close(),12e3);u.on("close",()=>clearTimeout(m)),u.on("error",()=>u.close()),u.on("open",async()=>{try{let v=os(await crypto.subtle.sign(Xp,n.signer,Jp(u.metadata.nonce,e,i)));r===h&&u.open&&u.send({key:e,signature:v,mode:i})}catch{u.close()}})})}return c(),()=>{s=!0,l()}}function $p(n,e,t){let i,r=!1,s,o;function a(){clearTimeout(s),clearTimeout(o);let h=i;i=null,h?.destroy()}function l(){r=!0,a()}function c(){if(r)return;let h,d=os($v(16)),u=m=>{r||h!==i||(a(),e(m?.type==="peer-unavailable"?"Waiting for the host to open the lobby\u2026":"Looking for the room again\u2026"),s=setTimeout(c,5500))};try{h=i=new Peer(void 0,Kp)}catch{e("Connection unavailable. Reopen in Safari.");return}o=setTimeout(u,16e3),h.on("error",u),h.on("close",u),h.on("disconnected",u),h.on("open",()=>{if(h!==i)return;let m;try{m=h.connect(n.id,{serialization:"json",reliable:!0,metadata:{nonce:d,proof:n.proof}})}catch{return u()}if(!m)return u();m.on("error",u),m.on("close",u),m.on("data",async v=>{if(h===i)try{if(!/^[a-f0-9]{32}$/.test(v?.key)||!/^[\w-]{86}$/.test(v.signature))return u();let M=v.mode??"whiteout";if(M!=="whiteout"&&M!=="last-stand")return u();let x=await crypto.subtle.verify(Xp,n.verifier,gu(v.signature),Jp(d,v.key,M));if(h!==i)return;if(!x)return u();l(),t(v.key,M)}catch{u()}})})}return c(),l}var Qp=(function(){var n=function(S,A){var T=236,p=17,_=S,f=t[A],g=null,b=0,E=null,w=[],R={},L=function(W,J){b=_*4+17,g=(function(Z){for(var X=new Array(Z),oe=0;oe<Z;oe+=1){X[oe]=new Array(Z);for(var _e=0;_e<Z;_e+=1)X[oe][_e]=null}return X})(b),C(0,0),C(b-7,0),C(0,b-7),U(),N(),H(W,J),_>=7&&G(W),E==null&&(E=Ie(_,f,w)),se(E,J)},C=function(W,J){for(var Z=-1;Z<=7;Z+=1)if(!(W+Z<=-1||b<=W+Z))for(var X=-1;X<=7;X+=1)J+X<=-1||b<=J+X||(0<=Z&&Z<=6&&(X==0||X==6)||0<=X&&X<=6&&(Z==0||Z==6)||2<=Z&&Z<=4&&2<=X&&X<=4?g[W+Z][J+X]=!0:g[W+Z][J+X]=!1)},D=function(){for(var W=0,J=0,Z=0;Z<8;Z+=1){L(!0,Z);var X=r.getLostPoint(R);(Z==0||W>X)&&(W=X,J=Z)}return J},N=function(){for(var W=8;W<b-8;W+=1)g[W][6]==null&&(g[W][6]=W%2==0);for(var J=8;J<b-8;J+=1)g[6][J]==null&&(g[6][J]=J%2==0)},U=function(){for(var W=r.getPatternPosition(_),J=0;J<W.length;J+=1)for(var Z=0;Z<W.length;Z+=1){var X=W[J],oe=W[Z];if(g[X][oe]==null)for(var _e=-2;_e<=2;_e+=1)for(var ve=-2;ve<=2;ve+=1)_e==-2||_e==2||ve==-2||ve==2||_e==0&&ve==0?g[X+_e][oe+ve]=!0:g[X+_e][oe+ve]=!1}},G=function(W){for(var J=r.getBCHTypeNumber(_),Z=0;Z<18;Z+=1){var X=!W&&(J>>Z&1)==1;g[Math.floor(Z/3)][Z%3+b-8-3]=X}for(var Z=0;Z<18;Z+=1){var X=!W&&(J>>Z&1)==1;g[Z%3+b-8-3][Math.floor(Z/3)]=X}},H=function(W,J){for(var Z=f<<3|J,X=r.getBCHTypeInfo(Z),oe=0;oe<15;oe+=1){var _e=!W&&(X>>oe&1)==1;oe<6?g[oe][8]=_e:oe<8?g[oe+1][8]=_e:g[b-15+oe][8]=_e}for(var oe=0;oe<15;oe+=1){var _e=!W&&(X>>oe&1)==1;oe<8?g[8][b-oe-1]=_e:oe<9?g[8][15-oe-1+1]=_e:g[8][15-oe-1]=_e}g[b-8][8]=!W},se=function(W,J){for(var Z=-1,X=b-1,oe=7,_e=0,ve=r.getMaskFunction(J),B=b-1;B>0;B-=2)for(B==6&&(B-=1);;){for(var K=0;K<2;K+=1)if(g[X][B-K]==null){var fe=!1;_e<W.length&&(fe=(W[_e]>>>oe&1)==1);var ge=ve(X,B-K);ge&&(fe=!fe),g[X][B-K]=fe,oe-=1,oe==-1&&(_e+=1,oe=7)}if(X+=Z,X<0||b<=X){X-=Z,Z=-Z;break}}},ce=function(W,J){for(var Z=0,X=0,oe=0,_e=new Array(J.length),ve=new Array(J.length),B=0;B<J.length;B+=1){var K=J[B].dataCount,fe=J[B].totalCount-K;X=Math.max(X,K),oe=Math.max(oe,fe),_e[B]=new Array(K);for(var ge=0;ge<_e[B].length;ge+=1)_e[B][ge]=255&W.getBuffer()[ge+Z];Z+=K;var We=r.getErrorCorrectPolynomial(fe),St=o(_e[B],We.getLength()-1),kt=St.mod(We);ve[B]=new Array(We.getLength()-1);for(var ge=0;ge<ve[B].length;ge+=1){var st=ge+kt.getLength()-ve[B].length;ve[B][ge]=st>=0?kt.getAt(st):0}}for(var re=0,ge=0;ge<J.length;ge+=1)re+=J[ge].totalCount;for(var Ve=new Array(re),He=0,ge=0;ge<X;ge+=1)for(var B=0;B<J.length;B+=1)ge<_e[B].length&&(Ve[He]=_e[B][ge],He+=1);for(var ge=0;ge<oe;ge+=1)for(var B=0;B<J.length;B+=1)ge<ve[B].length&&(Ve[He]=ve[B][ge],He+=1);return Ve},Ie=function(W,J,Z){for(var X=a.getRSBlocks(W,J),oe=l(),_e=0;_e<Z.length;_e+=1){var ve=Z[_e];oe.put(ve.getMode(),4),oe.put(ve.getLength(),r.getLengthInBits(ve.getMode(),W)),ve.write(oe)}for(var B=0,_e=0;_e<X.length;_e+=1)B+=X[_e].dataCount;if(oe.getLengthInBits()>B*8)throw"code length overflow. ("+oe.getLengthInBits()+">"+B*8+")";for(oe.getLengthInBits()+4<=B*8&&oe.put(0,4);oe.getLengthInBits()%8!=0;)oe.putBit(!1);for(;!(oe.getLengthInBits()>=B*8||(oe.put(T,8),oe.getLengthInBits()>=B*8));)oe.put(p,8);return ce(oe,X)};R.addData=function(W,J){J=J||"Byte";var Z=null;switch(J){case"Numeric":Z=c(W);break;case"Alphanumeric":Z=h(W);break;case"Byte":Z=d(W);break;case"Kanji":Z=u(W);break;default:throw"mode:"+J}w.push(Z),E=null},R.isDark=function(W,J){if(W<0||b<=W||J<0||b<=J)throw W+","+J;return g[W][J]},R.getModuleCount=function(){return b},R.make=function(){if(_<1){for(var W=1;W<40;W++){for(var J=a.getRSBlocks(W,f),Z=l(),X=0;X<w.length;X++){var oe=w[X];Z.put(oe.getMode(),4),Z.put(oe.getLength(),r.getLengthInBits(oe.getMode(),W)),oe.write(Z)}for(var _e=0,X=0;X<J.length;X++)_e+=J[X].dataCount;if(Z.getLengthInBits()<=_e*8)break}_=W}L(!1,D())},R.createTableTag=function(W,J){W=W||2,J=typeof J>"u"?W*4:J;var Z="";Z+='<table style="',Z+=" border-width: 0px; border-style: none;",Z+=" border-collapse: collapse;",Z+=" padding: 0px; margin: "+J+"px;",Z+='">',Z+="<tbody>";for(var X=0;X<R.getModuleCount();X+=1){Z+="<tr>";for(var oe=0;oe<R.getModuleCount();oe+=1)Z+='<td style="',Z+=" border-width: 0px; border-style: none;",Z+=" border-collapse: collapse;",Z+=" padding: 0px; margin: 0px;",Z+=" width: "+W+"px;",Z+=" height: "+W+"px;",Z+=" background-color: ",Z+=R.isDark(X,oe)?"#000000":"#ffffff",Z+=";",Z+='"/>';Z+="</tr>"}return Z+="</tbody>",Z+="</table>",Z},R.createSvgTag=function(W,J,Z,X){var oe={};typeof arguments[0]=="object"&&(oe=arguments[0],W=oe.cellSize,J=oe.margin,Z=oe.alt,X=oe.title),W=W||2,J=typeof J>"u"?W*4:J,Z=typeof Z=="string"?{text:Z}:Z||{},Z.text=Z.text||null,Z.id=Z.text?Z.id||"qrcode-description":null,X=typeof X=="string"?{text:X}:X||{},X.text=X.text||null,X.id=X.text?X.id||"qrcode-title":null;var _e=R.getModuleCount()*W+J*2,ve,B,K,fe,ge="",We;for(We="l"+W+",0 0,"+W+" -"+W+",0 0,-"+W+"z ",ge+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',ge+=oe.scalable?"":' width="'+_e+'px" height="'+_e+'px"',ge+=' viewBox="0 0 '+_e+" "+_e+'" ',ge+=' preserveAspectRatio="xMinYMin meet"',ge+=X.text||Z.text?' role="img" aria-labelledby="'+ke([X.id,Z.id].join(" ").trim())+'"':"",ge+=">",ge+=X.text?'<title id="'+ke(X.id)+'">'+ke(X.text)+"</title>":"",ge+=Z.text?'<description id="'+ke(Z.id)+'">'+ke(Z.text)+"</description>":"",ge+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',ge+='<path d="',K=0;K<R.getModuleCount();K+=1)for(fe=K*W+J,ve=0;ve<R.getModuleCount();ve+=1)R.isDark(K,ve)&&(B=ve*W+J,ge+="M"+B+","+fe+We);return ge+='" stroke="transparent" fill="black"/>',ge+="</svg>",ge},R.createDataURL=function(W,J){W=W||2,J=typeof J>"u"?W*4:J;var Z=R.getModuleCount()*W+J*2,X=J,oe=Z-J;return y(Z,Z,function(_e,ve){if(X<=_e&&_e<oe&&X<=ve&&ve<oe){var B=Math.floor((_e-X)/W),K=Math.floor((ve-X)/W);return R.isDark(K,B)?0:1}else return 1})},R.createImgTag=function(W,J,Z){W=W||2,J=typeof J>"u"?W*4:J;var X=R.getModuleCount()*W+J*2,oe="";return oe+="<img",oe+=' src="',oe+=R.createDataURL(W,J),oe+='"',oe+=' width="',oe+=X,oe+='"',oe+=' height="',oe+=X,oe+='"',Z&&(oe+=' alt="',oe+=ke(Z),oe+='"'),oe+="/>",oe};var ke=function(W){for(var J="",Z=0;Z<W.length;Z+=1){var X=W.charAt(Z);switch(X){case"<":J+="&lt;";break;case">":J+="&gt;";break;case"&":J+="&amp;";break;case'"':J+="&quot;";break;default:J+=X;break}}return J},le=function(W){var J=1;W=typeof W>"u"?J*2:W;var Z=R.getModuleCount()*J+W*2,X=W,oe=Z-W,_e,ve,B,K,fe,ge={"\u2588\u2588":"\u2588","\u2588 ":"\u2580"," \u2588":"\u2584","  ":" "},We={"\u2588\u2588":"\u2580","\u2588 ":"\u2580"," \u2588":" ","  ":" "},St="";for(_e=0;_e<Z;_e+=2){for(B=Math.floor((_e-X)/J),K=Math.floor((_e+1-X)/J),ve=0;ve<Z;ve+=1)fe="\u2588",X<=ve&&ve<oe&&X<=_e&&_e<oe&&R.isDark(B,Math.floor((ve-X)/J))&&(fe=" "),X<=ve&&ve<oe&&X<=_e+1&&_e+1<oe&&R.isDark(K,Math.floor((ve-X)/J))?fe+=" ":fe+="\u2588",St+=W<1&&_e+1>=oe?We[fe]:ge[fe];St+=`
`}return Z%2&&W>0?St.substring(0,St.length-Z-1)+Array(Z+1).join("\u2580"):St.substring(0,St.length-1)};return R.createASCII=function(W,J){if(W=W||1,W<2)return le(J);W-=1,J=typeof J>"u"?W*2:J;var Z=R.getModuleCount()*W+J*2,X=J,oe=Z-J,_e,ve,B,K,fe=Array(W+1).join("\u2588\u2588"),ge=Array(W+1).join("  "),We="",St="";for(_e=0;_e<Z;_e+=1){for(B=Math.floor((_e-X)/W),St="",ve=0;ve<Z;ve+=1)K=1,X<=ve&&ve<oe&&X<=_e&&_e<oe&&R.isDark(B,Math.floor((ve-X)/W))&&(K=0),St+=K?fe:ge;for(B=0;B<W;B+=1)We+=St+`
`}return We.substring(0,We.length-1)},R.renderTo2dContext=function(W,J){J=J||2;for(var Z=R.getModuleCount(),X=0;X<Z;X++)for(var oe=0;oe<Z;oe++)W.fillStyle=R.isDark(X,oe)?"black":"white",W.fillRect(X*J,oe*J,J,J)},R};n.stringToBytesFuncs={default:function(S){for(var A=[],T=0;T<S.length;T+=1){var p=S.charCodeAt(T);A.push(p&255)}return A}},n.stringToBytes=n.stringToBytesFuncs.default,n.createStringToBytes=function(S,A){var T=(function(){for(var _=M(S),f=function(){var N=_.read();if(N==-1)throw"eof";return N},g=0,b={};;){var E=_.read();if(E==-1)break;var w=f(),R=f(),L=f(),C=String.fromCharCode(E<<8|w),D=R<<8|L;b[C]=D,g+=1}if(g!=A)throw g+" != "+A;return b})(),p=63;return function(_){for(var f=[],g=0;g<_.length;g+=1){var b=_.charCodeAt(g);if(b<128)f.push(b);else{var E=T[_.charAt(g)];typeof E=="number"?(E&255)==E?f.push(E):(f.push(E>>>8),f.push(E&255)):f.push(p)}}return f}};var e={MODE_NUMBER:1,MODE_ALPHA_NUM:2,MODE_8BIT_BYTE:4,MODE_KANJI:8},t={L:1,M:0,Q:3,H:2},i={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7},r=(function(){var S=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],A=1335,T=7973,p=21522,_={},f=function(g){for(var b=0;g!=0;)b+=1,g>>>=1;return b};return _.getBCHTypeInfo=function(g){for(var b=g<<10;f(b)-f(A)>=0;)b^=A<<f(b)-f(A);return(g<<10|b)^p},_.getBCHTypeNumber=function(g){for(var b=g<<12;f(b)-f(T)>=0;)b^=T<<f(b)-f(T);return g<<12|b},_.getPatternPosition=function(g){return S[g-1]},_.getMaskFunction=function(g){switch(g){case i.PATTERN000:return function(b,E){return(b+E)%2==0};case i.PATTERN001:return function(b,E){return b%2==0};case i.PATTERN010:return function(b,E){return E%3==0};case i.PATTERN011:return function(b,E){return(b+E)%3==0};case i.PATTERN100:return function(b,E){return(Math.floor(b/2)+Math.floor(E/3))%2==0};case i.PATTERN101:return function(b,E){return b*E%2+b*E%3==0};case i.PATTERN110:return function(b,E){return(b*E%2+b*E%3)%2==0};case i.PATTERN111:return function(b,E){return(b*E%3+(b+E)%2)%2==0};default:throw"bad maskPattern:"+g}},_.getErrorCorrectPolynomial=function(g){for(var b=o([1],0),E=0;E<g;E+=1)b=b.multiply(o([1,s.gexp(E)],0));return b},_.getLengthInBits=function(g,b){if(1<=b&&b<10)switch(g){case e.MODE_NUMBER:return 10;case e.MODE_ALPHA_NUM:return 9;case e.MODE_8BIT_BYTE:return 8;case e.MODE_KANJI:return 8;default:throw"mode:"+g}else if(b<27)switch(g){case e.MODE_NUMBER:return 12;case e.MODE_ALPHA_NUM:return 11;case e.MODE_8BIT_BYTE:return 16;case e.MODE_KANJI:return 10;default:throw"mode:"+g}else if(b<41)switch(g){case e.MODE_NUMBER:return 14;case e.MODE_ALPHA_NUM:return 13;case e.MODE_8BIT_BYTE:return 16;case e.MODE_KANJI:return 12;default:throw"mode:"+g}else throw"type:"+b},_.getLostPoint=function(g){for(var b=g.getModuleCount(),E=0,w=0;w<b;w+=1)for(var R=0;R<b;R+=1){for(var L=0,C=g.isDark(w,R),D=-1;D<=1;D+=1)if(!(w+D<0||b<=w+D))for(var N=-1;N<=1;N+=1)R+N<0||b<=R+N||D==0&&N==0||C==g.isDark(w+D,R+N)&&(L+=1);L>5&&(E+=3+L-5)}for(var w=0;w<b-1;w+=1)for(var R=0;R<b-1;R+=1){var U=0;g.isDark(w,R)&&(U+=1),g.isDark(w+1,R)&&(U+=1),g.isDark(w,R+1)&&(U+=1),g.isDark(w+1,R+1)&&(U+=1),(U==0||U==4)&&(E+=3)}for(var w=0;w<b;w+=1)for(var R=0;R<b-6;R+=1)g.isDark(w,R)&&!g.isDark(w,R+1)&&g.isDark(w,R+2)&&g.isDark(w,R+3)&&g.isDark(w,R+4)&&!g.isDark(w,R+5)&&g.isDark(w,R+6)&&(E+=40);for(var R=0;R<b;R+=1)for(var w=0;w<b-6;w+=1)g.isDark(w,R)&&!g.isDark(w+1,R)&&g.isDark(w+2,R)&&g.isDark(w+3,R)&&g.isDark(w+4,R)&&!g.isDark(w+5,R)&&g.isDark(w+6,R)&&(E+=40);for(var G=0,R=0;R<b;R+=1)for(var w=0;w<b;w+=1)g.isDark(w,R)&&(G+=1);var H=Math.abs(100*G/b/b-50)/5;return E+=H*10,E},_})(),s=(function(){for(var S=new Array(256),A=new Array(256),T=0;T<8;T+=1)S[T]=1<<T;for(var T=8;T<256;T+=1)S[T]=S[T-4]^S[T-5]^S[T-6]^S[T-8];for(var T=0;T<255;T+=1)A[S[T]]=T;var p={};return p.glog=function(_){if(_<1)throw"glog("+_+")";return A[_]},p.gexp=function(_){for(;_<0;)_+=255;for(;_>=256;)_-=255;return S[_]},p})();function o(S,A){if(typeof S.length>"u")throw S.length+"/"+A;var T=(function(){for(var _=0;_<S.length&&S[_]==0;)_+=1;for(var f=new Array(S.length-_+A),g=0;g<S.length-_;g+=1)f[g]=S[g+_];return f})(),p={};return p.getAt=function(_){return T[_]},p.getLength=function(){return T.length},p.multiply=function(_){for(var f=new Array(p.getLength()+_.getLength()-1),g=0;g<p.getLength();g+=1)for(var b=0;b<_.getLength();b+=1)f[g+b]^=s.gexp(s.glog(p.getAt(g))+s.glog(_.getAt(b)));return o(f,0)},p.mod=function(_){if(p.getLength()-_.getLength()<0)return p;for(var f=s.glog(p.getAt(0))-s.glog(_.getAt(0)),g=new Array(p.getLength()),b=0;b<p.getLength();b+=1)g[b]=p.getAt(b);for(var b=0;b<_.getLength();b+=1)g[b]^=s.gexp(s.glog(_.getAt(b))+f);return o(g,0).mod(_)},p}var a=(function(){var S=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],A=function(_,f){var g={};return g.totalCount=_,g.dataCount=f,g},T={},p=function(_,f){switch(f){case t.L:return S[(_-1)*4+0];case t.M:return S[(_-1)*4+1];case t.Q:return S[(_-1)*4+2];case t.H:return S[(_-1)*4+3];default:return}};return T.getRSBlocks=function(_,f){var g=p(_,f);if(typeof g>"u")throw"bad rs block @ typeNumber:"+_+"/errorCorrectionLevel:"+f;for(var b=g.length/3,E=[],w=0;w<b;w+=1)for(var R=g[w*3+0],L=g[w*3+1],C=g[w*3+2],D=0;D<R;D+=1)E.push(A(L,C));return E},T})(),l=function(){var S=[],A=0,T={};return T.getBuffer=function(){return S},T.getAt=function(p){var _=Math.floor(p/8);return(S[_]>>>7-p%8&1)==1},T.put=function(p,_){for(var f=0;f<_;f+=1)T.putBit((p>>>_-f-1&1)==1)},T.getLengthInBits=function(){return A},T.putBit=function(p){var _=Math.floor(A/8);S.length<=_&&S.push(0),p&&(S[_]|=128>>>A%8),A+=1},T},c=function(S){var A=e.MODE_NUMBER,T=S,p={};p.getMode=function(){return A},p.getLength=function(g){return T.length},p.write=function(g){for(var b=T,E=0;E+2<b.length;)g.put(_(b.substring(E,E+3)),10),E+=3;E<b.length&&(b.length-E==1?g.put(_(b.substring(E,E+1)),4):b.length-E==2&&g.put(_(b.substring(E,E+2)),7))};var _=function(g){for(var b=0,E=0;E<g.length;E+=1)b=b*10+f(g.charAt(E));return b},f=function(g){if("0"<=g&&g<="9")return g.charCodeAt(0)-48;throw"illegal char :"+g};return p},h=function(S){var A=e.MODE_ALPHA_NUM,T=S,p={};p.getMode=function(){return A},p.getLength=function(f){return T.length},p.write=function(f){for(var g=T,b=0;b+1<g.length;)f.put(_(g.charAt(b))*45+_(g.charAt(b+1)),11),b+=2;b<g.length&&f.put(_(g.charAt(b)),6)};var _=function(f){if("0"<=f&&f<="9")return f.charCodeAt(0)-48;if("A"<=f&&f<="Z")return f.charCodeAt(0)-65+10;switch(f){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+f}};return p},d=function(S){var A=e.MODE_8BIT_BYTE,T=S,p=n.stringToBytes(S),_={};return _.getMode=function(){return A},_.getLength=function(f){return p.length},_.write=function(f){for(var g=0;g<p.length;g+=1)f.put(p[g],8)},_},u=function(S){var A=e.MODE_KANJI,T=S,p=n.stringToBytesFuncs.SJIS;if(!p)throw"sjis not supported.";(function(g,b){var E=p(g);if(E.length!=2||(E[0]<<8|E[1])!=b)throw"sjis not supported."})("\u53CB",38726);var _=p(S),f={};return f.getMode=function(){return A},f.getLength=function(g){return~~(_.length/2)},f.write=function(g){for(var b=_,E=0;E+1<b.length;){var w=(255&b[E])<<8|255&b[E+1];if(33088<=w&&w<=40956)w-=33088;else if(57408<=w&&w<=60351)w-=49472;else throw"illegal char at "+(E+1)+"/"+w;w=(w>>>8&255)*192+(w&255),g.put(w,13),E+=2}if(E<b.length)throw"illegal char at "+(E+1)},f},m=function(){var S=[],A={};return A.writeByte=function(T){S.push(T&255)},A.writeShort=function(T){A.writeByte(T),A.writeByte(T>>>8)},A.writeBytes=function(T,p,_){p=p||0,_=_||T.length;for(var f=0;f<_;f+=1)A.writeByte(T[f+p])},A.writeString=function(T){for(var p=0;p<T.length;p+=1)A.writeByte(T.charCodeAt(p))},A.toByteArray=function(){return S},A.toString=function(){var T="";T+="[";for(var p=0;p<S.length;p+=1)p>0&&(T+=","),T+=S[p];return T+="]",T},A},v=function(){var S=0,A=0,T=0,p="",_={},f=function(b){p+=String.fromCharCode(g(b&63))},g=function(b){if(!(b<0)){if(b<26)return 65+b;if(b<52)return 97+(b-26);if(b<62)return 48+(b-52);if(b==62)return 43;if(b==63)return 47}throw"n:"+b};return _.writeByte=function(b){for(S=S<<8|b&255,A+=8,T+=1;A>=6;)f(S>>>A-6),A-=6},_.flush=function(){if(A>0&&(f(S<<6-A),S=0,A=0),T%3!=0)for(var b=3-T%3,E=0;E<b;E+=1)p+="="},_.toString=function(){return p},_},M=function(S){var A=S,T=0,p=0,_=0,f={};f.read=function(){for(;_<8;){if(T>=A.length){if(_==0)return-1;throw"unexpected end of file./"+_}var b=A.charAt(T);if(T+=1,b=="=")return _=0,-1;if(b.match(/^\s$/))continue;p=p<<6|g(b.charCodeAt(0)),_+=6}var E=p>>>_-8&255;return _-=8,E};var g=function(b){if(65<=b&&b<=90)return b-65;if(97<=b&&b<=122)return b-97+26;if(48<=b&&b<=57)return b-48+52;if(b==43)return 62;if(b==47)return 63;throw"c:"+b};return f},x=function(S,A){var T=S,p=A,_=new Array(S*A),f={};f.setPixel=function(w,R,L){_[R*T+w]=L},f.write=function(w){w.writeString("GIF87a"),w.writeShort(T),w.writeShort(p),w.writeByte(128),w.writeByte(0),w.writeByte(0),w.writeByte(0),w.writeByte(0),w.writeByte(0),w.writeByte(255),w.writeByte(255),w.writeByte(255),w.writeString(","),w.writeShort(0),w.writeShort(0),w.writeShort(T),w.writeShort(p),w.writeByte(0);var R=2,L=b(R);w.writeByte(R);for(var C=0;L.length-C>255;)w.writeByte(255),w.writeBytes(L,C,255),C+=255;w.writeByte(L.length-C),w.writeBytes(L,C,L.length-C),w.writeByte(0),w.writeString(";")};var g=function(w){var R=w,L=0,C=0,D={};return D.write=function(N,U){if(N>>>U)throw"length over";for(;L+U>=8;)R.writeByte(255&(N<<L|C)),U-=8-L,N>>>=8-L,C=0,L=0;C=N<<L|C,L=L+U},D.flush=function(){L>0&&R.writeByte(C)},D},b=function(w){for(var R=1<<w,L=(1<<w)+1,C=w+1,D=E(),N=0;N<R;N+=1)D.add(String.fromCharCode(N));D.add(String.fromCharCode(R)),D.add(String.fromCharCode(L));var U=m(),G=g(U);G.write(R,C);var H=0,se=String.fromCharCode(_[H]);for(H+=1;H<_.length;){var ce=String.fromCharCode(_[H]);H+=1,D.contains(se+ce)?se=se+ce:(G.write(D.indexOf(se),C),D.size()<4095&&(D.size()==1<<C&&(C+=1),D.add(se+ce)),se=ce)}return G.write(D.indexOf(se),C),G.write(L,C),G.flush(),U.toByteArray()},E=function(){var w={},R=0,L={};return L.add=function(C){if(L.contains(C))throw"dup key:"+C;w[C]=R,R+=1},L.size=function(){return R},L.indexOf=function(C){return w[C]},L.contains=function(C){return typeof w[C]<"u"},L};return f},y=function(S,A,T){for(var p=x(S,A),_=0;_<A;_+=1)for(var f=0;f<S;f+=1)p.setPixel(f,_,T(f,_));var g=m();p.write(g);for(var b=v(),E=g.toByteArray(),w=0;w<E.length;w+=1)b.writeByte(E[w]);return b.flush(),"data:image/gif;base64,"+b};return n})();(function(){Qp.stringToBytesFuncs["UTF-8"]=function(n){function e(t){for(var i=[],r=0;r<t.length;r++){var s=t.charCodeAt(r);s<128?i.push(s):s<2048?i.push(192|s>>6,128|s&63):s<55296||s>=57344?i.push(224|s>>12,128|s>>6&63,128|s&63):(r++,s=65536+((s&1023)<<10|t.charCodeAt(r)&1023),i.push(240|s>>18,128|s>>12&63,128|s>>6&63,128|s&63))}return i}return e(n)}})();var em=Qp;var di=n=>document.getElementById(n);function xu({modal:n,btn:e,home:t,setup:i,join:r,unlock:s,mode:o="whiteout"}){let a=location.hash.match(/^#(captain|squad)=([\w-]+)$/),l=a?.[1]==="captain",c,h,d=0,u,m,v=()=>{t(),history.replaceState(null,"",location.pathname+location.search),location.reload()},M=(w,R)=>new URL("../"+w+"/?club"+R,location.href).href,x=()=>M("whiteout","#squad="+c.pub),y="whiteout-pending-squad";function S(w,R){if(R===o){r(w);return}try{sessionStorage.setItem(y,JSON.stringify({key:w,destination:R,pub:a[2],until:Date.now()+3e4}))}catch{}location.replace(M(R,location.hash))}function A(){try{let w=JSON.parse(sessionStorage.getItem(y));if(sessionStorage.removeItem(y),w?.destination===o&&w.pub===a[2]&&w.until>Date.now()&&/^[a-f0-9]{32}$/.test(w.key))return w.key}catch{}}let T='<div id="clubModes" role="group" aria-label="Select your game">'+[["whiteout","Classic","Three maps"],["last-stand","Last Stand","Big map \xB7 800 m"]].map(([w,R,L])=>'<button type="button" id="play-'+w+'" aria-pressed="'+(o===w)+'"><b>'+R+"</b><small>"+L+"</small></button>").join("")+"</div>";function p(){d++,h?.(),h=c=m=null,u="Opening friend link\u2026"}function _(w){u=w,di("clubStatus")&&(di("clubStatus").textContent=w)}function f(){if(p(),!a)return;if(!crypto.subtle||a[2].length!==(l?187:86)){n("Check your card","<p>Scan the full QR again in Safari or open the original link.</p>"+e("quitClub","Main menu"),{quitClub:v});return}if(!l){let D=A();if(D){r(D);return}n("Join squad",'<p class="clubFlag">Classic &nbsp; / &nbsp; Last Stand</p><p>Use this same link for both games. Join Squad finds the game your host picked. If you arrive early, leave this page open.</p><p>Your mic starts off. Only join people you know.</p>'+e("squadEnter","Join squad","hot")+e("quitClub","Main menu","flat"),{squadEnter:g,quitClub:v});return}n("Host sign-in",'<p class="clubFlag">Choose a game</p>'+T+'<form id="pinForm"><label for="pinEntry">Four-digit host PIN</label><input id="pinEntry" type="password" inputmode="numeric" autocomplete="off" maxlength="4" placeholder="\u2013 \u2013 \u2013 \u2013" enterkeyhint="go"><div id="pinNote" role="status">Keep your host QR and PIN private.</div>'+e("unlockClub","Unlock room","hot")+"</form><p>Bookmark this page on your iPad. Use the friend link inside the lobby to invite players.</p>"+e("quitClub","Main menu","flat"),{quitClub:v});for(let D of["whiteout","last-stand"])di("play-"+D).onclick=()=>{D!==o&&location.replace(M(D,location.hash))};let w=di("pinEntry"),R=di("pinNote"),L=di("unlockClub"),C=d;w.oninput=()=>{w.value=w.value.replace(/\D/g,"").slice(0,4)},di("pinForm").onsubmit=async D=>{if(D.preventDefault(),L.disabled)return;if(w.value.length!==4){R.textContent="Enter all four digits.",w.focus();return}s();let N=w.value;w.value="",w.blur(),L.disabled=!0,R.textContent="Unlocking\u2026";try{let U=await qp(a[2],N);if(C!==d)return;c=U,i()}catch{R.textContent="PIN did not match this card. Try again.",setTimeout(()=>{L.disabled=!1},1250)}}}async function g(){p();let w=d;n("Finding squad",'<p id="clubStatus" role="status">Looking for the host\u2026</p><p>This page checks automatically. Keep it open.</p>'+e("cancelClub","Cancel"),{cancelClub:t});try{let R=await Zp(a[2]);if(w!==d)return;h=$p(R,_,(L,C)=>{w===d&&S(L,C)})}catch{w===d&&_("This link is incomplete. Open the original friend link.")}}function b(w){!c||h||(h=jp(c,w.split("#join=")[1],_,o))}function E(){if(!c)return;let w=x();if(!m){let D=em(0,"M");D.addData(w),D.make(),m=D.createDataURL(6,24)}let R=document.createElement("div");R.className="clubInvite",R.innerHTML='<img alt="Reusable friend QR"><div><strong>Friend pass</strong><p role="status" id="clubStatus"></p><p>One saved link works for Classic and Last Stand.</p></div>',R.querySelector("img").src=m,di("start").after(R),_(u);let L=document.createElement("div");L.className="row",L.innerHTML=(navigator.share?e("textClub","Share friend link","selected"):"")+e("copyClub","Copy friend link"),R.after(L);let C=async()=>{try{await navigator.clipboard.writeText(w),di("copyClub").textContent="Copied"}catch{prompt("Copy this friend link",w)}};di("copyClub").onclick=C,di("textClub")&&(di("textClub").onclick=async()=>{try{await navigator.share({url:w})}catch(D){D.name!=="AbortError"&&await C()}})}return{entrance:f,publish:b,links:E,guestURL:x,clear:p,get active(){return!!a},get unlocked(){return!!c}}}var tm=()=>Array.from(crypto.getRandomValues(new Uint8Array(16)),n=>n.toString(16).padStart(2,"0")).join("");function yu(n,e,t,i,r,s=()=>{}){let o=n||tm(),a="whiteout-v6-"+o.slice(0,20),l=o.slice(20),c=location.href.split(/[?#]/)[0]+"?summit20#join="+o,h={secure:!0,config:{iceServers:[{urls:"stun:stun.l.google.com:19302"},{urls:"stun:stun.cloudflare.com:3478"}],sdpSemantics:"unified-plan"}},d=()=>performance.now(),u=new Map,m=new Map,v=new Map,M,x=!1,y=!1,S=!1,A,T,p,_=0,f,g=tm(),b=n?-1:0,E,w=!1,R=0,L=[],C=new Set;if(n)try{g=sessionStorage.getItem(a)||g,sessionStorage.setItem(a,g)}catch{}function D(K){let fe=v.get(K);fe&&(v.delete(K),fe.el.srcObject=null,fe.call.close())}function N(){R++,w=!1,E?.getTracks().forEach(K=>K.stop()),E=null;for(let K of[...v.keys()])D(K)}function U(K,fe){if(!K?.c.open||x||fe.type==="state"&&K.c.dataChannel?.bufferedAmount>36e3)return!1;try{return K.c.send(fe),!0}catch{return _e(K),!1}}function G(K,fe){if(n||fe!==void 0)return U(u.get(n?0:fe),K);let ge=!1;for(let We of u.values())U(We,K)&&(ge=!0);return ge}async function H(K){try{await K.el.play(),K.blocked=!1}catch{K.blocked=!0,r("Tap Enable audio to hear voice chat")}}function se(K,fe){if(!fe)return;let ge=document.createElement?.("audio")||document.getElementById("voice");ge.playsInline=!0,ge.autoplay=!0;let We={call:fe,el:ge};v.set(K,We),fe.on("stream",St=>{E&&v.get(K)===We&&(ge.srcObject=St,H(We))});for(let St of["error","close"])fe.on(St,()=>{v.get(K)===We&&D(K)})}function ce(K){L=K.filter(fe=>fe.i!==b);for(let[fe,ge]of v)(!L.some(We=>We.i===fe&&We.peer===ge.call.peer)||!E)&&D(fe);if(E){for(let fe of L)if(b<fe.i&&!v.has(fe.i))try{se(fe.i,M.call(fe.peer,E,{metadata:{proof:l}}))}catch{r("Voice interrupted \xB7 Toggle the mic to retry")}}}function Ie(){if(n||x)return;let K=E?[{i:0,peer:a}]:[];for(let[ge,We]of u)We.voice&&K.push({i:ge,peer:We.c.peer});let fe=ge=>K.filter(We=>m.size<=1||ge%2===We.i%2);for(let[ge,We]of u)U(We,{type:"voices",list:fe(ge)});ce(fe(0))}function ke(){n?G({type:"voice",on:!!E}):Ie()}async function le(){if(!u.size)return;if(E||w){N(),ke(),r("Voice off");return}let K=++R;w=!0;try{let fe=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!0,noiseSuppression:!0},video:!1});if(K!==R||x||!u.size){fe.getTracks().forEach(ge=>ge.stop());return}w=!1,E=fe,fe.getAudioTracks?.()[0]?.addEventListener?.("ended",()=>{E===fe&&(N(),ke(),r("Mic interrupted"))}),ke()}catch{K===R&&(w=!1,r("Allow microphone access and retry"))}}function W(){clearTimeout(T),clearTimeout(p);let K=M;M=null;let fe=[...u.values()].map(ge=>ge.c).concat([...C]);u.clear(),C.clear(),N(),L=[];for(let ge of fe)ge.close();K?.destroy()}function J(){x||(x=!0,clearTimeout(A),clearInterval(f),W(),globalThis.removeEventListener?.("online",oe))}function Z(K){x||(J(),i(K))}function X(){if(!(x||A)){if(!n&&u.size){for(let K of u.keys())t({type:"left"},K);y||m.clear()}if(W(),++_>12&&(n||!S))return Z("Room unavailable. Keep the host tab open and retry your invite.");s(n?"Reconnecting to host\u2026":"Restoring the room\u2026"),A=setTimeout(B,Math.min(6e3,1250*_))}}function oe(){!x&&A&&(clearTimeout(A),B())}function _e(K){if(u.get(K.i)===K&&(u.delete(K.i),K.c.close(),D(K.i),!x)){if(n)return X();y||m.delete(K.ticket),t({type:"left"},K.i),u.size||(N(),y&&s("Waiting for players to rejoin\u2026")),Ie()}}function ve(K){if(!K)return X();C.add(K);let fe=setTimeout(()=>{C.delete(K)&&(K.close(),n&&X())},18e3),ge;function We(){clearTimeout(fe),C.delete(K)&&n&&X(),ge&&_e(ge)}function St(st){C.delete(K),clearTimeout(fe),ge={c:K,i:st,ticket:K.metadata?.ticket,at:d(),ack:d(),ping:d(),voice:!1},u.set(st,ge),_=0,clearTimeout(T),(n||u.size===1)&&s("")}for(let st of["close","error"])K.on(st,We);K.on("open",()=>{C.has(K)&&!n&&K.send({type:"challenge",build:21})});function kt(){if(K.metadata?.build!==21){K.send({type:"busy",reason:"update"}),setTimeout(()=>K.close(),300);return}let st=K.metadata?.ticket;if(K.metadata?.proof!==l||typeof st!="string"||!/^([a-f0-9]{32})$/.test(st)){K.close();return}let re=m.get(st),Ve=re||[1,2,3,4,5].find(He=>!u.has(He));if(!Ve||!re&&y||u.has(Ve)){K.send({type:"busy",reason:re?"retry":y?"started":"full"}),setTimeout(()=>K.close(),300);return}m.set(st,Ve),St(Ve),U(ge,{type:"hello",i:Ve}),t({type:"joined",resumed:!!re},Ve),Ie()}K.on("data",st=>{if(!(x||!st)){if(!ge){if(!C.has(K))return;if(!n){st.type==="accept"&&kt();return}if(st.type==="challenge"){if(st.build!==21)return Z("Your host needs to refresh Whiteout. Reopen your saved link.");K.send({type:"accept"});return}if(st.type==="busy")return st.reason==="update"?Z("Refresh Whiteout and reopen the latest invite."):st.reason==="retry"?X():Z(st.reason==="full"?"All six places are taken.":"Match in progress. Ask the host for the next lobby.");st.type==="hello"&&Number.isInteger(st.i)&&st.i>=1&&st.i<=5&&(b=st.i,St(0));return}if(u.get(ge.i)===ge){if(ge.at=d(),st.type==="ping")return void U(ge,{type:"pong"});if(st.type==="pong"){ge.ack=ge.at;return}if(n&&st.type==="seat"){b=st.i;return}if(n&&st.type==="voices"){ce(st.list);return}if(!n&&st.type==="voice"){ge.voice=!!st.on,Ie();return}(n?["offer","deploy","state","waiting"].includes(st.type):["ready","input"].includes(st.type))&&t(st,ge.i)}}})}function B(){if(A=null,x)return;let K;try{K=M=new Peer(n?void 0:a,h)}catch{return Z("WebRTC is unavailable. Try a current browser.")}T=setTimeout(X,18e3),K.on("open",()=>{if(!(M!==K||x))if(clearTimeout(p),n){if(!u.size&&!C.size)try{ve(K.connect(a,{reliable:!0,serialization:"json",metadata:{proof:l,ticket:g,build:21}}))}catch{X()}}else clearTimeout(T),_=0,S||(S=!0,e(c),s(""))}),K.on("connection",fe=>{M===K&&!n&&C.size<10?ve(fe):fe.close()}),K.on("call",fe=>{let ge=L.find(We=>We.peer===fe.peer&&We.i<b);if(M!==K||!ge||!E||v.has(ge.i)||fe.metadata?.proof!==l)return fe.close();se(ge.i,fe),fe.answer(E)}),K.on("error",()=>{M===K&&!u.size&&(n||!S||!K.open)&&X()}),K.on("close",()=>{M===K&&X()}),K.on("disconnected",()=>{if(M===K){if(!u.size)return X();clearTimeout(p),p=setTimeout(()=>{if(M===K&&K.disconnected)try{K.reconnect()}catch{}},2100)}})}return f=setInterval(()=>{if(!n){for(let K of C)if(K.open)try{K.send({type:"challenge",build:21})}catch{}}for(let K of u.values()){let fe=d();fe-K.at>18e3||fe-K.ack>22e3?_e(K):fe-K.ping>=2e3&&(K.ping=fe,U(K,{type:"ping"}))}},1e3),globalThis.addEventListener?.("online",oe),B(),{send:G,url:c,close:J,toggle:le,listen:()=>Promise.all([...v.values()].map(H)),online:K=>u.has(K),lock(){y=!0;let K=[...u.values()].sort((fe,ge)=>fe.i-ge.i);u.clear(),m.clear(),K.forEach((fe,ge)=>{fe.i=ge+1,u.set(fe.i,fe),m.set(fe.ticket,fe.i),U(fe,{type:"seat",i:fe.i})}),Ie()},get voice(){let K=[...v.values()],fe=K.find(We=>We.el.srcObject)?.el.srcObject;return{state:w?"Cancel mic":E?L.length?K.some(We=>We.blocked)?"Enable audio":fe?"Voice live":"Connecting":"Waiting for friend":L.length?"Join voice":"Mic off",local:E,other:fe}},reset:X,get muted(){return!E},get connected(){return!!u.size},get modern(){return!0},get busy(){return!u.size||[...u.values()].every(K=>K.c.dataChannel?.bufferedAmount>16e3)}}}var vu=[],e_=[["#133148","#345971","#6089a3","#abd7e6"],["#172240","#334073","#736b9c","#cfcdf4"],["#162e31","#325356","#60847a","#c1ded3"]],hn=n=>document.getElementById(n);function nm(n,e=88){let t=n+":"+e;if(vu[t])return vu[t];let i=ba(n,e>88),r=document.createElement("canvas");r.width=704,r.height=1600;let s=r.getContext("2d"),o=e_[n];s.setTransform(352/e,0,0,4,352,800),s.fillStyle=o[0],s.fillRect(-e,-200,e*2,400);for(let a=-e;a<e;a++)for(let l=-160;l<160;l++){if(Math.abs(l)<96)continue;let c=On(a,l,n);c<.2&&c>-.7||(s.fillStyle=c<0?"#0c2235":o[c>12?2:1],s.globalAlpha=c<0?.8:Math.min(1,.28+c/25+(c%3<.55?.26:0)),s.fillRect(a,l,1,1))}s.globalAlpha=1;for(let a of[...i.walls,...i.ceilings])a.k!=="vault"&&(s.fillStyle=a.k==="pine"?"#59a193":a.k==="freight"?"#cd875b":a.k==="cliff"?o[1]:a.k==="rock"?o[2]:o[3],a.k==="pine"?(s.beginPath(),s.arc(a.x,a.z,1.6,0,Math.PI*2),s.fill()):s.fillRect(a.x-a.w,a.z-a.d,a.w*2,a.d*2));s.strokeStyle="#e4f5ff36",s.lineWidth=.36;for(let a=-e;a<e;a+=22)s.strokeRect(a,-200,.02,400);for(let a=-200;a<200;a+=25)s.strokeRect(-e,a,e*2,.02);for(let a of i.caves)s.fillStyle="#07121ccc",s.fillRect(a.x-a.w,a.z-a.d,a.w*2,a.d*2),s.fillStyle="#9be4f5",s.font="bold 7px Arial",s.textAlign="center",s.fillText("CAVE",a.x,a.z+2);for(let a of i.roofs)(a.tower||a.crane)&&(s.fillStyle="#112b3a",s.font="bold 8px Arial",s.textAlign="center",s.fillText(a.crane?"C":"\u271B",a.x,a.z+2.7));return vu[t]=r,r}function im(n=!1){for(let e=0;e<3;e++){let t=hn("sector"+e),i=t.getContext("2d");i.setTransform(0,1,-1,0,400,0),i.drawImage(nm(e,n?112:88),0,0,176,400)}}function rm(){let n,e,t=0,i,r,s,o=[],a="Cover",l=Array.from(hn("jobs").children);l.forEach((m,v)=>m.onclick=()=>{a=so[v],d()});let c=hn("targetMap"),h=c.getContext("2d");function d(){let m=s==="burn"?Nr({...e,line:o},i.span):null;h.setTransform(1,0,0,1,0,0),h.drawImage(nm(i.map,i.span),0,0),h.setTransform(352/i.span,0,0,4,352,800);for(let y of i.huts)h.fillStyle=y.hp?y.hp<=100?"#bc6036":"#247f84":"#203a49",h.fillRect(y.x-y.w-.3,y.z-y.d-.3,y.w*2+.6,y.d*2+.6),h.fillStyle="#dcffef",h.font="bold 7px Arial",h.textAlign="center",h.fillText(y.hp?"W":"\xD7",y.x,y.z+2.5);function v(y,S,A,T,p=1.2){h.beginPath(),h.arc(y.x,y.z,S,0,Math.PI*2),h.fillStyle=A,h.fill(),h.strokeStyle=T,h.lineWidth=p,h.stroke()}if(s==="burn")mc(h,m,"#ff7010d9"),v(m[0],2,"#fff4de","#f93"),v(m.at(-1),2,"#ff8c11","#fff");else if(s==="directive"){let y=i.squad.filter(A=>ze(A.i,r)),S=a==="Medic"||a==="Protect";for(let A of l)A.setAttribute("aria-pressed",String(A.textContent===a)),A.disabled=A.textContent==="Medic"&&!y.some(T=>T.slot===0);hn("targetHelp").textContent={Cover:"Tap a position to hold. Your squad watches the approaches.",Attack:"Tap an assault point. The rifle team advances and flanks contacts.",Protect:"Regroup around you and follow as you move.",Medic:"Call the medic to you. Take cover for 1.5s to begin treatment."}[a],hn("launchData").textContent=y.map(A=>["Medic","Rifle","Flank"][A.slot]+" "+Math.ceil(A.hp)).join("  \xB7  "),hn("sendStrike").textContent=S?"Call "+(a==="Medic"?"medic":"escort"):"Order "+a.toLowerCase(),hn("sendStrike").disabled=!y.length||l.find(A=>A.textContent===a)?.disabled,S&&(e={x:i.players[r].x,z:i.players[r].z}),v(e,7,"#57fbcc40","#5affea");for(let A of y)v(A,2,A.slot===0?"#7eff80":"#23d2c4","#fff",.5)}else if(s==="patrol")v(e,55,"#6fe4ff38","#79ddff",1.2);else if(s==="drop"){v(e,11,"#00fdeb48","#78fff4",1.1);for(let[y,S]of[[0,-5],[5,4],[-5,4]])v({x:e.x+y,z:e.z+S},1.4,"#afffff","#123337",.4)}else{v(e,io,"#ff9d262e","#ffb958",1);for(let[y,S]of uu)v({x:e.x+y,z:e.z+S},.95,"#ffb243","#ffd698",.3)}for(let y of i.halls)h.fillStyle="#132736",h.font="bold 9px Arial",h.textAlign="center",h.fillText(y.hp?y.levels:"\xD7",y.x,y.z+3);let M=i.players[r];if(v(M,4,"#45f5fe","#052c37"),v(n,5,"#ff4439","#fff"),v(n,8,"transparent","#ff4938",1.2),h.strokeStyle="#ffbc55",h.lineWidth=1.55,!m)for(let y=0;y<4;y++)h.save(),h.translate(e.x,e.z),h.rotate(y*Math.PI/2),h.beginPath(),h.moveTo(0,10),h.lineTo(0,21),h.stroke(),h.restore();let x=[...i.huts,...i.halls].find(y=>Math.abs(e.x-y.x)<=y.w&&Math.abs(e.z-y.z)<=y.d);hn("targetReadout").textContent=x&&s==="salvo"?(x.levels?"Watch house":"Armory")+" \xB7 "+Math.ceil(100*x.hp/x.maxHP)+"% intact":m?Math.round(Ur(m))+" / 60 m  \xB7  Drag to redraw":s==="directive"?a+"  \xB7  "+Math.round(te(e,M))+" m away":te(e,n)<1?"On enemy marker":Math.round(te(e,n))+" m from marker"}function u(m){let v=c.getBoundingClientRect();e=up((m.clientX-v.left)/v.width,(m.clientY-v.top)/v.height,i.span),s==="burn"&&(o.length?o.length<42&&Ur(o)<60&&te(e,o.at(-1))>=2&&o.push(e):o.push(e)),d()}return c.onpointerdown=m=>{c.setPointerCapture?.(m.pointerId),o=[],u(m)},c.onpointermove=m=>{c.hasPointerCapture?.(m.pointerId)&&u(m)},c.onpointerup=m=>{c.hasPointerCapture?.(m.pointerId)&&(u(m),c.releasePointerCapture(m.pointerId))},hn("recenter").onclick=()=>{o=[],e={...n},d()},{get point(){return{x:e.x,z:e.z,...s==="burn"?{line:Nr({...e,line:o},i.span)}:s==="directive"?{job:a}:{}}},open(m,v,M){s=M,o=[],a="Cover",hn("jobs").hidden=s!=="directive",hn("recenter").hidden=s==="directive",hn("sendStrike").disabled=!1;let x=s==="drop",y=s==="burn",S=s==="patrol"?"Air support":s==="directive"?"Squad orders":x?"Squad drop":y?"Napalm":"Artillery";hn("mission").textContent=S,hn("targeting").setAttribute("aria-label",S+" targeting"),c.setAttribute("aria-label","Select "+S.toLowerCase()+" location"),hn("launchData").textContent=s==="patrol"?"30s on station \xB7 90s cooldown":x?"Medic, rifleman & flanker \xB7 80s":y?"Draw up to 60 m \xB7 Burns for 9s":"6 missiles / 3.2 s to impact",hn("targetHelp").textContent=s==="patrol"?"Choose an area to patrol. Your helicopter will engage exposed enemies inside the blue circle.":x?"Tap a drop zone. Your squad lands on clear ground nearby and engages the enemy. You\u2019re in blue.":y?"Draw a path with your finger or mouse. Tap for a straight line. Ignition in 2.4s.":"Tap the map to aim. The red marker shows your last enemy sighting. You\u2019re in blue.",hn("sendStrike").textContent=s==="patrol"?"Dispatch pilot":x?"Deploy squad":y?"Call napalm":"Fire 6 missiles";let A=Ln(m,m.players[v]);if((i!==m||m.time-n.at>=15||n.i!==A.i||n.life!==A.life)&&(n={i:A.i,x:A.x,z:A.z,at:m.time,life:A.life}),i=m,r=v,e={...n},t=-1,x||s==="directive"){let T=m.players[v];e={x:Ge(T.x+Math.sin(T.yaw)*13,5-i.span,i.span-5),z:Ge(T.z-Math.cos(T.yaw)*13,-195,195)}}hn("targetName").textContent=$n[m.map],hn("targeting").hidden=!1,d()},nudge(m,v){o=o.map(M=>({x:Ge(M.x+m,5-i.span,i.span-5),z:Ge(M.z+v,-195,195)})),e={x:Ge(e.x+m,-i.span,i.span),z:Ge(e.z+v,-200,200)},d()},tick(m){m-t<.2||(t=m,hn("fixAge").textContent="Enemy position \xB7 "+Math.floor(m-n.at)+"s ago",d())}}}function sm(n,e,t,i){let r=new Set,s=null,o=new Set,a=new Map,l=0,c=0,h=0,d=0,u={touch:navigator.maxTouchPoints>0,yaw:0,pitch:0,s:0,m:0,low:!1,zoom:!1,fire:!1,seq:0},m=f=>document.getElementById(f);function v(){M(),r.clear(),s=null,o.clear(),a.clear(),h=d=0,m("pad").firstElementChild.style.transform="",Object.assign(u,{s:0,m:0,prone:!1,lean:0,tilt:0,zoom:!1,fire:!1,dash:!1,command:!1,swap:!1})}function M(){u.fit=null,u.knife=u.power=!1,u.patrol=null,u.jump=u.signal=!1,u.mount=u.frag=u.plastic=!1,u.directive=u.drop=u.burn=u.salvo=null,u.blink=!1,u.blizzard=u.launch=u.skill=u.infra=u.call=u.use=u.change=u.select=u.reload=u.command=u.swap=!1}function x(){return u.lean=r.has("Comma")?-1:r.has("Period")?1:u.tilt||0,u.run=u.dash||r.has("ShiftLeft")||r.has("ShiftRight"),u.s=Ge(h+Number(r.has("KeyD")||r.has("ArrowRight"))-Number(r.has("KeyA")||r.has("ArrowLeft")),-1,1),u.m=Ge(d+Number(r.has("KeyW")||r.has("ArrowUp"))-Number(r.has("KeyS")||r.has("ArrowDown")),-1,1),u}function y(f,g){let b=(u.zoom?u.far?.062:u.precise?.16:.48:1)*(u.touch?4.3/Math.max(innerWidth,640):.0037);u.yaw+=f*b,u.pitch=Ge(u.pitch-g*b*.62,-1.28,1.28)}function S(){u.fire=!0,u.seq++}addEventListener("keydown",f=>{if(!(!n()||f.repeat))switch(r.add(f.code),f.code){case"Escape":case"KeyP":e();break;case"Digit1":case"Digit2":case"Digit3":case"Digit4":u.select=+f.code[5];break;case"Space":f.preventDefault(),u.jump=!0;break;case"Digit8":u.signal=!0;break;case"KeyC":p();break;case"KeyL":_();break;case"KeyT":t();break;case"KeyY":u.mount=!0;break;case"KeyQ":u.command=!0;break;case"KeyB":u.skill=!0;break;case"Digit9":u.knife=!0;break;case"KeyO":u.power=!0;break;case"KeyI":u.infra=!0;break;case"KeyJ":u.blink=!0;break;case"KeyV":u.blizzard=!0;break;case"Digit6":u.frag=!0;break;case"Digit7":u.plastic=!0;break;case"Digit5":u.launch=!0;break;case"KeyH":u.call=!0;break;case"KeyE":u.use=!0;break;case"KeyG":u.change=!0;break;case"KeyR":u.reload=!0;break;case"KeyM":i();break;case"KeyF":S();break;case"KeyZ":u.zoom=!u.zoom;break}}),addEventListener("keyup",f=>{r.delete(f.code),f.code==="KeyF"&&(u.fire=o.size>0)}),addEventListener("contextmenu",f=>{n()&&f.preventDefault()}),addEventListener("pointerdown",f=>{if(!n())return;let g=f.target.closest("button")?.id,b=g==="blast"||g==="blastLeft";if(g&&!b)return;if(f.pointerType==="mouse"){if(f.button===2){u.zoom=!0;return}!b&&!document.pointerLockElement&&m("world").requestPointerLock?.()?.catch?.(()=>{})}let E=u.rightStick?f.clientX>innerWidth*.6:f.clientX<innerWidth*.4;if(f.pointerType!=="mouse"&&!g&&E&&s===null){s=f.pointerId;let w=m("pad").getBoundingClientRect();l=f.clientX,c=f.clientY,f.target.closest("#pad")&&(l=w.left+w.width/2,c=w.top+w.height/2,A(f));return}(b||f.pointerType==="mouse")&&(o.add(f.pointerId),S()),a.set(f.pointerId,{x:f.clientX,y:f.clientY,threshold:b?5:0})});function A(f){let g=f.clientX-l,b=f.clientY-c,E=Math.max(m("pad").clientWidth*.32,Math.hypot(g,b),1);h=g/E,d=-b/E,m("pad").firstElementChild.style.transform="translate("+h*72+"%,"+-d*72+"%)"}addEventListener("pointermove",f=>{if(n())if(f.pointerId===s)A(f);else if(document.pointerLockElement)y(f.movementX,f.movementY);else{let g=a.get(f.pointerId);if(!g||Math.hypot(f.clientX-g.x,f.clientY-g.y)<g.threshold)return;y(f.clientX-g.x,f.clientY-g.y),g.x=f.clientX,g.y=f.clientY,g.threshold=0}});function T(f){f.pointerId===s&&(s=null,h=d=0,m("pad").firstElementChild.style.transform=""),a.delete(f.pointerId),o.delete(f.pointerId)&&(u.fire=o.size>0||r.has("KeyF")),f.button===2&&(u.zoom=!1)}addEventListener("pointerup",T),addEventListener("pointercancel",T),addEventListener("blur",v),document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&n()&&e()});function p(){u.low=!u.low,u.prone=!1}function _(){u.prone=!u.prone,u.low=!1}m("prone").onpointerdown=_;for(let[f,g]of[["leftPeek",-1],["rightPeek",1]])m(f).onpointerdown=()=>u.tilt=u.tilt===g?0:g;m("duck").onpointerdown=p,m("dash").onpointerdown=()=>u.dash=!u.dash,m("scope").onpointerdown=()=>u.zoom=!u.zoom;for(let f of["frag","plastic"])m(f).onclick=()=>{n()&&(u[f]=!0)};return m("order").onclick=()=>u.command=!0,m("ammo").onclick=()=>u.swap=!0,{state:u,clear:v,spend:M,read:x}}var la=new $;function pi(n,e,t,i,r,s){let o=2*Math.PI*r/4,a=Math.max(s-2*r,0),l=Math.PI/4;la.copy(e),la[i]=0,la.normalize();let c=.5*o/(o+a),h=1-la.angleTo(n)/l;return Math.sign(la[t])===1?h*c:a/(o+a)+c+c*(1-h)}var ca=class n extends hi{constructor(e=1,t=1,i=1,r=2,s=.1){let o=r*2+1;if(s=Math.min(e/2,t/2,i/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:r,radius:s},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new $,c=new $,h=new $(e,t,i).divideScalar(2).subScalar(s),d=this.attributes.position.array,u=this.attributes.normal.array,m=this.attributes.uv.array,v=d.length/6,M=new $,x=.5/o;for(let y=0,S=0;y<d.length;y+=3,S+=2)switch(l.fromArray(d,y),c.copy(l),c.x-=Math.sign(c.x)*x,c.y-=Math.sign(c.y)*x,c.z-=Math.sign(c.z)*x,c.normalize(),d[y+0]=h.x*Math.sign(l.x)+c.x*s,d[y+1]=h.y*Math.sign(l.y)+c.y*s,d[y+2]=h.z*Math.sign(l.z)+c.z*s,u[y+0]=c.x,u[y+1]=c.y,u[y+2]=c.z,Math.floor(y/v)){case 0:M.set(1,0,0),m[S+0]=pi(M,c,"z","y",s,i),m[S+1]=1-pi(M,c,"y","z",s,t);break;case 1:M.set(-1,0,0),m[S+0]=1-pi(M,c,"z","y",s,i),m[S+1]=1-pi(M,c,"y","z",s,t);break;case 2:M.set(0,1,0),m[S+0]=1-pi(M,c,"x","z",s,e),m[S+1]=pi(M,c,"z","x",s,i);break;case 3:M.set(0,-1,0),m[S+0]=1-pi(M,c,"x","z",s,e),m[S+1]=1-pi(M,c,"z","x",s,i);break;case 4:M.set(0,0,1),m[S+0]=1-pi(M,c,"x","y",s,e),m[S+1]=1-pi(M,c,"y","x",s,t);break;case 5:M.set(0,0,-1),m[S+0]=pi(M,c,"x","y",s,e),m[S+1]=1-pi(M,c,"y","x",s,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};function om(n,e){let t=o=>{let a=n.load(o+".webp");return a.wrapS=a.wrapT=wr,a.anisotropy=2,a},i=t("stone"),r=t("metal");function s(o,a="station"){o.customProgramCacheKey=()=>"alpine16-"+a,o.onBeforeCompile=l=>{l.uniforms.powderTex={value:e},l.uniforms.rockTex={value:i},l.uniforms.paintTex={value:r},l.vertexShader=`varying vec3 slopeP; varying vec3 slopeN;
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
    #endif`))}}return{metal:r,coat:s,dispose(){e.dispose(),r.dispose(),i.dispose()}}}function am(n,e,t){n.customProgramCacheKey=()=>"whiteout-hardware16",n.onBeforeCompile=i=>{i.uniforms.weather={value:e},i.uniforms.snowWrap=t,i.vertexShader=`varying vec3 vLocal; varying vec3 vPartN;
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
   #include <opaque_fragment>`)}}function lm(n,e,t){let i=[],r=[],s=[];for(let c=0;c<4;c++){let h=c*Math.PI/2,d=Math.cos(h),u=Math.sin(h),m=c%2?200:88,v=c%2?88:200,M=2*(m+89),x=Math.ceil(M/2.55),y=i.length/3,S=e*137+c*57;for(let A=0;A<=x;A++){let T=(A/x-.5)*M;for(let p=0;p<=12;p++){let _=p/12,f=T+S+3*_,g=Math.sin(1.81*f+_*17)+1.85*Math.sin(.68*f+_*7)+3.9*Math.cos(.29*f+_*5),b=52+17*Math.sin(.034*f+5)+13*Math.cos(.086*f)+7*Math.sin(.18*f),E=Math.sin(.08*f)*3.5+1.7*Math.sin(.29*f),w=v+7+_*53+E+_*(3*Math.cos(f*.1)+1.18*Math.sin(f*.27)),L=-6+Math.min(1,(M*.5-Math.abs(T))/33)*(Math.pow(_,1.27)*(b+7)+g*(.14+.76*_)+3.8*Math.sin(_*9+f*.11)*_);i.push(T*d+w*u,L,w*d-T*u),s.push(.33,.36,.405);let C=y+A*13+p;A&&p&&r.push(C-14,C-13,C,C-14,C,C-1)}}}let o=new Vt;o.setAttribute("position",new xt(i,3)),o.setAttribute("color",new xt(s,3)),o.setIndex(r),o.computeVertexNormals();let a=new ti({vertexColors:!0,side:on});t(a,"horizon");let l=new Nt(o,a);l.receiveShadow=!0,n.add(l)}function cm(n,e,t,i){let r=[],s=[],o=[],a=[],l=113,c=()=>(l=Math.imul(1664525,l)+1013904223>>>0)/4294967296;function h(u,m,v,M,x=!1){let y=c()*3.14159,S=M*(.195+.055*c()),A=m-.18,T=c()>.47?.5:0,p=(.77+c()*.21)*(t===1?.69:.98),_=x?2:3;for(let f=0;f<_;f++){let g=y+f*Math.PI/_,b=S*Math.cos(g),E=S*Math.sin(g),w=r.length/3;r.push(u-b,A,v-E,u+b,A,v+E,u+b,A+M,v+E,u-b,A+M,v-E);let R=T+.004,L=T+.496;s.push(R,0,L,0,L,1,R,1);for(let C of[.56,.56,1.23,1.23])o.push(.87*C*p,.96*C*p,1.1*C*p);a.push(w,w+1,w+2,w,w+2,w+3)}}function d(){let u=new Vt;u.setAttribute("position",new xt(r,3)),u.setAttribute("uv",new xt(s,2)),u.setAttribute("color",new xt(o,3)),u.setIndex(a);let m=e.load("fir.webp",()=>{v.visible=!0,i()});m.colorSpace=rn;let v=new Nt(u,new qt({map:m,alphaTest:.4,side:on,vertexColors:!0,alphaToCoverage:!0}));v.castShadow=!0,v.visible=!!m.image,n.add(v)}return{pine:h,finish:d}}function hm(n,e,t){let{box:i,bar:r,cyl:s,edge:o,group:a,batch:l,coat:c,light:h}=t,d=1280129,u=8650723,m=16754743,v=14740982,M=4543333,x=1517109,y=e.huts.map(p=>{let{x:_,z:f,w:g,d:b}=p,E=a(n,_,0,f),w=a(E),R=a(E),L=a(E),C=[10006201,6521235,7753789][e.map];for(let D of p.parts){let N=D.k==="partition"?M:D.k==="roof"?x:C;i(w,N,D.x-_,(D.base+D.h)/2,D.z-f,2*D.w,D.h-D.base,2*D.d)}i(w,v,0,4.61,0,g*2+.53,.15,b*2+.54),i(w,3689306,0,.018,0,2*g-.6,.04,2*b-.6);for(let D=-Math.floor(g)+1;D<g-.6;D++)i(w,2701126,D,.042,0,.035,.012,2*b-.86);for(let D of[-1,1]){let N=a(w,0,0,D*(b-.22));D<0&&(N.rotation.y=Math.PI),i(N,d,0,3.53,0,g*2+.02,.91,.48),i(N,x,0,4.07,0,2*g+.16,.19,.64),i(N,x,0,3.59,.28,2.06,.91,.11);for(let G of[-1,1]){r(N,v,[G*.63,3.88,.36],[G*.34,3.29,.36],.129,.04),r(N,v,[G*.34,3.29,.36],[0,3.78,.36],.129,.04),i(N,x,G*2.14,1.51,0,.28,3.02,.66),i(N,u,G*2.145,1.66,0,.08,1.9,.68),i(N,x,G*(g-.25),2,0,.48,4,.65),i(N,x,G*(g+2)/2,1,0,g-2,.13,.69),i(N,v,G*(g+2)/2,1.085,.22,g-2.31,.052,.24),i(N,M,G*(g+2)/2,2.5,0,g-2,.17,.62);for(let H=0;H<4;H++)i(N,M,G*(g+2)/2,2.68+H*.09,.24,g-2.85,.038,.045);i(N,h,G*(g-.79),3.55,.26,.52,.18,.1),i(N,d,G*(g+2)/2,.35,0,g-2,.48,.48)}i(N,h,0,3.056,0,3.48,.075,.61),i(w,d,(g-.22)*D,3.53,0,.49,.91,2*b),i(w,x,(g-.22)*D,1,0,.63,.14,4.48),i(w,d,(g-.22)*D,.35,0,.48,.48,2*b),i(w,x,(g-.22)*D,2.48,0,.63,.14,4.48);for(let G of[-1,1])i(w,x,(g-.22)*D,1.75,2.08*G,.56,1.52,.18),i(w,M,D*(g-.54),2.03,G*(b-.58),.44,4,.44);i(w,x,0,3.99,D*2.5,2*g-.4,.29,.22);for(let G of[-1,1])i(w,M,G*2.33,3.82,D*2.5,2.7,.16,.48),i(w,h,G*2.33,3.73,D*2.5,2.4,.04,.32);i(w,m,D*1.64,.05,0,.096,.016,2*b-.62);let U=-p.j*2.25;i(w,x,U,2.07,D*1.72-1.3*p.j,.99,1.07,.105),i(w,2545552,U,2.07,D*1.78-1.3*p.j,.89,.97,.09),i(w,v,U,2.07,D*1.84-1.3*p.j,.66,.21,.048),i(w,v,U,2.07,D*1.84-1.3*p.j,.21,.66,.048);for(let G=0;G<7;G++){let H=(G-3)*g*.28;r(R,2497814,[H,4.5,b*D],[H+.51,2.61+.41*Math.sin(G),D*(b+.27)],.09,.09),i(R,3024932,H,4.69,D*(b-.54),1.36,.15,1.45,.07,G*.2,.17)}}for(let D=0;D<12;D++)i(w,2174778,-2.25*p.j,.21+D*.19,-1.3*p.j,.398,.067,3.32);i(w,u,-2.25*p.j,2.37,-1.3*p.j,.403,.16,3.31),i(w,u,-2.25*p.j,2.37,-1.3*p.j,.405,.47,.16);for(let D=0;D<52;D++){let N=D*2.39996,U=(g-.57)*Math.cos(N),G=(b-.56)*Math.sin(N),H=D%2?Math.sign(U)*(g-.35):U,se=D%2?G:Math.sign(G)*(b-.35);i(L,[M,x,7829365,C][D%4],H,.018,se,.5+D%6*.18,.08+D%4*.044,.46,N*.053,N,.075)}for(let D=0;D<7;D++)i(L,4275515,Math.cos(D*4)*g*.52,.012,Math.sin(D*3)*b*.68,g*.8,.035,1.33,0,D);return c(l(w).material),l(R).castShadow=!1,l(L).castShadow=!1,{shell:w,damage:R,ruin:L,was:!!p.hp,fall:0}}),S=[...e.huts,...e.halls].map(p=>{let _=p.levels?p.levels*4:4.65,f=[0,1,2].map(b=>{let E=a(n,p.x,0,p.z);for(let w of[-1,1])for(let R of[0,1]){let L=a(E);L.rotation.y=R?w*Math.PI/2:w===1?0:Math.PI;let C=R?p.d:p.w,D=(R?p.w:p.d)+(p.levels?.14:.155),N=_-.12-(p.levels&&b?4*(b%p.levels):0),U=(b===1?-1:1)*(b===2?.67:.38)*C;for(let G=0;G<6;G++){let H=U+(G%2?.28:-.43),se=N-G*.23;r(L,2104349,[U,se,D],[H,se-.23,D],.066,.055),G===2&&r(L,2563356,[U,se,D],[U+.48,se-.28,D],.042,.048),U=H}for(let G=0;G<4;G++)r(L,3158837,[U+G*.18,_+.057,D-.1-G*.92],[U+(G+1)*.18,_+.057,D-1.02-G*.92],.09,.066)}return l(E).castShadow=!1,E});if(!p.levels)return{h:p,split:f};let g=a(n,p.x,0,p.z);for(let b=0;b<50;b++)i(g,b%2?M:x,5.4*Math.sin(b*3.9),.07,5.35*Math.cos(b*1.32),.73+b%5*.2,.21,.81,.08,b,.13);return l(g).castShadow=!1,{h:p,split:f,rubble:g,was:!0,fall:0}}),A=e.loot.map(p=>{let _=p.k===7,f=p.k===10?6732543:_?m:3202259,g=a(n,p.x,p.y,p.z),b=a(g),E=a(g,0,.86,0);o(b,x,0,.26,0,1.93,.45,.82),i(b,f,0,.39,0,1.94,.11,.83),i(b,M,0,.51,0,1.95,.08,.87);for(let w of[-1,1])i(b,x,w*.71,.29,0,.137,.53,.91),i(b,h,w*.71,.33,.46,.077,.082,.048),i(b,f,0,.56,w*.33,1.14,.03,.05);if(p.k===10){for(let w=-2;w<=2;w++)s(E,w===-2?f:M,.17*w,.08,0,Math.abs(w)===2?.18:.113,.19,Math.abs(w)===2?.18:.113,0,0,Math.PI/2);for(let w of[-1,1])s(E,f,w*.445,.08,0,.143,.032,.143,0,0,Math.PI/2);s(E,m,0,.21,0,.08,.12,.08)}else if(o(E,_?5002588:x,-.14,0,0,.79,.197,.19),i(E,f,-.17,.042,0,.72,.064,.205),s(E,M,.59,.021,0,_?.08:.037,.89,_?.08:.037,0,0,Math.PI/2),s(E,x,1.024,.02,0,_?.108:.05,.19,_?.108:.05,0,0,Math.PI/2),_){for(let w of[-1,1])r(E,M,[0,-.1,.08*w],[-.95,-.21,.09*w],.076);i(E,m,-.38,-.127,0,.3,.21,.27)}else i(E,M,-.72,0,0,.46,.132,.115,0,0,.14),i(E,x,-.05,-.16,0,.123,.22,.124),s(E,M,-.23,.15,0,.065,.49,.065,0,0,Math.PI/2);return l(b).castShadow=!1,l(E).castShadow=!1,{crate:g,item:E}}),T=e.players.map(()=>{let p=a(n),_=a(p,0,1.38,-.54);for(let f=0;f<3;f++){let g=2*Math.PI*f/3;r(p,M,[0,1.32,-.54],[.69*Math.sin(g),.04,-.54-.69*Math.cos(g)],.095)}p.remove(_),l(p).castShadow=!1,p.add(_),o(_,M,0,0,0,.32,.38,.97),o(_,m,.216,0,.06,.21,.27,.49),s(_,x,0,.07,-1,.105,1.54,.105,Math.PI/2);for(let f=0;f<6;f++)s(_,f===5?m:M,0,.07,-.61-f*.194,.119,.076,.119,Math.PI/2);return l(_).castShadow=!1,{base:p,gun:_}});return(p,_,f,g,b,E)=>{for(let w of S){let{h:R}=w,L=R.hp>0;w.split.forEach((C,D)=>C.visible=L&&R.hp/R.maxHP<[1,.72,.42][D]),w.rubble&&(w.was!==L&&(w.was=L,w.fall=L?0:.85,b.shadowMap.needsUpdate=!0),w.fall=Math.max(0,w.fall-g),R.shell.visible=L||w.fall>0,w.rubble.visible=!L,R.shell.scale.y=L?1:Math.max(.001,1-(1-w.fall/.85)**2),R.shell.rotation.z=L?0:.05*Math.sin(w.fall*6),w.fall>0&&(b.shadowMap.needsUpdate=!0,E(R.x,1,R.z,7,10,0)))}y.forEach((w,R)=>{let L=p.huts[R],C=L.hp>0;if(C!==w.was&&(w.fall=C?0:.66,w.was=C,b.shadowMap.needsUpdate=!0,w.shell.children[0].castShadow=C),w.fall=Math.max(0,w.fall-g),w.shell.visible=C||w.fall>0,w.damage.visible=C&&L.hp<=100,w.ruin.visible=!C,C&&(w.shell.rotation.z=0),w.shell.scale.y=C?1:Math.max(.002,1-Math.pow(1-w.fall/.66,2)),w.fall>0){w.shell.rotation.z=.055*Math.sin(w.fall*6);for(let D=-1;D<=1;D+=2)E(L.x+D*L.w,1,L.z+Math.sin(w.fall*14)*L.d,5,7,0)}}),A.forEach(({crate:w,item:R},L)=>{w.visible=p.loot[L].at<=p.time&&(p.loot[L].k!==10||!!p.halls[p.loot[L].hall].hp),R.position.y=.91+.055*Math.sin(2.32*p.time+L),R.rotation.y=.25*Math.cos(p.time+L)}),T.forEach(({base:w,gun:R},L)=>{let C=p.players[L];w.visible=!!C.mounted&&(f||L!==_)&&!C.dead,w.visible&&(w.position.set(C.x,C.y,C.z),w.rotation.y=-C.yaw,R.rotation.x=C.pitch,R.position.z=-.54+C.shot*.64)})}}function Sc(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},o={},a=n[0].morphTargetsRelative,l=new Vt;l.morphTargetsRelative=a;let c=0;for(let h=0;h<n.length;++h){let d=n[h],u=0,m=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let v in d.attributes){if(!i.has(v))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+v+'" attribute exists among all geometries, or in none of them.'),null;s[v]===void 0&&(s[v]=[]),s[v].push(d.attributes[v]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let v in d.morphAttributes){if(!r.has(v))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[v].length!==n[0].morphAttributes[v].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+v+'" morph attribute.'),null;o[v]===void 0&&(o[v]=[]),o[v].push(d.morphAttributes[v]),m++}if(m!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let v;if(t)v=d.index.count;else if(d.attributes.position!==void 0)v=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,v,h),c+=v}}if(t){let h=0,d=[];for(let u=0;u<n.length;++u){let m=n[u].index;for(let v=0;v<m.count;++v)d.push(m.getX(v)+h);h+=n[u].attributes.position.count}l.setIndex(d)}for(let h in s){let d=um(s[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in o){let d=o[h][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<d;++u){let m=[];for(let M=0;M<o[h].length;++M)m.push(o[h][M][u]);let v=um(m);if(!v)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(v)}}}return l}function um(n){let e,t,i,r=-1,s=0;for(let c=0;c<n.length;++c){let h=n[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=h.gpuType),r!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*t}let o=new e(s),a=new sn(o,t,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let d=l/t;for(let u=0,m=h.count;u<m;u++)for(let v=0;v<t;v++){let M=h.getComponent(u,v);a.setComponent(u+d,v,M)}}else o.set(h.array,l);l+=h.count*t}return r!==void 0&&(a.gpuType=r),a}function _u(n,e=1e-4){e=Math.max(e,Number.EPSILON);let t={},i=n.getIndex(),r=n.getAttribute("position"),s=i?i.count:r.count,o=0,a=Object.keys(n.attributes),l=[],c=new Map,h=[],d=["getX","getY","getZ","getW"],u=e*.5,m=Math.log10(1/e),v=Math.pow(10,m),M=u*v;for(let y=0;y<s;y++){let S=i?i.getX(y):y,A="";for(let T=0,p=a.length;T<p;T++){let _=a[T],f=n.getAttribute(_),g=f.itemSize;for(let b=0;b<g;b++)A+=`${Math.trunc(f[d[b]](S)*v+M)},`}A in t?h.push(t[A]):(l.push(S),t[A]=o,h.push(o),o++)}let x=n.clone();for(let y in n.attributes)x.setAttribute(y,fm(n.attributes[y],l,c));for(let y in n.morphAttributes)x.morphAttributes[y]=n.morphAttributes[y].map(S=>fm(S,l,c));return x.setIndex(h),x}function fm(n,e,t=new Map){let i=n.isInterleavedBufferAttribute,r=i?n.data:n,s=i?r.stride:n.itemSize,o=i?t.get(r):void 0;if(o===void 0){let l=new r.array.constructor(e.length*s);for(let c=0;c<e.length;c++)for(let h=0;h<s;h++)l[c*s+h]=r.array[e[c]*s+h];o=i?new r.constructor(l,s,r.meshPerAttribute):new n.constructor(l,n.itemSize,n.normalized,n.meshPerAttribute),o.setUsage(r.usage),i&&t.set(r,o)}let a=i?new n.constructor(o,n.itemSize,n.offset,n.normalized):o;return a.name=n.name,i||(a.gpuType=n.gpuType),a}function dm(n,e){let t=document.createElement("canvas");t.width=1024,t.height=512;let i=t.getContext("2d"),r=[],s=[],o=(c,h,d,u,m,v="#e3e9df")=>{i.fillStyle=v,i.font="900 "+u+"px Arial, sans-serif",i.fillText(c,h,d,m)},a=(c,...h)=>{i.fillStyle=c,i.fillRect(...h)};for(let c=0;c<2;c++){let h=c*160;a("#232f38",0,h,1024,160),a("#ec8534",810,h+6,207,148),o(["KESTREL","DRIFT","GHOST"][e],45,h+127,133,713),o("0"+(c+1),840,h+128,138,152,"#1a2930"),a("#839098",9,h+9,8,142),a("#d9e4e6",40,h+12,727,4)}a("#e3e4d8",0,327,426,178),o("N L X U   7 5 8 6 3 1",16,377,40,391,"#14232c");for(let c=19;c<410;c+=7)a("#282e32",c,393,2+Math.sin(c*.6)*1.9,66);o("MAX GROSS   32 500 KG",19,493,27,379,"#14232c"),o("NORTHLINE",452,433,103,556),o("A R C T I C    F R E I G H T",468,488,38,517);for(let c=0;c<1e4;c++)a(c%3?"#0f1f2740":"#cbc09c55",c*337.178%1024,c*1.173%512,1+c%6,1);function l(c,h,d,u,m,v,M,x,y,S){let A=new Vn(m,v),T=A.attributes.uv;for(let p=0;p<T.count;p++)T.setXY(p,(M+T.getX(p)*y)/1024,1-(x+S*(1-T.getY(p)))/512);A.rotateY(u),A.translate(c,h,d),r.push(A)}return{beacon(c,h,d){s.push(c,h,d)},gate(c,h,d,u){l(c,h,d,u>0?0:Math.PI,8.13,1.26,3,u>0?4:164,1018,152)},cargo(c,h,d,u,m,v){for(let M of[-1,1]){let x=(y,S,A,T,...p)=>{let _=v+(M<0?Math.PI:0),f=Math.sin(_),g=Math.cos(_);l(c+g*y+f*(u+.13),S,h-f*y+g*(u+.13),_,A,T,...p)};x(-d*.61,m-.65,Math.min(1.04,d*.42),.43,4,332,416,169),d>2.6&&x(d*.21,1.34,Math.min(d,3.6),.99,449,334,572,167)}},finish(){let c=new Er(t);c.colorSpace=rn,c.anisotropy=4;let h=new Nt(Sc(r),new ti({map:c,alphaTest:.43}));h.receiveShadow=!0,n.add(h);let d=new Vt;d.setAttribute("position",new xt(s,3));let u=new Bi(d,new mn({transparent:!0,blending:ar,depthWrite:!1,vertexShader:`varying float gain;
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
     }`}));n.add(u)}}}function pm(n){for(let[e,t]of[-77,-47,-9,0,9,47,77].entries())for(let i=-475;i<476;i++){let r=i*.42,s=e===3?1.1:2.35,o=l=>t+s*Math.sin(l*.077+e*4)+.67*Math.sin(l*.17),a=.68+.26*Math.cos(r*.34+e)+.15*Math.sin(i*45);n.save(),n.translate(o(r),r),n.rotate(-Math.atan(o(r+.5)-o(r-.5)));for(let l of[-1,1])n.save(),n.translate(.96*l,0),n.fillStyle="rgba(72,108,144,"+.15*a+")",n.fillRect(-.36,-.22,.72,.46),n.fillStyle="rgba(54,79,115,"+.34*a+")",n.rotate(l*.35),n.fillRect(-.23,-.095,.46,.19),n.restore();n.restore()}}var t_=`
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
}`,n_=`varying vec2 st;
void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,un=Math.random,mi=$;function mm(n,e){let t=new Vn,i=new Zr(Uint8Array.from({length:4096},()=>un()*256),64,64,Qs);i.wrapS=i.wrapT=Sr,i.magFilter=i.minFilter=Tn,i.needsUpdate=!0;let r=p=>(n.add(p),p.visible=!1,p),s=[],o=[],a=[],l=[],c=new Ho(16744489,0,24,1.65);n.add(c);let h=0,d=new en,u=new mi(0,0,1),m=new rt,v=r(new sr(new hi,new qt,380)),M=r(new sr(t,new mn({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-1,vertexShader:"varying vec2 st;void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 st;
   void main(){
    vec2 p=st*2.-1.;float v=atan(p.y,p.x);
    float d=length(p)+.055*sin(v*17.)+.087*cos(7.*v);
    float edge=smoothstep(.37,.53,d);
    gl_FragColor=vec4(mix(vec3(.014,.019,.028),vec3(.56,.63,.7),edge),1.-smoothstep(.4,.93,d));
    #include <colorspace_fragment>
   }`}),80));v.frustumCulled=M.frustumCulled=!1;function x(p,_,f,g,b){let E=s.find(R=>!R.visible);if(!E&&s.length<76&&(E=r(new Nt(t,new mn({uniforms:{phase:{value:0},field:{value:i},seed:{value:0},heat:{value:0}},vertexShader:n_,fragmentShader:t_,transparent:!0,depthWrite:!1}))),s.push(E)),!E)return;let w=E.material.uniforms;w.heat.value=b,w.seed.value=un()*47,E.position.copy(p),Object.assign(E,{visible:!0,velocity:_,size:f,life:g,age:0,spin:un()*6})}function y(p,_,f,g,b,E,w){for(let R=0;R<f;R++){let L=new mi(un()-.5,un()-.4,un()-.5).normalize();L.dot(_)<0&&L.reflect(_),L.addScaledVector(_,.18).multiplyScalar(b*(.34+un()*.69)),a.length===v.instanceMatrix.count&&a.shift(),a.push({p:p.clone(),v:L,life:(.22+un()*.42)*(b>12?1.75:1),color:g[R%g.length],size:E*(.45+un()),hot:w})}}function S(p,_){if(p.k==="collapse")for(let L of l){let C=L.matrix.elements;Math.abs(C[12]-p.x)<7.5&&Math.abs(C[14]-p.z)<6.5&&C[13]<(p.house?13:5)&&(L.life=0)}if(p.k==="fire"||p.k==="arrival")for(let[L,C,D,N,U]of p.impacts||[]){if(p.i!==_&&["suit","vehicle"].includes(N))continue;let G=new mi;U&&G.setComponent(Math.abs(U)-1,Math.sign(U));let H=N==="snow"||N==="ice",se=N==="pine"||N==="lodge",ce=["freight","door","rail","vehicle","crane","case"].includes(N),Ie=new mi(L,C,D).addScaledVector(G,N==="freight"?.104:N==="snow"?.052:.03),ke=p.gun===7?2.2:p.gun===1?1.55:p.gun===3?.74:1;U&&!["pine","door"].includes(N)&&(l.length===80&&l.shift(),d.position.copy(Ie),d.quaternion.setFromUnitVectors(u,G),d.rotateZ(un()*6),d.scale.setScalar(ke*(H?.29:.21)),d.updateMatrix(),l.push({matrix:d.matrix.clone(),life:H?6:24}));let le=H?[14874879,8826325,16777215]:se?[8934960,13804398,4731430]:ce?[16757049,16740387,16775365]:N==="suit"?[16304539,5596538,13625851]:[11188167,5854552,15002354];y(Ie,G,p.gun===3?5:ce?17:11,le,ce?10:5,ce?.022*ke:.044*ke,ce),x(Ie,G.clone().multiplyScalar(.56).add(new mi(.23,.61,0)),ke*(H?1.3:.8),H?.61:.37,H?-1:0)}if(!["blast","burst","pulse"].includes(p.k))return;let f=p.k==="blast",g=p.k==="pulse"&&p.type!==4,b=f?1.48:g?.53:.91,E=new mi(p.x,p.y+.52,p.z);for(let L=0;L<(g?5:11);L++){let C=L*2.4,D=un()*1.55*b,N=new mi(Math.cos(C)*D,un()*1.7*b,Math.sin(C)*D);x(E.clone().addScaledVector(N,.52),N.add(new mi(.45,1.47,0)),b*(3+un()*4),g?.89:1.25+un()*1.1,g?-1:1)}let w=new mi;y(E,w,95,g?[13236991,5229300]:[16774565,16752676,16731919],20*b,.043,!0),y(E,w,34,[3490646,1778740,10001824],14*b,.13,!1);let R=o.find(L=>!L.visible);!R&&o.length<6&&(R=r(new Nt(new Kr(.94,1,64),new qt({transparent:!0,side:on,depthWrite:!1,blending:ar}))),o.push(R)),R&&(R.position.copy(E),R.rotation.x=-Math.PI/2,R.material.color.set(g?8977151:16763783),R.age=0,R.visible=!0,R.radius=b*8),c.position.copy(E),c.color.set(g?9038591:16746795),c.intensity=b*120,h=Math.max(h,.047*b*Math.max(0,1-e.position.distanceTo(E)/28))}let A=-1;function T(p,_){if(_.time-A>.14){A=_.time;for(let g of _.fires)if(_.time>=g.start){let b=Ur(g.line);for(let E=0;E<=b;E+=3.4){let w=oa(g.line,E),R=w.x+(un()-.5)*3,L=w.z+(un()-.5)*3,C=it(R,L,_.map);for(let N of _.ceilings)Math.abs(R-N.x)<N.w&&Math.abs(L-N.z)<N.d&&(C=Math.max(C,N.h));let D=new mi(R,C+.6,L);x(D,new mi(.5,4+un()*2,.18),5+un()*2,.79,1),y(D,new mi(0,1,0),2,[16759361,16730640],6,.034,!0)}}}c.intensity*=Math.exp(-p*9),e.rotateX((un()-.5)*h),e.rotateZ((un()-.5)*h),h*=Math.exp(-p*7);for(let g of s)if(g.visible){let b=(g.age+=p)/g.life;if(b>=1){g.visible=!1;continue}g.material.uniforms.phase.value=b,g.position.addScaledVector(g.velocity,p),g.scale.setScalar(g.size*(.2+.53*(1-Math.exp(-b*10))+.44*b)),g.quaternion.copy(e.quaternion),g.rotateZ(g.spin+b*.55)}for(let g of o)if(g.visible){let b=(g.age+=p)/.49;g.scale.setScalar(g.radius*Math.sqrt(b)),g.visible=b<1,g.material.opacity=.69*(1-b)}let f=0;for(let g=a.length-1;g>=0;g--){let b=a[g];if((b.life-=p)<=0){a.splice(g,1);continue}b.v.y-=p*13,b.p.addScaledVector(b.v,p),b.v.multiplyScalar(Math.exp(-p*1.8));let E=b.size*Math.min(1,b.life*7);d.position.copy(b.p),d.quaternion.setFromUnitVectors(u,b.v.clone().normalize()),d.scale.set(E,E,b.hot?E*(1+b.v.length()*.72):E*1.55),d.updateMatrix(),v.setMatrixAt(f,d.matrix),v.setColorAt(f++,m.set(b.color))}v.visible=!!f,v.count=f,f&&(v.instanceMatrix.needsUpdate=v.instanceColor.needsUpdate=!0),f=0;for(let g=l.length-1;g>=0;g--)(l[g].life-=p)<=0?l.splice(g,1):M.setMatrixAt(f++,l[g].matrix);M.count=f,M.visible=!!f,M.instanceMatrix.needsUpdate=!0}return{event:S,draw:T,dispose(){i.dispose(),v.dispose(),M.dispose()}}}function gm(n){let e=Array.from({length:6},Vp),t=new en,i=new rt,r=new rt(15017499),s=new rt(16768323),o=new sr(new Vn(.246,.49).rotateX(-Math.PI/2),new mn({depthWrite:!1,transparent:!0,vertexShader:`varying vec2 coords;varying vec3 tint;
   void main(){coords=uv;tint=instanceColor;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 coords;varying vec3 tint;
   void main(){
    vec2 p=coords*2.-1.;
    float sole=length(vec2(p.x,(p.y-.35)*1.56));
    float heel=length(vec2(p.x*1.29,(p.y+.63)*2.85));
    float edge=min(sole,heel);
    float tread=step(.23,fract((p.y-.23*abs(p.x))*4.));
    gl_FragColor=vec4(tint*(.52+.48*tread),(1.-smoothstep(.82,1.,edge))*tint.r);
    #include <colorspace_fragment>
   }`}),384);return o.frustumCulled=!1,o.visible=!1,n.add(o),{dispose(){o.dispose()},draw(a,l,c){let h=0;for(let d of a.players)if(d.i%2!==l.i%2)for(let u of e[d.i](a.time,l,d)){let m=(S,A)=>u.roof?u.y:it(S,A,a.map),v=m(u.x,u.z),M=(m(u.x+.2,u.z)-m(u.x-.2,u.z))/.4,x=(m(u.x,u.z+.2)-m(u.x,u.z-.2))/.4;t.position.set(u.x,v+.068,u.z),t.quaternion.setFromUnitVectors(new $(0,1,0),new $(-M,1,-x).normalize()),t.rotateY(-u.yaw),t.updateMatrix();let y=Math.max(0,1-(a.time-u.at)/10);o.setMatrixAt(h,t.matrix),o.setColorAt(h++,i.copy(r).lerp(s,y*y).multiplyScalar(Math.min(1,y*3)))}o.visible=h>0,o.count=h,h&&(o.instanceMatrix.needsUpdate=o.instanceColor.needsUpdate=!0)}}}var as=new Map,wc=new Map;function je(n,e=0,t=0,i=0){let r=new tr;return n.add(r),r.position.set(e,t,i),r}function dn(n,e,t,i,r,s,o,a,l,c=0,h=0,d=0){wc.has(e)||wc.set(e,e==="edge"?new ca(1,1,1,1,.095):e==="box"?new hi:e==="orb"?new Hs(1,16,12):e==="puff"?new Cr(1,0):e==="ring"?new Ws(.54,.105,9,32):e==="cyl"?new Jr(1,1,1,16):new zo(1,1,e==="peak"?5:12)),as.has(t)||as.set(t,t===tt?new qt({color:t}):new ti({color:t}));let u=new Nt(wc.get(e),as.get(t));return n.add(u),u.position.set(i,r,s),u.scale.set(o,a,l),u.rotation.set(c,h,d),u}var pe=(n,...e)=>dn(n,"edge",...e),q=(n,...e)=>dn(n,"box",...e),Tt=(n,...e)=>dn(n,"orb",...e),Je=(n,...e)=>dn(n,"cyl",...e),ha=(n,...e)=>dn(n,"cone",...e),Ac=(n,...e)=>dn(n,"ring",...e);function Ut(n){let e=[],t=n.matrixWorld.clone();n.updateWorldMatrix(!0,!0),t.copy(n.matrixWorld).invert(),n.traverse(r=>{if(!r.isMesh)return;let s=r.geometry.index?r.geometry.toNonIndexed():r.geometry.clone();s.applyMatrix4(t.clone().multiply(r.matrixWorld)),s.deleteAttribute("uv");let o=new Float32Array(s.attributes.position.count*3),a=r.material.color.clone();r.material.isMeshBasicMaterial&&a.multiplyScalar(2.9);for(let l=0;l<o.length;l+=3)a.toArray(o,l);s.setAttribute("color",new sn(o,3)),e.push(s)}),n.clear();let i=new Nt(Sc(e),new ti({vertexColors:!0}));return i.castShadow=i.receiveShadow=!0,n.add(i),i}var tt=16760412,fn=14806522,Ce=5662069,It=1251872,ye=2371645,Lt=922910,ls=2246234,dt=15688994,Zt=12701146,Zn=11962450,Ee=Math.PI;function gt(n,e,t,i,r,s=r){let o=new $(...t),a=new $(...i).sub(o),l=q(n,e,...o.addScaledVector(a,.5).toArray(),r,a.length(),s);return l.quaternion.setFromUnitVectors(new $(0,1,0),a.normalize()),l}function i_(n,e,t){let i=je(n,e.x,0,e.z),r=[12013348,1535369,9662795][t],s=[8491675,5795460,8221032][t];for(let o of e.parts){let a=o.x-e.x,l=o.z-e.z,c=2*o.w,h=2*o.d,d={tread:Ce,roof:fn,deck:4542037,divider:ye,sill:s,post:ye,lintel:r}[o.k]||s;q(i,d,a,(o.h+o.base)/2,l,c,o.h-o.base,h),o.k==="tread"&&(q(i,ye,a,o.h+.008,l,c,.016,.294),q(i,tt,a,o.h+.022,l+Math.sign(a)*.112,c-.22,.031,.038)),o.k==="sill"&&q(i,ye,a,o.h-.04,l,c,.095,h+.14)}q(i,Ce,0,.012,0,11.4,.024,11.4);for(let o=0;o<e.levels;o++){let a=o*4;for(let l of[-1,1]){let c=je(i,0,a,l*5.8);c.rotation.y=l===1?0:Ee,q(c,ye,0,3.82,.26,12.28,.31,.36),q(c,fn,0,3.99,.27,12.37,.082,.4);for(let d of[-1,1]){q(c,ye,d*5.67,1.83,.16,.67,3.66,.49),q(c,Zt,d*5.67,2.06,.41,.16,1.68,.024);for(let u=0;u<3;u++)q(c,ye,d*4,.23+u*.25,.21,3.2,.031,.031)}if(!o)for(let d of[-1,1]){q(c,tt,0,3.23,d*.34,3.78,.105,.12);for(let u of[-1,1])q(c,r,2.14*u,1.5,d*.31,.2,3,.17)}let h=je(i,l*5.8,a,0);h.rotation.y=l*Ee/2,q(h,r,0,3.12,.22,11.5,.98,.05);for(let d=-5;d<=5;d++)q(h,Ce,d,1.98,.27,.073,3.96,.1);for(let d of[-1,1]){q(i,ye,0,a+3.68,d*3.75,3.5,.15,.44),q(i,tt,0,a+3.58,d*3.75,3.2,.045,.3),q(i,ye,0,a+.036,d*4.44,3.98,.03,1.27);for(let u=-2;u<=2;u++)q(i,Ce,u*.71,a+.053,d*4.44,.065,.014,1.26)}for(let d=0;d<=o;d++)for(let u of[-.25,.25])q(c,tt,(d-o/2)*.3,3.15,u,.15,.47,.045);for(let d=0;d<=o;d++)q(h,tt,(d-o/2)*.34,2,-.24,.16,1.16,.055)}if(o<e.levels-1){let l=o?-1:1;for(let c=0;c<3;c++)for(let h of[-1,1])gt(i,tt,[l*4.05+h*.55,a+.07,l*(4.7-.44*c)],[l*4.05,a+.07,l*(4.41-.44*c)],.09);q(i,r,l*2.6,a+4.89,0,.25,.21,6.04),gt(i,Zn,[l*5.41,a+1,l*3],[l*5.41,a+5,-l*3],.096);for(let c of[-1,1])q(i,tt,l*2.6,a+2.5,c*3.01,.13,4.8,.031)}}return Ut(i),i}function r_(n,e){for(let p of n.halls)p.shell=i_(e,p,n.map);let t=91,i=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,r=je(e),s=je(e),o=dm(e,n.map),a=new Bo,l=a.load("snow.webp");l.wrapS=l.wrapT=Sr,l.colorSpace=rn,l.anisotropy=4;let c=om(a,l),h=c.coat,d=cm(e,a,n.map,()=>{Tc.shadowMap.needsUpdate=!0});lm(e,n.map,h);let u=a.load("range.webp");u.wrapS=wr,u.repeat.set(2,1),u.colorSpace=rn;let m=new Nt(new Hs(505,96,64),new qt({side:An,map:u,color:[16775672,8492992,13952760][n.map],fog:!1})),v=m.geometry.attributes.uv;for(let p=0;p<v.count;p++){let _=v.getY(p)-.5;v.setY(p,.45+.55*Math.tanh(_*5.6))}m.rotation.y=.86,m.visible=!!u.image,e.add(m),m.userData.surfaces=c;let M=document.createElement("canvas");M.width=1024,M.height=2048;let x=M.getContext("2d");x.fillStyle="#fff",x.fillRect(0,0,1024,2048),x.translate(512,1024),x.scale(4,2048/448);for(let p=-88;p<88;p+=2)for(let _=-160;_<160;_+=2)On(p,_,n.map)<-.8&&(x.fillStyle="#98bfd3",x.fillRect(p,_,2.03,2.03));pm(x);for(let p of n.walls)if(!(p.hall!=null||p.base||p.hut!=null))for(let _=0;_<7;_++){let f=_*.35;x.fillStyle="rgba(22,47,76,.115)",x.fillRect(p.x-p.w-f,p.z-p.d-f,2*(p.w+f),2*(p.d+f))}for(let p of n.caves){let _=x.createLinearGradient(p.x-6,p.z,p.x+6,p.z);_.addColorStop(0,"#235c82"),_.addColorStop(.5,"#6bb4c9"),_.addColorStop(1,"#22618a"),x.fillStyle=_,x.fillRect(p.x-10,p.z-p.d,20,p.d*2);for(let f=-1;f<=1;f+=2)x.fillStyle="#94dbea",x.fillRect(p.x-4,p.z+f*(p.d+1),8,.46)}let y=new Vn(256,448,128,224),S=y.attributes.position;for(let p=0;p<S.count;p++)S.setZ(p,On(S.getX(p),-S.getY(p),n.map));y.computeVertexNormals();let A=new Nt(y,new ti({map:new Er(M),color:14740983}));A.receiveShadow=!0,A.rotation.x=-Ee/2,e.add(A),A.material.map.colorSpace=rn,A.material.map.anisotropy=4,h(A.material,"ground");for(let p of[1,-1]){let _=je(r,48*p,0,47*p);p<0&&(_.rotation.y=Ee),q(_,Ce,0,2.49,-5,10,5,10),q(_,Ce,0,2.32,9,10,.36,Math.hypot(18,5),Math.atan(5/18));for(let f=0;f<18;f++){q(_,ye,0,5.02-f*5/18,f,9.9,.058,.14,.27);for(let g of[-1,1])q(_,f%3?Zt:dt,g*4.3,5.05-f*5/18,f,.38,.03,.87,.27)}}for(let p=0;p<4;p++){let _=je(r);_.rotation.y=p*Ee/2;let f=p%2?200:n.span,g=p%2?n.span:200;for(let b=-f;b<f;b+=8){let E=p%2?On(g,-b,n.map):0;q(_,Ce,b,E+1,g+.5,.23,3.3,.23),q(_,dt,b,E+2.3,g+.5,.29,.4,.29);for(let w of[.5,1.7])gt(_,Ce,[b,E+w,g+.5],[b+8,w+(p%2?On(g,-b-8,n.map):0),g+.5],.09);for(let w=0;w<(n.map===2?5:3);w++){let R=b+i()*8,L=g+2+i()*9,C=Math.cos(_.rotation.y),D=Math.sin(_.rotation.y),N=C*R+D*L,U=C*L-D*R;d.pine(N,On(N,U,n.map),U,6+i()*(n.map===2?15:11),!0)}}}if(n.hold)for(let p=0;p<64;p++){let _=je(r);_.rotation.y=2*Ee*p/64,q(_,tt,0,.082,Bn.r,1.07,.14,.29),p%8===0&&(Je(_,ye,0,.76,Bn.r,.105,1.54,.105),Je(_,tt,0,1.32,Bn.r,.133,.67,.133))}function T(p,_,f,g){let b=je(p,_,2.24,f);b.rotation.y=g,q(b,ye,0,0,0,1.13,1.39,.074);for(let E of[-1,1]){q(b,tt,E*.536,0,.052,.055,1.39,.04);for(let w of[-.2,.25])gt(b,7471079,[E*.353,w-.14,.064],[0,w+.15,.064],.135,.065)}}for(let p of n.roofs){if(p.building){if(p.hatch){let f=je(n.halls[p.hall].shell,p.hatch.x-p.x,p.h-4.06,p.hatch.z-p.z);for(let g of[-1,1])q(f,dt,g*.59,2,0,.086,4,.1),q(f,tt,g*.71,4.02,0,.08,.04,1.46),q(f,Zn,0,4.02,g*.7,1.45,.04,.08);for(let g=0;g<10;g++)q(f,Zt,0,.25+g*.365,0,1.22,.066,.1);q(f,ye,0,3.75,0,1.5,.06,1.5),q(f,ye,0,4,0,1.42,.04,1.41),Ut(f)}continue}let _=je(r,p.x,0,p.z);if(p.j<0&&(_.rotation.y=Ee),p.crane){for(let f of[-1,1]){for(let g of[-1,1]){q(_,dt,.64*g,7.46,f*3.83,.15,14.92,.16);for(let b of[1.1,5.4,9.6,13.77])q(_,ye,.64*g,b,f*2.83,.13,.14,2);q(_,tt,.63*g,2.4,f*3.94,.12,1,.09)}T(_,0,f*3.98,f<0?Ee:0);for(let g=.25;g<14.45;g+=.4)q(_,Zt,0,g,f*3.85,1.24,.09,.15);q(_,dt,0,13.82,3.68*f,7.36,.24,.1),q(_,dt,3.68*f,13.82,0,.1,.24,7.36);for(let g=-3;g<=3;g+=1.5)q(_,tt,g,13.82,3.75*f,.7,.13,.08),q(_,tt,3.75*f,13.82,g,.08,.13,.7)}continue}if(p.tower){for(let f of[-1,1]){for(let g of[-1,1]){q(_,dt,7.48*f,7.64,.6*g,.16,15.28,.14),q(_,Ce,6*f,7,4*g,.84,14,.84);for(let b=1;b<14;b+=4)q(_,dt,6*f,b,4*g,.9,.39,.9)}T(_,7.68*f,0,f*Ee/2);for(let g=.23;g<14.9;g+=.39)q(_,Zt,f*7.52,g,0,.17,.087,1.24);for(let g of[6.4,13.7]){q(_,ye,0,g,4*f,12.75,.43,.74),q(_,Ce,6*f,g,0,.66,.46,8.4);for(let b of[-1,1])gt(_,Ce,[-6*b,g-6,4*f],[6*b,g,4*f],.22),gt(_,Ce,[6*f,g-6,-4*b],[6*f,g,4*b],.22)}q(_,dt,0,14.1,5.31*f,14.6,.29,.1);for(let g=-5;g<=5;g+=2)q(_,tt,g,14.1,5.38*f,.85,.13,.12)}Je(_,ye,3.7,18,2,.075,5.8,.075),Tt(_,tt,3.7,20.95,2,.18,.21,.18),q(_,dt,2.83,20.3,2,1.76,.85,.08),q(_,Zt,2.83,20.3,2,.3,.85,.1);continue}for(let f of[-1,1]){q(_,dt,-7.49,2.68,f*.63,.14,5.34,.14);for(let g of[1,3.6])q(_,ye,-7.23,g,f*.63,.51,.15,.15);q(_,Ce,f*6.9,2.17,5.31,.25,4.4,.24),q(_,tt,f*5.45,4.12,5.38,1.95,.18,.18),q(_,dt,f*4,5.16,-5.12,5.45,.18,.05)}T(_,-7.66,0,-Ee/2);for(let f=.24;f<4.75;f+=.39)q(_,Zt,-7.52,f,0,.15,.082,1.28);for(let f of[[1,5],[6.65,1]]){let g=je(_,f[0],0,f[1]);f[0]>3&&(g.rotation.y=Ee/2);for(let b of[-1,1]){q(g,ye,2.11*b,1.55,0,.25,3.1,.84);for(let E=0;E<6;E++)q(g,dt,2.11*b,.26+E*.47,0,.26,.2,.85,0,0,-.34)}q(g,ye,0,3.21,0,4.62,.41,1);for(let b of[-1,1])q(g,tt,0,3.24,.51*b,2.9,.107,.07)}}for(let p of n.solid){if(p.hall!=null||p.hut!=null||["door","cliff","spire","vault"].includes(p.k))continue;let{k:_,x:f,z:g,w:b,d:E,h:w,base:R}=p;if(_==="pine"){d.pine(f,On(f,g,n.map),g,8.5+i()*3);continue}let L=je(r,f,R,g);w-=R,b<E&&(L.rotation.y=Ee/2,[b,E]=[E,b]);let C=["lab","lodge","radar","shed"].includes(_),D=C?[9872817,4544880,6636601][n.map]:_==="freight"?[10963763,2775408,5333093,8806977][Math.floor(i()*4)]:_==="crane"?14710816:_==="case"?5067852:8622235;if(_==="rock"){let N=new ca(2,2,2,3,.57),U=N.attributes.position;for(let H=0;H<U.count;H++){let se=U.getX(H),ce=U.getY(H),Ie=U.getZ(H),ke=.99+.047*Math.sin(6*se+5*Ie+g)*Math.cos(6*ce+f)-.08*ce;U.setXYZ(H,se*ke,Math.min(1,ce+.087*Math.sin(4*se+3*ce+g)*Math.cos(4*Ie+f)),Ie*ke)}N.deleteAttribute("uv"),N.deleteAttribute("normal");let G=dn(s,"puff",Ce,f,R+w*.32,g,p.w,w*.68,p.d);G.geometry=_u(N),G.geometry.computeVertexNormals();for(let H=0;H<3;H++)dn(s,"orb",Ce,f+Math.cos(2.1*H+f)*p.w*.79,R+w*.1,g+Math.sin(2.1*H+f)*p.d*.79,p.w*.32,w*(.22+.06*H),p.d*.29);continue}if(_==="freight"&&o.cargo(f,g,b,E,w,L.rotation.y),q(L,D,0,w/2,0,b*2,w,E*2),q(L,fn,0,w+.035,0,b*2+.07,.09,E*2+.07),!((_==="rail"||_==="barrier"||_==="roof")&&(q(L,_==="barrier"?dt:ye,0,w-.19,0,b*2+.05,.15,E*2+.06),_==="rail"))){if(_==="crane"&&(q(L,D,0,w-1,-9,2,1.2,26),q(L,ye,0,w-.8,-18,1,1.6,2),q(L,It,0,w-3.5,-18,.07,5,.07),q(L,dt,0,w-6,-18,1,.6,1),q(L,Ce,0,w+1,0,3,2,4),gt(L,Ce,[0,w+2,0],[0,w,-20],.11)),_==="lab"||_==="shed"){let N=je(L,-b*.54,w,-E*.47);for(let U of[-1,1]){gt(N,Ce,[U*.97,0,0],[U*.32,8,0],.106);for(let G=0;G<4;G++)gt(N,Ce,[U*(.97-.163*G),2*G,0],[-U*(.81-.163*G),2*G+2,0],.064)}q(N,It,0,7.15,0,1.73,.12,.12),q(N,tt,0,8.24,0,.19,.19,.19),gt(N,Ce,[0,0,0],[0,10,0],.07),o.beacon(...N.localToWorld(new $(0,8.24,0)).toArray())}if(_==="radar"){Je(L,ye,0,w+.66,0,3.75,1.32,3.75),dn(L,"puff",fn,0,w+3,0,5.7,5.7,5.7).geometry=s_;for(let N=0;N<10;N++)q(L,N%2?tt:Ce,Math.cos(N*Ee/5)*3.78,w+.85,Math.sin(N*Ee/5)*3.78,.25,.25,.25)}if(C)if(q(L,ye,0,w-.25,0,b*2+.36,.4,E*2+.36),_==="lodge"){for(let N of[-1,1])for(let U=0;U<12;U++)q(L,D,N*(b-.04),w+U*.18,0,.13,.19,2*E*(1-U/12));for(let N of[-1,1])q(L,fn,0,w+1.05,N*E*.52,2*b+1,.33,E*1.25,N*Math.atan(2.3/E));q(L,It,b*.5,w+.9,1,.9,3.6,.86)}else{q(L,Ce,b*.42,w+.71,0,3,1.4,2.7),q(L,fn,b*.42,w+1.44,0,3.15,.13,2.88);for(let N=0;N<6;N++)q(L,ye,b*.42,w+.3+N*.15,1.37,2.61,.077,.04);q(L,Ce,-b+.8,w+3,0,.14,6,.14);for(let N=0;N<4;N++)q(L,N===3?tt:Ce,-b+.8,w+4.4+N*.5,0,N===3?.28:1.5,.16,.16)}for(let N of[-1,1]){let U=je(L,0,0,E*N);if(N===-1&&(U.rotation.y=Ee),C){for(let G=-b+.2;G<b;G+=.57)q(U,D,G,w/2,.024,.058,w,.064);q(U,ye,0,.4,.06,b*2,.8,.14),q(U,_==="lodge"?3288619:dt,0,w-1,.056,b*2,.48,.14);for(let G=-b+.7;G<b-1.6;G+=2.35){q(U,ye,G+1,w-2.1,.105,2.21,1.33,.14);for(let H of[-1,1])q(U,i()<.19?tt:ls,G+1+.51*H,w-2.1,.186,.925,1.09,.04);q(U,fn,G+1,w-2.78,.19,2.26,.1,.25)}q(U,Ce,0,1.5,.2,2,3,.23),q(U,It,0,1.41,.32,1.69,2.79,.12),q(U,tt,0,2.97,.39,1.48,.117,.19),o.beacon(...U.localToWorld(new $(0,2.97,.5)).toArray()),q(U,Zn,.5,1.2,.38,.29,.07,.15)}if(_==="freight"||_==="case"){for(let G=-b+.25;G<b;G+=.4)q(U,new rt(D).multiplyScalar(.72).getHex(),G,w/2,.035,.19,w-.24,.087);for(let G of[-1,1])q(U,ye,G*(b-.12),w*.5,.066,.18,w,.16),q(U,_==="case"?Zn:Zt,G*(b-.32),w-.4,.108,.24,.39,.04),q(L,ye,b*N,w*.5,G*E*.53,.08,w,.11);for(let G=0;G<=w;G+=2.7)q(U,ye,0,G,.05,b*2,.14,.14);if(_==="freight"){for(let G of[-1,1]){q(U,Ce,G*(b-.28),w*.5,.14,.07,w-.06,.08);for(let H of[.43,1.98])q(U,ye,G*(b-.27),H,.18,.24,.14,.12);q(U,Zn,G*(b-.27),.9,.2,.1,.28,.08)}continue}q(U,Zt,-b*.55,w-.7,.11,1,.62,.05);for(let G=0;G<4;G++)q(U,ye,-b*.55,w-.52-.1*G,.14,.8-G%2*.25,.045,.03)}if(_==="lintel"&&b>9&&Math.abs(g)===163){for(let G of[.13,w-.17])q(U,ye,0,G,.12,2*b,.28,.33),q(U,Ce,0,G,.31,2*b,.066,.09);for(let G of[-1,1]){for(let H=0;H<4;H++){let se=4.25+H*1.9;q(U,ye,G*se,w*.5,.12,.2,w,.27),gt(U,Ce,[G*se,H%2?.26:w-.26,.14],[G*(se+1.9),H%2?w-.26:.26,.14],.21,.21)}q(U,ye,G*11.7,w*.5,.16,.57,w,.3);for(let H=0;H<5;H++)q(U,H%2?Lt:dt,G*11.7,.54+H*.43,.325,.57,.28,.04,0,0,-G*.33);q(U,It,G*4.33,w-.69,.29,.77,.54,.36),q(U,tt,G*4.33,w-.71,.49,.57,.28,.05);for(let H=0;H<4;H++)q(U,Lt,G*4.33-.24+H*.16,w-.71,.53,.028,.34,.03);q(U,dt,G*4.34,.84,.268,.18,.8,.09)}q(U,ye,0,w*.5,.105,8.24,1.47,.24),o.gate(f,R+w*.5,g+N*(E+.25),N);for(let G of[-1,1])o.beacon(f+4.33*G,R+w-.71,g+N*(E+.57));continue}if(_==="wall"||_==="lintel"){for(let G=-b+.25;G<b;G+=2.1)q(U,Ce,G,w*.5,.03,.16,w,.07);q(U,dt,0,w-.52,.05,2*b,.25,.08)}}}}for(let p of n.pads)if(p.type==="tank"){let _=je(r,p.x,.015,p.z);q(_,Ce,0,0,0,5.8,.05,7.5);for(let f of[-1,1])for(let g=-3;g<=3;g++)q(_,tt,f*2.53,.04,g,.56,.05,.48,0,-f*.3)}for(let p of n.pads)if(p.type==="heli"){let _=je(r,p.x,.01,p.z);Je(_,Ce,0,0,0,5.2,.04,5.2);for(let f of[-1,1])q(_,Zt,f,.032,0,.48,.02,3.7);q(_,Zt,0,.032,0,2,.02,.43);for(let f=0;f<32;f++){let g=f*Ee/16;q(_,f%4?Zt:dt,4.6*Math.sin(g),.032,4.6*Math.cos(g),.89,.03,.26,0,g)}}x_(e,r,n,h),h(Ut(r).material),d.finish(),o.finish(),s.children.length&&h(Ut(s).material,"ridge");for(let p of[-1,1]){let _=document.createElement("canvas");_.width=512,_.height=160;let f=_.getContext("2d");f.fillStyle="#18242f",f.fillRect(0,0,512,160),f.fillStyle="#e8edef",f.font="bold 92px Arial",f.fillText(["KST","DRF","GHP"][n.map]+"    "+(p>0?"01":"02"),25,103),f.fillStyle="#e17834";for(let b=0;b<10;b++)f.fillRect(24+47*b,124,33,11);let g=new Nt(new Vn(3.34,1.04),new ti({map:new Er(_)}));e.add(g),g.rotation.y=p===1?0:Ee,g.position.set(3*p,1.59,56.64*p)}return m}var s_=new Cr(1,3);function o_(n){let e=je(n),t=je(e),i=5465695,r=11846338;pe(t,ye,0,.8,0,3.52,1.14,5.45),pe(t,i,0,1.26,0,3.85,.56,5.64),pe(t,r,0,1.36,-2.77,3.68,.26,.94,-.42),pe(t,Ce,0,.97,-2.91,2.46,.35,.25);for(let a of[-1,1]){pe(t,It,1.59*a,.57,0,.94,1.03,5.43);for(let l=-3;l<=3;l++)Je(t,Ce,2.056*a,.57,l*.737,.378,.086,.378,0,0,Ee/2),Je(t,ye,2.111*a,.57,l*.737,.184,.06,.184,0,0,Ee/2);for(let l=0;l<17;l++)pe(t,Lt,1.64*a,.082,(l-8)*.33,.99,.14,.26);for(let l=-2;l<=2;l++)pe(t,l===0?r:i,2.07*a,1.22,l*1.05,.19,.74,1),pe(t,ye,2.17*a,1.3,l*1.05,.045,.073,.82);pe(t,tt,1.52*a,1.36,-3.03,.33,.17,.1),pe(t,dt,1.44*a,1.26,2.85,.39,.135,.081)}for(let a=0;a<10;a++)pe(t,It,0,1.56,1.24+a*.14,2.1,.05,.07);Ut(t);let s=je(e,0,1.52,0);e.turret=s,Je(s,ye,0,.12,0,1.49,.28,1.55),pe(s,i,0,.59,.19,2.67,.87,2.82),pe(s,r,0,1.02,.19,2.64,.11,2.79);for(let a of[-1,1])pe(s,Ce,a*1.32,.57,0,.34,.79,2.6,0,a*.11,a*.23),pe(s,r,a*.77,.68,-1.25,1.16,.65,.43,-.28,-a*.22),pe(s,dt,a*1.51,.58,.52,.088,.48,.33),Je(s,Lt,a*.67,1.21,1.15,.023,1.97,.023);Je(s,ye,.46,1.13,.49,.56,.16,.56),pe(s,ls,-.51,1.23,-.49,.77,.32,.43),Ut(s);let o=je(s,0,.61,-1.26);e.gun=o,Je(o,ye,0,0,-1.72,.165,3.94,.165,Ee/2);for(let a of[.2,.81,2.86,3.56])Je(o,a===2.86?dt:Ce,0,0,-a,.217,.24,.217,Ee/2);return Je(o,Lt,0,0,-3.7,.119,.024,.119,Ee/2),Ut(o),e}function a_(n){let e=je(n),t=je(e),i=8778700;q(t,Lt,0,.56,-.82,3.4,.43,.24),q(t,ye,0,.39,-.738,2.75,.087,.12),q(t,It,0,-.5,-.82,3.6,.47,.22),q(t,Ce,0,-.293,-.73,2.5,.07,.17),q(t,ye,0,-.351,-.673,1.96,.105,.18,-.26);for(let s of[-1,1]){q(t,ye,.97*s,0,-.79,.44,1.1,.19,0,.22*s,-.15*s),gt(t,Ce,[s*.69,.38,-.75],[s*.815,-.31,-.75],.061,.075);for(let o=-4;o<=4;o++)Je(t,Ce,o*.16,.374,-.661,.015,.034,.015,Ee/2);q(t,Lt,s*.414,-.337,-.577,.335,.184,.036,-.21),q(t,ls,s*.414,-.329,-.549,.286,.14,.024,-.21);for(let o=0;o<10;o++)q(t,o>7?tt:i,s*(.3+o*.026),-.3,-.534,.018,.037,.01);for(let o=0;o<3;o++)q(t,Ce,s*.394,-.338-o*.013,-.521,.19-.031*o,.006,.008),q(t,dt,s*(.196+o*.027),-.329,-.54,.018,.034,.013);for(let o=0;o<7;o++)q(t,Lt,s*(.56+o*.019),-.317,-.542,.012,.079,.054,-.23);for(let o=0;o<3;o++)Je(t,o===2?dt:Ce,s*(.072+o*.052),-.305,-.56,.018,.061,.018,Ee/2);for(let o=0;o<8;o++)q(t,o%3?ye:tt,s*(.29+o*.035),.339,-.69,.024,.012,.01)}q(t,Lt,0,.347,-.655,.36,.095,.077);for(let s=-5;s<=5;s++)q(t,s===0?tt:i,.022*s,.331,-.611,.006,s%2?.013:.024,.005);Ut(t);let r=je(e,0,-.33,0);e.barrel=r,Je(r,Ce,0,0,-1.83,.104,1.7,.104,Ee/2);for(let s of[-1.15,-1.71,-2.12,-2.54])Je(r,s===-2.12?dt:ye,0,0,s,.118,.087,.118,Ee/2);return Ut(r),e}function l_(n){let e=je(n),t=je(e),i=je(e,0,1.49,-1.17),r=[],s=16052956;Tt(t,s,0,1.07,0,.64,.74,1.4),Tt(t,s,0,1.39,-.78,.6,.61,.82),Tt(t,fn,0,1.12,1.28,.21,.23,.18),Tt(i,s,0,0,-.22,.47,.47,.56),Tt(i,14868172,0,-.09,-.66,.31,.25,.34),Tt(i,Lt,0,-.04,-.94,.17,.11,.1);for(let o of[-1,1]){Tt(i,s,o*.35,.35,-.14,.14,.15,.1),Tt(i,ye,o*.35,.35,-.2,.071,.08,.048),Tt(i,Lt,o*.24,.09,-.68,.06,.054,.052);for(let a of[-1,1]){let l=je(e,.39*o,.94,.85*a);Tt(l,s,0,-.31,0,.26,.62,.32),Tt(l,fn,0,-.8,-.085,.25,.15,.37),Ut(l),r.push({leg:l,phase:o*a})}}return Ut(t),Ut(i),o=>{if(e.visible=!!o,!o)return;let a=Math.sin(o.walk);e.position.set(o.x,o.y+.04*Math.abs(a),o.z),e.rotation.y=-o.yaw,i.rotation.x=o.swipe?.43*Math.sin(o.swipe*5):.08*a,t.rotation.x=o.swipe?.16:0;for(let{leg:l,phase:c}of r)l.rotation.x=a*.55*c}}function vm(n,e,t=-1){let i=_m(n,e,t),r=je(i),s=je(i,0,4.65,0),o=e?4781020:16738358;for(let l of[-1,1])q(r,o,l*.329,1.31,0,.11,.14,.31);if(pe(r,o,0,1.26,.402,.42,.096,.036),t===0){for(let l of[.49,-.29])q(r,1270347,0,1.17,l,.33,.33,.06),q(r,15663088,0,1.17,l,.084,.25,.074),q(r,15663088,0,1.17,l,.25,.084,.074);for(let l of[-1,1])q(r,1471057,.444*l,1.35,-.046,.02,.2,.206),q(r,Zt,.445*l,1.35,-.046,.032,.14,.05),q(r,Zt,.445*l,1.35,-.046,.032,.05,.14)}Ut(r);for(let l=-3;l<=3;l++){let c=l*.46,h=1.47-.33*c*c;Tt(s,l===0||Math.abs(l)===3?o:6387590,c,h,0,.44,.49,1.72,0,0,-c*.52);for(let d of[-1,1])gt(s,Zt,[c,h-.07,1.27*d],[Math.sign(c)*.23,-3.29,.16*d],.021)}Ut(s),i.chute=s;let a=dn(i,"puff",o,0,2.35,0,.15,.18,.15);return a.material=new qt({color:o}),i.flag=a,i}function c_(n){let e=Array.from({length:6},(t,i)=>vm(n,i<3,i%3));return(t,i)=>{for(let r of e)r.visible=!1;for(let r of t.squad){let s=e[(ze(r.i,i)?0:3)+r.slot];s.visible=!0,s.position.set(r.x,r.y,r.z),s.rotation.y=-r.yaw,s.chute.visible=r.air,s.chute.rotation.z=.088*Math.sin(t.time*2.3+r.slot);let o=te(r,t.players[i]);s.flag.visible=ze(r.i,i)&&!r.air&&o>2.6,s.flag.material.color.setHex(r.slot?4781020:7077753),s.flag.scale.setScalar(Math.min(1,o/9)*(r.healing?.18+.035*Math.sin(t.time*9):.15));let a=ss(t,r);r.healing&&a&&(s.rotation.y=-Math.atan2(a.x-r.x,r.z-a.z)),s.chest.rotation.x=(r.retreat?-.22:0)+r.hit*1.6-(r.healing?.36:.024*Math.cos(t.time*3)),s.scale.y=r.healing?.78:1;for(let l of[-1,1])s[l].rotation.x=r.air?.22+l*.2:l*.52*Math.sin(r.walk)}}}function h_(n,e){if(e==="tank")return o_(n);let t=je(n),i=je(t),r=e==="heli";if(r){Tt(i,ye,0,1.62,-.34,1.39,1.31,2.48),Tt(i,ls,0,1.87,-1.06,1.34,1.08,1.87),pe(i,ye,0,1.38,.24,2.72,1.63,2.37),pe(i,Ce,0,1.27,-1.96,2,.31,1.53,.08),gt(i,ye,[0,1.57,-2.93],[0,2.87,-1.86],.13),gt(i,ye,[0,1.66,1],[0,2.46,6.65],.47,.52),gt(i,ye,[0,2.17,6.06],[0,3.94,6.92],.23,.57),pe(i,dt,0,3.76,6.84,.25,.24,.59),pe(i,Ce,0,2.54,5.76,3,.12,.48);for(let s of[-1,1]){pe(i,Ce,1.38*s,1.42,.18,.078,1.52,1.72),pe(i,Lt,1.419*s,1.916,.14,.054,.794,1.62);for(let o of[-1,1])pe(i,ls,1.45*s,1.92,.14+o*.39,.052,.676,.718);pe(i,It,s*1.438,1.48,.734,.044,.067,.27);for(let o=0;o<8;o++)q(i,Ce,s*1.177,2.71,.33+.105*o,.05,.442,.046,.27);pe(i,tt,s*1.46,1.03,-.51,.04,.1,.21),pe(i,dt,s*1.437,1.07,.22,.04,.069,1.14),gt(i,Ce,[1.57*s,.39,-.89],[1.57*s,.39,.98],.078),gt(i,ye,[1.42*s,1.34,-1.24],[s,2.84,-.83],.15),pe(i,dt,1.38*s,1.24,.14,.035,.23,2.52),Je(i,It,s*.75,2.7,.93,.42,2.5,.42,Ee/2),Je(i,Ce,s*.75,2.7,2.04,.43,.13,.43,Ee/2);for(let o of[-1.13,1.13])gt(i,Ce,[1.5*s,.21,o],[.85*s,.94,o],.13);gt(i,ye,[s*1.55,.13,-2],[s*1.55,.13,2.2],.16),gt(i,ye,[s*1.55,.13,-2],[s*1.55,.43,-2.56],.16),pe(i,tt,s*.7,1.1,-2.46,.4,.15,.13)}Je(i,Ce,0,3.16,0,.18,1.1,.18)}else{pe(i,Lt,0,.31,.58,.71,.54,1.65);for(let s=0;s<13;s++)pe(i,ye,0,.29,s*.126-.1,.78,.57,.06);pe(i,It,0,.73,.64,.75,.32,1.4),pe(i,ye,0,.63,-.51,1.26,.52,1.48,.18),pe(i,dt,0,.87,-.57,1.17,.33,1.23,.28),pe(i,ls,0,1.19,-.52,.96,.59,.08,.61),pe(i,ye,0,1.23,-.04,1.14,.09,.1),pe(i,It,0,1.03,-.04,.14,.46,.17);for(let s of[-1,1])pe(i,ye,s*.74,.09,-.77,.23,.12,1.59),pe(i,ye,s*.74,.19,-1.76,.23,.12,.52,.45),pe(i,tt,s*.31,.72,-1.26,.38,.21,.06,.2),gt(i,Ce,[s*.74,.15,-.7],[s*.35,.63,-.5],.16),gt(i,dt,[s*.74,.15,-1.2],[s*.52,.76,-.61],.07),pe(i,Ce,s*.53,.48,.56,.32,.09,1.34);pe(i,ye,0,.61,1.38,.79,.24,.12),pe(i,14693650,0,.69,1.446,.54,.087,.042),pe(i,3160123,0,.938,.312,.611,.22,.945,.1),pe(i,It,0,1.071,-.445,.82,.14,.336,.28),pe(i,Ce,0,1.294,-.445,.85,.044,.09,.54);for(let s of[-1,1]){gt(i,ye,[.48*s,.92,-.684],[.44*s,1.41,-.327],.06),pe(i,Lt,s*.56,1.212,-.02,.304,.108,.123),pe(i,dt,s*.625,.723,-.458,.094,.42,.87,.29,0,-s*.25);for(let o=0;o<4;o++)q(i,It,s*.671,.73,-.8+.12*o,.052,.24,.065,.54);for(let o=0;o<3;o++)Je(i,Ce,.39*s,.28,.16+o*.49,.202,.055,.202,0,0,Ee/2),Je(i,ye,.425*s,.28,.16+o*.49,.122,.05,.122,0,0,Ee/2);gt(i,Ce,[s*.36,.49,1.41],[s*.31,.99,1.114],.063),pe(i,ye,s*.33,.949,.955,.067,.084,.392,.15)}pe(i,It,0,.976,1.115,.706,.063,.09)}if(Ut(i),r){t.rotor=je(t,0,3.72,0),t.tail=je(t,.24,3,6.68);for(let s=0;s<2;s++)pe(t.rotor,Lt,0,0,0,12,.07,.25,0,s*Ee/2),pe(t.tail,Ce,0,0,0,.07,2,.13,s*Ee/2)}return t}function _m(n,e=!0,t=-1){let i=je(n),r=je(i),s=e?8886949:7826275,o=e?9952489:16747595;Tt(r,s,0,1.14,0,.352,.404,.269),pe(r,ye,0,1.12,-.053,.55,.56,.421);for(let a of[-1,1]){Tt(r,s,a*.313,1.34,-.023,.139,.153,.18),pe(r,o,a*.33,1.326,-.157,.164,.055,.088);for(let l=0;l<4;l++)q(r,Ce,.154*a,1.18+.04*l,-.267,.21,.017,.026);for(let l=0;l<3;l++)q(r,8622490,.13*a,1.19+.051*l,.405,.21,.023,.023)}pe(r,ye,0,1.13,.27,.55,.62,.25),pe(r,Zt,0,1.36,0,.61,.23,.45),pe(r,4871514,0,1.026,.41,.48,.262,.11),pe(r,It,0,1.119,.463,.47,.034,.02);for(let a=0;a<3;a++)q(r,ye,0,.95+.048*a,.47,.434,.022,.027);Je(r,5464426,0,1.404,.297,.092,.59,.092,0,0,Ee/2),pe(r,ye,-.253,1.24,.222,.15,.313,.182),gt(r,Lt,[-.261,1.36,.25],[-.316,1.91,.305],.017),Je(r,It,0,1.718,0,.26,.041,.287);for(let a of[-1,1])q(r,Lt,.168*a,1.402,.29,.053,.206,.19),q(r,Ce,.168*a,1.418,.388,.044,.074,.015),pe(r,It,.218*a,1.62,.021,.098,.198,.168),pe(r,s,.235*a,1.626,.022,.092,.14,.13),gt(r,ye,[.19*a,1.47,.08],[.21*a,1.01,-.208],.078),pe(r,3687496,.32*a,1.365,-.041,.221,.22,.311);for(let a=-1;a<=1;a++)pe(r,ye,a*.158,1,-.22,.14,.26,.14);Tt(r,It,0,1.6,-.03,.213,.265,.24),Tt(r,s,0,1.74,0,.26,.19,.285);for(let a of[-1,1]){pe(r,ye,a*.247,1.747,0,.032,.076,.291);for(let l=0;l<3;l++)q(r,s,a*.267,1.75,.082-l*.078,.015,.035,.042);pe(r,ye,a*.097,1.64,-.232,.223,.158,.117,0,-a*.29),pe(r,e?2725550:14972441,a*.098,1.643,-.25,.192,.122,.107,0,-a*.29),pe(r,e?11529466:16764269,a*.098,1.674,-.305,.159,.018,.01,0,-a*.29),gt(r,Ce,[a*.184,1.59,-.123],[a*.08,1.493,-.257],.048);for(let l=0;l<3;l++)q(r,Ce,a*.059,1.493+l*.026,-.265,.074,.012,.018);Tt(r,ye,.112,1.36,-.625+a*.161,.088,.085,.101)}pe(r,3161671,0,1.516,-.21,.202,.116,.098),pe(r,o,0,1.83,.238,.16,.034,.034);for(let a=-1;a<=1;a++)q(r,Ce,a*.151,1.075,-.291,.111,.046,.024);pe(r,ye,0,1.86,-.23,.24,.13,.15);for(let a of[-1,1]){gt(r,Ce,[.31*a,1.38,0],[.37*a,1.1,-.29],.22),gt(r,Zt,[.37*a,1.1,-.29],[.12,1.37,-.6+a*.18],.17),pe(r,It,.31*a,.81,0,.18,.18,.32);let l=je(i,a*.16,.84,0);i[a]=l,pe(l,Ce,0,-.237,0,.266,.402,.295,-.054),pe(l,4740705,0,-.535,0,.224,.332,.247,.046),pe(l,ye,0,-.6,0,.237,.059,.26),pe(l,3424329,.119*a,-.294,.019,.097,.235,.236),q(l,It,.128*a,-.242,.024,.108,.048,.242),pe(l,It,0,-.669,0,.252,.146,.277),q(l,3161417,0,-.825,-.069,.282,.047,.41),pe(l,ye,0,-.43,-.126,.25,.23,.14),pe(l,It,0,-.753,-.066,.28,.2,.41),Ut(l)}pe(r,Lt,.12,1.39,-.54,.135,.17,.92),pe(r,ye,.12,1.345,-1,.08,.08,.48),pe(r,Ce,.12,1.27,-.586,.086,.24,.149,-.18),Je(r,ye,.12,1.51,-.48,.066,.23,.066,Ee/2),Je(r,o,.12,1.51,-.6,.048,.012,.048,Ee/2);for(let a=0;a<6;a++)q(r,Ce,.12,1.446,-.737-.04*a,.148,.046,.022);return Je(r,It,.12,1.345,-1.21,.052,.14,.052,Ee/2),t===2&&pe(r,Ce,0,1.07,.433,.51,.26,.15),Ut(r),i.chest=r,r.children[0].position.y=-.84,r.position.y=.84,i}function Mu(n,e){let t=je(n);gt(t,8952229,[e*.39,-.385,.63],[e*.049,-.065,.07],.165,.185),gt(t,4543330,[e*.26,-.26,.386],[e*.195,-.212,.31],.182,.198),gt(t,ye,[e*.118,-.128,.208],[e*.037,-.047,.051],.173,.18),gt(t,Ce,[e*.112,-.12,.196],[e*.087,-.099,.156],.18,.188),gt(t,dt,[e*.064,-.078,.115],[e*.059,-.074,.104],.178,.182),Tt(t,3160899,0,0,0,.091,.083,.121),pe(t,Lt,.074*e,.013,.004,.03,.082,.134,-.06,.1*e,-.24*e);for(let i=0;i<4;i++)Tt(t,It,.008*e,.045,.057-i*.038,.074,.052,.023),Tt(t,4740448,.057*e,.072,.057-i*.038,.025,.023,.018);return Tt(t,2173235,-e*.047,.049,.069,.045,.04,.081,-.46,.32*e),Ut(t),t}function xm(n,e){Ut(n);let t=n.mag=je(n);if(e===5||e===3){let r=e===5?.088:.029;Je(t,e===5?Ce:10041122,0,0,0,r,.24,r,Ee/2),Je(t,Zn,0,0,.104,r*1.06,.035,r*1.06,Ee/2)}else{pe(t,It,0,0,0,.092,.265,.144);for(let r=-1;r<=1;r++)pe(t,ye,0,0,r*.038,.097,.21,.021);pe(t,Ce,0,-.122,0,.102,.022,.154),pe(t,Zn,0,.126,0,.075,.036,.13)}Ut(t),n.palm=Mu(n,-1),Mu(n,1).position.set(.059,-.133,-.116);let i=n.frost=je(n,0,e===5?.087:.078,0);for(let r=0;r<28;r++){let s=r/28*(e===1?.95:e===2?.52:.77);s>.145&&s<.37||dn(i,"puff",fn,.023*Math.sin(r*13),.002,-s,.027,.007+.012*(r%5)/5,.031)}if(Ut(i),n.powder=0,e!==5){let r=e===1,s=new Nt(r?new Vs(.072,48):new Vn(.107,.081),new mn({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;void main(){
    float sky=smoothstep(.34,.67,v.y+.12*v.x);
    float reflection=pow(max(0.,1.-abs(v.y-.9+.38*v.x)*5.),2.);
    float edge=smoothstep(.29,.58,length(v-.5));
    vec3 tint=mix(vec3(.065,.18,.24),vec3(.29,.63,.79),sky);
    gl_FragColor=vec4(tint+reflection*vec3(.44,.31,.15),.19+.23*sky+.33*edge+.19*reflection);
   }`}));s.position.set(0,r?.181:.177,r?.089:-.242),n.add(s)}return n}function u_(n,e,t,i,r){let s=t.reload?Ge(1-t.reload/Kt[e].load,0,1):0,o=gi(s/.24)*(1-gi((s-.76)/.24)),a=Math.pow(Math.max(0,Math.sin(Ee*(s-.24)/.52)),2),l=e===5||e===3;n.mag.visible=!l||o>.04,n.mag.position.set(-.12*a,l?-.148-.32*a:-.135-.36*a,e===5?-.89-.25*a:-.312+.1*a),n.mag.rotation.set(l?-.16*a:-.19-.23*a,0,-.3*a),n.palm.position.set(-.094-.12*a,(e===5?-.169:-.105)-o*.086-.36*a,-.52+o*(e===5?-.37:.208)+.1*a),n.palm.rotation.set(.4*a,.1*o,-.28*o),n.powder=Ge(n.powder+i*(t.shot?-1.95:t.reload?-.44:r?-.12:.067),0,1),n.frost.scale.y=n.powder,n.frost.visible=n.powder>.04}function f_(n){let e=je(n);for(let t of[-1,1]){gt(e,ye,[t*.28,-.46,-.45],[t*.31,.19,-.51],.042,.024);for(let r=-1;r<2;r++)gt(e,Zt,[t*.31,.19,-.51],[t*(.56+r*.18),.94,-.66],.006);q(e,dt,t*.31,.18,-.51,.056,.053,.042),q(e,Ce,t*.29,-.14,-.45,.061,.035,.042);let i=Mu(e,t);i.position.set(t*.334,-.034,-.474),i.rotation.x=1.1,i.scale.setScalar(.72)}return e}function d_(n,e,t){let i=je(n),r=je(n),s=new Gn(288,96),o=new bn(36,3,.1,460),a=new Nt(new Vn(.26,.087),new qt({map:s.texture}));a.geometry.scale(-1,1,1),a.material.side=on,i.add(a),q(i,Lt,0,0,-.009,.276,.101,.014),q(i,Ce,0,.055,-.022,.055,.022,.04),q(i,4384473,.105,-.047,.001,.025,.003,.002),r.scale.set(1.52,.59,1),q(r,Lt,0,0,-.008,.176,.071,.013);let l=[0,1].map(h=>{for(let d=0;d<=12;d++)q(r,Ce,-.072+d*.012,.027-h*.028,0,.0015,.005,.001);return q(r,h?6943944:tt,0,.012-h*.028,.001,.14,.012,.003)}),c=0;return{draw(h,d,u,m){if(i.visible=r.visible=!!d,!d){c=0;return}i.position.set(Math.min(.44,m*.45-.16),.259,-.74),r.position.set(i.position.x,.184,-.74),l.forEach((v,M)=>{v.scale.x=.144*Ge(M?h.hp/h.max:Math.abs(h.speed)/(h.type==="tank"?13:h.type==="heli"?26:32),0,1),v.position.x=-.072+v.scale.x/2}),c-=u,!(c>0||!e.setRenderTarget)&&(c=.1,o.position.set(h.x,h.y+(h.type==="tank"?2.24:1.55),h.z),o.rotation.set(h.type==="heli"?-.36:-.09,Ee-h.yaw,0,"YXZ"),e.setRenderTarget(s),e.clear(),e.render(t,o),e.setRenderTarget(null))},dispose(){s.dispose()}}}function p_(n,e){let t=je(n),i=e===1,r=e===2,s=e===3,o=i?8681576:r?Ce:s?8210481:4608347;if(e===5){Je(t,4744049,0,-.045,-.31,.124,.98,.124,Ee/2);for(let l=0;l<10;l++)Je(t,l===3||l===8?dt:ye,0,-.045,.13-l*.096,.131,l===0||l===9?.108:.022,.131,Ee/2);for(let l of[-1,1])pe(t,Lt,.133*l,-.052,-.43,.019,.084,.41),pe(t,Ce,.101*l,.11,-.31,.032,.149,.114),pe(t,tt,.101*l,.12,-.25,.01,.055,.012);return pe(t,It,0,.193,-.31,.234,.027,.114),pe(t,ye,0,.071,-.31,.212,.04,.17),pe(t,tt,0,.12,-.31,.012,.012,.012),xm(t,e)}let a=i?1.02:r?.57:e===8?1.17:e===9?.96:.84;if((e===8||e===9)&&(o=e===8?5471868:8482891),e===7){pe(t,ye,0,-.09,-.36,.31,.182,.69),pe(t,Ce,0,-.03,-.76,.216,.186,.52),Je(t,Lt,0,.008,-1.098,.068,.94,.068,Ee/2);for(let l=0;l<9;l++)Je(t,l===7?dt:Ce,0,.008,-.94-l*.079,.083,.036,.083,Ee/2);for(let l of[-1,1])pe(t,Ce,l*.116,-.007,-.31,.095,.134,.465),pe(t,dt,l*.118,.054,-.31,.081,.024,.33),gt(t,ye,[l*.112,-.128,-.51],[l*.37,-.315,-.455],.078),pe(t,Lt,l*.119,.104,-.46,.091,.207,.021,0,l*.3),pe(t,Zn,l*.121,.173,-.449,.066,.02,.012);pe(t,6054988,-.241,-.105,-.415,.19,.192,.376);for(let l=0;l<6;l++)Je(t,Zn,-.15-.03*l,.02,-.428,.014,.146,.014,Ee/2)}if(e===9){pe(t,ye,-.115,-.064,-.36,.19,.192,.24);for(let l=0;l<5;l++)Je(t,Zn,-.083-l*.026,.024,-.389,.012,.136,.012,Ee/2)}if(e===8)for(let l=0;l<7;l++)pe(t,9619906,0,.025,-.53-.057*l,.124,.042,.025);pe(t,Lt,0,-.04,-.25,.128,.14,.6),pe(t,o,0,.016,-.23,.132,.089,.53),pe(t,o,0,0,-.5-(a-.5)/2,.104,.119,a-.5),Je(t,Ce,0,.007,-a,.031,.34,.031,Ee/2),Je(t,Lt,0,.007,-a-.19,.049,.182,.049,Ee/2),s&&Je(t,ye,0,-.052,-a,.032,.28,.032,Ee/2);for(let l=0;l<Math.floor(a*31);l++)pe(t,l%5===0?Ce:It,0,.068,-l*.031,.078,.022,.019),l>14&&pe(t,Lt,0,.018,-l*.031,.11,.029,.016);for(let l of[-1,1]){pe(t,Ce,l*.068,-.023,-.187,.018,.013,.28),pe(t,It,l*.068,.021,-.27,.008,.046,.14);for(let c=0;c<4;c++)Je(t,Lt,l*.071,-.044,-c*.129,.009,.004,.009,0,0,Ee/2);pe(t,dt,.068*l,.024,-.076,.009,.017,.062)}pe(t,Lt,0,.108,-.248,.127,.06,.182);for(let l of[-1,1]){pe(t,ye,l*.068,.022,-.109,.024,.061,.163);for(let c=0;c<5;c++)q(t,8557474,l*.081,.032,-.075-c*.014,.004,.023,.006,-.26);for(let c of[-.048,-.154,-.211,-.318])Je(t,9016470,.082*l,.006,c,.009,.009,.009,0,0,Ee/2),Je(t,Lt,.088*l,.006,c,.005,.004,.005,0,0,Ee/2)}Je(t,Ce,-.072,.108,-.23,.033,.024,.033,0,0,Ee/2),Je(t,Lt,-.089,.108,-.23,.029,.018,.029,0,0,Ee/2),Je(t,Ce,-.1,.108,-.23,.02,.006,.02,0,0,Ee/2);for(let l=0;l<16;l++)q(t,ye,-.086,.108+.032*Math.cos(l*Ee/8),-.23+.032*Math.sin(l*Ee/8),.024,.006,.006,l*Ee/8);if(q(t,It,-.104,.108,-.23,.005,.034,.005,.63),i){Je(t,It,0,.181,-.258,.072,.536,.072,Ee/2);for(let l of[0,-.48])Je(t,ye,0,.181,l,.096,.137,.096,Ee/2);Je(t,Lt,0,.181,.071,.084,.01,.084,Ee/2),Je(t,1323850,0,.181,.078,.071,.006,.071,Ee/2),Je(t,2444904,0,.181,.082,.059,.004,.059,Ee/2),Je(t,1386808,0,.181,.085,.055,.004,.055,Ee/2);for(let l=0;l<24;l++)q(t,Ce,.097*Math.sin(l*Ee/12),.181+.097*Math.cos(l*Ee/12),.039,.009,.006,.047,0,0,-l*Ee/12);Je(t,It,0,.26,-.233,.054,.096,.054);for(let l=0;l<6;l++)Je(t,Ce,0,.181,-l*.015,.098,.004,.098,Ee/2);Je(t,Zn,0,.181,-.4,.079,.016,.079,Ee/2)}else{for(let l of[-1,1])pe(t,It,l*.06,.17,-.238,.018,.114,.069,0,0,l*.12);pe(t,Lt,0,.225,-.238,.129,.018,.069),pe(t,14034197,0,.174,-.228,.006,.006,.005),pe(t,Ce,0,.109,-.155,.121,.058,.014),pe(t,It,0,.109,-.147,.11,.051,.009);for(let l of[-1,1]){pe(t,ye,l*.023,.111,-.141,.038,.03,.007),q(t,Zt,l*.023,.111,-.136,.018,.003,.002),l>0&&q(t,Zt,l*.023,.111,-.136,.003,.018,.002);for(let c of[.096,.124,.212]){let h=c>.2?.055:.048;Je(t,Ce,l*h,c,c>.2?-.202:-.141,.004,.006,.004,Ee/2),q(t,Lt,l*h,c,c>.2?-.198:-.137,.005,.001,.001,0,0,.5)}pe(t,4213073,l*.059,.177,-.209,.016,.086,.021,0,0,l*.12),gt(t,ye,[l*.044,.221,-.238],[l*.056,.205,-.238],.012,.068)}pe(t,ye,0,.222,-.204,.094,.014,.012);for(let l=0;l<4;l++)q(t,l===3?ye:5236931,-.012+l*.008,.131,-.14,.006,.003,.002);pe(t,ye,0,.09,-a+.019,.061,.072,.042)}return xm(t,e)}function ym(n,e){let t=je(n);for(let i of[-1,1])e?gt(t,ye,[i*.54,-.45,-.78],[i*.75,.57,-.82],.078):gt(t,It,[0,-.37,-.74],[i*.5,-.31,-.66],.053),q(t,e?ye:dt,.32*i,-.48,-.8,.48,.15,.28,0,0,i*.14);q(t,ye,0,-.462,-.781,.384,.284,.22,-.42),q(t,ls,0,-.438,-.67,.294,.182,.033,-.42);for(let i=0;i<11;i++)q(t,i<8?7728332:tt,-.12+i*.024,-.391,-.668,.017,.014,.015);return Ut(t),t}var Tc;function Mm(n,e){let t=navigator.maxTouchPoints>0;Tc||(Tc=new fc({canvas:n,antialias:!t,alpha:!1,powerPreference:"high-performance"}));let i=Tc,r=new Bs,s=new bn(70,1,.046,540),o=new Bs,a=new bn(64,1,.02,5);i.autoClear=!1,i.shadowMap.enabled=!0,i.shadowMap.type=$r,i.shadowMap.autoUpdate=!1,i.shadowMap.needsUpdate=!0;let l=[13031140,8690872,13622502][e.map];r.background=new rt(l),r.fog=new Po(l,[.0061,.0071,.007][e.map]);let c=new jr([16769719,16761749,16771283][e.map],[3.02,2.36,2.03][e.map]);c.position.set(-169,[155,108,190][e.map],-118),c.castShadow=!0,Object.assign(c.shadow.camera,{left:-224,right:224,bottom:-224,top:224,near:1,far:540}),c.shadow.camera.updateProjectionMatrix(),c.shadow.bias=-18e-5,c.shadow.normalBias=.068,c.shadow.radius=2.25,c.shadow.mapSize.set(2048,2048),r.add(c,new qs([11852031,8434431,13689855][e.map],9807804,1.42));let h=new jr(16770761,2.7);h.position.set(-3,5,-3);let d=new jr(9227007,1.87);d.position.set(3,1,-3),o.add(h,d,new qs(13361919,9742524,1.15));let u=r_(e,r),m=e.players.map((re,Ve)=>vm(r,Ve%2===0)),v=l_(r),M=e.vehicles.map(re=>h_(r,re.type)),x=[0,1,2,3,5,7,8,9].map(re=>Object.assign(p_(o,re),{slot:re})),y=[ym(o,!1),ym(o,!0),a_(o)],S=c_(r),A=pp(),T=d_(o,i,r),p=f_(o),_=_m(r);_.chest.visible=!1;let f=0,g={value:0},b={value:0},E=e.players.map(()=>{let re=dn(r,"puff",7403486,0,0,0,.19,.23,.19);return re.material=new qt({color:7403486}),re});for(let re of[...m,...M,...x,...y])re.traverse(Ve=>{Ve.isMesh&&(Ve.castShadow=!1,Ve.material.vertexColors&&am(Ve.material,u.userData.surfaces.metal,re.slot===1?g:b))});let w=hm(r,e,{box:q,bar:gt,cyl:Je,edge:pe,group:je,batch:Ut,light:tt,coat:u.userData.surfaces.coat}),R=g_(e,r,m,M),L=new qt({color:1056305,transparent:!0,opacity:.68,depthWrite:!1});L.defines={USE_UV:""},L.onBeforeCompile=re=>{re.fragmentShader=re.fragmentShader.replace("#include <opaque_fragment>",`diffuseColor.a*=1.-smoothstep(.14,.5,length(vUv-.5));
 #include <opaque_fragment>`)};let C=[m[0],...M].map((re,Ve)=>{let He=new Nt(new Vs(1,20),L);return r.add(He),He.rotation.x=-Ee/2,He.scale.set(Ve?re.turret?2.25:re.tail?1.86:.96:.69,Ve?re.turret?3.21:re.tail?2.88:1.57:.61,1),He.scale.multiplyScalar(1.32),He}),D=e.med.map(re=>{let Ve=je(r,re.x,.29+re.y,re.z);q(Ve,2447447,0,0,0,1.1,.58,.71);for(let He of[-1,1])q(Ve,Zt,0,0,He*.37,.39,.12,.04),q(Ve,Zt,0,0,He*.37,.12,.39,.04);return q(Ve,5766618,0,.34,0,1.12,.08,.73),Ut(Ve),Ve}),N=new qt({color:16732430,fog:!1}),U=new qt({color:16772454,fog:!1}),G=Array.from({length:e.players.length*4},()=>{let re=je(r),Ve=je(re),He=je(re);q(Ve,ye,0,0,0,.43,.22,.26);for(let F of[-.13,.13])q(Ve,Zn,F,0,0,.048,.241,.28);q(Ve,Ce,0,.122,0,.19,.048,.13),Tt(He,4346433,0,0,0,.132,.152,.132),Je(He,dt,0,.055,0,.132,.042,.132),q(He,Ce,.035,.14,0,.16,.063,.074),Ac(He,Zn,-.065,.165,0,.072,.072,.072),Ut(Ve),Ut(He);let ft=Tt(re,tt,0,.16,0,.05,.048,.05);return{m:re,pack:Ve,frag:He,led:ft}}),H=Array.from({length:e.players.length*4},()=>{let re=je(r);return Je(re,ye,0,.083,0,.33,.166,.33),Je(re,tt,0,.161,0,.09,.03,.09),re}),se=new Vt,ce=Float32Array.from({length:2700},()=>Math.random()*56-28);se.setAttribute("position",new sn(ce,3));let Ie=new Bi(se,new Ar({size:.059,transparent:!0,opacity:.76,depthWrite:!1}));r.add(Ie);let ke=dn(o,"puff",tt,0,0,0,.1,.13,.16),le=y_(r),W=mm(r,s),J=gm(r),Z=ap(r),X=je(o),oe=[-.035,0,0,.035,0,0,0,0,.012,-.034,.21,0,.024,.21,0,0,.21,.012,-.019,.325,0],_e=new Vt;_e.setAttribute("position",new xt(oe,3)),_e.setIndex([0,2,3,2,5,3,2,1,4,2,4,5,3,5,6,5,4,6]),_e.computeVertexNormals();let ve=new Nt(_e,new ko({color:12111834,side:on,shininess:66,specular:15005695}));pe(X,ye,0,-.108,0,.064,.209,.049),pe(X,Zn,0,-.008,0,.125,.026,.048),pe(X,2701893,.031,-.141,.068,.128,.186,.13,-.1,.18);for(let re=0;re<4;re++)pe(X,4346209,-.016,-.049-re*.039,.032,.087,.04,.084,0,-.08,-.15);pe(X,8493738,.066,-.263,.14,.175,.167,.21,-.82,0,.17),Ut(X),X.add(ve);let B=0,K=[],fe=0,ge=Math.min(devicePixelRatio,t?1.15:1.55),We=0;function St(){i.setPixelRatio(Math.min(ge,Math.sqrt(215e4/(innerWidth*innerHeight)))),i.setSize(innerWidth,innerHeight,!1),s.aspect=a.aspect=innerWidth/innerHeight,a.updateProjectionMatrix(),s.updateProjectionMatrix()}St(),addEventListener("resize",St);function kt(re,Ve){if(W.event(re,Ve),re.k==="collapse"){let He=(re.house?e.halls:e.huts)[re.hut];for(let ft of[-1,1])W.event({...re,k:"blast",x:He.x+ft*He.w*.57,z:He.z+ft*He.d*.4},Ve)}if(re.k==="blink")for(let He=0;He<=14;He++){let ft=He/14;le.spray(re.x+(re.X-re.x)*ft,re.y+(re.Y-re.y)*ft+.72,re.z+(re.Z-re.z)*ft,He===0||He===14?36:5,3.2,4)}if(re.head&&(re.k==="trooper"||re.i!==Ve))le.spray(re.x,re.y,re.z,21,3.1,5,re.from);else if(["ice","hit","slain","burst","blast"].includes(re.k)){let He=re.k==="blast"||re.k==="burst",ft=He||re.k==="slain";(re.k!=="hit"||re.i!==Ve)&&le.spray(re.x,re.y,re.z,ft?30:9,He?11:ft?6:3,He?1:re.k==="hit"?2:0)}if(re.k==="trooper"&&!re.head&&le.spray(re.x,re.y,re.z,12,3,2),re.k==="fire"||re.k==="squadFire"){let He=new $(re.x,re.y,re.z),ft=new $(re.X,re.Y,re.Z);if(re.i===Ve&&re.k==="fire"){let F=new $(.19,-.19,-.95).applyQuaternion(s.quaternion);He.add(F)}if(re.gun===1){let F=He.distanceTo(ft),$t=Ge(F/790,.065,.51);re.i===Ve&&(B=.86);let yt=gt(r,tt,He.toArray(),ft.toArray(),.025);K.push({m:yt,t:$t,a:He,b:ft,life:$t,length:F})}else{let F=gt(r,tt,He.toArray(),ft.toArray(),.016);K.push({m:F,t:.061,first:!0})}}}function st(re,Ve,He,ft){let F=re.players[Ve],$t=Ln(re,F),yt=ur(F),pt=!F.knife&&(He.zoom??F.aim)&&!F.climb&&!F.reload&&!F.dead&&re.time>=0,Re=F.shot*8,Qt=F.ir||F.thermal&&pt&&yt===1,et=F.superScope&&F.longZoom&&yt===1;B=Math.max(0,B-ft);let ot=yt===1&&!F.knife?Math.sin(Ee*Ge((.61-B)/.44,0,1)):0;if(r.fog.density=Qt?.0015:pt&&yt===1?et?.00185:.0027:[.005,.006,.006][re.map],++fe%100===0){let O=performance.now();We&&O-We>2650&&ge>.8&&(ge=Math.max(.79,ge-.2),St()),We=O}s.fov+=((pt?et?4.95:Kt[yt].zoom*(F.build?.[yt]&1?.73:1):F.tank?64:70)-s.fov)*Math.min(1,ft*20),s.updateProjectionMatrix();let z=O=>O.dead?2.8-O.dead+(re.ending||0):0,P=z(F),ee=gi((P-.09)/.78),we=F.dead?0:Math.sin(Ee*F.hit/.28);s.position.set(F.x,F.y+((F.dead?1.55:wt(F)-F.y)+.017*Math.sin(F.walk))*(1-ee)+.38*ee,F.z),s.rotation.set((F.dead?F.pitch:He.pitch)*(1-ee)+Re*(F.tank?.048:yt===1?et?.014:.031:.015)+ot*.006+we*.032+ee*.14,-(F.dead?F.yaw:He.yaw),-.76*ee+.023*we,"YXZ");let me=Math.max(0,-re.time*10),Te=me>0,Pe=kr(F);s.position.x=Pe.x,s.position.z=Pe.z,s.position.y+=me,s.rotation.z-=.18*(F.lean||0),Te&&(s.rotation.x-=.51*gi(me/7),s.rotation.z=.045*Math.sin(re.time*3));let he=s.position.clone(),de=F.air?15:F.tank?11.9:F.ride>=0?7.7:5.9,Ae=!!He.third&&!pt&&!F.dead&&A(s,He.yaw,s.rotation.x,de,de*.275,de*.265,(O,j,ue)=>{if(Math.abs(O)>re.span||Math.abs(ue)>Yn||j<it(O,ue,re.map)+.19)return!1;let xe=O-he.x,Me=j-he.y,Le=ue-he.z,Qe=Math.hypot(xe,Me,Le);return bi(re,he.x,he.y,he.z,xe/Qe,Me/Qe,Le/Qe,Qe,.21)>=Qe},ft,Math.max(8,Math.min(55,te(F,$t))));p.visible=Te&&!Ae,p.rotation.z=.042*Math.sin(re.time*3),_.visible=!Ae&&!F.dead&&F.ride<0&&!F.prone&&!F.climb&&s.rotation.x<-.5,_.position.set(F.x,F.y+me,F.z),_.rotation.y=-He.yaw,_.scale.y=F.low?.46:1;for(let O of[-1,1])_[O].rotation.x=Te?.48+O*.12:O*Math.sin(F.walk)*.39+.08;let V=Qt&&!F.ir?{...F,ir:1}:F;J.draw(re,V,$t),g.value=F.blend||0,W.draw(ft,re),S(re,Ve),u.visible=!!u.material.map.image,u.position.copy(s.position),le.draw(re,ft),Z(re,F,le),w(re,Ve,Ae,ft,i,le.spray);for(let O of re.vehicles)if(O.type==="heli"&&O.jam>0&&O.jam>re.time){let j=3-(O.jam-re.time);for(let ue of[-1,1])for(let xe=0;xe<5;xe++){let Me=j-xe*.09;if(Me<0||Me>2.56)continue;let Le=O.fxYaw+ue*(.51+xe*.39),Qe=(1-Math.exp(-Me*1.45))*(12+xe*1.75),Se=O.fxX+Math.sin(Le)*Qe,Ze=O.fxZ-Math.cos(Le)*Qe,nt=O.fxY+(.71+xe)*Me-5.44*Me*Me;nt>0&&(le.spray(Se,nt,Ze,5,1.34,1),le.spray(Se,nt,Ze,2,1.26,3),le.flare(Se,nt,Ze,1-Me*.31))}}v(re.bear);for(let O of re.players){let j=m[O.i],ue=E[O.i];if(ue.visible=O.i!==Ve&&!O.dead&&!O.off&&ze(Ve,O.i),ue.position.set(O.x,me+wt(O)+(O.ride>=0?2:.86),O.z),j.flag.visible=!1,j.chute.visible=Te,j.chute.rotation.z=.08*Math.sin(re.time*3+O.i),O.i===Ve&&!Ae||O.off){j.visible=!1;continue}let xe=z(O),Me=gi(xe/.34),Le=gi((xe-.21)/.58),Qe=gi((xe-.82)/.31),Se=O.dead?0:Math.sin(O.hit/.28*Ee),Ze=O.life%2?-1:1;j.visible=!O.tank&&!O.air&&(!O.dead||!O.fellFromAir&&xe<2.29),j.position.set(O.x,O.y+me+(O.ride>=0?.39:0)+.29*Le+.12*Math.sin(Ee*Qe),O.z),j.rotation.set(1.43*Le-.13*Math.sin(Ee*Qe),-O.yaw,Ze*(.16*Le+.09*Se),"YXZ"),j.scale.setScalar(1-gi((xe-1.77)/.52)),j.scale.y*=O.low?.52:O.ride>=0?.73:1-.33*Me*(1-Le),j.chest.rotation.set(.27*Se-.34*(Me-Le)+.14*Le,Ze*.165*Se,Ze*(.22*Me+.11*Se));for(let nt of[-1,1])j[nt].rotation.x=nt*Math.sin(O.walk)*.42*(1-Me)+Me*(.69-.67*Le+nt*.13);if(!O.dead){let nt=O.i===Ve?He.yaw:O.yaw;if(j.rotation.y=-nt,j.chest.rotation.z-=(O.lean||0)*.58,O.prone){j.rotation.x=-Ee/2,j.position.set(O.x-1.43*Math.sin(nt),O.y+.305,O.z+1.43*Math.cos(nt)),j.chest.rotation.x=.086;for(let Ne of[-1,1])j[Ne].rotation.x=.048*Ne*Math.sin(O.walk)}else if(O.ride<0&&(j.chest.rotation.x+=O.pitch*.38+O.shot*.46,O.leap&&(j.chest.rotation.x-=.23,j[1].rotation.x=-.72,j[-1].rotation.x=.48),Te))for(let Ne of[-1,1])j[Ne].rotation.x=.52+Ne*.12}xe>.71&&j.landed!==O.life&&!O.fellFromAir&&(j.landed=O.life,le.spray(O.x,O.y+.24,O.z,20,3.4,0))}M.forEach((O,j)=>{let ue=re.vehicles[j];O.visible=!ue.respawn&&(Ae||ue.driver!==Ve),O.position.set(ue.x,ue.y,ue.z),O.rotation.y=-ue.yaw,O.turret&&(O.turret.rotation.y=ue.driver>=0?ue.yaw-re.players[ue.driver].yaw:0,O.gun.rotation.x=ue.driver>=0?Ge(re.players[ue.driver].pitch,-.38,.78):0),O.rotor&&(O.rotor.rotation.y+=ft*(ue.driver<0&&!ue.patrol?.16:21),O.tail.rotation.x+=ft*27)}),C.forEach((O,j)=>{let ue=j?M[j-1]:m[$t.i];O.visible=ue.visible,O.position.set(ue.position.x,(j?it(ue.position.x,ue.position.z,re.map):$t.y)+.044,ue.position.z),O.rotation.z=ue.rotation.y}),(R(re,V,$t,ft)||$t===F)&&(C[0].visible=!1);for(let O=0;O<D.length;O++)D[O].visible=!re.med[O].cool;G.forEach(({m:O,pack:j,frag:ue,led:xe},Me)=>{let Le=re.bombs[Me];if(O.visible=!!Le,!Le)return;j.visible=Le.sticky,ue.visible=!Le.sticky,O.position.set(Le.x,Le.y,Le.z);let Qe=re.vehicles[Le.mount];O.rotation.set(Qe?Ee/2:Le.rest?0:re.time*9,Qe?-Qe.yaw+Math.atan2(Le.u,Le.w):0,0,"YXZ"),xe.scale.setScalar(.049+.019*Math.cos(re.time*19)),xe.material=F.ir?U:as.get(tt)}),H.forEach((O,j)=>{let ue=re.traps[j];if(O.visible=!!ue,ue){let xe=re.doors[ue.door];O.position.set(ue.x,ue.y,ue.z),O.scale.set(xe&&xe.w<1?1.4:1,1,xe&&xe.d<1?1.4:1),O.children[0].material=F.ir?N:as.get(ye),O.children[1].material=F.ir?U:as.get(ue.i===Ve?tt:dt)}}),Ie.position.copy(s.position);for(let O=0;O<ce.length;O+=3)ce[O]+=ft*.89,ce[O+1]-=ft*2.2,ce[O]>28&&(ce[O]=-28),ce[O+1]<-28&&(ce[O+1]=28);if(se.attributes.position.needsUpdate=!0,K=K.filter(O=>{if(O.a){let j=Ge(1-O.t/O.life+.05,0,1),ue=Math.max(0,j-.13);O.m.position.lerpVectors(O.a,O.b,(j+ue)*.5),O.m.scale.y=O.length*(j-ue)}return O.first?(O.first=!1,!0):(O.t-=ft)>0?!0:(r.remove(O.m),!1)}),y[0].visible=F.ride>=0&&!F.air&&!F.tank&&!pt,y[1].visible=F.air&&!pt,y[2].visible=F.tank,y[2].barrel.visible=!pt,y[2].barrel.position.z=Re*.23,y[2].position.y=Re*.016+Math.sin(re.time*18)*(re.vehicles[F.ride]?.speed||0)*23e-5,Ae||Te)for(let O of y)O.visible=!1;if(f+=(Math.min(1,Math.hypot(He.s||0,He.m||0))*(He.run?1.75:1)-f)*Math.min(1,ft*10),X.visible=F.knife&&!Ae&&!Te&&!F.dead&&!F.climb,X.visible){let O=Math.sin(Ee*F.swing/.39);X.position.set(.24-.29*O,-.154+.051*O+.01*Math.sin(F.walk),-.56-.32*O),X.rotation.set(-.36-O*.88,.21,-.24+.83*O)}x.forEach(O=>{let j=O.slot;if(O.visible=!F.knife&&!Ae&&!Te&&j===yt&&!F.dead&&!F.climb&&!(pt&&j===1),!O.visible)return;let ue=Math.sin(Ee*F.reload/Kt[yt].load);if(O.position.set(pt?0:.273+.012*Math.sin(F.walk/2),pt?j===5?-.12:-.174:(j===1||j===5?-.344:-.301)+.009*Math.sin(F.walk)-.25*ue,(pt?-.33:j===1?-.52:-.411)+.049*Re),O.rotation.set((pt?0:.056)+Re*.088-ue*.26,pt?0:.141+.24*ue,(pt?0:.028)-ue*.93),u_(O,yt,F,ft,En(re,F)),j===1&&(O.rotation.z-=ot*.18,O.position.z+=ot*.072),yt===7){O.position.set(0,pt?-.174:-.311-.34*Ge((F.cd-.35)/.48,0,1)-ue*.17,pt?-.38:-.49+Re*.093),O.rotation.set(Re*.094,0,0);return}pt||(O.position.y+=.005*Math.sin(re.time*2.55)+.014*f*Math.sin(F.walk*2)+.31*ue-.21*gi((-He.pitch-.58)/.64),O.position.x+=.027*f*Math.cos(F.walk)-.18*ue,O.rotation.z+=.032*f*Math.cos(F.walk)+.16*(F.lean||0))}),ke.visible=!F.knife&&!Ae&&!Te&&Re>.59&&!pt&&!F.tank&&!F.air&&!F.dead,ke.visible&&(ke.scale.setScalar(yt===7?.32:.124),ke.position.set(yt===7?0:.113,yt===7?-.267:-.236,yt===7?-2.15:-1.47),ke.rotation.z=Math.random()*Ee),!Hn(re,F)&&(T.draw(re.vehicles[F.ride],F.ride>=0&&!pt&&!Ae,ft,s.aspect),i.clear(),i.render(r,s),i.clearDepth(),i.render(o,a))}return{event:kt,draw:st,dispose(){removeEventListener("resize",St),c.shadow.dispose(),T.dispose(),W.dispose(),J.dispose(),N.dispose(),U.dispose();for(let re of[r,o])re.traverse(Ve=>{Ve.geometry&&![...wc.values()].includes(Ve.geometry)&&Ve.geometry.dispose(),Ve.material&&(Ve.material.map?.dispose(),Ve.material.dispose())});u.userData.surfaces.dispose(),as.clear(),i.renderLists.dispose()}}}function m_(n){let e=je(n),t=je(e);Tt(t,fn,0,1.96,0,.98,1.12,.72),Tt(t,10206933,0,1.92,-.24,.76,.86,.57),Tt(t,fn,0,2.84,-.23,.74,.74,.66),Tt(t,2639713,0,2.88,-.71,.53,.42,.28),Tt(t,ye,0,2.66,-.85,.37,.23,.16);for(let i of[-1,1]){Tt(t,tt,i*.227,2.97,-.957,.116,.054,.049,0,0,i*.28),ha(t,Zt,i*.68,3.41,-.1,.18,.78,.18,0,0,-i*.54),ha(t,fn,i*.198,2.69,-1,.076,.21,.071,Ee),Tt(t,fn,i*.222,3.12,-.91,.292,.078,.106,0,0,i*.22);let r=je(e,i*.85,2.41,-.07),s=je(e,i*.45,1.13,0);Tt(r,fn,.18*i,-.33,0,.47,.72,.47,0,0,i*.34),Tt(r,fn,.29*i,-.98,-.21,.45,.59,.47,.3),Tt(r,4350329,.28*i,-1.4,-.36,.32,.32,.37);for(let o=0;o<4;o++)dn(r,"peak",fn,i*.56,-.41-o*.24,-.1,.19,.52,.26,0,0,Ee+i*.36);Tt(s,Zt,0,-.38,0,.36,.7,.38),Tt(s,4809337,0,-.92,-.14,.4,.24,.53),Ut(s),Ut(r),e["arm"+i]=r,e["leg"+i]=s}return Ut(t),e}function g_(n,e,t,i){let r=n.doors.map(v=>{let M=je(e,v.x,v.base,v.z);v.d>v.w&&(M.rotation.y=Ee/2),q(M,2704216,0,1.5,0,4,3,.46);for(let x of[-1,1]){for(let y=0;y<10;y++)q(M,Ce,0,.14+.29*y,x*.24,3.92,.21,.06);q(M,dt,0,1.53,x*.28,3.97,.46,.09);for(let y=-1;y<=1;y++)q(M,Zt,y*.54,1.54,x*.34,.21,.45,.05,0,0,-.36);q(M,ye,1.36*x,1.52,x*.34,.44,.76,.09),q(M,tt,1.36*x,1.68,x*.41,.29,.21,.07)}return Ut(M).castShadow=!1,M}),s=n.caves[1];for(let v of[-1,1]){let M=je(e,s.x,4.98,s.z+v*(s.d+.3));q(M,ye,0,0,0,2.44,1.71,.26);for(let x of[-1,1])q(M,tt,x*.27,.28,0,.14,.8,.34,0,0,-x*.76),ha(M,fn,x*.9,.47,0,.19,1.42,.21,0,0,-x*.32);q(M,tt,0,-.35,0,.14,.77,.34),Ut(M)}let o=m_(e),a=je(e);Je(a,16760631,0,0,0,.29,.28,.29,0,0,Ee/2),q(a,16762188,0,.11,-.41,.26,.18,.53),q(a,ye,0,.21,-.32,.16,.02,.16),Ac(a,tt,0,0,.34,.27,.27,.27,0,Ee/2);let l=Ac(a,tt,0,0,0,1.24,1.24,.38,Ee/2),c=new qt({color:16733975,fog:!1}),h=new qt({color:12972285,transparent:!0,opacity:.115,depthWrite:!1}),d=new qt({transparent:!0,opacity:.31,depthWrite:!1});d.onBeforeCompile=v=>{v.vertexShader=`varying vec3 panel;
`+v.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
panel=position;`),v.fragmentShader=`varying vec3 panel;
`+v.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
   vec2 p=floor((panel.xy+panel.z*vec2(.57,.72))*23.)*.72;
   float m=sin(p.x+sin(p.y*1.7))+cos(p.y+cos(p.x*2.));
   diffuseColor.rgb=m<-.93?vec3(.16,.24,.32):m<.36?vec3(.47,.61,.71):vec3(.85,.93,.99);`)};let u=Je(e,dt,0,0,0,.044,5.35,.044);function m(v,M){v.special!==M&&(v.special=M,v.traverse(x=>{x.isMesh&&(x.normalMat??(x.normalMat=x.material),x.material=M||x.normalMat)}))}return(v,M,x,y)=>{let S=v.whistle;if(a.visible=S.owner===-1,a.visible&&(a.position.set(S.x,S.y+1.22+.13*Math.sin(v.time*3),S.z),a.rotation.y=v.time*1.8,l.rotation.x=Ee/2+.3*Math.sin(v.time*3)),r.forEach((p,_)=>{p.position.y+=(v.doors[_].base+(v.doors[_].open?3.05:0)-p.position.y)*Math.min(1,y*18),p.visible=!v.doors[_].broken&&p.position.y<v.doors[_].base+2.94}),o.visible=!!v.yeti,v.yeti){let p=v.yeti,_=p.fall?1.15-p.fall:0,f=gi(_/.74);o.position.set(p.x,p.y+.057*Math.sin(p.walk*2)+.65*f,p.z),o.rotation.set(f*1.48+p.hit*.63,-p.yaw,.13*f,"YXZ"),o.scale.setScalar(1-gi((_-.78)/.37));for(let g of[-1,1])o["leg"+g].rotation.x=g*.62*Math.sin(p.walk),o["arm"+g].rotation.x=p.swing?1.3+1.23*Math.sin(Ee*(1-p.swing/.67)):p.cd>.96?1.6*(p.cd-.96)/.29:-g*.62*Math.sin(p.walk)+.32}let A=M.climb?.rope?M.climb:x.climb?.rope?x.climb:null;u.visible=!!A,A&&(u.scale.y=v.roofs[A.n].h+.8,u.position.set(A.x+.41,u.scale.y/2,A.z));let T=zr(M,x);for(let p of v.players){let _=!ze(p.i,M.i)&&zr(M,p);m(t[p.i],M.ir&&!ze(p.i,M.i)?c:_?p.blend>=1?d:h:null)}return m(o,M.ir||v.yeti?.hit>.135?c:null),i.forEach((p,_)=>m(p,M.ir&&(v.vehicles[_].driver>=0||v.vehicles[_].patrol)?c:null)),T}}function x_(n,e,t,i){let r=[],s=[],o=137+t.map*11,a=()=>(o=Math.imul(o,1664525)+1013904223>>>0)/4294967296,l=[5465210,5464950,6649742,4280679,8885930],c=[3178394,2135988,4750230,6527152,3167088],h=[14479615,16121087,13229807,10864863],d=[1981268,2378080,2315633,1060427],u=A=>A[Math.floor(a()*A.length)];function m(A,T,p,_){let f=new rt(_===c?2389401:_===d?1458535:8950426);for(let g of[A,T,p])r.push(...g),s.push(f.r,f.g,f.b)}function v(A,T,p,_,f){a()>.5?(m(A,T,p,f),m(A,p,_,f)):(m(A,T,_,f),m(_,T,p,f))}for(let A of t.caves){let b=function(R){let L=Math.abs(R)/_,C=10+14*(1-L),D=Math.abs(R)<5,N=f-.35+a()*.77,U=(se,ce)=>[T+se*g,ce,p+R],G=5.58+a()*.25,H=(D?9.26:5.58)+a()*.25;return[U(-G,-1),U(-G,2.3+a()*.8),U(-G+.8+a()*.7,4.72+a()*.4),U(-2,5.55+a()*.4),U(1,5.8+a()*.27),U(H-1.5,4.64+a()*.73),U(H,2.65+a()*.53),U(H,-1),U(N,-3),U(N,4.5+a()*2.2),U(N-1.4,C*.68+a()*2),U(N*.56,C*.86+a()*2.3),U(-1.5+3*a(),C+a()*2),U(-N*.57,C*.81+a()*2),U(-N+1.7,C*.67+a()*2),U(-N,4.5+a()*2.2),U(-N,-3)]},{x:T,z:p,d:_,w:f,j:g}=A,E=[-_,-_+1.6,-_+4,-10,-7,-5.1,-4.9,-2,1,3,4.9,5.1,8,11,_-3,_-1.3,_],w;for(let R of E){let L=b(R);if(w)for(let C=0;C<16;C++){let D=C<7?C===0||C===6?c:d:C>=10&&C<=13?h:l;v(w[C],w[C+1],L[C+1],L[C],D)}if(Math.abs(R)===_){let C=Math.sign(R);for(let[D,N,U,G,H]of[[0,1,15,16,l],[1,2,14,15,c],[2,3,13,14,c],[3,4,12,13,c],[4,5,11,12,c],[5,6,10,11,c],[6,7,8,9,l]])v(L[D],L[N],L[U],L[G],H);m(L[6],L[9],L[10],c);for(let D=-4;D<=4;D+=.57){let N=.34+a()*1.04;dn(e,"peak",9366271,T+D,5.76-.044*D*D-N*.48,p+R,.17,N,.15,Ee)}for(let D of[-1,1]){q(e,ye,T+D*5.01,1.14,p+R+C*.54,.22,2.4,.22),q(e,dt,T+D*5.01,.92,p+R+C*.54,.246,.26,.25),q(e,4648959,T+D*5.01,2.11,p+R+C*.54,.3,.86,.31);for(let N=0;N<4;N++)dn(e,"puff",fn,T+D*(6.5+N*1.89),.18,p+R+C*.34,1.8,.41+a()*.6,1.2);for(let N=0;N<3;N++)dn(e,"puff",fn,T+D*(1+N*2.55),L[12+D*N][1]-.47,p+R,2.3,.7,1.5)}}w=L}for(let R of[-1,1]){let L=T+R*4.25,C=p+R*_*.48;q(e,3297386,L,1.13,C,2.87,2.28,3.72);for(let D=0;D<6;D++)dn(e,"puff",u(c),L+a()*.64-.32,1.13+a()*.53,C+a()-.5,1.62,1.55,1.96,a()*.25,a()*.33);dn(e,"puff",9620447,L,2.54,C,1.42,.4,1.72,0,.09);for(let D of[-_+5.8,-3.1,2.1,_-4.1]){let N=Math.abs(D)<5&&R===g?9:5.33;for(let U=0;U<4;U++){let G=.54+a()*1.96;dn(e,"peak",U%2?5693167:4687295,T+R*(N-.28),G*.38,p+D+U*.35,.29,G,.29,0,.3,R*.23)}}for(let D=0;D<7;D++)q(e,6351610,T+R*2.1,.018,p+(D-3)*_*.28,.13,.025,.77)}}let M=new Vt;M.setAttribute("position",new xt(r,3)),M.setAttribute("color",new xt(s,3));let x=_u(M);x.computeVertexNormals();let y=new ti({side:on,vertexColors:!0});i(y,"ridge");let S=new Nt(x,y);S.castShadow=S.receiveShadow=!0,n.add(S)}function gi(n){return n=Ge(n,0,1),n*n*(3-2*n)}function y_(n){let t=new Float32Array(660),i=new Float32Array(660);t.fill(-999);let r=new Vt;r.setAttribute("position",new sn(t,3)),r.setAttribute("color",new sn(i,3));let s=new Bi(r,new Ar({vertexColors:!0,size:.16,transparent:!0,opacity:.93,depthWrite:!1}));s.frustumCulled=!1,n.add(s);let o=0,a=Array.from({length:220},()=>({t:0}));function l(A,T,p,_,f,g,b=0){for(let E=0;E<_;E++){let w=o++%220,R=a[w],L=Math.random()*Ee*2,C=f*(.27+.73*Math.random());t.set([A,T,p],3*w),R.x=Math.sin(L)*C,R.z=Math.cos(L)*C,R.y=(Math.random()-.1)*f,R.t=g===3?.42:g===2?.18:.32+Math.random()*.41,R.g=g===3?-1:12,g===5&&(R.x=R.x*.45-Math.sin(b)*C,R.z=R.z*.45+Math.cos(b)*C,R.y=1.2+Math.random()*2.3,R.t=.21+Math.random()*.23,R.g=17),i.set(g===5?[E%3?.56:.24,.002,.009]:g===4?[.05,.8,1]:g===3?[.7,.79,.9]:g===0?[.74,1,1]:E%3?[1,.43,.04]:[1,1,.68],3*w)}}let c=new Vt,h=new Float32Array(60),d=new Float32Array(20);c.setAttribute("position",new sn(h,3)),c.setAttribute("power",new sn(d,1));let u=new Bi(c,new mn({blending:ar,transparent:!0,depthWrite:!1,vertexShader:`attribute float power;varying float strength;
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
   }`}));u.frustumCulled=!1,u.visible=!1,n.add(u);let m=0;function v(A,T,p,_){h.set([A,T,p],m*3),d[m++]=_,c.attributes.position.needsUpdate=c.attributes.power.needsUpdate=!0,c.setDrawRange(0,m),u.visible=!0}let M=Array.from({length:6},()=>Tt(n,tt,0,0,0,.31,.31,.31)),x=Array.from({length:6},()=>{let A=je(n);Je(A,ye,0,0,0,.2,1.96,.2),ha(A,dt,0,-1.24,0,.21,.58,.21,Math.PI),Je(A,tt,0,.76,0,.215,.18,.215),ha(A,tt,0,2.6,0,.17,3.2,.17);for(let T=0;T<2;T++)q(A,Ce,0,.78,0,.85,.46,.065,0,T*Math.PI/2);return Ut(A),A}),y=Array.from({length:12},()=>{let A=new Nt(new Kr(.92,1,40),new qt({color:16740898,transparent:!0,depthWrite:!1,side:on}));return n.add(A),A.rotation.x=-Math.PI/2,A}),S=[0,1].map(()=>{let A=je(n),T=new Nt(new Jr(ri,ri,43,60,1,!0),new qt({transparent:!0,depthWrite:!1,side:on,color:7724799}));A.add(T),T.position.y=18;let p=Ac(A,tt,0,.56,0,1,1,1,Ee/2);p.geometry=new Ws(ri,.11,5,72);let _=new Vt,f=new Float32Array(5400);for(let b=0;b<f.length;b+=3){let E=Math.random()*Ee*2,w=Math.sqrt(Math.random())*ri;f[b]=w*Math.sin(E),f[b+1]=Math.random()*44-4,f[b+2]=w*Math.cos(E)}_.setAttribute("position",new sn(f,3));let g=new Bi(_,new Ar({color:12516095,size:.31,transparent:!0,depthWrite:!1}));return A.add(g),{root:A,squall:g,band:T,rim:p,points:f}});return{spray:l,flare:v,draw(A,T){m=0,u.visible=!1;let p=0,_=0;for(let f of A.barrages)for(let g of f.shots){let b=g.at-A.time;if(b<=0)continue;let E=y[_++];if(E.visible=!0,E.position.set(g.x,g.y+.09,g.z),E.scale.setScalar(Math.max(.8,Math.min(3,b*2.4))),E.material.opacity=.56+.27*Math.sin(b*9),b>1.12)continue;let w=x[p++],R=f.i?-1:1;w.visible=!0,w.position.set(g.x+b*12*R,g.y+1.3+b*58,g.z+b*8),w.rotation.set(.137,0,-R*.204),l(w.position.x,w.position.y+2,w.position.z,3,1.3,3)}for(;p<x.length;p++)x[p].visible=!1;for(;_<y.length;_++)y[_].visible=!1;M.forEach((f,g)=>{let b=A.rockets[g];f.visible=!!b,b&&(f.position.set(b.x,b.y,b.z),l(b.x,b.y,b.z,4,1.25,3))}),S.forEach(({root:f,squall:g,band:b,rim:E,points:w},R)=>{let L=A.storms[R];if(f.visible=!!L,!L)return;f.position.set(L.x,L.y,L.z);let C=L.timer>0?.18:.95,D=gi((L.timer+4)/.54);E.position.y=.53+.3*Math.sin(A.time*7),b.material.opacity=(C*.58+.035*Math.sin(A.time*9))*D,g.rotation.y+=T*(.62+C*2.5),g.material.opacity=C*D;for(let N=1;N<w.length;N+=3)w[N]-=T*(8+C*37),w[N]<-4&&(w[N]+=44);g.geometry.attributes.position.needsUpdate=!0}),a.forEach((f,g)=>{f.t<=0||(f.t-=T,f.y-=T*f.g,t[g*3]+=f.x*T,t[g*3+1]+=f.y*T,t[g*3+2]+=f.z*T,f.t<=0&&(t[g*3+1]=-999))}),r.attributes.position.needsUpdate=r.attributes.color.needsUpdate=!0}}}var wu=Gp(),Q=n=>document.getElementById(n),si=!1,an=0,Yi=0,be=0,_t,tn=!1,Rn=!1,pn=!1,k,hs,oi=!1,Cc,pa=0,cs=0,Tu=0,Rc=0,Xi=0,co=0,ua=0,bm=0,Sm,uo=!0,yn,fa,ai,bu,vi=0;function Lc(n,e){try{return e!==void 0&&localStorage.setItem("whiteout-"+n,String(e)),localStorage.getItem("whiteout-"+n)}catch{return null}}var Or=Number(Lc("level"))||0;lo[Or]||(Or=0);function Am(){return ht("difficulty","Bot difficulty <span>"+lo[Or].name+" &nbsp; \u203A</span>","difficulty")}function Em(){Or=(Or+1)%lo.length,Lc("level",Or)}var Zi=!1,Au=0,ma=rm(),Li=!1,fo=()=>Rn&&!pn&&!Zi&&!Li;function qi(n){let e=Q("network");if(!n){Zi&&(Xn.clear(),cs=pa=0,Cc=performance.now()),Zi=!1,e.hidden=!0;return}if(Zi&&Q("netTitle").textContent===n)return;us(),Zi=!0,Xn.clear(),ai&&(ai.gain.value=0),document.exitPointerLock?.(),e.hidden=!1,Q("netTitle").textContent=n;let t=!be&&_t?.url;Q("netHint").textContent=be?"Keep both game tabs in front. The host must keep this room open.":(Rn?"Your score and positions are saved in this tab. ":"")+"Keep this tab open. Your friend can reopen the original invite and tap Join match.",Q("netAction").hidden=!be&&!t,Q("netAction").textContent=be?"Retry connection":"Copy same invite",Q("netAction").onclick=async()=>{if(be){location.reload();return}if(!_t)return;let i=Kn.unlocked?Kn.guestURL():_t.url;try{await navigator.clipboard.writeText(i),Q("netAction").textContent="Copied!"}catch{prompt("Copy this invite",i)}},Q("netLeave").onclick=Jn}var Xn=sm(fo,fr,Dc,Pu),Fe=Xn.state;mp(Fe,"whiteout",fo,At);function Cm(n){Fe.rightStick=n,Q("touch").classList.toggle("mirror",n)}Cm(Lc("stick")==="right");function At(n){Q("notice").textContent=n,clearTimeout(Sm),Sm=setTimeout(()=>Q("notice").textContent="",2600)}function mo(){if(!yn){let n=window.AudioContext||window.webkitAudioContext;if(!n)return;yn=new n,bu=yn.createBuffer(1,Math.floor(yn.sampleRate*.55),yn.sampleRate);let e=bu.getChannelData(0);for(let t=0;t<e.length;t++)e[t]=Math.random()*2-1;fa=yn.createOscillator(),fa.type="triangle",ai=yn.createGain(),ai.gain.value=0,fa.connect(ai).connect(yn.destination),fa.start()}yn.resume().catch(()=>{})}function lt(n,e,t,i,r=!1){if(!yn||!uo)return;let s=yn.currentTime,o=yn.createGain(),a=r?yn.createBufferSource():yn.createOscillator();if(r){a.buffer=bu;let l=yn.createBiquadFilter();l.frequency.value=n,l.frequency.exponentialRampToValueAtTime(e,s+t),a.connect(l).connect(o)}else a.frequency.value=n,a.frequency.exponentialRampToValueAtTime(e,s+t),a.connect(o);o.gain.value=i,o.gain.exponentialRampToValueAtTime(1e-4,s+t),o.connect(yn.destination),a.start(),a.stop(s+t)}function Rm(){uo=!uo,Q("audio").textContent="Sound "+(uo?"on":"off"),lt(800,300,.1,.12)}function ht(n,e,t=""){return'<button id="'+n+'" class="'+t+'">'+e+"</button>"}function _i(n,e,t){Q("veil").hidden=!1,Q("panel").innerHTML="<small>Whiteout &nbsp; / &nbsp; Adult Mode</small><h3>"+n+"</h3>"+e,Q("panel").scrollTop=0;for(let[i,r]of Object.entries(t))Q(i)&&(Q(i).onclick=()=>{mo(),r()})}function Jn(){if(us(),wu(yn,null,0),qi(""),Rn=!1,pn=!1,_t?.close(),_t=null,be=0,tn=!1,vi=0,ai&&(ai.gain.value=0),hs?.dispose(),hs=null,k=null,Xn.clear(),document.exitPointerLock?.(),Q("hud").hidden=Q("veil").hidden=!0,Q("home").hidden=!1,Q("panel").replaceChildren(),Kn.active){Kn.entrance();return}history.replaceState(null,"",location.href.split("#")[0])}function Eu(n){if(Kn.active){Jn(),_i("Match interrupted",'<p id="reason"></p>'+ht("retryClub","Back to squad","hot"),{retryClub:Jn}),Q("reason").textContent=n;return}let e=be&&location.hash.match(/^#join=([0-9a-f]{32})$/)?.[1];Jn(),e&&history.replaceState(null,"","#join="+e),_i("Match interrupted",'<p id="reason"></p>'+(e?ht("retry","Retry same invite","hot"):"")+ht("okay","Main menu",e?"flat":"hot"),{retry:()=>Ru(e),okay:Jn}),Q("reason").textContent=n}function Pm(n=Jn){_i("Field manual","<p><b>Air support \xB7 0</b> Pick a patrol centre on the map. A pilot flies your team\u2019s available helicopter there for 30 seconds. It fires in short bursts at exposed opponents. Cover and the launcher counter it. The team can call again after 90 seconds once the helicopter is available. Reinforce (U) still drops three paratroopers.</p><p><b>Demolition \xB7 X</b> Centre artillery on W armories or numbered watch houses. Cracks spread with each hit. Leave before collapse, including if you\u2019re on the roof. The building resets after the respawn delay once clear.</p><p><b>Sniping</b> Choose Lynx 6. Tap Aim or Z, then switch between Thermal and Optical with I or the onscreen button. Find a blue Polar scope on the top floor of either building marked 3. Use Take or E. Zoom switches between 6\xD7 and 16\xD7 with O while aiming. The scope is lost on death. Lynx rounds take time to travel. Lead moving targets at long range.</p><p><b>Covert \xB7 9</b> Equip Knife and move behind an opponent. Fire inside 2.45 m for a silent rear takedown. Other strikes deal 44 damage. Scans and thermal optics can expose you. Tap Rifle or press 9 again to switch back.</p><p><b>Signal flare \xB7 8</b> Aim to mark a location for your team for 12 seconds. The impact deals 28 damage within 4.5 m. The flare recharges in 25 seconds.</p><p><b>Jump \xB7 Space</b> Walk near an edge or window to jump down or vault out. Use E or Climb roof by a watch house wall. A gold ladder marks the top-floor hatch.</p><p><b>Field medicine</b> Wounds leave brief marks. Injured troops seek cover and the medic prioritizes casualties.</p><p><b>Winter patrol</b> You have 125 HP. After 13 seconds without damage, recover 3 HP per second. A field kit heals immediately. A Lynx 6 headshot drops a player on foot even with armour. Spawn shields still protect you.</p><p><b>Damage per body hit</b> Vektor 22 \xB7 Lynx 96 \xB7 Mistral 15 \xB7 Ridge 16 per pellet \xB7 Aurora 51 \xB7 Tempest 20 \xB7 Atlas 79.</p><p><b>Watch houses \xB7 2 and 3</b> The number on the map shows the floors. Open the striped door and follow the gold chevrons up the stairs. Cross the landing to the next flight. Crouch below a window for cover. These houses are reinforced.</p><p><b>Frost vs Ember</b> One host and up to five guests. The lobby alternates teams. Mint diamonds mark teammates and friendly fire is off. Extended matches go to 12 eliminations or 90 seconds at A. Quick matches go to 7 or 60 seconds. Stand inside A on foot to score. Both teams inside stops the clock. Vehicles and reinforcements cannot capture. Voice is team-only with three or more players. In a duel both players can talk. Switch maps in the match setup. Follow the blue cave symbols on your map to find tunnels through the mountains. Each has two exits and a field kit. Try Relaxed in solo training for a slower opponent.</p><p><b>Armories \xB7 W on map</b> Each teal-striped building has two sliding doors. Use E or tap the prompt to open or close. Stand to shoot through the windows, crouch to hide. A green kit behind the partition heals you. Take the Aurora 18 marksman rifle or Tempest 60 machine gun from the blue case. Tap ammo to cycle back to your loot after the shotgun. Your original class skill stays with you. Weapon cases restock in 30 seconds.</p><p><b>Demolition</b> A planted C4, two direct tank shells or eight Atlas hits bring down an armory. Grenades and artillery also damage it. The roof and walls rebuild once the rubble is clear. Climbable bunkers and towers are reinforced.</p><p><b>Atlas 12 \xB7 G on map</b> Look left of spawn near the sled or in the inner bunkers for the gold case. Take it with E, then use Y or Mount to brace it. Fire either button. Press Y or Pack before moving. You can carry it up ladders. Cases restock in 45 seconds.</p><p><b>Flares \xB7 B</b> Each helicopter carries one set until it is destroyed and rebuilt. Tap Flares on a missile warning to divert incoming rockets and break locks for 3 seconds.</p><p><b>View \xB7 K</b> Switch between first and third person. Aim to use your sights. Hold comma or period to lean around a corner. L toggles prone for a steady shot. On touch, tap 1P or 3P, the lean arrows or Prone. Tap again to cancel.</p><p><b>WASD</b> move \xB7 Shift sprint \xB7 C crouch \xB7 T map \xB7 M voice \xB7 P menu. Click to aim with your mouse. Left click or F fires. Right click or Z zooms. R reloads.</p><p><b>E</b> operates striped bunker doors, orange ladders and vehicles. E also returns you to the ladder from a roof. The helicopter climbs automatically. Exit over open ground.</p><p><b>1\u20134</b> switch weapon. B uses its skill. Rifle rushes, sniper rappels within 12 m of a bunker, tower or crane, SMG camouflages until hit or firing, shotgun grants armour. I or IR activates infrared for 9 seconds. Spot warm targets and devices, plus enemy boot prints within 36 m. Yellow prints cool to red, then fade after 10 seconds. Walls and active whiteouts block the view.</p><p><b>Climb \xB7 E</b> Walk within 6 m of a bunker, signal tower (\u271B) or orange crane (C). Tap Climb once. You automatically line up and go up. Tap Descend anywhere on top. The Lynx extends the range to 12 m with B or Rappel, even beside a door. Try the practice button in the solo pause menu.</p><p><b>Drift Terminal \xB7 C</b> The four orange cranes have ladders on both sides and a guarded platform above the cab. Crouch behind the ledge and stand to shoot. The signal towers on all three maps work the same way.</p><p><b>Lynx 6 \xB7 Snow camo</b> Stand still outdoors or on a snowy roof for 1.25 seconds. Your rifle turns white. Stay scoped to watch the approaches. Movement, reloading, firing or damage breaks cover. Enemies within 6 m, infrared and tracking beacons can spot you.</p><p><b>Grenade \xB7 6</b> Throw along your aim. Aim higher for distance. It explodes on contact with a rival or vehicle, or after 1.8s. A wall can shield you from the blast.</p><p><b>C4 \xB7 7</b> Face a tank, helicopter or sled and throw from close range. Check for the vehicle name on Detonate. Tap again or press 7 to destroy it, even after it moves. You can also stick C4 to the ground or a wall and wait for a rival. Charges disappear when you die. Green + restores your two grenades and one C4.</p><p><b>G or Kit</b> cycles devices. Use Q or tap the device name to place one at your feet. Devices arm in 1.2s and last up to 75s. Only you see the blue diamond. Rivals can spot the small device on the ground, find it with IR or shoot it. Green + refills your kit and health.</p><p><b>Arc snare</b> Within 3.6 m, deals 58 damage before armour and slows for 3.2s. Place it beyond a doorway.<br><b>Tracker beacon</b> Within 9 m, deals 12 damage and reveals the enemy on your map for 9s.<br><b>Ice trap</b> Deals 24 damage and freezes movement for 3s within 3.6 m.<br><b>Echo decoy</b> Mimics gunfire on enemy radar with a red dot every 3s. Place it and move away. It can distract the solo bot.<br><b>Door charge</b> Rig a closed striped door for 70 damage. Leave by the other exit.</p><p><b>Voice chat</b> To opt in, tap Mic off or press M and allow microphone access. Speak in turn. You shows your input and the second meter shows incoming audio. Tap Enable audio if prompted. Tap Voice live or press M to mute. After a reconnect, both players must opt in again.</p><p><b>Polar bear</b> A roaming bear occasionally leaves a cave. Gunfire draws it toward either team. Its swipe slows and takes up to 15 HP, but cannot eliminate you. Shoot to scare it away or climb to safety.</p><p><b>Secret whistle</b> Search the outer valley or ridge. A gold star appears nearby. Walk over the whistle, then press H to send the Abominable Snowman after your rival. It emerges from the gold Y cave every time. Shoot it for 120 damage or sidestep its raised arms.</p><p><b>Blink \xB7 J</b> On foot, tap Blink or press J to teleport up to 24 metres in your movement direction. Stand still to jump forward. If blocked, it searches nearby for a clear landing. It clears ice and snares, works in a whiteout and leaves a brief blue trail. Recharges in 30 seconds.</p><p><b>Armour</b> The tank is on the T pad to the left of spawn, past the sled. Board using E or Ride. Aim to steer, zoom with Z or Aim, and fire the main gun with either Fire button. Tank hull 480 HP, helicopter 320, sled 100. Hull absorbs damage first. Destruction eliminates the driver. Pad timers are 60, 45 and 30 seconds respectively, independent of respawns.</p><p><b>Reinforce \xB7 U</b> Tap the map to select a drop zone for three allies. They have 110 HP each and serve for 80 seconds. Only player eliminations score. Tap Orders or U again. Cover holds a point. Attack sends the rifleman and flanker forward. Pick the position on the map. Protect escorts you. Medic calls the green cross to you for 14 HP per second after 1.5 seconds out of fire. Stay close and on foot. The medic also seeks injured teammates. The team shares a 90-second cooldown.</p><p><b>Napalm \xB7 N</b> Earn a charge at four eliminations in a row. Draw up to 60 m on the map with your finger or mouse. Tap for a straight 34 m line. After 2.4 seconds it burns for 9 seconds. Escape sideways, use Blink or take shelter. Try it in the solo pause menu.</p><p><b>Artillery \xB7 X</b> Each player starts with six missiles in one salvo. Tap Artillery or press X for a snapshot of the opponent. Drag the orange circle to aim or use the arrow keys. Tap Fire 6 missiles or press Enter. The match keeps running. Your marker refreshes on reopening after 15s. The first missile lands 3.2s after launch. Move out of the circle or shelter in a bunker or cave. Artillery recharges in 75s per team.</p><p><b>Blizzard strike \xB7 V</b> Earn a strike every three eliminations in a row. One charge can be saved through a respawn. Press V or tap Blizzard to mark the enemy\u2019s current location. The storm hits after 3 seconds and follows anyone caught for up to 2 seconds. It blinds the target for up to 4 seconds, including infrared and radar. Try the escape drill in the solo pause menu. Leave the 16 m circle or get under a bunker or cave roof.</p><p><b>Frostbite \xB7 5</b> On foot, press 5 or tap Launcher when the helicopter takes off. Keep it in the crosshairs and hold Fire through lock. Two direct hits bring down a fresh helicopter. Press 5 again to switch back. If you\u2019re flying, break sight behind a peak or land over clear snow with E.</p><p><b>Touch</b> Hold either Fire button and drag to aim. In the pause menu, tap Move stick to change sides. With the stick on the right, drag left to look. Tap the weapon to switch and Kit to change devices. Tap the device to deploy it. Use handles doors, loot, ladders and vehicles.</p>"+ht("back","Back","hot"),{back:n})}function yi(){let n=Kt.slice(0,4).map((i,r)=>ht("gun"+r,i.name,Yi===r?"selected":"")),e={frontier:()=>{si=!si,yi()},back:Jn,difficulty:()=>{Em(),yi()},go:()=>tn?po():__()},t="";if(be)t="<p>"+$n[an]+" \xB7 "+Oc[an]+"</p>";else{let i=$n.map((r,s)=>(e["pick"+s]=()=>{an=s,yi()},'<button id="pick'+s+'" class="sector '+(an===s?"selected":"")+'" aria-pressed="'+(an===s)+'"><canvas aria-hidden="true" width="400" height="176" id="sector'+s+'"></canvas><b>'+r+"</b></button>"));t="<small>Choose map &nbsp; \xB7 &nbsp; 400 \xD7 "+(si?224:176)+' m</small><div class="mapGrid">'+i.join("")+'</div><p class="sectorDesc">'+Oc[an]+"</p>"}for(let i=0;i<4;i++)e["gun"+i]=()=>{Yi=i,yi()};be||(t+='<div class="row rules">'+ht("kills","Eliminations",Cn?"":"selected")+ht("hold","Hold centre",Cn?"selected":"")+"</div>",t+='<div class="row rules">'+ht("quick","Quick \xB7 "+(Cn?"60s":"7 KO"),Wn?"":"selected")+ht("extended","Extended \xB7 "+(Cn?"90s":"12 KO"),Wn?"selected":"")+"</div>",e.quick=()=>{Wn=!1,yi()},e.extended=()=>{Wn=!0,yi()},e.kills=()=>{Cn=!1,yi()},e.hold=()=>{Cn=!0,yi()}),be||(t+=ht("frontier",si?"Frontier  \u2713   /   Expanded + loot":"Try Frontier   /   Expanded + loot",si?"selected":"")),si&&(t+='<p class="brief">Frontier \xB7 One starting gun. Search W cases for weapons and parts. Open Pack from Pause or Tab. Your class skill stays with you. Loot resets on death.</p>'),t+='<p class="brief">'+(Cn?"Hold the centre on foot for "+(Wn?90:60)+" seconds total. Both teams inside stops the clock.":"First team to "+(Wn?12:7)+" eliminations wins. Shooting reinforcements earns no points.")+"</p>",be&&(e.go=()=>{_t.send({type:"ready",gun:Yi}),Cu("Ready","Waiting for the host to start.")}),_i(be?"Join match":tn?"Solo training":Kn.unlocked?"Host squad":"Private match",t+(tn?Am():"")+'<small>Starting weapon</small><div class="row">'+n.slice(0,2).join("")+'</div><div class="row">'+n.slice(2).join("")+'</div><p class="perk"><b>'+Kt[Yi].type+" &nbsp; / &nbsp; "+aa[Yi]+"</b>"+zp[Yi]+"</p>"+ht("go",be?"Ready up":tn?"Deploy":Kn.unlocked?"Open lobby":"Create invite","hot")+ht("back","Cancel","flat"),e),be||im(si)}function Cu(n,e){_i(n,"<p>"+e+"</p>"+ht("cancel","Cancel"),{cancel:Jn})}var ga=()=>(si?"Frontier \xB7 ":"")+v_(),v_=()=>Cn?"Hold the centre \xB7 "+(Wn?90:60)+"s":"Eliminations \xB7 First to "+(Wn?12:7),Wn=!0,Cn=!1,ho=new Map,Ii=[],Pi=[],Pc=[],da=0;function Ec(){let n=[...ho].sort((r,s)=>r[0]-s[0]),e=n.length&&n.every(([,r])=>r!=null),t=(r,s)=>'<div class="seat '+(r%2?"ember":"")+'"><b>'+xs(r)+"</b><span>"+(r===0?"Host":s==null?"Choosing\u2026":"Ready")+"</span></div>",i=[t(0,Yi),...n.map(([,r],s)=>t(s+1,r))].join("");if(Kn.unlocked){Kn.publish(_t.url),_i("Squad lobby","<p>"+$n[an]+" \xB7 "+ga()+'</p><div class="lineup">'+i+"</div><p>"+(n.length+1)+" / 6 players \xB7 Keep this tab open while you play.</p>"+ht("start",e?"Start match":"Waiting for players\u2026","hot")+ht("lockClub","Close room & sign out","flat"),{lockClub:Jn,start:()=>{e&&(Ii=[Yi,...n.map(([,r])=>r)],_t.lock(),po())}}),Q("start").disabled=!e,Kn.links();return}_i("Squad lobby","<p>"+$n[an]+" \xB7 "+ga()+'</p><div class="lineup">'+i+"</div><p>"+(n.length+1)+' / 6 players \xB7 Share this link with up to five friends. Keep this tab open. Teams alternate as players join.</p><input readonly aria-label="Private invite"><div class="row">'+ht("copy","Copy link","selected")+(navigator.share?ht("share","Share"):"")+"</div>"+ht("start",e?"Start match":"Waiting for players\u2026","hot")+ht("cancel","Cancel","flat"),{cancel:Jn,copy:async()=>{try{await navigator.clipboard.writeText(_t.url),At("Invite copied")}catch{document.querySelector("input").select(),At("Copy the selected link")}},share:()=>navigator.share({title:"Whiteout",url:_t.url}).catch(()=>{}),start:()=>{e&&(Ii=[Yi,...n.map(([,r])=>r)],_t.lock(),po())}}),Q("start").disabled=!e,document.querySelector("input").value=_t.url}function __(){ho.clear(),Cu("Private room",Kn.unlocked?"Opening squad lobby\u2026":"Creating invite\u2026"),_t=yu(null,Ec,Nm,Eu,At,qi)}function Ru(n){be=1,Cu("Connecting","Looking for your host\u2026"),_t=yu(n,()=>{},Nm,Eu,At,qi)}var Im=["fit","knife","power","patrol","jump","signal","directive","mount","frag","plastic","command","change","swap","reload","use","select","skill","infra","call","launch","blink","blizzard","salvo","drop","burn"];function Lm(n=!1){let{players:e,vehicles:t,med:i,traps:r,time:s,win:o,whistle:a,yeti:l,storms:c,rockets:h,barrages:d,reloadAt:u,dropAt:m,fires:v}=k,M=n||!_t.modern?k.events:k.events.filter(y=>y.id>Au),x=k.doors.map(y=>y.open?1:0).join("");return{...ju(k),signals:k.signals,bear:k.bear,control:k.control,clock:k.clock,bombs:k.bombs,players:e,vehicles:t,events:M,med:i,traps:r,time:s,win:o,whistle:a,yeti:l,storms:c,rockets:h,barrages:d,reloadAt:u,dropAt:m,fires:v,squad:k.squad.map(wp),doors:x}}function wm(n,e){for(let t of["players","vehicles","time","traps","med","win","whistle","yeti","storms","rockets"])k[t]=n[t];if(k.control=n.control,k.clock=n.clock,k.bear=n.bear,k.signals=n.signals||[],k.bombs=n.bombs||[],k.squad=n.squad||[],k.dropAt=n.dropAt||[1/0,1/0],k.fires=n.fires||[],k.barrages=n.barrages||[],k.reloadAt=n.reloadAt||[1/0,1/0],$u(k,n),k.doors.forEach((t,i)=>t.open=!!t.broken||n.doors[i]==="1"),k.events=e||!_t.modern?n.events:k.events.concat(n.events).slice(-48),e){let t=k.players[be];Xn.clear(),Object.assign(Fe,{yaw:t.yaw,pitch:t.pitch,seq:t.seq,prone:t.prone,low:t.low,flying:t.air}),Rc=t.life,Ic=k.events.at(-1)?.id||0}Tu=performance.now()}function Dm(n,e=!1){_t.send({type:"deploy",round:vi,map:an,hold:Cn,long:Wn,frontier:si,guns:Ii,seat:n,resume:e?Lm(!0):null},n)}function Nm(n,e){if(be)n.type==="offer"&&$n[n.map]&&(an=n.map,Cn=n.hold,Wn=!!n.long,si=!!n.frontier,yi()),n.type==="waiting"&&qi("Waiting for the other team\u2026"),n.type==="deploy"&&$n[n.map]&&(be=n.seat,Ii=n.guns,Cn=n.hold,Wn=!!n.long,si=!!n.frontier,qi(""),(!n.resume||!Rn||an!==n.map||vi!==n.round)&&(an=n.map,vi=n.round-1,po()),Rn&&n.resume&&(wm(n.resume,!0),At("Back in the match \xB7 Voice off"))),n.type==="state"&&Rn&&n.round===vi&&(Zi&&qi(""),wm(n,!1));else{if(n.type==="left"){if(!vi){ho.delete(e),Ec();return}if(!k?.players[e])return;Mc(k,e,!0),Pi[e]={},At(xs(e)+" disconnected"),Rn&&!k.players.some(t=>t.i%2&&!t.off)&&(_t.send({type:"waiting"}),qi("Waiting for the other team\u2026"));return}if(n.type==="joined"&&(k&&vi>0?(Mc(k,e,!1),Pc[e]=performance.now(),Pi[e]={yaw:k.players[e].yaw},cs=0,Dm(e,!0),k.players.some(t=>t.i%2&&!t.off)&&qi(""),Rn&&At(xs(e)+" rejoined")):(ho.set(e,null),_t.send({type:"offer",map:an,hold:Cn,long:Wn,frontier:si},e),Ec())),n.type==="ready"&&!vi&&ho.has(e)&&Number.isInteger(n.gun)&&n.gun>=0&&n.gun<4&&(ho.set(e,n.gun),Ec()),Rn&&n.type==="input"&&n.round===vi&&k.players[e]&&!k.players[e].off){let t=n.c,i=Pi[e];if(!t||!["yaw","pitch","m","s","seq"].every(r=>Number.isFinite(t[r])))return;Pc[e]=performance.now();for(let r of["low","prone","zoom","fire","run","touch"])i[r]=!!t[r];for(let r of Im)if(t[r])if(["salvo","burn","drop","directive","patrol"].includes(r)){let s=t[r];if(!ii(s,k.span))continue;let o={x:s.x,z:s.z};if(r==="burn"&&(o.line=Nr(s,k.span),!o.line.length))continue;if(r==="directive"){if(!so.includes(s.job))continue;o.job=s.job}i[r]=o}else if(r==="fit"){let{life:s,gun:o,bits:a}=t.fit;[s,o,a].every(Number.isInteger)&&(i.fit={life:s,gun:o,bits:a})}else i[r]=r==="select"?Ge(Math.round(Number(t[r])||1),1,4):!0;Object.assign(i,{lean:Ge(Number(t.lean)||0,-1,1),s:Ge(t.s,-1,1),m:Ge(t.m,-1,1),yaw:t.yaw,pitch:t.pitch,seq:t.seq})}}}function po(){if(da=0,Au=0,Xn.clear(),vi++,Rc=0,Xi=co=ua=0,Q("hud").classList.remove("blinded"),pa=0,cs=0,Ic=0,oi=!1,Object.assign(Fe,{yaw:be%2?Math.PI:0,pitch:0,seq:0,low:!1}),tn&&(Ii=[Yi,0]),k=Ip(an,Ii,si),k.level=Or,k.hold=Cn,k.long=Wn,k.wild=22+Math.random()*23,Pi=k.players.map(n=>({yaw:n.yaw})),Pc=k.players.map(()=>performance.now()),_t&&!be)for(let n=1;n<Ii.length;n++)_t.online(n)||Mc(k,n,!0);try{hs?.dispose(),hs=Mm(Q("world"),k)}catch(n){console.error(n),hs=null,Eu("Could not load the 3D scene. Try a browser with WebGL 2.");return}if(Rn=!0,pn=!1,Q("veil").hidden=Q("home").hidden=!0,Q("hud").hidden=!1,Q("panel").replaceChildren(),Q("touch").hidden=!Fe.touch,Q("mic").hidden=tn,Q("zone").textContent=$n[an],Q("plot").classList.remove("wide"),Q("legend").hidden=!0,Q("notice").textContent="",Q("marker").style.opacity=0,!be){if(_t)for(let n=1;n<Ii.length;n++)Dm(n);xi()}Q("goal").textContent=Cn?"HOLD \xB7 "+(Wn?90:60)+"s":"FIRST TO "+(Wn?12:7),Q("levels").lastElementChild.textContent=Ii.length>2?"Team":"Friend",Q("objective").hidden=!Cn,tn||At(xs(be)+" \xB7 "+ga()+(Ii.length>2?" \xB7 Team voice":"")),!be&&_t&&!k.players.some(n=>n.i%2&&!n.off)&&qi("Waiting for the other team\u2026"),Tu=Cc=performance.now()}function xi(){Fe.touch||Q("world").requestPointerLock?.()?.catch?.(()=>{})}function us(n=!1){Li&&(Li=!1,Q("targeting").hidden=!0,Xn.clear(),n&&xi())}function go(n="salvo"){if(!fo()||k.time<0||k.win>=0)return;let e=k.players[be],t=Ln(k,e);if(!(n==="patrol"&&Q("patrol").disabled)&&(n==="drop"&&k.squad.some(i=>ze(i.i,be))&&(n="directive"),!(e.dead||Hn(k,e)||e.climb||n==="salvo"&&k.time<k.reloadAt[be]||n==="burn"&&!e.napalm||n==="drop"&&k.time<k.dropAt[be]))){if(n!=="patrol"&&n!=="drop"&&n!=="directive"&&(t.dead||t.shield)){At("Wait for the enemy shield to clear");return}oi&&Dc(),Li=n,Xn.clear(),document.exitPointerLock?.(),ma.open(k,be,n),ma.tick(k.time),lt(690,1350,.13,.1)}}function Um(){if(!Li||Q("sendStrike").disabled)return;let n=ma.point,e=Li;us(!0),Fe[e]=n}Q("artillery").onclick=()=>go();Q("patrol").onclick=()=>go("patrol");Q("blade").onclick=()=>{Fe.knife=!0,Fe.zoom=!1};Q("power").onclick=()=>Fe.power=!0;Q("reinforce").onclick=()=>go("drop");Q("napalm").onclick=()=>go("burn");Q("sendStrike").onclick=Um;Q("abort").onclick=()=>us(!0);addEventListener("keydown",n=>{if(!Li){if(n.code==="Tab"&&fo()&&k.frontier){n.preventDefault(),n.repeat||Fm();return}let t={Digit0:"patrol",KeyX:"salvo",KeyU:"drop",KeyN:"burn"}[n.code];t&&!n.repeat&&fo()&&(n.preventDefault(),t==="burn"&&!k.players[be].napalm?At("Earn Napalm with 4 eliminations in a row"):go(t));return}let e={ArrowUp:[0,-2],ArrowDown:[0,2],ArrowRight:[2,0],ArrowLeft:[-2,0]}[n.code];e?(n.preventDefault(),ma.nudge(...e)):!n.repeat&&["Escape","KeyX","KeyP"].includes(n.code)?(n.preventDefault(),us(!0)):!n.repeat&&n.code==="Enter"&&document.activeElement?.id!=="abort"&&document.activeElement?.id!=="recenter"&&(n.preventDefault(),Um())});function Dc(){!oi&&k&&Hn(k,k.players[be])||(oi=!oi,Su=0,Q("plot").classList.toggle("wide",oi),Q("legend").hidden=!oi)}async function Pu(){_t&&(mo(),_t.voice.state==="Enable audio"?await _t.listen():await _t.toggle())}function Fm(){let n={...k.players[be]};if(!k.frontier||n.dead||n.ride>=0||n.mounted||n.climb||k.time<0)return At("Open Pack on foot after deployment");pn=!0,document.exitPointerLock?.(),Xn.clear();let e=n.special?n.rare:n.gun,t=n.build[e];function i(){let r={cancelKit:fr,fit:()=>{let o=k.players[be];o.life===n.life&&!o.dead?Fe.fit={gun:e,bits:t,life:n.life}:At("Loadout expired"),pn=!1,Q("veil").hidden=!0,xi()}},s="<p>"+aa[n.classId]+"  /  "+(tn?"Training paused":"Match continues")+' \xB7 Find more weapons and parts at W markers.</p><div class="packGuns">';for(let o of va){let a=n.weapons&1<<o;s+=a?ht("equip"+o,Kt[o].name,o===e?"selected":""):"<span>"+Kt[o].name+" \xB7 Locked</span>",a&&(r["equip"+o]=()=>{e=o,t=n.build[o],i()})}s+="</div><small>"+Kt[e].name+' \xB7 Select parts to fit or remove</small><div class="packParts">';for(let[o,a,l,c]of _a){let h=n.parts&c,d="<b>"+a+"</b> \xB7 "+(h?l:"Find in a case");s+=h?ht("part"+c,d,t&c?"selected":""):"<span>"+d+"</span>",h&&(r["part"+c]=()=>{let u=!!(t&c);for(let[m,,,v]of _a)m===o&&(t&=~v);u||(t|=c),i()})}_i("Field pack",s+"</div>"+ht("fit","Equip "+Kt[e].name,"hot")+ht("cancelKit","Back"),r)}i()}function fr(){!Rn||Zi||(pn=!0,document.exitPointerLock?.(),Xn.clear(),_i(tn?"Paused":"Live match","<p>"+$n[an]+" \xB7 "+ga()+(tn?"":" \xB7 Match continues while this menu is open")+'</p><div class="lineup">'+k.players.map(n=>'<div class="seat '+(n.i%2?"ember":"")+'"><b>'+xs(n.i)+(n.i===be?" \xB7 You":"")+"</b><span>"+(n.off?"Away":n.score+" KO")+"</span></div>").join("")+"</div>"+ht("resume","Resume","hot")+(k.frontier?ht("workbench","Pack \xB7 Weapons and parts"):"")+ht("tips","Field manual")+(tn?Am()+(k.time>=0&&!k.players[0].dead&&!k.players[0].climb&&k.players[0].ride<0&&k.vehicles[1].flares&&!k.vehicles[1].patrol&&!k.vehicles[1].respawn?ht("flareDrill","Practice flares"):"")+(!k.players[0].dead&&!k.players[0].climb&&k.players[0].ride<0&&k.time>=0?ht("opticDrill","Practice Polar scope")+ht("summitDrill","Practice roof jumps")+ht("houseDrill","Practice stairs")+ht("squadDrill","Practice squad orders")+ht("armoryDrill","Practice armory & cannon")+ht("climbDrill",an===1?"Practice crane climb":"Practice tower climb"):"")+(!k.players[0].dead&&!k.players[0].shield&&!k.storms.length&&k.time>=0?ht("drill","Blizzard escape drill")+(!k.fires.length&&!k.players[1].dead&&!k.players[1].shield?ht("practiceFire","Practice napalm strike"):""):""):"")+ht("touchMode","Touch controls "+(Fe.touch?"on":"off"))+(Fe.touch?ht("hand","Move stick \xB7 "+(Fe.rightStick?"Right":"Left")+"  \u203A"):"")+(tn?"":ht("chat",_t.muted?"Turn mic on":"Turn mic off"))+ht("audioMode","Sound "+(uo?"on":"off"))+ht("leave","Leave match","flat"),{workbench:Fm,opticDrill:()=>{let n=k.players[0],e=k.loot.find(t=>t.k===10&&k.halls[t.hall].hp);if(!e)return At("Wait for the watch houses to rebuild");e.at=0,Object.assign(n,{x:e.x-1.55,z:e.z,y:e.y,yaw:Math.PI,pitch:-.07,roof:-1,lean:0,mounted:!1,aim:!1,prone:!1,low:!1,leap:null,knife:!1,superScope:!1}),Object.assign(Fe,{yaw:Math.PI,pitch:-.07,low:!1,prone:!1,zoom:!1}),pn=!1,Q("veil").hidden=!0,xi(),At("Take the Polar scope \xB7 Aim to switch zoom and thermal")},summitDrill:()=>{let n=k.players[0],e=k.roofs.find(t=>t.hall!=null&&k.halls[t.hall].hp);if(!e)return At("Wait for a clear watch house");Object.assign(n,{x:e.x,z:e.z-4,y:e.h,roof:k.roofs.indexOf(e),yaw:0,pitch:-.24,lean:0,mounted:!1,aim:!1,prone:!1,low:!1,leap:null,jumpAt:0,signalAt:0}),Object.assign(Fe,{yaw:0,pitch:-.24,low:!1,prone:!1,zoom:!1}),pn=!1,Q("veil").hidden=!0,xi(),At("Jump down \xB7 Walk to the side wall to climb back")},houseDrill:()=>{let n=k.players[0],e=k.halls[0];Object.assign(n,{x:e.x+4,z:e.z+4.63,y:0,yaw:0,pitch:.22,roof:-1,leap:null,lean:0,mounted:!1,aim:!1,prone:!1,low:!1}),Object.assign(Fe,{yaw:0,pitch:.22,low:!1,prone:!1,zoom:!1}),pn=!1,Q("veil").hidden=!0,xi(),At("Walk up \xB7 Cross left on the landing for floor 3")},squadDrill:()=>{let n=k.players[0];k.squad=[],k.dropAt[0]=0,Object.assign(n,{x:0,z:186,y:0,yaw:0,pitch:.05,roof:-1,leap:null,lean:0,mounted:!1,aim:!1,prone:!1,low:!1,hp:42,last:k.time}),Object.assign(Fe,{yaw:0,pitch:.05,low:!1,prone:!1,zoom:!1,drop:{x:0,z:175}}),pn=!1,Q("veil").hidden=!0,xi(),At("Tap Orders or U to direct your squad")},armoryDrill:()=>{let n=k.players[0],e=k.huts.find(t=>t.hp&&t.j===1);if(!tn||!e)return At("Wait for an armory to rebuild");Object.assign(n,{x:e.x,z:e.z+e.d+2.25,y:0,yaw:0,pitch:-.04,roof:-1,leap:null,low:!1,prone:!1,lean:0,mounted:!1,cannon:!0,launcher:!1,shield:0,aim:!1,reload:0,charges:1}),n.clips[7]=Kt[7].cap,Object.assign(Fe,{yaw:0,pitch:-.04,low:!1,prone:!1,zoom:!1}),pn=!1,Q("veil").hidden=!0,xi(),At("Atlas packed \xB7 Open the door or mount and fire")},flareDrill:()=>{if(!tn)return;let n=k.players[0],e=k.vehicles[1];!e.flares||e.respawn||e.patrol||e.driver>=0||(Object.assign(e,{driver:0,y:30,speed:0,yaw:0}),Object.assign(n,{x:e.x,z:e.z,y:30,air:!0,tank:!1,ride:1,flight:k.time,roof:-1,leap:null,mounted:!1,launcher:!1,lock:0,shield:0,aim:!1,prone:!1,low:!1,lean:0,reload:0}),Object.assign(Fe,{yaw:0,pitch:-.2,low:!1,prone:!1,zoom:!1}),k.rockets.push({i:1,target:0,ride:1,flight:n.flight,x:e.x,z:e.z-186,y:32,life:5}),pn=!1,Q("veil").hidden=!0,xi(),At(Fe.touch?"Tap Flares now":"B \xB7 Release flares now"))},climbDrill:()=>{if(!tn)return;let n=k.players[0],e=k.roofs.find(s=>an===1?s.crane:s.tower);if(!e||n.ride>=0||n.dead||n.climb)return;let t=e.crane?e.x:e.lx-3,i=e.crane?e.z+7:e.z,r=Math.atan2(e.x-t,i-e.z);Object.assign(n,{x:t,z:i,y:it(t,i,k.map),mounted:!1,roof:-1,leap:null,yaw:r,pitch:.38,aim:!1,low:!1,lean:0,prone:!1}),Object.assign(Fe,{yaw:r,pitch:.38,low:!1,prone:!1,zoom:!1}),pn=!1,Q("veil").hidden=!0,xi(),At(Fe.touch?"Tap Climb once \xB7 No need to aim":"Press E once \xB7 No need to aim")},practiceFire:()=>{tn&&(k.players[0].napalm=!0,pn=!1,Q("veil").hidden=!0,go("burn"))},drill:()=>{let n=k.players[0];k.storms.push({i:1,x:n.x,z:n.z,y:it(n.x,n.z,k.map),timer:3,pulses:0}),lt(410,970,.34,.16),pn=!1,Q("veil").hidden=!0,xi()},difficulty:()=>{Em(),k.level=Or,k.lock=null,fr()},hand:()=>{Cm(!Fe.rightStick),Lc("stick",Fe.rightStick?"right":"left"),fr()},resume:()=>{pn=!1,Q("veil").hidden=!0,xi()},leave:Jn,tips:()=>Pm(fr),touchMode:()=>{Fe.touch=!Fe.touch,Q("touch").hidden=!Fe.touch,fr()},chat:async()=>{await Pu(),pn&&Rn&&fr()},audioMode:()=>{Rm(),fr()}}))}function M_(){us(),_t&&!_t.muted&&_t.toggle(),wu(yn,null,0),Rn=!1,pn=!1,document.exitPointerLock?.(),Xn.clear(),ai&&(ai.gain.value=0),_i(ze(k.win,be)?"Victory":"Defeat","<p>"+$n[an]+" &nbsp; / &nbsp; "+ga()+"</p><p>"+Hr(k,be)+" \u2013 "+Hr(k,be+1)+" \xB7 Your eliminations "+k.players[be].score+"</p>"+(be?"<p>Waiting for a rematch from your host.</p>":ht("again","Rematch","hot")+ht("next","Next map"))+ht("leave","Leave match","flat"),{again:po,next:()=>{an=(an+1)%3,po()},leave:Jn})}Q("ascend").onclick=()=>{fo()&&(Fe.use=!0)};Q("host").onclick=()=>{mo(),tn=!1,yi()};Q("solo").onclick=()=>{mo(),tn=!0,yi()};Q("audio").onclick=()=>{mo(),Rm()};Q("how").onclick=()=>Pm();Q("plot").onclick=Dc;Q("menu").onclick=fr;Q("mic").onclick=Pu;for(let n of["jump","signal","mount","use","reload","change","skill","infra","call","launch","blink","blizzard"])Q(n).onclick=()=>Fe[n]=!0;var Kn=xu({modal:_i,btn:ht,home:Jn,setup:yi,join:Ru,unlock:mo});Kn.active&&Kn.entrance();addEventListener("hashchange",()=>{!Rn&&(Kn.active||/^#(captain|squad)=/.test(location.hash))&&location.reload()});var Tm=location.hash.match(/^#join=([0-9a-f]{32})$/);Tm&&_i("Private invite","<p>Join a private match with up to six players. In groups of three or more, voice chat is for teammates. Your mic starts off. Only join someone you know.</p>"+ht("enter","Join match","hot")+ht("cancel","Cancel","flat"),{enter:()=>Ru(Tm[1]),cancel:Jn});var Ic=0,Su=0;function b_(n,e){let t=Q("radar"),i=oi?1200:560;t.height!==i&&(t.height=i);let r=t.getContext("2d");r.resetTransform(),r.clearRect(0,0,560,i),oi?r.setTransform(k.frontier?2.42:2.91,0,0,2.91,280,600):r.setTransform(4.1,0,0,4.1,280-n.x*4.1,280-n.z*4.1),r.fillStyle="#152f40",r.fillRect(-k.span,-200,k.span*2,400);for(let o=-k.span;o<k.span;o+=4)for(let a=96;a<160;a+=4){let l=On(o+2,a+2,k.map);r.fillStyle=l>10?"#7396a8":l>6?"#4a6b7d":l>2?"#2c5265":l<-.8?"#0a526c":"#152f40",r.fillRect(o,a,4,4),r.fillRect(-o-4,-a-4,4,4)}r.strokeStyle="#d6e7ff41",r.lineWidth=.46;for(let o=-k.span;o<=k.span;o+=k.span/4)r.strokeRect(o,-200,.05,400);for(let o=-200;o<=200;o+=20)r.strokeRect(-k.span,o,k.span*2,.05);for(let o of k.walls)r.fillStyle=o.k==="cliff"?"#516982":o.k==="pine"?"#467778":o.k==="freight"?"#728d9d":o.k==="barrier"?"#8b8274":"#a2b2be",r.fillRect(o.x-o.w,o.z-o.d,2*o.w,2*o.d);let s=(o,a,l)=>{r.fillStyle=l,r.font="bold "+(oi?8:9)+"px Arial",r.textAlign="center",r.textBaseline="middle",r.fillText(a,o.x,o.z)};for(let o of k.caves){r.fillStyle="#18677d",r.fillRect(o.x-5.8,o.z-o.d,11.6,2*o.d);for(let a of[-1,1])s({x:o.x,z:o.z+a*o.d},"\u25C9","#70f5ff")}Cn&&(r.beginPath(),r.arc(0,0,Bn.r,0,Math.PI*2),r.fillStyle="#ffd85b48",r.fill(),r.strokeStyle="#ffdf65",r.lineWidth=1.3,r.stroke(),s(Bn,"A","#fff5a1"));for(let o of k.posts)s(o,o.type==="tower"?"\u271B":o.type==="deck"?"\u25B3":"\u25A3","#ffc46a");for(let o of k.med)o.cool||s(o,"+","#6bffac");for(let o of k.huts)o.hp&&s({x:o.x+1,z:o.z},"W",o.hp<=100?"#ff9863":"#7ffff1");for(let o of k.loot)if(o.at<=k.time){if(o.k===10)continue;o.k===7?s(o,"G","#ffce55"):zc(k,o)||s(o,"W","#7ffff1")}for(let o of k.vehicles){let a={heli:"H",tank:"T",sled:"S"}[o.type];o.respawn?s({x:o.ox,z:o.oz},a+Math.ceil(o.respawn),"#ffbb7d"):o.patrol?s(o,"H",ze(o.patrol.i,be)?"#68dfff":"#ff8245"):o.driver<0&&s(o,a,"#fff")}for(let o of k.halls)s(o,o.hp?String(o.levels):"\xD7",o.hp<o.maxHP?"#ff8253":"#ffc767");for(let o of k.squad)ze(o.i,be)&&(s(o,o.slot?"\u25B2":"+",o.slot?"#6fffdc":"#63ff78"),o.mark&&["Cover","Attack"].includes(o.order)&&s(o.mark,"\u25CE","#fff"));for(let o of k.fires)mc(r,o.line,ze(o.i,be)?"#ffb337ae":"#ff3e20c2");for(let o of k.bombs)o.i===be&&o.sticky&&s(o,"C4","#ffca62");for(let o of k.traps)o.i===be&&s(o,"\u25C6","#67f8ff");lp(k,be,r,s);for(let o of k.roofs)if(!o.building){if(o.crane){s(o,"C","#ffbc52");continue}o.tower&&(r.fillStyle="#ff9538",r.fillRect(o.rx-1.4,o.lz-1.4,2.8,2.8)),r.fillStyle="#ff9538",r.fillRect(o.lx-1.4,o.lz-1.4,2.8,2.8)}for(let o of k.traps)Hp(o,be)&&s(o,"\u25CF","#ff5248");k.whistle.owner===-1&&te(n,k.whistle)<46&&s(k.whistle,"\u2605","#ffcc33"),s(k.caves[1],"Y","#ffba40"),k.bear&&te(k.bear,n)<45&&s(k.bear,"B","#ffda8b"),k.yeti?.hp&&s(k.yeti,"Y","#ff6652");for(let o of k.barrages){r.beginPath(),r.arc(o.x,o.z,io,0,Math.PI*2),r.fillStyle=ze(o.i,be)?"#ffad353d":"#ff352c65",r.fill(),r.strokeStyle=ze(o.i,be)?"#ffba54":"#ff5248",r.lineWidth=1.4,r.stroke();for(let a of o.shots.slice(o.landed))r.fillRect(a.x-1.4,a.z-1.4,2.8,2.8)}for(let o of k.storms)r.beginPath(),r.arc(o.x,o.z,ri,0,Math.PI*2),r.fillStyle="#73e7ff55",r.fill(),r.strokeStyle=ze(o.i,be)?"#73f3ff":"#ff6434",r.lineWidth=1.6,r.stroke();for(let o of k.players)if(!(o.i===be||o.off||o.dead)){if(ze(o.i,be)){s(o,"\u25C6","#52ffcb");continue}(o.air||o.tank)&&s(o,o.air?"H":"T","#ff8043"),!o.dead&&(o.scan||o.ping&&k.time-o.ping.at<1.6)&&s(o.scan?o:o.ping,"\u25CF","#ff5248")}r.save(),r.translate(n.x,n.z),r.rotate(n.yaw),r.beginPath(),r.moveTo(0,-8),r.lineTo(5,5),r.lineTo(0,3),r.lineTo(-5,5),r.closePath(),r.fillStyle="#5bf7ff",r.strokeStyle="#091826",r.lineWidth=1,r.stroke(),r.fill(),r.restore()}function S_(n,e){let t=k.players[be],i=Ln(k,t),r=ur(t),s=Kt[r],o=k.vehicles[t.ride],a=k.vehicles[_c(k,t)],l=Hn(k,t),c=zc(k,t),h=!!(t.air&&o?.jam>k.time),d=t.air&&k.rockets.some(B=>B.target===be&&!B.decoy),u=t.air&&k.players.some(B=>!ze(B.i,be)&&B.lock&&B.lockTarget===be);Li&&(l||t.dead||Li!=="patrol"&&Li!=="drop"&&Li!=="directive"&&(i.dead||i.shield)||k.win>=0||t.climb||t.hit>0||ro(k,t)?us():ma.tick(k.time)),l&&oi&&Dc(),Q("hud").classList.toggle("blinded",l),Q("hud").classList.toggle("inTank",!!t.tank),l&&e>=bm&&(bm=e+300,lt(1800,300,.54,.47,!0));let m=k.caves.find(B=>Math.abs(t.x-B.x)<=B.w&&Math.abs(t.z-B.z)<=B.d+3&&t.y<6);Q("zone").textContent=c&&!oi?"Armory \xB7 "+c.hp+" HP":m&&!oi?m===k.caves[1]?"Yeti lair":m.name:$n[k.map],t.life!==Rc&&(Rc=t.life,Xn.clear(),Object.assign(Fe,{yaw:be%2?Math.PI:0,pitch:0,low:!1})),t.air&&!Fe.flying&&Math.abs(Fe.pitch)<.15?Fe.pitch=-.33:!t.air&&Fe.flying&&(Fe.pitch=0),t.climb&&!t.climb.down&&Fe.pitch>-.115&&t.climb.elapsed/t.climb.duration>.55&&(Fe.pitch+=(-.115-Fe.pitch)*Math.min(1,n*12)),Fe.flying=t.air,Fe.precise=r===1,Fe.far=r===1&&t.superScope&&t.longZoom,t.knife&&(Fe.zoom=!1);for(let B of k.events)if(B.id>Ic){if(Ic=B.id,hs.event(B,be),B.k==="sortie"&&At(ze(be,B.i)?"Pilot inbound \xB7 30s on station":"Enemy helicopter inbound \xB7 Equip launcher"),B.k==="slash"&&B.i===be&&(lt(1300,92,.16,.2,!0),B.hit&&(lt(172,37,.2,.35),B.rear&&At("Silent takedown"))),B.k==="signal"&&ze(B.i,be)&&lt(450,1800,.4,.21),B.k==="fire"){if(B.gun===1){let fe=B.i===be,ge=fe?.56:Math.max(.03,.34-te(t,B)/800);lt(89,28,.59,ge),lt(3400,380,.089,ge,!0);let We=k;setTimeout(()=>{k===We&&Rn&&lt(810,86,.47,ge*.39,!0)},138),fe&&setTimeout(()=>{k===We&&Rn&&(lt(1350,480,.09,.16,!0),lt(680,148,.12,.13))},530)}let K=B.i===be?.47:.19;B.gun===7&&(lt(116,29,.58,K*1.5),lt(4400,85,.44,K,!0)),lt(148,35,.22,K),lt(6600,210,B.gun===1?.51:.21,K,!0)}if(B.k==="flares"&&te(t,B)<90&&(lt(5100,155,.89,.39,!0),lt(2200,120,.61,.16)),B.k==="collapse"&&te(t,B)<95&&(lt(104,22,1.47,.56),lt(1450,70,1.18,.52,!0),B.i===be&&At(B.house?"Watch house destroyed":"Armory destroyed")),B.k==="ice"&&B.i===be&&(Q("marker").style.color="#83edff",Xi=.18,lt(1820,760,.11,.13)),B.k==="slain"&&(At("Yeti defeated"),lt(144,34,.78,.28),lt(2150,100,.5,.21,!0)),B.k==="blink"&&((B.i===be||Math.min(te(t,B),Math.hypot(t.x-B.X,t.z-B.Z))<36)&&(lt(320,1740,.21,.18),lt(3300,170,.42,.45,!0)),B.i===be&&(Q("hud").animate?.([{boxShadow:"inset 0 0 19vmin #4edfff"},{boxShadow:"inset 0 0 0 transparent"}],390),At("Blink \xB7 "+Math.round(Math.hypot(B.x-B.X,B.z-B.Z))+" m"))),B.k==="drop"||B.k==="napalm"){let K=ze(B.i,be);At(B.k==="drop"?K?"Squad inbound \xB7 Tap Orders or press U":"Enemy paratroopers inbound":K?"Napalm inbound":"Enemy napalm inbound"),lt(520,980,.43,.16)}if(B.k==="squadFire"&&te(B,t)<70&&lt(1200,160,.16,.21,!0),B.k==="trooper"&&!ze(B.i,be)&&(Xi=.18,Q("marker").style.color="#ffb64e",B.down&&At("Enemy trooper down")),B.k==="toss"&&te(B,t)<20&&(lt(710,230,.24,.14,!0),B.i===be&&B.sticky&&At("C4 thrown \xB7 Tap Detonate to trigger")),B.k==="barrage"&&(B.i===be&&At("Artillery inbound \xB7 6 missiles"),(B.i===be||te(B,t)<35)&&(lt(830,410,.47,.22),lt(126,47,.52,.25,!0))),(B.k==="storm"||B.k==="launch")&&(lt(340,80,.6,.3,!0),lt(410,970,.34,.16)),B.k==="roar"&&te(t,B)<70&&(lt(133,35,.82,.33),lt(490,110,.8,.4,!0)),B.k==="whistle"&&(lt(1200,2300,.46,.18),lt(76,30,.76,.37),At(ze(B.i,be)?"Yeti summoned":k.yeti?.target===be?"The Yeti is hunting you":"Enemy Yeti released")),B.k==="door"&&te(B,t)<25&&(lt(340,60,.32,.25,!0),lt(90,36,.28,.13)),B.k==="message"&&B.i===be&&At(B.text),B.k==="hit"&&B.source===be){Xi=.22,co=.61;let K=B.kind==="Headshot";Q("damage").textContent=(K?"Headshot \xB7 ":B.armoured?"Armour \xB7 ":"")+B.value,Q("damage").style.color=Q("marker").style.color=K?"#ffbe50":B.armoured?"#89eeff":"#fff",lt(B.armoured?2270:1400,650,.13,.14),lt(275,63,.17,.19)}else B.k==="hit"&&B.i===be&&(lt(460,55,.19,.37,!0),(Kt.some(K=>K.name===B.kind)||B.kind==="Headshot")&&(ua=.66,Q("bearing").style.transform="translate(-50%,-50%) rotate("+(B.from-t.yaw)+"rad)"));if(B.k==="down"&&B.source===be&&(Xi=.42,Q("marker").style.color="#ff6b41",lt(864,191,.32,.13)),B.k==="down"&&B.source===be&&At(t.streak===4?"Napalm ready \xB7 4 streak":t.streak%3===0?"Blizzard strike ready":"Elimination  /  "+B.kind),["pulse","blast","burst"].includes(B.k)){let K=.75/(1+te(t,B)*.025);lt(170,29,.89,K),lt(4700,130,.54,K,!0),lt(69,31,1.41,K*.59),B.vehicle&&At(mr[B.vehicle]+" destroyed \xB7 See map for return time"),B.k==="pulse"&&B.i===be&&At(ao[B.type]+" triggered")}}ai&&(ai.gain.value=o&&uo&&!pn?.1:0,o&&(fa.frequency.value=(t.air?47+Math.sin(e*.047)*9:t.tank?39:59)+Math.abs(o.speed)*2)),Xi=Math.max(0,Xi-n),Q("marker").style.opacity=Math.min(1,Xi*16),Q("marker").style.scale=Xi?String(1+Math.max(0,Xi-.16)*1.42):"1",co=Math.max(0,co-n),ua=Math.max(0,ua-n),Q("damage").style.opacity=Math.min(1,co*6),Q("damage").style.transform="translateY("+Math.round(co*30-18)+"px)",Q("bearing").style.opacity=Math.min(1,ua*4),Q("blood").style.opacity=t.hit*2.8+(t.hp<30?.25:0);let v=t.aim&&r===1&&!t.dead&&!t.knife;if(Q("scopeMask").hidden=!v,Q("glassLabel").textContent=(t.longZoom&&t.superScope?"POLAR 16\xD7":t.build?.[1]&1?"RECON 8\xD7":"LYNX 6\xD7")+(t.thermal||t.ir?"  /  THERMAL":"  /  OPTICAL"),Q("power").hidden=!v||!t.superScope||l,Q("power").textContent=(Fe.touch?"":"O  ")+(t.longZoom?t.build?.[1]&1?"Zoom 8\xD7":"Zoom 6\xD7":"Zoom 16\xD7"),Q("blade").hidden=!!t.dead||t.mounted||!!t.climb||t.ride>=0||k.time<0||v,Q("blade").textContent=(Fe.touch?"":"9  ")+(t.knife?"Rifle":"Knife"),Q("blade").classList.toggle("live",t.knife),Q("us").textContent=Hr(k,be),Q("them").textContent=Hr(k,be+1),Cn){let B=te(Bn,t)<=Bn.r,K=Math.atan2(-t.x,t.z)-t.yaw,fe=["\u2191","\u2197","\u2192","\u2198","\u2193","\u2199","\u2190","\u2196"][(Math.round(K*4/Math.PI)%8+8)%8];Q("objective").textContent="A  \xB7  "+(k.control===3?"Contested":k.control?k.control===1<<be%2?"Holding":"Enemy holding":"Neutral")+(B?t.ride>=0?" \xB7 Exit vehicle":"":"  "+fe+" "+Math.round(te(Bn,t))+" m"),Q("objective").classList.toggle("hostile",!!(k.control&1<<(be+1)%2))}if(Q("count").textContent=k.win>=0?"":k.time<0?Math.ceil(-k.time):t.dead?"DEPLOY IN "+Math.ceil(t.dead):"",Q("hp").textContent=Math.ceil(t.hp)+" HP",Q("line").firstElementChild.style.width=100*t.hp/Fr+"%",Q("posture").hidden=t.mounted||!Fe.touch||t.ride>=0||!!t.dead||!!t.climb||k.time<0,(t.ride>=0||t.climb||t.mounted)&&(Fe.tilt=0,Fe.prone=!1),(t.climb||t.mounted)&&(Fe.low=!1),Fe.touch)for(let[B,K]of[["leftPeek",Fe.lean<0],["rightPeek",Fe.lean>0],["prone",!!Fe.prone]])Q(B).setAttribute("aria-pressed",String(K));let M=jn(k,t),x=k.squad.find(B=>!B.slot&&B.patient===be);Q("condition").textContent=[t.knife?"Covert \xB7 Rear strike":t.superScope&&r===1?"Polar 16\xD7":"",x&&t.hp<Fr?x.healing?"Medic healing +14/s":"Medic "+Math.round(te(x,t))+" m":"",M?"Floor "+(Math.round(t.y/4)+1)+" / "+M.levels:"",k.time<0?"Descending \xB7 "+Math.ceil(10*-k.time)+" m":"",t.blend>=1?"Snow camo active":t.blend?"Snow camo "+Math.floor(t.blend*100)+"%":"",t.leap?"Jump":t.roof>=0?k.roofs[t.roof].crane?"Crane platform":k.roofs[t.roof].tower?"Sniper tower":"Rooftop":"",t.camo?"Camo":"",t.freeze?"Frozen":"",t.armour?"Armour":"",t.rush?"Rush":"",t.prone?"Prone":t.low?"Crouched":"",t.shield?"Shield":"",t.scan?"Tracked":"",t.slow?"Slowed":"",t.ir?"IR \xB7 10s trail":""].filter(Boolean).join("  /  ");let y=k.vehicles.find(B=>B.respawn&&Math.hypot(B.ox-t.x,B.oz-t.z)<10);Q("ride").textContent=o?mr[o.type]+" \xB7 "+Math.ceil(o.hp)+"/"+o.max+" HP \xB7 "+Math.round(Math.abs(o.speed)*3.6)+" km/h \xB7 "+Math.round((o.yaw*180/Math.PI%360+360)%360)+"\xB0"+(t.air?" \xB7 "+Math.round(t.y-it(t.x,t.z,k.map))+" m":""):y?mr[y.type]+" returns in "+Math.ceil(y.respawn)+"s":"",Q("optic").hidden=!t.tank||Fe.third&&!Fe.zoom,t.tank&&(Q("sightMode").textContent="BOREAL 90   /   "+(t.aim?"3\xD7":"1\xD7")+"   /   "+String(Math.round((t.yaw*180/Math.PI%360+360)%360)).padStart(3,"0")+"\xB0",Q("breech").textContent=t.reload?"RELOADING":t.cd?"CYCLING":"READY");let S=!t.mounted&&t.ride<0&&!t.dead&&!t.climb&&!t.leap&&k.time>=0,A=S&&sa(k,t,Fe);Q("jump").hidden=!S||!Fe.touch&&!A,Q("jump").textContent=(Fe.touch?"":"Space \xB7 ")+(A?t.roof>=0?"Jump down":"Vault out":"Jump"),cp(k,t,Fe,l);let T=bc(k,t),p=!!(t.ir||v&&t.thermal)&&!t.dead&&!l;Q("world").classList.toggle("thermal",p),Q("hud").classList.toggle("thermal",p);let _=B=>B?" "+Math.ceil(B)+"s":"";Q("skill").hidden=!!t.mounted,Q("skill").disabled=t.air&&!o.flares,Q("skill").classList.toggle("pilot",t.air),Q("hud").classList.toggle("braced",!!t.mounted),Q("skill").classList.toggle("inbound",!!d&&!!o?.flares),Q("skill").textContent=(Fe.touch?"":"B  ")+(t.air?o.flares?"Flares \xD7 1":h?"Flares active":"Flares spent":aa[t.classId??t.gun]+((t.classId??t.gun)===1?"":_(t.cool))),Q("mount").hidden=!t.cannon||t.ride>=0||t.dead||!!t.climb||k.time<0,Q("mount").textContent=(Fe.touch?"":"Y  ")+(t.mounted?"Pack cannon":"Mount cannon"),Q("infra").textContent=(Fe.touch?"":"I  ")+(v?t.thermal?"Optical":"Thermal":"IR"+_(t.ir||t.irCool)),Q("infra").classList.toggle("live",p),Q("skill").classList.toggle("live",!!(t.rush||t.camo||t.armour||t.climb));let f=Math.ceil((t.blinkAt||0)-k.time);Q("blink").hidden=t.mounted||t.ride>=0||!!t.climb||t.dead||k.time<0,Q("blink").disabled=f>0,Q("blink").textContent=(Fe.touch?"":"J  ")+"Blink"+(f>0?" "+f+"s":""),Q("call").hidden=k.whistle.owner!==be,Q("call").textContent=Fe.touch?"Whistle":"H  Whistle";let g=k.whistle.owner===-1&&te(t,k.whistle)<46,b=k.yeti;Q("hunt").hidden=!b&&!g,Q("hunt").style.setProperty("--life",b?b.hp/1.2+"%":"0%"),Q("hunt").textContent=b?b.hp?(b.wake?k.caves[1].name:ze(b.owner,be)?"Your Yeti":b.swing?"Dodge now":"Yeti")+" \xB7 "+b.hp+" HP \xB7 "+Math.round(te(t,b))+" m \xB7 "+Math.ceil(b.life)+"s":"Yeti defeated":g?"\u2605 Secret whistle \xB7 "+Math.round(te(t,k.whistle))+" m":"",Q("run").textContent=t.napalm?"NAPALM READY":t.streak===3?"NAPALM 3 / 4":t.strike?"STRIKE READY":"STREAK "+t.streak%3+" / 3";let E=Math.ceil(k.dropAt[be]-k.time),w=k.squad.filter(B=>ze(B.i,be));Q("reinforce").hidden=l||t.dead||!!t.climb||k.time<0||!Number.isFinite(E),Q("reinforce").disabled=!w.length&&E>0,Q("reinforce").textContent=(Fe.touch?"":"U  ")+(w.length?"Orders \xB7 "+w[0].order+" "+w.length:E>0?"Squad "+E+"s":"Reinforce"),Q("napalm").hidden=l||!t.napalm||t.dead,Q("napalm").textContent=(Fe.touch?"":"N  ")+"Napalm";let R=k.players.find(B=>!ze(B.i,be)&&B.air)||k.vehicles.find(B=>B.patrol&&!ze(B.patrol.i,be)),L=Bc(k,be),C=L?.patrol,D=Math.ceil((L?.nextPatrol||0)-k.time),N=Q("patrol");N.hidden=l||!!t.dead||!!t.climb||k.time<0||!L||t.air,N.disabled=!!C||L.driver>=0||!!L.respawn||D>0,N.textContent=C?C.until?C.until<=k.time?"Returning":"Pilot "+Math.ceil(C.until-k.time)+"s":"Pilot inbound":L.driver>=0?"Heli in use":L.respawn?"Heli "+Math.ceil(L.respawn)+"s":D>0?"Pilot "+D+"s":(Fe.touch?"":"0  ")+"Air support",Q("launch").hidden=t.mounted||t.ride>=0||t.dead||!R&&!t.launcher,Q("launch").textContent=(Fe.touch?"":"5  ")+(t.launcher?"Primary":"Launcher"),Q("blizzard").hidden=l||!t.strike||t.dead,Q("blizzard").textContent=(Fe.touch?"":"V  ")+"Blizzard";let U=Math.ceil(k.reloadAt[be]-k.time),G=Q("artillery");G.hidden=l||t.dead||k.time<0||!!t.climb||!Number.isFinite(U),G.disabled=U>0,G.textContent=(Fe.touch?"":"X  ")+"Artillery"+(U>0?" "+U+"s":"");let H=k.bombs.find(B=>B.i===be&&B.sticky),se=k.vehicles[H?.mount],ce=l||t.dead||!!t.climb||k.time<0||t.frags==null;Q("frag").hidden=ce||t.ride>=0,Q("frag").disabled=!t.frags||k.time<t.throwAt||!!t.shield||!!t.freeze,Q("frag").textContent=(Fe.touch?"":"6  ")+"Grenade \xD7 "+t.frags,Q("plastic").hidden=ce||t.ride>=0&&!H,Q("plastic").disabled=H?k.time<H.at||!!se&&t.ride===H.mount:!t.charges||k.time<t.throwAt||!!t.shield||!!t.freeze,Q("plastic").classList.toggle("armed",!!H),Q("plastic").textContent=(Fe.touch?"":"7  ")+(H?se&&t.ride===H.mount?"Exit to trigger":k.time<H.at?"Arming\u2026":"Detonate"+(se?" \xB7 "+(se.type==="heli"?"Heli":se.type==="tank"?"Tank":"Sled"):""):"C4 \xD7 "+t.charges);let Ie=k.bombs.find(B=>!ze(B.i,be)&&(B.sticky?B.mount>=0&&B.mount===t.ride:Math.hypot(te(B,t),B.y-t.y)<7)),ke=ro(k,t),le=k.barrages.find(B=>B.i===be),W="",J=!1,Z=c||M||[...k.halls,...k.huts].find(B=>B.hp&&Math.abs(B.x-t.x)<B.w&&Math.abs(B.z-t.z)<B.d&&!t.air),X=k.fires.find(B=>!ze(B.i,be)&&Wi(B,t)),oe=k.storms.find(B=>!ze(B.i,be)&&te(t,B)<ri)||k.storms.find(B=>!ze(B.i,be));if(l)J=!0,W="Move to escape \xB7 "+Math.max(0,4+oe.timer).toFixed(1)+"s";else if(d||u||h)J=!h,d&&e>=da&&(da=e+290,lt(1480,780,.21,.3)),W=h?"Lock broken \xB7 "+Math.ceil(o.jam-k.time)+"s":(d?"Missile inbound":"Enemy locking on")+" \xB7 "+(o.flares?Fe.touch?"Tap Flares":"B for flares":"Break sight or land");else if(Ie)J=!0,W=Ie.sticky?"Enemy C4 attached \xB7 Exit now":"Grenade \xB7 Move! "+Math.max(0,Ie.at-k.time).toFixed(1)+"s";else if(X&&!En(k,t)&&!t.air)J=!0,W="Napalm \xB7 Move off the line \xB7 "+(X.start>k.time?(X.start-k.time).toFixed(1)+"s":Math.ceil(X.end-k.time)+"s left");else if(Z&&Z.hp<Z.maxHP)J=!0,W="Evacuate \xB7 "+Math.ceil(100*Z.hp/Z.maxHP)+"% structure"+(ke?" \xB7 Artillery":"");else if(ke){J=(!!Z||!En(k,t))&&!t.shield&&!t.air;let B=ke.shots[0].at-k.time;J&&e>=da&&(da=e+460,lt(1260,610,.3,.33),lt(840,410,.32,.17)),W="\u26A0 ARTILLERY \xB7 "+(J?"Move "+Math.ceil(io-te(t,ke))+" m":"In cover")+" \xB7 "+(B>0?B.toFixed(1)+"s":6-ke.landed+" left")}else oe?(J=te(oe,t)<ri&&!En(k,t),W="Blizzard \xB7 "+(J?"Move "+Math.ceil(ri-te(oe,t))+" m to escape":"Clear")+(oe.timer>0?" \xB7 "+oe.timer.toFixed(1)+"s":"")):t.launcher?W=R?t.reload?"Reloading launcher":t.lock===1?"Locked \xB7 Fire":t.lock?"Hold fire \xB7 "+Math.floor(t.lock*100)+"%":"Aim at heli \xB7 Hold fire":"No airborne target":k.bear&&te(k.bear,t)<19&&k.bear.leave>k.time&&t.ride<0?(J=k.bear.target===be,W="Polar bear \xB7 "+Math.ceil(te(k.bear,t))+" m \xB7 "+(J&&k.bear.swipe?"Dodge!":"Shoot to scare away")):le?W="Artillery \xB7 "+le.landed+" / 6 impacts":k.storms.length&&(W="Blizzard \xB7 "+(k.storms[0].timer>0?k.storms[0].timer.toFixed(1)+"s":"Impact"));Q("warning").hidden=!W||t.dead,Q("warning").textContent=W,Q("warning").classList.toggle("danger",J);let _e=(T.roof>=0||T.door>=0||!!T.pickup)&&k.time>=0&&!t.dead&&!l,ve=Q("ascend");if(ve.hidden=!_e||t.aim,_e&&(ve.textContent=(T.roof>=0?t.roof>=0?"\u2193  ":"\u2191  ":"")+T.label+(Fe.touch?"":"  \xB7  E")),Q("use").classList.toggle("ready",_e),Q("hint").textContent=_e||t.dead?"":t.climb?T.label:t.reload?"RELOADING":T.label?(Fe.touch?"Use \xB7 ":"E \xB7 ")+T.label:r===1&&!Fe.touch?t.aim?"I thermal"+(t.superScope?" \xB7 O change zoom":""):"Z or hold right click to scope":k.time<1&&!t.aim&&!Fe.touch?"K view \xB7 L prone \xB7 E use \xB7 P manual":"",Q("ammo").textContent=t.knife?"Knife  /  Covert":s.name+"  /  "+t.clips[r]+" \xB7 "+fs(t,r,s),Q("order").hidden=t.tank||t.mounted||t.air,Q("order").textContent=(Fe.touch?"":"Q  ")+ao[t.trap]+" \xD7 "+t.kit,Q("deviceHint").textContent=t.air?o.flares?"COUNTERMEASURES \xB7 1":"COUNTERMEASURES \xB7 0":t.mounted?t.cd>.35?"BRACING\u2026":"MOUNTED \xB7 PACK TO MOVE":t.tank?"BOREAL 90 \xB7 MAIN GUN":["58 DMG + SLOW \xB7 3.6 M","REVEAL \xB7 9 M / 9 S","FREEZE \xB7 3 S","FALSE RADAR PING","RIG CLOSED DOOR"][t.trap],_t&&wu(yn,_t,e),Fe.touch){for(let[B,K]of[["scope",t.aim],["dash",Fe.dash],["duck",t.low]])Q(B).setAttribute("aria-pressed",String(K));Q("use").textContent=o?"Exit":T.pickup?"Take":T.door>=0?"Door":_e?t.roof>=0?"Down":"Climb":a?"Ride":"Use"}!l&&e-Su>80&&(b_(t,i),Su=e)}function zm(n){if(requestAnimationFrame(zm),!Rn)return;let e=Ge((n-Cc)/1e3,0,.1);if(Cc=n,tn&&pn){ai&&(ai.gain.value=0);return}if(!tn){if(!_t.connected)return;let i=n-Tu;if(be&&i>3e3&&!Zi&&k.win<0&&qi("Waiting for the host\u2026"),!_t.modern&&i>25e3){_t.reset();return}if(!be&&Zi)return}let t=Xn.read();if(be){if(n>cs&&!_t.busy&&(_t.send({type:"input",round:vi,c:t}),Xn.spend(),cs=n+33),Zi)return}else{pa+=e,Pi[0]=t;for(let i=1;i<Pi.length;i++)n-Pc[i]>550&&(Pi[i]={yaw:k.players[i].yaw,pitch:k.players[i].pitch});for(;pa>=1/60&&k.win<0;)if(tn&&(Pi[1]=Fp(k)),Up(k,1/60,Pi),pa-=1/60,Xn.spend(),_t)for(let i=1;i<Pi.length;i++)for(let r of Im)Pi[i][r]=!1;_t&&!k.ending&&(k.win>=0||n>cs&&!_t.busy)&&(_t.send({type:"state",round:vi,...Lm()})&&(Au=k.id),cs=n+(Ii.length>2?66:45))}S_(e,n),hs.draw(k,be,Fe,e),k.win>=0&&(k.ending=(k.ending||0)+e)>1.48&&M_()}requestAnimationFrame(zm);})();
