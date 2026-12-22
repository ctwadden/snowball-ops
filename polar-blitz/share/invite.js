import {hostCode, lookup} from './room.js?v=1'
import qr from '../../vendor/qrcode.js'

const host = document.getElementById('host')
const veil = document.getElementById('veil')
const panel = veil.querySelector('section')
const kid = panel.id === 'card'
const arena = !!document.querySelector('.intro .actions')
const mode = kid ? 'kids' : arena ? 'arena' : 'classic'
const title = kid ? 'Polar Blitz' : arena ? 'Last Stand' : 'Whiteout Classic'

const join = document.createElement('button')
join.id = 'joinCode'
join.textContent = 'Join with code'
if (kid) {
  join.className = 'action'
  const icon = document.createElement('i')
  icon.textContent = '#'
  join.prepend(icon)
  join.append(host.lastElementChild.cloneNode(true))
} else if (!arena) join.insertAdjacentHTML('beforeend','<span>›</span>')
if (arena) host.parentElement.after(join)
else host.after(join)

join.onclick = () => {
  const box = document.createElement('dialog')
  box.id = 'codeBox'
  box.setAttribute('aria-label','Join with code')
  box.innerHTML = '<form><strong>'+title+'</strong><label for="roomDigits">Enter room code</label><input id="roomDigits" type="text" inputmode="numeric" autocomplete="off" enterkeyhint="go" placeholder="0000 0000"><div role="status">Ask the host for the eight digits on their screen.</div><section><button type="button">Cancel</button><button type="submit">Find match</button></section></form>'
  document.body.append(box)
  const input = box.querySelector('input')
  const status = box.querySelector('[role=status]')
  const submit = box.querySelector('[type=submit]')
  let cancel
  box.querySelector('[type=button]').onclick = () => box.close()
  box.onclose = () => { cancel?.(); box.remove() }
  box.onkeydown = e => e.stopPropagation()
  input.oninput = () => { input.value = input.value.replace(/\D/g,'').slice(0,8) }
  box.querySelector('form').onsubmit = e => {
    e.preventDefault()
    if (submit.disabled) return
    if (input.value.length !== 8) {
      status.textContent = 'Enter all eight digits.'
      input.focus()
      return
    }
    submit.disabled = input.readOnly = true
    status.textContent = 'Looking for your host…'
    cancel = lookup(window.Peer, mode, input.value, (key,message) => {
      if (!box.open) return
      if (!key) {
        submit.disabled = input.readOnly = false
        status.textContent = message
        input.select()
        return
      }
      // Use the normal join screen and consent flow. Never navigate to a peer-provided URL.
      const next = new URL(location.href)
      next.searchParams.set('room', Date.now().toString(36))
      next.hash = 'join=' + key
      location.replace(next.href)
    })
  }
  box.showModal()
  input.focus()
}

let current, stop, code, image
function display(value) {
  code = value
  const digits = panel.querySelector('.pbCode b')
  if (!digits) return
  digits.textContent = value ? value.slice(0,4)+' '+value.slice(4) : value === null ? 'Use QR' : '…'
}
function clearRoom() {
  stop?.()
  stop = current = image = code = undefined
}
function sync() {
  const input = panel.querySelector('input[readonly]')
  const url = input?.value
  const key = url?.match(/#join=([a-f0-9]{32})$/)?.[1]
  if (veil.hidden || !key) return clearRoom()
  if (panel.querySelector('.pbCode')) return
  if (current !== key) {
    clearRoom()
    current = key
    const q = qr(0,'M')
    q.addData(url)
    q.make()
    image = q.createDataURL(6,24)
  }
  const strip = document.createElement('div')
  strip.className = 'pbCode'
  strip.innerHTML = '<img alt="Scan to join this match"><div>Room code<b aria-live="polite"></b><span>Enter in '+title+' or scan here to join.</span></div>'
  strip.querySelector('img').src = image
  input.before(strip)
  if (!kid) import('./messages.js?v=1')
    .then(({matchLinks}) => matchLinks(panel,input,url))
    .catch(() => {}) // Retain the original game controls if the additional UI is offline.
  display(code)
  stop ??= hostCode(window.Peer,mode,key,display)
}
const observer = new MutationObserver(sync)
observer.observe(panel,{childList:true})
observer.observe(veil,{attributes:true,attributeFilter:['hidden']})
window.addEventListener('pagehide',clearRoom)
sync()
