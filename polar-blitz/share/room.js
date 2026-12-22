// Room lookup is available only while the game is displaying a host invite.
// Game traffic, voice consent and the original full-length invites stay separate.
export function hostCode(Peer, mode, key, show, random = () => crypto.getRandomValues(new Uint32Array(1))[0]) {
  let peer, disposed = false, tries = 0
  const rejected = []
  function unavailable() {
    if (disposed) return
    disposed = true
    show(null)
    peer?.destroy()
  }
  function start() {
    const code = String(random() % 100000000).padStart(8,'0')
    const prefix = code.slice(0,4), suffix = code.slice(4)
    let p
    try { p = peer = new Peer('polar-room-' + mode + '-' + prefix,{secure:true}) }
    catch { return unavailable() }
    const active = () => !disposed && p === peer
    p.on('open', () => { if (active()) show(code) })
    p.on('disconnected', () => { if (active()) unavailable() })
    p.on('error', e => {
      if (!active() || e.type === 'webrtc' || e.type === 'network' && !p.disconnected) return
      if (e.type === 'unavailable-id' && ++tries < 5) {
        peer = null
        p.destroy()
        start()
      } else unavailable()
    })
    p.on('connection', c => {
      const timer = setTimeout(()=>c.close(),10000)
      c.on('close',()=>clearTimeout(timer))
      c.on('error',()=>c.close())
      c.on('open', () => {
        if (!active()) return c.close()
        const now = Date.now()
        while (rejected.length && now - rejected[0] > 60000) rejected.shift()
        if (rejected.length >= 8) c.send({wait:true})
        else if (c.metadata?.pin !== suffix) {
          rejected.push(now)
          c.send({invalid:true})
        } else c.send({key})
      })
    })
  }
  start()
  return () => { disposed = true; peer?.destroy() }
}

export function lookup(Peer, mode, code, done) {
  let peer, ended = false
  const timer = setTimeout(() => finish(null,'No response. Check your connection or try the invite link.'),16000)
  function stop() {
    ended = true
    clearTimeout(timer)
    peer?.destroy()
  }
  function finish(key, message) {
    if (ended) return
    stop()
    done(key,message)
  }
  const missing = () => finish(null,'Check the code and make sure the host is waiting in this game.')
  try {
    peer = new Peer({secure:true})
    peer.on('error', missing)
    peer.on('disconnected', missing)
    peer.on('open', () => {
      if (ended) return
      const c = peer.connect('polar-room-' + mode + '-' + code.slice(0,4),{
        reliable:true,serialization:'json',metadata:{pin:code.slice(4)}
      })
      if (!c) return missing()
      c.on('data', data => {
        if (typeof data?.key === 'string' && /^[a-f0-9]{32}$/.test(data.key)) finish(data.key)
        else if (data?.wait) finish(null,'Too many attempts. Wait a minute or scan the match QR.')
        else missing()
      })
      c.on('close', missing)
      c.on('error', missing)
    })
  } catch { missing() }
  return stop
}
