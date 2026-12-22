(()=>{function bu(i,e,t){let n=[];for(let s of[1,-1])for(let[r,o,a]of[[34,69,3],[-50,180,2]]){let p=function(v,m,g,w,S,b,M,_=!1){let d={hall:h,x:l+v,z:c+m,w:g/2,d:w/2,h:b,base:S,k:M};f.parts.push(d),(_?i:e).push(d)},x=function(v,m){t.push({hall:h,x:l,z:c+v,w:2,d:.25,base:m,h:m+3,j:v<0?-1:1,k:"door",open:!1}),p(0,v,4,.4,m+3,m+4,"lintel")},l=r*s,c=o*s,h=n.length,f={id:h,x:l,z:c,levels:a,parts:[]};n.push(f);let u=i.findIndex(v=>v.x===l&&v.z===c);if(u<0)throw Error("Missing lodge");i.splice(u,1);for(let v=0;v<a;v++){let m=4*v;if(v){let g=v===1?1:-1;p(-g*1.7,0,8.6,12,m-.25,m,"deck");for(let w of[-1,1])p(g*4.3,w*4.5,3.4,3,m-.25,m,"deck");x(0,m);for(let w of[-1,1])p(w*2.27,0,.54,.4,m,m+4,"wall")}for(let g of[-1,1]){v?(p(0,g*5.8,4,.4,m,m+1,"sill"),p(0,g*5.8,4,.4,m+2.5,m+4,"lintel")):x(g*5.8,m);for(let w of[-1,1]){p(w*4,g*5.8,4,.4,m,m+1,"sill",!v),p(w*4,g*5.8,4,.4,m+2.5,m+4,"lintel");for(let S of[2.22,5.66])p(w*S,g*5.8,S<3?.44:.68,.4,m+1,m+2.5,"post")}p(g*5.8,0,.4,11.2,m,m+4,"wall",!v)}if(v<a-1){let g=v?-1:1;p(g*2.6,0,.2,6,m,m+5,"divider",!v);for(let w=0;w<20;w++)p(g*4.15,g*(2.85-.3*w),2.9,.3,m,m+(w+1)*.2,"tread")}}p(0,0,12.35,12.35,a*4-.24,a*4,"roof")}return n}function Oi(i,e){return i.halls?.find(t=>Math.abs(e.x-t.x)<6&&Math.abs(e.z-t.z)<6&&e.y<t.levels*4)}function Xp(i,e,t,n){for(let s of i.halls){let r=e-s.x,o=t-s.z;if(Math.abs(r)>=6||Math.abs(o)>=6)continue;let a=Math.round(n/4),l=a*4;if(Math.abs(r)>2.1&&Math.abs(o)<3.38){let c=r>0?0:1,h=r>0?1:-1;if(c<s.levels-1&&(a===c||a===c+1)){if(Math.abs(r)<3.13)return null;l=c*4+4*Math.min(1,Math.max(0,.5-o*h/6))}}return Math.abs(l-n)>.55?null:l}}function sr(i,e,t,n,s,r,o){let a=Xp(i,t,n,e.y);a===null||r(i,t,n,s,!1,a??0)||(e.x=t,e.z=n,e.y=a??o(t,n,i.map))}function Su(i,e,t,n,s){let r=[],o=[],a=[[31,177],[-20,70],[-58,63],[[19,26],[9,30],[12,29]][i]];for(let[l,[c,h]]of a.entries())for(let f of[1,-1]){let S=function(b,M,_,d,y,A,E="wall"){let P={x:p+b,z:x+M,w:_/2,d:d/2,h:A,base:y,k:E,hut:g};(E==="roof"?t:e).push(P),w.parts.push(P)},u=e.findIndex(b=>b.x===f*c&&b.z===f*h&&["radar","lab","shed","lodge"].includes(b.k));if(u<0)throw Error("Missing armory site");let{x:p,z:x,w:v,d:m}=e.splice(u,1)[0],g=r.length,w={id:g,x:p,z:x,w:v,d:m,j:f,hp:200,parts:[]};r.push(w);for(let b of[-1,1]){let M=b*(m-.22),_=b*(v-.22);n.push({x:p,z:x+M,w:2,d:.25,h:3,base:0,k:"door",hut:g,open:!1,j:b}),S(0,M,4,.44,3,4.15,"lintel");for(let d of[-1,1]){let y=v-2,A=d*(2+y/2);S(A,M,y,.44,0,1.07,"sill"),S(A,M,y,.44,2.44,4.15,"lintel");for(let E of[-1,1])S(A+E*(y/2-.31),M,.62,.44,1.07,2.44,"lintel");S(_,d*(m+2)/2,.44,m-2,0,4.15)}S(_,0,.44,4,0,1.07,"sill"),S(_,0,.44,4,2.44,4.15,"lintel")}S(0,0,2*v+.4,2*m+.4,4.15,4.56,"roof"),S(-f*2.25,-f*1.3,.38,3.35,0,2.62,"partition"),s.push({x:p-3*f,z:x-2*f,y:0,cool:0,hut:g}),o.push({x:p+3*f,z:x-f,y:0,k:l%2?9:8,at:0})}for(let l of[1,-1])o.push({x:-4*l,z:182*l,y:0,k:7,at:0}),o.push({x:-29*l,z:45*l,y:0,k:7,at:0});return{huts:r,loot:o}}function wu(i,e){if(!(e.ride>=0||e.climb||e.dead||e.roof>=0))return i.loot.find(t=>t.at<=i.time&&(t.k!==7||!e.cannon)&&oe(e,t)<2.4&&At(i,e,t,1.25,1.25))}function wc(i,e){return i.huts.find(t=>t.hp&&Math.abs(e.x-t.x)<t.w&&Math.abs(e.z-t.z)<t.d&&e.y<4)}function Tu(i,e,t,n,s){t.at=i.time+(t.k===7?45:30),t.k===7?e.cannon=!0:(e.rare=t.k,e.special=!0),e.launcher=!1,e.lock=0,e.reload=0,e.cd=.26,e.clips[t.k]=s[t.k].cap,n(i,"message",e.i,{text:t.k===7?"Cannon packed \xB7 Mount on snow or a roof":s[t.k].name+" \xB7 Added to weapon cycle"})}function Au(i,e,t){if(!e.cannon||e.ride>=0||e.dead||e.climb)return;let n=s=>t(i,"message",e.i,{text:s});if(!e.mounted&&e.freeze)return n("Frozen \xB7 Wait to mount");e.mounted=!e.mounted,e.cd=e.mounted?.83:.37,e.reload=0,e.aim=!1,e.launcher=!1,e.lock=0,e.lean=0,e.camo=e.blend=e.shield=0,e.prone=e.low=!1,n(e.mounted?"Cannon braced \xB7 Pack to move":"Cannon packed")}function rr(i,e,t,n,s,r){for(let o of i.huts){if(!o.hp)continue;let a=Math.max(0,Math.abs(e.x-o.x)-o.w),l=Math.max(0,Math.abs(e.z-o.z)-o.d),c=Math.max(0,e.y-4.65,-e.y);if(Math.hypot(a,l,c)>n)continue;let h=Math.max(0,o.hp-t);if(i.structure(o.id,h),h)r(i,"message",s,{text:"Armory hit \xB7 "+h+" / 200"});else{r(i,"collapse",s,{x:o.x,y:1.6,z:o.z,hut:o.id});for(let f of i.players)!f.off&&!f.dead&&oe(f,o)<10&&r(i,"message",f.i,{text:"Roof gone \xB7 Find new cover"})}}}function Eu(i){return{sites:i.huts.map(e=>e.hp),stock:i.loot.map(e=>e.at)}}function Cu(i,e){e.sites?.forEach((t,n)=>i.structure(n,t)),e.stock?.forEach((t,n)=>i.loot[n].at=t)}var oa=88,Vn=200,Tc=186,Ru=[-40,-46,-38],qp=[24,22,26];function Yp(i){let e=[];for(let t of[1,-1])e.push({x:t*Ru[i],z:128*t,d:qp[i],w:14,j:t,name:["Blue Hollow","Freight Cut","Wolf Hollow"][i]}),e.push({x:73*t,z:[52,55,50][i]*t,d:[17,20,19][i],w:12,j:t,name:["Signal Gap","Salt Grotto","Fox Den"][i]});return e}function Un(i,e,t=0){let n=Math.abs(e);if(n<=96||n>=160)return 0;let s=i*Math.sign(e),r=(n-96)*Math.PI/64,o=Math.sin(r),a=t===2?18*Math.sin(r*2):t===1?-10:3,l=(h,f)=>Math.max(0,1-Math.abs(s-a-h)/f);return Math.max(0,Math.min(1,(Math.abs(s-Ru[t])-10)/15))*o*o*((t===2?23:t===1?19:21)*l(45,36)+(t===1?13:11)*l(-64,27)-4*l(0,22)+1.7*Math.sin(.21*s+2*r)*Math.cos(3*r))}var ei=["Kestrel Relay","Drift Terminal","Ghost Pass"],Ac=["Daybreak \u2022 Satellite array and a central transmitter hall","Blue hour \u2022 Freight cranes, stacked containers and loading bays","Overcast \u2022 Timber cabins, rock cuts and a forest road"];function rt(i,e,t=0){let n=e*Math.sign(i);return Math.abs(Math.abs(i)-48)<=5.1&&n>=37&&n<=65?Math.min(5,(65-n)*5/18):Un(i,e,t)}var Zp={sled:100,heli:320,tank:480},Pu={sled:30,heli:45,tank:60},os={sled:"Snowmobile",heli:"Helicopter",tank:"Tank"};function aa(i){let e=[],t=[],n=[],s=[],r=[],o=[],a=[],l=[],c=(S,b,M,_,d,y,A=0)=>e.push({x:S,z:b,w:M/2,d:_/2,h:d,k:y,base:A}),h=(S,b,M,_,d,y)=>{for(let A of[1,-1])c(S*A,b*A,M,_,d,y)},f=(S,b,M=6,_=2.6,d=2.7)=>h(S,b,M,_,d,"freight"),u=(S,b,M=6,_=1,d=1.06)=>h(S,b,M,_,d,"barrier"),p=(S,b,M=11,_=9,d=5.8,y=["lab","shed","lodge"][i])=>h(S,b,M,_,d,y),x=S=>S.forEach(([b,M])=>h(b,M,2,2,10,"pine"));for(let S of[1,-1]){let b=(M,_,...d)=>c(S*M,S*_,...d);for(let[M,_,d]of[["sled",-7,177],["heli",12,176]])n.push({x:S*_,z:S*d,y:0,yaw:S===1?0:Math.PI,type:M,driver:-1,hp:100,respawn:0,speed:0,ox:S*_,oz:S*d}),o.push({x:S*_,z:S*d,type:M});for(let[M,_]of[[-42,175],[43,145],[-49,119],[14,86],[-36,61],[31,25],[72,4],[-20,17]])r.push({x:S*M,z:S*_,cool:0});for(let[M,_]of[[-27,43],[28,89],[-24,172]]){let d=(A,E,...P)=>b(M+A,_+E,...P),y=l.length;s.push({x:M*S,z:_*S,type:"bunker"}),l.push({x:M*S,z:_*S,j:S,h:4.49,lx:(M-8.2)*S,lz:_*S});for(let A of[-4.5,4.5])d(A,-5,5,.7,4,"wall");d(0,-5,4,.7,1.08,"barrier"),d(0,-5,4,.7,4,"lintel",2.3),d(-6.65,0,.7,10,4,"wall"),d(6.65,-3,.7,4,4,"wall"),d(6.65,4,.7,2,4,"wall"),d(-4,5,6,.7,4,"wall"),d(5,5,4,.7,4,"wall"),d(-4,1,2,2,2,"case");for(let[A,E,P,I]of[[1,5,2,.34],[6.65,1,.34,2]])d(A,E,P*2,I*2,4,"lintel",3),a.push({x:(M+A)*S,z:(_+E)*S,w:P,d:I,h:3,base:0,k:"door",roof:y,open:!1});t.push({x:M*S,z:_*S,w:7.25,d:5.3,h:4.4,base:4,k:"roof"});for(let A of[-3.35,3.35])t.push({x:(M+A)*S,z:(_-4.85)*S,w:3.32,d:.25,base:4.4,h:5.42,k:"parapet",roof:y});t.push({x:(M+3.9)*S,z:(_+2)*S,w:1.3,d:1.1,base:4.4,h:6.28,k:"case",roof:y})}s.push({x:48*S,z:39*S,type:"deck"}),b(48,37,10.4,.55,5.96,"rail"),b(44.5,40,2,3,7.1,"case",5),b(51.3,45,2,2,7.1,"case",5);for(let M of[43,53]){b(M,42,.56,10,5.97,"rail");for(let _=0;_<9;_++)b(M,48+_*2,.56,2,5-(_+.5)*5/9+1.1,"rail")}}p(31,177,14,12,7),p(-50,180,11,12,7),p(64,168,10,12,7,i===0?"radar":i===1?"shed":"lodge"),f(1,163,11,3);for(let S of[1,-1])c(0,163*S,24,2.9,5.4,"lintel",2.62);u(-10,166),f(18,159,3,8),f(-55,163,7),f(-12,89,10),u(-45,90,8),u(60,87,10),x([[-38,188],[47,182],[73,188],[-76,168],[-36,154],[55,155],[-65,94],[80,92],[9,103],[-29,115],[25,136],[-72,144],[70,111],[-78,128],[57,137],[-56,132]]);for(let[S,b,M,_,d]of[[-36,107,6,6,5],[31,111,7,8,6],[71,132,7,11,5],[-61,149,7,8,5],[-15,138,5,9,4],[14,122,4,7,4],[48,151,5,5,3],[-45,124,3,3,2.4]])h(S,b,M,_,d,"rock");if(i===2&&x([[-14,116],[34,126],[65,131],[30,145],[42,135],[-62,117],[-27,129],[-16,153],[78,117],[-42,145],[8,142],[26,103],[69,146],[-77,105],[-30,145]]),i===1&&(f(-5,109,9),f(18,144,8),f(6,128,3,9),f(-30,93),h(-64,165,3,4,12,"crane")),i===0&&(p(-59,85,11,10,7,"radar"),f(-12,144,9),u(6,116,7)),p(-20,70,11,10,6),p(34,69,12,10,6),f(1,55,11,3),u(-10,56,6),f(20,50,3,10),f(-43,52,6),p(65,47,11,14,7),p(-58,63,13,9),u(63,31,9),f(-71,48,9),u(32,43,6),f(-12,34,3,7),x([[-37,73],[40,80],[63,71],[-76,69],[78,39],[-56,43],[36,52],[-41,34],[75,15],[-65,28]]),i===0)p(19,26,14,12,8,"radar"),p(-10,18,9,12,5),p(-66,16,12,12,7,"radar"),p(57,7,9,18,5),f(3,34,3,12),f(37,11,5,10),u(-21,7),u(7,16,3,7),f(-34,23,5,3),f(68,22,8),f(78,0,3,12),h(10,0,2,10,6,"wall"),h(4,6,4,2,2,"case"),t.push({x:0,z:0,w:11.3,d:5.6,h:6.4,base:6,k:"roof"}),x([[31,34],[-38,5],[-15,25],[61,20],[-75,10]]);else if(i===1){p(9,30,13,9,7),p(-65,10,12,15,8);for(let S of[[-15,22,11,3,5.4],[-7,14,3,12],[1,21,3,10],[10,14,11,3],[20,5,3,13,5.4],[10,3,3,12],[-32,16,3,13],[36,27,3,11,5.4],[61,21,11,3],[57,10,3,11],[75,27,3,13],[74,8,11,3],[34,4,4,9]])f(...S);for(let S of[[-14,6],[5,8],[-37,28],[28,15],[-53,23]])u(...S);h(40,0,3,4,12,"crane")}else{for(let S of[[12,29],[27,11],[-17,11],[64,11],[-63,33],[-38,17]])p(...S);for(let S of[[-23,24,5,10,4],[5,6,6,7,4.6],[35,32,6,9,6],[59,25,8,7,4],[79,19,7,14,5],[10,17,4,4,3],[-35,7,7,6,4],[-12,24,6,5,4]])h(...S,"rock");x([[0,27],[3,23],[-6,29],[16,5],[33,22],[39,12],[-29,6],[23,35],[68,26],[57,5],[79,7],[-41,24],[-41,15],[-16,3],[-7,16],[28,26],[-56,15],[-71,15],[-70,10]])}for(let S of[1,-1]){let b=-14*S,M=180*S;n.push({x:b,z:M,y:0,yaw:S===1?0:Math.PI,type:"tank",driver:-1,respawn:0,speed:0,ox:b,oz:M}),o.push({x:b,z:M,type:"tank"})}for(let S of n)S.max=Zp[S.type],S.hp=S.max,S.type==="heli"&&(S.flares=1,S.jam=0);for(let S of[1,-1]){let b=(i===2?13:12)*S,M=(i===2?69:70)*S,_=14.5,d=l.length;l.push({x:b,z:M,h:_,j:S,tower:!0,lx:b-8.2*S,lz:M,rx:b+8.2*S}),s.push({x:b,z:M,type:"tower"}),t.push({x:b,z:M,w:7.25,d:5.3,h:_-.09,base:_-.6,k:"roof"});for(let y of[-1,1]){t.push({x:b,z:M+y*4.95,w:7.14,d:.24,h:_+1,base:_-.15,k:"parapet",roof:d});for(let A of[-1,1])c(b+y*6,M+A*4,.74,.74,_-.6,"pylon"),t.push({x:b+y*6.92,z:M+A*3.1,w:.22,d:1.78,h:_+1,base:_-.1,k:"parapet",roof:d})}t.push({x:b+3*S,z:M+1.9*S,w:1.36,d:1,h:_+2.13,base:_-.1,k:"case",roof:d})}for(let{x:S,z:b}of e.filter(M=>M.k==="crane")){let _=l.length;l.push({x:S,z:b,h:14.15,j:1,crane:!0,lx:S,lz:b+4.4,rx:S,rz:b-4.4}),t.push({x:S,z:b,w:3.65,d:3.65,base:14.15-.52,h:14.15-.09,k:"roof"});for(let d of[-1,1]){t.push({x:S+d*3.52,z:b,w:.13,d:3.6,base:14.15-.1,h:14.15+.92,k:"parapet",roof:_});for(let y of[-1,1])t.push({x:S+y*2.35,z:b+d*3.52,w:1.25,d:.13,base:14.15-.1,h:14.15+.92,k:"parapet",roof:_})}}let v=Yp(i);for(let S of v)e=e.filter(b=>Math.abs(b.x-S.x)>S.w+b.w+1||Math.abs(b.z-S.z)>S.d+b.d+5),r=r.filter(b=>Math.abs(b.x-S.x)>S.w+1||Math.abs(b.z-S.z)>S.d+2),r.push({x:S.x+7*S.j,z:S.z,cool:0});let m=bu(e,t,a),{huts:g,loot:w}=Su(i,e,t,a,r);for(let S of e){let b=Un(S.x,S.z,i);b&&(S.h+=b,S.base=b-3,S.slope=!0)}for(let S of r)S.y=rt(S.x,S.z,i);for(let S of v){let b=(M,_,d,y)=>c(S.x+M*(S.w+_)/2,S.z+d,S.w-_,2*y,7,"cliff",-3);b(-S.j,5.8,0,S.d),b(S.j,9.5,0,5);for(let M of[-1,1])b(S.j,5.8,M*(S.d+5)/2,(S.d-5)/2),c(S.x+M*4.25,S.z+M*S.d*.48,3.1,4,2.75,"spire");for(let M=0;M<8;M++){let _=(M+.5)/4-1;t.push({x:S.x,z:S.z+_*S.d,w:S.w,d:S.d/8,h:9+15*(1-Math.abs(_)),k:"vault",base:6})}}return{map:i,halls:m,caves:v,walls:e,ceilings:t,vehicles:n,posts:s,med:r,pads:o,doors:a,roofs:l,huts:g,loot:w,solid:e.concat(t,a),structure(S,b){let M=g[S];if(!M||M.hp===b)return;let _=!!M.hp!=!!b;if(M.hp=b,!_)return;let d=y=>y.hut==null||g[y.hut].hp;this.walls=e.filter(d),this.ceilings=t.filter(d);for(let y of a)y.hut===S&&(y.broken=!b,b||(y.open=!0));this.solid=this.walls.concat(this.ceilings,a),this.traps&&(this.traps=this.traps.filter(y=>!a[y.door]?.broken)),ra.delete(this)}}}function Vt(i,e,t,n=.45,s=!1,r=0){return r>0&&i.halls?.some(o=>Math.abs(e-o.x)<6+n&&Math.abs(t-o.z)<6+n&&(Math.abs(e-o.x)>5.6-n||Math.abs(t-o.z)>5.6-n||Math.abs(t-o.z)<.2+n&&Math.abs(e-o.x)>2-n&&Math.abs(e-o.x)<2.54+n))||Math.abs(e)>oa-n||Math.abs(t)>Vn-n||!s&&i.doors.some(o=>!o.open&&Math.abs(o.base-r)<2.1&&Math.abs(o.x-e)<o.w+n&&Math.abs(o.z-t)<o.d+n)||i.walls.some(o=>o.k!=="lintel"&&(o.k!=="divider"||o.h>r)&&Math.abs(o.x-e)<o.w+n&&Math.abs(o.z-t)<o.d+n)}var oe=(i,e)=>Math.hypot(i.x-e.x,i.z-e.z),Zt=(i,e)=>Math.atan2(e.x-i.x,i.z-e.z),We=(i,e,t)=>Math.min(t,Math.max(e,i)),Fn=i=>Math.atan2(Math.sin(i),Math.cos(i));function as(i,e,t,n,s,r,o,a=260,l=0,c=null){let h=null,f=a;for(let u of i.solid){if(u.open)continue;let p=u.x-e,x=u.z-n,v=u.w+l,m=u.d+l;if(Math.abs(p)>Math.abs(s)*f+v||Math.abs(x)>Math.abs(o)*f+m)continue;let g=0,w=f;if(s){let S=(p-v)/s,b=(p+v)/s;g=Math.max(g,Math.min(S,b)),w=Math.min(w,Math.max(S,b))}if(!(g>w)){if(o){let S=(x-m)/o,b=(x+m)/o;g=Math.max(g,Math.min(S,b)),w=Math.min(w,Math.max(S,b))}if(!(g>w)){if(r){let S=(u.base-t)/r,b=(u.h-t)/r;g=Math.max(g,Math.min(S,b)),w=Math.min(w,Math.max(S,b))}else if(t<u.base||t>u.h)continue;g<=w&&(f=g,h=u)}}}if(t+Math.min(0,f*r)<25){for(let u=0;u<f;u+=.75)if(t+u*r<Un(e+u*s,n+u*o,i.map)-.001){let p=Math.max(0,u-1),x=u;for(let v=0;v<6;v++){let m=(p+x)*.5;t+r*m<Un(e+m*s,n+m*o,i.map)?x=m:p=m}f=x,h=null;break}}if(r<0||t<5)for(let u of[-1,1]){let p=(5-t)/r;p>0&&p<f&&Math.abs(e+s*p-48*u)<5.1&&u*(n+o*p)>=37&&u*(n+o*p)<=47&&(f=p,h=null),p=(5*(65-u*n)-18*t)/(18*r+5*u*o),p>0&&p<f&&Math.abs(e+s*p-48*u)<5.1&&u*(n+o*p)>=47&&u*(n+o*p)<=65&&(f=p,h=null)}if(c&&f<a){let u=e+s*f,p=t+r*f,x=n+o*f;if(h){let v=h,m=Math.abs(Math.abs(u-v.x)-v.w),g=Math.abs(Math.abs(x-v.z)-v.d),S=Math.min(Math.abs(p-v.h),Math.abs(p-v.base))<Math.min(m,g)?"y":m<g?"x":"z";c.face=S==="x"?Math.sign(u-v.x):S==="y"?p>=(v.base+v.h)/2?2:-2:3*Math.sign(x-v.z),c.kind=c.face===2?"snow":v.k}else c.kind="snow",c.face=2}return f}function At(i,e,t,n,s,r=0){let o=oe(e,t)||.001;return as(i,e.x,n,e.z,(t.x-e.x)/o,(s-n)/o,(t.z-e.z)/o,o,r)>=o-.01}var ra=new WeakMap;function ls(i,e,t){let n=v=>{let m=v.x-e.x,g=v.z-e.z;for(let w of i.walls){if(w.k==="lintel")continue;let S=w.w+.45,b=w.d+.45,M=w.x-e.x,_=w.z-e.z;if(!(Math.abs(M)>S+Math.abs(m)||Math.abs(_)>b+Math.abs(g))&&Math.abs(M-m*.5)<=S+Math.abs(m*.5)&&Math.abs(_-g*.5)<=b+Math.abs(g*.5)&&Math.abs(M*g-_*m)<S*Math.abs(g)+b*Math.abs(m))return!1}return!0};if(n(t))return Zt(e,t);let s=177,r=s*(Vn*2+1),o=v=>v%s-88,a=v=>Math.floor(v/s)-Vn;if(!ra.has(i)){let v=new Uint8Array(r);v.fill(1);for(let m=0;m<r;m++)(Math.abs(o(m))===88||Math.abs(a(m))===Vn)&&(v[m]=0);for(let m of i.walls)if(m.k!=="lintel")for(let g=Math.ceil(m.z-m.d-.49);g<=m.z+m.d+.49;g++)for(let w=Math.ceil(m.x-m.w-.49);w<=m.x+m.w+.49;w++)v[(g+Vn)*s+w+88]=0;ra.set(i,{free:v,prev:new Int32Array(r),q:new Int32Array(r)})}let{free:l,prev:c,q:h}=ra.get(i),f=Math.round(e.x)+88+(Math.round(e.z)+Vn)*s,u=1,p=f,x=1/0;h[0]=f,c.fill(-1),c[f]=f;for(let v=0;v<u;v++){let m=h[v],g=(o(m)-t.x)**2+(a(m)-t.z)**2;if(g<x&&(x=g,p=m,x<1))break;for(let w=0;w<4;w++){let S=m+(w===0?1:w===1?-1:w===2?s:-s);l[S]&&c[S]===-1&&(c[S]=m,h[u++]=S)}}for(;p!==f;){let v={x:o(p),z:a(p)};if(c[p]===f||oe(e,v)<24&&n(v))return Zt(e,v);p=c[p]}return Zt(e,t)}var Iu=75,Jp=3.2,Kp=.46,or=16,Ec=[[0,0],[-6,-3],[5,4],[0,-7],[-4,6],[7,-2]];function ti(i){return Number.isFinite(i?.x)&&Number.isFinite(i?.z)&&Math.abs(i.x)<=88&&Math.abs(i.z)<=200}function Lu(i,e){return{x:Math.round(We(i,0,1)*176-88),z:Math.round(We(e,0,1)*400-200)}}function Du(i,e,t){let n=Ec.map(([s,r],o)=>{let a=We(t.x+s,-88,88),l=We(t.z+r,-200,200),c=rt(a,l,i.map);for(let h of i.solid)!h.open&&h.k!=="pine"&&Math.abs(h.x-a)<=h.w&&Math.abs(h.z-l)<=h.d&&(c=Math.max(c,h.h));return{x:a,z:l,y:c,at:i.time+Jp+o*Kp}});return{i:e,x:t.x,z:t.z,shots:n,landed:0}}function ar(i,e){return i.barrages.find(t=>t.i%2!==e.i%2&&oe(e,t)<or)}var lr=["Cover","Attack","Protect","Medic"],Nu=60;function cs(i){if(!ti(i))return[];let e={x:We(i.x,-71,71),z:We(i.z,-195,195)},t=[{x:e.x-17,z:e.z},{x:e.x+17,z:e.z}];if(!Array.isArray(i.line))return t;let n=[],s=Nu;for(let r of i.line.slice(0,42)){if(!ti(r))return[];let o={x:We(r.x,-83,83),z:We(r.z,-195,195)},a=n.at(-1);if(!a){n.push(o);continue}let l=oe(a,o);if(!(l<.75)){if(l>=s){n.push({x:a.x+(o.x-a.x)*s/l,z:a.z+(o.z-a.z)*s/l}),s=0;break}n.push(o),s-=l}}return s>Nu-3?t:n}var hs=i=>i.reduce((e,t,n)=>n?e+oe(t,i[n-1]):0,0);function no(i,e){for(let t=1;t<i.length;t++){let n=i[t-1],s=i[t],r=oe(n,s);if(r>=e)return{x:n.x+(s.x-n.x)*e/r,z:n.z+(s.z-n.z)*e/r};e-=r}return i.at(-1)}function us(i,e){let t=i.line||cs(i);return t.some((n,s)=>{if(!s)return!1;let r=t[s-1],o=n.x-r.x,a=n.z-r.z,l=We(((e.x-r.x)*o+(e.z-r.z)*a)/(o*o+a*a||1),0,1);return(e.x-r.x-l*o)**2+(e.z-r.z-l*a)**2<=25})}function la(i,e,t){i.save(),i.lineWidth=10,i.lineJoin=i.lineCap="round",i.strokeStyle=t,i.beginPath(),e.forEach((n,s)=>s?i.lineTo(n.x,n.z):i.moveTo(n.x,n.z)),i.stroke(),i.lineWidth=.7,i.strokeStyle="#ffe3a8",i.stroke(),i.restore()}function Uu(){let i=1;return(e,t,n,s,r,o,a,l,c=32)=>{let h=e.position.x,f=e.position.y,u=e.position.z,p=Math.sin(t),x=Math.cos(t),v=Math.cos(n),m=Math.sin(n),g=-s*v*p+r*x,w=o-s*m,S=s*v*x+r*p,b=1;if(!a(h+g,f+w,u+S)){let M=0,_=1;for(let d=0;d<7;d++){let y=(M+_)/2;a(h+g*y,f+w*y,u+S*y)?M=y:_=y}b=M}return i=Math.min(b,i+Math.max(l,0)*2.8),i*s<Math.min(s*.68,s>9?7:4.25)?!1:(e.position.set(h+g*i,f+w*i,u+S*i),e.lookAt(h+c*p*v,f+c*m,u-c*x*v),!0)}}function Fu(i,e,t,n){let s=document.getElementById("perspective"),r=e+"-view",o;try{o=localStorage.getItem(r)}catch{}i.third=o?o==="third":e==="polar";function a(){s.textContent=i.third?"3P":"1P",s.title="Switch to "+(i.third?"first":"third")+" person (K)",s.setAttribute("aria-label",s.title)}function l(){if(t()){i.third=!i.third;try{localStorage.setItem(r,i.third?"third":"first")}catch{}a(),n(i.third?"Third person \xB7 Aim for first person":"First person")}}a(),s.onclick=l,addEventListener("keydown",c=>{c.code==="KeyK"&&!c.repeat&&l()})}var Ge=(i,e)=>(i&1)===(e&1),ca=i=>i%2?-1:1,cr=i=>(i%2?"Ember":"Frost")+" "+(1+(i>>1)),Fs=(i,e)=>i.hold?Math.floor(i.clock[e%2]+1e-7):i.players.reduce((t,n)=>t+(Ge(e,n.i)?n.score:0),0),zn={x:0,z:0,r:13};function zu(i,e){if(!i.hold||i.win>=0)return;let t=0;for(let n of i.players)!n.off&&!n.dead&&!n.shield&&!n.climb&&n.ride<0&&n.y<3&&oe(n,zn)<=zn.r&&(t|=1<<n.i%2);if(i.control=t,t===1||t===2){let n=t-1,s=i.long?90:60;i.clock[n]=Math.min(s,i.clock[n]+e),i.clock[n]>=s-1e-7&&(i.clock[n]=s,i.win=n)}}function En(i,e,t=!1,n=!1){let s,r=1/0;for(let o of i.players)if(!Ge(e.i,o.i)){let a=oe(e,o)+(o.off?5e3:o.dead?3e3:o.shield?2e3:0)+(n&&!o.air?1300:0);t&&(a+=310*Math.abs(Fn(Zt(e,o)-e.yaw))),a<r&&(r=a,s=o)}return s}var Cc=i=>i.crane?"crane":i.tower?"sniper tower":"bunker";function ha(i,e,t,n=!1){let s=i.roofs[t];if(!s)return null;if(s.building)return summitOps.route(i,e,t,n);let r=e.roof>=0,o=e.x-s.x,a=e.z-s.z,l=s.crane?1.5:7,c=s.crane?2:5.35,h=Math.hypot(Math.max(0,Math.abs(o)-l),Math.max(0,Math.abs(a)-c)),f=e.gun===1?12:6;if(r?e.roof!==t:h>f||!s.crane&&!s.tower&&Math.abs(o)<7&&Math.abs(a)<5.32)return null;let u=[];function p(x,v,m,g,w=!1){let S={n:t,down:r,x:s.x+x,z:s.z+v,tx:s.x+m,tz:s.z+g,rope:n||!w,gap:h},b=oe(e,S);!r&&b>f+3||(S.cost=b-(w?2.5:0),u.push(S))}for(let x of[-1,1])if(s.crane){p(0,x*4.4,0,x*2.45,!0);let v=We(o,-2.64,2.64);p(v,x*4.4,v,x*2.35)}else if((s.tower||x===-s.j)&&p(x*8.2,0,x*5.65,0,!0),!r||n){for(let v of[We(a,-3.5,3.5),0,-2.6,2.6])p(x*8.25,v,x*5.85,v);for(let v of[We(o,-5.6,5.6),0,-3,3])p(v,x*6.45,v,x*3.6)}u.sort((x,v)=>x.cost-v.cost);for(let x of u)if(!Vt(i,x.x,x.z,.48)&&!(!r&&!At(i,e,x,e.y+1,rt(x.x,x.z,i.map)+1,.33))&&!i.ceilings.some(v=>v.roof===t&&Math.abs(x.tx-v.x)<v.w+.46&&Math.abs(x.tz-v.z)<v.d+.46))return x;return null}function Rc(i,e,t=!1){if(e.ride>=0||e.dead||e.climb)return null;if(e.roof>=0)return ha(i,e,e.roof,t);let n=null;for(let s=0;s<i.roofs.length;s++){if(oe(i.roofs[s],e)>22)continue;let r=ha(i,e,s,t);r&&(!n||r.gap<n.gap)&&!(i.roofs[s].building&&n&&i.roofs[n.n].crane&&n.gap<=6)&&(n=r)}return n}function ua(i,e){if(!e)return!1;let t=e.rope;return i.climb={...e,elapsed:0,duration:t?.98:1.55,ox:i.x,oz:i.z,oy:i.y},i.low=i.prone=!1,i.lean=0,i.aim=!1,i.shield=0,i.blend=0,!0}function Pc(i,e,t){let n=e.climb,s=i.roofs[n.n];n.elapsed+=t;let r=Math.min(1,n.elapsed/n.duration),o=n.down?1-r:r,a=(u,p,x)=>u+(p-u)*We(x,0,1),l=n.hatch?s.h-4.06:rt(n.x,n.z,i.map),c=o/.24,h=(o-.79)/.21;e.x=a(a(n.down?n.x:n.ox,n.x,c),n.down?n.ox:n.tx,h),e.z=a(a(n.down?n.z:n.oz,n.z,c),n.down?n.oz:n.tz,h);let f=s.h+(n.rope?1.07:.15);e.y=a(a(a(n.down?l:n.oy,l,c),f,(o-.24)/.55),s.h,h),r>=1&&(e.roof=n.down?-1:n.n,e.climb=null,e.y=n.down?l:s.h)}function Ou(i,e,t,n){if(!ti(t)||!lr.includes(t.job))return;let s=i.squad.filter(r=>Ge(r.i,e.i)&&r.hp);if(s.length){if(t.job==="Medic"&&!s.some(r=>r.slot===0))return n(i,"message",e.i,{text:"Medic down"});if(t.job==="Medic")return summitOps.request(i,e,s.find(o=>!o.slot));for(let r of s)r.order=t.job,r.leader=e.i,r.mark={x:t.x,z:t.z},r.think=0,r.wing=null;n(i,"message",e.i,{text:"Orders received \xB7 "+t.job})}}function jp(i,e,t){let n=Oi(i,e),s=Oi(i,t);if(n){let r=n,o=e.x-r.x,a=e.z-r.z,l=s===r?Math.round(t.y/4):0,c=Math.round(e.y/4),h=Math.abs(o)>3&&Math.abs(a)<3.65&&(o>0?e.y<=4:r.levels===3&&e.y>=4);if(h||l!==c){let f=h?o>0?0:1:Math.min(c,l<c?c-1:c),u=f?-1:1,p=l>f?1:-1,x=r.x+u*4.1,v=r.z+u*p*4.3;return h||Math.abs(e.x-x)<.72&&Math.abs(e.z-v)<.85?{x,z:r.z-u*p*4.45}:Math.abs(e.z-v)>.75?{x:r.x,z:v}:{x,z:v}}if(s!==r)return{x:r.x,z:r.z+Math.sign(t.z-r.z||1)*7};if(Math.sign(t.z-r.z)!==Math.sign(a)&&Math.abs(a)>1)return{x:r.x,z:r.z}}else if(s){let r=e.z>s.z?1:-1;return Math.abs(e.x-s.x)>1.2||Math.abs(e.z-s.z)>7.8?{x:s.x,z:s.z+r*7}:{x:s.x,z:s.z+r*4}}return t}function io(i,e,t,n=1.6){if(!t||oe(e,t)<n&&Math.abs((t.y??e.y)-e.y)<2)return null;let s=jp(i,e,t);return Oi(i,e)?(e.waypoint=s,Math.atan2(s.x-e.x,e.z-s.z)):ls(i,e,s)}var $p=(i,e=!1)=>We(.285-i*.0045,.06,.26)*(e?.72:1);function Qp(i,e,t){let n=oe(e,t);if(n>52)return e.wing=null,t;if(!e.slot)return n>22?t:null;if(!e.wing||oe(e.wing.origin,t)>11||e.wing.id!==t.i){let s=Zt(i.players[e.i],t),r=e.slot===1?-1:1,o=Math.cos(s)*r,a=Math.sin(s)*r;e.wing=null;for(let l of[17,12,21,8])for(let c of[4,11,-6]){let h={x:t.x+o*l+a*c*r,z:t.z+a*l-o*c*r};if(Vt(i,h.x,h.z,.85))continue;let f=At(i,h,t,rt(h.x,h.z,i.map)+1.4,t.y+1.2);if((!e.wing||f)&&(e.wing={...h,id:t.i,origin:{x:t.x,z:t.z}}),f)return e.wing}}return e.wing&&oe(e,e.wing)>2?e.wing:null}var Gu=new WeakMap;var em=(i,e)=>!Vt(i,e.x,e.z,1.15)&&!i.ceilings.some(t=>Math.abs(t.x-e.x)<t.w+1&&Math.abs(t.z-e.z)<t.d+1)&&!i.vehicles.some(t=>!t.respawn&&oe(t,e)<4)&&!i.players.some(t=>oe(t,e)<(t.i===e.i?3:10))&&!i.fires.some(t=>us(t,e));function tm(i,e,t){let n=[];for(let s=0;s<3;s++){let r=!1;e:for(let o of[6,11,15,20,26,33,42])for(let a=0;a<24;a++){let l=s*2.094+a*.262,c=t.x+o*Math.cos(l),h=t.z+o*Math.sin(l);if(!(!em(i,{x:c,z:h,i:e})||n.some(f=>oe(f,{x:c,z:h})<5))){n.push({i:e,slot:s,x:c,z:h,y:rt(c,h,i.map)+27+3*s,hp:110,order:"Attack",leader:e,until:i.time+80,yaw:e?Math.PI:0,air:!0,walk:0,hit:0,next:0,think:0}),r=!0;break e}}if(!r)return[]}return n}function Vu(i,e,t,n){let s=e.i;if(t.directive&&Ou(i,e,t.directive,n),ti(t.drop)&&i.dropAt[s]<=i.time){let r=tm(i,s,t.drop);if(r.length!==3){n(i,"message",s,{text:"No clear drop zone \xB7 Choose open snow"});return}for(let o of i.players)Ge(o.i,s)&&(i.dropAt[o.i]=i.time+90);i.squad.push(...r),n(i,"drop",s,{x:t.drop.x,z:t.drop.z})}if(ti(t.burn)&&e.napalm){if(i.fires.some(l=>Ge(s,l.i))){n(i,"message",s,{text:"Team napalm already active \xB7 Charge saved"});return}let r=cs(t.burn);if(!r.length)return;e.napalm=!1;let{x:o,z:a}=no(r,hs(r)/2);i.fires.push({x:o,z:a,i:s,line:r,start:i.time+2.4,end:i.time+11.4,next:i.time+2.4,lit:!1}),n(i,"napalm",s,{x:o,z:a})}}function ki(i,e,t,n,s=!1){e.hp<=0||(e.hp=Math.max(0,e.hp-t),e.hit=.22,e.lastHit=i.time,e.think=0,n(i,"trooper",e.i,{head:s,x:e.x,y:e.y+(s?1.68:1),z:e.z,down:!e.hp}))}function Hu(i,e,{log:t,damage:n,eye:s,concealed:r,whiteout:o,sheltered:a,destroy:l,maxHP:c}){i.fires=i.fires.filter(h=>{if(i.time>=h.end)return!1;if(i.time<h.next)return!0;if(!h.lit){h.lit=!0;for(let u=0;u<=hs(h.line);u+=12){let{x:p,z:x}=no(h.line,u);t(i,"burst",h.i,{x:p,y:rt(p,x,i.map),z:x})}}h.next+=.5;let f=u=>us(h,u)&&Math.abs(u.y-rt(u.x,u.z,i.map))<2.7&&!a(i,u);for(let u of i.players)!Ge(u.i,h.i)&&f(u)&&n(i,u.i,18,h.i,"Napalm");for(let u of i.squad)!Ge(u.i,h.i)&&f(u)&&ki(i,u,18,t);for(let u of i.vehicles)!u.respawn&&u.driver<0&&f(u)&&(u.hp=Math.max(0,u.hp-18),u.hp||l(i,u,h.i));return!0});for(let h of i.squad){if(h.until<=i.time||!h.hp)continue;let f=En(i,h);if(h.hit=Math.max(0,h.hit-e),h.air){let p=rt(h.x,h.z,i.map);h.y=Math.max(p,h.y-6.5*e),h.y===p&&(h.air=!1,h.next=i.time+.65+.3*h.slot);continue}if(i.time>=h.think){h.think=i.time+.26+h.slot*.035;let p=o(i,h),x=w=>!p&&oe(h,w)<65&&At(i,h,w,h.y+1.5,w===f?s(w)-.18:w.y+.96),v=i.players.filter(w=>!Ge(w.i,h.i)&&!w.dead&&!w.off&&!w.shield&&!r(h,w)&&!p&&oe(h,w)<55&&At(i,h,w,h.y+1.5,s(w)-.18)).sort((w,S)=>oe(h,w)-oe(h,S)),m=!!v.length;m&&(f=v[0]);let g=i.squad.find(w=>!Ge(w.i,h.i)&&w.hp>0&&x(w));Gu.set(h,m?f:g),h.dir=null,h.waypoint=null,!p&&(h.retreat||h.hp<=49||h.order!=="Attack"||h.slot===0||h.mark||!r(h,f))&&(h.dir=summitOps.ordersFor(i,h,f,m,Qp,c))}if(h.slot===0)summitOps.aid(i,h,e,c);if(h.retreat&&i.time-h.lastHit>5&&(!h.slot||!i.squad.some(o=>o.i===h.i&&!o.slot&&o.hp)))h.hp=Math.min(110,h.hp+e*6);let u=h.healing||h.retreat?null:Gu.get(h);if(u&&i.players[u.i]===u&&(f=u),u&&u.hp&&!u.dead&&!u.shield&&(h.yaw=Zt(h,u),h.next<=i.time)){h.next=i.time+1.12+Math.random()*.82;let p=u===f?s(u)-.22:u.y+1;if(o(i,h)||u===f&&r(h,f)||!At(i,h,u,h.y+1.46,p))continue;let x=Math.random()<$p(oe(h,u),h.dir!=null);t(i,"squadFire",h.i,{x:h.x,y:h.y+1.46,z:h.z,X:u.x+(x?0:1.55*Math.cos(h.yaw)),Y:p+(x?0:.36),Z:u.z+(x?0:1.55*Math.sin(h.yaw))}),x&&(u===f?n(i,u.i,5,h.i,"Reinforcements",h):ki(i,u,12,t))}if(h.dir!=null){if(h.healing&&oe(h,summitOps.treating(i,h))<2.6){h.dir=null;continue}if(h.waypoint&&oe(h,h.waypoint)<.22){h.think=0;continue}u||(h.yaw+=We(Fn(h.dir-h.yaw),-e*8,e*8));let p=e*(h.retreat||h.slot===0&&summitOps.treating(i,h)?9:7.2+h.slot*.4),x=Math.sin(h.dir)*p,v=-Math.cos(h.dir)*p;for(let m of i.squad)!h.waypoint&&m!==h&&oe(m,h)<1.4&&(x+=(h.x-m.x)*e*2,v+=(h.z-m.z)*e*2);for(let m of i.doors)if(!m.open&&Math.abs(m.base-h.y)<1.5&&oe(h,m)<2.25&&x*(m.x-h.x)+v*(m.z-h.z)>0){m.open=!0,t(i,"door",h.i,{x:m.x,z:m.z});for(let g of i.traps)i.doors[g.door]===m&&!Ge(g.i,h.i)&&g.arm<=0&&(ki(i,h,70,t),g.life=0)}sr(i,h,h.x+x,h.z,.4,Vt,rt),sr(i,h,h.x,h.z+v,.4,Vt,rt),h.walk+=e*10}}i.squad=i.squad.filter(h=>h.hp>0&&h.until>i.time)}function Wu({i,slot:e,x:t,y:n,z:s,yaw:r,air:o,hp:a,walk:l,hit:c,until:h,order:f,leader:u,mark:p,patient:x,patientSlot,retreat,lastHit,healing:v}){return{i,slot:e,x:t,y:n,z:s,yaw:r,air:o,hp:a,walk:l,hit:c,until:h,order:f,leader:u,mark:p,patient:x,patientSlot,retreat,lastHit,healing:v}}function Xu(i,e){let t=Math.sin(e.yaw),n=Math.cos(e.yaw);i.x=e.x+n*i.u-t*i.w,i.z=e.z+n*i.w+t*i.u,i.y=e.y+i.h}function nm(i,e,t){for(let[n,s]of i.vehicles.entries()){if(s.respawn||oe(e,s)>4)continue;let r=s.type==="tank",o=s.type==="heli",a=Math.sin(s.yaw),l=Math.cos(s.yaw),c=e.x-s.x,h=e.z-s.z,f=l*c+a*h,u=l*h-a*c,p=e.y-s.y,x=r?2.05:o?1.38:.72,v=r?3.05:o?2.53:1.54,m=r?2.68:o?2.86:1.37;if(!(Math.abs(f)>x||Math.abs(u)>v||p>m||p<0))return e.sticky?(Math.abs(f)/x>Math.abs(u)/v?f=(Math.sign(f)||1)*(r?2.22:x):u=(Math.sign(u)||1)*(r?u>0?2.9:3.1:v),Object.assign(e,{u:f,w:u,h:We(p,.52,r?1.26:o?1.7:.83),mount:n,rest:!0}),Xu(e,s),t(i,"message",e.i,{text:"C4 attached \xB7 "+os[s.type]+" \xB7 Tap Detonate"}),!0):(e.at=i.time,!0)}return!1}function qu(i,e,t,n,s){let r=i.bombs.find(f=>f.sticky&&f.i===e.i);if(t.plastic&&r){i.time>=r.at&&!(e.ride>=0&&e.ride===r.mount)&&(r.trigger=!0);return}if(e.ride>=0||i.time<e.throwAt||e.shield||e.freeze)return;let o=!!t.plastic;if(o?!e.charges:!e.frags)return;o?e.charges--:e.frags--;let a=o?13:20,l=We(e.pitch+(o?.1:.085),-1.35,1.49),c=a*Math.cos(l),h={i:e.i,sticky:o,x:e.x,y:n(e)-.18,z:e.z,vx:Math.sin(e.yaw)*c,vz:-Math.cos(e.yaw)*c,vy:a*Math.sin(l),at:i.time+(o?.45:1.8),mount:-1,rest:!1};e.throwAt=i.time+.66,e.cd=Math.max(e.cd,.38),e.camo=e.blend=0,e.last=i.time,i.bombs.push(h),s(i,"toss",e.i,{x:e.x,y:h.y,z:e.z,sticky:o})}function im(i,e,t,n){e.vy-=16*t;let s=Math.hypot(e.vx,e.vy,e.vz),r=s*t;if(!s)return;let o=e.vx/s,a=e.vy/s,l=e.vz/s,c={},h=as(i,e.x,e.y,e.z,o,a,l,r,.085,c),f=h<r?Math.max(0,h-.025):h;e.x+=f*o,e.y+=f*a,e.z+=f*l;let u=rt(e.x,e.z,i.map)+.115;if(!nm(i,e,n)){if(!e.sticky)for(let p of i.players)p.i%2!==e.i%2&&!p.dead&&p.ride<0&&oe(e,p)<.62&&e.y>p.y&&e.y<p.y+(p.low?1.1:2)&&(e.at=i.time);if(e.y<=u||h<r||Math.abs(e.x)>=oa||Math.abs(e.z)>=Vn){let p=Math.abs(c.face)||2;if(e.y<=u&&(e.y=u,p=2),Math.abs(e.x)>=oa||Math.abs(e.z)>=Vn||e.sticky||s<4||e.bounced){e.rest=!0;return}e.bounced=!0,e.vx*=p===1?-.26:.31,e.vz*=p===3?-.26:.31,e.vy*=p===2?-.28:.36}}}function sm(i,e,{log:t,damage:n,destroy:s}){let r=e.sticky?"C4":"Grenade";t(i,"burst",e.i,{x:e.x,y:e.y,z:e.z});let o=(l,c=1)=>{let h=Math.hypot(oe(e,l),e.y-l.y-c);return h>7||!At(i,e,l,e.y,l.y+c)?0:Math.max(0,Math.round((e.sticky?180:145)*(1-h/7)))};for(let l of i.players)if(l.i%2!==e.i%2&&l.ride<0&&!l.dead){let c=o(l,l.low?.55:.95);c&&n(i,l.i,c,e.i,r,e)}for(let[l,c]of i.vehicles.entries()){if(c.respawn||c.driver===e.i)continue;let h=l===e.mount?c.max:o(c);h&&(c.driver>=0?n(i,c.driver,h,e.i,r,e):(c.hp=Math.max(0,c.hp-h))===0&&s(i,c,e.i))}for(let l of i.squad)if(l.i%2!==e.i%2&&l.hp){let c=o(l);c&&ki(i,l,c,t)}rr(i,e,e.sticky?200:55,e.sticky?1.6:3,e.i,t);let a=i.yeti;if(a?.hp&&a.owner%2!==e.i%2){let l=o(a,1.3);l&&(a.hp=Math.max(0,a.hp-l),a.hit=.22,a.hp||(a.fall=1.15,t(i,"slain",e.i,{x:a.x,y:a.y+.8,z:a.z})))}}function Yu(i,e,t){i.bombs.length&&(i.bombs=i.bombs.filter(n=>{let s=i.vehicles[n.mount];return s?.respawn||n.sticky&&i.players[n.i].dead?!1:(s?Xu(n,s):n.rest||im(i,n,e,t.log),n.trigger||!n.sticky&&i.time>=n.at?(sm(i,n,t),!1):!0)}))}function Zu(i,e,t){if(!i.wild)return;let n=a=>!a.off&&!a.dead&&!a.shield&&!a.climb&&a.ride<0&&a.roof<0&&Math.abs(a.z)<161;if(!i.bear){if(i.time<i.wild)return;let a=i.caves.flatMap(c=>[-1,1].map(h=>({x:c.x,z:c.z+h*(c.d+1)}))).filter(c=>!Vt(i,c.x,c.z,1)&&i.players.every(h=>h.dead||oe(c,h)>23));if(!a.length){i.wild=i.time+8;return}let l=a[Math.floor(Math.random()*a.length)];i.bear={...l,den:l,y:rt(l.x,l.z,i.map),walk:0,yaw:0,swipe:0,next:i.time+1,leave:i.time+38,target:-1,think:0},t(i,"roar",-1,l)}let s=i.bear;if(i.time>=s.think){s.think=i.time+.38;let a=f=>f.ping&&i.time-f.ping.at<4,l=f=>oe(f,s)-(a(f)?32:0),c=i.time<s.leave&&i.players.filter(n).filter(f=>oe(f,s)<(a(f)?115:75)&&(!f.camo&&f.blend<1||a(f)||oe(f,s)<5)).sort((f,u)=>l(f)-l(u))[0];s.target=c?c.i:-1;let h=c||(i.time<s.leave?{x:0,z:0}:s.den);s.yaw=ls(i,s,h),s.still=oe(s,h)<2.4}if(i.time>=s.leave&&(oe(s,s.den)<3||i.time>s.leave+15)){i.bear=null,i.wild=i.time+35+Math.random()*40;return}let r=i.players[s.target],o=r&&n(r)&&oe(s,r)<3.15&&Math.abs(s.y-r.y)<2.2&&At(i,s,r,s.y+1,r.y+1);if(s.swipe>0)s.swipe=Math.max(0,s.swipe-e),!s.swipe&&o&&(r.slow=Math.max(r.slow,1.35),r.hit=.25,r.blend=r.camo=0,r.hp=Math.max(1,r.hp-15),r.last=i.time,t(i,"message",r.i,{text:"Bear swipe \xB7 Slowed!"}));else if(o)s.yaw=Zt(s,r),i.time>s.next&&(s.swipe=.85,s.next=i.time+4,t(i,"roar",r.i,{x:s.x,z:s.z}));else if(!s.still){let a=e*(r?8.4:6.6),l=s.x+Math.sin(s.yaw)*a,c=s.z-Math.cos(s.yaw)*a;Vt(i,l,s.z,.43)||(s.x=l),Vt(i,s.x,c,.43)||(s.z=c),s.y=rt(s.x,s.z,i.map),s.walk+=e*9}}var fs=125,Mn=[{name:"Vektor 32",type:"Assault rifle",cap:32,cd:.105,power:22,spread:.009,load:1.65,zoom:42},{name:"Lynx 6",type:"Sniper rifle",cap:6,cd:1.15,power:96,spread:.001,load:2.2,zoom:13},{name:"Mistral 45",type:"Submachine gun",cap:45,cd:.072,power:15,spread:.022,load:1.35,zoom:46},{name:"Ridge 8",type:"Shotgun",cap:8,cd:.74,power:16,spread:.076,load:1.9,zoom:51},{name:"Skylance",type:"Door gun",cap:60,cd:.14,power:20,spread:.017,load:2.65,zoom:37},{name:"Frostbite AA",type:"Anti-air launcher",cap:1,cd:.6,power:180,load:4,zoom:43},{name:"Boreal 90",type:"Tank cannon",cap:5,cd:1.52,power:128,spread:.0014,load:3.7,zoom:24},{name:"Atlas 12",type:"Tripod cannon",cap:12,cd:.35,power:79,spread:.003,load:3.4,zoom:30},{name:"Aurora 18",type:"Marksman rifle",cap:18,cd:.26,power:51,spread:.004,load:2.05,zoom:25},{name:"Tempest 60",type:"Light machine gun",cap:60,cd:.092,power:20,spread:.016,load:3.05,zoom:41}],hr=["Arc snare","Tracker beacon","Ice trap","Echo decoy","Door charge"],xt=i=>i.y+(i.ride>=0?i.air?1.12:i.tank?1.82:1.48:i.prone?.415:i.low?.72:1.63),rm=["58 damage + slow \xB7 3.6 m","Marks enemy on radar for 9s \xB7 9 m","Freezes for 3s \xB7 3.6 m","Fakes enemy radar contact every 3s","70 damage when the enemy opens the door"],Ku=(i,e)=>({i,x:[0,-8,8][i>>1]*ca(i),y:0,z:ca(i)*Tc,yaw:i%2?Math.PI:0,pitch:0,low:!1,prone:!1,lean:0,cannon:!1,mounted:!1,special:!1,rare:0,gun:e,clips:Mn.map(t=>t.cap),cd:0,reload:0,hp:fs,score:0,streak:0,strike:!1,napalm:!1,tank:!1,launcher:!1,lock:0,dead:0,shield:0,shot:0,walk:0,hit:0,ride:-1,air:!1,kit:4,frags:2,charges:1,throwAt:0,roof:-1,climb:null,leap:null,signalAt:0,jumpAt:0,cool:0,blinkAt:0,camo:0,blend:0,armour:0,rush:0,ir:0,irCool:0,freeze:0,trap:0,slow:0,scan:0,ping:null,seq:0,last:-20,life:0,aim:!1}),ju=(i=0,e=[0,0])=>{let t={...aa(i),players:e.map((n,s)=>Ku(s,n)),time:-3,win:-1,events:[],id:0,bombs:[],traps:[],yeti:null,storms:[],rockets:[],barrages:[],hold:!1,control:0,clock:[0,0],reloadAt:e.map(()=>0),dropAt:e.map(()=>0),squad:[],fires:[]};return summitOps.extend(t),t.whistle=sf(t),t};function je(i,e,t,n={}){i.events.push({k:e,i:t,id:++i.id,...n}),i.events.length>48&&i.events.shift()}var fa=(i,e)=>i.vehicles.findIndex(t=>t.driver<0&&!t.respawn&&Math.abs(e.y-t.y)<2&&oe(t,e)<(t.type==="heli"?5.8:t.type==="tank"?4.6:3.5));function Ic(i,e,t,n,s){if(e.roof>=0){let o=i.roofs[e.roof],a=(h,f)=>!i.ceilings.some(u=>u.roof===e.roof&&Math.abs(u.x-h)<u.w+s&&Math.abs(u.z-f)<u.d+s),l=o.building?o.w-s:o.crane?3.12:6.7,c=o.building?o.d-s:o.crane?3.12:4.85;a(e.x+t,e.z)&&(e.x=We(e.x+t,o.x-l,o.x+l)),a(e.x,e.z+n)&&(e.z=We(e.z+n,o.z-c,o.z+c)),e.y=o.h;return}let r=Math.max(1,Math.ceil(Math.hypot(t,n)/.28));for(let o=0;o<r;o++){if(e.ride<0||e.ride==null){sr(i,e,e.x+t/r,e.z,s,Vt,rt),sr(i,e,e.x,e.z+n/r,s,Vt,rt);continue}Vt(i,e.x+t/r,e.z,s)||(e.x+=t/r),Vt(i,e.x,e.z+n/r,s)||(e.z+=n/r)}e.ride>=0&&(e.y=rt(e.x,e.z,i.map))}function so(i,e,t){e.respawn||(e.hp=0,e.respawn=Pu[e.type],je(i,"blast",t,{x:e.x,y:e.y,z:e.z,vehicle:e.type}))}function $u(i,e,t=!1){let n=i.vehicles[e.ride];if(n){if(t)so(i,n,e.i);else{if(e.air&&(Vt(i,e.x,e.z,4.1)||Math.abs(e.z)<70&&rt(e.x,e.z,i.map)>0||i.ceilings.some(o=>Math.abs(o.x-e.x)<o.w+3&&Math.abs(o.z-e.z)<o.d+3))){je(i,"message",e.i,{text:"Land over open snow"});return}let s=e.air?4.2:e.tank?3.8:2.1,r;for(let o=0;o<12;o++){let a=e.yaw+o*Math.PI/6,l=e.x+Math.cos(a)*s,c=e.z+Math.sin(a)*s;if(!Vt(i,l,c,.63)&&At(i,e,{x:l,z:c},rt(e.x,e.z,i.map)+.7,rt(l,c,i.map)+.7,.2)){r={x:l,z:c};break}}if(!r){je(i,"message",e.i,{text:"Move clear of cover to exit"});return}n.y=rt(n.x,n.z,i.map),Object.assign(e,r,{y:rt(r.x,r.z,i.map)})}n.driver=-1,n.speed=0,e.ride=-1,e.air=e.tank=!1,e.reload=0,e.cd=.3}}function om(i,e){if(e.ride>=0){$u(i,e);return}let{door:t,roof:n,route:s,pickup:r}=ma(i,e);if(r)return Tu(i,e,r,je,Mn);if(t>=0)return nf(i,t,e);if(n>=0)return ua(e,s);let o=fa(i,e),a=i.vehicles[o];if(!a){je(i,"message",e.i,{text:"Move within 6 m of a tower, crane or bunker, or approach a door or vehicle"});return}e.launcher=!1,e.lock=0,e.camo=0,a.driver=e.i,e.ride=o,e.air=a.type==="heli",e.tank=a.type==="tank",e.flight=i.time,e.low=e.prone=!1,e.lean=0,e.reload=0,e.cd=.32,e.x=a.x,e.z=a.z,e.y=a.y,e.shield=0,je(i,"message",e.i,{text:e.air?"Auto climb \xB7 One set of flares per helicopter":e.tank?"Boreal 90 \xB7 Aim to zoom \xB7 Fire cannon":"Snowmobile  /  Steer with your aim"})}var fr=i=>i.tank?6:i.air?4:i.mounted?7:i.launcher?5:i.special?i.rare:i.gun;function da(i,e,t){let n=i.players[e];if(!(!n||n.off===t))if(t){if(n.ride>=0){let s=i.vehicles[n.ride];s.y=rt(s.x,s.z,i.map),s.driver=-1,s.speed=0}i.whistle.owner===e&&(i.whistle={owner:-2,next:i.time+8}),i.bombs=i.bombs.filter(s=>s.i!==e),Object.assign(n,{off:!0,mounted:!1,hp:0,dead:2.8,ride:-1,air:!1,tank:!1,climb:null,streak:0})}else n.off=!1,n.dead=.1}function vi(i,e,t,n,s,r,o=!1,a=!1){let l=i.players[e],c=i.players[n];if(l.off||l.shield||l.dead||i.win!==-1||Ge(e,n))return;a&&l.ride<0?t=Math.ceil(l.hp):l.armour&&l.ride<0&&(t*=.5),l.camo=0;let h=i.vehicles[l.ride];h&&(t=Math.min(h.hp,Math.round(t)),h.hp-=t,h.hp||(l.hp=0)),l.blend=0,l.hit=.28,l.last=i.time,t=Math.round(t),h||(l.hp=Math.max(0,l.hp-t)),je(i,"hit",e,{source:n,value:t,kind:s,head:o,x:ds(l).x,y:xt(l)+(o?.06:-.35),z:ds(l).z,from:Zt(l,r||c),armoured:!!l.armour||!!h}),l.hp||(i.whistle.owner===e&&(i.whistle={owner:-2,next:i.time+8}),l.mounted=!1,l.fellFromAir=l.air,l.lock=0,l.streak=0,++c.streak%3===0&&(c.strike=!0),c.streak===4&&(c.napalm=!0),l.leap=null,l.climb=null,$u(i,l,!0),l.dead=2.8,c.score++,l.ping=null,je(i,"down",e,{source:n,kind:s}),!i.hold&&Fs(i,n)>=(i.long?12:7)&&(i.win=n%2))}function am(i,e){if(e.ride>=0||!e.kit||e.shield){je(i,"message",e.i,{text:e.ride>=0?"Exit vehicle first":e.shield?"Wait for spawn shield":"Resupply at a field kit"});return}let t=e.trap===4?ma(i,e).door:-1;if(e.trap===4&&(!(t>=0)||i.doors[t].open||i.traps.some(s=>s.door===t))){je(i,"message",e.i,{text:"Stand beside a closed, unrigged bunker door"});return}let n=t>=0?i.doors[t]:e;if(i.traps.some(s=>oe(s,n)<2&&Math.abs(s.y-e.y)<1.8&&s.i===e.i)){je(i,"message",e.i,{text:"Move farther from your other device"});return}e.blend=0,e.kit--,i.traps.push({x:n.x,z:n.z,y:t>=0?n.base+1.22:e.y,door:t,i:e.i,type:e.trap,arm:1.2,life:75}),i.traps.filter(s=>s.i===e.i).length>4&&i.traps.splice(i.traps.findIndex(s=>s.i===e.i),1),je(i,"message",e.i,{text:hr[e.trap]+" \xB7 Arms in 1.2s"})}function Hn(i,e){return!e.dead&&!e.shield&&i.storms.some(t=>!Ge(t.i,e.i)&&t.timer<=0&&oe(t,e)<Wn&&!On(i,e))}function zs(i,e){return!!(e.camo||e.blend>=1)&&!i.ir&&!e.scan&&oe(i,e)>=6}function lm(i,e){return e.gun===1&&!e.special&&!e.mounted&&!e.launcher&&e.ride<0&&!e.dead&&!e.climb&&!On(i,e)}function cm(i,e,t,n,s,r){let o=i.type==="heli",a=i.type==="tank",l=Math.cos(i.yaw),c=Math.sin(i.yaw),h=o?1.44:a?2.1:.66,f=o?1.38:a?1.42:.58,u=o?2.65:a?3.1:1.48,p=e.x-i.x,x=e.z-i.z,v=(p*l+x*c)/h,m=(t-i.y-(o?1.62:a?1.27:.72))/f,g=(x*l-p*c+(o?.34:0))/u,w=(n*l+r*c)/h,S=s/f,b=(r*l-n*c)/u,M=w*w+S*S+b*b,_=v*w+m*S+g*b,d=v*v+m*m+g*g-1,y=_*_-M*d;return y<0?1/0:(-_-Math.sqrt(y))/M}function ds(i){return!i.lean||i.dead||i.ride>=0?i:{x:i.x+.5*i.lean*Math.cos(i.yaw),z:i.z+.5*i.lean*Math.sin(i.yaw)}}function hm(i,e,t){let n=ds(e),s=En(i,e,!0),r=ds(s),o=fr(e),a=Mn[o],l=oe(n,r)||.01,c=xt(e),h=e.yaw,f=e.pitch,u=Fn(Zt(n,r)-h),p=Math.atan2(xt(s)-c-.13,l),x=(t.touch?.075:.019)*(e.aim?.57:1)+.19/l;e.camo=e.blend=0,!t.bot&&!s.dead&&!Hn(i,e)&&!zs(e,s)&&Math.abs(u)<x&&Math.abs(p-f)<(e.air?.2:x+.018)&&At(i,n,r,c,xt(s)-.13)&&(h+=u*.87,o!==1&&Math.abs(f-p)*l>.29&&(f=p)),e.clips[o]--,e.cd=a.cd,e.shot=.125,e.ping={x:n.x,z:n.z,at:i.time},e.shield=0;let v=new Map,m,g=0,w=[],S=new Map;for(let b=0;b<(o===3?9:1);b++){let M=t.bot?t.scatter??a.spread:a.spread*(e.aim?.46:1)*(e.prone?.58:e.low?.8:1),_=h+(Math.random()*2-1)*M,d=f+(Math.random()*2-1)*M,y={},A=Math.sin(_),E=-Math.cos(_),P=Math.tan(d),I=as(i,n.x,c,n.z,A,P,E,o===3?34:o===1?425:250,0,y),U=null,R=!1,B=i.yeti,z=!1;if(B&&B.hp>0&&!Ge(B.owner,e.i)){let F=B.x-n.x,K=B.z-n.z,$=F*A+K*E,me=c+$*P-B.y;$>0&&$<I&&Math.abs(F*E-K*A)<1&&me>=0&&me<3.55&&(I=$,z=!0)}let N;for(let F of i.vehicles)if(F.driver<0&&!F.respawn){let K=cm(F,n,c,A,P,E);K>0&&K<I&&(I=K,N=F)}let W;for(let F of i.squad)if(!Ge(F.i,e.i)&&F.hp){let K=F.x-n.x,$=F.z-n.z,me=K*A+$*E,Le=c+me*P-F.y;me>0&&me<I&&Math.abs(K*E-$*A)<.55&&Le>=0&&Le<1.96&&(I=me,W=F)}for(let F of i.players){if(Ge(F.i,e.i)||F.dead||F.off)continue;let $=c+P*((F.x-n.x)*A+(F.z-n.z)*E)-F.y>(F.prone?.22:F.low?.4:.85)?ds(F):F,me=$.x-n.x,Le=$.z-n.z,D=me*A+Le*E,ce=c+P*D-F.y;D>0&&D<I&&Math.abs(me*E-Le*A)<(F.air?1.55:F.tank?1.92:F.ride>=0?.84:.5)&&ce>=0&&ce<(F.air?2.6:F.tank?2.7:F.ride>=0?1.95:F.prone?.62:F.low?1.02:1.95)&&(U=F,I=D,R=Math.abs(me*E-Le*A)<.25&&ce>(F.prone?.35:F.low?.65:1.55)&&F.ride<0&&(!t.bot||i.level===2))}if(U){let F=v.get(U)||{count:0,head:0};F.count++,F.head+=Number(R),v.set(U,F),y.kind=U.ride>=0?"vehicle":"suit",y.face=0}else if(W){let F=W,K=c+I*P-F.y>1.55&&Math.abs((F.x-n.x)*E-(F.z-n.z)*A)<.25;ki(i,F,K&&o===1?F.hp:a.power*(K?1.5:1),je,K),y.kind="suit",y.face=0}else N?(S.set(N,(S.get(N)||0)+a.power),y.kind="vehicle",y.face=0):z&&(g++,y.kind="ice",y.face=0);if(i.bear&&i.bear.leave>i.time){let F=i.bear,K=F.x-n.x,$=F.z-n.z,me=K*A+$*E;me>0&&me<I&&Math.abs(K*E-$*A)<1.25&&Math.abs(c+P*me-F.y-1)<1.08&&(F.leave=i.time,F.swipe=0,F.think=0,je(i,"message",e.i,{text:"Polar bear scared off"}))}y.kind&&w.push([n.x+I*A,c+I*P,n.z+I*E,y.kind,y.face]),b||(m={x:n.x,y:c,z:n.z,X:n.x+I*A,Y:c+I*P,Z:n.z+I*E,gun:o});for(let F of i.traps)if(!Ge(F.i,e.i)){let K=(F.x-n.x)*A+(F.z-n.z)*E;K>0&&K<I+.25&&Math.hypot(F.x-n.x-K*A,F.z-n.z-K*E,c+P*K-F.y-.13)<.46&&(F.life=0)}}if(g){let b=i.yeti;b.hp=Math.max(0,b.hp-g*a.power),b.hit=.22,je(i,"ice",e.i,{x:b.x,y:b.y+1.65,z:b.z}),b.hp||(b.fall=1.15,je(i,"slain",e.i,{x:b.x,y:b.y+.8,z:b.z}))}je(i,"fire",e.i,{...m,impacts:w});for(let[b,M]of S)b.hp=Math.max(0,b.hp-M),b.hp||so(i,b,e.i);if(o===6&&w.length){let b={x:m.X,y:m.Y,z:m.Z};rr(i,b,105,1.6,e.i,je),je(i,"burst",e.i,b);let M=_=>Math.round(68-12*Math.hypot(oe(_,b),_.y+.8-b.y));for(let _ of i.players)!Ge(e.i,_.i)&&!v.has(_)&&M(_)>0&&At(i,b,_,b.y+.1,xt(_))&&vi(i,_.i,M(_),e.i,a.name);for(let _ of i.squad)!Ge(_.i,e.i)&&M(_)>0&&At(i,b,_,b.y+.1,_.y+1)&&ki(i,_,M(_),je)}o===7&&w.length&&!v.size&&!S.size&&["wall","sill","partition","roof","door","lintel"].includes(w[0][3])&&rr(i,{x:m.X,y:m.Y,z:m.Z},25,.35,e.i,je);for(let[b,{count:M,head:_}]of v)vi(i,b.i,a.power*(M+.5*_),e.i,_?"Headshot":a.name,null,!!_,o===1&&_>0)}function um(i,e,t){let n=e.yaw+Math.atan2(t.s||0,t.m||0),s=[0,.26,-.26,.52,-.52,.79,-.79,1.2,-1.2,1.57,-1.57,2.1,-2.1,2.62,-2.62,Math.PI];for(let r of s)for(let o=24;o>=10;o-=2){let a=e.x+Math.sin(n+r)*o,l=e.z-Math.cos(n+r)*o;if(Vt(i,a,l,1))continue;let c={x:a,z:l,y:rt(a,l,i.map),i:e.i,ride:-1};if(!i.vehicles.some(h=>!h.respawn&&Math.abs(h.y-c.y)<4&&oe(h,c)<(h.type==="heli"?4:h.type==="tank"?3.7:2))&&!(i.players.some(h=>!h.dead&&oe(c,h)<3)||i.traps.some(h=>!Ge(h.i,e.i)&&h.type!==3&&oe(c,h)<4))&&!((ar(i,c)||i.fires.some(h=>!Ge(h.i,e.i)&&us(h,c))||i.storms.some(h=>!Ge(h.i,e.i)&&oe(h,c)<Wn))&&!On(i,c)))return je(i,"blink",e.i,{x:e.x,y:e.y,z:e.z,X:a,Y:c.y,Z:l}),Object.assign(e,{x:a,z:l,y:c.y,roof:-1,slow:0,freeze:0,camo:0,blend:0,blinkAt:i.time+30,lock:0,aim:!1,cd:Math.max(.28,e.cd)}),e.i||(i.lock=null),!0}return je(i,"message",e.i,{text:"No clear landing \xB7 Blink saved"}),!1}function Qu(i,e,t){if(!(i.win>=0)&&(i.time+=e,!(i.time<0))){i.signals=i.signals.filter(p=>p.end>i.time);for(let n of i.med)n.cool=Math.max(0,n.cool-e);for(let n of i.vehicles)n.respawn&&(n.respawn=Math.max(0,n.respawn-e))===0&&Object.assign(n,{...n.type==="heli"?{flares:1,jam:0}:{},x:n.ox,z:n.oz,y:0,hp:n.max,yaw:n.oz>0?0:Math.PI,speed:0});for(let n of i.players){if(i.win>=0)break;if(n.off)continue;let s=t[n.i]||{},r=En(i,n);if(n.dead){if(n.dead=Math.max(0,n.dead-e),!n.dead){let v=ca(n.i),m=[[0,-8,8][n.i>>1],-37,44,-62,72].map(w=>({x:v*w,z:v*Tc})),g=m.find(w=>!Vt(i,w.x,w.z,1)&&i.players.every(S=>S.dead||S.off||(Ge(S.i,n.i)?oe(w,S)>3:oe(w,S)>38&&!At(i,w,S,1.6,xt(S)))))||m.find(w=>!Vt(i,w.x,w.z,1)&&!i.players.some(S=>!S.dead&&oe(w,S)<3))||m[0];Object.assign(n,Ku(n.i,n.gun),g,{seq:s.seq||0,score:n.score,strike:n.strike,napalm:n.napalm,blinkAt:n.blinkAt,life:n.life+1,shield:3})}continue}for(let v of["cd","shot","shield","hit","slow","scan","freeze","cool","camo","rush","armour","ir","irCool"])n[v]=Math.max(0,n[v]-e);if(n.yaw=s.yaw??n.yaw,n.pitch=We(s.pitch||0,-1.28,1.28),n.climb){n.blend=0,Pc(i,n,e);continue}if(s.jump)summitOps.jump(i,n,s);if(n.leap)s={...s,command:false,skill:false,blink:false,mount:false,use:false,low:false,prone:false,lean:0};if(s.signal)summitOps.signal(i,n,xt,vi,ki,je);if(s.mount&&Au(i,n,je),n.mounted&&((s.blink||s.use||s.skill||s.launch||s.swap||s.select)&&je(i,"message",n.i,{text:"Pack cannon first"}),s={...s,m:0,s:0,lean:0,blink:!1,skill:!1,launch:!1,use:!1,swap:!1,select:0,low:!1,prone:!1}),s.blink&&n.ride<0&&i.time>=n.blinkAt&&um(i,n,s))continue;if(s.use&&om(i,n),n.dead||n.climb){n.blend=0;continue}if(s.infra&&!n.irCool&&!Hn(i,n)&&(n.ir=9,n.irCool=24),(s.drop||s.burn||s.directive)&&!Hn(i,n)&&Vu(i,n,s,je),s.salvo&&ti(s.salvo)&&i.time>=i.reloadAt[n.i]&&!Hn(i,n))if(r.dead||r.shield)je(i,"message",n.i,{text:"Enemy shield active \xB7 Strike saved"});else{for(let m of i.players)Ge(n.i,m.i)&&(i.reloadAt[m.i]=i.time+Iu);let v=Du(i,n.i,s.salvo);i.barrages.push(v),je(i,"barrage",n.i,{x:v.x,z:v.z})}if(s.call&&dm(i,n),s.blizzard&&n.strike&&!Hn(i,n)&&!i.storms.some(v=>Ge(v.i,n.i))&&(r.dead||r.shield?je(i,"message",n.i,{text:"Wait for enemy deployment shield to clear"}):(n.strike=!1,i.storms.push({i:n.i,target:r.i,life:r.life,x:r.x,z:r.z,y:rt(r.x,r.z,i.map),timer:3,pulses:0}),je(i,"storm",n.i))),s.skill&&fm(i,n),n.climb){n.blend=0;continue}if(s.change&&(n.trap=(n.trap+1)%hr.length,je(i,"message",n.i,{text:hr[n.trap]+" \xB7 "+rm[n.trap]})),s.command&&am(i,n),(s.frag||s.plastic)&&qu(i,n,s,xt,je),s.launch&&n.ride<0&&(n.launcher=!n.launcher,n.lock=0,n.cd=.25,n.reload=0),!n.air&&!n.tank&&(s.swap||s.select)){n.launcher=!1,n.lock=0;let v=n.special;n.special=!!(!s.select&&n.rare&&!v&&n.gun===3),n.special||(n.gun=s.select?We(Math.round(s.select)-1,0,3):v?0:(n.gun+1)%4),n.cd=.22,n.reload=0}let o=fr(n),a=Mn[o];n.reload?(n.reload=Math.max(0,n.reload-e),n.reload||(n.clips[o]=a.cap)):(s.reload||!n.clips[o])&&n.clips[o]<a.cap&&(n.reload=a.load),n.aim=!!s.zoom&&!n.reload,n.prone=n.ride===-1&&!!s.prone,n.low=n.ride===-1&&!n.prone&&!!s.low;let l=s.m||0,c=s.s||0,h=Math.max(1,Math.hypot(c,l)),f=i.vehicles[n.ride];lm(i,n)&&!l&&!c&&!n.shot&&!n.reload&&!n.scan&&!n.freeze&&i.time-n.last>1.6?(n.blend=Math.min(1,n.blend+e/1.25),n.blend===1&&(n.ping=null)):n.blend=0;let u=(s.bot?6.8:n.prone?1.65:n.low?3:n.aim?4:n.rush?18:s.run?12:8.8)*(n.freeze?0:n.slow?.23:1);if(f){n.freeze&&(l=c=f.speed=0);let v=l*(n.air?26:n.tank?13:32)*(n.slow?.28:1);f.speed+=(v-f.speed)*Math.min(1,e*(n.air?3.7:n.tank?2.4:4.6)),f.yaw+=Fn(n.yaw-f.yaw)*Math.min(1,e*(n.tank?2.7:6));let m=Math.sin(f.yaw)*f.speed+Math.cos(f.yaw)*c*(n.air?15:n.tank?4:6),g=-Math.cos(f.yaw)*f.speed+Math.sin(f.yaw)*c*(n.air?15:n.tank?4:6);n.air?(n.y=Math.min(30,n.y+e*12),n.y>26&&(n.x=We(n.x+m*e,-84,84),n.z=We(n.z+g*e,-Vn+4,Vn-4))):Ic(i,n,m*e,g*e,n.tank?2.12:.95),Object.assign(f,{x:n.x,y:n.y,z:n.z})}else{let v=n.yaw,m=e*u/h;n.leap?summitOps.flight(i,n,e,s):Ic(i,n,(Math.sin(v)*l+Math.cos(v)*c)*m,(-Math.cos(v)*l+Math.sin(v)*c)*m,.45),n.walk+=e*Math.min(1,Math.hypot(l,c))*u*1.65;for(let g of i.med)!n.leap&&!g.cool&&Math.abs(n.y-g.y)<2&&oe(g,n)<2.05&&At(i,n,g,n.y+.9,g.y+.55)&&(n.hp<fs||n.kit<4||n.frags<2||!n.charges&&!i.bombs.some(w=>w.i===n.i&&w.sticky))&&(n.hp=fs,n.kit=4,n.frags=2,i.bombs.some(w=>w.i===n.i&&w.sticky)||(n.charges=1),g.cool=23,je(i,"message",n.i,{text:"Health and devices restored"}))}i.whistle.owner===-1&&oe(n,i.whistle)<2.3&&Math.abs(n.y-i.whistle.y)<2.5&&n.ride<0&&(i.whistle.owner=n.i,je(i,"message",n.i,{text:"Secret whistle found \u2022 Call the Yeti"})),i.time-n.last>13&&!i.squad.some(v=>v.healing&&v.patient===n.i)&&(n.hp=Math.min(fs,n.hp+e*3));let p=n.ride<0?We(s.lean||0,-1,1):0,x=n.lean+(p-n.lean)*Math.min(1,e*15);if(Math.abs(x)<.005)n.lean=0;else{let v=Math.sign(x);n.lean=v*as(i,n.x,xt(n),n.z,v*Math.cos(n.yaw),0,v*Math.sin(n.yaw),Math.abs(x)*.5,.17)/.5}o===5?mm(i,n,En(i,n,!0,!0),s,e):(s.fire||s.seq>n.seq)&&!n.reload&&!n.cd&&n.clips[o]>0&&(n.seq=s.seq||0,hm(i,n,s))}i.win>=0||(Yu(i,e,{log:je,damage:vi,destroy:so}),!(i.win>=0)&&(gm(i,e),pm(i,e),i.traps=i.traps.filter(n=>{if(n.arm-=e,n.life-=e,n.life<=0)return!1;let s=En(i,n);return n.type===4||n.type===3?!0:n.arm<=0&&!s.dead&&!s.air&&!s.shield&&oe(n,s)<(n.type===1?9:3.6)&&Math.abs(n.y-s.y)<2&&At(i,n,s,n.y+.32,xt(s))?(n.type===1?(s.scan=9,s.blend=0,vi(i,s.i,12,n.i,"Tracker beacon",n)):n.type===2?(s.freeze=3,s.camo=s.blend=0,vi(i,s.i,24,n.i,"Ice trap",n)):(s.slow=3.2,vi(i,s.i,58,n.i,"Arc snare")),je(i,"pulse",n.i,{x:n.x,y:n.y,z:n.z,type:n.type}),!1):!0}),Zu(i,e,je),zu(i,e)))}}var ur=[{name:"Relaxed",reaction:1.05,track:.35,error:.042,floor:.62,spread:.038,burst:.18,pause:2.42,range:74},{name:"Regular",reaction:.66,track:.22,error:.024,floor:.35,spread:.021,burst:.29,pause:2.14,range:104},{name:"Veteran",reaction:.34,track:.12,error:.014,floor:.19,spread:.012,burst:.41,pause:1.94,range:145}];function ef(i){let[e,t]=i.players,n=i.time,s=oe(e,t),r=ur[i.level]||ur[0];if(t.dead||e.dead||n<0)return i.lock=null,{bot:!0,yaw:t.yaw};if(Hn(i,t))return i.lock=i.sky=i.spotted=null,{bot:!0,yaw:t.yaw,pitch:t.pitch,m:1};let o=i.fires.find(u=>u.i!==t.i&&us(u,t));if(o&&!On(i,t))return{bot:!0,yaw:t.z>o.z?Math.PI:0,m:1};let a=ar(i,t);if(a&&a.shots[0].at-n<.6+(i.level||0)*.55&&!On(i,t))return i.lock=null,{bot:!0,yaw:oe(t,a)<.1?t.yaw:Zt(a,t),m:1};for(let[u,p]of i.doors.entries())!p.open&&Math.abs(p.base-t.y)<1.5&&oe(p,t)<2.8&&nf(i,u,t);let l=i.squad.find(u=>u.i===0&&u.hp&&!u.air&&oe(u,t)<50&&At(i,t,u,xt(t),u.y+1.25));if(l&&(zs(t,e)||oe(t,l)<s||!At(i,t,e,xt(t),xt(e)))){i.lock=null;let u=Zt(t,l),p=t.yaw+We(Fn(u-t.yaw),-.061,.061);return{bot:!0,launch:t.launcher,yaw:p,pitch:Math.atan2(l.y+1.21-xt(t),oe(t,l)),fire:Math.abs(Fn(p-u))<.04&&n%1.42<.21,scatter:r.error}}let c=i.yeti;if(c?.owner===0&&c.hp&&oe(t,c)<34&&At(i,t,c,xt(t),c.y+1.6)){i.lock=null,i.spotted??(i.spotted=n);let u=t.yaw+We(Fn(Zt(t,c)-t.yaw),-.064,.064);return{bot:!0,launch:t.launcher,yaw:u,pitch:Math.atan2(c.y+1.6-xt(t),oe(t,c)),fire:n>i.spotted+r.reaction&&Math.abs(Fn(u-Zt(t,c)))<.12&&(n-i.spotted)%1.3<.31,scatter:r.error*1.6}}if(i.spotted=null,e.air&&s<r.range+26&&At(i,t,e,xt(t),xt(e))){i.lock=null,i.sky??(i.sky=n);let u=t.yaw+We(Fn(Zt(t,e)-t.yaw),-.045,.045);return{bot:!0,launch:!t.launcher,yaw:u,pitch:Math.atan2(xt(e)-xt(t),s),fire:n-i.sky>r.reaction*3+.8}}if(i.sky=null,t.launcher)return{bot:!0,launch:!0,yaw:t.yaw};if(s<r.range&&!zs(t,e)&&At(i,t,e,xt(t),xt(e))){i.lock||(i.lock={fireAt:n+r.reaction+Math.random()*.28,sampleAt:n});let u=i.lock;if(n>=u.sampleAt){let v=r.error+r.floor/Math.max(2,s);u.yaw=Zt(t,e)+(Math.random()*2-1)*v,u.pitch=Math.atan2(xt(e)-xt(t)-(e.prone?.12:e.low?.23:.43),s)+(Math.random()*2-1)*v*.55,u.sampleAt=n+r.track,i.target={x:e.x,z:e.z},i.expire=n+15}let p=t.yaw+We(Fn(u.yaw-t.yaw),-.061,.061),x=n>=u.fireAt&&(n-u.fireAt)%r.pause<r.burst&&Math.abs(Fn(p-u.yaw))<.04&&!e.shield;return{bot:!0,yaw:p,pitch:u.pitch,m:s>25?1:s<7?-.5:0,s:Math.cos(n*1.8)*.6,fire:x,scatter:r.spread+.28/Math.max(2,s)}}if(i.lock=null,i.hold)return oe(t,zn)<8?{bot:!0,yaw:Zt(t,e)}:(n>=(i.think??-4)&&(i.dir=ls(i,t,zn),i.think=n+.16),{bot:!0,yaw:i.dir,m:1});e.ping&&n-e.ping.at<1.5&&(i.target=e.ping,i.expire=n+40);let f=i.traps.find(u=>u.i===0&&u.type===3&&u.arm<0&&oe(u,t)<90);if(f&&oe(f,t)>3?(i.target=f,i.expire=n+5):f&&(f.life=0),!i.target||oe(t,i.target)<2||n>i.expire){let u=[[0,0],[0,186],[-27,43],[-27,172],[45,135],[48,39],[0,186]],[p,x]=u[i.index||0];i.index=((i.index||0)+1)%u.length,i.target={x:p,z:x},i.expire=n+39}return n>=(i.think??-4)&&(i.dir=ls(i,t,i.target),i.think=n+.16),{bot:!0,yaw:i.dir,m:1}}var pa=["Rush","Rappel","Camo","Armour"],tf=["Sprint at high speed for 7s","Rappel within 12 m of a tower, crane or bunker. Hold still in snow for 1.25s to blend in.","Blend into snow for 10s","Absorb 50% damage for 8s"];function ma(i,e){if(e.climb)return{label:(e.climb.down?"Descending":e.climb.rope?"Rappelling":"Climbing")+" \xB7 "+Math.floor(100*e.climb.elapsed/e.climb.duration)+"%"};if(e.mounted||e.leap)return{};if(e.ride>=0)return{label:e.air?"Land":"Exit"};if(e.roof<0){let n=wu(i,e);if(n)return{pickup:n,label:"Take "+Mn[n.k].name};let s=i.doors.findIndex(o=>!o.broken&&Math.abs(e.y-o.base)<1.5&&oe(o,e)<3.3);if(s>=0)return{door:s,label:i.doors[s].open?"Close door":"Open door"};let r=i.vehicles[fa(i,e)];if(r)return{label:os[r.type]}}if(Oi(i,e)&&e.y<4)return{};let t=Rc(i,e);if(t){let n=t.n,s=i.roofs[n];return{roof:n,route:t,label:t.hatch?(t.down?"Enter hatch":"Roof hatch"):t.down?"Descend":s.building?"Climb roof":s.tower?"Climb sniper tower":s.crane?"Climb crane":"Climb bunker"}}return{}}function nf(i,e,t){let n=i.doors[e];if(!n.broken){if(n.open&&[...i.players,...i.vehicles,...i.squad,i.yeti].some(s=>s&&!s.dead&&!s.respawn&&Math.abs(n.base-s.y)<2.6&&Math.abs(n.x-s.x)<n.w+.6&&Math.abs(n.z-s.z)<n.d+.6)){je(i,"message",t.i,{text:"Doorway occupied"});return}if(n.open=!n.open,je(i,"door",t.i,{x:n.x,z:n.z}),!!n.open)for(let s of i.traps)s.door===e&&s.arm<=0&&!Ge(s.i,t.i)&&(vi(i,t.i,70,s.i,"Door charge"),t.slow=2.4,s.life=0,je(i,"pulse",s.i,{x:s.x,y:s.y,z:s.z,type:s.type}))}}function Ju(i,e,t){return ua(e,ha(i,e,t))}function fm(i,e){let t=n=>je(i,"message",e.i,{text:n});if(e.air){let n=i.vehicles[e.ride];if(!n.flares)return t("Flares spent \xB7 Break sight");n.flares=0,n.jam=i.time+3,n.fxX=n.x,n.fxY=n.y+1,n.fxZ=n.z,n.fxYaw=e.yaw;let s={x:e.x,y:e.y+1,z:e.z,yaw:e.yaw};je(i,"flares",e.i,s);for(let r of i.players)r.lockTarget===e.i&&(r.lock=0);for(let r of i.rockets)if(r.target===e.i&&r.ride===e.ride&&!r.decoy){let o=r.i%4<2?1:-1;r.decoy={x:e.x+Math.cos(e.yaw)*o*11,y:e.y-5,z:e.z+Math.sin(e.yaw)*o*11},r.life=Math.min(1.55,r.life)}return t("Flares out \xB7 Lock broken for 3s")}if(e.ride>=0)return t("Exit vehicle to use your skill");if(e.gun===1){if(ua(e,Rc(i,e,!0)))return;let n=i.roofs.reduce((r,o)=>oe(o,e)<oe(r,e)?o:r),s=Math.hypot(Math.max(0,Math.abs(e.x-n.x)-(n.crane?1.5:7)),Math.max(0,Math.abs(e.z-n.z)-(n.crane?2:5.35)));return t(s<=12?"Move outside to a clear side of the "+Cc(n):"Nearest "+Cc(n)+" \xB7 "+Math.ceil(s)+" m \xB7 Get within 12 m")}else{if(e.cool)return t("Skill ready in "+Math.ceil(e.cool)+"s");e.gun===0&&(e.rush=7),e.gun===2&&(e.camo=10),e.gun===3&&(e.armour=8),e.cool=23,t(pa[e.gun]+" active")}}function sf(i){let e=[[18,133],[-48,94],[-29,66],[3,77],[54,119],[11,151],[39,81],[-11,108]].filter(([r,o])=>!Vt(i,r,o,1.2)),[t,n]=e[Math.floor(Math.random()*e.length)],s=Math.random()<.5?-1:1;return t*=s,n*=s,{x:t,z:n,y:rt(t,n,i.map),owner:-1,next:0}}function dm(i,e){if(i.whistle.owner!==e.i)return;let t=En(i,e);if(t.dead)return;let{x:n,z:s}=i.caves[1];i.yeti={x:n,z:s,y:rt(n,s,i.map),yaw:Zt({x:n,z:s},t),owner:e.i,target:t.i,roof:-1,walk:0,life:52,hp:120,cd:0,wake:1.6,hit:0,swing:0},i.whistle={owner:-2,next:i.time+62},i.track=0,je(i,"whistle",e.i)}function pm(i,e){i.whistle.owner===-2&&i.time>=i.whistle.next&&(i.whistle=sf(i));let t=i.yeti;if(!t)return;let n=i.players[t.target]||En(i,{...t,i:t.owner});if(t.fall){(t.fall-=e)<=0&&(i.yeti=null);return}if(n.dead||(t.life-=e)<=0){je(i,"message",n.i,{text:"Hunt over"}),i.yeti=null;return}if(t.hit=Math.max(0,t.hit-e),t.wake=Math.max(0,t.wake-e))return;if(t.climb){Pc(i,t,e);return}t.cd=Math.max(0,t.cd-e);let s=n;if(t.roof!==n.roof){if(t.roof>=0){Ju(i,t,t.roof);return}let o=i.roofs[n.roof];if(s={x:o.lx,z:o.lz},oe(t,s)<1.8&&Ju(i,t,n.roof))return}if(i.time>=i.track){i.track=i.time+.13;for(let o of i.doors)!o.open&&Math.abs(o.base-t.y)<1.6&&oe(t,o)<3&&(o.open=!0);t.yaw=t.roof>=0?Zt(t,s):ls(i,t,s)}let r=()=>oe(t,n)<3.35&&Math.abs(t.y-n.y)<2.6&&At(i,t,n,t.y+1.42,xt(n))&&!n.air;if(t.swing)t.swing=Math.max(0,t.swing-e),t.swing||(r()&&vi(i,n.i,33,t.owner,"Yeti"),t.cd=1.25);else if(r())t.cd||(t.swing=.67);else{let o=e*11.5;Ic(i,t,o*Math.sin(t.yaw),-o*Math.cos(t.yaw),.45),t.walk+=e*11}}var Wn=16;function On(i,e){return i.ceilings.some(t=>(t.k==="roof"||t.k==="vault")&&xt(e)<t.base&&Math.abs(e.x-t.x)<=t.w&&Math.abs(e.z-t.z)<=t.d)}function mm(i,e,t,n,s){let r=ds(e),o=oe(r,t),a=Math.atan2(xt(t)-xt(e),o);e.lockTarget!==t.i&&(e.lock=0),e.lockTarget=t.i;let l=!Hn(i,e)&&t.air&&!(i.vehicles[t.ride]?.jam>i.time)&&o<195&&Math.abs(Fn(e.yaw-Zt(r,t)))<.18&&Math.abs(e.pitch-a)<.18&&At(i,r,t,xt(e),xt(t));e.lock=l&&!e.reload&&!e.cd?Math.min(1,e.lock+s/(n.bot?2.3:.82)):0,e.lock===1&&n.fire&&(e.seq=n.seq||0,e.camo=e.shield=e.clips[5]=e.lock=0,e.cd=.6,e.shot=.125,i.rockets.push({i:e.i,x:r.x,z:r.z,y:xt(e),life:5,target:t.i,ride:t.ride,flight:t.flight}),je(i,"launch",e.i))}function gm(i,e){Hu(i,e,{log:je,damage:vi,eye:xt,concealed:zs,whiteout:Hn,sheltered:On,destroy:so,maxHP:fs}),i.barrages=i.barrages.filter(t=>{for(;t.shots[t.landed]?.at<=i.time;){let n=t.shots[t.landed++];i.huts.some(r=>!r.hp&&Math.abs(r.x-n.x)<r.w+.21&&Math.abs(r.z-n.z)<r.d+.21)&&(n.y=rt(n.x,n.z,i.map)),je(i,"blast",t.i,{x:n.x,y:n.y,z:n.z,round:t.landed});let s=r=>Math.max(0,Math.round(114-13*Math.hypot(oe(r,n),r.y-n.y)));for(let r of i.players)!Ge(t.i,r.i)&&s(r)&&!On(i,r)&&At(i,n,r,n.y+.72,xt(r))&&vi(i,r.i,s(r),t.i,"Artillery");for(let r of i.squad)!Ge(r.i,t.i)&&s(r)&&!On(i,r)&&At(i,n,r,n.y+.72,r.y+1)&&ki(i,r,s(r),je);for(let r of i.vehicles)r.driver<0&&!r.respawn&&s(r)&&At(i,n,r,n.y+.72,r.y+.8)&&(r.hp=Math.max(0,r.hp-s(r)),r.hp||so(i,r,t.i));rr(i,n,80,2.6,t.i,je);for(let r of i.traps)oe(r,n)<5&&Math.abs(r.y-n.y)<3&&(r.life=0)}return t.landed<t.shots.length}),i.rockets=i.rockets.filter(t=>{if(t.decoy){let a=t.decoy,l=Math.hypot(oe(t,a),a.y-t.y),c=Math.min(1,e*61/Math.max(.01,l));for(let h of["x","y","z"])t[h]+=(a[h]-t[h])*c;return l<=2||(t.life-=e)<=0?(je(i,"burst",t.i,{x:t.x,y:t.y,z:t.z}),!1):!0}let n=i.players[t.target??1-t.i],s=Math.hypot(oe(t,n),xt(n)-t.y),r=Math.min(1,e*61/Math.max(s,.01)),o={x:t.x+(n.x-t.x)*r,y:t.y+(xt(n)-t.y)*r,z:t.z+(n.z-t.z)*r};return!n.air||t.ride!==n.ride||t.flight!==n.flight||(t.life-=e)<=0||!At(i,t,o,t.y,o.y)?(je(i,"burst",t.i,{x:t.x,y:t.y,z:t.z}),!1):(Object.assign(t,o),s<=2?(vi(i,n.i,Mn[5].power,t.i,Mn[5].name),!1):!0)}),i.storms=i.storms.filter(t=>{if(t.timer-=e,summitOps.drift(i,t,e,On),t.pulses<4&&t.timer<=-1.15*t.pulses){t.pulses++;for(let n of i.players)!Ge(n.i,t.i)&&!n.dead&&!n.shield&&oe(t,n)<Wn&&!On(i,n)&&(n.slow=.32,n.lock=0,vi(i,n.i,32,t.i,"Blizzard strike"))}return t.timer>-4})}
// Whiteout · Summit | gameplay and rendering
const summitOps=(()=>{
const ally=Ge,floor=rt,dist=oe,blocked=Vt,sight=At,ray=as,clamp=We,hallAt=Oi,move=Ic,insideFire=us,direct=io,log=je
function extend(g){
 g.signals=[]
 for(const h of [...g.halls,...g.huts]){
  const house=!!h.levels,w=house?6:h.w,d=house?6:h.d
  const r={x:h.x,z:h.z,w,d,h:house?h.levels*4+.06:4.64,lx:h.x-w-1.25,lz:h.z,building:true}
  if(house){
   r.hall=h.id;r.hatch={x:h.x+.92,z:h.z+(h.levels===3?4.35:-4.35)}
  }else r.hut=h.id
  g.roofs.push(r)
 }
 const original=g.structure
 g.structure=function(id,hp){
  original.call(this,id,hp)
  if(hp)return
  for(const a of [...this.players,this.yeti])if(a&&[a.roof,a.climb?.n].some(n=>this.roofs[n]?.hut===id)){
   a.roof=-1;a.climb=null;a.leap=null;a.mounted=false;a.y=floor(a.x,a.z,this.map)
  }
 }
}
function clear(g,a,b){
 const n=Math.ceil(dist(a,b)*3)
 for(let k=1;k<n;k++)if(blocked(g,a.x+(b.x-a.x)*k/n,a.z+(b.z-a.z)*k/n,.38))return false
 return true
}
function route(g,a,n,skill){
 const r=g.roofs[n],down=a.roof>=0
 if(r.hut!=null&&!g.huts[r.hut].hp||down&&a.roof!==n)return null
 const u=a.x-r.x,v=a.z-r.z
 const gap=Math.hypot(Math.max(0,Math.abs(u)-r.w),Math.max(0,Math.abs(v)-r.d))
 if(!down&&!gap){
  if(!r.hatch||Math.abs(a.y-r.h+4.06)>.3||dist(a,r.hatch)>3.7)return null
  return {n,down,hatch:true,...r.hatch,tx:r.hatch.x,tz:r.hatch.z,rope:false,gap:0}
 }
 if(down&&r.hatch&&dist(a,r.hatch)<2.1)return {n,down,hatch:true,...r.hatch,tx:a.x,tz:a.z,rope:false,gap:0}
 if(!down&&(gap>(skill?12:4)||Math.abs(a.y)>.5))return null
 const options=[]
 for(const s of [-1,1]){
  const x=clamp(u,1-r.w,r.w-1)+r.x,z=clamp(v,1-r.d,r.d-1)+r.z
  options.push({x:r.x+s*(r.w+1.25),z,tx:r.x+s*(r.w-1.12),tz:z},
   {x,z:r.z+s*(r.d+1.25),tx:x,tz:r.z+s*(r.d-1.12)})
 }
 for(const p of options.sort((p,q)=>dist(a,p)-dist(a,q))){
  if(blocked(g,p.x,p.z,.52))continue
  if(!down&&(dist(a,p)>gap+3||!clear(g,a,p)))continue
  return {...p,n,down,gap,rope:true}
 }
 return null
}
function exit(g,a,c={}){
 if(a.roof<0){
  const h=hallAt(g,a)
  if(h&&Math.abs(a.y%4)<.05){
   const x=Math.abs(a.x-h.x),z=Math.abs(a.z-h.z)
   if(z>=3.05&&(x<1.65&&a.y>=4||x>2.55&&x<5.13))return [0,Math.sign(a.z-h.z),6-z]
  }
  for(const hut of g.huts){
   if(!hut.hp||Math.abs(a.y)>.2)continue
   const x=Math.abs(a.x-hut.x),z=Math.abs(a.z-hut.z)
   if(x>hut.w||z>hut.d)continue
   if(z>hut.d-2.4&&x>2.8&&x<hut.w-.8)return [0,Math.sign(a.z-hut.z),hut.d-z]
   if(x>hut.w-2.4&&z<1.6)return [Math.sign(a.x-hut.x),0,hut.w-x]
  }
  return
 }
 const r=g.roofs[a.roof],w=r.w??(r.crane?3.65:7.15),d=r.d??(r.crane?3.65:5.3)
 const yaw=a.yaw+Math.atan2(c.s||0,c.m||0),fx=Math.sin(yaw),fz=-Math.cos(yaw)
 const options=[]
 for(const s of [-1,1])options.push([s,0,w-s*(a.x-r.x)],[0,s,d-s*(a.z-r.z)])
 const rank=([x,z,gap])=>gap-(x*fx+z*fz)*1.55
 return options.filter(o=>o[2]<=3.35).sort((p,q)=>rank(p)-rank(q))[0]
}
function jump(g,a,c){
 if(a.dead||a.climb||a.ride>=0||a.mounted||a.freeze||a.leap||a.jumpAt>g.time)return
 const out=exit(g,a,c),r=g.roofs[a.roof]
 const p={x:a.x,y:a.y,z:a.z,t:0}
 if(out){
  const [dx,dz,gap]=out
  for(const extra of [3.1,2.15,1.2]){
   const x=a.x+dx*(gap+extra),z=a.z+dz*(gap+extra),y=floor(x,z,g.map)
   if(blocked(g,x,z,.57)||g.vehicles.some(v=>!v.respawn&&Math.abs(v.y-y)<3&&dist(v,{x,z})<2.2))continue
   const edge={x:a.x+dx*(gap+.77),z:a.z+dz*(gap+.77)}
   if(!clear(g,edge,{x,z})||blocked(g,edge.x,edge.z,.36))continue
   if(r&&g.ceilings.some(o=>o.roof===a.roof&&o.k==='case'&&Math.abs(o.x-a.x-dx*gap*.5)<o.w+.32+Math.abs(dx*gap*.5)&&Math.abs(o.z-a.z-dz*gap*.5)<o.d+.32+Math.abs(dz*gap*.5)))continue
   Object.assign(p,{window:!r,edge,X:x,Y:y,Z:z,up:r?.39:.32,fall:Math.sqrt(2*Math.max(1,a.y+(r?1.42:1.14)-y)/22)})
   break
  }
  if(!p.edge)return log(g,'message',a.i,{text:'Landing blocked · Try another edge'})
 }else p.hop=true
 a.leap=p;a.blend=a.camo=a.lean=0;a.prone=a.low=false
}
function flight(g,a,dt,c){
 const p=a.leap
 p.t+=dt
 if(p.hop){
  const u=Math.min(1,p.t/.56)
  a.y=p.y
  const m=c.m||0,s=c.s||0,v=dt*7/Math.max(1,Math.hypot(m,s))
  move(g,a,(Math.sin(a.yaw)*m+Math.cos(a.yaw)*s)*v,(-Math.cos(a.yaw)*m+Math.sin(a.yaw)*s)*v,.45)
  p.y=a.y;a.y+=3.6*u*(1-u)
  if(u>=1)a.leap=null
 }else{
  const u=Math.min(1,p.t/p.up),v=clamp((p.t-p.up)/p.fall,0,1)
  const peak=p.y+(p.window?1.14:1.42)
  a.x=p.x+(p.edge.x-p.x)*u+(p.X-p.edge.x)*v
  a.z=p.z+(p.edge.z-p.z)*u+(p.Z-p.edge.z)*v
  a.y=peak-(peak-p.y)*(1-u)**3-(peak-p.Y)*v*v
  a.low=p.window&&u<1
  if(u>=1)a.roof=-1
  if(v===1){a.leap=null;a.y=p.Y}
 }
 if(!a.leap){a.jumpAt=g.time+.18;a.low=false}
}
// Re-evaluate patients with the same rules for both teams. Explicit calls
// give a short priority bonus, never a permanent follow instruction.
const hurt=p=>p!=null&&p.hp>0&&!p.dead&&!p.off
function treating(g,q){
 return q.patientSlot!=null?g.squad.find(p=>p.i===q.i&&p.slot===q.patientSlot):g.players[q.patient]
}
function choosePatient(g,q,limit){
 const candidates=[]
 for(const p of [...g.players,...g.squad]){
  if(!ally(p.i,q.i)||!hurt(p)||p===q||p.air||p.climb||p.leap||p.ride>=0||p.roof>=0)continue
  const cap=p.slot==null?limit:110
  if(p.hp>=cap-.15)continue
  const d=dist(q,p)
  if(p===q.unreachable&&q.retryAt>g.time&&!(p.i===q.call&&p.slot==null&&q.request>g.time))continue
  const urgency=(1-p.hp/cap)*100+(p.retreat?16:0)+(p.i===q.call&&p.slot==null&&q.request>g.time?28:0)
  // Bias toward finishing a treatment without ignoring a critical casualty.
  const score=urgency-Math.min(47,d*.44)+(p===treating(g,q)?(q.healing?26:12):0)
  candidates.push({p,score})
 }
 return candidates.sort((a,b)=>b.score-a.score)[0]?.p
}
function findCover(g,q,enemy){
 let best=null,score=-Infinity
 const medic=g.squad.find(o=>o.i===q.i&&!o.slot&&hurt(o))
 for(const o of g.walls){
  if(o.h<1||o.k==='lintel'||dist(q,o)>26||o.k==='pine')continue
  for(const s of [-1,1])for(const axis of ['x','z']){
   const x=o.x+(axis==='x'?s*(o.w+1):0),z=o.z+(axis==='z'?s*(o.d+1):0)
   const p={x,z,y:floor(x,z,g.map)}
   if(blocked(g,x,z,.61)||dist(q,p)>23||Math.abs(q.y-p.y)>4||g.fires.some(f=>!ally(f.i,q.i)&&insideFire(f,p)))continue
   if(sight(g,p,enemy,p.y+1.35,enemy.y+1.4))continue
   const rank=-dist(q,p)-.22*dist(p,medic||q)+.35*dist(enemy,p)
   if(rank>score){score=rank;best=p}
  }
 }
 return best||((medic&&medic!==q)?{x:medic.x,z:medic.z,y:medic.y}:null)
}
function ordersFor(g,q,enemy,spotted,approach,limit){
 const leader=g.players[q.leader]||g.players[q.i]
 const follow=!leader.off&&!leader.dead
 const medical=q.slot===0
 const patient=medical?choosePatient(g,q,limit):null
 q.patient=q.patientSlot=null
 if(q.hp<=49&&!q.retreat){q.retreat=true;q.nextCover=0}
 if(q.retreat){
  if(q.hp>=91||g.time-q.lastHit>13){q.retreat=false;q.cover=null}
  else{
   if(g.time>=q.nextCover){q.cover=findCover(g,q,enemy);q.nextCover=g.time+4}
   if(q.cover&&dist(q,q.cover)>1.05)return direct(g,q,q.cover,.8)
   if(!medical||!patient||dist(q,patient)>3.5)return null
  }
 }
 if(patient){
  const d=dist(q,patient)+Math.abs(q.y-patient.y)
  if(q.seeking!==patient||d<q.bestDistance-.8||q.healing){
   q.seeking=patient;q.bestDistance=d;q.progressAt=g.time
  }else if(g.time-q.progressAt>5){
   q.unreachable=patient;q.retryAt=g.time+9;q.seeking=null;q.request=0
   return null
  }
  if(patient.slot==null)q.patient=patient.i
  else q.patientSlot=patient.slot
  const clear=sight(g,q,patient,q.y+1.1,patient.y+.86)
  return direct(g,q,patient,clear?2.55:.55)
 }
 if(medical){
  q.seeking=null
  const team=g.squad.filter(o=>o.i===q.i&&o.slot&&hurt(o)&&!o.air)
  const anchor=team[0]||leader
  const yaw=Math.atan2(enemy.x-anchor.x,enemy.z-anchor.z)
  // Keep the medic behind the rifle team and out of the player's sights.
  for(const angle of [0,.95,-.95,1.6,-1.6]){
   const x=anchor.x-7*Math.sin(yaw+angle),z=anchor.z-7*Math.cos(yaw+angle)
   const p={x,z,y:floor(x,z,g.map)}
   if(blocked(g,x,z,.65)||dist(p,leader)<5.5)continue
   return direct(g,q,p,1.8)
  }
  return null
 }

 if(q.order==='Cover'&&q.mark){
  const x=q.mark.x+(q.slot===1?-4:4),z=q.mark.z
  return direct(g,q,blocked(g,x,z,.5)?q.mark:{x,z})
 }
 if(q.order==='Protect'&&follow){
  const x=leader.x+(q.slot===1?-5:5),z=leader.z
  return direct(g,q,hallAt(g,leader)||blocked(g,x,z,.5)?leader:{x,z,y:leader.y},2.3)
 }
 if(q.mark&&q.order==='Attack'){
  if(dist(q,q.mark)>5&&!spotted)return direct(g,q,q.mark,3)
  q.mark=null
 }
 if(enemy.dead||enemy.off)return null
 let p=approach(g,q,enemy)
 if(q.slot===1&&q.wing&&dist(q,enemy)<25&&spotted)p=null
 return direct(g,q,p)
}
function aid(g,q,dt,limit){
 q.healing=false
 const p=treating(g,q),cap=p?.slot==null?limit:110
 if(!hurt(p)||p.hp>=cap||p.ride>=0||p.leap||p.climb||p.roof>=0||q.hit||p.hit||g.time-(p.lastHit??p.last??-20)<1.5||dist(q,p)>3.6||Math.abs(p.y-q.y)>1.75||!sight(g,q,p,q.y+1.1,p.y+.86))return
 p.hp=Math.min(cap,p.hp+dt*14);q.healing=true
 if(p.hp>cap-.25){p.hp=cap;q.think=0;if(q.patient===q.call)q.request=0}
}
function request(g,a,medic){
 medic.request=g.time+12;medic.call=a.i;medic.think=0
 log(g,'message',a.i,{text:a.hp>=125?'Full health · Medic on team duty':a.roof>=0?'Meet medic at ground level':'Medic requested · Find cover'})
}



// The impact is tested against the same surfaces as gunfire. A clear
// vertical shot marks your position, a low shot lands ahead of you.
function signal(g,a,eye,damage,hurt,log){
 if(a.dead||a.ride>=0||a.freeze||a.shield||a.mounted||a.signalAt>g.time)return
 const y=eye(a),vx=Math.sin(a.yaw),vz=-Math.cos(a.yaw)
 const limit=a.pitch>1?0:clamp(42+55*a.pitch,4,82)
 let x=a.x,z=a.z,Y=y
 for(let k=0;k<limit;k+=.5){
  const u=Math.min(.5,limit-k)
  const slope=Math.tan(a.pitch)+.13-(k+u*.5)*.0095
  const d=ray(g,x,Y,z,vx,slope,vz,u,.04)
  if(d<u){const step=Math.max(0,d-.18);x+=vx*step;Y+=slope*step;z+=vz*step;break}
  x+=vx*u;z+=vz*u;Y+=slope*u
  if(Y<=floor(x,z,g.map)+.18||Math.abs(x)>=87||Math.abs(z)>=199)break
 }
 // Let a high shot settle on the first surface below the mark.
 const ground=floor(x,z,g.map)
 Y=Math.max(ground+.17,Y)
 let base=ground+.17
 for(const o of g.solid)if(!o.open&&Math.abs(o.x-x)<o.w&&Math.abs(o.z-z)<o.d&&o.h<Y+.12)base=Math.max(base,o.h+.17)
 const p={i:a.i,x,z,y:base,start:g.time,end:g.time+12}
 let top=base+24
 for(const o of g.solid)if(!o.open&&Math.abs(o.x-x)<o.w&&Math.abs(o.z-z)<o.d&&o.base>base)top=Math.min(top,o.base-.18)
 p.high=Math.max(base,top)
 g.signals.push(p);a.signalAt=g.time+25;a.camo=a.blend=0
 log(g,'signal',a.i,{x,z,y:base})
 const hit=b=>!ally(b.i,a.i)&&Math.hypot(dist(p,b),base-b.y)<4.5&&sight(g,p,b,base+.16,b.y+.86)
 for(const b of g.players)if(!b.off&&!b.dead&&b.ride<0&&hit(b))damage(g,b.i,28,a.i,'Signal flare',p)
 for(const q of g.squad)if(q.hp&&hit(q))hurt(g,q,28,log)
}

function drift(g,s,dt,sheltered){
 // The warning fixes the initial impact point. Only chase someone actually caught.
 const a=g.players[s.target]
 if(!a||s.timer>0||s.timer<=-2||s.lost)return
 const d=dist(a,s)
 if(a.off||a.dead||a.shield||a.life!==s.life||d>=16||sheltered(g,a)){s.lost=true;return}
 const f=Math.min(1,dt*5.6/(d||1))
 s.x+=(a.x-s.x)*f;s.z+=(a.z-s.z)*f
 s.y=floor(s.x,s.z,g.map)
}

// Local, short-lived marks from shared movement. Never bridge a blink,
// vehicle ride, respawn or a different storey.
function trailKeeper(){
 const marks=[],last=new Map()
 return function record(g){
  while(marks.length&&g.time-marks[0].time>=9)marks.shift()
  for(const b of [...g.players,...g.squad]){
   const id=b.slot==null?'p'+b.i:'s'+b.i+'-'+b.slot
   const mark=last.get(id)
   if(!hurt(b)||b.air||b.leap||b.climb||b.ride>=0||b.hp>=(b.slot==null?125:110)||g.time-(b.lastHit??b.last??-100)>12){
    last.delete(id);continue
   }
   const d=mark?dist(mark,b):Infinity
   if(d<1.32)continue
   last.set(id,{x:b.x,y:b.y,z:b.z,time:g.time,life:b.life})
   if(d>4||Math.abs(mark.y-b.y)>1||mark.life!==b.life||g.time-mark.time>2)continue
   const side=Math.sin(27*b.x+9*b.z)
   marks.push({x:b.x+.12*side,z:b.z,y:b.y+.046,time:g.time,side,roof:b.roof,inside:!!hallAt(g,b)})
   if(marks.length>210)marks.shift()
  }
  return marks
 }
}
function visuals(scene){
 const record=trailKeeper()
 const dot=new Hs(new Or(1,0),new Jt({color:0xffffff}),768)
 dot.frustumCulled=false;scene.add(dot)
 const obj=new sn,color=new tt
 let count=0
 function put(x,y,z,w,h,d,c){
  if(count>=768)return
  obj.position.set(x,y,z);obj.scale.set(w,h,d);obj.updateMatrix()
  dot.setMatrixAt(count,obj.matrix);dot.setColorAt(count++,color.set(c))
 }
 return (g,a,fx)=>{
  count=0
  for(const m of record(g)){
   if(dist(a,m)>48)continue
   const w=.155*Math.min(1,(9-g.time+m.time)/3)
   const y=m.y+(m.inside?.025:0)
   put(m.x,y,m.z,w,.026,w*1.2,0x8e1520)
   put(m.x+.17*m.side,y,m.z+.16,w*.43,.017,w*.52,0x711320)
   put(m.x-.17,y,m.z-.13,w*.32,.015,w*.35,0xb62624)
  }
  for(const p of g.signals){
   const t=g.time-p.start,fade=Math.min(1,p.end-g.time)
   const z=p.z,x=p.x,up=Math.min(p.high-p.y,Math.max(0,26*t))
   const h=p.y+up*(1-.025*t)
   for(let j=0;j<10;j++){
    const u=j/10
    put(x+.13*Math.sin(t*3+j),p.y+(h-p.y)*u,z,.085*fade,.24*fade,.085*fade,0xff7033)
   }
   put(x,h,z,.39*fade,.49*fade,.39*fade,0xffed88)
   if(dist(p,a)<130){fx.spray(x,h,z,2,1.1,1);fx.spray(x,p.y+.25,z,1,1.7,1);fx.flare(x,h,z,fade)}
  }
  dot.count=count;dot.visible=!!count
  if(count)dot.instanceMatrix.needsUpdate=dot.instanceColor.needsUpdate=true
 }
}
function ladder(env,r){
 if(!r.hatch)return
 const p=Ve(env,r.hatch.x,r.h-4.06,r.hatch.z)
 for(const s of [-1,1]){
  X(p,0xe27927,s*.59,2,0,.086,4,.10)
  X(p,Je,s*.71,4.02,0,.08,.04,1.46)
  X(p,0xffb93c,0,4.02,s*.70,1.45,.04,.08)
 }
 for(let k=0;k<10;k++)X(p,0xcadce1,0,.25+k*.365,0,1.22,.066,.10)
 X(p,0x193041,0,3.75,0,1.5,.06,1.5)
 X(p,0x193041,0,4,0,1.42,.04,1.41)
}
function chart(g,i,x,text){
 for(const p of g.signals)if(ally(p.i,i)){
  x.beginPath();x.arc(p.x,p.z,5+2*Math.sin(g.time*4),0,Math.PI*2)
  x.strokeStyle='#ffce4e';x.lineWidth=.92;x.stroke();text(p,'!','#ffdb65')
 }
}
function hud(g,a,c,blind){
 const onFoot=!a.dead&&!a.climb&&a.ride<0&&!a.mounted&&g.time>=0
 const jump=j('jump'),signal=j('signal'),marker=j('summitMarker')
 const out=onFoot&&exit(g,a,c)
 jump.hidden=!onFoot||!!a.leap||(!c.touch&&!out)
 jump.disabled=!!a.freeze
 jump.textContent=(c.touch?'':'Space · ')+(out?a.roof>=0?'Jump down':'Vault out':'Jump')
 signal.hidden=blind||!onFoot
 const cd=Math.ceil(a.signalAt-g.time)
 signal.disabled=cd>0||!!a.shield||!!a.freeze
 signal.textContent=(c.touch?'':'8  ')+'Signal'+(cd>0?' '+cd+'s':' flare')
 const p=g.signals.filter(o=>ally(o.i,a.i)).at(-1)
 marker.hidden=blind||!p||!!a.dead
 if(p&&!marker.hidden){
  const angle=Math.atan2(p.x-a.x,a.z-p.z)-a.yaw
  const direction=['↑','↗','→','↘','↓','↙','←','↖'][(Math.round(angle*4/Math.PI)%8+8)%8]
  marker.textContent='Team flare  '+direction+'  '+Math.round(dist(a,p))+' m  ·  '+Math.ceil(p.end-g.time)+'s'
 }
}
return {extend,route,jump,exit,flight,drift,ordersFor,aid,treating,request,signal,visuals,hud,chart,ladder,trailKeeper}
})();
function rf(){let i,e,t,n=0,s=new Uint8Array(512);return(r,o)=>{if(e!==o&&(i?.disconnect(),t?.disconnect(),t=i=null,e=o,n=0,r&&o))try{i=r.createMediaStreamSource(o),t=r.createAnalyser(),t.fftSize=s.length,i.connect(t)}catch{t=null}if(!t)return 0;t.getByteTimeDomainData(s);let a=0;for(let l of s)a+=(l-128)**2;return n=Math.min(1,Math.max(n*.82,(Math.sqrt(a/s.length)-.55)/10)),n}}function of(){let i=[rf(),rf()],e=0;return(t,n,s)=>{if(n&&s<e)return;e=s+64;let r=n?.voice,o=document.getElementById("mic"),a=document.getElementById("levels"),l=r?.state||"Mic off";o.textContent!==l&&(o.textContent=l),o.classList.toggle("talking",l==="Voice live"),o.classList.toggle("blocked",l==="Enable audio"||l==="Join voice"),a.hidden=!r?.local;for(let c=0;c<2;c++){let h=i[c](t,c?r?.other:r?.local);a.children[c].style.setProperty("--signal",Math.round(100*h)+"%")}}}function af(){let i=null,e=1,t=[];return(n,s,r)=>{for(;t.length&&n-t[0].at>=10;)t.shift();if(r.dead||r.ride>=0||r.climb)i=null;else if(!i||r.life!==i.life||oe(r,i)>4||Math.abs(r.y-i.y)>1.35)i={x:r.x,y:r.y,z:r.z,life:r.life};else{let o=oe(i,r);for(;o>=.85;){let a=(r.x-i.x)/o,l=(r.z-i.z)/o;i.x+=a*.85,i.z+=l*.85,i.y+=(r.y-i.y)*.85/o,t.push({x:i.x-l*.14*e,z:i.z+a*.14*e,y:i.y,yaw:Math.atan2(a,-l),at:n,roof:r.roof>=0}),e=-e,o-=.85,t.length>128&&t.shift()}}return s.ir&&!s.dead?t.filter(o=>Math.hypot(o.y-s.y,oe(s,o))<36):[]}}function lf(i,e){return i.i%2!==e%2&&i.type===3&&i.arm<=0&&-i.arm%3<1.6}var cf=()=>Array.from(crypto.getRandomValues(new Uint8Array(16)),i=>i.toString(16).padStart(2,"0")).join("");function Lc(i,e,t,n,s,r=()=>{}){let o=i||cf(),a="whiteout-v6-"+o.slice(0,20),l=o.slice(20),c=location.href.split(/[?#]/)[0]+"?summit19#join="+o,h={secure:!0,config:{iceServers:[{urls:"stun:stun.l.google.com:19302"},{urls:"stun:stun.cloudflare.com:3478"}],sdpSemantics:"unified-plan"}},f=()=>performance.now(),u=new Map,p=new Map,x=new Map,v,m=!1,g=!1,w=!1,S,b,M,_=0,d,y=cf(),A=i?-1:0,E,P=!1,I=0,U=[],R=new Set;if(i)try{y=sessionStorage.getItem(a)||y,sessionStorage.setItem(a,y)}catch{}function B(ie){let G=x.get(ie);G&&(x.delete(ie),G.el.srcObject=null,G.call.close())}function z(){I++,P=!1,E?.getTracks().forEach(ie=>ie.stop()),E=null;for(let ie of[...x.keys()])B(ie)}function N(ie,G){if(!ie?.c.open||m||G.type==="state"&&ie.c.dataChannel?.bufferedAmount>36e3)return!1;try{return ie.c.send(G),!0}catch{return Ft(ie),!1}}function W(ie,G){if(i||G!==void 0)return N(u.get(i?0:G),ie);let he=!1;for(let xe of u.values())N(xe,ie)&&(he=!0);return he}async function F(ie){try{await ie.el.play(),ie.blocked=!1}catch{ie.blocked=!0,s("Tap Enable audio to hear voice chat")}}function K(ie,G){if(!G)return;let he=document.createElement?.("audio")||document.getElementById("voice");he.playsInline=!0,he.autoplay=!0;let xe={call:G,el:he};x.set(ie,xe),G.on("stream",$e=>{E&&x.get(ie)===xe&&(he.srcObject=$e,F(xe))});for(let $e of["error","close"])G.on($e,()=>{x.get(ie)===xe&&B(ie)})}function $(ie){U=ie.filter(G=>G.i!==A);for(let[G,he]of x)(!U.some(xe=>xe.i===G&&xe.peer===he.call.peer)||!E)&&B(G);if(E){for(let G of U)if(A<G.i&&!x.has(G.i))try{K(G.i,v.call(G.peer,E,{metadata:{proof:l}}))}catch{s("Voice interrupted \xB7 Toggle the mic to retry")}}}function me(){if(i||m)return;let ie=E?[{i:0,peer:a}]:[];for(let[he,xe]of u)xe.voice&&ie.push({i:he,peer:xe.c.peer});let G=he=>ie.filter(xe=>p.size<=1||he%2===xe.i%2);for(let[he,xe]of u)N(xe,{type:"voices",list:G(he)});$(G(0))}function Le(){i?W({type:"voice",on:!!E}):me()}async function D(){if(!u.size)return;if(E||P){z(),Le(),s("Voice off");return}let ie=++I;P=!0;try{let G=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!0,noiseSuppression:!0},video:!1});if(ie!==I||m||!u.size){G.getTracks().forEach(he=>he.stop());return}P=!1,E=G,G.getAudioTracks?.()[0]?.addEventListener?.("ended",()=>{E===G&&(z(),Le(),s("Mic interrupted"))}),Le()}catch{ie===I&&(P=!1,s("Allow microphone access and retry"))}}function ce(){clearTimeout(b),clearTimeout(M);let ie=v;v=null;let G=[...u.values()].map(he=>he.c).concat([...R]);u.clear(),R.clear(),z(),U=[];for(let he of G)he.close();ie?.destroy()}function De(){m||(m=!0,clearTimeout(S),clearInterval(d),ce(),globalThis.removeEventListener?.("online",Ke))}function ke(ie){m||(De(),n(ie))}function Se(){if(!(m||S)){if(!i&&u.size){for(let ie of u.keys())t({type:"left"},ie);g||p.clear()}if(ce(),++_>12&&(i||!w))return ke("Room unavailable. Keep the host tab open and retry your invite.");r(i?"Reconnecting to host\u2026":"Restoring the room\u2026"),S=setTimeout(Mt,Math.min(6e3,1250*_))}}function Ke(){!m&&S&&(clearTimeout(S),Mt())}function Ft(ie){if(u.get(ie.i)===ie&&(u.delete(ie.i),ie.c.close(),B(ie.i),!m)){if(i)return Se();g||p.delete(ie.ticket),t({type:"left"},ie.i),u.size||(z(),g&&r("Waiting for players to rejoin\u2026")),me()}}function Xe(ie){if(!ie)return Se();R.add(ie);let G=setTimeout(()=>{R.delete(ie)&&(ie.close(),i&&Se())},18e3),he;function xe(){clearTimeout(G),R.delete(ie)&&i&&Se(),he&&Ft(he)}function $e(Ye){R.delete(ie),clearTimeout(G),he={c:ie,i:Ye,ticket:ie.metadata?.ticket,at:f(),ack:f(),ping:f(),voice:!1},u.set(Ye,he),_=0,clearTimeout(b),(i||u.size===1)&&r("")}for(let Ye of["close","error"])ie.on(Ye,xe);ie.on("open",()=>{R.has(ie)&&!i&&ie.send({type:"challenge",build:19})});function pe(){if(ie.metadata?.build!==19){ie.send({type:"busy",reason:"update"}),setTimeout(()=>ie.close(),300);return}let Ye=ie.metadata?.ticket;if(ie.metadata?.proof!==l||typeof Ye!="string"||!/^([a-f0-9]{32})$/.test(Ye)){ie.close();return}let Tt=p.get(Ye),gt=Tt||[1,2,3,4,5].find(qt=>!u.has(qt));if(!gt||!Tt&&g||u.has(gt)){ie.send({type:"busy",reason:Tt?"retry":g?"started":"full"}),setTimeout(()=>ie.close(),300);return}p.set(Ye,gt),$e(gt),N(he,{type:"hello",i:gt}),t({type:"joined",resumed:!!Tt},gt),me()}ie.on("data",Ye=>{if(!(m||!Ye)){if(!he){if(!R.has(ie))return;if(!i){Ye.type==="accept"&&pe();return}if(Ye.type==="challenge"){if(Ye.build!==19)return ke("Your host needs to refresh Whiteout and send a new invite.");ie.send({type:"accept"});return}if(Ye.type==="busy")return Ye.reason==="update"?ke("Refresh Whiteout and reopen the latest invite."):Ye.reason==="retry"?Se():ke(Ye.reason==="full"?"All six places are taken.":"Match in progress. Ask the host for the next lobby.");Ye.type==="hello"&&Number.isInteger(Ye.i)&&Ye.i>=1&&Ye.i<=5&&(A=Ye.i,$e(0));return}if(u.get(he.i)===he){if(he.at=f(),Ye.type==="ping")return void N(he,{type:"pong"});if(Ye.type==="pong"){he.ack=he.at;return}if(i&&Ye.type==="seat"){A=Ye.i;return}if(i&&Ye.type==="voices"){$(Ye.list);return}if(!i&&Ye.type==="voice"){he.voice=!!Ye.on,me();return}(i?["offer","deploy","state","waiting"].includes(Ye.type):["ready","input"].includes(Ye.type))&&t(Ye,he.i)}}})}function Mt(){if(S=null,m)return;let ie;try{ie=v=new Peer(i?void 0:a,h)}catch{return ke("WebRTC is unavailable. Try a current browser.")}b=setTimeout(Se,18e3),ie.on("open",()=>{if(!(v!==ie||m))if(clearTimeout(M),i){if(!u.size&&!R.size)try{Xe(ie.connect(a,{reliable:!0,serialization:"json",metadata:{proof:l,ticket:y,build:19}}))}catch{Se()}}else clearTimeout(b),_=0,w||(w=!0,e(c),r(""))}),ie.on("connection",G=>{v===ie&&!i&&R.size<10?Xe(G):G.close()}),ie.on("call",G=>{let he=U.find(xe=>xe.peer===G.peer&&xe.i<A);if(v!==ie||!he||!E||x.has(he.i)||G.metadata?.proof!==l)return G.close();K(he.i,G),G.answer(E)}),ie.on("error",()=>{v===ie&&!u.size&&(i||!w||!ie.open)&&Se()}),ie.on("close",()=>{v===ie&&Se()}),ie.on("disconnected",()=>{if(v===ie){if(!u.size)return Se();clearTimeout(M),M=setTimeout(()=>{if(v===ie&&ie.disconnected)try{ie.reconnect()}catch{}},2100)}})}return d=setInterval(()=>{if(!i){for(let ie of R)if(ie.open)try{ie.send({type:"challenge",build:19})}catch{}}for(let ie of u.values()){let G=f();G-ie.at>18e3||G-ie.ack>22e3?Ft(ie):G-ie.ping>=2e3&&(ie.ping=G,N(ie,{type:"ping"}))}},1e3),globalThis.addEventListener?.("online",Ke),Mt(),{send:W,url:c,close:De,toggle:D,listen:()=>Promise.all([...x.values()].map(F)),online:ie=>u.has(ie),lock(){g=!0;let ie=[...u.values()].sort((G,he)=>G.i-he.i);u.clear(),p.clear(),ie.forEach((G,he)=>{G.i=he+1,u.set(G.i,G),p.set(G.ticket,G.i),N(G,{type:"seat",i:G.i})}),me()},get voice(){let ie=[...x.values()],G=ie.find(xe=>xe.el.srcObject)?.el.srcObject;return{state:P?"Cancel mic":E?U.length?ie.some(xe=>xe.blocked)?"Enable audio":G?"Voice live":"Connecting":"Waiting for friend":U.length?"Join voice":"Mic off",local:E,other:G}},reset:Se,get muted(){return!E},get connected(){return!!u.size},get modern(){return!0},get busy(){return!u.size||[...u.values()].every(ie=>ie.c.dataChannel?.bufferedAmount>16e3)}}}var Dc=[],xm=[["#133148","#345971","#6089a3","#abd7e6"],["#172240","#334073","#736b9c","#cfcdf4"],["#162e31","#325356","#60847a","#c1ded3"]],tn=i=>document.getElementById(i);function hf(i){if(Dc[i])return Dc[i];let e=aa(i),t=document.createElement("canvas");t.width=704,t.height=1600;let n=t.getContext("2d"),s=xm[i];n.setTransform(4,0,0,4,352,800),n.fillStyle=s[0],n.fillRect(-88,-200,176,400);for(let r=-88;r<88;r++)for(let o=-160;o<160;o++){if(Math.abs(o)<96)continue;let a=Un(r,o,i);a<.2&&a>-.7||(n.fillStyle=a<0?"#0c2235":s[a>12?2:1],n.globalAlpha=a<0?.8:Math.min(1,.28+a/25+(a%3<.55?.26:0)),n.fillRect(r,o,1,1))}n.globalAlpha=1;for(let r of[...e.walls,...e.ceilings])r.k!=="vault"&&(n.fillStyle=r.k==="pine"?"#59a193":r.k==="freight"?"#cd875b":r.k==="cliff"?s[1]:r.k==="rock"?s[2]:s[3],r.k==="pine"?(n.beginPath(),n.arc(r.x,r.z,1.6,0,Math.PI*2),n.fill()):n.fillRect(r.x-r.w,r.z-r.d,r.w*2,r.d*2));n.strokeStyle="#e4f5ff36",n.lineWidth=.36;for(let r=-88;r<88;r+=22)n.strokeRect(r,-200,.02,400);for(let r=-200;r<200;r+=25)n.strokeRect(-88,r,176,.02);for(let r of e.caves)n.fillStyle="#07121ccc",n.fillRect(r.x-r.w,r.z-r.d,r.w*2,r.d*2),n.fillStyle="#9be4f5",n.font="bold 7px Arial",n.textAlign="center",n.fillText("CAVE",r.x,r.z+2);for(let r of e.roofs)(r.tower||r.crane)&&(n.fillStyle="#112b3a",n.font="bold 8px Arial",n.textAlign="center",n.fillText(r.crane?"C":"\u271B",r.x,r.z+2.7));return Dc[i]=t,t}function uf(){for(let i=0;i<3;i++){let e=tn("sector"+i),t=e.getContext("2d");t.setTransform(0,1,-1,0,400,0),t.drawImage(hf(i),0,0,176,400)}}function ff(){let i,e,t=0,n,s,r,o=[],a="Cover",l=Array.from(tn("jobs").children);l.forEach((p,x)=>p.onclick=()=>{a=lr[x],f()});let c=tn("targetMap"),h=c.getContext("2d");function f(){let p=r==="burn"?cs({...e,line:o}):null;h.setTransform(1,0,0,1,0,0),h.drawImage(hf(n.map),0,0),h.setTransform(4,0,0,4,352,800);for(let m of n.huts)h.fillStyle=m.hp?m.hp<=100?"#bc6036":"#247f84":"#203a49",h.fillRect(m.x-m.w-.3,m.z-m.d-.3,m.w*2+.6,m.d*2+.6),h.fillStyle="#dcffef",h.font="bold 7px Arial",h.textAlign="center",h.fillText(m.hp?"W":"\xD7",m.x,m.z+2.5);function x(m,g,w,S,b=1.2){h.beginPath(),h.arc(m.x,m.z,g,0,Math.PI*2),h.fillStyle=w,h.fill(),h.strokeStyle=S,h.lineWidth=b,h.stroke()}if(r==="burn")la(h,p,"#ff7010d9"),x(p[0],2,"#fff4de","#f93"),x(p.at(-1),2,"#ff8c11","#fff");else if(r==="directive"){let m=n.squad.filter(w=>Ge(w.i,s)),g=a==="Medic"||a==="Protect";for(let w of l)w.setAttribute("aria-pressed",String(w.textContent===a)),w.disabled=w.textContent==="Medic"&&!m.some(S=>S.slot===0);tn("targetHelp").textContent={Cover:"Tap a position to hold. Your squad watches the approaches.",Attack:"Tap an assault point. The rifle team advances and flanks contacts.",Protect:"Regroup around you and follow as you move.",Medic:"Request treatment without changing squad orders. Take cover for 1.5s. The medic moves on after healing you."}[a],tn("launchData").textContent=m.map(w=>["Medic","Rifle","Flank"][w.slot]+" "+Math.ceil(w.hp)).join("  \xB7  "),tn("sendStrike").textContent=g?"Call "+(a==="Medic"?"medic":"escort"):"Order "+a.toLowerCase(),tn("sendStrike").disabled=!m.length||l.find(w=>w.textContent===a)?.disabled,g&&(e={x:n.players[s].x,z:n.players[s].z}),x(e,7,"#57fbcc40","#5affea");for(let w of m)x(w,2,w.slot===0?"#7eff80":"#23d2c4","#fff",.5)}else if(r==="drop"){x(e,11,"#00fdeb48","#78fff4",1.1);for(let[m,g]of[[0,-5],[5,4],[-5,4]])x({x:e.x+m,z:e.z+g},1.4,"#afffff","#123337",.4)}else{x(e,or,"#ff9d262e","#ffb958",1);for(let[m,g]of Ec)x({x:e.x+m,z:e.z+g},.95,"#ffb243","#ffd698",.3)}for(let m of n.halls)h.fillStyle="#132736",h.font="bold 9px Arial",h.textAlign="center",h.fillText(m.levels,m.x,m.z+3);let v=n.players[s];if(x(v,4,"#45f5fe","#052c37"),x(i,5,"#ff4439","#fff"),x(i,8,"transparent","#ff4938",1.2),h.strokeStyle="#ffbc55",h.lineWidth=1.55,!p)for(let m=0;m<4;m++)h.save(),h.translate(e.x,e.z),h.rotate(m*Math.PI/2),h.beginPath(),h.moveTo(0,10),h.lineTo(0,21),h.stroke(),h.restore();tn("targetReadout").textContent=p?Math.round(hs(p))+" / 60 m  \xB7  Drag to redraw":r==="directive"?a+"  \xB7  "+Math.round(oe(e,v))+" m away":oe(e,i)<1?"On enemy marker":Math.round(oe(e,i))+" m from marker"}function u(p){let x=c.getBoundingClientRect();e=Lu((p.clientX-x.left)/x.width,(p.clientY-x.top)/x.height),r==="burn"&&(o.length?o.length<42&&hs(o)<60&&oe(e,o.at(-1))>=2&&o.push(e):o.push(e)),f()}return c.onpointerdown=p=>{c.setPointerCapture?.(p.pointerId),o=[],u(p)},c.onpointermove=p=>{c.hasPointerCapture?.(p.pointerId)&&u(p)},c.onpointerup=p=>{c.hasPointerCapture?.(p.pointerId)&&(u(p),c.releasePointerCapture(p.pointerId))},tn("recenter").onclick=()=>{o=[],e={...i},f()},{get point(){return{x:e.x,z:e.z,...r==="burn"?{line:cs({...e,line:o})}:r==="directive"?{job:a}:{}}},open(p,x,v){r=v,o=[],a="Cover",tn("jobs").hidden=r!=="directive",tn("recenter").hidden=r==="directive",tn("sendStrike").disabled=!1;let m=r==="drop",g=r==="burn",w=r==="directive"?"Squad orders":m?"Squad drop":g?"Napalm":"Artillery";tn("mission").textContent=w,tn("targeting").setAttribute("aria-label",w+" targeting"),c.setAttribute("aria-label","Select "+w.toLowerCase()+" location"),tn("launchData").textContent=m?"Medic, rifleman & flanker \xB7 80s":g?"Draw up to 60 m \xB7 Burns for 9s":"6 missiles / 3.2 s to impact",tn("targetHelp").textContent=m?"Tap a drop zone. Your squad lands on clear ground nearby and engages the enemy. You\u2019re in blue.":g?"Draw a path with your finger or mouse. Tap for a straight line. Ignition in 2.4s.":"Tap the map to aim. The red marker shows your last enemy sighting. You\u2019re in blue.",tn("sendStrike").textContent=m?"Deploy squad":g?"Call napalm":"Fire 6 missiles";let S=En(p,p.players[x]);if((n!==p||p.time-i.at>=15||i.i!==S.i||i.life!==S.life)&&(i={i:S.i,x:S.x,z:S.z,at:p.time,life:S.life}),n=p,s=x,e={...i},t=-1,m||r==="directive"){let b=p.players[x];e={x:We(b.x+Math.sin(b.yaw)*13,-83,83),z:We(b.z-Math.cos(b.yaw)*13,-195,195)}}tn("targetName").textContent=ei[p.map],tn("targeting").hidden=!1,f()},nudge(p,x){o=o.map(v=>({x:We(v.x+p,-83,83),z:We(v.z+x,-195,195)})),e={x:We(e.x+p,-88,88),z:We(e.z+x,-200,200)},f()},tick(p){p-t<.2||(t=p,tn("fixAge").textContent="Enemy position \xB7 "+Math.floor(p-i.at)+"s ago",f())}}}function df(i,e,t,n){let s=new Set,r=null,o=new Set,a=new Map,l=0,c=0,h=0,f=0,u={touch:navigator.maxTouchPoints>0,yaw:0,pitch:0,s:0,m:0,low:!1,zoom:!1,fire:!1,seq:0},p=d=>document.getElementById(d);function x(){v(),s.clear(),r=null,o.clear(),a.clear(),h=f=0,p("pad").firstElementChild.style.transform="",Object.assign(u,{s:0,m:0,prone:!1,lean:0,tilt:0,zoom:!1,fire:!1,dash:!1,command:!1,swap:!1})}function v(){u.jump=u.signal=u.mount=u.frag=u.plastic=!1,u.directive=u.drop=u.burn=u.salvo=null,u.blink=!1,u.blizzard=u.launch=u.skill=u.infra=u.call=u.use=u.change=u.select=u.reload=u.command=u.swap=!1}function m(){return u.lean=s.has("Comma")?-1:s.has("Period")?1:u.tilt||0,u.run=u.dash||s.has("ShiftLeft")||s.has("ShiftRight"),u.s=We(h+Number(s.has("KeyD")||s.has("ArrowRight"))-Number(s.has("KeyA")||s.has("ArrowLeft")),-1,1),u.m=We(f+Number(s.has("KeyW")||s.has("ArrowUp"))-Number(s.has("KeyS")||s.has("ArrowDown")),-1,1),u}function g(d,y){let A=(u.zoom?u.precise?.16:.48:1)*(u.touch?4.3/Math.max(innerWidth,640):.0037);u.yaw+=d*A,u.pitch=We(u.pitch-y*A*.62,-1.28,1.28)}function w(){u.fire=!0,u.seq++}addEventListener("keydown",d=>{if(!(!i()||d.repeat))switch(s.add(d.code),d.code){case"Escape":case"KeyP":e();break;case"Digit1":case"Digit2":case"Digit3":case"Digit4":u.select=+d.code[5];break;case"Space":d.preventDefault();u.jump=true;break;case"Digit8":u.signal=true;break;case"KeyC":M();break;case"KeyL":_();break;case"KeyT":t();break;case"KeyY":u.mount=!0;break;case"KeyQ":u.command=!0;break;case"KeyB":u.skill=!0;break;case"KeyI":u.infra=!0;break;case"KeyJ":u.blink=!0;break;case"KeyV":u.blizzard=!0;break;case"Digit6":u.frag=!0;break;case"Digit7":u.plastic=!0;break;case"Digit5":u.launch=!0;break;case"KeyH":u.call=!0;break;case"KeyE":u.use=!0;break;case"KeyG":u.change=!0;break;case"KeyR":u.reload=!0;break;case"KeyM":n();break;case"KeyF":w();break;case"KeyZ":u.zoom=!u.zoom;break}}),addEventListener("keyup",d=>{s.delete(d.code),d.code==="KeyF"&&(u.fire=o.size>0)}),addEventListener("contextmenu",d=>{i()&&d.preventDefault()}),addEventListener("pointerdown",d=>{if(!i())return;let y=d.target.closest("button")?.id,A=y==="blast"||y==="blastLeft";if(y&&!A)return;if(d.pointerType==="mouse"){if(d.button===2){u.zoom=!0;return}!A&&!document.pointerLockElement&&p("world").requestPointerLock?.()?.catch?.(()=>{})}let E=u.rightStick?d.clientX>innerWidth*.6:d.clientX<innerWidth*.4;if(d.pointerType!=="mouse"&&!y&&E&&r===null){r=d.pointerId;let P=p("pad").getBoundingClientRect();l=d.clientX,c=d.clientY,d.target.closest("#pad")&&(l=P.left+P.width/2,c=P.top+P.height/2,S(d));return}(A||d.pointerType==="mouse")&&(o.add(d.pointerId),w()),a.set(d.pointerId,{x:d.clientX,y:d.clientY,threshold:A?5:0})});function S(d){let y=d.clientX-l,A=d.clientY-c,E=Math.max(p("pad").clientWidth*.32,Math.hypot(y,A),1);h=y/E,f=-A/E,p("pad").firstElementChild.style.transform="translate("+h*72+"%,"+-f*72+"%)"}addEventListener("pointermove",d=>{if(i())if(d.pointerId===r)S(d);else if(document.pointerLockElement)g(d.movementX,d.movementY);else{let y=a.get(d.pointerId);if(!y||Math.hypot(d.clientX-y.x,d.clientY-y.y)<y.threshold)return;g(d.clientX-y.x,d.clientY-y.y),y.x=d.clientX,y.y=d.clientY,y.threshold=0}});function b(d){d.pointerId===r&&(r=null,h=f=0,p("pad").firstElementChild.style.transform=""),a.delete(d.pointerId),o.delete(d.pointerId)&&(u.fire=o.size>0||s.has("KeyF")),d.button===2&&(u.zoom=!1)}addEventListener("pointerup",b),addEventListener("pointercancel",b),addEventListener("blur",x),document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&i()&&e()});function M(){u.low=!u.low,u.prone=!1}function _(){u.prone=!u.prone,u.low=!1}p("prone").onpointerdown=_;for(let[d,y]of[["leftPeek",-1],["rightPeek",1]])p(d).onpointerdown=()=>u.tilt=u.tilt===y?0:y;p("duck").onpointerdown=M,p("dash").onpointerdown=()=>u.dash=!u.dash,p("scope").onpointerdown=()=>u.zoom=!u.zoom;for(let d of["frag","plastic"])p(d).onclick=()=>{i()&&(u[d]=!0)};return p("order").onclick=()=>u.command=!0,p("ammo").onclick=()=>u.swap=!0,{state:u,clear:x,spend:v,read:m}}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Vf=0,uh=1,Hf=2;var Ys=1,Wf=2,Xr=3,Cs=0,Sn=1,rn=2,Zs=0,qr=1,$i=2,fh=3,dh=4,Xf=5;var Js=100,qf=101,Yf=102,Zf=103,Jf=104,Kf=200,jf=201,$f=202,Qf=203,ph=204,mh=205,ed=206,td=207,nd=208,id=209,sd=210,rd=211,od=212,ad=213,ld=214,Va=0,Ha=1,Wa=2,Rr=3,Xa=4,qa=5,Ya=6,Za=7,xl=0,cd=1,hd=2,Ei=0,gh=1,xh=2,yh=3,_h=4,vh=5,Mh=6,bh=7;var Sh=300,Ks=301,Yr=302,yl=303,_l=304,vs=1e3,bi=1001,Ms=1002,_n=1003,ud=1004;var Lo=1005;var bn=1006,vl=1007;var Qi=1008;var Xn=1009,wh=1010,Th=1011,Zr=1012,Ml=1013,gi=1014,ri=1015,xi=1016,bl=1017,Sl=1018,js=1020,Ah=35902,Eh=35899,Ch=1021,Rh=1022,yi=1023,Yi=1026,es=1027,Jr=1028,wl=1029,Rs=1030,Tl=1031;var Al=1033,Do=33776,No=33777,Uo=33778,Fo=33779,El=35840,Cl=35841,Rl=35842,Pl=35843,Il=36196,Ll=37492,Dl=37496,Nl=37488,Ul=37489,zo=37490,Fl=37491,zl=37808,Ol=37809,kl=37810,Bl=37811,Gl=37812,Vl=37813,Hl=37814,Wl=37815,Xl=37816,ql=37817,Yl=37818,Zl=37819,Jl=37820,Kl=37821,jl=36492,$l=36494,Ql=36495,ec=36283,tc=36284,Oo=36285,nc=36286;var fo=2300,Ja=2301,ka=2302,nh=2303,ih=2400,sh=2401,rh=2402;var fd=3200;var ic=0,dd=1,ts="",jt="srgb",po="srgb-linear",mo="linear",Dt="srgb";var Ba=7680;var pd=519,md=512,gd=513,xd=514,Ph=515,yd=516,_d=517,Ih=518,Lh=519,vd=35044;var Dh="300 es",ii=2e3,Pr=2001;function ym(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function _m(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ir(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Md(){let i=Ir("canvas");return i.style.display="block",i}var pf={},Lr=null;function Nh(...i){let e="THREE."+i.shift();Lr?Lr("log",e,...i):console.log(e,...i)}function bd(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function et(...i){i=bd(i);let e="THREE."+i.shift();if(Lr)Lr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function nt(...i){i=bd(i);let e="THREE."+i.shift();if(Lr)Lr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function uo(...i){let e=i.join(" ");e in pf||(pf[e]=!0,et(...i))}function Sd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var wd={[Va]:Va,[Wa]:Ya,[Xa]:Xa,[Rr]:qa,[Ha]:Ha,[Ya]:Wa,[Za]:Za,[qa]:Rr},Si=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Nc=Math.PI/180,Ka=180/Math.PI;function ko(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Cn[i&255]+Cn[i>>8&255]+Cn[i>>16&255]+Cn[i>>24&255]+"-"+Cn[e&255]+Cn[e>>8&255]+"-"+Cn[e>>16&15|64]+Cn[e>>24&255]+"-"+Cn[t&63|128]+Cn[t>>8&255]+"-"+Cn[t>>16&255]+Cn[t>>24&255]+Cn[n&255]+Cn[n>>8&255]+Cn[n>>16&255]+Cn[n>>24&255]).toLowerCase()}function bt(i,e,t){return Math.max(e,Math.min(t,i))}function vm(i,e){return(i%e+e)%e}function Uc(i,e,t){return(1-t)*i+t*e}function Td(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Uh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Mm(i,e){if(e.constructor===Float32Array)return i;let t=Uh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function bm(i,e){if(e.constructor===Float32Array)return i;let t=Uh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Bh=class Bh{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=bt(this.x,e.x,t.x),this.y=bt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=bt(this.x,e,t),this.y=bt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(bt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(bt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Bh.prototype.isVector2=!0;var ht=Bh,wi=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[o+0],p=r[o+1],x=r[o+2],v=r[o+3];if(f!==v||l!==u||c!==p||h!==x){let m=l*u+c*p+h*x+f*v;m<0&&(u=-u,p=-p,x=-x,v=-v,m=-m);let g=1-a;if(m<.9995){let w=Math.acos(m),S=Math.sin(w);g=Math.sin(g*w)/S,a=Math.sin(a*w)/S,l=l*g+u*a,c=c*g+p*a,h=h*g+x*a,f=f*g+v*a}else{l=l*g+u*a,c=c*g+p*a,h=h*g+x*a,f=f*g+v*a;let w=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=w,c*=w,h*=w,f*=w}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[o],u=r[o+1],p=r[o+2],x=r[o+3];return e[t]=a*x+h*f+l*p-c*u,e[t+1]=l*x+h*u+c*f-a*p,e[t+2]=c*x+h*p+a*u-l*f,e[t+3]=h*x-a*f-l*u-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),f=a(r/2),u=l(n/2),p=l(s/2),x=l(r/2);switch(o){case"XYZ":this._x=u*h*f+c*p*x,this._y=c*p*f-u*h*x,this._z=c*h*x+u*p*f,this._w=c*h*f-u*p*x;break;case"YXZ":this._x=u*h*f+c*p*x,this._y=c*p*f-u*h*x,this._z=c*h*x-u*p*f,this._w=c*h*f+u*p*x;break;case"ZXY":this._x=u*h*f-c*p*x,this._y=c*p*f+u*h*x,this._z=c*h*x+u*p*f,this._w=c*h*f-u*p*x;break;case"ZYX":this._x=u*h*f-c*p*x,this._y=c*p*f+u*h*x,this._z=c*h*x-u*p*f,this._w=c*h*f+u*p*x;break;case"YZX":this._x=u*h*f+c*p*x,this._y=c*p*f+u*h*x,this._z=c*h*x-u*p*f,this._w=c*h*f-u*p*x;break;case"XZY":this._x=u*h*f-c*p*x,this._y=c*p*f-u*h*x,this._z=c*h*x+u*p*f,this._w=c*h*f+u*p*x;break;default:et("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],f=t[10],u=n+a+f;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(n>a&&n>f){let p=2*Math.sqrt(1+n-a-f);this._w=(h-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>f){let p=2*Math.sqrt(1+a-n-f);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+f-n-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(bt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Gh=class Gh{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(mf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(mf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),f=2*(r*n-o*t);return this.x=t+l*c+o*f-a*h,this.y=n+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=bt(this.x,e.x,t.x),this.y=bt(this.y,e.y,t.y),this.z=bt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=bt(this.x,e,t),this.y=bt(this.y,e,t),this.z=bt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(bt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Fc.copy(this).projectOnVector(e),this.sub(Fc)}reflect(e){return this.sub(Fc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(bt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Gh.prototype.isVector3=!0;var Y=Gh,Fc=new Y,mf=new wi,Vh=class Vh{constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],p=n[5],x=n[8],v=s[0],m=s[3],g=s[6],w=s[1],S=s[4],b=s[7],M=s[2],_=s[5],d=s[8];return r[0]=o*v+a*w+l*M,r[3]=o*m+a*S+l*_,r[6]=o*g+a*b+l*d,r[1]=c*v+h*w+f*M,r[4]=c*m+h*S+f*_,r[7]=c*g+h*b+f*d,r[2]=u*v+p*w+x*M,r[5]=u*m+p*S+x*_,r[8]=u*g+p*b+x*d,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],f=h*o-a*c,u=a*l-h*r,p=c*r-o*l,x=t*f+n*u+s*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/x;return e[0]=f*v,e[1]=(s*c-h*n)*v,e[2]=(a*n-s*o)*v,e[3]=u*v,e[4]=(h*t-s*l)*v,e[5]=(s*r-a*t)*v,e[6]=p*v,e[7]=(n*l-c*t)*v,e[8]=(o*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return uo("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(zc.makeScale(e,t)),this}rotate(e){return uo("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(zc.makeRotation(-e)),this}translate(e,t){return uo("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(zc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Vh.prototype.isMatrix3=!0;var it=Vh,zc=new it,gf=new it().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),xf=new it().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Sm(){let i={enabled:!0,workingColorSpace:po,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Dt&&(s.r=qi(s.r),s.g=qi(s.g),s.b=qi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Dt&&(s.r=Cr(s.r),s.g=Cr(s.g),s.b=Cr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ts?mo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[po]:{primaries:e,whitePoint:n,transfer:mo,toXYZ:gf,fromXYZ:xf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:jt},outputColorSpaceConfig:{drawingBufferColorSpace:jt}},[jt]:{primaries:e,whitePoint:n,transfer:Dt,toXYZ:gf,fromXYZ:xf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:jt}}}),i}var vt=Sm();function qi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Cr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var dr,ja=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{dr===void 0&&(dr=Ir("canvas")),dr.width=e.width,dr.height=e.height;let s=dr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=dr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ir("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=qi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(qi(t[n]/255)*255):t[n]=qi(t[n]);return{data:t,width:e.width,height:e.height}}else return et("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},wm=0,Dr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:wm++}),this.uuid=ko(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Oc(s[o].image)):r.push(Oc(s[o]))}else r=Oc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Oc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ja.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(et("Texture: Unable to serialize Texture."),{})}var Tm=0,kc=new Y,Pn=class i extends Si{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=bi,s=bi,r=bn,o=Qi,a=yi,l=Xn,c=i.DEFAULT_ANISOTROPY,h=ts){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Tm++}),this.uuid=ko(),this.name="",this.source=new Dr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ht(0,0),this.repeat=new ht(1,1),this.center=new ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new it,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(kc).x}get height(){return this.source.getSize(kc).y}get depth(){return this.source.getSize(kc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){et(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){et(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Sh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case vs:e.x=e.x-Math.floor(e.x);break;case bi:e.x=e.x<0?0:1;break;case Ms:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case vs:e.y=e.y-Math.floor(e.y);break;case bi:e.y=e.y<0?0:1;break;case Ms:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Pn.DEFAULT_IMAGE=null;Pn.DEFAULT_MAPPING=Sh;Pn.DEFAULT_ANISOTROPY=1;var Hh=class Hh{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],f=l[8],u=l[1],p=l[5],x=l[9],v=l[2],m=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-v)<.01&&Math.abs(x-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+v)<.1&&Math.abs(x+m)<.1&&Math.abs(c+p+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(c+1)/2,b=(p+1)/2,M=(g+1)/2,_=(h+u)/4,d=(f+v)/4,y=(x+m)/4;return S>b&&S>M?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=_/n,r=d/n):b>M?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=_/s,r=y/s):M<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),n=d/r,s=y/r),this.set(n,s,r,t),this}let w=Math.sqrt((m-x)*(m-x)+(f-v)*(f-v)+(u-h)*(u-h));return Math.abs(w)<.001&&(w=1),this.x=(m-x)/w,this.y=(f-v)/w,this.z=(u-h)/w,this.w=Math.acos((c+p+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=bt(this.x,e.x,t.x),this.y=bt(this.y,e.y,t.y),this.z=bt(this.z,e.z,t.z),this.w=bt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=bt(this.x,e,t),this.y=bt(this.y,e,t),this.z=bt(this.z,e,t),this.w=bt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(bt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Hh.prototype.isVector4=!0;var Wt=Hh,$a=class extends Si{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:bn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Wt(0,0,e,t),this.scissorTest=!1,this.viewport=new Wt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Pn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:bn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Dr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},kn=class extends $a{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},go=class extends Pn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=_n,this.minFilter=_n,this.wrapR=bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Qa=class extends Pn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=_n,this.minFilter=_n,this.wrapR=bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var gl=class gl{constructor(e,t,n,s,r,o,a,l,c,h,f,u,p,x,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,f,u,p,x,v,m)}set(e,t,n,s,r,o,a,l,c,h,f,u,p,x,v,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=f,g[14]=u,g[3]=p,g[7]=x,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new gl().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/pr.setFromMatrixColumn(e,0).length(),r=1/pr.setFromMatrixColumn(e,1).length(),o=1/pr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let u=o*h,p=o*f,x=a*h,v=a*f;t[0]=l*h,t[4]=-l*f,t[8]=c,t[1]=p+x*c,t[5]=u-v*c,t[9]=-a*l,t[2]=v-u*c,t[6]=x+p*c,t[10]=o*l}else if(e.order==="YXZ"){let u=l*h,p=l*f,x=c*h,v=c*f;t[0]=u+v*a,t[4]=x*a-p,t[8]=o*c,t[1]=o*f,t[5]=o*h,t[9]=-a,t[2]=p*a-x,t[6]=v+u*a,t[10]=o*l}else if(e.order==="ZXY"){let u=l*h,p=l*f,x=c*h,v=c*f;t[0]=u-v*a,t[4]=-o*f,t[8]=x+p*a,t[1]=p+x*a,t[5]=o*h,t[9]=v-u*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let u=o*h,p=o*f,x=a*h,v=a*f;t[0]=l*h,t[4]=x*c-p,t[8]=u*c+v,t[1]=l*f,t[5]=v*c+u,t[9]=p*c-x,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let u=o*l,p=o*c,x=a*l,v=a*c;t[0]=l*h,t[4]=v-u*f,t[8]=x*f+p,t[1]=f,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=p*f+x,t[10]=u-v*f}else if(e.order==="XZY"){let u=o*l,p=o*c,x=a*l,v=a*c;t[0]=l*h,t[4]=-f,t[8]=c*h,t[1]=u*f+v,t[5]=o*h,t[9]=p*f-x,t[2]=x*f-p,t[6]=a*h,t[10]=v*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Am,e,Em)}lookAt(e,t,n){let s=this.elements;return Zn.subVectors(e,t),Zn.lengthSq()===0&&(Zn.z=1),Zn.normalize(),ps.crossVectors(n,Zn),ps.lengthSq()===0&&(Math.abs(n.z)===1?Zn.x+=1e-4:Zn.z+=1e-4,Zn.normalize(),ps.crossVectors(n,Zn)),ps.normalize(),ga.crossVectors(Zn,ps),s[0]=ps.x,s[4]=ga.x,s[8]=Zn.x,s[1]=ps.y,s[5]=ga.y,s[9]=Zn.y,s[2]=ps.z,s[6]=ga.z,s[10]=Zn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],p=n[13],x=n[2],v=n[6],m=n[10],g=n[14],w=n[3],S=n[7],b=n[11],M=n[15],_=s[0],d=s[4],y=s[8],A=s[12],E=s[1],P=s[5],I=s[9],U=s[13],R=s[2],B=s[6],z=s[10],N=s[14],W=s[3],F=s[7],K=s[11],$=s[15];return r[0]=o*_+a*E+l*R+c*W,r[4]=o*d+a*P+l*B+c*F,r[8]=o*y+a*I+l*z+c*K,r[12]=o*A+a*U+l*N+c*$,r[1]=h*_+f*E+u*R+p*W,r[5]=h*d+f*P+u*B+p*F,r[9]=h*y+f*I+u*z+p*K,r[13]=h*A+f*U+u*N+p*$,r[2]=x*_+v*E+m*R+g*W,r[6]=x*d+v*P+m*B+g*F,r[10]=x*y+v*I+m*z+g*K,r[14]=x*A+v*U+m*N+g*$,r[3]=w*_+S*E+b*R+M*W,r[7]=w*d+S*P+b*B+M*F,r[11]=w*y+S*I+b*z+M*K,r[15]=w*A+S*U+b*N+M*$,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],f=e[6],u=e[10],p=e[14],x=e[3],v=e[7],m=e[11],g=e[15],w=l*p-c*u,S=a*p-c*f,b=a*u-l*f,M=o*p-c*h,_=o*u-l*h,d=o*f-a*h;return t*(v*w-m*S+g*b)-n*(x*w-m*M+g*_)+s*(x*S-v*M+g*d)-r*(x*b-v*_+m*d)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],f=e[9],u=e[10],p=e[11],x=e[12],v=e[13],m=e[14],g=e[15],w=t*a-n*o,S=t*l-s*o,b=t*c-r*o,M=n*l-s*a,_=n*c-r*a,d=s*c-r*l,y=h*v-f*x,A=h*m-u*x,E=h*g-p*x,P=f*m-u*v,I=f*g-p*v,U=u*g-p*m,R=w*U-S*I+b*P+M*E-_*A+d*y;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/R;return e[0]=(a*U-l*I+c*P)*B,e[1]=(s*I-n*U-r*P)*B,e[2]=(v*d-m*_+g*M)*B,e[3]=(u*_-f*d-p*M)*B,e[4]=(l*E-o*U-c*A)*B,e[5]=(t*U-s*E+r*A)*B,e[6]=(m*b-x*d-g*S)*B,e[7]=(h*d-u*b+p*S)*B,e[8]=(o*I-a*E+c*y)*B,e[9]=(n*E-t*I-r*y)*B,e[10]=(x*_-v*b+g*w)*B,e[11]=(f*b-h*_-p*w)*B,e[12]=(a*A-o*P-l*y)*B,e[13]=(t*P-n*A+s*y)*B,e[14]=(v*S-x*M-m*w)*B,e[15]=(h*M-f*S+u*w)*B,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,f=a+a,u=r*c,p=r*h,x=r*f,v=o*h,m=o*f,g=a*f,w=l*c,S=l*h,b=l*f,M=n.x,_=n.y,d=n.z;return s[0]=(1-(v+g))*M,s[1]=(p+b)*M,s[2]=(x-S)*M,s[3]=0,s[4]=(p-b)*_,s[5]=(1-(u+g))*_,s[6]=(m+w)*_,s[7]=0,s[8]=(x+S)*d,s[9]=(m-w)*d,s[10]=(1-(u+v))*d,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=pr.set(s[0],s[1],s[2]).length(),a=pr.set(s[4],s[5],s[6]).length(),l=pr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),fi.copy(this);let c=1/o,h=1/a,f=1/l;return fi.elements[0]*=c,fi.elements[1]*=c,fi.elements[2]*=c,fi.elements[4]*=h,fi.elements[5]*=h,fi.elements[6]*=h,fi.elements[8]*=f,fi.elements[9]*=f,fi.elements[10]*=f,t.setFromRotationMatrix(fi),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=ii,l=!1){let c=this.elements,h=2*r/(t-e),f=2*r/(n-s),u=(t+e)/(t-e),p=(n+s)/(n-s),x,v;if(l)x=r/(o-r),v=o*r/(o-r);else if(a===ii)x=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===Pr)x=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=ii,l=!1){let c=this.elements,h=2/(t-e),f=2/(n-s),u=-(t+e)/(t-e),p=-(n+s)/(n-s),x,v;if(l)x=1/(o-r),v=o/(o-r);else if(a===ii)x=-2/(o-r),v=-(o+r)/(o-r);else if(a===Pr)x=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=x,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};gl.prototype.isMatrix4=!0;var zt=gl,pr=new Y,fi=new zt,Am=new Y(0,0,0),Em=new Y(1,1,1),ps=new Y,ga=new Y,Zn=new Y,yf=new zt,_f=new wi,Zi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(bt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-bt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(bt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-bt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(bt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-bt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:et("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return yf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(yf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return _f.setFromEuler(this),this.setFromQuaternion(_f,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Zi.DEFAULT_ORDER="XYZ";var xo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Cm=0,vf=new Y,mr=new wi,Bi=new zt,xa=new Y,ro=new Y,Rm=new Y,Pm=new wi,Mf=new Y(1,0,0),bf=new Y(0,1,0),Sf=new Y(0,0,1),wf={type:"added"},Im={type:"removed"},gr={type:"childadded",child:null},Bc={type:"childremoved",child:null},sn=class i extends Si{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Cm++}),this.uuid=ko(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new Y,t=new Zi,n=new wi,s=new Y(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new zt},normalMatrix:{value:new it}}),this.matrix=new zt,this.matrixWorld=new zt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new xo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return mr.setFromAxisAngle(e,t),this.quaternion.multiply(mr),this}rotateOnWorldAxis(e,t){return mr.setFromAxisAngle(e,t),this.quaternion.premultiply(mr),this}rotateX(e){return this.rotateOnAxis(Mf,e)}rotateY(e){return this.rotateOnAxis(bf,e)}rotateZ(e){return this.rotateOnAxis(Sf,e)}translateOnAxis(e,t){return vf.copy(e).applyQuaternion(this.quaternion),this.position.add(vf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Mf,e)}translateY(e){return this.translateOnAxis(bf,e)}translateZ(e){return this.translateOnAxis(Sf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Bi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?xa.copy(e):xa.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ro.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Bi.lookAt(ro,xa,this.up):Bi.lookAt(xa,ro,this.up),this.quaternion.setFromRotationMatrix(Bi),s&&(Bi.extractRotation(s.matrixWorld),mr.setFromRotationMatrix(Bi),this.quaternion.premultiply(mr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(nt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(wf),gr.child=e,this.dispatchEvent(gr),gr.child=null):nt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Im),Bc.child=e,this.dispatchEvent(Bc),Bc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Bi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Bi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Bi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(wf),gr.child=e,this.dispatchEvent(gr),gr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ro,e,Rm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ro,Pm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),f=o(e.shapes),u=o(e.skeletons),p=o(e.animations),x=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),x.length>0&&(n.nodes=x)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};sn.DEFAULT_UP=new Y(0,1,0);sn.DEFAULT_MATRIX_AUTO_UPDATE=!0;sn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Xi=class extends sn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Lm={type:"move"},Nr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Xi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Xi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Y),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Xi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Y,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,n),g=this._getHandJoint(c,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),p=.02,x=.005;c.inputState.pinching&&u>p+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=p-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Lm)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Xi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Ad={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ms={h:0,s:0,l:0},ya={h:0,s:0,l:0};function Gc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var tt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=jt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,vt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=vt.workingColorSpace){return this.r=e,this.g=t,this.b=n,vt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=vt.workingColorSpace){if(e=vm(e,1),t=bt(t,0,1),n=bt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Gc(o,r,e+1/3),this.g=Gc(o,r,e),this.b=Gc(o,r,e-1/3)}return vt.colorSpaceToWorking(this,s),this}setStyle(e,t=jt){function n(r){r!==void 0&&parseFloat(r)<1&&et("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:et("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);et("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=jt){let n=Ad[e.toLowerCase()];return n!==void 0?this.setHex(n,t):et("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=qi(e.r),this.g=qi(e.g),this.b=qi(e.b),this}copyLinearToSRGB(e){return this.r=Cr(e.r),this.g=Cr(e.g),this.b=Cr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=jt){return vt.workingToColorSpace(Rn.copy(this),e),Math.round(bt(Rn.r*255,0,255))*65536+Math.round(bt(Rn.g*255,0,255))*256+Math.round(bt(Rn.b*255,0,255))}getHexString(e=jt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=vt.workingColorSpace){vt.workingToColorSpace(Rn.copy(this),t);let n=Rn.r,s=Rn.g,r=Rn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=vt.workingColorSpace){return vt.workingToColorSpace(Rn.copy(this),t),e.r=Rn.r,e.g=Rn.g,e.b=Rn.b,e}getStyle(e=jt){vt.workingToColorSpace(Rn.copy(this),e);let t=Rn.r,n=Rn.g,s=Rn.b;return e!==jt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ms),this.setHSL(ms.h+e,ms.s+t,ms.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ms),e.getHSL(ya);let n=Uc(ms.h,ya.h,t),s=Uc(ms.s,ya.s,t),r=Uc(ms.l,ya.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Rn=new tt;tt.NAMES=Ad;var yo=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new tt(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Ur=class extends sn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Zi,this.environmentIntensity=1,this.environmentRotation=new Zi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},di=new Y,Gi=new Y,Vc=new Y,Vi=new Y,xr=new Y,yr=new Y,Tf=new Y,Hc=new Y,Wc=new Y,Xc=new Y,qc=new Wt,Yc=new Wt,Zc=new Wt,_s=class i{constructor(e=new Y,t=new Y,n=new Y){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),di.subVectors(e,t),s.cross(di);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){di.subVectors(s,t),Gi.subVectors(n,t),Vc.subVectors(e,t);let o=di.dot(di),a=di.dot(Gi),l=di.dot(Vc),c=Gi.dot(Gi),h=Gi.dot(Vc),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,p=(c*l-a*h)*u,x=(o*h-a*l)*u;return r.set(1-p-x,x,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Vi)===null?!1:Vi.x>=0&&Vi.y>=0&&Vi.x+Vi.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,Vi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Vi.x),l.addScaledVector(o,Vi.y),l.addScaledVector(a,Vi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return qc.setScalar(0),Yc.setScalar(0),Zc.setScalar(0),qc.fromBufferAttribute(e,t),Yc.fromBufferAttribute(e,n),Zc.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(qc,r.x),o.addScaledVector(Yc,r.y),o.addScaledVector(Zc,r.z),o}static isFrontFacing(e,t,n,s){return di.subVectors(n,t),Gi.subVectors(e,t),di.cross(Gi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return di.subVectors(this.c,this.b),Gi.subVectors(this.a,this.b),di.cross(Gi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;xr.subVectors(s,n),yr.subVectors(r,n),Hc.subVectors(e,n);let l=xr.dot(Hc),c=yr.dot(Hc);if(l<=0&&c<=0)return t.copy(n);Wc.subVectors(e,s);let h=xr.dot(Wc),f=yr.dot(Wc);if(h>=0&&f<=h)return t.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(n).addScaledVector(xr,o);Xc.subVectors(e,r);let p=xr.dot(Xc),x=yr.dot(Xc);if(x>=0&&p<=x)return t.copy(r);let v=p*c-l*x;if(v<=0&&c>=0&&x<=0)return a=c/(c-x),t.copy(n).addScaledVector(yr,a);let m=h*x-p*f;if(m<=0&&f-h>=0&&p-x>=0)return Tf.subVectors(r,s),a=(f-h)/(f-h+(p-x)),t.copy(s).addScaledVector(Tf,a);let g=1/(m+v+u);return o=v*g,a=u*g,t.copy(n).addScaledVector(xr,o).addScaledVector(yr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ti=class{constructor(e=new Y(1/0,1/0,1/0),t=new Y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(pi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(pi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=pi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,pi):pi.fromBufferAttribute(r,o),pi.applyMatrix4(e.matrixWorld),this.expandByPoint(pi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),_a.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),_a.copy(n.boundingBox)),_a.applyMatrix4(e.matrixWorld),this.union(_a)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,pi),pi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(oo),va.subVectors(this.max,oo),_r.subVectors(e.a,oo),vr.subVectors(e.b,oo),Mr.subVectors(e.c,oo),gs.subVectors(vr,_r),xs.subVectors(Mr,vr),Os.subVectors(_r,Mr);let t=[0,-gs.z,gs.y,0,-xs.z,xs.y,0,-Os.z,Os.y,gs.z,0,-gs.x,xs.z,0,-xs.x,Os.z,0,-Os.x,-gs.y,gs.x,0,-xs.y,xs.x,0,-Os.y,Os.x,0];return!Jc(t,_r,vr,Mr,va)||(t=[1,0,0,0,1,0,0,0,1],!Jc(t,_r,vr,Mr,va))?!1:(Ma.crossVectors(gs,xs),t=[Ma.x,Ma.y,Ma.z],Jc(t,_r,vr,Mr,va))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,pi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(pi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Hi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Hi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Hi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Hi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Hi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Hi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Hi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Hi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Hi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Hi=[new Y,new Y,new Y,new Y,new Y,new Y,new Y,new Y],pi=new Y,_a=new Ti,_r=new Y,vr=new Y,Mr=new Y,gs=new Y,xs=new Y,Os=new Y,oo=new Y,va=new Y,Ma=new Y,ks=new Y;function Jc(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ks.fromArray(i,r);let a=s.x*Math.abs(ks.x)+s.y*Math.abs(ks.y)+s.z*Math.abs(ks.z),l=e.dot(ks),c=t.dot(ks),h=n.dot(ks);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var nn=new Y,ba=new ht,Dm=0,$t=class extends Si{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Dm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=vd,this.updateRanges=[],this.gpuType=ri,this.version=0,this._normalizationScale=e!==void 0?Uh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ba.fromBufferAttribute(this,t),ba.applyMatrix3(e),this.setXY(t,ba.x,ba.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.applyMatrix3(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.applyMatrix4(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.applyNormalMatrix(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.transformDirection(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Mm(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):bm(e,this.array)}};var _o=class extends $t{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var vo=class extends $t{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var lt=class extends $t{constructor(e,t,n){super(new Float32Array(e),t,n)}},Nm=new Ti,ao=new Y,Kc=new Y,Ji=class{constructor(e=new Y,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Nm.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ao.subVectors(e,this.center);let t=ao.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(ao,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Kc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ao.copy(e.center).add(Kc)),this.expandByPoint(ao.copy(e.center).sub(Kc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Um=0,ni=new zt,jc=new sn,br=new Y,Jn=new Ti,lo=new Ti,xn=new Y,Ot=class i extends Si{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Um++}),this.uuid=ko(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ym(e)?vo:_o)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new it().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ni.makeRotationFromQuaternion(e),this.applyMatrix4(ni),this}rotateX(e){return ni.makeRotationX(e),this.applyMatrix4(ni),this}rotateY(e){return ni.makeRotationY(e),this.applyMatrix4(ni),this}rotateZ(e){return ni.makeRotationZ(e),this.applyMatrix4(ni),this}translate(e,t,n){return ni.makeTranslation(e,t,n),this.applyMatrix4(ni),this}scale(e,t,n){return ni.makeScale(e,t,n),this.applyMatrix4(ni),this}lookAt(e){return jc.lookAt(e),jc.updateMatrix(),this.applyMatrix4(jc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(br).negate(),this.translate(br.x,br.y,br.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new lt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&et("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ti);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){nt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Y(-1/0,-1/0,-1/0),new Y(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Jn.setFromBufferAttribute(r),this.morphTargetsRelative?(xn.addVectors(this.boundingBox.min,Jn.min),this.boundingBox.expandByPoint(xn),xn.addVectors(this.boundingBox.max,Jn.max),this.boundingBox.expandByPoint(xn)):(this.boundingBox.expandByPoint(Jn.min),this.boundingBox.expandByPoint(Jn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&nt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ji);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){nt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Y,1/0);return}if(e){let n=this.boundingSphere.center;if(Jn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];lo.setFromBufferAttribute(a),this.morphTargetsRelative?(xn.addVectors(Jn.min,lo.min),Jn.expandByPoint(xn),xn.addVectors(Jn.max,lo.max),Jn.expandByPoint(xn)):(Jn.expandByPoint(lo.min),Jn.expandByPoint(lo.max))}Jn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)xn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(xn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)xn.fromBufferAttribute(a,c),l&&(br.fromBufferAttribute(e,c),xn.add(br)),s=Math.max(s,n.distanceToSquared(xn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&nt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){nt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new $t(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let A=0;A<n.count;A++)a[A]=new Y,l[A]=new Y;let h=new Y,f=new Y,u=new Y,p=new ht,x=new ht,v=new ht,m=new Y,g=new Y;function w(A,E,P){c[A]=c[E]=c[P]=1,h.fromBufferAttribute(n,A),f.fromBufferAttribute(n,E),u.fromBufferAttribute(n,P),p.fromBufferAttribute(r,A),x.fromBufferAttribute(r,E),v.fromBufferAttribute(r,P),f.sub(h),u.sub(h),x.sub(p),v.sub(p);let I=1/(x.x*v.y-v.x*x.y);isFinite(I)&&(m.copy(f).multiplyScalar(v.y).addScaledVector(u,-x.y).multiplyScalar(I),g.copy(u).multiplyScalar(x.x).addScaledVector(f,-v.x).multiplyScalar(I),a[A].add(m),a[E].add(m),a[P].add(m),l[A].add(g),l[E].add(g),l[P].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let A=0,E=S.length;A<E;++A){let P=S[A],I=P.start,U=P.count;for(let R=I,B=I+U;R<B;R+=3)w(e.getX(R+0),e.getX(R+1),e.getX(R+2))}let b=new Y,M=new Y,_=new Y,d=new Y;function y(A){_.fromBufferAttribute(s,A),d.copy(_);let E=a[A];b.copy(E),b.sub(_.multiplyScalar(_.dot(E))).normalize(),M.crossVectors(d,E);let I=M.dot(l[A])<0?-1:1;o.setXYZW(A,b.x,b.y,b.z,I)}for(let A=0,E=n.count;A<E;++A)c[A]&&y(A);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new $t(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);let s=new Y,r=new Y,o=new Y,a=new Y,l=new Y,c=new Y,h=new Y,f=new Y;if(e)for(let u=0,p=e.count;u<p;u+=3){let x=e.getX(u+0),v=e.getX(u+1),m=e.getX(u+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,m),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,x),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,p=t.count;u<p;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)xn.fromBufferAttribute(e,t),xn.normalize(),e.setXYZ(t,xn.x,xn.y,xn.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,f=a.normalized,u=new c.constructor(l.length*h),p=0,x=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?p=l[v]*a.data.stride+a.offset:p=l[v]*h;for(let g=0;g<h;g++)u[x++]=c[p++]}return new $t(u,h,f)}if(this.index===null)return et("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let u=c[h],p=e(u,n);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let p=c[f];h.push(p.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,p=f.length;u<p;u++)h.push(f[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var $c=new Y,Fm=new Y,zm=new it,mi=class{constructor(e=new Y(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=$c.subVectors(n,t).cross(Fm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta($c),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||zm.getNormalMatrix(e),s=this.coplanarPoint($c).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Om=0,Ki=class extends Si{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Om++}),this.uuid=ko(),this.name="",this.type="Material",this.blending=qr,this.side=Cs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ph,this.blendDst=mh,this.blendEquation=Js,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new tt(0,0,0),this.blendAlpha=0,this.depthFunc=Rr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=pd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ba,this.stencilZFail=Ba,this.stencilZPass=Ba,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){et(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){et(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new tt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new mi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ht().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ht().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Wi=new Y,Qc=new Y,Sa=new Y,wa=new Y,Mo=class{constructor(e=new Y,t=new Y(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Wi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Wi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Wi.copy(this.origin).addScaledVector(this.direction,t),Wi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Qc.copy(e).add(t).multiplyScalar(.5),Sa.copy(t).sub(e).normalize(),wa.copy(this.origin).sub(Qc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Sa),a=wa.dot(this.direction),l=-wa.dot(Sa),c=wa.lengthSq(),h=Math.abs(1-o*o),f,u,p,x;if(h>0)if(f=o*l-a,u=o*a-l,x=r*h,f>=0)if(u>=-x)if(u<=x){let v=1/h;f*=v,u*=v,p=f*(f+o*u+2*a)+u*(o*f+u+2*l)+c}else u=r,f=Math.max(0,-(o*u+a)),p=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(o*u+a)),p=-f*f+u*(u+2*l)+c;else u<=-x?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-l),r),p=-f*f+u*(u+2*l)+c):u<=x?(f=0,u=Math.min(Math.max(-r,-l),r),p=u*(u+2*l)+c):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-l),r),p=-f*f+u*(u+2*l)+c);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),p=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Qc).addScaledVector(Sa,u),p}intersectSphere(e,t){if(e.radius<0)return null;Wi.subVectors(e.center,this.origin);let n=Wi.dot(this.direction),s=Wi.dot(Wi)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,o=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,o=(e.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(e.min.z-u.z)*f,l=(e.max.z-u.z)*f):(a=(e.max.z-u.z)*f,l=(e.min.z-u.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Wi)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,f=e.x-o.x,u=e.y-o.y,p=e.z-o.z,x=t.x-o.x,v=t.y-o.y,m=t.z-o.z,g=n.x-o.x,w=n.y-o.y,S=n.z-o.z,b=Math.abs(l),M=Math.abs(c),_=Math.abs(h),d,y,A,E,P,I,U,R,B,z,N,W;if(b>=M&&b>=_?(A=l,I=f,B=x,W=g,l>=0?(d=c,y=h,E=u,P=p,U=v,R=m,z=w,N=S):(d=h,y=c,E=p,P=u,U=m,R=v,z=S,N=w)):M>=_?(A=c,I=u,B=v,W=w,c>=0?(d=h,y=l,E=p,P=f,U=m,R=x,z=S,N=g):(d=l,y=h,E=f,P=p,U=x,R=m,z=g,N=S)):(A=h,I=p,B=m,W=S,h>=0?(d=l,y=c,E=f,P=u,U=x,R=v,z=g,N=w):(d=c,y=l,E=u,P=f,U=v,R=x,z=w,N=g)),A===0)return null;let F=d/A,K=y/A,$=1/A,me=E-F*I,Le=P-K*I,D=U-F*B,ce=R-K*B,De=z-F*W,ke=N-K*W,Se=De*ce-ke*D,Ke=me*ke-Le*De,Ft=D*Le-ce*me;if(s){if(Se<0||Ke<0||Ft<0)return null}else if((Se<0||Ke<0||Ft<0)&&(Se>0||Ke>0||Ft>0))return null;let Xe=Se+Ke+Ft;if(Xe===0)return null;let Mt=$*(Se*I+Ke*B+Ft*W);return(Xe>0?Mt<0:Mt>0)?null:this.at(Mt/Xe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Jt=class extends Ki{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zi,this.combine=xl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Af=new zt,Bs=new Mo,Ta=new Ji,Ef=new Y,Aa=new Y,Ea=new Y,Ca=new Y,eh=new Y,Ra=new Y,Cf=new Y,Pa=new Y,Rt=class extends sn{constructor(e=new Ot,t=new Jt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Ra.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],f=r[l];h!==0&&(eh.fromBufferAttribute(f,e),o?Ra.addScaledVector(eh,h):Ra.addScaledVector(eh.sub(t),h))}t.add(Ra)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ta.copy(n.boundingSphere),Ta.applyMatrix4(r),Bs.copy(e.ray).recast(e.near),!(Ta.containsPoint(Bs.origin)===!1&&(Bs.intersectSphere(Ta,Ef)===null||Bs.origin.distanceToSquared(Ef)>(e.far-e.near)**2))&&(Af.copy(r).invert(),Bs.copy(e.ray).applyMatrix4(Af),!(n.boundingBox!==null&&Bs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Bs)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,v=u.length;x<v;x++){let m=u[x],g=o[m.materialIndex],w=Math.max(m.start,p.start),S=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let b=w,M=S;b<M;b+=3){let _=a.getX(b),d=a.getX(b+1),y=a.getX(b+2);s=Ia(this,g,e,n,c,h,f,_,d,y),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let x=Math.max(0,p.start),v=Math.min(a.count,p.start+p.count);for(let m=x,g=v;m<g;m+=3){let w=a.getX(m),S=a.getX(m+1),b=a.getX(m+2);s=Ia(this,o,e,n,c,h,f,w,S,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let x=0,v=u.length;x<v;x++){let m=u[x],g=o[m.materialIndex],w=Math.max(m.start,p.start),S=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let b=w,M=S;b<M;b+=3){let _=b,d=b+1,y=b+2;s=Ia(this,g,e,n,c,h,f,_,d,y),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let x=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let m=x,g=v;m<g;m+=3){let w=m,S=m+1,b=m+2;s=Ia(this,o,e,n,c,h,f,w,S,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function km(i,e,t,n,s,r,o,a){let l;if(e.side===Sn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===Cs,a),l===null)return null;Pa.copy(a),Pa.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Pa);return c<t.near||c>t.far?null:{distance:c,point:Pa.clone(),object:i}}function Ia(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,Aa),i.getVertexPosition(l,Ea),i.getVertexPosition(c,Ca);let h=km(i,e,t,n,Aa,Ea,Ca,Cf);if(h){let f=new Y;_s.getBarycoord(Cf,Aa,Ea,Ca,f),s&&(h.uv=_s.getInterpolatedAttribute(s,a,l,c,f,new ht)),r&&(h.uv1=_s.getInterpolatedAttribute(r,a,l,c,f,new ht)),o&&(h.normal=_s.getInterpolatedAttribute(o,a,l,c,f,new Y),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new Y,materialIndex:0};_s.getNormal(Aa,Ea,Ca,u.normal),h.face=u,h.barycoord=f}return h}var Vs=class extends Pn{constructor(e=null,t=1,n=1,s,r,o,a,l,c=_n,h=_n,f,u){super(null,o,a,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Fr=class extends $t{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Sr=new zt,Rf=new zt,La=[],Pf=new Ti,Bm=new zt,co=new Rt,ho=new Ji,Hs=class extends Rt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Fr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Bm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ti),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Sr),Pf.copy(e.boundingBox).applyMatrix4(Sr),this.boundingBox.union(Pf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ji),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Sr),ho.copy(e.boundingSphere).applyMatrix4(Sr),this.boundingSphere.union(ho)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(co.geometry=this.geometry,co.material=this.material,co.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ho.copy(this.boundingSphere),ho.applyMatrix4(n),e.ray.intersectsSphere(ho)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Sr),Rf.multiplyMatrices(n,Sr),co.matrixWorld=Rf,co.raycast(e,La);for(let o=0,a=La.length;o<a;o++){let l=La[o];l.instanceId=r,l.object=this,t.push(l)}La.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Fr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Vs(new Float32Array(s*this.count),s,this.count,Jr,ri));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Gs=new Ji,Gm=new ht(.5,.5),Da=new Y,bs=class{constructor(e=new mi,t=new mi,n=new mi,s=new mi,r=new mi,o=new mi){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ii,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],p=r[7],x=r[8],v=r[9],m=r[10],g=r[11],w=r[12],S=r[13],b=r[14],M=r[15];if(s[0].setComponents(c-o,p-h,g-x,M-w).normalize(),s[1].setComponents(c+o,p+h,g+x,M+w).normalize(),s[2].setComponents(c+a,p+f,g+v,M+S).normalize(),s[3].setComponents(c-a,p-f,g-v,M-S).normalize(),n)s[4].setComponents(l,u,m,b).normalize(),s[5].setComponents(c-l,p-u,g-m,M-b).normalize();else if(s[4].setComponents(c-l,p-u,g-m,M-b).normalize(),t===ii)s[5].setComponents(c+l,p+u,g+m,M+b).normalize();else if(t===Pr)s[5].setComponents(l,u,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Gs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Gs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Gs)}intersectsSprite(e){Gs.center.set(0,0,0);let t=Gm.distanceTo(e.center);return Gs.radius=.7071067811865476+t,Gs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Gs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Da.x=s.normal.x>0?e.max.x:e.min.x,Da.y=s.normal.y>0?e.max.y:e.min.y,Da.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Da)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},If=new zt,el=class i{constructor(){this.coordinateSystem=ii,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];If.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new bs),n[s].setFromProjectionMatrix(If,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new bs),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Ss=class extends Ki{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new tt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Lf=new zt,oh=new Mo,Na=new Ji,Ua=new Y,Ai=class extends sn{constructor(e=new Ot,t=new Ss){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Na.copy(n.boundingSphere),Na.applyMatrix4(s),Na.radius+=r,e.ray.intersectsSphere(Na)===!1)return;Lf.copy(s).invert(),oh.copy(e.ray).applyMatrix4(Lf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,f=n.attributes.position;if(c!==null){let u=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let x=u,v=p;x<v;x++){let m=c.getX(x);Ua.fromBufferAttribute(f,m),Df(Ua,m,l,s,e,t,this)}}else{let u=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let x=u,v=p;x<v;x++)Ua.fromBufferAttribute(f,x),Df(Ua,x,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Df(i,e,t,n,s,r,o){let a=oh.distanceSqToPoint(i);if(a<t){let l=new Y;oh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var bo=class extends Pn{constructor(e=[],t=Ks,n,s,r,o,a,l,c,h){super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ws=class extends Pn{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ji=class extends Pn{constructor(e,t,n=gi,s,r,o,a=_n,l=_n,c,h=Yi,f=1){if(h!==Yi&&h!==es)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:f};super(u,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Dr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},So=class extends ji{constructor(e,t=gi,n=Ks,s,r,o=_n,a=_n,l,c=Yi){let h={width:e,height:e,depth:1},f=[h,h,h,h,h,h];super(e,e,t,n,s,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},wo=class extends Pn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},si=class i extends Ot{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],u=0,p=0;x("z","y","x",-1,-1,n,t,e,o,r,0),x("z","y","x",1,-1,n,t,-e,o,r,1),x("x","z","y",1,1,e,n,t,s,o,2),x("x","z","y",1,-1,e,n,-t,s,o,3),x("x","y","z",1,-1,e,t,n,s,r,4),x("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new lt(c,3)),this.setAttribute("normal",new lt(h,3)),this.setAttribute("uv",new lt(f,2));function x(v,m,g,w,S,b,M,_,d,y,A){let E=b/d,P=M/y,I=b/2,U=M/2,R=_/2,B=d+1,z=y+1,N=0,W=0,F=new Y;for(let K=0;K<z;K++){let $=K*P-U;for(let me=0;me<B;me++){let Le=me*E-I;F[v]=Le*w,F[m]=$*S,F[g]=R,c.push(F.x,F.y,F.z),F[v]=0,F[m]=0,F[g]=_>0?1:-1,h.push(F.x,F.y,F.z),f.push(me/d),f.push(1-K/y),N+=1}}for(let K=0;K<y;K++)for(let $=0;$<d;$++){let me=u+$+B*K,Le=u+$+B*(K+1),D=u+($+1)+B*(K+1),ce=u+($+1)+B*K;l.push(me,Le,ce),l.push(Le,D,ce),W+=6}a.addGroup(p,W,A),p+=W,u+=N}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var zr=class i extends Ot{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new Y,h=new ht;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=t;f++,u+=3){let p=n+f/t*s;c.x=e*Math.cos(p),c.y=e*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/e+1)/2,h.y=(o[u+1]/e+1)/2,l.push(h.x,h.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new lt(o,3)),this.setAttribute("normal",new lt(a,3)),this.setAttribute("uv",new lt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Ws=class i extends Ot{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],p=[],x=0,v=[],m=n/2,g=0;w(),o===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new lt(f,3)),this.setAttribute("normal",new lt(u,3)),this.setAttribute("uv",new lt(p,2));function w(){let b=new Y,M=new Y,_=0,d=(t-e)/n;for(let y=0;y<=r;y++){let A=[],E=y/r,P=E*(t-e)+e;for(let I=0;I<=s;I++){let U=I/s,R=U*l+a,B=Math.sin(R),z=Math.cos(R);M.x=P*B,M.y=-E*n+m,M.z=P*z,f.push(M.x,M.y,M.z),b.set(B,d,z).normalize(),u.push(b.x,b.y,b.z),p.push(U,1-E),A.push(x++)}v.push(A)}for(let y=0;y<s;y++)for(let A=0;A<r;A++){let E=v[A][y],P=v[A+1][y],I=v[A+1][y+1],U=v[A][y+1];(e>0||A!==0)&&(h.push(E,P,U),_+=3),(t>0||A!==r-1)&&(h.push(P,I,U),_+=3)}c.addGroup(g,_,0),g+=_}function S(b){let M=x,_=new ht,d=new Y,y=0,A=b===!0?e:t,E=b===!0?1:-1;for(let I=1;I<=s;I++)f.push(0,m*E,0),u.push(0,E,0),p.push(.5,.5),x++;let P=x;for(let I=0;I<=s;I++){let R=I/s*l+a,B=Math.cos(R),z=Math.sin(R);d.x=A*z,d.y=m*E,d.z=A*B,f.push(d.x,d.y,d.z),u.push(0,E,0),_.x=B*.5+.5,_.y=z*.5*E+.5,p.push(_.x,_.y),x++}for(let I=0;I<s;I++){let U=M+I,R=P+I;b===!0?h.push(R,R+1,U):h.push(R+1,R,U),y+=3}c.addGroup(g,y,b===!0?1:2),g+=y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},To=class i extends Ws{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},tl=class i extends Ot{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new lt(r,3)),this.setAttribute("normal",new lt(r.slice(),3)),this.setAttribute("uv",new lt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(w){let S=new Y,b=new Y,M=new Y;for(let _=0;_<t.length;_+=3)p(t[_+0],S),p(t[_+1],b),p(t[_+2],M),l(S,b,M,w)}function l(w,S,b,M){let _=M+1,d=[];for(let y=0;y<=_;y++){d[y]=[];let A=w.clone().lerp(b,y/_),E=S.clone().lerp(b,y/_),P=_-y;for(let I=0;I<=P;I++)I===0&&y===_?d[y][I]=A:d[y][I]=A.clone().lerp(E,I/P)}for(let y=0;y<_;y++)for(let A=0;A<2*(_-y)-1;A++){let E=Math.floor(A/2);A%2===0?(u(d[y][E+1]),u(d[y+1][E]),u(d[y][E])):(u(d[y][E+1]),u(d[y+1][E+1]),u(d[y+1][E]))}}function c(w){let S=new Y;for(let b=0;b<r.length;b+=3)S.x=r[b+0],S.y=r[b+1],S.z=r[b+2],S.normalize().multiplyScalar(w),r[b+0]=S.x,r[b+1]=S.y,r[b+2]=S.z}function h(){let w=new Y;for(let S=0;S<r.length;S+=3){w.x=r[S+0],w.y=r[S+1],w.z=r[S+2];let b=m(w)/2/Math.PI+.5,M=g(w)/Math.PI+.5;o.push(b,1-M)}x(),f()}function f(){for(let w=0;w<o.length;w+=6){let S=o[w+0],b=o[w+2],M=o[w+4],_=Math.max(S,b,M),d=Math.min(S,b,M);_>.9&&d<.1&&(S<.2&&(o[w+0]+=1),b<.2&&(o[w+2]+=1),M<.2&&(o[w+4]+=1))}}function u(w){r.push(w.x,w.y,w.z)}function p(w,S){let b=w*3;S.x=e[b+0],S.y=e[b+1],S.z=e[b+2]}function x(){let w=new Y,S=new Y,b=new Y,M=new Y,_=new ht,d=new ht,y=new ht;for(let A=0,E=0;A<r.length;A+=9,E+=6){w.set(r[A+0],r[A+1],r[A+2]),S.set(r[A+3],r[A+4],r[A+5]),b.set(r[A+6],r[A+7],r[A+8]),_.set(o[E+0],o[E+1]),d.set(o[E+2],o[E+3]),y.set(o[E+4],o[E+5]),M.copy(w).add(S).add(b).divideScalar(3);let P=m(M);v(_,E+0,w,P),v(d,E+2,S,P),v(y,E+4,b,P)}}function v(w,S,b,M){M<0&&w.x===1&&(o[S]=w.x-1),b.x===0&&b.z===0&&(o[S]=M/2/Math.PI+.5)}function m(w){return Math.atan2(w.z,-w.x)}function g(w){return Math.atan2(-w.y,Math.sqrt(w.x*w.x+w.z*w.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var Or=class i extends tl{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Bn=class i extends Ot{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,f=e/a,u=t/l,p=[],x=[],v=[],m=[];for(let g=0;g<h;g++){let w=g*u-o;for(let S=0;S<c;S++){let b=S*f-r;x.push(b,-w,0),v.push(0,0,1),m.push(S/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let w=0;w<a;w++){let S=w+c*g,b=w+c*(g+1),M=w+1+c*(g+1),_=w+1+c*g;p.push(S,b,_),p.push(b,M,_)}this.setIndex(p),this.setAttribute("position",new lt(x,3)),this.setAttribute("normal",new lt(v,3)),this.setAttribute("uv",new lt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Xs=class i extends Ot{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],f=e,u=(t-e)/s,p=new Y,x=new ht;for(let v=0;v<=s;v++){for(let m=0;m<=n;m++){let g=r+m/n*o;p.x=f*Math.cos(g),p.y=f*Math.sin(g),l.push(p.x,p.y,p.z),c.push(0,0,1),x.x=(p.x/t+1)/2,x.y=(p.y/t+1)/2,h.push(x.x,x.y)}f+=u}for(let v=0;v<s;v++){let m=v*(n+1);for(let g=0;g<n;g++){let w=g+m,S=w,b=w+n+1,M=w+n+2,_=w+1;a.push(S,b,_),a.push(b,M,_)}}this.setIndex(a),this.setAttribute("position",new lt(l,3)),this.setAttribute("normal",new lt(c,3)),this.setAttribute("uv",new lt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var kr=class i extends Ot{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new Y,u=new Y,p=[],x=[],v=[],m=[];for(let g=0;g<=n;g++){let w=[],S=g/n,b=o+S*a,M=e*Math.cos(b),_=Math.sqrt(e*e-M*M),d=0;g===0&&o===0?d=.5/t:g===n&&l===Math.PI&&(d=-.5/t);for(let y=0;y<=t;y++){let A=y/t,E=s+A*r;f.x=-_*Math.cos(E),f.y=M,f.z=_*Math.sin(E),x.push(f.x,f.y,f.z),u.copy(f).normalize(),v.push(u.x,u.y,u.z),m.push(A+d,1-S),w.push(c++)}h.push(w)}for(let g=0;g<n;g++)for(let w=0;w<t;w++){let S=h[g][w+1],b=h[g][w],M=h[g+1][w],_=h[g+1][w+1];(g!==0||o>0)&&p.push(S,b,_),(g!==n-1||l<Math.PI)&&p.push(b,M,_)}this.setIndex(p),this.setAttribute("position",new lt(x,3)),this.setAttribute("normal",new lt(v,3)),this.setAttribute("uv",new lt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Br=class i extends Ot{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],f=[],u=new Y,p=new Y,x=new Y;for(let v=0;v<=n;v++){let m=o+v/n*a;for(let g=0;g<=s;g++){let w=g/s*r;p.x=(e+t*Math.cos(m))*Math.cos(w),p.y=(e+t*Math.cos(m))*Math.sin(w),p.z=t*Math.sin(m),c.push(p.x,p.y,p.z),u.x=e*Math.cos(w),u.y=e*Math.sin(w),x.subVectors(p,u).normalize(),h.push(x.x,x.y,x.z),f.push(g/s),f.push(v/n)}}for(let v=1;v<=n;v++)for(let m=1;m<=s;m++){let g=(s+1)*v+m-1,w=(s+1)*(v-1)+m-1,S=(s+1)*(v-1)+m,b=(s+1)*v+m;l.push(g,w,b),l.push(w,S,b)}this.setIndex(l),this.setAttribute("position",new lt(c,3)),this.setAttribute("normal",new lt(h,3)),this.setAttribute("uv",new lt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function $s(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Nf(s))s.isRenderTargetTexture?(et("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Nf(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function In(i){let e={};for(let t=0;t<i.length;t++){let n=$s(i[t]);for(let s in n)e[s]=n[s]}return e}function Nf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Vm(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Fh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:vt.workingColorSpace}var Ed={clone:$s,merge:In},Hm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Wm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,hn=class extends Ki{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Hm,this.fragmentShader=Wm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=$s(e.uniforms),this.uniformsGroups=Vm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new tt().setHex(s.value);break;case"v2":this.uniforms[n].value=new ht().fromArray(s.value);break;case"v3":this.uniforms[n].value=new Y().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Wt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new it().fromArray(s.value);break;case"m4":this.uniforms[n].value=new zt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},nl=class extends hn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Kn=class extends Ki{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new tt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ic,this.normalScale=new ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zi,this.combine=xl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},il=class extends Ki{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=fd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},sl=class extends Ki{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function wr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Fa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ts=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},rl=class extends Ts{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ih,endingEnd:ih}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case sh:r=e,a=2*t-n;break;case rh:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case sh:o=e,l=2*n-t;break;case rh:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,p=this._weightNext,x=(n-t)/(s-t),v=x*x,m=v*x,g=-u*m+2*u*v-u*x,w=(1+u)*m+(-1.5-2*u)*v+(-.5+u)*x+1,S=(-1-p)*m+(1.5+p)*v+.5*x,b=p*m-p*v;for(let M=0;M!==a;++M)r[M]=g*o[h+M]+w*o[c+M]+S*o[l+M]+b*o[f+M];return r}},ol=class extends Ts{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),f=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*f+o[l+u]*h;return r}},al=class extends Ts{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ll=class extends Ts{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,f=this.outTangents;if(!h||!f){let x=(n-t)/(s-t),v=1-x;for(let m=0;m!==a;++m)r[m]=o[c+m]*v+o[l+m]*x;return r}let u=a*2,p=e-1;for(let x=0;x!==a;++x){let v=o[c+x],m=o[l+x],g=p*u+x*2,w=f[g],S=f[g+1],b=e*u+x*2,M=h[b],_=h[b+1],d=qm(n,t,w,M,s);r[x]=Cd(d,v,S,_,m)}return r}};function Cd(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Xm(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function qm(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=Cd(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=Xm(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var jn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=wr(t,this.TimeBufferType),this.values=wr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:wr(e.times,Array),values:wr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Fa(e.settings)&&(n.settings={inTangents:wr(e.settings.inTangents,Array),outTangents:wr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new al(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ol(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new rl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ll(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case fo:t=this.InterpolantFactoryMethodDiscrete;break;case Ja:t=this.InterpolantFactoryMethodLinear;break;case ka:t=this.InterpolantFactoryMethodSmooth;break;case nh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return et("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return fo;case this.InterpolantFactoryMethodLinear:return Ja;case this.InterpolantFactoryMethodSmooth:return ka;case this.InterpolantFactoryMethodBezier:return nh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Fa(this.settings)&&(Uf(this.settings.inTangents,e),Uf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Fa(this.settings)&&(Ff(this.settings.inTangents,e),Ff(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(nt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(nt("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){nt("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){nt("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&_m(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){nt("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ka,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let f=a*n,u=f-n,p=f+n;for(let x=0;x!==n;++x){let v=t[f+x];if(v!==t[u+x]||v!==t[p+x]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let f=a*n,u=o*n;for(let p=0;p!==n;++p)t[u+p]=t[f+p]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Fa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Uf(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Ff(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}jn.prototype.ValueTypeName="";jn.prototype.TimeBufferType=Float32Array;jn.prototype.ValueBufferType=Float32Array;jn.prototype.DefaultInterpolation=Ja;var As=class extends jn{constructor(e,t,n){super(e,t,n)}};As.prototype.ValueTypeName="bool";As.prototype.ValueBufferType=Array;As.prototype.DefaultInterpolation=fo;As.prototype.InterpolantFactoryMethodLinear=void 0;As.prototype.InterpolantFactoryMethodSmooth=void 0;var cl=class extends jn{constructor(e,t,n,s){super(e,t,n,s)}};cl.prototype.ValueTypeName="color";var hl=class extends jn{constructor(e,t,n,s){super(e,t,n,s)}};hl.prototype.ValueTypeName="number";var ul=class extends Ts{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)wi.slerpFlat(r,0,o,c-a,o,c,l);return r}},Ao=class extends jn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new ul(this.times,this.values,this.getValueSize(),e)}};Ao.prototype.ValueTypeName="quaternion";Ao.prototype.InterpolantFactoryMethodSmooth=void 0;var Es=class extends jn{constructor(e,t,n){super(e,t,n)}};Es.prototype.ValueTypeName="string";Es.prototype.ValueBufferType=Array;Es.prototype.DefaultInterpolation=fo;Es.prototype.InterpolantFactoryMethodLinear=void 0;Es.prototype.InterpolantFactoryMethodSmooth=void 0;var fl=class extends jn{constructor(e,t,n,s){super(e,t,n,s)}};fl.prototype.ValueTypeName="vector";var Ga={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(zf(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!zf(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function zf(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var dl=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let p=c[f],x=c[f+1];if(p.global&&(p.lastIndex=0),p.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Rd=new dl,Gr=class{constructor(e){this.manager=e!==void 0?e:Rd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Gr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Tr=new WeakMap,pl=class extends Gr{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Ga.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let f=Tr.get(o);f===void 0&&(f=[],Tr.set(o,f)),f.push({onLoad:t,onError:s})}return o}let a=Ir("img");function l(){h(),t&&t(this);let f=Tr.get(this)||[];for(let u=0;u<f.length;u++){let p=f[u];p.onLoad&&p.onLoad(this)}Tr.delete(this),r.manager.itemEnd(e)}function c(f){h(),s&&s(f),Ga.remove(`image:${e}`);let u=Tr.get(this)||[];for(let p=0;p<u.length;p++){let x=u[p];x.onError&&x.onError(f)}Tr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Ga.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var Eo=class extends Gr{constructor(e){super(e)}load(e,t,n,s){let r=new Pn,o=new pl(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Vr=class extends sn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new tt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Hr=class extends Vr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(sn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new tt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},th=new zt,Of=new Y,kf=new Y,Co=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ht(512,512),this.mapType=Xn,this.map=null,this.mapPass=null,this.matrix=new zt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new bs,this._frameExtents=new ht(1,1),this._viewportCount=1,this._viewports=[new Wt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Of.setFromMatrixPosition(e.matrixWorld),t.position.copy(Of),kf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(kf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){th.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(th,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Pr||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(th)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},za=new Y,Oa=new wi,Mi=new Y,Ro=class extends sn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new zt,this.projectionMatrix=new zt,this.projectionMatrixInverse=new zt,this.coordinateSystem=ii,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(za,Oa,Mi),Mi.x===1&&Mi.y===1&&Mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(za,Oa,Mi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(za,Oa,Mi),Mi.x===1&&Mi.y===1&&Mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(za,Oa,Mi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ys=new Y,Bf=new ht,Gf=new ht,yn=class extends Ro{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ka*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Nc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ka*2*Math.atan(Math.tan(Nc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ys.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ys.x,ys.y).multiplyScalar(-e/ys.z),ys.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ys.x,ys.y).multiplyScalar(-e/ys.z)}getViewSize(e,t){return this.getViewBounds(e,Bf,Gf),t.subVectors(Gf,Bf)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Nc*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var ah=class extends Co{constructor(){super(new yn(90,1,.5,500)),this.isPointLightShadow=!0}},Po=class extends Vr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new ah}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Io=class extends Ro{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},lh=class extends Co{constructor(){super(new Io(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},qs=class extends Vr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(sn.DEFAULT_UP),this.updateMatrix(),this.target=new sn,this.shadow=new lh}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Ar=-90,Er=1,Wr=class extends sn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new yn(Ar,Er,e,t);s.layers=this.layers,this.add(s);let r=new yn(Ar,Er,e,t);r.layers=this.layers,this.add(r);let o=new yn(Ar,Er,e,t);o.layers=this.layers,this.add(o);let a=new yn(Ar,Er,e,t);a.layers=this.layers,this.add(a);let l=new yn(Ar,Er,e,t);l.layers=this.layers,this.add(l);let c=new yn(Ar,Er,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===ii)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Pr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(f,u,p),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},ml=class extends yn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var zh="\\[\\]\\.:\\/",Ym=new RegExp("["+zh+"]","g"),Oh="[^"+zh+"]",Zm="[^"+zh.replace("\\.","")+"]",Jm=/((?:WC+[\/:])*)/.source.replace("WC",Oh),Km=/(WCOD+)?/.source.replace("WCOD",Zm),jm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Oh),$m=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Oh),Qm=new RegExp("^"+Jm+Km+jm+$m+"$"),e0=["material","materials","bones","map"],ch=class{constructor(e,t,n){let s=n||Ht.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ht=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Ym,"")}static parseTrackName(e){let t=Qm.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);e0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){et("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){nt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){nt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){nt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){nt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){nt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){nt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){nt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;nt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){nt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){nt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ht.Composite=ch;Ht.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ht.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ht.prototype.GetterByBindingType=[Ht.prototype._getValue_direct,Ht.prototype._getValue_array,Ht.prototype._getValue_arrayElement,Ht.prototype._getValue_toArray];Ht.prototype.SetterByBindingTypeAndVersioning=[[Ht.prototype._setValue_direct,Ht.prototype._setValue_direct_setNeedsUpdate,Ht.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ht.prototype._setValue_array,Ht.prototype._setValue_array_setNeedsUpdate,Ht.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ht.prototype._setValue_arrayElement,Ht.prototype._setValue_arrayElement_setNeedsUpdate,Ht.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ht.prototype._setValue_fromArray,Ht.prototype._setValue_fromArray_setNeedsUpdate,Ht.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var vv=new Float32Array(1);var Wh=class Wh{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};Wh.prototype.isMatrix2=!0;var hh=Wh;function kh(i,e,t,n){let s=t0(n);switch(t){case Ch:return i*e;case Jr:return i*e/s.components*s.byteLength;case wl:return i*e/s.components*s.byteLength;case Rs:return i*e*2/s.components*s.byteLength;case Tl:return i*e*2/s.components*s.byteLength;case Rh:return i*e*3/s.components*s.byteLength;case yi:return i*e*4/s.components*s.byteLength;case Al:return i*e*4/s.components*s.byteLength;case Do:case No:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Uo:case Fo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Cl:case Pl:return Math.max(i,16)*Math.max(e,8)/4;case El:case Rl:return Math.max(i,8)*Math.max(e,8)/2;case Il:case Ll:case Nl:case Ul:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Dl:case zo:case Fl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case zl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ol:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case kl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Bl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Gl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Vl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Hl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Wl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Xl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ql:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Yl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Zl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Jl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Kl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case jl:case $l:case Ql:return Math.ceil(i/4)*Math.ceil(e/4)*16;case ec:case tc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Oo:case nc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function t0(i){switch(i){case Xn:case wh:return{byteLength:1,components:1};case Zr:case Th:case xi:return{byteLength:2,components:1};case bl:case Sl:return{byteLength:2,components:4};case gi:case Ml:case ri:return{byteLength:4,components:1};case Ah:case Eh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?et("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function jd(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function c0(i){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,f=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),a.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,l,c){let h=l.array,f=l.updateRanges;if(i.bindBuffer(c,a),f.length===0)i.bufferSubData(c,0,h);else{f.sort((p,x)=>p.start-x.start);let u=0;for(let p=1;p<f.length;p++){let x=f[u],v=f[p];v.start<=x.start+x.count+1?x.count=Math.max(x.count,v.start+v.count-x.start):(++u,f[u]=v)}f.length=u+1;for(let p=0,x=f.length;p<x;p++){let v=f[p];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var h0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,u0=`#ifdef USE_ALPHAHASH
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
#endif`,f0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,d0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,p0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,m0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,g0=`#ifdef USE_AOMAP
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
#endif`,x0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,y0=`#ifdef USE_BATCHING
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
#endif`,_0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,v0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,M0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,b0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,S0=`#ifdef USE_IRIDESCENCE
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
#endif`,w0=`#ifdef USE_BUMPMAP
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
#endif`,T0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,A0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,E0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,C0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,R0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,P0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,I0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,L0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,D0=`#define PI 3.141592653589793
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
} // validated`,N0=`vec3 transformedNormal = objectNormal;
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
#endif`,U0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,F0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,z0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,O0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,k0="gl_FragColor = linearToOutputTexel( gl_FragColor );",B0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,G0=`#ifdef USE_ENVMAP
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
#endif`,V0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,H0=`#ifdef USE_ENVMAP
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
#endif`,W0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,X0=`#ifdef USE_ENVMAP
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
#endif`,q0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Y0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Z0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,J0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,K0=`#ifdef USE_GRADIENTMAP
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
}`,j0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Q0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,eg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,tg=`#ifdef USE_ENVMAP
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
#endif`,ng=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ig=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,sg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,rg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,og=`PhysicalMaterial material;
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
#endif`,ag=`uniform sampler2D dfgLUT;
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
}`,lg=`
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
#endif`,cg=`#if defined( RE_IndirectDiffuse )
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
#endif`,hg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ug=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,fg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,dg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,gg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,xg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,yg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,_g=`#if defined( USE_POINTS_UV )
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
#endif`,vg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Mg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,bg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Sg=`#if defined( USE_MORPHCOLORS )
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
#endif`,wg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tg=`#ifdef USE_MORPHTARGETS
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
#endif`,Ag=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Eg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Cg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Rg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Pg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ig=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Lg=`#ifdef USE_NORMALMAP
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
#endif`,Dg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ng=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ug=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Fg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,zg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Og=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,kg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Bg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Gg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Vg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Hg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Wg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Xg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Yg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Zg=`float getShadowMask() {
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
}`,Jg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Kg=`#ifdef USE_SKINNING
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
#endif`,jg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,$g=`#ifdef USE_SKINNING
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
#endif`,Qg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ex=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,nx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ix=`#ifdef USE_TRANSMISSION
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
#endif`,sx=`#ifdef USE_TRANSMISSION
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
#endif`,rx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ox=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ax=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,cx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,hx=`uniform sampler2D t2D;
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
}`,ux=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fx=`uniform float backgroundBlurriness;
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
}`,dx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,px=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mx=`#include <common>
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
}`,gx=`#if DEPTH_PACKING == 3200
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
}`,xx=`#define DISTANCE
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
}`,yx=`#define DISTANCE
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
}`,_x=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,vx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mx=`uniform float scale;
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
}`,bx=`uniform vec3 diffuse;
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
}`,Sx=`#include <common>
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
}`,wx=`uniform vec3 diffuse;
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
}`,Tx=`#define LAMBERT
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
}`,Ax=`#define LAMBERT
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
}`,Ex=`#define MATCAP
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
}`,Cx=`#define MATCAP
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
}`,Rx=`#define NORMAL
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
}`,Px=`#define NORMAL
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
}`,Ix=`#define PHONG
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
}`,Lx=`#define PHONG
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
}`,Dx=`#define STANDARD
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
}`,Nx=`#define STANDARD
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
}`,Ux=`#define TOON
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
}`,Fx=`#define TOON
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
}`,zx=`uniform float size;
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
}`,Ox=`uniform vec3 diffuse;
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
}`,kx=`#include <common>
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
}`,Bx=`uniform vec3 color;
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
}`,Gx=`uniform float rotation;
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
}`,Vx=`uniform vec3 diffuse;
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
}`,dt={alphahash_fragment:h0,alphahash_pars_fragment:u0,alphamap_fragment:f0,alphamap_pars_fragment:d0,alphatest_fragment:p0,alphatest_pars_fragment:m0,aomap_fragment:g0,aomap_pars_fragment:x0,batching_pars_vertex:y0,batching_vertex:_0,begin_vertex:v0,beginnormal_vertex:M0,bsdfs:b0,iridescence_fragment:S0,bumpmap_pars_fragment:w0,clipping_planes_fragment:T0,clipping_planes_pars_fragment:A0,clipping_planes_pars_vertex:E0,clipping_planes_vertex:C0,color_fragment:R0,color_pars_fragment:P0,color_pars_vertex:I0,color_vertex:L0,common:D0,defaultnormal_vertex:N0,displacementmap_pars_vertex:U0,displacementmap_vertex:F0,emissivemap_fragment:z0,emissivemap_pars_fragment:O0,colorspace_fragment:k0,colorspace_pars_fragment:B0,envmap_fragment:G0,envmap_common_pars_fragment:V0,envmap_pars_fragment:H0,envmap_pars_vertex:W0,envmap_physical_pars_fragment:tg,envmap_vertex:X0,fog_vertex:q0,fog_pars_vertex:Y0,fog_fragment:Z0,fog_pars_fragment:J0,gradientmap_pars_fragment:K0,lightmap_pars_fragment:j0,lights_lambert_fragment:$0,lights_lambert_pars_fragment:Q0,lights_pars_begin:eg,lights_toon_fragment:ng,lights_toon_pars_fragment:ig,lights_phong_fragment:sg,lights_phong_pars_fragment:rg,lights_physical_fragment:og,lights_physical_pars_fragment:ag,lights_fragment_begin:lg,lights_fragment_maps:cg,lights_fragment_end:hg,lightprobes_pars_fragment:ug,logdepthbuf_fragment:fg,logdepthbuf_pars_fragment:dg,logdepthbuf_pars_vertex:pg,logdepthbuf_vertex:mg,map_fragment:gg,map_pars_fragment:xg,map_particle_fragment:yg,map_particle_pars_fragment:_g,metalnessmap_fragment:vg,metalnessmap_pars_fragment:Mg,morphinstance_vertex:bg,morphcolor_vertex:Sg,morphnormal_vertex:wg,morphtarget_pars_vertex:Tg,morphtarget_vertex:Ag,normal_fragment_begin:Eg,normal_fragment_maps:Cg,normal_pars_fragment:Rg,normal_pars_vertex:Pg,normal_vertex:Ig,normalmap_pars_fragment:Lg,clearcoat_normal_fragment_begin:Dg,clearcoat_normal_fragment_maps:Ng,clearcoat_pars_fragment:Ug,iridescence_pars_fragment:Fg,opaque_fragment:zg,packing:Og,premultiplied_alpha_fragment:kg,project_vertex:Bg,dithering_fragment:Gg,dithering_pars_fragment:Vg,roughnessmap_fragment:Hg,roughnessmap_pars_fragment:Wg,shadowmap_pars_fragment:Xg,shadowmap_pars_vertex:qg,shadowmap_vertex:Yg,shadowmask_pars_fragment:Zg,skinbase_vertex:Jg,skinning_pars_vertex:Kg,skinning_vertex:jg,skinnormal_vertex:$g,specularmap_fragment:Qg,specularmap_pars_fragment:ex,tonemapping_fragment:tx,tonemapping_pars_fragment:nx,transmission_fragment:ix,transmission_pars_fragment:sx,uv_pars_fragment:rx,uv_pars_vertex:ox,uv_vertex:ax,worldpos_vertex:lx,background_vert:cx,background_frag:hx,backgroundCube_vert:ux,backgroundCube_frag:fx,cube_vert:dx,cube_frag:px,depth_vert:mx,depth_frag:gx,distance_vert:xx,distance_frag:yx,equirect_vert:_x,equirect_frag:vx,linedashed_vert:Mx,linedashed_frag:bx,meshbasic_vert:Sx,meshbasic_frag:wx,meshlambert_vert:Tx,meshlambert_frag:Ax,meshmatcap_vert:Ex,meshmatcap_frag:Cx,meshnormal_vert:Rx,meshnormal_frag:Px,meshphong_vert:Ix,meshphong_frag:Lx,meshphysical_vert:Dx,meshphysical_frag:Nx,meshtoon_vert:Ux,meshtoon_frag:Fx,points_vert:zx,points_frag:Ox,shadow_vert:kx,shadow_frag:Bx,sprite_vert:Gx,sprite_frag:Vx},Pe={common:{diffuse:{value:new tt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new it}},envmap:{envMap:{value:null},envMapRotation:{value:new it},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new it}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new it}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new it},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new it},normalScale:{value:new ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new it},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new it}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new it}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new it}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new tt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new tt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0},uvTransform:{value:new it}},sprite:{diffuse:{value:new tt(16777215)},opacity:{value:1},center:{value:new ht(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}}},Ri={basic:{uniforms:In([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.fog]),vertexShader:dt.meshbasic_vert,fragmentShader:dt.meshbasic_frag},lambert:{uniforms:In([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new tt(0)},envMapIntensity:{value:1}}]),vertexShader:dt.meshlambert_vert,fragmentShader:dt.meshlambert_frag},phong:{uniforms:In([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new tt(0)},specular:{value:new tt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:dt.meshphong_vert,fragmentShader:dt.meshphong_frag},standard:{uniforms:In([Pe.common,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.roughnessmap,Pe.metalnessmap,Pe.fog,Pe.lights,{emissive:{value:new tt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag},toon:{uniforms:In([Pe.common,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.gradientmap,Pe.fog,Pe.lights,{emissive:{value:new tt(0)}}]),vertexShader:dt.meshtoon_vert,fragmentShader:dt.meshtoon_frag},matcap:{uniforms:In([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,{matcap:{value:null}}]),vertexShader:dt.meshmatcap_vert,fragmentShader:dt.meshmatcap_frag},points:{uniforms:In([Pe.points,Pe.fog]),vertexShader:dt.points_vert,fragmentShader:dt.points_frag},dashed:{uniforms:In([Pe.common,Pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:dt.linedashed_vert,fragmentShader:dt.linedashed_frag},depth:{uniforms:In([Pe.common,Pe.displacementmap]),vertexShader:dt.depth_vert,fragmentShader:dt.depth_frag},normal:{uniforms:In([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,{opacity:{value:1}}]),vertexShader:dt.meshnormal_vert,fragmentShader:dt.meshnormal_frag},sprite:{uniforms:In([Pe.sprite,Pe.fog]),vertexShader:dt.sprite_vert,fragmentShader:dt.sprite_frag},background:{uniforms:{uvTransform:{value:new it},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:dt.background_vert,fragmentShader:dt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new it}},vertexShader:dt.backgroundCube_vert,fragmentShader:dt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:dt.cube_vert,fragmentShader:dt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:dt.equirect_vert,fragmentShader:dt.equirect_frag},distance:{uniforms:In([Pe.common,Pe.displacementmap,{referencePosition:{value:new Y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:dt.distance_vert,fragmentShader:dt.distance_frag},shadow:{uniforms:In([Pe.lights,Pe.fog,{color:{value:new tt(0)},opacity:{value:1}}]),vertexShader:dt.shadow_vert,fragmentShader:dt.shadow_frag}};Ri.physical={uniforms:In([Ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new it},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new it},clearcoatNormalScale:{value:new ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new it},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new it},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new it},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new it},sheen:{value:0},sheenColor:{value:new tt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new it},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new it},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new it},transmissionSamplerSize:{value:new ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new it},attenuationDistance:{value:0},attenuationColor:{value:new tt(0)},specularColor:{value:new tt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new it},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new it},anisotropyVector:{value:new ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new it}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag};var sc={r:0,b:0,g:0},Hx=new zt,$d=new it;$d.set(-1,0,0,0,1,0,0,0,1);function Wx(i,e,t,n,s,r){let o=new tt(0),a=s===!0?0:1,l,c,h=null,f=0,u=null;function p(w){let S=w.isScene===!0?w.background:null;if(S&&S.isTexture){let b=w.backgroundBlurriness>0;S=e.get(S,b)}return S}function x(w){let S=!1,b=p(w);b===null?m(o,a):b&&b.isColor&&(m(b,1),S=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(w,S){let b=p(S);b&&b.isCubeTexture?(c===void 0&&(c=new Rt(new si(1,1,1),new hn({name:"BackgroundCubeMaterial",uniforms:$s(Ri.backgroundCube.uniforms),vertexShader:Ri.backgroundCube.vertexShader,fragmentShader:Ri.backgroundCube.fragmentShader,side:Sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,_,d){this.matrixWorld.copyPosition(d.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=b,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Hx.makeRotationFromEuler(S.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply($d),c.material.toneMapped=vt.getTransfer(b.colorSpace)!==Dt,(h!==b||f!==b.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=b,f=b.version,u=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new Rt(new Bn(2,2),new hn({name:"BackgroundMaterial",uniforms:$s(Ri.background.uniforms),vertexShader:Ri.background.vertexShader,fragmentShader:Ri.background.fragmentShader,side:Cs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=vt.getTransfer(b.colorSpace)!==Dt,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||f!==b.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=b,f=b.version,u=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function m(w,S){w.getRGB(sc,Fh(i)),t.buffers.color.setClear(sc.r,sc.g,sc.b,S,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(w,S=1){o.set(w),a=S,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(w){a=w,m(o,a)},render:x,addToRenderList:v,dispose:g}}function Xx(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(P,I,U,R,B){let z=!1,N=f(P,R,U,I);r!==N&&(r=N,c(r.object)),z=p(P,R,U,B),z&&x(P,R,U,B),B!==null&&e.update(B,i.ELEMENT_ARRAY_BUFFER),(z||o)&&(o=!1,b(P,I,U,R),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function l(){return i.createVertexArray()}function c(P){return i.bindVertexArray(P)}function h(P){return i.deleteVertexArray(P)}function f(P,I,U,R){let B=R.wireframe===!0,z=n[I.id];z===void 0&&(z={},n[I.id]=z);let N=P.isInstancedMesh===!0?P.id:0,W=z[N];W===void 0&&(W={},z[N]=W);let F=W[U.id];F===void 0&&(F={},W[U.id]=F);let K=F[B];return K===void 0&&(K=u(l()),F[B]=K),K}function u(P){let I=[],U=[],R=[];for(let B=0;B<t;B++)I[B]=0,U[B]=0,R[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:U,attributeDivisors:R,object:P,attributes:{},index:null}}function p(P,I,U,R){let B=r.attributes,z=I.attributes,N=0,W=U.getAttributes();for(let F in W)if(W[F].location>=0){let $=B[F],me=z[F];if(me===void 0&&(F==="instanceMatrix"&&P.instanceMatrix&&(me=P.instanceMatrix),F==="instanceColor"&&P.instanceColor&&(me=P.instanceColor)),$===void 0||$.attribute!==me||me&&$.data!==me.data)return!0;N++}return r.attributesNum!==N||r.index!==R}function x(P,I,U,R){let B={},z=I.attributes,N=0,W=U.getAttributes();for(let F in W)if(W[F].location>=0){let $=z[F];$===void 0&&(F==="instanceMatrix"&&P.instanceMatrix&&($=P.instanceMatrix),F==="instanceColor"&&P.instanceColor&&($=P.instanceColor));let me={};me.attribute=$,$&&$.data&&(me.data=$.data),B[F]=me,N++}r.attributes=B,r.attributesNum=N,r.index=R}function v(){let P=r.newAttributes;for(let I=0,U=P.length;I<U;I++)P[I]=0}function m(P){g(P,0)}function g(P,I){let U=r.newAttributes,R=r.enabledAttributes,B=r.attributeDivisors;U[P]=1,R[P]===0&&(i.enableVertexAttribArray(P),R[P]=1),B[P]!==I&&(i.vertexAttribDivisor(P,I),B[P]=I)}function w(){let P=r.newAttributes,I=r.enabledAttributes;for(let U=0,R=I.length;U<R;U++)I[U]!==P[U]&&(i.disableVertexAttribArray(U),I[U]=0)}function S(P,I,U,R,B,z,N){N===!0?i.vertexAttribIPointer(P,I,U,B,z):i.vertexAttribPointer(P,I,U,R,B,z)}function b(P,I,U,R){v();let B=R.attributes,z=U.getAttributes(),N=I.defaultAttributeValues;for(let W in z){let F=z[W];if(F.location>=0){let K=B[W];if(K===void 0&&(W==="instanceMatrix"&&P.instanceMatrix&&(K=P.instanceMatrix),W==="instanceColor"&&P.instanceColor&&(K=P.instanceColor)),K!==void 0){let $=K.normalized,me=K.itemSize,Le=e.get(K);if(Le===void 0)continue;let D=Le.buffer,ce=Le.type,De=Le.bytesPerElement,ke=ce===i.INT||ce===i.UNSIGNED_INT||K.gpuType===Ml;if(K.isInterleavedBufferAttribute){let Se=K.data,Ke=Se.isInterleavedBuffer===!0?Se.stride:Se.itemSize,Ft=K.offset;if(Se.isInstancedInterleavedBuffer||Se.isInstancedBufferAttribute){for(let Xe=0;Xe<F.locationSize;Xe++)g(F.location+Xe,Se.meshPerAttribute);P.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=Se.meshPerAttribute*Se.count)}else for(let Xe=0;Xe<F.locationSize;Xe++)m(F.location+Xe);i.bindBuffer(i.ARRAY_BUFFER,D);for(let Xe=0;Xe<F.locationSize;Xe++)S(F.location+Xe,me/F.locationSize,ce,$,Ke*De,(Ft+me/F.locationSize*Xe)*De,ke)}else{if(K.isInstancedBufferAttribute){for(let Se=0;Se<F.locationSize;Se++)g(F.location+Se,K.meshPerAttribute);P.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let Se=0;Se<F.locationSize;Se++)m(F.location+Se);i.bindBuffer(i.ARRAY_BUFFER,D);for(let Se=0;Se<F.locationSize;Se++)S(F.location+Se,me/F.locationSize,ce,$,me*De,me/F.locationSize*Se*De,ke)}}else if(N!==void 0){let $=N[W];if($!==void 0)switch($.length){case 2:i.vertexAttrib2fv(F.location,$);break;case 3:i.vertexAttrib3fv(F.location,$);break;case 4:i.vertexAttrib4fv(F.location,$);break;default:i.vertexAttrib1fv(F.location,$)}}}}w()}function M(){A();for(let P in n){let I=n[P];for(let U in I){let R=I[U];for(let B in R){let z=R[B];for(let N in z)h(z[N].object),delete z[N];delete R[B]}}delete n[P]}}function _(P){if(n[P.id]===void 0)return;let I=n[P.id];for(let U in I){let R=I[U];for(let B in R){let z=R[B];for(let N in z)h(z[N].object),delete z[N];delete R[B]}}delete n[P.id]}function d(P){for(let I in n){let U=n[I];for(let R in U){let B=U[R];if(B[P.id]===void 0)continue;let z=B[P.id];for(let N in z)h(z[N].object),delete z[N];delete B[P.id]}}}function y(P){for(let I in n){let U=n[I],R=P.isInstancedMesh===!0?P.id:0,B=U[R];if(B!==void 0){for(let z in B){let N=B[z];for(let W in N)h(N[W].object),delete N[W];delete B[z]}delete U[R],Object.keys(U).length===0&&delete n[I]}}}function A(){E(),o=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:E,dispose:M,releaseStatesOfGeometry:_,releaseStatesOfObject:y,releaseStatesOfProgram:d,initAttributes:v,enableAttribute:m,disableUnusedAttributes:w}}function qx(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let p=0;p<h;p++)u+=c[p];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Yx(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let d=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(d){return!(d!==yi&&n.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(d){let y=d===xi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(d!==Xn&&d!==ri&&!y&&n.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(d){if(d==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(et("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&et("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&et("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),M=i.getParameter(i.MAX_SAMPLES),_=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:x,maxTextureSize:v,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:w,maxVaryings:S,maxFragmentUniforms:b,maxSamples:M,samples:_}}function Zx(i){let e=this,t=null,n=0,s=!1,r=!1,o=new mi,a=new it,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let p=f.length!==0||u||n!==0||s;return s=u,n=f.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){t=h(f,u,0)},this.setState=function(f,u,p){let x=f.clippingPlanes,v=f.clipIntersection,m=f.clipShadows,g=i.get(f);if(!s||x===null||x.length===0||r&&!m)r?h(null):c();else{let w=r?0:n,S=w*4,b=g.clippingState||null;l.value=b,b=h(x,u,S,p);for(let M=0;M!==S;++M)b[M]=t[M];g.clippingState=b,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,u,p,x){let v=f!==null?f.length:0,m=null;if(v!==0){if(m=l.value,x!==!0||m===null){let g=p+v*4,w=u.matrixWorldInverse;a.getNormalMatrix(w),(m===null||m.length<g)&&(m=new Float32Array(g));for(let S=0,b=p;S!==v;++S,b+=4)o.copy(f[S]).applyMatrix4(w,a),o.normal.toArray(m,b),m[b+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}var Vo=class extends kn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new bo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new si(5,5,5),r=new hn({name:"CubemapFromEquirect",uniforms:$s(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Sn,blending:Zs});r.uniforms.tEquirect.value=t;let o=new Rt(s,r),a=t.minFilter;return t.minFilter===Qi&&(t.minFilter=bn),new Wr(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Pd=256,Jx=3,Kx=20,Qd=256,ep=16,jx=3,$x=new Y,Qx=new tt,oc=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Wr(1,10,null),this._boxMesh=new Rt(new si(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=$x}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,p=l.autoClearDepth,x=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(Qx));let m=new Wr(n,s,h);return m.position.copy(a),m.update(l,e),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=p,l.autoClearStencil=x,e.background=v,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Dd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ld(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Pd,Td(e))}_fromTexture(e,t){e.mapping===Ks||e.mapping===Yr?this._setSize(e.image.length===0?Pd:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Id(e,!1,!1),n=Math.log2(e)-Jx;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Id(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Ks||e.mapping===Yr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Dd()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ld()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=e1(),this._integrationMaterial=t1());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/ep);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-jx)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(Qd*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=n1());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function Id(i,e,t){return new Vo(i,{minFilter:Qi,generateMipmaps:e,type:xi,colorSpace:po,depthBuffer:t})}function Ho(i,e,t){return new hn({name:i,uniforms:e,vertexShader:dt.cube_vert,fragmentShader:t,side:Sn,blending:Zs,depthTest:!1,depthWrite:!1})}function e1(){return Ho("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Qd}u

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
	`)}function t1(){return Ho("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ep}},`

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
	`)}function n1(){return Ho("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Kx}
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
	`)}function Ld(){return Ho("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Dd(){return Ho("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function i1(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,p=!1){return u==null?null:p?o(u):r(u)}function r(u){if(u&&u.isTexture){let p=u.mapping;if(p===yl||p===_l)if(e.has(u)){let x=e.get(u).texture;return a(x,u.mapping)}else{let x=u.image;if(x&&x.height>0){let v=new Vo(x.height);return v.fromEquirectangularTexture(i,u),e.set(u,v),u.addEventListener("dispose",c),a(v.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let p=u.mapping,x=p===yl||p===_l,v=p===Ks||p===Yr;if(x||v){let m=t.get(u),g=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return n===null&&(n=new oc(i)),m=x?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),m.texture;if(m!==void 0)return m.texture;{let w=u.image;return x&&w&&w.height>0||v&&w&&l(w)?(n===null&&(n=new oc(i)),m=x?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function a(u,p){return p===yl?u.mapping=Ks:p===_l&&(u.mapping=Yr),u}function l(u){let p=0,x=6;for(let v=0;v<x;v++)u[v]!==void 0&&p++;return p===x}function c(u){let p=u.target;p.removeEventListener("dispose",c);let x=e.get(p);x!==void 0&&(e.delete(p),x.dispose())}function h(u){let p=u.target;p.removeEventListener("dispose",h);let x=t.get(p);x!==void 0&&(t.delete(p),x.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function s1(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&uo("WebGLRenderer: "+n+" extension not supported."),s}}}function r1(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(x=>delete s[x]);function a(x){l(x.target)}function l(x){x.index!==null&&e.remove(x.index);for(let m in x.attributes)e.remove(x.attributes[m]);x.removeEventListener("dispose",a),delete s[x.id],o.unregister(x);let v=r.get(x);v&&(e.remove(v),r.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,t.memory.geometries--}function c(x,v){return s[v.id]!==void 0||(v.addEventListener("dispose",a),s[v.id]=new WeakRef(v),o.register(v,v.id,v),t.memory.geometries++),v}function h(x){let v=x.attributes;for(let m in v)e.update(v[m],i.ARRAY_BUFFER)}function f(x){let v=x.index,m=x.attributes.position,g=0;if(m===void 0)return;let w=v!==null?v.array.length:m.array.length/3-1,S=m.count>=65535?vo:_o,b=new S(Math.ceil(w/3)*6,1),M=b.array;if(v!==null){let d=v.array;g=v.version;for(let y=0,A=0;y<w;y+=3){let E=d[y+0],P=d[y+1],I=d[y+2];M[A++]=E,M[A++]=P,M[A++]=P,M[A++]=I,M[A++]=I,M[A++]=E}}else{g=m.version;for(let d=0,y=0;d<w;d+=3){let A=d+0,E=d+1,P=d+2;M[y++]=A,M[y++]=E,M[y++]=E,M[y++]=P,M[y++]=P,M[y++]=A}}b.version=g;let _=r.get(x);_&&e.remove(_),r.set(x,b)}function u(x){let v=r.get(x);if(v){let m=x.index;m!==null&&v.version<m.version&&f(x)}else f(x);return r.get(x)}function p(){for(let x in s){let v=s[x].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:u,dispose:p}}function o1(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,u){i.drawElements(n,u,r,f*o),t.update(u,n,1)}function c(f,u,p){p!==0&&(i.drawElementsInstanced(n,u,r,f*o,p),t.update(u,n,p))}function h(f,u,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,p);let v=0;for(let m=0;m<p;m++)v+=u[m];t.update(v,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function a1(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:nt("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function l1(i,e,t){let n=new WeakMap,s=new Wt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==f){let A=function(){d.dispose(),n.delete(a),a.removeEventListener("dispose",A)};u!==void 0&&u.texture.dispose();let p=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],w=a.morphAttributes.color||[],S=0;p===!0&&(S=1),x===!0&&(S=2),v===!0&&(S=3);let b=a.attributes.position.count*S,M=1;b>e.maxTextureSize&&(M=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let _=new Float32Array(b*M*4*f),d=new go(_,b,M,f);d.type=ri,d.needsUpdate=!0;let y=S*4;for(let E=0;E<f;E++){let P=m[E],I=g[E],U=w[E],R=b*M*4*E;for(let B=0;B<P.count;B++){let z=B*y;p===!0&&(s.fromBufferAttribute(P,B),_[R+z+0]=s.x,_[R+z+1]=s.y,_[R+z+2]=s.z,_[R+z+3]=0),x===!0&&(s.fromBufferAttribute(I,B),_[R+z+4]=s.x,_[R+z+5]=s.y,_[R+z+6]=s.z,_[R+z+7]=0),v===!0&&(s.fromBufferAttribute(U,B),_[R+z+8]=s.x,_[R+z+9]=s.y,_[R+z+10]=s.z,_[R+z+11]=U.itemSize===4?s.w:1)}}u={count:f,texture:d,size:new ht(b,M)},n.set(a,u),a.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let p=0;for(let v=0;v<c.length;v++)p+=c[v];let x=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function c1(i,e,t,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,f=c.geometry,u=e.get(c,f);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return u}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var h1={[gh]:"LINEAR_TONE_MAPPING",[xh]:"REINHARD_TONE_MAPPING",[yh]:"CINEON_TONE_MAPPING",[_h]:"ACES_FILMIC_TONE_MAPPING",[Mh]:"AGX_TONE_MAPPING",[bh]:"NEUTRAL_TONE_MAPPING",[vh]:"CUSTOM_TONE_MAPPING"};function u1(i,e,t,n,s,r){let o=new kn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Ot;h.setAttribute("position",new lt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new lt([0,2,0,0,2,0],2));let f=new nl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Rt(h,f),p=new Io(-1,1,1,-1,0,1),x=null,v=null,m=!1,g,w=null,S=[],b=!1;this.setSize=function(M,_){o.setSize(M,_),a!==null&&a.setSize(M,_),l!==null&&l.setSize(M,_);for(let d=0;d<S.length;d++){let y=S[d];y.setSize&&y.setSize(M,_)}},this.setEffects=function(M){S=M,b=S.length>0&&S[0].isRenderPass===!0;let _=o.width,d=o.height;S.length>0&&a===null&&(a=new kn(_,d,{type:xi,depthBuffer:!1,stencilBuffer:!1}),l=new kn(_,d,{type:xi,depthBuffer:!1,stencilBuffer:!1}));let y=s===!0&&S.some(A=>A.needsDepthTexture===!0);y!==(o.depthTexture!==null)&&(y===!0&&c===null&&(c=new ji(_,d),r===!0&&(c.format=es,c.type=js)),o.dispose(),o.depthTexture=y?c:null,o.resolveDepthBuffer=y,o.storeMultisampledDepthBuffer=y);for(let A=0;A<S.length;A++){let E=S[A];E.setSize&&E.setSize(_,d),y&&E.needsDepthTexture===!0&&E.setDepthTexture&&E.setDepthTexture(c)}},this.begin=function(M,_){if(m||M.toneMapping===Ei&&S.length===0)return!1;if(w=_,_!==null){let d=_.width,y=_.height;(o.width!==d||o.height!==y)&&this.setSize(d,y)}return b===!1&&M.setRenderTarget(o),g=M.toneMapping,M.toneMapping=Ei,!0},this.hasRenderPass=function(){return b},this.end=function(M,_){M.toneMapping=g,m=!0;let d=o,y=a;for(let A=0;A<S.length;A++){let E=S[A];E.enabled!==!1&&(E.render(M,y,d,_),E.needsSwap!==!1&&(d=y,y=y===a?l:a))}if(x!==M.outputColorSpace||v!==M.toneMapping){x=M.outputColorSpace,v=M.toneMapping,f.defines={},vt.getTransfer(x)===Dt&&(f.defines.SRGB_TRANSFER="");let A=h1[v];A&&(f.defines[A]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=d.texture,M.setRenderTarget(w),M.render(u,p),w=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),f.dispose()}}var tp=new Pn,np=new ji(1,1),ip=new So(1),sp=new go,rp=new Qa,op=new bo,Nd=[],Ud=[],Fd=new Float32Array(16),zd=new Float32Array(9),Od=new Float32Array(4);function jr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Nd[s];if(r===void 0&&(r=new Float32Array(s),Nd[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function un(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function fn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function lc(i,e){let t=Ud[e];t===void 0&&(t=new Int32Array(e),Ud[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function f1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function d1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(un(t,e))return;i.uniform2fv(this.addr,e),fn(t,e)}}function p1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(un(t,e))return;i.uniform3fv(this.addr,e),fn(t,e)}}function m1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(un(t,e))return;i.uniform4fv(this.addr,e),fn(t,e)}}function g1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(un(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),fn(t,e)}else{if(un(t,n))return;Od.set(n),i.uniformMatrix2fv(this.addr,!1,Od),fn(t,n)}}function x1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(un(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),fn(t,e)}else{if(un(t,n))return;zd.set(n),i.uniformMatrix3fv(this.addr,!1,zd),fn(t,n)}}function y1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(un(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),fn(t,e)}else{if(un(t,n))return;Fd.set(n),i.uniformMatrix4fv(this.addr,!1,Fd),fn(t,n)}}function _1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function v1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(un(t,e))return;i.uniform2iv(this.addr,e),fn(t,e)}}function M1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(un(t,e))return;i.uniform3iv(this.addr,e),fn(t,e)}}function b1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(un(t,e))return;i.uniform4iv(this.addr,e),fn(t,e)}}function S1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function w1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(un(t,e))return;i.uniform2uiv(this.addr,e),fn(t,e)}}function T1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(un(t,e))return;i.uniform3uiv(this.addr,e),fn(t,e)}}function A1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(un(t,e))return;i.uniform4uiv(this.addr,e),fn(t,e)}}function cc(i){return i.version===0&&(i.compareFunction=Lh,i.needsUpdate=!0),i}function E1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=cc(np):r=tp,t.setTexture2D(e||r,s)}function C1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||rp,s)}function R1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=cc(ip):r=op,t.setTextureCube(e||r,s)}function P1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||sp,s)}function I1(i){switch(i){case 5126:return f1;case 35664:return d1;case 35665:return p1;case 35666:return m1;case 35674:return g1;case 35675:return x1;case 35676:return y1;case 5124:case 35670:return _1;case 35667:case 35671:return v1;case 35668:case 35672:return M1;case 35669:case 35673:return b1;case 5125:return S1;case 36294:return w1;case 36295:return T1;case 36296:return A1;case 35678:case 36198:case 36298:case 36306:case 35682:return E1;case 35679:case 36299:case 36307:return C1;case 35680:case 36300:case 36308:case 36293:return R1;case 36289:case 36303:case 36311:case 36292:return P1}}function L1(i,e){i.uniform1fv(this.addr,e)}function D1(i,e){let t=jr(e,this.size,2);i.uniform2fv(this.addr,t)}function N1(i,e){let t=jr(e,this.size,3);i.uniform3fv(this.addr,t)}function U1(i,e){let t=jr(e,this.size,4);i.uniform4fv(this.addr,t)}function F1(i,e){let t=jr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function z1(i,e){let t=jr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function O1(i,e){let t=jr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function k1(i,e){i.uniform1iv(this.addr,e)}function B1(i,e){i.uniform2iv(this.addr,e)}function G1(i,e){i.uniform3iv(this.addr,e)}function V1(i,e){i.uniform4iv(this.addr,e)}function H1(i,e){i.uniform1uiv(this.addr,e)}function W1(i,e){i.uniform2uiv(this.addr,e)}function X1(i,e){i.uniform3uiv(this.addr,e)}function q1(i,e){i.uniform4uiv(this.addr,e)}function Y1(i,e,t){let n=this.cache,s=e.length,r=lc(t,s);un(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=cc(np):o=tp;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function Z1(i,e,t){let n=this.cache,s=e.length,r=lc(t,s);un(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||rp,r[o])}function J1(i,e,t){let n=this.cache,s=e.length,r=lc(t,s);un(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=cc(ip):o=op;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function K1(i,e,t){let n=this.cache,s=e.length,r=lc(t,s);un(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||sp,r[o])}function j1(i){switch(i){case 5126:return L1;case 35664:return D1;case 35665:return N1;case 35666:return U1;case 35674:return F1;case 35675:return z1;case 35676:return O1;case 5124:case 35670:return k1;case 35667:case 35671:return B1;case 35668:case 35672:return G1;case 35669:case 35673:return V1;case 5125:return H1;case 36294:return W1;case 36295:return X1;case 36296:return q1;case 35678:case 36198:case 36298:case 36306:case 35682:return Y1;case 35679:case 36299:case 36307:return Z1;case 35680:case 36300:case 36308:case 36293:return J1;case 36289:case 36303:case 36311:case 36292:return K1}}var Yh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=I1(t.type)}},Zh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=j1(t.type)}},Jh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Xh=/(\w+)(\])?(\[|\.)?/g;function kd(i,e){i.seq.push(e),i.map[e.id]=e}function $1(i,e,t){let n=i.name,s=n.length;for(Xh.lastIndex=0;;){let r=Xh.exec(n),o=Xh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){kd(t,c===void 0?new Yh(a,i,e):new Zh(a,i,e));break}else{let f=t.map[a];f===void 0&&(f=new Jh(a),kd(t,f)),t=f}}}var Kr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);$1(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Bd(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Q1=37297,ey=0;function ty(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Gd=new it;function ny(i){vt._getMatrix(Gd,vt.workingColorSpace,i);let e=`mat3( ${Gd.elements.map(t=>t.toFixed(4))} )`;switch(vt.getTransfer(i)){case mo:return[e,"LinearTransferOETF"];case Dt:return[e,"sRGBTransferOETF"];default:return et("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Vd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+ty(i.getShaderSource(e),a)}else return r}function iy(i,e){let t=ny(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var sy={[gh]:"Linear",[xh]:"Reinhard",[yh]:"Cineon",[_h]:"ACESFilmic",[Mh]:"AgX",[bh]:"Neutral",[vh]:"Custom"};function ry(i,e){let t=sy[e];return t===void 0?(et("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var rc=new Y;function oy(){vt.getLuminanceCoefficients(rc);let i=rc.x.toFixed(4),e=rc.y.toFixed(4),t=rc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ay(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Go).join(`
`)}function ly(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function cy(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Go(i){return i!==""}function Hd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Wd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var hy=/^[ \t]*#include +<([\w\d./]+)>/gm;function Kh(i){return i.replace(hy,uy)}function uy(i,e){let t=dt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Kh(t)}var fy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Xd(i){return i.replace(fy,dy)}function dy(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function qd(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var py={[Ys]:"SHADOWMAP_TYPE_PCF",[Xr]:"SHADOWMAP_TYPE_VSM"};function my(i){return py[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var gy={[Yr]:"ENVMAP_MODE_REFRACTION"};function xy(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":gy[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var yy={[xl]:"ENVMAP_BLENDING_MULTIPLY",[cd]:"ENVMAP_BLENDING_MIX",[hd]:"ENVMAP_BLENDING_ADD"};function _y(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":yy[i.combine]||"ENVMAP_BLENDING_NONE"}function vy(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=my(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=xy(t),f=_y(t),u=ay(t),p=ly(r),x=s.createProgram(),v,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Go).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Go).join(`
`),m.length>0&&(m+=`
`)):(v=[qd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Go).join(`
`),m=[qd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ei?"#define TONE_MAPPING":"",t.toneMapping!==Ei?dt.tonemapping_pars_fragment:"",t.toneMapping!==Ei?ry("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",dt.colorspace_pars_fragment,iy("linearToOutputTexel",t.outputColorSpace),oy(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Go).join(`
`)),o=Kh(o),o=Hd(o,t),o=Wd(o,t),a=Kh(a),a=Hd(a,t),a=Wd(a,t),o=Xd(o),a=Xd(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",t.glslVersion===Dh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Dh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let w=g+v+o,S=g+m+a,b=Bd(s,s.VERTEX_SHADER,w),M=Bd(s,s.FRAGMENT_SHADER,S);s.attachShader(x,b),s.attachShader(x,M),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function _(E){if(i.debug.checkShaderErrors){let P=s.getProgramInfoLog(x)||"",I=s.getShaderInfoLog(b)||"",U=s.getShaderInfoLog(M)||"",R=P.trim(),B=I.trim(),z=U.trim(),N=!0,W=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(N=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,b,M);else{let F=Vd(s,b,"vertex"),K=Vd(s,M,"fragment");nt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+R+`
`+F+`
`+K)}else R!==""?et("WebGLProgram: Program Info Log:",R):(B===""||z==="")&&(W=!1);W&&(E.diagnostics={runnable:N,programLog:R,vertexShader:{log:B,prefix:v},fragmentShader:{log:z,prefix:m}})}s.deleteShader(b),s.deleteShader(M),d=new Kr(s,x),y=cy(s,x)}let d;this.getUniforms=function(){return d===void 0&&_(this),d};let y;this.getAttributes=function(){return y===void 0&&_(this),y};let A=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(x,Q1)),A},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ey++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=b,this.fragmentShader=M,this}var My=0,jh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new $h(e),t.set(e,n)),n}},$h=class{constructor(e){this.id=My++,this.code=e,this.usedTimes=0}};function by(i){return i===Rs||i===zo||i===Oo}function Sy(i,e,t,n,s,r){let o=new xo,a=new jh,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(d){return l.add(d),d===0?"uv":`uv${d}`}function x(d,y,A,E,P,I){let U=E.fog,R=P.geometry,B=d.isMeshStandardMaterial||d.isMeshLambertMaterial||d.isMeshPhongMaterial?E.environment:null,z=d.isMeshStandardMaterial||d.isMeshLambertMaterial&&!d.envMap||d.isMeshPhongMaterial&&!d.envMap,N=e.get(d.envMap||B,z),W=u[d.type],F=n.precision;d.precision!==null&&(F=n.getMaxPrecision(d.precision),F!==d.precision&&et("WebGLProgram.getParameters:",d.precision,"not supported, using",F,"instead."));let K=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,$=K!==void 0?K.length:0,me=0;R.morphAttributes.position!==void 0&&(me=1),R.morphAttributes.normal!==void 0&&(me=2),R.morphAttributes.color!==void 0&&(me=3);let Le,D,ce,De;if(W){let Re=Ri[W];Le=Re.vertexShader,D=Re.fragmentShader}else{Le=d.vertexShader,D=d.fragmentShader;let Re=a.getVertexShaderStage(d),Nt=a.getFragmentShaderStage(d);a.update(d,Re,Nt),ce=Re.id,De=Nt.id}let ke=i.getRenderTarget(),Se=i.state.buffers.depth.getReversed(),Ke=P.isInstancedMesh===!0,Ft=P.isBatchedMesh===!0,Xe=!!d.map,Mt=!!d.matcap,ie=!!N,G=ie&&N.isPMREMTexture===!0,he=!!d.aoMap,xe=!!d.lightMap,$e=!!d.bumpMap&&d.wireframe===!1,pe=!!d.normalMap,Ye=!!d.displacementMap,Tt=!!d.emissiveMap,gt=!!d.metalnessMap,qt=!!d.roughnessMap,Dn=d.anisotropy>0,q=d.clearcoat>0,pn=d.diffuseRoughness>0,kt=d.dispersion>0,Pt=d.retroreflectivity>0,we=d.iridescence>0,Kt=d.sheen>0,He=d.transmission>0,Qe=Dn&&!!d.anisotropyMap,L=q&&!!d.clearcoatMap,T=q&&!!d.clearcoatNormalMap,H=q&&!!d.clearcoatRoughnessMap,te=pn&&!!d.diffuseRoughnessMap,ne=we&&!!d.iridescenceMap,de=we&&!!d.iridescenceThicknessMap,ue=Kt&&!!d.sheenColorMap,ee=Kt&&!!d.sheenRoughnessMap,se=!!d.specularMap,ye=!!d.specularColorMap,O=!!d.specularIntensityMap,ae=He&&!!d.transmissionMap,re=He&&!!d.thicknessMap,Ae=!!d.gradientMap,be=!!d.alphaMap,Te=d.alphaTest>0,qe=!!d.alphaHash,ft=!!d.extensions,ge=Ei;d.toneMapped&&(ke===null||ke.isXRRenderTarget===!0)&&(ge=i.toneMapping);let Ze=G?N.isCompressedCubeTexture?N.image[0].mipmaps:N.mipmaps:null,ct={shaderID:W,shaderType:d.type,shaderName:d.name,vertexShader:Le,fragmentShader:D,defines:d.defines,customVertexShaderID:ce,customFragmentShaderID:De,isRawShaderMaterial:d.isRawShaderMaterial===!0,glslVersion:d.glslVersion,precision:F,batching:Ft,batchingColor:Ft&&P._colorsTexture!==null,instancing:Ke,instancingColor:Ke&&P.instanceColor!==null,instancingMorph:Ke&&P.morphTexture!==null,outputColorSpace:ke===null?i.outputColorSpace:ke.isXRRenderTarget===!0?ke.texture.colorSpace:vt.workingColorSpace,alphaToCoverage:!!d.alphaToCoverage,map:Xe,matcap:Mt,envMap:ie,envMapMode:ie&&N.mapping,envMapPMREM:G,envMapMaxLod:G?Ze.length-1:null,envMapSize:G?Ze[0].width:null,aoMap:he,lightMap:xe,bumpMap:$e,normalMap:pe,displacementMap:Ye,emissiveMap:Tt,normalMapObjectSpace:pe&&d.normalMapType===dd,normalMapTangentSpace:pe&&d.normalMapType===ic,packedNormalMap:pe&&d.normalMapType===ic&&by(d.normalMap.format),metalnessMap:gt,roughnessMap:qt,anisotropy:Dn,anisotropyMap:Qe,clearcoat:q,clearcoatMap:L,clearcoatNormalMap:T,clearcoatRoughnessMap:H,diffuseRoughness:pn,diffuseRoughnessMap:te,dispersion:kt,retroreflection:Pt,iridescence:we,iridescenceMap:ne,iridescenceThicknessMap:de,sheen:Kt,sheenColorMap:ue,sheenRoughnessMap:ee,specularMap:se,specularColorMap:ye,specularIntensityMap:O,transmission:He,transmissionMap:ae,thicknessMap:re,gradientMap:Ae,opaque:d.transparent===!1&&d.blending===qr&&d.alphaToCoverage===!1,alphaMap:be,alphaTest:Te,alphaHash:qe,combine:d.combine,mapUv:Xe&&p(d.map.channel),aoMapUv:he&&p(d.aoMap.channel),lightMapUv:xe&&p(d.lightMap.channel),bumpMapUv:$e&&p(d.bumpMap.channel),normalMapUv:pe&&p(d.normalMap.channel),displacementMapUv:Ye&&p(d.displacementMap.channel),emissiveMapUv:Tt&&p(d.emissiveMap.channel),metalnessMapUv:gt&&p(d.metalnessMap.channel),roughnessMapUv:qt&&p(d.roughnessMap.channel),anisotropyMapUv:Qe&&p(d.anisotropyMap.channel),clearcoatMapUv:L&&p(d.clearcoatMap.channel),clearcoatNormalMapUv:T&&p(d.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&p(d.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:te&&p(d.diffuseRoughnessMap.channel),iridescenceMapUv:ne&&p(d.iridescenceMap.channel),iridescenceThicknessMapUv:de&&p(d.iridescenceThicknessMap.channel),sheenColorMapUv:ue&&p(d.sheenColorMap.channel),sheenRoughnessMapUv:ee&&p(d.sheenRoughnessMap.channel),specularMapUv:se&&p(d.specularMap.channel),specularColorMapUv:ye&&p(d.specularColorMap.channel),specularIntensityMapUv:O&&p(d.specularIntensityMap.channel),transmissionMapUv:ae&&p(d.transmissionMap.channel),thicknessMapUv:re&&p(d.thicknessMap.channel),alphaMapUv:be&&p(d.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(pe||Dn),vertexNormals:!!R.attributes.normal,vertexColors:d.vertexColors,vertexAlphas:d.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!R.attributes.uv&&(Xe||be),fog:!!U,useFog:d.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:d.wireframe===!1&&(d.flatShading===!0||R.attributes.normal===void 0&&pe===!1&&(d.isMeshLambertMaterial||d.isMeshPhongMaterial||d.isMeshStandardMaterial||d.isMeshPhysicalMaterial)),sizeAttenuation:d.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Se,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:R.attributes.position!==void 0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:me,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numLightProbeGrids:I.filter(Re=>Re.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:d.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:ge,decodeVideoTexture:Xe&&d.map.isVideoTexture===!0&&vt.getTransfer(d.map.colorSpace)===Dt,decodeVideoTextureEmissive:Tt&&d.emissiveMap.isVideoTexture===!0&&vt.getTransfer(d.emissiveMap.colorSpace)===Dt,premultipliedAlpha:d.premultipliedAlpha,doubleSided:d.side===rn,flipSided:d.side===Sn,useDepthPacking:d.depthPacking>=0,depthPacking:d.depthPacking||0,index0AttributeName:d.index0AttributeName,extensionClipCullDistance:ft&&d.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ft&&d.extensions.multiDraw===!0||Ft)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:d.customProgramCacheKey()};return ct.vertexUv1s=l.has(1),ct.vertexUv2s=l.has(2),ct.vertexUv3s=l.has(3),l.clear(),ct}function v(d){let y=[];if(d.shaderID?y.push(d.shaderID):(y.push(d.customVertexShaderID),y.push(d.customFragmentShaderID)),d.defines!==void 0)for(let A in d.defines)y.push(A),y.push(d.defines[A]);return d.isRawShaderMaterial===!1&&(m(y,d),g(y,d),y.push(i.outputColorSpace)),y.push(d.customProgramCacheKey),y.join()}function m(d,y){d.push(y.precision),d.push(y.outputColorSpace),d.push(y.envMapMode),d.push(y.envMapPMREM),d.push(y.envMapMaxLod),d.push(y.envMapSize),d.push(y.mapUv),d.push(y.alphaMapUv),d.push(y.lightMapUv),d.push(y.aoMapUv),d.push(y.bumpMapUv),d.push(y.normalMapUv),d.push(y.displacementMapUv),d.push(y.emissiveMapUv),d.push(y.metalnessMapUv),d.push(y.roughnessMapUv),d.push(y.anisotropyMapUv),d.push(y.clearcoatMapUv),d.push(y.clearcoatNormalMapUv),d.push(y.clearcoatRoughnessMapUv),d.push(y.diffuseRoughnessMapUv),d.push(y.iridescenceMapUv),d.push(y.iridescenceThicknessMapUv),d.push(y.sheenColorMapUv),d.push(y.sheenRoughnessMapUv),d.push(y.specularMapUv),d.push(y.specularColorMapUv),d.push(y.specularIntensityMapUv),d.push(y.transmissionMapUv),d.push(y.thicknessMapUv),d.push(y.combine),d.push(y.fogExp2),d.push(y.sizeAttenuation),d.push(y.morphTargetsCount),d.push(y.numSunLights),d.push(y.numDirLights),d.push(y.numPointLights),d.push(y.numSpotLights),d.push(y.numSpotLightMaps),d.push(y.numHemiLights),d.push(y.numRectAreaLights),d.push(y.numSunLightShadows),d.push(y.numDirLightShadows),d.push(y.numPointLightShadows),d.push(y.numSpotLightShadows),d.push(y.numSpotLightShadowsWithMaps),d.push(y.numLightProbes),d.push(y.numLightProbeGrids),d.push(y.shadowMapType),d.push(y.toneMapping),d.push(y.numClippingPlanes),d.push(y.numClipIntersection),d.push(y.depthPacking)}function g(d,y){o.disableAll(),y.instancing&&o.enable(0),y.instancingColor&&o.enable(1),y.instancingMorph&&o.enable(2),y.matcap&&o.enable(3),y.envMap&&o.enable(4),y.normalMapObjectSpace&&o.enable(5),y.normalMapTangentSpace&&o.enable(6),y.clearcoat&&o.enable(7),y.iridescence&&o.enable(8),y.alphaTest&&o.enable(9),y.vertexColors&&o.enable(10),y.vertexAlphas&&o.enable(11),y.vertexUv1s&&o.enable(12),y.vertexUv2s&&o.enable(13),y.vertexUv3s&&o.enable(14),y.vertexTangents&&o.enable(15),y.anisotropy&&o.enable(16),y.alphaHash&&o.enable(17),y.batching&&o.enable(18),y.dispersion&&o.enable(19),y.retroreflection&&o.enable(24),y.diffuseRoughness&&o.enable(25),y.batchingColor&&o.enable(20),y.gradientMap&&o.enable(21),y.packedNormalMap&&o.enable(22),y.vertexNormals&&o.enable(23),d.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reversedDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),y.numLightProbeGrids>0&&o.enable(22),y.hasPositionAttribute&&o.enable(23),d.push(o.mask)}function w(d){let y=u[d.type],A;if(y){let E=Ri[y];A=Ed.clone(E.uniforms)}else A=d.uniforms;return A}function S(d,y){let A=h.get(y);return A!==void 0?++A.usedTimes:(A=new vy(i,y,d,s),c.push(A),h.set(y,A)),A}function b(d){if(--d.usedTimes===0){let y=c.indexOf(d);c[y]=c[c.length-1],c.pop(),h.delete(d.cacheKey),d.destroy()}}function M(d){a.remove(d)}function _(){a.dispose()}return{getParameters:x,getProgramCacheKey:v,getUniforms:w,acquireProgram:S,releaseProgram:b,releaseShaderCache:M,programs:c,dispose:_}}function wy(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Ty(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Yd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Zd(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function a(u,p,x,v,m,g){let w=i[e];return w===void 0?(w={id:u.id,object:u,geometry:p,material:x,materialVariant:o(u),groupOrder:v,renderOrder:u.renderOrder,z:m,group:g},i[e]=w):(w.id=u.id,w.object=u,w.geometry=p,w.material=x,w.materialVariant=o(u),w.groupOrder=v,w.renderOrder=u.renderOrder,w.z=m,w.group=g),e++,w}function l(u,p,x,v,m,g,w){w.reversedDepth===!0&&(m=-m);let S=a(u,p,x,v,m,g);x.transmission>0?n.push(S):x.transparent===!0?s.push(S):t.push(S)}function c(u,p,x,v,m,g){let w=a(u,p,x,v,m,g);x.transmission>0?n.unshift(w):x.transparent===!0?s.unshift(w):t.unshift(w)}function h(u,p){t.length>1&&t.sort(u||Ty),n.length>1&&n.sort(p||Yd),s.length>1&&s.sort(p||Yd)}function f(){for(let u=e,p=i.length;u<p;u++){let x=i[u];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function Ay(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Zd,i.set(n,[o])):s>=r.length?(o=new Zd,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Ey(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new Y,color:new tt};break;case"SpotLight":t={position:new Y,direction:new Y,color:new tt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Y,color:new tt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Y,skyColor:new tt,groundColor:new tt};break;case"RectAreaLight":t={color:new tt,position:new Y,halfWidth:new Y,halfHeight:new Y};break}return i[e.id]=t,t}}}function Cy(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Ry=0;function Py(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Iy(i){let e=new Ey,t=Cy(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new Y);let s=new Y,r=new zt,o=new zt;function a(c){let h=0,f=0,u=0;for(let I=0;I<9;I++)n.probe[I].set(0,0,0);let p=0,x=0,v=0,m=0,g=0,w=0,S=0,b=0,M=0,_=0,d=0,y=0,A=0,E=0;c.sort(Py);for(let I=0,U=c.length;I<U;I++){let R=c[I],B=R.color,z=R.intensity,N=R.distance,W=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===Rs?W=R.shadow.map.texture:W=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)h+=B.r*z,f+=B.g*z,u+=B.b*z;else if(R.isLightProbe){for(let F=0;F<9;F++)n.probe[F].addScaledVector(R.sh.coefficients[F],z);E++}else if(R.isSunLight){let F=e.get(R);if(F.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let K=R.shadow,$=t.get(R);$.shadowIntensity=K.intensity,$.shadowBias=K.bias,$.shadowNormalBias=K.normalBias,$.shadowRadius=K.radius,$.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),n.sunShadow[x]=$,n.sunShadowMap[x]=W;let me=K.getViewportCount();for(let Le=0;Le<me;Le++)n.sunShadowMatrix[v+Le]=K.getMatrix(Le),n.sunShadowCascade[v+Le]=K._cascadeData[Le];v+=me,x++}n.sun[p]=F,p++}else if(R.isDirectionalLight){let F=e.get(R);if(F.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let K=R.shadow,$=t.get(R);$.shadowIntensity=K.intensity,$.shadowBias=K.bias,$.shadowNormalBias=K.normalBias,$.shadowRadius=K.radius,$.shadowMapSize=K.mapSize,n.directionalShadow[m]=$,n.directionalShadowMap[m]=W,n.directionalShadowMatrix[m]=R.shadow.matrix,M++}n.directional[m]=F,m++}else if(R.isSpotLight){let F=e.get(R);F.position.setFromMatrixPosition(R.matrixWorld),F.color.copy(B).multiplyScalar(z),F.distance=N,F.coneCos=Math.cos(R.angle),F.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),F.decay=R.decay,n.spot[w]=F;let K=R.shadow;if(R.map&&(n.spotLightMap[y]=R.map,y++,K.updateMatrices(R),R.castShadow&&A++),n.spotLightMatrix[w]=K.matrix,R.castShadow){let $=t.get(R);$.shadowIntensity=K.intensity,$.shadowBias=K.bias,$.shadowNormalBias=K.normalBias,$.shadowRadius=K.radius,$.shadowMapSize=K.mapSize,n.spotShadow[w]=$,n.spotShadowMap[w]=W,d++}w++}else if(R.isRectAreaLight){let F=e.get(R);F.color.copy(B).multiplyScalar(z),F.halfWidth.set(R.width*.5,0,0),F.halfHeight.set(0,R.height*.5,0),n.rectArea[S]=F,S++}else if(R.isPointLight){let F=e.get(R);if(F.color.copy(R.color).multiplyScalar(R.intensity),F.distance=R.distance,F.decay=R.decay,R.castShadow){let K=R.shadow,$=t.get(R);$.shadowIntensity=K.intensity,$.shadowBias=K.bias,$.shadowNormalBias=K.normalBias,$.shadowRadius=K.radius,$.shadowMapSize=K.mapSize,$.shadowCameraNear=K.camera.near,$.shadowCameraFar=K.camera.far,n.pointShadow[g]=$,n.pointShadowMap[g]=W,n.pointShadowMatrix[g]=R.shadow.matrix,_++}n.point[g]=F,g++}else if(R.isHemisphereLight){let F=e.get(R);F.skyColor.copy(R.color).multiplyScalar(z),F.groundColor.copy(R.groundColor).multiplyScalar(z),n.hemi[b]=F,b++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Pe.LTC_FLOAT_1,n.rectAreaLTC2=Pe.LTC_FLOAT_2):(n.rectAreaLTC1=Pe.LTC_HALF_1,n.rectAreaLTC2=Pe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let P=n.hash;(P.sunLength!==p||P.directionalLength!==m||P.pointLength!==g||P.spotLength!==w||P.rectAreaLength!==S||P.hemiLength!==b||P.numSunShadows!==x||P.numDirectionalShadows!==M||P.numPointShadows!==_||P.numSpotShadows!==d||P.numSpotMaps!==y||P.numLightProbes!==E)&&(n.sun.length=p,n.directional.length=m,n.spot.length=w,n.rectArea.length=S,n.point.length=g,n.hemi.length=b,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.directionalShadowMatrix.length=M,n.pointShadow.length=_,n.pointShadowMap.length=_,n.pointShadowMatrix.length=_,n.spotShadow.length=d,n.spotShadowMap.length=d,n.spotLightMatrix.length=d+y-A,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=E,P.sunLength=p,P.directionalLength=m,P.pointLength=g,P.spotLength=w,P.rectAreaLength=S,P.hemiLength=b,P.numSunShadows=x,P.numDirectionalShadows=M,P.numPointShadows=_,P.numSpotShadows=d,P.numSpotMaps=y,P.numLightProbes=E,n.version=Ry++)}function l(c,h){let f=0,u=0,p=0,x=0,v=0,m=0,g=h.matrixWorldInverse;for(let w=0,S=c.length;w<S;w++){let b=c[w];if(b.isSunLight){let M=n.sun[f];M.direction.setFromMatrixPosition(b.matrixWorld),M.direction.transformDirection(g),f++}else if(b.isDirectionalLight){let M=n.directional[u];M.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),u++}else if(b.isSpotLight){let M=n.spot[x];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(g),M.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),x++}else if(b.isRectAreaLight){let M=n.rectArea[v];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(g),o.identity(),r.copy(b.matrixWorld),r.premultiply(g),o.extractRotation(r),M.halfWidth.set(b.width*.5,0,0),M.halfHeight.set(0,b.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),v++}else if(b.isPointLight){let M=n.point[p];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(g),p++}else if(b.isHemisphereLight){let M=n.hemi[m];M.direction.setFromMatrixPosition(b.matrixWorld),M.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:n}}function Jd(i){let e=new Iy(i),t=[],n=[],s=[];function r(f){h.camera=f,t.length=0,n.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):t.push(f)}function a(f){n.push(f)}function l(){e.setup(t),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){e.setupView(t,f)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Ly(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Jd(i),e.set(s,[a])):r>=o.length?(a=new Jd(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Dy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ny=`uniform sampler2D shadow_pass;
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
}`,Uy=[new Y(1,0,0),new Y(-1,0,0),new Y(0,1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1)],Fy=[new Y(0,-1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1),new Y(0,-1,0),new Y(0,-1,0)],Kd=new zt,Bo=new Y,qh=new Y;function zy(i,e,t){let n=new bs,s=new ht,r=new ht,o=new Wt,a=new il,l=new sl,c={},h=t.maxTextureSize,f={[Cs]:Sn,[Sn]:Cs,[rn]:rn},u=new hn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ht},radius:{value:4}},vertexShader:Dy,fragmentShader:Ny}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let x=new Ot;x.setAttribute("position",new $t(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Rt(x,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ys;let g=this.type;this.render=function(_,d,y){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||_.length===0)return;this.type===Wf&&(et("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ys);let A=i.getRenderTarget(),E=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),I=i.state;I.setBlending(Zs),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let U=g!==this.type;U&&d.traverse(function(R){R.material&&(Array.isArray(R.material)?R.material.forEach(B=>B.needsUpdate=!0):R.material.needsUpdate=!0)});for(let R=0,B=_.length;R<B;R++){let z=_[R],N=z.shadow;if(N===void 0){et("WebGLShadowMap:",z,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;s.copy(N.mapSize);let W=N.getFrameExtents();s.multiply(W),r.copy(N.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/W.x),s.x=r.x*W.x,N.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/W.y),s.y=r.y*W.y,N.mapSize.y=r.y));let F=i.state.buffers.depth.getReversed();if(N.camera._reversedDepth=F,N.map===null||U===!0){if(N.map!==null&&(N.map.depthTexture!==null&&(N.map.depthTexture.dispose(),N.map.depthTexture=null),N.map.dispose()),this.type===Xr){if(z.isPointLight){et("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}N.map=new kn(s.x,s.y,{format:Rs,type:xi,minFilter:bn,magFilter:bn,generateMipmaps:!1}),N.map.texture.name=z.name+".shadowMap",N.map.depthTexture=new ji(s.x,s.y,ri),N.map.depthTexture.name=z.name+".shadowMapDepth",N.map.depthTexture.format=Yi,N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=_n,N.map.depthTexture.magFilter=_n}else z.isPointLight?(N.map=new Vo(s.x),N.map.depthTexture=new So(s.x,gi)):(N.map=new kn(s.x,s.y),N.map.depthTexture=new ji(s.x,s.y,gi)),N.map.depthTexture.name=z.name+".shadowMap",N.map.depthTexture.format=Yi,this.type===Ys?(N.map.depthTexture.compareFunction=F?Ih:Ph,N.map.depthTexture.minFilter=bn,N.map.depthTexture.magFilter=bn):(N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=_n,N.map.depthTexture.magFilter=_n);N.camera.updateProjectionMatrix()}N.map.isWebGLCubeRenderTarget!==!0&&(N.map.width!==s.x||N.map.height!==s.y)&&N.map.setSize(s.x,s.y);let K=N.map.isWebGLCubeRenderTarget?6:N.getViewportCount();z.isPointLight!==!0&&N.updateMatrices(z,y);let $=(N.camera.layers.mask&4294967294)!==0?N.camera.layers:y.layers;for(let me=0;me<K;me++){let Le=N.getCamera(me);if(z.isPointLight){let D=N.camera,ce=N.matrix,De=z.distance||D.far;De!==D.far&&(D.far=De,D.updateProjectionMatrix()),Bo.setFromMatrixPosition(z.matrixWorld),D.position.copy(Bo),qh.copy(D.position),qh.add(Uy[me]),D.up.copy(Fy[me]),D.lookAt(qh),D.updateMatrixWorld(),ce.makeTranslation(-Bo.x,-Bo.y,-Bo.z),Kd.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),N._frustum.setFromProjectionMatrix(Kd,D.coordinateSystem,D.reversedDepth)}if(N.map.isWebGLCubeRenderTarget)i.setRenderTarget(N.map,me),i.clear();else{me===0&&(i.setRenderTarget(N.map),i.clear());let D=N.getViewport(me);o.set(r.x*D.x,r.y*D.y,r.x*D.z,r.y*D.w),I.viewport(o)}n=N.getFrustum(me),b(d,y,Le,z,$,this.type)}N.isPointLightShadow!==!0&&this.type===Xr&&w(N,y),N.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(A,E,P)};function w(_,d){let y=e.update(v);u.defines.VSM_SAMPLES!==_.blurSamples&&(u.defines.VSM_SAMPLES=_.blurSamples,p.defines.VSM_SAMPLES=_.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),_.mapPass===null?_.mapPass=new kn(s.x,s.y,{format:Rs,type:xi}):(_.mapPass.width!==_.map.width||_.mapPass.height!==_.map.height)&&_.mapPass.setSize(_.map.width,_.map.height),u.uniforms.shadow_pass.value=_.map.depthTexture,u.uniforms.resolution.value.set(_.map.width,_.map.height),u.uniforms.radius.value=_.radius,i.setRenderTarget(_.mapPass),i.clear(),i.renderBufferDirect(d,null,y,u,v,null),p.uniforms.shadow_pass.value=_.mapPass.texture,p.uniforms.resolution.value.set(_.map.width,_.map.height),p.uniforms.radius.value=_.radius,i.setRenderTarget(_.map),i.clear(),i.renderBufferDirect(d,null,y,p,v,null)}function S(_,d,y,A){let E=null,P=y.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(P!==void 0)E=P;else if(E=y.isPointLight===!0?l:a,i.localClippingEnabled&&d.clipShadows===!0&&Array.isArray(d.clippingPlanes)&&d.clippingPlanes.length!==0||d.displacementMap&&d.displacementScale!==0||d.alphaMap&&d.alphaTest>0||d.map&&d.alphaTest>0||d.alphaToCoverage===!0){let I=E.uuid,U=d.uuid,R=c[I];R===void 0&&(R={},c[I]=R);let B=R[U];B===void 0&&(B=E.clone(),R[U]=B,d.addEventListener("dispose",M)),E=B}if(E.visible=d.visible,E.wireframe=d.wireframe,A===Xr?E.side=d.shadowSide!==null?d.shadowSide:d.side:E.side=d.shadowSide!==null?d.shadowSide:f[d.side],E.alphaMap=d.alphaMap,E.alphaTest=d.alphaToCoverage===!0?.5:d.alphaTest,E.map=d.map,E.clipShadows=d.clipShadows,E.clippingPlanes=d.clippingPlanes,E.clipIntersection=d.clipIntersection,E.displacementMap=d.displacementMap,E.displacementScale=d.displacementScale,E.displacementBias=d.displacementBias,E.wireframeLinewidth=d.wireframeLinewidth,E.linewidth=d.linewidth,y.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let I=i.properties.get(E);I.light=y}return E}function b(_,d,y,A,E,P){if(_.visible===!1)return;if(_.layers.test(E)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&P===Xr)&&(!_.frustumCulled||_.intersectsFrustum(n))){_.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,_.matrixWorld);let R=e.update(_),B=_.material;if(Array.isArray(B)){let z=R.groups;for(let N=0,W=z.length;N<W;N++){let F=z[N],K=B[F.materialIndex];if(K&&K.visible){let $=S(_,K,A,P);_.onBeforeShadow(i,_,d,y,R,$,F),i.renderBufferDirect(y,null,R,$,_,F),_.onAfterShadow(i,_,d,y,R,$,F)}}}else if(B.visible){let z=S(_,B,A,P);_.onBeforeShadow(i,_,d,y,R,z,null),i.renderBufferDirect(y,null,R,z,_,null),_.onAfterShadow(i,_,d,y,R,z,null)}}let U=_.children;for(let R=0,B=U.length;R<B;R++)b(U[R],d,y,A,E,P)}function M(_){_.target.removeEventListener("dispose",M);for(let y in c){let A=c[y],E=_.target.uuid;E in A&&(A[E].dispose(),delete A[E])}}}function Oy(i,e){function t(){let O=!1,ae=new Wt,re=null,Ae=new Wt(0,0,0,0);return{setMask:function(be){re!==be&&!O&&(i.colorMask(be,be,be,be),re=be)},setLocked:function(be){O=be},setClear:function(be,Te,qe,ft,ge){ge===!0&&(be*=ft,Te*=ft,qe*=ft),ae.set(be,Te,qe,ft),Ae.equals(ae)===!1&&(i.clearColor(be,Te,qe,ft),Ae.copy(ae))},reset:function(){O=!1,re=null,Ae.set(-1,0,0,0)}}}function n(){let O=!1,ae=!1,re=null,Ae=null,be=null;return{setReversed:function(Te){if(ae!==Te){let qe=e.get("EXT_clip_control");Te?qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.ZERO_TO_ONE_EXT):qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.NEGATIVE_ONE_TO_ONE_EXT),ae=Te;let ft=be;be=null,this.setClear(ft)}},getReversed:function(){return ae},setTest:function(Te){Te?Se(i.DEPTH_TEST):Ke(i.DEPTH_TEST)},setMask:function(Te){re!==Te&&!O&&(i.depthMask(Te),re=Te)},setFunc:function(Te){if(ae&&(Te=wd[Te]),Ae!==Te){switch(Te){case Va:i.depthFunc(i.NEVER);break;case Ha:i.depthFunc(i.ALWAYS);break;case Wa:i.depthFunc(i.LESS);break;case Rr:i.depthFunc(i.LEQUAL);break;case Xa:i.depthFunc(i.EQUAL);break;case qa:i.depthFunc(i.GEQUAL);break;case Ya:i.depthFunc(i.GREATER);break;case Za:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ae=Te}},setLocked:function(Te){O=Te},setClear:function(Te){be!==Te&&(be=Te,ae&&(Te=1-Te),i.clearDepth(Te))},reset:function(){O=!1,re=null,Ae=null,be=null,ae=!1}}}function s(){let O=!1,ae=null,re=null,Ae=null,be=null,Te=null,qe=null,ft=null,ge=null;return{setTest:function(Ze){O||(Ze?Se(i.STENCIL_TEST):Ke(i.STENCIL_TEST))},setMask:function(Ze){ae!==Ze&&!O&&(i.stencilMask(Ze),ae=Ze)},setFunc:function(Ze,ct,Re){(re!==Ze||Ae!==ct||be!==Re)&&(i.stencilFunc(Ze,ct,Re),re=Ze,Ae=ct,be=Re)},setOp:function(Ze,ct,Re){(Te!==Ze||qe!==ct||ft!==Re)&&(i.stencilOp(Ze,ct,Re),Te=Ze,qe=ct,ft=Re)},setLocked:function(Ze){O=Ze},setClear:function(Ze){ge!==Ze&&(i.clearStencil(Ze),ge=Ze)},reset:function(){O=!1,ae=null,re=null,Ae=null,be=null,Te=null,qe=null,ft=null,ge=null}}}let r=new t,o=new n,a=new s,l={},c=new WeakMap,h={},f={},u={},p=new WeakMap,x=[],v=null,m=!1,g=null,w=null,S=null,b=null,M=null,_=null,d=null,y=new tt(0,0,0),A=0,E=!1,P=null,I=null,U=null,R=null,B=null,z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,W=0,F=i.getParameter(i.VERSION);F.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(F)[1]),N=W>=1):F.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),N=W>=2);let K=null,$={},me=i.getParameter(i.SCISSOR_BOX),Le=i.getParameter(i.VIEWPORT),D=new Wt().fromArray(me),ce=new Wt().fromArray(Le);function De(O,ae,re,Ae){let be=new Uint8Array(4),Te=i.createTexture();i.bindTexture(O,Te),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let qe=0;qe<re;qe++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(ae,0,i.RGBA,1,1,Ae,0,i.RGBA,i.UNSIGNED_BYTE,be):i.texImage2D(ae+qe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,be);return Te}let ke={};ke[i.TEXTURE_2D]=De(i.TEXTURE_2D,i.TEXTURE_2D,1),ke[i.TEXTURE_CUBE_MAP]=De(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ke[i.TEXTURE_2D_ARRAY]=De(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ke[i.TEXTURE_3D]=De(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Se(i.DEPTH_TEST),o.setFunc(Rr),$e(!1),pe(uh),Se(i.CULL_FACE),he(Zs);function Se(O){h[O]!==!0&&(i.enable(O),h[O]=!0)}function Ke(O){h[O]!==!1&&(i.disable(O),h[O]=!1)}function Ft(O,ae){return u[O]!==ae?(i.bindFramebuffer(O,ae),u[O]=ae,O===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ae),O===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ae),!0):!1}function Xe(O,ae){let re=x,Ae=!1;if(O){re=p.get(ae),re===void 0&&(re=[],p.set(ae,re));let be=O.textures;if(re.length!==be.length||re[0]!==i.COLOR_ATTACHMENT0){for(let Te=0,qe=be.length;Te<qe;Te++)re[Te]=i.COLOR_ATTACHMENT0+Te;re.length=be.length,Ae=!0}}else re[0]!==i.BACK&&(re[0]=i.BACK,Ae=!0);Ae&&i.drawBuffers(re)}function Mt(O){return v!==O?(i.useProgram(O),v=O,!0):!1}let ie={[Js]:i.FUNC_ADD,[qf]:i.FUNC_SUBTRACT,[Yf]:i.FUNC_REVERSE_SUBTRACT};ie[Zf]=i.MIN,ie[Jf]=i.MAX;let G={[Kf]:i.ZERO,[jf]:i.ONE,[$f]:i.SRC_COLOR,[ph]:i.SRC_ALPHA,[sd]:i.SRC_ALPHA_SATURATE,[nd]:i.DST_COLOR,[ed]:i.DST_ALPHA,[Qf]:i.ONE_MINUS_SRC_COLOR,[mh]:i.ONE_MINUS_SRC_ALPHA,[id]:i.ONE_MINUS_DST_COLOR,[td]:i.ONE_MINUS_DST_ALPHA,[rd]:i.CONSTANT_COLOR,[od]:i.ONE_MINUS_CONSTANT_COLOR,[ad]:i.CONSTANT_ALPHA,[ld]:i.ONE_MINUS_CONSTANT_ALPHA};function he(O,ae,re,Ae,be,Te,qe,ft,ge,Ze){if(O===Zs){m===!0&&(Ke(i.BLEND),m=!1);return}if(m===!1&&(Se(i.BLEND),m=!0),O!==Xf){if(O!==g||Ze!==E){if((w!==Js||M!==Js)&&(i.blendEquation(i.FUNC_ADD),w=Js,M=Js),Ze)switch(O){case qr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case $i:i.blendFunc(i.ONE,i.ONE);break;case fh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case dh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:nt("WebGLState: Invalid blending: ",O);break}else switch(O){case qr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case $i:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case fh:nt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case dh:nt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:nt("WebGLState: Invalid blending: ",O);break}S=null,b=null,_=null,d=null,y.set(0,0,0),A=0,g=O,E=Ze}return}be=be||ae,Te=Te||re,qe=qe||Ae,(ae!==w||be!==M)&&(i.blendEquationSeparate(ie[ae],ie[be]),w=ae,M=be),(re!==S||Ae!==b||Te!==_||qe!==d)&&(i.blendFuncSeparate(G[re],G[Ae],G[Te],G[qe]),S=re,b=Ae,_=Te,d=qe),(ft.equals(y)===!1||ge!==A)&&(i.blendColor(ft.r,ft.g,ft.b,ge),y.copy(ft),A=ge),g=O,E=!1}function xe(O,ae){O.side===rn?Ke(i.CULL_FACE):Se(i.CULL_FACE);let re=O.side===Sn;ae&&(re=!re),$e(re),O.blending===qr&&O.transparent===!1?he(Zs):he(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);let Ae=O.stencilWrite;a.setTest(Ae),Ae&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Tt(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?Se(i.SAMPLE_ALPHA_TO_COVERAGE):Ke(i.SAMPLE_ALPHA_TO_COVERAGE)}function $e(O){P!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),P=O)}function pe(O){O!==Vf?(Se(i.CULL_FACE),O!==I&&(O===uh?i.cullFace(i.BACK):O===Hf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ke(i.CULL_FACE),I=O}function Ye(O){O!==U&&(N&&i.lineWidth(O),U=O)}function Tt(O,ae,re){O?(Se(i.POLYGON_OFFSET_FILL),(R!==ae||B!==re)&&(R=ae,B=re,o.getReversed()&&(ae=-ae,re=-re),i.polygonOffset(ae,re))):Ke(i.POLYGON_OFFSET_FILL)}function gt(O){O?Se(i.SCISSOR_TEST):Ke(i.SCISSOR_TEST)}function qt(O){O===void 0&&(O=i.TEXTURE0+z-1),K!==O&&(i.activeTexture(O),K=O)}function Dn(O,ae,re){re===void 0&&(K===null?re=i.TEXTURE0+z-1:re=K);let Ae=$[re];Ae===void 0&&(Ae={type:void 0,texture:void 0},$[re]=Ae),(Ae.type!==O||Ae.texture!==ae)&&(K!==re&&(i.activeTexture(re),K=re),i.bindTexture(O,ae||ke[O]),Ae.type=O,Ae.texture=ae)}function q(){let O=$[K];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function pn(){try{i.compressedTexImage2D(...arguments)}catch(O){nt("WebGLState:",O)}}function kt(){try{i.compressedTexImage3D(...arguments)}catch(O){nt("WebGLState:",O)}}function Pt(){try{i.texSubImage2D(...arguments)}catch(O){nt("WebGLState:",O)}}function we(){try{i.texSubImage3D(...arguments)}catch(O){nt("WebGLState:",O)}}function Kt(){try{i.compressedTexSubImage2D(...arguments)}catch(O){nt("WebGLState:",O)}}function He(){try{i.compressedTexSubImage3D(...arguments)}catch(O){nt("WebGLState:",O)}}function Qe(){try{i.texStorage2D(...arguments)}catch(O){nt("WebGLState:",O)}}function L(){try{i.texStorage3D(...arguments)}catch(O){nt("WebGLState:",O)}}function T(){try{i.texImage2D(...arguments)}catch(O){nt("WebGLState:",O)}}function H(){try{i.texImage3D(...arguments)}catch(O){nt("WebGLState:",O)}}function te(O){return f[O]!==void 0?f[O]:i.getParameter(O)}function ne(O,ae){f[O]!==ae&&(i.pixelStorei(O,ae),f[O]=ae)}function de(O){D.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),D.copy(O))}function ue(O){ce.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),ce.copy(O))}function ee(O,ae){let re=c.get(ae);re===void 0&&(re=new WeakMap,c.set(ae,re));let Ae=re.get(O);Ae===void 0&&(Ae=i.getUniformBlockIndex(ae,O.name),i.uniformBlockBinding(ae,Ae,Ae),re.set(O,Ae))}function se(O,ae,re){let be=c.get(ae).get(O);l[be]!==re&&(i.bindBufferBase(i.UNIFORM_BUFFER,be,re),l[be]=re)}function ye(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},K=null,$={},u={},l={},p=new WeakMap,x=[],v=null,m=!1,g=null,w=null,S=null,b=null,M=null,_=null,d=null,y=new tt(0,0,0),A=0,E=!1,P=null,I=null,U=null,R=null,B=null,D.set(0,0,i.canvas.width,i.canvas.height),ce.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Se,disable:Ke,bindFramebuffer:Ft,drawBuffers:Xe,useProgram:Mt,setBlending:he,setMaterial:xe,setFlipSided:$e,setCullFace:pe,setLineWidth:Ye,setPolygonOffset:Tt,setScissorTest:gt,activeTexture:qt,bindTexture:Dn,unbindTexture:q,compressedTexImage2D:pn,compressedTexImage3D:kt,texImage2D:T,texImage3D:H,pixelStorei:ne,getParameter:te,updateUBOMapping:ee,uniformBlockBinding:se,texStorage2D:Qe,texStorage3D:L,texSubImage2D:Pt,texSubImage3D:we,compressedTexSubImage2D:Kt,compressedTexSubImage3D:He,scissor:de,viewport:ue,reset:ye}}function ky(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ht,h=new WeakMap,f=new Set,u,p=new WeakMap,x=new Set,v=new FinalizationRegistry(L=>x.delete(L)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,T){return m?new OffscreenCanvas(L,T):Ir("canvas")}function w(L,T,H){let te=1,ne=Qe(L);if((ne.width>H||ne.height>H)&&(te=H/Math.max(ne.width,ne.height)),te<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let de=Math.floor(te*ne.width),ue=Math.floor(te*ne.height);u===void 0&&(u=g(de,ue));let ee=T?g(de,ue):u;return ee.width=de,ee.height=ue,ee.getContext("2d").drawImage(L,0,0,de,ue),et("WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+de+"x"+ue+")."),ee}else return"data"in L&&et("WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),L;return L}function S(L){return L.generateMipmaps}function b(L){i.generateMipmap(L)}function M(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(L,T,H,te,ne,de=!1){if(L!==null){if(i[L]!==void 0)return i[L];et("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let ue;te&&(ue=e.get("EXT_texture_norm16"),ue||et("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ee=T;if(T===i.RED&&(H===i.FLOAT&&(ee=i.R32F),H===i.HALF_FLOAT&&(ee=i.R16F),H===i.UNSIGNED_BYTE&&(ee=i.R8),H===i.UNSIGNED_SHORT&&ue&&(ee=ue.R16_EXT),H===i.SHORT&&ue&&(ee=ue.R16_SNORM_EXT)),T===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(ee=i.R8UI),H===i.UNSIGNED_SHORT&&(ee=i.R16UI),H===i.UNSIGNED_INT&&(ee=i.R32UI),H===i.BYTE&&(ee=i.R8I),H===i.SHORT&&(ee=i.R16I),H===i.INT&&(ee=i.R32I)),T===i.RG&&(H===i.FLOAT&&(ee=i.RG32F),H===i.HALF_FLOAT&&(ee=i.RG16F),H===i.UNSIGNED_BYTE&&(ee=i.RG8),H===i.UNSIGNED_SHORT&&ue&&(ee=ue.RG16_EXT),H===i.SHORT&&ue&&(ee=ue.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(ee=i.RG8UI),H===i.UNSIGNED_SHORT&&(ee=i.RG16UI),H===i.UNSIGNED_INT&&(ee=i.RG32UI),H===i.BYTE&&(ee=i.RG8I),H===i.SHORT&&(ee=i.RG16I),H===i.INT&&(ee=i.RG32I)),T===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(ee=i.RGB8UI),H===i.UNSIGNED_SHORT&&(ee=i.RGB16UI),H===i.UNSIGNED_INT&&(ee=i.RGB32UI),H===i.BYTE&&(ee=i.RGB8I),H===i.SHORT&&(ee=i.RGB16I),H===i.INT&&(ee=i.RGB32I)),T===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(ee=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(ee=i.RGBA16UI),H===i.UNSIGNED_INT&&(ee=i.RGBA32UI),H===i.BYTE&&(ee=i.RGBA8I),H===i.SHORT&&(ee=i.RGBA16I),H===i.INT&&(ee=i.RGBA32I)),T===i.RGB&&(H===i.UNSIGNED_SHORT&&ue&&(ee=ue.RGB16_EXT),H===i.SHORT&&ue&&(ee=ue.RGB16_SNORM_EXT),H===i.UNSIGNED_INT_5_9_9_9_REV&&(ee=i.RGB9_E5),H===i.UNSIGNED_INT_10F_11F_11F_REV&&(ee=i.R11F_G11F_B10F)),T===i.RGBA){let se=de?mo:vt.getTransfer(ne);H===i.FLOAT&&(ee=i.RGBA32F),H===i.HALF_FLOAT&&(ee=i.RGBA16F),H===i.UNSIGNED_BYTE&&(ee=se===Dt?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT&&ue&&(ee=ue.RGBA16_EXT),H===i.SHORT&&ue&&(ee=ue.RGBA16_SNORM_EXT),H===i.UNSIGNED_SHORT_4_4_4_4&&(ee=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(ee=i.RGB5_A1)}return(ee===i.R16F||ee===i.R32F||ee===i.RG16F||ee===i.RG32F||ee===i.RGBA16F||ee===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function d(L,T){let H;return L?T===null||T===gi||T===js?H=i.DEPTH24_STENCIL8:T===ri?H=i.DEPTH32F_STENCIL8:T===Zr&&(H=i.DEPTH24_STENCIL8,et("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===gi||T===js?H=i.DEPTH_COMPONENT24:T===ri?H=i.DEPTH_COMPONENT32F:T===Zr&&(H=i.DEPTH_COMPONENT16),H}function y(L,T){return S(L)===!0||L.isFramebufferTexture&&L.minFilter!==_n&&L.minFilter!==bn?Math.log2(Math.max(T.width,T.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?T.mipmaps.length:1}function A(L){let T=new WeakRef(L);n.get(L).__ref=T,x.add(T),v.register(L,T,T)}function E(L){let T=n.get(L).__ref;T!==void 0&&(x.delete(T),v.unregister(T))}function P(L){U(L.target)}function I(L){R(L.target)}function U(L){L.removeEventListener("dispose",P),E(L),z(L),L.isVideoTexture&&h.delete(L),L.isHTMLTexture&&f.delete(L)}function R(L){L.removeEventListener("dispose",I),E(L),W(L)}function B(){for(let L of x){let T=L.deref();T!==void 0&&(T.isRenderTarget===!0?R(T):U(T))}x.clear(),f.clear()}function z(L){let T=n.get(L);if(T.__webglInit===void 0)return;let H=L.source,te=p.get(H);if(te){let ne=te[T.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&N(L),Object.keys(te).length===0&&p.delete(H)}n.remove(L)}function N(L){let T=n.get(L);i.deleteTexture(T.__webglTexture);let H=L.source,te=p.get(H);delete te[T.__cacheKey],o.memory.textures--}function W(L){let T=n.get(L);T.__depthDisposeCallback&&T.__depthDisposeCallback();let H=L.depthTexture;if(H&&H.renderTarget===L&&U(H),L.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(T.__webglFramebuffer[ne]))for(let de=0;de<T.__webglFramebuffer[ne].length;de++)i.deleteFramebuffer(T.__webglFramebuffer[ne][de]);else i.deleteFramebuffer(T.__webglFramebuffer[ne]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[ne])}else{if(Array.isArray(T.__webglFramebuffer))for(let ne=0;ne<T.__webglFramebuffer.length;ne++)i.deleteFramebuffer(T.__webglFramebuffer[ne]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ne=0;ne<T.__webglColorRenderbuffer.length;ne++)T.__webglColorRenderbuffer[ne]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[ne]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let te=L.textures;for(let ne=0,de=te.length;ne<de;ne++){let ue=n.get(te[ne]);ue.__webglTexture&&(i.deleteTexture(ue.__webglTexture),o.memory.textures--),n.remove(te[ne])}n.remove(L)}let F=0;function K(){F=0}function $(){return F}function me(L){F=L}function Le(){let L=F;return L>=s.maxTextures&&et("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+s.maxTextures),F+=1,L}function D(L){let T=[];return T.push(L.wrapS),T.push(L.wrapT),T.push(L.wrapR||0),T.push(L.magFilter),T.push(L.minFilter),T.push(L.anisotropy),T.push(L.internalFormat),T.push(L.format),T.push(L.type),T.push(L.generateMipmaps),T.push(L.mipmapsAutoUpdate),T.push(L.premultiplyAlpha),T.push(L.flipY),T.push(L.unpackAlignment),T.push(L.colorSpace),T.join()}function ce(L,T){let H=n.get(L);if(L.isVideoTexture&&Kt(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&H.__version!==L.version){let te=L.image;if(te===null)et("WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)et("WebGLRenderer: Texture marked for update but image is incomplete");else{xe(H,L,T);return}}else L.isExternalTexture&&(H.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+T)}function De(L,T){let H=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&H.__version!==L.version){xe(H,L,T);return}else L.isExternalTexture&&(H.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+T)}function ke(L,T){let H=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&H.__version!==L.version){xe(H,L,T);return}t.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+T)}function Se(L,T){let H=n.get(L);if(L.version>0&&H.__version!==L.version){$e(H,L,T);return}t.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+T)}let Ke={[vs]:i.REPEAT,[bi]:i.CLAMP_TO_EDGE,[Ms]:i.MIRRORED_REPEAT},Ft={[_n]:i.NEAREST,[ud]:i.NEAREST_MIPMAP_NEAREST,[Lo]:i.NEAREST_MIPMAP_LINEAR,[bn]:i.LINEAR,[vl]:i.LINEAR_MIPMAP_NEAREST,[Qi]:i.LINEAR_MIPMAP_LINEAR},Xe={[md]:i.NEVER,[Lh]:i.ALWAYS,[gd]:i.LESS,[Ph]:i.LEQUAL,[xd]:i.EQUAL,[Ih]:i.GEQUAL,[yd]:i.GREATER,[_d]:i.NOTEQUAL};function Mt(L,T){if(T.type===ri&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===bn||T.magFilter===vl||T.magFilter===Lo||T.magFilter===Qi||T.minFilter===bn||T.minFilter===vl||T.minFilter===Lo||T.minFilter===Qi)&&et("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,Ke[T.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,Ke[T.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,Ke[T.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,Ft[T.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,Ft[T.minFilter]),T.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,Xe[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===_n||T.minFilter!==Lo&&T.minFilter!==Qi||T.type===ri&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let H=e.get("EXT_texture_filter_anisotropic");i.texParameterf(L,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function ie(L,T){let H=!1;L.__webglInit===void 0&&(L.__webglInit=!0,T.addEventListener("dispose",P),A(T));let te=T.source,ne=p.get(te);ne===void 0&&(ne={},p.set(te,ne));let de=D(T);if(de!==L.__cacheKey){ne[de]===void 0&&(ne[de]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,H=!0),ne[de].usedTimes++;let ue=ne[L.__cacheKey];ue!==void 0&&(ne[L.__cacheKey].usedTimes--,ue.usedTimes===0&&N(T)),L.__cacheKey=de,L.__webglTexture=ne[de].texture}return H}function G(L,T,H){return Math.floor(Math.floor(L/H)/T)}function he(L,T,H,te){let de=L.updateRanges;if(de.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,H,te,T.data);else{de.sort((O,ae)=>O.start-ae.start);let ue=0;for(let O=1;O<de.length;O++){let ae=de[ue],re=de[O],Ae=ae.start+ae.count,be=G(re.start,T.width,4),Te=G(ae.start,T.width,4);re.start<=Ae+1&&be===Te&&G(re.start+re.count-1,T.width,4)===be?ae.count=Math.max(ae.count,re.start+re.count-ae.start):(++ue,de[ue]=re)}de.length=ue+1;let ee=t.getParameter(i.UNPACK_ROW_LENGTH),se=t.getParameter(i.UNPACK_SKIP_PIXELS),ye=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let O=0,ae=de.length;O<ae;O++){let re=de[O],Ae=Math.floor(re.start/4),be=Math.ceil(re.count/4),Te=Ae%T.width,qe=Math.floor(Ae/T.width),ft=be,ge=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Te),t.pixelStorei(i.UNPACK_SKIP_ROWS,qe),t.texSubImage2D(i.TEXTURE_2D,0,Te,qe,ft,ge,H,te,T.data)}L.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ee),t.pixelStorei(i.UNPACK_SKIP_PIXELS,se),t.pixelStorei(i.UNPACK_SKIP_ROWS,ye)}}function xe(L,T,H){let te=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(te=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(te=i.TEXTURE_3D);let ne=ie(L,T),de=T.source;t.bindTexture(te,L.__webglTexture,i.TEXTURE0+H);let ue=n.get(de);if(de.version!==ue.__version||ne===!0){if(t.activeTexture(i.TEXTURE0+H),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let ge=vt.getPrimaries(vt.workingColorSpace),Ze=T.colorSpace===ts?null:vt.getPrimaries(T.colorSpace),ct=T.colorSpace===ts||ge===Ze?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ct)}t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let se=w(T.image,!1,s.maxTextureSize);se=He(T,se);let ye=r.convert(T.format,T.colorSpace),O=r.convert(T.type),ae=_(T.internalFormat,ye,O,T.normalized,T.colorSpace,T.isVideoTexture);Mt(te,T);let re,Ae=T.mipmaps,be=T.isVideoTexture!==!0,Te=ue.__version===void 0||ne===!0,qe=de.dataReady,ft=y(T,se);if(T.isDepthTexture)ae=d(T.format===es,T.type),Te&&(be?t.texStorage2D(i.TEXTURE_2D,1,ae,se.width,se.height):t.texImage2D(i.TEXTURE_2D,0,ae,se.width,se.height,0,ye,O,null));else if(T.isDataTexture)if(Ae.length>0){be&&Te&&t.texStorage2D(i.TEXTURE_2D,ft,ae,Ae[0].width,Ae[0].height);for(let ge=0,Ze=Ae.length;ge<Ze;ge++)re=Ae[ge],be?qe&&t.texSubImage2D(i.TEXTURE_2D,ge,0,0,re.width,re.height,ye,O,re.data):t.texImage2D(i.TEXTURE_2D,ge,ae,re.width,re.height,0,ye,O,re.data);T.generateMipmaps=!1}else be?(Te&&t.texStorage2D(i.TEXTURE_2D,ft,ae,se.width,se.height),qe&&he(T,se,ye,O)):t.texImage2D(i.TEXTURE_2D,0,ae,se.width,se.height,0,ye,O,se.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){be&&Te&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ft,ae,Ae[0].width,Ae[0].height,se.depth);for(let ge=0,Ze=Ae.length;ge<Ze;ge++)if(re=Ae[ge],T.format!==yi)if(ye!==null)if(be){if(qe)if(T.layerUpdates.size>0){let ct=kh(re.width,re.height,T.format,T.type);for(let Re of T.layerUpdates){let Nt=re.data.subarray(Re*ct/re.data.BYTES_PER_ELEMENT,(Re+1)*ct/re.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ge,0,0,Re,re.width,re.height,1,ye,Nt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ge,0,0,0,re.width,re.height,se.depth,ye,re.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ge,ae,re.width,re.height,se.depth,0,re.data,0,0);else et("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else be?qe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ge,0,0,0,re.width,re.height,se.depth,ye,O,re.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ge,ae,re.width,re.height,se.depth,0,ye,O,re.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{be&&Te&&t.texStorage2D(i.TEXTURE_2D,ft,ae,Ae[0].width,Ae[0].height);for(let ge=0,Ze=Ae.length;ge<Ze;ge++)re=Ae[ge],T.format!==yi?ye!==null?be?qe&&t.compressedTexSubImage2D(i.TEXTURE_2D,ge,0,0,re.width,re.height,ye,re.data):t.compressedTexImage2D(i.TEXTURE_2D,ge,ae,re.width,re.height,0,re.data):et("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):be?qe&&t.texSubImage2D(i.TEXTURE_2D,ge,0,0,re.width,re.height,ye,O,re.data):t.texImage2D(i.TEXTURE_2D,ge,ae,re.width,re.height,0,ye,O,re.data)}else if(T.isDataArrayTexture)if(be){if(Te&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ft,ae,se.width,se.height,se.depth),qe)if(T.layerUpdates.size>0){let ge=kh(se.width,se.height,T.format,T.type);for(let Ze of T.layerUpdates){let ct=se.data.subarray(Ze*ge/se.data.BYTES_PER_ELEMENT,(Ze+1)*ge/se.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ze,se.width,se.height,1,ye,O,ct)}T.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,ye,O,se.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ae,se.width,se.height,se.depth,0,ye,O,se.data);else if(T.isData3DTexture)be?(Te&&t.texStorage3D(i.TEXTURE_3D,ft,ae,se.width,se.height,se.depth),qe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,ye,O,se.data)):t.texImage3D(i.TEXTURE_3D,0,ae,se.width,se.height,se.depth,0,ye,O,se.data);else if(T.isFramebufferTexture){if(Te)if(be)t.texStorage2D(i.TEXTURE_2D,ft,ae,se.width,se.height);else{let ge=se.width,Ze=se.height;for(let ct=0;ct<ft;ct++)t.texImage2D(i.TEXTURE_2D,ct,ae,ge,Ze,0,ye,O,null),ge>>=1,Ze>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in i){let ge=i.canvas;if(ge.hasAttribute("layoutsubtree")||ge.setAttribute("layoutsubtree","true"),se.parentNode!==ge){ge.appendChild(se),f.add(T),ge.onpaint=Ze=>{let ct=Ze.changedElements;for(let Re of f)ct.includes(Re.image)&&(Re.needsUpdate=!0)},ge.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,se);else{let ct=i.RGBA,Re=i.RGBA,Nt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,ct,Re,Nt,se)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Ae.length>0){if(be&&Te){let ge=Qe(Ae[0]);t.texStorage2D(i.TEXTURE_2D,ft,ae,ge.width,ge.height)}for(let ge=0,Ze=Ae.length;ge<Ze;ge++)re=Ae[ge],be?qe&&t.texSubImage2D(i.TEXTURE_2D,ge,0,0,ye,O,re):t.texImage2D(i.TEXTURE_2D,ge,ae,ye,O,re);T.generateMipmaps=!1}else if(be){if(Te){let ge=Qe(se);t.texStorage2D(i.TEXTURE_2D,ft,ae,ge.width,ge.height)}qe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ye,O,se)}else t.texImage2D(i.TEXTURE_2D,0,ae,ye,O,se);S(T)&&T.mipmapsAutoUpdate===!0&&b(te),ue.__version=de.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function $e(L,T,H){if(T.image.length!==6)return;let te=ie(L,T),ne=T.source;t.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+H);let de=n.get(ne);if(ne.version!==de.__version||te===!0){t.activeTexture(i.TEXTURE0+H);let ue=vt.getPrimaries(vt.workingColorSpace),ee=T.colorSpace===ts?null:vt.getPrimaries(T.colorSpace),se=T.colorSpace===ts||ue===ee?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,se);let ye=T.isCompressedTexture||T.image[0].isCompressedTexture,O=T.image[0]&&T.image[0].isDataTexture,ae=[];for(let Re=0;Re<6;Re++)!ye&&!O?ae[Re]=w(T.image[Re],!0,s.maxCubemapSize):ae[Re]=O?T.image[Re].image:T.image[Re],ae[Re]=He(T,ae[Re]);let re=ae[0],Ae=r.convert(T.format,T.colorSpace),be=r.convert(T.type),Te=_(T.internalFormat,Ae,be,T.normalized,T.colorSpace),qe=T.isVideoTexture!==!0,ft=de.__version===void 0||te===!0,ge=ne.dataReady,Ze=y(T,re);Mt(i.TEXTURE_CUBE_MAP,T);let ct;if(T.isDepthTexture){if(Te=d(T.format===es,T.type),ft)if(qe)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Te,re.width,re.height);else for(let Re=0;Re<6;Re++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,Te,re.width,re.height,0,Ae,be,null)}else if(ye){qe&&ft&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ze,Te,re.width,re.height);for(let Re=0;Re<6;Re++){ct=ae[Re].mipmaps;for(let Nt=0;Nt<ct.length;Nt++){let mn=ct[Nt];T.format!==yi?Ae!==null?qe?ge&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Nt,0,0,mn.width,mn.height,Ae,mn.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Nt,Te,mn.width,mn.height,0,mn.data):et("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):qe?ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Nt,0,0,mn.width,mn.height,Ae,be,mn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Nt,Te,mn.width,mn.height,0,Ae,be,mn.data)}}}else{if(ct=T.mipmaps,qe&&ft){ct.length>0&&Ze++;let Re=Qe(ae[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ze,Te,Re.width,Re.height)}for(let Re=0;Re<6;Re++)if(O){qe?ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,0,0,ae[Re].width,ae[Re].height,Ae,be,ae[Re].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,Te,ae[Re].width,ae[Re].height,0,Ae,be,ae[Re].data);for(let Nt=0;Nt<ct.length;Nt++){let ss=ct[Nt].image[Re].image;qe?ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Nt+1,0,0,ss.width,ss.height,Ae,be,ss.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Nt+1,Te,ss.width,ss.height,0,Ae,be,ss.data)}}else{qe?ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,0,0,Ae,be,ae[Re]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,Te,Ae,be,ae[Re]);for(let Nt=0;Nt<ct.length;Nt++){let mn=ct[Nt];qe?ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Nt+1,0,0,Ae,be,mn.image[Re]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Nt+1,Te,Ae,be,mn.image[Re])}}}S(T)&&T.mipmapsAutoUpdate===!0&&b(i.TEXTURE_CUBE_MAP),de.__version=ne.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function pe(L,T,H,te,ne,de){let ue=r.convert(H.format,H.colorSpace),ee=r.convert(H.type),se=_(H.internalFormat,ue,ee,H.normalized,H.colorSpace),ye=n.get(T),O=n.get(H);if(O.__renderTarget=T,!ye.__hasExternalTextures){let ae=Math.max(1,T.width>>de),re=Math.max(1,T.height>>de);ne===i.TEXTURE_3D||ne===i.TEXTURE_2D_ARRAY?t.texImage3D(ne,de,se,ae,re,T.depth,0,ue,ee,null):t.texImage2D(ne,de,se,ae,re,0,ue,ee,null)}t.bindFramebuffer(i.FRAMEBUFFER,L),we(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,te,ne,O.__webglTexture,0,Pt(T)):(ne===i.TEXTURE_2D||ne>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,te,ne,O.__webglTexture,de),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ye(L,T,H){if(i.bindRenderbuffer(i.RENDERBUFFER,L),T.depthBuffer){let te=T.depthTexture,ne=te&&te.isDepthTexture?te.type:null,de=d(T.stencilBuffer,ne),ue=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;we(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Pt(T),de,T.width,T.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,Pt(T),de,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,de,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ue,i.RENDERBUFFER,L)}else{let te=T.textures;for(let ne=0;ne<te.length;ne++){let de=te[ne],ue=r.convert(de.format,de.colorSpace),ee=r.convert(de.type),se=_(de.internalFormat,ue,ee,de.normalized,de.colorSpace);we(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Pt(T),se,T.width,T.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,Pt(T),se,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,se,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Tt(L,T,H){let te=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,L),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ne=n.get(T.depthTexture);ne.__renderTarget=T;let de=te?T.depthTexture.image[0]:T.depthTexture.image;(!ne.__webglTexture||de.width!==T.width||de.height!==T.height)&&(de.width=T.width,de.height=T.height,T.depthTexture.needsUpdate=!0),te?Se(T.depthTexture,0):ce(T.depthTexture,0);let ue=ne.__webglTexture,ee=Pt(T),se=te?i.TEXTURE_CUBE_MAP_POSITIVE_X+H:i.TEXTURE_2D,ye=T.depthTexture.format===es?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===Yi)we(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ye,se,ue,0,ee):i.framebufferTexture2D(i.FRAMEBUFFER,ye,se,ue,0);else if(T.depthTexture.format===es)we(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ye,se,ue,0,ee):i.framebufferTexture2D(i.FRAMEBUFFER,ye,se,ue,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function gt(L){let T=n.get(L),H=L.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==L.depthTexture){let te=L.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),te){let ne=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,te.removeEventListener("dispose",ne)};te.addEventListener("dispose",ne),T.__depthDisposeCallback=ne}T.__boundDepthTexture=te}if(L.depthTexture&&!T.__autoAllocateDepthBuffer)if(H)for(let te=0;te<6;te++)Tt(T.__webglFramebuffer[te],L,te);else L.texture.mipmaps.length>0?Tt(T.__webglFramebuffer[0],L,0):Tt(T.__webglFramebuffer,L,0);else if(H){T.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[te]),T.__webglDepthbuffer[te]===void 0)T.__webglDepthbuffer[te]=i.createRenderbuffer(),Ye(T.__webglDepthbuffer[te],L,!1);else{let ne=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,de=T.__webglDepthbuffer[te];i.bindRenderbuffer(i.RENDERBUFFER,de),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,de)}}else if(L.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),Ye(T.__webglDepthbuffer,L,!1);else{let ne=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,de=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,de),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,de)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function qt(L,T,H){let te=n.get(L);T!==void 0&&pe(te.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&gt(L)}function Dn(L){let T=L.texture,H=n.get(L),te=n.get(T);L.addEventListener("dispose",I),A(L);let ne=L.textures,de=L.isWebGLCubeRenderTarget===!0,ue=ne.length>1;if(ue||(te.__webglTexture===void 0&&(te.__webglTexture=i.createTexture()),te.__version=T.version,o.memory.textures++),de){H.__webglFramebuffer=[];for(let ee=0;ee<6;ee++)if(T.mipmaps.length>0){H.__webglFramebuffer[ee]=[];for(let se=0;se<T.mipmaps.length;se++)H.__webglFramebuffer[ee][se]=i.createFramebuffer()}else H.__webglFramebuffer[ee]=i.createFramebuffer()}else{if(T.mipmaps.length>0){H.__webglFramebuffer=[];for(let ee=0;ee<T.mipmaps.length;ee++)H.__webglFramebuffer[ee]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(ue)for(let ee=0,se=ne.length;ee<se;ee++){let ye=n.get(ne[ee]);ye.__webglTexture===void 0&&(ye.__webglTexture=i.createTexture(),o.memory.textures++)}if(L.samples>0&&we(L)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let ee=0;ee<ne.length;ee++){let se=ne[ee];H.__webglColorRenderbuffer[ee]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[ee]);let ye=r.convert(se.format,se.colorSpace),O=r.convert(se.type),ae=_(se.internalFormat,ye,O,se.normalized,se.colorSpace,L.isXRRenderTarget===!0),re=Pt(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,re,ae,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ee,i.RENDERBUFFER,H.__webglColorRenderbuffer[ee])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),Ye(H.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(de){t.bindTexture(i.TEXTURE_CUBE_MAP,te.__webglTexture),Mt(i.TEXTURE_CUBE_MAP,T);for(let ee=0;ee<6;ee++)if(T.mipmaps.length>0)for(let se=0;se<T.mipmaps.length;se++)pe(H.__webglFramebuffer[ee][se],L,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,se);else pe(H.__webglFramebuffer[ee],L,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0);S(T)?b(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(ue){for(let ee=0,se=ne.length;ee<se;ee++){let ye=ne[ee],O=n.get(ye),ae=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ae=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ae,O.__webglTexture),Mt(ae,ye),pe(H.__webglFramebuffer,L,ye,i.COLOR_ATTACHMENT0+ee,ae,0),S(ye)&&b(ae)}t.unbindTexture()}else{let ee=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ee=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ee,te.__webglTexture),Mt(ee,T),T.mipmaps.length>0)for(let se=0;se<T.mipmaps.length;se++)pe(H.__webglFramebuffer[se],L,T,i.COLOR_ATTACHMENT0,ee,se);else pe(H.__webglFramebuffer,L,T,i.COLOR_ATTACHMENT0,ee,0);S(T)?b(ee):T.mipmaps.length>0&&i.texParameteri(ee,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}L.depthBuffer&&gt(L)}function q(L){let T=L.textures;for(let H=0,te=T.length;H<te;H++){let ne=T[H];if(S(ne)&&ne.mipmapsAutoUpdate===!0){let de=M(L),ue=n.get(ne).__webglTexture;t.bindTexture(de,ue),b(de),t.unbindTexture()}}}let pn=[];function kt(L){if(L.samples>0){if(we(L)===!1){let T=L.textures,H=L.width,te=L.height,ne=i.COLOR_BUFFER_BIT,de=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=n.get(L),ee=T.length>1;if(ee)for(let ye=0;ye<T.length;ye++)t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ue.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ue.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ue.__webglFramebuffer);for(let ye=0;ye<T.length;ye++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(ne|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(ne|=i.STENCIL_BUFFER_BIT)),ee){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ue.__webglColorRenderbuffer[ye]);let O=n.get(T[ye]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,O,0)}i.blitFramebuffer(0,0,H,te,0,0,H,te,ne,i.NEAREST),l===!0&&(pn.length=0,pn.push(i.COLOR_ATTACHMENT0+ye),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&pn.push(de),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,pn))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ee)for(let ye=0;ye<T.length;ye++){t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.RENDERBUFFER,ue.__webglColorRenderbuffer[ye]);let O=n.get(T[ye]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.TEXTURE_2D,O,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ue.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){let T=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function Pt(L){return Math.min(s.maxSamples,L.samples)}function we(L){let T=n.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Kt(L){let T=o.render.frame;h.get(L)!==T&&(h.set(L,T),L.update())}function He(L,T){let H=L.colorSpace,te=L.format,ne=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||H!==po&&H!==ts&&(vt.getTransfer(H)===Dt?(te!==yi||ne!==Xn)&&et("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):nt("WebGLTextures: Unsupported texture color space:",H)),T}function Qe(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=Le,this.resetTextureUnits=K,this.getTextureUnits=$,this.setTextureUnits=me,this.setTexture2D=ce,this.setTexture2DArray=De,this.setTexture3D=ke,this.setTextureCube=Se,this.rebindTextures=qt,this.setupRenderTarget=Dn,this.updateRenderTargetMipmap=q,this.updateMultisampleRenderTarget=kt,this.setupDepthRenderbuffer=gt,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=we,this.dispose=B}function By(i,e){function t(n,s=ts){let r,o=vt.getTransfer(s);if(n===Xn)return i.UNSIGNED_BYTE;if(n===bl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Sl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ah)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Eh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===wh)return i.BYTE;if(n===Th)return i.SHORT;if(n===Zr)return i.UNSIGNED_SHORT;if(n===Ml)return i.INT;if(n===gi)return i.UNSIGNED_INT;if(n===ri)return i.FLOAT;if(n===xi)return i.HALF_FLOAT;if(n===Ch)return i.ALPHA;if(n===Rh)return i.RGB;if(n===yi)return i.RGBA;if(n===Yi)return i.DEPTH_COMPONENT;if(n===es)return i.DEPTH_STENCIL;if(n===Jr)return i.RED;if(n===wl)return i.RED_INTEGER;if(n===Rs)return i.RG;if(n===Tl)return i.RG_INTEGER;if(n===Al)return i.RGBA_INTEGER;if(n===Do||n===No||n===Uo||n===Fo)if(o===Dt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Do)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===No)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Do)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===No)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Uo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Fo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===El||n===Cl||n===Rl||n===Pl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===El)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Cl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Rl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Pl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Il||n===Ll||n===Dl||n===Nl||n===Ul||n===zo||n===Fl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Il||n===Ll)return o===Dt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Dl)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Nl)return r.COMPRESSED_R11_EAC;if(n===Ul)return r.COMPRESSED_SIGNED_R11_EAC;if(n===zo)return r.COMPRESSED_RG11_EAC;if(n===Fl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===zl||n===Ol||n===kl||n===Bl||n===Gl||n===Vl||n===Hl||n===Wl||n===Xl||n===ql||n===Yl||n===Zl||n===Jl||n===Kl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===zl)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ol)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===kl)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Bl)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Gl)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Vl)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Hl)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Wl)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Xl)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ql)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Yl)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Zl)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Jl)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Kl)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===jl||n===$l||n===Ql)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===jl)return o===Dt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===$l)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ql)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ec||n===tc||n===Oo||n===nc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===ec)return r.COMPRESSED_RED_RGTC1_EXT;if(n===tc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Oo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===nc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===js?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Gy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Vy=`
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

}`,Qh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new wo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new hn({vertexShader:Gy,fragmentShader:Vy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Rt(new Bn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},eu=class extends Si{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,u=null,p=null,x=null,v=typeof XRWebGLBinding<"u",m=new Qh,g={},w=t.getContextAttributes(),S=null,b=null,M=[],_=[],d=new ht,y=null,A=null,E=new yn;E.viewport=new Wt;let P=new yn;P.viewport=new Wt;let I=[E,P],U=new ml,R=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(D){let ce=M[D];return ce===void 0&&(ce=new Nr,M[D]=ce),ce.getTargetRaySpace()},this.getControllerGrip=function(D){let ce=M[D];return ce===void 0&&(ce=new Nr,M[D]=ce),ce.getGripSpace()},this.getHand=function(D){let ce=M[D];return ce===void 0&&(ce=new Nr,M[D]=ce),ce.getHandSpace()};function z(D){let ce=_.indexOf(D.inputSource);if(ce===-1)return;let De=M[ce];De!==void 0&&(De.update(D.inputSource,D.frame,c||o),De.dispatchEvent({type:D.type,data:D.inputSource}))}function N(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",W);for(let D=0;D<M.length;D++){let ce=_[D];ce!==null&&(_[D]=null,M[D].disconnect(ce))}R=null,B=null,m.reset();for(let D in g)delete g[D];if(e.setRenderTarget(S),p=null,u=null,f=null,s=null,b=null,Le.stop(),n.isPresenting=!1,e.setPixelRatio(y),e.setSize(d.width,d.height,!1),A!==null){let D=A.camera;D.fov=A.fov,D.zoom=A.zoom,D.updateProjectionMatrix(),A=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(D){r=D,n.isPresenting===!0&&et("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(D){a=D,n.isPresenting===!0&&et("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(D){c=D},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(D){if(s=D,s!==null){if(S=e.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",N),s.addEventListener("inputsourceschange",W),w.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(d),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let De=null,ke=null,Se=null;w.depth&&(Se=w.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,De=w.stencil?es:Yi,ke=w.stencil?js:gi);let Ke={colorFormat:t.RGBA8,depthFormat:Se,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Ke),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),b=new kn(u.textureWidth,u.textureHeight,{format:yi,type:Xn,depthTexture:new ji(u.textureWidth,u.textureHeight,ke,void 0,void 0,void 0,void 0,void 0,void 0,De),stencilBuffer:w.stencil,colorSpace:e.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let De={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,De),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),b=new kn(p.framebufferWidth,p.framebufferHeight,{format:yi,type:Xn,colorSpace:e.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Le.setContext(s),Le.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function W(D){for(let ce=0;ce<D.removed.length;ce++){let De=D.removed[ce],ke=_.indexOf(De);ke>=0&&(_[ke]=null,M[ke].disconnect(De))}for(let ce=0;ce<D.added.length;ce++){let De=D.added[ce],ke=_.indexOf(De);if(ke===-1){for(let Ke=0;Ke<M.length;Ke++)if(Ke>=_.length){_.push(De),ke=Ke;break}else if(_[Ke]===null){_[Ke]=De,ke=Ke;break}if(ke===-1)break}let Se=M[ke];Se&&Se.connect(De)}}function F(D,ce){ce===null?D.matrixWorld.copy(D.matrix):D.matrixWorld.multiplyMatrices(ce.matrixWorld,D.matrix),D.matrixWorldInverse.copy(D.matrixWorld).invert()}this.updateCamera=function(D){if(s===null)return;let ce=D.near,De=D.far;m.texture!==null&&(m.depthNear>0&&(ce=m.depthNear),m.depthFar>0&&(De=m.depthFar)),U.near=P.near=E.near=ce,U.far=P.far=E.far=De,(R!==U.near||B!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),R=U.near,B=U.far),U.layers.mask=D.layers.mask|6,E.layers.mask=U.layers.mask&-5,P.layers.mask=U.layers.mask&-3;let ke=D.parent,Se=U.cameras;F(U,ke);for(let Ke=0;Ke<Se.length;Ke++)F(Se[Ke],ke);U.projectionMatrix.copy(E.projectionMatrix),U.projectionMatrixInverse.copy(E.projectionMatrixInverse),A===null&&D.isPerspectiveCamera&&(A={camera:D,fov:D.fov,zoom:D.zoom}),K(D,U,ke)};function K(D,ce,De){De===null?D.matrix.copy(ce.matrixWorld):(D.matrix.copy(De.matrixWorld),D.matrix.invert(),D.matrix.multiply(ce.matrixWorld)),D.matrix.decompose(D.position,D.quaternion,D.scale),D.updateMatrixWorld(!0),D.projectionMatrix.copy(ce.projectionMatrix),D.projectionMatrixInverse.copy(ce.projectionMatrixInverse),D.isPerspectiveCamera&&(D.fov=Ka*2*Math.atan(1/D.projectionMatrix.elements[5]),D.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(D){l=D,u!==null&&(u.fixedFoveation=D),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=D)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(U)},this.getCameraTexture=function(D){return g[D]};let $=null;function me(D,ce){if(h=ce.getViewerPose(c||o),x=ce,h!==null){let De=h.views;p!==null&&(e.setRenderTargetFramebuffer(b,p.framebuffer),e.setRenderTarget(b));let ke=!1;De.length!==U.cameras.length&&(U.cameras.length=0,ke=!0);for(let Xe=0;Xe<De.length;Xe++){let Mt=De[Xe],ie=null;if(p!==null)ie=p.getViewport(Mt);else{let he=f.getViewSubImage(u,Mt);ie=he.viewport,Xe===0&&(e.setRenderTargetTextures(b,he.colorTexture,he.depthStencilTexture),e.setRenderTarget(b))}let G=I[Xe];G===void 0&&(G=new yn,G.layers.enable(Xe),G.viewport=new Wt,I[Xe]=G),G.matrix.fromArray(Mt.transform.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale),G.projectionMatrix.fromArray(Mt.projectionMatrix),G.projectionMatrixInverse.copy(G.projectionMatrix).invert(),G.viewport.set(ie.x,ie.y,ie.width,ie.height),Xe===0&&(U.matrix.copy(G.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),ke===!0&&U.cameras.push(G)}let Se=s.enabledFeatures;if(Se&&Se.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){f=n.getBinding();let Xe=f.getDepthInformation(De[0]);Xe&&Xe.isValid&&Xe.texture&&m.init(Xe,s.renderState)}if(Se&&Se.includes("camera-access")&&v){e.state.unbindTexture(),f=n.getBinding();for(let Xe=0;Xe<De.length;Xe++){let Mt=De[Xe].camera;if(Mt){let ie=g[Mt];ie||(ie=new wo,g[Mt]=ie);let G=f.getCameraImage(Mt);ie.sourceTexture=G}}}}for(let De=0;De<M.length;De++){let ke=_[De],Se=M[De];ke!==null&&Se!==void 0&&Se.update(ke,ce,c||o)}$&&$(D,ce),ce.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ce}),x=null}let Le=new jd;Le.setAnimationLoop(me),this.setAnimationLoop=function(D){$=D},this.dispose=function(){}}},Hy=new zt,ap=new it;ap.set(-1,0,0,0,1,0,0,0,1);function Wy(i,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Fh(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,w,S,b){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),f(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),u(m,g),g.isMeshPhysicalMaterial&&p(m,g,b)):g.isMeshMatcapMaterial?(r(m,g),x(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),v(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,w,S):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Sn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Sn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let w=e.get(g),S=w.envMap,b=w.envMapRotation;S&&(m.envMap.value=S,m.envMapRotation.value.setFromMatrix4(Hy.makeRotationFromEuler(b)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(ap),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,w,S){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*w,m.scale.value=S*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function f(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function u(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function p(m,g,w){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Sn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,g){g.matcap&&(m.matcap.value=g.matcap)}function v(m,g){let w=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Xy(i,e,t,n){let s={},r={};function o(w,S){let b=S.program;n.uniformBlockBinding(w,b,s[w.id])}function a(w,S){let b=s[w.id];b===void 0&&(x(w),b=l(w),s[w.id]=b,w.addEventListener("dispose",m));let M=S.program;n.updateUBOMapping(w,M);let _=e.render.frame;r[w.id]!==_&&(c(w),r[w.id]=_)}function l(w){let S=i.createBuffer(),b=w.__size,M=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,b,M),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function c(w){let S=s[w.id],b=w.uniforms,M=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let _=0,d=b.length;_<d;_++){let y=b[_];if(Array.isArray(y))for(let A=0,E=y.length;A<E;A++)h(y[A],_,A,M);else h(y,_,0,M)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(w,S,b,M){if(u(w,S,b,M)===!0){let _=w.__offset,d=w.value;if(Array.isArray(d)){let y=0;for(let A=0;A<d.length;A++){let E=d[A],P=v(E,!0);f(E,w.__data,y),y+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else f(d,w.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,_,w.__data)}}function f(w,S,b){typeof w=="number"||typeof w=="boolean"?S[b]=w:w.isMatrix3?(S[b]=w.elements[0],S[b+1]=w.elements[1],S[b+2]=w.elements[2],S[b+3]=0,S[b+4]=w.elements[3],S[b+5]=w.elements[4],S[b+6]=w.elements[5],S[b+7]=0,S[b+8]=w.elements[6],S[b+9]=w.elements[7],S[b+10]=w.elements[8],S[b+11]=0):ArrayBuffer.isView(w)?S.set(w.subarray(0,S.length-b),b):w.toArray(S,b)}function u(w,S,b,M){let _=w.value,d=S+"_"+b;if(Array.isArray(_)){M[d]===void 0&&(M[d]=[]);let y=M[d],A=!1;for(let E=0;E<_.length;E++)p(_[E],y,E)===!0&&(A=!0);return A}return p(_,M,d)}function p(w,S,b){if(S[b]===void 0)return typeof w=="number"||typeof w=="boolean"?S[b]=w:ArrayBuffer.isView(w)?S[b]=w.slice():S[b]=w.clone(),!0;{let M=S[b];if(typeof w=="number"||typeof w=="boolean"){if(M!==w)return S[b]=w,!0}else{if(ArrayBuffer.isView(w))return!0;if(M.equals(w)===!1)return M.copy(w),!0}}return!1}function x(w){let S=w.uniforms,b=0,M=16;for(let d=0,y=S.length;d<y;d++){let A=Array.isArray(S[d])?S[d]:[S[d]];for(let E=0,P=A.length;E<P;E++){let I=A[E],U=Array.isArray(I.value)?I.value:[I.value],R=Array.isArray(S[d])||Array.isArray(I.value),B=b;for(let N=0,W=U.length;N<W;N++){let F=U[N],K=v(F,R),$=b%M,me=$%K.boundary,Le=$+me;b+=me,Le!==0&&M-Le<K.storage&&(b+=M-Le),N===0&&(B=b),b+=K.storage}let z=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new z((b-B)/Float32Array.BYTES_PER_ELEMENT),I.__offset=B}}let _=b%M;return _>0&&(b+=M-_),w.__size=b,w.__cache={},this}function v(w,S){let b={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(b.boundary=4,b.storage=4):w.isVector2?(b.boundary=8,b.storage=8):w.isVector3||w.isColor?(b.boundary=16,b.storage=12):w.isVector4?(b.boundary=16,b.storage=16):w.isMatrix3?(b.boundary=16,b.storage=48):w.isMatrix4?(b.boundary=16,b.storage=64):w.isTexture?et("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(w)?(b.boundary=16,b.storage=w.byteLength):et("WebGLRenderer: Unsupported uniform value type.",w),S===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function m(w){let S=w.target;S.removeEventListener("dispose",m),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function g(){for(let w in s)i.deleteBuffer(s[w]);s={},r={}}return{bind:o,update:a,dispose:g}}var qy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ci=null;function Yy(){return Ci===null&&(Ci=new Vs(qy,16,16,Rs,xi),Ci.name="DFG_LUT",Ci.minFilter=bn,Ci.magFilter=bn,Ci.wrapS=bi,Ci.wrapT=bi,Ci.generateMipmaps=!1,Ci.needsUpdate=!0),Ci}var ac=class{constructor(e={}){let{canvas:t=Md(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:p=Xn}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=o;let v=p,m=new Set([Al,Tl,wl]),g=new Set([Xn,gi,Zr,js,bl,Sl]),w=new Uint32Array(4),S=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[]},M=null,_=null,d=[],y=[],A=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ei,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,P=!1,I=null,U=null,R=null,B=null;this._outputColorSpace=jt;let z=0,N=0,W=null,F=-1,K=null,$=new Wt,me=new Wt,Le=null,D=new tt(0),ce=0,De=t.width,ke=t.height,Se=1,Ke=null,Ft=null,Xe=new Wt(0,0,De,ke),Mt=new Wt(0,0,De,ke),ie=!1,G=new bs,he=new el,xe=!1,$e=!1,pe=new zt,Ye=new Y,Tt=new Wt,gt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},qt=!1;function Dn(){return W===null?Se:1}let q=n;function pn(C,V){return t.getContext(C,V)}let kt,Pt,we,Kt,He,Qe,L,T,H,te,ne,de,ue,ee,se,ye,O,ae,re,Ae,be,Te,qe;try{let C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Ze,!1),t.addEventListener("webglcontextrestored",ct,!1),t.addEventListener("webglcontextcreationerror",Re,!1),q===null){let V="webgl2";if(q=pn(V,C),q===null)throw pn(V)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ft()}catch(C){throw t.removeEventListener("webglcontextlost",Ze,!1),t.removeEventListener("webglcontextrestored",ct,!1),t.removeEventListener("webglcontextcreationerror",Re,!1),nt("WebGLRenderer: "+C.message),C}function ft(){kt=new s1(q),kt.init(),be=new By(q,kt),Pt=new Yx(q,kt,e,be),we=new Oy(q,kt),Pt.reversedDepthBuffer&&u&&we.buffers.depth.setReversed(!0),U=q.createFramebuffer(),R=q.createFramebuffer(),B=q.createFramebuffer(),Kt=new a1(q),He=new wy,Qe=new ky(q,kt,we,He,Pt,be,Kt),L=new i1(E),T=new c0(q),Te=new Xx(q,T),H=new r1(q,T,Kt,Te),te=new c1(q,H,T,Te,Kt),ae=new l1(q,Pt,Qe),se=new Zx(He),ne=new Sy(E,L,kt,Pt,Te,se),de=new Wy(E,He),ue=new Ay,ee=new Ly(kt),O=new Wx(E,L,we,te,x,l),ye=new zy(E,te,Pt),qe=new Xy(q,Kt,Pt,we),re=new qx(q,kt,Kt),Ae=new o1(q,kt,Kt),Kt.programs=ne.programs,E.capabilities=Pt,E.extensions=kt,E.properties=He,E.renderLists=ue,E.shadowMap=ye,E.state=we,E.info=Kt}v!==Xn&&(A=new u1(v,t.width,t.height,a,s,r));let ge=new eu(E,q);this.xr=ge,this.getContext=function(){return q},this.getContextAttributes=function(){return q.getContextAttributes()},this.forceContextLoss=function(){let C=kt.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=kt.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return Se},this.setPixelRatio=function(C){C!==void 0&&(Se=C,this.setSize(De,ke,!1))},this.getSize=function(C){return C.set(De,ke)},this.setSize=function(C,V,Q=!0){if(ge.isPresenting){et("WebGLRenderer: Can't change size while VR device is presenting.");return}De=C,ke=V,t.width=Math.floor(C*Se),t.height=Math.floor(V*Se),Q===!0&&(t.style.width=C+"px",t.style.height=V+"px"),A!==null&&A.setSize(t.width,t.height),this.setViewport(0,0,C,V)},this.getDrawingBufferSize=function(C){return C.set(De*Se,ke*Se).floor()},this.setDrawingBufferSize=function(C,V,Q){De=C,ke=V,Se=Q,t.width=Math.floor(C*Q),t.height=Math.floor(V*Q),this.setViewport(0,0,C,V)},this.setEffects=function(C){if(v===Xn){nt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let V=0;V<C.length;V++)if(C[V].isOutputPass===!0){et("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy($)},this.getViewport=function(C){return C.copy(Xe)},this.setViewport=function(C,V,Q,Z){C.isVector4?Xe.set(C.x,C.y,C.z,C.w):Xe.set(C,V,Q,Z),we.viewport($.copy(Xe).multiplyScalar(Dn()).round())},this.getScissor=function(C){return C.copy(Mt)},this.setScissor=function(C,V,Q,Z){C.isVector4?Mt.set(C.x,C.y,C.z,C.w):Mt.set(C,V,Q,Z),we.scissor(me.copy(Mt).multiplyScalar(Dn()).round())},this.getScissorTest=function(){return ie},this.setScissorTest=function(C){we.setScissorTest(ie=C)},this.setOpaqueSort=function(C){Ke=C},this.setTransparentSort=function(C){Ft=C},this.getClearColor=function(C){return C.copy(O.getClearColor())},this.setClearColor=function(){O.setClearColor(...arguments)},this.getClearAlpha=function(){return O.getClearAlpha()},this.setClearAlpha=function(){O.setClearAlpha(...arguments)},this.clear=function(C=!0,V=!0,Q=!0){let Z=0;if(C){let J=!1;if(W!==null){let Ce=W.texture.format;J=m.has(Ce)}if(J){let Ce=W.texture.type,Ue=g.has(Ce),Ee=O.getClearColor(),Ie=O.getClearAlpha(),Be=Ee.r,st=Ee.g,yt=Ee.b;Ue?(w[0]=Be,w[1]=st,w[2]=yt,w[3]=Ie,q.clearBufferuiv(q.COLOR,0,w)):(S[0]=Be,S[1]=st,S[2]=yt,S[3]=Ie,q.clearBufferiv(q.COLOR,0,S))}else Z|=q.COLOR_BUFFER_BIT}V&&(Z|=q.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Q&&(Z|=q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z!==0&&q.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),I=C},this.dispose=function(){t.removeEventListener("webglcontextlost",Ze,!1),t.removeEventListener("webglcontextrestored",ct,!1),t.removeEventListener("webglcontextcreationerror",Re,!1),O.dispose(),ue.dispose(),ee.dispose(),Qe.dispose(),He.dispose(),L.dispose(),te.dispose(),H.dispose(),Te.dispose(),qe.dispose(),ne.dispose(),ge.dispose(),ge.removeEventListener("sessionstart",fu),ge.removeEventListener("sessionend",du),Ds.stop()};function Ze(C){C.preventDefault(),Nh("WebGLRenderer: Context Lost."),P=!0}function ct(){Nh("WebGLRenderer: Context Restored."),P=!1;let C=Kt.autoReset,V=ye.enabled,Q=ye.autoUpdate,Z=ye.needsUpdate,J=ye.type;ft(),Kt.autoReset=C,ye.enabled=V,ye.autoUpdate=Q,ye.needsUpdate=Z,ye.type=J}function Re(C){nt("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Nt(C){let V=C.target;V.removeEventListener("dispose",Nt),mn(V)}function mn(C){ss(C),He.remove(C)}function ss(C){let V=He.get(C).programs;V!==void 0&&(V.forEach(function(Q){ne.releaseProgram(Q)}),C.isShaderMaterial&&ne.releaseShaderCache(C))}this.renderBufferDirect=function(C,V,Q,Z,J,Ce){V===null&&(V=gt);let Ue=J.isMesh&&J.matrixWorld.determinantAffine()<0,Ee=Vp(C,V,Q,Z,J);we.setMaterial(Z,Ue);let Ie=Q.index,Be=1;if(Z.wireframe===!0){if(Ie=H.getWireframeAttribute(Q),Ie===void 0)return;Be=2}let st=Q.drawRange,yt=Q.attributes.position,Fe=st.start*Be,_t=(st.start+st.count)*Be;Ce!==null&&(Fe=Math.max(Fe,Ce.start*Be),_t=Math.min(_t,(Ce.start+Ce.count)*Be)),Ie!==null?(Fe=Math.max(Fe,0),_t=Math.min(_t,Ie.count)):yt!=null&&(Fe=Math.max(Fe,0),_t=Math.min(_t,yt.count));let en=_t-Fe;if(en<0||en===1/0)return;Te.setup(J,Z,Ee,Q,Ie);let Gt,Bt=re;if(Ie!==null&&(Gt=T.get(Ie),Bt=Ae,Bt.setIndex(Gt)),J.isMesh)Z.wireframe===!0?(we.setLineWidth(Z.wireframeLinewidth*Dn()),Bt.setMode(q.LINES)):Bt.setMode(q.TRIANGLES);else if(J.isLine){let Tn=Z.linewidth;Tn===void 0&&(Tn=1),we.setLineWidth(Tn*Dn()),J.isLineSegments?Bt.setMode(q.LINES):J.isLineLoop?Bt.setMode(q.LINE_LOOP):Bt.setMode(q.LINE_STRIP)}else J.isPoints?Bt.setMode(q.POINTS):J.isSprite&&Bt.setMode(q.TRIANGLES);if(J.isBatchedMesh)if(kt.get("WEBGL_multi_draw"))Bt.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let Tn=J._multiDrawStarts,ze=J._multiDrawCounts,Nn=J._multiDrawCount,It=Ie?T.get(Ie).bytesPerElement:1,Ns=He.get(Z).currentProgram.getUniforms();for(let An=0;An<Nn;An++)Ns.setValue(q,"_gl_DrawID",An),Bt.render(Tn[An]/It,ze[An])}else if(J.isInstancedMesh)Bt.renderInstances(Fe,en,J.count);else if(Q.isInstancedBufferGeometry){let Tn=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,ze=Math.min(Q.instanceCount,Tn);Bt.renderInstances(Fe,en,ze)}else Bt.render(Fe,en)};function uu(C,V,Q,Z){I!==null&&C.isNodeMaterial&&I.setObject(Z,C),xe===!0&&se.setState(C,Q,!1),C.transparent===!0&&C.side===rn&&C.forceSinglePass===!1?(C.side=Sn,C.needsUpdate=!0,to(C,V,Z),C.side=Cs,C.needsUpdate=!0,to(C,V,Z),C.side=rn):to(C,V,Z)}this.compile=function(C,V,Q=null){Q===null&&(Q=C),I!==null&&I.renderStart(C,V,Q),_=ee.get(Q),_.init(V),y.push(_),Q.traverseVisible(function(J){J.isLight&&J.layers.test(V.layers)&&(_.pushLight(J),J.castShadow&&_.pushShadow(J))}),C!==Q&&C.traverseVisible(function(J){J.isLight&&J.layers.test(V.layers)&&(_.pushLight(J),J.castShadow&&_.pushShadow(J))}),_.setupLights(),I!==null&&I.updateLights(_.state.lightsArray),$e=this.localClippingEnabled,xe=se.init(this.clippingPlanes,$e),xe===!0&&se.setGlobalState(this.clippingPlanes,V),I!==null&&ye.render(_.state.shadowsArray,Q,V);let Z=new Set;return C.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let Ce=J.material;if(Ce)if(Array.isArray(Ce))for(let Ue=0;Ue<Ce.length;Ue++){let Ee=Ce[Ue];uu(Ee,Q,V,J),Z.add(Ee)}else uu(Ce,Q,V,J),Z.add(Ce)}),_=y.pop(),I!==null&&I.renderEnd(),Z},this.compileAsync=function(C,V,Q=null){let Z=this.compile(C,V,Q);return new Promise(J=>{function Ce(){if(Z.forEach(function(Ue){let Ie=He.get(Ue).currentProgram;(Ie===void 0||Ie.isReady())&&Z.delete(Ue)}),Z.size===0){J(C);return}setTimeout(Ce,10)}kt.get("KHR_parallel_shader_compile")!==null?Ce():setTimeout(Ce,10)})};let bc=null;function Bp(C){bc&&bc(C)}function fu(){Ds.stop()}function du(){Ds.start()}let Ds=new jd;Ds.setAnimationLoop(Bp),typeof self<"u"&&Ds.setContext(self),this.setAnimationLoop=function(C){bc=C,ge.setAnimationLoop(C),C===null?Ds.stop():Ds.start()},ge.addEventListener("sessionstart",fu),ge.addEventListener("sessionend",du),this.render=function(C,V){if(V!==void 0&&V.isCamera!==!0){nt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;I!==null&&I.renderStart(C,V);let Q=ge.enabled===!0&&ge.isPresenting===!0,Z=A!==null&&(W===null||Q)&&A.begin(E,W);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),ge.enabled===!0&&ge.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(ge.cameraAutoUpdate===!0&&ge.updateCamera(V),V=ge.getCamera()),C.isScene===!0&&C.onBeforeRender(E,C,V,W),_=ee.get(C,y.length),_.init(V),_.state.textureUnits=Qe.getTextureUnits(),y.push(_),pe.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),V.isArrayCamera?he.setFromArrayCamera(V):G.setFromProjectionMatrix(pe,ii,V.reversedDepth),$e=this.localClippingEnabled,xe=se.init(this.clippingPlanes,$e),M=ue.get(C,d.length),M.init(),d.push(M),this.info.render.frame++,ge.enabled===!0&&ge.isPresenting===!0){let Ue=E.xr.getDepthSensingMesh();Ue!==null&&Sc(Ue,V,-1/0,E.sortObjects)}Sc(C,V,0,E.sortObjects),M.finish(),I!==null&&I.updateLights(_.state.lightsArray),E.sortObjects===!0&&M.sort(Ke,Ft),qt=ge.enabled===!1||ge.isPresenting===!1||ge.hasDepthSensing()===!1,qt&&O.addToRenderList(M,C),this.info.autoReset===!0&&this.info.reset(),xe===!0&&se.beginShadows();let J=_.state.shadowsArray;if(ye.render(J,C,V),xe===!0&&se.endShadows(),(Z&&A.hasRenderPass())===!1){let Ue=M.opaque,Ee=M.transmissive;if(_.setupLights(),V.isArrayCamera){let Ie=V.cameras;if(Ee.length>0)for(let Be=0,st=Ie.length;Be<st;Be++){let yt=Ie[Be];mu(Ue,Ee,C,yt)}qt&&O.render(C);for(let Be=0,st=Ie.length;Be<st;Be++){let yt=Ie[Be];pu(M,C,yt,yt.viewport)}}else Ee.length>0&&mu(Ue,Ee,C,V),qt&&O.render(C),pu(M,C,V)}W!==null&&N===0&&(Qe.updateMultisampleRenderTarget(W),Qe.updateRenderTargetMipmap(W)),Z&&A.end(E),C.isScene===!0&&C.onAfterRender(E,C,V),Te.resetDefaultState(),F=-1,K=null,y.pop(),y.length>0?(_=y[y.length-1],Qe.setTextureUnits(_.state.textureUnits),xe===!0&&se.setGlobalState(E.clippingPlanes,_.state.camera)):_=null,d.pop(),d.length>0?M=d[d.length-1]:M=null,I!==null&&I.renderEnd()};function Sc(C,V,Q,Z){if(C.visible===!1)return;if(C.layers.test(V.layers)){if(C.isGroup)Q=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(V);else if(C.isLight)_.pushLight(C),C.castShadow&&_.pushShadow(C);else if(C.isSprite){let Ue=V.isArrayCamera?he:G;if(!C.frustumCulled||C.intersectsFrustum(Ue)){Z&&Tt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(pe);let Ee=te.update(C),Ie=C.material;Ie.visible&&M.push(C,Ee,Ie,Q,Tt.z,null,V)}}else if(C.isMesh||C.isLine||C.isPoints){let Ue=V.isArrayCamera?he:G;if(!C.frustumCulled||C.intersectsFrustum(Ue)){let Ee=te.update(C),Ie=C.material;if(Z&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Tt.copy(C.boundingSphere.center)):(Ee.boundingSphere===null&&Ee.computeBoundingSphere(),Tt.copy(Ee.boundingSphere.center)),Tt.applyMatrix4(C.matrixWorld).applyMatrix4(pe)),Array.isArray(Ie)){let Be=Ee.groups;for(let st=0,yt=Be.length;st<yt;st++){let Fe=Be[st],_t=Ie[Fe.materialIndex];_t&&_t.visible&&M.push(C,Ee,_t,Q,Tt.z,Fe,V)}}else Ie.visible&&M.push(C,Ee,Ie,Q,Tt.z,null,V)}}}let Ce=C.children;for(let Ue=0,Ee=Ce.length;Ue<Ee;Ue++)Sc(Ce[Ue],V,Q,Z)}function pu(C,V,Q,Z){let{opaque:J,transmissive:Ce,transparent:Ue}=C;_.setupLightsView(Q),xe===!0&&se.setGlobalState(E.clippingPlanes,Q),Z&&we.viewport($.copy(Z)),J.length>0&&ia(J,V,Q),Ce.length>0&&ia(Ce,V,Q),Ue.length>0&&ia(Ue,V,Q),we.buffers.depth.setTest(!0),we.buffers.depth.setMask(!0),we.buffers.color.setMask(!0),we.setPolygonOffset(!1)}function mu(C,V,Q,Z){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;if(_.state.transmissionRenderTarget[Z.id]===void 0){let Fe=kt.has("EXT_color_buffer_half_float")||kt.has("EXT_color_buffer_float");_.state.transmissionRenderTarget[Z.id]=new kn(1,1,{generateMipmaps:!0,type:Fe?xi:Xn,minFilter:Qi,samples:Math.max(4,Pt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:vt.workingColorSpace})}let Ce=_.state.transmissionRenderTarget[Z.id],Ue=Z.viewport||$;Ce.setSize(Ue.z*E.transmissionResolutionScale,Ue.w*E.transmissionResolutionScale);let Ee=E.getRenderTarget(),Ie=E.getActiveCubeFace(),Be=E.getActiveMipmapLevel();E.setRenderTarget(Ce),E.getClearColor(D),ce=E.getClearAlpha(),ce<1&&E.setClearColor(16777215,.5),E.clear(),qt&&O.render(Q);let st=E.toneMapping;E.toneMapping=Ei;let yt=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),_.setupLightsView(Z),xe===!0&&se.setGlobalState(E.clippingPlanes,Z),ia(C,Q,Z),Qe.updateMultisampleRenderTarget(Ce),Qe.updateRenderTargetMipmap(Ce),kt.has("WEBGL_multisampled_render_to_texture")===!1){let Fe=!1;for(let _t=0,en=V.length;_t<en;_t++){let Gt=V[_t],{object:Bt,geometry:Tn,material:ze,group:Nn}=Gt;if(ze.side===rn&&Bt.layers.test(Z.layers)){let It=ze.side;ze.side=Sn,ze.needsUpdate=!0,gu(Bt,Q,Z,Tn,ze,Nn),ze.side=It,ze.needsUpdate=!0,Fe=!0}}Fe===!0&&(Qe.updateMultisampleRenderTarget(Ce),Qe.updateRenderTargetMipmap(Ce))}E.setRenderTarget(Ee,Ie,Be),E.setClearColor(D,ce),yt!==void 0&&(Z.viewport=yt),E.toneMapping=st}function ia(C,V,Q){let Z=V.isScene===!0?V.overrideMaterial:null;for(let J=0,Ce=C.length;J<Ce;J++){let Ue=C[J],{object:Ee,geometry:Ie,group:Be}=Ue,st=Ue.material;st.allowOverride===!0&&Z!==null&&(st=Z),Ee.layers.test(Q.layers)&&gu(Ee,V,Q,Ie,st,Be)}}function gu(C,V,Q,Z,J,Ce){I!==null&&J.isNodeMaterial&&I.setObject(C,J),C.onBeforeRender(E,V,Q,Z,J,Ce),C.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),J.onBeforeRender(E,V,Q,Z,C,Ce),J.transparent===!0&&J.side===rn&&J.forceSinglePass===!1?(J.side=Sn,J.needsUpdate=!0,E.renderBufferDirect(Q,V,Z,J,C,Ce),J.side=Cs,J.needsUpdate=!0,E.renderBufferDirect(Q,V,Z,J,C,Ce),J.side=rn):E.renderBufferDirect(Q,V,Z,J,C,Ce),C.onAfterRender(E,V,Q,Z,J,Ce)}function xu(C){let V=0;for(let Q of C)Q.texture!==null&&V++;return V}function to(C,V,Q){V.isScene!==!0&&(V=gt);let Z=He.get(C),J=_.state.lights,Ce=_.state.shadowsArray,Ue=J.state.version,Ee=ne.getParameters(C,J.state,Ce,V,Q,_.state.lightProbeGridArray),Ie=ne.getProgramCacheKey(Ee),Be=Z.programs;Z.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?V.environment:null,Z.fog=V.fog;let st=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;Z.envMap=L.get(C.envMap||Z.environment,st),Z.envMapRotation=Z.environment!==null&&C.envMap===null?V.environmentRotation:C.envMapRotation,Be===void 0&&(C.addEventListener("dispose",Nt),Be=new Map,Z.programs=Be,Z.programVariants=new Map);let yt=Be.get(Ie);if(yt!==void 0){if(Z.currentProgram===yt&&Z.lightsStateVersion===Ue)return _u(C,Ee),yt}else Ee.uniforms=ne.getUniforms(C),I!==null&&C.isNodeMaterial&&I.build(C,Q,Ee),C.onBeforeCompile(Ee,E),yt=ne.acquireProgram(Ee,Ie),Be.set(Ie,yt),Z.uniforms=Ee.uniforms;let Fe=Z.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Fe.clippingPlanes=se.uniform),_u(C,Ee),Z.needsLights=Wp(C),Z.lightsStateVersion=Ue,Z.needsLights&&(Fe.ambientLightColor.value=J.state.ambient,Fe.lightProbe.value=J.state.probe,Fe.sunLights.value=J.state.sun,Fe.sunLightShadows.value=J.state.sunShadow,Fe.directionalLights.value=J.state.directional,Fe.directionalLightShadows.value=J.state.directionalShadow,Fe.spotLights.value=J.state.spot,Fe.spotLightShadows.value=J.state.spotShadow,Fe.rectAreaLights.value=J.state.rectArea,Fe.ltc_1.value=J.state.rectAreaLTC1,Fe.ltc_2.value=J.state.rectAreaLTC2,Fe.pointLights.value=J.state.point,Fe.pointLightShadows.value=J.state.pointShadow,Fe.hemisphereLights.value=J.state.hemi,Fe.sunShadowMatrix.value=J.state.sunShadowMatrix,Fe.sunShadowCascade.value=J.state.sunShadowCascade,Fe.directionalShadowMatrix.value=J.state.directionalShadowMatrix,Fe.spotLightMatrix.value=J.state.spotLightMatrix,Fe.spotLightMap.value=J.state.spotLightMap,Fe.pointShadowMatrix.value=J.state.pointShadowMatrix),Z.numLightProbeGrids=xu(_.state.lightProbeGridArray),Z.currentProgram=yt,Z.uniformsList=null,yt}function Gp(C,V,Q,Z,J){let Ce=He.get(C),Ue=Ce.currentProgram.id+","+Z+","+J,Ee=Ce.programVariants.get(Ue);return Ee===void 0?(Ee=to(C,V,Q),Ce.programVariants.set(Ue,Ee)):(Ce.currentProgram=Ee,Ce.uniformsList=null,Ce.outputColorSpace=Z,Ce.toneMapping=J),Ee}function yu(C){if(C.uniformsList===null){let V=C.currentProgram.getUniforms();C.uniformsList=Kr.seqWithValue(V.seq,C.uniforms)}return C.uniformsList}function _u(C,V){let Q=He.get(C);Q.outputColorSpace=V.outputColorSpace,Q.batching=V.batching,Q.batchingColor=V.batchingColor,Q.instancing=V.instancing,Q.instancingColor=V.instancingColor,Q.instancingMorph=V.instancingMorph,Q.skinning=V.skinning,Q.morphTargets=V.morphTargets,Q.morphNormals=V.morphNormals,Q.morphColors=V.morphColors,Q.morphTargetsCount=V.morphTargetsCount,Q.numClippingPlanes=V.numClippingPlanes,Q.numIntersection=V.numClipIntersection,Q.vertexAlphas=V.vertexAlphas,Q.vertexTangents=V.vertexTangents,Q.toneMapping=V.toneMapping}function Vp(C,V,Q,Z,J){V.isScene!==!0&&(V=gt),Qe.resetTextureUnits();let Ce=V.fog,Ue=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?V.environment:null,Ee=W===null?E.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:vt.workingColorSpace,Ie=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap,Be=L.get(Z.envMap||Ue,Ie),st=Z.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,yt=!!Q.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Fe=!!Q.morphAttributes.position,_t=!!Q.morphAttributes.normal,en=!!Q.morphAttributes.color,Gt=Ei;Z.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(Gt=E.toneMapping);let Bt=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,Tn=Bt!==void 0?Bt.length:0,ze=He.get(Z),Nn=_.state.lights;if(xe===!0&&($e===!0||C!==K)){let Yt=C===K&&Z.id===F;se.setState(Z,C,Yt)}let It=!1,Ns=!1;Z.version===ze.__version?ze.needsLights&&ze.lightsStateVersion!==Nn.state.version||J.isBatchedMesh&&ze.batching===!1||!J.isBatchedMesh&&ze.batching===!0||J.isBatchedMesh&&ze.batchingColor===!0&&J._colorsTexture===null||J.isBatchedMesh&&ze.batchingColor===!1&&J._colorsTexture!==null||J.isInstancedMesh&&ze.instancing===!1||!J.isInstancedMesh&&ze.instancing===!0||J.isSkinnedMesh&&ze.skinning===!1||!J.isSkinnedMesh&&ze.skinning===!0||J.isInstancedMesh&&ze.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&ze.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&ze.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&ze.instancingMorph===!1&&J.morphTexture!==null||ze.envMap!==Be||Z.fog===!0&&ze.fog!==Ce||ze.numClippingPlanes!==void 0&&(ze.numClippingPlanes!==se.numPlanes||ze.numIntersection!==se.numIntersection)||ze.vertexAlphas!==st||ze.vertexTangents!==yt||ze.morphTargets!==Fe||ze.morphNormals!==_t||ze.morphColors!==en||ze.morphTargetsCount!==Tn||ze.numLightProbeGrids!==xu(_.state.lightProbeGridArray)?It=!0:(ze.outputColorSpace!==Ee||ze.toneMapping!==Gt)&&(Ns=!0):(It=!0,ze.__version=Z.version);let An=ze.currentProgram;(It===!0||Ns===!0)&&(An=Ns===!0?Gp(Z,V,J,Ee,Gt):to(Z,V,J),I&&Z.isNodeMaterial&&I.onUpdateProgram(Z,An,ze));let sa=!1,rs=!1,Us=!1,Ct=An.getUniforms(),vn=ze.uniforms;if(we.useProgram(An.program)&&(sa=!0,rs=!0,Us=!0),Z.id!==F&&(F=Z.id,rs=!0),sa||K!==C){we.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),Ct.setValue(q,"projectionMatrix",C.projectionMatrix),Ct.setValue(q,"viewMatrix",C.matrixWorldInverse);let gn=Ct.map.cameraPosition;gn!==void 0&&gn.setValue(q,Ye.setFromMatrixPosition(C.matrixWorld)),Pt.logarithmicDepthBuffer&&Ct.setValue(q,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&Ct.setValue(q,"isOrthographic",C.isOrthographicCamera===!0),K!==C&&(K=C,rs=!0,Us=!0)}if(ze.needsLights&&(Nn.state.sunShadowMap.length>0&&Ct.setValue(q,"sunShadowMap",Nn.state.sunShadowMap,Qe),Nn.state.directionalShadowMap.length>0&&Ct.setValue(q,"directionalShadowMap",Nn.state.directionalShadowMap,Qe),Nn.state.spotShadowMap.length>0&&Ct.setValue(q,"spotShadowMap",Nn.state.spotShadowMap,Qe),Nn.state.pointShadowMap.length>0&&Ct.setValue(q,"pointShadowMap",Nn.state.pointShadowMap,Qe)),J.isSkinnedMesh){Ct.setOptional(q,J,"bindMatrix"),Ct.setOptional(q,J,"bindMatrixInverse");let Yt=J.skeleton;Yt&&(Yt.boneTexture===null&&Yt.computeBoneTexture(),Ct.setValue(q,"boneTexture",Yt.boneTexture,Qe))}J.isBatchedMesh&&(Ct.setOptional(q,J,"batchingTexture"),Ct.setValue(q,"batchingTexture",J._matricesTexture,Qe),Ct.setOptional(q,J,"batchingIdTexture"),Ct.setValue(q,"batchingIdTexture",J._indirectTexture,Qe),Ct.setOptional(q,J,"batchingColorTexture"),J._colorsTexture!==null&&Ct.setValue(q,"batchingColorTexture",J._colorsTexture,Qe));let ui=Q.morphAttributes;if((ui.position!==void 0||ui.normal!==void 0||ui.color!==void 0)&&ae.update(J,Q,An),(rs||ze.receiveShadow!==J.receiveShadow)&&(ze.receiveShadow=J.receiveShadow,Ct.setValue(q,"receiveShadow",J.receiveShadow)),(Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial)&&Z.envMap===null&&V.environment!==null&&(vn.envMapIntensity.value=V.environmentIntensity),vn.dfgLUT!==void 0&&(vn.dfgLUT.value=Yy()),rs){if(Ct.setValue(q,"toneMappingExposure",E.toneMappingExposure),ze.needsLights&&Hp(vn,Us),Ce&&Z.fog===!0&&de.refreshFogUniforms(vn,Ce),de.refreshMaterialUniforms(vn,Z,Se,ke,_.state.transmissionRenderTarget[C.id]),ze.needsLights&&ze.numLightProbeGrids>0){let Yt=b,gn=0;for(let zi of _.state.lightProbeGridArray)zi.texture!==null&&(Yt.textures[gn]=zi.texture,Yt.min[gn]=zi.boundingBox.min,Yt.max[gn]=zi.boundingBox.max,Yt.resolution[gn]=zi.resolution,gn++);for(let zi in Yt)Yt[zi].length=gn;vn.probesSH.value=Yt.textures,vn.probesMin.value=Yt.min,vn.probesMax.value=Yt.max,vn.probesResolution.value=Yt.resolution}Kr.upload(q,yu(ze),vn,Qe)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(Kr.upload(q,yu(ze),vn,Qe),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&Ct.setValue(q,"center",J.center),Ct.setValue(q,"modelViewMatrix",J.modelViewMatrix),Ct.setValue(q,"normalMatrix",J.normalMatrix),Ct.setValue(q,"modelMatrix",J.matrixWorld),Z.uniformsGroups!==void 0){let Yt=Z.uniformsGroups;for(let gn=0,zi=Yt.length;gn<zi;gn++){let Mu=Yt[gn];qe.update(Mu,An),qe.bind(Mu,An)}}return An}function Hp(C,V){C.ambientLightColor.needsUpdate=V,C.lightProbe.needsUpdate=V,C.sunLights.needsUpdate=V,C.sunLightShadows.needsUpdate=V,C.directionalLights.needsUpdate=V,C.directionalLightShadows.needsUpdate=V,C.pointLights.needsUpdate=V,C.pointLightShadows.needsUpdate=V,C.spotLights.needsUpdate=V,C.spotLightShadows.needsUpdate=V,C.rectAreaLights.needsUpdate=V,C.hemisphereLights.needsUpdate=V}function Wp(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return W},this.setRenderTargetTextures=function(C,V,Q){let Z=He.get(C);Z.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),He.get(C.texture).__webglTexture=V,He.get(C.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:Q,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,V){let Q=He.get(C);Q.__webglFramebuffer=V,Q.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(C,V=0,Q=0){W=C,z=V,N=Q;let Z=null,J=!1,Ce=!1;if(C){let Ee=He.get(C);if(Ee.__useDefaultFramebuffer!==void 0){we.bindFramebuffer(q.FRAMEBUFFER,Ee.__webglFramebuffer),$.copy(C.viewport),me.copy(C.scissor),Le=C.scissorTest,we.viewport($),we.scissor(me),we.setScissorTest(Le),F=-1;return}else if(Ee.__webglFramebuffer===void 0)Qe.setupRenderTarget(C);else if(Ee.__hasExternalTextures)Qe.rebindTextures(C,He.get(C.texture).__webglTexture,He.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let st=C.depthTexture;if(Ee.__boundDepthTexture!==st){if(st!==null&&He.has(st)&&(C.width!==st.image.width||C.height!==st.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Qe.setupDepthRenderbuffer(C)}}let Ie=C.texture;(Ie.isData3DTexture||Ie.isDataArrayTexture||Ie.isCompressedArrayTexture)&&(Ce=!0);let Be=He.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Be[V])?Z=Be[V][Q]:Z=Be[V],J=!0):C.samples>0&&Qe.useMultisampledRTT(C)===!1?Z=He.get(C).__webglMultisampledFramebuffer:Array.isArray(Be)?Z=Be[Q]:Z=Be,$.copy(C.viewport),me.copy(C.scissor),Le=C.scissorTest}else $.copy(Xe).multiplyScalar(Se).floor(),me.copy(Mt).multiplyScalar(Se).floor(),Le=ie;if(Q!==0&&(Z=U),we.bindFramebuffer(q.FRAMEBUFFER,Z)&&we.drawBuffers(C,Z),we.viewport($),we.scissor(me),we.setScissorTest(Le),J){let Ee=He.get(C.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_CUBE_MAP_POSITIVE_X+V,Ee.__webglTexture,Q)}else if(Ce){let Ee=V;for(let Ie=0;Ie<C.textures.length;Ie++){let Be=He.get(C.textures[Ie]);q.framebufferTextureLayer(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0+Ie,Be.__webglTexture,Q,Ee)}}else if(C!==null&&Q!==0){let Ee=He.get(C.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,Ee.__webglTexture,Q)}F=-1};function vu(C){let V=He.get(C);return(V.__readFormat!==C.format||V.__readType!==C.type)&&(V.__readFormat=C.format,V.__readType=C.type,V.__formatReadable=Pt.textureFormatReadable(C.format),V.__typeReadable=Pt.textureTypeReadable(C.type)),V}this.readRenderTargetPixels=function(C,V,Q,Z,J,Ce,Ue,Ee=0){if(!(C&&C.isWebGLRenderTarget)){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ie=He.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ue!==void 0&&(Ie=Ie[Ue],Array.isArray(Ie)&&(Ie=Ie[0])),Ie){we.bindFramebuffer(q.FRAMEBUFFER,Ie);try{let Be=C.textures[Ee],st=Be.format,yt=Be.type;C.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+Ee);let Fe=vu(Be);if(Fe.__formatReadable===!1){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Fe.__typeReadable===!1){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=C.width-Z&&Q>=0&&Q<=C.height-J&&q.readPixels(V,Q,Z,J,be.convert(st),be.convert(yt),Ce)}finally{let Be=W!==null?He.get(W).__webglFramebuffer:null;we.bindFramebuffer(q.FRAMEBUFFER,Be)}}},this.readRenderTargetPixelsAsync=async function(C,V,Q,Z,J,Ce,Ue,Ee=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ie=He.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ue!==void 0&&(Ie=Ie[Ue],Array.isArray(Ie)&&(Ie=Ie[0])),Ie)if(V>=0&&V<=C.width-Z&&Q>=0&&Q<=C.height-J){we.bindFramebuffer(q.FRAMEBUFFER,Ie);let Be=C.textures[Ee],st=Be.format,yt=Be.type;C.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+Ee);let Fe=vu(Be);if(Fe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Fe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let _t=q.createBuffer();q.bindBuffer(q.PIXEL_PACK_BUFFER,_t),q.bufferData(q.PIXEL_PACK_BUFFER,Ce.byteLength,q.STREAM_READ),q.readPixels(V,Q,Z,J,be.convert(st),be.convert(yt),0),q.bindBuffer(q.PIXEL_PACK_BUFFER,null);let en=W!==null?He.get(W).__webglFramebuffer:null;we.bindFramebuffer(q.FRAMEBUFFER,en);let Gt=q.fenceSync(q.SYNC_GPU_COMMANDS_COMPLETE,0);return q.flush(),await Sd(q,Gt,4),q.bindBuffer(q.PIXEL_PACK_BUFFER,_t),q.getBufferSubData(q.PIXEL_PACK_BUFFER,0,Ce),q.bindBuffer(q.PIXEL_PACK_BUFFER,null),q.deleteBuffer(_t),q.deleteSync(Gt),Ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,V=null,Q=0){let Z=Math.pow(2,-Q),J=Math.floor(C.image.width*Z),Ce=Math.floor(C.image.height*Z),Ue=V!==null?V.x:0,Ee=V!==null?V.y:0;Qe.setTexture2D(C,0),q.copyTexSubImage2D(q.TEXTURE_2D,Q,0,0,Ue,Ee,J,Ce),we.unbindTexture()},this.copyTextureToTexture=function(C,V,Q=null,Z=null,J=0,Ce=0){let Ue,Ee,Ie,Be,st,yt,Fe,_t,en,Gt=C.isCompressedTexture?C.mipmaps[Ce]:C.image;if(Q!==null)Ue=Q.max.x-Q.min.x,Ee=Q.max.y-Q.min.y,Ie=Q.isBox3?Q.max.z-Q.min.z:1,Be=Q.min.x,st=Q.min.y,yt=Q.isBox3?Q.min.z:0;else{let Ct=Math.pow(2,-J);Ue=Math.floor(Gt.width*Ct),Ee=Math.floor(Gt.height*Ct),C.isDataArrayTexture?Ie=Gt.depth:C.isData3DTexture?Ie=Math.floor(Gt.depth*Ct):Ie=1,Be=0,st=0,yt=0}Z!==null?(Fe=Z.x,_t=Z.y,en=Z.z):(Fe=0,_t=0,en=0);let Bt=be.convert(V.format),Tn=be.convert(V.type),ze;V.isData3DTexture?(Qe.setTexture3D(V,0),ze=q.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(Qe.setTexture2DArray(V,0),ze=q.TEXTURE_2D_ARRAY):(Qe.setTexture2D(V,0),ze=q.TEXTURE_2D),we.activeTexture(q.TEXTURE0),we.pixelStorei(q.UNPACK_FLIP_Y_WEBGL,V.flipY),we.pixelStorei(q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),we.pixelStorei(q.UNPACK_ALIGNMENT,V.unpackAlignment);let Nn=we.getParameter(q.UNPACK_ROW_LENGTH),It=we.getParameter(q.UNPACK_IMAGE_HEIGHT),Ns=we.getParameter(q.UNPACK_SKIP_PIXELS),An=we.getParameter(q.UNPACK_SKIP_ROWS),sa=we.getParameter(q.UNPACK_SKIP_IMAGES);we.pixelStorei(q.UNPACK_ROW_LENGTH,Gt.width),we.pixelStorei(q.UNPACK_IMAGE_HEIGHT,Gt.height),we.pixelStorei(q.UNPACK_SKIP_PIXELS,Be),we.pixelStorei(q.UNPACK_SKIP_ROWS,st),we.pixelStorei(q.UNPACK_SKIP_IMAGES,yt);let rs=C.isDataArrayTexture||C.isData3DTexture,Us=V.isDataArrayTexture||V.isData3DTexture;if(C.isDepthTexture){let Ct=He.get(C),vn=He.get(V),ui=He.get(Ct.__renderTarget),Yt=He.get(vn.__renderTarget);we.bindFramebuffer(q.READ_FRAMEBUFFER,ui.__webglFramebuffer),we.bindFramebuffer(q.DRAW_FRAMEBUFFER,Yt.__webglFramebuffer);for(let gn=0;gn<Ie;gn++)rs&&(q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,He.get(C).__webglTexture,J,yt+gn),q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,He.get(V).__webglTexture,Ce,en+gn)),q.blitFramebuffer(Be,st,Be+Ue,st+Ee,Fe,_t,Fe+Ue,_t+Ee,q.DEPTH_BUFFER_BIT,q.NEAREST);we.bindFramebuffer(q.READ_FRAMEBUFFER,null),we.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else if(J!==0||C.isRenderTargetTexture||He.has(C)){let Ct=He.get(C),vn=He.get(V);we.bindFramebuffer(q.READ_FRAMEBUFFER,R),we.bindFramebuffer(q.DRAW_FRAMEBUFFER,B);for(let ui=0;ui<Ie;ui++)rs?q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Ct.__webglTexture,J,yt+ui):q.framebufferTexture2D(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,Ct.__webglTexture,J),Us?q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,vn.__webglTexture,Ce,en+ui):q.framebufferTexture2D(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,vn.__webglTexture,Ce),J!==0?q.blitFramebuffer(Be,st,Be+Ue,st+Ee,Fe,_t,Fe+Ue,_t+Ee,q.COLOR_BUFFER_BIT,q.NEAREST):Us?q.copyTexSubImage3D(ze,Ce,Fe,_t,en+ui,Be,st,Ue,Ee):q.copyTexSubImage2D(ze,Ce,Fe,_t,Be,st,Ue,Ee);we.bindFramebuffer(q.READ_FRAMEBUFFER,null),we.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else Us?C.isDataTexture||C.isData3DTexture?q.texSubImage3D(ze,Ce,Fe,_t,en,Ue,Ee,Ie,Bt,Tn,Gt.data):V.isCompressedArrayTexture?q.compressedTexSubImage3D(ze,Ce,Fe,_t,en,Ue,Ee,Ie,Bt,Gt.data):q.texSubImage3D(ze,Ce,Fe,_t,en,Ue,Ee,Ie,Bt,Tn,Gt):C.isDataTexture?q.texSubImage2D(q.TEXTURE_2D,Ce,Fe,_t,Ue,Ee,Bt,Tn,Gt.data):C.isCompressedTexture?q.compressedTexSubImage2D(q.TEXTURE_2D,Ce,Fe,_t,Gt.width,Gt.height,Bt,Gt.data):q.texSubImage2D(q.TEXTURE_2D,Ce,Fe,_t,Ue,Ee,Bt,Tn,Gt);we.pixelStorei(q.UNPACK_ROW_LENGTH,Nn),we.pixelStorei(q.UNPACK_IMAGE_HEIGHT,It),we.pixelStorei(q.UNPACK_SKIP_PIXELS,Ns),we.pixelStorei(q.UNPACK_SKIP_ROWS,An),we.pixelStorei(q.UNPACK_SKIP_IMAGES,sa),Ce===0&&V.generateMipmaps===!0&&V.mipmapsAutoUpdate===!0&&q.generateMipmap(ze),we.unbindTexture()},this.initRenderTarget=function(C){He.get(C).__webglFramebuffer===void 0&&Qe.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?Qe.setTextureCube(C,0):C.isData3DTexture?Qe.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?Qe.setTexture2DArray(C,0):Qe.setTexture2D(C,0),we.unbindTexture()},this.resetState=function(){z=0,N=0,W=null,we.reset(),Te.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=vt._getDrawingBufferColorSpace(e),t.unpackColorSpace=vt._getUnpackColorSpace()}};var Xo=new Y;function oi(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Xo.copy(e),Xo[n]=0,Xo.normalize();let c=.5*o/(o+a),h=1-Xo.angleTo(i)/l;return Math.sign(Xo[t])===1?h*c:a/(o+a)+c+c*(1-h)}var qo=class i extends si{constructor(e=1,t=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new Y,c=new Y,h=new Y(e,t,n).divideScalar(2).subScalar(r),f=this.attributes.position.array,u=this.attributes.normal.array,p=this.attributes.uv.array,x=f.length/6,v=new Y,m=.5/o;for(let g=0,w=0;g<f.length;g+=3,w+=2)switch(l.fromArray(f,g),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),f[g+0]=h.x*Math.sign(l.x)+c.x*r,f[g+1]=h.y*Math.sign(l.y)+c.y*r,f[g+2]=h.z*Math.sign(l.z)+c.z*r,u[g+0]=c.x,u[g+1]=c.y,u[g+2]=c.z,Math.floor(g/x)){case 0:v.set(1,0,0),p[w+0]=oi(v,c,"z","y",r,n),p[w+1]=1-oi(v,c,"y","z",r,t);break;case 1:v.set(-1,0,0),p[w+0]=1-oi(v,c,"z","y",r,n),p[w+1]=1-oi(v,c,"y","z",r,t);break;case 2:v.set(0,1,0),p[w+0]=1-oi(v,c,"x","z",r,e),p[w+1]=oi(v,c,"z","x",r,n);break;case 3:v.set(0,-1,0),p[w+0]=1-oi(v,c,"x","z",r,e),p[w+1]=1-oi(v,c,"z","x",r,n);break;case 4:v.set(0,0,1),p[w+0]=1-oi(v,c,"x","y",r,e),p[w+1]=1-oi(v,c,"y","x",r,t);break;case 5:v.set(0,0,-1),p[w+0]=oi(v,c,"x","y",r,e),p[w+1]=1-oi(v,c,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};function lp(i,e){let t=o=>{let a=i.load(o+".webp");return a.wrapS=a.wrapT=Ms,a.anisotropy=2,a},n=t("stone"),s=t("metal");function r(o,a="station"){o.customProgramCacheKey=()=>"alpine16-"+a,o.onBeforeCompile=l=>{l.uniforms.powderTex={value:e},l.uniforms.rockTex={value:n},l.uniforms.paintTex={value:s},l.vertexShader=`varying vec3 slopeP; varying vec3 slopeN;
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
    #endif`))}}return{metal:s,coat:r,dispose(){e.dispose(),s.dispose(),n.dispose()}}}function cp(i,e,t){i.customProgramCacheKey=()=>"whiteout-hardware16",i.onBeforeCompile=n=>{n.uniforms.weather={value:e},n.uniforms.snowWrap=t,n.vertexShader=`varying vec3 vLocal; varying vec3 vPartN;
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
   #include <opaque_fragment>`)}}function hp(i,e,t){let n=[],s=[],r=[];for(let c=0;c<4;c++){let h=c*Math.PI/2,f=Math.cos(h),u=Math.sin(h),p=c%2?200:88,x=c%2?88:200,v=2*(p+89),m=Math.ceil(v/2.55),g=n.length/3,w=e*137+c*57;for(let S=0;S<=m;S++){let b=(S/m-.5)*v;for(let M=0;M<=12;M++){let _=M/12,d=b+w+3*_,y=Math.sin(1.81*d+_*17)+1.85*Math.sin(.68*d+_*7)+3.9*Math.cos(.29*d+_*5),A=52+17*Math.sin(.034*d+5)+13*Math.cos(.086*d)+7*Math.sin(.18*d),E=Math.sin(.08*d)*3.5+1.7*Math.sin(.29*d),P=x+7+_*53+E+_*(3*Math.cos(d*.1)+1.18*Math.sin(d*.27)),U=-6+Math.min(1,(v*.5-Math.abs(b))/33)*(Math.pow(_,1.27)*(A+7)+y*(.14+.76*_)+3.8*Math.sin(_*9+d*.11)*_);n.push(b*f+P*u,U,P*f-b*u),r.push(.33,.36,.405);let R=g+S*13+M;S&&M&&s.push(R-14,R-13,R,R-14,R,R-1)}}}let o=new Ot;o.setAttribute("position",new lt(n,3)),o.setAttribute("color",new lt(r,3)),o.setIndex(s),o.computeVertexNormals();let a=new Kn({vertexColors:!0,side:rn});t(a,"horizon");let l=new Rt(o,a);l.receiveShadow=!0,i.add(l)}function up(i,e,t,n){let s=[],r=[],o=[],a=[],l=113,c=()=>(l=Math.imul(1664525,l)+1013904223>>>0)/4294967296;function h(u,p,x,v,m=!1){let g=c()*3.14159,w=v*(.195+.055*c()),S=p-.18,b=c()>.47?.5:0,M=(.77+c()*.21)*(t===1?.69:.98),_=m?2:3;for(let d=0;d<_;d++){let y=g+d*Math.PI/_,A=w*Math.cos(y),E=w*Math.sin(y),P=s.length/3;s.push(u-A,S,x-E,u+A,S,x+E,u+A,S+v,x+E,u-A,S+v,x-E);let I=b+.004,U=b+.496;r.push(I,0,U,0,U,1,I,1);for(let R of[.56,.56,1.23,1.23])o.push(.87*R*M,.96*R*M,1.1*R*M);a.push(P,P+1,P+2,P,P+2,P+3)}}function f(){let u=new Ot;u.setAttribute("position",new lt(s,3)),u.setAttribute("uv",new lt(r,2)),u.setAttribute("color",new lt(o,3)),u.setIndex(a);let p=e.load("fir.webp",()=>{x.visible=!0,n()});p.colorSpace=jt;let x=new Rt(u,new Jt({map:p,alphaTest:.4,side:rn,vertexColors:!0,alphaToCoverage:!0}));x.castShadow=!0,x.visible=!!p.image,i.add(x)}return{pine:h,finish:f}}function fp(i,e,t){let{box:n,bar:s,cyl:r,edge:o,group:a,batch:l,coat:c,light:h}=t,f=1280129,u=8650723,p=16754743,x=14740982,v=4543333,m=1517109,g=e.huts.map(b=>{let{x:M,z:_,w:d,d:y}=b,A=a(i,M,0,_),E=a(A),P=a(A),I=a(A),U=[10006201,6521235,7753789][e.map];for(let R of b.parts){let B=R.k==="partition"?v:R.k==="roof"?m:U;n(E,B,R.x-M,(R.base+R.h)/2,R.z-_,2*R.w,R.h-R.base,2*R.d)}n(E,x,0,4.61,0,d*2+.53,.15,y*2+.54),n(E,3689306,0,.018,0,2*d-.6,.04,2*y-.6);for(let R=-Math.floor(d)+1;R<d-.6;R++)n(E,2701126,R,.042,0,.035,.012,2*y-.86);for(let R of[-1,1]){let B=a(E,0,0,R*(y-.22));R<0&&(B.rotation.y=Math.PI),n(B,f,0,3.53,0,d*2+.02,.91,.48),n(B,m,0,4.07,0,2*d+.16,.19,.64),n(B,m,0,3.59,.28,2.06,.91,.11);for(let N of[-1,1]){s(B,x,[N*.63,3.88,.36],[N*.34,3.29,.36],.129,.04),s(B,x,[N*.34,3.29,.36],[0,3.78,.36],.129,.04),n(B,m,N*2.14,1.51,0,.28,3.02,.66),n(B,u,N*2.145,1.66,0,.08,1.9,.68),n(B,m,N*(d-.25),2,0,.48,4,.65),n(B,m,N*(d+2)/2,1,0,d-2,.13,.69),n(B,x,N*(d+2)/2,1.085,.22,d-2.31,.052,.24),n(B,v,N*(d+2)/2,2.5,0,d-2,.17,.62);for(let W=0;W<4;W++)n(B,v,N*(d+2)/2,2.68+W*.09,.24,d-2.85,.038,.045);n(B,h,N*(d-.79),3.55,.26,.52,.18,.1),n(B,f,N*(d+2)/2,.35,0,d-2,.48,.48)}n(B,h,0,3.056,0,3.48,.075,.61),n(E,f,(d-.22)*R,3.53,0,.49,.91,2*y),n(E,m,(d-.22)*R,1,0,.63,.14,4.48),n(E,f,(d-.22)*R,.35,0,.48,.48,2*y),n(E,m,(d-.22)*R,2.48,0,.63,.14,4.48);for(let N of[-1,1])n(E,m,(d-.22)*R,1.75,2.08*N,.56,1.52,.18),n(E,v,R*(d-.54),2.03,N*(y-.58),.44,4,.44);n(E,m,0,3.99,R*2.5,2*d-.4,.29,.22);for(let N of[-1,1])n(E,v,N*2.33,3.82,R*2.5,2.7,.16,.48),n(E,h,N*2.33,3.73,R*2.5,2.4,.04,.32);n(E,p,R*1.64,.05,0,.096,.016,2*y-.62);let z=-b.j*2.25;n(E,m,z,2.07,R*1.72-1.3*b.j,.99,1.07,.105),n(E,2545552,z,2.07,R*1.78-1.3*b.j,.89,.97,.09),n(E,x,z,2.07,R*1.84-1.3*b.j,.66,.21,.048),n(E,x,z,2.07,R*1.84-1.3*b.j,.21,.66,.048);for(let N=0;N<7;N++){let W=(N-3)*d*.28;s(P,2497814,[W,4.5,y*R],[W+.51,2.61+.41*Math.sin(N),R*(y+.27)],.09,.09),n(P,3024932,W,4.69,R*(y-.54),1.36,.15,1.45,.07,N*.2,.17)}}for(let R=0;R<12;R++)n(E,2174778,-2.25*b.j,.21+R*.19,-1.3*b.j,.398,.067,3.32);n(E,u,-2.25*b.j,2.37,-1.3*b.j,.403,.16,3.31),n(E,u,-2.25*b.j,2.37,-1.3*b.j,.405,.47,.16);for(let R=0;R<52;R++){let B=R*2.39996,z=(d-.57)*Math.cos(B),N=(y-.56)*Math.sin(B),W=R%2?Math.sign(z)*(d-.35):z,F=R%2?N:Math.sign(N)*(y-.35);n(I,[v,m,7829365,U][R%4],W,.018,F,.5+R%6*.18,.08+R%4*.044,.46,B*.053,B,.075)}for(let R=0;R<7;R++)n(I,4275515,Math.cos(R*4)*d*.52,.012,Math.sin(R*3)*y*.68,d*.8,.035,1.33,0,R);return c(l(E).material),l(P).castShadow=!1,l(I).castShadow=!1,{shell:E,damage:P,ruin:I,was:!!b.hp,fall:0}}),w=e.loot.map(b=>{let M=b.k===7,_=M?p:3202259,d=a(i,b.x,b.y,b.z),y=a(d),A=a(d,0,.86,0);o(y,m,0,.26,0,1.93,.45,.82),n(y,_,0,.39,0,1.94,.11,.83),n(y,v,0,.51,0,1.95,.08,.87);for(let E of[-1,1])n(y,m,E*.71,.29,0,.137,.53,.91),n(y,h,E*.71,.33,.46,.077,.082,.048),n(y,_,0,.56,E*.33,1.14,.03,.05);if(o(A,M?5002588:m,-.14,0,0,.79,.197,.19),n(A,_,-.17,.042,0,.72,.064,.205),r(A,v,.59,.021,0,M?.08:.037,.89,M?.08:.037,0,0,Math.PI/2),r(A,m,1.024,.02,0,M?.108:.05,.19,M?.108:.05,0,0,Math.PI/2),M){for(let E of[-1,1])s(A,v,[0,-.1,.08*E],[-.95,-.21,.09*E],.076);n(A,p,-.38,-.127,0,.3,.21,.27)}else n(A,v,-.72,0,0,.46,.132,.115,0,0,.14),n(A,m,-.05,-.16,0,.123,.22,.124),r(A,v,-.23,.15,0,.065,.49,.065,0,0,Math.PI/2);return l(y).castShadow=!1,l(A).castShadow=!1,{crate:d,item:A}}),S=e.players.map(()=>{let b=a(i),M=a(b,0,1.38,-.54);for(let _=0;_<3;_++){let d=2*Math.PI*_/3;s(b,v,[0,1.32,-.54],[.69*Math.sin(d),.04,-.54-.69*Math.cos(d)],.095)}b.remove(M),l(b).castShadow=!1,b.add(M),o(M,v,0,0,0,.32,.38,.97),o(M,p,.216,0,.06,.21,.27,.49),r(M,m,0,.07,-1,.105,1.54,.105,Math.PI/2);for(let _=0;_<6;_++)r(M,_===5?p:v,0,.07,-.61-_*.194,.119,.076,.119,Math.PI/2);return l(M).castShadow=!1,{base:b,gun:M}});return(b,M,_,d,y,A)=>{g.forEach((E,P)=>{let I=b.huts[P],U=I.hp>0;if(U!==E.was&&(E.fall=U?0:.66,E.was=U,y.shadowMap.needsUpdate=!0,E.shell.children[0].castShadow=U),E.fall=Math.max(0,E.fall-d),E.shell.visible=U||E.fall>0,E.damage.visible=U&&I.hp<=100,E.ruin.visible=!U,E.shell.scale.y=U?1:Math.max(.002,1-Math.pow(1-E.fall/.66,2)),E.fall>0){E.shell.rotation.z=.055*Math.sin(E.fall*6);for(let R=-1;R<=1;R+=2)A(I.x+R*I.w,1,I.z+Math.sin(E.fall*14)*I.d,5,7,0)}}),w.forEach(({crate:E,item:P},I)=>{E.visible=b.loot[I].at<=b.time,P.position.y=.91+.055*Math.sin(2.32*b.time+I),P.rotation.y=.25*Math.cos(b.time+I)}),S.forEach(({base:E,gun:P},I)=>{let U=b.players[I];E.visible=!!U.mounted&&(_||I!==M)&&!U.dead,E.visible&&(E.position.set(U.x,U.y,U.z),E.rotation.y=-U.yaw,P.rotation.x=U.pitch,P.position.z=-.54+U.shot*.64)})}}function hc(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Ot;l.morphTargetsRelative=a;let c=0;for(let h=0;h<i.length;++h){let f=i[h],u=0,p=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let x in f.attributes){if(!n.has(x))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+x+'" attribute exists among all geometries, or in none of them.'),null;r[x]===void 0&&(r[x]=[]),r[x].push(f.attributes[x]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let x in f.morphAttributes){if(!s.has(x))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[x].length!==i[0].morphAttributes[x].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+x+'" morph attribute.'),null;o[x]===void 0&&(o[x]=[]),o[x].push(f.morphAttributes[x]),p++}if(p!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let x;if(t)x=f.index.count;else if(f.attributes.position!==void 0)x=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,x,h),c+=x}}if(t){let h=0,f=[];for(let u=0;u<i.length;++u){let p=i[u].index;for(let x=0;x<p.count;++x)f.push(p.getX(x)+h);h+=i[u].attributes.position.count}l.setIndex(f)}for(let h in r){let f=dp(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in o){let f=o[h][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<f;++u){let p=[];for(let v=0;v<o[h].length;++v)p.push(o[h][v][u]);let x=dp(p);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(x)}}}return l}function dp(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new $t(o,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let f=l/t;for(let u=0,p=h.count;u<p;u++)for(let x=0;x<t;x++){let v=h.getComponent(u,x);a.setComponent(u+f,x,v)}}else o.set(h.array,l);l+=h.count*t}return s!==void 0&&(a.gpuType=s),a}function tu(i,e=1e-4){e=Math.max(e,Number.EPSILON);let t={},n=i.getIndex(),s=i.getAttribute("position"),r=n?n.count:s.count,o=0,a=Object.keys(i.attributes),l=[],c=new Map,h=[],f=["getX","getY","getZ","getW"],u=e*.5,p=Math.log10(1/e),x=Math.pow(10,p),v=u*x;for(let g=0;g<r;g++){let w=n?n.getX(g):g,S="";for(let b=0,M=a.length;b<M;b++){let _=a[b],d=i.getAttribute(_),y=d.itemSize;for(let A=0;A<y;A++)S+=`${Math.trunc(d[f[A]](w)*x+v)},`}S in t?h.push(t[S]):(l.push(w),t[S]=o,h.push(o),o++)}let m=i.clone();for(let g in i.attributes)m.setAttribute(g,pp(i.attributes[g],l,c));for(let g in i.morphAttributes)m.morphAttributes[g]=i.morphAttributes[g].map(w=>pp(w,l,c));return m.setIndex(h),m}function pp(i,e,t=new Map){let n=i.isInterleavedBufferAttribute,s=n?i.data:i,r=n?s.stride:i.itemSize,o=n?t.get(s):void 0;if(o===void 0){let l=new s.array.constructor(e.length*r);for(let c=0;c<e.length;c++)for(let h=0;h<r;h++)l[c*r+h]=s.array[e[c]*r+h];o=n?new s.constructor(l,r,s.meshPerAttribute):new i.constructor(l,i.itemSize,i.normalized,i.meshPerAttribute),o.setUsage(s.usage),n&&t.set(s,o)}let a=n?new i.constructor(o,i.itemSize,i.offset,i.normalized):o;return a.name=i.name,n||(a.gpuType=i.gpuType),a}function mp(i,e){let t=document.createElement("canvas");t.width=1024,t.height=512;let n=t.getContext("2d"),s=[],r=[],o=(c,h,f,u,p,x="#e3e9df")=>{n.fillStyle=x,n.font="900 "+u+"px Arial, sans-serif",n.fillText(c,h,f,p)},a=(c,...h)=>{n.fillStyle=c,n.fillRect(...h)};for(let c=0;c<2;c++){let h=c*160;a("#232f38",0,h,1024,160),a("#ec8534",810,h+6,207,148),o(["KESTREL","DRIFT","GHOST"][e],45,h+127,133,713),o("0"+(c+1),840,h+128,138,152,"#1a2930"),a("#839098",9,h+9,8,142),a("#d9e4e6",40,h+12,727,4)}a("#e3e4d8",0,327,426,178),o("N L X U   7 5 8 6 3 1",16,377,40,391,"#14232c");for(let c=19;c<410;c+=7)a("#282e32",c,393,2+Math.sin(c*.6)*1.9,66);o("MAX GROSS   32 500 KG",19,493,27,379,"#14232c"),o("NORTHLINE",452,433,103,556),o("A R C T I C    F R E I G H T",468,488,38,517);for(let c=0;c<1e4;c++)a(c%3?"#0f1f2740":"#cbc09c55",c*337.178%1024,c*1.173%512,1+c%6,1);function l(c,h,f,u,p,x,v,m,g,w){let S=new Bn(p,x),b=S.attributes.uv;for(let M=0;M<b.count;M++)b.setXY(M,(v+b.getX(M)*g)/1024,1-(m+w*(1-b.getY(M)))/512);S.rotateY(u),S.translate(c,h,f),s.push(S)}return{beacon(c,h,f){r.push(c,h,f)},gate(c,h,f,u){l(c,h,f,u>0?0:Math.PI,8.13,1.26,3,u>0?4:164,1018,152)},cargo(c,h,f,u,p,x){for(let v of[-1,1]){let m=(g,w,S,b,...M)=>{let _=x+(v<0?Math.PI:0),d=Math.sin(_),y=Math.cos(_);l(c+y*g+d*(u+.13),w,h-d*g+y*(u+.13),_,S,b,...M)};m(-f*.61,p-.65,Math.min(1.04,f*.42),.43,4,332,416,169),f>2.6&&m(f*.21,1.34,Math.min(f,3.6),.99,449,334,572,167)}},finish(){let c=new ws(t);c.colorSpace=jt,c.anisotropy=4;let h=new Rt(hc(s),new Kn({map:c,alphaTest:.43}));h.receiveShadow=!0,i.add(h);let f=new Ot;f.setAttribute("position",new lt(r,3));let u=new Ai(f,new hn({transparent:!0,blending:$i,depthWrite:!1,vertexShader:`varying float gain;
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
     }`}));i.add(u)}}}function gp(i){for(let[e,t]of[-77,-47,-9,0,9,47,77].entries())for(let n=-475;n<476;n++){let s=n*.42,r=e===3?1.1:2.35,o=l=>t+r*Math.sin(l*.077+e*4)+.67*Math.sin(l*.17),a=.68+.26*Math.cos(s*.34+e)+.15*Math.sin(n*45);i.save(),i.translate(o(s),s),i.rotate(-Math.atan(o(s+.5)-o(s-.5)));for(let l of[-1,1])i.save(),i.translate(.96*l,0),i.fillStyle="rgba(72,108,144,"+.15*a+")",i.fillRect(-.36,-.22,.72,.46),i.fillStyle="rgba(54,79,115,"+.34*a+")",i.rotate(l*.35),i.fillRect(-.23,-.095,.46,.19),i.restore();i.restore()}}var Zy=`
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
}`,Jy=`varying vec2 st;
void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,on=Math.random,ai=Y;function xp(i,e){let t=new Bn,n=new Vs(Uint8Array.from({length:4096},()=>on()*256),64,64,Jr);n.wrapS=n.wrapT=vs,n.magFilter=n.minFilter=bn,n.needsUpdate=!0;let s=M=>(i.add(M),M.visible=!1,M),r=[],o=[],a=[],l=[],c=new Po(16744489,0,24,1.65);i.add(c);let h=0,f=new sn,u=new ai(0,0,1),p=new tt,x=s(new Hs(new si,new Jt,380)),v=s(new Hs(t,new hn({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-1,vertexShader:"varying vec2 st;void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 st;
   void main(){
    vec2 p=st*2.-1.;float v=atan(p.y,p.x);
    float d=length(p)+.055*sin(v*17.)+.087*cos(7.*v);
    float edge=smoothstep(.37,.53,d);
    gl_FragColor=vec4(mix(vec3(.014,.019,.028),vec3(.56,.63,.7),edge),1.-smoothstep(.4,.93,d));
    #include <colorspace_fragment>
   }`}),80));x.frustumCulled=v.frustumCulled=!1;function m(M,_,d,y,A){let E=r.find(I=>!I.visible);if(!E&&r.length<76&&(E=s(new Rt(t,new hn({uniforms:{phase:{value:0},field:{value:n},seed:{value:0},heat:{value:0}},vertexShader:Jy,fragmentShader:Zy,transparent:!0,depthWrite:!1}))),r.push(E)),!E)return;let P=E.material.uniforms;P.heat.value=A,P.seed.value=on()*47,E.position.copy(M),Object.assign(E,{visible:!0,velocity:_,size:d,life:y,age:0,spin:on()*6})}function g(M,_,d,y,A,E,P){for(let I=0;I<d;I++){let U=new ai(on()-.5,on()-.4,on()-.5).normalize();U.dot(_)<0&&U.reflect(_),U.addScaledVector(_,.18).multiplyScalar(A*(.34+on()*.69)),a.length===x.instanceMatrix.count&&a.shift(),a.push({p:M.clone(),v:U,life:(.22+on()*.42)*(A>12?1.75:1),color:y[I%y.length],size:E*(.45+on()),hot:P})}}function w(M,_){if(M.k==="collapse")for(let U of l){let R=U.matrix.elements;Math.abs(R[12]-M.x)<7.5&&Math.abs(R[14]-M.z)<6.5&&R[13]<5&&(U.life=0)}if(M.k==="fire")for(let[U,R,B,z,N]of M.impacts||[]){if(M.i!==_&&["suit","vehicle"].includes(z))continue;let W=new ai;N&&W.setComponent(Math.abs(N)-1,Math.sign(N));let F=z==="snow"||z==="ice",K=z==="pine"||z==="lodge",$=["freight","door","rail","vehicle","crane","case"].includes(z),me=new ai(U,R,B).addScaledVector(W,z==="freight"?.104:z==="snow"?.052:.03),Le=M.gun===7?2.2:M.gun===1?1.55:M.gun===3?.74:1;N&&!["pine","door"].includes(z)&&(l.length===80&&l.shift(),f.position.copy(me),f.quaternion.setFromUnitVectors(u,W),f.rotateZ(on()*6),f.scale.setScalar(Le*(F?.29:.21)),f.updateMatrix(),l.push({matrix:f.matrix.clone(),life:F?6:24}));let D=F?[14874879,8826325,16777215]:K?[8934960,13804398,4731430]:$?[16757049,16740387,16775365]:z==="suit"?[16304539,5596538,13625851]:[11188167,5854552,15002354];g(me,W,M.gun===3?5:$?17:11,D,$?10:5,$?.022*Le:.044*Le,$),m(me,W.clone().multiplyScalar(.56).add(new ai(.23,.61,0)),Le*(F?1.3:.8),F?.61:.37,F?-1:0)}if(!["blast","burst","pulse"].includes(M.k))return;let d=M.k==="blast",y=M.k==="pulse"&&M.type!==4,A=d?1.48:y?.53:.91,E=new ai(M.x,M.y+.52,M.z);for(let U=0;U<(y?5:11);U++){let R=U*2.4,B=on()*1.55*A,z=new ai(Math.cos(R)*B,on()*1.7*A,Math.sin(R)*B);m(E.clone().addScaledVector(z,.52),z.add(new ai(.45,1.47,0)),A*(3+on()*4),y?.89:1.25+on()*1.1,y?-1:1)}let P=new ai;g(E,P,95,y?[13236991,5229300]:[16774565,16752676,16731919],20*A,.043,!0),g(E,P,34,[3490646,1778740,10001824],14*A,.13,!1);let I=o.find(U=>!U.visible);!I&&o.length<6&&(I=s(new Rt(new Xs(.94,1,64),new Jt({transparent:!0,side:rn,depthWrite:!1,blending:$i}))),o.push(I)),I&&(I.position.copy(E),I.rotation.x=-Math.PI/2,I.material.color.set(y?8977151:16763783),I.age=0,I.visible=!0,I.radius=A*8),c.position.copy(E),c.color.set(y?9038591:16746795),c.intensity=A*120,h=Math.max(h,.047*A*Math.max(0,1-e.position.distanceTo(E)/28))}let S=-1;function b(M,_){if(_.time-S>.14){S=_.time;for(let y of _.fires)if(_.time>=y.start){let A=hs(y.line);for(let E=0;E<=A;E+=3.4){let P=no(y.line,E),I=P.x+(on()-.5)*3,U=P.z+(on()-.5)*3,R=rt(I,U,_.map);for(let z of _.ceilings)Math.abs(I-z.x)<z.w&&Math.abs(U-z.z)<z.d&&(R=Math.max(R,z.h));let B=new ai(I,R+.6,U);m(B,new ai(.5,4+on()*2,.18),5+on()*2,.79,1),g(B,new ai(0,1,0),2,[16759361,16730640],6,.034,!0)}}}c.intensity*=Math.exp(-M*9),e.rotateX((on()-.5)*h),e.rotateZ((on()-.5)*h),h*=Math.exp(-M*7);for(let y of r)if(y.visible){let A=(y.age+=M)/y.life;if(A>=1){y.visible=!1;continue}y.material.uniforms.phase.value=A,y.position.addScaledVector(y.velocity,M),y.scale.setScalar(y.size*(.2+.53*(1-Math.exp(-A*10))+.44*A)),y.quaternion.copy(e.quaternion),y.rotateZ(y.spin+A*.55)}for(let y of o)if(y.visible){let A=(y.age+=M)/.49;y.scale.setScalar(y.radius*Math.sqrt(A)),y.visible=A<1,y.material.opacity=.69*(1-A)}let d=0;for(let y=a.length-1;y>=0;y--){let A=a[y];if((A.life-=M)<=0){a.splice(y,1);continue}A.v.y-=M*13,A.p.addScaledVector(A.v,M),A.v.multiplyScalar(Math.exp(-M*1.8));let E=A.size*Math.min(1,A.life*7);f.position.copy(A.p),f.quaternion.setFromUnitVectors(u,A.v.clone().normalize()),f.scale.set(E,E,A.hot?E*(1+A.v.length()*.72):E*1.55),f.updateMatrix(),x.setMatrixAt(d,f.matrix),x.setColorAt(d++,p.set(A.color))}x.visible=!!d,x.count=d,d&&(x.instanceMatrix.needsUpdate=x.instanceColor.needsUpdate=!0),d=0;for(let y=l.length-1;y>=0;y--)(l[y].life-=M)<=0?l.splice(y,1):v.setMatrixAt(d++,l[y].matrix);v.count=d,v.visible=!!d,v.instanceMatrix.needsUpdate=!0}return{event:w,draw:b,dispose(){n.dispose(),x.dispose(),v.dispose()}}}function yp(i){let e=Array.from({length:6},af),t=new sn,n=new tt,s=new tt(15017499),r=new tt(16768323),o=new Hs(new Bn(.246,.49).rotateX(-Math.PI/2),new hn({depthWrite:!1,transparent:!0,vertexShader:`varying vec2 coords;varying vec3 tint;
   void main(){coords=uv;tint=instanceColor;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 coords;varying vec3 tint;
   void main(){
    vec2 p=coords*2.-1.;
    float sole=length(vec2(p.x,(p.y-.35)*1.56));
    float heel=length(vec2(p.x*1.29,(p.y+.63)*2.85));
    float edge=min(sole,heel);
    float tread=step(.23,fract((p.y-.23*abs(p.x))*4.));
    gl_FragColor=vec4(tint*(.52+.48*tread),(1.-smoothstep(.82,1.,edge))*tint.r);
    #include <colorspace_fragment>
   }`}),384);return o.frustumCulled=!1,o.visible=!1,i.add(o),{dispose(){o.dispose()},draw(a,l,c){let h=0;for(let f of a.players)if(f.i%2!==l.i%2)for(let u of e[f.i](a.time,l,f)){let p=(w,S)=>u.roof?u.y:rt(w,S,a.map),x=p(u.x,u.z),v=(p(u.x+.2,u.z)-p(u.x-.2,u.z))/.4,m=(p(u.x,u.z+.2)-p(u.x,u.z-.2))/.4;t.position.set(u.x,x+.068,u.z),t.quaternion.setFromUnitVectors(new Y(0,1,0),new Y(-v,1,-m).normalize()),t.rotateY(-u.yaw),t.updateMatrix();let g=Math.max(0,1-(a.time-u.at)/10);o.setMatrixAt(h,t.matrix),o.setColorAt(h++,n.copy(s).lerp(r,g*g).multiplyScalar(Math.min(1,g*3)))}o.visible=h>0,o.count=h,h&&(o.instanceMatrix.needsUpdate=o.instanceColor.needsUpdate=!0)}}}var Qs=new Map,uc=new Map;function Ve(i,e=0,t=0,n=0){let s=new Xi;return i.add(s),s.position.set(e,t,n),s}function ln(i,e,t,n,s,r,o,a,l,c=0,h=0,f=0){uc.has(e)||uc.set(e,e==="edge"?new qo(1,1,1,1,.095):e==="box"?new si:e==="orb"?new kr(1,16,12):e==="puff"?new Or(1,0):e==="ring"?new Br(.54,.105,9,32):e==="cyl"?new Ws(1,1,1,16):new To(1,1,e==="peak"?5:12)),Qs.has(t)||Qs.set(t,t===Je?new Jt({color:t}):new Kn({color:t}));let u=new Rt(uc.get(e),Qs.get(t));return i.add(u),u.position.set(n,s,r),u.scale.set(o,a,l),u.rotation.set(c,h,f),u}var le=(i,...e)=>ln(i,"edge",...e),X=(i,...e)=>ln(i,"box",...e),mt=(i,...e)=>ln(i,"orb",...e),Oe=(i,...e)=>ln(i,"cyl",...e),Yo=(i,...e)=>ln(i,"cone",...e),dc=(i,...e)=>ln(i,"ring",...e);function Lt(i){let e=[],t=i.matrixWorld.clone();i.updateWorldMatrix(!0,!0),t.copy(i.matrixWorld).invert(),i.traverse(s=>{if(!s.isMesh)return;let r=s.geometry.index?s.geometry.toNonIndexed():s.geometry.clone();r.applyMatrix4(t.clone().multiply(s.matrixWorld)),r.deleteAttribute("uv");let o=new Float32Array(r.attributes.position.count*3),a=s.material.color.clone();s.material.isMeshBasicMaterial&&a.multiplyScalar(2.9);for(let l=0;l<o.length;l+=3)a.toArray(o,l);r.setAttribute("color",new $t(o,3)),e.push(r)}),i.clear();let n=new Rt(hc(e),new Kn({vertexColors:!0}));return n.castShadow=n.receiveShadow=!0,i.add(n),n}var Je=16760412,an=14806522,Me=5662069,St=1251872,fe=2371645,Et=922910,er=2246234,ot=15688994,Xt=12701146,ci=11962450,_e=Math.PI;function at(i,e,t,n,s,r=s){let o=new Y(...t),a=new Y(...n).sub(o),l=X(i,e,...o.addScaledVector(a,.5).toArray(),s,a.length(),r);return l.quaternion.setFromUnitVectors(new Y(0,1,0),a.normalize()),l}function Ky(i,e,t){let n=Ve(i,e.x,0,e.z),s=[12013348,1535369,9662795][t],r=[8491675,5795460,8221032][t];for(let o of e.parts){let a=o.x-e.x,l=o.z-e.z,c=2*o.w,h=2*o.d,f={tread:Me,roof:an,deck:4542037,divider:fe,sill:r,post:fe,lintel:s}[o.k]||r;X(n,f,a,(o.h+o.base)/2,l,c,o.h-o.base,h),o.k==="tread"&&(X(n,fe,a,o.h+.008,l,c,.016,.294),X(n,Je,a,o.h+.022,l+Math.sign(a)*.112,c-.22,.031,.038)),o.k==="sill"&&X(n,fe,a,o.h-.04,l,c,.095,h+.14)}X(n,Me,0,.012,0,11.4,.024,11.4);for(let o=0;o<e.levels;o++){let a=o*4;for(let l of[-1,1]){let c=Ve(n,0,a,l*5.8);c.rotation.y=l===1?0:_e,X(c,fe,0,3.82,.26,12.28,.31,.36),X(c,an,0,3.99,.27,12.37,.082,.4);for(let f of[-1,1]){X(c,fe,f*5.67,1.83,.16,.67,3.66,.49),X(c,Xt,f*5.67,2.06,.41,.16,1.68,.024);for(let u=0;u<3;u++)X(c,fe,f*4,.23+u*.25,.21,3.2,.031,.031)}if(!o)for(let f of[-1,1]){X(c,Je,0,3.23,f*.34,3.78,.105,.12);for(let u of[-1,1])X(c,s,2.14*u,1.5,f*.31,.2,3,.17)}let h=Ve(n,l*5.8,a,0);h.rotation.y=l*_e/2,X(h,s,0,3.12,.22,11.5,.98,.05);for(let f=-5;f<=5;f++)X(h,Me,f,1.98,.27,.073,3.96,.1);for(let f of[-1,1]){X(n,fe,0,a+3.68,f*3.75,3.5,.15,.44),X(n,Je,0,a+3.58,f*3.75,3.2,.045,.3),X(n,fe,0,a+.036,f*4.44,3.98,.03,1.27);for(let u=-2;u<=2;u++)X(n,Me,u*.71,a+.053,f*4.44,.065,.014,1.26)}for(let f=0;f<=o;f++)for(let u of[-.25,.25])X(c,Je,(f-o/2)*.3,3.15,u,.15,.47,.045);for(let f=0;f<=o;f++)X(h,Je,(f-o/2)*.34,2,-.24,.16,1.16,.055)}if(o<e.levels-1){let l=o?-1:1;for(let c=0;c<3;c++)for(let h of[-1,1])at(n,Je,[l*4.05+h*.55,a+.07,l*(4.7-.44*c)],[l*4.05,a+.07,l*(4.41-.44*c)],.09);X(n,s,l*2.6,a+4.89,0,.25,.21,6.04),at(n,ci,[l*5.41,a+1,l*3],[l*5.41,a+5,-l*3],.096);for(let c of[-1,1])X(n,Je,l*2.6,a+2.5,c*3.01,.13,4.8,.031)}}Lt(n)}function jy(i,e){for(let M of i.halls)Ky(e,M,i.map);let t=91,n=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,s=Ve(e),r=Ve(e),o=mp(e,i.map),a=new Eo,l=a.load("snow.webp");l.wrapS=l.wrapT=vs,l.colorSpace=jt,l.anisotropy=4;let c=lp(a,l),h=c.coat,f=up(e,a,i.map,()=>{fc.shadowMap.needsUpdate=!0});hp(e,i.map,h);let u=a.load("range.webp");u.wrapS=Ms,u.repeat.set(2,1),u.colorSpace=jt;let p=new Rt(new kr(505,96,64),new Jt({side:Sn,map:u,color:[16775672,8492992,13952760][i.map],fog:!1})),x=p.geometry.attributes.uv;for(let M=0;M<x.count;M++){let _=x.getY(M)-.5;x.setY(M,.45+.55*Math.tanh(_*5.6))}p.rotation.y=.86,p.visible=!!u.image,e.add(p),p.userData.surfaces=c;let v=document.createElement("canvas");v.width=1024,v.height=2048;let m=v.getContext("2d");m.fillStyle="#fff",m.fillRect(0,0,1024,2048),m.translate(512,1024),m.scale(4,2048/448);for(let M=-88;M<88;M+=2)for(let _=-160;_<160;_+=2)Un(M,_,i.map)<-.8&&(m.fillStyle="#98bfd3",m.fillRect(M,_,2.03,2.03));gp(m);for(let M of i.walls)if(!(M.hall!=null||M.base||M.hut!=null))for(let _=0;_<7;_++){let d=_*.35;m.fillStyle="rgba(22,47,76,.115)",m.fillRect(M.x-M.w-d,M.z-M.d-d,2*(M.w+d),2*(M.d+d))}for(let M of i.caves){let _=m.createLinearGradient(M.x-6,M.z,M.x+6,M.z);_.addColorStop(0,"#235c82"),_.addColorStop(.5,"#6bb4c9"),_.addColorStop(1,"#22618a"),m.fillStyle=_,m.fillRect(M.x-10,M.z-M.d,20,M.d*2);for(let d=-1;d<=1;d+=2)m.fillStyle="#94dbea",m.fillRect(M.x-4,M.z+d*(M.d+1),8,.46)}let g=new Bn(256,448,128,224),w=g.attributes.position;for(let M=0;M<w.count;M++)w.setZ(M,Un(w.getX(M),-w.getY(M),i.map));g.computeVertexNormals();let S=new Rt(g,new Kn({map:new ws(v),color:14740983}));S.receiveShadow=!0,S.rotation.x=-_e/2,e.add(S),S.material.map.colorSpace=jt,S.material.map.anisotropy=4,h(S.material,"ground");for(let M of[1,-1]){let _=Ve(s,48*M,0,47*M);M<0&&(_.rotation.y=_e),X(_,Me,0,2.49,-5,10,5,10),X(_,Me,0,2.32,9,10,.36,Math.hypot(18,5),Math.atan(5/18));for(let d=0;d<18;d++){X(_,fe,0,5.02-d*5/18,d,9.9,.058,.14,.27);for(let y of[-1,1])X(_,d%3?Xt:ot,y*4.3,5.05-d*5/18,d,.38,.03,.87,.27)}}for(let M=0;M<4;M++){let _=Ve(s);_.rotation.y=M*_e/2;let d=M%2?200:88,y=M%2?88:200;for(let A=-d;A<d;A+=8){let E=M%2?Un(y,-A,i.map):0;X(_,Me,A,E+1,y+.5,.23,3.3,.23),X(_,ot,A,E+2.3,y+.5,.29,.4,.29);for(let P of[.5,1.7])at(_,Me,[A,E+P,y+.5],[A+8,P+(M%2?Un(y,-A-8,i.map):0),y+.5],.09);for(let P=0;P<(i.map===2?5:3);P++){let I=A+n()*8,U=y+2+n()*9,R=Math.cos(_.rotation.y),B=Math.sin(_.rotation.y),z=R*I+B*U,N=R*U-B*I;f.pine(z,Un(z,N,i.map),N,6+n()*(i.map===2?15:11),!0)}}}if(i.hold)for(let M=0;M<64;M++){let _=Ve(s);_.rotation.y=2*_e*M/64,X(_,Je,0,.082,zn.r,1.07,.14,.29),M%8===0&&(Oe(_,fe,0,.76,zn.r,.105,1.54,.105),Oe(_,Je,0,1.32,zn.r,.133,.67,.133))}function b(M,_,d,y){let A=Ve(M,_,2.24,d);A.rotation.y=y,X(A,fe,0,0,0,1.13,1.39,.074);for(let E of[-1,1]){X(A,Je,E*.536,0,.052,.055,1.39,.04);for(let P of[-.2,.25])at(A,7471079,[E*.353,P-.14,.064],[0,P+.15,.064],.135,.065)}}for(let M of i.roofs){if(M.building){summitOps.ladder(s,M);continue}let _=Ve(s,M.x,0,M.z);if(M.j<0&&(_.rotation.y=_e),M.crane){for(let d of[-1,1]){for(let y of[-1,1]){X(_,ot,.64*y,7.46,d*3.83,.15,14.92,.16);for(let A of[1.1,5.4,9.6,13.77])X(_,fe,.64*y,A,d*2.83,.13,.14,2);X(_,Je,.63*y,2.4,d*3.94,.12,1,.09)}b(_,0,d*3.98,d<0?_e:0);for(let y=.25;y<14.45;y+=.4)X(_,Xt,0,y,d*3.85,1.24,.09,.15);X(_,ot,0,13.82,3.68*d,7.36,.24,.1),X(_,ot,3.68*d,13.82,0,.1,.24,7.36);for(let y=-3;y<=3;y+=1.5)X(_,Je,y,13.82,3.75*d,.7,.13,.08),X(_,Je,3.75*d,13.82,y,.08,.13,.7)}continue}if(M.tower){for(let d of[-1,1]){for(let y of[-1,1]){X(_,ot,7.48*d,7.64,.6*y,.16,15.28,.14),X(_,Me,6*d,7,4*y,.84,14,.84);for(let A=1;A<14;A+=4)X(_,ot,6*d,A,4*y,.9,.39,.9)}b(_,7.68*d,0,d*_e/2);for(let y=.23;y<14.9;y+=.39)X(_,Xt,d*7.52,y,0,.17,.087,1.24);for(let y of[6.4,13.7]){X(_,fe,0,y,4*d,12.75,.43,.74),X(_,Me,6*d,y,0,.66,.46,8.4);for(let A of[-1,1])at(_,Me,[-6*A,y-6,4*d],[6*A,y,4*d],.22),at(_,Me,[6*d,y-6,-4*A],[6*d,y,4*A],.22)}X(_,ot,0,14.1,5.31*d,14.6,.29,.1);for(let y=-5;y<=5;y+=2)X(_,Je,y,14.1,5.38*d,.85,.13,.12)}Oe(_,fe,3.7,18,2,.075,5.8,.075),mt(_,Je,3.7,20.95,2,.18,.21,.18),X(_,ot,2.83,20.3,2,1.76,.85,.08),X(_,Xt,2.83,20.3,2,.3,.85,.1);continue}for(let d of[-1,1]){X(_,ot,-7.49,2.68,d*.63,.14,5.34,.14);for(let y of[1,3.6])X(_,fe,-7.23,y,d*.63,.51,.15,.15);X(_,Me,d*6.9,2.17,5.31,.25,4.4,.24),X(_,Je,d*5.45,4.12,5.38,1.95,.18,.18),X(_,ot,d*4,5.16,-5.12,5.45,.18,.05)}b(_,-7.66,0,-_e/2);for(let d=.24;d<4.75;d+=.39)X(_,Xt,-7.52,d,0,.15,.082,1.28);for(let d of[[1,5],[6.65,1]]){let y=Ve(_,d[0],0,d[1]);d[0]>3&&(y.rotation.y=_e/2);for(let A of[-1,1]){X(y,fe,2.11*A,1.55,0,.25,3.1,.84);for(let E=0;E<6;E++)X(y,ot,2.11*A,.26+E*.47,0,.26,.2,.85,0,0,-.34)}X(y,fe,0,3.21,0,4.62,.41,1);for(let A of[-1,1])X(y,Je,0,3.24,.51*A,2.9,.107,.07)}}for(let M of i.solid){if(M.hall!=null||M.hut!=null||["door","cliff","spire","vault"].includes(M.k))continue;let{k:_,x:d,z:y,w:A,d:E,h:P,base:I}=M;if(_==="pine"){f.pine(d,Un(d,y,i.map),y,8.5+n()*3);continue}let U=Ve(s,d,I,y);P-=I,A<E&&(U.rotation.y=_e/2,[A,E]=[E,A]);let R=["lab","lodge","radar","shed"].includes(_),B=R?[9872817,4544880,6636601][i.map]:_==="freight"?[10963763,2775408,5333093,8806977][Math.floor(n()*4)]:_==="crane"?14710816:_==="case"?5067852:8622235;if(_==="rock"){let z=new qo(2,2,2,3,.57),N=z.attributes.position;for(let F=0;F<N.count;F++){let K=N.getX(F),$=N.getY(F),me=N.getZ(F),Le=.99+.047*Math.sin(6*K+5*me+y)*Math.cos(6*$+d)-.08*$;N.setXYZ(F,K*Le,Math.min(1,$+.087*Math.sin(4*K+3*$+y)*Math.cos(4*me+d)),me*Le)}z.deleteAttribute("uv"),z.deleteAttribute("normal");let W=ln(r,"puff",Me,d,I+P*.32,y,M.w,P*.68,M.d);W.geometry=tu(z),W.geometry.computeVertexNormals();for(let F=0;F<3;F++)ln(r,"orb",Me,d+Math.cos(2.1*F+d)*M.w*.79,I+P*.1,y+Math.sin(2.1*F+d)*M.d*.79,M.w*.32,P*(.22+.06*F),M.d*.29);continue}if(_==="freight"&&o.cargo(d,y,A,E,P,U.rotation.y),X(U,B,0,P/2,0,A*2,P,E*2),X(U,an,0,P+.035,0,A*2+.07,.09,E*2+.07),!((_==="rail"||_==="barrier"||_==="roof")&&(X(U,_==="barrier"?ot:fe,0,P-.19,0,A*2+.05,.15,E*2+.06),_==="rail"))){if(_==="crane"&&(X(U,B,0,P-1,-9,2,1.2,26),X(U,fe,0,P-.8,-18,1,1.6,2),X(U,St,0,P-3.5,-18,.07,5,.07),X(U,ot,0,P-6,-18,1,.6,1),X(U,Me,0,P+1,0,3,2,4),at(U,Me,[0,P+2,0],[0,P,-20],.11)),_==="lab"||_==="shed"){let z=Ve(U,-A*.54,P,-E*.47);for(let N of[-1,1]){at(z,Me,[N*.97,0,0],[N*.32,8,0],.106);for(let W=0;W<4;W++)at(z,Me,[N*(.97-.163*W),2*W,0],[-N*(.81-.163*W),2*W+2,0],.064)}X(z,St,0,7.15,0,1.73,.12,.12),X(z,Je,0,8.24,0,.19,.19,.19),at(z,Me,[0,0,0],[0,10,0],.07),o.beacon(...z.localToWorld(new Y(0,8.24,0)).toArray())}if(_==="radar"){Oe(U,fe,0,P+.66,0,3.75,1.32,3.75),ln(U,"puff",an,0,P+3,0,5.7,5.7,5.7).geometry=$y;for(let z=0;z<10;z++)X(U,z%2?Je:Me,Math.cos(z*_e/5)*3.78,P+.85,Math.sin(z*_e/5)*3.78,.25,.25,.25)}if(R)if(X(U,fe,0,P-.25,0,A*2+.36,.4,E*2+.36),_==="lodge"){for(let z of[-1,1])for(let N=0;N<12;N++)X(U,B,z*(A-.04),P+N*.18,0,.13,.19,2*E*(1-N/12));for(let z of[-1,1])X(U,an,0,P+1.05,z*E*.52,2*A+1,.33,E*1.25,z*Math.atan(2.3/E));X(U,St,A*.5,P+.9,1,.9,3.6,.86)}else{X(U,Me,A*.42,P+.71,0,3,1.4,2.7),X(U,an,A*.42,P+1.44,0,3.15,.13,2.88);for(let z=0;z<6;z++)X(U,fe,A*.42,P+.3+z*.15,1.37,2.61,.077,.04);X(U,Me,-A+.8,P+3,0,.14,6,.14);for(let z=0;z<4;z++)X(U,z===3?Je:Me,-A+.8,P+4.4+z*.5,0,z===3?.28:1.5,.16,.16)}for(let z of[-1,1]){let N=Ve(U,0,0,E*z);if(z===-1&&(N.rotation.y=_e),R){for(let W=-A+.2;W<A;W+=.57)X(N,B,W,P/2,.024,.058,P,.064);X(N,fe,0,.4,.06,A*2,.8,.14),X(N,_==="lodge"?3288619:ot,0,P-1,.056,A*2,.48,.14);for(let W=-A+.7;W<A-1.6;W+=2.35){X(N,fe,W+1,P-2.1,.105,2.21,1.33,.14);for(let F of[-1,1])X(N,n()<.19?Je:er,W+1+.51*F,P-2.1,.186,.925,1.09,.04);X(N,an,W+1,P-2.78,.19,2.26,.1,.25)}X(N,Me,0,1.5,.2,2,3,.23),X(N,St,0,1.41,.32,1.69,2.79,.12),X(N,Je,0,2.97,.39,1.48,.117,.19),o.beacon(...N.localToWorld(new Y(0,2.97,.5)).toArray()),X(N,ci,.5,1.2,.38,.29,.07,.15)}if(_==="freight"||_==="case"){for(let W=-A+.25;W<A;W+=.4)X(N,new tt(B).multiplyScalar(.72).getHex(),W,P/2,.035,.19,P-.24,.087);for(let W of[-1,1])X(N,fe,W*(A-.12),P*.5,.066,.18,P,.16),X(N,_==="case"?ci:Xt,W*(A-.32),P-.4,.108,.24,.39,.04),X(U,fe,A*z,P*.5,W*E*.53,.08,P,.11);for(let W=0;W<=P;W+=2.7)X(N,fe,0,W,.05,A*2,.14,.14);if(_==="freight"){for(let W of[-1,1]){X(N,Me,W*(A-.28),P*.5,.14,.07,P-.06,.08);for(let F of[.43,1.98])X(N,fe,W*(A-.27),F,.18,.24,.14,.12);X(N,ci,W*(A-.27),.9,.2,.1,.28,.08)}continue}X(N,Xt,-A*.55,P-.7,.11,1,.62,.05);for(let W=0;W<4;W++)X(N,fe,-A*.55,P-.52-.1*W,.14,.8-W%2*.25,.045,.03)}if(_==="lintel"&&A>9&&Math.abs(y)===163){for(let W of[.13,P-.17])X(N,fe,0,W,.12,2*A,.28,.33),X(N,Me,0,W,.31,2*A,.066,.09);for(let W of[-1,1]){for(let F=0;F<4;F++){let K=4.25+F*1.9;X(N,fe,W*K,P*.5,.12,.2,P,.27),at(N,Me,[W*K,F%2?.26:P-.26,.14],[W*(K+1.9),F%2?P-.26:.26,.14],.21,.21)}X(N,fe,W*11.7,P*.5,.16,.57,P,.3);for(let F=0;F<5;F++)X(N,F%2?Et:ot,W*11.7,.54+F*.43,.325,.57,.28,.04,0,0,-W*.33);X(N,St,W*4.33,P-.69,.29,.77,.54,.36),X(N,Je,W*4.33,P-.71,.49,.57,.28,.05);for(let F=0;F<4;F++)X(N,Et,W*4.33-.24+F*.16,P-.71,.53,.028,.34,.03);X(N,ot,W*4.34,.84,.268,.18,.8,.09)}X(N,fe,0,P*.5,.105,8.24,1.47,.24),o.gate(d,I+P*.5,y+z*(E+.25),z);for(let W of[-1,1])o.beacon(d+4.33*W,I+P-.71,y+z*(E+.57));continue}if(_==="wall"||_==="lintel"){for(let W=-A+.25;W<A;W+=2.1)X(N,Me,W,P*.5,.03,.16,P,.07);X(N,ot,0,P-.52,.05,2*A,.25,.08)}}}}for(let M of i.pads)if(M.type==="tank"){let _=Ve(s,M.x,.015,M.z);X(_,Me,0,0,0,5.8,.05,7.5);for(let d of[-1,1])for(let y=-3;y<=3;y++)X(_,Je,d*2.53,.04,y,.56,.05,.48,0,-d*.3)}for(let M of i.pads)if(M.type==="heli"){let _=Ve(s,M.x,.01,M.z);Oe(_,Me,0,0,0,5.2,.04,5.2);for(let d of[-1,1])X(_,Xt,d,.032,0,.48,.02,3.7);X(_,Xt,0,.032,0,2,.02,.43);for(let d=0;d<32;d++){let y=d*_e/16;X(_,d%4?Xt:ot,4.6*Math.sin(y),.032,4.6*Math.cos(y),.89,.03,.26,0,y)}}h_(e,s,i,h),h(Lt(s).material),f.finish(),o.finish(),r.children.length&&h(Lt(r).material,"ridge");for(let M of[-1,1]){let _=document.createElement("canvas");_.width=512,_.height=160;let d=_.getContext("2d");d.fillStyle="#18242f",d.fillRect(0,0,512,160),d.fillStyle="#e8edef",d.font="bold 92px Arial",d.fillText(["KST","DRF","GHP"][i.map]+"    "+(M>0?"01":"02"),25,103),d.fillStyle="#e17834";for(let A=0;A<10;A++)d.fillRect(24+47*A,124,33,11);let y=new Rt(new Bn(3.34,1.04),new Kn({map:new ws(_)}));e.add(y),y.rotation.y=M===1?0:_e,y.position.set(3*M,1.59,56.64*M)}return p}var $y=new Or(1,3);function Qy(i){let e=Ve(i),t=Ve(e),n=5465695,s=11846338;le(t,fe,0,.8,0,3.52,1.14,5.45),le(t,n,0,1.26,0,3.85,.56,5.64),le(t,s,0,1.36,-2.77,3.68,.26,.94,-.42),le(t,Me,0,.97,-2.91,2.46,.35,.25);for(let a of[-1,1]){le(t,St,1.59*a,.57,0,.94,1.03,5.43);for(let l=-3;l<=3;l++)Oe(t,Me,2.056*a,.57,l*.737,.378,.086,.378,0,0,_e/2),Oe(t,fe,2.111*a,.57,l*.737,.184,.06,.184,0,0,_e/2);for(let l=0;l<17;l++)le(t,Et,1.64*a,.082,(l-8)*.33,.99,.14,.26);for(let l=-2;l<=2;l++)le(t,l===0?s:n,2.07*a,1.22,l*1.05,.19,.74,1),le(t,fe,2.17*a,1.3,l*1.05,.045,.073,.82);le(t,Je,1.52*a,1.36,-3.03,.33,.17,.1),le(t,ot,1.44*a,1.26,2.85,.39,.135,.081)}for(let a=0;a<10;a++)le(t,St,0,1.56,1.24+a*.14,2.1,.05,.07);Lt(t);let r=Ve(e,0,1.52,0);e.turret=r,Oe(r,fe,0,.12,0,1.49,.28,1.55),le(r,n,0,.59,.19,2.67,.87,2.82),le(r,s,0,1.02,.19,2.64,.11,2.79);for(let a of[-1,1])le(r,Me,a*1.32,.57,0,.34,.79,2.6,0,a*.11,a*.23),le(r,s,a*.77,.68,-1.25,1.16,.65,.43,-.28,-a*.22),le(r,ot,a*1.51,.58,.52,.088,.48,.33),Oe(r,Et,a*.67,1.21,1.15,.023,1.97,.023);Oe(r,fe,.46,1.13,.49,.56,.16,.56),le(r,er,-.51,1.23,-.49,.77,.32,.43),Lt(r);let o=Ve(r,0,.61,-1.26);e.gun=o,Oe(o,fe,0,0,-1.72,.165,3.94,.165,_e/2);for(let a of[.2,.81,2.86,3.56])Oe(o,a===2.86?ot:Me,0,0,-a,.217,.24,.217,_e/2);return Oe(o,Et,0,0,-3.7,.119,.024,.119,_e/2),Lt(o),e}function e_(i){let e=Ve(i),t=Ve(e),n=8778700;X(t,Et,0,.56,-.82,3.4,.43,.24),X(t,fe,0,.39,-.738,2.75,.087,.12),X(t,St,0,-.5,-.82,3.6,.47,.22),X(t,Me,0,-.293,-.73,2.5,.07,.17),X(t,fe,0,-.351,-.673,1.96,.105,.18,-.26);for(let r of[-1,1]){X(t,fe,.97*r,0,-.79,.44,1.1,.19,0,.22*r,-.15*r),at(t,Me,[r*.69,.38,-.75],[r*.815,-.31,-.75],.061,.075);for(let o=-4;o<=4;o++)Oe(t,Me,o*.16,.374,-.661,.015,.034,.015,_e/2);X(t,Et,r*.414,-.337,-.577,.335,.184,.036,-.21),X(t,er,r*.414,-.329,-.549,.286,.14,.024,-.21);for(let o=0;o<10;o++)X(t,o>7?Je:n,r*(.3+o*.026),-.3,-.534,.018,.037,.01);for(let o=0;o<3;o++)X(t,Me,r*.394,-.338-o*.013,-.521,.19-.031*o,.006,.008),X(t,ot,r*(.196+o*.027),-.329,-.54,.018,.034,.013);for(let o=0;o<7;o++)X(t,Et,r*(.56+o*.019),-.317,-.542,.012,.079,.054,-.23);for(let o=0;o<3;o++)Oe(t,o===2?ot:Me,r*(.072+o*.052),-.305,-.56,.018,.061,.018,_e/2);for(let o=0;o<8;o++)X(t,o%3?fe:Je,r*(.29+o*.035),.339,-.69,.024,.012,.01)}X(t,Et,0,.347,-.655,.36,.095,.077);for(let r=-5;r<=5;r++)X(t,r===0?Je:n,.022*r,.331,-.611,.006,r%2?.013:.024,.005);Lt(t);let s=Ve(e,0,-.33,0);e.barrel=s,Oe(s,Me,0,0,-1.83,.104,1.7,.104,_e/2);for(let r of[-1.15,-1.71,-2.12,-2.54])Oe(s,r===-2.12?ot:fe,0,0,r,.118,.087,.118,_e/2);return Lt(s),e}function t_(i){let e=Ve(i),t=Ve(e),n=Ve(e,0,1.49,-1.17),s=[],r=16052956;mt(t,r,0,1.07,0,.64,.74,1.4),mt(t,r,0,1.39,-.78,.6,.61,.82),mt(t,an,0,1.12,1.28,.21,.23,.18),mt(n,r,0,0,-.22,.47,.47,.56),mt(n,14868172,0,-.09,-.66,.31,.25,.34),mt(n,Et,0,-.04,-.94,.17,.11,.1);for(let o of[-1,1]){mt(n,r,o*.35,.35,-.14,.14,.15,.1),mt(n,fe,o*.35,.35,-.2,.071,.08,.048),mt(n,Et,o*.24,.09,-.68,.06,.054,.052);for(let a of[-1,1]){let l=Ve(e,.39*o,.94,.85*a);mt(l,r,0,-.31,0,.26,.62,.32),mt(l,an,0,-.8,-.085,.25,.15,.37),Lt(l),s.push({leg:l,phase:o*a})}}return Lt(t),Lt(n),o=>{if(e.visible=!!o,!o)return;let a=Math.sin(o.walk);e.position.set(o.x,o.y+.04*Math.abs(a),o.z),e.rotation.y=-o.yaw,n.rotation.x=o.swipe?.43*Math.sin(o.swipe*5):.08*a,t.rotation.x=o.swipe?.16:0;for(let{leg:l,phase:c}of s)l.rotation.x=a*.55*c}}function Mp(i,e,t=-1){let n=bp(i,e,t),s=Ve(n),r=Ve(n,0,4.65,0),o=e?4781020:16738358;for(let l of[-1,1])X(s,o,l*.329,1.31,0,.11,.14,.31);if(le(s,o,0,1.26,.402,.42,.096,.036),t===0){for(let l of[.49,-.29])X(s,1270347,0,1.17,l,.33,.33,.06),X(s,15663088,0,1.17,l,.084,.25,.074),X(s,15663088,0,1.17,l,.25,.084,.074);for(let l of[-1,1])X(s,1471057,.444*l,1.35,-.046,.02,.2,.206),X(s,Xt,.445*l,1.35,-.046,.032,.14,.05),X(s,Xt,.445*l,1.35,-.046,.032,.05,.14)}Lt(s);for(let l=-3;l<=3;l++){let c=l*.46,h=1.47-.33*c*c;mt(r,l===0||Math.abs(l)===3?o:6387590,c,h,0,.44,.49,1.72,0,0,-c*.52);for(let f of[-1,1])at(r,Xt,[c,h-.07,1.27*f],[Math.sign(c)*.23,-3.29,.16*f],.021)}Lt(r),n.chute=r;let a=ln(n,"puff",o,0,2.35,0,.15,.18,.15);return a.material=new Jt({color:o}),n.flag=a,n}function n_(i){let e=Array.from({length:6},(t,n)=>Mp(i,n<3,n%3));return(t,n)=>{for(let s of e)s.visible=!1;for(let s of t.squad){let r=e[(Ge(s.i,n)?0:3)+s.slot];r.visible=!0,r.position.set(s.x,s.y,s.z),r.rotation.y=-s.yaw,r.chute.visible=s.air,r.chute.rotation.z=.088*Math.sin(t.time*2.3+s.slot);let o=oe(s,t.players[n]);r.flag.visible=Ge(s.i,n)&&!s.air&&o>2.6,r.flag.material.color.setHex(s.slot?4781020:7077753),r.flag.scale.setScalar(Math.min(1,o/9)*(s.healing?.18+.035*Math.sin(t.time*9):.15)),s.healing&&summitOps.treating(t,s)&&(r.rotation.y=-Zt(s,summitOps.treating(t,s))),r.chest.rotation.x=(s.retreat?-.22:0)+s.hit*1.6-(s.healing?.36:.024*Math.cos(t.time*3)),r.scale.y=s.healing?.78:1;for(let a of[-1,1])r[a].rotation.x=s.air?.22+a*.2:a*.52*Math.sin(s.walk)}}}function i_(i,e){if(e==="tank")return Qy(i);let t=Ve(i),n=Ve(t),s=e==="heli";if(s){mt(n,fe,0,1.62,-.34,1.39,1.31,2.48),mt(n,er,0,1.87,-1.06,1.34,1.08,1.87),le(n,fe,0,1.38,.24,2.72,1.63,2.37),le(n,Me,0,1.27,-1.96,2,.31,1.53,.08),at(n,fe,[0,1.57,-2.93],[0,2.87,-1.86],.13),at(n,fe,[0,1.66,1],[0,2.46,6.65],.47,.52),at(n,fe,[0,2.17,6.06],[0,3.94,6.92],.23,.57),le(n,ot,0,3.76,6.84,.25,.24,.59),le(n,Me,0,2.54,5.76,3,.12,.48);for(let r of[-1,1]){le(n,Me,1.38*r,1.42,.18,.078,1.52,1.72),le(n,Et,1.419*r,1.916,.14,.054,.794,1.62);for(let o of[-1,1])le(n,er,1.45*r,1.92,.14+o*.39,.052,.676,.718);le(n,St,r*1.438,1.48,.734,.044,.067,.27);for(let o=0;o<8;o++)X(n,Me,r*1.177,2.71,.33+.105*o,.05,.442,.046,.27);le(n,Je,r*1.46,1.03,-.51,.04,.1,.21),le(n,ot,r*1.437,1.07,.22,.04,.069,1.14),at(n,Me,[1.57*r,.39,-.89],[1.57*r,.39,.98],.078),at(n,fe,[1.42*r,1.34,-1.24],[r,2.84,-.83],.15),le(n,ot,1.38*r,1.24,.14,.035,.23,2.52),Oe(n,St,r*.75,2.7,.93,.42,2.5,.42,_e/2),Oe(n,Me,r*.75,2.7,2.04,.43,.13,.43,_e/2);for(let o of[-1.13,1.13])at(n,Me,[1.5*r,.21,o],[.85*r,.94,o],.13);at(n,fe,[r*1.55,.13,-2],[r*1.55,.13,2.2],.16),at(n,fe,[r*1.55,.13,-2],[r*1.55,.43,-2.56],.16),le(n,Je,r*.7,1.1,-2.46,.4,.15,.13)}Oe(n,Me,0,3.16,0,.18,1.1,.18)}else{le(n,Et,0,.31,.58,.71,.54,1.65);for(let r=0;r<13;r++)le(n,fe,0,.29,r*.126-.1,.78,.57,.06);le(n,St,0,.73,.64,.75,.32,1.4),le(n,fe,0,.63,-.51,1.26,.52,1.48,.18),le(n,ot,0,.87,-.57,1.17,.33,1.23,.28),le(n,er,0,1.19,-.52,.96,.59,.08,.61),le(n,fe,0,1.23,-.04,1.14,.09,.1),le(n,St,0,1.03,-.04,.14,.46,.17);for(let r of[-1,1])le(n,fe,r*.74,.09,-.77,.23,.12,1.59),le(n,fe,r*.74,.19,-1.76,.23,.12,.52,.45),le(n,Je,r*.31,.72,-1.26,.38,.21,.06,.2),at(n,Me,[r*.74,.15,-.7],[r*.35,.63,-.5],.16),at(n,ot,[r*.74,.15,-1.2],[r*.52,.76,-.61],.07),le(n,Me,r*.53,.48,.56,.32,.09,1.34);le(n,fe,0,.61,1.38,.79,.24,.12),le(n,14693650,0,.69,1.446,.54,.087,.042),le(n,3160123,0,.938,.312,.611,.22,.945,.1),le(n,St,0,1.071,-.445,.82,.14,.336,.28),le(n,Me,0,1.294,-.445,.85,.044,.09,.54);for(let r of[-1,1]){at(n,fe,[.48*r,.92,-.684],[.44*r,1.41,-.327],.06),le(n,Et,r*.56,1.212,-.02,.304,.108,.123),le(n,ot,r*.625,.723,-.458,.094,.42,.87,.29,0,-r*.25);for(let o=0;o<4;o++)X(n,St,r*.671,.73,-.8+.12*o,.052,.24,.065,.54);for(let o=0;o<3;o++)Oe(n,Me,.39*r,.28,.16+o*.49,.202,.055,.202,0,0,_e/2),Oe(n,fe,.425*r,.28,.16+o*.49,.122,.05,.122,0,0,_e/2);at(n,Me,[r*.36,.49,1.41],[r*.31,.99,1.114],.063),le(n,fe,r*.33,.949,.955,.067,.084,.392,.15)}le(n,St,0,.976,1.115,.706,.063,.09)}if(Lt(n),s){t.rotor=Ve(t,0,3.72,0),t.tail=Ve(t,.24,3,6.68);for(let r=0;r<2;r++)le(t.rotor,Et,0,0,0,12,.07,.25,0,r*_e/2),le(t.tail,Me,0,0,0,.07,2,.13,r*_e/2)}return t}function bp(i,e=!0,t=-1){let n=Ve(i),s=Ve(n),r=e?8886949:7826275,o=e?9952489:16747595;mt(s,r,0,1.14,0,.352,.404,.269),le(s,fe,0,1.12,-.053,.55,.56,.421);for(let a of[-1,1]){mt(s,r,a*.313,1.34,-.023,.139,.153,.18),le(s,o,a*.33,1.326,-.157,.164,.055,.088);for(let l=0;l<4;l++)X(s,Me,.154*a,1.18+.04*l,-.267,.21,.017,.026);for(let l=0;l<3;l++)X(s,8622490,.13*a,1.19+.051*l,.405,.21,.023,.023)}le(s,fe,0,1.13,.27,.55,.62,.25),le(s,Xt,0,1.36,0,.61,.23,.45),le(s,4871514,0,1.026,.41,.48,.262,.11),le(s,St,0,1.119,.463,.47,.034,.02);for(let a=0;a<3;a++)X(s,fe,0,.95+.048*a,.47,.434,.022,.027);Oe(s,5464426,0,1.404,.297,.092,.59,.092,0,0,_e/2),le(s,fe,-.253,1.24,.222,.15,.313,.182),at(s,Et,[-.261,1.36,.25],[-.316,1.91,.305],.017),Oe(s,St,0,1.718,0,.26,.041,.287);for(let a of[-1,1])X(s,Et,.168*a,1.402,.29,.053,.206,.19),X(s,Me,.168*a,1.418,.388,.044,.074,.015),le(s,St,.218*a,1.62,.021,.098,.198,.168),le(s,r,.235*a,1.626,.022,.092,.14,.13),at(s,fe,[.19*a,1.47,.08],[.21*a,1.01,-.208],.078),le(s,3687496,.32*a,1.365,-.041,.221,.22,.311);for(let a=-1;a<=1;a++)le(s,fe,a*.158,1,-.22,.14,.26,.14);mt(s,St,0,1.6,-.03,.213,.265,.24),mt(s,r,0,1.74,0,.26,.19,.285);for(let a of[-1,1]){le(s,fe,a*.247,1.747,0,.032,.076,.291);for(let l=0;l<3;l++)X(s,r,a*.267,1.75,.082-l*.078,.015,.035,.042);le(s,fe,a*.097,1.64,-.232,.223,.158,.117,0,-a*.29),le(s,e?2725550:14972441,a*.098,1.643,-.25,.192,.122,.107,0,-a*.29),le(s,e?11529466:16764269,a*.098,1.674,-.305,.159,.018,.01,0,-a*.29),at(s,Me,[a*.184,1.59,-.123],[a*.08,1.493,-.257],.048);for(let l=0;l<3;l++)X(s,Me,a*.059,1.493+l*.026,-.265,.074,.012,.018);mt(s,fe,.112,1.36,-.625+a*.161,.088,.085,.101)}le(s,3161671,0,1.516,-.21,.202,.116,.098),le(s,o,0,1.83,.238,.16,.034,.034);for(let a=-1;a<=1;a++)X(s,Me,a*.151,1.075,-.291,.111,.046,.024);le(s,fe,0,1.86,-.23,.24,.13,.15);for(let a of[-1,1]){at(s,Me,[.31*a,1.38,0],[.37*a,1.1,-.29],.22),at(s,Xt,[.37*a,1.1,-.29],[.12,1.37,-.6+a*.18],.17),le(s,St,.31*a,.81,0,.18,.18,.32);let l=Ve(n,a*.16,.84,0);n[a]=l,le(l,Me,0,-.237,0,.266,.402,.295,-.054),le(l,4740705,0,-.535,0,.224,.332,.247,.046),le(l,fe,0,-.6,0,.237,.059,.26),le(l,3424329,.119*a,-.294,.019,.097,.235,.236),X(l,St,.128*a,-.242,.024,.108,.048,.242),le(l,St,0,-.669,0,.252,.146,.277),X(l,3161417,0,-.825,-.069,.282,.047,.41),le(l,fe,0,-.43,-.126,.25,.23,.14),le(l,St,0,-.753,-.066,.28,.2,.41),Lt(l)}le(s,Et,.12,1.39,-.54,.135,.17,.92),le(s,fe,.12,1.345,-1,.08,.08,.48),le(s,Me,.12,1.27,-.586,.086,.24,.149,-.18),Oe(s,fe,.12,1.51,-.48,.066,.23,.066,_e/2),Oe(s,o,.12,1.51,-.6,.048,.012,.048,_e/2);for(let a=0;a<6;a++)X(s,Me,.12,1.446,-.737-.04*a,.148,.046,.022);return Oe(s,St,.12,1.345,-1.21,.052,.14,.052,_e/2),t===2&&le(s,Me,0,1.07,.433,.51,.26,.15),Lt(s),n.chest=s,s.children[0].position.y=-.84,s.position.y=.84,n}function nu(i,e){let t=Ve(i);at(t,8952229,[e*.39,-.385,.63],[e*.049,-.065,.07],.165,.185),at(t,4543330,[e*.26,-.26,.386],[e*.195,-.212,.31],.182,.198),at(t,fe,[e*.118,-.128,.208],[e*.037,-.047,.051],.173,.18),at(t,Me,[e*.112,-.12,.196],[e*.087,-.099,.156],.18,.188),at(t,ot,[e*.064,-.078,.115],[e*.059,-.074,.104],.178,.182),mt(t,3160899,0,0,0,.091,.083,.121),le(t,Et,.074*e,.013,.004,.03,.082,.134,-.06,.1*e,-.24*e);for(let n=0;n<4;n++)mt(t,St,.008*e,.045,.057-n*.038,.074,.052,.023),mt(t,4740448,.057*e,.072,.057-n*.038,.025,.023,.018);return mt(t,2173235,-e*.047,.049,.069,.045,.04,.081,-.46,.32*e),Lt(t),t}function _p(i,e){Lt(i);let t=i.mag=Ve(i);if(e===5||e===3){let s=e===5?.088:.029;Oe(t,e===5?Me:10041122,0,0,0,s,.24,s,_e/2),Oe(t,ci,0,0,.104,s*1.06,.035,s*1.06,_e/2)}else{le(t,St,0,0,0,.092,.265,.144);for(let s=-1;s<=1;s++)le(t,fe,0,0,s*.038,.097,.21,.021);le(t,Me,0,-.122,0,.102,.022,.154),le(t,ci,0,.126,0,.075,.036,.13)}Lt(t),i.palm=nu(i,-1),nu(i,1).position.set(.059,-.133,-.116);let n=i.frost=Ve(i,0,e===5?.087:.078,0);for(let s=0;s<28;s++){let r=s/28*(e===1?.95:e===2?.52:.77);r>.145&&r<.37||ln(n,"puff",an,.023*Math.sin(s*13),.002,-r,.027,.007+.012*(s%5)/5,.031)}if(Lt(n),i.powder=0,e!==5){let s=e===1,r=new Rt(s?new zr(.072,48):new Bn(.107,.081),new hn({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;void main(){
    float sky=smoothstep(.34,.67,v.y+.12*v.x);
    float reflection=pow(max(0.,1.-abs(v.y-.9+.38*v.x)*5.),2.);
    float edge=smoothstep(.29,.58,length(v-.5));
    vec3 tint=mix(vec3(.065,.18,.24),vec3(.29,.63,.79),sky);
    gl_FragColor=vec4(tint+reflection*vec3(.44,.31,.15),.19+.23*sky+.33*edge+.19*reflection);
   }`}));r.position.set(0,s?.181:.177,s?.089:-.242),i.add(r)}return i}function s_(i,e,t,n,s){let r=t.reload?We(1-t.reload/Mn[e].load,0,1):0,o=li(r/.24)*(1-li((r-.76)/.24)),a=Math.pow(Math.max(0,Math.sin(_e*(r-.24)/.52)),2),l=e===5||e===3;i.mag.visible=!l||o>.04,i.mag.position.set(-.12*a,l?-.148-.32*a:-.135-.36*a,e===5?-.89-.25*a:-.312+.1*a),i.mag.rotation.set(l?-.16*a:-.19-.23*a,0,-.3*a),i.palm.position.set(-.094-.12*a,(e===5?-.169:-.105)-o*.086-.36*a,-.52+o*(e===5?-.37:.208)+.1*a),i.palm.rotation.set(.4*a,.1*o,-.28*o),i.powder=We(i.powder+n*(t.shot?-1.95:t.reload?-.44:s?-.12:.067),0,1),i.frost.scale.y=i.powder,i.frost.visible=i.powder>.04}function r_(i){let e=Ve(i);for(let t of[-1,1]){at(e,fe,[t*.28,-.46,-.45],[t*.31,.19,-.51],.042,.024);for(let s=-1;s<2;s++)at(e,Xt,[t*.31,.19,-.51],[t*(.56+s*.18),.94,-.66],.006);X(e,ot,t*.31,.18,-.51,.056,.053,.042),X(e,Me,t*.29,-.14,-.45,.061,.035,.042);let n=nu(e,t);n.position.set(t*.334,-.034,-.474),n.rotation.x=1.1,n.scale.setScalar(.72)}return e}function o_(i,e,t){let n=Ve(i),s=Ve(i),r=new kn(288,96),o=new yn(36,3,.1,460),a=new Rt(new Bn(.26,.087),new Jt({map:r.texture}));a.geometry.scale(-1,1,1),a.material.side=rn,n.add(a),X(n,Et,0,0,-.009,.276,.101,.014),X(n,Me,0,.055,-.022,.055,.022,.04),X(n,4384473,.105,-.047,.001,.025,.003,.002),s.scale.set(1.52,.59,1),X(s,Et,0,0,-.008,.176,.071,.013);let l=[0,1].map(h=>{for(let f=0;f<=12;f++)X(s,Me,-.072+f*.012,.027-h*.028,0,.0015,.005,.001);return X(s,h?6943944:Je,0,.012-h*.028,.001,.14,.012,.003)}),c=0;return{draw(h,f,u,p){if(n.visible=s.visible=!!f,!f){c=0;return}n.position.set(Math.min(.44,p*.45-.16),.259,-.74),s.position.set(n.position.x,.184,-.74),l.forEach((x,v)=>{x.scale.x=.144*We(v?h.hp/h.max:Math.abs(h.speed)/(h.type==="tank"?13:h.type==="heli"?26:32),0,1),x.position.x=-.072+x.scale.x/2}),c-=u,!(c>0||!e.setRenderTarget)&&(c=.1,o.position.set(h.x,h.y+(h.type==="tank"?2.24:1.55),h.z),o.rotation.set(h.type==="heli"?-.36:-.09,_e-h.yaw,0,"YXZ"),e.setRenderTarget(r),e.clear(),e.render(t,o),e.setRenderTarget(null))},dispose(){r.dispose()}}}function a_(i,e){let t=Ve(i),n=e===1,s=e===2,r=e===3,o=n?8681576:s?Me:r?8210481:4608347;if(e===5){Oe(t,4744049,0,-.045,-.31,.124,.98,.124,_e/2);for(let l=0;l<10;l++)Oe(t,l===3||l===8?ot:fe,0,-.045,.13-l*.096,.131,l===0||l===9?.108:.022,.131,_e/2);for(let l of[-1,1])le(t,Et,.133*l,-.052,-.43,.019,.084,.41),le(t,Me,.101*l,.11,-.31,.032,.149,.114),le(t,Je,.101*l,.12,-.25,.01,.055,.012);return le(t,St,0,.193,-.31,.234,.027,.114),le(t,fe,0,.071,-.31,.212,.04,.17),le(t,Je,0,.12,-.31,.012,.012,.012),_p(t,e)}let a=n?1.02:s?.57:e===8?1.17:e===9?.96:.84;if((e===8||e===9)&&(o=e===8?5471868:8482891),e===7){le(t,fe,0,-.09,-.36,.31,.182,.69),le(t,Me,0,-.03,-.76,.216,.186,.52),Oe(t,Et,0,.008,-1.098,.068,.94,.068,_e/2);for(let l=0;l<9;l++)Oe(t,l===7?ot:Me,0,.008,-.94-l*.079,.083,.036,.083,_e/2);for(let l of[-1,1])le(t,Me,l*.116,-.007,-.31,.095,.134,.465),le(t,ot,l*.118,.054,-.31,.081,.024,.33),at(t,fe,[l*.112,-.128,-.51],[l*.37,-.315,-.455],.078),le(t,Et,l*.119,.104,-.46,.091,.207,.021,0,l*.3),le(t,ci,l*.121,.173,-.449,.066,.02,.012);le(t,6054988,-.241,-.105,-.415,.19,.192,.376);for(let l=0;l<6;l++)Oe(t,ci,-.15-.03*l,.02,-.428,.014,.146,.014,_e/2)}if(e===9){le(t,fe,-.115,-.064,-.36,.19,.192,.24);for(let l=0;l<5;l++)Oe(t,ci,-.083-l*.026,.024,-.389,.012,.136,.012,_e/2)}if(e===8)for(let l=0;l<7;l++)le(t,9619906,0,.025,-.53-.057*l,.124,.042,.025);le(t,Et,0,-.04,-.25,.128,.14,.6),le(t,o,0,.016,-.23,.132,.089,.53),le(t,o,0,0,-.5-(a-.5)/2,.104,.119,a-.5),Oe(t,Me,0,.007,-a,.031,.34,.031,_e/2),Oe(t,Et,0,.007,-a-.19,.049,.182,.049,_e/2),r&&Oe(t,fe,0,-.052,-a,.032,.28,.032,_e/2);for(let l=0;l<Math.floor(a*31);l++)le(t,l%5===0?Me:St,0,.068,-l*.031,.078,.022,.019),l>14&&le(t,Et,0,.018,-l*.031,.11,.029,.016);for(let l of[-1,1]){le(t,Me,l*.068,-.023,-.187,.018,.013,.28),le(t,St,l*.068,.021,-.27,.008,.046,.14);for(let c=0;c<4;c++)Oe(t,Et,l*.071,-.044,-c*.129,.009,.004,.009,0,0,_e/2);le(t,ot,.068*l,.024,-.076,.009,.017,.062)}le(t,Et,0,.108,-.248,.127,.06,.182);for(let l of[-1,1]){le(t,fe,l*.068,.022,-.109,.024,.061,.163);for(let c=0;c<5;c++)X(t,8557474,l*.081,.032,-.075-c*.014,.004,.023,.006,-.26);for(let c of[-.048,-.154,-.211,-.318])Oe(t,9016470,.082*l,.006,c,.009,.009,.009,0,0,_e/2),Oe(t,Et,.088*l,.006,c,.005,.004,.005,0,0,_e/2)}Oe(t,Me,-.072,.108,-.23,.033,.024,.033,0,0,_e/2),Oe(t,Et,-.089,.108,-.23,.029,.018,.029,0,0,_e/2),Oe(t,Me,-.1,.108,-.23,.02,.006,.02,0,0,_e/2);for(let l=0;l<16;l++)X(t,fe,-.086,.108+.032*Math.cos(l*_e/8),-.23+.032*Math.sin(l*_e/8),.024,.006,.006,l*_e/8);if(X(t,St,-.104,.108,-.23,.005,.034,.005,.63),n){Oe(t,St,0,.181,-.258,.072,.536,.072,_e/2);for(let l of[0,-.48])Oe(t,fe,0,.181,l,.096,.137,.096,_e/2);Oe(t,Et,0,.181,.071,.084,.01,.084,_e/2),Oe(t,1323850,0,.181,.078,.071,.006,.071,_e/2),Oe(t,2444904,0,.181,.082,.059,.004,.059,_e/2),Oe(t,1386808,0,.181,.085,.055,.004,.055,_e/2);for(let l=0;l<24;l++)X(t,Me,.097*Math.sin(l*_e/12),.181+.097*Math.cos(l*_e/12),.039,.009,.006,.047,0,0,-l*_e/12);Oe(t,St,0,.26,-.233,.054,.096,.054);for(let l=0;l<6;l++)Oe(t,Me,0,.181,-l*.015,.098,.004,.098,_e/2);Oe(t,ci,0,.181,-.4,.079,.016,.079,_e/2)}else{for(let l of[-1,1])le(t,St,l*.06,.17,-.238,.018,.114,.069,0,0,l*.12);le(t,Et,0,.225,-.238,.129,.018,.069),le(t,14034197,0,.174,-.228,.006,.006,.005),le(t,Me,0,.109,-.155,.121,.058,.014),le(t,St,0,.109,-.147,.11,.051,.009);for(let l of[-1,1]){le(t,fe,l*.023,.111,-.141,.038,.03,.007),X(t,Xt,l*.023,.111,-.136,.018,.003,.002),l>0&&X(t,Xt,l*.023,.111,-.136,.003,.018,.002);for(let c of[.096,.124,.212]){let h=c>.2?.055:.048;Oe(t,Me,l*h,c,c>.2?-.202:-.141,.004,.006,.004,_e/2),X(t,Et,l*h,c,c>.2?-.198:-.137,.005,.001,.001,0,0,.5)}le(t,4213073,l*.059,.177,-.209,.016,.086,.021,0,0,l*.12),at(t,fe,[l*.044,.221,-.238],[l*.056,.205,-.238],.012,.068)}le(t,fe,0,.222,-.204,.094,.014,.012);for(let l=0;l<4;l++)X(t,l===3?fe:5236931,-.012+l*.008,.131,-.14,.006,.003,.002);le(t,fe,0,.09,-a+.019,.061,.072,.042)}return _p(t,e)}function vp(i,e){let t=Ve(i);for(let n of[-1,1])e?at(t,fe,[n*.54,-.45,-.78],[n*.75,.57,-.82],.078):at(t,St,[0,-.37,-.74],[n*.5,-.31,-.66],.053),X(t,e?fe:ot,.32*n,-.48,-.8,.48,.15,.28,0,0,n*.14);X(t,fe,0,-.462,-.781,.384,.284,.22,-.42),X(t,er,0,-.438,-.67,.294,.182,.033,-.42);for(let n=0;n<11;n++)X(t,n<8?7728332:Je,-.12+n*.024,-.391,-.668,.017,.014,.015);return Lt(t),t}var fc;function Sp(i,e){let t=navigator.maxTouchPoints>0;fc||(fc=new ac({canvas:i,antialias:!t,alpha:!1,powerPreference:"high-performance"}));let n=fc,s=new Ur,r=new yn(70,1,.046,540),o=new Ur,a=new yn(64,1,.02,5);n.autoClear=!1,n.shadowMap.enabled=!0,n.shadowMap.type=Ys,n.shadowMap.autoUpdate=!1,n.shadowMap.needsUpdate=!0;let l=[13031140,8690872,13622502][e.map];s.background=new tt(l),s.fog=new yo(l,[.0061,.0071,.007][e.map]);let c=new qs([16769719,16761749,16771283][e.map],[3.02,2.36,2.03][e.map]);c.position.set(-169,[155,108,190][e.map],-118),c.castShadow=!0,Object.assign(c.shadow.camera,{left:-224,right:224,bottom:-224,top:224,near:1,far:540}),c.shadow.camera.updateProjectionMatrix(),c.shadow.bias=-18e-5,c.shadow.normalBias=.068,c.shadow.radius=2.25,c.shadow.mapSize.set(2048,2048),s.add(c,new Hr([11852031,8434431,13689855][e.map],9807804,1.42));let h=new qs(16770761,2.7);h.position.set(-3,5,-3);let f=new qs(9227007,1.87);f.position.set(3,1,-3),o.add(h,f,new Hr(13361919,9742524,1.15));let u=jy(e,s),p=e.players.map((G,he)=>Mp(s,he%2===0)),x=t_(s),v=e.vehicles.map(G=>i_(s,G.type)),m=[0,1,2,3,5,7,8,9].map(G=>Object.assign(a_(o,G),{slot:G})),g=[vp(o,!1),vp(o,!0),e_(o)],w=n_(s),S=Uu(),b=o_(o,n,s),M=r_(o),_=bp(s);_.chest.visible=!1;let d=0,y={value:0},A={value:0},E=e.players.map(()=>{let G=ln(s,"puff",7403486,0,0,0,.19,.23,.19);return G.material=new Jt({color:7403486}),G});for(let G of[...p,...v,...m,...g])G.traverse(he=>{he.isMesh&&(he.castShadow=!1,he.material.vertexColors&&cp(he.material,u.userData.surfaces.metal,G.slot===1?y:A))});let P=fp(s,e,{box:X,bar:at,cyl:Oe,edge:le,group:Ve,batch:Lt,light:Je,coat:u.userData.surfaces.coat}),I=c_(e,s,p,v),U=new Jt({color:1056305,transparent:!0,opacity:.68,depthWrite:!1});U.defines={USE_UV:""},U.onBeforeCompile=G=>{G.fragmentShader=G.fragmentShader.replace("#include <opaque_fragment>",`diffuseColor.a*=1.-smoothstep(.14,.5,length(vUv-.5));
 #include <opaque_fragment>`)};let R=[p[0],...v].map((G,he)=>{let xe=new Rt(new zr(1,20),U);return s.add(xe),xe.rotation.x=-_e/2,xe.scale.set(he?G.turret?2.25:G.tail?1.86:.96:.69,he?G.turret?3.21:G.tail?2.88:1.57:.61,1),xe.scale.multiplyScalar(1.32),xe}),B=e.med.map(G=>{let he=Ve(s,G.x,.29+G.y,G.z);X(he,2447447,0,0,0,1.1,.58,.71);for(let xe of[-1,1])X(he,Xt,0,0,xe*.37,.39,.12,.04),X(he,Xt,0,0,xe*.37,.12,.39,.04);return X(he,5766618,0,.34,0,1.12,.08,.73),Lt(he),he}),z=new Jt({color:16732430,fog:!1}),N=new Jt({color:16772454,fog:!1}),W=Array.from({length:e.players.length*4},()=>{let G=Ve(s),he=Ve(G),xe=Ve(G);X(he,fe,0,0,0,.43,.22,.26);for(let pe of[-.13,.13])X(he,ci,pe,0,0,.048,.241,.28);X(he,Me,0,.122,0,.19,.048,.13),mt(xe,4346433,0,0,0,.132,.152,.132),Oe(xe,ot,0,.055,0,.132,.042,.132),X(xe,Me,.035,.14,0,.16,.063,.074),dc(xe,ci,-.065,.165,0,.072,.072,.072),Lt(he),Lt(xe);let $e=mt(G,Je,0,.16,0,.05,.048,.05);return{m:G,pack:he,frag:xe,led:$e}}),F=Array.from({length:e.players.length*4},()=>{let G=Ve(s);return Oe(G,fe,0,.083,0,.33,.166,.33),Oe(G,Je,0,.161,0,.09,.03,.09),G}),K=new Ot,$=Float32Array.from({length:2700},()=>Math.random()*56-28);K.setAttribute("position",new $t($,3));let me=new Ai(K,new Ss({size:.059,transparent:!0,opacity:.76,depthWrite:!1}));s.add(me);let Le=ln(o,"puff",Je,0,0,0,.1,.13,.16),D=u_(s),ce=xp(s,r),De=yp(s),summitDraw=summitOps.visuals(s),ke=[],Se=0,Ke=Math.min(devicePixelRatio,t?1.15:1.55),Ft=0;function Xe(){n.setPixelRatio(Math.min(Ke,Math.sqrt(215e4/(innerWidth*innerHeight)))),n.setSize(innerWidth,innerHeight,!1),r.aspect=a.aspect=innerWidth/innerHeight,a.updateProjectionMatrix(),r.updateProjectionMatrix()}Xe(),addEventListener("resize",Xe);function Mt(G,he){if(ce.event(G,he),G.k==="collapse"){let xe=e.huts[G.hut];for(let $e of[-1,1])ce.event({...G,k:"blast",x:xe.x+$e*xe.w*.57,z:xe.z+$e*xe.d*.4},he)}if(G.k==="blink")for(let xe=0;xe<=14;xe++){let $e=xe/14;D.spray(G.x+(G.X-G.x)*$e,G.y+(G.Y-G.y)*$e+.72,G.z+(G.Z-G.z)*$e,xe===0||xe===14?36:5,3.2,4)}if(G.head&&(G.k==="trooper"||G.i!==he))D.spray(G.x,G.y,G.z,21,3.1,5,G.from);else if(["ice","hit","slain","burst","blast"].includes(G.k)){let xe=G.k==="blast"||G.k==="burst",$e=xe||G.k==="slain";(G.k!=="hit"||G.i!==he)&&D.spray(G.x,G.y,G.z,$e?30:9,xe?11:$e?6:3,xe?1:G.k==="hit"?2:0)}if(G.k==="trooper"&&!G.head&&D.spray(G.x,G.y,G.z,12,3,2),G.k==="fire"||G.k==="squadFire"){let xe=new Y(G.x,G.y,G.z),$e=new Y(G.X,G.Y,G.Z);if(G.i===he&&G.k==="fire"){let Ye=new Y(.19,-.19,-.95).applyQuaternion(r.quaternion);xe.add(Ye)}let pe=at(s,Je,xe.toArray(),$e.toArray(),.016);ke.push({m:pe,t:.061,first:!0})}}function ie(G,he,xe,$e){let pe=G.players[he],Ye=En(G,pe),Tt=fr(pe),gt=(xe.zoom??pe.aim)&&!pe.climb&&!pe.reload&&!pe.dead&&G.time>=0,qt=pe.shot*8;if(s.fog.density=pe.ir?.002:gt&&Tt===1?.0035:[.005,.006,.006][G.map],++Se%100===0){let T=performance.now();Ft&&T-Ft>2650&&Ke>.8&&(Ke=Math.max(.79,Ke-.2),Xe()),Ft=T}r.fov+=((gt?Mn[Tt].zoom:pe.tank?64:70)-r.fov)*Math.min(1,$e*20),r.updateProjectionMatrix();let Dn=T=>T.dead?2.8-T.dead+(G.ending||0):0,q=Dn(pe),pn=li((q-.09)/.78),kt=pe.dead?0:Math.sin(_e*pe.hit/.28);r.position.set(pe.x,pe.y+((pe.dead?1.55:xt(pe)-pe.y)+.017*Math.sin(pe.walk))*(1-pn)+.38*pn,pe.z),r.rotation.set((pe.dead?pe.pitch:xe.pitch)*(1-pn)+qt*(pe.tank?.048:.015)+kt*.032+pn*.14,-(pe.dead?pe.yaw:xe.yaw),-.76*pn+.023*kt,"YXZ");let Pt=Math.max(0,-G.time*10),we=Pt>0,Kt=ds(pe);r.position.x=Kt.x,r.position.z=Kt.z,r.position.y+=Pt,r.rotation.z-=.18*(pe.lean||0),we&&(r.rotation.x-=.51*li(Pt/7),r.rotation.z=.045*Math.sin(G.time*3));let He=r.position.clone(),Qe=pe.air?15:pe.tank?11.9:pe.ride>=0?7.7:5.9,L=!!xe.third&&!gt&&!pe.dead&&S(r,xe.yaw,r.rotation.x,Qe,Qe*.275,Qe*.265,(T,H,te)=>{if(Math.abs(T)>Wn||Math.abs(te)>Vn||H<rt(T,te,G.map)+.19)return!1;let ne=T-He.x,de=H-He.y,ue=te-He.z,ee=Math.hypot(ne,de,ue);return as(G,He.x,He.y,He.z,ne/ee,de/ee,ue/ee,ee,.21)>=ee},$e,Math.max(8,Math.min(55,oe(pe,Ye))));M.visible=we&&!L,M.rotation.z=.042*Math.sin(G.time*3),_.visible=!L&&!pe.dead&&pe.ride<0&&!pe.prone&&!pe.climb&&r.rotation.x<-.5,_.position.set(pe.x,pe.y+Pt,pe.z),_.rotation.y=-xe.yaw,_.scale.y=pe.low?.46:1;for(let T of[-1,1])_[T].rotation.x=we?.48+T*.12:T*Math.sin(pe.walk)*.39+.08;De.draw(G,pe,Ye),y.value=pe.blend||0,ce.draw($e,G),w(G,he),u.visible=!!u.material.map.image,u.position.copy(r.position),D.draw(G,$e),summitDraw(G,pe,D),P(G,he,L,$e,n,D.spray);for(let T of G.vehicles)if(T.type==="heli"&&T.jam>0&&T.jam>G.time){let H=3-(T.jam-G.time);for(let te of[-1,1])for(let ne=0;ne<5;ne++){let de=H-ne*.09;if(de<0||de>2.56)continue;let ue=T.fxYaw+te*(.51+ne*.39),ee=(1-Math.exp(-de*1.45))*(12+ne*1.75),se=T.fxX+Math.sin(ue)*ee,ye=T.fxZ-Math.cos(ue)*ee,O=T.fxY+(.71+ne)*de-5.44*de*de;O>0&&(D.spray(se,O,ye,5,1.34,1),D.spray(se,O,ye,2,1.26,3),D.flare(se,O,ye,1-de*.31))}}x(G.bear);for(let T of G.players){let H=p[T.i],te=E[T.i];if(te.visible=T.i!==he&&!T.dead&&!T.off&&Ge(he,T.i),te.position.set(T.x,Pt+xt(T)+(T.ride>=0?2:.86),T.z),H.flag.visible=!1,H.chute.visible=we,H.chute.rotation.z=.08*Math.sin(G.time*3+T.i),T.i===he&&!L||T.off){H.visible=!1;continue}let ne=Dn(T),de=li(ne/.34),ue=li((ne-.21)/.58),ee=li((ne-.82)/.31),se=T.dead?0:Math.sin(T.hit/.28*_e),ye=T.life%2?-1:1;H.visible=!T.tank&&!T.air&&(!T.dead||!T.fellFromAir&&ne<2.29),H.position.set(T.x,T.y+Pt+(T.ride>=0?.39:0)+.29*ue+.12*Math.sin(_e*ee),T.z),H.rotation.set(1.43*ue-.13*Math.sin(_e*ee),-T.yaw,ye*(.16*ue+.09*se),"YXZ"),H.scale.setScalar(1-li((ne-1.77)/.52)),H.scale.y*=T.low?.52:T.ride>=0?.73:1-.33*de*(1-ue),H.chest.rotation.set(.27*se-.34*(de-ue)+.14*ue,ye*.165*se,ye*(.22*de+.11*se));for(let O of[-1,1])H[O].rotation.x=O*Math.sin(T.walk)*.42*(1-de)+de*(.69-.67*ue+O*.13);if(!T.dead){let O=T.i===he?xe.yaw:T.yaw;if(H.rotation.y=-O,H.chest.rotation.z-=(T.lean||0)*.58,T.prone){H.rotation.x=-_e/2,H.position.set(T.x-1.43*Math.sin(O),T.y+.305,T.z+1.43*Math.cos(O)),H.chest.rotation.x=.086;for(let ae of[-1,1])H[ae].rotation.x=.048*ae*Math.sin(T.walk)}else if(T.ride<0&&(H.chest.rotation.x+=T.pitch*.38+T.shot*.46,we))for(let ae of[-1,1])H[ae].rotation.x=.52+ae*.12}ne>.71&&H.landed!==T.life&&!T.fellFromAir&&(H.landed=T.life,D.spray(T.x,T.y+.24,T.z,20,3.4,0))}v.forEach((T,H)=>{let te=G.vehicles[H];T.visible=!te.respawn&&(L||te.driver!==he),T.position.set(te.x,te.y,te.z),T.rotation.y=-te.yaw,T.turret&&(T.turret.rotation.y=te.driver>=0?te.yaw-G.players[te.driver].yaw:0,T.gun.rotation.x=te.driver>=0?We(G.players[te.driver].pitch,-.38,.78):0),T.rotor&&(T.rotor.rotation.y+=$e*(te.driver<0?.16:21),T.tail.rotation.x+=$e*27)}),R.forEach((T,H)=>{let te=H?v[H-1]:p[Ye.i];T.visible=te.visible,T.position.set(te.position.x,(H?rt(te.position.x,te.position.z,G.map):Ye.y)+.044,te.position.z),T.rotation.z=te.rotation.y}),(I(G,pe,Ye,$e)||Ye===pe)&&(R[0].visible=!1);for(let T=0;T<B.length;T++)B[T].visible=!G.med[T].cool;W.forEach(({m:T,pack:H,frag:te,led:ne},de)=>{let ue=G.bombs[de];if(T.visible=!!ue,!ue)return;H.visible=ue.sticky,te.visible=!ue.sticky,T.position.set(ue.x,ue.y,ue.z);let ee=G.vehicles[ue.mount];T.rotation.set(ee?_e/2:ue.rest?0:G.time*9,ee?-ee.yaw+Math.atan2(ue.u,ue.w):0,0,"YXZ"),ne.scale.setScalar(.049+.019*Math.cos(G.time*19)),ne.material=pe.ir?N:Qs.get(Je)}),F.forEach((T,H)=>{let te=G.traps[H];if(T.visible=!!te,te){let ne=G.doors[te.door];T.position.set(te.x,te.y,te.z),T.scale.set(ne&&ne.w<1?1.4:1,1,ne&&ne.d<1?1.4:1),T.children[0].material=pe.ir?z:Qs.get(fe),T.children[1].material=pe.ir?N:Qs.get(te.i===he?Je:ot)}}),me.position.copy(r.position);for(let T=0;T<$.length;T+=3)$[T]+=$e*.89,$[T+1]-=$e*2.2,$[T]>28&&($[T]=-28),$[T+1]<-28&&($[T+1]=28);if(K.attributes.position.needsUpdate=!0,ke=ke.filter(T=>T.first?(T.first=!1,!0):(T.t-=$e)>0?!0:(s.remove(T.m),!1)),g[0].visible=pe.ride>=0&&!pe.air&&!pe.tank&&!gt,g[1].visible=pe.air&&!gt,g[2].visible=pe.tank,g[2].barrel.visible=!gt,g[2].barrel.position.z=qt*.23,g[2].position.y=qt*.016+Math.sin(G.time*18)*(G.vehicles[pe.ride]?.speed||0)*23e-5,L||we)for(let T of g)T.visible=!1;d+=(Math.min(1,Math.hypot(xe.s||0,xe.m||0))*(xe.run?1.75:1)-d)*Math.min(1,$e*10),m.forEach(T=>{let H=T.slot;if(T.visible=!L&&!we&&H===Tt&&!pe.dead&&!pe.climb&&!(gt&&H===1),!T.visible)return;let te=Math.sin(_e*pe.reload/Mn[Tt].load);if(T.position.set(gt?0:.273+.012*Math.sin(pe.walk/2),gt?H===5?-.12:-.174:(H===1||H===5?-.344:-.301)+.009*Math.sin(pe.walk)-.25*te,(gt?-.33:H===1?-.52:-.411)+.049*qt),T.rotation.set((gt?0:.056)+qt*.088-te*.26,gt?0:.141+.24*te,(gt?0:.028)-te*.93),s_(T,Tt,pe,$e,On(G,pe)),Tt===7){T.position.set(0,gt?-.174:-.311-.34*We((pe.cd-.35)/.48,0,1)-te*.17,gt?-.38:-.49+qt*.093),T.rotation.set(qt*.094,0,0);return}gt||(T.position.y+=.005*Math.sin(G.time*2.55)+.014*d*Math.sin(pe.walk*2)+.31*te-.21*li((-xe.pitch-.58)/.64),T.position.x+=.027*d*Math.cos(pe.walk)-.18*te,T.rotation.z+=.032*d*Math.cos(pe.walk)+.16*(pe.lean||0))}),Le.visible=!L&&!we&&qt>.59&&!gt&&!pe.tank&&!pe.air&&!pe.dead,Le.visible&&(Le.scale.setScalar(Tt===7?.32:.124),Le.position.set(Tt===7?0:.113,Tt===7?-.267:-.236,Tt===7?-2.15:-1.47),Le.rotation.z=Math.random()*_e),!Hn(G,pe)&&(b.draw(G.vehicles[pe.ride],pe.ride>=0&&!gt&&!L,$e,r.aspect),n.clear(),n.render(s,r),n.clearDepth(),n.render(o,a))}return{event:Mt,draw:ie,dispose(){removeEventListener("resize",Xe),c.shadow.dispose(),b.dispose(),ce.dispose(),De.dispose(),z.dispose(),N.dispose();for(let G of[s,o])G.traverse(he=>{he.geometry&&![...uc.values()].includes(he.geometry)&&he.geometry.dispose(),he.material&&(he.material.map?.dispose(),he.material.dispose())});u.userData.surfaces.dispose(),Qs.clear(),n.renderLists.dispose()}}}function l_(i){let e=Ve(i),t=Ve(e);mt(t,an,0,1.96,0,.98,1.12,.72),mt(t,10206933,0,1.92,-.24,.76,.86,.57),mt(t,an,0,2.84,-.23,.74,.74,.66),mt(t,2639713,0,2.88,-.71,.53,.42,.28),mt(t,fe,0,2.66,-.85,.37,.23,.16);for(let n of[-1,1]){mt(t,Je,n*.227,2.97,-.957,.116,.054,.049,0,0,n*.28),Yo(t,Xt,n*.68,3.41,-.1,.18,.78,.18,0,0,-n*.54),Yo(t,an,n*.198,2.69,-1,.076,.21,.071,_e),mt(t,an,n*.222,3.12,-.91,.292,.078,.106,0,0,n*.22);let s=Ve(e,n*.85,2.41,-.07),r=Ve(e,n*.45,1.13,0);mt(s,an,.18*n,-.33,0,.47,.72,.47,0,0,n*.34),mt(s,an,.29*n,-.98,-.21,.45,.59,.47,.3),mt(s,4350329,.28*n,-1.4,-.36,.32,.32,.37);for(let o=0;o<4;o++)ln(s,"peak",an,n*.56,-.41-o*.24,-.1,.19,.52,.26,0,0,_e+n*.36);mt(r,Xt,0,-.38,0,.36,.7,.38),mt(r,4809337,0,-.92,-.14,.4,.24,.53),Lt(r),Lt(s),e["arm"+n]=s,e["leg"+n]=r}return Lt(t),e}function c_(i,e,t,n){let s=i.doors.map(x=>{let v=Ve(e,x.x,x.base,x.z);x.d>x.w&&(v.rotation.y=_e/2),X(v,2704216,0,1.5,0,4,3,.46);for(let m of[-1,1]){for(let g=0;g<10;g++)X(v,Me,0,.14+.29*g,m*.24,3.92,.21,.06);X(v,ot,0,1.53,m*.28,3.97,.46,.09);for(let g=-1;g<=1;g++)X(v,Xt,g*.54,1.54,m*.34,.21,.45,.05,0,0,-.36);X(v,fe,1.36*m,1.52,m*.34,.44,.76,.09),X(v,Je,1.36*m,1.68,m*.41,.29,.21,.07)}return Lt(v).castShadow=!1,v}),r=i.caves[1];for(let x of[-1,1]){let v=Ve(e,r.x,4.98,r.z+x*(r.d+.3));X(v,fe,0,0,0,2.44,1.71,.26);for(let m of[-1,1])X(v,Je,m*.27,.28,0,.14,.8,.34,0,0,-m*.76),Yo(v,an,m*.9,.47,0,.19,1.42,.21,0,0,-m*.32);X(v,Je,0,-.35,0,.14,.77,.34),Lt(v)}let o=l_(e),a=Ve(e);Oe(a,16760631,0,0,0,.29,.28,.29,0,0,_e/2),X(a,16762188,0,.11,-.41,.26,.18,.53),X(a,fe,0,.21,-.32,.16,.02,.16),dc(a,Je,0,0,.34,.27,.27,.27,0,_e/2);let l=dc(a,Je,0,0,0,1.24,1.24,.38,_e/2),c=new Jt({color:16733975,fog:!1}),h=new Jt({color:12972285,transparent:!0,opacity:.115,depthWrite:!1}),f=new Jt({transparent:!0,opacity:.31,depthWrite:!1});f.onBeforeCompile=x=>{x.vertexShader=`varying vec3 panel;
`+x.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
panel=position;`),x.fragmentShader=`varying vec3 panel;
`+x.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
   vec2 p=floor((panel.xy+panel.z*vec2(.57,.72))*23.)*.72;
   float m=sin(p.x+sin(p.y*1.7))+cos(p.y+cos(p.x*2.));
   diffuseColor.rgb=m<-.93?vec3(.16,.24,.32):m<.36?vec3(.47,.61,.71):vec3(.85,.93,.99);`)};let u=Oe(e,ot,0,0,0,.044,5.35,.044);function p(x,v){x.special!==v&&(x.special=v,x.traverse(m=>{m.isMesh&&(m.normalMat??(m.normalMat=m.material),m.material=v||m.normalMat)}))}return(x,v,m,g)=>{let w=x.whistle;if(a.visible=w.owner===-1,a.visible&&(a.position.set(w.x,w.y+1.22+.13*Math.sin(x.time*3),w.z),a.rotation.y=x.time*1.8,l.rotation.x=_e/2+.3*Math.sin(x.time*3)),s.forEach((M,_)=>{M.position.y+=(x.doors[_].base+(x.doors[_].open?3.05:0)-M.position.y)*Math.min(1,g*18),M.visible=!x.doors[_].broken&&M.position.y<x.doors[_].base+2.94}),o.visible=!!x.yeti,x.yeti){let M=x.yeti,_=M.fall?1.15-M.fall:0,d=li(_/.74);o.position.set(M.x,M.y+.057*Math.sin(M.walk*2)+.65*d,M.z),o.rotation.set(d*1.48+M.hit*.63,-M.yaw,.13*d,"YXZ"),o.scale.setScalar(1-li((_-.78)/.37));for(let y of[-1,1])o["leg"+y].rotation.x=y*.62*Math.sin(M.walk),o["arm"+y].rotation.x=M.swing?1.3+1.23*Math.sin(_e*(1-M.swing/.67)):M.cd>.96?1.6*(M.cd-.96)/.29:-y*.62*Math.sin(M.walk)+.32}let S=v.climb?.rope?v.climb:m.climb?.rope?m.climb:null;u.visible=!!S,S&&(u.scale.y=x.roofs[S.n].h+.8,u.position.set(S.x+.41,u.scale.y/2,S.z));let b=zs(v,m);for(let M of x.players){let _=!Ge(M.i,v.i)&&zs(v,M);p(t[M.i],v.ir&&!Ge(M.i,v.i)?c:_?M.blend>=1?f:h:null)}return p(o,v.ir||x.yeti?.hit>.135?c:null),n.forEach((M,_)=>p(M,v.ir&&x.vehicles[_].driver>=0?c:null)),b}}function h_(i,e,t,n){let s=[],r=[],o=137+t.map*11,a=()=>(o=Math.imul(o,1664525)+1013904223>>>0)/4294967296,l=[5465210,5464950,6649742,4280679,8885930],c=[3178394,2135988,4750230,6527152,3167088],h=[14479615,16121087,13229807,10864863],f=[1981268,2378080,2315633,1060427],u=S=>S[Math.floor(a()*S.length)];function p(S,b,M,_){let d=new tt(_===c?2389401:_===f?1458535:8950426);for(let y of[S,b,M])s.push(...y),r.push(d.r,d.g,d.b)}function x(S,b,M,_,d){a()>.5?(p(S,b,M,d),p(S,M,_,d)):(p(S,b,_,d),p(_,b,M,d))}for(let S of t.caves){let A=function(I){let U=Math.abs(I)/_,R=10+14*(1-U),B=Math.abs(I)<5,z=d-.35+a()*.77,N=(K,$)=>[b+K*y,$,M+I],W=5.58+a()*.25,F=(B?9.26:5.58)+a()*.25;return[N(-W,-1),N(-W,2.3+a()*.8),N(-W+.8+a()*.7,4.72+a()*.4),N(-2,5.55+a()*.4),N(1,5.8+a()*.27),N(F-1.5,4.64+a()*.73),N(F,2.65+a()*.53),N(F,-1),N(z,-3),N(z,4.5+a()*2.2),N(z-1.4,R*.68+a()*2),N(z*.56,R*.86+a()*2.3),N(-1.5+3*a(),R+a()*2),N(-z*.57,R*.81+a()*2),N(-z+1.7,R*.67+a()*2),N(-z,4.5+a()*2.2),N(-z,-3)]},{x:b,z:M,d:_,w:d,j:y}=S,E=[-_,-_+1.6,-_+4,-10,-7,-5.1,-4.9,-2,1,3,4.9,5.1,8,11,_-3,_-1.3,_],P;for(let I of E){let U=A(I);if(P)for(let R=0;R<16;R++){let B=R<7?R===0||R===6?c:f:R>=10&&R<=13?h:l;x(P[R],P[R+1],U[R+1],U[R],B)}if(Math.abs(I)===_){let R=Math.sign(I);for(let[B,z,N,W,F]of[[0,1,15,16,l],[1,2,14,15,c],[2,3,13,14,c],[3,4,12,13,c],[4,5,11,12,c],[5,6,10,11,c],[6,7,8,9,l]])x(U[B],U[z],U[N],U[W],F);p(U[6],U[9],U[10],c);for(let B=-4;B<=4;B+=.57){let z=.34+a()*1.04;ln(e,"peak",9366271,b+B,5.76-.044*B*B-z*.48,M+I,.17,z,.15,_e)}for(let B of[-1,1]){X(e,fe,b+B*5.01,1.14,M+I+R*.54,.22,2.4,.22),X(e,ot,b+B*5.01,.92,M+I+R*.54,.246,.26,.25),X(e,4648959,b+B*5.01,2.11,M+I+R*.54,.3,.86,.31);for(let z=0;z<4;z++)ln(e,"puff",an,b+B*(6.5+z*1.89),.18,M+I+R*.34,1.8,.41+a()*.6,1.2);for(let z=0;z<3;z++)ln(e,"puff",an,b+B*(1+z*2.55),U[12+B*z][1]-.47,M+I,2.3,.7,1.5)}}P=U}for(let I of[-1,1]){let U=b+I*4.25,R=M+I*_*.48;X(e,3297386,U,1.13,R,2.87,2.28,3.72);for(let B=0;B<6;B++)ln(e,"puff",u(c),U+a()*.64-.32,1.13+a()*.53,R+a()-.5,1.62,1.55,1.96,a()*.25,a()*.33);ln(e,"puff",9620447,U,2.54,R,1.42,.4,1.72,0,.09);for(let B of[-_+5.8,-3.1,2.1,_-4.1]){let z=Math.abs(B)<5&&I===y?9:5.33;for(let N=0;N<4;N++){let W=.54+a()*1.96;ln(e,"peak",N%2?5693167:4687295,b+I*(z-.28),W*.38,M+B+N*.35,.29,W,.29,0,.3,I*.23)}}for(let B=0;B<7;B++)X(e,6351610,b+I*2.1,.018,M+(B-3)*_*.28,.13,.025,.77)}}let v=new Ot;v.setAttribute("position",new lt(s,3)),v.setAttribute("color",new lt(r,3));let m=tu(v);m.computeVertexNormals();let g=new Kn({side:rn,vertexColors:!0});n(g,"ridge");let w=new Rt(m,g);w.castShadow=w.receiveShadow=!0,i.add(w)}function li(i){return i=We(i,0,1),i*i*(3-2*i)}function u_(i){let t=new Float32Array(660),n=new Float32Array(660);t.fill(-999);let s=new Ot;s.setAttribute("position",new $t(t,3)),s.setAttribute("color",new $t(n,3));let r=new Ai(s,new Ss({vertexColors:!0,size:.16,transparent:!0,opacity:.93,depthWrite:!1}));r.frustumCulled=!1,i.add(r);let o=0,a=Array.from({length:220},()=>({t:0}));function l(S,b,M,_,d,y,A=0){for(let E=0;E<_;E++){let P=o++%220,I=a[P],U=Math.random()*_e*2,R=d*(.27+.73*Math.random());t.set([S,b,M],3*P),I.x=Math.sin(U)*R,I.z=Math.cos(U)*R,I.y=(Math.random()-.1)*d,I.t=y===3?.42:y===2?.18:.32+Math.random()*.41,I.g=y===3?-1:12,y===5&&(I.x=I.x*.45-Math.sin(A)*R,I.z=I.z*.45+Math.cos(A)*R,I.y=1.2+Math.random()*2.3,I.t=.21+Math.random()*.23,I.g=17),n.set(y===5?[E%3?.56:.24,.002,.009]:y===4?[.05,.8,1]:y===3?[.7,.79,.9]:y===0?[.74,1,1]:E%3?[1,.43,.04]:[1,1,.68],3*P)}}let c=new Ot,h=new Float32Array(60),f=new Float32Array(20);c.setAttribute("position",new $t(h,3)),c.setAttribute("power",new $t(f,1));let u=new Ai(c,new hn({blending:$i,transparent:!0,depthWrite:!1,vertexShader:`attribute float power;varying float strength;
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
   }`}));u.frustumCulled=!1,u.visible=!1,i.add(u);let p=0;function x(S,b,M,_){h.set([S,b,M],p*3),f[p++]=_,c.attributes.position.needsUpdate=c.attributes.power.needsUpdate=!0,c.setDrawRange(0,p),u.visible=!0}let v=Array.from({length:6},()=>mt(i,Je,0,0,0,.31,.31,.31)),m=Array.from({length:6},()=>{let S=Ve(i);Oe(S,fe,0,0,0,.2,1.96,.2),Yo(S,ot,0,-1.24,0,.21,.58,.21,Math.PI),Oe(S,Je,0,.76,0,.215,.18,.215),Yo(S,Je,0,2.6,0,.17,3.2,.17);for(let b=0;b<2;b++)X(S,Me,0,.78,0,.85,.46,.065,0,b*Math.PI/2);return Lt(S),S}),g=Array.from({length:12},()=>{let S=new Rt(new Xs(.92,1,40),new Jt({color:16740898,transparent:!0,depthWrite:!1,side:rn}));return i.add(S),S.rotation.x=-Math.PI/2,S}),w=[0,1].map(()=>{let S=Ve(i),b=new Rt(new Ws(Wn,Wn,43,60,1,!0),new Jt({transparent:!0,depthWrite:!1,side:rn,color:7724799}));S.add(b),b.position.y=18;let M=dc(S,Je,0,.56,0,1,1,1,_e/2);M.geometry=new Br(Wn,.11,5,72);let _=new Ot,d=new Float32Array(5400);for(let A=0;A<d.length;A+=3){let E=Math.random()*_e*2,P=Math.sqrt(Math.random())*Wn;d[A]=P*Math.sin(E),d[A+1]=Math.random()*44-4,d[A+2]=P*Math.cos(E)}_.setAttribute("position",new $t(d,3));let y=new Ai(_,new Ss({color:12516095,size:.31,transparent:!0,depthWrite:!1}));return S.add(y),{root:S,squall:y,band:b,rim:M,points:d}});return{spray:l,flare:x,draw(S,b){p=0,u.visible=!1;let M=0,_=0;for(let d of S.barrages)for(let y of d.shots){let A=y.at-S.time;if(A<=0)continue;let E=g[_++];if(E.visible=!0,E.position.set(y.x,y.y+.09,y.z),E.scale.setScalar(Math.max(.8,Math.min(3,A*2.4))),E.material.opacity=.56+.27*Math.sin(A*9),A>1.12)continue;let P=m[M++],I=d.i?-1:1;P.visible=!0,P.position.set(y.x+A*12*I,y.y+1.3+A*58,y.z+A*8),P.rotation.set(.137,0,-I*.204),l(P.position.x,P.position.y+2,P.position.z,3,1.3,3)}for(;M<m.length;M++)m[M].visible=!1;for(;_<g.length;_++)g[_].visible=!1;v.forEach((d,y)=>{let A=S.rockets[y];d.visible=!!A,A&&(d.position.set(A.x,A.y,A.z),l(A.x,A.y,A.z,4,1.25,3))}),w.forEach(({root:d,squall:y,band:A,rim:E,points:P},I)=>{let U=S.storms[I];if(d.visible=!!U,!U)return;d.position.set(U.x,U.y,U.z);let R=U.timer>0?.18:.95,B=li((U.timer+4)/.54);E.position.y=.53+.3*Math.sin(S.time*7),A.material.opacity=(R*.58+.035*Math.sin(S.time*9))*B,y.rotation.y+=b*(.62+R*2.5),y.material.opacity=R*B;for(let z=1;z<P.length;z+=3)P[z]-=b*(8+R*37),P[z]<-4&&(P[z]+=44);y.geometry.attributes.position.needsUpdate=!0}),a.forEach((d,y)=>{d.t<=0||(d.t-=b,d.y-=b*d.g,t[y*3]+=d.x*b,t[y*3+1]+=d.y*b,t[y*3+2]+=d.z*b,d.t<=0&&(t[y*3+1]=-999))}),s.attributes.position.needsUpdate=s.attributes.color.needsUpdate=!0}}}var ru=of(),j=i=>document.getElementById(i),cn=0,is=0,ve=0,ut,Qt=!1,qn=!1,Ln=!1,k,nr,$n=!1,mc,jo=0,tr=0,ou=0,gc=0,Pi=0,$r=0,Zo=0,wp=0,Tp,eo=!0,dn,Jo,Qn,iu,hi=0;function _c(i,e){try{return e!==void 0&&localStorage.setItem("whiteout-"+i,String(e)),localStorage.getItem("whiteout-"+i)}catch{return null}}var Is=Number(_c("level"))||0;ur[Is]||(Is=0);function Cp(){return wt("difficulty","Bot difficulty <span>"+ur[Is].name+" &nbsp; \u203A</span>","difficulty")}function Rp(){Is=(Is+1)%ur.length,_c("level",Is)}var Ni=!1,au=0,$o=ff(),Ui=!1,ea=()=>qn&&!Ln&&!Ni&&!Ui;function Di(i){let e=j("network");if(!i){Ni&&(Yn.clear(),tr=jo=0,mc=performance.now()),Ni=!1,e.hidden=!0;return}if(Ni&&j("netTitle").textContent===i)return;ir(),Ni=!0,Yn.clear(),Qn&&(Qn.gain.value=0),document.exitPointerLock?.(),e.hidden=!1,j("netTitle").textContent=i;let t=!ve&&ut?.url;j("netHint").textContent=ve?"Keep both game tabs in front. The host must keep this room open.":(qn?"Your score and positions are saved in this tab. ":"")+"Keep this tab open. Your friend can reopen the original invite and tap Join match.",j("netAction").hidden=!ve&&!t,j("netAction").textContent=ve?"Retry connection":"Copy same invite",j("netAction").onclick=async()=>{if(ve){location.reload();return}if(ut)try{await navigator.clipboard.writeText(ut.url),j("netAction").textContent="Copied!"}catch{prompt("Copy this invite",ut.url)}},j("netLeave").onclick=Fi}var Yn=df(ea,Ps,Mc,hu),Ne=Yn.state;Fu(Ne,"whiteout",ea,Ut);function Pp(i){Ne.rightStick=i,j("touch").classList.toggle("mirror",i)}Pp(_c("stick")==="right");function Ut(i){j("notice").textContent=i,clearTimeout(Tp),Tp=setTimeout(()=>j("notice").textContent="",2600)}function ta(){if(!dn){let i=window.AudioContext||window.webkitAudioContext;if(!i)return;dn=new i,iu=dn.createBuffer(1,Math.floor(dn.sampleRate*.55),dn.sampleRate);let e=iu.getChannelData(0);for(let t=0;t<e.length;t++)e[t]=Math.random()*2-1;Jo=dn.createOscillator(),Jo.type="triangle",Qn=dn.createGain(),Qn.gain.value=0,Jo.connect(Qn).connect(dn.destination),Jo.start()}dn.resume().catch(()=>{})}function pt(i,e,t,n,s=!1){if(!dn||!eo)return;let r=dn.currentTime,o=dn.createGain(),a=s?dn.createBufferSource():dn.createOscillator();if(s){a.buffer=iu;let l=dn.createBiquadFilter();l.frequency.value=i,l.frequency.exponentialRampToValueAtTime(e,r+t),a.connect(l).connect(o)}else a.frequency.value=i,a.frequency.exponentialRampToValueAtTime(e,r+t),a.connect(o);o.gain.value=n,o.gain.exponentialRampToValueAtTime(1e-4,r+t),o.connect(dn.destination),a.start(),a.stop(r+t)}function Ip(){eo=!eo,j("audio").textContent="Sound "+(eo?"on":"off"),pt(800,300,.1,.12)}function wt(i,e,t=""){return'<button id="'+i+'" class="'+t+'">'+e+"</button>"}function Ls(i,e,t){j("veil").hidden=!1,j("panel").innerHTML="<small>Whiteout &nbsp; / &nbsp; Adult Mode</small><h3>"+i+"</h3>"+e,j("panel").scrollTop=0;for(let[n,s]of Object.entries(t))j(n)&&(j(n).onclick=()=>{ta(),s()})}function Fi(){ir(),ru(dn,null,0),Di(""),qn=!1,Ln=!1,ut?.close(),ut=null,ve=0,Qt=!1,hi=0,Qn&&(Qn.gain.value=0),nr?.dispose(),nr=null,k=null,Yn.clear(),document.exitPointerLock?.(),j("hud").hidden=j("veil").hidden=!0,j("home").hidden=!1,j("panel").replaceChildren(),history.replaceState(null,"",location.href.split("#")[0])}function lu(i){let e=ve&&location.hash.match(/^#join=([0-9a-f]{32})$/)?.[1];Fi(),e&&history.replaceState(null,"","#join="+e),Ls("Match interrupted",'<p id="reason"></p>'+(e?wt("retry","Retry same invite","hot"):"")+wt("okay","Main menu",e?"flat":"hot"),{retry:()=>Dp(e),okay:Fi}),j("reason").textContent=i}function Lp(i=Fi){Ls("Field manual","<p><b>Jump · Space</b> Walk near a roof edge or firing window. Tap Jump down or Vault out to land on the snow. Away from edges, Jump makes a short hop. Shift sprints. Use E or Climb roof by an armory or watch house wall. Look for the gold ladder on the top landing, then use Roof hatch.</p><p><b>Signal flare · 8</b> Aim at the snow and tap Signal flare. Aim straight up to mark your own position. The flare wounds exposed enemies within 4.5 m for 28 damage and marks the spot for your team for 12 seconds. Anyone nearby can see the light. Recharges in 25 seconds. Helicopter flares remain separate.</p><p><b>Field medicine</b> Wounded players and troopers leave drops for up to 12 seconds after a hit. Each fades within 9 seconds. Injured troops seek cover below 50 HP. The medic treats both players and troops, then returns to the squad. A Medic request gives temporary priority and leaves the other orders in place.</p><p><b>Winter patrol</b> You have 125 HP. After 13 seconds without damage, recover 3 HP per second. A field kit heals immediately. A Lynx 6 headshot drops a player on foot even with armour. Spawn shields still protect you.</p><p><b>Damage per body hit</b> Vektor 22 \xB7 Lynx 96 \xB7 Mistral 15 \xB7 Ridge 16 per pellet \xB7 Aurora 51 \xB7 Tempest 20 \xB7 Atlas 79.</p><p><b>Watch houses \xB7 2 and 3</b> The number on the map shows the floors. Open the striped door and follow the gold chevrons up the stairs. Cross the landing to the next flight. Crouch below a window for cover. These houses are reinforced.</p><p><b>Frost vs Ember</b> One host and up to five guests. The lobby alternates teams. Mint diamonds mark teammates and friendly fire is off. Extended matches go to 12 eliminations or 90 seconds at A. Quick matches go to 7 or 60 seconds. Stand inside A on foot to score. Both teams inside stops the clock. Vehicles and reinforcements cannot capture. Voice is team-only with three or more players. In a duel both players can talk. Switch maps in the match setup. Follow the blue cave symbols on your map to find tunnels through the mountains. Each has two exits and a field kit. Try Relaxed in solo training for a slower opponent.</p><p><b>Armories \xB7 W on map</b> Each teal-striped building has two sliding doors. Use E or tap the prompt to open or close. Stand to shoot through the windows, crouch to hide. A green kit behind the partition heals you. Take the Aurora 18 marksman rifle or Tempest 60 machine gun from the blue case. Tap ammo to cycle back to your loot after the shotgun. Your original class skill stays with you. Weapon cases restock in 30 seconds.</p><p><b>Demolition</b> A planted C4, two direct tank shells or eight Atlas hits bring down an armory. Grenades and artillery also damage it. The roof and walls stay down for the round. Climbable bunkers and towers are reinforced.</p><p><b>Atlas 12 \xB7 G on map</b> Look left of spawn near the sled or in the inner bunkers for the gold case. Take it with E, then use Y or Mount to brace it. Fire either button. Press Y or Pack before moving. You can carry it up ladders. Cases restock in 45 seconds.</p><p><b>Flares \xB7 B</b> Each helicopter carries one set until it is destroyed and rebuilt. Tap Flares on a missile warning to divert incoming rockets and break locks for 3 seconds.</p><p><b>View \xB7 K</b> Switch between first and third person. Aim to use your sights. Hold comma or period to lean around a corner. L toggles prone for a steady shot. On touch, tap 1P or 3P, the lean arrows or Prone. Tap again to cancel.</p><p><b>WASD</b> move \xB7 Shift sprint \xB7 C crouch \xB7 T map \xB7 M voice \xB7 P menu. Click to aim with your mouse. Left click or F fires. Right click or Z zooms. R reloads.</p><p><b>E</b> operates striped bunker doors, orange ladders and vehicles. E also returns you to the ladder from a roof. The helicopter climbs automatically. Exit over open ground.</p><p><b>1\u20134</b> switch weapon. B uses its skill. Rifle rushes, sniper rappels within 12 m of a bunker, tower or crane, SMG camouflages until hit or firing, shotgun grants armour. I or IR activates infrared for 9 seconds. Spot warm targets and devices, plus enemy boot prints within 36 m. Yellow prints cool to red, then fade after 10 seconds. Walls and active whiteouts block the view.</p><p><b>Climb \xB7 E</b> Walk within 6 m of a bunker, signal tower (\u271B) or orange crane (C). Tap Climb once. You automatically line up and go up. Tap Descend anywhere on top. The Lynx extends the range to 12 m with B or Rappel, even beside a door. Try the practice button in the solo pause menu.</p><p><b>Drift Terminal \xB7 C</b> The four orange cranes have ladders on both sides and a guarded platform above the cab. Crouch behind the ledge and stand to shoot. The signal towers on all three maps work the same way.</p><p><b>Lynx 6 \xB7 Snow camo</b> Stand still outdoors or on a snowy roof for 1.25 seconds. Your rifle turns white. Stay scoped to watch the approaches. Movement, reloading, firing or damage breaks cover. Enemies within 6 m, infrared and tracking beacons can spot you.</p><p><b>Grenade \xB7 6</b> Throw along your aim. Aim higher for distance. It explodes on contact with a rival or vehicle, or after 1.8s. A wall can shield you from the blast.</p><p><b>C4 \xB7 7</b> Face a tank, helicopter or sled and throw from close range. Check for the vehicle name on Detonate. Tap again or press 7 to destroy it, even after it moves. You can also stick C4 to the ground or a wall and wait for a rival. Charges disappear when you die. Green + restores your two grenades and one C4.</p><p><b>G or Kit</b> cycles devices. Use Q or tap the device name to place one at your feet. Devices arm in 1.2s and last up to 75s. Only you see the blue diamond. Rivals can spot the small device on the ground, find it with IR or shoot it. Green + refills your kit and health.</p><p><b>Arc snare</b> Within 3.6 m, deals 58 damage before armour and slows for 3.2s. Place it beyond a doorway.<br><b>Tracker beacon</b> Within 9 m, deals 12 damage and reveals the enemy on your map for 9s.<br><b>Ice trap</b> Deals 24 damage and freezes movement for 3s within 3.6 m.<br><b>Echo decoy</b> Mimics gunfire on enemy radar with a red dot every 3s. Place it and move away. It can distract the solo bot.<br><b>Door charge</b> Rig a closed striped door for 70 damage. Leave by the other exit.</p><p><b>Voice chat</b> To opt in, tap Mic off or press M and allow microphone access. Speak in turn. You shows your input and the second meter shows incoming audio. Tap Enable audio if prompted. Tap Voice live or press M to mute. After a reconnect, both players must opt in again.</p><p><b>Polar bear</b> A roaming bear occasionally leaves a cave. Gunfire draws it toward either team. Its swipe slows and takes up to 15 HP, but cannot eliminate you. Shoot to scare it away or climb to safety.</p><p><b>Secret whistle</b> Search the outer valley or ridge. A gold star appears nearby. Walk over the whistle, then press H to send the Abominable Snowman after your rival. It emerges from the gold Y cave every time. Shoot it for 120 damage or sidestep its raised arms.</p><p><b>Blink \xB7 J</b> On foot, tap Blink or press J to teleport up to 24 metres in your movement direction. Stand still to jump forward. If blocked, it searches nearby for a clear landing. It clears ice and snares, works in a whiteout and leaves a brief blue trail. Recharges in 30 seconds.</p><p><b>Armour</b> The tank is on the T pad to the left of spawn, past the sled. Board using E or Ride. Aim to steer, zoom with Z or Aim, and fire the main gun with either Fire button. Tank hull 480 HP, helicopter 320, sled 100. Hull absorbs damage first. Destruction eliminates the driver. Pad timers are 60, 45 and 30 seconds respectively, independent of respawns.</p><p><b>Reinforce \xB7 U</b> Tap the map to select a drop zone for three allies. They have 110 HP each and serve for 80 seconds. Only player eliminations score. Tap Orders or U again. Cover holds a point. Attack sends the rifleman and flanker forward. Pick the position on the map. Protect escorts you. Medic calls the green cross to you for 14 HP per second after 1.5 seconds out of fire. Stay close and on foot. The medic also seeks injured teammates. The team shares a 90-second cooldown.</p><p><b>Napalm \xB7 N</b> Earn a charge at four eliminations in a row. Draw up to 60 m on the map with your finger or mouse. Tap for a straight 34 m line. After 2.4 seconds it burns for 9 seconds. Escape sideways, use Blink or take shelter. Try it in the solo pause menu.</p><p><b>Artillery \xB7 X</b> Each player starts with six missiles in one salvo. Tap Artillery or press X for a snapshot of the opponent. Drag the orange circle to aim or use the arrow keys. Tap Fire 6 missiles or press Enter. The match keeps running. Your marker refreshes on reopening after 15s. The first missile lands 3.2s after launch. Move out of the circle or shelter in a bunker or cave. Artillery recharges in 75s per team.</p><p><b>Blizzard strike \xB7 V</b> Earn a strike every three eliminations in a row. One charge can be saved through a respawn. Press V or tap Blizzard to mark the enemy\u2019s current location. The storm hits after 3 seconds. If caught, it follows for the first 2 seconds. Shelter or escape the circle to break tracking. It blinds the target for up to 4 seconds, including infrared and radar. Try the escape drill in the solo pause menu. Leave the 16 m circle or get under a bunker or cave roof.</p><p><b>Frostbite \xB7 5</b> On foot, press 5 or tap Launcher when the helicopter takes off. Keep it in the crosshairs and hold Fire through lock. Two direct hits bring down a fresh helicopter. Press 5 again to switch back. If you\u2019re flying, break sight behind a peak or land over clear snow with E.</p><p><b>Touch</b> Hold either Fire button and drag to aim. In the pause menu, tap Move stick to change sides. With the stick on the right, drag left to look. Tap the weapon to switch and Kit to change devices. Tap the device to deploy it. Use handles doors, loot, ladders and vehicles.</p>"+wt("back","Back","hot"),{back:i})}function Ii(){let i=Mn.slice(0,4).map((n,s)=>wt("gun"+s,n.name,is===s?"selected":"")),e={back:Fi,difficulty:()=>{Rp(),Ii()},go:()=>Qt?Qo():f_()},t="";ve?t="<p>"+ei[cn]+" \xB7 "+Ac[cn]+"</p>":t='<small>Choose map &nbsp; \xB7 &nbsp; 400 \xD7 176 m</small><div class="mapGrid">'+ei.map((s,r)=>(e["pick"+r]=()=>{cn=r,Ii()},'<button id="pick'+r+'" class="sector '+(cn===r?"selected":"")+'" aria-pressed="'+(cn===r)+'"><canvas aria-hidden="true" width="400" height="176" id="sector'+r+'"></canvas><b>'+s+"</b></button>")).join("")+'</div><p class="sectorDesc">'+Ac[cn]+"</p>";for(let n=0;n<4;n++)e["gun"+n]=()=>{is=n,Ii()};ve||(t+='<div class="row rules">'+wt("kills","Eliminations",wn?"":"selected")+wt("hold","Hold centre",wn?"selected":"")+"</div>",t+='<div class="row rules">'+wt("quick","Quick \xB7 "+(wn?"60s":"7 KO"),Gn?"":"selected")+wt("extended","Extended \xB7 "+(wn?"90s":"12 KO"),Gn?"selected":"")+"</div>",e.quick=()=>{Gn=!1,Ii()},e.extended=()=>{Gn=!0,Ii()},e.kills=()=>{wn=!1,Ii()},e.hold=()=>{wn=!0,Ii()}),t+='<p class="brief">'+(wn?"Hold the centre on foot for "+(Gn?90:60)+" seconds total. Both teams inside stops the clock.":"First team to "+(Gn?12:7)+" eliminations wins. Shooting reinforcements earns no points.")+"</p>",ve&&(e.go=()=>{ut.send({type:"ready",gun:is}),cu("Ready","Waiting for the host to start.")}),Ls(ve?"Join match":Qt?"Solo training":"Private match",t+(Qt?Cp():"")+'<small>Starting weapon</small><div class="row">'+i.slice(0,2).join("")+'</div><div class="row">'+i.slice(2).join("")+'</div><p class="perk"><b>'+Mn[is].type+" &nbsp; / &nbsp; "+pa[is]+"</b>"+tf[is]+"</p>"+wt("go",ve?"Ready up":Qt?"Deploy":"Create invite","hot")+wt("back","Cancel","flat"),e),ve||uf()}function cu(i,e){Ls(i,"<p>"+e+"</p>"+wt("cancel","Cancel"),{cancel:Fi})}var vc=()=>wn?"Hold the centre \xB7 "+(Gn?90:60)+"s":"Eliminations \xB7 First to "+(Gn?12:7),Gn=!0,wn=!1,Qr=new Map,Li=[],_i=[],xc=[],Ko=0;function pc(){let i=[...Qr].sort((s,r)=>s[0]-r[0]),e=i.length&&i.every(([,s])=>s!=null),t=(s,r)=>'<div class="seat '+(s%2?"ember":"")+'"><b>'+cr(s)+"</b><span>"+(s===0?"Host":r==null?"Choosing\u2026":"Ready")+"</span></div>",n=[t(0,is),...i.map(([,s],r)=>t(r+1,s))].join("");Ls("Squad lobby","<p>"+ei[cn]+" \xB7 "+vc()+'</p><div class="lineup">'+n+"</div><p>"+(i.length+1)+' / 6 players \xB7 Share this link with up to five friends. Keep this tab open. Teams alternate as players join.</p><input readonly aria-label="Private invite"><div class="row">'+wt("copy","Copy link","selected")+(navigator.share?wt("share","Share"):"")+"</div>"+wt("start",e?"Start match":"Waiting for players\u2026","hot")+wt("cancel","Cancel","flat"),{cancel:Fi,copy:async()=>{try{await navigator.clipboard.writeText(ut.url),Ut("Invite copied")}catch{document.querySelector("input").select(),Ut("Copy the selected link")}},share:()=>navigator.share({title:"Whiteout",url:ut.url}).catch(()=>{}),start:()=>{e&&(Li=[is,...i.map(([,s])=>s)],ut.lock(),Qo())}}),j("start").disabled=!e,document.querySelector("input").value=ut.url}function f_(){Qr.clear(),cu("Private room","Creating invite\u2026"),ut=Lc(null,pc,zp,lu,Ut,Di)}function Dp(i){ve=1,cu("Connecting","Looking for your host\u2026"),ut=Lc(i,()=>{},zp,lu,Ut,Di)}var Np=["jump","signal","directive","mount","frag","plastic","command","change","swap","reload","use","select","skill","infra","call","launch","blink","blizzard","salvo","drop","burn"];function Up(i=!1){let{players:e,vehicles:t,med:n,traps:s,time:r,win:o,whistle:a,yeti:l,storms:c,rockets:h,barrages:f,reloadAt:u,dropAt:p,fires:x}=k,v=i||!ut.modern?k.events:k.events.filter(g=>g.id>au),m=k.doors.map(g=>g.open?1:0).join("");return{...Eu(k),bear:k.bear,control:k.control,clock:k.clock,bombs:k.bombs,players:e,vehicles:t,events:v,med:n,traps:s,time:r,win:o,whistle:a,yeti:l,storms:c,rockets:h,barrages:f,reloadAt:u,dropAt:p,fires:x,squad:k.squad.map(Wu),signals:k.signals,doors:m}}function Ap(i,e){for(let t of["players","vehicles","time","traps","med","win","whistle","yeti","storms","rockets"])k[t]=i[t];if(k.control=i.control,k.clock=i.clock,k.bear=i.bear,k.signals=i.signals||[],k.bombs=i.bombs||[],k.squad=i.squad||[],k.dropAt=i.dropAt||[1/0,1/0],k.fires=i.fires||[],k.barrages=i.barrages||[],k.reloadAt=i.reloadAt||[1/0,1/0],Cu(k,i),k.doors.forEach((t,n)=>t.open=!!t.broken||i.doors[n]==="1"),k.events=e||!ut.modern?i.events:k.events.concat(i.events).slice(-48),e){let t=k.players[ve];Yn.clear(),Object.assign(Ne,{yaw:t.yaw,pitch:t.pitch,seq:t.seq,prone:t.prone,low:t.low,flying:t.air}),gc=t.life,yc=k.events.at(-1)?.id||0}ou=performance.now()}function Fp(i,e=!1){ut.send({type:"deploy",round:hi,map:cn,hold:wn,long:Gn,guns:Li,seat:i,resume:e?Up(!0):null},i)}function zp(i,e){if(ve)i.type==="offer"&&ei[i.map]&&(cn=i.map,wn=i.hold,Gn=!!i.long,Ii()),i.type==="waiting"&&Di("Waiting for the other team\u2026"),i.type==="deploy"&&ei[i.map]&&(ve=i.seat,Li=i.guns,wn=i.hold,Gn=!!i.long,Di(""),(!i.resume||!qn||cn!==i.map||hi!==i.round)&&(cn=i.map,hi=i.round-1,Qo()),qn&&i.resume&&(Ap(i.resume,!0),Ut("Back in the match \xB7 Voice off"))),i.type==="state"&&qn&&i.round===hi&&(Ni&&Di(""),Ap(i,!1));else{if(i.type==="left"){if(!hi){Qr.delete(e),pc();return}if(!k?.players[e])return;da(k,e,!0),_i[e]={},Ut(cr(e)+" disconnected"),qn&&!k.players.some(t=>t.i%2&&!t.off)&&(ut.send({type:"waiting"}),Di("Waiting for the other team\u2026"));return}if(i.type==="joined"&&(k&&hi>0?(da(k,e,!1),xc[e]=performance.now(),_i[e]={yaw:k.players[e].yaw},tr=0,Fp(e,!0),k.players.some(t=>t.i%2&&!t.off)&&Di(""),qn&&Ut(cr(e)+" rejoined")):(Qr.set(e,null),ut.send({type:"offer",map:cn,hold:wn,long:Gn},e),pc())),i.type==="ready"&&!hi&&Qr.has(e)&&Number.isInteger(i.gun)&&i.gun>=0&&i.gun<4&&(Qr.set(e,i.gun),pc()),qn&&i.type==="input"&&i.round===hi&&k.players[e]&&!k.players[e].off){let t=i.c,n=_i[e];if(!t||!["yaw","pitch","m","s","seq"].every(s=>Number.isFinite(t[s])))return;xc[e]=performance.now();for(let s of["low","prone","zoom","fire","run","touch"])n[s]=!!t[s];for(let s of Np)if(t[s])if(["salvo","burn","drop","directive"].includes(s)){let r=t[s];if(!ti(r))continue;let o={x:r.x,z:r.z};if(s==="burn"&&(o.line=cs(r),!o.line.length))continue;if(s==="directive"){if(!lr.includes(r.job))continue;o.job=r.job}n[s]=o}else n[s]=s==="select"?We(Math.round(Number(t[s])||1),1,4):!0;Object.assign(n,{lean:We(Number(t.lean)||0,-1,1),s:We(t.s,-1,1),m:We(t.m,-1,1),yaw:t.yaw,pitch:t.pitch,seq:t.seq})}}}function Qo(){if(Ko=0,au=0,Yn.clear(),hi++,gc=0,Pi=$r=Zo=0,j("hud").classList.remove("blinded"),jo=0,tr=0,yc=0,$n=!1,Object.assign(Ne,{yaw:ve%2?Math.PI:0,pitch:0,seq:0,low:!1}),Qt&&(Li=[is,0]),k=ju(cn,Li),k.level=Is,k.hold=wn,k.long=Gn,k.wild=22+Math.random()*23,_i=k.players.map(i=>({yaw:i.yaw})),xc=k.players.map(()=>performance.now()),ut&&!ve)for(let i=1;i<Li.length;i++)ut.online(i)||da(k,i,!0);try{nr?.dispose(),nr=Sp(j("world"),k)}catch(i){console.error(i),nr=null,lu("Could not load the 3D scene. Try a browser with WebGL 2.");return}if(qn=!0,Ln=!1,j("veil").hidden=j("home").hidden=!0,j("hud").hidden=!1,j("panel").replaceChildren(),j("touch").hidden=!Ne.touch,j("mic").hidden=Qt,j("zone").textContent=ei[cn],j("plot").classList.remove("wide"),j("legend").hidden=!0,j("notice").textContent="",j("marker").style.opacity=0,!ve){if(ut)for(let i=1;i<Li.length;i++)Fp(i);ns()}j("goal").textContent=wn?"HOLD \xB7 "+(Gn?90:60)+"s":"FIRST TO "+(Gn?12:7),j("levels").lastElementChild.textContent=Li.length>2?"Team":"Friend",j("objective").hidden=!wn,Qt||Ut(cr(ve)+" \xB7 "+vc()+(Li.length>2?" \xB7 Team voice":"")),!ve&&ut&&!k.players.some(i=>i.i%2&&!i.off)&&Di("Waiting for the other team\u2026"),ou=mc=performance.now()}function ns(){Ne.touch||j("world").requestPointerLock?.()?.catch?.(()=>{})}function ir(i=!1){Ui&&(Ui=!1,j("targeting").hidden=!0,Yn.clear(),i&&ns())}function na(i="salvo"){if(!ea()||k.time<0||k.win>=0)return;let e=k.players[ve],t=En(k,e);if(i==="drop"&&k.squad.some(n=>Ge(n.i,ve))&&(i="directive"),!(e.dead||Hn(k,e)||e.climb||i==="salvo"&&k.time<k.reloadAt[ve]||i==="burn"&&!e.napalm||i==="drop"&&k.time<k.dropAt[ve])){if(i!=="drop"&&i!=="directive"&&(t.dead||t.shield)){Ut("Wait for the enemy shield to clear");return}$n&&Mc(),Ui=i,Yn.clear(),document.exitPointerLock?.(),$o.open(k,ve,i),$o.tick(k.time),pt(690,1350,.13,.1)}}function Op(){if(!Ui||j("sendStrike").disabled)return;let i=$o.point,e=Ui;ir(!0),Ne[e]=i}j("artillery").onclick=()=>na();j("reinforce").onclick=()=>na("drop");j("napalm").onclick=()=>na("burn");j("sendStrike").onclick=Op;j("abort").onclick=()=>ir(!0);addEventListener("keydown",i=>{if(!Ui){let t={KeyX:"salvo",KeyU:"drop",KeyN:"burn"}[i.code];t&&!i.repeat&&ea()&&(i.preventDefault(),t==="burn"&&!k.players[ve].napalm?Ut("Earn Napalm with 4 eliminations in a row"):na(t));return}let e={ArrowUp:[0,-2],ArrowDown:[0,2],ArrowRight:[2,0],ArrowLeft:[-2,0]}[i.code];e?(i.preventDefault(),$o.nudge(...e)):!i.repeat&&["Escape","KeyX","KeyP"].includes(i.code)?(i.preventDefault(),ir(!0)):!i.repeat&&i.code==="Enter"&&document.activeElement?.id!=="abort"&&document.activeElement?.id!=="recenter"&&(i.preventDefault(),Op())});function Mc(){!$n&&k&&Hn(k,k.players[ve])||($n=!$n,su=0,j("plot").classList.toggle("wide",$n),j("legend").hidden=!$n)}async function hu(){ut&&(ta(),ut.voice.state==="Enable audio"?await ut.listen():await ut.toggle())}function Ps(){!qn||Ni||(Ln=!0,document.exitPointerLock?.(),Yn.clear(),Ls(Qt?"Paused":"Live match","<p>"+ei[cn]+" \xB7 "+vc()+(Qt?"":" \xB7 Match continues while this menu is open")+'</p><div class="lineup">'+k.players.map(i=>'<div class="seat '+(i.i%2?"ember":"")+'"><b>'+cr(i.i)+(i.i===ve?" \xB7 You":"")+"</b><span>"+(i.off?"Away":i.score+" KO")+"</span></div>").join("")+"</div>"+wt("resume","Resume","hot")+wt("tips","Field manual")+(Qt?Cp()+(k.time>=0&&!k.players[0].dead&&!k.players[0].climb&&k.players[0].ride<0&&k.vehicles[1].flares&&!k.vehicles[1].respawn?wt("flareDrill","Practice flares"):"")+(!k.players[0].dead&&!k.players[0].climb&&k.players[0].ride<0&&k.time>=0?wt("summitDrill","Practice roof jumps")+wt("houseDrill","Practice stairs")+wt("squadDrill","Practice squad orders")+wt("armoryDrill","Practice armory & cannon")+wt("climbDrill",cn===1?"Practice crane climb":"Practice tower climb"):"")+(!k.players[0].dead&&!k.players[0].shield&&!k.storms.length&&k.time>=0?wt("drill","Blizzard escape drill")+(!k.fires.length&&!k.players[1].dead&&!k.players[1].shield?wt("practiceFire","Practice napalm strike"):""):""):"")+wt("touchMode","Touch controls "+(Ne.touch?"on":"off"))+(Ne.touch?wt("hand","Move stick \xB7 "+(Ne.rightStick?"Right":"Left")+"  \u203A"):"")+(Qt?"":wt("chat",ut.muted?"Turn mic on":"Turn mic off"))+wt("audioMode","Sound "+(eo?"on":"off"))+wt("leave","Leave match","flat"),{summitDrill:()=>{const a=k.players[0],r=k.roofs.find(o=>o.hall===0);Object.assign(a,{x:r.x,z:r.z-4,y:r.h,roof:k.roofs.indexOf(r),yaw:0,pitch:-.24,lean:0,mounted:false,aim:false,prone:false,low:false,leap:null,jumpAt:0,signalAt:0});Object.assign(Ne,{yaw:0,pitch:-.24,low:false,prone:false,zoom:false});Ln=false;j("veil").hidden=true;ns();Ut("Jump down · Walk to the side wall to climb back")},houseDrill:()=>{let i=k.players[0],e=k.halls[0];Object.assign(i,{x:e.x+4,z:e.z+4.63,y:0,yaw:0,pitch:.22,roof:-1,leap:null,lean:0,mounted:!1,aim:!1,prone:!1,low:!1}),Object.assign(Ne,{yaw:0,pitch:.22,low:!1,prone:!1,zoom:!1}),Ln=!1,j("veil").hidden=!0,ns(),Ut("Walk up \xB7 Cross left on the landing for floor 3")},squadDrill:()=>{let i=k.players[0];k.squad=[],k.dropAt[0]=0,Object.assign(i,{x:0,z:186,y:0,yaw:0,pitch:.05,roof:-1,leap:null,lean:0,mounted:!1,aim:!1,prone:!1,low:!1,hp:42,last:k.time}),Object.assign(Ne,{yaw:0,pitch:.05,low:!1,prone:!1,zoom:!1,drop:{x:0,z:175}}),Ln=!1,j("veil").hidden=!0,ns(),Ut("Tap Orders or U to direct your squad")},armoryDrill:()=>{let i=k.players[0],e=k.huts.find(t=>t.hp&&t.j===1);if(!Qt||!e)return Ut("Start a new round to restore armories");Object.assign(i,{x:e.x,z:e.z+e.d+2.25,y:0,yaw:0,pitch:-.04,roof:-1,low:!1,prone:!1,lean:0,mounted:!1,cannon:!0,launcher:!1,shield:0,aim:!1,reload:0,charges:1}),i.clips[7]=Mn[7].cap,Object.assign(Ne,{yaw:0,pitch:-.04,low:!1,prone:!1,zoom:!1}),Ln=!1,j("veil").hidden=!0,ns(),Ut("Atlas packed \xB7 Open the door or mount and fire")},flareDrill:()=>{if(!Qt)return;let i=k.players[0],e=k.vehicles[1];!e.flares||e.respawn||e.driver>=0||(Object.assign(e,{driver:0,y:30,speed:0,yaw:0}),Object.assign(i,{x:e.x,z:e.z,y:30,air:!0,tank:!1,ride:1,flight:k.time,roof:-1,mounted:!1,launcher:!1,lock:0,shield:0,aim:!1,prone:!1,low:!1,lean:0,reload:0}),Object.assign(Ne,{yaw:0,pitch:-.2,low:!1,prone:!1,zoom:!1}),k.rockets.push({i:1,target:0,ride:1,flight:i.flight,x:e.x,z:e.z-186,y:32,life:5}),Ln=!1,j("veil").hidden=!0,ns(),Ut(Ne.touch?"Tap Flares now":"B \xB7 Release flares now"))},climbDrill:()=>{if(!Qt)return;let i=k.players[0],e=k.roofs.find(r=>cn===1?r.crane:r.tower);if(!e||i.ride>=0||i.dead||i.climb)return;let t=e.crane?e.x:e.lx-3,n=e.crane?e.z+7:e.z,s=Math.atan2(e.x-t,n-e.z);Object.assign(i,{x:t,z:n,y:rt(t,n,k.map),mounted:!1,roof:-1,yaw:s,pitch:.38,aim:!1,low:!1,lean:0,prone:!1}),Object.assign(Ne,{yaw:s,pitch:.38,low:!1,prone:!1,zoom:!1}),Ln=!1,j("veil").hidden=!0,ns(),Ut(Ne.touch?"Tap Climb once \xB7 No need to aim":"Press E once \xB7 No need to aim")},practiceFire:()=>{Qt&&(k.players[0].napalm=!0,Ln=!1,j("veil").hidden=!0,na("burn"))},drill:()=>{let i=k.players[0];k.storms.push({i:1,target:i.i,life:i.life,x:i.x,z:i.z,y:rt(i.x,i.z,k.map),timer:3,pulses:0}),pt(410,970,.34,.16),Ln=!1,j("veil").hidden=!0,ns()},difficulty:()=>{Rp(),k.level=Is,k.lock=null,Ps()},hand:()=>{Pp(!Ne.rightStick),_c("stick",Ne.rightStick?"right":"left"),Ps()},resume:()=>{Ln=!1,j("veil").hidden=!0,ns()},leave:Fi,tips:()=>Lp(Ps),touchMode:()=>{Ne.touch=!Ne.touch,j("touch").hidden=!Ne.touch,Ps()},chat:async()=>{await hu(),Ln&&qn&&Ps()},audioMode:()=>{Ip(),Ps()}}))}function d_(){ir(),ut&&!ut.muted&&ut.toggle(),ru(dn,null,0),qn=!1,Ln=!1,document.exitPointerLock?.(),Yn.clear(),Qn&&(Qn.gain.value=0),Ls(Ge(k.win,ve)?"Victory":"Defeat","<p>"+ei[cn]+" &nbsp; / &nbsp; "+vc()+"</p><p>"+Fs(k,ve)+" \u2013 "+Fs(k,ve+1)+" \xB7 Your eliminations "+k.players[ve].score+"</p>"+(ve?"<p>Waiting for a rematch from your host.</p>":wt("again","Rematch","hot")+wt("next","Next map"))+wt("leave","Leave match","flat"),{again:Qo,next:()=>{cn=(cn+1)%3,Qo()},leave:Fi})}j("ascend").onclick=()=>{ea()&&(Ne.use=!0)};j("host").onclick=()=>{ta(),Qt=!1,Ii()};j("solo").onclick=()=>{ta(),Qt=!0,Ii()};j("audio").onclick=()=>{ta(),Ip()};j("how").onclick=()=>Lp();j("plot").onclick=Mc;j("menu").onclick=Ps;j("mic").onclick=hu;for(let i of["jump","signal","mount","use","reload","change","skill","infra","call","launch","blink","blizzard"])j(i).onclick=()=>Ne[i]=!0;var Ep=location.hash.match(/^#join=([0-9a-f]{32})$/);Ep&&Ls("Private invite","<p>Join a private match with up to six players. In groups of three or more, voice chat is for teammates. Your mic starts off. Only join someone you know.</p>"+wt("enter","Join match","hot")+wt("cancel","Cancel","flat"),{enter:()=>Dp(Ep[1]),cancel:Fi});var yc=0,su=0;function p_(i,e){let t=j("radar"),n=$n?1200:560;t.height!==n&&(t.height=n);let s=t.getContext("2d");s.resetTransform(),s.clearRect(0,0,560,n),$n?s.setTransform(2.91,0,0,2.91,280,600):s.setTransform(4.1,0,0,4.1,280-i.x*4.1,280-i.z*4.1),s.fillStyle="#152f40",s.fillRect(-88,-200,176,400);for(let o=-88;o<88;o+=4)for(let a=96;a<160;a+=4){let l=Un(o+2,a+2,k.map);s.fillStyle=l>10?"#7396a8":l>6?"#4a6b7d":l>2?"#2c5265":l<-.8?"#0a526c":"#152f40",s.fillRect(o,a,4,4),s.fillRect(-o-4,-a-4,4,4)}s.strokeStyle="#d6e7ff41",s.lineWidth=.46;for(let o=-88;o<=88;o+=22)s.strokeRect(o,-200,.05,400);for(let o=-200;o<=200;o+=20)s.strokeRect(-88,o,176,.05);for(let o of k.walls)s.fillStyle=o.k==="cliff"?"#516982":o.k==="pine"?"#467778":o.k==="freight"?"#728d9d":o.k==="barrier"?"#8b8274":"#a2b2be",s.fillRect(o.x-o.w,o.z-o.d,2*o.w,2*o.d);let r=(o,a,l)=>{s.fillStyle=l,s.font="bold "+($n?8:9)+"px Arial",s.textAlign="center",s.textBaseline="middle",s.fillText(a,o.x,o.z)};for(let o of k.caves){s.fillStyle="#18677d",s.fillRect(o.x-5.8,o.z-o.d,11.6,2*o.d);for(let a of[-1,1])r({x:o.x,z:o.z+a*o.d},"\u25C9","#70f5ff")}wn&&(s.beginPath(),s.arc(0,0,zn.r,0,Math.PI*2),s.fillStyle="#ffd85b48",s.fill(),s.strokeStyle="#ffdf65",s.lineWidth=1.3,s.stroke(),r(zn,"A","#fff5a1"));for(let o of k.posts)r(o,o.type==="tower"?"\u271B":o.type==="deck"?"\u25B3":"\u25A3","#ffc46a");for(let o of k.med)o.cool||r(o,"+","#6bffac");for(let o of k.huts)o.hp&&r({x:o.x+1,z:o.z},"W",o.hp<=100?"#ff9863":"#7ffff1");for(let o of k.loot)o.at<=k.time&&(o.k===7?r(o,"G","#ffce55"):wc(k,o)||r(o,"W","#7ffff1"));for(let o of k.vehicles){let a={heli:"H",tank:"T",sled:"S"}[o.type];o.respawn?r({x:o.ox,z:o.oz},a+Math.ceil(o.respawn),"#ffbb7d"):o.driver<0&&r(o,a,"#fff")}for(let o of k.halls)r(o,String(o.levels),"#ffc767");for(let o of k.squad)Ge(o.i,ve)&&(r(o,o.slot?"\u25B2":"+",o.slot?"#6fffdc":"#63ff78"),o.mark&&["Cover","Attack"].includes(o.order)&&r(o.mark,"\u25CE","#fff"));for(let o of k.fires)la(s,o.line,Ge(o.i,ve)?"#ffb337ae":"#ff3e20c2");for(let o of k.bombs)o.i===ve&&o.sticky&&r(o,"C4","#ffca62");for(let o of k.traps)o.i===ve&&r(o,"\u25C6","#67f8ff");summitOps.chart(k,ve,s,r);for(let o of k.roofs){if(o.building)continue;if(o.crane){r(o,"C","#ffbc52");continue}o.tower&&(s.fillStyle="#ff9538",s.fillRect(o.rx-1.4,o.lz-1.4,2.8,2.8)),s.fillStyle="#ff9538",s.fillRect(o.lx-1.4,o.lz-1.4,2.8,2.8)}for(let o of k.traps)lf(o,ve)&&r(o,"\u25CF","#ff5248");k.whistle.owner===-1&&oe(i,k.whistle)<46&&r(k.whistle,"\u2605","#ffcc33"),r(k.caves[1],"Y","#ffba40"),k.bear&&oe(k.bear,i)<45&&r(k.bear,"B","#ffda8b"),k.yeti?.hp&&r(k.yeti,"Y","#ff6652");for(let o of k.barrages){s.beginPath(),s.arc(o.x,o.z,or,0,Math.PI*2),s.fillStyle=Ge(o.i,ve)?"#ffad353d":"#ff352c65",s.fill(),s.strokeStyle=Ge(o.i,ve)?"#ffba54":"#ff5248",s.lineWidth=1.4,s.stroke();for(let a of o.shots.slice(o.landed))s.fillRect(a.x-1.4,a.z-1.4,2.8,2.8)}for(let o of k.storms)s.beginPath(),s.arc(o.x,o.z,Wn,0,Math.PI*2),s.fillStyle="#73e7ff55",s.fill(),s.strokeStyle=Ge(o.i,ve)?"#73f3ff":"#ff6434",s.lineWidth=1.6,s.stroke();for(let o of k.players)if(!(o.i===ve||o.off||o.dead)){if(Ge(o.i,ve)){r(o,"\u25C6","#52ffcb");continue}(o.air||o.tank)&&r(o,o.air?"H":"T","#ff8043"),!o.dead&&(o.scan||o.ping&&k.time-o.ping.at<1.6)&&r(o.scan?o:o.ping,"\u25CF","#ff5248")}s.save(),s.translate(i.x,i.z),s.rotate(i.yaw),s.beginPath(),s.moveTo(0,-8),s.lineTo(5,5),s.lineTo(0,3),s.lineTo(-5,5),s.closePath(),s.fillStyle="#5bf7ff",s.strokeStyle="#091826",s.lineWidth=1,s.stroke(),s.fill(),s.restore()}function m_(i,e){let t=k.players[ve],n=En(k,t),s=fr(t),r=Mn[s],o=k.vehicles[t.ride],a=k.vehicles[fa(k,t)],l=Hn(k,t),c=wc(k,t),h=!!(t.air&&o?.jam>k.time),f=t.air&&k.rockets.some(D=>D.target===ve&&!D.decoy),u=t.air&&k.players.some(D=>!Ge(D.i,ve)&&D.lock&&D.lockTarget===ve);Ui&&(l||t.dead||Ui!=="drop"&&Ui!=="directive"&&(n.dead||n.shield)||k.win>=0||t.climb||t.hit>0||ar(k,t)?ir():$o.tick(k.time)),l&&$n&&Mc(),j("hud").classList.toggle("blinded",l),j("hud").classList.toggle("inTank",!!t.tank),l&&e>=wp&&(wp=e+300,pt(1800,300,.54,.47,!0));let p=k.caves.find(D=>Math.abs(t.x-D.x)<=D.w&&Math.abs(t.z-D.z)<=D.d+3&&t.y<6);j("zone").textContent=c&&!$n?"Armory \xB7 "+c.hp+" HP":p&&!$n?p===k.caves[1]?"Yeti lair":p.name:ei[k.map],t.life!==gc&&(gc=t.life,Yn.clear(),Object.assign(Ne,{yaw:ve%2?Math.PI:0,pitch:0,low:!1})),t.air&&!Ne.flying&&Math.abs(Ne.pitch)<.15?Ne.pitch=-.33:!t.air&&Ne.flying&&(Ne.pitch=0),t.climb&&!t.climb.down&&Ne.pitch>-.115&&t.climb.elapsed/t.climb.duration>.55&&(Ne.pitch+=(-.115-Ne.pitch)*Math.min(1,i*12)),Ne.flying=t.air,Ne.precise=s===1;for(let D of k.events)if(D.id>yc){if(yc=D.id,nr.event(D,ve),D.k==="fire"){let ce=D.i===ve?.47:.19;D.gun===7&&(pt(116,29,.58,ce*1.5),pt(4400,85,.44,ce,!0)),pt(148,35,.22,ce),pt(6600,210,D.gun===1?.51:.21,ce,!0)}if(D.k==="flares"&&oe(t,D)<90&&(pt(5100,155,.89,.39,!0),pt(2200,120,.61,.16)),D.k==="collapse"&&oe(t,D)<95&&(pt(104,22,1.47,.56),pt(1450,70,1.18,.52,!0),D.i===ve&&Ut("Armory destroyed")),D.k==="ice"&&D.i===ve&&(j("marker").style.color="#83edff",Pi=.18,pt(1820,760,.11,.13)),D.k==="slain"&&(Ut("Yeti defeated"),pt(144,34,.78,.28),pt(2150,100,.5,.21,!0)),D.k==="blink"&&((D.i===ve||Math.min(oe(t,D),Math.hypot(t.x-D.X,t.z-D.Z))<36)&&(pt(320,1740,.21,.18),pt(3300,170,.42,.45,!0)),D.i===ve&&(j("hud").animate?.([{boxShadow:"inset 0 0 19vmin #4edfff"},{boxShadow:"inset 0 0 0 transparent"}],390),Ut("Blink \xB7 "+Math.round(Math.hypot(D.x-D.X,D.z-D.Z))+" m"))),D.k==="drop"||D.k==="napalm"){let ce=Ge(D.i,ve);Ut(D.k==="drop"?ce?"Squad inbound \xB7 Tap Orders or press U":"Enemy paratroopers inbound":ce?"Napalm inbound":"Enemy napalm inbound"),pt(520,980,.43,.16)}if(D.k==="squadFire"&&oe(D,t)<70&&pt(1200,160,.16,.21,!0),D.k==="trooper"&&!Ge(D.i,ve)&&(Pi=.18,j("marker").style.color="#ffb64e",D.down&&Ut("Enemy trooper down")),D.k==="toss"&&oe(D,t)<20&&(pt(710,230,.24,.14,!0),D.i===ve&&D.sticky&&Ut("C4 thrown \xB7 Tap Detonate to trigger")),D.k==="barrage"&&(D.i===ve&&Ut("Artillery inbound \xB7 6 missiles"),(D.i===ve||oe(D,t)<35)&&(pt(830,410,.47,.22),pt(126,47,.52,.25,!0))),(D.k==="storm"||D.k==="launch")&&(pt(340,80,.6,.3,!0),pt(410,970,.34,.16)),D.k==="roar"&&oe(t,D)<70&&(pt(133,35,.82,.33),pt(490,110,.8,.4,!0)),D.k==="whistle"&&(pt(1200,2300,.46,.18),pt(76,30,.76,.37),Ut(Ge(D.i,ve)?"Yeti summoned":k.yeti?.target===ve?"The Yeti is hunting you":"Enemy Yeti released")),D.k==="door"&&oe(D,t)<25&&(pt(340,60,.32,.25,!0),pt(90,36,.28,.13)),D.k==="signal"&&(D.i===ve||oe(t,D)<45)&&pt(290,1350,.34,.085),D.k==="signal"&&D.i!==ve&&Ge(D.i,ve)&&pt(810,620,.24,.12),D.k==="message"&&D.i===ve&&Ut(D.text),D.k==="hit"&&D.source===ve){Pi=.22,$r=.61;let ce=D.kind==="Headshot";j("damage").textContent=(ce?"Headshot \xB7 ":D.armoured?"Armour \xB7 ":"")+D.value,j("damage").style.color=j("marker").style.color=ce?"#ffbe50":D.armoured?"#89eeff":"#fff",pt(D.armoured?2270:1400,650,.13,.14),pt(275,63,.17,.19)}else D.k==="hit"&&D.i===ve&&(pt(460,55,.19,.37,!0),(Mn.some(ce=>ce.name===D.kind)||D.kind==="Headshot")&&(Zo=.66,j("bearing").style.transform="translate(-50%,-50%) rotate("+(D.from-t.yaw)+"rad)"));if(D.k==="down"&&D.source===ve&&(Pi=.42,j("marker").style.color="#ff6b41",pt(864,191,.32,.13)),D.k==="down"&&D.source===ve&&Ut(t.streak===4?"Napalm ready \xB7 4 streak":t.streak%3===0?"Blizzard strike ready":"Elimination  /  "+D.kind),["pulse","blast","burst"].includes(D.k)){let ce=.75/(1+oe(t,D)*.025);pt(170,29,.89,ce),pt(4700,130,.54,ce,!0),pt(69,31,1.41,ce*.59),D.vehicle&&Ut(os[D.vehicle]+" destroyed \xB7 See map for return time"),D.k==="pulse"&&D.i===ve&&Ut(hr[D.type]+" triggered")}}if(Qn&&(Qn.gain.value=o&&eo&&!Ln?.1:0,o&&(Jo.frequency.value=(t.air?47+Math.sin(e*.047)*9:t.tank?39:59)+Math.abs(o.speed)*2)),Pi=Math.max(0,Pi-i),j("marker").style.opacity=Math.min(1,Pi*16),j("marker").style.scale=Pi?String(1+Math.max(0,Pi-.16)*1.42):"1",$r=Math.max(0,$r-i),Zo=Math.max(0,Zo-i),j("damage").style.opacity=Math.min(1,$r*6),j("damage").style.transform="translateY("+Math.round($r*30-18)+"px)",j("bearing").style.opacity=Math.min(1,Zo*4),j("blood").style.opacity=t.hit*2.8+(t.hp<30?.25:0),j("scopeMask").hidden=!t.aim||s!==1||t.dead>0,j("us").textContent=Fs(k,ve),j("them").textContent=Fs(k,ve+1),wn){let D=oe(zn,t)<=zn.r,ce=Math.atan2(-t.x,t.z)-t.yaw,De=["\u2191","\u2197","\u2192","\u2198","\u2193","\u2199","\u2190","\u2196"][(Math.round(ce*4/Math.PI)%8+8)%8];j("objective").textContent="A  \xB7  "+(k.control===3?"Contested":k.control?k.control===1<<ve%2?"Holding":"Enemy holding":"Neutral")+(D?t.ride>=0?" \xB7 Exit vehicle":"":"  "+De+" "+Math.round(oe(zn,t))+" m"),j("objective").classList.toggle("hostile",!!(k.control&1<<(ve+1)%2))}if(j("count").textContent=k.win>=0?"":k.time<0?Math.ceil(-k.time):t.dead?"DEPLOY IN "+Math.ceil(t.dead):"",j("hp").textContent=Math.ceil(t.hp)+" HP",j("line").firstElementChild.style.width=100*t.hp/fs+"%",summitOps.hud(k,t,Ne,l),j("posture").hidden=t.mounted||!Ne.touch||t.ride>=0||!!t.dead||!!t.climb||k.time<0,(t.ride>=0||t.climb||t.mounted)&&(Ne.tilt=0,Ne.prone=!1),(t.climb||t.mounted)&&(Ne.low=!1),Ne.touch)for(let[D,ce]of[["leftPeek",Ne.lean<0],["rightPeek",Ne.lean>0],["prone",!!Ne.prone]])j(D).setAttribute("aria-pressed",String(ce));let x=Oi(k,t),v=k.squad.find(D=>!D.slot&&D.patient===ve);j("condition").textContent=[v&&t.hp<fs?v.healing?"Medic healing +14/s":"Medic "+Math.round(oe(v,t))+" m":"",x?"Floor "+(Math.round(t.y/4)+1)+" / "+x.levels:"",k.time<0?"Descending \xB7 "+Math.ceil(10*-k.time)+" m":"",t.blend>=1?"Snow camo active":t.blend?"Snow camo "+Math.floor(t.blend*100)+"%":"",t.roof>=0?k.roofs[t.roof].crane?"Crane platform":k.roofs[t.roof].tower?"Sniper tower":"Rooftop":"",t.camo?"Camo":"",t.freeze?"Frozen":"",t.armour?"Armour":"",t.rush?"Rush":"",t.prone?"Prone":t.low?"Crouched":"",t.shield?"Shield":"",t.scan?"Tracked":"",t.slow?"Slowed":"",t.ir?"IR \xB7 10s trail":""].filter(Boolean).join("  /  ");let m=k.vehicles.find(D=>D.respawn&&Math.hypot(D.ox-t.x,D.oz-t.z)<10);j("ride").textContent=o?os[o.type]+" \xB7 "+Math.ceil(o.hp)+"/"+o.max+" HP \xB7 "+Math.round(Math.abs(o.speed)*3.6)+" km/h \xB7 "+Math.round((o.yaw*180/Math.PI%360+360)%360)+"\xB0"+(t.air?" \xB7 "+Math.round(t.y-rt(t.x,t.z,k.map))+" m":""):m?os[m.type]+" returns in "+Math.ceil(m.respawn)+"s":"",j("optic").hidden=!t.tank||Ne.third&&!Ne.zoom,t.tank&&(j("sightMode").textContent="BOREAL 90   /   "+(t.aim?"3\xD7":"1\xD7")+"   /   "+String(Math.round((t.yaw*180/Math.PI%360+360)%360)).padStart(3,"0")+"\xB0",j("breech").textContent=t.reload?"RELOADING":t.cd?"CYCLING":"READY");let g=ma(k,t),w=!!t.ir&&!t.dead&&!l;j("world").classList.toggle("thermal",w),j("hud").classList.toggle("thermal",w);let S=D=>D?" "+Math.ceil(D)+"s":"";j("skill").hidden=!!t.mounted,j("skill").disabled=t.air&&!o.flares,j("skill").classList.toggle("pilot",t.air),j("hud").classList.toggle("braced",!!t.mounted),j("skill").classList.toggle("inbound",!!f&&!!o?.flares),j("skill").textContent=(Ne.touch?"":"B  ")+(t.air?o.flares?"Flares \xD7 1":h?"Flares active":"Flares spent":pa[t.gun]+(t.gun===1?"":S(t.cool))),j("mount").hidden=!t.cannon||t.ride>=0||t.dead||!!t.climb||k.time<0,j("mount").textContent=(Ne.touch?"":"Y  ")+(t.mounted?"Pack cannon":"Mount cannon"),j("infra").textContent=(Ne.touch?"":"I  ")+"IR"+S(t.ir||t.irCool),j("infra").classList.toggle("live",w),j("skill").classList.toggle("live",!!(t.rush||t.camo||t.armour||t.climb));let b=Math.ceil((t.blinkAt||0)-k.time);j("blink").hidden=t.mounted||t.ride>=0||!!t.climb||t.dead||k.time<0,j("blink").disabled=b>0,j("blink").textContent=(Ne.touch?"":"J  ")+"Blink"+(b>0?" "+b+"s":""),j("call").hidden=k.whistle.owner!==ve,j("call").textContent=Ne.touch?"Whistle":"H  Whistle";let M=k.whistle.owner===-1&&oe(t,k.whistle)<46,_=k.yeti;j("hunt").hidden=!_&&!M,j("hunt").style.setProperty("--life",_?_.hp/1.2+"%":"0%"),j("hunt").textContent=_?_.hp?(_.wake?k.caves[1].name:Ge(_.owner,ve)?"Your Yeti":_.swing?"Dodge now":"Yeti")+" \xB7 "+_.hp+" HP \xB7 "+Math.round(oe(t,_))+" m \xB7 "+Math.ceil(_.life)+"s":"Yeti defeated":M?"\u2605 Secret whistle \xB7 "+Math.round(oe(t,k.whistle))+" m":"",j("run").textContent=t.napalm?"NAPALM READY":t.streak===3?"NAPALM 3 / 4":t.strike?"STRIKE READY":"STREAK "+t.streak%3+" / 3";let d=Math.ceil(k.dropAt[ve]-k.time),y=k.squad.filter(D=>Ge(D.i,ve));j("reinforce").hidden=l||t.dead||!!t.climb||k.time<0||!Number.isFinite(d),j("reinforce").disabled=!y.length&&d>0,j("reinforce").textContent=(Ne.touch?"":"U  ")+(y.length?"Orders \xB7 "+y[0].order+" "+y.length:d>0?"Squad "+d+"s":"Reinforce"),j("napalm").hidden=l||!t.napalm||t.dead,j("napalm").textContent=(Ne.touch?"":"N  ")+"Napalm";let A=k.players.find(D=>!Ge(D.i,ve)&&D.air);j("launch").hidden=t.mounted||t.ride>=0||t.dead||!A&&!t.launcher,j("launch").textContent=(Ne.touch?"":"5  ")+(t.launcher?"Primary":"Launcher"),j("blizzard").hidden=l||!t.strike||t.dead,j("blizzard").textContent=(Ne.touch?"":"V  ")+"Blizzard";let E=Math.ceil(k.reloadAt[ve]-k.time),P=j("artillery");P.hidden=l||t.dead||k.time<0||!!t.climb||!Number.isFinite(E),P.disabled=E>0,P.textContent=(Ne.touch?"":"X  ")+"Artillery"+(E>0?" "+E+"s":"");let I=k.bombs.find(D=>D.i===ve&&D.sticky),U=k.vehicles[I?.mount],R=l||t.dead||!!t.climb||k.time<0||t.frags==null;j("frag").hidden=R||t.ride>=0,j("frag").disabled=!t.frags||k.time<t.throwAt||!!t.shield||!!t.freeze,j("frag").textContent=(Ne.touch?"":"6  ")+"Grenade \xD7 "+t.frags,j("plastic").hidden=R||t.ride>=0&&!I,j("plastic").disabled=I?k.time<I.at||!!U&&t.ride===I.mount:!t.charges||k.time<t.throwAt||!!t.shield||!!t.freeze,j("plastic").classList.toggle("armed",!!I),j("plastic").textContent=(Ne.touch?"":"7  ")+(I?U&&t.ride===I.mount?"Exit to trigger":k.time<I.at?"Arming\u2026":"Detonate"+(U?" \xB7 "+(U.type==="heli"?"Heli":U.type==="tank"?"Tank":"Sled"):""):"C4 \xD7 "+t.charges);let B=k.bombs.find(D=>!Ge(D.i,ve)&&(D.sticky?D.mount>=0&&D.mount===t.ride:Math.hypot(oe(D,t),D.y-t.y)<7)),z=ar(k,t),N=k.barrages.find(D=>D.i===ve),W="",F=!1,K=k.fires.find(D=>!Ge(D.i,ve)&&us(D,t)),$=k.storms.find(D=>!Ge(D.i,ve)&&oe(t,D)<Wn)||k.storms.find(D=>!Ge(D.i,ve));if(l)F=!0,W=($.target===ve&&!$.lost&&$.timer>-2?"Storm tracking · Blink or sprint · ":"Move to escape · ")+Math.max(0,4+$.timer).toFixed(1)+"s";else if(f||u||h)F=!h,f&&e>=Ko&&(Ko=e+290,pt(1480,780,.21,.3)),W=h?"Lock broken \xB7 "+Math.ceil(o.jam-k.time)+"s":(f?"Missile inbound":"Enemy locking on")+" \xB7 "+(o.flares?Ne.touch?"Tap Flares":"B for flares":"Break sight or land");else if(B)F=!0,W=B.sticky?"Enemy C4 attached \xB7 Exit now":"Grenade \xB7 Move! "+Math.max(0,B.at-k.time).toFixed(1)+"s";else if(K&&!On(k,t)&&!t.air)F=!0,W="Napalm \xB7 Move off the line \xB7 "+(K.start>k.time?(K.start-k.time).toFixed(1)+"s":Math.ceil(K.end-k.time)+"s left");else if(z){F=(!!c||!On(k,t))&&!t.shield&&!t.air;let D=z.shots[0].at-k.time;F&&e>=Ko&&(Ko=e+460,pt(1260,610,.3,.33),pt(840,410,.32,.17)),W="\u26A0 ARTILLERY \xB7 "+(F?"Move "+Math.ceil(or-oe(t,z))+" m":"In cover")+" \xB7 "+(D>0?D.toFixed(1)+"s":6-z.landed+" left")}else $?(F=oe($,t)<Wn&&!On(k,t),W="Blizzard \xB7 "+(F?"Move "+Math.ceil(Wn-oe($,t))+" m to escape":"Clear")+($.timer>0?" \xB7 "+$.timer.toFixed(1)+"s":"")):t.launcher?W=A?t.reload?"Reloading launcher":t.lock===1?"Locked \xB7 Fire":t.lock?"Hold fire \xB7 "+Math.floor(t.lock*100)+"%":"Aim at heli \xB7 Hold fire":"No airborne target":k.bear&&oe(k.bear,t)<19&&k.bear.leave>k.time&&t.ride<0?(F=k.bear.target===ve,W="Polar bear \xB7 "+Math.ceil(oe(k.bear,t))+" m \xB7 "+(F&&k.bear.swipe?"Dodge!":"Shoot to scare away")):N?W="Artillery \xB7 "+N.landed+" / 6 impacts":k.storms.length&&(W="Blizzard \xB7 "+(k.storms[0].timer>0?k.storms[0].timer.toFixed(1)+"s":"Impact"));j("warning").hidden=!W||t.dead,j("warning").textContent=W,j("warning").classList.toggle("danger",F);let me=(g.roof>=0||g.door>=0||!!g.pickup)&&k.time>=0&&!t.dead&&!l,Le=j("ascend");if(Le.hidden=!me||t.aim,me&&(Le.textContent=(g.roof>=0?t.roof>=0?"\u2193  ":"\u2191  ":"")+g.label+(Ne.touch?"":"  \xB7  E")),j("use").classList.toggle("ready",me),j("hint").textContent=me||t.dead?"":t.climb?g.label:t.reload?"RELOADING":g.label?(Ne.touch?"Use \xB7 ":"E \xB7 ")+g.label:k.time<1&&!t.aim&&!Ne.touch?"K view \xB7 L prone \xB7 E use \xB7 P manual":"",j("ammo").textContent=r.name+"  /  "+t.clips[s]+" \xB7 "+r.cap,j("order").hidden=t.tank||t.mounted||t.air,j("order").textContent=(Ne.touch?"":"Q  ")+hr[t.trap]+" \xD7 "+t.kit,j("deviceHint").textContent=t.air?o.flares?"COUNTERMEASURES \xB7 1":"COUNTERMEASURES \xB7 0":t.mounted?t.cd>.35?"BRACING\u2026":"MOUNTED \xB7 PACK TO MOVE":t.tank?"BOREAL 90 \xB7 MAIN GUN":["58 DMG + SLOW \xB7 3.6 M","12 DMG + REVEAL · 9 S","24 DMG + FREEZE · 3 S","FALSE RADAR PING","70 DMG · RIG CLOSED DOOR"][t.trap],ut&&ru(dn,ut,e),Ne.touch){for(let[D,ce]of[["scope",t.aim],["dash",Ne.dash],["duck",t.low]])j(D).setAttribute("aria-pressed",String(ce));j("use").textContent=o?"Exit":g.pickup?"Take":g.door>=0?"Door":me?t.roof>=0?"Down":"Climb":a?"Ride":"Use"}!l&&e-su>80&&(p_(t,n),su=e)}function kp(i){if(requestAnimationFrame(kp),!qn)return;let e=We((i-mc)/1e3,0,.1);if(mc=i,Qt&&Ln){Qn&&(Qn.gain.value=0);return}if(!Qt){if(!ut.connected)return;let n=i-ou;if(ve&&n>3e3&&!Ni&&k.win<0&&Di("Waiting for the host\u2026"),!ut.modern&&n>25e3){ut.reset();return}if(!ve&&Ni)return}let t=Yn.read();if(ve){if(i>tr&&!ut.busy&&(ut.send({type:"input",round:hi,c:t}),Yn.spend(),tr=i+33),Ni)return}else{jo+=e,_i[0]=t;for(let n=1;n<_i.length;n++)i-xc[n]>550&&(_i[n]={yaw:k.players[n].yaw,pitch:k.players[n].pitch});for(;jo>=1/60&&k.win<0;)if(Qt&&(_i[1]=ef(k)),Qu(k,1/60,_i),jo-=1/60,Yn.spend(),ut)for(let n=1;n<_i.length;n++)for(let s of Np)_i[n][s]=!1;ut&&!k.ending&&(k.win>=0||i>tr&&!ut.busy)&&(ut.send({type:"state",round:hi,...Up()})&&(au=k.id),tr=i+(Li.length>2?66:45))}m_(e,i),nr.draw(k,ve,Ne,e),k.win>=0&&(k.ending=(k.ending||0)+e)>1.48&&d_()}requestAnimationFrame(kp);})();
