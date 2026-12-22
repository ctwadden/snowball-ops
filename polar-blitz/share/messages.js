// Give the system share sheet the exact QR destination, including the join fragment.
// A user must choose the recipient and send the message in their own app.
export function canShareLink(url, browser = navigator) {
  try {
    return typeof browser.share === 'function' &&
      (!browser.canShare || browser.canShare({url}))
  } catch { return false }
}
export async function sendLink(url, share, browser = navigator) {
  if (share && canShareLink(url, browser)) {
    try {
      await browser.share({url})
      return 'shared'
    } catch (err) {
      if (err?.name === 'AbortError') return 'cancelled'
    }
  }
  try {
    await browser.clipboard.writeText(url)
    return 'copied'
  } catch { return 'manual' }
}

function controls(url, input, inRoom) {
  const row = document.createElement('div')
  row.className = 'sendLinks'
  const hint = document.createElement('div')
  hint.className = 'sendHint'
  hint.setAttribute('role','status')
  const native = canShareLink(url)
  const help = native
    ? (inRoom ? 'Choose Messages to send the same invite as the QR above.' : 'Choose Messages to send this game’s QR link.')
    : 'Copy the link and paste it into Messages.'
  hint.textContent = help
  function button(text, share) {
    const b = document.createElement('button')
    b.type = 'button'
    b.textContent = text
    if (share) b.className = 'nativeLink'
    b.onclick = async () => {
      if (inRoom && (!input.isConnected || input.value !== url)) return
      const result = await sendLink(url, share)
      if (!row.isConnected) return
      if (result === 'manual') {
        input.hidden = false
        input.focus()
        input.select()
        input.setSelectionRange(0, url.length)
        hint.textContent = 'Copy the selected link, then paste it into Messages.'
      } else {
        hint.textContent = result === 'copied' ? 'Link copied. Paste it into Messages.' : help
      }
    }
    row.append(b)
  }
  if (native) button(inRoom ? 'Share invite' : 'Share game', true)
  button(native ? 'Copy link' : 'Copy for Messages', false)
  return [row, hint]
}

export function matchLinks(panel, input, url) {
  const old = panel.querySelector('button#copy')
  if (!old || !input.isConnected || input.value !== url) return
  const target = old.closest('.row') || old
  target.replaceWith(...controls(url,input,true))
}

export function cardLinks(article) {
  const url = article.querySelector('a').href
  const field = document.createElement('input')
  field.readOnly = true
  field.hidden = true
  field.value = url
  field.setAttribute('aria-label','Game link')
  article.append(...controls(url,field,false),field)
}
