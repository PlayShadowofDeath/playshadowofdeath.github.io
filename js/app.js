// Shadow of Death website: pages + navigation.
(async () => {
  const cfg = window.SOD_CONFIG;
  const { esc, fmt, ago, date, full, badge, donor, serverUp, inGame, played, avatar, validAvatarPhoto, userLink, toast, errText } = window.U;
  const view = document.getElementById('view');
  const SUPABASE_JS = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.116.0/dist/umd/supabase.min.js';

  // ---------- pick the backend ----------
  // Adding ?demo to the address tries the site with pretend data, even when the keys are filled in.
  const isLive = !!(cfg.supabaseUrl && cfg.supabaseAnonKey) && !/[?&]demo\b/.test(location.search);
  if (isLive) {
    try {
      await new Promise((ok, fail) => {
        const s = document.createElement('script');
        s.src = SUPABASE_JS; s.onload = ok; s.onerror = fail;
        document.head.appendChild(s);
      });
    } catch {
      view.innerHTML = `<div class="panel pad error">Could not load the Supabase library. Check your internet connection and refresh.</div>`;
      return;
    }
  }
  const api = window.api = isLive ? window.makeSupabaseBackend(cfg) : window.makeDemoBackend();

  // ---------- shared state + tiny event bus ----------
  const S = window.S = { me: null, online: new Set(), friends: [], requests: { incoming: [], outgoing: [] }, unread: {} };
  let previousUnread = 0;
  const listeners = {};
  const bus = window.bus = {
    on: (ev, fn) => (listeners[ev] = listeners[ev] || []).push(fn),
    emit: (ev, data) => (listeners[ev] || []).forEach((fn) => fn(data)),
  };

  const go = (hash) => { if (location.hash === hash) route(); else location.hash = hash; };
  let afterLogin = '#/';
  const needLogin = () => { afterLogin = location.hash || '#/'; go('#/login'); return true; };
  const loading = () => { view.innerHTML = '<div class="loading"><span class="spinner"></span></div>'; };
  const setTitle = (t) => { document.title = t ? `${t} | ${cfg.siteName}` : `${cfg.siteName} | Community`; };
  const $ = (sel, root = view) => root.querySelector(sel);
  const $$ = (sel, root = view) => [...root.querySelectorAll(sel)];
  const isStaff = () => S.me && ['moderator', 'admin', 'owner'].includes(S.me.role);
  const canPost = () => S.me && S.me.status === 'active';
  // what this visitor may do on a board (supabase/ranks.sql decides; before that script, the old staff rules)
  async function boardRights(cat) {
    if (!api.ranksReady()) return { post: !cat.staff_only || isStaff(), reply: true, mod: !!isStaff() };
    const row = (await api.myBoardPerms()).find((r) => r.category_id === cat.id) || {};
    return { post: !!row.can_post, reply: !!row.can_reply, mod: !!row.can_mod };
  }

  async function busy(btn, fn) {
    const label = btn?.innerHTML;
    if (btn) { btn.disabled = true; btn.innerHTML = '<span class="spinner sm"></span>'; }
    try { return await fn(); }
    catch (e) { toast(errText(e), 'error'); }
    finally { if (btn) { btn.disabled = false; btn.innerHTML = label; } }
  }

  function pager(total, size, current, base) {
    const pages = Math.ceil(total / size);
    if (pages <= 1) return '';
    let h = '<nav class="pager">';
    for (let i = 0; i < pages; i++) {
      if (pages > 9 && i > 1 && i < pages - 2 && Math.abs(i - current) > 2) { if (!h.endsWith('…</span>')) h += '<span>…</span>'; continue; }
      h += `<a href="${base}/${i + 1}" class="${i === current ? 'on' : ''}">${i + 1}</a>`;
    }
    return h + '</nav>';
  }

  // Text box with a small formatting toolbar and a preview tab.
  function editor(id, placeholder = '', value = '', rows = 6) {
    return `<div class="editor" data-editor="${id}">
      <div class="ed-bar">
        <button type="button" data-wrap="**" title="Bold"><b>B</b></button>
        <button type="button" data-wrap="*" title="Italic"><i>I</i></button>
        <button type="button" data-wrap="__" title="Underline"><u>U</u></button>
        <button type="button" data-quote title="Quote">❝</button>
        <button type="button" data-wrap="\`" title="Code">&lt;/&gt;</button>
        <span class="grow"></span>
        <button type="button" data-preview class="ed-tab">Preview</button>
      </div>
      <textarea id="${id}" rows="${rows}" placeholder="${esc(placeholder)}">${esc(value)}</textarea>
      <div class="ed-preview post-body" hidden></div>
    </div>`;
  }
  function wireEditors(root = view) {
    $$('[data-editor]', root).forEach((ed) => {
      const ta = $('textarea', ed), pv = $('.ed-preview', ed);
      $$('[data-wrap]', ed).forEach((b) => b.onclick = () => {
        const w = b.dataset.wrap, s = ta.selectionStart, e = ta.selectionEnd, sel = ta.value.slice(s, e) || 'text';
        ta.setRangeText(w + sel + w, s, e, 'select'); ta.focus();
      });
      $('[data-quote]', ed).onclick = () => {
        const s = ta.selectionStart, e = ta.selectionEnd, sel = ta.value.slice(s, e) || 'quote';
        ta.setRangeText(sel.split('\n').map((l) => '> ' + l).join('\n') + '\n', s, e, 'end'); ta.focus();
      };
      $('[data-preview]', ed).onclick = (ev) => {
        const on = pv.hidden;
        pv.hidden = !on; ta.hidden = on; ev.target.classList.toggle('on', on);
        pv.innerHTML = fmt(ta.value) || '<span class="muted">Nothing to preview.</span>';
      };
    });
  }

  // ---------- header ----------
  const discordBadge = () => cfg.discordUrl ? `<a href="${esc(cfg.discordUrl)}" class="btn sm discord-badge" target="_blank" rel="noopener" title="Join our Discord" aria-label="Join our Discord"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M20.32 4.37A19.8 19.8 0 0 0 15.4 2.8a13.7 13.7 0 0 0-.63 1.3 18.4 18.4 0 0 0-5.5 0 13 13 0 0 0-.64-1.3 19.7 19.7 0 0 0-4.93 1.53C.6 9.05-.24 13.6.18 18.1a19.9 19.9 0 0 0 6.04 3.06c.49-.67.92-1.38 1.3-2.12a12.9 12.9 0 0 1-2.04-.98l.5-.39a14.2 14.2 0 0 0 12.07 0l.5.39c-.65.39-1.33.71-2.04.98.37.74.81 1.45 1.3 2.12a19.8 19.8 0 0 0 6.04-3.06c.5-5.2-.84-9.72-3.53-13.73ZM8.02 15.33c-1.18 0-2.16-1.09-2.16-2.42s.95-2.42 2.16-2.42 2.18 1.1 2.16 2.42c0 1.33-.96 2.42-2.16 2.42Zm7.97 0c-1.18 0-2.16-1.09-2.16-2.42s.95-2.42 2.16-2.42 2.18 1.1 2.16 2.42c0 1.33-.95 2.42-2.16 2.42Z"/></svg><span>Discord</span></a>` : "";
  function renderHeader() {
    const path = location.hash.slice(1) || '/';
    view.classList.toggle('home-view', path === '/');
    view.classList.toggle('login-view', path === '/login');
    view.classList.toggle('account-view', /^\/(register|forgot|finish)$/.test(path));
    view.classList.toggle('donation-view', /^\/donate(?:\/|$)/.test(path));
    const nav = [['#/', 'Home', /^\/$/], ['#/forums', 'Forums', /^\/(forums|forum|thread|new)/], ['#/community', 'Community', /^\/community/],
      ['#/members', 'Members', /^\/members/], ['#/highscores', 'High Scores', /^\/highscores/], ['#/guide', 'Guide', /^\/guide(\/|$)/], ['#/features', 'Features', /^\/features/], ['#/events', 'Events', /^\/events/], ['#/donate', 'Donate', /^\/donate/],
      ['#/updates', 'New Updates', /^\/updates/], ['#/rules', 'Rules', /^\/rules$/]];
    // the rest sit under the More button so the menu stays on one line
    const more = [['#/guides', 'New Guides', /^\/guides/], ['#/items', 'Item lookup', /^\/items/], ['#/halloffame', 'Hall of Fame', /^\/halloffame/], ['#/roadmap', 'Roadmap', /^\/roadmap/], ['#/vote', 'Vote', /^\/vote/]];
    if (S.me?.role === 'owner') more.push(['#/admin', 'Owner controls', /^\/admin/], ['#/patches', 'Patches', /^\/patches/], ['#/tests', 'Feature Tests', /^\/tests/], ['#/skilling', 'Skilling', /^\/skilling/]);
    else if (S.beta) more.push(['#/beta', 'My Tests', /^\/beta/]);
    document.getElementById('nav').innerHTML = nav.map(([h, t, re]) => `<a href="${h}" class="${re.test(path) ? 'on' : ''}">${t}</a>`).join('')
      + `<details class="nav-more"><summary class="${more.some(([, , re]) => re.test(path)) ? 'on' : ''}">More ▾</summary><div class="menu-list">${more.map(([h, t, re]) => `<a href="${h}" class="${re.test(path) ? 'on' : ''}">${t}</a>`).join('')}</div></details>`
      + `<a href="#/play" class="play${path === '/play' ? ' on' : ''}">Play now</a>`;
    const userbox = document.getElementById('userbox');
    setTimeout(() => {
      if (!document.getElementById('top-status')) userbox.insertAdjacentHTML('afterbegin', '<span id="top-status" class="top-status" hidden></span>');
      showTopStatus();
    }, 0);
    const box = document.getElementById('userbox');
    if (!S.me) {
      previousUnread = 0;
      box.innerHTML = `${discordBadge()}<a href="#/login" class="btn ghost sm">Log in</a><a href="#/register" class="btn sm">Register</a>`;
      return;
    }
    const unread = Object.values(S.unread).reduce((a, b) => a + b, 0);
    const newMessage = unread > previousUnread;
    previousUnread = unread;
    const reqs = S.requests.incoming.length;
    box.innerHTML = `
      ${discordBadge()}
      <a href="#/friends" class="icon-btn header-icon${reqs ? ' has-activity' : ''}" title="Friends" aria-label="Friends${reqs ? `, ${reqs} pending requests` : ''}"><span class="nav-glyph glyph-friends" aria-hidden="true"></span>${reqs ? `<b class="count" aria-hidden="true">${reqs}</b>` : ''}</a>
      <a href="#/inbox" class="icon-btn header-icon${unread ? ' has-activity' : ''}${newMessage ? ' new-message' : ''}" title="Messages" aria-label="Messages${unread ? `, ${unread} unread` : ''}"><span class="nav-glyph glyph-message" aria-hidden="true"></span>${unread ? `<b class="count" aria-hidden="true">${unread}</b>` : ''}</a>
      <div class="menu">
        <button class="me-btn" id="me-btn">${avatar(S.me, 30)}<span>${esc(S.me.username)}</span>▾</button>
        <div class="menu-list" id="me-menu" hidden>
          <a href="#/u/${encodeURIComponent(S.me.username)}">My profile</a>
          <a href="#/friends">Friends</a>
          <a href="#/inbox">Messages</a>
          <a href="#/settings">Settings</a>
          <hr><button id="logout">Log out</button>
        </div>
      </div>`;
    const menu = document.getElementById('me-menu');
    document.getElementById('me-btn').onclick = (e) => { e.stopPropagation(); menu.hidden = !menu.hidden; };
    document.getElementById('logout').onclick = async () => { await api.signOut(); toast('Logged out.'); go('#/'); };
  }
  document.addEventListener('click', () => { const m = document.getElementById('me-menu'); if (m) m.hidden = true; });
  bus.on('counts', renderHeader);

  // ---------- pages ----------
  const views = {};
  const threadMark = (t) => t.locked
    ? '<span class="thread-mark lock" role="img" aria-label="Locked" title="Locked"></span>'
    : t.pinned
      ? '<span class="thread-mark pin" role="img" aria-label="Pinned" title="Pinned"></span>'
      : '<span class="thread-mark discussion" aria-hidden="true"></span>';

  const onlineHtml = (profiles) => profiles.map((p) =>
    `<a class="online-member" href="#/u/${encodeURIComponent(p.username)}">${avatar(p, 30, true)}<span>${esc(p.username)}</span></a>`).join('')
    || '<span class="muted">Nobody right now.</span>';
  // Keep "who's online" on the home page up to date.
  bus.on('presence', async () => {
    $$('[data-dot]', document).forEach((d) => d.classList.toggle('on', S.online.has(d.dataset.dot)));
    $$('[data-online-count]').forEach((el) => { el.textContent = S.online.size; });
    const box = document.getElementById('online-list');
    if (box) box.innerHTML = onlineHtml(await api.profilesByIds([...S.online].slice(0, 40)));
  });

  views.home = async () => {
    setTitle('');
    const [stats, cats, recent, feed, server] = await Promise.all([api.stats(), api.forumIndex(), api.recentThreads(7),
      api.feed({ size: 3 }), api.serverStatus().catch(() => null)]);
    const up = serverUp(server);
    const news = cats.find((c) => c.name === 'Announcements');
    const newsThreads = news ? await api.recentThreads(3, news.id) : [];
    const firstPosts = await Promise.all(newsThreads.map((t) => api.posts(t.id, 0, 1).then((r) => r.rows[0])));
    const onlineProfiles = await api.profilesByIds([...S.online].slice(0, 40));
    view.innerHTML = `
      <section class="hero">
        <div class="hero-inner">
          <p class="hero-kicker">The darkness awaits</p>
          <h1><img src="img/cinematic/wordmark-client.png" alt="Shadow of Death" fetchpriority="high"></h1>
          <p class="hero-kicker">Death is only the beginning</p>
          <a class="btn lg hero-play" href="#/play">Play now</a>
        </div>
      </section>
      <nav class="feature-links" aria-label="Explore Shadow of Death">
        <a href="#/guide/bossing"><img src="img/cinematic/bossing.webp" alt=""><span>Epic Bossing</span></a>
        <a href="#/guide"><img src="img/cinematic/progression.webp" alt=""><span>Progression</span></a>
        <a href="#/donate"><img src="img/cinematic/donator-ranks.webp" alt=""><span>Donator Ranks</span></a>
        <a href="#/updates"><img src="img/cinematic/new-content.webp" alt=""><span>New Content</span></a>
      </nav>
      <div class="home-community">
      <div class="home-details">
          <p>A 718 RuneScape private server. Bosses, raids, custom items and a community that plays together.</p>
          <div class="hero-btns">
            ${S.me ? '<a class="btn lg ghost" href="#/forums">Visit the forums</a>' : '<a class="btn lg ghost" href="#/register">Join the community</a>'}
            ${cfg.discordUrl ? `<a class="btn lg ghost" href="${esc(cfg.discordUrl)}" target="_blank" rel="noopener">Discord</a>` : ''}
          </div>
          ${server ? `<div class="server-pill ${up ? '' : 'down'}"><i class="dot ${up ? 'on' : ''}"></i>${up
            ? `Server online · <b>${server.players}</b> playing now` : 'Server offline'}</div>` : ''}
          <div class="hero-stats">
            <div><b>${stats.members}</b><span>Members</span></div>
            <div><b>${stats.threads}</b><span>Threads</span></div>
            <div><b>${stats.posts}</b><span>Posts</span></div>
            ${server ? `<div><b class="${up ? 'green' : ''}">${up ? server.players : 0}</b><span>In game</span></div>` : ''}
            <div><b class="green" data-online-count>${S.online.size}</b><span>On the site</span></div>
          </div>
      </div>
      <div class="cols">
        <div class="main-col">
          <div class="panel home-news">
            <div class="panel-head"><h2>Latest news</h2>${news ? `<a href="#/forum/${news.id}">All news →</a>` : ''}</div>
            ${newsThreads.length ? newsThreads.map((t, i) => `
              <article class="news">
                <a class="news-title" href="#/thread/${t.id}">${esc(t.title)}</a>
                <div class="meta">${userLink(t.author)} ${badge(t.author)} · ${date(t.created_at)} · ${t.reply_count} replies</div>
                <div class="news-body post-body">${fmt((firstPosts[i]?.body || '').slice(0, 420))}${(firstPosts[i]?.body || '').length > 420 ? '…' : ''}</div>
                <a href="#/thread/${t.id}" class="more">Read more →</a>
              </article>`).join('') : '<p class="pad muted">No news yet.</p>'}
          </div>
          <div class="panel home-forum-activity">
            <div class="panel-head"><h2>Recent forum activity</h2><a href="#/forums">Forums →</a></div>
            <table class="tbl">${recent.map((t) => `
              <tr><td class="ic">${threadMark(t)}</td>
                <td><a href="#/thread/${t.id}" class="t-title">${esc(t.title)}</a>
                  <div class="meta">in <a href="#/forum/${t.category?.id}">${esc(t.category?.name || '')}</a> · by ${userLink(t.author)}</div></td>
                <td class="right meta nowrap">${ago(t.last_post_at)}<br>by ${userLink(t.last_poster)}</td></tr>`).join('') || '<tr><td class="pad muted">No threads yet.</td></tr>'}
            </table>
          </div>
        </div>
        <aside class="side-col">
          <div class="panel home-online">
            <div class="panel-head"><h3>Who's online</h3><span class="muted" data-online-count>${S.online.size}</span></div>
            <div class="pad online-list" id="online-list">${onlineHtml(onlineProfiles)}</div>
          </div>
          ${stats.newest ? `<div class="panel home-newest"><div class="panel-head"><h3>Newest member</h3></div>
            <div class="pad row">${avatar(stats.newest, 44)}<div>${userLink(stats.newest)}<div class="meta">Joined ${ago(stats.newest.created_at)}</div></div></div></div>` : ''}
          <div class="panel home-posts">
            <div class="panel-head"><h3>Community posts</h3><a href="#/community">All →</a></div>
            ${feed.map((p) => `<div class="mini-post">${avatar(p.author, 28)}<div class="mini-copy"><div class="mini-byline">${userLink(p.author)} <span class="meta">${ago(p.created_at)}</span></div>
              <div class="mini-body">${fmt(p.body.slice(0, 140))}</div></div></div>`).join('') || '<p class="pad muted">No posts yet.</p>'}
          </div>
        </aside>
      </div>
      </div>`;
  };

  views.forums = async () => {
    setTitle('Forums');
    const cats = await api.forumIndex();
    const sections = [...new Set(cats.map((c) => c.section))];
    view.innerHTML = `
      <div class="crumbs"><a href="#/">Home</a> › Forums</div>
      <header class="page-head realm-banner forums-banner"><h1>Forums</h1></header>
      ${sections.map((s) => `
        <section class="panel forum-section realm-panel">
          <h2 class="section-head">${esc(s)}</h2>
          <table class="tbl forum-tbl">
            <thead><tr><th colspan="2">Forum</th><th class="num">Threads</th><th class="num">Posts</th><th>Last post</th></tr></thead>
            ${cats.filter((c) => c.section === s).map((c) => `
              <tr>
                <td class="ic big">${threadMark(c)}</td>
                <td><a href="#/forum/${c.id}" class="f-name">${esc(c.name)}</a>${c.staff_only && !api.ranksReady() ? ' <span class="tag">Staff posts</span>' : ''}
                  <div class="meta">${esc(c.description)}</div></td>
                <td class="num">${c.thread_count}</td><td class="num">${c.post_count}</td>
                <td class="last">${c.last_thread_id ? `<a href="#/thread/${c.last_thread_id}">${esc(c.last_thread_title)}</a>
                  <div class="meta">${ago(c.last_post_at)} by ${esc(c.last_post_username || '')}</div>` : '<span class="muted">No posts yet</span>'}</td>
              </tr>`).join('')}
          </table>
        </section>`).join('')}
      <p class="meta center">Tip: format posts with **bold**, *italic*, __underline__ and "> " for quotes.</p>`;
  };

  views.forum = async (id, pageNo) => {
    const p = Math.max(0, (+pageNo || 1) - 1);
    const [cat, list] = await Promise.all([api.category(+id), api.threads(+id, p)]);
    if (!cat) return notFound();
    setTitle(cat.name);
    const canStart = canPost() && (await boardRights(cat)).post;
    view.innerHTML = `
      <div class="crumbs"><a href="#/">Home</a> › <a href="#/forums">Forums</a> › ${esc(cat.name)}</div>
      <div class="page-head realm-banner forums-banner">
        <div><h1>${esc(cat.name)}</h1><p class="muted">${esc(cat.description)}</p></div>
        ${canStart ? `<a class="btn" href="#/new/${cat.id}">+ New thread</a>` : !S.me ? '<a class="btn ghost" href="#/login">Log in to post</a>' : ''}
      </div>
      <div class="panel realm-panel">
        <table class="tbl thread-tbl">
          <thead><tr><th colspan="2">Thread</th><th class="num">Replies</th><th class="num">Views</th><th>Last post</th></tr></thead>
          ${list.rows.map((t) => `
            <tr class="${t.pinned ? 'pinned' : ''}">
              <td class="ic">${threadMark(t)}</td>
              <td>${t.pinned ? '<span class="tag gold">Pinned</span> ' : ''}<a href="#/thread/${t.id}" class="t-title">${esc(t.title)}</a>
                <div class="meta">by ${userLink(t.author)} · ${ago(t.created_at)}</div></td>
              <td class="num">${t.reply_count}</td><td class="num">${t.view_count}</td>
              <td class="last">${ago(t.last_post_at)}<div class="meta">by ${userLink(t.last_poster)}</div></td>
            </tr>`).join('') || '<tr><td colspan="5" class="pad center muted">No threads yet. Be the first!</td></tr>'}
        </table>
      </div>
      ${pager(list.total, 25, p, `#/forum/${cat.id}`)}`;
  };

  views.newThread = async (catId) => {
    if (!S.me) return needLogin();
    const cat = await api.category(+catId);
    if (!cat) return notFound();
    if (!(await boardRights(cat)).post) return notFound('Your rank can\'t start threads in this forum.');
    setTitle('New thread');
    view.innerHTML = `
      <div class="crumbs"><a href="#/">Home</a> › <a href="#/forums">Forums</a> › <a href="#/forum/${cat.id}">${esc(cat.name)}</a> › New thread</div>
      <div class="panel pad narrow">
        <h1>Start a new thread</h1>
        <form id="f" class="form">
          <label>Title<input id="title" maxlength="100" required placeholder="What's it about?"></label>
          <label>Message</label>${editor('body', 'Write your post…', '', 10)}
          <div class="row end"><a class="btn ghost" href="#/forum/${cat.id}">Cancel</a><button class="btn">Post thread</button></div>
        </form>
      </div>`;
    wireEditors();
    $('#f').onsubmit = (e) => {
      e.preventDefault();
      const title = $('#title').value.trim(), body = $('#body').value.trim();
      if (title.length < 3) return toast('The title needs at least 3 characters.', 'error');
      if (!body) return toast('Write something first.', 'error');
      busy(e.submitter, async () => { const id = await api.createThread(cat.id, title, body); go(`#/thread/${id}`); });
    };
  };

  views.thread = async (id, pageNo) => {
    const size = 15;
    const t = await api.thread(+id);
    if (!t) return notFound();
    let p = pageNo === 'last' ? Math.max(0, Math.ceil((t.reply_count + 1) / size) - 1) : Math.max(0, (+pageNo || 1) - 1);
    const posts = await api.posts(t.id, p, size);
    const counts = await api.postCounts(posts.rows.map((x) => x.author_id));
    setTitle(t.title);
    const rights = await boardRights(t.category);
    const mine = (x) => S.me && (x.author_id === S.me.id || rights.mod);
    const canReply = canPost() && rights.reply && (!t.locked || rights.mod);
    view.innerHTML = `
      <div class="crumbs"><a href="#/">Home</a> › <a href="#/forums">Forums</a> › <a href="#/forum/${t.category.id}">${esc(t.category.name)}</a> › ${esc(t.title)}</div>
      <div class="page-head thread-heading realm-panel">
        <div><h1>${t.pinned || t.locked ? threadMark(t) + ' ' : ''}${esc(t.title)}</h1>
          <p class="meta">Started by ${userLink(t.author)} · ${full(t.created_at)} · ${t.view_count} views</p></div>
        ${canReply ? '<button class="btn" type="button" id="jump-reply">Reply</button>' : ''}
        ${rights.mod ? `<div class="row staff-tools">
          <button class="btn ghost sm" id="pin">${t.pinned ? 'Unpin' : 'Pin'}</button>
          <button class="btn ghost sm" id="lock">${t.locked ? 'Unlock' : 'Lock'}</button>
          <button class="btn danger sm" id="del-thread">Delete thread</button></div>` : ''}
      </div>
      ${pager(posts.total, size, p, `#/thread/${t.id}`)}
      ${posts.rows.map((x, i) => `
        <article class="panel post realm-panel" id="post-${x.id}">
          <aside class="post-author">
            ${avatar(x.author, 72, x.author ? S.online.has(x.author.id) : undefined)}
            <div>${userLink(x.author)}</div>${badge(x.author)}${donor(x.author)}
            <dl><dt>Posts</dt><dd>${counts[x.author_id] || 0}</dd><dt>Joined</dt><dd>${x.author ? date(x.author.created_at) : ''}</dd>
              ${x.author?.game ? `<dt>Total lvl</dt><dd>${x.author.game.total_level ?? '–'}</dd><dt>Combat</dt><dd>${x.author.game.combat_level ?? '–'}</dd>` : ''}</dl>
          </aside>
          <div class="post-main">
            <div class="post-top meta"><span>${full(x.created_at)}${x.edited_at ? ` · <i>edited ${ago(x.edited_at)}</i>` : ''}</span><a href="#/thread/${t.id}/${p + 1}" class="muted">#${p * size + i + 1}</a></div>
            <div class="post-body" data-body>${fmt(x.body)}</div>
            ${x.author?.signature ? `<div class="signature">${fmt(x.author.signature)}</div>` : ''}
            <div class="post-actions">
              ${canReply ? `<button class="link" data-quote="${x.id}">❝ Quote</button>` : ''}
              ${mine(x) ? `<button class="link" data-edit="${x.id}">✎ Edit</button>` : ''}
              ${mine(x) && !(p === 0 && i === 0) ? `<button class="link danger" data-del="${x.id}">🗑 Delete</button>` : ''}
            </div>
          </div>
        </article>`).join('')}
      ${pager(posts.total, size, p, `#/thread/${t.id}`)}
      ${canReply ? `<div class="panel pad realm-panel" id="reply-box"><h3>Reply</h3>
          <form id="reply" class="form">${editor('reply-body', 'Write a reply…')}<div class="row end"><button class="btn">Post reply</button></div></form></div>`
        : `<div class="panel pad center muted">${t.locked ? '🔒 This thread is locked.' : !S.me ? '<a href="#/login">Log in</a> or <a href="#/register">register</a> to reply.' : canPost() ? 'Your rank can\'t reply in this forum.' : 'Finish your sign-up to reply.'}</div>`}`;
    wireEditors();
    $('#jump-reply')?.addEventListener('click', () => $('#reply-body')?.focus());
    const byId = Object.fromEntries(posts.rows.map((x) => [x.id, x]));
    $$('[data-quote]').forEach((b) => b.onclick = () => {
      const x = byId[b.dataset.quote], ta = $('#reply-body');
      ta.value += `> **${x.author?.username || 'Someone'} wrote:**\n${x.body.split('\n').filter((l) => !l.startsWith('> ')).map((l) => '> ' + l).join('\n')}\n\n`;
      ta.focus(); ta.scrollIntoView({ block: 'center' });
    });
    $$('[data-edit]').forEach((b) => b.onclick = () => {
      const x = byId[b.dataset.edit], bodyEl = $(`#post-${x.id} [data-body]`);
      bodyEl.innerHTML = `<form class="form">${editor('edit-' + x.id, '', x.body)}<div class="row end">
        <button type="button" class="btn ghost sm" data-cancel>Cancel</button><button class="btn sm">Save</button></div></form>`;
      wireEditors(bodyEl);
      $('[data-cancel]', bodyEl).onclick = () => route();
      $('form', bodyEl).onsubmit = (e) => { e.preventDefault(); busy(e.submitter, async () => { await api.editPost(x.id, $('textarea', bodyEl).value.trim()); route(); }); };
    });
    $$('[data-del]').forEach((b) => b.onclick = () => {
      if (confirm('Delete this post?')) busy(b, async () => { await api.deletePost(+b.dataset.del); toast('Post deleted.'); route(); });
    });
    if ($('#reply')) $('#reply').onsubmit = (e) => {
      e.preventDefault();
      const body = $('#reply-body').value.trim();
      if (!body) return toast('Write something first.', 'error');
      busy(e.submitter, async () => { const post = await api.reply(t.id, body); go(`#/thread/${t.id}/last`); setTimeout(() => document.getElementById('post-' + post.id)?.scrollIntoView(), 300); });
    };
    if ($('#pin')) {
      $('#pin').onclick = (e) => busy(e.target, async () => { await api.setThread(t.id, { pinned: !t.pinned }); route(); });
      $('#lock').onclick = (e) => busy(e.target, async () => { await api.setThread(t.id, { locked: !t.locked }); route(); });
      $('#del-thread').onclick = (e) => { if (confirm('Delete this whole thread and every reply?')) busy(e.target, async () => { await api.deleteThread(t.id); toast('Thread deleted.'); go(`#/forum/${t.category.id}`); }); };
    }
  };

  // ---------- public posts (feed + walls) ----------
  function feedCard(p) {
    const own = S.me && (p.author_id === S.me.id || p.wall_owner_id === S.me.id || isStaff());
    const onWall = p.wall_owner_id !== p.author_id;
    return `<article class="panel feed-post" data-post="${p.id}">
      <div class="fp-head">${avatar(p.author, 44, p.author ? S.online.has(p.author.id) : undefined)}
        <div class="grow">${userLink(p.author)} ${badge(p.author)}${onWall ? ` <span class="muted">▸</span> ${userLink(p.wall_owner)}` : ''}
          <div class="meta" title="${full(p.created_at)}">${ago(p.created_at)}</div></div>
        ${own ? `<button class="link danger" data-delpost="${p.id}" title="Delete">✕</button>` : ''}</div>
      <div class="post-body fp-body">${fmt(p.body)}</div>
      <div class="fp-actions">
        <button class="link ${p.liked_by_me ? 'liked' : ''}" data-like="${p.id}" ${S.me ? '' : 'disabled'}>♥ ${p.like_count || ''} Like</button>
        <button class="link" data-showc="${p.id}">💬 ${p.comment_count || ''} Comment</button>
      </div>
      <div class="fp-comments" ${p.comments.length ? '' : 'hidden'}>
        ${p.comments.map((c) => `<div class="comment">${avatar(c.author, 28)}<div class="c-bubble">${userLink(c.author)} ${fmt(c.body)}
          <div class="meta">${ago(c.created_at)}${S.me && (c.author_id === S.me.id || p.wall_owner_id === S.me.id || isStaff()) ? ` · <button class="link danger" data-delc="${c.id}">delete</button>` : ''}</div></div></div>`).join('')}
        ${canPost() ? `<form class="c-form" data-cform="${p.id}">${avatar(S.me, 28)}<input placeholder="Write a comment…" maxlength="1000"></form>` : ''}
      </div>
    </article>`;
  }
  function wireFeed(root, rerender) {
    $$('[data-like]', root).forEach((b) => b.onclick = () => busy(null, async () => {
      await api.like(+b.dataset.like, !b.classList.contains('liked')); rerender();
    }));
    $$('[data-showc]', root).forEach((b) => b.onclick = () => {
      const box = $(`[data-post="${b.dataset.showc}"] .fp-comments`, root);
      box.hidden = false; $('input', box)?.focus();
    });
    $$('[data-cform]', root).forEach((f) => f.onsubmit = (e) => {
      e.preventDefault();
      const v = $('input', f).value.trim();
      if (v) busy(null, async () => { await api.comment(+f.dataset.cform, v); rerender(); });
    });
    $$('[data-delpost]', root).forEach((b) => b.onclick = () => {
      if (confirm('Delete this post?')) busy(null, async () => { await api.deleteWallPost(+b.dataset.delpost); rerender(); });
    });
    $$('[data-delc]', root).forEach((b) => b.onclick = () => busy(null, async () => { await api.deleteComment(+b.dataset.delc); rerender(); }));
  }
  function composer(placeholder) {
    return canPost() ? `<form class="panel pad composer" id="composer">
      <div class="row top">${avatar(S.me, 44)}<textarea id="wall-text" rows="2" maxlength="2000" placeholder="${esc(placeholder)}"></textarea></div>
      <div class="row end"><span class="meta grow">Public: anyone can see this.</span><button class="btn sm">Post</button></div></form>` : '';
  }

  views.community = async () => {
    setTitle('Community');
    let pageNo = 0;
    view.innerHTML = `
      <div class="crumbs"><a href="#/">Home</a> › Community</div>
      <div class="cols community-layout">
        <div class="main-col">
          <div class="page-head realm-banner community-banner"><div><h1>Community</h1><p class="muted">Public posts from everyone. Share drops, screenshots and news.</p></div><a class="btn ghost sm" href="#/rules">Community rules</a></div>
          ${composer(S.me ? `What's happening, ${S.me.username}?` : '') || (!S.me ? '<div class="panel pad center"><a href="#/login">Log in</a> to post.</div>' : '')}
          <div id="feed"></div>
          <div class="center"><button class="btn ghost" id="more" hidden>Load more</button></div>
        </div>
        <aside class="side-col">
          <div class="panel realm-panel"><div class="panel-head"><h3>Your friends</h3><a href="#/friends">Manage →</a></div>
            <div class="pad">${S.me ? (S.friends.map((f) => `<div class="row friend-row">${avatar(f.profile, 30, S.online.has(f.profile.id))}${userLink(f.profile)}</div>`).join('') || '<span class="muted">No friends yet. Find people on the <a href="#/members">Members</a> page.</span>') : '<span class="muted">Log in to see your friends.</span>'}</div></div>
        </aside>
      </div>`;
    const feedEl = $('#feed');
    const load = async (reset) => {
      if (reset) pageNo = 0;
      const rows = [];
      for (let i = 0; i <= pageNo; i++) rows.push(...await api.feed({ page: i }));
      feedEl.innerHTML = rows.map(feedCard).join('') || '<div class="panel pad center muted">No posts yet.</div>';
      $('#more').hidden = rows.length < (pageNo + 1) * 15;
      wireFeed(feedEl, () => load());
    };
    $('#more').onclick = () => { pageNo++; load(); };
    if ($('#composer')) $('#composer').onsubmit = (e) => {
      e.preventDefault();
      const v = $('#wall-text').value.trim();
      if (v) busy(e.submitter, async () => { await api.createWallPost(v); $('#wall-text').value = ''; load(true); });
    };
    await load(true);
  };

  views.profile = async (name) => {
    const p = await api.profile(name);
    if (!p) return notFound('No member with that name.');
    setTitle(p.username);
    const self = S.me?.id === p.id;
    const rel = S.me && !self ? await api.relation(p.id) : { state: 'self' };
    const [threads, counts, server] = await Promise.all([api.threadsBy(p.id, 8), api.postCounts([p.id]), api.serverStatus().catch(() => null)]);
    const onlineNow = S.online.has(p.id);
    // the owner sees the Beta Tester tick (undefined = beta tables not set up yet)
    const tester = S.me?.role === 'owner' && !self ? await api.betaTesterOf(p.id).catch(() => undefined) : undefined;
    const isTester = await api.betaIsTester(p.id).catch(() => false); // everyone sees the badge
    // custom ranks: the owner hands them out here; ban rights can come from a rank
    const allRanks = S.me?.role === 'owner' && api.ranksReady() ? (await api.ranks()).filter((r) => !r.builtin) : [];
    const has = new Set(window.U.customRanks(p).map((r) => r.id));
    const canBan = !S.me ? false : api.ranksReady() ? await api.canBan().catch(() => false) : isStaff();
    const g = p.game;
    const coverColor = /^#[0-9a-f]{6}$/i.test(p.avatar_color) ? p.avatar_color : '#6e2a36';
    let friendBtn = '';
    if (S.me && !self) friendBtn = {
      none: `<button class="btn" id="add-friend">+ Add friend</button>`,
      sent: `<button class="btn ghost" id="cancel-req">Request sent ✕</button>`,
      received: `<button class="btn" id="accept-req">Accept friend request</button>`,
      friends: `<button class="btn" id="msg">💬 Message</button><button class="btn ghost" id="unfriend">Friends ✓</button>`,
    }[rel.state];
    const canWall = canPost() && (self || rel.state === 'friends');
    view.innerHTML = `
      <header class="panel realm-panel profile-player">
        <div class="profile-cover" aria-hidden="true" style="--c:${coverColor}"></div>
        <div class="profile-head">
          ${avatar(p, 106, onlineNow)}
          <div class="profile-identity">
            <div class="profile-name">
              <h1>${esc(p.username)}</h1>
              ${badge(p)} ${donor(p)}${isTester ? ' <span class="tag beta">Beta Tester</span>' : ''}${p.status === 'banned' ? ' <span class="rank banned">Banned</span>' : ''}
            </div>
            <div class="profile-meta meta">
              <span>${onlineNow ? '<span class="green">● Online now</span>' : p.last_seen ? `Last seen ${ago(p.last_seen)}` : 'Offline'}</span>
              <span>Joined ${date(p.created_at)}</span>
              <span>${counts[p.id] || 0} forum posts</span>
            </div>
            ${p.bio ? `<p class="bio">${fmt(p.bio)}</p>` : ''}
          </div>
          ${friendBtn || self ? `<div class="row profile-actions">${friendBtn}
            ${self ? '<a class="btn ghost" href="#/settings">Edit profile</a>' : ''}
            ${self && !g ? '<a class="btn ghost" href="#/settings/game">Link game account</a>' : ''}
          </div>` : ''}
        </div>
        ${g ? `<div class="profile-character">
          <div class="profile-character-name">
            <span class="meta">In-game character</span><b>${esc(g.display_name || g.game_username)}</b>
            ${inGame(p, server) ? '<span class="ingame">⚔ In game now</span>' : ''}
          </div>
          <dl class="profile-stats">
            <div><dt>Combat level</dt><dd>${g.combat_level ?? '–'}</dd></div>
            <div><dt>Total level</dt><dd>${g.total_level ?? '–'}</dd></div>
            <div><dt>Time played</dt><dd>${g.time_played_min != null ? played(g.time_played_min) : '–'}</dd></div>
          </dl>
        </div>` : ''}
      </header>
      ${canBan && !self && p.role === 'member' || S.me?.role === 'owner' && (!self || allRanks.length) ? `<div class="panel pad row staff-tools">
        <b>Staff:</b>
        ${p.role === 'member' && canBan && !self ? `<button class="btn ghost sm" id="ban">${p.status === 'banned' ? 'Unban' : 'Ban'}</button>` : ''}
        ${allRanks.map((r) => `<label class="row"><input type="checkbox" data-rank="${r.id}"${has.has(r.id) ? ' checked' : ''}> ${esc(r.name)}</label>`).join('')}
        ${S.me.role === 'owner' && !self && tester !== undefined ? `<label class="row"><input type="checkbox" id="beta"${tester ? ' checked' : ''}> Beta Tester</label>
          <label class="row">Test character <input id="beta-name" maxlength="12" placeholder="in-game name" value="${esc(tester?.game_username || '')}"></label>
          <button class="btn ghost sm" id="beta-save">Save tester</button>` : ''}
        ${S.me.role === 'owner' && !self ? `<label class="row">Rank <select id="role">${['member', 'moderator', 'admin', 'owner'].map((r) => `<option ${r === p.role ? 'selected' : ''}>${r}</option>`).join('')}</select></label>` : ''}
      </div>` : ''}
      <div class="cols profile-activity">
        <div class="main-col">
          <div class="panel realm-panel"><div class="panel-head"><h2>Wall</h2></div></div>
          ${canWall ? composer(self ? 'Post something on your wall…' : `Write something to ${p.username}…`) : ''}
          ${!S.me ? '<p class="panel pad realm-panel wall-sign-in"><a href="#/login" id="wall-sign-in">Log in to post</a> on profile walls.</p>' : ''}
          <div id="feed"></div>
        </div>
        <aside class="side-col">
          <div id="music-box"></div>
          <div class="panel realm-panel"><div class="panel-head"><h2>Recent threads</h2></div>
            ${threads.map((t) => `<div class="mini-post"><div><a href="#/thread/${t.id}">${esc(t.title)}</a><div class="meta">${esc(t.category?.name || '')} · ${ago(t.created_at)}</div></div></div>`).join('') || '<p class="pad muted">No threads yet.</p>'}
          </div>
        </aside>
      </div>`;
    window.Music.show($('#music-box'), api, p.id);
    window.ProfileBg.show(view, api, p.id, S.me?.role === 'owner' && !self);
    $('#wall-sign-in')?.addEventListener('click', (e) => {
      if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      needLogin();
    });
    const feedEl = $('#feed');
    const load = async () => {
      const rows = await api.feed({ wallOwner: p.id, size: 30 });
      feedEl.innerHTML = rows.map(feedCard).join('') || '<div class="panel pad center muted">Nothing on this wall yet.</div>';
      wireFeed(feedEl, load);
    };
    if ($('#composer')) $('#composer').onsubmit = (e) => {
      e.preventDefault();
      const v = $('#wall-text').value.trim();
      if (v) busy(e.submitter, async () => { await api.createWallPost(v, p.id); $('#wall-text').value = ''; load(); });
    };
    const after = async (msg) => { toast(msg); await refreshSocial(); route(); };
    if ($('#add-friend')) $('#add-friend').onclick = (e) => busy(e.target, async () => { await api.sendRequest(p.id); after('Friend request sent.'); });
    if ($('#cancel-req')) $('#cancel-req').onclick = (e) => busy(e.target, async () => { await api.removeRequest(rel.id); after('Request cancelled.'); });
    if ($('#accept-req')) $('#accept-req').onclick = (e) => busy(e.target, async () => { await api.acceptRequest(rel.id); after(`You and ${p.username} are now friends!`); });
    if ($('#unfriend')) $('#unfriend').onclick = (e) => { if (confirm(`Remove ${p.username} from your friends?`)) busy(e.target, async () => { await api.removeRequest(rel.id); after('Friend removed.'); }); };
    if ($('#msg')) $('#msg').onclick = () => window.Messenger.open(p);
    $$('[data-rank]').forEach((cb) => cb.onchange = () => busy(null, async () => { await api.setProfileRank(p.id, +cb.dataset.rank, cb.checked); toast(cb.checked ? 'Rank given.' : 'Rank removed.'); route(); }));
    if ($('#ban')) $('#ban').onclick = (e) => busy(e.target, async () => { await api.setBanned(p.id, p.status !== 'banned'); route(); });
    if ($('#beta-save')) $('#beta-save').onclick = (e) => {
      const on = $('#beta').checked, name = $('#beta-name').value.trim().toLowerCase().replace(/ /g, '_');
      if (on && !/^[a-z0-9_]{1,12}$/.test(name)) return toast('Type the in-game name of their test character.', 'error');
      if (on && !confirm(`Make "${name}" a test-only character?\n\nIt can never trade or pass items on again, even if you untick this later. Never use a real character.`)) return;
      busy(e.target, async () => { await api.betaSetTester(p.id, on ? name : null); toast(on ? 'Saved: beta tester.' : 'Saved: not a tester.'); route(); });
    };
    if ($('#role')) $('#role').onchange = (e) => busy(null, async () => { await api.setRole(p.id, e.target.value); toast('Rank changed.'); route(); });
    await load();
  };

  views.members = async () => {
    setTitle('Members');
    view.innerHTML = `
      <div class="crumbs"><a href="#/">Home</a> › Members</div>
      <div class="page-head realm-banner members-banner"><div><h1>Members</h1><p class="muted">Find players and add them as friends.</p></div>
        <label class="member-search">Find a player<input id="search" class="search" type="search" placeholder="Search by name…"></label></div>
      <div id="list" class="member-grid"></div><div id="pg"></div>`;
    let pageNo = 0, timer;
    const load = async () => {
      const { rows, total } = await api.members({ search: $('#search').value.trim(), page: pageNo });
      $('#list').innerHTML = rows.map((p) => `
        <a class="panel member-card realm-panel" href="#/u/${encodeURIComponent(p.username)}">
          ${avatar(p, 56, S.online.has(p.id))}
          <div class="member-info">
            <div class="member-name"><b class="user ${window.U.rank(p).cls}">${esc(p.username)}</b>${badge(p)}</div>
            <div class="meta">Joined ${date(p.created_at)}</div>
            ${donor(p)}
          </div>
        </a>`).join('') || '<p class="muted">Nobody found.</p>';
      const pages = Math.ceil(total / 30);
      $('#pg').innerHTML = pages > 1 ? `<nav class="pager">${Array.from({ length: pages }, (_, i) => `<a href="javascript:void 0" data-pg="${i}" class="${i === pageNo ? 'on' : ''}">${i + 1}</a>`).join('')}</nav>` : '';
      $$('[data-pg]').forEach((a) => a.onclick = () => { pageNo = +a.dataset.pg; load(); });
    };
    $('#search').oninput = () => { clearTimeout(timer); timer = setTimeout(() => { pageNo = 0; load(); }, 250); };
    await load();
  };

  views.friends = async () => {
    if (!S.me) return needLogin();
    setTitle('Friends');
    await refreshSocial();
    const { incoming, outgoing } = S.requests;
    const sorted = [...S.friends].sort((a, b) => S.online.has(b.profile.id) - S.online.has(a.profile.id));
    view.innerHTML = `
      <div class="crumbs"><a href="#/">Home</a> › Friends</div>
      <div class="page-head"><div><h1>Friends</h1><p class="muted">Friends can message you instantly from the chat bar and post on your wall.</p></div>
        ${sorted.length ? '<a class="btn ghost" href="#/members">Find players</a>' : ''}</div>
      ${incoming.length ? `<div class="panel"><div class="panel-head"><h2>Friend requests <span class="count inline">${incoming.length}</span></h2></div>
        ${incoming.map((r) => `<div class="list-row">${avatar(r.from, 44)}<div class="grow">${userLink(r.from)}<div class="meta">${ago(r.created_at)}</div></div>
          <button class="btn sm" data-accept="${r.id}">Accept</button><button class="btn ghost sm" data-decline="${r.id}">Decline</button></div>`).join('')}</div>` : ''}
      <div class="panel"><div class="panel-head"><h2>Your friends</h2><span class="muted">${S.friends.length}</span></div>
        ${sorted.map((f) => `<div class="list-row">${avatar(f.profile, 44, S.online.has(f.profile.id))}<div class="grow">${userLink(f.profile)} ${badge(f.profile)}
          <div class="meta">${S.online.has(f.profile.id) ? '<span class="green">Online</span>' : 'Last seen ' + ago(f.profile.last_seen)}</div></div>
          <button class="btn sm" data-chat="${f.profile.id}">💬 Message</button></div>`).join('') || `<div class="social-empty">
            <h3>No friends yet</h3><p>Open a player’s profile and choose Add friend.</p>
            <a class="btn" href="#/members">Find players</a>
          </div>`}</div>
      ${outgoing.length ? `<div class="panel"><div class="panel-head"><h3>Requests you sent</h3></div>
        ${outgoing.map((r) => `<div class="list-row">${avatar(r.to, 36)}<div class="grow">${userLink(r.to)}<div class="meta">sent ${ago(r.created_at)}</div></div>
          <button class="btn ghost sm" data-decline="${r.id}">Cancel</button></div>`).join('')}</div>` : ''}`;
    $$('[data-accept]').forEach((b) => b.onclick = () => busy(b, async () => { await api.acceptRequest(+b.dataset.accept); toast('Friend added!'); route(); }));
    $$('[data-decline]').forEach((b) => b.onclick = () => busy(b, async () => { await api.removeRequest(+b.dataset.decline); route(); }));
    $$('[data-chat]').forEach((b) => b.onclick = () => window.Messenger.open(S.friends.find((f) => f.profile.id === b.dataset.chat).profile));
  };

  // RSPS-style inbox: every conversation, full history, reply box.
  views.inbox = async (partnerName) => {
    if (!S.me) return needLogin();
    setTitle('Messages');
    const convos = await api.conversations();
    S.friends.forEach((f) => { if (!convos.some((c) => c.partner.id === f.profile.id)) convos.push({ partner: f.profile, last_body: '', unread: 0 }); });
    const current = convos.find((c) => c.partner.username.toLowerCase() === (partnerName || '').toLowerCase()) || (partnerName ? null : convos[0]);
    view.innerHTML = `
      <div class="crumbs"><a href="#/">Home</a> › Messages</div>
      <header class="page-head realm-banner inbox-banner"><h1>Messages</h1></header>
      ${convos.length ? `<div class="panel inbox realm-panel">
        <div class="inbox-list">${convos.map((c) => `
          <a href="#/inbox/${encodeURIComponent(c.partner.username)}" class="inbox-item ${c === current ? 'on' : ''}${c.unread ? ' unread' : ''}">
            ${avatar(c.partner, 40, S.online.has(c.partner.id))}
            <div class="grow"><div class="row between"><b>${esc(c.partner.username)}</b><span class="meta">${c.last_at ? ago(c.last_at) : ''}</span></div>
            <div class="meta clip">${c.last_from_me ? 'You: ' : ''}${esc(c.last_body || 'Say hi!')}</div></div>
            ${c.unread ? `<b class="count inline">${c.unread}</b>` : ''}</a>`).join('')}</div>
        <div class="inbox-thread">${current ? `
          <div class="inbox-head">${avatar(current.partner, 36, S.online.has(current.partner.id))}${userLink(current.partner)}
            <button class="btn ghost sm" id="pop">Open in chat bar</button></div>
          <div class="inbox-msgs" id="msgs"></div>
          <form id="send" class="inbox-send"><textarea id="msg" rows="2" maxlength="2000" placeholder="Write a message… (Enter to send)"></textarea><button class="btn">Send</button></form>`
          : '<div class="pad center muted">Pick a conversation.</div>'}</div>
      </div>` : `<div class="panel realm-panel social-empty">
        <h2>No messages yet</h2><p>Add a friend from Members to start a conversation.</p>
        <a class="btn" href="#/members">Find players</a>
      </div>`}`;
    if (!current) return;
    const partner = current.partner;
    const box = $('#msgs');
    const draw = async () => {
      const msgs = await api.conversation(partner.id, 200);
      box.innerHTML = msgs.map((m) => `<div class="bubble ${m.sender_id === S.me.id ? 'me' : ''}" title="${full(m.created_at)}">${fmt(m.body)}<span class="meta">${ago(m.created_at)}</span></div>`).join('')
        || `<div class="social-empty">
          <h2>No messages yet</h2><p>Say hello to ${esc(partner.username)} below, or choose someone from Friends.</p>
          <a class="btn ghost sm" href="#/friends">Open Friends</a>
        </div>`;
      box.scrollTop = box.scrollHeight;
      await api.markRead(partner.id); delete S.unread[partner.id]; bus.emit('counts');
      const activeRow = box.isConnected ? $('.inbox-item.on') : null;
      activeRow?.classList.remove('unread');
      activeRow?.querySelector('.count')?.remove();
    };
    const send = () => {
      const v = $('#msg').value.trim();
      if (v) busy(null, async () => { const m = await api.send(partner.id, v); $('#msg').value = ''; bus.emit('sent', m); draw(); });
    };
    $('#send').onsubmit = (e) => { e.preventDefault(); send(); };
    $('#msg').onkeydown = (e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(); } };
    $('#pop').onclick = () => window.Messenger.open(partner);
    inboxPartner = partner.id; inboxRedraw = draw;
    await draw();
  };
  let inboxPartner = null, inboxRedraw = null;
  bus.on('message', (m) => { if (location.hash.startsWith('#/inbox') && m.sender_id === inboxPartner) inboxRedraw?.(); });

  // ---------- accounts ----------
  const NAME_RE = /^[A-Za-z0-9_ -]{3,12}$/;

  views.login = async () => {
    if (S.me) return go('#/');
    setTitle('Log in');
    view.innerHTML = `
      <div class="login-layout">
        <div class="auth panel">
        <h1>Welcome back</h1>
        <p class="muted">Log in to post, add friends and chat.</p>
        ${api.mode === 'demo' ? '<div class="note">Demo mode: log in as <b>Shadow</b> (owner) or <b>Kagemaru</b> (admin), password <b>demo123</b>.</div>' : ''}
        <form id="f" class="form">
          <label>Username or email<input id="login" autocomplete="username" required></label>
          <label>Password<input id="pw" type="password" autocomplete="current-password" required></label>
          <button class="btn block">Log in</button>
        </form>
        <p class="center meta"><a href="#/forgot">Forgot password?</a> · New here? <a href="#/register">Create an account</a></p>
        </div>
      </div>`;
    $('#f').onsubmit = (e) => {
      e.preventDefault();
      busy(e.submitter, async () => {
        await api.signIn({ login: $('#login').value.trim(), password: $('#pw').value });
        await onLogin(); toast(`Welcome back, ${S.me.username}!`, 'ok');
        const next = afterLogin; afterLogin = '#/'; go(next.startsWith('#/login') || next.startsWith('#/register') ? '#/' : next);
      });
    };
  };

  // One-click link from the game (Menu Hub > Link Accounts > Link Website, 2026-12-12). The game opens
  // #/link/TICKET; logged in = it links straight away, otherwise log in or sign up and it links by itself.
  const LINK_KEY = 'sod_link_ticket';
  views.link = async (ticket) => {
    ticket = (ticket || '').trim().toUpperCase();
    setTitle('Link your game account');
    try { sessionStorage.setItem(LINK_KEY, ticket); } catch (e) { /* private mode */ }
    const done = (html) => { view.innerHTML = `<div class="auth panel center">${html}</div>`; };
    const again = '<p class="muted">In the game open <b>Menu Hub &gt; Link Accounts &gt; Link Website</b> to get a new link.</p>';
    if (S.me) {
      view.innerHTML = '<div class="auth panel center"><h1>Linking...</h1></div>';
      try {
        const name = await api.linkGame(ticket);
        try { sessionStorage.removeItem(LINK_KEY); } catch (e) { /* ignore */ }
        S.me = api.me(); renderHeader();
        done(`<h1>&#9989; Linked!</h1><p>Your website account <b>${esc(S.me.username)}</b> is now linked to <b>${esc(name)}</b>.</p>
          <p class="muted">You can close this page and go back to the game.</p>
          <p><a class="btn" href="#/u/${encodeURIComponent(S.me.username)}">See my profile</a></p>`);
        toast(`Linked to your game account ${name}!`, 'ok');
      } catch (e) {
        done(`<h1>That link didn't work</h1><p>${esc(errText(e))}</p>${again}`);
      }
      return;
    }
    let game = null;
    try { game = await api.checkLinkCode(ticket); } catch (e) { /* shown below */ }
    if (!game) return done(`<h1>That link ran out</h1><p>Links work once, for 15 minutes (or this character is already linked).</p>${again}`);
    const shown = game.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
    done(`<h1>Link ${esc(shown)}</h1>
      <p class="muted">One last step: log in or make a website account. It links by itself.</p>
      <p><a class="btn lg block" id="link-login" href="#/login">I have an account: Log in</a></p>
      <p><a class="btn lg ghost block" id="link-reg" href="#/register">I'm new: Make an account</a></p>`);
    $('#link-login').onclick = (e) => { e.preventDefault(); afterLogin = '#/link/' + ticket; go('#/login'); };
  };
  // The ticket the game opened this page with (for the sign-up form), or ''.
  const linkTicket = () => { try { return sessionStorage.getItem(LINK_KEY) || ''; } catch (e) { return ''; } };

  views.register = async () => {
    if (S.me) return go('#/');
    setTitle('Register');
    view.innerHTML = `
      <div class="auth panel">
        <h1>Join Shadow of Death</h1>
        <p class="muted">Create your community account. Tip: use your in-game name.</p>
        <form id="f" class="form">
          <label>Username<input id="name" maxlength="12" required autocomplete="nickname" placeholder="3–12 letters, numbers, spaces"><small id="name-hint" class="meta"></small></label>
          <label>Game code <span class="meta">(optional)</span><input id="code" maxlength="12" autocomplete="off" placeholder="Play Shadow of Death? Type ::forums in-game" style="text-transform:uppercase">
            <small class="meta">Links your character: your forum profile shows your levels and donator rank, and staff get their rank here too.</small></label>
          <label>Email<input id="email" type="email" required autocomplete="email"></label>
          <label>Password<input id="pw" type="password" minlength="8" required autocomplete="new-password" placeholder="At least 8 characters"></label>
          <label>Confirm password<input id="pw2" type="password" required autocomplete="new-password"></label>
          <label class="check"><input type="checkbox" id="rules" required> I agree to the <a href="#/rules" target="_blank">community rules</a></label>
          <button class="btn block">Create account</button>
        </form>
        <p class="center meta">Already have an account? <a href="#/login">Log in</a></p>
      </div>`;
    let t;
    const ticket = linkTicket(); // came from the game's Link Website button: fill in the code and the game name
    if (ticket) {
      $('#code').value = ticket;
      api.checkLinkCode(ticket).then((g) => {
        if (!g || !$('#name')?.isConnected) return;
        if (!$('#name').value) { $('#name').value = g.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()).slice(0, 12); $('#name').oninput(); }
        $('#f').insertAdjacentHTML('beforebegin', `<div class="note">&#128279; This account will be linked to your game character <b>${esc(g.replace(/_/g, ' '))}</b>.</div>`);
      }).catch(() => {});
    }
    $('#name').oninput = () => {
      clearTimeout(t);
      const v = $('#name').value.trim(), hint = $('#name-hint');
      if (!v) return hint.textContent = '';
      if (!NAME_RE.test(v)) { hint.textContent = '3–12 characters: letters, numbers, spaces, - and _'; hint.className = 'meta red'; return; }
      t = setTimeout(async () => {
        const status = await api.usernameStatus(v).catch(() => 'free');
        hint.textContent = { free: '✓ Available', taken: '✕ Taken',
          game: '⚔ This is a game name. If it\'s yours, type ::forums in-game and enter the code below.' }[status];
        hint.className = 'meta ' + { free: 'green', taken: 'red', game: 'gold' }[status];
      }, 300);
    };
    $('#f').onsubmit = (e) => {
      e.preventDefault();
      const username = $('#name').value.trim(), email = $('#email').value.trim(), password = $('#pw').value;
      if (!NAME_RE.test(username)) return toast('Usernames are 3–12 letters, numbers, spaces, - or _.', 'error');
      if (password.length < 8) return toast('Passwords need at least 8 characters.', 'error');
      if (password !== $('#pw2').value) return toast('The passwords do not match.', 'error');
      busy(e.submitter, async () => {
        const res = await api.signUp({ username, email, password, linkCode: $('#code').value });
        if (res.needsConfirm) {
          view.innerHTML = `<div class="auth panel center"><h1>Check your email</h1><p>We sent a link to <b>${esc(email)}</b>. Click it to finish making your account, then log in.</p></div>`;
          return;
        }
        try { sessionStorage.removeItem(LINK_KEY); } catch (err) { /* ignore */ }
        await onLogin(); toast(`Welcome to Shadow of Death, ${username}!`, 'ok'); go('#/u/' + encodeURIComponent(username));
      });
    };
  };

  views.forgot = async () => {
    setTitle('Reset password');
    view.innerHTML = `
      <div class="auth panel">
        <h1>Reset password</h1><p class="muted">We'll email you a link to set a new password.</p>
        <form id="f" class="form"><label>Email<input id="email" type="email" required></label><button class="btn block">Send reset link</button></form>
      </div>`;
    $('#f').onsubmit = (e) => {
      e.preventDefault();
      busy(e.submitter, async () => { await api.resetPassword($('#email').value.trim()); toast('If that email has an account, a reset link is on its way.', 'ok'); });
    };
  };

  // Accounts made by the game server (future) land here first.
  views.finish = async () => {
    if (!S.me) return needLogin();
    if (S.me.status !== 'incomplete') return go('#/');
    setTitle('Finish sign-up');
    view.innerHTML = `
      <div class="auth panel">
        <h1>Finish your sign-up</h1>
        <p class="muted">Your forum account was made automatically when you joined in-game as <b>${esc(S.me.game_username || S.me.username)}</b>.
          Add your email to finish. You'll use it to log in from now on.</p>
        <form id="f" class="form"><label>Email<input id="email" type="email" required></label><button class="btn block">Finish sign-up</button></form>
      </div>`;
    $('#f').onsubmit = (e) => {
      e.preventDefault();
      busy(e.submitter, async () => {
        const r = await api.finishSignup($('#email').value.trim());
        if (r.needsConfirm) return toast('Check your email and click the link to finish.', 'ok');
        toast('All done. Welcome!', 'ok'); go('#/');
      });
    };
  };

  async function readProfilePhoto(file) {
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type) || file.size > 8 * 1024 * 1024) {
      throw new Error('Choose a JPG, PNG, or WebP image up to 8 MB.');
    }
    const image = await createImageBitmap(file);
    try {
      const canvas = document.createElement('canvas');
      canvas.width = canvas.height = 128;
      const ctx = canvas.getContext('2d', { alpha: false });
      const side = Math.min(image.width, image.height);
      ctx.fillStyle = '#231820';
      ctx.fillRect(0, 0, 128, 128);
      ctx.drawImage(image, (image.width - side) / 2, (image.height - side) / 2, side, side, 0, 0, 128, 128);
      const photo = canvas.toDataURL('image/jpeg', .78);
      if (!validAvatarPhoto(photo)) throw new Error('This image could not be saved as a profile photo.');
      return photo;
    } finally {
      image.close();
    }
  }

  views.settings = async (section) => {
    if (!S.me) return needLogin();
    setTitle('Settings');
    const photosAvailable = api.supportsAvatarPhotos();
    const m = S.me;
    const colors = ['#b3131b', '#e0561b', '#d4a63a', '#2fb37a', '#2f7bb3', '#6b2fb3', '#b32f8c', '#555555'];
    view.innerHTML = `
      <div class="crumbs"><a href="#/">Home</a> › Settings</div>
      <div class="page-head"><h1>Settings</h1></div>
      <div class="cols even">
        <form class="panel pad form" id="prof">
          <h2>Profile</h2>
          <div class="row">
            <div id="avatar-preview">${avatar(m, 84)}</div>
            ${photosAvailable ? `<div class="profile-photo-controls">
              <label>Profile photo<input id="avatar-upload" type="file" accept="image/jpeg,image/png,image/webp"></label>
              <button type="button" class="btn ghost sm" id="remove-photo" ${validAvatarPhoto(m.avatar_photo) ? '' : 'hidden'}>Remove photo</button>
            </div>` : ''}
          </div>
          <div class="swatches" role="group" aria-label="Profile icon color">${colors.map((c) => `<button type="button" data-color="${c}" style="--c:${c}" class="${c === m.avatar_color ? 'on' : ''}" aria-label="Color ${c}" aria-pressed="${c === m.avatar_color}"></button>`).join('')}</div>
          <label>Username<input id="name" maxlength="12" value="${esc(m.username)}"></label>
          <label>About me<textarea id="bio" rows="4" maxlength="500">${esc(m.bio)}</textarea></label>
          <label>Forum signature<textarea id="sig" rows="2" maxlength="200" placeholder="Shown under your forum posts">${esc(m.signature)}</textarea></label>
          <button class="btn">Save profile</button>
        </form>
        <div>
          <form class="panel pad form" id="game-f">
            <h2>Game account</h2>
            ${m.game ? `<p>Linked to <b>${esc(m.game.display_name || m.game.game_username)}</b> ${donor(m)}</p>
              <p class="meta">Your levels, time played and donator rank show on your profile, and staff ranks come from the game.</p>
              <button type="button" class="btn ghost" id="unlink">Unlink</button>`
            : `<p class="meta">Link your Shadow of Death character: type <code>::forums</code> in-game, then enter the 6-letter code here.
              Your profile then shows your levels and donator rank, and your game name is yours on the forums.</p>
              <label>Game code<input id="link-code" maxlength="6" required autocomplete="off" style="text-transform:uppercase"></label>
              <button class="btn">Link game account</button>`}
          </form>
          <div class="panel pad form" id="music-edit"></div>
          <div class="panel pad form" id="bg-edit"></div>
          <form class="panel pad form" id="email-f">
            <h2>Email</h2><p class="meta">Current: ${esc(m.email || '')}</p>
            <label>New email<input id="email" type="email" required></label><button class="btn ghost">Change email</button>
          </form>
          <form class="panel pad form" id="pw-f">
            <h2>Password</h2>
            <label>New password<input id="pw" type="password" minlength="8" required autocomplete="new-password"></label>
            <label>Confirm<input id="pw2" type="password" required autocomplete="new-password"></label>
            <button class="btn ghost">Change password</button>
          </form>
          ${api.mode === 'demo' ? `<div class="panel pad"><h2>Demo data</h2><p class="meta">Wipe every fake account, post and message saved in this browser and start over.</p>
            <button class="btn danger" id="reset">Reset demo</button></div>` : ''}
        </div>
      </div>`;
    window.Music.edit($('#music-edit'), api, m.id);
    window.ProfileBg.edit($('#bg-edit'), api, m.id);
    let color = m.avatar_color;
    let photo = validAvatarPhoto(m.avatar_photo) ? m.avatar_photo : null;
    let photoRequest = 0, photoPending = false;
    const photoInput = $('#avatar-upload');
    const removePhoto = $('#remove-photo');
    const previewAvatar = () => {
      const preview = $('#avatar-preview');
      if (!preview) return;
      preview.innerHTML = avatar({ username: $('#name')?.value.trim() || m.username, avatar_color: color, avatar_photo: photo }, 84);
      if (removePhoto) removePhoto.hidden = !photo;
    };
    photoInput?.addEventListener('change', async () => {
      const file = photoInput.files[0];
      if (!file) return;
      const request = ++photoRequest;
      photoPending = true;
      try {
        const rendered = await readProfilePhoto(file);
        if (request !== photoRequest || !photoInput.isConnected) return;
        photo = rendered;
        previewAvatar();
      } catch (error) {
        if (request === photoRequest && photoInput.isConnected) {
          toast(error instanceof DOMException ? 'That image could not be opened.' : errText(error), 'error');
        }
      } finally {
        if (request === photoRequest) {
          photoPending = false;
          photoInput.value = '';
        }
      }
    });
    removePhoto?.addEventListener('click', () => {
      photoRequest++;
      photoPending = false;
      photoInput.value = '';
      photo = null;
      previewAvatar();
    });
    $('#name').addEventListener('input', previewAvatar);
    $$('[data-color]').forEach((b) => b.onclick = () => {
      color = b.dataset.color;
      $$('[data-color]').forEach((x) => {
        x.classList.toggle('on', x === b);
        x.setAttribute('aria-pressed', String(x === b));
      });
      previewAvatar();
    });
    $('#prof').onsubmit = (e) => {
      e.preventDefault();
      if (photoPending) return toast('Wait for the photo preview before saving.', 'error');
      const username = $('#name').value.trim();
      if (!NAME_RE.test(username)) return toast('Usernames are 3–12 letters, numbers, spaces, - or _.', 'error');
      busy(e.submitter, async () => {
        const fields = { username, bio: $('#bio').value.trim(), signature: $('#sig').value.trim(), avatar_color: color };
        if (photosAvailable && photo !== (S.me.avatar_photo ?? null)) fields.avatar_photo = photo;
        await api.updateProfile(fields);
        S.me = api.me(); renderHeader(); toast('Profile saved.', 'ok');
      });
    };
    $('#email-f').onsubmit = (e) => {
      e.preventDefault();
      busy(e.submitter, async () => { await api.changeEmail($('#email').value.trim()); toast(api.mode === 'demo' ? 'Email changed.' : 'Check both inboxes to confirm the change.', 'ok'); });
    };
    $('#pw-f').onsubmit = (e) => {
      e.preventDefault();
      if ($('#pw').value !== $('#pw2').value) return toast('The passwords do not match.', 'error');
      busy(e.submitter, async () => { await api.changePassword($('#pw').value); e.target.reset(); toast('Password changed.', 'ok'); });
    };
    if ($('#reset')) $('#reset').onclick = () => { if (confirm('Reset all demo data?')) api.resetDemo(); };
    $('#game-f').onsubmit = (e) => {
      e.preventDefault();
      busy(e.submitter, async () => {
        const name = await api.linkGame($('#link-code').value);
        S.me = api.me(); renderHeader(); toast(`Linked to your game account ${name}!`, 'ok'); route();
      });
    };
    if ($('#unlink')) $('#unlink').onclick = (e) => {
      if (confirm('Unlink your game account? Your levels and donator rank stop showing, and a game staff rank is removed.'))
        busy(e.target, async () => { await api.unlinkGame(); S.me = api.me(); renderHeader(); toast('Game account unlinked.'); route(); });
    };
    if (section === 'game') {
      const code = $('#link-code');
      setTimeout(() => { if (code?.isConnected) code.focus(); }, 0);
    }
  };

  views.rules = async () => {
    setTitle('Rules');
    view.innerHTML = `
      <div class="crumbs"><a href="#/">Home</a> › Rules</div>
      <div class="rules-page">
        <header class="page-head realm-banner rules-banner">
          <div><h1>Community Rules</h1><p class="muted">These rules apply in game, on the forums, and in site chat.</p></div>
        </header>
        <div class="rules-grid">
          <section class="panel realm-panel">
            <div class="panel-head"><h2>Treat players with respect</h2></div>
            <ul>
              <li><strong>Keep disagreements civil.</strong> Harassment, threats, hate speech, and targeting other players are prohibited.</li>
              <li><strong>Keep chat and forums usable.</strong> Avoid spam, unsolicited advertising, and inappropriate content. Pick the forum that fits your topic.</li>
              <li><strong>Respect privacy.</strong> Keep passwords, contact details, and other private information out of posts and messages. Staff will never ask for your password.</li>
            </ul>
          </section>
          <section class="panel realm-panel">
            <div class="panel-head"><h2>Play and trade fairly</h2></div>
            <ul>
              <li><strong>Play the game yourself.</strong> Bots, macros that play for you, and cheating tools are prohibited.</li>
              <li><strong>Report bugs before using them again.</strong> If you find a bug that gives an unfair advantage, stop and tell staff. Keep sensitive details private.</li>
              <li><strong>Trade honestly.</strong> Check what you’re accepting. Scamming and impersonating staff are prohibited. Verify donation instructions on the <a href="#/donate">Donate page</a>.</li>
            </ul>
          </section>
          <section class="panel realm-panel">
            <div class="panel-head"><h2>Reports and appeals</h2></div>
            <ul>
              <li><strong>Give staff enough context.</strong> Include the player name, what happened, when it happened, and any relevant screenshots. Keep personal information out of your report.</li>
              <li><strong>Use the right channel.</strong> Use Bug Reports for ordinary bugs. Contact staff privately about harassment, scams, or bugs that could be abused.</li>
              <li><strong>Appeal through the forums.</strong> If you think a mute or ban was a mistake, explain what happened in Appeals and give staff time to review it.</li>
            </ul>
            <div class="rules-action"><a class="btn ghost sm" href="#/forums">Open forums →</a></div>
          </section>
        </div>
      </div>`;
  };

  // The player guide (text in js/guide.js). #/guide/slayer opens it at a chapter.
  views.guide = async (chapter) => {
    setTitle('Player Guide');
    view.innerHTML = `
      <div class="crumbs"><a href="#/">Home</a> › Guide</div>
      <div class="guide player-guide">
        <header class="g-hero realm-banner guide-banner">
          <span class="guide-seal" aria-hidden="true"></span>
          <h1>The Player's Guide</h1>
          <p>Everything you need, from your first login to Reaper tasks, raids and Torva. Use the contents to jump around.</p>
        </header>
        <div class="g-layout">
          <nav class="toc" aria-label="Player Guide contents"><b>Contents</b>${window.GUIDE_TOC || ''}</nav>
          <div class="g-main">${window.GUIDE_HTML || '<p class="muted">The guide could not be loaded.</p>'}</div>
        </div>
      </div>`;
    const markChapter = (id) => {
      $$('.player-guide .toc a', view).forEach((link) => {
        if (link.getAttribute('href') === '#' + id) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    };
    const jump = (id) => {
      const el = document.getElementById(id);
      if (!el) return;
      markChapter(id);
      el.scrollIntoView({ behavior: 'smooth' });
      history.replaceState(null, '', '#/guide/' + id);
    };
    // Chapter links are plain #ids; route links (#/...) are left alone.
    $('.guide', view).addEventListener('click', (e) => {
      const a = e.target.closest('a[href^="#"]');
      if (!a || a.getAttribute('href').startsWith('#/')) return;
      e.preventDefault();
      jump(a.getAttribute('href').slice(1));
    });
    // After the router's scroll-to-top; instant so the smooth scroll doesn't stop halfway.
    if (chapter) {
      markChapter(chapter);
      setTimeout(() => document.getElementById(chapter)?.scrollIntoView({ behavior: 'instant' }), 50);
    }
  };

  // Donate (text in js/donate.js): ranks, how to get them, every perk by group. #/donate/d-slayer opens a section.
  views.donate = async (section) => {
    setTitle('Donate');
    view.innerHTML = `
      <div class="crumbs"><a href="#/">Home</a> › Donate</div>
      <div class="guide donate">
        <header class="g-hero">
          <h1>Donate</h1>
          <p>Support the realm · Explore donator ranks and rewards</p>
        </header>
        ${window.DONATE_RANKS || ''}
        <div class="g-layout">
          <nav class="toc"><b>Contents</b>${window.DONATE_TOC || ''}</nav>
          <div class="g-main">${window.DONATE_HTML || '<p class="muted">This page could not be loaded.</p>'}</div>
        </div>
      </div>`;
    $('.guide', view).addEventListener('click', (e) => {
      const a = e.target.closest('a[href^="#"]');
      if (!a || a.getAttribute('href').startsWith('#/')) return;
      e.preventDefault();
      const id = a.getAttribute('href').slice(1);
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      history.replaceState(null, '', '#/donate/' + id);
    });
    if (section) setTimeout(() => document.getElementById(section)?.scrollIntoView({ behavior: 'instant' }), 50);
  };

  // Features: what makes the server different, with pictures of the real menus (text in js/features.js).
  views.features = async (section) => {
    setTitle('Features');
    view.innerHTML = `
      <div class="crumbs"><a href="#/">Home</a> › Features</div>
      <div class="guide features">
        <header class="g-hero">
          <h1>What makes Shadow of Death different</h1>
          <p>A full Menu Hub, shops from anywhere, hotbars, keybinds you control, and more. This is what you get here that you won't find on other servers.</p>
        </header>
        <div class="g-layout">
          <nav class="toc"><b>Features</b>${window.FEATURES_TOC || ''}</nav>
          <div class="g-main">${window.FEATURES_HTML || '<p class="muted">This page could not be loaded.</p>'}</div>
        </div>
      </div>`;
    $('.guide', view).addEventListener('click', (e) => {
      const a = e.target.closest('a[href^="#"]');
      if (!a || a.getAttribute('href').startsWith('#/')) return;
      e.preventDefault();
      const id = a.getAttribute('href').slice(1);
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      history.replaceState(null, '', '#/features/' + id);
    });
    if (section) setTimeout(() => document.getElementById(section)?.scrollIntoView({ behavior: 'instant' }), 50);
  };

  // New Updates: the big player-facing changes (text in js/updates.js, shown by js/patchbook.js).
  views.updates = async () => {
    setTitle('New Updates');
    view.innerHTML = `
      <div class="crumbs"><a href="#/">Home</a> › New Updates</div>
      <div class="guide update-intro">
        <header class="g-hero">
          <img class="updates-crest" src="img/cinematic/updates-crest.png" alt="" width="156" height="156">
          <h1>New Updates</h1>
          <p>The biggest additions and improvements to Shadow of Death, newest first. Pick an update, filter by type or search.</p>
        </header>
      </div>
      <div id="pb-root"></div>`;
    window.PatchBook.render($('#pb-root', view), window.UPDATES_HTML || '', { featured: true });
  };

  // Owner-only patch notes: every change, in the same format as the patch notes file. The text lives in the
  // database (owner_docs), which only hands it to the owner's account, so it never appears in the site's files.
  views.patches = async () => {
    setTitle('Owner Patch Notes');
    if (!S.me) return needLogin();
    if (S.me.role !== 'owner') return notFound();
    let doc = null;
    try { doc = await api.ownerDoc('patch-notes'); }
    catch (e) { console.warn('owner patch notes:', e); } // e.g. owner-patches.sql not run yet
    view.innerHTML = `
      <div class="crumbs"><a href="#/">Home</a> › Owner patch notes</div>
      <div class="guide update-intro owner-update-intro">
        <header class="g-hero">
          <img class="updates-crest" src="img/cinematic/owner-crowned-skull.png" alt="" width="156" height="156">
          <h1>Owner Patch Notes</h1>
          <p>Private: only the owner account can see this page. Every change, owner tools and Server Manager included.</p>
          ${doc?.updated_at ? `<p class="muted">Last updated ${esc(new Date(doc.updated_at).toLocaleString())}</p>` : ''}
        </header>
      </div>
      <div id="pb-root"></div>`;
    if (!doc) {
      $('#pb-root', view).innerHTML = '<div class="panel realm-panel pad center narrow muted">No owner patch notes yet.</div>';
      return;
    }
    window.PatchBook.render($('#pb-root', view), doc.html);
  };

  // Owner-only Skilling (#/skilling): which skills have been fully checked and tested. The list lives in the database
  // (owner_docs 'skilling-status', pushed from the owner's PC by push-skilling-status.sh from "Skilling Status.json").
  views.skilling = async () => {
    setTitle('Skilling');
    if (!S.me) return needLogin();
    if (S.me.role !== 'owner') return notFound();
    let doc = null;
    try { doc = await api.ownerDoc('skilling-status'); } catch (e) { console.warn('skilling status:', e); }
    const data = doc ? JSON.parse(doc.html) : { skills: [] };
    const tabs = [['working', 'Working'], ['testing', 'Testing'], ['untested', 'Untested / not checked']];
    let cur = (location.hash.split('?tab=')[1]) || 'testing';
    view.innerHTML = `
      <div class="crumbs"><a href="#/">Home</a> › Skilling</div>
      <div class="guide">
        <header class="g-hero"><h1>Skilling</h1>
          <p>Private: only the owner account can see this page. <b>Working</b> = checked by Claude and fully tested by you. <b>Testing</b> = checked and fixed, your test is open on <a href="#/tests">Feature Tests</a>. <b>Untested</b> = not gone through yet.</p>
          ${data.updated ? `<p class="muted">Last updated ${esc(data.updated)}</p>` : ''}</header>
        <div id="sk-tabs" style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center;margin:12px 0"></div>
        <div id="sk-list" class="panel pad"></div></div>`;
    const draw = () => {
      $('#sk-tabs', view).innerHTML = tabs.map(([k, l]) => {
        const n = data.skills.filter(s => s.status === k).length;
        return `<button class="btn${k === cur ? ' primary' : ''}" data-k="${k}">${l} (${n})</button>`;
      }).join('');
      const list = data.skills.filter(s => s.status === cur);
      $('#sk-list', view).innerHTML = list.length
        ? list.map(s => { const fx = s.fixes || []; const head = `<b>${esc(s.name)}</b>${fx.length ? ` <span class="muted" style="font-size:.85em">· ${fx.length} fix${fx.length > 1 ? 'es' : ''}</span>` : ''}`; return fx.length ? `<details style="padding:8px 0;border-bottom:1px solid rgba(255,255,255,.08)"><summary style="cursor:pointer">${head}</summary>${s.note ? `<p class="muted" style="margin:6px 0">${esc(s.note)}</p>` : ''}<ul style="margin:4px 0 0 18px;padding:0">${fx.map(x => `<li style="margin:3px 0">${esc(x)}</li>`).join('')}</ul></details>` : `<div style="padding:8px 0;border-bottom:1px solid rgba(255,255,255,.08)">${head}${s.note ? `<div class="muted">${esc(s.note)}</div>` : ''}</div>`; }).join('')
        : '<p class="muted center">Nothing here yet.</p>';
      $('#sk-tabs', view).querySelectorAll('button').forEach(b => b.onclick = () => { cur = b.dataset.k; draw(); });
    };
    draw();
  };

  // Feature Tests (owner) and My Tests (beta testers) live in tests.js.
  const testViews = window.makeTestViews({ api, S, view, needLogin, notFound, setTitle });
  views.tests = testViews.tests;
  views.beta = testViews.beta;
  views.admin = window.makeAdminViews({ api, S, view, needLogin, notFound, setTitle }).admin;

  // ---------- High Scores ----------
  // Filled by the game server every minute (supabase/highscores.sql). Tabs per game mode, Overall + 25 skills,
  // and a player card with every skill (click a name, or look someone up).
  const SKILLS = ['Attack', 'Defence', 'Strength', 'Constitution', 'Ranged', 'Prayer', 'Magic', 'Cooking', 'Woodcutting', 'Fletching',
    'Fishing', 'Firemaking', 'Crafting', 'Smithing', 'Mining', 'Herblore', 'Agility', 'Thieving', 'Slayer', 'Farming',
    'Runecrafting', 'Hunter', 'Construction', 'Summoning', 'Dungeoneering'];
  const skillIcon = (s) => s < 0 ? '<img class="hs-icon" src="img/favicon-crowned-32.png" alt="">' : `<img class="hs-icon" src="img/skills/${s}.png" alt="">`;
  const skillSlug = (s) => s < 0 ? 'overall' : SKILLS[s].toLowerCase();
  const n = (v) => Number(v || 0).toLocaleString('en-US');
  const hsRanked = (rows, mode, s) => rows.filter((r) => r.mode_key === mode).sort((a, b) =>
    (s < 0 ? (b.total_level - a.total_level) || (b.total_xp - a.total_xp) : (b.xp[s] - a.xp[s]) || (b.levels[s] - a.levels[s]))
    || a.display_name.localeCompare(b.display_name));

  views.highscores = async (modeArg, skillArg, pageArg) => {
    setTitle('High Scores');
    let rows = null;
    try { rows = await api.highscores(); } catch (e) { console.warn('high scores:', e); }
    const head = `<div class="crumbs"><a href="#/">Home</a> › High Scores</div>
      <div class="page-head realm-banner hs-banner"><div><h1>High Scores</h1><p class="muted">Top players on every game mode. Updates every minute. Click a name to see all their skills.</p></div>
        <form class="member-search" id="hs-find">Look up a player<input id="hs-q" class="search" type="search" placeholder="Player name…" autocomplete="off"></form></div>`;
    if (!rows || !rows.length) {
      view.innerHTML = head + `<div class="panel realm-panel pad center narrow muted">${rows ? 'Nobody is on the High Scores yet.' : 'The High Scores are not switched on yet. Check back soon!'}</div>`;
      return;
    }
    const modes = [...new Map(rows.map((r) => [r.mode_key, r])).values()].sort((a, b) => a.mode_order - b.mode_order);
    const players = (key) => rows.filter((r) => r.mode_key === key).length;
    const mode = modes.find((m) => m.mode_key === modeArg) // otherwise the mode most people play
      || modes.reduce((best, m) => players(m.mode_key) > players(best.mode_key) ? m : best);
    const skill = Math.max(-1, SKILLS.findIndex((x) => x.toLowerCase() === (skillArg || '').toLowerCase()));
    const list = hsRanked(rows, mode.mode_key, skill);
    const size = 25, pages = Math.max(1, Math.ceil(list.length / size));
    const pageNo = Math.min(pages, Math.max(1, +pageArg || 1));
    const link = (m, s, p) => `#/highscores/${m}/${skillSlug(s)}${p > 1 ? '/' + p : ''}`;
    const rowHtml = (r, i) => `<tr><td class="hs-rank">${i + 1}</td>
      <td><button class="hs-name" data-player="${esc(r.game_username)}">${esc(r.display_name)}</button></td>
      <td>${skill < 0 ? n(r.total_level) : r.levels[skill]}</td><td>${n(skill < 0 ? r.total_xp : r.xp[skill])}</td></tr>`;
    view.innerHTML = head + `
      <nav class="hs-modes" aria-label="Game modes">${modes.map((m) => `<a href="${link(m.mode_key, skill, 1)}" class="${m === mode ? 'on' : ''}">${esc(m.mode_name)}</a>`).join('')}</nav>
      <div class="hs-layout">
        <nav class="panel realm-panel hs-skills" aria-label="Skills">
          ${[-1, ...SKILLS.keys()].map((s) => `<a href="${link(mode.mode_key, s, 1)}" class="${s === skill ? 'on' : ''}">${skillIcon(s)}<span>${s < 0 ? 'Overall' : SKILLS[s]}</span></a>`).join('')}
        </nav>
        <section class="panel realm-panel hs-board">
          <div class="panel-head"><h2>${skillIcon(skill)} ${skill < 0 ? 'Overall' : SKILLS[skill]} <span>${esc(mode.mode_name)}</span></h2></div>
          <table class="hs-table"><thead><tr><th>Rank</th><th>Player</th><th>${skill < 0 ? 'Total level' : 'Level'}</th><th>XP</th></tr></thead>
            <tbody>${list.slice((pageNo - 1) * size, pageNo * size).map((r, i) => rowHtml(r, (pageNo - 1) * size + i)).join('')}</tbody></table>
          ${pages > 1 ? `<nav class="pager">${Array.from({ length: pages }, (_, i) => `<a href="${link(mode.mode_key, skill, i + 1)}" class="${i + 1 === pageNo ? 'on' : ''}">${i + 1}</a>`).join('')}</nav>` : ''}
        </section>
      </div>
      <dialog id="hs-player" class="hs-dialog"></dialog>`;

    const dlg = $('#hs-player');
    const openPlayer = (username) => {
      const r = rows.find((x) => x.game_username === username);
      if (!r) return;
      const rankOf = (s) => hsRanked(rows, r.mode_key, s).indexOf(r) + 1;
      const tile = (s) => {
        const lvl = s < 0 ? n(r.total_level) : r.levels[s];
        return `<a class="hs-tile${s >= 0 && r.levels[s] >= 99 ? ' maxed' : ''}${s < 0 ? ' overall' : ''}" href="${link(r.mode_key, s, Math.ceil(rankOf(s) / size))}" title="${n(s < 0 ? r.total_xp : r.xp[s])} XP">
          ${skillIcon(s)}<b>${lvl}</b><span class="hs-tile-name">${s < 0 ? 'Overall' : SKILLS[s]}</span>
          <span class="hs-tile-meta">Rank ${n(rankOf(s))} · ${n(s < 0 ? r.total_xp : r.xp[s])} XP</span></a>`;
      };
      dlg.innerHTML = `<div class="hs-card">
        <header><div><h2>${esc(r.display_name)}</h2><p>${esc(r.mode_name)} · Total level ${n(r.total_level)} · ${n(r.total_xp)} XP · Overall rank ${n(rankOf(-1))}</p></div>
          <button class="btn ghost sm" data-close aria-label="Close">✕</button></header>
        <div class="hs-grid">${[...SKILLS.keys()].map(tile).join('')}${tile(-1)}</div>
        <p class="hs-hint">Click a skill to jump to its list. Hover a skill for the exact XP.</p></div>`;
      $('[data-close]', dlg).onclick = () => dlg.close();
      $$('a', dlg).forEach((a) => a.addEventListener('click', () => dlg.close()));
      dlg.showModal();
    };
    dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); }); // click outside the card
    $$('[data-player]').forEach((b) => b.onclick = () => openPlayer(b.dataset.player));
    $('#hs-find').onsubmit = (e) => {
      e.preventDefault();
      const q = $('#hs-q').value.trim().toLowerCase();
      if (!q) return;
      const hit = rows.find((r) => r.display_name.toLowerCase() === q || r.game_username === q.replace(/ /g, '_'))
        || rows.find((r) => r.display_name.toLowerCase().includes(q));
      if (hit) openPlayer(hit.game_username); else toast('Nobody by that name is on the High Scores.');
    };
  };

  function notFound(msg = 'That page does not exist.') {
    setTitle('Not found');
    view.innerHTML = `<div class="panel pad center narrow"><h1>Not found</h1><p class="muted">${esc(msg)}</p><a class="btn" href="#/">Go home</a></div>`;
  }

  // ---------- router ----------
  views.play = () => {
    setTitle('Get the Client');
    view.innerHTML = `
      <div class="crumbs"><a href="#/">Home</a> › Get the Client</div>
      <section class="client-page">
        <header class="client-heading">
          <img src="img/cinematic/wordmark-client.png" alt="Shadow of Death" width="1774" height="887">
          <h1>Get the Client</h1>
        </header>
        <div class="client-platforms">
          <article class="client-platform client-windows">
            <h2>Windows</h2>
            <p>Installer with Java included.</p>
            <a class="btn client-download" href="${esc(cfg.downloadUrl)}" download="${esc(cfg.downloadName)}">Download for Windows <span>.exe · about 40 MB</span></a>
            <p class="client-smartscreen">Windows says <b>"Windows protected your PC"</b>? Click <b>More info</b>, then <b>Run anyway</b>.</p>
          </article>
          <article class="client-platform client-mac" tabindex="0">
            <h2>Mac</h2>
            <p><b>NEW build, December 11:</b> new launcher look with the latest updates on the front. Same client as Windows with the HD on/off switch (type <code>::hd</code> in game). On a Mac the full HD effects can't run yet, so it uses the basic graphics. Already have it? No need to download again: your game keeps updating itself.</p>
            <a class="btn client-download" href="download/Shadow-of-Death-HD-TEST-Mac.tar.gz?v=2026121113" download="Shadow-of-Death-HD-TEST-Mac.tar.gz">Download for Mac <span>.tar.gz &middot; about 92 MB</span></a>
          </article>
          <article class="client-platform client-mobile" tabindex="0">
            <h2>Mobile</h2>
            <p><b>NEW:</b> play on your iPhone, iPad or Android phone. Same server, same account. Open this on your phone and tap the button below.</p>
            <a class="btn client-download" href="http://shadowofdeath.duckdns.org:43602" target="_blank" rel="noopener">Play on your phone <span>opens in your browser</span></a>
            <ol class="client-mobile-steps">
              <li>Tap the button above on your phone (Safari on iPhone and iPad, Chrome on Android).</li>
              <li><b>Put it on your home screen.</b> iPhone and iPad: tap <b>Share</b> (the square with the arrow), then <b>Add to Home Screen</b>. Android: tap the <b>&#8942;</b> menu, then <b>Add to Home screen</b>.</li>
              <li>Open <b>Shadow of Death</b> from your home screen and turn the phone sideways. The first start takes a moment while the game downloads.</li>
            </ol>
            <p class="client-smartscreen">It is new, so expect a few rough edges. Found a bug? Use the round <b>!</b> button in game. Full help: Player Guide, chapter 1.</p>
          </article>
        </div>
        <section class="guide panel realm-panel client-install">
          <div class="panel-head"><h2>Download &amp; install</h2></div>
          <div class="client-install-body">${window.CLIENT_INSTALL_STEPS()}</div>
        </section>
        <section class="guide panel realm-panel client-install" aria-labelledby="client-account">
          <div class="panel-head"><h2 id="client-account">Your account</h2></div>
          <div class="client-install-body grid">
            <article class="card">
              <h3>Create your game account</h3>
              <p>There’s no game sign-up page. On the game’s login screen, enter a username and password and click Login. Your account is created the first time you log in.</p>
              <p>Use 12 characters or fewer, including spaces. Only letters, numbers and spaces are allowed. Your name can’t start or end with a space or underscore, or contain “mod”, “admin” or “owner”.</p>
            </article>
            <article class="card">
              <h3>Password and game mode</h3>
              <p>Remember your password. It’s the only protection for your account, and there’s no email reset.</p>
              <p>New accounts must choose a game mode before they can move. You can’t change it later.</p>
            </article>
            ${cfg.discordUrl ? `<article class="card client-discord">
              <h3>Join the Discord</h3>
              <p>News, patch notes, events, help and the community. When you join, click <b>Verify</b> in #verify and type your in-game username to open the server. Make your game account first.</p>
              <p><a class="btn" href="${esc(cfg.discordUrl)}" target="_blank" rel="noopener">Join the Discord</a></p>
            </article>` : ""}
            <article class="card">
              <h3>Saved logins</h3>
              <p>After your first login, a card with your name appears below the login box. Click it to log in next time. You can save up to four accounts. Click the small X to forget one.</p>
            </article>
          </div>
        </section>
        <section class="guide panel realm-panel client-install" aria-labelledby="client-forum-account">
          <div class="panel-head"><h2 id="client-forum-account">Forum account vs game account</h2></div>
          <div class="client-install-body">
            <div class="card">
              <p><strong>These are two separate accounts.</strong> Signing into one doesn’t sign you into the other. You can play without a forum account and use the forums without playing.</p>
              <p>To link them, log into the game and type <code>::forums</code> in chat. Enter the six-letter code the game shows you in the website’s settings. Once linked, your forum profile shows your levels, rank and “In game now” status.</p>
            </div>
          </div>
        </section>
        <section class="guide panel realm-panel client-install" aria-labelledby="client-troubleshooting">
          <div class="panel-head"><h2 id="client-troubleshooting">Troubleshooting</h2></div>
          <div class="client-install-body">
            <ul>
              <li><strong>“Windows protected your PC”</strong> — Click <strong>More info</strong>, then <strong>Run anyway</strong>. The installer is new and isn’t from a big company.</li>
              <li><strong>First launch feels slow</strong> — Antivirus software like AVG may scan the first launch. Wait for the scan to finish.</li>
              <li><strong>Black screen when you maximise</strong> — Open the launcher’s Settings and turn on “safe graphics”.</li>
              <li><strong>Can’t connect</strong> — The server may be restarting, which takes about a minute. Check the status in the launcher, then try again.</li>
              <li><strong>Forgot your password</strong> — There’s no automatic reset. Ask staff.</li>
              <li><strong>Picked the wrong game mode</strong> — You can’t change it. If you want a different mode, make a new account.</li>
              <li><strong>Still stuck?</strong> Ask on the forums.</li>
            </ul>
          </div>
        </section>
      </section>`;
  };


  // ---------- Roadmap, Item lookup, Vote ----------
  const ideaRows = (list, mine, buttons) => {
    const total = list.reduce((a, b) => a + b.votes, 0) || 1;
    return list.map((o) => `<div class="vote-row"><div class="vote-top"><b>${esc(o.title)}</b><span class="muted">${o.votes} vote${o.votes === 1 ? '' : 's'}</span>
      ${buttons ? `<button type="button" class="btn sm${mine === o.id ? '' : ' ghost'}" data-vote="${o.id}">${mine === o.id ? 'Your vote' : 'Vote'}</button>` : ''}
      ${buttons && S.me?.role === 'owner' ? `<button type="button" class="btn sm ghost" data-close="${o.id}">Remove</button>` : ''}</div>
      <span class="vote-bar"><i style="width:${o.votes / total * 100}%"></i></span></div>`).join('');
  };

  views.roadmap = async () => {
    setTitle('Roadmap');
    // a new address every ten minutes, so an updated picture is not hidden by the browser's saved copy
    const fresh = Math.floor(Date.now() / 600000);
    const pic = (file, title) => `<h2>${title}</h2><p class="muted">Tap the picture to see it full size.</p>
      <a href="img/roadmap/${file}?t=${fresh}" target="_blank" rel="noopener"><img class="road-pic" src="img/roadmap/${file}?t=${fresh}" alt="${title}"></a>`;
    view.innerHTML = `<div class="crumbs"><a href="#/">Home</a> › Roadmap</div>
      <div class="panel pad">${pic('roadmap-wide.png', 'The road so far')}${pic('roadmap-before-after.png', 'Before and after')}
        <h2>Coming next?</h2><div id="road-next"><p class="muted">You will be able to vote on what gets built next.</p></div>
        <p><a class="btn" href="#/vote">Vote on what comes next</a></p></div>`;
    try {
      const list = await api.pollResults();
      if (list.length && $('#road-next')) $('#road-next').innerHTML = '<p class="muted">Ideas players are voting on right now.</p>' + ideaRows(list);
    } catch (e) { /* the vote table is not set up yet */ }
  };

  views.guides = async () => {
    setTitle('New Guides');
    // a new address every ten minutes, so an updated picture is not hidden by the browser's saved copy
    const fresh = Math.floor(Date.now() / 600000);
    const pic = (file, title) => `<a href="img/guides/${file}.jpg?t=${fresh}" target="_blank" rel="noopener"><img class="guide-pic" src="img/guides/${file}.jpg?t=${fresh}" alt="${title}" loading="lazy"></a>`;
    const raid = (title, id) => `<div><h3>${title}</h3>${pic(id + '-setup', title + ': inventory, potions and prayers')}${pic(id + '-rooms', title + ': every room and boss')}
      <p><a class="btn" href="img/guides/${id}-guide.pdf?t=${fresh}" target="_blank" rel="noopener">Full written guide (PDF)</a></p></div>`;
    const parts = [['raids', 'Raids'], ['new-player', 'New player'], ['money', 'Money making'], ['bosses', 'Boss drops'], ['capes', 'Capes'], ['boxes', 'Boxes and keys'], ['shops', 'Shops'], ['slayer', 'Slayer'], ['pets', 'Pets'], ['donations', 'Donations'], ['soulblade', 'Soulblade']];
    const section = (id, title, body) => `<div class="panel pad guide-section" id="guides-${id}"><h2>${title}</h2>${body}</div>`;
    view.innerHTML = `<div class="crumbs"><a href="#/">Home</a> › New Guides</div>
      <div class="panel pad"><h2>New guides</h2><p class="muted">Tap any picture to see it full size.</p>
        <p class="guide-jump">${parts.map(([id, name]) => `<button type="button" class="btn sm" data-part="${id}">${name}</button>`).join('')}</p></div>` +
      section('raids', 'Raids', `<div class="guide-gear">${pic('gear', 'What to wear for both raids')}</div>
        <div class="guide-cols">${raid('Theatre of Blood', 'theatre-of-blood')}${raid('Chambers of Xeric', 'chambers-of-xeric')}</div>`) +
      section('new-player', 'New player', `<div class="guide-cols"><div>${pic('new-player-start', 'Pick a mode, starter kit and first hour')}</div><div>${pic('new-player-home', 'Where everything is at home')}</div></div>`) +
      section('money', 'Money making', `<div class="guide-gear">${pic('money-making', 'Every good way to earn coins')}</div>`) +
      section('bosses', 'Boss drops', `<div class="guide-cols"><div>${pic('boss-drops-big', 'Big boss drops and chances')}</div><div>${pic('boss-drops-fast', 'Fast boss drops and chances')}${pic('raid-drops', 'Raid chest drops and chances')}</div></div>`) +
      section('capes', 'Capes and defenders', `<div class="guide-gear">${pic('capes-and-defenders', 'How to get them, what to wear and pray')}</div>`) +
      section('boxes', 'Mystery boxes and key chests', `<div class="guide-cols"><div>${pic('mystery-boxes', 'Mystery boxes and chances')}</div><div>${pic('key-chests', 'Keys and chests')}${pic('slayer-caskets', 'Slayer caskets')}</div></div>`) +
      section('shops', 'Where to buy', `<div class="guide-cols"><div>${pic('shops-melee', 'Melee shops')}${pic('shops-supplies', 'Supply shops')}${pic('shops-points', 'Points shops')}</div><div>${pic('shops-ranged-and-magic', 'Ranged and magic shops')}${pic('shops-skilling', 'Skilling shops')}${pic('shops-top-gear', 'Top gear shops')}</div></div>`) +
      section('slayer', 'Slayer', `<div class="guide-cols"><div>${pic('slayer', 'Slayer masters, teleports and duo')}</div><div>${pic('elite-slayer', 'Elite Slayer and Boss Slayer')}</div></div>`) +
      section('pets', 'Pets', `<div class="guide-gear">${pic('pets', 'Every pet, source and chance')}</div>`) +
      section('donations', 'Donations and free bonds', `<div class="guide-gear">${pic('donations-and-bonds', 'Bonds, ranks and how to get bonds free')}</div>`) +
      section('soulblade', 'The Soulblade: quest and sword', `<p class="muted">Built, not tested in the game yet.</p>    <div class="soul-part"><h3>The Soulblade quest, start to finish</h3><p><b>Soul of the Shadow Knight</b> gives you the Soulblade. You need combat level 70. Talk to <b>Captain Vaelor</b> in the chapel on the home island (the quest is also in the Quests tab, with a teleport). He gives you a <b>Cracked Hilt</b> and a <b>Soul Journal</b>. Read the journal any time and a pop-up tells you your next step.</p>
      <p><b>1. Find four fragments.</b> <b>Rage</b>: kill any demon. <b>Sorrow</b>: mine the Weeping stone by Vaelor (30 Mining). <b>Hunger</b>: kill any monster of combat level 20 or more. <b>Silence</b>: use the Silent stone by Vaelor. Each find gives a line of memory from a fallen Shadow Knight.</p>
      <p><b>2. Fill them with souls.</b> Carry each fragment and kill: 40 demons (Rage), 40 undead (Sorrow), 60 monsters of combat 20+ (Hunger), 25 dragons (Silence). The journal shows each count.</p>
      <p><b>3. The ritual.</b> With all four full, talk to Vaelor (or click the Shadow altar next to him) and he runs the ritual.</p>
      <p><b>4. The Shadow of Vaelor.</b> Ask Vaelor to call the shadow. It appears next to you in the open and fights only you. It cannot kill you: when you are badly hurt, or it is low, it retreats. It speeds up when hurt, and below a fifth of its health it winds up a big <b>SOUL SLAM</b>. Beat it to win the Shadow's Fragment.</p>
      <p><b>5. The ending.</b> Take the fragment to Vaelor and choose: <b>free him</b> or <b>bind him into the blade</b>. You get the Soulblade, 3 Quest Points, 50,000 coins and 2 Squeal of Fortune spins, and you can name your blade. Lost the sword? Ask Vaelor for it back. It is never lost on death.</p>
      <p><b>Hard mode.</b> After the quest, ask Vaelor to <b>call the shadow (hard mode)</b>. It is much tougher. The first win gives your sword a glowing <b>aura</b> and a world message. <i>Built, not tested in the game yet.</i></p></div>
    <div class="soul-part"><h3>How the Soulblade works</h3><p>The sword grows from <b>soul level 1 to 10</b>. Every kill with it feeds it (the monster's health divided by 10 in soul XP, at most 10,000 a kill). The totals for levels 2 to 10 are 5,000, 20,000, 50,000, 100,000, 180,000, 300,000, 500,000, 800,000 and 1,200,000. Right-click it and click <b>Check soul</b> to see its level, name, paths, heal and awakening progress. The green bar on screen shows its progress while you hold it.</p>
      <p><b>Stats.</b> Level 1 is 69 slash, 50 crush, +70 strength. Level 10 is 215 slash, 110 crush, +211 strength, about a fifth above the best raid weapon. It grows evenly between.</p>
      <p><b>Healing.</b> Every melee hit heals you a share of the damage: 2% at level 1 up to 10% at level 10.</p>
      <p><b>Special attack, Soul Rend</b> (soul level 5). Costs 50% special energy. A strong swing, up to 1.5 times your top hit, that heals you for half of what it deals.</p>
      <p><b>Awakening</b> (soul level 10). Kill 5 bosses (2,300+ health), 3 mega bosses (10,000+ health) and finish 1 raid with the sword, all after level 10. Then carry it in your backpack, talk to Vaelor and click <b>Awaken my blade</b>. It becomes the <b>Awakened Soulblade</b> with +10% attack and strength, and the server announces it. <i>Built, not tested in the game yet.</i></p></div>
    <div class="soul-part"><h3>Soulblade paths: every choice</h3><p>At soul levels 3, 6 and 9 the sword opens a new <b>path</b>. Right-click it, click <b>Paths</b>, <b>Choose my next path</b>. You keep the earlier ones: <b>all three stack</b>. Each choice gives something and costs something.</p>
      <p><b>Choice 1 (level 3).</b> <b>Hungry</b>: 25% more soul XP, but strength bonus 10% lower. <b>Furious</b>: strength bonus 10% higher, but 25% less soul XP.</p>
      <p><b>Choice 2 (level 6).</b> <b>Hunter</b>: 15% more damage on your Slayer task, 10% less on bosses. <b>Giant-slayer</b>: 15% more damage on bosses (2,300+ health), 10% less on normal monsters.</p>
      <p><b>Choice 3 (level 9).</b> <b>Reaper</b>: heal 3% more of every hit, but you take 10% more damage. <b>Guardian</b>: you take 5% less damage, but deal 10% less damage.</p>
      <p>Total bonus damage never goes over +40%. To change your mind, click <b>Paths</b> then <b>Forget my paths</b> for 5,000,000 coins. <i>Built, not tested in the game yet.</i></p></div>
`);
    view.querySelectorAll('[data-part]').forEach((b) => b.addEventListener('click', () => document.getElementById('guides-' + b.dataset.part).scrollIntoView({ behavior: 'smooth' })));
  };

  views.vote = async () => {
    setTitle('Vote');
    view.innerHTML = `<div class="crumbs"><a href="#/">Home</a> › Vote</div>
      <div class="panel pad vote-page"><h1>What should we build next?</h1>
        <p class="muted">One vote each. You can change it any time. Votes on the Discord post count too.</p>
        <div id="vote-root"><p class="muted">Loading...</p></div></div>`;
    const box = $('#vote-root');
    const draw = async () => {
      let list, mine;
      try { list = await api.pollResults(); mine = await api.myVote(); }
      catch (e) { box.innerHTML = '<p class="muted">Voting opens soon.</p>'; return; }
      box.innerHTML = (list.length ? ideaRows(list, mine, true) : '<p class="muted">No ideas to vote on right now.</p>')
        + (S.me ? '' : '<p><a class="btn" href="#/login">Log in to vote</a></p>')
        + (S.me?.role === 'owner' ? '<form class="vote-add"><input name="title" maxlength="100" minlength="3" required placeholder="Add an idea (8 at most show in Discord)" aria-label="New idea"><button class="btn sm" type="submit">Add idea</button></form>' : '');
    };
    box.addEventListener('click', async (e) => {
      const v = e.target.closest('[data-vote]'), c = e.target.closest('[data-close]');
      if (!v && !c) return;
      if (!S.me) return go('#/login');
      try { if (v) await api.castVote(Number(v.dataset.vote)); else await api.closeIdea(Number(c.dataset.close)); await draw(); }
      catch (err) { toast('Could not save that. Try again.', 'error'); }
    });
    box.addEventListener('submit', async (e) => {
      e.preventDefault();
      try { await api.addIdea(new FormData(e.target).get('title').trim()); await draw(); }
      catch (err) { toast('Could not add that idea.', 'error'); }
    });
    await draw();
  };

  let itemData = null;
  views.items = async () => {
    setTitle('Item lookup');
    view.innerHTML = `<div class="crumbs"><a href="#/">Home</a> › Item lookup</div>
      <div class="panel pad item-page"><h1>Item lookup</h1>
        <p class="muted">Type an item to see what drops it, which shop sells it and what it is worth.</p>
        <input class="item-search" type="search" placeholder="Item name, e.g. dragon hatchet" aria-label="Item name" autocomplete="off">
        <div id="item-root"><p class="muted">Loading...</p></div></div>`;
    const box = $('#item-root'), input = $('.item-search');
    try { itemData ||= await (await fetch('data/items.json', { cache: 'no-cache' })).json(); }
    catch (e) { box.innerHTML = '<p class="muted">The item list is not ready yet. Try again later.</p>'; return; }
    const names = Object.keys(itemData);
    const KINDS = ['Dropped by', 'Sold at', 'From boxes and chests'];
    const show = (name) => {
      const it = itemData[name];
      box.innerHTML = `<button type="button" class="btn sm ghost" data-back>‹ Back</button><h2>${esc(name)}</h2><p>Worth about <b>${it.v.toLocaleString('en-US')} coins</b></p>`
        + KINDS.map((title, k) => {
          const rows = it.s.filter((s) => s[0] === k && !/\btest\b/i.test(s[1])); // the owner's test boxes
          return rows.length ? `<h3>${title}</h3><ul class="item-sources">${rows.map((s) => `<li><b>${esc(s[1])}</b><span class="muted">${esc(s[2])}</span></li>`).join('')}</ul>` : '';
        }).join('');
    };
    const search = () => {
      const q = input.value.trim().toLowerCase();
      if (q.length < 2) { box.innerHTML = `<p class="muted">${names.length.toLocaleString('en-US')} items listed. Type at least two letters.</p>`; return; }
      const found = names.filter((n) => n.toLowerCase().includes(q))
        .sort((a, b) => b.toLowerCase().startsWith(q) - a.toLowerCase().startsWith(q) || a.length - b.length).slice(0, 40);
      if (found.length === 1) return show(found[0]);
      box.innerHTML = found.length ? found.map((n) => `<button type="button" class="item-hit" data-item="${esc(n)}">${esc(n)}</button>`).join('')
        : '<p class="muted">Nothing by that name drops or is sold right now.</p>';
    };
    input.addEventListener('input', search);
    box.addEventListener('click', (e) => {
      const hit = e.target.closest('[data-item]');
      if (hit) show(hit.dataset.item); else if (e.target.closest('[data-back]')) search();
    });
    search();
    input.focus();
  };

  views.halloffame = async () => {
    setTitle('Hall of Fame');
    view.innerHTML = `<div class="crumbs"><a href="#/">Home</a> › Hall of Fame</div>
      <div class="panel pad hall-page"><h1>Hall of Fame</h1><p class="muted">The most XP gained and the big drops, month by month.</p>
        <div id="hall-root"><p class="muted">Loading...</p></div></div>`;
    let months = [];
    try { months = await api.hallOfFame(); } catch (e) { /* the table is not set up yet */ }
    const box = $('#hall-root');
    if (!box) return;
    const name = (m) => new Date(m + '-15').toLocaleString('en-US', { month: 'long', year: 'numeric' });
    box.innerHTML = months.length ? months.map((m, i) => `<section class="hall-month"><h2>${name(m.month)}${i ? '' : ' <small class="muted">so far</small>'}</h2>
      <h3>Most XP gained</h3>${m.top.length ? `<ol class="hall-top">${m.top.map((t) => `<li><b>${esc(t.name)}</b><span class="muted">${Number(t.xp).toLocaleString('en-US')} XP</span></li>`).join('')}</ol>` : '<p class="muted">Nobody yet. Go train!</p>'}
      <h3>Drops <small class="muted">${m.drop_count} this month</small></h3>${m.drops.length ? `<ul class="hall-drops">${m.drops.map((d) => `<li>${esc(d)}</li>`).join('')}</ul>` : '<p class="muted">No big drops yet.</p>'}</section>`).join('')
      : '<p class="muted">The first month is being counted. Check back soon.</p>';
  };

  // the small "game is up" badge in the top bar, asked for at most once a minute
  let topStatus = null, topStatusAt = 0;
  async function showTopStatus() {
    const paint = () => {
      const el = document.getElementById('top-status');
      if (!el || !topStatus) return;
      const up = serverUp(topStatus);
      el.hidden = false;
      el.className = 'top-status' + (up ? '' : ' down');
      el.innerHTML = `<i class="dot ${up ? 'on' : ''}"></i>${up ? `${topStatus.players} in game` : 'Server offline'}`;
    };
    paint();
    if (Date.now() - topStatusAt < 60000) return;
    topStatusAt = Date.now();
    topStatus = await api.serverStatus().catch(() => null);
    paint();
  }
  setInterval(showTopStatus, 60000);

  // ---------- Events calendar ----------
  const countdown = (iso) => {
    const mins = Math.round((new Date(iso) - Date.now()) / 60000);
    if (mins <= 0) return 'Happening now';
    const d = Math.floor(mins / 1440), h = Math.floor(mins % 1440 / 60), m = mins % 60;
    return 'In ' + (d ? `${d} day${d > 1 ? 's' : ''} ` : '') + (h ? `${h} h ` : '') + (d ? '' : `${m} min`);
  };
  setInterval(() => document.querySelectorAll('[data-countdown]').forEach((el) => { el.textContent = countdown(el.dataset.countdown); }), 30000);

  views.events = async () => {
    setTitle('Events');
    view.innerHTML = `<div class="crumbs"><a href="#/">Home</a> › Events</div>
      <div class="panel pad events-page"><h1>Events</h1><p class="muted">Drop parties, game nights and more. Times are shown in your own time zone.</p>
        <div id="events-root"><p class="muted">Loading...</p></div></div>`;
    const box = $('#events-root');
    const owner = S.me?.role === 'owner';
    const draw = async () => {
      let list;
      try { list = await api.events(); } catch (e) { box.innerHTML = '<p class="muted">The calendar opens soon.</p>'; return; }
      box.innerHTML = (list.length ? list.map((ev) => `<div class="event-row"><div class="event-count" data-countdown="${esc(ev.starts_at)}">${countdown(ev.starts_at)}</div>
          <div class="event-body"><b>${esc(ev.title)}</b><span class="muted">${new Date(ev.starts_at).toLocaleString([], { weekday: 'long', month: 'long', day: 'numeric', hour: 'numeric', minute: '2-digit', timeZoneName: 'short' })}</span>${ev.details ? `<p>${esc(ev.details)}</p>` : ''}</div>
          ${owner ? `<button type="button" class="btn sm ghost" data-remove="${ev.id}">Remove</button>` : ''}</div>`).join('') : '<p class="muted">Nothing is planned right now. Check back soon.</p>')
        + (owner ? `<form class="event-add form"><h2>Add an event</h2><label>Name<input name="title" maxlength="100" minlength="3" required placeholder="Falador drop party"></label>
          <label>When (your time)<input name="when" type="datetime-local" required></label>
          <label>Details (optional)<textarea name="details" maxlength="300" rows="2"></textarea></label><button class="btn">Add event</button></form>` : '');
    };
    box.addEventListener('click', async (e) => {
      const b = e.target.closest('[data-remove]');
      if (!b) return;
      try { await api.removeEvent(Number(b.dataset.remove)); await draw(); } catch (err) { toast('Could not remove it.', 'error'); }
    });
    box.addEventListener('submit', async (e) => {
      e.preventDefault();
      const f = new FormData(e.target), when = new Date(f.get('when'));
      if (!(when > Date.now())) return toast('Pick a time in the future.', 'error');
      try { await api.addEvent({ title: f.get('title').trim(), starts_at: when.toISOString(), details: f.get('details').trim() }); await draw(); }
      catch (err) { toast('Could not add that event.', 'error'); }
    });
    await draw();
  };

  const routes = [
    [/^\/events$/, views.events],
    [/^\/halloffame$/, views.halloffame],
    [/^\/roadmap$/, views.roadmap],
    [/^\/guides$/, views.guides],
    [/^\/vote$/, views.vote],
    [/^\/items$/, views.items],
    [/^\/?$/, views.home],
    [/^\/play$/, views.play],
    [/^\/forums$/, views.forums],
    [/^\/forum\/(\d+)(?:\/(\d+))?$/, views.forum],
    [/^\/thread\/(\d+)(?:\/(\d+|last))?$/, views.thread],
    [/^\/new\/(\d+)$/, views.newThread],
    [/^\/community$/, views.community],
    [/^\/u\/(.+)$/, views.profile],
    [/^\/members$/, views.members],
    [/^\/friends$/, views.friends],
    [/^\/inbox(?:\/(.+))?$/, views.inbox],
    [/^\/login$/, views.login],
    [/^\/register$/, views.register],
    [/^\/link\/([A-Za-z0-9]+)$/, views.link],
    [/^\/forgot$/, views.forgot],
    [/^\/finish$/, views.finish],
    [/^\/settings(?:\/(game))?$/, views.settings],
    [/^\/rules$/, views.rules],
    [/^\/guide(?:\/([\w-]+))?$/, views.guide],
    [/^\/features(?:\/([\w-]+))?$/, views.features],
    [/^\/donate(?:\/([\w-]+))?$/, views.donate],
    [/^\/updates$/, views.updates],
    [/^\/patches$/, views.patches],
    [/^\/tests$/, views.tests],
    [/^\/skilling$/, views.skilling],
    [/^\/beta$/, views.beta],
    [/^\/admin(?:\/(\w+))?$/, views.admin],
    [/^\/highscores(?:\/([\w-]+)(?:\/(\w+)(?:\/(\d+))?)?)?$/, views.highscores],
  ];
  let routeToken = 0;
  async function route() {
    const path = decodeURIComponent(location.hash.slice(1) || '/');
    // Links from Supabase emails put login details after the #; Supabase reads them itself.
    if (/^(access_token|error|type)=|&access_token=/.test(path)) return go('#/');
    if (S.me?.status === 'incomplete' && !['/finish', '/rules'].includes(path)) return go('#/finish');
    renderHeader();
    inboxPartner = null;
    const token = ++routeToken;
    for (const [re, fn] of routes) {
      const m = path.match(re);
      if (!m) continue;
      loading();
      try { await fn(...m.slice(1)); }
      catch (e) {
        console.error(e);
        if (token === routeToken) view.innerHTML = `<div class="panel pad error narrow"><h2>Something went wrong</h2><p>${esc(errText(e))}</p>
          <button class="btn ghost" onclick="location.reload()">Try again</button></div>`;
      }
      if (token === routeToken) window.scrollTo(0, 0);
      return;
    }
    notFound();
  }
  window.addEventListener('hashchange', route);

  // ---------- friends / unread counts / live updates ----------
  async function refreshSocial() {
    if (!S.me) { S.friends = []; S.requests = { incoming: [], outgoing: [] }; S.unread = {}; bus.emit('counts'); return; }
    const [friends, requests, convos] = await Promise.all([api.friends(), api.requests(), api.conversations()]);
    S.friends = friends; S.requests = requests;
    S.unread = Object.fromEntries(convos.filter((c) => c.unread).map((c) => [c.partner.id, c.unread]));
    bus.emit('friends'); bus.emit('counts');
  }
  window.refreshSocial = refreshSocial;

  let liveChain = Promise.resolve();
  function startLive() {
    liveChain = liveChain.then(() => api.startLive({
      onPresence: (set) => { if (S.me) set.add(S.me.id); S.online = set; bus.emit('presence'); },
      onTyping: (from) => bus.emit('typing', from),
      onMessage: (m) => { bus.emit('message', m); },
      onFriends: async () => {
        const before = S.requests.incoming.length;
        await refreshSocial();
        if (S.requests.incoming.length > before) toast('You have a new friend request!', 'ok');
      },
    })).catch(console.error);
  }

  // Runs once per account change (log in, log out, or another tab).
  let sessionFor;
  async function syncSession() {
    S.me = api.me();
    const id = S.me?.id || null;
    if (id === sessionFor) return false;
    sessionFor = id;
    S.beta = S.me ? await api.betaSelf().catch(() => null) : null; // beta testers get a My Tests page
    await refreshSocial().catch(console.error);
    startLive();
    window.Messenger.reset();
    return true;
  }
  const onLogin = syncSession;

  api.onAuthChange(async (me, event) => {
    if (event === 'PASSWORD_RECOVERY') {
      await syncSession();
      toast('Choose a new password below.', 'ok');
      return go('#/settings');
    }
    const changed = await syncSession();
    if (changed && !/^#\/(login|register)/.test(location.hash)) route();
  });

  // ---------- start ----------
  if (api.mode === 'demo') document.getElementById('demo-banner').hidden = false;
  try { S.me = await api.init(); }
  catch (e) {
    console.error(e);
    toast('Could not reach the database: ' + errText(e), 'error');
  }
  document.getElementById('year').textContent = new Date().getFullYear();
  window.Messenger.init({ api, S, bus, go });
  sessionFor = undefined;
  await syncSession();
  setInterval(() => api.touch().catch(() => {}), 120000);
  api.touch().catch(() => {});
  route();
})();
