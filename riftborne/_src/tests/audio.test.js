import {FlightSound} from '../src/audio.js'
import {fresh,encounter} from '../src/campaign.js'
import {tick} from '../src/sim.js'
import test from 'node:test'
import assert from 'node:assert/strict'
test('gesture unlock, engine response, one firing sound per shot, pause, mute and interrupted output recovery',()=>{
 const clips=[]
 class Param{
  setTargetAtTime(v){assert.ok(Number.isFinite(v));this.value=v}
  setValueAtTime(v){this.setTargetAtTime(v)}
  linearRampToValueAtTime(v){this.setTargetAtTime(v)}
  exponentialRampToValueAtTime(v){assert.ok(v>0);this.setTargetAtTime(v)}
 }
 const node=()=>({connect(){},start(){},stop(t){clips.push(t)},gain:new Param(),frequency:new Param(),Q:new Param(),threshold:{},ratio:{},attack:{},release:{}})
 globalThis.AudioContext=class {
  state='suspended';currentTime=1;sampleRate=44100
  createGain=node;createDynamicsCompressor=node;createOscillator=node;createBiquadFilter=node;createBufferSource=node
  createBuffer(n,len){return {getChannelData(){return new Float32Array(len)}}}
  resume(){this.state='running';return Promise.resolve()}
 }
 const prefs={volume:.8},a=new FlightSound(prefs),s=fresh(),p=s.pilots[0]
 assert.ok(!a.ctx&&a.unlock());assert.equal(a.ctx.state,'running')
 encounter(s,'air');a.update(s,p);const idle=a.motor.frequency.value
 tick(s,{0:{fire:true,boost:true}},.016);a.update(s,p)
 assert.ok(a.motor.frequency.value>idle&&clips.length>=4)
 const count=clips.length;a.update(s,p);assert.equal(clips.length,count)
 a.quiet();assert.ok(a.ambient.every(n=>n.gain.value===0))
 prefs.volume=0;a.level();a.click();assert.equal(a.master.gain.value,0);assert.equal(clips.length,count)
 a.ctx.state='interrupted';assert.ok(a.unlock());assert.equal(a.ctx.state,'running')
})
