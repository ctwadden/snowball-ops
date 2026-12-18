// "Sign in with Google" limited to school domains, with a typed-name fallback.
// Note: this check runs in the browser. It stops casual impostors and students, not a determined hacker —
// fine for a staff snowball fight, not for anything that matters.
import { CONFIG } from './config.js';
import { cleanName } from './shared.js';

function decodeJwt(token) {
  const part = token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
  const json = decodeURIComponent(atob(part).split('').map((c) => '%' + c.charCodeAt(0).toString(16).padStart(2, '0')).join(''));
  return JSON.parse(json);
}

export function googleAvailable() { return !!CONFIG.GOOGLE_CLIENT_ID; }

// Renders the Google button into `el`. Calls onUser({name,email,domain,verified:true}) or onError(msg).
export function mountGoogleButton(el, onUser, onError) {
  if (!googleAvailable()) return false;
  const s = document.createElement('script');
  s.src = 'https://accounts.google.com/gsi/client';
  s.async = true;
  s.onerror = () => onError('Google sign-in could not load on this network. Use "Play with just a name" instead.');
  s.onload = () => {
    try {
      window.google.accounts.id.initialize({
        client_id: CONFIG.GOOGLE_CLIENT_ID,
        callback: (resp) => {
          try {
            const p = decodeJwt(resp.credential);
            const email = String(p.email || '').toLowerCase();
            const domain = email.split('@')[1] || '';
            const okAud = p.aud === CONFIG.GOOGLE_CLIENT_ID;
            const fresh = !p.exp || p.exp * 1000 > Date.now();
            if (!okAud || !fresh || !p.email_verified) { onError('That sign-in could not be checked. Try again.'); return; }
            if (!CONFIG.ALLOWED_DOMAINS.includes(domain)) {
              onError('Use your ' + CONFIG.ALLOWED_DOMAINS.map((d) => '@' + d).join(' or ') + ' account.');
              return;
            }
            onUser({ name: cleanName(p.name || email.split('@')[0]), email, domain, verified: true });
          } catch (e) { onError('Sign-in failed: ' + e.message); }
        },
        ux_mode: 'popup',
        auto_select: false,
      });
      window.google.accounts.id.renderButton(el, { theme: 'filled_blue', size: 'large', shape: 'pill', text: 'signin_with', width: 280 });
    } catch (e) { onError('Google sign-in is not available: ' + e.message); }
  };
  document.head.appendChild(s);
  return true;
}

export function nameUser(name) {
  return { name: cleanName(name), email: '', domain: '', verified: false };
}
