(()=>{var C_=Object.defineProperty;var R_=(r,e)=>{for(var t in e)C_(r,t,{get:e[t],enumerable:!0})};var _m={name:"ECDSA",namedCurve:"P-256"},vm={name:"ECDSA",hash:"SHA-256"},Lf=r=>new TextEncoder().encode(r),zr=r=>btoa(String.fromCharCode(...new Uint8Array(r))).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,""),Df=r=>Uint8Array.from(atob(r.replace(/-/g,"+").replace(/_/g,"/")),e=>e.charCodeAt(0)),I_=r=>crypto.getRandomValues(new Uint8Array(r));async function P_(r,e){let t=await crypto.subtle.importKey("raw",Lf(r),"PBKDF2",!1,["deriveKey"]);return crypto.subtle.deriveKey({name:"PBKDF2",hash:"SHA-256",iterations:6e5,salt:e},t,{name:"AES-GCM",length:256},!1,["encrypt","decrypt"])}async function ym(r){let e=new Uint8Array(await crypto.subtle.digest("SHA-256",Lf("classic-room-1/"+r))),t=n=>Array.from(n,i=>i.toString(16).padStart(2,"0")).join("");return{pub:r,id:"wo-club-"+t(e.slice(0,16)),proof:t(e.slice(16))}}async function Mm(r,e){let t=Df(r);if(t.length!==140||!/^\d{4}$/.test(e))throw Error("Invalid card or PIN");let n=await P_(e,t.slice(0,16)),i=new Uint8Array(await crypto.subtle.decrypt({name:"AES-GCM",iv:t.slice(16,28)},n,t.slice(28))),s={kty:"EC",crv:"P-256",x:zr(i.slice(0,32)),y:zr(i.slice(32,64)),d:zr(i.slice(64))},a=await crypto.subtle.importKey("jwk",s,_m,!1,["sign"]);return{...await ym(zr(i.slice(0,64))),signer:a}}async function Sm(r){let e=Df(r);if(e.length!==64||zr(e)!==r)throw Error("Invalid guest card");let t=await crypto.subtle.importKey("raw",new Uint8Array([4,...e]),_m,!1,["verify"]);return{...await ym(r),verifier:t}}var bm=(r,e,t)=>Lf((t==="last-stand"?"whiteout-basin-1/":"whiteout-lobby-1/")+r+"/"+e),wm={secure:!0,config:{iceServers:[{urls:"stun:stun.l.google.com:19302"},{urls:"stun:stun.cloudflare.com:3478"}]}};function Tm(r,e,t,n="whiteout"){let i,s=!1,a,o;function l(){clearTimeout(a),clearTimeout(o);let h=i;i=null,h?.destroy()}function c(){if(s)return;let h,f=u=>{s||i!==h||(l(),t(u?.type==="unavailable-id"?"Room in use. Close the other host tab. Retrying\u2026":"Restoring friend link\u2026"),a=setTimeout(c,3800))};try{h=i=new Peer(r.id,wm)}catch{t("Room unavailable. Reopen in Safari.");return}o=setTimeout(f,15e3),h.on("open",()=>{h===i&&(clearTimeout(o),t("Friend link active"))}),h.on("error",u=>{(!h.open||h.disconnected||u.type==="unavailable-id")&&f(u)}),h.on("close",f),h.on("disconnected",f),h.on("connection",u=>{if(h!==i||u.metadata?.proof!==r.proof||!/^[\w-]{22}$/.test(u.metadata?.nonce||""))return u.close();let d=setTimeout(()=>u.close(),12e3);u.on("close",()=>clearTimeout(d)),u.on("error",()=>u.close()),u.on("open",async()=>{try{let p=zr(await crypto.subtle.sign(vm,r.signer,bm(u.metadata.nonce,e,n)));i===h&&u.open&&u.send({key:e,signature:p,mode:n})}catch{u.close()}})})}return c(),()=>{s=!0,l()}}function Am(r,e,t){let n,i=!1,s,a;function o(){clearTimeout(s),clearTimeout(a);let h=n;n=null,h?.destroy()}function l(){i=!0,o()}function c(){if(i)return;let h,f=zr(I_(16)),u=d=>{i||h!==n||(o(),e(d?.type==="peer-unavailable"?"Waiting for the host to open the lobby\u2026":"Looking for the room again\u2026"),s=setTimeout(c,5500))};try{h=n=new Peer(void 0,wm)}catch{e("Connection unavailable. Reopen in Safari.");return}a=setTimeout(u,16e3),h.on("error",u),h.on("close",u),h.on("disconnected",u),h.on("open",()=>{if(h!==n)return;let d;try{d=h.connect(r.id,{serialization:"json",reliable:!0,metadata:{nonce:f,proof:r.proof}})}catch{return u()}if(!d)return u();d.on("error",u),d.on("close",u),d.on("data",async p=>{if(h===n)try{if(!/^[a-f0-9]{32}$/.test(p?.key)||!/^[\w-]{86}$/.test(p.signature))return u();let x=p.mode??"whiteout";if(x!=="whiteout"&&x!=="last-stand")return u();let m=await crypto.subtle.verify(vm,r.verifier,Df(p.signature),bm(f,p.key,x));if(h!==n)return;if(!m)return u();l(),t(p.key,x)}catch{u()}})})}return c(),l}var Em=(function(){var r=function(v,S){var y=236,T=17,b=v,_=t[S],M=null,w=0,E=null,A=[],I={},F=function(O,G){w=b*4+17,M=(function(q){for(var U=new Array(q),Z=0;Z<q;Z+=1){U[Z]=new Array(q);for(var ce=0;ce<q;ce+=1)U[Z][ce]=null}return U})(w),P(0,0),P(w-7,0),P(0,w-7),N(),Q(),B(O,G),b>=7&&Y(O),E==null&&(E=ie(b,_,A)),K(E,G)},P=function(O,G){for(var q=-1;q<=7;q+=1)if(!(O+q<=-1||w<=O+q))for(var U=-1;U<=7;U+=1)G+U<=-1||w<=G+U||(0<=q&&q<=6&&(U==0||U==6)||0<=U&&U<=6&&(q==0||q==6)||2<=q&&q<=4&&2<=U&&U<=4?M[O+q][G+U]=!0:M[O+q][G+U]=!1)},V=function(){for(var O=0,G=0,q=0;q<8;q+=1){F(!0,q);var U=i.getLostPoint(I);(q==0||O>U)&&(O=U,G=q)}return G},Q=function(){for(var O=8;O<w-8;O+=1)M[O][6]==null&&(M[O][6]=O%2==0);for(var G=8;G<w-8;G+=1)M[6][G]==null&&(M[6][G]=G%2==0)},N=function(){for(var O=i.getPatternPosition(b),G=0;G<O.length;G+=1)for(var q=0;q<O.length;q+=1){var U=O[G],Z=O[q];if(M[U][Z]==null)for(var ce=-2;ce<=2;ce+=1)for(var pe=-2;pe<=2;pe+=1)ce==-2||ce==2||pe==-2||pe==2||ce==0&&pe==0?M[U+ce][Z+pe]=!0:M[U+ce][Z+pe]=!1}},Y=function(O){for(var G=i.getBCHTypeNumber(b),q=0;q<18;q+=1){var U=!O&&(G>>q&1)==1;M[Math.floor(q/3)][q%3+w-8-3]=U}for(var q=0;q<18;q+=1){var U=!O&&(G>>q&1)==1;M[q%3+w-8-3][Math.floor(q/3)]=U}},B=function(O,G){for(var q=_<<3|G,U=i.getBCHTypeInfo(q),Z=0;Z<15;Z+=1){var ce=!O&&(U>>Z&1)==1;Z<6?M[Z][8]=ce:Z<8?M[Z+1][8]=ce:M[w-15+Z][8]=ce}for(var Z=0;Z<15;Z+=1){var ce=!O&&(U>>Z&1)==1;Z<8?M[8][w-Z-1]=ce:Z<9?M[8][15-Z-1+1]=ce:M[8][15-Z-1]=ce}M[w-8][8]=!O},K=function(O,G){for(var q=-1,U=w-1,Z=7,ce=0,pe=i.getMaskFunction(G),_e=w-1;_e>0;_e-=2)for(_e==6&&(_e-=1);;){for(var j=0;j<2;j+=1)if(M[U][_e-j]==null){var X=!1;ce<O.length&&(X=(O[ce]>>>Z&1)==1);var $=pe(U,_e-j);$&&(X=!X),M[U][_e-j]=X,Z-=1,Z==-1&&(ce+=1,Z=7)}if(U+=q,U<0||w<=U){U-=q,q=-q;break}}},k=function(O,G){for(var q=0,U=0,Z=0,ce=new Array(G.length),pe=new Array(G.length),_e=0;_e<G.length;_e+=1){var j=G[_e].dataCount,X=G[_e].totalCount-j;U=Math.max(U,j),Z=Math.max(Z,X),ce[_e]=new Array(j);for(var $=0;$<ce[_e].length;$+=1)ce[_e][$]=255&O.getBuffer()[$+q];q+=j;var he=i.getErrorCorrectPolynomial(X),Me=a(ce[_e],he.getLength()-1),be=Me.mod(he);pe[_e]=new Array(he.getLength()-1);for(var $=0;$<pe[_e].length;$+=1){var Re=$+be.getLength()-pe[_e].length;pe[_e][$]=Re>=0?be.getAt(Re):0}}for(var ze=0,$=0;$<G.length;$+=1)ze+=G[$].totalCount;for(var Ke=new Array(ze),rt=0,$=0;$<U;$+=1)for(var _e=0;_e<G.length;_e+=1)$<ce[_e].length&&(Ke[rt]=ce[_e][$],rt+=1);for(var $=0;$<Z;$+=1)for(var _e=0;_e<G.length;_e+=1)$<pe[_e].length&&(Ke[rt]=pe[_e][$],rt+=1);return Ke},ie=function(O,G,q){for(var U=o.getRSBlocks(O,G),Z=l(),ce=0;ce<q.length;ce+=1){var pe=q[ce];Z.put(pe.getMode(),4),Z.put(pe.getLength(),i.getLengthInBits(pe.getMode(),O)),pe.write(Z)}for(var _e=0,ce=0;ce<U.length;ce+=1)_e+=U[ce].dataCount;if(Z.getLengthInBits()>_e*8)throw"code length overflow. ("+Z.getLengthInBits()+">"+_e*8+")";for(Z.getLengthInBits()+4<=_e*8&&Z.put(0,4);Z.getLengthInBits()%8!=0;)Z.putBit(!1);for(;!(Z.getLengthInBits()>=_e*8||(Z.put(y,8),Z.getLengthInBits()>=_e*8));)Z.put(T,8);return k(Z,U)};I.addData=function(O,G){G=G||"Byte";var q=null;switch(G){case"Numeric":q=c(O);break;case"Alphanumeric":q=h(O);break;case"Byte":q=f(O);break;case"Kanji":q=u(O);break;default:throw"mode:"+G}A.push(q),E=null},I.isDark=function(O,G){if(O<0||w<=O||G<0||w<=G)throw O+","+G;return M[O][G]},I.getModuleCount=function(){return w},I.make=function(){if(b<1){for(var O=1;O<40;O++){for(var G=o.getRSBlocks(O,_),q=l(),U=0;U<A.length;U++){var Z=A[U];q.put(Z.getMode(),4),q.put(Z.getLength(),i.getLengthInBits(Z.getMode(),O)),Z.write(q)}for(var ce=0,U=0;U<G.length;U++)ce+=G[U].dataCount;if(q.getLengthInBits()<=ce*8)break}b=O}F(!1,V())},I.createTableTag=function(O,G){O=O||2,G=typeof G>"u"?O*4:G;var q="";q+='<table style="',q+=" border-width: 0px; border-style: none;",q+=" border-collapse: collapse;",q+=" padding: 0px; margin: "+G+"px;",q+='">',q+="<tbody>";for(var U=0;U<I.getModuleCount();U+=1){q+="<tr>";for(var Z=0;Z<I.getModuleCount();Z+=1)q+='<td style="',q+=" border-width: 0px; border-style: none;",q+=" border-collapse: collapse;",q+=" padding: 0px; margin: 0px;",q+=" width: "+O+"px;",q+=" height: "+O+"px;",q+=" background-color: ",q+=I.isDark(U,Z)?"#000000":"#ffffff",q+=";",q+='"/>';q+="</tr>"}return q+="</tbody>",q+="</table>",q},I.createSvgTag=function(O,G,q,U){var Z={};typeof arguments[0]=="object"&&(Z=arguments[0],O=Z.cellSize,G=Z.margin,q=Z.alt,U=Z.title),O=O||2,G=typeof G>"u"?O*4:G,q=typeof q=="string"?{text:q}:q||{},q.text=q.text||null,q.id=q.text?q.id||"qrcode-description":null,U=typeof U=="string"?{text:U}:U||{},U.text=U.text||null,U.id=U.text?U.id||"qrcode-title":null;var ce=I.getModuleCount()*O+G*2,pe,_e,j,X,$="",he;for(he="l"+O+",0 0,"+O+" -"+O+",0 0,-"+O+"z ",$+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',$+=Z.scalable?"":' width="'+ce+'px" height="'+ce+'px"',$+=' viewBox="0 0 '+ce+" "+ce+'" ',$+=' preserveAspectRatio="xMinYMin meet"',$+=U.text||q.text?' role="img" aria-labelledby="'+ue([U.id,q.id].join(" ").trim())+'"':"",$+=">",$+=U.text?'<title id="'+ue(U.id)+'">'+ue(U.text)+"</title>":"",$+=q.text?'<description id="'+ue(q.id)+'">'+ue(q.text)+"</description>":"",$+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',$+='<path d="',j=0;j<I.getModuleCount();j+=1)for(X=j*O+G,pe=0;pe<I.getModuleCount();pe+=1)I.isDark(j,pe)&&(_e=pe*O+G,$+="M"+_e+","+X+he);return $+='" stroke="transparent" fill="black"/>',$+="</svg>",$},I.createDataURL=function(O,G){O=O||2,G=typeof G>"u"?O*4:G;var q=I.getModuleCount()*O+G*2,U=G,Z=q-G;return g(q,q,function(ce,pe){if(U<=ce&&ce<Z&&U<=pe&&pe<Z){var _e=Math.floor((ce-U)/O),j=Math.floor((pe-U)/O);return I.isDark(j,_e)?0:1}else return 1})},I.createImgTag=function(O,G,q){O=O||2,G=typeof G>"u"?O*4:G;var U=I.getModuleCount()*O+G*2,Z="";return Z+="<img",Z+=' src="',Z+=I.createDataURL(O,G),Z+='"',Z+=' width="',Z+=U,Z+='"',Z+=' height="',Z+=U,Z+='"',q&&(Z+=' alt="',Z+=ue(q),Z+='"'),Z+="/>",Z};var ue=function(O){for(var G="",q=0;q<O.length;q+=1){var U=O.charAt(q);switch(U){case"<":G+="&lt;";break;case">":G+="&gt;";break;case"&":G+="&amp;";break;case'"':G+="&quot;";break;default:G+=U;break}}return G},J=function(O){var G=1;O=typeof O>"u"?G*2:O;var q=I.getModuleCount()*G+O*2,U=O,Z=q-O,ce,pe,_e,j,X,$={"\u2588\u2588":"\u2588","\u2588 ":"\u2580"," \u2588":"\u2584","  ":" "},he={"\u2588\u2588":"\u2580","\u2588 ":"\u2580"," \u2588":" ","  ":" "},Me="";for(ce=0;ce<q;ce+=2){for(_e=Math.floor((ce-U)/G),j=Math.floor((ce+1-U)/G),pe=0;pe<q;pe+=1)X="\u2588",U<=pe&&pe<Z&&U<=ce&&ce<Z&&I.isDark(_e,Math.floor((pe-U)/G))&&(X=" "),U<=pe&&pe<Z&&U<=ce+1&&ce+1<Z&&I.isDark(j,Math.floor((pe-U)/G))?X+=" ":X+="\u2588",Me+=O<1&&ce+1>=Z?he[X]:$[X];Me+=`
`}return q%2&&O>0?Me.substring(0,Me.length-q-1)+Array(q+1).join("\u2580"):Me.substring(0,Me.length-1)};return I.createASCII=function(O,G){if(O=O||1,O<2)return J(G);O-=1,G=typeof G>"u"?O*2:G;var q=I.getModuleCount()*O+G*2,U=G,Z=q-G,ce,pe,_e,j,X=Array(O+1).join("\u2588\u2588"),$=Array(O+1).join("  "),he="",Me="";for(ce=0;ce<q;ce+=1){for(_e=Math.floor((ce-U)/O),Me="",pe=0;pe<q;pe+=1)j=1,U<=pe&&pe<Z&&U<=ce&&ce<Z&&I.isDark(_e,Math.floor((pe-U)/O))&&(j=0),Me+=j?X:$;for(_e=0;_e<O;_e+=1)he+=Me+`
`}return he.substring(0,he.length-1)},I.renderTo2dContext=function(O,G){G=G||2;for(var q=I.getModuleCount(),U=0;U<q;U++)for(var Z=0;Z<q;Z++)O.fillStyle=I.isDark(U,Z)?"black":"white",O.fillRect(U*G,Z*G,G,G)},I};r.stringToBytesFuncs={default:function(v){for(var S=[],y=0;y<v.length;y+=1){var T=v.charCodeAt(y);S.push(T&255)}return S}},r.stringToBytes=r.stringToBytesFuncs.default,r.createStringToBytes=function(v,S){var y=(function(){for(var b=x(v),_=function(){var Q=b.read();if(Q==-1)throw"eof";return Q},M=0,w={};;){var E=b.read();if(E==-1)break;var A=_(),I=_(),F=_(),P=String.fromCharCode(E<<8|A),V=I<<8|F;w[P]=V,M+=1}if(M!=S)throw M+" != "+S;return w})(),T=63;return function(b){for(var _=[],M=0;M<b.length;M+=1){var w=b.charCodeAt(M);if(w<128)_.push(w);else{var E=y[b.charAt(M)];typeof E=="number"?(E&255)==E?_.push(E):(_.push(E>>>8),_.push(E&255)):_.push(T)}}return _}};var e={MODE_NUMBER:1,MODE_ALPHA_NUM:2,MODE_8BIT_BYTE:4,MODE_KANJI:8},t={L:1,M:0,Q:3,H:2},n={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7},i=(function(){var v=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],S=1335,y=7973,T=21522,b={},_=function(M){for(var w=0;M!=0;)w+=1,M>>>=1;return w};return b.getBCHTypeInfo=function(M){for(var w=M<<10;_(w)-_(S)>=0;)w^=S<<_(w)-_(S);return(M<<10|w)^T},b.getBCHTypeNumber=function(M){for(var w=M<<12;_(w)-_(y)>=0;)w^=y<<_(w)-_(y);return M<<12|w},b.getPatternPosition=function(M){return v[M-1]},b.getMaskFunction=function(M){switch(M){case n.PATTERN000:return function(w,E){return(w+E)%2==0};case n.PATTERN001:return function(w,E){return w%2==0};case n.PATTERN010:return function(w,E){return E%3==0};case n.PATTERN011:return function(w,E){return(w+E)%3==0};case n.PATTERN100:return function(w,E){return(Math.floor(w/2)+Math.floor(E/3))%2==0};case n.PATTERN101:return function(w,E){return w*E%2+w*E%3==0};case n.PATTERN110:return function(w,E){return(w*E%2+w*E%3)%2==0};case n.PATTERN111:return function(w,E){return(w*E%3+(w+E)%2)%2==0};default:throw"bad maskPattern:"+M}},b.getErrorCorrectPolynomial=function(M){for(var w=a([1],0),E=0;E<M;E+=1)w=w.multiply(a([1,s.gexp(E)],0));return w},b.getLengthInBits=function(M,w){if(1<=w&&w<10)switch(M){case e.MODE_NUMBER:return 10;case e.MODE_ALPHA_NUM:return 9;case e.MODE_8BIT_BYTE:return 8;case e.MODE_KANJI:return 8;default:throw"mode:"+M}else if(w<27)switch(M){case e.MODE_NUMBER:return 12;case e.MODE_ALPHA_NUM:return 11;case e.MODE_8BIT_BYTE:return 16;case e.MODE_KANJI:return 10;default:throw"mode:"+M}else if(w<41)switch(M){case e.MODE_NUMBER:return 14;case e.MODE_ALPHA_NUM:return 13;case e.MODE_8BIT_BYTE:return 16;case e.MODE_KANJI:return 12;default:throw"mode:"+M}else throw"type:"+w},b.getLostPoint=function(M){for(var w=M.getModuleCount(),E=0,A=0;A<w;A+=1)for(var I=0;I<w;I+=1){for(var F=0,P=M.isDark(A,I),V=-1;V<=1;V+=1)if(!(A+V<0||w<=A+V))for(var Q=-1;Q<=1;Q+=1)I+Q<0||w<=I+Q||V==0&&Q==0||P==M.isDark(A+V,I+Q)&&(F+=1);F>5&&(E+=3+F-5)}for(var A=0;A<w-1;A+=1)for(var I=0;I<w-1;I+=1){var N=0;M.isDark(A,I)&&(N+=1),M.isDark(A+1,I)&&(N+=1),M.isDark(A,I+1)&&(N+=1),M.isDark(A+1,I+1)&&(N+=1),(N==0||N==4)&&(E+=3)}for(var A=0;A<w;A+=1)for(var I=0;I<w-6;I+=1)M.isDark(A,I)&&!M.isDark(A,I+1)&&M.isDark(A,I+2)&&M.isDark(A,I+3)&&M.isDark(A,I+4)&&!M.isDark(A,I+5)&&M.isDark(A,I+6)&&(E+=40);for(var I=0;I<w;I+=1)for(var A=0;A<w-6;A+=1)M.isDark(A,I)&&!M.isDark(A+1,I)&&M.isDark(A+2,I)&&M.isDark(A+3,I)&&M.isDark(A+4,I)&&!M.isDark(A+5,I)&&M.isDark(A+6,I)&&(E+=40);for(var Y=0,I=0;I<w;I+=1)for(var A=0;A<w;A+=1)M.isDark(A,I)&&(Y+=1);var B=Math.abs(100*Y/w/w-50)/5;return E+=B*10,E},b})(),s=(function(){for(var v=new Array(256),S=new Array(256),y=0;y<8;y+=1)v[y]=1<<y;for(var y=8;y<256;y+=1)v[y]=v[y-4]^v[y-5]^v[y-6]^v[y-8];for(var y=0;y<255;y+=1)S[v[y]]=y;var T={};return T.glog=function(b){if(b<1)throw"glog("+b+")";return S[b]},T.gexp=function(b){for(;b<0;)b+=255;for(;b>=256;)b-=255;return v[b]},T})();function a(v,S){if(typeof v.length>"u")throw v.length+"/"+S;var y=(function(){for(var b=0;b<v.length&&v[b]==0;)b+=1;for(var _=new Array(v.length-b+S),M=0;M<v.length-b;M+=1)_[M]=v[M+b];return _})(),T={};return T.getAt=function(b){return y[b]},T.getLength=function(){return y.length},T.multiply=function(b){for(var _=new Array(T.getLength()+b.getLength()-1),M=0;M<T.getLength();M+=1)for(var w=0;w<b.getLength();w+=1)_[M+w]^=s.gexp(s.glog(T.getAt(M))+s.glog(b.getAt(w)));return a(_,0)},T.mod=function(b){if(T.getLength()-b.getLength()<0)return T;for(var _=s.glog(T.getAt(0))-s.glog(b.getAt(0)),M=new Array(T.getLength()),w=0;w<T.getLength();w+=1)M[w]=T.getAt(w);for(var w=0;w<b.getLength();w+=1)M[w]^=s.gexp(s.glog(b.getAt(w))+_);return a(M,0).mod(b)},T}var o=(function(){var v=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],S=function(b,_){var M={};return M.totalCount=b,M.dataCount=_,M},y={},T=function(b,_){switch(_){case t.L:return v[(b-1)*4+0];case t.M:return v[(b-1)*4+1];case t.Q:return v[(b-1)*4+2];case t.H:return v[(b-1)*4+3];default:return}};return y.getRSBlocks=function(b,_){var M=T(b,_);if(typeof M>"u")throw"bad rs block @ typeNumber:"+b+"/errorCorrectionLevel:"+_;for(var w=M.length/3,E=[],A=0;A<w;A+=1)for(var I=M[A*3+0],F=M[A*3+1],P=M[A*3+2],V=0;V<I;V+=1)E.push(S(F,P));return E},y})(),l=function(){var v=[],S=0,y={};return y.getBuffer=function(){return v},y.getAt=function(T){var b=Math.floor(T/8);return(v[b]>>>7-T%8&1)==1},y.put=function(T,b){for(var _=0;_<b;_+=1)y.putBit((T>>>b-_-1&1)==1)},y.getLengthInBits=function(){return S},y.putBit=function(T){var b=Math.floor(S/8);v.length<=b&&v.push(0),T&&(v[b]|=128>>>S%8),S+=1},y},c=function(v){var S=e.MODE_NUMBER,y=v,T={};T.getMode=function(){return S},T.getLength=function(M){return y.length},T.write=function(M){for(var w=y,E=0;E+2<w.length;)M.put(b(w.substring(E,E+3)),10),E+=3;E<w.length&&(w.length-E==1?M.put(b(w.substring(E,E+1)),4):w.length-E==2&&M.put(b(w.substring(E,E+2)),7))};var b=function(M){for(var w=0,E=0;E<M.length;E+=1)w=w*10+_(M.charAt(E));return w},_=function(M){if("0"<=M&&M<="9")return M.charCodeAt(0)-48;throw"illegal char :"+M};return T},h=function(v){var S=e.MODE_ALPHA_NUM,y=v,T={};T.getMode=function(){return S},T.getLength=function(_){return y.length},T.write=function(_){for(var M=y,w=0;w+1<M.length;)_.put(b(M.charAt(w))*45+b(M.charAt(w+1)),11),w+=2;w<M.length&&_.put(b(M.charAt(w)),6)};var b=function(_){if("0"<=_&&_<="9")return _.charCodeAt(0)-48;if("A"<=_&&_<="Z")return _.charCodeAt(0)-65+10;switch(_){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+_}};return T},f=function(v){var S=e.MODE_8BIT_BYTE,y=v,T=r.stringToBytes(v),b={};return b.getMode=function(){return S},b.getLength=function(_){return T.length},b.write=function(_){for(var M=0;M<T.length;M+=1)_.put(T[M],8)},b},u=function(v){var S=e.MODE_KANJI,y=v,T=r.stringToBytesFuncs.SJIS;if(!T)throw"sjis not supported.";(function(M,w){var E=T(M);if(E.length!=2||(E[0]<<8|E[1])!=w)throw"sjis not supported."})("\u53CB",38726);var b=T(v),_={};return _.getMode=function(){return S},_.getLength=function(M){return~~(b.length/2)},_.write=function(M){for(var w=b,E=0;E+1<w.length;){var A=(255&w[E])<<8|255&w[E+1];if(33088<=A&&A<=40956)A-=33088;else if(57408<=A&&A<=60351)A-=49472;else throw"illegal char at "+(E+1)+"/"+A;A=(A>>>8&255)*192+(A&255),M.put(A,13),E+=2}if(E<w.length)throw"illegal char at "+(E+1)},_},d=function(){var v=[],S={};return S.writeByte=function(y){v.push(y&255)},S.writeShort=function(y){S.writeByte(y),S.writeByte(y>>>8)},S.writeBytes=function(y,T,b){T=T||0,b=b||y.length;for(var _=0;_<b;_+=1)S.writeByte(y[_+T])},S.writeString=function(y){for(var T=0;T<y.length;T+=1)S.writeByte(y.charCodeAt(T))},S.toByteArray=function(){return v},S.toString=function(){var y="";y+="[";for(var T=0;T<v.length;T+=1)T>0&&(y+=","),y+=v[T];return y+="]",y},S},p=function(){var v=0,S=0,y=0,T="",b={},_=function(w){T+=String.fromCharCode(M(w&63))},M=function(w){if(!(w<0)){if(w<26)return 65+w;if(w<52)return 97+(w-26);if(w<62)return 48+(w-52);if(w==62)return 43;if(w==63)return 47}throw"n:"+w};return b.writeByte=function(w){for(v=v<<8|w&255,S+=8,y+=1;S>=6;)_(v>>>S-6),S-=6},b.flush=function(){if(S>0&&(_(v<<6-S),v=0,S=0),y%3!=0)for(var w=3-y%3,E=0;E<w;E+=1)T+="="},b.toString=function(){return T},b},x=function(v){var S=v,y=0,T=0,b=0,_={};_.read=function(){for(;b<8;){if(y>=S.length){if(b==0)return-1;throw"unexpected end of file./"+b}var w=S.charAt(y);if(y+=1,w=="=")return b=0,-1;if(w.match(/^\s$/))continue;T=T<<6|M(w.charCodeAt(0)),b+=6}var E=T>>>b-8&255;return b-=8,E};var M=function(w){if(65<=w&&w<=90)return w-65;if(97<=w&&w<=122)return w-97+26;if(48<=w&&w<=57)return w-48+52;if(w==43)return 62;if(w==47)return 63;throw"c:"+w};return _},m=function(v,S){var y=v,T=S,b=new Array(v*S),_={};_.setPixel=function(A,I,F){b[I*y+A]=F},_.write=function(A){A.writeString("GIF87a"),A.writeShort(y),A.writeShort(T),A.writeByte(128),A.writeByte(0),A.writeByte(0),A.writeByte(0),A.writeByte(0),A.writeByte(0),A.writeByte(255),A.writeByte(255),A.writeByte(255),A.writeString(","),A.writeShort(0),A.writeShort(0),A.writeShort(y),A.writeShort(T),A.writeByte(0);var I=2,F=w(I);A.writeByte(I);for(var P=0;F.length-P>255;)A.writeByte(255),A.writeBytes(F,P,255),P+=255;A.writeByte(F.length-P),A.writeBytes(F,P,F.length-P),A.writeByte(0),A.writeString(";")};var M=function(A){var I=A,F=0,P=0,V={};return V.write=function(Q,N){if(Q>>>N)throw"length over";for(;F+N>=8;)I.writeByte(255&(Q<<F|P)),N-=8-F,Q>>>=8-F,P=0,F=0;P=Q<<F|P,F=F+N},V.flush=function(){F>0&&I.writeByte(P)},V},w=function(A){for(var I=1<<A,F=(1<<A)+1,P=A+1,V=E(),Q=0;Q<I;Q+=1)V.add(String.fromCharCode(Q));V.add(String.fromCharCode(I)),V.add(String.fromCharCode(F));var N=d(),Y=M(N);Y.write(I,P);var B=0,K=String.fromCharCode(b[B]);for(B+=1;B<b.length;){var k=String.fromCharCode(b[B]);B+=1,V.contains(K+k)?K=K+k:(Y.write(V.indexOf(K),P),V.size()<4095&&(V.size()==1<<P&&(P+=1),V.add(K+k)),K=k)}return Y.write(V.indexOf(K),P),Y.write(F,P),Y.flush(),N.toByteArray()},E=function(){var A={},I=0,F={};return F.add=function(P){if(F.contains(P))throw"dup key:"+P;A[P]=I,I+=1},F.size=function(){return I},F.indexOf=function(P){return A[P]},F.contains=function(P){return typeof A[P]<"u"},F};return _},g=function(v,S,y){for(var T=m(v,S),b=0;b<S;b+=1)for(var _=0;_<v;_+=1)T.setPixel(_,b,y(_,b));var M=d();T.write(M);for(var w=p(),E=M.toByteArray(),A=0;A<E.length;A+=1)w.writeByte(E[A]);return w.flush(),"data:image/gif;base64,"+w};return r})();(function(){Em.stringToBytesFuncs["UTF-8"]=function(r){function e(t){for(var n=[],i=0;i<t.length;i++){var s=t.charCodeAt(i);s<128?n.push(s):s<2048?n.push(192|s>>6,128|s&63):s<55296||s>=57344?n.push(224|s>>12,128|s>>6&63,128|s&63):(i++,s=65536+((s&1023)<<10|t.charCodeAt(i)&1023),n.push(240|s>>18,128|s>>12&63,128|s>>6&63,128|s&63))}return n}return e(r)}})();var Cm=Em;var Yn=r=>document.getElementById(r);function Rm({modal:r,btn:e,home:t,setup:n,join:i,unlock:s,mode:a="whiteout"}){let o=location.hash.match(/^#(captain|squad)=([\w-]+)$/),l=o?.[1]==="captain",c,h,f=0,u,d,p=()=>{t(),history.replaceState(null,"",location.pathname+location.search),location.reload()},x=(A,I)=>new URL("../"+A+"/?club"+I,location.href).href,m=()=>x("whiteout","#squad="+c.pub),g="whiteout-pending-squad";function v(A,I){if(I===a){i(A);return}try{sessionStorage.setItem(g,JSON.stringify({key:A,destination:I,pub:o[2],until:Date.now()+3e4}))}catch{}location.replace(x(I,location.hash))}function S(){try{let A=JSON.parse(sessionStorage.getItem(g));if(sessionStorage.removeItem(g),A?.destination===a&&A.pub===o[2]&&A.until>Date.now()&&/^[a-f0-9]{32}$/.test(A.key))return A.key}catch{}}let y='<div id="clubModes" role="group" aria-label="Select your game">'+[["whiteout","Classic","Three maps"],["last-stand","Last Stand","Big map \xB7 800 m"]].map(([A,I,F])=>'<button type="button" id="play-'+A+'" aria-pressed="'+(a===A)+'"><b>'+I+"</b><small>"+F+"</small></button>").join("")+"</div>";function T(){f++,h?.(),h=c=d=null,u="Opening friend link\u2026"}function b(A){u=A,Yn("clubStatus")&&(Yn("clubStatus").textContent=A)}function _(){if(T(),!o)return;if(!crypto.subtle||o[2].length!==(l?187:86)){r("Check your card","<p>Scan the full QR again in Safari or open the original link.</p>"+e("quitClub","Main menu"),{quitClub:p});return}if(!l){let V=S();if(V){i(V);return}r("Join squad",'<p class="clubFlag">Classic &nbsp; / &nbsp; Last Stand</p><p>Use this same link for both games. Join Squad finds the game your host picked. If you arrive early, leave this page open.</p><p>Your mic starts off. Only join people you know.</p>'+e("squadEnter","Join squad","hot")+e("quitClub","Main menu","flat"),{squadEnter:M,quitClub:p});return}r("Host sign-in",'<p class="clubFlag">Choose a game</p>'+y+'<form id="pinForm"><label for="pinEntry">Four-digit host PIN</label><input id="pinEntry" type="password" inputmode="numeric" autocomplete="off" maxlength="4" placeholder="\u2013 \u2013 \u2013 \u2013" enterkeyhint="go"><div id="pinNote" role="status">Keep your host QR and PIN private.</div>'+e("unlockClub","Unlock room","hot")+"</form><p>Bookmark this page on your iPad. Use the friend link inside the lobby to invite players.</p>"+e("quitClub","Main menu","flat"),{quitClub:p});for(let V of["whiteout","last-stand"])Yn("play-"+V).onclick=()=>{V!==a&&location.replace(x(V,location.hash))};let A=Yn("pinEntry"),I=Yn("pinNote"),F=Yn("unlockClub"),P=f;A.oninput=()=>{A.value=A.value.replace(/\D/g,"").slice(0,4)},Yn("pinForm").onsubmit=async V=>{if(V.preventDefault(),F.disabled)return;if(A.value.length!==4){I.textContent="Enter all four digits.",A.focus();return}s();let Q=A.value;A.value="",A.blur(),F.disabled=!0,I.textContent="Unlocking\u2026";try{let N=await Mm(o[2],Q);if(P!==f)return;c=N,n()}catch{I.textContent="PIN did not match this card. Try again.",setTimeout(()=>{F.disabled=!1},1250)}}}async function M(){T();let A=f;r("Finding squad",'<p id="clubStatus" role="status">Looking for the host\u2026</p><p>This page checks automatically. Keep it open.</p>'+e("cancelClub","Cancel"),{cancelClub:t});try{let I=await Sm(o[2]);if(A!==f)return;h=Am(I,b,(F,P)=>{A===f&&v(F,P)})}catch{A===f&&b("This link is incomplete. Open the original friend link.")}}function w(A){!c||h||(h=Tm(c,A.split("#join=")[1],b,a))}function E(){if(!c)return;let A=m();if(!d){let V=Cm(0,"M");V.addData(A),V.make(),d=V.createDataURL(6,24)}let I=document.createElement("div");I.className="clubInvite",I.innerHTML='<img alt="Reusable friend QR"><div><strong>Friend pass</strong><p role="status" id="clubStatus"></p><p>One saved link works for Classic and Last Stand.</p></div>',I.querySelector("img").src=d,Yn("start").after(I),b(u);let F=document.createElement("div");F.className="row",F.innerHTML=(navigator.share?e("textClub","Share friend link","selected"):"")+e("copyClub","Copy friend link"),I.after(F);let P=async()=>{try{await navigator.clipboard.writeText(A),Yn("copyClub").textContent="Copied"}catch{prompt("Copy this friend link",A)}};Yn("copyClub").onclick=P,Yn("textClub")&&(Yn("textClub").onclick=async()=>{try{await navigator.share({url:A})}catch(V){V.name!=="AbortError"&&await P()}})}return{entrance:_,publish:w,links:E,guestURL:m,clear:T,get active(){return!!o},get unlocked(){return!!c}}}var xe={};R_(xe,{ACESFilmicToneMapping:()=>Zu,AddEquation:()=>Cr,AddOperation:()=>sp,AdditiveAnimationBlendMode:()=>af,AdditiveBlending:()=>ku,AgXToneMapping:()=>Ku,AlphaFormat:()=>rf,AlwaysCompare:()=>cf,AlwaysDepth:()=>Ao,AlwaysStencilFunc:()=>mp,AmbientLight:()=>Al,AnimationAction:()=>Fl,AnimationClip:()=>Tr,AnimationLoader:()=>$h,AnimationMixer:()=>hu,AnimationObjectGroup:()=>cu,AnimationUtils:()=>Kh,ArcCurve:()=>Jo,ArrayCamera:()=>Ll,ArrowHelper:()=>Du,AttachedBindMode:()=>Rh,Audio:()=>Nl,AudioAnalyser:()=>lu,AudioContext:()=>Na,AudioListener:()=>au,AudioLoader:()=>ru,AxesHelper:()=>Nu,BackSide:()=>Mn,BasicDepthPacking:()=>dp,BasicShadowMap:()=>lg,BatchedMesh:()=>Vo,BezierInterpolant:()=>yl,Bone:()=>fa,BooleanKeyframeTrack:()=>Ci,Box2:()=>Ol,Box3:()=>Kt,Box3Helper:()=>Pu,BoxGeometry:()=>Qn,BoxHelper:()=>Iu,BufferAttribute:()=>xt,BufferGeometry:()=>et,BufferGeometryLoader:()=>Pl,ByteType:()=>Qu,Cache:()=>pi,Camera:()=>ps,CameraHelper:()=>Ru,CanvasTexture:()=>Yh,CapsuleGeometry:()=>qo,CatmullRomCurve3:()=>Ko,CineonToneMapping:()=>Yu,CircleGeometry:()=>as,ClampToEdgeWrapping:()=>An,Clock:()=>xu,Color:()=>Oe,ColorKeyframeTrack:()=>Ra,ColorManagement:()=>ut,Compatibility:()=>Yg,CompressedArrayTexture:()=>Xh,CompressedCubeTexture:()=>qh,CompressedTexture:()=>ss,CompressedTextureLoader:()=>jh,ConeGeometry:()=>yr,ConstantAlphaFactor:()=>np,ConstantColorFactor:()=>ep,Controls:()=>Fu,CubeCamera:()=>gs,CubeDepthTexture:()=>ma,CubeReflectionMapping:()=>Ii,CubeRefractionMapping:()=>Rr,CubeTexture:()=>_r,CubeTextureLoader:()=>Qh,CubicBezierCurve:()=>xa,CubicBezierCurve3:()=>$o,CubicInterpolant:()=>_l,CullFaceBack:()=>zu,CullFaceFront:()=>Bd,CullFaceFrontBack:()=>og,CullFaceNone:()=>Od,Curve:()=>Un,CurvePath:()=>Qo,CustomBlending:()=>kd,CustomToneMapping:()=>Ju,CylinderGeometry:()=>vr,Cylindrical:()=>vu,Data3DTexture:()=>ns,DataArrayTexture:()=>ts,DataTexture:()=>En,DataTextureLoader:()=>eu,DataUtils:()=>Nh,DecrementStencilOp:()=>wg,DecrementWrapStencilOp:()=>Ag,DefaultLoadingManager:()=>Cp,DepthFormat:()=>wi,DepthStencilFormat:()=>Pi,DepthTexture:()=>Ei,DetachedBindMode:()=>ap,DirectionalLight:()=>Tl,DirectionalLightHelper:()=>Cu,DiscreteInterpolant:()=>vl,DodecahedronGeometry:()=>Yo,DoubleSide:()=>xi,DstAlphaFactor:()=>Jd,DstColorFactor:()=>$d,DynamicCopyUsage:()=>Gg,DynamicDrawUsage:()=>Ug,DynamicReadUsage:()=>Bg,EdgesGeometry:()=>Zo,EllipseCurve:()=>os,EqualCompare:()=>_p,EqualDepth:()=>Co,EqualStencilFunc:()=>Ig,EquirectangularReflectionMapping:()=>Oa,EquirectangularRefractionMapping:()=>Ba,Euler:()=>$n,EventDispatcher:()=>Nn,ExternalTexture:()=>ga,ExtrudeGeometry:()=>il,FileLoader:()=>ei,Float16BufferAttribute:()=>kh,Float32BufferAttribute:()=>Be,FloatType:()=>vn,Fog:()=>Uo,FogExp2:()=>No,FramebufferTexture:()=>Wh,FrontSide:()=>Qi,Frustum:()=>Ai,FrustumArray:()=>da,GLBufferAttribute:()=>mu,GLSL1:()=>Hg,GLSL3:()=>hf,GreaterCompare:()=>vp,GreaterDepth:()=>Io,GreaterEqualCompare:()=>lf,GreaterEqualDepth:()=>Ro,GreaterEqualStencilFunc:()=>Ng,GreaterStencilFunc:()=>Lg,GridHelper:()=>Au,Group:()=>di,HTMLTexture:()=>Zh,HalfFloatType:()=>ni,HemisphereLight:()=>Sl,HemisphereLightHelper:()=>Tu,IcosahedronGeometry:()=>cs,ImageBitmapLoader:()=>iu,ImageLoader:()=>Ar,ImageUtils:()=>Do,IncrementStencilOp:()=>bg,IncrementWrapStencilOp:()=>Tg,InstancedBufferAttribute:()=>Ti,InstancedBufferGeometry:()=>Il,InstancedInterleavedBuffer:()=>pu,InstancedMesh:()=>Go,Int16BufferAttribute:()=>Bh,Int32BufferAttribute:()=>zh,Int8BufferAttribute:()=>Uh,IntType:()=>zl,InterleavedBuffer:()=>xr,InterleavedBufferAttribute:()=>Zi,Interpolant:()=>ji,InterpolateBezier:()=>Ih,InterpolateDiscrete:()=>na,InterpolateLinear:()=>Lo,InterpolateSmooth:()=>yo,InterpolationSamplingMode:()=>qg,InterpolationSamplingType:()=>Xg,InvertStencilOp:()=>Eg,KeepStencilOp:()=>Mo,KeyframeTrack:()=>Rn,LOD:()=>Bo,LatheGeometry:()=>rl,Layers:()=>is,LessCompare:()=>xp,LessDepth:()=>Eo,LessEqualCompare:()=>of,LessEqualDepth:()=>Qr,LessEqualStencilFunc:()=>Pg,LessStencilFunc:()=>Rg,Light:()=>gi,LightProbe:()=>Cl,LightShadow:()=>ds,Line:()=>mi,Line3:()=>Mu,LineBasicMaterial:()=>sn,LineCurve:()=>_a,LineCurve3:()=>jo,LineDashedMaterial:()=>xl,LineLoop:()=>Ho,LineSegments:()=>Vn,LinearFilter:()=>Dt,LinearInterpolant:()=>Ca,LinearMipMapLinearFilter:()=>dg,LinearMipMapNearestFilter:()=>fg,LinearMipmapLinearFilter:()=>ti,LinearMipmapNearestFilter:()=>za,LinearSRGBColorSpace:()=>ra,LinearToneMapping:()=>Xu,LinearTransfer:()=>sa,Loader:()=>ln,LoaderUtils:()=>Da,LoadingManager:()=>Pa,LoopOnce:()=>op,LoopPingPong:()=>cp,LoopRepeat:()=>lp,MOUSE:()=>sg,Material:()=>Zt,MaterialBlending:()=>cg,MaterialLoader:()=>Rl,MathUtils:()=>wp,Matrix2:()=>yu,Matrix3:()=>Qe,Matrix4:()=>$e,MaxEquation:()=>Wd,Mesh:()=>Pt,MeshBasicMaterial:()=>jn,MeshDepthMaterial:()=>Aa,MeshDistanceMaterial:()=>Ea,MeshLambertMaterial:()=>wr,MeshMatcapMaterial:()=>gl,MeshNormalMaterial:()=>ml,MeshPhongMaterial:()=>dl,MeshPhysicalMaterial:()=>fl,MeshStandardMaterial:()=>Ta,MeshToonMaterial:()=>pl,MinEquation:()=>Hd,MirroredRepeatWrapping:()=>ta,MixOperation:()=>rp,MultiplyBlending:()=>Vu,MultiplyOperation:()=>Fa,NearestFilter:()=>zt,NearestMipMapLinearFilter:()=>ug,NearestMipMapNearestFilter:()=>hg,NearestMipmapLinearFilter:()=>vs,NearestMipmapNearestFilter:()=>ju,NeutralToneMapping:()=>$u,NeverCompare:()=>gp,NeverDepth:()=>To,NeverStencilFunc:()=>Cg,NoBlending:()=>Er,NoColorSpace:()=>Di,NoNormalPacking:()=>_g,NoToneMapping:()=>_i,NormalAnimationBlendMode:()=>Mc,NormalBlending:()=>_s,NormalGAPacking:()=>yg,NormalRGPacking:()=>vg,NotEqualCompare:()=>yp,NotEqualDepth:()=>Po,NotEqualStencilFunc:()=>Dg,NumberKeyframeTrack:()=>us,Object3D:()=>_t,ObjectLoader:()=>nu,ObjectSpaceNormalMap:()=>pp,OctahedronGeometry:()=>ba,OneFactor:()=>qd,OneMinusConstantAlphaFactor:()=>ip,OneMinusConstantColorFactor:()=>tp,OneMinusDstAlphaFactor:()=>Kd,OneMinusDstColorFactor:()=>jd,OneMinusSrcAlphaFactor:()=>Wu,OneMinusSrcColorFactor:()=>Zd,OrthographicCamera:()=>ms,PCFShadowMap:()=>Ua,PCFSoftShadowMap:()=>zd,PMREMGenerator:()=>Tc,Path:()=>Mr,PerspectiveCamera:()=>Jt,Plane:()=>Jn,PlaneGeometry:()=>$i,PlaneHelper:()=>Lu,PointLight:()=>wl,PointLightHelper:()=>wu,Points:()=>Wo,PointsMaterial:()=>pa,PolarGridHelper:()=>Eu,PolyhedronGeometry:()=>Ki,PositionalAudio:()=>ou,PropertyBinding:()=>Mt,PropertyMixer:()=>Ul,QuadraticBezierCurve:()=>va,QuadraticBezierCurve3:()=>ya,Quaternion:()=>rn,QuaternionKeyframeTrack:()=>fs,QuaternionLinearInterpolant:()=>Ml,R11_EAC_Format:()=>jl,RED_GREEN_RGTC2_Format:()=>qa,RED_RGTC1_Format:()=>_c,REVISION:()=>Fd,RG11_EAC_Format:()=>Xa,RGBADepthPacking:()=>mg,RGBAFormat:()=>Cn,RGBAIntegerFormat:()=>Wl,RGBA_ASTC_10x10_Format:()=>fc,RGBA_ASTC_10x5_Format:()=>cc,RGBA_ASTC_10x6_Format:()=>hc,RGBA_ASTC_10x8_Format:()=>uc,RGBA_ASTC_12x10_Format:()=>dc,RGBA_ASTC_12x12_Format:()=>pc,RGBA_ASTC_4x4_Format:()=>tc,RGBA_ASTC_5x4_Format:()=>nc,RGBA_ASTC_5x5_Format:()=>ic,RGBA_ASTC_6x5_Format:()=>rc,RGBA_ASTC_6x6_Format:()=>sc,RGBA_ASTC_8x5_Format:()=>ac,RGBA_ASTC_8x6_Format:()=>oc,RGBA_ASTC_8x8_Format:()=>lc,RGBA_BPTC_Format:()=>mc,RGBA_ETC2_EAC_Format:()=>$l,RGBA_PVRTC_2BPPV1_Format:()=>Zl,RGBA_PVRTC_4BPPV1_Format:()=>Yl,RGBA_S3TC_DXT1_Format:()=>Va,RGBA_S3TC_DXT3_Format:()=>Ha,RGBA_S3TC_DXT5_Format:()=>Wa,RGBDepthPacking:()=>gg,RGBFormat:()=>sf,RGBIntegerFormat:()=>pg,RGB_BPTC_SIGNED_Format:()=>gc,RGB_BPTC_UNSIGNED_Format:()=>xc,RGB_ETC1_Format:()=>Jl,RGB_ETC2_Format:()=>Kl,RGB_PVRTC_2BPPV1_Format:()=>ql,RGB_PVRTC_4BPPV1_Format:()=>Xl,RGB_S3TC_DXT1_Format:()=>Ga,RGDepthPacking:()=>xg,RGFormat:()=>er,RGIntegerFormat:()=>Hl,RawShaderMaterial:()=>wa,Ray:()=>Ji,Raycaster:()=>gu,RectAreaLight:()=>El,RedFormat:()=>Vl,RedIntegerFormat:()=>ka,ReinhardToneMapping:()=>qu,RenderObjectRefreshType:()=>Zg,RenderTarget:()=>la,RenderTarget3D:()=>uu,RepeatWrapping:()=>ea,ReplaceStencilOp:()=>Sg,ReverseSubtractEquation:()=>Vd,RingGeometry:()=>sl,SIGNED_R11_EAC_Format:()=>Ql,SIGNED_RED_GREEN_RGTC2_Format:()=>yc,SIGNED_RED_RGTC1_Format:()=>vc,SIGNED_RG11_EAC_Format:()=>ec,SRGBColorSpace:()=>Tn,SRGBTransfer:()=>yt,Scene:()=>Fo,ShaderChunk:()=>at,ShaderLib:()=>vi,ShaderMaterial:()=>Fn,ShadowMaterial:()=>ul,Shape:()=>Sr,ShapeGeometry:()=>al,ShapePath:()=>Uu,ShapeUtils:()=>Kn,ShortType:()=>ef,Skeleton:()=>ko,SkeletonHelper:()=>bu,SkinnedMesh:()=>zo,Source:()=>Ph,Sphere:()=>Yt,SphereGeometry:()=>br,Spherical:()=>_u,SphericalHarmonics3:()=>La,SplineCurve:()=>Ma,SpotLight:()=>bl,SpotLightHelper:()=>Su,Sprite:()=>Oo,SpriteMaterial:()=>ua,SrcAlphaFactor:()=>Hu,SrcAlphaSaturateFactor:()=>Qd,SrcColorFactor:()=>Yd,StaticCopyUsage:()=>kg,StaticDrawUsage:()=>Sc,StaticReadUsage:()=>Og,StereoCamera:()=>su,StreamCopyUsage:()=>Vg,StreamDrawUsage:()=>Fg,StreamReadUsage:()=>zg,StringKeyframeTrack:()=>Ri,SubtractEquation:()=>Gd,SubtractiveBlending:()=>Gu,TOUCH:()=>ag,TangentSpaceNormalMap:()=>Li,TetrahedronGeometry:()=>ol,Texture:()=>kt,TextureLoader:()=>tu,TextureSource:()=>Gn,TextureUtils:()=>Ou,Timer:()=>Dl,TimestampQuery:()=>Wg,TorusGeometry:()=>hs,TorusKnotGeometry:()=>ll,Triangle:()=>fi,TriangleFanDrawMode:()=>fp,TriangleStripDrawMode:()=>up,TrianglesDrawMode:()=>hp,TubeGeometry:()=>cl,UVMapping:()=>Bl,Uint16BufferAttribute:()=>ca,Uint32BufferAttribute:()=>ha,Uint8BufferAttribute:()=>Fh,Uint8ClampedBufferAttribute:()=>Oh,Uniform:()=>fu,UniformsGroup:()=>du,UniformsLib:()=>Ne,UniformsUtils:()=>Ep,UnsignedByteType:()=>In,UnsignedInt101111Type:()=>nf,UnsignedInt248Type:()=>Ir,UnsignedInt5999Type:()=>tf,UnsignedIntType:()=>Hn,UnsignedShort4444Type:()=>kl,UnsignedShort5551Type:()=>Gl,UnsignedShortType:()=>ys,VSMShadowMap:()=>xs,Vector2:()=>me,Vector3:()=>D,Vector4:()=>St,VectorKeyframeTrack:()=>Ia,VideoFrameTexture:()=>Hh,VideoTexture:()=>Xo,WebGL3DRenderTarget:()=>Dh,WebGLArrayRenderTarget:()=>Lh,WebGLCoordinateSystem:()=>Dn,WebGLCubeRenderTarget:()=>Za,WebGLRenderTarget:()=>yn,WebGLRenderer:()=>qp,WebGLUtils:()=>Vx,WebGPUCoordinateSystem:()=>mr,WebXRController:()=>rs,WireframeGeometry:()=>hl,WrapAroundEnding:()=>ia,ZeroCurvatureEnding:()=>dr,ZeroFactor:()=>Xd,ZeroSlopeEnding:()=>pr,ZeroStencilOp:()=>Mg,createCanvasElement:()=>Mp,error:()=>We,getConsoleFunction:()=>$g,log:()=>oa,setConsoleFunction:()=>Kg,warn:()=>De,warnOnce:()=>bi});/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Fd="187",sg={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},ag={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Od=0,zu=1,Bd=2,og=3,lg=0,Ua=1,zd=2,xs=3,Qi=0,Mn=1,xi=2,Er=0,_s=1,ku=2,Gu=3,Vu=4,kd=5,cg=6,Cr=100,Gd=101,Vd=102,Hd=103,Wd=104,Xd=200,qd=201,Yd=202,Zd=203,Hu=204,Wu=205,Jd=206,Kd=207,$d=208,jd=209,Qd=210,ep=211,tp=212,np=213,ip=214,To=0,Ao=1,Eo=2,Qr=3,Co=4,Ro=5,Io=6,Po=7,Fa=0,rp=1,sp=2,_i=0,Xu=1,qu=2,Yu=3,Zu=4,Ju=5,Ku=6,$u=7,Rh="attached",ap="detached",Bl=300,Ii=301,Rr=302,Oa=303,Ba=304,ea=1e3,An=1001,ta=1002,zt=1003,ju=1004,hg=1004,vs=1005,ug=1005,Dt=1006,za=1007,fg=1007,ti=1008,dg=1008,In=1009,Qu=1010,ef=1011,ys=1012,zl=1013,Hn=1014,vn=1015,ni=1016,kl=1017,Gl=1018,Ir=1020,tf=35902,nf=35899,rf=1021,sf=1022,Cn=1023,wi=1026,Pi=1027,Vl=1028,ka=1029,er=1030,Hl=1031,pg=1032,Wl=1033,Ga=33776,Va=33777,Ha=33778,Wa=33779,Xl=35840,ql=35841,Yl=35842,Zl=35843,Jl=36196,Kl=37492,$l=37496,jl=37488,Ql=37489,Xa=37490,ec=37491,tc=37808,nc=37809,ic=37810,rc=37811,sc=37812,ac=37813,oc=37814,lc=37815,cc=37816,hc=37817,uc=37818,fc=37819,dc=37820,pc=37821,mc=36492,gc=36494,xc=36495,_c=36283,vc=36284,qa=36285,yc=36286,op=2200,lp=2201,cp=2202,na=2300,Lo=2301,yo=2302,Ih=2303,dr=2400,pr=2401,ia=2402,Mc=2500,af=2501,hp=0,up=1,fp=2,dp=3200,mg=3201,gg=3202,xg=3203,Li=0,pp=1,Di="",Tn="srgb",ra="srgb-linear",sa="linear",yt="srgb",_g="",vg="rg",yg="ga",Mg=0,Mo=7680,Sg=7681,bg=7682,wg=7683,Tg=34055,Ag=34056,Eg=5386,Cg=512,Rg=513,Ig=514,Pg=515,Lg=516,Dg=517,Ng=518,mp=519,gp=512,xp=513,_p=514,of=515,vp=516,yp=517,lf=518,cf=519,Sc=35044,Ug=35048,Fg=35040,Og=35045,Bg=35049,zg=35041,kg=35046,Gg=35050,Vg=35042,Hg="100",hf="300 es",Dn=2e3,mr=2001,Wg={COMPUTE:"compute",RENDER:"render"},Xg={PERSPECTIVE:"perspective",LINEAR:"linear",FLAT:"flat"},qg={NORMAL:"normal",CENTROID:"centroid",SAMPLE:"sample",FIRST:"first",EITHER:"either"},Yg={TEXTURE_COMPARE:"depthTextureCompare"},Zg={NONE:0,SHARED:1,FULL:2};function U_(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}var F_={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};function $s(r,e){return new F_[r](e)}function Jg(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function aa(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Mp(){let r=aa("canvas");return r.style.display="block",r}var Xm={},gr=null;function Kg(r){gr=r}function $g(){return gr}function oa(...r){let e="THREE."+r.shift();gr?gr("log",e,...r):console.log(e,...r)}function jg(r){let e=r[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=r[1];t&&t.isStackTrace?r[0]+=" "+t.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function De(...r){r=jg(r);let e="THREE."+r.shift();if(gr)gr("warn",e,...r);else{let t=r[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...r)}}function We(...r){r=jg(r);let e="THREE."+r.shift();if(gr)gr("error",e,...r);else{let t=r[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...r)}}function bi(...r){let e=r.join(" ");e in Xm||(Xm[e]=!0,De(...r))}function Qg(r,e,t){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var ex={[To]:To,[Eo]:Io,[Co]:Co,[Qr]:Ro,[Ao]:Ao,[Io]:Eo,[Po]:Po,[Ro]:Qr},Nn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,a=i.length;s<a;s++)i[s].call(this,e);e.target=null}}},mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],qm=1234567,jr=Math.PI/180,es=180/Math.PI;function ii(){let r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(mn[r&255]+mn[r>>8&255]+mn[r>>16&255]+mn[r>>24&255]+"-"+mn[e&255]+mn[e>>8&255]+"-"+mn[e>>16&15|64]+mn[e>>24&255]+"-"+mn[t&63|128]+mn[t>>8&255]+"-"+mn[t>>16&255]+mn[t>>24&255]+mn[n&255]+mn[n>>8&255]+mn[n>>16&255]+mn[n>>24&255]).toLowerCase()}function Je(r,e,t){return Math.max(e,Math.min(t,r))}function Sp(r,e){return(r%e+e)%e}function O_(r,e,t,n,i){return n+(r-e)*(i-n)/(t-e)}function B_(r,e,t){return r!==e?(t-r)/(e-r):0}function So(r,e,t){return(1-t)*r+t*e}function z_(r,e,t,n){return So(r,e,1-Math.exp(-t*n))}function k_(r,e=1){return e-Math.abs(Sp(r,e*2)-e)}function G_(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*(3-2*r))}function V_(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*r*(r*(r*6-15)+10))}function H_(r,e){return r+Math.floor(Math.random()*(e-r+1))}function W_(r,e){return r+Math.random()*(e-r)}function X_(r){return r*(.5-Math.random())}function q_(r){r!==void 0&&(qm=r);let e=qm+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Y_(r){return r*jr}function Z_(r){return r*es}function J_(r){return r>0&&Number.isInteger(r)&&2**Math.round(Math.log2(r))===r}function K_(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function bp(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function $_(r,e,t,n,i){let s=Math.cos,a=Math.sin,o=s(t/2),l=a(t/2),c=s((e+n)/2),h=a((e+n)/2),f=s((e-n)/2),u=a((e-n)/2),d=s((n-e)/2),p=a((n-e)/2);switch(i){case"XYX":r.set(o*h,l*f,l*u,o*c);break;case"YZY":r.set(l*u,o*h,l*f,o*c);break;case"ZXZ":r.set(l*f,l*u,o*h,o*c);break;case"XZX":r.set(o*h,l*p,l*d,o*c);break;case"YXY":r.set(l*d,o*h,l*p,o*c);break;case"ZYZ":r.set(l*p,l*d,o*h,o*c);break;default:De("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function uf(r){switch(r.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function $r(r,e){if(e.constructor===Float32Array)return r;let t=uf(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(r/t,-1)}function _n(r,e){if(e.constructor===Float32Array)return r;let t=uf(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(r*t)}var wp={DEG2RAD:jr,RAD2DEG:es,generateUUID:ii,clamp:Je,euclideanModulo:Sp,mapLinear:O_,inverseLerp:B_,lerp:So,damp:z_,pingpong:k_,smoothstep:G_,smootherstep:V_,randInt:H_,randFloat:W_,randFloatSpread:X_,seededRandom:q_,degToRad:Y_,radToDeg:Z_,isPowerOfTwo:J_,ceilPowerOfTwo:K_,floorPowerOfTwo:bp,setQuaternionFromProperEuler:$_,normalize:_n,denormalize:$r},Pp=class Pp{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*i+e.x,this.y=s*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Pp.prototype.isVector2=!0;var me=Pp,rn=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],f=n[i+3],u=s[a+0],d=s[a+1],p=s[a+2],x=s[a+3];if(f!==x||l!==u||c!==d||h!==p){let m=l*u+c*d+h*p+f*x;m<0&&(u=-u,d=-d,p=-p,x=-x,m=-m);let g=1-o;if(m<.9995){let v=Math.acos(m),S=Math.sin(v);g=Math.sin(g*v)/S,o=Math.sin(o*v)/S,l=l*g+u*o,c=c*g+d*o,h=h*g+p*o,f=f*g+x*o}else{l=l*g+u*o,c=c*g+d*o,h=h*g+p*o,f=f*g+x*o;let v=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=v,c*=v,h*=v,f*=v}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,i,s,a){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],f=s[a],u=s[a+1],d=s[a+2],p=s[a+3];return e[t]=o*p+h*f+l*d-c*u,e[t+1]=l*p+h*u+c*f-o*d,e[t+2]=c*p+h*d+o*u-l*f,e[t+3]=h*p-o*f-l*u-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),f=o(s/2),u=l(n/2),d=l(i/2),p=l(s/2);switch(a){case"XYZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"YXZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"ZXY":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"ZYX":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"YZX":this._x=u*h*f+c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f-u*d*p;break;case"XZY":this._x=u*h*f-c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f+u*d*p;break;default:De("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],f=t[10],u=n+o+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(s-c)*d,this._z=(a-i)*d}else if(n>o&&n>f){let d=2*Math.sqrt(1+n-o-f);this._w=(h-l)/d,this._x=.25*d,this._y=(i+a)/d,this._z=(s+c)/d}else if(o>f){let d=2*Math.sqrt(1+o-n-f);this._w=(s-c)/d,this._x=(i+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-n-o);this._w=(a-i)/d,this._x=(s+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Je(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+i*c-s*l,this._y=i*h+a*l+s*o-n*c,this._z=s*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-s*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,i=-i,s=-s,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Lp=class Lp{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ym.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ym.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*i-o*n),h=2*(o*t-s*i),f=2*(s*n-a*t);return this.x=t+l*c+a*f-o*h,this.y=n+l*h+o*c-s*f,this.z=i+l*f+s*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=i*l-s*o,this.y=s*a-n*l,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Gf.copy(this).projectOnVector(e),this.sub(Gf)}reflect(e){return this.sub(Gf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Lp.prototype.isVector3=!0;var D=Lp,Gf=new D,Ym=new rn,Dp=class Dp{constructor(e,t,n,i,s,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,l,c)}set(e,t,n,i,s,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=s,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],d=n[5],p=n[8],x=i[0],m=i[3],g=i[6],v=i[1],S=i[4],y=i[7],T=i[2],b=i[5],_=i[8];return s[0]=a*x+o*v+l*T,s[3]=a*m+o*S+l*b,s[6]=a*g+o*y+l*_,s[1]=c*x+h*v+f*T,s[4]=c*m+h*S+f*b,s[7]=c*g+h*y+f*_,s[2]=u*x+d*v+p*T,s[5]=u*m+d*S+p*b,s[8]=u*g+d*y+p*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*s*h+n*o*l+i*s*c-i*a*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=h*a-o*c,u=o*l-h*s,d=c*s-a*l,p=t*f+n*u+i*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=f*x,e[1]=(i*c-h*n)*x,e[2]=(o*n-i*a)*x,e[3]=u*x,e[4]=(h*t-i*l)*x,e[5]=(i*s-o*t)*x,e[6]=d*x,e[7]=(n*l-c*t)*x,e[8]=(a*t-n*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-i*c,i*l,-i*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return bi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Vf.makeScale(e,t)),this}rotate(e){return bi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Vf.makeRotation(-e)),this}translate(e,t){return bi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Vf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Dp.prototype.isMatrix3=!0;var Qe=Dp,Vf=new Qe,Zm=new Qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Jm=new Qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function j_(){let r={enabled:!0,workingColorSpace:ra,spaces:{},convert:function(i,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===yt&&(i.r=Yi(i.r),i.g=Yi(i.g),i.b=Yi(i.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===yt&&(i.r=Qs(i.r),i.g=Qs(i.g),i.b=Qs(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Di?sa:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[ra]:{primaries:e,whitePoint:n,transfer:sa,toXYZ:Zm,fromXYZ:Jm,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Tn},outputColorSpaceConfig:{drawingBufferColorSpace:Tn}},[Tn]:{primaries:e,whitePoint:n,transfer:yt,toXYZ:Zm,fromXYZ:Jm,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Tn}}}),r}var ut=j_();function Yi(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Qs(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var Ps,Do=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ps===void 0&&(Ps=aa("canvas")),Ps.width=e.width,Ps.height=e.height;let i=Ps.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Ps}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=aa("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let a=0;a<s.length;a++)s[a]=Yi(s[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Yi(t[n]/255)*255):t[n]=Yi(t[n]);return{data:t,width:e.width,height:e.height}}else return De("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Q_=0,Gn=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Q_++}),this.uuid=ii(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?s.push(Hf(i[a].image)):s.push(Hf(i[a]))}else s=Hf(i);n.url=s}return t||(e.images[this.uuid]=n),n}};function Hf(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Do.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(De("Texture: Unable to serialize Texture."),{})}var Ph=class extends Gn{constructor(e=null){bi('Source: "Source" has been renamed to "TextureSource". Please update your code to use "THREE.TextureSource" instead.'),super(e),this.isSource=!0}},ev=0,Wf=new D,kt=class r extends Nn{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,n=An,i=An,s=Dt,a=ti,o=Cn,l=In,c=r.DEFAULT_ANISOTROPY,h=Di){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ev++}),this.uuid=ii(),this.name="",this.source=new Gn(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new me(0,0),this.repeat=new me(1,1),this.center=new me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Wf).x}get height(){return this.source.getSize(Wf).y}get depth(){return this.source.getSize(Wf).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){De(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){De(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Bl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ea:e.x=e.x-Math.floor(e.x);break;case An:e.x=e.x<0?0:1;break;case ta:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ea:e.y=e.y-Math.floor(e.y);break;case An:e.y=e.y<0?0:1;break;case ta:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};kt.DEFAULT_IMAGE=null;kt.DEFAULT_MAPPING=Bl;kt.DEFAULT_ANISOTROPY=1;var Np=class Np{constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,l=e.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],p=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(c+1)/2,y=(d+1)/2,T=(g+1)/2,b=(h+u)/4,_=(f+x)/4,M=(p+m)/4;return S>y&&S>T?S<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(S),i=b/n,s=_/n):y>T?y<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(y),n=b/i,s=M/i):T<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(T),n=_/s,i=M/s),this.set(n,i,s,t),this}let v=Math.sqrt((m-p)*(m-p)+(f-x)*(f-x)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(m-p)/v,this.y=(f-x)/v,this.z=(u-h)/v,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this.w=Je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this.w=Je(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Np.prototype.isVector4=!0;var St=Np,la=class extends Nn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Dt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new St(0,0,e,t),this.scissorTest=!1,this.viewport=new St(0,0,e,t),this.textures=[];let i=n.count;for(let s=0;s<i;s++)this.textures[s]=new kt({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Dt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Gn(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},yn=class extends la{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ts=class extends kt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=zt,this.minFilter=zt,this.wrapR=An,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Lh=class extends yn{constructor(e=1,t=1,n=1,i={}){super(e,t,i),this.isWebGLArrayRenderTarget=!0,this.depth=n,this.texture=new ts(null,e,t,n),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}},ns=class extends kt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=zt,this.minFilter=zt,this.wrapR=An,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Dh=class extends yn{constructor(e=1,t=1,n=1,i={}){super(e,t,i),this.isWebGL3DRenderTarget=!0,this.depth=n,this.texture=new ns(null,e,t,n),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}},Bu=class Bu{constructor(e,t,n,i,s,a,o,l,c,h,f,u,d,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,l,c,h,f,u,d,p,x,m)}set(e,t,n,i,s,a,o,l,c,h,f,u,d,p,x,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=i,g[1]=s,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=f,g[14]=u,g[3]=d,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Bu().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/Ls.setFromMatrixColumn(e,0).length(),s=1/Ls.setFromMatrixColumn(e,1).length(),a=1/Ls.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){let u=a*h,d=a*f,p=o*h,x=o*f;t[0]=l*h,t[4]=-l*f,t[8]=c,t[1]=d+p*c,t[5]=u-x*c,t[9]=-o*l,t[2]=x-u*c,t[6]=p+d*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*h,d=l*f,p=c*h,x=c*f;t[0]=u+x*o,t[4]=p*o-d,t[8]=a*c,t[1]=a*f,t[5]=a*h,t[9]=-o,t[2]=d*o-p,t[6]=x+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*h,d=l*f,p=c*h,x=c*f;t[0]=u-x*o,t[4]=-a*f,t[8]=p+d*o,t[1]=d+p*o,t[5]=a*h,t[9]=x-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*h,d=a*f,p=o*h,x=o*f;t[0]=l*h,t[4]=p*c-d,t[8]=u*c+x,t[1]=l*f,t[5]=x*c+u,t[9]=d*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,d=a*c,p=o*l,x=o*c;t[0]=l*h,t[4]=x-u*f,t[8]=p*f+d,t[1]=f,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=d*f+p,t[10]=u-x*f}else if(e.order==="XZY"){let u=a*l,d=a*c,p=o*l,x=o*c;t[0]=l*h,t[4]=-f,t[8]=c*h,t[1]=u*f+x,t[5]=a*h,t[9]=d*f-p,t[2]=p*f-d,t[6]=o*h,t[10]=x*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(tv,e,nv)}lookAt(e,t,n){let i=this.elements;return zn.subVectors(e,t),zn.lengthSq()===0&&(zn.z=1),zn.normalize(),or.crossVectors(n,zn),or.lengthSq()===0&&(Math.abs(n.z)===1?zn.x+=1e-4:zn.z+=1e-4,zn.normalize(),or.crossVectors(n,zn)),or.normalize(),kc.crossVectors(zn,or),i[0]=or.x,i[4]=kc.x,i[8]=zn.x,i[1]=or.y,i[5]=kc.y,i[9]=zn.y,i[2]=or.z,i[6]=kc.z,i[10]=zn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],d=n[13],p=n[2],x=n[6],m=n[10],g=n[14],v=n[3],S=n[7],y=n[11],T=n[15],b=i[0],_=i[4],M=i[8],w=i[12],E=i[1],A=i[5],I=i[9],F=i[13],P=i[2],V=i[6],Q=i[10],N=i[14],Y=i[3],B=i[7],K=i[11],k=i[15];return s[0]=a*b+o*E+l*P+c*Y,s[4]=a*_+o*A+l*V+c*B,s[8]=a*M+o*I+l*Q+c*K,s[12]=a*w+o*F+l*N+c*k,s[1]=h*b+f*E+u*P+d*Y,s[5]=h*_+f*A+u*V+d*B,s[9]=h*M+f*I+u*Q+d*K,s[13]=h*w+f*F+u*N+d*k,s[2]=p*b+x*E+m*P+g*Y,s[6]=p*_+x*A+m*V+g*B,s[10]=p*M+x*I+m*Q+g*K,s[14]=p*w+x*F+m*N+g*k,s[3]=v*b+S*E+y*P+T*Y,s[7]=v*_+S*A+y*V+T*B,s[11]=v*M+S*I+y*Q+T*K,s[15]=v*w+S*F+y*N+T*k,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],f=e[6],u=e[10],d=e[14],p=e[3],x=e[7],m=e[11],g=e[15],v=l*d-c*u,S=o*d-c*f,y=o*u-l*f,T=a*d-c*h,b=a*u-l*h,_=a*f-o*h;return t*(x*v-m*S+g*y)-n*(p*v-m*T+g*b)+i*(p*S-x*T+g*_)-s*(p*y-x*b+m*_)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(s*h-o*l)+i*(s*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=e[9],u=e[10],d=e[11],p=e[12],x=e[13],m=e[14],g=e[15],v=t*o-n*a,S=t*l-i*a,y=t*c-s*a,T=n*l-i*o,b=n*c-s*o,_=i*c-s*l,M=h*x-f*p,w=h*m-u*p,E=h*g-d*p,A=f*m-u*x,I=f*g-d*x,F=u*g-d*m,P=v*F-S*I+y*A+T*E-b*w+_*M;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/P;return e[0]=(o*F-l*I+c*A)*V,e[1]=(i*I-n*F-s*A)*V,e[2]=(x*_-m*b+g*T)*V,e[3]=(u*b-f*_-d*T)*V,e[4]=(l*E-a*F-c*w)*V,e[5]=(t*F-i*E+s*w)*V,e[6]=(m*y-p*_-g*S)*V,e[7]=(h*_-u*y+d*S)*V,e[8]=(a*I-o*E+c*M)*V,e[9]=(n*E-t*I-s*M)*V,e[10]=(p*b-x*y+g*v)*V,e[11]=(f*y-h*b-d*v)*V,e[12]=(o*w-a*A-l*M)*V,e[13]=(t*A-n*w+i*M)*V,e[14]=(x*S-p*T-m*v)*V,e[15]=(h*T-f*S+u*v)*V,this}scale(e){let t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,a=e.x,o=e.y,l=e.z,c=s*a,h=s*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,a){return this.set(1,n,s,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,h=a+a,f=o+o,u=s*c,d=s*h,p=s*f,x=a*h,m=a*f,g=o*f,v=l*c,S=l*h,y=l*f,T=n.x,b=n.y,_=n.z;return i[0]=(1-(x+g))*T,i[1]=(d+y)*T,i[2]=(p-S)*T,i[3]=0,i[4]=(d-y)*b,i[5]=(1-(u+g))*b,i[6]=(m+v)*b,i[7]=0,i[8]=(p+S)*_,i[9]=(m-v)*_,i[10]=(1-(u+x))*_,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let a=Ls.set(i[0],i[1],i[2]).length(),o=Ls.set(i[4],i[5],i[6]).length(),l=Ls.set(i[8],i[9],i[10]).length();s<0&&(a=-a),li.copy(this);let c=1/a,h=1/o,f=1/l;return li.elements[0]*=c,li.elements[1]*=c,li.elements[2]*=c,li.elements[4]*=h,li.elements[5]*=h,li.elements[6]*=h,li.elements[8]*=f,li.elements[9]*=f,li.elements[10]*=f,t.setFromRotationMatrix(li),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,i,s,a,o=Dn,l=!1){let c=this.elements,h=2*s/(t-e),f=2*s/(n-i),u=(t+e)/(t-e),d=(n+i)/(n-i),p,x;if(l)p=s/(a-s),x=a*s/(a-s);else if(o===Dn)p=-(a+s)/(a-s),x=-2*a*s/(a-s);else if(o===mr)p=-a/(a-s),x=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,s,a,o=Dn,l=!1){let c=this.elements,h=2/(t-e),f=2/(n-i),u=-(t+e)/(t-e),d=-(n+i)/(n-i),p,x;if(l)p=1/(a-s),x=a/(a-s);else if(o===Dn)p=-2/(a-s),x=-(a+s)/(a-s);else if(o===mr)p=-1/(a-s),x=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Bu.prototype.isMatrix4=!0;var $e=Bu,Ls=new D,li=new $e,tv=new D(0,0,0),nv=new D(1,1,1),or=new D,kc=new D,zn=new D,Km=new $e,$m=new rn,$n=class r{constructor(e=0,t=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],f=i[2],u=i[6],d=i[10];switch(t){case"XYZ":this._y=Math.asin(Je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Je(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(Je(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Je(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Je(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:De("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Km.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Km,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return $m.setFromEuler(this),this.setFromQuaternion($m,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};$n.DEFAULT_ORDER="XYZ";var is=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},iv=0,jm=new D,Ds=new rn,ki=new $e,Gc=new D,ao=new D,rv=new D,sv=new rn,Qm=new D(1,0,0),e0=new D(0,1,0),t0=new D(0,0,1),n0={type:"added"},av={type:"removed"},Ns={type:"childadded",child:null},Xf={type:"childremoved",child:null},_t=class r extends Nn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:iv++}),this.uuid=ii(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new D,t=new $n,n=new rn,i=new D(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new $e},normalMatrix:{value:new Qe}}),this.matrix=new $e,this.matrixWorld=new $e,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new is,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ds.setFromAxisAngle(e,t),this.quaternion.multiply(Ds),this}rotateOnWorldAxis(e,t){return Ds.setFromAxisAngle(e,t),this.quaternion.premultiply(Ds),this}rotateX(e){return this.rotateOnAxis(Qm,e)}rotateY(e){return this.rotateOnAxis(e0,e)}rotateZ(e){return this.rotateOnAxis(t0,e)}translateOnAxis(e,t){return jm.copy(e).applyQuaternion(this.quaternion),this.position.add(jm.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Qm,e)}translateY(e){return this.translateOnAxis(e0,e)}translateZ(e){return this.translateOnAxis(t0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ki.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Gc.copy(e):Gc.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),ao.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ki.lookAt(ao,Gc,this.up):ki.lookAt(Gc,ao,this.up),this.quaternion.setFromRotationMatrix(ki),i&&(ki.extractRotation(i.matrixWorld),Ds.setFromRotationMatrix(ki),this.quaternion.premultiply(Ds.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(We("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(n0),Ns.child=e,this.dispatchEvent(Ns),Ns.child=null):We("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(av),Xf.child=e,this.dispatchEvent(Xf),Xf.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ki.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ki.multiply(e.parent.matrixWorld)),e.applyMatrix4(ki),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(n0),Ns.child=e,this.dispatchEvent(Ns),Ns.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ao,e,rv),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ao,sv,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,i=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*i,s[13]+=n-s[1]*t-s[5]*n-s[9]*i,s[14]+=i-s[2]*t-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];s(e.shapes,f)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));i.material=o}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),f=a(e.shapes),u=a(e.skeletons),d=a(e.animations),p=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=i,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};_t.DEFAULT_UP=new D(0,1,0);_t.DEFAULT_MATRIX_AUTO_UPDATE=!0;_t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var di=class extends _t{constructor(){super(),this.isGroup=!0,this.type="Group"}},ov={type:"move"},rs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new di,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new di,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new di,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,p=.005;c.inputState.pinching&&u>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ov)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new di;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},tx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},lr={h:0,s:0,l:0},Vc={h:0,s:0,l:0};function qf(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}var Oe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Tn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ut.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=ut.workingColorSpace){return this.r=e,this.g=t,this.b=n,ut.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=ut.workingColorSpace){if(e=Sp(e,1),t=Je(t,0,1),n=Je(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=qf(a,s,e+1/3),this.g=qf(a,s,e),this.b=qf(a,s,e-1/3)}return ut.colorSpaceToWorking(this,i),this}setStyle(e,t=Tn){function n(s){s!==void 0&&parseFloat(s)<1&&De("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:De("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);De("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Tn){let n=tx[e.toLowerCase()];return n!==void 0?this.setHex(n,t):De("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Yi(e.r),this.g=Yi(e.g),this.b=Yi(e.b),this}copyLinearToSRGB(e){return this.r=Qs(e.r),this.g=Qs(e.g),this.b=Qs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Tn){return ut.workingToColorSpace(gn.copy(this),e),Math.round(Je(gn.r*255,0,255))*65536+Math.round(Je(gn.g*255,0,255))*256+Math.round(Je(gn.b*255,0,255))}getHexString(e=Tn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ut.workingColorSpace){ut.workingToColorSpace(gn.copy(this),t);let n=gn.r,i=gn.g,s=gn.b,a=Math.max(n,i,s),o=Math.min(n,i,s),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(i-s)/f+(i<s?6:0);break;case i:l=(s-n)/f+2;break;case s:l=(n-i)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=ut.workingColorSpace){return ut.workingToColorSpace(gn.copy(this),t),e.r=gn.r,e.g=gn.g,e.b=gn.b,e}getStyle(e=Tn){ut.workingToColorSpace(gn.copy(this),e);let t=gn.r,n=gn.g,i=gn.b;return e!==Tn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(lr),this.setHSL(lr.h+e,lr.s+t,lr.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(lr),e.getHSL(Vc);let n=So(lr.h,Vc.h,t),i=So(lr.s,Vc.s,t),s=So(lr.l,Vc.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},gn=new Oe;Oe.NAMES=tx;var No=class r{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Oe(e),this.density=t}clone(){return new r(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},Uo=class r{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Oe(e),this.near=t,this.far=n}clone(){return new r(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Fo=class extends _t{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $n,this.environmentIntensity=1,this.environmentRotation=new $n,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ci=new D,Gi=new D,Yf=new D,Vi=new D,Us=new D,Fs=new D,i0=new D,Zf=new D,Jf=new D,Kf=new D,$f=new St,jf=new St,Qf=new St,fi=class r{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),ci.subVectors(e,t),i.cross(ci);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){ci.subVectors(i,t),Gi.subVectors(n,t),Yf.subVectors(e,t);let a=ci.dot(ci),o=ci.dot(Gi),l=ci.dot(Yf),c=Gi.dot(Gi),h=Gi.dot(Yf),f=a*c-o*o;if(f===0)return s.set(0,0,0),null;let u=1/f,d=(c*l-o*h)*u,p=(a*h-o*l)*u;return s.set(1-d-p,p,d)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Vi)===null?!1:Vi.x>=0&&Vi.y>=0&&Vi.x+Vi.y<=1}static getInterpolation(e,t,n,i,s,a,o,l){return this.getBarycoord(e,t,n,i,Vi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Vi.x),l.addScaledVector(a,Vi.y),l.addScaledVector(o,Vi.z),l)}static getInterpolatedAttribute(e,t,n,i,s,a){return $f.setScalar(0),jf.setScalar(0),Qf.setScalar(0),$f.fromBufferAttribute(e,t),jf.fromBufferAttribute(e,n),Qf.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector($f,s.x),a.addScaledVector(jf,s.y),a.addScaledVector(Qf,s.z),a}static isFrontFacing(e,t,n,i){return ci.subVectors(n,t),Gi.subVectors(e,t),ci.cross(Gi).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ci.subVectors(this.c,this.b),Gi.subVectors(this.a,this.b),ci.cross(Gi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return r.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,a,o;Us.subVectors(i,n),Fs.subVectors(s,n),Zf.subVectors(e,n);let l=Us.dot(Zf),c=Fs.dot(Zf);if(l<=0&&c<=0)return t.copy(n);Jf.subVectors(e,i);let h=Us.dot(Jf),f=Fs.dot(Jf);if(h>=0&&f<=h)return t.copy(i);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(Us,a);Kf.subVectors(e,s);let d=Us.dot(Kf),p=Fs.dot(Kf);if(p>=0&&d<=p)return t.copy(s);let x=d*c-l*p;if(x<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Fs,o);let m=h*p-d*f;if(m<=0&&f-h>=0&&d-p>=0)return i0.subVectors(s,i),o=(f-h)/(f-h+(d-p)),t.copy(i).addScaledVector(i0,o);let g=1/(m+x+u);return a=x*g,o=u*g,t.copy(n).addScaledVector(Us,a).addScaledVector(Fs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Kt=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(hi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(hi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=hi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,hi):hi.fromBufferAttribute(s,a),hi.applyMatrix4(e.matrixWorld),this.expandByPoint(hi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Hc.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Hc.copy(n.boundingBox)),Hc.applyMatrix4(e.matrixWorld),this.union(Hc)}let i=e.children;for(let s=0,a=i.length;s<a;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,hi),hi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(oo),Wc.subVectors(this.max,oo),Os.subVectors(e.a,oo),Bs.subVectors(e.b,oo),zs.subVectors(e.c,oo),cr.subVectors(Bs,Os),hr.subVectors(zs,Bs),kr.subVectors(Os,zs);let t=[0,-cr.z,cr.y,0,-hr.z,hr.y,0,-kr.z,kr.y,cr.z,0,-cr.x,hr.z,0,-hr.x,kr.z,0,-kr.x,-cr.y,cr.x,0,-hr.y,hr.x,0,-kr.y,kr.x,0];return!ed(t,Os,Bs,zs,Wc)||(t=[1,0,0,0,1,0,0,0,1],!ed(t,Os,Bs,zs,Wc))?!1:(Xc.crossVectors(cr,hr),t=[Xc.x,Xc.y,Xc.z],ed(t,Os,Bs,zs,Wc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,hi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(hi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Hi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Hi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Hi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Hi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Hi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Hi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Hi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Hi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Hi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Hi=[new D,new D,new D,new D,new D,new D,new D,new D],hi=new D,Hc=new Kt,Os=new D,Bs=new D,zs=new D,cr=new D,hr=new D,kr=new D,oo=new D,Wc=new D,Xc=new D,Gr=new D;function ed(r,e,t,n,i){for(let s=0,a=r.length-3;s<=a;s+=3){Gr.fromArray(r,s);let o=i.x*Math.abs(Gr.x)+i.y*Math.abs(Gr.y)+i.z*Math.abs(Gr.z),l=e.dot(Gr),c=t.dot(Gr),h=n.dot(Gr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var qi=lv();function lv(){let r=new ArrayBuffer(4),e=new Float32Array(r),t=new Uint32Array(r),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,i[l]=24,i[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,i[l]=-c-1,i[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,i[l]=13,i[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,i[l]=24,i[l|256]=24):(n[l]=31744,n[l|256]=64512,i[l]=13,i[l|256]=13)}let s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,s[l]=c|h}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:s,exponentTable:a,offsetTable:o}}function Ln(r){Math.abs(r)>65504&&De("DataUtils.toHalfFloat(): Value out of range."),r=Je(r,-65504,65504),qi.floatView[0]=r;let e=qi.uint32View[0],t=e>>23&511;return qi.baseTable[t]+((e&8388607)>>qi.shiftTable[t])}function _o(r){let e=r>>10;return qi.uint32View[0]=qi.mantissaTable[qi.offsetTable[e]+(r&1023)]+qi.exponentTable[e],qi.floatView[0]}var Nh=class{static toHalfFloat(e){return Ln(e)}static fromHalfFloat(e){return _o(e)}},qt=new D,qc=new me,cv=0,xt=class extends Nn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:cv++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Sc,this.updateRanges=[],this.gpuType=vn,this.version=0,this._normalizationScale=e!==void 0?uf(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)qc.fromBufferAttribute(this,t),qc.applyMatrix3(e),this.setXY(t,qc.x,qc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix3(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix4(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyNormalMatrix(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.transformDirection(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):$r(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):_n(e,this.array)}},Uh=class extends xt{constructor(e,t,n){super(new Int8Array(e),t,n)}},Fh=class extends xt{constructor(e,t,n){super(new Uint8Array(e),t,n)}},Oh=class extends xt{constructor(e,t,n){super(new Uint8ClampedArray(e),t,n)}},Bh=class extends xt{constructor(e,t,n){super(new Int16Array(e),t,n)}},ca=class extends xt{constructor(e,t,n){super(new Uint16Array(e),t,n)}},zh=class extends xt{constructor(e,t,n){super(new Int32Array(e),t,n)}},ha=class extends xt{constructor(e,t,n){super(new Uint32Array(e),t,n)}},kh=class extends xt{constructor(e,t,n){super(new Uint16Array(e),t,n),this.isFloat16BufferAttribute=!0}getX(e){let t=_o(this.array[e*this.itemSize]);return this.normalized&&(t=$r(t,this.array)),t}setX(e,t){return this.normalized&&(t=_n(t,this.array)),this.array[e*this.itemSize]=Ln(t),this}getY(e){let t=_o(this.array[e*this.itemSize+1]);return this.normalized&&(t=$r(t,this.array)),t}setY(e,t){return this.normalized&&(t=_n(t,this.array)),this.array[e*this.itemSize+1]=Ln(t),this}getZ(e){let t=_o(this.array[e*this.itemSize+2]);return this.normalized&&(t=$r(t,this.array)),t}setZ(e,t){return this.normalized&&(t=_n(t,this.array)),this.array[e*this.itemSize+2]=Ln(t),this}getW(e){let t=_o(this.array[e*this.itemSize+3]);return this.normalized&&(t=$r(t,this.array)),t}setW(e,t){return this.normalized&&(t=_n(t,this.array)),this.array[e*this.itemSize+3]=Ln(t),this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=_n(t,this.array),n=_n(n,this.array)),this.array[e+0]=Ln(t),this.array[e+1]=Ln(n),this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=_n(t,this.array),n=_n(n,this.array),i=_n(i,this.array)),this.array[e+0]=Ln(t),this.array[e+1]=Ln(n),this.array[e+2]=Ln(i),this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=_n(t,this.array),n=_n(n,this.array),i=_n(i,this.array),s=_n(s,this.array)),this.array[e+0]=Ln(t),this.array[e+1]=Ln(n),this.array[e+2]=Ln(i),this.array[e+3]=Ln(s),this}},Be=class extends xt{constructor(e,t,n){super(new Float32Array(e),t,n)}},hv=new Kt,lo=new D,td=new D,Yt=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):hv.setFromPoints(e).getCenter(n);let i=0;for(let s=0,a=e.length;s<a;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;lo.subVectors(e,this.center);let t=lo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(lo,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(td.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(lo.copy(e.center).add(td)),this.expandByPoint(lo.copy(e.center).sub(td))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},uv=0,Zn=new $e,nd=new _t,ks=new D,kn=new Kt,co=new Kt,nn=new D,et=class r extends Nn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:uv++}),this.uuid=ii(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(U_(e)?ha:ca)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Qe().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Zn.makeRotationFromQuaternion(e),this.applyMatrix4(Zn),this}rotateX(e){return Zn.makeRotationX(e),this.applyMatrix4(Zn),this}rotateY(e){return Zn.makeRotationY(e),this.applyMatrix4(Zn),this}rotateZ(e){return Zn.makeRotationZ(e),this.applyMatrix4(Zn),this}translate(e,t,n){return Zn.makeTranslation(e,t,n),this.applyMatrix4(Zn),this}scale(e,t,n){return Zn.makeScale(e,t,n),this.applyMatrix4(Zn),this}lookAt(e){return nd.lookAt(e),nd.updateMatrix(),this.applyMatrix4(nd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ks).negate(),this.translate(ks.x,ks.y,ks.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Be(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&De("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Kt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){We("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];kn.setFromBufferAttribute(s),this.morphTargetsRelative?(nn.addVectors(this.boundingBox.min,kn.min),this.boundingBox.expandByPoint(nn),nn.addVectors(this.boundingBox.max,kn.max),this.boundingBox.expandByPoint(nn)):(this.boundingBox.expandByPoint(kn.min),this.boundingBox.expandByPoint(kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&We('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Yt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){We("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let n=this.boundingSphere.center;if(kn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];co.setFromBufferAttribute(o),this.morphTargetsRelative?(nn.addVectors(kn.min,co.min),kn.expandByPoint(nn),nn.addVectors(kn.max,co.max),kn.expandByPoint(nn)):(kn.expandByPoint(co.min),kn.expandByPoint(co.max))}kn.getCenter(n);let i=0;for(let s=0,a=e.count;s<a;s++)nn.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(nn));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)nn.fromBufferAttribute(o,c),l&&(ks.fromBufferAttribute(e,c),nn.add(ks)),i=Math.max(i,n.distanceToSquared(nn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&We('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){We("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,s=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new xt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let w=0;w<n.count;w++)o[w]=new D,l[w]=new D;let h=new D,f=new D,u=new D,d=new me,p=new me,x=new me,m=new D,g=new D;function v(w,E,A){c[w]=c[E]=c[A]=1,h.fromBufferAttribute(n,w),f.fromBufferAttribute(n,E),u.fromBufferAttribute(n,A),d.fromBufferAttribute(s,w),p.fromBufferAttribute(s,E),x.fromBufferAttribute(s,A),f.sub(h),u.sub(h),p.sub(d),x.sub(d);let I=1/(p.x*x.y-x.x*p.y);isFinite(I)&&(m.copy(f).multiplyScalar(x.y).addScaledVector(u,-p.y).multiplyScalar(I),g.copy(u).multiplyScalar(p.x).addScaledVector(f,-x.x).multiplyScalar(I),o[w].add(m),o[E].add(m),o[A].add(m),l[w].add(g),l[E].add(g),l[A].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let w=0,E=S.length;w<E;++w){let A=S[w],I=A.start,F=A.count;for(let P=I,V=I+F;P<V;P+=3)v(e.getX(P+0),e.getX(P+1),e.getX(P+2))}let y=new D,T=new D,b=new D,_=new D;function M(w){b.fromBufferAttribute(i,w),_.copy(b);let E=o[w];y.copy(E),y.sub(b.multiplyScalar(b.dot(E))).normalize(),T.crossVectors(_,E);let I=T.dot(l[w])<0?-1:1;a.setXYZW(w,y.x,y.y,y.z,I)}for(let w=0,E=n.count;w<E;++w)c[w]&&M(w);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new xt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let i=new D,s=new D,a=new D,o=new D,l=new D,c=new D,h=new D,f=new D;if(e)for(let u=0,d=e.count;u<d;u+=3){let p=e.getX(u+0),x=e.getX(u+1),m=e.getX(u+2);i.fromBufferAttribute(t,p),s.fromBufferAttribute(t,x),a.fromBufferAttribute(t,m),h.subVectors(a,s),f.subVectors(i,s),h.cross(f),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,d=t.count;u<d;u+=3)i.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,s),f.subVectors(i,s),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)nn.fromBufferAttribute(e,t),nn.normalize(),e.setXYZ(t,nn.x,nn.y,nn.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h),d=0,p=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?d=l[x]*o.data.stride+o.offset:d=l[x]*h;for(let g=0;g<h;g++)u[p++]=c[d++]}return new xt(u,h,f)}if(this.index===null)return De("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=e(l,n);t.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=e(u,n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(e.data))}h.length>0&&(i[l]=h,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(t))}let s=e.morphAttributes;for(let c in s){let h=[],f=s[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},xr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Sc,this.updateRanges=[],this.version=0,this.uuid=ii()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,s=this.stride;i<s;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=r0(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=r0(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function r0(r){return r.buffer._uuid===void 0&&(r.buffer._uuid=ii()),r.byteOffset===0&&r.byteLength===r.buffer.byteLength?r.buffer._uuid:r.buffer._uuid+":"+r.byteOffset+":"+r.byteLength}var wn=new D,Zi=class r{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i,this._normalizationScale=e!==void 0?uf(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)wn.fromBufferAttribute(this,t),wn.applyMatrix4(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)wn.fromBufferAttribute(this,t),wn.applyNormalMatrix(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)wn.fromBufferAttribute(this,t),wn.transformDirection(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=s,this}clone(e){if(e===void 0){oa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return new xt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new r(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){oa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):$r(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):_n(e,this.data.array)}},id=new D,fv=new D,dv=new Qe,Jn=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=id.subVectors(n,t).cross(fv.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(id),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/s;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||dv.getNormalMatrix(e),i=this.coplanarPoint(id).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},pv=0,Zt=class extends Nn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:pv++}),this.uuid=ii(),this.name="",this.type="Material",this.blending=_s,this.side=Qi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Hu,this.blendDst=Wu,this.blendEquation=Cr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Oe(0,0,0),this.blendAlpha=0,this.depthFunc=Qr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=mp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Mo,this.stencilZFail=Mo,this.stencilZPass=Mo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){De(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){De(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(t){let s=i(e.textures),a=i(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Oe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Jn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new me().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new me().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ua=class extends Zt{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Oe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Gs,ho=new D,Vs=new D,Hs=new D,Ws=new me,uo=new me,nx=new $e,Yc=new D,fo=new D,Zc=new D,s0=new me,rd=new me,a0=new me,Oo=class extends _t{constructor(e=new ua){if(super(),this.isSprite=!0,this.type="Sprite",Gs===void 0){Gs=new et;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new xr(t,5);Gs.setIndex([0,1,2,0,2,3]),Gs.setAttribute("position",new Zi(n,3,0,!1)),Gs.setAttribute("uv",new Zi(n,2,3,!1))}this.geometry=Gs,this.material=e,this.center=new me(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&We('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Vs.setFromMatrixScale(this.matrixWorld),nx.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Hs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Vs.multiplyScalar(-Hs.z);let n=this.material.rotation,i,s;n!==0&&(s=Math.cos(n),i=Math.sin(n));let a=this.center;Jc(Yc.set(-.5,-.5,0),Hs,a,Vs,i,s),Jc(fo.set(.5,-.5,0),Hs,a,Vs,i,s),Jc(Zc.set(.5,.5,0),Hs,a,Vs,i,s),s0.set(0,0),rd.set(1,0),a0.set(1,1);let o=e.ray.intersectTriangle(Yc,fo,Zc,!1,ho);if(o===null&&(Jc(fo.set(-.5,.5,0),Hs,a,Vs,i,s),rd.set(0,1),o=e.ray.intersectTriangle(Yc,Zc,fo,!1,ho),o===null))return;let l=e.ray.origin.distanceTo(ho);l<e.near||l>e.far||t.push({distance:l,point:ho.clone(),uv:fi.getInterpolation(ho,Yc,fo,Zc,s0,rd,a0,new me),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function Jc(r,e,t,n,i,s){Ws.subVectors(r,t).addScalar(.5).multiply(n),i!==void 0?(uo.x=s*Ws.x-i*Ws.y,uo.y=i*Ws.x+s*Ws.y):uo.copy(Ws),r.copy(e),r.x+=uo.x,r.y+=uo.y,r.applyMatrix4(nx)}var Kc=new D,o0=new D,Bo=class extends _t{constructor(){super(),this.isLOD=!0,this._currentLevel=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]}}),this.autoUpdate=!0}copy(e){super.copy(e,!1);let t=e.levels;for(let n=0,i=t.length;n<i;n++){let s=t[n];this.addLevel(s.object.clone(),s.distance,s.hysteresis)}return this.autoUpdate=e.autoUpdate,this}addLevel(e,t=0,n=0){t=Math.abs(t);let i=this.levels,s;for(s=0;s<i.length&&!(t<i[s].distance);s++);return i.splice(s,0,{distance:t,hysteresis:n,object:e}),this.add(e),this}removeLevel(e){let t=this.levels;for(let n=0;n<t.length;n++)if(t[n].distance===e){let i=t.splice(n,1);return this.remove(i[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getObjectForDistance(e){let t=this.levels;if(t.length>0){let n,i;for(n=1,i=t.length;n<i;n++){let s=t[n].distance;if(t[n].object.visible&&(s-=s*t[n].hysteresis),e<s)break}return t[n-1].object}return null}raycast(e,t){if(this.levels.length>0){Kc.setFromMatrixPosition(this.matrixWorld);let i=e.ray.origin.distanceTo(Kc);this.getObjectForDistance(i).raycast(e,t)}}update(e){let t=this.levels;if(t.length>1){Kc.setFromMatrixPosition(e.matrixWorld),o0.setFromMatrixPosition(this.matrixWorld);let n=Kc.distanceTo(o0)/e.zoom;t[0].object.visible=!0;let i,s;for(i=1,s=t.length;i<s;i++){let a=t[i].distance;if(t[i].object.visible&&(a-=a*t[i].hysteresis),n>=a)t[i-1].object.visible=!1,t[i].object.visible=!0;else break}for(this._currentLevel=i-1;i<s;i++)t[i].object.visible=!1}}toJSON(e){let t=super.toJSON(e);t.object.autoUpdate=this.autoUpdate,t.object.levels=[];let n=this.levels;for(let i=0,s=n.length;i<s;i++){let a=n[i];t.object.levels.push({object:a.object.uuid,distance:a.distance,hysteresis:a.hysteresis})}return t}},Wi=new D,sd=new D,$c=new D,jc=new D,Ji=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Wi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Wi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Wi.copy(this.origin).addScaledVector(this.direction,t),Wi.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){sd.copy(e).add(t).multiplyScalar(.5),$c.copy(t).sub(e).normalize(),jc.copy(this.origin).sub(sd);let s=e.distanceTo(t)*.5,a=-this.direction.dot($c),o=jc.dot(this.direction),l=-jc.dot($c),c=jc.lengthSq(),h=Math.abs(1-a*a),f,u,d,p;if(h>0)if(f=a*l-o,u=a*o-l,p=s*h,f>=0)if(u>=-p)if(u<=p){let x=1/h;f*=x,u*=x,d=f*(f+a*u+2*o)+u*(a*f+u+2*l)+c}else u=s,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u=-s,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u<=-p?(f=Math.max(0,-(-a*s+o)),u=f>0?-s:Math.min(Math.max(-s,-l),s),d=-f*f+u*(u+2*l)+c):u<=p?(f=0,u=Math.min(Math.max(-s,-l),s),d=u*(u+2*l)+c):(f=Math.max(0,-(a*s+o)),u=f>0?s:Math.min(Math.max(-s,-l),s),d=-f*f+u*(u+2*l)+c);else u=a>0?-s:s,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),i&&i.copy(sd).addScaledVector($c,u),d}intersectSphere(e,t){if(e.radius<0)return null;Wi.subVectors(e.center,this.origin);let n=Wi.dot(this.direction),i=Wi.dot(Wi)-n*n,s=e.radius*e.radius;if(i>s)return null;let a=Math.sqrt(s-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,i=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,i=(e.min.x-u.x)*c),h>=0?(s=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(s=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||s>i||((s>n||isNaN(n))&&(n=s),(a<i||isNaN(i))&&(i=a),f>=0?(o=(e.min.z-u.z)*f,l=(e.max.z-u.z)*f):(o=(e.max.z-u.z)*f,l=(e.min.z-u.z)*f),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Wi)!==null}intersectTriangle(e,t,n,i,s){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=e.x-a.x,u=e.y-a.y,d=e.z-a.z,p=t.x-a.x,x=t.y-a.y,m=t.z-a.z,g=n.x-a.x,v=n.y-a.y,S=n.z-a.z,y=Math.abs(l),T=Math.abs(c),b=Math.abs(h),_,M,w,E,A,I,F,P,V,Q,N,Y;if(y>=T&&y>=b?(w=l,I=f,V=p,Y=g,l>=0?(_=c,M=h,E=u,A=d,F=x,P=m,Q=v,N=S):(_=h,M=c,E=d,A=u,F=m,P=x,Q=S,N=v)):T>=b?(w=c,I=u,V=x,Y=v,c>=0?(_=h,M=l,E=d,A=f,F=m,P=p,Q=S,N=g):(_=l,M=h,E=f,A=d,F=p,P=m,Q=g,N=S)):(w=h,I=d,V=m,Y=S,h>=0?(_=l,M=c,E=f,A=u,F=p,P=x,Q=g,N=v):(_=c,M=l,E=u,A=f,F=x,P=p,Q=v,N=g)),w===0)return null;let B=_/w,K=M/w,k=1/w,ie=E-B*I,ue=A-K*I,J=F-B*V,O=P-K*V,G=Q-B*Y,q=N-K*Y,U=G*O-q*J,Z=ie*q-ue*G,ce=J*ue-O*ie;if(i){if(U<0||Z<0||ce<0)return null}else if((U<0||Z<0||ce<0)&&(U>0||Z>0||ce>0))return null;let pe=U+Z+ce;if(pe===0)return null;let _e=k*(U*I+Z*V+ce*Y);return(pe>0?_e<0:_e>0)?null:this.at(_e/pe,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},jn=class extends Zt{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.combine=Fa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},l0=new $e,Vr=new Ji,Qc=new Yt,c0=new D,eh=new D,th=new D,nh=new D,ad=new D,ih=new D,h0=new D,rh=new D,Pt=class extends _t{constructor(e=new et,t=new jn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(s&&o){ih.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=o[l],f=s[l];h!==0&&(ad.fromBufferAttribute(f,e),a?ih.addScaledVector(ad,h):ih.addScaledVector(ad.sub(t),h))}t.add(ih)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Qc.copy(n.boundingSphere),Qc.applyMatrix4(s),Vr.copy(e.ray).recast(e.near),!(Qc.containsPoint(Vr.origin)===!1&&(Vr.intersectSphere(Qc,c0)===null||Vr.origin.distanceToSquared(c0)>(e.far-e.near)**2))&&(l0.copy(s).invert(),Vr.copy(e.ray).applyMatrix4(l0),!(n.boundingBox!==null&&Vr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Vr)))}_computeIntersections(e,t,n){let i,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,f=s.attributes.normal,u=s.groups,d=s.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=u.length;p<x;p++){let m=u[p],g=a[m.materialIndex],v=Math.max(m.start,d.start),S=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let y=v,T=S;y<T;y+=3){let b=o.getX(y),_=o.getX(y+1),M=o.getX(y+2);i=sh(this,g,e,n,c,h,f,b,_,M),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let p=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let v=o.getX(m),S=o.getX(m+1),y=o.getX(m+2);i=sh(this,a,e,n,c,h,f,v,S,y),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,x=u.length;p<x;p++){let m=u[p],g=a[m.materialIndex],v=Math.max(m.start,d.start),S=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let y=v,T=S;y<T;y+=3){let b=y,_=y+1,M=y+2;i=sh(this,g,e,n,c,h,f,b,_,M),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let p=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let v=m,S=m+1,y=m+2;i=sh(this,a,e,n,c,h,f,v,S,y),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};function mv(r,e,t,n,i,s,a,o){let l;if(e.side===Mn?l=n.intersectTriangle(a,s,i,!0,o):l=n.intersectTriangle(i,s,a,e.side===Qi,o),l===null)return null;rh.copy(o),rh.applyMatrix4(r.matrixWorld);let c=t.ray.origin.distanceTo(rh);return c<t.near||c>t.far?null:{distance:c,point:rh.clone(),object:r}}function sh(r,e,t,n,i,s,a,o,l,c){r.getVertexPosition(o,eh),r.getVertexPosition(l,th),r.getVertexPosition(c,nh);let h=mv(r,e,t,n,eh,th,nh,h0);if(h){let f=new D;fi.getBarycoord(h0,eh,th,nh,f),i&&(h.uv=fi.getInterpolatedAttribute(i,o,l,c,f,new me)),s&&(h.uv1=fi.getInterpolatedAttribute(s,o,l,c,f,new me)),a&&(h.normal=fi.getInterpolatedAttribute(a,o,l,c,f,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new D,materialIndex:0};fi.getNormal(eh,th,nh,u.normal),h.face=u,h.barycoord=f}return h}var po=new St,u0=new St,f0=new St,gv=new St,d0=new $e,ah=new D,od=new Yt,p0=new $e,ld=new Ji,zo=class extends Pt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Rh,this.bindMatrix=new $e,this.bindMatrixInverse=new $e,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Kt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ah),this.boundingBox.expandByPoint(ah)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Yt),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ah),this.boundingSphere.expandByPoint(ah)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),od.copy(this.boundingSphere),od.applyMatrix4(i),e.ray.intersectsSphere(od)!==!1&&(p0.copy(i).invert(),ld.copy(e.ray).applyMatrix4(p0),!(this.boundingBox!==null&&ld.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,ld)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new St,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Rh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===ap?this.bindMatrixInverse.copy(this.bindMatrix).invert():De("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;u0.fromBufferAttribute(i.attributes.skinIndex,e),f0.fromBufferAttribute(i.attributes.skinWeight,e),t.isVector4?(po.copy(t),t.set(0,0,0,0)):(po.set(t.x,t.y,t.z,1),t.set(0,0,0)),po.applyMatrix4(this.bindMatrix);for(let s=0;s<4;s++){let a=f0.getComponent(s);if(a!==0){let o=u0.getComponent(s);d0.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(gv.copy(po).applyMatrix4(d0),a)}}return t.isVector4&&(t.w=po.w),t.applyMatrix4(this.bindMatrixInverse)}},fa=class extends _t{constructor(){super(),this.isBone=!0,this.type="Bone"}},En=class extends kt{constructor(e=null,t=1,n=1,i,s,a,o,l,c=zt,h=zt,f,u){super(null,a,o,l,c,h,i,s,f,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},m0=new $e,xv=new $e,ko=class r{constructor(e=[],t=[]){this.uuid=ii(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){De("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new $e)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new $e;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,a=e.length;s<a;s++){let o=e[s]?e[s].matrixWorld:xv;m0.multiplyMatrices(o,t[s]),m0.toArray(n,s*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new r(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new En(t,e,e,Cn,vn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let s=e.bones[n],a=t[s];a===void 0&&(De("Skeleton: No bone found with UUID:",s),a=new fa),this.bones.push(a),this.boneInverses.push(new $e().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,s=t.length;i<s;i++){let a=t[i];e.bones.push(a.uuid);let o=n[i];e.boneInverses.push(o.toArray())}return e}},Ti=class extends xt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Xs=new $e,g0=new $e,oh=[],x0=new Kt,_v=new $e,mo=new Pt,go=new Yt,Go=class extends Pt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ti(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,_v)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Kt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Xs),x0.copy(e.boundingBox).applyMatrix4(Xs),this.boundingBox.union(x0)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Yt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Xs),go.copy(e.boundingSphere).applyMatrix4(Xs),this.boundingSphere.union(go)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,a=e*s+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(mo.geometry=this.geometry,mo.material=this.material,mo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),go.copy(this.boundingSphere),go.applyMatrix4(n),e.ray.intersectsSphere(go)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,Xs),g0.multiplyMatrices(n,Xs),mo.matrixWorld=g0,mo.raycast(e,oh);for(let a=0,o=oh.length;a<o;a++){let l=oh[a];l.instanceId=s,l.object=this,t.push(l)}oh.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ti(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new En(new Float32Array(i*this.count),i,this.count,Vl,vn));let s=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*e;return s[l]=o,s.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Hr=new Yt,vv=new me(.5,.5),lh=new D,Ai=class{constructor(e=new Jn,t=new Jn,n=new Jn,i=new Jn,s=new Jn,a=new Jn){this.planes=[e,t,n,i,s,a]}set(e,t,n,i,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Dn,n=!1){let i=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],h=s[4],f=s[5],u=s[6],d=s[7],p=s[8],x=s[9],m=s[10],g=s[11],v=s[12],S=s[13],y=s[14],T=s[15];if(i[0].setComponents(c-a,d-h,g-p,T-v).normalize(),i[1].setComponents(c+a,d+h,g+p,T+v).normalize(),i[2].setComponents(c+o,d+f,g+x,T+S).normalize(),i[3].setComponents(c-o,d-f,g-x,T-S).normalize(),n)i[4].setComponents(l,u,m,y).normalize(),i[5].setComponents(c-l,d-u,g-m,T-y).normalize();else if(i[4].setComponents(c-l,d-u,g-m,T-y).normalize(),t===Dn)i[5].setComponents(c+l,d+u,g+m,T+y).normalize();else if(t===mr)i[5].setComponents(l,u,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Hr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Hr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Hr)}intersectsSprite(e){Hr.center.set(0,0,0);let t=vv.distanceTo(e.center);return Hr.radius=.7071067811865476+t,Hr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Hr)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(lh.x=i.normal.x>0?e.max.x:e.min.x,lh.y=i.normal.y>0?e.max.y:e.min.y,lh.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(lh)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},_0=new $e,da=class r{constructor(){this.coordinateSystem=Dn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let s=t[i];_0.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[i]===void 0&&(n[i]=new Ai),n[i].setFromProjectionMatrix(_0,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new Ai),t[i].copy(n[i]);return this._count=e._count,this}clone(){return new r().copy(this)}};function cd(r,e){return r-e}function yv(r,e){return r.z-e.z}function Mv(r,e){return e.z-r.z}var wd=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,n,i){let s=this.pool,a=this.list;this.index>=s.length&&s.push({start:-1,count:-1,z:-1,index:-1});let o=s[this.index];a.push(o),this.index++,o.start=e,o.count=t,o.z=n,o.index=i}reset(){this.list.length=0,this.index=0}},Pn=new $e,Sv=new Oe(1,1,1),bv=new Ai,wv=new da,ch=new Kt,Wr=new Yt,hd=new D,v0=new D,y0=new D,Tv=new D,ud=new wd,xn=new Pt,hh=[];function Av(r,e,t=0){let n=e.itemSize;if(r.isInterleavedBufferAttribute||r.array.constructor!==e.array.constructor){let i=r.count;for(let s=0;s<i;s++)for(let a=0;a<n;a++)e.setComponent(s+t,a,r.getComponent(s,a))}else e.array.set(r.array,t*n);e.needsUpdate=!0}function Mi(r,e){if(r.constructor!==e.constructor){let t=Math.min(r.length,e.length);for(let n=0;n<t;n++)e[n]=r[n]}else{let t=Math.min(r.length,e.length);e.set(new r.constructor(r.buffer,0,t))}}var Vo=class extends Pt{constructor(e,t,n=t*2,i){super(new et,i),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=e,this._maxVertexCount=t,this._maxIndexCount=n,this._multiDrawCounts=new Int32Array(e),this._multiDrawStarts=new Int32Array(e),this._multiDrawCount=0,this._multiDrawBytesPerElement=1,this._mergedDrawCounts=new Int32Array(e),this._mergedDrawStarts=new Int32Array(e),this._mergedDrawInstanceCounts=new Int32Array(e),this._mergedDrawCount=0,this._matricesTexture=null,this._indirectTexture=null,this._colorsTexture=null,this._previousMatricesTexture=null,this._initMatricesTexture(),this._initIndirectTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_initMatricesTexture(){let e=Math.sqrt(this._maxInstanceCount*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4),n=new En(t,e,e,Cn,vn);this._matricesTexture=n}_initIndirectTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Uint32Array(e*e),n=new En(t,e,e,ka,Hn);this._indirectTexture=n}_initColorsTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Float32Array(e*e*4).fill(1),n=new En(t,e,e,Cn,vn);n.colorSpace=ut.workingColorSpace,this._colorsTexture=n}_initializeGeometry(e){let t=this.geometry,n=this._maxVertexCount,i=this._maxIndexCount;if(this._geometryInitialized===!1){for(let s in e.attributes){let a=e.getAttribute(s),{array:o,itemSize:l,normalized:c}=a,h=new o.constructor(n*l),f=new xt(h,l,c);t.setAttribute(s,f)}if(e.getIndex()!==null){let s=n>65535?new Uint32Array(i):new Uint16Array(i);t.setIndex(new xt(s,1))}this._geometryInitialized=!0}}_validateGeometry(e){let t=this.geometry;if(!!e.getIndex()!=!!t.getIndex())throw new Error('THREE.BatchedMesh: All geometries must consistently have "index".');for(let n in t.attributes){if(!e.hasAttribute(n))throw new Error(`THREE.BatchedMesh: Added geometry missing "${n}". All geometries must have consistent attributes.`);let i=e.getAttribute(n),s=t.getAttribute(n);if(i.itemSize!==s.itemSize||i.normalized!==s.normalized)throw new Error(`THREE.BatchedMesh: Added geometry attribute "${n}" has an inconsistent itemSize or normalized value.`)}}validateInstanceId(e){let t=this._instanceInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid instanceId ${e}. Instance is either out of range or has been deleted.`)}validateGeometryId(e){let t=this._geometryInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid geometryId ${e}. Geometry is either out of range or has been deleted.`)}setCustomSort(e){return this.customSort=e,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Kt);let e=this.boundingBox,t=this._instanceInfo;e.makeEmpty();for(let n=0,i=t.length;n<i;n++){if(t[n].active===!1)continue;let s=t[n].geometryIndex;this.getMatrixAt(n,Pn),this.getBoundingBoxAt(s,ch).applyMatrix4(Pn),e.union(ch)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Yt);let e=this.boundingSphere,t=this._instanceInfo;e.makeEmpty();for(let n=0,i=t.length;n<i;n++){if(t[n].active===!1)continue;let s=t[n].geometryIndex;this.getMatrixAt(n,Pn),this.getBoundingSphereAt(s,Wr).applyMatrix4(Pn),e.union(Wr)}}addInstance(e){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("THREE.BatchedMesh: Maximum item count reached.");let n={visible:!0,active:!0,geometryIndex:e},i=null;this._availableInstanceIds.length>0?(this._availableInstanceIds.sort(cd),i=this._availableInstanceIds.shift(),this._instanceInfo[i]=n):(i=this._instanceInfo.length,this._instanceInfo.push(n));let s=this._matricesTexture;Pn.identity().toArray(s.image.data,i*16),s.needsUpdate=!0;let a=this._colorsTexture;return a&&(Sv.toArray(a.image.data,i*4),a.needsUpdate=!0),this._visibilityChanged=!0,i}addGeometry(e,t=-1,n=-1){this._initializeGeometry(e),this._validateGeometry(e);let i={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},s=this._geometryInfo;i.vertexStart=this._nextVertexStart,i.reservedVertexCount=t===-1?e.getAttribute("position").count:t;let a=e.getIndex();if(a!==null&&(i.indexStart=this._nextIndexStart,i.reservedIndexCount=n===-1?a.count:n),i.indexStart!==-1&&i.indexStart+i.reservedIndexCount>this._maxIndexCount||i.vertexStart+i.reservedVertexCount>this._maxVertexCount)throw new Error("THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.");let l;return this._availableGeometryIds.length>0?(this._availableGeometryIds.sort(cd),l=this._availableGeometryIds.shift(),s[l]=i):(l=this._geometryCount,this._geometryCount++,s.push(i)),this.setGeometryAt(l,e),this._nextIndexStart=i.indexStart+i.reservedIndexCount,this._nextVertexStart=i.vertexStart+i.reservedVertexCount,l}setGeometryAt(e,t){if(e>=this._geometryCount)throw new Error("THREE.BatchedMesh: Maximum geometry count reached.");this._validateGeometry(t);let n=this.geometry,i=n.getIndex()!==null,s=n.getIndex(),a=t.getIndex(),o=this._geometryInfo[e];if(i&&a.count>o.reservedIndexCount||t.attributes.position.count>o.reservedVertexCount)throw new Error("THREE.BatchedMesh: Reserved space not large enough for provided geometry.");let l=o.vertexStart,c=o.reservedVertexCount;o.vertexCount=t.getAttribute("position").count;for(let h in n.attributes){let f=t.getAttribute(h),u=n.getAttribute(h);Av(f,u,l);let d=f.itemSize;for(let p=f.count,x=c;p<x;p++){let m=l+p;for(let g=0;g<d;g++)u.setComponent(m,g,0)}u.needsUpdate=!0,u.addUpdateRange(l*d,c*d)}if(i){let h=o.indexStart,f=o.reservedIndexCount;o.indexCount=t.getIndex().count;for(let u=0;u<a.count;u++)s.setX(h+u,l+a.getX(u));for(let u=a.count,d=f;u<d;u++)s.setX(h+u,l);s.needsUpdate=!0,s.addUpdateRange(h,o.reservedIndexCount)}return o.start=i?o.indexStart:o.vertexStart,o.count=i?o.indexCount:o.vertexCount,o.boundingBox=null,t.boundingBox!==null&&(o.boundingBox=t.boundingBox.clone()),o.boundingSphere=null,t.boundingSphere!==null&&(o.boundingSphere=t.boundingSphere.clone()),this._visibilityChanged=!0,e}deleteGeometry(e){let t=this._geometryInfo;if(e>=t.length||t[e].active===!1)return this;let n=this._instanceInfo;for(let i=0,s=n.length;i<s;i++)n[i].active&&n[i].geometryIndex===e&&this.deleteInstance(i);return t[e].active=!1,this._availableGeometryIds.push(e),this._visibilityChanged=!0,this}deleteInstance(e){return this.validateInstanceId(e),this._instanceInfo[e].active=!1,this._availableInstanceIds.push(e),this._visibilityChanged=!0,this}optimize(){let e=0,t=0,n=this._geometryInfo,i=n.map((a,o)=>o).sort((a,o)=>n[a].vertexStart-n[o].vertexStart),s=this.geometry;for(let a=0,o=n.length;a<o;a++){let l=i[a],c=n[l];if(c.active!==!1){if(s.index!==null){if(c.indexStart!==t){let{indexStart:h,vertexStart:f,reservedIndexCount:u}=c,d=s.index,p=d.array,x=e-f;for(let m=h;m<h+u;m++)p[m]=p[m]+x;d.array.copyWithin(t,h,h+u),d.addUpdateRange(t,u),d.needsUpdate=!0,c.indexStart=t}t+=c.reservedIndexCount}if(c.vertexStart!==e){let{vertexStart:h,reservedVertexCount:f}=c,u=s.attributes;for(let d in u){let p=u[d],{array:x,itemSize:m}=p;x.copyWithin(e*m,h*m,(h+f)*m),p.addUpdateRange(e*m,f*m),p.needsUpdate=!0}c.vertexStart=e}e+=c.reservedVertexCount,c.start=s.index?c.indexStart:c.vertexStart}}return this._nextIndexStart=t,this._nextVertexStart=e,this._visibilityChanged=!0,this}getBoundingBoxAt(e,t){if(e>=this._geometryCount)return null;let n=this.geometry,i=this._geometryInfo[e];if(i.boundingBox===null){let s=new Kt,a=n.index,o=n.attributes.position;for(let l=i.start,c=i.start+i.count;l<c;l++){let h=l;a&&(h=a.getX(h)),s.expandByPoint(hd.fromBufferAttribute(o,h))}i.boundingBox=s}return t.copy(i.boundingBox),t}getBoundingSphereAt(e,t){if(e>=this._geometryCount)return null;let n=this.geometry,i=this._geometryInfo[e];if(i.boundingSphere===null){let s=new Yt;this.getBoundingBoxAt(e,ch),ch.getCenter(s.center);let a=n.index,o=n.attributes.position,l=0;for(let c=i.start,h=i.start+i.count;c<h;c++){let f=c;a&&(f=a.getX(f)),hd.fromBufferAttribute(o,f),l=Math.max(l,s.center.distanceToSquared(hd))}s.radius=Math.sqrt(l),i.boundingSphere=s}return t.copy(i.boundingSphere),t}setMatrixAt(e,t){this.validateInstanceId(e);let n=this._matricesTexture,i=this._matricesTexture.image.data;return t.toArray(i,e*16),n.needsUpdate=!0,this}getMatrixAt(e,t){return this.validateInstanceId(e),t.fromArray(this._matricesTexture.image.data,e*16)}setColorAt(e,t){return this.validateInstanceId(e),this._colorsTexture===null&&this._initColorsTexture(),t.toArray(this._colorsTexture.image.data,e*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(e,t){return this.validateInstanceId(e),this._colorsTexture===null?t.isVector4?t.set(1,1,1,1):t.setRGB(1,1,1):t.fromArray(this._colorsTexture.image.data,e*4)}setVisibleAt(e,t){return this.validateInstanceId(e),this._instanceInfo[e].visible===t?this:(this._instanceInfo[e].visible=t,this._visibilityChanged=!0,this)}getVisibleAt(e){return this.validateInstanceId(e),this._instanceInfo[e].visible}setGeometryIdAt(e,t){return this.validateInstanceId(e),this.validateGeometryId(t),this._instanceInfo[e].geometryIndex=t,this._visibilityChanged=!0,this}getGeometryIdAt(e){return this.validateInstanceId(e),this._instanceInfo[e].geometryIndex}getGeometryRangeAt(e,t={}){this.validateGeometryId(e);let n=this._geometryInfo[e];return t.vertexStart=n.vertexStart,t.vertexCount=n.vertexCount,t.reservedVertexCount=n.reservedVertexCount,t.indexStart=n.indexStart,t.indexCount=n.indexCount,t.reservedIndexCount=n.reservedIndexCount,t.start=n.start,t.count=n.count,t}setInstanceCount(e){let t=this._availableInstanceIds,n=this._instanceInfo;for(t.sort(cd);t[t.length-1]===n.length-1;)n.pop(),t.pop();if(e<n.length)throw new Error(`THREE.BatchedMesh: Instance ids outside the range ${e} are being used. Cannot shrink instance count.`);let i=new Int32Array(e),s=new Int32Array(e);Mi(this._multiDrawCounts,i),Mi(this._multiDrawStarts,s),this._multiDrawCounts=i,this._multiDrawStarts=s;let a=new Int32Array(e),o=new Int32Array(e),l=new Int32Array(e);Mi(this._mergedDrawCounts,a),Mi(this._mergedDrawStarts,o),Mi(this._mergedDrawInstanceCounts,l),this._mergedDrawCounts=a,this._mergedDrawStarts=o,this._mergedDrawInstanceCounts=l,this._maxInstanceCount=e;let c=this._indirectTexture,h=this._matricesTexture,f=this._colorsTexture;c.dispose(),this._initIndirectTexture(),Mi(c.image.data,this._indirectTexture.image.data),h.dispose(),this._initMatricesTexture(),Mi(h.image.data,this._matricesTexture.image.data),f&&(f.dispose(),this._initColorsTexture(),Mi(f.image.data,this._colorsTexture.image.data)),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null)}setGeometrySize(e,t){let n=[...this._geometryInfo].filter(o=>o.active);if(Math.max(...n.map(o=>o.vertexStart+o.reservedVertexCount))>e)throw new Error(`THREE.BatchedMesh: Geometry vertex values are being used outside the range ${e}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...n.map(l=>l.indexStart+l.reservedIndexCount))>t)throw new Error(`THREE.BatchedMesh: Geometry index values are being used outside the range ${t}. Cannot shrink further.`);let s=this.geometry;s.dispose(),this._maxVertexCount=e,this._maxIndexCount=t,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new et,this._initializeGeometry(s));let a=this.geometry;s.index&&Mi(s.index.array,a.index.array);for(let o in s.attributes)Mi(s.attributes[o].array,a.attributes[o].array);this._visibilityChanged=!0}raycast(e,t){let n=this._instanceInfo,i=this._geometryInfo,s=this.matrixWorld,a=this.geometry;xn.material=this.material,xn.geometry.index=a.index,xn.geometry.attributes=a.attributes,xn.geometry.boundingBox===null&&(xn.geometry.boundingBox=new Kt),xn.geometry.boundingSphere===null&&(xn.geometry.boundingSphere=new Yt);for(let o=0,l=n.length;o<l;o++){if(!n[o].visible||!n[o].active)continue;let c=n[o].geometryIndex,h=i[c];xn.geometry.setDrawRange(h.start,h.count),this.getMatrixAt(o,xn.matrixWorld).premultiply(s),this.getBoundingBoxAt(c,xn.geometry.boundingBox),this.getBoundingSphereAt(c,xn.geometry.boundingSphere),xn.raycast(e,hh);for(let f=0,u=hh.length;f<u;f++){let d=hh[f];d.object=this,d.batchId=o,t.push(d)}hh.length=0}xn.material=null,xn.geometry.index=null,xn.geometry.attributes={},xn.geometry.setDrawRange(0,1/0)}copy(e){return super.copy(e),this.geometry=e.geometry.clone(),this.perObjectFrustumCulled=e.perObjectFrustumCulled,this.sortObjects=e.sortObjects,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this._geometryInfo=e._geometryInfo.map(t=>({...t,boundingBox:t.boundingBox!==null?t.boundingBox.clone():null,boundingSphere:t.boundingSphere!==null?t.boundingSphere.clone():null})),this._instanceInfo=e._instanceInfo.map(t=>({...t})),this._availableInstanceIds=e._availableInstanceIds.slice(),this._availableGeometryIds=e._availableGeometryIds.slice(),this._nextIndexStart=e._nextIndexStart,this._nextVertexStart=e._nextVertexStart,this._geometryCount=e._geometryCount,this._maxInstanceCount=e._maxInstanceCount,this._maxVertexCount=e._maxVertexCount,this._maxIndexCount=e._maxIndexCount,this._geometryInitialized=e._geometryInitialized,this._multiDrawCounts=e._multiDrawCounts.slice(),this._multiDrawStarts=e._multiDrawStarts.slice(),this._multiDrawBytesPerElement=e._multiDrawBytesPerElement,this._mergedDrawCounts=e._mergedDrawCounts.slice(),this._mergedDrawStarts=e._mergedDrawStarts.slice(),this._mergedDrawInstanceCounts=e._mergedDrawInstanceCounts.slice(),this._indirectTexture=e._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=e._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),e._colorsTexture!==null?(this._colorsTexture=e._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()):this._colorsTexture=null,this}dispose(){super.dispose(),this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null)}_updateDrawParameters(e,t,n,i="multiDraw"){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let s=t.getIndex(),a=s===null?1:s.array.BYTES_PER_ELEMENT,o=1;n.wireframe&&(o=2,a=t.attributes.position.count>65535?4:2);let l=this._instanceInfo,c=this._multiDrawStarts,h=this._multiDrawCounts,f=this._mergedDrawStarts,u=this._mergedDrawCounts,d=this._mergedDrawInstanceCounts,p=this._geometryInfo,x=this.perObjectFrustumCulled,m=this._indirectTexture,g=m.image.data,v=e.isArrayCamera?wv:bv;x&&(e.isArrayCamera?v.setFromArrayCamera(e):(Pn.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse).multiply(this.matrixWorld),v.setFromProjectionMatrix(Pn,e.coordinateSystem,e.reversedDepth)));let S=0,y=0;if(this.sortObjects){Pn.copy(this.matrixWorld).invert(),v0.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Pn),y0.set(0,0,-1).transformDirection(e.matrixWorld).transformDirection(Pn);for(let _=0,M=l.length;_<M;_++)if(l[_].visible&&l[_].active){let w=l[_].geometryIndex;this.getMatrixAt(_,Pn),this.getBoundingSphereAt(w,Wr).applyMatrix4(Pn);let E=!1;if(x&&(E=!v.intersectsSphere(Wr)),!E){let A=p[w],I=Tv.subVectors(Wr.center,v0).dot(y0);ud.push(A.start,A.count,I,_)}}let T=ud.list,b=this.customSort;b===null?T.sort(n.transparent?Mv:yv):b.call(this,T,e);for(let _=0,M=T.length;_<M;_++){let w=T[_],E=w.start*a*o,A=w.count*o;i==="merged"?y>0&&f[y-1]===E&&u[y-1]===A?d[y-1]++:(f[y]=E,u[y]=A,d[y]=1,y++):(c[S]=E,h[S]=A),g[S]=w.index,S++}ud.reset()}else for(let T=0,b=l.length;T<b;T++)if(l[T].visible&&l[T].active){let _=l[T].geometryIndex,M=!1;if(x&&(this.getMatrixAt(T,Pn),this.getBoundingSphereAt(_,Wr).applyMatrix4(Pn),M=!v.intersectsSphere(Wr)),!M){let w=p[_],E=w.start*a*o,A=w.count*o;i==="merged"?y>0&&f[y-1]===E&&u[y-1]===A?d[y-1]++:(f[y]=E,u[y]=A,d[y]=1,y++):(c[S]=E,h[S]=A),g[S]=T,S++}}m.needsUpdate=!0,this._multiDrawCount=S,this._mergedDrawCount=y,this._multiDrawBytesPerElement=a,this._visibilityChanged=!1}onBeforeRender(e,t,n,i,s){e.isWebGPURenderer===!0?(this._visibilityChanged||this.perObjectFrustumCulled||this.sortObjects)&&(this._indirectTexture.needsUpdate=!0):this._updateDrawParameters(n,i,s)}onBeforeShadow(e,t,n,i,s,a){e.isWebGPURenderer!==!0&&this._updateDrawParameters(i,s,a)}},sn=class extends Zt{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Oe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Gh=new D,Vh=new D,M0=new $e,xo=new Ji,uh=new Yt,fd=new D,S0=new D,mi=class extends _t{constructor(e=new et,t=new sn){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,s=t.count;i<s;i++)Gh.fromBufferAttribute(t,i-1),Vh.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Gh.distanceTo(Vh);e.setAttribute("lineDistance",new Be(n,1))}else De("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),uh.copy(n.boundingSphere),uh.applyMatrix4(i),uh.radius+=s,e.ray.intersectsSphere(uh)===!1)return;M0.copy(i).invert(),xo.copy(e.ray).applyMatrix4(M0);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let d=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let x=d,m=p-1;x<m;x+=c){let g=h.getX(x),v=h.getX(x+1),S=fh(this,e,xo,l,g,v,x);S&&t.push(S)}if(this.isLineLoop){let x=h.getX(p-1),m=h.getX(d),g=fh(this,e,xo,l,x,m,p-1);g&&t.push(g)}}else{let d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let x=d,m=p-1;x<m;x+=c){let g=fh(this,e,xo,l,x,x+1,x);g&&t.push(g)}if(this.isLineLoop){let x=fh(this,e,xo,l,p-1,d,p-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function fh(r,e,t,n,i,s,a){let o=r.geometry.attributes.position;if(Gh.fromBufferAttribute(o,i),Vh.fromBufferAttribute(o,s),t.distanceSqToSegment(Gh,Vh,fd,S0)>n)return;fd.applyMatrix4(r.matrixWorld);let c=e.ray.origin.distanceTo(fd);if(!(c<e.near||c>e.far))return{distance:c,point:S0.clone().applyMatrix4(r.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:r}}var b0=new D,w0=new D,Vn=class extends mi{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,s=t.count;i<s;i+=2)b0.fromBufferAttribute(t,i),w0.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+b0.distanceTo(w0);e.setAttribute("lineDistance",new Be(n,1))}else De("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ho=class extends mi{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},pa=class extends Zt{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Oe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},T0=new $e,Td=new Ji,dh=new Yt,ph=new D,Wo=class extends _t{constructor(e=new et,t=new pa){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),dh.copy(n.boundingSphere),dh.applyMatrix4(i),dh.radius+=s,e.ray.intersectsSphere(dh)===!1)return;T0.copy(i).invert(),Td.copy(e.ray).applyMatrix4(T0);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let p=u,x=d;p<x;p++){let m=c.getX(p);ph.fromBufferAttribute(f,m),A0(ph,m,l,i,e,t,this)}}else{let u=Math.max(0,a.start),d=Math.min(f.count,a.start+a.count);for(let p=u,x=d;p<x;p++)ph.fromBufferAttribute(f,p),A0(ph,p,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function A0(r,e,t,n,i,s,a){let o=Td.distanceSqToPoint(r);if(o<t){let l=new D;Td.closestPointToPoint(r,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Xo=class extends kt{constructor(e,t,n,i,s=Dt,a=Dt,o,l,c){super(e,t,n,i,s,a,o,l,c),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;let h=this;function f(){h.needsUpdate=!0,h._requestVideoFrameCallbackId=e.requestVideoFrameCallback(f)}"requestVideoFrameCallback"in e&&(this._requestVideoFrameCallbackId=e.requestVideoFrameCallback(f))}clone(){return new this.constructor(this.image).copy(this)}update(){let e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&(this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),this._requestVideoFrameCallbackId=0),super.dispose()}},Hh=class extends Xo{constructor(e,t,n,i,s,a,o,l){super({},e,t,n,i,s,a,o,l),this.isVideoFrameTexture=!0}update(){}clone(){return new this.constructor().copy(this)}setFrame(e){this.image=e,this.needsUpdate=!0}},Wh=class extends kt{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=zt,this.minFilter=zt,this.generateMipmaps=!1,this.needsUpdate=!0}copy(e){return super.copy(e),this.source=new Gn(Object.assign({},e.image)),this}},ss=class extends kt{constructor(e=[],t,n,i,s,a,o,l,c,h,f,u){super(null,a,o,l,c,h,i,s,f,u),this.isCompressedTexture=!0,this.image={width:t,height:n},this.mipmaps=e,this.flipY=!1,this.generateMipmaps=!1}},Xh=class extends ss{constructor(e,t,n,i,s,a){super(e,t,n,s,a),this.isCompressedArrayTexture=!0,this.image.depth=i,this.wrapR=An,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},qh=class extends ss{constructor(e,t,n){super(void 0,e[0].width,e[0].height,t,n,Ii),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=e}},_r=class extends kt{constructor(e=[],t=Ii,n,i,s,a,o,l,c,h){super(e,t,n,i,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Yh=class extends kt{constructor(e,t,n,i,s,a,o,l,c){super(e,t,n,i,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Zh=class extends kt{constructor(e,t,n,i,s,a,o,l,c){super(e,t,n,i,s,a,o,l,c),this.isHTMLTexture=!0,this.generateMipmaps=!1,this.needsUpdate=!0;let h=e?e.parentNode:null;h!==null&&"requestPaint"in h&&(h.onpaint=()=>{this.needsUpdate=!0},h.requestPaint())}dispose(){let e=this.image?this.image.parentNode:null;e!==null&&"onpaint"in e&&(e.onpaint=null),super.dispose()}},Ei=class extends kt{constructor(e,t,n=Hn,i,s,a,o=zt,l=zt,c,h=wi,f=1){if(h!==wi&&h!==Pi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:f};super(u,i,s,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Gn(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ma=class extends Ei{constructor(e,t=Hn,n=Ii,i,s,a=zt,o=zt,l,c=wi){let h={width:e,height:e,depth:1},f=[h,h,h,h,h,h];super(e,e,t,n,i,s,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ga=class extends kt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Qn=class r extends et{constructor(e=1,t=1,n=1,i=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:a};let o=this;i=Math.floor(i),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],h=[],f=[],u=0,d=0;p("z","y","x",-1,-1,n,t,e,a,s,0),p("z","y","x",1,-1,n,t,-e,a,s,1),p("x","z","y",1,1,e,n,t,i,a,2),p("x","z","y",1,-1,e,n,-t,i,a,3),p("x","y","z",1,-1,e,t,n,i,s,4),p("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new Be(c,3)),this.setAttribute("normal",new Be(h,3)),this.setAttribute("uv",new Be(f,2));function p(x,m,g,v,S,y,T,b,_,M,w){let E=y/_,A=T/M,I=y/2,F=T/2,P=b/2,V=_+1,Q=M+1,N=0,Y=0,B=new D;for(let K=0;K<Q;K++){let k=K*A-F;for(let ie=0;ie<V;ie++){let ue=ie*E-I;B[x]=ue*v,B[m]=k*S,B[g]=P,c.push(B.x,B.y,B.z),B[x]=0,B[m]=0,B[g]=b>0?1:-1,h.push(B.x,B.y,B.z),f.push(ie/_),f.push(1-K/M),N+=1}}for(let K=0;K<M;K++)for(let k=0;k<_;k++){let ie=u+k+V*K,ue=u+k+V*(K+1),J=u+(k+1)+V*(K+1),O=u+(k+1)+V*K;l.push(ie,ue,O),l.push(ue,J,O),Y+=6}o.addGroup(d,Y,w),d+=Y,u+=N}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},qo=class r extends et{constructor(e=1,t=1,n=4,i=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:i,heightSegments:s},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),s=Math.max(1,Math.floor(s));let a=[],o=[],l=[],c=[],h=t/2,f=Math.PI/2*e,u=t,d=2*f+u,p=n*2+s,x=i+1,m=new D,g=new D;for(let v=0;v<=p;v++){let S=0,y=0,T=0,b=0;if(v<=n){let w=v/n,E=w*Math.PI/2;y=-h-e*Math.cos(E),T=e*Math.sin(E),b=-e*Math.cos(E),S=w*f}else if(v<=n+s){let w=(v-n)/s;y=-h+w*t,T=e,b=0,S=f+w*u}else{let w=(v-n-s)/n,E=w*Math.PI/2;y=h+e*Math.sin(E),T=e*Math.cos(E),b=e*Math.sin(E),S=f+u+w*f}let _=Math.max(0,Math.min(1,S/d)),M=0;v===0?M=.5/i:v===p&&(M=-.5/i);for(let w=0;w<=i;w++){let E=w/i,A=E*Math.PI*2,I=Math.sin(A),F=Math.cos(A);g.x=-T*F,g.y=y,g.z=T*I,o.push(g.x,g.y,g.z),m.set(-T*F,b,T*I),m.normalize(),l.push(m.x,m.y,m.z),c.push(E+M,_)}if(v>0){let w=(v-1)*x;for(let E=0;E<i;E++){let A=w+E,I=w+E+1,F=v*x+E,P=v*x+E+1;a.push(A,I,F),a.push(I,P,F)}}}this.setIndex(a),this.setAttribute("position",new Be(o,3)),this.setAttribute("normal",new Be(l,3)),this.setAttribute("uv",new Be(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},as=class r extends et{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let s=[],a=[],o=[],l=[],c=new D,h=new me;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=t;f++,u+=3){let d=n+f/t*i;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/e+1)/2,h.y=(a[u+1]/e+1)/2,l.push(h.x,h.y)}for(let f=1;f<=t;f++)s.push(f,f+1,0);this.setIndex(s),this.setAttribute("position",new Be(a,3)),this.setAttribute("normal",new Be(o,3)),this.setAttribute("uv",new Be(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.segments,e.thetaStart,e.thetaLength)}},vr=class r extends et{constructor(e=1,t=1,n=1,i=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),s=Math.floor(s);let h=[],f=[],u=[],d=[],p=0,x=[],m=n/2,g=0;v(),a===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new Be(f,3)),this.setAttribute("normal",new Be(u,3)),this.setAttribute("uv",new Be(d,2));function v(){let y=new D,T=new D,b=0,_=(t-e)/n;for(let M=0;M<=s;M++){let w=[],E=M/s,A=E*(t-e)+e;for(let I=0;I<=i;I++){let F=I/i,P=F*l+o,V=Math.sin(P),Q=Math.cos(P);T.x=A*V,T.y=-E*n+m,T.z=A*Q,f.push(T.x,T.y,T.z),y.set(V,_,Q).normalize(),u.push(y.x,y.y,y.z),d.push(F,1-E),w.push(p++)}x.push(w)}for(let M=0;M<i;M++)for(let w=0;w<s;w++){let E=x[w][M],A=x[w+1][M],I=x[w+1][M+1],F=x[w][M+1];(e>0||w!==0)&&(h.push(E,A,F),b+=3),(t>0||w!==s-1)&&(h.push(A,I,F),b+=3)}c.addGroup(g,b,0),g+=b}function S(y){let T=p,b=new me,_=new D,M=0,w=y===!0?e:t,E=y===!0?1:-1;for(let I=1;I<=i;I++)f.push(0,m*E,0),u.push(0,E,0),d.push(.5,.5),p++;let A=p;for(let I=0;I<=i;I++){let P=I/i*l+o,V=Math.cos(P),Q=Math.sin(P);_.x=w*Q,_.y=m*E,_.z=w*V,f.push(_.x,_.y,_.z),u.push(0,E,0),b.x=V*.5+.5,b.y=Q*.5*E+.5,d.push(b.x,b.y),p++}for(let I=0;I<i;I++){let F=T+I,P=A+I;y===!0?h.push(P,P+1,F):h.push(P+1,P,F),M+=3}c.addGroup(g,M,y===!0?1:2),g+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},yr=class r extends vr{constructor(e=1,t=1,n=32,i=1,s=!1,a=0,o=Math.PI*2){super(0,e,t,n,i,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new r(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ki=class r extends et{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let s=[],a=[];o(i),c(n),h(),this.setAttribute("position",new Be(s,3)),this.setAttribute("normal",new Be(s.slice(),3)),this.setAttribute("uv",new Be(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let S=new D,y=new D,T=new D;for(let b=0;b<t.length;b+=3)d(t[b+0],S),d(t[b+1],y),d(t[b+2],T),l(S,y,T,v)}function l(v,S,y,T){let b=T+1,_=[];for(let M=0;M<=b;M++){_[M]=[];let w=v.clone().lerp(y,M/b),E=S.clone().lerp(y,M/b),A=b-M;for(let I=0;I<=A;I++)I===0&&M===b?_[M][I]=w:_[M][I]=w.clone().lerp(E,I/A)}for(let M=0;M<b;M++)for(let w=0;w<2*(b-M)-1;w++){let E=Math.floor(w/2);w%2===0?(u(_[M][E+1]),u(_[M+1][E]),u(_[M][E])):(u(_[M][E+1]),u(_[M+1][E+1]),u(_[M+1][E]))}}function c(v){let S=new D;for(let y=0;y<s.length;y+=3)S.x=s[y+0],S.y=s[y+1],S.z=s[y+2],S.normalize().multiplyScalar(v),s[y+0]=S.x,s[y+1]=S.y,s[y+2]=S.z}function h(){let v=new D;for(let S=0;S<s.length;S+=3){v.x=s[S+0],v.y=s[S+1],v.z=s[S+2];let y=m(v)/2/Math.PI+.5,T=g(v)/Math.PI+.5;a.push(y,1-T)}p(),f()}function f(){for(let v=0;v<a.length;v+=6){let S=a[v+0],y=a[v+2],T=a[v+4],b=Math.max(S,y,T),_=Math.min(S,y,T);b>.9&&_<.1&&(S<.2&&(a[v+0]+=1),y<.2&&(a[v+2]+=1),T<.2&&(a[v+4]+=1))}}function u(v){s.push(v.x,v.y,v.z)}function d(v,S){let y=v*3;S.x=e[y+0],S.y=e[y+1],S.z=e[y+2]}function p(){let v=new D,S=new D,y=new D,T=new D,b=new me,_=new me,M=new me;for(let w=0,E=0;w<s.length;w+=9,E+=6){v.set(s[w+0],s[w+1],s[w+2]),S.set(s[w+3],s[w+4],s[w+5]),y.set(s[w+6],s[w+7],s[w+8]),b.set(a[E+0],a[E+1]),_.set(a[E+2],a[E+3]),M.set(a[E+4],a[E+5]),T.copy(v).add(S).add(y).divideScalar(3);let A=m(T);x(b,E+0,v,A),x(_,E+2,S,A),x(M,E+4,y,A)}}function x(v,S,y,T){T<0&&v.x===1&&(a[S]=v.x-1),y.x===0&&y.z===0&&(a[S]=T/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function g(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.vertices,e.indices,e.radius,e.detail)}},Yo=class r extends Ki{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},mh=new D,gh=new D,dd=new D,xh=new fi,Zo=class extends et{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let i=Math.pow(10,4),s=Math.cos(jr*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],f=new Array(3),u=new Map,d=[];for(let p=0;p<l;p+=3){a?(c[0]=a.getX(p),c[1]=a.getX(p+1),c[2]=a.getX(p+2)):(c[0]=p,c[1]=p+1,c[2]=p+2);let{a:x,b:m,c:g}=xh;if(x.fromBufferAttribute(o,c[0]),m.fromBufferAttribute(o,c[1]),g.fromBufferAttribute(o,c[2]),xh.getNormal(dd),f[0]=`${Math.round(x.x*i)},${Math.round(x.y*i)},${Math.round(x.z*i)}`,f[1]=`${Math.round(m.x*i)},${Math.round(m.y*i)},${Math.round(m.z*i)}`,f[2]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,!(f[0]===f[1]||f[1]===f[2]||f[2]===f[0]))for(let v=0;v<3;v++){let S=(v+1)%3,y=f[v],T=f[S],b=xh[h[v]],_=xh[h[S]],M=`${y}_${T}`,w=`${T}_${y}`,E=u.get(w);E?(dd.dot(E.normal)<=s&&(d.push(b.x,b.y,b.z),d.push(_.x,_.y,_.z)),u.set(w,null)):u.has(M)||u.set(M,{index0:c[v],index1:c[S],normal:dd.clone()})}}for(let p of u.values())if(p){let{index0:x,index1:m}=p;mh.fromBufferAttribute(o,x),gh.fromBufferAttribute(o,m),d.push(mh.x,mh.y,mh.z),d.push(gh.x,gh.y,gh.z)}this.setAttribute("position",new Be(d,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Un=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){De("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,s=n.length,a;t?a=t:a=e*n[s-1];let o=0,l=s-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(s-1);let h=n[i],u=n[i+1]-h,d=(a-h)/u;return(i+d)/(s-1)}getTangent(e,t){let i=e-1e-4,s=e+1e-4;i<0&&(i=0),s>1&&(s=1);let a=this.getPoint(i),o=this.getPoint(s),l=t||(a.isVector2?new me:new D);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new D,i=[],s=[],a=[],o=new D,l=new $e;for(let d=0;d<=e;d++){let p=d/e;i[d]=this.getTangentAt(p,new D)}s[0]=new D,a[0]=new D;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),f=Math.abs(i[0].y),u=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],o),a[0].crossVectors(i[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(i[d-1],i[d]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(Je(i[d-1].dot(i[d]),-1,1));s[d].applyMatrix4(l.makeRotationAxis(o,p))}a[d].crossVectors(i[d],s[d])}if(t===!0){let d=Math.acos(Je(s[0].dot(s[e]),-1,1));d/=e,i[0].dot(o.crossVectors(s[0],s[e]))>0&&(d=-d);for(let p=1;p<=e;p++)s[p].applyMatrix4(l.makeRotationAxis(i[p],d*p)),a[p].crossVectors(i[p],s[p])}return{tangents:i,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},os=class extends Un{constructor(e=0,t=0,n=1,i=1,s=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new me){let n=t,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(a?s=0:s=i),this.aClockwise===!0&&!a&&(s===i?s=-i:s=s-i);let o=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*h-d*f+this.aX,c=u*f+d*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Jo=class extends os{constructor(e,t,n,i,s,a){super(e,t,n,n,i,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Tp(){let r=0,e=0,t=0,n=0;function i(s,a,o,l){r=s,e=o,t=-3*s+3*a-2*o-l,n=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){i(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,h,f){let u=(a-s)/c-(o-s)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+f)+(l-o)/f;u*=h,d*=h,i(a,o,u,d)},calc:function(s){let a=s*s,o=a*s;return r+e*s+t*a+n*o}}}var E0=new D,C0=new D,pd=new Tp,md=new Tp,gd=new Tp,Ko=class extends Un{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new D){let n=t,i=this.points,s=i.length,a=(s-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,h;this.closed||o>0?c=i[(o-1)%s]:(C0.subVectors(i[0],i[1]).add(i[0]),c=C0);let f=i[o%s],u=i[(o+1)%s];if(this.closed||o+2<s?h=i[(o+2)%s]:(E0.subVectors(i[s-1],i[s-2]).add(i[s-1]),h=E0),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(f),d),x=Math.pow(f.distanceToSquared(u),d),m=Math.pow(u.distanceToSquared(h),d);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),pd.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,p,x,m),md.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,p,x,m),gd.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,p,x,m)}else this.curveType==="catmullrom"&&(pd.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),md.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),gd.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set(pd.calc(l),md.calc(l),gd.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new D().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function R0(r,e,t,n,i){let s=(n-e)*.5,a=(i-t)*.5,o=r*r,l=r*o;return(2*t-2*n+s+a)*l+(-3*t+3*n-2*s-a)*o+s*r+t}function Ev(r,e){let t=1-r;return t*t*e}function Cv(r,e){return 2*(1-r)*r*e}function Rv(r,e){return r*r*e}function bo(r,e,t,n){return Ev(r,e)+Cv(r,t)+Rv(r,n)}function Iv(r,e){let t=1-r;return t*t*t*e}function Pv(r,e){let t=1-r;return 3*t*t*r*e}function Lv(r,e){return 3*(1-r)*r*r*e}function Dv(r,e){return r*r*r*e}function wo(r,e,t,n,i){return Iv(r,e)+Pv(r,t)+Lv(r,n)+Dv(r,i)}var xa=class extends Un{constructor(e=new me,t=new me,n=new me,i=new me){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new me){let n=t,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(wo(e,i.x,s.x,a.x,o.x),wo(e,i.y,s.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},$o=class extends Un{constructor(e=new D,t=new D,n=new D,i=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new D){let n=t,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(wo(e,i.x,s.x,a.x,o.x),wo(e,i.y,s.y,a.y,o.y),wo(e,i.z,s.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},_a=class extends Un{constructor(e=new me,t=new me){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new me){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new me){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},jo=class extends Un{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},va=class extends Un{constructor(e=new me,t=new me,n=new me){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new me){let n=t,i=this.v0,s=this.v1,a=this.v2;return n.set(bo(e,i.x,s.x,a.x),bo(e,i.y,s.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ya=class extends Un{constructor(e=new D,t=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new D){let n=t,i=this.v0,s=this.v1,a=this.v2;return n.set(bo(e,i.x,s.x,a.x),bo(e,i.y,s.y,a.y),bo(e,i.z,s.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ma=class extends Un{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new me){let n=t,i=this.points,s=(i.length-1)*e,a=Math.floor(s),o=s-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],f=i[a>i.length-3?i.length-1:a+2];return n.set(R0(o,l.x,c.x,h.x,f.x),R0(o,l.y,c.y,h.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new me().fromArray(i))}return this}},Jh=Object.freeze({__proto__:null,ArcCurve:Jo,CatmullRomCurve3:Ko,CubicBezierCurve:xa,CubicBezierCurve3:$o,EllipseCurve:os,LineCurve:_a,LineCurve3:jo,QuadraticBezierCurve:va,QuadraticBezierCurve3:ya,SplineCurve:Ma}),Qo=class extends Un{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Jh[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),s=0;for(;s<i.length;){if(i[s]>=n){let a=i[s]-n,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,s=this.curves;i<s.length;i++){let a=s[i],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new Jh[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},Mr=class extends Qo{constructor(e){super(),this.type="Path",this.currentPoint=new me,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new _a(this.currentPoint.clone(),new me(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let s=new va(this.currentPoint.clone(),new me(e,t),new me(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,s,a){let o=new xa(this.currentPoint.clone(),new me(e,t),new me(n,i),new me(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Ma(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,s,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,i,s,a),this}absarc(e,t,n,i,s,a){return this.absellipse(e,t,n,n,i,s,a),this}ellipse(e,t,n,i,s,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,i,s,a,o,l),this}absellipse(e,t,n,i,s,a,o,l){let c=new os(e,t,n,i,s,a,o,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Sr=class extends Mr{constructor(e){super(e),this.uuid=ii(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new Mr().fromJSON(i))}return this}};function Nv(r,e,t=2){let n=e&&e.length,i=n?e[0]*t:r.length,s=ix(r,0,i,t,!0),a=[];if(!s||s.next===s.prev)return a;let o,l,c;if(n&&(s=zv(r,e,s,t)),r.length>80*t){o=r[0],l=r[1];let h=o,f=l;for(let u=t;u<i;u+=t){let d=r[u],p=r[u+1];d<o&&(o=d),p<l&&(l=p),d>h&&(h=d),p>f&&(f=p)}c=Math.max(h-o,f-l),c=c!==0?32767/c:0}return el(s,a,t,o,l,c,0),a}function ix(r,e,t,n,i){let s;if(i===Kv(r,e,t,n)>0)for(let a=e;a<t;a+=n)s=I0(a/n|0,r[a],r[a+1],s);else for(let a=t-n;a>=e;a-=n)s=I0(a/n|0,r[a],r[a+1],s);return s&&Sa(s,s.next)&&(nl(s),s=s.next),s}function ls(r,e){if(!r)return r;e||(e=r);let t=r,n;do if(n=!1,!t.steiner&&(Sa(t,t.next)||Ft(t.prev,t,t.next)===0)){if(nl(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function el(r,e,t,n,i,s,a){if(!r)return;!a&&s&&Wv(r,n,i,s);let o=r;for(;r.prev!==r.next;){let l=r.prev,c=r.next;if(s?Fv(r,n,i,s):Uv(r)){e.push(l.i,r.i,c.i),nl(r),r=c.next,o=c.next;continue}if(r=c,r===o){a?a===1?(r=Ov(ls(r),e),el(r,e,t,n,i,s,2)):a===2&&Bv(r,e,t,n,i,s):el(ls(r),e,t,n,i,s,1);break}}}function Uv(r){let e=r.prev,t=r,n=r.next;if(Ft(e,t,n)>=0)return!1;let i=e.x,s=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(i,s,a),f=Math.min(o,l,c),u=Math.max(i,s,a),d=Math.max(o,l,c),p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=u&&p.y>=f&&p.y<=d&&vo(i,o,s,l,a,c,p.x,p.y)&&Ft(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Fv(r,e,t,n){let i=r.prev,s=r,a=r.next;if(Ft(i,s,a)>=0)return!1;let o=i.x,l=s.x,c=a.x,h=i.y,f=s.y,u=a.y,d=Math.min(o,l,c),p=Math.min(h,f,u),x=Math.max(o,l,c),m=Math.max(h,f,u),g=Ad(d,p,e,t,n),v=Ad(x,m,e,t,n),S=r.prevZ,y=r.nextZ;for(;S&&S.z>=g&&y&&y.z<=v;){if(S.x>=d&&S.x<=x&&S.y>=p&&S.y<=m&&S!==i&&S!==a&&vo(o,h,l,f,c,u,S.x,S.y)&&Ft(S.prev,S,S.next)>=0||(S=S.prevZ,y.x>=d&&y.x<=x&&y.y>=p&&y.y<=m&&y!==i&&y!==a&&vo(o,h,l,f,c,u,y.x,y.y)&&Ft(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;S&&S.z>=g;){if(S.x>=d&&S.x<=x&&S.y>=p&&S.y<=m&&S!==i&&S!==a&&vo(o,h,l,f,c,u,S.x,S.y)&&Ft(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;y&&y.z<=v;){if(y.x>=d&&y.x<=x&&y.y>=p&&y.y<=m&&y!==i&&y!==a&&vo(o,h,l,f,c,u,y.x,y.y)&&Ft(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Ov(r,e){let t=r;do{let n=t.prev,i=t.next.next;!Sa(n,i)&&sx(n,t,t.next,i)&&tl(n,i)&&tl(i,n)&&(e.push(n.i,t.i,i.i),nl(t),nl(t.next),t=r=i),t=t.next}while(t!==r);return ls(t)}function Bv(r,e,t,n,i,s){let a=r;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Yv(a,o)){let l=ax(a,o);a=ls(a,a.next),l=ls(l,l.next),el(a,e,t,n,i,s,0),el(l,e,t,n,i,s,0);return}o=o.next}a=a.next}while(a!==r)}function zv(r,e,t,n){let i=[];for(let s=0,a=e.length;s<a;s++){let o=e[s]*n,l=s<a-1?e[s+1]*n:r.length,c=ix(r,o,l,n,!1);c===c.next&&(c.steiner=!0),i.push(qv(c))}i.sort(kv);for(let s=0;s<i.length;s++)t=Gv(i[s],t);return t}function kv(r,e){let t=r.x-e.x;if(t===0&&(t=r.y-e.y,t===0)){let n=(r.next.y-r.y)/(r.next.x-r.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function Gv(r,e){let t=Vv(r,e);if(!t)return e;let n=ax(t,r);return ls(n,n.next),ls(t,t.next)}function Vv(r,e){let t=e,n=r.x,i=r.y,s=-1/0,a;if(Sa(r,t))return t;do{if(Sa(r,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){let f=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>s&&(s=f,a=t.x<t.next.x?t:t.next,f===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&rx(i<c?n:s,i,l,c,i<c?s:n,i,t.x,t.y)){let f=Math.abs(i-t.y)/(n-t.x);tl(t,r)&&(f<h||f===h&&(t.x>a.x||t.x===a.x&&Hv(a,t)))&&(a=t,h=f)}t=t.next}while(t!==o);return a}function Hv(r,e){return Ft(r.prev,r,e.prev)<0&&Ft(e.next,r,r.next)<0}function Wv(r,e,t,n){let i=r;do i.z===0&&(i.z=Ad(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==r);i.prevZ.nextZ=null,i.prevZ=null,Xv(i)}function Xv(r){let e,t=1;do{let n=r,i;r=null;let s=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(i=n,n=n.nextZ,o--):(i=a,a=a.nextZ,l--),s?s.nextZ=i:r=i,i.prevZ=s,s=i;n=a}s.nextZ=null,t*=2}while(e>1);return r}function Ad(r,e,t,n,i){return r=(r-t)*i|0,e=(e-n)*i|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,r|e<<1}function qv(r){let e=r,t=r;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==r);return t}function rx(r,e,t,n,i,s,a,o){return(i-a)*(e-o)>=(r-a)*(s-o)&&(r-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(i-a)*(n-o)}function vo(r,e,t,n,i,s,a,o){return!(r===a&&e===o)&&rx(r,e,t,n,i,s,a,o)}function Yv(r,e){return r.next.i!==e.i&&r.prev.i!==e.i&&!Zv(r,e)&&(tl(r,e)&&tl(e,r)&&Jv(r,e)&&(Ft(r.prev,r,e.prev)||Ft(r,e.prev,e))||Sa(r,e)&&Ft(r.prev,r,r.next)>0&&Ft(e.prev,e,e.next)>0)}function Ft(r,e,t){return(e.y-r.y)*(t.x-e.x)-(e.x-r.x)*(t.y-e.y)}function Sa(r,e){return r.x===e.x&&r.y===e.y}function sx(r,e,t,n){let i=vh(Ft(r,e,t)),s=vh(Ft(r,e,n)),a=vh(Ft(t,n,r)),o=vh(Ft(t,n,e));return!!(i!==s&&a!==o||i===0&&_h(r,t,e)||s===0&&_h(r,n,e)||a===0&&_h(t,r,n)||o===0&&_h(t,e,n))}function _h(r,e,t){return e.x<=Math.max(r.x,t.x)&&e.x>=Math.min(r.x,t.x)&&e.y<=Math.max(r.y,t.y)&&e.y>=Math.min(r.y,t.y)}function vh(r){return r>0?1:r<0?-1:0}function Zv(r,e){let t=r;do{if(t.i!==r.i&&t.next.i!==r.i&&t.i!==e.i&&t.next.i!==e.i&&sx(t,t.next,r,e))return!0;t=t.next}while(t!==r);return!1}function tl(r,e){return Ft(r.prev,r,r.next)<0?Ft(r,e,r.next)>=0&&Ft(r,r.prev,e)>=0:Ft(r,e,r.prev)<0||Ft(r,r.next,e)<0}function Jv(r,e){let t=r,n=!1,i=(r.x+e.x)/2,s=(r.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&i<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==r);return n}function ax(r,e){let t=Ed(r.i,r.x,r.y),n=Ed(e.i,e.x,e.y),i=r.next,s=e.prev;return r.next=e,e.prev=r,t.next=i,i.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function I0(r,e,t,n){let i=Ed(r,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function nl(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function Ed(r,e,t){return{i:r,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Kv(r,e,t,n){let i=0;for(let s=e,a=t-n;s<t;s+=n)i+=(r[a]-r[s])*(r[s+1]+r[a+1]),a=s;return i}var Cd=class{static triangulate(e,t,n=2){return Nv(e,t,n)}},Kn=class r{static area(e){let t=e.length,n=0;for(let i=t-1,s=0;s<t;i=s++)n+=e[i].x*e[s].y-e[s].x*e[i].y;return n*.5}static isClockWise(e){return r.area(e)<0}static triangulateShape(e,t){let n=[],i=[],s=[];P0(e),L0(n,e);let a=e.length;t.forEach(P0);for(let l=0;l<t.length;l++)i.push(a),a+=t[l].length,L0(n,t[l]);let o=Cd.triangulate(n,i);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function P0(r){let e=r.length;e>2&&r[e-1].equals(r[0])&&r.pop()}function L0(r,e){for(let t=0;t<e.length;t++)r.push(e[t].x),r.push(e[t].y)}var il=class r extends et{constructor(e=new Sr([new me(.5,.5),new me(-.5,.5),new me(-.5,-.5),new me(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],s=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new Be(i,3)),this.setAttribute("uv",new Be(s,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:d-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:$v,S,y=!1,T,b,_,M;if(g){S=g.getSpacedPoints(h),y=!0,u=!1;let X=g.isCatmullRomCurve3?g.closed:!1;T=g.computeFrenetFrames(h,X),b=new D,_=new D,M=new D}u||(m=0,d=0,p=0,x=0);let w=o.extractPoints(c),E=w.shape,A=w.holes;if(!Kn.isClockWise(E)){E=E.reverse();for(let X=0,$=A.length;X<$;X++){let he=A[X];Kn.isClockWise(he)&&(A[X]=he.reverse())}}function F(X){let he=10000000000000001e-36,Me=X[0];for(let be=1;be<=X.length;be++){let Re=be%X.length,ze=X[Re],Ke=ze.x-Me.x,rt=ze.y-Me.y,gt=Ke*Ke+rt*rt,W=Math.max(Math.abs(ze.x),Math.abs(ze.y),Math.abs(Me.x),Math.abs(Me.y)),Wt=he*W*W;if(gt<=Wt){X.splice(Re,1),be--;continue}Me=ze}}F(E),A.forEach(F);let P=A.length,V=E;for(let X=0;X<P;X++){let $=A[X];E=E.concat($)}function Q(X,$,he){return $||We("ExtrudeGeometry: vec does not exist"),X.clone().addScaledVector($,he)}let N=E.length;function Y(X,$,he){let Me,be,Re,ze=X.x-$.x,Ke=X.y-$.y,rt=he.x-X.x,gt=he.y-X.y,W=ze*ze+Ke*Ke,Wt=ze*gt-Ke*rt;if(Math.abs(Wt)>Number.EPSILON){let ht=Math.sqrt(W),At=Math.sqrt(rt*rt+gt*gt),Ie=$.x-Ke/ht,Ot=$.y+ze/ht,Ze=he.x-gt/At,je=he.y+rt/At,L=((Ze-Ie)*gt-(je-Ot)*rt)/(ze*gt-Ke*rt);Me=Ie+ze*L-X.x,be=Ot+Ke*L-X.y;let C=Me*Me+be*be;if(C<=2)return new me(Me,be);Re=Math.sqrt(C/2)}else{let ht=!1;ze>Number.EPSILON?rt>Number.EPSILON&&(ht=!0):ze<-Number.EPSILON?rt<-Number.EPSILON&&(ht=!0):Math.sign(Ke)===Math.sign(gt)&&(ht=!0),ht?(Me=-Ke,be=ze,Re=Math.sqrt(W)):(Me=ze,be=Ke,Re=Math.sqrt(W/2))}return new me(Me/Re,be/Re)}let B=[];for(let X=0,$=V.length,he=$-1,Me=X+1;X<$;X++,he++,Me++)he===$&&(he=0),Me===$&&(Me=0),B[X]=Y(V[X],V[he],V[Me]);let K=[],k,ie=B.concat();for(let X=0,$=P;X<$;X++){let he=A[X];k=[];for(let Me=0,be=he.length,Re=be-1,ze=Me+1;Me<be;Me++,Re++,ze++)Re===be&&(Re=0),ze===be&&(ze=0),k[Me]=Y(he[Me],he[Re],he[ze]);K.push(k),ie=ie.concat(k)}let ue;if(m===0)ue=Kn.triangulateShape(V,A);else{let X=[],$=[];for(let he=0;he<m;he++){let Me=he/m,be=d*Math.cos(Me*Math.PI/2),Re=p*Math.sin(Me*Math.PI/2)+x;for(let ze=0,Ke=V.length;ze<Ke;ze++){let rt=Q(V[ze],B[ze],Re);Z(rt.x,rt.y,-be),Me===0&&X.push(rt)}for(let ze=0,Ke=P;ze<Ke;ze++){let rt=A[ze];k=K[ze];let gt=[];for(let W=0,Wt=rt.length;W<Wt;W++){let ht=Q(rt[W],k[W],Re);Z(ht.x,ht.y,-be),Me===0&&gt.push(ht)}Me===0&&$.push(gt)}}ue=Kn.triangulateShape(X,$)}let J=ue.length,O=p+x;for(let X=0;X<N;X++){let $=u?Q(E[X],ie[X],O):E[X];y?(_.copy(T.normals[0]).multiplyScalar($.x),b.copy(T.binormals[0]).multiplyScalar($.y),M.copy(S[0]).add(_).add(b),Z(M.x,M.y,M.z)):Z($.x,$.y,0)}for(let X=1;X<=h;X++)for(let $=0;$<N;$++){let he=u?Q(E[$],ie[$],O):E[$];y?(_.copy(T.normals[X]).multiplyScalar(he.x),b.copy(T.binormals[X]).multiplyScalar(he.y),M.copy(S[X]).add(_).add(b),Z(M.x,M.y,M.z)):Z(he.x,he.y,f/h*X)}for(let X=m-1;X>=0;X--){let $=X/m,he=d*Math.cos($*Math.PI/2),Me=p*Math.sin($*Math.PI/2)+x;for(let be=0,Re=V.length;be<Re;be++){let ze=Q(V[be],B[be],Me);Z(ze.x,ze.y,f+he)}for(let be=0,Re=A.length;be<Re;be++){let ze=A[be];k=K[be];for(let Ke=0,rt=ze.length;Ke<rt;Ke++){let gt=Q(ze[Ke],k[Ke],Me);y?Z(gt.x,gt.y+S[h-1].y,S[h-1].x+he):Z(gt.x,gt.y,f+he)}}}G(),q();function G(){let X=i.length/3;if(u){let $=0,he=N*$;for(let Me=0;Me<J;Me++){let be=ue[Me];ce(be[2]+he,be[1]+he,be[0]+he)}$=h+m*2,he=N*$;for(let Me=0;Me<J;Me++){let be=ue[Me];ce(be[0]+he,be[1]+he,be[2]+he)}}else{for(let $=0;$<J;$++){let he=ue[$];ce(he[2],he[1],he[0])}for(let $=0;$<J;$++){let he=ue[$];ce(he[0]+N*h,he[1]+N*h,he[2]+N*h)}}n.addGroup(X,i.length/3-X,0)}function q(){let X=i.length/3,$=0;U(V,$),$+=V.length;for(let he=0,Me=A.length;he<Me;he++){let be=A[he];U(be,$),$+=be.length}n.addGroup(X,i.length/3-X,1)}function U(X,$){let he=X.length;for(;--he>=0;){let Me=he,be=he-1;be<0&&(be=X.length-1);for(let Re=0,ze=h+m*2;Re<ze;Re++){let Ke=N*Re,rt=N*(Re+1),gt=$+Me+Ke,W=$+be+Ke,Wt=$+be+rt,ht=$+Me+rt;pe(gt,W,Wt,ht)}}}function Z(X,$,he){l.push(X),l.push($),l.push(he)}function ce(X,$,he){_e(X),_e($),_e(he);let Me=i.length/3,be=v.generateTopUV(n,i,Me-3,Me-2,Me-1);j(be[0]),j(be[1]),j(be[2])}function pe(X,$,he,Me){_e(X),_e($),_e(Me),_e($),_e(he),_e(Me);let be=i.length/3,Re=v.generateSideWallUV(n,i,be-6,be-3,be-2,be-1);j(Re[0]),j(Re[1]),j(Re[3]),j(Re[1]),j(Re[2]),j(Re[3])}function _e(X){i.push(l[X*3+0]),i.push(l[X*3+1]),i.push(l[X*3+2])}function j(X){s.push(X.x),s.push(X.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return jv(t,n,e)}static fromJSON(e,t){let n=[];for(let s=0,a=e.shapes.length;s<a;s++){let o=t[e.shapes[s]];n.push(o)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new Jh[i.type]().fromJSON(i)),new r(n,e.options)}},$v={generateTopUV:function(r,e,t,n,i){let s=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[i*3],h=e[i*3+1];return[new me(s,a),new me(o,l),new me(c,h)]},generateSideWallUV:function(r,e,t,n,i,s){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],f=e[n*3+2],u=e[i*3],d=e[i*3+1],p=e[i*3+2],x=e[s*3],m=e[s*3+1],g=e[s*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new me(a,1-l),new me(c,1-f),new me(u,1-p),new me(x,1-g)]:[new me(o,1-l),new me(h,1-f),new me(d,1-p),new me(m,1-g)]}};function jv(r,e,t){if(t.shapes=[],Array.isArray(r))for(let n=0,i=r.length;n<i;n++){let s=r[n];t.shapes.push(s.uuid)}else t.shapes.push(r.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var cs=class r extends Ki{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},rl=class r extends et{constructor(e=[new me(0,-.5),new me(.5,0),new me(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=Je(i,0,Math.PI*2);let s=[],a=[],o=[],l=[],c=[],h=1/t,f=new D,u=new me,d=new D,p=new D,x=new D,m=0,g=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:m=e[v+1].x-e[v].x,g=e[v+1].y-e[v].y,d.x=g*1,d.y=-m,d.z=g*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:m=e[v+1].x-e[v].x,g=e[v+1].y-e[v].y,d.x=g*1,d.y=-m,d.z=g*0,p.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(p)}for(let v=0;v<=t;v++){let S=n+v*h*i,y=Math.sin(S),T=Math.cos(S);for(let b=0;b<=e.length-1;b++){f.x=e[b].x*y,f.y=e[b].y,f.z=e[b].x*T,a.push(f.x,f.y,f.z),u.x=v/t,u.y=b/(e.length-1),o.push(u.x,u.y);let _=l[3*b+0]*y,M=l[3*b+1],w=l[3*b+0]*T;c.push(_,M,w)}}for(let v=0;v<t;v++)for(let S=0;S<e.length-1;S++){let y=S+v*e.length,T=y,b=y+e.length,_=y+e.length+1,M=y+1;s.push(T,b,M),s.push(_,M,b)}this.setIndex(s),this.setAttribute("position",new Be(a,3)),this.setAttribute("uv",new Be(o,2)),this.setAttribute("normal",new Be(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.points,e.segments,e.phiStart,e.phiLength)}},ba=class r extends Ki{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},$i=class r extends et{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,a=t/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,f=e/o,u=t/l,d=[],p=[],x=[],m=[];for(let g=0;g<h;g++){let v=g*u-a;for(let S=0;S<c;S++){let y=S*f-s;p.push(y,-v,0),x.push(0,0,1),m.push(S/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<o;v++){let S=v+c*g,y=v+c*(g+1),T=v+1+c*(g+1),b=v+1+c*g;d.push(S,y,b),d.push(y,T,b)}this.setIndex(d),this.setAttribute("position",new Be(p,3)),this.setAttribute("normal",new Be(x,3)),this.setAttribute("uv",new Be(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}},sl=class r extends et{constructor(e=.5,t=1,n=32,i=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);let o=[],l=[],c=[],h=[],f=e,u=(t-e)/i,d=new D,p=new me;for(let x=0;x<=i;x++){for(let m=0;m<=n;m++){let g=s+m/n*a;d.x=f*Math.cos(g),d.y=f*Math.sin(g),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/t+1)/2,p.y=(d.y/t+1)/2,h.push(p.x,p.y)}f+=u}for(let x=0;x<i;x++){let m=x*(n+1);for(let g=0;g<n;g++){let v=g+m,S=v,y=v+n+1,T=v+n+2,b=v+1;o.push(S,y,b),o.push(y,T,b)}}this.setIndex(o),this.setAttribute("position",new Be(l,3)),this.setAttribute("normal",new Be(c,3)),this.setAttribute("uv",new Be(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},al=class r extends et{constructor(e=new Sr([new me(0,.5),new me(-.5,-.5),new me(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],s=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new Be(i,3)),this.setAttribute("normal",new Be(s,3)),this.setAttribute("uv",new Be(a,2));function c(h){let f=i.length/3,u=h.extractPoints(t),d=u.shape,p=u.holes;Kn.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,g=p.length;m<g;m++){let v=p[m];Kn.isClockWise(v)===!0&&(p[m]=v.reverse())}let x=Kn.triangulateShape(d,p);for(let m=0,g=p.length;m<g;m++){let v=p[m];d=d.concat(v)}for(let m=0,g=d.length;m<g;m++){let v=d[m];i.push(v.x,v.y,0),s.push(0,0,1),a.push(v.x,v.y)}for(let m=0,g=x.length;m<g;m++){let v=x[m],S=v[0]+f,y=v[1]+f,T=v[2]+f;n.push(S,y,T),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Qv(t,e)}static fromJSON(e,t){let n=[];for(let i=0,s=e.shapes.length;i<s;i++){let a=t[e.shapes[i]];n.push(a)}return new r(n,e.curveSegments)}};function Qv(r,e){if(e.shapes=[],Array.isArray(r))for(let t=0,n=r.length;t<n;t++){let i=r[t];e.shapes.push(i.uuid)}else e.shapes.push(r.uuid);return e}var br=class r extends et{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],f=new D,u=new D,d=[],p=[],x=[],m=[];for(let g=0;g<=n;g++){let v=[],S=g/n,y=a+S*o,T=e*Math.cos(y),b=Math.sqrt(e*e-T*T),_=0;g===0&&a===0?_=.5/t:g===n&&l===Math.PI&&(_=-.5/t);for(let M=0;M<=t;M++){let w=M/t,E=i+w*s;f.x=-b*Math.cos(E),f.y=T,f.z=b*Math.sin(E),p.push(f.x,f.y,f.z),u.copy(f).normalize(),x.push(u.x,u.y,u.z),m.push(w+_,1-S),v.push(c++)}h.push(v)}for(let g=0;g<n;g++)for(let v=0;v<t;v++){let S=h[g][v+1],y=h[g][v],T=h[g+1][v],b=h[g+1][v+1];(g!==0||a>0)&&d.push(S,y,b),(g!==n-1||l<Math.PI)&&d.push(y,T,b)}this.setIndex(d),this.setAttribute("position",new Be(p,3)),this.setAttribute("normal",new Be(x,3)),this.setAttribute("uv",new Be(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},ol=class r extends Ki{constructor(e=1,t=0){let n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],i=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,i,e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},hs=class r extends et{constructor(e=1,t=.4,n=12,i=48,s=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:s,thetaStart:a,thetaLength:o},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],h=[],f=[],u=new D,d=new D,p=new D;for(let x=0;x<=n;x++){let m=a+x/n*o;for(let g=0;g<=i;g++){let v=g/i*s;d.x=(e+t*Math.cos(m))*Math.cos(v),d.y=(e+t*Math.cos(m))*Math.sin(v),d.z=t*Math.sin(m),c.push(d.x,d.y,d.z),u.x=e*Math.cos(v),u.y=e*Math.sin(v),p.subVectors(d,u).normalize(),h.push(p.x,p.y,p.z),f.push(g/i),f.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=i;m++){let g=(i+1)*x+m-1,v=(i+1)*(x-1)+m-1,S=(i+1)*(x-1)+m,y=(i+1)*x+m;l.push(g,v,y),l.push(v,S,y)}this.setIndex(l),this.setAttribute("position",new Be(c,3)),this.setAttribute("normal",new Be(h,3)),this.setAttribute("uv",new Be(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}},ll=class r extends et{constructor(e=1,t=.4,n=64,i=8,s=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:i,p:s,q:a},n=Math.floor(n),i=Math.floor(i);let o=[],l=[],c=[],h=[],f=new D,u=new D,d=new D,p=new D,x=new D,m=new D,g=new D;for(let S=0;S<=n;++S){let y=S/n*s*Math.PI*2;v(y,s,a,e,d),v(y+.01,s,a,e,p),m.subVectors(p,d),g.addVectors(p,d),x.crossVectors(m,g),g.crossVectors(x,m),x.normalize(),g.normalize();for(let T=0;T<=i;++T){let b=T/i*Math.PI*2,_=-t*Math.cos(b),M=t*Math.sin(b);f.x=d.x+(_*g.x+M*x.x),f.y=d.y+(_*g.y+M*x.y),f.z=d.z+(_*g.z+M*x.z),l.push(f.x,f.y,f.z),u.subVectors(f,d).normalize(),c.push(u.x,u.y,u.z),h.push(S/n),h.push(T/i)}}for(let S=1;S<=n;S++)for(let y=1;y<=i;y++){let T=(i+1)*(S-1)+(y-1),b=(i+1)*S+(y-1),_=(i+1)*S+y,M=(i+1)*(S-1)+y;o.push(T,b,M),o.push(b,_,M)}this.setIndex(o),this.setAttribute("position",new Be(l,3)),this.setAttribute("normal",new Be(c,3)),this.setAttribute("uv",new Be(h,2));function v(S,y,T,b,_){let M=Math.cos(S),w=Math.sin(S),E=T/y*S,A=Math.cos(E);_.x=b*(2+A)*.5*M,_.y=b*(2+A)*w*.5,_.z=b*Math.sin(E)*.5}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},cl=class r extends et{constructor(e=new ya(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),t=64,n=1,i=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:s};let a=e.computeFrenetFrames(t,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new D,l=new D,c=new me,h=new D,f=[],u=[],d=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new Be(f,3)),this.setAttribute("normal",new Be(u,3)),this.setAttribute("uv",new Be(d,2));function x(){for(let S=0;S<t;S++)m(S);m(s===!1?t:0),v(),g()}function m(S){h=e.getPointAt(S/t,h);let y=a.normals[S],T=a.binormals[S];for(let b=0;b<=i;b++){let _=b/i*Math.PI*2,M=Math.sin(_),w=-Math.cos(_);l.x=w*y.x+M*T.x,l.y=w*y.y+M*T.y,l.z=w*y.z+M*T.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,f.push(o.x,o.y,o.z)}}function g(){for(let S=1;S<=t;S++)for(let y=1;y<=i;y++){let T=(i+1)*(S-1)+(y-1),b=(i+1)*S+(y-1),_=(i+1)*S+y,M=(i+1)*(S-1)+y;p.push(T,b,M),p.push(b,_,M)}}function v(){for(let S=0;S<=t;S++)for(let y=0;y<=i;y++)c.x=S/t,c.y=y/i,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new r(new Jh[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},hl=class extends et{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,i=new D,s=new D;if(e.index!==null){let a=e.attributes.position,o=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let f=l[c],u=f.start,d=f.count;for(let p=u,x=u+d;p<x;p+=3)for(let m=0;m<3;m++){let g=o.getX(p+m),v=o.getX(p+(m+1)%3);i.fromBufferAttribute(a,g),s.fromBufferAttribute(a,v),D0(i,s,n)===!0&&(t.push(i.x,i.y,i.z),t.push(s.x,s.y,s.z))}}}else{let a=e.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,f=3*o+(c+1)%3;i.fromBufferAttribute(a,h),s.fromBufferAttribute(a,f),D0(i,s,n)===!0&&(t.push(i.x,i.y,i.z),t.push(s.x,s.y,s.z))}}this.setAttribute("position",new Be(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function D0(r,e,t){let n=`${r.x},${r.y},${r.z}-${e.x},${e.y},${e.z}`,i=`${e.x},${e.y},${e.z}-${r.x},${r.y},${r.z}`;return t.has(n)===!0||t.has(i)===!0?!1:(t.add(n),t.add(i),!0)}var N0=Object.freeze({__proto__:null,BoxGeometry:Qn,CapsuleGeometry:qo,CircleGeometry:as,ConeGeometry:yr,CylinderGeometry:vr,DodecahedronGeometry:Yo,EdgesGeometry:Zo,ExtrudeGeometry:il,IcosahedronGeometry:cs,LatheGeometry:rl,OctahedronGeometry:ba,PlaneGeometry:$i,PolyhedronGeometry:Ki,RingGeometry:sl,ShapeGeometry:al,SphereGeometry:br,TetrahedronGeometry:ol,TorusGeometry:hs,TorusKnotGeometry:ll,TubeGeometry:cl,WireframeGeometry:hl}),ul=class extends Zt{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Oe(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};function Ms(r){let e={};for(let t in r){e[t]={};for(let n in r[t]){let i=r[t][n];if(U0(i))i.isRenderTargetTexture?(De("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(U0(i[0])){let s=[];for(let a=0,o=i.length;a<o;a++)s[a]=i[a].clone();e[t][n]=s}else e[t][n]=i.slice();else e[t][n]=i}}return e}function Sn(r){let e={};for(let t=0;t<r.length;t++){let n=Ms(r[t]);for(let i in n)e[i]=n[i]}return e}function U0(r){return r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)}function ey(r){let e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function Ap(r){let e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ut.workingColorSpace}var Ep={clone:Ms,merge:Sn},ty=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ny=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Fn=class extends Zt{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ty,this.fragmentShader=ny,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ms(e.uniforms),this.uniformsGroups=ey(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new Oe().setHex(i.value);break;case"v2":this.uniforms[n].value=new me().fromArray(i.value);break;case"v3":this.uniforms[n].value=new D().fromArray(i.value);break;case"v4":this.uniforms[n].value=new St().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Qe().fromArray(i.value);break;case"m4":this.uniforms[n].value=new $e().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},wa=class extends Fn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ta=class extends Zt{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Oe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Li,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},fl=class extends Ta{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new me(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Je(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Oe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Oe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Oe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return bi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){bi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},dl=class extends Zt{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Oe(16777215),this.specular=new Oe(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Li,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.combine=Fa,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},pl=class extends Zt{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Oe(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Li,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ml=class extends Zt{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Li,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}},wr=class extends Zt{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Li,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.combine=Fa,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Aa=class extends Zt{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=dp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ea=class extends Zt{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},gl=class extends Zt{constructor(e){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new Oe(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Li,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={MATCAP:""},this.color.copy(e.color),this.matcap=e.matcap,this.map=e.map,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this.fog=e.fog,this}},xl=class extends sn{constructor(e){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}};function ui(r,e){return!r||r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function js(r){return r!==void 0&&r.inTangents!==void 0&&r.outTangents!==void 0}function ox(r){function e(i,s){return r[i]-r[s]}let t=r.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Rd(r,e,t){let n=r.length,i=new r.constructor(n);for(let s=0,a=0;a!==n;++s){let o=t[s]*e;for(let l=0;l!==e;++l)i[a++]=r[o+l]}return i}function lx(r,e,t,n){let i=1,s=r[0];for(;s!==void 0&&s[n]===void 0;)s=r[i++];if(s===void 0)return;let a=s[n];if(a!==void 0)if(Array.isArray(a))do a=s[n],a!==void 0&&(e.push(s.time),t.push(...a)),s=r[i++];while(s!==void 0);else if(a.toArray!==void 0)do a=s[n],a!==void 0&&(e.push(s.time),a.toArray(t,t.length)),s=r[i++];while(s!==void 0);else do a=s[n],a!==void 0&&(e.push(s.time),t.push(a)),s=r[i++];while(s!==void 0)}function iy(r,e,t,n,i=30){let s=r.clone();s.name=e;let a=[];for(let l=0;l<s.tracks.length;++l){let c=s.tracks[l],h=c.getValueSize(),f=[],u=[];for(let d=0;d<c.times.length;++d){let p=c.times[d]*i;if(!(p<t||p>=n)){f.push(c.times[d]);for(let x=0;x<h;++x)u.push(c.values[d*h+x])}}f.length!==0&&(c.times=ui(f,c.times.constructor),c.values=ui(u,c.values.constructor),a.push(c))}s.tracks=a;let o=1/0;for(let l=0;l<s.tracks.length;++l)o>s.tracks[l].times[0]&&(o=s.tracks[l].times[0]);for(let l=0;l<s.tracks.length;++l)s.tracks[l].shift(-1*o);return s.resetDuration(),s}function ry(r,e=0,t=r,n=30){n<=0&&(n=30);let i=t.tracks.length,s=e/n;for(let a=0;a<i;++a){let o=t.tracks[a],l=o.ValueTypeName;if(l==="bool"||l==="string")continue;let c=r.tracks.find(function(g){return g.name===o.name&&g.ValueTypeName===l});if(c===void 0)continue;let h=0,f=o.getValueSize();o.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(h=f/3);let u=0,d=c.getValueSize();c.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(u=d/3);let p=o.times.length-1,x;if(s<=o.times[0]){let g=h,v=f-h;x=o.values.slice(g,v)}else if(s>=o.times[p]){let g=p*f+h,v=g+f-h;x=o.values.slice(g,v)}else{let g=o.createInterpolant();g.evaluate(s),x=g.resultBuffer.slice()}l==="quaternion"&&new rn().fromArray(x).normalize().conjugate().toArray(x);let m=c.times.length;for(let g=0;g<m;++g){let v=g*d+u;if(l==="quaternion")rn.multiplyQuaternionsFlat(c.values,v,x,0,c.values,v);else{let S=d-u*2;for(let y=0;y<S;++y)c.values[v+y]-=x[y]}}}return r.blendMode=af,r}var Kh=class{static convertArray(e,t){return ui(e,t)}static isTypedArray(e){return Jg(e)}static hasTangents(e){return js(e)}static getKeyframeOrder(e){return ox(e)}static sortedArray(e,t,n){return Rd(e,t,n)}static flattenJSON(e,t,n,i){lx(e,t,n,i)}static subclip(e,t,n,i,s=30){return iy(e,t,n,i,s)}static makeClipAdditive(e,t=0,n=e,i=30){return ry(e,t,n,i)}},ji=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];e:{t:{let a;n:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=t[++n],e<i)break t}a=t.length;break n}if(!(e>=s)){let o=t[1];e<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=t[--n-1],e>=s)break t}a=n,n=0;break n}break e}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let a=0;a!==i;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},_l=class extends ji{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:dr,endingEnd:dr}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,a=e+1,o=i[s],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case pr:s=e,o=2*t-n;break;case ia:s=i.length-2,o=t+i[s]-i[s+1];break;default:s=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case pr:a=e,l=2*n-t;break;case ia:a=1,l=n+i[1]-i[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,p=(n-t)/(i-t),x=p*p,m=x*p,g=-u*m+2*u*x-u*p,v=(1+u)*m+(-1.5-2*u)*x+(-.5+u)*p+1,S=(-1-d)*m+(1.5+d)*x+.5*p,y=d*m-d*x;for(let T=0;T!==o;++T)s[T]=g*a[h+T]+v*a[c+T]+S*a[l+T]+y*a[f+T];return s}},Ca=class extends ji{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(i-t),f=1-h;for(let u=0;u!==o;++u)s[u]=a[c+u]*f+a[l+u]*h;return s}},vl=class extends ji{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},yl=class extends ji{interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let p=(n-t)/(i-t),x=1-p;for(let m=0;m!==o;++m)s[m]=a[c+m]*x+a[l+m]*p;return s}let u=o*2,d=e-1;for(let p=0;p!==o;++p){let x=a[c+p],m=a[l+p],g=d*u+p*2,v=f[g],S=f[g+1],y=e*u+p*2,T=h[y],b=h[y+1],_=ay(n,t,v,T,i);s[p]=cx(_,x,S,b,m)}return s}};function cx(r,e,t,n,i){let s=1-r;return s*s*s*e+3*s*s*r*t+3*s*r*r*n+r*r*r*i}function sy(r,e,t,n,i){let s=1-r;return 3*s*s*(t-e)+6*s*r*(n-t)+3*r*r*(i-n)}function ay(r,e,t,n,i){let s=(r-e)/(i-e);for(let a=0;a<8;a++){let o=cx(s,e,t,n,i)-r;if(Math.abs(o)<1e-10)break;let l=sy(s,e,t,n,i);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-o/l))}return s}var Rn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ui(t,this.TimeBufferType),this.values=ui(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ui(e.times,Array),values:ui(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),js(e.settings)&&(n.settings={inTangents:ui(e.settings.inTangents,Array),outTangents:ui(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new vl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ca(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new _l(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new yl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case na:t=this.InterpolantFactoryMethodDiscrete;break;case Lo:t=this.InterpolantFactoryMethodLinear;break;case yo:t=this.InterpolantFactoryMethodSmooth;break;case Ih:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return De("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return na;case this.InterpolantFactoryMethodLinear:return Lo;case this.InterpolantFactoryMethodSmooth:return yo;case this.InterpolantFactoryMethodBezier:return Ih}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;js(this.settings)&&(F0(this.settings.inTangents,e),F0(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;js(this.settings)&&(O0(this.settings.inTangents,e),O0(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,i=n.length,s=0,a=i-1;for(;s!==i&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==i){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(We("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,s=n.length;s===0&&(We("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){We("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){We("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(i!==void 0&&Jg(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){We("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===yo,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(i)l=!0;else{let f=o*n,u=f-n,d=f+n;for(let p=0;p!==n;++p){let x=t[f+p];if(x!==t[u+p]||x!==t[d+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let f=o*n,u=a*n;for(let d=0;d!==n;++d)t[u+d]=t[f+d]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,js(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function F0(r,e){for(let t=0,n=r.length;t!==n;t+=2)r[t]+=e}function O0(r,e){for(let t=0,n=r.length;t!==n;t+=2)r[t]*=e}Rn.prototype.ValueTypeName="";Rn.prototype.TimeBufferType=Float32Array;Rn.prototype.ValueBufferType=Float32Array;Rn.prototype.DefaultInterpolation=Lo;var Ci=class extends Rn{constructor(e,t,n){super(e,t,n)}};Ci.prototype.ValueTypeName="bool";Ci.prototype.ValueBufferType=Array;Ci.prototype.DefaultInterpolation=na;Ci.prototype.InterpolantFactoryMethodLinear=void 0;Ci.prototype.InterpolantFactoryMethodSmooth=void 0;var Ra=class extends Rn{constructor(e,t,n,i){super(e,t,n,i)}};Ra.prototype.ValueTypeName="color";var us=class extends Rn{constructor(e,t,n,i){super(e,t,n,i)}};us.prototype.ValueTypeName="number";var Ml=class extends ji{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(i-t),c=e*o;for(let h=c+o;c!==h;c+=4)rn.slerpFlat(s,0,a,c-o,a,c,l);return s}},fs=class extends Rn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Ml(this.times,this.values,this.getValueSize(),e)}};fs.prototype.ValueTypeName="quaternion";fs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ri=class extends Rn{constructor(e,t,n){super(e,t,n)}};Ri.prototype.ValueTypeName="string";Ri.prototype.ValueBufferType=Array;Ri.prototype.DefaultInterpolation=na;Ri.prototype.InterpolantFactoryMethodLinear=void 0;Ri.prototype.InterpolantFactoryMethodSmooth=void 0;var Ia=class extends Rn{constructor(e,t,n,i){super(e,t,n,i)}};Ia.prototype.ValueTypeName="vector";var Tr=class{constructor(e="",t=-1,n=[],i=Mc){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=ii(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(ly(n[a]).scale(i));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s.userData=JSON.parse(e.userData||"{}"),s}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let s=0,a=n.length;s!==a;++s)t.push(Rn.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let s=t.length,a=[];for(let o=0;o<s;o++){let l=[],c=[];l.push((o+s-1)%s,o,(o+1)%s),c.push(0,1,0);let h=ox(l);l=Rd(l,1,h),c=Rd(c,1,h),!i&&l[0]===0&&(l.push(s),c.push(c[0])),a.push(new us(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},s=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],h=c.name.match(s);if(h&&h.length>1){let f=h[1],u=i[f];u||(i[f]=u=[]),u.push(c)}}let a=[];for(let o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function oy(r){switch(r.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return us;case"vector":case"vector2":case"vector3":case"vector4":return Ia;case"color":return Ra;case"quaternion":return fs;case"bool":case"boolean":return Ci;case"string":return Ri}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+r)}function ly(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=oy(r.type);if(r.times===void 0){let n=[],i=[];lx(r.keys,n,i,"value"),r.times=n,r.values=i}let t;return e.parse!==void 0?t=e.parse(r):t=new e(r.name,r.times,r.values,r.interpolation),js(r.settings)&&(t.settings={inTangents:ui(r.settings.inTangents,Float32Array),outTangents:ui(r.settings.outTangents,Float32Array)}),t}var pi={enabled:!1,files:{},add:function(r,e){this.enabled!==!1&&(B0(r)||(this.files[r]=e))},get:function(r){if(this.enabled!==!1&&!B0(r))return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}};function B0(r){try{let e=r.slice(r.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Pa=class{constructor(e,t,n){let i=this,s=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,s===!1&&i.onStart!==void 0&&i.onStart(h,a,o),s=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],p=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Cp=new Pa,ln=class{constructor(e){this.manager=e!==void 0?e:Cp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ln.DEFAULT_MATERIAL_NAME="__DEFAULT";var Xi={},Id=class extends Error{constructor(e,t){super(e),this.response=t}},ei=class extends ln{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=pi.get(`file:${e}`);if(s!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0);return}if(Xi[e]!==void 0){Xi[e].push({onLoad:t,onProgress:n,onError:i});return}Xi[e]=[],Xi[e].push({onLoad:t,onProgress:n,onError:i});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&De("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Xi[e],f=c.body.getReader(),u=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=u?parseInt(u):0,p=d!==0,x=0,m=new ReadableStream({start(g){v();function v(){f.read().then(({done:S,value:y})=>{if(S)g.close();else{x+=y.byteLength;let T=new ProgressEvent("progress",{lengthComputable:p,loaded:x,total:d});for(let b=0,_=h.length;b<_;b++){let M=h[b];M.onProgress&&M.onProgress(T)}g.enqueue(y),v()}},S=>{g.error(S)})}}});return new Response(m)}else throw new Id(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{let f=/charset="?([^;"\s]*)"?/i.exec(o),u=f&&f[1]?f[1].toLowerCase():void 0,d=new TextDecoder(u);return c.arrayBuffer().then(p=>d.decode(p))}}}).then(c=>{pi.add(`file:${e}`,c);let h=Xi[e];delete Xi[e];for(let f=0,u=h.length;f<u;f++){let d=h[f];d.onLoad&&d.onLoad(c)}}).catch(c=>{let h=Xi[e];if(h===void 0)throw this.manager.itemError(e),c;delete Xi[e];for(let f=0,u=h.length;f<u;f++){let d=h[f];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},$h=class extends ln{constructor(e){super(e)}load(e,t,n,i){let s=this,a=new ei(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(e,function(o){try{t(s.parse(JSON.parse(o)))}catch(l){i?i(l):We(l),s.manager.itemError(e)}},n,i)}parse(e){let t=[];for(let n=0;n<e.length;n++){let i=Tr.parse(e[n]);t.push(i)}return t}},jh=class extends ln{constructor(e){super(e)}load(e,t,n,i){let s=this,a=[],o=new ss,l=new ei(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(s.withCredentials);let c=0;function h(f){l.load(e[f],function(u){let d=s.parse(u,!0);a[f]={width:d.width,height:d.height,format:d.format,mipmaps:d.mipmaps},c+=1,c===6&&(d.mipmapCount===1&&(o.minFilter=Dt),o.image=a,o.format=d.format,o.needsUpdate=!0,t&&t(o))},n,i)}if(Array.isArray(e))for(let f=0,u=e.length;f<u;++f)h(f);else l.load(e,function(f){let u=s.parse(f,!0);if(u.isCubemap){let d=u.mipmaps.length/u.mipmapCount;for(let p=0;p<d;p++){a[p]={mipmaps:[]};for(let x=0;x<u.mipmapCount;x++)a[p].mipmaps.push(u.mipmaps[p*u.mipmapCount+x]),a[p].format=u.format,a[p].width=u.width,a[p].height=u.height}o.image=a}else o.image.width=u.width,o.image.height=u.height,o.mipmaps=u.mipmaps;u.mipmapCount===1&&(o.minFilter=Dt),o.format=u.format,o.needsUpdate=!0,t&&t(o)},n,i);return o}},qs=new WeakMap,Ar=class extends ln{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=pi.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0);else{let f=qs.get(a);f===void 0&&(f=[],qs.set(a,f)),f.push({onLoad:t,onError:i})}return a}let o=aa("img");function l(){h(),t&&t(this);let f=qs.get(this)||[];for(let u=0;u<f.length;u++){let d=f[u];d.onLoad&&d.onLoad(this)}qs.delete(this),s.manager.itemEnd(e)}function c(f){h(),i&&i(f),pi.remove(`image:${e}`);let u=qs.get(this)||[];for(let d=0;d<u.length;d++){let p=u[d];p.onError&&p.onError(f)}qs.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),pi.add(`image:${e}`,o),s.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},Qh=class extends ln{constructor(e){super(e)}load(e,t,n,i){let s=new _r;s.colorSpace=Tn;let a=new Ar(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path);let o=0;function l(c){a.load(e[c],function(h){s.images[c]=h,o++,o===6&&(s.needsUpdate=!0,t&&t(s))},void 0,i)}for(let c=0;c<e.length;++c)l(c);return s}},eu=class extends ln{constructor(e){super(e)}load(e,t,n,i){let s=this,a=new En,o=new ei(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(s.withCredentials),o.load(e,function(l){let c;try{c=s.parse(l)}catch(h){i!==void 0?i(h):We(h);return}s._applyTexData(a,c),t&&t(a,c)},n,i),a}createDataTexture(e){let t=new En;return this._applyTexData(t,this.parse(e)),t}_applyTexData(e,t){t.image!==void 0?e.image=t.image:t.data!==void 0&&(e.image.width=t.width,e.image.height=t.height,e.image.data=t.data),e.wrapS=t.wrapS!==void 0?t.wrapS:An,e.wrapT=t.wrapT!==void 0?t.wrapT:An,e.magFilter=t.magFilter!==void 0?t.magFilter:Dt,e.minFilter=t.minFilter!==void 0?t.minFilter:Dt,e.anisotropy=t.anisotropy!==void 0?t.anisotropy:1,t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.mipmaps!==void 0&&(e.mipmaps=t.mipmaps,e.minFilter=ti),t.mipmapCount===1&&(e.minFilter=Dt),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),e.needsUpdate=!0}},tu=class extends ln{constructor(e){super(e)}load(e,t,n,i){let s=new kt,a=new Ar(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},n,i),s}},gi=class extends _t{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Oe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Sl=class extends gi{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(_t.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Oe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},xd=new $e,z0=new D,k0=new D,ds=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new me(512,512),this.mapType=In,this.map=null,this.mapPass=null,this.matrix=new $e,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ai,this._frameExtents=new me(1,1),this._viewportCount=1,this._viewports=[new St(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;z0.setFromMatrixPosition(e.matrixWorld),t.position.copy(z0),k0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(k0),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){xd.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(xd,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,a=i?i.z/s.x:1,o=i?i.w/s.y:1,l=i?i.x/s.x:0,c=i?i.y/s.y:0;e.coordinateSystem===mr||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(xd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},yh=new D,Mh=new rn,Si=new D,ps=class extends _t{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new $e,this.projectionMatrix=new $e,this.projectionMatrixInverse=new $e,this.coordinateSystem=Dn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(yh,Mh,Si),Si.x===1&&Si.y===1&&Si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(yh,Mh,Si.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(yh,Mh,Si),Si.x===1&&Si.y===1&&Si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(yh,Mh,Si.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ur=new D,G0=new me,V0=new me,Jt=class extends ps{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=es*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(jr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return es*2*Math.atan(Math.tan(jr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ur.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ur.x,ur.y).multiplyScalar(-e/ur.z),ur.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ur.x,ur.y).multiplyScalar(-e/ur.z)}getViewSize(e,t){return this.getViewBounds(e,G0,V0),t.subVectors(V0,G0)}setViewOffset(e,t,n,i,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(jr*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*i/l,t-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Pd=class extends ds{constructor(){super(new Jt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=es*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(n!==t.fov||i!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=i,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},bl=class extends gi{constructor(e,t,n=0,i=Math.PI/3,s=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(_t.DEFAULT_UP),this.updateMatrix(),this.target=new _t,this.distance=n,this.angle=i,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new Pd}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Ld=class extends ds{constructor(){super(new Jt(90,1,.5,500)),this.isPointLightShadow=!0}},wl=class extends gi{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Ld}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},ms=class extends ps{constructor(e=-1,t=1,n=1,i=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,a=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Dd=class extends ds{constructor(){super(new ms(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Tl=class extends gi{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_t.DEFAULT_UP),this.updateMatrix(),this.target=new _t,this.shadow=new Dd}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Al=class extends gi{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}},El=class extends gi{constructor(e,t,n=10,i=10){super(e,t),this.isRectAreaLight=!0,this.type="RectAreaLight",this.width=n,this.height=i}get power(){return this.intensity*this.width*this.height*Math.PI}set power(e){this.intensity=e/(this.width*this.height*Math.PI)}copy(e){return super.copy(e),this.width=e.width,this.height=e.height,this}toJSON(e){let t=super.toJSON(e);return t.object.width=this.width,t.object.height=this.height,t}},La=class{constructor(){this.isSphericalHarmonics3=!0,this.coefficients=[];for(let e=0;e<9;e++)this.coefficients.push(new D)}set(e){for(let t=0;t<9;t++)this.coefficients[t].copy(e[t]);return this}zero(){for(let e=0;e<9;e++)this.coefficients[e].set(0,0,0);return this}getAt(e,t){let n=e.x,i=e.y,s=e.z,a=this.coefficients;return t.copy(a[0]).multiplyScalar(.282095),t.addScaledVector(a[1],.488603*i),t.addScaledVector(a[2],.488603*s),t.addScaledVector(a[3],.488603*n),t.addScaledVector(a[4],1.092548*(n*i)),t.addScaledVector(a[5],1.092548*(i*s)),t.addScaledVector(a[6],.315392*(3*s*s-1)),t.addScaledVector(a[7],1.092548*(n*s)),t.addScaledVector(a[8],.546274*(n*n-i*i)),t}getIrradianceAt(e,t){let n=e.x,i=e.y,s=e.z,a=this.coefficients;return t.copy(a[0]).multiplyScalar(.886227),t.addScaledVector(a[1],2*.511664*i),t.addScaledVector(a[2],2*.511664*s),t.addScaledVector(a[3],2*.511664*n),t.addScaledVector(a[4],2*.429043*n*i),t.addScaledVector(a[5],2*.429043*i*s),t.addScaledVector(a[6],.743125*s*s-.247708),t.addScaledVector(a[7],2*.429043*n*s),t.addScaledVector(a[8],.429043*(n*n-i*i)),t}add(e){for(let t=0;t<9;t++)this.coefficients[t].add(e.coefficients[t]);return this}addScaledSH(e,t){for(let n=0;n<9;n++)this.coefficients[n].addScaledVector(e.coefficients[n],t);return this}scale(e){for(let t=0;t<9;t++)this.coefficients[t].multiplyScalar(e);return this}lerp(e,t){for(let n=0;n<9;n++)this.coefficients[n].lerp(e.coefficients[n],t);return this}equals(e){for(let t=0;t<9;t++)if(!this.coefficients[t].equals(e.coefficients[t]))return!1;return!0}copy(e){return this.set(e.coefficients)}clone(){return new this.constructor().copy(this)}fromArray(e,t=0){let n=this.coefficients;for(let i=0;i<9;i++)n[i].fromArray(e,t+i*3);return this}toArray(e=[],t=0){let n=this.coefficients;for(let i=0;i<9;i++)n[i].toArray(e,t+i*3);return e}static getBasisAt(e,t){let n=e.x,i=e.y,s=e.z;t[0]=.282095,t[1]=.488603*i,t[2]=.488603*s,t[3]=.488603*n,t[4]=1.092548*n*i,t[5]=1.092548*i*s,t[6]=.315392*(3*s*s-1),t[7]=1.092548*n*s,t[8]=.546274*(n*n-i*i)}},Cl=class extends gi{constructor(e=new La,t=1){super(void 0,t),this.isLightProbe=!0,this.type="LightProbe",this.sh=e}copy(e){return super.copy(e),this.sh.copy(e.sh),this}toJSON(e){let t=super.toJSON(e);return t.object.sh=this.sh.toArray(),t}},H0={},Rl=class r extends ln{constructor(e){super(e),this.textures={}}load(e,t,n,i){let s=this,a=new ei(s.manager);a.setPriority(s.priority),a.setCache(s.cache),a.setPath(s.path),a.setRequestHeader(s.requestHeader),a.setWithCredentials(s.withCredentials),a.load(e,function(o){try{t(s.parse(JSON.parse(o)))}catch(l){i?i(l):We(l),s.manager.itemError(e)}},n,i)}parse(e){let t=this.createMaterialFromType(e.type);return t.fromJSON(e,this.textures),t}setTextures(e){return this.textures=e,this}createMaterialFromType(e){return r.createMaterialFromType(e)}static createMaterialFromType(e){let n={ShadowMaterial:ul,SpriteMaterial:ua,RawShaderMaterial:wa,ShaderMaterial:Fn,PointsMaterial:pa,MeshPhysicalMaterial:fl,MeshStandardMaterial:Ta,MeshPhongMaterial:dl,MeshToonMaterial:pl,MeshNormalMaterial:ml,MeshLambertMaterial:wr,MeshDepthMaterial:Aa,MeshDistanceMaterial:Ea,MeshBasicMaterial:jn,MeshMatcapMaterial:gl,LineDashedMaterial:xl,LineBasicMaterial:sn,Material:Zt,...H0}[e],i;return n===void 0?(bi(`MaterialLoader: Unknown material type "${e}". Use .registerMaterial() before starting the deserialization process.`),i=new Zt):i=new n,i}static registerMaterial(e,t){H0[e]=t}},Da=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Il=class extends et{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},Pl=class extends ln{constructor(e){super(e)}load(e,t,n,i){let s=this,a=new ei(s.manager);a.setPriority(s.priority),a.setCache(s.cache),a.setPath(s.path),a.setRequestHeader(s.requestHeader),a.setWithCredentials(s.withCredentials),a.load(e,function(o){try{t(s.parse(JSON.parse(o)))}catch(l){i?i(l):We(l),s.manager.itemError(e)}},n,i)}parse(e){let t={},n={};function i(d,p){if(t[p]!==void 0)return t[p];let m=d.interleavedBuffers[p],g=s(d,m.buffer),v=$s(m.type,g),S=new xr(v,m.stride);return S.uuid=m.uuid,m.usage!==void 0&&S.setUsage(m.usage),t[p]=S,S}function s(d,p){if(n[p]!==void 0)return n[p];let m=d.arrayBuffers[p],g=new Uint32Array(m).buffer;return n[p]=g,g}let a=e.isInstancedBufferGeometry?new Il:new et,o=e.data.index;if(o!==void 0){let d=$s(o.type,o.array);a.setIndex(new xt(d,1))}let l=e.data.attributes;for(let d in l){let p=l[d],x;if(p.isInterleavedBufferAttribute){let m=i(e.data,p.data);x=new Zi(m,p.itemSize,p.offset,p.normalized)}else{let m=$s(p.type,p.array),g=p.isInstancedBufferAttribute?Ti:xt;x=new g(m,p.itemSize,p.normalized)}p.name!==void 0&&(x.name=p.name),p.usage!==void 0&&x.setUsage(p.usage),p.gpuType!==void 0&&(x.gpuType=p.gpuType),a.setAttribute(d,x)}let c=e.data.morphAttributes;if(c)for(let d in c){let p=c[d],x=[];for(let m=0,g=p.length;m<g;m++){let v=p[m],S;if(v.isInterleavedBufferAttribute){let y=i(e.data,v.data);S=new Zi(y,v.itemSize,v.offset,v.normalized)}else{let y=$s(v.type,v.array);S=new xt(y,v.itemSize,v.normalized)}v.name!==void 0&&(S.name=v.name),v.usage!==void 0&&S.setUsage(v.usage),v.gpuType!==void 0&&(S.gpuType=v.gpuType),x.push(S)}a.morphAttributes[d]=x}e.data.morphTargetsRelative&&(a.morphTargetsRelative=!0);let f=e.data.groups||e.data.drawcalls||e.data.offsets;if(f!==void 0)for(let d=0,p=f.length;d!==p;++d){let x=f[d];a.addGroup(x.start,x.count,x.materialIndex)}let u=e.data.boundingSphere;return u!==void 0&&(a.boundingSphere=new Yt().fromJSON(u)),e.name&&(a.name=e.name),e.userData&&(a.userData=e.userData),a}},_d={},nu=class extends ln{constructor(e){super(e)}load(e,t,n,i){let s=this,a=this.path===""?Da.extractUrlBase(e):this.path;this.resourcePath=this.resourcePath||a;let o=new ei(this.manager);o.setPriority(this.priority),o.setCache(this.cache),o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,function(l){let c=null;try{c=JSON.parse(l)}catch(f){i!==void 0&&i(f),We("ObjectLoader: Can't parse "+e+".",f.message);return}let h=c.metadata;if(h===void 0||h.type===void 0||h.type.toLowerCase()==="geometry"){i!==void 0&&i(new Error("THREE.ObjectLoader: Can't load "+e)),We("ObjectLoader: Can't load "+e);return}s.parse(c,t)},n,i)}async loadAsync(e,t){let n=this,i=this.path===""?Da.extractUrlBase(e):this.path;this.resourcePath=this.resourcePath||i;let s=new ei(this.manager);s.setPriority(this.priority),s.setCache(this.cache),s.setPath(this.path),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials);let a=await s.loadAsync(e,t),o;try{o=JSON.parse(a)}catch(c){throw new Error("THREE.ObjectLoader: Can't parse "+e+". "+c.message)}let l=o.metadata;if(l===void 0||l.type===void 0||l.type.toLowerCase()==="geometry")throw new Error("THREE.ObjectLoader: Can't load "+e);return await n.parseAsync(o)}parse(e,t){let n=this.parseAnimations(e.animations),i=this.parseShapes(e.shapes),s=this.parseGeometries(e.geometries,i),a=this.parseImages(e.images,function(){t!==void 0&&t(c)}),o=this.parseTextures(e.textures,a),l=this.parseMaterials(e.materials,o),c=this.parseObject(e.object,s,l,o,n),h=this.parseSkeletons(e.skeletons,c);if(this.bindSkeletons(c,h),this.bindLightTargets(c),t!==void 0){let f=!1;for(let u in a)if(a[u].data instanceof HTMLImageElement){f=!0;break}f===!1&&t(c)}return c}async parseAsync(e){let t=this.parseAnimations(e.animations),n=this.parseShapes(e.shapes),i=this.parseGeometries(e.geometries,n),s=await this.parseImagesAsync(e.images),a=this.parseTextures(e.textures,s),o=this.parseMaterials(e.materials,a),l=this.parseObject(e.object,i,o,a,t),c=this.parseSkeletons(e.skeletons,l);return this.bindSkeletons(l,c),this.bindLightTargets(l),l}static registerGeometry(e,t){_d[e]=t}parseShapes(e){let t={};if(e!==void 0)for(let n=0,i=e.length;n<i;n++){let s=new Sr().fromJSON(e[n]);t[s.uuid]=s}return t}parseSkeletons(e,t){let n={},i={};if(t.traverse(function(s){s.isBone&&(i[s.uuid]=s)}),e!==void 0)for(let s=0,a=e.length;s<a;s++){let o=new ko().fromJSON(e[s],i);n[o.uuid]=o}return n}parseGeometries(e,t){let n={};if(e!==void 0){let i=new Pl;for(let s=0,a=e.length;s<a;s++){let o,l=e[s];switch(l.type){case"BufferGeometry":case"InstancedBufferGeometry":o=i.parse(l);break;default:l.type in N0?o=N0[l.type].fromJSON(l,t):l.type in _d?o=_d[l.type].fromJSON(l,t):De(`ObjectLoader: Unknown geometry type "${l.type}". Use .registerGeometry() before starting the deserialization process.`)}o.uuid=l.uuid,l.name!==void 0&&(o.name=l.name),l.userData!==void 0&&(o.userData=l.userData),n[l.uuid]=o}}return n}parseMaterials(e,t){let n={},i={};if(e!==void 0){let s=new Rl;s.setTextures(t);for(let a=0,o=e.length;a<o;a++){let l=e[a];n[l.uuid]===void 0&&(n[l.uuid]=s.parse(l)),i[l.uuid]=n[l.uuid]}}return i}parseAnimations(e){let t={};if(e!==void 0)for(let n=0;n<e.length;n++){let i=e[n],s=Tr.parse(i);t[s.uuid]=s}return t}parseImages(e,t){let n=this,i={},s;function a(l){return l=n.manager.resolveURL(l),n.manager.itemStart(l),s.load(l,function(){n.manager.itemEnd(l)},void 0,function(){n.manager.itemError(l),n.manager.itemEnd(l)})}function o(l){if(typeof l=="string"){let c=l,h=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(c)?c:n.resourcePath+c;return a(h)}else return l.data?{data:$s(l.type,l.data),width:l.width,height:l.height}:null}if(e!==void 0&&e.length>0){let l=new Pa(t);s=new Ar(l),s.setPriority(this.priority),s.setCache(this.cache),s.setCrossOrigin(this.crossOrigin);for(let c=0,h=e.length;c<h;c++){let f=e[c],u=f.url;if(Array.isArray(u)){let d=[];for(let p=0,x=u.length;p<x;p++){let m=u[p],g=o(m);g!==null&&(g instanceof HTMLImageElement?d.push(g):d.push(new En(g.data,g.width,g.height)))}i[f.uuid]=new Gn(d)}else{let d=o(f.url);i[f.uuid]=new Gn(d)}}}return i}async parseImagesAsync(e){let t=this,n={},i;async function s(a){if(typeof a=="string"){let o=a,l=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(o)?o:t.resourcePath+o;return await i.loadAsync(l)}else return a.data?{data:$s(a.type,a.data),width:a.width,height:a.height}:null}if(e!==void 0&&e.length>0){i=new Ar(this.manager),i.setPriority(this.priority),i.setCache(this.cache),i.setCrossOrigin(this.crossOrigin);for(let a=0,o=e.length;a<o;a++){let l=e[a],c=l.url;if(Array.isArray(c)){let h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f],p=await s(d);p!==null&&(p instanceof HTMLImageElement?h.push(p):h.push(new En(p.data,p.width,p.height)))}n[l.uuid]=new Gn(h)}else{let h=await s(l.url);n[l.uuid]=new Gn(h)}}}return n}parseTextures(e,t){function n(s,a){return typeof s=="number"?s:(De("ObjectLoader.parseTexture: Constant should be in numeric form.",s),a[s])}let i={};if(e!==void 0)for(let s=0,a=e.length;s<a;s++){let o=e[s];o.image===void 0&&De('ObjectLoader: No "image" specified for',o.uuid),t[o.image]===void 0&&De("ObjectLoader: Undefined image",o.image);let l=t[o.image],c=l.data,h;Array.isArray(c)?(h=new _r,c.length===6&&(h.needsUpdate=!0)):(c&&c.data?h=new En:h=new kt,c&&(h.needsUpdate=!0)),h.source=l,h.uuid=o.uuid,o.name!==void 0&&(h.name=o.name),o.mapping!==void 0&&(h.mapping=n(o.mapping,cy)),o.channel!==void 0&&(h.channel=o.channel),o.offset!==void 0&&h.offset.fromArray(o.offset),o.repeat!==void 0&&h.repeat.fromArray(o.repeat),o.center!==void 0&&h.center.fromArray(o.center),o.rotation!==void 0&&(h.rotation=o.rotation),o.wrap!==void 0&&(h.wrapS=n(o.wrap[0],W0),h.wrapT=n(o.wrap[1],W0)),o.format!==void 0&&(h.format=o.format),o.internalFormat!==void 0&&(h.internalFormat=o.internalFormat),o.type!==void 0&&(h.type=o.type),o.colorSpace!==void 0&&(h.colorSpace=o.colorSpace),o.minFilter!==void 0&&(h.minFilter=n(o.minFilter,X0)),o.magFilter!==void 0&&(h.magFilter=n(o.magFilter,X0)),o.anisotropy!==void 0&&(h.anisotropy=o.anisotropy),o.flipY!==void 0&&(h.flipY=o.flipY),o.generateMipmaps!==void 0&&(h.generateMipmaps=o.generateMipmaps),o.mipmapsAutoUpdate!==void 0&&(h.mipmapsAutoUpdate=o.mipmapsAutoUpdate),o.premultiplyAlpha!==void 0&&(h.premultiplyAlpha=o.premultiplyAlpha),o.unpackAlignment!==void 0&&(h.unpackAlignment=o.unpackAlignment),o.compareFunction!==void 0&&(h.compareFunction=o.compareFunction),o.normalized!==void 0&&(h.normalized=o.normalized),o.userData!==void 0&&(h.userData=o.userData),i[o.uuid]=h}return i}parseObject(e,t,n,i,s){let a;function o(u){return t[u]===void 0&&De("ObjectLoader: Undefined geometry",u),t[u]}function l(u){if(u!==void 0){if(Array.isArray(u)){let d=[];for(let p=0,x=u.length;p<x;p++){let m=u[p];n[m]===void 0&&De("ObjectLoader: Undefined material",m),d.push(n[m])}return d}return n[u]===void 0&&De("ObjectLoader: Undefined material",u),n[u]}}function c(u){return i[u]===void 0&&De("ObjectLoader: Undefined texture",u),i[u]}let h,f;switch(e.type){case"Scene":a=new Fo,e.background!==void 0&&(Number.isInteger(e.background)?a.background=new Oe(e.background):a.background=c(e.background)),e.environment!==void 0&&(a.environment=c(e.environment)),e.fog!==void 0&&(e.fog.type==="Fog"?a.fog=new Uo(e.fog.color,e.fog.near,e.fog.far):e.fog.type==="FogExp2"&&(a.fog=new No(e.fog.color,e.fog.density)),e.fog.name!==""&&(a.fog.name=e.fog.name)),e.backgroundBlurriness!==void 0&&(a.backgroundBlurriness=e.backgroundBlurriness),e.backgroundIntensity!==void 0&&(a.backgroundIntensity=e.backgroundIntensity),e.backgroundRotation!==void 0&&a.backgroundRotation.fromArray(e.backgroundRotation),e.environmentIntensity!==void 0&&(a.environmentIntensity=e.environmentIntensity),e.environmentRotation!==void 0&&a.environmentRotation.fromArray(e.environmentRotation);break;case"PerspectiveCamera":a=new Jt(e.fov,e.aspect,e.near,e.far),e.focus!==void 0&&(a.focus=e.focus),e.zoom!==void 0&&(a.zoom=e.zoom),e.filmGauge!==void 0&&(a.filmGauge=e.filmGauge),e.filmOffset!==void 0&&(a.filmOffset=e.filmOffset),e.view!==void 0&&(a.view=Object.assign({},e.view));break;case"OrthographicCamera":a=new ms(e.left,e.right,e.top,e.bottom,e.near,e.far),e.zoom!==void 0&&(a.zoom=e.zoom),e.view!==void 0&&(a.view=Object.assign({},e.view));break;case"AmbientLight":a=new Al(e.color,e.intensity);break;case"DirectionalLight":a=new Tl(e.color,e.intensity),a.target=e.target||"";break;case"PointLight":a=new wl(e.color,e.intensity,e.distance,e.decay);break;case"RectAreaLight":a=new El(e.color,e.intensity,e.width,e.height);break;case"SpotLight":a=new bl(e.color,e.intensity,e.distance,e.angle,e.penumbra,e.decay),a.target=e.target||"",e.map!==void 0&&(a.map=c(e.map));break;case"HemisphereLight":a=new Sl(e.color,e.groundColor,e.intensity);break;case"LightProbe":let u=new La().fromArray(e.sh);a=new Cl(u,e.intensity);break;case"SkinnedMesh":h=o(e.geometry),f=l(e.material),a=new zo(h,f),e.bindMode!==void 0&&(a.bindMode=e.bindMode),e.bindMatrix!==void 0&&a.bindMatrix.fromArray(e.bindMatrix),e.skeleton!==void 0&&(a.skeleton=e.skeleton);break;case"Mesh":h=o(e.geometry),f=l(e.material),a=new Pt(h,f);break;case"InstancedMesh":h=o(e.geometry),f=l(e.material);let d=e.count,p=e.instanceMatrix,x=e.instanceColor;a=new Go(h,f,d),a.instanceMatrix=new Ti(new Float32Array(p.array),16),x!==void 0&&(a.instanceColor=new Ti(new Float32Array(x.array),x.itemSize));break;case"BatchedMesh":h=o(e.geometry),f=l(e.material),a=new Vo(e.maxInstanceCount,e.maxVertexCount,e.maxIndexCount,f),a.geometry=h,a.perObjectFrustumCulled=e.perObjectFrustumCulled,a.sortObjects=e.sortObjects,a._drawRanges=e.drawRanges,a._reservedRanges=e.reservedRanges,a._geometryInfo=e.geometryInfo.map(m=>{let g=null,v=null;return m.boundingBox!==void 0&&(g=new Kt().fromJSON(m.boundingBox)),m.boundingSphere!==void 0&&(v=new Yt().fromJSON(m.boundingSphere)),{...m,boundingBox:g,boundingSphere:v}}),a._instanceInfo=e.instanceInfo,a._availableInstanceIds=e.availableInstanceIds,a._availableGeometryIds=e.availableGeometryIds,a._nextIndexStart=e.nextIndexStart,a._nextVertexStart=e.nextVertexStart,a._geometryCount=e.geometryCount,a._maxInstanceCount=e.maxInstanceCount,a._maxVertexCount=e.maxVertexCount,a._maxIndexCount=e.maxIndexCount,a._geometryInitialized=e.geometryInitialized,a._matricesTexture=c(e.matricesTexture.uuid),a._indirectTexture=c(e.indirectTexture.uuid),e.colorsTexture!==void 0&&(a._colorsTexture=c(e.colorsTexture.uuid)),e.boundingSphere!==void 0&&(a.boundingSphere=new Yt().fromJSON(e.boundingSphere)),e.boundingBox!==void 0&&(a.boundingBox=new Kt().fromJSON(e.boundingBox));break;case"LOD":a=new Bo;break;case"Line":a=new mi(o(e.geometry),l(e.material));break;case"LineLoop":a=new Ho(o(e.geometry),l(e.material));break;case"LineSegments":a=new Vn(o(e.geometry),l(e.material));break;case"PointCloud":case"Points":a=new Wo(o(e.geometry),l(e.material));break;case"Sprite":a=new Oo(l(e.material)),e.center!==void 0&&a.center.fromArray(e.center);break;case"Group":a=new di;break;case"Bone":a=new fa;break;default:a=new _t}if(a.uuid=e.uuid,e.name!==void 0&&(a.name=e.name),e.pivot!==void 0&&(a.pivot=new D().fromArray(e.pivot)),e.matrix!==void 0?(a.matrix.fromArray(e.matrix),e.matrixAutoUpdate!==void 0&&(a.matrixAutoUpdate=e.matrixAutoUpdate),a.matrixAutoUpdate&&(a.matrix.decompose(a.position,a.quaternion,a.scale),a.pivot!==null&&a.position.copy(a.pivot).applyMatrix4(a.matrix).sub(a.pivot))):(e.position!==void 0&&a.position.fromArray(e.position),e.rotation!==void 0&&a.rotation.fromArray(e.rotation),e.quaternion!==void 0&&a.quaternion.fromArray(e.quaternion),e.scale!==void 0&&a.scale.fromArray(e.scale)),e.up!==void 0&&a.up.fromArray(e.up),e.morphTargetDictionary!==void 0&&(a.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),e.morphTargetInfluences!==void 0&&(a.morphTargetInfluences=e.morphTargetInfluences.slice()),e.castShadow!==void 0&&(a.castShadow=e.castShadow),e.receiveShadow!==void 0&&(a.receiveShadow=e.receiveShadow),e.shadow&&(e.shadow.intensity!==void 0&&(a.shadow.intensity=e.shadow.intensity),e.shadow.bias!==void 0&&(a.shadow.bias=e.shadow.bias),e.shadow.normalBias!==void 0&&(a.shadow.normalBias=e.shadow.normalBias),e.shadow.radius!==void 0&&(a.shadow.radius=e.shadow.radius),e.shadow.blurSamples!==void 0&&(a.shadow.blurSamples=e.shadow.blurSamples),e.shadow.focus!==void 0&&(a.shadow.focus=e.shadow.focus),e.shadow.aspect!==void 0&&(a.shadow.aspect=e.shadow.aspect),e.shadow.mapSize!==void 0&&a.shadow.mapSize.fromArray(e.shadow.mapSize),e.shadow.mapType!==void 0&&(a.shadow.mapType=e.shadow.mapType),e.shadow.camera!==void 0&&(a.shadow.camera=this.parseObject(e.shadow.camera))),e.visible!==void 0&&(a.visible=e.visible),e.frustumCulled!==void 0&&(a.frustumCulled=e.frustumCulled),e.renderOrder!==void 0&&(a.renderOrder=e.renderOrder),e.static!==void 0&&(a.static=e.static),e.userData!==void 0&&(a.userData=e.userData),e.layers!==void 0&&(a.layers.mask=e.layers),e.children!==void 0){let u=e.children;for(let d=0;d<u.length;d++)a.add(this.parseObject(u[d],t,n,i,s))}if(e.animations!==void 0){let u=e.animations;for(let d=0;d<u.length;d++){let p=u[d];a.animations.push(s[p])}}if(e.type==="LOD"){e.autoUpdate!==void 0&&(a.autoUpdate=e.autoUpdate);let u=e.levels;for(let d=0;d<u.length;d++){let p=u[d],x=a.getObjectByProperty("uuid",p.object);x!==void 0&&a.addLevel(x,p.distance,p.hysteresis)}}return a}bindSkeletons(e,t){Object.keys(t).length!==0&&e.traverse(function(n){if(n.isSkinnedMesh===!0&&n.skeleton!==void 0){let i=t[n.skeleton];i===void 0?De("ObjectLoader: No skeleton found with UUID:",n.skeleton):n.bind(i,n.bindMatrix)}})}bindLightTargets(e){e.traverse(function(t){if(t.isDirectionalLight||t.isSpotLight){let n=t.target,i=e.getObjectByProperty("uuid",n);i!==void 0?t.target=i:t.target=new _t}})}},cy={UVMapping:Bl,CubeReflectionMapping:Ii,CubeRefractionMapping:Rr,EquirectangularReflectionMapping:Oa,EquirectangularRefractionMapping:Ba},W0={RepeatWrapping:ea,ClampToEdgeWrapping:An,MirroredRepeatWrapping:ta},X0={NearestFilter:zt,NearestMipmapNearestFilter:ju,NearestMipmapLinearFilter:vs,LinearFilter:Dt,LinearMipmapNearestFilter:za,LinearMipmapLinearFilter:ti},vd=new WeakMap,iu=class extends ln{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&De("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&De("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=pi.get(`image-bitmap:${e}`);if(a!==void 0){if(s.manager.itemStart(e),a.then){a.then(c=>{vd.has(a)===!0?(i&&i(vd.get(a)),s.manager.itemError(e),s.manager.itemEnd(e)):(t&&t(c),s.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},s.options,{colorSpaceConversion:"none"}))}).then(function(c){return pi.add(`image-bitmap:${e}`,c),t&&t(c),s.manager.itemEnd(e),c}).catch(function(c){i&&i(c),vd.set(l,c),pi.remove(`image-bitmap:${e}`),s.manager.itemError(e),s.manager.itemEnd(e)});pi.add(`image-bitmap:${e}`,l),s.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Sh,Na=class{static getContext(){return Sh===void 0&&(Sh=new(window.AudioContext||window.webkitAudioContext)),Sh}static setContext(e){Sh=e}},ru=class extends ln{constructor(e){super(e)}load(e,t,n,i){let s=this,a=new ei(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setResponseType("arraybuffer"),a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(e,function(l){try{let c=l.slice(0),h=Na.getContext(),f=e+"#decode";s.manager.itemStart(f),h.decodeAudioData(c,function(u){t(u),s.manager.itemEnd(f)}).catch(function(u){o(u),s.manager.itemEnd(f)})}catch(c){o(c)}},n,i);function o(l){i?i(l):We(l),s.manager.itemError(e)}}},q0=new $e,Y0=new $e,Xr=new $e,su=class{constructor(){this.type="StereoCamera",this.aspect=1,this.eyeSep=.064,this.cameraL=new Jt,this.cameraL.layers.enable(1),this.cameraL.matrixAutoUpdate=!1,this.cameraR=new Jt,this.cameraR.layers.enable(2),this.cameraR.matrixAutoUpdate=!1,this._cache={focus:null,fov:null,aspect:null,near:null,far:null,zoom:null,eyeSep:null}}update(e){let t=this._cache;if(t.focus!==e.focus||t.fov!==e.fov||t.aspect!==e.aspect*this.aspect||t.near!==e.near||t.far!==e.far||t.zoom!==e.zoom||t.eyeSep!==this.eyeSep){t.focus=e.focus,t.fov=e.fov,t.aspect=e.aspect*this.aspect,t.near=e.near,t.far=e.far,t.zoom=e.zoom,t.eyeSep=this.eyeSep,Xr.copy(e.projectionMatrix);let i=t.eyeSep/2,s=i*t.near/t.focus,a=t.near*Math.tan(jr*t.fov*.5)/t.zoom,o,l;Y0.elements[12]=-i,q0.elements[12]=i,o=-a*t.aspect+s,l=a*t.aspect+s,Xr.elements[0]=2*t.near/(l-o),Xr.elements[8]=(l+o)/(l-o),this.cameraL.projectionMatrix.copy(Xr),o=-a*t.aspect-s,l=a*t.aspect-s,Xr.elements[0]=2*t.near/(l-o),Xr.elements[8]=(l+o)/(l-o),this.cameraR.projectionMatrix.copy(Xr)}this.cameraL.matrix.copy(e.matrixWorld).multiply(Y0),this.cameraL.matrixWorldNeedsUpdate=!0,this.cameraR.matrix.copy(e.matrixWorld).multiply(q0),this.cameraR.matrixWorldNeedsUpdate=!0}},Ys=-90,Zs=1,gs=class extends _t{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Jt(Ys,Zs,e,t);i.layers=this.layers,this.add(i);let s=new Jt(Ys,Zs,e,t);s.layers=this.layers,this.add(s);let a=new Jt(Ys,Zs,e,t);a.layers=this.layers,this.add(a);let o=new Jt(Ys,Zs,e,t);o.layers=this.layers,this.add(o);let l=new Jt(Ys,Zs,e,t);l.layers=this.layers,this.add(l);let c=new Jt(Ys,Zs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,a,o,l]=t;for(let c of t)this.remove(c);if(e===Dn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===mr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,h]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,1,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(f,u,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Ll=class extends Jt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Dl=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=hy.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function hy(){this._document.hidden===!1&&this.reset()}var qr=new D,yd=new rn,uy=new D,Yr=new D,Zr=new D,au=class extends _t{constructor(){super(),this.type="AudioListener",this.context=Na.getContext(),this.gain=this.context.createGain(),this.gain.connect(this.context.destination),this.filter=null,this.timeDelta=0,this._timer=new Dl}getInput(){return this.gain}removeFilter(){return this.filter!==null&&(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination),this.gain.connect(this.context.destination),this.filter=null),this}getFilter(){return this.filter}setFilter(e){return this.filter!==null?(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination)):this.gain.disconnect(this.context.destination),this.filter=e,this.gain.connect(this.filter),this.filter.connect(this.context.destination),this}getMasterVolume(){return this.gain.gain.value}setMasterVolume(e){return this.gain.gain.setTargetAtTime(e,this.context.currentTime,.01),this}updateMatrixWorld(e){super.updateMatrixWorld(e),this._timer.update();let t=this.context.listener;if(this.timeDelta=this._timer.getDelta(),this.matrixWorld.decompose(qr,yd,uy),Yr.set(0,0,-1).applyQuaternion(yd),Zr.set(0,1,0).applyQuaternion(yd),t.positionX){let n=this.context.currentTime+this.timeDelta;t.positionX.linearRampToValueAtTime(qr.x,n),t.positionY.linearRampToValueAtTime(qr.y,n),t.positionZ.linearRampToValueAtTime(qr.z,n),t.forwardX.linearRampToValueAtTime(Yr.x,n),t.forwardY.linearRampToValueAtTime(Yr.y,n),t.forwardZ.linearRampToValueAtTime(Yr.z,n),t.upX.linearRampToValueAtTime(Zr.x,n),t.upY.linearRampToValueAtTime(Zr.y,n),t.upZ.linearRampToValueAtTime(Zr.z,n)}else t.setPosition(qr.x,qr.y,qr.z),t.setOrientation(Yr.x,Yr.y,Yr.z,Zr.x,Zr.y,Zr.z)}},Nl=class extends _t{constructor(e){super(),this.type="Audio",this.listener=e,this.context=e.context,this.gain=this.context.createGain(),this.gain.connect(e.getInput()),this.autoplay=!1,this.buffer=null,this.detune=0,this.loop=!1,this.loopStart=0,this.loopEnd=0,this.offset=0,this.duration=void 0,this.playbackRate=1,this.isPlaying=!1,this.hasPlaybackControl=!0,this.source=null,this.sourceType="empty",this._startedAt=0,this._progress=0,this._connected=!1,this.filters=[]}getOutput(){return this.gain}setNodeSource(e){return this.hasPlaybackControl=!1,this.sourceType="audioNode",this.source=e,this.connect(),this}setMediaElementSource(e){return this.hasPlaybackControl=!1,this.sourceType="mediaNode",this.source=this.context.createMediaElementSource(e),this.connect(),this}setMediaStreamSource(e){return this.hasPlaybackControl=!1,this.sourceType="mediaStreamNode",this.source=this.context.createMediaStreamSource(e),this.connect(),this}setBuffer(e){return this.buffer=e,this.sourceType="buffer",this.autoplay&&this.play(),this}play(e=0){if(this.isPlaying===!0){De("Audio: Audio is already playing.");return}if(this.hasPlaybackControl===!1){De("Audio: this Audio has no playback control.");return}this._startedAt=this.context.currentTime+e;let t=this.context.createBufferSource();return t.buffer=this.buffer,t.loop=this.loop,t.loopStart=this.loopStart,t.loopEnd=this.loopEnd,t.onended=this.onEnded.bind(this),t.start(this._startedAt,this._progress+this.offset,this.duration),this.isPlaying=!0,this.source=t,this.setDetune(this.detune),this.setPlaybackRate(this.playbackRate),this.connect()}pause(){if(this.hasPlaybackControl===!1){De("Audio: this Audio has no playback control.");return}return this.isPlaying===!0&&(this._progress+=Math.max(this.context.currentTime-this._startedAt,0)*this.playbackRate,this.loop===!0&&(this._progress=this._progress%(this.duration||this.buffer.duration)),this.source.stop(),this.source.onended=null,this.isPlaying=!1),this}stop(e=0){if(this.hasPlaybackControl===!1){De("Audio: this Audio has no playback control.");return}return this._progress=0,this.source!==null&&(this.source.stop(this.context.currentTime+e),this.source.onended=null),this.isPlaying=!1,this}connect(){if(this.filters.length>0){this.source.connect(this.filters[0]);for(let e=1,t=this.filters.length;e<t;e++)this.filters[e-1].connect(this.filters[e]);this.filters[this.filters.length-1].connect(this.getOutput())}else this.source.connect(this.getOutput());return this._connected=!0,this}disconnect(){if(this._connected!==!1){if(this.filters.length>0){this.source.disconnect(this.filters[0]);for(let e=1,t=this.filters.length;e<t;e++)this.filters[e-1].disconnect(this.filters[e]);this.filters[this.filters.length-1].disconnect(this.getOutput())}else this.source.disconnect(this.getOutput());return this._connected=!1,this}}getFilters(){return this.filters}setFilters(e){return e||(e=[]),this._connected===!0?(this.disconnect(),this.filters=e.slice(),this.connect()):this.filters=e.slice(),this}setDetune(e){return this.detune=e,this.isPlaying===!0&&this.source.detune!==void 0&&this.source.detune.setTargetAtTime(this.detune,this.context.currentTime,.01),this}getDetune(){return this.detune}getFilter(){return this.getFilters()[0]}setFilter(e){return this.setFilters(e?[e]:[])}setPlaybackRate(e){if(this.hasPlaybackControl===!1){De("Audio: this Audio has no playback control.");return}return this.playbackRate=e,this.isPlaying===!0&&this.source.playbackRate.setTargetAtTime(this.playbackRate,this.context.currentTime,.01),this}getPlaybackRate(){return this.playbackRate}onEnded(){this.isPlaying=!1,this._progress=0}getLoop(){return this.hasPlaybackControl===!1?(De("Audio: this Audio has no playback control."),!1):this.loop}setLoop(e){if(this.hasPlaybackControl===!1){De("Audio: this Audio has no playback control.");return}return this.loop=e,this.isPlaying===!0&&(this.source.loop=this.loop),this}setLoopStart(e){return this.loopStart=e,this}setLoopEnd(e){return this.loopEnd=e,this}getVolume(){return this.gain.gain.value}setVolume(e){return this.gain.gain.setTargetAtTime(e,this.context.currentTime,.01),this}copy(e,t){return super.copy(e,t),e.sourceType!=="buffer"?(De("Audio: Audio source type cannot be copied."),this):(this.autoplay=e.autoplay,this.buffer=e.buffer,this.detune=e.detune,this.loop=e.loop,this.loopStart=e.loopStart,this.loopEnd=e.loopEnd,this.offset=e.offset,this.duration=e.duration,this.playbackRate=e.playbackRate,this.hasPlaybackControl=e.hasPlaybackControl,this.sourceType=e.sourceType,this.filters=e.filters.slice(),this)}clone(e){return new this.constructor(this.listener).copy(this,e)}},Jr=new D,Z0=new rn,fy=new D,Kr=new D,ou=class extends Nl{constructor(e){super(e),this.panner=this.context.createPanner(),this.panner.panningModel="HRTF",this.panner.connect(this.gain)}connect(){return super.connect(),this.panner.connect(this.gain),this}disconnect(){return super.disconnect(),this.panner.disconnect(this.gain),this}getOutput(){return this.panner}getRefDistance(){return this.panner.refDistance}setRefDistance(e){return this.panner.refDistance=e,this}getRolloffFactor(){return this.panner.rolloffFactor}setRolloffFactor(e){return this.panner.rolloffFactor=e,this}getDistanceModel(){return this.panner.distanceModel}setDistanceModel(e){return this.panner.distanceModel=e,this}getMaxDistance(){return this.panner.maxDistance}setMaxDistance(e){return this.panner.maxDistance=e,this}setDirectionalCone(e,t,n){return this.panner.coneInnerAngle=e,this.panner.coneOuterAngle=t,this.panner.coneOuterGain=n,this}updateMatrixWorld(e){if(super.updateMatrixWorld(e),this.hasPlaybackControl===!0&&this.isPlaying===!1)return;this.matrixWorld.decompose(Jr,Z0,fy),Kr.set(0,0,1).applyQuaternion(Z0);let t=this.panner;if(t.positionX){let n=this.context.currentTime+this.listener.timeDelta;t.positionX.linearRampToValueAtTime(Jr.x,n),t.positionY.linearRampToValueAtTime(Jr.y,n),t.positionZ.linearRampToValueAtTime(Jr.z,n),t.orientationX.linearRampToValueAtTime(Kr.x,n),t.orientationY.linearRampToValueAtTime(Kr.y,n),t.orientationZ.linearRampToValueAtTime(Kr.z,n)}else t.setPosition(Jr.x,Jr.y,Jr.z),t.setOrientation(Kr.x,Kr.y,Kr.z)}},lu=class{constructor(e,t=2048){this.analyser=e.context.createAnalyser(),this.analyser.fftSize=t,this.data=new Uint8Array(this.analyser.frequencyBinCount),e.getOutput().connect(this.analyser)}getFrequencyData(){return this.analyser.getByteFrequencyData(this.data),this.data}getAverageFrequency(){let e=0,t=this.getFrequencyData();for(let n=0;n<t.length;n++)e+=t[n];return e/t.length}},Ul=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let i,s,a;switch(t){case"quaternion":i=this._slerp,s=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,s=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,s=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=s,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,i=this.valueSize,s=e*i+i,a=this.cumulativeWeight;if(a===0){for(let o=0;o!==i;++o)n[s+o]=n[o];a=t}else{a+=t;let o=t/a;this._mixBufferRegion(n,s,0,o,i)}this.cumulativeWeight=a}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,i=e*t+t,s=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,s<1){let l=t*this._origIndex;this._mixBufferRegion(n,i,l,1-s,t)}a>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){o.setValue(n,i);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let s=n,a=i;s!==a;++s)t[s]=t[i+s%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,s){if(i>=.5)for(let a=0;a!==s;++a)e[t+a]=e[n+a]}_slerp(e,t,n,i){rn.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,s){let a=this._workIndex*s;rn.multiplyQuaternionsFlat(e,a,e,t,e,n),rn.slerpFlat(e,t,e,t,e,a,i)}_lerp(e,t,n,i,s){let a=1-i;for(let o=0;o!==s;++o){let l=t+o;e[l]=e[l]*a+e[n+o]*i}}_lerpAdditive(e,t,n,i,s){for(let a=0;a!==s;++a){let o=t+a;e[o]=e[o]+e[n+a]*i}}},Rp="\\[\\]\\.:\\/",dy=new RegExp("["+Rp+"]","g"),Ip="[^"+Rp+"]",py="[^"+Rp.replace("\\.","")+"]",my=/((?:WC+[\/:])*)/.source.replace("WC",Ip),gy=/(WCOD+)?/.source.replace("WCOD",py),xy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ip),_y=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ip),vy=new RegExp("^"+my+gy+xy+_y+"$"),yy=["material","materials","bones","map"],Nd=class{constructor(e,t,n){let i=n||Mt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Mt=class r{constructor(e,t,n){this.path=t,this.parsedPath=n||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,n):new r(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(dy,"")}static parseTrackName(e){let t=vy.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);yy.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,s=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){De("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){We("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){We("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){We("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){We("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){We("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){We("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){We("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[i];if(a===void 0){let c=t.nodeName;We("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){We("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){We("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Mt.Composite=Nd;Mt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Mt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Mt.prototype.GetterByBindingType=[Mt.prototype._getValue_direct,Mt.prototype._getValue_array,Mt.prototype._getValue_arrayElement,Mt.prototype._getValue_toArray];Mt.prototype.SetterByBindingTypeAndVersioning=[[Mt.prototype._setValue_direct,Mt.prototype._setValue_direct_setNeedsUpdate,Mt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_array,Mt.prototype._setValue_array_setNeedsUpdate,Mt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_arrayElement,Mt.prototype._setValue_arrayElement_setNeedsUpdate,Mt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_fromArray,Mt.prototype._setValue_fromArray_setNeedsUpdate,Mt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var cu=class{constructor(){this.isAnimationObjectGroup=!0,this.uuid=ii(),this._objects=Array.prototype.slice.call(arguments),this.nCachedObjects_=0;let e={};this._indicesByUUID=e;for(let n=0,i=arguments.length;n!==i;++n)e[arguments[n].uuid]=n;this._paths=[],this._parsedPaths=[],this._bindings=[],this._bindingsIndicesByPath={};let t=this;this.stats={objects:{get total(){return t._objects.length},get inUse(){return this.total-t.nCachedObjects_}},get bindingsPerObject(){return t._bindings.length}}}add(){let e=this._objects,t=this._indicesByUUID,n=this._paths,i=this._parsedPaths,s=this._bindings,a=s.length,o,l=e.length,c=this.nCachedObjects_;for(let h=0,f=arguments.length;h!==f;++h){let u=arguments[h],d=u.uuid,p=t[d];if(p===void 0){p=l++,t[d]=p,e.push(u);for(let x=0,m=a;x!==m;++x)s[x].push(new Mt(u,n[x],i[x]))}else if(p<c){o=e[p];let x=--c,m=e[x];t[m.uuid]=p,e[p]=m,t[d]=x,e[x]=u;for(let g=0,v=a;g!==v;++g){let S=s[g],y=S[x],T=S[p];S[p]=y,T===void 0&&(T=new Mt(u,n[g],i[g])),S[x]=T}}else e[p]!==o&&We("AnimationObjectGroup: Different objects with the same UUID detected. Clean the caches or recreate your infrastructure when reloading scenes.")}this.nCachedObjects_=c}remove(){let e=this._objects,t=this._indicesByUUID,n=this._bindings,i=n.length,s=this.nCachedObjects_;for(let a=0,o=arguments.length;a!==o;++a){let l=arguments[a],c=l.uuid,h=t[c];if(h!==void 0&&h>=s){let f=s++,u=e[f];t[u.uuid]=h,e[h]=u,t[c]=f,e[f]=l;for(let d=0,p=i;d!==p;++d){let x=n[d],m=x[f],g=x[h];x[h]=m,x[f]=g}}}this.nCachedObjects_=s}uncache(){let e=this._objects,t=this._indicesByUUID,n=this._bindings,i=n.length,s=this.nCachedObjects_,a=e.length;for(let o=0,l=arguments.length;o!==l;++o){let c=arguments[o],h=c.uuid,f=t[h];if(f!==void 0)if(delete t[h],f<s){let u=--s,d=e[u],p=--a,x=e[p];f!==u&&(t[d.uuid]=f),e[f]=d,u!==p&&(t[x.uuid]=u),e[u]=x,e.pop();for(let m=0,g=i;m!==g;++m){let v=n[m],S=v[u],y=v[p];v[f]=S,v[u]=y,v.pop()}}else{let u=--a,d=e[u];f!==u&&(t[d.uuid]=f),e[f]=d,e.pop();for(let p=0,x=i;p!==x;++p){let m=n[p];m[f]=m[u],m.pop()}}}this.nCachedObjects_=s}subscribe_(e,t){let n=this._bindingsIndicesByPath,i=n[e],s=this._bindings;if(i!==void 0)return s[i];let a=this._paths,o=this._parsedPaths,l=this._objects,c=l.length,h=this.nCachedObjects_,f=new Array(c);i=s.length,n[e]=i,a.push(e),o.push(t),s.push(f);for(let u=h,d=l.length;u!==d;++u){let p=l[u];f[u]=new Mt(p,e,t)}return f}unsubscribe_(e){let t=this._bindingsIndicesByPath,n=t[e];if(n!==void 0){let i=this._paths,s=this._parsedPaths,a=this._bindings,o=a.length-1,l=a[o],c=i[o];t[c]=n,a[n]=l,a.pop(),s[n]=s[o],s.pop(),i[n]=i[o],i.pop()}}},Fl=class{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;let s=t.tracks,a=s.length,o=new Array(a),l={endingStart:dr,endingEnd:dr};for(let c=0;c!==a;++c){let h=s[c].createInterpolant(null);o[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=lp,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let i=this._clip.duration,s=e._clip.duration,a=s/i,o=i/s;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,a,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let i=this._mixer,s=i.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=i._lendControlInterpolant(),this._timeScaleInterpolant=o);let l=o.parameterPositions,c=o.sampleValues;return l[0]=s,l[1]=s+n,c[0]=e/a,c[1]=t/a,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled){this._updateWeight(e);return}let s=this._startTime;if(s!==null){let l=(e-s)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);let a=this._updateTime(t),o=this._updateWeight(e);if(o>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case af:for(let h=0,f=l.length;h!==f;++h)l[h].evaluate(a),c[h].accumulateAdditive(o);break;case Mc:default:for(let h=0,f=l.length;h!==f;++h)l[h].evaluate(a),c[h].accumulate(i,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,i=this.time+e,s=this._loopCount,a=n===cp;if(e===0)return s===-1?i:a&&(s&1)===1?t-i:i;if(n===op){s===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(i>=t)i=t;else if(i<0)i=0;else{this.time=i;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(s===-1&&(e>=0?(s=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),i>=t||i<0){let o=Math.floor(i/t);i-=t*o,s+=Math.abs(o);let l=this.repetitions-s;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,a)}else this._setEndings(!1,!1,a);this._loopCount=s,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this._loopCount=s,this.time=i;if(a&&(s&1)===1)return t-i}return i}_setEndings(e,t,n){let i=this._interpolantSettings;n?(i.endingStart=pr,i.endingEnd=pr):(e?i.endingStart=this.zeroSlopeAtStart?pr:dr:i.endingStart=ia,t?i.endingEnd=this.zeroSlopeAtEnd?pr:dr:i.endingEnd=ia)}_scheduleFading(e,t,n){let i=this._mixer,s=i.time,a=this._weightInterpolant;a===null&&(a=i._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,l=a.sampleValues;return o[0]=s,l[0]=t,o[1]=s+e,l[1]=n,this}},My=new Float32Array(1),hu=class extends Nn{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){let n=e._localRoot||this._root,i=e._clip.tracks,s=i.length,a=e._propertyBindings,o=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName,h=c[l];h===void 0&&(h={},c[l]=h);for(let f=0;f!==s;++f){let u=i[f],d=u.name,p=h[d];if(p!==void 0)++p.referenceCount,a[f]=p;else{if(p=a[f],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,l,d));continue}let x=t&&t._propertyBindings[f].binding.parsedPath;p=new Ul(Mt.create(n,d,x),u.ValueTypeName,u.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,l,d),a[f]=p}o[f].resultBuffer=p.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,i=e._clip.uuid,s=this._actionsByClip[i];this._bindAction(e,s&&s.knownActions[0]),this._addInactiveAction(e,i,n)}let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let s=t[n];s.useCount++===0&&(this._lendBinding(s),s.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let s=t[n];--s.useCount===0&&(s.restoreOriginalState(),this._takeBackBinding(s))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let i=this._actions,s=this._actionsByClip,a=s[t];if(a===void 0)a={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,s[t]=a;else{let o=a.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=i.length,i.push(e),a.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;let s=e._clip.uuid,a=this._actionsByClip,o=a[s],l=o.knownActions,c=l[l.length-1],h=e._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),e._byClipCacheIndex=null;let f=o.actionByRoot,u=(e._localRoot||this._root).uuid;delete f[u],l.length===0&&delete a[s],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let s=t[n];--s.referenceCount===0&&this._removeInactiveBinding(s)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_addInactiveBinding(e,t,n){let i=this._bindingsByRootAndName,s=this._bindings,a=i[t];a===void 0&&(a={},i[t]=a),a[n]=e,e._cacheIndex=s.length,s.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,i=n.rootNode.uuid,s=n.path,a=this._bindingsByRootAndName,o=a[i],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete o[s],Object.keys(o).length===0&&delete a[i]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new Ca(new Float32Array(2),new Float32Array(2),1,My),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,s=t[i];e.__cacheIndex=i,t[i]=e,s.__cacheIndex=n,t[n]=s}clipAction(e,t,n){let i=t||this._root,s=i.uuid,a=typeof e=="string"?Tr.findByName(i,e):e,o=a!==null?a.uuid:e,l=this._actionsByClip[o],c=null;if(n===void 0&&(a!==null?n=a.blendMode:n=Mc),l!==void 0){let f=l.actionByRoot[s];if(f!==void 0&&f.blendMode===n)return f;c=l.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;let h=new Fl(this,a,t,n);return this._bindAction(h,c),this._addInactiveAction(h,o,s),h}existingAction(e,t){let n=t||this._root,i=n.uuid,s=typeof e=="string"?Tr.findByName(n,e):e,a=s?s.uuid:e,o=this._actionsByClip[a];return o!==void 0&&o.actionByRoot[i]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,i=this.time+=e,s=Math.sign(e),a=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(i,e,s,a);let o=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)o[c].apply(a);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,i=this._actionsByClip,s=i[n];if(s!==void 0){let a=s.knownActions;for(let o=0,l=a.length;o!==l;++o){let c=a[o];this._deactivateAction(c);let h=c._cacheIndex,f=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,f._cacheIndex=h,t[h]=f,t.pop(),this._removeInactiveBindingsForAction(c)}delete i[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let a in n){let o=n[a].actionByRoot,l=o[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}let i=this._bindingsByRootAndName,s=i[t];if(s!==void 0)for(let a in s){let o=s[a];o.restoreOriginalState(),this._removeInactiveBinding(o)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}},uu=class extends la{constructor(e=1,t=1,n=1,i={}){super(e,t,i),this.isRenderTarget3D=!0,this.depth=n;for(let s=0;s<this.textures.length;s++){let a=new ns(null,e,t,n);a.isRenderTargetTexture=!0,a.renderTarget=this,this.textures[s]=a}this._setTextureOptions(i)}},fu=class r{constructor(e){this.value=e}clone(){return new r(this.value.clone===void 0?this.value:this.value.clone())}},Sy=0,du=class extends Nn{constructor(){super(),this.isUniformsGroup=!0,Object.defineProperty(this,"id",{value:Sy++}),this.name="",this.usage=Sc,this.uniforms=[]}add(e){return this.uniforms.push(e),this}remove(e){let t=this.uniforms.indexOf(e);return t!==-1&&this.uniforms.splice(t,1),this}setName(e){return this.name=e,this}setUsage(e){return this.usage=e,this}dispose(){this.dispatchEvent({type:"dispose"})}copy(e){this.name=e.name,this.usage=e.usage;let t=e.uniforms;this.uniforms.length=0;for(let n=0,i=t.length;n<i;n++){let s=t[n];Array.isArray(s)?this.uniforms.push(s.map(a=>a.clone())):this.uniforms.push(s.clone())}return this}clone(){return new this.constructor().copy(this)}},pu=class extends xr{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}},mu=class{constructor(e,t,n,i,s,a=!1){this.isGLBufferAttribute=!0,this.name="",this.buffer=e,this.type=t,this.itemSize=n,this.elementSize=i,this.count=s,this.normalized=a,this.version=0}set needsUpdate(e){e===!0&&this.version++}setBuffer(e){return this.buffer=e,this}setType(e,t){return this.type=e,this.elementSize=t,this}setItemSize(e){return this.itemSize=e,this}setCount(e){return this.count=e,this}},J0=new $e,gu=class{constructor(e,t,n=0,i=1/0){this.ray=new Ji(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new is,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):We("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return J0.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(J0),this}intersectObject(e,t=!0,n=[]){return Ud(e,this,n,t),n.sort(K0),n}intersectObjects(e,t=!0,n=[]){for(let i=0,s=e.length;i<s;i++)Ud(e[i],this,n,t);return n.sort(K0),n}};function K0(r,e){return r.distance-e.distance}function Ud(r,e,t,n){let i=!0;if(r.layers.test(e.layers)&&r.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let s=r.children;for(let a=0,o=s.length;a<o;a++)Ud(s[a],e,t,!0)}}var xu=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,De("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}},_u=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Je(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Je(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},vu=class{constructor(e=1,t=0,n=0){this.radius=e,this.theta=t,this.y=n}set(e,t,n){return this.radius=e,this.theta=t,this.y=n,this}copy(e){return this.radius=e.radius,this.theta=e.theta,this.y=e.y,this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+n*n),this.theta=Math.atan2(e,n),this.y=t,this}clone(){return new this.constructor().copy(this)}},Up=class Up{constructor(e,t,n,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=i,this}};Up.prototype.isMatrix2=!0;var yu=Up,$0=new me,Ol=class{constructor(e=new me(1/0,1/0),t=new me(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=$0.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,$0).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},j0=new D,bh=new D,Js=new D,Ks=new D,Md=new D,by=new D,wy=new D,Mu=class{constructor(e=new D,t=new D){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){j0.subVectors(e,this.start),bh.subVectors(this.end,this.start);let n=bh.dot(bh);if(n===0)return 0;let s=bh.dot(j0)/n;return t&&(s=Je(s,0,1)),s}closestPointToPoint(e,t,n){let i=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(i).add(this.start)}distanceSqToLine3(e,t=by,n=wy){let i=10000000000000001e-32,s,a,o=this.start,l=e.start,c=this.end,h=e.end;Js.subVectors(c,o),Ks.subVectors(h,l),Md.subVectors(o,l);let f=Js.dot(Js),u=Ks.dot(Ks),d=Ks.dot(Md);if(f<=i&&u<=i)return t.copy(o),n.copy(l),t.distanceToSquared(n);if(f<=i)s=0,a=d/u,a=Je(a,0,1);else{let p=Js.dot(Md);if(u<=i)a=0,s=Je(-p/f,0,1);else{let x=Js.dot(Ks),m=f*u-x*x;m!==0?s=Je((x*d-p*u)/m,0,1):s=0,a=(x*s+d)/u,a<0?(a=0,s=Je(-p/f,0,1)):a>1&&(a=1,s=Je((x-p)/f,0,1))}}return t.copy(o).addScaledVector(Js,s),n.copy(l).addScaledVector(Ks,a),t.distanceToSquared(n)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}},Q0=new D,Su=class extends _t{constructor(e,t){super(),this.light=e,this.matrixAutoUpdate=!1,this.color=t,this.type="SpotLightHelper";let n=new et,i=[0,0,0,0,0,1,0,0,0,1,0,1,0,0,0,-1,0,1,0,0,0,0,1,1,0,0,0,0,-1,1];for(let a=0,o=1,l=32;a<l;a++,o++){let c=a/l*Math.PI*2,h=o/l*Math.PI*2;i.push(Math.cos(c),Math.sin(c),1,Math.cos(h),Math.sin(h),1)}n.setAttribute("position",new Be(i,3));let s=new sn({fog:!1,toneMapped:!1});this.cone=new Vn(n,s),this.add(this.cone),this.update()}dispose(){super.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),this.parent?(this.parent.updateWorldMatrix(!0),this.matrix.copy(this.parent.matrixWorld).invert().multiply(this.light.matrixWorld)):this.matrix.copy(this.light.matrixWorld),this.matrixWorldNeedsUpdate=!0;let e=this.light.distance?this.light.distance:1e3,t=e*Math.tan(this.light.angle);this.cone.scale.set(t,t,e),Q0.setFromMatrixPosition(this.light.target.matrixWorld),this.cone.lookAt(Q0),this.color!==void 0?this.cone.material.color.set(this.color):this.cone.material.color.copy(this.light.color)}},fr=new D,wh=new $e,Sd=new $e,bu=class extends Vn{constructor(e){let t=hx(e),n=new et,i=[],s=[];for(let c=0;c<t.length;c++){let h=t[c];h.parent&&h.parent.isBone&&(i.push(0,0,0),i.push(0,0,0),s.push(0,0,0),s.push(0,0,0))}n.setAttribute("position",new Be(i,3)),n.setAttribute("color",new Be(s,3));let a=new sn({vertexColors:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,transparent:!0});super(n,a),this.isSkeletonHelper=!0,this.type="SkeletonHelper",this.root=e,this.bones=t,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1;let o=new Oe(255),l=new Oe(65280);this.setColors(o,l)}updateMatrixWorld(e){let t=this.bones,n=this.geometry,i=n.getAttribute("position");Sd.copy(this.root.matrixWorld).invert();for(let s=0,a=0;s<t.length;s++){let o=t[s];o.parent&&o.parent.isBone&&(wh.multiplyMatrices(Sd,o.matrixWorld),fr.setFromMatrixPosition(wh),i.setXYZ(a,fr.x,fr.y,fr.z),wh.multiplyMatrices(Sd,o.parent.matrixWorld),fr.setFromMatrixPosition(wh),i.setXYZ(a+1,fr.x,fr.y,fr.z),a+=2)}n.getAttribute("position").needsUpdate=!0,super.updateMatrixWorld(e)}setColors(e,t){let i=this.geometry.getAttribute("color");for(let s=0;s<i.count;s+=2)i.setXYZ(s,e.r,e.g,e.b),i.setXYZ(s+1,t.r,t.g,t.b);return i.needsUpdate=!0,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};function hx(r){let e=[];r.isBone===!0&&e.push(r);for(let t=0;t<r.children.length;t++)e.push(...hx(r.children[t]));return e}var wu=class extends Pt{constructor(e,t,n){let i=new br(t,4,2),s=new jn({wireframe:!0,fog:!1,toneMapped:!1});super(i,s),this.light=e,this.color=n,this.type="PointLightHelper",this.matrix=this.light.matrixWorld,this.matrixAutoUpdate=!1,this.update()}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}update(){this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),this.color!==void 0?this.material.color.set(this.color):this.material.color.copy(this.light.color)}},Ty=new D,eg=new Oe,tg=new Oe,Tu=class extends _t{constructor(e,t,n){super(),this.light=e,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="HemisphereLightHelper";let i=new ba(t);i.rotateY(Math.PI*.5),this.material=new jn({wireframe:!0,fog:!1,toneMapped:!1}),this.color===void 0&&(this.material.vertexColors=!0);let s=i.getAttribute("position"),a=new Float32Array(s.count*3);i.setAttribute("color",new xt(a,3)),this.add(new Pt(i,this.material)),this.update()}dispose(){super.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}update(){let e=this.children[0];if(this.color!==void 0)this.material.color.set(this.color);else{let t=e.geometry.getAttribute("color");eg.copy(this.light.color),tg.copy(this.light.groundColor);for(let n=0,i=t.count;n<i;n++){let s=n<i/2?eg:tg;t.setXYZ(n,s.r,s.g,s.b)}t.needsUpdate=!0}this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),e.lookAt(Ty.setFromMatrixPosition(this.light.matrixWorld).negate())}},Au=class extends Vn{constructor(e=10,t=10,n=4473924,i=8947848){n=new Oe(n),i=new Oe(i);let s=t/2,a=e/t,o=e/2,l=[],c=[];for(let u=0,d=0,p=-o;u<=t;u++,p+=a){l.push(-o,0,p,o,0,p),l.push(p,0,-o,p,0,o);let x=u===s?n:i;x.toArray(c,d),d+=3,x.toArray(c,d),d+=3,x.toArray(c,d),d+=3,x.toArray(c,d),d+=3}let h=new et;h.setAttribute("position",new Be(l,3)),h.setAttribute("color",new Be(c,3));let f=new sn({vertexColors:!0,toneMapped:!1});super(h,f),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},Eu=class extends Vn{constructor(e=10,t=16,n=8,i=64,s=4473924,a=8947848){s=new Oe(s),a=new Oe(a);let o=[],l=[];if(t>1)for(let f=0;f<t;f++){let u=f/t*(Math.PI*2),d=Math.sin(u)*e,p=Math.cos(u)*e;o.push(0,0,0),o.push(d,0,p);let x=f&1?s:a;l.push(x.r,x.g,x.b),l.push(x.r,x.g,x.b)}for(let f=0;f<n;f++){let u=f&1?s:a,d=e-e/n*f;for(let p=0;p<i;p++){let x=p/i*(Math.PI*2),m=Math.sin(x)*d,g=Math.cos(x)*d;o.push(m,0,g),l.push(u.r,u.g,u.b),x=(p+1)/i*(Math.PI*2),m=Math.sin(x)*d,g=Math.cos(x)*d,o.push(m,0,g),l.push(u.r,u.g,u.b)}}let c=new et;c.setAttribute("position",new Be(o,3)),c.setAttribute("color",new Be(l,3));let h=new sn({vertexColors:!0,toneMapped:!1});super(c,h),this.type="PolarGridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},ng=new D,Th=new D,ig=new D,Cu=class extends _t{constructor(e,t,n){super(),this.light=e,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="DirectionalLightHelper",t===void 0&&(t=1);let i=new et;i.setAttribute("position",new Be([-t,t,0,t,t,0,t,-t,0,-t,-t,0,-t,t,0],3));let s=new sn({fog:!1,toneMapped:!1});this.lightPlane=new mi(i,s),this.add(this.lightPlane),i=new et,i.setAttribute("position",new Be([0,0,0,0,0,1],3)),this.targetLine=new mi(i,s),this.add(this.targetLine),this.update()}dispose(){super.dispose(),this.lightPlane.geometry.dispose(),this.lightPlane.material.dispose(),this.targetLine.geometry.dispose(),this.targetLine.material.dispose()}update(){this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),ng.setFromMatrixPosition(this.light.matrixWorld),Th.setFromMatrixPosition(this.light.target.matrixWorld),ig.subVectors(Th,ng),this.lightPlane.lookAt(Th),this.color!==void 0?(this.lightPlane.material.color.set(this.color),this.targetLine.material.color.set(this.color)):(this.lightPlane.material.color.copy(this.light.color),this.targetLine.material.color.copy(this.light.color)),this.targetLine.lookAt(Th),this.targetLine.scale.z=ig.length()}},Ah=new D,Bt=new ps,Ru=class extends Vn{constructor(e){let t=new et,n=new sn({color:16777215,vertexColors:!0,toneMapped:!1}),i=[],s=[],a={};o("n1","n2"),o("n2","n4"),o("n4","n3"),o("n3","n1"),o("f1","f2"),o("f2","f4"),o("f4","f3"),o("f3","f1"),o("n1","f1"),o("n2","f2"),o("n3","f3"),o("n4","f4"),o("p","n1"),o("p","n2"),o("p","n3"),o("p","n4"),o("u1","u2"),o("u2","u3"),o("u3","u1"),o("c","t"),o("p","c"),o("cn1","cn2"),o("cn3","cn4"),o("cf1","cf2"),o("cf3","cf4");function o(p,x){l(p),l(x)}function l(p){i.push(0,0,0),s.push(0,0,0),a[p]===void 0&&(a[p]=[]),a[p].push(i.length/3-1)}t.setAttribute("position",new Be(i,3)),t.setAttribute("color",new Be(s,3)),super(t,n),this.type="CameraHelper",this.camera=e,this.camera.updateProjectionMatrix&&this.camera.updateProjectionMatrix(),this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.pointMap=a,this.update();let c=new Oe(16755200),h=new Oe(16711680),f=new Oe(43775),u=new Oe(16777215),d=new Oe(3355443);this.setColors(c,h,f,u,d)}setColors(e,t,n,i,s){let o=this.geometry.getAttribute("color");return o.setXYZ(0,e.r,e.g,e.b),o.setXYZ(1,e.r,e.g,e.b),o.setXYZ(2,e.r,e.g,e.b),o.setXYZ(3,e.r,e.g,e.b),o.setXYZ(4,e.r,e.g,e.b),o.setXYZ(5,e.r,e.g,e.b),o.setXYZ(6,e.r,e.g,e.b),o.setXYZ(7,e.r,e.g,e.b),o.setXYZ(8,e.r,e.g,e.b),o.setXYZ(9,e.r,e.g,e.b),o.setXYZ(10,e.r,e.g,e.b),o.setXYZ(11,e.r,e.g,e.b),o.setXYZ(12,e.r,e.g,e.b),o.setXYZ(13,e.r,e.g,e.b),o.setXYZ(14,e.r,e.g,e.b),o.setXYZ(15,e.r,e.g,e.b),o.setXYZ(16,e.r,e.g,e.b),o.setXYZ(17,e.r,e.g,e.b),o.setXYZ(18,e.r,e.g,e.b),o.setXYZ(19,e.r,e.g,e.b),o.setXYZ(20,e.r,e.g,e.b),o.setXYZ(21,e.r,e.g,e.b),o.setXYZ(22,e.r,e.g,e.b),o.setXYZ(23,e.r,e.g,e.b),o.setXYZ(24,t.r,t.g,t.b),o.setXYZ(25,t.r,t.g,t.b),o.setXYZ(26,t.r,t.g,t.b),o.setXYZ(27,t.r,t.g,t.b),o.setXYZ(28,t.r,t.g,t.b),o.setXYZ(29,t.r,t.g,t.b),o.setXYZ(30,t.r,t.g,t.b),o.setXYZ(31,t.r,t.g,t.b),o.setXYZ(32,n.r,n.g,n.b),o.setXYZ(33,n.r,n.g,n.b),o.setXYZ(34,n.r,n.g,n.b),o.setXYZ(35,n.r,n.g,n.b),o.setXYZ(36,n.r,n.g,n.b),o.setXYZ(37,n.r,n.g,n.b),o.setXYZ(38,i.r,i.g,i.b),o.setXYZ(39,i.r,i.g,i.b),o.setXYZ(40,s.r,s.g,s.b),o.setXYZ(41,s.r,s.g,s.b),o.setXYZ(42,s.r,s.g,s.b),o.setXYZ(43,s.r,s.g,s.b),o.setXYZ(44,s.r,s.g,s.b),o.setXYZ(45,s.r,s.g,s.b),o.setXYZ(46,s.r,s.g,s.b),o.setXYZ(47,s.r,s.g,s.b),o.setXYZ(48,s.r,s.g,s.b),o.setXYZ(49,s.r,s.g,s.b),o.needsUpdate=!0,this}update(){let e=this.geometry,t=this.pointMap,n=1,i=1,s,a;if(Bt.projectionMatrixInverse.copy(this.camera.projectionMatrixInverse),this.camera.reversedDepth===!0)s=1,a=0;else if(this.camera.coordinateSystem===Dn)s=-1,a=1;else if(this.camera.coordinateSystem===mr)s=0,a=1;else throw new Error("THREE.CameraHelper.update(): Invalid coordinate system: "+this.camera.coordinateSystem);Vt("c",t,e,Bt,0,0,s),Vt("t",t,e,Bt,0,0,a),Vt("n1",t,e,Bt,-n,-i,s),Vt("n2",t,e,Bt,n,-i,s),Vt("n3",t,e,Bt,-n,i,s),Vt("n4",t,e,Bt,n,i,s),Vt("f1",t,e,Bt,-n,-i,a),Vt("f2",t,e,Bt,n,-i,a),Vt("f3",t,e,Bt,-n,i,a),Vt("f4",t,e,Bt,n,i,a),Vt("u1",t,e,Bt,n*.7,i*1.1,s),Vt("u2",t,e,Bt,-n*.7,i*1.1,s),Vt("u3",t,e,Bt,0,i*2,s),Vt("cf1",t,e,Bt,-n,0,a),Vt("cf2",t,e,Bt,n,0,a),Vt("cf3",t,e,Bt,0,-i,a),Vt("cf4",t,e,Bt,0,i,a),Vt("cn1",t,e,Bt,-n,0,s),Vt("cn2",t,e,Bt,n,0,s),Vt("cn3",t,e,Bt,0,-i,s),Vt("cn4",t,e,Bt,0,i,s),e.getAttribute("position").needsUpdate=!0}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};function Vt(r,e,t,n,i,s,a){Ah.set(i,s,a).unproject(n);let o=e[r];if(o!==void 0){let l=t.getAttribute("position");for(let c=0,h=o.length;c<h;c++)l.setXYZ(o[c],Ah.x,Ah.y,Ah.z)}}var Eh=new Kt,Iu=class extends Vn{constructor(e,t=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),i=new Float32Array(24),s=new et;s.setIndex(new xt(n,1)),s.setAttribute("position",new xt(i,3)),super(s,new sn({color:t,toneMapped:!1})),this.object=e,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(){if(this.object!==void 0&&Eh.setFromObject(this.object),Eh.isEmpty())return;let e=Eh.min,t=Eh.max,n=this.geometry.attributes.position,i=n.array;i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=e.x,i[4]=t.y,i[5]=t.z,i[6]=e.x,i[7]=e.y,i[8]=t.z,i[9]=t.x,i[10]=e.y,i[11]=t.z,i[12]=t.x,i[13]=t.y,i[14]=e.z,i[15]=e.x,i[16]=t.y,i[17]=e.z,i[18]=e.x,i[19]=e.y,i[20]=e.z,i[21]=t.x,i[22]=e.y,i[23]=e.z,n.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(e){return this.object=e,this.update(),this}copy(e,t){return super.copy(e,t),this.object=e.object,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},Pu=class extends Vn{constructor(e,t=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),i=[1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],s=new et;s.setIndex(new xt(n,1)),s.setAttribute("position",new Be(i,3)),super(s,new sn({color:t,toneMapped:!1})),this.box=e,this.type="Box3Helper",this.geometry.computeBoundingSphere()}updateMatrixWorld(e){let t=this.box;t.isEmpty()||(t.getCenter(this.position),t.getSize(this.scale),this.scale.multiplyScalar(.5),super.updateMatrixWorld(e))}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},Lu=class extends mi{constructor(e,t=1,n=16776960){let i=n,s=[1,-1,0,-1,1,0,-1,-1,0,1,1,0,-1,1,0,-1,-1,0,1,-1,0,1,1,0],a=new et;a.setAttribute("position",new Be(s,3)),a.computeBoundingSphere(),super(a,new sn({color:i,toneMapped:!1})),this.type="PlaneHelper",this.plane=e,this.size=t;let o=[1,1,0,-1,1,0,-1,-1,0,1,1,0,-1,-1,0,1,-1,0],l=new et;l.setAttribute("position",new Be(o,3)),l.computeBoundingSphere(),this.add(new Pt(l,new jn({color:i,opacity:.2,transparent:!0,depthWrite:!1,toneMapped:!1})))}updateMatrixWorld(e){this.position.set(0,0,0),this.scale.set(.5*this.size,.5*this.size,1),this.lookAt(this.plane.normal),this.translateZ(-this.plane.constant),super.updateMatrixWorld(e)}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}},rg=new D,Ch,bd,Du=class extends _t{constructor(e=new D(0,0,1),t=new D(0,0,0),n=1,i=16776960,s=n*.2,a=s*.2){super(),this.type="ArrowHelper",Ch===void 0&&(Ch=new et,Ch.setAttribute("position",new Be([0,0,0,0,1,0],3)),bd=new yr(.5,1,5,1),bd.translate(0,-.5,0)),this.position.copy(t),this.line=new mi(Ch,new sn({color:i,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new Pt(bd,new jn({color:i,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(e),this.setLength(n,s,a)}setDirection(e){if(e.y>.99999)this.quaternion.set(0,0,0,1);else if(e.y<-.99999)this.quaternion.set(1,0,0,0);else{rg.set(e.z,0,-e.x).normalize();let t=Math.acos(e.y);this.quaternion.setFromAxisAngle(rg,t)}}setLength(e,t=e*.2,n=t*.2){this.line.scale.set(1,Math.max(1e-4,e-t),1),this.line.updateMatrix(),this.cone.scale.set(n,t,n),this.cone.position.y=e,this.cone.updateMatrix()}setColor(e){this.line.material.color.set(e),this.cone.material.color.set(e)}copy(e){return super.copy(e,!1),this.line.copy(e.line),this.cone.copy(e.cone),this}dispose(){super.dispose(),this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}},Nu=class extends Vn{constructor(e=1){let t=[0,0,0,e,0,0,0,0,0,0,e,0,0,0,0,0,0,e],n=[1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],i=new et;i.setAttribute("position",new Be(t,3)),i.setAttribute("color",new Be(n,3));let s=new sn({vertexColors:!0,toneMapped:!1});super(i,s),this.type="AxesHelper"}setColors(e,t,n){let i=new Oe,s=this.geometry.attributes.color.array;return i.set(e),i.toArray(s,0),i.toArray(s,3),i.set(t),i.toArray(s,6),i.toArray(s,9),i.set(n),i.toArray(s,12),i.toArray(s,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},Uu=class{constructor(){this.type="ShapePath",this.color=new Oe,this.subPaths=[],this.currentPath=null,this.userData={}}moveTo(e,t){return this.currentPath=new Mr,this.subPaths.push(this.currentPath),this.currentPath.moveTo(e,t),this}lineTo(e,t){return this.currentPath.lineTo(e,t),this}quadraticCurveTo(e,t,n,i){return this.currentPath.quadraticCurveTo(e,t,n,i),this}bezierCurveTo(e,t,n,i,s,a){return this.currentPath.bezierCurveTo(e,t,n,i,s,a),this}splineThru(e){return this.currentPath.splineThru(e),this}toShapes(){function e(l,c){let h=!1,f=c.length;for(let u=0,d=f-1;u<f;d=u++){let p=c[u],x=c[d];p.y>l.y!=x.y>l.y&&l.x<(x.x-p.x)*(l.y-p.y)/(x.y-p.y)+p.x&&(h=!h)}return h}function t(l,c){let h=c.getCenter(new me);if(e(h,l))return h;let f=h.y,u=[],d=l.length;for(let p=0;p<d;p++){let x=l[p],m=l[(p+1)%d];if(x.y>f!=m.y>f){let g=x.x+(f-x.y)*(m.x-x.x)/(m.y-x.y);u.push(g)}}return u.length>1&&(u.sort((p,x)=>p-x),h.x=(u[0]+u[1])/2),h}let n=this.userData.style&&this.userData.style.fillRule||"nonzero";n!=="nonzero"&&n!=="evenodd"&&(De('Fill-rule "'+n+'" is not supported, falling back to "nonzero".'),n="nonzero");let i=n==="nonzero"?(l=>l!==0):(l=>(l&1)!==0),s=[];for(let l of this.subPaths){let c=l.getPoints();if(c.length<3)continue;let h=Kn.area(c);if(h===0)continue;let f=new Ol;for(let u=0;u<c.length;u++)f.expandByPoint(c[u]);s.push({subPath:l,points:c,boundingBox:f,interiorPoint:t(c,f),absArea:Math.abs(h),winding:h<0?-1:1,container:null,exclude:!1,role:null})}s.sort((l,c)=>c.absArea-l.absArea);for(let l=0;l<s.length;l++){let c=s[l],h=0;for(let f=l-1;f>=0;f--){let u=s[f];if(u.boundingBox.containsBox(c.boundingBox)&&e(c.interiorPoint,u.points)){c.container=u.exclude?u.container:u,h=u.winding,c.winding+=h;break}}i(c.winding)===i(h)&&(c.exclude=!0)}for(let l of s)l.exclude||(l.role=l.container===null||l.container.role==="hole"?"outer":"hole");let a=[],o=new Map;for(let l of s){if(l.exclude||l.role!=="outer")continue;let c=new Sr;c.curves=l.subPath.curves,a.push(c),o.set(l,c)}for(let l of s){if(l.exclude||l.role!=="hole")continue;let c=o.get(l.container);if(!c)continue;let h=new Mr;h.curves=l.subPath.curves,c.holes.push(h)}return a}},Fu=class extends Nn{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function Ay(r,e){let t=r.image&&r.image.width?r.image.width/r.image.height:1;return t>e?(r.repeat.x=1,r.repeat.y=t/e,r.offset.x=0,r.offset.y=(1-r.repeat.y)/2):(r.repeat.x=e/t,r.repeat.y=1,r.offset.x=(1-r.repeat.x)/2,r.offset.y=0),r}function Ey(r,e){let t=r.image&&r.image.width?r.image.width/r.image.height:1;return t>e?(r.repeat.x=e/t,r.repeat.y=1,r.offset.x=(1-r.repeat.x)/2,r.offset.y=0):(r.repeat.x=1,r.repeat.y=t/e,r.offset.x=0,r.offset.y=(1-r.repeat.y)/2),r}function Cy(r){return r.repeat.x=1,r.repeat.y=1,r.offset.x=0,r.offset.y=0,r}function ff(r,e,t,n){let i=Ry(n);switch(t){case rf:return r*e;case Vl:return r*e/i.components*i.byteLength;case ka:return r*e/i.components*i.byteLength;case er:return r*e*2/i.components*i.byteLength;case Hl:return r*e*2/i.components*i.byteLength;case sf:return r*e*3/i.components*i.byteLength;case Cn:return r*e*4/i.components*i.byteLength;case Wl:return r*e*4/i.components*i.byteLength;case Ga:case Va:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Ha:case Wa:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case ql:case Zl:return Math.max(r,16)*Math.max(e,8)/4;case Xl:case Yl:return Math.max(r,8)*Math.max(e,8)/2;case Jl:case Kl:case jl:case Ql:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case $l:case Xa:case ec:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case tc:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case nc:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case ic:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case rc:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case sc:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case ac:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case oc:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case lc:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case cc:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case hc:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case uc:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case fc:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case dc:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case pc:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case mc:case gc:case xc:return Math.ceil(r/4)*Math.ceil(e/4)*16;case _c:case vc:return Math.ceil(r/4)*Math.ceil(e/4)*8;case qa:case yc:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ry(r){switch(r){case In:case Qu:return{byteLength:1,components:1};case ys:case ef:case ni:return{byteLength:2,components:1};case kl:case Gl:return{byteLength:2,components:4};case Hn:case zl:case vn:return{byteLength:4,components:1};case tf:case nf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${r}.`)}var Ou=class{static contain(e,t){return Ay(e,t)}static cover(e,t){return Ey(e,t)}static fill(e){return Cy(e)}static getByteLength(e,t,n,i){return ff(e,t,n,i)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?De("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Lx(){let r=null,e=!1,t=null,n=null;function i(s,a){n=r.requestAnimationFrame(i),t(s,a)}return{start:function(){e!==!0&&t!==null&&r!==null&&(n=r.requestAnimationFrame(i),e=!0)},stop:function(){r!==null&&r.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function Iy(r){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,f=c.byteLength,u=r.createBuffer();r.bindBuffer(l,u),r.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=r.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=r.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=r.HALF_FLOAT:d=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=r.SHORT;else if(c instanceof Uint32Array)d=r.UNSIGNED_INT;else if(c instanceof Int32Array)d=r.INT;else if(c instanceof Int8Array)d=r.BYTE;else if(c instanceof Uint8Array)d=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,l,c){let h=l.array,f=l.updateRanges;if(r.bindBuffer(c,o),f.length===0)r.bufferSubData(c,0,h);else{f.sort((d,p)=>d.start-p.start);let u=0;for(let d=1;d<f.length;d++){let p=f[u],x=f[d];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++u,f[u]=x)}f.length=u+1;for(let d=0,p=f.length;d<p;d++){let x=f[d];r.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(r.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:s,update:a}}var Py=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ly=`#ifdef USE_ALPHAHASH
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
#endif`,Dy=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ny=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Uy=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Fy=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Oy=`#ifdef USE_AOMAP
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
#endif`,By=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,zy=`#ifdef USE_BATCHING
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
#endif`,ky=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Gy=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Vy=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Hy=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Wy=`#ifdef USE_IRIDESCENCE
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
#endif`,Xy=`#ifdef USE_BUMPMAP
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
#endif`,qy=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Yy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Zy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Jy=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ky=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,$y=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,jy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Qy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,e1=`#define PI 3.141592653589793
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
} // validated`,t1=`vec3 transformedNormal = objectNormal;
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
#endif`,n1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,i1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,r1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,s1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,a1="gl_FragColor = linearToOutputTexel( gl_FragColor );",o1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,l1=`#ifdef USE_ENVMAP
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
#endif`,c1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,h1=`#ifdef USE_ENVMAP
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
#endif`,u1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,f1=`#ifdef USE_ENVMAP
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
#endif`,d1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,p1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,m1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,g1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,x1=`#ifdef USE_GRADIENTMAP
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
}`,_1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,v1=`LambertMaterial material;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,M1=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,S1=`#ifdef USE_ENVMAP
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
#endif`,b1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,w1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,T1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,A1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,E1=`PhysicalMaterial material;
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
#endif`,C1=`uniform sampler2D dfgLUT;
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
}`,R1=`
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
#endif`,I1=`#if defined( RE_IndirectDiffuse )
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
#endif`,P1=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,L1=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,D1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,N1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,U1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,F1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,O1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,B1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,z1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,G1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,V1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,H1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,W1=`#if defined( USE_MORPHCOLORS )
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
#endif`,X1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,q1=`#ifdef USE_MORPHTARGETS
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
#endif`,Y1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Z1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,J1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,K1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,j1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Q1=`#ifdef USE_NORMALMAP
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
#endif`,eM=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,tM=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,nM=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iM=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,rM=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,sM=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,aM=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,oM=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,lM=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,cM=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,hM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,uM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,fM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,dM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,pM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,mM=`float getShadowMask() {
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
}`,gM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,xM=`#ifdef USE_SKINNING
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
#endif`,_M=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,vM=`#ifdef USE_SKINNING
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
#endif`,yM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,MM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,SM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,bM=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,wM=`#ifdef USE_TRANSMISSION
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
#endif`,TM=`#ifdef USE_TRANSMISSION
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
#endif`,AM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,EM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,CM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,RM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,IM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,PM=`uniform sampler2D t2D;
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
}`,LM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,DM=`uniform float backgroundBlurriness;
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
}`,NM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,UM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,FM=`#include <common>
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
}`,OM=`#if DEPTH_PACKING == 3200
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
}`,BM=`#define DISTANCE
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
}`,zM=`#define DISTANCE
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
}`,kM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,GM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,VM=`uniform float scale;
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
}`,HM=`uniform vec3 diffuse;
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
}`,WM=`#include <common>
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
}`,XM=`uniform vec3 diffuse;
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
}`,qM=`#define LAMBERT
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
}`,YM=`#define LAMBERT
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
}`,ZM=`#define MATCAP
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
}`,JM=`#define MATCAP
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
}`,KM=`#define NORMAL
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
}`,$M=`#define NORMAL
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
}`,jM=`#define PHONG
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
}`,QM=`#define PHONG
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
}`,eS=`#define STANDARD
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
}`,tS=`#define STANDARD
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
}`,nS=`#define TOON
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
}`,iS=`#define TOON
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
}`,rS=`uniform float size;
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
}`,sS=`uniform vec3 diffuse;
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
}`,aS=`#include <common>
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
}`,oS=`uniform vec3 color;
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
}`,lS=`uniform float rotation;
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
}`,cS=`uniform vec3 diffuse;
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
}`,at={alphahash_fragment:Py,alphahash_pars_fragment:Ly,alphamap_fragment:Dy,alphamap_pars_fragment:Ny,alphatest_fragment:Uy,alphatest_pars_fragment:Fy,aomap_fragment:Oy,aomap_pars_fragment:By,batching_pars_vertex:zy,batching_vertex:ky,begin_vertex:Gy,beginnormal_vertex:Vy,bsdfs:Hy,iridescence_fragment:Wy,bumpmap_pars_fragment:Xy,clipping_planes_fragment:qy,clipping_planes_pars_fragment:Yy,clipping_planes_pars_vertex:Zy,clipping_planes_vertex:Jy,color_fragment:Ky,color_pars_fragment:$y,color_pars_vertex:jy,color_vertex:Qy,common:e1,defaultnormal_vertex:t1,displacementmap_pars_vertex:n1,displacementmap_vertex:i1,emissivemap_fragment:r1,emissivemap_pars_fragment:s1,colorspace_fragment:a1,colorspace_pars_fragment:o1,envmap_fragment:l1,envmap_common_pars_fragment:c1,envmap_pars_fragment:h1,envmap_pars_vertex:u1,envmap_physical_pars_fragment:S1,envmap_vertex:f1,fog_vertex:d1,fog_pars_vertex:p1,fog_fragment:m1,fog_pars_fragment:g1,gradientmap_pars_fragment:x1,lightmap_pars_fragment:_1,lights_lambert_fragment:v1,lights_lambert_pars_fragment:y1,lights_pars_begin:M1,lights_toon_fragment:b1,lights_toon_pars_fragment:w1,lights_phong_fragment:T1,lights_phong_pars_fragment:A1,lights_physical_fragment:E1,lights_physical_pars_fragment:C1,lights_fragment_begin:R1,lights_fragment_maps:I1,lights_fragment_end:P1,lightprobes_pars_fragment:L1,logdepthbuf_fragment:D1,logdepthbuf_pars_fragment:N1,logdepthbuf_pars_vertex:U1,logdepthbuf_vertex:F1,map_fragment:O1,map_pars_fragment:B1,map_particle_fragment:z1,map_particle_pars_fragment:k1,metalnessmap_fragment:G1,metalnessmap_pars_fragment:V1,morphinstance_vertex:H1,morphcolor_vertex:W1,morphnormal_vertex:X1,morphtarget_pars_vertex:q1,morphtarget_vertex:Y1,normal_fragment_begin:Z1,normal_fragment_maps:J1,normal_pars_fragment:K1,normal_pars_vertex:$1,normal_vertex:j1,normalmap_pars_fragment:Q1,clearcoat_normal_fragment_begin:eM,clearcoat_normal_fragment_maps:tM,clearcoat_pars_fragment:nM,iridescence_pars_fragment:iM,opaque_fragment:rM,packing:sM,premultiplied_alpha_fragment:aM,project_vertex:oM,dithering_fragment:lM,dithering_pars_fragment:cM,roughnessmap_fragment:hM,roughnessmap_pars_fragment:uM,shadowmap_pars_fragment:fM,shadowmap_pars_vertex:dM,shadowmap_vertex:pM,shadowmask_pars_fragment:mM,skinbase_vertex:gM,skinning_pars_vertex:xM,skinning_vertex:_M,skinnormal_vertex:vM,specularmap_fragment:yM,specularmap_pars_fragment:MM,tonemapping_fragment:SM,tonemapping_pars_fragment:bM,transmission_fragment:wM,transmission_pars_fragment:TM,uv_pars_fragment:AM,uv_pars_vertex:EM,uv_vertex:CM,worldpos_vertex:RM,background_vert:IM,background_frag:PM,backgroundCube_vert:LM,backgroundCube_frag:DM,cube_vert:NM,cube_frag:UM,depth_vert:FM,depth_frag:OM,distance_vert:BM,distance_frag:zM,equirect_vert:kM,equirect_frag:GM,linedashed_vert:VM,linedashed_frag:HM,meshbasic_vert:WM,meshbasic_frag:XM,meshlambert_vert:qM,meshlambert_frag:YM,meshmatcap_vert:ZM,meshmatcap_frag:JM,meshnormal_vert:KM,meshnormal_frag:$M,meshphong_vert:jM,meshphong_frag:QM,meshphysical_vert:eS,meshphysical_frag:tS,meshtoon_vert:nS,meshtoon_frag:iS,points_vert:rS,points_frag:sS,shadow_vert:aS,shadow_frag:oS,sprite_vert:lS,sprite_frag:cS},Ne={common:{diffuse:{value:new Oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qe}},envmap:{envMap:{value:null},envMapRotation:{value:new Qe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qe},normalScale:{value:new me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Oe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0},uvTransform:{value:new Qe}},sprite:{diffuse:{value:new Oe(16777215)},opacity:{value:1},center:{value:new me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}}},vi={basic:{uniforms:Sn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.fog]),vertexShader:at.meshbasic_vert,fragmentShader:at.meshbasic_frag},lambert:{uniforms:Sn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new Oe(0)},envMapIntensity:{value:1}}]),vertexShader:at.meshlambert_vert,fragmentShader:at.meshlambert_frag},phong:{uniforms:Sn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new Oe(0)},specular:{value:new Oe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:at.meshphong_vert,fragmentShader:at.meshphong_frag},standard:{uniforms:Sn([Ne.common,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.roughnessmap,Ne.metalnessmap,Ne.fog,Ne.lights,{emissive:{value:new Oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag},toon:{uniforms:Sn([Ne.common,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.gradientmap,Ne.fog,Ne.lights,{emissive:{value:new Oe(0)}}]),vertexShader:at.meshtoon_vert,fragmentShader:at.meshtoon_frag},matcap:{uniforms:Sn([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,{matcap:{value:null}}]),vertexShader:at.meshmatcap_vert,fragmentShader:at.meshmatcap_frag},points:{uniforms:Sn([Ne.points,Ne.fog]),vertexShader:at.points_vert,fragmentShader:at.points_frag},dashed:{uniforms:Sn([Ne.common,Ne.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:at.linedashed_vert,fragmentShader:at.linedashed_frag},depth:{uniforms:Sn([Ne.common,Ne.displacementmap]),vertexShader:at.depth_vert,fragmentShader:at.depth_frag},normal:{uniforms:Sn([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,{opacity:{value:1}}]),vertexShader:at.meshnormal_vert,fragmentShader:at.meshnormal_frag},sprite:{uniforms:Sn([Ne.sprite,Ne.fog]),vertexShader:at.sprite_vert,fragmentShader:at.sprite_frag},background:{uniforms:{uvTransform:{value:new Qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:at.background_vert,fragmentShader:at.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qe}},vertexShader:at.backgroundCube_vert,fragmentShader:at.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:at.cube_vert,fragmentShader:at.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:at.equirect_vert,fragmentShader:at.equirect_frag},distance:{uniforms:Sn([Ne.common,Ne.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:at.distance_vert,fragmentShader:at.distance_frag},shadow:{uniforms:Sn([Ne.lights,Ne.fog,{color:{value:new Oe(0)},opacity:{value:1}}]),vertexShader:at.shadow_vert,fragmentShader:at.shadow_frag}};vi.physical={uniforms:Sn([vi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qe},clearcoatNormalScale:{value:new me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Qe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qe},sheen:{value:0},sheenColor:{value:new Oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qe},transmissionSamplerSize:{value:new me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qe},attenuationDistance:{value:0},attenuationColor:{value:new Oe(0)},specularColor:{value:new Oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qe},anisotropyVector:{value:new me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qe}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag};var df={r:0,b:0,g:0},hS=new $e,Dx=new Qe;Dx.set(-1,0,0,0,1,0,0,0,1);function uS(r,e,t,n,i,s){let a=new Oe(0),o=i===!0?0:1,l,c,h=null,f=0,u=null;function d(v){let S=v.isScene===!0?v.background:null;if(S&&S.isTexture){let y=v.backgroundBlurriness>0;S=e.get(S,y)}return S}function p(v){let S=!1,y=d(v);y===null?m(a,o):y&&y.isColor&&(m(y,1),S=!0);let T=r.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,s):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(r.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function x(v,S){let y=d(S);y&&y.isCubeTexture?(c===void 0&&(c=new Pt(new Qn(1,1,1),new Fn({name:"BackgroundCubeMaterial",uniforms:Ms(vi.backgroundCube.uniforms),vertexShader:vi.backgroundCube.vertexShader,fragmentShader:vi.backgroundCube.fragmentShader,side:Mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,b,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(hS.makeRotationFromEuler(S.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Dx),c.material.toneMapped=ut.getTransfer(y.colorSpace)!==yt,(h!==y||f!==y.version||u!==r.toneMapping)&&(c.material.needsUpdate=!0,h=y,f=y.version,u=r.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new Pt(new $i(2,2),new Fn({name:"BackgroundMaterial",uniforms:Ms(vi.background.uniforms),vertexShader:vi.background.vertexShader,fragmentShader:vi.background.fragmentShader,side:Qi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=ut.getTransfer(y.colorSpace)!==yt,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||f!==y.version||u!==r.toneMapping)&&(l.material.needsUpdate=!0,h=y,f=y.version,u=r.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function m(v,S){v.getRGB(df,Ap(r)),t.buffers.color.setClear(df.r,df.g,df.b,S,s)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,S=1){a.set(v),o=S,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,m(a,o)},render:p,addToRenderList:x,dispose:g}}function fS(r,e){let t=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=u(null),s=i,a=!1;function o(A,I,F,P,V){let Q=!1,N=f(A,P,F,I);s!==N&&(s=N,c(s.object)),Q=d(A,P,F,V),Q&&p(A,P,F,V),V!==null&&e.update(V,r.ELEMENT_ARRAY_BUFFER),(Q||a)&&(a=!1,y(A,I,F,P),V!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function l(){return r.createVertexArray()}function c(A){return r.bindVertexArray(A)}function h(A){return r.deleteVertexArray(A)}function f(A,I,F,P){let V=P.wireframe===!0,Q=n[I.id];Q===void 0&&(Q={},n[I.id]=Q);let N=A.isInstancedMesh===!0?A.id:0,Y=Q[N];Y===void 0&&(Y={},Q[N]=Y);let B=Y[F.id];B===void 0&&(B={},Y[F.id]=B);let K=B[V];return K===void 0&&(K=u(l()),B[V]=K),K}function u(A){let I=[],F=[],P=[];for(let V=0;V<t;V++)I[V]=0,F[V]=0,P[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:F,attributeDivisors:P,object:A,attributes:{},index:null}}function d(A,I,F,P){let V=s.attributes,Q=I.attributes,N=0,Y=F.getAttributes();for(let B in Y)if(Y[B].location>=0){let k=V[B],ie=Q[B];if(ie===void 0&&(B==="instanceMatrix"&&A.instanceMatrix&&(ie=A.instanceMatrix),B==="instanceColor"&&A.instanceColor&&(ie=A.instanceColor)),k===void 0||k.attribute!==ie||ie&&k.data!==ie.data)return!0;N++}return s.attributesNum!==N||s.index!==P}function p(A,I,F,P){let V={},Q=I.attributes,N=0,Y=F.getAttributes();for(let B in Y)if(Y[B].location>=0){let k=Q[B];k===void 0&&(B==="instanceMatrix"&&A.instanceMatrix&&(k=A.instanceMatrix),B==="instanceColor"&&A.instanceColor&&(k=A.instanceColor));let ie={};ie.attribute=k,k&&k.data&&(ie.data=k.data),V[B]=ie,N++}s.attributes=V,s.attributesNum=N,s.index=P}function x(){let A=s.newAttributes;for(let I=0,F=A.length;I<F;I++)A[I]=0}function m(A){g(A,0)}function g(A,I){let F=s.newAttributes,P=s.enabledAttributes,V=s.attributeDivisors;F[A]=1,P[A]===0&&(r.enableVertexAttribArray(A),P[A]=1),V[A]!==I&&(r.vertexAttribDivisor(A,I),V[A]=I)}function v(){let A=s.newAttributes,I=s.enabledAttributes;for(let F=0,P=I.length;F<P;F++)I[F]!==A[F]&&(r.disableVertexAttribArray(F),I[F]=0)}function S(A,I,F,P,V,Q,N){N===!0?r.vertexAttribIPointer(A,I,F,V,Q):r.vertexAttribPointer(A,I,F,P,V,Q)}function y(A,I,F,P){x();let V=P.attributes,Q=F.getAttributes(),N=I.defaultAttributeValues;for(let Y in Q){let B=Q[Y];if(B.location>=0){let K=V[Y];if(K===void 0&&(Y==="instanceMatrix"&&A.instanceMatrix&&(K=A.instanceMatrix),Y==="instanceColor"&&A.instanceColor&&(K=A.instanceColor)),K!==void 0){let k=K.normalized,ie=K.itemSize,ue=e.get(K);if(ue===void 0)continue;let J=ue.buffer,O=ue.type,G=ue.bytesPerElement,q=O===r.INT||O===r.UNSIGNED_INT||K.gpuType===zl;if(K.isInterleavedBufferAttribute){let U=K.data,Z=U.isInterleavedBuffer===!0?U.stride:U.itemSize,ce=K.offset;if(U.isInstancedInterleavedBuffer||U.isInstancedBufferAttribute){for(let pe=0;pe<B.locationSize;pe++)g(B.location+pe,U.meshPerAttribute);A.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=U.meshPerAttribute*U.count)}else for(let pe=0;pe<B.locationSize;pe++)m(B.location+pe);r.bindBuffer(r.ARRAY_BUFFER,J);for(let pe=0;pe<B.locationSize;pe++)S(B.location+pe,ie/B.locationSize,O,k,Z*G,(ce+ie/B.locationSize*pe)*G,q)}else{if(K.isInstancedBufferAttribute){for(let U=0;U<B.locationSize;U++)g(B.location+U,K.meshPerAttribute);A.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let U=0;U<B.locationSize;U++)m(B.location+U);r.bindBuffer(r.ARRAY_BUFFER,J);for(let U=0;U<B.locationSize;U++)S(B.location+U,ie/B.locationSize,O,k,ie*G,ie/B.locationSize*U*G,q)}}else if(N!==void 0){let k=N[Y];if(k!==void 0)switch(k.length){case 2:r.vertexAttrib2fv(B.location,k);break;case 3:r.vertexAttrib3fv(B.location,k);break;case 4:r.vertexAttrib4fv(B.location,k);break;default:r.vertexAttrib1fv(B.location,k)}}}}v()}function T(){w();for(let A in n){let I=n[A];for(let F in I){let P=I[F];for(let V in P){let Q=P[V];for(let N in Q)h(Q[N].object),delete Q[N];delete P[V]}}delete n[A]}}function b(A){if(n[A.id]===void 0)return;let I=n[A.id];for(let F in I){let P=I[F];for(let V in P){let Q=P[V];for(let N in Q)h(Q[N].object),delete Q[N];delete P[V]}}delete n[A.id]}function _(A){for(let I in n){let F=n[I];for(let P in F){let V=F[P];if(V[A.id]===void 0)continue;let Q=V[A.id];for(let N in Q)h(Q[N].object),delete Q[N];delete V[A.id]}}}function M(A){for(let I in n){let F=n[I],P=A.isInstancedMesh===!0?A.id:0,V=F[P];if(V!==void 0){for(let Q in V){let N=V[Q];for(let Y in N)h(N[Y].object),delete N[Y];delete V[Q]}delete F[P],Object.keys(F).length===0&&delete n[I]}}}function w(){E(),a=!0,s!==i&&(s=i,c(s.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:w,resetDefaultState:E,dispose:T,releaseStatesOfGeometry:b,releaseStatesOfObject:M,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function dS(r,e,t){let n;function i(l){n=l}function s(l,c){r.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(r.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let d=0;d<h;d++)u+=c[d];t.update(u,n,1)}this.setMode=i,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function pS(r,e,t,n){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");i=r.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(_){return!(_!==Cn&&n.convert(_)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let M=_===ni&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==In&&_!==vn&&!M&&n.convert(_)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(De("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&De("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&De("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),p=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=r.getParameter(r.MAX_TEXTURE_SIZE),m=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),g=r.getParameter(r.MAX_VERTEX_ATTRIBS),v=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),S=r.getParameter(r.MAX_VARYING_VECTORS),y=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),T=r.getParameter(r.MAX_SAMPLES),b=r.getParameter(r.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:v,maxVaryings:S,maxFragmentUniforms:y,maxSamples:T,samples:b}}function mS(r){let e=this,t=null,n=0,i=!1,s=!1,a=new Jn,o=new Qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||i;return i=u,n=f.length,d},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,u){t=h(f,u,0)},this.setState=function(f,u,d){let p=f.clippingPlanes,x=f.clipIntersection,m=f.clipShadows,g=r.get(f);if(!i||p===null||p.length===0||s&&!m)s?h(null):c();else{let v=s?0:n,S=v*4,y=g.clippingState||null;l.value=y,y=h(p,u,S,d);for(let T=0;T!==S;++T)y[T]=t[T];g.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,u,d,p){let x=f!==null?f.length:0,m=null;if(x!==0){if(m=l.value,p!==!0||m===null){let g=d+x*4,v=u.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<g)&&(m=new Float32Array(g));for(let S=0,y=d;S!==x;++S,y+=4)a.copy(f[S]).applyMatrix4(v,o),a.normal.toArray(m,y),m[y+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}var Za=class extends yn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new _r(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Qn(5,5,5),s=new Fn({name:"CubemapFromEquirect",uniforms:Ms(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Mn,blending:Er});s.uniforms.tEquirect.value=t;let a=new Pt(i,s),o=t.minFilter;return t.minFilter===ti&&(t.minFilter=Dt),new gs(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(s)}},ux=256,gS=3,xS=20,Nx=256,Ux=16,_S=3,vS=new D,yS=new Oe,Tc=class r{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new gs(1,10,null),this._boxMesh=new Pt(new Qn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,s={}){let{size:a=256,position:o=vS}=s,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(yS));let m=new gs(n,i,h);return m.position.copy(o),m.update(l,e),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=p,e.background=x,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=px(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=dx(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(ux,bp(e))}_fromTexture(e,t){e.mapping===Ii||e.mapping===Rr?this._setSize(e.image.length===0?ux:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=fx(e,!1,!1),n=Math.log2(e)-gS;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=fx(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let i=this._boxMesh,s=this._cubeCamera;i.material=n,s.renderTarget=e,s.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),s.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Ii||e.mapping===Rr?(this._cubemapMaterial===null&&(this._cubemapMaterial=px()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=dx()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=MS(),this._integrationMaterial=SS());let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/Ux);for(let a=0;a<=n;a++){let o=r.lodToRoughness(a,n);if(a>n-_S)s.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Nx*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=bS());let n=this._blurMaterial,i=n.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._renderCube(e,0,n),i.envMap.value=e.texture,this._renderCube(s,0,n)}};function fx(r,e,t){return new Za(r,{minFilter:ti,generateMipmaps:e,type:ni,colorSpace:ra,depthBuffer:t})}function Ac(r,e,t){return new Fn({name:r,uniforms:e,vertexShader:at.cube_vert,fragmentShader:t,side:Mn,blending:Er,depthTest:!1,depthWrite:!1})}function MS(){return Ac("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Nx}u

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
	`)}function SS(){return Ac("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ux}},`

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
	`)}function bS(){return Ac("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${xS}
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
	`)}function dx(){return Ac("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function px(){return Ac("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function wS(r){let e=new WeakMap,t=new WeakMap,n=null;function i(u,d=!1){return u==null?null:d?a(u):s(u)}function s(u){if(u&&u.isTexture){let d=u.mapping;if(d===Oa||d===Ba)if(e.has(u)){let p=e.get(u).texture;return o(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let x=new Za(p.height);return x.fromEquirectangularTexture(r,u),e.set(u,x),u.addEventListener("dispose",c),o(x.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,p=d===Oa||d===Ba,x=d===Ii||d===Rr;if(p||x){let m=t.get(u),g=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return n===null&&(n=new Tc(r)),m=p?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),m.texture;if(m!==void 0)return m.texture;{let v=u.image;return p&&v&&v.height>0||x&&v&&l(v)?(n===null&&(n=new Tc(r)),m=p?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,d){return d===Oa?u.mapping=Ii:d===Ba&&(u.mapping=Rr),u}function l(u){let d=0,p=6;for(let x=0;x<p;x++)u[x]!==void 0&&d++;return d===p}function c(u){let d=u.target;d.removeEventListener("dispose",c);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:f}}function TS(r){let e={};function t(n){if(e[n]!==void 0)return e[n];let i=r.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&bi("WebGLRenderer: "+n+" extension not supported."),i}}}function AS(r,e,t,n){let i={},s=new WeakMap,a=new FinalizationRegistry(p=>delete i[p]);function o(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete i[p.id],a.unregister(p);let x=s.get(p);x&&(e.remove(x),s.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,x){return i[x.id]!==void 0||(x.addEventListener("dispose",o),i[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function h(p){let x=p.attributes;for(let m in x)e.update(x[m],r.ARRAY_BUFFER)}function f(p){let x=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let v=x!==null?x.array.length:m.array.length/3-1,S=m.count>=65535?ha:ca,y=new S(Math.ceil(v/3)*6,1),T=y.array;if(x!==null){let _=x.array;g=x.version;for(let M=0,w=0;M<v;M+=3){let E=_[M+0],A=_[M+1],I=_[M+2];T[w++]=E,T[w++]=A,T[w++]=A,T[w++]=I,T[w++]=I,T[w++]=E}}else{g=m.version;for(let _=0,M=0;_<v;_+=3){let w=_+0,E=_+1,A=_+2;T[M++]=w,T[M++]=E,T[M++]=E,T[M++]=A,T[M++]=A,T[M++]=w}}y.version=g;let b=s.get(p);b&&e.remove(b),s.set(p,y)}function u(p){let x=s.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&f(p)}else f(p);return s.get(p)}function d(){for(let p in i){let x=i[p].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:u,dispose:d}}function ES(r,e,t){let n;function i(f){n=f}let s,a;function o(f){s=f.type,a=f.bytesPerElement}function l(f,u){r.drawElements(n,u,s,f*a),t.update(u,n,1)}function c(f,u,d){d!==0&&(r.drawElementsInstanced(n,u,s,f*a,d),t.update(u,n,d))}function h(f,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,s,f,0,d);let x=0;for(let m=0;m<d;m++)x+=u[m];t.update(x,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function CS(r){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case r.TRIANGLES:t.triangles+=o*(s/3);break;case r.LINES:t.lines+=o*(s/2);break;case r.LINE_STRIP:t.lines+=o*(s-1);break;case r.LINE_LOOP:t.lines+=o*s;break;case r.POINTS:t.points+=o*s;break;default:We("WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function RS(r,e,t){let n=new WeakMap,i=new St;function s(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==f){let w=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",w)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],S=0;d===!0&&(S=1),p===!0&&(S=2),x===!0&&(S=3);let y=o.attributes.position.count*S,T=1;y>e.maxTextureSize&&(T=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let b=new Float32Array(y*T*4*f),_=new ts(b,y,T,f);_.type=vn,_.needsUpdate=!0;let M=S*4;for(let E=0;E<f;E++){let A=m[E],I=g[E],F=v[E],P=y*T*4*E;for(let V=0;V<A.count;V++){let Q=V*M;d===!0&&(i.fromBufferAttribute(A,V),b[P+Q+0]=i.x,b[P+Q+1]=i.y,b[P+Q+2]=i.z,b[P+Q+3]=0),p===!0&&(i.fromBufferAttribute(I,V),b[P+Q+4]=i.x,b[P+Q+5]=i.y,b[P+Q+6]=i.z,b[P+Q+7]=0),x===!0&&(i.fromBufferAttribute(F,V),b[P+Q+8]=i.x,b[P+Q+9]=i.y,b[P+Q+10]=i.z,b[P+Q+11]=F.itemSize===4?i.w:1)}}u={count:f,texture:_,size:new me(y,T)},n.set(o,u),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",a.morphTexture,t);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let p=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(r,"morphTargetBaseInfluence",p),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(r,"morphTargetsTextureSize",u.size)}return{update:s}}function IS(r,e,t,n,i){let s=new WeakMap;function a(c){let h=i.render.frame,f=c.geometry,u=e.get(c,f);if(s.get(u)!==h&&(e.update(u),s.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==h&&(t.update(c.instanceMatrix,r.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,r.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==h&&(d.update(),s.set(d,h))}return u}function o(){s=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var PS={[Xu]:"LINEAR_TONE_MAPPING",[qu]:"REINHARD_TONE_MAPPING",[Yu]:"CINEON_TONE_MAPPING",[Zu]:"ACES_FILMIC_TONE_MAPPING",[Ku]:"AGX_TONE_MAPPING",[$u]:"NEUTRAL_TONE_MAPPING",[Ju]:"CUSTOM_TONE_MAPPING"};function LS(r,e,t,n,i,s){let a=new yn(e,t,{type:r,depthBuffer:i,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new et;h.setAttribute("position",new Be([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Be([0,2,0,0,2,0],2));let f=new wa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Pt(h,f),d=new ms(-1,1,1,-1,0,1),p=null,x=null,m=!1,g,v=null,S=[],y=!1;this.setSize=function(T,b){a.setSize(T,b),o!==null&&o.setSize(T,b),l!==null&&l.setSize(T,b);for(let _=0;_<S.length;_++){let M=S[_];M.setSize&&M.setSize(T,b)}},this.setEffects=function(T){S=T,y=S.length>0&&S[0].isRenderPass===!0;let b=a.width,_=a.height;S.length>0&&o===null&&(o=new yn(b,_,{type:ni,depthBuffer:!1,stencilBuffer:!1}),l=new yn(b,_,{type:ni,depthBuffer:!1,stencilBuffer:!1}));let M=i===!0&&S.some(w=>w.needsDepthTexture===!0);M!==(a.depthTexture!==null)&&(M===!0&&c===null&&(c=new Ei(b,_),s===!0&&(c.format=Pi,c.type=Ir)),a.dispose(),a.depthTexture=M?c:null,a.resolveDepthBuffer=M,a.storeMultisampledDepthBuffer=M);for(let w=0;w<S.length;w++){let E=S[w];E.setSize&&E.setSize(b,_),M&&E.needsDepthTexture===!0&&E.setDepthTexture&&E.setDepthTexture(c)}},this.begin=function(T,b){if(m||T.toneMapping===_i&&S.length===0)return!1;if(v=b,b!==null){let _=b.width,M=b.height;(a.width!==_||a.height!==M)&&this.setSize(_,M)}return y===!1&&T.setRenderTarget(a),g=T.toneMapping,T.toneMapping=_i,!0},this.hasRenderPass=function(){return y},this.end=function(T,b){T.toneMapping=g,m=!0;let _=a,M=o;for(let w=0;w<S.length;w++){let E=S[w];E.enabled!==!1&&(E.render(T,M,_,b),E.needsSwap!==!1&&(_=M,M=M===o?l:o))}if(p!==T.outputColorSpace||x!==T.toneMapping){p=T.outputColorSpace,x=T.toneMapping,f.defines={},ut.getTransfer(p)===yt&&(f.defines.SRGB_TRANSFER="");let w=PS[x];w&&(f.defines[w]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=_.texture,T.setRenderTarget(v),T.render(u,d),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),f.dispose()}}var Fx=new kt,Ox=new Ei(1,1),Bx=new ma(1),zx=new ts,kx=new ns,Gx=new _r,mx=[],gx=[],xx=new Float32Array(16),_x=new Float32Array(9),vx=new Float32Array(4);function Ja(r,e,t){let n=r[0];if(n<=0||n>0)return r;let i=e*t,s=mx[i];if(s===void 0&&(s=new Float32Array(i),mx[i]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,r[a].toArray(s,o)}return s}function $t(r,e){if(r.length!==e.length)return!1;for(let t=0,n=r.length;t<n;t++)if(r[t]!==e[t])return!1;return!0}function jt(r,e){for(let t=0,n=e.length;t<n;t++)r[t]=e[t]}function mf(r,e){let t=gx[e];t===void 0&&(t=new Int32Array(e),gx[e]=t);for(let n=0;n!==e;++n)t[n]=r.allocateTextureUnit();return t}function DS(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function NS(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;r.uniform2fv(this.addr,e),jt(t,e)}}function US(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if($t(t,e))return;r.uniform3fv(this.addr,e),jt(t,e)}}function FS(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;r.uniform4fv(this.addr,e),jt(t,e)}}function OS(r,e){let t=this.cache,n=e.elements;if(n===void 0){if($t(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),jt(t,e)}else{if($t(t,n))return;vx.set(n),r.uniformMatrix2fv(this.addr,!1,vx),jt(t,n)}}function BS(r,e){let t=this.cache,n=e.elements;if(n===void 0){if($t(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),jt(t,e)}else{if($t(t,n))return;_x.set(n),r.uniformMatrix3fv(this.addr,!1,_x),jt(t,n)}}function zS(r,e){let t=this.cache,n=e.elements;if(n===void 0){if($t(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),jt(t,e)}else{if($t(t,n))return;xx.set(n),r.uniformMatrix4fv(this.addr,!1,xx),jt(t,n)}}function kS(r,e){let t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function GS(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;r.uniform2iv(this.addr,e),jt(t,e)}}function VS(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;r.uniform3iv(this.addr,e),jt(t,e)}}function HS(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;r.uniform4iv(this.addr,e),jt(t,e)}}function WS(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function XS(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;r.uniform2uiv(this.addr,e),jt(t,e)}}function qS(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;r.uniform3uiv(this.addr,e),jt(t,e)}}function YS(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;r.uniform4uiv(this.addr,e),jt(t,e)}}function gf(r){return r.version===0&&(r.compareFunction=cf,r.needsUpdate=!0),r}function ZS(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?s=gf(Ox):s=Fx,t.setTexture2D(e||s,i)}function JS(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||kx,i)}function KS(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_CUBE_SHADOW?s=gf(Bx):s=Gx,t.setTextureCube(e||s,i)}function $S(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||zx,i)}function jS(r){switch(r){case 5126:return DS;case 35664:return NS;case 35665:return US;case 35666:return FS;case 35674:return OS;case 35675:return BS;case 35676:return zS;case 5124:case 35670:return kS;case 35667:case 35671:return GS;case 35668:case 35672:return VS;case 35669:case 35673:return HS;case 5125:return WS;case 36294:return XS;case 36295:return qS;case 36296:return YS;case 35678:case 36198:case 36298:case 36306:case 35682:return ZS;case 35679:case 36299:case 36307:return JS;case 35680:case 36300:case 36308:case 36293:return KS;case 36289:case 36303:case 36311:case 36292:return $S}}function QS(r,e){r.uniform1fv(this.addr,e)}function eb(r,e){let t=Ja(e,this.size,2);r.uniform2fv(this.addr,t)}function tb(r,e){let t=Ja(e,this.size,3);r.uniform3fv(this.addr,t)}function nb(r,e){let t=Ja(e,this.size,4);r.uniform4fv(this.addr,t)}function ib(r,e){let t=Ja(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function rb(r,e){let t=Ja(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function sb(r,e){let t=Ja(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function ab(r,e){r.uniform1iv(this.addr,e)}function ob(r,e){r.uniform2iv(this.addr,e)}function lb(r,e){r.uniform3iv(this.addr,e)}function cb(r,e){r.uniform4iv(this.addr,e)}function hb(r,e){r.uniform1uiv(this.addr,e)}function ub(r,e){r.uniform2uiv(this.addr,e)}function fb(r,e){r.uniform3uiv(this.addr,e)}function db(r,e){r.uniform4uiv(this.addr,e)}function pb(r,e,t){let n=this.cache,i=e.length,s=mf(t,i);$t(n,s)||(r.uniform1iv(this.addr,s),jt(n,s));let a;this.type===r.SAMPLER_2D_SHADOW?a=gf(Ox):a=Fx;for(let o=0;o!==i;++o)t.setTexture2D(e[o]||a,s[o])}function mb(r,e,t){let n=this.cache,i=e.length,s=mf(t,i);$t(n,s)||(r.uniform1iv(this.addr,s),jt(n,s));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||kx,s[a])}function gb(r,e,t){let n=this.cache,i=e.length,s=mf(t,i);$t(n,s)||(r.uniform1iv(this.addr,s),jt(n,s));let a;this.type===r.SAMPLER_CUBE_SHADOW?a=gf(Bx):a=Gx;for(let o=0;o!==i;++o)t.setTextureCube(e[o]||a,s[o])}function xb(r,e,t){let n=this.cache,i=e.length,s=mf(t,i);$t(n,s)||(r.uniform1iv(this.addr,s),jt(n,s));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||zx,s[a])}function _b(r){switch(r){case 5126:return QS;case 35664:return eb;case 35665:return tb;case 35666:return nb;case 35674:return ib;case 35675:return rb;case 35676:return sb;case 5124:case 35670:return ab;case 35667:case 35671:return ob;case 35668:case 35672:return lb;case 35669:case 35673:return cb;case 5125:return hb;case 36294:return ub;case 36295:return fb;case 36296:return db;case 35678:case 36198:case 36298:case 36306:case 35682:return pb;case 35679:case 36299:case 36307:return mb;case 35680:case 36300:case 36308:case 36293:return gb;case 36289:case 36303:case 36311:case 36292:return xb}}var Bp=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=jS(t.type)}},zp=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=_b(t.type)}},kp=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,a=i.length;s!==a;++s){let o=i[s];o.setValue(e,t[o.id],n)}}},Fp=/(\w+)(\])?(\[|\.)?/g;function yx(r,e){r.seq.push(e),r.map[e.id]=e}function vb(r,e,t){let n=r.name,i=n.length;for(Fp.lastIndex=0;;){let s=Fp.exec(n),a=Fp.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){yx(t,c===void 0?new Bp(o,r,e):new zp(o,r,e));break}else{let f=t.map[o];f===void 0&&(f=new kp(o),yx(t,f)),t=f}}}var Ya=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);vb(o,l,this)}let i=[],s=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(a):s.push(a);i.length>0&&(this.seq=i.concat(s))}setValue(e,t,n,i){let s=this.map[t];s!==void 0&&s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let a=e[i];a.id in t&&n.push(a)}return n}};function Mx(r,e,t){let n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),n}var yb=37297,Mb=0;function Sb(r,e){let t=r.split(`
`),n=[],i=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=i;a<s;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Sx=new Qe;function bb(r){ut._getMatrix(Sx,ut.workingColorSpace,r);let e=`mat3( ${Sx.elements.map(t=>t.toFixed(4))} )`;switch(ut.getTransfer(r)){case sa:return[e,"LinearTransferOETF"];case yt:return[e,"sRGBTransferOETF"];default:return De("WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function bx(r,e,t){let n=r.getShaderParameter(e,r.COMPILE_STATUS),s=(r.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+Sb(r.getShaderSource(e),o)}else return s}function wb(r,e){let t=bb(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Tb={[Xu]:"Linear",[qu]:"Reinhard",[Yu]:"Cineon",[Zu]:"ACESFilmic",[Ku]:"AgX",[$u]:"Neutral",[Ju]:"Custom"};function Ab(r,e){let t=Tb[e];return t===void 0?(De("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var pf=new D;function Eb(){ut.getLuminanceCoefficients(pf);let r=pf.x.toFixed(4),e=pf.y.toFixed(4),t=pf.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Cb(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(wc).join(`
`)}function Rb(r){let e=[];for(let t in r){let n=r[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Ib(r,e){let t={},n=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let s=r.getActiveAttrib(e,i),a=s.name,o=1;s.type===r.FLOAT_MAT2&&(o=2),s.type===r.FLOAT_MAT3&&(o=3),s.type===r.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:r.getAttribLocation(e,a),locationSize:o}}return t}function wc(r){return r!==""}function wx(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Tx(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Pb=/^[ \t]*#include +<([\w\d./]+)>/gm;function Gp(r){return r.replace(Pb,Lb)}function Lb(r,e){let t=at[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Gp(t)}var Db=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ax(r){return r.replace(Db,Nb)}function Nb(r,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function Ex(r){let e=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var Ub={[Ua]:"SHADOWMAP_TYPE_PCF",[xs]:"SHADOWMAP_TYPE_VSM"};function Fb(r){return Ub[r.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Ob={[Rr]:"ENVMAP_MODE_REFRACTION"};function Bb(r){return r.envMap===!1?"ENVMAP_MODE_REFLECTION":Ob[r.envMapMode]||"ENVMAP_MODE_REFLECTION"}var zb={[Fa]:"ENVMAP_BLENDING_MULTIPLY",[rp]:"ENVMAP_BLENDING_MIX",[sp]:"ENVMAP_BLENDING_ADD"};function kb(r){return r.envMap===!1?"ENVMAP_BLENDING_NONE":zb[r.combine]||"ENVMAP_BLENDING_NONE"}function Gb(r,e,t,n){let i=r.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Fb(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Bb(t),f=kb(t),u=Cb(t),d=Rb(s),p=i.createProgram(),x,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(wc).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(wc).join(`
`),m.length>0&&(m+=`
`)):(x=[Ex(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(wc).join(`
`),m=[Ex(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==_i?"#define TONE_MAPPING":"",t.toneMapping!==_i?at.tonemapping_pars_fragment:"",t.toneMapping!==_i?Ab("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",at.colorspace_pars_fragment,wb("linearToOutputTexel",t.outputColorSpace),Eb(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(wc).join(`
`)),a=Gp(a),a=wx(a,t),a=Tx(a,t),o=Gp(o),o=wx(o,t),o=Tx(o,t),a=Ax(a),o=Ax(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",t.glslVersion===hf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===hf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=g+x+a,S=g+m+o,y=Mx(i,i.VERTEX_SHADER,v),T=Mx(i,i.FRAGMENT_SHADER,S);i.attachShader(p,y),i.attachShader(p,T),t.index0AttributeName!==void 0?i.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function b(E){if(r.debug.checkShaderErrors){let A=i.getProgramInfoLog(p)||"",I=i.getShaderInfoLog(y)||"",F=i.getShaderInfoLog(T)||"",P=A.trim(),V=I.trim(),Q=F.trim(),N=!0,Y=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(N=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,p,y,T);else{let B=bx(i,y,"vertex"),K=bx(i,T,"fragment");We("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+P+`
`+B+`
`+K)}else P!==""?De("WebGLProgram: Program Info Log:",P):(V===""||Q==="")&&(Y=!1);Y&&(E.diagnostics={runnable:N,programLog:P,vertexShader:{log:V,prefix:x},fragmentShader:{log:Q,prefix:m}})}i.deleteShader(y),i.deleteShader(T),_=new Ya(i,p),M=Ib(i,p)}let _;this.getUniforms=function(){return _===void 0&&b(this),_};let M;this.getAttributes=function(){return M===void 0&&b(this),M};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=i.getProgramParameter(p,yb)),w},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Mb++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=T,this}var Vb=0,Vp=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Hp(e),t.set(e,n)),n}},Hp=class{constructor(e){this.id=Vb++,this.code=e,this.usedTimes=0}};function Hb(r){return r===er||r===Xa||r===qa}function Wb(r,e,t,n,i,s){let a=new is,o=new Vp,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,M,w,E,A,I){let F=E.fog,P=A.geometry,V=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?E.environment:null,Q=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,N=e.get(_.envMap||V,Q),Y=u[_.type],B=n.precision;_.precision!==null&&(B=n.getMaxPrecision(_.precision),B!==_.precision&&De("WebGLProgram.getParameters:",_.precision,"not supported, using",B,"instead."));let K=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,k=K!==void 0?K.length:0,ie=0;P.morphAttributes.position!==void 0&&(ie=1),P.morphAttributes.normal!==void 0&&(ie=2),P.morphAttributes.color!==void 0&&(ie=3);let ue,J,O,G;if(Y){let Ue=vi[Y];ue=Ue.vertexShader,J=Ue.fragmentShader}else{ue=_.vertexShader,J=_.fragmentShader;let Ue=o.getVertexShaderStage(_),wt=o.getFragmentShaderStage(_);o.update(_,Ue,wt),O=Ue.id,G=wt.id}let q=r.getRenderTarget(),U=r.state.buffers.depth.getReversed(),Z=A.isInstancedMesh===!0,ce=A.isBatchedMesh===!0,pe=!!_.map,_e=!!_.matcap,j=!!N,X=j&&N.isPMREMTexture===!0,$=!!_.aoMap,he=!!_.lightMap,Me=!!_.bumpMap&&_.wireframe===!1,be=!!_.normalMap,Re=!!_.displacementMap,ze=!!_.emissiveMap,Ke=!!_.metalnessMap,rt=!!_.roughnessMap,gt=_.anisotropy>0,W=_.clearcoat>0,Wt=_.diffuseRoughness>0,ht=_.dispersion>0,At=_.retroreflectivity>0,Ie=_.iridescence>0,Ot=_.sheen>0,Ze=_.transmission>0,je=gt&&!!_.anisotropyMap,L=W&&!!_.clearcoatMap,C=W&&!!_.clearcoatNormalMap,te=W&&!!_.clearcoatRoughnessMap,ve=Wt&&!!_.diffuseRoughnessMap,fe=Ie&&!!_.iridescenceMap,we=Ie&&!!_.iridescenceThicknessMap,Pe=Ot&&!!_.sheenColorMap,ae=Ot&&!!_.sheenRoughnessMap,oe=!!_.specularMap,Ae=!!_.specularColorMap,z=!!_.specularIntensityMap,le=Ze&&!!_.transmissionMap,se=Ze&&!!_.thicknessMap,Ee=!!_.gradientMap,Se=!!_.alphaMap,Te=_.alphaTest>0,Xe=!!_.alphaHash,ot=!!_.extensions,ye=_i;_.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(ye=r.toneMapping);let qe=X?N.isCompressedCubeTexture?N.image[0].mipmaps:N.mipmaps:null,st={shaderID:Y,shaderType:_.type,shaderName:_.name,vertexShader:ue,fragmentShader:J,defines:_.defines,customVertexShaderID:O,customFragmentShaderID:G,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:B,batching:ce,batchingColor:ce&&A._colorsTexture!==null,instancing:Z,instancingColor:Z&&A.instanceColor!==null,instancingMorph:Z&&A.morphTexture!==null,outputColorSpace:q===null?r.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:ut.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:pe,matcap:_e,envMap:j,envMapMode:j&&N.mapping,envMapPMREM:X,envMapMaxLod:X?qe.length-1:null,envMapSize:X?qe[0].width:null,aoMap:$,lightMap:he,bumpMap:Me,normalMap:be,displacementMap:Re,emissiveMap:ze,normalMapObjectSpace:be&&_.normalMapType===pp,normalMapTangentSpace:be&&_.normalMapType===Li,packedNormalMap:be&&_.normalMapType===Li&&Hb(_.normalMap.format),metalnessMap:Ke,roughnessMap:rt,anisotropy:gt,anisotropyMap:je,clearcoat:W,clearcoatMap:L,clearcoatNormalMap:C,clearcoatRoughnessMap:te,diffuseRoughness:Wt,diffuseRoughnessMap:ve,dispersion:ht,retroreflection:At,iridescence:Ie,iridescenceMap:fe,iridescenceThicknessMap:we,sheen:Ot,sheenColorMap:Pe,sheenRoughnessMap:ae,specularMap:oe,specularColorMap:Ae,specularIntensityMap:z,transmission:Ze,transmissionMap:le,thicknessMap:se,gradientMap:Ee,opaque:_.transparent===!1&&_.blending===_s&&_.alphaToCoverage===!1,alphaMap:Se,alphaTest:Te,alphaHash:Xe,combine:_.combine,mapUv:pe&&d(_.map.channel),aoMapUv:$&&d(_.aoMap.channel),lightMapUv:he&&d(_.lightMap.channel),bumpMapUv:Me&&d(_.bumpMap.channel),normalMapUv:be&&d(_.normalMap.channel),displacementMapUv:Re&&d(_.displacementMap.channel),emissiveMapUv:ze&&d(_.emissiveMap.channel),metalnessMapUv:Ke&&d(_.metalnessMap.channel),roughnessMapUv:rt&&d(_.roughnessMap.channel),anisotropyMapUv:je&&d(_.anisotropyMap.channel),clearcoatMapUv:L&&d(_.clearcoatMap.channel),clearcoatNormalMapUv:C&&d(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:te&&d(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ve&&d(_.diffuseRoughnessMap.channel),iridescenceMapUv:fe&&d(_.iridescenceMap.channel),iridescenceThicknessMapUv:we&&d(_.iridescenceThicknessMap.channel),sheenColorMapUv:Pe&&d(_.sheenColorMap.channel),sheenRoughnessMapUv:ae&&d(_.sheenRoughnessMap.channel),specularMapUv:oe&&d(_.specularMap.channel),specularColorMapUv:Ae&&d(_.specularColorMap.channel),specularIntensityMapUv:z&&d(_.specularIntensityMap.channel),transmissionMapUv:le&&d(_.transmissionMap.channel),thicknessMapUv:se&&d(_.thicknessMap.channel),alphaMapUv:Se&&d(_.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(be||gt),vertexNormals:!!P.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:A.isPoints===!0&&!!P.attributes.uv&&(pe||Se),fog:!!F,useFog:_.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||P.attributes.normal===void 0&&be===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:U,skinning:A.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:k,morphTextureStride:ie,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:I.filter(Ue=>Ue.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:_.dithering,shadowMapEnabled:r.shadowMap.enabled&&w.length>0,shadowMapType:r.shadowMap.type,toneMapping:ye,decodeVideoTexture:pe&&_.map.isVideoTexture===!0&&ut.getTransfer(_.map.colorSpace)===yt,decodeVideoTextureEmissive:ze&&_.emissiveMap.isVideoTexture===!0&&ut.getTransfer(_.emissiveMap.colorSpace)===yt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===xi,flipSided:_.side===Mn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:ot&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ot&&_.extensions.multiDraw===!0||ce)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return st.vertexUv1s=l.has(1),st.vertexUv2s=l.has(2),st.vertexUv3s=l.has(3),l.clear(),st}function x(_){let M=[];if(_.shaderID?M.push(_.shaderID):(M.push(_.customVertexShaderID),M.push(_.customFragmentShaderID)),_.defines!==void 0)for(let w in _.defines)M.push(w),M.push(_.defines[w]);return _.isRawShaderMaterial===!1&&(m(M,_),g(M,_),M.push(r.outputColorSpace)),M.push(_.customProgramCacheKey),M.join()}function m(_,M){_.push(M.precision),_.push(M.outputColorSpace),_.push(M.envMapMode),_.push(M.envMapPMREM),_.push(M.envMapMaxLod),_.push(M.envMapSize),_.push(M.mapUv),_.push(M.alphaMapUv),_.push(M.lightMapUv),_.push(M.aoMapUv),_.push(M.bumpMapUv),_.push(M.normalMapUv),_.push(M.displacementMapUv),_.push(M.emissiveMapUv),_.push(M.metalnessMapUv),_.push(M.roughnessMapUv),_.push(M.anisotropyMapUv),_.push(M.clearcoatMapUv),_.push(M.clearcoatNormalMapUv),_.push(M.clearcoatRoughnessMapUv),_.push(M.diffuseRoughnessMapUv),_.push(M.iridescenceMapUv),_.push(M.iridescenceThicknessMapUv),_.push(M.sheenColorMapUv),_.push(M.sheenRoughnessMapUv),_.push(M.specularMapUv),_.push(M.specularColorMapUv),_.push(M.specularIntensityMapUv),_.push(M.transmissionMapUv),_.push(M.thicknessMapUv),_.push(M.combine),_.push(M.fogExp2),_.push(M.sizeAttenuation),_.push(M.morphTargetsCount),_.push(M.numSunLights),_.push(M.numDirLights),_.push(M.numPointLights),_.push(M.numSpotLights),_.push(M.numSpotLightMaps),_.push(M.numHemiLights),_.push(M.numRectAreaLights),_.push(M.numSunLightShadows),_.push(M.numDirLightShadows),_.push(M.numPointLightShadows),_.push(M.numSpotLightShadows),_.push(M.numSpotLightShadowsWithMaps),_.push(M.numLightProbes),_.push(M.numLightProbeGrids),_.push(M.shadowMapType),_.push(M.toneMapping),_.push(M.numClippingPlanes),_.push(M.numClipIntersection),_.push(M.depthPacking)}function g(_,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function v(_){let M=u[_.type],w;if(M){let E=vi[M];w=Ep.clone(E.uniforms)}else w=_.uniforms;return w}function S(_,M){let w=h.get(M);return w!==void 0?++w.usedTimes:(w=new Gb(r,M,_,i),c.push(w),h.set(M,w)),w}function y(_){if(--_.usedTimes===0){let M=c.indexOf(_);c[M]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function T(_){o.remove(_)}function b(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:v,acquireProgram:S,releaseProgram:y,releaseShaderCache:T,programs:c,dispose:b}}function Xb(){let r=new WeakMap;function e(a){return r.has(a)}function t(a){let o=r.get(a);return o===void 0&&(o={},r.set(a,o)),o}function n(a){r.delete(a)}function i(a,o,l){r.get(a)[o]=l}function s(){r=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:s}}function qb(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.materialVariant!==e.materialVariant?r.materialVariant-e.materialVariant:r.z!==e.z?r.z-e.z:r.id-e.id}function Cx(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function Rx(){let r=[],e=0,t=[],n=[],i=[];function s(){e=0,t.length=0,n.length=0,i.length=0}function a(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function o(u,d,p,x,m,g){let v=r[e];return v===void 0?(v={id:u.id,object:u,geometry:d,material:p,materialVariant:a(u),groupOrder:x,renderOrder:u.renderOrder,z:m,group:g},r[e]=v):(v.id=u.id,v.object=u,v.geometry=d,v.material=p,v.materialVariant=a(u),v.groupOrder=x,v.renderOrder=u.renderOrder,v.z=m,v.group=g),e++,v}function l(u,d,p,x,m,g,v){v.reversedDepth===!0&&(m=-m);let S=o(u,d,p,x,m,g);p.transmission>0?n.push(S):p.transparent===!0?i.push(S):t.push(S)}function c(u,d,p,x,m,g){let v=o(u,d,p,x,m,g);p.transmission>0?n.unshift(v):p.transparent===!0?i.unshift(v):t.unshift(v)}function h(u,d){t.length>1&&t.sort(u||qb),n.length>1&&n.sort(d||Cx),i.length>1&&i.sort(d||Cx)}function f(){for(let u=e,d=r.length;u<d;u++){let p=r[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:i,init:s,push:l,unshift:c,finish:f,sort:h}}function Yb(){let r=new WeakMap;function e(n,i){let s=r.get(n),a;return s===void 0?(a=new Rx,r.set(n,[a])):i>=s.length?(a=new Rx,s.push(a)):a=s[i],a}function t(){r=new WeakMap}return{get:e,dispose:t}}function Zb(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new D,color:new Oe};break;case"SpotLight":t={position:new D,direction:new D,color:new Oe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new Oe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new Oe,groundColor:new Oe};break;case"RectAreaLight":t={color:new Oe,position:new D,halfWidth:new D,halfHeight:new D};break}return r[e.id]=t,t}}}function Jb(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}var Kb=0;function $b(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function jb(r){let e=new Zb,t=Jb(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new D);let i=new D,s=new $e,a=new $e;function o(c){let h=0,f=0,u=0;for(let I=0;I<9;I++)n.probe[I].set(0,0,0);let d=0,p=0,x=0,m=0,g=0,v=0,S=0,y=0,T=0,b=0,_=0,M=0,w=0,E=0;c.sort($b);for(let I=0,F=c.length;I<F;I++){let P=c[I],V=P.color,Q=P.intensity,N=P.distance,Y=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===er?Y=P.shadow.map.texture:Y=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=V.r*Q,f+=V.g*Q,u+=V.b*Q;else if(P.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(P.sh.coefficients[B],Q);E++}else if(P.isSunLight){let B=e.get(P);if(B.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let K=P.shadow,k=t.get(P);k.shadowIntensity=K.intensity,k.shadowBias=K.bias,k.shadowNormalBias=K.normalBias,k.shadowRadius=K.radius,k.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),n.sunShadow[p]=k,n.sunShadowMap[p]=Y;let ie=K.getViewportCount();for(let ue=0;ue<ie;ue++)n.sunShadowMatrix[x+ue]=K.getMatrix(ue),n.sunShadowCascade[x+ue]=K._cascadeData[ue];x+=ie,p++}n.sun[d]=B,d++}else if(P.isDirectionalLight){let B=e.get(P);if(B.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let K=P.shadow,k=t.get(P);k.shadowIntensity=K.intensity,k.shadowBias=K.bias,k.shadowNormalBias=K.normalBias,k.shadowRadius=K.radius,k.shadowMapSize=K.mapSize,n.directionalShadow[m]=k,n.directionalShadowMap[m]=Y,n.directionalShadowMatrix[m]=P.shadow.matrix,T++}n.directional[m]=B,m++}else if(P.isSpotLight){let B=e.get(P);B.position.setFromMatrixPosition(P.matrixWorld),B.color.copy(V).multiplyScalar(Q),B.distance=N,B.coneCos=Math.cos(P.angle),B.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),B.decay=P.decay,n.spot[v]=B;let K=P.shadow;if(P.map&&(n.spotLightMap[M]=P.map,M++,K.updateMatrices(P),P.castShadow&&w++),n.spotLightMatrix[v]=K.matrix,P.castShadow){let k=t.get(P);k.shadowIntensity=K.intensity,k.shadowBias=K.bias,k.shadowNormalBias=K.normalBias,k.shadowRadius=K.radius,k.shadowMapSize=K.mapSize,n.spotShadow[v]=k,n.spotShadowMap[v]=Y,_++}v++}else if(P.isRectAreaLight){let B=e.get(P);B.color.copy(V).multiplyScalar(Q),B.halfWidth.set(P.width*.5,0,0),B.halfHeight.set(0,P.height*.5,0),n.rectArea[S]=B,S++}else if(P.isPointLight){let B=e.get(P);if(B.color.copy(P.color).multiplyScalar(P.intensity),B.distance=P.distance,B.decay=P.decay,P.castShadow){let K=P.shadow,k=t.get(P);k.shadowIntensity=K.intensity,k.shadowBias=K.bias,k.shadowNormalBias=K.normalBias,k.shadowRadius=K.radius,k.shadowMapSize=K.mapSize,k.shadowCameraNear=K.camera.near,k.shadowCameraFar=K.camera.far,n.pointShadow[g]=k,n.pointShadowMap[g]=Y,n.pointShadowMatrix[g]=P.shadow.matrix,b++}n.point[g]=B,g++}else if(P.isHemisphereLight){let B=e.get(P);B.skyColor.copy(P.color).multiplyScalar(Q),B.groundColor.copy(P.groundColor).multiplyScalar(Q),n.hemi[y]=B,y++}}S>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ne.LTC_FLOAT_1,n.rectAreaLTC2=Ne.LTC_FLOAT_2):(n.rectAreaLTC1=Ne.LTC_HALF_1,n.rectAreaLTC2=Ne.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let A=n.hash;(A.sunLength!==d||A.directionalLength!==m||A.pointLength!==g||A.spotLength!==v||A.rectAreaLength!==S||A.hemiLength!==y||A.numSunShadows!==p||A.numDirectionalShadows!==T||A.numPointShadows!==b||A.numSpotShadows!==_||A.numSpotMaps!==M||A.numLightProbes!==E)&&(n.sun.length=d,n.directional.length=m,n.spot.length=v,n.rectArea.length=S,n.point.length=g,n.hemi.length=y,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+M-w,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=E,A.sunLength=d,A.directionalLength=m,A.pointLength=g,A.spotLength=v,A.rectAreaLength=S,A.hemiLength=y,A.numSunShadows=p,A.numDirectionalShadows=T,A.numPointShadows=b,A.numSpotShadows=_,A.numSpotMaps=M,A.numLightProbes=E,n.version=Kb++)}function l(c,h){let f=0,u=0,d=0,p=0,x=0,m=0,g=h.matrixWorldInverse;for(let v=0,S=c.length;v<S;v++){let y=c[v];if(y.isSunLight){let T=n.sun[f];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(g),f++}else if(y.isDirectionalLight){let T=n.directional[u];T.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(i),T.direction.transformDirection(g),u++}else if(y.isSpotLight){let T=n.spot[p];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(g),T.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(i),T.direction.transformDirection(g),p++}else if(y.isRectAreaLight){let T=n.rectArea[x];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(g),a.identity(),s.copy(y.matrixWorld),s.premultiply(g),a.extractRotation(s),T.halfWidth.set(y.width*.5,0,0),T.halfHeight.set(0,y.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),x++}else if(y.isPointLight){let T=n.point[d];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(g),d++}else if(y.isHemisphereLight){let T=n.hemi[m];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:n}}function Ix(r){let e=new jb(r),t=[],n=[],i=[];function s(f){h.camera=f,t.length=0,n.length=0,i.length=0}function a(f){f.isLightProbeGrid?i.push(f):t.push(f)}function o(f){n.push(f)}function l(){e.setup(t),i.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){e.setupView(t,f)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Qb(r){let e=new WeakMap;function t(i,s=0){let a=e.get(i),o;return a===void 0?(o=new Ix(r),e.set(i,[o])):s>=a.length?(o=new Ix(r),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var ew=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,tw=`uniform sampler2D shadow_pass;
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
}`,nw=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],iw=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],Px=new $e,bc=new D,Op=new D;function rw(r,e,t){let n=new Ai,i=new me,s=new me,a=new St,o=new Aa,l=new Ea,c={},h=t.maxTextureSize,f={[Qi]:Mn,[Mn]:Qi,[xi]:xi},u=new Fn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new me},radius:{value:4}},vertexShader:ew,fragmentShader:tw}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let p=new et;p.setAttribute("position",new xt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Pt(p,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ua;let g=this.type;this.render=function(b,_,M){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;this.type===zd&&(De("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ua);let w=r.getRenderTarget(),E=r.getActiveCubeFace(),A=r.getActiveMipmapLevel(),I=r.state;I.setBlending(Er),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let F=g!==this.type;F&&_.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(V=>V.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,V=b.length;P<V;P++){let Q=b[P],N=Q.shadow;if(N===void 0){De("WebGLShadowMap:",Q,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;i.copy(N.mapSize);let Y=N.getFrameExtents();i.multiply(Y),s.copy(N.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/Y.x),i.x=s.x*Y.x,N.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/Y.y),i.y=s.y*Y.y,N.mapSize.y=s.y));let B=r.state.buffers.depth.getReversed();if(N.camera._reversedDepth=B,N.map===null||F===!0){if(N.map!==null&&(N.map.depthTexture!==null&&(N.map.depthTexture.dispose(),N.map.depthTexture=null),N.map.dispose()),this.type===xs){if(Q.isPointLight){De("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}N.map=new yn(i.x,i.y,{format:er,type:ni,minFilter:Dt,magFilter:Dt,generateMipmaps:!1}),N.map.texture.name=Q.name+".shadowMap",N.map.depthTexture=new Ei(i.x,i.y,vn),N.map.depthTexture.name=Q.name+".shadowMapDepth",N.map.depthTexture.format=wi,N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=zt,N.map.depthTexture.magFilter=zt}else Q.isPointLight?(N.map=new Za(i.x),N.map.depthTexture=new ma(i.x,Hn)):(N.map=new yn(i.x,i.y),N.map.depthTexture=new Ei(i.x,i.y,Hn)),N.map.depthTexture.name=Q.name+".shadowMap",N.map.depthTexture.format=wi,this.type===Ua?(N.map.depthTexture.compareFunction=B?lf:of,N.map.depthTexture.minFilter=Dt,N.map.depthTexture.magFilter=Dt):(N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=zt,N.map.depthTexture.magFilter=zt);N.camera.updateProjectionMatrix()}N.map.isWebGLCubeRenderTarget!==!0&&(N.map.width!==i.x||N.map.height!==i.y)&&N.map.setSize(i.x,i.y);let K=N.map.isWebGLCubeRenderTarget?6:N.getViewportCount();Q.isPointLight!==!0&&N.updateMatrices(Q,M);let k=(N.camera.layers.mask&4294967294)!==0?N.camera.layers:M.layers;for(let ie=0;ie<K;ie++){let ue=N.getCamera(ie);if(Q.isPointLight){let J=N.camera,O=N.matrix,G=Q.distance||J.far;G!==J.far&&(J.far=G,J.updateProjectionMatrix()),bc.setFromMatrixPosition(Q.matrixWorld),J.position.copy(bc),Op.copy(J.position),Op.add(nw[ie]),J.up.copy(iw[ie]),J.lookAt(Op),J.updateMatrixWorld(),O.makeTranslation(-bc.x,-bc.y,-bc.z),Px.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),N._frustum.setFromProjectionMatrix(Px,J.coordinateSystem,J.reversedDepth)}if(N.map.isWebGLCubeRenderTarget)r.setRenderTarget(N.map,ie),r.clear();else{ie===0&&(r.setRenderTarget(N.map),r.clear());let J=N.getViewport(ie);a.set(s.x*J.x,s.y*J.y,s.x*J.z,s.y*J.w),I.viewport(a)}n=N.getFrustum(ie),y(_,M,ue,Q,k,this.type)}N.isPointLightShadow!==!0&&this.type===xs&&v(N,M),N.needsUpdate=!1}g=this.type,m.needsUpdate=!1,r.setRenderTarget(w,E,A)};function v(b,_){let M=e.update(x);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null?b.mapPass=new yn(i.x,i.y,{format:er,type:ni}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),u.uniforms.shadow_pass.value=b.map.depthTexture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,r.setRenderTarget(b.mapPass),r.clear(),r.renderBufferDirect(_,null,M,u,x,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,r.setRenderTarget(b.map),r.clear(),r.renderBufferDirect(_,null,M,d,x,null)}function S(b,_,M,w){let E=null,A=M.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(A!==void 0)E=A;else if(E=M.isPointLight===!0?l:o,r.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let I=E.uuid,F=_.uuid,P=c[I];P===void 0&&(P={},c[I]=P);let V=P[F];V===void 0&&(V=E.clone(),P[F]=V,_.addEventListener("dispose",T)),E=V}if(E.visible=_.visible,E.wireframe=_.wireframe,w===xs?E.side=_.shadowSide!==null?_.shadowSide:_.side:E.side=_.shadowSide!==null?_.shadowSide:f[_.side],E.alphaMap=_.alphaMap,E.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,E.map=_.map,E.clipShadows=_.clipShadows,E.clippingPlanes=_.clippingPlanes,E.clipIntersection=_.clipIntersection,E.displacementMap=_.displacementMap,E.displacementScale=_.displacementScale,E.displacementBias=_.displacementBias,E.wireframeLinewidth=_.wireframeLinewidth,E.linewidth=_.linewidth,M.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let I=r.properties.get(E);I.light=M}return E}function y(b,_,M,w,E,A){if(b.visible===!1)return;if(b.layers.test(E)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&A===xs)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,b.matrixWorld);let P=e.update(b),V=b.material;if(Array.isArray(V)){let Q=P.groups;for(let N=0,Y=Q.length;N<Y;N++){let B=Q[N],K=V[B.materialIndex];if(K&&K.visible){let k=S(b,K,w,A);b.onBeforeShadow(r,b,_,M,P,k,B),r.renderBufferDirect(M,null,P,k,b,B),b.onAfterShadow(r,b,_,M,P,k,B)}}}else if(V.visible){let Q=S(b,V,w,A);b.onBeforeShadow(r,b,_,M,P,Q,null),r.renderBufferDirect(M,null,P,Q,b,null),b.onAfterShadow(r,b,_,M,P,Q,null)}}let F=b.children;for(let P=0,V=F.length;P<V;P++)y(F[P],_,M,w,E,A)}function T(b){b.target.removeEventListener("dispose",T);for(let M in c){let w=c[M],E=b.target.uuid;E in w&&(w[E].dispose(),delete w[E])}}}function sw(r,e){function t(){let z=!1,le=new St,se=null,Ee=new St(0,0,0,0);return{setMask:function(Se){se!==Se&&!z&&(r.colorMask(Se,Se,Se,Se),se=Se)},setLocked:function(Se){z=Se},setClear:function(Se,Te,Xe,ot,ye){ye===!0&&(Se*=ot,Te*=ot,Xe*=ot),le.set(Se,Te,Xe,ot),Ee.equals(le)===!1&&(r.clearColor(Se,Te,Xe,ot),Ee.copy(le))},reset:function(){z=!1,se=null,Ee.set(-1,0,0,0)}}}function n(){let z=!1,le=!1,se=null,Ee=null,Se=null;return{setReversed:function(Te){if(le!==Te){let Xe=e.get("EXT_clip_control");Te?Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.ZERO_TO_ONE_EXT):Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.NEGATIVE_ONE_TO_ONE_EXT),le=Te;let ot=Se;Se=null,this.setClear(ot)}},getReversed:function(){return le},setTest:function(Te){Te?U(r.DEPTH_TEST):Z(r.DEPTH_TEST)},setMask:function(Te){se!==Te&&!z&&(r.depthMask(Te),se=Te)},setFunc:function(Te){if(le&&(Te=ex[Te]),Ee!==Te){switch(Te){case To:r.depthFunc(r.NEVER);break;case Ao:r.depthFunc(r.ALWAYS);break;case Eo:r.depthFunc(r.LESS);break;case Qr:r.depthFunc(r.LEQUAL);break;case Co:r.depthFunc(r.EQUAL);break;case Ro:r.depthFunc(r.GEQUAL);break;case Io:r.depthFunc(r.GREATER);break;case Po:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}Ee=Te}},setLocked:function(Te){z=Te},setClear:function(Te){Se!==Te&&(Se=Te,le&&(Te=1-Te),r.clearDepth(Te))},reset:function(){z=!1,se=null,Ee=null,Se=null,le=!1}}}function i(){let z=!1,le=null,se=null,Ee=null,Se=null,Te=null,Xe=null,ot=null,ye=null;return{setTest:function(qe){z||(qe?U(r.STENCIL_TEST):Z(r.STENCIL_TEST))},setMask:function(qe){le!==qe&&!z&&(r.stencilMask(qe),le=qe)},setFunc:function(qe,st,Ue){(se!==qe||Ee!==st||Se!==Ue)&&(r.stencilFunc(qe,st,Ue),se=qe,Ee=st,Se=Ue)},setOp:function(qe,st,Ue){(Te!==qe||Xe!==st||ot!==Ue)&&(r.stencilOp(qe,st,Ue),Te=qe,Xe=st,ot=Ue)},setLocked:function(qe){z=qe},setClear:function(qe){ye!==qe&&(r.clearStencil(qe),ye=qe)},reset:function(){z=!1,le=null,se=null,Ee=null,Se=null,Te=null,Xe=null,ot=null,ye=null}}}let s=new t,a=new n,o=new i,l={},c=new WeakMap,h={},f={},u={},d=new WeakMap,p=[],x=null,m=!1,g=null,v=null,S=null,y=null,T=null,b=null,_=null,M=new Oe(0,0,0),w=0,E=!1,A=null,I=null,F=null,P=null,V=null,Q=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,Y=0,B=r.getParameter(r.VERSION);B.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(B)[1]),N=Y>=1):B.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),N=Y>=2);let K=null,k={},ie=r.getParameter(r.SCISSOR_BOX),ue=r.getParameter(r.VIEWPORT),J=new St().fromArray(ie),O=new St().fromArray(ue);function G(z,le,se,Ee){let Se=new Uint8Array(4),Te=r.createTexture();r.bindTexture(z,Te),r.texParameteri(z,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(z,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Xe=0;Xe<se;Xe++)z===r.TEXTURE_3D||z===r.TEXTURE_2D_ARRAY?r.texImage3D(le,0,r.RGBA,1,1,Ee,0,r.RGBA,r.UNSIGNED_BYTE,Se):r.texImage2D(le+Xe,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,Se);return Te}let q={};q[r.TEXTURE_2D]=G(r.TEXTURE_2D,r.TEXTURE_2D,1),q[r.TEXTURE_CUBE_MAP]=G(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),q[r.TEXTURE_2D_ARRAY]=G(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),q[r.TEXTURE_3D]=G(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),U(r.DEPTH_TEST),a.setFunc(Qr),Me(!1),be(zu),U(r.CULL_FACE),$(Er);function U(z){h[z]!==!0&&(r.enable(z),h[z]=!0)}function Z(z){h[z]!==!1&&(r.disable(z),h[z]=!1)}function ce(z,le){return u[z]!==le?(r.bindFramebuffer(z,le),u[z]=le,z===r.DRAW_FRAMEBUFFER&&(u[r.FRAMEBUFFER]=le),z===r.FRAMEBUFFER&&(u[r.DRAW_FRAMEBUFFER]=le),!0):!1}function pe(z,le){let se=p,Ee=!1;if(z){se=d.get(le),se===void 0&&(se=[],d.set(le,se));let Se=z.textures;if(se.length!==Se.length||se[0]!==r.COLOR_ATTACHMENT0){for(let Te=0,Xe=Se.length;Te<Xe;Te++)se[Te]=r.COLOR_ATTACHMENT0+Te;se.length=Se.length,Ee=!0}}else se[0]!==r.BACK&&(se[0]=r.BACK,Ee=!0);Ee&&r.drawBuffers(se)}function _e(z){return x!==z?(r.useProgram(z),x=z,!0):!1}let j={[Cr]:r.FUNC_ADD,[Gd]:r.FUNC_SUBTRACT,[Vd]:r.FUNC_REVERSE_SUBTRACT};j[Hd]=r.MIN,j[Wd]=r.MAX;let X={[Xd]:r.ZERO,[qd]:r.ONE,[Yd]:r.SRC_COLOR,[Hu]:r.SRC_ALPHA,[Qd]:r.SRC_ALPHA_SATURATE,[$d]:r.DST_COLOR,[Jd]:r.DST_ALPHA,[Zd]:r.ONE_MINUS_SRC_COLOR,[Wu]:r.ONE_MINUS_SRC_ALPHA,[jd]:r.ONE_MINUS_DST_COLOR,[Kd]:r.ONE_MINUS_DST_ALPHA,[ep]:r.CONSTANT_COLOR,[tp]:r.ONE_MINUS_CONSTANT_COLOR,[np]:r.CONSTANT_ALPHA,[ip]:r.ONE_MINUS_CONSTANT_ALPHA};function $(z,le,se,Ee,Se,Te,Xe,ot,ye,qe){if(z===Er){m===!0&&(Z(r.BLEND),m=!1);return}if(m===!1&&(U(r.BLEND),m=!0),z!==kd){if(z!==g||qe!==E){if((v!==Cr||T!==Cr)&&(r.blendEquation(r.FUNC_ADD),v=Cr,T=Cr),qe)switch(z){case _s:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case ku:r.blendFunc(r.ONE,r.ONE);break;case Gu:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Vu:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:We("WebGLState: Invalid blending: ",z);break}else switch(z){case _s:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case ku:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case Gu:We("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Vu:We("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:We("WebGLState: Invalid blending: ",z);break}S=null,y=null,b=null,_=null,M.set(0,0,0),w=0,g=z,E=qe}return}Se=Se||le,Te=Te||se,Xe=Xe||Ee,(le!==v||Se!==T)&&(r.blendEquationSeparate(j[le],j[Se]),v=le,T=Se),(se!==S||Ee!==y||Te!==b||Xe!==_)&&(r.blendFuncSeparate(X[se],X[Ee],X[Te],X[Xe]),S=se,y=Ee,b=Te,_=Xe),(ot.equals(M)===!1||ye!==w)&&(r.blendColor(ot.r,ot.g,ot.b,ye),M.copy(ot),w=ye),g=z,E=!1}function he(z,le){z.side===xi?Z(r.CULL_FACE):U(r.CULL_FACE);let se=z.side===Mn;le&&(se=!se),Me(se),z.blending===_s&&z.transparent===!1?$(Er):$(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),a.setFunc(z.depthFunc),a.setTest(z.depthTest),a.setMask(z.depthWrite),s.setMask(z.colorWrite);let Ee=z.stencilWrite;o.setTest(Ee),Ee&&(o.setMask(z.stencilWriteMask),o.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),o.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),ze(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?U(r.SAMPLE_ALPHA_TO_COVERAGE):Z(r.SAMPLE_ALPHA_TO_COVERAGE)}function Me(z){A!==z&&(z?r.frontFace(r.CW):r.frontFace(r.CCW),A=z)}function be(z){z!==Od?(U(r.CULL_FACE),z!==I&&(z===zu?r.cullFace(r.BACK):z===Bd?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Z(r.CULL_FACE),I=z}function Re(z){z!==F&&(N&&r.lineWidth(z),F=z)}function ze(z,le,se){z?(U(r.POLYGON_OFFSET_FILL),(P!==le||V!==se)&&(P=le,V=se,a.getReversed()&&(le=-le,se=-se),r.polygonOffset(le,se))):Z(r.POLYGON_OFFSET_FILL)}function Ke(z){z?U(r.SCISSOR_TEST):Z(r.SCISSOR_TEST)}function rt(z){z===void 0&&(z=r.TEXTURE0+Q-1),K!==z&&(r.activeTexture(z),K=z)}function gt(z,le,se){se===void 0&&(K===null?se=r.TEXTURE0+Q-1:se=K);let Ee=k[se];Ee===void 0&&(Ee={type:void 0,texture:void 0},k[se]=Ee),(Ee.type!==z||Ee.texture!==le)&&(K!==se&&(r.activeTexture(se),K=se),r.bindTexture(z,le||q[z]),Ee.type=z,Ee.texture=le)}function W(){let z=k[K];z!==void 0&&z.type!==void 0&&(r.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function Wt(){try{r.compressedTexImage2D(...arguments)}catch(z){We("WebGLState:",z)}}function ht(){try{r.compressedTexImage3D(...arguments)}catch(z){We("WebGLState:",z)}}function At(){try{r.texSubImage2D(...arguments)}catch(z){We("WebGLState:",z)}}function Ie(){try{r.texSubImage3D(...arguments)}catch(z){We("WebGLState:",z)}}function Ot(){try{r.compressedTexSubImage2D(...arguments)}catch(z){We("WebGLState:",z)}}function Ze(){try{r.compressedTexSubImage3D(...arguments)}catch(z){We("WebGLState:",z)}}function je(){try{r.texStorage2D(...arguments)}catch(z){We("WebGLState:",z)}}function L(){try{r.texStorage3D(...arguments)}catch(z){We("WebGLState:",z)}}function C(){try{r.texImage2D(...arguments)}catch(z){We("WebGLState:",z)}}function te(){try{r.texImage3D(...arguments)}catch(z){We("WebGLState:",z)}}function ve(z){return f[z]!==void 0?f[z]:r.getParameter(z)}function fe(z,le){f[z]!==le&&(r.pixelStorei(z,le),f[z]=le)}function we(z){J.equals(z)===!1&&(r.scissor(z.x,z.y,z.z,z.w),J.copy(z))}function Pe(z){O.equals(z)===!1&&(r.viewport(z.x,z.y,z.z,z.w),O.copy(z))}function ae(z,le){let se=c.get(le);se===void 0&&(se=new WeakMap,c.set(le,se));let Ee=se.get(z);Ee===void 0&&(Ee=r.getUniformBlockIndex(le,z.name),r.uniformBlockBinding(le,Ee,Ee),se.set(z,Ee))}function oe(z,le,se){let Se=c.get(le).get(z);l[Se]!==se&&(r.bindBufferBase(r.UNIFORM_BUFFER,Se,se),l[Se]=se)}function Ae(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),a.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),r.pixelStorei(r.PACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.BROWSER_DEFAULT_WEBGL),r.pixelStorei(r.PACK_ROW_LENGTH,0),r.pixelStorei(r.PACK_SKIP_PIXELS,0),r.pixelStorei(r.PACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_ROW_LENGTH,0),r.pixelStorei(r.UNPACK_IMAGE_HEIGHT,0),r.pixelStorei(r.UNPACK_SKIP_PIXELS,0),r.pixelStorei(r.UNPACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_SKIP_IMAGES,0),h={},f={},K=null,k={},u={},l={},d=new WeakMap,p=[],x=null,m=!1,g=null,v=null,S=null,y=null,T=null,b=null,_=null,M=new Oe(0,0,0),w=0,E=!1,A=null,I=null,F=null,P=null,V=null,J.set(0,0,r.canvas.width,r.canvas.height),O.set(0,0,r.canvas.width,r.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:U,disable:Z,bindFramebuffer:ce,drawBuffers:pe,useProgram:_e,setBlending:$,setMaterial:he,setFlipSided:Me,setCullFace:be,setLineWidth:Re,setPolygonOffset:ze,setScissorTest:Ke,activeTexture:rt,bindTexture:gt,unbindTexture:W,compressedTexImage2D:Wt,compressedTexImage3D:ht,texImage2D:C,texImage3D:te,pixelStorei:fe,getParameter:ve,updateUBOMapping:ae,uniformBlockBinding:oe,texStorage2D:je,texStorage3D:L,texSubImage2D:At,texSubImage3D:Ie,compressedTexSubImage2D:Ot,compressedTexSubImage3D:Ze,scissor:we,viewport:Pe,reset:Ae}}function aw(r,e,t,n,i,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new me,h=new WeakMap,f=new Set,u,d=new WeakMap,p=new Set,x=new FinalizationRegistry(L=>p.delete(L)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,C){return m?new OffscreenCanvas(L,C):aa("canvas")}function v(L,C,te){let ve=1,fe=je(L);if((fe.width>te||fe.height>te)&&(ve=te/Math.max(fe.width,fe.height)),ve<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let we=Math.floor(ve*fe.width),Pe=Math.floor(ve*fe.height);u===void 0&&(u=g(we,Pe));let ae=C?g(we,Pe):u;return ae.width=we,ae.height=Pe,ae.getContext("2d").drawImage(L,0,0,we,Pe),De("WebGLRenderer: Texture has been resized from ("+fe.width+"x"+fe.height+") to ("+we+"x"+Pe+")."),ae}else return"data"in L&&De("WebGLRenderer: Image in DataTexture is too big ("+fe.width+"x"+fe.height+")."),L;return L}function S(L){return L.generateMipmaps}function y(L){r.generateMipmap(L)}function T(L){return L.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?r.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function b(L,C,te,ve,fe,we=!1){if(L!==null){if(r[L]!==void 0)return r[L];De("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let Pe;ve&&(Pe=e.get("EXT_texture_norm16"),Pe||De("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ae=C;if(C===r.RED&&(te===r.FLOAT&&(ae=r.R32F),te===r.HALF_FLOAT&&(ae=r.R16F),te===r.UNSIGNED_BYTE&&(ae=r.R8),te===r.UNSIGNED_SHORT&&Pe&&(ae=Pe.R16_EXT),te===r.SHORT&&Pe&&(ae=Pe.R16_SNORM_EXT)),C===r.RED_INTEGER&&(te===r.UNSIGNED_BYTE&&(ae=r.R8UI),te===r.UNSIGNED_SHORT&&(ae=r.R16UI),te===r.UNSIGNED_INT&&(ae=r.R32UI),te===r.BYTE&&(ae=r.R8I),te===r.SHORT&&(ae=r.R16I),te===r.INT&&(ae=r.R32I)),C===r.RG&&(te===r.FLOAT&&(ae=r.RG32F),te===r.HALF_FLOAT&&(ae=r.RG16F),te===r.UNSIGNED_BYTE&&(ae=r.RG8),te===r.UNSIGNED_SHORT&&Pe&&(ae=Pe.RG16_EXT),te===r.SHORT&&Pe&&(ae=Pe.RG16_SNORM_EXT)),C===r.RG_INTEGER&&(te===r.UNSIGNED_BYTE&&(ae=r.RG8UI),te===r.UNSIGNED_SHORT&&(ae=r.RG16UI),te===r.UNSIGNED_INT&&(ae=r.RG32UI),te===r.BYTE&&(ae=r.RG8I),te===r.SHORT&&(ae=r.RG16I),te===r.INT&&(ae=r.RG32I)),C===r.RGB_INTEGER&&(te===r.UNSIGNED_BYTE&&(ae=r.RGB8UI),te===r.UNSIGNED_SHORT&&(ae=r.RGB16UI),te===r.UNSIGNED_INT&&(ae=r.RGB32UI),te===r.BYTE&&(ae=r.RGB8I),te===r.SHORT&&(ae=r.RGB16I),te===r.INT&&(ae=r.RGB32I)),C===r.RGBA_INTEGER&&(te===r.UNSIGNED_BYTE&&(ae=r.RGBA8UI),te===r.UNSIGNED_SHORT&&(ae=r.RGBA16UI),te===r.UNSIGNED_INT&&(ae=r.RGBA32UI),te===r.BYTE&&(ae=r.RGBA8I),te===r.SHORT&&(ae=r.RGBA16I),te===r.INT&&(ae=r.RGBA32I)),C===r.RGB&&(te===r.UNSIGNED_SHORT&&Pe&&(ae=Pe.RGB16_EXT),te===r.SHORT&&Pe&&(ae=Pe.RGB16_SNORM_EXT),te===r.UNSIGNED_INT_5_9_9_9_REV&&(ae=r.RGB9_E5),te===r.UNSIGNED_INT_10F_11F_11F_REV&&(ae=r.R11F_G11F_B10F)),C===r.RGBA){let oe=we?sa:ut.getTransfer(fe);te===r.FLOAT&&(ae=r.RGBA32F),te===r.HALF_FLOAT&&(ae=r.RGBA16F),te===r.UNSIGNED_BYTE&&(ae=oe===yt?r.SRGB8_ALPHA8:r.RGBA8),te===r.UNSIGNED_SHORT&&Pe&&(ae=Pe.RGBA16_EXT),te===r.SHORT&&Pe&&(ae=Pe.RGBA16_SNORM_EXT),te===r.UNSIGNED_SHORT_4_4_4_4&&(ae=r.RGBA4),te===r.UNSIGNED_SHORT_5_5_5_1&&(ae=r.RGB5_A1)}return(ae===r.R16F||ae===r.R32F||ae===r.RG16F||ae===r.RG32F||ae===r.RGBA16F||ae===r.RGBA32F)&&e.get("EXT_color_buffer_float"),ae}function _(L,C){let te;return L?C===null||C===Hn||C===Ir?te=r.DEPTH24_STENCIL8:C===vn?te=r.DEPTH32F_STENCIL8:C===ys&&(te=r.DEPTH24_STENCIL8,De("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===Hn||C===Ir?te=r.DEPTH_COMPONENT24:C===vn?te=r.DEPTH_COMPONENT32F:C===ys&&(te=r.DEPTH_COMPONENT16),te}function M(L,C){return S(L)===!0||L.isFramebufferTexture&&L.minFilter!==zt&&L.minFilter!==Dt?Math.log2(Math.max(C.width,C.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?C.mipmaps.length:1}function w(L){let C=new WeakRef(L);n.get(L).__ref=C,p.add(C),x.register(L,C,C)}function E(L){let C=n.get(L).__ref;C!==void 0&&(p.delete(C),x.unregister(C))}function A(L){F(L.target)}function I(L){P(L.target)}function F(L){L.removeEventListener("dispose",A),E(L),Q(L),L.isVideoTexture&&h.delete(L),L.isHTMLTexture&&f.delete(L)}function P(L){L.removeEventListener("dispose",I),E(L),Y(L)}function V(){for(let L of p){let C=L.deref();C!==void 0&&(C.isRenderTarget===!0?P(C):F(C))}p.clear(),f.clear()}function Q(L){let C=n.get(L);if(C.__webglInit===void 0)return;let te=L.source,ve=d.get(te);if(ve){let fe=ve[C.__cacheKey];fe.usedTimes--,fe.usedTimes===0&&N(L),Object.keys(ve).length===0&&d.delete(te)}n.remove(L)}function N(L){let C=n.get(L);r.deleteTexture(C.__webglTexture);let te=L.source,ve=d.get(te);delete ve[C.__cacheKey],a.memory.textures--}function Y(L){let C=n.get(L);C.__depthDisposeCallback&&C.__depthDisposeCallback();let te=L.depthTexture;if(te&&te.renderTarget===L&&F(te),L.isWebGLCubeRenderTarget)for(let fe=0;fe<6;fe++){if(Array.isArray(C.__webglFramebuffer[fe]))for(let we=0;we<C.__webglFramebuffer[fe].length;we++)r.deleteFramebuffer(C.__webglFramebuffer[fe][we]);else r.deleteFramebuffer(C.__webglFramebuffer[fe]);C.__webglDepthbuffer&&r.deleteRenderbuffer(C.__webglDepthbuffer[fe])}else{if(Array.isArray(C.__webglFramebuffer))for(let fe=0;fe<C.__webglFramebuffer.length;fe++)r.deleteFramebuffer(C.__webglFramebuffer[fe]);else r.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&r.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&r.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let fe=0;fe<C.__webglColorRenderbuffer.length;fe++)C.__webglColorRenderbuffer[fe]&&r.deleteRenderbuffer(C.__webglColorRenderbuffer[fe]);C.__webglDepthRenderbuffer&&r.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let ve=L.textures;for(let fe=0,we=ve.length;fe<we;fe++){let Pe=n.get(ve[fe]);Pe.__webglTexture&&(r.deleteTexture(Pe.__webglTexture),a.memory.textures--),n.remove(ve[fe])}n.remove(L)}let B=0;function K(){B=0}function k(){return B}function ie(L){B=L}function ue(){let L=B;return L>=i.maxTextures&&De("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+i.maxTextures),B+=1,L}function J(L){let C=[];return C.push(L.wrapS),C.push(L.wrapT),C.push(L.wrapR||0),C.push(L.magFilter),C.push(L.minFilter),C.push(L.anisotropy),C.push(L.internalFormat),C.push(L.format),C.push(L.type),C.push(L.generateMipmaps),C.push(L.mipmapsAutoUpdate),C.push(L.premultiplyAlpha),C.push(L.flipY),C.push(L.unpackAlignment),C.push(L.colorSpace),C.join()}function O(L,C){let te=n.get(L);if(L.isVideoTexture&&Ot(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&te.__version!==L.version){let ve=L.image;if(ve===null)De("WebGLRenderer: Texture marked for update but no image data found.");else if(ve.complete===!1)De("WebGLRenderer: Texture marked for update but image is incomplete");else{he(te,L,C);return}}else L.isExternalTexture&&(te.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(r.TEXTURE_2D,te.__webglTexture,r.TEXTURE0+C)}function G(L,C){let te=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&te.__version!==L.version){he(te,L,C);return}else L.isExternalTexture&&(te.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(r.TEXTURE_2D_ARRAY,te.__webglTexture,r.TEXTURE0+C)}function q(L,C){let te=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&te.__version!==L.version){he(te,L,C);return}t.bindTexture(r.TEXTURE_3D,te.__webglTexture,r.TEXTURE0+C)}function U(L,C){let te=n.get(L);if(L.version>0&&te.__version!==L.version){Me(te,L,C);return}t.bindTexture(r.TEXTURE_CUBE_MAP,te.__webglTexture,r.TEXTURE0+C)}let Z={[ea]:r.REPEAT,[An]:r.CLAMP_TO_EDGE,[ta]:r.MIRRORED_REPEAT},ce={[zt]:r.NEAREST,[ju]:r.NEAREST_MIPMAP_NEAREST,[vs]:r.NEAREST_MIPMAP_LINEAR,[Dt]:r.LINEAR,[za]:r.LINEAR_MIPMAP_NEAREST,[ti]:r.LINEAR_MIPMAP_LINEAR},pe={[gp]:r.NEVER,[cf]:r.ALWAYS,[xp]:r.LESS,[of]:r.LEQUAL,[_p]:r.EQUAL,[lf]:r.GEQUAL,[vp]:r.GREATER,[yp]:r.NOTEQUAL};function _e(L,C){if(C.type===vn&&e.has("OES_texture_float_linear")===!1&&(C.magFilter===Dt||C.magFilter===za||C.magFilter===vs||C.magFilter===ti||C.minFilter===Dt||C.minFilter===za||C.minFilter===vs||C.minFilter===ti)&&De("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(L,r.TEXTURE_WRAP_S,Z[C.wrapS]),r.texParameteri(L,r.TEXTURE_WRAP_T,Z[C.wrapT]),(L===r.TEXTURE_3D||L===r.TEXTURE_2D_ARRAY)&&r.texParameteri(L,r.TEXTURE_WRAP_R,Z[C.wrapR]),r.texParameteri(L,r.TEXTURE_MAG_FILTER,ce[C.magFilter]),r.texParameteri(L,r.TEXTURE_MIN_FILTER,ce[C.minFilter]),C.compareFunction&&(r.texParameteri(L,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(L,r.TEXTURE_COMPARE_FUNC,pe[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===zt||C.minFilter!==vs&&C.minFilter!==ti||C.type===vn&&e.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||n.get(C).__currentAnisotropy){let te=e.get("EXT_texture_filter_anisotropic");r.texParameterf(L,te.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,i.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy}}}function j(L,C){let te=!1;L.__webglInit===void 0&&(L.__webglInit=!0,C.addEventListener("dispose",A),w(C));let ve=C.source,fe=d.get(ve);fe===void 0&&(fe={},d.set(ve,fe));let we=J(C);if(we!==L.__cacheKey){fe[we]===void 0&&(fe[we]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,te=!0),fe[we].usedTimes++;let Pe=fe[L.__cacheKey];Pe!==void 0&&(fe[L.__cacheKey].usedTimes--,Pe.usedTimes===0&&N(C)),L.__cacheKey=we,L.__webglTexture=fe[we].texture}return te}function X(L,C,te){return Math.floor(Math.floor(L/te)/C)}function $(L,C,te,ve){let we=L.updateRanges;if(we.length===0)t.texSubImage2D(r.TEXTURE_2D,0,0,0,C.width,C.height,te,ve,C.data);else{we.sort((z,le)=>z.start-le.start);let Pe=0;for(let z=1;z<we.length;z++){let le=we[Pe],se=we[z],Ee=le.start+le.count,Se=X(se.start,C.width,4),Te=X(le.start,C.width,4);se.start<=Ee+1&&Se===Te&&X(se.start+se.count-1,C.width,4)===Se?le.count=Math.max(le.count,se.start+se.count-le.start):(++Pe,we[Pe]=se)}we.length=Pe+1;let ae=t.getParameter(r.UNPACK_ROW_LENGTH),oe=t.getParameter(r.UNPACK_SKIP_PIXELS),Ae=t.getParameter(r.UNPACK_SKIP_ROWS);t.pixelStorei(r.UNPACK_ROW_LENGTH,C.width);for(let z=0,le=we.length;z<le;z++){let se=we[z],Ee=Math.floor(se.start/4),Se=Math.ceil(se.count/4),Te=Ee%C.width,Xe=Math.floor(Ee/C.width),ot=Se,ye=1;t.pixelStorei(r.UNPACK_SKIP_PIXELS,Te),t.pixelStorei(r.UNPACK_SKIP_ROWS,Xe),t.texSubImage2D(r.TEXTURE_2D,0,Te,Xe,ot,ye,te,ve,C.data)}L.clearUpdateRanges(),t.pixelStorei(r.UNPACK_ROW_LENGTH,ae),t.pixelStorei(r.UNPACK_SKIP_PIXELS,oe),t.pixelStorei(r.UNPACK_SKIP_ROWS,Ae)}}function he(L,C,te){let ve=r.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(ve=r.TEXTURE_2D_ARRAY),C.isData3DTexture&&(ve=r.TEXTURE_3D);let fe=j(L,C),we=C.source;t.bindTexture(ve,L.__webglTexture,r.TEXTURE0+te);let Pe=n.get(we);if(we.version!==Pe.__version||fe===!0){if(t.activeTexture(r.TEXTURE0+te),(typeof ImageBitmap<"u"&&C.image instanceof ImageBitmap)===!1){let ye=ut.getPrimaries(ut.workingColorSpace),qe=C.colorSpace===Di?null:ut.getPrimaries(C.colorSpace),st=C.colorSpace===Di||ye===qe?r.NONE:r.BROWSER_DEFAULT_WEBGL;t.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,C.flipY),t.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),t.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,st)}t.pixelStorei(r.UNPACK_ALIGNMENT,C.unpackAlignment);let oe=v(C.image,!1,i.maxTextureSize);oe=Ze(C,oe);let Ae=s.convert(C.format,C.colorSpace),z=s.convert(C.type),le=b(C.internalFormat,Ae,z,C.normalized,C.colorSpace,C.isVideoTexture);_e(ve,C);let se,Ee=C.mipmaps,Se=C.isVideoTexture!==!0,Te=Pe.__version===void 0||fe===!0,Xe=we.dataReady,ot=M(C,oe);if(C.isDepthTexture)le=_(C.format===Pi,C.type),Te&&(Se?t.texStorage2D(r.TEXTURE_2D,1,le,oe.width,oe.height):t.texImage2D(r.TEXTURE_2D,0,le,oe.width,oe.height,0,Ae,z,null));else if(C.isDataTexture)if(Ee.length>0){Se&&Te&&t.texStorage2D(r.TEXTURE_2D,ot,le,Ee[0].width,Ee[0].height);for(let ye=0,qe=Ee.length;ye<qe;ye++)se=Ee[ye],Se?Xe&&t.texSubImage2D(r.TEXTURE_2D,ye,0,0,se.width,se.height,Ae,z,se.data):t.texImage2D(r.TEXTURE_2D,ye,le,se.width,se.height,0,Ae,z,se.data);C.generateMipmaps=!1}else Se?(Te&&t.texStorage2D(r.TEXTURE_2D,ot,le,oe.width,oe.height),Xe&&$(C,oe,Ae,z)):t.texImage2D(r.TEXTURE_2D,0,le,oe.width,oe.height,0,Ae,z,oe.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){Se&&Te&&t.texStorage3D(r.TEXTURE_2D_ARRAY,ot,le,Ee[0].width,Ee[0].height,oe.depth);for(let ye=0,qe=Ee.length;ye<qe;ye++)if(se=Ee[ye],C.format!==Cn)if(Ae!==null)if(Se){if(Xe)if(C.layerUpdates.size>0){let st=ff(se.width,se.height,C.format,C.type);for(let Ue of C.layerUpdates){let wt=se.data.subarray(Ue*st/se.data.BYTES_PER_ELEMENT,(Ue+1)*st/se.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ye,0,0,Ue,se.width,se.height,1,Ae,wt)}}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ye,0,0,0,se.width,se.height,oe.depth,Ae,se.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,ye,le,se.width,se.height,oe.depth,0,se.data,0,0);else De("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Se?Xe&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,ye,0,0,0,se.width,se.height,oe.depth,Ae,z,se.data):t.texImage3D(r.TEXTURE_2D_ARRAY,ye,le,se.width,se.height,oe.depth,0,Ae,z,se.data);C.layerUpdates.size>0&&C.clearLayerUpdates()}else{Se&&Te&&t.texStorage2D(r.TEXTURE_2D,ot,le,Ee[0].width,Ee[0].height);for(let ye=0,qe=Ee.length;ye<qe;ye++)se=Ee[ye],C.format!==Cn?Ae!==null?Se?Xe&&t.compressedTexSubImage2D(r.TEXTURE_2D,ye,0,0,se.width,se.height,Ae,se.data):t.compressedTexImage2D(r.TEXTURE_2D,ye,le,se.width,se.height,0,se.data):De("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Se?Xe&&t.texSubImage2D(r.TEXTURE_2D,ye,0,0,se.width,se.height,Ae,z,se.data):t.texImage2D(r.TEXTURE_2D,ye,le,se.width,se.height,0,Ae,z,se.data)}else if(C.isDataArrayTexture)if(Se){if(Te&&t.texStorage3D(r.TEXTURE_2D_ARRAY,ot,le,oe.width,oe.height,oe.depth),Xe)if(C.layerUpdates.size>0){let ye=ff(oe.width,oe.height,C.format,C.type);for(let qe of C.layerUpdates){let st=oe.data.subarray(qe*ye/oe.data.BYTES_PER_ELEMENT,(qe+1)*ye/oe.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,qe,oe.width,oe.height,1,Ae,z,st)}C.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,Ae,z,oe.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,le,oe.width,oe.height,oe.depth,0,Ae,z,oe.data);else if(C.isData3DTexture)Se?(Te&&t.texStorage3D(r.TEXTURE_3D,ot,le,oe.width,oe.height,oe.depth),Xe&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,Ae,z,oe.data)):t.texImage3D(r.TEXTURE_3D,0,le,oe.width,oe.height,oe.depth,0,Ae,z,oe.data);else if(C.isFramebufferTexture){if(Te)if(Se)t.texStorage2D(r.TEXTURE_2D,ot,le,oe.width,oe.height);else{let ye=oe.width,qe=oe.height;for(let st=0;st<ot;st++)t.texImage2D(r.TEXTURE_2D,st,le,ye,qe,0,Ae,z,null),ye>>=1,qe>>=1}}else if(C.isHTMLTexture){if("texElementImage2D"in r){let ye=r.canvas;if(ye.hasAttribute("layoutsubtree")||ye.setAttribute("layoutsubtree","true"),oe.parentNode!==ye){ye.appendChild(oe),f.add(C),ye.onpaint=qe=>{let st=qe.changedElements;for(let Ue of f)st.includes(Ue.image)&&(Ue.needsUpdate=!0)},ye.requestPaint();return}if(r.texElementImage2D.length===3)r.texElementImage2D(r.TEXTURE_2D,r.RGBA8,oe);else{let st=r.RGBA,Ue=r.RGBA,wt=r.UNSIGNED_BYTE;r.texElementImage2D(r.TEXTURE_2D,0,st,Ue,wt,oe)}r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)}}else if(Ee.length>0){if(Se&&Te){let ye=je(Ee[0]);t.texStorage2D(r.TEXTURE_2D,ot,le,ye.width,ye.height)}for(let ye=0,qe=Ee.length;ye<qe;ye++)se=Ee[ye],Se?Xe&&t.texSubImage2D(r.TEXTURE_2D,ye,0,0,Ae,z,se):t.texImage2D(r.TEXTURE_2D,ye,le,Ae,z,se);C.generateMipmaps=!1}else if(Se){if(Te){let ye=je(oe);t.texStorage2D(r.TEXTURE_2D,ot,le,ye.width,ye.height)}Xe&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,Ae,z,oe)}else t.texImage2D(r.TEXTURE_2D,0,le,Ae,z,oe);S(C)&&C.mipmapsAutoUpdate===!0&&y(ve),Pe.__version=we.version,C.onUpdate&&C.onUpdate(C)}L.__version=C.version}function Me(L,C,te){if(C.image.length!==6)return;let ve=j(L,C),fe=C.source;t.bindTexture(r.TEXTURE_CUBE_MAP,L.__webglTexture,r.TEXTURE0+te);let we=n.get(fe);if(fe.version!==we.__version||ve===!0){t.activeTexture(r.TEXTURE0+te);let Pe=ut.getPrimaries(ut.workingColorSpace),ae=C.colorSpace===Di?null:ut.getPrimaries(C.colorSpace),oe=C.colorSpace===Di||Pe===ae?r.NONE:r.BROWSER_DEFAULT_WEBGL;t.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,C.flipY),t.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),t.pixelStorei(r.UNPACK_ALIGNMENT,C.unpackAlignment),t.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,oe);let Ae=C.isCompressedTexture||C.image[0].isCompressedTexture,z=C.image[0]&&C.image[0].isDataTexture,le=[];for(let Ue=0;Ue<6;Ue++)!Ae&&!z?le[Ue]=v(C.image[Ue],!0,i.maxCubemapSize):le[Ue]=z?C.image[Ue].image:C.image[Ue],le[Ue]=Ze(C,le[Ue]);let se=le[0],Ee=s.convert(C.format,C.colorSpace),Se=s.convert(C.type),Te=b(C.internalFormat,Ee,Se,C.normalized,C.colorSpace),Xe=C.isVideoTexture!==!0,ot=we.__version===void 0||ve===!0,ye=fe.dataReady,qe=M(C,se);_e(r.TEXTURE_CUBE_MAP,C);let st;if(C.isDepthTexture){if(Te=_(C.format===Pi,C.type),ot)if(Xe)t.texStorage2D(r.TEXTURE_CUBE_MAP,1,Te,se.width,se.height);else for(let Ue=0;Ue<6;Ue++)t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,Te,se.width,se.height,0,Ee,Se,null)}else if(Ae){Xe&&ot&&t.texStorage2D(r.TEXTURE_CUBE_MAP,qe,Te,se.width,se.height);for(let Ue=0;Ue<6;Ue++){st=le[Ue].mipmaps;for(let wt=0;wt<st.length;wt++){let en=st[wt];C.format!==Cn?Ee!==null?Xe?ye&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,wt,0,0,en.width,en.height,Ee,en.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,wt,Te,en.width,en.height,0,en.data):De("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Xe?ye&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,wt,0,0,en.width,en.height,Ee,Se,en.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,wt,Te,en.width,en.height,0,Ee,Se,en.data)}}}else{if(st=C.mipmaps,Xe&&ot){st.length>0&&qe++;let Ue=je(le[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,qe,Te,Ue.width,Ue.height)}for(let Ue=0;Ue<6;Ue++)if(z){Xe?ye&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,0,0,le[Ue].width,le[Ue].height,Ee,Se,le[Ue].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,Te,le[Ue].width,le[Ue].height,0,Ee,Se,le[Ue].data);for(let wt=0;wt<st.length;wt++){let ir=st[wt].image[Ue].image;Xe?ye&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,wt+1,0,0,ir.width,ir.height,Ee,Se,ir.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,wt+1,Te,ir.width,ir.height,0,Ee,Se,ir.data)}}else{Xe?ye&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,0,0,Ee,Se,le[Ue]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,Te,Ee,Se,le[Ue]);for(let wt=0;wt<st.length;wt++){let en=st[wt];Xe?ye&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,wt+1,0,0,Ee,Se,en.image[Ue]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,wt+1,Te,Ee,Se,en.image[Ue])}}}S(C)&&C.mipmapsAutoUpdate===!0&&y(r.TEXTURE_CUBE_MAP),we.__version=fe.version,C.onUpdate&&C.onUpdate(C)}L.__version=C.version}function be(L,C,te,ve,fe,we){let Pe=s.convert(te.format,te.colorSpace),ae=s.convert(te.type),oe=b(te.internalFormat,Pe,ae,te.normalized,te.colorSpace),Ae=n.get(C),z=n.get(te);if(z.__renderTarget=C,!Ae.__hasExternalTextures){let le=Math.max(1,C.width>>we),se=Math.max(1,C.height>>we);fe===r.TEXTURE_3D||fe===r.TEXTURE_2D_ARRAY?t.texImage3D(fe,we,oe,le,se,C.depth,0,Pe,ae,null):t.texImage2D(fe,we,oe,le,se,0,Pe,ae,null)}t.bindFramebuffer(r.FRAMEBUFFER,L),Ie(C)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,ve,fe,z.__webglTexture,0,At(C)):(fe===r.TEXTURE_2D||fe>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&fe<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,ve,fe,z.__webglTexture,we),t.bindFramebuffer(r.FRAMEBUFFER,null)}function Re(L,C,te){if(r.bindRenderbuffer(r.RENDERBUFFER,L),C.depthBuffer){let ve=C.depthTexture,fe=ve&&ve.isDepthTexture?ve.type:null,we=_(C.stencilBuffer,fe),Pe=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;Ie(C)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,At(C),we,C.width,C.height):te?r.renderbufferStorageMultisample(r.RENDERBUFFER,At(C),we,C.width,C.height):r.renderbufferStorage(r.RENDERBUFFER,we,C.width,C.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,Pe,r.RENDERBUFFER,L)}else{let ve=C.textures;for(let fe=0;fe<ve.length;fe++){let we=ve[fe],Pe=s.convert(we.format,we.colorSpace),ae=s.convert(we.type),oe=b(we.internalFormat,Pe,ae,we.normalized,we.colorSpace);Ie(C)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,At(C),oe,C.width,C.height):te?r.renderbufferStorageMultisample(r.RENDERBUFFER,At(C),oe,C.width,C.height):r.renderbufferStorage(r.RENDERBUFFER,oe,C.width,C.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function ze(L,C,te){let ve=C.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(r.FRAMEBUFFER,L),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let fe=n.get(C.depthTexture);fe.__renderTarget=C;let we=ve?C.depthTexture.image[0]:C.depthTexture.image;(!fe.__webglTexture||we.width!==C.width||we.height!==C.height)&&(we.width=C.width,we.height=C.height,C.depthTexture.needsUpdate=!0),ve?U(C.depthTexture,0):O(C.depthTexture,0);let Pe=fe.__webglTexture,ae=At(C),oe=ve?r.TEXTURE_CUBE_MAP_POSITIVE_X+te:r.TEXTURE_2D,Ae=C.depthTexture.format===Pi?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(C.depthTexture.format===wi)Ie(C)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,Ae,oe,Pe,0,ae):r.framebufferTexture2D(r.FRAMEBUFFER,Ae,oe,Pe,0);else if(C.depthTexture.format===Pi)Ie(C)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,Ae,oe,Pe,0,ae):r.framebufferTexture2D(r.FRAMEBUFFER,Ae,oe,Pe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ke(L){let C=n.get(L),te=L.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==L.depthTexture){let ve=L.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),ve){let fe=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,ve.removeEventListener("dispose",fe)};ve.addEventListener("dispose",fe),C.__depthDisposeCallback=fe}C.__boundDepthTexture=ve}if(L.depthTexture&&!C.__autoAllocateDepthBuffer)if(te)for(let ve=0;ve<6;ve++)ze(C.__webglFramebuffer[ve],L,ve);else L.texture.mipmaps.length>0?ze(C.__webglFramebuffer[0],L,0):ze(C.__webglFramebuffer,L,0);else if(te){C.__webglDepthbuffer=[];for(let ve=0;ve<6;ve++)if(t.bindFramebuffer(r.FRAMEBUFFER,C.__webglFramebuffer[ve]),C.__webglDepthbuffer[ve]===void 0)C.__webglDepthbuffer[ve]=r.createRenderbuffer(),Re(C.__webglDepthbuffer[ve],L,!1);else{let fe=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,we=C.__webglDepthbuffer[ve];r.bindRenderbuffer(r.RENDERBUFFER,we),r.framebufferRenderbuffer(r.FRAMEBUFFER,fe,r.RENDERBUFFER,we)}}else if(L.texture.mipmaps.length>0?t.bindFramebuffer(r.FRAMEBUFFER,C.__webglFramebuffer[0]):t.bindFramebuffer(r.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=r.createRenderbuffer(),Re(C.__webglDepthbuffer,L,!1);else{let fe=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,we=C.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,we),r.framebufferRenderbuffer(r.FRAMEBUFFER,fe,r.RENDERBUFFER,we)}t.bindFramebuffer(r.FRAMEBUFFER,null)}function rt(L,C,te){let ve=n.get(L);C!==void 0&&be(ve.__webglFramebuffer,L,L.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),te!==void 0&&Ke(L)}function gt(L){let C=L.texture,te=n.get(L),ve=n.get(C);L.addEventListener("dispose",I),w(L);let fe=L.textures,we=L.isWebGLCubeRenderTarget===!0,Pe=fe.length>1;if(Pe||(ve.__webglTexture===void 0&&(ve.__webglTexture=r.createTexture()),ve.__version=C.version,a.memory.textures++),we){te.__webglFramebuffer=[];for(let ae=0;ae<6;ae++)if(C.mipmaps.length>0){te.__webglFramebuffer[ae]=[];for(let oe=0;oe<C.mipmaps.length;oe++)te.__webglFramebuffer[ae][oe]=r.createFramebuffer()}else te.__webglFramebuffer[ae]=r.createFramebuffer()}else{if(C.mipmaps.length>0){te.__webglFramebuffer=[];for(let ae=0;ae<C.mipmaps.length;ae++)te.__webglFramebuffer[ae]=r.createFramebuffer()}else te.__webglFramebuffer=r.createFramebuffer();if(Pe)for(let ae=0,oe=fe.length;ae<oe;ae++){let Ae=n.get(fe[ae]);Ae.__webglTexture===void 0&&(Ae.__webglTexture=r.createTexture(),a.memory.textures++)}if(L.samples>0&&Ie(L)===!1){te.__webglMultisampledFramebuffer=r.createFramebuffer(),te.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,te.__webglMultisampledFramebuffer);for(let ae=0;ae<fe.length;ae++){let oe=fe[ae];te.__webglColorRenderbuffer[ae]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,te.__webglColorRenderbuffer[ae]);let Ae=s.convert(oe.format,oe.colorSpace),z=s.convert(oe.type),le=b(oe.internalFormat,Ae,z,oe.normalized,oe.colorSpace,L.isXRRenderTarget===!0),se=At(L);r.renderbufferStorageMultisample(r.RENDERBUFFER,se,le,L.width,L.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ae,r.RENDERBUFFER,te.__webglColorRenderbuffer[ae])}r.bindRenderbuffer(r.RENDERBUFFER,null),L.depthBuffer&&(te.__webglDepthRenderbuffer=r.createRenderbuffer(),Re(te.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(we){t.bindTexture(r.TEXTURE_CUBE_MAP,ve.__webglTexture),_e(r.TEXTURE_CUBE_MAP,C);for(let ae=0;ae<6;ae++)if(C.mipmaps.length>0)for(let oe=0;oe<C.mipmaps.length;oe++)be(te.__webglFramebuffer[ae][oe],L,C,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+ae,oe);else be(te.__webglFramebuffer[ae],L,C,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0);S(C)?y(r.TEXTURE_CUBE_MAP):C.mipmaps.length>0&&r.texParameteri(r.TEXTURE_CUBE_MAP,r.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),t.unbindTexture()}else if(Pe){for(let ae=0,oe=fe.length;ae<oe;ae++){let Ae=fe[ae],z=n.get(Ae),le=r.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(le=L.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(le,z.__webglTexture),_e(le,Ae),be(te.__webglFramebuffer,L,Ae,r.COLOR_ATTACHMENT0+ae,le,0),S(Ae)&&y(le)}t.unbindTexture()}else{let ae=r.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ae=L.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(ae,ve.__webglTexture),_e(ae,C),C.mipmaps.length>0)for(let oe=0;oe<C.mipmaps.length;oe++)be(te.__webglFramebuffer[oe],L,C,r.COLOR_ATTACHMENT0,ae,oe);else be(te.__webglFramebuffer,L,C,r.COLOR_ATTACHMENT0,ae,0);S(C)?y(ae):C.mipmaps.length>0&&r.texParameteri(ae,r.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),t.unbindTexture()}L.depthBuffer&&Ke(L)}function W(L){let C=L.textures;for(let te=0,ve=C.length;te<ve;te++){let fe=C[te];if(S(fe)&&fe.mipmapsAutoUpdate===!0){let we=T(L),Pe=n.get(fe).__webglTexture;t.bindTexture(we,Pe),y(we),t.unbindTexture()}}}let Wt=[];function ht(L){if(L.samples>0){if(Ie(L)===!1){let C=L.textures,te=L.width,ve=L.height,fe=r.COLOR_BUFFER_BIT,we=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Pe=n.get(L),ae=C.length>1;if(ae)for(let Ae=0;Ae<C.length;Ae++)t.bindFramebuffer(r.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ae,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,Pe.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ae,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer[0]):t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let Ae=0;Ae<C.length;Ae++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(fe|=r.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(fe|=r.STENCIL_BUFFER_BIT)),ae){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,Pe.__webglColorRenderbuffer[Ae]);let z=n.get(C[Ae]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,z,0)}r.blitFramebuffer(0,0,te,ve,0,0,te,ve,fe,r.NEAREST),l===!0&&(Wt.length=0,Wt.push(r.COLOR_ATTACHMENT0+Ae),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&Wt.push(we),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,Wt))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),ae)for(let Ae=0;Ae<C.length;Ae++){t.bindFramebuffer(r.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ae,r.RENDERBUFFER,Pe.__webglColorRenderbuffer[Ae]);let z=n.get(C[Ae]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,Pe.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ae,r.TEXTURE_2D,z,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){let C=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[C])}}}function At(L){return Math.min(i.maxSamples,L.samples)}function Ie(L){let C=n.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function Ot(L){let C=a.render.frame;h.get(L)!==C&&(h.set(L,C),L.update())}function Ze(L,C){let te=L.colorSpace,ve=L.format,fe=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||te!==ra&&te!==Di&&(ut.getTransfer(te)===yt?(ve!==Cn||fe!==In)&&De("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):We("WebGLTextures: Unsupported texture color space:",te)),C}function je(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=ue,this.resetTextureUnits=K,this.getTextureUnits=k,this.setTextureUnits=ie,this.setTexture2D=O,this.setTexture2DArray=G,this.setTexture3D=q,this.setTextureCube=U,this.rebindTextures=rt,this.setupRenderTarget=gt,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=ht,this.setupDepthRenderbuffer=Ke,this.setupFrameBufferTexture=be,this.useMultisampledRTT=Ie,this.dispose=V}function Vx(r,e){function t(n,i=Di){let s,a=ut.getTransfer(i);if(n===In)return r.UNSIGNED_BYTE;if(n===kl)return r.UNSIGNED_SHORT_4_4_4_4;if(n===Gl)return r.UNSIGNED_SHORT_5_5_5_1;if(n===tf)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===nf)return r.UNSIGNED_INT_10F_11F_11F_REV;if(n===Qu)return r.BYTE;if(n===ef)return r.SHORT;if(n===ys)return r.UNSIGNED_SHORT;if(n===zl)return r.INT;if(n===Hn)return r.UNSIGNED_INT;if(n===vn)return r.FLOAT;if(n===ni)return r.HALF_FLOAT;if(n===rf)return r.ALPHA;if(n===sf)return r.RGB;if(n===Cn)return r.RGBA;if(n===wi)return r.DEPTH_COMPONENT;if(n===Pi)return r.DEPTH_STENCIL;if(n===Vl)return r.RED;if(n===ka)return r.RED_INTEGER;if(n===er)return r.RG;if(n===Hl)return r.RG_INTEGER;if(n===Wl)return r.RGBA_INTEGER;if(n===Ga||n===Va||n===Ha||n===Wa)if(a===yt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Ga)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Va)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ha)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Wa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Ga)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Va)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ha)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Wa)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Xl||n===ql||n===Yl||n===Zl)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Xl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ql)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Yl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Zl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Jl||n===Kl||n===$l||n===jl||n===Ql||n===Xa||n===ec)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Jl||n===Kl)return a===yt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===$l)return a===yt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===jl)return s.COMPRESSED_R11_EAC;if(n===Ql)return s.COMPRESSED_SIGNED_R11_EAC;if(n===Xa)return s.COMPRESSED_RG11_EAC;if(n===ec)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===tc||n===nc||n===ic||n===rc||n===sc||n===ac||n===oc||n===lc||n===cc||n===hc||n===uc||n===fc||n===dc||n===pc)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===tc)return a===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===nc)return a===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ic)return a===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===rc)return a===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===sc)return a===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ac)return a===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===oc)return a===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===lc)return a===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===cc)return a===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===hc)return a===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===uc)return a===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===fc)return a===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===dc)return a===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===pc)return a===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===mc||n===gc||n===xc)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===mc)return a===yt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===gc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===xc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===_c||n===vc||n===qa||n===yc)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===_c)return s.COMPRESSED_RED_RGTC1_EXT;if(n===vc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===qa)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===yc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ir?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:t}}var ow=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,lw=`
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

}`,Wp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ga(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Fn({vertexShader:ow,fragmentShader:lw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Pt(new $i(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Xp=class extends Nn{constructor(e,t){super();let n=this,i=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,p=null,x=typeof XRWebGLBinding<"u",m=new Wp,g={},v=t.getContextAttributes(),S=null,y=null,T=[],b=[],_=new me,M=null,w=null,E=new Jt;E.viewport=new St;let A=new Jt;A.viewport=new St;let I=[E,A],F=new Ll,P=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let O=T[J];return O===void 0&&(O=new rs,T[J]=O),O.getTargetRaySpace()},this.getControllerGrip=function(J){let O=T[J];return O===void 0&&(O=new rs,T[J]=O),O.getGripSpace()},this.getHand=function(J){let O=T[J];return O===void 0&&(O=new rs,T[J]=O),O.getHandSpace()};function Q(J){let O=b.indexOf(J.inputSource);if(O===-1)return;let G=T[O];G!==void 0&&(G.update(J.inputSource,J.frame,c||a),G.dispatchEvent({type:J.type,data:J.inputSource}))}function N(){i.removeEventListener("select",Q),i.removeEventListener("selectstart",Q),i.removeEventListener("selectend",Q),i.removeEventListener("squeeze",Q),i.removeEventListener("squeezestart",Q),i.removeEventListener("squeezeend",Q),i.removeEventListener("end",N),i.removeEventListener("inputsourceschange",Y);for(let J=0;J<T.length;J++){let O=b[J];O!==null&&(b[J]=null,T[J].disconnect(O))}P=null,V=null,m.reset();for(let J in g)delete g[J];if(e.setRenderTarget(S),d=null,u=null,f=null,i=null,y=null,ue.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(_.width,_.height,!1),w!==null){let J=w.camera;J.fov=w.fov,J.zoom=w.zoom,J.updateProjectionMatrix(),w=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){s=J,n.isPresenting===!0&&De("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,n.isPresenting===!0&&De("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(i,t)),f},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(J){if(i=J,i!==null){if(S=e.getRenderTarget(),i.addEventListener("select",Q),i.addEventListener("selectstart",Q),i.addEventListener("selectend",Q),i.addEventListener("squeeze",Q),i.addEventListener("squeezestart",Q),i.addEventListener("squeezeend",Q),i.addEventListener("end",N),i.addEventListener("inputsourceschange",Y),v.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let G=null,q=null,U=null;v.depth&&(U=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,G=v.stencil?Pi:wi,q=v.stencil?Ir:Hn);let Z={colorFormat:t.RGBA8,depthFormat:U,scaleFactor:s};f=this.getBinding(),u=f.createProjectionLayer(Z),i.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),y=new yn(u.textureWidth,u.textureHeight,{format:Cn,type:In,depthTexture:new Ei(u.textureWidth,u.textureHeight,q,void 0,void 0,void 0,void 0,void 0,void 0,G),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let G={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(i,t,G),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new yn(d.framebufferWidth,d.framebufferHeight,{format:Cn,type:In,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),ue.setContext(i),ue.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Y(J){for(let O=0;O<J.removed.length;O++){let G=J.removed[O],q=b.indexOf(G);q>=0&&(b[q]=null,T[q].disconnect(G))}for(let O=0;O<J.added.length;O++){let G=J.added[O],q=b.indexOf(G);if(q===-1){for(let Z=0;Z<T.length;Z++)if(Z>=b.length){b.push(G),q=Z;break}else if(b[Z]===null){b[Z]=G,q=Z;break}if(q===-1)break}let U=T[q];U&&U.connect(G)}}function B(J,O){O===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(O.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(i===null)return;let O=J.near,G=J.far;m.texture!==null&&(m.depthNear>0&&(O=m.depthNear),m.depthFar>0&&(G=m.depthFar)),F.near=A.near=E.near=O,F.far=A.far=E.far=G,(P!==F.near||V!==F.far)&&(i.updateRenderState({depthNear:F.near,depthFar:F.far}),P=F.near,V=F.far),F.layers.mask=J.layers.mask|6,E.layers.mask=F.layers.mask&-5,A.layers.mask=F.layers.mask&-3;let q=J.parent,U=F.cameras;B(F,q);for(let Z=0;Z<U.length;Z++)B(U[Z],q);F.projectionMatrix.copy(E.projectionMatrix),F.projectionMatrixInverse.copy(E.projectionMatrixInverse),w===null&&J.isPerspectiveCamera&&(w={camera:J,fov:J.fov,zoom:J.zoom}),K(J,F,q)};function K(J,O,G){G===null?J.matrix.copy(O.matrixWorld):(J.matrix.copy(G.matrixWorld),J.matrix.invert(),J.matrix.multiply(O.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(O.projectionMatrix),J.projectionMatrixInverse.copy(O.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=es*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(J){l=J,u!==null&&(u.fixedFoveation=J),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=J)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(F)},this.getCameraTexture=function(J){return g[J]};let k=null;function ie(J,O){if(h=O.getViewerPose(c||a),p=O,h!==null){let G=h.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let q=!1;G.length!==F.cameras.length&&(F.cameras.length=0,q=!0);for(let pe=0;pe<G.length;pe++){let _e=G[pe],j=null;if(d!==null)j=d.getViewport(_e);else{let $=f.getViewSubImage(u,_e);j=$.viewport,pe===0&&(e.setRenderTargetTextures(y,$.colorTexture,$.depthStencilTexture),e.setRenderTarget(y))}let X=I[pe];X===void 0&&(X=new Jt,X.layers.enable(pe),X.viewport=new St,I[pe]=X),X.matrix.fromArray(_e.transform.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale),X.projectionMatrix.fromArray(_e.projectionMatrix),X.projectionMatrixInverse.copy(X.projectionMatrix).invert(),X.viewport.set(j.x,j.y,j.width,j.height),pe===0&&(F.matrix.copy(X.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),q===!0&&F.cameras.push(X)}let U=i.enabledFeatures;if(U&&U.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){f=n.getBinding();let pe=f.getDepthInformation(G[0]);pe&&pe.isValid&&pe.texture&&m.init(pe,i.renderState)}if(U&&U.includes("camera-access")&&x){e.state.unbindTexture(),f=n.getBinding();for(let pe=0;pe<G.length;pe++){let _e=G[pe].camera;if(_e){let j=g[_e];j||(j=new ga,g[_e]=j);let X=f.getCameraImage(_e);j.sourceTexture=X}}}}for(let G=0;G<T.length;G++){let q=b[G],U=T[G];q!==null&&U!==void 0&&U.update(q,O,c||a)}k&&k(J,O),O.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:O}),p=null}let ue=new Lx;ue.setAnimationLoop(ie),this.setAnimationLoop=function(J){k=J},this.dispose=function(){}}},cw=new $e,Hx=new Qe;Hx.set(-1,0,0,0,1,0,0,0,1);function hw(r,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Ap(r)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function i(m,g,v,S,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?s(m,g):g.isMeshLambertMaterial?(s(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(s(m,g),f(m,g)):g.isMeshPhongMaterial?(s(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(s(m,g),u(m,g),g.isMeshPhysicalMaterial&&d(m,g,y)):g.isMeshMatcapMaterial?(s(m,g),p(m,g)):g.isMeshDepthMaterial?s(m,g):g.isMeshDistanceMaterial?(s(m,g),x(m,g)):g.isMeshNormalMaterial?s(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,v,S):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Mn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Mn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let v=e.get(g),S=v.envMap,y=v.envMapRotation;S&&(m.envMap.value=S,m.envMapRotation.value.setFromMatrix4(cw.makeRotationFromEuler(y)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Hx),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,v,S){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*v,m.scale.value=S*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function f(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function u(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,v){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Mn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let v=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function uw(r,e,t,n){let i={},s={};function a(v,S){let y=S.program;n.uniformBlockBinding(v,y,i[v.id])}function o(v,S){let y=i[v.id];y===void 0&&(p(v),y=l(v),i[v.id]=y,v.addEventListener("dispose",m));let T=S.program;n.updateUBOMapping(v,T);let b=e.render.frame;s[v.id]!==b&&(c(v),s[v.id]=b)}function l(v){let S=r.createBuffer(),y=v.__size,T=v.usage;return r.bindBuffer(r.UNIFORM_BUFFER,S),r.bufferData(r.UNIFORM_BUFFER,y,T),r.bindBuffer(r.UNIFORM_BUFFER,null),S}function c(v){let S=i[v.id],y=v.uniforms,T=v.__cache;r.bindBuffer(r.UNIFORM_BUFFER,S);for(let b=0,_=y.length;b<_;b++){let M=y[b];if(Array.isArray(M))for(let w=0,E=M.length;w<E;w++)h(M[w],b,w,T);else h(M,b,0,T)}r.bindBuffer(r.UNIFORM_BUFFER,null)}function h(v,S,y,T){if(u(v,S,y,T)===!0){let b=v.__offset,_=v.value;if(Array.isArray(_)){let M=0;for(let w=0;w<_.length;w++){let E=_[w],A=x(E,!0);f(E,v.__data,M),M+=A.storage/Float32Array.BYTES_PER_ELEMENT}}else f(_,v.__data,0);r.bufferSubData(r.UNIFORM_BUFFER,b,v.__data)}}function f(v,S,y){typeof v=="number"||typeof v=="boolean"?S[y]=v:v.isMatrix3?(S[y]=v.elements[0],S[y+1]=v.elements[1],S[y+2]=v.elements[2],S[y+3]=0,S[y+4]=v.elements[3],S[y+5]=v.elements[4],S[y+6]=v.elements[5],S[y+7]=0,S[y+8]=v.elements[6],S[y+9]=v.elements[7],S[y+10]=v.elements[8],S[y+11]=0):ArrayBuffer.isView(v)?S.set(v.subarray(0,S.length-y),y):v.toArray(S,y)}function u(v,S,y,T){let b=v.value,_=S+"_"+y;if(Array.isArray(b)){T[_]===void 0&&(T[_]=[]);let M=T[_],w=!1;for(let E=0;E<b.length;E++)d(b[E],M,E)===!0&&(w=!0);return w}return d(b,T,_)}function d(v,S,y){if(S[y]===void 0)return typeof v=="number"||typeof v=="boolean"?S[y]=v:ArrayBuffer.isView(v)?S[y]=v.slice():S[y]=v.clone(),!0;{let T=S[y];if(typeof v=="number"||typeof v=="boolean"){if(T!==v)return S[y]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(T.equals(v)===!1)return T.copy(v),!0}}return!1}function p(v){let S=v.uniforms,y=0,T=16;for(let _=0,M=S.length;_<M;_++){let w=Array.isArray(S[_])?S[_]:[S[_]];for(let E=0,A=w.length;E<A;E++){let I=w[E],F=Array.isArray(I.value)?I.value:[I.value],P=Array.isArray(S[_])||Array.isArray(I.value),V=y;for(let N=0,Y=F.length;N<Y;N++){let B=F[N],K=x(B,P),k=y%T,ie=k%K.boundary,ue=k+ie;y+=ie,ue!==0&&T-ue<K.storage&&(y+=T-ue),N===0&&(V=y),y+=K.storage}let Q=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new Q((y-V)/Float32Array.BYTES_PER_ELEMENT),I.__offset=V}}let b=y%T;return b>0&&(y+=T-b),v.__size=y,v.__cache={},this}function x(v,S){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=16,y.storage=48):v.isMatrix4?(y.boundary=16,y.storage=64):v.isTexture?De("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(y.boundary=16,y.storage=v.byteLength):De("WebGLRenderer: Unsupported uniform value type.",v),S===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(v){let S=v.target;S.removeEventListener("dispose",m),r.deleteBuffer(i[S.id]),delete i[S.id],delete s[S.id]}function g(){for(let v in i)r.deleteBuffer(i[v]);i={},s={}}return{bind:a,update:o,dispose:g}}var fw=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ni=null;function dw(){return Ni===null&&(Ni=new En(fw,16,16,er,ni),Ni.name="DFG_LUT",Ni.minFilter=Dt,Ni.magFilter=Dt,Ni.wrapS=An,Ni.wrapT=An,Ni.generateMipmaps=!1,Ni.needsUpdate=!0),Ni}var qp=class{constructor(e={}){let{canvas:t=Mp(),context:n=null,depth:i=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=In}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let x=d,m=new Set([Wl,Hl,ka]),g=new Set([In,Hn,ys,Ir,kl,Gl]),v=new Uint32Array(4),S=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},T=null,b=null,_=[],M=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=_i,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,A=!1,I=null,F=null,P=null,V=null;this._outputColorSpace=Tn;let Q=0,N=0,Y=null,B=-1,K=null,k=new St,ie=new St,ue=null,J=new Oe(0),O=0,G=t.width,q=t.height,U=1,Z=null,ce=null,pe=new St(0,0,G,q),_e=new St(0,0,G,q),j=!1,X=new Ai,$=new da,he=!1,Me=!1,be=new $e,Re=new D,ze=new St,Ke={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},rt=!1;function gt(){return Y===null?U:1}let W=n;function Wt(R,H){return t.getContext(R,H)}let ht,At,Ie,Ot,Ze,je,L,C,te,ve,fe,we,Pe,ae,oe,Ae,z,le,se,Ee,Se,Te,Xe;try{let R={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",qe,!1),t.addEventListener("webglcontextrestored",st,!1),t.addEventListener("webglcontextcreationerror",Ue,!1),W===null){let H="webgl2";if(W=Wt(H,R),W===null)throw Wt(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ot()}catch(R){throw t.removeEventListener("webglcontextlost",qe,!1),t.removeEventListener("webglcontextrestored",st,!1),t.removeEventListener("webglcontextcreationerror",Ue,!1),We("WebGLRenderer: "+R.message),R}function ot(){ht=new TS(W),ht.init(),Se=new Vx(W,ht),At=new pS(W,ht,e,Se),Ie=new sw(W,ht),At.reversedDepthBuffer&&u&&Ie.buffers.depth.setReversed(!0),F=W.createFramebuffer(),P=W.createFramebuffer(),V=W.createFramebuffer(),Ot=new CS(W),Ze=new Xb,je=new aw(W,ht,Ie,Ze,At,Se,Ot),L=new wS(E),C=new Iy(W),Te=new fS(W,C),te=new AS(W,C,Ot,Te),ve=new IS(W,te,C,Te,Ot),le=new RS(W,At,je),oe=new mS(Ze),fe=new Wb(E,L,ht,At,Te,oe),we=new hw(E,Ze),Pe=new Yb,ae=new Qb(ht),z=new uS(E,L,Ie,ve,p,l),Ae=new rw(E,ve,At),Xe=new uw(W,Ot,At,Ie),se=new dS(W,ht,Ot),Ee=new ES(W,ht,Ot),Ot.programs=fe.programs,E.capabilities=At,E.extensions=ht,E.properties=Ze,E.renderLists=Pe,E.shadowMap=Ae,E.state=Ie,E.info=Ot}x!==In&&(w=new LS(x,t.width,t.height,o,i,s));let ye=new Xp(E,W);this.xr=ye,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){let R=ht.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=ht.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return U},this.setPixelRatio=function(R){R!==void 0&&(U=R,this.setSize(G,q,!1))},this.getSize=function(R){return R.set(G,q)},this.setSize=function(R,H,re=!0){if(ye.isPresenting){De("WebGLRenderer: Can't change size while VR device is presenting.");return}G=R,q=H,t.width=Math.floor(R*U),t.height=Math.floor(H*U),re===!0&&(t.style.width=R+"px",t.style.height=H+"px"),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,R,H)},this.getDrawingBufferSize=function(R){return R.set(G*U,q*U).floor()},this.setDrawingBufferSize=function(R,H,re){G=R,q=H,U=re,t.width=Math.floor(R*re),t.height=Math.floor(H*re),this.setViewport(0,0,R,H)},this.setEffects=function(R){if(x===In){We("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let H=0;H<R.length;H++)if(R[H].isOutputPass===!0){De("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}w.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(k)},this.getViewport=function(R){return R.copy(pe)},this.setViewport=function(R,H,re,ee){R.isVector4?pe.set(R.x,R.y,R.z,R.w):pe.set(R,H,re,ee),Ie.viewport(k.copy(pe).multiplyScalar(gt()).round())},this.getScissor=function(R){return R.copy(_e)},this.setScissor=function(R,H,re,ee){R.isVector4?_e.set(R.x,R.y,R.z,R.w):_e.set(R,H,re,ee),Ie.scissor(ie.copy(_e).multiplyScalar(gt()).round())},this.getScissorTest=function(){return j},this.setScissorTest=function(R){Ie.setScissorTest(j=R)},this.setOpaqueSort=function(R){Z=R},this.setTransparentSort=function(R){ce=R},this.getClearColor=function(R){return R.copy(z.getClearColor())},this.setClearColor=function(){z.setClearColor(...arguments)},this.getClearAlpha=function(){return z.getClearAlpha()},this.setClearAlpha=function(){z.setClearAlpha(...arguments)},this.clear=function(R=!0,H=!0,re=!0){let ee=0;if(R){let ne=!1;if(Y!==null){let Le=Y.texture.format;ne=m.has(Le)}if(ne){let Le=Y.texture.type,ke=g.has(Le),Ce=z.getClearColor(),Fe=z.getClearAlpha(),He=Ce.r,nt=Ce.g,ft=Ce.b;ke?(v[0]=He,v[1]=nt,v[2]=ft,v[3]=Fe,W.clearBufferuiv(W.COLOR,0,v)):(S[0]=He,S[1]=nt,S[2]=ft,S[3]=Fe,W.clearBufferiv(W.COLOR,0,S))}else ee|=W.COLOR_BUFFER_BIT}H&&(ee|=W.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),re&&(ee|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ee!==0&&W.clear(ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),I=R},this.dispose=function(){t.removeEventListener("webglcontextlost",qe,!1),t.removeEventListener("webglcontextrestored",st,!1),t.removeEventListener("webglcontextcreationerror",Ue,!1),z.dispose(),Pe.dispose(),ae.dispose(),je.dispose(),Ze.dispose(),L.dispose(),ve.dispose(),te.dispose(),Te.dispose(),Xe.dispose(),fe.dispose(),ye.dispose(),ye.removeEventListener("sessionstart",lm),ye.removeEventListener("sessionend",cm),Fr.stop()};function qe(R){R.preventDefault(),oa("WebGLRenderer: Context Lost."),A=!0}function st(){oa("WebGLRenderer: Context Restored."),A=!1;let R=Ot.autoReset,H=Ae.enabled,re=Ae.autoUpdate,ee=Ae.needsUpdate,ne=Ae.type;ot(),Ot.autoReset=R,Ae.enabled=H,Ae.autoUpdate=re,Ae.needsUpdate=ee,Ae.type=ne}function Ue(R){We("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function wt(R){let H=R.target;H.removeEventListener("dispose",wt),en(H)}function en(R){ir(R),Ze.remove(R)}function ir(R){let H=Ze.get(R).programs;H!==void 0&&(H.forEach(function(re){fe.releaseProgram(re)}),R.isShaderMaterial&&fe.releaseShaderCache(R))}this.renderBufferDirect=function(R,H,re,ee,ne,Le){H===null&&(H=Ke);let ke=ne.isMesh&&ne.matrixWorld.determinantAffine()<0,Ce=T_(R,H,re,ee,ne);Ie.setMaterial(ee,ke);let Fe=re.index,He=1;if(ee.wireframe===!0){if(Fe=te.getWireframeAttribute(re),Fe===void 0)return;He=2}let nt=re.drawRange,ft=re.attributes.position,Ge=nt.start*He,dt=(nt.start+nt.count)*He;Le!==null&&(Ge=Math.max(Ge,Le.start*He),dt=Math.min(dt,(Le.start+Le.count)*He)),Fe!==null?(Ge=Math.max(Ge,0),dt=Math.min(dt,Fe.count)):ft!=null&&(Ge=Math.max(Ge,0),dt=Math.min(dt,ft.count));let Xt=dt-Ge;if(Xt<0||Xt===1/0)return;Te.setup(ne,ee,Ce,re,Fe);let It,Et=se;if(Fe!==null&&(It=C.get(Fe),Et=Ee,Et.setIndex(It)),ne.isMesh)ee.wireframe===!0?(Ie.setLineWidth(ee.wireframeLinewidth*gt()),Et.setMode(W.LINES)):Et.setMode(W.TRIANGLES);else if(ne.isLine){let fn=ee.linewidth;fn===void 0&&(fn=1),Ie.setLineWidth(fn*gt()),ne.isLineSegments?Et.setMode(W.LINES):ne.isLineLoop?Et.setMode(W.LINE_LOOP):Et.setMode(W.LINE_STRIP)}else ne.isPoints?Et.setMode(W.POINTS):ne.isSprite&&Et.setMode(W.TRIANGLES);if(ne.isBatchedMesh)if(ht.get("WEBGL_multi_draw"))Et.renderMultiDraw(ne._multiDrawStarts,ne._multiDrawCounts,ne._multiDrawCount);else{let fn=ne._multiDrawStarts,Ve=ne._multiDrawCounts,bn=ne._multiDrawCount,vt=Fe?C.get(Fe).bytesPerElement:1,Or=Ze.get(ee).currentProgram.getUniforms();for(let dn=0;dn<bn;dn++)Or.setValue(W,"_gl_DrawID",dn),Et.render(fn[dn]/vt,Ve[dn])}else if(ne.isInstancedMesh)Et.renderInstances(Ge,Xt,ne.count);else if(re.isInstancedBufferGeometry){let fn=re._maxInstanceCount!==void 0?re._maxInstanceCount:1/0,Ve=Math.min(re.instanceCount,fn);Et.renderInstances(Ge,Xt,Ve)}else Et.render(Ge,Xt)};function om(R,H,re,ee){I!==null&&R.isNodeMaterial&&I.setObject(ee,R),he===!0&&oe.setState(R,re,!1),R.transparent===!0&&R.side===xi&&R.forceSinglePass===!1?(R.side=Mn,R.needsUpdate=!0,no(R,H,ee),R.side=Qi,R.needsUpdate=!0,no(R,H,ee),R.side=xi):no(R,H,ee)}this.compile=function(R,H,re=null){re===null&&(re=R),I!==null&&I.renderStart(R,H,re),b=ae.get(re),b.init(H),M.push(b),re.traverseVisible(function(ne){ne.isLight&&ne.layers.test(H.layers)&&(b.pushLight(ne),ne.castShadow&&b.pushShadow(ne))}),R!==re&&R.traverseVisible(function(ne){ne.isLight&&ne.layers.test(H.layers)&&(b.pushLight(ne),ne.castShadow&&b.pushShadow(ne))}),b.setupLights(),I!==null&&I.updateLights(b.state.lightsArray),Me=this.localClippingEnabled,he=oe.init(this.clippingPlanes,Me),he===!0&&oe.setGlobalState(this.clippingPlanes,H),I!==null&&Ae.render(b.state.shadowsArray,re,H);let ee=new Set;return R.traverse(function(ne){if(!(ne.isMesh||ne.isPoints||ne.isLine||ne.isSprite))return;let Le=ne.material;if(Le)if(Array.isArray(Le))for(let ke=0;ke<Le.length;ke++){let Ce=Le[ke];om(Ce,re,H,ne),ee.add(Ce)}else om(Le,re,H,ne),ee.add(Le)}),b=M.pop(),I!==null&&I.renderEnd(),ee},this.compileAsync=function(R,H,re=null){let ee=this.compile(R,H,re);return new Promise(ne=>{function Le(){if(ee.forEach(function(ke){let Fe=Ze.get(ke).currentProgram;(Fe===void 0||Fe.isReady())&&ee.delete(ke)}),ee.size===0){ne(R);return}setTimeout(Le,10)}ht.get("KHR_parallel_shader_compile")!==null?Le():setTimeout(Le,10)})};let If=null;function b_(R){If&&If(R)}function lm(){Fr.stop()}function cm(){Fr.start()}let Fr=new Lx;Fr.setAnimationLoop(b_),typeof self<"u"&&Fr.setContext(self),this.setAnimationLoop=function(R){If=R,ye.setAnimationLoop(R),R===null?Fr.stop():Fr.start()},ye.addEventListener("sessionstart",lm),ye.addEventListener("sessionend",cm),this.render=function(R,H){if(H!==void 0&&H.isCamera!==!0){We("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;I!==null&&I.renderStart(R,H);let re=ye.enabled===!0&&ye.isPresenting===!0,ee=w!==null&&(Y===null||re)&&w.begin(E,Y);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),ye.enabled===!0&&ye.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(ye.cameraAutoUpdate===!0&&ye.updateCamera(H),H=ye.getCamera()),R.isScene===!0&&R.onBeforeRender(E,R,H,Y),b=ae.get(R,M.length),b.init(H),b.state.textureUnits=je.getTextureUnits(),M.push(b),be.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),H.isArrayCamera?$.setFromArrayCamera(H):X.setFromProjectionMatrix(be,Dn,H.reversedDepth),Me=this.localClippingEnabled,he=oe.init(this.clippingPlanes,Me),T=Pe.get(R,_.length),T.init(),_.push(T),this.info.render.frame++,ye.enabled===!0&&ye.isPresenting===!0){let ke=E.xr.getDepthSensingMesh();ke!==null&&Pf(ke,H,-1/0,E.sortObjects)}Pf(R,H,0,E.sortObjects),T.finish(),I!==null&&I.updateLights(b.state.lightsArray),E.sortObjects===!0&&T.sort(Z,ce),rt=ye.enabled===!1||ye.isPresenting===!1||ye.hasDepthSensing()===!1,rt&&z.addToRenderList(T,R),this.info.autoReset===!0&&this.info.reset(),he===!0&&oe.beginShadows();let ne=b.state.shadowsArray;if(Ae.render(ne,R,H),he===!0&&oe.endShadows(),(ee&&w.hasRenderPass())===!1){let ke=T.opaque,Ce=T.transmissive;if(b.setupLights(),H.isArrayCamera){let Fe=H.cameras;if(Ce.length>0)for(let He=0,nt=Fe.length;He<nt;He++){let ft=Fe[He];um(ke,Ce,R,ft)}rt&&z.render(R);for(let He=0,nt=Fe.length;He<nt;He++){let ft=Fe[He];hm(T,R,ft,ft.viewport)}}else Ce.length>0&&um(ke,Ce,R,H),rt&&z.render(R),hm(T,R,H)}Y!==null&&N===0&&(je.updateMultisampleRenderTarget(Y),je.updateRenderTargetMipmap(Y)),ee&&w.end(E),R.isScene===!0&&R.onAfterRender(E,R,H),Te.resetDefaultState(),B=-1,K=null,M.pop(),M.length>0?(b=M[M.length-1],je.setTextureUnits(b.state.textureUnits),he===!0&&oe.setGlobalState(E.clippingPlanes,b.state.camera)):b=null,_.pop(),_.length>0?T=_[_.length-1]:T=null,I!==null&&I.renderEnd()};function Pf(R,H,re,ee){if(R.visible===!1)return;if(R.layers.test(H.layers)){if(R.isGroup)re=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(H);else if(R.isLight)b.pushLight(R),R.castShadow&&b.pushShadow(R);else if(R.isSprite){let ke=H.isArrayCamera?$:X;if(!R.frustumCulled||R.intersectsFrustum(ke)){ee&&ze.setFromMatrixPosition(R.matrixWorld).applyMatrix4(be);let Ce=ve.update(R),Fe=R.material;Fe.visible&&T.push(R,Ce,Fe,re,ze.z,null,H)}}else if(R.isMesh||R.isLine||R.isPoints){let ke=H.isArrayCamera?$:X;if(!R.frustumCulled||R.intersectsFrustum(ke)){let Ce=ve.update(R),Fe=R.material;if(ee&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),ze.copy(R.boundingSphere.center)):(Ce.boundingSphere===null&&Ce.computeBoundingSphere(),ze.copy(Ce.boundingSphere.center)),ze.applyMatrix4(R.matrixWorld).applyMatrix4(be)),Array.isArray(Fe)){let He=Ce.groups;for(let nt=0,ft=He.length;nt<ft;nt++){let Ge=He[nt],dt=Fe[Ge.materialIndex];dt&&dt.visible&&T.push(R,Ce,dt,re,ze.z,Ge,H)}}else Fe.visible&&T.push(R,Ce,Fe,re,ze.z,null,H)}}}let Le=R.children;for(let ke=0,Ce=Le.length;ke<Ce;ke++)Pf(Le[ke],H,re,ee)}function hm(R,H,re,ee){let{opaque:ne,transmissive:Le,transparent:ke}=R;b.setupLightsView(re),he===!0&&oe.setGlobalState(E.clippingPlanes,re),ee&&Ie.viewport(k.copy(ee)),ne.length>0&&Uc(ne,H,re),Le.length>0&&Uc(Le,H,re),ke.length>0&&Uc(ke,H,re),Ie.buffers.depth.setTest(!0),Ie.buffers.depth.setMask(!0),Ie.buffers.color.setMask(!0),Ie.setPolygonOffset(!1)}function um(R,H,re,ee){if((re.isScene===!0?re.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[ee.id]===void 0){let Ge=ht.has("EXT_color_buffer_half_float")||ht.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[ee.id]=new yn(1,1,{generateMipmaps:!0,type:Ge?ni:In,minFilter:ti,samples:Math.max(4,At.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ut.workingColorSpace})}let Le=b.state.transmissionRenderTarget[ee.id],ke=ee.viewport||k;Le.setSize(ke.z*E.transmissionResolutionScale,ke.w*E.transmissionResolutionScale);let Ce=E.getRenderTarget(),Fe=E.getActiveCubeFace(),He=E.getActiveMipmapLevel();E.setRenderTarget(Le),E.getClearColor(J),O=E.getClearAlpha(),O<1&&E.setClearColor(16777215,.5),E.clear(),rt&&z.render(re);let nt=E.toneMapping;E.toneMapping=_i;let ft=ee.viewport;if(ee.viewport!==void 0&&(ee.viewport=void 0),b.setupLightsView(ee),he===!0&&oe.setGlobalState(E.clippingPlanes,ee),Uc(R,re,ee),je.updateMultisampleRenderTarget(Le),je.updateRenderTargetMipmap(Le),ht.has("WEBGL_multisampled_render_to_texture")===!1){let Ge=!1;for(let dt=0,Xt=H.length;dt<Xt;dt++){let It=H[dt],{object:Et,geometry:fn,material:Ve,group:bn}=It;if(Ve.side===xi&&Et.layers.test(ee.layers)){let vt=Ve.side;Ve.side=Mn,Ve.needsUpdate=!0,fm(Et,re,ee,fn,Ve,bn),Ve.side=vt,Ve.needsUpdate=!0,Ge=!0}}Ge===!0&&(je.updateMultisampleRenderTarget(Le),je.updateRenderTargetMipmap(Le))}E.setRenderTarget(Ce,Fe,He),E.setClearColor(J,O),ft!==void 0&&(ee.viewport=ft),E.toneMapping=nt}function Uc(R,H,re){let ee=H.isScene===!0?H.overrideMaterial:null;for(let ne=0,Le=R.length;ne<Le;ne++){let ke=R[ne],{object:Ce,geometry:Fe,group:He}=ke,nt=ke.material;nt.allowOverride===!0&&ee!==null&&(nt=ee),Ce.layers.test(re.layers)&&fm(Ce,H,re,Fe,nt,He)}}function fm(R,H,re,ee,ne,Le){I!==null&&ne.isNodeMaterial&&I.setObject(R,ne),R.onBeforeRender(E,H,re,ee,ne,Le),R.modelViewMatrix.multiplyMatrices(re.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),ne.onBeforeRender(E,H,re,ee,R,Le),ne.transparent===!0&&ne.side===xi&&ne.forceSinglePass===!1?(ne.side=Mn,ne.needsUpdate=!0,E.renderBufferDirect(re,H,ee,ne,R,Le),ne.side=Qi,ne.needsUpdate=!0,E.renderBufferDirect(re,H,ee,ne,R,Le),ne.side=xi):E.renderBufferDirect(re,H,ee,ne,R,Le),R.onAfterRender(E,H,re,ee,ne,Le)}function dm(R){let H=0;for(let re of R)re.texture!==null&&H++;return H}function no(R,H,re){H.isScene!==!0&&(H=Ke);let ee=Ze.get(R),ne=b.state.lights,Le=b.state.shadowsArray,ke=ne.state.version,Ce=fe.getParameters(R,ne.state,Le,H,re,b.state.lightProbeGridArray),Fe=fe.getProgramCacheKey(Ce),He=ee.programs;ee.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?H.environment:null,ee.fog=H.fog;let nt=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;ee.envMap=L.get(R.envMap||ee.environment,nt),ee.envMapRotation=ee.environment!==null&&R.envMap===null?H.environmentRotation:R.envMapRotation,He===void 0&&(R.addEventListener("dispose",wt),He=new Map,ee.programs=He,ee.programVariants=new Map);let ft=He.get(Fe);if(ft!==void 0){if(ee.currentProgram===ft&&ee.lightsStateVersion===ke)return mm(R,Ce),ft}else Ce.uniforms=fe.getUniforms(R),I!==null&&R.isNodeMaterial&&I.build(R,re,Ce),R.onBeforeCompile(Ce,E),ft=fe.acquireProgram(Ce,Fe),He.set(Fe,ft),ee.uniforms=Ce.uniforms;let Ge=ee.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Ge.clippingPlanes=oe.uniform),mm(R,Ce),ee.needsLights=E_(R),ee.lightsStateVersion=ke,ee.needsLights&&(Ge.ambientLightColor.value=ne.state.ambient,Ge.lightProbe.value=ne.state.probe,Ge.sunLights.value=ne.state.sun,Ge.sunLightShadows.value=ne.state.sunShadow,Ge.directionalLights.value=ne.state.directional,Ge.directionalLightShadows.value=ne.state.directionalShadow,Ge.spotLights.value=ne.state.spot,Ge.spotLightShadows.value=ne.state.spotShadow,Ge.rectAreaLights.value=ne.state.rectArea,Ge.ltc_1.value=ne.state.rectAreaLTC1,Ge.ltc_2.value=ne.state.rectAreaLTC2,Ge.pointLights.value=ne.state.point,Ge.pointLightShadows.value=ne.state.pointShadow,Ge.hemisphereLights.value=ne.state.hemi,Ge.sunShadowMatrix.value=ne.state.sunShadowMatrix,Ge.sunShadowCascade.value=ne.state.sunShadowCascade,Ge.directionalShadowMatrix.value=ne.state.directionalShadowMatrix,Ge.spotLightMatrix.value=ne.state.spotLightMatrix,Ge.spotLightMap.value=ne.state.spotLightMap,Ge.pointShadowMatrix.value=ne.state.pointShadowMatrix),ee.numLightProbeGrids=dm(b.state.lightProbeGridArray),ee.currentProgram=ft,ee.uniformsList=null,ft}function w_(R,H,re,ee,ne){let Le=Ze.get(R),ke=Le.currentProgram.id+","+ee+","+ne,Ce=Le.programVariants.get(ke);return Ce===void 0?(Ce=no(R,H,re),Le.programVariants.set(ke,Ce)):(Le.currentProgram=Ce,Le.uniformsList=null,Le.outputColorSpace=ee,Le.toneMapping=ne),Ce}function pm(R){if(R.uniformsList===null){let H=R.currentProgram.getUniforms();R.uniformsList=Ya.seqWithValue(H.seq,R.uniforms)}return R.uniformsList}function mm(R,H){let re=Ze.get(R);re.outputColorSpace=H.outputColorSpace,re.batching=H.batching,re.batchingColor=H.batchingColor,re.instancing=H.instancing,re.instancingColor=H.instancingColor,re.instancingMorph=H.instancingMorph,re.skinning=H.skinning,re.morphTargets=H.morphTargets,re.morphNormals=H.morphNormals,re.morphColors=H.morphColors,re.morphTargetsCount=H.morphTargetsCount,re.numClippingPlanes=H.numClippingPlanes,re.numIntersection=H.numClipIntersection,re.vertexAlphas=H.vertexAlphas,re.vertexTangents=H.vertexTangents,re.toneMapping=H.toneMapping}function T_(R,H,re,ee,ne){H.isScene!==!0&&(H=Ke),je.resetTextureUnits();let Le=H.fog,ke=ee.isMeshStandardMaterial||ee.isMeshLambertMaterial||ee.isMeshPhongMaterial?H.environment:null,Ce=Y===null?E.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:ut.workingColorSpace,Fe=ee.isMeshStandardMaterial||ee.isMeshLambertMaterial&&!ee.envMap||ee.isMeshPhongMaterial&&!ee.envMap,He=L.get(ee.envMap||ke,Fe),nt=ee.vertexColors===!0&&!!re.attributes.color&&re.attributes.color.itemSize===4,ft=!!re.attributes.tangent&&(!!ee.normalMap||ee.anisotropy>0),Ge=!!re.morphAttributes.position,dt=!!re.morphAttributes.normal,Xt=!!re.morphAttributes.color,It=_i;ee.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(It=E.toneMapping);let Et=re.morphAttributes.position||re.morphAttributes.normal||re.morphAttributes.color,fn=Et!==void 0?Et.length:0,Ve=Ze.get(ee),bn=b.state.lights;if(he===!0&&(Me===!0||R!==K)){let Ut=R===K&&ee.id===B;oe.setState(ee,R,Ut)}let vt=!1,Or=!1;ee.version===Ve.__version?Ve.needsLights&&Ve.lightsStateVersion!==bn.state.version||ne.isBatchedMesh&&Ve.batching===!1||!ne.isBatchedMesh&&Ve.batching===!0||ne.isBatchedMesh&&Ve.batchingColor===!0&&ne._colorsTexture===null||ne.isBatchedMesh&&Ve.batchingColor===!1&&ne._colorsTexture!==null||ne.isInstancedMesh&&Ve.instancing===!1||!ne.isInstancedMesh&&Ve.instancing===!0||ne.isSkinnedMesh&&Ve.skinning===!1||!ne.isSkinnedMesh&&Ve.skinning===!0||ne.isInstancedMesh&&Ve.instancingColor===!0&&ne.instanceColor===null||ne.isInstancedMesh&&Ve.instancingColor===!1&&ne.instanceColor!==null||ne.isInstancedMesh&&Ve.instancingMorph===!0&&ne.morphTexture===null||ne.isInstancedMesh&&Ve.instancingMorph===!1&&ne.morphTexture!==null||Ve.envMap!==He||ee.fog===!0&&Ve.fog!==Le||Ve.numClippingPlanes!==void 0&&(Ve.numClippingPlanes!==oe.numPlanes||Ve.numIntersection!==oe.numIntersection)||Ve.vertexAlphas!==nt||Ve.vertexTangents!==ft||Ve.morphTargets!==Ge||Ve.morphNormals!==dt||Ve.morphColors!==Xt||Ve.morphTargetsCount!==fn||Ve.numLightProbeGrids!==dm(b.state.lightProbeGridArray)?vt=!0:(Ve.outputColorSpace!==Ce||Ve.toneMapping!==It)&&(Or=!0):(vt=!0,Ve.__version=ee.version);let dn=Ve.currentProgram;(vt===!0||Or===!0)&&(dn=Or===!0?w_(ee,H,ne,Ce,It):no(ee,H,ne),I&&ee.isNodeMaterial&&I.onUpdateProgram(ee,dn,Ve));let Fc=!1,rr=!1,Br=!1,mt=dn.getUniforms(),an=Ve.uniforms;if(Ie.useProgram(dn.program)&&(Fc=!0,rr=!0,Br=!0),ee.id!==B&&(B=ee.id,rr=!0),Fc||K!==R){Ie.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),mt.setValue(W,"projectionMatrix",R.projectionMatrix),mt.setValue(W,"viewMatrix",R.matrixWorldInverse);let tn=mt.map.cameraPosition;tn!==void 0&&tn.setValue(W,Re.setFromMatrixPosition(R.matrixWorld)),At.logarithmicDepthBuffer&&mt.setValue(W,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(ee.isMeshPhongMaterial||ee.isMeshToonMaterial||ee.isMeshLambertMaterial||ee.isMeshBasicMaterial||ee.isMeshStandardMaterial||ee.isShaderMaterial)&&mt.setValue(W,"isOrthographic",R.isOrthographicCamera===!0),K!==R&&(K=R,rr=!0,Br=!0)}if(Ve.needsLights&&(bn.state.sunShadowMap.length>0&&mt.setValue(W,"sunShadowMap",bn.state.sunShadowMap,je),bn.state.directionalShadowMap.length>0&&mt.setValue(W,"directionalShadowMap",bn.state.directionalShadowMap,je),bn.state.spotShadowMap.length>0&&mt.setValue(W,"spotShadowMap",bn.state.spotShadowMap,je),bn.state.pointShadowMap.length>0&&mt.setValue(W,"pointShadowMap",bn.state.pointShadowMap,je)),ne.isSkinnedMesh){mt.setOptional(W,ne,"bindMatrix"),mt.setOptional(W,ne,"bindMatrixInverse");let Ut=ne.skeleton;Ut&&(Ut.boneTexture===null&&Ut.computeBoneTexture(),mt.setValue(W,"boneTexture",Ut.boneTexture,je))}ne.isBatchedMesh&&(mt.setOptional(W,ne,"batchingTexture"),mt.setValue(W,"batchingTexture",ne._matricesTexture,je),mt.setOptional(W,ne,"batchingIdTexture"),mt.setValue(W,"batchingIdTexture",ne._indirectTexture,je),mt.setOptional(W,ne,"batchingColorTexture"),ne._colorsTexture!==null&&mt.setValue(W,"batchingColorTexture",ne._colorsTexture,je));let oi=re.morphAttributes;if((oi.position!==void 0||oi.normal!==void 0||oi.color!==void 0)&&le.update(ne,re,dn),(rr||Ve.receiveShadow!==ne.receiveShadow)&&(Ve.receiveShadow=ne.receiveShadow,mt.setValue(W,"receiveShadow",ne.receiveShadow)),(ee.isMeshStandardMaterial||ee.isMeshLambertMaterial||ee.isMeshPhongMaterial)&&ee.envMap===null&&H.environment!==null&&(an.envMapIntensity.value=H.environmentIntensity),an.dfgLUT!==void 0&&(an.dfgLUT.value=dw()),rr){if(mt.setValue(W,"toneMappingExposure",E.toneMappingExposure),Ve.needsLights&&A_(an,Br),Le&&ee.fog===!0&&we.refreshFogUniforms(an,Le),we.refreshMaterialUniforms(an,ee,U,q,b.state.transmissionRenderTarget[R.id]),Ve.needsLights&&Ve.numLightProbeGrids>0){let Ut=y,tn=0;for(let zi of b.state.lightProbeGridArray)zi.texture!==null&&(Ut.textures[tn]=zi.texture,Ut.min[tn]=zi.boundingBox.min,Ut.max[tn]=zi.boundingBox.max,Ut.resolution[tn]=zi.resolution,tn++);for(let zi in Ut)Ut[zi].length=tn;an.probesSH.value=Ut.textures,an.probesMin.value=Ut.min,an.probesMax.value=Ut.max,an.probesResolution.value=Ut.resolution}Ya.upload(W,pm(Ve),an,je)}if(ee.isShaderMaterial&&ee.uniformsNeedUpdate===!0&&(Ya.upload(W,pm(Ve),an,je),ee.uniformsNeedUpdate=!1),ee.isSpriteMaterial&&mt.setValue(W,"center",ne.center),mt.setValue(W,"modelViewMatrix",ne.modelViewMatrix),mt.setValue(W,"normalMatrix",ne.normalMatrix),mt.setValue(W,"modelMatrix",ne.matrixWorld),ee.uniformsGroups!==void 0){let Ut=ee.uniformsGroups;for(let tn=0,zi=Ut.length;tn<zi;tn++){let xm=Ut[tn];Xe.update(xm,dn),Xe.bind(xm,dn)}}return dn}function A_(R,H){R.ambientLightColor.needsUpdate=H,R.lightProbe.needsUpdate=H,R.sunLights.needsUpdate=H,R.sunLightShadows.needsUpdate=H,R.directionalLights.needsUpdate=H,R.directionalLightShadows.needsUpdate=H,R.pointLights.needsUpdate=H,R.pointLightShadows.needsUpdate=H,R.spotLights.needsUpdate=H,R.spotLightShadows.needsUpdate=H,R.rectAreaLights.needsUpdate=H,R.hemisphereLights.needsUpdate=H}function E_(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return Q},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return Y},this.setRenderTargetTextures=function(R,H,re){let ee=Ze.get(R);ee.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,ee.__autoAllocateDepthBuffer===!1&&(ee.__useRenderToTexture=!1),Ze.get(R.texture).__webglTexture=H,Ze.get(R.depthTexture).__webglTexture=ee.__autoAllocateDepthBuffer?void 0:re,ee.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,H){let re=Ze.get(R);re.__webglFramebuffer=H,re.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(R,H=0,re=0){Y=R,Q=H,N=re;let ee=null,ne=!1,Le=!1;if(R){let Ce=Ze.get(R);if(Ce.__useDefaultFramebuffer!==void 0){Ie.bindFramebuffer(W.FRAMEBUFFER,Ce.__webglFramebuffer),k.copy(R.viewport),ie.copy(R.scissor),ue=R.scissorTest,Ie.viewport(k),Ie.scissor(ie),Ie.setScissorTest(ue),B=-1;return}else if(Ce.__webglFramebuffer===void 0)je.setupRenderTarget(R);else if(Ce.__hasExternalTextures)je.rebindTextures(R,Ze.get(R.texture).__webglTexture,Ze.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let nt=R.depthTexture;if(Ce.__boundDepthTexture!==nt){if(nt!==null&&Ze.has(nt)&&(R.width!==nt.image.width||R.height!==nt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");je.setupDepthRenderbuffer(R)}}let Fe=R.texture;(Fe.isData3DTexture||Fe.isDataArrayTexture||Fe.isCompressedArrayTexture)&&(Le=!0);let He=Ze.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(He[H])?ee=He[H][re]:ee=He[H],ne=!0):R.samples>0&&je.useMultisampledRTT(R)===!1?ee=Ze.get(R).__webglMultisampledFramebuffer:Array.isArray(He)?ee=He[re]:ee=He,k.copy(R.viewport),ie.copy(R.scissor),ue=R.scissorTest}else k.copy(pe).multiplyScalar(U).floor(),ie.copy(_e).multiplyScalar(U).floor(),ue=j;if(re!==0&&(ee=F),Ie.bindFramebuffer(W.FRAMEBUFFER,ee)&&Ie.drawBuffers(R,ee),Ie.viewport(k),Ie.scissor(ie),Ie.setScissorTest(ue),ne){let Ce=Ze.get(R.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+H,Ce.__webglTexture,re)}else if(Le){let Ce=H;for(let Fe=0;Fe<R.textures.length;Fe++){let He=Ze.get(R.textures[Fe]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+Fe,He.__webglTexture,re,Ce)}}else if(R!==null&&re!==0){let Ce=Ze.get(R.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Ce.__webglTexture,re)}B=-1};function gm(R){let H=Ze.get(R);return(H.__readFormat!==R.format||H.__readType!==R.type)&&(H.__readFormat=R.format,H.__readType=R.type,H.__formatReadable=At.textureFormatReadable(R.format),H.__typeReadable=At.textureTypeReadable(R.type)),H}this.readRenderTargetPixels=function(R,H,re,ee,ne,Le,ke,Ce=0){if(!(R&&R.isWebGLRenderTarget)){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Fe=Ze.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&ke!==void 0&&(Fe=Fe[ke],Array.isArray(Fe)&&(Fe=Fe[0])),Fe){Ie.bindFramebuffer(W.FRAMEBUFFER,Fe);try{let He=R.textures[Ce],nt=He.format,ft=He.type;R.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+Ce);let Ge=gm(He);if(Ge.__formatReadable===!1){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ge.__typeReadable===!1){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=R.width-ee&&re>=0&&re<=R.height-ne&&W.readPixels(H,re,ee,ne,Se.convert(nt),Se.convert(ft),Le)}finally{let He=Y!==null?Ze.get(Y).__webglFramebuffer:null;Ie.bindFramebuffer(W.FRAMEBUFFER,He)}}},this.readRenderTargetPixelsAsync=async function(R,H,re,ee,ne,Le,ke,Ce=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Fe=Ze.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&ke!==void 0&&(Fe=Fe[ke],Array.isArray(Fe)&&(Fe=Fe[0])),Fe)if(H>=0&&H<=R.width-ee&&re>=0&&re<=R.height-ne){Ie.bindFramebuffer(W.FRAMEBUFFER,Fe);let He=R.textures[Ce],nt=He.format,ft=He.type;R.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+Ce);let Ge=gm(He);if(Ge.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ge.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let dt=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,dt),W.bufferData(W.PIXEL_PACK_BUFFER,Le.byteLength,W.STREAM_READ),W.readPixels(H,re,ee,ne,Se.convert(nt),Se.convert(ft),0),W.bindBuffer(W.PIXEL_PACK_BUFFER,null);let Xt=Y!==null?Ze.get(Y).__webglFramebuffer:null;Ie.bindFramebuffer(W.FRAMEBUFFER,Xt);let It=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await Qg(W,It,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,dt),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,Le),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),W.deleteBuffer(dt),W.deleteSync(It),Le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,H=null,re=0){let ee=Math.pow(2,-re),ne=Math.floor(R.image.width*ee),Le=Math.floor(R.image.height*ee),ke=H!==null?H.x:0,Ce=H!==null?H.y:0;je.setTexture2D(R,0),W.copyTexSubImage2D(W.TEXTURE_2D,re,0,0,ke,Ce,ne,Le),Ie.unbindTexture()},this.copyTextureToTexture=function(R,H,re=null,ee=null,ne=0,Le=0){let ke,Ce,Fe,He,nt,ft,Ge,dt,Xt,It=R.isCompressedTexture?R.mipmaps[Le]:R.image;if(re!==null)ke=re.max.x-re.min.x,Ce=re.max.y-re.min.y,Fe=re.isBox3?re.max.z-re.min.z:1,He=re.min.x,nt=re.min.y,ft=re.isBox3?re.min.z:0;else{let mt=Math.pow(2,-ne);ke=Math.floor(It.width*mt),Ce=Math.floor(It.height*mt),R.isDataArrayTexture?Fe=It.depth:R.isData3DTexture?Fe=Math.floor(It.depth*mt):Fe=1,He=0,nt=0,ft=0}ee!==null?(Ge=ee.x,dt=ee.y,Xt=ee.z):(Ge=0,dt=0,Xt=0);let Et=Se.convert(H.format),fn=Se.convert(H.type),Ve;H.isData3DTexture?(je.setTexture3D(H,0),Ve=W.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(je.setTexture2DArray(H,0),Ve=W.TEXTURE_2D_ARRAY):(je.setTexture2D(H,0),Ve=W.TEXTURE_2D),Ie.activeTexture(W.TEXTURE0),Ie.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,H.flipY),Ie.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),Ie.pixelStorei(W.UNPACK_ALIGNMENT,H.unpackAlignment);let bn=Ie.getParameter(W.UNPACK_ROW_LENGTH),vt=Ie.getParameter(W.UNPACK_IMAGE_HEIGHT),Or=Ie.getParameter(W.UNPACK_SKIP_PIXELS),dn=Ie.getParameter(W.UNPACK_SKIP_ROWS),Fc=Ie.getParameter(W.UNPACK_SKIP_IMAGES);Ie.pixelStorei(W.UNPACK_ROW_LENGTH,It.width),Ie.pixelStorei(W.UNPACK_IMAGE_HEIGHT,It.height),Ie.pixelStorei(W.UNPACK_SKIP_PIXELS,He),Ie.pixelStorei(W.UNPACK_SKIP_ROWS,nt),Ie.pixelStorei(W.UNPACK_SKIP_IMAGES,ft);let rr=R.isDataArrayTexture||R.isData3DTexture,Br=H.isDataArrayTexture||H.isData3DTexture;if(R.isDepthTexture){let mt=Ze.get(R),an=Ze.get(H),oi=Ze.get(mt.__renderTarget),Ut=Ze.get(an.__renderTarget);Ie.bindFramebuffer(W.READ_FRAMEBUFFER,oi.__webglFramebuffer),Ie.bindFramebuffer(W.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer);for(let tn=0;tn<Fe;tn++)rr&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Ze.get(R).__webglTexture,ne,ft+tn),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Ze.get(H).__webglTexture,Le,Xt+tn)),W.blitFramebuffer(He,nt,He+ke,nt+Ce,Ge,dt,Ge+ke,dt+Ce,W.DEPTH_BUFFER_BIT,W.NEAREST);Ie.bindFramebuffer(W.READ_FRAMEBUFFER,null),Ie.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(ne!==0||R.isRenderTargetTexture||Ze.has(R)){let mt=Ze.get(R),an=Ze.get(H);Ie.bindFramebuffer(W.READ_FRAMEBUFFER,P),Ie.bindFramebuffer(W.DRAW_FRAMEBUFFER,V);for(let oi=0;oi<Fe;oi++)rr?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,mt.__webglTexture,ne,ft+oi):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,mt.__webglTexture,ne),Br?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,an.__webglTexture,Le,Xt+oi):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,an.__webglTexture,Le),ne!==0?W.blitFramebuffer(He,nt,He+ke,nt+Ce,Ge,dt,Ge+ke,dt+Ce,W.COLOR_BUFFER_BIT,W.NEAREST):Br?W.copyTexSubImage3D(Ve,Le,Ge,dt,Xt+oi,He,nt,ke,Ce):W.copyTexSubImage2D(Ve,Le,Ge,dt,He,nt,ke,Ce);Ie.bindFramebuffer(W.READ_FRAMEBUFFER,null),Ie.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else Br?R.isDataTexture||R.isData3DTexture?W.texSubImage3D(Ve,Le,Ge,dt,Xt,ke,Ce,Fe,Et,fn,It.data):H.isCompressedArrayTexture?W.compressedTexSubImage3D(Ve,Le,Ge,dt,Xt,ke,Ce,Fe,Et,It.data):W.texSubImage3D(Ve,Le,Ge,dt,Xt,ke,Ce,Fe,Et,fn,It):R.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,Le,Ge,dt,ke,Ce,Et,fn,It.data):R.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,Le,Ge,dt,It.width,It.height,Et,It.data):W.texSubImage2D(W.TEXTURE_2D,Le,Ge,dt,ke,Ce,Et,fn,It);Ie.pixelStorei(W.UNPACK_ROW_LENGTH,bn),Ie.pixelStorei(W.UNPACK_IMAGE_HEIGHT,vt),Ie.pixelStorei(W.UNPACK_SKIP_PIXELS,Or),Ie.pixelStorei(W.UNPACK_SKIP_ROWS,dn),Ie.pixelStorei(W.UNPACK_SKIP_IMAGES,Fc),Le===0&&H.generateMipmaps===!0&&H.mipmapsAutoUpdate===!0&&W.generateMipmap(Ve),Ie.unbindTexture()},this.initRenderTarget=function(R){Ze.get(R).__webglFramebuffer===void 0&&je.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?je.setTextureCube(R,0):R.isData3DTexture?je.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?je.setTexture2DArray(R,0):je.setTexture2D(R,0),Ie.unbindTexture()},this.resetState=function(){Q=0,N=0,Y=null,Ie.reset(),Te.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Dn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ut._getDrawingBufferColorSpace(e),t.unpackColorSpace=ut._getUnpackColorSpace()}};var Ec=new D;function ri(r,e,t,n,i,s){let a=2*Math.PI*i/4,o=Math.max(s-2*i,0),l=Math.PI/4;Ec.copy(e),Ec[n]=0,Ec.normalize();let c=.5*a/(a+o),h=1-Ec.angleTo(r)/l;return Math.sign(Ec[t])===1?h*c:o/(a+o)+c+c*(1-h)}var xf=class r extends Qn{constructor(e=1,t=1,n=1,i=2,s=.1){let a=i*2+1;if(s=Math.min(e/2,t/2,n/2,s),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:i,radius:s},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new D,c=new D,h=new D(e,t,n).divideScalar(2).subScalar(s),f=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,p=f.length/6,x=new D,m=.5/a;for(let g=0,v=0;g<f.length;g+=3,v+=2)switch(l.fromArray(f,g),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),f[g+0]=h.x*Math.sign(l.x)+c.x*s,f[g+1]=h.y*Math.sign(l.y)+c.y*s,f[g+2]=h.z*Math.sign(l.z)+c.z*s,u[g+0]=c.x,u[g+1]=c.y,u[g+2]=c.z,Math.floor(g/p)){case 0:x.set(1,0,0),d[v+0]=ri(x,c,"z","y",s,n),d[v+1]=1-ri(x,c,"y","z",s,t);break;case 1:x.set(-1,0,0),d[v+0]=1-ri(x,c,"z","y",s,n),d[v+1]=1-ri(x,c,"y","z",s,t);break;case 2:x.set(0,1,0),d[v+0]=1-ri(x,c,"x","z",s,e),d[v+1]=ri(x,c,"z","x",s,n);break;case 3:x.set(0,-1,0),d[v+0]=1-ri(x,c,"x","z",s,e),d[v+1]=1-ri(x,c,"z","x",s,n);break;case 4:x.set(0,0,1),d[v+0]=1-ri(x,c,"x","y",s,e),d[v+1]=1-ri(x,c,"y","x",s,t);break;case 5:x.set(0,0,-1),d[v+0]=ri(x,c,"x","y",s,e),d[v+1]=1-ri(x,c,"y","x",s,t);break}}static fromJSON(e){return new r(e.width,e.height,e.depth,e.segments,e.radius)}};function Xx(r,e=!1){let t=r[0].index!==null,n=new Set(Object.keys(r[0].attributes)),i=new Set(Object.keys(r[0].morphAttributes)),s={},a={},o=r[0].morphTargetsRelative,l=new et;l.morphTargetsRelative=o;let c=0;for(let h=0;h<r.length;++h){let f=r[h],u=0,d=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in f.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;s[p]===void 0&&(s[p]=[]),s[p].push(f.attributes[p]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in f.morphAttributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[p].length!==r[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(f.morphAttributes[p]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=f.index.count;else if(f.attributes.position!==void 0)p=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(t){let h=0,f=[];for(let u=0;u<r.length;++u){let d=r[u].index;for(let p=0;p<d.count;++p)f.push(d.getX(p)+h);h+=r[u].attributes.position.count}l.setIndex(f)}for(let h in s){let f=Wx(s[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in a){let f=a[h][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<f;++u){let d=[];for(let x=0;x<a[h].length;++x)d.push(a[h][x][u]);let p=Wx(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function Wx(r){let e,t,n,i=-1,s=0;for(let c=0;c<r.length;++c){let h=r[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*t}let a=new e(s),o=new xt(a,t,n),l=0;for(let c=0;c<r.length;++c){let h=r[c];if(h.isInterleavedBufferAttribute){let f=l/t;for(let u=0,d=h.count;u<d;u++)for(let p=0;p<t;p++){let x=h.getComponent(u,p);o.setComponent(u+f,p,x)}}else a.set(h.array,l);l+=h.count*t}return i!==void 0&&(o.gpuType=i),o}
;(()=>{const mods={"club-ui.js":{clubUI:Rm},three:{T:xe,RoundedBoxGeometry:xf,mergeGeometries:Xx}};
mods["world.mjs"]=(()=>{
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x)),dist=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z)
const rng=seed=>()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
const sites=[
 ['Port Rime',-262,-266,1],['Black Ridge',4,-284,54],['North Airfield',264,-258,9],
 ['Glacier Lift',-285,-6,35],['Beacon Village',0,0,14],['Relay Six',284,0,25],
 ['Frost Dam',-268,266,16],['Mirror Lake',0,277,0],['Pinewatch',265,256,18],['Vault 09',-131,120,6]
].map(([name,x,z,h],i)=>({name,x,z,h,i}))
const roads=[[0,1],[1,2],[0,3],[1,4],[2,5],[3,4],[4,5],[3,6],[6,7],[7,8],[5,8],[4,7],[9,6],[9,4],[9,3]].map(([u,v])=>[sites[u],sites[v]])
function terrain(x,z){
 const a=Math.sin(x*.029+z*.011),b=Math.sin(z*.035-x*.009),c=Math.cos(x*.054+z*.027)
 let y=12+6*a+5*b+3*c+25*Math.max(0,Math.sin(x*.017-z*.021))**3
 for(const o of sites){
  const r=(x-o.x)**2+(z-o.z)**2
  if(r>19321)continue
  const t=clamp((Math.sqrt(r)-(o.i===7?87:67))/(o.i===7?52:72),0,1)
  y=o.h+(y-o.h)*t*t*(3-2*t)
 }
 const edge= Math.max(0,Math.max(Math.abs(x),Math.abs(z))-395)
 return y+edge*(.55+.18*a+.17*c)+Math.min(1,edge/55)*(14*b+12*c+5*Math.sin(x*.37+z*.42))
}
const bin=(x,z)=>Math.floor(x/16)*128+Math.floor(z/16)
function field(){
 const rand=rng(3041),blocks=[],bins=new Map(),trees=[],loot=[],rides=[],homes=[]
 function block(x,z,w,d,h,k,base=terrain(x,z),tone=0){
  const o={x,z,w,d,h:base+h,base,k,tone}
  blocks.push(o)
  for(let a=x-w-3;a<=x+w+19;a+=16)for(let b=z-d-3;b<=z+d+19;b+=16){
   let n=bin(a,b);if(!bins.has(n))bins.set(n,[])
   bins.get(n).push(o)
  }
 }
 for(let o of sites){
  const {x,z,h,i}=o
  const put=(a,b,w,d,t,k,c=0)=>block(x+a,z+b,w,d,t,k,h,c)
  const house=(a,b,levels)=>{
   const top=levels*3.7,roof=h+top
   homes.push({x:x+a,z:z+b,y:h,top:roof})
   for(let s of [-1,1]){
    put(a+s*6,b,.22,5,top,'wall',i)
    for(let f of [-1,1]){
     put(a+f*4,b+s*5,2,.22,1,'wall',i)
     put(a+f*5.6,b+s*5,.4,.22,top,'wall',i)
     put(a+f*2,b+s*5,.45,.22,top,'wall',i)
    }
    block(x+a,z+b+s*5,6,.22,top-2.45,'wall',h+2.45,i)
    if(levels===2)block(x+a,z+b+s*5,2.7,.24,1.45,'glass',h+4.7)
   }
   block(x+a,z+b,6.42,5.45,.32,'roof',roof-.32)
   put(a+3,b-1,1.4,.8,1.25,'case')
   loot.push({x:x+a,z:z+b,y:h})
  }
  if(i!==7){
   house(-25,-18,2);house(26,18,i%2?1:2)
   if([3,4,8,1].includes(i)){house(-24,25,1);house(24,-24,2)}
   for(let s of [-1,1]){put(10*s,9*s,2,1.05,1.45,'case');put(-14*s,12*s,3,.6,1.2,'barrier')}
   if(i===0||i===2||i===6||i===9)for(let n=0;n<10;n++)put(16+8*(n%4),-18-7*Math.floor(n/4),3.55,1.45,2.86,'cargo',n%3)
   if(i===0)for(let a of [-44,44])put(a,-12,2.4,2.4,22,'crane')
   if(i===1||i===5||i===4)put(14,-14,2.6,2.6,20,'mast')
   if(i===2){put(-42,19,10,15,9,'hangar');put(-16,29,2,2,16,'mast')}
   if(i===3)for(let n=0;n<4;n++)put(-49,-45+n*28,.55,.55,11,'lift')
   if(i===5)for(let a of [-40,-21])put(a,28,6,6,10,'dome')
   if(i===6)for(let j=0;j<5;j++)put(11+j*9,36,4.5,2.5,8+j%2*4,'dam')
   if(i===9){put(-23,24,12,9,5,'bunker');put(26,-36,8,7,4,'bunker')}
  }else for(let n=0;n<9;n++)put(27*Math.sin(n*2.4),29*Math.cos(n*2.4),2,1,1.6,'ice')
  loot.push({x:x+7,z:z-6,y:h},{x:x-8,z:z+5,y:h})
  for(const [a,b,type] of [[-6,12,'sled'],[6,-18,['heli','tank','heli','sled','tank','heli','tank','sled','heli','tank'][i]]]){
   const max={sled:135,heli:360,tank:460}[type]
   rides.push({x:x+a,z:z+b,y:h,type,max,hp:max,driver:-1,yaw:0})
  }
 }
 for(let i=0;i<3400;i++){
  let x=rand()*840-420,z=rand()*840-420
  if(sites.some(o=>dist(o,{x,z})<(o.i===7?87:57))||roads.some(([a,b])=>{
   const u=b.x-a.x,v=b.z-a.z,t=clamp(((x-a.x)*u+(z-a.z)*v)/(u*u+v*v),0,1)
   return (a.x+u*t-x)**2+(a.z+v*t-z)**2<81
  }))continue
  if(rand()>.53&&Math.hypot(x-263,z-256)>183)continue
  let h=terrain(x,z)
  if(i%8===0)block(x,z,1+rand()*2,1+rand()*2,1.8+rand()*3,'rock',h)
  else{let size=6+rand()*11;trees.push({x,z,y:h,size});if(size>10)block(x,z,.38,.38,size*.6,'tree',h)}
 }
 const decks=blocks.filter(o=>['crane','mast','lift'].includes(o.k)).map(o=>({...o,top:o.h+.75}))
 for(const d of decks)block(d.x,d.z,d.k==='lift'?3.5:4.5,2.5,.24,'platform',d.top-.24)
 return {blocks,bins,trees,rides,loot,homes,decks}
}
const empty=[]
const nearby=(world,x,z)=>world.bins.get(bin(x,z))||empty
function blocked(world,x,y,z,r=.48,height=1.78){
 if(Math.abs(x)>396||Math.abs(z)>396)return true
 for(const b of nearby(world,x,z))if(y<b.h-.02&&y+height>b.base&&Math.abs(x-b.x)<b.w+r&&Math.abs(z-b.z)<b.d+r)return true
 return false
}
// Grid traversal, exact ray against cover, sampled terrain.
function trace(w,x,y,z,dx,dy,dz,max=450){
 let last=-1e7
 for(let t=0;t<max;t+=2.6){
  const u=x+dx*t,v=z+dz*t
  if(terrain(u,v)>y+dy*t){let a=Math.max(0,t-2.6);while(a<t&&terrain(x+dx*a,z+dz*a)<y+dy*a)a+=.16;return a}
  const n=bin(u,v)
  if(last===n)continue
  last=n
  for(let o of w.bins.get(n)||empty){
   const X=(o.x-x)/(dx||1e-9),Z=(o.z-z)/(dz||1e-9),W=o.w/Math.abs(dx||1e-9),D=o.d/Math.abs(dz||1e-9)
   const a=(o.base-y)/(dy||1e-9),b=(o.h-y)/(dy||1e-9)
   const start=Math.max(X-W,Z-D,Math.min(a,b),0)
   if(start<max&&Math.min(X+W,Z+D,Math.max(a,b))>=start)max=start
  }
 }
 return max
}

return {clamp,rng,sites,roads,terrain,field,nearby,blocked,trace,dist}})();

mods["match.mjs"]=(()=>{
const {field,terrain,sites,dist,blocked,trace,rng,clamp}=mods["world.mjs"];
const guns=[
 {name:'Vektor',dmg:23,cap:32,delay:.105,load:2},
 {name:'Lynx 6',dmg:97,cap:6,delay:1.12,load:2.7},
 {name:'Mistral',dmg:16,cap:48,delay:.071,load:1.6}]
const types={heli:'Helicopter',tank:'Tank',sled:'Snowmobile'}
const names=['Rook','Kestrel','Echo','Finn','Wolf','Nova']
function start(cfg){
 const {seed,human=1,count=8,coop=false}=cfg,w=field(),random=rng(seed),players=[],circles=[]
 const order=sites.slice()
 for(let i=9;i>0;i--){let j=Math.floor(random()*(i+1));[order[i],order[j]]=[order[j],order[i]]}
 if(sites[cfg.landing]){
  const j=order.indexOf(sites[cfg.landing]);[order[0],order[j]]=[order[j],order[0]]
 }
 let final=order.slice(1).find(o=>dist(o,{x:0,z:0})<320)
 let fx=final.x+(random()-.5)*12,fz=final.z+(random()-.5)*12
 for(let [t,r,f] of [[0,570,0],[.2,570,0],[.39,343,.38],[.45,343,.38],[.62,196,.65],[.66,196,.65],[.8,93,.86],[.83,93,.86],[.92,39,.96],[.97,12,1],[1,0,1]])circles.push({t,r,x:fx*f,z:fz*f})
 for(let i=0;i<human+count;i++){
  const bot=i>=human,site=bot?order[(i-human+1)%10]:order[coop?0:i]
  let angle=bot?random()*6.283:coop?[0,.32,-.32,.63,-.63,1.4][i]:0,x,z,drop=bot?68+random()*47:42
  for(let j=0;j<50;j++){
   x=site.x+Math.sin(angle)*drop;z=site.z+Math.cos(angle)*drop
   if(!blocked(w,x,terrain(x,z),z,1)&&(bot||!blocked(w,x-Math.sin(angle)*5,terrain(x,z),z-Math.cos(angle)*5,1))&&!players.some(p=>dist(p,{x,z})<(bot?95:7))&&!w.homes.some(o=>dist({x,z},o)<10))break
   angle+=.68;drop=62+random()*65
  }
  const yaw=Math.atan2(site.x-x,z-site.z)
  players.push({i,name:bot?['Scout','Ranger','Hunter','Sentry'][i%4]+' '+(i+1):names[i],bot,team:!bot&&coop?0:i,x,z,y:terrain(x,z)+44,yaw,pitch:-.021,hp:125,shield:bot?0:50,ride:-1,gun:bot?i%3:0,ammo:[32,6,48],reload:0,cd:0,shot:0,last:-20,hit:0,scan:0,reserve:!bot&&!!cfg.recovery,guard:0,down:0,rescue:0,life:0,kills:0,drop:true,vy:0,walk:0,low:false,dead:false})
 }
 return {w,cfg,players,cache:null,nextCache:23,marks:[],scans:[],rides:w.rides,boxes:w.loot.map(()=>true),rng:random,brains:players.map(()=>({next:0,angle:0,stuck:0})),time:0,circles,events:[],seq:0,winner:-1,...zone(circles,0)}
}
function zone(circles,t){
 const k=circles.findIndex(o=>o.t>t),b=k<0?circles.at(-1):circles[k],a=k<0?b:circles[k-1]
 const progress=(t-a.t)/(b.t-a.t||1),mix=key=>a[key]+(b[key]-a[key])*progress
 return {ring:{x:mix('x'),z:mix('z'),r:Math.max(0,mix('r'))},next:a.r===b.r&&k>0?circles[k+1]||b:b,until:b.t,moving:a.r!==b.r}
}
const emit=(g,k,p,data={})=>{g.events.push({id:++g.seq,k,i:p.i,t:g.time,...data});if(g.events.length>40)g.events.shift()}
const eye=p=>p.y+(p.low?1.04:1.57)
const hp=p=>p.hp+p.shield
const grace=g=>g.cfg.skill==='regular'?25:45
function damage(g,v,amt,p,head=false,storm=false){
 if(v.dead||v.down||!storm&&(p.team===v.team||v.guard>g.time))return
 if(!storm&&p.bot&&!v.bot){
  if(g.time<grace(g))return
  const easy=g.cfg.skill!=='regular'
  if(easy&&g.time-v.last<.3)return
  amt=Math.round(amt*(easy?.55:.82))
 }
 let car=g.rides[v.ride]
 if(car&&!storm){
  car.hp=Math.max(0,car.hp-amt)
  if(!car.hp){emit(g,'blast',p,{x:v.x,y:v.y+1,z:v.z});car.driver=-1;v.ride=-1;v.vy=0;amt=72}
  else amt=0
 }
 const soak=storm?0:Math.min(v.shield,amt)
 v.shield-=soak;v.hp=Math.max(0,v.hp-amt+soak)
 if(!storm){v.hit=.27;v.last=g.time;g.brains[v.i].foe=p.i;emit(g,'hit',p,{v:v.i,head,value:amt,broken:soak>0&&!v.shield})}
 if(v.hp<=0){
  v.fell=g.time
  if(v.ride>=0){car.driver=-1;car.y=terrain(car.x,car.z);v.ride=-1}
  const help=!v.bot&&g.cfg.coop&&g.players.some(o=>o!==v&&o.team===v.team&&!o.dead&&!o.down)
  if(!storm&&(help||v.reserve&&g.time<g.cfg.seconds*.6)){
   v.down=g.time+(help?16:4);v.rescue=0;v.attacker=p.i;v.drop=false;v.low=true;v.reload=0;v.hp=1
   emit(g,'down',p,{v:v.i})
  }else{
   v.dead=true
   if(!storm)p.kills++
   emit(g,'out',p||v,{v:v.i,storm,head})
  }
 }
}
function action(g,p){
 if(p.dead||p.drop||p.down)return null
 if(p.ride>=0)return {label:'Exit',kind:'leave'}
 const w=g.w
 if(g.cache&&g.time>=g.cache.at&&dist(g.cache,p)<4.5&&Math.abs(p.y-g.cache.y)<3)return {kind:'gold',label:'Elite cache'}
 let n=g.rides.findIndex(v=>v.hp&&v.driver<0&&dist(p,v)<5.5&&Math.abs(p.y-v.y)<3)
 if(n>=0)return {label:types[g.rides[n].type],kind:'ride',n}
 n=w.decks.findIndex(o=>Math.abs(o.x-p.x)<o.w+4.4&&Math.abs(o.z-p.z)<o.d+4.4&&p.y<o.base+3)
 if(n>=0)return {label:'Ascend '+(w.decks[n].k==='mast'?'tower':w.decks[n].k),kind:'deck',n}
 n=w.loot.findIndex((v,j)=>g.boxes[j]&&dist(v,p)<3.5&&Math.abs(v.y-p.y)<2)
 if(n>=0)return {label:'Supply',kind:'loot',n}
 n=w.homes.findIndex(v=>Math.abs(p.x-v.x)<9.7&&Math.abs(p.z-v.z)<8.7&&p.y<v.y+.5)
 if(n>=0)return {label:'Climb roof',kind:'climb',n}
}
function use(g,p){
 const op=action(g,p);if(!op)return
 const {n,kind}=op
 if(kind==='deck'){
  const o=g.w.decks[n]
  p.x=o.x+1.36;p.z=o.z+1.5;p.y=o.top;p.vy=0
 }else if(kind==='gold'){
  g.cache=null;p.hp=125;p.shield=100;p.ammo=[32,6,48];p.reload=0;p.scan=0
  emit(g,'gold',p)
 }else if(kind==='leave'){
  let v=g.rides[p.ride]
  for(let i=0;i<12;i++){
   let x=v.x+Math.cos(i*.524)*4.6,z=v.z+Math.sin(i*.524)*4.6
   if(blocked(g.w,x,terrain(x,z),z,.65))continue
   v.driver=-1;p.ride=-1;p.x=x;p.z=z;p.drop=v.type==='heli';p.vy=0;v.y=terrain(v.x,v.z);return
  }
 }else if(kind==='ride'){
  p.ride=n;g.rides[n].driver=p.i;p.reload=0;p.low=false
 }else if(kind==='loot'){
  g.boxes[n]=false;p.hp=125;p.shield=Math.max(p.shield,50);p.scan=Math.max(0,p.scan-12);p.ammo=[32,6,48];p.reload=0;emit(g,'loot',p)
 }else if(kind==='climb'){
  const h=g.w.homes[n]
  p.y=h.top;p.x=clamp(p.x,h.x-5,h.x+5);p.z=clamp(p.z,h.z-4,h.z+4);p.vy=0
 }
}
function floorAt(g,p){
 for(const o of g.w.decks)if(Math.abs(o.x-p.x)<(o.k==='lift'?3.5:4.5)&&Math.abs(o.z-p.z)<2.5&&p.y>=o.top-.26)return o.top
 for(const o of g.w.homes)if(Math.abs(o.x-p.x)<6.45&&Math.abs(o.z-p.z)<5.5&&p.y>=o.top-.25)return o.top
 return terrain(p.x,p.z)
}
function move(g,p,c,dt){
 if(p.down)return
 const v=g.rides[p.ride],heli=v?.type==='heli',floor=floorAt(g,p)
 p.low=!!c.low&&!p.drop&&!v;p.aim=!!c.aim&&!p.drop
 const speed=heli?55:v?.type==='tank'?17:v?39:p.drop?14:p.low?3.6:p.aim?4.6:c.run?11.3:7.8
 const s=c.s||0,m=c.m||0,step=dt*speed/Math.max(1,Math.hypot(s,m))
 const u=Math.sin(p.yaw),t=Math.cos(p.yaw)
 const x=clamp(p.x+(m*u+s*t)*step,-395,395),z=clamp(p.z+(s*u-m*t)*step,-395,395)
 const clear=(x,z)=>heli||p.drop||!blocked(g.w,x,Math.max(p.y,terrain(x,z)),z,v?1.5:.45,v?2.6:1.73)
 if(clear(x,p.z))p.x=x
 if(clear(p.x,z))p.z=z
 p.walk+=Math.min(1,Math.hypot(m,s))*dt*speed*1.35
 const ground=terrain(p.x,p.z)
 if(v){
  v.x=p.x;v.z=p.z;v.yaw=p.yaw;v.y=p.y=heli?Math.max(ground+2,Math.min(ground+40,p.y+dt*14)):ground
  return
 }
 const base=floorAt(g,p)
 if(floor>base+9&&p.y>base+9)p.drop=true
 if(p.drop){
  p.y-=dt*8
  if(p.y<=base+.15){
   p.y=base;p.drop=false;p.vy=0
   if(blocked(g.w,p.x,p.y,p.z)){
    for(let j=0;j<180;j++){
     const x=p.x+Math.sin(j*2.4)*j*.1,z=p.z+Math.cos(j*2.4)*j*.1
     if(!blocked(g.w,x,terrain(x,z),z)){p.x=x;p.z=z;p.y=terrain(x,z);break}
    }
   }
  }
 }else{
  if(c.jump&&p.y<=floor+.06)p.vy=6.5
  p.vy-=dt*19;p.y+=p.vy*dt
  if(p.y<=base||p.vy<0&&p.y<base+.33){p.y=base;p.vy=0}
 }
}
function fire(g,p){
 const car=g.rides[p.ride],tank=car?.type==='tank',wp=guns[p.gun]
 if(!car)p.ammo[p.gun]--
 p.fired=g.time;p.shot=.135;p.cd=tank?1.75:car?.type==='heli'?.14:wp.delay
 const spread=(p.bot?.012:.001)*(p.aim?.22:1)
 let aimYaw=p.yaw,aimPitch=p.pitch
 if(!p.bot&&p.touch&&!car){
  let best=wp===guns[1]&&p.aim?.012:p.aim?.046:.058
  for(const o of g.players){
   if(o.dead||o.down||o.team===p.team)continue
   const d=dist(p,o),dh=eye(o)-.25-eye(p),l=Math.hypot(d,dh)
   const da=signed(angle(p,o)-p.yaw),dp=Math.atan2(dh,d)-p.pitch
   const err=Math.hypot(da,dp)
   if(err>=best||d>185||d<1||trace(g.w,p.x,eye(p),p.z,(o.x-p.x)/l,dh/l,(o.z-p.z)/l,l)<l-.1)continue
   best=err;aimYaw=p.yaw+da*.92;aimPitch=p.pitch+(Math.abs(dp)*d<.4?0:dp*.89)
  }
 }
 const pitch=aimPitch+spread*(g.rng()-.5),yaw=aimYaw+spread*(g.rng()-.5)
 const dx=Math.sin(yaw)*Math.cos(pitch),dz=-Math.cos(yaw)*Math.cos(pitch),dy=Math.sin(pitch)
 const h=eye(p)+(tank?.7:0)
 let length=trace(g.w,p.x,h,p.z,dx,dy,dz,530),victim=null,head=false
 for(const o of g.players){
  if(o.dead||o.down||o===p||o.team===p.team)continue
  const x=o.x-p.x,z=o.z-p.z,v=g.rides[o.ride]
  const l=(x*dx+z*dz)/(1-dy*dy)
  if(l<.1||l>length||Math.hypot(x-l*dx,z-l*dz)>(v?1.9:.445))continue
  const y=h+dy*l-o.y
  if(y<0||y>(v?3:o.low?1.28:1.93))continue
  victim=o;length=l;head=!v&&y>(o.low?.99:1.53)&&Math.hypot(x-l*dx,z-l*dz)<.285
 }
 const end={x:p.x+dx*length,z:p.z+dz*length,y:h+dy*length}
 emit(g,'shot',p,{...end,tank,gun:p.gun,sx:p.x,sy:h,sz:p.z})
 if(tank){
  emit(g,'blast',p,end)
  for(let o of g.players)if(o!==p&&!o.dead&&o.team!==p.team){
   const d=Math.hypot(dist(end,o),o.y+1-end.y)
   if(d<8)damage(g,o,Math.round(145*(1-d/9)),p)
  }
 }else if(victim)damage(g,victim,head&&p.gun===1&&!car&&!p.bot?220:Math.round((car?21:wp.dmg)*(head?1.65:1)*(p.bot?.49:1)),p,head)
}
const angle=(a,b)=>Math.atan2(b.x-a.x,a.z-b.z)
const signed=a=>Math.atan2(Math.sin(a),Math.cos(a))
function think(g,p){
 const b=g.brains[p.i],rand=g.rng,t=g.time
 if(p.drop)return {}
 const easy=g.cfg.skill!=='regular'
 const safe=t<grace(g)
 if(safe){
  const human=g.players.find(o=>!o.dead&&!o.bot&&dist(o,p)<32)
  if(human)return {yaw:angle(human,p)+.54,m:.78}
 }
 if(t>=b.next){
  b.next=t+.22+rand()*.27
  let best=Infinity,target=null
  for(const v of g.players){
   if(v.team===p.team||v.dead||v.down||v.drop||v.guard>g.time)continue
   const d=dist(v,p),urgent=b.foe===v.i&&t-p.last<4
   if(!v.bot){
    if(safe||d>(p.gun===1?(easy?82:110):(easy?54:72)))continue
    if(easy&&!urgent&&g.brains.filter((r,k)=>r.enemy===v&&k!==p.i&&!g.players[k].dead).length>=2)continue
   }
   if(d>=best||d>(p.gun===1?143:83)||!urgent&&d>40&&Math.abs(signed(angle(p,v)-p.yaw))>1.37&&v.shot<=0)continue
   const dy=eye(v)-.43-eye(p),l=Math.hypot(d,dy)
   if(trace(g.w,p.x,eye(p),p.z,(v.x-p.x)/l,dy/l,(v.z-p.z)/l,l)<l-.01)continue
   target=v;best=d
  }
  if(target!==b.enemy)b.react=t+(!target||target.bot?.58:easy?1.75:1.03)+rand()*.76
  b.enemy=target
  if(b.last&&dist(p,b.last)<.44)b.stuck=t+1.1
  b.last={x:p.x,z:p.z}
  if(g.cache&&dist(g.cache,p)<160&&p.i%2===0)b.goal=g.cache
  else if(!b.goal||t>b.timeout||dist(p,b.goal)<6){
   const role=p.i%4
   const o=role===3?sites.reduce((a,b)=>dist(p,a)<dist(p,b)?a:b):sites[Math.floor(rand()*sites.length)]
   b.goal={x:o.x+rand()*58-29,z:o.z+rand()*58-29}
   b.timeout=t+17+rand()*19
   if(role===0){
    const crates=g.w.loot.filter((o,i)=>g.boxes[i])
    if(crates.length)b.goal=crates.reduce((a,b)=>dist(p,a)<dist(p,b)?a:b)
   }
   if(role===1){
    const noise=g.players.find(o=>!o.dead&&o.team!==p.team&&(o.bot||!safe)&&t-o.fired<5&&dist(p,o)<(o.bot?185:85))
    if(noise)b.goal={x:noise.x,z:noise.z}
   }
  }
  if(rand()<.32&&p.i%4===2){
   let ride=g.rides.find(v=>v.driver<0&&v.hp&&v.type==='sled'&&dist(p,v)<65)
   if(ride&&p.ride<0)b.goal=ride
  }
  const op=action(g,p)
  if(op&&(op.kind==='gold'||op.kind==='loot'||op.kind==='ride'&&g.rides[op.n].type==='sled'&&p.i%4===2||op.kind==='leave'&&target))use(g,p)
 }
 const v=b.enemy&&!b.enemy.dead&&!b.enemy.down&&!b.enemy.drop&&b.enemy.guard<=t?b.enemy:null
 const danger=dist(p,g.ring)>g.ring.r-15||dist(p,g.next)>g.next.r-15&&g.moving
 let a,m=1,s=0,f=false,pitch=0
 if(v&&(!danger||dist(p,g.ring)<g.ring.r&&g.ring.r<55)){
  const d=dist(p,v)
  a=angle(p,v);pitch=Math.atan2(eye(v)-eye(p)-.43,d)
  m=d>46?.8:d<10?-.42:0;s=.52*Math.sin(p.i+t*1.7)
  if(!v.bot){
   if(t<b.pause){s=p.i%2?.88:-.88;m=p.hp<65?-.85:.18}
   if(p.hp<45&&d<26)m=-.85
  }
  if(t>=b.react&&t>=(b.pause||0)&&Math.abs(signed(a-p.yaw))<.16){
   if(p.cd<=0){
    b.error=(rand()-.5)*(.064+1.65/Math.max(8,d));b.lift=(rand()-.5)*.026
    if(!v.bot){
     b.error*=easy?1.85:1.26;b.lift*=easy?1.75:1.28
     if(rand()<(easy?.58:.46))b.pause=t+(easy?1.8:1.4)+rand()*1.3
    }else if(rand()<.38)b.pause=t+1.22+rand()*1.3
   }
   f=true
  }
  a+=b.error||0;pitch+=b.lift||0
 }else{
  a=angle(p,danger?g.next:b.goal)
  if(danger&&dist(p,g.next)<4)m=.14
  if(t<b.stuck)a+=p.i%2?1.35:-1.35
 }
 return {yaw:p.yaw+clamp(signed(a-p.yaw),-.19,.19),pitch,m,s,fire:f,run:danger,jump:t<b.stuck}
}
function resupply(g){
 if(g.time<g.nextCache||g.ring.r<58)return
 g.nextCache=g.time+Math.max(55,g.cfg.seconds/7)
 const focus=g.time<30?g.players[0]:g.next
 for(let j=0;j<100;j++){
  const a=g.rng()*Math.PI*2,d=g.time<30?44+g.rng()*26:g.rng()*g.next.r*.83
  const x=focus.x+Math.cos(a)*d,z=focus.z+Math.sin(a)*d,y=terrain(x,z)
  if(blocked(g.w,x,y,z,3)||g.w.homes.some(o=>dist(o,{x,z})<13)||Math.abs(x)>382||Math.abs(z)>382)continue
  g.cache={x,z,y,at:g.time+9}
  emit(g,'supply',g.players[0]);return
 }
}
function recover(g,p,dt){
 const team=g.players.filter(o=>o!==p&&o.team===p.team&&!o.down&&!o.dead)
 const helper=team.find(o=>!o.drop&&o.ride<0&&dist(o,p)<4&&Math.abs(o.y-p.y)<1.6&&
  trace(g.w,p.x,p.y+.84,p.z,(o.x-p.x)/(dist(o,p)||1),0,(o.z-p.z)/(dist(o,p)||1),dist(o,p))>=dist(o,p)-.01)
 p.rescue=helper?p.rescue+dt:0
 if(p.rescue>=2.5){
  p.down=p.rescue=0;p.guard=g.time+3;p.hp=85;p.low=false;p.fell=undefined
  emit(g,'revived',helper,{v:p.i});return
 }
 if(!team.length)p.down=Math.min(p.down,g.time+4)
 if(g.time<p.down&&dist(p,g.ring)<g.ring.r)return
 p.down=p.rescue=0
 if(p.reserve&&g.time<g.cfg.seconds*.6){
  const anchor=team.find(o=>dist(o,g.ring)<g.ring.r-45)||p
  const a=angle(anchor,g.ring),d=clamp(dist(anchor,g.ring)-g.ring.r+60,38,800)
  p.x=clamp(anchor.x+d*Math.sin(a),-380,380);p.z=clamp(anchor.z-d*Math.cos(a),-380,380)
  p.y=terrain(p.x,p.z)+41;p.drop=true;p.vy=0;p.guard=g.time+10;p.hp=125;p.shield=50
  p.fell=undefined;p.life++;p.reserve=false;p.low=false;p.ammo=[32,6,48]
  emit(g,'returned',p);return
 }
 const foe=g.players[p.attacker]
 p.dead=true;p.hp=0;p.fell=g.time;foe.kills++;emit(g,'out',foe,{v:p.i})
}
function step(g,controls,dt){
 if(g.winner!==-1)return
 g.time+=dt
 const fraction=g.time/g.cfg.seconds
 Object.assign(g,zone(g.circles,fraction))
 resupply(g)
 g.marks=g.marks.filter(o=>o.until>g.time)
 g.scans=g.scans.filter(o=>o.until>g.time)
 for(const p of g.players){
  if(p.dead)continue
  if(p.down){recover(g,p,dt);continue}
  const c=p.bot?think(g,p):controls[p.i]||{}
  p.touch=!!c.touch
  if(c.mark&&!p.bot){
   g.marks=g.marks.filter(o=>o.team!==p.team)
   g.marks.push({team:p.team,x:c.mark.x,z:c.mark.z,until:g.time+60})
  }
  if(!p.bot&&c.scan&&p.scan<=g.time){
   p.scan=g.time+36
   const targets=g.players.filter(o=>!o.dead&&!o.down&&o.team!==p.team&&dist(o,p)<155)
   g.scans=g.scans.filter(o=>o.team!==p.team)
   g.scans.push({team:p.team,x:p.x,z:p.z,until:g.time+7,spots:targets.map(o=>({x:Math.round(o.x),z:Math.round(o.z)}))})
   emit(g,'scan',p,{value:targets.length})
  }
  p.yaw=c.yaw??p.yaw;p.pitch=clamp(c.pitch??p.pitch,-1.46,1.46)
  for(let k of ['cd','shot','hit'])p[k]=Math.max(0,p[k]-dt)
  if(c.use)use(g,p)
  if(c.swap&&!p.drop&&p.ride<0){p.gun=(p.gun+1)%3;p.reload=0;p.cd=.25}
  move(g,p,c,dt)
  if(p.drop&&g.time<9)continue
  if(p.reload>0){p.reload=Math.max(0,p.reload-dt);if(!p.reload)p.ammo[p.gun]=guns[p.gun].cap}
  if(!p.reload&&p.ride<0&&(c.reload||!p.ammo[p.gun])&&p.ammo[p.gun]<guns[p.gun].cap)p.reload=guns[p.gun].load
  if(!p.drop&&c.fire&&!p.cd&&!p.reload){p.guard=0;fire(g,p)}
  const out=dist(p,g.ring)>g.ring.r
  if(out||fraction>=1)damage(g,p,dt*(fraction>=1?72:5+fraction*12),null,false,true)
  else if(g.time-p.last>(p.bot?15:7))p.hp=Math.min(125,p.hp+dt*(p.bot?2:5))
 }
 const alive=g.players.filter(p=>!p.dead)
 const teams=new Set(alive.map(p=>p.team))
 if(teams.size<2)g.winner=alive[0]?.team??-2
}


return {guns,types,names,start,eye,hp,grace,action,move,step}})();

mods["motion.mjs"]=(()=>{
const {move}=mods["match.mjs"];
// Seats, teams and vehicle models are fixed for the entire match.
const keys='x y z yaw pitch hp shield ride gun ammo reload cd shot last hit kills drop vy walk low dead aim fired fell scan guard reserve down rescue life'.split(' ')
const vehicle='x y z yaw hp driver'.split(' ')
const row=(a,fields)=>fields.map(k=>typeof a[k]==='number'?Math.round(a[k]*1000)/1000:a[k])
function restore(old,data,fields){
 return data.map((values,i)=>{
  const p={...old[i]}
  fields.forEach((k,j)=>p[k]=values[j]??undefined)
  return p
 })
}
function packet(g,ack){
 const {time,players,rides,boxes,ring,next,until,moving,winner,events,marks,scans,cache}=g
 return {type:'state',time,marks,scans,cache,players:players.map(a=>row(a,keys)),rides:rides.map(a=>row(a,vehicle)),boxes,ring,next,until,moving,winner,events:events.filter(e=>time-e.t<.28),ack}
}
function unpack(g,m){
 const {type,events,ack,...snap}=m
 snap.players=restore(g.players,m.players,keys)
 snap.rides=restore(g.rides,m.rides,vehicle)
 return snap
}
// Replay only the guest's unconfirmed movement. Shots, loot, damage and victory
// remain authoritative. The host echoes a client timestamp so clocks needn't agree.
function prediction(){
 let history=[],confirmed=0,arrived=false
 return {
  reset(){history=[];confirmed=0;arrived=false},
  accept(time){if(Number.isFinite(time)){confirmed=time;arrived=true}},
  frame(g,me,c,now,dt){
   const auth=g.players[me]
   if(auth.dead||auth.down)return g
   history.push({end:now,begin:now-dt*1000,c})
   const from=Math.max(now-260,arrived?confirmed:0)
   while(history.length&&history[0].end<=from)history.shift()
   const players=g.players.slice(),p=players[me]={...auth},rides=g.rides.slice()
   if(p.ride>=0)rides[p.ride]={...rides[p.ride]}
   const result={...g,players,rides}
   for(const a of history){
    let remaining=(a.end-Math.max(from,a.begin))/1000
    p.yaw=a.c.yaw;p.pitch=a.c.pitch
    while(remaining>0){
     const step=Math.min(1/30,remaining)
     move(result,p,a.c,step);remaining-=step
    }
   }
   return result
  }
 }
}

return {packet,unpack,prediction}})();

mods["net.js"]=(()=>{
// Host-authoritative star. The room key is shared, reconnect tickets are per tab.
const token=()=>Array.from(crypto.getRandomValues(new Uint8Array(16)),n=>n.toString(16).padStart(2,'0')).join('')
function room(invite,ready,receive,failed,notice,status=()=>{}){
 const key=invite||token(),id='ls-r1-'+key.slice(0,20),proof=key.slice(20)
 const url=location.href.split(/[?#]/)[0]+'?basin5#join='+key
 const options={secure:true,config:{iceServers:[{urls:'stun:stun.l.google.com:19302'},{urls:'stun:stun.cloudflare.com:3478'}],sdpSemantics:'unified-plan'}}
 const now=()=>performance.now(), links=new Map(),tickets=new Map(),calls=new Map()
 let peer,closed=false,locked=false,announced=false,retry,deadline,signal,tries=0,timer
 let ticket=token(),index=invite?-1:0,mic,pending=false,epoch=0,voices=[],pendingLinks=new Set()
 if(invite)try{ticket=sessionStorage.getItem(id)||ticket;sessionStorage.setItem(id,ticket)}catch{}
 function endAudio(i){
  const q=calls.get(i)
  if(q){calls.delete(i);q.el.srcObject=null;q.call.close()}
 }
 function stop(){
  epoch++;pending=false;mic?.getTracks().forEach(t=>t.stop());mic=null
  for(const i of [...calls.keys()])endAudio(i)
 }
 function transmit(q,m){
  if(!q?.c.open||closed)return false
  if(m.type==='state'&&q.c.dataChannel?.bufferedAmount>36000)return false
  try{q.c.send(m);return true}catch{drop(q);return false}
 }
 function send(m,to){
  if(invite||to!==undefined)return transmit(links.get(invite?0:to),m)
  let sent=false
  for(const q of links.values())if(transmit(q,m))sent=true
  return sent
 }
 async function play(q){
  try{await q.el.play();q.blocked=false}catch{q.blocked=true;notice('Tap Enable audio to hear voice chat')}
 }
 function pipe(i,call){
  if(!call)return
  const el=document.createElement?.('audio')||document.getElementById('voice')
  el.playsInline=true;el.autoplay=true
  const q={call,el};calls.set(i,q)
  call.on('stream',stream=>{if(mic&&calls.get(i)===q){el.srcObject=stream;play(q)}})
  for(const name of ['error','close'])call.on(name,()=>{if(calls.get(i)===q)endAudio(i)})
 }
 function sync(list){
  voices=list.filter(o=>o.i!==index)
  for(const [i,q] of calls)if(!voices.some(o=>o.i===i&&o.peer===q.call.peer)||!mic)endAudio(i)
  if(mic)for(const o of voices)if(index<o.i&&!calls.has(o.i)){
   try{pipe(o.i,peer.call(o.peer,mic,{metadata:{proof}}))}catch{notice('Voice interrupted · Toggle the mic to retry')}
  }
 }
 // Only users who opt into room voice are announced.
 function publish(){
  if(invite||closed)return
  const list=mic?[{i:0,peer:id}]:[]
  for(const [i,q] of links)if(q.voice)list.push({i,peer:q.c.peer})
  const roster=()=>list
  for(const [i,q] of links)transmit(q,{type:'voices',list:roster(i)})
  sync(roster(0))
 }
 function announce(){if(invite)send({type:'voice',on:!!mic});else publish()}
 async function toggle(){
  if(!links.size)return
  if(mic||pending){stop();announce();notice('Voice off');return}
  let n=++epoch;pending=true
  try{
   const stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true},video:false})
   if(n!==epoch||closed||!links.size){stream.getTracks().forEach(t=>t.stop());return}
   pending=false;mic=stream
   stream.getAudioTracks?.()[0]?.addEventListener?.('ended',()=>{if(mic===stream){stop();announce();notice('Mic interrupted')}})
   announce()
  }catch{if(n===epoch){pending=false;notice('Allow microphone access and retry')}}
 }
 function clear(){
  clearTimeout(deadline);clearTimeout(signal)
  const old=peer;peer=null
  const channels=[...links.values()].map(q=>q.c).concat([...pendingLinks])
  links.clear();pendingLinks.clear();stop();voices=[]
  for(const c of channels)c.close()
  old?.destroy()
 }
 function close(){
  if(closed)return
  closed=true;clearTimeout(retry);clearInterval(timer);clear()
  globalThis.removeEventListener?.('online',wake)
 }
 function fail(msg){if(!closed){close();failed(msg)}}
 function schedule(){
  if(closed||retry)return
  if(!invite&&links.size){
   for(const i of links.keys())receive({type:'left'},i)
   if(!locked)tickets.clear()
  }
  clear()
  if(++tries>12&&(invite||!announced))return fail('Room unavailable. Keep the host tab open and retry your invite.')
  status(invite?'Reconnecting to host…':'Restoring the room…')
  retry=setTimeout(boot,Math.min(6000,1250*tries))
 }
 function wake(){if(!closed&&retry){clearTimeout(retry);boot()}}
 function drop(q){
  if(links.get(q.i)!==q)return
  links.delete(q.i);q.c.close();endAudio(q.i)
  if(closed)return
  if(invite)return schedule()
  if(!locked)tickets.delete(q.ticket)
  receive({type:'left'},q.i)
  if(!links.size){stop();if(locked)notice("Squad offline")}
  publish()
 }
 function attach(c){
  if(!c)return schedule()
  pendingLinks.add(c)
  const limit=setTimeout(()=>{if(pendingLinks.delete(c)){c.close();if(invite)schedule()}},18000)
  let q
  function remove(){
   clearTimeout(limit)
   if(pendingLinks.delete(c)&&invite)schedule()
   if(q)drop(q)
  }
  function admit(i){
   pendingLinks.delete(c);clearTimeout(limit)
   q={c,i,ticket:c.metadata?.ticket,at:now(),ack:now(),ping:now(),voice:false}
   links.set(i,q);tries=0;clearTimeout(deadline)
   if(invite||links.size===1)status('')
  }
  for(const name of ['close','error'])c.on(name,remove)
  c.on('open',()=>{if(pendingLinks.has(c)&&!invite)c.send({type:'challenge',build:103})})
  function accept(){
   if(c.metadata?.build!==103){c.send({type:'busy',reason:'update'});setTimeout(()=>c.close(),300);return}
   const t=c.metadata?.ticket
   if(c.metadata?.proof!==proof||typeof t!=='string'||!/^([a-f0-9]{32})$/.test(t)){c.close();return}
   const old=tickets.get(t)
   const i=old||[1,2,3,4,5].find(n=>!links.has(n))
   if(!i||(!old&&locked)||links.has(i)){
    c.send({type:'busy',reason:old?'retry':locked?'started':'full'})
    setTimeout(()=>c.close(),300);return
   }
   tickets.set(t,i);admit(i)
   transmit(q,{type:'hello',i})
   receive({type:'joined',resumed:!!old},i)
   publish()
  }
  c.on('data',m=>{
   if(closed||!m)return
   if(!q){
    if(!pendingLinks.has(c))return
    if(!invite){if(m.type==='accept')accept();return}
    if(m.type==='challenge'){if(m.build!==103)return fail('Refresh Last Stand on both devices, then reopen the same saved link.');c.send({type:'accept'});return}
    if(m.type==='busy'){
     if(m.reason==='update')return fail('Refresh Last Stand and reopen the latest invite.')
     if(m.reason==='retry')return schedule()
     return fail(m.reason==='full'?'All six places are taken.':'Match in progress. Ask the host for the next lobby.')
    }
    if(m.type==='hello'&&Number.isInteger(m.i)&&m.i>=1&&m.i<=5){index=m.i;admit(0);receive({type:'hello',i:index},0)}
    return
   }
   if(links.get(q.i)!==q)return
   q.at=now()
   if(m.type==='ping')return void transmit(q,{type:'pong'})
   if(m.type==='pong'){q.ack=q.at;return}
   if(invite&&m.type==='seat'){index=m.i;receive({type:'seat',i:index},0);return}
   if(invite&&m.type==='voices'){sync(m.list);return}
   if(!invite&&m.type==='voice'){q.voice=!!m.on;publish();return}
   if(invite?['offer','deploy','state','waiting'].includes(m.type):['ready','input'].includes(m.type))receive(m,q.i)
  })
 }
 function boot(){
  retry=null
  if(closed)return
  let p
  try{p=peer=new Peer(invite?undefined:id,options)}catch{return fail('WebRTC is unavailable. Try a current browser.')}
  deadline=setTimeout(schedule,18000)
  p.on('open',()=>{
   if(peer!==p||closed)return
   clearTimeout(signal)
   if(invite){
    if(!links.size&&!pendingLinks.size)try{attach(p.connect(id,{reliable:true,serialization:'json',metadata:{proof,ticket,build:103}}))}catch{schedule()}
   }else{
    clearTimeout(deadline);tries=0
    if(!announced){announced=true;ready(url);status('')}
   }
  })
  p.on('connection',c=>{if(peer===p&&!invite&&pendingLinks.size<10)attach(c);else c.close()})
  p.on('call',call=>{
   const incoming=voices.find(o=>o.peer===call.peer&&o.i<index)
   if(peer!==p||!incoming||!mic||calls.has(incoming.i)||call.metadata?.proof!==proof)return call.close()
   pipe(incoming.i,call);call.answer(mic)
  })
  p.on('error',()=>{if(peer===p&&!links.size&&(invite||!announced||!p.open))schedule()})
  p.on('close',()=>{if(peer===p)schedule()})
  p.on('disconnected',()=>{
   if(peer!==p)return
   if(!links.size)return schedule()
   clearTimeout(signal)
   signal=setTimeout(()=>{if(peer===p&&p.disconnected)try{p.reconnect()}catch{}},2100)
  })
 }
 timer=setInterval(()=>{
  if(!invite)for(const c of pendingLinks)if(c.open)try{c.send({type:'challenge',build:103})}catch{}
  for(const q of links.values()){
   const t=now()
   if(t-q.at>18000||t-q.ack>22000)drop(q)
   else if(t-q.ping>=2000){q.ping=t;transmit(q,{type:'ping'})}
  }
 },1000)
 globalThis.addEventListener?.('online',wake)
 boot()
 return {send,url,close,toggle,listen:()=>Promise.all([...calls.values()].map(play)),online:i=>links.has(i),lock(){
   locked=true
   const players=[...links.values()].sort((a,b)=>a.i-b.i)
   links.clear();tickets.clear()
   players.forEach((q,n)=>{q.i=n+1;links.set(q.i,q);tickets.set(q.ticket,q.i);transmit(q,{type:'seat',i:q.i})})
   publish()
  },
  get voice(){
   const channels=[...calls.values()],other=channels.find(c=>c.el.srcObject)?.el.srcObject
   const state=pending?'Cancel mic':!mic?voices.length?'Join voice':'Mic off':!voices.length?'Waiting for friend':
    channels.some(q=>q.blocked)?'Enable audio':other?'Voice live':'Connecting'
   return {state,local:mic,other}
  },reset:schedule,get muted(){return !mic},get connected(){return !!links.size},get modern(){return true},
  get busy(){return !links.size||[...links.values()].every(q=>q.c.dataChannel?.bufferedAmount>16000)}}
}

return {room}})();

mods["gear.js"]=(()=>{
const {T,RoundedBoxGeometry,mergeGeometries}=mods.three;



let mats=new Map(),geo=new Map()
function group(parent,x=0,y=0,z=0){
 let g=new T.Group();parent.add(g);g.position.set(x,y,z);return g
}
function mesh(p,k,c,x,y,z,w,h,d,rx=0,ry=0,rz=0){
 if(!geo.has(k))geo.set(k,k==='edge'?new RoundedBoxGeometry(1,1,1,1,.095):k==='box'?new T.BoxGeometry():k==='orb'?new T.SphereGeometry(1,16,12):k==='puff'?new T.IcosahedronGeometry(1,0):k==='ring'?new T.TorusGeometry(.54,.105,9,32):k==='cyl'?new T.CylinderGeometry(1,1,1,16):new T.ConeGeometry(1,1,k==='peak'?5:12))
 if(!mats.has(c))mats.set(c,c===light?new T.MeshBasicMaterial({color:c}):new T.MeshLambertMaterial({color:c}))
 let a=new T.Mesh(geo.get(k),mats.get(c));p.add(a);a.position.set(x,y,z);a.scale.set(w,h,d);a.rotation.set(rx,ry,rz);return a
}
const edge=(p,...a)=>mesh(p,'edge',...a),box=(p,...a)=>mesh(p,'box',...a),orb=(p,...a)=>mesh(p,'orb',...a),cyl=(p,...a)=>mesh(p,'cyl',...a),cone=(p,...a)=>mesh(p,'cone',...a),ring=(p,...a)=>mesh(p,'ring',...a)
function batch(p){
 let parts=[],inv=p.matrixWorld.clone()
 p.updateWorldMatrix(true,true);inv.copy(p.matrixWorld).invert()
 p.traverse(a=>{
 if(!a.isMesh)return
 let b=a.geometry.index?a.geometry.toNonIndexed():a.geometry.clone()
 b.applyMatrix4(inv.clone().multiply(a.matrixWorld));b.deleteAttribute('uv')
 let arr=new Float32Array(b.attributes.position.count*3),c=a.material.color.clone();if(a.material.isMeshBasicMaterial)c.multiplyScalar(2.9)
 for(let i=0;i<arr.length;i+=3)c.toArray(arr,i)
 b.setAttribute('color',new T.BufferAttribute(arr,3));parts.push(b)
 })
 p.clear()
 let m=new T.Mesh(mergeGeometries(parts),new T.MeshLambertMaterial({vertexColors:true}));m.castShadow=m.receiveShadow=true;p.add(m)
 return m
}
const light=0xffbe5c,snow=0xe1edfa,steel=0x566575,rubber=0x131a20,ink=0x24303d,black=0x0e151e,glass=0x22465a,accent=0xef6522,white=0xc1cdda,brass=0xb68852,pi=Math.PI
function bar(g,c,a,b,w,d=w){
 const p=new T.Vector3(...a),v=new T.Vector3(...b).sub(p)
 const m=box(g,c,...p.addScaledVector(v,.5).toArray(),w,v.length(),d)
 m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v.normalize());return m
}
function tank(p){
 const root=group(p),h=group(root),olive=0x53665f,frost=0xb4c2c2
 // Laminated glacis and individual shoes on the two tracks.
 edge(h,ink,0,.8,0,3.52,1.14,5.45)
 edge(h,olive,0,1.26,0,3.85,.56,5.64)
 edge(h,frost,0,1.36,-2.77,3.68,.26,.94,-.42)
 edge(h,steel,0,.97,-2.91,2.46,.35,.25)
 for(let s of [-1,1]){
  edge(h,rubber,1.59*s,.57,0,.94,1.03,5.43)
  for(let j=-3;j<=3;j++){
   cyl(h,steel,2.056*s,.57,j*.737,.378,.086,.378,0,0,pi/2)
   cyl(h,ink,2.111*s,.57,j*.737,.184,.06,.184,0,0,pi/2)
  }
  for(let n=0;n<17;n++)edge(h,black,1.64*s,.082,(n-8)*.33,.99,.14,.26)
  for(let j=-2;j<=2;j++){
   edge(h,j===0?frost:olive,2.07*s,1.22,j*1.05,.19,.74,1)
   edge(h,ink,2.17*s,1.3,j*1.05,.045,.073,.82)
  }
  edge(h,light,1.52*s,1.36,-3.03,.33,.17,.1)
  edge(h,accent,1.44*s,1.26,2.85,.39,.135,.081)
 }
 for(let n=0;n<10;n++)edge(h,rubber,0,1.56,1.24+n*.14,2.1,.05,.07)
 batch(h)
 const turret=group(root,0,1.52,0)
 root.turret=turret
 cyl(turret,ink,0,.12,0,1.49,.28,1.55)
 edge(turret,olive,0,.59,.19,2.67,.87,2.82)
 edge(turret,frost,0,1.02,.19,2.64,.11,2.79)
 for(let s of [-1,1]){
  edge(turret,steel,s*1.32,.57,0,.34,.79,2.6,0,s*.11,s*.23)
  edge(turret,frost,s*.77,.68,-1.25,1.16,.65,.43,-.28,-s*.22)
  edge(turret,accent,s*1.51,.58,.52,.088,.48,.33)
  cyl(turret,black,s*.67,1.21,1.15,.023,1.97,.023)
 }
 cyl(turret,ink,.46,1.13,.49,.56,.16,.56)
 edge(turret,glass,-.51,1.23,-.49,.77,.32,.43)
 batch(turret)
 const gun=group(turret,0,.61,-1.26)
 root.gun=gun
 cyl(gun,ink,0,0,-1.72,.165,3.94,.165,pi/2)
 for(let n of [.2,.81,2.86,3.56])cyl(gun,n===2.86?accent:steel,0,0,-n,.217,.24,.217,pi/2)
 cyl(gun,black,0,0,-3.7,.119,.024,.119,pi/2)
 batch(gun)
 return root
}
function transport(p,type){
 if(type==='tank')return tank(p)
 let root=group(p),g=group(root),heli=type==='heli'
 if(heli){
  orb(g,ink,0,1.62,-.34,1.39,1.31,2.48)
  orb(g,glass,0,1.87,-1.06,1.34,1.08,1.87)
  edge(g,ink,0,1.38,.24,2.72,1.63,2.37)
  edge(g,steel,0,1.27,-1.96,2,.31,1.53,.08)
  bar(g,ink,[0,1.57,-2.93],[0,2.87,-1.86],.13)
  bar(g,ink,[0,1.66,1],[0,2.46,6.65],.47,.52)
  bar(g,ink,[0,2.17,6.06],[0,3.94,6.92],.23,.57)
  edge(g,accent,0,3.76,6.84,.25,.24,.59)
  edge(g,steel,0,2.54,5.76,3,.12,.48)
  for(let j of [-1,1]){
   edge(g,steel,1.38*j,1.42,.18,.078,1.52,1.72)
   edge(g,black,1.419*j,1.916,.14,.054,.794,1.62)
   for(let a of [-1,1])edge(g,glass,1.45*j,1.92,.14+a*.39,.052,.676,.718)
   edge(g,rubber,j*1.438,1.48,.734,.044,.067,.27)
   for(let b=0;b<8;b++)box(g,steel,j*1.177,2.71,.33+.105*b,.05,.442,.046,.27)
   edge(g,light,j*1.46,1.03,-.51,.04,.1,.21)
   edge(g,accent,j*1.437,1.07,.22,.04,.069,1.14)
   bar(g,steel,[1.57*j,.39,-.89],[1.57*j,.39,.98],.078)
   bar(g,ink,[1.42*j,1.34,-1.24],[j,2.84,-.83],.15)
   edge(g,accent,1.38*j,1.24,.14,.035,.23,2.52)
   cyl(g,rubber,j*.75,2.7,.93,.42,2.5,.42,pi/2)
   cyl(g,steel,j*.75,2.7,2.04,.43,.13,.43,pi/2)
   for(let z of [-1.13,1.13])bar(g,steel,[1.5*j,.21,z],[.85*j,.94,z],.13)
   bar(g,ink,[j*1.55,.13,-2],[j*1.55,.13,2.2],.16)
   bar(g,ink,[j*1.55,.13,-2],[j*1.55,.43,-2.56],.16)
   edge(g,light,j*.7,1.1,-2.46,.4,.15,.13)
  }
  cyl(g,steel,0,3.16,0,.18,1.1,.18)
 }else{
  edge(g,black,0,.31,.58,.71,.54,1.65)
  for(let i=0;i<13;i++)edge(g,ink,0,.29,i*.126-.1,.78,.57,.06)
  edge(g,rubber,0,.73,.64,.75,.32,1.4)
  edge(g,ink,0,.63,-.51,1.26,.52,1.48,.18)
  edge(g,accent,0,.87,-.57,1.17,.33,1.23,.28)
  edge(g,glass,0,1.19,-.52,.96,.59,.08,.61)
  edge(g,ink,0,1.23,-.04,1.14,.09,.1)
  edge(g,rubber,0,1.03,-.04,.14,.46,.17)
  for(let j of [-1,1]){
   edge(g,ink,j*.74,.09,-.77,.23,.12,1.59)
   edge(g,ink,j*.74,.19,-1.76,.23,.12,.52,.45)
   edge(g,light,j*.31,.72,-1.26,.38,.21,.06,.2)
   bar(g,steel,[j*.74,.15,-.7],[j*.35,.63,-.5],.16)
   bar(g,accent,[j*.74,.15,-1.2],[j*.52,.76,-.61],.07)
   edge(g,steel,j*.53,.48,.56,.32,.09,1.34)
  }
  edge(g,ink,0,.61,1.38,.79,.24,.12)
  edge(g,0xe03512,0,.69,1.446,.54,.087,.042)
  edge(g,0x30383b,0,.938,.312,.611,.22,.945,.1)
  edge(g,rubber,0,1.071,-.445,.82,.14,.336,.28)
  edge(g,steel,0,1.294,-.445,.85,.044,.09,.54)
  for(let s of [-1,1]){
   bar(g,ink,[.48*s,.92,-.684],[.44*s,1.41,-.327],.06)
   edge(g,black,s*.56,1.212,-.02,.304,.108,.123)
   edge(g,accent,s*.625,.723,-.458,.094,.42,.87,.29,0,-s*.25)
   for(let b=0;b<4;b++)box(g,rubber,s*.671,.73,-.8+.12*b,.052,.24,.065,.54)
   for(let a=0;a<3;a++){
    cyl(g,steel,.39*s,.28,.16+a*.49,.202,.055,.202,0,0,pi/2)
    cyl(g,ink,.425*s,.28,.16+a*.49,.122,.05,.122,0,0,pi/2)
   }
   bar(g,steel,[s*.36,.49,1.41],[s*.31,.99,1.114],.063)
   edge(g,ink,s*.33,.949,.955,.067,.084,.392,.15)
  }
  edge(g,rubber,0,.976,1.115,.706,.063,.09)
 }
 batch(g)
 if(heli){
  root.rotor=group(root,0,3.72,0)
  root.tail=group(root,.24,3,6.68)
  for(let i=0;i<2;i++){
   edge(root.rotor,black,0,0,0,12,.07,.25,0,i*pi/2)
   edge(root.tail,steel,0,0,0,.07,2,.13,i*pi/2)
  }
 }
 return root
}
function mitten(parent,s){
 const g=group(parent)
 bar(g,0x8899a5,[s*.39,-.385,.63],[s*.049,-.065,.07],.165,.185)
 bar(g,0x455362,[s*.26,-.26,.386],[s*.195,-.212,.31],.182,.198)
 bar(g,ink,[s*.118,-.128,.208],[s*.037,-.047,.051],.173,.18)
 bar(g,steel,[s*.112,-.12,.196],[s*.087,-.099,.156],.18,.188)
 bar(g,accent,[s*.064,-.078,.115],[s*.059,-.074,.104],.178,.182)
 orb(g,0x303b43,0,0,0,.091,.083,.121)
 edge(g,black,.074*s,.013,.004,.03,.082,.134,-.06,.1*s,-.24*s)
 for(let j=0;j<4;j++){
  orb(g,rubber,.008*s,.045,.057-j*.038,.074,.052,.023)
  orb(g,0x485560,.057*s,.072,.057-j*.038,.025,.023,.018)
 }
 orb(g,0x212933,-s*.047,.049,.069,.045,.04,.081,-.46,.32*s)
 batch(g)
 return g
}
function dress(g,k){
 batch(g)
 const mag=g.mag=group(g)
 if(k===5||k===3){
  const r=k===5?.088:.029
  cyl(mag,k===5?steel:0x993722,0,0,0,r,.24,r,pi/2)
  cyl(mag,brass,0,0,.104,r*1.06,.035,r*1.06,pi/2)
 }else{
  edge(mag,rubber,0,0,0,.092,.265,.144)
  for(let j=-1;j<=1;j++)edge(mag,ink,0,0,j*.038,.097,.21,.021)
  edge(mag,steel,0,-.122,0,.102,.022,.154)
  edge(mag,brass,0,.126,0,.075,.036,.13)
 }
 batch(mag)
 g.palm=mitten(g,-1);mitten(g,1).position.set(.059,-.133,-.116)
 const frost=g.frost=group(g,0,k===5?.087:.078,0)
 for(let j=0;j<28;j++){
  const z=j/28*(k===1?.95:k===2?.52:.77)
  if(z>.145&&z<.37)continue
  mesh(frost,'puff',snow,.023*Math.sin(j*13),.002,-z,.027,.007+.012*(j%5)/5,.031)
 }
 batch(frost);g.powder=0
 if(k!==5){
  const scope=k===1
  const lens=new T.Mesh(scope?new T.CircleGeometry(.072,48):new T.PlaneGeometry(.107,.081),new T.ShaderMaterial({
   transparent:true,depthWrite:false,
   vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
   fragmentShader:`varying vec2 v;void main(){
    float sky=smoothstep(.34,.67,v.y+.12*v.x);
    float reflection=pow(max(0.,1.-abs(v.y-.9+.38*v.x)*5.),2.);
    float edge=smoothstep(.29,.58,length(v-.5));
    vec3 tint=mix(vec3(.065,.18,.24),vec3(.29,.63,.79),sky);
    gl_FragColor=vec4(tint+reflection*vec3(.44,.31,.15),.19+.23*sky+.33*edge+.19*reflection);
   }`
  }))
  lens.position.set(0,scope?.181:.177,scope?.089:-.242);g.add(lens)
 }
 return g
}
function handle(m,k,a,dt,inside){
 const p=a.reload?clamp(1-a.reload/arsenal[k].load,0,1):0
 const reach=smooth(p/.24)*(1-smooth((p-.76)/.24))
 const pull=Math.pow(Math.max(0,Math.sin(pi*(p-.24)/.52)),2)
 const loose=k===5||k===3
 m.mag.visible=!loose||reach>.04
 m.mag.position.set(-.12*pull,loose?-.148-.32*pull:-.135-.36*pull,k===5?-.89-.25*pull:-.312+.1*pull)
 m.mag.rotation.set(loose?-.16*pull:-.19-.23*pull,0,-.3*pull)
 m.palm.position.set(-.094-.12*pull,(k===5?-.169:-.105)-reach*.086-.36*pull,-.52+reach*(k===5?-.37:.208)+.1*pull)
 m.palm.rotation.set(.4*pull,.1*reach,-.28*reach)
 m.powder=clamp(m.powder+dt*(a.shot?-1.95:a.reload?-.44:inside?-.12:.067),0,1)
 m.frost.scale.y=m.powder;m.frost.visible=m.powder>.04
}
function weapon(p,k){
 let g=group(p),long=k===1,smg=k===2,shot=k===3,c=long?0x847868:smg?steel:shot?0x7d4831:0x46515b
 if(k===5){
  cyl(g,0x486371,0,-.045,-.31,.124,.98,.124,pi/2)
  for(let i=0;i<10;i++)cyl(g,i===3||i===8?accent:ink,0,-.045,.13-i*.096,.131,i===0||i===9?.108:.022,.131,pi/2)
  for(let s of [-1,1]){
   edge(g,black,.133*s,-.052,-.43,.019,.084,.41)
   edge(g,steel,.101*s,.11,-.31,.032,.149,.114)
   edge(g,light,.101*s,.12,-.25,.01,.055,.012)
  }
  edge(g,rubber,0,.193,-.31,.234,.027,.114)
  edge(g,ink,0,.071,-.31,.212,.04,.17)
  edge(g,light,0,.12,-.31,.012,.012,.012)
  return dress(g,k)
 }
 let len=long?1.02:smg?.57:k===8?1.17:k===9?.96:.84
 if(k===8||k===9)c=k===8?0x537e7c:0x81704b
 if(k===7){
  edge(g,ink,0,-.09,-.36,.31,.182,.69)
  edge(g,steel,0,-.03,-.76,.216,.186,.52)
  cyl(g,black,0,.008,-1.098,.068,.94,.068,pi/2)
  for(let n=0;n<9;n++)cyl(g,n===7?accent:steel,0,.008,-.94-n*.079,.083,.036,.083,pi/2)
  for(let j of [-1,1]){
   edge(g,steel,j*.116,-.007,-.31,.095,.134,.465)
   edge(g,accent,j*.118,.054,-.31,.081,.024,.33)
   bar(g,ink,[j*.112,-.128,-.51],[j*.37,-.315,-.455],.078)
   edge(g,black,j*.119,.104,-.46,.091,.207,.021,0,j*.3)
   edge(g,brass,j*.121,.173,-.449,.066,.02,.012)
  }
  edge(g,0x5c644c,-.241,-.105,-.415,.19,.192,.376)
  for(let j=0;j<6;j++)cyl(g,brass,-.15-.03*j,.02,-.428,.014,.146,.014,pi/2)
 }
 if(k===9){
  edge(g,ink,-.115,-.064,-.36,.19,.192,.24)
  for(let i=0;i<5;i++)cyl(g,brass,-.083-i*.026,.024,-.389,.012,.136,.012,pi/2)
 }
 if(k===8)for(let i=0;i<7;i++)edge(g,0x92c9c2,0,.025,-.53-.057*i,.124,.042,.025)
 // Receiver, hand guard, barrel, muzzle and rails.
 edge(g,black,0,-.04,-.25,.128,.14,.6)
 edge(g,c,0,.016,-.23,.132,.089,.53)
 edge(g,c,0,0,-.5-(len-.5)/2,.104,.119,len-.5)
 
 cyl(g,steel,0,.007,-len,.031,.34,.031,pi/2)
 cyl(g,black,0,.007,-len-.19,.049,.182,.049,pi/2)
 if(shot)cyl(g,ink,0,-.052,-len,.032,.28,.032,pi/2)
 for(let i=0;i<Math.floor(len*31);i++){
  edge(g,i%5===0?steel:rubber,0,.068,-i*.031,.078,.022,.019)
  if(i>14)edge(g,black,0,.018,-i*.031,.11,.029,.016)
 }
 for(let j of [-1,1]){
  edge(g,steel,j*.068,-.023,-.187,.018,.013,.28)
  edge(g,rubber,j*.068,.021,-.27,.008,.046,.14)
  for(let i=0;i<4;i++)cyl(g,black,j*.071,-.044,-i*.129,.009,.004,.009,0,0,pi/2)
  edge(g,accent,.068*j,.024,-.076,.009,.017,.062)
 }
 edge(g,black,0,.108,-.248,.127,.06,.182)
 // Captive rail screws, side plates and ocular adjustment drum.
 for(let j of [-1,1]){
  edge(g,ink,j*.068,.022,-.109,.024,.061,.163)
  for(let i=0;i<5;i++)box(g,0x8293a2,j*.081,.032,-.075-i*.014,.004,.023,.006,-.26)
  for(let z of [-.048,-.154,-.211,-.318]){
   cyl(g,0x899496,.082*j,.006,z,.009,.009,.009,0,0,pi/2)
   cyl(g,black,.088*j,.006,z,.005,.004,.005,0,0,pi/2)
  }
 }
 cyl(g,steel,-.072,.108,-.23,.033,.024,.033,0,0,pi/2)
 cyl(g,black,-.089,.108,-.23,.029,.018,.029,0,0,pi/2)
 cyl(g,steel,-.1,.108,-.23,.02,.006,.02,0,0,pi/2)
 for(let i=0;i<16;i++)box(g,ink,-.086,.108+.032*Math.cos(i*pi/8),-.23+.032*Math.sin(i*pi/8),.024,.006,.006,i*pi/8)
 box(g,rubber,-.104,.108,-.23,.005,.034,.005,.63)
 if(long){
  cyl(g,rubber,0,.181,-.258,.072,.536,.072,pi/2)
  for(let t of [0,-.48])cyl(g,ink,0,.181,t,.096,.137,.096,pi/2)
  cyl(g,black,0,.181,.071,.084,.01,.084,pi/2)
  cyl(g,0x14334a,0,.181,.078,.071,.006,.071,pi/2)
  cyl(g,0x254e68,0,.181,.082,.059,.004,.059,pi/2)
  cyl(g,0x152938,0,.181,.085,.055,.004,.055,pi/2)
  for(let i=0;i<24;i++)box(g,steel,.097*Math.sin(i*pi/12),.181+.097*Math.cos(i*pi/12),.039,.009,.006,.047,0,0,-i*pi/12)
  cyl(g,rubber,0,.26,-.233,.054,.096,.054)
  for(let i=0;i<6;i++)cyl(g,steel,0,.181,-i*.015,.098,.004,.098,pi/2)
  cyl(g,brass,0,.181,-.4,.079,.016,.079,pi/2)
 }else{
  for(let j of [-1,1])edge(g,rubber,j*.06,.17,-.238,.018,.114,.069,0,0,j*.12)
  edge(g,black,0,.225,-.238,.129,.018,.069)
  edge(g,0xd62515,0,.174,-.228,.006,.006,.005)
  edge(g,steel,0,.109,-.155,.121,.058,.014)
  edge(g,rubber,0,.109,-.147,.11,.051,.009)
  for(let j of [-1,1]){
   edge(g,ink,j*.023,.111,-.141,.038,.03,.007)
   box(g,white,j*.023,.111,-.136,.018,.003,.002)
   if(j>0)box(g,white,j*.023,.111,-.136,.003,.018,.002)
   for(let v of [.096,.124,.212]){
    let u=v>.2?.055:.048
    cyl(g,steel,j*u,v,v>.2?-.202:-.141,.004,.006,.004,pi/2)
    box(g,black,j*u,v,v>.2?-.198:-.137,.005,.001,.001,0,0,.5)
   }
   edge(g,0x404951,j*.059,.177,-.209,.016,.086,.021,0,0,j*.12)
   bar(g,ink,[j*.044,.221,-.238],[j*.056,.205,-.238],.012,.068)
  }
  edge(g,ink,0,.222,-.204,.094,.014,.012)
  for(let n=0;n<4;n++)box(g,n===3?ink:0x4fe8c3,-.012+n*.008,.131,-.14,.006,.003,.002)
  edge(g,ink,0,.09,-len+.019,.061,.072,.042)
 }
 return dress(g,k)
}
function smooth(t){t=clamp(t,0,1);return t*t*(3-2*t)}
function equipment(mat,metal,wrap){
 mat.customProgramCacheKey=()=> 'whiteout-hardware16'
 mat.onBeforeCompile=s=>{
  s.uniforms.weather={value:metal};s.uniforms.snowWrap=wrap
  s.vertexShader='varying vec3 vLocal; varying vec3 vPartN;\n'+s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
    vLocal=position;vPartN=normal;`)
  s.fragmentShader='uniform sampler2D weather;uniform float snowWrap;varying vec3 vLocal;varying vec3 vPartN;\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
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
   }`).replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
   normal=normalize(normal+vec3(dFdx(fleck),dFdy(fleck),0.)*1.35);`)
   .replace('#include <opaque_fragment>',`
   vec3 vv=normalize(vViewPosition);
   float rim=pow(1.-abs(dot(normal,vv)),3.4);
   vec3 R=reflect(-vv,normal);
   float response=pow(max(0.,dot(R,normalize(vec3(-.48,.81,.29)))),24.);
   outgoingLight+=vec3(.095,.132,.185)*(rim+.72*edge)*(.45+fleck);
   outgoingLight+=vec3(.38,.44,.53)*response*(.24+edge+.45*nick);
   outgoingLight+=led*vec3(.7,.34,.06);
   #include <opaque_fragment>`)
 }
}

const clamp=(x,a,b)=>Math.min(b,Math.max(x,a)),arsenal=[{load:2},{load:2.7},{load:1.6}]

return {equipment,T,group,batch,box,orb,edge,bar,cyl,weapon,transport,handle}})();

mods["operators.js"]=(()=>{
const {T,group,batch,box,edge,bar,cyl,orb,equipment}=mods["gear.js"];
const ink=0x1c2a35, rubber=0x0e171e, web=0x475964,steel=0x677379
// Elliptical sections around a centreline. Wrinkles follow the garment, not world coordinates.
function shell(parent,c,sections,n=24,rough=.02){
 const pos=[],tri=[]
 sections.forEach(([y,w,d,x=0,z=0],i)=>{
  for(let j=0;j<n;j++){
   const a=j/n*Math.PI*2,f=1+rough*(Math.sin(7*a+2*i)+.4*Math.cos(13*a-i))
   pos.push(x+w*Math.cos(a)*f,y+rough*w*Math.sin(5*a+i),z+d*Math.sin(a)*f)
   if(i){let u=i*n+j,v=i*n+(j+1)%n;tri.push(u-n,u,v,v,v-n,u-n)}
  }
 })
 const mesh=new T.BufferGeometry()
 mesh.setAttribute('position',new T.Float32BufferAttribute(pos,3));mesh.setIndex(tri);mesh.computeVertexNormals()
 parent.add(new T.Mesh(mesh,new T.MeshLambertMaterial({color:c})))
}
function pattern(friend,metal){
 const base=friend?0xccdfe1:0xa5afb4,accent=friend?0x65f6ff:0xff7b21
 let root=new T.Group(),core=group(root),head=group(core,0,1.49,0)
 shell(core,base,[[.76,.16,.12],[.8,.228,.164],[.83,.239,.174],[.852,.214,.154],[.9,.225,.17],[.94,.209,.163],[1.07,.202,.152],[1.14,.234,.171],[1.2,.224,.162],[1.27,.24,.17],[1.37,.266,.154],[1.416,.194,.136],[1.464,.103,.106]],28,.05)
 shell(core,ink,[[.96,.22,.168],[1,.235,.183],[1.33,.244,.18],[1.39,.192,.139]])
 shell(core,web,[[1.375,.154,.135],[1.395,.198,.17],[1.43,.216,.193],[1.47,.204,.183],[1.5,.193,.171],[1.532,.151,.143]],24,.06)
 shell(head,ink,[[-.056,.083,.086],[.004,.104,.128,0,-.038],[.037,.112,.152,0,-.026],[.112,.117,.16,0,-.017],[.19,.129,.158],[.26,.108,.124],[.29,.002,.003]])
 shell(head,base,[[.177,.148,.181],[.19,.16,.192],[.225,.162,.186],[.276,.146,.17],[.307,.121,.137],[.332,.076,.084],[.341,.002,.002]],32,.012)
 shell(head,rubber,[[.171,.152,.188],[.185,.161,.197],[.192,.158,.195]])
 edge(head,ink,0,.248,-.181,.087,.09,.034,-.28)
 edge(head,steel,0,.248,-.201,.047,.052,.014,-.28)
 for(let s of [-1,1]){
  edge(head,web,s*.144,.117,.013,.055,.127,.104)
  edge(head,rubber,s*.151,.211,.006,.032,.051,.186)
  edge(head,rubber,s*.072,.135,-.159,.158,.11,.072,0,s*.34)
  edge(head,accent,s*.068,.138,-.18,.139,.079,.056,.035,s*.34)
  edge(head,0xffe5ad,s*.065,.161,-.209,.115,.009,.008,0,s*.34)
  bar(head,steel,[s*.135,.098,-.009],[s*.066,-.004,-.142],.018)
  for(let j=0;j<4;j++)bar(head,web,[0,.022+j*.014,-.181],[s*.076,.017+j*.012,-.14],.007)
  bar(core,web,[s*.147,1.41,.083],[s*.166,1.24,-.17],.069)
  edge(core,ink,s*.15,1.32,-.161,.074,.055,.024)
  edge(core,web,s*.15,1.32,-.177,.05,.026,.014)
  for(let j=0;j<5;j++)box(core,web,s*.102,1.14+.034*j,-.175,.19,.014,.018)
  const elbow=[s*.293,1.116,-.177],wrist=[.113,1.305,s===1?-.337:-.655]
  shell(core,base,[[1.044,.068,.077,elbow[0],-.157],[1.08,.091,.096,s*.296,-.145],[1.146,.094,.106,s*.307,-.111],[1.178,.078,.092,s*.301,-.09],[1.22,.098,.111,s*.296,-.069],[1.278,.105,.116,s*.28,-.03],[1.36,.108,.124,s*.258,-.015],[1.401,.081,.092,s*.244,-.015],[1.42,.012,.018,s*.236,0]],18,.06)
  const sleeve=group(core,...elbow),delta=new T.Vector3(...wrist).sub(sleeve.position),l=delta.length()
  sleeve.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),delta.normalize())
  shell(sleeve,base,[[-.071,.001,.001],[-.032,.078,.085],[.02,.093,.098],[l*.3,.077,.076],[l*.53,.086,.085],[l*.66,.069,.068],[l*.73,.074,.076],[l*.95,.057,.061]],18,.06)
  cyl(sleeve,ink,0,l*.95,0,.12,.067,.114)
  orb(core,rubber,...wrist,.066,.072,.086)
  edge(core,web,s*.377,1.287,-.042,.032,.127,.142)
  box(core,accent,s*.397,1.291,-.043,.013,.036,.121)
  edge(core,ink,s*.213,.906,.029,.093,.125,.131)
  bar(core,ink,[s*.153,.959,.21],[s*.141,1.394,.237],.046)
 }
 edge(core,ink,0,1.164,.216,.408,.534,.201)
 edge(core,web,0,1.168,.303,.342,.429,.116)
 for(let j=0;j<6;j++)box(core,ink,0,1.02+j*.05,.362,.32,.023,.02)
 bar(core,ink,[-.19,1.264,.243],[-.238,1.84,.272],.012)
 for(let j=-1;j<=1;j++){
  edge(core,web,.131*j,1.052,-.195,.12,.166,.082)
  box(core,ink,.131*j,1.093,-.242,.117,.035,.018)
 }
 edge(core,rubber,.106,1.374,-.407,.082,.124,.651)
 edge(core,ink,.106,1.31,-.503,.07,.194,.108,-.17)
 cyl(core,rubber,.106,1.38,-.826,.042,.414,.042,Math.PI/2)
 cyl(core,ink,.106,1.48,-.436,.075,.207,.075,Math.PI/2)
 for(let i=0;i<9;i++)box(core,web,.106,1.441,-.511-i*.024,.085,.016,.017)
 for(let side of [-1,1]){
  let leg=group(root,side*.109,.851,0),shin=group(leg,0,-.428,-.022)
  shell(leg,base,[[-.469,.08,.089],[-.405,.098,.113],[-.354,.088,.106],[-.31,.103,.113],[-.274,.097,.112],[-.201,.117,.125],[-.09,.118,.134],[.054,.104,.12]],18,.046)
  edge(leg,web,side*.096,-.209,.014,.061,.169,.174)
  edge(leg,ink,0,-.399,-.103,.147,.131,.062)
  shell(shin,base,[[-.327,.086,.083],[-.304,.091,.106],[-.258,.082,.092],[-.22,.096,.108],[-.15,.088,.095],[-.107,.097,.092],[-.051,.085,.086],[.041,.088,.087]],18,.055)
  edge(shin,ink,0,-.34,-.018,.174,.134,.209)
  edge(shin,rubber,0,-.375,-.064,.179,.094,.297)
  for(let i=0;i<4;i++)box(shin,steel,0,-.287-i*.016,-.129,.112,.007,.012)
  batch(shin);shin.removeFromParent();batch(leg);leg.add(shin)
 }
 batch(core);core.children[0].position.y=-.86;core.position.y=.86
 root.traverse(o=>{if(o.material)equipment(o.material,metal,{value:.105})})
 return root
}
function operators(metal){
 const models=[pattern(false,metal),pattern(true,metal)]
 const simple=models.map((_,i)=>{
  const g=new T.Group()
  orb(g,i?0xbddee6:0x808b90,0,1.15,0,.36,.41,.231)
  orb(g,ink,0,1.64,0,.169,.198,.172)
  for(let s of [-1,1])cyl(g,web,.126*s,.433,0,.211,.867,.214)
  bar(g,ink,[.08,1.4,0],[.1,1.4,-.87],.096)
  batch(g);return g
 })
 return friend=>{
  const root=new T.Group(),body=models[+friend].clone(),far=simple[+friend].clone()
  root.add(body,far)
  root.pose=(p,close,t)=>{
   body.visible=close;far.visible=!close
   root.position.set(p.x,p.y,p.z);root.rotation.order='YXZ';root.rotation.y=-p.yaw
   const death=p.dead?Math.min(1,(t-p.fell)/.74):0
   root.rotation.x=p.down?-.83+.04*Math.sin(t*3):-death*1.49
   root.scale.y=p.down?.56:p.low?.69:1
   if(!close)return
   const [core,left,right]=body.children
   core.rotation.x=p.pitch*.58-.07-.56*p.hit-.16*death
   core.position.y=.86+Math.sin(t*2.4)*.005
   for(let [s,leg] of [[-1,left],[1,right]]){
    const swing=s*Math.sin(p.walk)
    leg.rotation.x=swing*.5+.09;leg.children[1].rotation.x=.1+Math.max(0,-swing)*.52
   }
  }
  return root
 }
}

return {operators}})();

mods["winter.js"]=(()=>{
const {T,bar,orb,batch,group,edge}=mods["gear.js"];
const {terrain}=mods["world.mjs"];

// An orthographic shadow atlas lets hills, roads and the frozen lake share
// the same soft shadows. Built only at deployment, no per-frame shadow pass.
function shadeAtlas(w){
 const canvas=document.createElement('canvas')
 canvas.height=canvas.width=2048
 const ctx=canvas.getContext('2d')
 ctx.setTransform(2,0,0,2,1024,1024)
 ctx.fillStyle='#fff';ctx.fillRect(-512,-512,1024,1024)
 ctx.fillStyle='#6684ab'
 for(const o of w.blocks){
  if(['tree','glass','wall'].includes(o.k))continue
  const {x,z,w:a,d:b}=o,h=Math.min(20,o.h-terrain(x,z))
  const dx=h*1.22,dz=h*.52
  ctx.beginPath()
  for(const [u,v] of [[-a,-b],[a,-b],[a+dx,-b+dz],[a+dx,b+dz],[-a+dx,b+dz],[-a,b]])ctx.lineTo(x+u,z+v)
  ctx.closePath();ctx.fill()
 }
 for(const {x,z,size:h} of w.trees){
  ctx.save();ctx.translate(x,z);ctx.rotate(.402);ctx.scale(h,h)
  ctx.fillStyle='#6384ab';ctx.fillRect(0,-.028,1.27,.056)
  ctx.beginPath();ctx.moveTo(1.34,0)
  for(const side of [-1,1]){
   for(let i=0;i<11;i++){
    const v=side<0?i:10-i,t=v/11
    ctx.lineTo(1.28-t*1.18,side*(.045+t*.18))
    ctx.lineTo(1.28-t*1.18+.07,side*(.02+t*.085))
   }
  }
  ctx.closePath();ctx.fill();ctx.restore()
 }
 const tex=new T.CanvasTexture(canvas)
 tex.flipY=false
 return function apply(mat){
  mat.userData.atlas=tex
  mat.onBeforeCompile=s=>{
   s.uniforms.lightField={value:tex}
   s.vertexShader='varying vec2 shadowCoords;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n shadowCoords=(modelMatrix*vec4(position,1.)).xz/1024.+.5;')
   s.fragmentShader='uniform sampler2D lightField; varying vec2 shadowCoords;\n'+s.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\n diffuseColor.rgb*=texture2D(lightField,shadowCoords).rgb;')
  }
  return mat
 }
}
function buildings(w,add){
 const dark=0x233442,light=0xe2edf5,frame=0x8199a4,amber=0xffb764
 for(const {x,y,z,top} of w.homes){
  const h=top-y
  add(0x344149,x,y+.02,z,11.88,.04,9.76)
  add(dark,x,top-.38,z,12.98,.18,11.22)
  add(light,x,top-.09,z,13.08,.21,11.32)
  for(const f of [-1,1]){
   const face=z+5.26*f
   for(const sign of [-1,1]){
    const side=x+sign*3.82
    add(dark,side,y+1,face,3.18,.15,.28)
    add(light,side,y+1.095,face,3.14,.05,.32)
    add(frame,side,y+2.41,face,3.22,.105,.21)
    add(dark,x+sign*1.58,y+1.25,face,.14,2.5,.21)
    add(frame,x+sign*6.08,y+h*.5,face,.32,h,.29)
    add(dark,x+sign*2.08,y+2.06,face,.28,.55,.16)
    add(amber,x+sign*2.08,y+2.07,face+f*.1,.19,.35,.13)
    for(let j=0;j<4;j++)add(frame,x+sign*(2.68+.69*j),y+.49,face,.06,.98,.075)
   }
   add(dark,x,y+2.66,face+.51*f,4.3,.22,1.55)
   add(light,x,y+2.8,face+.5*f,4.4,.1,1.66)
   if(h>5){
    add(dark,x,y+3.54,face,12.56,.16,.21)
    for(let sign of [-1,1]){
     const a=x+sign*4.29
     add(dark,a,y+5.43,face,2.34,1.73,.19)
     for(let j of [-1,1])add(0x456478,a+j*.52,y+5.44,face+f*.12,.95,1.47,.09)
     add(light,a,y+4.56,face,2.39,.125,.46)
    }
    add(light,x,y+4.65,face,5.69,.14,.36)
    add(dark,x,y+6.22,face,5.68,.17,.26)
    for(let j=-2;j<=2;j++)add(j===0||j===1?0xffb465:0x477185,x+j*1.06,y+5.44,face,.94,1.37,.065)
    add(dark,x,y+5.68,face+f*.055,5.5,.072,.092)
   }
   add(dark,x+f*6.27,y+.32,z,.17,.64,10)
   for(let j of [-1,1])add(dark,x+f*6.25,top-.93,z+3.74*j,.31,1.65,.19)
  }
  add(0x2a3940,x+3,top+.37,z-2.4,2,.74,1.24)
  add(light,x+3,top+.77,z-2.4,2.18,.105,1.37)
  for(let i=0;i<5;i++)add(frame,x+3,top+.13+i*.116,z-1.758,1.83,.043,.078)
  add(dark,x-4,top+1.48,z+2,.085,2.96,.085)
  add(0xff7442,x-4,top+3,z+2,.14,.18,.14)
 }
}
function wing(parent,bot){
 const chute=group(parent),cloth=bot?0xb74927:0x216478
 for(let j=-6;j<=6;j++){
  const h=6.63-j*j*.032
  edge(chute,Math.abs(j)===4?0xf6e7c6:Math.abs(j)>4?0x253743:cloth,j*.61,h,0,.692,.62,3.36-j*j*.017,-.08,0,-.103*j)
  if(j%2===0)for(let f of [-1,1]){
   const k=Math.sign(j)||1
   bar(chute,0x343942,[.24*k,1.43,.098*f],[j*.61,h-.27,1.16*f],.018)
  }
 }
 batch(chute);return chute
}
function boulder(){
 const geo=new T.IcosahedronGeometry(1,3),a=geo.attributes.position,colors=[]
 for(let i=0;i<a.count;i++){
  const x=a.getX(i),y=a.getY(i),z=a.getZ(i),v=.11*Math.sin(x*6.2+z*4.5)+.067*Math.cos(y*9.2-z*6.3)
  a.setXYZ(i,x*(1+v)+.13*y,Math.min(.91,y*(1+v)),z*(1+v))
  new T.Color(y+v>.54?0xffffff:0x7a8492).multiplyScalar(y+v>.54?2.2:1).toArray(colors,3*i)
 }
 geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));geo.computeVertexNormals()
 return geo
}

return {shadeAtlas,buildings,wing,boulder}})();

mods["basin.js"]=(()=>{
const {T,box,batch,group}=mods["gear.js"];
const {sites,dist}=mods["world.mjs"];
const {wing}=mods["winter.js"];
const ink=0x202f3b,steel=0x526777,red=0xbc412b,gold=0xff9227,white=0xe1edf3
function district(scene,w,add){
 const art=document.createElement('canvas')
 art.width=1024;art.height=1024
 const paint=art.getContext('2d')
 const pos=[],uv=[],tris=[]
 for(const o of sites){
  const {x,z,h,i}=o
  paint.fillStyle='#112839';paint.fillRect(0,100*i,1024,100)
  paint.fillStyle='#ed842d';paint.fillRect(0,100*i,192,100)
  paint.fillStyle='#151e25';paint.font='900 77px Arial';paint.fillText(('0'+(i+1)).slice(-2),45,100*i+77)
  paint.fillStyle='#f0f6f4';paint.font='bold 66px Arial';paint.fillText(o.name.toUpperCase(),220,100*i+74)
  for(const home of w.homes.filter(a=>dist(o,a)<55)){
   const y=home.y+2.86
   for(const side of [-1,1]){
    const z0=home.z+side*5.34
    const n=pos.length/3
    for(const [a,b] of [[-1,0],[1,0],[1,1],[-1,1]]){
     pos.push(home.x+side*a*2.74,y+b*.535,z0)
     uv.push(a<0?.002:.998,1-(i*100+(b?2:98))/1024)
    }
    tris.push(n,n+1,n+2,n,n+2,n+3)
   }
   add(steel,home.x-5.4,home.y+.44,home.z,.72,.88,3)
   add(ink,home.x-5.4,home.y+.94,home.z,.77,.11,3.1)
   add(ink,home.x+4.6,home.top+.98,home.z+2,.72,1.96,.83)
   add(white,home.x+4.6,home.top+2,home.z+2,1,.14,1.05)
   for(const f of [-1,1])for(const m of [-1,1]){
    add(steel,home.x+f*4.55,home.top+.32,home.z+m*5.15,3.45,.64,.32)
    add(white,home.x+f*4.55,home.top+.67,home.z+m*5.15,3.51,.07,.38)
   }
  }
  if(i===3){
   for(const side of [-1,1]){
    const tx=x-49+side*2.55
    add(ink,tx,h+12.46,z-3,.07,.075,84)
    for(let n=0;n<3;n++){
     const cz=z-34+n*28+side*3
     add(ink,tx,h+11.4,cz,.095,2.2,.1)
     add(red,tx,h+8.25,cz,2.2,.85,2.82)
     add(0x193447,tx,h+9.3,cz,2.13,1.26,2.71)
     add(white,tx,h+10.07,cz,2.34,.29,2.95)
     for(const a of [-1,1])for(const b of [-1,1])add(ink,tx+1.04*a,h+9.3,cz+1.31*b,.1,1.33,.1)
    }
   }
  }
  for(const v of w.rides)if(v.type==='heli'&&dist(v,o)<26){
   add(steel,v.x,h+.035,v.z,10,.07,10)
   for(let a of [-1,1]){
    add(white,v.x+1.15*a,h+.087,v.z,.55,.04,4.7)
    for(let b of [-1,1])add(gold,v.x+a*4.65,h+.14,v.z+b*4.65,.44,.21,.44)
    add(gold,v.x+a*4.65,h+.087,v.z,.15,.04,8.7)
    add(gold,v.x,h+.087,v.z+a*4.65,8.7,.04,.15)
   }
   add(white,v.x,h+.086,v.z,2.3,.04,.58)
  }
 }
 const atlas=new T.CanvasTexture(art);atlas.colorSpace=T.SRGBColorSpace;atlas.anisotropy=4
 const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(tris)
 scene.add(new T.Mesh(geo,new T.MeshBasicMaterial({map:atlas,side:T.DoubleSide})))
 for(const d of w.decks){
  const offset=d.w+.12
  for(const a of [-1,1])add(gold,d.x+offset,d.base+(d.h-d.base)/2,d.z+a*.55,.13,d.h-d.base,.13)
  for(let y=d.base+.31;y<d.h;y+=.6)add(white,d.x+offset,y,d.z,.13,.08,1.1)
  if(d.k==='crane'){
   const z=d.z
   for(let a of [-1,1]){
    add(white,d.x-6,d.h+4.06,z+a*.97,29,.16,.17)
    for(let j=0;j<15;j++)add(red,d.x-19+j*1.87,d.h+3.36,z+a*.97,.17,2.34,.16,j%2?.94:-.94)
   }
   add(ink,d.x+6,d.h+3,z,4,2.42,3.65)
   add(white,d.x+6,d.h+4.24,z,4.17,.2,3.8)
   add(0x497583,d.x+6,d.h+3.23,z+1.86,3.52,1.18,.12)
   add(gold,d.x-19,d.h-10.15,z,.89,1.15,.92)
  }
 }
}
function plume(){
 const c=document.createElement('canvas');c.width=c.height=96
 const x=c.getContext('2d'),gr=x.createRadialGradient(48,48,0,48,48,48)
 if(gr){gr.addColorStop(0,'#fff');gr.addColorStop(.38,'rgba(255,255,255,.62)');gr.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=gr;x.fillRect(0,0,96,96)}
 return new T.CanvasTexture(c)
}
function signals(scene){
 const root=group(scene),crate=group(root),chute=wing(root,true)
 box(crate,ink,0,.69,0,2.5,1.38,1.92)
 for(let i of [-1,1]){
  box(crate,gold,i*.82,.74,0,.35,1.5,2.01)
  box(crate,white,0,1,i*.967,.87,.14,.05)
  box(crate,white,0,.93,i*.967,.14,.67,.05)
  box(crate,steel,0,.19,i*.968,2.63,.22,.14)
 }
 batch(crate)
 const tex=plume()
 const sprite=(parent,color,blending=T.NormalBlending)=>{
  const m=new T.Sprite(new T.SpriteMaterial({color,map:tex,transparent:true,depthWrite:false,blending}));parent.add(m);return m
 }
 const smoke=Array.from({length:15},(_,i)=>sprite(root,i%3?0xf89525:0xf66d22))
 const flare=sprite(root,0xffb24e,T.AdditiveBlending)
 const flash=Array.from({length:6},()=>sprite(scene,0xffac52,T.AdditiveBlending))
 const embers=Array.from({length:16},(_,i)=>sprite(scene,i<9?0xff7313:0x393847,i<9?T.AdditiveBlending:T.NormalBlending))
 let hit,clock=0
 return {blast(e){hit=e;clock=1.76},
  draw(g,p,dt){
   root.visible=!!g.cache
   const t=g.time
   if(root.visible){
    const {x,y,z,at}=g.cache
    root.position.set(x,y,z);const dy=Math.max(0,(at-t)*7)
    crate.position.y=dy;chute.position.y=dy+.38;chute.visible=dy>0
    chute.rotation.z=Math.sin(t*1.8)*.09
    flare.position.set(0,dy+1.45,0);flare.scale.setScalar(3.4+Math.sin(t*9))
    smoke.forEach((m,i)=>{
     const k=(i/15+t*.16)%1
     m.position.set(k*7+Math.sin(t*2+i)*k*1.5,k*24+1,Math.cos(t+i*5)*k*3)
     m.scale.setScalar(2.6+k*9);m.material.opacity=(1-k)*.84
    })
   }
   let j=0
   for(const a of g.players)if(a!==p&&!a.dead&&a.shot>.05&&j<flash.length&&dist(a,p)<210){
    const m=flash[j++];m.visible=true;m.scale.setScalar(1.6)
    m.position.set(a.x+Math.sin(a.yaw),a.y+(a.low?.95:1.47),a.z-Math.cos(a.yaw))
   }
   while(j<flash.length)flash[j++].visible=false
   clock-=dt
   embers.forEach((m,i)=>{
    m.visible=clock>0;if(!m.visible)return
    const u=1-clock/1.76,d=(i%5+2)*Math.sqrt(u)
    m.position.set(hit.x+Math.sin(2.4*i)*d,hit.y+u*(i%4+3)*1.55,hit.z+Math.cos(2.4*i)*d)
    m.scale.setScalar(3+u*10);m.material.opacity=i<9?Math.max(0,1-u*1.7):Math.sin(u*Math.PI)*.55
   })
  }
 }
}
return {district,signals}})();

mods["scene.js"]=(()=>{
const {district,signals}=mods["basin.js"];
const {shadeAtlas,buildings,wing,boulder}=mods["winter.js"];
const {T,transport,weapon,handle,equipment,group,box,bar,orb,batch}=mods["gear.js"];
const {operators}=mods["operators.js"];
const {terrain,dist,roads,sites,trace,clamp}=mods["world.mjs"];
const {eye}=mods["match.mjs"];
const V=T.Vector3
const loader=new T.TextureLoader()
function texture(name,n=1){
 const t=loader.load('../whiteout/'+name+'.webp')
 t.anisotropy=4;t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(n,n)
 return t
}
function landscape(s,w){
 const shadeGround=shadeAtlas(w)
 const sky=texture('range');sky.wrapS=T.MirroredRepeatWrapping;sky.repeat.x=2;sky.wrapT=T.ClampToEdgeWrapping
 let dome=new T.Mesh(new T.SphereGeometry(1100,72,48),new T.MeshBasicMaterial({side:T.BackSide,map:sky,fog:false}))
 const uv=dome.geometry.attributes.uv
 for(let i=0;i<uv.count;i++)uv.setY(i,.34+.66*Math.tanh((uv.getY(i)-.5)*4.38))
 s.add(dome)
 const grid=new T.PlaneGeometry(1056,1056,352,352).rotateX(-Math.PI/2)
 const pos=grid.attributes.position,colors=[],c=new T.Color(),stoneTint=new T.Color(0x4c5a69)
 // Break up the skyline outside the playable boundary, leaving collision terrain intact.
 const rim=(x,z)=>{
  const d=Math.max(Math.abs(x),Math.abs(z))-410
  if(d<=0)return terrain(x,z)
  const k=clamp(d/42,0,1)
  const strata=Math.sin(x*.038+z*.056)+.6*Math.cos(z*.081-x*.1)+.36*Math.sin(x*.19+z*.21)
  const peak=1-Math.abs(Math.sin(x*.045-z*.033+strata*.36))
  const scree=3*Math.sin(x*.52+z*.66)+1.9*Math.cos(x*2-z*7)
  return terrain(x,z)*(1-k)+k*(17+.2*d+13*strata+28*peak*peak+scree)
 }
 for(let i=0;i<pos.count;i++){
  const x=pos.getX(i),z=pos.getZ(i),y=rim(x,z)
  pos.setY(i,y)
  const ridge=Math.abs(rim(x+1,z)-rim(x-1,z))+Math.abs(rim(x,z+1)-rim(x,z-1))
  let shade=1.16+.055*Math.sin(x*.088+z*.07)+.04*Math.sin(z*.14)
  c.set(0xeaf1ff).lerp(stoneTint,clamp((ridge-1.32)*.34,0,.83)).multiplyScalar(shade).toArray(colors,i*3)
 }
 grid.setAttribute('color',new T.Float32BufferAttribute(colors,3));grid.computeVertexNormals()
 const powder=texture('snow',151)
 const snowMat=shadeGround(new T.MeshPhongMaterial({map:powder,bumpMap:powder,bumpScale:.105,shininess:32,specular:0x354656,vertexColors:true}))
 // Keep off-camera snowfields out of the GPU's vertex workload.
 const index=grid.index.array
 for(let j=0;j<4;j++)for(let i=0;i<4;i++){
  const tile=new T.BufferGeometry(),triangles=new Uint32Array(88*88*6)
  for(let [key,attr] of Object.entries(grid.attributes))tile.setAttribute(key,attr)
  for(let k=0;k<88;k++){
   const start=((j*88+k)*352+i*88)*6
   triangles.set(index.subarray(start,start+88*6),k*88*6)
  }
  tile.setIndex(new T.BufferAttribute(triangles,1))
  tile.boundingSphere=new T.Sphere(new V((i-1.5)*264,40,(j-1.5)*264),207)
  const ground=new T.Mesh(tile,snowMat)
  ground.name='snowfield';s.add(ground)
 }
 const roadTex=texture('snow')
 for(const [a,b] of roads){
  const y=[],idx=[],n=Math.ceil(dist(a,b)/2),ang=Math.atan2(b.z-a.z,b.x-a.x)
  for(let k=0;k<=n;k++){
   for(let f of [-4.4,-3.8,-2,-1,1,2,3.8,4.4]){
    const x=a.x+(b.x-a.x)*k/n+f*Math.sin(ang),z=a.z+(b.z-a.z)*k/n-f*Math.cos(ang)
    const j=y.length/3
    if(k&&f!==-4.4)idx.push(j-9,j-8,j,j-9,j,j-1)
    y.push(x,terrain(x,z)+.13,z)
   }
  }
  const g=new T.BufferGeometry(),col=[],uv=[]
  for(let i=0;i<y.length/3;i++)uv.push(i%8/7,Math.floor(i/8)/4),c.set([0xf5faff,0xb7c7d2,0x6b8498,0xa2b6c4,0xa2b6c4,0x6b8498,0xb7c7d2,0xf5faff][i%8]).toArray(col,i*3)
  g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setAttribute('position',new T.Float32BufferAttribute(y,3));g.setAttribute('color',new T.Float32BufferAttribute(col,3));g.setIndex(idx);g.computeVertexNormals()
  s.add(new T.Mesh(g,shadeGround(new T.MeshLambertMaterial({side:T.DoubleSide,map:roadTex,vertexColors:true}))))
 }
 const trees=[],tu=[],ti=[],tc=[]
 for(let {x,y,z,size:h} of w.trees){
  const start=x%2>1?.5:0
  for(let k=0;k<2;k++){
   const a=x+k*1.57,u=.24*h*Math.cos(a),v=.24*h*Math.sin(a),n=trees.length/3
   trees.push(x-u,y-.4,z-v,x+u,y-.4,z+v,x+u,y+h,z+v,x-u,y+h,z-v);ti.push(n,n+1,n+2,n,n+2,n+3)
   tu.push(start+.003,0,start+.497,0,start+.497,1,start+.003,1)
   tc.push(.46,.54,.63,.46,.54,.63,1,1,1,1,1,1)
  }
 }
 const pine=new T.BufferGeometry()
 for(const [key,arr,count] of [['position',trees,3],['uv',tu,2],['color',tc,3]])pine.setAttribute(key,new T.Float32BufferAttribute(arr,count))
 pine.setIndex(ti)
 s.add(new T.Mesh(pine,new T.MeshBasicMaterial({map:texture('fir'),vertexColors:true,side:T.DoubleSide,alphaTest:.44})))
 const pieces=[],rocks=[],ice=sites[7],plate=new T.Mesh(new T.CircleGeometry(80,72),shadeGround(new T.MeshPhongMaterial({color:0x75a7bd,shininess:62,bumpMap:texture('snow',16),bumpScale:.15})))
 plate.rotation.x=-Math.PI/2;plate.position.set(ice.x,.04,ice.z);s.add(plate)
 const add=(color,x,y,z,w,h,d,r=0)=>pieces.push({color,x,y,z,w,h,d,r})
 buildings(w,add);district(s,w,add)
 const ink=0x253744,orange=0xe77537,white=0xf0f6ff
 for(let o of w.blocks){
  const {x,z,base:y,k,h,tone:i}=o,b=o.w*2,d=o.d*2,l=h-y
  const base=(c)=>add(c,x,y+l/2,z,b,l,d)
  if(k==='tree'||k==='platform')continue
  if(k==='rock'||k==='ice'||k==='dome'){rocks.push(o);continue}
  if(k==='mast'||k==='crane'||k==='lift'){
   for(let a of [-1,1])for(let f of [-1,1])add(ink,x+a*b*.39,y+l/2,z+f*d*.39,.38,l,.38)
   for(let j=0;j<l;j+=3)add(j%2?white:orange,x,y+j,z,b,.34,d)
   for(let j=1;j<l-2;j+=3)for(let side of [-1,1]){
    const cross=b*.78
    add(0x667e8c,x,y+j+1,z+side*d*.39,.16,Math.hypot(3,cross),.16,Math.atan(cross/3)*(j%2?1:-1))
   }
   const width=k==='lift'?7:9
   add(orange,x,h,z,width,1.3,5)
   add(white,x,h+.68,z,width+.15,.14,5.1)
   for(let side of [-1,1]){
    add(ink,x,h+1.57,z+side*2.45,width,.1,.12)
    for(let j=-2;j<=2;j++)add(ink,x+j*width*.245,h+1.12,z+side*2.45,.09,1,.1)
   }
   add(0xff6022,x,h+2,z,.38,.5,.38)
   if(k==='crane'){add(orange,x-6,h+2,z,29,1.45,2);add(ink,x-19,h-4,z,.13,12,.13)}
   if(k==='mast')add(white,x,h+3,z,.32,6,.32)
   continue
  }
  if(k==='roof'){
   for(const f of [-1,1]){
    const bottom=terrain(x,z)
    add(0x93a4a7,x+f*6.28,bottom+(h-bottom)/2,z-2.3,.17,h-bottom,.17)
    add(orange,x+f*6.28,bottom+(h-bottom)/2,z-1.16,.17,h-bottom,.17)
    for(let k=bottom+.29;k<h;k+=.43)add(0x96b1ba,x+f*6.28,k,z-1.72,.14,.066,1.25)
    for(let end of [-1,1])add(0xdba94e,x+f*2.27,bottom+2.13,z+end*5.26,.29,.17,.13)
   }
   base(white);add(ink,x,h-.33,z,b+.1,.26,d+.1);add(ink,x-4,h+.65,z+2,1,1.3,1)
   for(let j=0;j<3;j++)add(0x9eb3c3,x-4,h+.42+j*.31,z+2,1.05,.1,1.05)
   continue
  }
  if(k==='wall'){
   base([0x786156,0x4c6877,0x963f31,0x344854][i%4])
   if(l>3&&b<1){
    for(let v of [-1,1])add(ink,x,y+l/2,z+v*(d/2-.13),b+.21,l,.28)
    for(let j=.4;j<l;j+=.53)add(0x354655,x,y+j,z,b+.03,.046,d)
   }
   if(b>10)add(orange,x,y+.23,z,b,.25,d+.14)
   continue
  }
  if(k==='glass'){base(0x244052);for(let j=-2;j<=2;j++)add(0x81969e,x,y+.72,z,.09,1.45,.51,0),pieces.at(-1).x+=j*1.05;continue}
  if(k==='cargo'||k==='case'){
   if(k==='case'){
    for(let face of [-1,1]){
     add(ink,x,y+.18,z+face*d*.5,b,.14,.1)
     add(ink,x,h-.2,z+face*d*.5,b,.16,.12)
     for(let r of [-1,1]){
      add(0x92a2a6,x+r*b*.34,h-.23,z+face*d*.5,.21,.32,.145)
      add(0xd29a47,x+r*b*.39,y+.57,z+face*d*.5,.28,.078,.13)
     }
    }
   }
   base(k==='case'?0x60766d:[0x974328,0x356170,0x495053][i])
   for(let a=-b/2+.12;a<b/2;a+=k==='case'?1.24:.46)add(ink,x+a,y+l/2,z,.07,l,d+.11)
  }else{
   base(k==='hangar'?0x566873:0x737f85)
   if(k==='hangar'){
    add(ink,x,y+3.5,z+d/2,15,7,.18)
    for(let j=0;j<15;j++)add(0x435561,x,y+.24+j*.45,z+d/2+.12,14.3,.39,.09)
    for(let i=-4;i<=4;i++)add(0xffc77a,x+i*1.84,y+7.83,z+d/2+.11,1.47,.79,.16)
    for(let sign of [-1,1])for(let i=-4;i<=4;i++)add(ink,x+sign*b/2,y+4.5,z+i*3.54,.35,9,.26)
   }
   if(k==='barrier')for(let a=-2;a<=2;a++)add(orange,x+a,y+.58,z,.42,.8,d+.04,.34)
  }
  add(white,x,h,z,b+.08,.14,d+.08)
 }
 for(let site of sites)for(let a of [-1,1]){
  let x=site.x+5*a,z=site.z+29
  add(ink,x,site.h+1.45,z,.15,2.9,.15);add(orange,x,site.h+2.67,z,.21,.43,.21)
 }
 const dummy=new T.Object3D()
 function instances(geo,material,items){
  const cells=new Map()
  for(const part of items){
   const id=Math.round(part.x/216)*12+Math.round(part.z/216)
   if(!cells.has(id))cells.set(id,[])
   cells.get(id).push(part)
  }
  for(const parts of cells.values()){
  const mesh=new T.InstancedMesh(geo,material,parts.length)
  parts.forEach(({x,y,z,w,h,d,r,color},i)=>{
   dummy.position.set(x,y,z);dummy.scale.set(w,h,d);dummy.rotation.z=r||0;dummy.updateMatrix()
   mesh.setMatrixAt(i,dummy.matrix);mesh.setColorAt(i,c.set(color))
  })
  s.add(mesh)
  }
 }
 const paint=texture('metal');paint.colorSpace=T.NoColorSpace
 instances(new T.BoxGeometry(),new T.MeshLambertMaterial({map:paint}),pieces)
 const stone=texture('stone')
 instances(boulder(),new T.MeshLambertMaterial({map:stone,vertexColors:true}),rocks.filter(o=>o.k==='rock').map(o=>({...o,y:o.base,h:o.h-o.base,color:0xe8f1ff})))
 instances(new T.IcosahedronGeometry(1,2),new T.MeshPhongMaterial({map:paint,shininess:55}),rocks.filter(o=>o.k!=='rock').map(o=>({...o,y:o.base,h:o.h-o.base,color:o.k==='ice'?0x92eaff:white})))
 return dome
}
function renderer(canvas){
 const r=new T.WebGLRenderer({canvas,antialias:true,powerPreference:'high-performance'})
 const cam=new T.PerspectiveCamera(70,1,.06,1400),lens=new T.PerspectiveCamera(64,1,.02,5)
 r.autoClear=false
 let effects,scene,hands,sky,wall,actors,vehicles,loot,snow,guns,fx,shadows,makeActor,level
 const metal=texture('metal');metal.colorSpace=T.NoColorSpace
 function init(g){
  for(const world of [scene,hands])world?.traverse(m=>{if(m.isMesh||m.isPoints||m.isLine||m.isSprite){m.geometry.dispose();m.material.map?.dispose();m.material.userData.atlas?.dispose();m.material.bumpMap?.dispose();m.material.dispose();if(m.isInstancedMesh)m.dispose()}})
  scene=new T.Scene();hands=new T.Scene();scene.background=new T.Color(0xc6dce8)
  scene.fog=new T.FogExp2(0xc4d9ec,.0038)
  for(const world of [scene,hands]){
   world.add(new T.HemisphereLight(0xe2efff,0x8ba0bb,1.56))
   const sun=new T.DirectionalLight(0xffe2c1,2.84);sun.position.set(-278,226,-117);world.add(sun)
  }
  sky=landscape(scene,g.w);effects=signals(scene)
  wall=new T.Mesh(new T.CylinderGeometry(1,1,268,160,1,true),new T.ShaderMaterial({
   transparent:true,depthWrite:false,side:T.DoubleSide,uniforms:{time:{value:0}},
   vertexShader:'varying vec3 p;void main(){vec4 v=modelMatrix*vec4(position,1.);p=v.xyz;gl_Position=projectionMatrix*viewMatrix*v;}',
   fragmentShader:`uniform float time;varying vec3 p;void main(){
    float wind=sin(.46*p.x+p.z*.13+time*3.+.02*p.y)+cos(p.z*.76-p.x*.08+time*2.2+p.y*.065);
    float f=clamp(1.-p.y/157.,0.,1.);
    gl_FragColor=vec4(mix(vec3(.13,.58,.87),vec3(.9,1.,1.),wind*.23+.56),(.68+.15*wind)*f);
   }`
  }));scene.add(wall)
  makeActor=operators(metal)
  actors=g.players.map(o=>{const body=makeActor(g.cfg.coop&&!o.bot);scene.add(body)
   const chute=wing(scene,o.bot)
   return {body,chute}
  })
  const proto={}
  vehicles=g.rides.map(v=>{
   if(!proto[v.type])proto[v.type]=transport(new T.Group(),v.type)
   const car=proto[v.type].clone()
   car.traverse(o=>{if(o.material?.vertexColors)equipment(o.material,metal,{value:.018})})
   scene.add(car);return car
  })
  loot=g.w.loot.map(o=>{
   let crate=group(scene,o.x,o.y,o.z)
   box(crate,0x177971,0,.43,0,1.8,.86,1.14)
   for(let f of [-1,1])box(crate,0xa2ffe1,f*.57,.47,0,.14,.95,1.2)
   box(crate,0x1b343f,0,.74,0,1.89,.23,1.24)
   for(let side of [-1,1]){
    box(crate,0xd7ffff,0,.36,side*.58,.115,.41,.04)
    box(crate,0xd7ffff,0,.36,side*.58,.42,.114,.04)
    for(let j of [-1,1])box(crate,0x1d2c3d,j*.8,.4,side*.565,.14,.86,.16)
   }
   batch(crate)
   const contact=new T.Mesh(new T.PlaneGeometry(2.25,1.66),new T.MeshBasicMaterial({color:0x283a47,transparent:true,opacity:.38,depthWrite:false}))
   contact.rotation.x=-Math.PI/2;contact.position.set(.19,.071,.16);crate.add(contact)
   const beacon=new T.Mesh(new T.CylinderGeometry(.11,.11,6),new T.MeshBasicMaterial({color:0x73ffff,transparent:true,opacity:.53}))
   beacon.position.y=3.97;crate.add(beacon);return crate
  })
  const shadow=new T.CircleGeometry(1,24).rotateX(-Math.PI/2)
  const opacity=new Float32Array(shadow.attributes.position.count*4)
  opacity.set([.05,.12,.24,.64])
  shadow.setAttribute('color',new T.BufferAttribute(opacity,4))
  shadows=g.players.concat(g.rides).map(()=>{let m=new T.Mesh(shadow,new T.MeshBasicMaterial({transparent:true,vertexColors:true,depthWrite:false}));scene.add(m);return m})
  guns=[0,1,2].map(k=>{const m=weapon(hands,k);m.traverse(o=>{if(o.material?.vertexColors)equipment(o.material,metal,{value:k===1?.43:0})});return m})
  fx=[]
  const data=new T.BufferGeometry()
  data.setAttribute('position',new T.BufferAttribute(Float32Array.from({length:2700},()=>Math.random()*48-24),3))
  snow=new T.Points(data,new T.PointsMaterial({size:.062,color:0xffffff,opacity:.81,transparent:true,depthWrite:false}));scene.add(snow)
 }
 function burst(e){
  if(e.k==='shot'){
   const a=new V(e.sx,e.sy,e.sz),b=new V(e.x,e.y,e.z)
   const m=new T.Line(new T.BufferGeometry().setFromPoints([a,b]),new T.LineBasicMaterial({color:0xffd28c,transparent:true,blending:T.AdditiveBlending}))
   scene.add(m);fx.push({m,t:.13,a,b})
   if(a.distanceTo(b)<185){
    const sparks=new T.BufferGeometry(),pts=[]
    for(let j=0;j<13;j++)pts.push(Math.sin(4*j)*.48,.18+Math.random()*.78,Math.cos(j*7)*.48)
    sparks.setAttribute('position',new T.Float32BufferAttribute(pts,3))
    const hit=new T.Points(sparks,new T.PointsMaterial({color:e.y-terrain(e.x,e.z)<.55?0xffffff:0xffb661,size:.1,transparent:true,depthWrite:false}))
    hit.position.copy(b);scene.add(hit);fx.push({m:hit,t:.31})
   }
  }
  if(e.k==='blast'){
   effects.blast(e)
   let m=new T.Mesh(new T.IcosahedronGeometry(1,2),new T.MeshBasicMaterial({color:0xff8822,transparent:true}))
   m.position.set(e.x,e.y,e.z);scene.add(m);fx.push({m,t:.46})
  }
 }
 function resize(quality){
  level=quality
  const surface=scene?.getObjectByName('snowfield')?.material
  if(surface&&!!surface.bumpMap!==!!quality){
   surface.bumpMap=quality?surface.map:null;surface.needsUpdate=true
  }
  r.setPixelRatio(Math.min(devicePixelRatio,Math.sqrt([780000,2100000,3500000][quality]/(innerWidth*innerHeight))))
  r.setSize(innerWidth,innerHeight,false);lens.aspect=cam.aspect=innerWidth/innerHeight;lens.updateProjectionMatrix()
 }
 function draw(g,p,c,dt,third){
  const t=g.time,ride=g.rides[p.ride],aim=c.aim&&!p.drop&&!p.down,scope=aim&&!ride&&p.gun===1
  effects.draw(g,p,dt)
  const yaw=c.yaw,pitch=c.pitch+(p.shot||0)*(scope?.025:p.gun===1?.12:.06)
  cam.fov=scope?13:aim?43:p.drop?79:ride?78:72;cam.updateProjectionMatrix()
  const outside=dist(p,g.ring)>g.ring.r
  scene.fog.density=outside?.042:scope?.00185:p.drop?.00265:.00305
  cam.rotation.set(pitch-(p.drop?.43:0),-yaw,p.down?.28:p.drop?.033*Math.sin(t*1.52):0,'YXZ')
  cam.position.set(p.x,eye(p)+(ride?.type==='tank'?.7:0),p.z)
  const follow=(!aim&&(third||ride||p.drop||p.down))
  if(follow){
   const reach=ride?11:p.drop?8:4.6
   const off=new V(ride||p.drop?0:.72,ride?3.3:1.25,reach).applyQuaternion(cam.quaternion)
   const d=off.length();off.normalize()
   cam.position.addScaledVector(off,Math.max(.1,trace(g.w,...cam.position.toArray(),...off.toArray(),d)-.25))
   cam.position.y=Math.max(terrain(cam.position.x,cam.position.z)+.7,cam.position.y)
   cam.rotateX(p.drop?-.12:ride?-.045:-.021)
  }
  sky.position.copy(cam.position);sky.visible=!outside
  wall.position.set(g.ring.x,55,g.ring.z);wall.scale.set(g.ring.r,1,g.ring.r);wall.material.uniforms.time.value=t
  const pos=snow.geometry.attributes.position
  for(let i=0;i<pos.count;i++){let y=pos.getY(i)-dt*(outside?13:3);pos.setY(i,y< -24?24:y)}
  pos.needsUpdate=true;snow.position.copy(cam.position)
  snow.rotation.y=t*(outside?.34:.04);snow.material.size=outside?.19:.056
  function shade(o,i,size,show){
   let m=shadows[i];m.visible=!!show
   if(show){m.position.set(o.x,o.y+.095,o.z);m.scale.set(size,1,size*1.26)}
  }
  actors.forEach(({body,chute},j)=>{
   let v=g.players[j],d=dist(v,p)
   const visible=(v!==p||follow)&&(!v.dead||t-v.fell<4)&&v.ride<0&&d<370
   body.visible=!!visible;chute.visible=!!(visible&&v.drop)
   if(chute.visible){chute.position.set(v.x,v.y,v.z);chute.rotation.set(.055*Math.sin(t*1.8),-v.yaw,.063*Math.sin(t*1.6+v.i),'YXZ')}
   if(visible)body.pose(v,d<(scope?260:[45,82,114][level]),t)
   shade(v,j,1.08,visible&&!v.drop)
  })
  vehicles.forEach((m,i)=>{
   let v=g.rides[i]
   m.visible=!!(v.hp&&(v!==ride||follow)&&dist(p,v)<370)
   if(m.visible){
    m.position.set(v.x,v.y,v.z);m.rotation.y=-v.yaw
    if(v.type==='heli'){m.children[1].rotation.y=t*(v.driver>=0?26:.24);m.children[2].rotation.x=t*23}
   }
   shade(v,actors.length+i,v.type==='sled'?1.03:2.34,m.visible&&v.y<terrain(v.x,v.z)+2)
  })
  loot.forEach((m,i)=>m.visible=g.boxes[i]&&dist(p,m.position)<180)
  fx=fx.filter(f=>{
   f.t-=dt
   if(f.t<0){scene.remove(f.m);f.m.geometry.dispose();f.m.material.dispose();return false}
   f.m.material.opacity=Math.min(1,f.t*8)
   if(f.a){
    const frac=1-f.t/.13
    const a=f.a.clone().lerp(f.b,Math.max(.02,frac-.21)),b=f.a.clone().lerp(f.b,Math.min(1,frac+.14))
    const pos=f.m.geometry.attributes.position;pos.setXYZ(0,a.x,a.y,a.z);pos.setXYZ(1,b.x,b.y,b.z);pos.needsUpdate=true
   }
   if(f.m.isPoints)f.m.scale.setScalar((.31-f.t)*4)
   if(f.m.isMesh){f.m.scale.setScalar(.4+(.46-f.t)*9);f.m.material.opacity=f.t*.9}
   return true
  })
  for(let j=0;j<3;j++){
   let m=guns[j];m.visible=!follow&&!ride&&!scope&&p.gun===j
   if(!m.visible)continue
   handle(m,j,p,dt,false)
   const reload=Math.sin(Math.PI*p.reload/[2,2.7,1.6][j])
   m.position.set(aim?0:.243+.014*Math.sin(p.walk),aim?-.174:(j===1?-.34:-.286)+.008*Math.cos(p.walk*2)-.19*reload,(aim?-.33:j===1?-.52:-.411)+p.shot*.39)
   m.rotation.set((aim?0:.056)+p.shot*.36-reload*.26,aim?0:.141+.24*reload,.018-reload*.93)
  }
  r.clear();r.render(scene,cam);r.clearDepth();r.render(hands,lens)
  const panel=document.getElementById?.('labels')
  if(panel&&panel.children){
   let n=0
   const pin=(o,y,str,gold)=>{
    const v=new V(o.x,y,o.z).project(cam)
    if(v.z>1||v.z<0||Math.abs(v.x)>.9||Math.abs(v.y)>.78)return
    let el=panel.children[n++]
    if(!el){el=document.createElement('div');panel.append(el)}
    el.hidden=false;el.className=gold?'gold':''
    el.style.left=(v.x*50+50)+'%';el.style.top=(50-v.y*50)+'%'
    const text=str+' · '+Math.round(dist(p,o))+' m'
    if(el.textContent!==text)el.textContent=text
   }
   for(const a of g.players)if(!a.dead&&a.i!==p.i&&a.team===p.team)pin(a,a.y+2.6,a.down?'✚ RESCUE':a.name,!!a.down)
   const mark=g.marks.find(o=>o.team===p.team)
   if(mark)pin(mark,terrain(mark.x,mark.z)+3,'⚑',true)
   if(g.cache&&!scope)pin(g.cache,g.cache.y+3+Math.max(0,(g.cache.at-t)*7),'ELITE',true)
   for(;n<panel.children.length;n++)panel.children[n].hidden=true
  }
 }
 return {init,resize,draw,burst}
}

return {renderer}})();

mods["hud.js"]=(()=>{
const {terrain,dist,sites,roads,clamp}=mods["world.mjs"];
const {guns,action,types,names,grace}=mods["match.mjs"];
const $=id=>document.getElementById(id)
const atlas=document.createElement('canvas')
atlas.width=atlas.height=800
function baseMap(w){
 const x=atlas.getContext('2d')
 x.setTransform(1,0,0,1,400,400)
 for(let i=-400;i<400;i+=4)for(let j=-400;j<400;j+=4){
  const h=terrain(i,j),diff=terrain(i+3,j+2)-h,c=clamp(Math.floor(18+1.45*h+diff*9+(h%9<.65?10:0)),8,165)
  x.fillStyle='rgb('+c+','+(c+22)+','+(c+33)+')';x.fillRect(i,j,4,4)
 }
 x.fillStyle='#296883';x.beginPath();x.arc(0,277,80,0,Math.PI*2);x.fill()
 x.strokeStyle='#86a7b1';x.lineWidth=4
 for(let [a,b] of roads){x.beginPath();x.moveTo(a.x,a.z);x.lineTo(b.x,b.z);x.stroke()}
 x.fillStyle='#112d32'
 for(let tree of w.trees)x.fillRect(tree.x-2,tree.z-2,4,4)
 x.fillStyle='#829eab'
 for(let b of w.blocks)if(b.k!=='tree')x.fillRect(b.x-b.w,b.z-b.d,b.w*2,b.d*2)
 x.lineWidth=1;x.strokeStyle='#ddf6ff21'
 for(let n=-400;n<=400;n+=100){x.strokeRect(n,-400,.1,800);x.strokeRect(-400,n,800,.1)}
}
function radar(g,p,big,mark){
 const canvas=$(big?'full':'mini'),n=canvas.width,x=canvas.getContext('2d'),scale=big?n/800:1.75
 x.setTransform(1,0,0,1,0,0);x.fillStyle='#0c1a27';x.fillRect(0,0,n,n)
 x.translate(n/2,n/2);x.scale(scale,scale);if(!big)x.translate(-p.x,-p.z)
 x.drawImage(atlas,-400,-400)
 const line=(o,c)=>{x.beginPath();x.arc(o.x,o.z,o.r,0,Math.PI*2);x.strokeStyle=c;x.lineWidth=2;x.stroke()}
 line(g.ring,'#74d7ff');x.rect(-500,-500,1000,1000);x.fillStyle='#549dde7d';x.fill('evenodd')
 x.setLineDash([5,3]);line(g.next,'#ffbc63');x.setLineDash([])
 x.textAlign='center';x.textBaseline='middle'
 const label=(o,str,c,size=14,y=0)=>{x.font='900 '+size+'px Arial';x.lineWidth=3;x.strokeStyle='#06131e';x.strokeText(str,o.x,o.z+y);x.fillStyle=c;x.fillText(str,o.x,o.z+y)}
 if(big)for(let o of sites)label(o,o.name.toUpperCase(),'#edf8ff',13,-50)
 for(let [i,o] of g.w.loot.entries())if(g.boxes[i])label(o,'+','#85ffd6',big?11:16)
 for(let v of g.rides)if(v.hp&&v.driver<0)label(v,big?v.type[0].toUpperCase():'◇','#ffcc77',big?13:18)
 for(let o of g.players)if(!o.dead&&o!==p){
  if(p.team===o.team)label(o,'◆','#91f8ff',15)
  else if(g.time-o.fired<1.3&&dist(p,o)<130)label(o,'●','#ff663a',13)
 }
 for(const o of g.w.decks)label(o,'△','#f4fbff',big?14:11)
 if(g.cache)label(g.cache,'⬢','#ffab36',big?26:20)
 for(const s of g.scans)if(s.team===p.team){
  line({...s,r:clamp((7-s.until+g.time)*130,0,155)},'#69efd9')
  for(const o of s.spots)label(o,'◆','#ff6656',16)
 }
 for(const o of g.players)if(o.team===p.team&&o.down)label(o,'✚','#ffb45e',24)
 if(mark)label(mark,'⚑','#ffb445',24)
 x.save();x.translate(p.x,p.z);x.rotate(p.yaw);x.fillStyle='#77efe4';x.strokeStyle='#051c2a';x.lineWidth=1.5;x.beginPath();x.moveTo(0,-10);x.lineTo(7,8);x.lineTo(0,4);x.lineTo(-7,8);x.closePath();x.fill();x.stroke();x.restore()
}
const directions=['N','NE','E','SE','S','SW','W','NW']
function way(p,o){
 const a=Math.atan2(o.x-p.x,p.z-o.z)-p.yaw
 return '↑↗→↘↓↙←↖'[(Math.round(a*4/Math.PI)%8+8)%8]+' '+Math.round(dist(p,o))+' m'
}
function hud(g,p,input,mark,watching,touch){
 const v=g.rides[p.ride],alive=g.players.filter(o=>!o.dead).length
 $('counts').textContent=alive+' ALIVE   /   '+p.kills+' KILLS'
 const t=Math.max(0,Math.ceil(g.until*g.cfg.seconds-g.time))
 const out=dist(p,g.ring)-g.ring.r
 $('storm').textContent=(out>0?'IN STORM':g.moving?'CLOSING':'STORM IN')+'  '+Math.floor(t/60)+':'+String(t%60).padStart(2,'0')+'  ·  '+Math.round(g.ring.r)+' m'
 $('storm').style.color=out>0?'#ff916d':'white'
 $('heading').textContent=directions[(Math.round(p.yaw*4/Math.PI)%8+8)%8]+'   '+Math.round((p.yaw*180/Math.PI%360+360)%360)+'°'
 const rescue=g.players.find(o=>o.team===p.team&&o!==p&&o.down)
 const ally=g.players.filter(o=>o.team===p.team&&!o.dead&&o!==p).sort((a,b)=>dist(a,p)-dist(b,p))[0]
 const cache=g.cache
 const scan=g.scans.find(o=>o.team===p.team)
 const wayHome=out>0?'Safety '+way(p,g.ring):dist(p,g.next)>g.next.r?'Next circle '+way(p,g.next):''
 const contact=scan?.spots.slice().sort((a,b)=>dist(a,p)-dist(b,p))[0]
 $('guide').textContent=watching?'Watching '+p.name:p.down?(p.rescue?'Rescue '+Math.floor(p.rescue*40)+'%':(p.reserve&&g.time<g.cfg.seconds*.6?'Redeploy':'Bleed out')+' · '+Math.max(0,Math.ceil(p.down-g.time))+'s'):(out>0||g.moving?wayHome:'')|| (rescue?(rescue.rescue?'Reviving '+rescue.name+' · '+Math.floor(rescue.rescue*40)+'%':'Rescue '+rescue.name+' '+way(p,rescue)):p.drop?'Steer · '+Math.max(0,Math.ceil(p.y-terrain(p.x,p.z)))+' m':mark?'Squad mark '+way(p,mark):contact?'Last contact '+way(p,contact):cache?'Elite cache '+way(p,cache):wayHome)
 $('buddy').textContent=ally?(ally.down?'✚ ':'◆ ')+ally.name+' '+way(p,ally):''
 $('buddy').hidden=!ally
 $('scan').hidden=watching||!!p.down
 $('scan').disabled=p.scan>g.time
 $('scan').textContent=(touch?'':'Q  ')+(p.scan>g.time?'Scan '+Math.ceil(p.scan-g.time)+'s':'Scan')
 $('returnLife').textContent=p.reserve&&g.time<g.cfg.seconds*.6?'↻  1 RETURN':''
 const protectedFor=Math.ceil(grace(g)-g.time)
 $('safe').textContent=p.guard>g.time?'Protected · '+Math.ceil(p.guard-g.time)+'s':!watching&&protectedFor>0?'Bot protection · '+protectedFor+'s':''
 $('frost').style.opacity=out>0?.92:0
 $('hurt').style.opacity=Math.min(1,p.hit*3.5)
 $('health').textContent=Math.ceil(p.hp)+' HP  /  '+p.shield+' ARMOR'
 $('life').style.width=p.hp/1.25+'%';$('armor').style.width=Math.min(100,p.shield*2)+'%'
 $('engine').textContent=v?types[v.type]+' · '+v.hp+' HP':''
 $('kit').textContent=v?(v.type==='tank'?'Cannon':v.type==='heli'?'Minigun':guns[p.gun].name):p.reload?'Loading…':guns[p.gun].name+'  /  '+p.ammo[p.gun]+' · '+guns[p.gun].cap
 $('scope').hidden=!!p.down||watching||!input.aim||v||p.gun!==1||p.drop
 $('cross').hidden=!!p.down||watching||!$('scope').hidden||p.drop
 let u=action(g,p)
 $('use').hidden=!u||watching
 if(u)$('use').textContent=(touch?'':'E  ')+u.label
 $('keys').hidden=touch||watching
 $('pad').hidden=$('touch').hidden=!touch||watching||!!p.down
 $('place').textContent=sites.reduce((a,b)=>dist(a,p)<dist(b,p)?a:b).name
 $('feed').textContent=g.events.filter(o=>o.k==='out'&&g.time-o.t<5).slice(-2).map(o=>(o.storm?'Storm':g.players[o.i].name)+'  ›  '+g.players[o.v].name).join('   /   ')
 radar(g,p,false,mark)
 if(!$('map').hidden)radar(g,p,true,mark)
}

return {$,atlas,baseMap,hud}})();

mods["landing.js"]=(()=>{
const {sites,field}=mods["world.mjs"];
const {$,baseMap,atlas}=mods["hud.js"];
const info=[
 ['Port cranes','Climb a crane above the cargo lanes. A helicopter waits beside the road.'],
 ['Mountain village','Hold the highest village. Climb the radio tower or take the tank downhill.'],
 ['Hangar district','Use the cargo lanes for cover or fly a helicopter into the next circle.'],
 ['Ski station','Scale the lift towers to scout the village. Ride downhill to Vault 09.'],
 ['Central crossroads','Four roads converge here. Scout from the roof, then grab the tank.'],
 ['Radar station','Two radomes, a radio tower and a helicopter. Fly west toward Beacon Village.'],
 ['Spillway','Use the concrete dam for cover. Cross the southern road by tank.'],
 ['Frozen lake','Open ice and little cover. Race the snowmobile between ice shelves.'],
 ['Forest outpost','Loot the houses between the pines and fly out over the hills.'],
 ['Bunker complex','Bunkers and containers break up sightlines. Take a tank through the western pass.']
]
function planner(panel,options,confirm,cancel){
 baseMap(field())
 let zone=options.landing,recovery=options.recovery
 const dots=sites.map((o,i)=>'<button id="zone'+i+'" aria-label="'+o.name+'" style="left:'+(50+o.x/8)+'%;top:'+(50+o.z/8)+'%"><i></i><span>'+o.name+'</span></button>').join('')
 panel('Choose your drop','<div class="plan"><div class="relief"><canvas id="relief" width="800" height="800"></canvas>'+dots+'</div><div class="brief"><small id="feature"></small><h3 id="sector"></h3><p id="route"></p><div id="fleet"></div><button id="rules"></button><p id="ruleText"></p><button id="land" class="hot"></button><button id="cancelPlan">Back</button></div></div>',{cancelPlan:cancel,land:()=>{options.landing=zone;options.recovery=recovery;confirm()},rules:()=>{recovery=!recovery;show()}})
 $('relief').getContext('2d').drawImage(atlas,0,0)
 function show(){
  for(const o of sites)$('zone'+o.i).setAttribute('aria-pressed',String(o.i===zone))
  $('sector').textContent=sites[zone].name
  $('feature').textContent=String(zone+1).padStart(2,'0')+'   /   '+info[zone][0]
  $('route').textContent=info[zone][1]
  $('fleet').textContent=['Helicopter','Tank','Helicopter','Snowmobile','Tank','Helicopter','Tank','Snowmobile','Helicopter','Tank'][zone]+'   ·   '+sites[zone].h+' m elevation'
  $('rules').textContent=recovery?'Second chance   ✓':'One life'
  $('ruleText').textContent=(recovery?'One return before 60% of the round.':'No return flight.')+' In squads, stay close to a fallen friend to revive them.'
  $('land').textContent=options.online?'Confirm drop':'Deploy here'
 }
 for(const o of sites)$('zone'+o.i).onclick=()=>{zone=o.i;show()}
 show()
}
return {planner}})();

mods["main.js"]=(()=>{
const {planner}=mods["landing.js"];
const {sites}=mods["world.mjs"];
const plan={landing:0,recovery:true}
let planning=false,feedback,turnOff=0
const {clubUI}=mods["club-ui.js"];
const {prediction,packet,unpack}=mods["motion.mjs"];
const preview=prediction()
let ack=[],origin=null
const {room}=mods["net.js"];
const {clamp,dist}=mods["world.mjs"];
const {step,start,names}=mods["match.mjs"];
const {renderer}=mods["scene.js"];
const {$,baseMap,hud}=mods["hud.js"];
let g,view,me=0,online,solo=false,paused=false,players=new Set(),coop=true,over=false,watch=0,mark,wait=false
let sound,muted=false,third=false,touch=navigator.maxTouchPoints>0||matchMedia("(pointer:coarse)").matches,last=0,acc=0,next=0,mapAt=0,recent=0,toastTimer,wipe,inviteURL=''
let controls=[],input={},held=new Set(),pointers=new Map(),fire=new Set(),pad=null,seen=[],ping=0
const guide=`<p>Land in Kestrel Basin. Choose a drop zone. Second Chance gives you one return flight during the first 60% of a round. In squads stand within 4 m of a fallen friend for 2.5 seconds to revive. The last player or allied squad alive wins. You start with 50 armor. Bots hold fire against players for 45 seconds on Easy or 25 on Regular. Orange dashes mark the next circle. The blue wall damages you outside it.</p>
<p><strong>Map</strong> · M or tap the radar. Tap the map to share a waypoint for 60 seconds. Scan (Q) reveals nearby enemy positions for 7 seconds. Collect an amber drop for 100 armor and a fresh scan. Reach a tower or crane and use Ascend. Jump down to deploy a parachute. H helicopter, T tank, S sled, + health and armor. Red dots show nearby gunfire.</p>
<p><strong>Move</strong> · WASD or arrows, Shift sprint, Space jump, C crouch. Drag to look. E enters a vehicle, takes a supply or climbs a building. Walk off the edge to drop. Helicopters climb automatically. Exit in flight to parachute.</p>
<p><strong>Fight</strong> · Click or F to fire, right-click or Z to aim. G cycles weapons, R reloads. A Lynx headshot eliminates an exposed opponent. K changes view. P pauses solo play.</p>
<p><strong>Touch</strong> · Drag the stick or slide your thumb on the left to move. Drag on the right to look. Either Fire button shoots. Tap the weapon to switch, then Aim with the Lynx for a scope.</p>`
function button(id,label,hot=false){return '<button id="'+id+'"'+(hot?' class="hot"':'')+'>'+label+'</button>'}
function panel(title,body,actions={}){
 release();$('veil').hidden=false
 $('panel').innerHTML='<small>Whiteout &nbsp; / &nbsp; Last Stand</small><h2>'+title+'</h2>'+body
 $('panel').scrollTop=0
 for(let [id,fn] of Object.entries(actions))$(id).onclick=fn
}
function notice(msg){
 $('notice').textContent=msg;clearTimeout(toastTimer)
 toastTimer=setTimeout(()=>$('notice').textContent='',2900)
}
function audio(){
 try{sound??=new (window.AudioContext||window.webkitAudioContext)();sound.resume()}catch{}
}
function beep(f,end,duration,gain=.075,kind='sine'){
 if(!sound||muted)return
 const o=sound.createOscillator(),vol=sound.createGain(),t=sound.currentTime
 o.type=kind;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(end,t+duration)
 vol.gain.setValueAtTime(gain,t);vol.gain.exponentialRampToValueAtTime(.0001,t+duration)
 o.connect(vol).connect(sound.destination);o.start();o.stop(t+duration)
}
function release(){
 held.clear();fire.clear();pointers.clear();pad=null
 Object.assign(input,{s:0,m:0,run:false,fire:false,scan:false,mark:null,aim:false,low:false,jump:false,use:false,swap:false,reload:false})
 resetStick();next=0
 for(let id of ['aim','run','duck'])$(id).classList.remove('live')
}
function home(){
 planning=false;clearTimeout(feedback);$('impact').hidden=true
 online?.close();online=null;players.clear();over=wait=paused=false;g=null;me=0
 $('home').hidden=false;$('map').hidden=$('veil').hidden=$('hud').hidden=true;document.exitPointerLock?.();release()
 inviteURL=''
 if(club.active){club.entrance();return}
 if(location.hash)history.replaceState(null,'',location.pathname+location.search)
}
function showGuide(back){
 panel('Field guide',guide+button('return','Back',true),{return:back})
}
$('help').onclick=()=>showGuide(home)
function active(){return !!g&&!paused&&!wait&&!over&&$('map').hidden}
function lock(){if(!touch&&active())$('world').requestPointerLock?.()?.catch?.(()=>{})}
function resume(){paused=false;$('veil').hidden=true;last=performance.now();lock()}
function menu(){
 if(!g||over||wait)return
 paused=true;document.exitPointerLock?.()
 panel(solo?'Paused':'Match in progress',(solo?'':'<p>The match continues while this menu is open.</p>')+button('resume','Resume',true)+button('manual','Field guide')+button('sound',muted?'Sound off':'Sound on')+button('mode','Graphics · '+$('detail').selectedOptions[0].text)+button('controls',touch?'Touch controls on':'Touch controls off')+button('leave','Leave match'),{resume,manual:()=>showGuide(menu),sound:()=>{muted=!muted;menu()},mode:()=>{$('detail').selectedIndex=($('detail').selectedIndex+1)%3;resize();menu()},controls:()=>{touch=!touch;menu()},leave:home})
}
function toggleMap(){
 if(!g||paused||over)return
 const chosen=input.mark;release();input.mark=chosen;$('map').hidden=!$('map').hidden
 if(!$('map').hidden)document.exitPointerLock?.();else lock()
}
$('chart').onclick=$('closeMap').onclick=toggleMap
$('full').onclick=e=>{
 const b=$('full').getBoundingClientRect()
 mark={x:(e.clientX-b.left)*800/b.width-400,z:(e.clientY-b.top)*800/b.height-400}
 input.mark=mark;next=0
 toggleMap()
}
$('pause').onclick=menu
$('cam').onclick=()=>{third=!third;$('cam').textContent=third?'1P':'3P'}
$('voice').onclick=()=>{online?.listen();online?.toggle()}
function fail(msg){home();panel('Connection ended','<p id="error"></p>'+button('return','Back',true),{return:home});$('error').textContent=msg}
function status(msg){
 wait=!!msg
 if(msg){paused=false;$('map').hidden=true}
 if(msg)panel('Connecting','<p id="retry"></p>'+button('quit','Leave'),{quit:home}),$('retry').textContent=msg
 else if(g&&!over&&!paused)$('veil').hidden=true
 else if(!g&&!me&&inviteURL)lobby()
}
const settings=()=>({landing:plan.landing,recovery:plan.recovery,seed:Math.floor(Math.random()*2147483646)+1,skill:$('skill').value,count:+$('bots').value,seconds:+$('length').value,human:solo?1:players.size+1,coop:!solo&&coop})
function planDrop(){
 planning=true;plan.online=!solo
 const done=()=>{planning=false;if(solo){audio();launch(settings())}else lobby()}
 planner(panel,plan,done,()=>{planning=false;solo?home():lobby()})
}
const dropButton=()=>button('pickZone',(coop?'Squad drop · ':'Host drop · ')+sites[plan.landing].name+'   ›')
function lobby(){
 if(planning)return
 const n=players.size+1
 if(club.unlocked){
  club.publish(inviteURL)
  panel('Squad lobby','<p>'+n+' / 6 connected · '+$('bots').value+' bots · '+$('skill').selectedOptions[0].text+' · '+$('length').selectedOptions[0].text+'</p>'+dropButton()+button('team',coop?'Squad vs bots · Switch':'Free for all · Switch')+button('start',players.size?'Deploy '+n+' players':'Waiting for players…',true)+button('lockClub','Close room & sign out'),{
   pickZone:planDrop,team:()=>{coop=!coop;lobby()},start:deploy,lockClub:home
  })
  $('start').disabled=!players.size
  club.links()
  return
 }
 panel('Private match','<p>Share this link with up to five friends. Keep this tab open. Start once everyone has joined.</p><input id="share" readonly aria-label="Invite link">'+button('copy','Copy invite')+dropButton()+button('team',coop?'Squad vs bots · Switch':'Free for all · Switch')+'<p style="margin:18px 0 0">'+n+' / 6 connected · '+$('bots').value+' bots · '+$('skill').selectedOptions[0].text+' · Room voice optional</p>'+button('go','Deploy '+n+' '+(n===1?'player':'players'),true)+button('quit','Leave'),{
  pickZone:planDrop,team:()=>{coop=!coop;lobby()},copy:async()=>{try{await navigator.clipboard.writeText(inviteURL);$('copy').textContent='Copied'}catch{$('share').select();notice('Copy the selected link')}},
  go:deploy,quit:home
 })
 $('share').value=inviteURL
}
function deploy(){
 if(!players.size){notice('Waiting for a friend · Use Play Solo for bots only');return}
 audio();online.lock();launch(settings());if(g)online.send({type:'deploy',cfg:g.cfg})
}
function squadSetup(){
 const settings=['bots','skill','length','detail']
 const options=settings.map(id=>{
  const copy=$(id).parentElement.cloneNode(true)
  copy.querySelector('select').id='club-'+id
  return copy.outerHTML
 }).join('')
 panel('Host Last Stand','<p>Kestrel Basin · 800 × 800 m<br>Keep the game open while your friends join.</p><div class="clubOptions">'+options+'</div>'+button('openClub','Open lobby',true)+button('backClub','Back'),{
  openClub:()=>{
   for(const id of settings)$(id).value=$('club-'+id).value
   $('host').click()
  },backClub:home
 })
 for(const id of settings)$('club-'+id).value=$(id).value
}
function joinMatch(key){
 solo=false;me=1;status('Looking for the host…')
 online=room(key,()=>{},receive,fail,notice,status)
}
function pack(){return {...packet(g,ack),seed:g.cfg.seed}}
function receive(m,i){
 if(m.type==='seat'){me=m.i;return}
 if(m.type==='joined'){
  players.add(i)
  if(g){online.send({type:'deploy',cfg:g.cfg},i);online.send(pack(),i);notice(names[i]+' rejoined')}
  else lobby()
 }else if(m.type==='left'){
  players.delete(i)
  if(g){controls[i]={};notice(names[i]+' disconnected')}else lobby()
 }else if(m.type==='hello'){
  me=m.i;wait=false
  if(!g)panel('In the lobby','<p>You’re '+names[me]+'. Waiting for the host to deploy.</p>'+button('quit','Leave'),{quit:home})
 }else if(m.type==='deploy'){if(!g||m.cfg.seed!==g.cfg.seed)launch(m.cfg);else{wait=false;$('veil').hidden=true}}
 else if(m.type==='state'&&g){
  const {events}=m
  if(m.seed!==g.cfg.seed||m.time<g.time)return
  const snap=unpack(g,m)
  preview.accept(m.ack?.[me])
  if(wait){wait=paused=false;$('veil').hidden=true}
  if(g.time===0&&m.time>.1){input.yaw=snap.players[me].yaw;input.pitch=snap.players[me].pitch}
  Object.assign(g,snap);g.events=g.events.filter(e=>g.time-e.t<5).concat(events.filter(e=>e.id>recent));ping=performance.now()
 }else if(m.type==='input'&&g&&m.c&&g.players[i]&&!g.players[i].bot){
  seen[i]=performance.now();ack[i]=Number.isFinite(m.stamp)?m.stamp:0
  let u=controls[i]||{}
  for(let key of ['m','s','yaw','pitch'])u[key]=Number.isFinite(m.c[key])?clamp(m.c[key],-10000,10000):0
  for(let key of ['low','run','aim','fire'])u[key]=!!m.c[key]
  u.touch=!!m.c.touch
  if(m.c.mark&&Number.isFinite(m.c.mark.x)&&Number.isFinite(m.c.mark.z))u.mark={x:clamp(m.c.mark.x,-396,396),z:clamp(m.c.mark.z,-396,396)}
  for(let key of ['use','swap','jump','reload','scan'])u[key]||=!!m.c[key]
  controls[i]=u
 }
}
$('host').onclick=()=>{
 audio();solo=false;me=0;inviteURL=''
 status('Opening a private room…')
 online=room(null,url=>{wait=false;inviteURL=url;lobby()},receive,fail,notice,status)
}
const club=clubUI({mode:'last-stand',modal:panel,btn:(id,label,style)=>button(id,label,style==='hot'),home,setup:squadSetup,join:joinMatch,unlock:audio})
if(club.active)club.entrance()
addEventListener('hashchange',()=>{if(!g&&(club.active||/^#(captain|squad)=/.test(location.hash)))location.reload()})
const key=location.hash.match(/^#join=([0-9a-f]{32})$/)
if(key)panel('Private invite','<p>Join your friend in Kestrel Basin. Voice is optional and shared with everyone in the room.</p>'+button('join','Join match',true)+button('quit','Back'),{
 join:()=>{audio();joinMatch(key[1])},quit:home
})
$('solo').onclick=()=>{audio();solo=true;me=0;planDrop()}
function resize(){view?.resize(+$('detail').value)}
addEventListener('resize',resize)
function launch(cfg){
 try{
  g=start(cfg);over=paused=wait=false;mark=null;watch=me;controls=[];seen=[];ack=[];preview.reset()
  const a=g.players[me];input={yaw:a.yaw,pitch:a.pitch};release()
  view??=renderer($('world'));view.init(g);resize();baseMap(g.w)
  $('home').hidden=$('veil').hidden=$('map').hidden=true;$('hud').hidden=false;$('voice').hidden=solo
  $('impact').hidden=true;$('direction').hidden=true
  recent=next=acc=mapAt=0;ping=last=performance.now();notice(a.name+' · '+(touch?'Slide left thumb to move · Drag right to look':'Move with WASD or arrows'))
  beep(260,730,.33);lock()
 }catch(err){console.error(err);fail('Could not open the 3D scene. Check WebGL 2 support and try refreshing.')}
}
function replay(){
 if(players.size+1!==g.cfg.human){notice('Wait for your squad to reconnect or open a new lobby');return}
 launch(settings())
 if(g)online.send({type:'deploy',cfg:g.cfg})
}
function results(){
 over=true;document.exitPointerLock?.();$('map').hidden=true
 const p=g.players[me],won=p.team===g.winner,who=g.players.find(o=>o.team===g.winner)
 panel(won?'Last standing':g.winner===-2?'Whiteout':'Eliminated','<p>'+(won?'Your team held the basin.':who?who.name+' held the basin.':'No survivors.')+'<br>'+p.kills+' eliminations · '+Math.floor(p.fell??g.time)+' seconds survived</p>'+(solo?button('again','Drop again',true)+button('replan','Change drop'):me?'<p>Waiting for the host to start a rematch.</p>':button('again','Squad rematch',true))+button('quit','Main menu'),{...(solo?{again:()=>launch(settings()),replan:planDrop}:me?{}:{again:replay}),quit:home})
 beep(won?300:160,won?860:54,.9)
}
const tap=k=>input[k]=true
const toggle=(k,id)=>$(id).classList.toggle('live',input[k]=!input[k])
for(let [id,k] of [['scan','scan'],['jump','jump'],['kit','swap'],['use','use'],['load','reload']])$(id).onclick=()=>tap(k)
for(let [id,k] of [['run','run'],['duck','low'],['aim','aim']])$(id).onclick=()=>toggle(k,id)
function resetStick(){
 const b=$('pad')
 b.firstElementChild.style.transform=''
 b.style.transform=''
 origin=null
}
function steer(e){
 if(!origin)return
 let x=(e.clientX-origin.x)/origin.r,y=(e.clientY-origin.y)/origin.r
 const len=Math.hypot(x,y),scale=len>.07?Math.min(1,(len-.07)/.93)/len:0
 input.s=x*scale;input.m=-y*scale
 $('pad').firstElementChild.style.transform='translate('+input.s*72+'%,'+-input.m*72+'%)'
}
addEventListener('pointerdown',e=>{
 if(!active())return
 const id=e.target.closest('button')?.id
 const finger=e.pointerType==='touch'||e.pointerType==='pen'
 if(finger){touch=true;if(!id||id==='left'||id==='fire')try{e.target.setPointerCapture(e.pointerId)}catch{}}
 if(id==='left'||id==='fire'){
  fire.add(e.pointerId);input.fire=true;next=0
  if(finger)pointers.set(e.pointerId,[e.clientX,e.clientY])
  return
 }
 if(id)return
 if(g.players[me].dead){watch=(watch+1)%g.players.length;return}
 const fixed=e.target.closest('#pad')
 if(pad===null&&(fixed||finger&&e.clientX<innerWidth*.44&&e.clientY>innerHeight*.25)){
  const el=$('pad');el.hidden=false
  const b=el.getBoundingClientRect(),x=b.left+b.width/2,y=b.top+b.height/2
  origin={x:fixed?x:e.clientX,y:fixed?y:e.clientY,r:clamp(b.width*.34,28,52)}
  el.style.transform='translate('+(origin.x-x)+'px,'+(origin.y-y)+'px)'
  pad=e.pointerId;next=0;steer(e);return
 }
 if(fixed)return
 if(e.button===2){input.aim=true;return}
 if(e.pointerType==='mouse'){
  if(!document.pointerLockElement){pointers.set(e.pointerId,[e.clientX,e.clientY]);lock();return}
  fire.add(e.pointerId);input.fire=true
 }else pointers.set(e.pointerId,[e.clientX,e.clientY])
})
function up(e){
 if(e.pointerId===pad){pad=null;input.s=input.m=0;resetStick();next=0}
 pointers.delete(e.pointerId);fire.delete(e.pointerId)
 if(e.button===2)input.aim=false
}
addEventListener('pointermove',e=>{
 if(!active())return
 if(e.pointerId===pad)return steer(e)
 let dx=e.movementX,dy=e.movementY
 if(!document.pointerLockElement){
  const prev=pointers.get(e.pointerId);if(!prev)return
  dx=e.clientX-prev[0];dy=e.clientY-prev[1];pointers.set(e.pointerId,[e.clientX,e.clientY])
 }
 const speed=(touch?4.65/Math.max(innerWidth,580):.0034)*(input.aim?g.players[me].gun===1?.21:.55:1)
 input.yaw+=dx*speed;input.pitch=clamp(input.pitch-dy*speed,-1.46,1.46)
})
for(let k of ['pointerup','pointercancel','lostpointercapture'])addEventListener(k,up)
addEventListener('contextmenu',e=>e.preventDefault())
document.addEventListener('visibilitychange',()=>{if(document.hidden)release()})
addEventListener('blur',()=>{release();if(solo&&active())menu()})
addEventListener('keydown',e=>{
 if(!g||e.repeat||over||wait||planning)return
 if(e.code==='KeyM'||e.code==='Escape'&&!$('map').hidden)return toggleMap()
 if(e.code==='KeyP'||e.code==='Escape')return paused?resume():menu()
 if(!active())return
 if(e.code.startsWith('Arrow'))e.preventDefault()
 held.add(e.code);next=0
 const k={KeyQ:'scan',Space:'jump',KeyG:'swap',KeyR:'reload',KeyE:'use'}[e.code]
 if(k){e.preventDefault();tap(k)}
 if(e.code==='KeyK')$('cam').click()
 if(e.code==='KeyC')$('duck').click()
 if(e.code==='KeyZ')$('aim').click()
})
addEventListener('keyup',e=>{held.delete(e.code);next=0})
function read(){
 const k=n=>Number(held.has(n))
 return {...input,touch,m:input.m+k('KeyW')-k('KeyS')+k('ArrowUp')-k('ArrowDown'),s:input.s+k('KeyD')-k('KeyA')+k('ArrowRight')-k('ArrowLeft'),fire:input.fire||fire.size>0||!!k('KeyF'),run:input.run||k('ShiftLeft')||k('ShiftRight')}
}
function spend(o){o.mark=null;o.scan=o.jump=o.reload=o.swap=o.use=o.fire=false}
function effects(p){
 for(const e of g.events){
  if(e.id<=recent)continue
  recent=e.id;view.burst(e)
  if(e.k==='supply')notice('Air drop inbound · Look for amber smoke')
  if(e.k==='gold'&&e.i===me)notice('Elite cache · 100 armor · Scan ready')
  if(e.k==='scan'&&e.i===me)notice(e.value?e.value+' contacts · Last positions on map':'No contacts within 155 m')
  if(e.k==='returned'&&e.i===me){release();notice('Back in the fight · Last flight')}
  if(e.k==='revived'&&(e.i===me||e.v===me))notice('Squad rescue · '+g.players[e.v].name+' is back')
  if(e.k==='down'&&e.i===me)notice('Downed · '+g.players[e.v].name)
  if(e.k==='hit'&&e.v===me){
   const o=g.players[e.i]
   $('direction').hidden=false;turnOff=g.time+1.35
   $('direction').style.transform='translate(-50%,-50%) rotate('+(Math.atan2(o.x-p.x,p.z-o.z)-input.yaw)+'rad)'
  }
  if(e.k==='shot'&&dist(p,{x:e.sx,z:e.sz})<170)beep(e.tank?121:330,41,.15,e.i===me?.18:.029,'sawtooth')
  if(e.k==='blast'&&dist(p,e)<150)beep(149,25,.65,.24,'triangle')
  if(e.k==='loot'&&e.i===me){notice('Health restored · +50 armor');beep(450,960,.26)}
  if(e.k==='hit'&&e.i===me){
   const node=$('impact');node.hidden=false;node.textContent=(e.head?'HEADSHOT  ':e.broken?'ARMOR BREAK  ':'')+(e.value||'HIT')
   clearTimeout(feedback);feedback=setTimeout(()=>node.hidden=true,630)
   $('hit').style.opacity=1;clearTimeout(wipe);wipe=setTimeout(()=>$('hit').style.opacity=0,135);beep(1190,580,.13)}
  if(e.k==='out'&&e.i===me&&!e.storm)notice((e.head?'Headshot · ':'Eliminated · ')+g.players[e.v].name)
  if(e.k==='out'&&e.v===me){if(!solo)notice('Eliminated · P for menu');document.exitPointerLock?.()}
 }
}
function frame(now){
 requestAnimationFrame(frame)
 if(!g||over||solo&&paused)return
 let dt=clamp((now-last)*.001,0,.15);last=now
 let render=g
 if(me===0){
  acc+=dt
  for(let i=1;i<g.cfg.human;i++)if(now-seen[i]>500)controls[i]={}
  while(acc>=1/30){
   controls[0]=read();step(g,controls,1/30);spend(input)
   for(let i=1;i<controls.length;i++)if(controls[i]){let c=controls[i];c.mark=null;c.scan=c.use=c.jump=c.reload=c.swap=false}
   acc-=1/30
  }
  if(online&&(now>next||g.winner!==-1)){online.send(pack());next=now+68}
 }else if(online){
  const c=read()
  if(now>next&&!online.busy&&online.send({type:'input',c,stamp:now})){
   next=now+32;spend(input)
  }
  if(now-ping>4800&&!wait)status('Waiting for host signal…')
  if(!wait&&now-ping<700)render=preview.frame(g,me,c,now,dt)
 }
 const mine=g.players[me]
 if(mine.dead)for(let j=0;j<g.players.length&&g.players[watch].dead;j++)watch=(watch+1)%g.players.length
 if(g.time>turnOff)$('direction').hidden=true
 if(!mine.dead)watch=me
 const p=render.players[watch]
 effects(p)
 view.draw(render,p,mine.dead?p:input,dt,third||mine.dead)
 if(now>mapAt){
  hud(render,p,input,render.marks.find(o=>o.team===p.team),mine.dead,touch)
  if(online)$('voice').textContent=online.voice.state
  mapAt=now+64
 }
 if(g.winner!==-1)results()
 else if(solo&&mine.dead&&!paused&&!mine.seenDeath){mine.seenDeath=true;paused=true;$('map').hidden=true;panel('Eliminated','<p>'+mine.kills+' eliminations · '+Math.floor(mine.fell)+' seconds survived</p>'+button('again','Drop again',true)+button('replan','Change drop')+button('watch','Spectate')+button('quit','Main menu'),{again:()=>launch(settings()),replan:planDrop,watch:resume,quit:home})}
}
requestAnimationFrame(frame)

return {}})();

;
})();})();