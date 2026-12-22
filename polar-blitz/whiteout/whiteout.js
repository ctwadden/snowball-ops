(()=>{function Pu(n,e,t){let i=[];for(let s of[1,-1])for(let[r,o,a]of[[34,69,3],[-50,180,2]]){let d=function(y,m,g,S,M,w,_,b=!1){let p={hall:h,x:l+y,z:c+m,w:g/2,d:S/2,h:w,base:M,k:_};f.parts.push(p),(b?n:e).push(p)},x=function(y,m){t.push({hall:h,x:l,z:c+y,w:2,d:.25,base:m,h:m+3,j:y<0?-1:1,k:"door",open:!1}),d(0,y,4,.4,m+3,m+4,"lintel")},l=r*s,c=o*s,h=i.length,f={id:h,x:l,z:c,levels:a,parts:[]};i.push(f);let u=n.findIndex(y=>y.x===l&&y.z===c);if(u<0)throw Error("Missing lodge");n.splice(u,1);for(let y=0;y<a;y++){let m=4*y;if(y){let g=y===1?1:-1;d(-g*1.7,0,8.6,12,m-.25,m,"deck");for(let S of[-1,1])d(g*4.3,S*4.5,3.4,3,m-.25,m,"deck");x(0,m);for(let S of[-1,1])d(S*2.27,0,.54,.4,m,m+4,"wall")}for(let g of[-1,1]){y?(d(0,g*5.8,4,.4,m,m+1,"sill"),d(0,g*5.8,4,.4,m+2.5,m+4,"lintel")):x(g*5.8,m);for(let S of[-1,1]){d(S*4,g*5.8,4,.4,m,m+1,"sill",!y),d(S*4,g*5.8,4,.4,m+2.5,m+4,"lintel");for(let M of[2.22,5.66])d(S*M,g*5.8,M<3?.44:.68,.4,m+1,m+2.5,"post")}d(g*5.8,0,.4,11.2,m,m+4,"wall",!y)}if(y<a-1){let g=y?-1:1;d(g*2.6,0,.2,6,m,m+5,"divider",!y);for(let S=0;S<20;S++)d(g*4.15,g*(2.85-.3*S),2.9,.3,m,m+(S+1)*.2,"tread")}}d(0,0,12.35,12.35,a*4-.24,a*4,"roof")}return i}function jn(n,e){return n.halls?.find(t=>t.hp&&Math.abs(e.x-t.x)<6&&Math.abs(e.z-t.z)<6&&e.y<t.levels*4)}function gm(n,e,t,i){for(let s of n.halls){if(!s.hp)continue;let r=e-s.x,o=t-s.z;if(Math.abs(r)>=6||Math.abs(o)>=6)continue;let a=Math.round(i/4),l=a*4;if(Math.abs(r)>2.1&&Math.abs(o)<3.38){let c=r>0?0:1,h=r>0?1:-1;if(c<s.levels-1&&(a===c||a===c+1)){if(Math.abs(r)<3.13)return null;l=c*4+4*Math.min(1,Math.max(0,.5-o*h/6))}}return Math.abs(l-i)>.55?null:l}}function lr(n,e,t,i,s,r,o){let a=gm(n,t,i,e.y);a===null||r(n,t,i,s,!1,a??0)||(e.x=t,e.z=i,e.y=a??o(t,i,n.map))}function Iu(n,e,t,i,s){let r=[],o=[],a=[[31,177],[-20,70],[-58,63],[[19,26],[9,30],[12,29]][n]];for(let[l,[c,h]]of a.entries())for(let f of[1,-1]){let M=function(w,_,b,p,v,T,E="wall"){let A={x:d+w,z:x+_,w:b/2,d:p/2,h:T,base:v,k:E,hut:g};(E==="roof"?t:e).push(A),S.parts.push(A)},u=e.findIndex(w=>w.x===f*c&&w.z===f*h&&["radar","lab","shed","lodge"].includes(w.k));if(u<0)throw Error("Missing armory site");let{x:d,z:x,w:y,d:m}=e.splice(u,1)[0],g=r.length,S={id:g,x:d,z:x,w:y,d:m,j:f,hp:200,parts:[]};r.push(S);for(let w of[-1,1]){let _=w*(m-.22),b=w*(y-.22);i.push({x:d,z:x+_,w:2,d:.25,h:3,base:0,k:"door",hut:g,open:!1,j:w}),M(0,_,4,.44,3,4.15,"lintel");for(let p of[-1,1]){let v=y-2,T=p*(2+v/2);M(T,_,v,.44,0,1.07,"sill"),M(T,_,v,.44,2.44,4.15,"lintel");for(let E of[-1,1])M(T+E*(v/2-.31),_,.62,.44,1.07,2.44,"lintel");M(b,p*(m+2)/2,.44,m-2,0,4.15)}M(b,0,.44,4,0,1.07,"sill"),M(b,0,.44,4,2.44,4.15,"lintel")}M(0,0,2*y+.4,2*m+.4,4.15,4.56,"roof"),M(-f*2.25,-f*1.3,.38,3.35,0,2.62,"partition"),s.push({x:d-3*f,z:x-2*f,y:0,cool:0,hut:g}),o.push({x:d+3*f,z:x-f,y:0,k:l%2?9:8,at:0})}for(let l of[1,-1])o.push({x:-4*l,z:182*l,y:0,k:7,at:0}),o.push({x:-29*l,z:45*l,y:0,k:7,at:0});return{huts:r,loot:o}}function Lu(n,e){if(!(e.ride>=0||e.climb||e.dead||e.roof>=0))return n.loot.find(t=>t.at<=n.time&&(t.k!==10||!e.superScope&&n.halls[t.hall].hp)&&(t.k!==7||!e.cannon)&&Math.abs(e.y-t.y)<1.2&&j(e,t)<2.4&&yt(n,e,t,e.y+1.25,t.y+1.25))}function Rc(n,e){return n.huts.find(t=>t.hp&&Math.abs(e.x-t.x)<t.w&&Math.abs(e.z-t.z)<t.d&&e.y<4)}function Du(n,e,t,i,s){if(t.at=n.time+(t.k===7?45:30),e.knife=!1,t.k===10){t.at=n.time+60,e.superScope=!0,e.gun=1,e.special=e.launcher=!1,e.lock=e.reload=0,e.cd=.25,e.longZoom=!0,i(n,"message",e.i,{text:"Polar 16\xD7 fitted \xB7 Aim then tap Thermal or Zoom"});return}t.k===7?e.cannon=!0:(e.rare=t.k,e.special=!0),e.launcher=!1,e.lock=0,e.reload=0,e.cd=.26,e.clips[t.k]=s[t.k].cap,i(n,"message",e.i,{text:t.k===7?"Cannon packed \xB7 Mount on snow or a roof":s[t.k].name+" \xB7 Added to weapon cycle"})}function Nu(n,e,t){if(!e.cannon||e.ride>=0||e.dead||e.climb)return;let i=s=>t(n,"message",e.i,{text:s});if(!e.mounted&&e.freeze)return i("Frozen \xB7 Wait to mount");e.knife=!1,e.mounted=!e.mounted,e.cd=e.mounted?.83:.37,e.reload=0,e.aim=!1,e.launcher=!1,e.lock=0,e.lean=0,e.camo=e.blend=e.shield=0,e.prone=e.low=!1,i(e.mounted?"Cannon braced \xB7 Pack to move":"Cannon packed")}function cr(n,e,t,i,s,r){for(let o of[...n.huts,...n.halls]){if(!o.hp)continue;let a=Math.max(0,Math.abs(e.x-o.x)-o.w),l=Math.max(0,Math.abs(e.z-o.z)-o.d),c=Math.max(0,e.y-(o.levels?4*o.levels+.12:4.65),-e.y);if(Math.hypot(a,l,c)>i)continue;let h=Math.max(0,o.hp-t),f=o.levels?"Watch house":"Armory";if(h||n.collapse?.(o,s),n.structure(o.id,h,!!o.levels),h)r(n,"message",s,{text:f+" hit \xB7 "+h+" / "+o.maxHP});else{r(n,"collapse",s,{x:o.x,y:1.6,z:o.z,hut:o.id,house:!!o.levels});for(let u of n.players)!u.off&&!u.dead&&j(u,o)<10&&r(n,"message",u.i,{text:"Roof gone \xB7 Find new cover"})}}}function Uu(n){return{houses:n.halls.map(e=>e.hp),sites:n.huts.map(e=>e.hp),stock:n.loot.map(e=>e.at)}}function zu(n,e){e.houses?.forEach((t,i)=>n.structure(i,t,!0)),e.sites?.forEach((t,i)=>n.structure(i,t)),e.stock?.forEach((t,i)=>n.loot[i].at=t)}var fa=88,Xn=200,Pc=186,Fu=[-40,-46,-38],xm=[24,22,26];function ym(n){let e=[];for(let t of[1,-1])e.push({x:t*Fu[n],z:128*t,d:xm[n],w:14,j:t,name:["Blue Hollow","Freight Cut","Wolf Hollow"][n]}),e.push({x:73*t,z:[52,55,50][n]*t,d:[17,20,19][n],w:12,j:t,name:["Signal Gap","Salt Grotto","Fox Den"][n]});return e}function kn(n,e,t=0){let i=Math.abs(e);if(i<=96||i>=160)return 0;let s=n*Math.sign(e),r=(i-96)*Math.PI/64,o=Math.sin(r),a=t===2?18*Math.sin(r*2):t===1?-10:3,l=(h,f)=>Math.max(0,1-Math.abs(s-a-h)/f);return Math.max(0,Math.min(1,(Math.abs(s-Fu[t])-10)/15))*o*o*((t===2?23:t===1?19:21)*l(45,36)+(t===1?13:11)*l(-64,27)-4*l(0,22)+1.7*Math.sin(.21*s+2*r)*Math.cos(3*r))}var si=["Kestrel Relay","Drift Terminal","Ghost Pass"],Ic=["Daybreak \u2022 Satellite array and a central transmitter hall","Blue hour \u2022 Freight cranes, stacked containers and loading bays","Overcast \u2022 Timber cabins, rock cuts and a forest road"];function tt(n,e,t=0){let i=e*Math.sign(n);return Math.abs(Math.abs(n)-48)<=5.1&&i>=37&&i<=65?Math.min(5,(65-i)*5/18):kn(n,e,t)}var _m={sled:100,heli:320,tank:480},Ou={sled:30,heli:45,tank:60},hs={sled:"Snowmobile",heli:"Helicopter",tank:"Tank"};function da(n){let e=[],t=[],i=[],s=[],r=[],o=[],a=[],l=[],c=(M,w,_,b,p,v,T=0)=>e.push({x:M,z:w,w:_/2,d:b/2,h:p,k:v,base:T}),h=(M,w,_,b,p,v)=>{for(let T of[1,-1])c(M*T,w*T,_,b,p,v)},f=(M,w,_=6,b=2.6,p=2.7)=>h(M,w,_,b,p,"freight"),u=(M,w,_=6,b=1,p=1.06)=>h(M,w,_,b,p,"barrier"),d=(M,w,_=11,b=9,p=5.8,v=["lab","shed","lodge"][n])=>h(M,w,_,b,p,v),x=M=>M.forEach(([w,_])=>h(w,_,2,2,10,"pine"));for(let M of[1,-1]){let w=(_,b,...p)=>c(M*_,M*b,...p);for(let[_,b,p]of[["sled",-7,177],["heli",12,176]])i.push({x:M*b,z:M*p,y:0,yaw:M===1?0:Math.PI,type:_,driver:-1,hp:100,respawn:0,speed:0,ox:M*b,oz:M*p}),o.push({x:M*b,z:M*p,type:_});for(let[_,b]of[[-42,175],[43,145],[-49,119],[14,86],[-36,61],[31,25],[72,4],[-20,17]])r.push({x:M*_,z:M*b,cool:0});for(let[_,b]of[[-27,43],[28,89],[-24,172]]){let p=(T,E,...A)=>w(_+T,b+E,...A),v=l.length;s.push({x:_*M,z:b*M,type:"bunker"}),l.push({x:_*M,z:b*M,j:M,h:4.49,lx:(_-8.2)*M,lz:b*M});for(let T of[-4.5,4.5])p(T,-5,5,.7,4,"wall");p(0,-5,4,.7,1.08,"barrier"),p(0,-5,4,.7,4,"lintel",2.3),p(-6.65,0,.7,10,4,"wall"),p(6.65,-3,.7,4,4,"wall"),p(6.65,4,.7,2,4,"wall"),p(-4,5,6,.7,4,"wall"),p(5,5,4,.7,4,"wall"),p(-4,1,2,2,2,"case");for(let[T,E,A,L]of[[1,5,2,.34],[6.65,1,.34,2]])p(T,E,A*2,L*2,4,"lintel",3),a.push({x:(_+T)*M,z:(b+E)*M,w:A,d:L,h:3,base:0,k:"door",roof:v,open:!1});t.push({x:_*M,z:b*M,w:7.25,d:5.3,h:4.4,base:4,k:"roof"});for(let T of[-3.35,3.35])t.push({x:(_+T)*M,z:(b-4.85)*M,w:3.32,d:.25,base:4.4,h:5.42,k:"parapet",roof:v});t.push({x:(_+3.9)*M,z:(b+2)*M,w:1.3,d:1.1,base:4.4,h:6.28,k:"case",roof:v})}s.push({x:48*M,z:39*M,type:"deck"}),w(48,37,10.4,.55,5.96,"rail"),w(44.5,40,2,3,7.1,"case",5),w(51.3,45,2,2,7.1,"case",5);for(let _ of[43,53]){w(_,42,.56,10,5.97,"rail");for(let b=0;b<9;b++)w(_,48+b*2,.56,2,5-(b+.5)*5/9+1.1,"rail")}}d(31,177,14,12,7),d(-50,180,11,12,7),d(64,168,10,12,7,n===0?"radar":n===1?"shed":"lodge"),f(1,163,11,3);for(let M of[1,-1])c(0,163*M,24,2.9,5.4,"lintel",2.62);u(-10,166),f(18,159,3,8),f(-55,163,7),f(-12,89,10),u(-45,90,8),u(60,87,10),x([[-38,188],[47,182],[73,188],[-76,168],[-36,154],[55,155],[-65,94],[80,92],[9,103],[-29,115],[25,136],[-72,144],[70,111],[-78,128],[57,137],[-56,132]]);for(let[M,w,_,b,p]of[[-36,107,6,6,5],[31,111,7,8,6],[71,132,7,11,5],[-61,149,7,8,5],[-15,138,5,9,4],[14,122,4,7,4],[48,151,5,5,3],[-45,124,3,3,2.4]])h(M,w,_,b,p,"rock");if(n===2&&x([[-14,116],[34,126],[65,131],[30,145],[42,135],[-62,117],[-27,129],[-16,153],[78,117],[-42,145],[8,142],[26,103],[69,146],[-77,105],[-30,145]]),n===1&&(f(-5,109,9),f(18,144,8),f(6,128,3,9),f(-30,93),h(-64,165,3,4,12,"crane")),n===0&&(d(-59,85,11,10,7,"radar"),f(-12,144,9),u(6,116,7)),d(-20,70,11,10,6),d(34,69,12,10,6),f(1,55,11,3),u(-10,56,6),f(20,50,3,10),f(-43,52,6),d(65,47,11,14,7),d(-58,63,13,9),u(63,31,9),f(-71,48,9),u(32,43,6),f(-12,34,3,7),x([[-37,73],[40,80],[63,71],[-76,69],[78,39],[-56,43],[36,52],[-41,34],[75,15],[-65,28]]),n===0)d(19,26,14,12,8,"radar"),d(-10,18,9,12,5),d(-66,16,12,12,7,"radar"),d(57,7,9,18,5),f(3,34,3,12),f(37,11,5,10),u(-21,7),u(7,16,3,7),f(-34,23,5,3),f(68,22,8),f(78,0,3,12),h(10,0,2,10,6,"wall"),h(4,6,4,2,2,"case"),t.push({x:0,z:0,w:11.3,d:5.6,h:6.4,base:6,k:"roof"}),x([[31,34],[-38,5],[-15,25],[61,20],[-75,10]]);else if(n===1){d(9,30,13,9,7),d(-65,10,12,15,8);for(let M of[[-15,22,11,3,5.4],[-7,14,3,12],[1,21,3,10],[10,14,11,3],[20,5,3,13,5.4],[10,3,3,12],[-32,16,3,13],[36,27,3,11,5.4],[61,21,11,3],[57,10,3,11],[75,27,3,13],[74,8,11,3],[34,4,4,9]])f(...M);for(let M of[[-14,6],[5,8],[-37,28],[28,15],[-53,23]])u(...M);h(40,0,3,4,12,"crane")}else{for(let M of[[12,29],[27,11],[-17,11],[64,11],[-63,33],[-38,17]])d(...M);for(let M of[[-23,24,5,10,4],[5,6,6,7,4.6],[35,32,6,9,6],[59,25,8,7,4],[79,19,7,14,5],[10,17,4,4,3],[-35,7,7,6,4],[-12,24,6,5,4]])h(...M,"rock");x([[0,27],[3,23],[-6,29],[16,5],[33,22],[39,12],[-29,6],[23,35],[68,26],[57,5],[79,7],[-41,24],[-41,15],[-16,3],[-7,16],[28,26],[-56,15],[-71,15],[-70,10]])}for(let M of[1,-1]){let w=-14*M,_=180*M;i.push({x:w,z:_,y:0,yaw:M===1?0:Math.PI,type:"tank",driver:-1,respawn:0,speed:0,ox:w,oz:_}),o.push({x:w,z:_,type:"tank"})}for(let M of i)M.max=_m[M.type],M.hp=M.max,M.type==="heli"&&(M.flares=1,M.jam=0);for(let M of[1,-1]){let w=(n===2?13:12)*M,_=(n===2?69:70)*M,b=14.5,p=l.length;l.push({x:w,z:_,h:b,j:M,tower:!0,lx:w-8.2*M,lz:_,rx:w+8.2*M}),s.push({x:w,z:_,type:"tower"}),t.push({x:w,z:_,w:7.25,d:5.3,h:b-.09,base:b-.6,k:"roof"});for(let v of[-1,1]){t.push({x:w,z:_+v*4.95,w:7.14,d:.24,h:b+1,base:b-.15,k:"parapet",roof:p});for(let T of[-1,1])c(w+v*6,_+T*4,.74,.74,b-.6,"pylon"),t.push({x:w+v*6.92,z:_+T*3.1,w:.22,d:1.78,h:b+1,base:b-.1,k:"parapet",roof:p})}t.push({x:w+3*M,z:_+1.9*M,w:1.36,d:1,h:b+2.13,base:b-.1,k:"case",roof:p})}for(let{x:M,z:w}of e.filter(_=>_.k==="crane")){let b=l.length;l.push({x:M,z:w,h:14.15,j:1,crane:!0,lx:M,lz:w+4.4,rx:M,rz:w-4.4}),t.push({x:M,z:w,w:3.65,d:3.65,base:14.15-.52,h:14.15-.09,k:"roof"});for(let p of[-1,1]){t.push({x:M+p*3.52,z:w,w:.13,d:3.6,base:14.15-.1,h:14.15+.92,k:"parapet",roof:b});for(let v of[-1,1])t.push({x:M+v*2.35,z:w+p*3.52,w:1.25,d:.13,base:14.15-.1,h:14.15+.92,k:"parapet",roof:b})}}let y=ym(n);for(let M of y)e=e.filter(w=>Math.abs(w.x-M.x)>M.w+w.w+1||Math.abs(w.z-M.z)>M.d+w.d+5),r=r.filter(w=>Math.abs(w.x-M.x)>M.w+1||Math.abs(w.z-M.z)>M.d+2),r.push({x:M.x+7*M.j,z:M.z,cool:0});let m=Pu(e,t,a),{huts:g,loot:S}=Iu(n,e,t,a,r);for(let M of g)M.maxHP=M.hp;for(let M of m)Object.assign(M,{w:6,d:6,hp:320,maxHP:320}),M.levels===3&&S.push({x:M.x+4,z:M.z+4,y:8,hall:M.id,k:10,at:0});for(let M of[...m,...g]){let w=!!M.levels,_=w?6:M.w,b=w?6:M.d,p={x:M.x,z:M.z,w:_,d:b,h:w?M.levels*4+.06:4.64,lx:M.x-_-1.25,lz:M.z,building:!0};w?(p.hall=M.id,p.hatch={x:M.x+.92,z:M.z+(M.levels===3?4.35:-4.35)}):p.hut=M.id,l.push(p)}for(let M of e){let w=kn(M.x,M.z,n);w&&(M.h+=w,M.base=w-3,M.slope=!0)}for(let M of r)M.y=tt(M.x,M.z,n);for(let M of y){let w=(_,b,p,v)=>c(M.x+_*(M.w+b)/2,M.z+p,M.w-b,2*v,7,"cliff",-3);w(-M.j,5.8,0,M.d),w(M.j,9.5,0,5);for(let _ of[-1,1])w(M.j,5.8,_*(M.d+5)/2,(M.d-5)/2),c(M.x+_*4.25,M.z+_*M.d*.48,3.1,4,2.75,"spire");for(let _=0;_<8;_++){let b=(_+.5)/4-1;t.push({x:M.x,z:M.z+b*M.d,w:M.w,d:M.d/8,h:9+15*(1-Math.abs(b)),k:"vault",base:6})}}return{map:n,halls:m,caves:y,walls:e,ceilings:t,vehicles:i,posts:s,med:r,pads:o,doors:a,roofs:l,huts:g,loot:S,solid:e.concat(t,a),structure(M,w,_=!1){let b=(_?m:g)[M],p=_?"hall":"hut";if(!b||b.hp===w)return;let v=!!b.hp!=!!w;if(b.hp=w,!v)return;let T=E=>(E.hut==null||g[E.hut].hp)&&(E.hall==null||m[E.hall].hp);this.walls=e.filter(T),this.ceilings=t.filter(T);for(let E of a)E[p]===M&&(E.broken=!w,E.open=!w);if(this.solid=this.walls.concat(this.ceilings,a),!w)for(let E of[...this.players||[],...this.squad||[],this.yeti])E&&([E.roof,E.climb?.n].some(A=>l[A]?.[p]===M)||_&&!E.air&&Math.abs(E.x-b.x)<6.3&&Math.abs(E.z-b.z)<6.3&&E.y<=4*b.levels+1)&&(E.roof=-1,E.climb=null,E.leap=null,E.mounted=!1,E.y=tt(E.x,E.z,n));this.traps&&(this.traps=this.traps.filter(E=>!a[E.door]?.broken)),ua.delete(this)}}}function zt(n,e,t,i=.45,s=!1,r=0){return r>0&&n.halls?.some(o=>o.hp&&Math.abs(e-o.x)<6+i&&Math.abs(t-o.z)<6+i&&(Math.abs(e-o.x)>5.6-i||Math.abs(t-o.z)>5.6-i||Math.abs(t-o.z)<.2+i&&Math.abs(e-o.x)>2-i&&Math.abs(e-o.x)<2.54+i))||Math.abs(e)>fa-i||Math.abs(t)>Xn-i||!s&&n.doors.some(o=>!o.open&&Math.abs(o.base-r)<2.1&&Math.abs(o.x-e)<o.w+i&&Math.abs(o.z-t)<o.d+i)||n.walls.some(o=>o.k!=="lintel"&&(o.k!=="divider"||o.h>r)&&Math.abs(o.x-e)<o.w+i&&Math.abs(o.z-t)<o.d+i)}var j=(n,e)=>Math.hypot(n.x-e.x,n.z-e.z),kt=(n,e)=>Math.atan2(e.x-n.x,n.z-e.z),ze=(n,e,t)=>Math.min(t,Math.max(e,n)),en=n=>Math.atan2(Math.sin(n),Math.cos(n));function mi(n,e,t,i,s,r,o,a=260,l=0,c=null){let h=null,f=a;for(let u of n.solid){if(u.open)continue;let d=u.x-e,x=u.z-i,y=u.w+l,m=u.d+l;if(Math.abs(d)>Math.abs(s)*f+y||Math.abs(x)>Math.abs(o)*f+m)continue;let g=0,S=f;if(s){let M=(d-y)/s,w=(d+y)/s;g=Math.max(g,Math.min(M,w)),S=Math.min(S,Math.max(M,w))}if(!(g>S)){if(o){let M=(x-m)/o,w=(x+m)/o;g=Math.max(g,Math.min(M,w)),S=Math.min(S,Math.max(M,w))}if(!(g>S)){if(r){let M=(u.base-t)/r,w=(u.h-t)/r;g=Math.max(g,Math.min(M,w)),S=Math.min(S,Math.max(M,w))}else if(t<u.base||t>u.h)continue;g<=S&&(f=g,h=u)}}}if(t+Math.min(0,f*r)<25){for(let u=0;u<f;u+=.75)if(t+u*r<kn(e+u*s,i+u*o,n.map)-.001){let d=Math.max(0,u-1),x=u;for(let y=0;y<6;y++){let m=(d+x)*.5;t+r*m<kn(e+m*s,i+m*o,n.map)?x=m:d=m}f=x,h=null;break}}if(r<0||t<5)for(let u of[-1,1]){let d=(5-t)/r;d>0&&d<f&&Math.abs(e+s*d-48*u)<5.1&&u*(i+o*d)>=37&&u*(i+o*d)<=47&&(f=d,h=null),d=(5*(65-u*i)-18*t)/(18*r+5*u*o),d>0&&d<f&&Math.abs(e+s*d-48*u)<5.1&&u*(i+o*d)>=47&&u*(i+o*d)<=65&&(f=d,h=null)}if(c&&f<a){let u=e+s*f,d=t+r*f,x=i+o*f;if(h){let y=h,m=Math.abs(Math.abs(u-y.x)-y.w),g=Math.abs(Math.abs(x-y.z)-y.d),M=Math.min(Math.abs(d-y.h),Math.abs(d-y.base))<Math.min(m,g)?"y":m<g?"x":"z";c.face=M==="x"?Math.sign(u-y.x):M==="y"?d>=(y.base+y.h)/2?2:-2:3*Math.sign(x-y.z),c.kind=c.face===2?"snow":y.k}else c.kind="snow",c.face=2}return f}function yt(n,e,t,i,s,r=0){let o=j(e,t)||.001;return mi(n,e.x,i,e.z,(t.x-e.x)/o,(s-i)/o,(t.z-e.z)/o,o,r)>=o-.01}var ua=new WeakMap;function us(n,e,t){let i=y=>{let m=y.x-e.x,g=y.z-e.z;for(let S of n.walls){if(S.k==="lintel")continue;let M=S.w+.45,w=S.d+.45,_=S.x-e.x,b=S.z-e.z;if(!(Math.abs(_)>M+Math.abs(m)||Math.abs(b)>w+Math.abs(g))&&Math.abs(_-m*.5)<=M+Math.abs(m*.5)&&Math.abs(b-g*.5)<=w+Math.abs(g*.5)&&Math.abs(_*g-b*m)<M*Math.abs(g)+w*Math.abs(m))return!1}return!0};if(i(t))return kt(e,t);let s=177,r=s*(Xn*2+1),o=y=>y%s-88,a=y=>Math.floor(y/s)-Xn;if(!ua.has(n)){let y=new Uint8Array(r);y.fill(1);for(let m=0;m<r;m++)(Math.abs(o(m))===88||Math.abs(a(m))===Xn)&&(y[m]=0);for(let m of n.walls)if(m.k!=="lintel")for(let g=Math.ceil(m.z-m.d-.49);g<=m.z+m.d+.49;g++)for(let S=Math.ceil(m.x-m.w-.49);S<=m.x+m.w+.49;S++)y[(g+Xn)*s+S+88]=0;ua.set(n,{free:y,prev:new Int32Array(r),q:new Int32Array(r)})}let{free:l,prev:c,q:h}=ua.get(n),f=Math.round(e.x)+88+(Math.round(e.z)+Xn)*s,u=1,d=f,x=1/0;h[0]=f,c.fill(-1),c[f]=f;for(let y=0;y<u;y++){let m=h[y],g=(o(m)-t.x)**2+(a(m)-t.z)**2;if(g<x&&(x=g,d=m,x<1))break;for(let S=0;S<4;S++){let M=m+(S===0?1:S===1?-1:S===2?s:-s);l[M]&&c[M]===-1&&(c[M]=m,h[u++]=M)}}for(;d!==f;){let y={x:o(d),z:a(d)};if(c[d]===f||j(e,y)<24&&i(y))return kt(e,y);d=c[d]}return kt(e,t)}var Le=(n,e)=>(n&1)===(e&1),hr=n=>n%2?-1:1,ur=n=>(n%2?"Ember":"Frost")+" "+(1+(n>>1)),Bs=(n,e)=>n.hold?Math.floor(n.clock[e%2]+1e-7):n.players.reduce((t,i)=>t+(Le(e,i.i)?i.score:0),0),Bn={x:0,z:0,r:13};function ku(n,e){if(!n.hold||n.win>=0)return;let t=0;for(let i of n.players)!i.off&&!i.dead&&!i.shield&&!i.climb&&i.ride<0&&i.y<3&&j(i,Bn)<=Bn.r&&(t|=1<<i.i%2);if(n.control=t,t===1||t===2){let i=t-1,s=n.long?90:60;n.clock[i]=Math.min(s,n.clock[i]+e),n.clock[i]>=s-1e-7&&(n.clock[i]=s,n.win=i)}}function In(n,e,t=!1,i=!1){let s,r=1/0;for(let o of n.players)if(!Le(e.i,o.i)){let a=j(e,o)+(o.off?5e3:o.dead?3e3:o.shield?2e3:0)+(i&&!o.air?1300:0);t&&(a+=310*Math.abs(en(kt(e,o)-e.yaw))),a<r&&(r=a,s=o)}return s}var Lc=(n,e)=>n.vehicles.find(t=>t.type==="heli"&&Math.sign(t.oz)===hr(e));function Bu(n,e,t,i){let s=Lc(n,e.i);if(!s||s.driver>=0||s.respawn||s.patrol||s.nextPatrol>n.time){i(n,"message",e.i,{text:"Helicopter unavailable"});return}s.patrol={i:e.i,x:t.x,z:t.z,since:n.time,until:0,next:0,burst:0},s.nextPatrol=n.time+90,i(n,"sortie",e.i,{x:t.x,z:t.z})}function Gu(n,e,{damage:t,eye:i,log:s,concealed:r,sheltered:o}){for(let a of n.vehicles){let l=a.patrol;if(!l)continue;if(a.respawn||a.driver>=0){delete a.patrol;continue}let c=l.until&&n.time>=l.until,h=n.time*.45+Math.PI*(l.i%2),f=c?{x:a.ox,z:a.oz}:l.until?{x:ze(l.x+20*Math.sin(h),-84,84),z:ze(l.z+20*Math.cos(h),-196,196)}:l,u=j(a,f);if(c&&u<.6){a.y=Math.max(0,a.y-11*e),a.y||(Object.assign(a,{x:a.ox,z:a.oz,speed:0,yaw:a.oz>0?0:Math.PI}),delete a.patrol,s(n,"message",l.i,{text:"Pilot landed \xB7 Helicopter available"}));continue}if(a.y=Math.min(32,a.y+e*12),a.y<31)continue;!l.until&&u<8&&(l.until=n.time+30,l.next=n.time+.95),a.speed=Math.min(u/e,c||!l.until?39:14);let d=a.speed*e/Math.max(.001,u);a.x+=(f.x-a.x)*d,a.z+=(f.z-a.z)*d;let x=!c&&l.until&&n.players.filter(m=>!m.off&&!m.dead&&!m.shield&&!Le(l.i,m.i)&&j(l,m)<55&&!r(a,m)&&!o(n,m)&&yt(n,a,m,a.y+1.3,i(m)-.12)).sort((m,g)=>j(l,m)-j(l,g))[0];if(a.yaw+=ze(en(kt(a,x||f)-a.yaw),-e*3,e*3),!x||n.time<l.next)continue;let y=Math.random()<.36;l.burst=(l.burst+1)%3,l.next=n.time+(l.burst?.16:2.1),s(n,"squadFire",l.i,{x:a.x,y:a.y+1.3,z:a.z,X:x.x+(y?0:2),Y:i(x)-.15,Z:x.z+(y?0:1.5)}),y&&t(n,x.i,10,l.i,"Air support",a)}}function Vu(n,e,t){let i=t,s=r=>Math.abs(en(kt(e,r)-e.yaw))+Math.abs(Math.atan2(r.y+1.4-e.y-1.5,j(e,r))-e.pitch);for(let[r,o]of n.vehicles.entries())o.patrol&&!Le(e.i,o.patrol.i)&&!o.respawn&&(!i.air||s(o)<s(i))&&(i={...o,i:100+r,air:!0,ride:r,flight:o.patrol.since});return i}function Dc(n,e){return!e.knife||e.scan||e.dead||e.ride>=0||!e.silent||n.ir||n.thermal&&n.aim?!1:Math.abs(en(kt(n,e)-(n.yaw||0)))>1.48}function Hu(n,e,t,i,s,r){e.shield=e.camo=e.blend=0,e.seq=t.seq||0,e.cd=.68,e.swing=.39;let o=c=>!Le(e.i,c.i)&&!c.dead&&!c.off&&c.hp>0&&!c.shield&&!(c.ride>=0)&&!c.air&&Math.abs(c.y-e.y)<1.25&&j(e,c)<2.45&&Math.abs(en(kt(e,c)-e.yaw))<.84&&yt(n,e,c,e.y+(e.prone?.4:e.low?.7:1.24),c.y+(c.prone?.4:c.low?.7:1.16)),a=[...n.players,...n.squad].filter(o).sort((c,h)=>j(e,c)-j(e,h))[0],l=a&&Math.abs(en(kt(a,e)-a.yaw))>2.19;s(n,"slash",e.i,{rear:!!l,hit:!!a}),a&&(a.slot!=null?r(n,a,l?a.hp:44,s):i(n,a.i,44,e.i,l?"Silent takedown":"Knife",e,!1,l))}function Wu(n,e,t,i,s,r){let o=a=>Math.abs(a.x-e.x)<e.w+.2&&Math.abs(a.z-e.z)<e.d+.2&&a.y<=(e.levels?4*e.levels:4.6)+.6&&!a.air;for(let a of n.players)!a.dead&&!a.off&&o(a)&&!Le(a.i,t)&&a.ride<0&&i(n,a.i,150,t,"Building collapse",e,!1,!0);for(let a of n.squad)!Le(a.i,t)&&o(a)&&r(n,a,a.hp,s);e.repair=n.time+3.1}function Xu(n){for(let e of[...n.huts,...n.halls])!e.repair||n.time<e.repair||[...n.players,...n.squad,...n.vehicles,n.yeti].some(t=>t&&!t.dead&&!t.off&&!t.respawn&&t.y<=(e.levels?4*e.levels:4.6)+1&&Math.abs(t.x-e.x)<e.w+(t.type?3:1)&&Math.abs(t.z-e.z)<e.d+(t.type?3:1))||(n.structure(e.id,e.maxHP,!!e.levels),e.repair=0)}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Mf=0,uh=1,bf=2;var Js=1,Sf=2,Hr=3,Es=0,An=1,sn=2,js=0,Wr=1,ns=2,fh=3,dh=4,wf=5;var Ks=100,Tf=101,Af=102,Ef=103,Cf=104,Rf=200,Pf=201,If=202,Lf=203,ph=204,mh=205,Df=206,Nf=207,Uf=208,zf=209,Ff=210,Of=211,kf=212,Bf=213,Gf=214,Ba=0,Ga=1,Va=2,Cr=3,Ha=4,Wa=5,Xa=6,Ya=7,zo=0,Vf=1,Hf=2,Ni=0,gh=1,xh=2,yh=3,_h=4,vh=5,Mh=6,bh=7;var Sh=300,$s=301,Xr=302,ml=303,gl=304,ys=1e3,Ei=1001,_s=1002,bn=1003,Wf=1004;var Fo=1005;var Tn=1006,xl=1007;var is=1008;var Yn=1009,wh=1010,Th=1011,Yr=1012,yl=1013,vi=1014,li=1015,Mi=1016,_l=1017,vl=1018,Qs=1020,Ah=35902,Eh=35899,Ch=1021,Rh=1022,bi=1023,$i=1026,ss=1027,qr=1028,Ml=1029,Cs=1030,bl=1031;var Sl=1033,Oo=33776,ko=33777,Bo=33778,Go=33779,wl=35840,Tl=35841,Al=35842,El=35843,Cl=36196,Rl=37492,Pl=37496,Il=37488,Ll=37489,Vo=37490,Dl=37491,Nl=37808,Ul=37809,zl=37810,Fl=37811,Ol=37812,kl=37813,Bl=37814,Gl=37815,Vl=37816,Hl=37817,Wl=37818,Xl=37819,Yl=37820,ql=37821,Zl=36492,Jl=36494,jl=36495,Kl=36283,$l=36284,Ho=36285,Ql=36286;var go=2300,qa=2301,Fa=2302,nh=2303,ih=2400,sh=2401,rh=2402;var Xf=3200;var Wo=0,Yf=1,rs="",tn="srgb",xo="srgb-linear",yo="linear",Ft="srgb";var Oa=7680;var qf=519,Zf=512,Jf=513,jf=514,Ph=515,Kf=516,$f=517,Ih=518,Lh=519,Qf=35044;var Dh="300 es",oi=2e3,Rr=2001;function vm(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Mm(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Pr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function ed(){let n=Pr("canvas");return n.style.display="block",n}var Yu={},Ir=null;function Nh(...n){let e="THREE."+n.shift();Ir?Ir("log",e,...n):console.log(e,...n)}function td(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function rt(...n){n=td(n);let e="THREE."+n.shift();if(Ir)Ir("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function lt(...n){n=td(n);let e="THREE."+n.shift();if(Ir)Ir("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function mo(...n){let e=n.join(" ");e in Yu||(Yu[e]=!0,rt(...n))}function nd(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var id={[Ba]:Ba,[Va]:Xa,[Ha]:Ha,[Cr]:Wa,[Ga]:Ga,[Xa]:Va,[Ya]:Ya,[Wa]:Cr},Ci=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Nc=Math.PI/180,Za=180/Math.PI;function Xo(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ln[n&255]+Ln[n>>8&255]+Ln[n>>16&255]+Ln[n>>24&255]+"-"+Ln[e&255]+Ln[e>>8&255]+"-"+Ln[e>>16&15|64]+Ln[e>>24&255]+"-"+Ln[t&63|128]+Ln[t>>8&255]+"-"+Ln[t>>16&255]+Ln[t>>24&255]+Ln[i&255]+Ln[i>>8&255]+Ln[i>>16&255]+Ln[i>>24&255]).toLowerCase()}function Ct(n,e,t){return Math.max(e,Math.min(t,n))}function bm(n,e){return(n%e+e)%e}function Uc(n,e,t){return(1-t)*n+t*e}function sd(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Uh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Sm(n,e){if(e.constructor===Float32Array)return n;let t=Uh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function wm(n,e){if(e.constructor===Float32Array)return n;let t=Uh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var Bh=class Bh{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ct(this.x,e.x,t.x),this.y=Ct(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ct(this.x,e,t),this.y=Ct(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ct(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Ct(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Bh.prototype.isVector2=!0;var gt=Bh,Ri=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],f=i[s+3],u=r[o+0],d=r[o+1],x=r[o+2],y=r[o+3];if(f!==y||l!==u||c!==d||h!==x){let m=l*u+c*d+h*x+f*y;m<0&&(u=-u,d=-d,x=-x,y=-y,m=-m);let g=1-a;if(m<.9995){let S=Math.acos(m),M=Math.sin(S);g=Math.sin(g*S)/M,a=Math.sin(a*S)/M,l=l*g+u*a,c=c*g+d*a,h=h*g+x*a,f=f*g+y*a}else{l=l*g+u*a,c=c*g+d*a,h=h*g+x*a,f=f*g+y*a;let S=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=S,c*=S,h*=S,f*=S}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],f=r[o],u=r[o+1],d=r[o+2],x=r[o+3];return e[t]=a*x+h*f+l*d-c*u,e[t+1]=l*x+h*u+c*f-a*d,e[t+2]=c*x+h*d+a*u-l*f,e[t+3]=h*x-a*f-l*u-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),f=a(r/2),u=l(i/2),d=l(s/2),x=l(r/2);switch(o){case"XYZ":this._x=u*h*f+c*d*x,this._y=c*d*f-u*h*x,this._z=c*h*x+u*d*f,this._w=c*h*f-u*d*x;break;case"YXZ":this._x=u*h*f+c*d*x,this._y=c*d*f-u*h*x,this._z=c*h*x-u*d*f,this._w=c*h*f+u*d*x;break;case"ZXY":this._x=u*h*f-c*d*x,this._y=c*d*f+u*h*x,this._z=c*h*x+u*d*f,this._w=c*h*f-u*d*x;break;case"ZYX":this._x=u*h*f-c*d*x,this._y=c*d*f+u*h*x,this._z=c*h*x-u*d*f,this._w=c*h*f+u*d*x;break;case"YZX":this._x=u*h*f+c*d*x,this._y=c*d*f+u*h*x,this._z=c*h*x-u*d*f,this._w=c*h*f-u*d*x;break;case"XZY":this._x=u*h*f-c*d*x,this._y=c*d*f-u*h*x,this._z=c*h*x+u*d*f,this._w=c*h*f+u*d*x;break;default:rt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],f=t[10],u=i+a+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(i>a&&i>f){let d=2*Math.sqrt(1+i-a-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>f){let d=2*Math.sqrt(1+a-i-f);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-i-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ct(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Gh=class Gh{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(qu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(qu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),h=2*(a*t-r*s),f=2*(r*i-o*t);return this.x=t+l*c+o*f-a*h,this.y=i+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ct(this.x,e.x,t.x),this.y=Ct(this.y,e.y,t.y),this.z=Ct(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ct(this.x,e,t),this.y=Ct(this.y,e,t),this.z=Ct(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ct(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return zc.copy(this).projectOnVector(e),this.sub(zc)}reflect(e){return this.sub(zc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Ct(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Gh.prototype.isVector3=!0;var q=Gh,zc=new q,qu=new Ri,Vh=class Vh{constructor(e,t,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],f=i[7],u=i[2],d=i[5],x=i[8],y=s[0],m=s[3],g=s[6],S=s[1],M=s[4],w=s[7],_=s[2],b=s[5],p=s[8];return r[0]=o*y+a*S+l*_,r[3]=o*m+a*M+l*b,r[6]=o*g+a*w+l*p,r[1]=c*y+h*S+f*_,r[4]=c*m+h*M+f*b,r[7]=c*g+h*w+f*p,r[2]=u*y+d*S+x*_,r[5]=u*m+d*M+x*b,r[8]=u*g+d*w+x*p,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],f=h*o-a*c,u=a*l-h*r,d=c*r-o*l,x=t*f+i*u+s*d;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/x;return e[0]=f*y,e[1]=(s*c-h*i)*y,e[2]=(a*i-s*o)*y,e[3]=u*y,e[4]=(h*t-s*l)*y,e[5]=(s*r-a*t)*y,e[6]=d*y,e[7]=(i*l-c*t)*y,e[8]=(o*t-i*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return mo("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Fc.makeScale(e,t)),this}rotate(e){return mo("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Fc.makeRotation(-e)),this}translate(e,t){return mo("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Fc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Vh.prototype.isMatrix3=!0;var ct=Vh,Fc=new ct,Zu=new ct().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ju=new ct().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Tm(){let n={enabled:!0,workingColorSpace:xo,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ft&&(s.r=Ki(s.r),s.g=Ki(s.g),s.b=Ki(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ft&&(s.r=Er(s.r),s.g=Er(s.g),s.b=Er(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===rs?yo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[xo]:{primaries:e,whitePoint:i,transfer:yo,toXYZ:Zu,fromXYZ:Ju,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:tn},outputColorSpaceConfig:{drawingBufferColorSpace:tn}},[tn]:{primaries:e,whitePoint:i,transfer:Ft,toXYZ:Zu,fromXYZ:Ju,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:tn}}}),n}var At=Tm();function Ki(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Er(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var fr,Ja=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{fr===void 0&&(fr=Pr("canvas")),fr.width=e.width,fr.height=e.height;let s=fr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=fr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Pr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ki(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ki(t[i]/255)*255):t[i]=Ki(t[i]);return{data:t,width:e.width,height:e.height}}else return rt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Am=0,Lr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Am++}),this.uuid=Xo(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Oc(s[o].image)):r.push(Oc(s[o]))}else r=Oc(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Oc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ja.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(rt("Texture: Unable to serialize Texture."),{})}var Em=0,kc=new q,Nn=class n extends Ci{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Ei,s=Ei,r=Tn,o=is,a=bi,l=Yn,c=n.DEFAULT_ANISOTROPY,h=rs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Em++}),this.uuid=Xo(),this.name="",this.source=new Lr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new gt(0,0),this.repeat=new gt(1,1),this.center=new gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ct,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(kc).x}get height(){return this.source.getSize(kc).y}get depth(){return this.source.getSize(kc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){rt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){rt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Sh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ys:e.x=e.x-Math.floor(e.x);break;case Ei:e.x=e.x<0?0:1;break;case _s:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ys:e.y=e.y-Math.floor(e.y);break;case Ei:e.y=e.y<0?0:1;break;case _s:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Nn.DEFAULT_IMAGE=null;Nn.DEFAULT_MAPPING=Sh;Nn.DEFAULT_ANISOTROPY=1;var Hh=class Hh{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],x=l[9],y=l[2],m=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-y)<.01&&Math.abs(x-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+y)<.1&&Math.abs(x+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,w=(d+1)/2,_=(g+1)/2,b=(h+u)/4,p=(f+y)/4,v=(x+m)/4;return M>w&&M>_?M<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(M),s=b/i,r=p/i):w>_?w<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),i=b/s,r=v/s):_<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(_),i=p/r,s=v/r),this.set(i,s,r,t),this}let S=Math.sqrt((m-x)*(m-x)+(f-y)*(f-y)+(u-h)*(u-h));return Math.abs(S)<.001&&(S=1),this.x=(m-x)/S,this.y=(f-y)/S,this.z=(u-h)/S,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ct(this.x,e.x,t.x),this.y=Ct(this.y,e.y,t.y),this.z=Ct(this.z,e.z,t.z),this.w=Ct(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ct(this.x,e,t),this.y=Ct(this.y,e,t),this.z=Ct(this.z,e,t),this.w=Ct(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ct(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Hh.prototype.isVector4=!0;var Jt=Hh,ja=class extends Ci{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Tn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Jt(0,0,e,t),this.scissorTest=!1,this.viewport=new Jt(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Nn({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Tn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Lr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Gn=class extends ja{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},_o=class extends Nn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=bn,this.minFilter=bn,this.wrapR=Ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ka=class extends Nn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=bn,this.minFilter=bn,this.wrapR=Ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var pl=class pl{constructor(e,t,i,s,r,o,a,l,c,h,f,u,d,x,y,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,h,f,u,d,x,y,m)}set(e,t,i,s,r,o,a,l,c,h,f,u,d,x,y,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=f,g[14]=u,g[3]=d,g[7]=x,g[11]=y,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new pl().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/dr.setFromMatrixColumn(e,0).length(),r=1/dr.setFromMatrixColumn(e,1).length(),o=1/dr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let u=o*h,d=o*f,x=a*h,y=a*f;t[0]=l*h,t[4]=-l*f,t[8]=c,t[1]=d+x*c,t[5]=u-y*c,t[9]=-a*l,t[2]=y-u*c,t[6]=x+d*c,t[10]=o*l}else if(e.order==="YXZ"){let u=l*h,d=l*f,x=c*h,y=c*f;t[0]=u+y*a,t[4]=x*a-d,t[8]=o*c,t[1]=o*f,t[5]=o*h,t[9]=-a,t[2]=d*a-x,t[6]=y+u*a,t[10]=o*l}else if(e.order==="ZXY"){let u=l*h,d=l*f,x=c*h,y=c*f;t[0]=u-y*a,t[4]=-o*f,t[8]=x+d*a,t[1]=d+x*a,t[5]=o*h,t[9]=y-u*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let u=o*h,d=o*f,x=a*h,y=a*f;t[0]=l*h,t[4]=x*c-d,t[8]=u*c+y,t[1]=l*f,t[5]=y*c+u,t[9]=d*c-x,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let u=o*l,d=o*c,x=a*l,y=a*c;t[0]=l*h,t[4]=y-u*f,t[8]=x*f+d,t[1]=f,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=d*f+x,t[10]=u-y*f}else if(e.order==="XZY"){let u=o*l,d=o*c,x=a*l,y=a*c;t[0]=l*h,t[4]=-f,t[8]=c*h,t[1]=u*f+y,t[5]=o*h,t[9]=d*f-x,t[2]=x*f-d,t[6]=a*h,t[10]=y*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Cm,e,Rm)}lookAt(e,t,i){let s=this.elements;return Kn.subVectors(e,t),Kn.lengthSq()===0&&(Kn.z=1),Kn.normalize(),fs.crossVectors(i,Kn),fs.lengthSq()===0&&(Math.abs(i.z)===1?Kn.x+=1e-4:Kn.z+=1e-4,Kn.normalize(),fs.crossVectors(i,Kn)),fs.normalize(),pa.crossVectors(Kn,fs),s[0]=fs.x,s[4]=pa.x,s[8]=Kn.x,s[1]=fs.y,s[5]=pa.y,s[9]=Kn.y,s[2]=fs.z,s[6]=pa.z,s[10]=Kn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],f=i[5],u=i[9],d=i[13],x=i[2],y=i[6],m=i[10],g=i[14],S=i[3],M=i[7],w=i[11],_=i[15],b=s[0],p=s[4],v=s[8],T=s[12],E=s[1],A=s[5],L=s[9],U=s[13],C=s[2],I=s[6],z=s[10],F=s[14],G=s[3],V=s[7],te=s[11],le=s[15];return r[0]=o*b+a*E+l*C+c*G,r[4]=o*p+a*A+l*I+c*V,r[8]=o*v+a*L+l*z+c*te,r[12]=o*T+a*U+l*F+c*le,r[1]=h*b+f*E+u*C+d*G,r[5]=h*p+f*A+u*I+d*V,r[9]=h*v+f*L+u*z+d*te,r[13]=h*T+f*U+u*F+d*le,r[2]=x*b+y*E+m*C+g*G,r[6]=x*p+y*A+m*I+g*V,r[10]=x*v+y*L+m*z+g*te,r[14]=x*T+y*U+m*F+g*le,r[3]=S*b+M*E+w*C+_*G,r[7]=S*p+M*A+w*I+_*V,r[11]=S*v+M*L+w*z+_*te,r[15]=S*T+M*U+w*F+_*le,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],f=e[6],u=e[10],d=e[14],x=e[3],y=e[7],m=e[11],g=e[15],S=l*d-c*u,M=a*d-c*f,w=a*u-l*f,_=o*d-c*h,b=o*u-l*h,p=o*f-a*h;return t*(y*S-m*M+g*w)-i*(x*S-m*_+g*b)+s*(x*M-y*_+g*p)-r*(x*w-y*b+m*p)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-i*(r*h-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],f=e[9],u=e[10],d=e[11],x=e[12],y=e[13],m=e[14],g=e[15],S=t*a-i*o,M=t*l-s*o,w=t*c-r*o,_=i*l-s*a,b=i*c-r*a,p=s*c-r*l,v=h*y-f*x,T=h*m-u*x,E=h*g-d*x,A=f*m-u*y,L=f*g-d*y,U=u*g-d*m,C=S*U-M*L+w*A+_*E-b*T+p*v;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/C;return e[0]=(a*U-l*L+c*A)*I,e[1]=(s*L-i*U-r*A)*I,e[2]=(y*p-m*b+g*_)*I,e[3]=(u*b-f*p-d*_)*I,e[4]=(l*E-o*U-c*T)*I,e[5]=(t*U-s*E+r*T)*I,e[6]=(m*w-x*p-g*M)*I,e[7]=(h*p-u*w+d*M)*I,e[8]=(o*L-a*E+c*v)*I,e[9]=(i*E-t*L-r*v)*I,e[10]=(x*b-y*w+g*S)*I,e[11]=(f*w-h*b-d*S)*I,e[12]=(a*T-o*A-l*v)*I,e[13]=(t*A-i*T+s*v)*I,e[14]=(y*M-x*_-m*S)*I,e[15]=(h*_-f*M+u*S)*I,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,f=a+a,u=r*c,d=r*h,x=r*f,y=o*h,m=o*f,g=a*f,S=l*c,M=l*h,w=l*f,_=i.x,b=i.y,p=i.z;return s[0]=(1-(y+g))*_,s[1]=(d+w)*_,s[2]=(x-M)*_,s[3]=0,s[4]=(d-w)*b,s[5]=(1-(u+g))*b,s[6]=(m+S)*b,s[7]=0,s[8]=(x+M)*p,s[9]=(m-S)*p,s[10]=(1-(u+y))*p,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let o=dr.set(s[0],s[1],s[2]).length(),a=dr.set(s[4],s[5],s[6]).length(),l=dr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),gi.copy(this);let c=1/o,h=1/a,f=1/l;return gi.elements[0]*=c,gi.elements[1]*=c,gi.elements[2]*=c,gi.elements[4]*=h,gi.elements[5]*=h,gi.elements[6]*=h,gi.elements[8]*=f,gi.elements[9]*=f,gi.elements[10]*=f,t.setFromRotationMatrix(gi),i.x=o,i.y=a,i.z=l,this}makePerspective(e,t,i,s,r,o,a=oi,l=!1){let c=this.elements,h=2*r/(t-e),f=2*r/(i-s),u=(t+e)/(t-e),d=(i+s)/(i-s),x,y;if(l)x=r/(o-r),y=o*r/(o-r);else if(a===oi)x=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===Rr)x=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=oi,l=!1){let c=this.elements,h=2/(t-e),f=2/(i-s),u=-(t+e)/(t-e),d=-(i+s)/(i-s),x,y;if(l)x=1/(o-r),y=o/(o-r);else if(a===oi)x=-2/(o-r),y=-(o+r)/(o-r);else if(a===Rr)x=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=x,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};pl.prototype.isMatrix4=!0;var Gt=pl,dr=new q,gi=new Gt,Cm=new q(0,0,0),Rm=new q(1,1,1),fs=new q,pa=new q,Kn=new q,ju=new Gt,Ku=new Ri,Pi=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(Ct(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ct(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ct(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ct(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ct(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Ct(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:rt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return ju.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ju,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ku.setFromEuler(this),this.setFromQuaternion(Ku,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Pi.DEFAULT_ORDER="XYZ";var vo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Pm=0,$u=new q,pr=new Ri,Xi=new Gt,ma=new q,lo=new q,Im=new q,Lm=new Ri,Qu=new q(1,0,0),ef=new q(0,1,0),tf=new q(0,0,1),nf={type:"added"},Dm={type:"removed"},mr={type:"childadded",child:null},Bc={type:"childremoved",child:null},Qt=class n extends Ci{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Pm++}),this.uuid=Xo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new q,t=new Pi,i=new Ri,s=new q(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Gt},normalMatrix:{value:new ct}}),this.matrix=new Gt,this.matrixWorld=new Gt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new vo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return pr.setFromAxisAngle(e,t),this.quaternion.multiply(pr),this}rotateOnWorldAxis(e,t){return pr.setFromAxisAngle(e,t),this.quaternion.premultiply(pr),this}rotateX(e){return this.rotateOnAxis(Qu,e)}rotateY(e){return this.rotateOnAxis(ef,e)}rotateZ(e){return this.rotateOnAxis(tf,e)}translateOnAxis(e,t){return $u.copy(e).applyQuaternion(this.quaternion),this.position.add($u.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Qu,e)}translateY(e){return this.translateOnAxis(ef,e)}translateZ(e){return this.translateOnAxis(tf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Xi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ma.copy(e):ma.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),lo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xi.lookAt(lo,ma,this.up):Xi.lookAt(ma,lo,this.up),this.quaternion.setFromRotationMatrix(Xi),s&&(Xi.extractRotation(s.matrixWorld),pr.setFromRotationMatrix(Xi),this.quaternion.premultiply(pr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(lt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(nf),mr.child=e,this.dispatchEvent(mr),mr.child=null):lt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Dm),Bc.child=e,this.dispatchEvent(Bc),Bc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Xi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Xi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Xi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(nf),mr.child=e,this.dispatchEvent(mr),mr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lo,e,Im),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lo,Lm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),f=o(e.shapes),u=o(e.skeletons),d=o(e.animations),x=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),d.length>0&&(i.animations=d),x.length>0&&(i.nodes=x)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Qt.DEFAULT_UP=new q(0,1,0);Qt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Qt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ji=class extends Qt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Nm={type:"move"},Dr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ji,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ji,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ji,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let y of e.hand.values()){let m=t.getJointPose(y,i),g=this._getHandJoint(c,y);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,x=.005;c.inputState.pinching&&u>d+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=d-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Nm)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new ji;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},rd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ds={h:0,s:0,l:0},ga={h:0,s:0,l:0};function Gc(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var nt=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=tn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,At.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=At.workingColorSpace){return this.r=e,this.g=t,this.b=i,At.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=At.workingColorSpace){if(e=bm(e,1),t=Ct(t,0,1),i=Ct(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=Gc(o,r,e+1/3),this.g=Gc(o,r,e),this.b=Gc(o,r,e-1/3)}return At.colorSpaceToWorking(this,s),this}setStyle(e,t=tn){function i(r){r!==void 0&&parseFloat(r)<1&&rt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:rt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);rt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=tn){let i=rd[e.toLowerCase()];return i!==void 0?this.setHex(i,t):rt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ki(e.r),this.g=Ki(e.g),this.b=Ki(e.b),this}copyLinearToSRGB(e){return this.r=Er(e.r),this.g=Er(e.g),this.b=Er(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=tn){return At.workingToColorSpace(Dn.copy(this),e),Math.round(Ct(Dn.r*255,0,255))*65536+Math.round(Ct(Dn.g*255,0,255))*256+Math.round(Ct(Dn.b*255,0,255))}getHexString(e=tn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=At.workingColorSpace){At.workingToColorSpace(Dn.copy(this),t);let i=Dn.r,s=Dn.g,r=Dn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=At.workingColorSpace){return At.workingToColorSpace(Dn.copy(this),t),e.r=Dn.r,e.g=Dn.g,e.b=Dn.b,e}getStyle(e=tn){At.workingToColorSpace(Dn.copy(this),e);let t=Dn.r,i=Dn.g,s=Dn.b;return e!==tn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(ds),this.setHSL(ds.h+e,ds.s+t,ds.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ds),e.getHSL(ga);let i=Uc(ds.h,ga.h,t),s=Uc(ds.s,ga.s,t),r=Uc(ds.l,ga.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Dn=new nt;nt.NAMES=rd;var Mo=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new nt(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Nr=class extends Qt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Pi,this.environmentIntensity=1,this.environmentRotation=new Pi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},xi=new q,Yi=new q,Vc=new q,qi=new q,gr=new q,xr=new q,sf=new q,Hc=new q,Wc=new q,Xc=new q,Yc=new Jt,qc=new Jt,Zc=new Jt,xs=class n{constructor(e=new q,t=new q,i=new q){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),xi.subVectors(e,t),s.cross(xi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){xi.subVectors(s,t),Yi.subVectors(i,t),Vc.subVectors(e,t);let o=xi.dot(xi),a=xi.dot(Yi),l=xi.dot(Vc),c=Yi.dot(Yi),h=Yi.dot(Vc),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-a*h)*u,x=(o*h-a*l)*u;return r.set(1-d-x,x,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,qi)===null?!1:qi.x>=0&&qi.y>=0&&qi.x+qi.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,qi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,qi.x),l.addScaledVector(o,qi.y),l.addScaledVector(a,qi.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return Yc.setScalar(0),qc.setScalar(0),Zc.setScalar(0),Yc.fromBufferAttribute(e,t),qc.fromBufferAttribute(e,i),Zc.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Yc,r.x),o.addScaledVector(qc,r.y),o.addScaledVector(Zc,r.z),o}static isFrontFacing(e,t,i,s){return xi.subVectors(i,t),Yi.subVectors(e,t),xi.cross(Yi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return xi.subVectors(this.c,this.b),Yi.subVectors(this.a,this.b),xi.cross(Yi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;gr.subVectors(s,i),xr.subVectors(r,i),Hc.subVectors(e,i);let l=gr.dot(Hc),c=xr.dot(Hc);if(l<=0&&c<=0)return t.copy(i);Wc.subVectors(e,s);let h=gr.dot(Wc),f=xr.dot(Wc);if(h>=0&&f<=h)return t.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(i).addScaledVector(gr,o);Xc.subVectors(e,r);let d=gr.dot(Xc),x=xr.dot(Xc);if(x>=0&&d<=x)return t.copy(r);let y=d*c-l*x;if(y<=0&&c>=0&&x<=0)return a=c/(c-x),t.copy(i).addScaledVector(xr,a);let m=h*x-d*f;if(m<=0&&f-h>=0&&d-x>=0)return sf.subVectors(r,s),a=(f-h)/(f-h+(d-x)),t.copy(s).addScaledVector(sf,a);let g=1/(m+y+u);return o=y*g,a=u*g,t.copy(i).addScaledVector(gr,o).addScaledVector(xr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ii=class{constructor(e=new q(1/0,1/0,1/0),t=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(yi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(yi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=yi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,yi):yi.fromBufferAttribute(r,o),yi.applyMatrix4(e.matrixWorld),this.expandByPoint(yi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),xa.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),xa.copy(i.boundingBox)),xa.applyMatrix4(e.matrixWorld),this.union(xa)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,yi),yi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(co),ya.subVectors(this.max,co),yr.subVectors(e.a,co),_r.subVectors(e.b,co),vr.subVectors(e.c,co),ps.subVectors(_r,yr),ms.subVectors(vr,_r),Gs.subVectors(yr,vr);let t=[0,-ps.z,ps.y,0,-ms.z,ms.y,0,-Gs.z,Gs.y,ps.z,0,-ps.x,ms.z,0,-ms.x,Gs.z,0,-Gs.x,-ps.y,ps.x,0,-ms.y,ms.x,0,-Gs.y,Gs.x,0];return!Jc(t,yr,_r,vr,ya)||(t=[1,0,0,0,1,0,0,0,1],!Jc(t,yr,_r,vr,ya))?!1:(_a.crossVectors(ps,ms),t=[_a.x,_a.y,_a.z],Jc(t,yr,_r,vr,ya))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,yi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(yi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Zi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Zi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Zi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Zi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Zi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Zi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Zi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Zi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Zi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Zi=[new q,new q,new q,new q,new q,new q,new q,new q],yi=new q,xa=new Ii,yr=new q,_r=new q,vr=new q,ps=new q,ms=new q,Gs=new q,co=new q,ya=new q,_a=new q,Vs=new q;function Jc(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Vs.fromArray(n,r);let a=s.x*Math.abs(Vs.x)+s.y*Math.abs(Vs.y)+s.z*Math.abs(Vs.z),l=e.dot(Vs),c=t.dot(Vs),h=i.dot(Vs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var an=new q,va=new gt,Um=0,nn=class extends Ci{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Um++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Qf,this.updateRanges=[],this.gpuType=li,this.version=0,this._normalizationScale=e!==void 0?Uh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)va.fromBufferAttribute(this,t),va.applyMatrix3(e),this.setXY(t,va.x,va.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)an.fromBufferAttribute(this,t),an.applyMatrix3(e),this.setXYZ(t,an.x,an.y,an.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)an.fromBufferAttribute(this,t),an.applyMatrix4(e),this.setXYZ(t,an.x,an.y,an.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)an.fromBufferAttribute(this,t),an.applyNormalMatrix(e),this.setXYZ(t,an.x,an.y,an.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)an.fromBufferAttribute(this,t),an.transformDirection(e),this.setXYZ(t,an.x,an.y,an.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Sm(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):wm(e,this.array)}};var bo=class extends nn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var So=class extends nn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var mt=class extends nn{constructor(e,t,i){super(new Float32Array(e),t,i)}},zm=new Ii,ho=new q,jc=new q,Qi=class{constructor(e=new q,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):zm.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ho.subVectors(e,this.center);let t=ho.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(ho,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(jc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ho.copy(e.center).add(jc)),this.expandByPoint(ho.copy(e.center).sub(jc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Fm=0,ri=new Gt,Kc=new Qt,Mr=new q,$n=new Ii,uo=new Ii,vn=new q,Bt=class n extends Ci{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Fm++}),this.uuid=Xo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(vm(e)?So:bo)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ct().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ri.makeRotationFromQuaternion(e),this.applyMatrix4(ri),this}rotateX(e){return ri.makeRotationX(e),this.applyMatrix4(ri),this}rotateY(e){return ri.makeRotationY(e),this.applyMatrix4(ri),this}rotateZ(e){return ri.makeRotationZ(e),this.applyMatrix4(ri),this}translate(e,t,i){return ri.makeTranslation(e,t,i),this.applyMatrix4(ri),this}scale(e,t,i){return ri.makeScale(e,t,i),this.applyMatrix4(ri),this}lookAt(e){return Kc.lookAt(e),Kc.updateMatrix(),this.applyMatrix4(Kc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Mr).negate(),this.translate(Mr.x,Mr.y,Mr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new mt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&rt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ii);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){lt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];$n.setFromBufferAttribute(r),this.morphTargetsRelative?(vn.addVectors(this.boundingBox.min,$n.min),this.boundingBox.expandByPoint(vn),vn.addVectors(this.boundingBox.max,$n.max),this.boundingBox.expandByPoint(vn)):(this.boundingBox.expandByPoint($n.min),this.boundingBox.expandByPoint($n.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&lt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Qi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){lt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(e){let i=this.boundingSphere.center;if($n.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];uo.setFromBufferAttribute(a),this.morphTargetsRelative?(vn.addVectors($n.min,uo.min),$n.expandByPoint(vn),vn.addVectors($n.max,uo.max),$n.expandByPoint(vn)):($n.expandByPoint(uo.min),$n.expandByPoint(uo.max))}$n.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)vn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(vn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)vn.fromBufferAttribute(a,c),l&&(Mr.fromBufferAttribute(e,c),vn.add(Mr)),s=Math.max(s,i.distanceToSquared(vn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&lt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){lt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new nn(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let T=0;T<i.count;T++)a[T]=new q,l[T]=new q;let h=new q,f=new q,u=new q,d=new gt,x=new gt,y=new gt,m=new q,g=new q;function S(T,E,A){c[T]=c[E]=c[A]=1,h.fromBufferAttribute(i,T),f.fromBufferAttribute(i,E),u.fromBufferAttribute(i,A),d.fromBufferAttribute(r,T),x.fromBufferAttribute(r,E),y.fromBufferAttribute(r,A),f.sub(h),u.sub(h),x.sub(d),y.sub(d);let L=1/(x.x*y.y-y.x*x.y);isFinite(L)&&(m.copy(f).multiplyScalar(y.y).addScaledVector(u,-x.y).multiplyScalar(L),g.copy(u).multiplyScalar(x.x).addScaledVector(f,-y.x).multiplyScalar(L),a[T].add(m),a[E].add(m),a[A].add(m),l[T].add(g),l[E].add(g),l[A].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let T=0,E=M.length;T<E;++T){let A=M[T],L=A.start,U=A.count;for(let C=L,I=L+U;C<I;C+=3)S(e.getX(C+0),e.getX(C+1),e.getX(C+2))}let w=new q,_=new q,b=new q,p=new q;function v(T){b.fromBufferAttribute(s,T),p.copy(b);let E=a[T];w.copy(E),w.sub(b.multiplyScalar(b.dot(E))).normalize(),_.crossVectors(p,E);let L=_.dot(l[T])<0?-1:1;o.setXYZW(T,w.x,w.y,w.z,L)}for(let T=0,E=i.count;T<E;++T)c[T]&&v(T);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new nn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,d=i.count;u<d;u++)i.setXYZ(u,0,0,0);let s=new q,r=new q,o=new q,a=new q,l=new q,c=new q,h=new q,f=new q;if(e)for(let u=0,d=e.count;u<d;u+=3){let x=e.getX(u+0),y=e.getX(u+1),m=e.getX(u+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,y),o.fromBufferAttribute(t,m),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(i,x),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(x,a.x,a.y,a.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,d=t.count;u<d;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)vn.fromBufferAttribute(e,t),vn.normalize(),e.setXYZ(t,vn.x,vn.y,vn.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,f=a.normalized,u=new c.constructor(l.length*h),d=0,x=0;for(let y=0,m=l.length;y<m;y++){a.isInterleavedBufferAttribute?d=l[y]*a.data.stride+a.offset:d=l[y]*h;for(let g=0;g<h;g++)u[x++]=c[d++]}return new nn(u,h,f)}if(this.index===null)return rt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,i);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=e(u,i);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var $c=new q,Om=new q,km=new ct,_i=class{constructor(e=new q(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=$c.subVectors(i,t).cross(Om.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta($c),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||km.getNormalMatrix(e),s=this.coplanarPoint($c).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Bm=0,Li=class extends Ci{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Bm++}),this.uuid=Xo(),this.name="",this.type="Material",this.blending=Wr,this.side=Es,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ph,this.blendDst=mh,this.blendEquation=Ks,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new nt(0,0,0),this.blendAlpha=0,this.depthFunc=Cr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=qf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Oa,this.stencilZFail=Oa,this.stencilZPass=Oa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){rt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){rt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new nt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new _i().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new gt().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new gt().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Ji=new q,Qc=new q,Ma=new q,ba=new q,wo=class{constructor(e=new q,t=new q(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ji)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ji.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ji.copy(this.origin).addScaledVector(this.direction,t),Ji.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Qc.copy(e).add(t).multiplyScalar(.5),Ma.copy(t).sub(e).normalize(),ba.copy(this.origin).sub(Qc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Ma),a=ba.dot(this.direction),l=-ba.dot(Ma),c=ba.lengthSq(),h=Math.abs(1-o*o),f,u,d,x;if(h>0)if(f=o*l-a,u=o*a-l,x=r*h,f>=0)if(u>=-x)if(u<=x){let y=1/h;f*=y,u*=y,d=f*(f+o*u+2*a)+u*(o*f+u+2*l)+c}else u=r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u<=-x?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=x?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Qc).addScaledVector(Ma,u),d}intersectSphere(e,t){if(e.radius<0)return null;Ji.subVectors(e.center,this.origin);let i=Ji.dot(this.direction),s=Ji.dot(Ji)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,o=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,o=(e.min.y-u.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(e.min.z-u.z)*f,l=(e.max.z-u.z)*f):(a=(e.max.z-u.z)*f,l=(e.min.z-u.z)*f),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Ji)!==null}intersectTriangle(e,t,i,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,f=e.x-o.x,u=e.y-o.y,d=e.z-o.z,x=t.x-o.x,y=t.y-o.y,m=t.z-o.z,g=i.x-o.x,S=i.y-o.y,M=i.z-o.z,w=Math.abs(l),_=Math.abs(c),b=Math.abs(h),p,v,T,E,A,L,U,C,I,z,F,G;if(w>=_&&w>=b?(T=l,L=f,I=x,G=g,l>=0?(p=c,v=h,E=u,A=d,U=y,C=m,z=S,F=M):(p=h,v=c,E=d,A=u,U=m,C=y,z=M,F=S)):_>=b?(T=c,L=u,I=y,G=S,c>=0?(p=h,v=l,E=d,A=f,U=m,C=x,z=M,F=g):(p=l,v=h,E=f,A=d,U=x,C=m,z=g,F=M)):(T=h,L=d,I=m,G=M,h>=0?(p=l,v=c,E=f,A=u,U=x,C=y,z=g,F=S):(p=c,v=l,E=u,A=f,U=y,C=x,z=S,F=g)),T===0)return null;let V=p/T,te=v/T,le=1/T,Ce=E-V*L,Fe=A-te*L,ie=U-V*I,ye=C-te*I,Te=z-V*G,Oe=F-te*G,pe=Te*ye-Oe*ie,Ke=Ce*Oe-Fe*Te,Et=ie*Fe-ye*Ce;if(s){if(pe<0||Ke<0||Et<0)return null}else if((pe<0||Ke<0||Et<0)&&(pe>0||Ke>0||Et>0))return null;let Je=pe+Ke+Et;if(Je===0)return null;let X=le*(pe*L+Ke*I+Et*G);return(Je>0?X<0:X>0)?null:this.at(X/Je,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},qt=class extends Li{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pi,this.combine=zo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},rf=new Gt,Hs=new wo,Sa=new Qi,of=new q,wa=new q,Ta=new q,Aa=new q,eh=new q,Ea=new q,af=new q,Ca=new q,Dt=class extends Qt{constructor(e=new Bt,t=new qt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Ea.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],f=r[l];h!==0&&(eh.fromBufferAttribute(f,e),o?Ea.addScaledVector(eh,h):Ea.addScaledVector(eh.sub(t),h))}t.add(Ea)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Sa.copy(i.boundingSphere),Sa.applyMatrix4(r),Hs.copy(e.ray).recast(e.near),!(Sa.containsPoint(Hs.origin)===!1&&(Hs.intersectSphere(Sa,of)===null||Hs.origin.distanceToSquared(of)>(e.far-e.near)**2))&&(rf.copy(r).invert(),Hs.copy(e.ray).applyMatrix4(rf),!(i.boundingBox!==null&&Hs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Hs)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,y=u.length;x<y;x++){let m=u[x],g=o[m.materialIndex],S=Math.max(m.start,d.start),M=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let w=S,_=M;w<_;w+=3){let b=a.getX(w),p=a.getX(w+1),v=a.getX(w+2);s=Ra(this,g,e,i,c,h,f,b,p,v),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let x=Math.max(0,d.start),y=Math.min(a.count,d.start+d.count);for(let m=x,g=y;m<g;m+=3){let S=a.getX(m),M=a.getX(m+1),w=a.getX(m+2);s=Ra(this,o,e,i,c,h,f,S,M,w),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let x=0,y=u.length;x<y;x++){let m=u[x],g=o[m.materialIndex],S=Math.max(m.start,d.start),M=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let w=S,_=M;w<_;w+=3){let b=w,p=w+1,v=w+2;s=Ra(this,g,e,i,c,h,f,b,p,v),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let x=Math.max(0,d.start),y=Math.min(l.count,d.start+d.count);for(let m=x,g=y;m<g;m+=3){let S=m,M=m+1,w=m+2;s=Ra(this,o,e,i,c,h,f,S,M,w),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Gm(n,e,t,i,s,r,o,a){let l;if(e.side===An?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===Es,a),l===null)return null;Ca.copy(a),Ca.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Ca);return c<t.near||c>t.far?null:{distance:c,point:Ca.clone(),object:n}}function Ra(n,e,t,i,s,r,o,a,l,c){n.getVertexPosition(a,wa),n.getVertexPosition(l,Ta),n.getVertexPosition(c,Aa);let h=Gm(n,e,t,i,wa,Ta,Aa,af);if(h){let f=new q;xs.getBarycoord(af,wa,Ta,Aa,f),s&&(h.uv=xs.getInterpolatedAttribute(s,a,l,c,f,new gt)),r&&(h.uv1=xs.getInterpolatedAttribute(r,a,l,c,f,new gt)),o&&(h.normal=xs.getInterpolatedAttribute(o,a,l,c,f,new q),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new q,materialIndex:0};xs.getNormal(wa,Ta,Aa,u.normal),h.face=u,h.barycoord=f}return h}var Xs=class extends Nn{constructor(e=null,t=1,i=1,s,r,o,a,l,c=bn,h=bn,f,u){super(null,o,a,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ur=class extends nn{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},br=new Gt,lf=new Gt,Pa=[],cf=new Ii,Vm=new Gt,fo=new Dt,po=new Qi,es=class extends Dt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ur(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Vm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ii),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,br),cf.copy(e.boundingBox).applyMatrix4(br),this.boundingBox.union(cf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Qi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,br),po.copy(e.boundingSphere).applyMatrix4(br),this.boundingSphere.union(po)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(fo.geometry=this.geometry,fo.material=this.material,fo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),po.copy(this.boundingSphere),po.applyMatrix4(i),e.ray.intersectsSphere(po)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,br),lf.multiplyMatrices(i,br),fo.matrixWorld=lf,fo.raycast(e,Pa);for(let o=0,a=Pa.length;o<a;o++){let l=Pa[o];l.instanceId=r,l.object=this,t.push(l)}Pa.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ur(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Xs(new Float32Array(s*this.count),s,this.count,qr,li));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ws=new Qi,Hm=new gt(.5,.5),Ia=new q,vs=class{constructor(e=new _i,t=new _i,i=new _i,s=new _i,r=new _i,o=new _i){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=oi,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],d=r[7],x=r[8],y=r[9],m=r[10],g=r[11],S=r[12],M=r[13],w=r[14],_=r[15];if(s[0].setComponents(c-o,d-h,g-x,_-S).normalize(),s[1].setComponents(c+o,d+h,g+x,_+S).normalize(),s[2].setComponents(c+a,d+f,g+y,_+M).normalize(),s[3].setComponents(c-a,d-f,g-y,_-M).normalize(),i)s[4].setComponents(l,u,m,w).normalize(),s[5].setComponents(c-l,d-u,g-m,_-w).normalize();else if(s[4].setComponents(c-l,d-u,g-m,_-w).normalize(),t===oi)s[5].setComponents(c+l,d+u,g+m,_+w).normalize();else if(t===Rr)s[5].setComponents(l,u,m,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ws.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ws.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ws)}intersectsSprite(e){Ws.center.set(0,0,0);let t=Hm.distanceTo(e.center);return Ws.radius=.7071067811865476+t,Ws.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ws)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Ia.x=s.normal.x>0?e.max.x:e.min.x,Ia.y=s.normal.y>0?e.max.y:e.min.y,Ia.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ia)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},hf=new Gt,$a=class n{constructor(){this.coordinateSystem=oi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];hf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new vs),i[s].setFromProjectionMatrix(hf,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new vs),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var Ms=class extends Li{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new nt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},uf=new Gt,oh=new wo,La=new Qi,Da=new q,Di=class extends Qt{constructor(e=new Bt,t=new Ms){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),La.copy(i.boundingSphere),La.applyMatrix4(s),La.radius+=r,e.ray.intersectsSphere(La)===!1)return;uf.copy(s).invert(),oh.copy(e.ray).applyMatrix4(uf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,f=i.attributes.position;if(c!==null){let u=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let x=u,y=d;x<y;x++){let m=c.getX(x);Da.fromBufferAttribute(f,m),ff(Da,m,l,s,e,t,this)}}else{let u=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let x=u,y=d;x<y;x++)Da.fromBufferAttribute(f,x),ff(Da,x,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ff(n,e,t,i,s,r,o){let a=oh.distanceSqToPoint(n);if(a<t){let l=new q;oh.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var To=class extends Nn{constructor(e=[],t=$s,i,s,r,o,a,l,c,h){super(e,t,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},bs=class extends Nn{constructor(e,t,i,s,r,o,a,l,c){super(e,t,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ts=class extends Nn{constructor(e,t,i=vi,s,r,o,a=bn,l=bn,c,h=$i,f=1){if(h!==$i&&h!==ss)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:f};super(u,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Lr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ao=class extends ts{constructor(e,t=vi,i=$s,s,r,o=bn,a=bn,l,c=$i){let h={width:e,height:e,depth:1},f=[h,h,h,h,h,h];super(e,e,t,i,s,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Eo=class extends Nn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ai=class n extends Bt{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],u=0,d=0;x("z","y","x",-1,-1,i,t,e,o,r,0),x("z","y","x",1,-1,i,t,-e,o,r,1),x("x","z","y",1,1,e,i,t,s,o,2),x("x","z","y",1,-1,e,i,-t,s,o,3),x("x","y","z",1,-1,e,t,i,s,r,4),x("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new mt(c,3)),this.setAttribute("normal",new mt(h,3)),this.setAttribute("uv",new mt(f,2));function x(y,m,g,S,M,w,_,b,p,v,T){let E=w/p,A=_/v,L=w/2,U=_/2,C=b/2,I=p+1,z=v+1,F=0,G=0,V=new q;for(let te=0;te<z;te++){let le=te*A-U;for(let Ce=0;Ce<I;Ce++){let Fe=Ce*E-L;V[y]=Fe*S,V[m]=le*M,V[g]=C,c.push(V.x,V.y,V.z),V[y]=0,V[m]=0,V[g]=b>0?1:-1,h.push(V.x,V.y,V.z),f.push(Ce/p),f.push(1-te/v),F+=1}}for(let te=0;te<v;te++)for(let le=0;le<p;le++){let Ce=u+le+I*te,Fe=u+le+I*(te+1),ie=u+(le+1)+I*(te+1),ye=u+(le+1)+I*te;l.push(Ce,Fe,ye),l.push(Fe,ie,ye),G+=6}a.addGroup(d,G,T),d+=G,u+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var zr=class n extends Bt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new q,h=new gt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=t;f++,u+=3){let d=i+f/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/e+1)/2,h.y=(o[u+1]/e+1)/2,l.push(h.x,h.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new mt(o,3)),this.setAttribute("normal",new mt(a,3)),this.setAttribute("uv",new mt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Ys=class n extends Bt{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],x=0,y=[],m=i/2,g=0;S(),o===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new mt(f,3)),this.setAttribute("normal",new mt(u,3)),this.setAttribute("uv",new mt(d,2));function S(){let w=new q,_=new q,b=0,p=(t-e)/i;for(let v=0;v<=r;v++){let T=[],E=v/r,A=E*(t-e)+e;for(let L=0;L<=s;L++){let U=L/s,C=U*l+a,I=Math.sin(C),z=Math.cos(C);_.x=A*I,_.y=-E*i+m,_.z=A*z,f.push(_.x,_.y,_.z),w.set(I,p,z).normalize(),u.push(w.x,w.y,w.z),d.push(U,1-E),T.push(x++)}y.push(T)}for(let v=0;v<s;v++)for(let T=0;T<r;T++){let E=y[T][v],A=y[T+1][v],L=y[T+1][v+1],U=y[T][v+1];(e>0||T!==0)&&(h.push(E,A,U),b+=3),(t>0||T!==r-1)&&(h.push(A,L,U),b+=3)}c.addGroup(g,b,0),g+=b}function M(w){let _=x,b=new gt,p=new q,v=0,T=w===!0?e:t,E=w===!0?1:-1;for(let L=1;L<=s;L++)f.push(0,m*E,0),u.push(0,E,0),d.push(.5,.5),x++;let A=x;for(let L=0;L<=s;L++){let C=L/s*l+a,I=Math.cos(C),z=Math.sin(C);p.x=T*z,p.y=m*E,p.z=T*I,f.push(p.x,p.y,p.z),u.push(0,E,0),b.x=I*.5+.5,b.y=z*.5*E+.5,d.push(b.x,b.y),x++}for(let L=0;L<s;L++){let U=_+L,C=A+L;w===!0?h.push(C,C+1,U):h.push(C+1,C,U),v+=3}c.addGroup(g,v,w===!0?1:2),g+=v}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Co=class n extends Ys{constructor(e=1,t=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Qa=class n extends Bt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new mt(r,3)),this.setAttribute("normal",new mt(r.slice(),3)),this.setAttribute("uv",new mt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(S){let M=new q,w=new q,_=new q;for(let b=0;b<t.length;b+=3)d(t[b+0],M),d(t[b+1],w),d(t[b+2],_),l(M,w,_,S)}function l(S,M,w,_){let b=_+1,p=[];for(let v=0;v<=b;v++){p[v]=[];let T=S.clone().lerp(w,v/b),E=M.clone().lerp(w,v/b),A=b-v;for(let L=0;L<=A;L++)L===0&&v===b?p[v][L]=T:p[v][L]=T.clone().lerp(E,L/A)}for(let v=0;v<b;v++)for(let T=0;T<2*(b-v)-1;T++){let E=Math.floor(T/2);T%2===0?(u(p[v][E+1]),u(p[v+1][E]),u(p[v][E])):(u(p[v][E+1]),u(p[v+1][E+1]),u(p[v+1][E]))}}function c(S){let M=new q;for(let w=0;w<r.length;w+=3)M.x=r[w+0],M.y=r[w+1],M.z=r[w+2],M.normalize().multiplyScalar(S),r[w+0]=M.x,r[w+1]=M.y,r[w+2]=M.z}function h(){let S=new q;for(let M=0;M<r.length;M+=3){S.x=r[M+0],S.y=r[M+1],S.z=r[M+2];let w=m(S)/2/Math.PI+.5,_=g(S)/Math.PI+.5;o.push(w,1-_)}x(),f()}function f(){for(let S=0;S<o.length;S+=6){let M=o[S+0],w=o[S+2],_=o[S+4],b=Math.max(M,w,_),p=Math.min(M,w,_);b>.9&&p<.1&&(M<.2&&(o[S+0]+=1),w<.2&&(o[S+2]+=1),_<.2&&(o[S+4]+=1))}}function u(S){r.push(S.x,S.y,S.z)}function d(S,M){let w=S*3;M.x=e[w+0],M.y=e[w+1],M.z=e[w+2]}function x(){let S=new q,M=new q,w=new q,_=new q,b=new gt,p=new gt,v=new gt;for(let T=0,E=0;T<r.length;T+=9,E+=6){S.set(r[T+0],r[T+1],r[T+2]),M.set(r[T+3],r[T+4],r[T+5]),w.set(r[T+6],r[T+7],r[T+8]),b.set(o[E+0],o[E+1]),p.set(o[E+2],o[E+3]),v.set(o[E+4],o[E+5]),_.copy(S).add(M).add(w).divideScalar(3);let A=m(_);y(b,E+0,S,A),y(p,E+2,M,A),y(v,E+4,w,A)}}function y(S,M,w,_){_<0&&S.x===1&&(o[M]=S.x-1),w.x===0&&w.z===0&&(o[M]=_/2/Math.PI+.5)}function m(S){return Math.atan2(S.z,-S.x)}function g(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}};var Ss=class n extends Qa{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var Vn=class n extends Bt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,f=e/a,u=t/l,d=[],x=[],y=[],m=[];for(let g=0;g<h;g++){let S=g*u-o;for(let M=0;M<c;M++){let w=M*f-r;x.push(w,-S,0),y.push(0,0,1),m.push(M/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let S=0;S<a;S++){let M=S+c*g,w=S+c*(g+1),_=S+1+c*(g+1),b=S+1+c*g;d.push(M,w,b),d.push(w,_,b)}this.setIndex(d),this.setAttribute("position",new mt(x,3)),this.setAttribute("normal",new mt(y,3)),this.setAttribute("uv",new mt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},qs=class n extends Bt{constructor(e=.5,t=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],h=[],f=e,u=(t-e)/s,d=new q,x=new gt;for(let y=0;y<=s;y++){for(let m=0;m<=i;m++){let g=r+m/i*o;d.x=f*Math.cos(g),d.y=f*Math.sin(g),l.push(d.x,d.y,d.z),c.push(0,0,1),x.x=(d.x/t+1)/2,x.y=(d.y/t+1)/2,h.push(x.x,x.y)}f+=u}for(let y=0;y<s;y++){let m=y*(i+1);for(let g=0;g<i;g++){let S=g+m,M=S,w=S+i+1,_=S+i+2,b=S+1;a.push(M,w,b),a.push(w,_,b)}}this.setIndex(a),this.setAttribute("position",new mt(l,3)),this.setAttribute("normal",new mt(c,3)),this.setAttribute("uv",new mt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Fr=class n extends Bt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new q,u=new q,d=[],x=[],y=[],m=[];for(let g=0;g<=i;g++){let S=[],M=g/i,w=o+M*a,_=e*Math.cos(w),b=Math.sqrt(e*e-_*_),p=0;g===0&&o===0?p=.5/t:g===i&&l===Math.PI&&(p=-.5/t);for(let v=0;v<=t;v++){let T=v/t,E=s+T*r;f.x=-b*Math.cos(E),f.y=_,f.z=b*Math.sin(E),x.push(f.x,f.y,f.z),u.copy(f).normalize(),y.push(u.x,u.y,u.z),m.push(T+p,1-M),S.push(c++)}h.push(S)}for(let g=0;g<i;g++)for(let S=0;S<t;S++){let M=h[g][S+1],w=h[g][S],_=h[g+1][S],b=h[g+1][S+1];(g!==0||o>0)&&d.push(M,w,b),(g!==i-1||l<Math.PI)&&d.push(w,_,b)}this.setIndex(d),this.setAttribute("position",new mt(x,3)),this.setAttribute("normal",new mt(y,3)),this.setAttribute("uv",new mt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Or=class n extends Bt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],f=[],u=new q,d=new q,x=new q;for(let y=0;y<=i;y++){let m=o+y/i*a;for(let g=0;g<=s;g++){let S=g/s*r;d.x=(e+t*Math.cos(m))*Math.cos(S),d.y=(e+t*Math.cos(m))*Math.sin(S),d.z=t*Math.sin(m),c.push(d.x,d.y,d.z),u.x=e*Math.cos(S),u.y=e*Math.sin(S),x.subVectors(d,u).normalize(),h.push(x.x,x.y,x.z),f.push(g/s),f.push(y/i)}}for(let y=1;y<=i;y++)for(let m=1;m<=s;m++){let g=(s+1)*y+m-1,S=(s+1)*(y-1)+m-1,M=(s+1)*(y-1)+m,w=(s+1)*y+m;l.push(g,S,w),l.push(S,M,w)}this.setIndex(l),this.setAttribute("position",new mt(c,3)),this.setAttribute("normal",new mt(h,3)),this.setAttribute("uv",new mt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function er(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(df(s))s.isRenderTargetTexture?(rt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(df(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Un(n){let e={};for(let t=0;t<n.length;t++){let i=er(n[t]);for(let s in i)e[s]=i[s]}return e}function df(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Wm(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function zh(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:At.workingColorSpace}var od={clone:er,merge:Un},Xm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ym=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,dn=class extends Li{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Xm,this.fragmentShader=Ym,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=er(e.uniforms),this.uniformsGroups=Wm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new nt().setHex(s.value);break;case"v2":this.uniforms[i].value=new gt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new q().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Jt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new ct().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Gt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},el=class extends dn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Ro=class extends Li{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new nt(16777215),this.specular=new nt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wo,this.normalScale=new gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pi,this.combine=zo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Qn=class extends Li{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wo,this.normalScale=new gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pi,this.combine=zo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},tl=class extends Li{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Xf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},nl=class extends Li{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Sr(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Na(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var ws=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];e:{t:{let o;n:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break t}o=i,i=0;break n}break e}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},il=class extends ws{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ih,endingEnd:ih}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case sh:r=e,a=2*t-i;break;case rh:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case sh:o=e,l=2*i-t;break;case rh:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,x=(i-t)/(s-t),y=x*x,m=y*x,g=-u*m+2*u*y-u*x,S=(1+u)*m+(-1.5-2*u)*y+(-.5+u)*x+1,M=(-1-d)*m+(1.5+d)*y+.5*x,w=d*m-d*y;for(let _=0;_!==a;++_)r[_]=g*o[h+_]+S*o[c+_]+M*o[l+_]+w*o[f+_];return r}},sl=class extends ws{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(i-t)/(s-t),f=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*f+o[l+u]*h;return r}},rl=class extends ws{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ol=class extends ws{interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,f=this.outTangents;if(!h||!f){let x=(i-t)/(s-t),y=1-x;for(let m=0;m!==a;++m)r[m]=o[c+m]*y+o[l+m]*x;return r}let u=a*2,d=e-1;for(let x=0;x!==a;++x){let y=o[c+x],m=o[l+x],g=d*u+x*2,S=f[g],M=f[g+1],w=e*u+x*2,_=h[w],b=h[w+1],p=Zm(i,t,S,_,s);r[x]=ad(p,y,M,b,m)}return r}};function ad(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function qm(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function Zm(n,e,t,i,s){let r=(n-e)/(s-e);for(let o=0;o<8;o++){let a=ad(r,e,t,i,s)-n;if(Math.abs(a)<1e-10)break;let l=qm(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var ei=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Sr(t,this.TimeBufferType),this.values=Sr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Sr(e.times,Array),values:Sr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),Na(e.settings)&&(i.settings={inTangents:Sr(e.settings.inTangents,Array),outTangents:Sr(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new rl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new sl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new il(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ol(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case go:t=this.InterpolantFactoryMethodDiscrete;break;case qa:t=this.InterpolantFactoryMethodLinear;break;case Fa:t=this.InterpolantFactoryMethodSmooth;break;case nh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return rt("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return go;case this.InterpolantFactoryMethodLinear:return qa;case this.InterpolantFactoryMethodSmooth:return Fa;case this.InterpolantFactoryMethodBezier:return nh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;Na(this.settings)&&(pf(this.settings.inTangents,e),pf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;Na(this.settings)&&(mf(this.settings.inTangents,e),mf(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(lt("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(lt("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){lt("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){lt("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&Mm(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){lt("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Fa,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let f=a*i,u=f-i,d=f+i;for(let x=0;x!==i;++x){let y=t[f+x];if(y!==t[u+x]||y!==t[d+x]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let f=a*i,u=o*i;for(let d=0;d!==i;++d)t[u+d]=t[f+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,Na(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function pf(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function mf(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}ei.prototype.ValueTypeName="";ei.prototype.TimeBufferType=Float32Array;ei.prototype.ValueBufferType=Float32Array;ei.prototype.DefaultInterpolation=qa;var Ts=class extends ei{constructor(e,t,i){super(e,t,i)}};Ts.prototype.ValueTypeName="bool";Ts.prototype.ValueBufferType=Array;Ts.prototype.DefaultInterpolation=go;Ts.prototype.InterpolantFactoryMethodLinear=void 0;Ts.prototype.InterpolantFactoryMethodSmooth=void 0;var al=class extends ei{constructor(e,t,i,s){super(e,t,i,s)}};al.prototype.ValueTypeName="color";var ll=class extends ei{constructor(e,t,i,s){super(e,t,i,s)}};ll.prototype.ValueTypeName="number";var cl=class extends ws{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)Ri.slerpFlat(r,0,o,c-a,o,c,l);return r}},Po=class extends ei{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new cl(this.times,this.values,this.getValueSize(),e)}};Po.prototype.ValueTypeName="quaternion";Po.prototype.InterpolantFactoryMethodSmooth=void 0;var As=class extends ei{constructor(e,t,i){super(e,t,i)}};As.prototype.ValueTypeName="string";As.prototype.ValueBufferType=Array;As.prototype.DefaultInterpolation=go;As.prototype.InterpolantFactoryMethodLinear=void 0;As.prototype.InterpolantFactoryMethodSmooth=void 0;var hl=class extends ei{constructor(e,t,i,s){super(e,t,i,s)}};hl.prototype.ValueTypeName="vector";var ka={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(gf(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!gf(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function gf(n){try{let e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var ul=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],x=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ld=new ul,kr=class{constructor(e){this.manager=e!==void 0?e:ld,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};kr.DEFAULT_MATERIAL_NAME="__DEFAULT";var wr=new WeakMap,fl=class extends kr{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=ka.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let f=wr.get(o);f===void 0&&(f=[],wr.set(o,f)),f.push({onLoad:t,onError:s})}return o}let a=Pr("img");function l(){h(),t&&t(this);let f=wr.get(this)||[];for(let u=0;u<f.length;u++){let d=f[u];d.onLoad&&d.onLoad(this)}wr.delete(this),r.manager.itemEnd(e)}function c(f){h(),s&&s(f),ka.remove(`image:${e}`);let u=wr.get(this)||[];for(let d=0;d<u.length;d++){let x=u[d];x.onError&&x.onError(f)}wr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),ka.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var Io=class extends kr{constructor(e){super(e)}load(e,t,i,s){let r=new Nn,o=new fl(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}},Br=class extends Qt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new nt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Gr=class extends Br{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Qt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new nt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},th=new Gt,xf=new q,yf=new q,Lo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new gt(512,512),this.mapType=Yn,this.map=null,this.mapPass=null,this.matrix=new Gt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new vs,this._frameExtents=new gt(1,1),this._viewportCount=1,this._viewports=[new Jt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;xf.setFromMatrixPosition(e.matrixWorld),t.position.copy(xf),yf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(yf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){th.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(th,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Rr||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(th)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ua=new q,za=new Ri,Ai=new q,Do=class extends Qt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Gt,this.projectionMatrix=new Gt,this.projectionMatrixInverse=new Gt,this.coordinateSystem=oi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ua,za,Ai),Ai.x===1&&Ai.y===1&&Ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ua,za,Ai.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Ua,za,Ai),Ai.x===1&&Ai.y===1&&Ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ua,za,Ai.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},gs=new q,_f=new gt,vf=new gt,Mn=class extends Do{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Za*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Nc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Za*2*Math.atan(Math.tan(Nc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){gs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(gs.x,gs.y).multiplyScalar(-e/gs.z),gs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(gs.x,gs.y).multiplyScalar(-e/gs.z)}getViewSize(e,t){return this.getViewBounds(e,_f,vf),t.subVectors(vf,_f)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Nc*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var ah=class extends Lo{constructor(){super(new Mn(90,1,.5,500)),this.isPointLightShadow=!0}},No=class extends Br{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new ah}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Uo=class extends Do{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},lh=class extends Lo{constructor(){super(new Uo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Zs=class extends Br{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Qt.DEFAULT_UP),this.updateMatrix(),this.target=new Qt,this.shadow=new lh}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Tr=-90,Ar=1,Vr=class extends Qt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Mn(Tr,Ar,e,t);s.layers=this.layers,this.add(s);let r=new Mn(Tr,Ar,e,t);r.layers=this.layers,this.add(r);let o=new Mn(Tr,Ar,e,t);o.layers=this.layers,this.add(o);let a=new Mn(Tr,Ar,e,t);a.layers=this.layers,this.add(a);let l=new Mn(Tr,Ar,e,t);l.layers=this.layers,this.add(l);let c=new Mn(Tr,Ar,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===oi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Rr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=y,e.setRenderTarget(i,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(f,u,d),e.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},dl=class extends Mn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Fh="\\[\\]\\.:\\/",Jm=new RegExp("["+Fh+"]","g"),Oh="[^"+Fh+"]",jm="[^"+Fh.replace("\\.","")+"]",Km=/((?:WC+[\/:])*)/.source.replace("WC",Oh),$m=/(WCOD+)?/.source.replace("WCOD",jm),Qm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Oh),e0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Oh),t0=new RegExp("^"+Km+$m+Qm+e0+"$"),n0=["material","materials","bones","map"],ch=class{constructor(e,t,i){let s=i||Yt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Yt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Jm,"")}static parseTrackName(e){let t=t0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);n0.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){rt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){lt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){lt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){lt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){lt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){lt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){lt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){lt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;lt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){lt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){lt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Yt.Composite=ch;Yt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Yt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Yt.prototype.GetterByBindingType=[Yt.prototype._getValue_direct,Yt.prototype._getValue_array,Yt.prototype._getValue_arrayElement,Yt.prototype._getValue_toArray];Yt.prototype.SetterByBindingTypeAndVersioning=[[Yt.prototype._setValue_direct,Yt.prototype._setValue_direct_setNeedsUpdate,Yt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Yt.prototype._setValue_array,Yt.prototype._setValue_array_setNeedsUpdate,Yt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Yt.prototype._setValue_arrayElement,Yt.prototype._setValue_arrayElement_setNeedsUpdate,Yt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Yt.prototype._setValue_fromArray,Yt.prototype._setValue_fromArray_setNeedsUpdate,Yt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ov=new Float32Array(1);var Wh=class Wh{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};Wh.prototype.isMatrix2=!0;var hh=Wh;function kh(n,e,t,i){let s=i0(i);switch(t){case Ch:return n*e;case qr:return n*e/s.components*s.byteLength;case Ml:return n*e/s.components*s.byteLength;case Cs:return n*e*2/s.components*s.byteLength;case bl:return n*e*2/s.components*s.byteLength;case Rh:return n*e*3/s.components*s.byteLength;case bi:return n*e*4/s.components*s.byteLength;case Sl:return n*e*4/s.components*s.byteLength;case Oo:case ko:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Bo:case Go:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Tl:case El:return Math.max(n,16)*Math.max(e,8)/4;case wl:case Al:return Math.max(n,8)*Math.max(e,8)/2;case Cl:case Rl:case Il:case Ll:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Pl:case Vo:case Dl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Nl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ul:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case zl:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Fl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Ol:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case kl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Bl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Gl:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Vl:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Hl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Wl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Xl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Yl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case ql:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Zl:case Jl:case jl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Kl:case $l:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Ho:case Ql:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function i0(n){switch(n){case Yn:case wh:return{byteLength:1,components:1};case Yr:case Th:case Mi:return{byteLength:2,components:1};case _l:case vl:return{byteLength:2,components:4};case vi:case yl:case li:return{byteLength:4,components:1};case Ah:case Eh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?rt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Pd(){let n=null,e=!1,t=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function u0(n){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,f=c.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,l,c){let h=l.array,f=l.updateRanges;if(n.bindBuffer(c,a),f.length===0)n.bufferSubData(c,0,h);else{f.sort((d,x)=>d.start-x.start);let u=0;for(let d=1;d<f.length;d++){let x=f[u],y=f[d];y.start<=x.start+x.count+1?x.count=Math.max(x.count,y.start+y.count-x.start):(++u,f[u]=y)}f.length=u+1;for(let d=0,x=f.length;d<x;d++){let y=f[d];n.bufferSubData(c,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var f0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,d0=`#ifdef USE_ALPHAHASH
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
#endif`,p0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,m0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,g0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,x0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,y0=`#ifdef USE_AOMAP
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
#endif`,_0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,v0=`#ifdef USE_BATCHING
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
#endif`,M0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,b0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,S0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,w0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,T0=`#ifdef USE_IRIDESCENCE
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
#endif`,A0=`#ifdef USE_BUMPMAP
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
#endif`,E0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,C0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,R0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,P0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,I0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,L0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,D0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,N0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,U0=`#define PI 3.141592653589793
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
} // validated`,z0=`vec3 transformedNormal = objectNormal;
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
#endif`,F0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,O0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,k0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,B0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,G0="gl_FragColor = linearToOutputTexel( gl_FragColor );",V0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,H0=`#ifdef USE_ENVMAP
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
#endif`,W0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,X0=`#ifdef USE_ENVMAP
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
#endif`,Y0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,q0=`#ifdef USE_ENVMAP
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
#endif`,Z0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,J0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,j0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,K0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,$0=`#ifdef USE_GRADIENTMAP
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
}`,Q0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,eg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,tg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ng=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,ig=`#ifdef USE_ENVMAP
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
#endif`,sg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,rg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,og=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ag=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lg=`PhysicalMaterial material;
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
#endif`,cg=`uniform sampler2D dfgLUT;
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
}`,hg=`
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
#endif`,ug=`#if defined( RE_IndirectDiffuse )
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
#endif`,fg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,dg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,pg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,mg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,yg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_g=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,vg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Mg=`#if defined( USE_POINTS_UV )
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
#endif`,bg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Sg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,wg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Tg=`#if defined( USE_MORPHCOLORS )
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
#endif`,Ag=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Eg=`#ifdef USE_MORPHTARGETS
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
#endif`,Cg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Pg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ig=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Lg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ng=`#ifdef USE_NORMALMAP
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
#endif`,Ug=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,zg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Fg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Og=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,kg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Bg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Gg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Vg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Hg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Wg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Xg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Yg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,qg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Zg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Jg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,jg=`float getShadowMask() {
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
}`,Kg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,$g=`#ifdef USE_SKINNING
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
#endif`,Qg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ex=`#ifdef USE_SKINNING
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
#endif`,tx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,nx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ix=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,sx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,rx=`#ifdef USE_TRANSMISSION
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
#endif`,ox=`#ifdef USE_TRANSMISSION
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
#endif`,ax=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ux=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,fx=`uniform sampler2D t2D;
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
}`,dx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,px=`uniform float backgroundBlurriness;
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
}`,mx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xx=`#include <common>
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
}`,yx=`#if DEPTH_PACKING == 3200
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
}`,_x=`#define DISTANCE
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
}`,vx=`#define DISTANCE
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
}`,Mx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,bx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sx=`uniform float scale;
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
}`,wx=`uniform vec3 diffuse;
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
}`,Tx=`#include <common>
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
}`,Ax=`uniform vec3 diffuse;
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
}`,Ex=`#define LAMBERT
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
}`,Cx=`#define LAMBERT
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
}`,Rx=`#define MATCAP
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
}`,Px=`#define MATCAP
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
}`,Ix=`#define NORMAL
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
}`,Lx=`#define NORMAL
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
}`,Dx=`#define PHONG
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
}`,Nx=`#define PHONG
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
}`,Ux=`#define STANDARD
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
}`,zx=`#define STANDARD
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
}`,Fx=`#define TOON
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
}`,Ox=`#define TOON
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
}`,kx=`uniform float size;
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
}`,Bx=`uniform vec3 diffuse;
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
}`,Gx=`#include <common>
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
}`,Vx=`uniform vec3 color;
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
}`,Hx=`uniform float rotation;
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
}`,Wx=`uniform vec3 diffuse;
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
}`,vt={alphahash_fragment:f0,alphahash_pars_fragment:d0,alphamap_fragment:p0,alphamap_pars_fragment:m0,alphatest_fragment:g0,alphatest_pars_fragment:x0,aomap_fragment:y0,aomap_pars_fragment:_0,batching_pars_vertex:v0,batching_vertex:M0,begin_vertex:b0,beginnormal_vertex:S0,bsdfs:w0,iridescence_fragment:T0,bumpmap_pars_fragment:A0,clipping_planes_fragment:E0,clipping_planes_pars_fragment:C0,clipping_planes_pars_vertex:R0,clipping_planes_vertex:P0,color_fragment:I0,color_pars_fragment:L0,color_pars_vertex:D0,color_vertex:N0,common:U0,defaultnormal_vertex:z0,displacementmap_pars_vertex:F0,displacementmap_vertex:O0,emissivemap_fragment:k0,emissivemap_pars_fragment:B0,colorspace_fragment:G0,colorspace_pars_fragment:V0,envmap_fragment:H0,envmap_common_pars_fragment:W0,envmap_pars_fragment:X0,envmap_pars_vertex:Y0,envmap_physical_pars_fragment:ig,envmap_vertex:q0,fog_vertex:Z0,fog_pars_vertex:J0,fog_fragment:j0,fog_pars_fragment:K0,gradientmap_pars_fragment:$0,lightmap_pars_fragment:Q0,lights_lambert_fragment:eg,lights_lambert_pars_fragment:tg,lights_pars_begin:ng,lights_toon_fragment:sg,lights_toon_pars_fragment:rg,lights_phong_fragment:og,lights_phong_pars_fragment:ag,lights_physical_fragment:lg,lights_physical_pars_fragment:cg,lights_fragment_begin:hg,lights_fragment_maps:ug,lights_fragment_end:fg,lightprobes_pars_fragment:dg,logdepthbuf_fragment:pg,logdepthbuf_pars_fragment:mg,logdepthbuf_pars_vertex:gg,logdepthbuf_vertex:xg,map_fragment:yg,map_pars_fragment:_g,map_particle_fragment:vg,map_particle_pars_fragment:Mg,metalnessmap_fragment:bg,metalnessmap_pars_fragment:Sg,morphinstance_vertex:wg,morphcolor_vertex:Tg,morphnormal_vertex:Ag,morphtarget_pars_vertex:Eg,morphtarget_vertex:Cg,normal_fragment_begin:Rg,normal_fragment_maps:Pg,normal_pars_fragment:Ig,normal_pars_vertex:Lg,normal_vertex:Dg,normalmap_pars_fragment:Ng,clearcoat_normal_fragment_begin:Ug,clearcoat_normal_fragment_maps:zg,clearcoat_pars_fragment:Fg,iridescence_pars_fragment:Og,opaque_fragment:kg,packing:Bg,premultiplied_alpha_fragment:Gg,project_vertex:Vg,dithering_fragment:Hg,dithering_pars_fragment:Wg,roughnessmap_fragment:Xg,roughnessmap_pars_fragment:Yg,shadowmap_pars_fragment:qg,shadowmap_pars_vertex:Zg,shadowmap_vertex:Jg,shadowmask_pars_fragment:jg,skinbase_vertex:Kg,skinning_pars_vertex:$g,skinning_vertex:Qg,skinnormal_vertex:ex,specularmap_fragment:tx,specularmap_pars_fragment:nx,tonemapping_fragment:ix,tonemapping_pars_fragment:sx,transmission_fragment:rx,transmission_pars_fragment:ox,uv_pars_fragment:ax,uv_pars_vertex:lx,uv_vertex:cx,worldpos_vertex:hx,background_vert:ux,background_frag:fx,backgroundCube_vert:dx,backgroundCube_frag:px,cube_vert:mx,cube_frag:gx,depth_vert:xx,depth_frag:yx,distance_vert:_x,distance_frag:vx,equirect_vert:Mx,equirect_frag:bx,linedashed_vert:Sx,linedashed_frag:wx,meshbasic_vert:Tx,meshbasic_frag:Ax,meshlambert_vert:Ex,meshlambert_frag:Cx,meshmatcap_vert:Rx,meshmatcap_frag:Px,meshnormal_vert:Ix,meshnormal_frag:Lx,meshphong_vert:Dx,meshphong_frag:Nx,meshphysical_vert:Ux,meshphysical_frag:zx,meshtoon_vert:Fx,meshtoon_frag:Ox,points_vert:kx,points_frag:Bx,shadow_vert:Gx,shadow_frag:Vx,sprite_vert:Hx,sprite_frag:Wx},De={common:{diffuse:{value:new nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ct}},envmap:{envMap:{value:null},envMapRotation:{value:new ct},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ct}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ct}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ct},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ct},normalScale:{value:new gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ct},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ct}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ct}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ct}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new nt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0},uvTransform:{value:new ct}},sprite:{diffuse:{value:new nt(16777215)},opacity:{value:1},center:{value:new gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}}},zi={basic:{uniforms:Un([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.fog]),vertexShader:vt.meshbasic_vert,fragmentShader:vt.meshbasic_frag},lambert:{uniforms:Un([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new nt(0)},envMapIntensity:{value:1}}]),vertexShader:vt.meshlambert_vert,fragmentShader:vt.meshlambert_frag},phong:{uniforms:Un([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new nt(0)},specular:{value:new nt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:vt.meshphong_vert,fragmentShader:vt.meshphong_frag},standard:{uniforms:Un([De.common,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.roughnessmap,De.metalnessmap,De.fog,De.lights,{emissive:{value:new nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:vt.meshphysical_vert,fragmentShader:vt.meshphysical_frag},toon:{uniforms:Un([De.common,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.gradientmap,De.fog,De.lights,{emissive:{value:new nt(0)}}]),vertexShader:vt.meshtoon_vert,fragmentShader:vt.meshtoon_frag},matcap:{uniforms:Un([De.common,De.bumpmap,De.normalmap,De.displacementmap,De.fog,{matcap:{value:null}}]),vertexShader:vt.meshmatcap_vert,fragmentShader:vt.meshmatcap_frag},points:{uniforms:Un([De.points,De.fog]),vertexShader:vt.points_vert,fragmentShader:vt.points_frag},dashed:{uniforms:Un([De.common,De.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:vt.linedashed_vert,fragmentShader:vt.linedashed_frag},depth:{uniforms:Un([De.common,De.displacementmap]),vertexShader:vt.depth_vert,fragmentShader:vt.depth_frag},normal:{uniforms:Un([De.common,De.bumpmap,De.normalmap,De.displacementmap,{opacity:{value:1}}]),vertexShader:vt.meshnormal_vert,fragmentShader:vt.meshnormal_frag},sprite:{uniforms:Un([De.sprite,De.fog]),vertexShader:vt.sprite_vert,fragmentShader:vt.sprite_frag},background:{uniforms:{uvTransform:{value:new ct},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:vt.background_vert,fragmentShader:vt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ct}},vertexShader:vt.backgroundCube_vert,fragmentShader:vt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:vt.cube_vert,fragmentShader:vt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:vt.equirect_vert,fragmentShader:vt.equirect_frag},distance:{uniforms:Un([De.common,De.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:vt.distance_vert,fragmentShader:vt.distance_frag},shadow:{uniforms:Un([De.lights,De.fog,{color:{value:new nt(0)},opacity:{value:1}}]),vertexShader:vt.shadow_vert,fragmentShader:vt.shadow_frag}};zi.physical={uniforms:Un([zi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ct},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ct},clearcoatNormalScale:{value:new gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ct},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ct},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ct},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ct},sheen:{value:0},sheenColor:{value:new nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ct},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ct},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ct},transmissionSamplerSize:{value:new gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ct},attenuationDistance:{value:0},attenuationColor:{value:new nt(0)},specularColor:{value:new nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ct},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ct},anisotropyVector:{value:new gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ct}}]),vertexShader:vt.meshphysical_vert,fragmentShader:vt.meshphysical_frag};var ec={r:0,b:0,g:0},Xx=new Gt,Id=new ct;Id.set(-1,0,0,0,1,0,0,0,1);function Yx(n,e,t,i,s,r){let o=new nt(0),a=s===!0?0:1,l,c,h=null,f=0,u=null;function d(S){let M=S.isScene===!0?S.background:null;if(M&&M.isTexture){let w=S.backgroundBlurriness>0;M=e.get(M,w)}return M}function x(S){let M=!1,w=d(S);w===null?m(o,a):w&&w.isColor&&(m(w,1),M=!0);let _=n.xr.getEnvironmentBlendMode();_==="additive"?t.buffers.color.setClear(0,0,0,1,r):_==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function y(S,M){let w=d(M);w&&w.isCubeTexture?(c===void 0&&(c=new Dt(new ai(1,1,1),new dn({name:"BackgroundCubeMaterial",uniforms:er(zi.backgroundCube.uniforms),vertexShader:zi.backgroundCube.vertexShader,fragmentShader:zi.backgroundCube.fragmentShader,side:An,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(_,b,p){this.matrixWorld.copyPosition(p.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=w,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Xx.makeRotationFromEuler(M.backgroundRotation)).transpose(),w.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Id),c.material.toneMapped=At.getTransfer(w.colorSpace)!==Ft,(h!==w||f!==w.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=w,f=w.version,u=n.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):w&&w.isTexture&&(l===void 0&&(l=new Dt(new Vn(2,2),new dn({name:"BackgroundMaterial",uniforms:er(zi.background.uniforms),vertexShader:zi.background.vertexShader,fragmentShader:zi.background.fragmentShader,side:Es,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=w,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=At.getTransfer(w.colorSpace)!==Ft,w.matrixAutoUpdate===!0&&w.updateMatrix(),l.material.uniforms.uvTransform.value.copy(w.matrix),(h!==w||f!==w.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=w,f=w.version,u=n.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function m(S,M){S.getRGB(ec,zh(n)),t.buffers.color.setClear(ec.r,ec.g,ec.b,M,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(S,M=1){o.set(S),a=M,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(S){a=S,m(o,a)},render:x,addToRenderList:y,dispose:g}}function qx(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,o=!1;function a(A,L,U,C,I){let z=!1,F=f(A,C,U,L);r!==F&&(r=F,c(r.object)),z=d(A,C,U,I),z&&x(A,C,U,I),I!==null&&e.update(I,n.ELEMENT_ARRAY_BUFFER),(z||o)&&(o=!1,w(A,L,U,C),I!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(I).buffer))}function l(){return n.createVertexArray()}function c(A){return n.bindVertexArray(A)}function h(A){return n.deleteVertexArray(A)}function f(A,L,U,C){let I=C.wireframe===!0,z=i[L.id];z===void 0&&(z={},i[L.id]=z);let F=A.isInstancedMesh===!0?A.id:0,G=z[F];G===void 0&&(G={},z[F]=G);let V=G[U.id];V===void 0&&(V={},G[U.id]=V);let te=V[I];return te===void 0&&(te=u(l()),V[I]=te),te}function u(A){let L=[],U=[],C=[];for(let I=0;I<t;I++)L[I]=0,U[I]=0,C[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:U,attributeDivisors:C,object:A,attributes:{},index:null}}function d(A,L,U,C){let I=r.attributes,z=L.attributes,F=0,G=U.getAttributes();for(let V in G)if(G[V].location>=0){let le=I[V],Ce=z[V];if(Ce===void 0&&(V==="instanceMatrix"&&A.instanceMatrix&&(Ce=A.instanceMatrix),V==="instanceColor"&&A.instanceColor&&(Ce=A.instanceColor)),le===void 0||le.attribute!==Ce||Ce&&le.data!==Ce.data)return!0;F++}return r.attributesNum!==F||r.index!==C}function x(A,L,U,C){let I={},z=L.attributes,F=0,G=U.getAttributes();for(let V in G)if(G[V].location>=0){let le=z[V];le===void 0&&(V==="instanceMatrix"&&A.instanceMatrix&&(le=A.instanceMatrix),V==="instanceColor"&&A.instanceColor&&(le=A.instanceColor));let Ce={};Ce.attribute=le,le&&le.data&&(Ce.data=le.data),I[V]=Ce,F++}r.attributes=I,r.attributesNum=F,r.index=C}function y(){let A=r.newAttributes;for(let L=0,U=A.length;L<U;L++)A[L]=0}function m(A){g(A,0)}function g(A,L){let U=r.newAttributes,C=r.enabledAttributes,I=r.attributeDivisors;U[A]=1,C[A]===0&&(n.enableVertexAttribArray(A),C[A]=1),I[A]!==L&&(n.vertexAttribDivisor(A,L),I[A]=L)}function S(){let A=r.newAttributes,L=r.enabledAttributes;for(let U=0,C=L.length;U<C;U++)L[U]!==A[U]&&(n.disableVertexAttribArray(U),L[U]=0)}function M(A,L,U,C,I,z,F){F===!0?n.vertexAttribIPointer(A,L,U,I,z):n.vertexAttribPointer(A,L,U,C,I,z)}function w(A,L,U,C){y();let I=C.attributes,z=U.getAttributes(),F=L.defaultAttributeValues;for(let G in z){let V=z[G];if(V.location>=0){let te=I[G];if(te===void 0&&(G==="instanceMatrix"&&A.instanceMatrix&&(te=A.instanceMatrix),G==="instanceColor"&&A.instanceColor&&(te=A.instanceColor)),te!==void 0){let le=te.normalized,Ce=te.itemSize,Fe=e.get(te);if(Fe===void 0)continue;let ie=Fe.buffer,ye=Fe.type,Te=Fe.bytesPerElement,Oe=ye===n.INT||ye===n.UNSIGNED_INT||te.gpuType===yl;if(te.isInterleavedBufferAttribute){let pe=te.data,Ke=pe.isInterleavedBuffer===!0?pe.stride:pe.itemSize,Et=te.offset;if(pe.isInstancedInterleavedBuffer||pe.isInstancedBufferAttribute){for(let Je=0;Je<V.locationSize;Je++)g(V.location+Je,pe.meshPerAttribute);A.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=pe.meshPerAttribute*pe.count)}else for(let Je=0;Je<V.locationSize;Je++)m(V.location+Je);n.bindBuffer(n.ARRAY_BUFFER,ie);for(let Je=0;Je<V.locationSize;Je++)M(V.location+Je,Ce/V.locationSize,ye,le,Ke*Te,(Et+Ce/V.locationSize*Je)*Te,Oe)}else{if(te.isInstancedBufferAttribute){for(let pe=0;pe<V.locationSize;pe++)g(V.location+pe,te.meshPerAttribute);A.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let pe=0;pe<V.locationSize;pe++)m(V.location+pe);n.bindBuffer(n.ARRAY_BUFFER,ie);for(let pe=0;pe<V.locationSize;pe++)M(V.location+pe,Ce/V.locationSize,ye,le,Ce*Te,Ce/V.locationSize*pe*Te,Oe)}}else if(F!==void 0){let le=F[G];if(le!==void 0)switch(le.length){case 2:n.vertexAttrib2fv(V.location,le);break;case 3:n.vertexAttrib3fv(V.location,le);break;case 4:n.vertexAttrib4fv(V.location,le);break;default:n.vertexAttrib1fv(V.location,le)}}}}S()}function _(){T();for(let A in i){let L=i[A];for(let U in L){let C=L[U];for(let I in C){let z=C[I];for(let F in z)h(z[F].object),delete z[F];delete C[I]}}delete i[A]}}function b(A){if(i[A.id]===void 0)return;let L=i[A.id];for(let U in L){let C=L[U];for(let I in C){let z=C[I];for(let F in z)h(z[F].object),delete z[F];delete C[I]}}delete i[A.id]}function p(A){for(let L in i){let U=i[L];for(let C in U){let I=U[C];if(I[A.id]===void 0)continue;let z=I[A.id];for(let F in z)h(z[F].object),delete z[F];delete I[A.id]}}}function v(A){for(let L in i){let U=i[L],C=A.isInstancedMesh===!0?A.id:0,I=U[C];if(I!==void 0){for(let z in I){let F=I[z];for(let G in F)h(F[G].object),delete F[G];delete I[z]}delete U[C],Object.keys(U).length===0&&delete i[L]}}}function T(){E(),o=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:T,resetDefaultState:E,dispose:_,releaseStatesOfGeometry:b,releaseStatesOfObject:v,releaseStatesOfProgram:p,initAttributes:y,enableAttribute:m,disableUnusedAttributes:S}}function Zx(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function o(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let d=0;d<h;d++)u+=c[d];t.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Jx(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let p=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(p){return!(p!==bi&&i.convert(p)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(p){let v=p===Mi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(p!==Yn&&p!==li&&!v&&i.convert(p)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(p){if(p==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(rt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&rt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&rt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),S=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),w=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),_=n.getParameter(n.MAX_SAMPLES),b=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:x,maxTextureSize:y,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:S,maxVaryings:M,maxFragmentUniforms:w,maxSamples:_,samples:b}}function jx(n){let e=this,t=null,i=0,s=!1,r=!1,o=new _i,a=new ct,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||i!==0||s;return s=u,i=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){t=h(f,u,0)},this.setState=function(f,u,d){let x=f.clippingPlanes,y=f.clipIntersection,m=f.clipShadows,g=n.get(f);if(!s||x===null||x.length===0||r&&!m)r?h(null):c();else{let S=r?0:i,M=S*4,w=g.clippingState||null;l.value=w,w=h(x,u,M,d);for(let _=0;_!==M;++_)w[_]=t[_];g.clippingState=w,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(f,u,d,x){let y=f!==null?f.length:0,m=null;if(y!==0){if(m=l.value,x!==!0||m===null){let g=d+y*4,S=u.matrixWorldInverse;a.getNormalMatrix(S),(m===null||m.length<g)&&(m=new Float32Array(g));for(let M=0,w=d;M!==y;++M,w+=4)o.copy(f[M]).applyMatrix4(S,a),o.normal.toArray(m,w),m[w+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}var Zo=class extends Gn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new To(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ai(5,5,5),r=new dn({name:"CubemapFromEquirect",uniforms:er(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:An,blending:js});r.uniforms.tEquirect.value=t;let o=new Dt(s,r),a=t.minFilter;return t.minFilter===is&&(t.minFilter=Tn),new Vr(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},cd=256,Kx=3,$x=20,Ld=256,Dd=16,Qx=3,e1=new q,t1=new nt,nc=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Vr(1,10,null),this._boxMesh=new Dt(new ai(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=e1}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,x=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(t1));let m=new Vr(i,s,h);return m.position.copy(a),m.update(l,e),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=x,e.background=y,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=fd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ud(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(cd,sd(e))}_fromTexture(e,t){e.mapping===$s||e.mapping===Xr?this._setSize(e.image.length===0?cd:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=hd(e,!1,!1),i=Math.log2(e)-Kx;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=hd(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===$s||e.mapping===Xr?(this._cubemapMaterial===null&&(this._cubemapMaterial=fd()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ud()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=n1(),this._integrationMaterial=i1());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Dd);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-Qx)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(Ld*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=s1());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(r,0,i)}};function hd(n,e,t){return new Zo(n,{minFilter:is,generateMipmaps:e,type:Mi,colorSpace:xo,depthBuffer:t})}function Jo(n,e,t){return new dn({name:n,uniforms:e,vertexShader:vt.cube_vert,fragmentShader:t,side:An,blending:js,depthTest:!1,depthWrite:!1})}function n1(){return Jo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ld}u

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
	`)}function i1(){return Jo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Dd}},`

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
	`)}function s1(){return Jo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${$x}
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
	`)}function ud(){return Jo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function fd(){return Jo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function r1(n){let e=new WeakMap,t=new WeakMap,i=null;function s(u,d=!1){return u==null?null:d?o(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===ml||d===gl)if(e.has(u)){let x=e.get(u).texture;return a(x,u.mapping)}else{let x=u.image;if(x&&x.height>0){let y=new Zo(x.height);return y.fromEquirectangularTexture(n,u),e.set(u,y),u.addEventListener("dispose",c),a(y.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,x=d===ml||d===gl,y=d===$s||d===Xr;if(x||y){let m=t.get(u),g=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return i===null&&(i=new nc(n)),m=x?i.fromEquirectangular(u,m):i.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),m.texture;if(m!==void 0)return m.texture;{let S=u.image;return x&&S&&S.height>0||y&&S&&l(S)?(i===null&&(i=new nc(n)),m=x?i.fromEquirectangular(u):i.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function a(u,d){return d===ml?u.mapping=$s:d===gl&&(u.mapping=Xr),u}function l(u){let d=0,x=6;for(let y=0;y<x;y++)u[y]!==void 0&&d++;return d===x}function c(u){let d=u.target;d.removeEventListener("dispose",c);let x=e.get(d);x!==void 0&&(e.delete(d),x.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let x=t.get(d);x!==void 0&&(t.delete(d),x.dispose())}function f(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function o1(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&mo("WebGLRenderer: "+i+" extension not supported."),s}}}function a1(n,e,t,i){let s={},r=new WeakMap,o=new FinalizationRegistry(x=>delete s[x]);function a(x){l(x.target)}function l(x){x.index!==null&&e.remove(x.index);for(let m in x.attributes)e.remove(x.attributes[m]);x.removeEventListener("dispose",a),delete s[x.id],o.unregister(x);let y=r.get(x);y&&(e.remove(y),r.delete(x)),i.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,t.memory.geometries--}function c(x,y){return s[y.id]!==void 0||(y.addEventListener("dispose",a),s[y.id]=new WeakRef(y),o.register(y,y.id,y),t.memory.geometries++),y}function h(x){let y=x.attributes;for(let m in y)e.update(y[m],n.ARRAY_BUFFER)}function f(x){let y=x.index,m=x.attributes.position,g=0;if(m===void 0)return;let S=y!==null?y.array.length:m.array.length/3-1,M=m.count>=65535?So:bo,w=new M(Math.ceil(S/3)*6,1),_=w.array;if(y!==null){let p=y.array;g=y.version;for(let v=0,T=0;v<S;v+=3){let E=p[v+0],A=p[v+1],L=p[v+2];_[T++]=E,_[T++]=A,_[T++]=A,_[T++]=L,_[T++]=L,_[T++]=E}}else{g=m.version;for(let p=0,v=0;p<S;p+=3){let T=p+0,E=p+1,A=p+2;_[v++]=T,_[v++]=E,_[v++]=E,_[v++]=A,_[v++]=A,_[v++]=T}}w.version=g;let b=r.get(x);b&&e.remove(b),r.set(x,w)}function u(x){let y=r.get(x);if(y){let m=x.index;m!==null&&y.version<m.version&&f(x)}else f(x);return r.get(x)}function d(){for(let x in s){let y=s[x].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:u,dispose:d}}function l1(n,e,t){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,u){n.drawElements(i,u,r,f*o),t.update(u,i,1)}function c(f,u,d){d!==0&&(n.drawElementsInstanced(i,u,r,f*o,d),t.update(u,i,d))}function h(f,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,f,0,d);let y=0;for(let m=0;m<d;m++)y+=u[m];t.update(y,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function c1(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:lt("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function h1(n,e,t){let i=new WeakMap,s=new Jt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=i.get(a);if(u===void 0||u.count!==f){let T=function(){p.dispose(),i.delete(a),a.removeEventListener("dispose",T)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],S=a.morphAttributes.color||[],M=0;d===!0&&(M=1),x===!0&&(M=2),y===!0&&(M=3);let w=a.attributes.position.count*M,_=1;w>e.maxTextureSize&&(_=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);let b=new Float32Array(w*_*4*f),p=new _o(b,w,_,f);p.type=li,p.needsUpdate=!0;let v=M*4;for(let E=0;E<f;E++){let A=m[E],L=g[E],U=S[E],C=w*_*4*E;for(let I=0;I<A.count;I++){let z=I*v;d===!0&&(s.fromBufferAttribute(A,I),b[C+z+0]=s.x,b[C+z+1]=s.y,b[C+z+2]=s.z,b[C+z+3]=0),x===!0&&(s.fromBufferAttribute(L,I),b[C+z+4]=s.x,b[C+z+5]=s.y,b[C+z+6]=s.z,b[C+z+7]=0),y===!0&&(s.fromBufferAttribute(U,I),b[C+z+8]=s.x,b[C+z+9]=s.y,b[C+z+10]=s.z,b[C+z+11]=U.itemSize===4?s.w:1)}}u={count:f,texture:p,size:new gt(w,_)},i.set(a,u),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let d=0;for(let y=0;y<c.length;y++)d+=c[y];let x=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",x),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function u1(n,e,t,i,s){let r=new WeakMap;function o(c){let h=s.render.frame,f=c.geometry,u=e.get(c,f);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var f1={[gh]:"LINEAR_TONE_MAPPING",[xh]:"REINHARD_TONE_MAPPING",[yh]:"CINEON_TONE_MAPPING",[_h]:"ACES_FILMIC_TONE_MAPPING",[Mh]:"AGX_TONE_MAPPING",[bh]:"NEUTRAL_TONE_MAPPING",[vh]:"CUSTOM_TONE_MAPPING"};function d1(n,e,t,i,s,r){let o=new Gn(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Bt;h.setAttribute("position",new mt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new mt([0,2,0,0,2,0],2));let f=new el({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Dt(h,f),d=new Uo(-1,1,1,-1,0,1),x=null,y=null,m=!1,g,S=null,M=[],w=!1;this.setSize=function(_,b){o.setSize(_,b),a!==null&&a.setSize(_,b),l!==null&&l.setSize(_,b);for(let p=0;p<M.length;p++){let v=M[p];v.setSize&&v.setSize(_,b)}},this.setEffects=function(_){M=_,w=M.length>0&&M[0].isRenderPass===!0;let b=o.width,p=o.height;M.length>0&&a===null&&(a=new Gn(b,p,{type:Mi,depthBuffer:!1,stencilBuffer:!1}),l=new Gn(b,p,{type:Mi,depthBuffer:!1,stencilBuffer:!1}));let v=s===!0&&M.some(T=>T.needsDepthTexture===!0);v!==(o.depthTexture!==null)&&(v===!0&&c===null&&(c=new ts(b,p),r===!0&&(c.format=ss,c.type=Qs)),o.dispose(),o.depthTexture=v?c:null,o.resolveDepthBuffer=v,o.storeMultisampledDepthBuffer=v);for(let T=0;T<M.length;T++){let E=M[T];E.setSize&&E.setSize(b,p),v&&E.needsDepthTexture===!0&&E.setDepthTexture&&E.setDepthTexture(c)}},this.begin=function(_,b){if(m||_.toneMapping===Ni&&M.length===0)return!1;if(S=b,b!==null){let p=b.width,v=b.height;(o.width!==p||o.height!==v)&&this.setSize(p,v)}return w===!1&&_.setRenderTarget(o),g=_.toneMapping,_.toneMapping=Ni,!0},this.hasRenderPass=function(){return w},this.end=function(_,b){_.toneMapping=g,m=!0;let p=o,v=a;for(let T=0;T<M.length;T++){let E=M[T];E.enabled!==!1&&(E.render(_,v,p,b),E.needsSwap!==!1&&(p=v,v=v===a?l:a))}if(x!==_.outputColorSpace||y!==_.toneMapping){x=_.outputColorSpace,y=_.toneMapping,f.defines={},At.getTransfer(x)===Ft&&(f.defines.SRGB_TRANSFER="");let T=f1[y];T&&(f.defines[T]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=p.texture,_.setRenderTarget(S),_.render(u,d),S=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),f.dispose()}}var Nd=new Nn,Ud=new ts(1,1),zd=new Ao(1),Fd=new _o,Od=new Ka,kd=new To,dd=[],pd=[],md=new Float32Array(16),gd=new Float32Array(9),xd=new Float32Array(4);function Jr(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=dd[s];if(r===void 0&&(r=new Float32Array(s),dd[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function pn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function mn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function sc(n,e){let t=pd[e];t===void 0&&(t=new Int32Array(e),pd[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function p1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function m1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pn(t,e))return;n.uniform2fv(this.addr,e),mn(t,e)}}function g1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(pn(t,e))return;n.uniform3fv(this.addr,e),mn(t,e)}}function x1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pn(t,e))return;n.uniform4fv(this.addr,e),mn(t,e)}}function y1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(pn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),mn(t,e)}else{if(pn(t,i))return;xd.set(i),n.uniformMatrix2fv(this.addr,!1,xd),mn(t,i)}}function _1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(pn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),mn(t,e)}else{if(pn(t,i))return;gd.set(i),n.uniformMatrix3fv(this.addr,!1,gd),mn(t,i)}}function v1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(pn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),mn(t,e)}else{if(pn(t,i))return;md.set(i),n.uniformMatrix4fv(this.addr,!1,md),mn(t,i)}}function M1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function b1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pn(t,e))return;n.uniform2iv(this.addr,e),mn(t,e)}}function S1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(pn(t,e))return;n.uniform3iv(this.addr,e),mn(t,e)}}function w1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pn(t,e))return;n.uniform4iv(this.addr,e),mn(t,e)}}function T1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function A1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pn(t,e))return;n.uniform2uiv(this.addr,e),mn(t,e)}}function E1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(pn(t,e))return;n.uniform3uiv(this.addr,e),mn(t,e)}}function C1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pn(t,e))return;n.uniform4uiv(this.addr,e),mn(t,e)}}function rc(n){return n.version===0&&(n.compareFunction=Lh,n.needsUpdate=!0),n}function R1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=rc(Ud):r=Nd,t.setTexture2D(e||r,s)}function P1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Od,s)}function I1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=rc(zd):r=kd,t.setTextureCube(e||r,s)}function L1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Fd,s)}function D1(n){switch(n){case 5126:return p1;case 35664:return m1;case 35665:return g1;case 35666:return x1;case 35674:return y1;case 35675:return _1;case 35676:return v1;case 5124:case 35670:return M1;case 35667:case 35671:return b1;case 35668:case 35672:return S1;case 35669:case 35673:return w1;case 5125:return T1;case 36294:return A1;case 36295:return E1;case 36296:return C1;case 35678:case 36198:case 36298:case 36306:case 35682:return R1;case 35679:case 36299:case 36307:return P1;case 35680:case 36300:case 36308:case 36293:return I1;case 36289:case 36303:case 36311:case 36292:return L1}}function N1(n,e){n.uniform1fv(this.addr,e)}function U1(n,e){let t=Jr(e,this.size,2);n.uniform2fv(this.addr,t)}function z1(n,e){let t=Jr(e,this.size,3);n.uniform3fv(this.addr,t)}function F1(n,e){let t=Jr(e,this.size,4);n.uniform4fv(this.addr,t)}function O1(n,e){let t=Jr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function k1(n,e){let t=Jr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function B1(n,e){let t=Jr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function G1(n,e){n.uniform1iv(this.addr,e)}function V1(n,e){n.uniform2iv(this.addr,e)}function H1(n,e){n.uniform3iv(this.addr,e)}function W1(n,e){n.uniform4iv(this.addr,e)}function X1(n,e){n.uniform1uiv(this.addr,e)}function Y1(n,e){n.uniform2uiv(this.addr,e)}function q1(n,e){n.uniform3uiv(this.addr,e)}function Z1(n,e){n.uniform4uiv(this.addr,e)}function J1(n,e,t){let i=this.cache,s=e.length,r=sc(t,s);pn(i,r)||(n.uniform1iv(this.addr,r),mn(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=rc(Ud):o=Nd;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function j1(n,e,t){let i=this.cache,s=e.length,r=sc(t,s);pn(i,r)||(n.uniform1iv(this.addr,r),mn(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Od,r[o])}function K1(n,e,t){let i=this.cache,s=e.length,r=sc(t,s);pn(i,r)||(n.uniform1iv(this.addr,r),mn(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=rc(zd):o=kd;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function $1(n,e,t){let i=this.cache,s=e.length,r=sc(t,s);pn(i,r)||(n.uniform1iv(this.addr,r),mn(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Fd,r[o])}function Q1(n){switch(n){case 5126:return N1;case 35664:return U1;case 35665:return z1;case 35666:return F1;case 35674:return O1;case 35675:return k1;case 35676:return B1;case 5124:case 35670:return G1;case 35667:case 35671:return V1;case 35668:case 35672:return H1;case 35669:case 35673:return W1;case 5125:return X1;case 36294:return Y1;case 36295:return q1;case 36296:return Z1;case 35678:case 36198:case 36298:case 36306:case 35682:return J1;case 35679:case 36299:case 36307:return j1;case 35680:case 36300:case 36308:case 36293:return K1;case 36289:case 36303:case 36311:case 36292:return $1}}var qh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=D1(t.type)}},Zh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Q1(t.type)}},Jh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},Xh=/(\w+)(\])?(\[|\.)?/g;function yd(n,e){n.seq.push(e),n.map[e.id]=e}function ey(n,e,t){let i=n.name,s=i.length;for(Xh.lastIndex=0;;){let r=Xh.exec(i),o=Xh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){yd(t,c===void 0?new qh(a,n,e):new Zh(a,n,e));break}else{let f=t.map[a];f===void 0&&(f=new Jh(a),yd(t,f)),t=f}}}var Zr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);ey(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function _d(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var ty=37297,ny=0;function iy(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var vd=new ct;function sy(n){At._getMatrix(vd,At.workingColorSpace,n);let e=`mat3( ${vd.elements.map(t=>t.toFixed(4))} )`;switch(At.getTransfer(n)){case yo:return[e,"LinearTransferOETF"];case Ft:return[e,"sRGBTransferOETF"];default:return rt("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Md(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+iy(n.getShaderSource(e),a)}else return r}function ry(n,e){let t=sy(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var oy={[gh]:"Linear",[xh]:"Reinhard",[yh]:"Cineon",[_h]:"ACESFilmic",[Mh]:"AgX",[bh]:"Neutral",[vh]:"Custom"};function ay(n,e){let t=oy[e];return t===void 0?(rt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var tc=new q;function ly(){At.getLuminanceCoefficients(tc);let n=tc.x.toFixed(4),e=tc.y.toFixed(4),t=tc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function cy(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(qo).join(`
`)}function hy(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function uy(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function qo(n){return n!==""}function bd(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Sd(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var fy=/^[ \t]*#include +<([\w\d./]+)>/gm;function jh(n){return n.replace(fy,dy)}function dy(n,e){let t=vt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return jh(t)}var py=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wd(n){return n.replace(py,my)}function my(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Td(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var gy={[Js]:"SHADOWMAP_TYPE_PCF",[Hr]:"SHADOWMAP_TYPE_VSM"};function xy(n){return gy[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var yy={[Xr]:"ENVMAP_MODE_REFRACTION"};function _y(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":yy[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var vy={[zo]:"ENVMAP_BLENDING_MULTIPLY",[Vf]:"ENVMAP_BLENDING_MIX",[Hf]:"ENVMAP_BLENDING_ADD"};function My(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":vy[n.combine]||"ENVMAP_BLENDING_NONE"}function by(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=xy(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=_y(t),f=My(t),u=cy(t),d=hy(r),x=s.createProgram(),y,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(qo).join(`
`),y.length>0&&(y+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(qo).join(`
`),m.length>0&&(m+=`
`)):(y=[Td(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(qo).join(`
`),m=[Td(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ni?"#define TONE_MAPPING":"",t.toneMapping!==Ni?vt.tonemapping_pars_fragment:"",t.toneMapping!==Ni?ay("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",vt.colorspace_pars_fragment,ry("linearToOutputTexel",t.outputColorSpace),ly(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(qo).join(`
`)),o=jh(o),o=bd(o,t),o=Sd(o,t),a=jh(a),a=bd(a,t),a=Sd(a,t),o=wd(o),a=wd(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,y=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,m=["#define varying in",t.glslVersion===Dh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Dh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let S=g+y+o,M=g+m+a,w=_d(s,s.VERTEX_SHADER,S),_=_d(s,s.FRAGMENT_SHADER,M);s.attachShader(x,w),s.attachShader(x,_),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function b(E){if(n.debug.checkShaderErrors){let A=s.getProgramInfoLog(x)||"",L=s.getShaderInfoLog(w)||"",U=s.getShaderInfoLog(_)||"",C=A.trim(),I=L.trim(),z=U.trim(),F=!0,G=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(F=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,w,_);else{let V=Md(s,w,"vertex"),te=Md(s,_,"fragment");lt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+C+`
`+V+`
`+te)}else C!==""?rt("WebGLProgram: Program Info Log:",C):(I===""||z==="")&&(G=!1);G&&(E.diagnostics={runnable:F,programLog:C,vertexShader:{log:I,prefix:y},fragmentShader:{log:z,prefix:m}})}s.deleteShader(w),s.deleteShader(_),p=new Zr(s,x),v=uy(s,x)}let p;this.getUniforms=function(){return p===void 0&&b(this),p};let v;this.getAttributes=function(){return v===void 0&&b(this),v};let T=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=s.getProgramParameter(x,ty)),T},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ny++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=w,this.fragmentShader=_,this}var Sy=0,Kh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new $h(e),t.set(e,i)),i}},$h=class{constructor(e){this.id=Sy++,this.code=e,this.usedTimes=0}};function wy(n){return n===Cs||n===Vo||n===Ho}function Ty(n,e,t,i,s,r){let o=new vo,a=new Kh,l=new Set,c=[],h=new Map,f=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(p){return l.add(p),p===0?"uv":`uv${p}`}function x(p,v,T,E,A,L){let U=E.fog,C=A.geometry,I=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?E.environment:null,z=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,F=e.get(p.envMap||I,z),G=u[p.type],V=i.precision;p.precision!==null&&(V=i.getMaxPrecision(p.precision),V!==p.precision&&rt("WebGLProgram.getParameters:",p.precision,"not supported, using",V,"instead."));let te=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,le=te!==void 0?te.length:0,Ce=0;C.morphAttributes.position!==void 0&&(Ce=1),C.morphAttributes.normal!==void 0&&(Ce=2),C.morphAttributes.color!==void 0&&(Ce=3);let Fe,ie,ye,Te;if(G){let Re=zi[G];Fe=Re.vertexShader,ie=Re.fragmentShader}else{Fe=p.vertexShader,ie=p.fragmentShader;let Re=a.getVertexShaderStage(p),Ot=a.getFragmentShaderStage(p);a.update(p,Re,Ot),ye=Re.id,Te=Ot.id}let Oe=n.getRenderTarget(),pe=n.state.buffers.depth.getReversed(),Ke=A.isInstancedMesh===!0,Et=A.isBatchedMesh===!0,Je=!!p.map,X=!!p.matcap,K=!!F,fe=K&&F.isPMREMTexture===!0,Ue=!!p.aoMap,it=!!p.lightMap,Wt=!!p.bumpMap&&p.wireframe===!1,Vt=!!p.normalMap,at=!!p.displacementMap,ee=!!p.emissiveMap,ke=!!p.metalnessMap,Ge=!!p.roughnessMap,ht=p.anisotropy>0,D=p.clearcoat>0,Kt=p.diffuseRoughness>0,xt=p.dispersion>0,ft=p.retroreflectivity>0,Se=p.iridescence>0,$t=p.sheen>0,$e=p.transmission>0,st=ht&&!!p.anisotropyMap,N=D&&!!p.clearcoatMap,R=D&&!!p.clearcoatNormalMap,Z=D&&!!p.clearcoatRoughnessMap,xe=Kt&&!!p.diffuseRoughnessMap,ce=Se&&!!p.iridescenceMap,_e=Se&&!!p.iridescenceThicknessMap,we=$t&&!!p.sheenColorMap,se=$t&&!!p.sheenRoughnessMap,oe=!!p.specularMap,ve=!!p.specularColorMap,B=!!p.specularIntensityMap,O=$e&&!!p.transmissionMap,Y=$e&&!!p.thicknessMap,re=!!p.gradientMap,he=!!p.alphaMap,de=p.alphaTest>0,Ae=!!p.alphaHash,je=!!p.extensions,me=Ni;p.toneMapped&&(Oe===null||Oe.isXRRenderTarget===!0)&&(me=n.toneMapping);let We=fe?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,et={shaderID:G,shaderType:p.type,shaderName:p.name,vertexShader:Fe,fragmentShader:ie,defines:p.defines,customVertexShaderID:ye,customFragmentShaderID:Te,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:V,batching:Et,batchingColor:Et&&A._colorsTexture!==null,instancing:Ke,instancingColor:Ke&&A.instanceColor!==null,instancingMorph:Ke&&A.morphTexture!==null,outputColorSpace:Oe===null?n.outputColorSpace:Oe.isXRRenderTarget===!0?Oe.texture.colorSpace:At.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:Je,matcap:X,envMap:K,envMapMode:K&&F.mapping,envMapPMREM:fe,envMapMaxLod:fe?We.length-1:null,envMapSize:fe?We[0].width:null,aoMap:Ue,lightMap:it,bumpMap:Wt,normalMap:Vt,displacementMap:at,emissiveMap:ee,normalMapObjectSpace:Vt&&p.normalMapType===Yf,normalMapTangentSpace:Vt&&p.normalMapType===Wo,packedNormalMap:Vt&&p.normalMapType===Wo&&wy(p.normalMap.format),metalnessMap:ke,roughnessMap:Ge,anisotropy:ht,anisotropyMap:st,clearcoat:D,clearcoatMap:N,clearcoatNormalMap:R,clearcoatRoughnessMap:Z,diffuseRoughness:Kt,diffuseRoughnessMap:xe,dispersion:xt,retroreflection:ft,iridescence:Se,iridescenceMap:ce,iridescenceThicknessMap:_e,sheen:$t,sheenColorMap:we,sheenRoughnessMap:se,specularMap:oe,specularColorMap:ve,specularIntensityMap:B,transmission:$e,transmissionMap:O,thicknessMap:Y,gradientMap:re,opaque:p.transparent===!1&&p.blending===Wr&&p.alphaToCoverage===!1,alphaMap:he,alphaTest:de,alphaHash:Ae,combine:p.combine,mapUv:Je&&d(p.map.channel),aoMapUv:Ue&&d(p.aoMap.channel),lightMapUv:it&&d(p.lightMap.channel),bumpMapUv:Wt&&d(p.bumpMap.channel),normalMapUv:Vt&&d(p.normalMap.channel),displacementMapUv:at&&d(p.displacementMap.channel),emissiveMapUv:ee&&d(p.emissiveMap.channel),metalnessMapUv:ke&&d(p.metalnessMap.channel),roughnessMapUv:Ge&&d(p.roughnessMap.channel),anisotropyMapUv:st&&d(p.anisotropyMap.channel),clearcoatMapUv:N&&d(p.clearcoatMap.channel),clearcoatNormalMapUv:R&&d(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Z&&d(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:xe&&d(p.diffuseRoughnessMap.channel),iridescenceMapUv:ce&&d(p.iridescenceMap.channel),iridescenceThicknessMapUv:_e&&d(p.iridescenceThicknessMap.channel),sheenColorMapUv:we&&d(p.sheenColorMap.channel),sheenRoughnessMapUv:se&&d(p.sheenRoughnessMap.channel),specularMapUv:oe&&d(p.specularMap.channel),specularColorMapUv:ve&&d(p.specularColorMap.channel),specularIntensityMapUv:B&&d(p.specularIntensityMap.channel),transmissionMapUv:O&&d(p.transmissionMap.channel),thicknessMapUv:Y&&d(p.thicknessMap.channel),alphaMapUv:he&&d(p.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(Vt||ht),vertexNormals:!!C.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:A.isPoints===!0&&!!C.attributes.uv&&(Je||he),fog:!!U,useFog:p.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||C.attributes.normal===void 0&&Vt===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:pe,skinning:A.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:le,morphTextureStride:Ce,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numLightProbeGrids:L.filter(Re=>Re.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:n.shadowMap.enabled&&T.length>0,shadowMapType:n.shadowMap.type,toneMapping:me,decodeVideoTexture:Je&&p.map.isVideoTexture===!0&&At.getTransfer(p.map.colorSpace)===Ft,decodeVideoTextureEmissive:ee&&p.emissiveMap.isVideoTexture===!0&&At.getTransfer(p.emissiveMap.colorSpace)===Ft,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===sn,flipSided:p.side===An,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:je&&p.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(je&&p.extensions.multiDraw===!0||Et)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return et.vertexUv1s=l.has(1),et.vertexUv2s=l.has(2),et.vertexUv3s=l.has(3),l.clear(),et}function y(p){let v=[];if(p.shaderID?v.push(p.shaderID):(v.push(p.customVertexShaderID),v.push(p.customFragmentShaderID)),p.defines!==void 0)for(let T in p.defines)v.push(T),v.push(p.defines[T]);return p.isRawShaderMaterial===!1&&(m(v,p),g(v,p),v.push(n.outputColorSpace)),v.push(p.customProgramCacheKey),v.join()}function m(p,v){p.push(v.precision),p.push(v.outputColorSpace),p.push(v.envMapMode),p.push(v.envMapPMREM),p.push(v.envMapMaxLod),p.push(v.envMapSize),p.push(v.mapUv),p.push(v.alphaMapUv),p.push(v.lightMapUv),p.push(v.aoMapUv),p.push(v.bumpMapUv),p.push(v.normalMapUv),p.push(v.displacementMapUv),p.push(v.emissiveMapUv),p.push(v.metalnessMapUv),p.push(v.roughnessMapUv),p.push(v.anisotropyMapUv),p.push(v.clearcoatMapUv),p.push(v.clearcoatNormalMapUv),p.push(v.clearcoatRoughnessMapUv),p.push(v.diffuseRoughnessMapUv),p.push(v.iridescenceMapUv),p.push(v.iridescenceThicknessMapUv),p.push(v.sheenColorMapUv),p.push(v.sheenRoughnessMapUv),p.push(v.specularMapUv),p.push(v.specularColorMapUv),p.push(v.specularIntensityMapUv),p.push(v.transmissionMapUv),p.push(v.thicknessMapUv),p.push(v.combine),p.push(v.fogExp2),p.push(v.sizeAttenuation),p.push(v.morphTargetsCount),p.push(v.numSunLights),p.push(v.numDirLights),p.push(v.numPointLights),p.push(v.numSpotLights),p.push(v.numSpotLightMaps),p.push(v.numHemiLights),p.push(v.numRectAreaLights),p.push(v.numSunLightShadows),p.push(v.numDirLightShadows),p.push(v.numPointLightShadows),p.push(v.numSpotLightShadows),p.push(v.numSpotLightShadowsWithMaps),p.push(v.numLightProbes),p.push(v.numLightProbeGrids),p.push(v.shadowMapType),p.push(v.toneMapping),p.push(v.numClippingPlanes),p.push(v.numClipIntersection),p.push(v.depthPacking)}function g(p,v){o.disableAll(),v.instancing&&o.enable(0),v.instancingColor&&o.enable(1),v.instancingMorph&&o.enable(2),v.matcap&&o.enable(3),v.envMap&&o.enable(4),v.normalMapObjectSpace&&o.enable(5),v.normalMapTangentSpace&&o.enable(6),v.clearcoat&&o.enable(7),v.iridescence&&o.enable(8),v.alphaTest&&o.enable(9),v.vertexColors&&o.enable(10),v.vertexAlphas&&o.enable(11),v.vertexUv1s&&o.enable(12),v.vertexUv2s&&o.enable(13),v.vertexUv3s&&o.enable(14),v.vertexTangents&&o.enable(15),v.anisotropy&&o.enable(16),v.alphaHash&&o.enable(17),v.batching&&o.enable(18),v.dispersion&&o.enable(19),v.retroreflection&&o.enable(24),v.diffuseRoughness&&o.enable(25),v.batchingColor&&o.enable(20),v.gradientMap&&o.enable(21),v.packedNormalMap&&o.enable(22),v.vertexNormals&&o.enable(23),p.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reversedDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),v.numLightProbeGrids>0&&o.enable(22),v.hasPositionAttribute&&o.enable(23),p.push(o.mask)}function S(p){let v=u[p.type],T;if(v){let E=zi[v];T=od.clone(E.uniforms)}else T=p.uniforms;return T}function M(p,v){let T=h.get(v);return T!==void 0?++T.usedTimes:(T=new by(n,v,p,s),c.push(T),h.set(v,T)),T}function w(p){if(--p.usedTimes===0){let v=c.indexOf(p);c[v]=c[c.length-1],c.pop(),h.delete(p.cacheKey),p.destroy()}}function _(p){a.remove(p)}function b(){a.dispose()}return{getParameters:x,getProgramCacheKey:y,getUniforms:S,acquireProgram:M,releaseProgram:w,releaseShaderCache:_,programs:c,dispose:b}}function Ay(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function Ey(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Ad(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Ed(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function a(u,d,x,y,m,g){let S=n[e];return S===void 0?(S={id:u.id,object:u,geometry:d,material:x,materialVariant:o(u),groupOrder:y,renderOrder:u.renderOrder,z:m,group:g},n[e]=S):(S.id=u.id,S.object=u,S.geometry=d,S.material=x,S.materialVariant=o(u),S.groupOrder=y,S.renderOrder=u.renderOrder,S.z=m,S.group=g),e++,S}function l(u,d,x,y,m,g,S){S.reversedDepth===!0&&(m=-m);let M=a(u,d,x,y,m,g);x.transmission>0?i.push(M):x.transparent===!0?s.push(M):t.push(M)}function c(u,d,x,y,m,g){let S=a(u,d,x,y,m,g);x.transmission>0?i.unshift(S):x.transparent===!0?s.unshift(S):t.unshift(S)}function h(u,d){t.length>1&&t.sort(u||Ey),i.length>1&&i.sort(d||Ad),s.length>1&&s.sort(d||Ad)}function f(){for(let u=e,d=n.length;u<d;u++){let x=n[u];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function Cy(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new Ed,n.set(i,[o])):s>=r.length?(o=new Ed,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function Ry(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new q,color:new nt};break;case"SpotLight":t={position:new q,direction:new q,color:new nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new q,color:new nt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new q,skyColor:new nt,groundColor:new nt};break;case"RectAreaLight":t={color:new nt,position:new q,halfWidth:new q,halfHeight:new q};break}return n[e.id]=t,t}}}function Py(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Iy=0;function Ly(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Dy(n){let e=new Ry,t=Py(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new q);let s=new q,r=new Gt,o=new Gt;function a(c){let h=0,f=0,u=0;for(let L=0;L<9;L++)i.probe[L].set(0,0,0);let d=0,x=0,y=0,m=0,g=0,S=0,M=0,w=0,_=0,b=0,p=0,v=0,T=0,E=0;c.sort(Ly);for(let L=0,U=c.length;L<U;L++){let C=c[L],I=C.color,z=C.intensity,F=C.distance,G=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===Cs?G=C.shadow.map.texture:G=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)h+=I.r*z,f+=I.g*z,u+=I.b*z;else if(C.isLightProbe){for(let V=0;V<9;V++)i.probe[V].addScaledVector(C.sh.coefficients[V],z);E++}else if(C.isSunLight){let V=e.get(C);if(V.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let te=C.shadow,le=t.get(C);le.shadowIntensity=te.intensity,le.shadowBias=te.bias,le.shadowNormalBias=te.normalBias,le.shadowRadius=te.radius,le.shadowMapSize.copy(te.mapSize).multiply(te.getFrameExtents()),i.sunShadow[x]=le,i.sunShadowMap[x]=G;let Ce=te.getViewportCount();for(let Fe=0;Fe<Ce;Fe++)i.sunShadowMatrix[y+Fe]=te.getMatrix(Fe),i.sunShadowCascade[y+Fe]=te._cascadeData[Fe];y+=Ce,x++}i.sun[d]=V,d++}else if(C.isDirectionalLight){let V=e.get(C);if(V.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let te=C.shadow,le=t.get(C);le.shadowIntensity=te.intensity,le.shadowBias=te.bias,le.shadowNormalBias=te.normalBias,le.shadowRadius=te.radius,le.shadowMapSize=te.mapSize,i.directionalShadow[m]=le,i.directionalShadowMap[m]=G,i.directionalShadowMatrix[m]=C.shadow.matrix,_++}i.directional[m]=V,m++}else if(C.isSpotLight){let V=e.get(C);V.position.setFromMatrixPosition(C.matrixWorld),V.color.copy(I).multiplyScalar(z),V.distance=F,V.coneCos=Math.cos(C.angle),V.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),V.decay=C.decay,i.spot[S]=V;let te=C.shadow;if(C.map&&(i.spotLightMap[v]=C.map,v++,te.updateMatrices(C),C.castShadow&&T++),i.spotLightMatrix[S]=te.matrix,C.castShadow){let le=t.get(C);le.shadowIntensity=te.intensity,le.shadowBias=te.bias,le.shadowNormalBias=te.normalBias,le.shadowRadius=te.radius,le.shadowMapSize=te.mapSize,i.spotShadow[S]=le,i.spotShadowMap[S]=G,p++}S++}else if(C.isRectAreaLight){let V=e.get(C);V.color.copy(I).multiplyScalar(z),V.halfWidth.set(C.width*.5,0,0),V.halfHeight.set(0,C.height*.5,0),i.rectArea[M]=V,M++}else if(C.isPointLight){let V=e.get(C);if(V.color.copy(C.color).multiplyScalar(C.intensity),V.distance=C.distance,V.decay=C.decay,C.castShadow){let te=C.shadow,le=t.get(C);le.shadowIntensity=te.intensity,le.shadowBias=te.bias,le.shadowNormalBias=te.normalBias,le.shadowRadius=te.radius,le.shadowMapSize=te.mapSize,le.shadowCameraNear=te.camera.near,le.shadowCameraFar=te.camera.far,i.pointShadow[g]=le,i.pointShadowMap[g]=G,i.pointShadowMatrix[g]=C.shadow.matrix,b++}i.point[g]=V,g++}else if(C.isHemisphereLight){let V=e.get(C);V.skyColor.copy(C.color).multiplyScalar(z),V.groundColor.copy(C.groundColor).multiplyScalar(z),i.hemi[w]=V,w++}}M>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=De.LTC_FLOAT_1,i.rectAreaLTC2=De.LTC_FLOAT_2):(i.rectAreaLTC1=De.LTC_HALF_1,i.rectAreaLTC2=De.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=u;let A=i.hash;(A.sunLength!==d||A.directionalLength!==m||A.pointLength!==g||A.spotLength!==S||A.rectAreaLength!==M||A.hemiLength!==w||A.numSunShadows!==x||A.numDirectionalShadows!==_||A.numPointShadows!==b||A.numSpotShadows!==p||A.numSpotMaps!==v||A.numLightProbes!==E)&&(i.sun.length=d,i.directional.length=m,i.spot.length=S,i.rectArea.length=M,i.point.length=g,i.hemi.length=w,i.sunShadow.length=x,i.sunShadowMap.length=x,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.directionalShadowMatrix.length=_,i.pointShadow.length=b,i.pointShadowMap.length=b,i.pointShadowMatrix.length=b,i.spotShadow.length=p,i.spotShadowMap.length=p,i.spotLightMatrix.length=p+v-T,i.spotLightMap.length=v,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=E,A.sunLength=d,A.directionalLength=m,A.pointLength=g,A.spotLength=S,A.rectAreaLength=M,A.hemiLength=w,A.numSunShadows=x,A.numDirectionalShadows=_,A.numPointShadows=b,A.numSpotShadows=p,A.numSpotMaps=v,A.numLightProbes=E,i.version=Iy++)}function l(c,h){let f=0,u=0,d=0,x=0,y=0,m=0,g=h.matrixWorldInverse;for(let S=0,M=c.length;S<M;S++){let w=c[S];if(w.isSunLight){let _=i.sun[f];_.direction.setFromMatrixPosition(w.matrixWorld),_.direction.transformDirection(g),f++}else if(w.isDirectionalLight){let _=i.directional[u];_.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),u++}else if(w.isSpotLight){let _=i.spot[x];_.position.setFromMatrixPosition(w.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),x++}else if(w.isRectAreaLight){let _=i.rectArea[y];_.position.setFromMatrixPosition(w.matrixWorld),_.position.applyMatrix4(g),o.identity(),r.copy(w.matrixWorld),r.premultiply(g),o.extractRotation(r),_.halfWidth.set(w.width*.5,0,0),_.halfHeight.set(0,w.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),y++}else if(w.isPointLight){let _=i.point[d];_.position.setFromMatrixPosition(w.matrixWorld),_.position.applyMatrix4(g),d++}else if(w.isHemisphereLight){let _=i.hemi[m];_.direction.setFromMatrixPosition(w.matrixWorld),_.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:i}}function Cd(n){let e=new Dy(n),t=[],i=[],s=[];function r(f){h.camera=f,t.length=0,i.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):t.push(f)}function a(f){i.push(f)}function l(){e.setup(t),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){e.setupView(t,f)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Ny(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Cd(n),e.set(s,[a])):r>=o.length?(a=new Cd(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var Uy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,zy=`uniform sampler2D shadow_pass;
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
}`,Fy=[new q(1,0,0),new q(-1,0,0),new q(0,1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1)],Oy=[new q(0,-1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1),new q(0,-1,0),new q(0,-1,0)],Rd=new Gt,Yo=new q,Yh=new q;function ky(n,e,t){let i=new vs,s=new gt,r=new gt,o=new Jt,a=new tl,l=new nl,c={},h=t.maxTextureSize,f={[Es]:An,[An]:Es,[sn]:sn},u=new dn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new gt},radius:{value:4}},vertexShader:Uy,fragmentShader:zy}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let x=new Bt;x.setAttribute("position",new nn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Dt(x,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Js;let g=this.type;this.render=function(b,p,v){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;this.type===Sf&&(rt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Js);let T=n.getRenderTarget(),E=n.getActiveCubeFace(),A=n.getActiveMipmapLevel(),L=n.state;L.setBlending(js),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let U=g!==this.type;U&&p.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(I=>I.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,I=b.length;C<I;C++){let z=b[C],F=z.shadow;if(F===void 0){rt("WebGLShadowMap:",z,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let G=F.getFrameExtents();s.multiply(G),r.copy(F.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/G.x),s.x=r.x*G.x,F.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/G.y),s.y=r.y*G.y,F.mapSize.y=r.y));let V=n.state.buffers.depth.getReversed();if(F.camera._reversedDepth=V,F.map===null||U===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===Hr){if(z.isPointLight){rt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new Gn(s.x,s.y,{format:Cs,type:Mi,minFilter:Tn,magFilter:Tn,generateMipmaps:!1}),F.map.texture.name=z.name+".shadowMap",F.map.depthTexture=new ts(s.x,s.y,li),F.map.depthTexture.name=z.name+".shadowMapDepth",F.map.depthTexture.format=$i,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=bn,F.map.depthTexture.magFilter=bn}else z.isPointLight?(F.map=new Zo(s.x),F.map.depthTexture=new Ao(s.x,vi)):(F.map=new Gn(s.x,s.y),F.map.depthTexture=new ts(s.x,s.y,vi)),F.map.depthTexture.name=z.name+".shadowMap",F.map.depthTexture.format=$i,this.type===Js?(F.map.depthTexture.compareFunction=V?Ih:Ph,F.map.depthTexture.minFilter=Tn,F.map.depthTexture.magFilter=Tn):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=bn,F.map.depthTexture.magFilter=bn);F.camera.updateProjectionMatrix()}F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==s.x||F.map.height!==s.y)&&F.map.setSize(s.x,s.y);let te=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();z.isPointLight!==!0&&F.updateMatrices(z,v);let le=(F.camera.layers.mask&4294967294)!==0?F.camera.layers:v.layers;for(let Ce=0;Ce<te;Ce++){let Fe=F.getCamera(Ce);if(z.isPointLight){let ie=F.camera,ye=F.matrix,Te=z.distance||ie.far;Te!==ie.far&&(ie.far=Te,ie.updateProjectionMatrix()),Yo.setFromMatrixPosition(z.matrixWorld),ie.position.copy(Yo),Yh.copy(ie.position),Yh.add(Fy[Ce]),ie.up.copy(Oy[Ce]),ie.lookAt(Yh),ie.updateMatrixWorld(),ye.makeTranslation(-Yo.x,-Yo.y,-Yo.z),Rd.multiplyMatrices(ie.projectionMatrix,ie.matrixWorldInverse),F._frustum.setFromProjectionMatrix(Rd,ie.coordinateSystem,ie.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)n.setRenderTarget(F.map,Ce),n.clear();else{Ce===0&&(n.setRenderTarget(F.map),n.clear());let ie=F.getViewport(Ce);o.set(r.x*ie.x,r.y*ie.y,r.x*ie.z,r.y*ie.w),L.viewport(o)}i=F.getFrustum(Ce),w(p,v,Fe,z,le,this.type)}F.isPointLightShadow!==!0&&this.type===Hr&&S(F,v),F.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(T,E,A)};function S(b,p){let v=e.update(y);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null?b.mapPass=new Gn(s.x,s.y,{format:Cs,type:Mi}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),u.uniforms.shadow_pass.value=b.map.depthTexture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,n.setRenderTarget(b.mapPass),n.clear(),n.renderBufferDirect(p,null,v,u,y,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,n.setRenderTarget(b.map),n.clear(),n.renderBufferDirect(p,null,v,d,y,null)}function M(b,p,v,T){let E=null,A=v.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(A!==void 0)E=A;else if(E=v.isPointLight===!0?l:a,n.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let L=E.uuid,U=p.uuid,C=c[L];C===void 0&&(C={},c[L]=C);let I=C[U];I===void 0&&(I=E.clone(),C[U]=I,p.addEventListener("dispose",_)),E=I}if(E.visible=p.visible,E.wireframe=p.wireframe,T===Hr?E.side=p.shadowSide!==null?p.shadowSide:p.side:E.side=p.shadowSide!==null?p.shadowSide:f[p.side],E.alphaMap=p.alphaMap,E.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,E.map=p.map,E.clipShadows=p.clipShadows,E.clippingPlanes=p.clippingPlanes,E.clipIntersection=p.clipIntersection,E.displacementMap=p.displacementMap,E.displacementScale=p.displacementScale,E.displacementBias=p.displacementBias,E.wireframeLinewidth=p.wireframeLinewidth,E.linewidth=p.linewidth,v.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let L=n.properties.get(E);L.light=v}return E}function w(b,p,v,T,E,A){if(b.visible===!1)return;if(b.layers.test(E)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&A===Hr)&&(!b.frustumCulled||b.intersectsFrustum(i))){b.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,b.matrixWorld);let C=e.update(b),I=b.material;if(Array.isArray(I)){let z=C.groups;for(let F=0,G=z.length;F<G;F++){let V=z[F],te=I[V.materialIndex];if(te&&te.visible){let le=M(b,te,T,A);b.onBeforeShadow(n,b,p,v,C,le,V),n.renderBufferDirect(v,null,C,le,b,V),b.onAfterShadow(n,b,p,v,C,le,V)}}}else if(I.visible){let z=M(b,I,T,A);b.onBeforeShadow(n,b,p,v,C,z,null),n.renderBufferDirect(v,null,C,z,b,null),b.onAfterShadow(n,b,p,v,C,z,null)}}let U=b.children;for(let C=0,I=U.length;C<I;C++)w(U[C],p,v,T,E,A)}function _(b){b.target.removeEventListener("dispose",_);for(let v in c){let T=c[v],E=b.target.uuid;E in T&&(T[E].dispose(),delete T[E])}}}function By(n,e){function t(){let B=!1,O=new Jt,Y=null,re=new Jt(0,0,0,0);return{setMask:function(he){Y!==he&&!B&&(n.colorMask(he,he,he,he),Y=he)},setLocked:function(he){B=he},setClear:function(he,de,Ae,je,me){me===!0&&(he*=je,de*=je,Ae*=je),O.set(he,de,Ae,je),re.equals(O)===!1&&(n.clearColor(he,de,Ae,je),re.copy(O))},reset:function(){B=!1,Y=null,re.set(-1,0,0,0)}}}function i(){let B=!1,O=!1,Y=null,re=null,he=null;return{setReversed:function(de){if(O!==de){let Ae=e.get("EXT_clip_control");de?Ae.clipControlEXT(Ae.LOWER_LEFT_EXT,Ae.ZERO_TO_ONE_EXT):Ae.clipControlEXT(Ae.LOWER_LEFT_EXT,Ae.NEGATIVE_ONE_TO_ONE_EXT),O=de;let je=he;he=null,this.setClear(je)}},getReversed:function(){return O},setTest:function(de){de?pe(n.DEPTH_TEST):Ke(n.DEPTH_TEST)},setMask:function(de){Y!==de&&!B&&(n.depthMask(de),Y=de)},setFunc:function(de){if(O&&(de=id[de]),re!==de){switch(de){case Ba:n.depthFunc(n.NEVER);break;case Ga:n.depthFunc(n.ALWAYS);break;case Va:n.depthFunc(n.LESS);break;case Cr:n.depthFunc(n.LEQUAL);break;case Ha:n.depthFunc(n.EQUAL);break;case Wa:n.depthFunc(n.GEQUAL);break;case Xa:n.depthFunc(n.GREATER);break;case Ya:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}re=de}},setLocked:function(de){B=de},setClear:function(de){he!==de&&(he=de,O&&(de=1-de),n.clearDepth(de))},reset:function(){B=!1,Y=null,re=null,he=null,O=!1}}}function s(){let B=!1,O=null,Y=null,re=null,he=null,de=null,Ae=null,je=null,me=null;return{setTest:function(We){B||(We?pe(n.STENCIL_TEST):Ke(n.STENCIL_TEST))},setMask:function(We){O!==We&&!B&&(n.stencilMask(We),O=We)},setFunc:function(We,et,Re){(Y!==We||re!==et||he!==Re)&&(n.stencilFunc(We,et,Re),Y=We,re=et,he=Re)},setOp:function(We,et,Re){(de!==We||Ae!==et||je!==Re)&&(n.stencilOp(We,et,Re),de=We,Ae=et,je=Re)},setLocked:function(We){B=We},setClear:function(We){me!==We&&(n.clearStencil(We),me=We)},reset:function(){B=!1,O=null,Y=null,re=null,he=null,de=null,Ae=null,je=null,me=null}}}let r=new t,o=new i,a=new s,l={},c=new WeakMap,h={},f={},u={},d=new WeakMap,x=[],y=null,m=!1,g=null,S=null,M=null,w=null,_=null,b=null,p=null,v=new nt(0,0,0),T=0,E=!1,A=null,L=null,U=null,C=null,I=null,z=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,G=0,V=n.getParameter(n.VERSION);V.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(V)[1]),F=G>=1):V.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),F=G>=2);let te=null,le={},Ce=n.getParameter(n.SCISSOR_BOX),Fe=n.getParameter(n.VIEWPORT),ie=new Jt().fromArray(Ce),ye=new Jt().fromArray(Fe);function Te(B,O,Y,re){let he=new Uint8Array(4),de=n.createTexture();n.bindTexture(B,de),n.texParameteri(B,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(B,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ae=0;Ae<Y;Ae++)B===n.TEXTURE_3D||B===n.TEXTURE_2D_ARRAY?n.texImage3D(O,0,n.RGBA,1,1,re,0,n.RGBA,n.UNSIGNED_BYTE,he):n.texImage2D(O+Ae,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,he);return de}let Oe={};Oe[n.TEXTURE_2D]=Te(n.TEXTURE_2D,n.TEXTURE_2D,1),Oe[n.TEXTURE_CUBE_MAP]=Te(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Oe[n.TEXTURE_2D_ARRAY]=Te(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Oe[n.TEXTURE_3D]=Te(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),pe(n.DEPTH_TEST),o.setFunc(Cr),Wt(!1),Vt(uh),pe(n.CULL_FACE),Ue(js);function pe(B){h[B]!==!0&&(n.enable(B),h[B]=!0)}function Ke(B){h[B]!==!1&&(n.disable(B),h[B]=!1)}function Et(B,O){return u[B]!==O?(n.bindFramebuffer(B,O),u[B]=O,B===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=O),B===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=O),!0):!1}function Je(B,O){let Y=x,re=!1;if(B){Y=d.get(O),Y===void 0&&(Y=[],d.set(O,Y));let he=B.textures;if(Y.length!==he.length||Y[0]!==n.COLOR_ATTACHMENT0){for(let de=0,Ae=he.length;de<Ae;de++)Y[de]=n.COLOR_ATTACHMENT0+de;Y.length=he.length,re=!0}}else Y[0]!==n.BACK&&(Y[0]=n.BACK,re=!0);re&&n.drawBuffers(Y)}function X(B){return y!==B?(n.useProgram(B),y=B,!0):!1}let K={[Ks]:n.FUNC_ADD,[Tf]:n.FUNC_SUBTRACT,[Af]:n.FUNC_REVERSE_SUBTRACT};K[Ef]=n.MIN,K[Cf]=n.MAX;let fe={[Rf]:n.ZERO,[Pf]:n.ONE,[If]:n.SRC_COLOR,[ph]:n.SRC_ALPHA,[Ff]:n.SRC_ALPHA_SATURATE,[Uf]:n.DST_COLOR,[Df]:n.DST_ALPHA,[Lf]:n.ONE_MINUS_SRC_COLOR,[mh]:n.ONE_MINUS_SRC_ALPHA,[zf]:n.ONE_MINUS_DST_COLOR,[Nf]:n.ONE_MINUS_DST_ALPHA,[Of]:n.CONSTANT_COLOR,[kf]:n.ONE_MINUS_CONSTANT_COLOR,[Bf]:n.CONSTANT_ALPHA,[Gf]:n.ONE_MINUS_CONSTANT_ALPHA};function Ue(B,O,Y,re,he,de,Ae,je,me,We){if(B===js){m===!0&&(Ke(n.BLEND),m=!1);return}if(m===!1&&(pe(n.BLEND),m=!0),B!==wf){if(B!==g||We!==E){if((S!==Ks||_!==Ks)&&(n.blendEquation(n.FUNC_ADD),S=Ks,_=Ks),We)switch(B){case Wr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ns:n.blendFunc(n.ONE,n.ONE);break;case fh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case dh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:lt("WebGLState: Invalid blending: ",B);break}else switch(B){case Wr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ns:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case fh:lt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case dh:lt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:lt("WebGLState: Invalid blending: ",B);break}M=null,w=null,b=null,p=null,v.set(0,0,0),T=0,g=B,E=We}return}he=he||O,de=de||Y,Ae=Ae||re,(O!==S||he!==_)&&(n.blendEquationSeparate(K[O],K[he]),S=O,_=he),(Y!==M||re!==w||de!==b||Ae!==p)&&(n.blendFuncSeparate(fe[Y],fe[re],fe[de],fe[Ae]),M=Y,w=re,b=de,p=Ae),(je.equals(v)===!1||me!==T)&&(n.blendColor(je.r,je.g,je.b,me),v.copy(je),T=me),g=B,E=!1}function it(B,O){B.side===sn?Ke(n.CULL_FACE):pe(n.CULL_FACE);let Y=B.side===An;O&&(Y=!Y),Wt(Y),B.blending===Wr&&B.transparent===!1?Ue(js):Ue(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),r.setMask(B.colorWrite);let re=B.stencilWrite;a.setTest(re),re&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),ee(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?pe(n.SAMPLE_ALPHA_TO_COVERAGE):Ke(n.SAMPLE_ALPHA_TO_COVERAGE)}function Wt(B){A!==B&&(B?n.frontFace(n.CW):n.frontFace(n.CCW),A=B)}function Vt(B){B!==Mf?(pe(n.CULL_FACE),B!==L&&(B===uh?n.cullFace(n.BACK):B===bf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ke(n.CULL_FACE),L=B}function at(B){B!==U&&(F&&n.lineWidth(B),U=B)}function ee(B,O,Y){B?(pe(n.POLYGON_OFFSET_FILL),(C!==O||I!==Y)&&(C=O,I=Y,o.getReversed()&&(O=-O,Y=-Y),n.polygonOffset(O,Y))):Ke(n.POLYGON_OFFSET_FILL)}function ke(B){B?pe(n.SCISSOR_TEST):Ke(n.SCISSOR_TEST)}function Ge(B){B===void 0&&(B=n.TEXTURE0+z-1),te!==B&&(n.activeTexture(B),te=B)}function ht(B,O,Y){Y===void 0&&(te===null?Y=n.TEXTURE0+z-1:Y=te);let re=le[Y];re===void 0&&(re={type:void 0,texture:void 0},le[Y]=re),(re.type!==B||re.texture!==O)&&(te!==Y&&(n.activeTexture(Y),te=Y),n.bindTexture(B,O||Oe[B]),re.type=B,re.texture=O)}function D(){let B=le[te];B!==void 0&&B.type!==void 0&&(n.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function Kt(){try{n.compressedTexImage2D(...arguments)}catch(B){lt("WebGLState:",B)}}function xt(){try{n.compressedTexImage3D(...arguments)}catch(B){lt("WebGLState:",B)}}function ft(){try{n.texSubImage2D(...arguments)}catch(B){lt("WebGLState:",B)}}function Se(){try{n.texSubImage3D(...arguments)}catch(B){lt("WebGLState:",B)}}function $t(){try{n.compressedTexSubImage2D(...arguments)}catch(B){lt("WebGLState:",B)}}function $e(){try{n.compressedTexSubImage3D(...arguments)}catch(B){lt("WebGLState:",B)}}function st(){try{n.texStorage2D(...arguments)}catch(B){lt("WebGLState:",B)}}function N(){try{n.texStorage3D(...arguments)}catch(B){lt("WebGLState:",B)}}function R(){try{n.texImage2D(...arguments)}catch(B){lt("WebGLState:",B)}}function Z(){try{n.texImage3D(...arguments)}catch(B){lt("WebGLState:",B)}}function xe(B){return f[B]!==void 0?f[B]:n.getParameter(B)}function ce(B,O){f[B]!==O&&(n.pixelStorei(B,O),f[B]=O)}function _e(B){ie.equals(B)===!1&&(n.scissor(B.x,B.y,B.z,B.w),ie.copy(B))}function we(B){ye.equals(B)===!1&&(n.viewport(B.x,B.y,B.z,B.w),ye.copy(B))}function se(B,O){let Y=c.get(O);Y===void 0&&(Y=new WeakMap,c.set(O,Y));let re=Y.get(B);re===void 0&&(re=n.getUniformBlockIndex(O,B.name),n.uniformBlockBinding(O,re,re),Y.set(B,re))}function oe(B,O,Y){let he=c.get(O).get(B);l[he]!==Y&&(n.bindBufferBase(n.UNIFORM_BUFFER,he,Y),l[he]=Y)}function ve(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},f={},te=null,le={},u={},l={},d=new WeakMap,x=[],y=null,m=!1,g=null,S=null,M=null,w=null,_=null,b=null,p=null,v=new nt(0,0,0),T=0,E=!1,A=null,L=null,U=null,C=null,I=null,ie.set(0,0,n.canvas.width,n.canvas.height),ye.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:pe,disable:Ke,bindFramebuffer:Et,drawBuffers:Je,useProgram:X,setBlending:Ue,setMaterial:it,setFlipSided:Wt,setCullFace:Vt,setLineWidth:at,setPolygonOffset:ee,setScissorTest:ke,activeTexture:Ge,bindTexture:ht,unbindTexture:D,compressedTexImage2D:Kt,compressedTexImage3D:xt,texImage2D:R,texImage3D:Z,pixelStorei:ce,getParameter:xe,updateUBOMapping:se,uniformBlockBinding:oe,texStorage2D:st,texStorage3D:N,texSubImage2D:ft,texSubImage3D:Se,compressedTexSubImage2D:$t,compressedTexSubImage3D:$e,scissor:_e,viewport:we,reset:ve}}function Gy(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new gt,h=new WeakMap,f=new Set,u,d=new WeakMap,x=new Set,y=new FinalizationRegistry(N=>x.delete(N)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(N,R){return m?new OffscreenCanvas(N,R):Pr("canvas")}function S(N,R,Z){let xe=1,ce=st(N);if((ce.width>Z||ce.height>Z)&&(xe=Z/Math.max(ce.width,ce.height)),xe<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let _e=Math.floor(xe*ce.width),we=Math.floor(xe*ce.height);u===void 0&&(u=g(_e,we));let se=R?g(_e,we):u;return se.width=_e,se.height=we,se.getContext("2d").drawImage(N,0,0,_e,we),rt("WebGLRenderer: Texture has been resized from ("+ce.width+"x"+ce.height+") to ("+_e+"x"+we+")."),se}else return"data"in N&&rt("WebGLRenderer: Image in DataTexture is too big ("+ce.width+"x"+ce.height+")."),N;return N}function M(N){return N.generateMipmaps}function w(N){n.generateMipmap(N)}function _(N){return N.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?n.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(N,R,Z,xe,ce,_e=!1){if(N!==null){if(n[N]!==void 0)return n[N];rt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let we;xe&&(we=e.get("EXT_texture_norm16"),we||rt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let se=R;if(R===n.RED&&(Z===n.FLOAT&&(se=n.R32F),Z===n.HALF_FLOAT&&(se=n.R16F),Z===n.UNSIGNED_BYTE&&(se=n.R8),Z===n.UNSIGNED_SHORT&&we&&(se=we.R16_EXT),Z===n.SHORT&&we&&(se=we.R16_SNORM_EXT)),R===n.RED_INTEGER&&(Z===n.UNSIGNED_BYTE&&(se=n.R8UI),Z===n.UNSIGNED_SHORT&&(se=n.R16UI),Z===n.UNSIGNED_INT&&(se=n.R32UI),Z===n.BYTE&&(se=n.R8I),Z===n.SHORT&&(se=n.R16I),Z===n.INT&&(se=n.R32I)),R===n.RG&&(Z===n.FLOAT&&(se=n.RG32F),Z===n.HALF_FLOAT&&(se=n.RG16F),Z===n.UNSIGNED_BYTE&&(se=n.RG8),Z===n.UNSIGNED_SHORT&&we&&(se=we.RG16_EXT),Z===n.SHORT&&we&&(se=we.RG16_SNORM_EXT)),R===n.RG_INTEGER&&(Z===n.UNSIGNED_BYTE&&(se=n.RG8UI),Z===n.UNSIGNED_SHORT&&(se=n.RG16UI),Z===n.UNSIGNED_INT&&(se=n.RG32UI),Z===n.BYTE&&(se=n.RG8I),Z===n.SHORT&&(se=n.RG16I),Z===n.INT&&(se=n.RG32I)),R===n.RGB_INTEGER&&(Z===n.UNSIGNED_BYTE&&(se=n.RGB8UI),Z===n.UNSIGNED_SHORT&&(se=n.RGB16UI),Z===n.UNSIGNED_INT&&(se=n.RGB32UI),Z===n.BYTE&&(se=n.RGB8I),Z===n.SHORT&&(se=n.RGB16I),Z===n.INT&&(se=n.RGB32I)),R===n.RGBA_INTEGER&&(Z===n.UNSIGNED_BYTE&&(se=n.RGBA8UI),Z===n.UNSIGNED_SHORT&&(se=n.RGBA16UI),Z===n.UNSIGNED_INT&&(se=n.RGBA32UI),Z===n.BYTE&&(se=n.RGBA8I),Z===n.SHORT&&(se=n.RGBA16I),Z===n.INT&&(se=n.RGBA32I)),R===n.RGB&&(Z===n.UNSIGNED_SHORT&&we&&(se=we.RGB16_EXT),Z===n.SHORT&&we&&(se=we.RGB16_SNORM_EXT),Z===n.UNSIGNED_INT_5_9_9_9_REV&&(se=n.RGB9_E5),Z===n.UNSIGNED_INT_10F_11F_11F_REV&&(se=n.R11F_G11F_B10F)),R===n.RGBA){let oe=_e?yo:At.getTransfer(ce);Z===n.FLOAT&&(se=n.RGBA32F),Z===n.HALF_FLOAT&&(se=n.RGBA16F),Z===n.UNSIGNED_BYTE&&(se=oe===Ft?n.SRGB8_ALPHA8:n.RGBA8),Z===n.UNSIGNED_SHORT&&we&&(se=we.RGBA16_EXT),Z===n.SHORT&&we&&(se=we.RGBA16_SNORM_EXT),Z===n.UNSIGNED_SHORT_4_4_4_4&&(se=n.RGBA4),Z===n.UNSIGNED_SHORT_5_5_5_1&&(se=n.RGB5_A1)}return(se===n.R16F||se===n.R32F||se===n.RG16F||se===n.RG32F||se===n.RGBA16F||se===n.RGBA32F)&&e.get("EXT_color_buffer_float"),se}function p(N,R){let Z;return N?R===null||R===vi||R===Qs?Z=n.DEPTH24_STENCIL8:R===li?Z=n.DEPTH32F_STENCIL8:R===Yr&&(Z=n.DEPTH24_STENCIL8,rt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===vi||R===Qs?Z=n.DEPTH_COMPONENT24:R===li?Z=n.DEPTH_COMPONENT32F:R===Yr&&(Z=n.DEPTH_COMPONENT16),Z}function v(N,R){return M(N)===!0||N.isFramebufferTexture&&N.minFilter!==bn&&N.minFilter!==Tn?Math.log2(Math.max(R.width,R.height))+1:N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?R.mipmaps.length:1}function T(N){let R=new WeakRef(N);i.get(N).__ref=R,x.add(R),y.register(N,R,R)}function E(N){let R=i.get(N).__ref;R!==void 0&&(x.delete(R),y.unregister(R))}function A(N){U(N.target)}function L(N){C(N.target)}function U(N){N.removeEventListener("dispose",A),E(N),z(N),N.isVideoTexture&&h.delete(N),N.isHTMLTexture&&f.delete(N)}function C(N){N.removeEventListener("dispose",L),E(N),G(N)}function I(){for(let N of x){let R=N.deref();R!==void 0&&(R.isRenderTarget===!0?C(R):U(R))}x.clear(),f.clear()}function z(N){let R=i.get(N);if(R.__webglInit===void 0)return;let Z=N.source,xe=d.get(Z);if(xe){let ce=xe[R.__cacheKey];ce.usedTimes--,ce.usedTimes===0&&F(N),Object.keys(xe).length===0&&d.delete(Z)}i.remove(N)}function F(N){let R=i.get(N);n.deleteTexture(R.__webglTexture);let Z=N.source,xe=d.get(Z);delete xe[R.__cacheKey],o.memory.textures--}function G(N){let R=i.get(N);R.__depthDisposeCallback&&R.__depthDisposeCallback();let Z=N.depthTexture;if(Z&&Z.renderTarget===N&&U(Z),N.isWebGLCubeRenderTarget)for(let ce=0;ce<6;ce++){if(Array.isArray(R.__webglFramebuffer[ce]))for(let _e=0;_e<R.__webglFramebuffer[ce].length;_e++)n.deleteFramebuffer(R.__webglFramebuffer[ce][_e]);else n.deleteFramebuffer(R.__webglFramebuffer[ce]);R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer[ce])}else{if(Array.isArray(R.__webglFramebuffer))for(let ce=0;ce<R.__webglFramebuffer.length;ce++)n.deleteFramebuffer(R.__webglFramebuffer[ce]);else n.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&n.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let ce=0;ce<R.__webglColorRenderbuffer.length;ce++)R.__webglColorRenderbuffer[ce]&&n.deleteRenderbuffer(R.__webglColorRenderbuffer[ce]);R.__webglDepthRenderbuffer&&n.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let xe=N.textures;for(let ce=0,_e=xe.length;ce<_e;ce++){let we=i.get(xe[ce]);we.__webglTexture&&(n.deleteTexture(we.__webglTexture),o.memory.textures--),i.remove(xe[ce])}i.remove(N)}let V=0;function te(){V=0}function le(){return V}function Ce(N){V=N}function Fe(){let N=V;return N>=s.maxTextures&&rt("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+s.maxTextures),V+=1,N}function ie(N){let R=[];return R.push(N.wrapS),R.push(N.wrapT),R.push(N.wrapR||0),R.push(N.magFilter),R.push(N.minFilter),R.push(N.anisotropy),R.push(N.internalFormat),R.push(N.format),R.push(N.type),R.push(N.generateMipmaps),R.push(N.mipmapsAutoUpdate),R.push(N.premultiplyAlpha),R.push(N.flipY),R.push(N.unpackAlignment),R.push(N.colorSpace),R.join()}function ye(N,R){let Z=i.get(N);if(N.isVideoTexture&&$t(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&Z.__version!==N.version){let xe=N.image;if(xe===null)rt("WebGLRenderer: Texture marked for update but no image data found.");else if(xe.complete===!1)rt("WebGLRenderer: Texture marked for update but image is incomplete");else{it(Z,N,R);return}}else N.isExternalTexture&&(Z.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,Z.__webglTexture,n.TEXTURE0+R)}function Te(N,R){let Z=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&Z.__version!==N.version){it(Z,N,R);return}else N.isExternalTexture&&(Z.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,Z.__webglTexture,n.TEXTURE0+R)}function Oe(N,R){let Z=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&Z.__version!==N.version){it(Z,N,R);return}t.bindTexture(n.TEXTURE_3D,Z.__webglTexture,n.TEXTURE0+R)}function pe(N,R){let Z=i.get(N);if(N.version>0&&Z.__version!==N.version){Wt(Z,N,R);return}t.bindTexture(n.TEXTURE_CUBE_MAP,Z.__webglTexture,n.TEXTURE0+R)}let Ke={[ys]:n.REPEAT,[Ei]:n.CLAMP_TO_EDGE,[_s]:n.MIRRORED_REPEAT},Et={[bn]:n.NEAREST,[Wf]:n.NEAREST_MIPMAP_NEAREST,[Fo]:n.NEAREST_MIPMAP_LINEAR,[Tn]:n.LINEAR,[xl]:n.LINEAR_MIPMAP_NEAREST,[is]:n.LINEAR_MIPMAP_LINEAR},Je={[Zf]:n.NEVER,[Lh]:n.ALWAYS,[Jf]:n.LESS,[Ph]:n.LEQUAL,[jf]:n.EQUAL,[Ih]:n.GEQUAL,[Kf]:n.GREATER,[$f]:n.NOTEQUAL};function X(N,R){if(R.type===li&&e.has("OES_texture_float_linear")===!1&&(R.magFilter===Tn||R.magFilter===xl||R.magFilter===Fo||R.magFilter===is||R.minFilter===Tn||R.minFilter===xl||R.minFilter===Fo||R.minFilter===is)&&rt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(N,n.TEXTURE_WRAP_S,Ke[R.wrapS]),n.texParameteri(N,n.TEXTURE_WRAP_T,Ke[R.wrapT]),(N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY)&&n.texParameteri(N,n.TEXTURE_WRAP_R,Ke[R.wrapR]),n.texParameteri(N,n.TEXTURE_MAG_FILTER,Et[R.magFilter]),n.texParameteri(N,n.TEXTURE_MIN_FILTER,Et[R.minFilter]),R.compareFunction&&(n.texParameteri(N,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(N,n.TEXTURE_COMPARE_FUNC,Je[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===bn||R.minFilter!==Fo&&R.minFilter!==is||R.type===li&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||i.get(R).__currentAnisotropy){let Z=e.get("EXT_texture_filter_anisotropic");n.texParameterf(N,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,s.getMaxAnisotropy())),i.get(R).__currentAnisotropy=R.anisotropy}}}function K(N,R){let Z=!1;N.__webglInit===void 0&&(N.__webglInit=!0,R.addEventListener("dispose",A),T(R));let xe=R.source,ce=d.get(xe);ce===void 0&&(ce={},d.set(xe,ce));let _e=ie(R);if(_e!==N.__cacheKey){ce[_e]===void 0&&(ce[_e]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,Z=!0),ce[_e].usedTimes++;let we=ce[N.__cacheKey];we!==void 0&&(ce[N.__cacheKey].usedTimes--,we.usedTimes===0&&F(R)),N.__cacheKey=_e,N.__webglTexture=ce[_e].texture}return Z}function fe(N,R,Z){return Math.floor(Math.floor(N/Z)/R)}function Ue(N,R,Z,xe){let _e=N.updateRanges;if(_e.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,R.width,R.height,Z,xe,R.data);else{_e.sort((B,O)=>B.start-O.start);let we=0;for(let B=1;B<_e.length;B++){let O=_e[we],Y=_e[B],re=O.start+O.count,he=fe(Y.start,R.width,4),de=fe(O.start,R.width,4);Y.start<=re+1&&he===de&&fe(Y.start+Y.count-1,R.width,4)===he?O.count=Math.max(O.count,Y.start+Y.count-O.start):(++we,_e[we]=Y)}_e.length=we+1;let se=t.getParameter(n.UNPACK_ROW_LENGTH),oe=t.getParameter(n.UNPACK_SKIP_PIXELS),ve=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,R.width);for(let B=0,O=_e.length;B<O;B++){let Y=_e[B],re=Math.floor(Y.start/4),he=Math.ceil(Y.count/4),de=re%R.width,Ae=Math.floor(re/R.width),je=he,me=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,de),t.pixelStorei(n.UNPACK_SKIP_ROWS,Ae),t.texSubImage2D(n.TEXTURE_2D,0,de,Ae,je,me,Z,xe,R.data)}N.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,se),t.pixelStorei(n.UNPACK_SKIP_PIXELS,oe),t.pixelStorei(n.UNPACK_SKIP_ROWS,ve)}}function it(N,R,Z){let xe=n.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(xe=n.TEXTURE_2D_ARRAY),R.isData3DTexture&&(xe=n.TEXTURE_3D);let ce=K(N,R),_e=R.source;t.bindTexture(xe,N.__webglTexture,n.TEXTURE0+Z);let we=i.get(_e);if(_e.version!==we.__version||ce===!0){if(t.activeTexture(n.TEXTURE0+Z),(typeof ImageBitmap<"u"&&R.image instanceof ImageBitmap)===!1){let me=At.getPrimaries(At.workingColorSpace),We=R.colorSpace===rs?null:At.getPrimaries(R.colorSpace),et=R.colorSpace===rs||me===We?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,et)}t.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment);let oe=S(R.image,!1,s.maxTextureSize);oe=$e(R,oe);let ve=r.convert(R.format,R.colorSpace),B=r.convert(R.type),O=b(R.internalFormat,ve,B,R.normalized,R.colorSpace,R.isVideoTexture);X(xe,R);let Y,re=R.mipmaps,he=R.isVideoTexture!==!0,de=we.__version===void 0||ce===!0,Ae=_e.dataReady,je=v(R,oe);if(R.isDepthTexture)O=p(R.format===ss,R.type),de&&(he?t.texStorage2D(n.TEXTURE_2D,1,O,oe.width,oe.height):t.texImage2D(n.TEXTURE_2D,0,O,oe.width,oe.height,0,ve,B,null));else if(R.isDataTexture)if(re.length>0){he&&de&&t.texStorage2D(n.TEXTURE_2D,je,O,re[0].width,re[0].height);for(let me=0,We=re.length;me<We;me++)Y=re[me],he?Ae&&t.texSubImage2D(n.TEXTURE_2D,me,0,0,Y.width,Y.height,ve,B,Y.data):t.texImage2D(n.TEXTURE_2D,me,O,Y.width,Y.height,0,ve,B,Y.data);R.generateMipmaps=!1}else he?(de&&t.texStorage2D(n.TEXTURE_2D,je,O,oe.width,oe.height),Ae&&Ue(R,oe,ve,B)):t.texImage2D(n.TEXTURE_2D,0,O,oe.width,oe.height,0,ve,B,oe.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){he&&de&&t.texStorage3D(n.TEXTURE_2D_ARRAY,je,O,re[0].width,re[0].height,oe.depth);for(let me=0,We=re.length;me<We;me++)if(Y=re[me],R.format!==bi)if(ve!==null)if(he){if(Ae)if(R.layerUpdates.size>0){let et=kh(Y.width,Y.height,R.format,R.type);for(let Re of R.layerUpdates){let Ot=Y.data.subarray(Re*et/Y.data.BYTES_PER_ELEMENT,(Re+1)*et/Y.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,me,0,0,Re,Y.width,Y.height,1,ve,Ot)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,me,0,0,0,Y.width,Y.height,oe.depth,ve,Y.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,me,O,Y.width,Y.height,oe.depth,0,Y.data,0,0);else rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else he?Ae&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,me,0,0,0,Y.width,Y.height,oe.depth,ve,B,Y.data):t.texImage3D(n.TEXTURE_2D_ARRAY,me,O,Y.width,Y.height,oe.depth,0,ve,B,Y.data);R.layerUpdates.size>0&&R.clearLayerUpdates()}else{he&&de&&t.texStorage2D(n.TEXTURE_2D,je,O,re[0].width,re[0].height);for(let me=0,We=re.length;me<We;me++)Y=re[me],R.format!==bi?ve!==null?he?Ae&&t.compressedTexSubImage2D(n.TEXTURE_2D,me,0,0,Y.width,Y.height,ve,Y.data):t.compressedTexImage2D(n.TEXTURE_2D,me,O,Y.width,Y.height,0,Y.data):rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):he?Ae&&t.texSubImage2D(n.TEXTURE_2D,me,0,0,Y.width,Y.height,ve,B,Y.data):t.texImage2D(n.TEXTURE_2D,me,O,Y.width,Y.height,0,ve,B,Y.data)}else if(R.isDataArrayTexture)if(he){if(de&&t.texStorage3D(n.TEXTURE_2D_ARRAY,je,O,oe.width,oe.height,oe.depth),Ae)if(R.layerUpdates.size>0){let me=kh(oe.width,oe.height,R.format,R.type);for(let We of R.layerUpdates){let et=oe.data.subarray(We*me/oe.data.BYTES_PER_ELEMENT,(We+1)*me/oe.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,We,oe.width,oe.height,1,ve,B,et)}R.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,ve,B,oe.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,O,oe.width,oe.height,oe.depth,0,ve,B,oe.data);else if(R.isData3DTexture)he?(de&&t.texStorage3D(n.TEXTURE_3D,je,O,oe.width,oe.height,oe.depth),Ae&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,ve,B,oe.data)):t.texImage3D(n.TEXTURE_3D,0,O,oe.width,oe.height,oe.depth,0,ve,B,oe.data);else if(R.isFramebufferTexture){if(de)if(he)t.texStorage2D(n.TEXTURE_2D,je,O,oe.width,oe.height);else{let me=oe.width,We=oe.height;for(let et=0;et<je;et++)t.texImage2D(n.TEXTURE_2D,et,O,me,We,0,ve,B,null),me>>=1,We>>=1}}else if(R.isHTMLTexture){if("texElementImage2D"in n){let me=n.canvas;if(me.hasAttribute("layoutsubtree")||me.setAttribute("layoutsubtree","true"),oe.parentNode!==me){me.appendChild(oe),f.add(R),me.onpaint=We=>{let et=We.changedElements;for(let Re of f)et.includes(Re.image)&&(Re.needsUpdate=!0)},me.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,oe);else{let et=n.RGBA,Re=n.RGBA,Ot=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,et,Re,Ot,oe)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(re.length>0){if(he&&de){let me=st(re[0]);t.texStorage2D(n.TEXTURE_2D,je,O,me.width,me.height)}for(let me=0,We=re.length;me<We;me++)Y=re[me],he?Ae&&t.texSubImage2D(n.TEXTURE_2D,me,0,0,ve,B,Y):t.texImage2D(n.TEXTURE_2D,me,O,ve,B,Y);R.generateMipmaps=!1}else if(he){if(de){let me=st(oe);t.texStorage2D(n.TEXTURE_2D,je,O,me.width,me.height)}Ae&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ve,B,oe)}else t.texImage2D(n.TEXTURE_2D,0,O,ve,B,oe);M(R)&&R.mipmapsAutoUpdate===!0&&w(xe),we.__version=_e.version,R.onUpdate&&R.onUpdate(R)}N.__version=R.version}function Wt(N,R,Z){if(R.image.length!==6)return;let xe=K(N,R),ce=R.source;t.bindTexture(n.TEXTURE_CUBE_MAP,N.__webglTexture,n.TEXTURE0+Z);let _e=i.get(ce);if(ce.version!==_e.__version||xe===!0){t.activeTexture(n.TEXTURE0+Z);let we=At.getPrimaries(At.workingColorSpace),se=R.colorSpace===rs?null:At.getPrimaries(R.colorSpace),oe=R.colorSpace===rs||we===se?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,oe);let ve=R.isCompressedTexture||R.image[0].isCompressedTexture,B=R.image[0]&&R.image[0].isDataTexture,O=[];for(let Re=0;Re<6;Re++)!ve&&!B?O[Re]=S(R.image[Re],!0,s.maxCubemapSize):O[Re]=B?R.image[Re].image:R.image[Re],O[Re]=$e(R,O[Re]);let Y=O[0],re=r.convert(R.format,R.colorSpace),he=r.convert(R.type),de=b(R.internalFormat,re,he,R.normalized,R.colorSpace),Ae=R.isVideoTexture!==!0,je=_e.__version===void 0||xe===!0,me=ce.dataReady,We=v(R,Y);X(n.TEXTURE_CUBE_MAP,R);let et;if(R.isDepthTexture){if(de=p(R.format===ss,R.type),je)if(Ae)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,de,Y.width,Y.height);else for(let Re=0;Re<6;Re++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,de,Y.width,Y.height,0,re,he,null)}else if(ve){Ae&&je&&t.texStorage2D(n.TEXTURE_CUBE_MAP,We,de,Y.width,Y.height);for(let Re=0;Re<6;Re++){et=O[Re].mipmaps;for(let Ot=0;Ot<et.length;Ot++){let yn=et[Ot];R.format!==bi?re!==null?Ae?me&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Ot,0,0,yn.width,yn.height,re,yn.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Ot,de,yn.width,yn.height,0,yn.data):rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ae?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Ot,0,0,yn.width,yn.height,re,he,yn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Ot,de,yn.width,yn.height,0,re,he,yn.data)}}}else{if(et=R.mipmaps,Ae&&je){et.length>0&&We++;let Re=st(O[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,We,de,Re.width,Re.height)}for(let Re=0;Re<6;Re++)if(B){Ae?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,0,0,O[Re].width,O[Re].height,re,he,O[Re].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,de,O[Re].width,O[Re].height,0,re,he,O[Re].data);for(let Ot=0;Ot<et.length;Ot++){let ls=et[Ot].image[Re].image;Ae?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Ot+1,0,0,ls.width,ls.height,re,he,ls.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Ot+1,de,ls.width,ls.height,0,re,he,ls.data)}}else{Ae?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,0,0,re,he,O[Re]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,de,re,he,O[Re]);for(let Ot=0;Ot<et.length;Ot++){let yn=et[Ot];Ae?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Ot+1,0,0,re,he,yn.image[Re]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Ot+1,de,re,he,yn.image[Re])}}}M(R)&&R.mipmapsAutoUpdate===!0&&w(n.TEXTURE_CUBE_MAP),_e.__version=ce.version,R.onUpdate&&R.onUpdate(R)}N.__version=R.version}function Vt(N,R,Z,xe,ce,_e){let we=r.convert(Z.format,Z.colorSpace),se=r.convert(Z.type),oe=b(Z.internalFormat,we,se,Z.normalized,Z.colorSpace),ve=i.get(R),B=i.get(Z);if(B.__renderTarget=R,!ve.__hasExternalTextures){let O=Math.max(1,R.width>>_e),Y=Math.max(1,R.height>>_e);ce===n.TEXTURE_3D||ce===n.TEXTURE_2D_ARRAY?t.texImage3D(ce,_e,oe,O,Y,R.depth,0,we,se,null):t.texImage2D(ce,_e,oe,O,Y,0,we,se,null)}t.bindFramebuffer(n.FRAMEBUFFER,N),Se(R)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,xe,ce,B.__webglTexture,0,ft(R)):(ce===n.TEXTURE_2D||ce>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ce<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,xe,ce,B.__webglTexture,_e),t.bindFramebuffer(n.FRAMEBUFFER,null)}function at(N,R,Z){if(n.bindRenderbuffer(n.RENDERBUFFER,N),R.depthBuffer){let xe=R.depthTexture,ce=xe&&xe.isDepthTexture?xe.type:null,_e=p(R.stencilBuffer,ce),we=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Se(R)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ft(R),_e,R.width,R.height):Z?n.renderbufferStorageMultisample(n.RENDERBUFFER,ft(R),_e,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,_e,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,we,n.RENDERBUFFER,N)}else{let xe=R.textures;for(let ce=0;ce<xe.length;ce++){let _e=xe[ce],we=r.convert(_e.format,_e.colorSpace),se=r.convert(_e.type),oe=b(_e.internalFormat,we,se,_e.normalized,_e.colorSpace);Se(R)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ft(R),oe,R.width,R.height):Z?n.renderbufferStorageMultisample(n.RENDERBUFFER,ft(R),oe,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,oe,R.width,R.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ee(N,R,Z){let xe=R.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,N),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ce=i.get(R.depthTexture);ce.__renderTarget=R;let _e=xe?R.depthTexture.image[0]:R.depthTexture.image;(!ce.__webglTexture||_e.width!==R.width||_e.height!==R.height)&&(_e.width=R.width,_e.height=R.height,R.depthTexture.needsUpdate=!0),xe?pe(R.depthTexture,0):ye(R.depthTexture,0);let we=ce.__webglTexture,se=ft(R),oe=xe?n.TEXTURE_CUBE_MAP_POSITIVE_X+Z:n.TEXTURE_2D,ve=R.depthTexture.format===ss?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(R.depthTexture.format===$i)Se(R)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ve,oe,we,0,se):n.framebufferTexture2D(n.FRAMEBUFFER,ve,oe,we,0);else if(R.depthTexture.format===ss)Se(R)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ve,oe,we,0,se):n.framebufferTexture2D(n.FRAMEBUFFER,ve,oe,we,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ke(N){let R=i.get(N),Z=N.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==N.depthTexture){let xe=N.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),xe){let ce=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,xe.removeEventListener("dispose",ce)};xe.addEventListener("dispose",ce),R.__depthDisposeCallback=ce}R.__boundDepthTexture=xe}if(N.depthTexture&&!R.__autoAllocateDepthBuffer)if(Z)for(let xe=0;xe<6;xe++)ee(R.__webglFramebuffer[xe],N,xe);else N.texture.mipmaps.length>0?ee(R.__webglFramebuffer[0],N,0):ee(R.__webglFramebuffer,N,0);else if(Z){R.__webglDepthbuffer=[];for(let xe=0;xe<6;xe++)if(t.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer[xe]),R.__webglDepthbuffer[xe]===void 0)R.__webglDepthbuffer[xe]=n.createRenderbuffer(),at(R.__webglDepthbuffer[xe],N,!1);else{let ce=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_e=R.__webglDepthbuffer[xe];n.bindRenderbuffer(n.RENDERBUFFER,_e),n.framebufferRenderbuffer(n.FRAMEBUFFER,ce,n.RENDERBUFFER,_e)}}else if(N.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=n.createRenderbuffer(),at(R.__webglDepthbuffer,N,!1);else{let ce=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_e=R.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,_e),n.framebufferRenderbuffer(n.FRAMEBUFFER,ce,n.RENDERBUFFER,_e)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ge(N,R,Z){let xe=i.get(N);R!==void 0&&Vt(xe.__webglFramebuffer,N,N.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Z!==void 0&&ke(N)}function ht(N){let R=N.texture,Z=i.get(N),xe=i.get(R);N.addEventListener("dispose",L),T(N);let ce=N.textures,_e=N.isWebGLCubeRenderTarget===!0,we=ce.length>1;if(we||(xe.__webglTexture===void 0&&(xe.__webglTexture=n.createTexture()),xe.__version=R.version,o.memory.textures++),_e){Z.__webglFramebuffer=[];for(let se=0;se<6;se++)if(R.mipmaps.length>0){Z.__webglFramebuffer[se]=[];for(let oe=0;oe<R.mipmaps.length;oe++)Z.__webglFramebuffer[se][oe]=n.createFramebuffer()}else Z.__webglFramebuffer[se]=n.createFramebuffer()}else{if(R.mipmaps.length>0){Z.__webglFramebuffer=[];for(let se=0;se<R.mipmaps.length;se++)Z.__webglFramebuffer[se]=n.createFramebuffer()}else Z.__webglFramebuffer=n.createFramebuffer();if(we)for(let se=0,oe=ce.length;se<oe;se++){let ve=i.get(ce[se]);ve.__webglTexture===void 0&&(ve.__webglTexture=n.createTexture(),o.memory.textures++)}if(N.samples>0&&Se(N)===!1){Z.__webglMultisampledFramebuffer=n.createFramebuffer(),Z.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let se=0;se<ce.length;se++){let oe=ce[se];Z.__webglColorRenderbuffer[se]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Z.__webglColorRenderbuffer[se]);let ve=r.convert(oe.format,oe.colorSpace),B=r.convert(oe.type),O=b(oe.internalFormat,ve,B,oe.normalized,oe.colorSpace,N.isXRRenderTarget===!0),Y=ft(N);n.renderbufferStorageMultisample(n.RENDERBUFFER,Y,O,N.width,N.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+se,n.RENDERBUFFER,Z.__webglColorRenderbuffer[se])}n.bindRenderbuffer(n.RENDERBUFFER,null),N.depthBuffer&&(Z.__webglDepthRenderbuffer=n.createRenderbuffer(),at(Z.__webglDepthRenderbuffer,N,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(_e){t.bindTexture(n.TEXTURE_CUBE_MAP,xe.__webglTexture),X(n.TEXTURE_CUBE_MAP,R);for(let se=0;se<6;se++)if(R.mipmaps.length>0)for(let oe=0;oe<R.mipmaps.length;oe++)Vt(Z.__webglFramebuffer[se][oe],N,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+se,oe);else Vt(Z.__webglFramebuffer[se],N,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0);M(R)?w(n.TEXTURE_CUBE_MAP):R.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),t.unbindTexture()}else if(we){for(let se=0,oe=ce.length;se<oe;se++){let ve=ce[se],B=i.get(ve),O=n.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(O=N.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(O,B.__webglTexture),X(O,ve),Vt(Z.__webglFramebuffer,N,ve,n.COLOR_ATTACHMENT0+se,O,0),M(ve)&&w(O)}t.unbindTexture()}else{let se=n.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(se=N.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(se,xe.__webglTexture),X(se,R),R.mipmaps.length>0)for(let oe=0;oe<R.mipmaps.length;oe++)Vt(Z.__webglFramebuffer[oe],N,R,n.COLOR_ATTACHMENT0,se,oe);else Vt(Z.__webglFramebuffer,N,R,n.COLOR_ATTACHMENT0,se,0);M(R)?w(se):R.mipmaps.length>0&&n.texParameteri(se,n.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),t.unbindTexture()}N.depthBuffer&&ke(N)}function D(N){let R=N.textures;for(let Z=0,xe=R.length;Z<xe;Z++){let ce=R[Z];if(M(ce)&&ce.mipmapsAutoUpdate===!0){let _e=_(N),we=i.get(ce).__webglTexture;t.bindTexture(_e,we),w(_e),t.unbindTexture()}}}let Kt=[];function xt(N){if(N.samples>0){if(Se(N)===!1){let R=N.textures,Z=N.width,xe=N.height,ce=n.COLOR_BUFFER_BIT,_e=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,we=i.get(N),se=R.length>1;if(se)for(let ve=0;ve<R.length;ve++)t.bindFramebuffer(n.FRAMEBUFFER,we.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ve,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,we.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ve,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,we.__webglMultisampledFramebuffer),N.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,we.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,we.__webglFramebuffer);for(let ve=0;ve<R.length;ve++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(ce|=n.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(ce|=n.STENCIL_BUFFER_BIT)),se){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,we.__webglColorRenderbuffer[ve]);let B=i.get(R[ve]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,B,0)}n.blitFramebuffer(0,0,Z,xe,0,0,Z,xe,ce,n.NEAREST),l===!0&&(Kt.length=0,Kt.push(n.COLOR_ATTACHMENT0+ve),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&Kt.push(_e),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Kt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),se)for(let ve=0;ve<R.length;ve++){t.bindFramebuffer(n.FRAMEBUFFER,we.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ve,n.RENDERBUFFER,we.__webglColorRenderbuffer[ve]);let B=i.get(R[ve]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,we.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ve,n.TEXTURE_2D,B,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,we.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&l){let R=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[R])}}}function ft(N){return Math.min(s.maxSamples,N.samples)}function Se(N){let R=i.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function $t(N){let R=o.render.frame;h.get(N)!==R&&(h.set(N,R),N.update())}function $e(N,R){let Z=N.colorSpace,xe=N.format,ce=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||Z!==xo&&Z!==rs&&(At.getTransfer(Z)===Ft?(xe!==bi||ce!==Yn)&&rt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):lt("WebGLTextures: Unsupported texture color space:",Z)),R}function st(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=Fe,this.resetTextureUnits=te,this.getTextureUnits=le,this.setTextureUnits=Ce,this.setTexture2D=ye,this.setTexture2DArray=Te,this.setTexture3D=Oe,this.setTextureCube=pe,this.rebindTextures=Ge,this.setupRenderTarget=ht,this.updateRenderTargetMipmap=D,this.updateMultisampleRenderTarget=xt,this.setupDepthRenderbuffer=ke,this.setupFrameBufferTexture=Vt,this.useMultisampledRTT=Se,this.dispose=I}function Vy(n,e){function t(i,s=rs){let r,o=At.getTransfer(s);if(i===Yn)return n.UNSIGNED_BYTE;if(i===_l)return n.UNSIGNED_SHORT_4_4_4_4;if(i===vl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Ah)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Eh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===wh)return n.BYTE;if(i===Th)return n.SHORT;if(i===Yr)return n.UNSIGNED_SHORT;if(i===yl)return n.INT;if(i===vi)return n.UNSIGNED_INT;if(i===li)return n.FLOAT;if(i===Mi)return n.HALF_FLOAT;if(i===Ch)return n.ALPHA;if(i===Rh)return n.RGB;if(i===bi)return n.RGBA;if(i===$i)return n.DEPTH_COMPONENT;if(i===ss)return n.DEPTH_STENCIL;if(i===qr)return n.RED;if(i===Ml)return n.RED_INTEGER;if(i===Cs)return n.RG;if(i===bl)return n.RG_INTEGER;if(i===Sl)return n.RGBA_INTEGER;if(i===Oo||i===ko||i===Bo||i===Go)if(o===Ft)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Oo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ko)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Oo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ko)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Bo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Go)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===wl||i===Tl||i===Al||i===El)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===wl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Tl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Al)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===El)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Cl||i===Rl||i===Pl||i===Il||i===Ll||i===Vo||i===Dl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Cl||i===Rl)return o===Ft?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Pl)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Il)return r.COMPRESSED_R11_EAC;if(i===Ll)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Vo)return r.COMPRESSED_RG11_EAC;if(i===Dl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Nl||i===Ul||i===zl||i===Fl||i===Ol||i===kl||i===Bl||i===Gl||i===Vl||i===Hl||i===Wl||i===Xl||i===Yl||i===ql)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Nl)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ul)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===zl)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Fl)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ol)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===kl)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Bl)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Gl)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Vl)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Hl)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Wl)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Xl)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Yl)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ql)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Zl||i===Jl||i===jl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Zl)return o===Ft?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Jl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===jl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Kl||i===$l||i===Ho||i===Ql)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Kl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===$l)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ho)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ql)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Qs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Hy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Wy=`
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

}`,Qh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Eo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new dn({vertexShader:Hy,fragmentShader:Wy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Dt(new Vn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},eu=class extends Ci{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,x=null,y=typeof XRWebGLBinding<"u",m=new Qh,g={},S=t.getContextAttributes(),M=null,w=null,_=[],b=[],p=new gt,v=null,T=null,E=new Mn;E.viewport=new Jt;let A=new Mn;A.viewport=new Jt;let L=[E,A],U=new dl,C=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ie){let ye=_[ie];return ye===void 0&&(ye=new Dr,_[ie]=ye),ye.getTargetRaySpace()},this.getControllerGrip=function(ie){let ye=_[ie];return ye===void 0&&(ye=new Dr,_[ie]=ye),ye.getGripSpace()},this.getHand=function(ie){let ye=_[ie];return ye===void 0&&(ye=new Dr,_[ie]=ye),ye.getHandSpace()};function z(ie){let ye=b.indexOf(ie.inputSource);if(ye===-1)return;let Te=_[ye];Te!==void 0&&(Te.update(ie.inputSource,ie.frame,c||o),Te.dispatchEvent({type:ie.type,data:ie.inputSource}))}function F(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",G);for(let ie=0;ie<_.length;ie++){let ye=b[ie];ye!==null&&(b[ie]=null,_[ie].disconnect(ye))}C=null,I=null,m.reset();for(let ie in g)delete g[ie];if(e.setRenderTarget(M),d=null,u=null,f=null,s=null,w=null,Fe.stop(),i.isPresenting=!1,e.setPixelRatio(v),e.setSize(p.width,p.height,!1),T!==null){let ie=T.camera;ie.fov=T.fov,ie.zoom=T.zoom,ie.updateProjectionMatrix(),T=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ie){r=ie,i.isPresenting===!0&&rt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ie){a=ie,i.isPresenting===!0&&rt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(ie){c=ie},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&y&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(ie){if(s=ie,s!==null){if(M=e.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",F),s.addEventListener("inputsourceschange",G),S.xrCompatible!==!0&&await t.makeXRCompatible(),v=e.getPixelRatio(),e.getSize(p),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Te=null,Oe=null,pe=null;S.depth&&(pe=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Te=S.stencil?ss:$i,Oe=S.stencil?Qs:vi);let Ke={colorFormat:t.RGBA8,depthFormat:pe,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Ke),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),w=new Gn(u.textureWidth,u.textureHeight,{format:bi,type:Yn,depthTexture:new ts(u.textureWidth,u.textureHeight,Oe,void 0,void 0,void 0,void 0,void 0,void 0,Te),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Te={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,Te),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),w=new Gn(d.framebufferWidth,d.framebufferHeight,{format:bi,type:Yn,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Fe.setContext(s),Fe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function G(ie){for(let ye=0;ye<ie.removed.length;ye++){let Te=ie.removed[ye],Oe=b.indexOf(Te);Oe>=0&&(b[Oe]=null,_[Oe].disconnect(Te))}for(let ye=0;ye<ie.added.length;ye++){let Te=ie.added[ye],Oe=b.indexOf(Te);if(Oe===-1){for(let Ke=0;Ke<_.length;Ke++)if(Ke>=b.length){b.push(Te),Oe=Ke;break}else if(b[Ke]===null){b[Ke]=Te,Oe=Ke;break}if(Oe===-1)break}let pe=_[Oe];pe&&pe.connect(Te)}}function V(ie,ye){ye===null?ie.matrixWorld.copy(ie.matrix):ie.matrixWorld.multiplyMatrices(ye.matrixWorld,ie.matrix),ie.matrixWorldInverse.copy(ie.matrixWorld).invert()}this.updateCamera=function(ie){if(s===null)return;let ye=ie.near,Te=ie.far;m.texture!==null&&(m.depthNear>0&&(ye=m.depthNear),m.depthFar>0&&(Te=m.depthFar)),U.near=A.near=E.near=ye,U.far=A.far=E.far=Te,(C!==U.near||I!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),C=U.near,I=U.far),U.layers.mask=ie.layers.mask|6,E.layers.mask=U.layers.mask&-5,A.layers.mask=U.layers.mask&-3;let Oe=ie.parent,pe=U.cameras;V(U,Oe);for(let Ke=0;Ke<pe.length;Ke++)V(pe[Ke],Oe);U.projectionMatrix.copy(E.projectionMatrix),U.projectionMatrixInverse.copy(E.projectionMatrixInverse),T===null&&ie.isPerspectiveCamera&&(T={camera:ie,fov:ie.fov,zoom:ie.zoom}),te(ie,U,Oe)};function te(ie,ye,Te){Te===null?ie.matrix.copy(ye.matrixWorld):(ie.matrix.copy(Te.matrixWorld),ie.matrix.invert(),ie.matrix.multiply(ye.matrixWorld)),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.updateMatrixWorld(!0),ie.projectionMatrix.copy(ye.projectionMatrix),ie.projectionMatrixInverse.copy(ye.projectionMatrixInverse),ie.isPerspectiveCamera&&(ie.fov=Za*2*Math.atan(1/ie.projectionMatrix.elements[5]),ie.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(ie){l=ie,u!==null&&(u.fixedFoveation=ie),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=ie)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(U)},this.getCameraTexture=function(ie){return g[ie]};let le=null;function Ce(ie,ye){if(h=ye.getViewerPose(c||o),x=ye,h!==null){let Te=h.views;d!==null&&(e.setRenderTargetFramebuffer(w,d.framebuffer),e.setRenderTarget(w));let Oe=!1;Te.length!==U.cameras.length&&(U.cameras.length=0,Oe=!0);for(let Je=0;Je<Te.length;Je++){let X=Te[Je],K=null;if(d!==null)K=d.getViewport(X);else{let Ue=f.getViewSubImage(u,X);K=Ue.viewport,Je===0&&(e.setRenderTargetTextures(w,Ue.colorTexture,Ue.depthStencilTexture),e.setRenderTarget(w))}let fe=L[Je];fe===void 0&&(fe=new Mn,fe.layers.enable(Je),fe.viewport=new Jt,L[Je]=fe),fe.matrix.fromArray(X.transform.matrix),fe.matrix.decompose(fe.position,fe.quaternion,fe.scale),fe.projectionMatrix.fromArray(X.projectionMatrix),fe.projectionMatrixInverse.copy(fe.projectionMatrix).invert(),fe.viewport.set(K.x,K.y,K.width,K.height),Je===0&&(U.matrix.copy(fe.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Oe===!0&&U.cameras.push(fe)}let pe=s.enabledFeatures;if(pe&&pe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){f=i.getBinding();let Je=f.getDepthInformation(Te[0]);Je&&Je.isValid&&Je.texture&&m.init(Je,s.renderState)}if(pe&&pe.includes("camera-access")&&y){e.state.unbindTexture(),f=i.getBinding();for(let Je=0;Je<Te.length;Je++){let X=Te[Je].camera;if(X){let K=g[X];K||(K=new Eo,g[X]=K);let fe=f.getCameraImage(X);K.sourceTexture=fe}}}}for(let Te=0;Te<_.length;Te++){let Oe=b[Te],pe=_[Te];Oe!==null&&pe!==void 0&&pe.update(Oe,ye,c||o)}le&&le(ie,ye),ye.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ye}),x=null}let Fe=new Pd;Fe.setAnimationLoop(Ce),this.setAnimationLoop=function(ie){le=ie},this.dispose=function(){}}},Xy=new Gt,Bd=new ct;Bd.set(-1,0,0,0,1,0,0,0,1);function Yy(n,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,zh(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,S,M,w){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),f(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),u(m,g),g.isMeshPhysicalMaterial&&d(m,g,w)):g.isMeshMatcapMaterial?(r(m,g),x(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),y(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,S,M):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===An&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===An&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let S=e.get(g),M=S.envMap,w=S.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(Xy.makeRotationFromEuler(w)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Bd),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,S,M){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*S,m.scale.value=M*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function f(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function u(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,S){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===An&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,g){g.matcap&&(m.matcap.value=g.matcap)}function y(m,g){let S=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function qy(n,e,t,i){let s={},r={};function o(S,M){let w=M.program;i.uniformBlockBinding(S,w,s[S.id])}function a(S,M){let w=s[S.id];w===void 0&&(x(S),w=l(S),s[S.id]=w,S.addEventListener("dispose",m));let _=M.program;i.updateUBOMapping(S,_);let b=e.render.frame;r[S.id]!==b&&(c(S),r[S.id]=b)}function l(S){let M=n.createBuffer(),w=S.__size,_=S.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,w,_),n.bindBuffer(n.UNIFORM_BUFFER,null),M}function c(S){let M=s[S.id],w=S.uniforms,_=S.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let b=0,p=w.length;b<p;b++){let v=w[b];if(Array.isArray(v))for(let T=0,E=v.length;T<E;T++)h(v[T],b,T,_);else h(v,b,0,_)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(S,M,w,_){if(u(S,M,w,_)===!0){let b=S.__offset,p=S.value;if(Array.isArray(p)){let v=0;for(let T=0;T<p.length;T++){let E=p[T],A=y(E,!0);f(E,S.__data,v),v+=A.storage/Float32Array.BYTES_PER_ELEMENT}}else f(p,S.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,b,S.__data)}}function f(S,M,w){typeof S=="number"||typeof S=="boolean"?M[w]=S:S.isMatrix3?(M[w]=S.elements[0],M[w+1]=S.elements[1],M[w+2]=S.elements[2],M[w+3]=0,M[w+4]=S.elements[3],M[w+5]=S.elements[4],M[w+6]=S.elements[5],M[w+7]=0,M[w+8]=S.elements[6],M[w+9]=S.elements[7],M[w+10]=S.elements[8],M[w+11]=0):ArrayBuffer.isView(S)?M.set(S.subarray(0,M.length-w),w):S.toArray(M,w)}function u(S,M,w,_){let b=S.value,p=M+"_"+w;if(Array.isArray(b)){_[p]===void 0&&(_[p]=[]);let v=_[p],T=!1;for(let E=0;E<b.length;E++)d(b[E],v,E)===!0&&(T=!0);return T}return d(b,_,p)}function d(S,M,w){if(M[w]===void 0)return typeof S=="number"||typeof S=="boolean"?M[w]=S:ArrayBuffer.isView(S)?M[w]=S.slice():M[w]=S.clone(),!0;{let _=M[w];if(typeof S=="number"||typeof S=="boolean"){if(_!==S)return M[w]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(_.equals(S)===!1)return _.copy(S),!0}}return!1}function x(S){let M=S.uniforms,w=0,_=16;for(let p=0,v=M.length;p<v;p++){let T=Array.isArray(M[p])?M[p]:[M[p]];for(let E=0,A=T.length;E<A;E++){let L=T[E],U=Array.isArray(L.value)?L.value:[L.value],C=Array.isArray(M[p])||Array.isArray(L.value),I=w;for(let F=0,G=U.length;F<G;F++){let V=U[F],te=y(V,C),le=w%_,Ce=le%te.boundary,Fe=le+Ce;w+=Ce,Fe!==0&&_-Fe<te.storage&&(w+=_-Fe),F===0&&(I=w),w+=te.storage}let z=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new z((w-I)/Float32Array.BYTES_PER_ELEMENT),L.__offset=I}}let b=w%_;return b>0&&(w+=_-b),S.__size=w,S.__cache={},this}function y(S,M){let w={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(w.boundary=4,w.storage=4):S.isVector2?(w.boundary=8,w.storage=8):S.isVector3||S.isColor?(w.boundary=16,w.storage=12):S.isVector4?(w.boundary=16,w.storage=16):S.isMatrix3?(w.boundary=16,w.storage=48):S.isMatrix4?(w.boundary=16,w.storage=64):S.isTexture?rt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(w.boundary=16,w.storage=S.byteLength):rt("WebGLRenderer: Unsupported uniform value type.",S),M===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function m(S){let M=S.target;M.removeEventListener("dispose",m),n.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function g(){for(let S in s)n.deleteBuffer(s[S]);s={},r={}}return{bind:o,update:a,dispose:g}}var Zy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ui=null;function Jy(){return Ui===null&&(Ui=new Xs(Zy,16,16,Cs,Mi),Ui.name="DFG_LUT",Ui.minFilter=Tn,Ui.magFilter=Tn,Ui.wrapS=Ei,Ui.wrapT=Ei,Ui.generateMipmaps=!1,Ui.needsUpdate=!0),Ui}var ic=class{constructor(e={}){let{canvas:t=ed(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=Yn}=e;this.isWebGLRenderer=!0;let x;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=i.getContextAttributes().alpha}else x=o;let y=d,m=new Set([Sl,bl,Ml]),g=new Set([Yn,vi,Yr,Qs,_l,vl]),S=new Uint32Array(4),M=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[]},_=null,b=null,p=[],v=[],T=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ni,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,A=!1,L=null,U=null,C=null,I=null;this._outputColorSpace=tn;let z=0,F=0,G=null,V=-1,te=null,le=new Jt,Ce=new Jt,Fe=null,ie=new nt(0),ye=0,Te=t.width,Oe=t.height,pe=1,Ke=null,Et=null,Je=new Jt(0,0,Te,Oe),X=new Jt(0,0,Te,Oe),K=!1,fe=new vs,Ue=new $a,it=!1,Wt=!1,Vt=new Gt,at=new q,ee=new Jt,ke={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ge=!1;function ht(){return G===null?pe:1}let D=i;function Kt(P,H){return t.getContext(P,H)}let xt,ft,Se,$t,$e,st,N,R,Z,xe,ce,_e,we,se,oe,ve,B,O,Y,re,he,de,Ae;try{let P={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",We,!1),t.addEventListener("webglcontextrestored",et,!1),t.addEventListener("webglcontextcreationerror",Re,!1),D===null){let H="webgl2";if(D=Kt(H,P),D===null)throw Kt(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}je()}catch(P){throw t.removeEventListener("webglcontextlost",We,!1),t.removeEventListener("webglcontextrestored",et,!1),t.removeEventListener("webglcontextcreationerror",Re,!1),lt("WebGLRenderer: "+P.message),P}function je(){xt=new o1(D),xt.init(),he=new Vy(D,xt),ft=new Jx(D,xt,e,he),Se=new By(D,xt),ft.reversedDepthBuffer&&u&&Se.buffers.depth.setReversed(!0),U=D.createFramebuffer(),C=D.createFramebuffer(),I=D.createFramebuffer(),$t=new c1(D),$e=new Ay,st=new Gy(D,xt,Se,$e,ft,he,$t),N=new r1(E),R=new u0(D),de=new qx(D,R),Z=new a1(D,R,$t,de),xe=new u1(D,Z,R,de,$t),O=new h1(D,ft,st),oe=new jx($e),ce=new Ty(E,N,xt,ft,de,oe),_e=new Yy(E,$e),we=new Cy,se=new Ny(xt),B=new Yx(E,N,Se,xe,x,l),ve=new ky(E,xe,ft),Ae=new qy(D,$t,ft,Se),Y=new Zx(D,xt,$t),re=new l1(D,xt,$t),$t.programs=ce.programs,E.capabilities=ft,E.extensions=xt,E.properties=$e,E.renderLists=we,E.shadowMap=ve,E.state=Se,E.info=$t}y!==Yn&&(T=new d1(y,t.width,t.height,a,s,r));let me=new eu(E,D);this.xr=me,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let P=xt.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=xt.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return pe},this.setPixelRatio=function(P){P!==void 0&&(pe=P,this.setSize(Te,Oe,!1))},this.getSize=function(P){return P.set(Te,Oe)},this.setSize=function(P,H,ne=!0){if(me.isPresenting){rt("WebGLRenderer: Can't change size while VR device is presenting.");return}Te=P,Oe=H,t.width=Math.floor(P*pe),t.height=Math.floor(H*pe),ne===!0&&(t.style.width=P+"px",t.style.height=H+"px"),T!==null&&T.setSize(t.width,t.height),this.setViewport(0,0,P,H)},this.getDrawingBufferSize=function(P){return P.set(Te*pe,Oe*pe).floor()},this.setDrawingBufferSize=function(P,H,ne){Te=P,Oe=H,pe=ne,t.width=Math.floor(P*ne),t.height=Math.floor(H*ne),this.setViewport(0,0,P,H)},this.setEffects=function(P){if(y===Yn){lt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(P){for(let H=0;H<P.length;H++)if(P[H].isOutputPass===!0){rt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(P||[])},this.getCurrentViewport=function(P){return P.copy(le)},this.getViewport=function(P){return P.copy(Je)},this.setViewport=function(P,H,ne,$){P.isVector4?Je.set(P.x,P.y,P.z,P.w):Je.set(P,H,ne,$),Se.viewport(le.copy(Je).multiplyScalar(ht()).round())},this.getScissor=function(P){return P.copy(X)},this.setScissor=function(P,H,ne,$){P.isVector4?X.set(P.x,P.y,P.z,P.w):X.set(P,H,ne,$),Se.scissor(Ce.copy(X).multiplyScalar(ht()).round())},this.getScissorTest=function(){return K},this.setScissorTest=function(P){Se.setScissorTest(K=P)},this.setOpaqueSort=function(P){Ke=P},this.setTransparentSort=function(P){Et=P},this.getClearColor=function(P){return P.copy(B.getClearColor())},this.setClearColor=function(){B.setClearColor(...arguments)},this.getClearAlpha=function(){return B.getClearAlpha()},this.setClearAlpha=function(){B.setClearAlpha(...arguments)},this.clear=function(P=!0,H=!0,ne=!0){let $=0;if(P){let Q=!1;if(G!==null){let Pe=G.texture.format;Q=m.has(Pe)}if(Q){let Pe=G.texture.type,Be=g.has(Pe),Ee=B.getClearColor(),Ne=B.getClearAlpha(),qe=Ee.r,dt=Ee.g,wt=Ee.b;Be?(S[0]=qe,S[1]=dt,S[2]=wt,S[3]=Ne,D.clearBufferuiv(D.COLOR,0,S)):(M[0]=qe,M[1]=dt,M[2]=wt,M[3]=Ne,D.clearBufferiv(D.COLOR,0,M))}else $|=D.COLOR_BUFFER_BIT}H&&($|=D.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ne&&($|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$!==0&&D.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(P){P.setRenderer(this),L=P},this.dispose=function(){t.removeEventListener("webglcontextlost",We,!1),t.removeEventListener("webglcontextrestored",et,!1),t.removeEventListener("webglcontextcreationerror",Re,!1),B.dispose(),we.dispose(),se.dispose(),st.dispose(),$e.dispose(),N.dispose(),xe.dispose(),Z.dispose(),de.dispose(),Ae.dispose(),ce.dispose(),me.dispose(),me.removeEventListener("sessionstart",vu),me.removeEventListener("sessionend",Mu),Fs.stop()};function We(P){P.preventDefault(),Nh("WebGLRenderer: Context Lost."),A=!0}function et(){Nh("WebGLRenderer: Context Restored."),A=!1;let P=$t.autoReset,H=ve.enabled,ne=ve.autoUpdate,$=ve.needsUpdate,Q=ve.type;je(),$t.autoReset=P,ve.enabled=H,ve.autoUpdate=ne,ve.needsUpdate=$,ve.type=Q}function Re(P){lt("WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function Ot(P){let H=P.target;H.removeEventListener("dispose",Ot),yn(H)}function yn(P){ls(P),$e.remove(P)}function ls(P){let H=$e.get(P).programs;H!==void 0&&(H.forEach(function(ne){ce.releaseProgram(ne)}),P.isShaderMaterial&&ce.releaseShaderCache(P))}this.renderBufferDirect=function(P,H,ne,$,Q,Pe){H===null&&(H=ke);let Be=Q.isMesh&&Q.matrixWorld.determinantAffine()<0,Ee=dm(P,H,ne,$,Q);Se.setMaterial($,Be);let Ne=ne.index,qe=1;if($.wireframe===!0){if(Ne=Z.getWireframeAttribute(ne),Ne===void 0)return;qe=2}let dt=ne.drawRange,wt=ne.attributes.position,Ve=dt.start*qe,Tt=(dt.start+dt.count)*qe;Pe!==null&&(Ve=Math.max(Ve,Pe.start*qe),Tt=Math.min(Tt,(Pe.start+Pe.count)*qe)),Ne!==null?(Ve=Math.max(Ve,0),Tt=Math.min(Tt,Ne.count)):wt!=null&&(Ve=Math.max(Ve,0),Tt=Math.min(Tt,wt.count));let on=Tt-Ve;if(on<0||on===1/0)return;de.setup(Q,$,Ee,ne,Ne);let Xt,Ht=Y;if(Ne!==null&&(Xt=R.get(Ne),Ht=re,Ht.setIndex(Xt)),Q.isMesh)$.wireframe===!0?(Se.setLineWidth($.wireframeLinewidth*ht()),Ht.setMode(D.LINES)):Ht.setMode(D.TRIANGLES);else if(Q.isLine){let Rn=$.linewidth;Rn===void 0&&(Rn=1),Se.setLineWidth(Rn*ht()),Q.isLineSegments?Ht.setMode(D.LINES):Q.isLineLoop?Ht.setMode(D.LINE_LOOP):Ht.setMode(D.LINE_STRIP)}else Q.isPoints?Ht.setMode(D.POINTS):Q.isSprite&&Ht.setMode(D.TRIANGLES);if(Q.isBatchedMesh)if(xt.get("WEBGL_multi_draw"))Ht.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{let Rn=Q._multiDrawStarts,He=Q._multiDrawCounts,On=Q._multiDrawCount,Ut=Ne?R.get(Ne).bytesPerElement:1,Os=$e.get($).currentProgram.getUniforms();for(let Pn=0;Pn<On;Pn++)Os.setValue(D,"_gl_DrawID",Pn),Ht.render(Rn[Pn]/Ut,He[Pn])}else if(Q.isInstancedMesh)Ht.renderInstances(Ve,on,Q.count);else if(ne.isInstancedBufferGeometry){let Rn=ne._maxInstanceCount!==void 0?ne._maxInstanceCount:1/0,He=Math.min(ne.instanceCount,Rn);Ht.renderInstances(Ve,on,He)}else Ht.render(Ve,on)};function _u(P,H,ne,$){L!==null&&P.isNodeMaterial&&L.setObject($,P),it===!0&&oe.setState(P,ne,!1),P.transparent===!0&&P.side===sn&&P.forceSinglePass===!1?(P.side=An,P.needsUpdate=!0,ao(P,H,$),P.side=Es,P.needsUpdate=!0,ao(P,H,$),P.side=sn):ao(P,H,$)}this.compile=function(P,H,ne=null){ne===null&&(ne=P),L!==null&&L.renderStart(P,H,ne),b=se.get(ne),b.init(H),v.push(b),ne.traverseVisible(function(Q){Q.isLight&&Q.layers.test(H.layers)&&(b.pushLight(Q),Q.castShadow&&b.pushShadow(Q))}),P!==ne&&P.traverseVisible(function(Q){Q.isLight&&Q.layers.test(H.layers)&&(b.pushLight(Q),Q.castShadow&&b.pushShadow(Q))}),b.setupLights(),L!==null&&L.updateLights(b.state.lightsArray),Wt=this.localClippingEnabled,it=oe.init(this.clippingPlanes,Wt),it===!0&&oe.setGlobalState(this.clippingPlanes,H),L!==null&&ve.render(b.state.shadowsArray,ne,H);let $=new Set;return P.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;let Pe=Q.material;if(Pe)if(Array.isArray(Pe))for(let Be=0;Be<Pe.length;Be++){let Ee=Pe[Be];_u(Ee,ne,H,Q),$.add(Ee)}else _u(Pe,ne,H,Q),$.add(Pe)}),b=v.pop(),L!==null&&L.renderEnd(),$},this.compileAsync=function(P,H,ne=null){let $=this.compile(P,H,ne);return new Promise(Q=>{function Pe(){if($.forEach(function(Be){let Ne=$e.get(Be).currentProgram;(Ne===void 0||Ne.isReady())&&$.delete(Be)}),$.size===0){Q(P);return}setTimeout(Pe,10)}xt.get("KHR_parallel_shader_compile")!==null?Pe():setTimeout(Pe,10)})};let Ec=null;function um(P){Ec&&Ec(P)}function vu(){Fs.stop()}function Mu(){Fs.start()}let Fs=new Pd;Fs.setAnimationLoop(um),typeof self<"u"&&Fs.setContext(self),this.setAnimationLoop=function(P){Ec=P,me.setAnimationLoop(P),P===null?Fs.stop():Fs.start()},me.addEventListener("sessionstart",vu),me.addEventListener("sessionend",Mu),this.render=function(P,H){if(H!==void 0&&H.isCamera!==!0){lt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;L!==null&&L.renderStart(P,H);let ne=me.enabled===!0&&me.isPresenting===!0,$=T!==null&&(G===null||ne)&&T.begin(E,G);if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),me.enabled===!0&&me.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(me.cameraAutoUpdate===!0&&me.updateCamera(H),H=me.getCamera()),P.isScene===!0&&P.onBeforeRender(E,P,H,G),b=se.get(P,v.length),b.init(H),b.state.textureUnits=st.getTextureUnits(),v.push(b),Vt.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),H.isArrayCamera?Ue.setFromArrayCamera(H):fe.setFromProjectionMatrix(Vt,oi,H.reversedDepth),Wt=this.localClippingEnabled,it=oe.init(this.clippingPlanes,Wt),_=we.get(P,p.length),_.init(),p.push(_),this.info.render.frame++,me.enabled===!0&&me.isPresenting===!0){let Be=E.xr.getDepthSensingMesh();Be!==null&&Cc(Be,H,-1/0,E.sortObjects)}Cc(P,H,0,E.sortObjects),_.finish(),L!==null&&L.updateLights(b.state.lightsArray),E.sortObjects===!0&&_.sort(Ke,Et),Ge=me.enabled===!1||me.isPresenting===!1||me.hasDepthSensing()===!1,Ge&&B.addToRenderList(_,P),this.info.autoReset===!0&&this.info.reset(),it===!0&&oe.beginShadows();let Q=b.state.shadowsArray;if(ve.render(Q,P,H),it===!0&&oe.endShadows(),($&&T.hasRenderPass())===!1){let Be=_.opaque,Ee=_.transmissive;if(b.setupLights(),H.isArrayCamera){let Ne=H.cameras;if(Ee.length>0)for(let qe=0,dt=Ne.length;qe<dt;qe++){let wt=Ne[qe];Su(Be,Ee,P,wt)}Ge&&B.render(P);for(let qe=0,dt=Ne.length;qe<dt;qe++){let wt=Ne[qe];bu(_,P,wt,wt.viewport)}}else Ee.length>0&&Su(Be,Ee,P,H),Ge&&B.render(P),bu(_,P,H)}G!==null&&F===0&&(st.updateMultisampleRenderTarget(G),st.updateRenderTargetMipmap(G)),$&&T.end(E),P.isScene===!0&&P.onAfterRender(E,P,H),de.resetDefaultState(),V=-1,te=null,v.pop(),v.length>0?(b=v[v.length-1],st.setTextureUnits(b.state.textureUnits),it===!0&&oe.setGlobalState(E.clippingPlanes,b.state.camera)):b=null,p.pop(),p.length>0?_=p[p.length-1]:_=null,L!==null&&L.renderEnd()};function Cc(P,H,ne,$){if(P.visible===!1)return;if(P.layers.test(H.layers)){if(P.isGroup)ne=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(H);else if(P.isLight)b.pushLight(P),P.castShadow&&b.pushShadow(P);else if(P.isSprite){let Be=H.isArrayCamera?Ue:fe;if(!P.frustumCulled||P.intersectsFrustum(Be)){$&&ee.setFromMatrixPosition(P.matrixWorld).applyMatrix4(Vt);let Ee=xe.update(P),Ne=P.material;Ne.visible&&_.push(P,Ee,Ne,ne,ee.z,null,H)}}else if(P.isMesh||P.isLine||P.isPoints){let Be=H.isArrayCamera?Ue:fe;if(!P.frustumCulled||P.intersectsFrustum(Be)){let Ee=xe.update(P),Ne=P.material;if($&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),ee.copy(P.boundingSphere.center)):(Ee.boundingSphere===null&&Ee.computeBoundingSphere(),ee.copy(Ee.boundingSphere.center)),ee.applyMatrix4(P.matrixWorld).applyMatrix4(Vt)),Array.isArray(Ne)){let qe=Ee.groups;for(let dt=0,wt=qe.length;dt<wt;dt++){let Ve=qe[dt],Tt=Ne[Ve.materialIndex];Tt&&Tt.visible&&_.push(P,Ee,Tt,ne,ee.z,Ve,H)}}else Ne.visible&&_.push(P,Ee,Ne,ne,ee.z,null,H)}}}let Pe=P.children;for(let Be=0,Ee=Pe.length;Be<Ee;Be++)Cc(Pe[Be],H,ne,$)}function bu(P,H,ne,$){let{opaque:Q,transmissive:Pe,transparent:Be}=P;b.setupLightsView(ne),it===!0&&oe.setGlobalState(E.clippingPlanes,ne),$&&Se.viewport(le.copy($)),Q.length>0&&ca(Q,H,ne),Pe.length>0&&ca(Pe,H,ne),Be.length>0&&ca(Be,H,ne),Se.buffers.depth.setTest(!0),Se.buffers.depth.setMask(!0),Se.buffers.color.setMask(!0),Se.setPolygonOffset(!1)}function Su(P,H,ne,$){if((ne.isScene===!0?ne.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[$.id]===void 0){let Ve=xt.has("EXT_color_buffer_half_float")||xt.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[$.id]=new Gn(1,1,{generateMipmaps:!0,type:Ve?Mi:Yn,minFilter:is,samples:Math.max(4,ft.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:At.workingColorSpace})}let Pe=b.state.transmissionRenderTarget[$.id],Be=$.viewport||le;Pe.setSize(Be.z*E.transmissionResolutionScale,Be.w*E.transmissionResolutionScale);let Ee=E.getRenderTarget(),Ne=E.getActiveCubeFace(),qe=E.getActiveMipmapLevel();E.setRenderTarget(Pe),E.getClearColor(ie),ye=E.getClearAlpha(),ye<1&&E.setClearColor(16777215,.5),E.clear(),Ge&&B.render(ne);let dt=E.toneMapping;E.toneMapping=Ni;let wt=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),b.setupLightsView($),it===!0&&oe.setGlobalState(E.clippingPlanes,$),ca(P,ne,$),st.updateMultisampleRenderTarget(Pe),st.updateRenderTargetMipmap(Pe),xt.has("WEBGL_multisampled_render_to_texture")===!1){let Ve=!1;for(let Tt=0,on=H.length;Tt<on;Tt++){let Xt=H[Tt],{object:Ht,geometry:Rn,material:He,group:On}=Xt;if(He.side===sn&&Ht.layers.test($.layers)){let Ut=He.side;He.side=An,He.needsUpdate=!0,wu(Ht,ne,$,Rn,He,On),He.side=Ut,He.needsUpdate=!0,Ve=!0}}Ve===!0&&(st.updateMultisampleRenderTarget(Pe),st.updateRenderTargetMipmap(Pe))}E.setRenderTarget(Ee,Ne,qe),E.setClearColor(ie,ye),wt!==void 0&&($.viewport=wt),E.toneMapping=dt}function ca(P,H,ne){let $=H.isScene===!0?H.overrideMaterial:null;for(let Q=0,Pe=P.length;Q<Pe;Q++){let Be=P[Q],{object:Ee,geometry:Ne,group:qe}=Be,dt=Be.material;dt.allowOverride===!0&&$!==null&&(dt=$),Ee.layers.test(ne.layers)&&wu(Ee,H,ne,Ne,dt,qe)}}function wu(P,H,ne,$,Q,Pe){L!==null&&Q.isNodeMaterial&&L.setObject(P,Q),P.onBeforeRender(E,H,ne,$,Q,Pe),P.modelViewMatrix.multiplyMatrices(ne.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),Q.onBeforeRender(E,H,ne,$,P,Pe),Q.transparent===!0&&Q.side===sn&&Q.forceSinglePass===!1?(Q.side=An,Q.needsUpdate=!0,E.renderBufferDirect(ne,H,$,Q,P,Pe),Q.side=Es,Q.needsUpdate=!0,E.renderBufferDirect(ne,H,$,Q,P,Pe),Q.side=sn):E.renderBufferDirect(ne,H,$,Q,P,Pe),P.onAfterRender(E,H,ne,$,Q,Pe)}function Tu(P){let H=0;for(let ne of P)ne.texture!==null&&H++;return H}function ao(P,H,ne){H.isScene!==!0&&(H=ke);let $=$e.get(P),Q=b.state.lights,Pe=b.state.shadowsArray,Be=Q.state.version,Ee=ce.getParameters(P,Q.state,Pe,H,ne,b.state.lightProbeGridArray),Ne=ce.getProgramCacheKey(Ee),qe=$.programs;$.environment=P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial?H.environment:null,$.fog=H.fog;let dt=P.isMeshStandardMaterial||P.isMeshLambertMaterial&&!P.envMap||P.isMeshPhongMaterial&&!P.envMap;$.envMap=N.get(P.envMap||$.environment,dt),$.envMapRotation=$.environment!==null&&P.envMap===null?H.environmentRotation:P.envMapRotation,qe===void 0&&(P.addEventListener("dispose",Ot),qe=new Map,$.programs=qe,$.programVariants=new Map);let wt=qe.get(Ne);if(wt!==void 0){if($.currentProgram===wt&&$.lightsStateVersion===Be)return Eu(P,Ee),wt}else Ee.uniforms=ce.getUniforms(P),L!==null&&P.isNodeMaterial&&L.build(P,ne,Ee),P.onBeforeCompile(Ee,E),wt=ce.acquireProgram(Ee,Ne),qe.set(Ne,wt),$.uniforms=Ee.uniforms;let Ve=$.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Ve.clippingPlanes=oe.uniform),Eu(P,Ee),$.needsLights=mm(P),$.lightsStateVersion=Be,$.needsLights&&(Ve.ambientLightColor.value=Q.state.ambient,Ve.lightProbe.value=Q.state.probe,Ve.sunLights.value=Q.state.sun,Ve.sunLightShadows.value=Q.state.sunShadow,Ve.directionalLights.value=Q.state.directional,Ve.directionalLightShadows.value=Q.state.directionalShadow,Ve.spotLights.value=Q.state.spot,Ve.spotLightShadows.value=Q.state.spotShadow,Ve.rectAreaLights.value=Q.state.rectArea,Ve.ltc_1.value=Q.state.rectAreaLTC1,Ve.ltc_2.value=Q.state.rectAreaLTC2,Ve.pointLights.value=Q.state.point,Ve.pointLightShadows.value=Q.state.pointShadow,Ve.hemisphereLights.value=Q.state.hemi,Ve.sunShadowMatrix.value=Q.state.sunShadowMatrix,Ve.sunShadowCascade.value=Q.state.sunShadowCascade,Ve.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,Ve.spotLightMatrix.value=Q.state.spotLightMatrix,Ve.spotLightMap.value=Q.state.spotLightMap,Ve.pointShadowMatrix.value=Q.state.pointShadowMatrix),$.numLightProbeGrids=Tu(b.state.lightProbeGridArray),$.currentProgram=wt,$.uniformsList=null,wt}function fm(P,H,ne,$,Q){let Pe=$e.get(P),Be=Pe.currentProgram.id+","+$+","+Q,Ee=Pe.programVariants.get(Be);return Ee===void 0?(Ee=ao(P,H,ne),Pe.programVariants.set(Be,Ee)):(Pe.currentProgram=Ee,Pe.uniformsList=null,Pe.outputColorSpace=$,Pe.toneMapping=Q),Ee}function Au(P){if(P.uniformsList===null){let H=P.currentProgram.getUniforms();P.uniformsList=Zr.seqWithValue(H.seq,P.uniforms)}return P.uniformsList}function Eu(P,H){let ne=$e.get(P);ne.outputColorSpace=H.outputColorSpace,ne.batching=H.batching,ne.batchingColor=H.batchingColor,ne.instancing=H.instancing,ne.instancingColor=H.instancingColor,ne.instancingMorph=H.instancingMorph,ne.skinning=H.skinning,ne.morphTargets=H.morphTargets,ne.morphNormals=H.morphNormals,ne.morphColors=H.morphColors,ne.morphTargetsCount=H.morphTargetsCount,ne.numClippingPlanes=H.numClippingPlanes,ne.numIntersection=H.numClipIntersection,ne.vertexAlphas=H.vertexAlphas,ne.vertexTangents=H.vertexTangents,ne.toneMapping=H.toneMapping}function dm(P,H,ne,$,Q){H.isScene!==!0&&(H=ke),st.resetTextureUnits();let Pe=H.fog,Be=$.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial?H.environment:null,Ee=G===null?E.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:At.workingColorSpace,Ne=$.isMeshStandardMaterial||$.isMeshLambertMaterial&&!$.envMap||$.isMeshPhongMaterial&&!$.envMap,qe=N.get($.envMap||Be,Ne),dt=$.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,wt=!!ne.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Ve=!!ne.morphAttributes.position,Tt=!!ne.morphAttributes.normal,on=!!ne.morphAttributes.color,Xt=Ni;$.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(Xt=E.toneMapping);let Ht=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,Rn=Ht!==void 0?Ht.length:0,He=$e.get($),On=b.state.lights;if(it===!0&&(Wt===!0||P!==te)){let jt=P===te&&$.id===V;oe.setState($,P,jt)}let Ut=!1,Os=!1;$.version===He.__version?He.needsLights&&He.lightsStateVersion!==On.state.version||Q.isBatchedMesh&&He.batching===!1||!Q.isBatchedMesh&&He.batching===!0||Q.isBatchedMesh&&He.batchingColor===!0&&Q._colorsTexture===null||Q.isBatchedMesh&&He.batchingColor===!1&&Q._colorsTexture!==null||Q.isInstancedMesh&&He.instancing===!1||!Q.isInstancedMesh&&He.instancing===!0||Q.isSkinnedMesh&&He.skinning===!1||!Q.isSkinnedMesh&&He.skinning===!0||Q.isInstancedMesh&&He.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&He.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&He.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&He.instancingMorph===!1&&Q.morphTexture!==null||He.envMap!==qe||$.fog===!0&&He.fog!==Pe||He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==oe.numPlanes||He.numIntersection!==oe.numIntersection)||He.vertexAlphas!==dt||He.vertexTangents!==wt||He.morphTargets!==Ve||He.morphNormals!==Tt||He.morphColors!==on||He.morphTargetsCount!==Rn||He.numLightProbeGrids!==Tu(b.state.lightProbeGridArray)?Ut=!0:(He.outputColorSpace!==Ee||He.toneMapping!==Xt)&&(Os=!0):(Ut=!0,He.__version=$.version);let Pn=He.currentProgram;(Ut===!0||Os===!0)&&(Pn=Os===!0?fm($,H,Q,Ee,Xt):ao($,H,Q),L&&$.isNodeMaterial&&L.onUpdateProgram($,Pn,He));let ha=!1,cs=!1,ks=!1,Lt=Pn.getUniforms(),wn=He.uniforms;if(Se.useProgram(Pn.program)&&(ha=!0,cs=!0,ks=!0),$.id!==V&&(V=$.id,cs=!0),ha||te!==P){Se.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),Lt.setValue(D,"projectionMatrix",P.projectionMatrix),Lt.setValue(D,"viewMatrix",P.matrixWorldInverse);let _n=Lt.map.cameraPosition;_n!==void 0&&_n.setValue(D,at.setFromMatrixPosition(P.matrixWorld)),ft.logarithmicDepthBuffer&&Lt.setValue(D,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&Lt.setValue(D,"isOrthographic",P.isOrthographicCamera===!0),te!==P&&(te=P,cs=!0,ks=!0)}if(He.needsLights&&(On.state.sunShadowMap.length>0&&Lt.setValue(D,"sunShadowMap",On.state.sunShadowMap,st),On.state.directionalShadowMap.length>0&&Lt.setValue(D,"directionalShadowMap",On.state.directionalShadowMap,st),On.state.spotShadowMap.length>0&&Lt.setValue(D,"spotShadowMap",On.state.spotShadowMap,st),On.state.pointShadowMap.length>0&&Lt.setValue(D,"pointShadowMap",On.state.pointShadowMap,st)),Q.isSkinnedMesh){Lt.setOptional(D,Q,"bindMatrix"),Lt.setOptional(D,Q,"bindMatrixInverse");let jt=Q.skeleton;jt&&(jt.boneTexture===null&&jt.computeBoneTexture(),Lt.setValue(D,"boneTexture",jt.boneTexture,st))}Q.isBatchedMesh&&(Lt.setOptional(D,Q,"batchingTexture"),Lt.setValue(D,"batchingTexture",Q._matricesTexture,st),Lt.setOptional(D,Q,"batchingIdTexture"),Lt.setValue(D,"batchingIdTexture",Q._indirectTexture,st),Lt.setOptional(D,Q,"batchingColorTexture"),Q._colorsTexture!==null&&Lt.setValue(D,"batchingColorTexture",Q._colorsTexture,st));let pi=ne.morphAttributes;if((pi.position!==void 0||pi.normal!==void 0||pi.color!==void 0)&&O.update(Q,ne,Pn),(cs||He.receiveShadow!==Q.receiveShadow)&&(He.receiveShadow=Q.receiveShadow,Lt.setValue(D,"receiveShadow",Q.receiveShadow)),($.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial)&&$.envMap===null&&H.environment!==null&&(wn.envMapIntensity.value=H.environmentIntensity),wn.dfgLUT!==void 0&&(wn.dfgLUT.value=Jy()),cs){if(Lt.setValue(D,"toneMappingExposure",E.toneMappingExposure),He.needsLights&&pm(wn,ks),Pe&&$.fog===!0&&_e.refreshFogUniforms(wn,Pe),_e.refreshMaterialUniforms(wn,$,pe,Oe,b.state.transmissionRenderTarget[P.id]),He.needsLights&&He.numLightProbeGrids>0){let jt=w,_n=0;for(let Wi of b.state.lightProbeGridArray)Wi.texture!==null&&(jt.textures[_n]=Wi.texture,jt.min[_n]=Wi.boundingBox.min,jt.max[_n]=Wi.boundingBox.max,jt.resolution[_n]=Wi.resolution,_n++);for(let Wi in jt)jt[Wi].length=_n;wn.probesSH.value=jt.textures,wn.probesMin.value=jt.min,wn.probesMax.value=jt.max,wn.probesResolution.value=jt.resolution}Zr.upload(D,Au(He),wn,st)}if($.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Zr.upload(D,Au(He),wn,st),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&Lt.setValue(D,"center",Q.center),Lt.setValue(D,"modelViewMatrix",Q.modelViewMatrix),Lt.setValue(D,"normalMatrix",Q.normalMatrix),Lt.setValue(D,"modelMatrix",Q.matrixWorld),$.uniformsGroups!==void 0){let jt=$.uniformsGroups;for(let _n=0,Wi=jt.length;_n<Wi;_n++){let Ru=jt[_n];Ae.update(Ru,Pn),Ae.bind(Ru,Pn)}}return Pn}function pm(P,H){P.ambientLightColor.needsUpdate=H,P.lightProbe.needsUpdate=H,P.sunLights.needsUpdate=H,P.sunLightShadows.needsUpdate=H,P.directionalLights.needsUpdate=H,P.directionalLightShadows.needsUpdate=H,P.pointLights.needsUpdate=H,P.pointLightShadows.needsUpdate=H,P.spotLights.needsUpdate=H,P.spotLightShadows.needsUpdate=H,P.rectAreaLights.needsUpdate=H,P.hemisphereLights.needsUpdate=H}function mm(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(P,H,ne){let $=$e.get(P);$.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),$e.get(P.texture).__webglTexture=H,$e.get(P.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:ne,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,H){let ne=$e.get(P);ne.__webglFramebuffer=H,ne.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(P,H=0,ne=0){G=P,z=H,F=ne;let $=null,Q=!1,Pe=!1;if(P){let Ee=$e.get(P);if(Ee.__useDefaultFramebuffer!==void 0){Se.bindFramebuffer(D.FRAMEBUFFER,Ee.__webglFramebuffer),le.copy(P.viewport),Ce.copy(P.scissor),Fe=P.scissorTest,Se.viewport(le),Se.scissor(Ce),Se.setScissorTest(Fe),V=-1;return}else if(Ee.__webglFramebuffer===void 0)st.setupRenderTarget(P);else if(Ee.__hasExternalTextures)st.rebindTextures(P,$e.get(P.texture).__webglTexture,$e.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let dt=P.depthTexture;if(Ee.__boundDepthTexture!==dt){if(dt!==null&&$e.has(dt)&&(P.width!==dt.image.width||P.height!==dt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");st.setupDepthRenderbuffer(P)}}let Ne=P.texture;(Ne.isData3DTexture||Ne.isDataArrayTexture||Ne.isCompressedArrayTexture)&&(Pe=!0);let qe=$e.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(qe[H])?$=qe[H][ne]:$=qe[H],Q=!0):P.samples>0&&st.useMultisampledRTT(P)===!1?$=$e.get(P).__webglMultisampledFramebuffer:Array.isArray(qe)?$=qe[ne]:$=qe,le.copy(P.viewport),Ce.copy(P.scissor),Fe=P.scissorTest}else le.copy(Je).multiplyScalar(pe).floor(),Ce.copy(X).multiplyScalar(pe).floor(),Fe=K;if(ne!==0&&($=U),Se.bindFramebuffer(D.FRAMEBUFFER,$)&&Se.drawBuffers(P,$),Se.viewport(le),Se.scissor(Ce),Se.setScissorTest(Fe),Q){let Ee=$e.get(P.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+H,Ee.__webglTexture,ne)}else if(Pe){let Ee=H;for(let Ne=0;Ne<P.textures.length;Ne++){let qe=$e.get(P.textures[Ne]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Ne,qe.__webglTexture,ne,Ee)}}else if(P!==null&&ne!==0){let Ee=$e.get(P.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Ee.__webglTexture,ne)}V=-1};function Cu(P){let H=$e.get(P);return(H.__readFormat!==P.format||H.__readType!==P.type)&&(H.__readFormat=P.format,H.__readType=P.type,H.__formatReadable=ft.textureFormatReadable(P.format),H.__typeReadable=ft.textureTypeReadable(P.type)),H}this.readRenderTargetPixels=function(P,H,ne,$,Q,Pe,Be,Ee=0){if(!(P&&P.isWebGLRenderTarget)){lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ne=$e.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Be!==void 0&&(Ne=Ne[Be],Array.isArray(Ne)&&(Ne=Ne[0])),Ne){Se.bindFramebuffer(D.FRAMEBUFFER,Ne);try{let qe=P.textures[Ee],dt=qe.format,wt=qe.type;P.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Ee);let Ve=Cu(qe);if(Ve.__formatReadable===!1){lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ve.__typeReadable===!1){lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=P.width-$&&ne>=0&&ne<=P.height-Q&&D.readPixels(H,ne,$,Q,he.convert(dt),he.convert(wt),Pe)}finally{let qe=G!==null?$e.get(G).__webglFramebuffer:null;Se.bindFramebuffer(D.FRAMEBUFFER,qe)}}},this.readRenderTargetPixelsAsync=async function(P,H,ne,$,Q,Pe,Be,Ee=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ne=$e.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Be!==void 0&&(Ne=Ne[Be],Array.isArray(Ne)&&(Ne=Ne[0])),Ne)if(H>=0&&H<=P.width-$&&ne>=0&&ne<=P.height-Q){Se.bindFramebuffer(D.FRAMEBUFFER,Ne);let qe=P.textures[Ee],dt=qe.format,wt=qe.type;P.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Ee);let Ve=Cu(qe);if(Ve.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ve.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Tt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Tt),D.bufferData(D.PIXEL_PACK_BUFFER,Pe.byteLength,D.STREAM_READ),D.readPixels(H,ne,$,Q,he.convert(dt),he.convert(wt),0),D.bindBuffer(D.PIXEL_PACK_BUFFER,null);let on=G!==null?$e.get(G).__webglFramebuffer:null;Se.bindFramebuffer(D.FRAMEBUFFER,on);let Xt=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await nd(D,Xt,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Tt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,Pe),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),D.deleteBuffer(Tt),D.deleteSync(Xt),Pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,H=null,ne=0){let $=Math.pow(2,-ne),Q=Math.floor(P.image.width*$),Pe=Math.floor(P.image.height*$),Be=H!==null?H.x:0,Ee=H!==null?H.y:0;st.setTexture2D(P,0),D.copyTexSubImage2D(D.TEXTURE_2D,ne,0,0,Be,Ee,Q,Pe),Se.unbindTexture()},this.copyTextureToTexture=function(P,H,ne=null,$=null,Q=0,Pe=0){let Be,Ee,Ne,qe,dt,wt,Ve,Tt,on,Xt=P.isCompressedTexture?P.mipmaps[Pe]:P.image;if(ne!==null)Be=ne.max.x-ne.min.x,Ee=ne.max.y-ne.min.y,Ne=ne.isBox3?ne.max.z-ne.min.z:1,qe=ne.min.x,dt=ne.min.y,wt=ne.isBox3?ne.min.z:0;else{let Lt=Math.pow(2,-Q);Be=Math.floor(Xt.width*Lt),Ee=Math.floor(Xt.height*Lt),P.isDataArrayTexture?Ne=Xt.depth:P.isData3DTexture?Ne=Math.floor(Xt.depth*Lt):Ne=1,qe=0,dt=0,wt=0}$!==null?(Ve=$.x,Tt=$.y,on=$.z):(Ve=0,Tt=0,on=0);let Ht=he.convert(H.format),Rn=he.convert(H.type),He;H.isData3DTexture?(st.setTexture3D(H,0),He=D.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(st.setTexture2DArray(H,0),He=D.TEXTURE_2D_ARRAY):(st.setTexture2D(H,0),He=D.TEXTURE_2D),Se.activeTexture(D.TEXTURE0),Se.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,H.flipY),Se.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),Se.pixelStorei(D.UNPACK_ALIGNMENT,H.unpackAlignment);let On=Se.getParameter(D.UNPACK_ROW_LENGTH),Ut=Se.getParameter(D.UNPACK_IMAGE_HEIGHT),Os=Se.getParameter(D.UNPACK_SKIP_PIXELS),Pn=Se.getParameter(D.UNPACK_SKIP_ROWS),ha=Se.getParameter(D.UNPACK_SKIP_IMAGES);Se.pixelStorei(D.UNPACK_ROW_LENGTH,Xt.width),Se.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Xt.height),Se.pixelStorei(D.UNPACK_SKIP_PIXELS,qe),Se.pixelStorei(D.UNPACK_SKIP_ROWS,dt),Se.pixelStorei(D.UNPACK_SKIP_IMAGES,wt);let cs=P.isDataArrayTexture||P.isData3DTexture,ks=H.isDataArrayTexture||H.isData3DTexture;if(P.isDepthTexture){let Lt=$e.get(P),wn=$e.get(H),pi=$e.get(Lt.__renderTarget),jt=$e.get(wn.__renderTarget);Se.bindFramebuffer(D.READ_FRAMEBUFFER,pi.__webglFramebuffer),Se.bindFramebuffer(D.DRAW_FRAMEBUFFER,jt.__webglFramebuffer);for(let _n=0;_n<Ne;_n++)cs&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,$e.get(P).__webglTexture,Q,wt+_n),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,$e.get(H).__webglTexture,Pe,on+_n)),D.blitFramebuffer(qe,dt,qe+Be,dt+Ee,Ve,Tt,Ve+Be,Tt+Ee,D.DEPTH_BUFFER_BIT,D.NEAREST);Se.bindFramebuffer(D.READ_FRAMEBUFFER,null),Se.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(Q!==0||P.isRenderTargetTexture||$e.has(P)){let Lt=$e.get(P),wn=$e.get(H);Se.bindFramebuffer(D.READ_FRAMEBUFFER,C),Se.bindFramebuffer(D.DRAW_FRAMEBUFFER,I);for(let pi=0;pi<Ne;pi++)cs?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Lt.__webglTexture,Q,wt+pi):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Lt.__webglTexture,Q),ks?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,wn.__webglTexture,Pe,on+pi):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,wn.__webglTexture,Pe),Q!==0?D.blitFramebuffer(qe,dt,qe+Be,dt+Ee,Ve,Tt,Ve+Be,Tt+Ee,D.COLOR_BUFFER_BIT,D.NEAREST):ks?D.copyTexSubImage3D(He,Pe,Ve,Tt,on+pi,qe,dt,Be,Ee):D.copyTexSubImage2D(He,Pe,Ve,Tt,qe,dt,Be,Ee);Se.bindFramebuffer(D.READ_FRAMEBUFFER,null),Se.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else ks?P.isDataTexture||P.isData3DTexture?D.texSubImage3D(He,Pe,Ve,Tt,on,Be,Ee,Ne,Ht,Rn,Xt.data):H.isCompressedArrayTexture?D.compressedTexSubImage3D(He,Pe,Ve,Tt,on,Be,Ee,Ne,Ht,Xt.data):D.texSubImage3D(He,Pe,Ve,Tt,on,Be,Ee,Ne,Ht,Rn,Xt):P.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,Pe,Ve,Tt,Be,Ee,Ht,Rn,Xt.data):P.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,Pe,Ve,Tt,Xt.width,Xt.height,Ht,Xt.data):D.texSubImage2D(D.TEXTURE_2D,Pe,Ve,Tt,Be,Ee,Ht,Rn,Xt);Se.pixelStorei(D.UNPACK_ROW_LENGTH,On),Se.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Ut),Se.pixelStorei(D.UNPACK_SKIP_PIXELS,Os),Se.pixelStorei(D.UNPACK_SKIP_ROWS,Pn),Se.pixelStorei(D.UNPACK_SKIP_IMAGES,ha),Pe===0&&H.generateMipmaps===!0&&H.mipmapsAutoUpdate===!0&&D.generateMipmap(He),Se.unbindTexture()},this.initRenderTarget=function(P){$e.get(P).__webglFramebuffer===void 0&&st.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?st.setTextureCube(P,0):P.isData3DTexture?st.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?st.setTexture2DArray(P,0):st.setTexture2D(P,0),Se.unbindTexture()},this.resetState=function(){z=0,F=0,G=null,Se.reset(),de.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return oi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=At._getDrawingBufferColorSpace(e),t.unpackColorSpace=At._getUnpackColorSpace()}};var tu=n=>[n.w??(n.crane?3.65:7.15),n.d??(n.crane?3.65:5.3)],jy=(n,e)=>e?.hall!=null&&!n.halls[e.hall].hp||e?.hut!=null&&!n.huts[e.hut].hp;function Gd(n,e,t,i){let s=n.roofs[t],r=e.roof>=0;if(jy(n,s)||r&&e.roof!==t)return null;let o=e.x-s.x,a=e.z-s.z,l=s.hall!=null,c=Math.hypot(Math.max(0,Math.abs(o)-s.w),Math.max(0,Math.abs(a)-s.d));if(!r&&!c)return!l||Math.abs(e.y-s.h+4.06)>.35||j(e,s.hatch)>3.7?null:{n:t,down:!1,hatch:!0,...s.hatch,tx:s.hatch.x,tz:s.hatch.z,rope:!1,gap:0};if(r&&l&&j(e,s.hatch)<2.1)return{n:t,down:!0,hatch:!0,...s.hatch,tx:e.x,tz:e.z,rope:!1,gap:0};if(!r&&(c>(i?12:4)||Math.abs(e.y)>.5))return null;let h=[];for(let f of[-1,1]){let u=ze(o,1-s.w,s.w-1)+s.x,d=ze(a,1-s.d,s.d-1)+s.z;h.push({x:s.x+f*(s.w+1.25),z:d,tx:s.x+f*(s.w-1.12),tz:d},{x:u,z:s.z+f*(s.d+1.25),tx:u,tz:s.z+f*(s.d-1.12)})}for(let f of h.sort((u,d)=>j(e,u)-j(e,d)))if(!zt(n,f.x,f.z,.52)&&!(!r&&(j(e,f)>c+3||!Vd(n,e,f))))return{...f,n:t,down:r,gap:c,rope:!0};return null}function Vd(n,e,t){let i=Math.ceil(j(e,t)*3);for(let s=1;s<i;s++)if(zt(n,e.x+(t.x-e.x)*s/i,e.z+(t.z-e.z)*s/i,.38))return!1;return!0}function Ky(n,e){let t=jn(n,e);if(t&&Math.abs(e.y%4)<.05){let i=Math.abs(e.x-t.x),s=Math.abs(e.z-t.z);if(s>=3.05&&(i<1.65&&e.y>=4||i>2.55&&i<5.05))return[0,Math.sign(e.z-t.z),6-s]}for(let i of n.huts){if(!i.hp||Math.abs(e.y)>.2)continue;let s=Math.abs(e.x-i.x),r=Math.abs(e.z-i.z);if(!(s>i.w||r>i.d)){if(r>i.d-2.4&&s>2.8&&s<i.w-.8)return[0,Math.sign(e.z-i.z),i.d-r];if(s>i.w-2.4&&r<1.6)return[Math.sign(e.x-i.x),0,i.w-s]}}}function jo(n,e,t={}){if(e.roof<0)return Ky(n,e);let i=n.roofs[e.roof],[s,r]=tu(i),o=e.yaw+Math.atan2(t.s||0,t.m||0),a=Math.sin(o),l=-Math.cos(o),c=[];for(let f of[-1,1])c.push([f,0,s-f*(e.x-i.x)],[0,f,r-f*(e.z-i.z)]);let h=([f,u,d])=>d-(f*a+u*l)*1.55;return c.filter(f=>f[2]<=3.35).sort((f,u)=>h(f)-h(u))[0]}function Hd(n,e,t,i){if(e.dead||e.climb||e.ride>=0||e.mounted||e.freeze||e.leap||e.jumpAt>n.time)return;let s=jo(n,e,t),r=n.roofs[e.roof],o={x:e.x,y:e.y,z:e.z,t:0,roof:e.roof};if(s){let[a,l,c]=s,h=!r;for(let f of[3.1,2.15,1.2]){let u=e.x+a*(c+f),d=e.z+l*(c+f),x=tt(u,d,n.map);if(zt(n,u,d,.57)||n.vehicles.some(m=>!m.respawn&&Math.abs(m.y-x)<3&&j(m,{x:u,z:d})<2.2))continue;let y={x:e.x+a*(c+.77),z:e.z+l*(c+.77)};if(Vd(n,y,{x:u,z:d})&&!(r&&n.ceilings.some(m=>m.roof===e.roof&&m.k==="case"&&Math.abs(m.x-e.x-a*c*.5)<m.w+.32+Math.abs(a*c*.5)&&Math.abs(m.z-e.z-l*c*.5)<m.d+.32+Math.abs(l*c*.5)))){Object.assign(o,{window:h,edge:y,X:u,Y:x,Z:d,up:h?.32:.39,fall:Math.sqrt(2*Math.max(1,e.y+(h?1.15:1.38)-x)/22)});break}}if(!o.edge)return i(n,"message",e.i,{text:"Landing blocked \xB7 Try another edge"})}else o.hop=!0;e.leap=o,e.blend=e.camo=e.lean=0,e.prone=e.low=!1}function Wd(n,e,t,i,s){let r=e.leap;if(r.t+=t,r.hop){let o=Math.min(1,r.t/.56);e.y=r.y;let a=s.m||0,l=s.s||0,c=t*7/Math.max(1,Math.hypot(a,l));i(n,e,(Math.sin(e.yaw)*a+Math.cos(e.yaw)*l)*c,(-Math.cos(e.yaw)*a+Math.sin(e.yaw)*l)*c,.45),r.y=e.y,e.y+=3.6*o*(1-o),o>=1&&(e.leap=null)}else{let o=Math.min(1,r.t/r.up),a=ze((r.t-r.up)/r.fall,0,1),l=r.y+(r.window?1.14:1.42);e.x=r.x+(r.edge.x-r.x)*o+(r.X-r.edge.x)*a,e.z=r.z+(r.edge.z-r.z)*o+(r.Z-r.edge.z)*a,e.y=l-(l-r.y)*(1-o)**3-(l-r.Y)*a*a,e.low=r.window&&o<1,o>=1&&(e.roof=-1),a===1&&(e.leap=null,e.y=r.Y)}e.leap||(e.jumpAt=n.time+.18,e.low=!1)}var nu=n=>document.getElementById(n),$y=n=>n!=null&&n.hp>0&&!n.dead&&!n.off;function Qy(){let n=[],e=new Map;return function(i){for(;n.length&&i.time-n[0].time>=9;)n.shift();for(let s of[...i.players,...i.squad]){let r=s.slot==null?"p"+s.i:"s"+s.i+"-"+s.slot,o=e.get(r);if(!$y(s)||s.air||s.leap||s.climb||s.ride>=0||s.hp>=(s.slot==null?125:110)||i.time-(s.lastHit??s.last??-100)>12){e.delete(r);continue}let a=o?j(o,s):1/0;if(a<1.32||(e.set(r,{x:s.x,y:s.y,z:s.z,time:i.time,life:s.life}),a>4||Math.abs(o.y-s.y)>1||o.life!==s.life||i.time-o.time>2))continue;let l=Math.sin(27*s.x+9*s.z);n.push({x:s.x+.12*l,z:s.z,y:s.y+.046,time:i.time,side:l,roof:s.roof,inside:!!jn(i,s)}),n.length>210&&n.shift()}return n}}function Xd(n){let e=Qy(),t=new es(new Ss(1,0),new qt({color:16777215}),768);t.frustumCulled=!1,n.add(t);let i=new Qt,s=new nt,r=0;function o(a,l,c,h,f,u,d){r>=768||(i.position.set(a,l,c),i.scale.set(h,f,u),i.updateMatrix(),t.setMatrixAt(r,i.matrix),t.setColorAt(r++,s.set(d)))}return(a,l,c)=>{r=0;for(let h of e(a)){if(j(l,h)>48)continue;let f=.155*Math.min(1,(9-a.time+h.time)/3),u=h.y+(h.inside?.025:0);o(h.x,u,h.z,f,.026,f*1.2,9311520),o(h.x+.17*h.side,u,h.z+.16,f*.43,.017,f*.52,7410464),o(h.x-.17,u,h.z-.13,f*.32,.015,f*.35,11937316)}for(let h of a.signals){let f=a.time-h.start,u=Math.min(1,h.end-a.time),d=h.z,x=h.x,y=Math.min(h.high-h.y,Math.max(0,26*f)),m=h.y+y*(1-.025*f);for(let g=0;g<10;g++){let S=g/10;o(x+.13*Math.sin(f*3+g),h.y+(m-h.y)*S,d,.085*u,.24*u,.085*u,16740403)}o(x,m,d,.39*u,.49*u,.39*u,16772488),j(h,l)<130&&(c.spray(x,m,d,2,1.1,1),c.spray(x,h.y+.25,d,1,1.7,1),c.flare(x,m,d,u))}t.count=r,t.visible=!!r,r&&(t.instanceMatrix.needsUpdate=t.instanceColor.needsUpdate=!0)}}function Yd(n,e,t,i){for(let s of n.signals)Le(s.i,e)&&(t.beginPath(),t.arc(s.x,s.z,5+2*Math.sin(n.time*4),0,Math.PI*2),t.strokeStyle="#ffce4e",t.lineWidth=.92,t.stroke(),i(s,"!","#ffdb65"))}function qd(n,e,t,i){let s=!e.dead&&!e.climb&&e.ride<0&&!e.mounted&&n.time>=0,r=nu("jump"),o=nu("signal"),a=nu("summitMarker"),l=s&&jo(n,e,t);r.hidden=!s||!!e.leap||!t.touch&&!l,r.disabled=!!e.freeze,r.textContent=(t.touch?"":"Space \xB7 ")+(l?e.roof>=0?"Jump down":"Vault out":"Jump"),o.hidden=i||!s;let c=Math.ceil(e.signalAt-n.time);o.disabled=c>0||!!e.shield||!!e.freeze,o.textContent=(t.touch?"":"8  ")+"Signal"+(c>0?" "+c+"s":" flare");let h=n.signals.filter(f=>Le(f.i,e.i)).at(-1);if(a.hidden=i||!h||!!e.dead,h&&!a.hidden){let f=Math.atan2(h.x-e.x,e.z-h.z)-e.yaw,u=["\u2191","\u2197","\u2192","\u2198","\u2193","\u2199","\u2190","\u2196"][(Math.round(f*4/Math.PI)%8+8)%8];a.textContent="Team flare  "+u+"  "+Math.round(j(e,h))+" m  \xB7  "+Math.ceil(h.end-n.time)+"s"}}var Zd=75,e_=3.2,t_=.46,Kr=16,iu=[[0,0],[-6,-3],[5,4],[0,-7],[-4,6],[7,-2]];function ti(n){return Number.isFinite(n?.x)&&Number.isFinite(n?.z)&&Math.abs(n.x)<=88&&Math.abs(n.z)<=200}function Jd(n,e){return{x:Math.round(ze(n,0,1)*176-88),z:Math.round(ze(e,0,1)*400-200)}}function jd(n,e,t){let i=iu.map(([s,r],o)=>{let a=ze(t.x+s,-88,88),l=ze(t.z+r,-200,200),c=tt(a,l,n.map);for(let h of n.solid)!h.open&&h.k!=="pine"&&Math.abs(h.x-a)<=h.w&&Math.abs(h.z-l)<=h.d&&(c=Math.max(c,h.h));return{x:a,z:l,y:c,at:n.time+e_+o*t_}});return{i:e,x:t.x,z:t.z,shots:i,landed:0}}function $r(n,e){return n.barrages.find(t=>t.i%2!==e.i%2&&j(e,t)<Kr)}var Qr=["Cover","Attack","Protect","Medic"],Kd=60;function Rs(n){if(!ti(n))return[];let e={x:ze(n.x,-71,71),z:ze(n.z,-195,195)},t=[{x:e.x-17,z:e.z},{x:e.x+17,z:e.z}];if(!Array.isArray(n.line))return t;let i=[],s=Kd;for(let r of n.line.slice(0,42)){if(!ti(r))return[];let o={x:ze(r.x,-83,83),z:ze(r.z,-195,195)},a=i.at(-1);if(!a){i.push(o);continue}let l=j(a,o);if(!(l<.75)){if(l>=s){i.push({x:a.x+(o.x-a.x)*s/l,z:a.z+(o.z-a.z)*s/l}),s=0;break}i.push(o),s-=l}}return s>Kd-3?t:i}var Ps=n=>n.reduce((e,t,i)=>i?e+j(t,n[i-1]):0,0);function Ko(n,e){for(let t=1;t<n.length;t++){let i=n[t-1],s=n[t],r=j(i,s);if(r>=e)return{x:i.x+(s.x-i.x)*e/r,z:i.z+(s.z-i.z)*e/r};e-=r}return n.at(-1)}function Fi(n,e){let t=n.line||Rs(n);return t.some((i,s)=>{if(!s)return!1;let r=t[s-1],o=i.x-r.x,a=i.z-r.z,l=ze(((e.x-r.x)*o+(e.z-r.z)*a)/(o*o+a*a||1),0,1);return(e.x-r.x-l*o)**2+(e.z-r.z-l*a)**2<=25})}function oc(n,e,t){n.save(),n.lineWidth=10,n.lineJoin=n.lineCap="round",n.strokeStyle=t,n.beginPath(),e.forEach((i,s)=>s?n.lineTo(i.x,i.z):n.moveTo(i.x,i.z)),n.stroke(),n.lineWidth=.7,n.strokeStyle="#ffe3a8",n.stroke(),n.restore()}function $d(){let n=1;return(e,t,i,s,r,o,a,l,c=32)=>{let h=e.position.x,f=e.position.y,u=e.position.z,d=Math.sin(t),x=Math.cos(t),y=Math.cos(i),m=Math.sin(i),g=-s*y*d+r*x,S=o-s*m,M=s*y*x+r*d,w=1;if(!a(h+g,f+S,u+M)){let _=0,b=1;for(let p=0;p<7;p++){let v=(_+b)/2;a(h+g*v,f+S*v,u+M*v)?_=v:b=v}w=_}return n=Math.min(w,n+Math.max(l,0)*2.8),n*s<Math.min(s*.68,s>9?7:4.25)?!1:(e.position.set(h+g*n,f+S*n,u+M*n),e.lookAt(h+c*d*y,f+c*m,u-c*x*y),!0)}}function Qd(n,e,t,i){let s=document.getElementById("perspective"),r=e+"-view",o;try{o=localStorage.getItem(r)}catch{}n.third=o?o==="third":e==="polar";function a(){s.textContent=n.third?"3P":"1P",s.title="Switch to "+(n.third?"first":"third")+" person (K)",s.setAttribute("aria-label",s.title)}function l(){if(t()){n.third=!n.third;try{localStorage.setItem(r,n.third?"third":"first")}catch{}a(),i(n.third?"Third person \xB7 Aim for first person":"First person")}}a(),s.onclick=l,addEventListener("keydown",c=>{c.code==="KeyK"&&!c.repeat&&l()})}function ep(n,e,t,i,s,r){if(e.dead||e.ride>=0||e.freeze||e.shield||e.mounted||e.signalAt>n.time)return;let o=t(e),a=Math.sin(e.yaw),l=-Math.cos(e.yaw),c=e.pitch>1?0:ze(42+55*e.pitch,4,82),h=e.x,f=e.z,u=o;for(let S=0;S<c;S+=.5){let M=Math.min(.5,c-S),w=Math.tan(e.pitch)+.13-(S+M*.5)*.0095,_=mi(n,h,u,f,a,w,l,M,.04);if(_<M){let b=Math.max(0,_-.18);h+=a*b,u+=w*b,f+=l*b;break}if(h+=a*M,f+=l*M,u+=w*M,u<=tt(h,f,n.map)+.18||Math.abs(h)>=87||Math.abs(f)>=199)break}let d=tt(h,f,n.map);u=Math.max(d+.17,u);let x=d+.17;for(let S of n.solid)!S.open&&Math.abs(S.x-h)<S.w&&Math.abs(S.z-f)<S.d&&S.h<u+.12&&(x=Math.max(x,S.h+.17));let y={i:e.i,x:h,z:f,y:x,start:n.time,end:n.time+12},m=x+24;for(let S of n.solid)!S.open&&Math.abs(S.x-h)<S.w&&Math.abs(S.z-f)<S.d&&S.base>x&&(m=Math.min(m,S.base-.18));y.high=Math.max(x,m),n.signals.push(y),e.signalAt=n.time+25,e.camo=e.blend=0,r(n,"signal",e.i,{x:h,z:f,y:x});let g=S=>!Le(S.i,e.i)&&Math.hypot(j(y,S),x-S.y)<4.5&&yt(n,y,S,x+.16,S.y+.86);for(let S of n.players)!S.off&&!S.dead&&S.ride<0&&g(S)&&i(n,S.i,28,e.i,"Signal flare",y);for(let S of n.squad)S.hp&&g(S)&&s(n,S,28,r)}function tp(n,e,t,i){let s=n.players[e.target];if(!s||e.timer>0||e.timer<=-2||e.lost)return;let r=j(s,e);if(s.off||s.dead||s.shield||s.life!==e.life||r>=16||i(n,s)){e.lost=!0;return}let o=Math.min(1,t*5.6/(r||1));e.x+=(s.x-e.x)*o,e.z+=(s.z-e.z)*o,e.y=tt(e.x,e.z,n.map)}var su=n=>n.crane?"crane":n.tower?"sniper tower":n.hall!=null?"watch house":n.hut!=null?"armory":"bunker";function ac(n,e,t,i=!1){let s=n.roofs[t];if(!s)return null;if(s.building)return Gd(n,e,t,i);let r=e.roof>=0,o=e.x-s.x,a=e.z-s.z,l=s.crane?1.5:7,c=s.crane?2:5.35,h=Math.hypot(Math.max(0,Math.abs(o)-l),Math.max(0,Math.abs(a)-c)),f=e.gun===1?12:6;if(r?e.roof!==t:h>f||!s.crane&&!s.tower&&Math.abs(o)<7&&Math.abs(a)<5.32)return null;let u=[];function d(x,y,m,g,S=!1){let M={n:t,down:r,x:s.x+x,z:s.z+y,tx:s.x+m,tz:s.z+g,rope:i||!S,gap:h},w=j(e,M);!r&&w>f+3||(M.cost=w-(S?2.5:0),u.push(M))}for(let x of[-1,1])if(s.crane){d(0,x*4.4,0,x*2.45,!0);let y=ze(o,-2.64,2.64);d(y,x*4.4,y,x*2.35)}else if((s.tower||x===-s.j)&&d(x*8.2,0,x*5.65,0,!0),!r||i){for(let y of[ze(a,-3.5,3.5),0,-2.6,2.6])d(x*8.25,y,x*5.85,y);for(let y of[ze(o,-5.6,5.6),0,-3,3])d(y,x*6.45,y,x*3.6)}u.sort((x,y)=>x.cost-y.cost);for(let x of u)if(!zt(n,x.x,x.z,.48)&&!(!r&&!yt(n,e,x,e.y+1,tt(x.x,x.z,n.map)+1,.33))&&!n.ceilings.some(y=>y.roof===t&&Math.abs(x.tx-y.x)<y.w+.46&&Math.abs(x.tz-y.z)<y.d+.46))return x;return null}function ru(n,e,t=!1){if(e.ride>=0||e.dead||e.climb||e.leap)return null;if(e.roof>=0)return ac(n,e,e.roof,t);let i=null;for(let s=0;s<n.roofs.length;s++){if(j(n.roofs[s],e)>22)continue;let r=ac(n,e,s,t);r&&(!i||r.gap<i.gap)&&(i=r)}return i}function lc(n,e){if(!e)return!1;let t=e.rope;return n.climb={...e,elapsed:0,duration:t?.98:1.55,ox:n.x,oz:n.z,oy:n.y},n.low=n.prone=!1,n.lean=0,n.aim=!1,n.shield=0,n.blend=0,!0}function ou(n,e,t){let i=e.climb,s=n.roofs[i.n];i.elapsed+=t;let r=Math.min(1,i.elapsed/i.duration),o=i.down?1-r:r,a=(u,d,x)=>u+(d-u)*ze(x,0,1),l=i.hatch?s.h-4.06:tt(i.x,i.z,n.map),c=o/.24,h=(o-.79)/.21;e.x=a(a(i.down?i.x:i.ox,i.x,c),i.down?i.ox:i.tx,h),e.z=a(a(i.down?i.z:i.oz,i.z,c),i.down?i.oz:i.tz,h);let f=s.h+(i.rope?1.07:.15);e.y=a(a(a(i.down?l:i.oy,l,c),f,(o-.24)/.55),s.h,h),r>=1&&(e.roof=i.down?-1:i.n,e.climb=null,e.y=i.down?l:s.h)}function np(n,e,t,i){if(!ti(t)||!Qr.includes(t.job))return;let s=n.squad.filter(r=>Le(r.i,e.i)&&r.hp);if(s.length){if(t.job==="Medic"&&!s.some(r=>r.slot===0))return i(n,"message",e.i,{text:"Medic down"});if(t.job==="Medic")return r_(n,e,s.find(r=>r.slot===0),i);for(let r of s)r.order=t.job,r.leader=e.i,r.mark={x:t.x,z:t.z},r.think=0,r.wing=null;i(n,"message",e.i,{text:"Orders received \xB7 "+t.job})}}function n_(n,e,t){let i=jn(n,e),s=jn(n,t);if(i){let r=i,o=e.x-r.x,a=e.z-r.z,l=s===r?Math.round(t.y/4):0,c=Math.round(e.y/4),h=Math.abs(o)>3&&Math.abs(a)<3.65&&(o>0?e.y<=4:r.levels===3&&e.y>=4);if(h||l!==c){let f=h?o>0?0:1:Math.min(c,l<c?c-1:c),u=f?-1:1,d=l>f?1:-1,x=r.x+u*4.1,y=r.z+u*d*4.3;return h||Math.abs(e.x-x)<.72&&Math.abs(e.z-y)<.85?{x,z:r.z-u*d*4.45}:Math.abs(e.z-y)>.75?{x:r.x,z:y}:{x,z:y}}if(s!==r)return{x:r.x,z:r.z+Math.sign(t.z-r.z||1)*7};if(Math.sign(t.z-r.z)!==Math.sign(a)&&Math.abs(a)>1)return{x:r.x,z:r.z}}else if(s){let r=e.z>s.z?1:-1;return Math.abs(e.x-s.x)>1.2||Math.abs(e.z-s.z)>7.8?{x:s.x,z:s.z+r*7}:{x:s.x,z:s.z+r*4}}return t}function tr(n,e,t,i=1.6){if(!t||j(e,t)<i&&Math.abs((t.y??e.y)-e.y)<2)return null;let s=n_(n,e,t);return jn(n,e)?(e.waypoint=s,Math.atan2(s.x-e.x,e.z-s.z)):us(n,e,s)}var cc=n=>n!=null&&n.hp>0&&!n.dead&&!n.off;function nr(n,e){return e.patientSlot!=null?n.squad.find(t=>t.i===e.i&&t.slot===e.patientSlot):n.players[e.patient]}function i_(n,e,t){let i=[];for(let s of[...n.players,...n.squad]){if(!Le(s.i,e.i)||!cc(s)||s===e||s.air||s.climb||s.leap||s.ride>=0||s.roof>=0)continue;let r=s.slot==null?t:110;if(s.hp>=r-.15)continue;let o=j(e,s);if(s===e.unreachable&&e.retryAt>n.time&&!(s.i===e.call&&s.slot==null&&e.request>n.time))continue;let l=(1-s.hp/r)*100+(s.retreat?16:0)+(s.i===e.call&&s.slot==null&&e.request>n.time?28:0)-Math.min(47,o*.44)+(s===nr(n,e)?e.healing?26:12:0);i.push({p:s,score:l})}return i.sort((s,r)=>r.score-s.score)[0]?.p}function s_(n,e,t){let i=null,s=-1/0,r=n.squad.find(o=>o.i===e.i&&!o.slot&&cc(o));for(let o of n.walls)if(!(o.h<1||o.k==="lintel"||j(e,o)>26||o.k==="pine"))for(let a of[-1,1])for(let l of["x","z"]){let c=o.x+(l==="x"?a*(o.w+1):0),h=o.z+(l==="z"?a*(o.d+1):0),f={x:c,z:h,y:tt(c,h,n.map)};if(zt(n,c,h,.61)||j(e,f)>23||Math.abs(e.y-f.y)>4||n.fires.some(d=>!Le(d.i,e.i)&&Fi(d,f))||yt(n,f,t,f.y+1.35,t.y+1.4))continue;let u=-j(e,f)-.22*j(f,r||e)+.35*j(t,f);u>s&&(s=u,i=f)}return i||(r&&r!==e?{x:r.x,z:r.z,y:r.y}:null)}function ip(n,e,t,i,s,r){let o=n.players[e.leader]||n.players[e.i],a=!o.off&&!o.dead,l=e.slot===0,c=l?i_(n,e,r):null;if(e.patient=e.patientSlot=null,e.hp<=49&&!e.retreat&&(e.retreat=!0,e.nextCover=0),e.retreat)if(e.hp>=91||n.time-e.lastHit>13)e.retreat=!1,e.cover=null;else{if(n.time>=e.nextCover&&(e.cover=s_(n,e,t),e.nextCover=n.time+4),e.cover&&j(e,e.cover)>1.05)return tr(n,e,e.cover,.8);if(!l||!c||j(e,c)>3.5)return null}if(c){let f=j(e,c)+Math.abs(e.y-c.y);if(e.seeking!==c||f<e.bestDistance-.8||e.healing)e.seeking=c,e.bestDistance=f,e.progressAt=n.time;else if(n.time-e.progressAt>5)return e.unreachable=c,e.retryAt=n.time+9,e.seeking=null,e.request=0,null;c.slot==null?e.patient=c.i:e.patientSlot=c.slot;let u=yt(n,e,c,e.y+1.1,c.y+.86);return tr(n,e,c,u?2.55:.55)}if(l){e.seeking=null;let u=n.squad.filter(x=>x.i===e.i&&x.slot&&cc(x)&&!x.air)[0]||o,d=Math.atan2(t.x-u.x,t.z-u.z);for(let x of[0,.95,-.95,1.6,-1.6]){let y=u.x-7*Math.sin(d+x),m=u.z-7*Math.cos(d+x),g={x:y,z:m,y:tt(y,m,n.map)};if(!(zt(n,y,m,.65)||j(g,o)<5.5))return tr(n,e,g,1.8)}return null}if(e.order==="Cover"&&e.mark){let f=e.mark.x+(e.slot===1?-4:4),u=e.mark.z;return tr(n,e,zt(n,f,u,.5)?e.mark:{x:f,z:u})}if(e.order==="Protect"&&a){let f=o.x+(e.slot===1?-5:5),u=o.z;return tr(n,e,jn(n,o)||zt(n,f,u,.5)?o:{x:f,z:u,y:o.y},2.3)}if(e.mark&&e.order==="Attack"){if(j(e,e.mark)>5&&!i)return tr(n,e,e.mark,3);e.mark=null}if(t.dead||t.off)return null;let h=s(n,e,t);return e.slot===1&&e.wing&&j(e,t)<25&&i&&(h=null),tr(n,e,h)}function sp(n,e,t,i){e.healing=!1;let s=nr(n,e),r=s?.slot==null?i:110;!cc(s)||s.hp>=r||s.ride>=0||s.leap||s.climb||s.roof>=0||e.hit||s.hit||n.time-(s.lastHit??s.last??-20)<1.5||j(e,s)>3.6||Math.abs(s.y-e.y)>1.75||!yt(n,e,s,e.y+1.1,s.y+.86)||(s.hp=Math.min(r,s.hp+t*14),e.healing=!0,s.hp>r-.25&&(s.hp=r,e.think=0,e.patient===e.call&&(e.request=0)))}function r_(n,e,t,i){t.request=n.time+12,t.call=e.i,t.think=0,i(n,"message",e.i,{text:e.hp>=125?"Full health \xB7 Medic on team duty":e.roof>=0?"Meet medic at ground level":"Medic requested \xB7 Find cover"})}var o_=(n,e=!1)=>ze(.285-n*.0045,.06,.26)*(e?.72:1);function a_(n,e,t){let i=j(e,t);if(i>52)return e.wing=null,t;if(!e.slot)return i>22?t:null;if(!e.wing||j(e.wing.origin,t)>11||e.wing.id!==t.i){let s=kt(n.players[e.i],t),r=e.slot===1?-1:1,o=Math.cos(s)*r,a=Math.sin(s)*r;e.wing=null;for(let l of[17,12,21,8])for(let c of[4,11,-6]){let h={x:t.x+o*l+a*c*r,z:t.z+a*l-o*c*r};if(zt(n,h.x,h.z,.85))continue;let f=yt(n,h,t,tt(h.x,h.z,n.map)+1.4,t.y+1.2);if((!e.wing||f)&&(e.wing={...h,id:t.i,origin:{x:t.x,z:t.z}}),f)return e.wing}}return e.wing&&j(e,e.wing)>2?e.wing:null}var rp=new WeakMap;var l_=(n,e)=>!zt(n,e.x,e.z,1.15)&&!n.ceilings.some(t=>Math.abs(t.x-e.x)<t.w+1&&Math.abs(t.z-e.z)<t.d+1)&&!n.vehicles.some(t=>!t.respawn&&j(t,e)<4)&&!n.players.some(t=>j(t,e)<(t.i===e.i?3:10))&&!n.fires.some(t=>Fi(t,e));function c_(n,e,t){let i=[];for(let s=0;s<3;s++){let r=!1;e:for(let o of[6,11,15,20,26,33,42])for(let a=0;a<24;a++){let l=s*2.094+a*.262,c=t.x+o*Math.cos(l),h=t.z+o*Math.sin(l);if(!(!l_(n,{x:c,z:h,i:e})||i.some(f=>j(f,{x:c,z:h})<5))){i.push({i:e,slot:s,x:c,z:h,y:tt(c,h,n.map)+27+3*s,hp:110,order:"Attack",leader:e,until:n.time+80,yaw:e?Math.PI:0,air:!0,walk:0,hit:0,next:0,think:0}),r=!0;break e}}if(!r)return[]}return i}function op(n,e,t,i){let s=e.i;if(t.directive&&np(n,e,t.directive,i),ti(t.drop)&&n.dropAt[s]<=n.time){let r=c_(n,s,t.drop);if(r.length!==3){i(n,"message",s,{text:"No clear drop zone \xB7 Choose open snow"});return}for(let o of n.players)Le(o.i,s)&&(n.dropAt[o.i]=n.time+90);n.squad.push(...r),i(n,"drop",s,{x:t.drop.x,z:t.drop.z})}if(ti(t.burn)&&e.napalm){if(n.fires.some(l=>Le(s,l.i))){i(n,"message",s,{text:"Team napalm already active \xB7 Charge saved"});return}let r=Rs(t.burn);if(!r.length)return;e.napalm=!1;let{x:o,z:a}=Ko(r,Ps(r)/2);n.fires.push({x:o,z:a,i:s,line:r,start:n.time+2.4,end:n.time+11.4,next:n.time+2.4,lit:!1}),i(n,"napalm",s,{x:o,z:a})}}function ci(n,e,t,i,s=!1){e.hp<=0||(e.hp=Math.max(0,e.hp-t),e.hit=.22,e.lastHit=n.time,e.think=0,i(n,"trooper",e.i,{head:s,x:e.x,y:e.y+(s?1.68:1),z:e.z,down:!e.hp}))}function ap(n,e,{log:t,damage:i,eye:s,concealed:r,whiteout:o,sheltered:a,destroy:l,maxHP:c}){n.fires=n.fires.filter(h=>{if(n.time>=h.end)return!1;if(n.time<h.next)return!0;if(!h.lit){h.lit=!0;for(let u=0;u<=Ps(h.line);u+=12){let{x:d,z:x}=Ko(h.line,u);t(n,"burst",h.i,{x:d,y:tt(d,x,n.map),z:x})}}h.next+=.5;let f=u=>Fi(h,u)&&Math.abs(u.y-tt(u.x,u.z,n.map))<2.7&&!a(n,u);for(let u of n.players)!Le(u.i,h.i)&&f(u)&&i(n,u.i,18,h.i,"Napalm");for(let u of n.squad)!Le(u.i,h.i)&&f(u)&&ci(n,u,18,t);for(let u of n.vehicles)!u.respawn&&u.driver<0&&f(u)&&(u.hp=Math.max(0,u.hp-18),u.hp||l(n,u,h.i));return!0});for(let h of n.squad){if(h.until<=n.time||!h.hp)continue;let f=In(n,h);if(h.hit=Math.max(0,h.hit-e),h.air){let d=tt(h.x,h.z,n.map);h.y=Math.max(d,h.y-6.5*e),h.y===d&&(h.air=!1,h.next=n.time+.65+.3*h.slot);continue}if(n.time>=h.think){h.think=n.time+.26+h.slot*.035;let d=o(n,h),x=S=>!d&&j(h,S)<65&&yt(n,h,S,h.y+1.5,S===f?s(S)-.18:S.y+.96),y=n.players.filter(S=>!Le(S.i,h.i)&&!S.dead&&!S.off&&!S.shield&&!r(h,S)&&!d&&j(h,S)<55&&yt(n,h,S,h.y+1.5,s(S)-.18)).sort((S,M)=>j(h,S)-j(h,M)),m=!!y.length;m&&(f=y[0]);let g=n.squad.find(S=>!Le(S.i,h.i)&&S.hp>0&&x(S));rp.set(h,m?f:g),h.dir=null,h.waypoint=null,!d&&(h.retreat||h.hp<=49||h.order!=="Attack"||h.slot===0||h.mark||!r(h,f))&&(h.dir=ip(n,h,f,m,a_,c))}h.slot===0&&sp(n,h,e,c),h.retreat&&n.time-h.lastHit>5&&(!h.slot||!n.squad.some(d=>d.i===h.i&&!d.slot&&d.hp))&&(h.hp=Math.min(110,h.hp+e*6));let u=h.healing||h.retreat?null:rp.get(h);if(u&&n.players[u.i]===u&&(f=u),u&&u.hp&&!u.dead&&!u.shield&&(h.yaw=kt(h,u),h.next<=n.time)){h.next=n.time+1.12+Math.random()*.82;let d=u===f?s(u)-.22:u.y+1;if(o(n,h)||u===f&&r(h,f)||!yt(n,h,u,h.y+1.46,d))continue;let x=Math.random()<o_(j(h,u),h.dir!=null);t(n,"squadFire",h.i,{x:h.x,y:h.y+1.46,z:h.z,X:u.x+(x?0:1.55*Math.cos(h.yaw)),Y:d+(x?0:.36),Z:u.z+(x?0:1.55*Math.sin(h.yaw))}),x&&(u===f?i(n,u.i,5,h.i,"Reinforcements",h):ci(n,u,12,t))}if(h.dir!=null){if(h.healing&&j(h,nr(n,h))<2.6){h.dir=null;continue}if(h.waypoint&&j(h,h.waypoint)<.22){h.think=0;continue}u||(h.yaw+=ze(en(h.dir-h.yaw),-e*8,e*8));let d=e*(h.retreat||h.slot===0&&nr(n,h)?9:7.2+h.slot*.4),x=Math.sin(h.dir)*d,y=-Math.cos(h.dir)*d;for(let m of n.squad)!h.waypoint&&m!==h&&j(m,h)<1.4&&(x+=(h.x-m.x)*e*2,y+=(h.z-m.z)*e*2);for(let m of n.doors)if(!m.open&&Math.abs(m.base-h.y)<1.5&&j(h,m)<2.25&&x*(m.x-h.x)+y*(m.z-h.z)>0){m.open=!0,t(n,"door",h.i,{x:m.x,z:m.z});for(let g of n.traps)n.doors[g.door]===m&&!Le(g.i,h.i)&&g.arm<=0&&(ci(n,h,70,t),g.life=0)}lr(n,h,h.x+x,h.z,.4,zt,tt),lr(n,h,h.x,h.z+y,.4,zt,tt),h.walk+=e*10}}n.squad=n.squad.filter(h=>h.hp>0&&h.until>n.time)}function lp({i:n,slot:e,x:t,y:i,z:s,yaw:r,air:o,hp:a,walk:l,hit:c,until:h,order:f,leader:u,mark:d,patient:x,patientSlot:y,healing:m,retreat:g,lastHit:S}){return{i:n,slot:e,x:t,y:i,z:s,yaw:r,air:o,hp:a,walk:l,hit:c,until:h,order:f,leader:u,mark:d,patient:x,patientSlot:y,healing:m,retreat:g,lastHit:S}}function cp(n,e){let t=Math.sin(e.yaw),i=Math.cos(e.yaw);n.x=e.x+i*n.u-t*n.w,n.z=e.z+i*n.w+t*n.u,n.y=e.y+n.h}function h_(n,e,t){for(let[i,s]of n.vehicles.entries()){if(s.respawn||j(e,s)>4)continue;let r=s.type==="tank",o=s.type==="heli",a=Math.sin(s.yaw),l=Math.cos(s.yaw),c=e.x-s.x,h=e.z-s.z,f=l*c+a*h,u=l*h-a*c,d=e.y-s.y,x=r?2.05:o?1.38:.72,y=r?3.05:o?2.53:1.54,m=r?2.68:o?2.86:1.37;if(!(Math.abs(f)>x||Math.abs(u)>y||d>m||d<0))return e.sticky?(Math.abs(f)/x>Math.abs(u)/y?f=(Math.sign(f)||1)*(r?2.22:x):u=(Math.sign(u)||1)*(r?u>0?2.9:3.1:y),Object.assign(e,{u:f,w:u,h:ze(d,.52,r?1.26:o?1.7:.83),mount:i,rest:!0}),cp(e,s),t(n,"message",e.i,{text:"C4 attached \xB7 "+hs[s.type]+" \xB7 Tap Detonate"}),!0):(e.at=n.time,!0)}return!1}function hp(n,e,t,i,s){let r=n.bombs.find(f=>f.sticky&&f.i===e.i);if(t.plastic&&r){n.time>=r.at&&!(e.ride>=0&&e.ride===r.mount)&&(r.trigger=!0);return}if(e.ride>=0||n.time<e.throwAt||e.shield||e.freeze)return;let o=!!t.plastic;if(o?!e.charges:!e.frags)return;o?e.charges--:e.frags--;let a=o?13:20,l=ze(e.pitch+(o?.1:.085),-1.35,1.49),c=a*Math.cos(l),h={i:e.i,sticky:o,x:e.x,y:i(e)-.18,z:e.z,vx:Math.sin(e.yaw)*c,vz:-Math.cos(e.yaw)*c,vy:a*Math.sin(l),at:n.time+(o?.45:1.8),mount:-1,rest:!1};e.throwAt=n.time+.66,e.cd=Math.max(e.cd,.38),e.camo=e.blend=0,e.last=n.time,n.bombs.push(h),s(n,"toss",e.i,{x:e.x,y:h.y,z:e.z,sticky:o})}function u_(n,e,t,i){e.vy-=16*t;let s=Math.hypot(e.vx,e.vy,e.vz),r=s*t;if(!s)return;let o=e.vx/s,a=e.vy/s,l=e.vz/s,c={},h=mi(n,e.x,e.y,e.z,o,a,l,r,.085,c),f=h<r?Math.max(0,h-.025):h;e.x+=f*o,e.y+=f*a,e.z+=f*l;let u=tt(e.x,e.z,n.map)+.115;if(!h_(n,e,i)){if(!e.sticky)for(let d of n.players)d.i%2!==e.i%2&&!d.dead&&d.ride<0&&j(e,d)<.62&&e.y>d.y&&e.y<d.y+(d.low?1.1:2)&&(e.at=n.time);if(e.y<=u||h<r||Math.abs(e.x)>=fa||Math.abs(e.z)>=Xn){let d=Math.abs(c.face)||2;if(e.y<=u&&(e.y=u,d=2),Math.abs(e.x)>=fa||Math.abs(e.z)>=Xn||e.sticky||s<4||e.bounced){e.rest=!0;return}e.bounced=!0,e.vx*=d===1?-.26:.31,e.vz*=d===3?-.26:.31,e.vy*=d===2?-.28:.36}}}function f_(n,e,{log:t,damage:i,destroy:s}){let r=e.sticky?"C4":"Grenade";t(n,"burst",e.i,{x:e.x,y:e.y,z:e.z});let o=(l,c=1)=>{let h=Math.hypot(j(e,l),e.y-l.y-c);return h>7||!yt(n,e,l,e.y,l.y+c)?0:Math.max(0,Math.round((e.sticky?180:145)*(1-h/7)))};for(let l of n.players)if(l.i%2!==e.i%2&&l.ride<0&&!l.dead){let c=o(l,l.low?.55:.95);c&&i(n,l.i,c,e.i,r,e)}for(let[l,c]of n.vehicles.entries()){if(c.respawn||c.driver===e.i)continue;let h=l===e.mount?c.max:o(c);h&&(c.driver>=0?i(n,c.driver,h,e.i,r,e):(c.hp=Math.max(0,c.hp-h))===0&&s(n,c,e.i))}for(let l of n.squad)if(l.i%2!==e.i%2&&l.hp){let c=o(l);c&&ci(n,l,c,t)}cr(n,e,e.sticky?200:55,e.sticky?1.6:3,e.i,t);let a=n.yeti;if(a?.hp&&a.owner%2!==e.i%2){let l=o(a,1.3);l&&(a.hp=Math.max(0,a.hp-l),a.hit=.22,a.hp||(a.fall=1.15,t(n,"slain",e.i,{x:a.x,y:a.y+.8,z:a.z})))}}function up(n,e,t){n.bombs.length&&(n.bombs=n.bombs.filter(i=>{let s=n.vehicles[i.mount];return s?.respawn||i.sticky&&n.players[i.i].dead?!1:(s?cp(i,s):i.rest||u_(n,i,e,t.log),i.trigger||!i.sticky&&n.time>=i.at?(f_(n,i,t),!1):!0)}))}function fp(n,e,t){if(!n.wild)return;let i=a=>!a.off&&!a.dead&&!a.shield&&!a.climb&&a.ride<0&&a.roof<0&&Math.abs(a.z)<161;if(!n.bear){if(n.time<n.wild)return;let a=n.caves.flatMap(c=>[-1,1].map(h=>({x:c.x,z:c.z+h*(c.d+1)}))).filter(c=>!zt(n,c.x,c.z,1)&&n.players.every(h=>h.dead||j(c,h)>23));if(!a.length){n.wild=n.time+8;return}let l=a[Math.floor(Math.random()*a.length)];n.bear={...l,den:l,y:tt(l.x,l.z,n.map),walk:0,yaw:0,swipe:0,next:n.time+1,leave:n.time+38,target:-1,think:0},t(n,"roar",-1,l)}let s=n.bear;if(n.time>=s.think){s.think=n.time+.38;let a=f=>f.ping&&n.time-f.ping.at<4,l=f=>j(f,s)-(a(f)?32:0),c=n.time<s.leave&&n.players.filter(i).filter(f=>j(f,s)<(a(f)?115:75)&&(!f.camo&&f.blend<1||a(f)||j(f,s)<5)).sort((f,u)=>l(f)-l(u))[0];s.target=c?c.i:-1;let h=c||(n.time<s.leave?{x:0,z:0}:s.den);s.yaw=us(n,s,h),s.still=j(s,h)<2.4}if(n.time>=s.leave&&(j(s,s.den)<3||n.time>s.leave+15)){n.bear=null,n.wild=n.time+35+Math.random()*40;return}let r=n.players[s.target],o=r&&i(r)&&j(s,r)<3.15&&Math.abs(s.y-r.y)<2.2&&yt(n,s,r,s.y+1,r.y+1);if(s.swipe>0)s.swipe=Math.max(0,s.swipe-e),!s.swipe&&o&&(r.slow=Math.max(r.slow,1.35),r.hit=.25,r.blend=r.camo=0,r.hp=Math.max(1,r.hp-15),r.last=n.time,t(n,"message",r.i,{text:"Bear swipe \xB7 Slowed!"}));else if(o)s.yaw=kt(s,r),n.time>s.next&&(s.swipe=.85,s.next=n.time+4,t(n,"roar",r.i,{x:s.x,z:s.z}));else if(!s.still){let a=e*(r?8.4:6.6),l=s.x+Math.sin(s.yaw)*a,c=s.z-Math.cos(s.yaw)*a;zt(n,l,s.z,.43)||(s.x=l),zt(n,s.x,c,.43)||(s.z=c),s.y=tt(s.x,s.z,n.map),s.walk+=e*9}}var Is=125,gn=[{name:"Vektor 32",type:"Assault rifle",cap:32,cd:.105,power:22,spread:.009,load:1.65,zoom:42},{name:"Lynx 6",type:"Sniper rifle",cap:6,cd:1.15,power:96,spread:.001,load:2.2,zoom:13},{name:"Mistral 45",type:"Submachine gun",cap:45,cd:.072,power:15,spread:.022,load:1.35,zoom:46},{name:"Ridge 8",type:"Shotgun",cap:8,cd:.74,power:16,spread:.076,load:1.9,zoom:51},{name:"Skylance",type:"Door gun",cap:60,cd:.14,power:20,spread:.017,load:2.65,zoom:37},{name:"Frostbite AA",type:"Anti-air launcher",cap:1,cd:.6,power:180,load:4,zoom:43},{name:"Boreal 90",type:"Tank cannon",cap:5,cd:1.52,power:128,spread:.0014,load:3.7,zoom:24},{name:"Atlas 12",type:"Tripod cannon",cap:12,cd:.35,power:79,spread:.003,load:3.4,zoom:30},{name:"Aurora 18",type:"Marksman rifle",cap:18,cd:.26,power:51,spread:.004,load:2.05,zoom:25},{name:"Tempest 60",type:"Light machine gun",cap:60,cd:.092,power:20,spread:.016,load:3.05,zoom:41}],to=["Arc snare","Tracker beacon","Ice trap","Echo decoy","Door charge"],Mt=n=>n.y+(n.ride>=0?n.air?1.12:n.tank?1.82:1.48:n.prone?.415:n.low?.72:1.63),d_=["58 damage + slow \xB7 3.6 m","Marks enemy on radar for 9s \xB7 9 m","Freezes for 3s \xB7 3.6 m","Fakes enemy radar contact every 3s","70 damage when the enemy opens the door"],pp=(n,e)=>({i:n,x:[0,-8,8][n>>1]*hr(n),y:0,z:hr(n)*Pc,yaw:n%2?Math.PI:0,pitch:0,low:!1,prone:!1,lean:0,cannon:!1,mounted:!1,special:!1,rare:0,gun:e,clips:gn.map(t=>t.cap),cd:0,reload:0,hp:Is,score:0,streak:0,strike:!1,napalm:!1,tank:!1,launcher:!1,lock:0,dead:0,shield:0,shot:0,walk:0,hit:0,ride:-1,air:!1,kit:4,frags:2,charges:1,throwAt:0,roof:-1,climb:null,leap:null,knife:!1,swing:0,silent:!1,superScope:!1,longZoom:!1,thermal:!1,signalAt:0,jumpAt:0,cool:0,blinkAt:0,camo:0,blend:0,armour:0,rush:0,ir:0,irCool:0,freeze:0,trap:0,slow:0,scan:0,ping:null,seq:0,last:-20,life:0,aim:!1}),mp=(n=0,e=[0,0])=>{let t={...da(n),players:e.map((i,s)=>pp(s,i)),time:-3,win:-1,events:[],id:0,bombs:[],traps:[],yeti:null,signals:[],rounds:[],storms:[],rockets:[],barrages:[],hold:!1,control:0,clock:[0,0],reloadAt:e.map(()=>0),dropAt:e.map(()=>0),squad:[],fires:[]};return t.collapse=(i,s)=>Wu(t,i,s,zn,Ze,ci),t.whistle=Sp(t),t};function Ze(n,e,t,i={}){n.events.push({k:e,i:t,id:++n.id,...i}),n.events.length>48&&n.events.shift()}var uc=(n,e)=>n.vehicles.findIndex(t=>t.driver<0&&!t.respawn&&!t.patrol&&Math.abs(e.y-t.y)<2&&j(t,e)<(t.type==="heli"?5.8:t.type==="tank"?4.6:3.5));function hc(n,e,t,i,s){if(e.roof>=0){let o=n.roofs[e.roof],a=(u,d)=>!n.ceilings.some(x=>x.roof===e.roof&&Math.abs(x.x-u)<x.w+s&&Math.abs(x.z-d)<x.d+s),[l,c]=tu(o),h=l-s,f=c-s;a(e.x+t,e.z)&&(e.x=ze(e.x+t,o.x-h,o.x+h)),a(e.x,e.z+i)&&(e.z=ze(e.z+i,o.z-f,o.z+f)),e.y=o.h;return}let r=Math.max(1,Math.ceil(Math.hypot(t,i)/.28));for(let o=0;o<r;o++){if(e.ride<0||e.ride==null){lr(n,e,e.x+t/r,e.z,s,zt,tt),lr(n,e,e.x,e.z+i/r,s,zt,tt);continue}zt(n,e.x+t/r,e.z,s)||(e.x+=t/r),zt(n,e.x,e.z+i/r,s)||(e.z+=i/r)}e.ride>=0&&(e.y=tt(e.x,e.z,n.map))}function eo(n,e,t){e.respawn||(delete e.patrol,e.hp=0,e.respawn=Ou[e.type],Ze(n,"blast",t,{x:e.x,y:e.y,z:e.z,vehicle:e.type}))}function gp(n,e,t=!1){let i=n.vehicles[e.ride];if(i){if(t)eo(n,i,e.i);else{if(e.air&&(zt(n,e.x,e.z,4.1)||Math.abs(e.z)<70&&tt(e.x,e.z,n.map)>0||n.ceilings.some(o=>Math.abs(o.x-e.x)<o.w+3&&Math.abs(o.z-e.z)<o.d+3))){Ze(n,"message",e.i,{text:"Land over open snow"});return}let s=e.air?4.2:e.tank?3.8:2.1,r;for(let o=0;o<12;o++){let a=e.yaw+o*Math.PI/6,l=e.x+Math.cos(a)*s,c=e.z+Math.sin(a)*s;if(!zt(n,l,c,.63)&&yt(n,e,{x:l,z:c},tt(e.x,e.z,n.map)+.7,tt(l,c,n.map)+.7,.2)){r={x:l,z:c};break}}if(!r){Ze(n,"message",e.i,{text:"Move clear of cover to exit"});return}i.y=tt(i.x,i.z,n.map),Object.assign(e,r,{y:tt(r.x,r.z,n.map)})}i.driver=-1,i.speed=0,e.ride=-1,e.air=e.tank=!1,e.reload=0,e.cd=.3}}function p_(n,e){if(e.ride>=0){gp(n,e);return}let{door:t,roof:i,route:s,pickup:r}=pc(n,e);if(r)return Du(n,e,r,Ze,gn);if(t>=0)return bp(n,t,e);if(i>=0)return lc(e,s);let o=uc(n,e),a=n.vehicles[o];if(!a){Ze(n,"message",e.i,{text:"Move within 6 m of a tower, crane or bunker, or approach a door or vehicle"});return}e.knife=!1,e.launcher=!1,e.lock=0,e.camo=0,a.driver=e.i,e.ride=o,e.air=a.type==="heli",e.tank=a.type==="tank",e.flight=n.time,e.low=e.prone=!1,e.lean=0,e.reload=0,e.cd=.32,e.x=a.x,e.z=a.z,e.y=a.y,e.shield=0,Ze(n,"message",e.i,{text:e.air?"Auto climb \xB7 One set of flares per helicopter":e.tank?"Boreal 90 \xB7 Aim to zoom \xB7 Fire cannon":"Snowmobile  /  Steer with your aim"})}var os=n=>n.tank?6:n.air?4:n.mounted?7:n.launcher?5:n.special?n.rare:n.gun;function fc(n,e,t){let i=n.players[e];if(!(!i||i.off===t))if(t){if(i.ride>=0){let s=n.vehicles[i.ride];s.y=tt(s.x,s.z,n.map),s.driver=-1,s.speed=0}n.whistle.owner===e&&(n.whistle={owner:-2,next:n.time+8}),n.bombs=n.bombs.filter(s=>s.i!==e),Object.assign(i,{off:!0,mounted:!1,hp:0,dead:2.8,ride:-1,air:!1,tank:!1,climb:null,streak:0})}else i.off=!1,i.dead=.1}function zn(n,e,t,i,s,r,o=!1,a=!1){let l=n.players[e],c=n.players[i];if(l.off||l.shield||l.dead||n.win!==-1||Le(e,i))return;a&&l.ride<0?t=Math.ceil(l.hp):l.armour&&l.ride<0&&(t*=.5),l.camo=0;let h=n.vehicles[l.ride];h&&(t=Math.min(h.hp,Math.round(t)),h.hp-=t,h.hp||(l.hp=0)),l.blend=0,l.hit=.28,l.last=n.time,t=Math.round(t),h||(l.hp=Math.max(0,l.hp-t)),Ze(n,"hit",e,{source:i,value:t,kind:s,head:o,x:Ds(l).x,y:Mt(l)+(o?.06:-.35),z:Ds(l).z,from:kt(l,r||c),armoured:!!l.armour||!!h}),l.hp||(n.whistle.owner===e&&(n.whistle={owner:-2,next:n.time+8}),l.mounted=!1,l.fellFromAir=l.air,l.lock=0,l.streak=0,++c.streak%3===0&&(c.strike=!0),c.streak===4&&(c.napalm=!0),l.leap=null,l.climb=null,gp(n,l,!0),l.dead=2.8,c.score++,l.ping=null,Ze(n,"down",e,{source:i,kind:s}),!n.hold&&Bs(n,i)>=(n.long?12:7)&&(n.win=i%2))}function m_(n,e){if(e.ride>=0||!e.kit||e.shield){Ze(n,"message",e.i,{text:e.ride>=0?"Exit vehicle first":e.shield?"Wait for spawn shield":"Resupply at a field kit"});return}let t=e.trap===4?pc(n,e).door:-1;if(e.trap===4&&(!(t>=0)||n.doors[t].open||n.traps.some(s=>s.door===t))){Ze(n,"message",e.i,{text:"Stand beside a closed, unrigged bunker door"});return}let i=t>=0?n.doors[t]:e;if(n.traps.some(s=>j(s,i)<2&&Math.abs(s.y-e.y)<1.8&&s.i===e.i)){Ze(n,"message",e.i,{text:"Move farther from your other device"});return}e.blend=0,e.kit--,n.traps.push({x:i.x,z:i.z,y:t>=0?i.base+1.22:e.y,door:t,i:e.i,type:e.trap,arm:1.2,life:75}),n.traps.filter(s=>s.i===e.i).length>4&&n.traps.splice(n.traps.findIndex(s=>s.i===e.i),1),Ze(n,"message",e.i,{text:to[e.trap]+" \xB7 Arms in 1.2s"})}function Hn(n,e){return!e.dead&&!e.shield&&n.storms.some(t=>!Le(t.i,e.i)&&t.timer<=0&&j(t,e)<qn&&!En(n,e))}function Ls(n,e){return Dc(n,e)||!!(e.camo||e.blend>=1)&&!(n.thermal&&n.aim&&os(n)===1)&&!n.ir&&!e.scan&&j(n,e)>=6}function g_(n,e){return!e.knife&&e.gun===1&&!e.special&&!e.mounted&&!e.launcher&&e.ride<0&&!e.dead&&!e.climb&&!e.leap&&!En(n,e)}function x_(n,e,t,i,s,r){let o=n.type==="heli",a=n.type==="tank",l=Math.cos(n.yaw),c=Math.sin(n.yaw),h=o?1.44:a?2.1:.66,f=o?1.38:a?1.42:.58,u=o?2.65:a?3.1:1.48,d=e.x-n.x,x=e.z-n.z,y=(d*l+x*c)/h,m=(t-n.y-(o?1.62:a?1.27:.72))/f,g=(x*l-d*c+(o?.34:0))/u,S=(i*l+r*c)/h,M=s/f,w=(r*l-i*c)/u,_=S*S+M*M+w*w,b=y*S+m*M+g*w,p=y*y+m*m+g*g-1,v=b*b-_*p;return v<0?1/0:(-b-Math.sqrt(v))/_}function Ds(n){return!n.lean||n.dead||n.ride>=0?n:{x:n.x+.5*n.lean*Math.cos(n.yaw),z:n.z+.5*n.lean*Math.sin(n.yaw)}}function y_(n,e,t){let i=Ds(e),s=In(n,e,!0),r=Ds(s),o=os(e),a=gn[o],l=j(i,r)||.01,c=Mt(e),h=e.yaw,f=e.pitch,u=en(kt(i,r)-h),d=Math.atan2(Mt(s)-c-.13,l),x=(t.touch?.075:.019)*(e.aim?.57:1)+.19/l;if(e.camo=e.blend=0,!t.bot&&!s.dead&&!Hn(n,e)&&!Ls(e,s)&&Math.abs(u)<x&&Math.abs(d-f)<(e.air?.2:x+.018)&&yt(n,i,r,c,Mt(s)-.13)&&(h+=u*.87,o!==1&&Math.abs(f-d)*l>.29&&(f=d)),e.clips[o]--,e.cd=a.cd,e.shot=.125,e.ping={x:i.x,z:i.z,at:n.time},e.shield=0,o===1){let y=t.bot?t.scatter??a.spread:a.spread*(e.aim?.46:1)*(e.prone?.58:e.low?.8:1);h+=(Math.random()*2-1)*y,f+=(Math.random()*2-1)*y;let m=i.x,g=i.z,S=Math.sin(h),M=-Math.cos(h),w=Math.tan(f),_=mi(n,m,c,g,S,w,M,455),b={i:e.i,x:m,y:c,z:g,yaw:h,pitch:f,dx:S,dz:M,dy:w,left:455,bot:!!t.bot};Ze(n,"fire",e.i,{x:m,y:c,z:g,X:m+S*_,Y:c+w*_,Z:g+M*_,gun:1,impacts:[]}),xp(n,b,1/60)&&n.rounds.push(b)}else yp(n,e,t,o,i,c,h,f)}function xp(n,e,t){let i=Math.min(e.left,850*t/Math.hypot(1,e.dy));return yp(n,n.players[e.i],e,1,e,e.y,e.yaw,Math.atan(e.dy),i)?!1:(e.x+=e.dx*i,e.z+=e.dz*i,e.y+=e.dy*i,e.left-=i,e.dy-=9.81*i/(850*850),e.left>.001)}function yp(n,e,t,i,s,r,o,a,l){let c=gn[i],h=new Map,f,u=0,d=[],x=new Map;for(let y=0;y<(i===3?9:1);y++){let m=i===1?0:t.bot?t.scatter??c.spread:c.spread*(e.aim?.46:1)*(e.prone?.58:e.low?.8:1),g=i===1?o:o+(Math.random()*2-1)*m,S=i===1?a:a+(Math.random()*2-1)*m,M={},w=Math.sin(g),_=-Math.cos(g),b=Math.tan(S),p=mi(n,s.x,r,s.z,w,b,_,i===3?34:i===1?l:250,0,M),v=null,T=!1,E=n.yeti,A=!1;if(E&&E.hp>0&&!Le(E.owner,e.i)){let C=E.x-s.x,I=E.z-s.z,z=C*w+I*_,F=r+z*b-E.y;z>0&&z<p&&Math.abs(C*_-I*w)<1&&F>=0&&F<3.55&&(p=z,A=!0)}let L;for(let C of n.vehicles)if(C.driver<0&&!C.respawn){let I=x_(C,s,r,w,b,_);I>0&&I<p&&(p=I,L=C)}let U;for(let C of n.squad)if(!Le(C.i,e.i)&&C.hp){let I=C.x-s.x,z=C.z-s.z,F=I*w+z*_,G=r+F*b-C.y;F>0&&F<p&&Math.abs(I*_-z*w)<.55&&G>=0&&G<1.96&&(p=F,U=C)}for(let C of n.players){if(Le(C.i,e.i)||C.dead||C.off)continue;let z=r+b*((C.x-s.x)*w+(C.z-s.z)*_)-C.y>(C.prone?.22:C.low?.4:.85)?Ds(C):C,F=z.x-s.x,G=z.z-s.z,V=F*w+G*_,te=r+b*V-C.y;V>0&&V<p&&Math.abs(F*_-G*w)<(C.air?1.55:C.tank?1.92:C.ride>=0?.84:.5)&&te>=0&&te<(C.air?2.6:C.tank?2.7:C.ride>=0?1.95:C.prone?.62:C.low?1.02:1.95)&&(v=C,p=V,T=Math.abs(F*_-G*w)<.25&&te>(C.prone?.35:C.low?.65:1.55)&&C.ride<0&&(!t.bot||n.level===2))}if(v){let C=h.get(v)||{count:0,head:0};C.count++,C.head+=Number(T),h.set(v,C),M.kind=v.ride>=0?"vehicle":"suit",M.face=0}else if(U){let C=U,I=r+p*b-C.y>1.55&&Math.abs((C.x-s.x)*_-(C.z-s.z)*w)<.25;ci(n,C,I&&i===1?C.hp:c.power*(I?1.5:1),Ze,I),M.kind="suit",M.face=0}else L?(x.set(L,(x.get(L)||0)+c.power),M.kind="vehicle",M.face=0):A&&(u++,M.kind="ice",M.face=0);if(n.bear&&n.bear.leave>n.time){let C=n.bear,I=C.x-s.x,z=C.z-s.z,F=I*w+z*_;F>0&&F<p&&Math.abs(I*_-z*w)<1.25&&Math.abs(r+b*F-C.y-1)<1.08&&(C.leave=n.time,C.swipe=0,C.think=0,Ze(n,"message",e.i,{text:"Polar bear scared off"}))}M.kind&&d.push([s.x+p*w,r+p*b,s.z+p*_,M.kind,M.face]),y||(f={x:s.x,y:r,z:s.z,X:s.x+p*w,Y:r+p*b,Z:s.z+p*_,gun:i});for(let C of n.traps)if(!Le(C.i,e.i)){let I=(C.x-s.x)*w+(C.z-s.z)*_;I>0&&I<p+.25&&Math.hypot(C.x-s.x-I*w,C.z-s.z-I*_,r+b*I-C.y-.13)<.46&&(C.life=0)}}if(u){let y=n.yeti;y.hp=Math.max(0,y.hp-u*c.power),y.hit=.22,Ze(n,"ice",e.i,{x:y.x,y:y.y+1.65,z:y.z}),y.hp||(y.fall=1.15,Ze(n,"slain",e.i,{x:y.x,y:y.y+.8,z:y.z}))}(i!==1||d.length)&&Ze(n,i===1?"arrival":"fire",e.i,{...f,impacts:d});for(let[y,m]of x)y.hp=Math.max(0,y.hp-m),y.hp||eo(n,y,e.i);if(i===6&&d.length){let y={x:f.X,y:f.Y,z:f.Z};cr(n,y,105,1.6,e.i,Ze),Ze(n,"burst",e.i,y);let m=g=>Math.round(68-12*Math.hypot(j(g,y),g.y+.8-y.y));for(let g of n.players)!Le(e.i,g.i)&&!h.has(g)&&m(g)>0&&yt(n,y,g,y.y+.1,Mt(g))&&zn(n,g.i,m(g),e.i,c.name);for(let g of n.squad)!Le(g.i,e.i)&&m(g)>0&&yt(n,y,g,y.y+.1,g.y+1)&&ci(n,g,m(g),Ze)}i===7&&d.length&&!h.size&&!x.size&&["wall","sill","partition","roof","door","lintel"].includes(d[0][3])&&cr(n,{x:f.X,y:f.Y,z:f.Z},25,.35,e.i,Ze);for(let[y,{count:m,head:g}]of h)zn(n,y.i,c.power*(m+.5*g),e.i,g?"Headshot":c.name,null,!!g,i===1&&g>0);return!!d.length}function __(n,e,t){let i=e.yaw+Math.atan2(t.s||0,t.m||0),s=[0,.26,-.26,.52,-.52,.79,-.79,1.2,-1.2,1.57,-1.57,2.1,-2.1,2.62,-2.62,Math.PI];for(let r of s)for(let o=24;o>=10;o-=2){let a=e.x+Math.sin(i+r)*o,l=e.z-Math.cos(i+r)*o;if(zt(n,a,l,1))continue;let c={x:a,z:l,y:tt(a,l,n.map),i:e.i,ride:-1};if(!n.vehicles.some(h=>!h.respawn&&Math.abs(h.y-c.y)<4&&j(h,c)<(h.type==="heli"?4:h.type==="tank"?3.7:2))&&!(n.players.some(h=>!h.dead&&j(c,h)<3)||n.traps.some(h=>!Le(h.i,e.i)&&h.type!==3&&j(c,h)<4))&&!(($r(n,c)||n.fires.some(h=>!Le(h.i,e.i)&&Fi(h,c))||n.storms.some(h=>!Le(h.i,e.i)&&j(h,c)<qn))&&!En(n,c)))return Ze(n,"blink",e.i,{x:e.x,y:e.y,z:e.z,X:a,Y:c.y,Z:l}),Object.assign(e,{x:a,z:l,y:c.y,roof:-1,slow:0,freeze:0,camo:0,blend:0,blinkAt:n.time+30,lock:0,aim:!1,cd:Math.max(.28,e.cd)}),e.i||(n.lock=null),!0}return Ze(n,"message",e.i,{text:"No clear landing \xB7 Blink saved"}),!1}function _p(n,e,t){if(!(n.win>=0)&&(n.time+=e,!(n.time<0))){Xu(n),n.rounds=n.rounds.filter(i=>xp(n,i,e)),n.signals=n.signals.filter(i=>i.end>n.time);for(let i of n.med)i.cool=Math.max(0,i.cool-e);for(let i of n.vehicles)i.respawn&&(i.respawn=Math.max(0,i.respawn-e))===0&&Object.assign(i,{...i.type==="heli"?{flares:1,jam:0}:{},x:i.ox,z:i.oz,y:0,hp:i.max,yaw:i.oz>0?0:Math.PI,speed:0});for(let i of n.players){if(n.win>=0)break;if(i.off)continue;let s=t[i.i]||{},r=In(n,i);if(i.dead){if(i.dead=Math.max(0,i.dead-e),!i.dead){let y=hr(i.i),m=[[0,-8,8][i.i>>1],-37,44,-62,72].map(S=>({x:y*S,z:y*Pc})),g=m.find(S=>!zt(n,S.x,S.z,1)&&n.players.every(M=>M.dead||M.off||(Le(M.i,i.i)?j(S,M)>3:j(S,M)>38&&!yt(n,S,M,1.6,Mt(M)))))||m.find(S=>!zt(n,S.x,S.z,1)&&!n.players.some(M=>!M.dead&&j(S,M)<3))||m[0];Object.assign(i,pp(i.i,i.gun),g,{seq:s.seq||0,score:i.score,strike:i.strike,napalm:i.napalm,blinkAt:i.blinkAt,life:i.life+1,shield:3})}continue}for(let y of["swing","cd","shot","shield","hit","slow","scan","freeze","cool","camo","rush","armour","ir","irCool"])i[y]=Math.max(0,i[y]-e);if(i.yaw=s.yaw??i.yaw,i.pitch=ze(s.pitch||0,-1.28,1.28),i.climb){i.blend=0,ou(n,i,e);continue}if(s.jump&&Hd(n,i,s,Ze),i.leap&&(s={...s,command:!1,skill:!1,blink:!1,mount:!1,use:!1,low:!1,prone:!1,lean:0}),s.signal&&ep(n,i,Mt,zn,ci,Ze),s.mount&&Nu(n,i,Ze),i.mounted&&((s.blink||s.use||s.skill||s.launch||s.swap||s.select)&&Ze(n,"message",i.i,{text:"Pack cannon first"}),s={...s,m:0,s:0,lean:0,blink:!1,skill:!1,launch:!1,use:!1,swap:!1,select:0,low:!1,prone:!1}),s.blink&&i.ride<0&&n.time>=i.blinkAt&&__(n,i,s))continue;if(s.use&&p_(n,i),i.dead||i.climb){i.blend=0;continue}if(s.patrol&&ti(s.patrol)&&!Hn(n,i)&&Bu(n,i,s.patrol,Ze),s.knife&&i.ride<0&&!i.mounted&&!i.leap&&(i.knife=!i.knife,i.launcher=!1,i.lock=i.reload=i.rush=0,i.cd=.23,i.aim=!1,i.ping=null,Ze(n,"message",i.i,{text:i.knife?"Covert \xB7 Close in from behind and press Fire":"Primary equipped"})),s.power&&i.superScope&&os(i)===1&&(i.longZoom=!i.longZoom),s.infra&&!Hn(n,i)&&(s.zoom&&!i.knife&&os(i)===1?i.thermal=!i.thermal:i.irCool||(i.ir=9,i.irCool=24)),(s.drop||s.burn||s.directive)&&!Hn(n,i)&&op(n,i,s,Ze),s.salvo&&ti(s.salvo)&&n.time>=n.reloadAt[i.i]&&!Hn(n,i))if(r.dead||r.shield)Ze(n,"message",i.i,{text:"Enemy shield active \xB7 Strike saved"});else{for(let m of n.players)Le(i.i,m.i)&&(n.reloadAt[m.i]=n.time+Zd);let y=jd(n,i.i,s.salvo);n.barrages.push(y),Ze(n,"barrage",i.i,{x:y.x,z:y.z})}if(s.call&&M_(n,i),s.blizzard&&i.strike&&!Hn(n,i)&&!n.storms.some(y=>Le(y.i,i.i))&&(r.dead||r.shield?Ze(n,"message",i.i,{text:"Wait for enemy deployment shield to clear"}):(i.strike=!1,n.storms.push({i:i.i,x:r.x,z:r.z,y:tt(r.x,r.z,n.map),timer:3,pulses:0,target:r.i,life:r.life}),Ze(n,"storm",i.i))),s.skill&&v_(n,i),i.climb){i.blend=0;continue}if(s.change&&(i.trap=(i.trap+1)%to.length,Ze(n,"message",i.i,{text:to[i.trap]+" \xB7 "+d_[i.trap]})),s.command&&m_(n,i),(s.frag||s.plastic)&&hp(n,i,s,Mt,Ze),s.launch&&i.ride<0&&(i.knife=!1,i.launcher=!i.launcher,i.lock=0,i.cd=.25,i.reload=0),!i.air&&!i.tank&&(s.swap||s.select)){i.launcher=!1,i.lock=0,i.knife=!1;let y=i.special;i.special=!!(!s.select&&i.rare&&!y&&i.gun===3),i.special||(i.gun=s.select?ze(Math.round(s.select)-1,0,3):y?0:(i.gun+1)%4),i.cd=.22,i.reload=0}let o=os(i),a=gn[o];i.reload?(i.reload=Math.max(0,i.reload-e),i.reload||(i.clips[o]=a.cap)):(s.reload||!i.clips[o])&&i.clips[o]<a.cap&&(i.reload=a.load),i.aim=!!s.zoom&&!i.reload&&!i.knife,i.prone=i.ride===-1&&!!s.prone,i.low=i.ride===-1&&!i.prone&&!!s.low;let l=s.m||0,c=s.s||0,h=Math.max(1,Math.hypot(c,l)),f=n.vehicles[i.ride];i.silent=i.knife&&!i.scan&&!i.swing&&!i.hit&&!i.leap,g_(n,i)&&!l&&!c&&!i.shot&&!i.reload&&!i.scan&&!i.freeze&&n.time-i.last>1.6?(i.blend=Math.min(1,i.blend+e/1.25),i.blend===1&&(i.ping=null)):i.blend=0;let u=(s.bot?6.8:i.prone?1.65:i.low?3:i.knife?4.8:i.aim?4:i.rush?18:s.run?12:8.8)*(i.freeze?0:i.slow?.23:1);if(f){i.freeze&&(l=c=f.speed=0);let y=l*(i.air?26:i.tank?13:32)*(i.slow?.28:1);f.speed+=(y-f.speed)*Math.min(1,e*(i.air?3.7:i.tank?2.4:4.6)),f.yaw+=en(i.yaw-f.yaw)*Math.min(1,e*(i.tank?2.7:6));let m=Math.sin(f.yaw)*f.speed+Math.cos(f.yaw)*c*(i.air?15:i.tank?4:6),g=-Math.cos(f.yaw)*f.speed+Math.sin(f.yaw)*c*(i.air?15:i.tank?4:6);i.air?(i.y=Math.min(30,i.y+e*12),i.y>26&&(i.x=ze(i.x+m*e,-84,84),i.z=ze(i.z+g*e,-Xn+4,Xn-4))):hc(n,i,m*e,g*e,i.tank?2.12:.95),Object.assign(f,{x:i.x,y:i.y,z:i.z})}else{let y=i.yaw,m=e*u/h;i.leap?Wd(n,i,e,hc,s):hc(n,i,(Math.sin(y)*l+Math.cos(y)*c)*m,(-Math.cos(y)*l+Math.sin(y)*c)*m,.45),i.walk+=e*Math.min(1,Math.hypot(l,c))*u*1.65;for(let g of n.med)!i.leap&&!g.cool&&Math.abs(i.y-g.y)<2&&j(g,i)<2.05&&yt(n,i,g,i.y+.9,g.y+.55)&&(i.hp<Is||i.kit<4||i.frags<2||!i.charges&&!n.bombs.some(S=>S.i===i.i&&S.sticky))&&(i.hp=Is,i.kit=4,i.frags=2,n.bombs.some(S=>S.i===i.i&&S.sticky)||(i.charges=1),g.cool=23,Ze(n,"message",i.i,{text:"Health and devices restored"}))}n.whistle.owner===-1&&j(i,n.whistle)<2.3&&Math.abs(i.y-n.whistle.y)<2.5&&i.ride<0&&(n.whistle.owner=i.i,Ze(n,"message",i.i,{text:"Secret whistle found \u2022 Call the Yeti"})),n.time-i.last>13&&!n.squad.some(y=>y.healing&&y.patient===i.i)&&(i.hp=Math.min(Is,i.hp+e*3));let d=i.ride<0?ze(s.lean||0,-1,1):0,x=i.lean+(d-i.lean)*Math.min(1,e*15);if(Math.abs(x)<.005)i.lean=0;else{let y=Math.sign(x);i.lean=y*mi(n,i.x,Mt(i),i.z,y*Math.cos(i.yaw),0,y*Math.sin(i.yaw),Math.abs(x)*.5,.17)/.5}i.knife?(s.fire||s.seq>i.seq)&&!i.cd&&!i.freeze&&!i.leap&&Hu(n,i,s,zn,Ze,ci):o===5?S_(n,i,Vu(n,i,In(n,i,!0,!0)),s,e):(s.fire||s.seq>i.seq)&&!i.reload&&!i.cd&&i.clips[o]>0&&(i.seq=s.seq||0,y_(n,i,s))}n.win>=0||(up(n,e,{log:Ze,damage:zn,destroy:eo}),!(n.win>=0)&&(w_(n,e),b_(n,e),n.traps=n.traps.filter(i=>{if(i.arm-=e,i.life-=e,i.life<=0)return!1;let s=In(n,i);return i.type===4||i.type===3?!0:i.arm<=0&&!s.dead&&!s.air&&!s.shield&&j(i,s)<(i.type===1?9:3.6)&&Math.abs(i.y-s.y)<2&&yt(n,i,s,i.y+.32,Mt(s))?(i.type===1?(s.scan=9,s.blend=0,zn(n,s.i,12,i.i,"Tracker beacon",i)):i.type===2?(s.freeze=3,s.camo=s.blend=0,zn(n,s.i,24,i.i,"Ice trap",i)):(s.slow=3.2,zn(n,s.i,58,i.i,"Arc snare")),Ze(n,"pulse",i.i,{x:i.x,y:i.y,z:i.z,type:i.type}),!1):!0}),fp(n,e,Ze),ku(n,e)))}}var no=[{name:"Relaxed",reaction:1.05,track:.35,error:.042,floor:.62,spread:.038,burst:.18,pause:2.42,range:74},{name:"Regular",reaction:.66,track:.22,error:.024,floor:.35,spread:.021,burst:.29,pause:2.14,range:104},{name:"Veteran",reaction:.34,track:.12,error:.014,floor:.19,spread:.012,burst:.41,pause:1.94,range:145}];function vp(n){let[e,t]=n.players,i=n.time,s=j(e,t),r=no[n.level]||no[0];if(t.dead||e.dead||i<0)return n.lock=null,{bot:!0,yaw:t.yaw};if(Hn(n,t))return n.lock=n.sky=n.spotted=null,{bot:!0,yaw:t.yaw,pitch:t.pitch,m:1};let o=n.fires.find(u=>u.i!==t.i&&Fi(u,t));if(o&&!En(n,t))return{bot:!0,yaw:t.z>o.z?Math.PI:0,m:1};let a=$r(n,t);if(a&&a.shots[0].at-i<.6+(n.level||0)*.55&&!En(n,t))return n.lock=null,{bot:!0,yaw:j(t,a)<.1?t.yaw:kt(a,t),m:1};for(let[u,d]of n.doors.entries())!d.open&&Math.abs(d.base-t.y)<1.5&&j(d,t)<2.8&&bp(n,u,t);let l=n.squad.find(u=>u.i===0&&u.hp&&!u.air&&j(u,t)<50&&yt(n,t,u,Mt(t),u.y+1.25));if(l&&(Ls(t,e)||j(t,l)<s||!yt(n,t,e,Mt(t),Mt(e)))){n.lock=null;let u=kt(t,l),d=t.yaw+ze(en(u-t.yaw),-.061,.061);return{bot:!0,launch:t.launcher,yaw:d,pitch:Math.atan2(l.y+1.21-Mt(t),j(t,l)),fire:Math.abs(en(d-u))<.04&&i%1.42<.21,scatter:r.error}}let c=n.yeti;if(c?.owner===0&&c.hp&&j(t,c)<34&&yt(n,t,c,Mt(t),c.y+1.6)){n.lock=null,n.spotted??(n.spotted=i);let u=t.yaw+ze(en(kt(t,c)-t.yaw),-.064,.064);return{bot:!0,launch:t.launcher,yaw:u,pitch:Math.atan2(c.y+1.6-Mt(t),j(t,c)),fire:i>n.spotted+r.reaction&&Math.abs(en(u-kt(t,c)))<.12&&(i-n.spotted)%1.3<.31,scatter:r.error*1.6}}if(n.spotted=null,e.air&&s<r.range+26&&yt(n,t,e,Mt(t),Mt(e))){n.lock=null,n.sky??(n.sky=i);let u=t.yaw+ze(en(kt(t,e)-t.yaw),-.045,.045);return{bot:!0,launch:!t.launcher,yaw:u,pitch:Math.atan2(Mt(e)-Mt(t),s),fire:i-n.sky>r.reaction*3+.8}}if(n.sky=null,t.launcher)return{bot:!0,launch:!0,yaw:t.yaw};if(s<r.range&&!Ls(t,e)&&yt(n,t,e,Mt(t),Mt(e))){n.lock||(n.lock={fireAt:i+r.reaction+Math.random()*.28,sampleAt:i});let u=n.lock;if(i>=u.sampleAt){let y=r.error+r.floor/Math.max(2,s);u.yaw=kt(t,e)+(Math.random()*2-1)*y,u.pitch=Math.atan2(Mt(e)-Mt(t)-(e.prone?.12:e.low?.23:.43),s)+(Math.random()*2-1)*y*.55,u.sampleAt=i+r.track,n.target={x:e.x,z:e.z},n.expire=i+15}let d=t.yaw+ze(en(u.yaw-t.yaw),-.061,.061),x=i>=u.fireAt&&(i-u.fireAt)%r.pause<r.burst&&Math.abs(en(d-u.yaw))<.04&&!e.shield;return{bot:!0,yaw:d,pitch:u.pitch,m:s>25?1:s<7?-.5:0,s:Math.cos(i*1.8)*.6,fire:x,scatter:r.spread+.28/Math.max(2,s)}}if(n.lock=null,Dc(t,e)&&!n.target)return{bot:!0,yaw:t.yaw,m:.38};if(n.hold)return j(t,Bn)<8?{bot:!0,yaw:kt(t,e)}:(i>=(n.think??-4)&&(n.dir=us(n,t,Bn),n.think=i+.16),{bot:!0,yaw:n.dir,m:1});e.ping&&i-e.ping.at<1.5&&(n.target=e.ping,n.expire=i+40);let f=n.traps.find(u=>u.i===0&&u.type===3&&u.arm<0&&j(u,t)<90);if(f&&j(f,t)>3?(n.target=f,n.expire=i+5):f&&(f.life=0),!n.target||j(t,n.target)<2||i>n.expire){let u=[[0,0],[0,186],[-27,43],[-27,172],[45,135],[48,39],[0,186]],[d,x]=u[n.index||0];n.index=((n.index||0)+1)%u.length,n.target={x:d,z:x},n.expire=i+39}return i>=(n.think??-4)&&(n.dir=us(n,t,n.target),n.think=i+.16),{bot:!0,yaw:n.dir,m:1}}var dc=["Rush","Rappel","Camo","Armour"],Mp=["Sprint at high speed for 7s","Rappel within 12 m of a tower, crane or bunker. Hold still in snow for 1.25s to blend in.","Blend into snow for 10s","Absorb 50% damage for 8s"];function pc(n,e){if(e.climb)return{label:(e.climb.down?"Descending":e.climb.rope?"Rappelling":"Climbing")+" \xB7 "+Math.floor(100*e.climb.elapsed/e.climb.duration)+"%"};if(e.mounted||e.leap)return{};if(e.ride>=0)return{label:e.air?"Land":"Exit"};if(e.roof<0){let i=Lu(n,e);if(i)return{pickup:i,label:i.k===10?"Fit Polar 16\xD7":"Take "+gn[i.k].name};let s=n.doors.findIndex(o=>!o.broken&&Math.abs(e.y-o.base)<1.5&&j(o,e)<3.3);if(s>=0)return{door:s,label:n.doors[s].open?"Close door":"Open door"};let r=n.vehicles[uc(n,e)];if(r)return{label:hs[r.type]}}if(jn(n,e)&&e.y<4)return{};let t=ru(n,e);if(t){let i=t.n,s=n.roofs[i];return{roof:i,route:t,label:t.hatch?t.down?"Enter hatch":"Roof hatch":t.down?"Descend":s.building?"Climb roof":s.tower?"Climb sniper tower":s.crane?"Climb crane":"Climb bunker"}}return{}}function bp(n,e,t){let i=n.doors[e];if(!i.broken){if(i.open&&[...n.players,...n.vehicles,...n.squad,n.yeti].some(s=>s&&!s.dead&&!s.respawn&&Math.abs(i.base-s.y)<2.6&&Math.abs(i.x-s.x)<i.w+.6&&Math.abs(i.z-s.z)<i.d+.6)){Ze(n,"message",t.i,{text:"Doorway occupied"});return}if(i.open=!i.open,Ze(n,"door",t.i,{x:i.x,z:i.z}),!!i.open)for(let s of n.traps)s.door===e&&s.arm<=0&&!Le(s.i,t.i)&&(zn(n,t.i,70,s.i,"Door charge"),t.slow=2.4,s.life=0,Ze(n,"pulse",s.i,{x:s.x,y:s.y,z:s.z,type:s.type}))}}function dp(n,e,t){return lc(e,ac(n,e,t))}function v_(n,e){let t=i=>Ze(n,"message",e.i,{text:i});if(e.air){let i=n.vehicles[e.ride];if(!i.flares)return t("Flares spent \xB7 Break sight");i.flares=0,i.jam=n.time+3,i.fxX=i.x,i.fxY=i.y+1,i.fxZ=i.z,i.fxYaw=e.yaw;let s={x:e.x,y:e.y+1,z:e.z,yaw:e.yaw};Ze(n,"flares",e.i,s);for(let r of n.players)r.lockTarget===e.i&&(r.lock=0);for(let r of n.rockets)if(r.target===e.i&&r.ride===e.ride&&!r.decoy){let o=r.i%4<2?1:-1;r.decoy={x:e.x+Math.cos(e.yaw)*o*11,y:e.y-5,z:e.z+Math.sin(e.yaw)*o*11},r.life=Math.min(1.55,r.life)}return t("Flares out \xB7 Lock broken for 3s")}if(e.ride>=0)return t("Exit vehicle to use your skill");if(e.gun===1){if(lc(e,ru(n,e,!0)))return;let i=n.roofs.reduce((r,o)=>j(o,e)<j(r,e)?o:r),s=Math.hypot(Math.max(0,Math.abs(e.x-i.x)-(i.crane?1.5:7)),Math.max(0,Math.abs(e.z-i.z)-(i.crane?2:5.35)));return t(s<=12?"Move outside to a clear side of the "+su(i):"Nearest "+su(i)+" \xB7 "+Math.ceil(s)+" m \xB7 Get within 12 m")}else{if(e.cool)return t("Skill ready in "+Math.ceil(e.cool)+"s");e.gun===0&&(e.rush=7),e.gun===2&&(e.camo=10),e.gun===3&&(e.armour=8),e.cool=23,t(dc[e.gun]+" active")}}function Sp(n){let e=[[18,133],[-48,94],[-29,66],[3,77],[54,119],[11,151],[39,81],[-11,108]].filter(([r,o])=>!zt(n,r,o,1.2)),[t,i]=e[Math.floor(Math.random()*e.length)],s=Math.random()<.5?-1:1;return t*=s,i*=s,{x:t,z:i,y:tt(t,i,n.map),owner:-1,next:0}}function M_(n,e){if(n.whistle.owner!==e.i)return;let t=In(n,e);if(t.dead)return;let{x:i,z:s}=n.caves[1];n.yeti={x:i,z:s,y:tt(i,s,n.map),yaw:kt({x:i,z:s},t),owner:e.i,target:t.i,roof:-1,walk:0,life:52,hp:120,cd:0,wake:1.6,hit:0,swing:0},n.whistle={owner:-2,next:n.time+62},n.track=0,Ze(n,"whistle",e.i)}function b_(n,e){n.whistle.owner===-2&&n.time>=n.whistle.next&&(n.whistle=Sp(n));let t=n.yeti;if(!t)return;let i=n.players[t.target]||In(n,{...t,i:t.owner});if(t.fall){(t.fall-=e)<=0&&(n.yeti=null);return}if(i.dead||(t.life-=e)<=0){Ze(n,"message",i.i,{text:"Hunt over"}),n.yeti=null;return}if(t.hit=Math.max(0,t.hit-e),t.wake=Math.max(0,t.wake-e))return;if(t.climb){ou(n,t,e);return}t.cd=Math.max(0,t.cd-e);let s=i;if(t.roof!==i.roof){if(t.roof>=0){dp(n,t,t.roof);return}let o=n.roofs[i.roof];if(s={x:o.lx,z:o.lz},j(t,s)<1.8&&dp(n,t,i.roof))return}if(n.time>=n.track){n.track=n.time+.13;for(let o of n.doors)!o.open&&Math.abs(o.base-t.y)<1.6&&j(t,o)<3&&(o.open=!0);t.yaw=t.roof>=0?kt(t,s):us(n,t,s)}let r=()=>j(t,i)<3.35&&Math.abs(t.y-i.y)<2.6&&yt(n,t,i,t.y+1.42,Mt(i))&&!i.air;if(t.swing)t.swing=Math.max(0,t.swing-e),t.swing||(r()&&zn(n,i.i,33,t.owner,"Yeti"),t.cd=1.25);else if(r())t.cd||(t.swing=.67);else{let o=e*11.5;hc(n,t,o*Math.sin(t.yaw),-o*Math.cos(t.yaw),.45),t.walk+=e*11}}var qn=16;function En(n,e){return n.ceilings.some(t=>(t.k==="roof"||t.k==="vault")&&Mt(e)<t.base&&Math.abs(e.x-t.x)<=t.w&&Math.abs(e.z-t.z)<=t.d)}function S_(n,e,t,i,s){let r=Ds(e),o=j(r,t),a=Math.atan2(Mt(t)-Mt(e),o);e.lockTarget!==t.i&&(e.lock=0),e.lockTarget=t.i;let l=!Hn(n,e)&&t.air&&!(n.vehicles[t.ride]?.jam>n.time)&&o<195&&Math.abs(en(e.yaw-kt(r,t)))<.18&&Math.abs(e.pitch-a)<.18&&yt(n,r,t,Mt(e),Mt(t));e.lock=l&&!e.reload&&!e.cd?Math.min(1,e.lock+s/(i.bot?2.3:.82)):0,e.lock===1&&i.fire&&(e.seq=i.seq||0,e.camo=e.shield=e.clips[5]=e.lock=0,e.cd=.6,e.shot=.125,n.rockets.push({i:e.i,x:r.x,z:r.z,y:Mt(e),life:5,target:t.i,ride:t.ride,flight:t.flight}),Ze(n,"launch",e.i))}function w_(n,e){Gu(n,e,{damage:zn,eye:Mt,log:Ze,concealed:Ls,sheltered:En}),ap(n,e,{log:Ze,damage:zn,eye:Mt,concealed:Ls,whiteout:Hn,sheltered:En,destroy:eo,maxHP:Is}),n.barrages=n.barrages.filter(t=>{for(;t.shots[t.landed]?.at<=n.time;){let i=t.shots[t.landed++];[...n.huts,...n.halls].some(r=>!r.hp&&Math.abs(r.x-i.x)<r.w+.21&&Math.abs(r.z-i.z)<r.d+.21)&&(i.y=tt(i.x,i.z,n.map)),Ze(n,"blast",t.i,{x:i.x,y:i.y,z:i.z,round:t.landed});let s=r=>Math.max(0,Math.round(114-13*Math.hypot(j(r,i),r.y-i.y)));for(let r of n.players)!Le(t.i,r.i)&&s(r)&&!En(n,r)&&yt(n,i,r,i.y+.72,Mt(r))&&zn(n,r.i,s(r),t.i,"Artillery");for(let r of n.squad)!Le(r.i,t.i)&&s(r)&&!En(n,r)&&yt(n,i,r,i.y+.72,r.y+1)&&ci(n,r,s(r),Ze);for(let r of n.vehicles)r.driver<0&&!r.respawn&&s(r)&&yt(n,i,r,i.y+.72,r.y+.8)&&(r.hp=Math.max(0,r.hp-s(r)),r.hp||eo(n,r,t.i));cr(n,i,80,2.6,t.i,Ze);for(let r of n.traps)j(r,i)<5&&Math.abs(r.y-i.y)<3&&(r.life=0)}return t.landed<t.shots.length}),n.rockets=n.rockets.filter(t=>{if(t.decoy){let l=t.decoy,c=Math.hypot(j(t,l),l.y-t.y),h=Math.min(1,e*61/Math.max(.01,c));for(let f of["x","y","z"])t[f]+=(l[f]-t[f])*h;return c<=2||(t.life-=e)<=0?(Ze(n,"burst",t.i,{x:t.x,y:t.y,z:t.z}),!1):!0}let i=n.vehicles[t.ride],s=t.target>=100?{...i,air:!!i?.patrol,ride:t.ride,flight:i?.patrol?.since}:n.players[t.target??1-t.i],r=Math.hypot(j(t,s),Mt(s)-t.y),o=Math.min(1,e*61/Math.max(r,.01)),a={x:t.x+(s.x-t.x)*o,y:t.y+(Mt(s)-t.y)*o,z:t.z+(s.z-t.z)*o};return!s.air||t.ride!==s.ride||t.flight!==s.flight||(t.life-=e)<=0||!yt(n,t,a,t.y,a.y)?(Ze(n,"burst",t.i,{x:t.x,y:t.y,z:t.z}),!1):(Object.assign(t,a),r<=2?(t.target>=100?(i.hp=Math.max(0,i.hp-gn[5].power),Ze(n,"burst",t.i,a),i.hp||eo(n,i,t.i)):zn(n,s.i,gn[5].power,t.i,gn[5].name),!1):!0)}),n.storms=n.storms.filter(t=>{if(t.timer-=e,tp(n,t,e,En),t.pulses<4&&t.timer<=-1.15*t.pulses){t.pulses++;for(let i of n.players)!Le(i.i,t.i)&&!i.dead&&!i.shield&&j(t,i)<qn&&!En(n,i)&&(i.slow=.32,i.lock=0,zn(n,i.i,32,t.i,"Blizzard strike"))}return t.timer>-4})}function wp(){let n,e,t,i=0,s=new Uint8Array(512);return(r,o)=>{if(e!==o&&(n?.disconnect(),t?.disconnect(),t=n=null,e=o,i=0,r&&o))try{n=r.createMediaStreamSource(o),t=r.createAnalyser(),t.fftSize=s.length,n.connect(t)}catch{t=null}if(!t)return 0;t.getByteTimeDomainData(s);let a=0;for(let l of s)a+=(l-128)**2;return i=Math.min(1,Math.max(i*.82,(Math.sqrt(a/s.length)-.55)/10)),i}}function Tp(){let n=[wp(),wp()],e=0;return(t,i,s)=>{if(i&&s<e)return;e=s+64;let r=i?.voice,o=document.getElementById("mic"),a=document.getElementById("levels"),l=r?.state||"Mic off";o.textContent!==l&&(o.textContent=l),o.classList.toggle("talking",l==="Voice live"),o.classList.toggle("blocked",l==="Enable audio"||l==="Join voice"),a.hidden=!r?.local;for(let c=0;c<2;c++){let h=n[c](t,c?r?.other:r?.local);a.children[c].style.setProperty("--signal",Math.round(100*h)+"%")}}}function Ap(){let n=null,e=1,t=[];return(i,s,r)=>{for(;t.length&&i-t[0].at>=10;)t.shift();if(r.dead||r.ride>=0||r.climb)n=null;else if(!n||r.life!==n.life||j(r,n)>4||Math.abs(r.y-n.y)>1.35)n={x:r.x,y:r.y,z:r.z,life:r.life};else{let o=j(n,r);for(;o>=.85;){let a=(r.x-n.x)/o,l=(r.z-n.z)/o;n.x+=a*.85,n.z+=l*.85,n.y+=(r.y-n.y)*.85/o,t.push({x:n.x-l*.14*e,z:n.z+a*.14*e,y:n.y,yaw:Math.atan2(a,-l),at:i,roof:r.roof>=0}),e=-e,o-=.85,t.length>128&&t.shift()}}return s.ir&&!s.dead?t.filter(o=>Math.hypot(o.y-s.y,j(s,o))<36):[]}}function Ep(n,e){return n.i%2!==e%2&&n.type===3&&n.arm<=0&&-n.arm%3<1.6}var Cp=()=>Array.from(crypto.getRandomValues(new Uint8Array(16)),n=>n.toString(16).padStart(2,"0")).join("");function au(n,e,t,i,s,r=()=>{}){let o=n||Cp(),a="whiteout-v6-"+o.slice(0,20),l=o.slice(20),c=location.href.split(/[?#]/)[0]+"?summit20#join="+o,h={secure:!0,config:{iceServers:[{urls:"stun:stun.l.google.com:19302"},{urls:"stun:stun.cloudflare.com:3478"}],sdpSemantics:"unified-plan"}},f=()=>performance.now(),u=new Map,d=new Map,x=new Map,y,m=!1,g=!1,S=!1,M,w,_,b=0,p,v=Cp(),T=n?-1:0,E,A=!1,L=0,U=[],C=new Set;if(n)try{v=sessionStorage.getItem(a)||v,sessionStorage.setItem(a,v)}catch{}function I(K){let fe=x.get(K);fe&&(x.delete(K),fe.el.srcObject=null,fe.call.close())}function z(){L++,A=!1,E?.getTracks().forEach(K=>K.stop()),E=null;for(let K of[...x.keys()])I(K)}function F(K,fe){if(!K?.c.open||m||fe.type==="state"&&K.c.dataChannel?.bufferedAmount>36e3)return!1;try{return K.c.send(fe),!0}catch{return Et(K),!1}}function G(K,fe){if(n||fe!==void 0)return F(u.get(n?0:fe),K);let Ue=!1;for(let it of u.values())F(it,K)&&(Ue=!0);return Ue}async function V(K){try{await K.el.play(),K.blocked=!1}catch{K.blocked=!0,s("Tap Enable audio to hear voice chat")}}function te(K,fe){if(!fe)return;let Ue=document.createElement?.("audio")||document.getElementById("voice");Ue.playsInline=!0,Ue.autoplay=!0;let it={call:fe,el:Ue};x.set(K,it),fe.on("stream",Wt=>{E&&x.get(K)===it&&(Ue.srcObject=Wt,V(it))});for(let Wt of["error","close"])fe.on(Wt,()=>{x.get(K)===it&&I(K)})}function le(K){U=K.filter(fe=>fe.i!==T);for(let[fe,Ue]of x)(!U.some(it=>it.i===fe&&it.peer===Ue.call.peer)||!E)&&I(fe);if(E){for(let fe of U)if(T<fe.i&&!x.has(fe.i))try{te(fe.i,y.call(fe.peer,E,{metadata:{proof:l}}))}catch{s("Voice interrupted \xB7 Toggle the mic to retry")}}}function Ce(){if(n||m)return;let K=E?[{i:0,peer:a}]:[];for(let[Ue,it]of u)it.voice&&K.push({i:Ue,peer:it.c.peer});let fe=Ue=>K.filter(it=>d.size<=1||Ue%2===it.i%2);for(let[Ue,it]of u)F(it,{type:"voices",list:fe(Ue)});le(fe(0))}function Fe(){n?G({type:"voice",on:!!E}):Ce()}async function ie(){if(!u.size)return;if(E||A){z(),Fe(),s("Voice off");return}let K=++L;A=!0;try{let fe=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!0,noiseSuppression:!0},video:!1});if(K!==L||m||!u.size){fe.getTracks().forEach(Ue=>Ue.stop());return}A=!1,E=fe,fe.getAudioTracks?.()[0]?.addEventListener?.("ended",()=>{E===fe&&(z(),Fe(),s("Mic interrupted"))}),Fe()}catch{K===L&&(A=!1,s("Allow microphone access and retry"))}}function ye(){clearTimeout(w),clearTimeout(_);let K=y;y=null;let fe=[...u.values()].map(Ue=>Ue.c).concat([...C]);u.clear(),C.clear(),z(),U=[];for(let Ue of fe)Ue.close();K?.destroy()}function Te(){m||(m=!0,clearTimeout(M),clearInterval(p),ye(),globalThis.removeEventListener?.("online",Ke))}function Oe(K){m||(Te(),i(K))}function pe(){if(!(m||M)){if(!n&&u.size){for(let K of u.keys())t({type:"left"},K);g||d.clear()}if(ye(),++b>12&&(n||!S))return Oe("Room unavailable. Keep the host tab open and retry your invite.");r(n?"Reconnecting to host\u2026":"Restoring the room\u2026"),M=setTimeout(X,Math.min(6e3,1250*b))}}function Ke(){!m&&M&&(clearTimeout(M),X())}function Et(K){if(u.get(K.i)===K&&(u.delete(K.i),K.c.close(),I(K.i),!m)){if(n)return pe();g||d.delete(K.ticket),t({type:"left"},K.i),u.size||(z(),g&&r("Waiting for players to rejoin\u2026")),Ce()}}function Je(K){if(!K)return pe();C.add(K);let fe=setTimeout(()=>{C.delete(K)&&(K.close(),n&&pe())},18e3),Ue;function it(){clearTimeout(fe),C.delete(K)&&n&&pe(),Ue&&Et(Ue)}function Wt(at){C.delete(K),clearTimeout(fe),Ue={c:K,i:at,ticket:K.metadata?.ticket,at:f(),ack:f(),ping:f(),voice:!1},u.set(at,Ue),b=0,clearTimeout(w),(n||u.size===1)&&r("")}for(let at of["close","error"])K.on(at,it);K.on("open",()=>{C.has(K)&&!n&&K.send({type:"challenge",build:20})});function Vt(){if(K.metadata?.build!==20){K.send({type:"busy",reason:"update"}),setTimeout(()=>K.close(),300);return}let at=K.metadata?.ticket;if(K.metadata?.proof!==l||typeof at!="string"||!/^([a-f0-9]{32})$/.test(at)){K.close();return}let ee=d.get(at),ke=ee||[1,2,3,4,5].find(Ge=>!u.has(Ge));if(!ke||!ee&&g||u.has(ke)){K.send({type:"busy",reason:ee?"retry":g?"started":"full"}),setTimeout(()=>K.close(),300);return}d.set(at,ke),Wt(ke),F(Ue,{type:"hello",i:ke}),t({type:"joined",resumed:!!ee},ke),Ce()}K.on("data",at=>{if(!(m||!at)){if(!Ue){if(!C.has(K))return;if(!n){at.type==="accept"&&Vt();return}if(at.type==="challenge"){if(at.build!==20)return Oe("Your host needs to refresh Whiteout and send a new invite.");K.send({type:"accept"});return}if(at.type==="busy")return at.reason==="update"?Oe("Refresh Whiteout and reopen the latest invite."):at.reason==="retry"?pe():Oe(at.reason==="full"?"All six places are taken.":"Match in progress. Ask the host for the next lobby.");at.type==="hello"&&Number.isInteger(at.i)&&at.i>=1&&at.i<=5&&(T=at.i,Wt(0));return}if(u.get(Ue.i)===Ue){if(Ue.at=f(),at.type==="ping")return void F(Ue,{type:"pong"});if(at.type==="pong"){Ue.ack=Ue.at;return}if(n&&at.type==="seat"){T=at.i;return}if(n&&at.type==="voices"){le(at.list);return}if(!n&&at.type==="voice"){Ue.voice=!!at.on,Ce();return}(n?["offer","deploy","state","waiting"].includes(at.type):["ready","input"].includes(at.type))&&t(at,Ue.i)}}})}function X(){if(M=null,m)return;let K;try{K=y=new Peer(n?void 0:a,h)}catch{return Oe("WebRTC is unavailable. Try a current browser.")}w=setTimeout(pe,18e3),K.on("open",()=>{if(!(y!==K||m))if(clearTimeout(_),n){if(!u.size&&!C.size)try{Je(K.connect(a,{reliable:!0,serialization:"json",metadata:{proof:l,ticket:v,build:20}}))}catch{pe()}}else clearTimeout(w),b=0,S||(S=!0,e(c),r(""))}),K.on("connection",fe=>{y===K&&!n&&C.size<10?Je(fe):fe.close()}),K.on("call",fe=>{let Ue=U.find(it=>it.peer===fe.peer&&it.i<T);if(y!==K||!Ue||!E||x.has(Ue.i)||fe.metadata?.proof!==l)return fe.close();te(Ue.i,fe),fe.answer(E)}),K.on("error",()=>{y===K&&!u.size&&(n||!S||!K.open)&&pe()}),K.on("close",()=>{y===K&&pe()}),K.on("disconnected",()=>{if(y===K){if(!u.size)return pe();clearTimeout(_),_=setTimeout(()=>{if(y===K&&K.disconnected)try{K.reconnect()}catch{}},2100)}})}return p=setInterval(()=>{if(!n){for(let K of C)if(K.open)try{K.send({type:"challenge",build:20})}catch{}}for(let K of u.values()){let fe=f();fe-K.at>18e3||fe-K.ack>22e3?Et(K):fe-K.ping>=2e3&&(K.ping=fe,F(K,{type:"ping"}))}},1e3),globalThis.addEventListener?.("online",Ke),X(),{send:G,url:c,close:Te,toggle:ie,listen:()=>Promise.all([...x.values()].map(V)),online:K=>u.has(K),lock(){g=!0;let K=[...u.values()].sort((fe,Ue)=>fe.i-Ue.i);u.clear(),d.clear(),K.forEach((fe,Ue)=>{fe.i=Ue+1,u.set(fe.i,fe),d.set(fe.ticket,fe.i),F(fe,{type:"seat",i:fe.i})}),Ce()},get voice(){let K=[...x.values()],fe=K.find(it=>it.el.srcObject)?.el.srcObject;return{state:A?"Cancel mic":E?U.length?K.some(it=>it.blocked)?"Enable audio":fe?"Voice live":"Connecting":"Waiting for friend":U.length?"Join voice":"Mic off",local:E,other:fe}},reset:pe,get muted(){return!E},get connected(){return!!u.size},get modern(){return!0},get busy(){return!u.size||[...u.values()].every(K=>K.c.dataChannel?.bufferedAmount>16e3)}}}var lu=[],T_=[["#133148","#345971","#6089a3","#abd7e6"],["#172240","#334073","#736b9c","#cfcdf4"],["#162e31","#325356","#60847a","#c1ded3"]],ln=n=>document.getElementById(n);function Rp(n){if(lu[n])return lu[n];let e=da(n),t=document.createElement("canvas");t.width=704,t.height=1600;let i=t.getContext("2d"),s=T_[n];i.setTransform(4,0,0,4,352,800),i.fillStyle=s[0],i.fillRect(-88,-200,176,400);for(let r=-88;r<88;r++)for(let o=-160;o<160;o++){if(Math.abs(o)<96)continue;let a=kn(r,o,n);a<.2&&a>-.7||(i.fillStyle=a<0?"#0c2235":s[a>12?2:1],i.globalAlpha=a<0?.8:Math.min(1,.28+a/25+(a%3<.55?.26:0)),i.fillRect(r,o,1,1))}i.globalAlpha=1;for(let r of[...e.walls,...e.ceilings])r.k!=="vault"&&(i.fillStyle=r.k==="pine"?"#59a193":r.k==="freight"?"#cd875b":r.k==="cliff"?s[1]:r.k==="rock"?s[2]:s[3],r.k==="pine"?(i.beginPath(),i.arc(r.x,r.z,1.6,0,Math.PI*2),i.fill()):i.fillRect(r.x-r.w,r.z-r.d,r.w*2,r.d*2));i.strokeStyle="#e4f5ff36",i.lineWidth=.36;for(let r=-88;r<88;r+=22)i.strokeRect(r,-200,.02,400);for(let r=-200;r<200;r+=25)i.strokeRect(-88,r,176,.02);for(let r of e.caves)i.fillStyle="#07121ccc",i.fillRect(r.x-r.w,r.z-r.d,r.w*2,r.d*2),i.fillStyle="#9be4f5",i.font="bold 7px Arial",i.textAlign="center",i.fillText("CAVE",r.x,r.z+2);for(let r of e.roofs)(r.tower||r.crane)&&(i.fillStyle="#112b3a",i.font="bold 8px Arial",i.textAlign="center",i.fillText(r.crane?"C":"\u271B",r.x,r.z+2.7));return lu[n]=t,t}function Pp(){for(let n=0;n<3;n++){let e=ln("sector"+n),t=e.getContext("2d");t.setTransform(0,1,-1,0,400,0),t.drawImage(Rp(n),0,0,176,400)}}function Ip(){let n,e,t=0,i,s,r,o=[],a="Cover",l=Array.from(ln("jobs").children);l.forEach((d,x)=>d.onclick=()=>{a=Qr[x],f()});let c=ln("targetMap"),h=c.getContext("2d");function f(){let d=r==="burn"?Rs({...e,line:o}):null;h.setTransform(1,0,0,1,0,0),h.drawImage(Rp(i.map),0,0),h.setTransform(4,0,0,4,352,800);for(let g of i.huts)h.fillStyle=g.hp?g.hp<=100?"#bc6036":"#247f84":"#203a49",h.fillRect(g.x-g.w-.3,g.z-g.d-.3,g.w*2+.6,g.d*2+.6),h.fillStyle="#dcffef",h.font="bold 7px Arial",h.textAlign="center",h.fillText(g.hp?"W":"\xD7",g.x,g.z+2.5);function x(g,S,M,w,_=1.2){h.beginPath(),h.arc(g.x,g.z,S,0,Math.PI*2),h.fillStyle=M,h.fill(),h.strokeStyle=w,h.lineWidth=_,h.stroke()}if(r==="burn")oc(h,d,"#ff7010d9"),x(d[0],2,"#fff4de","#f93"),x(d.at(-1),2,"#ff8c11","#fff");else if(r==="directive"){let g=i.squad.filter(M=>Le(M.i,s)),S=a==="Medic"||a==="Protect";for(let M of l)M.setAttribute("aria-pressed",String(M.textContent===a)),M.disabled=M.textContent==="Medic"&&!g.some(w=>w.slot===0);ln("targetHelp").textContent={Cover:"Tap a position to hold. Your squad watches the approaches.",Attack:"Tap an assault point. The rifle team advances and flanks contacts.",Protect:"Regroup around you and follow as you move.",Medic:"Call the medic to you. Take cover for 1.5s to begin treatment."}[a],ln("launchData").textContent=g.map(M=>["Medic","Rifle","Flank"][M.slot]+" "+Math.ceil(M.hp)).join("  \xB7  "),ln("sendStrike").textContent=S?"Call "+(a==="Medic"?"medic":"escort"):"Order "+a.toLowerCase(),ln("sendStrike").disabled=!g.length||l.find(M=>M.textContent===a)?.disabled,S&&(e={x:i.players[s].x,z:i.players[s].z}),x(e,7,"#57fbcc40","#5affea");for(let M of g)x(M,2,M.slot===0?"#7eff80":"#23d2c4","#fff",.5)}else if(r==="patrol")x(e,55,"#6fe4ff38","#79ddff",1.2);else if(r==="drop"){x(e,11,"#00fdeb48","#78fff4",1.1);for(let[g,S]of[[0,-5],[5,4],[-5,4]])x({x:e.x+g,z:e.z+S},1.4,"#afffff","#123337",.4)}else{x(e,Kr,"#ff9d262e","#ffb958",1);for(let[g,S]of iu)x({x:e.x+g,z:e.z+S},.95,"#ffb243","#ffd698",.3)}for(let g of i.halls)h.fillStyle="#132736",h.font="bold 9px Arial",h.textAlign="center",h.fillText(g.hp?g.levels:"\xD7",g.x,g.z+3);let y=i.players[s];if(x(y,4,"#45f5fe","#052c37"),x(n,5,"#ff4439","#fff"),x(n,8,"transparent","#ff4938",1.2),h.strokeStyle="#ffbc55",h.lineWidth=1.55,!d)for(let g=0;g<4;g++)h.save(),h.translate(e.x,e.z),h.rotate(g*Math.PI/2),h.beginPath(),h.moveTo(0,10),h.lineTo(0,21),h.stroke(),h.restore();let m=[...i.huts,...i.halls].find(g=>Math.abs(e.x-g.x)<=g.w&&Math.abs(e.z-g.z)<=g.d);ln("targetReadout").textContent=m&&r==="salvo"?(m.levels?"Watch house":"Armory")+" \xB7 "+Math.ceil(100*m.hp/m.maxHP)+"% intact":d?Math.round(Ps(d))+" / 60 m  \xB7  Drag to redraw":r==="directive"?a+"  \xB7  "+Math.round(j(e,y))+" m away":j(e,n)<1?"On enemy marker":Math.round(j(e,n))+" m from marker"}function u(d){let x=c.getBoundingClientRect();e=Jd((d.clientX-x.left)/x.width,(d.clientY-x.top)/x.height),r==="burn"&&(o.length?o.length<42&&Ps(o)<60&&j(e,o.at(-1))>=2&&o.push(e):o.push(e)),f()}return c.onpointerdown=d=>{c.setPointerCapture?.(d.pointerId),o=[],u(d)},c.onpointermove=d=>{c.hasPointerCapture?.(d.pointerId)&&u(d)},c.onpointerup=d=>{c.hasPointerCapture?.(d.pointerId)&&(u(d),c.releasePointerCapture(d.pointerId))},ln("recenter").onclick=()=>{o=[],e={...n},f()},{get point(){return{x:e.x,z:e.z,...r==="burn"?{line:Rs({...e,line:o})}:r==="directive"?{job:a}:{}}},open(d,x,y){r=y,o=[],a="Cover",ln("jobs").hidden=r!=="directive",ln("recenter").hidden=r==="directive",ln("sendStrike").disabled=!1;let m=r==="drop",g=r==="burn",S=r==="patrol"?"Air support":r==="directive"?"Squad orders":m?"Squad drop":g?"Napalm":"Artillery";ln("mission").textContent=S,ln("targeting").setAttribute("aria-label",S+" targeting"),c.setAttribute("aria-label","Select "+S.toLowerCase()+" location"),ln("launchData").textContent=r==="patrol"?"30s on station \xB7 90s cooldown":m?"Medic, rifleman & flanker \xB7 80s":g?"Draw up to 60 m \xB7 Burns for 9s":"6 missiles / 3.2 s to impact",ln("targetHelp").textContent=r==="patrol"?"Choose an area to patrol. Your helicopter will engage exposed enemies inside the blue circle.":m?"Tap a drop zone. Your squad lands on clear ground nearby and engages the enemy. You\u2019re in blue.":g?"Draw a path with your finger or mouse. Tap for a straight line. Ignition in 2.4s.":"Tap the map to aim. The red marker shows your last enemy sighting. You\u2019re in blue.",ln("sendStrike").textContent=r==="patrol"?"Dispatch pilot":m?"Deploy squad":g?"Call napalm":"Fire 6 missiles";let M=In(d,d.players[x]);if((i!==d||d.time-n.at>=15||n.i!==M.i||n.life!==M.life)&&(n={i:M.i,x:M.x,z:M.z,at:d.time,life:M.life}),i=d,s=x,e={...n},t=-1,m||r==="directive"){let w=d.players[x];e={x:ze(w.x+Math.sin(w.yaw)*13,-83,83),z:ze(w.z-Math.cos(w.yaw)*13,-195,195)}}ln("targetName").textContent=si[d.map],ln("targeting").hidden=!1,f()},nudge(d,x){o=o.map(y=>({x:ze(y.x+d,-83,83),z:ze(y.z+x,-195,195)})),e={x:ze(e.x+d,-88,88),z:ze(e.z+x,-200,200)},f()},tick(d){d-t<.2||(t=d,ln("fixAge").textContent="Enemy position \xB7 "+Math.floor(d-n.at)+"s ago",f())}}}function Lp(n,e,t,i){let s=new Set,r=null,o=new Set,a=new Map,l=0,c=0,h=0,f=0,u={touch:navigator.maxTouchPoints>0,yaw:0,pitch:0,s:0,m:0,low:!1,zoom:!1,fire:!1,seq:0},d=p=>document.getElementById(p);function x(){y(),s.clear(),r=null,o.clear(),a.clear(),h=f=0,d("pad").firstElementChild.style.transform="",Object.assign(u,{s:0,m:0,prone:!1,lean:0,tilt:0,zoom:!1,fire:!1,dash:!1,command:!1,swap:!1})}function y(){u.knife=u.power=!1,u.patrol=null,u.jump=u.signal=!1,u.mount=u.frag=u.plastic=!1,u.directive=u.drop=u.burn=u.salvo=null,u.blink=!1,u.blizzard=u.launch=u.skill=u.infra=u.call=u.use=u.change=u.select=u.reload=u.command=u.swap=!1}function m(){return u.lean=s.has("Comma")?-1:s.has("Period")?1:u.tilt||0,u.run=u.dash||s.has("ShiftLeft")||s.has("ShiftRight"),u.s=ze(h+Number(s.has("KeyD")||s.has("ArrowRight"))-Number(s.has("KeyA")||s.has("ArrowLeft")),-1,1),u.m=ze(f+Number(s.has("KeyW")||s.has("ArrowUp"))-Number(s.has("KeyS")||s.has("ArrowDown")),-1,1),u}function g(p,v){let T=(u.zoom?u.far?.062:u.precise?.16:.48:1)*(u.touch?4.3/Math.max(innerWidth,640):.0037);u.yaw+=p*T,u.pitch=ze(u.pitch-v*T*.62,-1.28,1.28)}function S(){u.fire=!0,u.seq++}addEventListener("keydown",p=>{if(!(!n()||p.repeat))switch(s.add(p.code),p.code){case"Escape":case"KeyP":e();break;case"Digit1":case"Digit2":case"Digit3":case"Digit4":u.select=+p.code[5];break;case"Space":p.preventDefault(),u.jump=!0;break;case"Digit8":u.signal=!0;break;case"KeyC":_();break;case"KeyL":b();break;case"KeyT":t();break;case"KeyY":u.mount=!0;break;case"KeyQ":u.command=!0;break;case"KeyB":u.skill=!0;break;case"Digit9":u.knife=!0;break;case"KeyO":u.power=!0;break;case"KeyI":u.infra=!0;break;case"KeyJ":u.blink=!0;break;case"KeyV":u.blizzard=!0;break;case"Digit6":u.frag=!0;break;case"Digit7":u.plastic=!0;break;case"Digit5":u.launch=!0;break;case"KeyH":u.call=!0;break;case"KeyE":u.use=!0;break;case"KeyG":u.change=!0;break;case"KeyR":u.reload=!0;break;case"KeyM":i();break;case"KeyF":S();break;case"KeyZ":u.zoom=!u.zoom;break}}),addEventListener("keyup",p=>{s.delete(p.code),p.code==="KeyF"&&(u.fire=o.size>0)}),addEventListener("contextmenu",p=>{n()&&p.preventDefault()}),addEventListener("pointerdown",p=>{if(!n())return;let v=p.target.closest("button")?.id,T=v==="blast"||v==="blastLeft";if(v&&!T)return;if(p.pointerType==="mouse"){if(p.button===2){u.zoom=!0;return}!T&&!document.pointerLockElement&&d("world").requestPointerLock?.()?.catch?.(()=>{})}let E=u.rightStick?p.clientX>innerWidth*.6:p.clientX<innerWidth*.4;if(p.pointerType!=="mouse"&&!v&&E&&r===null){r=p.pointerId;let A=d("pad").getBoundingClientRect();l=p.clientX,c=p.clientY,p.target.closest("#pad")&&(l=A.left+A.width/2,c=A.top+A.height/2,M(p));return}(T||p.pointerType==="mouse")&&(o.add(p.pointerId),S()),a.set(p.pointerId,{x:p.clientX,y:p.clientY,threshold:T?5:0})});function M(p){let v=p.clientX-l,T=p.clientY-c,E=Math.max(d("pad").clientWidth*.32,Math.hypot(v,T),1);h=v/E,f=-T/E,d("pad").firstElementChild.style.transform="translate("+h*72+"%,"+-f*72+"%)"}addEventListener("pointermove",p=>{if(n())if(p.pointerId===r)M(p);else if(document.pointerLockElement)g(p.movementX,p.movementY);else{let v=a.get(p.pointerId);if(!v||Math.hypot(p.clientX-v.x,p.clientY-v.y)<v.threshold)return;g(p.clientX-v.x,p.clientY-v.y),v.x=p.clientX,v.y=p.clientY,v.threshold=0}});function w(p){p.pointerId===r&&(r=null,h=f=0,d("pad").firstElementChild.style.transform=""),a.delete(p.pointerId),o.delete(p.pointerId)&&(u.fire=o.size>0||s.has("KeyF")),p.button===2&&(u.zoom=!1)}addEventListener("pointerup",w),addEventListener("pointercancel",w),addEventListener("blur",x),document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&n()&&e()});function _(){u.low=!u.low,u.prone=!1}function b(){u.prone=!u.prone,u.low=!1}d("prone").onpointerdown=b;for(let[p,v]of[["leftPeek",-1],["rightPeek",1]])d(p).onpointerdown=()=>u.tilt=u.tilt===v?0:v;d("duck").onpointerdown=_,d("dash").onpointerdown=()=>u.dash=!u.dash,d("scope").onpointerdown=()=>u.zoom=!u.zoom;for(let p of["frag","plastic"])d(p).onclick=()=>{n()&&(u[p]=!0)};return d("order").onclick=()=>u.command=!0,d("ammo").onclick=()=>u.swap=!0,{state:u,clear:x,spend:y,read:m}}var $o=new q;function hi(n,e,t,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;$o.copy(e),$o[i]=0,$o.normalize();let c=.5*o/(o+a),h=1-$o.angleTo(n)/l;return Math.sign($o[t])===1?h*c:a/(o+a)+c+c*(1-h)}var Qo=class n extends ai{constructor(e=1,t=1,i=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new q,c=new q,h=new q(e,t,i).divideScalar(2).subScalar(r),f=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,x=f.length/6,y=new q,m=.5/o;for(let g=0,S=0;g<f.length;g+=3,S+=2)switch(l.fromArray(f,g),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),f[g+0]=h.x*Math.sign(l.x)+c.x*r,f[g+1]=h.y*Math.sign(l.y)+c.y*r,f[g+2]=h.z*Math.sign(l.z)+c.z*r,u[g+0]=c.x,u[g+1]=c.y,u[g+2]=c.z,Math.floor(g/x)){case 0:y.set(1,0,0),d[S+0]=hi(y,c,"z","y",r,i),d[S+1]=1-hi(y,c,"y","z",r,t);break;case 1:y.set(-1,0,0),d[S+0]=1-hi(y,c,"z","y",r,i),d[S+1]=1-hi(y,c,"y","z",r,t);break;case 2:y.set(0,1,0),d[S+0]=1-hi(y,c,"x","z",r,e),d[S+1]=hi(y,c,"z","x",r,i);break;case 3:y.set(0,-1,0),d[S+0]=1-hi(y,c,"x","z",r,e),d[S+1]=1-hi(y,c,"z","x",r,i);break;case 4:y.set(0,0,1),d[S+0]=1-hi(y,c,"x","y",r,e),d[S+1]=1-hi(y,c,"y","x",r,t);break;case 5:y.set(0,0,-1),d[S+0]=hi(y,c,"x","y",r,e),d[S+1]=1-hi(y,c,"y","x",r,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};function Dp(n,e){let t=o=>{let a=n.load(o+".webp");return a.wrapS=a.wrapT=_s,a.anisotropy=2,a},i=t("stone"),s=t("metal");function r(o,a="station"){o.customProgramCacheKey=()=>"alpine16-"+a,o.onBeforeCompile=l=>{l.uniforms.powderTex={value:e},l.uniforms.rockTex={value:i},l.uniforms.paintTex={value:s},l.vertexShader=`varying vec3 slopeP; varying vec3 slopeN;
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
    #endif`))}}return{metal:s,coat:r,dispose(){e.dispose(),s.dispose(),i.dispose()}}}function Np(n,e,t){n.customProgramCacheKey=()=>"whiteout-hardware16",n.onBeforeCompile=i=>{i.uniforms.weather={value:e},i.uniforms.snowWrap=t,i.vertexShader=`varying vec3 vLocal; varying vec3 vPartN;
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
   #include <opaque_fragment>`)}}function Up(n,e,t){let i=[],s=[],r=[];for(let c=0;c<4;c++){let h=c*Math.PI/2,f=Math.cos(h),u=Math.sin(h),d=c%2?200:88,x=c%2?88:200,y=2*(d+89),m=Math.ceil(y/2.55),g=i.length/3,S=e*137+c*57;for(let M=0;M<=m;M++){let w=(M/m-.5)*y;for(let _=0;_<=12;_++){let b=_/12,p=w+S+3*b,v=Math.sin(1.81*p+b*17)+1.85*Math.sin(.68*p+b*7)+3.9*Math.cos(.29*p+b*5),T=52+17*Math.sin(.034*p+5)+13*Math.cos(.086*p)+7*Math.sin(.18*p),E=Math.sin(.08*p)*3.5+1.7*Math.sin(.29*p),A=x+7+b*53+E+b*(3*Math.cos(p*.1)+1.18*Math.sin(p*.27)),U=-6+Math.min(1,(y*.5-Math.abs(w))/33)*(Math.pow(b,1.27)*(T+7)+v*(.14+.76*b)+3.8*Math.sin(b*9+p*.11)*b);i.push(w*f+A*u,U,A*f-w*u),r.push(.33,.36,.405);let C=g+M*13+_;M&&_&&s.push(C-14,C-13,C,C-14,C,C-1)}}}let o=new Bt;o.setAttribute("position",new mt(i,3)),o.setAttribute("color",new mt(r,3)),o.setIndex(s),o.computeVertexNormals();let a=new Qn({vertexColors:!0,side:sn});t(a,"horizon");let l=new Dt(o,a);l.receiveShadow=!0,n.add(l)}function zp(n,e,t,i){let s=[],r=[],o=[],a=[],l=113,c=()=>(l=Math.imul(1664525,l)+1013904223>>>0)/4294967296;function h(u,d,x,y,m=!1){let g=c()*3.14159,S=y*(.195+.055*c()),M=d-.18,w=c()>.47?.5:0,_=(.77+c()*.21)*(t===1?.69:.98),b=m?2:3;for(let p=0;p<b;p++){let v=g+p*Math.PI/b,T=S*Math.cos(v),E=S*Math.sin(v),A=s.length/3;s.push(u-T,M,x-E,u+T,M,x+E,u+T,M+y,x+E,u-T,M+y,x-E);let L=w+.004,U=w+.496;r.push(L,0,U,0,U,1,L,1);for(let C of[.56,.56,1.23,1.23])o.push(.87*C*_,.96*C*_,1.1*C*_);a.push(A,A+1,A+2,A,A+2,A+3)}}function f(){let u=new Bt;u.setAttribute("position",new mt(s,3)),u.setAttribute("uv",new mt(r,2)),u.setAttribute("color",new mt(o,3)),u.setIndex(a);let d=e.load("fir.webp",()=>{x.visible=!0,i()});d.colorSpace=tn;let x=new Dt(u,new qt({map:d,alphaTest:.4,side:sn,vertexColors:!0,alphaToCoverage:!0}));x.castShadow=!0,x.visible=!!d.image,n.add(x)}return{pine:h,finish:f}}function Fp(n,e,t){let{box:i,bar:s,cyl:r,edge:o,group:a,batch:l,coat:c,light:h}=t,f=1280129,u=8650723,d=16754743,x=14740982,y=4543333,m=1517109,g=e.huts.map(_=>{let{x:b,z:p,w:v,d:T}=_,E=a(n,b,0,p),A=a(E),L=a(E),U=a(E),C=[10006201,6521235,7753789][e.map];for(let I of _.parts){let z=I.k==="partition"?y:I.k==="roof"?m:C;i(A,z,I.x-b,(I.base+I.h)/2,I.z-p,2*I.w,I.h-I.base,2*I.d)}i(A,x,0,4.61,0,v*2+.53,.15,T*2+.54),i(A,3689306,0,.018,0,2*v-.6,.04,2*T-.6);for(let I=-Math.floor(v)+1;I<v-.6;I++)i(A,2701126,I,.042,0,.035,.012,2*T-.86);for(let I of[-1,1]){let z=a(A,0,0,I*(T-.22));I<0&&(z.rotation.y=Math.PI),i(z,f,0,3.53,0,v*2+.02,.91,.48),i(z,m,0,4.07,0,2*v+.16,.19,.64),i(z,m,0,3.59,.28,2.06,.91,.11);for(let G of[-1,1]){s(z,x,[G*.63,3.88,.36],[G*.34,3.29,.36],.129,.04),s(z,x,[G*.34,3.29,.36],[0,3.78,.36],.129,.04),i(z,m,G*2.14,1.51,0,.28,3.02,.66),i(z,u,G*2.145,1.66,0,.08,1.9,.68),i(z,m,G*(v-.25),2,0,.48,4,.65),i(z,m,G*(v+2)/2,1,0,v-2,.13,.69),i(z,x,G*(v+2)/2,1.085,.22,v-2.31,.052,.24),i(z,y,G*(v+2)/2,2.5,0,v-2,.17,.62);for(let V=0;V<4;V++)i(z,y,G*(v+2)/2,2.68+V*.09,.24,v-2.85,.038,.045);i(z,h,G*(v-.79),3.55,.26,.52,.18,.1),i(z,f,G*(v+2)/2,.35,0,v-2,.48,.48)}i(z,h,0,3.056,0,3.48,.075,.61),i(A,f,(v-.22)*I,3.53,0,.49,.91,2*T),i(A,m,(v-.22)*I,1,0,.63,.14,4.48),i(A,f,(v-.22)*I,.35,0,.48,.48,2*T),i(A,m,(v-.22)*I,2.48,0,.63,.14,4.48);for(let G of[-1,1])i(A,m,(v-.22)*I,1.75,2.08*G,.56,1.52,.18),i(A,y,I*(v-.54),2.03,G*(T-.58),.44,4,.44);i(A,m,0,3.99,I*2.5,2*v-.4,.29,.22);for(let G of[-1,1])i(A,y,G*2.33,3.82,I*2.5,2.7,.16,.48),i(A,h,G*2.33,3.73,I*2.5,2.4,.04,.32);i(A,d,I*1.64,.05,0,.096,.016,2*T-.62);let F=-_.j*2.25;i(A,m,F,2.07,I*1.72-1.3*_.j,.99,1.07,.105),i(A,2545552,F,2.07,I*1.78-1.3*_.j,.89,.97,.09),i(A,x,F,2.07,I*1.84-1.3*_.j,.66,.21,.048),i(A,x,F,2.07,I*1.84-1.3*_.j,.21,.66,.048);for(let G=0;G<7;G++){let V=(G-3)*v*.28;s(L,2497814,[V,4.5,T*I],[V+.51,2.61+.41*Math.sin(G),I*(T+.27)],.09,.09),i(L,3024932,V,4.69,I*(T-.54),1.36,.15,1.45,.07,G*.2,.17)}}for(let I=0;I<12;I++)i(A,2174778,-2.25*_.j,.21+I*.19,-1.3*_.j,.398,.067,3.32);i(A,u,-2.25*_.j,2.37,-1.3*_.j,.403,.16,3.31),i(A,u,-2.25*_.j,2.37,-1.3*_.j,.405,.47,.16);for(let I=0;I<52;I++){let z=I*2.39996,F=(v-.57)*Math.cos(z),G=(T-.56)*Math.sin(z),V=I%2?Math.sign(F)*(v-.35):F,te=I%2?G:Math.sign(G)*(T-.35);i(U,[y,m,7829365,C][I%4],V,.018,te,.5+I%6*.18,.08+I%4*.044,.46,z*.053,z,.075)}for(let I=0;I<7;I++)i(U,4275515,Math.cos(I*4)*v*.52,.012,Math.sin(I*3)*T*.68,v*.8,.035,1.33,0,I);return c(l(A).material),l(L).castShadow=!1,l(U).castShadow=!1,{shell:A,damage:L,ruin:U,was:!!_.hp,fall:0}}),S=[...e.huts,...e.halls].map(_=>{let b=_.levels?_.levels*4:4.65,p=[0,1,2].map(T=>{let E=a(n,_.x,0,_.z);for(let A of[-1,1])for(let L of[0,1]){let U=a(E);U.rotation.y=L?A*Math.PI/2:A===1?0:Math.PI;let C=L?_.d:_.w,I=(L?_.w:_.d)+(_.levels?.14:.155),z=b-.12-(_.levels&&T?4*(T%_.levels):0),F=(T===1?-1:1)*(T===2?.67:.38)*C;for(let G=0;G<6;G++){let V=F+(G%2?.28:-.43),te=z-G*.23;s(U,2104349,[F,te,I],[V,te-.23,I],.066,.055),G===2&&s(U,2563356,[F,te,I],[F+.48,te-.28,I],.042,.048),F=V}for(let G=0;G<4;G++)s(U,3158837,[F+G*.18,b+.057,I-.1-G*.92],[F+(G+1)*.18,b+.057,I-1.02-G*.92],.09,.066)}return l(E).castShadow=!1,E});if(!_.levels)return{h:_,split:p};let v=a(n,_.x,0,_.z);for(let T=0;T<50;T++)i(v,T%2?y:m,5.4*Math.sin(T*3.9),.07,5.35*Math.cos(T*1.32),.73+T%5*.2,.21,.81,.08,T,.13);return l(v).castShadow=!1,{h:_,split:p,rubble:v,was:!0,fall:0}}),M=e.loot.map(_=>{let b=_.k===7,p=_.k===10?6732543:b?d:3202259,v=a(n,_.x,_.y,_.z),T=a(v),E=a(v,0,.86,0);o(T,m,0,.26,0,1.93,.45,.82),i(T,p,0,.39,0,1.94,.11,.83),i(T,y,0,.51,0,1.95,.08,.87);for(let A of[-1,1])i(T,m,A*.71,.29,0,.137,.53,.91),i(T,h,A*.71,.33,.46,.077,.082,.048),i(T,p,0,.56,A*.33,1.14,.03,.05);if(_.k===10){for(let A=-2;A<=2;A++)r(E,A===-2?p:y,.17*A,.08,0,Math.abs(A)===2?.18:.113,.19,Math.abs(A)===2?.18:.113,0,0,Math.PI/2);for(let A of[-1,1])r(E,p,A*.445,.08,0,.143,.032,.143,0,0,Math.PI/2);r(E,d,0,.21,0,.08,.12,.08)}else if(o(E,b?5002588:m,-.14,0,0,.79,.197,.19),i(E,p,-.17,.042,0,.72,.064,.205),r(E,y,.59,.021,0,b?.08:.037,.89,b?.08:.037,0,0,Math.PI/2),r(E,m,1.024,.02,0,b?.108:.05,.19,b?.108:.05,0,0,Math.PI/2),b){for(let A of[-1,1])s(E,y,[0,-.1,.08*A],[-.95,-.21,.09*A],.076);i(E,d,-.38,-.127,0,.3,.21,.27)}else i(E,y,-.72,0,0,.46,.132,.115,0,0,.14),i(E,m,-.05,-.16,0,.123,.22,.124),r(E,y,-.23,.15,0,.065,.49,.065,0,0,Math.PI/2);return l(T).castShadow=!1,l(E).castShadow=!1,{crate:v,item:E}}),w=e.players.map(()=>{let _=a(n),b=a(_,0,1.38,-.54);for(let p=0;p<3;p++){let v=2*Math.PI*p/3;s(_,y,[0,1.32,-.54],[.69*Math.sin(v),.04,-.54-.69*Math.cos(v)],.095)}_.remove(b),l(_).castShadow=!1,_.add(b),o(b,y,0,0,0,.32,.38,.97),o(b,d,.216,0,.06,.21,.27,.49),r(b,m,0,.07,-1,.105,1.54,.105,Math.PI/2);for(let p=0;p<6;p++)r(b,p===5?d:y,0,.07,-.61-p*.194,.119,.076,.119,Math.PI/2);return l(b).castShadow=!1,{base:_,gun:b}});return(_,b,p,v,T,E)=>{for(let A of S){let{h:L}=A,U=L.hp>0;A.split.forEach((C,I)=>C.visible=U&&L.hp/L.maxHP<[1,.72,.42][I]),A.rubble&&(A.was!==U&&(A.was=U,A.fall=U?0:.85,T.shadowMap.needsUpdate=!0),A.fall=Math.max(0,A.fall-v),L.shell.visible=U||A.fall>0,A.rubble.visible=!U,L.shell.scale.y=U?1:Math.max(.001,1-(1-A.fall/.85)**2),L.shell.rotation.z=U?0:.05*Math.sin(A.fall*6),A.fall>0&&(T.shadowMap.needsUpdate=!0,E(L.x,1,L.z,7,10,0)))}g.forEach((A,L)=>{let U=_.huts[L],C=U.hp>0;if(C!==A.was&&(A.fall=C?0:.66,A.was=C,T.shadowMap.needsUpdate=!0,A.shell.children[0].castShadow=C),A.fall=Math.max(0,A.fall-v),A.shell.visible=C||A.fall>0,A.damage.visible=C&&U.hp<=100,A.ruin.visible=!C,C&&(A.shell.rotation.z=0),A.shell.scale.y=C?1:Math.max(.002,1-Math.pow(1-A.fall/.66,2)),A.fall>0){A.shell.rotation.z=.055*Math.sin(A.fall*6);for(let I=-1;I<=1;I+=2)E(U.x+I*U.w,1,U.z+Math.sin(A.fall*14)*U.d,5,7,0)}}),M.forEach(({crate:A,item:L},U)=>{A.visible=_.loot[U].at<=_.time&&(_.loot[U].k!==10||!!_.halls[_.loot[U].hall].hp),L.position.y=.91+.055*Math.sin(2.32*_.time+U),L.rotation.y=.25*Math.cos(_.time+U)}),w.forEach(({base:A,gun:L},U)=>{let C=_.players[U];A.visible=!!C.mounted&&(p||U!==b)&&!C.dead,A.visible&&(A.position.set(C.x,C.y,C.z),A.rotation.y=-C.yaw,L.rotation.x=C.pitch,L.position.z=-.54+C.shot*.64)})}}function mc(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new Bt;l.morphTargetsRelative=a;let c=0;for(let h=0;h<n.length;++h){let f=n[h],u=0,d=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let x in f.attributes){if(!i.has(x))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+x+'" attribute exists among all geometries, or in none of them.'),null;r[x]===void 0&&(r[x]=[]),r[x].push(f.attributes[x]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let x in f.morphAttributes){if(!s.has(x))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[x].length!==n[0].morphAttributes[x].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+x+'" morph attribute.'),null;o[x]===void 0&&(o[x]=[]),o[x].push(f.morphAttributes[x]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let x;if(t)x=f.index.count;else if(f.attributes.position!==void 0)x=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,x,h),c+=x}}if(t){let h=0,f=[];for(let u=0;u<n.length;++u){let d=n[u].index;for(let x=0;x<d.count;++x)f.push(d.getX(x)+h);h+=n[u].attributes.position.count}l.setIndex(f)}for(let h in r){let f=Op(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in o){let f=o[h][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<f;++u){let d=[];for(let y=0;y<o[h].length;++y)d.push(o[h][y][u]);let x=Op(d);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(x)}}}return l}function Op(n){let e,t,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new nn(o,t,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let f=l/t;for(let u=0,d=h.count;u<d;u++)for(let x=0;x<t;x++){let y=h.getComponent(u,x);a.setComponent(u+f,x,y)}}else o.set(h.array,l);l+=h.count*t}return s!==void 0&&(a.gpuType=s),a}function cu(n,e=1e-4){e=Math.max(e,Number.EPSILON);let t={},i=n.getIndex(),s=n.getAttribute("position"),r=i?i.count:s.count,o=0,a=Object.keys(n.attributes),l=[],c=new Map,h=[],f=["getX","getY","getZ","getW"],u=e*.5,d=Math.log10(1/e),x=Math.pow(10,d),y=u*x;for(let g=0;g<r;g++){let S=i?i.getX(g):g,M="";for(let w=0,_=a.length;w<_;w++){let b=a[w],p=n.getAttribute(b),v=p.itemSize;for(let T=0;T<v;T++)M+=`${Math.trunc(p[f[T]](S)*x+y)},`}M in t?h.push(t[M]):(l.push(S),t[M]=o,h.push(o),o++)}let m=n.clone();for(let g in n.attributes)m.setAttribute(g,kp(n.attributes[g],l,c));for(let g in n.morphAttributes)m.morphAttributes[g]=n.morphAttributes[g].map(S=>kp(S,l,c));return m.setIndex(h),m}function kp(n,e,t=new Map){let i=n.isInterleavedBufferAttribute,s=i?n.data:n,r=i?s.stride:n.itemSize,o=i?t.get(s):void 0;if(o===void 0){let l=new s.array.constructor(e.length*r);for(let c=0;c<e.length;c++)for(let h=0;h<r;h++)l[c*r+h]=s.array[e[c]*r+h];o=i?new s.constructor(l,r,s.meshPerAttribute):new n.constructor(l,n.itemSize,n.normalized,n.meshPerAttribute),o.setUsage(s.usage),i&&t.set(s,o)}let a=i?new n.constructor(o,n.itemSize,n.offset,n.normalized):o;return a.name=n.name,i||(a.gpuType=n.gpuType),a}function Bp(n,e){let t=document.createElement("canvas");t.width=1024,t.height=512;let i=t.getContext("2d"),s=[],r=[],o=(c,h,f,u,d,x="#e3e9df")=>{i.fillStyle=x,i.font="900 "+u+"px Arial, sans-serif",i.fillText(c,h,f,d)},a=(c,...h)=>{i.fillStyle=c,i.fillRect(...h)};for(let c=0;c<2;c++){let h=c*160;a("#232f38",0,h,1024,160),a("#ec8534",810,h+6,207,148),o(["KESTREL","DRIFT","GHOST"][e],45,h+127,133,713),o("0"+(c+1),840,h+128,138,152,"#1a2930"),a("#839098",9,h+9,8,142),a("#d9e4e6",40,h+12,727,4)}a("#e3e4d8",0,327,426,178),o("N L X U   7 5 8 6 3 1",16,377,40,391,"#14232c");for(let c=19;c<410;c+=7)a("#282e32",c,393,2+Math.sin(c*.6)*1.9,66);o("MAX GROSS   32 500 KG",19,493,27,379,"#14232c"),o("NORTHLINE",452,433,103,556),o("A R C T I C    F R E I G H T",468,488,38,517);for(let c=0;c<1e4;c++)a(c%3?"#0f1f2740":"#cbc09c55",c*337.178%1024,c*1.173%512,1+c%6,1);function l(c,h,f,u,d,x,y,m,g,S){let M=new Vn(d,x),w=M.attributes.uv;for(let _=0;_<w.count;_++)w.setXY(_,(y+w.getX(_)*g)/1024,1-(m+S*(1-w.getY(_)))/512);M.rotateY(u),M.translate(c,h,f),s.push(M)}return{beacon(c,h,f){r.push(c,h,f)},gate(c,h,f,u){l(c,h,f,u>0?0:Math.PI,8.13,1.26,3,u>0?4:164,1018,152)},cargo(c,h,f,u,d,x){for(let y of[-1,1]){let m=(g,S,M,w,..._)=>{let b=x+(y<0?Math.PI:0),p=Math.sin(b),v=Math.cos(b);l(c+v*g+p*(u+.13),S,h-p*g+v*(u+.13),b,M,w,..._)};m(-f*.61,d-.65,Math.min(1.04,f*.42),.43,4,332,416,169),f>2.6&&m(f*.21,1.34,Math.min(f,3.6),.99,449,334,572,167)}},finish(){let c=new bs(t);c.colorSpace=tn,c.anisotropy=4;let h=new Dt(mc(s),new Qn({map:c,alphaTest:.43}));h.receiveShadow=!0,n.add(h);let f=new Bt;f.setAttribute("position",new mt(r,3));let u=new Di(f,new dn({transparent:!0,blending:ns,depthWrite:!1,vertexShader:`varying float gain;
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
     }`}));n.add(u)}}}function Gp(n){for(let[e,t]of[-77,-47,-9,0,9,47,77].entries())for(let i=-475;i<476;i++){let s=i*.42,r=e===3?1.1:2.35,o=l=>t+r*Math.sin(l*.077+e*4)+.67*Math.sin(l*.17),a=.68+.26*Math.cos(s*.34+e)+.15*Math.sin(i*45);n.save(),n.translate(o(s),s),n.rotate(-Math.atan(o(s+.5)-o(s-.5)));for(let l of[-1,1])n.save(),n.translate(.96*l,0),n.fillStyle="rgba(72,108,144,"+.15*a+")",n.fillRect(-.36,-.22,.72,.46),n.fillStyle="rgba(54,79,115,"+.34*a+")",n.rotate(l*.35),n.fillRect(-.23,-.095,.46,.19),n.restore();n.restore()}}var A_=`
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
}`,E_=`varying vec2 st;
void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,cn=Math.random,ui=q;function Vp(n,e){let t=new Vn,i=new Xs(Uint8Array.from({length:4096},()=>cn()*256),64,64,qr);i.wrapS=i.wrapT=ys,i.magFilter=i.minFilter=Tn,i.needsUpdate=!0;let s=_=>(n.add(_),_.visible=!1,_),r=[],o=[],a=[],l=[],c=new No(16744489,0,24,1.65);n.add(c);let h=0,f=new Qt,u=new ui(0,0,1),d=new nt,x=s(new es(new ai,new qt,380)),y=s(new es(t,new dn({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-1,vertexShader:"varying vec2 st;void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 st;
   void main(){
    vec2 p=st*2.-1.;float v=atan(p.y,p.x);
    float d=length(p)+.055*sin(v*17.)+.087*cos(7.*v);
    float edge=smoothstep(.37,.53,d);
    gl_FragColor=vec4(mix(vec3(.014,.019,.028),vec3(.56,.63,.7),edge),1.-smoothstep(.4,.93,d));
    #include <colorspace_fragment>
   }`}),80));x.frustumCulled=y.frustumCulled=!1;function m(_,b,p,v,T){let E=r.find(L=>!L.visible);if(!E&&r.length<76&&(E=s(new Dt(t,new dn({uniforms:{phase:{value:0},field:{value:i},seed:{value:0},heat:{value:0}},vertexShader:E_,fragmentShader:A_,transparent:!0,depthWrite:!1}))),r.push(E)),!E)return;let A=E.material.uniforms;A.heat.value=T,A.seed.value=cn()*47,E.position.copy(_),Object.assign(E,{visible:!0,velocity:b,size:p,life:v,age:0,spin:cn()*6})}function g(_,b,p,v,T,E,A){for(let L=0;L<p;L++){let U=new ui(cn()-.5,cn()-.4,cn()-.5).normalize();U.dot(b)<0&&U.reflect(b),U.addScaledVector(b,.18).multiplyScalar(T*(.34+cn()*.69)),a.length===x.instanceMatrix.count&&a.shift(),a.push({p:_.clone(),v:U,life:(.22+cn()*.42)*(T>12?1.75:1),color:v[L%v.length],size:E*(.45+cn()),hot:A})}}function S(_,b){if(_.k==="collapse")for(let U of l){let C=U.matrix.elements;Math.abs(C[12]-_.x)<7.5&&Math.abs(C[14]-_.z)<6.5&&C[13]<(_.house?13:5)&&(U.life=0)}if(_.k==="fire"||_.k==="arrival")for(let[U,C,I,z,F]of _.impacts||[]){if(_.i!==b&&["suit","vehicle"].includes(z))continue;let G=new ui;F&&G.setComponent(Math.abs(F)-1,Math.sign(F));let V=z==="snow"||z==="ice",te=z==="pine"||z==="lodge",le=["freight","door","rail","vehicle","crane","case"].includes(z),Ce=new ui(U,C,I).addScaledVector(G,z==="freight"?.104:z==="snow"?.052:.03),Fe=_.gun===7?2.2:_.gun===1?1.55:_.gun===3?.74:1;F&&!["pine","door"].includes(z)&&(l.length===80&&l.shift(),f.position.copy(Ce),f.quaternion.setFromUnitVectors(u,G),f.rotateZ(cn()*6),f.scale.setScalar(Fe*(V?.29:.21)),f.updateMatrix(),l.push({matrix:f.matrix.clone(),life:V?6:24}));let ie=V?[14874879,8826325,16777215]:te?[8934960,13804398,4731430]:le?[16757049,16740387,16775365]:z==="suit"?[16304539,5596538,13625851]:[11188167,5854552,15002354];g(Ce,G,_.gun===3?5:le?17:11,ie,le?10:5,le?.022*Fe:.044*Fe,le),m(Ce,G.clone().multiplyScalar(.56).add(new ui(.23,.61,0)),Fe*(V?1.3:.8),V?.61:.37,V?-1:0)}if(!["blast","burst","pulse"].includes(_.k))return;let p=_.k==="blast",v=_.k==="pulse"&&_.type!==4,T=p?1.48:v?.53:.91,E=new ui(_.x,_.y+.52,_.z);for(let U=0;U<(v?5:11);U++){let C=U*2.4,I=cn()*1.55*T,z=new ui(Math.cos(C)*I,cn()*1.7*T,Math.sin(C)*I);m(E.clone().addScaledVector(z,.52),z.add(new ui(.45,1.47,0)),T*(3+cn()*4),v?.89:1.25+cn()*1.1,v?-1:1)}let A=new ui;g(E,A,95,v?[13236991,5229300]:[16774565,16752676,16731919],20*T,.043,!0),g(E,A,34,[3490646,1778740,10001824],14*T,.13,!1);let L=o.find(U=>!U.visible);!L&&o.length<6&&(L=s(new Dt(new qs(.94,1,64),new qt({transparent:!0,side:sn,depthWrite:!1,blending:ns}))),o.push(L)),L&&(L.position.copy(E),L.rotation.x=-Math.PI/2,L.material.color.set(v?8977151:16763783),L.age=0,L.visible=!0,L.radius=T*8),c.position.copy(E),c.color.set(v?9038591:16746795),c.intensity=T*120,h=Math.max(h,.047*T*Math.max(0,1-e.position.distanceTo(E)/28))}let M=-1;function w(_,b){if(b.time-M>.14){M=b.time;for(let v of b.fires)if(b.time>=v.start){let T=Ps(v.line);for(let E=0;E<=T;E+=3.4){let A=Ko(v.line,E),L=A.x+(cn()-.5)*3,U=A.z+(cn()-.5)*3,C=tt(L,U,b.map);for(let z of b.ceilings)Math.abs(L-z.x)<z.w&&Math.abs(U-z.z)<z.d&&(C=Math.max(C,z.h));let I=new ui(L,C+.6,U);m(I,new ui(.5,4+cn()*2,.18),5+cn()*2,.79,1),g(I,new ui(0,1,0),2,[16759361,16730640],6,.034,!0)}}}c.intensity*=Math.exp(-_*9),e.rotateX((cn()-.5)*h),e.rotateZ((cn()-.5)*h),h*=Math.exp(-_*7);for(let v of r)if(v.visible){let T=(v.age+=_)/v.life;if(T>=1){v.visible=!1;continue}v.material.uniforms.phase.value=T,v.position.addScaledVector(v.velocity,_),v.scale.setScalar(v.size*(.2+.53*(1-Math.exp(-T*10))+.44*T)),v.quaternion.copy(e.quaternion),v.rotateZ(v.spin+T*.55)}for(let v of o)if(v.visible){let T=(v.age+=_)/.49;v.scale.setScalar(v.radius*Math.sqrt(T)),v.visible=T<1,v.material.opacity=.69*(1-T)}let p=0;for(let v=a.length-1;v>=0;v--){let T=a[v];if((T.life-=_)<=0){a.splice(v,1);continue}T.v.y-=_*13,T.p.addScaledVector(T.v,_),T.v.multiplyScalar(Math.exp(-_*1.8));let E=T.size*Math.min(1,T.life*7);f.position.copy(T.p),f.quaternion.setFromUnitVectors(u,T.v.clone().normalize()),f.scale.set(E,E,T.hot?E*(1+T.v.length()*.72):E*1.55),f.updateMatrix(),x.setMatrixAt(p,f.matrix),x.setColorAt(p++,d.set(T.color))}x.visible=!!p,x.count=p,p&&(x.instanceMatrix.needsUpdate=x.instanceColor.needsUpdate=!0),p=0;for(let v=l.length-1;v>=0;v--)(l[v].life-=_)<=0?l.splice(v,1):y.setMatrixAt(p++,l[v].matrix);y.count=p,y.visible=!!p,y.instanceMatrix.needsUpdate=!0}return{event:S,draw:w,dispose(){i.dispose(),x.dispose(),y.dispose()}}}function Hp(n){let e=Array.from({length:6},Ap),t=new Qt,i=new nt,s=new nt(15017499),r=new nt(16768323),o=new es(new Vn(.246,.49).rotateX(-Math.PI/2),new dn({depthWrite:!1,transparent:!0,vertexShader:`varying vec2 coords;varying vec3 tint;
   void main(){coords=uv;tint=instanceColor;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 coords;varying vec3 tint;
   void main(){
    vec2 p=coords*2.-1.;
    float sole=length(vec2(p.x,(p.y-.35)*1.56));
    float heel=length(vec2(p.x*1.29,(p.y+.63)*2.85));
    float edge=min(sole,heel);
    float tread=step(.23,fract((p.y-.23*abs(p.x))*4.));
    gl_FragColor=vec4(tint*(.52+.48*tread),(1.-smoothstep(.82,1.,edge))*tint.r);
    #include <colorspace_fragment>
   }`}),384);return o.frustumCulled=!1,o.visible=!1,n.add(o),{dispose(){o.dispose()},draw(a,l,c){let h=0;for(let f of a.players)if(f.i%2!==l.i%2)for(let u of e[f.i](a.time,l,f)){let d=(S,M)=>u.roof?u.y:tt(S,M,a.map),x=d(u.x,u.z),y=(d(u.x+.2,u.z)-d(u.x-.2,u.z))/.4,m=(d(u.x,u.z+.2)-d(u.x,u.z-.2))/.4;t.position.set(u.x,x+.068,u.z),t.quaternion.setFromUnitVectors(new q(0,1,0),new q(-y,1,-m).normalize()),t.rotateY(-u.yaw),t.updateMatrix();let g=Math.max(0,1-(a.time-u.at)/10);o.setMatrixAt(h,t.matrix),o.setColorAt(h++,i.copy(s).lerp(r,g*g).multiplyScalar(Math.min(1,g*3)))}o.visible=h>0,o.count=h,h&&(o.instanceMatrix.needsUpdate=o.instanceColor.needsUpdate=!0)}}}var ir=new Map,gc=new Map;function Ye(n,e=0,t=0,i=0){let s=new ji;return n.add(s),s.position.set(e,t,i),s}function un(n,e,t,i,s,r,o,a,l,c=0,h=0,f=0){gc.has(e)||gc.set(e,e==="edge"?new Qo(1,1,1,1,.095):e==="box"?new ai:e==="orb"?new Fr(1,16,12):e==="puff"?new Ss(1,0):e==="ring"?new Or(.54,.105,9,32):e==="cyl"?new Ys(1,1,1,16):new Co(1,1,e==="peak"?5:12)),ir.has(t)||ir.set(t,t===Qe?new qt({color:t}):new Qn({color:t}));let u=new Dt(gc.get(e),ir.get(t));return n.add(u),u.position.set(i,s,r),u.scale.set(o,a,l),u.rotation.set(c,h,f),u}var ae=(n,...e)=>un(n,"edge",...e),W=(n,...e)=>un(n,"box",...e),bt=(n,...e)=>un(n,"orb",...e),Xe=(n,...e)=>un(n,"cyl",...e),ea=(n,...e)=>un(n,"cone",...e),yc=(n,...e)=>un(n,"ring",...e);function Nt(n){let e=[],t=n.matrixWorld.clone();n.updateWorldMatrix(!0,!0),t.copy(n.matrixWorld).invert(),n.traverse(s=>{if(!s.isMesh)return;let r=s.geometry.index?s.geometry.toNonIndexed():s.geometry.clone();r.applyMatrix4(t.clone().multiply(s.matrixWorld)),r.deleteAttribute("uv");let o=new Float32Array(r.attributes.position.count*3),a=s.material.color.clone();s.material.isMeshBasicMaterial&&a.multiplyScalar(2.9);for(let l=0;l<o.length;l+=3)a.toArray(o,l);r.setAttribute("color",new nn(o,3)),e.push(r)}),n.clear();let i=new Dt(mc(e),new Qn({vertexColors:!0}));return i.castShadow=i.receiveShadow=!0,n.add(i),i}var Qe=16760412,hn=14806522,be=5662069,Rt=1251872,ue=2371645,It=922910,sr=2246234,ut=15688994,Zt=12701146,Zn=11962450,Me=Math.PI;function pt(n,e,t,i,s,r=s){let o=new q(...t),a=new q(...i).sub(o),l=W(n,e,...o.addScaledVector(a,.5).toArray(),s,a.length(),r);return l.quaternion.setFromUnitVectors(new q(0,1,0),a.normalize()),l}function C_(n,e,t){let i=Ye(n,e.x,0,e.z),s=[12013348,1535369,9662795][t],r=[8491675,5795460,8221032][t];for(let o of e.parts){let a=o.x-e.x,l=o.z-e.z,c=2*o.w,h=2*o.d,f={tread:be,roof:hn,deck:4542037,divider:ue,sill:r,post:ue,lintel:s}[o.k]||r;W(i,f,a,(o.h+o.base)/2,l,c,o.h-o.base,h),o.k==="tread"&&(W(i,ue,a,o.h+.008,l,c,.016,.294),W(i,Qe,a,o.h+.022,l+Math.sign(a)*.112,c-.22,.031,.038)),o.k==="sill"&&W(i,ue,a,o.h-.04,l,c,.095,h+.14)}W(i,be,0,.012,0,11.4,.024,11.4);for(let o=0;o<e.levels;o++){let a=o*4;for(let l of[-1,1]){let c=Ye(i,0,a,l*5.8);c.rotation.y=l===1?0:Me,W(c,ue,0,3.82,.26,12.28,.31,.36),W(c,hn,0,3.99,.27,12.37,.082,.4);for(let f of[-1,1]){W(c,ue,f*5.67,1.83,.16,.67,3.66,.49),W(c,Zt,f*5.67,2.06,.41,.16,1.68,.024);for(let u=0;u<3;u++)W(c,ue,f*4,.23+u*.25,.21,3.2,.031,.031)}if(!o)for(let f of[-1,1]){W(c,Qe,0,3.23,f*.34,3.78,.105,.12);for(let u of[-1,1])W(c,s,2.14*u,1.5,f*.31,.2,3,.17)}let h=Ye(i,l*5.8,a,0);h.rotation.y=l*Me/2,W(h,s,0,3.12,.22,11.5,.98,.05);for(let f=-5;f<=5;f++)W(h,be,f,1.98,.27,.073,3.96,.1);for(let f of[-1,1]){W(i,ue,0,a+3.68,f*3.75,3.5,.15,.44),W(i,Qe,0,a+3.58,f*3.75,3.2,.045,.3),W(i,ue,0,a+.036,f*4.44,3.98,.03,1.27);for(let u=-2;u<=2;u++)W(i,be,u*.71,a+.053,f*4.44,.065,.014,1.26)}for(let f=0;f<=o;f++)for(let u of[-.25,.25])W(c,Qe,(f-o/2)*.3,3.15,u,.15,.47,.045);for(let f=0;f<=o;f++)W(h,Qe,(f-o/2)*.34,2,-.24,.16,1.16,.055)}if(o<e.levels-1){let l=o?-1:1;for(let c=0;c<3;c++)for(let h of[-1,1])pt(i,Qe,[l*4.05+h*.55,a+.07,l*(4.7-.44*c)],[l*4.05,a+.07,l*(4.41-.44*c)],.09);W(i,s,l*2.6,a+4.89,0,.25,.21,6.04),pt(i,Zn,[l*5.41,a+1,l*3],[l*5.41,a+5,-l*3],.096);for(let c of[-1,1])W(i,Qe,l*2.6,a+2.5,c*3.01,.13,4.8,.031)}}return Nt(i),i}function R_(n,e){for(let _ of n.halls)_.shell=C_(e,_,n.map);let t=91,i=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,s=Ye(e),r=Ye(e),o=Bp(e,n.map),a=new Io,l=a.load("snow.webp");l.wrapS=l.wrapT=ys,l.colorSpace=tn,l.anisotropy=4;let c=Dp(a,l),h=c.coat,f=zp(e,a,n.map,()=>{xc.shadowMap.needsUpdate=!0});Up(e,n.map,h);let u=a.load("range.webp");u.wrapS=_s,u.repeat.set(2,1),u.colorSpace=tn;let d=new Dt(new Fr(505,96,64),new qt({side:An,map:u,color:[16775672,8492992,13952760][n.map],fog:!1})),x=d.geometry.attributes.uv;for(let _=0;_<x.count;_++){let b=x.getY(_)-.5;x.setY(_,.45+.55*Math.tanh(b*5.6))}d.rotation.y=.86,d.visible=!!u.image,e.add(d),d.userData.surfaces=c;let y=document.createElement("canvas");y.width=1024,y.height=2048;let m=y.getContext("2d");m.fillStyle="#fff",m.fillRect(0,0,1024,2048),m.translate(512,1024),m.scale(4,2048/448);for(let _=-88;_<88;_+=2)for(let b=-160;b<160;b+=2)kn(_,b,n.map)<-.8&&(m.fillStyle="#98bfd3",m.fillRect(_,b,2.03,2.03));Gp(m);for(let _ of n.walls)if(!(_.hall!=null||_.base||_.hut!=null))for(let b=0;b<7;b++){let p=b*.35;m.fillStyle="rgba(22,47,76,.115)",m.fillRect(_.x-_.w-p,_.z-_.d-p,2*(_.w+p),2*(_.d+p))}for(let _ of n.caves){let b=m.createLinearGradient(_.x-6,_.z,_.x+6,_.z);b.addColorStop(0,"#235c82"),b.addColorStop(.5,"#6bb4c9"),b.addColorStop(1,"#22618a"),m.fillStyle=b,m.fillRect(_.x-10,_.z-_.d,20,_.d*2);for(let p=-1;p<=1;p+=2)m.fillStyle="#94dbea",m.fillRect(_.x-4,_.z+p*(_.d+1),8,.46)}let g=new Vn(256,448,128,224),S=g.attributes.position;for(let _=0;_<S.count;_++)S.setZ(_,kn(S.getX(_),-S.getY(_),n.map));g.computeVertexNormals();let M=new Dt(g,new Qn({map:new bs(y),color:14740983}));M.receiveShadow=!0,M.rotation.x=-Me/2,e.add(M),M.material.map.colorSpace=tn,M.material.map.anisotropy=4,h(M.material,"ground");for(let _ of[1,-1]){let b=Ye(s,48*_,0,47*_);_<0&&(b.rotation.y=Me),W(b,be,0,2.49,-5,10,5,10),W(b,be,0,2.32,9,10,.36,Math.hypot(18,5),Math.atan(5/18));for(let p=0;p<18;p++){W(b,ue,0,5.02-p*5/18,p,9.9,.058,.14,.27);for(let v of[-1,1])W(b,p%3?Zt:ut,v*4.3,5.05-p*5/18,p,.38,.03,.87,.27)}}for(let _=0;_<4;_++){let b=Ye(s);b.rotation.y=_*Me/2;let p=_%2?200:88,v=_%2?88:200;for(let T=-p;T<p;T+=8){let E=_%2?kn(v,-T,n.map):0;W(b,be,T,E+1,v+.5,.23,3.3,.23),W(b,ut,T,E+2.3,v+.5,.29,.4,.29);for(let A of[.5,1.7])pt(b,be,[T,E+A,v+.5],[T+8,A+(_%2?kn(v,-T-8,n.map):0),v+.5],.09);for(let A=0;A<(n.map===2?5:3);A++){let L=T+i()*8,U=v+2+i()*9,C=Math.cos(b.rotation.y),I=Math.sin(b.rotation.y),z=C*L+I*U,F=C*U-I*L;f.pine(z,kn(z,F,n.map),F,6+i()*(n.map===2?15:11),!0)}}}if(n.hold)for(let _=0;_<64;_++){let b=Ye(s);b.rotation.y=2*Me*_/64,W(b,Qe,0,.082,Bn.r,1.07,.14,.29),_%8===0&&(Xe(b,ue,0,.76,Bn.r,.105,1.54,.105),Xe(b,Qe,0,1.32,Bn.r,.133,.67,.133))}function w(_,b,p,v){let T=Ye(_,b,2.24,p);T.rotation.y=v,W(T,ue,0,0,0,1.13,1.39,.074);for(let E of[-1,1]){W(T,Qe,E*.536,0,.052,.055,1.39,.04);for(let A of[-.2,.25])pt(T,7471079,[E*.353,A-.14,.064],[0,A+.15,.064],.135,.065)}}for(let _ of n.roofs){if(_.building){if(_.hatch){let p=Ye(n.halls[_.hall].shell,_.hatch.x-_.x,_.h-4.06,_.hatch.z-_.z);for(let v of[-1,1])W(p,ut,v*.59,2,0,.086,4,.1),W(p,Qe,v*.71,4.02,0,.08,.04,1.46),W(p,Zn,0,4.02,v*.7,1.45,.04,.08);for(let v=0;v<10;v++)W(p,Zt,0,.25+v*.365,0,1.22,.066,.1);W(p,ue,0,3.75,0,1.5,.06,1.5),W(p,ue,0,4,0,1.42,.04,1.41),Nt(p)}continue}let b=Ye(s,_.x,0,_.z);if(_.j<0&&(b.rotation.y=Me),_.crane){for(let p of[-1,1]){for(let v of[-1,1]){W(b,ut,.64*v,7.46,p*3.83,.15,14.92,.16);for(let T of[1.1,5.4,9.6,13.77])W(b,ue,.64*v,T,p*2.83,.13,.14,2);W(b,Qe,.63*v,2.4,p*3.94,.12,1,.09)}w(b,0,p*3.98,p<0?Me:0);for(let v=.25;v<14.45;v+=.4)W(b,Zt,0,v,p*3.85,1.24,.09,.15);W(b,ut,0,13.82,3.68*p,7.36,.24,.1),W(b,ut,3.68*p,13.82,0,.1,.24,7.36);for(let v=-3;v<=3;v+=1.5)W(b,Qe,v,13.82,3.75*p,.7,.13,.08),W(b,Qe,3.75*p,13.82,v,.08,.13,.7)}continue}if(_.tower){for(let p of[-1,1]){for(let v of[-1,1]){W(b,ut,7.48*p,7.64,.6*v,.16,15.28,.14),W(b,be,6*p,7,4*v,.84,14,.84);for(let T=1;T<14;T+=4)W(b,ut,6*p,T,4*v,.9,.39,.9)}w(b,7.68*p,0,p*Me/2);for(let v=.23;v<14.9;v+=.39)W(b,Zt,p*7.52,v,0,.17,.087,1.24);for(let v of[6.4,13.7]){W(b,ue,0,v,4*p,12.75,.43,.74),W(b,be,6*p,v,0,.66,.46,8.4);for(let T of[-1,1])pt(b,be,[-6*T,v-6,4*p],[6*T,v,4*p],.22),pt(b,be,[6*p,v-6,-4*T],[6*p,v,4*T],.22)}W(b,ut,0,14.1,5.31*p,14.6,.29,.1);for(let v=-5;v<=5;v+=2)W(b,Qe,v,14.1,5.38*p,.85,.13,.12)}Xe(b,ue,3.7,18,2,.075,5.8,.075),bt(b,Qe,3.7,20.95,2,.18,.21,.18),W(b,ut,2.83,20.3,2,1.76,.85,.08),W(b,Zt,2.83,20.3,2,.3,.85,.1);continue}for(let p of[-1,1]){W(b,ut,-7.49,2.68,p*.63,.14,5.34,.14);for(let v of[1,3.6])W(b,ue,-7.23,v,p*.63,.51,.15,.15);W(b,be,p*6.9,2.17,5.31,.25,4.4,.24),W(b,Qe,p*5.45,4.12,5.38,1.95,.18,.18),W(b,ut,p*4,5.16,-5.12,5.45,.18,.05)}w(b,-7.66,0,-Me/2);for(let p=.24;p<4.75;p+=.39)W(b,Zt,-7.52,p,0,.15,.082,1.28);for(let p of[[1,5],[6.65,1]]){let v=Ye(b,p[0],0,p[1]);p[0]>3&&(v.rotation.y=Me/2);for(let T of[-1,1]){W(v,ue,2.11*T,1.55,0,.25,3.1,.84);for(let E=0;E<6;E++)W(v,ut,2.11*T,.26+E*.47,0,.26,.2,.85,0,0,-.34)}W(v,ue,0,3.21,0,4.62,.41,1);for(let T of[-1,1])W(v,Qe,0,3.24,.51*T,2.9,.107,.07)}}for(let _ of n.solid){if(_.hall!=null||_.hut!=null||["door","cliff","spire","vault"].includes(_.k))continue;let{k:b,x:p,z:v,w:T,d:E,h:A,base:L}=_;if(b==="pine"){f.pine(p,kn(p,v,n.map),v,8.5+i()*3);continue}let U=Ye(s,p,L,v);A-=L,T<E&&(U.rotation.y=Me/2,[T,E]=[E,T]);let C=["lab","lodge","radar","shed"].includes(b),I=C?[9872817,4544880,6636601][n.map]:b==="freight"?[10963763,2775408,5333093,8806977][Math.floor(i()*4)]:b==="crane"?14710816:b==="case"?5067852:8622235;if(b==="rock"){let z=new Qo(2,2,2,3,.57),F=z.attributes.position;for(let V=0;V<F.count;V++){let te=F.getX(V),le=F.getY(V),Ce=F.getZ(V),Fe=.99+.047*Math.sin(6*te+5*Ce+v)*Math.cos(6*le+p)-.08*le;F.setXYZ(V,te*Fe,Math.min(1,le+.087*Math.sin(4*te+3*le+v)*Math.cos(4*Ce+p)),Ce*Fe)}z.deleteAttribute("uv"),z.deleteAttribute("normal");let G=un(r,"puff",be,p,L+A*.32,v,_.w,A*.68,_.d);G.geometry=cu(z),G.geometry.computeVertexNormals();for(let V=0;V<3;V++)un(r,"orb",be,p+Math.cos(2.1*V+p)*_.w*.79,L+A*.1,v+Math.sin(2.1*V+p)*_.d*.79,_.w*.32,A*(.22+.06*V),_.d*.29);continue}if(b==="freight"&&o.cargo(p,v,T,E,A,U.rotation.y),W(U,I,0,A/2,0,T*2,A,E*2),W(U,hn,0,A+.035,0,T*2+.07,.09,E*2+.07),!((b==="rail"||b==="barrier"||b==="roof")&&(W(U,b==="barrier"?ut:ue,0,A-.19,0,T*2+.05,.15,E*2+.06),b==="rail"))){if(b==="crane"&&(W(U,I,0,A-1,-9,2,1.2,26),W(U,ue,0,A-.8,-18,1,1.6,2),W(U,Rt,0,A-3.5,-18,.07,5,.07),W(U,ut,0,A-6,-18,1,.6,1),W(U,be,0,A+1,0,3,2,4),pt(U,be,[0,A+2,0],[0,A,-20],.11)),b==="lab"||b==="shed"){let z=Ye(U,-T*.54,A,-E*.47);for(let F of[-1,1]){pt(z,be,[F*.97,0,0],[F*.32,8,0],.106);for(let G=0;G<4;G++)pt(z,be,[F*(.97-.163*G),2*G,0],[-F*(.81-.163*G),2*G+2,0],.064)}W(z,Rt,0,7.15,0,1.73,.12,.12),W(z,Qe,0,8.24,0,.19,.19,.19),pt(z,be,[0,0,0],[0,10,0],.07),o.beacon(...z.localToWorld(new q(0,8.24,0)).toArray())}if(b==="radar"){Xe(U,ue,0,A+.66,0,3.75,1.32,3.75),un(U,"puff",hn,0,A+3,0,5.7,5.7,5.7).geometry=P_;for(let z=0;z<10;z++)W(U,z%2?Qe:be,Math.cos(z*Me/5)*3.78,A+.85,Math.sin(z*Me/5)*3.78,.25,.25,.25)}if(C)if(W(U,ue,0,A-.25,0,T*2+.36,.4,E*2+.36),b==="lodge"){for(let z of[-1,1])for(let F=0;F<12;F++)W(U,I,z*(T-.04),A+F*.18,0,.13,.19,2*E*(1-F/12));for(let z of[-1,1])W(U,hn,0,A+1.05,z*E*.52,2*T+1,.33,E*1.25,z*Math.atan(2.3/E));W(U,Rt,T*.5,A+.9,1,.9,3.6,.86)}else{W(U,be,T*.42,A+.71,0,3,1.4,2.7),W(U,hn,T*.42,A+1.44,0,3.15,.13,2.88);for(let z=0;z<6;z++)W(U,ue,T*.42,A+.3+z*.15,1.37,2.61,.077,.04);W(U,be,-T+.8,A+3,0,.14,6,.14);for(let z=0;z<4;z++)W(U,z===3?Qe:be,-T+.8,A+4.4+z*.5,0,z===3?.28:1.5,.16,.16)}for(let z of[-1,1]){let F=Ye(U,0,0,E*z);if(z===-1&&(F.rotation.y=Me),C){for(let G=-T+.2;G<T;G+=.57)W(F,I,G,A/2,.024,.058,A,.064);W(F,ue,0,.4,.06,T*2,.8,.14),W(F,b==="lodge"?3288619:ut,0,A-1,.056,T*2,.48,.14);for(let G=-T+.7;G<T-1.6;G+=2.35){W(F,ue,G+1,A-2.1,.105,2.21,1.33,.14);for(let V of[-1,1])W(F,i()<.19?Qe:sr,G+1+.51*V,A-2.1,.186,.925,1.09,.04);W(F,hn,G+1,A-2.78,.19,2.26,.1,.25)}W(F,be,0,1.5,.2,2,3,.23),W(F,Rt,0,1.41,.32,1.69,2.79,.12),W(F,Qe,0,2.97,.39,1.48,.117,.19),o.beacon(...F.localToWorld(new q(0,2.97,.5)).toArray()),W(F,Zn,.5,1.2,.38,.29,.07,.15)}if(b==="freight"||b==="case"){for(let G=-T+.25;G<T;G+=.4)W(F,new nt(I).multiplyScalar(.72).getHex(),G,A/2,.035,.19,A-.24,.087);for(let G of[-1,1])W(F,ue,G*(T-.12),A*.5,.066,.18,A,.16),W(F,b==="case"?Zn:Zt,G*(T-.32),A-.4,.108,.24,.39,.04),W(U,ue,T*z,A*.5,G*E*.53,.08,A,.11);for(let G=0;G<=A;G+=2.7)W(F,ue,0,G,.05,T*2,.14,.14);if(b==="freight"){for(let G of[-1,1]){W(F,be,G*(T-.28),A*.5,.14,.07,A-.06,.08);for(let V of[.43,1.98])W(F,ue,G*(T-.27),V,.18,.24,.14,.12);W(F,Zn,G*(T-.27),.9,.2,.1,.28,.08)}continue}W(F,Zt,-T*.55,A-.7,.11,1,.62,.05);for(let G=0;G<4;G++)W(F,ue,-T*.55,A-.52-.1*G,.14,.8-G%2*.25,.045,.03)}if(b==="lintel"&&T>9&&Math.abs(v)===163){for(let G of[.13,A-.17])W(F,ue,0,G,.12,2*T,.28,.33),W(F,be,0,G,.31,2*T,.066,.09);for(let G of[-1,1]){for(let V=0;V<4;V++){let te=4.25+V*1.9;W(F,ue,G*te,A*.5,.12,.2,A,.27),pt(F,be,[G*te,V%2?.26:A-.26,.14],[G*(te+1.9),V%2?A-.26:.26,.14],.21,.21)}W(F,ue,G*11.7,A*.5,.16,.57,A,.3);for(let V=0;V<5;V++)W(F,V%2?It:ut,G*11.7,.54+V*.43,.325,.57,.28,.04,0,0,-G*.33);W(F,Rt,G*4.33,A-.69,.29,.77,.54,.36),W(F,Qe,G*4.33,A-.71,.49,.57,.28,.05);for(let V=0;V<4;V++)W(F,It,G*4.33-.24+V*.16,A-.71,.53,.028,.34,.03);W(F,ut,G*4.34,.84,.268,.18,.8,.09)}W(F,ue,0,A*.5,.105,8.24,1.47,.24),o.gate(p,L+A*.5,v+z*(E+.25),z);for(let G of[-1,1])o.beacon(p+4.33*G,L+A-.71,v+z*(E+.57));continue}if(b==="wall"||b==="lintel"){for(let G=-T+.25;G<T;G+=2.1)W(F,be,G,A*.5,.03,.16,A,.07);W(F,ut,0,A-.52,.05,2*T,.25,.08)}}}}for(let _ of n.pads)if(_.type==="tank"){let b=Ye(s,_.x,.015,_.z);W(b,be,0,0,0,5.8,.05,7.5);for(let p of[-1,1])for(let v=-3;v<=3;v++)W(b,Qe,p*2.53,.04,v,.56,.05,.48,0,-p*.3)}for(let _ of n.pads)if(_.type==="heli"){let b=Ye(s,_.x,.01,_.z);Xe(b,be,0,0,0,5.2,.04,5.2);for(let p of[-1,1])W(b,Zt,p,.032,0,.48,.02,3.7);W(b,Zt,0,.032,0,2,.02,.43);for(let p=0;p<32;p++){let v=p*Me/16;W(b,p%4?Zt:ut,4.6*Math.sin(v),.032,4.6*Math.cos(v),.89,.03,.26,0,v)}}V_(e,s,n,h),h(Nt(s).material),f.finish(),o.finish(),r.children.length&&h(Nt(r).material,"ridge");for(let _ of[-1,1]){let b=document.createElement("canvas");b.width=512,b.height=160;let p=b.getContext("2d");p.fillStyle="#18242f",p.fillRect(0,0,512,160),p.fillStyle="#e8edef",p.font="bold 92px Arial",p.fillText(["KST","DRF","GHP"][n.map]+"    "+(_>0?"01":"02"),25,103),p.fillStyle="#e17834";for(let T=0;T<10;T++)p.fillRect(24+47*T,124,33,11);let v=new Dt(new Vn(3.34,1.04),new Qn({map:new bs(b)}));e.add(v),v.rotation.y=_===1?0:Me,v.position.set(3*_,1.59,56.64*_)}return d}var P_=new Ss(1,3);function I_(n){let e=Ye(n),t=Ye(e),i=5465695,s=11846338;ae(t,ue,0,.8,0,3.52,1.14,5.45),ae(t,i,0,1.26,0,3.85,.56,5.64),ae(t,s,0,1.36,-2.77,3.68,.26,.94,-.42),ae(t,be,0,.97,-2.91,2.46,.35,.25);for(let a of[-1,1]){ae(t,Rt,1.59*a,.57,0,.94,1.03,5.43);for(let l=-3;l<=3;l++)Xe(t,be,2.056*a,.57,l*.737,.378,.086,.378,0,0,Me/2),Xe(t,ue,2.111*a,.57,l*.737,.184,.06,.184,0,0,Me/2);for(let l=0;l<17;l++)ae(t,It,1.64*a,.082,(l-8)*.33,.99,.14,.26);for(let l=-2;l<=2;l++)ae(t,l===0?s:i,2.07*a,1.22,l*1.05,.19,.74,1),ae(t,ue,2.17*a,1.3,l*1.05,.045,.073,.82);ae(t,Qe,1.52*a,1.36,-3.03,.33,.17,.1),ae(t,ut,1.44*a,1.26,2.85,.39,.135,.081)}for(let a=0;a<10;a++)ae(t,Rt,0,1.56,1.24+a*.14,2.1,.05,.07);Nt(t);let r=Ye(e,0,1.52,0);e.turret=r,Xe(r,ue,0,.12,0,1.49,.28,1.55),ae(r,i,0,.59,.19,2.67,.87,2.82),ae(r,s,0,1.02,.19,2.64,.11,2.79);for(let a of[-1,1])ae(r,be,a*1.32,.57,0,.34,.79,2.6,0,a*.11,a*.23),ae(r,s,a*.77,.68,-1.25,1.16,.65,.43,-.28,-a*.22),ae(r,ut,a*1.51,.58,.52,.088,.48,.33),Xe(r,It,a*.67,1.21,1.15,.023,1.97,.023);Xe(r,ue,.46,1.13,.49,.56,.16,.56),ae(r,sr,-.51,1.23,-.49,.77,.32,.43),Nt(r);let o=Ye(r,0,.61,-1.26);e.gun=o,Xe(o,ue,0,0,-1.72,.165,3.94,.165,Me/2);for(let a of[.2,.81,2.86,3.56])Xe(o,a===2.86?ut:be,0,0,-a,.217,.24,.217,Me/2);return Xe(o,It,0,0,-3.7,.119,.024,.119,Me/2),Nt(o),e}function L_(n){let e=Ye(n),t=Ye(e),i=8778700;W(t,It,0,.56,-.82,3.4,.43,.24),W(t,ue,0,.39,-.738,2.75,.087,.12),W(t,Rt,0,-.5,-.82,3.6,.47,.22),W(t,be,0,-.293,-.73,2.5,.07,.17),W(t,ue,0,-.351,-.673,1.96,.105,.18,-.26);for(let r of[-1,1]){W(t,ue,.97*r,0,-.79,.44,1.1,.19,0,.22*r,-.15*r),pt(t,be,[r*.69,.38,-.75],[r*.815,-.31,-.75],.061,.075);for(let o=-4;o<=4;o++)Xe(t,be,o*.16,.374,-.661,.015,.034,.015,Me/2);W(t,It,r*.414,-.337,-.577,.335,.184,.036,-.21),W(t,sr,r*.414,-.329,-.549,.286,.14,.024,-.21);for(let o=0;o<10;o++)W(t,o>7?Qe:i,r*(.3+o*.026),-.3,-.534,.018,.037,.01);for(let o=0;o<3;o++)W(t,be,r*.394,-.338-o*.013,-.521,.19-.031*o,.006,.008),W(t,ut,r*(.196+o*.027),-.329,-.54,.018,.034,.013);for(let o=0;o<7;o++)W(t,It,r*(.56+o*.019),-.317,-.542,.012,.079,.054,-.23);for(let o=0;o<3;o++)Xe(t,o===2?ut:be,r*(.072+o*.052),-.305,-.56,.018,.061,.018,Me/2);for(let o=0;o<8;o++)W(t,o%3?ue:Qe,r*(.29+o*.035),.339,-.69,.024,.012,.01)}W(t,It,0,.347,-.655,.36,.095,.077);for(let r=-5;r<=5;r++)W(t,r===0?Qe:i,.022*r,.331,-.611,.006,r%2?.013:.024,.005);Nt(t);let s=Ye(e,0,-.33,0);e.barrel=s,Xe(s,be,0,0,-1.83,.104,1.7,.104,Me/2);for(let r of[-1.15,-1.71,-2.12,-2.54])Xe(s,r===-2.12?ut:ue,0,0,r,.118,.087,.118,Me/2);return Nt(s),e}function D_(n){let e=Ye(n),t=Ye(e),i=Ye(e,0,1.49,-1.17),s=[],r=16052956;bt(t,r,0,1.07,0,.64,.74,1.4),bt(t,r,0,1.39,-.78,.6,.61,.82),bt(t,hn,0,1.12,1.28,.21,.23,.18),bt(i,r,0,0,-.22,.47,.47,.56),bt(i,14868172,0,-.09,-.66,.31,.25,.34),bt(i,It,0,-.04,-.94,.17,.11,.1);for(let o of[-1,1]){bt(i,r,o*.35,.35,-.14,.14,.15,.1),bt(i,ue,o*.35,.35,-.2,.071,.08,.048),bt(i,It,o*.24,.09,-.68,.06,.054,.052);for(let a of[-1,1]){let l=Ye(e,.39*o,.94,.85*a);bt(l,r,0,-.31,0,.26,.62,.32),bt(l,hn,0,-.8,-.085,.25,.15,.37),Nt(l),s.push({leg:l,phase:o*a})}}return Nt(t),Nt(i),o=>{if(e.visible=!!o,!o)return;let a=Math.sin(o.walk);e.position.set(o.x,o.y+.04*Math.abs(a),o.z),e.rotation.y=-o.yaw,i.rotation.x=o.swipe?.43*Math.sin(o.swipe*5):.08*a,t.rotation.x=o.swipe?.16:0;for(let{leg:l,phase:c}of s)l.rotation.x=a*.55*c}}function Yp(n,e,t=-1){let i=qp(n,e,t),s=Ye(i),r=Ye(i,0,4.65,0),o=e?4781020:16738358;for(let l of[-1,1])W(s,o,l*.329,1.31,0,.11,.14,.31);if(ae(s,o,0,1.26,.402,.42,.096,.036),t===0){for(let l of[.49,-.29])W(s,1270347,0,1.17,l,.33,.33,.06),W(s,15663088,0,1.17,l,.084,.25,.074),W(s,15663088,0,1.17,l,.25,.084,.074);for(let l of[-1,1])W(s,1471057,.444*l,1.35,-.046,.02,.2,.206),W(s,Zt,.445*l,1.35,-.046,.032,.14,.05),W(s,Zt,.445*l,1.35,-.046,.032,.05,.14)}Nt(s);for(let l=-3;l<=3;l++){let c=l*.46,h=1.47-.33*c*c;bt(r,l===0||Math.abs(l)===3?o:6387590,c,h,0,.44,.49,1.72,0,0,-c*.52);for(let f of[-1,1])pt(r,Zt,[c,h-.07,1.27*f],[Math.sign(c)*.23,-3.29,.16*f],.021)}Nt(r),i.chute=r;let a=un(i,"puff",o,0,2.35,0,.15,.18,.15);return a.material=new qt({color:o}),i.flag=a,i}function N_(n){let e=Array.from({length:6},(t,i)=>Yp(n,i<3,i%3));return(t,i)=>{for(let s of e)s.visible=!1;for(let s of t.squad){let r=e[(Le(s.i,i)?0:3)+s.slot];r.visible=!0,r.position.set(s.x,s.y,s.z),r.rotation.y=-s.yaw,r.chute.visible=s.air,r.chute.rotation.z=.088*Math.sin(t.time*2.3+s.slot);let o=j(s,t.players[i]);r.flag.visible=Le(s.i,i)&&!s.air&&o>2.6,r.flag.material.color.setHex(s.slot?4781020:7077753),r.flag.scale.setScalar(Math.min(1,o/9)*(s.healing?.18+.035*Math.sin(t.time*9):.15));let a=nr(t,s);s.healing&&a&&(r.rotation.y=-Math.atan2(a.x-s.x,s.z-a.z)),r.chest.rotation.x=(s.retreat?-.22:0)+s.hit*1.6-(s.healing?.36:.024*Math.cos(t.time*3)),r.scale.y=s.healing?.78:1;for(let l of[-1,1])r[l].rotation.x=s.air?.22+l*.2:l*.52*Math.sin(s.walk)}}}function U_(n,e){if(e==="tank")return I_(n);let t=Ye(n),i=Ye(t),s=e==="heli";if(s){bt(i,ue,0,1.62,-.34,1.39,1.31,2.48),bt(i,sr,0,1.87,-1.06,1.34,1.08,1.87),ae(i,ue,0,1.38,.24,2.72,1.63,2.37),ae(i,be,0,1.27,-1.96,2,.31,1.53,.08),pt(i,ue,[0,1.57,-2.93],[0,2.87,-1.86],.13),pt(i,ue,[0,1.66,1],[0,2.46,6.65],.47,.52),pt(i,ue,[0,2.17,6.06],[0,3.94,6.92],.23,.57),ae(i,ut,0,3.76,6.84,.25,.24,.59),ae(i,be,0,2.54,5.76,3,.12,.48);for(let r of[-1,1]){ae(i,be,1.38*r,1.42,.18,.078,1.52,1.72),ae(i,It,1.419*r,1.916,.14,.054,.794,1.62);for(let o of[-1,1])ae(i,sr,1.45*r,1.92,.14+o*.39,.052,.676,.718);ae(i,Rt,r*1.438,1.48,.734,.044,.067,.27);for(let o=0;o<8;o++)W(i,be,r*1.177,2.71,.33+.105*o,.05,.442,.046,.27);ae(i,Qe,r*1.46,1.03,-.51,.04,.1,.21),ae(i,ut,r*1.437,1.07,.22,.04,.069,1.14),pt(i,be,[1.57*r,.39,-.89],[1.57*r,.39,.98],.078),pt(i,ue,[1.42*r,1.34,-1.24],[r,2.84,-.83],.15),ae(i,ut,1.38*r,1.24,.14,.035,.23,2.52),Xe(i,Rt,r*.75,2.7,.93,.42,2.5,.42,Me/2),Xe(i,be,r*.75,2.7,2.04,.43,.13,.43,Me/2);for(let o of[-1.13,1.13])pt(i,be,[1.5*r,.21,o],[.85*r,.94,o],.13);pt(i,ue,[r*1.55,.13,-2],[r*1.55,.13,2.2],.16),pt(i,ue,[r*1.55,.13,-2],[r*1.55,.43,-2.56],.16),ae(i,Qe,r*.7,1.1,-2.46,.4,.15,.13)}Xe(i,be,0,3.16,0,.18,1.1,.18)}else{ae(i,It,0,.31,.58,.71,.54,1.65);for(let r=0;r<13;r++)ae(i,ue,0,.29,r*.126-.1,.78,.57,.06);ae(i,Rt,0,.73,.64,.75,.32,1.4),ae(i,ue,0,.63,-.51,1.26,.52,1.48,.18),ae(i,ut,0,.87,-.57,1.17,.33,1.23,.28),ae(i,sr,0,1.19,-.52,.96,.59,.08,.61),ae(i,ue,0,1.23,-.04,1.14,.09,.1),ae(i,Rt,0,1.03,-.04,.14,.46,.17);for(let r of[-1,1])ae(i,ue,r*.74,.09,-.77,.23,.12,1.59),ae(i,ue,r*.74,.19,-1.76,.23,.12,.52,.45),ae(i,Qe,r*.31,.72,-1.26,.38,.21,.06,.2),pt(i,be,[r*.74,.15,-.7],[r*.35,.63,-.5],.16),pt(i,ut,[r*.74,.15,-1.2],[r*.52,.76,-.61],.07),ae(i,be,r*.53,.48,.56,.32,.09,1.34);ae(i,ue,0,.61,1.38,.79,.24,.12),ae(i,14693650,0,.69,1.446,.54,.087,.042),ae(i,3160123,0,.938,.312,.611,.22,.945,.1),ae(i,Rt,0,1.071,-.445,.82,.14,.336,.28),ae(i,be,0,1.294,-.445,.85,.044,.09,.54);for(let r of[-1,1]){pt(i,ue,[.48*r,.92,-.684],[.44*r,1.41,-.327],.06),ae(i,It,r*.56,1.212,-.02,.304,.108,.123),ae(i,ut,r*.625,.723,-.458,.094,.42,.87,.29,0,-r*.25);for(let o=0;o<4;o++)W(i,Rt,r*.671,.73,-.8+.12*o,.052,.24,.065,.54);for(let o=0;o<3;o++)Xe(i,be,.39*r,.28,.16+o*.49,.202,.055,.202,0,0,Me/2),Xe(i,ue,.425*r,.28,.16+o*.49,.122,.05,.122,0,0,Me/2);pt(i,be,[r*.36,.49,1.41],[r*.31,.99,1.114],.063),ae(i,ue,r*.33,.949,.955,.067,.084,.392,.15)}ae(i,Rt,0,.976,1.115,.706,.063,.09)}if(Nt(i),s){t.rotor=Ye(t,0,3.72,0),t.tail=Ye(t,.24,3,6.68);for(let r=0;r<2;r++)ae(t.rotor,It,0,0,0,12,.07,.25,0,r*Me/2),ae(t.tail,be,0,0,0,.07,2,.13,r*Me/2)}return t}function qp(n,e=!0,t=-1){let i=Ye(n),s=Ye(i),r=e?8886949:7826275,o=e?9952489:16747595;bt(s,r,0,1.14,0,.352,.404,.269),ae(s,ue,0,1.12,-.053,.55,.56,.421);for(let a of[-1,1]){bt(s,r,a*.313,1.34,-.023,.139,.153,.18),ae(s,o,a*.33,1.326,-.157,.164,.055,.088);for(let l=0;l<4;l++)W(s,be,.154*a,1.18+.04*l,-.267,.21,.017,.026);for(let l=0;l<3;l++)W(s,8622490,.13*a,1.19+.051*l,.405,.21,.023,.023)}ae(s,ue,0,1.13,.27,.55,.62,.25),ae(s,Zt,0,1.36,0,.61,.23,.45),ae(s,4871514,0,1.026,.41,.48,.262,.11),ae(s,Rt,0,1.119,.463,.47,.034,.02);for(let a=0;a<3;a++)W(s,ue,0,.95+.048*a,.47,.434,.022,.027);Xe(s,5464426,0,1.404,.297,.092,.59,.092,0,0,Me/2),ae(s,ue,-.253,1.24,.222,.15,.313,.182),pt(s,It,[-.261,1.36,.25],[-.316,1.91,.305],.017),Xe(s,Rt,0,1.718,0,.26,.041,.287);for(let a of[-1,1])W(s,It,.168*a,1.402,.29,.053,.206,.19),W(s,be,.168*a,1.418,.388,.044,.074,.015),ae(s,Rt,.218*a,1.62,.021,.098,.198,.168),ae(s,r,.235*a,1.626,.022,.092,.14,.13),pt(s,ue,[.19*a,1.47,.08],[.21*a,1.01,-.208],.078),ae(s,3687496,.32*a,1.365,-.041,.221,.22,.311);for(let a=-1;a<=1;a++)ae(s,ue,a*.158,1,-.22,.14,.26,.14);bt(s,Rt,0,1.6,-.03,.213,.265,.24),bt(s,r,0,1.74,0,.26,.19,.285);for(let a of[-1,1]){ae(s,ue,a*.247,1.747,0,.032,.076,.291);for(let l=0;l<3;l++)W(s,r,a*.267,1.75,.082-l*.078,.015,.035,.042);ae(s,ue,a*.097,1.64,-.232,.223,.158,.117,0,-a*.29),ae(s,e?2725550:14972441,a*.098,1.643,-.25,.192,.122,.107,0,-a*.29),ae(s,e?11529466:16764269,a*.098,1.674,-.305,.159,.018,.01,0,-a*.29),pt(s,be,[a*.184,1.59,-.123],[a*.08,1.493,-.257],.048);for(let l=0;l<3;l++)W(s,be,a*.059,1.493+l*.026,-.265,.074,.012,.018);bt(s,ue,.112,1.36,-.625+a*.161,.088,.085,.101)}ae(s,3161671,0,1.516,-.21,.202,.116,.098),ae(s,o,0,1.83,.238,.16,.034,.034);for(let a=-1;a<=1;a++)W(s,be,a*.151,1.075,-.291,.111,.046,.024);ae(s,ue,0,1.86,-.23,.24,.13,.15);for(let a of[-1,1]){pt(s,be,[.31*a,1.38,0],[.37*a,1.1,-.29],.22),pt(s,Zt,[.37*a,1.1,-.29],[.12,1.37,-.6+a*.18],.17),ae(s,Rt,.31*a,.81,0,.18,.18,.32);let l=Ye(i,a*.16,.84,0);i[a]=l,ae(l,be,0,-.237,0,.266,.402,.295,-.054),ae(l,4740705,0,-.535,0,.224,.332,.247,.046),ae(l,ue,0,-.6,0,.237,.059,.26),ae(l,3424329,.119*a,-.294,.019,.097,.235,.236),W(l,Rt,.128*a,-.242,.024,.108,.048,.242),ae(l,Rt,0,-.669,0,.252,.146,.277),W(l,3161417,0,-.825,-.069,.282,.047,.41),ae(l,ue,0,-.43,-.126,.25,.23,.14),ae(l,Rt,0,-.753,-.066,.28,.2,.41),Nt(l)}ae(s,It,.12,1.39,-.54,.135,.17,.92),ae(s,ue,.12,1.345,-1,.08,.08,.48),ae(s,be,.12,1.27,-.586,.086,.24,.149,-.18),Xe(s,ue,.12,1.51,-.48,.066,.23,.066,Me/2),Xe(s,o,.12,1.51,-.6,.048,.012,.048,Me/2);for(let a=0;a<6;a++)W(s,be,.12,1.446,-.737-.04*a,.148,.046,.022);return Xe(s,Rt,.12,1.345,-1.21,.052,.14,.052,Me/2),t===2&&ae(s,be,0,1.07,.433,.51,.26,.15),Nt(s),i.chest=s,s.children[0].position.y=-.84,s.position.y=.84,i}function hu(n,e){let t=Ye(n);pt(t,8952229,[e*.39,-.385,.63],[e*.049,-.065,.07],.165,.185),pt(t,4543330,[e*.26,-.26,.386],[e*.195,-.212,.31],.182,.198),pt(t,ue,[e*.118,-.128,.208],[e*.037,-.047,.051],.173,.18),pt(t,be,[e*.112,-.12,.196],[e*.087,-.099,.156],.18,.188),pt(t,ut,[e*.064,-.078,.115],[e*.059,-.074,.104],.178,.182),bt(t,3160899,0,0,0,.091,.083,.121),ae(t,It,.074*e,.013,.004,.03,.082,.134,-.06,.1*e,-.24*e);for(let i=0;i<4;i++)bt(t,Rt,.008*e,.045,.057-i*.038,.074,.052,.023),bt(t,4740448,.057*e,.072,.057-i*.038,.025,.023,.018);return bt(t,2173235,-e*.047,.049,.069,.045,.04,.081,-.46,.32*e),Nt(t),t}function Wp(n,e){Nt(n);let t=n.mag=Ye(n);if(e===5||e===3){let s=e===5?.088:.029;Xe(t,e===5?be:10041122,0,0,0,s,.24,s,Me/2),Xe(t,Zn,0,0,.104,s*1.06,.035,s*1.06,Me/2)}else{ae(t,Rt,0,0,0,.092,.265,.144);for(let s=-1;s<=1;s++)ae(t,ue,0,0,s*.038,.097,.21,.021);ae(t,be,0,-.122,0,.102,.022,.154),ae(t,Zn,0,.126,0,.075,.036,.13)}Nt(t),n.palm=hu(n,-1),hu(n,1).position.set(.059,-.133,-.116);let i=n.frost=Ye(n,0,e===5?.087:.078,0);for(let s=0;s<28;s++){let r=s/28*(e===1?.95:e===2?.52:.77);r>.145&&r<.37||un(i,"puff",hn,.023*Math.sin(s*13),.002,-r,.027,.007+.012*(s%5)/5,.031)}if(Nt(i),n.powder=0,e!==5){let s=e===1,r=new Dt(s?new zr(.072,48):new Vn(.107,.081),new dn({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;void main(){
    float sky=smoothstep(.34,.67,v.y+.12*v.x);
    float reflection=pow(max(0.,1.-abs(v.y-.9+.38*v.x)*5.),2.);
    float edge=smoothstep(.29,.58,length(v-.5));
    vec3 tint=mix(vec3(.065,.18,.24),vec3(.29,.63,.79),sky);
    gl_FragColor=vec4(tint+reflection*vec3(.44,.31,.15),.19+.23*sky+.33*edge+.19*reflection);
   }`}));r.position.set(0,s?.181:.177,s?.089:-.242),n.add(r)}return n}function z_(n,e,t,i,s){let r=t.reload?ze(1-t.reload/gn[e].load,0,1):0,o=fi(r/.24)*(1-fi((r-.76)/.24)),a=Math.pow(Math.max(0,Math.sin(Me*(r-.24)/.52)),2),l=e===5||e===3;n.mag.visible=!l||o>.04,n.mag.position.set(-.12*a,l?-.148-.32*a:-.135-.36*a,e===5?-.89-.25*a:-.312+.1*a),n.mag.rotation.set(l?-.16*a:-.19-.23*a,0,-.3*a),n.palm.position.set(-.094-.12*a,(e===5?-.169:-.105)-o*.086-.36*a,-.52+o*(e===5?-.37:.208)+.1*a),n.palm.rotation.set(.4*a,.1*o,-.28*o),n.powder=ze(n.powder+i*(t.shot?-1.95:t.reload?-.44:s?-.12:.067),0,1),n.frost.scale.y=n.powder,n.frost.visible=n.powder>.04}function F_(n){let e=Ye(n);for(let t of[-1,1]){pt(e,ue,[t*.28,-.46,-.45],[t*.31,.19,-.51],.042,.024);for(let s=-1;s<2;s++)pt(e,Zt,[t*.31,.19,-.51],[t*(.56+s*.18),.94,-.66],.006);W(e,ut,t*.31,.18,-.51,.056,.053,.042),W(e,be,t*.29,-.14,-.45,.061,.035,.042);let i=hu(e,t);i.position.set(t*.334,-.034,-.474),i.rotation.x=1.1,i.scale.setScalar(.72)}return e}function O_(n,e,t){let i=Ye(n),s=Ye(n),r=new Gn(288,96),o=new Mn(36,3,.1,460),a=new Dt(new Vn(.26,.087),new qt({map:r.texture}));a.geometry.scale(-1,1,1),a.material.side=sn,i.add(a),W(i,It,0,0,-.009,.276,.101,.014),W(i,be,0,.055,-.022,.055,.022,.04),W(i,4384473,.105,-.047,.001,.025,.003,.002),s.scale.set(1.52,.59,1),W(s,It,0,0,-.008,.176,.071,.013);let l=[0,1].map(h=>{for(let f=0;f<=12;f++)W(s,be,-.072+f*.012,.027-h*.028,0,.0015,.005,.001);return W(s,h?6943944:Qe,0,.012-h*.028,.001,.14,.012,.003)}),c=0;return{draw(h,f,u,d){if(i.visible=s.visible=!!f,!f){c=0;return}i.position.set(Math.min(.44,d*.45-.16),.259,-.74),s.position.set(i.position.x,.184,-.74),l.forEach((x,y)=>{x.scale.x=.144*ze(y?h.hp/h.max:Math.abs(h.speed)/(h.type==="tank"?13:h.type==="heli"?26:32),0,1),x.position.x=-.072+x.scale.x/2}),c-=u,!(c>0||!e.setRenderTarget)&&(c=.1,o.position.set(h.x,h.y+(h.type==="tank"?2.24:1.55),h.z),o.rotation.set(h.type==="heli"?-.36:-.09,Me-h.yaw,0,"YXZ"),e.setRenderTarget(r),e.clear(),e.render(t,o),e.setRenderTarget(null))},dispose(){r.dispose()}}}function k_(n,e){let t=Ye(n),i=e===1,s=e===2,r=e===3,o=i?8681576:s?be:r?8210481:4608347;if(e===5){Xe(t,4744049,0,-.045,-.31,.124,.98,.124,Me/2);for(let l=0;l<10;l++)Xe(t,l===3||l===8?ut:ue,0,-.045,.13-l*.096,.131,l===0||l===9?.108:.022,.131,Me/2);for(let l of[-1,1])ae(t,It,.133*l,-.052,-.43,.019,.084,.41),ae(t,be,.101*l,.11,-.31,.032,.149,.114),ae(t,Qe,.101*l,.12,-.25,.01,.055,.012);return ae(t,Rt,0,.193,-.31,.234,.027,.114),ae(t,ue,0,.071,-.31,.212,.04,.17),ae(t,Qe,0,.12,-.31,.012,.012,.012),Wp(t,e)}let a=i?1.02:s?.57:e===8?1.17:e===9?.96:.84;if((e===8||e===9)&&(o=e===8?5471868:8482891),e===7){ae(t,ue,0,-.09,-.36,.31,.182,.69),ae(t,be,0,-.03,-.76,.216,.186,.52),Xe(t,It,0,.008,-1.098,.068,.94,.068,Me/2);for(let l=0;l<9;l++)Xe(t,l===7?ut:be,0,.008,-.94-l*.079,.083,.036,.083,Me/2);for(let l of[-1,1])ae(t,be,l*.116,-.007,-.31,.095,.134,.465),ae(t,ut,l*.118,.054,-.31,.081,.024,.33),pt(t,ue,[l*.112,-.128,-.51],[l*.37,-.315,-.455],.078),ae(t,It,l*.119,.104,-.46,.091,.207,.021,0,l*.3),ae(t,Zn,l*.121,.173,-.449,.066,.02,.012);ae(t,6054988,-.241,-.105,-.415,.19,.192,.376);for(let l=0;l<6;l++)Xe(t,Zn,-.15-.03*l,.02,-.428,.014,.146,.014,Me/2)}if(e===9){ae(t,ue,-.115,-.064,-.36,.19,.192,.24);for(let l=0;l<5;l++)Xe(t,Zn,-.083-l*.026,.024,-.389,.012,.136,.012,Me/2)}if(e===8)for(let l=0;l<7;l++)ae(t,9619906,0,.025,-.53-.057*l,.124,.042,.025);ae(t,It,0,-.04,-.25,.128,.14,.6),ae(t,o,0,.016,-.23,.132,.089,.53),ae(t,o,0,0,-.5-(a-.5)/2,.104,.119,a-.5),Xe(t,be,0,.007,-a,.031,.34,.031,Me/2),Xe(t,It,0,.007,-a-.19,.049,.182,.049,Me/2),r&&Xe(t,ue,0,-.052,-a,.032,.28,.032,Me/2);for(let l=0;l<Math.floor(a*31);l++)ae(t,l%5===0?be:Rt,0,.068,-l*.031,.078,.022,.019),l>14&&ae(t,It,0,.018,-l*.031,.11,.029,.016);for(let l of[-1,1]){ae(t,be,l*.068,-.023,-.187,.018,.013,.28),ae(t,Rt,l*.068,.021,-.27,.008,.046,.14);for(let c=0;c<4;c++)Xe(t,It,l*.071,-.044,-c*.129,.009,.004,.009,0,0,Me/2);ae(t,ut,.068*l,.024,-.076,.009,.017,.062)}ae(t,It,0,.108,-.248,.127,.06,.182);for(let l of[-1,1]){ae(t,ue,l*.068,.022,-.109,.024,.061,.163);for(let c=0;c<5;c++)W(t,8557474,l*.081,.032,-.075-c*.014,.004,.023,.006,-.26);for(let c of[-.048,-.154,-.211,-.318])Xe(t,9016470,.082*l,.006,c,.009,.009,.009,0,0,Me/2),Xe(t,It,.088*l,.006,c,.005,.004,.005,0,0,Me/2)}Xe(t,be,-.072,.108,-.23,.033,.024,.033,0,0,Me/2),Xe(t,It,-.089,.108,-.23,.029,.018,.029,0,0,Me/2),Xe(t,be,-.1,.108,-.23,.02,.006,.02,0,0,Me/2);for(let l=0;l<16;l++)W(t,ue,-.086,.108+.032*Math.cos(l*Me/8),-.23+.032*Math.sin(l*Me/8),.024,.006,.006,l*Me/8);if(W(t,Rt,-.104,.108,-.23,.005,.034,.005,.63),i){Xe(t,Rt,0,.181,-.258,.072,.536,.072,Me/2);for(let l of[0,-.48])Xe(t,ue,0,.181,l,.096,.137,.096,Me/2);Xe(t,It,0,.181,.071,.084,.01,.084,Me/2),Xe(t,1323850,0,.181,.078,.071,.006,.071,Me/2),Xe(t,2444904,0,.181,.082,.059,.004,.059,Me/2),Xe(t,1386808,0,.181,.085,.055,.004,.055,Me/2);for(let l=0;l<24;l++)W(t,be,.097*Math.sin(l*Me/12),.181+.097*Math.cos(l*Me/12),.039,.009,.006,.047,0,0,-l*Me/12);Xe(t,Rt,0,.26,-.233,.054,.096,.054);for(let l=0;l<6;l++)Xe(t,be,0,.181,-l*.015,.098,.004,.098,Me/2);Xe(t,Zn,0,.181,-.4,.079,.016,.079,Me/2)}else{for(let l of[-1,1])ae(t,Rt,l*.06,.17,-.238,.018,.114,.069,0,0,l*.12);ae(t,It,0,.225,-.238,.129,.018,.069),ae(t,14034197,0,.174,-.228,.006,.006,.005),ae(t,be,0,.109,-.155,.121,.058,.014),ae(t,Rt,0,.109,-.147,.11,.051,.009);for(let l of[-1,1]){ae(t,ue,l*.023,.111,-.141,.038,.03,.007),W(t,Zt,l*.023,.111,-.136,.018,.003,.002),l>0&&W(t,Zt,l*.023,.111,-.136,.003,.018,.002);for(let c of[.096,.124,.212]){let h=c>.2?.055:.048;Xe(t,be,l*h,c,c>.2?-.202:-.141,.004,.006,.004,Me/2),W(t,It,l*h,c,c>.2?-.198:-.137,.005,.001,.001,0,0,.5)}ae(t,4213073,l*.059,.177,-.209,.016,.086,.021,0,0,l*.12),pt(t,ue,[l*.044,.221,-.238],[l*.056,.205,-.238],.012,.068)}ae(t,ue,0,.222,-.204,.094,.014,.012);for(let l=0;l<4;l++)W(t,l===3?ue:5236931,-.012+l*.008,.131,-.14,.006,.003,.002);ae(t,ue,0,.09,-a+.019,.061,.072,.042)}return Wp(t,e)}function Xp(n,e){let t=Ye(n);for(let i of[-1,1])e?pt(t,ue,[i*.54,-.45,-.78],[i*.75,.57,-.82],.078):pt(t,Rt,[0,-.37,-.74],[i*.5,-.31,-.66],.053),W(t,e?ue:ut,.32*i,-.48,-.8,.48,.15,.28,0,0,i*.14);W(t,ue,0,-.462,-.781,.384,.284,.22,-.42),W(t,sr,0,-.438,-.67,.294,.182,.033,-.42);for(let i=0;i<11;i++)W(t,i<8?7728332:Qe,-.12+i*.024,-.391,-.668,.017,.014,.015);return Nt(t),t}var xc;function Zp(n,e){let t=navigator.maxTouchPoints>0;xc||(xc=new ic({canvas:n,antialias:!t,alpha:!1,powerPreference:"high-performance"}));let i=xc,s=new Nr,r=new Mn(70,1,.046,540),o=new Nr,a=new Mn(64,1,.02,5);i.autoClear=!1,i.shadowMap.enabled=!0,i.shadowMap.type=Js,i.shadowMap.autoUpdate=!1,i.shadowMap.needsUpdate=!0;let l=[13031140,8690872,13622502][e.map];s.background=new nt(l),s.fog=new Mo(l,[.0061,.0071,.007][e.map]);let c=new Zs([16769719,16761749,16771283][e.map],[3.02,2.36,2.03][e.map]);c.position.set(-169,[155,108,190][e.map],-118),c.castShadow=!0,Object.assign(c.shadow.camera,{left:-224,right:224,bottom:-224,top:224,near:1,far:540}),c.shadow.camera.updateProjectionMatrix(),c.shadow.bias=-18e-5,c.shadow.normalBias=.068,c.shadow.radius=2.25,c.shadow.mapSize.set(2048,2048),s.add(c,new Gr([11852031,8434431,13689855][e.map],9807804,1.42));let h=new Zs(16770761,2.7);h.position.set(-3,5,-3);let f=new Zs(9227007,1.87);f.position.set(3,1,-3),o.add(h,f,new Gr(13361919,9742524,1.15));let u=R_(e,s),d=e.players.map((ee,ke)=>Yp(s,ke%2===0)),x=D_(s),y=e.vehicles.map(ee=>U_(s,ee.type)),m=[0,1,2,3,5,7,8,9].map(ee=>Object.assign(k_(o,ee),{slot:ee})),g=[Xp(o,!1),Xp(o,!0),L_(o)],S=N_(s),M=$d(),w=O_(o,i,s),_=F_(o),b=qp(s);b.chest.visible=!1;let p=0,v={value:0},T={value:0},E=e.players.map(()=>{let ee=un(s,"puff",7403486,0,0,0,.19,.23,.19);return ee.material=new qt({color:7403486}),ee});for(let ee of[...d,...y,...m,...g])ee.traverse(ke=>{ke.isMesh&&(ke.castShadow=!1,ke.material.vertexColors&&Np(ke.material,u.userData.surfaces.metal,ee.slot===1?v:T))});let A=Fp(s,e,{box:W,bar:pt,cyl:Xe,edge:ae,group:Ye,batch:Nt,light:Qe,coat:u.userData.surfaces.coat}),L=G_(e,s,d,y),U=new qt({color:1056305,transparent:!0,opacity:.68,depthWrite:!1});U.defines={USE_UV:""},U.onBeforeCompile=ee=>{ee.fragmentShader=ee.fragmentShader.replace("#include <opaque_fragment>",`diffuseColor.a*=1.-smoothstep(.14,.5,length(vUv-.5));
 #include <opaque_fragment>`)};let C=[d[0],...y].map((ee,ke)=>{let Ge=new Dt(new zr(1,20),U);return s.add(Ge),Ge.rotation.x=-Me/2,Ge.scale.set(ke?ee.turret?2.25:ee.tail?1.86:.96:.69,ke?ee.turret?3.21:ee.tail?2.88:1.57:.61,1),Ge.scale.multiplyScalar(1.32),Ge}),I=e.med.map(ee=>{let ke=Ye(s,ee.x,.29+ee.y,ee.z);W(ke,2447447,0,0,0,1.1,.58,.71);for(let Ge of[-1,1])W(ke,Zt,0,0,Ge*.37,.39,.12,.04),W(ke,Zt,0,0,Ge*.37,.12,.39,.04);return W(ke,5766618,0,.34,0,1.12,.08,.73),Nt(ke),ke}),z=new qt({color:16732430,fog:!1}),F=new qt({color:16772454,fog:!1}),G=Array.from({length:e.players.length*4},()=>{let ee=Ye(s),ke=Ye(ee),Ge=Ye(ee);W(ke,ue,0,0,0,.43,.22,.26);for(let D of[-.13,.13])W(ke,Zn,D,0,0,.048,.241,.28);W(ke,be,0,.122,0,.19,.048,.13),bt(Ge,4346433,0,0,0,.132,.152,.132),Xe(Ge,ut,0,.055,0,.132,.042,.132),W(Ge,be,.035,.14,0,.16,.063,.074),yc(Ge,Zn,-.065,.165,0,.072,.072,.072),Nt(ke),Nt(Ge);let ht=bt(ee,Qe,0,.16,0,.05,.048,.05);return{m:ee,pack:ke,frag:Ge,led:ht}}),V=Array.from({length:e.players.length*4},()=>{let ee=Ye(s);return Xe(ee,ue,0,.083,0,.33,.166,.33),Xe(ee,Qe,0,.161,0,.09,.03,.09),ee}),te=new Bt,le=Float32Array.from({length:2700},()=>Math.random()*56-28);te.setAttribute("position",new nn(le,3));let Ce=new Di(te,new Ms({size:.059,transparent:!0,opacity:.76,depthWrite:!1}));s.add(Ce);let Fe=un(o,"puff",Qe,0,0,0,.1,.13,.16),ie=H_(s),ye=Vp(s,r),Te=Hp(s),Oe=Xd(s),pe=Ye(o),Ke=[-.035,0,0,.035,0,0,0,0,.012,-.034,.21,0,.024,.21,0,0,.21,.012,-.019,.325,0],Et=new Bt;Et.setAttribute("position",new mt(Ke,3)),Et.setIndex([0,2,3,2,5,3,2,1,4,2,4,5,3,5,6,5,4,6]),Et.computeVertexNormals();let Je=new Dt(Et,new Ro({color:12111834,side:sn,shininess:66,specular:15005695}));ae(pe,ue,0,-.108,0,.064,.209,.049),ae(pe,Zn,0,-.008,0,.125,.026,.048),ae(pe,2701893,.031,-.141,.068,.128,.186,.13,-.1,.18);for(let ee=0;ee<4;ee++)ae(pe,4346209,-.016,-.049-ee*.039,.032,.087,.04,.084,0,-.08,-.15);ae(pe,8493738,.066,-.263,.14,.175,.167,.21,-.82,0,.17),Nt(pe),pe.add(Je);let X=0,K=[],fe=0,Ue=Math.min(devicePixelRatio,t?1.15:1.55),it=0;function Wt(){i.setPixelRatio(Math.min(Ue,Math.sqrt(215e4/(innerWidth*innerHeight)))),i.setSize(innerWidth,innerHeight,!1),r.aspect=a.aspect=innerWidth/innerHeight,a.updateProjectionMatrix(),r.updateProjectionMatrix()}Wt(),addEventListener("resize",Wt);function Vt(ee,ke){if(ye.event(ee,ke),ee.k==="collapse"){let Ge=(ee.house?e.halls:e.huts)[ee.hut];for(let ht of[-1,1])ye.event({...ee,k:"blast",x:Ge.x+ht*Ge.w*.57,z:Ge.z+ht*Ge.d*.4},ke)}if(ee.k==="blink")for(let Ge=0;Ge<=14;Ge++){let ht=Ge/14;ie.spray(ee.x+(ee.X-ee.x)*ht,ee.y+(ee.Y-ee.y)*ht+.72,ee.z+(ee.Z-ee.z)*ht,Ge===0||Ge===14?36:5,3.2,4)}if(ee.head&&(ee.k==="trooper"||ee.i!==ke))ie.spray(ee.x,ee.y,ee.z,21,3.1,5,ee.from);else if(["ice","hit","slain","burst","blast"].includes(ee.k)){let Ge=ee.k==="blast"||ee.k==="burst",ht=Ge||ee.k==="slain";(ee.k!=="hit"||ee.i!==ke)&&ie.spray(ee.x,ee.y,ee.z,ht?30:9,Ge?11:ht?6:3,Ge?1:ee.k==="hit"?2:0)}if(ee.k==="trooper"&&!ee.head&&ie.spray(ee.x,ee.y,ee.z,12,3,2),ee.k==="fire"||ee.k==="squadFire"){let Ge=new q(ee.x,ee.y,ee.z),ht=new q(ee.X,ee.Y,ee.Z);if(ee.i===ke&&ee.k==="fire"){let D=new q(.19,-.19,-.95).applyQuaternion(r.quaternion);Ge.add(D)}if(ee.gun===1){let D=Ge.distanceTo(ht),Kt=ze(D/790,.065,.51);ee.i===ke&&(X=.86);let xt=pt(s,Qe,Ge.toArray(),ht.toArray(),.025);K.push({m:xt,t:Kt,a:Ge,b:ht,life:Kt,length:D})}else{let D=pt(s,Qe,Ge.toArray(),ht.toArray(),.016);K.push({m:D,t:.061,first:!0})}}}function at(ee,ke,Ge,ht){let D=ee.players[ke],Kt=In(ee,D),xt=os(D),ft=!D.knife&&(Ge.zoom??D.aim)&&!D.climb&&!D.reload&&!D.dead&&ee.time>=0,Se=D.shot*8,$t=D.ir||D.thermal&&ft&&xt===1,$e=D.superScope&&D.longZoom&&xt===1;X=Math.max(0,X-ht);let st=xt===1&&!D.knife?Math.sin(Me*ze((.61-X)/.44,0,1)):0;if(s.fog.density=$t?.0015:ft&&xt===1?$e?.00185:.0027:[.005,.006,.006][ee.map],++fe%100===0){let O=performance.now();it&&O-it>2650&&Ue>.8&&(Ue=Math.max(.79,Ue-.2),Wt()),it=O}r.fov+=((ft?$e?4.95:gn[xt].zoom:D.tank?64:70)-r.fov)*Math.min(1,ht*20),r.updateProjectionMatrix();let N=O=>O.dead?2.8-O.dead+(ee.ending||0):0,R=N(D),Z=fi((R-.09)/.78),xe=D.dead?0:Math.sin(Me*D.hit/.28);r.position.set(D.x,D.y+((D.dead?1.55:Mt(D)-D.y)+.017*Math.sin(D.walk))*(1-Z)+.38*Z,D.z),r.rotation.set((D.dead?D.pitch:Ge.pitch)*(1-Z)+Se*(D.tank?.048:xt===1?$e?.014:.031:.015)+st*.006+xe*.032+Z*.14,-(D.dead?D.yaw:Ge.yaw),-.76*Z+.023*xe,"YXZ");let ce=Math.max(0,-ee.time*10),_e=ce>0,we=Ds(D);r.position.x=we.x,r.position.z=we.z,r.position.y+=ce,r.rotation.z-=.18*(D.lean||0),_e&&(r.rotation.x-=.51*fi(ce/7),r.rotation.z=.045*Math.sin(ee.time*3));let se=r.position.clone(),oe=D.air?15:D.tank?11.9:D.ride>=0?7.7:5.9,ve=!!Ge.third&&!ft&&!D.dead&&M(r,Ge.yaw,r.rotation.x,oe,oe*.275,oe*.265,(O,Y,re)=>{if(Math.abs(O)>qn||Math.abs(re)>Xn||Y<tt(O,re,ee.map)+.19)return!1;let he=O-se.x,de=Y-se.y,Ae=re-se.z,je=Math.hypot(he,de,Ae);return mi(ee,se.x,se.y,se.z,he/je,de/je,Ae/je,je,.21)>=je},ht,Math.max(8,Math.min(55,j(D,Kt))));_.visible=_e&&!ve,_.rotation.z=.042*Math.sin(ee.time*3),b.visible=!ve&&!D.dead&&D.ride<0&&!D.prone&&!D.climb&&r.rotation.x<-.5,b.position.set(D.x,D.y+ce,D.z),b.rotation.y=-Ge.yaw,b.scale.y=D.low?.46:1;for(let O of[-1,1])b[O].rotation.x=_e?.48+O*.12:O*Math.sin(D.walk)*.39+.08;let B=$t&&!D.ir?{...D,ir:1}:D;Te.draw(ee,B,Kt),v.value=D.blend||0,ye.draw(ht,ee),S(ee,ke),u.visible=!!u.material.map.image,u.position.copy(r.position),ie.draw(ee,ht),Oe(ee,D,ie),A(ee,ke,ve,ht,i,ie.spray);for(let O of ee.vehicles)if(O.type==="heli"&&O.jam>0&&O.jam>ee.time){let Y=3-(O.jam-ee.time);for(let re of[-1,1])for(let he=0;he<5;he++){let de=Y-he*.09;if(de<0||de>2.56)continue;let Ae=O.fxYaw+re*(.51+he*.39),je=(1-Math.exp(-de*1.45))*(12+he*1.75),me=O.fxX+Math.sin(Ae)*je,We=O.fxZ-Math.cos(Ae)*je,et=O.fxY+(.71+he)*de-5.44*de*de;et>0&&(ie.spray(me,et,We,5,1.34,1),ie.spray(me,et,We,2,1.26,3),ie.flare(me,et,We,1-de*.31))}}x(ee.bear);for(let O of ee.players){let Y=d[O.i],re=E[O.i];if(re.visible=O.i!==ke&&!O.dead&&!O.off&&Le(ke,O.i),re.position.set(O.x,ce+Mt(O)+(O.ride>=0?2:.86),O.z),Y.flag.visible=!1,Y.chute.visible=_e,Y.chute.rotation.z=.08*Math.sin(ee.time*3+O.i),O.i===ke&&!ve||O.off){Y.visible=!1;continue}let he=N(O),de=fi(he/.34),Ae=fi((he-.21)/.58),je=fi((he-.82)/.31),me=O.dead?0:Math.sin(O.hit/.28*Me),We=O.life%2?-1:1;Y.visible=!O.tank&&!O.air&&(!O.dead||!O.fellFromAir&&he<2.29),Y.position.set(O.x,O.y+ce+(O.ride>=0?.39:0)+.29*Ae+.12*Math.sin(Me*je),O.z),Y.rotation.set(1.43*Ae-.13*Math.sin(Me*je),-O.yaw,We*(.16*Ae+.09*me),"YXZ"),Y.scale.setScalar(1-fi((he-1.77)/.52)),Y.scale.y*=O.low?.52:O.ride>=0?.73:1-.33*de*(1-Ae),Y.chest.rotation.set(.27*me-.34*(de-Ae)+.14*Ae,We*.165*me,We*(.22*de+.11*me));for(let et of[-1,1])Y[et].rotation.x=et*Math.sin(O.walk)*.42*(1-de)+de*(.69-.67*Ae+et*.13);if(!O.dead){let et=O.i===ke?Ge.yaw:O.yaw;if(Y.rotation.y=-et,Y.chest.rotation.z-=(O.lean||0)*.58,O.prone){Y.rotation.x=-Me/2,Y.position.set(O.x-1.43*Math.sin(et),O.y+.305,O.z+1.43*Math.cos(et)),Y.chest.rotation.x=.086;for(let Re of[-1,1])Y[Re].rotation.x=.048*Re*Math.sin(O.walk)}else if(O.ride<0&&(Y.chest.rotation.x+=O.pitch*.38+O.shot*.46,O.leap&&(Y.chest.rotation.x-=.23,Y[1].rotation.x=-.72,Y[-1].rotation.x=.48),_e))for(let Re of[-1,1])Y[Re].rotation.x=.52+Re*.12}he>.71&&Y.landed!==O.life&&!O.fellFromAir&&(Y.landed=O.life,ie.spray(O.x,O.y+.24,O.z,20,3.4,0))}y.forEach((O,Y)=>{let re=ee.vehicles[Y];O.visible=!re.respawn&&(ve||re.driver!==ke),O.position.set(re.x,re.y,re.z),O.rotation.y=-re.yaw,O.turret&&(O.turret.rotation.y=re.driver>=0?re.yaw-ee.players[re.driver].yaw:0,O.gun.rotation.x=re.driver>=0?ze(ee.players[re.driver].pitch,-.38,.78):0),O.rotor&&(O.rotor.rotation.y+=ht*(re.driver<0&&!re.patrol?.16:21),O.tail.rotation.x+=ht*27)}),C.forEach((O,Y)=>{let re=Y?y[Y-1]:d[Kt.i];O.visible=re.visible,O.position.set(re.position.x,(Y?tt(re.position.x,re.position.z,ee.map):Kt.y)+.044,re.position.z),O.rotation.z=re.rotation.y}),(L(ee,B,Kt,ht)||Kt===D)&&(C[0].visible=!1);for(let O=0;O<I.length;O++)I[O].visible=!ee.med[O].cool;G.forEach(({m:O,pack:Y,frag:re,led:he},de)=>{let Ae=ee.bombs[de];if(O.visible=!!Ae,!Ae)return;Y.visible=Ae.sticky,re.visible=!Ae.sticky,O.position.set(Ae.x,Ae.y,Ae.z);let je=ee.vehicles[Ae.mount];O.rotation.set(je?Me/2:Ae.rest?0:ee.time*9,je?-je.yaw+Math.atan2(Ae.u,Ae.w):0,0,"YXZ"),he.scale.setScalar(.049+.019*Math.cos(ee.time*19)),he.material=D.ir?F:ir.get(Qe)}),V.forEach((O,Y)=>{let re=ee.traps[Y];if(O.visible=!!re,re){let he=ee.doors[re.door];O.position.set(re.x,re.y,re.z),O.scale.set(he&&he.w<1?1.4:1,1,he&&he.d<1?1.4:1),O.children[0].material=D.ir?z:ir.get(ue),O.children[1].material=D.ir?F:ir.get(re.i===ke?Qe:ut)}}),Ce.position.copy(r.position);for(let O=0;O<le.length;O+=3)le[O]+=ht*.89,le[O+1]-=ht*2.2,le[O]>28&&(le[O]=-28),le[O+1]<-28&&(le[O+1]=28);if(te.attributes.position.needsUpdate=!0,K=K.filter(O=>{if(O.a){let Y=ze(1-O.t/O.life+.05,0,1),re=Math.max(0,Y-.13);O.m.position.lerpVectors(O.a,O.b,(Y+re)*.5),O.m.scale.y=O.length*(Y-re)}return O.first?(O.first=!1,!0):(O.t-=ht)>0?!0:(s.remove(O.m),!1)}),g[0].visible=D.ride>=0&&!D.air&&!D.tank&&!ft,g[1].visible=D.air&&!ft,g[2].visible=D.tank,g[2].barrel.visible=!ft,g[2].barrel.position.z=Se*.23,g[2].position.y=Se*.016+Math.sin(ee.time*18)*(ee.vehicles[D.ride]?.speed||0)*23e-5,ve||_e)for(let O of g)O.visible=!1;if(p+=(Math.min(1,Math.hypot(Ge.s||0,Ge.m||0))*(Ge.run?1.75:1)-p)*Math.min(1,ht*10),pe.visible=D.knife&&!ve&&!_e&&!D.dead&&!D.climb,pe.visible){let O=Math.sin(Me*D.swing/.39);pe.position.set(.24-.29*O,-.154+.051*O+.01*Math.sin(D.walk),-.56-.32*O),pe.rotation.set(-.36-O*.88,.21,-.24+.83*O)}m.forEach(O=>{let Y=O.slot;if(O.visible=!D.knife&&!ve&&!_e&&Y===xt&&!D.dead&&!D.climb&&!(ft&&Y===1),!O.visible)return;let re=Math.sin(Me*D.reload/gn[xt].load);if(O.position.set(ft?0:.273+.012*Math.sin(D.walk/2),ft?Y===5?-.12:-.174:(Y===1||Y===5?-.344:-.301)+.009*Math.sin(D.walk)-.25*re,(ft?-.33:Y===1?-.52:-.411)+.049*Se),O.rotation.set((ft?0:.056)+Se*.088-re*.26,ft?0:.141+.24*re,(ft?0:.028)-re*.93),z_(O,xt,D,ht,En(ee,D)),Y===1&&(O.rotation.z-=st*.18,O.position.z+=st*.072),xt===7){O.position.set(0,ft?-.174:-.311-.34*ze((D.cd-.35)/.48,0,1)-re*.17,ft?-.38:-.49+Se*.093),O.rotation.set(Se*.094,0,0);return}ft||(O.position.y+=.005*Math.sin(ee.time*2.55)+.014*p*Math.sin(D.walk*2)+.31*re-.21*fi((-Ge.pitch-.58)/.64),O.position.x+=.027*p*Math.cos(D.walk)-.18*re,O.rotation.z+=.032*p*Math.cos(D.walk)+.16*(D.lean||0))}),Fe.visible=!D.knife&&!ve&&!_e&&Se>.59&&!ft&&!D.tank&&!D.air&&!D.dead,Fe.visible&&(Fe.scale.setScalar(xt===7?.32:.124),Fe.position.set(xt===7?0:.113,xt===7?-.267:-.236,xt===7?-2.15:-1.47),Fe.rotation.z=Math.random()*Me),!Hn(ee,D)&&(w.draw(ee.vehicles[D.ride],D.ride>=0&&!ft&&!ve,ht,r.aspect),i.clear(),i.render(s,r),i.clearDepth(),i.render(o,a))}return{event:Vt,draw:at,dispose(){removeEventListener("resize",Wt),c.shadow.dispose(),w.dispose(),ye.dispose(),Te.dispose(),z.dispose(),F.dispose();for(let ee of[s,o])ee.traverse(ke=>{ke.geometry&&![...gc.values()].includes(ke.geometry)&&ke.geometry.dispose(),ke.material&&(ke.material.map?.dispose(),ke.material.dispose())});u.userData.surfaces.dispose(),ir.clear(),i.renderLists.dispose()}}}function B_(n){let e=Ye(n),t=Ye(e);bt(t,hn,0,1.96,0,.98,1.12,.72),bt(t,10206933,0,1.92,-.24,.76,.86,.57),bt(t,hn,0,2.84,-.23,.74,.74,.66),bt(t,2639713,0,2.88,-.71,.53,.42,.28),bt(t,ue,0,2.66,-.85,.37,.23,.16);for(let i of[-1,1]){bt(t,Qe,i*.227,2.97,-.957,.116,.054,.049,0,0,i*.28),ea(t,Zt,i*.68,3.41,-.1,.18,.78,.18,0,0,-i*.54),ea(t,hn,i*.198,2.69,-1,.076,.21,.071,Me),bt(t,hn,i*.222,3.12,-.91,.292,.078,.106,0,0,i*.22);let s=Ye(e,i*.85,2.41,-.07),r=Ye(e,i*.45,1.13,0);bt(s,hn,.18*i,-.33,0,.47,.72,.47,0,0,i*.34),bt(s,hn,.29*i,-.98,-.21,.45,.59,.47,.3),bt(s,4350329,.28*i,-1.4,-.36,.32,.32,.37);for(let o=0;o<4;o++)un(s,"peak",hn,i*.56,-.41-o*.24,-.1,.19,.52,.26,0,0,Me+i*.36);bt(r,Zt,0,-.38,0,.36,.7,.38),bt(r,4809337,0,-.92,-.14,.4,.24,.53),Nt(r),Nt(s),e["arm"+i]=s,e["leg"+i]=r}return Nt(t),e}function G_(n,e,t,i){let s=n.doors.map(x=>{let y=Ye(e,x.x,x.base,x.z);x.d>x.w&&(y.rotation.y=Me/2),W(y,2704216,0,1.5,0,4,3,.46);for(let m of[-1,1]){for(let g=0;g<10;g++)W(y,be,0,.14+.29*g,m*.24,3.92,.21,.06);W(y,ut,0,1.53,m*.28,3.97,.46,.09);for(let g=-1;g<=1;g++)W(y,Zt,g*.54,1.54,m*.34,.21,.45,.05,0,0,-.36);W(y,ue,1.36*m,1.52,m*.34,.44,.76,.09),W(y,Qe,1.36*m,1.68,m*.41,.29,.21,.07)}return Nt(y).castShadow=!1,y}),r=n.caves[1];for(let x of[-1,1]){let y=Ye(e,r.x,4.98,r.z+x*(r.d+.3));W(y,ue,0,0,0,2.44,1.71,.26);for(let m of[-1,1])W(y,Qe,m*.27,.28,0,.14,.8,.34,0,0,-m*.76),ea(y,hn,m*.9,.47,0,.19,1.42,.21,0,0,-m*.32);W(y,Qe,0,-.35,0,.14,.77,.34),Nt(y)}let o=B_(e),a=Ye(e);Xe(a,16760631,0,0,0,.29,.28,.29,0,0,Me/2),W(a,16762188,0,.11,-.41,.26,.18,.53),W(a,ue,0,.21,-.32,.16,.02,.16),yc(a,Qe,0,0,.34,.27,.27,.27,0,Me/2);let l=yc(a,Qe,0,0,0,1.24,1.24,.38,Me/2),c=new qt({color:16733975,fog:!1}),h=new qt({color:12972285,transparent:!0,opacity:.115,depthWrite:!1}),f=new qt({transparent:!0,opacity:.31,depthWrite:!1});f.onBeforeCompile=x=>{x.vertexShader=`varying vec3 panel;
`+x.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
panel=position;`),x.fragmentShader=`varying vec3 panel;
`+x.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
   vec2 p=floor((panel.xy+panel.z*vec2(.57,.72))*23.)*.72;
   float m=sin(p.x+sin(p.y*1.7))+cos(p.y+cos(p.x*2.));
   diffuseColor.rgb=m<-.93?vec3(.16,.24,.32):m<.36?vec3(.47,.61,.71):vec3(.85,.93,.99);`)};let u=Xe(e,ut,0,0,0,.044,5.35,.044);function d(x,y){x.special!==y&&(x.special=y,x.traverse(m=>{m.isMesh&&(m.normalMat??(m.normalMat=m.material),m.material=y||m.normalMat)}))}return(x,y,m,g)=>{let S=x.whistle;if(a.visible=S.owner===-1,a.visible&&(a.position.set(S.x,S.y+1.22+.13*Math.sin(x.time*3),S.z),a.rotation.y=x.time*1.8,l.rotation.x=Me/2+.3*Math.sin(x.time*3)),s.forEach((_,b)=>{_.position.y+=(x.doors[b].base+(x.doors[b].open?3.05:0)-_.position.y)*Math.min(1,g*18),_.visible=!x.doors[b].broken&&_.position.y<x.doors[b].base+2.94}),o.visible=!!x.yeti,x.yeti){let _=x.yeti,b=_.fall?1.15-_.fall:0,p=fi(b/.74);o.position.set(_.x,_.y+.057*Math.sin(_.walk*2)+.65*p,_.z),o.rotation.set(p*1.48+_.hit*.63,-_.yaw,.13*p,"YXZ"),o.scale.setScalar(1-fi((b-.78)/.37));for(let v of[-1,1])o["leg"+v].rotation.x=v*.62*Math.sin(_.walk),o["arm"+v].rotation.x=_.swing?1.3+1.23*Math.sin(Me*(1-_.swing/.67)):_.cd>.96?1.6*(_.cd-.96)/.29:-v*.62*Math.sin(_.walk)+.32}let M=y.climb?.rope?y.climb:m.climb?.rope?m.climb:null;u.visible=!!M,M&&(u.scale.y=x.roofs[M.n].h+.8,u.position.set(M.x+.41,u.scale.y/2,M.z));let w=Ls(y,m);for(let _ of x.players){let b=!Le(_.i,y.i)&&Ls(y,_);d(t[_.i],y.ir&&!Le(_.i,y.i)?c:b?_.blend>=1?f:h:null)}return d(o,y.ir||x.yeti?.hit>.135?c:null),i.forEach((_,b)=>d(_,y.ir&&(x.vehicles[b].driver>=0||x.vehicles[b].patrol)?c:null)),w}}function V_(n,e,t,i){let s=[],r=[],o=137+t.map*11,a=()=>(o=Math.imul(o,1664525)+1013904223>>>0)/4294967296,l=[5465210,5464950,6649742,4280679,8885930],c=[3178394,2135988,4750230,6527152,3167088],h=[14479615,16121087,13229807,10864863],f=[1981268,2378080,2315633,1060427],u=M=>M[Math.floor(a()*M.length)];function d(M,w,_,b){let p=new nt(b===c?2389401:b===f?1458535:8950426);for(let v of[M,w,_])s.push(...v),r.push(p.r,p.g,p.b)}function x(M,w,_,b,p){a()>.5?(d(M,w,_,p),d(M,_,b,p)):(d(M,w,b,p),d(b,w,_,p))}for(let M of t.caves){let T=function(L){let U=Math.abs(L)/b,C=10+14*(1-U),I=Math.abs(L)<5,z=p-.35+a()*.77,F=(te,le)=>[w+te*v,le,_+L],G=5.58+a()*.25,V=(I?9.26:5.58)+a()*.25;return[F(-G,-1),F(-G,2.3+a()*.8),F(-G+.8+a()*.7,4.72+a()*.4),F(-2,5.55+a()*.4),F(1,5.8+a()*.27),F(V-1.5,4.64+a()*.73),F(V,2.65+a()*.53),F(V,-1),F(z,-3),F(z,4.5+a()*2.2),F(z-1.4,C*.68+a()*2),F(z*.56,C*.86+a()*2.3),F(-1.5+3*a(),C+a()*2),F(-z*.57,C*.81+a()*2),F(-z+1.7,C*.67+a()*2),F(-z,4.5+a()*2.2),F(-z,-3)]},{x:w,z:_,d:b,w:p,j:v}=M,E=[-b,-b+1.6,-b+4,-10,-7,-5.1,-4.9,-2,1,3,4.9,5.1,8,11,b-3,b-1.3,b],A;for(let L of E){let U=T(L);if(A)for(let C=0;C<16;C++){let I=C<7?C===0||C===6?c:f:C>=10&&C<=13?h:l;x(A[C],A[C+1],U[C+1],U[C],I)}if(Math.abs(L)===b){let C=Math.sign(L);for(let[I,z,F,G,V]of[[0,1,15,16,l],[1,2,14,15,c],[2,3,13,14,c],[3,4,12,13,c],[4,5,11,12,c],[5,6,10,11,c],[6,7,8,9,l]])x(U[I],U[z],U[F],U[G],V);d(U[6],U[9],U[10],c);for(let I=-4;I<=4;I+=.57){let z=.34+a()*1.04;un(e,"peak",9366271,w+I,5.76-.044*I*I-z*.48,_+L,.17,z,.15,Me)}for(let I of[-1,1]){W(e,ue,w+I*5.01,1.14,_+L+C*.54,.22,2.4,.22),W(e,ut,w+I*5.01,.92,_+L+C*.54,.246,.26,.25),W(e,4648959,w+I*5.01,2.11,_+L+C*.54,.3,.86,.31);for(let z=0;z<4;z++)un(e,"puff",hn,w+I*(6.5+z*1.89),.18,_+L+C*.34,1.8,.41+a()*.6,1.2);for(let z=0;z<3;z++)un(e,"puff",hn,w+I*(1+z*2.55),U[12+I*z][1]-.47,_+L,2.3,.7,1.5)}}A=U}for(let L of[-1,1]){let U=w+L*4.25,C=_+L*b*.48;W(e,3297386,U,1.13,C,2.87,2.28,3.72);for(let I=0;I<6;I++)un(e,"puff",u(c),U+a()*.64-.32,1.13+a()*.53,C+a()-.5,1.62,1.55,1.96,a()*.25,a()*.33);un(e,"puff",9620447,U,2.54,C,1.42,.4,1.72,0,.09);for(let I of[-b+5.8,-3.1,2.1,b-4.1]){let z=Math.abs(I)<5&&L===v?9:5.33;for(let F=0;F<4;F++){let G=.54+a()*1.96;un(e,"peak",F%2?5693167:4687295,w+L*(z-.28),G*.38,_+I+F*.35,.29,G,.29,0,.3,L*.23)}}for(let I=0;I<7;I++)W(e,6351610,w+L*2.1,.018,_+(I-3)*b*.28,.13,.025,.77)}}let y=new Bt;y.setAttribute("position",new mt(s,3)),y.setAttribute("color",new mt(r,3));let m=cu(y);m.computeVertexNormals();let g=new Qn({side:sn,vertexColors:!0});i(g,"ridge");let S=new Dt(m,g);S.castShadow=S.receiveShadow=!0,n.add(S)}function fi(n){return n=ze(n,0,1),n*n*(3-2*n)}function H_(n){let t=new Float32Array(660),i=new Float32Array(660);t.fill(-999);let s=new Bt;s.setAttribute("position",new nn(t,3)),s.setAttribute("color",new nn(i,3));let r=new Di(s,new Ms({vertexColors:!0,size:.16,transparent:!0,opacity:.93,depthWrite:!1}));r.frustumCulled=!1,n.add(r);let o=0,a=Array.from({length:220},()=>({t:0}));function l(M,w,_,b,p,v,T=0){for(let E=0;E<b;E++){let A=o++%220,L=a[A],U=Math.random()*Me*2,C=p*(.27+.73*Math.random());t.set([M,w,_],3*A),L.x=Math.sin(U)*C,L.z=Math.cos(U)*C,L.y=(Math.random()-.1)*p,L.t=v===3?.42:v===2?.18:.32+Math.random()*.41,L.g=v===3?-1:12,v===5&&(L.x=L.x*.45-Math.sin(T)*C,L.z=L.z*.45+Math.cos(T)*C,L.y=1.2+Math.random()*2.3,L.t=.21+Math.random()*.23,L.g=17),i.set(v===5?[E%3?.56:.24,.002,.009]:v===4?[.05,.8,1]:v===3?[.7,.79,.9]:v===0?[.74,1,1]:E%3?[1,.43,.04]:[1,1,.68],3*A)}}let c=new Bt,h=new Float32Array(60),f=new Float32Array(20);c.setAttribute("position",new nn(h,3)),c.setAttribute("power",new nn(f,1));let u=new Di(c,new dn({blending:ns,transparent:!0,depthWrite:!1,vertexShader:`attribute float power;varying float strength;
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
   }`}));u.frustumCulled=!1,u.visible=!1,n.add(u);let d=0;function x(M,w,_,b){h.set([M,w,_],d*3),f[d++]=b,c.attributes.position.needsUpdate=c.attributes.power.needsUpdate=!0,c.setDrawRange(0,d),u.visible=!0}let y=Array.from({length:6},()=>bt(n,Qe,0,0,0,.31,.31,.31)),m=Array.from({length:6},()=>{let M=Ye(n);Xe(M,ue,0,0,0,.2,1.96,.2),ea(M,ut,0,-1.24,0,.21,.58,.21,Math.PI),Xe(M,Qe,0,.76,0,.215,.18,.215),ea(M,Qe,0,2.6,0,.17,3.2,.17);for(let w=0;w<2;w++)W(M,be,0,.78,0,.85,.46,.065,0,w*Math.PI/2);return Nt(M),M}),g=Array.from({length:12},()=>{let M=new Dt(new qs(.92,1,40),new qt({color:16740898,transparent:!0,depthWrite:!1,side:sn}));return n.add(M),M.rotation.x=-Math.PI/2,M}),S=[0,1].map(()=>{let M=Ye(n),w=new Dt(new Ys(qn,qn,43,60,1,!0),new qt({transparent:!0,depthWrite:!1,side:sn,color:7724799}));M.add(w),w.position.y=18;let _=yc(M,Qe,0,.56,0,1,1,1,Me/2);_.geometry=new Or(qn,.11,5,72);let b=new Bt,p=new Float32Array(5400);for(let T=0;T<p.length;T+=3){let E=Math.random()*Me*2,A=Math.sqrt(Math.random())*qn;p[T]=A*Math.sin(E),p[T+1]=Math.random()*44-4,p[T+2]=A*Math.cos(E)}b.setAttribute("position",new nn(p,3));let v=new Di(b,new Ms({color:12516095,size:.31,transparent:!0,depthWrite:!1}));return M.add(v),{root:M,squall:v,band:w,rim:_,points:p}});return{spray:l,flare:x,draw(M,w){d=0,u.visible=!1;let _=0,b=0;for(let p of M.barrages)for(let v of p.shots){let T=v.at-M.time;if(T<=0)continue;let E=g[b++];if(E.visible=!0,E.position.set(v.x,v.y+.09,v.z),E.scale.setScalar(Math.max(.8,Math.min(3,T*2.4))),E.material.opacity=.56+.27*Math.sin(T*9),T>1.12)continue;let A=m[_++],L=p.i?-1:1;A.visible=!0,A.position.set(v.x+T*12*L,v.y+1.3+T*58,v.z+T*8),A.rotation.set(.137,0,-L*.204),l(A.position.x,A.position.y+2,A.position.z,3,1.3,3)}for(;_<m.length;_++)m[_].visible=!1;for(;b<g.length;b++)g[b].visible=!1;y.forEach((p,v)=>{let T=M.rockets[v];p.visible=!!T,T&&(p.position.set(T.x,T.y,T.z),l(T.x,T.y,T.z,4,1.25,3))}),S.forEach(({root:p,squall:v,band:T,rim:E,points:A},L)=>{let U=M.storms[L];if(p.visible=!!U,!U)return;p.position.set(U.x,U.y,U.z);let C=U.timer>0?.18:.95,I=fi((U.timer+4)/.54);E.position.y=.53+.3*Math.sin(M.time*7),T.material.opacity=(C*.58+.035*Math.sin(M.time*9))*I,v.rotation.y+=w*(.62+C*2.5),v.material.opacity=C*I;for(let z=1;z<A.length;z+=3)A[z]-=w*(8+C*37),A[z]<-4&&(A[z]+=44);v.geometry.attributes.position.needsUpdate=!0}),a.forEach((p,v)=>{p.t<=0||(p.t-=w,p.y-=w*p.g,t[v*3]+=p.x*w,t[v*3+1]+=p.y*w,t[v*3+2]+=p.z*w,p.t<=0&&(t[v*3+1]=-999))}),s.attributes.position.needsUpdate=s.attributes.color.needsUpdate=!0}}}var du=Tp(),J=n=>document.getElementById(n),fn=0,as=0,ge=0,_t,rn=!1,Fn=!1,Sn=!1,k,or,ni=!1,vc,sa=0,rr=0,pu=0,Mc=0,Oi=0,io=0,ta=0,Jp=0,jp,ro=!0,xn,na,ii,uu,di=0;function wc(n,e){try{return e!==void 0&&localStorage.setItem("whiteout-"+n,String(e)),localStorage.getItem("whiteout-"+n)}catch{return null}}var Us=Number(wc("level"))||0;no[Us]||(Us=0);function Qp(){return St("difficulty","Bot difficulty <span>"+no[Us].name+" &nbsp; \u203A</span>","difficulty")}function em(){Us=(Us+1)%no.length,wc("level",Us)}var Vi=!1,mu=0,ra=Ip(),Ti=!1,aa=()=>Fn&&!Sn&&!Vi&&!Ti;function Gi(n){let e=J("network");if(!n){Vi&&(Jn.clear(),rr=sa=0,vc=performance.now()),Vi=!1,e.hidden=!0;return}if(Vi&&J("netTitle").textContent===n)return;ar(),Vi=!0,Jn.clear(),ii&&(ii.gain.value=0),document.exitPointerLock?.(),e.hidden=!1,J("netTitle").textContent=n;let t=!ge&&_t?.url;J("netHint").textContent=ge?"Keep both game tabs in front. The host must keep this room open.":(Fn?"Your score and positions are saved in this tab. ":"")+"Keep this tab open. Your friend can reopen the original invite and tap Join match.",J("netAction").hidden=!ge&&!t,J("netAction").textContent=ge?"Retry connection":"Copy same invite",J("netAction").onclick=async()=>{if(ge){location.reload();return}if(_t)try{await navigator.clipboard.writeText(_t.url),J("netAction").textContent="Copied!"}catch{prompt("Copy this invite",_t.url)}},J("netLeave").onclick=Hi}var Jn=Lp(aa,Ns,Ac,yu),Ie=Jn.state;Qd(Ie,"whiteout",aa,Pt);function tm(n){Ie.rightStick=n,J("touch").classList.toggle("mirror",n)}tm(wc("stick")==="right");function Pt(n){J("notice").textContent=n,clearTimeout(jp),jp=setTimeout(()=>J("notice").textContent="",2600)}function la(){if(!xn){let n=window.AudioContext||window.webkitAudioContext;if(!n)return;xn=new n,uu=xn.createBuffer(1,Math.floor(xn.sampleRate*.55),xn.sampleRate);let e=uu.getChannelData(0);for(let t=0;t<e.length;t++)e[t]=Math.random()*2-1;na=xn.createOscillator(),na.type="triangle",ii=xn.createGain(),ii.gain.value=0,na.connect(ii).connect(xn.destination),na.start()}xn.resume().catch(()=>{})}function ot(n,e,t,i,s=!1){if(!xn||!ro)return;let r=xn.currentTime,o=xn.createGain(),a=s?xn.createBufferSource():xn.createOscillator();if(s){a.buffer=uu;let l=xn.createBiquadFilter();l.frequency.value=n,l.frequency.exponentialRampToValueAtTime(e,r+t),a.connect(l).connect(o)}else a.frequency.value=n,a.frequency.exponentialRampToValueAtTime(e,r+t),a.connect(o);o.gain.value=i,o.gain.exponentialRampToValueAtTime(1e-4,r+t),o.connect(xn.destination),a.start(),a.stop(r+t)}function nm(){ro=!ro,J("audio").textContent="Sound "+(ro?"on":"off"),ot(800,300,.1,.12)}function St(n,e,t=""){return'<button id="'+n+'" class="'+t+'">'+e+"</button>"}function zs(n,e,t){J("veil").hidden=!1,J("panel").innerHTML="<small>Whiteout &nbsp; / &nbsp; Adult Mode</small><h3>"+n+"</h3>"+e,J("panel").scrollTop=0;for(let[i,s]of Object.entries(t))J(i)&&(J(i).onclick=()=>{la(),s()})}function Hi(){ar(),du(xn,null,0),Gi(""),Fn=!1,Sn=!1,_t?.close(),_t=null,ge=0,rn=!1,di=0,ii&&(ii.gain.value=0),or?.dispose(),or=null,k=null,Jn.clear(),document.exitPointerLock?.(),J("hud").hidden=J("veil").hidden=!0,J("home").hidden=!1,J("panel").replaceChildren(),history.replaceState(null,"",location.href.split("#")[0])}function gu(n){let e=ge&&location.hash.match(/^#join=([0-9a-f]{32})$/)?.[1];Hi(),e&&history.replaceState(null,"","#join="+e),zs("Match interrupted",'<p id="reason"></p>'+(e?St("retry","Retry same invite","hot"):"")+St("okay","Main menu",e?"flat":"hot"),{retry:()=>sm(e),okay:Hi}),J("reason").textContent=n}function im(n=Hi){zs("Field manual","<p><b>Air support \xB7 0</b> Pick a patrol centre on the map. A pilot flies your team\u2019s available helicopter there for 30 seconds. It fires in short bursts at exposed opponents. Cover and the launcher counter it. The team can call again after 90 seconds once the helicopter is available. Reinforce (U) still drops three paratroopers.</p><p><b>Demolition \xB7 X</b> Centre artillery on W armories or numbered watch houses. Cracks spread with each hit. Leave before collapse, including if you\u2019re on the roof. The building resets after the respawn delay once clear.</p><p><b>Sniping</b> Choose Lynx 6. Tap Aim or Z, then switch between Thermal and Optical with I or the onscreen button. Find a blue Polar scope on the top floor of either building marked 3. Use Take or E. Zoom switches between 6\xD7 and 16\xD7 with O while aiming. The scope is lost on death. Lynx rounds take time to travel. Lead moving targets at long range.</p><p><b>Covert \xB7 9</b> Equip Knife and move behind an opponent. Fire inside 2.45 m for a silent rear takedown. Other strikes deal 44 damage. Scans and thermal optics can expose you. Tap Rifle or press 9 again to switch back.</p><p><b>Signal flare \xB7 8</b> Aim to mark a location for your team for 12 seconds. The impact deals 28 damage within 4.5 m. The flare recharges in 25 seconds.</p><p><b>Jump \xB7 Space</b> Walk near an edge or window to jump down or vault out. Use E or Climb roof by a watch house wall. A gold ladder marks the top-floor hatch.</p><p><b>Field medicine</b> Wounds leave brief marks. Injured troops seek cover and the medic prioritizes casualties.</p><p><b>Winter patrol</b> You have 125 HP. After 13 seconds without damage, recover 3 HP per second. A field kit heals immediately. A Lynx 6 headshot drops a player on foot even with armour. Spawn shields still protect you.</p><p><b>Damage per body hit</b> Vektor 22 \xB7 Lynx 96 \xB7 Mistral 15 \xB7 Ridge 16 per pellet \xB7 Aurora 51 \xB7 Tempest 20 \xB7 Atlas 79.</p><p><b>Watch houses \xB7 2 and 3</b> The number on the map shows the floors. Open the striped door and follow the gold chevrons up the stairs. Cross the landing to the next flight. Crouch below a window for cover. These houses are reinforced.</p><p><b>Frost vs Ember</b> One host and up to five guests. The lobby alternates teams. Mint diamonds mark teammates and friendly fire is off. Extended matches go to 12 eliminations or 90 seconds at A. Quick matches go to 7 or 60 seconds. Stand inside A on foot to score. Both teams inside stops the clock. Vehicles and reinforcements cannot capture. Voice is team-only with three or more players. In a duel both players can talk. Switch maps in the match setup. Follow the blue cave symbols on your map to find tunnels through the mountains. Each has two exits and a field kit. Try Relaxed in solo training for a slower opponent.</p><p><b>Armories \xB7 W on map</b> Each teal-striped building has two sliding doors. Use E or tap the prompt to open or close. Stand to shoot through the windows, crouch to hide. A green kit behind the partition heals you. Take the Aurora 18 marksman rifle or Tempest 60 machine gun from the blue case. Tap ammo to cycle back to your loot after the shotgun. Your original class skill stays with you. Weapon cases restock in 30 seconds.</p><p><b>Demolition</b> A planted C4, two direct tank shells or eight Atlas hits bring down an armory. Grenades and artillery also damage it. The roof and walls rebuild once the rubble is clear. Climbable bunkers and towers are reinforced.</p><p><b>Atlas 12 \xB7 G on map</b> Look left of spawn near the sled or in the inner bunkers for the gold case. Take it with E, then use Y or Mount to brace it. Fire either button. Press Y or Pack before moving. You can carry it up ladders. Cases restock in 45 seconds.</p><p><b>Flares \xB7 B</b> Each helicopter carries one set until it is destroyed and rebuilt. Tap Flares on a missile warning to divert incoming rockets and break locks for 3 seconds.</p><p><b>View \xB7 K</b> Switch between first and third person. Aim to use your sights. Hold comma or period to lean around a corner. L toggles prone for a steady shot. On touch, tap 1P or 3P, the lean arrows or Prone. Tap again to cancel.</p><p><b>WASD</b> move \xB7 Shift sprint \xB7 C crouch \xB7 T map \xB7 M voice \xB7 P menu. Click to aim with your mouse. Left click or F fires. Right click or Z zooms. R reloads.</p><p><b>E</b> operates striped bunker doors, orange ladders and vehicles. E also returns you to the ladder from a roof. The helicopter climbs automatically. Exit over open ground.</p><p><b>1\u20134</b> switch weapon. B uses its skill. Rifle rushes, sniper rappels within 12 m of a bunker, tower or crane, SMG camouflages until hit or firing, shotgun grants armour. I or IR activates infrared for 9 seconds. Spot warm targets and devices, plus enemy boot prints within 36 m. Yellow prints cool to red, then fade after 10 seconds. Walls and active whiteouts block the view.</p><p><b>Climb \xB7 E</b> Walk within 6 m of a bunker, signal tower (\u271B) or orange crane (C). Tap Climb once. You automatically line up and go up. Tap Descend anywhere on top. The Lynx extends the range to 12 m with B or Rappel, even beside a door. Try the practice button in the solo pause menu.</p><p><b>Drift Terminal \xB7 C</b> The four orange cranes have ladders on both sides and a guarded platform above the cab. Crouch behind the ledge and stand to shoot. The signal towers on all three maps work the same way.</p><p><b>Lynx 6 \xB7 Snow camo</b> Stand still outdoors or on a snowy roof for 1.25 seconds. Your rifle turns white. Stay scoped to watch the approaches. Movement, reloading, firing or damage breaks cover. Enemies within 6 m, infrared and tracking beacons can spot you.</p><p><b>Grenade \xB7 6</b> Throw along your aim. Aim higher for distance. It explodes on contact with a rival or vehicle, or after 1.8s. A wall can shield you from the blast.</p><p><b>C4 \xB7 7</b> Face a tank, helicopter or sled and throw from close range. Check for the vehicle name on Detonate. Tap again or press 7 to destroy it, even after it moves. You can also stick C4 to the ground or a wall and wait for a rival. Charges disappear when you die. Green + restores your two grenades and one C4.</p><p><b>G or Kit</b> cycles devices. Use Q or tap the device name to place one at your feet. Devices arm in 1.2s and last up to 75s. Only you see the blue diamond. Rivals can spot the small device on the ground, find it with IR or shoot it. Green + refills your kit and health.</p><p><b>Arc snare</b> Within 3.6 m, deals 58 damage before armour and slows for 3.2s. Place it beyond a doorway.<br><b>Tracker beacon</b> Within 9 m, deals 12 damage and reveals the enemy on your map for 9s.<br><b>Ice trap</b> Deals 24 damage and freezes movement for 3s within 3.6 m.<br><b>Echo decoy</b> Mimics gunfire on enemy radar with a red dot every 3s. Place it and move away. It can distract the solo bot.<br><b>Door charge</b> Rig a closed striped door for 70 damage. Leave by the other exit.</p><p><b>Voice chat</b> To opt in, tap Mic off or press M and allow microphone access. Speak in turn. You shows your input and the second meter shows incoming audio. Tap Enable audio if prompted. Tap Voice live or press M to mute. After a reconnect, both players must opt in again.</p><p><b>Polar bear</b> A roaming bear occasionally leaves a cave. Gunfire draws it toward either team. Its swipe slows and takes up to 15 HP, but cannot eliminate you. Shoot to scare it away or climb to safety.</p><p><b>Secret whistle</b> Search the outer valley or ridge. A gold star appears nearby. Walk over the whistle, then press H to send the Abominable Snowman after your rival. It emerges from the gold Y cave every time. Shoot it for 120 damage or sidestep its raised arms.</p><p><b>Blink \xB7 J</b> On foot, tap Blink or press J to teleport up to 24 metres in your movement direction. Stand still to jump forward. If blocked, it searches nearby for a clear landing. It clears ice and snares, works in a whiteout and leaves a brief blue trail. Recharges in 30 seconds.</p><p><b>Armour</b> The tank is on the T pad to the left of spawn, past the sled. Board using E or Ride. Aim to steer, zoom with Z or Aim, and fire the main gun with either Fire button. Tank hull 480 HP, helicopter 320, sled 100. Hull absorbs damage first. Destruction eliminates the driver. Pad timers are 60, 45 and 30 seconds respectively, independent of respawns.</p><p><b>Reinforce \xB7 U</b> Tap the map to select a drop zone for three allies. They have 110 HP each and serve for 80 seconds. Only player eliminations score. Tap Orders or U again. Cover holds a point. Attack sends the rifleman and flanker forward. Pick the position on the map. Protect escorts you. Medic calls the green cross to you for 14 HP per second after 1.5 seconds out of fire. Stay close and on foot. The medic also seeks injured teammates. The team shares a 90-second cooldown.</p><p><b>Napalm \xB7 N</b> Earn a charge at four eliminations in a row. Draw up to 60 m on the map with your finger or mouse. Tap for a straight 34 m line. After 2.4 seconds it burns for 9 seconds. Escape sideways, use Blink or take shelter. Try it in the solo pause menu.</p><p><b>Artillery \xB7 X</b> Each player starts with six missiles in one salvo. Tap Artillery or press X for a snapshot of the opponent. Drag the orange circle to aim or use the arrow keys. Tap Fire 6 missiles or press Enter. The match keeps running. Your marker refreshes on reopening after 15s. The first missile lands 3.2s after launch. Move out of the circle or shelter in a bunker or cave. Artillery recharges in 75s per team.</p><p><b>Blizzard strike \xB7 V</b> Earn a strike every three eliminations in a row. One charge can be saved through a respawn. Press V or tap Blizzard to mark the enemy\u2019s current location. The storm hits after 3 seconds and follows anyone caught for up to 2 seconds. It blinds the target for up to 4 seconds, including infrared and radar. Try the escape drill in the solo pause menu. Leave the 16 m circle or get under a bunker or cave roof.</p><p><b>Frostbite \xB7 5</b> On foot, press 5 or tap Launcher when the helicopter takes off. Keep it in the crosshairs and hold Fire through lock. Two direct hits bring down a fresh helicopter. Press 5 again to switch back. If you\u2019re flying, break sight behind a peak or land over clear snow with E.</p><p><b>Touch</b> Hold either Fire button and drag to aim. In the pause menu, tap Move stick to change sides. With the stick on the right, drag left to look. Tap the weapon to switch and Kit to change devices. Tap the device to deploy it. Use handles doors, loot, ladders and vehicles.</p>"+St("back","Back","hot"),{back:n})}function ki(){let n=gn.slice(0,4).map((i,s)=>St("gun"+s,i.name,as===s?"selected":"")),e={back:Hi,difficulty:()=>{em(),ki()},go:()=>rn?oa():W_()},t="";ge?t="<p>"+si[fn]+" \xB7 "+Ic[fn]+"</p>":t='<small>Choose map &nbsp; \xB7 &nbsp; 400 \xD7 176 m</small><div class="mapGrid">'+si.map((s,r)=>(e["pick"+r]=()=>{fn=r,ki()},'<button id="pick'+r+'" class="sector '+(fn===r?"selected":"")+'" aria-pressed="'+(fn===r)+'"><canvas aria-hidden="true" width="400" height="176" id="sector'+r+'"></canvas><b>'+s+"</b></button>")).join("")+'</div><p class="sectorDesc">'+Ic[fn]+"</p>";for(let i=0;i<4;i++)e["gun"+i]=()=>{as=i,ki()};ge||(t+='<div class="row rules">'+St("kills","Eliminations",Cn?"":"selected")+St("hold","Hold centre",Cn?"selected":"")+"</div>",t+='<div class="row rules">'+St("quick","Quick \xB7 "+(Cn?"60s":"7 KO"),Wn?"":"selected")+St("extended","Extended \xB7 "+(Cn?"90s":"12 KO"),Wn?"selected":"")+"</div>",e.quick=()=>{Wn=!1,ki()},e.extended=()=>{Wn=!0,ki()},e.kills=()=>{Cn=!1,ki()},e.hold=()=>{Cn=!0,ki()}),t+='<p class="brief">'+(Cn?"Hold the centre on foot for "+(Wn?90:60)+" seconds total. Both teams inside stops the clock.":"First team to "+(Wn?12:7)+" eliminations wins. Shooting reinforcements earns no points.")+"</p>",ge&&(e.go=()=>{_t.send({type:"ready",gun:as}),xu("Ready","Waiting for the host to start.")}),zs(ge?"Join match":rn?"Solo training":"Private match",t+(rn?Qp():"")+'<small>Starting weapon</small><div class="row">'+n.slice(0,2).join("")+'</div><div class="row">'+n.slice(2).join("")+'</div><p class="perk"><b>'+gn[as].type+" &nbsp; / &nbsp; "+dc[as]+"</b>"+Mp[as]+"</p>"+St("go",ge?"Ready up":rn?"Deploy":"Create invite","hot")+St("back","Cancel","flat"),e),ge||Pp()}function xu(n,e){zs(n,"<p>"+e+"</p>"+St("cancel","Cancel"),{cancel:Hi})}var Tc=()=>Cn?"Hold the centre \xB7 "+(Wn?90:60)+"s":"Eliminations \xB7 First to "+(Wn?12:7),Wn=!0,Cn=!1,so=new Map,Bi=[],wi=[],bc=[],ia=0;function _c(){let n=[...so].sort((s,r)=>s[0]-r[0]),e=n.length&&n.every(([,s])=>s!=null),t=(s,r)=>'<div class="seat '+(s%2?"ember":"")+'"><b>'+ur(s)+"</b><span>"+(s===0?"Host":r==null?"Choosing\u2026":"Ready")+"</span></div>",i=[t(0,as),...n.map(([,s],r)=>t(r+1,s))].join("");zs("Squad lobby","<p>"+si[fn]+" \xB7 "+Tc()+'</p><div class="lineup">'+i+"</div><p>"+(n.length+1)+' / 6 players \xB7 Share this link with up to five friends. Keep this tab open. Teams alternate as players join.</p><input readonly aria-label="Private invite"><div class="row">'+St("copy","Copy link","selected")+(navigator.share?St("share","Share"):"")+"</div>"+St("start",e?"Start match":"Waiting for players\u2026","hot")+St("cancel","Cancel","flat"),{cancel:Hi,copy:async()=>{try{await navigator.clipboard.writeText(_t.url),Pt("Invite copied")}catch{document.querySelector("input").select(),Pt("Copy the selected link")}},share:()=>navigator.share({title:"Whiteout",url:_t.url}).catch(()=>{}),start:()=>{e&&(Bi=[as,...n.map(([,s])=>s)],_t.lock(),oa())}}),J("start").disabled=!e,document.querySelector("input").value=_t.url}function W_(){so.clear(),xu("Private room","Creating invite\u2026"),_t=au(null,_c,lm,gu,Pt,Gi)}function sm(n){ge=1,xu("Connecting","Looking for your host\u2026"),_t=au(n,()=>{},lm,gu,Pt,Gi)}var rm=["knife","power","patrol","jump","signal","directive","mount","frag","plastic","command","change","swap","reload","use","select","skill","infra","call","launch","blink","blizzard","salvo","drop","burn"];function om(n=!1){let{players:e,vehicles:t,med:i,traps:s,time:r,win:o,whistle:a,yeti:l,storms:c,rockets:h,barrages:f,reloadAt:u,dropAt:d,fires:x}=k,y=n||!_t.modern?k.events:k.events.filter(g=>g.id>mu),m=k.doors.map(g=>g.open?1:0).join("");return{...Uu(k),signals:k.signals,bear:k.bear,control:k.control,clock:k.clock,bombs:k.bombs,players:e,vehicles:t,events:y,med:i,traps:s,time:r,win:o,whistle:a,yeti:l,storms:c,rockets:h,barrages:f,reloadAt:u,dropAt:d,fires:x,squad:k.squad.map(lp),doors:m}}function Kp(n,e){for(let t of["players","vehicles","time","traps","med","win","whistle","yeti","storms","rockets"])k[t]=n[t];if(k.control=n.control,k.clock=n.clock,k.bear=n.bear,k.signals=n.signals||[],k.bombs=n.bombs||[],k.squad=n.squad||[],k.dropAt=n.dropAt||[1/0,1/0],k.fires=n.fires||[],k.barrages=n.barrages||[],k.reloadAt=n.reloadAt||[1/0,1/0],zu(k,n),k.doors.forEach((t,i)=>t.open=!!t.broken||n.doors[i]==="1"),k.events=e||!_t.modern?n.events:k.events.concat(n.events).slice(-48),e){let t=k.players[ge];Jn.clear(),Object.assign(Ie,{yaw:t.yaw,pitch:t.pitch,seq:t.seq,prone:t.prone,low:t.low,flying:t.air}),Mc=t.life,Sc=k.events.at(-1)?.id||0}pu=performance.now()}function am(n,e=!1){_t.send({type:"deploy",round:di,map:fn,hold:Cn,long:Wn,guns:Bi,seat:n,resume:e?om(!0):null},n)}function lm(n,e){if(ge)n.type==="offer"&&si[n.map]&&(fn=n.map,Cn=n.hold,Wn=!!n.long,ki()),n.type==="waiting"&&Gi("Waiting for the other team\u2026"),n.type==="deploy"&&si[n.map]&&(ge=n.seat,Bi=n.guns,Cn=n.hold,Wn=!!n.long,Gi(""),(!n.resume||!Fn||fn!==n.map||di!==n.round)&&(fn=n.map,di=n.round-1,oa()),Fn&&n.resume&&(Kp(n.resume,!0),Pt("Back in the match \xB7 Voice off"))),n.type==="state"&&Fn&&n.round===di&&(Vi&&Gi(""),Kp(n,!1));else{if(n.type==="left"){if(!di){so.delete(e),_c();return}if(!k?.players[e])return;fc(k,e,!0),wi[e]={},Pt(ur(e)+" disconnected"),Fn&&!k.players.some(t=>t.i%2&&!t.off)&&(_t.send({type:"waiting"}),Gi("Waiting for the other team\u2026"));return}if(n.type==="joined"&&(k&&di>0?(fc(k,e,!1),bc[e]=performance.now(),wi[e]={yaw:k.players[e].yaw},rr=0,am(e,!0),k.players.some(t=>t.i%2&&!t.off)&&Gi(""),Fn&&Pt(ur(e)+" rejoined")):(so.set(e,null),_t.send({type:"offer",map:fn,hold:Cn,long:Wn},e),_c())),n.type==="ready"&&!di&&so.has(e)&&Number.isInteger(n.gun)&&n.gun>=0&&n.gun<4&&(so.set(e,n.gun),_c()),Fn&&n.type==="input"&&n.round===di&&k.players[e]&&!k.players[e].off){let t=n.c,i=wi[e];if(!t||!["yaw","pitch","m","s","seq"].every(s=>Number.isFinite(t[s])))return;bc[e]=performance.now();for(let s of["low","prone","zoom","fire","run","touch"])i[s]=!!t[s];for(let s of rm)if(t[s])if(["salvo","burn","drop","directive","patrol"].includes(s)){let r=t[s];if(!ti(r))continue;let o={x:r.x,z:r.z};if(s==="burn"&&(o.line=Rs(r),!o.line.length))continue;if(s==="directive"){if(!Qr.includes(r.job))continue;o.job=r.job}i[s]=o}else i[s]=s==="select"?ze(Math.round(Number(t[s])||1),1,4):!0;Object.assign(i,{lean:ze(Number(t.lean)||0,-1,1),s:ze(t.s,-1,1),m:ze(t.m,-1,1),yaw:t.yaw,pitch:t.pitch,seq:t.seq})}}}function oa(){if(ia=0,mu=0,Jn.clear(),di++,Mc=0,Oi=io=ta=0,J("hud").classList.remove("blinded"),sa=0,rr=0,Sc=0,ni=!1,Object.assign(Ie,{yaw:ge%2?Math.PI:0,pitch:0,seq:0,low:!1}),rn&&(Bi=[as,0]),k=mp(fn,Bi),k.level=Us,k.hold=Cn,k.long=Wn,k.wild=22+Math.random()*23,wi=k.players.map(n=>({yaw:n.yaw})),bc=k.players.map(()=>performance.now()),_t&&!ge)for(let n=1;n<Bi.length;n++)_t.online(n)||fc(k,n,!0);try{or?.dispose(),or=Zp(J("world"),k)}catch(n){console.error(n),or=null,gu("Could not load the 3D scene. Try a browser with WebGL 2.");return}if(Fn=!0,Sn=!1,J("veil").hidden=J("home").hidden=!0,J("hud").hidden=!1,J("panel").replaceChildren(),J("touch").hidden=!Ie.touch,J("mic").hidden=rn,J("zone").textContent=si[fn],J("plot").classList.remove("wide"),J("legend").hidden=!0,J("notice").textContent="",J("marker").style.opacity=0,!ge){if(_t)for(let n=1;n<Bi.length;n++)am(n);Si()}J("goal").textContent=Cn?"HOLD \xB7 "+(Wn?90:60)+"s":"FIRST TO "+(Wn?12:7),J("levels").lastElementChild.textContent=Bi.length>2?"Team":"Friend",J("objective").hidden=!Cn,rn||Pt(ur(ge)+" \xB7 "+Tc()+(Bi.length>2?" \xB7 Team voice":"")),!ge&&_t&&!k.players.some(n=>n.i%2&&!n.off)&&Gi("Waiting for the other team\u2026"),pu=vc=performance.now()}function Si(){Ie.touch||J("world").requestPointerLock?.()?.catch?.(()=>{})}function ar(n=!1){Ti&&(Ti=!1,J("targeting").hidden=!0,Jn.clear(),n&&Si())}function oo(n="salvo"){if(!aa()||k.time<0||k.win>=0)return;let e=k.players[ge],t=In(k,e);if(!(n==="patrol"&&J("patrol").disabled)&&(n==="drop"&&k.squad.some(i=>Le(i.i,ge))&&(n="directive"),!(e.dead||Hn(k,e)||e.climb||n==="salvo"&&k.time<k.reloadAt[ge]||n==="burn"&&!e.napalm||n==="drop"&&k.time<k.dropAt[ge]))){if(n!=="patrol"&&n!=="drop"&&n!=="directive"&&(t.dead||t.shield)){Pt("Wait for the enemy shield to clear");return}ni&&Ac(),Ti=n,Jn.clear(),document.exitPointerLock?.(),ra.open(k,ge,n),ra.tick(k.time),ot(690,1350,.13,.1)}}function cm(){if(!Ti||J("sendStrike").disabled)return;let n=ra.point,e=Ti;ar(!0),Ie[e]=n}J("artillery").onclick=()=>oo();J("patrol").onclick=()=>oo("patrol");J("blade").onclick=()=>{Ie.knife=!0,Ie.zoom=!1};J("power").onclick=()=>Ie.power=!0;J("reinforce").onclick=()=>oo("drop");J("napalm").onclick=()=>oo("burn");J("sendStrike").onclick=cm;J("abort").onclick=()=>ar(!0);addEventListener("keydown",n=>{if(!Ti){let t={Digit0:"patrol",KeyX:"salvo",KeyU:"drop",KeyN:"burn"}[n.code];t&&!n.repeat&&aa()&&(n.preventDefault(),t==="burn"&&!k.players[ge].napalm?Pt("Earn Napalm with 4 eliminations in a row"):oo(t));return}let e={ArrowUp:[0,-2],ArrowDown:[0,2],ArrowRight:[2,0],ArrowLeft:[-2,0]}[n.code];e?(n.preventDefault(),ra.nudge(...e)):!n.repeat&&["Escape","KeyX","KeyP"].includes(n.code)?(n.preventDefault(),ar(!0)):!n.repeat&&n.code==="Enter"&&document.activeElement?.id!=="abort"&&document.activeElement?.id!=="recenter"&&(n.preventDefault(),cm())});function Ac(){!ni&&k&&Hn(k,k.players[ge])||(ni=!ni,fu=0,J("plot").classList.toggle("wide",ni),J("legend").hidden=!ni)}async function yu(){_t&&(la(),_t.voice.state==="Enable audio"?await _t.listen():await _t.toggle())}function Ns(){!Fn||Vi||(Sn=!0,document.exitPointerLock?.(),Jn.clear(),zs(rn?"Paused":"Live match","<p>"+si[fn]+" \xB7 "+Tc()+(rn?"":" \xB7 Match continues while this menu is open")+'</p><div class="lineup">'+k.players.map(n=>'<div class="seat '+(n.i%2?"ember":"")+'"><b>'+ur(n.i)+(n.i===ge?" \xB7 You":"")+"</b><span>"+(n.off?"Away":n.score+" KO")+"</span></div>").join("")+"</div>"+St("resume","Resume","hot")+St("tips","Field manual")+(rn?Qp()+(k.time>=0&&!k.players[0].dead&&!k.players[0].climb&&k.players[0].ride<0&&k.vehicles[1].flares&&!k.vehicles[1].patrol&&!k.vehicles[1].respawn?St("flareDrill","Practice flares"):"")+(!k.players[0].dead&&!k.players[0].climb&&k.players[0].ride<0&&k.time>=0?St("opticDrill","Practice Polar scope")+St("summitDrill","Practice roof jumps")+St("houseDrill","Practice stairs")+St("squadDrill","Practice squad orders")+St("armoryDrill","Practice armory & cannon")+St("climbDrill",fn===1?"Practice crane climb":"Practice tower climb"):"")+(!k.players[0].dead&&!k.players[0].shield&&!k.storms.length&&k.time>=0?St("drill","Blizzard escape drill")+(!k.fires.length&&!k.players[1].dead&&!k.players[1].shield?St("practiceFire","Practice napalm strike"):""):""):"")+St("touchMode","Touch controls "+(Ie.touch?"on":"off"))+(Ie.touch?St("hand","Move stick \xB7 "+(Ie.rightStick?"Right":"Left")+"  \u203A"):"")+(rn?"":St("chat",_t.muted?"Turn mic on":"Turn mic off"))+St("audioMode","Sound "+(ro?"on":"off"))+St("leave","Leave match","flat"),{opticDrill:()=>{let n=k.players[0],e=k.loot.find(t=>t.k===10&&k.halls[t.hall].hp);if(!e)return Pt("Wait for the watch houses to rebuild");e.at=0,Object.assign(n,{x:e.x-1.55,z:e.z,y:e.y,yaw:Math.PI,pitch:-.07,roof:-1,lean:0,mounted:!1,aim:!1,prone:!1,low:!1,leap:null,knife:!1,superScope:!1}),Object.assign(Ie,{yaw:Math.PI,pitch:-.07,low:!1,prone:!1,zoom:!1}),Sn=!1,J("veil").hidden=!0,Si(),Pt("Take the Polar scope \xB7 Aim to switch zoom and thermal")},summitDrill:()=>{let n=k.players[0],e=k.roofs.find(t=>t.hall!=null&&k.halls[t.hall].hp);if(!e)return Pt("Wait for a clear watch house");Object.assign(n,{x:e.x,z:e.z-4,y:e.h,roof:k.roofs.indexOf(e),yaw:0,pitch:-.24,lean:0,mounted:!1,aim:!1,prone:!1,low:!1,leap:null,jumpAt:0,signalAt:0}),Object.assign(Ie,{yaw:0,pitch:-.24,low:!1,prone:!1,zoom:!1}),Sn=!1,J("veil").hidden=!0,Si(),Pt("Jump down \xB7 Walk to the side wall to climb back")},houseDrill:()=>{let n=k.players[0],e=k.halls[0];Object.assign(n,{x:e.x+4,z:e.z+4.63,y:0,yaw:0,pitch:.22,roof:-1,leap:null,lean:0,mounted:!1,aim:!1,prone:!1,low:!1}),Object.assign(Ie,{yaw:0,pitch:.22,low:!1,prone:!1,zoom:!1}),Sn=!1,J("veil").hidden=!0,Si(),Pt("Walk up \xB7 Cross left on the landing for floor 3")},squadDrill:()=>{let n=k.players[0];k.squad=[],k.dropAt[0]=0,Object.assign(n,{x:0,z:186,y:0,yaw:0,pitch:.05,roof:-1,leap:null,lean:0,mounted:!1,aim:!1,prone:!1,low:!1,hp:42,last:k.time}),Object.assign(Ie,{yaw:0,pitch:.05,low:!1,prone:!1,zoom:!1,drop:{x:0,z:175}}),Sn=!1,J("veil").hidden=!0,Si(),Pt("Tap Orders or U to direct your squad")},armoryDrill:()=>{let n=k.players[0],e=k.huts.find(t=>t.hp&&t.j===1);if(!rn||!e)return Pt("Wait for an armory to rebuild");Object.assign(n,{x:e.x,z:e.z+e.d+2.25,y:0,yaw:0,pitch:-.04,roof:-1,leap:null,low:!1,prone:!1,lean:0,mounted:!1,cannon:!0,launcher:!1,shield:0,aim:!1,reload:0,charges:1}),n.clips[7]=gn[7].cap,Object.assign(Ie,{yaw:0,pitch:-.04,low:!1,prone:!1,zoom:!1}),Sn=!1,J("veil").hidden=!0,Si(),Pt("Atlas packed \xB7 Open the door or mount and fire")},flareDrill:()=>{if(!rn)return;let n=k.players[0],e=k.vehicles[1];!e.flares||e.respawn||e.patrol||e.driver>=0||(Object.assign(e,{driver:0,y:30,speed:0,yaw:0}),Object.assign(n,{x:e.x,z:e.z,y:30,air:!0,tank:!1,ride:1,flight:k.time,roof:-1,leap:null,mounted:!1,launcher:!1,lock:0,shield:0,aim:!1,prone:!1,low:!1,lean:0,reload:0}),Object.assign(Ie,{yaw:0,pitch:-.2,low:!1,prone:!1,zoom:!1}),k.rockets.push({i:1,target:0,ride:1,flight:n.flight,x:e.x,z:e.z-186,y:32,life:5}),Sn=!1,J("veil").hidden=!0,Si(),Pt(Ie.touch?"Tap Flares now":"B \xB7 Release flares now"))},climbDrill:()=>{if(!rn)return;let n=k.players[0],e=k.roofs.find(r=>fn===1?r.crane:r.tower);if(!e||n.ride>=0||n.dead||n.climb)return;let t=e.crane?e.x:e.lx-3,i=e.crane?e.z+7:e.z,s=Math.atan2(e.x-t,i-e.z);Object.assign(n,{x:t,z:i,y:tt(t,i,k.map),mounted:!1,roof:-1,leap:null,yaw:s,pitch:.38,aim:!1,low:!1,lean:0,prone:!1}),Object.assign(Ie,{yaw:s,pitch:.38,low:!1,prone:!1,zoom:!1}),Sn=!1,J("veil").hidden=!0,Si(),Pt(Ie.touch?"Tap Climb once \xB7 No need to aim":"Press E once \xB7 No need to aim")},practiceFire:()=>{rn&&(k.players[0].napalm=!0,Sn=!1,J("veil").hidden=!0,oo("burn"))},drill:()=>{let n=k.players[0];k.storms.push({i:1,x:n.x,z:n.z,y:tt(n.x,n.z,k.map),timer:3,pulses:0}),ot(410,970,.34,.16),Sn=!1,J("veil").hidden=!0,Si()},difficulty:()=>{em(),k.level=Us,k.lock=null,Ns()},hand:()=>{tm(!Ie.rightStick),wc("stick",Ie.rightStick?"right":"left"),Ns()},resume:()=>{Sn=!1,J("veil").hidden=!0,Si()},leave:Hi,tips:()=>im(Ns),touchMode:()=>{Ie.touch=!Ie.touch,J("touch").hidden=!Ie.touch,Ns()},chat:async()=>{await yu(),Sn&&Fn&&Ns()},audioMode:()=>{nm(),Ns()}}))}function X_(){ar(),_t&&!_t.muted&&_t.toggle(),du(xn,null,0),Fn=!1,Sn=!1,document.exitPointerLock?.(),Jn.clear(),ii&&(ii.gain.value=0),zs(Le(k.win,ge)?"Victory":"Defeat","<p>"+si[fn]+" &nbsp; / &nbsp; "+Tc()+"</p><p>"+Bs(k,ge)+" \u2013 "+Bs(k,ge+1)+" \xB7 Your eliminations "+k.players[ge].score+"</p>"+(ge?"<p>Waiting for a rematch from your host.</p>":St("again","Rematch","hot")+St("next","Next map"))+St("leave","Leave match","flat"),{again:oa,next:()=>{fn=(fn+1)%3,oa()},leave:Hi})}J("ascend").onclick=()=>{aa()&&(Ie.use=!0)};J("host").onclick=()=>{la(),rn=!1,ki()};J("solo").onclick=()=>{la(),rn=!0,ki()};J("audio").onclick=()=>{la(),nm()};J("how").onclick=()=>im();J("plot").onclick=Ac;J("menu").onclick=Ns;J("mic").onclick=yu;for(let n of["jump","signal","mount","use","reload","change","skill","infra","call","launch","blink","blizzard"])J(n).onclick=()=>Ie[n]=!0;var $p=location.hash.match(/^#join=([0-9a-f]{32})$/);$p&&zs("Private invite","<p>Join a private match with up to six players. In groups of three or more, voice chat is for teammates. Your mic starts off. Only join someone you know.</p>"+St("enter","Join match","hot")+St("cancel","Cancel","flat"),{enter:()=>sm($p[1]),cancel:Hi});var Sc=0,fu=0;function Y_(n,e){let t=J("radar"),i=ni?1200:560;t.height!==i&&(t.height=i);let s=t.getContext("2d");s.resetTransform(),s.clearRect(0,0,560,i),ni?s.setTransform(2.91,0,0,2.91,280,600):s.setTransform(4.1,0,0,4.1,280-n.x*4.1,280-n.z*4.1),s.fillStyle="#152f40",s.fillRect(-88,-200,176,400);for(let o=-88;o<88;o+=4)for(let a=96;a<160;a+=4){let l=kn(o+2,a+2,k.map);s.fillStyle=l>10?"#7396a8":l>6?"#4a6b7d":l>2?"#2c5265":l<-.8?"#0a526c":"#152f40",s.fillRect(o,a,4,4),s.fillRect(-o-4,-a-4,4,4)}s.strokeStyle="#d6e7ff41",s.lineWidth=.46;for(let o=-88;o<=88;o+=22)s.strokeRect(o,-200,.05,400);for(let o=-200;o<=200;o+=20)s.strokeRect(-88,o,176,.05);for(let o of k.walls)s.fillStyle=o.k==="cliff"?"#516982":o.k==="pine"?"#467778":o.k==="freight"?"#728d9d":o.k==="barrier"?"#8b8274":"#a2b2be",s.fillRect(o.x-o.w,o.z-o.d,2*o.w,2*o.d);let r=(o,a,l)=>{s.fillStyle=l,s.font="bold "+(ni?8:9)+"px Arial",s.textAlign="center",s.textBaseline="middle",s.fillText(a,o.x,o.z)};for(let o of k.caves){s.fillStyle="#18677d",s.fillRect(o.x-5.8,o.z-o.d,11.6,2*o.d);for(let a of[-1,1])r({x:o.x,z:o.z+a*o.d},"\u25C9","#70f5ff")}Cn&&(s.beginPath(),s.arc(0,0,Bn.r,0,Math.PI*2),s.fillStyle="#ffd85b48",s.fill(),s.strokeStyle="#ffdf65",s.lineWidth=1.3,s.stroke(),r(Bn,"A","#fff5a1"));for(let o of k.posts)r(o,o.type==="tower"?"\u271B":o.type==="deck"?"\u25B3":"\u25A3","#ffc46a");for(let o of k.med)o.cool||r(o,"+","#6bffac");for(let o of k.huts)o.hp&&r({x:o.x+1,z:o.z},"W",o.hp<=100?"#ff9863":"#7ffff1");for(let o of k.loot)if(o.at<=k.time){if(o.k===10)continue;o.k===7?r(o,"G","#ffce55"):Rc(k,o)||r(o,"W","#7ffff1")}for(let o of k.vehicles){let a={heli:"H",tank:"T",sled:"S"}[o.type];o.respawn?r({x:o.ox,z:o.oz},a+Math.ceil(o.respawn),"#ffbb7d"):o.patrol?r(o,"H",Le(o.patrol.i,ge)?"#68dfff":"#ff8245"):o.driver<0&&r(o,a,"#fff")}for(let o of k.halls)r(o,o.hp?String(o.levels):"\xD7",o.hp<o.maxHP?"#ff8253":"#ffc767");for(let o of k.squad)Le(o.i,ge)&&(r(o,o.slot?"\u25B2":"+",o.slot?"#6fffdc":"#63ff78"),o.mark&&["Cover","Attack"].includes(o.order)&&r(o.mark,"\u25CE","#fff"));for(let o of k.fires)oc(s,o.line,Le(o.i,ge)?"#ffb337ae":"#ff3e20c2");for(let o of k.bombs)o.i===ge&&o.sticky&&r(o,"C4","#ffca62");for(let o of k.traps)o.i===ge&&r(o,"\u25C6","#67f8ff");Yd(k,ge,s,r);for(let o of k.roofs)if(!o.building){if(o.crane){r(o,"C","#ffbc52");continue}o.tower&&(s.fillStyle="#ff9538",s.fillRect(o.rx-1.4,o.lz-1.4,2.8,2.8)),s.fillStyle="#ff9538",s.fillRect(o.lx-1.4,o.lz-1.4,2.8,2.8)}for(let o of k.traps)Ep(o,ge)&&r(o,"\u25CF","#ff5248");k.whistle.owner===-1&&j(n,k.whistle)<46&&r(k.whistle,"\u2605","#ffcc33"),r(k.caves[1],"Y","#ffba40"),k.bear&&j(k.bear,n)<45&&r(k.bear,"B","#ffda8b"),k.yeti?.hp&&r(k.yeti,"Y","#ff6652");for(let o of k.barrages){s.beginPath(),s.arc(o.x,o.z,Kr,0,Math.PI*2),s.fillStyle=Le(o.i,ge)?"#ffad353d":"#ff352c65",s.fill(),s.strokeStyle=Le(o.i,ge)?"#ffba54":"#ff5248",s.lineWidth=1.4,s.stroke();for(let a of o.shots.slice(o.landed))s.fillRect(a.x-1.4,a.z-1.4,2.8,2.8)}for(let o of k.storms)s.beginPath(),s.arc(o.x,o.z,qn,0,Math.PI*2),s.fillStyle="#73e7ff55",s.fill(),s.strokeStyle=Le(o.i,ge)?"#73f3ff":"#ff6434",s.lineWidth=1.6,s.stroke();for(let o of k.players)if(!(o.i===ge||o.off||o.dead)){if(Le(o.i,ge)){r(o,"\u25C6","#52ffcb");continue}(o.air||o.tank)&&r(o,o.air?"H":"T","#ff8043"),!o.dead&&(o.scan||o.ping&&k.time-o.ping.at<1.6)&&r(o.scan?o:o.ping,"\u25CF","#ff5248")}s.save(),s.translate(n.x,n.z),s.rotate(n.yaw),s.beginPath(),s.moveTo(0,-8),s.lineTo(5,5),s.lineTo(0,3),s.lineTo(-5,5),s.closePath(),s.fillStyle="#5bf7ff",s.strokeStyle="#091826",s.lineWidth=1,s.stroke(),s.fill(),s.restore()}function q_(n,e){let t=k.players[ge],i=In(k,t),s=os(t),r=gn[s],o=k.vehicles[t.ride],a=k.vehicles[uc(k,t)],l=Hn(k,t),c=Rc(k,t),h=!!(t.air&&o?.jam>k.time),f=t.air&&k.rockets.some(X=>X.target===ge&&!X.decoy),u=t.air&&k.players.some(X=>!Le(X.i,ge)&&X.lock&&X.lockTarget===ge);Ti&&(l||t.dead||Ti!=="patrol"&&Ti!=="drop"&&Ti!=="directive"&&(i.dead||i.shield)||k.win>=0||t.climb||t.hit>0||$r(k,t)?ar():ra.tick(k.time)),l&&ni&&Ac(),J("hud").classList.toggle("blinded",l),J("hud").classList.toggle("inTank",!!t.tank),l&&e>=Jp&&(Jp=e+300,ot(1800,300,.54,.47,!0));let d=k.caves.find(X=>Math.abs(t.x-X.x)<=X.w&&Math.abs(t.z-X.z)<=X.d+3&&t.y<6);J("zone").textContent=c&&!ni?"Armory \xB7 "+c.hp+" HP":d&&!ni?d===k.caves[1]?"Yeti lair":d.name:si[k.map],t.life!==Mc&&(Mc=t.life,Jn.clear(),Object.assign(Ie,{yaw:ge%2?Math.PI:0,pitch:0,low:!1})),t.air&&!Ie.flying&&Math.abs(Ie.pitch)<.15?Ie.pitch=-.33:!t.air&&Ie.flying&&(Ie.pitch=0),t.climb&&!t.climb.down&&Ie.pitch>-.115&&t.climb.elapsed/t.climb.duration>.55&&(Ie.pitch+=(-.115-Ie.pitch)*Math.min(1,n*12)),Ie.flying=t.air,Ie.precise=s===1,Ie.far=s===1&&t.superScope&&t.longZoom,t.knife&&(Ie.zoom=!1);for(let X of k.events)if(X.id>Sc){if(Sc=X.id,or.event(X,ge),X.k==="sortie"&&Pt(Le(ge,X.i)?"Pilot inbound \xB7 30s on station":"Enemy helicopter inbound \xB7 Equip launcher"),X.k==="slash"&&X.i===ge&&(ot(1300,92,.16,.2,!0),X.hit&&(ot(172,37,.2,.35),X.rear&&Pt("Silent takedown"))),X.k==="signal"&&Le(X.i,ge)&&ot(450,1800,.4,.21),X.k==="fire"){if(X.gun===1){let fe=X.i===ge,Ue=fe?.56:Math.max(.03,.34-j(t,X)/800);ot(89,28,.59,Ue),ot(3400,380,.089,Ue,!0);let it=k;setTimeout(()=>{k===it&&Fn&&ot(810,86,.47,Ue*.39,!0)},138),fe&&setTimeout(()=>{k===it&&Fn&&(ot(1350,480,.09,.16,!0),ot(680,148,.12,.13))},530)}let K=X.i===ge?.47:.19;X.gun===7&&(ot(116,29,.58,K*1.5),ot(4400,85,.44,K,!0)),ot(148,35,.22,K),ot(6600,210,X.gun===1?.51:.21,K,!0)}if(X.k==="flares"&&j(t,X)<90&&(ot(5100,155,.89,.39,!0),ot(2200,120,.61,.16)),X.k==="collapse"&&j(t,X)<95&&(ot(104,22,1.47,.56),ot(1450,70,1.18,.52,!0),X.i===ge&&Pt(X.house?"Watch house destroyed":"Armory destroyed")),X.k==="ice"&&X.i===ge&&(J("marker").style.color="#83edff",Oi=.18,ot(1820,760,.11,.13)),X.k==="slain"&&(Pt("Yeti defeated"),ot(144,34,.78,.28),ot(2150,100,.5,.21,!0)),X.k==="blink"&&((X.i===ge||Math.min(j(t,X),Math.hypot(t.x-X.X,t.z-X.Z))<36)&&(ot(320,1740,.21,.18),ot(3300,170,.42,.45,!0)),X.i===ge&&(J("hud").animate?.([{boxShadow:"inset 0 0 19vmin #4edfff"},{boxShadow:"inset 0 0 0 transparent"}],390),Pt("Blink \xB7 "+Math.round(Math.hypot(X.x-X.X,X.z-X.Z))+" m"))),X.k==="drop"||X.k==="napalm"){let K=Le(X.i,ge);Pt(X.k==="drop"?K?"Squad inbound \xB7 Tap Orders or press U":"Enemy paratroopers inbound":K?"Napalm inbound":"Enemy napalm inbound"),ot(520,980,.43,.16)}if(X.k==="squadFire"&&j(X,t)<70&&ot(1200,160,.16,.21,!0),X.k==="trooper"&&!Le(X.i,ge)&&(Oi=.18,J("marker").style.color="#ffb64e",X.down&&Pt("Enemy trooper down")),X.k==="toss"&&j(X,t)<20&&(ot(710,230,.24,.14,!0),X.i===ge&&X.sticky&&Pt("C4 thrown \xB7 Tap Detonate to trigger")),X.k==="barrage"&&(X.i===ge&&Pt("Artillery inbound \xB7 6 missiles"),(X.i===ge||j(X,t)<35)&&(ot(830,410,.47,.22),ot(126,47,.52,.25,!0))),(X.k==="storm"||X.k==="launch")&&(ot(340,80,.6,.3,!0),ot(410,970,.34,.16)),X.k==="roar"&&j(t,X)<70&&(ot(133,35,.82,.33),ot(490,110,.8,.4,!0)),X.k==="whistle"&&(ot(1200,2300,.46,.18),ot(76,30,.76,.37),Pt(Le(X.i,ge)?"Yeti summoned":k.yeti?.target===ge?"The Yeti is hunting you":"Enemy Yeti released")),X.k==="door"&&j(X,t)<25&&(ot(340,60,.32,.25,!0),ot(90,36,.28,.13)),X.k==="message"&&X.i===ge&&Pt(X.text),X.k==="hit"&&X.source===ge){Oi=.22,io=.61;let K=X.kind==="Headshot";J("damage").textContent=(K?"Headshot \xB7 ":X.armoured?"Armour \xB7 ":"")+X.value,J("damage").style.color=J("marker").style.color=K?"#ffbe50":X.armoured?"#89eeff":"#fff",ot(X.armoured?2270:1400,650,.13,.14),ot(275,63,.17,.19)}else X.k==="hit"&&X.i===ge&&(ot(460,55,.19,.37,!0),(gn.some(K=>K.name===X.kind)||X.kind==="Headshot")&&(ta=.66,J("bearing").style.transform="translate(-50%,-50%) rotate("+(X.from-t.yaw)+"rad)"));if(X.k==="down"&&X.source===ge&&(Oi=.42,J("marker").style.color="#ff6b41",ot(864,191,.32,.13)),X.k==="down"&&X.source===ge&&Pt(t.streak===4?"Napalm ready \xB7 4 streak":t.streak%3===0?"Blizzard strike ready":"Elimination  /  "+X.kind),["pulse","blast","burst"].includes(X.k)){let K=.75/(1+j(t,X)*.025);ot(170,29,.89,K),ot(4700,130,.54,K,!0),ot(69,31,1.41,K*.59),X.vehicle&&Pt(hs[X.vehicle]+" destroyed \xB7 See map for return time"),X.k==="pulse"&&X.i===ge&&Pt(to[X.type]+" triggered")}}ii&&(ii.gain.value=o&&ro&&!Sn?.1:0,o&&(na.frequency.value=(t.air?47+Math.sin(e*.047)*9:t.tank?39:59)+Math.abs(o.speed)*2)),Oi=Math.max(0,Oi-n),J("marker").style.opacity=Math.min(1,Oi*16),J("marker").style.scale=Oi?String(1+Math.max(0,Oi-.16)*1.42):"1",io=Math.max(0,io-n),ta=Math.max(0,ta-n),J("damage").style.opacity=Math.min(1,io*6),J("damage").style.transform="translateY("+Math.round(io*30-18)+"px)",J("bearing").style.opacity=Math.min(1,ta*4),J("blood").style.opacity=t.hit*2.8+(t.hp<30?.25:0);let x=t.aim&&s===1&&!t.dead&&!t.knife;if(J("scopeMask").hidden=!x,J("glassLabel").textContent=(t.longZoom&&t.superScope?"POLAR 16\xD7":"LYNX 6\xD7")+(t.thermal||t.ir?"  /  THERMAL":"  /  OPTICAL"),J("power").hidden=!x||!t.superScope||l,J("power").textContent=(Ie.touch?"":"O  ")+(t.longZoom?"Zoom 6\xD7":"Zoom 16\xD7"),J("blade").hidden=!!t.dead||t.mounted||!!t.climb||t.ride>=0||k.time<0||x,J("blade").textContent=(Ie.touch?"":"9  ")+(t.knife?"Rifle":"Knife"),J("blade").classList.toggle("live",t.knife),J("us").textContent=Bs(k,ge),J("them").textContent=Bs(k,ge+1),Cn){let X=j(Bn,t)<=Bn.r,K=Math.atan2(-t.x,t.z)-t.yaw,fe=["\u2191","\u2197","\u2192","\u2198","\u2193","\u2199","\u2190","\u2196"][(Math.round(K*4/Math.PI)%8+8)%8];J("objective").textContent="A  \xB7  "+(k.control===3?"Contested":k.control?k.control===1<<ge%2?"Holding":"Enemy holding":"Neutral")+(X?t.ride>=0?" \xB7 Exit vehicle":"":"  "+fe+" "+Math.round(j(Bn,t))+" m"),J("objective").classList.toggle("hostile",!!(k.control&1<<(ge+1)%2))}if(J("count").textContent=k.win>=0?"":k.time<0?Math.ceil(-k.time):t.dead?"DEPLOY IN "+Math.ceil(t.dead):"",J("hp").textContent=Math.ceil(t.hp)+" HP",J("line").firstElementChild.style.width=100*t.hp/Is+"%",J("posture").hidden=t.mounted||!Ie.touch||t.ride>=0||!!t.dead||!!t.climb||k.time<0,(t.ride>=0||t.climb||t.mounted)&&(Ie.tilt=0,Ie.prone=!1),(t.climb||t.mounted)&&(Ie.low=!1),Ie.touch)for(let[X,K]of[["leftPeek",Ie.lean<0],["rightPeek",Ie.lean>0],["prone",!!Ie.prone]])J(X).setAttribute("aria-pressed",String(K));let y=jn(k,t),m=k.squad.find(X=>!X.slot&&X.patient===ge);J("condition").textContent=[t.knife?"Covert \xB7 Rear strike":t.superScope&&s===1?"Polar 16\xD7":"",m&&t.hp<Is?m.healing?"Medic healing +14/s":"Medic "+Math.round(j(m,t))+" m":"",y?"Floor "+(Math.round(t.y/4)+1)+" / "+y.levels:"",k.time<0?"Descending \xB7 "+Math.ceil(10*-k.time)+" m":"",t.blend>=1?"Snow camo active":t.blend?"Snow camo "+Math.floor(t.blend*100)+"%":"",t.leap?"Jump":t.roof>=0?k.roofs[t.roof].crane?"Crane platform":k.roofs[t.roof].tower?"Sniper tower":"Rooftop":"",t.camo?"Camo":"",t.freeze?"Frozen":"",t.armour?"Armour":"",t.rush?"Rush":"",t.prone?"Prone":t.low?"Crouched":"",t.shield?"Shield":"",t.scan?"Tracked":"",t.slow?"Slowed":"",t.ir?"IR \xB7 10s trail":""].filter(Boolean).join("  /  ");let g=k.vehicles.find(X=>X.respawn&&Math.hypot(X.ox-t.x,X.oz-t.z)<10);J("ride").textContent=o?hs[o.type]+" \xB7 "+Math.ceil(o.hp)+"/"+o.max+" HP \xB7 "+Math.round(Math.abs(o.speed)*3.6)+" km/h \xB7 "+Math.round((o.yaw*180/Math.PI%360+360)%360)+"\xB0"+(t.air?" \xB7 "+Math.round(t.y-tt(t.x,t.z,k.map))+" m":""):g?hs[g.type]+" returns in "+Math.ceil(g.respawn)+"s":"",J("optic").hidden=!t.tank||Ie.third&&!Ie.zoom,t.tank&&(J("sightMode").textContent="BOREAL 90   /   "+(t.aim?"3\xD7":"1\xD7")+"   /   "+String(Math.round((t.yaw*180/Math.PI%360+360)%360)).padStart(3,"0")+"\xB0",J("breech").textContent=t.reload?"RELOADING":t.cd?"CYCLING":"READY");let S=!t.mounted&&t.ride<0&&!t.dead&&!t.climb&&!t.leap&&k.time>=0,M=S&&jo(k,t,Ie);J("jump").hidden=!S||!Ie.touch&&!M,J("jump").textContent=(Ie.touch?"":"Space \xB7 ")+(M?t.roof>=0?"Jump down":"Vault out":"Jump"),qd(k,t,Ie,l);let w=pc(k,t),_=!!(t.ir||x&&t.thermal)&&!t.dead&&!l;J("world").classList.toggle("thermal",_),J("hud").classList.toggle("thermal",_);let b=X=>X?" "+Math.ceil(X)+"s":"";J("skill").hidden=!!t.mounted,J("skill").disabled=t.air&&!o.flares,J("skill").classList.toggle("pilot",t.air),J("hud").classList.toggle("braced",!!t.mounted),J("skill").classList.toggle("inbound",!!f&&!!o?.flares),J("skill").textContent=(Ie.touch?"":"B  ")+(t.air?o.flares?"Flares \xD7 1":h?"Flares active":"Flares spent":dc[t.gun]+(t.gun===1?"":b(t.cool))),J("mount").hidden=!t.cannon||t.ride>=0||t.dead||!!t.climb||k.time<0,J("mount").textContent=(Ie.touch?"":"Y  ")+(t.mounted?"Pack cannon":"Mount cannon"),J("infra").textContent=(Ie.touch?"":"I  ")+(x?t.thermal?"Optical":"Thermal":"IR"+b(t.ir||t.irCool)),J("infra").classList.toggle("live",_),J("skill").classList.toggle("live",!!(t.rush||t.camo||t.armour||t.climb));let p=Math.ceil((t.blinkAt||0)-k.time);J("blink").hidden=t.mounted||t.ride>=0||!!t.climb||t.dead||k.time<0,J("blink").disabled=p>0,J("blink").textContent=(Ie.touch?"":"J  ")+"Blink"+(p>0?" "+p+"s":""),J("call").hidden=k.whistle.owner!==ge,J("call").textContent=Ie.touch?"Whistle":"H  Whistle";let v=k.whistle.owner===-1&&j(t,k.whistle)<46,T=k.yeti;J("hunt").hidden=!T&&!v,J("hunt").style.setProperty("--life",T?T.hp/1.2+"%":"0%"),J("hunt").textContent=T?T.hp?(T.wake?k.caves[1].name:Le(T.owner,ge)?"Your Yeti":T.swing?"Dodge now":"Yeti")+" \xB7 "+T.hp+" HP \xB7 "+Math.round(j(t,T))+" m \xB7 "+Math.ceil(T.life)+"s":"Yeti defeated":v?"\u2605 Secret whistle \xB7 "+Math.round(j(t,k.whistle))+" m":"",J("run").textContent=t.napalm?"NAPALM READY":t.streak===3?"NAPALM 3 / 4":t.strike?"STRIKE READY":"STREAK "+t.streak%3+" / 3";let E=Math.ceil(k.dropAt[ge]-k.time),A=k.squad.filter(X=>Le(X.i,ge));J("reinforce").hidden=l||t.dead||!!t.climb||k.time<0||!Number.isFinite(E),J("reinforce").disabled=!A.length&&E>0,J("reinforce").textContent=(Ie.touch?"":"U  ")+(A.length?"Orders \xB7 "+A[0].order+" "+A.length:E>0?"Squad "+E+"s":"Reinforce"),J("napalm").hidden=l||!t.napalm||t.dead,J("napalm").textContent=(Ie.touch?"":"N  ")+"Napalm";let L=k.players.find(X=>!Le(X.i,ge)&&X.air)||k.vehicles.find(X=>X.patrol&&!Le(X.patrol.i,ge)),U=Lc(k,ge),C=U?.patrol,I=Math.ceil((U?.nextPatrol||0)-k.time),z=J("patrol");z.hidden=l||!!t.dead||!!t.climb||k.time<0||!U||t.air,z.disabled=!!C||U.driver>=0||!!U.respawn||I>0,z.textContent=C?C.until?C.until<=k.time?"Returning":"Pilot "+Math.ceil(C.until-k.time)+"s":"Pilot inbound":U.driver>=0?"Heli in use":U.respawn?"Heli "+Math.ceil(U.respawn)+"s":I>0?"Pilot "+I+"s":(Ie.touch?"":"0  ")+"Air support",J("launch").hidden=t.mounted||t.ride>=0||t.dead||!L&&!t.launcher,J("launch").textContent=(Ie.touch?"":"5  ")+(t.launcher?"Primary":"Launcher"),J("blizzard").hidden=l||!t.strike||t.dead,J("blizzard").textContent=(Ie.touch?"":"V  ")+"Blizzard";let F=Math.ceil(k.reloadAt[ge]-k.time),G=J("artillery");G.hidden=l||t.dead||k.time<0||!!t.climb||!Number.isFinite(F),G.disabled=F>0,G.textContent=(Ie.touch?"":"X  ")+"Artillery"+(F>0?" "+F+"s":"");let V=k.bombs.find(X=>X.i===ge&&X.sticky),te=k.vehicles[V?.mount],le=l||t.dead||!!t.climb||k.time<0||t.frags==null;J("frag").hidden=le||t.ride>=0,J("frag").disabled=!t.frags||k.time<t.throwAt||!!t.shield||!!t.freeze,J("frag").textContent=(Ie.touch?"":"6  ")+"Grenade \xD7 "+t.frags,J("plastic").hidden=le||t.ride>=0&&!V,J("plastic").disabled=V?k.time<V.at||!!te&&t.ride===V.mount:!t.charges||k.time<t.throwAt||!!t.shield||!!t.freeze,J("plastic").classList.toggle("armed",!!V),J("plastic").textContent=(Ie.touch?"":"7  ")+(V?te&&t.ride===V.mount?"Exit to trigger":k.time<V.at?"Arming\u2026":"Detonate"+(te?" \xB7 "+(te.type==="heli"?"Heli":te.type==="tank"?"Tank":"Sled"):""):"C4 \xD7 "+t.charges);let Ce=k.bombs.find(X=>!Le(X.i,ge)&&(X.sticky?X.mount>=0&&X.mount===t.ride:Math.hypot(j(X,t),X.y-t.y)<7)),Fe=$r(k,t),ie=k.barrages.find(X=>X.i===ge),ye="",Te=!1,Oe=c||y||[...k.halls,...k.huts].find(X=>X.hp&&Math.abs(X.x-t.x)<X.w&&Math.abs(X.z-t.z)<X.d&&!t.air),pe=k.fires.find(X=>!Le(X.i,ge)&&Fi(X,t)),Ke=k.storms.find(X=>!Le(X.i,ge)&&j(t,X)<qn)||k.storms.find(X=>!Le(X.i,ge));if(l)Te=!0,ye="Move to escape \xB7 "+Math.max(0,4+Ke.timer).toFixed(1)+"s";else if(f||u||h)Te=!h,f&&e>=ia&&(ia=e+290,ot(1480,780,.21,.3)),ye=h?"Lock broken \xB7 "+Math.ceil(o.jam-k.time)+"s":(f?"Missile inbound":"Enemy locking on")+" \xB7 "+(o.flares?Ie.touch?"Tap Flares":"B for flares":"Break sight or land");else if(Ce)Te=!0,ye=Ce.sticky?"Enemy C4 attached \xB7 Exit now":"Grenade \xB7 Move! "+Math.max(0,Ce.at-k.time).toFixed(1)+"s";else if(pe&&!En(k,t)&&!t.air)Te=!0,ye="Napalm \xB7 Move off the line \xB7 "+(pe.start>k.time?(pe.start-k.time).toFixed(1)+"s":Math.ceil(pe.end-k.time)+"s left");else if(Oe&&Oe.hp<Oe.maxHP)Te=!0,ye="Evacuate \xB7 "+Math.ceil(100*Oe.hp/Oe.maxHP)+"% structure"+(Fe?" \xB7 Artillery":"");else if(Fe){Te=(!!Oe||!En(k,t))&&!t.shield&&!t.air;let X=Fe.shots[0].at-k.time;Te&&e>=ia&&(ia=e+460,ot(1260,610,.3,.33),ot(840,410,.32,.17)),ye="\u26A0 ARTILLERY \xB7 "+(Te?"Move "+Math.ceil(Kr-j(t,Fe))+" m":"In cover")+" \xB7 "+(X>0?X.toFixed(1)+"s":6-Fe.landed+" left")}else Ke?(Te=j(Ke,t)<qn&&!En(k,t),ye="Blizzard \xB7 "+(Te?"Move "+Math.ceil(qn-j(Ke,t))+" m to escape":"Clear")+(Ke.timer>0?" \xB7 "+Ke.timer.toFixed(1)+"s":"")):t.launcher?ye=L?t.reload?"Reloading launcher":t.lock===1?"Locked \xB7 Fire":t.lock?"Hold fire \xB7 "+Math.floor(t.lock*100)+"%":"Aim at heli \xB7 Hold fire":"No airborne target":k.bear&&j(k.bear,t)<19&&k.bear.leave>k.time&&t.ride<0?(Te=k.bear.target===ge,ye="Polar bear \xB7 "+Math.ceil(j(k.bear,t))+" m \xB7 "+(Te&&k.bear.swipe?"Dodge!":"Shoot to scare away")):ie?ye="Artillery \xB7 "+ie.landed+" / 6 impacts":k.storms.length&&(ye="Blizzard \xB7 "+(k.storms[0].timer>0?k.storms[0].timer.toFixed(1)+"s":"Impact"));J("warning").hidden=!ye||t.dead,J("warning").textContent=ye,J("warning").classList.toggle("danger",Te);let Et=(w.roof>=0||w.door>=0||!!w.pickup)&&k.time>=0&&!t.dead&&!l,Je=J("ascend");if(Je.hidden=!Et||t.aim,Et&&(Je.textContent=(w.roof>=0?t.roof>=0?"\u2193  ":"\u2191  ":"")+w.label+(Ie.touch?"":"  \xB7  E")),J("use").classList.toggle("ready",Et),J("hint").textContent=Et||t.dead?"":t.climb?w.label:t.reload?"RELOADING":w.label?(Ie.touch?"Use \xB7 ":"E \xB7 ")+w.label:k.time<1&&!t.aim&&!Ie.touch?"K view \xB7 L prone \xB7 E use \xB7 P manual":"",J("ammo").textContent=t.knife?"Knife  /  Covert":r.name+"  /  "+t.clips[s]+" \xB7 "+r.cap,J("order").hidden=t.tank||t.mounted||t.air,J("order").textContent=(Ie.touch?"":"Q  ")+to[t.trap]+" \xD7 "+t.kit,J("deviceHint").textContent=t.air?o.flares?"COUNTERMEASURES \xB7 1":"COUNTERMEASURES \xB7 0":t.mounted?t.cd>.35?"BRACING\u2026":"MOUNTED \xB7 PACK TO MOVE":t.tank?"BOREAL 90 \xB7 MAIN GUN":["58 DMG + SLOW \xB7 3.6 M","REVEAL \xB7 9 M / 9 S","FREEZE \xB7 3 S","FALSE RADAR PING","RIG CLOSED DOOR"][t.trap],_t&&du(xn,_t,e),Ie.touch){for(let[X,K]of[["scope",t.aim],["dash",Ie.dash],["duck",t.low]])J(X).setAttribute("aria-pressed",String(K));J("use").textContent=o?"Exit":w.pickup?"Take":w.door>=0?"Door":Et?t.roof>=0?"Down":"Climb":a?"Ride":"Use"}!l&&e-fu>80&&(Y_(t,i),fu=e)}function hm(n){if(requestAnimationFrame(hm),!Fn)return;let e=ze((n-vc)/1e3,0,.1);if(vc=n,rn&&Sn){ii&&(ii.gain.value=0);return}if(!rn){if(!_t.connected)return;let i=n-pu;if(ge&&i>3e3&&!Vi&&k.win<0&&Gi("Waiting for the host\u2026"),!_t.modern&&i>25e3){_t.reset();return}if(!ge&&Vi)return}let t=Jn.read();if(ge){if(n>rr&&!_t.busy&&(_t.send({type:"input",round:di,c:t}),Jn.spend(),rr=n+33),Vi)return}else{sa+=e,wi[0]=t;for(let i=1;i<wi.length;i++)n-bc[i]>550&&(wi[i]={yaw:k.players[i].yaw,pitch:k.players[i].pitch});for(;sa>=1/60&&k.win<0;)if(rn&&(wi[1]=vp(k)),_p(k,1/60,wi),sa-=1/60,Jn.spend(),_t)for(let i=1;i<wi.length;i++)for(let s of rm)wi[i][s]=!1;_t&&!k.ending&&(k.win>=0||n>rr&&!_t.busy)&&(_t.send({type:"state",round:di,...om()})&&(mu=k.id),rr=n+(Bi.length>2?66:45))}q_(e,n),or.draw(k,ge,Ie,e),k.win>=0&&(k.ending=(k.ending||0)+e)>1.48&&X_()}requestAnimationFrame(hm);})();
