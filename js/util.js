// Small helpers shared by every page.
window.U = (() => {
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  // Safe text formatting: HTML is escaped first, then a few simple codes
  // are turned on: **bold**, *italic*, __underline__, `code`, links, and
  // lines starting with "> " become a quote box.
  function inline(s) {
    return s
      .replace(/`([^`\n]+)`/g, '<code>$1</code>')
      .replace(/\*\*([^*\n]+)\*\*/g, '<b>$1</b>')
      .replace(/__([^_\n]+)__/g, '<u>$1</u>')
      .replace(/(^|[\s(])\*([^*\n]+)\*/g, '$1<i>$2</i>')
      .replace(/\bhttps?:\/\/[^\s<]+[^\s<.,;:!?)'"]/g,
        (u) => `<a href="${u}" target="_blank" rel="noopener nofollow ugc">${u}</a>`);
  }
  function fmt(text) {
    const lines = esc(text).split('\n');
    let out = '', quote = [];
    const flush = () => {
      if (!quote.length) return;
      out += `<blockquote>${quote.map(inline).join('<br>')}</blockquote>`;
      quote = [];
    };
    for (const line of lines) {
      if (line.startsWith('&gt; ') || line === '&gt;') { quote.push(line.replace(/^&gt; ?/, '')); continue; }
      flush();
      out += inline(line) + '<br>';
    }
    flush();
    return out.replace(/(<br>)+$/, '');
  }

  function ago(ts) {
    if (!ts) return '';
    const s = Math.max(0, (Date.now() - new Date(ts).getTime()) / 1000);
    if (s < 45) return 'just now';
    if (s < 3600) return Math.round(s / 60) + 'm ago';
    if (s < 86400) return Math.round(s / 3600) + 'h ago';
    if (s < 86400 * 7) return Math.round(s / 86400) + 'd ago';
    return date(ts);
  }
  const date = (ts) => new Date(ts).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' });
  const time = (ts) => new Date(ts).toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' });
  const full = (ts) => new Date(ts).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' });

  const RANKS = {
    owner: { label: 'Owner', cls: 'owner' },
    admin: { label: 'Administrator', cls: 'admin' },
    moderator: { label: 'Moderator', cls: 'mod' },
    member: { label: 'Member', cls: 'member' },
  };
  const rank = (p) => RANKS[p?.role] || RANKS.member;
  const staffEmblems = Object.freeze({
    owner: 'owner-crowned-skull.png',
    admin: 'staff-admin-crown.png',
    moderator: 'staff-moderator-crown.png',
  });
  const staffEmblem = (p) => Object.hasOwn(staffEmblems, p?.role) ? staffEmblems[p.role] : null;
  // the ranks the owner made (live: nested under profile_ranks; demo: plain)
  const customRanks = (p) => (p?.ranks || []).map((x) => x.rank || x).filter((r) => r && r.name).sort((a, b) => (a.sort - b.sort) || (a.id - b.id));
  const customBadges = (p) => customRanks(p).map((r) => `<span class="rank custom" style="--rank:${/^#[0-9a-f]{6}$/i.test(r.color) ? r.color : '#b3131b'}">${r.badge ? esc(r.badge) + ' ' : ''}${esc(r.name)}</span>`).join('');
  const badge = (p) => {
    if (!p) return '';
    if (p.role === 'member') return customBadges(p);
    const emblem = staffEmblem(p);
    return `<span class="rank ${rank(p).cls}">${emblem ? `<img class="staff-emblem" src="img/cinematic/${emblem}" alt="">` : ''}${rank(p).label}</span>` + customBadges(p);
  };

  const donorRanks = new Set(['lost-soul', 'wraith', 'phantom', 'shade', 'revenant', 'reaper', 'death', 'eternal', 'oblivion']);
  const donorArt = (p) => {
    const key = p?.game?.donator_rank?.trim().toLowerCase().replace(/\s+/g, '-');
    return donorRanks.has(key) ? `${key}-small.png` : '';
  };

  const validAvatarPhoto = (photo) => typeof photo === 'string' && photo.length <= 32768
    && /^data:image\/jpeg;base64,[A-Za-z0-9+/]+={0,2}$/.test(photo);

  function avatar(p, size = 40, online) {
    const initial = esc((p?.username || '?')[0].toUpperCase());
    const photo = validAvatarPhoto(p?.avatar_photo)
      ? `<img class="avatar-photo" src="${esc(p.avatar_photo)}" alt="">` : '';
    const color = /^#[0-9a-f]{6}$/i.test(p?.avatar_color) ? p.avatar_color : '#555';
    return `<span class="avatar" style="--s:${size}px;--c:${color}">${initial}${photo}${
      online === undefined ? '' : `<i class="dot ${online ? 'on' : ''}" data-dot="${esc(p?.id || '')}"></i>`}</span>`;
  }
  // Donator rank from the game ("Death", "Reaper", ...) in that rank's in-game colour.
  const donor = (p) => p?.game?.donator_rank
    ? `<span class="donor" style="--d:#${esc(/^[0-9a-f]{6}$/i.test(p.game.donator_color) ? p.game.donator_color : 'd4a63a')}">${donorArt(p) ? `<img src="img/ranks/${donorArt(p)}" alt="">` : ''}<span>${esc(p.game.donator_rank)}</span></span>` : '';
  // The game server updates this every minute, so an old "online" means the server is down.
  const serverUp = (s) => !!s && s.online && Date.now() - new Date(s.updated_at).getTime() < 3 * 60000;
  const inGame = (p, s) => !!p?.game?.online && serverUp(s);
  const played = (min) => min >= 60 ? `${Math.floor(min / 1440) ? Math.floor(min / 1440) + 'd ' : ''}${Math.floor(min / 60) % 24}h` : `${min || 0}m`;

  const userLink =(p) => p ? `<a class="user ${rank(p).cls}" href="#/u/${encodeURIComponent(p.username)}">${esc(p.username)}</a>` : '<span class="muted">[deleted]</span>';

  function toast(msg, kind = 'info') {
    const box = document.getElementById('toasts');
    const t = document.createElement('div');
    t.className = 'toast ' + kind;
    t.textContent = msg;
    box.appendChild(t);
    setTimeout(() => t.classList.add('out'), 3500);
    setTimeout(() => t.remove(), 4000);
  }

  const errText = (e) => (e && (e.message || e.error_description)) || String(e);

  return { esc, fmt, ago, date, time, full, rank, customRanks, badge, donor, serverUp, inGame, played, avatar, validAvatarPhoto, userLink, toast, errText };
})();
