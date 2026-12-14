// DEMO backend: used while js/config.js has no Supabase keys.
// Everything is saved in this browser only (localStorage), so nobody else
// sees it. Open the site in two tabs, log in as two different accounts and
// you can chat between them. "ShadowBot" is always online and replies.
window.makeDemoBackend = () => {
  const KEY = 'sod_demo_v3';
  const bc = 'BroadcastChannel' in window ? new BroadcastChannel('sod_demo') : null;
  const tabId = Math.random().toString(36).slice(2);
  const BOT = 'bot-shadow';
  let me = null, liveHandlers = null, authCb = null;
  const seen = {};          // uid -> last heartbeat time (other tabs)
  const delay = (ms = 60) => new Promise((r) => setTimeout(r, ms));
  const now = () => new Date().toISOString();
  const beta = () => JSON.parse(localStorage.getItem('sod_demo_beta') || '{"testers":[],"assigned":[],"events":[],"custom":[]}');
  const betaSave = (b) => localStorage.setItem('sod_demo_beta', JSON.stringify(b));
  const demoSections = [{ id: 'demo', title: 'Demo section', tag: 'Demo', intro: 'Demo steps.', tests: [{ id: 'demo-1', do: 'Click <b>Works</b>.', should: 'It turns green.' }, { id: 'demo-2', do: 'Click <b>Broken</b>.', should: 'A note box opens.' }] }];
  const ago = (min) => new Date(Date.now() - min * 60000).toISOString();

  function seed() {
    const u = (id, username, role, color, bio, mins) => ({ id, username, role, avatar_color: color, bio, signature: '',
      status: 'active', game_username: username, created_at: ago(mins), last_seen: ago(5), email: username.toLowerCase() + '@demo.local', password: 'demo123' });
    const db = {
      seq: 100,
      users: [
        u('u-shadow', 'Shadow', 'owner', '#b3131b', 'Owner of Shadow of Death. Only donate to Shadow!', 60 * 24 * 30),
        u('u-kage', 'Kagemaru', 'admin', '#6b2fb3', 'Admin. Bossing all day.', 60 * 24 * 25),
        u(BOT, 'ShadowBot', 'moderator', '#d4a63a', 'I am the demo helper bot. Message me in the chat bar!', 60 * 24 * 20),
        u('u-grim', 'IronGrim', 'member', '#2f7bb3', 'Ironman. No trading, no problem.', 60 * 24 * 3),
        u('u-lily', 'LilyReaper', 'member', '#2fb37a', 'Skiller. 99 Woodcutting at the Halloween tree.', 60 * 10),
      ],
      categories: [
        ['Shadow of Death', 'Announcements', 'Official news from the Shadow of Death team.', '📢', true],
        ['Shadow of Death', 'Updates & Patch Notes', 'Every new feature, change and fix.', '📜', true],
        ['Shadow of Death', 'Events', 'Double XP weekends, boss events, competitions.', '🎉', false],
        ['Community', 'General Discussion', 'Talk about anything Shadow of Death.', '💬', false],
        ['Community', 'Introductions', 'New here? Say hello!', '👋', false],
        ['Community', 'Drops & Achievements', 'Show off your best drops, maxed stats and pets.', '🏆', false],
        ['Community', 'Off-topic', 'Anything not about the game.', '☕', false],
        ['Game', 'Guides', 'Money making, bossing, skilling and starter guides.', '📖', false],
        ['Game', 'Suggestions', 'Ideas to make Shadow of Death better.', '💡', false],
        ['Game', 'Buying & Selling', 'Trade items and gold with other players.', '💰', false],
        ['Support', 'Help & Questions', 'Stuck? Ask the community.', '❓', false],
        ['Support', 'Bug Reports', 'Found something broken? Tell us how to make it happen.', '🐞', false],
        ['Support', 'Appeals', 'Banned or muted? Appeal here.', '⚖️', false],
      ].map(([section, name, description, icon, staff_only], i) => ({ id: i + 1, section, name, description, icon, sort: (i + 1) * 10, staff_only })),
      threads: [], posts: [], wall: [], likes: [], comments: [], requests: [], messages: [],
    };
    // Pretend game data, like the game server sends on the live site.
    const game = (id, staff, donor, color, cb, total, mins, online) => {
      const user = db.users.find((x) => x.id === id);
      user.game = { game_username: user.username.toLowerCase(), display_name: user.username, staff_rank: staff, donator_rank: donor,
        donator_color: color, combat_level: cb, total_level: total, time_played_min: mins, online, last_seen: ago(online ? 1 : 300) };
    };
    game('u-shadow', 'owner', '', '', 138, 2496, 5400, true);
    game('u-kage', 'admin', 'Death', 'e8c45c', 126, 2210, 3900, false);
    game('u-grim', 'player', '', '', 97, 1650, 1200, true);
    game('u-lily', 'player', 'Wraith', '9ec9ff', 54, 1820, 2300, false);
    const thread =(cat, author, title, body, mins, replies = [], extra = {}) => {
      const id = ++db.seq;
      db.threads.push({ id, category_id: cat, author_id: author, title, pinned: false, locked: false, view_count: 10 + replies.length * 7, created_at: ago(mins), ...extra });
      db.posts.push({ id: ++db.seq, thread_id: id, author_id: author, body, created_at: ago(mins), edited_at: null });
      replies.forEach(([a, b, m]) => db.posts.push({ id: ++db.seq, thread_id: id, author_id: a, body: b, created_at: ago(m), edited_at: null }));
    };
    thread(1, 'u-shadow', 'Welcome to the Shadow of Death forums!',
      'Welcome everyone!\n\nThis is the new home of the **Shadow of Death** community. Make an account, say hi in *Introductions*, add your friends and use the chat bar at the bottom of the screen to talk instantly.\n\nPlease read the rules before posting. Have fun!',
      60 * 24 * 2, [['u-kage', 'Looks great, nice work!', 60 * 24], ['u-lily', 'Love the chat bar :D', 60 * 5]], { pinned: true });
    thread(2, 'u-shadow', 'Update: Custom items, Quests panel and Blackjack',
      'Big update today:\n\n**NEW** Quests panel - `::quests`\n**NEW** Blackjack - `::blackjack name amount`\n**NEW** Custom items made in the Server Manager\n\nFull list in the patch notes.', 60 * 30);
    thread(4, 'u-grim', 'Best money making for ironmen?', 'What is everyone doing for money as an ironman? Skilling contracts seem good.',
      60 * 8, [['u-kage', '> Skilling contracts seem good.\nThey are! Elite contracts pay 10-35M each.', 60 * 3]]);
    thread(5, 'u-lily', 'Hi from LilyReaper', 'Hey all, I mostly skill. Add me!', 60 * 9);
    thread(8, 'u-kage', '[Guide] Theatre of Blood for beginners', 'Gear, inventory and what each boss does. Scythe drop is about 1 in 95 now.', 60 * 24 * 4);
    thread(12, 'u-grim', 'Item pictures blank after switching graphics', 'Fixed in the last update, can be locked.', 60 * 24 * 6, [], { locked: true });
    const wall = (author, owner, body, mins, likes = [], comments = []) => {
      const id = ++db.seq;
      db.wall.push({ id, author_id: author, wall_owner_id: owner, body, created_at: ago(mins) });
      likes.forEach((l) => db.likes.push({ post_id: id, user_id: l }));
      comments.forEach(([a, b, m]) => db.comments.push({ id: ++db.seq, post_id: id, author_id: a, body: b, created_at: ago(m) }));
    };
    wall('u-lily', 'u-lily', 'Just got a Legendary chest from the Halloween AFK tree!!! 🎃', 50, ['u-kage', 'u-grim'], [['u-grim', 'No way, gz!', 40]]);
    wall('u-kage', 'u-kage', 'Double XP this weekend - who is grinding Slayer with me?', 60 * 6, ['u-shadow']);
    wall('u-shadow', 'u-shadow', 'The new website is up. Tell your friends!', 60 * 26, ['u-kage', 'u-lily', 'u-grim']);
    db.requests.push({ id: ++db.seq, from_id: 'u-shadow', to_id: 'u-kage', status: 'accepted', created_at: ago(9000), responded_at: ago(9000) });
    db.requests.push({ id: ++db.seq, from_id: 'u-grim', to_id: 'u-lily', status: 'accepted', created_at: ago(900), responded_at: ago(900) });
    return db;
  }

  const rankExamples = [
    ['lost-soul', 'Lost Soul', 'LostSoulDemo', 'b8b8b8'],
    ['wraith', 'Wraith', 'WraithDemo', '9ec9ff'],
    ['phantom', 'Phantom', 'PhantomDemo', 'b072e6'],
    ['shade', 'Shade', 'ShadeDemo', '2fb5a8'],
    ['revenant', 'Revenant', 'RevenantDemo', 'e0602a'],
    ['reaper', 'Reaper', 'ReaperDemo', 'ff2a2a'],
    ['death', 'Death', 'DeathDemo', 'e8c45c'],
    ['eternal', 'Eternal', 'EternalDemo', 'b8f4ff'],
    ['oblivion', 'Oblivion', 'OblivionDemo', 'a66bff'],
    ['death-veteran', 'Death', 'CinderKnight', 'e8c45c'],
  ];

  function withDemoExamples(data) {
    if (!data.messages.some((message) => message.id === 90)) {
      data.messages.push({
        id: 90, sender_id: 'u-kage', recipient_id: 'u-shadow',
        body: 'Hey Shadow! The new designs are ready for review.', created_at: ago(25), read_at: null,
      });
    }
    const owner = data.users.find((user) => user.id === 'u-shadow');
    if (owner?.game?.donator_rank) {
      owner.game.donator_rank = '';
      owner.game.donator_color = '';
    }
    const ids = new Set(data.users.map((user) => user.id));
    const names = new Set(data.users.map((user) => user.username.toLowerCase()));
    rankExamples.forEach(([key, rank, preferredName, color], index) => {
      const id = 'demo-rank-' + key;
      if (ids.has(id)) return;
      let username = preferredName;
      for (let serial = 2; names.has(username.toLowerCase()); serial++) {
        const suffix = '-' + serial;
        username = preferredName.slice(0, 12 - suffix.length) + suffix;
      }
      names.add(username.toLowerCase());
      const gameName = username.toLowerCase();
      data.users.push({
        id, username, role: 'member', status: 'active', avatar_color: '#' + color,
        bio: `Demo profile for the ${rank} rank.`, signature: '', game_username: gameName,
        created_at: new Date(Date.UTC(2024, 0, 9 - index)).toISOString(), last_seen: null,
        game: {
          game_username: gameName, display_name: username, staff_rank: 'player',
          donator_rank: rank, donator_color: color, combat_level: 50 + index * 11,
          total_level: 950 + index * 175, time_played_min: 180 + index * 320, online: false,
        },
      });
    });
    return data;
  }

  const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || null; } catch { return null; } };
  let cache = withDemoExamples(load() || seed());
  const db = () => (cache = withDemoExamples(load() || cache));
  const save = (d) => { cache = d; try { localStorage.setItem(KEY, JSON.stringify(d)); } catch { /* full or blocked */ } };
  // custom ranks and board permissions, the demo copy of supabase/ranks.sql
  const BUILTIN = [['guest', 'Visitors', '#8a8a8a'], ['member', 'Members', '#b9aeb2'], ['moderator', 'Moderators', '#2fb37a'], ['admin', 'Administrators', '#e0602a']];
  const defaultPerms = (d, c) => d.ranks.filter((r) => r.builtin).forEach((r) => {
    if (!d.perms.some((p) => p.category_id === c.id && p.rank_id === r.id)) d.perms.push({ category_id: c.id, rank_id: r.id, can_see: true,
      can_post: r.builtin === 'guest' ? false : r.builtin === 'member' ? !c.staff_only : true, can_reply: r.builtin !== 'guest', can_mod: r.builtin === 'moderator' || r.builtin === 'admin' });
  });
  function withRanks(d) {
    if (!d.ranks) {
      d.ranks = BUILTIN.map(([builtin, name, color], i) => ({ id: i + 1, builtin, name, color, badge: '', sort: i + 1, can_ban: i > 1 }));
      d.perms = []; d.profileRanks = [];
    }
    d.categories.forEach((c) => defaultPerms(d, c));
    return d;
  }
  const can = (d, cat, what, who = me) => {
    if (who?.role === 'owner') return true;
    return d.perms.some((p) => {
      if (p.category_id !== +cat || !p['can_' + what]) return false;
      const r = d.ranks.find((x) => x.id === p.rank_id);
      if (r?.builtin === 'guest') return true;
      if (!who || (what !== 'see' && who.status !== 'active')) return false;
      return r && (r.builtin === 'member' || r.builtin === who.role || d.profileRanks.some((x) => x.profile_id === who.id && x.rank_id === r.id));
    });
  };
  const canBan = (d) => !!me && (me.role === 'owner' || d.ranks.some((r) => r.can_ban && (r.builtin === me.role || d.profileRanks.some((x) => x.profile_id === me.id && x.rank_id === r.id))));
  const ownerOnly = () => { if (me?.role !== 'owner') throw new Error('Only the owner can do that.'); };
  const pub = (u) => {
    if (!u) return null;
    const { password, email, ...p } = u;
    const d = withRanks(cache);
    p.ranks = d.profileRanks.filter((x) => x.profile_id === u.id).map((x) => d.ranks.find((r) => r.id === x.rank_id)).filter(Boolean);
    return p;
  };
  const prof = (d, id) => pub(d.users.find((u) => u.id === id));
  const need = () => { if (!me) throw new Error('Log in first.'); if (me.status === 'banned') throw new Error('Your account is banned.'); };
  const isStaff = (p = me) => p && ['moderator', 'admin', 'owner'].includes(p.role);
  const emit = (msg) => { bc?.postMessage(msg); };
  const areFriends = (d, a, b) => d.requests.some((r) => r.status === 'accepted' &&
    ((r.from_id === a && r.to_id === b) || (r.from_id === b && r.to_id === a)));
  const page = (rows, p, size) => ({ rows: rows.slice(p * size, p * size + size), total: rows.length });
  const threadView = (d, t) => {
    const posts = d.posts.filter((p) => p.thread_id === t.id).sort((a, b) => a.created_at.localeCompare(b.created_at));
    const last = posts[posts.length - 1];
    return { ...t, reply_count: Math.max(posts.length - 1, 0), last_post_at: last?.created_at || t.created_at,
      last_post_by: last?.author_id, author: prof(d, t.author_id), last_poster: prof(d, last?.author_id) };
  };

  function refreshMe() {
    const id = sessionStorage.getItem('sod_demo_uid');
    const u = id && db().users.find((x) => x.id === id);
    me = u ? { ...pub(u), email: u.email } : null;
    return me;
  }

  // Other tabs tell us about new messages / friend changes / who is online.
  bc && (bc.onmessage = ({ data }) => {
    if (data.type === 'hb') seen[data.uid] = Date.now();
    if (data.type === 'bye') delete seen[data.uid];
    if (!liveHandlers || !me) return;
    if (data.type === 'msg' && data.msg.recipient_id === me.id) liveHandlers.onMessage(data.msg);
    if (data.type === 'friends' && data.ids.includes(me.id)) liveHandlers.onFriends();
    if (data.type === 'typing' && data.to === me.id) liveHandlers.onTyping(data.from);
  });
  setInterval(() => { if (me) emit({ type: 'hb', uid: me.id }); pushPresence(); }, 4000);
  addEventListener('pagehide', () => me && emit({ type: 'bye', uid: me.id }));
  function online() {
    const s = new Set([BOT, ...Object.keys(seen).filter((k) => Date.now() - seen[k] < 10000)]);
    if (me) s.add(me.id);
    return s;
  }
  function pushPresence() { liveHandlers?.onPresence(online()); }

  function botReply(to, text) {
    const lines = [
      'Hey! I am ShadowBot. This is demo mode, so messages only live in your browser.',
      'Tip: open the site in a second tab, log in as Kagemaru (password demo123) and chat with yourself!',
      'Once Supabase keys go in js/config.js, chat works for real between players.',
      'Nice! Messages pop up instantly here, just like Facebook chat used to.',
    ];
    const n = db().messages.filter((m) => m.sender_id === BOT && m.recipient_id === to).length;
    const reply = /hi|hey|hello|yo/i.test(text) && n === 0 ? lines[0] : lines[Math.min(n, lines.length - 1)];
    setTimeout(() => liveHandlers?.onTyping(BOT), 400);
    setTimeout(() => {
      const d = db();
      const msg = { id: ++d.seq, sender_id: BOT, recipient_id: to, body: reply, created_at: now(), read_at: null };
      d.messages.push(msg); save(d);
      if (me?.id === to) liveHandlers?.onMessage(msg);
    }, 1600);
  }

  const api = {
    mode: 'demo',
    supportsAvatarPhotos: () => true,

    async init() { return refreshMe(); },
    me: () => me,
    onAuthChange(cb) { authCb = cb; },
    async usernameAvailable(name) {
      return !db().users.some((u) => u.username.toLowerCase() === name.toLowerCase());
    },
    async signUp({ username, email, password }) {
      await delay();
      const d = db();
      if (!(await api.usernameAvailable(username))) throw new Error('That username is taken.');
      if (d.users.some((u) => u.email?.toLowerCase() === email.toLowerCase())) throw new Error('That email already has an account.');
      const id = 'u-' + (++d.seq);
      d.users.push({ id, username, role: 'member', avatar_color: '#b3131b', bio: '', signature: '', status: 'active',
        game_username: null, created_at: now(), last_seen: now(), email, password });
      // Demo only: everyone starts as friends with ShadowBot so the chat has someone in it.
      d.requests.push({ id: ++d.seq, from_id: BOT, to_id: id, status: 'accepted', created_at: now(), responded_at: now() });
      save(d);
      sessionStorage.setItem('sod_demo_uid', id);
      refreshMe(); authCb?.(me);
      return { needsConfirm: false };
    },
    async signIn({ login, password }) {
      await delay();
      const l = login.trim().toLowerCase();
      const u = db().users.find((x) => x.password && (x.email.toLowerCase() === l || x.username.toLowerCase() === l) && x.id !== BOT);
      if (!u || u.password !== password) throw new Error('Wrong email or password.');
      sessionStorage.setItem('sod_demo_uid', u.id);
      refreshMe(); authCb?.(me);
      return me;
    },
    async signOut() { emit({ type: 'bye', uid: me?.id }); sessionStorage.removeItem('sod_demo_uid'); me = null; authCb?.(null); },
    async resetPassword() { await delay(); },
    async changePassword(password) {
      need(); const d = db(); d.users.find((u) => u.id === me.id).password = password; save(d);
    },
    async changeEmail(email) {
      need(); const d = db(); d.users.find((u) => u.id === me.id).email = email; save(d); me.email = email;
    },
    async finishSignup(email) {
      need(); const d = db(); const u = d.users.find((x) => x.id === me.id);
      u.email = email; u.status = 'active'; save(d); refreshMe();
      return { needsConfirm: false };
    },

    async profile(username) { await delay(20); return pub(db().users.find((u) => u.username.toLowerCase() === username.toLowerCase())); },
    async profilesByIds(ids) { const d = db(); return ids.map((id) => prof(d, id)).filter(Boolean); },
    async updateProfile(fields) {
      need();
      const d = db();
      if (fields.username && d.users.some((u) => u.id !== me.id && u.username.toLowerCase() === fields.username.toLowerCase()))
        throw new Error('That username is taken.');
      const u = d.users.find((x) => x.id === me.id);
      ['username', 'bio', 'signature', 'avatar_color', 'avatar_photo'].forEach((k) => { if (k in fields) u[k] = fields[k]; });
      save(d); refreshMe();
      return pub(u);
    },
    async setRole(id, role) {
      if (me?.role !== 'owner') throw new Error('Only the owner can change ranks.');
      const d = db(); d.users.find((u) => u.id === id).role = role; save(d);
    },
    async setBanned(id, banned) {
      const d = withRanks(db()), u = d.users.find((x) => x.id === id);
      if (!canBan(d) || (me.role !== 'owner' && u.role !== 'member')) throw new Error('Your rank can\'t ban.');
      u.status = banned ? 'banned' : 'active'; save(d);
    },
    ranksReady: () => true,
    async ranks() { return [...withRanks(db()).ranks].sort((a, b) => (a.sort - b.sort) || (a.id - b.id)); },
    async saveRank(rank) {
      ownerOnly(); const d = withRanks(db());
      if (d.ranks.some((r) => r.id !== rank.id && r.name.toLowerCase() === rank.name.toLowerCase())) throw new Error('There is already a rank with that name.');
      if (rank.id) Object.assign(d.ranks.find((r) => r.id === rank.id), rank);
      else d.ranks.push({ ...rank, id: Math.max(...d.ranks.map((r) => r.id)) + 1, builtin: null });
      save(d);
    },
    async deleteRank(id) {
      ownerOnly(); const d = withRanks(db());
      d.ranks = d.ranks.filter((r) => r.id !== id); d.profileRanks = d.profileRanks.filter((x) => x.rank_id !== id);
      d.perms = d.perms.filter((p) => p.rank_id !== id); save(d);
    },
    async setProfileRank(pid, rid, on) {
      ownerOnly(); const d = withRanks(db());
      d.profileRanks = d.profileRanks.filter((x) => !(x.profile_id === pid && x.rank_id === rid));
      if (on) d.profileRanks.push({ profile_id: pid, rank_id: rid });
      save(d);
    },
    async boardPerms() { return withRanks(db()).perms.map((p) => ({ ...p })); },
    async saveBoardPerm(row) {
      ownerOnly(); const d = withRanks(db());
      d.perms = d.perms.filter((p) => !(p.category_id === row.category_id && p.rank_id === row.rank_id));
      d.perms.push({ ...row }); save(d);
    },
    async myBoardPerms() {
      const d = withRanks(db());
      return d.categories.map((c) => ({ category_id: c.id, can_see: can(d, c.id, 'see'), can_post: can(d, c.id, 'post'), can_reply: can(d, c.id, 'reply'), can_mod: can(d, c.id, 'mod') }));
    },
    async canBan() { return canBan(withRanks(db())); },
    async categories() { return [...withRanks(db()).categories].sort((a, b) => (a.sort - b.sort) || (a.id - b.id)); },
    async saveCategory(board) {
      ownerOnly(); const d = withRanks(db());
      if (board.id) Object.assign(d.categories.find((c) => c.id === board.id), board);
      else d.categories.push({ staff_only: false, ...board, id: Math.max(0, ...d.categories.map((c) => c.id)) + 1 });
      save(withRanks(d));
    },
    async deleteCategory(id) {
      ownerOnly(); const d = withRanks(db());
      const gone = new Set(d.threads.filter((t) => t.category_id === id).map((t) => t.id));
      d.categories = d.categories.filter((c) => c.id !== id); d.threads = d.threads.filter((t) => !gone.has(t.id));
      d.posts = d.posts.filter((p) => !gone.has(p.thread_id)); d.perms = d.perms.filter((p) => p.category_id !== id); save(d);
    },
    async moveThreads(from, to) { ownerOnly(); const d = withRanks(db()); d.threads.forEach((t) => { if (t.category_id === from) t.category_id = to; }); save(d); },
    async members({ search = '', page: p = 0, size = 30 } = {}) {
      await delay(20);
      const rows = db().users.filter((u) => u.username.toLowerCase().includes(search.toLowerCase()))
        .sort((a, b) => b.created_at.localeCompare(a.created_at)).map(pub);
      return page(rows, p, size);
    },
    async touch() {},

    async usernameStatus(name) { return (await api.usernameAvailable(name)) ? 'free' : 'taken'; },
    async linkGame() { throw new Error('Demo mode: linking a game account works on the live site.'); },
    async checkLinkCode() { return null; },
    async unlinkGame() { throw new Error('Demo mode: linking a game account works on the live site.'); },
    async highscores() {
      const people = [['Kagemaru', 'normal', 'Normal', 0], ['Valorcall97', 'normal', 'Normal', 0], ['Redtester', 'normal', 'Normal', 0], ['Test1', 'normal', 'Normal', 0],
        ['Ironclad', 'ironman', 'Ironman', 1], ['Lonewolf', 'ironman', 'Ironman', 1], ['Speedy', 'easy', 'Easy', 2]];
      return people.map(([name, key, mode, order], n) => {
        const levels = Array.from({ length: 25 }, (_, i) => Math.max(1, 99 - ((n * 13 + i * 7) % 60)));
        const xp = levels.map((l) => Math.floor(Math.pow(1.105, l) * 80 + l * 300));
        return { game_username: name.toLowerCase(), display_name: name, mode_key: key, mode_name: mode, mode_order: order,
          total_level: levels.reduce((a, b) => a + b, 0), total_xp: xp.reduce((a, b) => a + b, 0), levels, xp, updated_at: now() };
      });
    },
    // Beta testers, demo version (this browser only).
    async betaSelf() { return me ? beta().testers.find((t) => t.profile_id === me.id) || null : null; },
    async betaTesters() { return beta().testers; },
    async betaIsTester(id) { return beta().testers.some((t) => t.profile_id === id); },
    async betaTesterOf(id) { return beta().testers.find((t) => t.profile_id === id) || null; },
    async betaSetTester(id, game) {
      const b = beta(); b.testers = b.testers.filter((t) => t.profile_id !== id);
      if (game) b.testers.push({ profile_id: id, game_username: game, username: db().users.find((u) => u.id === id).username });
      betaSave(b);
    },
    async betaAssignments() { return beta().assigned; },
    async betaAssign(id, ids, on) {
      const b = beta();
      if (on && b.assigned.some((a) => a.profile_id !== id && ids.includes(a.test_id))) throw new Error('Somebody else already has that step. Unassign it first.'); b.assigned = b.assigned.filter((a) => a.profile_id !== id || !ids.includes(a.test_id));
      if (on) ids.forEach((t) => b.assigned.push({ profile_id: id, test_id: t }));
      betaSave(b);
    },
    async betaEvents() { const b = beta(); return me?.role === 'owner' ? b.events : b.events.filter((e) => e.profile_id === me?.id); },
    async betaAddEvent(row) { const b = beta(); b.events.push({ note: '', prio: '', ...row, id: b.events.length + 1, who: me.username, created_at: now() }); betaSave(b); },
    async betaCustomTests() { return beta().custom; },
    async betaAddCustomTest(r) { const b = beta(); b.custom.push({ id: r.id, section: r.section, do: r.do_text, should: r.should_text, kit: r.kit }); betaSave(b); },
    async betaDeleteCustomTest(id) { const b = beta(); b.custom = b.custom.filter((c) => c.id !== id); betaSave(b); },
    async betaMyTests() {
      const b = beta(), mine = new Set(b.assigned.filter((a) => a.profile_id === me?.id).map((a) => a.test_id));
      return { sections: demoSections.map((s) => ({ ...s, tests: s.tests.filter((t) => mine.has(t.id)) })).filter((s) => s.tests.length), custom: b.custom.filter((c) => mine.has(c.id)) };
    },
    async serverStatus() { return { online: true, players: 3, uptime_min: 754, updated_at: now() }; },
    // Demo mode has no owner patch notes: they only live in the real database.
    async saveOwnerDoc(key, html) { localStorage.setItem('demo-owner-doc-' + key, html); },
    async ownerDoc(key) {
      if (me?.role === 'owner' && key === 'feature-tests') return { html: JSON.stringify({ sections: demoSections }), updated_at: now() };
      if (me?.role === 'owner' && key === 'feature-test-marks') { const v = localStorage.getItem('demo-owner-doc-' + key); return v ? { html: v, updated_at: now() } : null; }
      if (me?.role !== 'owner' || key !== 'patch-notes') return null;
      return {
        html: `<div class="update"><h2>Demo patch notes</h2>
          <section id="website-preview"><h3>Website preview</h3>
            <ul><li><span class="tag changed">Changed</span> Updated the styling of the notes archive.</li></ul>
          </section>
          <section id="owner-view"><h3>Owner view</h3>
            <ul><li><span class="tag new">New</span> Sample notes for reviewing the private layout in demo mode.</li></ul>
          </section>
        </div>`,
      };
    },

    async forumIndex() {
      await delay(20);
      const d = db();
      withRanks(d);
      return d.categories.filter((c) => can(d, c.id, 'see')).sort((a, b) => a.sort - b.sort).map((c) => {
        const ts = d.threads.filter((t) => t.category_id === c.id).map((t) => threadView(d, t))
          .sort((a, b) => b.last_post_at.localeCompare(a.last_post_at));
        const lt = ts[0];
        return { ...c, thread_count: ts.length, post_count: ts.reduce((n, t) => n + t.reply_count + 1, 0),
          last_thread_id: lt?.id, last_thread_title: lt?.title, last_post_at: lt?.last_post_at, last_post_username: lt?.last_poster?.username };
      });
    },
    async category(id) { const d = withRanks(db()); return can(d, id, 'see') ? d.categories.find((c) => c.id === +id) : null; },
    async threads(catId, p = 0, size = 25) {
      await delay(20);
      const d = db();
      withRanks(d);
      const rows = d.threads.filter((t) => t.category_id === +catId && can(d, t.category_id, 'see')).map((t) => threadView(d, t))
        .sort((a, b) => (b.pinned - a.pinned) || b.last_post_at.localeCompare(a.last_post_at));
      return page(rows, p, size);
    },
    async recentThreads(n = 6, catId) {
      const d = db();
      withRanks(d);
      return d.threads.filter((t) => (!catId || t.category_id === catId) && can(d, t.category_id, 'see')).map((t) => ({ ...threadView(d, t),
        category: d.categories.find((c) => c.id === t.category_id) }))
        .sort((a, b) => catId ? b.created_at.localeCompare(a.created_at) : b.last_post_at.localeCompare(a.last_post_at)).slice(0, n);
    },
    async threadsBy(userId, n = 10) {
      const d = db();
      withRanks(d);
      return d.threads.filter((t) => t.author_id === userId && can(d, t.category_id, 'see')).map((t) => ({ ...threadView(d, t),
        category: d.categories.find((c) => c.id === t.category_id) }))
        .sort((a, b) => b.created_at.localeCompare(a.created_at)).slice(0, n);
    },
    async thread(id) {
      await delay(20);
      const d = db();
      const t = d.threads.find((x) => x.id === +id);
      if (!t || !can(withRanks(d), t.category_id, 'see')) return null;
      t.view_count++; save(d);
      return { ...threadView(d, t), category: d.categories.find((c) => c.id === t.category_id) };
    },
    async posts(threadId, p = 0, size = 15) {
      const d = db();
      const rows = d.posts.filter((x) => x.thread_id === +threadId).sort((a, b) => a.created_at.localeCompare(b.created_at))
        .map((x) => ({ ...x, author: prof(d, x.author_id) }));
      return page(rows, p, size);
    },
    async postCounts(ids) {
      const d = db();
      return Object.fromEntries(ids.map((id) => [id, d.posts.filter((p) => p.author_id === id).length]));
    },
    async createThread(catId, title, body) {
      need(); await delay();
      const d = db();
      if (!can(withRanks(d), catId, 'post')) throw new Error('Your rank can\'t start threads in this forum.');
      const id = ++d.seq;
      d.threads.push({ id, category_id: +catId, author_id: me.id, title: title.trim(), pinned: false, locked: false, view_count: 0, created_at: now() });
      d.posts.push({ id: ++d.seq, thread_id: id, author_id: me.id, body, created_at: now(), edited_at: null });
      save(d);
      return id;
    },
    async reply(threadId, body) {
      need(); await delay();
      const d = db();
      const th = d.threads.find((t) => t.id === +threadId);
      if (!can(withRanks(d), th.category_id, 'reply')) throw new Error('Your rank can\'t reply in this forum.');
      if (th.locked && !can(d, th.category_id, 'mod')) throw new Error('This thread is locked.');
      const post = { id: ++d.seq, thread_id: +threadId, author_id: me.id, body, created_at: now(), edited_at: null };
      d.posts.push(post); save(d);
      return post;
    },
    async editPost(id, body) {
      need(); const d = db(); const p = d.posts.find((x) => x.id === id);
      if (p.author_id !== me.id && !can(withRanks(d), d.threads.find((t) => t.id === p.thread_id).category_id, 'mod')) throw new Error('Not your post.');
      p.body = body; p.edited_at = now(); save(d);
    },
    async deletePost(id) {
      need(); const d = db(); const p = d.posts.find((x) => x.id === id);
      if (p.author_id !== me.id && !can(withRanks(d), d.threads.find((t) => t.id === p.thread_id).category_id, 'mod')) throw new Error('Not your post.');
      d.posts = d.posts.filter((x) => x.id !== id); save(d);
    },
    async setThread(id, fields) {
      const d = withRanks(db()), th = d.threads.find((t) => t.id === id);
      if (!me || !can(d, th.category_id, 'mod')) throw new Error('Your rank can\'t do that here.');
      Object.assign(th, fields); save(d);
    },
    async deleteThread(id) {
      need(); const d = db();
      const t = threadView(d, d.threads.find((x) => x.id === id));
      if (!can(withRanks(d), t.category_id, 'mod') && !(t.author_id === me.id && t.reply_count === 0)) throw new Error('Only staff can delete threads with replies.');
      d.threads = d.threads.filter((x) => x.id !== id); d.posts = d.posts.filter((p) => p.thread_id !== id); save(d);
    },
    async stats() {
      const d = db();
      const newest = [...d.users].sort((a, b) => b.created_at.localeCompare(a.created_at))[0];
      return { members: d.users.length, threads: d.threads.length, posts: d.posts.length, newest: pub(newest) };
    },

    async feed({ wallOwner, page: p = 0, size = 15 } = {}) {
      await delay(20);
      const d = db();
      return d.wall.filter((w) => !wallOwner || w.wall_owner_id === wallOwner)
        .sort((a, b) => b.created_at.localeCompare(a.created_at)).slice(p * size, p * size + size)
        .map((w) => {
          const likes = d.likes.filter((l) => l.post_id === w.id);
          const comments = d.comments.filter((c) => c.post_id === w.id).sort((a, b) => a.created_at.localeCompare(b.created_at))
            .map((c) => ({ ...c, author: prof(d, c.author_id) }));
          return { ...w, author: prof(d, w.author_id), wall_owner: prof(d, w.wall_owner_id), like_count: likes.length,
            liked_by_me: !!me && likes.some((l) => l.user_id === me.id), comment_count: comments.length, comments };
        });
    },
    async createWallPost(body, wallOwnerId) {
      need(); const d = db();
      const owner = wallOwnerId || me.id;
      if (owner !== me.id && !areFriends(d, me.id, owner)) throw new Error('You can only post on your friends\' walls.');
      d.wall.push({ id: ++d.seq, author_id: me.id, wall_owner_id: owner, body, created_at: now() }); save(d);
    },
    async deleteWallPost(id) {
      need(); const d = db(); const w = d.wall.find((x) => x.id === id);
      if (![w.author_id, w.wall_owner_id].includes(me.id) && !isStaff()) throw new Error('Not your post.');
      d.wall = d.wall.filter((x) => x.id !== id); save(d);
    },
    async like(postId, on) {
      need(); const d = db();
      d.likes = d.likes.filter((l) => !(l.post_id === postId && l.user_id === me.id));
      if (on) d.likes.push({ post_id: postId, user_id: me.id });
      save(d);
    },
    async comment(postId, body) {
      need(); const d = db(); d.comments.push({ id: ++d.seq, post_id: postId, author_id: me.id, body, created_at: now() }); save(d);
    },
    async deleteComment(id) {
      need(); const d = db(); d.comments = d.comments.filter((c) => c.id !== id); save(d);
    },

    async friends() {
      if (!me) return [];
      const d = db();
      return d.requests.filter((r) => r.status === 'accepted' && (r.from_id === me.id || r.to_id === me.id))
        .map((r) => ({ id: r.id, since: r.responded_at, profile: prof(d, r.from_id === me.id ? r.to_id : r.from_id) }))
        .filter((f) => f.profile).sort((a, b) => a.profile.username.localeCompare(b.profile.username));
    },
    async requests() {
      if (!me) return { incoming: [], outgoing: [] };
      const d = db();
      const rows = d.requests.filter((r) => r.status === 'pending').map((r) => ({ ...r, from: prof(d, r.from_id), to: prof(d, r.to_id) }));
      return { incoming: rows.filter((r) => r.to_id === me.id), outgoing: rows.filter((r) => r.from_id === me.id) };
    },
    async relation(otherId) {
      const r = db().requests.find((x) => (x.from_id === me.id && x.to_id === otherId) || (x.from_id === otherId && x.to_id === me.id));
      if (!r) return { state: 'none' };
      if (r.status === 'accepted') return { state: 'friends', id: r.id };
      return { state: r.from_id === me.id ? 'sent' : 'received', id: r.id };
    },
    async sendRequest(toId) {
      need(); const d = db();
      if ((await api.relation(toId)).state !== 'none') throw new Error('There is already a friend request between you two.');
      d.requests.push({ id: ++d.seq, from_id: me.id, to_id: toId, status: 'pending', created_at: now(), responded_at: null });
      save(d); emit({ type: 'friends', ids: [toId] });
      if (toId === BOT) setTimeout(() => api.acceptRequest(d.seq, true), 800);
    },
    async acceptRequest(id, asBot) {
      const d = db(); const r = d.requests.find((x) => x.id === id);
      if (!r || (!asBot && r.to_id !== me?.id)) throw new Error('Request not found.');
      r.status = 'accepted'; r.responded_at = now(); save(d);
      emit({ type: 'friends', ids: [r.from_id, r.to_id] });
      if (asBot) liveHandlers?.onFriends();
    },
    async removeRequest(id) {
      const d = db(); const r = d.requests.find((x) => x.id === id);
      if (!r) return;
      d.requests = d.requests.filter((x) => x.id !== id); save(d);
      emit({ type: 'friends', ids: [r.from_id, r.to_id] });
    },

    async conversation(friendId, limit = 50) {
      const d = db();
      return d.messages.filter((m) => (m.sender_id === me.id && m.recipient_id === friendId) || (m.sender_id === friendId && m.recipient_id === me.id))
        .sort((a, b) => a.created_at.localeCompare(b.created_at)).slice(-limit);
    },
    async send(friendId, body) {
      need(); const d = db();
      if (!areFriends(d, me.id, friendId)) throw new Error('You can only message friends.');
      const msg = { id: ++d.seq, sender_id: me.id, recipient_id: friendId, body, created_at: now(), read_at: null };
      d.messages.push(msg); save(d);
      emit({ type: 'msg', msg });
      if (friendId === BOT) botReply(me.id, body);
      return msg;
    },
    async markRead(friendId) {
      const d = db(); let changed = false;
      d.messages.forEach((m) => { if (m.recipient_id === me.id && m.sender_id === friendId && !m.read_at) { m.read_at = now(); changed = true; } });
      if (changed) save(d);
    },
    async conversations() {
      const d = db(); const map = {};
      d.messages.filter((m) => m.sender_id === me.id || m.recipient_id === me.id)
        .sort((a, b) => a.created_at.localeCompare(b.created_at)).forEach((m) => {
          const partner = m.sender_id === me.id ? m.recipient_id : m.sender_id;
          const c = map[partner] || (map[partner] = { partner: prof(d, partner), unread: 0 });
          c.last_body = m.body; c.last_at = m.created_at; c.last_from_me = m.sender_id === me.id;
          if (m.recipient_id === me.id && !m.read_at) c.unread++;
        });
      return Object.values(map).filter((c) => c.partner).sort((a, b) => b.last_at.localeCompare(a.last_at));
    },

    startLive(handlers) {
      liveHandlers = handlers;
      if (me) emit({ type: 'hb', uid: me.id });
      setTimeout(pushPresence, 50);
    },
    async stopLive() { liveHandlers = null; },
    typing(toId) { if (me) emit({ type: 'typing', from: me.id, to: toId }); },

    resetDemo() { localStorage.removeItem(KEY); sessionStorage.removeItem('sod_demo_uid'); location.reload(); },
  };
  return api;
};
