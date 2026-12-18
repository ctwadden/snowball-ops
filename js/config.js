// Snowball Ops settings. Edit these, then push.
export const CONFIG = {
  // Google sign-in: paste the OAuth "Web client ID" here (see README, step "Google sign-in").
  // Leave empty and the game uses the typed-name sign-in only.
  GOOGLE_CLIENT_ID: '',
  // Only these Google accounts can use "Sign in with Google".
  ALLOWED_DOMAINS: ['gnspes.ca', 'hrce.ca'],
  // true = typed-name players can't join at all (only use once you know Google sign-in works at school).
  REQUIRE_SCHOOL_SIGNIN: false,
  // Room codes become PeerJS ids with this prefix (keeps our rooms apart from other PeerJS users).
  PEER_PREFIX: 'snowops-gn-v1-',
  ROUND_SECONDS_DEFAULT: 300,
  MAX_PLAYERS: 12,
};
