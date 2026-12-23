// Holiday Tycoon — the winter market
const shops=['Town Hall','Cocoa','Bakery','Gift','Skates','Ice rink','Market','Candles','Lanterns','Post','Toys','Trains','Concert','Tree farm','Wreaths','Gift','Ski lift','Lodge','Parade','Snow fort','Palace','Post','Theatre','Ballroom']
const signs=Array.from('🎄☕🥐🎁⛸🏒🎪🕯🏮📬🧸🚂🎻🌲🎀🎁🎿🏠🎺⛄🏰📬🎭🎶')
const teams=['#c32e51','#247cbb','#9c46b2','#13865e','#ae5428','#604493'],faces=['🦊','🐻','🐼','🐰','🐯','🐸'],neighbours=['Maple','Frost','Pip','Honey','Mochi','Mint']
const districts=['#bc4762','#3189c3','#f7992d','#745adb','#109376','#da4e9f','#0d9fb9','#344c87']
const money=n=>'$'+n,shopName=i=>signs[i]+' '+shops[i],trader=i=>faces[i]+' '+(i<g.humans?(mode==='net'?seatName(i)+(i===me?' (you)':''):player(i)):neighbours[i])
const groupOf=i=>Math.floor(i/3),pairOf=i=>i%3===1?i+1:i-1
const price=i=>80+20*groupOf(i),houseCost=i=>40+10*groupOf(i)
const ownsPair=i=>g.owner[i]>=0&&g.owner[pairOf(i)]===g.owner[i]
const rent=i=>Math.round(price(i)*.25)*(1+g.level[i]+Number(ownsPair(i)))
const book=i=>price(i)+g.level[i]*houseCost(i)
const estate=k=>g.owner.reduce((sum,o,i)=>sum+(o===k?book(i)+(ownsPair(i)?30:0):0),0)
const worth=k=>g.cash[k]+estate(k)
const businesses=()=>range(24).filter(i=>i%3!==0)
const marketBtn=(label,t,n=0,c='')=>btn(label,"act('"+t+"',"+n+")",c)
function raceInit(){return {id:2,humans:mode==='solo'?1:mode==='net'?playerCount():2,bots:mode==='net'?Math.min(4,6-playerCount()):4,days:18,stage:'setup'}}
function addLog(s,message){s.news.unshift(message);s.news.length=Math.min(8,s.news.length)}
function visit(steps){
 let s=g,k=s.turn,i=s.pos[k]+steps,extra=''
 if(i>=24){s.cash[k]+=150;s.tickets[k]=Math.min(3,s.tickets[k]+1);extra=' • Lap +$150 & ticket'}
 i%=24;s.pos[k]=i;s.stage='end';s.steps=steps;s.move++;s.last=k
 let owner=s.owner[i],msg=''
 if(i%3!==0){
 if(owner<0){s.stage='buy';msg='For sale • '+money(price(i))}
 else if(owner===k)msg='Your shop earns $35',s.cash[k]+=35
 else{let amount=Math.min(rent(i),s.cash[k]);s.cash[k]-=amount;s.cash[owner]+=amount;msg='Rent paid to '+faces[owner]+' '+money(amount)}
 }else if(i===0){msg='Holiday bonus +$50';s.cash[k]+=50}
 else if(i===6||i===18){let val=20+10*s.owner.filter(a=>a===k).length;s.cash[k]+=val;msg='Festive sales +'+money(val)}
 else if(i===12){msg='Music night • free ticket';s.tickets[k]=Math.min(3,s.tickets[k]+1)}
 else{let card=shuffle([['Light contest',90],['Snow clearing',-35],['Craft fair',55],['Repair roof',-50],['Holiday tip',65],['Sleigh rental',-25]])[0]
 let amt=Math.max(-s.cash[k],card[1]);s.cash[k]+=amt;msg=card[0]+' '+(amt<0?'−':'+')+money(Math.abs(amt))}
 s.message=msg+extra;addLog(s,faces[k]+' '+shops[i]+' • '+s.message)
}
function offerPrice(i,n){return Math.ceil(book(i)*[1.15,1.5,2][n]/5)*5}
function canBuild(i){return g.owner[i]===g.turn&&g.level[i]<2&&g.cash[g.turn]>=houseCost(i)}
function canOffer(i){return g.owner[i]>=0&&g.owner[i]!==g.turn&&g.cash[g.turn]>=offerPrice(i,0)}
function decisionPlayer(){return g.stage==='offer'?g.owner[g.deal[0]]:g.turn}
function raceAct(t,v,p){
 let s=g,k=s.turn
 if(!Number.isInteger(v))return false
 if(s.stage==='setup'){
 if(p)return false
 if(t==='bots'&&v>=Math.max(0,2-s.humans)&&v<=Math.min(4,6-s.humans)){s.bots=v;return true}
 if(t==='days'&&[10,18,30].includes(v)){s.days=v;return true}
 if(t!=='open')return false
 let n=s.bots+s.humans
 Object.assign(s,{turn:0,pos:Array(n).fill(0),day:1,stage:'roll',tickets:Array(n).fill(2),cash:Array(n).fill(480),owner:Array(24).fill(-1),level:Array(24).fill(0),move:0,news:[],dice:[],message:'Build your holiday village.',managed:false})
 return true}
 if(s.stage==='done'||(mode==='net'&&decisionPlayer()<s.humans&&decisionPlayer()!==p)||p&&decisionPlayer()>=s.humans)return false
 let i=s.pos[k]
 if(s.stage==='offer'){
 if(t!=='answer'||![0,1].includes(v))return false
 let [shop,amount]=s.deal,a=s.owner[shop]
 if(v){s.cash[k]-=amount;s.cash[a]+=amount;s.owner[shop]=k}
 s.message=faces[a]+(v?' sold ':' declined the offer for ')+shops[shop]+' • '+money(amount)
 addLog(s,s.message);s.stage=s.resume;s.deal=null;return true}
 if(['roll','end'].includes(s.stage)&&!s.managed&&businesses().includes(v%24)&&v>=0&&v<72){
 if(t==='build'&&v<24&&canBuild(v)){
 s.level[v]++;s.cash[k]-=houseCost(v);s.managed=true;s.message=shops[v]+' upgraded • Rent '+money(rent(v));addLog(s,faces[k]+' '+s.message);return true}
 if(t==='offer'&&canOffer(v%24)){
 let shop=v%24,amt=offerPrice(shop,Math.floor(v/24));if(amt>s.cash[k])return false
 s.managed=true;s.deal=[shop,amt];s.resume=s.stage;s.stage='offer';return true}}
 if(t==='roll'&&s.stage==='roll'){s.dice=[1+rnd(6),1+rnd(6)];s.stage='move';s.message='Choose your move';return true}
 if(t==='move'&&s.stage==='move'&&[0,1,2].includes(v)){
 if(v!==2&&!s.tickets[k])return false
 if(v!==2)s.tickets[k]--
 visit(v===2?s.dice[0]+s.dice[1]:s.dice[v]);return true}
 if(t==='buy'&&s.stage==='buy'&&[0,1].includes(v)){
 if(v&&s.cash[k]<price(i))return false
 if(v){s.cash[k]-=price(i);s.owner[i]=k;s.message=shops[i]+' purchased • Rent '+money(rent(i))}
 else s.message='Left '+shops[i]+' for sale'
 addLog(s,faces[k]+' '+s.message);s.stage='end';return true}
 if(t==='end'&&s.stage==='end'){
 s.turn=(k+1)%s.pos.length
 if(!s.turn&&++s.day>s.days){s.stage='done';return true}
 s.managed=false;s.stage='roll';s.dice=[];s.message=s.news[0];return true}
 return false
}
function marketAI(){
 let s=g,k=s.turn,i=s.pos[k],cash=s.cash[k]
 if(s.stage==='offer'){
 let [a,b]=s.deal;return ['answer',Number(b>=book(a)*(ownsPair(a)?1.95:s.owner[pairOf(a)]===k?1.48:1.12))]}
 if(s.stage==='move'){
 let value=n=>{let dist=n===2?s.dice[0]+s.dice[1]:s.dice[n],j=(i+dist)%24
 return (i+dist>=24?120:0)+(n===2?26:0)+(j%3===0?32:s.owner[j]===k?35:s.owner[j]>=0?-Math.min(cash,rent(j)):cash<price(j)?0:s.owner[pairOf(j)]===k?135:67)}
 return ['move',s.tickets[k]?[2,0,1].sort((a,b)=>value(b)-value(a))[0]:2]}
 if(s.stage==='buy')return ['buy',Number(cash>=price(i)&&(cash>price(i)+35||s.owner[pairOf(i)]===k))]
 if(s.stage==='end'&&!s.managed&&s.day<s.days){
 let targets=businesses().filter(a=>canOffer(a)&&s.owner[pairOf(a)]===k&&cash>offerPrice(a,1)+100)
 if(targets.length&&rnd(3)===0)return ['offer',targets[0]+24]
 let options=businesses().filter(a=>canBuild(a)&&cash>=houseCost(a)+125)
 if(options.length)return ['build',shuffle(options)[0]]}
 return [s.stage,0]
}
function marketRules(){
 modal('<h2>Holiday Tycoon</h2><p>Finish with the most wealth. Count cash, shop prices, upgrades and $60 for each matching colour pair. Nobody drops out.</p><p>Roll and move clockwise. Take both dice for free or spend a ticket to use just one. Each lap earns $150 and one ticket, up to three.</p><p>Buy shops and collect rent from visitors. A pair doubles the base rent. Upgrades add another base rent each. Rent and fees stop at zero cash.</p><p>Once per turn before rolling or after moving, upgrade one shop or offer to buy from a neighbour. Tap any tile to see its details.</p>'+btn('Got it','dismiss()','blue wide'))
}
function shopInfo(i){
 let k=g.turn,o=g.owner[i],yes=decisionPlayer()===k&&k<g.humans&&(mode!=='net'||me===k)&&!g.managed&&['roll','end'].includes(g.stage)
 let info=i%3?'<p>'+(o<0?'For sale • '+money(price(i)):trader(o)+' • Value '+money(book(i)))+'</p><p>Rent '+money(rent(i))+' • Upgrades '+g.level[i]+'/2</p><p>Pair with '+shops[pairOf(i)]+' '+(ownsPair(i)?'✓':'')+'</p>':('<p>'+(!i?'Start • Collect $150 and a ticket each lap. Land here for $50 extra.':i===12?'Collect a ticket.':i%6===0?'Earn $20 plus $10 per shop.':'Draw a surprise gain or expense.')+'</p>')
 if(yes&&o===k&&g.level[i]<2)info+=btn('Upgrade • '+money(houseCost(i)),"dismiss();act('build',"+i+")",'wide sun','',!canBuild(i))
 if(yes&&o!==k&&o>=0)info+='<b>Offer to buy</b>'+range(3).map(n=>btn(money(offerPrice(i,n)),"dismiss();act('offer',"+(i+24*n)+")",'wide blue','',g.cash[k]<offerPrice(i,n))).join('')
 modal('<h2>'+shopName(i)+'</h2>'+info+btn('Back','dismiss()','wide'))
}
function manageMarket(){
 let a=businesses().filter(i=>g.owner[i]>=0).sort((a,b)=>Number(g.owner[b]===g.turn)-Number(g.owner[a]===g.turn))
 modal('<h2>Market desk</h2><p>One upgrade or offer per turn. Choose a shop.</p>'+(a.length?a.map(i=>btn(shopName(i)+' • '+faces[g.owner[i]]+' '+(g.owner[i]===g.turn?g.level[i]===2?'Max':'Upgrade':'Offer'),'shopInfo('+i+')','wide')).join(''):'<p>No shops owned yet. Roll and buy a shop first.</p>')+btn('Back','dismiss()'))
}
function marketLog(){modal('<h2>Village news</h2>'+(g.news.map(x=>'<p>'+x+'</p>').join('')||'No moves yet.')+btn('Back','dismiss()'))}
let seenMove=0
function race(){
 let s=g,b=marketBtn
 if(s.stage==='setup'&&me!==0)return frame('<div class="stage"><div class="box"><h2>Fox chooses the settings</h2><p>Wait for the market to open.</p></div></div>');if(s.stage==='setup'){seenMove=0
 frame('<div class="stage"><div class="box col choice tycoon"><img class="art" src="town.webp" alt=""><h2>Build a holiday village</h2><p>Buy shops, trade and collect rent. Highest wealth wins.</p><b>Rounds</b><div class="row">'+[10,18,30].map(n=>b(n,'days',n,n===s.days?'on':'')).join('')+'</div><b>Computer players</b><div class="row">'+range(5).filter(i=>s.humans+i>=2&&s.humans+i<=6).map(i=>b(i,'bots',i,i===s.bots?'on':'')).join('')+'</div><div>'+faces.slice(0,s.humans+s.bots).join('　')+'</div>'+b('Open the market','open',0,'sun wide')+btn('How to play','marketRules()')+'</div></div>');return}
 let k=s.turn,d=decisionPlayer(),i=s.pos[k],st=s.stage,active=d<s.humans&&(mode!=='net'||me===d)
 let list=range(s.pos.length),rows=ids=>ids.map(n=>'<div class="ledger '+(n===d&&st!=='done'?'turnNow':'')+'"><b>'+trader(n)+'</b><span>'+money(s.cash[n])+'</span><span>'+money(worth(n))+'</span></div>').join('')
 let ledger='<div class="ledger"><small>Player</small><small>Cash</small><small>Wealth</small></div>'
 if(st==='done'){list.sort((a,b)=>worth(b)-worth(a));let winners=list.filter(a=>worth(a)===worth(list[0]));frame('<div class="stage"><div class="box choice col"><h2>'+winners.map(trader).join(' & ')+' • '+(winners.length>1?'Tie!':'Champion!')+'</h2><div class="wide">'+ledger+rows(list)+'</div><p>Cash + shops + upgrades + pair bonuses</p>'+(!isHost()?'Waiting for the host…':btn('Play again','again()','sun wide')+btn('Games','start(-1)'))+'</div></div>');win();return}
 let board=range(24).map(j=>{let x=j<=6?j:j<=12?6:j<=18?18-j:0,y=j<=6?0:j<=12?j-6:j<=18?6:24-j,o=s.owner[j]
 return '<button aria-label="'+shops[j]+' details" class="storeTile '+(i===j?'here':'')+'" onclick="shopInfo('+j+')" style="grid-area:'+(y+1)+'/'+(x+1)+';--band:'+(j%3?districts[groupOf(j)]:'#e6b952')+'"><span>'+signs[j]+'</span>'+shops[j]+'<small>'+(j%3?o<0?money(price(j)):faces[o]+' '+money(rent(j))+'★'.repeat(s.level[j]):j?'✦':'Start →')+'</small><div class="tokens">'+list.filter(n=>s.pos[n]===j).map(n=>'<em style="background:'+teams[n]+'">'+faces[n]+'</em>').join('')+'</div></button>'}).join('')
 let actions='',msg=s.message
 if(st==='offer'){let [a,amt]=s.deal;msg=trader(k)+' offers '+money(amt)+' for '+shops[a]+' (value '+money(book(a))+').';actions=b('Accept','answer',1,'sun')+b('Decline','answer',0)}
 if(st==='roll')actions=b('Roll dice','roll',0,'sun wide')
 if(st==='move'){
 actions=[2,0,1].map(n=>{let z=n===2?s.dice[0]+s.dice[1]:s.dice[n],a=(i+z)%24
 return n<2&&(!s.tickets[k]||n===1&&z===s.dice[0])?'':b('+'+z+'　'+shopName(a)+(n<2?' • 1 ticket':''),'move',n,n===2?'sun wide':'wide')}).join('')}
 if(st==='buy'){actions=(s.cash[k]>=price(i)?b('Buy '+money(price(i)),'buy',1,'sun'):'Low cash')+b('Pass','buy',0);msg=shopName(i)+' • Rent '+money(rent(i))+(s.owner[pairOf(i)]===k?' • Makes a pair!':'')}
 if(st==='end')actions=b('End turn','end',0,'sun wide')
 if(!active)actions='<b>'+trader(d)+(d>=s.humans?' is thinking…':' is playing…')+'</b>'
 else if(!s.managed&&['roll','end'].includes(st))actions+=btn('Upgrade or trade','manageMarket()','wide')
 let center='<div class="squareArt"><strong>Round '+s.day+' / '+s.days+'</strong><div class="dice">'+s.dice.map(n=>'<span>'+'⚀⚁⚂⚃⚄⚅'[n-1]+'</span>').join('')+'</div><div>'+trader(d)+'　•　🎟 '+s.tickets[d]+'</div></div>'
 frame('<div class="market"><div class="squareTown">'+board+center+'</div><div class="marketSide"><div>'+ledger+rows(list)+'</div><div class="marketActions"><h3>'+trader(d)+' • '+shops[s.pos[d]]+'</h3><p>'+msg+'</p>'+actions+'</div><div class="bar">'+btn('News','marketLog()')+btn('Rules','marketRules()')+'</div></div></div>')
 if(s.move!==seenMove){seenMove=s.move;beep(715,.16);$('.here')?.animate?.([{transform:'scale(1.16)'},{transform:'scale(1)'}],330)}
 if(isHost()&&d>=s.humans)job=setTimeout(()=>update(...marketAI(),0),st==='end'?730:st==='move'?460:335)
}
