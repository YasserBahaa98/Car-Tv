// Shared helpers for the car screen and the phone remote.
const CarTV = {
  PEER_PREFIX: 'cartv-v1-',
  ALPHABET: 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789',

  newCode(len = 6) {
    const a = new Uint32Array(len);
    crypto.getRandomValues(a);
    return Array.from(a, n => CarTV.ALPHABET[n % CarTV.ALPHABET.length]).join('');
  },

  normCode(s) {
    return String(s || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6);
  },

  // Extracts an 11-char YouTube video id from almost any YouTube link (or a bare id).
  parseVideoId(input) {
    if (!input) return null;
    const s = String(input).trim();
    if (/^[\w-]{11}$/.test(s)) return s;
    const m = s.match(/https?:\/\/\S+/);
    let url;
    try { url = new URL(m ? m[0] : s); } catch { return null; }
    const host = url.hostname.replace(/^(www|m|music)\./, '');
    if (host === 'youtu.be') return CarTV.cleanId(url.pathname.slice(1));
    if (host === 'youtube.com' || host === 'youtube-nocookie.com') {
      const v = url.searchParams.get('v');
      if (v) return CarTV.cleanId(v);
      const p = url.pathname.match(/^\/(?:shorts|live|embed|v)\/([\w-]{11})/);
      if (p) return p[1];
    }
    return null;
  },

  parseStart(input) {
    try {
      const m = String(input).match(/https?:\/\/\S+/);
      const t = new URL(m ? m[0] : input).searchParams.get('t');
      if (!t) return 0;
      if (/^\d+$/.test(t)) return +t;
      const p = t.match(/(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s)?/);
      return (+(p[1] || 0)) * 3600 + (+(p[2] || 0)) * 60 + (+(p[3] || 0));
    } catch { return 0; }
  },

  cleanId(s) {
    const m = String(s).match(/^[\w-]{11}/);
    return m ? m[0] : null;
  },

  store: {
    get(k) { try { return localStorage.getItem(k); } catch { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch {} },
  },

  async fetchTitle(id) {
    try {
      const r = await fetch('https://www.youtube.com/oembed?format=json&url=' +
        encodeURIComponent('https://www.youtube.com/watch?v=' + id));
      if (!r.ok) return null;
      return (await r.json()).title || null;
    } catch { return null; }
  },

  thumb(id) { return `https://i.ytimg.com/vi/${id}/mqdefault.jpg`; },

  esc(s) {
    return String(s ?? '').replace(/[&<>"']/g, c =>
      ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  },
};
