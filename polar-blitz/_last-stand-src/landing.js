import {classes} from './operations.mjs'
import {guns as starting} from './armory.mjs'
import {sites,field} from './world.mjs'
import {$,baseMap,atlas} from './hud.js'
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
export function planner(panel,options,confirm,cancel){
 baseMap(field())
 let zone=options.landing,recovery=options.recovery
 const dots=sites.map((o,i)=>'<button id="zone'+i+'" aria-label="'+o.name+'" style="left:'+(50+o.x/8)+'%;top:'+(50+o.z/8)+'%"><i></i><span>'+o.name+'</span></button>').join('')
 panel('Choose your drop','<div class="plan"><div class="relief"><canvas id="relief" width="800" height="800"></canvas>'+dots+'</div><div class="brief"><small id="feature"></small><h3 id="sector"></h3><p id="route"></p><div id="fleet"></div><button id="starter"></button><button id="rules"></button><p id="ruleText"></p><button id="land" class="hot"></button><button id="cancelPlan">Back</button></div></div>',{starter:()=>{options.role=(options.role+1)%4;show()},cancelPlan:cancel,land:()=>{options.landing=zone;options.recovery=recovery;confirm()},rules:()=>{recovery=!recovery;show()}})
 $('relief').getContext('2d').drawImage(atlas,0,0)
 function show(){
  for(const o of sites)$('zone'+o.i).setAttribute('aria-pressed',String(o.i===zone))
  $('sector').textContent=sites[zone].name
  $('feature').textContent=String(zone+1).padStart(2,'0')+'   /   '+info[zone][0]
  $('route').textContent=info[zone][1]
  $('fleet').textContent=['Helicopter','Tank','Helicopter','Snowmobile','Tank','Helicopter','Tank','Snowmobile','Helicopter','Tank'][zone]+'   ·   '+sites[zone].h+' m elevation'
  $('starter').textContent=classes[options.role]+' · '+starting[options.role].name+'  ↻'
  $('rules').textContent=recovery?'Second chance   ✓':'One life'
  $('ruleText').textContent=(recovery?'One return before 60% of the round.':'No return flight.')+' In squads, stay close to a fallen friend to revive them.'
  $('land').textContent=options.online?'Confirm drop':'Deploy here'
 }
 for(const o of sites)$('zone'+o.i).onclick=()=>{zone=o.i;show()}
 show()
}
