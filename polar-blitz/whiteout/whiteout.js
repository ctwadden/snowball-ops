(()=>{var D0=[{name:"North pass",x:-4,z:-128,dir:1,w:34,d:21},{name:"South pass",x:4,z:128,dir:-1,w:34,d:21}],N0=[{name:"Rime Cut",x:-202,z:-172,dir:-1,w:55,d:33},{name:"Ridge Pass",x:0,z:-142,dir:1,w:55,d:33},{name:"Glacier Gap",x:-153,z:-7,dir:1,w:55,d:33},{name:"East Pass",x:144,z:7,dir:-1,w:55,d:33},{name:"Dam Cut",x:-252,z:135,dir:1,w:55,d:33},{name:"Lake Pass",x:120,z:127,dir:-1,w:55,d:33}],tr=n=>n.w?N0:D0,yf=()=>({wires:[],flares:[],shots:[],slides:[],wireAt:[],reload:[]}),er=(n,e,t)=>n.w?e.team===n.players[t].team:(e.i&1)===(t&1),z0=(n,e)=>Math.hypot(n.x-e.x,n.z-e.z),U0=n=>Math.max(0,Math.min(1,n));function Ro(n,e,t=!1,i=e,r=e.i){let s=n.alpine.shots,o=s.find(a=>a.key===r&&a.loud===t);o||(o={key:r},s.push(o)),Object.assign(o,{x:Math.round(i.x),z:Math.round(i.z),i:e.i,at:n.time,loud:t})}var vf=(n,e,t)=>!er(n,e,t.i)&&n.time-t.at<(t.loud?6:4)&&z0(e,t)<(t.loud?420:240);function _f(n,e,t,i){let r=n.alpine;if(e.dead||e.down||e.drop||e.ride>=0||e.leap||e.climb||e.freeze||e.mounted||e.off||Math.abs(e.vy||0)>.6||r.wireAt[e.i]>n.time)return!1;let s=Math.cos(e.yaw),o=Math.sin(e.yaw),a=u=>{let m=0;for(let y=1;y<=16;y++){let M=u*y*.25,x={x:e.x+s*M,z:e.z+o*M};if(!t(e,x)||i(x.x,x.z)>e.y+.38||i(x.x,x.z)<e.y-1&&e.y-i(e.x,e.z)<1)break;m=M}return m},l=a(-1),c=a(1);if(c-l<1)return!1;let h={i:e.i,x:e.x,z:e.z,y:e.y,ux:s,uz:o,l,r:c,arm:n.time+1.4,end:n.time+90},d=r.wires.filter(u=>u.i===e.i);return d.length>=2&&r.wires.splice(r.wires.indexOf(d[0]),1),r.wires.push(h),r.wireAt[e.i]=n.time+30,!0}var oh=(n,e)=>Math.max(0,Math.ceil((n.alpine.reload[n.w?e.team:e.i&1]||0)-n.time));function Mf(n,e,t){let i=n.alpine,r=tr(n)[t-1];return!Number.isInteger(t)||!r||e.dead||e.down||e.drop||e.off||e.climb||e.freeze||n.time<0||oh(n,e)||i.slides.some(s=>s.id===t)?!1:(i.reload[n.w?e.team:e.i&1]=n.time+90,i.slides.push({id:t,i:e.i,x:e.x,y:e.y+1.7,z:e.z,start:n.time,hit:[]}),Ro(n,e,!0),!0)}var Po=n=>-1+(n-4)*.58,ah=n=>U0((37-n)/12),ka=(n,e)=>[(e.x-n.x)*n.dir/n.w,(e.z-n.z)/n.d];function Oa(n,e){return n*n+e*e}function Io(n,e){if(e.air||e.drop||e.leap||e.roof>=0||e.climb||n.rides?.[e.ride]?.type==="heli"||!n.alpine?.slides.length)return 1;for(let t of n.alpine.slides){let i=tr(n)[t.id-1],r=n.time-t.start,[s,o]=ka(i,e);if(r>=4&&Po(r)>s&&Oa(s,o)<1)return 1-.54*ah(r)}return 1}function lh(n,e){if(e.dead||e.drop||e.down||e.air||n.rides?.[e.ride]?.type==="heli"&&!n.rides[e.ride].parked)return"";for(let t of n.alpine.slides){let i=tr(n)[t.id-1],[r,s]=ka(i,e),o=n.time-t.start;if(Oa(r,s)>=1)continue;let a=4+(r+1)/.58-o;return a>0?"Avalanche \xB7 Escape "+Math.ceil(i.d*(Math.sqrt(1-r*r)-Math.abs(s)))+" m "+(s>0?"south":"north")+" \xB7 "+a.toFixed(1)+"s":a>-.56?"Avalanche \xB7 Impact":"Deep snow \xB7 "+Math.ceil(37-o)+"s"}return""}function bf(n,e,t,i,r,s){let o=n.alpine,a=n.time;o.shots=o.shots.filter(l=>a-l.at<(l.loud?6:4)),o.flares=o.flares.filter(l=>a<l.end),o.wires=o.wires.filter(l=>{if(l.end<=a)return!1;if(l.arm>a)return!0;for(let c of e){if(c.off||c.dead||c.down||c.drop||c.air||!c.hp||n.rides?.[c.ride]?.type==="heli"||er(n,c,l.i)||Math.abs(c.y-l.y)>1.3||Math.abs(c.x-l.x)>5||Math.abs(c.z-l.z)>5)continue;let h=c.x-l.x,d=c.z-l.z,u=h*l.ux+d*l.uz;if(u<l.l-.35||u>l.r+.35||Math.abs(h*l.uz-d*l.ux)>.88||!t(l,c))continue;let m={i:l.i,x:c.x,y:c.y+.18,z:c.z,start:a,end:a+12};return o.flares.push(m),s("alarm",l.i,m),!1}return!0}),o.slides=o.slides.filter(l=>{let c=a-l.start;if(c>=37)return!1;if(c<4||c>8)return!0;let h=tr(n)[l.id-1];l.broke||(l.broke=!0,s("rumble",l.i,h));let d=u=>{let[m,y]=ka(h,u),M=Po(c)-m;return Oa(m,y)<1&&M>=0&&M<.32};o.wires=o.wires.filter(u=>!d(u));for(let u of e){if(u.off||u.dead||u.down||u.drop||u.air||!u.hp||er(n,u,l.i)||!d(u)||i(u))continue;let m=u.slot==null?u.i:"s"+u.i+"-"+u.slot;if(l.hit.includes(m))continue;l.hit.push(m);let[y,M]=ka(h,u);r(u,Math.round(182-137*Oa(y,M)),l.i,h)}return!0})}var ch=n=>"ABCDEF"[n];function Sf(n,e,t,i,r){let s=!!n.w,o=s?95:59;t.save(),tr(n).forEach((l,c)=>{let h=n.alpine.slides.find(u=>u.id===c+1);if(!h&&!i)return;let d=h?n.time-h.start<8?"#ff5842":"#84ddff":"#ffc060";t.beginPath(),t.ellipse(l.x,l.z,l.w,l.d,0,0,Math.PI*2),t.fillStyle=d+(h?"75":"27"),t.fill(),t.lineWidth=s?2:1,t.strokeStyle=d,t.stroke(),i&&r({x:l.x,z:l.z-l.d*.58},ch(c),d,s?21:10)});for(let l of n.alpine.wires)er(n,e,l.i)&&(t.beginPath(),t.moveTo(l.x+l.l*l.ux,l.z+l.l*l.uz),t.lineTo(l.x+l.r*l.ux,l.z+l.r*l.uz),t.lineWidth=s?3:1.6,t.strokeStyle="#6fffd9",t.stroke(),i&&r(l,"\u2301","#6fffd9",15));function a(l,c){let h=l.x-e.x,d=l.z-e.z,u=Math.hypot(h,d),m=!i&&u>o,y=m?o/u:1,M={x:e.x+h*y,z:e.z+d*y},x=n.time-(c?l.start:l.at),v=c?12:l.loud?6:4,b=c?"#ffdf58":"#ff5649";t.save(),t.globalAlpha=Math.min(1,Math.max(0,(v-x)*1.35));let A=(s?1.65:1)*(5+6*(x*1.65%1));t.lineWidth=s?1.8:.85,t.strokeStyle=b,t.beginPath(),t.arc(M.x,M.z,A,0,2*Math.PI),t.stroke(),m&&(t.save(),t.translate(M.x,M.z),t.rotate(Math.atan2(d,h)),t.fillStyle=b,t.beginPath(),t.moveTo(A+4,0),t.lineTo(A-2,-3),t.lineTo(A-2,3),t.closePath(),t.fill(),t.restore()),r(M,c?"!":"\u25CF",b,s?16:10),t.restore()}for(let l of n.alpine.shots)vf(n,e,l)&&a(l,!1);for(let l of n.alpine.flares)er(n,e,l.i)&&a(l,!0);t.restore()}function wf(n,e){let t=n.alpine.flares.filter(r=>er(n,e,r.i)).at(-1);if(!t)return"";let i=Math.round((Math.atan2(t.x-e.x,e.z-t.z)-e.yaw)*4/Math.PI);return"Wire tripped "+["\u2191","\u2197","\u2192","\u2198","\u2193","\u2199","\u2190","\u2196"][(i%8+8)%8]+" "+Math.round(Math.hypot(t.x-e.x,t.z-e.z))+" m \xB7 "+Math.ceil(t.end-n.time)+"s"}function Tf(n){let e=document.getElementById("slidePanel"),t=0,i="",r;return function s(o,a,l){if(!l){t=0,i="",e.hidden=!0;return}o!==r&&(r=o,t=0,i="");let c=tr(o),h=oh(o,a),d=c.map((y,M)=>o.alpine.slides.some(x=>x.id===M+1)),u=a.dead||a.drop||a.down||a.climb||a.freeze||o.time<0;(d[t-1]||u||h)&&(t=0);let m=[t,h,!!u,...d].join();m!==i&&(i=m,e.hidden=!1,e.innerHTML="<strong>Avalanche</strong><small>"+(h?"Ready in "+h+"s":u?"Unavailable":"Choose a pass")+"</small><div>"+c.map((y,M)=>'<button data-id="'+(M+1)+'" aria-label="'+ch(M)+" \xB7 "+y.name+'" '+(d[M]||h||u?"disabled":"")+' aria-pressed="'+(t===M+1)+'">'+ch(M)+"</button>").join("")+"</div><span>"+(t?c[t-1].name:"4s warning")+'</span><button data-id="0" '+(t?"":"disabled")+">Fire rocket</button>",e.onclick=y=>{let M=Number(y.target.closest("button")?.dataset.id);if(Number.isInteger(M)){if(M===0&&t){let x=t;t=0,n(x);return}t=M,s(o,a,!0)}})}}var Ba=[0,1,2,3,8,9],Ga=[["Optic","Recon","Closer view when aiming",1],["Muzzle","Suppressor","Hide gunfire on radar",2],["Magazine","Extended","50% more rounds",4],["Magazine","Quick","35% faster reload",8],["Muzzle","Brake","Faster follow-up shots",16],["Ammunition","Match","Tighter groups or +8% Lynx damage",32]];function hh(n){n.classId=n.gun,n.weapons=1<<n.gun,n.parts=0,n.build=Array(10).fill(0)}function Af(n,e){let t=e.k===10?1:e.k;n.weapons|=1<<t,e.mod&&(n.parts|=Ga[e.mod-1][3])}var ys=(n,e,t)=>n.build?.[e]&4?Math.floor(1.5*t.cap):t.cap;function Ef(n,e){return!Ba.includes(e)||!(n.weapons&1<<e)?!1:(n.special=e>=8,n.special?n.rare=e:n.gun=e,n.cd=Math.max(n.cd,.23),n.knife=n.launcher=!1,n.reload=n.lock=0,!0)}function Cf(n,e){let t=Ba.filter(r=>n.weapons&1<<r),i=n.special?n.rare:n.gun;return Ef(n,e?e-1:t[(t.indexOf(i)+1)%t.length])}function Rf(n,e){!Number.isInteger(e.gun)||!Number.isInteger(e.bits)||e.bits<0||e.bits>63||e.bits&~n.parts||(e.bits&12)===12||(e.bits&18)===18||e.life!==n.life||!Ef(n,e.gun)||(n.build[e.gun]=e.bits)}function Pf(n,e,t){let i=[];for(let r of[1,-1])for(let[s,o,a]of[[34,69,3],[-50,180,2]]){let m=function(M,x,v,b,A,w,p,_=!1){let f={hall:h,x:l+M,z:c+x,w:v/2,d:b/2,h:w,base:A,k:p};d.parts.push(f),(_?n:e).push(f)},y=function(M,x){t.push({hall:h,x:l,z:c+M,w:2,d:.25,base:x,h:x+3,j:M<0?-1:1,k:"door",open:!1}),m(0,M,4,.4,x+3,x+4,"lintel")},l=s*r,c=o*r,h=i.length,d={id:h,x:l,z:c,levels:a,parts:[]};i.push(d);let u=n.findIndex(M=>M.x===l&&M.z===c);if(u<0)throw Error("Missing lodge");n.splice(u,1);for(let M=0;M<a;M++){let x=4*M;if(M){let v=M===1?1:-1;m(-v*1.7,0,8.6,12,x-.25,x,"deck");for(let b of[-1,1])m(v*4.3,b*4.5,3.4,3,x-.25,x,"deck");y(0,x);for(let b of[-1,1])m(b*2.27,0,.54,.4,x,x+4,"wall")}for(let v of[-1,1]){M?(m(0,v*5.8,4,.4,x,x+1,"sill"),m(0,v*5.8,4,.4,x+2.5,x+4,"lintel")):y(v*5.8,x);for(let b of[-1,1]){m(b*4,v*5.8,4,.4,x,x+1,"sill",!M),m(b*4,v*5.8,4,.4,x+2.5,x+4,"lintel");for(let A of[2.22,5.66])m(b*A,v*5.8,A<3?.44:.68,.4,x+1,x+2.5,"post")}m(v*5.8,0,.4,11.2,x,x+4,"wall",!M)}if(M<a-1){let v=M?-1:1;m(v*2.6,0,.2,6,x,x+5,"divider",!M);for(let b=0;b<20;b++)m(v*4.15,v*(2.85-.3*b),2.9,.3,x,x+(b+1)*.2,"tread")}}m(0,0,12.35,12.35,a*4-.24,a*4,"roof")}return i}function ei(n,e){return n.halls?.find(t=>t.hp&&Math.abs(e.x-t.x)<6&&Math.abs(e.z-t.z)<6&&e.y<t.levels*4)}function F0(n,e,t,i){for(let r of n.halls){if(!r.hp)continue;let s=e-r.x,o=t-r.z;if(Math.abs(s)>=6||Math.abs(o)>=6)continue;let a=Math.round(i/4),l=a*4;if(Math.abs(s)>2.1&&Math.abs(o)<3.38){let c=s>0?0:1,h=s>0?1:-1;if(c<r.levels-1&&(a===c||a===c+1)){if(Math.abs(s)<3.13)return null;l=c*4+4*Math.min(1,Math.max(0,.5-o*h/6))}}return Math.abs(l-i)>.55?null:l}}function vs(n,e,t,i,r,s,o){let a=F0(n,t,i,e.y);a===null||s(n,t,i,r,!1,a??0)||(e.x=t,e.z=i,e.y=a??o(t,i,n.map))}function If(n,e,t,i,r,s){let o=[],a=[],l=[[31,177],[-20,70],[-58,63],[[19,26],[9,30],[12,29]][n]];s&&l.push([99,78],[-99,35]);for(let[c,[h,d]]of l.entries())for(let u of[1,-1]){let w=function(p,_,f,g,S,E,T="wall"){let R={x:y+p,z:M+_,w:f/2,d:g/2,h:E,base:S,k:T,hut:b};(T==="roof"?t:e).push(R),A.parts.push(R)},m=e.findIndex(p=>p.x===u*h&&p.z===u*d&&["radar","lab","shed","lodge"].includes(p.k));if(m<0)throw Error("Missing armory site");let{x:y,z:M,w:x,d:v}=e.splice(m,1)[0],b=o.length,A={id:b,x:y,z:M,w:x,d:v,j:u,hp:200,parts:[]};o.push(A);for(let p of[-1,1]){let _=p*(v-.22),f=p*(x-.22);i.push({x:y,z:M+_,w:2,d:.25,h:3,base:0,k:"door",hut:b,open:!1,j:p}),w(0,_,4,.44,3,4.15,"lintel");for(let g of[-1,1]){let S=x-2,E=g*(2+S/2);w(E,_,S,.44,0,1.07,"sill"),w(E,_,S,.44,2.44,4.15,"lintel");for(let T of[-1,1])w(E+T*(S/2-.31),_,.62,.44,1.07,2.44,"lintel");w(f,g*(v+2)/2,.44,v-2,0,4.15)}w(f,0,.44,4,0,1.07,"sill"),w(f,0,.44,4,2.44,4.15,"lintel")}w(0,0,2*x+.4,2*v+.4,4.15,4.56,"roof"),w(-u*2.25,-u*1.3,.38,3.35,0,2.62,"partition"),r.push({x:y-3*u,z:M-2*u,y:0,cool:0,hut:b}),a.push({x:y+3*u,z:M-u,y:0,k:c%2?9:8,at:0})}for(let c of[1,-1])a.push({x:-4*c,z:182*c,y:0,k:7,at:0}),a.push({x:-29*c,z:45*c,y:0,k:7,at:0});if(s){for(let c of[1,-1])for(let[h,d,u]of[[5,180,1],[-20,181,2],[8,165,3],[-34,164,0],[96,171,0],[-99,156,1],[99,58,2],[-101,71,3],[95,22,1],[-95,16,0]])a.push({x:h*c,z:d*c,k:u,y:0,at:0});a.forEach((c,h)=>{c.k!==7&&(c.mod=1+(h>>1)%6)})}return{huts:o,loot:a}}function Lf(n,e){if(!(e.ride>=0||e.climb||e.dead||e.roof>=0))return n.loot.find(t=>t.at<=n.time&&(t.k!==10||!e.superScope&&n.halls[t.hall].hp)&&(t.k!==7||!e.cannon)&&Math.abs(e.y-t.y)<1.2&&ee(e,t)<2.4&&yt(n,e,t,e.y+1.25,t.y+1.25))}function uh(n,e){return n.huts.find(t=>t.hp&&Math.abs(e.x-t.x)<t.w&&Math.abs(e.z-t.z)<t.d&&e.y<4)}function Df(n,e,t,i,r){if(t.at=n.time+(t.k===7?45:30),e.knife=!1,n.frontier&&t.k!==7&&Af(e,t),t.k===10){t.at=n.time+60,e.superScope=!0,e.gun=1,e.special=e.launcher=!1,e.lock=e.reload=0,e.cd=.25,e.longZoom=!0,i(n,"message",e.i,{text:"Polar 16\xD7 fitted \xB7 Aim then tap Thermal or Zoom"});return}t.k===7?e.cannon=!0:t.k<4?(e.gun=t.k,e.special=!1):(e.rare=t.k,e.special=!0),e.launcher=!1,e.lock=0,e.reload=0,e.cd=.26,e.clips[t.k]=r[t.k].cap,i(n,"message",e.i,{text:t.k===7?"Cannon packed \xB7 Mount on snow or a roof":r[t.k].name+(n.frontier?" + part \xB7 P \u2192 Pack":" \xB7 Added to weapon cycle")})}function Nf(n,e,t){if(!e.cannon||e.ride>=0||e.dead||e.climb)return;let i=r=>t(n,"message",e.i,{text:r});if(!e.mounted&&e.freeze)return i("Frozen \xB7 Wait to mount");e.knife=!1,e.mounted=!e.mounted,e.cd=e.mounted?.83:.37,e.reload=0,e.aim=!1,e.launcher=!1,e.lock=0,e.lean=0,e.camo=e.blend=e.shield=0,e.prone=e.low=!1,i(e.mounted?"Cannon braced \xB7 Pack to move":"Cannon packed")}function _s(n,e,t,i,r,s){for(let o of[...n.huts,...n.halls]){if(!o.hp)continue;let a=Math.max(0,Math.abs(e.x-o.x)-o.w),l=Math.max(0,Math.abs(e.z-o.z)-o.d),c=Math.max(0,e.y-(o.levels?4*o.levels+.12:4.65),-e.y);if(Math.hypot(a,l,c)>i)continue;let h=Math.max(0,o.hp-t),d=o.levels?"Watch house":"Armory";if(h||n.collapse?.(o,r),n.structure(o.id,h,!!o.levels),h)s(n,"message",r,{text:d+" hit \xB7 "+h+" / "+o.maxHP});else{s(n,"collapse",r,{x:o.x,y:1.6,z:o.z,hut:o.id,house:!!o.levels});for(let u of n.players)!u.off&&!u.dead&&ee(u,o)<10&&s(n,"message",u.i,{text:"Roof gone \xB7 Find new cover"})}}}function zf(n){return{houses:n.halls.map(e=>e.hp),sites:n.huts.map(e=>e.hp),stock:n.loot.map(e=>e.at)}}function Uf(n,e){e.houses?.forEach((t,i)=>n.structure(i,t,!0)),e.sites?.forEach((t,i)=>n.structure(i,t)),e.stock?.forEach((t,i)=>n.loot[i].at=t)}var Ms=88,Jn=200,fh=186,Ff=[-40,-46,-38],k0=[24,22,26];function O0(n){let e=[];for(let t of[1,-1])e.push({x:t*Ff[n],z:128*t,d:k0[n],w:14,j:t,name:["Blue Hollow","Freight Cut","Wolf Hollow"][n]}),e.push({x:73*t,z:[52,55,50][n]*t,d:[17,20,19][n],w:12,j:t,name:["Signal Gap","Salt Grotto","Fox Den"][n]});return e}function Wn(n,e,t=0){let i=Math.abs(e);if(i<=96||i>=160)return 0;let r=n*Math.sign(e),s=(i-96)*Math.PI/64,o=Math.sin(s),a=t===2?18*Math.sin(s*2):t===1?-10:3,l=(u,m)=>Math.max(0,1-Math.abs(r-a-u)/m),c=Math.max(0,Math.min(1,(Math.abs(r-Ff[t])-10)/15)),h=Math.max(0,1-((r+17)/9)**2),d=h*h*(6.2+1.2*Math.cos(.31*e));return c*o*o*(d+(t===2?23:t===1?19:21)*l(45,36)+(t===1?13:11)*l(-64,27)-4*l(0,22)+1.7*Math.sin(.21*r+2*s)*Math.cos(3*s))}var ti=["Kestrel Relay","Drift Terminal","Ghost Pass"],dh=["Daybreak \u2022 Satellite array and a central transmitter hall","Blue hour \u2022 Freight cranes, stacked containers and loading bays","Overcast \u2022 Timber cabins, rock cuts and a forest road"];function tt(n,e,t=0){let i=e*Math.sign(n);return Math.abs(Math.abs(n)-48)<=5.1&&i>=37&&i<=65?Math.min(5,(65-i)*5/18):Wn(n,e,t)}var B0={sled:100,heli:320,tank:480},kf={sled:30,heli:45,tank:60},br={sled:"Snowmobile",heli:"Helicopter",tank:"Tank"};function Ha(n,e=!1){let t=e?112:Ms,i=[],r=[],s=[],o=[],a=[],l=[],c=[],h=[],d=(p,_,f,g,S,E,T=0)=>i.push({x:p,z:_,w:f/2,d:g/2,h:S,k:E,base:T}),u=(p,_,f,g,S,E)=>{for(let T of[1,-1])d(p*T,_*T,f,g,S,E)},m=(p,_,f=6,g=2.6,S=2.7)=>u(p,_,f,g,S,"freight"),y=(p,_,f=6,g=1,S=1.06)=>u(p,_,f,g,S,"barrier"),M=(p,_,f=11,g=9,S=5.8,E=["lab","shed","lodge"][n])=>u(p,_,f,g,S,E),x=p=>p.forEach(([_,f])=>u(_,f,2,2,10,"pine"));for(let p of[1,-1]){let _=(f,g,...S)=>d(p*f,p*g,...S);for(let[f,g,S]of[["sled",-7,177],["heli",12,176]])s.push({x:p*g,z:p*S,y:0,yaw:p===1?0:Math.PI,type:f,driver:-1,hp:100,respawn:0,speed:0,ox:p*g,oz:p*S}),l.push({x:p*g,z:p*S,type:f});for(let[f,g]of[[-42,175],[43,145],[-49,119],[14,86],[-36,61],[31,25],[72,4],[-20,17]])a.push({x:p*f,z:p*g,cool:0});for(let[f,g]of[[-27,43],[28,89],[-24,172]]){let S=(T,R,...L)=>_(f+T,g+R,...L),E=h.length;o.push({x:f*p,z:g*p,type:"bunker"}),h.push({x:f*p,z:g*p,j:p,h:4.49,lx:(f-8.2)*p,lz:g*p});for(let T of[-4.5,4.5])S(T,-5,5,.7,4,"wall");S(0,-5,4,.7,1.08,"barrier"),S(0,-5,4,.7,4,"lintel",2.3),S(-6.65,0,.7,10,4,"wall"),S(6.65,-3,.7,4,4,"wall"),S(6.65,4,.7,2,4,"wall"),S(-4,5,6,.7,4,"wall"),S(5,5,4,.7,4,"wall"),S(-4,1,2,2,2,"case");for(let[T,R,L,C]of[[1,5,2,.34],[6.65,1,.34,2]])S(T,R,L*2,C*2,4,"lintel",3),c.push({x:(f+T)*p,z:(g+R)*p,w:L,d:C,h:3,base:0,k:"door",roof:E,open:!1});r.push({x:f*p,z:g*p,w:7.25,d:5.3,h:4.4,base:4,k:"roof"});for(let T of[-3.35,3.35])r.push({x:(f+T)*p,z:(g-4.85)*p,w:3.32,d:.25,base:4.4,h:5.42,k:"parapet",roof:E});r.push({x:(f+3.9)*p,z:(g+2)*p,w:1.3,d:1.1,base:4.4,h:6.28,k:"case",roof:E})}o.push({x:48*p,z:39*p,type:"deck"}),_(48,37,10.4,.55,5.96,"rail"),_(44.5,40,2,3,7.1,"case",5),_(51.3,45,2,2,7.1,"case",5);for(let f of[43,53]){_(f,42,.56,10,5.97,"rail");for(let g=0;g<9;g++)_(f,48+g*2,.56,2,5-(g+.5)*5/9+1.1,"rail")}}M(31,177,14,12,7),M(-50,180,11,12,7),M(64,168,10,12,7,n===0?"radar":n===1?"shed":"lodge"),m(1,163,11,3);for(let p of[1,-1])d(0,163*p,24,2.9,5.4,"lintel",2.62);y(-10,166),m(18,159,3,8),m(-55,163,7),m(-12,89,10),y(-45,90,8),y(60,87,10),x([[-38,188],[47,182],[73,188],[-76,168],[-36,154],[55,155],[-65,94],[80,92],[9,103],[-29,115],[25,136],[-72,144],[70,111],[-78,128],[57,137],[-56,132]]);for(let[p,_,f,g,S]of[[-36,107,6,6,5],[31,111,7,8,6],[71,132,7,11,5],[-61,149,7,8,5],[-15,138,5,9,4],[14,122,4,7,4],[48,151,5,5,3],[-45,124,3,3,2.4]])u(p,_,f,g,S,"rock");if(n===2&&x([[-14,116],[34,126],[65,131],[30,145],[42,135],[-62,117],[-27,129],[-16,153],[78,117],[-42,145],[8,142],[26,103],[69,146],[-77,105],[-30,145]]),n===1&&(m(-5,109,9),m(18,144,8),m(6,128,3,9),m(-30,93),u(-64,165,3,4,12,"crane")),n===0&&(M(-59,85,11,10,7,"radar"),m(-12,144,9),y(6,116,7)),M(-20,70,11,10,6),M(34,69,12,10,6),m(1,55,11,3),y(-10,56,6),m(20,50,3,10),m(-43,52,6),M(65,47,11,14,7),M(-58,63,13,9),y(63,31,9),m(-71,48,9),y(32,43,6),m(-12,34,3,7),x([[-37,73],[40,80],[63,71],[-76,69],[78,39],[-56,43],[36,52],[-41,34],[75,15],[-65,28]]),n===0)M(19,26,14,12,8,"radar"),M(-10,18,9,12,5),M(-66,16,12,12,7,"radar"),M(57,7,9,18,5),m(3,34,3,12),m(37,11,5,10),y(-21,7),y(7,16,3,7),m(-34,23,5,3),m(68,22,8),m(78,0,3,12),u(10,0,2,10,6,"wall"),u(4,6,4,2,2,"case"),r.push({x:0,z:0,w:11.3,d:5.6,h:6.4,base:6,k:"roof"}),x([[31,34],[-38,5],[-15,25],[61,20],[-75,10]]);else if(n===1){M(9,30,13,9,7),M(-65,10,12,15,8);for(let p of[[-15,22,11,3,5.4],[-7,14,3,12],[1,21,3,10],[10,14,11,3],[20,5,3,13,5.4],[10,3,3,12],[-32,16,3,13],[36,27,3,11,5.4],[61,21,11,3],[57,10,3,11],[75,27,3,13],[74,8,11,3],[34,4,4,9]])m(...p);for(let p of[[-14,6],[5,8],[-37,28],[28,15],[-53,23]])y(...p);u(40,0,3,4,12,"crane")}else{for(let p of[[12,29],[27,11],[-17,11],[64,11],[-63,33],[-38,17]])M(...p);for(let p of[[-23,24,5,10,4],[5,6,6,7,4.6],[35,32,6,9,6],[59,25,8,7,4],[79,19,7,14,5],[10,17,4,4,3],[-35,7,7,6,4],[-12,24,6,5,4]])u(...p,"rock");x([[0,27],[3,23],[-6,29],[16,5],[33,22],[39,12],[-29,6],[23,35],[68,26],[57,5],[79,7],[-41,24],[-41,15],[-16,3],[-7,16],[28,26],[-56,15],[-71,15],[-70,10]])}for(let p of[1,-1]){let _=-14*p,f=180*p;s.push({x:_,z:f,y:0,yaw:p===1?0:Math.PI,type:"tank",driver:-1,respawn:0,speed:0,ox:_,oz:f}),l.push({x:_,z:f,type:"tank"})}for(let p of s)p.max=B0[p.type],p.hp=p.max,p.type==="heli"&&(p.flares=1,p.jam=0);for(let p of[1,-1]){let _=(n===2?13:12)*p,f=(n===2?69:70)*p,g=14.5,S=h.length;h.push({x:_,z:f,h:g,j:p,tower:!0,lx:_-8.2*p,lz:f,rx:_+8.2*p}),o.push({x:_,z:f,type:"tower"}),r.push({x:_,z:f,w:7.25,d:5.3,h:g-.09,base:g-.6,k:"roof"});for(let E of[-1,1]){r.push({x:_,z:f+E*4.95,w:7.14,d:.24,h:g+1,base:g-.15,k:"parapet",roof:S});for(let T of[-1,1])d(_+E*6,f+T*4,.74,.74,g-.6,"pylon"),r.push({x:_+E*6.92,z:f+T*3.1,w:.22,d:1.78,h:g+1,base:g-.1,k:"parapet",roof:S})}r.push({x:_+3*p,z:f+1.9*p,w:1.36,d:1,h:g+2.13,base:g-.1,k:"case",roof:S})}for(let{x:p,z:_}of i.filter(f=>f.k==="crane")){let g=h.length;h.push({x:p,z:_,h:14.15,j:1,crane:!0,lx:p,lz:_+4.4,rx:p,rz:_-4.4}),r.push({x:p,z:_,w:3.65,d:3.65,base:14.15-.52,h:14.15-.09,k:"roof"});for(let S of[-1,1]){r.push({x:p+S*3.52,z:_,w:.13,d:3.6,base:14.15-.1,h:14.15+.92,k:"parapet",roof:g});for(let E of[-1,1])r.push({x:p+E*2.35,z:_+S*3.52,w:1.25,d:.13,base:14.15-.1,h:14.15+.92,k:"parapet",roof:g})}}let v=O0(n);for(let p of v)i=i.filter(_=>Math.abs(_.x-p.x)>p.w+_.w+1||Math.abs(_.z-p.z)>p.d+_.d+5),a=a.filter(_=>Math.abs(_.x-p.x)>p.w+1||Math.abs(_.z-p.z)>p.d+2),a.push({x:p.x+7*p.j,z:p.z,cool:0});e&&(M(99,78,12,10),M(-99,35,12,10),m(97,166,9),m(-96,91,9),m(95,17,8),y(98,54,7),y(-100,152,8),y(-99,66,9),y(98,103,8),x([[96,188],[-92,177],[104,144],[-105,134],[94,121],[-92,115],[106,92],[-105,86],[90,68],[-93,49],[106,27],[-94,9],[104,5]]));let b=Pf(i,r,c),{huts:A,loot:w}=If(n,i,r,c,a,e);for(let p of A)p.maxHP=p.hp;for(let p of b)Object.assign(p,{w:6,d:6,hp:320,maxHP:320}),p.levels===3&&w.push({x:p.x+4,z:p.z+4,y:8,hall:p.id,k:10,at:0});for(let p of[...b,...A]){let _=!!p.levels,f=_?6:p.w,g=_?6:p.d,S={x:p.x,z:p.z,w:f,d:g,h:_?p.levels*4+.06:4.64,lx:p.x-f-1.25,lz:p.z,building:!0};_?(S.hall=p.id,S.hatch={x:p.x+.92,z:p.z+(p.levels===3?4.35:-4.35)}):S.hut=p.id,h.push(S)}for(let p of i){let _=Wn(p.x,p.z,n);_&&(p.h+=_,p.base=_-3,p.slope=!0)}for(let p of a)p.y=tt(p.x,p.z,n);for(let p of v){let _=(f,g,S,E)=>d(p.x+f*(p.w+g)/2,p.z+S,p.w-g,2*E,7,"cliff",-3);_(-p.j,5.8,0,p.d),_(p.j,9.5,0,5);for(let f of[-1,1])_(p.j,5.8,f*(p.d+5)/2,(p.d-5)/2),d(p.x+f*4.25,p.z+f*p.d*.48,3.1,4,2.75,"spire");for(let f=0;f<8;f++){let g=(f+.5)/4-1;r.push({x:p.x,z:p.z+g*p.d,w:p.w,d:p.d/8,h:9+15*(1-Math.abs(g)),k:"vault",base:6})}}return{map:n,span:t,frontier:e,halls:b,caves:v,walls:i,ceilings:r,vehicles:s,posts:o,med:a,pads:l,doors:c,roofs:h,huts:A,loot:w,solid:i.concat(r,c),structure(p,_,f=!1){let g=(f?b:A)[p],S=f?"hall":"hut";if(!g||g.hp===_)return;let E=!!g.hp!=!!_;if(g.hp=_,!E)return;let T=R=>(R.hut==null||A[R.hut].hp)&&(R.hall==null||b[R.hall].hp);this.walls=i.filter(T),this.ceilings=r.filter(T);for(let R of c)R[S]===p&&(R.broken=!_,R.open=!_);if(this.solid=this.walls.concat(this.ceilings,c),!_)for(let R of[...this.players||[],...this.squad||[],this.yeti])R&&([R.roof,R.climb?.n].some(L=>h[L]?.[S]===p)||f&&!R.air&&Math.abs(R.x-g.x)<6.3&&Math.abs(R.z-g.z)<6.3&&R.y<=4*g.levels+1)&&(R.roof=-1,R.climb=null,R.leap=null,R.mounted=!1,R.y=tt(R.x,R.z,n));this.traps&&(this.traps=this.traps.filter(R=>!c[R.door]?.broken)),Va.delete(this)}}}function Ot(n,e,t,i=.45,r=!1,s=0){return s>0&&n.halls?.some(o=>o.hp&&Math.abs(e-o.x)<6+i&&Math.abs(t-o.z)<6+i&&(Math.abs(e-o.x)>5.6-i||Math.abs(t-o.z)>5.6-i||Math.abs(t-o.z)<.2+i&&Math.abs(e-o.x)>2-i&&Math.abs(e-o.x)<2.54+i))||Math.abs(e)>(n.span||Ms)-i||Math.abs(t)>Jn-i||!r&&n.doors.some(o=>!o.open&&Math.abs(o.base-s)<2.1&&Math.abs(o.x-e)<o.w+i&&Math.abs(o.z-t)<o.d+i)||n.walls.some(o=>o.k!=="lintel"&&(o.k!=="divider"||o.h>s)&&Math.abs(o.x-e)<o.w+i&&Math.abs(o.z-t)<o.d+i)}var ee=(n,e)=>Math.hypot(n.x-e.x,n.z-e.z),Vt=(n,e)=>Math.atan2(e.x-n.x,n.z-e.z),Ve=(n,e,t)=>Math.min(t,Math.max(e,n)),an=n=>Math.atan2(Math.sin(n),Math.cos(n));function Ti(n,e,t,i,r,s,o,a=260,l=0,c=null){let h=null,d=a;for(let u of n.solid){if(u.open)continue;let m=u.x-e,y=u.z-i,M=u.w+l,x=u.d+l;if(Math.abs(m)>Math.abs(r)*d+M||Math.abs(y)>Math.abs(o)*d+x)continue;let v=0,b=d;if(r){let A=(m-M)/r,w=(m+M)/r;v=Math.max(v,Math.min(A,w)),b=Math.min(b,Math.max(A,w))}if(!(v>b)){if(o){let A=(y-x)/o,w=(y+x)/o;v=Math.max(v,Math.min(A,w)),b=Math.min(b,Math.max(A,w))}if(!(v>b)){if(s){let A=(u.base-t)/s,w=(u.h-t)/s;v=Math.max(v,Math.min(A,w)),b=Math.min(b,Math.max(A,w))}else if(t<u.base||t>u.h)continue;v<=b&&(d=v,h=u)}}}if(t+Math.min(0,d*s)<25){for(let u=0;u<d;u+=.75)if(t+u*s<Wn(e+u*r,i+u*o,n.map)-.001){let m=Math.max(0,u-1),y=u;for(let M=0;M<6;M++){let x=(m+y)*.5;t+s*x<Wn(e+x*r,i+x*o,n.map)?y=x:m=x}d=y,h=null;break}}if(s<0||t<5)for(let u of[-1,1]){let m=(5-t)/s;m>0&&m<d&&Math.abs(e+r*m-48*u)<5.1&&u*(i+o*m)>=37&&u*(i+o*m)<=47&&(d=m,h=null),m=(5*(65-u*i)-18*t)/(18*s+5*u*o),m>0&&m<d&&Math.abs(e+r*m-48*u)<5.1&&u*(i+o*m)>=47&&u*(i+o*m)<=65&&(d=m,h=null)}if(c&&d<a){let u=e+r*d,m=t+s*d,y=i+o*d;if(h){let M=h,x=Math.abs(Math.abs(u-M.x)-M.w),v=Math.abs(Math.abs(y-M.z)-M.d),A=Math.min(Math.abs(m-M.h),Math.abs(m-M.base))<Math.min(x,v)?"y":x<v?"x":"z";c.face=A==="x"?Math.sign(u-M.x):A==="y"?m>=(M.base+M.h)/2?2:-2:3*Math.sign(y-M.z),c.kind=c.face===2?"snow":M.k}else c.kind="snow",c.face=2}return d}function yt(n,e,t,i,r,s=0){let o=ee(e,t)||.001;return Ti(n,e.x,i,e.z,(t.x-e.x)/o,(r-i)/o,(t.z-e.z)/o,o,s)>=o-.01}var Va=new WeakMap;function Sr(n,e,t){let i=x=>{let v=x.x-e.x,b=x.z-e.z;for(let A of n.walls){if(A.k==="lintel")continue;let w=A.w+.45,p=A.d+.45,_=A.x-e.x,f=A.z-e.z;if(!(Math.abs(_)>w+Math.abs(v)||Math.abs(f)>p+Math.abs(b))&&Math.abs(_-v*.5)<=w+Math.abs(v*.5)&&Math.abs(f-b*.5)<=p+Math.abs(b*.5)&&Math.abs(_*b-f*v)<w*Math.abs(b)+p*Math.abs(v))return!1}return!0};if(i(t))return Vt(e,t);let r=n.span||Ms,s=2*r+1,o=s*(Jn*2+1),a=x=>x%s-r,l=x=>Math.floor(x/s)-Jn;if(!Va.has(n)){let x=new Uint8Array(o);x.fill(1);for(let v=0;v<o;v++)(Math.abs(a(v))===r||Math.abs(l(v))===Jn)&&(x[v]=0);for(let v of n.walls)if(v.k!=="lintel")for(let b=Math.ceil(v.z-v.d-.49);b<=v.z+v.d+.49;b++)for(let A=Math.ceil(v.x-v.w-.49);A<=v.x+v.w+.49;A++)x[(b+Jn)*s+A+r]=0;Va.set(n,{free:x,prev:new Int32Array(o),q:new Int32Array(o)})}let{free:c,prev:h,q:d}=Va.get(n),u=Math.round(e.x)+r+(Math.round(e.z)+Jn)*s,m=1,y=u,M=1/0;d[0]=u,h.fill(-1),h[u]=u;for(let x=0;x<m;x++){let v=d[x],b=(a(v)-t.x)**2+(l(v)-t.z)**2;if(b<M&&(M=b,y=v,M<1))break;for(let A=0;A<4;A++){let w=v+(A===0?1:A===1?-1:A===2?s:-s);c[w]&&h[w]===-1&&(h[w]=v,d[m++]=w)}}for(;y!==u;){let x={x:a(y),z:l(y)};if(h[y]===u||ee(e,x)<24&&i(x))return Vt(e,x);y=h[y]}return Vt(e,t)}var Fe=(n,e)=>(n&1)===(e&1),bs=n=>n%2?-1:1,Ss=n=>(n%2?"Ember":"Frost")+" "+(1+(n>>1)),Jr=(n,e)=>n.hold?Math.floor(n.clock[e%2]+1e-7):n.players.reduce((t,i)=>t+(Fe(e,i.i)?i.score:0),0),Xn={x:0,z:0,r:13};function Of(n,e){if(!n.hold||n.win>=0)return;let t=0;for(let i of n.players)!i.off&&!i.dead&&!i.shield&&!i.climb&&i.ride<0&&i.y<3&&ee(i,Xn)<=Xn.r&&(t|=1<<i.i%2);if(n.control=t,t===1||t===2){let i=t-1,r=n.long?90:60;n.clock[i]=Math.min(r,n.clock[i]+e),n.clock[i]>=r-1e-7&&(n.clock[i]=r,n.win=i)}}function zn(n,e,t=!1,i=!1){let r,s=1/0;for(let o of n.players)if(!Fe(e.i,o.i)){let a=ee(e,o)+(o.off?5e3:o.dead?3e3:o.shield?2e3:0)+(i&&!o.air?1300:0);t&&(a+=310*Math.abs(an(Vt(e,o)-e.yaw))),a<s&&(s=a,r=o)}return r}var ph=(n,e)=>n.vehicles.find(t=>t.type==="heli"&&Math.sign(t.oz)===bs(e));function Bf(n,e,t,i){let r=ph(n,e.i);if(!r||r.driver>=0||r.respawn||r.patrol||r.nextPatrol>n.time){i(n,"message",e.i,{text:"Helicopter unavailable"});return}r.patrol={i:e.i,x:t.x,z:t.z,since:n.time,until:0,next:0,burst:0},r.nextPatrol=n.time+90,i(n,"sortie",e.i,{x:t.x,z:t.z})}function Gf(n,e,{damage:t,eye:i,log:r,concealed:s,sheltered:o}){for(let a of n.vehicles){let l=a.patrol;if(!l)continue;if(a.respawn||a.driver>=0){delete a.patrol;continue}let c=l.until&&n.time>=l.until,h=n.time*.45+Math.PI*(l.i%2),d=c?{x:a.ox,z:a.oz}:l.until?{x:Ve(l.x+20*Math.sin(h),4-n.span,n.span-4),z:Ve(l.z+20*Math.cos(h),-196,196)}:l,u=ee(a,d);if(c&&u<.6){a.y=Math.max(0,a.y-11*e),a.y||(Object.assign(a,{x:a.ox,z:a.oz,speed:0,yaw:a.oz>0?0:Math.PI}),delete a.patrol,r(n,"message",l.i,{text:"Pilot landed \xB7 Helicopter available"}));continue}if(a.y=Math.min(32,a.y+e*12),a.y<31)continue;!l.until&&u<8&&(l.until=n.time+30,l.next=n.time+.95),a.speed=Math.min(u/e,c||!l.until?39:14);let m=a.speed*e/Math.max(.001,u);a.x+=(d.x-a.x)*m,a.z+=(d.z-a.z)*m;let y=!c&&l.until&&n.players.filter(x=>!x.off&&!x.dead&&!x.shield&&!Fe(l.i,x.i)&&ee(l,x)<55&&!s(a,x)&&!o(n,x)&&yt(n,a,x,a.y+1.3,i(x)-.12)).sort((x,v)=>ee(l,x)-ee(l,v))[0];if(a.yaw+=Ve(an(Vt(a,y||d)-a.yaw),-e*3,e*3),!y||n.time<l.next)continue;let M=Math.random()<.36;l.burst=(l.burst+1)%3,l.next=n.time+(l.burst?.16:2.1),r(n,"squadFire",l.i,{x:a.x,y:a.y+1.3,z:a.z,X:y.x+(M?0:2),Y:i(y)-.15,Z:y.z+(M?0:1.5)}),M&&t(n,y.i,10,l.i,"Air support",a)}}function Vf(n,e,t){let i=t,r=s=>Math.abs(an(Vt(e,s)-e.yaw))+Math.abs(Math.atan2(s.y+1.4-e.y-1.5,ee(e,s))-e.pitch);for(let[s,o]of n.vehicles.entries())o.patrol&&!Fe(e.i,o.patrol.i)&&!o.respawn&&(!i.air||r(o)<r(i))&&(i={...o,i:100+s,air:!0,ride:s,flight:o.patrol.since});return i}function mh(n,e){return!e.knife||e.scan||e.dead||e.ride>=0||!e.silent||n.ir||n.thermal&&n.aim?!1:Math.abs(an(Vt(n,e)-(n.yaw||0)))>1.48}function Hf(n,e,t,i,r,s){e.shield=e.camo=e.blend=0,e.seq=t.seq||0,e.cd=.68,e.swing=.39;let o=c=>!Fe(e.i,c.i)&&!c.dead&&!c.off&&c.hp>0&&!c.shield&&!(c.ride>=0)&&!c.air&&Math.abs(c.y-e.y)<1.25&&ee(e,c)<2.45&&Math.abs(an(Vt(e,c)-e.yaw))<.84&&yt(n,e,c,e.y+(e.prone?.4:e.low?.7:1.24),c.y+(c.prone?.4:c.low?.7:1.16)),a=[...n.players,...n.squad].filter(o).sort((c,h)=>ee(e,c)-ee(e,h))[0],l=a&&Math.abs(an(Vt(a,e)-a.yaw))>2.19;r(n,"slash",e.i,{rear:!!l,hit:!!a}),a&&(a.slot!=null?s(n,a,l?a.hp:44,r):i(n,a.i,44,e.i,l?"Silent takedown":"Knife",e,!1,l))}function Wf(n,e,t,i,r,s){let o=a=>Math.abs(a.x-e.x)<e.w+.2&&Math.abs(a.z-e.z)<e.d+.2&&a.y<=(e.levels?4*e.levels:4.6)+.6&&!a.air;for(let a of n.players)!a.dead&&!a.off&&o(a)&&!Fe(a.i,t)&&a.ride<0&&i(n,a.i,150,t,"Building collapse",e,!1,!0);for(let a of n.squad)!Fe(a.i,t)&&o(a)&&s(n,a,a.hp,r);e.repair=n.time+3.1}function Xf(n){for(let e of[...n.huts,...n.halls])!e.repair||n.time<e.repair||[...n.players,...n.squad,...n.vehicles,n.yeti].some(t=>t&&!t.dead&&!t.off&&!t.respawn&&t.y<=(e.levels?4*e.levels:4.6)+1&&Math.abs(t.x-e.x)<e.w+(t.type?3:1)&&Math.abs(t.z-e.z)<e.d+(t.type?3:1))||(n.structure(e.id,e.maxHP,!!e.levels),e.repair=0)}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Sd=0,Zh=1,wd=2;var is=1,Td=2,oo=3,Fr=0,Pn=1,nn=2,rs=0,ao=1,pr=2,Jh=3,Kh=4,Ad=5;var ss=100,Ed=101,Cd=102,Rd=103,Pd=104,Id=200,Ld=201,Dd=202,Nd=203,jh=204,$h=205,zd=206,Ud=207,Fd=208,kd=209,Od=210,Bd=211,Gd=212,Vd=213,Hd=214,vl=0,_l=1,Ml=2,Ws=3,bl=4,Sl=5,wl=6,Tl=7,ua=0,Wd=1,Xd=2,Xi=0,Qh=1,eu=2,tu=3,nu=4,iu=5,ru=6,su=7;var ou=300,os=301,lo=302,Zl=303,Jl=304,Rr=1e3,Fi=1001,Pr=1002,An=1003,Yd=1004;var fa=1005;var un=1006,Kl=1007;var mr=1008;var Kn=1009,au=1010,lu=1011,co=1012,jl=1013,Ii=1014,mi=1015,Li=1016,$l=1017,Ql=1018,as=1020,cu=35902,hu=35899,uu=1021,fu=1022,Di=1023,hr=1026,gr=1027,ho=1028,ec=1029,kr=1030,tc=1031;var nc=1033,da=33776,pa=33777,ma=33778,ga=33779,ic=35840,rc=35841,sc=35842,oc=35843,ac=36196,lc=37492,cc=37496,hc=37488,uc=37489,xa=37490,fc=37491,dc=37808,pc=37809,mc=37810,gc=37811,xc=37812,yc=37813,vc=37814,_c=37815,Mc=37816,bc=37817,Sc=37818,wc=37819,Tc=37820,Ac=37821,Ec=36492,Cc=36494,Rc=36495,Pc=36283,Ic=36284,ya=36285,Lc=36286;var Vo=2300,Al=2301,gl=2302,Oh=2303,Bh=2400,Gh=2401,Vh=2402;var qd=3200;var va=0,Zd=1,xr="",tn="srgb",Ho="srgb-linear",Wo="linear",Bt="srgb";var xl=7680;var Jd=519,Kd=512,jd=513,$d=514,du=515,Qd=516,ep=517,pu=518,mu=519,gu=35044;var xu="300 es",di=2e3,Xs=2001;function G0(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function V0(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Ys(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function tp(){let n=Ys("canvas");return n.style.display="block",n}var Yf={},qs=null;function Xo(...n){let e="THREE."+n.shift();qs?qs("log",e,...n):console.log(e,...n)}function np(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function ct(...n){n=np(n);let e="THREE."+n.shift();if(qs)qs("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function ut(...n){n=np(n);let e="THREE."+n.shift();if(qs)qs("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Go(...n){let e=n.join(" ");e in Yf||(Yf[e]=!0,ct(...n))}function ip(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}var rp={[vl]:vl,[Ml]:wl,[bl]:bl,[Ws]:Sl,[_l]:_l,[wl]:Ml,[Tl]:Tl,[Sl]:Ws},ki=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},Un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var gh=Math.PI/180,El=180/Math.PI;function ls(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Un[n&255]+Un[n>>8&255]+Un[n>>16&255]+Un[n>>24&255]+"-"+Un[e&255]+Un[e>>8&255]+"-"+Un[e>>16&15|64]+Un[e>>24&255]+"-"+Un[t&63|128]+Un[t>>8&255]+"-"+Un[t>>16&255]+Un[t>>24&255]+Un[i&255]+Un[i>>8&255]+Un[i>>16&255]+Un[i>>24&255]).toLowerCase()}function Pt(n,e,t){return Math.max(e,Math.min(t,n))}function H0(n,e){return(n%e+e)%e}function xh(n,e,t){return(1-t)*n+t*e}function sp(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Dc(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function op(n,e){if(e.constructor===Float32Array)return n;let t=Dc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function ap(n,e){if(e.constructor===Float32Array)return n;let t=Dc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var bu=class bu{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Pt(this.x,e.x,t.x),this.y=Pt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Pt(this.x,e,t),this.y=Pt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Pt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Pt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};bu.prototype.isVector2=!0;var ht=bu,Oi=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let l=i[r+0],c=i[r+1],h=i[r+2],d=i[r+3],u=s[o+0],m=s[o+1],y=s[o+2],M=s[o+3];if(d!==M||l!==u||c!==m||h!==y){let x=l*u+c*m+h*y+d*M;x<0&&(u=-u,m=-m,y=-y,M=-M,x=-x);let v=1-a;if(x<.9995){let b=Math.acos(x),A=Math.sin(b);v=Math.sin(v*b)/A,a=Math.sin(a*b)/A,l=l*v+u*a,c=c*v+m*a,h=h*v+y*a,d=d*v+M*a}else{l=l*v+u*a,c=c*v+m*a,h=h*v+y*a,d=d*v+M*a;let b=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=b,c*=b,h*=b,d*=b}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,r,s,o){let a=i[r],l=i[r+1],c=i[r+2],h=i[r+3],d=s[o],u=s[o+1],m=s[o+2],y=s[o+3];return e[t]=a*y+h*d+l*m-c*u,e[t+1]=l*y+h*u+c*d-a*m,e[t+2]=c*y+h*m+a*u-l*d,e[t+3]=h*y-a*d-l*u-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(r/2),d=a(s/2),u=l(i/2),m=l(r/2),y=l(s/2);switch(o){case"XYZ":this._x=u*h*d+c*m*y,this._y=c*m*d-u*h*y,this._z=c*h*y+u*m*d,this._w=c*h*d-u*m*y;break;case"YXZ":this._x=u*h*d+c*m*y,this._y=c*m*d-u*h*y,this._z=c*h*y-u*m*d,this._w=c*h*d+u*m*y;break;case"ZXY":this._x=u*h*d-c*m*y,this._y=c*m*d+u*h*y,this._z=c*h*y+u*m*d,this._w=c*h*d-u*m*y;break;case"ZYX":this._x=u*h*d-c*m*y,this._y=c*m*d+u*h*y,this._z=c*h*y-u*m*d,this._w=c*h*d+u*m*y;break;case"YZX":this._x=u*h*d+c*m*y,this._y=c*m*d+u*h*y,this._z=c*h*y-u*m*d,this._w=c*h*d-u*m*y;break;case"XZY":this._x=u*h*d-c*m*y,this._y=c*m*d-u*h*y,this._z=c*h*y+u*m*d,this._w=c*h*d+u*m*y;break;default:ct("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=i+a+d;if(u>0){let m=.5/Math.sqrt(u+1);this._w=.25/m,this._x=(h-l)*m,this._y=(s-c)*m,this._z=(o-r)*m}else if(i>a&&i>d){let m=2*Math.sqrt(1+i-a-d);this._w=(h-l)/m,this._x=.25*m,this._y=(r+o)/m,this._z=(s+c)/m}else if(a>d){let m=2*Math.sqrt(1+a-i-d);this._w=(s-c)/m,this._x=(r+o)/m,this._y=.25*m,this._z=(l+h)/m}else{let m=2*Math.sqrt(1+d-i-a);this._w=(o-r)/m,this._x=(s+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Pt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+o*a+r*c-s*l,this._y=r*h+o*l+s*a-i*c,this._z=s*h+o*c+i*l-r*a,this._w=o*h-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,r=-r,s=-s,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Su=class Su{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(qf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(qf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*i),h=2*(a*t-s*r),d=2*(s*i-o*t);return this.x=t+l*c+o*d-a*h,this.y=i+l*h+a*c-s*d,this.z=r+l*d+s*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Pt(this.x,e.x,t.x),this.y=Pt(this.y,e.y,t.y),this.z=Pt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Pt(this.x,e,t),this.y=Pt(this.y,e,t),this.z=Pt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Pt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return yh.copy(this).projectOnVector(e),this.sub(yh)}reflect(e){return this.sub(yh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Pt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Su.prototype.isVector3=!0;var K=Su,yh=new K,qf=new Oi,wu=class wu{constructor(e,t,i,r,s,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c)}set(e,t,i,r,s,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=r,h[2]=a,h[3]=t,h[4]=s,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],d=i[7],u=i[2],m=i[5],y=i[8],M=r[0],x=r[3],v=r[6],b=r[1],A=r[4],w=r[7],p=r[2],_=r[5],f=r[8];return s[0]=o*M+a*b+l*p,s[3]=o*x+a*A+l*_,s[6]=o*v+a*w+l*f,s[1]=c*M+h*b+d*p,s[4]=c*x+h*A+d*_,s[7]=c*v+h*w+d*f,s[2]=u*M+m*b+y*p,s[5]=u*x+m*A+y*_,s[8]=u*v+m*w+y*f,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-i*s*h+i*a*l+r*s*c-r*o*l}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],d=h*o-a*c,u=a*l-h*s,m=c*s-o*l,y=t*d+i*u+r*m;if(y===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/y;return e[0]=d*M,e[1]=(r*c-h*i)*M,e[2]=(a*i-r*o)*M,e[3]=u*M,e[4]=(h*t-r*l)*M,e[5]=(r*s-a*t)*M,e[6]=m*M,e[7]=(i*l-c*t)*M,e[8]=(o*t-i*s)*M,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Go("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(vh.makeScale(e,t)),this}rotate(e){return Go("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(vh.makeRotation(-e)),this}translate(e,t){return Go("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(vh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};wu.prototype.isMatrix3=!0;var dt=wu,vh=new dt,Zf=new dt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Jf=new dt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function W0(){let n={enabled:!0,workingColorSpace:Ho,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Bt&&(r.r=cr(r.r),r.g=cr(r.g),r.b=cr(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Bt&&(r.r=Hs(r.r),r.g=Hs(r.g),r.b=Hs(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===xr?Wo:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ho]:{primaries:e,whitePoint:i,transfer:Wo,toXYZ:Zf,fromXYZ:Jf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:tn},outputColorSpaceConfig:{drawingBufferColorSpace:tn}},[tn]:{primaries:e,whitePoint:i,transfer:Bt,toXYZ:Zf,fromXYZ:Jf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:tn}}}),n}var Ct=W0();function cr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Hs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var ws,Cl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{ws===void 0&&(ws=Ys("canvas")),ws.width=e.width,ws.height=e.height;let r=ws.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=ws}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ys("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=cr(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(cr(t[i]/255)*255):t[i]=cr(t[i]);return{data:t,width:e.width,height:e.height}}else return ct("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},X0=0,Zs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:X0++}),this.uuid=ls(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(_h(r[o].image)):s.push(_h(r[o]))}else s=_h(r);i.url=s}return t||(e.images[this.uuid]=i),i}};function _h(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Cl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(ct("Texture: Unable to serialize Texture."),{})}var Y0=0,Mh=new K,kn=class n extends ki{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Fi,r=Fi,s=un,o=mr,a=Di,l=Kn,c=n.DEFAULT_ANISOTROPY,h=xr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Y0++}),this.uuid=ls(),this.name="",this.source=new Zs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ht(0,0),this.repeat=new ht(1,1),this.center=new ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new dt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Mh).x}get height(){return this.source.getSize(Mh).y}get depth(){return this.source.getSize(Mh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){ct(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){ct(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ou)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Rr:e.x=e.x-Math.floor(e.x);break;case Fi:e.x=e.x<0?0:1;break;case Pr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Rr:e.y=e.y-Math.floor(e.y);break;case Fi:e.y=e.y<0?0:1;break;case Pr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};kn.DEFAULT_IMAGE=null;kn.DEFAULT_MAPPING=ou;kn.DEFAULT_ANISOTROPY=1;var Tu=class Tu{constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],m=l[5],y=l[9],M=l[2],x=l[6],v=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-M)<.01&&Math.abs(y-x)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+M)<.1&&Math.abs(y+x)<.1&&Math.abs(c+m+v-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let A=(c+1)/2,w=(m+1)/2,p=(v+1)/2,_=(h+u)/4,f=(d+M)/4,g=(y+x)/4;return A>w&&A>p?A<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(A),r=_/i,s=f/i):w>p?w<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(w),i=_/r,s=g/r):p<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(p),i=f/s,r=g/s),this.set(i,r,s,t),this}let b=Math.sqrt((x-y)*(x-y)+(d-M)*(d-M)+(u-h)*(u-h));return Math.abs(b)<.001&&(b=1),this.x=(x-y)/b,this.y=(d-M)/b,this.z=(u-h)/b,this.w=Math.acos((c+m+v-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Pt(this.x,e.x,t.x),this.y=Pt(this.y,e.y,t.y),this.z=Pt(this.z,e.z,t.z),this.w=Pt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Pt(this.x,e,t),this.y=Pt(this.y,e,t),this.z=Pt(this.z,e,t),this.w=Pt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Pt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Tu.prototype.isVector4=!0;var $t=Tu,Rl=class extends ki{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:un,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new $t(0,0,e,t),this.scissorTest=!1,this.viewport=new $t(0,0,e,t),this.textures=[];let r=i.count;for(let s=0;s<r;s++)this.textures[s]=new kn({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:un,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Zs(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},qn=class extends Rl{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Yo=class extends kn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=An,this.minFilter=An,this.wrapR=Fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Pl=class extends kn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=An,this.minFilter=An,this.wrapR=Fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var ql=class ql{constructor(e,t,i,r,s,o,a,l,c,h,d,u,m,y,M,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c,h,d,u,m,y,M,x)}set(e,t,i,r,s,o,a,l,c,h,d,u,m,y,M,x){let v=this.elements;return v[0]=e,v[4]=t,v[8]=i,v[12]=r,v[1]=s,v[5]=o,v[9]=a,v[13]=l,v[2]=c,v[6]=h,v[10]=d,v[14]=u,v[3]=m,v[7]=y,v[11]=M,v[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ql().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,r=1/Ts.setFromMatrixColumn(e,0).length(),s=1/Ts.setFromMatrixColumn(e,1).length(),o=1/Ts.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){let u=o*h,m=o*d,y=a*h,M=a*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=m+y*c,t[5]=u-M*c,t[9]=-a*l,t[2]=M-u*c,t[6]=y+m*c,t[10]=o*l}else if(e.order==="YXZ"){let u=l*h,m=l*d,y=c*h,M=c*d;t[0]=u+M*a,t[4]=y*a-m,t[8]=o*c,t[1]=o*d,t[5]=o*h,t[9]=-a,t[2]=m*a-y,t[6]=M+u*a,t[10]=o*l}else if(e.order==="ZXY"){let u=l*h,m=l*d,y=c*h,M=c*d;t[0]=u-M*a,t[4]=-o*d,t[8]=y+m*a,t[1]=m+y*a,t[5]=o*h,t[9]=M-u*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let u=o*h,m=o*d,y=a*h,M=a*d;t[0]=l*h,t[4]=y*c-m,t[8]=u*c+M,t[1]=l*d,t[5]=M*c+u,t[9]=m*c-y,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let u=o*l,m=o*c,y=a*l,M=a*c;t[0]=l*h,t[4]=M-u*d,t[8]=y*d+m,t[1]=d,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=m*d+y,t[10]=u-M*d}else if(e.order==="XZY"){let u=o*l,m=o*c,y=a*l,M=a*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+M,t[5]=o*h,t[9]=m*d-y,t[2]=y*d-m,t[6]=a*h,t[10]=M*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(q0,e,Z0)}lookAt(e,t,i){let r=this.elements;return ni.subVectors(e,t),ni.lengthSq()===0&&(ni.z=1),ni.normalize(),wr.crossVectors(i,ni),wr.lengthSq()===0&&(Math.abs(i.z)===1?ni.x+=1e-4:ni.z+=1e-4,ni.normalize(),wr.crossVectors(i,ni)),wr.normalize(),Wa.crossVectors(ni,wr),r[0]=wr.x,r[4]=Wa.x,r[8]=ni.x,r[1]=wr.y,r[5]=Wa.y,r[9]=ni.y,r[2]=wr.z,r[6]=Wa.z,r[10]=ni.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],d=i[5],u=i[9],m=i[13],y=i[2],M=i[6],x=i[10],v=i[14],b=i[3],A=i[7],w=i[11],p=i[15],_=r[0],f=r[4],g=r[8],S=r[12],E=r[1],T=r[5],R=r[9],L=r[13],C=r[2],D=r[6],N=r[10],z=r[14],B=r[3],V=r[7],se=r[11],he=r[15];return s[0]=o*_+a*E+l*C+c*B,s[4]=o*f+a*T+l*D+c*V,s[8]=o*g+a*R+l*N+c*se,s[12]=o*S+a*L+l*z+c*he,s[1]=h*_+d*E+u*C+m*B,s[5]=h*f+d*T+u*D+m*V,s[9]=h*g+d*R+u*N+m*se,s[13]=h*S+d*L+u*z+m*he,s[2]=y*_+M*E+x*C+v*B,s[6]=y*f+M*T+x*D+v*V,s[10]=y*g+M*R+x*N+v*se,s[14]=y*S+M*L+x*z+v*he,s[3]=b*_+A*E+w*C+p*B,s[7]=b*f+A*T+w*D+p*V,s[11]=b*g+A*R+w*N+p*se,s[15]=b*S+A*L+w*z+p*he,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],m=e[14],y=e[3],M=e[7],x=e[11],v=e[15],b=l*m-c*u,A=a*m-c*d,w=a*u-l*d,p=o*m-c*h,_=o*u-l*h,f=o*d-a*h;return t*(M*b-x*A+v*w)-i*(y*b-x*p+v*_)+r*(y*A-M*p+v*f)-s*(y*w-M*_+x*f)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-i*(s*h-a*l)+r*(s*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],m=e[11],y=e[12],M=e[13],x=e[14],v=e[15],b=t*a-i*o,A=t*l-r*o,w=t*c-s*o,p=i*l-r*a,_=i*c-s*a,f=r*c-s*l,g=h*M-d*y,S=h*x-u*y,E=h*v-m*y,T=d*x-u*M,R=d*v-m*M,L=u*v-m*x,C=b*L-A*R+w*T+p*E-_*S+f*g;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/C;return e[0]=(a*L-l*R+c*T)*D,e[1]=(r*R-i*L-s*T)*D,e[2]=(M*f-x*_+v*p)*D,e[3]=(u*_-d*f-m*p)*D,e[4]=(l*E-o*L-c*S)*D,e[5]=(t*L-r*E+s*S)*D,e[6]=(x*w-y*f-v*A)*D,e[7]=(h*f-u*w+m*A)*D,e[8]=(o*R-a*E+c*g)*D,e[9]=(i*E-t*R-s*g)*D,e[10]=(y*_-M*w+v*b)*D,e[11]=(d*w-h*_-m*b)*D,e[12]=(a*S-o*T-l*g)*D,e[13]=(t*T-i*S+r*g)*D,e[14]=(M*A-y*p-x*b)*D,e[15]=(h*p-d*A+u*b)*D,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,l=e.z,c=s*o,h=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,h*a+i,h*l-r*o,0,c*l-r*a,h*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,h=o+o,d=a+a,u=s*c,m=s*h,y=s*d,M=o*h,x=o*d,v=a*d,b=l*c,A=l*h,w=l*d,p=i.x,_=i.y,f=i.z;return r[0]=(1-(M+v))*p,r[1]=(m+w)*p,r[2]=(y-A)*p,r[3]=0,r[4]=(m-w)*_,r[5]=(1-(u+v))*_,r[6]=(x+b)*_,r[7]=0,r[8]=(y+A)*f,r[9]=(x-b)*f,r[10]=(1-(u+M))*f,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let o=Ts.set(r[0],r[1],r[2]).length(),a=Ts.set(r[4],r[5],r[6]).length(),l=Ts.set(r[8],r[9],r[10]).length();s<0&&(o=-o),Ai.copy(this);let c=1/o,h=1/a,d=1/l;return Ai.elements[0]*=c,Ai.elements[1]*=c,Ai.elements[2]*=c,Ai.elements[4]*=h,Ai.elements[5]*=h,Ai.elements[6]*=h,Ai.elements[8]*=d,Ai.elements[9]*=d,Ai.elements[10]*=d,t.setFromRotationMatrix(Ai),i.x=o,i.y=a,i.z=l,this}makePerspective(e,t,i,r,s,o,a=di,l=!1){let c=this.elements,h=2*s/(t-e),d=2*s/(i-r),u=(t+e)/(t-e),m=(i+r)/(i-r),y,M;if(l)y=s/(o-s),M=o*s/(o-s);else if(a===di)y=-(o+s)/(o-s),M=-2*o*s/(o-s);else if(a===Xs)y=-o/(o-s),M=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=y,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=di,l=!1){let c=this.elements,h=2/(t-e),d=2/(i-r),u=-(t+e)/(t-e),m=-(i+r)/(i-r),y,M;if(l)y=1/(o-s),M=o/(o-s);else if(a===di)y=-2/(o-s),M=-(o+s)/(o-s);else if(a===Xs)y=-1/(o-s),M=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=y,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};ql.prototype.isMatrix4=!0;var Ht=ql,Ts=new K,Ai=new Ht,q0=new K(0,0,0),Z0=new K(1,1,1),wr=new K,Wa=new K,ni=new K,Kf=new Ht,jf=new Oi,Bi=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],h=r[9],d=r[2],u=r[6],m=r[10];switch(t){case"XYZ":this._y=Math.asin(Pt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Pt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(Pt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Pt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,m),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Pt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-Pt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,m),this._y=0);break;default:ct("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Kf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Kf,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return jf.setFromEuler(this),this.setFromQuaternion(jf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Bi.DEFAULT_ORDER="XYZ";var qo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},J0=0,$f=new K,As=new Oi,nr=new Ht,Xa=new K,Lo=new K,K0=new K,j0=new Oi,Qf=new K(1,0,0),ed=new K(0,1,0),td=new K(0,0,1),nd={type:"added"},$0={type:"removed"},Es={type:"childadded",child:null},bh={type:"childremoved",child:null},Kt=class n extends ki{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:J0++}),this.uuid=ls(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new K,t=new Bi,i=new Oi,r=new K(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ht},normalMatrix:{value:new dt}}),this.matrix=new Ht,this.matrixWorld=new Ht,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new qo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return As.setFromAxisAngle(e,t),this.quaternion.multiply(As),this}rotateOnWorldAxis(e,t){return As.setFromAxisAngle(e,t),this.quaternion.premultiply(As),this}rotateX(e){return this.rotateOnAxis(Qf,e)}rotateY(e){return this.rotateOnAxis(ed,e)}rotateZ(e){return this.rotateOnAxis(td,e)}translateOnAxis(e,t){return $f.copy(e).applyQuaternion(this.quaternion),this.position.add($f.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Qf,e)}translateY(e){return this.translateOnAxis(ed,e)}translateZ(e){return this.translateOnAxis(td,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(nr.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Xa.copy(e):Xa.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Lo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?nr.lookAt(Lo,Xa,this.up):nr.lookAt(Xa,Lo,this.up),this.quaternion.setFromRotationMatrix(nr),r&&(nr.extractRotation(r.matrixWorld),As.setFromRotationMatrix(nr),this.quaternion.premultiply(As.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ut("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(nd),Es.child=e,this.dispatchEvent(Es),Es.child=null):ut("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent($0),bh.child=e,this.dispatchEvent(bh),bh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),nr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),nr.multiply(e.parent.matrixWorld)),e.applyMatrix4(nr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(nd),Es.child=e,this.dispatchEvent(Es),Es.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Lo,e,K0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Lo,j0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),d=o(e.shapes),u=o(e.skeletons),m=o(e.animations),y=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),m.length>0&&(i.animations=m),y.length>0&&(i.nodes=y)}return i.object=r,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Kt.DEFAULT_UP=new K(0,1,0);Kt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Kt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var lr=class extends Kt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Q0={type:"move"},Js=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new lr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new lr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new K,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new K),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new lr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new K,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new K,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let M of e.hand.values()){let x=t.getJointPose(M,i),v=this._getHandJoint(c,M);x!==null&&(v.matrix.fromArray(x.transform.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=x.radius),v.visible=x!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),m=.02,y=.005;c.inputState.pinching&&u>m+y?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=m-y&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Q0)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new lr;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},lp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Tr={h:0,s:0,l:0},Ya={h:0,s:0,l:0};function Sh(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var nt=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=tn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ct.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=Ct.workingColorSpace){return this.r=e,this.g=t,this.b=i,Ct.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=Ct.workingColorSpace){if(e=H0(e,1),t=Pt(t,0,1),i=Pt(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=Sh(o,s,e+1/3),this.g=Sh(o,s,e),this.b=Sh(o,s,e-1/3)}return Ct.colorSpaceToWorking(this,r),this}setStyle(e,t=tn){function i(s){s!==void 0&&parseFloat(s)<1&&ct("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:ct("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);ct("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=tn){let i=lp[e.toLowerCase()];return i!==void 0?this.setHex(i,t):ct("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=cr(e.r),this.g=cr(e.g),this.b=cr(e.b),this}copyLinearToSRGB(e){return this.r=Hs(e.r),this.g=Hs(e.g),this.b=Hs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=tn){return Ct.workingToColorSpace(Fn.copy(this),e),Math.round(Pt(Fn.r*255,0,255))*65536+Math.round(Pt(Fn.g*255,0,255))*256+Math.round(Pt(Fn.b*255,0,255))}getHexString(e=tn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ct.workingColorSpace){Ct.workingToColorSpace(Fn.copy(this),t);let i=Fn.r,r=Fn.g,s=Fn.b,o=Math.max(i,r,s),a=Math.min(i,r,s),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case i:l=(r-s)/d+(r<s?6:0);break;case r:l=(s-i)/d+2;break;case s:l=(i-r)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Ct.workingColorSpace){return Ct.workingToColorSpace(Fn.copy(this),t),e.r=Fn.r,e.g=Fn.g,e.b=Fn.b,e}getStyle(e=tn){Ct.workingToColorSpace(Fn.copy(this),e);let t=Fn.r,i=Fn.g,r=Fn.b;return e!==tn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Tr),this.setHSL(Tr.h+e,Tr.s+t,Tr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Tr),e.getHSL(Ya);let i=xh(Tr.h,Ya.h,t),r=xh(Tr.s,Ya.s,t),s=xh(Tr.l,Ya.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Fn=new nt;nt.NAMES=lp;var Zo=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new nt(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Ks=class extends Kt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Bi,this.environmentIntensity=1,this.environmentRotation=new Bi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ei=new K,ir=new K,wh=new K,rr=new K,Cs=new K,Rs=new K,id=new K,Th=new K,Ah=new K,Eh=new K,Ch=new $t,Rh=new $t,Ph=new $t,ar=class n{constructor(e=new K,t=new K,i=new K){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Ei.subVectors(e,t),r.cross(Ei);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Ei.subVectors(r,t),ir.subVectors(i,t),wh.subVectors(e,t);let o=Ei.dot(Ei),a=Ei.dot(ir),l=Ei.dot(wh),c=ir.dot(ir),h=ir.dot(wh),d=o*c-a*a;if(d===0)return s.set(0,0,0),null;let u=1/d,m=(c*l-a*h)*u,y=(o*h-a*l)*u;return s.set(1-m-y,y,m)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,rr)===null?!1:rr.x>=0&&rr.y>=0&&rr.x+rr.y<=1}static getInterpolation(e,t,i,r,s,o,a,l){return this.getBarycoord(e,t,i,r,rr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,rr.x),l.addScaledVector(o,rr.y),l.addScaledVector(a,rr.z),l)}static getInterpolatedAttribute(e,t,i,r,s,o){return Ch.setScalar(0),Rh.setScalar(0),Ph.setScalar(0),Ch.fromBufferAttribute(e,t),Rh.fromBufferAttribute(e,i),Ph.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Ch,s.x),o.addScaledVector(Rh,s.y),o.addScaledVector(Ph,s.z),o}static isFrontFacing(e,t,i,r){return Ei.subVectors(i,t),ir.subVectors(e,t),Ei.cross(ir).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ei.subVectors(this.c,this.b),ir.subVectors(this.a,this.b),Ei.cross(ir).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,o,a;Cs.subVectors(r,i),Rs.subVectors(s,i),Th.subVectors(e,i);let l=Cs.dot(Th),c=Rs.dot(Th);if(l<=0&&c<=0)return t.copy(i);Ah.subVectors(e,r);let h=Cs.dot(Ah),d=Rs.dot(Ah);if(h>=0&&d<=h)return t.copy(r);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(i).addScaledVector(Cs,o);Eh.subVectors(e,s);let m=Cs.dot(Eh),y=Rs.dot(Eh);if(y>=0&&m<=y)return t.copy(s);let M=m*c-l*y;if(M<=0&&c>=0&&y<=0)return a=c/(c-y),t.copy(i).addScaledVector(Rs,a);let x=h*y-m*d;if(x<=0&&d-h>=0&&m-y>=0)return id.subVectors(s,r),a=(d-h)/(d-h+(m-y)),t.copy(r).addScaledVector(id,a);let v=1/(x+M+u);return o=M*v,a=u*v,t.copy(i).addScaledVector(Cs,o).addScaledVector(Rs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Gi=class{constructor(e=new K(1/0,1/0,1/0),t=new K(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Ci.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Ci.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Ci.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Ci):Ci.fromBufferAttribute(s,o),Ci.applyMatrix4(e.matrixWorld),this.expandByPoint(Ci);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),qa.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),qa.copy(i.boundingBox)),qa.applyMatrix4(e.matrixWorld),this.union(qa)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ci),Ci.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Do),Za.subVectors(this.max,Do),Ps.subVectors(e.a,Do),Is.subVectors(e.b,Do),Ls.subVectors(e.c,Do),Ar.subVectors(Is,Ps),Er.subVectors(Ls,Is),Kr.subVectors(Ps,Ls);let t=[0,-Ar.z,Ar.y,0,-Er.z,Er.y,0,-Kr.z,Kr.y,Ar.z,0,-Ar.x,Er.z,0,-Er.x,Kr.z,0,-Kr.x,-Ar.y,Ar.x,0,-Er.y,Er.x,0,-Kr.y,Kr.x,0];return!Ih(t,Ps,Is,Ls,Za)||(t=[1,0,0,0,1,0,0,0,1],!Ih(t,Ps,Is,Ls,Za))?!1:(Ja.crossVectors(Ar,Er),t=[Ja.x,Ja.y,Ja.z],Ih(t,Ps,Is,Ls,Za))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ci).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ci).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(sr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),sr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),sr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),sr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),sr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),sr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),sr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),sr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(sr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},sr=[new K,new K,new K,new K,new K,new K,new K,new K],Ci=new K,qa=new Gi,Ps=new K,Is=new K,Ls=new K,Ar=new K,Er=new K,Kr=new K,Do=new K,Za=new K,Ja=new K,jr=new K;function Ih(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){jr.fromArray(n,s);let a=r.x*Math.abs(jr.x)+r.y*Math.abs(jr.y)+r.z*Math.abs(jr.z),l=e.dot(jr),c=t.dot(jr),h=i.dot(jr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var hn=new K,Ka=new ht,eg=0,rn=class extends ki{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:eg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=gu,this.updateRanges=[],this.gpuType=mi,this.version=0,this._normalizationScale=e!==void 0?Dc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ka.fromBufferAttribute(this,t),Ka.applyMatrix3(e),this.setXY(t,Ka.x,Ka.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)hn.fromBufferAttribute(this,t),hn.applyMatrix3(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)hn.fromBufferAttribute(this,t),hn.applyMatrix4(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)hn.fromBufferAttribute(this,t),hn.applyNormalMatrix(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)hn.fromBufferAttribute(this,t),hn.transformDirection(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):op(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):ap(e,this.array)}};var Jo=class extends rn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Ko=class extends rn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var pt=class extends rn{constructor(e,t,i){super(new Float32Array(e),t,i)}},tg=new Gi,No=new K,Lh=new K,ur=class{constructor(e=new K,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):tg.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;No.subVectors(e,this.center);let t=No.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(No,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Lh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(No.copy(e.center).add(Lh)),this.expandByPoint(No.copy(e.center).sub(Lh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ng=0,fi=new Ht,Dh=new Kt,Ds=new K,ii=new Gi,zo=new Gi,wn=new K,Gt=class n extends ki{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ng++}),this.uuid=ls(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(G0(e)?Ko:Jo)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new dt().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return fi.makeRotationFromQuaternion(e),this.applyMatrix4(fi),this}rotateX(e){return fi.makeRotationX(e),this.applyMatrix4(fi),this}rotateY(e){return fi.makeRotationY(e),this.applyMatrix4(fi),this}rotateZ(e){return fi.makeRotationZ(e),this.applyMatrix4(fi),this}translate(e,t,i){return fi.makeTranslation(e,t,i),this.applyMatrix4(fi),this}scale(e,t,i){return fi.makeScale(e,t,i),this.applyMatrix4(fi),this}lookAt(e){return Dh.lookAt(e),Dh.updateMatrix(),this.applyMatrix4(Dh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ds).negate(),this.translate(Ds.x,Ds.y,Ds.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new pt(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&ct("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ut("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new K(-1/0,-1/0,-1/0),new K(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];ii.setFromBufferAttribute(s),this.morphTargetsRelative?(wn.addVectors(this.boundingBox.min,ii.min),this.boundingBox.expandByPoint(wn),wn.addVectors(this.boundingBox.max,ii.max),this.boundingBox.expandByPoint(wn)):(this.boundingBox.expandByPoint(ii.min),this.boundingBox.expandByPoint(ii.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ut('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ur);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ut("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new K,1/0);return}if(e){let i=this.boundingSphere.center;if(ii.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];zo.setFromBufferAttribute(a),this.morphTargetsRelative?(wn.addVectors(ii.min,zo.min),ii.expandByPoint(wn),wn.addVectors(ii.max,zo.max),ii.expandByPoint(wn)):(ii.expandByPoint(zo.min),ii.expandByPoint(zo.max))}ii.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)wn.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(wn));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)wn.fromBufferAttribute(a,c),l&&(Ds.fromBufferAttribute(e,c),wn.add(Ds)),r=Math.max(r,i.distanceToSquared(wn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&ut('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ut("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new rn(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let S=0;S<i.count;S++)a[S]=new K,l[S]=new K;let h=new K,d=new K,u=new K,m=new ht,y=new ht,M=new ht,x=new K,v=new K;function b(S,E,T){c[S]=c[E]=c[T]=1,h.fromBufferAttribute(i,S),d.fromBufferAttribute(i,E),u.fromBufferAttribute(i,T),m.fromBufferAttribute(s,S),y.fromBufferAttribute(s,E),M.fromBufferAttribute(s,T),d.sub(h),u.sub(h),y.sub(m),M.sub(m);let R=1/(y.x*M.y-M.x*y.y);isFinite(R)&&(x.copy(d).multiplyScalar(M.y).addScaledVector(u,-y.y).multiplyScalar(R),v.copy(u).multiplyScalar(y.x).addScaledVector(d,-M.x).multiplyScalar(R),a[S].add(x),a[E].add(x),a[T].add(x),l[S].add(v),l[E].add(v),l[T].add(v))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let S=0,E=A.length;S<E;++S){let T=A[S],R=T.start,L=T.count;for(let C=R,D=R+L;C<D;C+=3)b(e.getX(C+0),e.getX(C+1),e.getX(C+2))}let w=new K,p=new K,_=new K,f=new K;function g(S){_.fromBufferAttribute(r,S),f.copy(_);let E=a[S];w.copy(E),w.sub(_.multiplyScalar(_.dot(E))).normalize(),p.crossVectors(f,E);let R=p.dot(l[S])<0?-1:1;o.setXYZW(S,w.x,w.y,w.z,R)}for(let S=0,E=i.count;S<E;++S)c[S]&&g(S);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new rn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,m=i.count;u<m;u++)i.setXYZ(u,0,0,0);let r=new K,s=new K,o=new K,a=new K,l=new K,c=new K,h=new K,d=new K;if(e)for(let u=0,m=e.count;u<m;u+=3){let y=e.getX(u+0),M=e.getX(u+1),x=e.getX(u+2);r.fromBufferAttribute(t,y),s.fromBufferAttribute(t,M),o.fromBufferAttribute(t,x),h.subVectors(o,s),d.subVectors(r,s),h.cross(d),a.fromBufferAttribute(i,y),l.fromBufferAttribute(i,M),c.fromBufferAttribute(i,x),a.add(h),l.add(h),c.add(h),i.setXYZ(y,a.x,a.y,a.z),i.setXYZ(M,l.x,l.y,l.z),i.setXYZ(x,c.x,c.y,c.z)}else for(let u=0,m=t.count;u<m;u+=3)r.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),h.subVectors(o,s),d.subVectors(r,s),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)wn.fromBufferAttribute(e,t),wn.normalize(),e.setXYZ(t,wn.x,wn.y,wn.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,d=a.normalized,u=new c.constructor(l.length*h),m=0,y=0;for(let M=0,x=l.length;M<x;M++){a.isInterleavedBufferAttribute?m=l[M]*a.data.stride+a.offset:m=l[M]*h;for(let v=0;v<h;v++)u[y++]=c[m++]}return new rn(u,h,d)}if(this.index===null)return ct("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=e(l,i);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let h=0,d=c.length;h<d;h++){let u=c[h],m=e(u,i);l.push(m)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let m=c[d];h.push(m.toJSON(e.data))}h.length>0&&(r[l]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(t))}let s=e.morphAttributes;for(let c in s){let h=[],d=s[c];for(let u=0,m=d.length;u<m;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},jo=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=gu,this.updateRanges=[],this.version=0,this.uuid=ls()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=rd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(i,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=rd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function rd(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=ls()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var Yn=new K,js=class n{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r,this._normalizationScale=e!==void 0?Dc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Yn.fromBufferAttribute(this,t),Yn.applyMatrix4(e),this.setXYZ(t,Yn.x,Yn.y,Yn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Yn.fromBufferAttribute(this,t),Yn.applyNormalMatrix(e),this.setXYZ(t,Yn.x,Yn.y,Yn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Yn.fromBufferAttribute(this,t),Yn.transformDirection(e),this.setXYZ(t,Yn.x,Yn.y,Yn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){Xo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new rn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Xo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):op(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):ap(e,this.data.array)}},Nh=new K,ig=new K,rg=new dt,Ri=class{constructor(e=new K(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=Nh.subVectors(i,t).cross(ig.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let r=e.delta(Nh),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(r,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||rg.getNormalMatrix(e),r=this.coplanarPoint(Nh).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},sg=0,Pi=class extends ki{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:sg++}),this.uuid=ls(),this.name="",this.type="Material",this.blending=ao,this.side=Fr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=jh,this.blendDst=$h,this.blendEquation=ss,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new nt(0,0,0),this.blendAlpha=0,this.depthFunc=Ws,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Jd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xl,this.stencilZFail=xl,this.stencilZPass=xl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){ct(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){ct(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new nt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Ri().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ht().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ht().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},$s=class extends Pi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new nt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ns,Uo=new K,zs=new K,Us=new K,Fs=new ht,Fo=new ht,cp=new Ht,ja=new K,ko=new K,$a=new K,sd=new ht,zh=new ht,od=new ht,$o=class extends Kt{constructor(e=new $s){if(super(),this.isSprite=!0,this.type="Sprite",Ns===void 0){Ns=new Gt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new jo(t,5);Ns.setIndex([0,1,2,0,2,3]),Ns.setAttribute("position",new js(i,3,0,!1)),Ns.setAttribute("uv",new js(i,2,3,!1))}this.geometry=Ns,this.material=e,this.center=new ht(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&ut('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),zs.setFromMatrixScale(this.matrixWorld),cp.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Us.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&zs.multiplyScalar(-Us.z);let i=this.material.rotation,r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));let o=this.center;Qa(ja.set(-.5,-.5,0),Us,o,zs,r,s),Qa(ko.set(.5,-.5,0),Us,o,zs,r,s),Qa($a.set(.5,.5,0),Us,o,zs,r,s),sd.set(0,0),zh.set(1,0),od.set(1,1);let a=e.ray.intersectTriangle(ja,ko,$a,!1,Uo);if(a===null&&(Qa(ko.set(-.5,.5,0),Us,o,zs,r,s),zh.set(0,1),a=e.ray.intersectTriangle(ja,$a,ko,!1,Uo),a===null))return;let l=e.ray.origin.distanceTo(Uo);l<e.near||l>e.far||t.push({distance:l,point:Uo.clone(),uv:ar.getInterpolation(Uo,ja,ko,$a,sd,zh,od,new ht),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function Qa(n,e,t,i,r,s){Fs.subVectors(n,t).addScalar(.5).multiply(i),r!==void 0?(Fo.x=s*Fs.x-r*Fs.y,Fo.y=r*Fs.x+s*Fs.y):Fo.copy(Fs),n.copy(e),n.x+=Fo.x,n.y+=Fo.y,n.applyMatrix4(cp)}var or=new K,Uh=new K,el=new K,tl=new K,Qo=class{constructor(e=new K,t=new K(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,or)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=or.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(or.copy(this.origin).addScaledVector(this.direction,t),or.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Uh.copy(e).add(t).multiplyScalar(.5),el.copy(t).sub(e).normalize(),tl.copy(this.origin).sub(Uh);let s=e.distanceTo(t)*.5,o=-this.direction.dot(el),a=tl.dot(this.direction),l=-tl.dot(el),c=tl.lengthSq(),h=Math.abs(1-o*o),d,u,m,y;if(h>0)if(d=o*l-a,u=o*a-l,y=s*h,d>=0)if(u>=-y)if(u<=y){let M=1/h;d*=M,u*=M,m=d*(d+o*u+2*a)+u*(o*d+u+2*l)+c}else u=s,d=Math.max(0,-(o*u+a)),m=-d*d+u*(u+2*l)+c;else u=-s,d=Math.max(0,-(o*u+a)),m=-d*d+u*(u+2*l)+c;else u<=-y?(d=Math.max(0,-(-o*s+a)),u=d>0?-s:Math.min(Math.max(-s,-l),s),m=-d*d+u*(u+2*l)+c):u<=y?(d=0,u=Math.min(Math.max(-s,-l),s),m=u*(u+2*l)+c):(d=Math.max(0,-(o*s+a)),u=d>0?s:Math.min(Math.max(-s,-l),s),m=-d*d+u*(u+2*l)+c);else u=o>0?-s:s,d=Math.max(0,-(o*u+a)),m=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(Uh).addScaledVector(el,u),m}intersectSphere(e,t){if(e.radius<0)return null;or.subVectors(e.center,this.origin);let i=or.dot(this.direction),r=or.dot(or)-i*i,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,r=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,r=(e.min.x-u.x)*c),h>=0?(s=(e.min.y-u.y)*h,o=(e.max.y-u.y)*h):(s=(e.max.y-u.y)*h,o=(e.min.y-u.y)*h),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),d>=0?(a=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(a=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,or)!==null}intersectTriangle(e,t,i,r,s){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,d=e.x-o.x,u=e.y-o.y,m=e.z-o.z,y=t.x-o.x,M=t.y-o.y,x=t.z-o.z,v=i.x-o.x,b=i.y-o.y,A=i.z-o.z,w=Math.abs(l),p=Math.abs(c),_=Math.abs(h),f,g,S,E,T,R,L,C,D,N,z,B;if(w>=p&&w>=_?(S=l,R=d,D=y,B=v,l>=0?(f=c,g=h,E=u,T=m,L=M,C=x,N=b,z=A):(f=h,g=c,E=m,T=u,L=x,C=M,N=A,z=b)):p>=_?(S=c,R=u,D=M,B=b,c>=0?(f=h,g=l,E=m,T=d,L=x,C=y,N=A,z=v):(f=l,g=h,E=d,T=m,L=y,C=x,N=v,z=A)):(S=h,R=m,D=x,B=A,h>=0?(f=l,g=c,E=d,T=u,L=y,C=M,N=v,z=b):(f=c,g=l,E=u,T=d,L=M,C=y,N=b,z=v)),S===0)return null;let V=f/S,se=g/S,he=1/S,De=E-V*R,Oe=T-se*R,ae=L-V*D,W=C-se*D,J=N-V*B,Z=z-se*B,q=J*W-Z*ae,Q=De*Z-Oe*J,we=ae*Oe-W*De;if(r){if(q<0||Q<0||we<0)return null}else if((q<0||Q<0||we<0)&&(q>0||Q>0||we>0))return null;let ye=q+Q+we;if(ye===0)return null;let O=he*(q*R+Q*D+we*B);return(ye>0?O<0:O>0)?null:this.at(O/ye,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Yt=class extends Pi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bi,this.combine=ua,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ad=new Ht,$r=new Qo,nl=new ur,ld=new K,il=new K,rl=new K,sl=new K,Fh=new K,ol=new K,cd=new K,al=new K,It=class extends Kt{constructor(e=new Gt,t=new Yt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){ol.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=a[l],d=s[l];h!==0&&(Fh.fromBufferAttribute(d,e),o?ol.addScaledVector(Fh,h):ol.addScaledVector(Fh.sub(t),h))}t.add(ol)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),nl.copy(i.boundingSphere),nl.applyMatrix4(s),$r.copy(e.ray).recast(e.near),!(nl.containsPoint($r.origin)===!1&&($r.intersectSphere(nl,ld)===null||$r.origin.distanceToSquared(ld)>(e.far-e.near)**2))&&(ad.copy(s).invert(),$r.copy(e.ray).applyMatrix4(ad),!(i.boundingBox!==null&&$r.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,$r)))}_computeIntersections(e,t,i){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,d=s.attributes.normal,u=s.groups,m=s.drawRange;if(a!==null)if(Array.isArray(o))for(let y=0,M=u.length;y<M;y++){let x=u[y],v=o[x.materialIndex],b=Math.max(x.start,m.start),A=Math.min(a.count,Math.min(x.start+x.count,m.start+m.count));for(let w=b,p=A;w<p;w+=3){let _=a.getX(w),f=a.getX(w+1),g=a.getX(w+2);r=ll(this,v,e,i,c,h,d,_,f,g),r&&(r.faceIndex=Math.floor(w/3),r.face.materialIndex=x.materialIndex,t.push(r))}}else{let y=Math.max(0,m.start),M=Math.min(a.count,m.start+m.count);for(let x=y,v=M;x<v;x+=3){let b=a.getX(x),A=a.getX(x+1),w=a.getX(x+2);r=ll(this,o,e,i,c,h,d,b,A,w),r&&(r.faceIndex=Math.floor(x/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let y=0,M=u.length;y<M;y++){let x=u[y],v=o[x.materialIndex],b=Math.max(x.start,m.start),A=Math.min(l.count,Math.min(x.start+x.count,m.start+m.count));for(let w=b,p=A;w<p;w+=3){let _=w,f=w+1,g=w+2;r=ll(this,v,e,i,c,h,d,_,f,g),r&&(r.faceIndex=Math.floor(w/3),r.face.materialIndex=x.materialIndex,t.push(r))}}else{let y=Math.max(0,m.start),M=Math.min(l.count,m.start+m.count);for(let x=y,v=M;x<v;x+=3){let b=x,A=x+1,w=x+2;r=ll(this,o,e,i,c,h,d,b,A,w),r&&(r.faceIndex=Math.floor(x/3),t.push(r))}}}};function og(n,e,t,i,r,s,o,a){let l;if(e.side===Pn?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===Fr,a),l===null)return null;al.copy(a),al.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(al);return c<t.near||c>t.far?null:{distance:c,point:al.clone(),object:n}}function ll(n,e,t,i,r,s,o,a,l,c){n.getVertexPosition(a,il),n.getVertexPosition(l,rl),n.getVertexPosition(c,sl);let h=og(n,e,t,i,il,rl,sl,cd);if(h){let d=new K;ar.getBarycoord(cd,il,rl,sl,d),r&&(h.uv=ar.getInterpolatedAttribute(r,a,l,c,d,new ht)),s&&(h.uv1=ar.getInterpolatedAttribute(s,a,l,c,d,new ht)),o&&(h.normal=ar.getInterpolatedAttribute(o,a,l,c,d,new K),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new K,materialIndex:0};ar.getNormal(il,rl,sl,u.normal),h.face=u,h.barycoord=d}return h}var fr=class extends kn{constructor(e=null,t=1,i=1,r,s,o,a,l,c=An,h=An,d,u){super(null,o,a,l,c,h,r,s,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Qs=class extends rn{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ks=new Ht,hd=new Ht,cl=[],ud=new Gi,ag=new Ht,Oo=new It,Bo=new ur,ri=class extends It{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Qs(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,ag)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Gi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ks),ud.copy(e.boundingBox).applyMatrix4(ks),this.boundingBox.union(ud)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ur),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ks),Bo.copy(e.boundingSphere).applyMatrix4(ks),this.boundingSphere.union(Bo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(Oo.geometry=this.geometry,Oo.material=this.material,Oo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Bo.copy(this.boundingSphere),Bo.applyMatrix4(i),e.ray.intersectsSphere(Bo)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,ks),hd.multiplyMatrices(i,ks),Oo.matrixWorld=hd,Oo.raycast(e,cl);for(let o=0,a=cl.length;o<a;o++){let l=cl[o];l.instanceId=s,l.object=this,t.push(l)}cl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Qs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new fr(new Float32Array(r*this.count),r,this.count,ho,mi));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;return s[l]=a,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Qr=new ur,lg=new ht(.5,.5),hl=new K,Ir=class{constructor(e=new Ri,t=new Ri,i=new Ri,r=new Ri,s=new Ri,o=new Ri){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=di,i=!1){let r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],h=s[4],d=s[5],u=s[6],m=s[7],y=s[8],M=s[9],x=s[10],v=s[11],b=s[12],A=s[13],w=s[14],p=s[15];if(r[0].setComponents(c-o,m-h,v-y,p-b).normalize(),r[1].setComponents(c+o,m+h,v+y,p+b).normalize(),r[2].setComponents(c+a,m+d,v+M,p+A).normalize(),r[3].setComponents(c-a,m-d,v-M,p-A).normalize(),i)r[4].setComponents(l,u,x,w).normalize(),r[5].setComponents(c-l,m-u,v-x,p-w).normalize();else if(r[4].setComponents(c-l,m-u,v-x,p-w).normalize(),t===di)r[5].setComponents(c+l,m+u,v+x,p+w).normalize();else if(t===Xs)r[5].setComponents(l,u,x,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Qr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Qr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Qr)}intersectsSprite(e){Qr.center.set(0,0,0);let t=lg.distanceTo(e.center);return Qr.radius=.7071067811865476+t,Qr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Qr)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(hl.x=r.normal.x>0?e.max.x:e.min.x,hl.y=r.normal.y>0?e.max.y:e.min.y,hl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(hl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},fd=new Ht,Il=class n{constructor(){this.coordinateSystem=di,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){let s=t[r];fd.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new Ir),i[r].setFromProjectionMatrix(fd,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Ir),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new n().copy(this)}};var Lr=class extends Pi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new nt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},dd=new Ht,Hh=new Qo,ul=new ur,fl=new K,Vi=class extends Kt{constructor(e=new Gt,t=new Lr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ul.copy(i.boundingSphere),ul.applyMatrix4(r),ul.radius+=s,e.ray.intersectsSphere(ul)===!1)return;dd.copy(r).invert(),Hh.copy(e.ray).applyMatrix4(dd);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,d=i.attributes.position;if(c!==null){let u=Math.max(0,o.start),m=Math.min(c.count,o.start+o.count);for(let y=u,M=m;y<M;y++){let x=c.getX(y);fl.fromBufferAttribute(d,x),pd(fl,x,l,r,e,t,this)}}else{let u=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let y=u,M=m;y<M;y++)fl.fromBufferAttribute(d,y),pd(fl,y,l,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function pd(n,e,t,i,r,s,o){let a=Hh.distanceSqToPoint(n);if(a<t){let l=new K;Hh.closestPointToPoint(n,l),l.applyMatrix4(i);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var ea=class extends kn{constructor(e=[],t=os,i,r,s,o,a,l,c,h){super(e,t,i,r,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Hi=class extends kn{constructor(e,t,i,r,s,o,a,l,c){super(e,t,i,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var dr=class extends kn{constructor(e,t,i=Ii,r,s,o,a=An,l=An,c,h=hr,d=1){if(h!==hr&&h!==gr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,r,s,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Zs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ta=class extends dr{constructor(e,t=Ii,i=os,r,s,o=An,a=An,l,c=hr){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,i,r,s,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},na=class extends kn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},pi=class n extends Gt{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],h=[],d=[],u=0,m=0;y("z","y","x",-1,-1,i,t,e,o,s,0),y("z","y","x",1,-1,i,t,-e,o,s,1),y("x","z","y",1,1,e,i,t,r,o,2),y("x","z","y",1,-1,e,i,-t,r,o,3),y("x","y","z",1,-1,e,t,i,r,s,4),y("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new pt(c,3)),this.setAttribute("normal",new pt(h,3)),this.setAttribute("uv",new pt(d,2));function y(M,x,v,b,A,w,p,_,f,g,S){let E=w/f,T=p/g,R=w/2,L=p/2,C=_/2,D=f+1,N=g+1,z=0,B=0,V=new K;for(let se=0;se<N;se++){let he=se*T-L;for(let De=0;De<D;De++){let Oe=De*E-R;V[M]=Oe*b,V[x]=he*A,V[v]=C,c.push(V.x,V.y,V.z),V[M]=0,V[x]=0,V[v]=_>0?1:-1,h.push(V.x,V.y,V.z),d.push(De/f),d.push(1-se/g),z+=1}}for(let se=0;se<g;se++)for(let he=0;he<f;he++){let De=u+he+D*se,Oe=u+he+D*(se+1),ae=u+(he+1)+D*(se+1),W=u+(he+1)+D*se;l.push(De,Oe,W),l.push(Oe,ae,W),B+=6}a.addGroup(m,B,S),m+=B,u+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var eo=class n extends Gt{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);let s=[],o=[],a=[],l=[],c=new K,h=new ht;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){let m=i+d/t*r;c.x=e*Math.cos(m),c.y=e*Math.sin(m),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/e+1)/2,h.y=(o[u+1]/e+1)/2,l.push(h.x,h.y)}for(let d=1;d<=t;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new pt(o,3)),this.setAttribute("normal",new pt(a,3)),this.setAttribute("uv",new pt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},es=class n extends Gt{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let h=[],d=[],u=[],m=[],y=0,M=[],x=i/2,v=0;b(),o===!1&&(e>0&&A(!0),t>0&&A(!1)),this.setIndex(h),this.setAttribute("position",new pt(d,3)),this.setAttribute("normal",new pt(u,3)),this.setAttribute("uv",new pt(m,2));function b(){let w=new K,p=new K,_=0,f=(t-e)/i;for(let g=0;g<=s;g++){let S=[],E=g/s,T=E*(t-e)+e;for(let R=0;R<=r;R++){let L=R/r,C=L*l+a,D=Math.sin(C),N=Math.cos(C);p.x=T*D,p.y=-E*i+x,p.z=T*N,d.push(p.x,p.y,p.z),w.set(D,f,N).normalize(),u.push(w.x,w.y,w.z),m.push(L,1-E),S.push(y++)}M.push(S)}for(let g=0;g<r;g++)for(let S=0;S<s;S++){let E=M[S][g],T=M[S+1][g],R=M[S+1][g+1],L=M[S][g+1];(e>0||S!==0)&&(h.push(E,T,L),_+=3),(t>0||S!==s-1)&&(h.push(T,R,L),_+=3)}c.addGroup(v,_,0),v+=_}function A(w){let p=y,_=new ht,f=new K,g=0,S=w===!0?e:t,E=w===!0?1:-1;for(let R=1;R<=r;R++)d.push(0,x*E,0),u.push(0,E,0),m.push(.5,.5),y++;let T=y;for(let R=0;R<=r;R++){let C=R/r*l+a,D=Math.cos(C),N=Math.sin(C);f.x=S*N,f.y=x*E,f.z=S*D,d.push(f.x,f.y,f.z),u.push(0,E,0),_.x=D*.5+.5,_.y=N*.5*E+.5,m.push(_.x,_.y),y++}for(let R=0;R<r;R++){let L=p+R,C=T+R;w===!0?h.push(C,C+1,L):h.push(C+1,C,L),g+=3}c.addGroup(v,g,w===!0?1:2),v+=g}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ia=class n extends es{constructor(e=1,t=1,i=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,e,t,i,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ll=class n extends Gt{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};let s=[],o=[];a(r),c(i),h(),this.setAttribute("position",new pt(s,3)),this.setAttribute("normal",new pt(s.slice(),3)),this.setAttribute("uv",new pt(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(b){let A=new K,w=new K,p=new K;for(let _=0;_<t.length;_+=3)m(t[_+0],A),m(t[_+1],w),m(t[_+2],p),l(A,w,p,b)}function l(b,A,w,p){let _=p+1,f=[];for(let g=0;g<=_;g++){f[g]=[];let S=b.clone().lerp(w,g/_),E=A.clone().lerp(w,g/_),T=_-g;for(let R=0;R<=T;R++)R===0&&g===_?f[g][R]=S:f[g][R]=S.clone().lerp(E,R/T)}for(let g=0;g<_;g++)for(let S=0;S<2*(_-g)-1;S++){let E=Math.floor(S/2);S%2===0?(u(f[g][E+1]),u(f[g+1][E]),u(f[g][E])):(u(f[g][E+1]),u(f[g+1][E+1]),u(f[g+1][E]))}}function c(b){let A=new K;for(let w=0;w<s.length;w+=3)A.x=s[w+0],A.y=s[w+1],A.z=s[w+2],A.normalize().multiplyScalar(b),s[w+0]=A.x,s[w+1]=A.y,s[w+2]=A.z}function h(){let b=new K;for(let A=0;A<s.length;A+=3){b.x=s[A+0],b.y=s[A+1],b.z=s[A+2];let w=x(b)/2/Math.PI+.5,p=v(b)/Math.PI+.5;o.push(w,1-p)}y(),d()}function d(){for(let b=0;b<o.length;b+=6){let A=o[b+0],w=o[b+2],p=o[b+4],_=Math.max(A,w,p),f=Math.min(A,w,p);_>.9&&f<.1&&(A<.2&&(o[b+0]+=1),w<.2&&(o[b+2]+=1),p<.2&&(o[b+4]+=1))}}function u(b){s.push(b.x,b.y,b.z)}function m(b,A){let w=b*3;A.x=e[w+0],A.y=e[w+1],A.z=e[w+2]}function y(){let b=new K,A=new K,w=new K,p=new K,_=new ht,f=new ht,g=new ht;for(let S=0,E=0;S<s.length;S+=9,E+=6){b.set(s[S+0],s[S+1],s[S+2]),A.set(s[S+3],s[S+4],s[S+5]),w.set(s[S+6],s[S+7],s[S+8]),_.set(o[E+0],o[E+1]),f.set(o[E+2],o[E+3]),g.set(o[E+4],o[E+5]),p.copy(b).add(A).add(w).divideScalar(3);let T=x(p);M(_,E+0,b,T),M(f,E+2,A,T),M(g,E+4,w,T)}}function M(b,A,w,p){p<0&&b.x===1&&(o[A]=b.x-1),w.x===0&&w.z===0&&(o[A]=p/2/Math.PI+.5)}function x(b){return Math.atan2(b.z,-b.x)}function v(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}};var Wi=class n extends Ll{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var En=class n extends Gt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(i),l=Math.floor(r),c=a+1,h=l+1,d=e/a,u=t/l,m=[],y=[],M=[],x=[];for(let v=0;v<h;v++){let b=v*u-o;for(let A=0;A<c;A++){let w=A*d-s;y.push(w,-b,0),M.push(0,0,1),x.push(A/a),x.push(1-v/l)}}for(let v=0;v<l;v++)for(let b=0;b<a;b++){let A=b+c*v,w=b+c*(v+1),p=b+1+c*(v+1),_=b+1+c*v;m.push(A,w,_),m.push(w,p,_)}this.setIndex(m),this.setAttribute("position",new pt(y,3)),this.setAttribute("normal",new pt(M,3)),this.setAttribute("uv",new pt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},ts=class n extends Gt{constructor(e=.5,t=1,i=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:o},i=Math.max(3,i),r=Math.max(1,r);let a=[],l=[],c=[],h=[],d=e,u=(t-e)/r,m=new K,y=new ht;for(let M=0;M<=r;M++){for(let x=0;x<=i;x++){let v=s+x/i*o;m.x=d*Math.cos(v),m.y=d*Math.sin(v),l.push(m.x,m.y,m.z),c.push(0,0,1),y.x=(m.x/t+1)/2,y.y=(m.y/t+1)/2,h.push(y.x,y.y)}d+=u}for(let M=0;M<r;M++){let x=M*(i+1);for(let v=0;v<i;v++){let b=v+x,A=b,w=b+i+1,p=b+i+2,_=b+1;a.push(A,w,_),a.push(w,p,_)}}this.setIndex(a),this.setAttribute("position",new pt(l,3)),this.setAttribute("normal",new pt(c,3)),this.setAttribute("uv",new pt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Dr=class n extends Gt{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],d=new K,u=new K,m=[],y=[],M=[],x=[];for(let v=0;v<=i;v++){let b=[],A=v/i,w=o+A*a,p=e*Math.cos(w),_=Math.sqrt(e*e-p*p),f=0;v===0&&o===0?f=.5/t:v===i&&l===Math.PI&&(f=-.5/t);for(let g=0;g<=t;g++){let S=g/t,E=r+S*s;d.x=-_*Math.cos(E),d.y=p,d.z=_*Math.sin(E),y.push(d.x,d.y,d.z),u.copy(d).normalize(),M.push(u.x,u.y,u.z),x.push(S+f,1-A),b.push(c++)}h.push(b)}for(let v=0;v<i;v++)for(let b=0;b<t;b++){let A=h[v][b+1],w=h[v][b],p=h[v+1][b],_=h[v+1][b+1];(v!==0||o>0)&&m.push(A,w,_),(v!==i-1||l<Math.PI)&&m.push(w,p,_)}this.setIndex(m),this.setAttribute("position",new pt(y,3)),this.setAttribute("normal",new pt(M,3)),this.setAttribute("uv",new pt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var to=class n extends Gt{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s,thetaStart:o,thetaLength:a},i=Math.floor(i),r=Math.floor(r);let l=[],c=[],h=[],d=[],u=new K,m=new K,y=new K;for(let M=0;M<=i;M++){let x=o+M/i*a;for(let v=0;v<=r;v++){let b=v/r*s;m.x=(e+t*Math.cos(x))*Math.cos(b),m.y=(e+t*Math.cos(x))*Math.sin(b),m.z=t*Math.sin(x),c.push(m.x,m.y,m.z),u.x=e*Math.cos(b),u.y=e*Math.sin(b),y.subVectors(m,u).normalize(),h.push(y.x,y.y,y.z),d.push(v/r),d.push(M/i)}}for(let M=1;M<=i;M++)for(let x=1;x<=r;x++){let v=(r+1)*M+x-1,b=(r+1)*(M-1)+x-1,A=(r+1)*(M-1)+x,w=(r+1)*M+x;l.push(v,b,w),l.push(b,A,w)}this.setIndex(l),this.setAttribute("position",new pt(c,3)),this.setAttribute("normal",new pt(h,3)),this.setAttribute("uv",new pt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function cs(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];if(md(r))r.isRenderTargetTexture?(ct("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(md(r[0])){let s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();e[t][i]=s}else e[t][i]=r.slice();else e[t][i]=r}}return e}function Bn(n){let e={};for(let t=0;t<n.length;t++){let i=cs(n[t]);for(let r in i)e[r]=i[r]}return e}function md(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function cg(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function yu(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ct.workingColorSpace}var hp={clone:cs,merge:Bn},hg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ug=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,xn=class extends Pi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=hg,this.fragmentShader=ug,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=cs(e.uniforms),this.uniformsGroups=cg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new nt().setHex(r.value);break;case"v2":this.uniforms[i].value=new ht().fromArray(r.value);break;case"v3":this.uniforms[i].value=new K().fromArray(r.value);break;case"v4":this.uniforms[i].value=new $t().fromArray(r.value);break;case"m3":this.uniforms[i].value=new dt().fromArray(r.value);break;case"m4":this.uniforms[i].value=new Ht().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Dl=class extends xn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var ra=class extends Pi{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new nt(16777215),this.specular=new nt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=va,this.normalScale=new ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bi,this.combine=ua,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var On=class extends Pi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=va,this.normalScale=new ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bi,this.combine=ua,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Nl=class extends Pi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=qd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},zl=class extends Pi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Os(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function dl(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Nr=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];e:{t:{let o;n:{i:if(!(e<r)){for(let a=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=t[++i],e<r)break t}o=t.length;break n}if(!(e>=s)){let a=t[1];e<a&&(i=2,s=a);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=t[--i-1],e>=s)break t}o=i,i=0;break n}break e}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=i[s+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ul=class extends Nr{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Bh,endingEnd:Bh}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case Gh:s=e,a=2*t-i;break;case Vh:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Gh:o=e,l=2*i-t;break;case Vh:o=1,l=i+r[1]-r[0];break;default:o=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,m=this._weightNext,y=(i-t)/(r-t),M=y*y,x=M*y,v=-u*x+2*u*M-u*y,b=(1+u)*x+(-1.5-2*u)*M+(-.5+u)*y+1,A=(-1-m)*x+(1.5+m)*M+.5*y,w=m*x-m*M;for(let p=0;p!==a;++p)s[p]=v*o[h+p]+b*o[c+p]+A*o[l+p]+w*o[d+p];return s}},Fl=class extends Nr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(i-t)/(r-t),d=1-h;for(let u=0;u!==a;++u)s[u]=o[c+u]*d+o[l+u]*h;return s}},kl=class extends Nr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Ol=class extends Nr{interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,d=this.outTangents;if(!h||!d){let y=(i-t)/(r-t),M=1-y;for(let x=0;x!==a;++x)s[x]=o[c+x]*M+o[l+x]*y;return s}let u=a*2,m=e-1;for(let y=0;y!==a;++y){let M=o[c+y],x=o[l+y],v=m*u+y*2,b=d[v],A=d[v+1],w=e*u+y*2,p=h[w],_=h[w+1],f=dg(i,t,b,p,r);s[y]=up(f,M,A,_,x)}return s}};function up(n,e,t,i,r){let s=1-n;return s*s*s*e+3*s*s*n*t+3*s*n*n*i+n*n*n*r}function fg(n,e,t,i,r){let s=1-n;return 3*s*s*(t-e)+6*s*n*(i-t)+3*n*n*(r-i)}function dg(n,e,t,i,r){let s=(n-e)/(r-e);for(let o=0;o<8;o++){let a=up(s,e,t,i,r)-n;if(Math.abs(a)<1e-10)break;let l=fg(s,e,t,i,r);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-a/l))}return s}var si=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Os(t,this.TimeBufferType),this.values=Os(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Os(e.times,Array),values:Os(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r),dl(e.settings)&&(i.settings={inTangents:Os(e.settings.inTangents,Array),outTangents:Os(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new kl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Fl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ul(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ol(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Vo:t=this.InterpolantFactoryMethodDiscrete;break;case Al:t=this.InterpolantFactoryMethodLinear;break;case gl:t=this.InterpolantFactoryMethodSmooth;break;case Oh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return ct("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Vo;case this.InterpolantFactoryMethodLinear:return Al;case this.InterpolantFactoryMethodSmooth:return gl;case this.InterpolantFactoryMethodBezier:return Oh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e;dl(this.settings)&&(gd(this.settings.inTangents,e),gd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e;dl(this.settings)&&(xd(this.settings.inTangents,e),xd(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<e;)++s;for(;o!==-1&&i[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ut("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(ut("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){ut("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){ut("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(r!==void 0&&V0(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){ut("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===gl,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(r)l=!0;else{let d=a*i,u=d-i,m=d+i;for(let y=0;y!==i;++y){let M=t[d+y];if(M!==t[u+y]||M!==t[m+y]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let d=a*i,u=o*i;for(let m=0;m!==i;++m)t[u+m]=t[d+m]}++o}}if(s>0){e[o]=e[s];for(let a=s*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,dl(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function gd(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function xd(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}si.prototype.ValueTypeName="";si.prototype.TimeBufferType=Float32Array;si.prototype.ValueBufferType=Float32Array;si.prototype.DefaultInterpolation=Al;var zr=class extends si{constructor(e,t,i){super(e,t,i)}};zr.prototype.ValueTypeName="bool";zr.prototype.ValueBufferType=Array;zr.prototype.DefaultInterpolation=Vo;zr.prototype.InterpolantFactoryMethodLinear=void 0;zr.prototype.InterpolantFactoryMethodSmooth=void 0;var Bl=class extends si{constructor(e,t,i,r){super(e,t,i,r)}};Bl.prototype.ValueTypeName="color";var Gl=class extends si{constructor(e,t,i,r){super(e,t,i,r)}};Gl.prototype.ValueTypeName="number";var Vl=class extends Nr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(r-t),c=e*a;for(let h=c+a;c!==h;c+=4)Oi.slerpFlat(s,0,o,c-a,o,c,l);return s}},sa=class extends si{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new Vl(this.times,this.values,this.getValueSize(),e)}};sa.prototype.ValueTypeName="quaternion";sa.prototype.InterpolantFactoryMethodSmooth=void 0;var Ur=class extends si{constructor(e,t,i){super(e,t,i)}};Ur.prototype.ValueTypeName="string";Ur.prototype.ValueBufferType=Array;Ur.prototype.DefaultInterpolation=Vo;Ur.prototype.InterpolantFactoryMethodLinear=void 0;Ur.prototype.InterpolantFactoryMethodSmooth=void 0;var Hl=class extends si{constructor(e,t,i,r){super(e,t,i,r)}};Hl.prototype.ValueTypeName="vector";var yl={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(yd(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!yd(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function yd(n){try{let e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Wl=class{constructor(e,t,i){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let m=c[d],y=c[d+1];if(m.global&&(m.lastIndex=0),m.test(h))return y}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},fp=new Wl,no=class{constructor(e){this.manager=e!==void 0?e:fp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};no.DEFAULT_MATERIAL_NAME="__DEFAULT";var Bs=new WeakMap,Xl=class extends no{constructor(e){super(e)}load(e,t,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=yl.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0);else{let d=Bs.get(o);d===void 0&&(d=[],Bs.set(o,d)),d.push({onLoad:t,onError:r})}return o}let a=Ys("img");function l(){h(),t&&t(this);let d=Bs.get(this)||[];for(let u=0;u<d.length;u++){let m=d[u];m.onLoad&&m.onLoad(this)}Bs.delete(this),s.manager.itemEnd(e)}function c(d){h(),r&&r(d),yl.remove(`image:${e}`);let u=Bs.get(this)||[];for(let m=0;m<u.length;m++){let y=u[m];y.onError&&y.onError(d)}Bs.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),yl.add(`image:${e}`,a),s.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var oa=class extends no{constructor(e){super(e)}load(e,t,i,r){let s=new kn,o=new Xl(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},i,r),s}},io=class extends Kt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new nt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ro=class extends io{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Kt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new nt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},kh=new Ht,vd=new K,_d=new K,aa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ht(512,512),this.mapType=Kn,this.map=null,this.mapPass=null,this.matrix=new Ht,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ir,this._frameExtents=new ht(1,1),this._viewportCount=1,this._viewports=[new $t(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;vd.setFromMatrixPosition(e.matrixWorld),t.position.copy(vd),_d.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(_d),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,r){kh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(kh,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,o=r?r.z/s.x:1,a=r?r.w/s.y:1,l=r?r.x/s.x:0,c=r?r.y/s.y:0;e.coordinateSystem===Xs||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(kh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},pl=new K,ml=new Oi,Ui=new K,la=class extends Kt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ht,this.projectionMatrix=new Ht,this.projectionMatrixInverse=new Ht,this.coordinateSystem=di,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(pl,ml,Ui),Ui.x===1&&Ui.y===1&&Ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(pl,ml,Ui.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(pl,ml,Ui),Ui.x===1&&Ui.y===1&&Ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(pl,ml,Ui.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Cr=new K,Md=new ht,bd=new ht,Tn=class extends la{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=El*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(gh*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return El*2*Math.atan(Math.tan(gh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Cr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Cr.x,Cr.y).multiplyScalar(-e/Cr.z),Cr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Cr.x,Cr.y).multiplyScalar(-e/Cr.z)}getViewSize(e,t){return this.getViewBounds(e,Md,bd),t.subVectors(bd,Md)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(gh*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Wh=class extends aa{constructor(){super(new Tn(90,1,.5,500)),this.isPointLightShadow=!0}},ca=class extends io{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new Wh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},ha=class extends la{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,o=i+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Xh=class extends aa{constructor(){super(new ha(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ns=class extends io{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Kt.DEFAULT_UP),this.updateMatrix(),this.target=new Kt,this.shadow=new Xh}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Gs=-90,Vs=1,so=class extends Kt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Tn(Gs,Vs,e,t);r.layers=this.layers,this.add(r);let s=new Tn(Gs,Vs,e,t);s.layers=this.layers,this.add(s);let o=new Tn(Gs,Vs,e,t);o.layers=this.layers,this.add(o);let a=new Tn(Gs,Vs,e,t);a.layers=this.layers,this.add(a);let l=new Tn(Gs,Vs,e,t);l.layers=this.layers,this.add(l);let c=new Tn(Gs,Vs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,l]=t;for(let c of t)this.remove(c);if(e===di)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Xs)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),y=e.xr.enabled;e.xr.enabled=!1;let M=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let x=!1;e.isWebGLRenderer===!0?x=e.state.buffers.depth.getReversed():x=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=M,e.setRenderTarget(i,5,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,u,m),e.xr.enabled=y,i.texture.needsPMREMUpdate=!0}},Yl=class extends Tn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var vu="\\[\\]\\.:\\/",pg=new RegExp("["+vu+"]","g"),_u="[^"+vu+"]",mg="[^"+vu.replace("\\.","")+"]",gg=/((?:WC+[\/:])*)/.source.replace("WC",_u),xg=/(WCOD+)?/.source.replace("WCOD",mg),yg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",_u),vg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",_u),_g=new RegExp("^"+gg+xg+yg+vg+"$"),Mg=["material","materials","bones","map"],Yh=class{constructor(e,t,i){let r=i||Jt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Jt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(pg,"")}static parseTrackName(e){let t=_g.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);Mg.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ct("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){ut("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ut("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ut("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ut("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ut("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){ut("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){ut("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[r];if(o===void 0){let c=t.nodeName;ut("PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){ut("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ut("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Jt.Composite=Yh;Jt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Jt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Jt.prototype.GetterByBindingType=[Jt.prototype._getValue_direct,Jt.prototype._getValue_array,Jt.prototype._getValue_arrayElement,Jt.prototype._getValue_toArray];Jt.prototype.SetterByBindingTypeAndVersioning=[[Jt.prototype._setValue_direct,Jt.prototype._setValue_direct_setNeedsUpdate,Jt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Jt.prototype._setValue_array,Jt.prototype._setValue_array_setNeedsUpdate,Jt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Jt.prototype._setValue_arrayElement,Jt.prototype._setValue_arrayElement_setNeedsUpdate,Jt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Jt.prototype._setValue_fromArray,Jt.prototype._setValue_fromArray_setNeedsUpdate,Jt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var LM=new Float32Array(1);var Au=class Au{constructor(e,t,i,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,r){let s=this.elements;return s[0]=e,s[2]=t,s[1]=i,s[3]=r,this}};Au.prototype.isMatrix2=!0;var qh=Au;function Mu(n,e,t,i){let r=bg(i);switch(t){case uu:return n*e;case ho:return n*e/r.components*r.byteLength;case ec:return n*e/r.components*r.byteLength;case kr:return n*e*2/r.components*r.byteLength;case tc:return n*e*2/r.components*r.byteLength;case fu:return n*e*3/r.components*r.byteLength;case Di:return n*e*4/r.components*r.byteLength;case nc:return n*e*4/r.components*r.byteLength;case da:case pa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ma:case ga:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case rc:case oc:return Math.max(n,16)*Math.max(e,8)/4;case ic:case sc:return Math.max(n,8)*Math.max(e,8)/2;case ac:case lc:case hc:case uc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case cc:case xa:case fc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case dc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case pc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case mc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case gc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case xc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case yc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case vc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case _c:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Mc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case bc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Sc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case wc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Tc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Ac:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Ec:case Cc:case Rc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Pc:case Ic:return Math.ceil(n/4)*Math.ceil(e/4)*8;case ya:case Lc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function bg(n){switch(n){case Kn:case au:return{byteLength:1,components:1};case co:case lu:case Li:return{byteLength:2,components:1};case $l:case Ql:return{byteLength:2,components:4};case Ii:case jl:case mi:return{byteLength:4,components:1};case cu:case hu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?ct("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Np(){let n=null,e=!1,t=null,i=null;function r(s,o){i=n.requestAnimationFrame(r),t(s,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function Cg(n){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,d=c.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,c,h),a.onUploadCallback();let m;if(c instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)m=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?m=n.HALF_FLOAT:m=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=n.SHORT;else if(c instanceof Uint32Array)m=n.UNSIGNED_INT;else if(c instanceof Int32Array)m=n.INT;else if(c instanceof Int8Array)m=n.BYTE;else if(c instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,l,c){let h=l.array,d=l.updateRanges;if(n.bindBuffer(c,a),d.length===0)n.bufferSubData(c,0,h);else{d.sort((m,y)=>m.start-y.start);let u=0;for(let m=1;m<d.length;m++){let y=d[u],M=d[m];M.start<=y.start+y.count+1?y.count=Math.max(y.count,M.start+M.count-y.start):(++u,d[u]=M)}d.length=u+1;for(let m=0,y=d.length;m<y;m++){let M=d[m];n.bufferSubData(c,M.start*h.BYTES_PER_ELEMENT,h,M.start,M.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var Rg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Pg=`#ifdef USE_ALPHAHASH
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
#endif`,Ig=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Lg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Dg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ng=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,zg=`#ifdef USE_AOMAP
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
#endif`,Ug=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Fg=`#ifdef USE_BATCHING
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
#endif`,kg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Og=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Bg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Gg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Vg=`#ifdef USE_IRIDESCENCE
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
#endif`,Hg=`#ifdef USE_BUMPMAP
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
#endif`,Wg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Xg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Yg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,qg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Zg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Jg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Kg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,jg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,$g=`#define PI 3.141592653589793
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
} // validated`,Qg=`vec3 transformedNormal = objectNormal;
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
#endif`,e1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,t1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,n1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,i1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,r1="gl_FragColor = linearToOutputTexel( gl_FragColor );",s1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,o1=`#ifdef USE_ENVMAP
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
#endif`,a1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,l1=`#ifdef USE_ENVMAP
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
#endif`,c1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,h1=`#ifdef USE_ENVMAP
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
#endif`,u1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,f1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,d1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,p1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,m1=`#ifdef USE_GRADIENTMAP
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
}`,g1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,x1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,y1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,v1=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,_1=`#ifdef USE_ENVMAP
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
#endif`,M1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,b1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,S1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,w1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,T1=`PhysicalMaterial material;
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
#endif`,A1=`uniform sampler2D dfgLUT;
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
}`,E1=`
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
#endif`,C1=`#if defined( RE_IndirectDiffuse )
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
#endif`,R1=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,P1=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,I1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,L1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,D1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,N1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,z1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,U1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,F1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,k1=`#if defined( USE_POINTS_UV )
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
#endif`,O1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,B1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,G1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,V1=`#if defined( USE_MORPHCOLORS )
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
#endif`,H1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,W1=`#ifdef USE_MORPHTARGETS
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
#endif`,X1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Y1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,q1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Z1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,J1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,K1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,j1=`#ifdef USE_NORMALMAP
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
#endif`,$1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Q1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ex=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,tx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,nx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ix=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,rx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,sx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ox=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ax=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,lx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,cx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,hx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ux=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,fx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,dx=`float getShadowMask() {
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
}`,px=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,mx=`#ifdef USE_SKINNING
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
#endif`,gx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,xx=`#ifdef USE_SKINNING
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
#endif`,yx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,vx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,_x=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Mx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,bx=`#ifdef USE_TRANSMISSION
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
#endif`,Sx=`#ifdef USE_TRANSMISSION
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
#endif`,wx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ax=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ex=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Cx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Rx=`uniform sampler2D t2D;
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
}`,Px=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ix=`uniform float backgroundBlurriness;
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
}`,Lx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Dx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Nx=`#include <common>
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
}`,zx=`#if DEPTH_PACKING == 3200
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
}`,Ux=`#define DISTANCE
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
}`,Fx=`#define DISTANCE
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
}`,kx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ox=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bx=`uniform float scale;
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
}`,Gx=`uniform vec3 diffuse;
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
}`,Vx=`#include <common>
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
}`,Hx=`uniform vec3 diffuse;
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
}`,Wx=`#define LAMBERT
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
}`,Xx=`#define LAMBERT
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
}`,Yx=`#define MATCAP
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
}`,qx=`#define MATCAP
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
}`,Zx=`#define NORMAL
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
}`,Jx=`#define NORMAL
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
}`,Kx=`#define PHONG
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
}`,jx=`#define PHONG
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
}`,$x=`#define STANDARD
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
}`,Qx=`#define STANDARD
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
}`,ey=`#define TOON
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
}`,ty=`#define TOON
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
}`,ny=`uniform float size;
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
}`,iy=`uniform vec3 diffuse;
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
}`,ry=`#include <common>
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
}`,sy=`uniform vec3 color;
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
}`,oy=`uniform float rotation;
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
}`,ay=`uniform vec3 diffuse;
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
}`,Mt={alphahash_fragment:Rg,alphahash_pars_fragment:Pg,alphamap_fragment:Ig,alphamap_pars_fragment:Lg,alphatest_fragment:Dg,alphatest_pars_fragment:Ng,aomap_fragment:zg,aomap_pars_fragment:Ug,batching_pars_vertex:Fg,batching_vertex:kg,begin_vertex:Og,beginnormal_vertex:Bg,bsdfs:Gg,iridescence_fragment:Vg,bumpmap_pars_fragment:Hg,clipping_planes_fragment:Wg,clipping_planes_pars_fragment:Xg,clipping_planes_pars_vertex:Yg,clipping_planes_vertex:qg,color_fragment:Zg,color_pars_fragment:Jg,color_pars_vertex:Kg,color_vertex:jg,common:$g,defaultnormal_vertex:Qg,displacementmap_pars_vertex:e1,displacementmap_vertex:t1,emissivemap_fragment:n1,emissivemap_pars_fragment:i1,colorspace_fragment:r1,colorspace_pars_fragment:s1,envmap_fragment:o1,envmap_common_pars_fragment:a1,envmap_pars_fragment:l1,envmap_pars_vertex:c1,envmap_physical_pars_fragment:_1,envmap_vertex:h1,fog_vertex:u1,fog_pars_vertex:f1,fog_fragment:d1,fog_pars_fragment:p1,gradientmap_pars_fragment:m1,lightmap_pars_fragment:g1,lights_lambert_fragment:x1,lights_lambert_pars_fragment:y1,lights_pars_begin:v1,lights_toon_fragment:M1,lights_toon_pars_fragment:b1,lights_phong_fragment:S1,lights_phong_pars_fragment:w1,lights_physical_fragment:T1,lights_physical_pars_fragment:A1,lights_fragment_begin:E1,lights_fragment_maps:C1,lights_fragment_end:R1,lightprobes_pars_fragment:P1,logdepthbuf_fragment:I1,logdepthbuf_pars_fragment:L1,logdepthbuf_pars_vertex:D1,logdepthbuf_vertex:N1,map_fragment:z1,map_pars_fragment:U1,map_particle_fragment:F1,map_particle_pars_fragment:k1,metalnessmap_fragment:O1,metalnessmap_pars_fragment:B1,morphinstance_vertex:G1,morphcolor_vertex:V1,morphnormal_vertex:H1,morphtarget_pars_vertex:W1,morphtarget_vertex:X1,normal_fragment_begin:Y1,normal_fragment_maps:q1,normal_pars_fragment:Z1,normal_pars_vertex:J1,normal_vertex:K1,normalmap_pars_fragment:j1,clearcoat_normal_fragment_begin:$1,clearcoat_normal_fragment_maps:Q1,clearcoat_pars_fragment:ex,iridescence_pars_fragment:tx,opaque_fragment:nx,packing:ix,premultiplied_alpha_fragment:rx,project_vertex:sx,dithering_fragment:ox,dithering_pars_fragment:ax,roughnessmap_fragment:lx,roughnessmap_pars_fragment:cx,shadowmap_pars_fragment:hx,shadowmap_pars_vertex:ux,shadowmap_vertex:fx,shadowmask_pars_fragment:dx,skinbase_vertex:px,skinning_pars_vertex:mx,skinning_vertex:gx,skinnormal_vertex:xx,specularmap_fragment:yx,specularmap_pars_fragment:vx,tonemapping_fragment:_x,tonemapping_pars_fragment:Mx,transmission_fragment:bx,transmission_pars_fragment:Sx,uv_pars_fragment:wx,uv_pars_vertex:Tx,uv_vertex:Ax,worldpos_vertex:Ex,background_vert:Cx,background_frag:Rx,backgroundCube_vert:Px,backgroundCube_frag:Ix,cube_vert:Lx,cube_frag:Dx,depth_vert:Nx,depth_frag:zx,distance_vert:Ux,distance_frag:Fx,equirect_vert:kx,equirect_frag:Ox,linedashed_vert:Bx,linedashed_frag:Gx,meshbasic_vert:Vx,meshbasic_frag:Hx,meshlambert_vert:Wx,meshlambert_frag:Xx,meshmatcap_vert:Yx,meshmatcap_frag:qx,meshnormal_vert:Zx,meshnormal_frag:Jx,meshphong_vert:Kx,meshphong_frag:jx,meshphysical_vert:$x,meshphysical_frag:Qx,meshtoon_vert:ey,meshtoon_frag:ty,points_vert:ny,points_frag:iy,shadow_vert:ry,shadow_frag:sy,sprite_vert:oy,sprite_frag:ay},Be={common:{diffuse:{value:new nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new dt},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new dt}},envmap:{envMap:{value:null},envMapRotation:{value:new dt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new dt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new dt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new dt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new dt},normalScale:{value:new ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new dt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new dt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new dt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new dt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new nt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0},uvTransform:{value:new dt}},sprite:{diffuse:{value:new nt(16777215)},opacity:{value:1},center:{value:new ht(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new dt},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0}}},qi={basic:{uniforms:Bn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.fog]),vertexShader:Mt.meshbasic_vert,fragmentShader:Mt.meshbasic_frag},lambert:{uniforms:Bn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new nt(0)},envMapIntensity:{value:1}}]),vertexShader:Mt.meshlambert_vert,fragmentShader:Mt.meshlambert_frag},phong:{uniforms:Bn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new nt(0)},specular:{value:new nt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Mt.meshphong_vert,fragmentShader:Mt.meshphong_frag},standard:{uniforms:Bn([Be.common,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.roughnessmap,Be.metalnessmap,Be.fog,Be.lights,{emissive:{value:new nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Mt.meshphysical_vert,fragmentShader:Mt.meshphysical_frag},toon:{uniforms:Bn([Be.common,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.gradientmap,Be.fog,Be.lights,{emissive:{value:new nt(0)}}]),vertexShader:Mt.meshtoon_vert,fragmentShader:Mt.meshtoon_frag},matcap:{uniforms:Bn([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,{matcap:{value:null}}]),vertexShader:Mt.meshmatcap_vert,fragmentShader:Mt.meshmatcap_frag},points:{uniforms:Bn([Be.points,Be.fog]),vertexShader:Mt.points_vert,fragmentShader:Mt.points_frag},dashed:{uniforms:Bn([Be.common,Be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Mt.linedashed_vert,fragmentShader:Mt.linedashed_frag},depth:{uniforms:Bn([Be.common,Be.displacementmap]),vertexShader:Mt.depth_vert,fragmentShader:Mt.depth_frag},normal:{uniforms:Bn([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,{opacity:{value:1}}]),vertexShader:Mt.meshnormal_vert,fragmentShader:Mt.meshnormal_frag},sprite:{uniforms:Bn([Be.sprite,Be.fog]),vertexShader:Mt.sprite_vert,fragmentShader:Mt.sprite_frag},background:{uniforms:{uvTransform:{value:new dt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Mt.background_vert,fragmentShader:Mt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new dt}},vertexShader:Mt.backgroundCube_vert,fragmentShader:Mt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Mt.cube_vert,fragmentShader:Mt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Mt.equirect_vert,fragmentShader:Mt.equirect_frag},distance:{uniforms:Bn([Be.common,Be.displacementmap,{referencePosition:{value:new K},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Mt.distance_vert,fragmentShader:Mt.distance_frag},shadow:{uniforms:Bn([Be.lights,Be.fog,{color:{value:new nt(0)},opacity:{value:1}}]),vertexShader:Mt.shadow_vert,fragmentShader:Mt.shadow_frag}};qi.physical={uniforms:Bn([qi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new dt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new dt},clearcoatNormalScale:{value:new ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new dt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new dt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new dt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new dt},sheen:{value:0},sheenColor:{value:new nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new dt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new dt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new dt},transmissionSamplerSize:{value:new ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new dt},attenuationDistance:{value:0},attenuationColor:{value:new nt(0)},specularColor:{value:new nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new dt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new dt},anisotropyVector:{value:new ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new dt}}]),vertexShader:Mt.meshphysical_vert,fragmentShader:Mt.meshphysical_frag};var Nc={r:0,b:0,g:0},ly=new Ht,zp=new dt;zp.set(-1,0,0,0,1,0,0,0,1);function cy(n,e,t,i,r,s){let o=new nt(0),a=r===!0?0:1,l,c,h=null,d=0,u=null;function m(b){let A=b.isScene===!0?b.background:null;if(A&&A.isTexture){let w=b.backgroundBlurriness>0;A=e.get(A,w)}return A}function y(b){let A=!1,w=m(b);w===null?x(o,a):w&&w.isColor&&(x(w,1),A=!0);let p=n.xr.getEnvironmentBlendMode();p==="additive"?t.buffers.color.setClear(0,0,0,1,s):p==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||A)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function M(b,A){let w=m(A);w&&w.isCubeTexture?(c===void 0&&(c=new It(new pi(1,1,1),new xn({name:"BackgroundCubeMaterial",uniforms:cs(qi.backgroundCube.uniforms),vertexShader:qi.backgroundCube.vertexShader,fragmentShader:qi.backgroundCube.fragmentShader,side:Pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(p,_,f){this.matrixWorld.copyPosition(f.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=w,c.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(ly.makeRotationFromEuler(A.backgroundRotation)).transpose(),w.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(zp),c.material.toneMapped=Ct.getTransfer(w.colorSpace)!==Bt,(h!==w||d!==w.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=w,d=w.version,u=n.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):w&&w.isTexture&&(l===void 0&&(l=new It(new En(2,2),new xn({name:"BackgroundMaterial",uniforms:cs(qi.background.uniforms),vertexShader:qi.background.vertexShader,fragmentShader:qi.background.fragmentShader,side:Fr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=w,l.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,l.material.toneMapped=Ct.getTransfer(w.colorSpace)!==Bt,w.matrixAutoUpdate===!0&&w.updateMatrix(),l.material.uniforms.uvTransform.value.copy(w.matrix),(h!==w||d!==w.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=w,d=w.version,u=n.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function x(b,A){b.getRGB(Nc,yu(n)),t.buffers.color.setClear(Nc.r,Nc.g,Nc.b,A,s)}function v(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(b,A=1){o.set(b),a=A,x(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(b){a=b,x(o,a)},render:y,addToRenderList:M,dispose:v}}function hy(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=u(null),s=r,o=!1;function a(T,R,L,C,D){let N=!1,z=d(T,C,L,R);s!==z&&(s=z,c(s.object)),N=m(T,C,L,D),N&&y(T,C,L,D),D!==null&&e.update(D,n.ELEMENT_ARRAY_BUFFER),(N||o)&&(o=!1,w(T,R,L,C),D!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(D).buffer))}function l(){return n.createVertexArray()}function c(T){return n.bindVertexArray(T)}function h(T){return n.deleteVertexArray(T)}function d(T,R,L,C){let D=C.wireframe===!0,N=i[R.id];N===void 0&&(N={},i[R.id]=N);let z=T.isInstancedMesh===!0?T.id:0,B=N[z];B===void 0&&(B={},N[z]=B);let V=B[L.id];V===void 0&&(V={},B[L.id]=V);let se=V[D];return se===void 0&&(se=u(l()),V[D]=se),se}function u(T){let R=[],L=[],C=[];for(let D=0;D<t;D++)R[D]=0,L[D]=0,C[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:L,attributeDivisors:C,object:T,attributes:{},index:null}}function m(T,R,L,C){let D=s.attributes,N=R.attributes,z=0,B=L.getAttributes();for(let V in B)if(B[V].location>=0){let he=D[V],De=N[V];if(De===void 0&&(V==="instanceMatrix"&&T.instanceMatrix&&(De=T.instanceMatrix),V==="instanceColor"&&T.instanceColor&&(De=T.instanceColor)),he===void 0||he.attribute!==De||De&&he.data!==De.data)return!0;z++}return s.attributesNum!==z||s.index!==C}function y(T,R,L,C){let D={},N=R.attributes,z=0,B=L.getAttributes();for(let V in B)if(B[V].location>=0){let he=N[V];he===void 0&&(V==="instanceMatrix"&&T.instanceMatrix&&(he=T.instanceMatrix),V==="instanceColor"&&T.instanceColor&&(he=T.instanceColor));let De={};De.attribute=he,he&&he.data&&(De.data=he.data),D[V]=De,z++}s.attributes=D,s.attributesNum=z,s.index=C}function M(){let T=s.newAttributes;for(let R=0,L=T.length;R<L;R++)T[R]=0}function x(T){v(T,0)}function v(T,R){let L=s.newAttributes,C=s.enabledAttributes,D=s.attributeDivisors;L[T]=1,C[T]===0&&(n.enableVertexAttribArray(T),C[T]=1),D[T]!==R&&(n.vertexAttribDivisor(T,R),D[T]=R)}function b(){let T=s.newAttributes,R=s.enabledAttributes;for(let L=0,C=R.length;L<C;L++)R[L]!==T[L]&&(n.disableVertexAttribArray(L),R[L]=0)}function A(T,R,L,C,D,N,z){z===!0?n.vertexAttribIPointer(T,R,L,D,N):n.vertexAttribPointer(T,R,L,C,D,N)}function w(T,R,L,C){M();let D=C.attributes,N=L.getAttributes(),z=R.defaultAttributeValues;for(let B in N){let V=N[B];if(V.location>=0){let se=D[B];if(se===void 0&&(B==="instanceMatrix"&&T.instanceMatrix&&(se=T.instanceMatrix),B==="instanceColor"&&T.instanceColor&&(se=T.instanceColor)),se!==void 0){let he=se.normalized,De=se.itemSize,Oe=e.get(se);if(Oe===void 0)continue;let ae=Oe.buffer,W=Oe.type,J=Oe.bytesPerElement,Z=W===n.INT||W===n.UNSIGNED_INT||se.gpuType===jl;if(se.isInterleavedBufferAttribute){let q=se.data,Q=q.isInterleavedBuffer===!0?q.stride:q.itemSize,we=se.offset;if(q.isInstancedInterleavedBuffer||q.isInstancedBufferAttribute){for(let ye=0;ye<V.locationSize;ye++)v(V.location+ye,q.meshPerAttribute);T.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let ye=0;ye<V.locationSize;ye++)x(V.location+ye);n.bindBuffer(n.ARRAY_BUFFER,ae);for(let ye=0;ye<V.locationSize;ye++)A(V.location+ye,De/V.locationSize,W,he,Q*J,(we+De/V.locationSize*ye)*J,Z)}else{if(se.isInstancedBufferAttribute){for(let q=0;q<V.locationSize;q++)v(V.location+q,se.meshPerAttribute);T.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let q=0;q<V.locationSize;q++)x(V.location+q);n.bindBuffer(n.ARRAY_BUFFER,ae);for(let q=0;q<V.locationSize;q++)A(V.location+q,De/V.locationSize,W,he,De*J,De/V.locationSize*q*J,Z)}}else if(z!==void 0){let he=z[B];if(he!==void 0)switch(he.length){case 2:n.vertexAttrib2fv(V.location,he);break;case 3:n.vertexAttrib3fv(V.location,he);break;case 4:n.vertexAttrib4fv(V.location,he);break;default:n.vertexAttrib1fv(V.location,he)}}}}b()}function p(){S();for(let T in i){let R=i[T];for(let L in R){let C=R[L];for(let D in C){let N=C[D];for(let z in N)h(N[z].object),delete N[z];delete C[D]}}delete i[T]}}function _(T){if(i[T.id]===void 0)return;let R=i[T.id];for(let L in R){let C=R[L];for(let D in C){let N=C[D];for(let z in N)h(N[z].object),delete N[z];delete C[D]}}delete i[T.id]}function f(T){for(let R in i){let L=i[R];for(let C in L){let D=L[C];if(D[T.id]===void 0)continue;let N=D[T.id];for(let z in N)h(N[z].object),delete N[z];delete D[T.id]}}}function g(T){for(let R in i){let L=i[R],C=T.isInstancedMesh===!0?T.id:0,D=L[C];if(D!==void 0){for(let N in D){let z=D[N];for(let B in z)h(z[B].object),delete z[B];delete D[N]}delete L[C],Object.keys(L).length===0&&delete i[R]}}}function S(){E(),o=!0,s!==r&&(s=r,c(s.object))}function E(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:S,resetDefaultState:E,dispose:p,releaseStatesOfGeometry:_,releaseStatesOfObject:g,releaseStatesOfProgram:f,initAttributes:M,enableAttribute:x,disableUnusedAttributes:b}}function uy(n,e,t){let i;function r(l){i=l}function s(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function o(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let m=0;m<h;m++)u+=c[m];t.update(u,i,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function fy(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let f=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(f.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(f){return!(f!==Di&&i.convert(f)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(f){let g=f===Li&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(f!==Kn&&f!==mi&&!g&&i.convert(f)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(f){if(f==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";f="mediump"}return f==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(ct("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&ct("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&ct("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=n.getParameter(n.MAX_TEXTURE_SIZE),x=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),v=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),A=n.getParameter(n.MAX_VARYING_VECTORS),w=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),p=n.getParameter(n.MAX_SAMPLES),_=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:m,maxVertexTextures:y,maxTextureSize:M,maxCubemapSize:x,maxAttributes:v,maxVertexUniforms:b,maxVaryings:A,maxFragmentUniforms:w,maxSamples:p,samples:_}}function dy(n){let e=this,t=null,i=0,r=!1,s=!1,o=new Ri,a=new dt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let m=d.length!==0||u||i!==0||r;return r=u,i=d.length,m},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,m){let y=d.clippingPlanes,M=d.clipIntersection,x=d.clipShadows,v=n.get(d);if(!r||y===null||y.length===0||s&&!x)s?h(null):c();else{let b=s?0:i,A=b*4,w=v.clippingState||null;l.value=w,w=h(y,u,A,m);for(let p=0;p!==A;++p)w[p]=t[p];v.clippingState=w,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(d,u,m,y){let M=d!==null?d.length:0,x=null;if(M!==0){if(x=l.value,y!==!0||x===null){let v=m+M*4,b=u.matrixWorldInverse;a.getNormalMatrix(b),(x===null||x.length<v)&&(x=new Float32Array(v));for(let A=0,w=m;A!==M;++A,w+=4)o.copy(d[A]).applyMatrix4(b,a),o.normal.toArray(x,w),x[w+3]=o.constant}l.value=x,l.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,x}}var ba=class extends qn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new ea(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new pi(5,5,5),s=new xn({name:"CubemapFromEquirect",uniforms:cs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Pn,blending:rs});s.uniforms.tEquirect.value=t;let o=new It(r,s),a=t.minFilter;return t.minFilter===mr&&(t.minFilter=un),new so(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}},dp=256,py=3,my=20,Up=256,Fp=16,gy=3,xy=new K,yy=new nt,Uc=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new so(1,10,null),this._boxMesh=new It(new pi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){let{size:o=256,position:a=xy}=s,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,m=l.autoClearDepth,y=l.autoClearStencil,M=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,M===null&&(e.background=l.getClearColor(yy));let x=new so(i,r,h);return x.position.copy(a),x.update(l,e),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=m,l.autoClearStencil=y,e.background=M,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=mp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(dp,sp(e))}_fromTexture(e,t){e.mapping===os||e.mapping===lo?this._setSize(e.image.length===0?dp:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=pp(e,!1,!1),i=Math.log2(e)-py;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=pp(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===os||e.mapping===lo?(this._cubemapMaterial===null&&(this._cubemapMaterial=gp()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=mp()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=vy(),this._integrationMaterial=_y());let t=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/Fp);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-gy)s.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(Up*Math.pow(a,4)))+.5:0;r.roughness.value=a,r.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=My());let i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,i),r.envMap.value=e.texture,this._renderCube(s,0,i)}};function pp(n,e,t){return new ba(n,{minFilter:mr,generateMipmaps:e,type:Li,colorSpace:Ho,depthBuffer:t})}function Sa(n,e,t){return new xn({name:n,uniforms:e,vertexShader:Mt.cube_vert,fragmentShader:t,side:Pn,blending:rs,depthTest:!1,depthWrite:!1})}function vy(){return Sa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Up}u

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
	`)}function _y(){return Sa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Fp}},`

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
	`)}function My(){return Sa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${my}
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
	`)}function mp(){return Sa("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function gp(){return Sa("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function by(n){let e=new WeakMap,t=new WeakMap,i=null;function r(u,m=!1){return u==null?null:m?o(u):s(u)}function s(u){if(u&&u.isTexture){let m=u.mapping;if(m===Zl||m===Jl)if(e.has(u)){let y=e.get(u).texture;return a(y,u.mapping)}else{let y=u.image;if(y&&y.height>0){let M=new ba(y.height);return M.fromEquirectangularTexture(n,u),e.set(u,M),u.addEventListener("dispose",c),a(M.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let m=u.mapping,y=m===Zl||m===Jl,M=m===os||m===lo;if(y||M){let x=t.get(u),v=x!==void 0?x.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==v)return i===null&&(i=new Uc(n)),x=y?i.fromEquirectangular(u,x):i.fromCubemap(u,x),x.texture.pmremVersion=u.pmremVersion,t.set(u,x),x.texture;if(x!==void 0)return x.texture;{let b=u.image;return y&&b&&b.height>0||M&&b&&l(b)?(i===null&&(i=new Uc(n)),x=y?i.fromEquirectangular(u):i.fromCubemap(u),x.texture.pmremVersion=u.pmremVersion,t.set(u,x),u.addEventListener("dispose",h),x.texture):null}}}return u}function a(u,m){return m===Zl?u.mapping=os:m===Jl&&(u.mapping=lo),u}function l(u){let m=0,y=6;for(let M=0;M<y;M++)u[M]!==void 0&&m++;return m===y}function c(u){let m=u.target;m.removeEventListener("dispose",c);let y=e.get(m);y!==void 0&&(e.delete(m),y.dispose())}function h(u){let m=u.target;m.removeEventListener("dispose",h);let y=t.get(m);y!==void 0&&(t.delete(m),y.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:d}}function Sy(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&Go("WebGLRenderer: "+i+" extension not supported."),r}}}function wy(n,e,t,i){let r={},s=new WeakMap,o=new FinalizationRegistry(y=>delete r[y]);function a(y){l(y.target)}function l(y){y.index!==null&&e.remove(y.index);for(let x in y.attributes)e.remove(y.attributes[x]);y.removeEventListener("dispose",a),delete r[y.id],o.unregister(y);let M=s.get(y);M&&(e.remove(M),s.delete(y)),i.releaseStatesOfGeometry(y),y.isInstancedBufferGeometry===!0&&delete y._maxInstanceCount,t.memory.geometries--}function c(y,M){return r[M.id]!==void 0||(M.addEventListener("dispose",a),r[M.id]=new WeakRef(M),o.register(M,M.id,M),t.memory.geometries++),M}function h(y){let M=y.attributes;for(let x in M)e.update(M[x],n.ARRAY_BUFFER)}function d(y){let M=y.index,x=y.attributes.position,v=0;if(x===void 0)return;let b=M!==null?M.array.length:x.array.length/3-1,A=x.count>=65535?Ko:Jo,w=new A(Math.ceil(b/3)*6,1),p=w.array;if(M!==null){let f=M.array;v=M.version;for(let g=0,S=0;g<b;g+=3){let E=f[g+0],T=f[g+1],R=f[g+2];p[S++]=E,p[S++]=T,p[S++]=T,p[S++]=R,p[S++]=R,p[S++]=E}}else{v=x.version;for(let f=0,g=0;f<b;f+=3){let S=f+0,E=f+1,T=f+2;p[g++]=S,p[g++]=E,p[g++]=E,p[g++]=T,p[g++]=T,p[g++]=S}}w.version=v;let _=s.get(y);_&&e.remove(_),s.set(y,w)}function u(y){let M=s.get(y);if(M){let x=y.index;x!==null&&M.version<x.version&&d(y)}else d(y);return s.get(y)}function m(){for(let y in r){let M=r[y].deref();M!==void 0&&l(M)}}return{get:c,update:h,getWireframeAttribute:u,dispose:m}}function Ty(n,e,t){let i;function r(d){i=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function l(d,u){n.drawElements(i,u,s,d*o),t.update(u,i,1)}function c(d,u,m){m!==0&&(n.drawElementsInstanced(i,u,s,d*o,m),t.update(u,i,m))}function h(d,u,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,s,d,0,m);let M=0;for(let x=0;x<m;x++)M+=u[x];t.update(M,i,1)}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Ay(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:ut("WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function Ey(n,e,t){let i=new WeakMap,r=new $t;function s(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,u=i.get(a);if(u===void 0||u.count!==d){let S=function(){f.dispose(),i.delete(a),a.removeEventListener("dispose",S)};u!==void 0&&u.texture.dispose();let m=a.morphAttributes.position!==void 0,y=a.morphAttributes.normal!==void 0,M=a.morphAttributes.color!==void 0,x=a.morphAttributes.position||[],v=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],A=0;m===!0&&(A=1),y===!0&&(A=2),M===!0&&(A=3);let w=a.attributes.position.count*A,p=1;w>e.maxTextureSize&&(p=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);let _=new Float32Array(w*p*4*d),f=new Yo(_,w,p,d);f.type=mi,f.needsUpdate=!0;let g=A*4;for(let E=0;E<d;E++){let T=x[E],R=v[E],L=b[E],C=w*p*4*E;for(let D=0;D<T.count;D++){let N=D*g;m===!0&&(r.fromBufferAttribute(T,D),_[C+N+0]=r.x,_[C+N+1]=r.y,_[C+N+2]=r.z,_[C+N+3]=0),y===!0&&(r.fromBufferAttribute(R,D),_[C+N+4]=r.x,_[C+N+5]=r.y,_[C+N+6]=r.z,_[C+N+7]=0),M===!0&&(r.fromBufferAttribute(L,D),_[C+N+8]=r.x,_[C+N+9]=r.y,_[C+N+10]=r.z,_[C+N+11]=L.itemSize===4?r.w:1)}}u={count:d,texture:f,size:new ht(w,p)},i.set(a,u),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let m=0;for(let M=0;M<c.length;M++)m+=c[M];let y=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(n,"morphTargetBaseInfluence",y),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:s}}function Cy(n,e,t,i,r){let s=new WeakMap;function o(c){let h=r.render.frame,d=c.geometry,u=e.get(c,d);if(s.get(u)!==h&&(e.update(u),s.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==h&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){let m=c.skeleton;s.get(m)!==h&&(m.update(),s.set(m,h))}return u}function a(){s=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var Ry={[Qh]:"LINEAR_TONE_MAPPING",[eu]:"REINHARD_TONE_MAPPING",[tu]:"CINEON_TONE_MAPPING",[nu]:"ACES_FILMIC_TONE_MAPPING",[ru]:"AGX_TONE_MAPPING",[su]:"NEUTRAL_TONE_MAPPING",[iu]:"CUSTOM_TONE_MAPPING"};function Py(n,e,t,i,r,s){let o=new qn(e,t,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Gt;h.setAttribute("position",new pt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new pt([0,2,0,0,2,0],2));let d=new Dl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new It(h,d),m=new ha(-1,1,1,-1,0,1),y=null,M=null,x=!1,v,b=null,A=[],w=!1;this.setSize=function(p,_){o.setSize(p,_),a!==null&&a.setSize(p,_),l!==null&&l.setSize(p,_);for(let f=0;f<A.length;f++){let g=A[f];g.setSize&&g.setSize(p,_)}},this.setEffects=function(p){A=p,w=A.length>0&&A[0].isRenderPass===!0;let _=o.width,f=o.height;A.length>0&&a===null&&(a=new qn(_,f,{type:Li,depthBuffer:!1,stencilBuffer:!1}),l=new qn(_,f,{type:Li,depthBuffer:!1,stencilBuffer:!1}));let g=r===!0&&A.some(S=>S.needsDepthTexture===!0);g!==(o.depthTexture!==null)&&(g===!0&&c===null&&(c=new dr(_,f),s===!0&&(c.format=gr,c.type=as)),o.dispose(),o.depthTexture=g?c:null,o.resolveDepthBuffer=g,o.storeMultisampledDepthBuffer=g);for(let S=0;S<A.length;S++){let E=A[S];E.setSize&&E.setSize(_,f),g&&E.needsDepthTexture===!0&&E.setDepthTexture&&E.setDepthTexture(c)}},this.begin=function(p,_){if(x||p.toneMapping===Xi&&A.length===0)return!1;if(b=_,_!==null){let f=_.width,g=_.height;(o.width!==f||o.height!==g)&&this.setSize(f,g)}return w===!1&&p.setRenderTarget(o),v=p.toneMapping,p.toneMapping=Xi,!0},this.hasRenderPass=function(){return w},this.end=function(p,_){p.toneMapping=v,x=!0;let f=o,g=a;for(let S=0;S<A.length;S++){let E=A[S];E.enabled!==!1&&(E.render(p,g,f,_),E.needsSwap!==!1&&(f=g,g=g===a?l:a))}if(y!==p.outputColorSpace||M!==p.toneMapping){y=p.outputColorSpace,M=p.toneMapping,d.defines={},Ct.getTransfer(y)===Bt&&(d.defines.SRGB_TRANSFER="");let S=Ry[M];S&&(d.defines[S]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=f.texture,p.setRenderTarget(b),p.render(u,m),b=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}var kp=new kn,Op=new dr(1,1),Bp=new ta(1),Gp=new Yo,Vp=new Pl,Hp=new ea,xp=[],yp=[],vp=new Float32Array(16),_p=new Float32Array(9),Mp=new Float32Array(4);function fo(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=xp[r];if(s===void 0&&(s=new Float32Array(r),xp[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function yn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function vn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function kc(n,e){let t=yp[e];t===void 0&&(t=new Int32Array(e),yp[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Iy(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Ly(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yn(t,e))return;n.uniform2fv(this.addr,e),vn(t,e)}}function Dy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(yn(t,e))return;n.uniform3fv(this.addr,e),vn(t,e)}}function Ny(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yn(t,e))return;n.uniform4fv(this.addr,e),vn(t,e)}}function zy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(yn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),vn(t,e)}else{if(yn(t,i))return;Mp.set(i),n.uniformMatrix2fv(this.addr,!1,Mp),vn(t,i)}}function Uy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(yn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),vn(t,e)}else{if(yn(t,i))return;_p.set(i),n.uniformMatrix3fv(this.addr,!1,_p),vn(t,i)}}function Fy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(yn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),vn(t,e)}else{if(yn(t,i))return;vp.set(i),n.uniformMatrix4fv(this.addr,!1,vp),vn(t,i)}}function ky(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Oy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yn(t,e))return;n.uniform2iv(this.addr,e),vn(t,e)}}function By(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(yn(t,e))return;n.uniform3iv(this.addr,e),vn(t,e)}}function Gy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yn(t,e))return;n.uniform4iv(this.addr,e),vn(t,e)}}function Vy(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Hy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yn(t,e))return;n.uniform2uiv(this.addr,e),vn(t,e)}}function Wy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(yn(t,e))return;n.uniform3uiv(this.addr,e),vn(t,e)}}function Xy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yn(t,e))return;n.uniform4uiv(this.addr,e),vn(t,e)}}function Oc(n){return n.version===0&&(n.compareFunction=mu,n.needsUpdate=!0),n}function Yy(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?s=Oc(Op):s=kp,t.setTexture2D(e||s,r)}function qy(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Vp,r)}function Zy(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=Oc(Bp):s=Hp,t.setTextureCube(e||s,r)}function Jy(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Gp,r)}function Ky(n){switch(n){case 5126:return Iy;case 35664:return Ly;case 35665:return Dy;case 35666:return Ny;case 35674:return zy;case 35675:return Uy;case 35676:return Fy;case 5124:case 35670:return ky;case 35667:case 35671:return Oy;case 35668:case 35672:return By;case 35669:case 35673:return Gy;case 5125:return Vy;case 36294:return Hy;case 36295:return Wy;case 36296:return Xy;case 35678:case 36198:case 36298:case 36306:case 35682:return Yy;case 35679:case 36299:case 36307:return qy;case 35680:case 36300:case 36308:case 36293:return Zy;case 36289:case 36303:case 36311:case 36292:return Jy}}function jy(n,e){n.uniform1fv(this.addr,e)}function $y(n,e){let t=fo(e,this.size,2);n.uniform2fv(this.addr,t)}function Qy(n,e){let t=fo(e,this.size,3);n.uniform3fv(this.addr,t)}function ev(n,e){let t=fo(e,this.size,4);n.uniform4fv(this.addr,t)}function tv(n,e){let t=fo(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function nv(n,e){let t=fo(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function iv(n,e){let t=fo(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function rv(n,e){n.uniform1iv(this.addr,e)}function sv(n,e){n.uniform2iv(this.addr,e)}function ov(n,e){n.uniform3iv(this.addr,e)}function av(n,e){n.uniform4iv(this.addr,e)}function lv(n,e){n.uniform1uiv(this.addr,e)}function cv(n,e){n.uniform2uiv(this.addr,e)}function hv(n,e){n.uniform3uiv(this.addr,e)}function uv(n,e){n.uniform4uiv(this.addr,e)}function fv(n,e,t){let i=this.cache,r=e.length,s=kc(t,r);yn(i,s)||(n.uniform1iv(this.addr,s),vn(i,s));let o;this.type===n.SAMPLER_2D_SHADOW?o=Oc(Op):o=kp;for(let a=0;a!==r;++a)t.setTexture2D(e[a]||o,s[a])}function dv(n,e,t){let i=this.cache,r=e.length,s=kc(t,r);yn(i,s)||(n.uniform1iv(this.addr,s),vn(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||Vp,s[o])}function pv(n,e,t){let i=this.cache,r=e.length,s=kc(t,r);yn(i,s)||(n.uniform1iv(this.addr,s),vn(i,s));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=Oc(Bp):o=Hp;for(let a=0;a!==r;++a)t.setTextureCube(e[a]||o,s[a])}function mv(n,e,t){let i=this.cache,r=e.length,s=kc(t,r);yn(i,s)||(n.uniform1iv(this.addr,s),vn(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||Gp,s[o])}function gv(n){switch(n){case 5126:return jy;case 35664:return $y;case 35665:return Qy;case 35666:return ev;case 35674:return tv;case 35675:return nv;case 35676:return iv;case 5124:case 35670:return rv;case 35667:case 35671:return sv;case 35668:case 35672:return ov;case 35669:case 35673:return av;case 5125:return lv;case 36294:return cv;case 36295:return hv;case 36296:return uv;case 35678:case 36198:case 36298:case 36306:case 35682:return fv;case 35679:case 36299:case 36307:return dv;case 35680:case 36300:case 36308:case 36293:return pv;case 36289:case 36303:case 36311:case 36292:return mv}}var Ru=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Ky(t.type)}},Pu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=gv(t.type)}},Iu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],i)}}},Eu=/(\w+)(\])?(\[|\.)?/g;function bp(n,e){n.seq.push(e),n.map[e.id]=e}function xv(n,e,t){let i=n.name,r=i.length;for(Eu.lastIndex=0;;){let s=Eu.exec(i),o=Eu.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){bp(t,c===void 0?new Ru(a,n,e):new Pu(a,n,e));break}else{let d=t.map[a];d===void 0&&(d=new Iu(a),bp(t,d)),t=d}}}var uo=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);xv(a,l,this)}let r=[],s=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&i.push(o)}return i}};function Sp(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var yv=37297,vv=0;function _v(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var wp=new dt;function Mv(n){Ct._getMatrix(wp,Ct.workingColorSpace,n);let e=`mat3( ${wp.elements.map(t=>t.toFixed(4))} )`;switch(Ct.getTransfer(n)){case Wo:return[e,"LinearTransferOETF"];case Bt:return[e,"sRGBTransferOETF"];default:return ct("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Tp(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+_v(n.getShaderSource(e),a)}else return s}function bv(n,e){let t=Mv(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Sv={[Qh]:"Linear",[eu]:"Reinhard",[tu]:"Cineon",[nu]:"ACESFilmic",[ru]:"AgX",[su]:"Neutral",[iu]:"Custom"};function wv(n,e){let t=Sv[e];return t===void 0?(ct("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var zc=new K;function Tv(){Ct.getLuminanceCoefficients(zc);let n=zc.x.toFixed(4),e=zc.y.toFixed(4),t=zc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Av(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ma).join(`
`)}function Ev(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Cv(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),o=s.name,a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Ma(n){return n!==""}function Ap(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Ep(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Rv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Lu(n){return n.replace(Rv,Pv)}function Pv(n,e){let t=Mt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Lu(t)}var Iv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Cp(n){return n.replace(Iv,Lv)}function Lv(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Rp(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var Dv={[is]:"SHADOWMAP_TYPE_PCF",[oo]:"SHADOWMAP_TYPE_VSM"};function Nv(n){return Dv[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var zv={[lo]:"ENVMAP_MODE_REFRACTION"};function Uv(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":zv[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Fv={[ua]:"ENVMAP_BLENDING_MULTIPLY",[Wd]:"ENVMAP_BLENDING_MIX",[Xd]:"ENVMAP_BLENDING_ADD"};function kv(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Fv[n.combine]||"ENVMAP_BLENDING_NONE"}function Ov(n,e,t,i){let r=n.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Nv(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Uv(t),d=kv(t),u=Av(t),m=Ev(s),y=r.createProgram(),M,x,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(M=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Ma).join(`
`),M.length>0&&(M+=`
`),x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Ma).join(`
`),x.length>0&&(x+=`
`)):(M=[Rp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ma).join(`
`),x=[Rp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Xi?"#define TONE_MAPPING":"",t.toneMapping!==Xi?Mt.tonemapping_pars_fragment:"",t.toneMapping!==Xi?wv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Mt.colorspace_pars_fragment,bv("linearToOutputTexel",t.outputColorSpace),Tv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ma).join(`
`)),o=Lu(o),o=Ap(o,t),o=Ep(o,t),a=Lu(a),a=Ap(a,t),a=Ep(a,t),o=Cp(o),a=Cp(a),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,M=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,x=["#define varying in",t.glslVersion===xu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===xu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let b=v+M+o,A=v+x+a,w=Sp(r,r.VERTEX_SHADER,b),p=Sp(r,r.FRAGMENT_SHADER,A);r.attachShader(y,w),r.attachShader(y,p),t.index0AttributeName!==void 0?r.bindAttribLocation(y,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(y,0,"position"),r.linkProgram(y);function _(E){if(n.debug.checkShaderErrors){let T=r.getProgramInfoLog(y)||"",R=r.getShaderInfoLog(w)||"",L=r.getShaderInfoLog(p)||"",C=T.trim(),D=R.trim(),N=L.trim(),z=!0,B=!0;if(r.getProgramParameter(y,r.LINK_STATUS)===!1)if(z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,y,w,p);else{let V=Tp(r,w,"vertex"),se=Tp(r,p,"fragment");ut("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(y,r.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+C+`
`+V+`
`+se)}else C!==""?ct("WebGLProgram: Program Info Log:",C):(D===""||N==="")&&(B=!1);B&&(E.diagnostics={runnable:z,programLog:C,vertexShader:{log:D,prefix:M},fragmentShader:{log:N,prefix:x}})}r.deleteShader(w),r.deleteShader(p),f=new uo(r,y),g=Cv(r,y)}let f;this.getUniforms=function(){return f===void 0&&_(this),f};let g;this.getAttributes=function(){return g===void 0&&_(this),g};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=r.getProgramParameter(y,yv)),S},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=vv++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=w,this.fragmentShader=p,this}var Bv=0,Du=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Nu(e),t.set(e,i)),i}},Nu=class{constructor(e){this.id=Bv++,this.code=e,this.usedTimes=0}};function Gv(n){return n===kr||n===xa||n===ya}function Vv(n,e,t,i,r,s){let o=new qo,a=new Du,l=new Set,c=[],h=new Map,d=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(f){return l.add(f),f===0?"uv":`uv${f}`}function y(f,g,S,E,T,R){let L=E.fog,C=T.geometry,D=f.isMeshStandardMaterial||f.isMeshLambertMaterial||f.isMeshPhongMaterial?E.environment:null,N=f.isMeshStandardMaterial||f.isMeshLambertMaterial&&!f.envMap||f.isMeshPhongMaterial&&!f.envMap,z=e.get(f.envMap||D,N),B=u[f.type],V=i.precision;f.precision!==null&&(V=i.getMaxPrecision(f.precision),V!==f.precision&&ct("WebGLProgram.getParameters:",f.precision,"not supported, using",V,"instead."));let se=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,he=se!==void 0?se.length:0,De=0;C.morphAttributes.position!==void 0&&(De=1),C.morphAttributes.normal!==void 0&&(De=2),C.morphAttributes.color!==void 0&&(De=3);let Oe,ae,W,J;if(B){let Ie=qi[B];Oe=Ie.vertexShader,ae=Ie.fragmentShader}else{Oe=f.vertexShader,ae=f.fragmentShader;let Ie=a.getVertexShaderStage(f),Rt=a.getFragmentShaderStage(f);a.update(f,Ie,Rt),W=Ie.id,J=Rt.id}let Z=n.getRenderTarget(),q=n.state.buffers.depth.getReversed(),Q=T.isInstancedMesh===!0,we=T.isBatchedMesh===!0,ye=!!f.map,O=!!f.matcap,j=!!z,ue=j&&z.isPMREMTexture===!0,xe=!!f.aoMap,We=!!f.lightMap,wt=!!f.bumpMap&&f.wireframe===!1,zt=!!f.normalMap,st=!!f.displacementMap,Wt=!!f.emissiveMap,re=!!f.metalnessMap,He=!!f.roughnessMap,$e=f.anisotropy>0,H=f.clearcoat>0,ve=f.diffuseRoughness>0,Dt=f.dispersion>0,vt=f.retroreflectivity>0,Ae=f.iridescence>0,Xt=f.sheen>0,rt=f.transmission>0,at=$e&&!!f.anisotropyMap,F=H&&!!f.clearcoatMap,P=H&&!!f.clearcoatNormalMap,te=H&&!!f.clearcoatRoughnessMap,Te=ve&&!!f.diffuseRoughnessMap,ge=Ae&&!!f.iridescenceMap,Ce=Ae&&!!f.iridescenceThicknessMap,Re=Xt&&!!f.sheenColorMap,de=Xt&&!!f.sheenRoughnessMap,fe=!!f.specularMap,Le=!!f.specularColorMap,G=!!f.specularIntensityMap,me=rt&&!!f.transmissionMap,k=rt&&!!f.thicknessMap,ce=!!f.gradientMap,le=!!f.alphaMap,_e=f.alphaTest>0,ke=!!f.alphaHash,Xe=!!f.extensions,be=Xi;f.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(be=n.toneMapping);let Ze=ue?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,lt={shaderID:B,shaderType:f.type,shaderName:f.name,vertexShader:Oe,fragmentShader:ae,defines:f.defines,customVertexShaderID:W,customFragmentShaderID:J,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:V,batching:we,batchingColor:we&&T._colorsTexture!==null,instancing:Q,instancingColor:Q&&T.instanceColor!==null,instancingMorph:Q&&T.morphTexture!==null,outputColorSpace:Z===null?n.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:Ct.workingColorSpace,alphaToCoverage:!!f.alphaToCoverage,map:ye,matcap:O,envMap:j,envMapMode:j&&z.mapping,envMapPMREM:ue,envMapMaxLod:ue?Ze.length-1:null,envMapSize:ue?Ze[0].width:null,aoMap:xe,lightMap:We,bumpMap:wt,normalMap:zt,displacementMap:st,emissiveMap:Wt,normalMapObjectSpace:zt&&f.normalMapType===Zd,normalMapTangentSpace:zt&&f.normalMapType===va,packedNormalMap:zt&&f.normalMapType===va&&Gv(f.normalMap.format),metalnessMap:re,roughnessMap:He,anisotropy:$e,anisotropyMap:at,clearcoat:H,clearcoatMap:F,clearcoatNormalMap:P,clearcoatRoughnessMap:te,diffuseRoughness:ve,diffuseRoughnessMap:Te,dispersion:Dt,retroreflection:vt,iridescence:Ae,iridescenceMap:ge,iridescenceThicknessMap:Ce,sheen:Xt,sheenColorMap:Re,sheenRoughnessMap:de,specularMap:fe,specularColorMap:Le,specularIntensityMap:G,transmission:rt,transmissionMap:me,thicknessMap:k,gradientMap:ce,opaque:f.transparent===!1&&f.blending===ao&&f.alphaToCoverage===!1,alphaMap:le,alphaTest:_e,alphaHash:ke,combine:f.combine,mapUv:ye&&m(f.map.channel),aoMapUv:xe&&m(f.aoMap.channel),lightMapUv:We&&m(f.lightMap.channel),bumpMapUv:wt&&m(f.bumpMap.channel),normalMapUv:zt&&m(f.normalMap.channel),displacementMapUv:st&&m(f.displacementMap.channel),emissiveMapUv:Wt&&m(f.emissiveMap.channel),metalnessMapUv:re&&m(f.metalnessMap.channel),roughnessMapUv:He&&m(f.roughnessMap.channel),anisotropyMapUv:at&&m(f.anisotropyMap.channel),clearcoatMapUv:F&&m(f.clearcoatMap.channel),clearcoatNormalMapUv:P&&m(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:te&&m(f.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Te&&m(f.diffuseRoughnessMap.channel),iridescenceMapUv:ge&&m(f.iridescenceMap.channel),iridescenceThicknessMapUv:Ce&&m(f.iridescenceThicknessMap.channel),sheenColorMapUv:Re&&m(f.sheenColorMap.channel),sheenRoughnessMapUv:de&&m(f.sheenRoughnessMap.channel),specularMapUv:fe&&m(f.specularMap.channel),specularColorMapUv:Le&&m(f.specularColorMap.channel),specularIntensityMapUv:G&&m(f.specularIntensityMap.channel),transmissionMapUv:me&&m(f.transmissionMap.channel),thicknessMapUv:k&&m(f.thicknessMap.channel),alphaMapUv:le&&m(f.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(zt||$e),vertexNormals:!!C.attributes.normal,vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:T.isPoints===!0&&!!C.attributes.uv&&(ye||le),fog:!!L,useFog:f.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:f.wireframe===!1&&(f.flatShading===!0||C.attributes.normal===void 0&&zt===!1&&(f.isMeshLambertMaterial||f.isMeshPhongMaterial||f.isMeshStandardMaterial||f.isMeshPhysicalMaterial)),sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:q,skinning:T.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:he,morphTextureStride:De,numSunLights:g.sun.length,numDirLights:g.directional.length,numPointLights:g.point.length,numSpotLights:g.spot.length,numSpotLightMaps:g.spotLightMap.length,numRectAreaLights:g.rectArea.length,numHemiLights:g.hemi.length,numSunLightShadows:g.sunShadowMap.length,numDirLightShadows:g.directionalShadowMap.length,numPointLightShadows:g.pointShadowMap.length,numSpotLightShadows:g.spotShadowMap.length,numSpotLightShadowsWithMaps:g.numSpotLightShadowsWithMaps,numLightProbes:g.numLightProbes,numLightProbeGrids:R.filter(Ie=>Ie.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:f.dithering,shadowMapEnabled:n.shadowMap.enabled&&S.length>0,shadowMapType:n.shadowMap.type,toneMapping:be,decodeVideoTexture:ye&&f.map.isVideoTexture===!0&&Ct.getTransfer(f.map.colorSpace)===Bt,decodeVideoTextureEmissive:Wt&&f.emissiveMap.isVideoTexture===!0&&Ct.getTransfer(f.emissiveMap.colorSpace)===Bt,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===nn,flipSided:f.side===Pn,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:Xe&&f.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xe&&f.extensions.multiDraw===!0||we)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return lt.vertexUv1s=l.has(1),lt.vertexUv2s=l.has(2),lt.vertexUv3s=l.has(3),l.clear(),lt}function M(f){let g=[];if(f.shaderID?g.push(f.shaderID):(g.push(f.customVertexShaderID),g.push(f.customFragmentShaderID)),f.defines!==void 0)for(let S in f.defines)g.push(S),g.push(f.defines[S]);return f.isRawShaderMaterial===!1&&(x(g,f),v(g,f),g.push(n.outputColorSpace)),g.push(f.customProgramCacheKey),g.join()}function x(f,g){f.push(g.precision),f.push(g.outputColorSpace),f.push(g.envMapMode),f.push(g.envMapPMREM),f.push(g.envMapMaxLod),f.push(g.envMapSize),f.push(g.mapUv),f.push(g.alphaMapUv),f.push(g.lightMapUv),f.push(g.aoMapUv),f.push(g.bumpMapUv),f.push(g.normalMapUv),f.push(g.displacementMapUv),f.push(g.emissiveMapUv),f.push(g.metalnessMapUv),f.push(g.roughnessMapUv),f.push(g.anisotropyMapUv),f.push(g.clearcoatMapUv),f.push(g.clearcoatNormalMapUv),f.push(g.clearcoatRoughnessMapUv),f.push(g.diffuseRoughnessMapUv),f.push(g.iridescenceMapUv),f.push(g.iridescenceThicknessMapUv),f.push(g.sheenColorMapUv),f.push(g.sheenRoughnessMapUv),f.push(g.specularMapUv),f.push(g.specularColorMapUv),f.push(g.specularIntensityMapUv),f.push(g.transmissionMapUv),f.push(g.thicknessMapUv),f.push(g.combine),f.push(g.fogExp2),f.push(g.sizeAttenuation),f.push(g.morphTargetsCount),f.push(g.numSunLights),f.push(g.numDirLights),f.push(g.numPointLights),f.push(g.numSpotLights),f.push(g.numSpotLightMaps),f.push(g.numHemiLights),f.push(g.numRectAreaLights),f.push(g.numSunLightShadows),f.push(g.numDirLightShadows),f.push(g.numPointLightShadows),f.push(g.numSpotLightShadows),f.push(g.numSpotLightShadowsWithMaps),f.push(g.numLightProbes),f.push(g.numLightProbeGrids),f.push(g.shadowMapType),f.push(g.toneMapping),f.push(g.numClippingPlanes),f.push(g.numClipIntersection),f.push(g.depthPacking)}function v(f,g){o.disableAll(),g.instancing&&o.enable(0),g.instancingColor&&o.enable(1),g.instancingMorph&&o.enable(2),g.matcap&&o.enable(3),g.envMap&&o.enable(4),g.normalMapObjectSpace&&o.enable(5),g.normalMapTangentSpace&&o.enable(6),g.clearcoat&&o.enable(7),g.iridescence&&o.enable(8),g.alphaTest&&o.enable(9),g.vertexColors&&o.enable(10),g.vertexAlphas&&o.enable(11),g.vertexUv1s&&o.enable(12),g.vertexUv2s&&o.enable(13),g.vertexUv3s&&o.enable(14),g.vertexTangents&&o.enable(15),g.anisotropy&&o.enable(16),g.alphaHash&&o.enable(17),g.batching&&o.enable(18),g.dispersion&&o.enable(19),g.retroreflection&&o.enable(24),g.diffuseRoughness&&o.enable(25),g.batchingColor&&o.enable(20),g.gradientMap&&o.enable(21),g.packedNormalMap&&o.enable(22),g.vertexNormals&&o.enable(23),f.push(o.mask),o.disableAll(),g.fog&&o.enable(0),g.useFog&&o.enable(1),g.flatShading&&o.enable(2),g.logarithmicDepthBuffer&&o.enable(3),g.reversedDepthBuffer&&o.enable(4),g.skinning&&o.enable(5),g.morphTargets&&o.enable(6),g.morphNormals&&o.enable(7),g.morphColors&&o.enable(8),g.premultipliedAlpha&&o.enable(9),g.shadowMapEnabled&&o.enable(10),g.doubleSided&&o.enable(11),g.flipSided&&o.enable(12),g.useDepthPacking&&o.enable(13),g.dithering&&o.enable(14),g.transmission&&o.enable(15),g.sheen&&o.enable(16),g.opaque&&o.enable(17),g.pointsUvs&&o.enable(18),g.decodeVideoTexture&&o.enable(19),g.decodeVideoTextureEmissive&&o.enable(20),g.alphaToCoverage&&o.enable(21),g.numLightProbeGrids>0&&o.enable(22),g.hasPositionAttribute&&o.enable(23),f.push(o.mask)}function b(f){let g=u[f.type],S;if(g){let E=qi[g];S=hp.clone(E.uniforms)}else S=f.uniforms;return S}function A(f,g){let S=h.get(g);return S!==void 0?++S.usedTimes:(S=new Ov(n,g,f,r),c.push(S),h.set(g,S)),S}function w(f){if(--f.usedTimes===0){let g=c.indexOf(f);c[g]=c[c.length-1],c.pop(),h.delete(f.cacheKey),f.destroy()}}function p(f){a.remove(f)}function _(){a.dispose()}return{getParameters:y,getProgramCacheKey:M,getUniforms:b,acquireProgram:A,releaseProgram:w,releaseShaderCache:p,programs:c,dispose:_}}function Hv(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,l){n.get(o)[a]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function Wv(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Pp(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Ip(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(u){let m=0;return u.isInstancedMesh&&(m+=2),u.isSkinnedMesh&&(m+=1),m}function a(u,m,y,M,x,v){let b=n[e];return b===void 0?(b={id:u.id,object:u,geometry:m,material:y,materialVariant:o(u),groupOrder:M,renderOrder:u.renderOrder,z:x,group:v},n[e]=b):(b.id=u.id,b.object=u,b.geometry=m,b.material=y,b.materialVariant=o(u),b.groupOrder=M,b.renderOrder=u.renderOrder,b.z=x,b.group=v),e++,b}function l(u,m,y,M,x,v,b){b.reversedDepth===!0&&(x=-x);let A=a(u,m,y,M,x,v);y.transmission>0?i.push(A):y.transparent===!0?r.push(A):t.push(A)}function c(u,m,y,M,x,v){let b=a(u,m,y,M,x,v);y.transmission>0?i.unshift(b):y.transparent===!0?r.unshift(b):t.unshift(b)}function h(u,m){t.length>1&&t.sort(u||Wv),i.length>1&&i.sort(m||Pp),r.length>1&&r.sort(m||Pp)}function d(){for(let u=e,m=n.length;u<m;u++){let y=n[u];if(y.id===null)break;y.id=null,y.object=null,y.geometry=null,y.material=null,y.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:l,unshift:c,finish:d,sort:h}}function Xv(){let n=new WeakMap;function e(i,r){let s=n.get(i),o;return s===void 0?(o=new Ip,n.set(i,[o])):r>=s.length?(o=new Ip,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function Yv(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new K,color:new nt};break;case"SpotLight":t={position:new K,direction:new K,color:new nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new K,color:new nt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new K,skyColor:new nt,groundColor:new nt};break;case"RectAreaLight":t={color:new nt,position:new K,halfWidth:new K,halfHeight:new K};break}return n[e.id]=t,t}}}function qv(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Zv=0;function Jv(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Kv(n){let e=new Yv,t=qv(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new K);let r=new K,s=new Ht,o=new Ht;function a(c){let h=0,d=0,u=0;for(let R=0;R<9;R++)i.probe[R].set(0,0,0);let m=0,y=0,M=0,x=0,v=0,b=0,A=0,w=0,p=0,_=0,f=0,g=0,S=0,E=0;c.sort(Jv);for(let R=0,L=c.length;R<L;R++){let C=c[R],D=C.color,N=C.intensity,z=C.distance,B=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===kr?B=C.shadow.map.texture:B=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)h+=D.r*N,d+=D.g*N,u+=D.b*N;else if(C.isLightProbe){for(let V=0;V<9;V++)i.probe[V].addScaledVector(C.sh.coefficients[V],N);E++}else if(C.isSunLight){let V=e.get(C);if(V.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let se=C.shadow,he=t.get(C);he.shadowIntensity=se.intensity,he.shadowBias=se.bias,he.shadowNormalBias=se.normalBias,he.shadowRadius=se.radius,he.shadowMapSize.copy(se.mapSize).multiply(se.getFrameExtents()),i.sunShadow[y]=he,i.sunShadowMap[y]=B;let De=se.getViewportCount();for(let Oe=0;Oe<De;Oe++)i.sunShadowMatrix[M+Oe]=se.getMatrix(Oe),i.sunShadowCascade[M+Oe]=se._cascadeData[Oe];M+=De,y++}i.sun[m]=V,m++}else if(C.isDirectionalLight){let V=e.get(C);if(V.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let se=C.shadow,he=t.get(C);he.shadowIntensity=se.intensity,he.shadowBias=se.bias,he.shadowNormalBias=se.normalBias,he.shadowRadius=se.radius,he.shadowMapSize=se.mapSize,i.directionalShadow[x]=he,i.directionalShadowMap[x]=B,i.directionalShadowMatrix[x]=C.shadow.matrix,p++}i.directional[x]=V,x++}else if(C.isSpotLight){let V=e.get(C);V.position.setFromMatrixPosition(C.matrixWorld),V.color.copy(D).multiplyScalar(N),V.distance=z,V.coneCos=Math.cos(C.angle),V.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),V.decay=C.decay,i.spot[b]=V;let se=C.shadow;if(C.map&&(i.spotLightMap[g]=C.map,g++,se.updateMatrices(C),C.castShadow&&S++),i.spotLightMatrix[b]=se.matrix,C.castShadow){let he=t.get(C);he.shadowIntensity=se.intensity,he.shadowBias=se.bias,he.shadowNormalBias=se.normalBias,he.shadowRadius=se.radius,he.shadowMapSize=se.mapSize,i.spotShadow[b]=he,i.spotShadowMap[b]=B,f++}b++}else if(C.isRectAreaLight){let V=e.get(C);V.color.copy(D).multiplyScalar(N),V.halfWidth.set(C.width*.5,0,0),V.halfHeight.set(0,C.height*.5,0),i.rectArea[A]=V,A++}else if(C.isPointLight){let V=e.get(C);if(V.color.copy(C.color).multiplyScalar(C.intensity),V.distance=C.distance,V.decay=C.decay,C.castShadow){let se=C.shadow,he=t.get(C);he.shadowIntensity=se.intensity,he.shadowBias=se.bias,he.shadowNormalBias=se.normalBias,he.shadowRadius=se.radius,he.shadowMapSize=se.mapSize,he.shadowCameraNear=se.camera.near,he.shadowCameraFar=se.camera.far,i.pointShadow[v]=he,i.pointShadowMap[v]=B,i.pointShadowMatrix[v]=C.shadow.matrix,_++}i.point[v]=V,v++}else if(C.isHemisphereLight){let V=e.get(C);V.skyColor.copy(C.color).multiplyScalar(N),V.groundColor.copy(C.groundColor).multiplyScalar(N),i.hemi[w]=V,w++}}A>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Be.LTC_FLOAT_1,i.rectAreaLTC2=Be.LTC_FLOAT_2):(i.rectAreaLTC1=Be.LTC_HALF_1,i.rectAreaLTC2=Be.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;let T=i.hash;(T.sunLength!==m||T.directionalLength!==x||T.pointLength!==v||T.spotLength!==b||T.rectAreaLength!==A||T.hemiLength!==w||T.numSunShadows!==y||T.numDirectionalShadows!==p||T.numPointShadows!==_||T.numSpotShadows!==f||T.numSpotMaps!==g||T.numLightProbes!==E)&&(i.sun.length=m,i.directional.length=x,i.spot.length=b,i.rectArea.length=A,i.point.length=v,i.hemi.length=w,i.sunShadow.length=y,i.sunShadowMap.length=y,i.sunShadowMatrix.length=M,i.sunShadowCascade.length=M,i.directionalShadow.length=p,i.directionalShadowMap.length=p,i.directionalShadowMatrix.length=p,i.pointShadow.length=_,i.pointShadowMap.length=_,i.pointShadowMatrix.length=_,i.spotShadow.length=f,i.spotShadowMap.length=f,i.spotLightMatrix.length=f+g-S,i.spotLightMap.length=g,i.numSpotLightShadowsWithMaps=S,i.numLightProbes=E,T.sunLength=m,T.directionalLength=x,T.pointLength=v,T.spotLength=b,T.rectAreaLength=A,T.hemiLength=w,T.numSunShadows=y,T.numDirectionalShadows=p,T.numPointShadows=_,T.numSpotShadows=f,T.numSpotMaps=g,T.numLightProbes=E,i.version=Zv++)}function l(c,h){let d=0,u=0,m=0,y=0,M=0,x=0,v=h.matrixWorldInverse;for(let b=0,A=c.length;b<A;b++){let w=c[b];if(w.isSunLight){let p=i.sun[d];p.direction.setFromMatrixPosition(w.matrixWorld),p.direction.transformDirection(v),d++}else if(w.isDirectionalLight){let p=i.directional[u];p.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),p.direction.sub(r),p.direction.transformDirection(v),u++}else if(w.isSpotLight){let p=i.spot[y];p.position.setFromMatrixPosition(w.matrixWorld),p.position.applyMatrix4(v),p.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),p.direction.sub(r),p.direction.transformDirection(v),y++}else if(w.isRectAreaLight){let p=i.rectArea[M];p.position.setFromMatrixPosition(w.matrixWorld),p.position.applyMatrix4(v),o.identity(),s.copy(w.matrixWorld),s.premultiply(v),o.extractRotation(s),p.halfWidth.set(w.width*.5,0,0),p.halfHeight.set(0,w.height*.5,0),p.halfWidth.applyMatrix4(o),p.halfHeight.applyMatrix4(o),M++}else if(w.isPointLight){let p=i.point[m];p.position.setFromMatrixPosition(w.matrixWorld),p.position.applyMatrix4(v),m++}else if(w.isHemisphereLight){let p=i.hemi[x];p.direction.setFromMatrixPosition(w.matrixWorld),p.direction.transformDirection(v),x++}}}return{setup:a,setupView:l,state:i}}function Lp(n){let e=new Kv(n),t=[],i=[],r=[];function s(d){h.camera=d,t.length=0,i.length=0,r.length=0}function o(d){d.isLightProbeGrid?r.push(d):t.push(d)}function a(d){i.push(d)}function l(){e.setup(t),r.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){e.setupView(t,d)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function jv(n){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new Lp(n),e.set(r,[a])):s>=o.length?(a=new Lp(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var $v=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Qv=`uniform sampler2D shadow_pass;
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
}`,e_=[new K(1,0,0),new K(-1,0,0),new K(0,1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1)],t_=[new K(0,-1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1),new K(0,-1,0),new K(0,-1,0)],Dp=new Ht,_a=new K,Cu=new K;function n_(n,e,t){let i=new Ir,r=new ht,s=new ht,o=new $t,a=new Nl,l=new zl,c={},h=t.maxTextureSize,d={[Fr]:Pn,[Pn]:Fr,[nn]:nn},u=new xn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ht},radius:{value:4}},vertexShader:$v,fragmentShader:Qv}),m=u.clone();m.defines.HORIZONTAL_PASS=1;let y=new Gt;y.setAttribute("position",new rn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new It(y,u),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=is;let v=this.type;this.render=function(_,f,g){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||_.length===0)return;this.type===Td&&(ct("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=is);let S=n.getRenderTarget(),E=n.getActiveCubeFace(),T=n.getActiveMipmapLevel(),R=n.state;R.setBlending(rs),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let L=v!==this.type;L&&f.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(D=>D.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,D=_.length;C<D;C++){let N=_[C],z=N.shadow;if(z===void 0){ct("WebGLShadowMap:",N,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;r.copy(z.mapSize);let B=z.getFrameExtents();r.multiply(B),s.copy(z.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/B.x),r.x=s.x*B.x,z.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/B.y),r.y=s.y*B.y,z.mapSize.y=s.y));let V=n.state.buffers.depth.getReversed();if(z.camera._reversedDepth=V,z.map===null||L===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===oo){if(N.isPointLight){ct("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new qn(r.x,r.y,{format:kr,type:Li,minFilter:un,magFilter:un,generateMipmaps:!1}),z.map.texture.name=N.name+".shadowMap",z.map.depthTexture=new dr(r.x,r.y,mi),z.map.depthTexture.name=N.name+".shadowMapDepth",z.map.depthTexture.format=hr,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=An,z.map.depthTexture.magFilter=An}else N.isPointLight?(z.map=new ba(r.x),z.map.depthTexture=new ta(r.x,Ii)):(z.map=new qn(r.x,r.y),z.map.depthTexture=new dr(r.x,r.y,Ii)),z.map.depthTexture.name=N.name+".shadowMap",z.map.depthTexture.format=hr,this.type===is?(z.map.depthTexture.compareFunction=V?pu:du,z.map.depthTexture.minFilter=un,z.map.depthTexture.magFilter=un):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=An,z.map.depthTexture.magFilter=An);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==r.x||z.map.height!==r.y)&&z.map.setSize(r.x,r.y);let se=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();N.isPointLight!==!0&&z.updateMatrices(N,g);let he=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:g.layers;for(let De=0;De<se;De++){let Oe=z.getCamera(De);if(N.isPointLight){let ae=z.camera,W=z.matrix,J=N.distance||ae.far;J!==ae.far&&(ae.far=J,ae.updateProjectionMatrix()),_a.setFromMatrixPosition(N.matrixWorld),ae.position.copy(_a),Cu.copy(ae.position),Cu.add(e_[De]),ae.up.copy(t_[De]),ae.lookAt(Cu),ae.updateMatrixWorld(),W.makeTranslation(-_a.x,-_a.y,-_a.z),Dp.multiplyMatrices(ae.projectionMatrix,ae.matrixWorldInverse),z._frustum.setFromProjectionMatrix(Dp,ae.coordinateSystem,ae.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)n.setRenderTarget(z.map,De),n.clear();else{De===0&&(n.setRenderTarget(z.map),n.clear());let ae=z.getViewport(De);o.set(s.x*ae.x,s.y*ae.y,s.x*ae.z,s.y*ae.w),R.viewport(o)}i=z.getFrustum(De),w(f,g,Oe,N,he,this.type)}z.isPointLightShadow!==!0&&this.type===oo&&b(z,g),z.needsUpdate=!1}v=this.type,x.needsUpdate=!1,n.setRenderTarget(S,E,T)};function b(_,f){let g=e.update(M);u.defines.VSM_SAMPLES!==_.blurSamples&&(u.defines.VSM_SAMPLES=_.blurSamples,m.defines.VSM_SAMPLES=_.blurSamples,u.needsUpdate=!0,m.needsUpdate=!0),_.mapPass===null?_.mapPass=new qn(r.x,r.y,{format:kr,type:Li}):(_.mapPass.width!==_.map.width||_.mapPass.height!==_.map.height)&&_.mapPass.setSize(_.map.width,_.map.height),u.uniforms.shadow_pass.value=_.map.depthTexture,u.uniforms.resolution.value.set(_.map.width,_.map.height),u.uniforms.radius.value=_.radius,n.setRenderTarget(_.mapPass),n.clear(),n.renderBufferDirect(f,null,g,u,M,null),m.uniforms.shadow_pass.value=_.mapPass.texture,m.uniforms.resolution.value.set(_.map.width,_.map.height),m.uniforms.radius.value=_.radius,n.setRenderTarget(_.map),n.clear(),n.renderBufferDirect(f,null,g,m,M,null)}function A(_,f,g,S){let E=null,T=g.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(T!==void 0)E=T;else if(E=g.isPointLight===!0?l:a,n.localClippingEnabled&&f.clipShadows===!0&&Array.isArray(f.clippingPlanes)&&f.clippingPlanes.length!==0||f.displacementMap&&f.displacementScale!==0||f.alphaMap&&f.alphaTest>0||f.map&&f.alphaTest>0||f.alphaToCoverage===!0){let R=E.uuid,L=f.uuid,C=c[R];C===void 0&&(C={},c[R]=C);let D=C[L];D===void 0&&(D=E.clone(),C[L]=D,f.addEventListener("dispose",p)),E=D}if(E.visible=f.visible,E.wireframe=f.wireframe,S===oo?E.side=f.shadowSide!==null?f.shadowSide:f.side:E.side=f.shadowSide!==null?f.shadowSide:d[f.side],E.alphaMap=f.alphaMap,E.alphaTest=f.alphaToCoverage===!0?.5:f.alphaTest,E.map=f.map,E.clipShadows=f.clipShadows,E.clippingPlanes=f.clippingPlanes,E.clipIntersection=f.clipIntersection,E.displacementMap=f.displacementMap,E.displacementScale=f.displacementScale,E.displacementBias=f.displacementBias,E.wireframeLinewidth=f.wireframeLinewidth,E.linewidth=f.linewidth,g.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let R=n.properties.get(E);R.light=g}return E}function w(_,f,g,S,E,T){if(_.visible===!1)return;if(_.layers.test(E)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&T===oo)&&(!_.frustumCulled||_.intersectsFrustum(i))){_.modelViewMatrix.multiplyMatrices(g.matrixWorldInverse,_.matrixWorld);let C=e.update(_),D=_.material;if(Array.isArray(D)){let N=C.groups;for(let z=0,B=N.length;z<B;z++){let V=N[z],se=D[V.materialIndex];if(se&&se.visible){let he=A(_,se,S,T);_.onBeforeShadow(n,_,f,g,C,he,V),n.renderBufferDirect(g,null,C,he,_,V),_.onAfterShadow(n,_,f,g,C,he,V)}}}else if(D.visible){let N=A(_,D,S,T);_.onBeforeShadow(n,_,f,g,C,N,null),n.renderBufferDirect(g,null,C,N,_,null),_.onAfterShadow(n,_,f,g,C,N,null)}}let L=_.children;for(let C=0,D=L.length;C<D;C++)w(L[C],f,g,S,E,T)}function p(_){_.target.removeEventListener("dispose",p);for(let g in c){let S=c[g],E=_.target.uuid;E in S&&(S[E].dispose(),delete S[E])}}}function i_(n,e){function t(){let G=!1,me=new $t,k=null,ce=new $t(0,0,0,0);return{setMask:function(le){k!==le&&!G&&(n.colorMask(le,le,le,le),k=le)},setLocked:function(le){G=le},setClear:function(le,_e,ke,Xe,be){be===!0&&(le*=Xe,_e*=Xe,ke*=Xe),me.set(le,_e,ke,Xe),ce.equals(me)===!1&&(n.clearColor(le,_e,ke,Xe),ce.copy(me))},reset:function(){G=!1,k=null,ce.set(-1,0,0,0)}}}function i(){let G=!1,me=!1,k=null,ce=null,le=null;return{setReversed:function(_e){if(me!==_e){let ke=e.get("EXT_clip_control");_e?ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.ZERO_TO_ONE_EXT):ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.NEGATIVE_ONE_TO_ONE_EXT),me=_e;let Xe=le;le=null,this.setClear(Xe)}},getReversed:function(){return me},setTest:function(_e){_e?q(n.DEPTH_TEST):Q(n.DEPTH_TEST)},setMask:function(_e){k!==_e&&!G&&(n.depthMask(_e),k=_e)},setFunc:function(_e){if(me&&(_e=rp[_e]),ce!==_e){switch(_e){case vl:n.depthFunc(n.NEVER);break;case _l:n.depthFunc(n.ALWAYS);break;case Ml:n.depthFunc(n.LESS);break;case Ws:n.depthFunc(n.LEQUAL);break;case bl:n.depthFunc(n.EQUAL);break;case Sl:n.depthFunc(n.GEQUAL);break;case wl:n.depthFunc(n.GREATER);break;case Tl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ce=_e}},setLocked:function(_e){G=_e},setClear:function(_e){le!==_e&&(le=_e,me&&(_e=1-_e),n.clearDepth(_e))},reset:function(){G=!1,k=null,ce=null,le=null,me=!1}}}function r(){let G=!1,me=null,k=null,ce=null,le=null,_e=null,ke=null,Xe=null,be=null;return{setTest:function(Ze){G||(Ze?q(n.STENCIL_TEST):Q(n.STENCIL_TEST))},setMask:function(Ze){me!==Ze&&!G&&(n.stencilMask(Ze),me=Ze)},setFunc:function(Ze,lt,Ie){(k!==Ze||ce!==lt||le!==Ie)&&(n.stencilFunc(Ze,lt,Ie),k=Ze,ce=lt,le=Ie)},setOp:function(Ze,lt,Ie){(_e!==Ze||ke!==lt||Xe!==Ie)&&(n.stencilOp(Ze,lt,Ie),_e=Ze,ke=lt,Xe=Ie)},setLocked:function(Ze){G=Ze},setClear:function(Ze){be!==Ze&&(n.clearStencil(Ze),be=Ze)},reset:function(){G=!1,me=null,k=null,ce=null,le=null,_e=null,ke=null,Xe=null,be=null}}}let s=new t,o=new i,a=new r,l={},c=new WeakMap,h={},d={},u={},m=new WeakMap,y=[],M=null,x=!1,v=null,b=null,A=null,w=null,p=null,_=null,f=null,g=new nt(0,0,0),S=0,E=!1,T=null,R=null,L=null,C=null,D=null,N=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,B=0,V=n.getParameter(n.VERSION);V.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(V)[1]),z=B>=1):V.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),z=B>=2);let se=null,he={},De=n.getParameter(n.SCISSOR_BOX),Oe=n.getParameter(n.VIEWPORT),ae=new $t().fromArray(De),W=new $t().fromArray(Oe);function J(G,me,k,ce){let le=new Uint8Array(4),_e=n.createTexture();n.bindTexture(G,_e),n.texParameteri(G,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(G,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ke=0;ke<k;ke++)G===n.TEXTURE_3D||G===n.TEXTURE_2D_ARRAY?n.texImage3D(me,0,n.RGBA,1,1,ce,0,n.RGBA,n.UNSIGNED_BYTE,le):n.texImage2D(me+ke,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,le);return _e}let Z={};Z[n.TEXTURE_2D]=J(n.TEXTURE_2D,n.TEXTURE_2D,1),Z[n.TEXTURE_CUBE_MAP]=J(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[n.TEXTURE_2D_ARRAY]=J(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Z[n.TEXTURE_3D]=J(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),q(n.DEPTH_TEST),o.setFunc(Ws),wt(!1),zt(Zh),q(n.CULL_FACE),xe(rs);function q(G){h[G]!==!0&&(n.enable(G),h[G]=!0)}function Q(G){h[G]!==!1&&(n.disable(G),h[G]=!1)}function we(G,me){return u[G]!==me?(n.bindFramebuffer(G,me),u[G]=me,G===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=me),G===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=me),!0):!1}function ye(G,me){let k=y,ce=!1;if(G){k=m.get(me),k===void 0&&(k=[],m.set(me,k));let le=G.textures;if(k.length!==le.length||k[0]!==n.COLOR_ATTACHMENT0){for(let _e=0,ke=le.length;_e<ke;_e++)k[_e]=n.COLOR_ATTACHMENT0+_e;k.length=le.length,ce=!0}}else k[0]!==n.BACK&&(k[0]=n.BACK,ce=!0);ce&&n.drawBuffers(k)}function O(G){return M!==G?(n.useProgram(G),M=G,!0):!1}let j={[ss]:n.FUNC_ADD,[Ed]:n.FUNC_SUBTRACT,[Cd]:n.FUNC_REVERSE_SUBTRACT};j[Rd]=n.MIN,j[Pd]=n.MAX;let ue={[Id]:n.ZERO,[Ld]:n.ONE,[Dd]:n.SRC_COLOR,[jh]:n.SRC_ALPHA,[Od]:n.SRC_ALPHA_SATURATE,[Fd]:n.DST_COLOR,[zd]:n.DST_ALPHA,[Nd]:n.ONE_MINUS_SRC_COLOR,[$h]:n.ONE_MINUS_SRC_ALPHA,[kd]:n.ONE_MINUS_DST_COLOR,[Ud]:n.ONE_MINUS_DST_ALPHA,[Bd]:n.CONSTANT_COLOR,[Gd]:n.ONE_MINUS_CONSTANT_COLOR,[Vd]:n.CONSTANT_ALPHA,[Hd]:n.ONE_MINUS_CONSTANT_ALPHA};function xe(G,me,k,ce,le,_e,ke,Xe,be,Ze){if(G===rs){x===!0&&(Q(n.BLEND),x=!1);return}if(x===!1&&(q(n.BLEND),x=!0),G!==Ad){if(G!==v||Ze!==E){if((b!==ss||p!==ss)&&(n.blendEquation(n.FUNC_ADD),b=ss,p=ss),Ze)switch(G){case ao:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case pr:n.blendFunc(n.ONE,n.ONE);break;case Jh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Kh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:ut("WebGLState: Invalid blending: ",G);break}else switch(G){case ao:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case pr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Jh:ut("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Kh:ut("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ut("WebGLState: Invalid blending: ",G);break}A=null,w=null,_=null,f=null,g.set(0,0,0),S=0,v=G,E=Ze}return}le=le||me,_e=_e||k,ke=ke||ce,(me!==b||le!==p)&&(n.blendEquationSeparate(j[me],j[le]),b=me,p=le),(k!==A||ce!==w||_e!==_||ke!==f)&&(n.blendFuncSeparate(ue[k],ue[ce],ue[_e],ue[ke]),A=k,w=ce,_=_e,f=ke),(Xe.equals(g)===!1||be!==S)&&(n.blendColor(Xe.r,Xe.g,Xe.b,be),g.copy(Xe),S=be),v=G,E=!1}function We(G,me){G.side===nn?Q(n.CULL_FACE):q(n.CULL_FACE);let k=G.side===Pn;me&&(k=!k),wt(k),G.blending===ao&&G.transparent===!1?xe(rs):xe(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),o.setFunc(G.depthFunc),o.setTest(G.depthTest),o.setMask(G.depthWrite),s.setMask(G.colorWrite);let ce=G.stencilWrite;a.setTest(ce),ce&&(a.setMask(G.stencilWriteMask),a.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),a.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),Wt(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?q(n.SAMPLE_ALPHA_TO_COVERAGE):Q(n.SAMPLE_ALPHA_TO_COVERAGE)}function wt(G){T!==G&&(G?n.frontFace(n.CW):n.frontFace(n.CCW),T=G)}function zt(G){G!==Sd?(q(n.CULL_FACE),G!==R&&(G===Zh?n.cullFace(n.BACK):G===wd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Q(n.CULL_FACE),R=G}function st(G){G!==L&&(z&&n.lineWidth(G),L=G)}function Wt(G,me,k){G?(q(n.POLYGON_OFFSET_FILL),(C!==me||D!==k)&&(C=me,D=k,o.getReversed()&&(me=-me,k=-k),n.polygonOffset(me,k))):Q(n.POLYGON_OFFSET_FILL)}function re(G){G?q(n.SCISSOR_TEST):Q(n.SCISSOR_TEST)}function He(G){G===void 0&&(G=n.TEXTURE0+N-1),se!==G&&(n.activeTexture(G),se=G)}function $e(G,me,k){k===void 0&&(se===null?k=n.TEXTURE0+N-1:k=se);let ce=he[k];ce===void 0&&(ce={type:void 0,texture:void 0},he[k]=ce),(ce.type!==G||ce.texture!==me)&&(se!==k&&(n.activeTexture(k),se=k),n.bindTexture(G,me||Z[G]),ce.type=G,ce.texture=me)}function H(){let G=he[se];G!==void 0&&G.type!==void 0&&(n.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function ve(){try{n.compressedTexImage2D(...arguments)}catch(G){ut("WebGLState:",G)}}function Dt(){try{n.compressedTexImage3D(...arguments)}catch(G){ut("WebGLState:",G)}}function vt(){try{n.texSubImage2D(...arguments)}catch(G){ut("WebGLState:",G)}}function Ae(){try{n.texSubImage3D(...arguments)}catch(G){ut("WebGLState:",G)}}function Xt(){try{n.compressedTexSubImage2D(...arguments)}catch(G){ut("WebGLState:",G)}}function rt(){try{n.compressedTexSubImage3D(...arguments)}catch(G){ut("WebGLState:",G)}}function at(){try{n.texStorage2D(...arguments)}catch(G){ut("WebGLState:",G)}}function F(){try{n.texStorage3D(...arguments)}catch(G){ut("WebGLState:",G)}}function P(){try{n.texImage2D(...arguments)}catch(G){ut("WebGLState:",G)}}function te(){try{n.texImage3D(...arguments)}catch(G){ut("WebGLState:",G)}}function Te(G){return d[G]!==void 0?d[G]:n.getParameter(G)}function ge(G,me){d[G]!==me&&(n.pixelStorei(G,me),d[G]=me)}function Ce(G){ae.equals(G)===!1&&(n.scissor(G.x,G.y,G.z,G.w),ae.copy(G))}function Re(G){W.equals(G)===!1&&(n.viewport(G.x,G.y,G.z,G.w),W.copy(G))}function de(G,me){let k=c.get(me);k===void 0&&(k=new WeakMap,c.set(me,k));let ce=k.get(G);ce===void 0&&(ce=n.getUniformBlockIndex(me,G.name),n.uniformBlockBinding(me,ce,ce),k.set(G,ce))}function fe(G,me,k){let le=c.get(me).get(G);l[le]!==k&&(n.bindBufferBase(n.UNIFORM_BUFFER,le,k),l[le]=k)}function Le(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},d={},se=null,he={},u={},l={},m=new WeakMap,y=[],M=null,x=!1,v=null,b=null,A=null,w=null,p=null,_=null,f=null,g=new nt(0,0,0),S=0,E=!1,T=null,R=null,L=null,C=null,D=null,ae.set(0,0,n.canvas.width,n.canvas.height),W.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:q,disable:Q,bindFramebuffer:we,drawBuffers:ye,useProgram:O,setBlending:xe,setMaterial:We,setFlipSided:wt,setCullFace:zt,setLineWidth:st,setPolygonOffset:Wt,setScissorTest:re,activeTexture:He,bindTexture:$e,unbindTexture:H,compressedTexImage2D:ve,compressedTexImage3D:Dt,texImage2D:P,texImage3D:te,pixelStorei:ge,getParameter:Te,updateUBOMapping:de,uniformBlockBinding:fe,texStorage2D:at,texStorage3D:F,texSubImage2D:vt,texSubImage3D:Ae,compressedTexSubImage2D:Xt,compressedTexSubImage3D:rt,scissor:Ce,viewport:Re,reset:Le}}function r_(n,e,t,i,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ht,h=new WeakMap,d=new Set,u,m=new WeakMap,y=new Set,M=new FinalizationRegistry(F=>y.delete(F)),x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(F,P){return x?new OffscreenCanvas(F,P):Ys("canvas")}function b(F,P,te){let Te=1,ge=at(F);if((ge.width>te||ge.height>te)&&(Te=te/Math.max(ge.width,ge.height)),Te<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){let Ce=Math.floor(Te*ge.width),Re=Math.floor(Te*ge.height);u===void 0&&(u=v(Ce,Re));let de=P?v(Ce,Re):u;return de.width=Ce,de.height=Re,de.getContext("2d").drawImage(F,0,0,Ce,Re),ct("WebGLRenderer: Texture has been resized from ("+ge.width+"x"+ge.height+") to ("+Ce+"x"+Re+")."),de}else return"data"in F&&ct("WebGLRenderer: Image in DataTexture is too big ("+ge.width+"x"+ge.height+")."),F;return F}function A(F){return F.generateMipmaps}function w(F){n.generateMipmap(F)}function p(F){return F.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?n.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function _(F,P,te,Te,ge,Ce=!1){if(F!==null){if(n[F]!==void 0)return n[F];ct("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let Re;Te&&(Re=e.get("EXT_texture_norm16"),Re||ct("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let de=P;if(P===n.RED&&(te===n.FLOAT&&(de=n.R32F),te===n.HALF_FLOAT&&(de=n.R16F),te===n.UNSIGNED_BYTE&&(de=n.R8),te===n.UNSIGNED_SHORT&&Re&&(de=Re.R16_EXT),te===n.SHORT&&Re&&(de=Re.R16_SNORM_EXT)),P===n.RED_INTEGER&&(te===n.UNSIGNED_BYTE&&(de=n.R8UI),te===n.UNSIGNED_SHORT&&(de=n.R16UI),te===n.UNSIGNED_INT&&(de=n.R32UI),te===n.BYTE&&(de=n.R8I),te===n.SHORT&&(de=n.R16I),te===n.INT&&(de=n.R32I)),P===n.RG&&(te===n.FLOAT&&(de=n.RG32F),te===n.HALF_FLOAT&&(de=n.RG16F),te===n.UNSIGNED_BYTE&&(de=n.RG8),te===n.UNSIGNED_SHORT&&Re&&(de=Re.RG16_EXT),te===n.SHORT&&Re&&(de=Re.RG16_SNORM_EXT)),P===n.RG_INTEGER&&(te===n.UNSIGNED_BYTE&&(de=n.RG8UI),te===n.UNSIGNED_SHORT&&(de=n.RG16UI),te===n.UNSIGNED_INT&&(de=n.RG32UI),te===n.BYTE&&(de=n.RG8I),te===n.SHORT&&(de=n.RG16I),te===n.INT&&(de=n.RG32I)),P===n.RGB_INTEGER&&(te===n.UNSIGNED_BYTE&&(de=n.RGB8UI),te===n.UNSIGNED_SHORT&&(de=n.RGB16UI),te===n.UNSIGNED_INT&&(de=n.RGB32UI),te===n.BYTE&&(de=n.RGB8I),te===n.SHORT&&(de=n.RGB16I),te===n.INT&&(de=n.RGB32I)),P===n.RGBA_INTEGER&&(te===n.UNSIGNED_BYTE&&(de=n.RGBA8UI),te===n.UNSIGNED_SHORT&&(de=n.RGBA16UI),te===n.UNSIGNED_INT&&(de=n.RGBA32UI),te===n.BYTE&&(de=n.RGBA8I),te===n.SHORT&&(de=n.RGBA16I),te===n.INT&&(de=n.RGBA32I)),P===n.RGB&&(te===n.UNSIGNED_SHORT&&Re&&(de=Re.RGB16_EXT),te===n.SHORT&&Re&&(de=Re.RGB16_SNORM_EXT),te===n.UNSIGNED_INT_5_9_9_9_REV&&(de=n.RGB9_E5),te===n.UNSIGNED_INT_10F_11F_11F_REV&&(de=n.R11F_G11F_B10F)),P===n.RGBA){let fe=Ce?Wo:Ct.getTransfer(ge);te===n.FLOAT&&(de=n.RGBA32F),te===n.HALF_FLOAT&&(de=n.RGBA16F),te===n.UNSIGNED_BYTE&&(de=fe===Bt?n.SRGB8_ALPHA8:n.RGBA8),te===n.UNSIGNED_SHORT&&Re&&(de=Re.RGBA16_EXT),te===n.SHORT&&Re&&(de=Re.RGBA16_SNORM_EXT),te===n.UNSIGNED_SHORT_4_4_4_4&&(de=n.RGBA4),te===n.UNSIGNED_SHORT_5_5_5_1&&(de=n.RGB5_A1)}return(de===n.R16F||de===n.R32F||de===n.RG16F||de===n.RG32F||de===n.RGBA16F||de===n.RGBA32F)&&e.get("EXT_color_buffer_float"),de}function f(F,P){let te;return F?P===null||P===Ii||P===as?te=n.DEPTH24_STENCIL8:P===mi?te=n.DEPTH32F_STENCIL8:P===co&&(te=n.DEPTH24_STENCIL8,ct("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):P===null||P===Ii||P===as?te=n.DEPTH_COMPONENT24:P===mi?te=n.DEPTH_COMPONENT32F:P===co&&(te=n.DEPTH_COMPONENT16),te}function g(F,P){return A(F)===!0||F.isFramebufferTexture&&F.minFilter!==An&&F.minFilter!==un?Math.log2(Math.max(P.width,P.height))+1:F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?P.mipmaps.length:1}function S(F){let P=new WeakRef(F);i.get(F).__ref=P,y.add(P),M.register(F,P,P)}function E(F){let P=i.get(F).__ref;P!==void 0&&(y.delete(P),M.unregister(P))}function T(F){L(F.target)}function R(F){C(F.target)}function L(F){F.removeEventListener("dispose",T),E(F),N(F),F.isVideoTexture&&h.delete(F),F.isHTMLTexture&&d.delete(F)}function C(F){F.removeEventListener("dispose",R),E(F),B(F)}function D(){for(let F of y){let P=F.deref();P!==void 0&&(P.isRenderTarget===!0?C(P):L(P))}y.clear(),d.clear()}function N(F){let P=i.get(F);if(P.__webglInit===void 0)return;let te=F.source,Te=m.get(te);if(Te){let ge=Te[P.__cacheKey];ge.usedTimes--,ge.usedTimes===0&&z(F),Object.keys(Te).length===0&&m.delete(te)}i.remove(F)}function z(F){let P=i.get(F);n.deleteTexture(P.__webglTexture);let te=F.source,Te=m.get(te);delete Te[P.__cacheKey],o.memory.textures--}function B(F){let P=i.get(F);P.__depthDisposeCallback&&P.__depthDisposeCallback();let te=F.depthTexture;if(te&&te.renderTarget===F&&L(te),F.isWebGLCubeRenderTarget)for(let ge=0;ge<6;ge++){if(Array.isArray(P.__webglFramebuffer[ge]))for(let Ce=0;Ce<P.__webglFramebuffer[ge].length;Ce++)n.deleteFramebuffer(P.__webglFramebuffer[ge][Ce]);else n.deleteFramebuffer(P.__webglFramebuffer[ge]);P.__webglDepthbuffer&&n.deleteRenderbuffer(P.__webglDepthbuffer[ge])}else{if(Array.isArray(P.__webglFramebuffer))for(let ge=0;ge<P.__webglFramebuffer.length;ge++)n.deleteFramebuffer(P.__webglFramebuffer[ge]);else n.deleteFramebuffer(P.__webglFramebuffer);if(P.__webglDepthbuffer&&n.deleteRenderbuffer(P.__webglDepthbuffer),P.__webglMultisampledFramebuffer&&n.deleteFramebuffer(P.__webglMultisampledFramebuffer),P.__webglColorRenderbuffer)for(let ge=0;ge<P.__webglColorRenderbuffer.length;ge++)P.__webglColorRenderbuffer[ge]&&n.deleteRenderbuffer(P.__webglColorRenderbuffer[ge]);P.__webglDepthRenderbuffer&&n.deleteRenderbuffer(P.__webglDepthRenderbuffer)}let Te=F.textures;for(let ge=0,Ce=Te.length;ge<Ce;ge++){let Re=i.get(Te[ge]);Re.__webglTexture&&(n.deleteTexture(Re.__webglTexture),o.memory.textures--),i.remove(Te[ge])}i.remove(F)}let V=0;function se(){V=0}function he(){return V}function De(F){V=F}function Oe(){let F=V;return F>=r.maxTextures&&ct("WebGLTextures: Trying to use "+(F+1)+" texture units while this GPU supports only "+r.maxTextures),V+=1,F}function ae(F){let P=[];return P.push(F.wrapS),P.push(F.wrapT),P.push(F.wrapR||0),P.push(F.magFilter),P.push(F.minFilter),P.push(F.anisotropy),P.push(F.internalFormat),P.push(F.format),P.push(F.type),P.push(F.generateMipmaps),P.push(F.mipmapsAutoUpdate),P.push(F.premultiplyAlpha),P.push(F.flipY),P.push(F.unpackAlignment),P.push(F.colorSpace),P.join()}function W(F,P){let te=i.get(F);if(F.isVideoTexture&&Xt(F),F.isRenderTargetTexture===!1&&F.isExternalTexture!==!0&&F.version>0&&te.__version!==F.version){let Te=F.image;if(Te===null)ct("WebGLRenderer: Texture marked for update but no image data found.");else if(Te.complete===!1)ct("WebGLRenderer: Texture marked for update but image is incomplete");else{We(te,F,P);return}}else F.isExternalTexture&&(te.__webglTexture=F.sourceTexture?F.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,te.__webglTexture,n.TEXTURE0+P)}function J(F,P){let te=i.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&te.__version!==F.version){We(te,F,P);return}else F.isExternalTexture&&(te.__webglTexture=F.sourceTexture?F.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,te.__webglTexture,n.TEXTURE0+P)}function Z(F,P){let te=i.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&te.__version!==F.version){We(te,F,P);return}t.bindTexture(n.TEXTURE_3D,te.__webglTexture,n.TEXTURE0+P)}function q(F,P){let te=i.get(F);if(F.version>0&&te.__version!==F.version){wt(te,F,P);return}t.bindTexture(n.TEXTURE_CUBE_MAP,te.__webglTexture,n.TEXTURE0+P)}let Q={[Rr]:n.REPEAT,[Fi]:n.CLAMP_TO_EDGE,[Pr]:n.MIRRORED_REPEAT},we={[An]:n.NEAREST,[Yd]:n.NEAREST_MIPMAP_NEAREST,[fa]:n.NEAREST_MIPMAP_LINEAR,[un]:n.LINEAR,[Kl]:n.LINEAR_MIPMAP_NEAREST,[mr]:n.LINEAR_MIPMAP_LINEAR},ye={[Kd]:n.NEVER,[mu]:n.ALWAYS,[jd]:n.LESS,[du]:n.LEQUAL,[$d]:n.EQUAL,[pu]:n.GEQUAL,[Qd]:n.GREATER,[ep]:n.NOTEQUAL};function O(F,P){if(P.type===mi&&e.has("OES_texture_float_linear")===!1&&(P.magFilter===un||P.magFilter===Kl||P.magFilter===fa||P.magFilter===mr||P.minFilter===un||P.minFilter===Kl||P.minFilter===fa||P.minFilter===mr)&&ct("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(F,n.TEXTURE_WRAP_S,Q[P.wrapS]),n.texParameteri(F,n.TEXTURE_WRAP_T,Q[P.wrapT]),(F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY)&&n.texParameteri(F,n.TEXTURE_WRAP_R,Q[P.wrapR]),n.texParameteri(F,n.TEXTURE_MAG_FILTER,we[P.magFilter]),n.texParameteri(F,n.TEXTURE_MIN_FILTER,we[P.minFilter]),P.compareFunction&&(n.texParameteri(F,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(F,n.TEXTURE_COMPARE_FUNC,ye[P.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(P.magFilter===An||P.minFilter!==fa&&P.minFilter!==mr||P.type===mi&&e.has("OES_texture_float_linear")===!1)return;if(P.anisotropy>1||i.get(P).__currentAnisotropy){let te=e.get("EXT_texture_filter_anisotropic");n.texParameterf(F,te.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(P.anisotropy,r.getMaxAnisotropy())),i.get(P).__currentAnisotropy=P.anisotropy}}}function j(F,P){let te=!1;F.__webglInit===void 0&&(F.__webglInit=!0,P.addEventListener("dispose",T),S(P));let Te=P.source,ge=m.get(Te);ge===void 0&&(ge={},m.set(Te,ge));let Ce=ae(P);if(Ce!==F.__cacheKey){ge[Ce]===void 0&&(ge[Ce]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,te=!0),ge[Ce].usedTimes++;let Re=ge[F.__cacheKey];Re!==void 0&&(ge[F.__cacheKey].usedTimes--,Re.usedTimes===0&&z(P)),F.__cacheKey=Ce,F.__webglTexture=ge[Ce].texture}return te}function ue(F,P,te){return Math.floor(Math.floor(F/te)/P)}function xe(F,P,te,Te){let Ce=F.updateRanges;if(Ce.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,P.width,P.height,te,Te,P.data);else{Ce.sort((G,me)=>G.start-me.start);let Re=0;for(let G=1;G<Ce.length;G++){let me=Ce[Re],k=Ce[G],ce=me.start+me.count,le=ue(k.start,P.width,4),_e=ue(me.start,P.width,4);k.start<=ce+1&&le===_e&&ue(k.start+k.count-1,P.width,4)===le?me.count=Math.max(me.count,k.start+k.count-me.start):(++Re,Ce[Re]=k)}Ce.length=Re+1;let de=t.getParameter(n.UNPACK_ROW_LENGTH),fe=t.getParameter(n.UNPACK_SKIP_PIXELS),Le=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,P.width);for(let G=0,me=Ce.length;G<me;G++){let k=Ce[G],ce=Math.floor(k.start/4),le=Math.ceil(k.count/4),_e=ce%P.width,ke=Math.floor(ce/P.width),Xe=le,be=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,_e),t.pixelStorei(n.UNPACK_SKIP_ROWS,ke),t.texSubImage2D(n.TEXTURE_2D,0,_e,ke,Xe,be,te,Te,P.data)}F.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,de),t.pixelStorei(n.UNPACK_SKIP_PIXELS,fe),t.pixelStorei(n.UNPACK_SKIP_ROWS,Le)}}function We(F,P,te){let Te=n.TEXTURE_2D;(P.isDataArrayTexture||P.isCompressedArrayTexture)&&(Te=n.TEXTURE_2D_ARRAY),P.isData3DTexture&&(Te=n.TEXTURE_3D);let ge=j(F,P),Ce=P.source;t.bindTexture(Te,F.__webglTexture,n.TEXTURE0+te);let Re=i.get(Ce);if(Ce.version!==Re.__version||ge===!0){if(t.activeTexture(n.TEXTURE0+te),(typeof ImageBitmap<"u"&&P.image instanceof ImageBitmap)===!1){let be=Ct.getPrimaries(Ct.workingColorSpace),Ze=P.colorSpace===xr?null:Ct.getPrimaries(P.colorSpace),lt=P.colorSpace===xr||be===Ze?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,P.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,lt)}t.pixelStorei(n.UNPACK_ALIGNMENT,P.unpackAlignment);let fe=b(P.image,!1,r.maxTextureSize);fe=rt(P,fe);let Le=s.convert(P.format,P.colorSpace),G=s.convert(P.type),me=_(P.internalFormat,Le,G,P.normalized,P.colorSpace,P.isVideoTexture);O(Te,P);let k,ce=P.mipmaps,le=P.isVideoTexture!==!0,_e=Re.__version===void 0||ge===!0,ke=Ce.dataReady,Xe=g(P,fe);if(P.isDepthTexture)me=f(P.format===gr,P.type),_e&&(le?t.texStorage2D(n.TEXTURE_2D,1,me,fe.width,fe.height):t.texImage2D(n.TEXTURE_2D,0,me,fe.width,fe.height,0,Le,G,null));else if(P.isDataTexture)if(ce.length>0){le&&_e&&t.texStorage2D(n.TEXTURE_2D,Xe,me,ce[0].width,ce[0].height);for(let be=0,Ze=ce.length;be<Ze;be++)k=ce[be],le?ke&&t.texSubImage2D(n.TEXTURE_2D,be,0,0,k.width,k.height,Le,G,k.data):t.texImage2D(n.TEXTURE_2D,be,me,k.width,k.height,0,Le,G,k.data);P.generateMipmaps=!1}else le?(_e&&t.texStorage2D(n.TEXTURE_2D,Xe,me,fe.width,fe.height),ke&&xe(P,fe,Le,G)):t.texImage2D(n.TEXTURE_2D,0,me,fe.width,fe.height,0,Le,G,fe.data);else if(P.isCompressedTexture)if(P.isCompressedArrayTexture){le&&_e&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Xe,me,ce[0].width,ce[0].height,fe.depth);for(let be=0,Ze=ce.length;be<Ze;be++)if(k=ce[be],P.format!==Di)if(Le!==null)if(le){if(ke)if(P.layerUpdates.size>0){let lt=Mu(k.width,k.height,P.format,P.type);for(let Ie of P.layerUpdates){let Rt=k.data.subarray(Ie*lt/k.data.BYTES_PER_ELEMENT,(Ie+1)*lt/k.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,be,0,0,Ie,k.width,k.height,1,Le,Rt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,be,0,0,0,k.width,k.height,fe.depth,Le,k.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,be,me,k.width,k.height,fe.depth,0,k.data,0,0);else ct("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else le?ke&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,be,0,0,0,k.width,k.height,fe.depth,Le,G,k.data):t.texImage3D(n.TEXTURE_2D_ARRAY,be,me,k.width,k.height,fe.depth,0,Le,G,k.data);P.layerUpdates.size>0&&P.clearLayerUpdates()}else{le&&_e&&t.texStorage2D(n.TEXTURE_2D,Xe,me,ce[0].width,ce[0].height);for(let be=0,Ze=ce.length;be<Ze;be++)k=ce[be],P.format!==Di?Le!==null?le?ke&&t.compressedTexSubImage2D(n.TEXTURE_2D,be,0,0,k.width,k.height,Le,k.data):t.compressedTexImage2D(n.TEXTURE_2D,be,me,k.width,k.height,0,k.data):ct("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):le?ke&&t.texSubImage2D(n.TEXTURE_2D,be,0,0,k.width,k.height,Le,G,k.data):t.texImage2D(n.TEXTURE_2D,be,me,k.width,k.height,0,Le,G,k.data)}else if(P.isDataArrayTexture)if(le){if(_e&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Xe,me,fe.width,fe.height,fe.depth),ke)if(P.layerUpdates.size>0){let be=Mu(fe.width,fe.height,P.format,P.type);for(let Ze of P.layerUpdates){let lt=fe.data.subarray(Ze*be/fe.data.BYTES_PER_ELEMENT,(Ze+1)*be/fe.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ze,fe.width,fe.height,1,Le,G,lt)}P.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,fe.width,fe.height,fe.depth,Le,G,fe.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,me,fe.width,fe.height,fe.depth,0,Le,G,fe.data);else if(P.isData3DTexture)le?(_e&&t.texStorage3D(n.TEXTURE_3D,Xe,me,fe.width,fe.height,fe.depth),ke&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,fe.width,fe.height,fe.depth,Le,G,fe.data)):t.texImage3D(n.TEXTURE_3D,0,me,fe.width,fe.height,fe.depth,0,Le,G,fe.data);else if(P.isFramebufferTexture){if(_e)if(le)t.texStorage2D(n.TEXTURE_2D,Xe,me,fe.width,fe.height);else{let be=fe.width,Ze=fe.height;for(let lt=0;lt<Xe;lt++)t.texImage2D(n.TEXTURE_2D,lt,me,be,Ze,0,Le,G,null),be>>=1,Ze>>=1}}else if(P.isHTMLTexture){if("texElementImage2D"in n){let be=n.canvas;if(be.hasAttribute("layoutsubtree")||be.setAttribute("layoutsubtree","true"),fe.parentNode!==be){be.appendChild(fe),d.add(P),be.onpaint=Ze=>{let lt=Ze.changedElements;for(let Ie of d)lt.includes(Ie.image)&&(Ie.needsUpdate=!0)},be.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,fe);else{let lt=n.RGBA,Ie=n.RGBA,Rt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,lt,Ie,Rt,fe)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ce.length>0){if(le&&_e){let be=at(ce[0]);t.texStorage2D(n.TEXTURE_2D,Xe,me,be.width,be.height)}for(let be=0,Ze=ce.length;be<Ze;be++)k=ce[be],le?ke&&t.texSubImage2D(n.TEXTURE_2D,be,0,0,Le,G,k):t.texImage2D(n.TEXTURE_2D,be,me,Le,G,k);P.generateMipmaps=!1}else if(le){if(_e){let be=at(fe);t.texStorage2D(n.TEXTURE_2D,Xe,me,be.width,be.height)}ke&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Le,G,fe)}else t.texImage2D(n.TEXTURE_2D,0,me,Le,G,fe);A(P)&&P.mipmapsAutoUpdate===!0&&w(Te),Re.__version=Ce.version,P.onUpdate&&P.onUpdate(P)}F.__version=P.version}function wt(F,P,te){if(P.image.length!==6)return;let Te=j(F,P),ge=P.source;t.bindTexture(n.TEXTURE_CUBE_MAP,F.__webglTexture,n.TEXTURE0+te);let Ce=i.get(ge);if(ge.version!==Ce.__version||Te===!0){t.activeTexture(n.TEXTURE0+te);let Re=Ct.getPrimaries(Ct.workingColorSpace),de=P.colorSpace===xr?null:Ct.getPrimaries(P.colorSpace),fe=P.colorSpace===xr||Re===de?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,P.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,P.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,fe);let Le=P.isCompressedTexture||P.image[0].isCompressedTexture,G=P.image[0]&&P.image[0].isDataTexture,me=[];for(let Ie=0;Ie<6;Ie++)!Le&&!G?me[Ie]=b(P.image[Ie],!0,r.maxCubemapSize):me[Ie]=G?P.image[Ie].image:P.image[Ie],me[Ie]=rt(P,me[Ie]);let k=me[0],ce=s.convert(P.format,P.colorSpace),le=s.convert(P.type),_e=_(P.internalFormat,ce,le,P.normalized,P.colorSpace),ke=P.isVideoTexture!==!0,Xe=Ce.__version===void 0||Te===!0,be=ge.dataReady,Ze=g(P,k);O(n.TEXTURE_CUBE_MAP,P);let lt;if(P.isDepthTexture){if(_e=f(P.format===gr,P.type),Xe)if(ke)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,_e,k.width,k.height);else for(let Ie=0;Ie<6;Ie++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,_e,k.width,k.height,0,ce,le,null)}else if(Le){ke&&Xe&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ze,_e,k.width,k.height);for(let Ie=0;Ie<6;Ie++){lt=me[Ie].mipmaps;for(let Rt=0;Rt<lt.length;Rt++){let bn=lt[Rt];P.format!==Di?ce!==null?ke?be&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,Rt,0,0,bn.width,bn.height,ce,bn.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,Rt,_e,bn.width,bn.height,0,bn.data):ct("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ke?be&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,Rt,0,0,bn.width,bn.height,ce,le,bn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,Rt,_e,bn.width,bn.height,0,ce,le,bn.data)}}}else{if(lt=P.mipmaps,ke&&Xe){lt.length>0&&Ze++;let Ie=at(me[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ze,_e,Ie.width,Ie.height)}for(let Ie=0;Ie<6;Ie++)if(G){ke?be&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,0,0,me[Ie].width,me[Ie].height,ce,le,me[Ie].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,_e,me[Ie].width,me[Ie].height,0,ce,le,me[Ie].data);for(let Rt=0;Rt<lt.length;Rt++){let _r=lt[Rt].image[Ie].image;ke?be&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,Rt+1,0,0,_r.width,_r.height,ce,le,_r.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,Rt+1,_e,_r.width,_r.height,0,ce,le,_r.data)}}else{ke?be&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,0,0,ce,le,me[Ie]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,_e,ce,le,me[Ie]);for(let Rt=0;Rt<lt.length;Rt++){let bn=lt[Rt];ke?be&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,Rt+1,0,0,ce,le,bn.image[Ie]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,Rt+1,_e,ce,le,bn.image[Ie])}}}A(P)&&P.mipmapsAutoUpdate===!0&&w(n.TEXTURE_CUBE_MAP),Ce.__version=ge.version,P.onUpdate&&P.onUpdate(P)}F.__version=P.version}function zt(F,P,te,Te,ge,Ce){let Re=s.convert(te.format,te.colorSpace),de=s.convert(te.type),fe=_(te.internalFormat,Re,de,te.normalized,te.colorSpace),Le=i.get(P),G=i.get(te);if(G.__renderTarget=P,!Le.__hasExternalTextures){let me=Math.max(1,P.width>>Ce),k=Math.max(1,P.height>>Ce);ge===n.TEXTURE_3D||ge===n.TEXTURE_2D_ARRAY?t.texImage3D(ge,Ce,fe,me,k,P.depth,0,Re,de,null):t.texImage2D(ge,Ce,fe,me,k,0,Re,de,null)}t.bindFramebuffer(n.FRAMEBUFFER,F),Ae(P)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Te,ge,G.__webglTexture,0,vt(P)):(ge===n.TEXTURE_2D||ge>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ge<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Te,ge,G.__webglTexture,Ce),t.bindFramebuffer(n.FRAMEBUFFER,null)}function st(F,P,te){if(n.bindRenderbuffer(n.RENDERBUFFER,F),P.depthBuffer){let Te=P.depthTexture,ge=Te&&Te.isDepthTexture?Te.type:null,Ce=f(P.stencilBuffer,ge),Re=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Ae(P)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,vt(P),Ce,P.width,P.height):te?n.renderbufferStorageMultisample(n.RENDERBUFFER,vt(P),Ce,P.width,P.height):n.renderbufferStorage(n.RENDERBUFFER,Ce,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Re,n.RENDERBUFFER,F)}else{let Te=P.textures;for(let ge=0;ge<Te.length;ge++){let Ce=Te[ge],Re=s.convert(Ce.format,Ce.colorSpace),de=s.convert(Ce.type),fe=_(Ce.internalFormat,Re,de,Ce.normalized,Ce.colorSpace);Ae(P)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,vt(P),fe,P.width,P.height):te?n.renderbufferStorageMultisample(n.RENDERBUFFER,vt(P),fe,P.width,P.height):n.renderbufferStorage(n.RENDERBUFFER,fe,P.width,P.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Wt(F,P,te){let Te=P.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,F),!(P.depthTexture&&P.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ge=i.get(P.depthTexture);ge.__renderTarget=P;let Ce=Te?P.depthTexture.image[0]:P.depthTexture.image;(!ge.__webglTexture||Ce.width!==P.width||Ce.height!==P.height)&&(Ce.width=P.width,Ce.height=P.height,P.depthTexture.needsUpdate=!0),Te?q(P.depthTexture,0):W(P.depthTexture,0);let Re=ge.__webglTexture,de=vt(P),fe=Te?n.TEXTURE_CUBE_MAP_POSITIVE_X+te:n.TEXTURE_2D,Le=P.depthTexture.format===gr?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(P.depthTexture.format===hr)Ae(P)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Le,fe,Re,0,de):n.framebufferTexture2D(n.FRAMEBUFFER,Le,fe,Re,0);else if(P.depthTexture.format===gr)Ae(P)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Le,fe,Re,0,de):n.framebufferTexture2D(n.FRAMEBUFFER,Le,fe,Re,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function re(F){let P=i.get(F),te=F.isWebGLCubeRenderTarget===!0;if(P.__boundDepthTexture!==F.depthTexture){let Te=F.depthTexture;if(P.__depthDisposeCallback&&P.__depthDisposeCallback(),Te){let ge=()=>{delete P.__boundDepthTexture,delete P.__depthDisposeCallback,Te.removeEventListener("dispose",ge)};Te.addEventListener("dispose",ge),P.__depthDisposeCallback=ge}P.__boundDepthTexture=Te}if(F.depthTexture&&!P.__autoAllocateDepthBuffer)if(te)for(let Te=0;Te<6;Te++)Wt(P.__webglFramebuffer[Te],F,Te);else F.texture.mipmaps.length>0?Wt(P.__webglFramebuffer[0],F,0):Wt(P.__webglFramebuffer,F,0);else if(te){P.__webglDepthbuffer=[];for(let Te=0;Te<6;Te++)if(t.bindFramebuffer(n.FRAMEBUFFER,P.__webglFramebuffer[Te]),P.__webglDepthbuffer[Te]===void 0)P.__webglDepthbuffer[Te]=n.createRenderbuffer(),st(P.__webglDepthbuffer[Te],F,!1);else{let ge=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ce=P.__webglDepthbuffer[Te];n.bindRenderbuffer(n.RENDERBUFFER,Ce),n.framebufferRenderbuffer(n.FRAMEBUFFER,ge,n.RENDERBUFFER,Ce)}}else if(F.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,P.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,P.__webglFramebuffer),P.__webglDepthbuffer===void 0)P.__webglDepthbuffer=n.createRenderbuffer(),st(P.__webglDepthbuffer,F,!1);else{let ge=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ce=P.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Ce),n.framebufferRenderbuffer(n.FRAMEBUFFER,ge,n.RENDERBUFFER,Ce)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function He(F,P,te){let Te=i.get(F);P!==void 0&&zt(Te.__webglFramebuffer,F,F.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),te!==void 0&&re(F)}function $e(F){let P=F.texture,te=i.get(F),Te=i.get(P);F.addEventListener("dispose",R),S(F);let ge=F.textures,Ce=F.isWebGLCubeRenderTarget===!0,Re=ge.length>1;if(Re||(Te.__webglTexture===void 0&&(Te.__webglTexture=n.createTexture()),Te.__version=P.version,o.memory.textures++),Ce){te.__webglFramebuffer=[];for(let de=0;de<6;de++)if(P.mipmaps.length>0){te.__webglFramebuffer[de]=[];for(let fe=0;fe<P.mipmaps.length;fe++)te.__webglFramebuffer[de][fe]=n.createFramebuffer()}else te.__webglFramebuffer[de]=n.createFramebuffer()}else{if(P.mipmaps.length>0){te.__webglFramebuffer=[];for(let de=0;de<P.mipmaps.length;de++)te.__webglFramebuffer[de]=n.createFramebuffer()}else te.__webglFramebuffer=n.createFramebuffer();if(Re)for(let de=0,fe=ge.length;de<fe;de++){let Le=i.get(ge[de]);Le.__webglTexture===void 0&&(Le.__webglTexture=n.createTexture(),o.memory.textures++)}if(F.samples>0&&Ae(F)===!1){te.__webglMultisampledFramebuffer=n.createFramebuffer(),te.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,te.__webglMultisampledFramebuffer);for(let de=0;de<ge.length;de++){let fe=ge[de];te.__webglColorRenderbuffer[de]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,te.__webglColorRenderbuffer[de]);let Le=s.convert(fe.format,fe.colorSpace),G=s.convert(fe.type),me=_(fe.internalFormat,Le,G,fe.normalized,fe.colorSpace,F.isXRRenderTarget===!0),k=vt(F);n.renderbufferStorageMultisample(n.RENDERBUFFER,k,me,F.width,F.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+de,n.RENDERBUFFER,te.__webglColorRenderbuffer[de])}n.bindRenderbuffer(n.RENDERBUFFER,null),F.depthBuffer&&(te.__webglDepthRenderbuffer=n.createRenderbuffer(),st(te.__webglDepthRenderbuffer,F,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Ce){t.bindTexture(n.TEXTURE_CUBE_MAP,Te.__webglTexture),O(n.TEXTURE_CUBE_MAP,P);for(let de=0;de<6;de++)if(P.mipmaps.length>0)for(let fe=0;fe<P.mipmaps.length;fe++)zt(te.__webglFramebuffer[de][fe],F,P,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+de,fe);else zt(te.__webglFramebuffer[de],F,P,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+de,0);A(P)?w(n.TEXTURE_CUBE_MAP):P.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,P.mipmaps.length-1),t.unbindTexture()}else if(Re){for(let de=0,fe=ge.length;de<fe;de++){let Le=ge[de],G=i.get(Le),me=n.TEXTURE_2D;(F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(me=F.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(me,G.__webglTexture),O(me,Le),zt(te.__webglFramebuffer,F,Le,n.COLOR_ATTACHMENT0+de,me,0),A(Le)&&w(me)}t.unbindTexture()}else{let de=n.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(de=F.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(de,Te.__webglTexture),O(de,P),P.mipmaps.length>0)for(let fe=0;fe<P.mipmaps.length;fe++)zt(te.__webglFramebuffer[fe],F,P,n.COLOR_ATTACHMENT0,de,fe);else zt(te.__webglFramebuffer,F,P,n.COLOR_ATTACHMENT0,de,0);A(P)?w(de):P.mipmaps.length>0&&n.texParameteri(de,n.TEXTURE_MAX_LEVEL,P.mipmaps.length-1),t.unbindTexture()}F.depthBuffer&&re(F)}function H(F){let P=F.textures;for(let te=0,Te=P.length;te<Te;te++){let ge=P[te];if(A(ge)&&ge.mipmapsAutoUpdate===!0){let Ce=p(F),Re=i.get(ge).__webglTexture;t.bindTexture(Ce,Re),w(Ce),t.unbindTexture()}}}let ve=[];function Dt(F){if(F.samples>0){if(Ae(F)===!1){let P=F.textures,te=F.width,Te=F.height,ge=n.COLOR_BUFFER_BIT,Ce=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Re=i.get(F),de=P.length>1;if(de)for(let Le=0;Le<P.length;Le++)t.bindFramebuffer(n.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Le,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Re.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Le,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Re.__webglMultisampledFramebuffer),F.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Re.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let Le=0;Le<P.length;Le++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(ge|=n.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(ge|=n.STENCIL_BUFFER_BIT)),de){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Re.__webglColorRenderbuffer[Le]);let G=i.get(P[Le]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,G,0)}n.blitFramebuffer(0,0,te,Te,0,0,te,Te,ge,n.NEAREST),l===!0&&(ve.length=0,ve.push(n.COLOR_ATTACHMENT0+Le),F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&ve.push(Ce),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ve))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),de)for(let Le=0;Le<P.length;Le++){t.bindFramebuffer(n.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Le,n.RENDERBUFFER,Re.__webglColorRenderbuffer[Le]);let G=i.get(P[Le]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Re.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Le,n.TEXTURE_2D,G,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Re.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&l){let P=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[P])}}}function vt(F){return Math.min(r.maxSamples,F.samples)}function Ae(F){let P=i.get(F);return F.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&P.__useRenderToTexture!==!1}function Xt(F){let P=o.render.frame;h.get(F)!==P&&(h.set(F,P),F.update())}function rt(F,P){let te=F.colorSpace,Te=F.format,ge=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||te!==Ho&&te!==xr&&(Ct.getTransfer(te)===Bt?(Te!==Di||ge!==Kn)&&ct("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ut("WebGLTextures: Unsupported texture color space:",te)),P}function at(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(c.width=F.naturalWidth||F.width,c.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(c.width=F.displayWidth,c.height=F.displayHeight):(c.width=F.width,c.height=F.height),c}this.allocateTextureUnit=Oe,this.resetTextureUnits=se,this.getTextureUnits=he,this.setTextureUnits=De,this.setTexture2D=W,this.setTexture2DArray=J,this.setTexture3D=Z,this.setTextureCube=q,this.rebindTextures=He,this.setupRenderTarget=$e,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=Dt,this.setupDepthRenderbuffer=re,this.setupFrameBufferTexture=zt,this.useMultisampledRTT=Ae,this.dispose=D}function s_(n,e){function t(i,r=xr){let s,o=Ct.getTransfer(r);if(i===Kn)return n.UNSIGNED_BYTE;if(i===$l)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ql)return n.UNSIGNED_SHORT_5_5_5_1;if(i===cu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===hu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===au)return n.BYTE;if(i===lu)return n.SHORT;if(i===co)return n.UNSIGNED_SHORT;if(i===jl)return n.INT;if(i===Ii)return n.UNSIGNED_INT;if(i===mi)return n.FLOAT;if(i===Li)return n.HALF_FLOAT;if(i===uu)return n.ALPHA;if(i===fu)return n.RGB;if(i===Di)return n.RGBA;if(i===hr)return n.DEPTH_COMPONENT;if(i===gr)return n.DEPTH_STENCIL;if(i===ho)return n.RED;if(i===ec)return n.RED_INTEGER;if(i===kr)return n.RG;if(i===tc)return n.RG_INTEGER;if(i===nc)return n.RGBA_INTEGER;if(i===da||i===pa||i===ma||i===ga)if(o===Bt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===da)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===pa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ma)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ga)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===da)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===pa)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ma)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ga)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ic||i===rc||i===sc||i===oc)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===ic)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===rc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===sc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===oc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ac||i===lc||i===cc||i===hc||i===uc||i===xa||i===fc)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===ac||i===lc)return o===Bt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===cc)return o===Bt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===hc)return s.COMPRESSED_R11_EAC;if(i===uc)return s.COMPRESSED_SIGNED_R11_EAC;if(i===xa)return s.COMPRESSED_RG11_EAC;if(i===fc)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===dc||i===pc||i===mc||i===gc||i===xc||i===yc||i===vc||i===_c||i===Mc||i===bc||i===Sc||i===wc||i===Tc||i===Ac)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===dc)return o===Bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===pc)return o===Bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===mc)return o===Bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===gc)return o===Bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===xc)return o===Bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===yc)return o===Bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===vc)return o===Bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===_c)return o===Bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Mc)return o===Bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===bc)return o===Bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Sc)return o===Bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===wc)return o===Bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Tc)return o===Bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ac)return o===Bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ec||i===Cc||i===Rc)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Ec)return o===Bt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Cc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Rc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Pc||i===Ic||i===ya||i===Lc)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Pc)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Ic)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ya)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Lc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===as?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var o_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,a_=`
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

}`,zu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new na(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new xn({vertexShader:o_,fragmentShader:a_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new It(new En(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Uu=class extends ki{constructor(e,t){super();let i=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,u=null,m=null,y=null,M=typeof XRWebGLBinding<"u",x=new zu,v={},b=t.getContextAttributes(),A=null,w=null,p=[],_=[],f=new ht,g=null,S=null,E=new Tn;E.viewport=new $t;let T=new Tn;T.viewport=new $t;let R=[E,T],L=new Yl,C=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ae){let W=p[ae];return W===void 0&&(W=new Js,p[ae]=W),W.getTargetRaySpace()},this.getControllerGrip=function(ae){let W=p[ae];return W===void 0&&(W=new Js,p[ae]=W),W.getGripSpace()},this.getHand=function(ae){let W=p[ae];return W===void 0&&(W=new Js,p[ae]=W),W.getHandSpace()};function N(ae){let W=_.indexOf(ae.inputSource);if(W===-1)return;let J=p[W];J!==void 0&&(J.update(ae.inputSource,ae.frame,c||o),J.dispatchEvent({type:ae.type,data:ae.inputSource}))}function z(){r.removeEventListener("select",N),r.removeEventListener("selectstart",N),r.removeEventListener("selectend",N),r.removeEventListener("squeeze",N),r.removeEventListener("squeezestart",N),r.removeEventListener("squeezeend",N),r.removeEventListener("end",z),r.removeEventListener("inputsourceschange",B);for(let ae=0;ae<p.length;ae++){let W=_[ae];W!==null&&(_[ae]=null,p[ae].disconnect(W))}C=null,D=null,x.reset();for(let ae in v)delete v[ae];if(e.setRenderTarget(A),m=null,u=null,d=null,r=null,w=null,Oe.stop(),i.isPresenting=!1,e.setPixelRatio(g),e.setSize(f.width,f.height,!1),S!==null){let ae=S.camera;ae.fov=S.fov,ae.zoom=S.zoom,ae.updateProjectionMatrix(),S=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ae){s=ae,i.isPresenting===!0&&ct("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ae){a=ae,i.isPresenting===!0&&ct("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(ae){c=ae},this.getBaseLayer=function(){return u!==null?u:m},this.getBinding=function(){return d===null&&M&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return y},this.getSession=function(){return r},this.setSession=async function(ae){if(r=ae,r!==null){if(A=e.getRenderTarget(),r.addEventListener("select",N),r.addEventListener("selectstart",N),r.addEventListener("selectend",N),r.addEventListener("squeeze",N),r.addEventListener("squeezestart",N),r.addEventListener("squeezeend",N),r.addEventListener("end",z),r.addEventListener("inputsourceschange",B),b.xrCompatible!==!0&&await t.makeXRCompatible(),g=e.getPixelRatio(),e.getSize(f),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let J=null,Z=null,q=null;b.depth&&(q=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,J=b.stencil?gr:hr,Z=b.stencil?as:Ii);let Q={colorFormat:t.RGBA8,depthFormat:q,scaleFactor:s};d=this.getBinding(),u=d.createProjectionLayer(Q),r.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),w=new qn(u.textureWidth,u.textureHeight,{format:Di,type:Kn,depthTexture:new dr(u.textureWidth,u.textureHeight,Z,void 0,void 0,void 0,void 0,void 0,void 0,J),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let J={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:s};m=new XRWebGLLayer(r,t,J),r.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),w=new qn(m.framebufferWidth,m.framebufferHeight,{format:Di,type:Kn,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),Oe.setContext(r),Oe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function B(ae){for(let W=0;W<ae.removed.length;W++){let J=ae.removed[W],Z=_.indexOf(J);Z>=0&&(_[Z]=null,p[Z].disconnect(J))}for(let W=0;W<ae.added.length;W++){let J=ae.added[W],Z=_.indexOf(J);if(Z===-1){for(let Q=0;Q<p.length;Q++)if(Q>=_.length){_.push(J),Z=Q;break}else if(_[Q]===null){_[Q]=J,Z=Q;break}if(Z===-1)break}let q=p[Z];q&&q.connect(J)}}function V(ae,W){W===null?ae.matrixWorld.copy(ae.matrix):ae.matrixWorld.multiplyMatrices(W.matrixWorld,ae.matrix),ae.matrixWorldInverse.copy(ae.matrixWorld).invert()}this.updateCamera=function(ae){if(r===null)return;let W=ae.near,J=ae.far;x.texture!==null&&(x.depthNear>0&&(W=x.depthNear),x.depthFar>0&&(J=x.depthFar)),L.near=T.near=E.near=W,L.far=T.far=E.far=J,(C!==L.near||D!==L.far)&&(r.updateRenderState({depthNear:L.near,depthFar:L.far}),C=L.near,D=L.far),L.layers.mask=ae.layers.mask|6,E.layers.mask=L.layers.mask&-5,T.layers.mask=L.layers.mask&-3;let Z=ae.parent,q=L.cameras;V(L,Z);for(let Q=0;Q<q.length;Q++)V(q[Q],Z);L.projectionMatrix.copy(E.projectionMatrix),L.projectionMatrixInverse.copy(E.projectionMatrixInverse),S===null&&ae.isPerspectiveCamera&&(S={camera:ae,fov:ae.fov,zoom:ae.zoom}),se(ae,L,Z)};function se(ae,W,J){J===null?ae.matrix.copy(W.matrixWorld):(ae.matrix.copy(J.matrixWorld),ae.matrix.invert(),ae.matrix.multiply(W.matrixWorld)),ae.matrix.decompose(ae.position,ae.quaternion,ae.scale),ae.updateMatrixWorld(!0),ae.projectionMatrix.copy(W.projectionMatrix),ae.projectionMatrixInverse.copy(W.projectionMatrixInverse),ae.isPerspectiveCamera&&(ae.fov=El*2*Math.atan(1/ae.projectionMatrix.elements[5]),ae.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(u===null&&m===null))return l},this.setFoveation=function(ae){l=ae,u!==null&&(u.fixedFoveation=ae),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=ae)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(L)},this.getCameraTexture=function(ae){return v[ae]};let he=null;function De(ae,W){if(h=W.getViewerPose(c||o),y=W,h!==null){let J=h.views;m!==null&&(e.setRenderTargetFramebuffer(w,m.framebuffer),e.setRenderTarget(w));let Z=!1;J.length!==L.cameras.length&&(L.cameras.length=0,Z=!0);for(let ye=0;ye<J.length;ye++){let O=J[ye],j=null;if(m!==null)j=m.getViewport(O);else{let xe=d.getViewSubImage(u,O);j=xe.viewport,ye===0&&(e.setRenderTargetTextures(w,xe.colorTexture,xe.depthStencilTexture),e.setRenderTarget(w))}let ue=R[ye];ue===void 0&&(ue=new Tn,ue.layers.enable(ye),ue.viewport=new $t,R[ye]=ue),ue.matrix.fromArray(O.transform.matrix),ue.matrix.decompose(ue.position,ue.quaternion,ue.scale),ue.projectionMatrix.fromArray(O.projectionMatrix),ue.projectionMatrixInverse.copy(ue.projectionMatrix).invert(),ue.viewport.set(j.x,j.y,j.width,j.height),ye===0&&(L.matrix.copy(ue.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Z===!0&&L.cameras.push(ue)}let q=r.enabledFeatures;if(q&&q.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&M){d=i.getBinding();let ye=d.getDepthInformation(J[0]);ye&&ye.isValid&&ye.texture&&x.init(ye,r.renderState)}if(q&&q.includes("camera-access")&&M){e.state.unbindTexture(),d=i.getBinding();for(let ye=0;ye<J.length;ye++){let O=J[ye].camera;if(O){let j=v[O];j||(j=new na,v[O]=j);let ue=d.getCameraImage(O);j.sourceTexture=ue}}}}for(let J=0;J<p.length;J++){let Z=_[J],q=p[J];Z!==null&&q!==void 0&&q.update(Z,W,c||o)}he&&he(ae,W),W.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:W}),y=null}let Oe=new Np;Oe.setAnimationLoop(De),this.setAnimationLoop=function(ae){he=ae},this.dispose=function(){}}},l_=new Ht,Wp=new dt;Wp.set(-1,0,0,0,1,0,0,0,1);function c_(n,e){function t(x,v){x.matrixAutoUpdate===!0&&x.updateMatrix(),v.value.copy(x.matrix)}function i(x,v){v.color.getRGB(x.fogColor.value,yu(n)),v.isFog?(x.fogNear.value=v.near,x.fogFar.value=v.far):v.isFogExp2&&(x.fogDensity.value=v.density)}function r(x,v,b,A,w){v.isNodeMaterial?v.uniformsNeedUpdate=!1:v.isMeshBasicMaterial?s(x,v):v.isMeshLambertMaterial?(s(x,v),v.envMap&&(x.envMapIntensity.value=v.envMapIntensity)):v.isMeshToonMaterial?(s(x,v),d(x,v)):v.isMeshPhongMaterial?(s(x,v),h(x,v),v.envMap&&(x.envMapIntensity.value=v.envMapIntensity)):v.isMeshStandardMaterial?(s(x,v),u(x,v),v.isMeshPhysicalMaterial&&m(x,v,w)):v.isMeshMatcapMaterial?(s(x,v),y(x,v)):v.isMeshDepthMaterial?s(x,v):v.isMeshDistanceMaterial?(s(x,v),M(x,v)):v.isMeshNormalMaterial?s(x,v):v.isLineBasicMaterial?(o(x,v),v.isLineDashedMaterial&&a(x,v)):v.isPointsMaterial?l(x,v,b,A):v.isSpriteMaterial?c(x,v):v.isShadowMaterial?(x.color.value.copy(v.color),x.opacity.value=v.opacity):v.isShaderMaterial&&(v.uniformsNeedUpdate=!1)}function s(x,v){x.opacity.value=v.opacity,v.color&&x.diffuse.value.copy(v.color),v.emissive&&x.emissive.value.copy(v.emissive).multiplyScalar(v.emissiveIntensity),v.map&&(x.map.value=v.map,t(v.map,x.mapTransform)),v.alphaMap&&(x.alphaMap.value=v.alphaMap,t(v.alphaMap,x.alphaMapTransform)),v.bumpMap&&(x.bumpMap.value=v.bumpMap,t(v.bumpMap,x.bumpMapTransform),x.bumpScale.value=v.bumpScale,v.side===Pn&&(x.bumpScale.value*=-1)),v.normalMap&&(x.normalMap.value=v.normalMap,t(v.normalMap,x.normalMapTransform),x.normalScale.value.copy(v.normalScale),v.side===Pn&&x.normalScale.value.negate()),v.displacementMap&&(x.displacementMap.value=v.displacementMap,t(v.displacementMap,x.displacementMapTransform),x.displacementScale.value=v.displacementScale,x.displacementBias.value=v.displacementBias),v.emissiveMap&&(x.emissiveMap.value=v.emissiveMap,t(v.emissiveMap,x.emissiveMapTransform)),v.specularMap&&(x.specularMap.value=v.specularMap,t(v.specularMap,x.specularMapTransform)),v.alphaTest>0&&(x.alphaTest.value=v.alphaTest);let b=e.get(v),A=b.envMap,w=b.envMapRotation;A&&(x.envMap.value=A,x.envMapRotation.value.setFromMatrix4(l_.makeRotationFromEuler(w)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(Wp),x.reflectivity.value=v.reflectivity,x.ior.value=v.ior,x.refractionRatio.value=v.refractionRatio),v.lightMap&&(x.lightMap.value=v.lightMap,x.lightMapIntensity.value=v.lightMapIntensity,t(v.lightMap,x.lightMapTransform)),v.aoMap&&(x.aoMap.value=v.aoMap,x.aoMapIntensity.value=v.aoMapIntensity,t(v.aoMap,x.aoMapTransform))}function o(x,v){x.diffuse.value.copy(v.color),x.opacity.value=v.opacity,v.map&&(x.map.value=v.map,t(v.map,x.mapTransform))}function a(x,v){x.dashSize.value=v.dashSize,x.totalSize.value=v.dashSize+v.gapSize,x.scale.value=v.scale}function l(x,v,b,A){x.diffuse.value.copy(v.color),x.opacity.value=v.opacity,x.size.value=v.size*b,x.scale.value=A*.5,v.map&&(x.map.value=v.map,t(v.map,x.uvTransform)),v.alphaMap&&(x.alphaMap.value=v.alphaMap,t(v.alphaMap,x.alphaMapTransform)),v.alphaTest>0&&(x.alphaTest.value=v.alphaTest)}function c(x,v){x.diffuse.value.copy(v.color),x.opacity.value=v.opacity,x.rotation.value=v.rotation,v.map&&(x.map.value=v.map,t(v.map,x.mapTransform)),v.alphaMap&&(x.alphaMap.value=v.alphaMap,t(v.alphaMap,x.alphaMapTransform)),v.alphaTest>0&&(x.alphaTest.value=v.alphaTest)}function h(x,v){x.specular.value.copy(v.specular),x.shininess.value=Math.max(v.shininess,1e-4)}function d(x,v){v.gradientMap&&(x.gradientMap.value=v.gradientMap)}function u(x,v){x.metalness.value=v.metalness,v.metalnessMap&&(x.metalnessMap.value=v.metalnessMap,t(v.metalnessMap,x.metalnessMapTransform)),x.roughness.value=v.roughness,v.roughnessMap&&(x.roughnessMap.value=v.roughnessMap,t(v.roughnessMap,x.roughnessMapTransform)),v.envMap&&(x.envMapIntensity.value=v.envMapIntensity)}function m(x,v,b){x.ior.value=v.ior,v.diffuseRoughness>0&&(x.diffuseRoughness.value=v.diffuseRoughness,v.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=v.diffuseRoughnessMap,t(v.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),v.sheen>0&&(x.sheenColor.value.copy(v.sheenColor).multiplyScalar(v.sheen),x.sheenRoughness.value=v.sheenRoughness,v.sheenColorMap&&(x.sheenColorMap.value=v.sheenColorMap,t(v.sheenColorMap,x.sheenColorMapTransform)),v.sheenRoughnessMap&&(x.sheenRoughnessMap.value=v.sheenRoughnessMap,t(v.sheenRoughnessMap,x.sheenRoughnessMapTransform))),v.clearcoat>0&&(x.clearcoat.value=v.clearcoat,x.clearcoatRoughness.value=v.clearcoatRoughness,v.clearcoatMap&&(x.clearcoatMap.value=v.clearcoatMap,t(v.clearcoatMap,x.clearcoatMapTransform)),v.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=v.clearcoatRoughnessMap,t(v.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),v.clearcoatNormalMap&&(x.clearcoatNormalMap.value=v.clearcoatNormalMap,t(v.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(v.clearcoatNormalScale),v.side===Pn&&x.clearcoatNormalScale.value.negate())),v.dispersion>0&&(x.dispersion.value=v.dispersion),v.retroreflectivity>0&&(x.retroreflectivity.value=v.retroreflectivity),v.iridescence>0&&(x.iridescence.value=v.iridescence,x.iridescenceIOR.value=v.iridescenceIOR,x.iridescenceThicknessMinimum.value=v.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=v.iridescenceThicknessMaximum,v.iridescenceMap&&(x.iridescenceMap.value=v.iridescenceMap,t(v.iridescenceMap,x.iridescenceMapTransform)),v.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=v.iridescenceThicknessMap,t(v.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),v.transmission>0&&(x.transmission.value=v.transmission,x.transmissionSamplerMap.value=b.texture,x.transmissionSamplerSize.value.set(b.width,b.height),v.transmissionMap&&(x.transmissionMap.value=v.transmissionMap,t(v.transmissionMap,x.transmissionMapTransform)),x.thickness.value=v.thickness,v.thicknessMap&&(x.thicknessMap.value=v.thicknessMap,t(v.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=v.attenuationDistance,x.attenuationColor.value.copy(v.attenuationColor)),v.anisotropy>0&&(x.anisotropyVector.value.set(v.anisotropy*Math.cos(v.anisotropyRotation),v.anisotropy*Math.sin(v.anisotropyRotation)),v.anisotropyMap&&(x.anisotropyMap.value=v.anisotropyMap,t(v.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=v.specularIntensity,x.specularColor.value.copy(v.specularColor),v.specularColorMap&&(x.specularColorMap.value=v.specularColorMap,t(v.specularColorMap,x.specularColorMapTransform)),v.specularIntensityMap&&(x.specularIntensityMap.value=v.specularIntensityMap,t(v.specularIntensityMap,x.specularIntensityMapTransform))}function y(x,v){v.matcap&&(x.matcap.value=v.matcap)}function M(x,v){let b=e.get(v).light;x.referencePosition.value.setFromMatrixPosition(b.matrixWorld),x.nearDistance.value=b.shadow.camera.near,x.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function h_(n,e,t,i){let r={},s={};function o(b,A){let w=A.program;i.uniformBlockBinding(b,w,r[b.id])}function a(b,A){let w=r[b.id];w===void 0&&(y(b),w=l(b),r[b.id]=w,b.addEventListener("dispose",x));let p=A.program;i.updateUBOMapping(b,p);let _=e.render.frame;s[b.id]!==_&&(c(b),s[b.id]=_)}function l(b){let A=n.createBuffer(),w=b.__size,p=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,A),n.bufferData(n.UNIFORM_BUFFER,w,p),n.bindBuffer(n.UNIFORM_BUFFER,null),A}function c(b){let A=r[b.id],w=b.uniforms,p=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,A);for(let _=0,f=w.length;_<f;_++){let g=w[_];if(Array.isArray(g))for(let S=0,E=g.length;S<E;S++)h(g[S],_,S,p);else h(g,_,0,p)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(b,A,w,p){if(u(b,A,w,p)===!0){let _=b.__offset,f=b.value;if(Array.isArray(f)){let g=0;for(let S=0;S<f.length;S++){let E=f[S],T=M(E,!0);d(E,b.__data,g),g+=T.storage/Float32Array.BYTES_PER_ELEMENT}}else d(f,b.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,_,b.__data)}}function d(b,A,w){typeof b=="number"||typeof b=="boolean"?A[w]=b:b.isMatrix3?(A[w]=b.elements[0],A[w+1]=b.elements[1],A[w+2]=b.elements[2],A[w+3]=0,A[w+4]=b.elements[3],A[w+5]=b.elements[4],A[w+6]=b.elements[5],A[w+7]=0,A[w+8]=b.elements[6],A[w+9]=b.elements[7],A[w+10]=b.elements[8],A[w+11]=0):ArrayBuffer.isView(b)?A.set(b.subarray(0,A.length-w),w):b.toArray(A,w)}function u(b,A,w,p){let _=b.value,f=A+"_"+w;if(Array.isArray(_)){p[f]===void 0&&(p[f]=[]);let g=p[f],S=!1;for(let E=0;E<_.length;E++)m(_[E],g,E)===!0&&(S=!0);return S}return m(_,p,f)}function m(b,A,w){if(A[w]===void 0)return typeof b=="number"||typeof b=="boolean"?A[w]=b:ArrayBuffer.isView(b)?A[w]=b.slice():A[w]=b.clone(),!0;{let p=A[w];if(typeof b=="number"||typeof b=="boolean"){if(p!==b)return A[w]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(p.equals(b)===!1)return p.copy(b),!0}}return!1}function y(b){let A=b.uniforms,w=0,p=16;for(let f=0,g=A.length;f<g;f++){let S=Array.isArray(A[f])?A[f]:[A[f]];for(let E=0,T=S.length;E<T;E++){let R=S[E],L=Array.isArray(R.value)?R.value:[R.value],C=Array.isArray(A[f])||Array.isArray(R.value),D=w;for(let z=0,B=L.length;z<B;z++){let V=L[z],se=M(V,C),he=w%p,De=he%se.boundary,Oe=he+De;w+=De,Oe!==0&&p-Oe<se.storage&&(w+=p-Oe),z===0&&(D=w),w+=se.storage}let N=R.type==="int"?Int32Array:R.type==="uint"?Uint32Array:Float32Array;R.__data=new N((w-D)/Float32Array.BYTES_PER_ELEMENT),R.__offset=D}}let _=w%p;return _>0&&(w+=p-_),b.__size=w,b.__cache={},this}function M(b,A){let w={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(w.boundary=4,w.storage=4):b.isVector2?(w.boundary=8,w.storage=8):b.isVector3||b.isColor?(w.boundary=16,w.storage=12):b.isVector4?(w.boundary=16,w.storage=16):b.isMatrix3?(w.boundary=16,w.storage=48):b.isMatrix4?(w.boundary=16,w.storage=64):b.isTexture?ct("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(w.boundary=16,w.storage=b.byteLength):ct("WebGLRenderer: Unsupported uniform value type.",b),A===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function x(b){let A=b.target;A.removeEventListener("dispose",x),n.deleteBuffer(r[A.id]),delete r[A.id],delete s[A.id]}function v(){for(let b in r)n.deleteBuffer(r[b]);r={},s={}}return{bind:o,update:a,dispose:v}}var u_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Yi=null;function f_(){return Yi===null&&(Yi=new fr(u_,16,16,kr,Li),Yi.name="DFG_LUT",Yi.minFilter=un,Yi.magFilter=un,Yi.wrapS=Fi,Yi.wrapT=Fi,Yi.generateMipmaps=!1,Yi.needsUpdate=!0),Yi}var Fc=class{constructor(e={}){let{canvas:t=tp(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:m=Kn}=e;this.isWebGLRenderer=!0;let y;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");y=i.getContextAttributes().alpha}else y=o;let M=m,x=new Set([nc,tc,ec]),v=new Set([Kn,Ii,co,as,$l,Ql]),b=new Uint32Array(4),A=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[]},p=null,_=null,f=[],g=[],S=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Xi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,T=!1,R=null,L=null,C=null,D=null;this._outputColorSpace=tn;let N=0,z=0,B=null,V=-1,se=null,he=new $t,De=new $t,Oe=null,ae=new nt(0),W=0,J=t.width,Z=t.height,q=1,Q=null,we=null,ye=new $t(0,0,J,Z),O=new $t(0,0,J,Z),j=!1,ue=new Ir,xe=new Il,We=!1,wt=!1,zt=new Ht,st=new K,Wt=new $t,re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},He=!1;function $e(){return B===null?q:1}let H=i;function ve(I,X){return t.getContext(I,X)}let Dt,vt,Ae,Xt,rt,at,F,P,te,Te,ge,Ce,Re,de,fe,Le,G,me,k,ce,le,_e,ke;try{let I={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Ze,!1),t.addEventListener("webglcontextrestored",lt,!1),t.addEventListener("webglcontextcreationerror",Ie,!1),H===null){let X="webgl2";if(H=ve(X,I),H===null)throw ve(X)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Xe()}catch(I){throw t.removeEventListener("webglcontextlost",Ze,!1),t.removeEventListener("webglcontextrestored",lt,!1),t.removeEventListener("webglcontextcreationerror",Ie,!1),ut("WebGLRenderer: "+I.message),I}function Xe(){Dt=new Sy(H),Dt.init(),le=new s_(H,Dt),vt=new fy(H,Dt,e,le),Ae=new i_(H,Dt),vt.reversedDepthBuffer&&u&&Ae.buffers.depth.setReversed(!0),L=H.createFramebuffer(),C=H.createFramebuffer(),D=H.createFramebuffer(),Xt=new Ay(H),rt=new Hv,at=new r_(H,Dt,Ae,rt,vt,le,Xt),F=new by(E),P=new Cg(H),_e=new hy(H,P),te=new wy(H,P,Xt,_e),Te=new Cy(H,te,P,_e,Xt),me=new Ey(H,vt,at),fe=new dy(rt),ge=new Vv(E,F,Dt,vt,_e,fe),Ce=new c_(E,rt),Re=new Xv,de=new jv(Dt),G=new cy(E,F,Ae,Te,y,l),Le=new n_(E,Te,vt),ke=new h_(H,Xt,vt,Ae),k=new uy(H,Dt,Xt),ce=new Ty(H,Dt,Xt),Xt.programs=ge.programs,E.capabilities=vt,E.extensions=Dt,E.properties=rt,E.renderLists=Re,E.shadowMap=Le,E.state=Ae,E.info=Xt}M!==Kn&&(S=new Py(M,t.width,t.height,a,r,s));let be=new Uu(E,H);this.xr=be,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let I=Dt.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=Dt.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(I){I!==void 0&&(q=I,this.setSize(J,Z,!1))},this.getSize=function(I){return I.set(J,Z)},this.setSize=function(I,X,oe=!0){if(be.isPresenting){ct("WebGLRenderer: Can't change size while VR device is presenting.");return}J=I,Z=X,t.width=Math.floor(I*q),t.height=Math.floor(X*q),oe===!0&&(t.style.width=I+"px",t.style.height=X+"px"),S!==null&&S.setSize(t.width,t.height),this.setViewport(0,0,I,X)},this.getDrawingBufferSize=function(I){return I.set(J*q,Z*q).floor()},this.setDrawingBufferSize=function(I,X,oe){J=I,Z=X,q=oe,t.width=Math.floor(I*oe),t.height=Math.floor(X*oe),this.setViewport(0,0,I,X)},this.setEffects=function(I){if(M===Kn){ut("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(I){for(let X=0;X<I.length;X++)if(I[X].isOutputPass===!0){ct("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}S.setEffects(I||[])},this.getCurrentViewport=function(I){return I.copy(he)},this.getViewport=function(I){return I.copy(ye)},this.setViewport=function(I,X,oe,ne){I.isVector4?ye.set(I.x,I.y,I.z,I.w):ye.set(I,X,oe,ne),Ae.viewport(he.copy(ye).multiplyScalar($e()).round())},this.getScissor=function(I){return I.copy(O)},this.setScissor=function(I,X,oe,ne){I.isVector4?O.set(I.x,I.y,I.z,I.w):O.set(I,X,oe,ne),Ae.scissor(De.copy(O).multiplyScalar($e()).round())},this.getScissorTest=function(){return j},this.setScissorTest=function(I){Ae.setScissorTest(j=I)},this.setOpaqueSort=function(I){Q=I},this.setTransparentSort=function(I){we=I},this.getClearColor=function(I){return I.copy(G.getClearColor())},this.setClearColor=function(){G.setClearColor(...arguments)},this.getClearAlpha=function(){return G.getClearAlpha()},this.setClearAlpha=function(){G.setClearAlpha(...arguments)},this.clear=function(I=!0,X=!0,oe=!0){let ne=0;if(I){let ie=!1;if(B!==null){let Ue=B.texture.format;ie=x.has(Ue)}if(ie){let Ue=B.texture.type,qe=v.has(Ue),Ne=G.getClearColor(),Ge=G.getClearAlpha(),et=Ne.r,gt=Ne.g,At=Ne.b;qe?(b[0]=et,b[1]=gt,b[2]=At,b[3]=Ge,H.clearBufferuiv(H.COLOR,0,b)):(A[0]=et,A[1]=gt,A[2]=At,A[3]=Ge,H.clearBufferiv(H.COLOR,0,A))}else ne|=H.COLOR_BUFFER_BIT}X&&(ne|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),oe&&(ne|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ne!==0&&H.clear(ne)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(I){I.setRenderer(this),R=I},this.dispose=function(){t.removeEventListener("webglcontextlost",Ze,!1),t.removeEventListener("webglcontextrestored",lt,!1),t.removeEventListener("webglcontextcreationerror",Ie,!1),G.dispose(),Re.dispose(),de.dispose(),at.dispose(),rt.dispose(),F.dispose(),Te.dispose(),te.dispose(),_e.dispose(),ke.dispose(),ge.dispose(),be.dispose(),be.removeEventListener("sessionstart",lf),be.removeEventListener("sessionend",cf),Yr.stop()};function Ze(I){I.preventDefault(),Xo("WebGLRenderer: Context Lost."),T=!0}function lt(){Xo("WebGLRenderer: Context Restored."),T=!1;let I=Xt.autoReset,X=Le.enabled,oe=Le.autoUpdate,ne=Le.needsUpdate,ie=Le.type;Xe(),Xt.autoReset=I,Le.enabled=X,Le.autoUpdate=oe,Le.needsUpdate=ne,Le.type=ie}function Ie(I){ut("WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function Rt(I){let X=I.target;X.removeEventListener("dispose",Rt),bn(X)}function bn(I){_r(I),rt.remove(I)}function _r(I){let X=rt.get(I).programs;X!==void 0&&(X.forEach(function(oe){ge.releaseProgram(oe)}),I.isShaderMaterial&&ge.releaseShaderCache(I))}this.renderBufferDirect=function(I,X,oe,ne,ie,Ue){X===null&&(X=re);let qe=ie.isMesh&&ie.matrixWorld.determinantAffine()<0,Ne=P0(I,X,oe,ne,ie);Ae.setMaterial(ne,qe);let Ge=oe.index,et=1;if(ne.wireframe===!0){if(Ge=te.getWireframeAttribute(oe),Ge===void 0)return;et=2}let gt=oe.drawRange,At=oe.attributes.position,Je=gt.start*et,Et=(gt.start+gt.count)*et;Ue!==null&&(Je=Math.max(Je,Ue.start*et),Et=Math.min(Et,(Ue.start+Ue.count)*et)),Ge!==null?(Je=Math.max(Je,0),Et=Math.min(Et,Ge.count)):At!=null&&(Je=Math.max(Je,0),Et=Math.min(Et,At.count));let cn=Et-Je;if(cn<0||cn===1/0)return;_e.setup(ie,ne,Ne,oe,Ge);let Zt,qt=k;if(Ge!==null&&(Zt=P.get(Ge),qt=ce,qt.setIndex(Zt)),ie.isMesh)ne.wireframe===!0?(Ae.setLineWidth(ne.wireframeLinewidth*$e()),qt.setMode(H.LINES)):qt.setMode(H.TRIANGLES);else if(ie.isLine){let Dn=ne.linewidth;Dn===void 0&&(Dn=1),Ae.setLineWidth(Dn*$e()),ie.isLineSegments?qt.setMode(H.LINES):ie.isLineLoop?qt.setMode(H.LINE_LOOP):qt.setMode(H.LINE_STRIP)}else ie.isPoints?qt.setMode(H.POINTS):ie.isSprite&&qt.setMode(H.TRIANGLES);if(ie.isBatchedMesh)if(Dt.get("WEBGL_multi_draw"))qt.renderMultiDraw(ie._multiDrawStarts,ie._multiDrawCounts,ie._multiDrawCount);else{let Dn=ie._multiDrawStarts,Ke=ie._multiDrawCounts,Hn=ie._multiDrawCount,kt=Ge?P.get(Ge).bytesPerElement:1,qr=rt.get(ne).currentProgram.getUniforms();for(let Nn=0;Nn<Hn;Nn++)qr.setValue(H,"_gl_DrawID",Nn),qt.render(Dn[Nn]/kt,Ke[Nn])}else if(ie.isInstancedMesh)qt.renderInstances(Je,cn,ie.count);else if(oe.isInstancedBufferGeometry){let Dn=oe._maxInstanceCount!==void 0?oe._maxInstanceCount:1/0,Ke=Math.min(oe.instanceCount,Dn);qt.renderInstances(Je,cn,Ke)}else qt.render(Je,cn)};function af(I,X,oe,ne){R!==null&&I.isNodeMaterial&&R.setObject(ne,I),We===!0&&fe.setState(I,oe,!1),I.transparent===!0&&I.side===nn&&I.forceSinglePass===!1?(I.side=Pn,I.needsUpdate=!0,Co(I,X,ne),I.side=Fr,I.needsUpdate=!0,Co(I,X,ne),I.side=nn):Co(I,X,ne)}this.compile=function(I,X,oe=null){oe===null&&(oe=I),R!==null&&R.renderStart(I,X,oe),_=de.get(oe),_.init(X),g.push(_),oe.traverseVisible(function(ie){ie.isLight&&ie.layers.test(X.layers)&&(_.pushLight(ie),ie.castShadow&&_.pushShadow(ie))}),I!==oe&&I.traverseVisible(function(ie){ie.isLight&&ie.layers.test(X.layers)&&(_.pushLight(ie),ie.castShadow&&_.pushShadow(ie))}),_.setupLights(),R!==null&&R.updateLights(_.state.lightsArray),wt=this.localClippingEnabled,We=fe.init(this.clippingPlanes,wt),We===!0&&fe.setGlobalState(this.clippingPlanes,X),R!==null&&Le.render(_.state.shadowsArray,oe,X);let ne=new Set;return I.traverse(function(ie){if(!(ie.isMesh||ie.isPoints||ie.isLine||ie.isSprite))return;let Ue=ie.material;if(Ue)if(Array.isArray(Ue))for(let qe=0;qe<Ue.length;qe++){let Ne=Ue[qe];af(Ne,oe,X,ie),ne.add(Ne)}else af(Ue,oe,X,ie),ne.add(Ue)}),_=g.pop(),R!==null&&R.renderEnd(),ne},this.compileAsync=function(I,X,oe=null){let ne=this.compile(I,X,oe);return new Promise(ie=>{function Ue(){if(ne.forEach(function(qe){let Ge=rt.get(qe).currentProgram;(Ge===void 0||Ge.isReady())&&ne.delete(qe)}),ne.size===0){ie(I);return}setTimeout(Ue,10)}Dt.get("KHR_parallel_shader_compile")!==null?Ue():setTimeout(Ue,10)})};let rh=null;function C0(I){rh&&rh(I)}function lf(){Yr.stop()}function cf(){Yr.start()}let Yr=new Np;Yr.setAnimationLoop(C0),typeof self<"u"&&Yr.setContext(self),this.setAnimationLoop=function(I){rh=I,be.setAnimationLoop(I),I===null?Yr.stop():Yr.start()},be.addEventListener("sessionstart",lf),be.addEventListener("sessionend",cf),this.render=function(I,X){if(X!==void 0&&X.isCamera!==!0){ut("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;R!==null&&R.renderStart(I,X);let oe=be.enabled===!0&&be.isPresenting===!0,ne=S!==null&&(B===null||oe)&&S.begin(E,B);if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),be.enabled===!0&&be.isPresenting===!0&&(S===null||S.isCompositing()===!1)&&(be.cameraAutoUpdate===!0&&be.updateCamera(X),X=be.getCamera()),I.isScene===!0&&I.onBeforeRender(E,I,X,B),_=de.get(I,g.length),_.init(X),_.state.textureUnits=at.getTextureUnits(),g.push(_),zt.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),X.isArrayCamera?xe.setFromArrayCamera(X):ue.setFromProjectionMatrix(zt,di,X.reversedDepth),wt=this.localClippingEnabled,We=fe.init(this.clippingPlanes,wt),p=Re.get(I,f.length),p.init(),f.push(p),this.info.render.frame++,be.enabled===!0&&be.isPresenting===!0){let qe=E.xr.getDepthSensingMesh();qe!==null&&sh(qe,X,-1/0,E.sortObjects)}sh(I,X,0,E.sortObjects),p.finish(),R!==null&&R.updateLights(_.state.lightsArray),E.sortObjects===!0&&p.sort(Q,we),He=be.enabled===!1||be.isPresenting===!1||be.hasDepthSensing()===!1,He&&G.addToRenderList(p,I),this.info.autoReset===!0&&this.info.reset(),We===!0&&fe.beginShadows();let ie=_.state.shadowsArray;if(Le.render(ie,I,X),We===!0&&fe.endShadows(),(ne&&S.hasRenderPass())===!1){let qe=p.opaque,Ne=p.transmissive;if(_.setupLights(),X.isArrayCamera){let Ge=X.cameras;if(Ne.length>0)for(let et=0,gt=Ge.length;et<gt;et++){let At=Ge[et];uf(qe,Ne,I,At)}He&&G.render(I);for(let et=0,gt=Ge.length;et<gt;et++){let At=Ge[et];hf(p,I,At,At.viewport)}}else Ne.length>0&&uf(qe,Ne,I,X),He&&G.render(I),hf(p,I,X)}B!==null&&z===0&&(at.updateMultisampleRenderTarget(B),at.updateRenderTargetMipmap(B)),ne&&S.end(E),I.isScene===!0&&I.onAfterRender(E,I,X),_e.resetDefaultState(),V=-1,se=null,g.pop(),g.length>0?(_=g[g.length-1],at.setTextureUnits(_.state.textureUnits),We===!0&&fe.setGlobalState(E.clippingPlanes,_.state.camera)):_=null,f.pop(),f.length>0?p=f[f.length-1]:p=null,R!==null&&R.renderEnd()};function sh(I,X,oe,ne){if(I.visible===!1)return;if(I.layers.test(X.layers)){if(I.isGroup)oe=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(X);else if(I.isLight)_.pushLight(I),I.castShadow&&_.pushShadow(I);else if(I.isSprite){let qe=X.isArrayCamera?xe:ue;if(!I.frustumCulled||I.intersectsFrustum(qe)){ne&&Wt.setFromMatrixPosition(I.matrixWorld).applyMatrix4(zt);let Ne=Te.update(I),Ge=I.material;Ge.visible&&p.push(I,Ne,Ge,oe,Wt.z,null,X)}}else if(I.isMesh||I.isLine||I.isPoints){let qe=X.isArrayCamera?xe:ue;if(!I.frustumCulled||I.intersectsFrustum(qe)){let Ne=Te.update(I),Ge=I.material;if(ne&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),Wt.copy(I.boundingSphere.center)):(Ne.boundingSphere===null&&Ne.computeBoundingSphere(),Wt.copy(Ne.boundingSphere.center)),Wt.applyMatrix4(I.matrixWorld).applyMatrix4(zt)),Array.isArray(Ge)){let et=Ne.groups;for(let gt=0,At=et.length;gt<At;gt++){let Je=et[gt],Et=Ge[Je.materialIndex];Et&&Et.visible&&p.push(I,Ne,Et,oe,Wt.z,Je,X)}}else Ge.visible&&p.push(I,Ne,Ge,oe,Wt.z,null,X)}}}let Ue=I.children;for(let qe=0,Ne=Ue.length;qe<Ne;qe++)sh(Ue[qe],X,oe,ne)}function hf(I,X,oe,ne){let{opaque:ie,transmissive:Ue,transparent:qe}=I;_.setupLightsView(oe),We===!0&&fe.setGlobalState(E.clippingPlanes,oe),ne&&Ae.viewport(he.copy(ne)),ie.length>0&&Ua(ie,X,oe),Ue.length>0&&Ua(Ue,X,oe),qe.length>0&&Ua(qe,X,oe),Ae.buffers.depth.setTest(!0),Ae.buffers.depth.setMask(!0),Ae.buffers.color.setMask(!0),Ae.setPolygonOffset(!1)}function uf(I,X,oe,ne){if((oe.isScene===!0?oe.overrideMaterial:null)!==null)return;if(_.state.transmissionRenderTarget[ne.id]===void 0){let Je=Dt.has("EXT_color_buffer_half_float")||Dt.has("EXT_color_buffer_float");_.state.transmissionRenderTarget[ne.id]=new qn(1,1,{generateMipmaps:!0,type:Je?Li:Kn,minFilter:mr,samples:Math.max(4,vt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ct.workingColorSpace})}let Ue=_.state.transmissionRenderTarget[ne.id],qe=ne.viewport||he;Ue.setSize(qe.z*E.transmissionResolutionScale,qe.w*E.transmissionResolutionScale);let Ne=E.getRenderTarget(),Ge=E.getActiveCubeFace(),et=E.getActiveMipmapLevel();E.setRenderTarget(Ue),E.getClearColor(ae),W=E.getClearAlpha(),W<1&&E.setClearColor(16777215,.5),E.clear(),He&&G.render(oe);let gt=E.toneMapping;E.toneMapping=Xi;let At=ne.viewport;if(ne.viewport!==void 0&&(ne.viewport=void 0),_.setupLightsView(ne),We===!0&&fe.setGlobalState(E.clippingPlanes,ne),Ua(I,oe,ne),at.updateMultisampleRenderTarget(Ue),at.updateRenderTargetMipmap(Ue),Dt.has("WEBGL_multisampled_render_to_texture")===!1){let Je=!1;for(let Et=0,cn=X.length;Et<cn;Et++){let Zt=X[Et],{object:qt,geometry:Dn,material:Ke,group:Hn}=Zt;if(Ke.side===nn&&qt.layers.test(ne.layers)){let kt=Ke.side;Ke.side=Pn,Ke.needsUpdate=!0,ff(qt,oe,ne,Dn,Ke,Hn),Ke.side=kt,Ke.needsUpdate=!0,Je=!0}}Je===!0&&(at.updateMultisampleRenderTarget(Ue),at.updateRenderTargetMipmap(Ue))}E.setRenderTarget(Ne,Ge,et),E.setClearColor(ae,W),At!==void 0&&(ne.viewport=At),E.toneMapping=gt}function Ua(I,X,oe){let ne=X.isScene===!0?X.overrideMaterial:null;for(let ie=0,Ue=I.length;ie<Ue;ie++){let qe=I[ie],{object:Ne,geometry:Ge,group:et}=qe,gt=qe.material;gt.allowOverride===!0&&ne!==null&&(gt=ne),Ne.layers.test(oe.layers)&&ff(Ne,X,oe,Ge,gt,et)}}function ff(I,X,oe,ne,ie,Ue){R!==null&&ie.isNodeMaterial&&R.setObject(I,ie),I.onBeforeRender(E,X,oe,ne,ie,Ue),I.modelViewMatrix.multiplyMatrices(oe.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),ie.onBeforeRender(E,X,oe,ne,I,Ue),ie.transparent===!0&&ie.side===nn&&ie.forceSinglePass===!1?(ie.side=Pn,ie.needsUpdate=!0,E.renderBufferDirect(oe,X,ne,ie,I,Ue),ie.side=Fr,ie.needsUpdate=!0,E.renderBufferDirect(oe,X,ne,ie,I,Ue),ie.side=nn):E.renderBufferDirect(oe,X,ne,ie,I,Ue),I.onAfterRender(E,X,oe,ne,ie,Ue)}function df(I){let X=0;for(let oe of I)oe.texture!==null&&X++;return X}function Co(I,X,oe){X.isScene!==!0&&(X=re);let ne=rt.get(I),ie=_.state.lights,Ue=_.state.shadowsArray,qe=ie.state.version,Ne=ge.getParameters(I,ie.state,Ue,X,oe,_.state.lightProbeGridArray),Ge=ge.getProgramCacheKey(Ne),et=ne.programs;ne.environment=I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial?X.environment:null,ne.fog=X.fog;let gt=I.isMeshStandardMaterial||I.isMeshLambertMaterial&&!I.envMap||I.isMeshPhongMaterial&&!I.envMap;ne.envMap=F.get(I.envMap||ne.environment,gt),ne.envMapRotation=ne.environment!==null&&I.envMap===null?X.environmentRotation:I.envMapRotation,et===void 0&&(I.addEventListener("dispose",Rt),et=new Map,ne.programs=et,ne.programVariants=new Map);let At=et.get(Ge);if(At!==void 0){if(ne.currentProgram===At&&ne.lightsStateVersion===qe)return mf(I,Ne),At}else Ne.uniforms=ge.getUniforms(I),R!==null&&I.isNodeMaterial&&R.build(I,oe,Ne),I.onBeforeCompile(Ne,E),At=ge.acquireProgram(Ne,Ge),et.set(Ge,At),ne.uniforms=Ne.uniforms;let Je=ne.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(Je.clippingPlanes=fe.uniform),mf(I,Ne),ne.needsLights=L0(I),ne.lightsStateVersion=qe,ne.needsLights&&(Je.ambientLightColor.value=ie.state.ambient,Je.lightProbe.value=ie.state.probe,Je.sunLights.value=ie.state.sun,Je.sunLightShadows.value=ie.state.sunShadow,Je.directionalLights.value=ie.state.directional,Je.directionalLightShadows.value=ie.state.directionalShadow,Je.spotLights.value=ie.state.spot,Je.spotLightShadows.value=ie.state.spotShadow,Je.rectAreaLights.value=ie.state.rectArea,Je.ltc_1.value=ie.state.rectAreaLTC1,Je.ltc_2.value=ie.state.rectAreaLTC2,Je.pointLights.value=ie.state.point,Je.pointLightShadows.value=ie.state.pointShadow,Je.hemisphereLights.value=ie.state.hemi,Je.sunShadowMatrix.value=ie.state.sunShadowMatrix,Je.sunShadowCascade.value=ie.state.sunShadowCascade,Je.directionalShadowMatrix.value=ie.state.directionalShadowMatrix,Je.spotLightMatrix.value=ie.state.spotLightMatrix,Je.spotLightMap.value=ie.state.spotLightMap,Je.pointShadowMatrix.value=ie.state.pointShadowMatrix),ne.numLightProbeGrids=df(_.state.lightProbeGridArray),ne.currentProgram=At,ne.uniformsList=null,At}function R0(I,X,oe,ne,ie){let Ue=rt.get(I),qe=Ue.currentProgram.id+","+ne+","+ie,Ne=Ue.programVariants.get(qe);return Ne===void 0?(Ne=Co(I,X,oe),Ue.programVariants.set(qe,Ne)):(Ue.currentProgram=Ne,Ue.uniformsList=null,Ue.outputColorSpace=ne,Ue.toneMapping=ie),Ne}function pf(I){if(I.uniformsList===null){let X=I.currentProgram.getUniforms();I.uniformsList=uo.seqWithValue(X.seq,I.uniforms)}return I.uniformsList}function mf(I,X){let oe=rt.get(I);oe.outputColorSpace=X.outputColorSpace,oe.batching=X.batching,oe.batchingColor=X.batchingColor,oe.instancing=X.instancing,oe.instancingColor=X.instancingColor,oe.instancingMorph=X.instancingMorph,oe.skinning=X.skinning,oe.morphTargets=X.morphTargets,oe.morphNormals=X.morphNormals,oe.morphColors=X.morphColors,oe.morphTargetsCount=X.morphTargetsCount,oe.numClippingPlanes=X.numClippingPlanes,oe.numIntersection=X.numClipIntersection,oe.vertexAlphas=X.vertexAlphas,oe.vertexTangents=X.vertexTangents,oe.toneMapping=X.toneMapping}function P0(I,X,oe,ne,ie){X.isScene!==!0&&(X=re),at.resetTextureUnits();let Ue=X.fog,qe=ne.isMeshStandardMaterial||ne.isMeshLambertMaterial||ne.isMeshPhongMaterial?X.environment:null,Ne=B===null?E.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:Ct.workingColorSpace,Ge=ne.isMeshStandardMaterial||ne.isMeshLambertMaterial&&!ne.envMap||ne.isMeshPhongMaterial&&!ne.envMap,et=F.get(ne.envMap||qe,Ge),gt=ne.vertexColors===!0&&!!oe.attributes.color&&oe.attributes.color.itemSize===4,At=!!oe.attributes.tangent&&(!!ne.normalMap||ne.anisotropy>0),Je=!!oe.morphAttributes.position,Et=!!oe.morphAttributes.normal,cn=!!oe.morphAttributes.color,Zt=Xi;ne.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(Zt=E.toneMapping);let qt=oe.morphAttributes.position||oe.morphAttributes.normal||oe.morphAttributes.color,Dn=qt!==void 0?qt.length:0,Ke=rt.get(ne),Hn=_.state.lights;if(We===!0&&(wt===!0||I!==se)){let en=I===se&&ne.id===V;fe.setState(ne,I,en)}let kt=!1,qr=!1;ne.version===Ke.__version?Ke.needsLights&&Ke.lightsStateVersion!==Hn.state.version||ie.isBatchedMesh&&Ke.batching===!1||!ie.isBatchedMesh&&Ke.batching===!0||ie.isBatchedMesh&&Ke.batchingColor===!0&&ie._colorsTexture===null||ie.isBatchedMesh&&Ke.batchingColor===!1&&ie._colorsTexture!==null||ie.isInstancedMesh&&Ke.instancing===!1||!ie.isInstancedMesh&&Ke.instancing===!0||ie.isSkinnedMesh&&Ke.skinning===!1||!ie.isSkinnedMesh&&Ke.skinning===!0||ie.isInstancedMesh&&Ke.instancingColor===!0&&ie.instanceColor===null||ie.isInstancedMesh&&Ke.instancingColor===!1&&ie.instanceColor!==null||ie.isInstancedMesh&&Ke.instancingMorph===!0&&ie.morphTexture===null||ie.isInstancedMesh&&Ke.instancingMorph===!1&&ie.morphTexture!==null||Ke.envMap!==et||ne.fog===!0&&Ke.fog!==Ue||Ke.numClippingPlanes!==void 0&&(Ke.numClippingPlanes!==fe.numPlanes||Ke.numIntersection!==fe.numIntersection)||Ke.vertexAlphas!==gt||Ke.vertexTangents!==At||Ke.morphTargets!==Je||Ke.morphNormals!==Et||Ke.morphColors!==cn||Ke.morphTargetsCount!==Dn||Ke.numLightProbeGrids!==df(_.state.lightProbeGridArray)?kt=!0:(Ke.outputColorSpace!==Ne||Ke.toneMapping!==Zt)&&(qr=!0):(kt=!0,Ke.__version=ne.version);let Nn=Ke.currentProgram;(kt===!0||qr===!0)&&(Nn=qr===!0?R0(ne,X,ie,Ne,Zt):Co(ne,X,ie),R&&ne.isNodeMaterial&&R.onUpdateProgram(ne,Nn,Ke));let Fa=!1,Mr=!1,Zr=!1,Ut=Nn.getUniforms(),Rn=Ke.uniforms;if(Ae.useProgram(Nn.program)&&(Fa=!0,Mr=!0,Zr=!0),ne.id!==V&&(V=ne.id,Mr=!0),Fa||se!==I){Ae.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),Ut.setValue(H,"projectionMatrix",I.projectionMatrix),Ut.setValue(H,"viewMatrix",I.matrixWorldInverse);let Sn=Ut.map.cameraPosition;Sn!==void 0&&Sn.setValue(H,st.setFromMatrixPosition(I.matrixWorld)),vt.logarithmicDepthBuffer&&Ut.setValue(H,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(ne.isMeshPhongMaterial||ne.isMeshToonMaterial||ne.isMeshLambertMaterial||ne.isMeshBasicMaterial||ne.isMeshStandardMaterial||ne.isShaderMaterial)&&Ut.setValue(H,"isOrthographic",I.isOrthographicCamera===!0),se!==I&&(se=I,Mr=!0,Zr=!0)}if(Ke.needsLights&&(Hn.state.sunShadowMap.length>0&&Ut.setValue(H,"sunShadowMap",Hn.state.sunShadowMap,at),Hn.state.directionalShadowMap.length>0&&Ut.setValue(H,"directionalShadowMap",Hn.state.directionalShadowMap,at),Hn.state.spotShadowMap.length>0&&Ut.setValue(H,"spotShadowMap",Hn.state.spotShadowMap,at),Hn.state.pointShadowMap.length>0&&Ut.setValue(H,"pointShadowMap",Hn.state.pointShadowMap,at)),ie.isSkinnedMesh){Ut.setOptional(H,ie,"bindMatrix"),Ut.setOptional(H,ie,"bindMatrixInverse");let en=ie.skeleton;en&&(en.boneTexture===null&&en.computeBoneTexture(),Ut.setValue(H,"boneTexture",en.boneTexture,at))}ie.isBatchedMesh&&(Ut.setOptional(H,ie,"batchingTexture"),Ut.setValue(H,"batchingTexture",ie._matricesTexture,at),Ut.setOptional(H,ie,"batchingIdTexture"),Ut.setValue(H,"batchingIdTexture",ie._indirectTexture,at),Ut.setOptional(H,ie,"batchingColorTexture"),ie._colorsTexture!==null&&Ut.setValue(H,"batchingColorTexture",ie._colorsTexture,at));let wi=oe.morphAttributes;if((wi.position!==void 0||wi.normal!==void 0||wi.color!==void 0)&&me.update(ie,oe,Nn),(Mr||Ke.receiveShadow!==ie.receiveShadow)&&(Ke.receiveShadow=ie.receiveShadow,Ut.setValue(H,"receiveShadow",ie.receiveShadow)),(ne.isMeshStandardMaterial||ne.isMeshLambertMaterial||ne.isMeshPhongMaterial)&&ne.envMap===null&&X.environment!==null&&(Rn.envMapIntensity.value=X.environmentIntensity),Rn.dfgLUT!==void 0&&(Rn.dfgLUT.value=f_()),Mr){if(Ut.setValue(H,"toneMappingExposure",E.toneMappingExposure),Ke.needsLights&&I0(Rn,Zr),Ue&&ne.fog===!0&&Ce.refreshFogUniforms(Rn,Ue),Ce.refreshMaterialUniforms(Rn,ne,q,Z,_.state.transmissionRenderTarget[I.id]),Ke.needsLights&&Ke.numLightProbeGrids>0){let en=w,Sn=0;for(let Qi of _.state.lightProbeGridArray)Qi.texture!==null&&(en.textures[Sn]=Qi.texture,en.min[Sn]=Qi.boundingBox.min,en.max[Sn]=Qi.boundingBox.max,en.resolution[Sn]=Qi.resolution,Sn++);for(let Qi in en)en[Qi].length=Sn;Rn.probesSH.value=en.textures,Rn.probesMin.value=en.min,Rn.probesMax.value=en.max,Rn.probesResolution.value=en.resolution}uo.upload(H,pf(Ke),Rn,at)}if(ne.isShaderMaterial&&ne.uniformsNeedUpdate===!0&&(uo.upload(H,pf(Ke),Rn,at),ne.uniformsNeedUpdate=!1),ne.isSpriteMaterial&&Ut.setValue(H,"center",ie.center),Ut.setValue(H,"modelViewMatrix",ie.modelViewMatrix),Ut.setValue(H,"normalMatrix",ie.normalMatrix),Ut.setValue(H,"modelMatrix",ie.matrixWorld),ne.uniformsGroups!==void 0){let en=ne.uniformsGroups;for(let Sn=0,Qi=en.length;Sn<Qi;Sn++){let xf=en[Sn];ke.update(xf,Nn),ke.bind(xf,Nn)}}return Nn}function I0(I,X){I.ambientLightColor.needsUpdate=X,I.lightProbe.needsUpdate=X,I.sunLights.needsUpdate=X,I.sunLightShadows.needsUpdate=X,I.directionalLights.needsUpdate=X,I.directionalLightShadows.needsUpdate=X,I.pointLights.needsUpdate=X,I.pointLightShadows.needsUpdate=X,I.spotLights.needsUpdate=X,I.spotLightShadows.needsUpdate=X,I.rectAreaLights.needsUpdate=X,I.hemisphereLights.needsUpdate=X}function L0(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return N},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(I,X,oe){let ne=rt.get(I);ne.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,ne.__autoAllocateDepthBuffer===!1&&(ne.__useRenderToTexture=!1),rt.get(I.texture).__webglTexture=X,rt.get(I.depthTexture).__webglTexture=ne.__autoAllocateDepthBuffer?void 0:oe,ne.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,X){let oe=rt.get(I);oe.__webglFramebuffer=X,oe.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(I,X=0,oe=0){B=I,N=X,z=oe;let ne=null,ie=!1,Ue=!1;if(I){let Ne=rt.get(I);if(Ne.__useDefaultFramebuffer!==void 0){Ae.bindFramebuffer(H.FRAMEBUFFER,Ne.__webglFramebuffer),he.copy(I.viewport),De.copy(I.scissor),Oe=I.scissorTest,Ae.viewport(he),Ae.scissor(De),Ae.setScissorTest(Oe),V=-1;return}else if(Ne.__webglFramebuffer===void 0)at.setupRenderTarget(I);else if(Ne.__hasExternalTextures)at.rebindTextures(I,rt.get(I.texture).__webglTexture,rt.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let gt=I.depthTexture;if(Ne.__boundDepthTexture!==gt){if(gt!==null&&rt.has(gt)&&(I.width!==gt.image.width||I.height!==gt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");at.setupDepthRenderbuffer(I)}}let Ge=I.texture;(Ge.isData3DTexture||Ge.isDataArrayTexture||Ge.isCompressedArrayTexture)&&(Ue=!0);let et=rt.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(et[X])?ne=et[X][oe]:ne=et[X],ie=!0):I.samples>0&&at.useMultisampledRTT(I)===!1?ne=rt.get(I).__webglMultisampledFramebuffer:Array.isArray(et)?ne=et[oe]:ne=et,he.copy(I.viewport),De.copy(I.scissor),Oe=I.scissorTest}else he.copy(ye).multiplyScalar(q).floor(),De.copy(O).multiplyScalar(q).floor(),Oe=j;if(oe!==0&&(ne=L),Ae.bindFramebuffer(H.FRAMEBUFFER,ne)&&Ae.drawBuffers(I,ne),Ae.viewport(he),Ae.scissor(De),Ae.setScissorTest(Oe),ie){let Ne=rt.get(I.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+X,Ne.__webglTexture,oe)}else if(Ue){let Ne=X;for(let Ge=0;Ge<I.textures.length;Ge++){let et=rt.get(I.textures[Ge]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+Ge,et.__webglTexture,oe,Ne)}}else if(I!==null&&oe!==0){let Ne=rt.get(I.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Ne.__webglTexture,oe)}V=-1};function gf(I){let X=rt.get(I);return(X.__readFormat!==I.format||X.__readType!==I.type)&&(X.__readFormat=I.format,X.__readType=I.type,X.__formatReadable=vt.textureFormatReadable(I.format),X.__typeReadable=vt.textureTypeReadable(I.type)),X}this.readRenderTargetPixels=function(I,X,oe,ne,ie,Ue,qe,Ne=0){if(!(I&&I.isWebGLRenderTarget)){ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ge=rt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&qe!==void 0&&(Ge=Ge[qe],Array.isArray(Ge)&&(Ge=Ge[0])),Ge){Ae.bindFramebuffer(H.FRAMEBUFFER,Ge);try{let et=I.textures[Ne],gt=et.format,At=et.type;I.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Ne);let Je=gf(et);if(Je.__formatReadable===!1){ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Je.__typeReadable===!1){ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=I.width-ne&&oe>=0&&oe<=I.height-ie&&H.readPixels(X,oe,ne,ie,le.convert(gt),le.convert(At),Ue)}finally{let et=B!==null?rt.get(B).__webglFramebuffer:null;Ae.bindFramebuffer(H.FRAMEBUFFER,et)}}},this.readRenderTargetPixelsAsync=async function(I,X,oe,ne,ie,Ue,qe,Ne=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ge=rt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&qe!==void 0&&(Ge=Ge[qe],Array.isArray(Ge)&&(Ge=Ge[0])),Ge)if(X>=0&&X<=I.width-ne&&oe>=0&&oe<=I.height-ie){Ae.bindFramebuffer(H.FRAMEBUFFER,Ge);let et=I.textures[Ne],gt=et.format,At=et.type;I.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Ne);let Je=gf(et);if(Je.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Je.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Et=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,Et),H.bufferData(H.PIXEL_PACK_BUFFER,Ue.byteLength,H.STREAM_READ),H.readPixels(X,oe,ne,ie,le.convert(gt),le.convert(At),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null);let cn=B!==null?rt.get(B).__webglFramebuffer:null;Ae.bindFramebuffer(H.FRAMEBUFFER,cn);let Zt=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await ip(H,Zt,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,Et),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,Ue),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(Et),H.deleteSync(Zt),Ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,X=null,oe=0){let ne=Math.pow(2,-oe),ie=Math.floor(I.image.width*ne),Ue=Math.floor(I.image.height*ne),qe=X!==null?X.x:0,Ne=X!==null?X.y:0;at.setTexture2D(I,0),H.copyTexSubImage2D(H.TEXTURE_2D,oe,0,0,qe,Ne,ie,Ue),Ae.unbindTexture()},this.copyTextureToTexture=function(I,X,oe=null,ne=null,ie=0,Ue=0){let qe,Ne,Ge,et,gt,At,Je,Et,cn,Zt=I.isCompressedTexture?I.mipmaps[Ue]:I.image;if(oe!==null)qe=oe.max.x-oe.min.x,Ne=oe.max.y-oe.min.y,Ge=oe.isBox3?oe.max.z-oe.min.z:1,et=oe.min.x,gt=oe.min.y,At=oe.isBox3?oe.min.z:0;else{let Ut=Math.pow(2,-ie);qe=Math.floor(Zt.width*Ut),Ne=Math.floor(Zt.height*Ut),I.isDataArrayTexture?Ge=Zt.depth:I.isData3DTexture?Ge=Math.floor(Zt.depth*Ut):Ge=1,et=0,gt=0,At=0}ne!==null?(Je=ne.x,Et=ne.y,cn=ne.z):(Je=0,Et=0,cn=0);let qt=le.convert(X.format),Dn=le.convert(X.type),Ke;X.isData3DTexture?(at.setTexture3D(X,0),Ke=H.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(at.setTexture2DArray(X,0),Ke=H.TEXTURE_2D_ARRAY):(at.setTexture2D(X,0),Ke=H.TEXTURE_2D),Ae.activeTexture(H.TEXTURE0),Ae.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,X.flipY),Ae.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),Ae.pixelStorei(H.UNPACK_ALIGNMENT,X.unpackAlignment);let Hn=Ae.getParameter(H.UNPACK_ROW_LENGTH),kt=Ae.getParameter(H.UNPACK_IMAGE_HEIGHT),qr=Ae.getParameter(H.UNPACK_SKIP_PIXELS),Nn=Ae.getParameter(H.UNPACK_SKIP_ROWS),Fa=Ae.getParameter(H.UNPACK_SKIP_IMAGES);Ae.pixelStorei(H.UNPACK_ROW_LENGTH,Zt.width),Ae.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Zt.height),Ae.pixelStorei(H.UNPACK_SKIP_PIXELS,et),Ae.pixelStorei(H.UNPACK_SKIP_ROWS,gt),Ae.pixelStorei(H.UNPACK_SKIP_IMAGES,At);let Mr=I.isDataArrayTexture||I.isData3DTexture,Zr=X.isDataArrayTexture||X.isData3DTexture;if(I.isDepthTexture){let Ut=rt.get(I),Rn=rt.get(X),wi=rt.get(Ut.__renderTarget),en=rt.get(Rn.__renderTarget);Ae.bindFramebuffer(H.READ_FRAMEBUFFER,wi.__webglFramebuffer),Ae.bindFramebuffer(H.DRAW_FRAMEBUFFER,en.__webglFramebuffer);for(let Sn=0;Sn<Ge;Sn++)Mr&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,rt.get(I).__webglTexture,ie,At+Sn),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,rt.get(X).__webglTexture,Ue,cn+Sn)),H.blitFramebuffer(et,gt,et+qe,gt+Ne,Je,Et,Je+qe,Et+Ne,H.DEPTH_BUFFER_BIT,H.NEAREST);Ae.bindFramebuffer(H.READ_FRAMEBUFFER,null),Ae.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(ie!==0||I.isRenderTargetTexture||rt.has(I)){let Ut=rt.get(I),Rn=rt.get(X);Ae.bindFramebuffer(H.READ_FRAMEBUFFER,C),Ae.bindFramebuffer(H.DRAW_FRAMEBUFFER,D);for(let wi=0;wi<Ge;wi++)Mr?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Ut.__webglTexture,ie,At+wi):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Ut.__webglTexture,ie),Zr?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Rn.__webglTexture,Ue,cn+wi):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Rn.__webglTexture,Ue),ie!==0?H.blitFramebuffer(et,gt,et+qe,gt+Ne,Je,Et,Je+qe,Et+Ne,H.COLOR_BUFFER_BIT,H.NEAREST):Zr?H.copyTexSubImage3D(Ke,Ue,Je,Et,cn+wi,et,gt,qe,Ne):H.copyTexSubImage2D(Ke,Ue,Je,Et,et,gt,qe,Ne);Ae.bindFramebuffer(H.READ_FRAMEBUFFER,null),Ae.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else Zr?I.isDataTexture||I.isData3DTexture?H.texSubImage3D(Ke,Ue,Je,Et,cn,qe,Ne,Ge,qt,Dn,Zt.data):X.isCompressedArrayTexture?H.compressedTexSubImage3D(Ke,Ue,Je,Et,cn,qe,Ne,Ge,qt,Zt.data):H.texSubImage3D(Ke,Ue,Je,Et,cn,qe,Ne,Ge,qt,Dn,Zt):I.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,Ue,Je,Et,qe,Ne,qt,Dn,Zt.data):I.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,Ue,Je,Et,Zt.width,Zt.height,qt,Zt.data):H.texSubImage2D(H.TEXTURE_2D,Ue,Je,Et,qe,Ne,qt,Dn,Zt);Ae.pixelStorei(H.UNPACK_ROW_LENGTH,Hn),Ae.pixelStorei(H.UNPACK_IMAGE_HEIGHT,kt),Ae.pixelStorei(H.UNPACK_SKIP_PIXELS,qr),Ae.pixelStorei(H.UNPACK_SKIP_ROWS,Nn),Ae.pixelStorei(H.UNPACK_SKIP_IMAGES,Fa),Ue===0&&X.generateMipmaps===!0&&X.mipmapsAutoUpdate===!0&&H.generateMipmap(Ke),Ae.unbindTexture()},this.initRenderTarget=function(I){rt.get(I).__webglFramebuffer===void 0&&at.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?at.setTextureCube(I,0):I.isData3DTexture?at.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?at.setTexture2DArray(I,0):at.setTexture2D(I,0),Ae.unbindTexture()},this.resetState=function(){N=0,z=0,B=null,Ae.reset(),_e.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ct._getUnpackColorSpace()}};var Fu=n=>[n.w??(n.crane?3.65:7.15),n.d??(n.crane?3.65:5.3)],d_=(n,e)=>e?.hall!=null&&!n.halls[e.hall].hp||e?.hut!=null&&!n.huts[e.hut].hp;function Xp(n,e,t,i){let r=n.roofs[t],s=e.roof>=0;if(d_(n,r)||s&&e.roof!==t)return null;let o=e.x-r.x,a=e.z-r.z,l=r.hall!=null,c=Math.hypot(Math.max(0,Math.abs(o)-r.w),Math.max(0,Math.abs(a)-r.d));if(!s&&!c)return!l||Math.abs(e.y-r.h+4.06)>.35||ee(e,r.hatch)>3.7?null:{n:t,down:!1,hatch:!0,...r.hatch,tx:r.hatch.x,tz:r.hatch.z,rope:!1,gap:0};if(s&&l&&ee(e,r.hatch)<2.1)return{n:t,down:!0,hatch:!0,...r.hatch,tx:e.x,tz:e.z,rope:!1,gap:0};if(!s&&(c>(i?12:4)||Math.abs(e.y)>.5))return null;let h=[];for(let d of[-1,1]){let u=Ve(o,1-r.w,r.w-1)+r.x,m=Ve(a,1-r.d,r.d-1)+r.z;h.push({x:r.x+d*(r.w+1.25),z:m,tx:r.x+d*(r.w-1.12),tz:m},{x:u,z:r.z+d*(r.d+1.25),tx:u,tz:r.z+d*(r.d-1.12)})}for(let d of h.sort((u,m)=>ee(e,u)-ee(e,m)))if(!Ot(n,d.x,d.z,.52)&&!(!s&&(ee(e,d)>c+3||!Yp(n,e,d))))return{...d,n:t,down:s,gap:c,rope:!0};return null}function Yp(n,e,t){let i=Math.ceil(ee(e,t)*3);for(let r=1;r<i;r++)if(Ot(n,e.x+(t.x-e.x)*r/i,e.z+(t.z-e.z)*r/i,.38))return!1;return!0}function p_(n,e){let t=ei(n,e);if(t&&Math.abs(e.y%4)<.05){let i=Math.abs(e.x-t.x),r=Math.abs(e.z-t.z);if(r>=3.05&&(i<1.65&&e.y>=4||i>2.55&&i<5.05))return[0,Math.sign(e.z-t.z),6-r]}for(let i of n.huts){if(!i.hp||Math.abs(e.y)>.2)continue;let r=Math.abs(e.x-i.x),s=Math.abs(e.z-i.z);if(!(r>i.w||s>i.d)){if(s>i.d-2.4&&r>2.8&&r<i.w-.8)return[0,Math.sign(e.z-i.z),i.d-s];if(r>i.w-2.4&&s<1.6)return[Math.sign(e.x-i.x),0,i.w-r]}}}function wa(n,e,t={}){if(e.roof<0)return p_(n,e);let i=n.roofs[e.roof],[r,s]=Fu(i),o=e.yaw+Math.atan2(t.s||0,t.m||0),a=Math.sin(o),l=-Math.cos(o),c=[];for(let d of[-1,1])c.push([d,0,r-d*(e.x-i.x)],[0,d,s-d*(e.z-i.z)]);let h=([d,u,m])=>m-(d*a+u*l)*1.55;return c.filter(d=>d[2]<=3.35).sort((d,u)=>h(d)-h(u))[0]}function qp(n,e,t,i){if(e.dead||e.climb||e.ride>=0||e.mounted||e.freeze||e.leap||e.jumpAt>n.time)return;let r=wa(n,e,t),s=n.roofs[e.roof],o={x:e.x,y:e.y,z:e.z,t:0,roof:e.roof};if(r){let[a,l,c]=r,h=!s;for(let d of[3.1,2.15,1.2]){let u=e.x+a*(c+d),m=e.z+l*(c+d),y=tt(u,m,n.map);if(Ot(n,u,m,.57)||n.vehicles.some(x=>!x.respawn&&Math.abs(x.y-y)<3&&ee(x,{x:u,z:m})<2.2))continue;let M={x:e.x+a*(c+.77),z:e.z+l*(c+.77)};if(Yp(n,M,{x:u,z:m})&&!(s&&n.ceilings.some(x=>x.roof===e.roof&&x.k==="case"&&Math.abs(x.x-e.x-a*c*.5)<x.w+.32+Math.abs(a*c*.5)&&Math.abs(x.z-e.z-l*c*.5)<x.d+.32+Math.abs(l*c*.5)))){Object.assign(o,{window:h,edge:M,X:u,Y:y,Z:m,up:h?.32:.39,fall:Math.sqrt(2*Math.max(1,e.y+(h?1.15:1.38)-y)/22)});break}}if(!o.edge)return i(n,"message",e.i,{text:"Landing blocked \xB7 Try another edge"})}else o.hop=!0;e.leap=o,e.blend=e.camo=e.lean=0,e.prone=e.low=!1}function Zp(n,e,t,i,r){let s=e.leap;if(s.t+=t,s.hop){let o=Math.min(1,s.t/.56);e.y=s.y;let a=r.m||0,l=r.s||0,c=t*7/Math.max(1,Math.hypot(a,l));i(n,e,(Math.sin(e.yaw)*a+Math.cos(e.yaw)*l)*c,(-Math.cos(e.yaw)*a+Math.sin(e.yaw)*l)*c,.45),s.y=e.y,e.y+=3.6*o*(1-o),o>=1&&(e.leap=null)}else{let o=Math.min(1,s.t/s.up),a=Ve((s.t-s.up)/s.fall,0,1),l=s.y+(s.window?1.14:1.42);e.x=s.x+(s.edge.x-s.x)*o+(s.X-s.edge.x)*a,e.z=s.z+(s.edge.z-s.z)*o+(s.Z-s.edge.z)*a,e.y=l-(l-s.y)*(1-o)**3-(l-s.Y)*a*a,e.low=s.window&&o<1,o>=1&&(e.roof=-1),a===1&&(e.leap=null,e.y=s.Y)}e.leap||(e.jumpAt=n.time+.18,e.low=!1)}var ku=n=>document.getElementById(n),m_=n=>n!=null&&n.hp>0&&!n.dead&&!n.off;function g_(){let n=[],e=new Map;return function(i){for(;n.length&&i.time-n[0].time>=9;)n.shift();for(let r of[...i.players,...i.squad]){let s=r.slot==null?"p"+r.i:"s"+r.i+"-"+r.slot,o=e.get(s);if(!m_(r)||r.air||r.leap||r.climb||r.ride>=0||r.hp>=(r.slot==null?125:110)||i.time-(r.lastHit??r.last??-100)>12){e.delete(s);continue}let a=o?ee(o,r):1/0;if(a<1.32||(e.set(s,{x:r.x,y:r.y,z:r.z,time:i.time,life:r.life}),a>4||Math.abs(o.y-r.y)>1||o.life!==r.life||i.time-o.time>2))continue;let l=Math.sin(27*r.x+9*r.z);n.push({x:r.x+.12*l,z:r.z,y:r.y+.046,time:i.time,side:l,roof:r.roof,inside:!!ei(i,r)}),n.length>210&&n.shift()}return n}}function Jp(n){let e=g_(),t=new ri(new Wi(1,0),new Yt({color:16777215}),768);t.frustumCulled=!1,n.add(t);let i=new Kt,r=new nt,s=0;function o(a,l,c,h,d,u,m){s>=768||(i.position.set(a,l,c),i.scale.set(h,d,u),i.updateMatrix(),t.setMatrixAt(s,i.matrix),t.setColorAt(s++,r.set(m)))}return(a,l,c)=>{s=0;for(let h of e(a)){if(ee(l,h)>48)continue;let d=.155*Math.min(1,(9-a.time+h.time)/3),u=h.y+(h.inside?.025:0);o(h.x,u,h.z,d,.026,d*1.2,9311520),o(h.x+.17*h.side,u,h.z+.16,d*.43,.017,d*.52,7410464),o(h.x-.17,u,h.z-.13,d*.32,.015,d*.35,11937316)}for(let h of a.signals){let d=a.time-h.start,u=Math.min(1,h.end-a.time),m=h.z,y=h.x,M=Math.min(h.high-h.y,Math.max(0,26*d)),x=h.y+M*(1-.025*d);for(let v=0;v<10;v++){let b=v/10;o(y+.13*Math.sin(d*3+v),h.y+(x-h.y)*b,m,.085*u,.24*u,.085*u,16740403)}o(y,x,m,.39*u,.49*u,.39*u,16772488),ee(h,l)<130&&(c.spray(y,x,m,2,1.1,1),c.spray(y,h.y+.25,m,1,1.7,1),c.flare(y,x,m,u))}t.count=s,t.visible=!!s,s&&(t.instanceMatrix.needsUpdate=t.instanceColor.needsUpdate=!0)}}function Kp(n,e,t,i){for(let r of n.signals)Fe(r.i,e)&&(t.beginPath(),t.arc(r.x,r.z,5+2*Math.sin(n.time*4),0,Math.PI*2),t.strokeStyle="#ffce4e",t.lineWidth=.92,t.stroke(),i(r,"!","#ffdb65"))}function jp(n,e,t,i){let r=!e.dead&&!e.climb&&e.ride<0&&!e.mounted&&n.time>=0,s=ku("jump"),o=ku("signal"),a=ku("summitMarker"),l=r&&wa(n,e,t);s.hidden=!r||!!e.leap||!t.touch&&!l,s.disabled=!!e.freeze,s.textContent=(t.touch?"":"Space \xB7 ")+(l?e.roof>=0?"Jump down":"Vault out":"Jump"),o.hidden=i||!r;let c=Math.ceil((n.alpine.wireAt[e.i]||0)-n.time);o.disabled=c>0||!!e.freeze,o.textContent=(t.touch?"":"8  ")+"Flare wire"+(c>0?" "+c+"s":"");let h=wf(n,e);if(h&&!i&&!e.dead){a.hidden=!1,a.textContent=h;return}let d=n.signals.filter(u=>Fe(u.i,e.i)).at(-1);if(a.hidden=i||!d||!!e.dead,d&&!a.hidden){let u=Math.atan2(d.x-e.x,e.z-d.z)-e.yaw,m=["\u2191","\u2197","\u2192","\u2198","\u2193","\u2199","\u2190","\u2196"][(Math.round(u*4/Math.PI)%8+8)%8];a.textContent="Team flare  "+m+"  "+Math.round(ee(e,d))+" m  \xB7  "+Math.ceil(d.end-n.time)+"s"}}var $p=75,x_=3.2,y_=.46,po=16,Ou=[[0,0],[-6,-3],[5,4],[0,-7],[-4,6],[7,-2]];function oi(n,e=88){return Number.isFinite(n?.x)&&Number.isFinite(n?.z)&&Math.abs(n.x)<=e&&Math.abs(n.z)<=200}function Qp(n,e,t=88){return{x:Math.round(Ve(n,0,1)*2*t-t),z:Math.round(Ve(e,0,1)*400-200)}}function em(n,e,t){let i=Ou.map(([r,s],o)=>{let a=Ve(t.x+r,-n.span,n.span),l=Ve(t.z+s,-200,200),c=tt(a,l,n.map);for(let h of n.solid)!h.open&&h.k!=="pine"&&Math.abs(h.x-a)<=h.w&&Math.abs(h.z-l)<=h.d&&(c=Math.max(c,h.h));return{x:a,z:l,y:c,at:n.time+x_+o*y_}});return{i:e,x:t.x,z:t.z,shots:i,landed:0}}function mo(n,e){return n.barrages.find(t=>t.i%2!==e.i%2&&ee(e,t)<po)}var go=["Cover","Attack","Protect","Medic"],tm=60;function Or(n,e=88){if(!oi(n,e))return[];let t={x:Ve(n.x,17-e,e-17),z:Ve(n.z,-195,195)},i=[{x:t.x-17,z:t.z},{x:t.x+17,z:t.z}];if(!Array.isArray(n.line))return i;let r=[],s=tm;for(let o of n.line.slice(0,42)){if(!oi(o,e))return[];let a={x:Ve(o.x,5-e,e-5),z:Ve(o.z,-195,195)},l=r.at(-1);if(!l){r.push(a);continue}let c=ee(l,a);if(!(c<.75)){if(c>=s){r.push({x:l.x+(a.x-l.x)*s/c,z:l.z+(a.z-l.z)*s/c}),s=0;break}r.push(a),s-=c}}return s>tm-3?i:r}var Br=n=>n.reduce((e,t,i)=>i?e+ee(t,n[i-1]):0,0);function Ta(n,e){for(let t=1;t<n.length;t++){let i=n[t-1],r=n[t],s=ee(i,r);if(s>=e)return{x:i.x+(r.x-i.x)*e/s,z:i.z+(r.z-i.z)*e/s};e-=s}return n.at(-1)}function Zi(n,e){let t=n.line||Or(n);return t.some((i,r)=>{if(!r)return!1;let s=t[r-1],o=i.x-s.x,a=i.z-s.z,l=Ve(((e.x-s.x)*o+(e.z-s.z)*a)/(o*o+a*a||1),0,1);return(e.x-s.x-l*o)**2+(e.z-s.z-l*a)**2<=25})}function Bc(n,e,t){n.save(),n.lineWidth=10,n.lineJoin=n.lineCap="round",n.strokeStyle=t,n.beginPath(),e.forEach((i,r)=>r?n.lineTo(i.x,i.z):n.moveTo(i.x,i.z)),n.stroke(),n.lineWidth=.7,n.strokeStyle="#ffe3a8",n.stroke(),n.restore()}function nm(){let n=1;return(e,t,i,r,s,o,a,l,c=32)=>{let h=e.position.x,d=e.position.y,u=e.position.z,m=Math.sin(t),y=Math.cos(t),M=Math.cos(i),x=Math.sin(i),v=-r*M*m+s*y,b=o-r*x,A=r*M*y+s*m,w=1;if(!a(h+v,d+b,u+A)){let p=0,_=1;for(let f=0;f<7;f++){let g=(p+_)/2;a(h+v*g,d+b*g,u+A*g)?p=g:_=g}w=p}return n=Math.min(w,n+Math.max(l,0)*2.8),n*r<Math.min(r*.68,r>9?7:4.25)?!1:(e.position.set(h+v*n,d+b*n,u+A*n),e.lookAt(h+c*m*M,d+c*x,u-c*y*M),!0)}}function im(n,e,t,i){let r=document.getElementById("perspective"),s=e+"-view",o;try{o=localStorage.getItem(s)}catch{}n.third=o?o==="third":e==="polar";function a(){r.textContent=n.third?"3P":"1P",r.title="Switch to "+(n.third?"first":"third")+" person (K)",r.setAttribute("aria-label",r.title)}function l(){if(t()){n.third=!n.third;try{localStorage.setItem(s,n.third?"third":"first")}catch{}a(),i(n.third?"Third person \xB7 Aim for first person":"First person")}}a(),r.onclick=l,addEventListener("keydown",c=>{c.code==="KeyK"&&!c.repeat&&l()})}function rm(n,e,t,i,r,s){if(e.dead||e.ride>=0||e.freeze||e.shield||e.mounted||e.signalAt>n.time)return;let o=t(e),a=Math.sin(e.yaw),l=-Math.cos(e.yaw),c=e.pitch>1?0:Ve(42+55*e.pitch,4,82),h=e.x,d=e.z,u=o;for(let b=0;b<c;b+=.5){let A=Math.min(.5,c-b),w=Math.tan(e.pitch)+.13-(b+A*.5)*.0095,p=Ti(n,h,u,d,a,w,l,A,.04);if(p<A){let _=Math.max(0,p-.18);h+=a*_,u+=w*_,d+=l*_;break}if(h+=a*A,d+=l*A,u+=w*A,u<=tt(h,d,n.map)+.18||Math.abs(h)>=n.span-1||Math.abs(d)>=199)break}let m=tt(h,d,n.map);u=Math.max(m+.17,u);let y=m+.17;for(let b of n.solid)!b.open&&Math.abs(b.x-h)<b.w&&Math.abs(b.z-d)<b.d&&b.h<u+.12&&(y=Math.max(y,b.h+.17));let M={i:e.i,x:h,z:d,y,start:n.time,end:n.time+12},x=y+24;for(let b of n.solid)!b.open&&Math.abs(b.x-h)<b.w&&Math.abs(b.z-d)<b.d&&b.base>y&&(x=Math.min(x,b.base-.18));M.high=Math.max(y,x),n.signals.push(M),e.signalAt=n.time+25,e.camo=e.blend=0,s(n,"signal",e.i,{x:h,z:d,y});let v=b=>!Fe(b.i,e.i)&&Math.hypot(ee(M,b),y-b.y)<4.5&&yt(n,M,b,y+.16,b.y+.86);for(let b of n.players)!b.off&&!b.dead&&b.ride<0&&v(b)&&i(n,b.i,28,e.i,"Signal flare",M);for(let b of n.squad)b.hp&&v(b)&&r(n,b,28,s)}function sm(n,e,t,i){let r=n.players[e.target];if(!r||e.timer>0||e.timer<=-2||e.lost)return;let s=ee(r,e);if(r.off||r.dead||r.shield||r.life!==e.life||s>=16||i(n,r)){e.lost=!0;return}let o=Math.min(1,t*5.6/(s||1));e.x+=(r.x-e.x)*o,e.z+=(r.z-e.z)*o,e.y=tt(e.x,e.z,n.map)}var Bu=n=>n.crane?"crane":n.tower?"sniper tower":n.hall!=null?"watch house":n.hut!=null?"armory":"bunker";function Gc(n,e,t,i=!1){let r=n.roofs[t];if(!r)return null;if(r.building)return Xp(n,e,t,i);let s=e.roof>=0,o=e.x-r.x,a=e.z-r.z,l=r.crane?1.5:7,c=r.crane?2:5.35,h=Math.hypot(Math.max(0,Math.abs(o)-l),Math.max(0,Math.abs(a)-c)),d=(e.classId??e.gun)===1?12:6;if(s?e.roof!==t:h>d||!r.crane&&!r.tower&&Math.abs(o)<7&&Math.abs(a)<5.32)return null;let u=[];function m(y,M,x,v,b=!1){let A={n:t,down:s,x:r.x+y,z:r.z+M,tx:r.x+x,tz:r.z+v,rope:i||!b,gap:h},w=ee(e,A);!s&&w>d+3||(A.cost=w-(b?2.5:0),u.push(A))}for(let y of[-1,1])if(r.crane){m(0,y*4.4,0,y*2.45,!0);let M=Ve(o,-2.64,2.64);m(M,y*4.4,M,y*2.35)}else if((r.tower||y===-r.j)&&m(y*8.2,0,y*5.65,0,!0),!s||i){for(let M of[Ve(a,-3.5,3.5),0,-2.6,2.6])m(y*8.25,M,y*5.85,M);for(let M of[Ve(o,-5.6,5.6),0,-3,3])m(M,y*6.45,M,y*3.6)}u.sort((y,M)=>y.cost-M.cost);for(let y of u)if(!Ot(n,y.x,y.z,.48)&&!(!s&&!yt(n,e,y,e.y+1,tt(y.x,y.z,n.map)+1,.33))&&!n.ceilings.some(M=>M.roof===t&&Math.abs(y.tx-M.x)<M.w+.46&&Math.abs(y.tz-M.z)<M.d+.46))return y;return null}function Gu(n,e,t=!1){if(e.ride>=0||e.dead||e.climb||e.leap)return null;if(e.roof>=0)return Gc(n,e,e.roof,t);let i=null;for(let r=0;r<n.roofs.length;r++){if(ee(n.roofs[r],e)>22)continue;let s=Gc(n,e,r,t);s&&(!i||s.gap<i.gap)&&(i=s)}return i}function Vc(n,e){if(!e)return!1;let t=e.rope;return n.climb={...e,elapsed:0,duration:t?.98:1.55,ox:n.x,oz:n.z,oy:n.y},n.low=n.prone=!1,n.lean=0,n.aim=!1,n.shield=0,n.blend=0,!0}function Vu(n,e,t){let i=e.climb,r=n.roofs[i.n];i.elapsed+=t;let s=Math.min(1,i.elapsed/i.duration),o=i.down?1-s:s,a=(u,m,y)=>u+(m-u)*Ve(y,0,1),l=i.hatch?r.h-4.06:tt(i.x,i.z,n.map),c=o/.24,h=(o-.79)/.21;e.x=a(a(i.down?i.x:i.ox,i.x,c),i.down?i.ox:i.tx,h),e.z=a(a(i.down?i.z:i.oz,i.z,c),i.down?i.oz:i.tz,h);let d=r.h+(i.rope?1.07:.15);e.y=a(a(a(i.down?l:i.oy,l,c),d,(o-.24)/.55),r.h,h),s>=1&&(e.roof=i.down?-1:i.n,e.climb=null,e.y=i.down?l:r.h)}function om(n,e,t,i){if(!oi(t,n.span)||!go.includes(t.job))return;let r=n.squad.filter(s=>Fe(s.i,e.i)&&s.hp);if(r.length){if(t.job==="Medic"&&!r.some(s=>s.slot===0))return i(n,"message",e.i,{text:"Medic down"});if(t.job==="Medic")return b_(n,e,r.find(s=>s.slot===0),i);for(let s of r)s.order=t.job,s.leader=e.i,s.mark={x:t.x,z:t.z},s.think=0,s.wing=null;i(n,"message",e.i,{text:"Orders received \xB7 "+t.job})}}function v_(n,e,t){let i=ei(n,e),r=ei(n,t);if(i){let s=i,o=e.x-s.x,a=e.z-s.z,l=r===s?Math.round(t.y/4):0,c=Math.round(e.y/4),h=Math.abs(o)>3&&Math.abs(a)<3.65&&(o>0?e.y<=4:s.levels===3&&e.y>=4);if(h||l!==c){let d=h?o>0?0:1:Math.min(c,l<c?c-1:c),u=d?-1:1,m=l>d?1:-1,y=s.x+u*4.1,M=s.z+u*m*4.3;return h||Math.abs(e.x-y)<.72&&Math.abs(e.z-M)<.85?{x:y,z:s.z-u*m*4.45}:Math.abs(e.z-M)>.75?{x:s.x,z:M}:{x:y,z:M}}if(r!==s)return{x:s.x,z:s.z+Math.sign(t.z-s.z||1)*7};if(Math.sign(t.z-s.z)!==Math.sign(a)&&Math.abs(a)>1)return{x:s.x,z:s.z}}else if(r){let s=e.z>r.z?1:-1;return Math.abs(e.x-r.x)>1.2||Math.abs(e.z-r.z)>7.8?{x:r.x,z:r.z+s*7}:{x:r.x,z:r.z+s*4}}return t}function us(n,e,t,i=1.6){if(!t||ee(e,t)<i&&Math.abs((t.y??e.y)-e.y)<2)return null;let r=v_(n,e,t);return ei(n,e)?(e.waypoint=r,Math.atan2(r.x-e.x,e.z-r.z)):Sr(n,e,r)}var Hc=n=>n!=null&&n.hp>0&&!n.dead&&!n.off;function fs(n,e){return e.patientSlot!=null?n.squad.find(t=>t.i===e.i&&t.slot===e.patientSlot):n.players[e.patient]}function __(n,e,t){let i=[];for(let r of[...n.players,...n.squad]){if(!Fe(r.i,e.i)||!Hc(r)||r===e||r.air||r.climb||r.leap||r.ride>=0||r.roof>=0)continue;let s=r.slot==null?t:110;if(r.hp>=s-.15)continue;let o=ee(e,r);if(r===e.unreachable&&e.retryAt>n.time&&!(r.i===e.call&&r.slot==null&&e.request>n.time))continue;let l=(1-r.hp/s)*100+(r.retreat?16:0)+(r.i===e.call&&r.slot==null&&e.request>n.time?28:0)-Math.min(47,o*.44)+(r===fs(n,e)?e.healing?26:12:0);i.push({p:r,score:l})}return i.sort((r,s)=>s.score-r.score)[0]?.p}function M_(n,e,t){let i=null,r=-1/0,s=n.squad.find(o=>o.i===e.i&&!o.slot&&Hc(o));for(let o of n.walls)if(!(o.h<1||o.k==="lintel"||ee(e,o)>26||o.k==="pine"))for(let a of[-1,1])for(let l of["x","z"]){let c=o.x+(l==="x"?a*(o.w+1):0),h=o.z+(l==="z"?a*(o.d+1):0),d={x:c,z:h,y:tt(c,h,n.map)};if(Ot(n,c,h,.61)||ee(e,d)>23||Math.abs(e.y-d.y)>4||n.fires.some(m=>!Fe(m.i,e.i)&&Zi(m,d))||yt(n,d,t,d.y+1.35,t.y+1.4))continue;let u=-ee(e,d)-.22*ee(d,s||e)+.35*ee(t,d);u>r&&(r=u,i=d)}return i||(s&&s!==e?{x:s.x,z:s.z,y:s.y}:null)}function am(n,e,t,i,r,s){let o=n.players[e.leader]||n.players[e.i],a=!o.off&&!o.dead,l=e.slot===0,c=l?__(n,e,s):null;if(e.patient=e.patientSlot=null,e.hp<=49&&!e.retreat&&(e.retreat=!0,e.nextCover=0),e.retreat)if(e.hp>=91||n.time-e.lastHit>13)e.retreat=!1,e.cover=null;else{if(n.time>=e.nextCover&&(e.cover=M_(n,e,t),e.nextCover=n.time+4),e.cover&&ee(e,e.cover)>1.05)return us(n,e,e.cover,.8);if(!l||!c||ee(e,c)>3.5)return null}if(c){let d=ee(e,c)+Math.abs(e.y-c.y);if(e.seeking!==c||d<e.bestDistance-.8||e.healing)e.seeking=c,e.bestDistance=d,e.progressAt=n.time;else if(n.time-e.progressAt>5)return e.unreachable=c,e.retryAt=n.time+9,e.seeking=null,e.request=0,null;c.slot==null?e.patient=c.i:e.patientSlot=c.slot;let u=yt(n,e,c,e.y+1.1,c.y+.86);return us(n,e,c,u?2.55:.55)}if(l){e.seeking=null;let u=n.squad.filter(y=>y.i===e.i&&y.slot&&Hc(y)&&!y.air)[0]||o,m=Math.atan2(t.x-u.x,t.z-u.z);for(let y of[0,.95,-.95,1.6,-1.6]){let M=u.x-7*Math.sin(m+y),x=u.z-7*Math.cos(m+y),v={x:M,z:x,y:tt(M,x,n.map)};if(!(Ot(n,M,x,.65)||ee(v,o)<5.5))return us(n,e,v,1.8)}return null}if(e.order==="Cover"&&e.mark){let d=e.mark.x+(e.slot===1?-4:4),u=e.mark.z;return us(n,e,Ot(n,d,u,.5)?e.mark:{x:d,z:u})}if(e.order==="Protect"&&a){let d=o.x+(e.slot===1?-5:5),u=o.z;return us(n,e,ei(n,o)||Ot(n,d,u,.5)?o:{x:d,z:u,y:o.y},2.3)}if(e.mark&&e.order==="Attack"){if(ee(e,e.mark)>5&&!i)return us(n,e,e.mark,3);e.mark=null}if(t.dead||t.off)return null;let h=r(n,e,t);return e.slot===1&&e.wing&&ee(e,t)<25&&i&&(h=null),us(n,e,h)}function lm(n,e,t,i){e.healing=!1;let r=fs(n,e),s=r?.slot==null?i:110;!Hc(r)||r.hp>=s||r.ride>=0||r.leap||r.climb||r.roof>=0||e.hit||r.hit||n.time-(r.lastHit??r.last??-20)<1.5||ee(e,r)>3.6||Math.abs(r.y-e.y)>1.75||!yt(n,e,r,e.y+1.1,r.y+.86)||(r.hp=Math.min(s,r.hp+t*14),e.healing=!0,r.hp>s-.25&&(r.hp=s,e.think=0,e.patient===e.call&&(e.request=0)))}function b_(n,e,t,i){t.request=n.time+12,t.call=e.i,t.think=0,i(n,"message",e.i,{text:e.hp>=125?"Full health \xB7 Medic on team duty":e.roof>=0?"Meet medic at ground level":"Medic requested \xB7 Find cover"})}var S_=(n,e=!1)=>Ve(.285-n*.0045,.06,.26)*(e?.72:1);function w_(n,e,t){let i=ee(e,t);if(i>52)return e.wing=null,t;if(!e.slot)return i>22?t:null;if(!e.wing||ee(e.wing.origin,t)>11||e.wing.id!==t.i){let r=Vt(n.players[e.i],t),s=e.slot===1?-1:1,o=Math.cos(r)*s,a=Math.sin(r)*s;e.wing=null;for(let l of[17,12,21,8])for(let c of[4,11,-6]){let h={x:t.x+o*l+a*c*s,z:t.z+a*l-o*c*s};if(Ot(n,h.x,h.z,.85))continue;let d=yt(n,h,t,tt(h.x,h.z,n.map)+1.4,t.y+1.2);if((!e.wing||d)&&(e.wing={...h,id:t.i,origin:{x:t.x,z:t.z}}),d)return e.wing}}return e.wing&&ee(e,e.wing)>2?e.wing:null}var cm=new WeakMap;var T_=(n,e)=>!Ot(n,e.x,e.z,1.15)&&!n.ceilings.some(t=>Math.abs(t.x-e.x)<t.w+1&&Math.abs(t.z-e.z)<t.d+1)&&!n.vehicles.some(t=>!t.respawn&&ee(t,e)<4)&&!n.players.some(t=>ee(t,e)<(t.i===e.i?3:10))&&!n.fires.some(t=>Zi(t,e));function A_(n,e,t){let i=[];for(let r=0;r<3;r++){let s=!1;e:for(let o of[6,11,15,20,26,33,42])for(let a=0;a<24;a++){let l=r*2.094+a*.262,c=t.x+o*Math.cos(l),h=t.z+o*Math.sin(l);if(!(!T_(n,{x:c,z:h,i:e})||i.some(d=>ee(d,{x:c,z:h})<5))){i.push({i:e,slot:r,x:c,z:h,y:tt(c,h,n.map)+27+3*r,hp:110,order:"Attack",leader:e,until:n.time+80,yaw:e?Math.PI:0,air:!0,walk:0,hit:0,next:0,think:0}),s=!0;break e}}if(!s)return[]}return i}function hm(n,e,t,i){let r=e.i;if(t.directive&&om(n,e,t.directive,i),oi(t.drop,n.span)&&n.dropAt[r]<=n.time){let s=A_(n,r,t.drop);if(s.length!==3){i(n,"message",r,{text:"No clear drop zone \xB7 Choose open snow"});return}for(let o of n.players)Fe(o.i,r)&&(n.dropAt[o.i]=n.time+90);n.squad.push(...s),i(n,"drop",r,{x:t.drop.x,z:t.drop.z})}if(oi(t.burn,n.span)&&e.napalm){if(n.fires.some(l=>Fe(r,l.i))){i(n,"message",r,{text:"Team napalm already active \xB7 Charge saved"});return}let s=Or(t.burn,n.span);if(!s.length)return;e.napalm=!1;let{x:o,z:a}=Ta(s,Br(s)/2);n.fires.push({x:o,z:a,i:r,line:s,start:n.time+2.4,end:n.time+11.4,next:n.time+2.4,lit:!1}),i(n,"napalm",r,{x:o,z:a})}}function ai(n,e,t,i,r=!1){e.hp<=0||(e.hp=Math.max(0,e.hp-t),e.hit=.22,e.lastHit=n.time,e.think=0,i(n,"trooper",e.i,{head:r,x:e.x,y:e.y+(r?1.68:1),z:e.z,down:!e.hp}))}function um(n,e,{log:t,damage:i,eye:r,concealed:s,whiteout:o,sheltered:a,destroy:l,maxHP:c}){n.fires=n.fires.filter(h=>{if(n.time>=h.end)return!1;if(n.time<h.next)return!0;if(!h.lit){h.lit=!0;for(let u=0;u<=Br(h.line);u+=12){let{x:m,z:y}=Ta(h.line,u);t(n,"burst",h.i,{x:m,y:tt(m,y,n.map),z:y})}}h.next+=.5;let d=u=>Zi(h,u)&&Math.abs(u.y-tt(u.x,u.z,n.map))<2.7&&!a(n,u);for(let u of n.players)!Fe(u.i,h.i)&&d(u)&&i(n,u.i,18,h.i,"Napalm");for(let u of n.squad)!Fe(u.i,h.i)&&d(u)&&ai(n,u,18,t);for(let u of n.vehicles)!u.respawn&&u.driver<0&&d(u)&&(u.hp=Math.max(0,u.hp-18),u.hp||l(n,u,h.i));return!0});for(let h of n.squad){if(h.until<=n.time||!h.hp)continue;let d=zn(n,h);if(h.hit=Math.max(0,h.hit-e),h.air){let m=tt(h.x,h.z,n.map);h.y=Math.max(m,h.y-6.5*e),h.y===m&&(h.air=!1,h.next=n.time+.65+.3*h.slot);continue}if(n.time>=h.think){h.think=n.time+.26+h.slot*.035;let m=o(n,h),y=b=>!m&&ee(h,b)<65&&yt(n,h,b,h.y+1.5,b===d?r(b)-.18:b.y+.96),M=n.players.filter(b=>!Fe(b.i,h.i)&&!b.dead&&!b.off&&!b.shield&&!s(h,b)&&!m&&ee(h,b)<55&&yt(n,h,b,h.y+1.5,r(b)-.18)).sort((b,A)=>ee(h,b)-ee(h,A)),x=!!M.length;x&&(d=M[0]);let v=n.squad.find(b=>!Fe(b.i,h.i)&&b.hp>0&&y(b));cm.set(h,x?d:v),h.dir=null,h.waypoint=null,!m&&(h.retreat||h.hp<=49||h.order!=="Attack"||h.slot===0||h.mark||!s(h,d))&&(h.dir=am(n,h,d,x,w_,c))}h.slot===0&&lm(n,h,e,c),h.retreat&&n.time-h.lastHit>5&&(!h.slot||!n.squad.some(m=>m.i===h.i&&!m.slot&&m.hp))&&(h.hp=Math.min(110,h.hp+e*6));let u=h.healing||h.retreat?null:cm.get(h);if(u&&n.players[u.i]===u&&(d=u),u&&u.hp&&!u.dead&&!u.shield&&(h.yaw=Vt(h,u),h.next<=n.time)){h.next=n.time+1.12+Math.random()*.82;let m=u===d?r(u)-.22:u.y+1;if(o(n,h)||u===d&&s(h,d)||!yt(n,h,u,h.y+1.46,m))continue;let y=Math.random()<S_(ee(h,u),h.dir!=null);t(n,"squadFire",h.i,{slot:h.slot,x:h.x,y:h.y+1.46,z:h.z,X:u.x+(y?0:1.55*Math.cos(h.yaw)),Y:m+(y?0:.36),Z:u.z+(y?0:1.55*Math.sin(h.yaw))}),y&&(u===d?i(n,u.i,5,h.i,"Reinforcements",h):ai(n,u,12,t))}if(h.dir!=null){if(h.healing&&ee(h,fs(n,h))<2.6){h.dir=null;continue}if(h.waypoint&&ee(h,h.waypoint)<.22){h.think=0;continue}u||(h.yaw+=Ve(an(h.dir-h.yaw),-e*8,e*8));let m=e*Io(n,h)*(h.retreat||h.slot===0&&fs(n,h)?9:7.2+h.slot*.4),y=Math.sin(h.dir)*m,M=-Math.cos(h.dir)*m;for(let x of n.squad)!h.waypoint&&x!==h&&ee(x,h)<1.4&&(y+=(h.x-x.x)*e*2,M+=(h.z-x.z)*e*2);for(let x of n.doors)if(!x.open&&Math.abs(x.base-h.y)<1.5&&ee(h,x)<2.25&&y*(x.x-h.x)+M*(x.z-h.z)>0){x.open=!0,t(n,"door",h.i,{x:x.x,z:x.z});for(let v of n.traps)n.doors[v.door]===x&&!Fe(v.i,h.i)&&v.arm<=0&&(ai(n,h,70,t),v.life=0)}vs(n,h,h.x+y,h.z,.4,Ot,tt),vs(n,h,h.x,h.z+M,.4,Ot,tt),h.walk+=e*10}}n.squad=n.squad.filter(h=>h.hp>0&&h.until>n.time)}function fm({i:n,slot:e,x:t,y:i,z:r,yaw:s,air:o,hp:a,walk:l,hit:c,until:h,order:d,leader:u,mark:m,patient:y,patientSlot:M,healing:x,retreat:v,lastHit:b}){return{i:n,slot:e,x:t,y:i,z:r,yaw:s,air:o,hp:a,walk:l,hit:c,until:h,order:d,leader:u,mark:m,patient:y,patientSlot:M,healing:x,retreat:v,lastHit:b}}function dm(n,e){let t=Math.sin(e.yaw),i=Math.cos(e.yaw);n.x=e.x+i*n.u-t*n.w,n.z=e.z+i*n.w+t*n.u,n.y=e.y+n.h}function E_(n,e,t){for(let[i,r]of n.vehicles.entries()){if(r.respawn||ee(e,r)>4)continue;let s=r.type==="tank",o=r.type==="heli",a=Math.sin(r.yaw),l=Math.cos(r.yaw),c=e.x-r.x,h=e.z-r.z,d=l*c+a*h,u=l*h-a*c,m=e.y-r.y,y=s?2.05:o?1.38:.72,M=s?3.05:o?2.53:1.54,x=s?2.68:o?2.86:1.37;if(!(Math.abs(d)>y||Math.abs(u)>M||m>x||m<0))return e.sticky?(Math.abs(d)/y>Math.abs(u)/M?d=(Math.sign(d)||1)*(s?2.22:y):u=(Math.sign(u)||1)*(s?u>0?2.9:3.1:M),Object.assign(e,{u:d,w:u,h:Ve(m,.52,s?1.26:o?1.7:.83),mount:i,rest:!0}),dm(e,r),t(n,"message",e.i,{text:"C4 attached \xB7 "+br[r.type]+" \xB7 Tap Detonate"}),!0):(e.at=n.time,!0)}return!1}function pm(n,e,t,i,r){let s=n.bombs.find(d=>d.sticky&&d.i===e.i);if(t.plastic&&s){n.time>=s.at&&!(e.ride>=0&&e.ride===s.mount)&&(s.trigger=!0);return}if(e.ride>=0||n.time<e.throwAt||e.shield||e.freeze)return;let o=!!t.plastic;if(o?!e.charges:!e.frags)return;o?e.charges--:e.frags--;let a=o?13:20,l=Ve(e.pitch+(o?.1:.085),-1.35,1.49),c=a*Math.cos(l),h={i:e.i,sticky:o,x:e.x,y:i(e)-.18,z:e.z,vx:Math.sin(e.yaw)*c,vz:-Math.cos(e.yaw)*c,vy:a*Math.sin(l),at:n.time+(o?.45:1.8),mount:-1,rest:!1};e.throwAt=n.time+.66,e.cd=Math.max(e.cd,.38),e.camo=e.blend=0,e.last=n.time,n.bombs.push(h),r(n,"toss",e.i,{x:e.x,y:h.y,z:e.z,sticky:o})}function C_(n,e,t,i){e.vy-=16*t;let r=Math.hypot(e.vx,e.vy,e.vz),s=r*t;if(!r)return;let o=e.vx/r,a=e.vy/r,l=e.vz/r,c={},h=Ti(n,e.x,e.y,e.z,o,a,l,s,.085,c),d=h<s?Math.max(0,h-.025):h;e.x+=d*o,e.y+=d*a,e.z+=d*l;let u=tt(e.x,e.z,n.map)+.115;if(!E_(n,e,i)){if(!e.sticky)for(let m of n.players)m.i%2!==e.i%2&&!m.dead&&m.ride<0&&ee(e,m)<.62&&e.y>m.y&&e.y<m.y+(m.low?1.1:2)&&(e.at=n.time);if(e.y<=u||h<s||Math.abs(e.x)>=Ms||Math.abs(e.z)>=Jn){let m=Math.abs(c.face)||2;if(e.y<=u&&(e.y=u,m=2),Math.abs(e.x)>=Ms||Math.abs(e.z)>=Jn||e.sticky||r<4||e.bounced){e.rest=!0;return}e.bounced=!0,e.vx*=m===1?-.26:.31,e.vz*=m===3?-.26:.31,e.vy*=m===2?-.28:.36}}}function R_(n,e,{log:t,damage:i,destroy:r}){let s=e.sticky?"C4":"Grenade";t(n,"burst",e.i,{x:e.x,y:e.y,z:e.z});let o=(l,c=1)=>{let h=Math.hypot(ee(e,l),e.y-l.y-c);return h>7||!yt(n,e,l,e.y,l.y+c)?0:Math.max(0,Math.round((e.sticky?180:145)*(1-h/7)))};for(let l of n.players)if(l.i%2!==e.i%2&&l.ride<0&&!l.dead){let c=o(l,l.low?.55:.95);c&&i(n,l.i,c,e.i,s,e)}for(let[l,c]of n.vehicles.entries()){if(c.respawn||c.driver===e.i)continue;let h=l===e.mount?c.max:o(c);h&&(c.driver>=0?i(n,c.driver,h,e.i,s,e):(c.hp=Math.max(0,c.hp-h))===0&&r(n,c,e.i))}for(let l of n.squad)if(l.i%2!==e.i%2&&l.hp){let c=o(l);c&&ai(n,l,c,t)}_s(n,e,e.sticky?200:55,e.sticky?1.6:3,e.i,t);let a=n.yeti;if(a?.hp&&a.owner%2!==e.i%2){let l=o(a,1.3);l&&(a.hp=Math.max(0,a.hp-l),a.hit=.22,a.hp||(a.fall=1.15,t(n,"slain",e.i,{x:a.x,y:a.y+.8,z:a.z})))}}function mm(n,e,t){n.bombs.length&&(n.bombs=n.bombs.filter(i=>{let r=n.vehicles[i.mount];return r?.respawn||i.sticky&&n.players[i.i].dead?!1:(r?dm(i,r):i.rest||C_(n,i,e,t.log),i.trigger||!i.sticky&&n.time>=i.at?(R_(n,i,t),!1):!0)}))}function gm(n,e,t){if(!n.wild)return;let i=a=>!a.off&&!a.dead&&!a.shield&&!a.climb&&a.ride<0&&a.roof<0&&Math.abs(a.z)<161;if(!n.bear){if(n.time<n.wild)return;let a=n.caves.flatMap(c=>[-1,1].map(h=>({x:c.x,z:c.z+h*(c.d+1)}))).filter(c=>!Ot(n,c.x,c.z,1)&&n.players.every(h=>h.dead||ee(c,h)>23));if(!a.length){n.wild=n.time+8;return}let l=a[Math.floor(Math.random()*a.length)];n.bear={...l,den:l,y:tt(l.x,l.z,n.map),walk:0,yaw:0,swipe:0,next:n.time+1,leave:n.time+38,target:-1,think:0},t(n,"roar",-1,l)}let r=n.bear;if(n.time>=r.think){r.think=n.time+.38;let a=d=>d.ping&&n.time-d.ping.at<4,l=d=>ee(d,r)-(a(d)?32:0),c=n.time<r.leave&&n.players.filter(i).filter(d=>ee(d,r)<(a(d)?115:75)&&(!d.camo&&d.blend<1||a(d)||ee(d,r)<5)).sort((d,u)=>l(d)-l(u))[0];r.target=c?c.i:-1;let h=c||(n.time<r.leave?{x:0,z:0}:r.den);r.yaw=Sr(n,r,h),r.still=ee(r,h)<2.4}if(n.time>=r.leave&&(ee(r,r.den)<3||n.time>r.leave+15)){n.bear=null,n.wild=n.time+35+Math.random()*40;return}let s=n.players[r.target],o=s&&i(s)&&ee(r,s)<3.15&&Math.abs(r.y-s.y)<2.2&&yt(n,r,s,r.y+1,s.y+1);if(r.swipe>0)r.swipe=Math.max(0,r.swipe-e),!r.swipe&&o&&(s.slow=Math.max(s.slow,1.35),s.hit=.25,s.blend=s.camo=0,s.hp=Math.max(1,s.hp-15),s.last=n.time,t(n,"message",s.i,{text:"Bear swipe \xB7 Slowed!"}));else if(o)r.yaw=Vt(r,s),n.time>r.next&&(r.swipe=.85,r.next=n.time+4,t(n,"roar",s.i,{x:r.x,z:r.z}));else if(!r.still){let a=e*(s?8.4:6.6),l=r.x+Math.sin(r.yaw)*a,c=r.z-Math.cos(r.yaw)*a;Ot(n,l,r.z,.43)||(r.x=l),Ot(n,r.x,c,.43)||(r.z=c),r.y=tt(r.x,r.z,n.map),r.walk+=e*9}}var Gr=125,Qt=[{name:"Vektor 32",type:"Assault rifle",cap:32,cd:.105,power:22,spread:.009,load:1.65,zoom:42},{name:"Lynx 6",type:"Sniper rifle",cap:6,cd:1.15,power:96,spread:.001,load:2.2,zoom:13},{name:"Mistral 45",type:"Submachine gun",cap:45,cd:.072,power:15,spread:.022,load:1.35,zoom:46},{name:"Ridge 8",type:"Shotgun",cap:8,cd:.74,power:16,spread:.076,load:1.9,zoom:51},{name:"Skylance",type:"Door gun",cap:60,cd:.14,power:20,spread:.017,load:2.65,zoom:37},{name:"Frostbite AA",type:"Anti-air launcher",cap:1,cd:.6,power:180,load:4,zoom:43},{name:"Boreal 90",type:"Tank cannon",cap:5,cd:1.52,power:128,spread:.0014,load:3.7,zoom:24},{name:"Atlas 12",type:"Tripod cannon",cap:12,cd:.35,power:79,spread:.003,load:3.4,zoom:30},{name:"Aurora 18",type:"Marksman rifle",cap:18,cd:.26,power:51,spread:.004,load:2.05,zoom:25},{name:"Tempest 60",type:"Light machine gun",cap:60,cd:.092,power:20,spread:.016,load:3.05,zoom:41}],yo=["Arc snare","Tracker beacon","Ice trap","Echo decoy","Door charge","Manual flare"],bt=n=>n.y+(n.ride>=0?n.air?1.12:n.tank?1.82:1.48:n.prone?.415:n.low?.72:1.63),P_=["58 damage + slow \xB7 3.6 m","Marks enemy on radar for 9s \xB7 9 m","Freezes for 3s \xB7 3.6 m","Fakes enemy radar contact every 3s","70 damage when the enemy opens the door","Aim and fire a team marker"],ym=(n,e)=>({i:n,x:[0,-8,8][n>>1]*bs(n),y:0,z:bs(n)*fh,yaw:n%2?Math.PI:0,pitch:0,low:!1,prone:!1,lean:0,cannon:!1,mounted:!1,special:!1,rare:0,gun:e,clips:Qt.map(t=>t.cap),cd:0,reload:0,hp:Gr,score:0,streak:0,strike:!1,napalm:!1,tank:!1,launcher:!1,lock:0,dead:0,shield:0,shot:0,walk:0,hit:0,ride:-1,air:!1,kit:4,frags:2,charges:1,throwAt:0,roof:-1,climb:null,leap:null,knife:!1,swing:0,silent:!1,superScope:!1,longZoom:!1,thermal:!1,signalAt:0,jumpAt:0,cool:0,blinkAt:0,camo:0,blend:0,armour:0,rush:0,ir:0,irCool:0,freeze:0,trap:0,slow:0,scan:0,ping:null,seq:0,last:-20,life:0,aim:!1}),vm=(n=0,e=[0,0],t=!1)=>{let i={...Ha(n,t),alpine:yf(),players:e.map((r,s)=>ym(s,r)),time:-3,win:-1,events:[],id:0,bombs:[],traps:[],yeti:null,signals:[],rounds:[],storms:[],rockets:[],barrages:[],hold:!1,control:0,clock:[0,0],reloadAt:e.map(()=>0),dropAt:e.map(()=>0),squad:[],fires:[]};if(t)for(let r of i.players)hh(r);return i.collapse=(r,s)=>Wf(i,r,s,In,Ye,ai),i.whistle=Em(i),i};function Ye(n,e,t,i={}){e==="squadFire"&&Ro(n,n.players[t],i.y>tt(i.x,i.z,n.map)+5,i,"unit"+t+"-"+(i.slot??"pilot")),e==="launch"&&Ro(n,n.players[t],!0),n.events.push({k:e,i:t,id:++n.id,...i}),n.events.length>48&&n.events.shift()}var Xc=(n,e)=>n.vehicles.findIndex(t=>t.driver<0&&!t.respawn&&!t.patrol&&Math.abs(e.y-t.y)<2&&ee(t,e)<(t.type==="heli"?5.8:t.type==="tank"?4.6:3.5));function Wc(n,e,t,i,r){if(e.roof>=0){let o=n.roofs[e.roof],a=(u,m)=>!n.ceilings.some(y=>y.roof===e.roof&&Math.abs(y.x-u)<y.w+r&&Math.abs(y.z-m)<y.d+r),[l,c]=Fu(o),h=l-r,d=c-r;a(e.x+t,e.z)&&(e.x=Ve(e.x+t,o.x-h,o.x+h)),a(e.x,e.z+i)&&(e.z=Ve(e.z+i,o.z-d,o.z+d)),e.y=o.h;return}let s=Math.max(1,Math.ceil(Math.hypot(t,i)/.28));for(let o=0;o<s;o++){if(e.ride<0||e.ride==null){vs(n,e,e.x+t/s,e.z,r,Ot,tt),vs(n,e,e.x,e.z+i/s,r,Ot,tt);continue}Ot(n,e.x+t/s,e.z,r)||(e.x+=t/s),Ot(n,e.x,e.z+i/s,r)||(e.z+=i/s)}e.ride>=0&&(e.y=tt(e.x,e.z,n.map))}function xo(n,e,t){e.respawn||(delete e.patrol,e.hp=0,e.respawn=kf[e.type],Ye(n,"blast",t,{x:e.x,y:e.y,z:e.z,vehicle:e.type}))}function _m(n,e,t=!1){let i=n.vehicles[e.ride];if(i){if(t)xo(n,i,e.i);else{if(e.air&&(Ot(n,e.x,e.z,4.1)||Math.abs(e.z)<70&&tt(e.x,e.z,n.map)>0||n.ceilings.some(o=>Math.abs(o.x-e.x)<o.w+3&&Math.abs(o.z-e.z)<o.d+3))){Ye(n,"message",e.i,{text:"Land over open snow"});return}let r=e.air?4.2:e.tank?3.8:2.1,s;for(let o=0;o<12;o++){let a=e.yaw+o*Math.PI/6,l=e.x+Math.cos(a)*r,c=e.z+Math.sin(a)*r;if(!Ot(n,l,c,.63)&&yt(n,e,{x:l,z:c},tt(e.x,e.z,n.map)+.7,tt(l,c,n.map)+.7,.2)){s={x:l,z:c};break}}if(!s){Ye(n,"message",e.i,{text:"Move clear of cover to exit"});return}i.y=tt(i.x,i.z,n.map),Object.assign(e,s,{y:tt(s.x,s.z,n.map)})}i.driver=-1,i.speed=0,e.ride=-1,e.air=e.tank=!1,e.reload=0,e.cd=.3}}function I_(n,e){if(e.ride>=0){_m(n,e);return}let{door:t,roof:i,route:r,pickup:s}=qc(n,e);if(s)return Df(n,e,s,Ye,Qt);if(t>=0)return Am(n,t,e);if(i>=0)return Vc(e,r);let o=Xc(n,e),a=n.vehicles[o];if(!a){Ye(n,"message",e.i,{text:"Move within 6 m of a tower, crane or bunker, or approach a door or vehicle"});return}e.knife=!1,e.launcher=!1,e.lock=0,e.camo=0,a.driver=e.i,e.ride=o,e.air=a.type==="heli",e.tank=a.type==="tank",e.flight=n.time,e.low=e.prone=!1,e.lean=0,e.reload=0,e.cd=.32,e.x=a.x,e.z=a.z,e.y=a.y,e.shield=0,Ye(n,"message",e.i,{text:e.air?"Auto climb \xB7 One set of flares per helicopter":e.tank?"Boreal 90 \xB7 Aim to zoom \xB7 Fire cannon":"Snowmobile  /  Steer with your aim"})}var yr=n=>n.tank?6:n.air?4:n.mounted?7:n.launcher?5:n.special?n.rare:n.gun;function Yc(n,e,t){let i=n.players[e];if(!(!i||i.off===t))if(t){if(i.ride>=0){let r=n.vehicles[i.ride];r.y=tt(r.x,r.z,n.map),r.driver=-1,r.speed=0}n.whistle.owner===e&&(n.whistle={owner:-2,next:n.time+8}),n.bombs=n.bombs.filter(r=>r.i!==e),Object.assign(i,{off:!0,mounted:!1,hp:0,dead:2.8,ride:-1,air:!1,tank:!1,climb:null,streak:0})}else i.off=!1,i.dead=.1}function In(n,e,t,i,r,s,o=!1,a=!1){let l=n.players[e],c=n.players[i];if(l.off||l.shield||l.dead||n.win!==-1||Fe(e,i))return;a&&l.ride<0?t=Math.ceil(l.hp):l.armour&&l.ride<0&&(t*=.5),l.camo=0;let h=n.vehicles[l.ride];h&&(t=Math.min(h.hp,Math.round(t)),h.hp-=t,h.hp||(l.hp=0)),l.blend=0,l.hit=.28,l.last=n.time,t=Math.round(t),h||(l.hp=Math.max(0,l.hp-t)),Ye(n,"hit",e,{source:i,value:t,kind:r,head:o,x:Hr(l).x,y:bt(l)+(o?.06:-.35),z:Hr(l).z,from:Vt(l,s||c),armoured:!!l.armour||!!h}),l.hp||(n.whistle.owner===e&&(n.whistle={owner:-2,next:n.time+8}),l.mounted=!1,l.fellFromAir=l.air,l.lock=0,l.streak=0,++c.streak%3===0&&(c.strike=!0),c.streak===4&&(c.napalm=!0),l.leap=null,l.climb=null,_m(n,l,!0),l.dead=2.8,c.score++,l.ping=null,Ye(n,"down",e,{source:i,kind:r}),!n.hold&&Jr(n,i)>=(n.long?12:7)&&(n.win=i%2))}function L_(n,e){if(e.ride>=0||!e.kit||e.shield){Ye(n,"message",e.i,{text:e.ride>=0?"Exit vehicle first":e.shield?"Wait for spawn shield":"Resupply at a field kit"});return}let t=e.trap===4?qc(n,e).door:-1;if(e.trap===4&&(!(t>=0)||n.doors[t].open||n.traps.some(r=>r.door===t))){Ye(n,"message",e.i,{text:"Stand beside a closed, unrigged bunker door"});return}let i=t>=0?n.doors[t]:e;if(n.traps.some(r=>ee(r,i)<2&&Math.abs(r.y-e.y)<1.8&&r.i===e.i)){Ye(n,"message",e.i,{text:"Move farther from your other device"});return}e.blend=0,e.kit--,n.traps.push({x:i.x,z:i.z,y:t>=0?i.base+1.22:e.y,door:t,i:e.i,type:e.trap,arm:1.2,life:75}),n.traps.filter(r=>r.i===e.i).length>4&&n.traps.splice(n.traps.findIndex(r=>r.i===e.i),1),Ye(n,"message",e.i,{text:yo[e.trap]+" \xB7 Arms in 1.2s"})}function Gn(n,e){return!e.dead&&!e.shield&&n.storms.some(t=>!Fe(t.i,e.i)&&t.timer<=0&&ee(t,e)<li&&!Cn(n,e))}function Vr(n,e){return mh(n,e)||!!(e.camo||e.blend>=1)&&!(n.thermal&&n.aim&&yr(n)===1)&&!n.ir&&!e.scan&&ee(n,e)>=6}function D_(n,e){return!e.knife&&e.gun===1&&!e.special&&!e.mounted&&!e.launcher&&e.ride<0&&!e.dead&&!e.climb&&!e.leap&&!Cn(n,e)}function N_(n,e,t,i,r,s){let o=n.type==="heli",a=n.type==="tank",l=Math.cos(n.yaw),c=Math.sin(n.yaw),h=o?1.44:a?2.1:.66,d=o?1.38:a?1.42:.58,u=o?2.65:a?3.1:1.48,m=e.x-n.x,y=e.z-n.z,M=(m*l+y*c)/h,x=(t-n.y-(o?1.62:a?1.27:.72))/d,v=(y*l-m*c+(o?.34:0))/u,b=(i*l+s*c)/h,A=r/d,w=(s*l-i*c)/u,p=b*b+A*A+w*w,_=M*b+x*A+v*w,f=M*M+x*x+v*v-1,g=_*_-p*f;return g<0?1/0:(-_-Math.sqrt(g))/p}function Hr(n){return!n.lean||n.dead||n.ride>=0?n:{x:n.x+.5*n.lean*Math.cos(n.yaw),z:n.z+.5*n.lean*Math.sin(n.yaw)}}function z_(n,e,t){let i=Hr(e),r=zn(n,e,!0),s=Hr(r),o=yr(e),a=Qt[o],l=ee(i,s)||.01,c=bt(e),h=e.yaw,d=e.pitch,u=an(Vt(i,s)-h),m=Math.atan2(bt(r)-c-.13,l),y=(t.touch?.075:.019)*(e.aim?.57:1)+.19/l;if(e.camo=e.blend=0,!t.bot&&!r.dead&&!Gn(n,e)&&!Vr(e,r)&&Math.abs(u)<y&&Math.abs(m-d)<(e.air?.2:y+.018)&&yt(n,i,s,c,bt(r)-.13)&&(h+=u*.87,o!==1&&Math.abs(d-m)*l>.29&&(d=m)),e.clips[o]--,e.cd=a.cd*(e.build?.[o]&16?.84:1),e.shot=.125,e.ping=e.build?.[o]&2?null:{x:i.x,z:i.z,at:n.time},e.shield=0,e.ping&&Ro(n,e,[1,4,5,6,7,8,9].includes(o),i),o===1){let M=t.bot?t.scatter??a.spread:a.spread*(e.build?.[o]&32?.62:1)*(e.aim?.46:1)*(e.prone?.58:e.low?.8:1);h+=(Math.random()*2-1)*M,d+=(Math.random()*2-1)*M;let x=i.x,v=i.z,b=Math.sin(h),A=-Math.cos(h),w=Math.tan(d),p=Ti(n,x,c,v,b,w,A,455),_={i:e.i,x,y:c,z:v,yaw:h,pitch:d,dx:b,dz:A,dy:w,left:455,bot:!!t.bot};Ye(n,"fire",e.i,{x,y:c,z:v,X:x+b*p,Y:c+w*p,Z:v+A*p,gun:1,impacts:[]}),Mm(n,_,1/60)&&n.rounds.push(_)}else bm(n,e,t,o,i,c,h,d)}function Mm(n,e,t){let i=Math.min(e.left,850*t/Math.hypot(1,e.dy));return bm(n,n.players[e.i],e,1,e,e.y,e.yaw,Math.atan(e.dy),i)?!1:(e.x+=e.dx*i,e.z+=e.dz*i,e.y+=e.dy*i,e.left-=i,e.dy-=9.81*i/(850*850),e.left>.001)}function bm(n,e,t,i,r,s,o,a,l){let c=Qt[i],h=new Map,d,u=0,m=[],y=new Map;for(let M=0;M<(i===3?9:1);M++){let x=i===1?0:t.bot?t.scatter??c.spread:c.spread*(e.build?.[i]&32?.62:1)*(e.aim?.46:1)*(e.prone?.58:e.low?.8:1),v=i===1?o:o+(Math.random()*2-1)*x,b=i===1?a:a+(Math.random()*2-1)*x,A={},w=Math.sin(v),p=-Math.cos(v),_=Math.tan(b),f=Ti(n,r.x,s,r.z,w,_,p,i===3?34:i===1?l:250,0,A),g=null,S=!1,E=n.yeti,T=!1;if(E&&E.hp>0&&!Fe(E.owner,e.i)){let C=E.x-r.x,D=E.z-r.z,N=C*w+D*p,z=s+N*_-E.y;N>0&&N<f&&Math.abs(C*p-D*w)<1&&z>=0&&z<3.55&&(f=N,T=!0)}let R;for(let C of n.vehicles)if(C.driver<0&&!C.respawn){let D=N_(C,r,s,w,_,p);D>0&&D<f&&(f=D,R=C)}let L;for(let C of n.squad)if(!Fe(C.i,e.i)&&C.hp){let D=C.x-r.x,N=C.z-r.z,z=D*w+N*p,B=s+z*_-C.y;z>0&&z<f&&Math.abs(D*p-N*w)<.55&&B>=0&&B<1.96&&(f=z,L=C)}for(let C of n.players){if(Fe(C.i,e.i)||C.dead||C.off)continue;let N=s+_*((C.x-r.x)*w+(C.z-r.z)*p)-C.y>(C.prone?.22:C.low?.4:.85)?Hr(C):C,z=N.x-r.x,B=N.z-r.z,V=z*w+B*p,se=s+_*V-C.y;V>0&&V<f&&Math.abs(z*p-B*w)<(C.air?1.55:C.tank?1.92:C.ride>=0?.84:.5)&&se>=0&&se<(C.air?2.6:C.tank?2.7:C.ride>=0?1.95:C.prone?.62:C.low?1.02:1.95)&&(g=C,f=V,S=Math.abs(z*p-B*w)<.25&&se>(C.prone?.35:C.low?.65:1.55)&&C.ride<0&&(!t.bot||n.level===2))}if(g){let C=h.get(g)||{count:0,head:0};C.count++,C.head+=Number(S),h.set(g,C),A.kind=g.ride>=0?"vehicle":"suit",A.face=0}else if(L){let C=L,D=s+f*_-C.y>1.55&&Math.abs((C.x-r.x)*p-(C.z-r.z)*w)<.25;ai(n,C,D&&i===1?C.hp:c.power*(D?1.5:1),Ye,D),A.kind="suit",A.face=0}else R?(y.set(R,(y.get(R)||0)+c.power),A.kind="vehicle",A.face=0):T&&(u++,A.kind="ice",A.face=0);if(n.bear&&n.bear.leave>n.time){let C=n.bear,D=C.x-r.x,N=C.z-r.z,z=D*w+N*p;z>0&&z<f&&Math.abs(D*p-N*w)<1.25&&Math.abs(s+_*z-C.y-1)<1.08&&(C.leave=n.time,C.swipe=0,C.think=0,Ye(n,"message",e.i,{text:"Polar bear scared off"}))}A.kind&&m.push([r.x+f*w,s+f*_,r.z+f*p,A.kind,A.face]),M||(d={x:r.x,y:s,z:r.z,X:r.x+f*w,Y:s+f*_,Z:r.z+f*p,gun:i});for(let C of n.traps)if(!Fe(C.i,e.i)){let D=(C.x-r.x)*w+(C.z-r.z)*p;D>0&&D<f+.25&&Math.hypot(C.x-r.x-D*w,C.z-r.z-D*p,s+_*D-C.y-.13)<.46&&(C.life=0)}}if(u){let M=n.yeti;M.hp=Math.max(0,M.hp-u*c.power),M.hit=.22,Ye(n,"ice",e.i,{x:M.x,y:M.y+1.65,z:M.z}),M.hp||(M.fall=1.15,Ye(n,"slain",e.i,{x:M.x,y:M.y+.8,z:M.z}))}(i!==1||m.length)&&Ye(n,i===1?"arrival":"fire",e.i,{...d,impacts:m});for(let[M,x]of y)M.hp=Math.max(0,M.hp-x),M.hp||xo(n,M,e.i);if(i===6&&m.length){let M={x:d.X,y:d.Y,z:d.Z};_s(n,M,105,1.6,e.i,Ye),Ye(n,"burst",e.i,M);let x=v=>Math.round(68-12*Math.hypot(ee(v,M),v.y+.8-M.y));for(let v of n.players)!Fe(e.i,v.i)&&!h.has(v)&&x(v)>0&&yt(n,M,v,M.y+.1,bt(v))&&In(n,v.i,x(v),e.i,c.name);for(let v of n.squad)!Fe(v.i,e.i)&&x(v)>0&&yt(n,M,v,M.y+.1,v.y+1)&&ai(n,v,x(v),Ye)}i===7&&m.length&&!h.size&&!y.size&&["wall","sill","partition","roof","door","lintel"].includes(m[0][3])&&_s(n,{x:d.X,y:d.Y,z:d.Z},25,.35,e.i,Ye);for(let[M,{count:x,head:v}]of h)In(n,M.i,c.power*(x+.5*v)*(i===1&&e.build?.[i]&32?1.08:1),e.i,v?"Headshot":c.name,null,!!v,i===1&&v>0);return!!m.length}function U_(n,e,t){let i=e.yaw+Math.atan2(t.s||0,t.m||0),r=[0,.26,-.26,.52,-.52,.79,-.79,1.2,-1.2,1.57,-1.57,2.1,-2.1,2.62,-2.62,Math.PI];for(let s of r)for(let o=24;o>=10;o-=2){let a=e.x+Math.sin(i+s)*o,l=e.z-Math.cos(i+s)*o;if(Ot(n,a,l,1))continue;let c={x:a,z:l,y:tt(a,l,n.map),i:e.i,ride:-1};if(!n.vehicles.some(h=>!h.respawn&&Math.abs(h.y-c.y)<4&&ee(h,c)<(h.type==="heli"?4:h.type==="tank"?3.7:2))&&!(n.players.some(h=>!h.dead&&ee(c,h)<3)||n.traps.some(h=>!Fe(h.i,e.i)&&h.type!==3&&ee(c,h)<4))&&!((mo(n,c)||n.fires.some(h=>!Fe(h.i,e.i)&&Zi(h,c))||n.storms.some(h=>!Fe(h.i,e.i)&&ee(h,c)<li))&&!Cn(n,c)))return Ye(n,"blink",e.i,{x:e.x,y:e.y,z:e.z,X:a,Y:c.y,Z:l}),Object.assign(e,{x:a,z:l,y:c.y,roof:-1,slow:0,freeze:0,camo:0,blend:0,blinkAt:n.time+30,lock:0,aim:!1,cd:Math.max(.28,e.cd)}),e.i||(n.lock=null),!0}return Ye(n,"message",e.i,{text:"No clear landing \xB7 Blink saved"}),!1}function Sm(n,e,t){if(!(n.win>=0)&&(n.time+=e,!(n.time<0))){Xf(n),n.rounds=n.rounds.filter(i=>Mm(n,i,e)),n.signals=n.signals.filter(i=>i.end>n.time);for(let i of n.med)i.cool=Math.max(0,i.cool-e);for(let i of n.vehicles)i.respawn&&(i.respawn=Math.max(0,i.respawn-e))===0&&Object.assign(i,{...i.type==="heli"?{flares:1,jam:0}:{},x:i.ox,z:i.oz,y:0,hp:i.max,yaw:i.oz>0?0:Math.PI,speed:0});for(let i of n.players){if(n.win>=0)break;if(i.off)continue;let r=t[i.i]||{},s=zn(n,i);if(i.dead){if(i.dead=Math.max(0,i.dead-e),!i.dead){let M=bs(i.i),x=[[0,-8,8][i.i>>1],-37,44,-62,72].map(b=>({x:M*b,z:M*fh})),v=x.find(b=>!Ot(n,b.x,b.z,1)&&n.players.every(A=>A.dead||A.off||(Fe(A.i,i.i)?ee(b,A)>3:ee(b,A)>38&&!yt(n,b,A,1.6,bt(A)))))||x.find(b=>!Ot(n,b.x,b.z,1)&&!n.players.some(A=>!A.dead&&ee(b,A)<3))||x[0];Object.assign(i,ym(i.i,i.classId??i.gun),v,{seq:r.seq||0,score:i.score,strike:i.strike,napalm:i.napalm,blinkAt:i.blinkAt,life:i.life+1,shield:3}),n.frontier&&hh(i)}continue}for(let M of["swing","cd","shot","shield","hit","slow","scan","freeze","cool","camo","rush","armour","ir","irCool"])i[M]=Math.max(0,i[M]-e);if(i.yaw=r.yaw??i.yaw,i.pitch=Ve(r.pitch||0,-1.28,1.28),i.climb){i.blend=0,Vu(n,i,e);continue}if(r.jump&&qp(n,i,r,Ye),i.leap&&(r={...r,command:!1,skill:!1,blink:!1,mount:!1,use:!1,low:!1,prone:!1,lean:0}),r.signal){let M=_f(n,i,(x,v)=>yt(n,x,v,x.y+.42,x.y+.42),(x,v)=>tt(x,v,n.map));Ye(n,"message",i.i,{text:M?"Flare wire set \xB7 Arms in 1.4s":"Wire unavailable \xB7 Find level ground"})}if(r.slide){let M=!Gn(n,i)&&Mf(n,i,r.slide);Ye(n,"message",i.i,{text:M?"Avalanche rocket fired":"Route unavailable \xB7 Check map"})}if(r.mount&&Nf(n,i,Ye),i.mounted&&((r.blink||r.use||r.skill||r.launch||r.swap||r.select)&&Ye(n,"message",i.i,{text:"Pack cannon first"}),r={...r,m:0,s:0,lean:0,blink:!1,skill:!1,launch:!1,use:!1,swap:!1,select:0,low:!1,prone:!1}),r.blink&&i.ride<0&&n.time>=i.blinkAt&&U_(n,i,r))continue;if(r.use&&I_(n,i),i.dead||i.climb){i.blend=0;continue}if(r.patrol&&oi(r.patrol,n.span)&&!Gn(n,i)&&Bf(n,i,r.patrol,Ye),r.knife&&i.ride<0&&!i.mounted&&!i.leap&&(i.knife=!i.knife,i.launcher=!1,i.lock=i.reload=i.rush=0,i.cd=.23,i.aim=!1,i.ping=null,Ye(n,"message",i.i,{text:i.knife?"Covert \xB7 Close in from behind and press Fire":"Primary equipped"})),r.power&&i.superScope&&yr(i)===1&&(i.longZoom=!i.longZoom),r.infra&&!Gn(n,i)&&(r.zoom&&!i.knife&&yr(i)===1?i.thermal=!i.thermal:i.irCool||(i.ir=9,i.irCool=24)),(r.drop||r.burn||r.directive)&&!Gn(n,i)&&hm(n,i,r,Ye),r.salvo&&oi(r.salvo,n.span)&&n.time>=n.reloadAt[i.i]&&!Gn(n,i))if(s.dead||s.shield)Ye(n,"message",i.i,{text:"Enemy shield active \xB7 Strike saved"});else{for(let x of n.players)Fe(i.i,x.i)&&(n.reloadAt[x.i]=n.time+$p);let M=em(n,i.i,r.salvo);n.barrages.push(M),Ye(n,"barrage",i.i,{x:M.x,z:M.z})}if(r.call&&k_(n,i),r.blizzard&&i.strike&&!Gn(n,i)&&!n.storms.some(M=>Fe(M.i,i.i))&&(s.dead||s.shield?Ye(n,"message",i.i,{text:"Wait for enemy deployment shield to clear"}):(i.strike=!1,n.storms.push({i:i.i,x:s.x,z:s.z,y:tt(s.x,s.z,n.map),timer:3,pulses:0,target:s.i,life:s.life}),Ye(n,"storm",i.i))),r.skill&&F_(n,i),i.climb){i.blend=0;continue}if(r.change&&(i.trap=(i.trap+1)%yo.length,Ye(n,"message",i.i,{text:yo[i.trap]+" \xB7 "+P_[i.trap]})),r.command&&(i.trap!==5?L_(n,i):i.signalAt>n.time?Ye(n,"message",i.i,{text:"Manual flare ready in "+Math.ceil(i.signalAt-n.time)+"s"}):rm(n,i,bt,In,ai,Ye)),(r.frag||r.plastic)&&pm(n,i,r,bt,Ye),r.launch&&i.ride<0&&(i.knife=!1,i.launcher=!i.launcher,i.lock=0,i.cd=.25,i.reload=0),n.frontier){if(i.ride<0&&!i.mounted&&r.fit){Rf(i,r.fit);for(let M of[0,1,2,3,8,9])i.clips[M]=Math.min(i.clips[M],ys(i,M,Qt[M]))}!i.air&&!i.tank&&!i.mounted&&(r.swap||r.select)&&!Cf(i,r.select)&&!i.bot&&Ye(n,"message",i.i,{text:"Find that weapon at a W marker"})}else if(!i.air&&!i.tank&&(r.swap||r.select)){i.launcher=!1,i.lock=0,i.knife=!1;let M=i.special;i.special=!!(!r.select&&i.rare&&!M&&i.gun===3),i.special||(i.gun=r.select?Ve(Math.round(r.select)-1,0,3):M?0:(i.gun+1)%4),i.cd=.22,i.reload=0}let o=yr(i),a=Qt[o];i.reload?(i.reload=Math.max(0,i.reload-e),i.reload||(i.clips[o]=ys(i,o,a))):(r.reload||!i.clips[o])&&i.clips[o]<ys(i,o,a)&&(i.reload=a.load*(i.build?.[o]&8?.65:1)),i.aim=!!r.zoom&&!i.reload&&!i.knife,i.prone=i.ride===-1&&!!r.prone,i.low=i.ride===-1&&!i.prone&&!!r.low;let l=r.m||0,c=r.s||0,h=Math.max(1,Math.hypot(c,l)),d=n.vehicles[i.ride];i.silent=i.knife&&!i.scan&&!i.swing&&!i.hit&&!i.leap,D_(n,i)&&!l&&!c&&!i.shot&&!i.reload&&!i.scan&&!i.freeze&&n.time-i.last>1.6?(i.blend=Math.min(1,i.blend+e/1.25),i.blend===1&&(i.ping=null)):i.blend=0;let u=Io(n,i)*(r.bot?6.8:i.prone?1.65:i.low?3:i.knife?4.8:i.aim?4:i.rush?18:r.run?12:8.8)*(i.freeze?0:i.slow?.23:1);if(d){i.freeze&&(l=c=d.speed=0);let M=Io(n,i)*l*(i.air?26:i.tank?13:32)*(i.slow?.28:1);d.speed+=(M-d.speed)*Math.min(1,e*(i.air?3.7:i.tank?2.4:4.6)),d.yaw+=an(i.yaw-d.yaw)*Math.min(1,e*(i.tank?2.7:6));let x=Math.sin(d.yaw)*d.speed+Math.cos(d.yaw)*c*(i.air?15:i.tank?4:6),v=-Math.cos(d.yaw)*d.speed+Math.sin(d.yaw)*c*(i.air?15:i.tank?4:6);i.air?(i.y=Math.min(30,i.y+e*12),i.y>26&&(i.x=Ve(i.x+x*e,4-n.span,n.span-4),i.z=Ve(i.z+v*e,-Jn+4,Jn-4))):Wc(n,i,x*e,v*e,i.tank?2.12:.95),Object.assign(d,{x:i.x,y:i.y,z:i.z})}else{let M=i.yaw,x=e*u/h;i.leap?Zp(n,i,e,Wc,r):Wc(n,i,(Math.sin(M)*l+Math.cos(M)*c)*x,(-Math.cos(M)*l+Math.sin(M)*c)*x,.45),i.walk+=e*Math.min(1,Math.hypot(l,c))*u*1.65;for(let v of n.med)!i.leap&&!v.cool&&Math.abs(i.y-v.y)<2&&ee(v,i)<2.05&&yt(n,i,v,i.y+.9,v.y+.55)&&(i.hp<Gr||i.kit<4||i.frags<2||!i.charges&&!n.bombs.some(b=>b.i===i.i&&b.sticky))&&(i.hp=Gr,i.kit=4,i.frags=2,n.bombs.some(b=>b.i===i.i&&b.sticky)||(i.charges=1),v.cool=23,Ye(n,"message",i.i,{text:"Health and devices restored"}))}n.whistle.owner===-1&&ee(i,n.whistle)<2.3&&Math.abs(i.y-n.whistle.y)<2.5&&i.ride<0&&(n.whistle.owner=i.i,Ye(n,"message",i.i,{text:"Secret whistle found \u2022 Call the Yeti"})),n.time-i.last>13&&!n.squad.some(M=>M.healing&&M.patient===i.i)&&(i.hp=Math.min(Gr,i.hp+e*3));let m=i.ride<0?Ve(r.lean||0,-1,1):0,y=i.lean+(m-i.lean)*Math.min(1,e*15);if(Math.abs(y)<.005)i.lean=0;else{let M=Math.sign(y);i.lean=M*Ti(n,i.x,bt(i),i.z,M*Math.cos(i.yaw),0,M*Math.sin(i.yaw),Math.abs(y)*.5,.17)/.5}i.knife?(r.fire||r.seq>i.seq)&&!i.cd&&!i.freeze&&!i.leap&&Hf(n,i,r,In,Ye,ai):o===5?B_(n,i,Vf(n,i,zn(n,i,!0,!0)),r,e):(r.fire||r.seq>i.seq)&&!i.reload&&!i.cd&&i.clips[o]>0&&(i.seq=r.seq||0,z_(n,i,r))}n.win>=0||(mm(n,e,{log:Ye,damage:In,destroy:xo}),!(n.win>=0)&&(G_(n,e),O_(n,e),n.traps=n.traps.filter(i=>{if(i.arm-=e,i.life-=e,i.life<=0)return!1;let r=zn(n,i);return i.type===4||i.type===3?!0:i.arm<=0&&!r.dead&&!r.air&&!r.shield&&ee(i,r)<(i.type===1?9:3.6)&&Math.abs(i.y-r.y)<2&&yt(n,i,r,i.y+.32,bt(r))?(i.type===1?(r.scan=9,r.blend=0,In(n,r.i,12,i.i,"Tracker beacon",i)):i.type===2?(r.freeze=3,r.camo=r.blend=0,In(n,r.i,24,i.i,"Ice trap",i)):(r.slow=3.2,In(n,r.i,58,i.i,"Arc snare")),Ye(n,"pulse",i.i,{x:i.x,y:i.y,z:i.z,type:i.type}),!1):!0}),bf(n,[...n.players,...n.squad],(i,r)=>yt(n,i,r,i.y+.42,r.y+.42),i=>i.y>tt(i.x,i.z,n.map)+3||Cn(n,i),(i,r,s,o)=>i.slot==null?In(n,i.i,r,s,"Avalanche",o):ai(n,i,r,Ye),(i,r,s)=>Ye(n,i,r,{x:s.x,z:s.z})),gm(n,e,Ye),Of(n,e)))}}var vo=[{name:"Relaxed",reaction:1.05,track:.35,error:.042,floor:.62,spread:.038,burst:.18,pause:2.42,range:74},{name:"Regular",reaction:.66,track:.22,error:.024,floor:.35,spread:.021,burst:.29,pause:2.14,range:104},{name:"Veteran",reaction:.34,track:.12,error:.014,floor:.19,spread:.012,burst:.41,pause:1.94,range:145}];function wm(n){let[e,t]=n.players,i=n.time,r=ee(e,t),s=vo[n.level]||vo[0];if(t.dead||e.dead||i<0)return n.lock=null,{bot:!0,yaw:t.yaw};if(Gn(n,t))return n.lock=n.sky=n.spotted=null,{bot:!0,yaw:t.yaw,pitch:t.pitch,m:1};let o=n.fires.find(u=>u.i!==t.i&&Zi(u,t));if(o&&!Cn(n,t))return{bot:!0,yaw:t.z>o.z?Math.PI:0,m:1};let a=mo(n,t);if(a&&a.shots[0].at-i<.6+(n.level||0)*.55&&!Cn(n,t))return n.lock=null,{bot:!0,yaw:ee(t,a)<.1?t.yaw:Vt(a,t),m:1};for(let[u,m]of n.doors.entries())!m.open&&Math.abs(m.base-t.y)<1.5&&ee(m,t)<2.8&&Am(n,u,t);let l=n.squad.find(u=>u.i===0&&u.hp&&!u.air&&ee(u,t)<50&&yt(n,t,u,bt(t),u.y+1.25));if(l&&(Vr(t,e)||ee(t,l)<r||!yt(n,t,e,bt(t),bt(e)))){n.lock=null;let u=Vt(t,l),m=t.yaw+Ve(an(u-t.yaw),-.061,.061);return{bot:!0,launch:t.launcher,yaw:m,pitch:Math.atan2(l.y+1.21-bt(t),ee(t,l)),fire:Math.abs(an(m-u))<.04&&i%1.42<.21,scatter:s.error}}let c=n.yeti;if(c?.owner===0&&c.hp&&ee(t,c)<34&&yt(n,t,c,bt(t),c.y+1.6)){n.lock=null,n.spotted??(n.spotted=i);let u=t.yaw+Ve(an(Vt(t,c)-t.yaw),-.064,.064);return{bot:!0,launch:t.launcher,yaw:u,pitch:Math.atan2(c.y+1.6-bt(t),ee(t,c)),fire:i>n.spotted+s.reaction&&Math.abs(an(u-Vt(t,c)))<.12&&(i-n.spotted)%1.3<.31,scatter:s.error*1.6}}if(n.spotted=null,e.air&&r<s.range+26&&yt(n,t,e,bt(t),bt(e))){n.lock=null,n.sky??(n.sky=i);let u=t.yaw+Ve(an(Vt(t,e)-t.yaw),-.045,.045);return{bot:!0,launch:!t.launcher,yaw:u,pitch:Math.atan2(bt(e)-bt(t),r),fire:i-n.sky>s.reaction*3+.8}}if(n.sky=null,t.launcher)return{bot:!0,launch:!0,yaw:t.yaw};if(r<s.range&&!Vr(t,e)&&yt(n,t,e,bt(t),bt(e))){n.lock||(n.lock={fireAt:i+s.reaction+Math.random()*.28,sampleAt:i});let u=n.lock;if(i>=u.sampleAt){let M=s.error+s.floor/Math.max(2,r);u.yaw=Vt(t,e)+(Math.random()*2-1)*M,u.pitch=Math.atan2(bt(e)-bt(t)-(e.prone?.12:e.low?.23:.43),r)+(Math.random()*2-1)*M*.55,u.sampleAt=i+s.track,n.target={x:e.x,z:e.z},n.expire=i+15}let m=t.yaw+Ve(an(u.yaw-t.yaw),-.061,.061),y=i>=u.fireAt&&(i-u.fireAt)%s.pause<s.burst&&Math.abs(an(m-u.yaw))<.04&&!e.shield;return{bot:!0,yaw:m,pitch:u.pitch,m:r>25?1:r<7?-.5:0,s:Math.cos(i*1.8)*.6,fire:y,scatter:s.spread+.28/Math.max(2,r)}}if(n.lock=null,mh(t,e)&&!n.target)return{bot:!0,yaw:t.yaw,m:.38};if(n.hold)return ee(t,Xn)<8?{bot:!0,yaw:Vt(t,e)}:(i>=(n.think??-4)&&(n.dir=Sr(n,t,Xn),n.think=i+.16),{bot:!0,yaw:n.dir,m:1});e.ping&&i-e.ping.at<1.5&&(n.target=e.ping,n.expire=i+40);let d=n.traps.find(u=>u.i===0&&u.type===3&&u.arm<0&&ee(u,t)<90);if(d&&ee(d,t)>3?(n.target=d,n.expire=i+5):d&&(d.life=0),!n.target||ee(t,n.target)<2||i>n.expire){let u=[[0,0],[0,186],[-27,43],[-27,172],[45,135],[48,39],[0,186]],[m,y]=u[n.index||0];n.index=((n.index||0)+1)%u.length,n.target={x:m,z:y},n.expire=i+39}return i>=(n.think??-4)&&(n.dir=Sr(n,t,n.target),n.think=i+.16),{bot:!0,yaw:n.dir,m:1}}var Aa=["Rush","Rappel","Camo","Armour"],Tm=["Sprint at high speed for 7s","Rappel within 12 m of a tower, crane or bunker. Hold still in snow for 1.25s to blend in.","Blend into snow for 10s","Absorb 50% damage for 8s"];function qc(n,e){if(e.climb)return{label:(e.climb.down?"Descending":e.climb.rope?"Rappelling":"Climbing")+" \xB7 "+Math.floor(100*e.climb.elapsed/e.climb.duration)+"%"};if(e.mounted||e.leap)return{};if(e.ride>=0)return{label:e.air?"Land":"Exit"};if(e.roof<0){let i=Lf(n,e);if(i)return{pickup:i,label:i.k===10?"Fit Polar 16\xD7":"Take "+Qt[i.k].name};let r=n.doors.findIndex(o=>!o.broken&&Math.abs(e.y-o.base)<1.5&&ee(o,e)<3.3);if(r>=0)return{door:r,label:n.doors[r].open?"Close door":"Open door"};let s=n.vehicles[Xc(n,e)];if(s)return{label:br[s.type]}}if(ei(n,e)&&e.y<4)return{};let t=Gu(n,e);if(t){let i=t.n,r=n.roofs[i];return{roof:i,route:t,label:t.hatch?t.down?"Enter hatch":"Roof hatch":t.down?"Descend":r.building?"Climb roof":r.tower?"Climb sniper tower":r.crane?"Climb crane":"Climb bunker"}}return{}}function Am(n,e,t){let i=n.doors[e];if(!i.broken){if(i.open&&[...n.players,...n.vehicles,...n.squad,n.yeti].some(r=>r&&!r.dead&&!r.respawn&&Math.abs(i.base-r.y)<2.6&&Math.abs(i.x-r.x)<i.w+.6&&Math.abs(i.z-r.z)<i.d+.6)){Ye(n,"message",t.i,{text:"Doorway occupied"});return}if(i.open=!i.open,Ye(n,"door",t.i,{x:i.x,z:i.z}),!!i.open)for(let r of n.traps)r.door===e&&r.arm<=0&&!Fe(r.i,t.i)&&(In(n,t.i,70,r.i,"Door charge"),t.slow=2.4,r.life=0,Ye(n,"pulse",r.i,{x:r.x,y:r.y,z:r.z,type:r.type}))}}function xm(n,e,t){return Vc(e,Gc(n,e,t))}function F_(n,e){let t=r=>Ye(n,"message",e.i,{text:r});if(e.air){let r=n.vehicles[e.ride];if(!r.flares)return t("Flares spent \xB7 Break sight");r.flares=0,r.jam=n.time+3,r.fxX=r.x,r.fxY=r.y+1,r.fxZ=r.z,r.fxYaw=e.yaw;let s={x:e.x,y:e.y+1,z:e.z,yaw:e.yaw};Ye(n,"flares",e.i,s);for(let o of n.players)o.lockTarget===e.i&&(o.lock=0);for(let o of n.rockets)if(o.target===e.i&&o.ride===e.ride&&!o.decoy){let a=o.i%4<2?1:-1;o.decoy={x:e.x+Math.cos(e.yaw)*a*11,y:e.y-5,z:e.z+Math.sin(e.yaw)*a*11},o.life=Math.min(1.55,o.life)}return t("Flares out \xB7 Lock broken for 3s")}if(e.ride>=0)return t("Exit vehicle to use your skill");let i=e.classId??e.gun;if(i===1){if(Vc(e,Gu(n,e,!0)))return;let r=n.roofs.reduce((o,a)=>ee(a,e)<ee(o,e)?a:o),s=Math.hypot(Math.max(0,Math.abs(e.x-r.x)-(r.crane?1.5:7)),Math.max(0,Math.abs(e.z-r.z)-(r.crane?2:5.35)));return t(s<=12?"Move outside to a clear side of the "+Bu(r):"Nearest "+Bu(r)+" \xB7 "+Math.ceil(s)+" m \xB7 Get within 12 m")}else{if(e.cool)return t("Skill ready in "+Math.ceil(e.cool)+"s");i===0&&(e.rush=7),i===2&&(e.camo=10),i===3&&(e.armour=8),e.cool=23,t(Aa[i]+" active")}}function Em(n){let e=[[18,133],[-48,94],[-29,66],[3,77],[54,119],[11,151],[39,81],[-11,108]].filter(([s,o])=>!Ot(n,s,o,1.2)),[t,i]=e[Math.floor(Math.random()*e.length)],r=Math.random()<.5?-1:1;return t*=r,i*=r,{x:t,z:i,y:tt(t,i,n.map),owner:-1,next:0}}function k_(n,e){if(n.whistle.owner!==e.i)return;let t=zn(n,e);if(t.dead)return;let{x:i,z:r}=n.caves[1];n.yeti={x:i,z:r,y:tt(i,r,n.map),yaw:Vt({x:i,z:r},t),owner:e.i,target:t.i,roof:-1,walk:0,life:52,hp:120,cd:0,wake:1.6,hit:0,swing:0},n.whistle={owner:-2,next:n.time+62},n.track=0,Ye(n,"whistle",e.i)}function O_(n,e){n.whistle.owner===-2&&n.time>=n.whistle.next&&(n.whistle=Em(n));let t=n.yeti;if(!t)return;let i=n.players[t.target]||zn(n,{...t,i:t.owner});if(t.fall){(t.fall-=e)<=0&&(n.yeti=null);return}if(i.dead||(t.life-=e)<=0){Ye(n,"message",i.i,{text:"Hunt over"}),n.yeti=null;return}if(t.hit=Math.max(0,t.hit-e),t.wake=Math.max(0,t.wake-e))return;if(t.climb){Vu(n,t,e);return}t.cd=Math.max(0,t.cd-e);let r=i;if(t.roof!==i.roof){if(t.roof>=0){xm(n,t,t.roof);return}let o=n.roofs[i.roof];if(r={x:o.lx,z:o.lz},ee(t,r)<1.8&&xm(n,t,i.roof))return}if(n.time>=n.track){n.track=n.time+.13;for(let o of n.doors)!o.open&&Math.abs(o.base-t.y)<1.6&&ee(t,o)<3&&(o.open=!0);t.yaw=t.roof>=0?Vt(t,r):Sr(n,t,r)}let s=()=>ee(t,i)<3.35&&Math.abs(t.y-i.y)<2.6&&yt(n,t,i,t.y+1.42,bt(i))&&!i.air;if(t.swing)t.swing=Math.max(0,t.swing-e),t.swing||(s()&&In(n,i.i,33,t.owner,"Yeti"),t.cd=1.25);else if(s())t.cd||(t.swing=.67);else{let o=e*11.5;Wc(n,t,o*Math.sin(t.yaw),-o*Math.cos(t.yaw),.45),t.walk+=e*11}}var li=16;function Cn(n,e){return n.ceilings.some(t=>(t.k==="roof"||t.k==="vault")&&bt(e)<t.base&&Math.abs(e.x-t.x)<=t.w&&Math.abs(e.z-t.z)<=t.d)}function B_(n,e,t,i,r){let s=Hr(e),o=ee(s,t),a=Math.atan2(bt(t)-bt(e),o);e.lockTarget!==t.i&&(e.lock=0),e.lockTarget=t.i;let l=!Gn(n,e)&&t.air&&!(n.vehicles[t.ride]?.jam>n.time)&&o<195&&Math.abs(an(e.yaw-Vt(s,t)))<.18&&Math.abs(e.pitch-a)<.18&&yt(n,s,t,bt(e),bt(t));e.lock=l&&!e.reload&&!e.cd?Math.min(1,e.lock+r/(i.bot?2.3:.82)):0,e.lock===1&&i.fire&&(e.seq=i.seq||0,e.camo=e.shield=e.clips[5]=e.lock=0,e.cd=.6,e.shot=.125,n.rockets.push({i:e.i,x:s.x,z:s.z,y:bt(e),life:5,target:t.i,ride:t.ride,flight:t.flight}),Ye(n,"launch",e.i))}function G_(n,e){Gf(n,e,{damage:In,eye:bt,log:Ye,concealed:Vr,sheltered:Cn}),um(n,e,{log:Ye,damage:In,eye:bt,concealed:Vr,whiteout:Gn,sheltered:Cn,destroy:xo,maxHP:Gr}),n.barrages=n.barrages.filter(t=>{for(;t.shots[t.landed]?.at<=n.time;){let i=t.shots[t.landed++];[...n.huts,...n.halls].some(s=>!s.hp&&Math.abs(s.x-i.x)<s.w+.21&&Math.abs(s.z-i.z)<s.d+.21)&&(i.y=tt(i.x,i.z,n.map)),Ye(n,"blast",t.i,{x:i.x,y:i.y,z:i.z,round:t.landed});let r=s=>Math.max(0,Math.round(114-13*Math.hypot(ee(s,i),s.y-i.y)));for(let s of n.players)!Fe(t.i,s.i)&&r(s)&&!Cn(n,s)&&yt(n,i,s,i.y+.72,bt(s))&&In(n,s.i,r(s),t.i,"Artillery");for(let s of n.squad)!Fe(s.i,t.i)&&r(s)&&!Cn(n,s)&&yt(n,i,s,i.y+.72,s.y+1)&&ai(n,s,r(s),Ye);for(let s of n.vehicles)s.driver<0&&!s.respawn&&r(s)&&yt(n,i,s,i.y+.72,s.y+.8)&&(s.hp=Math.max(0,s.hp-r(s)),s.hp||xo(n,s,t.i));_s(n,i,80,2.6,t.i,Ye);for(let s of n.traps)ee(s,i)<5&&Math.abs(s.y-i.y)<3&&(s.life=0)}return t.landed<t.shots.length}),n.rockets=n.rockets.filter(t=>{if(t.decoy){let l=t.decoy,c=Math.hypot(ee(t,l),l.y-t.y),h=Math.min(1,e*61/Math.max(.01,c));for(let d of["x","y","z"])t[d]+=(l[d]-t[d])*h;return c<=2||(t.life-=e)<=0?(Ye(n,"burst",t.i,{x:t.x,y:t.y,z:t.z}),!1):!0}let i=n.vehicles[t.ride],r=t.target>=100?{...i,air:!!i?.patrol,ride:t.ride,flight:i?.patrol?.since}:n.players[t.target??1-t.i],s=Math.hypot(ee(t,r),bt(r)-t.y),o=Math.min(1,e*61/Math.max(s,.01)),a={x:t.x+(r.x-t.x)*o,y:t.y+(bt(r)-t.y)*o,z:t.z+(r.z-t.z)*o};return!r.air||t.ride!==r.ride||t.flight!==r.flight||(t.life-=e)<=0||!yt(n,t,a,t.y,a.y)?(Ye(n,"burst",t.i,{x:t.x,y:t.y,z:t.z}),!1):(Object.assign(t,a),s<=2?(t.target>=100?(i.hp=Math.max(0,i.hp-Qt[5].power),Ye(n,"burst",t.i,a),i.hp||xo(n,i,t.i)):In(n,r.i,Qt[5].power,t.i,Qt[5].name),!1):!0)}),n.storms=n.storms.filter(t=>{if(t.timer-=e,sm(n,t,e,Cn),t.pulses<4&&t.timer<=-1.15*t.pulses){t.pulses++;for(let i of n.players)!Fe(i.i,t.i)&&!i.dead&&!i.shield&&ee(t,i)<li&&!Cn(n,i)&&(i.slow=.32,i.lock=0,In(n,i.i,32,t.i,"Blizzard strike"))}return t.timer>-4})}function Cm(){let n,e,t,i=0,r=new Uint8Array(512);return(s,o)=>{if(e!==o&&(n?.disconnect(),t?.disconnect(),t=n=null,e=o,i=0,s&&o))try{n=s.createMediaStreamSource(o),t=s.createAnalyser(),t.fftSize=r.length,n.connect(t)}catch{t=null}if(!t)return 0;t.getByteTimeDomainData(r);let a=0;for(let l of r)a+=(l-128)**2;return i=Math.min(1,Math.max(i*.82,(Math.sqrt(a/r.length)-.55)/10)),i}}function Rm(){let n=[Cm(),Cm()],e=0;return(t,i,r)=>{if(i&&r<e)return;e=r+64;let s=i?.voice,o=document.getElementById("mic"),a=document.getElementById("levels"),l=s?.state||"Mic off";o.textContent!==l&&(o.textContent=l),o.classList.toggle("talking",l==="Voice live"),o.classList.toggle("blocked",l==="Enable audio"||l==="Join voice"),a.hidden=!s?.local;for(let c=0;c<2;c++){let h=n[c](t,c?s?.other:s?.local);a.children[c].style.setProperty("--signal",Math.round(100*h)+"%")}}}function Pm(){let n=null,e=1,t=[];return(i,r,s)=>{for(;t.length&&i-t[0].at>=10;)t.shift();if(s.dead||s.ride>=0||s.climb)n=null;else if(!n||s.life!==n.life||ee(s,n)>4||Math.abs(s.y-n.y)>1.35)n={x:s.x,y:s.y,z:s.z,life:s.life};else{let o=ee(n,s);for(;o>=.85;){let a=(s.x-n.x)/o,l=(s.z-n.z)/o;n.x+=a*.85,n.z+=l*.85,n.y+=(s.y-n.y)*.85/o,t.push({x:n.x-l*.14*e,z:n.z+a*.14*e,y:n.y,yaw:Math.atan2(a,-l),at:i,roof:s.roof>=0}),e=-e,o-=.85,t.length>128&&t.shift()}}return r.ir&&!r.dead?t.filter(o=>Math.hypot(o.y-r.y,ee(r,o))<36):[]}}function Im(n,e){return n.i%2!==e%2&&n.type===3&&n.arm<=0&&-n.arm%3<1.6}var Lm={name:"ECDSA",namedCurve:"P-256"},Dm={name:"ECDSA",hash:"SHA-256"},Hu=n=>new TextEncoder().encode(n),ds=n=>btoa(String.fromCharCode(...new Uint8Array(n))).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,""),Wu=n=>Uint8Array.from(atob(n.replace(/-/g,"+").replace(/_/g,"/")),e=>e.charCodeAt(0)),V_=n=>crypto.getRandomValues(new Uint8Array(n));async function H_(n,e){let t=await crypto.subtle.importKey("raw",Hu(n),"PBKDF2",!1,["deriveKey"]);return crypto.subtle.deriveKey({name:"PBKDF2",hash:"SHA-256",iterations:6e5,salt:e},t,{name:"AES-GCM",length:256},!1,["encrypt","decrypt"])}async function Nm(n){let e=new Uint8Array(await crypto.subtle.digest("SHA-256",Hu("classic-room-1/"+n))),t=i=>Array.from(i,r=>r.toString(16).padStart(2,"0")).join("");return{pub:n,id:"wo-club-"+t(e.slice(0,16)),proof:t(e.slice(16))}}async function zm(n,e){let t=Wu(n);if(t.length!==140||!/^\d{4}$/.test(e))throw Error("Invalid card or PIN");let i=await H_(e,t.slice(0,16)),r=new Uint8Array(await crypto.subtle.decrypt({name:"AES-GCM",iv:t.slice(16,28)},i,t.slice(28))),s={kty:"EC",crv:"P-256",x:ds(r.slice(0,32)),y:ds(r.slice(32,64)),d:ds(r.slice(64))},o=await crypto.subtle.importKey("jwk",s,Lm,!1,["sign"]);return{...await Nm(ds(r.slice(0,64))),signer:o}}async function Um(n){let e=Wu(n);if(e.length!==64||ds(e)!==n)throw Error("Invalid guest card");let t=await crypto.subtle.importKey("raw",new Uint8Array([4,...e]),Lm,!1,["verify"]);return{...await Nm(n),verifier:t}}var Fm=(n,e,t)=>Hu((t==="last-stand"?"whiteout-basin-1/":"whiteout-lobby-1/")+n+"/"+e),km={secure:!0,config:{iceServers:[{urls:"stun:stun.l.google.com:19302"},{urls:"stun:stun.cloudflare.com:3478"}]}};function Om(n,e,t,i="whiteout"){let r,s=!1,o,a;function l(){clearTimeout(o),clearTimeout(a);let h=r;r=null,h?.destroy()}function c(){if(s)return;let h,d=u=>{s||r!==h||(l(),t(u?.type==="unavailable-id"?"Room in use. Close the other host tab. Retrying\u2026":"Restoring friend link\u2026"),o=setTimeout(c,3800))};try{h=r=new Peer(n.id,km)}catch{t("Room unavailable. Reopen in Safari.");return}a=setTimeout(d,15e3),h.on("open",()=>{h===r&&(clearTimeout(a),t("Friend link active"))}),h.on("error",u=>{(!h.open||h.disconnected||u.type==="unavailable-id")&&d(u)}),h.on("close",d),h.on("disconnected",d),h.on("connection",u=>{if(h!==r||u.metadata?.proof!==n.proof||!/^[\w-]{22}$/.test(u.metadata?.nonce||""))return u.close();let m=setTimeout(()=>u.close(),12e3);u.on("close",()=>clearTimeout(m)),u.on("error",()=>u.close()),u.on("open",async()=>{try{let y=ds(await crypto.subtle.sign(Dm,n.signer,Fm(u.metadata.nonce,e,i)));r===h&&u.open&&u.send({key:e,signature:y,mode:i})}catch{u.close()}})})}return c(),()=>{s=!0,l()}}function Bm(n,e,t){let i,r=!1,s,o;function a(){clearTimeout(s),clearTimeout(o);let h=i;i=null,h?.destroy()}function l(){r=!0,a()}function c(){if(r)return;let h,d=ds(V_(16)),u=m=>{r||h!==i||(a(),e(m?.type==="peer-unavailable"?"Waiting for the host to open the lobby\u2026":"Looking for the room again\u2026"),s=setTimeout(c,5500))};try{h=i=new Peer(void 0,km)}catch{e("Connection unavailable. Reopen in Safari.");return}o=setTimeout(u,16e3),h.on("error",u),h.on("close",u),h.on("disconnected",u),h.on("open",()=>{if(h!==i)return;let m;try{m=h.connect(n.id,{serialization:"json",reliable:!0,metadata:{nonce:d,proof:n.proof}})}catch{return u()}if(!m)return u();m.on("error",u),m.on("close",u),m.on("data",async y=>{if(h===i)try{if(!/^[a-f0-9]{32}$/.test(y?.key)||!/^[\w-]{86}$/.test(y.signature))return u();let M=y.mode??"whiteout";if(M!=="whiteout"&&M!=="last-stand")return u();let x=await crypto.subtle.verify(Dm,n.verifier,Wu(y.signature),Fm(d,y.key,M));if(h!==i)return;if(!x)return u();l(),t(y.key,M)}catch{u()}})})}return c(),l}var Gm=(function(){var n=function(b,A){var w=236,p=17,_=b,f=t[A],g=null,S=0,E=null,T=[],R={},L=function(W,J){S=_*4+17,g=(function(Z){for(var q=new Array(Z),Q=0;Q<Z;Q+=1){q[Q]=new Array(Z);for(var we=0;we<Z;we+=1)q[Q][we]=null}return q})(S),C(0,0),C(S-7,0),C(0,S-7),z(),N(),V(W,J),_>=7&&B(W),E==null&&(E=De(_,f,T)),se(E,J)},C=function(W,J){for(var Z=-1;Z<=7;Z+=1)if(!(W+Z<=-1||S<=W+Z))for(var q=-1;q<=7;q+=1)J+q<=-1||S<=J+q||(0<=Z&&Z<=6&&(q==0||q==6)||0<=q&&q<=6&&(Z==0||Z==6)||2<=Z&&Z<=4&&2<=q&&q<=4?g[W+Z][J+q]=!0:g[W+Z][J+q]=!1)},D=function(){for(var W=0,J=0,Z=0;Z<8;Z+=1){L(!0,Z);var q=r.getLostPoint(R);(Z==0||W>q)&&(W=q,J=Z)}return J},N=function(){for(var W=8;W<S-8;W+=1)g[W][6]==null&&(g[W][6]=W%2==0);for(var J=8;J<S-8;J+=1)g[6][J]==null&&(g[6][J]=J%2==0)},z=function(){for(var W=r.getPatternPosition(_),J=0;J<W.length;J+=1)for(var Z=0;Z<W.length;Z+=1){var q=W[J],Q=W[Z];if(g[q][Q]==null)for(var we=-2;we<=2;we+=1)for(var ye=-2;ye<=2;ye+=1)we==-2||we==2||ye==-2||ye==2||we==0&&ye==0?g[q+we][Q+ye]=!0:g[q+we][Q+ye]=!1}},B=function(W){for(var J=r.getBCHTypeNumber(_),Z=0;Z<18;Z+=1){var q=!W&&(J>>Z&1)==1;g[Math.floor(Z/3)][Z%3+S-8-3]=q}for(var Z=0;Z<18;Z+=1){var q=!W&&(J>>Z&1)==1;g[Z%3+S-8-3][Math.floor(Z/3)]=q}},V=function(W,J){for(var Z=f<<3|J,q=r.getBCHTypeInfo(Z),Q=0;Q<15;Q+=1){var we=!W&&(q>>Q&1)==1;Q<6?g[Q][8]=we:Q<8?g[Q+1][8]=we:g[S-15+Q][8]=we}for(var Q=0;Q<15;Q+=1){var we=!W&&(q>>Q&1)==1;Q<8?g[8][S-Q-1]=we:Q<9?g[8][15-Q-1+1]=we:g[8][15-Q-1]=we}g[S-8][8]=!W},se=function(W,J){for(var Z=-1,q=S-1,Q=7,we=0,ye=r.getMaskFunction(J),O=S-1;O>0;O-=2)for(O==6&&(O-=1);;){for(var j=0;j<2;j+=1)if(g[q][O-j]==null){var ue=!1;we<W.length&&(ue=(W[we]>>>Q&1)==1);var xe=ye(q,O-j);xe&&(ue=!ue),g[q][O-j]=ue,Q-=1,Q==-1&&(we+=1,Q=7)}if(q+=Z,q<0||S<=q){q-=Z,Z=-Z;break}}},he=function(W,J){for(var Z=0,q=0,Q=0,we=new Array(J.length),ye=new Array(J.length),O=0;O<J.length;O+=1){var j=J[O].dataCount,ue=J[O].totalCount-j;q=Math.max(q,j),Q=Math.max(Q,ue),we[O]=new Array(j);for(var xe=0;xe<we[O].length;xe+=1)we[O][xe]=255&W.getBuffer()[xe+Z];Z+=j;var We=r.getErrorCorrectPolynomial(ue),wt=o(we[O],We.getLength()-1),zt=wt.mod(We);ye[O]=new Array(We.getLength()-1);for(var xe=0;xe<ye[O].length;xe+=1){var st=xe+zt.getLength()-ye[O].length;ye[O][xe]=st>=0?zt.getAt(st):0}}for(var Wt=0,xe=0;xe<J.length;xe+=1)Wt+=J[xe].totalCount;for(var re=new Array(Wt),He=0,xe=0;xe<q;xe+=1)for(var O=0;O<J.length;O+=1)xe<we[O].length&&(re[He]=we[O][xe],He+=1);for(var xe=0;xe<Q;xe+=1)for(var O=0;O<J.length;O+=1)xe<ye[O].length&&(re[He]=ye[O][xe],He+=1);return re},De=function(W,J,Z){for(var q=a.getRSBlocks(W,J),Q=l(),we=0;we<Z.length;we+=1){var ye=Z[we];Q.put(ye.getMode(),4),Q.put(ye.getLength(),r.getLengthInBits(ye.getMode(),W)),ye.write(Q)}for(var O=0,we=0;we<q.length;we+=1)O+=q[we].dataCount;if(Q.getLengthInBits()>O*8)throw"code length overflow. ("+Q.getLengthInBits()+">"+O*8+")";for(Q.getLengthInBits()+4<=O*8&&Q.put(0,4);Q.getLengthInBits()%8!=0;)Q.putBit(!1);for(;!(Q.getLengthInBits()>=O*8||(Q.put(w,8),Q.getLengthInBits()>=O*8));)Q.put(p,8);return he(Q,q)};R.addData=function(W,J){J=J||"Byte";var Z=null;switch(J){case"Numeric":Z=c(W);break;case"Alphanumeric":Z=h(W);break;case"Byte":Z=d(W);break;case"Kanji":Z=u(W);break;default:throw"mode:"+J}T.push(Z),E=null},R.isDark=function(W,J){if(W<0||S<=W||J<0||S<=J)throw W+","+J;return g[W][J]},R.getModuleCount=function(){return S},R.make=function(){if(_<1){for(var W=1;W<40;W++){for(var J=a.getRSBlocks(W,f),Z=l(),q=0;q<T.length;q++){var Q=T[q];Z.put(Q.getMode(),4),Z.put(Q.getLength(),r.getLengthInBits(Q.getMode(),W)),Q.write(Z)}for(var we=0,q=0;q<J.length;q++)we+=J[q].dataCount;if(Z.getLengthInBits()<=we*8)break}_=W}L(!1,D())},R.createTableTag=function(W,J){W=W||2,J=typeof J>"u"?W*4:J;var Z="";Z+='<table style="',Z+=" border-width: 0px; border-style: none;",Z+=" border-collapse: collapse;",Z+=" padding: 0px; margin: "+J+"px;",Z+='">',Z+="<tbody>";for(var q=0;q<R.getModuleCount();q+=1){Z+="<tr>";for(var Q=0;Q<R.getModuleCount();Q+=1)Z+='<td style="',Z+=" border-width: 0px; border-style: none;",Z+=" border-collapse: collapse;",Z+=" padding: 0px; margin: 0px;",Z+=" width: "+W+"px;",Z+=" height: "+W+"px;",Z+=" background-color: ",Z+=R.isDark(q,Q)?"#000000":"#ffffff",Z+=";",Z+='"/>';Z+="</tr>"}return Z+="</tbody>",Z+="</table>",Z},R.createSvgTag=function(W,J,Z,q){var Q={};typeof arguments[0]=="object"&&(Q=arguments[0],W=Q.cellSize,J=Q.margin,Z=Q.alt,q=Q.title),W=W||2,J=typeof J>"u"?W*4:J,Z=typeof Z=="string"?{text:Z}:Z||{},Z.text=Z.text||null,Z.id=Z.text?Z.id||"qrcode-description":null,q=typeof q=="string"?{text:q}:q||{},q.text=q.text||null,q.id=q.text?q.id||"qrcode-title":null;var we=R.getModuleCount()*W+J*2,ye,O,j,ue,xe="",We;for(We="l"+W+",0 0,"+W+" -"+W+",0 0,-"+W+"z ",xe+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',xe+=Q.scalable?"":' width="'+we+'px" height="'+we+'px"',xe+=' viewBox="0 0 '+we+" "+we+'" ',xe+=' preserveAspectRatio="xMinYMin meet"',xe+=q.text||Z.text?' role="img" aria-labelledby="'+Oe([q.id,Z.id].join(" ").trim())+'"':"",xe+=">",xe+=q.text?'<title id="'+Oe(q.id)+'">'+Oe(q.text)+"</title>":"",xe+=Z.text?'<description id="'+Oe(Z.id)+'">'+Oe(Z.text)+"</description>":"",xe+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',xe+='<path d="',j=0;j<R.getModuleCount();j+=1)for(ue=j*W+J,ye=0;ye<R.getModuleCount();ye+=1)R.isDark(j,ye)&&(O=ye*W+J,xe+="M"+O+","+ue+We);return xe+='" stroke="transparent" fill="black"/>',xe+="</svg>",xe},R.createDataURL=function(W,J){W=W||2,J=typeof J>"u"?W*4:J;var Z=R.getModuleCount()*W+J*2,q=J,Q=Z-J;return v(Z,Z,function(we,ye){if(q<=we&&we<Q&&q<=ye&&ye<Q){var O=Math.floor((we-q)/W),j=Math.floor((ye-q)/W);return R.isDark(j,O)?0:1}else return 1})},R.createImgTag=function(W,J,Z){W=W||2,J=typeof J>"u"?W*4:J;var q=R.getModuleCount()*W+J*2,Q="";return Q+="<img",Q+=' src="',Q+=R.createDataURL(W,J),Q+='"',Q+=' width="',Q+=q,Q+='"',Q+=' height="',Q+=q,Q+='"',Z&&(Q+=' alt="',Q+=Oe(Z),Q+='"'),Q+="/>",Q};var Oe=function(W){for(var J="",Z=0;Z<W.length;Z+=1){var q=W.charAt(Z);switch(q){case"<":J+="&lt;";break;case">":J+="&gt;";break;case"&":J+="&amp;";break;case'"':J+="&quot;";break;default:J+=q;break}}return J},ae=function(W){var J=1;W=typeof W>"u"?J*2:W;var Z=R.getModuleCount()*J+W*2,q=W,Q=Z-W,we,ye,O,j,ue,xe={"\u2588\u2588":"\u2588","\u2588 ":"\u2580"," \u2588":"\u2584","  ":" "},We={"\u2588\u2588":"\u2580","\u2588 ":"\u2580"," \u2588":" ","  ":" "},wt="";for(we=0;we<Z;we+=2){for(O=Math.floor((we-q)/J),j=Math.floor((we+1-q)/J),ye=0;ye<Z;ye+=1)ue="\u2588",q<=ye&&ye<Q&&q<=we&&we<Q&&R.isDark(O,Math.floor((ye-q)/J))&&(ue=" "),q<=ye&&ye<Q&&q<=we+1&&we+1<Q&&R.isDark(j,Math.floor((ye-q)/J))?ue+=" ":ue+="\u2588",wt+=W<1&&we+1>=Q?We[ue]:xe[ue];wt+=`
`}return Z%2&&W>0?wt.substring(0,wt.length-Z-1)+Array(Z+1).join("\u2580"):wt.substring(0,wt.length-1)};return R.createASCII=function(W,J){if(W=W||1,W<2)return ae(J);W-=1,J=typeof J>"u"?W*2:J;var Z=R.getModuleCount()*W+J*2,q=J,Q=Z-J,we,ye,O,j,ue=Array(W+1).join("\u2588\u2588"),xe=Array(W+1).join("  "),We="",wt="";for(we=0;we<Z;we+=1){for(O=Math.floor((we-q)/W),wt="",ye=0;ye<Z;ye+=1)j=1,q<=ye&&ye<Q&&q<=we&&we<Q&&R.isDark(O,Math.floor((ye-q)/W))&&(j=0),wt+=j?ue:xe;for(O=0;O<W;O+=1)We+=wt+`
`}return We.substring(0,We.length-1)},R.renderTo2dContext=function(W,J){J=J||2;for(var Z=R.getModuleCount(),q=0;q<Z;q++)for(var Q=0;Q<Z;Q++)W.fillStyle=R.isDark(q,Q)?"black":"white",W.fillRect(q*J,Q*J,J,J)},R};n.stringToBytesFuncs={default:function(b){for(var A=[],w=0;w<b.length;w+=1){var p=b.charCodeAt(w);A.push(p&255)}return A}},n.stringToBytes=n.stringToBytesFuncs.default,n.createStringToBytes=function(b,A){var w=(function(){for(var _=M(b),f=function(){var N=_.read();if(N==-1)throw"eof";return N},g=0,S={};;){var E=_.read();if(E==-1)break;var T=f(),R=f(),L=f(),C=String.fromCharCode(E<<8|T),D=R<<8|L;S[C]=D,g+=1}if(g!=A)throw g+" != "+A;return S})(),p=63;return function(_){for(var f=[],g=0;g<_.length;g+=1){var S=_.charCodeAt(g);if(S<128)f.push(S);else{var E=w[_.charAt(g)];typeof E=="number"?(E&255)==E?f.push(E):(f.push(E>>>8),f.push(E&255)):f.push(p)}}return f}};var e={MODE_NUMBER:1,MODE_ALPHA_NUM:2,MODE_8BIT_BYTE:4,MODE_KANJI:8},t={L:1,M:0,Q:3,H:2},i={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7},r=(function(){var b=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],A=1335,w=7973,p=21522,_={},f=function(g){for(var S=0;g!=0;)S+=1,g>>>=1;return S};return _.getBCHTypeInfo=function(g){for(var S=g<<10;f(S)-f(A)>=0;)S^=A<<f(S)-f(A);return(g<<10|S)^p},_.getBCHTypeNumber=function(g){for(var S=g<<12;f(S)-f(w)>=0;)S^=w<<f(S)-f(w);return g<<12|S},_.getPatternPosition=function(g){return b[g-1]},_.getMaskFunction=function(g){switch(g){case i.PATTERN000:return function(S,E){return(S+E)%2==0};case i.PATTERN001:return function(S,E){return S%2==0};case i.PATTERN010:return function(S,E){return E%3==0};case i.PATTERN011:return function(S,E){return(S+E)%3==0};case i.PATTERN100:return function(S,E){return(Math.floor(S/2)+Math.floor(E/3))%2==0};case i.PATTERN101:return function(S,E){return S*E%2+S*E%3==0};case i.PATTERN110:return function(S,E){return(S*E%2+S*E%3)%2==0};case i.PATTERN111:return function(S,E){return(S*E%3+(S+E)%2)%2==0};default:throw"bad maskPattern:"+g}},_.getErrorCorrectPolynomial=function(g){for(var S=o([1],0),E=0;E<g;E+=1)S=S.multiply(o([1,s.gexp(E)],0));return S},_.getLengthInBits=function(g,S){if(1<=S&&S<10)switch(g){case e.MODE_NUMBER:return 10;case e.MODE_ALPHA_NUM:return 9;case e.MODE_8BIT_BYTE:return 8;case e.MODE_KANJI:return 8;default:throw"mode:"+g}else if(S<27)switch(g){case e.MODE_NUMBER:return 12;case e.MODE_ALPHA_NUM:return 11;case e.MODE_8BIT_BYTE:return 16;case e.MODE_KANJI:return 10;default:throw"mode:"+g}else if(S<41)switch(g){case e.MODE_NUMBER:return 14;case e.MODE_ALPHA_NUM:return 13;case e.MODE_8BIT_BYTE:return 16;case e.MODE_KANJI:return 12;default:throw"mode:"+g}else throw"type:"+S},_.getLostPoint=function(g){for(var S=g.getModuleCount(),E=0,T=0;T<S;T+=1)for(var R=0;R<S;R+=1){for(var L=0,C=g.isDark(T,R),D=-1;D<=1;D+=1)if(!(T+D<0||S<=T+D))for(var N=-1;N<=1;N+=1)R+N<0||S<=R+N||D==0&&N==0||C==g.isDark(T+D,R+N)&&(L+=1);L>5&&(E+=3+L-5)}for(var T=0;T<S-1;T+=1)for(var R=0;R<S-1;R+=1){var z=0;g.isDark(T,R)&&(z+=1),g.isDark(T+1,R)&&(z+=1),g.isDark(T,R+1)&&(z+=1),g.isDark(T+1,R+1)&&(z+=1),(z==0||z==4)&&(E+=3)}for(var T=0;T<S;T+=1)for(var R=0;R<S-6;R+=1)g.isDark(T,R)&&!g.isDark(T,R+1)&&g.isDark(T,R+2)&&g.isDark(T,R+3)&&g.isDark(T,R+4)&&!g.isDark(T,R+5)&&g.isDark(T,R+6)&&(E+=40);for(var R=0;R<S;R+=1)for(var T=0;T<S-6;T+=1)g.isDark(T,R)&&!g.isDark(T+1,R)&&g.isDark(T+2,R)&&g.isDark(T+3,R)&&g.isDark(T+4,R)&&!g.isDark(T+5,R)&&g.isDark(T+6,R)&&(E+=40);for(var B=0,R=0;R<S;R+=1)for(var T=0;T<S;T+=1)g.isDark(T,R)&&(B+=1);var V=Math.abs(100*B/S/S-50)/5;return E+=V*10,E},_})(),s=(function(){for(var b=new Array(256),A=new Array(256),w=0;w<8;w+=1)b[w]=1<<w;for(var w=8;w<256;w+=1)b[w]=b[w-4]^b[w-5]^b[w-6]^b[w-8];for(var w=0;w<255;w+=1)A[b[w]]=w;var p={};return p.glog=function(_){if(_<1)throw"glog("+_+")";return A[_]},p.gexp=function(_){for(;_<0;)_+=255;for(;_>=256;)_-=255;return b[_]},p})();function o(b,A){if(typeof b.length>"u")throw b.length+"/"+A;var w=(function(){for(var _=0;_<b.length&&b[_]==0;)_+=1;for(var f=new Array(b.length-_+A),g=0;g<b.length-_;g+=1)f[g]=b[g+_];return f})(),p={};return p.getAt=function(_){return w[_]},p.getLength=function(){return w.length},p.multiply=function(_){for(var f=new Array(p.getLength()+_.getLength()-1),g=0;g<p.getLength();g+=1)for(var S=0;S<_.getLength();S+=1)f[g+S]^=s.gexp(s.glog(p.getAt(g))+s.glog(_.getAt(S)));return o(f,0)},p.mod=function(_){if(p.getLength()-_.getLength()<0)return p;for(var f=s.glog(p.getAt(0))-s.glog(_.getAt(0)),g=new Array(p.getLength()),S=0;S<p.getLength();S+=1)g[S]=p.getAt(S);for(var S=0;S<_.getLength();S+=1)g[S]^=s.gexp(s.glog(_.getAt(S))+f);return o(g,0).mod(_)},p}var a=(function(){var b=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],A=function(_,f){var g={};return g.totalCount=_,g.dataCount=f,g},w={},p=function(_,f){switch(f){case t.L:return b[(_-1)*4+0];case t.M:return b[(_-1)*4+1];case t.Q:return b[(_-1)*4+2];case t.H:return b[(_-1)*4+3];default:return}};return w.getRSBlocks=function(_,f){var g=p(_,f);if(typeof g>"u")throw"bad rs block @ typeNumber:"+_+"/errorCorrectionLevel:"+f;for(var S=g.length/3,E=[],T=0;T<S;T+=1)for(var R=g[T*3+0],L=g[T*3+1],C=g[T*3+2],D=0;D<R;D+=1)E.push(A(L,C));return E},w})(),l=function(){var b=[],A=0,w={};return w.getBuffer=function(){return b},w.getAt=function(p){var _=Math.floor(p/8);return(b[_]>>>7-p%8&1)==1},w.put=function(p,_){for(var f=0;f<_;f+=1)w.putBit((p>>>_-f-1&1)==1)},w.getLengthInBits=function(){return A},w.putBit=function(p){var _=Math.floor(A/8);b.length<=_&&b.push(0),p&&(b[_]|=128>>>A%8),A+=1},w},c=function(b){var A=e.MODE_NUMBER,w=b,p={};p.getMode=function(){return A},p.getLength=function(g){return w.length},p.write=function(g){for(var S=w,E=0;E+2<S.length;)g.put(_(S.substring(E,E+3)),10),E+=3;E<S.length&&(S.length-E==1?g.put(_(S.substring(E,E+1)),4):S.length-E==2&&g.put(_(S.substring(E,E+2)),7))};var _=function(g){for(var S=0,E=0;E<g.length;E+=1)S=S*10+f(g.charAt(E));return S},f=function(g){if("0"<=g&&g<="9")return g.charCodeAt(0)-48;throw"illegal char :"+g};return p},h=function(b){var A=e.MODE_ALPHA_NUM,w=b,p={};p.getMode=function(){return A},p.getLength=function(f){return w.length},p.write=function(f){for(var g=w,S=0;S+1<g.length;)f.put(_(g.charAt(S))*45+_(g.charAt(S+1)),11),S+=2;S<g.length&&f.put(_(g.charAt(S)),6)};var _=function(f){if("0"<=f&&f<="9")return f.charCodeAt(0)-48;if("A"<=f&&f<="Z")return f.charCodeAt(0)-65+10;switch(f){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+f}};return p},d=function(b){var A=e.MODE_8BIT_BYTE,w=b,p=n.stringToBytes(b),_={};return _.getMode=function(){return A},_.getLength=function(f){return p.length},_.write=function(f){for(var g=0;g<p.length;g+=1)f.put(p[g],8)},_},u=function(b){var A=e.MODE_KANJI,w=b,p=n.stringToBytesFuncs.SJIS;if(!p)throw"sjis not supported.";(function(g,S){var E=p(g);if(E.length!=2||(E[0]<<8|E[1])!=S)throw"sjis not supported."})("\u53CB",38726);var _=p(b),f={};return f.getMode=function(){return A},f.getLength=function(g){return~~(_.length/2)},f.write=function(g){for(var S=_,E=0;E+1<S.length;){var T=(255&S[E])<<8|255&S[E+1];if(33088<=T&&T<=40956)T-=33088;else if(57408<=T&&T<=60351)T-=49472;else throw"illegal char at "+(E+1)+"/"+T;T=(T>>>8&255)*192+(T&255),g.put(T,13),E+=2}if(E<S.length)throw"illegal char at "+(E+1)},f},m=function(){var b=[],A={};return A.writeByte=function(w){b.push(w&255)},A.writeShort=function(w){A.writeByte(w),A.writeByte(w>>>8)},A.writeBytes=function(w,p,_){p=p||0,_=_||w.length;for(var f=0;f<_;f+=1)A.writeByte(w[f+p])},A.writeString=function(w){for(var p=0;p<w.length;p+=1)A.writeByte(w.charCodeAt(p))},A.toByteArray=function(){return b},A.toString=function(){var w="";w+="[";for(var p=0;p<b.length;p+=1)p>0&&(w+=","),w+=b[p];return w+="]",w},A},y=function(){var b=0,A=0,w=0,p="",_={},f=function(S){p+=String.fromCharCode(g(S&63))},g=function(S){if(!(S<0)){if(S<26)return 65+S;if(S<52)return 97+(S-26);if(S<62)return 48+(S-52);if(S==62)return 43;if(S==63)return 47}throw"n:"+S};return _.writeByte=function(S){for(b=b<<8|S&255,A+=8,w+=1;A>=6;)f(b>>>A-6),A-=6},_.flush=function(){if(A>0&&(f(b<<6-A),b=0,A=0),w%3!=0)for(var S=3-w%3,E=0;E<S;E+=1)p+="="},_.toString=function(){return p},_},M=function(b){var A=b,w=0,p=0,_=0,f={};f.read=function(){for(;_<8;){if(w>=A.length){if(_==0)return-1;throw"unexpected end of file./"+_}var S=A.charAt(w);if(w+=1,S=="=")return _=0,-1;if(S.match(/^\s$/))continue;p=p<<6|g(S.charCodeAt(0)),_+=6}var E=p>>>_-8&255;return _-=8,E};var g=function(S){if(65<=S&&S<=90)return S-65;if(97<=S&&S<=122)return S-97+26;if(48<=S&&S<=57)return S-48+52;if(S==43)return 62;if(S==47)return 63;throw"c:"+S};return f},x=function(b,A){var w=b,p=A,_=new Array(b*A),f={};f.setPixel=function(T,R,L){_[R*w+T]=L},f.write=function(T){T.writeString("GIF87a"),T.writeShort(w),T.writeShort(p),T.writeByte(128),T.writeByte(0),T.writeByte(0),T.writeByte(0),T.writeByte(0),T.writeByte(0),T.writeByte(255),T.writeByte(255),T.writeByte(255),T.writeString(","),T.writeShort(0),T.writeShort(0),T.writeShort(w),T.writeShort(p),T.writeByte(0);var R=2,L=S(R);T.writeByte(R);for(var C=0;L.length-C>255;)T.writeByte(255),T.writeBytes(L,C,255),C+=255;T.writeByte(L.length-C),T.writeBytes(L,C,L.length-C),T.writeByte(0),T.writeString(";")};var g=function(T){var R=T,L=0,C=0,D={};return D.write=function(N,z){if(N>>>z)throw"length over";for(;L+z>=8;)R.writeByte(255&(N<<L|C)),z-=8-L,N>>>=8-L,C=0,L=0;C=N<<L|C,L=L+z},D.flush=function(){L>0&&R.writeByte(C)},D},S=function(T){for(var R=1<<T,L=(1<<T)+1,C=T+1,D=E(),N=0;N<R;N+=1)D.add(String.fromCharCode(N));D.add(String.fromCharCode(R)),D.add(String.fromCharCode(L));var z=m(),B=g(z);B.write(R,C);var V=0,se=String.fromCharCode(_[V]);for(V+=1;V<_.length;){var he=String.fromCharCode(_[V]);V+=1,D.contains(se+he)?se=se+he:(B.write(D.indexOf(se),C),D.size()<4095&&(D.size()==1<<C&&(C+=1),D.add(se+he)),se=he)}return B.write(D.indexOf(se),C),B.write(L,C),B.flush(),z.toByteArray()},E=function(){var T={},R=0,L={};return L.add=function(C){if(L.contains(C))throw"dup key:"+C;T[C]=R,R+=1},L.size=function(){return R},L.indexOf=function(C){return T[C]},L.contains=function(C){return typeof T[C]<"u"},L};return f},v=function(b,A,w){for(var p=x(b,A),_=0;_<A;_+=1)for(var f=0;f<b;f+=1)p.setPixel(f,_,w(f,_));var g=m();p.write(g);for(var S=y(),E=g.toByteArray(),T=0;T<E.length;T+=1)S.writeByte(E[T]);return S.flush(),"data:image/gif;base64,"+S};return n})();(function(){Gm.stringToBytesFuncs["UTF-8"]=function(n){function e(t){for(var i=[],r=0;r<t.length;r++){var s=t.charCodeAt(r);s<128?i.push(s):s<2048?i.push(192|s>>6,128|s&63):s<55296||s>=57344?i.push(224|s>>12,128|s>>6&63,128|s&63):(r++,s=65536+((s&1023)<<10|t.charCodeAt(r)&1023),i.push(240|s>>18,128|s>>12&63,128|s>>6&63,128|s&63))}return i}return e(n)}})();var Vm=Gm;var gi=n=>document.getElementById(n);function Xu({modal:n,btn:e,home:t,setup:i,join:r,unlock:s,mode:o="whiteout"}){let a=location.hash.match(/^#(captain|squad)=([\w-]+)$/),l=a?.[1]==="captain",c,h,d=0,u,m,y=()=>{t(),history.replaceState(null,"",location.pathname+location.search),location.reload()},M=(T,R)=>new URL("../"+T+"/?club"+R,location.href).href,x=()=>M("whiteout","#squad="+c.pub),v="whiteout-pending-squad";function b(T,R){if(R===o){r(T);return}try{sessionStorage.setItem(v,JSON.stringify({key:T,destination:R,pub:a[2],until:Date.now()+3e4}))}catch{}location.replace(M(R,location.hash))}function A(){try{let T=JSON.parse(sessionStorage.getItem(v));if(sessionStorage.removeItem(v),T?.destination===o&&T.pub===a[2]&&T.until>Date.now()&&/^[a-f0-9]{32}$/.test(T.key))return T.key}catch{}}let w='<div id="clubModes" role="group" aria-label="Select your game">'+[["whiteout","Classic","Three maps"],["last-stand","Last Stand","Big map \xB7 800 m"]].map(([T,R,L])=>'<button type="button" id="play-'+T+'" aria-pressed="'+(o===T)+'"><b>'+R+"</b><small>"+L+"</small></button>").join("")+"</div>";function p(){d++,h?.(),h=c=m=null,u="Opening friend link\u2026"}function _(T){u=T,gi("clubStatus")&&(gi("clubStatus").textContent=T)}function f(){if(p(),!a)return;if(!crypto.subtle||a[2].length!==(l?187:86)){n("Check your card","<p>Scan the full QR again in Safari or open the original link.</p>"+e("quitClub","Main menu"),{quitClub:y});return}if(!l){let D=A();if(D){r(D);return}n("Join squad",'<p class="clubFlag">Classic &nbsp; / &nbsp; Last Stand</p><p>Use this same link for both games. Join Squad finds the game your host picked. If you arrive early, leave this page open.</p><p>Your mic starts off. Only join people you know.</p>'+e("squadEnter","Join squad","hot")+e("quitClub","Main menu","flat"),{squadEnter:g,quitClub:y});return}n("Host sign-in",'<p class="clubFlag">Choose a game</p>'+w+'<form id="pinForm"><label for="pinEntry">Four-digit host PIN</label><input id="pinEntry" type="password" inputmode="numeric" autocomplete="off" maxlength="4" placeholder="\u2013 \u2013 \u2013 \u2013" enterkeyhint="go"><div id="pinNote" role="status">Keep your host QR and PIN private.</div>'+e("unlockClub","Unlock room","hot")+"</form><p>Bookmark this page on your iPad. Use the friend link inside the lobby to invite players.</p>"+e("quitClub","Main menu","flat"),{quitClub:y});for(let D of["whiteout","last-stand"])gi("play-"+D).onclick=()=>{D!==o&&location.replace(M(D,location.hash))};let T=gi("pinEntry"),R=gi("pinNote"),L=gi("unlockClub"),C=d;T.oninput=()=>{T.value=T.value.replace(/\D/g,"").slice(0,4)},gi("pinForm").onsubmit=async D=>{if(D.preventDefault(),L.disabled)return;if(T.value.length!==4){R.textContent="Enter all four digits.",T.focus();return}s();let N=T.value;T.value="",T.blur(),L.disabled=!0,R.textContent="Unlocking\u2026";try{let z=await zm(a[2],N);if(C!==d)return;c=z,i()}catch{R.textContent="PIN did not match this card. Try again.",setTimeout(()=>{L.disabled=!1},1250)}}}async function g(){p();let T=d;n("Finding squad",'<p id="clubStatus" role="status">Looking for the host\u2026</p><p>This page checks automatically. Keep it open.</p>'+e("cancelClub","Cancel"),{cancelClub:t});try{let R=await Um(a[2]);if(T!==d)return;h=Bm(R,_,(L,C)=>{T===d&&b(L,C)})}catch{T===d&&_("This link is incomplete. Open the original friend link.")}}function S(T){!c||h||(h=Om(c,T.split("#join=")[1],_,o))}function E(){if(!c)return;let T=x();if(!m){let D=Vm(0,"M");D.addData(T),D.make(),m=D.createDataURL(6,24)}let R=document.createElement("div");R.className="clubInvite",R.innerHTML='<img alt="Reusable friend QR"><div><strong>Friend pass</strong><p role="status" id="clubStatus"></p><p>One saved link works for Classic and Last Stand.</p></div>',R.querySelector("img").src=m,gi("start").after(R),_(u);let L=document.createElement("div");L.className="row",L.innerHTML=(navigator.share?e("textClub","Share friend link","selected"):"")+e("copyClub","Copy friend link"),R.after(L);let C=async()=>{try{await navigator.clipboard.writeText(T),gi("copyClub").textContent="Copied"}catch{prompt("Copy this friend link",T)}};gi("copyClub").onclick=C,gi("textClub")&&(gi("textClub").onclick=async()=>{try{await navigator.share({url:T})}catch(D){D.name!=="AbortError"&&await C()}})}return{entrance:f,publish:S,links:E,guestURL:x,clear:p,get active(){return!!a},get unlocked(){return!!c}}}var Hm=()=>Array.from(crypto.getRandomValues(new Uint8Array(16)),n=>n.toString(16).padStart(2,"0")).join("");function Yu(n,e,t,i,r,s=()=>{}){let o=n||Hm(),a="whiteout-v6-"+o.slice(0,20),l=o.slice(20),c=location.href.split(/[?#]/)[0]+"?summit20#join="+o,h={secure:!0,config:{iceServers:[{urls:"stun:stun.l.google.com:19302"},{urls:"stun:stun.cloudflare.com:3478"}],sdpSemantics:"unified-plan"}},d=()=>performance.now(),u=new Map,m=new Map,y=new Map,M,x=!1,v=!1,b=!1,A,w,p,_=0,f,g=Hm(),S=n?-1:0,E,T=!1,R=0,L=[],C=new Set;if(n)try{g=sessionStorage.getItem(a)||g,sessionStorage.setItem(a,g)}catch{}function D(j){let ue=y.get(j);ue&&(y.delete(j),ue.el.srcObject=null,ue.call.close())}function N(){R++,T=!1,E?.getTracks().forEach(j=>j.stop()),E=null;for(let j of[...y.keys()])D(j)}function z(j,ue){if(!j?.c.open||x||ue.type==="state"&&j.c.dataChannel?.bufferedAmount>36e3)return!1;try{return j.c.send(ue),!0}catch{return we(j),!1}}function B(j,ue){if(n||ue!==void 0)return z(u.get(n?0:ue),j);let xe=!1;for(let We of u.values())z(We,j)&&(xe=!0);return xe}async function V(j){try{await j.el.play(),j.blocked=!1}catch{j.blocked=!0,r("Tap Enable audio to hear voice chat")}}function se(j,ue){if(!ue)return;let xe=document.createElement?.("audio")||document.getElementById("voice");xe.playsInline=!0,xe.autoplay=!0;let We={call:ue,el:xe};y.set(j,We),ue.on("stream",wt=>{E&&y.get(j)===We&&(xe.srcObject=wt,V(We))});for(let wt of["error","close"])ue.on(wt,()=>{y.get(j)===We&&D(j)})}function he(j){L=j.filter(ue=>ue.i!==S);for(let[ue,xe]of y)(!L.some(We=>We.i===ue&&We.peer===xe.call.peer)||!E)&&D(ue);if(E){for(let ue of L)if(S<ue.i&&!y.has(ue.i))try{se(ue.i,M.call(ue.peer,E,{metadata:{proof:l}}))}catch{r("Voice interrupted \xB7 Toggle the mic to retry")}}}function De(){if(n||x)return;let j=E?[{i:0,peer:a}]:[];for(let[xe,We]of u)We.voice&&j.push({i:xe,peer:We.c.peer});let ue=xe=>j.filter(We=>m.size<=1||xe%2===We.i%2);for(let[xe,We]of u)z(We,{type:"voices",list:ue(xe)});he(ue(0))}function Oe(){n?B({type:"voice",on:!!E}):De()}async function ae(){if(!u.size)return;if(E||T){N(),Oe(),r("Voice off");return}let j=++R;T=!0;try{let ue=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!0,noiseSuppression:!0},video:!1});if(j!==R||x||!u.size){ue.getTracks().forEach(xe=>xe.stop());return}T=!1,E=ue,ue.getAudioTracks?.()[0]?.addEventListener?.("ended",()=>{E===ue&&(N(),Oe(),r("Mic interrupted"))}),Oe()}catch{j===R&&(T=!1,r("Allow microphone access and retry"))}}function W(){clearTimeout(w),clearTimeout(p);let j=M;M=null;let ue=[...u.values()].map(xe=>xe.c).concat([...C]);u.clear(),C.clear(),N(),L=[];for(let xe of ue)xe.close();j?.destroy()}function J(){x||(x=!0,clearTimeout(A),clearInterval(f),W(),globalThis.removeEventListener?.("online",Q))}function Z(j){x||(J(),i(j))}function q(){if(!(x||A)){if(!n&&u.size){for(let j of u.keys())t({type:"left"},j);v||m.clear()}if(W(),++_>12&&(n||!b))return Z("Room unavailable. Keep the host tab open and retry your invite.");s(n?"Reconnecting to host\u2026":"Restoring the room\u2026"),A=setTimeout(O,Math.min(6e3,1250*_))}}function Q(){!x&&A&&(clearTimeout(A),O())}function we(j){if(u.get(j.i)===j&&(u.delete(j.i),j.c.close(),D(j.i),!x)){if(n)return q();v||m.delete(j.ticket),t({type:"left"},j.i),u.size||(N(),v&&s("Waiting for players to rejoin\u2026")),De()}}function ye(j){if(!j)return q();C.add(j);let ue=setTimeout(()=>{C.delete(j)&&(j.close(),n&&q())},18e3),xe;function We(){clearTimeout(ue),C.delete(j)&&n&&q(),xe&&we(xe)}function wt(st){C.delete(j),clearTimeout(ue),xe={c:j,i:st,ticket:j.metadata?.ticket,at:d(),ack:d(),ping:d(),voice:!1},u.set(st,xe),_=0,clearTimeout(w),(n||u.size===1)&&s("")}for(let st of["close","error"])j.on(st,We);j.on("open",()=>{C.has(j)&&!n&&j.send({type:"challenge",build:22})});function zt(){if(j.metadata?.build!==22){j.send({type:"busy",reason:"update"}),setTimeout(()=>j.close(),300);return}let st=j.metadata?.ticket;if(j.metadata?.proof!==l||typeof st!="string"||!/^([a-f0-9]{32})$/.test(st)){j.close();return}let Wt=m.get(st),re=Wt||[1,2,3,4,5].find(He=>!u.has(He));if(!re||!Wt&&v||u.has(re)){j.send({type:"busy",reason:Wt?"retry":v?"started":"full"}),setTimeout(()=>j.close(),300);return}m.set(st,re),wt(re),z(xe,{type:"hello",i:re}),t({type:"joined",resumed:!!Wt},re),De()}j.on("data",st=>{if(!(x||!st)){if(!xe){if(!C.has(j))return;if(!n){st.type==="accept"&&zt();return}if(st.type==="challenge"){if(st.build!==22)return Z("Your host needs to refresh Whiteout. Reopen your saved link.");j.send({type:"accept"});return}if(st.type==="busy")return st.reason==="update"?Z("Refresh Whiteout and reopen the latest invite."):st.reason==="retry"?q():Z(st.reason==="full"?"All six places are taken.":"Match in progress. Ask the host for the next lobby.");st.type==="hello"&&Number.isInteger(st.i)&&st.i>=1&&st.i<=5&&(S=st.i,wt(0));return}if(u.get(xe.i)===xe){if(xe.at=d(),st.type==="ping")return void z(xe,{type:"pong"});if(st.type==="pong"){xe.ack=xe.at;return}if(n&&st.type==="seat"){S=st.i;return}if(n&&st.type==="voices"){he(st.list);return}if(!n&&st.type==="voice"){xe.voice=!!st.on,De();return}(n?["offer","deploy","state","waiting"].includes(st.type):["ready","input"].includes(st.type))&&t(st,xe.i)}}})}function O(){if(A=null,x)return;let j;try{j=M=new Peer(n?void 0:a,h)}catch{return Z("WebRTC is unavailable. Try a current browser.")}w=setTimeout(q,18e3),j.on("open",()=>{if(!(M!==j||x))if(clearTimeout(p),n){if(!u.size&&!C.size)try{ye(j.connect(a,{reliable:!0,serialization:"json",metadata:{proof:l,ticket:g,build:22}}))}catch{q()}}else clearTimeout(w),_=0,b||(b=!0,e(c),s(""))}),j.on("connection",ue=>{M===j&&!n&&C.size<10?ye(ue):ue.close()}),j.on("call",ue=>{let xe=L.find(We=>We.peer===ue.peer&&We.i<S);if(M!==j||!xe||!E||y.has(xe.i)||ue.metadata?.proof!==l)return ue.close();se(xe.i,ue),ue.answer(E)}),j.on("error",()=>{M===j&&!u.size&&(n||!b||!j.open)&&q()}),j.on("close",()=>{M===j&&q()}),j.on("disconnected",()=>{if(M===j){if(!u.size)return q();clearTimeout(p),p=setTimeout(()=>{if(M===j&&j.disconnected)try{j.reconnect()}catch{}},2100)}})}return f=setInterval(()=>{if(!n){for(let j of C)if(j.open)try{j.send({type:"challenge",build:22})}catch{}}for(let j of u.values()){let ue=d();ue-j.at>18e3||ue-j.ack>22e3?we(j):ue-j.ping>=2e3&&(j.ping=ue,z(j,{type:"ping"}))}},1e3),globalThis.addEventListener?.("online",Q),O(),{send:B,url:c,close:J,toggle:ae,listen:()=>Promise.all([...y.values()].map(V)),online:j=>u.has(j),lock(){v=!0;let j=[...u.values()].sort((ue,xe)=>ue.i-xe.i);u.clear(),m.clear(),j.forEach((ue,xe)=>{ue.i=xe+1,u.set(ue.i,ue),m.set(ue.ticket,ue.i),z(ue,{type:"seat",i:ue.i})}),De()},get voice(){let j=[...y.values()],ue=j.find(We=>We.el.srcObject)?.el.srcObject;return{state:T?"Cancel mic":E?L.length?j.some(We=>We.blocked)?"Enable audio":ue?"Voice live":"Connecting":"Waiting for friend":L.length?"Join voice":"Mic off",local:E,other:ue}},reset:q,get muted(){return!E},get connected(){return!!u.size},get modern(){return!0},get busy(){return!u.size||[...u.values()].every(j=>j.c.dataChannel?.bufferedAmount>16e3)}}}var qu=[],W_=[["#133148","#345971","#6089a3","#abd7e6"],["#172240","#334073","#736b9c","#cfcdf4"],["#162e31","#325356","#60847a","#c1ded3"]],fn=n=>document.getElementById(n);function Wm(n,e=88){let t=n+":"+e;if(qu[t])return qu[t];let i=Ha(n,e>88),r=document.createElement("canvas");r.width=704,r.height=1600;let s=r.getContext("2d"),o=W_[n];s.setTransform(352/e,0,0,4,352,800),s.fillStyle=o[0],s.fillRect(-e,-200,e*2,400);for(let a=-e;a<e;a++)for(let l=-160;l<160;l++){if(Math.abs(l)<96)continue;let c=Wn(a,l,n);c<.2&&c>-.7||(s.fillStyle=c<0?"#0c2235":o[c>12?2:1],s.globalAlpha=c<0?.8:Math.min(1,.28+c/25+(c%3<.55?.26:0)),s.fillRect(a,l,1,1))}s.globalAlpha=1;for(let a of[...i.walls,...i.ceilings])a.k!=="vault"&&(s.fillStyle=a.k==="pine"?"#59a193":a.k==="freight"?"#cd875b":a.k==="cliff"?o[1]:a.k==="rock"?o[2]:o[3],a.k==="pine"?(s.beginPath(),s.arc(a.x,a.z,1.6,0,Math.PI*2),s.fill()):s.fillRect(a.x-a.w,a.z-a.d,a.w*2,a.d*2));s.strokeStyle="#e4f5ff36",s.lineWidth=.36;for(let a=-e;a<e;a+=22)s.strokeRect(a,-200,.02,400);for(let a=-200;a<200;a+=25)s.strokeRect(-e,a,e*2,.02);for(let a of i.caves)s.fillStyle="#07121ccc",s.fillRect(a.x-a.w,a.z-a.d,a.w*2,a.d*2),s.fillStyle="#9be4f5",s.font="bold 7px Arial",s.textAlign="center",s.fillText("CAVE",a.x,a.z+2);for(let a of i.roofs)(a.tower||a.crane)&&(s.fillStyle="#112b3a",s.font="bold 8px Arial",s.textAlign="center",s.fillText(a.crane?"C":"\u271B",a.x,a.z+2.7));return qu[t]=r,r}function Xm(n=!1){for(let e=0;e<3;e++){let t=fn("sector"+e),i=t.getContext("2d");i.setTransform(0,1,-1,0,400,0),i.drawImage(Wm(e,n?112:88),0,0,176,400)}}function Ym(){let n,e,t=0,i,r,s,o=[],a="Cover",l=Array.from(fn("jobs").children);l.forEach((m,y)=>m.onclick=()=>{a=go[y],d()});let c=fn("targetMap"),h=c.getContext("2d");function d(){let m=s==="burn"?Or({...e,line:o},i.span):null;h.setTransform(1,0,0,1,0,0),h.drawImage(Wm(i.map,i.span),0,0),h.setTransform(352/i.span,0,0,4,352,800);for(let v of i.huts)h.fillStyle=v.hp?v.hp<=100?"#bc6036":"#247f84":"#203a49",h.fillRect(v.x-v.w-.3,v.z-v.d-.3,v.w*2+.6,v.d*2+.6),h.fillStyle="#dcffef",h.font="bold 7px Arial",h.textAlign="center",h.fillText(v.hp?"W":"\xD7",v.x,v.z+2.5);function y(v,b,A,w,p=1.2){h.beginPath(),h.arc(v.x,v.z,b,0,Math.PI*2),h.fillStyle=A,h.fill(),h.strokeStyle=w,h.lineWidth=p,h.stroke()}if(s==="burn")Bc(h,m,"#ff7010d9"),y(m[0],2,"#fff4de","#f93"),y(m.at(-1),2,"#ff8c11","#fff");else if(s==="directive"){let v=i.squad.filter(A=>Fe(A.i,r)),b=a==="Medic"||a==="Protect";for(let A of l)A.setAttribute("aria-pressed",String(A.textContent===a)),A.disabled=A.textContent==="Medic"&&!v.some(w=>w.slot===0);fn("targetHelp").textContent={Cover:"Tap a position to hold. Your squad watches the approaches.",Attack:"Tap an assault point. The rifle team advances and flanks contacts.",Protect:"Regroup around you and follow as you move.",Medic:"Call the medic to you. Take cover for 1.5s to begin treatment."}[a],fn("launchData").textContent=v.map(A=>["Medic","Rifle","Flank"][A.slot]+" "+Math.ceil(A.hp)).join("  \xB7  "),fn("sendStrike").textContent=b?"Call "+(a==="Medic"?"medic":"escort"):"Order "+a.toLowerCase(),fn("sendStrike").disabled=!v.length||l.find(A=>A.textContent===a)?.disabled,b&&(e={x:i.players[r].x,z:i.players[r].z}),y(e,7,"#57fbcc40","#5affea");for(let A of v)y(A,2,A.slot===0?"#7eff80":"#23d2c4","#fff",.5)}else if(s==="patrol")y(e,55,"#6fe4ff38","#79ddff",1.2);else if(s==="drop"){y(e,11,"#00fdeb48","#78fff4",1.1);for(let[v,b]of[[0,-5],[5,4],[-5,4]])y({x:e.x+v,z:e.z+b},1.4,"#afffff","#123337",.4)}else{y(e,po,"#ff9d262e","#ffb958",1);for(let[v,b]of Ou)y({x:e.x+v,z:e.z+b},.95,"#ffb243","#ffd698",.3)}for(let v of i.halls)h.fillStyle="#132736",h.font="bold 9px Arial",h.textAlign="center",h.fillText(v.hp?v.levels:"\xD7",v.x,v.z+3);let M=i.players[r];if(y(M,4,"#45f5fe","#052c37"),y(n,5,"#ff4439","#fff"),y(n,8,"transparent","#ff4938",1.2),h.strokeStyle="#ffbc55",h.lineWidth=1.55,!m)for(let v=0;v<4;v++)h.save(),h.translate(e.x,e.z),h.rotate(v*Math.PI/2),h.beginPath(),h.moveTo(0,10),h.lineTo(0,21),h.stroke(),h.restore();let x=[...i.huts,...i.halls].find(v=>Math.abs(e.x-v.x)<=v.w&&Math.abs(e.z-v.z)<=v.d);fn("targetReadout").textContent=x&&s==="salvo"?(x.levels?"Watch house":"Armory")+" \xB7 "+Math.ceil(100*x.hp/x.maxHP)+"% intact":m?Math.round(Br(m))+" / 60 m  \xB7  Drag to redraw":s==="directive"?a+"  \xB7  "+Math.round(ee(e,M))+" m away":ee(e,n)<1?"On enemy marker":Math.round(ee(e,n))+" m from marker"}function u(m){let y=c.getBoundingClientRect();e=Qp((m.clientX-y.left)/y.width,(m.clientY-y.top)/y.height,i.span),s==="burn"&&(o.length?o.length<42&&Br(o)<60&&ee(e,o.at(-1))>=2&&o.push(e):o.push(e)),d()}return c.onpointerdown=m=>{c.setPointerCapture?.(m.pointerId),o=[],u(m)},c.onpointermove=m=>{c.hasPointerCapture?.(m.pointerId)&&u(m)},c.onpointerup=m=>{c.hasPointerCapture?.(m.pointerId)&&(u(m),c.releasePointerCapture(m.pointerId))},fn("recenter").onclick=()=>{o=[],e={...n},d()},{get point(){return{x:e.x,z:e.z,...s==="burn"?{line:Or({...e,line:o},i.span)}:s==="directive"?{job:a}:{}}},open(m,y,M){s=M,o=[],a="Cover",fn("jobs").hidden=s!=="directive",fn("recenter").hidden=s==="directive",fn("sendStrike").disabled=!1;let x=s==="drop",v=s==="burn",b=s==="patrol"?"Air support":s==="directive"?"Squad orders":x?"Squad drop":v?"Napalm":"Artillery";fn("mission").textContent=b,fn("targeting").setAttribute("aria-label",b+" targeting"),c.setAttribute("aria-label","Select "+b.toLowerCase()+" location"),fn("launchData").textContent=s==="patrol"?"30s on station \xB7 90s cooldown":x?"Medic, rifleman & flanker \xB7 80s":v?"Draw up to 60 m \xB7 Burns for 9s":"6 missiles / 3.2 s to impact",fn("targetHelp").textContent=s==="patrol"?"Choose an area to patrol. Your helicopter will engage exposed enemies inside the blue circle.":x?"Tap a drop zone. Your squad lands on clear ground nearby and engages the enemy. You\u2019re in blue.":v?"Draw a path with your finger or mouse. Tap for a straight line. Ignition in 2.4s.":"Tap the map to aim. The red marker shows your last enemy sighting. You\u2019re in blue.",fn("sendStrike").textContent=s==="patrol"?"Dispatch pilot":x?"Deploy squad":v?"Call napalm":"Fire 6 missiles";let A=zn(m,m.players[y]);if((i!==m||m.time-n.at>=15||n.i!==A.i||n.life!==A.life)&&(n={i:A.i,x:A.x,z:A.z,at:m.time,life:A.life}),i=m,r=y,e={...n},t=-1,x||s==="directive"){let w=m.players[y];e={x:Ve(w.x+Math.sin(w.yaw)*13,5-i.span,i.span-5),z:Ve(w.z-Math.cos(w.yaw)*13,-195,195)}}fn("targetName").textContent=ti[m.map],fn("targeting").hidden=!1,d()},nudge(m,y){o=o.map(M=>({x:Ve(M.x+m,5-i.span,i.span-5),z:Ve(M.z+y,-195,195)})),e={x:Ve(e.x+m,-i.span,i.span),z:Ve(e.z+y,-200,200)},d()},tick(m){m-t<.2||(t=m,fn("fixAge").textContent="Enemy position \xB7 "+Math.floor(m-n.at)+"s ago",d())}}}function qm(n,e,t,i){let r=new Set,s=null,o=new Set,a=new Map,l=0,c=0,h=0,d=0,u={touch:navigator.maxTouchPoints>0,yaw:0,pitch:0,s:0,m:0,low:!1,zoom:!1,fire:!1,seq:0},m=f=>document.getElementById(f);function y(){M(),r.clear(),s=null,o.clear(),a.clear(),h=d=0,m("pad").firstElementChild.style.transform="",Object.assign(u,{s:0,m:0,prone:!1,lean:0,tilt:0,zoom:!1,fire:!1,dash:!1,command:!1,swap:!1})}function M(){u.slide=0,u.fit=null,u.knife=u.power=!1,u.patrol=null,u.jump=u.signal=!1,u.mount=u.frag=u.plastic=!1,u.directive=u.drop=u.burn=u.salvo=null,u.blink=!1,u.blizzard=u.launch=u.skill=u.infra=u.call=u.use=u.change=u.select=u.reload=u.command=u.swap=!1}function x(){return u.lean=r.has("Comma")?-1:r.has("Period")?1:u.tilt||0,u.run=u.dash||r.has("ShiftLeft")||r.has("ShiftRight"),u.s=Ve(h+Number(r.has("KeyD")||r.has("ArrowRight"))-Number(r.has("KeyA")||r.has("ArrowLeft")),-1,1),u.m=Ve(d+Number(r.has("KeyW")||r.has("ArrowUp"))-Number(r.has("KeyS")||r.has("ArrowDown")),-1,1),u}function v(f,g){let S=(u.zoom?u.far?.062:u.precise?.16:.48:1)*(u.touch?4.3/Math.max(innerWidth,640):.0037);u.yaw+=f*S,u.pitch=Ve(u.pitch-g*S*.62,-1.28,1.28)}function b(){u.fire=!0,u.seq++}addEventListener("keydown",f=>{if(!(!n()||f.repeat))switch(r.add(f.code),f.code){case"Escape":case"KeyP":e();break;case"Digit1":case"Digit2":case"Digit3":case"Digit4":u.select=+f.code[5];break;case"Space":f.preventDefault(),u.jump=!0;break;case"Digit8":u.signal=!0;break;case"KeyC":p();break;case"KeyL":_();break;case"KeyT":t();break;case"KeyY":u.mount=!0;break;case"KeyQ":u.command=!0;break;case"KeyB":u.skill=!0;break;case"Digit9":u.knife=!0;break;case"KeyO":u.power=!0;break;case"KeyI":u.infra=!0;break;case"KeyJ":u.blink=!0;break;case"KeyV":u.blizzard=!0;break;case"Digit6":u.frag=!0;break;case"Digit7":u.plastic=!0;break;case"Digit5":u.launch=!0;break;case"KeyH":u.call=!0;break;case"KeyE":u.use=!0;break;case"KeyG":u.change=!0;break;case"KeyR":u.reload=!0;break;case"KeyM":i();break;case"KeyF":b();break;case"KeyZ":u.zoom=!u.zoom;break}}),addEventListener("keyup",f=>{r.delete(f.code),f.code==="KeyF"&&(u.fire=o.size>0)}),addEventListener("contextmenu",f=>{n()&&f.preventDefault()}),addEventListener("pointerdown",f=>{if(!n())return;let g=f.target.closest("button")?.id,S=g==="blast"||g==="blastLeft";if(g&&!S)return;if(f.pointerType==="mouse"){if(f.button===2){u.zoom=!0;return}!S&&!document.pointerLockElement&&m("world").requestPointerLock?.()?.catch?.(()=>{})}let E=u.rightStick?f.clientX>innerWidth*.6:f.clientX<innerWidth*.4;if(f.pointerType!=="mouse"&&!g&&E&&s===null){s=f.pointerId;let T=m("pad").getBoundingClientRect();l=f.clientX,c=f.clientY,f.target.closest("#pad")&&(l=T.left+T.width/2,c=T.top+T.height/2,A(f));return}(S||f.pointerType==="mouse")&&(o.add(f.pointerId),b()),a.set(f.pointerId,{x:f.clientX,y:f.clientY,threshold:S?5:0})});function A(f){let g=f.clientX-l,S=f.clientY-c,E=Math.max(m("pad").clientWidth*.32,Math.hypot(g,S),1);h=g/E,d=-S/E,m("pad").firstElementChild.style.transform="translate("+h*72+"%,"+-d*72+"%)"}addEventListener("pointermove",f=>{if(n())if(f.pointerId===s)A(f);else if(document.pointerLockElement)v(f.movementX,f.movementY);else{let g=a.get(f.pointerId);if(!g||Math.hypot(f.clientX-g.x,f.clientY-g.y)<g.threshold)return;v(f.clientX-g.x,f.clientY-g.y),g.x=f.clientX,g.y=f.clientY,g.threshold=0}});function w(f){f.pointerId===s&&(s=null,h=d=0,m("pad").firstElementChild.style.transform=""),a.delete(f.pointerId),o.delete(f.pointerId)&&(u.fire=o.size>0||r.has("KeyF")),f.button===2&&(u.zoom=!1)}addEventListener("pointerup",w),addEventListener("pointercancel",w),addEventListener("blur",y),document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&n()&&e()});function p(){u.low=!u.low,u.prone=!1}function _(){u.prone=!u.prone,u.low=!1}m("prone").onpointerdown=_;for(let[f,g]of[["leftPeek",-1],["rightPeek",1]])m(f).onpointerdown=()=>u.tilt=u.tilt===g?0:g;m("duck").onpointerdown=p,m("dash").onpointerdown=()=>u.dash=!u.dash,m("scope").onpointerdown=()=>u.zoom=!u.zoom;for(let f of["frag","plastic"])m(f).onclick=()=>{n()&&(u[f]=!0)};return m("order").onclick=()=>u.command=!0,m("ammo").onclick=()=>u.swap=!0,{state:u,clear:y,spend:M,read:x}}function X_(n,e,t){let i=new En(2,2,44,32),r=i.attributes.position,s=[],o=[],a=[];for(let c=0;c<r.count;c++){let h=r.getX(c),d=-r.getY(c),u=e.x+e.dir*e.w*h,m=e.z+d*e.d;s.push(t(u,m));let y=1-h*h-d*d,M=.5+.23*Math.sin(31*h+d*7)*Math.cos(d*15)+.14*Math.cos(21*d+17*h),x=.6+.23*M+.05*Math.sin(77*d+h*59);a.push(x*.85,x*.95,x*1.08),o.push([h,y,M]),r.setXYZ(c,u,s[c],m)}if(e.dir===-1){let c=i.index.array;for(let h=0;h<c.length;h+=3)[c[h],c[h+1]]=[c[h+1],c[h]]}i.setAttribute("color",new pt(a,3));let l=new It(i,new On({color:15464447,vertexColors:!0,side:nn}));return l.frustumCulled=!1,n.add(l),{mesh:l,update(c){let h=Po(c),d=ah(c);if(l.visible=!0,l.last!==c){l.last=c;for(let u=0;u<r.count;u++){let[m,y,M]=o[u],x=h-m,v=Math.min(1,y*8,x*12),b=Math.max(0,1-Math.abs(x-.04)*3.8),A=v<=0?-.9:v*d*(.28+M*.78+b*b*(4+M*4));r.setY(u,s[u]+A-.14*(1-d))}r.needsUpdate=!0,i.computeVertexNormals()}}}}function Zm(n){let t=new Uint8Array(65536),i=(l,c)=>{let h=Math.sin(l*11.67+c*43.51)*41357;return h-Math.floor(h)},r=l=>l*l*(3-2*l);function s(l,c){let h=Math.floor(l),d=Math.floor(c),u=r(l-h),m=r(c-d);return(i(h,d)*(1-u)+i(h+1,d)*u)*(1-m)+(i(h,d+1)*(1-u)+i(h+1,d+1)*u)*m}for(let l=0;l<128;l++)for(let c=0;c<128;c++){let h=c/128-.5,d=l/128-.5,u=Math.hypot(h,d)*2,m=.53*s(h*7,d*7)+.27*s(h*16,d*16)+.14*s(h*32,d*32)+.06*s(c,l),y=r(Math.max(0,Math.min(1,(1-u)*1.64+(m-.58)*.92)))*Math.min(1,Math.max(0,(1-u)*5)),M=Math.min(255,192+61*m+42*d);t.set([M-11,Math.min(255,M+4),Math.min(255,M+17),Math.floor(176*y)],4*(l*128+c))}let o=new fr(t,128,128);o.magFilter=un,o.minFilter=un,o.colorSpace=tn,o.needsUpdate=!0;let a=new ri(new En,new Yt({map:o,transparent:!0,depthWrite:!1}),720);return a.frustumCulled=!1,n.add(a),a}function Jm(n,e,t){let i=Zm(n),r=Zm(n);r.material.color.set(16756073),r.material.opacity=.66;let s=new Map,o=new Kt,a=new nt,l=new ri(new Wi(1,1),new On,720),c=new ri(new Dr(1,8,6),new Yt,360);for(let b of[l,c])b.frustumCulled=!1,n.add(b);let h=document.createElement("canvas");h.width=h.height=64;let d=h.getContext("2d"),u=d.createRadialGradient(32,32,0,32,32,32);u.addColorStop(0,"#fff"),u.addColorStop(.18,"#ffcf65"),u.addColorStop(.45,"#ff501189"),u.addColorStop(1,"#ee2f0200"),d.fillStyle=u,d.fillRect(0,0,64,64);let m=new $s({map:new Hi(h),transparent:!0,depthWrite:!1,fog:!1}),y=[],M=0;function x(b,A,w,p){y[M]||(y[M]=new $o(m),n.add(y[M]));let _=y[M++];_.visible=!0,_.position.set(b,A,w),_.scale.setScalar(p)}function v(b,A,w,p,_,f,g,S,E=0){b.count>=b.instanceMatrix.count||(o.position.set(A,w,p),o.scale.set(_,f,g),o.rotation.y=E,o.updateMatrix(),b.setMatrixAt(b.count,o.matrix),b.setColorAt(b.count++,a.set(S)))}return(b,A)=>{c.count=l.count=i.count=r.count=M=0;for(let w of y)w.visible=!1;for(let{mesh:w}of s.values())w.visible=!1;for(let w of b.alpine.wires){let p=er(b,A,w.i);if(Math.hypot(w.x-A.x,w.z-A.z)>(p?75:A.ir?36:12))continue;let f=p?6881256:A.ir?16735513:6779766,g=(w.l+w.r)/2;for(let S of[w.l,w.r])v(l,w.x+w.ux*S,w.y+.19,w.z+w.uz*S,.086,.29,.086,3162962),v(c,w.x+w.ux*S,w.y+.4,w.z+w.uz*S,.052,.051,.052,f);v(c,w.x+w.ux*g,w.y+.32,w.z+w.uz*g,(w.r-w.l)/2,.023,.023,b.time<w.arm?16761924:f,-Math.atan2(w.uz,w.ux))}for(let w of b.alpine.flares){let p=b.time-w.start,_=w.y+Math.min(35,p*38)-.58*p;x(w.x,_,w.z,8+.7*Math.sin(p*18));for(let f=0;f<32;f++){let g=f/32,S=_-(_-w.y)*g,E=.95+2.55*g,T=w.x+g*(.41*Math.cos(10*g+p)+.12*p);o.position.set(T,S,w.z+.3*Math.cos(f*.6+p)),o.quaternion.copy(t.quaternion),o.rotateZ(f*2.4+.36*p),o.scale.set(E,E*1.45,1),o.updateMatrix(),r.count<r.instanceMatrix.count&&r.setMatrixAt(r.count++,o.matrix),f<10&&v(c,T,S,w.z,.06,.65,.06,f<4?16768363:16741169)}}for(let w of b.alpine.slides){let p=tr(b)[w.id-1],_=b.time-w.start,f=Po(_);if(_<4){let g=Math.min(1,_/2.8),S=p.x-p.dir*p.w;for(let E=0;E<16;E++){let T=Math.max(0,g-E*.007),R=w.x+(S-w.x)*T,L=w.z+(p.z-w.z)*T,C=w.y*(1-T)+(e(S,p.z)+2)*T+Math.sin(T*Math.PI)*68;E||x(R,C,L,6),v(c,R,C,L,.26,.3,.26,E<5?16758850:16773076)}continue}if(s.has(w.id)||s.set(w.id,X_(n,p,e)),s.get(w.id).update(_>8&&_<25?8:_),!(_>8.7))for(let g=0;g<212;g++){let S=(_*1.73+g*.618)%1,E=Math.sin(g*45.43)*.97,T=f-.48*S-.082*Math.cos(g*3.6);if(T*T+E*E>1.06)continue;let R=p.x+p.w*T*p.dir,L=p.z+p.d*E,C=e(R,L),D=(1-S*.76)*(1.25+g%5*.63),N=g%10*Math.sin(Math.PI*S);i.count<i.instanceMatrix.count&&(o.position.set(R,C+1.8+N,L),o.quaternion.copy(t.quaternion),o.rotateZ(.66*Math.sin(g+S*1.4)),o.scale.set(4*D,3.2*D,1),o.updateMatrix(),i.setMatrixAt(i.count++,o.matrix)),v(c,R,C+N+2,L,.052,.067,.049,16055807)}}for(let w of[r,i])w.visible=w.count>0,w.visible&&(w.instanceMatrix.needsUpdate=!0);for(let w of[l,c])w.visible=w.count>0,w.visible&&(w.instanceMatrix.needsUpdate=w.instanceColor.needsUpdate=!0)}}var Ea=new K;function xi(n,e,t,i,r,s){let o=2*Math.PI*r/4,a=Math.max(s-2*r,0),l=Math.PI/4;Ea.copy(e),Ea[i]=0,Ea.normalize();let c=.5*o/(o+a),h=1-Ea.angleTo(n)/l;return Math.sign(Ea[t])===1?h*c:a/(o+a)+c+c*(1-h)}var Ca=class n extends pi{constructor(e=1,t=1,i=1,r=2,s=.1){let o=r*2+1;if(s=Math.min(e/2,t/2,i/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:r,radius:s},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new K,c=new K,h=new K(e,t,i).divideScalar(2).subScalar(s),d=this.attributes.position.array,u=this.attributes.normal.array,m=this.attributes.uv.array,y=d.length/6,M=new K,x=.5/o;for(let v=0,b=0;v<d.length;v+=3,b+=2)switch(l.fromArray(d,v),c.copy(l),c.x-=Math.sign(c.x)*x,c.y-=Math.sign(c.y)*x,c.z-=Math.sign(c.z)*x,c.normalize(),d[v+0]=h.x*Math.sign(l.x)+c.x*s,d[v+1]=h.y*Math.sign(l.y)+c.y*s,d[v+2]=h.z*Math.sign(l.z)+c.z*s,u[v+0]=c.x,u[v+1]=c.y,u[v+2]=c.z,Math.floor(v/y)){case 0:M.set(1,0,0),m[b+0]=xi(M,c,"z","y",s,i),m[b+1]=1-xi(M,c,"y","z",s,t);break;case 1:M.set(-1,0,0),m[b+0]=1-xi(M,c,"z","y",s,i),m[b+1]=1-xi(M,c,"y","z",s,t);break;case 2:M.set(0,1,0),m[b+0]=1-xi(M,c,"x","z",s,e),m[b+1]=xi(M,c,"z","x",s,i);break;case 3:M.set(0,-1,0),m[b+0]=1-xi(M,c,"x","z",s,e),m[b+1]=1-xi(M,c,"z","x",s,i);break;case 4:M.set(0,0,1),m[b+0]=1-xi(M,c,"x","y",s,e),m[b+1]=1-xi(M,c,"y","x",s,t);break;case 5:M.set(0,0,-1),m[b+0]=xi(M,c,"x","y",s,e),m[b+1]=1-xi(M,c,"y","x",s,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};function Km(n,e){let t=o=>{let a=n.load(o+".webp");return a.wrapS=a.wrapT=Pr,a.anisotropy=2,a},i=t("stone"),r=t("metal");function s(o,a="station"){o.customProgramCacheKey=()=>"alpine16-"+a,o.onBeforeCompile=l=>{l.uniforms.powderTex={value:e},l.uniforms.rockTex={value:i},l.uniforms.paintTex={value:r},l.vertexShader=`varying vec3 slopeP; varying vec3 slopeN;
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
    #endif`))}}return{metal:r,coat:s,dispose(){e.dispose(),r.dispose(),i.dispose()}}}function jm(n,e,t){n.customProgramCacheKey=()=>"whiteout-hardware16",n.onBeforeCompile=i=>{i.uniforms.weather={value:e},i.uniforms.snowWrap=t,i.vertexShader=`varying vec3 vLocal; varying vec3 vPartN;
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
   #include <opaque_fragment>`)}}function $m(n,e,t){let i=[],r=[],s=[];for(let c=0;c<4;c++){let h=c*Math.PI/2,d=Math.cos(h),u=Math.sin(h),m=c%2?200:88,y=c%2?88:200,M=2*(m+89),x=Math.ceil(M/2.55),v=i.length/3,b=e*137+c*57;for(let A=0;A<=x;A++){let w=(A/x-.5)*M;for(let p=0;p<=12;p++){let _=p/12,f=w+b+3*_,g=Math.sin(1.81*f+_*17)+1.85*Math.sin(.68*f+_*7)+3.9*Math.cos(.29*f+_*5),S=52+17*Math.sin(.034*f+5)+13*Math.cos(.086*f)+7*Math.sin(.18*f),E=Math.sin(.08*f)*3.5+1.7*Math.sin(.29*f),T=y+7+_*53+E+_*(3*Math.cos(f*.1)+1.18*Math.sin(f*.27)),L=-6+Math.min(1,(M*.5-Math.abs(w))/33)*(Math.pow(_,1.27)*(S+7)+g*(.14+.76*_)+3.8*Math.sin(_*9+f*.11)*_);i.push(w*d+T*u,L,T*d-w*u),s.push(.33,.36,.405);let C=v+A*13+p;A&&p&&r.push(C-14,C-13,C,C-14,C,C-1)}}}let o=new Gt;o.setAttribute("position",new pt(i,3)),o.setAttribute("color",new pt(s,3)),o.setIndex(r),o.computeVertexNormals();let a=new On({vertexColors:!0,side:nn});t(a,"horizon");let l=new It(o,a);l.receiveShadow=!0,n.add(l)}function Qm(n,e,t,i){let r=[],s=[],o=[],a=[],l=113,c=()=>(l=Math.imul(1664525,l)+1013904223>>>0)/4294967296;function h(u,m,y,M,x=!1){let v=c()*3.14159,b=M*(.195+.055*c()),A=m-.18,w=c()>.47?.5:0,p=(.77+c()*.21)*(t===1?.69:.98),_=x?2:3;for(let f=0;f<_;f++){let g=v+f*Math.PI/_,S=b*Math.cos(g),E=b*Math.sin(g),T=r.length/3;r.push(u-S,A,y-E,u+S,A,y+E,u+S,A+M,y+E,u-S,A+M,y-E);let R=w+.004,L=w+.496;s.push(R,0,L,0,L,1,R,1);for(let C of[.56,.56,1.23,1.23])o.push(.87*C*p,.96*C*p,1.1*C*p);a.push(T,T+1,T+2,T,T+2,T+3)}}function d(){let u=new Gt;u.setAttribute("position",new pt(r,3)),u.setAttribute("uv",new pt(s,2)),u.setAttribute("color",new pt(o,3)),u.setIndex(a);let m=e.load("fir.webp",()=>{y.visible=!0,i()});m.colorSpace=tn;let y=new It(u,new Yt({map:m,alphaTest:.4,side:nn,vertexColors:!0,alphaToCoverage:!0}));y.castShadow=!0,y.visible=!!m.image,n.add(y)}return{pine:h,finish:d}}function e0(n,e,t){let{box:i,bar:r,cyl:s,edge:o,group:a,batch:l,coat:c,light:h}=t,d=1280129,u=8650723,m=16754743,y=14740982,M=4543333,x=1517109,v=e.huts.map(p=>{let{x:_,z:f,w:g,d:S}=p,E=a(n,_,0,f),T=a(E),R=a(E),L=a(E),C=[10006201,6521235,7753789][e.map];for(let D of p.parts){let N=D.k==="partition"?M:D.k==="roof"?x:C;i(T,N,D.x-_,(D.base+D.h)/2,D.z-f,2*D.w,D.h-D.base,2*D.d)}i(T,y,0,4.61,0,g*2+.53,.15,S*2+.54),i(T,3689306,0,.018,0,2*g-.6,.04,2*S-.6);for(let D=-Math.floor(g)+1;D<g-.6;D++)i(T,2701126,D,.042,0,.035,.012,2*S-.86);for(let D of[-1,1]){let N=a(T,0,0,D*(S-.22));D<0&&(N.rotation.y=Math.PI),i(N,d,0,3.53,0,g*2+.02,.91,.48),i(N,x,0,4.07,0,2*g+.16,.19,.64),i(N,x,0,3.59,.28,2.06,.91,.11);for(let B of[-1,1]){r(N,y,[B*.63,3.88,.36],[B*.34,3.29,.36],.129,.04),r(N,y,[B*.34,3.29,.36],[0,3.78,.36],.129,.04),i(N,x,B*2.14,1.51,0,.28,3.02,.66),i(N,u,B*2.145,1.66,0,.08,1.9,.68),i(N,x,B*(g-.25),2,0,.48,4,.65),i(N,x,B*(g+2)/2,1,0,g-2,.13,.69),i(N,y,B*(g+2)/2,1.085,.22,g-2.31,.052,.24),i(N,M,B*(g+2)/2,2.5,0,g-2,.17,.62);for(let V=0;V<4;V++)i(N,M,B*(g+2)/2,2.68+V*.09,.24,g-2.85,.038,.045);i(N,h,B*(g-.79),3.55,.26,.52,.18,.1),i(N,d,B*(g+2)/2,.35,0,g-2,.48,.48)}i(N,h,0,3.056,0,3.48,.075,.61),i(T,d,(g-.22)*D,3.53,0,.49,.91,2*S),i(T,x,(g-.22)*D,1,0,.63,.14,4.48),i(T,d,(g-.22)*D,.35,0,.48,.48,2*S),i(T,x,(g-.22)*D,2.48,0,.63,.14,4.48);for(let B of[-1,1])i(T,x,(g-.22)*D,1.75,2.08*B,.56,1.52,.18),i(T,M,D*(g-.54),2.03,B*(S-.58),.44,4,.44);i(T,x,0,3.99,D*2.5,2*g-.4,.29,.22);for(let B of[-1,1])i(T,M,B*2.33,3.82,D*2.5,2.7,.16,.48),i(T,h,B*2.33,3.73,D*2.5,2.4,.04,.32);i(T,m,D*1.64,.05,0,.096,.016,2*S-.62);let z=-p.j*2.25;i(T,x,z,2.07,D*1.72-1.3*p.j,.99,1.07,.105),i(T,2545552,z,2.07,D*1.78-1.3*p.j,.89,.97,.09),i(T,y,z,2.07,D*1.84-1.3*p.j,.66,.21,.048),i(T,y,z,2.07,D*1.84-1.3*p.j,.21,.66,.048);for(let B=0;B<7;B++){let V=(B-3)*g*.28;r(R,2497814,[V,4.5,S*D],[V+.51,2.61+.41*Math.sin(B),D*(S+.27)],.09,.09),i(R,3024932,V,4.69,D*(S-.54),1.36,.15,1.45,.07,B*.2,.17)}}for(let D=0;D<12;D++)i(T,2174778,-2.25*p.j,.21+D*.19,-1.3*p.j,.398,.067,3.32);i(T,u,-2.25*p.j,2.37,-1.3*p.j,.403,.16,3.31),i(T,u,-2.25*p.j,2.37,-1.3*p.j,.405,.47,.16);for(let D=0;D<52;D++){let N=D*2.39996,z=(g-.57)*Math.cos(N),B=(S-.56)*Math.sin(N),V=D%2?Math.sign(z)*(g-.35):z,se=D%2?B:Math.sign(B)*(S-.35);i(L,[M,x,7829365,C][D%4],V,.018,se,.5+D%6*.18,.08+D%4*.044,.46,N*.053,N,.075)}for(let D=0;D<7;D++)i(L,4275515,Math.cos(D*4)*g*.52,.012,Math.sin(D*3)*S*.68,g*.8,.035,1.33,0,D);return c(l(T).material),l(R).castShadow=!1,l(L).castShadow=!1,{shell:T,damage:R,ruin:L,was:!!p.hp,fall:0}}),b=[...e.huts,...e.halls].map(p=>{let _=p.levels?p.levels*4:4.65,f=[0,1,2].map(S=>{let E=a(n,p.x,0,p.z);for(let T of[-1,1])for(let R of[0,1]){let L=a(E);L.rotation.y=R?T*Math.PI/2:T===1?0:Math.PI;let C=R?p.d:p.w,D=(R?p.w:p.d)+(p.levels?.14:.155),N=_-.12-(p.levels&&S?4*(S%p.levels):0),z=(S===1?-1:1)*(S===2?.67:.38)*C;for(let B=0;B<6;B++){let V=z+(B%2?.28:-.43),se=N-B*.23;r(L,2104349,[z,se,D],[V,se-.23,D],.066,.055),B===2&&r(L,2563356,[z,se,D],[z+.48,se-.28,D],.042,.048),z=V}for(let B=0;B<4;B++)r(L,3158837,[z+B*.18,_+.057,D-.1-B*.92],[z+(B+1)*.18,_+.057,D-1.02-B*.92],.09,.066)}return l(E).castShadow=!1,E});if(!p.levels)return{h:p,split:f};let g=a(n,p.x,0,p.z);for(let S=0;S<50;S++)i(g,S%2?M:x,5.4*Math.sin(S*3.9),.07,5.35*Math.cos(S*1.32),.73+S%5*.2,.21,.81,.08,S,.13);return l(g).castShadow=!1,{h:p,split:f,rubble:g,was:!0,fall:0}}),A=e.loot.map(p=>{let _=p.k===7,f=p.k===10?6732543:_?m:3202259,g=a(n,p.x,p.y,p.z),S=a(g),E=a(g,0,.86,0);o(S,x,0,.26,0,1.93,.45,.82),i(S,f,0,.39,0,1.94,.11,.83),i(S,M,0,.51,0,1.95,.08,.87);for(let T of[-1,1])i(S,x,T*.71,.29,0,.137,.53,.91),i(S,h,T*.71,.33,.46,.077,.082,.048),i(S,f,0,.56,T*.33,1.14,.03,.05);if(p.k===10){for(let T=-2;T<=2;T++)s(E,T===-2?f:M,.17*T,.08,0,Math.abs(T)===2?.18:.113,.19,Math.abs(T)===2?.18:.113,0,0,Math.PI/2);for(let T of[-1,1])s(E,f,T*.445,.08,0,.143,.032,.143,0,0,Math.PI/2);s(E,m,0,.21,0,.08,.12,.08)}else if(o(E,_?5002588:x,-.14,0,0,.79,.197,.19),i(E,f,-.17,.042,0,.72,.064,.205),s(E,M,.59,.021,0,_?.08:.037,.89,_?.08:.037,0,0,Math.PI/2),s(E,x,1.024,.02,0,_?.108:.05,.19,_?.108:.05,0,0,Math.PI/2),_){for(let T of[-1,1])r(E,M,[0,-.1,.08*T],[-.95,-.21,.09*T],.076);i(E,m,-.38,-.127,0,.3,.21,.27)}else i(E,M,-.72,0,0,.46,.132,.115,0,0,.14),i(E,x,-.05,-.16,0,.123,.22,.124),s(E,M,-.23,.15,0,.065,.49,.065,0,0,Math.PI/2);return l(S).castShadow=!1,l(E).castShadow=!1,{crate:g,item:E}}),w=e.players.map(()=>{let p=a(n),_=a(p,0,1.38,-.54);for(let f=0;f<3;f++){let g=2*Math.PI*f/3;r(p,M,[0,1.32,-.54],[.69*Math.sin(g),.04,-.54-.69*Math.cos(g)],.095)}p.remove(_),l(p).castShadow=!1,p.add(_),o(_,M,0,0,0,.32,.38,.97),o(_,m,.216,0,.06,.21,.27,.49),s(_,x,0,.07,-1,.105,1.54,.105,Math.PI/2);for(let f=0;f<6;f++)s(_,f===5?m:M,0,.07,-.61-f*.194,.119,.076,.119,Math.PI/2);return l(_).castShadow=!1,{base:p,gun:_}});return(p,_,f,g,S,E)=>{for(let T of b){let{h:R}=T,L=R.hp>0;T.split.forEach((C,D)=>C.visible=L&&R.hp/R.maxHP<[1,.72,.42][D]),T.rubble&&(T.was!==L&&(T.was=L,T.fall=L?0:.85,S.shadowMap.needsUpdate=!0),T.fall=Math.max(0,T.fall-g),R.shell.visible=L||T.fall>0,T.rubble.visible=!L,R.shell.scale.y=L?1:Math.max(.001,1-(1-T.fall/.85)**2),R.shell.rotation.z=L?0:.05*Math.sin(T.fall*6),T.fall>0&&(S.shadowMap.needsUpdate=!0,E(R.x,1,R.z,7,10,0)))}v.forEach((T,R)=>{let L=p.huts[R],C=L.hp>0;if(C!==T.was&&(T.fall=C?0:.66,T.was=C,S.shadowMap.needsUpdate=!0,T.shell.children[0].castShadow=C),T.fall=Math.max(0,T.fall-g),T.shell.visible=C||T.fall>0,T.damage.visible=C&&L.hp<=100,T.ruin.visible=!C,C&&(T.shell.rotation.z=0),T.shell.scale.y=C?1:Math.max(.002,1-Math.pow(1-T.fall/.66,2)),T.fall>0){T.shell.rotation.z=.055*Math.sin(T.fall*6);for(let D=-1;D<=1;D+=2)E(L.x+D*L.w,1,L.z+Math.sin(T.fall*14)*L.d,5,7,0)}}),A.forEach(({crate:T,item:R},L)=>{T.visible=p.loot[L].at<=p.time&&(p.loot[L].k!==10||!!p.halls[p.loot[L].hall].hp),R.position.y=.91+.055*Math.sin(2.32*p.time+L),R.rotation.y=.25*Math.cos(p.time+L)}),w.forEach(({base:T,gun:R},L)=>{let C=p.players[L];T.visible=!!C.mounted&&(f||L!==_)&&!C.dead,T.visible&&(T.position.set(C.x,C.y,C.z),T.rotation.y=-C.yaw,R.rotation.x=C.pitch,R.position.z=-.54+C.shot*.64)})}}function Zc(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},o={},a=n[0].morphTargetsRelative,l=new Gt;l.morphTargetsRelative=a;let c=0;for(let h=0;h<n.length;++h){let d=n[h],u=0,m=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let y in d.attributes){if(!i.has(y))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+y+'" attribute exists among all geometries, or in none of them.'),null;s[y]===void 0&&(s[y]=[]),s[y].push(d.attributes[y]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let y in d.morphAttributes){if(!r.has(y))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[y].length!==n[0].morphAttributes[y].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+y+'" morph attribute.'),null;o[y]===void 0&&(o[y]=[]),o[y].push(d.morphAttributes[y]),m++}if(m!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let y;if(t)y=d.index.count;else if(d.attributes.position!==void 0)y=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,y,h),c+=y}}if(t){let h=0,d=[];for(let u=0;u<n.length;++u){let m=n[u].index;for(let y=0;y<m.count;++y)d.push(m.getX(y)+h);h+=n[u].attributes.position.count}l.setIndex(d)}for(let h in s){let d=t0(s[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in o){let d=o[h][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<d;++u){let m=[];for(let M=0;M<o[h].length;++M)m.push(o[h][M][u]);let y=t0(m);if(!y)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(y)}}}return l}function t0(n){let e,t,i,r=-1,s=0;for(let c=0;c<n.length;++c){let h=n[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=h.gpuType),r!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*t}let o=new e(s),a=new rn(o,t,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let d=l/t;for(let u=0,m=h.count;u<m;u++)for(let y=0;y<t;y++){let M=h.getComponent(u,y);a.setComponent(u+d,y,M)}}else o.set(h.array,l);l+=h.count*t}return r!==void 0&&(a.gpuType=r),a}function Zu(n,e=1e-4){e=Math.max(e,Number.EPSILON);let t={},i=n.getIndex(),r=n.getAttribute("position"),s=i?i.count:r.count,o=0,a=Object.keys(n.attributes),l=[],c=new Map,h=[],d=["getX","getY","getZ","getW"],u=e*.5,m=Math.log10(1/e),y=Math.pow(10,m),M=u*y;for(let v=0;v<s;v++){let b=i?i.getX(v):v,A="";for(let w=0,p=a.length;w<p;w++){let _=a[w],f=n.getAttribute(_),g=f.itemSize;for(let S=0;S<g;S++)A+=`${Math.trunc(f[d[S]](b)*y+M)},`}A in t?h.push(t[A]):(l.push(b),t[A]=o,h.push(o),o++)}let x=n.clone();for(let v in n.attributes)x.setAttribute(v,n0(n.attributes[v],l,c));for(let v in n.morphAttributes)x.morphAttributes[v]=n.morphAttributes[v].map(b=>n0(b,l,c));return x.setIndex(h),x}function n0(n,e,t=new Map){let i=n.isInterleavedBufferAttribute,r=i?n.data:n,s=i?r.stride:n.itemSize,o=i?t.get(r):void 0;if(o===void 0){let l=new r.array.constructor(e.length*s);for(let c=0;c<e.length;c++)for(let h=0;h<s;h++)l[c*s+h]=r.array[e[c]*s+h];o=i?new r.constructor(l,s,r.meshPerAttribute):new n.constructor(l,n.itemSize,n.normalized,n.meshPerAttribute),o.setUsage(r.usage),i&&t.set(r,o)}let a=i?new n.constructor(o,n.itemSize,n.offset,n.normalized):o;return a.name=n.name,i||(a.gpuType=n.gpuType),a}function i0(n,e){let t=document.createElement("canvas");t.width=1024,t.height=512;let i=t.getContext("2d"),r=[],s=[],o=(c,h,d,u,m,y="#e3e9df")=>{i.fillStyle=y,i.font="900 "+u+"px Arial, sans-serif",i.fillText(c,h,d,m)},a=(c,...h)=>{i.fillStyle=c,i.fillRect(...h)};for(let c=0;c<2;c++){let h=c*160;a("#232f38",0,h,1024,160),a("#ec8534",810,h+6,207,148),o(["KESTREL","DRIFT","GHOST"][e],45,h+127,133,713),o("0"+(c+1),840,h+128,138,152,"#1a2930"),a("#839098",9,h+9,8,142),a("#d9e4e6",40,h+12,727,4)}a("#e3e4d8",0,327,426,178),o("N L X U   7 5 8 6 3 1",16,377,40,391,"#14232c");for(let c=19;c<410;c+=7)a("#282e32",c,393,2+Math.sin(c*.6)*1.9,66);o("MAX GROSS   32 500 KG",19,493,27,379,"#14232c"),o("NORTHLINE",452,433,103,556),o("A R C T I C    F R E I G H T",468,488,38,517);for(let c=0;c<1e4;c++)a(c%3?"#0f1f2740":"#cbc09c55",c*337.178%1024,c*1.173%512,1+c%6,1);function l(c,h,d,u,m,y,M,x,v,b){let A=new En(m,y),w=A.attributes.uv;for(let p=0;p<w.count;p++)w.setXY(p,(M+w.getX(p)*v)/1024,1-(x+b*(1-w.getY(p)))/512);A.rotateY(u),A.translate(c,h,d),r.push(A)}return{beacon(c,h,d){s.push(c,h,d)},gate(c,h,d,u){l(c,h,d,u>0?0:Math.PI,8.13,1.26,3,u>0?4:164,1018,152)},cargo(c,h,d,u,m,y){for(let M of[-1,1]){let x=(v,b,A,w,...p)=>{let _=y+(M<0?Math.PI:0),f=Math.sin(_),g=Math.cos(_);l(c+g*v+f*(u+.13),b,h-f*v+g*(u+.13),_,A,w,...p)};x(-d*.61,m-.65,Math.min(1.04,d*.42),.43,4,332,416,169),d>2.6&&x(d*.21,1.34,Math.min(d,3.6),.99,449,334,572,167)}},finish(){let c=new Hi(t);c.colorSpace=tn,c.anisotropy=4;let h=new It(Zc(r),new On({map:c,alphaTest:.43}));h.receiveShadow=!0,n.add(h);let d=new Gt;d.setAttribute("position",new pt(s,3));let u=new Vi(d,new xn({transparent:!0,blending:pr,depthWrite:!1,vertexShader:`varying float gain;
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
     }`}));n.add(u)}}}function r0(n){for(let[e,t]of[-77,-47,-9,0,9,47,77].entries())for(let i=-475;i<476;i++){let r=i*.42,s=e===3?1.1:2.35,o=l=>t+s*Math.sin(l*.077+e*4)+.67*Math.sin(l*.17),a=.68+.26*Math.cos(r*.34+e)+.15*Math.sin(i*45);n.save(),n.translate(o(r),r),n.rotate(-Math.atan(o(r+.5)-o(r-.5)));for(let l of[-1,1])n.save(),n.translate(.96*l,0),n.fillStyle="rgba(72,108,144,"+.15*a+")",n.fillRect(-.36,-.22,.72,.46),n.fillStyle="rgba(54,79,115,"+.34*a+")",n.rotate(l*.35),n.fillRect(-.23,-.095,.46,.19),n.restore();n.restore()}}var Y_=`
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
}`,q_=`varying vec2 st;
void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,dn=Math.random,yi=K;function s0(n,e){let t=new En,i=new fr(Uint8Array.from({length:4096},()=>dn()*256),64,64,ho);i.wrapS=i.wrapT=Rr,i.magFilter=i.minFilter=un,i.needsUpdate=!0;let r=p=>(n.add(p),p.visible=!1,p),s=[],o=[],a=[],l=[],c=new ca(16744489,0,24,1.65);n.add(c);let h=0,d=new Kt,u=new yi(0,0,1),m=new nt,y=r(new ri(new pi,new Yt,380)),M=r(new ri(t,new xn({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-1,vertexShader:"varying vec2 st;void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 st;
   void main(){
    vec2 p=st*2.-1.;float v=atan(p.y,p.x);
    float d=length(p)+.055*sin(v*17.)+.087*cos(7.*v);
    float edge=smoothstep(.37,.53,d);
    gl_FragColor=vec4(mix(vec3(.014,.019,.028),vec3(.56,.63,.7),edge),1.-smoothstep(.4,.93,d));
    #include <colorspace_fragment>
   }`}),80));y.frustumCulled=M.frustumCulled=!1;function x(p,_,f,g,S){let E=s.find(R=>!R.visible);if(!E&&s.length<76&&(E=r(new It(t,new xn({uniforms:{phase:{value:0},field:{value:i},seed:{value:0},heat:{value:0}},vertexShader:q_,fragmentShader:Y_,transparent:!0,depthWrite:!1}))),s.push(E)),!E)return;let T=E.material.uniforms;T.heat.value=S,T.seed.value=dn()*47,E.position.copy(p),Object.assign(E,{visible:!0,velocity:_,size:f,life:g,age:0,spin:dn()*6})}function v(p,_,f,g,S,E,T){for(let R=0;R<f;R++){let L=new yi(dn()-.5,dn()-.4,dn()-.5).normalize();L.dot(_)<0&&L.reflect(_),L.addScaledVector(_,.18).multiplyScalar(S*(.34+dn()*.69)),a.length===y.instanceMatrix.count&&a.shift(),a.push({p:p.clone(),v:L,life:(.22+dn()*.42)*(S>12?1.75:1),color:g[R%g.length],size:E*(.45+dn()),hot:T})}}function b(p,_){if(p.k==="collapse")for(let L of l){let C=L.matrix.elements;Math.abs(C[12]-p.x)<7.5&&Math.abs(C[14]-p.z)<6.5&&C[13]<(p.house?13:5)&&(L.life=0)}if(p.k==="fire"||p.k==="arrival")for(let[L,C,D,N,z]of p.impacts||[]){if(p.i!==_&&["suit","vehicle"].includes(N))continue;let B=new yi;z&&B.setComponent(Math.abs(z)-1,Math.sign(z));let V=N==="snow"||N==="ice",se=N==="pine"||N==="lodge",he=["freight","door","rail","vehicle","crane","case"].includes(N),De=new yi(L,C,D).addScaledVector(B,N==="freight"?.104:N==="snow"?.052:.03),Oe=p.gun===7?2.2:p.gun===1?1.55:p.gun===3?.74:1;z&&!["pine","door"].includes(N)&&(l.length===80&&l.shift(),d.position.copy(De),d.quaternion.setFromUnitVectors(u,B),d.rotateZ(dn()*6),d.scale.setScalar(Oe*(V?.29:.21)),d.updateMatrix(),l.push({matrix:d.matrix.clone(),life:V?6:24}));let ae=V?[14874879,8826325,16777215]:se?[8934960,13804398,4731430]:he?[16757049,16740387,16775365]:N==="suit"?[16304539,5596538,13625851]:[11188167,5854552,15002354];v(De,B,p.gun===3?5:he?17:11,ae,he?10:5,he?.022*Oe:.044*Oe,he),x(De,B.clone().multiplyScalar(.56).add(new yi(.23,.61,0)),Oe*(V?1.3:.8),V?.61:.37,V?-1:0)}if(!["blast","burst","pulse"].includes(p.k))return;let f=p.k==="blast",g=p.k==="pulse"&&p.type!==4,S=f?1.48:g?.53:.91,E=new yi(p.x,p.y+.52,p.z);for(let L=0;L<(g?5:11);L++){let C=L*2.4,D=dn()*1.55*S,N=new yi(Math.cos(C)*D,dn()*1.7*S,Math.sin(C)*D);x(E.clone().addScaledVector(N,.52),N.add(new yi(.45,1.47,0)),S*(3+dn()*4),g?.89:1.25+dn()*1.1,g?-1:1)}let T=new yi;v(E,T,95,g?[13236991,5229300]:[16774565,16752676,16731919],20*S,.043,!0),v(E,T,34,[3490646,1778740,10001824],14*S,.13,!1);let R=o.find(L=>!L.visible);!R&&o.length<6&&(R=r(new It(new ts(.94,1,64),new Yt({transparent:!0,side:nn,depthWrite:!1,blending:pr}))),o.push(R)),R&&(R.position.copy(E),R.rotation.x=-Math.PI/2,R.material.color.set(g?8977151:16763783),R.age=0,R.visible=!0,R.radius=S*8),c.position.copy(E),c.color.set(g?9038591:16746795),c.intensity=S*120,h=Math.max(h,.047*S*Math.max(0,1-e.position.distanceTo(E)/28))}let A=-1;function w(p,_){if(_.time-A>.14){A=_.time;for(let g of _.fires)if(_.time>=g.start){let S=Br(g.line);for(let E=0;E<=S;E+=3.4){let T=Ta(g.line,E),R=T.x+(dn()-.5)*3,L=T.z+(dn()-.5)*3,C=tt(R,L,_.map);for(let N of _.ceilings)Math.abs(R-N.x)<N.w&&Math.abs(L-N.z)<N.d&&(C=Math.max(C,N.h));let D=new yi(R,C+.6,L);x(D,new yi(.5,4+dn()*2,.18),5+dn()*2,.79,1),v(D,new yi(0,1,0),2,[16759361,16730640],6,.034,!0)}}}c.intensity*=Math.exp(-p*9),e.rotateX((dn()-.5)*h),e.rotateZ((dn()-.5)*h),h*=Math.exp(-p*7);for(let g of s)if(g.visible){let S=(g.age+=p)/g.life;if(S>=1){g.visible=!1;continue}g.material.uniforms.phase.value=S,g.position.addScaledVector(g.velocity,p),g.scale.setScalar(g.size*(.2+.53*(1-Math.exp(-S*10))+.44*S)),g.quaternion.copy(e.quaternion),g.rotateZ(g.spin+S*.55)}for(let g of o)if(g.visible){let S=(g.age+=p)/.49;g.scale.setScalar(g.radius*Math.sqrt(S)),g.visible=S<1,g.material.opacity=.69*(1-S)}let f=0;for(let g=a.length-1;g>=0;g--){let S=a[g];if((S.life-=p)<=0){a.splice(g,1);continue}S.v.y-=p*13,S.p.addScaledVector(S.v,p),S.v.multiplyScalar(Math.exp(-p*1.8));let E=S.size*Math.min(1,S.life*7);d.position.copy(S.p),d.quaternion.setFromUnitVectors(u,S.v.clone().normalize()),d.scale.set(E,E,S.hot?E*(1+S.v.length()*.72):E*1.55),d.updateMatrix(),y.setMatrixAt(f,d.matrix),y.setColorAt(f++,m.set(S.color))}y.visible=!!f,y.count=f,f&&(y.instanceMatrix.needsUpdate=y.instanceColor.needsUpdate=!0),f=0;for(let g=l.length-1;g>=0;g--)(l[g].life-=p)<=0?l.splice(g,1):M.setMatrixAt(f++,l[g].matrix);M.count=f,M.visible=!!f,M.instanceMatrix.needsUpdate=!0}return{event:b,draw:w,dispose(){i.dispose(),y.dispose(),M.dispose()}}}function o0(n){let e=Array.from({length:6},Pm),t=new Kt,i=new nt,r=new nt(15017499),s=new nt(16768323),o=new ri(new En(.246,.49).rotateX(-Math.PI/2),new xn({depthWrite:!1,transparent:!0,vertexShader:`varying vec2 coords;varying vec3 tint;
   void main(){coords=uv;tint=instanceColor;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 coords;varying vec3 tint;
   void main(){
    vec2 p=coords*2.-1.;
    float sole=length(vec2(p.x,(p.y-.35)*1.56));
    float heel=length(vec2(p.x*1.29,(p.y+.63)*2.85));
    float edge=min(sole,heel);
    float tread=step(.23,fract((p.y-.23*abs(p.x))*4.));
    gl_FragColor=vec4(tint*(.52+.48*tread),(1.-smoothstep(.82,1.,edge))*tint.r);
    #include <colorspace_fragment>
   }`}),384);return o.frustumCulled=!1,o.visible=!1,n.add(o),{dispose(){o.dispose()},draw(a,l,c){let h=0;for(let d of a.players)if(d.i%2!==l.i%2)for(let u of e[d.i](a.time,l,d)){let m=(b,A)=>u.roof?u.y:tt(b,A,a.map),y=m(u.x,u.z),M=(m(u.x+.2,u.z)-m(u.x-.2,u.z))/.4,x=(m(u.x,u.z+.2)-m(u.x,u.z-.2))/.4;t.position.set(u.x,y+.068,u.z),t.quaternion.setFromUnitVectors(new K(0,1,0),new K(-M,1,-x).normalize()),t.rotateY(-u.yaw),t.updateMatrix();let v=Math.max(0,1-(a.time-u.at)/10);o.setMatrixAt(h,t.matrix),o.setColorAt(h++,i.copy(r).lerp(s,v*v).multiplyScalar(Math.min(1,v*3)))}o.visible=h>0,o.count=h,h&&(o.instanceMatrix.needsUpdate=o.instanceColor.needsUpdate=!0)}}}var ps=new Map,Jc=new Map;function Qe(n,e=0,t=0,i=0){let r=new lr;return n.add(r),r.position.set(e,t,i),r}function mn(n,e,t,i,r,s,o,a,l,c=0,h=0,d=0){Jc.has(e)||Jc.set(e,e==="edge"?new Ca(1,1,1,1,.095):e==="box"?new pi:e==="orb"?new Dr(1,16,12):e==="puff"?new Wi(1,0):e==="ring"?new to(.54,.105,9,32):e==="cyl"?new es(1,1,1,16):new ia(1,1,e==="peak"?5:12)),ps.has(t)||ps.set(t,t===it?new Yt({color:t}):new On({color:t}));let u=new It(Jc.get(e),ps.get(t));return n.add(u),u.position.set(i,r,s),u.scale.set(o,a,l),u.rotation.set(c,h,d),u}var pe=(n,...e)=>mn(n,"edge",...e),Y=(n,...e)=>mn(n,"box",...e),St=(n,...e)=>mn(n,"orb",...e),je=(n,...e)=>mn(n,"cyl",...e),Ra=(n,...e)=>mn(n,"cone",...e),jc=(n,...e)=>mn(n,"ring",...e);function Ft(n){let e=[],t=n.matrixWorld.clone();n.updateWorldMatrix(!0,!0),t.copy(n.matrixWorld).invert(),n.traverse(r=>{if(!r.isMesh)return;let s=r.geometry.index?r.geometry.toNonIndexed():r.geometry.clone();s.applyMatrix4(t.clone().multiply(r.matrixWorld)),s.deleteAttribute("uv");let o=new Float32Array(s.attributes.position.count*3),a=r.material.color.clone();r.material.isMeshBasicMaterial&&a.multiplyScalar(2.9);for(let l=0;l<o.length;l+=3)a.toArray(o,l);s.setAttribute("color",new rn(o,3)),e.push(s)}),n.clear();let i=new It(Zc(e),new On({vertexColors:!0}));return i.castShadow=i.receiveShadow=!0,n.add(i),i}var it=16760412,pn=14806522,Pe=5662069,Lt=1251872,Me=2371645,Nt=922910,ms=2246234,mt=15688994,jt=12701146,jn=11962450,Ee=Math.PI;function xt(n,e,t,i,r,s=r){let o=new K(...t),a=new K(...i).sub(o),l=Y(n,e,...o.addScaledVector(a,.5).toArray(),r,a.length(),s);return l.quaternion.setFromUnitVectors(new K(0,1,0),a.normalize()),l}function Z_(n,e,t){let i=Qe(n,e.x,0,e.z),r=[12013348,1535369,9662795][t],s=[8491675,5795460,8221032][t];for(let o of e.parts){let a=o.x-e.x,l=o.z-e.z,c=2*o.w,h=2*o.d,d={tread:Pe,roof:pn,deck:4542037,divider:Me,sill:s,post:Me,lintel:r}[o.k]||s;Y(i,d,a,(o.h+o.base)/2,l,c,o.h-o.base,h),o.k==="tread"&&(Y(i,Me,a,o.h+.008,l,c,.016,.294),Y(i,it,a,o.h+.022,l+Math.sign(a)*.112,c-.22,.031,.038)),o.k==="sill"&&Y(i,Me,a,o.h-.04,l,c,.095,h+.14)}Y(i,Pe,0,.012,0,11.4,.024,11.4);for(let o=0;o<e.levels;o++){let a=o*4;for(let l of[-1,1]){let c=Qe(i,0,a,l*5.8);c.rotation.y=l===1?0:Ee,Y(c,Me,0,3.82,.26,12.28,.31,.36),Y(c,pn,0,3.99,.27,12.37,.082,.4);for(let d of[-1,1]){Y(c,Me,d*5.67,1.83,.16,.67,3.66,.49),Y(c,jt,d*5.67,2.06,.41,.16,1.68,.024);for(let u=0;u<3;u++)Y(c,Me,d*4,.23+u*.25,.21,3.2,.031,.031)}if(!o)for(let d of[-1,1]){Y(c,it,0,3.23,d*.34,3.78,.105,.12);for(let u of[-1,1])Y(c,r,2.14*u,1.5,d*.31,.2,3,.17)}let h=Qe(i,l*5.8,a,0);h.rotation.y=l*Ee/2,Y(h,r,0,3.12,.22,11.5,.98,.05);for(let d=-5;d<=5;d++)Y(h,Pe,d,1.98,.27,.073,3.96,.1);for(let d of[-1,1]){Y(i,Me,0,a+3.68,d*3.75,3.5,.15,.44),Y(i,it,0,a+3.58,d*3.75,3.2,.045,.3),Y(i,Me,0,a+.036,d*4.44,3.98,.03,1.27);for(let u=-2;u<=2;u++)Y(i,Pe,u*.71,a+.053,d*4.44,.065,.014,1.26)}for(let d=0;d<=o;d++)for(let u of[-.25,.25])Y(c,it,(d-o/2)*.3,3.15,u,.15,.47,.045);for(let d=0;d<=o;d++)Y(h,it,(d-o/2)*.34,2,-.24,.16,1.16,.055)}if(o<e.levels-1){let l=o?-1:1;for(let c=0;c<3;c++)for(let h of[-1,1])xt(i,it,[l*4.05+h*.55,a+.07,l*(4.7-.44*c)],[l*4.05,a+.07,l*(4.41-.44*c)],.09);Y(i,r,l*2.6,a+4.89,0,.25,.21,6.04),xt(i,jn,[l*5.41,a+1,l*3],[l*5.41,a+5,-l*3],.096);for(let c of[-1,1])Y(i,it,l*2.6,a+2.5,c*3.01,.13,4.8,.031)}}return Ft(i),i}function J_(n,e){for(let p of n.halls)p.shell=Z_(e,p,n.map);let t=91,i=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,r=Qe(e),s=Qe(e),o=i0(e,n.map),a=new oa,l=a.load("snow.webp");l.wrapS=l.wrapT=Rr,l.colorSpace=tn,l.anisotropy=4;let c=Km(a,l),h=c.coat,d=Qm(e,a,n.map,()=>{Kc.shadowMap.needsUpdate=!0});$m(e,n.map,h);let u=a.load("range.webp");u.wrapS=Pr,u.repeat.set(2,1),u.colorSpace=tn;let m=new It(new Dr(505,96,64),new Yt({side:Pn,map:u,color:[16775672,8492992,13952760][n.map],fog:!1})),y=m.geometry.attributes.uv;for(let p=0;p<y.count;p++){let _=y.getY(p)-.5;y.setY(p,.45+.55*Math.tanh(_*5.6))}m.rotation.y=.86,m.visible=!!u.image,e.add(m),m.userData.surfaces=c;let M=document.createElement("canvas");M.width=1024,M.height=2048;let x=M.getContext("2d");x.fillStyle="#fff",x.fillRect(0,0,1024,2048),x.translate(512,1024),x.scale(4,2048/448);for(let p=-88;p<88;p+=2)for(let _=-160;_<160;_+=2)Wn(p,_,n.map)<-.8&&(x.fillStyle="#98bfd3",x.fillRect(p,_,2.03,2.03));r0(x);for(let p of n.walls)if(!(p.hall!=null||p.base||p.hut!=null))for(let _=0;_<7;_++){let f=_*.35;x.fillStyle="rgba(22,47,76,.115)",x.fillRect(p.x-p.w-f,p.z-p.d-f,2*(p.w+f),2*(p.d+f))}for(let p of n.caves){let _=x.createLinearGradient(p.x-6,p.z,p.x+6,p.z);_.addColorStop(0,"#235c82"),_.addColorStop(.5,"#6bb4c9"),_.addColorStop(1,"#22618a"),x.fillStyle=_,x.fillRect(p.x-10,p.z-p.d,20,p.d*2);for(let f=-1;f<=1;f+=2)x.fillStyle="#94dbea",x.fillRect(p.x-4,p.z+f*(p.d+1),8,.46)}let v=new En(256,448,128,224),b=v.attributes.position;for(let p=0;p<b.count;p++)b.setZ(p,Wn(b.getX(p),-b.getY(p),n.map));v.computeVertexNormals();let A=new It(v,new On({map:new Hi(M),color:14740983}));A.receiveShadow=!0,A.rotation.x=-Ee/2,e.add(A),A.material.map.colorSpace=tn,A.material.map.anisotropy=4,h(A.material,"ground");for(let p of[1,-1]){let _=Qe(r,48*p,0,47*p);p<0&&(_.rotation.y=Ee),Y(_,Pe,0,2.49,-5,10,5,10),Y(_,Pe,0,2.32,9,10,.36,Math.hypot(18,5),Math.atan(5/18));for(let f=0;f<18;f++){Y(_,Me,0,5.02-f*5/18,f,9.9,.058,.14,.27);for(let g of[-1,1])Y(_,f%3?jt:mt,g*4.3,5.05-f*5/18,f,.38,.03,.87,.27)}}for(let p=0;p<4;p++){let _=Qe(r);_.rotation.y=p*Ee/2;let f=p%2?200:n.span,g=p%2?n.span:200;for(let S=-f;S<f;S+=8){let E=p%2?Wn(g,-S,n.map):0;Y(_,Pe,S,E+1,g+.5,.23,3.3,.23),Y(_,mt,S,E+2.3,g+.5,.29,.4,.29);for(let T of[.5,1.7])xt(_,Pe,[S,E+T,g+.5],[S+8,T+(p%2?Wn(g,-S-8,n.map):0),g+.5],.09);for(let T=0;T<(n.map===2?5:3);T++){let R=S+i()*8,L=g+2+i()*9,C=Math.cos(_.rotation.y),D=Math.sin(_.rotation.y),N=C*R+D*L,z=C*L-D*R;d.pine(N,Wn(N,z,n.map),z,6+i()*(n.map===2?15:11),!0)}}}if(n.hold)for(let p=0;p<64;p++){let _=Qe(r);_.rotation.y=2*Ee*p/64,Y(_,it,0,.082,Xn.r,1.07,.14,.29),p%8===0&&(je(_,Me,0,.76,Xn.r,.105,1.54,.105),je(_,it,0,1.32,Xn.r,.133,.67,.133))}function w(p,_,f,g){let S=Qe(p,_,2.24,f);S.rotation.y=g,Y(S,Me,0,0,0,1.13,1.39,.074);for(let E of[-1,1]){Y(S,it,E*.536,0,.052,.055,1.39,.04);for(let T of[-.2,.25])xt(S,7471079,[E*.353,T-.14,.064],[0,T+.15,.064],.135,.065)}}for(let p of n.roofs){if(p.building){if(p.hatch){let f=Qe(n.halls[p.hall].shell,p.hatch.x-p.x,p.h-4.06,p.hatch.z-p.z);for(let g of[-1,1])Y(f,mt,g*.59,2,0,.086,4,.1),Y(f,it,g*.71,4.02,0,.08,.04,1.46),Y(f,jn,0,4.02,g*.7,1.45,.04,.08);for(let g=0;g<10;g++)Y(f,jt,0,.25+g*.365,0,1.22,.066,.1);Y(f,Me,0,3.75,0,1.5,.06,1.5),Y(f,Me,0,4,0,1.42,.04,1.41),Ft(f)}continue}let _=Qe(r,p.x,0,p.z);if(p.j<0&&(_.rotation.y=Ee),p.crane){for(let f of[-1,1]){for(let g of[-1,1]){Y(_,mt,.64*g,7.46,f*3.83,.15,14.92,.16);for(let S of[1.1,5.4,9.6,13.77])Y(_,Me,.64*g,S,f*2.83,.13,.14,2);Y(_,it,.63*g,2.4,f*3.94,.12,1,.09)}w(_,0,f*3.98,f<0?Ee:0);for(let g=.25;g<14.45;g+=.4)Y(_,jt,0,g,f*3.85,1.24,.09,.15);Y(_,mt,0,13.82,3.68*f,7.36,.24,.1),Y(_,mt,3.68*f,13.82,0,.1,.24,7.36);for(let g=-3;g<=3;g+=1.5)Y(_,it,g,13.82,3.75*f,.7,.13,.08),Y(_,it,3.75*f,13.82,g,.08,.13,.7)}continue}if(p.tower){for(let f of[-1,1]){for(let g of[-1,1]){Y(_,mt,7.48*f,7.64,.6*g,.16,15.28,.14),Y(_,Pe,6*f,7,4*g,.84,14,.84);for(let S=1;S<14;S+=4)Y(_,mt,6*f,S,4*g,.9,.39,.9)}w(_,7.68*f,0,f*Ee/2);for(let g=.23;g<14.9;g+=.39)Y(_,jt,f*7.52,g,0,.17,.087,1.24);for(let g of[6.4,13.7]){Y(_,Me,0,g,4*f,12.75,.43,.74),Y(_,Pe,6*f,g,0,.66,.46,8.4);for(let S of[-1,1])xt(_,Pe,[-6*S,g-6,4*f],[6*S,g,4*f],.22),xt(_,Pe,[6*f,g-6,-4*S],[6*f,g,4*S],.22)}Y(_,mt,0,14.1,5.31*f,14.6,.29,.1);for(let g=-5;g<=5;g+=2)Y(_,it,g,14.1,5.38*f,.85,.13,.12)}je(_,Me,3.7,18,2,.075,5.8,.075),St(_,it,3.7,20.95,2,.18,.21,.18),Y(_,mt,2.83,20.3,2,1.76,.85,.08),Y(_,jt,2.83,20.3,2,.3,.85,.1);continue}for(let f of[-1,1]){Y(_,mt,-7.49,2.68,f*.63,.14,5.34,.14);for(let g of[1,3.6])Y(_,Me,-7.23,g,f*.63,.51,.15,.15);Y(_,Pe,f*6.9,2.17,5.31,.25,4.4,.24),Y(_,it,f*5.45,4.12,5.38,1.95,.18,.18),Y(_,mt,f*4,5.16,-5.12,5.45,.18,.05)}w(_,-7.66,0,-Ee/2);for(let f=.24;f<4.75;f+=.39)Y(_,jt,-7.52,f,0,.15,.082,1.28);for(let f of[[1,5],[6.65,1]]){let g=Qe(_,f[0],0,f[1]);f[0]>3&&(g.rotation.y=Ee/2);for(let S of[-1,1]){Y(g,Me,2.11*S,1.55,0,.25,3.1,.84);for(let E=0;E<6;E++)Y(g,mt,2.11*S,.26+E*.47,0,.26,.2,.85,0,0,-.34)}Y(g,Me,0,3.21,0,4.62,.41,1);for(let S of[-1,1])Y(g,it,0,3.24,.51*S,2.9,.107,.07)}}for(let p of n.solid){if(p.hall!=null||p.hut!=null||["door","cliff","spire","vault"].includes(p.k))continue;let{k:_,x:f,z:g,w:S,d:E,h:T,base:R}=p;if(_==="pine"){d.pine(f,Wn(f,g,n.map),g,8.5+i()*3);continue}let L=Qe(r,f,R,g);T-=R,S<E&&(L.rotation.y=Ee/2,[S,E]=[E,S]);let C=["lab","lodge","radar","shed"].includes(_),D=C?[9872817,4544880,6636601][n.map]:_==="freight"?[10963763,2775408,5333093,8806977][Math.floor(i()*4)]:_==="crane"?14710816:_==="case"?5067852:8622235;if(_==="rock"){let N=new Ca(2,2,2,3,.57),z=N.attributes.position;for(let V=0;V<z.count;V++){let se=z.getX(V),he=z.getY(V),De=z.getZ(V),Oe=.99+.047*Math.sin(6*se+5*De+g)*Math.cos(6*he+f)-.08*he;z.setXYZ(V,se*Oe,Math.min(1,he+.087*Math.sin(4*se+3*he+g)*Math.cos(4*De+f)),De*Oe)}N.deleteAttribute("uv"),N.deleteAttribute("normal");let B=mn(s,"puff",Pe,f,R+T*.32,g,p.w,T*.68,p.d);B.geometry=Zu(N),B.geometry.computeVertexNormals();for(let V=0;V<3;V++)mn(s,"orb",Pe,f+Math.cos(2.1*V+f)*p.w*.79,R+T*.1,g+Math.sin(2.1*V+f)*p.d*.79,p.w*.32,T*(.22+.06*V),p.d*.29);continue}if(_==="freight"&&o.cargo(f,g,S,E,T,L.rotation.y),Y(L,D,0,T/2,0,S*2,T,E*2),Y(L,pn,0,T+.035,0,S*2+.07,.09,E*2+.07),!((_==="rail"||_==="barrier"||_==="roof")&&(Y(L,_==="barrier"?mt:Me,0,T-.19,0,S*2+.05,.15,E*2+.06),_==="rail"))){if(_==="crane"&&(Y(L,D,0,T-1,-9,2,1.2,26),Y(L,Me,0,T-.8,-18,1,1.6,2),Y(L,Lt,0,T-3.5,-18,.07,5,.07),Y(L,mt,0,T-6,-18,1,.6,1),Y(L,Pe,0,T+1,0,3,2,4),xt(L,Pe,[0,T+2,0],[0,T,-20],.11)),_==="lab"||_==="shed"){let N=Qe(L,-S*.54,T,-E*.47);for(let z of[-1,1]){xt(N,Pe,[z*.97,0,0],[z*.32,8,0],.106);for(let B=0;B<4;B++)xt(N,Pe,[z*(.97-.163*B),2*B,0],[-z*(.81-.163*B),2*B+2,0],.064)}Y(N,Lt,0,7.15,0,1.73,.12,.12),Y(N,it,0,8.24,0,.19,.19,.19),xt(N,Pe,[0,0,0],[0,10,0],.07),o.beacon(...N.localToWorld(new K(0,8.24,0)).toArray())}if(_==="radar"){je(L,Me,0,T+.66,0,3.75,1.32,3.75),mn(L,"puff",pn,0,T+3,0,5.7,5.7,5.7).geometry=K_;for(let N=0;N<10;N++)Y(L,N%2?it:Pe,Math.cos(N*Ee/5)*3.78,T+.85,Math.sin(N*Ee/5)*3.78,.25,.25,.25)}if(C)if(Y(L,Me,0,T-.25,0,S*2+.36,.4,E*2+.36),_==="lodge"){for(let N of[-1,1])for(let z=0;z<12;z++)Y(L,D,N*(S-.04),T+z*.18,0,.13,.19,2*E*(1-z/12));for(let N of[-1,1])Y(L,pn,0,T+1.05,N*E*.52,2*S+1,.33,E*1.25,N*Math.atan(2.3/E));Y(L,Lt,S*.5,T+.9,1,.9,3.6,.86)}else{Y(L,Pe,S*.42,T+.71,0,3,1.4,2.7),Y(L,pn,S*.42,T+1.44,0,3.15,.13,2.88);for(let N=0;N<6;N++)Y(L,Me,S*.42,T+.3+N*.15,1.37,2.61,.077,.04);Y(L,Pe,-S+.8,T+3,0,.14,6,.14);for(let N=0;N<4;N++)Y(L,N===3?it:Pe,-S+.8,T+4.4+N*.5,0,N===3?.28:1.5,.16,.16)}for(let N of[-1,1]){let z=Qe(L,0,0,E*N);if(N===-1&&(z.rotation.y=Ee),C){for(let B=-S+.2;B<S;B+=.57)Y(z,D,B,T/2,.024,.058,T,.064);Y(z,Me,0,.4,.06,S*2,.8,.14),Y(z,_==="lodge"?3288619:mt,0,T-1,.056,S*2,.48,.14);for(let B=-S+.7;B<S-1.6;B+=2.35){Y(z,Me,B+1,T-2.1,.105,2.21,1.33,.14);for(let V of[-1,1])Y(z,i()<.19?it:ms,B+1+.51*V,T-2.1,.186,.925,1.09,.04);Y(z,pn,B+1,T-2.78,.19,2.26,.1,.25)}Y(z,Pe,0,1.5,.2,2,3,.23),Y(z,Lt,0,1.41,.32,1.69,2.79,.12),Y(z,it,0,2.97,.39,1.48,.117,.19),o.beacon(...z.localToWorld(new K(0,2.97,.5)).toArray()),Y(z,jn,.5,1.2,.38,.29,.07,.15)}if(_==="freight"||_==="case"){for(let B=-S+.25;B<S;B+=.4)Y(z,new nt(D).multiplyScalar(.72).getHex(),B,T/2,.035,.19,T-.24,.087);for(let B of[-1,1])Y(z,Me,B*(S-.12),T*.5,.066,.18,T,.16),Y(z,_==="case"?jn:jt,B*(S-.32),T-.4,.108,.24,.39,.04),Y(L,Me,S*N,T*.5,B*E*.53,.08,T,.11);for(let B=0;B<=T;B+=2.7)Y(z,Me,0,B,.05,S*2,.14,.14);if(_==="freight"){for(let B of[-1,1]){Y(z,Pe,B*(S-.28),T*.5,.14,.07,T-.06,.08);for(let V of[.43,1.98])Y(z,Me,B*(S-.27),V,.18,.24,.14,.12);Y(z,jn,B*(S-.27),.9,.2,.1,.28,.08)}continue}Y(z,jt,-S*.55,T-.7,.11,1,.62,.05);for(let B=0;B<4;B++)Y(z,Me,-S*.55,T-.52-.1*B,.14,.8-B%2*.25,.045,.03)}if(_==="lintel"&&S>9&&Math.abs(g)===163){for(let B of[.13,T-.17])Y(z,Me,0,B,.12,2*S,.28,.33),Y(z,Pe,0,B,.31,2*S,.066,.09);for(let B of[-1,1]){for(let V=0;V<4;V++){let se=4.25+V*1.9;Y(z,Me,B*se,T*.5,.12,.2,T,.27),xt(z,Pe,[B*se,V%2?.26:T-.26,.14],[B*(se+1.9),V%2?T-.26:.26,.14],.21,.21)}Y(z,Me,B*11.7,T*.5,.16,.57,T,.3);for(let V=0;V<5;V++)Y(z,V%2?Nt:mt,B*11.7,.54+V*.43,.325,.57,.28,.04,0,0,-B*.33);Y(z,Lt,B*4.33,T-.69,.29,.77,.54,.36),Y(z,it,B*4.33,T-.71,.49,.57,.28,.05);for(let V=0;V<4;V++)Y(z,Nt,B*4.33-.24+V*.16,T-.71,.53,.028,.34,.03);Y(z,mt,B*4.34,.84,.268,.18,.8,.09)}Y(z,Me,0,T*.5,.105,8.24,1.47,.24),o.gate(f,R+T*.5,g+N*(E+.25),N);for(let B of[-1,1])o.beacon(f+4.33*B,R+T-.71,g+N*(E+.57));continue}if(_==="wall"||_==="lintel"){for(let B=-S+.25;B<S;B+=2.1)Y(z,Pe,B,T*.5,.03,.16,T,.07);Y(z,mt,0,T-.52,.05,2*S,.25,.08)}}}}for(let p of n.pads)if(p.type==="tank"){let _=Qe(r,p.x,.015,p.z);Y(_,Pe,0,0,0,5.8,.05,7.5);for(let f of[-1,1])for(let g=-3;g<=3;g++)Y(_,it,f*2.53,.04,g,.56,.05,.48,0,-f*.3)}for(let p of n.pads)if(p.type==="heli"){let _=Qe(r,p.x,.01,p.z);je(_,Pe,0,0,0,5.2,.04,5.2);for(let f of[-1,1])Y(_,jt,f,.032,0,.48,.02,3.7);Y(_,jt,0,.032,0,2,.02,.43);for(let f=0;f<32;f++){let g=f*Ee/16;Y(_,f%4?jt:mt,4.6*Math.sin(g),.032,4.6*Math.cos(g),.89,.03,.26,0,g)}}lM(e,r,n,h),h(Ft(r).material),d.finish(),o.finish(),s.children.length&&h(Ft(s).material,"ridge");for(let p of[-1,1]){let _=document.createElement("canvas");_.width=512,_.height=160;let f=_.getContext("2d");f.fillStyle="#18242f",f.fillRect(0,0,512,160),f.fillStyle="#e8edef",f.font="bold 92px Arial",f.fillText(["KST","DRF","GHP"][n.map]+"    "+(p>0?"01":"02"),25,103),f.fillStyle="#e17834";for(let S=0;S<10;S++)f.fillRect(24+47*S,124,33,11);let g=new It(new En(3.34,1.04),new On({map:new Hi(_)}));e.add(g),g.rotation.y=p===1?0:Ee,g.position.set(3*p,1.59,56.64*p)}return m}var K_=new Wi(1,3);function j_(n){let e=Qe(n),t=Qe(e),i=5465695,r=11846338;pe(t,Me,0,.8,0,3.52,1.14,5.45),pe(t,i,0,1.26,0,3.85,.56,5.64),pe(t,r,0,1.36,-2.77,3.68,.26,.94,-.42),pe(t,Pe,0,.97,-2.91,2.46,.35,.25);for(let a of[-1,1]){pe(t,Lt,1.59*a,.57,0,.94,1.03,5.43);for(let l=-3;l<=3;l++)je(t,Pe,2.056*a,.57,l*.737,.378,.086,.378,0,0,Ee/2),je(t,Me,2.111*a,.57,l*.737,.184,.06,.184,0,0,Ee/2);for(let l=0;l<17;l++)pe(t,Nt,1.64*a,.082,(l-8)*.33,.99,.14,.26);for(let l=-2;l<=2;l++)pe(t,l===0?r:i,2.07*a,1.22,l*1.05,.19,.74,1),pe(t,Me,2.17*a,1.3,l*1.05,.045,.073,.82);pe(t,it,1.52*a,1.36,-3.03,.33,.17,.1),pe(t,mt,1.44*a,1.26,2.85,.39,.135,.081)}for(let a=0;a<10;a++)pe(t,Lt,0,1.56,1.24+a*.14,2.1,.05,.07);Ft(t);let s=Qe(e,0,1.52,0);e.turret=s,je(s,Me,0,.12,0,1.49,.28,1.55),pe(s,i,0,.59,.19,2.67,.87,2.82),pe(s,r,0,1.02,.19,2.64,.11,2.79);for(let a of[-1,1])pe(s,Pe,a*1.32,.57,0,.34,.79,2.6,0,a*.11,a*.23),pe(s,r,a*.77,.68,-1.25,1.16,.65,.43,-.28,-a*.22),pe(s,mt,a*1.51,.58,.52,.088,.48,.33),je(s,Nt,a*.67,1.21,1.15,.023,1.97,.023);je(s,Me,.46,1.13,.49,.56,.16,.56),pe(s,ms,-.51,1.23,-.49,.77,.32,.43),Ft(s);let o=Qe(s,0,.61,-1.26);e.gun=o,je(o,Me,0,0,-1.72,.165,3.94,.165,Ee/2);for(let a of[.2,.81,2.86,3.56])je(o,a===2.86?mt:Pe,0,0,-a,.217,.24,.217,Ee/2);return je(o,Nt,0,0,-3.7,.119,.024,.119,Ee/2),Ft(o),e}function $_(n){let e=Qe(n),t=Qe(e),i=8778700;Y(t,Nt,0,.56,-.82,3.4,.43,.24),Y(t,Me,0,.39,-.738,2.75,.087,.12),Y(t,Lt,0,-.5,-.82,3.6,.47,.22),Y(t,Pe,0,-.293,-.73,2.5,.07,.17),Y(t,Me,0,-.351,-.673,1.96,.105,.18,-.26);for(let s of[-1,1]){Y(t,Me,.97*s,0,-.79,.44,1.1,.19,0,.22*s,-.15*s),xt(t,Pe,[s*.69,.38,-.75],[s*.815,-.31,-.75],.061,.075);for(let o=-4;o<=4;o++)je(t,Pe,o*.16,.374,-.661,.015,.034,.015,Ee/2);Y(t,Nt,s*.414,-.337,-.577,.335,.184,.036,-.21),Y(t,ms,s*.414,-.329,-.549,.286,.14,.024,-.21);for(let o=0;o<10;o++)Y(t,o>7?it:i,s*(.3+o*.026),-.3,-.534,.018,.037,.01);for(let o=0;o<3;o++)Y(t,Pe,s*.394,-.338-o*.013,-.521,.19-.031*o,.006,.008),Y(t,mt,s*(.196+o*.027),-.329,-.54,.018,.034,.013);for(let o=0;o<7;o++)Y(t,Nt,s*(.56+o*.019),-.317,-.542,.012,.079,.054,-.23);for(let o=0;o<3;o++)je(t,o===2?mt:Pe,s*(.072+o*.052),-.305,-.56,.018,.061,.018,Ee/2);for(let o=0;o<8;o++)Y(t,o%3?Me:it,s*(.29+o*.035),.339,-.69,.024,.012,.01)}Y(t,Nt,0,.347,-.655,.36,.095,.077);for(let s=-5;s<=5;s++)Y(t,s===0?it:i,.022*s,.331,-.611,.006,s%2?.013:.024,.005);Ft(t);let r=Qe(e,0,-.33,0);e.barrel=r,je(r,Pe,0,0,-1.83,.104,1.7,.104,Ee/2);for(let s of[-1.15,-1.71,-2.12,-2.54])je(r,s===-2.12?mt:Me,0,0,s,.118,.087,.118,Ee/2);return Ft(r),e}function Q_(n){let e=Qe(n),t=Qe(e),i=Qe(e,0,1.49,-1.17),r=[],s=16052956;St(t,s,0,1.07,0,.64,.74,1.4),St(t,s,0,1.39,-.78,.6,.61,.82),St(t,pn,0,1.12,1.28,.21,.23,.18),St(i,s,0,0,-.22,.47,.47,.56),St(i,14868172,0,-.09,-.66,.31,.25,.34),St(i,Nt,0,-.04,-.94,.17,.11,.1);for(let o of[-1,1]){St(i,s,o*.35,.35,-.14,.14,.15,.1),St(i,Me,o*.35,.35,-.2,.071,.08,.048),St(i,Nt,o*.24,.09,-.68,.06,.054,.052);for(let a of[-1,1]){let l=Qe(e,.39*o,.94,.85*a);St(l,s,0,-.31,0,.26,.62,.32),St(l,pn,0,-.8,-.085,.25,.15,.37),Ft(l),r.push({leg:l,phase:o*a})}}return Ft(t),Ft(i),o=>{if(e.visible=!!o,!o)return;let a=Math.sin(o.walk);e.position.set(o.x,o.y+.04*Math.abs(a),o.z),e.rotation.y=-o.yaw,i.rotation.x=o.swipe?.43*Math.sin(o.swipe*5):.08*a,t.rotation.x=o.swipe?.16:0;for(let{leg:l,phase:c}of r)l.rotation.x=a*.55*c}}function c0(n,e,t=-1){let i=h0(n,e,t),r=Qe(i),s=Qe(i,0,4.65,0),o=e?4781020:16738358;for(let l of[-1,1])Y(r,o,l*.329,1.31,0,.11,.14,.31);if(pe(r,o,0,1.26,.402,.42,.096,.036),t===0){for(let l of[.49,-.29])Y(r,1270347,0,1.17,l,.33,.33,.06),Y(r,15663088,0,1.17,l,.084,.25,.074),Y(r,15663088,0,1.17,l,.25,.084,.074);for(let l of[-1,1])Y(r,1471057,.444*l,1.35,-.046,.02,.2,.206),Y(r,jt,.445*l,1.35,-.046,.032,.14,.05),Y(r,jt,.445*l,1.35,-.046,.032,.05,.14)}Ft(r);for(let l=-3;l<=3;l++){let c=l*.46,h=1.47-.33*c*c;St(s,l===0||Math.abs(l)===3?o:6387590,c,h,0,.44,.49,1.72,0,0,-c*.52);for(let d of[-1,1])xt(s,jt,[c,h-.07,1.27*d],[Math.sign(c)*.23,-3.29,.16*d],.021)}Ft(s),i.chute=s;let a=mn(i,"puff",o,0,2.35,0,.15,.18,.15);return a.material=new Yt({color:o}),i.flag=a,i}function eM(n){let e=Array.from({length:6},(t,i)=>c0(n,i<3,i%3));return(t,i)=>{for(let r of e)r.visible=!1;for(let r of t.squad){let s=e[(Fe(r.i,i)?0:3)+r.slot];s.visible=!0,s.position.set(r.x,r.y,r.z),s.rotation.y=-r.yaw,s.chute.visible=r.air,s.chute.rotation.z=.088*Math.sin(t.time*2.3+r.slot);let o=ee(r,t.players[i]);s.flag.visible=Fe(r.i,i)&&!r.air&&o>2.6,s.flag.material.color.setHex(r.slot?4781020:7077753),s.flag.scale.setScalar(Math.min(1,o/9)*(r.healing?.18+.035*Math.sin(t.time*9):.15));let a=fs(t,r);r.healing&&a&&(s.rotation.y=-Math.atan2(a.x-r.x,r.z-a.z)),s.chest.rotation.x=(r.retreat?-.22:0)+r.hit*1.6-(r.healing?.36:.024*Math.cos(t.time*3)),s.scale.y=r.healing?.78:1;for(let l of[-1,1])s[l].rotation.x=r.air?.22+l*.2:l*.52*Math.sin(r.walk)}}}function tM(n,e){if(e==="tank")return j_(n);let t=Qe(n),i=Qe(t),r=e==="heli";if(r){St(i,Me,0,1.62,-.34,1.39,1.31,2.48),St(i,ms,0,1.87,-1.06,1.34,1.08,1.87),pe(i,Me,0,1.38,.24,2.72,1.63,2.37),pe(i,Pe,0,1.27,-1.96,2,.31,1.53,.08),xt(i,Me,[0,1.57,-2.93],[0,2.87,-1.86],.13),xt(i,Me,[0,1.66,1],[0,2.46,6.65],.47,.52),xt(i,Me,[0,2.17,6.06],[0,3.94,6.92],.23,.57),pe(i,mt,0,3.76,6.84,.25,.24,.59),pe(i,Pe,0,2.54,5.76,3,.12,.48);for(let s of[-1,1]){pe(i,Pe,1.38*s,1.42,.18,.078,1.52,1.72),pe(i,Nt,1.419*s,1.916,.14,.054,.794,1.62);for(let o of[-1,1])pe(i,ms,1.45*s,1.92,.14+o*.39,.052,.676,.718);pe(i,Lt,s*1.438,1.48,.734,.044,.067,.27);for(let o=0;o<8;o++)Y(i,Pe,s*1.177,2.71,.33+.105*o,.05,.442,.046,.27);pe(i,it,s*1.46,1.03,-.51,.04,.1,.21),pe(i,mt,s*1.437,1.07,.22,.04,.069,1.14),xt(i,Pe,[1.57*s,.39,-.89],[1.57*s,.39,.98],.078),xt(i,Me,[1.42*s,1.34,-1.24],[s,2.84,-.83],.15),pe(i,mt,1.38*s,1.24,.14,.035,.23,2.52),je(i,Lt,s*.75,2.7,.93,.42,2.5,.42,Ee/2),je(i,Pe,s*.75,2.7,2.04,.43,.13,.43,Ee/2);for(let o of[-1.13,1.13])xt(i,Pe,[1.5*s,.21,o],[.85*s,.94,o],.13);xt(i,Me,[s*1.55,.13,-2],[s*1.55,.13,2.2],.16),xt(i,Me,[s*1.55,.13,-2],[s*1.55,.43,-2.56],.16),pe(i,it,s*.7,1.1,-2.46,.4,.15,.13)}je(i,Pe,0,3.16,0,.18,1.1,.18)}else{pe(i,Nt,0,.31,.58,.71,.54,1.65);for(let s=0;s<13;s++)pe(i,Me,0,.29,s*.126-.1,.78,.57,.06);pe(i,Lt,0,.73,.64,.75,.32,1.4),pe(i,Me,0,.63,-.51,1.26,.52,1.48,.18),pe(i,mt,0,.87,-.57,1.17,.33,1.23,.28),pe(i,ms,0,1.19,-.52,.96,.59,.08,.61),pe(i,Me,0,1.23,-.04,1.14,.09,.1),pe(i,Lt,0,1.03,-.04,.14,.46,.17);for(let s of[-1,1])pe(i,Me,s*.74,.09,-.77,.23,.12,1.59),pe(i,Me,s*.74,.19,-1.76,.23,.12,.52,.45),pe(i,it,s*.31,.72,-1.26,.38,.21,.06,.2),xt(i,Pe,[s*.74,.15,-.7],[s*.35,.63,-.5],.16),xt(i,mt,[s*.74,.15,-1.2],[s*.52,.76,-.61],.07),pe(i,Pe,s*.53,.48,.56,.32,.09,1.34);pe(i,Me,0,.61,1.38,.79,.24,.12),pe(i,14693650,0,.69,1.446,.54,.087,.042),pe(i,3160123,0,.938,.312,.611,.22,.945,.1),pe(i,Lt,0,1.071,-.445,.82,.14,.336,.28),pe(i,Pe,0,1.294,-.445,.85,.044,.09,.54);for(let s of[-1,1]){xt(i,Me,[.48*s,.92,-.684],[.44*s,1.41,-.327],.06),pe(i,Nt,s*.56,1.212,-.02,.304,.108,.123),pe(i,mt,s*.625,.723,-.458,.094,.42,.87,.29,0,-s*.25);for(let o=0;o<4;o++)Y(i,Lt,s*.671,.73,-.8+.12*o,.052,.24,.065,.54);for(let o=0;o<3;o++)je(i,Pe,.39*s,.28,.16+o*.49,.202,.055,.202,0,0,Ee/2),je(i,Me,.425*s,.28,.16+o*.49,.122,.05,.122,0,0,Ee/2);xt(i,Pe,[s*.36,.49,1.41],[s*.31,.99,1.114],.063),pe(i,Me,s*.33,.949,.955,.067,.084,.392,.15)}pe(i,Lt,0,.976,1.115,.706,.063,.09)}if(Ft(i),r){t.rotor=Qe(t,0,3.72,0),t.tail=Qe(t,.24,3,6.68);for(let s=0;s<2;s++)pe(t.rotor,Nt,0,0,0,12,.07,.25,0,s*Ee/2),pe(t.tail,Pe,0,0,0,.07,2,.13,s*Ee/2)}return t}function h0(n,e=!0,t=-1){let i=Qe(n),r=Qe(i),s=e?8886949:7826275,o=e?9952489:16747595;St(r,s,0,1.14,0,.352,.404,.269),pe(r,Me,0,1.12,-.053,.55,.56,.421);for(let a of[-1,1]){St(r,s,a*.313,1.34,-.023,.139,.153,.18),pe(r,o,a*.33,1.326,-.157,.164,.055,.088);for(let l=0;l<4;l++)Y(r,Pe,.154*a,1.18+.04*l,-.267,.21,.017,.026);for(let l=0;l<3;l++)Y(r,8622490,.13*a,1.19+.051*l,.405,.21,.023,.023)}pe(r,Me,0,1.13,.27,.55,.62,.25),pe(r,jt,0,1.36,0,.61,.23,.45),pe(r,4871514,0,1.026,.41,.48,.262,.11),pe(r,Lt,0,1.119,.463,.47,.034,.02);for(let a=0;a<3;a++)Y(r,Me,0,.95+.048*a,.47,.434,.022,.027);je(r,5464426,0,1.404,.297,.092,.59,.092,0,0,Ee/2),pe(r,Me,-.253,1.24,.222,.15,.313,.182),xt(r,Nt,[-.261,1.36,.25],[-.316,1.91,.305],.017),je(r,Lt,0,1.718,0,.26,.041,.287);for(let a of[-1,1])Y(r,Nt,.168*a,1.402,.29,.053,.206,.19),Y(r,Pe,.168*a,1.418,.388,.044,.074,.015),pe(r,Lt,.218*a,1.62,.021,.098,.198,.168),pe(r,s,.235*a,1.626,.022,.092,.14,.13),xt(r,Me,[.19*a,1.47,.08],[.21*a,1.01,-.208],.078),pe(r,3687496,.32*a,1.365,-.041,.221,.22,.311);for(let a=-1;a<=1;a++)pe(r,Me,a*.158,1,-.22,.14,.26,.14);St(r,Lt,0,1.6,-.03,.213,.265,.24),St(r,s,0,1.74,0,.26,.19,.285);for(let a of[-1,1]){pe(r,Me,a*.247,1.747,0,.032,.076,.291);for(let l=0;l<3;l++)Y(r,s,a*.267,1.75,.082-l*.078,.015,.035,.042);pe(r,Me,a*.097,1.64,-.232,.223,.158,.117,0,-a*.29),pe(r,e?2725550:14972441,a*.098,1.643,-.25,.192,.122,.107,0,-a*.29),pe(r,e?11529466:16764269,a*.098,1.674,-.305,.159,.018,.01,0,-a*.29),xt(r,Pe,[a*.184,1.59,-.123],[a*.08,1.493,-.257],.048);for(let l=0;l<3;l++)Y(r,Pe,a*.059,1.493+l*.026,-.265,.074,.012,.018);St(r,Me,.112,1.36,-.625+a*.161,.088,.085,.101)}pe(r,3161671,0,1.516,-.21,.202,.116,.098),pe(r,o,0,1.83,.238,.16,.034,.034);for(let a=-1;a<=1;a++)Y(r,Pe,a*.151,1.075,-.291,.111,.046,.024);pe(r,Me,0,1.86,-.23,.24,.13,.15);for(let a of[-1,1]){xt(r,Pe,[.31*a,1.38,0],[.37*a,1.1,-.29],.22),xt(r,jt,[.37*a,1.1,-.29],[.12,1.37,-.6+a*.18],.17),pe(r,Lt,.31*a,.81,0,.18,.18,.32);let l=Qe(i,a*.16,.84,0);i[a]=l,pe(l,Pe,0,-.237,0,.266,.402,.295,-.054),pe(l,4740705,0,-.535,0,.224,.332,.247,.046),pe(l,Me,0,-.6,0,.237,.059,.26),pe(l,3424329,.119*a,-.294,.019,.097,.235,.236),Y(l,Lt,.128*a,-.242,.024,.108,.048,.242),pe(l,Lt,0,-.669,0,.252,.146,.277),Y(l,3161417,0,-.825,-.069,.282,.047,.41),pe(l,Me,0,-.43,-.126,.25,.23,.14),pe(l,Lt,0,-.753,-.066,.28,.2,.41),Ft(l)}pe(r,Nt,.12,1.39,-.54,.135,.17,.92),pe(r,Me,.12,1.345,-1,.08,.08,.48),pe(r,Pe,.12,1.27,-.586,.086,.24,.149,-.18),je(r,Me,.12,1.51,-.48,.066,.23,.066,Ee/2),je(r,o,.12,1.51,-.6,.048,.012,.048,Ee/2);for(let a=0;a<6;a++)Y(r,Pe,.12,1.446,-.737-.04*a,.148,.046,.022);return je(r,Lt,.12,1.345,-1.21,.052,.14,.052,Ee/2),t===2&&pe(r,Pe,0,1.07,.433,.51,.26,.15),Ft(r),i.chest=r,r.children[0].position.y=-.84,r.position.y=.84,i}function Ju(n,e){let t=Qe(n);xt(t,8952229,[e*.39,-.385,.63],[e*.049,-.065,.07],.165,.185),xt(t,4543330,[e*.26,-.26,.386],[e*.195,-.212,.31],.182,.198),xt(t,Me,[e*.118,-.128,.208],[e*.037,-.047,.051],.173,.18),xt(t,Pe,[e*.112,-.12,.196],[e*.087,-.099,.156],.18,.188),xt(t,mt,[e*.064,-.078,.115],[e*.059,-.074,.104],.178,.182),St(t,3160899,0,0,0,.091,.083,.121),pe(t,Nt,.074*e,.013,.004,.03,.082,.134,-.06,.1*e,-.24*e);for(let i=0;i<4;i++)St(t,Lt,.008*e,.045,.057-i*.038,.074,.052,.023),St(t,4740448,.057*e,.072,.057-i*.038,.025,.023,.018);return St(t,2173235,-e*.047,.049,.069,.045,.04,.081,-.46,.32*e),Ft(t),t}function a0(n,e){Ft(n);let t=n.mag=Qe(n);if(e===5||e===3){let r=e===5?.088:.029;je(t,e===5?Pe:10041122,0,0,0,r,.24,r,Ee/2),je(t,jn,0,0,.104,r*1.06,.035,r*1.06,Ee/2)}else{pe(t,Lt,0,0,0,.092,.265,.144);for(let r=-1;r<=1;r++)pe(t,Me,0,0,r*.038,.097,.21,.021);pe(t,Pe,0,-.122,0,.102,.022,.154),pe(t,jn,0,.126,0,.075,.036,.13)}Ft(t),n.palm=Ju(n,-1),Ju(n,1).position.set(.059,-.133,-.116);let i=n.frost=Qe(n,0,e===5?.087:.078,0);for(let r=0;r<28;r++){let s=r/28*(e===1?.95:e===2?.52:.77);s>.145&&s<.37||mn(i,"puff",pn,.023*Math.sin(r*13),.002,-s,.027,.007+.012*(r%5)/5,.031)}if(Ft(i),n.powder=0,e!==5){let r=e===1,s=new It(r?new eo(.072,48):new En(.107,.081),new xn({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;void main(){
    float sky=smoothstep(.34,.67,v.y+.12*v.x);
    float reflection=pow(max(0.,1.-abs(v.y-.9+.38*v.x)*5.),2.);
    float edge=smoothstep(.29,.58,length(v-.5));
    vec3 tint=mix(vec3(.065,.18,.24),vec3(.29,.63,.79),sky);
    gl_FragColor=vec4(tint+reflection*vec3(.44,.31,.15),.19+.23*sky+.33*edge+.19*reflection);
   }`}));s.position.set(0,r?.181:.177,r?.089:-.242),n.add(s)}return n}function nM(n,e,t,i,r){let s=t.reload?Ve(1-t.reload/Qt[e].load,0,1):0,o=vi(s/.24)*(1-vi((s-.76)/.24)),a=Math.pow(Math.max(0,Math.sin(Ee*(s-.24)/.52)),2),l=e===5||e===3;n.mag.visible=!l||o>.04,n.mag.position.set(-.12*a,l?-.148-.32*a:-.135-.36*a,e===5?-.89-.25*a:-.312+.1*a),n.mag.rotation.set(l?-.16*a:-.19-.23*a,0,-.3*a),n.palm.position.set(-.094-.12*a,(e===5?-.169:-.105)-o*.086-.36*a,-.52+o*(e===5?-.37:.208)+.1*a),n.palm.rotation.set(.4*a,.1*o,-.28*o),n.powder=Ve(n.powder+i*(t.shot?-1.95:t.reload?-.44:r?-.12:.067),0,1),n.frost.scale.y=n.powder,n.frost.visible=n.powder>.04}function iM(n){let e=Qe(n);for(let t of[-1,1]){xt(e,Me,[t*.28,-.46,-.45],[t*.31,.19,-.51],.042,.024);for(let r=-1;r<2;r++)xt(e,jt,[t*.31,.19,-.51],[t*(.56+r*.18),.94,-.66],.006);Y(e,mt,t*.31,.18,-.51,.056,.053,.042),Y(e,Pe,t*.29,-.14,-.45,.061,.035,.042);let i=Ju(e,t);i.position.set(t*.334,-.034,-.474),i.rotation.x=1.1,i.scale.setScalar(.72)}return e}function rM(n,e,t){let i=Qe(n),r=Qe(n),s=new qn(288,96),o=new Tn(36,3,.1,460),a=new It(new En(.26,.087),new Yt({map:s.texture}));a.geometry.scale(-1,1,1),a.material.side=nn,i.add(a),Y(i,Nt,0,0,-.009,.276,.101,.014),Y(i,Pe,0,.055,-.022,.055,.022,.04),Y(i,4384473,.105,-.047,.001,.025,.003,.002),r.scale.set(1.52,.59,1),Y(r,Nt,0,0,-.008,.176,.071,.013);let l=[0,1].map(h=>{for(let d=0;d<=12;d++)Y(r,Pe,-.072+d*.012,.027-h*.028,0,.0015,.005,.001);return Y(r,h?6943944:it,0,.012-h*.028,.001,.14,.012,.003)}),c=0;return{draw(h,d,u,m){if(i.visible=r.visible=!!d,!d){c=0;return}i.position.set(Math.min(.44,m*.45-.16),.259,-.74),r.position.set(i.position.x,.184,-.74),l.forEach((y,M)=>{y.scale.x=.144*Ve(M?h.hp/h.max:Math.abs(h.speed)/(h.type==="tank"?13:h.type==="heli"?26:32),0,1),y.position.x=-.072+y.scale.x/2}),c-=u,!(c>0||!e.setRenderTarget)&&(c=.1,o.position.set(h.x,h.y+(h.type==="tank"?2.24:1.55),h.z),o.rotation.set(h.type==="heli"?-.36:-.09,Ee-h.yaw,0,"YXZ"),e.setRenderTarget(s),e.clear(),e.render(t,o),e.setRenderTarget(null))},dispose(){s.dispose()}}}function sM(n,e){let t=Qe(n),i=e===1,r=e===2,s=e===3,o=i?8681576:r?Pe:s?8210481:4608347;if(e===5){je(t,4744049,0,-.045,-.31,.124,.98,.124,Ee/2);for(let l=0;l<10;l++)je(t,l===3||l===8?mt:Me,0,-.045,.13-l*.096,.131,l===0||l===9?.108:.022,.131,Ee/2);for(let l of[-1,1])pe(t,Nt,.133*l,-.052,-.43,.019,.084,.41),pe(t,Pe,.101*l,.11,-.31,.032,.149,.114),pe(t,it,.101*l,.12,-.25,.01,.055,.012);return pe(t,Lt,0,.193,-.31,.234,.027,.114),pe(t,Me,0,.071,-.31,.212,.04,.17),pe(t,it,0,.12,-.31,.012,.012,.012),a0(t,e)}let a=i?1.02:r?.57:e===8?1.17:e===9?.96:.84;if((e===8||e===9)&&(o=e===8?5471868:8482891),e===7){pe(t,Me,0,-.09,-.36,.31,.182,.69),pe(t,Pe,0,-.03,-.76,.216,.186,.52),je(t,Nt,0,.008,-1.098,.068,.94,.068,Ee/2);for(let l=0;l<9;l++)je(t,l===7?mt:Pe,0,.008,-.94-l*.079,.083,.036,.083,Ee/2);for(let l of[-1,1])pe(t,Pe,l*.116,-.007,-.31,.095,.134,.465),pe(t,mt,l*.118,.054,-.31,.081,.024,.33),xt(t,Me,[l*.112,-.128,-.51],[l*.37,-.315,-.455],.078),pe(t,Nt,l*.119,.104,-.46,.091,.207,.021,0,l*.3),pe(t,jn,l*.121,.173,-.449,.066,.02,.012);pe(t,6054988,-.241,-.105,-.415,.19,.192,.376);for(let l=0;l<6;l++)je(t,jn,-.15-.03*l,.02,-.428,.014,.146,.014,Ee/2)}if(e===9){pe(t,Me,-.115,-.064,-.36,.19,.192,.24);for(let l=0;l<5;l++)je(t,jn,-.083-l*.026,.024,-.389,.012,.136,.012,Ee/2)}if(e===8)for(let l=0;l<7;l++)pe(t,9619906,0,.025,-.53-.057*l,.124,.042,.025);pe(t,Nt,0,-.04,-.25,.128,.14,.6),pe(t,o,0,.016,-.23,.132,.089,.53),pe(t,o,0,0,-.5-(a-.5)/2,.104,.119,a-.5),je(t,Pe,0,.007,-a,.031,.34,.031,Ee/2),je(t,Nt,0,.007,-a-.19,.049,.182,.049,Ee/2),s&&je(t,Me,0,-.052,-a,.032,.28,.032,Ee/2);for(let l=0;l<Math.floor(a*31);l++)pe(t,l%5===0?Pe:Lt,0,.068,-l*.031,.078,.022,.019),l>14&&pe(t,Nt,0,.018,-l*.031,.11,.029,.016);for(let l of[-1,1]){pe(t,Pe,l*.068,-.023,-.187,.018,.013,.28),pe(t,Lt,l*.068,.021,-.27,.008,.046,.14);for(let c=0;c<4;c++)je(t,Nt,l*.071,-.044,-c*.129,.009,.004,.009,0,0,Ee/2);pe(t,mt,.068*l,.024,-.076,.009,.017,.062)}pe(t,Nt,0,.108,-.248,.127,.06,.182);for(let l of[-1,1]){pe(t,Me,l*.068,.022,-.109,.024,.061,.163);for(let c=0;c<5;c++)Y(t,8557474,l*.081,.032,-.075-c*.014,.004,.023,.006,-.26);for(let c of[-.048,-.154,-.211,-.318])je(t,9016470,.082*l,.006,c,.009,.009,.009,0,0,Ee/2),je(t,Nt,.088*l,.006,c,.005,.004,.005,0,0,Ee/2)}je(t,Pe,-.072,.108,-.23,.033,.024,.033,0,0,Ee/2),je(t,Nt,-.089,.108,-.23,.029,.018,.029,0,0,Ee/2),je(t,Pe,-.1,.108,-.23,.02,.006,.02,0,0,Ee/2);for(let l=0;l<16;l++)Y(t,Me,-.086,.108+.032*Math.cos(l*Ee/8),-.23+.032*Math.sin(l*Ee/8),.024,.006,.006,l*Ee/8);if(Y(t,Lt,-.104,.108,-.23,.005,.034,.005,.63),i){je(t,Lt,0,.181,-.258,.072,.536,.072,Ee/2);for(let l of[0,-.48])je(t,Me,0,.181,l,.096,.137,.096,Ee/2);je(t,Nt,0,.181,.071,.084,.01,.084,Ee/2),je(t,1323850,0,.181,.078,.071,.006,.071,Ee/2),je(t,2444904,0,.181,.082,.059,.004,.059,Ee/2),je(t,1386808,0,.181,.085,.055,.004,.055,Ee/2);for(let l=0;l<24;l++)Y(t,Pe,.097*Math.sin(l*Ee/12),.181+.097*Math.cos(l*Ee/12),.039,.009,.006,.047,0,0,-l*Ee/12);je(t,Lt,0,.26,-.233,.054,.096,.054);for(let l=0;l<6;l++)je(t,Pe,0,.181,-l*.015,.098,.004,.098,Ee/2);je(t,jn,0,.181,-.4,.079,.016,.079,Ee/2)}else{for(let l of[-1,1])pe(t,Lt,l*.06,.17,-.238,.018,.114,.069,0,0,l*.12);pe(t,Nt,0,.225,-.238,.129,.018,.069),pe(t,14034197,0,.174,-.228,.006,.006,.005),pe(t,Pe,0,.109,-.155,.121,.058,.014),pe(t,Lt,0,.109,-.147,.11,.051,.009);for(let l of[-1,1]){pe(t,Me,l*.023,.111,-.141,.038,.03,.007),Y(t,jt,l*.023,.111,-.136,.018,.003,.002),l>0&&Y(t,jt,l*.023,.111,-.136,.003,.018,.002);for(let c of[.096,.124,.212]){let h=c>.2?.055:.048;je(t,Pe,l*h,c,c>.2?-.202:-.141,.004,.006,.004,Ee/2),Y(t,Nt,l*h,c,c>.2?-.198:-.137,.005,.001,.001,0,0,.5)}pe(t,4213073,l*.059,.177,-.209,.016,.086,.021,0,0,l*.12),xt(t,Me,[l*.044,.221,-.238],[l*.056,.205,-.238],.012,.068)}pe(t,Me,0,.222,-.204,.094,.014,.012);for(let l=0;l<4;l++)Y(t,l===3?Me:5236931,-.012+l*.008,.131,-.14,.006,.003,.002);pe(t,Me,0,.09,-a+.019,.061,.072,.042)}return a0(t,e)}function l0(n,e){let t=Qe(n);for(let i of[-1,1])e?xt(t,Me,[i*.54,-.45,-.78],[i*.75,.57,-.82],.078):xt(t,Lt,[0,-.37,-.74],[i*.5,-.31,-.66],.053),Y(t,e?Me:mt,.32*i,-.48,-.8,.48,.15,.28,0,0,i*.14);Y(t,Me,0,-.462,-.781,.384,.284,.22,-.42),Y(t,ms,0,-.438,-.67,.294,.182,.033,-.42);for(let i=0;i<11;i++)Y(t,i<8?7728332:it,-.12+i*.024,-.391,-.668,.017,.014,.015);return Ft(t),t}var Kc;function u0(n,e){let t=navigator.maxTouchPoints>0;Kc||(Kc=new Fc({canvas:n,antialias:!t,alpha:!1,powerPreference:"high-performance"}));let i=Kc,r=new Ks,s=new Tn(70,1,.046,540),o=new Ks,a=new Tn(64,1,.02,5);i.autoClear=!1,i.shadowMap.enabled=!0,i.shadowMap.type=is,i.shadowMap.autoUpdate=!1,i.shadowMap.needsUpdate=!0;let l=[13031140,8690872,13622502][e.map];r.background=new nt(l),r.fog=new Zo(l,[.0061,.0071,.007][e.map]);let c=new ns([16769719,16761749,16771283][e.map],[3.02,2.36,2.03][e.map]);c.position.set(-169,[155,108,190][e.map],-118),c.castShadow=!0,Object.assign(c.shadow.camera,{left:-224,right:224,bottom:-224,top:224,near:1,far:540}),c.shadow.camera.updateProjectionMatrix(),c.shadow.bias=-18e-5,c.shadow.normalBias=.068,c.shadow.radius=2.25,c.shadow.mapSize.set(2048,2048),r.add(c,new ro([11852031,8434431,13689855][e.map],9807804,1.42));let h=new ns(16770761,2.7);h.position.set(-3,5,-3);let d=new ns(9227007,1.87);d.position.set(3,1,-3),o.add(h,d,new ro(13361919,9742524,1.15));let u=J_(e,r),m=e.players.map((re,He)=>c0(r,He%2===0)),y=Q_(r),M=e.vehicles.map(re=>tM(r,re.type)),x=[0,1,2,3,5,7,8,9].map(re=>Object.assign(sM(o,re),{slot:re})),v=[l0(o,!1),l0(o,!0),$_(o)],b=eM(r),A=nm(),w=rM(o,i,r),p=iM(o),_=h0(r);_.chest.visible=!1;let f=0,g={value:0},S={value:0},E=e.players.map(()=>{let re=mn(r,"puff",7403486,0,0,0,.19,.23,.19);return re.material=new Yt({color:7403486}),re});for(let re of[...m,...M,...x,...v])re.traverse(He=>{He.isMesh&&(He.castShadow=!1,He.material.vertexColors&&jm(He.material,u.userData.surfaces.metal,re.slot===1?g:S))});let T=e0(r,e,{box:Y,bar:xt,cyl:je,edge:pe,group:Qe,batch:Ft,light:it,coat:u.userData.surfaces.coat}),R=aM(e,r,m,M),L=new Yt({color:1056305,transparent:!0,opacity:.68,depthWrite:!1});L.defines={USE_UV:""},L.onBeforeCompile=re=>{re.fragmentShader=re.fragmentShader.replace("#include <opaque_fragment>",`diffuseColor.a*=1.-smoothstep(.14,.5,length(vUv-.5));
 #include <opaque_fragment>`)};let C=[m[0],...M].map((re,He)=>{let $e=new It(new eo(1,20),L);return r.add($e),$e.rotation.x=-Ee/2,$e.scale.set(He?re.turret?2.25:re.tail?1.86:.96:.69,He?re.turret?3.21:re.tail?2.88:1.57:.61,1),$e.scale.multiplyScalar(1.32),$e}),D=e.med.map(re=>{let He=Qe(r,re.x,.29+re.y,re.z);Y(He,2447447,0,0,0,1.1,.58,.71);for(let $e of[-1,1])Y(He,jt,0,0,$e*.37,.39,.12,.04),Y(He,jt,0,0,$e*.37,.12,.39,.04);return Y(He,5766618,0,.34,0,1.12,.08,.73),Ft(He),He}),N=new Yt({color:16732430,fog:!1}),z=new Yt({color:16772454,fog:!1}),B=Array.from({length:e.players.length*4},()=>{let re=Qe(r),He=Qe(re),$e=Qe(re);Y(He,Me,0,0,0,.43,.22,.26);for(let ve of[-.13,.13])Y(He,jn,ve,0,0,.048,.241,.28);Y(He,Pe,0,.122,0,.19,.048,.13),St($e,4346433,0,0,0,.132,.152,.132),je($e,mt,0,.055,0,.132,.042,.132),Y($e,Pe,.035,.14,0,.16,.063,.074),jc($e,jn,-.065,.165,0,.072,.072,.072),Ft(He),Ft($e);let H=St(re,it,0,.16,0,.05,.048,.05);return{m:re,pack:He,frag:$e,led:H}}),V=Array.from({length:e.players.length*4},()=>{let re=Qe(r);return je(re,Me,0,.083,0,.33,.166,.33),je(re,it,0,.161,0,.09,.03,.09),re}),se=new Gt,he=Float32Array.from({length:2700},()=>Math.random()*56-28);se.setAttribute("position",new rn(he,3));let De=new Vi(se,new Lr({size:.059,transparent:!0,opacity:.76,depthWrite:!1}));r.add(De);let Oe=mn(o,"puff",it,0,0,0,.1,.13,.16),ae=cM(r),W=s0(r,s),J=o0(r),Z=Jp(r),q=Jm(r,(re,He)=>tt(re,He,e.map),s),Q=Qe(o),we=[-.035,0,0,.035,0,0,0,0,.012,-.034,.21,0,.024,.21,0,0,.21,.012,-.019,.325,0],ye=new Gt;ye.setAttribute("position",new pt(we,3)),ye.setIndex([0,2,3,2,5,3,2,1,4,2,4,5,3,5,6,5,4,6]),ye.computeVertexNormals();let O=new It(ye,new ra({color:12111834,side:nn,shininess:66,specular:15005695}));pe(Q,Me,0,-.108,0,.064,.209,.049),pe(Q,jn,0,-.008,0,.125,.026,.048),pe(Q,2701893,.031,-.141,.068,.128,.186,.13,-.1,.18);for(let re=0;re<4;re++)pe(Q,4346209,-.016,-.049-re*.039,.032,.087,.04,.084,0,-.08,-.15);pe(Q,8493738,.066,-.263,.14,.175,.167,.21,-.82,0,.17),Ft(Q),Q.add(O);let j=0,ue=[],xe=0,We=Math.min(devicePixelRatio,t?1.15:1.55),wt=0;function zt(){i.setPixelRatio(Math.min(We,Math.sqrt(215e4/(innerWidth*innerHeight)))),i.setSize(innerWidth,innerHeight,!1),s.aspect=a.aspect=innerWidth/innerHeight,a.updateProjectionMatrix(),s.updateProjectionMatrix()}zt(),addEventListener("resize",zt);function st(re,He){if(W.event(re,He),re.k==="collapse"){let $e=(re.house?e.halls:e.huts)[re.hut];for(let H of[-1,1])W.event({...re,k:"blast",x:$e.x+H*$e.w*.57,z:$e.z+H*$e.d*.4},He)}if(re.k==="blink")for(let $e=0;$e<=14;$e++){let H=$e/14;ae.spray(re.x+(re.X-re.x)*H,re.y+(re.Y-re.y)*H+.72,re.z+(re.Z-re.z)*H,$e===0||$e===14?36:5,3.2,4)}if(re.head&&(re.k==="trooper"||re.i!==He))ae.spray(re.x,re.y,re.z,21,3.1,5,re.from);else if(["ice","hit","slain","burst","blast"].includes(re.k)){let $e=re.k==="blast"||re.k==="burst",H=$e||re.k==="slain";(re.k!=="hit"||re.i!==He)&&ae.spray(re.x,re.y,re.z,H?30:9,$e?11:H?6:3,$e?1:re.k==="hit"?2:0)}if(re.k==="trooper"&&!re.head&&ae.spray(re.x,re.y,re.z,12,3,2),re.k==="fire"||re.k==="squadFire"){let $e=new K(re.x,re.y,re.z),H=new K(re.X,re.Y,re.Z);if(re.i===He&&re.k==="fire"){let ve=new K(.19,-.19,-.95).applyQuaternion(s.quaternion);$e.add(ve)}if(re.gun===1){let ve=$e.distanceTo(H),Dt=Ve(ve/790,.065,.51);re.i===He&&(j=.86);let vt=xt(r,it,$e.toArray(),H.toArray(),.025);ue.push({m:vt,t:Dt,a:$e,b:H,life:Dt,length:ve})}else{let ve=xt(r,it,$e.toArray(),H.toArray(),.016);ue.push({m:ve,t:.061,first:!0})}}}function Wt(re,He,$e,H){let ve=re.players[He],Dt=zn(re,ve),vt=yr(ve),Ae=!ve.knife&&($e.zoom??ve.aim)&&!ve.climb&&!ve.reload&&!ve.dead&&re.time>=0,Xt=ve.shot*8,rt=ve.ir||ve.thermal&&Ae&&vt===1,at=ve.superScope&&ve.longZoom&&vt===1;j=Math.max(0,j-H);let F=vt===1&&!ve.knife?Math.sin(Ee*Ve((.61-j)/.44,0,1)):0;if(r.fog.density=rt?.0015:Ae&&vt===1?at?.00185:.0027:[.005,.006,.006][re.map],++xe%100===0){let k=performance.now();wt&&k-wt>2650&&We>.8&&(We=Math.max(.79,We-.2),zt()),wt=k}s.fov+=((Ae?at?4.95:Qt[vt].zoom*(ve.build?.[vt]&1?.73:1):ve.tank?64:70)-s.fov)*Math.min(1,H*20),s.updateProjectionMatrix();let P=k=>k.dead?2.8-k.dead+(re.ending||0):0,te=P(ve),Te=vi((te-.09)/.78),ge=ve.dead?0:Math.sin(Ee*ve.hit/.28);s.position.set(ve.x,ve.y+((ve.dead?1.55:bt(ve)-ve.y)+.017*Math.sin(ve.walk))*(1-Te)+.38*Te,ve.z),s.rotation.set((ve.dead?ve.pitch:$e.pitch)*(1-Te)+Xt*(ve.tank?.048:vt===1?at?.014:.031:.015)+F*.006+ge*.032+Te*.14,-(ve.dead?ve.yaw:$e.yaw),-.76*Te+.023*ge,"YXZ");let Ce=Math.max(0,-re.time*10),Re=Ce>0,de=Hr(ve);s.position.x=de.x,s.position.z=de.z,s.position.y+=Ce,s.rotation.z-=.18*(ve.lean||0),Re&&(s.rotation.x-=.51*vi(Ce/7),s.rotation.z=.045*Math.sin(re.time*3));let fe=s.position.clone(),Le=ve.air?15:ve.tank?11.9:ve.ride>=0?7.7:5.9,G=!!$e.third&&!Ae&&!ve.dead&&A(s,$e.yaw,s.rotation.x,Le,Le*.275,Le*.265,(k,ce,le)=>{if(Math.abs(k)>re.span||Math.abs(le)>Jn||ce<tt(k,le,re.map)+.19)return!1;let _e=k-fe.x,ke=ce-fe.y,Xe=le-fe.z,be=Math.hypot(_e,ke,Xe);return Ti(re,fe.x,fe.y,fe.z,_e/be,ke/be,Xe/be,be,.21)>=be},H,Math.max(8,Math.min(55,ee(ve,Dt))));p.visible=Re&&!G,p.rotation.z=.042*Math.sin(re.time*3),_.visible=!G&&!ve.dead&&ve.ride<0&&!ve.prone&&!ve.climb&&s.rotation.x<-.5,_.position.set(ve.x,ve.y+Ce,ve.z),_.rotation.y=-$e.yaw,_.scale.y=ve.low?.46:1;for(let k of[-1,1])_[k].rotation.x=Re?.48+k*.12:k*Math.sin(ve.walk)*.39+.08;let me=rt&&!ve.ir?{...ve,ir:1}:ve;J.draw(re,me,Dt),g.value=ve.blend||0,W.draw(H,re),b(re,He),u.visible=!!u.material.map.image,u.position.copy(s.position),ae.draw(re,H),Z(re,ve,ae),q(re,ve),T(re,He,G,H,i,ae.spray);for(let k of re.vehicles)if(k.type==="heli"&&k.jam>0&&k.jam>re.time){let ce=3-(k.jam-re.time);for(let le of[-1,1])for(let _e=0;_e<5;_e++){let ke=ce-_e*.09;if(ke<0||ke>2.56)continue;let Xe=k.fxYaw+le*(.51+_e*.39),be=(1-Math.exp(-ke*1.45))*(12+_e*1.75),Ze=k.fxX+Math.sin(Xe)*be,lt=k.fxZ-Math.cos(Xe)*be,Ie=k.fxY+(.71+_e)*ke-5.44*ke*ke;Ie>0&&(ae.spray(Ze,Ie,lt,5,1.34,1),ae.spray(Ze,Ie,lt,2,1.26,3),ae.flare(Ze,Ie,lt,1-ke*.31))}}y(re.bear);for(let k of re.players){let ce=m[k.i],le=E[k.i];if(le.visible=k.i!==He&&!k.dead&&!k.off&&Fe(He,k.i),le.position.set(k.x,Ce+bt(k)+(k.ride>=0?2:.86),k.z),ce.flag.visible=!1,ce.chute.visible=Re,ce.chute.rotation.z=.08*Math.sin(re.time*3+k.i),k.i===He&&!G||k.off){ce.visible=!1;continue}let _e=P(k),ke=vi(_e/.34),Xe=vi((_e-.21)/.58),be=vi((_e-.82)/.31),Ze=k.dead?0:Math.sin(k.hit/.28*Ee),lt=k.life%2?-1:1;ce.visible=!k.tank&&!k.air&&(!k.dead||!k.fellFromAir&&_e<2.29),ce.position.set(k.x,k.y+Ce+(k.ride>=0?.39:0)+.29*Xe+.12*Math.sin(Ee*be),k.z),ce.rotation.set(1.43*Xe-.13*Math.sin(Ee*be),-k.yaw,lt*(.16*Xe+.09*Ze),"YXZ"),ce.scale.setScalar(1-vi((_e-1.77)/.52)),ce.scale.y*=k.low?.52:k.ride>=0?.73:1-.33*ke*(1-Xe),ce.chest.rotation.set(.27*Ze-.34*(ke-Xe)+.14*Xe,lt*.165*Ze,lt*(.22*ke+.11*Ze));for(let Ie of[-1,1])ce[Ie].rotation.x=Ie*Math.sin(k.walk)*.42*(1-ke)+ke*(.69-.67*Xe+Ie*.13);if(!k.dead){let Ie=k.i===He?$e.yaw:k.yaw;if(ce.rotation.y=-Ie,ce.chest.rotation.z-=(k.lean||0)*.58,k.prone){ce.rotation.x=-Ee/2,ce.position.set(k.x-1.43*Math.sin(Ie),k.y+.305,k.z+1.43*Math.cos(Ie)),ce.chest.rotation.x=.086;for(let Rt of[-1,1])ce[Rt].rotation.x=.048*Rt*Math.sin(k.walk)}else if(k.ride<0&&(ce.chest.rotation.x+=k.pitch*.38+k.shot*.46,k.leap&&(ce.chest.rotation.x-=.23,ce[1].rotation.x=-.72,ce[-1].rotation.x=.48),Re))for(let Rt of[-1,1])ce[Rt].rotation.x=.52+Rt*.12}_e>.71&&ce.landed!==k.life&&!k.fellFromAir&&(ce.landed=k.life,ae.spray(k.x,k.y+.24,k.z,20,3.4,0))}M.forEach((k,ce)=>{let le=re.vehicles[ce];k.visible=!le.respawn&&(G||le.driver!==He),k.position.set(le.x,le.y,le.z),k.rotation.y=-le.yaw,k.turret&&(k.turret.rotation.y=le.driver>=0?le.yaw-re.players[le.driver].yaw:0,k.gun.rotation.x=le.driver>=0?Ve(re.players[le.driver].pitch,-.38,.78):0),k.rotor&&(k.rotor.rotation.y+=H*(le.driver<0&&!le.patrol?.16:21),k.tail.rotation.x+=H*27)}),C.forEach((k,ce)=>{let le=ce?M[ce-1]:m[Dt.i];k.visible=le.visible,k.position.set(le.position.x,(ce?tt(le.position.x,le.position.z,re.map):Dt.y)+.044,le.position.z),k.rotation.z=le.rotation.y}),(R(re,me,Dt,H)||Dt===ve)&&(C[0].visible=!1);for(let k=0;k<D.length;k++)D[k].visible=!re.med[k].cool;B.forEach(({m:k,pack:ce,frag:le,led:_e},ke)=>{let Xe=re.bombs[ke];if(k.visible=!!Xe,!Xe)return;ce.visible=Xe.sticky,le.visible=!Xe.sticky,k.position.set(Xe.x,Xe.y,Xe.z);let be=re.vehicles[Xe.mount];k.rotation.set(be?Ee/2:Xe.rest?0:re.time*9,be?-be.yaw+Math.atan2(Xe.u,Xe.w):0,0,"YXZ"),_e.scale.setScalar(.049+.019*Math.cos(re.time*19)),_e.material=ve.ir?z:ps.get(it)}),V.forEach((k,ce)=>{let le=re.traps[ce];if(k.visible=!!le,le){let _e=re.doors[le.door];k.position.set(le.x,le.y,le.z),k.scale.set(_e&&_e.w<1?1.4:1,1,_e&&_e.d<1?1.4:1),k.children[0].material=ve.ir?N:ps.get(Me),k.children[1].material=ve.ir?z:ps.get(le.i===He?it:mt)}}),De.position.copy(s.position);for(let k=0;k<he.length;k+=3)he[k]+=H*.89,he[k+1]-=H*2.2,he[k]>28&&(he[k]=-28),he[k+1]<-28&&(he[k+1]=28);if(se.attributes.position.needsUpdate=!0,ue=ue.filter(k=>{if(k.a){let ce=Ve(1-k.t/k.life+.05,0,1),le=Math.max(0,ce-.13);k.m.position.lerpVectors(k.a,k.b,(ce+le)*.5),k.m.scale.y=k.length*(ce-le)}return k.first?(k.first=!1,!0):(k.t-=H)>0?!0:(r.remove(k.m),!1)}),v[0].visible=ve.ride>=0&&!ve.air&&!ve.tank&&!Ae,v[1].visible=ve.air&&!Ae,v[2].visible=ve.tank,v[2].barrel.visible=!Ae,v[2].barrel.position.z=Xt*.23,v[2].position.y=Xt*.016+Math.sin(re.time*18)*(re.vehicles[ve.ride]?.speed||0)*23e-5,G||Re)for(let k of v)k.visible=!1;if(f+=(Math.min(1,Math.hypot($e.s||0,$e.m||0))*($e.run?1.75:1)-f)*Math.min(1,H*10),Q.visible=ve.knife&&!G&&!Re&&!ve.dead&&!ve.climb,Q.visible){let k=Math.sin(Ee*ve.swing/.39);Q.position.set(.24-.29*k,-.154+.051*k+.01*Math.sin(ve.walk),-.56-.32*k),Q.rotation.set(-.36-k*.88,.21,-.24+.83*k)}x.forEach(k=>{let ce=k.slot;if(k.visible=!ve.knife&&!G&&!Re&&ce===vt&&!ve.dead&&!ve.climb&&!(Ae&&ce===1),!k.visible)return;let le=Math.sin(Ee*ve.reload/Qt[vt].load);if(k.position.set(Ae?0:.273+.012*Math.sin(ve.walk/2),Ae?ce===5?-.12:-.174:(ce===1||ce===5?-.344:-.301)+.009*Math.sin(ve.walk)-.25*le,(Ae?-.33:ce===1?-.52:-.411)+.049*Xt),k.rotation.set((Ae?0:.056)+Xt*.088-le*.26,Ae?0:.141+.24*le,(Ae?0:.028)-le*.93),nM(k,vt,ve,H,Cn(re,ve)),ce===1&&(k.rotation.z-=F*.18,k.position.z+=F*.072),vt===7){k.position.set(0,Ae?-.174:-.311-.34*Ve((ve.cd-.35)/.48,0,1)-le*.17,Ae?-.38:-.49+Xt*.093),k.rotation.set(Xt*.094,0,0);return}Ae||(k.position.y+=.005*Math.sin(re.time*2.55)+.014*f*Math.sin(ve.walk*2)+.31*le-.21*vi((-$e.pitch-.58)/.64),k.position.x+=.027*f*Math.cos(ve.walk)-.18*le,k.rotation.z+=.032*f*Math.cos(ve.walk)+.16*(ve.lean||0))}),Oe.visible=!ve.knife&&!G&&!Re&&Xt>.59&&!Ae&&!ve.tank&&!ve.air&&!ve.dead,Oe.visible&&(Oe.scale.setScalar(vt===7?.32:.124),Oe.position.set(vt===7?0:.113,vt===7?-.267:-.236,vt===7?-2.15:-1.47),Oe.rotation.z=Math.random()*Ee),!Gn(re,ve)&&(w.draw(re.vehicles[ve.ride],ve.ride>=0&&!Ae&&!G,H,s.aspect),i.clear(),i.render(r,s),i.clearDepth(),i.render(o,a))}return{event:st,draw:Wt,dispose(){removeEventListener("resize",zt),c.shadow.dispose(),w.dispose(),W.dispose(),J.dispose(),N.dispose(),z.dispose();for(let re of[r,o])re.traverse(He=>{He.geometry&&![...Jc.values()].includes(He.geometry)&&He.geometry.dispose(),He.material&&(He.material.map?.dispose(),He.material.dispose())});u.userData.surfaces.dispose(),ps.clear(),i.renderLists.dispose()}}}function oM(n){let e=Qe(n),t=Qe(e);St(t,pn,0,1.96,0,.98,1.12,.72),St(t,10206933,0,1.92,-.24,.76,.86,.57),St(t,pn,0,2.84,-.23,.74,.74,.66),St(t,2639713,0,2.88,-.71,.53,.42,.28),St(t,Me,0,2.66,-.85,.37,.23,.16);for(let i of[-1,1]){St(t,it,i*.227,2.97,-.957,.116,.054,.049,0,0,i*.28),Ra(t,jt,i*.68,3.41,-.1,.18,.78,.18,0,0,-i*.54),Ra(t,pn,i*.198,2.69,-1,.076,.21,.071,Ee),St(t,pn,i*.222,3.12,-.91,.292,.078,.106,0,0,i*.22);let r=Qe(e,i*.85,2.41,-.07),s=Qe(e,i*.45,1.13,0);St(r,pn,.18*i,-.33,0,.47,.72,.47,0,0,i*.34),St(r,pn,.29*i,-.98,-.21,.45,.59,.47,.3),St(r,4350329,.28*i,-1.4,-.36,.32,.32,.37);for(let o=0;o<4;o++)mn(r,"peak",pn,i*.56,-.41-o*.24,-.1,.19,.52,.26,0,0,Ee+i*.36);St(s,jt,0,-.38,0,.36,.7,.38),St(s,4809337,0,-.92,-.14,.4,.24,.53),Ft(s),Ft(r),e["arm"+i]=r,e["leg"+i]=s}return Ft(t),e}function aM(n,e,t,i){let r=n.doors.map(y=>{let M=Qe(e,y.x,y.base,y.z);y.d>y.w&&(M.rotation.y=Ee/2),Y(M,2704216,0,1.5,0,4,3,.46);for(let x of[-1,1]){for(let v=0;v<10;v++)Y(M,Pe,0,.14+.29*v,x*.24,3.92,.21,.06);Y(M,mt,0,1.53,x*.28,3.97,.46,.09);for(let v=-1;v<=1;v++)Y(M,jt,v*.54,1.54,x*.34,.21,.45,.05,0,0,-.36);Y(M,Me,1.36*x,1.52,x*.34,.44,.76,.09),Y(M,it,1.36*x,1.68,x*.41,.29,.21,.07)}return Ft(M).castShadow=!1,M}),s=n.caves[1];for(let y of[-1,1]){let M=Qe(e,s.x,4.98,s.z+y*(s.d+.3));Y(M,Me,0,0,0,2.44,1.71,.26);for(let x of[-1,1])Y(M,it,x*.27,.28,0,.14,.8,.34,0,0,-x*.76),Ra(M,pn,x*.9,.47,0,.19,1.42,.21,0,0,-x*.32);Y(M,it,0,-.35,0,.14,.77,.34),Ft(M)}let o=oM(e),a=Qe(e);je(a,16760631,0,0,0,.29,.28,.29,0,0,Ee/2),Y(a,16762188,0,.11,-.41,.26,.18,.53),Y(a,Me,0,.21,-.32,.16,.02,.16),jc(a,it,0,0,.34,.27,.27,.27,0,Ee/2);let l=jc(a,it,0,0,0,1.24,1.24,.38,Ee/2),c=new Yt({color:16733975,fog:!1}),h=new Yt({color:12972285,transparent:!0,opacity:.115,depthWrite:!1}),d=new Yt({transparent:!0,opacity:.31,depthWrite:!1});d.onBeforeCompile=y=>{y.vertexShader=`varying vec3 panel;
`+y.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
panel=position;`),y.fragmentShader=`varying vec3 panel;
`+y.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
   vec2 p=floor((panel.xy+panel.z*vec2(.57,.72))*23.)*.72;
   float m=sin(p.x+sin(p.y*1.7))+cos(p.y+cos(p.x*2.));
   diffuseColor.rgb=m<-.93?vec3(.16,.24,.32):m<.36?vec3(.47,.61,.71):vec3(.85,.93,.99);`)};let u=je(e,mt,0,0,0,.044,5.35,.044);function m(y,M){y.special!==M&&(y.special=M,y.traverse(x=>{x.isMesh&&(x.normalMat??(x.normalMat=x.material),x.material=M||x.normalMat)}))}return(y,M,x,v)=>{let b=y.whistle;if(a.visible=b.owner===-1,a.visible&&(a.position.set(b.x,b.y+1.22+.13*Math.sin(y.time*3),b.z),a.rotation.y=y.time*1.8,l.rotation.x=Ee/2+.3*Math.sin(y.time*3)),r.forEach((p,_)=>{p.position.y+=(y.doors[_].base+(y.doors[_].open?3.05:0)-p.position.y)*Math.min(1,v*18),p.visible=!y.doors[_].broken&&p.position.y<y.doors[_].base+2.94}),o.visible=!!y.yeti,y.yeti){let p=y.yeti,_=p.fall?1.15-p.fall:0,f=vi(_/.74);o.position.set(p.x,p.y+.057*Math.sin(p.walk*2)+.65*f,p.z),o.rotation.set(f*1.48+p.hit*.63,-p.yaw,.13*f,"YXZ"),o.scale.setScalar(1-vi((_-.78)/.37));for(let g of[-1,1])o["leg"+g].rotation.x=g*.62*Math.sin(p.walk),o["arm"+g].rotation.x=p.swing?1.3+1.23*Math.sin(Ee*(1-p.swing/.67)):p.cd>.96?1.6*(p.cd-.96)/.29:-g*.62*Math.sin(p.walk)+.32}let A=M.climb?.rope?M.climb:x.climb?.rope?x.climb:null;u.visible=!!A,A&&(u.scale.y=y.roofs[A.n].h+.8,u.position.set(A.x+.41,u.scale.y/2,A.z));let w=Vr(M,x);for(let p of y.players){let _=!Fe(p.i,M.i)&&Vr(M,p);m(t[p.i],M.ir&&!Fe(p.i,M.i)?c:_?p.blend>=1?d:h:null)}return m(o,M.ir||y.yeti?.hit>.135?c:null),i.forEach((p,_)=>m(p,M.ir&&(y.vehicles[_].driver>=0||y.vehicles[_].patrol)?c:null)),w}}function lM(n,e,t,i){let r=[],s=[],o=137+t.map*11,a=()=>(o=Math.imul(o,1664525)+1013904223>>>0)/4294967296,l=[5465210,5464950,6649742,4280679,8885930],c=[3178394,2135988,4750230,6527152,3167088],h=[14479615,16121087,13229807,10864863],d=[1981268,2378080,2315633,1060427],u=A=>A[Math.floor(a()*A.length)];function m(A,w,p,_){let f=new nt(_===c?2389401:_===d?1458535:8950426);for(let g of[A,w,p])r.push(...g),s.push(f.r,f.g,f.b)}function y(A,w,p,_,f){a()>.5?(m(A,w,p,f),m(A,p,_,f)):(m(A,w,_,f),m(_,w,p,f))}for(let A of t.caves){let S=function(R){let L=Math.abs(R)/_,C=10+14*(1-L),D=Math.abs(R)<5,N=f-.35+a()*.77,z=(se,he)=>[w+se*g,he,p+R],B=5.58+a()*.25,V=(D?9.26:5.58)+a()*.25;return[z(-B,-1),z(-B,2.3+a()*.8),z(-B+.8+a()*.7,4.72+a()*.4),z(-2,5.55+a()*.4),z(1,5.8+a()*.27),z(V-1.5,4.64+a()*.73),z(V,2.65+a()*.53),z(V,-1),z(N,-3),z(N,4.5+a()*2.2),z(N-1.4,C*.68+a()*2),z(N*.56,C*.86+a()*2.3),z(-1.5+3*a(),C+a()*2),z(-N*.57,C*.81+a()*2),z(-N+1.7,C*.67+a()*2),z(-N,4.5+a()*2.2),z(-N,-3)]},{x:w,z:p,d:_,w:f,j:g}=A,E=[-_,-_+1.6,-_+4,-10,-7,-5.1,-4.9,-2,1,3,4.9,5.1,8,11,_-3,_-1.3,_],T;for(let R of E){let L=S(R);if(T)for(let C=0;C<16;C++){let D=C<7?C===0||C===6?c:d:C>=10&&C<=13?h:l;y(T[C],T[C+1],L[C+1],L[C],D)}if(Math.abs(R)===_){let C=Math.sign(R);for(let[D,N,z,B,V]of[[0,1,15,16,l],[1,2,14,15,c],[2,3,13,14,c],[3,4,12,13,c],[4,5,11,12,c],[5,6,10,11,c],[6,7,8,9,l]])y(L[D],L[N],L[z],L[B],V);m(L[6],L[9],L[10],c);for(let D=-4;D<=4;D+=.57){let N=.34+a()*1.04;mn(e,"peak",9366271,w+D,5.76-.044*D*D-N*.48,p+R,.17,N,.15,Ee)}for(let D of[-1,1]){Y(e,Me,w+D*5.01,1.14,p+R+C*.54,.22,2.4,.22),Y(e,mt,w+D*5.01,.92,p+R+C*.54,.246,.26,.25),Y(e,4648959,w+D*5.01,2.11,p+R+C*.54,.3,.86,.31);for(let N=0;N<4;N++)mn(e,"puff",pn,w+D*(6.5+N*1.89),.18,p+R+C*.34,1.8,.41+a()*.6,1.2);for(let N=0;N<3;N++)mn(e,"puff",pn,w+D*(1+N*2.55),L[12+D*N][1]-.47,p+R,2.3,.7,1.5)}}T=L}for(let R of[-1,1]){let L=w+R*4.25,C=p+R*_*.48;Y(e,3297386,L,1.13,C,2.87,2.28,3.72);for(let D=0;D<6;D++)mn(e,"puff",u(c),L+a()*.64-.32,1.13+a()*.53,C+a()-.5,1.62,1.55,1.96,a()*.25,a()*.33);mn(e,"puff",9620447,L,2.54,C,1.42,.4,1.72,0,.09);for(let D of[-_+5.8,-3.1,2.1,_-4.1]){let N=Math.abs(D)<5&&R===g?9:5.33;for(let z=0;z<4;z++){let B=.54+a()*1.96;mn(e,"peak",z%2?5693167:4687295,w+R*(N-.28),B*.38,p+D+z*.35,.29,B,.29,0,.3,R*.23)}}for(let D=0;D<7;D++)Y(e,6351610,w+R*2.1,.018,p+(D-3)*_*.28,.13,.025,.77)}}let M=new Gt;M.setAttribute("position",new pt(r,3)),M.setAttribute("color",new pt(s,3));let x=Zu(M);x.computeVertexNormals();let v=new On({side:nn,vertexColors:!0});i(v,"ridge");let b=new It(x,v);b.castShadow=b.receiveShadow=!0,n.add(b)}function vi(n){return n=Ve(n,0,1),n*n*(3-2*n)}function cM(n){let t=new Float32Array(660),i=new Float32Array(660);t.fill(-999);let r=new Gt;r.setAttribute("position",new rn(t,3)),r.setAttribute("color",new rn(i,3));let s=new Vi(r,new Lr({vertexColors:!0,size:.16,transparent:!0,opacity:.93,depthWrite:!1}));s.frustumCulled=!1,n.add(s);let o=0,a=Array.from({length:220},()=>({t:0}));function l(A,w,p,_,f,g,S=0){for(let E=0;E<_;E++){let T=o++%220,R=a[T],L=Math.random()*Ee*2,C=f*(.27+.73*Math.random());t.set([A,w,p],3*T),R.x=Math.sin(L)*C,R.z=Math.cos(L)*C,R.y=(Math.random()-.1)*f,R.t=g===3?.42:g===2?.18:.32+Math.random()*.41,R.g=g===3?-1:12,g===5&&(R.x=R.x*.45-Math.sin(S)*C,R.z=R.z*.45+Math.cos(S)*C,R.y=1.2+Math.random()*2.3,R.t=.21+Math.random()*.23,R.g=17),i.set(g===5?[E%3?.56:.24,.002,.009]:g===4?[.05,.8,1]:g===3?[.7,.79,.9]:g===0?[.74,1,1]:E%3?[1,.43,.04]:[1,1,.68],3*T)}}let c=new Gt,h=new Float32Array(60),d=new Float32Array(20);c.setAttribute("position",new rn(h,3)),c.setAttribute("power",new rn(d,1));let u=new Vi(c,new xn({blending:pr,transparent:!0,depthWrite:!1,vertexShader:`attribute float power;varying float strength;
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
   }`}));u.frustumCulled=!1,u.visible=!1,n.add(u);let m=0;function y(A,w,p,_){h.set([A,w,p],m*3),d[m++]=_,c.attributes.position.needsUpdate=c.attributes.power.needsUpdate=!0,c.setDrawRange(0,m),u.visible=!0}let M=Array.from({length:6},()=>St(n,it,0,0,0,.31,.31,.31)),x=Array.from({length:6},()=>{let A=Qe(n);je(A,Me,0,0,0,.2,1.96,.2),Ra(A,mt,0,-1.24,0,.21,.58,.21,Math.PI),je(A,it,0,.76,0,.215,.18,.215),Ra(A,it,0,2.6,0,.17,3.2,.17);for(let w=0;w<2;w++)Y(A,Pe,0,.78,0,.85,.46,.065,0,w*Math.PI/2);return Ft(A),A}),v=Array.from({length:12},()=>{let A=new It(new ts(.92,1,40),new Yt({color:16740898,transparent:!0,depthWrite:!1,side:nn}));return n.add(A),A.rotation.x=-Math.PI/2,A}),b=[0,1].map(()=>{let A=Qe(n),w=new It(new es(li,li,43,60,1,!0),new Yt({transparent:!0,depthWrite:!1,side:nn,color:7724799}));A.add(w),w.position.y=18;let p=jc(A,it,0,.56,0,1,1,1,Ee/2);p.geometry=new to(li,.11,5,72);let _=new Gt,f=new Float32Array(5400);for(let S=0;S<f.length;S+=3){let E=Math.random()*Ee*2,T=Math.sqrt(Math.random())*li;f[S]=T*Math.sin(E),f[S+1]=Math.random()*44-4,f[S+2]=T*Math.cos(E)}_.setAttribute("position",new rn(f,3));let g=new Vi(_,new Lr({color:12516095,size:.31,transparent:!0,depthWrite:!1}));return A.add(g),{root:A,squall:g,band:w,rim:p,points:f}});return{spray:l,flare:y,draw(A,w){m=0,u.visible=!1;let p=0,_=0;for(let f of A.barrages)for(let g of f.shots){let S=g.at-A.time;if(S<=0)continue;let E=v[_++];if(E.visible=!0,E.position.set(g.x,g.y+.09,g.z),E.scale.setScalar(Math.max(.8,Math.min(3,S*2.4))),E.material.opacity=.56+.27*Math.sin(S*9),S>1.12)continue;let T=x[p++],R=f.i?-1:1;T.visible=!0,T.position.set(g.x+S*12*R,g.y+1.3+S*58,g.z+S*8),T.rotation.set(.137,0,-R*.204),l(T.position.x,T.position.y+2,T.position.z,3,1.3,3)}for(;p<x.length;p++)x[p].visible=!1;for(;_<v.length;_++)v[_].visible=!1;M.forEach((f,g)=>{let S=A.rockets[g];f.visible=!!S,S&&(f.position.set(S.x,S.y,S.z),l(S.x,S.y,S.z,4,1.25,3))}),b.forEach(({root:f,squall:g,band:S,rim:E,points:T},R)=>{let L=A.storms[R];if(f.visible=!!L,!L)return;f.position.set(L.x,L.y,L.z);let C=L.timer>0?.18:.95,D=vi((L.timer+4)/.54);E.position.y=.53+.3*Math.sin(A.time*7),S.material.opacity=(C*.58+.035*Math.sin(A.time*9))*D,g.rotation.y+=w*(.62+C*2.5),g.material.opacity=C*D;for(let N=1;N<T.length;N+=3)T[N]-=w*(8+C*37),T[N]<-4&&(T[N]+=44);g.geometry.attributes.position.needsUpdate=!0}),a.forEach((f,g)=>{f.t<=0||(f.t-=w,f.y-=w*f.g,t[g*3]+=f.x*w,t[g*3+1]+=f.y*w,t[g*3+2]+=f.z*w,f.t<=0&&(t[g*3+1]=-999))}),r.attributes.position.needsUpdate=r.attributes.color.needsUpdate=!0}}}var $u=Rm(),$=n=>document.getElementById(n),hi=!1,ln=0,Ki=0,Se=0,_t,on=!1,Mn=!1,sn=!1,U,gs,gn=!1,Qc,Da=0,Wr=0,Qu=0,eh=0,Ji=0,_o=0,Pa=0,f0=0,d0,bo=!0,_n,Ia,ui,Ku,Mi=0;function ih(n,e){try{return e!==void 0&&localStorage.setItem("whiteout-"+n,String(e)),localStorage.getItem("whiteout-"+n)}catch{return null}}var Xr=Number(ih("level"))||0;vo[Xr]||(Xr=0);function g0(){return ft("difficulty","Bot difficulty <span>"+vo[Xr].name+" &nbsp; \u203A</span>","difficulty")}function x0(){Xr=(Xr+1)%vo.length,ih("level",Xr)}var $i=!1,ef=0,Na=Ym(),bi=!1,So=()=>Mn&&!sn&&!$i&&!bi;function ji(n){let e=$("network");if(!n){$i&&(Vn.clear(),Wr=Da=0,Qc=performance.now()),$i=!1,e.hidden=!0;return}if($i&&$("netTitle").textContent===n)return;xs(),$i=!0,Vn.clear(),ui&&(ui.gain.value=0),document.exitPointerLock?.(),e.hidden=!1,$("netTitle").textContent=n;let t=!Se&&_t?.url;$("netHint").textContent=Se?"Keep both game tabs in front. The host must keep this room open.":(Mn?"Your score and positions are saved in this tab. ":"")+"Keep this tab open. Your friend can reopen the original invite and tap Join match.",$("netAction").hidden=!Se&&!t,$("netAction").textContent=Se?"Retry connection":"Copy same invite",$("netAction").onclick=async()=>{if(Se){location.reload();return}if(!_t)return;let i=Qn.unlocked?Qn.guestURL():_t.url;try{await navigator.clipboard.writeText(i),$("netAction").textContent="Copied!"}catch{prompt("Copy this invite",i)}},$("netLeave").onclick=$n}var Vn=qm(()=>So()&&!gn,vr,Eo,of),ze=Vn.state;im(ze,"whiteout",So,Tt);function y0(n){ze.rightStick=n,$("touch").classList.toggle("mirror",n)}y0(ih("stick")==="right");function Tt(n){$("notice").textContent=n,clearTimeout(d0),d0=setTimeout(()=>$("notice").textContent="",2600)}function To(){if(!_n){let n=window.AudioContext||window.webkitAudioContext;if(!n)return;_n=new n,Ku=_n.createBuffer(1,Math.floor(_n.sampleRate*.55),_n.sampleRate);let e=Ku.getChannelData(0);for(let t=0;t<e.length;t++)e[t]=Math.random()*2-1;Ia=_n.createOscillator(),Ia.type="triangle",ui=_n.createGain(),ui.gain.value=0,Ia.connect(ui).connect(_n.destination),Ia.start()}_n.resume().catch(()=>{})}function ot(n,e,t,i,r=!1){if(!_n||!bo)return;let s=_n.currentTime,o=_n.createGain(),a=r?_n.createBufferSource():_n.createOscillator();if(r){a.buffer=Ku;let l=_n.createBiquadFilter();l.frequency.value=n,l.frequency.exponentialRampToValueAtTime(e,s+t),a.connect(l).connect(o)}else a.frequency.value=n,a.frequency.exponentialRampToValueAtTime(e,s+t),a.connect(o);o.gain.value=i,o.gain.exponentialRampToValueAtTime(1e-4,s+t),o.connect(_n.destination),a.start(),a.stop(s+t)}function v0(){bo=!bo,$("audio").textContent="Sound "+(bo?"on":"off"),ot(800,300,.1,.12)}function ft(n,e,t=""){return'<button id="'+n+'" class="'+t+'">'+e+"</button>"}function Si(n,e,t){$("veil").hidden=!1,$("panel").innerHTML="<small>Whiteout &nbsp; / &nbsp; Adult Mode</small><h3>"+n+"</h3>"+e,$("panel").scrollTop=0;for(let[i,r]of Object.entries(t))$(i)&&($(i).onclick=()=>{To(),r()})}function $n(){if(xs(),$u(_n,null,0),ji(""),Mn=!1,sn=!1,_t?.close(),_t=null,Se=0,on=!1,Mi=0,ui&&(ui.gain.value=0),gs?.dispose(),gs=null,U=null,Vn.clear(),document.exitPointerLock?.(),$("hud").hidden=$("veil").hidden=!0,$("home").hidden=!1,$("panel").replaceChildren(),Qn.active){Qn.entrance();return}history.replaceState(null,"",location.href.split("#")[0])}function tf(n){if(Qn.active){$n(),Si("Match interrupted",'<p id="reason"></p>'+ft("retryClub","Back to squad","hot"),{retryClub:$n}),$("reason").textContent=n;return}let e=Se&&location.hash.match(/^#join=([0-9a-f]{32})$/)?.[1];$n(),e&&history.replaceState(null,"","#join="+e),Si("Match interrupted",'<p id="reason"></p>'+(e?ft("retry","Retry same invite","hot"):"")+ft("okay","Main menu",e?"flat":"hot"),{retry:()=>rf(e),okay:$n}),$("reason").textContent=n}function _0(n=$n){Si("Field manual","<p><b>Air support \xB7 0</b> Pick a patrol centre on the map. A pilot flies your team\u2019s available helicopter there for 30 seconds. It fires in short bursts at exposed opponents. Cover and the launcher counter it. The team can call again after 90 seconds once the helicopter is available. Reinforce (U) still drops three paratroopers.</p><p><b>Demolition \xB7 X</b> Centre artillery on W armories or numbered watch houses. Cracks spread with each hit. Leave before collapse, including if you\u2019re on the roof. The building resets after the respawn delay once clear.</p><p><b>Sniping</b> Choose Lynx 6. Tap Aim or Z, then switch between Thermal and Optical with I or the onscreen button. Find a blue Polar scope on the top floor of either building marked 3. Use Take or E. Zoom switches between 6\xD7 and 16\xD7 with O while aiming. The scope is lost on death. Lynx rounds take time to travel. Lead moving targets at long range.</p><p><b>Covert \xB7 9</b> Equip Knife and move behind an opponent. Fire inside 2.45 m for a silent rear takedown. Other strikes deal 44 damage. Scans and thermal optics can expose you. Tap Rifle or press 9 again to switch back.</p><p><b>Flare wire \xB7 8</b> Face along a route. A wire spans up to 4 m on each side and arms in 1.4 seconds. An enemy crossing sends up a gold flare for 12 seconds. You can set two wires at once. Each lasts 90 seconds.</p><p><b>Gunfire</b> A pulsing red contact marks the firing position for 4 seconds out to 240 m. Loud weapons carry 420 m for 6 seconds. Edge arrows indicate distant shots. Suppressors mask your shots.</p><p><b>Avalanche \xB7 T</b> Open the tactical map, choose a pass and fire a rocket. Leave the highlighted area before the snow sweeps down. Snow slows movement, then clears after 37 seconds. Team cooldown is 90 seconds.</p><p><b>Manual flare \xB7 Kit then Q</b> Aim to mark a location for your team for 12 seconds. The impact deals 28 damage within 4.5 m. The flare recharges in 25 seconds.</p><p><b>Jump \xB7 Space</b> Walk near an edge or window to jump down or vault out. Use E or Climb roof by a watch house wall. A gold ladder marks the top-floor hatch.</p><p><b>Field medicine</b> Wounds leave brief marks. Injured troops seek cover and the medic prioritizes casualties.</p><p><b>Winter patrol</b> You have 125 HP. After 13 seconds without damage, recover 3 HP per second. A field kit heals immediately. A Lynx 6 headshot drops a player on foot even with armour. Spawn shields still protect you.</p><p><b>Damage per body hit</b> Vektor 22 \xB7 Lynx 96 \xB7 Mistral 15 \xB7 Ridge 16 per pellet \xB7 Aurora 51 \xB7 Tempest 20 \xB7 Atlas 79.</p><p><b>Watch houses \xB7 2 and 3</b> The number on the map shows the floors. Open the striped door and follow the gold chevrons up the stairs. Cross the landing to the next flight. Crouch below a window for cover. These houses are reinforced.</p><p><b>Frost vs Ember</b> One host and up to five guests. The lobby alternates teams. Mint diamonds mark teammates and friendly fire is off. Extended matches go to 12 eliminations or 90 seconds at A. Quick matches go to 7 or 60 seconds. Stand inside A on foot to score. Both teams inside stops the clock. Vehicles and reinforcements cannot capture. Voice is team-only with three or more players. In a duel both players can talk. Switch maps in the match setup. Follow the blue cave symbols on your map to find tunnels through the mountains. Each has two exits and a field kit. Try Relaxed in solo training for a slower opponent.</p><p><b>Armories \xB7 W on map</b> Each teal-striped building has two sliding doors. Use E or tap the prompt to open or close. Stand to shoot through the windows, crouch to hide. A green kit behind the partition heals you. Take the Aurora 18 marksman rifle or Tempest 60 machine gun from the blue case. Tap ammo to cycle back to your loot after the shotgun. Your original class skill stays with you. Weapon cases restock in 30 seconds.</p><p><b>Demolition</b> A planted C4, two direct tank shells or eight Atlas hits bring down an armory. Grenades and artillery also damage it. The roof and walls rebuild once the rubble is clear. Climbable bunkers and towers are reinforced.</p><p><b>Atlas 12 \xB7 G on map</b> Look left of spawn near the sled or in the inner bunkers for the gold case. Take it with E, then use Y or Mount to brace it. Fire either button. Press Y or Pack before moving. You can carry it up ladders. Cases restock in 45 seconds.</p><p><b>Flares \xB7 B</b> Each helicopter carries one set until it is destroyed and rebuilt. Tap Flares on a missile warning to divert incoming rockets and break locks for 3 seconds.</p><p><b>View \xB7 K</b> Switch between first and third person. Aim to use your sights. Hold comma or period to lean around a corner. L toggles prone for a steady shot. On touch, tap 1P or 3P, the lean arrows or Prone. Tap again to cancel.</p><p><b>WASD</b> move \xB7 Shift sprint \xB7 C crouch \xB7 T map \xB7 M voice \xB7 P menu. Click to aim with your mouse. Left click or F fires. Right click or Z zooms. R reloads.</p><p><b>E</b> operates striped bunker doors, orange ladders and vehicles. E also returns you to the ladder from a roof. The helicopter climbs automatically. Exit over open ground.</p><p><b>1\u20134</b> switch weapon. B uses its skill. Rifle rushes, sniper rappels within 12 m of a bunker, tower or crane, SMG camouflages until hit or firing, shotgun grants armour. I or IR activates infrared for 9 seconds. Spot warm targets and devices, plus enemy boot prints within 36 m. Yellow prints cool to red, then fade after 10 seconds. Walls and active whiteouts block the view.</p><p><b>Climb \xB7 E</b> Walk within 6 m of a bunker, signal tower (\u271B) or orange crane (C). Tap Climb once. You automatically line up and go up. Tap Descend anywhere on top. The Lynx extends the range to 12 m with B or Rappel, even beside a door. Try the practice button in the solo pause menu.</p><p><b>Drift Terminal \xB7 C</b> The four orange cranes have ladders on both sides and a guarded platform above the cab. Crouch behind the ledge and stand to shoot. The signal towers on all three maps work the same way.</p><p><b>Lynx 6 \xB7 Snow camo</b> Stand still outdoors or on a snowy roof for 1.25 seconds. Your rifle turns white. Stay scoped to watch the approaches. Movement, reloading, firing or damage breaks cover. Enemies within 6 m, infrared and tracking beacons can spot you.</p><p><b>Grenade \xB7 6</b> Throw along your aim. Aim higher for distance. It explodes on contact with a rival or vehicle, or after 1.8s. A wall can shield you from the blast.</p><p><b>C4 \xB7 7</b> Face a tank, helicopter or sled and throw from close range. Check for the vehicle name on Detonate. Tap again or press 7 to destroy it, even after it moves. You can also stick C4 to the ground or a wall and wait for a rival. Charges disappear when you die. Green + restores your two grenades and one C4.</p><p><b>G or Kit</b> cycles devices. Use Q or tap the device name to place one at your feet. Devices arm in 1.2s and last up to 75s. Only you see the blue diamond. Rivals can spot the small device on the ground, find it with IR or shoot it. Green + refills your kit and health.</p><p><b>Arc snare</b> Within 3.6 m, deals 58 damage before armour and slows for 3.2s. Place it beyond a doorway.<br><b>Tracker beacon</b> Within 9 m, deals 12 damage and reveals the enemy on your map for 9s.<br><b>Ice trap</b> Deals 24 damage and freezes movement for 3s within 3.6 m.<br><b>Echo decoy</b> Mimics gunfire on enemy radar with a red dot every 3s. Place it and move away. It can distract the solo bot.<br><b>Door charge</b> Rig a closed striped door for 70 damage. Leave by the other exit.</p><p><b>Voice chat</b> To opt in, tap Mic off or press M and allow microphone access. Speak in turn. You shows your input and the second meter shows incoming audio. Tap Enable audio if prompted. Tap Voice live or press M to mute. After a reconnect, both players must opt in again.</p><p><b>Polar bear</b> A roaming bear occasionally leaves a cave. Gunfire draws it toward either team. Its swipe slows and takes up to 15 HP, but cannot eliminate you. Shoot to scare it away or climb to safety.</p><p><b>Secret whistle</b> Search the outer valley or ridge. A gold star appears nearby. Walk over the whistle, then press H to send the Abominable Snowman after your rival. It emerges from the gold Y cave every time. Shoot it for 120 damage or sidestep its raised arms.</p><p><b>Blink \xB7 J</b> On foot, tap Blink or press J to teleport up to 24 metres in your movement direction. Stand still to jump forward. If blocked, it searches nearby for a clear landing. It clears ice and snares, works in a whiteout and leaves a brief blue trail. Recharges in 30 seconds.</p><p><b>Armour</b> The tank is on the T pad to the left of spawn, past the sled. Board using E or Ride. Aim to steer, zoom with Z or Aim, and fire the main gun with either Fire button. Tank hull 480 HP, helicopter 320, sled 100. Hull absorbs damage first. Destruction eliminates the driver. Pad timers are 60, 45 and 30 seconds respectively, independent of respawns.</p><p><b>Reinforce \xB7 U</b> Tap the map to select a drop zone for three allies. They have 110 HP each and serve for 80 seconds. Only player eliminations score. Tap Orders or U again. Cover holds a point. Attack sends the rifleman and flanker forward. Pick the position on the map. Protect escorts you. Medic calls the green cross to you for 14 HP per second after 1.5 seconds out of fire. Stay close and on foot. The medic also seeks injured teammates. The team shares a 90-second cooldown.</p><p><b>Napalm \xB7 N</b> Earn a charge at four eliminations in a row. Draw up to 60 m on the map with your finger or mouse. Tap for a straight 34 m line. After 2.4 seconds it burns for 9 seconds. Escape sideways, use Blink or take shelter. Try it in the solo pause menu.</p><p><b>Artillery \xB7 X</b> Each player starts with six missiles in one salvo. Tap Artillery or press X for a snapshot of the opponent. Drag the orange circle to aim or use the arrow keys. Tap Fire 6 missiles or press Enter. The match keeps running. Your marker refreshes on reopening after 15s. The first missile lands 3.2s after launch. Move out of the circle or shelter in a bunker or cave. Artillery recharges in 75s per team.</p><p><b>Blizzard strike \xB7 V</b> Earn a strike every three eliminations in a row. One charge can be saved through a respawn. Press V or tap Blizzard to mark the enemy\u2019s current location. The storm hits after 3 seconds and follows anyone caught for up to 2 seconds. It blinds the target for up to 4 seconds, including infrared and radar. Try the escape drill in the solo pause menu. Leave the 16 m circle or get under a bunker or cave roof.</p><p><b>Frostbite \xB7 5</b> On foot, press 5 or tap Launcher when the helicopter takes off. Keep it in the crosshairs and hold Fire through lock. Two direct hits bring down a fresh helicopter. Press 5 again to switch back. If you\u2019re flying, break sight behind a peak or land over clear snow with E.</p><p><b>Touch</b> Hold either Fire button and drag to aim. In the pause menu, tap Move stick to change sides. With the stick on the right, drag left to look. Tap the weapon to switch and Kit to change devices. Tap the device to deploy it. Use handles doors, loot, ladders and vehicles.</p>"+ft("back","Back","hot"),{back:n})}function _i(){let n=Qt.slice(0,4).map((i,r)=>ft("gun"+r,i.name,Ki===r?"selected":"")),e={frontier:()=>{hi=!hi,_i()},back:$n,difficulty:()=>{x0(),_i()},go:()=>on?wo():uM()},t="";if(Se)t="<p>"+ti[ln]+" \xB7 "+dh[ln]+"</p>";else{let i=ti.map((r,s)=>(e["pick"+s]=()=>{ln=s,_i()},'<button id="pick'+s+'" class="sector '+(ln===s?"selected":"")+'" aria-pressed="'+(ln===s)+'"><canvas aria-hidden="true" width="400" height="176" id="sector'+s+'"></canvas><b>'+r+"</b></button>"));t="<small>Choose map &nbsp; \xB7 &nbsp; 400 \xD7 "+(hi?224:176)+' m</small><div class="mapGrid">'+i.join("")+'</div><p class="sectorDesc">'+dh[ln]+"</p>"}for(let i=0;i<4;i++)e["gun"+i]=()=>{Ki=i,_i()};Se||(t+='<div class="row rules">'+ft("kills","Eliminations",Ln?"":"selected")+ft("hold","Hold centre",Ln?"selected":"")+"</div>",t+='<div class="row rules">'+ft("quick","Quick \xB7 "+(Ln?"60s":"7 KO"),Zn?"":"selected")+ft("extended","Extended \xB7 "+(Ln?"90s":"12 KO"),Zn?"selected":"")+"</div>",e.quick=()=>{Zn=!1,_i()},e.extended=()=>{Zn=!0,_i()},e.kills=()=>{Ln=!1,_i()},e.hold=()=>{Ln=!0,_i()}),Se||(t+=ft("frontier",hi?"Frontier  \u2713   /   Expanded + loot":"Try Frontier   /   Expanded + loot",hi?"selected":"")),hi&&(t+='<p class="brief">Frontier \xB7 One starting gun. Search W cases for weapons and parts. Open Pack from Pause or Tab. Your class skill stays with you. Loot resets on death.</p>'),t+='<p class="brief">'+(Ln?"Hold the centre on foot for "+(Zn?90:60)+" seconds total. Both teams inside stops the clock.":"First team to "+(Zn?12:7)+" eliminations wins. Shooting reinforcements earns no points.")+"</p>",Se&&(e.go=()=>{_t.send({type:"ready",gun:Ki}),nf("Ready","Waiting for the host to start.")}),Si(Se?"Join match":on?"Solo training":Qn.unlocked?"Host squad":"Private match",t+(on?g0():"")+'<small>Starting weapon</small><div class="row">'+n.slice(0,2).join("")+'</div><div class="row">'+n.slice(2).join("")+'</div><p class="perk"><b>'+Qt[Ki].type+" &nbsp; / &nbsp; "+Aa[Ki]+"</b>"+Tm[Ki]+"</p>"+ft("go",Se?"Ready up":on?"Deploy":Qn.unlocked?"Open lobby":"Create invite","hot")+ft("back","Cancel","flat"),e),Se||Xm(hi)}function nf(n,e){Si(n,"<p>"+e+"</p>"+ft("cancel","Cancel"),{cancel:$n})}var za=()=>(hi?"Frontier \xB7 ":"")+hM(),hM=()=>Ln?"Hold the centre \xB7 "+(Zn?90:60)+"s":"Eliminations \xB7 First to "+(Zn?12:7),Zn=!0,Ln=!1,Mo=new Map,zi=[],Ni=[],th=[],La=0;function $c(){let n=[...Mo].sort((r,s)=>r[0]-s[0]),e=n.length&&n.every(([,r])=>r!=null),t=(r,s)=>'<div class="seat '+(r%2?"ember":"")+'"><b>'+Ss(r)+"</b><span>"+(r===0?"Host":s==null?"Choosing\u2026":"Ready")+"</span></div>",i=[t(0,Ki),...n.map(([,r],s)=>t(s+1,r))].join("");if(Qn.unlocked){Qn.publish(_t.url),Si("Squad lobby","<p>"+ti[ln]+" \xB7 "+za()+'</p><div class="lineup">'+i+"</div><p>"+(n.length+1)+" / 6 players \xB7 Keep this tab open while you play.</p>"+ft("start",e?"Start match":"Waiting for players\u2026","hot")+ft("lockClub","Close room & sign out","flat"),{lockClub:$n,start:()=>{e&&(zi=[Ki,...n.map(([,r])=>r)],_t.lock(),wo())}}),$("start").disabled=!e,Qn.links();return}Si("Squad lobby","<p>"+ti[ln]+" \xB7 "+za()+'</p><div class="lineup">'+i+"</div><p>"+(n.length+1)+' / 6 players \xB7 Share this link with up to five friends. Keep this tab open. Teams alternate as players join.</p><input readonly aria-label="Private invite"><div class="row">'+ft("copy","Copy link","selected")+(navigator.share?ft("share","Share"):"")+"</div>"+ft("start",e?"Start match":"Waiting for players\u2026","hot")+ft("cancel","Cancel","flat"),{cancel:$n,copy:async()=>{try{await navigator.clipboard.writeText(_t.url),Tt("Invite copied")}catch{document.querySelector("input").select(),Tt("Copy the selected link")}},share:()=>navigator.share({title:"Whiteout",url:_t.url}).catch(()=>{}),start:()=>{e&&(zi=[Ki,...n.map(([,r])=>r)],_t.lock(),wo())}}),$("start").disabled=!e,document.querySelector("input").value=_t.url}function uM(){Mo.clear(),nf("Private room",Qn.unlocked?"Opening squad lobby\u2026":"Creating invite\u2026"),_t=Yu(null,$c,w0,tf,Tt,ji)}function rf(n){Se=1,nf("Connecting","Looking for your host\u2026"),_t=Yu(n,()=>{},w0,tf,Tt,ji)}var M0=["slide","fit","knife","power","patrol","jump","signal","directive","mount","frag","plastic","command","change","swap","reload","use","select","skill","infra","call","launch","blink","blizzard","salvo","drop","burn"];function b0(n=!1){let{players:e,vehicles:t,med:i,traps:r,time:s,win:o,whistle:a,yeti:l,storms:c,rockets:h,barrages:d,reloadAt:u,dropAt:m,fires:y}=U,M=n||!_t.modern?U.events:U.events.filter(v=>v.id>ef),x=U.doors.map(v=>v.open?1:0).join("");return{...zf(U),alpine:U.alpine,signals:U.signals,bear:U.bear,control:U.control,clock:U.clock,bombs:U.bombs,players:e,vehicles:t,events:M,med:i,traps:r,time:s,win:o,whistle:a,yeti:l,storms:c,rockets:h,barrages:d,reloadAt:u,dropAt:m,fires:y,squad:U.squad.map(fm),doors:x}}function p0(n,e){for(let t of["players","vehicles","time","traps","med","win","whistle","yeti","storms","rockets"])U[t]=n[t];if(U.control=n.control,U.clock=n.clock,U.bear=n.bear,U.alpine=n.alpine,U.signals=n.signals||[],U.bombs=n.bombs||[],U.squad=n.squad||[],U.dropAt=n.dropAt||[1/0,1/0],U.fires=n.fires||[],U.barrages=n.barrages||[],U.reloadAt=n.reloadAt||[1/0,1/0],Uf(U,n),U.doors.forEach((t,i)=>t.open=!!t.broken||n.doors[i]==="1"),U.events=e||!_t.modern?n.events:U.events.concat(n.events).slice(-48),e){let t=U.players[Se];Vn.clear(),Object.assign(ze,{yaw:t.yaw,pitch:t.pitch,seq:t.seq,prone:t.prone,low:t.low,flying:t.air}),eh=t.life,nh=U.events.at(-1)?.id||0}Qu=performance.now()}function S0(n,e=!1){_t.send({type:"deploy",round:Mi,map:ln,hold:Ln,long:Zn,frontier:hi,guns:zi,seat:n,resume:e?b0(!0):null},n)}function w0(n,e){if(Se)n.type==="offer"&&ti[n.map]&&(ln=n.map,Ln=n.hold,Zn=!!n.long,hi=!!n.frontier,_i()),n.type==="waiting"&&ji("Waiting for the other team\u2026"),n.type==="deploy"&&ti[n.map]&&(Se=n.seat,zi=n.guns,Ln=n.hold,Zn=!!n.long,hi=!!n.frontier,ji(""),(!n.resume||!Mn||ln!==n.map||Mi!==n.round)&&(ln=n.map,Mi=n.round-1,wo()),Mn&&n.resume&&(p0(n.resume,!0),Tt("Back in the match \xB7 Voice off"))),n.type==="state"&&Mn&&n.round===Mi&&($i&&ji(""),p0(n,!1));else{if(n.type==="left"){if(!Mi){Mo.delete(e),$c();return}if(!U?.players[e])return;Yc(U,e,!0),Ni[e]={},Tt(Ss(e)+" disconnected"),Mn&&!U.players.some(t=>t.i%2&&!t.off)&&(_t.send({type:"waiting"}),ji("Waiting for the other team\u2026"));return}if(n.type==="joined"&&(U&&Mi>0?(Yc(U,e,!1),th[e]=performance.now(),Ni[e]={yaw:U.players[e].yaw},Wr=0,S0(e,!0),U.players.some(t=>t.i%2&&!t.off)&&ji(""),Mn&&Tt(Ss(e)+" rejoined")):(Mo.set(e,null),_t.send({type:"offer",map:ln,hold:Ln,long:Zn,frontier:hi},e),$c())),n.type==="ready"&&!Mi&&Mo.has(e)&&Number.isInteger(n.gun)&&n.gun>=0&&n.gun<4&&(Mo.set(e,n.gun),$c()),Mn&&n.type==="input"&&n.round===Mi&&U.players[e]&&!U.players[e].off){let t=n.c,i=Ni[e];if(!t||!["yaw","pitch","m","s","seq"].every(r=>Number.isFinite(t[r])))return;th[e]=performance.now();for(let r of["low","prone","zoom","fire","run","touch"])i[r]=!!t[r];for(let r of M0)if(t[r])if(["salvo","burn","drop","directive","patrol"].includes(r)){let s=t[r];if(!oi(s,U.span))continue;let o={x:s.x,z:s.z};if(r==="burn"&&(o.line=Or(s,U.span),!o.line.length))continue;if(r==="directive"){if(!go.includes(s.job))continue;o.job=s.job}i[r]=o}else if(r==="slide")Number.isInteger(t.slide)&&t.slide>0&&t.slide<=2&&(i.slide=t.slide);else if(r==="fit"){let{life:s,gun:o,bits:a}=t.fit;[s,o,a].every(Number.isInteger)&&(i.fit={life:s,gun:o,bits:a})}else i[r]=r==="select"?Ve(Math.round(Number(t[r])||1),1,4):!0;Object.assign(i,{lean:Ve(Number(t.lean)||0,-1,1),s:Ve(t.s,-1,1),m:Ve(t.m,-1,1),yaw:t.yaw,pitch:t.pitch,seq:t.seq})}}}function wo(){if(La=0,ef=0,Vn.clear(),Mi++,eh=0,Ji=_o=Pa=0,$("hud").classList.remove("blinded"),Da=0,Wr=0,nh=0,gn=!1,Object.assign(ze,{yaw:Se%2?Math.PI:0,pitch:0,seq:0,low:!1}),on&&(zi=[Ki,0]),U=vm(ln,zi,hi),U.level=Xr,U.hold=Ln,U.long=Zn,U.wild=22+Math.random()*23,Ni=U.players.map(n=>({yaw:n.yaw})),th=U.players.map(()=>performance.now()),_t&&!Se)for(let n=1;n<zi.length;n++)_t.online(n)||Yc(U,n,!0);try{gs?.dispose(),gs=u0($("world"),U)}catch(n){console.error(n),gs=null,tf("Could not load the 3D scene. Try a browser with WebGL 2.");return}if(Mn=!0,sn=!1,$("veil").hidden=$("home").hidden=!0,$("hud").hidden=!1,$("panel").replaceChildren(),$("touch").hidden=!ze.touch,$("mic").hidden=on,$("zone").textContent=ti[ln],$("plot").classList.remove("wide"),sf(U,U.players[Se],!1),$("legend").hidden=!0,$("notice").textContent="",$("marker").style.opacity=0,!Se){if(_t)for(let n=1;n<zi.length;n++)S0(n);ci()}$("goal").textContent=Ln?"HOLD \xB7 "+(Zn?90:60)+"s":"FIRST TO "+(Zn?12:7),$("levels").lastElementChild.textContent=zi.length>2?"Team":"Friend",$("objective").hidden=!Ln,on||Tt(Ss(Se)+" \xB7 "+za()+(zi.length>2?" \xB7 Team voice":"")),!Se&&_t&&!U.players.some(n=>n.i%2&&!n.off)&&ji("Waiting for the other team\u2026"),Qu=Qc=performance.now()}function ci(){ze.touch||$("world").requestPointerLock?.()?.catch?.(()=>{})}function xs(n=!1){bi&&(bi=!1,$("targeting").hidden=!0,Vn.clear(),n&&ci())}function Ao(n="salvo"){if(!So()||U.time<0||U.win>=0)return;let e=U.players[Se],t=zn(U,e);if(!(n==="patrol"&&$("patrol").disabled)&&(n==="drop"&&U.squad.some(i=>Fe(i.i,Se))&&(n="directive"),!(e.dead||Gn(U,e)||e.climb||n==="salvo"&&U.time<U.reloadAt[Se]||n==="burn"&&!e.napalm||n==="drop"&&U.time<U.dropAt[Se]))){if(n!=="patrol"&&n!=="drop"&&n!=="directive"&&(t.dead||t.shield)){Tt("Wait for the enemy shield to clear");return}gn&&Eo(),bi=n,Vn.clear(),document.exitPointerLock?.(),Na.open(U,Se,n),Na.tick(U.time),ot(690,1350,.13,.1)}}function T0(){if(!bi||$("sendStrike").disabled)return;let n=Na.point,e=bi;xs(!0),ze[e]=n}$("artillery").onclick=()=>Ao();$("patrol").onclick=()=>Ao("patrol");$("blade").onclick=()=>{ze.knife=!0,ze.zoom=!1};$("power").onclick=()=>ze.power=!0;$("reinforce").onclick=()=>Ao("drop");$("napalm").onclick=()=>Ao("burn");$("sendStrike").onclick=T0;$("abort").onclick=()=>xs(!0);addEventListener("keydown",n=>{if(gn)return;if(!bi){if(n.code==="Tab"&&So()&&U.frontier){n.preventDefault(),n.repeat||A0();return}let t={Digit0:"patrol",KeyX:"salvo",KeyU:"drop",KeyN:"burn"}[n.code];t&&!n.repeat&&So()&&(n.preventDefault(),t==="burn"&&!U.players[Se].napalm?Tt("Earn Napalm with 4 eliminations in a row"):Ao(t));return}let e={ArrowUp:[0,-2],ArrowDown:[0,2],ArrowRight:[2,0],ArrowLeft:[-2,0]}[n.code];e?(n.preventDefault(),Na.nudge(...e)):!n.repeat&&["Escape","KeyX","KeyP"].includes(n.code)?(n.preventDefault(),xs(!0)):!n.repeat&&n.code==="Enter"&&document.activeElement?.id!=="abort"&&document.activeElement?.id!=="recenter"&&(n.preventDefault(),T0())});var sf=Tf(n=>{Eo(),ze.slide=n,Wr=0});function Eo(){!U||!Mn||sn||!gn&&Gn(U,U.players[Se])||(gn=!gn,Vn.clear(),ju=0,$("plot").classList.toggle("wide",gn),$("legend").hidden=!gn,sf(U,U.players[Se],gn),gn?document.exitPointerLock?.():bi||ci())}addEventListener("keydown",n=>{!gn||!Mn||sn||["KeyT","Escape","KeyP"].includes(n.code)&&!n.repeat&&(n.preventDefault(),n.stopImmediatePropagation(),Eo())},!0);async function of(){_t&&(To(),_t.voice.state==="Enable audio"?await _t.listen():await _t.toggle())}function A0(){let n={...U.players[Se]};if(!U.frontier||n.dead||n.ride>=0||n.mounted||n.climb||U.time<0)return Tt("Open Pack on foot after deployment");sn=!0,document.exitPointerLock?.(),Vn.clear();let e=n.special?n.rare:n.gun,t=n.build[e];function i(){let r={cancelKit:vr,fit:()=>{let o=U.players[Se];o.life===n.life&&!o.dead?ze.fit={gun:e,bits:t,life:n.life}:Tt("Loadout expired"),sn=!1,$("veil").hidden=!0,ci()}},s="<p>"+Aa[n.classId]+"  /  "+(on?"Training paused":"Match continues")+' \xB7 Find more weapons and parts at W markers.</p><div class="packGuns">';for(let o of Ba){let a=n.weapons&1<<o;s+=a?ft("equip"+o,Qt[o].name,o===e?"selected":""):"<span>"+Qt[o].name+" \xB7 Locked</span>",a&&(r["equip"+o]=()=>{e=o,t=n.build[o],i()})}s+="</div><small>"+Qt[e].name+' \xB7 Select parts to fit or remove</small><div class="packParts">';for(let[o,a,l,c]of Ga){let h=n.parts&c,d="<b>"+a+"</b> \xB7 "+(h?l:"Find in a case");s+=h?ft("part"+c,d,t&c?"selected":""):"<span>"+d+"</span>",h&&(r["part"+c]=()=>{let u=!!(t&c);for(let[m,,,y]of Ga)m===o&&(t&=~y);u||(t|=c),i()})}Si("Field pack",s+"</div>"+ft("fit","Equip "+Qt[e].name,"hot")+ft("cancelKit","Back"),r)}i()}function vr(){!Mn||$i||(sn=!0,document.exitPointerLock?.(),Vn.clear(),Si(on?"Paused":"Live match","<p>"+ti[ln]+" \xB7 "+za()+(on?"":" \xB7 Match continues while this menu is open")+'</p><div class="lineup">'+U.players.map(n=>'<div class="seat '+(n.i%2?"ember":"")+'"><b>'+Ss(n.i)+(n.i===Se?" \xB7 You":"")+"</b><span>"+(n.off?"Away":n.score+" KO")+"</span></div>").join("")+"</div>"+ft("resume","Resume","hot")+(U.frontier?ft("workbench","Pack \xB7 Weapons and parts"):"")+ft("tips","Field manual")+(on?g0()+(U.time>=0&&!U.players[0].dead&&!U.players[0].climb&&U.players[0].ride<0&&U.vehicles[1].flares&&!U.vehicles[1].patrol&&!U.vehicles[1].respawn?ft("flareDrill","Practice flares"):"")+(!U.players[0].dead&&!U.players[0].climb&&U.players[0].ride<0&&U.time>=0?ft("opticDrill","Practice Polar scope")+ft("summitDrill","Practice roof jumps")+ft("houseDrill","Practice stairs")+ft("squadDrill","Practice squad orders")+ft("armoryDrill","Practice armory & cannon")+ft("climbDrill",ln===1?"Practice crane climb":"Practice tower climb"):"")+(!U.players[0].dead&&!U.players[0].shield&&!U.storms.length&&U.time>=0?ft("drill","Blizzard escape drill")+(!U.fires.length&&!U.players[1].dead&&!U.players[1].shield?ft("practiceFire","Practice napalm strike"):""):""):"")+ft("touchMode","Touch controls "+(ze.touch?"on":"off"))+(ze.touch?ft("hand","Move stick \xB7 "+(ze.rightStick?"Right":"Left")+"  \u203A"):"")+(on?"":ft("chat",_t.muted?"Turn mic on":"Turn mic off"))+ft("audioMode","Sound "+(bo?"on":"off"))+ft("leave","Leave match","flat"),{workbench:A0,opticDrill:()=>{let n=U.players[0],e=U.loot.find(t=>t.k===10&&U.halls[t.hall].hp);if(!e)return Tt("Wait for the watch houses to rebuild");e.at=0,Object.assign(n,{x:e.x-1.55,z:e.z,y:e.y,yaw:Math.PI,pitch:-.07,roof:-1,lean:0,mounted:!1,aim:!1,prone:!1,low:!1,leap:null,knife:!1,superScope:!1}),Object.assign(ze,{yaw:Math.PI,pitch:-.07,low:!1,prone:!1,zoom:!1}),sn=!1,$("veil").hidden=!0,ci(),Tt("Take the Polar scope \xB7 Aim to switch zoom and thermal")},summitDrill:()=>{let n=U.players[0],e=U.roofs.find(t=>t.hall!=null&&U.halls[t.hall].hp);if(!e)return Tt("Wait for a clear watch house");Object.assign(n,{x:e.x,z:e.z-4,y:e.h,roof:U.roofs.indexOf(e),yaw:0,pitch:-.24,lean:0,mounted:!1,aim:!1,prone:!1,low:!1,leap:null,jumpAt:0,signalAt:0}),Object.assign(ze,{yaw:0,pitch:-.24,low:!1,prone:!1,zoom:!1}),sn=!1,$("veil").hidden=!0,ci(),Tt("Jump down \xB7 Walk to the side wall to climb back")},houseDrill:()=>{let n=U.players[0],e=U.halls[0];Object.assign(n,{x:e.x+4,z:e.z+4.63,y:0,yaw:0,pitch:.22,roof:-1,leap:null,lean:0,mounted:!1,aim:!1,prone:!1,low:!1}),Object.assign(ze,{yaw:0,pitch:.22,low:!1,prone:!1,zoom:!1}),sn=!1,$("veil").hidden=!0,ci(),Tt("Walk up \xB7 Cross left on the landing for floor 3")},squadDrill:()=>{let n=U.players[0];U.squad=[],U.dropAt[0]=0,Object.assign(n,{x:0,z:186,y:0,yaw:0,pitch:.05,roof:-1,leap:null,lean:0,mounted:!1,aim:!1,prone:!1,low:!1,hp:42,last:U.time}),Object.assign(ze,{yaw:0,pitch:.05,low:!1,prone:!1,zoom:!1,drop:{x:0,z:175}}),sn=!1,$("veil").hidden=!0,ci(),Tt("Tap Orders or U to direct your squad")},armoryDrill:()=>{let n=U.players[0],e=U.huts.find(t=>t.hp&&t.j===1);if(!on||!e)return Tt("Wait for an armory to rebuild");Object.assign(n,{x:e.x,z:e.z+e.d+2.25,y:0,yaw:0,pitch:-.04,roof:-1,leap:null,low:!1,prone:!1,lean:0,mounted:!1,cannon:!0,launcher:!1,shield:0,aim:!1,reload:0,charges:1}),n.clips[7]=Qt[7].cap,Object.assign(ze,{yaw:0,pitch:-.04,low:!1,prone:!1,zoom:!1}),sn=!1,$("veil").hidden=!0,ci(),Tt("Atlas packed \xB7 Open the door or mount and fire")},flareDrill:()=>{if(!on)return;let n=U.players[0],e=U.vehicles[1];!e.flares||e.respawn||e.patrol||e.driver>=0||(Object.assign(e,{driver:0,y:30,speed:0,yaw:0}),Object.assign(n,{x:e.x,z:e.z,y:30,air:!0,tank:!1,ride:1,flight:U.time,roof:-1,leap:null,mounted:!1,launcher:!1,lock:0,shield:0,aim:!1,prone:!1,low:!1,lean:0,reload:0}),Object.assign(ze,{yaw:0,pitch:-.2,low:!1,prone:!1,zoom:!1}),U.rockets.push({i:1,target:0,ride:1,flight:n.flight,x:e.x,z:e.z-186,y:32,life:5}),sn=!1,$("veil").hidden=!0,ci(),Tt(ze.touch?"Tap Flares now":"B \xB7 Release flares now"))},climbDrill:()=>{if(!on)return;let n=U.players[0],e=U.roofs.find(s=>ln===1?s.crane:s.tower);if(!e||n.ride>=0||n.dead||n.climb)return;let t=e.crane?e.x:e.lx-3,i=e.crane?e.z+7:e.z,r=Math.atan2(e.x-t,i-e.z);Object.assign(n,{x:t,z:i,y:tt(t,i,U.map),mounted:!1,roof:-1,leap:null,yaw:r,pitch:.38,aim:!1,low:!1,lean:0,prone:!1}),Object.assign(ze,{yaw:r,pitch:.38,low:!1,prone:!1,zoom:!1}),sn=!1,$("veil").hidden=!0,ci(),Tt(ze.touch?"Tap Climb once \xB7 No need to aim":"Press E once \xB7 No need to aim")},practiceFire:()=>{on&&(U.players[0].napalm=!0,sn=!1,$("veil").hidden=!0,Ao("burn"))},drill:()=>{let n=U.players[0];U.storms.push({i:1,x:n.x,z:n.z,y:tt(n.x,n.z,U.map),timer:3,pulses:0}),ot(410,970,.34,.16),sn=!1,$("veil").hidden=!0,ci()},difficulty:()=>{x0(),U.level=Xr,U.lock=null,vr()},hand:()=>{y0(!ze.rightStick),ih("stick",ze.rightStick?"right":"left"),vr()},resume:()=>{sn=!1,$("veil").hidden=!0,ci()},leave:$n,tips:()=>_0(vr),touchMode:()=>{ze.touch=!ze.touch,$("touch").hidden=!ze.touch,vr()},chat:async()=>{await of(),sn&&Mn&&vr()},audioMode:()=>{v0(),vr()}}))}function fM(){xs(),_t&&!_t.muted&&_t.toggle(),$u(_n,null,0),Mn=!1,sn=!1,document.exitPointerLock?.(),Vn.clear(),ui&&(ui.gain.value=0),Si(Fe(U.win,Se)?"Victory":"Defeat","<p>"+ti[ln]+" &nbsp; / &nbsp; "+za()+"</p><p>"+Jr(U,Se)+" \u2013 "+Jr(U,Se+1)+" \xB7 Your eliminations "+U.players[Se].score+"</p>"+(Se?"<p>Waiting for a rematch from your host.</p>":ft("again","Rematch","hot")+ft("next","Next map"))+ft("leave","Leave match","flat"),{again:wo,next:()=>{ln=(ln+1)%3,wo()},leave:$n})}$("ascend").onclick=()=>{So()&&(ze.use=!0)};$("host").onclick=()=>{To(),on=!1,_i()};$("solo").onclick=()=>{To(),on=!0,_i()};$("audio").onclick=()=>{To(),v0()};$("how").onclick=()=>_0();$("plot").onclick=Eo;$("menu").onclick=vr;$("mic").onclick=of;for(let n of["jump","signal","mount","use","reload","change","skill","infra","call","launch","blink","blizzard"])$(n).onclick=()=>ze[n]=!0;var Qn=Xu({modal:Si,btn:ft,home:$n,setup:_i,join:rf,unlock:To});Qn.active&&Qn.entrance();addEventListener("hashchange",()=>{!Mn&&(Qn.active||/^#(captain|squad)=/.test(location.hash))&&location.reload()});var m0=location.hash.match(/^#join=([0-9a-f]{32})$/);m0&&Si("Private invite","<p>Join a private match with up to six players. In groups of three or more, voice chat is for teammates. Your mic starts off. Only join someone you know.</p>"+ft("enter","Join match","hot")+ft("cancel","Cancel","flat"),{enter:()=>rf(m0[1]),cancel:$n});var nh=0,ju=0;function dM(n,e){let t=$("radar"),i=gn?1200:560;t.height!==i&&(t.height=i);let r=t.getContext("2d");r.resetTransform(),r.clearRect(0,0,560,i),gn?r.setTransform(U.frontier?2.42:2.91,0,0,2.91,280,600):r.setTransform(4.1,0,0,4.1,280-n.x*4.1,280-n.z*4.1),r.fillStyle="#152f40",r.fillRect(-U.span,-200,U.span*2,400);for(let o=-U.span;o<U.span;o+=4)for(let a=96;a<160;a+=4){let l=Wn(o+2,a+2,U.map);r.fillStyle=l>10?"#7396a8":l>6?"#4a6b7d":l>2?"#2c5265":l<-.8?"#0a526c":"#152f40",r.fillRect(o,a,4,4),r.fillRect(-o-4,-a-4,4,4)}r.strokeStyle="#d6e7ff41",r.lineWidth=.46;for(let o=-U.span;o<=U.span;o+=U.span/4)r.strokeRect(o,-200,.05,400);for(let o=-200;o<=200;o+=20)r.strokeRect(-U.span,o,U.span*2,.05);for(let o of U.walls)r.fillStyle=o.k==="cliff"?"#516982":o.k==="pine"?"#467778":o.k==="freight"?"#728d9d":o.k==="barrier"?"#8b8274":"#a2b2be",r.fillRect(o.x-o.w,o.z-o.d,2*o.w,2*o.d);let s=(o,a,l)=>{r.fillStyle=l,r.font="bold "+(gn?8:9)+"px Arial",r.textAlign="center",r.textBaseline="middle",r.fillText(a,o.x,o.z)};for(let o of U.caves){r.fillStyle="#18677d",r.fillRect(o.x-5.8,o.z-o.d,11.6,2*o.d);for(let a of[-1,1])s({x:o.x,z:o.z+a*o.d},"\u25C9","#70f5ff")}Ln&&(r.beginPath(),r.arc(0,0,Xn.r,0,Math.PI*2),r.fillStyle="#ffd85b48",r.fill(),r.strokeStyle="#ffdf65",r.lineWidth=1.3,r.stroke(),s(Xn,"A","#fff5a1"));for(let o of U.posts)s(o,o.type==="tower"?"\u271B":o.type==="deck"?"\u25B3":"\u25A3","#ffc46a");for(let o of U.med)o.cool||s(o,"+","#6bffac");for(let o of U.huts)o.hp&&s({x:o.x+1,z:o.z},"W",o.hp<=100?"#ff9863":"#7ffff1");for(let o of U.loot)if(o.at<=U.time){if(o.k===10)continue;o.k===7?s(o,"G","#ffce55"):uh(U,o)||s(o,"W","#7ffff1")}for(let o of U.vehicles){let a={heli:"H",tank:"T",sled:"S"}[o.type];o.respawn?s({x:o.ox,z:o.oz},a+Math.ceil(o.respawn),"#ffbb7d"):o.patrol?s(o,"H",Fe(o.patrol.i,Se)?"#68dfff":"#ff8245"):o.driver<0&&s(o,a,"#fff")}for(let o of U.halls)s(o,o.hp?String(o.levels):"\xD7",o.hp<o.maxHP?"#ff8253":"#ffc767");for(let o of U.squad)Fe(o.i,Se)&&(s(o,o.slot?"\u25B2":"+",o.slot?"#6fffdc":"#63ff78"),o.mark&&["Cover","Attack"].includes(o.order)&&s(o.mark,"\u25CE","#fff"));for(let o of U.fires)Bc(r,o.line,Fe(o.i,Se)?"#ffb337ae":"#ff3e20c2");for(let o of U.bombs)o.i===Se&&o.sticky&&s(o,"C4","#ffca62");for(let o of U.traps)o.i===Se&&s(o,"\u25C6","#67f8ff");Kp(U,Se,r,s);for(let o of U.roofs)if(!o.building){if(o.crane){s(o,"C","#ffbc52");continue}o.tower&&(r.fillStyle="#ff9538",r.fillRect(o.rx-1.4,o.lz-1.4,2.8,2.8)),r.fillStyle="#ff9538",r.fillRect(o.lx-1.4,o.lz-1.4,2.8,2.8)}for(let o of U.traps)Im(o,Se)&&s(o,"\u25CF","#ff5248");U.whistle.owner===-1&&ee(n,U.whistle)<46&&s(U.whistle,"\u2605","#ffcc33"),s(U.caves[1],"Y","#ffba40"),U.bear&&ee(U.bear,n)<45&&s(U.bear,"B","#ffda8b"),U.yeti?.hp&&s(U.yeti,"Y","#ff6652");for(let o of U.barrages){r.beginPath(),r.arc(o.x,o.z,po,0,Math.PI*2),r.fillStyle=Fe(o.i,Se)?"#ffad353d":"#ff352c65",r.fill(),r.strokeStyle=Fe(o.i,Se)?"#ffba54":"#ff5248",r.lineWidth=1.4,r.stroke();for(let a of o.shots.slice(o.landed))r.fillRect(a.x-1.4,a.z-1.4,2.8,2.8)}for(let o of U.storms)r.beginPath(),r.arc(o.x,o.z,li,0,Math.PI*2),r.fillStyle="#73e7ff55",r.fill(),r.strokeStyle=Fe(o.i,Se)?"#73f3ff":"#ff6434",r.lineWidth=1.6,r.stroke();for(let o of U.players)if(!(o.i===Se||o.off||o.dead)){if(Fe(o.i,Se)){s(o,"\u25C6","#52ffcb");continue}(o.air||o.tank)&&s(o,o.air?"H":"T","#ff8043"),!o.dead&&o.scan&&s(o,"\u25CF","#ff5248")}Sf(U,n,r,gn,s),r.save(),r.translate(n.x,n.z),r.rotate(n.yaw),r.beginPath(),r.moveTo(0,-8),r.lineTo(5,5),r.lineTo(0,3),r.lineTo(-5,5),r.closePath(),r.fillStyle="#5bf7ff",r.strokeStyle="#091826",r.lineWidth=1,r.stroke(),r.fill(),r.restore()}function pM(n,e){let t=U.players[Se],i=zn(U,t),r=yr(t),s=Qt[r],o=U.vehicles[t.ride],a=U.vehicles[Xc(U,t)],l=Gn(U,t),c=uh(U,t),h=!!(t.air&&o?.jam>U.time),d=t.air&&U.rockets.some(O=>O.target===Se&&!O.decoy),u=t.air&&U.players.some(O=>!Fe(O.i,Se)&&O.lock&&O.lockTarget===Se);bi&&(l||t.dead||bi!=="patrol"&&bi!=="drop"&&bi!=="directive"&&(i.dead||i.shield)||U.win>=0||t.climb||t.hit>0||mo(U,t)?xs():Na.tick(U.time)),l&&gn&&Eo(),gn&&sf(U,t,!0),$("hud").classList.toggle("blinded",l),$("hud").classList.toggle("inTank",!!t.tank),l&&e>=f0&&(f0=e+300,ot(1800,300,.54,.47,!0));let m=U.caves.find(O=>Math.abs(t.x-O.x)<=O.w&&Math.abs(t.z-O.z)<=O.d+3&&t.y<6);$("zone").textContent=c&&!gn?"Armory \xB7 "+c.hp+" HP":m&&!gn?m===U.caves[1]?"Yeti lair":m.name:ti[U.map],t.life!==eh&&(eh=t.life,Vn.clear(),Object.assign(ze,{yaw:Se%2?Math.PI:0,pitch:0,low:!1})),t.air&&!ze.flying&&Math.abs(ze.pitch)<.15?ze.pitch=-.33:!t.air&&ze.flying&&(ze.pitch=0),t.climb&&!t.climb.down&&ze.pitch>-.115&&t.climb.elapsed/t.climb.duration>.55&&(ze.pitch+=(-.115-ze.pitch)*Math.min(1,n*12)),ze.flying=t.air,ze.precise=r===1,ze.far=r===1&&t.superScope&&t.longZoom,t.knife&&(ze.zoom=!1);for(let O of U.events)if(O.id>nh){if(nh=O.id,gs.event(O,Se),O.k==="sortie"&&Tt(Fe(Se,O.i)?"Pilot inbound \xB7 30s on station":"Enemy helicopter inbound \xB7 Equip launcher"),O.k==="slash"&&O.i===Se&&(ot(1300,92,.16,.2,!0),O.hit&&(ot(172,37,.2,.35),O.rear&&Tt("Silent takedown"))),O.k==="alarm"&&Fe(O.i,Se)&&(ot(530,1840,.46,.24),Tt("Wire tripped \xB7 Check the gold flare")),O.k==="rumble"&&ee(O,t)<170&&ot(150,22,2,.41,!0),O.k==="signal"&&Fe(O.i,Se)&&ot(450,1800,.4,.21),O.k==="fire"){if(O.gun===1){let ue=O.i===Se,xe=ue?.56:Math.max(.03,.34-ee(t,O)/800);ot(89,28,.59,xe),ot(3400,380,.089,xe,!0);let We=U;setTimeout(()=>{U===We&&Mn&&ot(810,86,.47,xe*.39,!0)},138),ue&&setTimeout(()=>{U===We&&Mn&&(ot(1350,480,.09,.16,!0),ot(680,148,.12,.13))},530)}let j=O.i===Se?.47:.19;O.gun===7&&(ot(116,29,.58,j*1.5),ot(4400,85,.44,j,!0)),ot(148,35,.22,j),ot(6600,210,O.gun===1?.51:.21,j,!0)}if(O.k==="flares"&&ee(t,O)<90&&(ot(5100,155,.89,.39,!0),ot(2200,120,.61,.16)),O.k==="collapse"&&ee(t,O)<95&&(ot(104,22,1.47,.56),ot(1450,70,1.18,.52,!0),O.i===Se&&Tt(O.house?"Watch house destroyed":"Armory destroyed")),O.k==="ice"&&O.i===Se&&($("marker").style.color="#83edff",Ji=.18,ot(1820,760,.11,.13)),O.k==="slain"&&(Tt("Yeti defeated"),ot(144,34,.78,.28),ot(2150,100,.5,.21,!0)),O.k==="blink"&&((O.i===Se||Math.min(ee(t,O),Math.hypot(t.x-O.X,t.z-O.Z))<36)&&(ot(320,1740,.21,.18),ot(3300,170,.42,.45,!0)),O.i===Se&&($("hud").animate?.([{boxShadow:"inset 0 0 19vmin #4edfff"},{boxShadow:"inset 0 0 0 transparent"}],390),Tt("Blink \xB7 "+Math.round(Math.hypot(O.x-O.X,O.z-O.Z))+" m"))),O.k==="drop"||O.k==="napalm"){let j=Fe(O.i,Se);Tt(O.k==="drop"?j?"Squad inbound \xB7 Tap Orders or press U":"Enemy paratroopers inbound":j?"Napalm inbound":"Enemy napalm inbound"),ot(520,980,.43,.16)}if(O.k==="squadFire"&&ee(O,t)<70&&ot(1200,160,.16,.21,!0),O.k==="trooper"&&!Fe(O.i,Se)&&(Ji=.18,$("marker").style.color="#ffb64e",O.down&&Tt("Enemy trooper down")),O.k==="toss"&&ee(O,t)<20&&(ot(710,230,.24,.14,!0),O.i===Se&&O.sticky&&Tt("C4 thrown \xB7 Tap Detonate to trigger")),O.k==="barrage"&&(O.i===Se&&Tt("Artillery inbound \xB7 6 missiles"),(O.i===Se||ee(O,t)<35)&&(ot(830,410,.47,.22),ot(126,47,.52,.25,!0))),(O.k==="storm"||O.k==="launch")&&(ot(340,80,.6,.3,!0),ot(410,970,.34,.16)),O.k==="roar"&&ee(t,O)<70&&(ot(133,35,.82,.33),ot(490,110,.8,.4,!0)),O.k==="whistle"&&(ot(1200,2300,.46,.18),ot(76,30,.76,.37),Tt(Fe(O.i,Se)?"Yeti summoned":U.yeti?.target===Se?"The Yeti is hunting you":"Enemy Yeti released")),O.k==="door"&&ee(O,t)<25&&(ot(340,60,.32,.25,!0),ot(90,36,.28,.13)),O.k==="message"&&O.i===Se&&Tt(O.text),O.k==="hit"&&O.source===Se){Ji=.22,_o=.61;let j=O.kind==="Headshot";$("damage").textContent=(j?"Headshot \xB7 ":O.armoured?"Armour \xB7 ":"")+O.value,$("damage").style.color=$("marker").style.color=j?"#ffbe50":O.armoured?"#89eeff":"#fff",ot(O.armoured?2270:1400,650,.13,.14),ot(275,63,.17,.19)}else O.k==="hit"&&O.i===Se&&(ot(460,55,.19,.37,!0),(Qt.some(j=>j.name===O.kind)||O.kind==="Headshot")&&(Pa=.66,$("bearing").style.transform="translate(-50%,-50%) rotate("+(O.from-t.yaw)+"rad)"));if(O.k==="down"&&O.source===Se&&(Ji=.42,$("marker").style.color="#ff6b41",ot(864,191,.32,.13)),O.k==="down"&&O.source===Se&&Tt(t.streak===4?"Napalm ready \xB7 4 streak":t.streak%3===0?"Blizzard strike ready":"Elimination  /  "+O.kind),["pulse","blast","burst"].includes(O.k)){let j=.75/(1+ee(t,O)*.025);ot(170,29,.89,j),ot(4700,130,.54,j,!0),ot(69,31,1.41,j*.59),O.vehicle&&Tt(br[O.vehicle]+" destroyed \xB7 See map for return time"),O.k==="pulse"&&O.i===Se&&Tt(yo[O.type]+" triggered")}}ui&&(ui.gain.value=o&&bo&&!sn?.1:0,o&&(Ia.frequency.value=(t.air?47+Math.sin(e*.047)*9:t.tank?39:59)+Math.abs(o.speed)*2)),Ji=Math.max(0,Ji-n),$("marker").style.opacity=Math.min(1,Ji*16),$("marker").style.scale=Ji?String(1+Math.max(0,Ji-.16)*1.42):"1",_o=Math.max(0,_o-n),Pa=Math.max(0,Pa-n),$("damage").style.opacity=Math.min(1,_o*6),$("damage").style.transform="translateY("+Math.round(_o*30-18)+"px)",$("bearing").style.opacity=Math.min(1,Pa*4),$("blood").style.opacity=t.hit*2.8+(t.hp<30?.25:0);let y=t.aim&&r===1&&!t.dead&&!t.knife;if($("scopeMask").hidden=!y,$("glassLabel").textContent=(t.longZoom&&t.superScope?"POLAR 16\xD7":t.build?.[1]&1?"RECON 8\xD7":"LYNX 6\xD7")+(t.thermal||t.ir?"  /  THERMAL":"  /  OPTICAL"),$("power").hidden=!y||!t.superScope||l,$("power").textContent=(ze.touch?"":"O  ")+(t.longZoom?t.build?.[1]&1?"Zoom 8\xD7":"Zoom 6\xD7":"Zoom 16\xD7"),$("blade").hidden=!!t.dead||t.mounted||!!t.climb||t.ride>=0||U.time<0||y,$("blade").textContent=(ze.touch?"":"9  ")+(t.knife?"Rifle":"Knife"),$("blade").classList.toggle("live",t.knife),$("us").textContent=Jr(U,Se),$("them").textContent=Jr(U,Se+1),Ln){let O=ee(Xn,t)<=Xn.r,j=Math.atan2(-t.x,t.z)-t.yaw,ue=["\u2191","\u2197","\u2192","\u2198","\u2193","\u2199","\u2190","\u2196"][(Math.round(j*4/Math.PI)%8+8)%8];$("objective").textContent="A  \xB7  "+(U.control===3?"Contested":U.control?U.control===1<<Se%2?"Holding":"Enemy holding":"Neutral")+(O?t.ride>=0?" \xB7 Exit vehicle":"":"  "+ue+" "+Math.round(ee(Xn,t))+" m"),$("objective").classList.toggle("hostile",!!(U.control&1<<(Se+1)%2))}if($("count").textContent=U.win>=0?"":U.time<0?Math.ceil(-U.time):t.dead?"DEPLOY IN "+Math.ceil(t.dead):"",$("hp").textContent=Math.ceil(t.hp)+" HP",$("line").firstElementChild.style.width=100*t.hp/Gr+"%",$("posture").hidden=t.mounted||!ze.touch||t.ride>=0||!!t.dead||!!t.climb||U.time<0,(t.ride>=0||t.climb||t.mounted)&&(ze.tilt=0,ze.prone=!1),(t.climb||t.mounted)&&(ze.low=!1),ze.touch)for(let[O,j]of[["leftPeek",ze.lean<0],["rightPeek",ze.lean>0],["prone",!!ze.prone]])$(O).setAttribute("aria-pressed",String(j));let M=ei(U,t),x=U.squad.find(O=>!O.slot&&O.patient===Se);$("condition").textContent=[t.knife?"Covert \xB7 Rear strike":t.superScope&&r===1?"Polar 16\xD7":"",x&&t.hp<Gr?x.healing?"Medic healing +14/s":"Medic "+Math.round(ee(x,t))+" m":"",M?"Floor "+(Math.round(t.y/4)+1)+" / "+M.levels:"",U.time<0?"Descending \xB7 "+Math.ceil(10*-U.time)+" m":"",t.blend>=1?"Snow camo active":t.blend?"Snow camo "+Math.floor(t.blend*100)+"%":"",t.leap?"Jump":t.roof>=0?U.roofs[t.roof].crane?"Crane platform":U.roofs[t.roof].tower?"Sniper tower":"Rooftop":"",t.camo?"Camo":"",t.freeze?"Frozen":"",t.armour?"Armour":"",t.rush?"Rush":"",t.prone?"Prone":t.low?"Crouched":"",t.shield?"Shield":"",t.scan?"Tracked":"",t.slow?"Slowed":"",t.ir?"IR \xB7 10s trail":""].filter(Boolean).join("  /  ");let v=U.vehicles.find(O=>O.respawn&&Math.hypot(O.ox-t.x,O.oz-t.z)<10);$("ride").textContent=o?br[o.type]+" \xB7 "+Math.ceil(o.hp)+"/"+o.max+" HP \xB7 "+Math.round(Math.abs(o.speed)*3.6)+" km/h \xB7 "+Math.round((o.yaw*180/Math.PI%360+360)%360)+"\xB0"+(t.air?" \xB7 "+Math.round(t.y-tt(t.x,t.z,U.map))+" m":""):v?br[v.type]+" returns in "+Math.ceil(v.respawn)+"s":"",$("optic").hidden=!t.tank||ze.third&&!ze.zoom,t.tank&&($("sightMode").textContent="BOREAL 90   /   "+(t.aim?"3\xD7":"1\xD7")+"   /   "+String(Math.round((t.yaw*180/Math.PI%360+360)%360)).padStart(3,"0")+"\xB0",$("breech").textContent=t.reload?"RELOADING":t.cd?"CYCLING":"READY");let b=!t.mounted&&t.ride<0&&!t.dead&&!t.climb&&!t.leap&&U.time>=0,A=b&&wa(U,t,ze);$("jump").hidden=!b||!ze.touch&&!A,$("jump").textContent=(ze.touch?"":"Space \xB7 ")+(A?t.roof>=0?"Jump down":"Vault out":"Jump"),jp(U,t,ze,l);let w=qc(U,t),p=!!(t.ir||y&&t.thermal)&&!t.dead&&!l;$("world").classList.toggle("thermal",p),$("hud").classList.toggle("thermal",p);let _=O=>O?" "+Math.ceil(O)+"s":"";$("skill").hidden=!!t.mounted,$("skill").disabled=t.air&&!o.flares,$("skill").classList.toggle("pilot",t.air),$("hud").classList.toggle("braced",!!t.mounted),$("skill").classList.toggle("inbound",!!d&&!!o?.flares),$("skill").textContent=(ze.touch?"":"B  ")+(t.air?o.flares?"Flares \xD7 1":h?"Flares active":"Flares spent":Aa[t.classId??t.gun]+((t.classId??t.gun)===1?"":_(t.cool))),$("mount").hidden=!t.cannon||t.ride>=0||t.dead||!!t.climb||U.time<0,$("mount").textContent=(ze.touch?"":"Y  ")+(t.mounted?"Pack cannon":"Mount cannon"),$("infra").textContent=(ze.touch?"":"I  ")+(y?t.thermal?"Optical":"Thermal":"IR"+_(t.ir||t.irCool)),$("infra").classList.toggle("live",p),$("skill").classList.toggle("live",!!(t.rush||t.camo||t.armour||t.climb));let f=Math.ceil((t.blinkAt||0)-U.time);$("blink").hidden=t.mounted||t.ride>=0||!!t.climb||t.dead||U.time<0,$("blink").disabled=f>0,$("blink").textContent=(ze.touch?"":"J  ")+"Blink"+(f>0?" "+f+"s":""),$("call").hidden=U.whistle.owner!==Se,$("call").textContent=ze.touch?"Whistle":"H  Whistle";let g=U.whistle.owner===-1&&ee(t,U.whistle)<46,S=U.yeti;$("hunt").hidden=!S&&!g,$("hunt").style.setProperty("--life",S?S.hp/1.2+"%":"0%"),$("hunt").textContent=S?S.hp?(S.wake?U.caves[1].name:Fe(S.owner,Se)?"Your Yeti":S.swing?"Dodge now":"Yeti")+" \xB7 "+S.hp+" HP \xB7 "+Math.round(ee(t,S))+" m \xB7 "+Math.ceil(S.life)+"s":"Yeti defeated":g?"\u2605 Secret whistle \xB7 "+Math.round(ee(t,U.whistle))+" m":"",$("run").textContent=t.napalm?"NAPALM READY":t.streak===3?"NAPALM 3 / 4":t.strike?"STRIKE READY":"STREAK "+t.streak%3+" / 3";let E=Math.ceil(U.dropAt[Se]-U.time),T=U.squad.filter(O=>Fe(O.i,Se));$("reinforce").hidden=l||t.dead||!!t.climb||U.time<0||!Number.isFinite(E),$("reinforce").disabled=!T.length&&E>0,$("reinforce").textContent=(ze.touch?"":"U  ")+(T.length?"Orders \xB7 "+T[0].order+" "+T.length:E>0?"Squad "+E+"s":"Reinforce"),$("napalm").hidden=l||!t.napalm||t.dead,$("napalm").textContent=(ze.touch?"":"N  ")+"Napalm";let R=U.players.find(O=>!Fe(O.i,Se)&&O.air)||U.vehicles.find(O=>O.patrol&&!Fe(O.patrol.i,Se)),L=ph(U,Se),C=L?.patrol,D=Math.ceil((L?.nextPatrol||0)-U.time),N=$("patrol");N.hidden=l||!!t.dead||!!t.climb||U.time<0||!L||t.air,N.disabled=!!C||L.driver>=0||!!L.respawn||D>0,N.textContent=C?C.until?C.until<=U.time?"Returning":"Pilot "+Math.ceil(C.until-U.time)+"s":"Pilot inbound":L.driver>=0?"Heli in use":L.respawn?"Heli "+Math.ceil(L.respawn)+"s":D>0?"Pilot "+D+"s":(ze.touch?"":"0  ")+"Air support",$("launch").hidden=t.mounted||t.ride>=0||t.dead||!R&&!t.launcher,$("launch").textContent=(ze.touch?"":"5  ")+(t.launcher?"Primary":"Launcher"),$("blizzard").hidden=l||!t.strike||t.dead,$("blizzard").textContent=(ze.touch?"":"V  ")+"Blizzard";let z=Math.ceil(U.reloadAt[Se]-U.time),B=$("artillery");B.hidden=l||t.dead||U.time<0||!!t.climb||!Number.isFinite(z),B.disabled=z>0,B.textContent=(ze.touch?"":"X  ")+"Artillery"+(z>0?" "+z+"s":"");let V=U.bombs.find(O=>O.i===Se&&O.sticky),se=U.vehicles[V?.mount],he=l||t.dead||!!t.climb||U.time<0||t.frags==null;$("frag").hidden=he||t.ride>=0,$("frag").disabled=!t.frags||U.time<t.throwAt||!!t.shield||!!t.freeze,$("frag").textContent=(ze.touch?"":"6  ")+"Grenade \xD7 "+t.frags,$("plastic").hidden=he||t.ride>=0&&!V,$("plastic").disabled=V?U.time<V.at||!!se&&t.ride===V.mount:!t.charges||U.time<t.throwAt||!!t.shield||!!t.freeze,$("plastic").classList.toggle("armed",!!V),$("plastic").textContent=(ze.touch?"":"7  ")+(V?se&&t.ride===V.mount?"Exit to trigger":U.time<V.at?"Arming\u2026":"Detonate"+(se?" \xB7 "+(se.type==="heli"?"Heli":se.type==="tank"?"Tank":"Sled"):""):"C4 \xD7 "+t.charges);let De=U.bombs.find(O=>!Fe(O.i,Se)&&(O.sticky?O.mount>=0&&O.mount===t.ride:Math.hypot(ee(O,t),O.y-t.y)<7)),Oe=mo(U,t),ae=U.barrages.find(O=>O.i===Se),W="",J=!1,Z=c||M||[...U.halls,...U.huts].find(O=>O.hp&&Math.abs(O.x-t.x)<O.w&&Math.abs(O.z-t.z)<O.d&&!t.air),q=U.fires.find(O=>!Fe(O.i,Se)&&Zi(O,t)),Q=U.storms.find(O=>!Fe(O.i,Se)&&ee(t,O)<li)||U.storms.find(O=>!Fe(O.i,Se));if(l)J=!0,W="Move to escape \xB7 "+Math.max(0,4+Q.timer).toFixed(1)+"s";else if(d||u||h)J=!h,d&&e>=La&&(La=e+290,ot(1480,780,.21,.3)),W=h?"Lock broken \xB7 "+Math.ceil(o.jam-U.time)+"s":(d?"Missile inbound":"Enemy locking on")+" \xB7 "+(o.flares?ze.touch?"Tap Flares":"B for flares":"Break sight or land");else if(lh(U,t))W=lh(U,t),J=!W.startsWith("Deep");else if(De)J=!0,W=De.sticky?"Enemy C4 attached \xB7 Exit now":"Grenade \xB7 Move! "+Math.max(0,De.at-U.time).toFixed(1)+"s";else if(q&&!Cn(U,t)&&!t.air)J=!0,W="Napalm \xB7 Move off the line \xB7 "+(q.start>U.time?(q.start-U.time).toFixed(1)+"s":Math.ceil(q.end-U.time)+"s left");else if(Z&&Z.hp<Z.maxHP)J=!0,W="Evacuate \xB7 "+Math.ceil(100*Z.hp/Z.maxHP)+"% structure"+(Oe?" \xB7 Artillery":"");else if(Oe){J=(!!Z||!Cn(U,t))&&!t.shield&&!t.air;let O=Oe.shots[0].at-U.time;J&&e>=La&&(La=e+460,ot(1260,610,.3,.33),ot(840,410,.32,.17)),W="\u26A0 ARTILLERY \xB7 "+(J?"Move "+Math.ceil(po-ee(t,Oe))+" m":"In cover")+" \xB7 "+(O>0?O.toFixed(1)+"s":6-Oe.landed+" left")}else Q?(J=ee(Q,t)<li&&!Cn(U,t),W="Blizzard \xB7 "+(J?"Move "+Math.ceil(li-ee(Q,t))+" m to escape":"Clear")+(Q.timer>0?" \xB7 "+Q.timer.toFixed(1)+"s":"")):t.launcher?W=R?t.reload?"Reloading launcher":t.lock===1?"Locked \xB7 Fire":t.lock?"Hold fire \xB7 "+Math.floor(t.lock*100)+"%":"Aim at heli \xB7 Hold fire":"No airborne target":U.bear&&ee(U.bear,t)<19&&U.bear.leave>U.time&&t.ride<0?(J=U.bear.target===Se,W="Polar bear \xB7 "+Math.ceil(ee(U.bear,t))+" m \xB7 "+(J&&U.bear.swipe?"Dodge!":"Shoot to scare away")):ae?W="Artillery \xB7 "+ae.landed+" / 6 impacts":U.storms.length&&(W="Blizzard \xB7 "+(U.storms[0].timer>0?U.storms[0].timer.toFixed(1)+"s":"Impact"));$("warning").hidden=!W||t.dead,$("warning").textContent=W,$("warning").classList.toggle("danger",J);let we=(w.roof>=0||w.door>=0||!!w.pickup)&&U.time>=0&&!t.dead&&!l,ye=$("ascend");if(ye.hidden=!we||t.aim,we&&(ye.textContent=(w.roof>=0?t.roof>=0?"\u2193  ":"\u2191  ":"")+w.label+(ze.touch?"":"  \xB7  E")),$("use").classList.toggle("ready",we),$("hint").textContent=we||t.dead?"":t.climb?w.label:t.reload?"RELOADING":w.label?(ze.touch?"Use \xB7 ":"E \xB7 ")+w.label:r===1&&!ze.touch?t.aim?"I thermal"+(t.superScope?" \xB7 O change zoom":""):"Z or hold right click to scope":U.time<1&&!t.aim&&!ze.touch?"K view \xB7 L prone \xB7 E use \xB7 P manual":"",$("ammo").textContent=t.knife?"Knife  /  Covert":s.name+"  /  "+t.clips[r]+" \xB7 "+ys(t,r,s),$("order").hidden=t.tank||t.mounted||t.air,$("order").textContent=(ze.touch?"":"Q  ")+yo[t.trap]+(t.trap===5?"":" \xD7 "+t.kit),$("deviceHint").textContent=t.air?o.flares?"COUNTERMEASURES \xB7 1":"COUNTERMEASURES \xB7 0":t.mounted?t.cd>.35?"BRACING\u2026":"MOUNTED \xB7 PACK TO MOVE":t.tank?"BOREAL 90 \xB7 MAIN GUN":["58 DMG + SLOW \xB7 3.6 M","REVEAL \xB7 9 M / 9 S","FREEZE \xB7 3 S","FALSE RADAR PING","RIG CLOSED DOOR","AIM TO MARK \xB7 12 S"][t.trap],_t&&$u(_n,_t,e),ze.touch){for(let[O,j]of[["scope",t.aim],["dash",ze.dash],["duck",t.low]])$(O).setAttribute("aria-pressed",String(j));$("use").textContent=o?"Exit":w.pickup?"Take":w.door>=0?"Door":we?t.roof>=0?"Down":"Climb":a?"Ride":"Use"}!l&&e-ju>80&&(dM(t,i),ju=e)}function E0(n){if(requestAnimationFrame(E0),!Mn)return;let e=Ve((n-Qc)/1e3,0,.1);if(Qc=n,on&&sn){ui&&(ui.gain.value=0);return}if(!on){if(!_t.connected)return;let i=n-Qu;if(Se&&i>3e3&&!$i&&U.win<0&&ji("Waiting for the host\u2026"),!_t.modern&&i>25e3){_t.reset();return}if(!Se&&$i)return}let t=Vn.read();if(Se){if(n>Wr&&!_t.busy&&(_t.send({type:"input",round:Mi,c:t}),Vn.spend(),Wr=n+33),$i)return}else{Da+=e,Ni[0]=t;for(let i=1;i<Ni.length;i++)n-th[i]>550&&(Ni[i]={yaw:U.players[i].yaw,pitch:U.players[i].pitch});for(;Da>=1/60&&U.win<0;)if(on&&(Ni[1]=wm(U)),Sm(U,1/60,Ni),Da-=1/60,Vn.spend(),_t)for(let i=1;i<Ni.length;i++)for(let r of M0)Ni[i][r]=!1;_t&&!U.ending&&(U.win>=0||n>Wr&&!_t.busy)&&(_t.send({type:"state",round:Mi,...b0()})&&(ef=U.id),Wr=n+(zi.length>2?66:45))}pM(e,n),gs.draw(U,Se,ze,e),U.win>=0&&(U.ending=(U.ending||0)+e)>1.48&&fM()}requestAnimationFrame(E0);})();
