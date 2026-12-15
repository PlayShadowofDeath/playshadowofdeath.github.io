// Feature Tests (#/tests, owner) and My Tests (#/beta, beta testers). Beta Tester Plan.md.
// The owner's own marks stay in owner_docs 'feature-test-marks' (read by read-test-marks.sh). Tester marks are rows in
// beta_events (supabase/beta-testers.sql): never changed, the newest row per test + tester is its state.
window.makeTestViews = (ctx) => {
  const { api, S, view, needLogin, notFound, setTitle } = ctx;
  const { esc, toast, errText } = window.U;
  const $ = (sel, root = view) => root.querySelector(sel);
  const $$ = (sel, root = view) => [...root.querySelectorAll(sel)];
  const MARKS = { ok: '&#10003; Works', part: '~ Partly', bad: '&#10007; Broken' };
  const strip = (h) => { const d = document.createElement('div'); d.innerHTML = h; return d.textContent.replace(/\s+/g, ' ').trim(); };
  const when = (t) => { try { return new Date(t).toLocaleDateString(undefined, { month: 'short', day: 'numeric' }); } catch (e) { return ''; } };
  const newest = (events) => { // test id -> tester id ('' = owner) -> newest event
    const m = {};
    [...events].sort((a, b) => a.id - b.id).forEach((e) => { (m[e.test_id] = m[e.test_id] || {})[e.profile_id || ''] = e; });
    return m;
  };
  // a note and, under it, the details the game added by itself
  const said = (note) => { const [main, auto] = String(note).split(/\s*\[Auto\]\s*/); return `“${esc(main)}”${auto ? ` <small class="muted ft-auto">${esc(auto)}</small>` : ''}`; };
  const confused = (e) => String(e.note || '').startsWith('Confusing step');
  const sectionKey = (title) => title.toLowerCase().trim();
  // the checklist sections plus the owner's own typed tests (merged into a section with the same name)
  const merge = (sections, custom) => {
    const out = sections.map((s) => ({ ...s, tests: [...s.tests] }));
    custom.forEach((c) => {
      let s = out.find((x) => sectionKey(x.title) === sectionKey(c.section));
      if (!s) out.push(s = { id: 'my-' + sectionKey(c.section), title: c.section, tag: 'Added by the owner', intro: '', tests: [] });
      s.tests.push({ id: c.id, do: esc(c.do), should: esc(c.should || ''), custom: true });
    });
    return out;
  };
  const testRow = (t, extra) => `<li class="ft-test" data-id="${esc(t.id)}"><div class="ft-do">${t.do.replace(/^<b>\d+\.<\/b>\s*/, '')}</div>
      <div class="ft-marks">${Object.entries(MARKS).map(([k, l]) => `<button type="button" class="ft-mark ${k}">${l}</button>`).join('')}</div>
      <div class="ft-should">${t.should}</div>
      <div class="ft-extra"><textarea placeholder="What happened? What did you see or press?" aria-label="What happened" maxlength="1000"></textarea>
      <select aria-label="Priority"><option value="">Priority...</option><option>High</option><option>Medium</option><option>Low</option></select></div>
      <div class="ft-who"></div>${extra || ''}</li>`;
  const ownerOnly = (s, t) => !!(s.ownerOnly || t?.ownerOnly);
  const sectionHtml = (s, open, tick, me) => `<details class="ft-sec" data-sec="${esc(s.id)}"${open ? ' open' : ''}>
      <summary>${tick && !s.ownerOnly ? `<input type="checkbox" class="ft-assign-sec" aria-label="Assign all of ${esc(s.title)}">` : ''}
        <h2>${esc(s.title)} <small>${esc(s.tag || '')}</small></h2><span class="ft-num"></span>
        <p class="muted">${esc(s.intro || '')}</p></summary>
      <ol class="ft-tests">${s.tests.map((t) => testRow(t, tick ? `${ownerOnly(s, t) ? `<span class="muted">${me ? 'Already on your in-game list.' : 'Owner only: can\'t be given to a tester.'}</span>` : '<label class="ft-assign"><input type="checkbox" class="ft-assign-one"> Assigned</label>'}
        ${t.custom ? '<button type="button" class="ft-del">Delete this test</button>' : ''}` : '')).join('')}</ol></details>`;

  // who is testing right now: the game server writes owner_docs 'beta-live' every 20 seconds
  function watchLive(box) {
    let timer = null;
    const show = async () => {
      let d = null;
      try { d = JSON.parse((await api.ownerDoc('beta-live'))?.html || 'null'); } catch (e) { /* not written yet */ }
      if (!d) { box.innerHTML = ''; return; }
      const mins = (t) => Math.max(0, Math.round((Date.now() - new Date(t)) / 60000));
      const down = Date.now() - new Date(d.at) > 3 * 60000;
      box.innerHTML = `<div class="panel pad ft-livebox"><b>Testing right now</b>${down ? `<p class="muted">The game server is not running (last heard ${mins(d.at)} min ago).</p>`
        : d.testers.map((t) => `<p class="ft-liveline"><span class="ft-dot${t.online ? ' on' : ''}"></span><b>${esc(t.name)}</b> ${!t.online ? '<span class="muted">offline</span>'
          : t.section ? `${esc(t.section)}: ${esc(t.what)} <span class="muted">· ${mins(t.since)} min on this step</span>` : '<span class="muted">online, no step open</span>'}</p>`).join('')}</div>`;
    };
    show();
    timer = setInterval(() => { if (box.isConnected) show(); else clearInterval(timer); }, 20000);
  }

  // ---------------- owner ----------------
  async function tests() {
    setTitle('Feature Tests');
    if (!S.me) return needLogin();
    if (S.me.role !== 'owner') return notFound();
    let def = null, saved = null;
    let game = null;
    const loadGame = async () => { try { game = JSON.parse((await api.ownerDoc('owner-game-marks'))?.html || 'null'); } catch (e) { /* no marks made in game yet */ } };
    try { def = await api.ownerDoc('feature-tests'); saved = await api.ownerDoc('feature-test-marks'); await loadGame(); }
    catch (e) { console.warn('feature tests:', e); }
    view.innerHTML = `
      <div class="crumbs"><a href="#/">Home</a> › Feature tests</div>
      <div class="guide ftests">
        <header class="g-hero"><h1>Feature Tests</h1>
          <p>Private: only the owner account can see this page. Click a heading to open it. Your marks save by themselves, and Claude can read them when you ask.</p></header>
        <div id="ft-live"></div>
        <div id="ft-root"></div></div>`;
    const root = $('#ft-root');
    watchLive($('#ft-live'));
    if (!def) { root.innerHTML = '<div class="panel pad center muted">No checklist on the server yet. Run <code>push-test-checklist.sh</code> on your PC.</div>'; return; }
    let data; try { data = JSON.parse(def.html); } catch (e) { root.innerHTML = '<div class="panel pad center muted">The checklist could not be read.</div>'; return; }

    // beta tables may not exist yet: the checklist still works without them
    let beta = null, testers = [], assigned = [], events = [], custom = [];
    const loadBeta = async () => {
      try {
        [testers, assigned, events, custom] = await Promise.all([api.betaTesters(), api.betaAssignments(), api.betaEvents(), api.betaCustomTests()]);
        beta = true;
      } catch (e) { console.warn('beta testers:', e); beta = false; }
    };
    await loadBeta();

    const KEY = 'sod-feature-tests-marks';
    let st = { marks: {}, notes: {}, prio: {}, mine: {}, gameSeen: {} };
    try { st = Object.assign(st, JSON.parse(saved?.html || localStorage.getItem(KEY) || '{}')); } catch (e) { /* start empty */ }
    let who = ''; // the tester opened on the Assigned tab ('' = the list of names)
    let showTaken = false; // while giving out tests: also show the steps someone else already has
    let tab = '', picked = ''; // '' until the first draw picks Problems (if any) or To do
    const stay = new Set(); // steps just touched stay on screen until you change tab (so a note can still be typed)
    const openSecs = new Set();
    let sections = [], state = {}, timer = null;

    const draw = () => {
      sections = merge(data.sections, custom);
      // headings with nothing a tester can be given go to the bottom (the sort keeps the rest in list order)
      const last = (s) => (s.tests.every((t) => ownerOnly(s, t)) ? 1 : 0);
      sections.sort((a, b) => last(a) - last(b));
      state = newest(events);
      root.innerHTML = `<div class="ft-score"><div class="ft-bar"><i class="g"></i><i class="r"></i></div><div class="ft-counts"></div><span class="ft-status muted"></span>
          <button class="btn small" data-act="refresh" type="button">Refresh</button><button class="btn small" data-act="copy" type="button">Copy report</button><button class="btn small" data-act="clear" type="button">Clear my marks</button></div>
        <div class="ft-tabs"><button type="button" data-tab="todo">To do</button><button type="button" data-tab="free">Not given out</button><button type="button" data-tab="problems">Problems</button><button type="button" data-tab="done">Done</button><button type="button" data-tab="all">Everything</button><button type="button" data-tab="assigned">Assigned</button></div>
        <p class="ft-help muted"></p>
        ${beta ? `<div class="panel pad ft-beta">
            <label>Give tests to <select class="ft-tester"><option value="">Nobody</option><option value="me"${picked === 'me' ? ' selected' : ''}>Me, in game (Beta Panel)</option>${testers.map((t) => `<option value="${esc(t.profile_id)}"${t.profile_id === picked ? ' selected' : ''}>${esc(t.username)} (${esc(t.game_username)})</option>`).join('')}</select></label>
            <span class="muted">${testers.length ? (picked === 'me' ? 'Owner-only steps are already on your in-game list. Tick any others you want there.' : picked ? 'Tick a heading for the whole section, or open it and tick single steps.' : '') : 'No beta testers yet: open a player\'s profile and tick Beta Tester.'}</span>
            ${picked ? `<label class="ft-showtaken"><input type="checkbox" class="ft-show-taken"${showTaken ? ' checked' : ''}> Also show steps somebody else has</label>` : ''}
            <details class="ft-add"><summary>Add my own test</summary>
              <form><input name="section" placeholder="Heading (for example Herblore)" maxlength="100" required list="ft-headings"><datalist id="ft-headings">${sections.map((s) => `<option value="${esc(s.title)}">`).join('')}</datalist>
                <textarea name="do" placeholder="What to do" maxlength="600" required></textarea>
                <textarea name="should" placeholder="What should happen" maxlength="600"></textarea>
                <input name="kit" placeholder="Items the kit gives, for example: herblore level 99, vial of water x10, clean guam x10" maxlength="400">
                <button class="btn small" type="submit">Add test</button></form></details>
          </div>` : '<div class="panel pad muted ft-beta">Beta testers are not switched on yet: run <code>supabase/beta-testers.sql</code> in Supabase (once).</div>'}
        <div class="ft-cards"></div>
        <div class="ft-list">${sections.map((s) => sectionHtml(s, openSecs.has(s.id), !!picked, picked === 'me')).join('')}</div>`;
      refresh();
    };

    const testerEvents = (id) => Object.entries(state[id] || {}).filter(([who, e]) => who && e.mark !== 'clear').map(([, e]) => e);
    const done = (id) => st.marks[id] === 'ok' || testerEvents(id).some((e) => e.mark === 'ok');
    const isBroken = (id) => st.marks[id] === 'bad' || st.marks[id] === 'part' || testerEvents(id).some((e) => e.mark === 'bad' || e.mark === 'part' || e.mark === 'fixed');
    const nameOf = (e) => e.who || testers.find((t) => t.profile_id === e.profile_id)?.username || 'tester';
    const lastNote = (id, pid) => [...events].filter((e) => e.test_id === id && e.profile_id === pid && e.note).sort((a, b) => b.id - a.id)[0]?.note || '';
    const whoHtml = (id) => {
      const lines = testerEvents(id).filter((e) => e.mark !== 'retest' || assigned.some((x) => x.test_id === id && x.profile_id === e.profile_id)).map((e) => {
        const note = e.note || (e.mark === 'fixed' || e.mark === 'retest' ? lastNote(id, e.profile_id) : '');
        const what = e.mark === 'ok' ? `Completed by <b>${esc(nameOf(e))}</b>`
          : e.mark === 'bad' ? `<b>Broken</b>, says ${esc(testers.find((t) => t.profile_id === e.profile_id)?.username || e.who)}`
          : e.mark === 'part' ? `<b>Partly</b>, says ${esc(testers.find((t) => t.profile_id === e.profile_id)?.username || e.who)}`
          : e.mark === 'fixed' ? '<b>Fixed, ready to retest</b>' : `Sent back to ${esc(testers.find((t) => t.profile_id === e.profile_id)?.username || 'tester')}`;
        const can = e.mark !== 'retest';
        return `<div class="ft-ev ${e.mark}">${what} · ${when(e.created_at)}${e.prio ? ` · ${esc(e.prio)}` : ''}${note ? ` <span class="ft-note">${said(note)}</span>` : ''}
          ${can ? `<button type="button" class="ft-retest" data-p="${esc(e.profile_id)}">${e.mark === 'ok' ? 'Reopen' : 'Retest'}</button>` : ''}</div>`;
      });
      const mine = state[id]?.['']; // Claude fixed something the owner marked
      if (mine?.mark === 'fixed' && (st.marks[id] === 'bad' || st.marks[id] === 'part'))
        lines.push('<div class="ft-ev fixed"><b>Fixed, ready to retest</b> <button type="button" class="ft-retest" data-p="">Retest</button></div>');
      return lines.join('');
    };

    // one step, one person: who has it (a tester's id, or 'me' for the owner's own list)
    const holderOf = (id) => assigned.find((x) => x.test_id === id)?.profile_id || (st.mine[id] ? 'me' : '');
    const holderName = (h) => (h === 'me' ? 'you, in game' : testers.find((t) => t.profile_id === h)?.username || 'tester');
    const takenByOther = (id) => { const h = holderOf(id); return !!h && h !== picked; };
    const canGive = (s, t) => !ownerOnly(s, t) && !takenByOther(t.id);
    const unassign = (h, ids) => (h === 'me' ? forMe(ids, false) : run(() => api.betaAssign(h, ids, false)));

    // every step is in exactly one place: a problem, done, or still to do
    const placeOf = (id) => (isBroken(id) ? 'problems' : done(id) ? 'done' : 'todo');
    const holders = (id) => assigned.filter((x) => x.test_id === id).map((x) => testers.find((t) => t.profile_id === x.profile_id)?.username || 'tester').join(', ');
    const badgeOf = (id) => {
      const marks = testerEvents(id).map((e) => e.mark), with_ = holders(id);
      const place = placeOf(id);
      if (place === 'done') return ['done', 'Done'];
      if (place === 'problems') {
        if (marks.includes('bad') || st.marks[id] === 'bad') return ['bad', 'Broken: needs a fix'];
        if (marks.includes('fixed') && !marks.includes('part')) return ['fixed', 'Fixed: send it back'];
        if (state[id]?.['']?.mark === 'fixed' && !marks.includes('part')) return ['fixed', 'Fixed: retest'];
        return ['part', testerEvents(id).some(confused) ? 'Confusing: reword it' : 'Partly: needs a fix'];
      }
      if (testerEvents(id).some((e) => e.mark === 'retest' && assigned.some((x) => x.test_id === id && x.profile_id === e.profile_id))) return ['with', 'Retest waiting' + (with_ ? ': ' + with_ : '')];
      return with_ ? ['with', 'With ' + with_] : ['none', 'Not tested'];
    };
    const HELP = { free: 'Not finished and nobody has these. Pick a tester above and tick them.', todo: 'Nobody has finished these yet. The label says who has each one.', problems: 'Marked Broken or Partly. Fixed ones wait here until you press Retest.',
      done: 'Tested and working.', all: 'Every step.', assigned: 'Who has what. Only the steps each tester has been given.' };

    // the Problems tab: one card per complaint, worst first, with the person's words big
    const KINDS = { bad: 'Broken', part: 'Partly', fixed: 'Fixed: send it back' };
    const problemCards = () => {
      const cards = [];
      sections.forEach((s) => s.tests.forEach((t, i) => {
        const add = (kind, who, date, note, pid) => cards.push({ kind, html: `<div class="ft-card ${kind}" data-id="${esc(t.id)}">
            <div class="ft-card-top"><span class="ft-badge ${kind}">${kind === 'part' && String(note).startsWith('Confusing step') ? 'Confusing: reword it' : KINDS[kind]}</span><b>${esc(who)}</b>${date ? ` <span class="muted">${date}</span>` : ''}
              <button type="button" class="ft-retest" data-p="${esc(pid)}">Retest</button></div>
            <p class="ft-said">${note ? said(note) : '<span class="muted">No note written.</span>'}</p>
            <p class="ft-where">${esc(s.title)}, step ${i + 1}</p>
            <p class="ft-expect"><b>Should:</b> ${t.should}</p>
            <details><summary>Show the steps</summary><div>${t.do}</div></details></div>` });
        testerEvents(t.id).filter((e) => e.mark === 'bad' || e.mark === 'part' || e.mark === 'fixed').forEach((e) =>
          add(e.mark, testers.find((x) => x.profile_id === e.profile_id)?.username || nameOf(e), when(e.created_at), e.note || lastNote(t.id, e.profile_id), e.profile_id));
        const own = st.marks[t.id];
        if (own === 'bad' || own === 'part') add(state[t.id]?.['']?.mark === 'fixed' ? 'fixed' : own, 'You', '', st.notes[t.id] || '', '');
      }));
      const order = { bad: 0, part: 1, fixed: 2 };
      return cards.sort((a, b) => order[a.kind] - order[b.kind]).map((c) => c.html).join('');
    };

    // "Give to..." on an assigned card: move that step to another tester, or onto your own list
    const moveHtml = (s, t, from) => {
      const to = [...(ownerOnly(s, t) ? [] : testers.map((p) => [p.profile_id, p.username])), ['me', 'Me, in game']].filter(([id]) => id !== from);
      return to.length ? `<select class="ft-move" data-h="${esc(from)}" aria-label="Give this step to someone else"><option value="">Give to…</option>${to.map(([id, name]) => `<option value="${esc(id)}">${esc(name)}</option>`).join('')}</select>` : '';
    };
    const move = async (id, from, to) => {
      if (from === 'me') { // theirs first, so a failure leaves it with you
        try { await api.betaAssign(to, [id], true); } catch (e) { toast(errText(e), 'error'); return refresh(); }
        delete st.mine[id]; persist();
      } else {
        try {
          await api.betaAssign(from, [id], false); // one step, one person: free it first
          if (to === 'me') { st.mine[id] = true; persist(); } else {
            try { await api.betaAssign(to, [id], true); } catch (e) { await api.betaAssign(from, [id], true); throw e; }
          }
        } catch (e) { toast(errText(e), 'error'); }
      }
      await loadBeta(); draw();
      toast(`Given to ${holderName(to)}`);
    };

    // the Assigned tab: each tester with only the steps they were given, unanswered ones first
    const assignedHtml = () => {
      const steps = [];
      sections.forEach((s) => s.tests.forEach((t, i) => steps.push({ s, t, i })));
      const everyone = [...testers, ...(Object.keys(st.mine).length ? [{ profile_id: 'me', username: 'You', game_username: 'in game' }] : [])];
      const people = everyone.map((p) => {
        const got = new Set(p.profile_id === 'me' ? Object.keys(st.mine) : assigned.filter((x) => x.profile_id === p.profile_id).map((x) => x.test_id));
        const rows = steps.filter((x) => got.has(x.t.id)).map(({ s, t, i }) => {
          const e = state[t.id]?.[p.profile_id], m = p.profile_id === 'me' ? st.marks[t.id] : e?.mark;
          const [kind, text, order] = !m || m === 'clear' ? ['none', 'Not done yet', 1] : m === 'retest' ? ['with', 'Retest waiting', 0]
            : m === 'part' && confused(e) ? ['part', 'Confusing', 2] : m === 'ok' ? ['done', 'Works', 4] : m === 'fixed' ? ['fixed', 'Fixed: send it back', 3] : m === 'bad' ? ['bad', 'Broken', 2] : ['part', 'Partly', 2];
          const note = p.profile_id === 'me' ? st.notes[t.id] || '' : m && m !== 'ok' && m !== 'clear' ? e.note || lastNote(t.id, p.profile_id) : '';
          return { order, id: t.id, section: s.title, left: order < 2, works: m === 'ok', bad: order === 2 || order === 3, html: `<div class="ft-card ${kind}" data-id="${esc(t.id)}">
              <div class="ft-card-top"><span class="ft-badge ${kind}">${text}</span><b>${esc(s.title)}, step ${i + 1}</b>${moveHtml(s, t, p.profile_id)}<button type="button" class="ft-unassign" data-h="${esc(p.profile_id)}">Unassign</button></div>
              ${note ? `<p class="ft-said">${said(note)}</p>` : ''}
              <details><summary>Show the step</summary><div>${t.do}</div><p class="ft-expect"><b>Should:</b> ${t.should}</p></details></div>` };
        }).sort((a, b) => a.order - b.order);
        const left = rows.filter((r) => r.left).length;
        const head = `<b>${esc(p.username)}</b> <span class="muted">(${esc(p.game_username)})</span>`;
        const works = rows.filter((r) => r.works).length, bad = rows.filter((r) => r.bad).length, n = rows.length || 1;
        const account = events.filter((x) => x.profile_id === p.profile_id && x.test_id === 'reward-account').sort((a, b) => b.id - a.id)[0]?.note;
        const last = events.filter((x) => x.profile_id === p.profile_id && x.test_id !== 'reward-account' && ['ok', 'part', 'bad'].includes(x.mark)).sort((a, b) => b.id - a.id)[0];
        const bar = `<span class="ft-bar ft-person-bar"><i class="g" style="width:${works / n * 100}%"></i><i class="r" style="width:${bad / n * 100}%"></i></span>`;
        // what they finished, by heading; a heading is complete when every step they have in it works
        const headings = [...new Set(rows.map((r) => r.section))].map((title) => {
          const all = rows.filter((r) => r.section === title), ok = all.filter((r) => r.works);
          return { title, ok, total: all.length, complete: ok.length === all.length };
        }).filter((h) => h.ok.length).sort((a, b) => b.complete - a.complete);
        const complete = headings.filter((h) => h.complete).length;
        return { id: p.profile_id, head, rows, headings, bar, account, sum: `${works} work${complete ? ` · ${complete} ${complete === 1 ? 'heading' : 'headings'} complete` : ''} · ${bad} problems · ${left} to do · ${last ? 'last tested ' + when(last.created_at) : 'not tested yet'}` };
      });
      if (!people.length) return '<p class="muted">No beta testers yet.</p>';
      const one = people.find((p) => p.id === who);
      const free = steps.filter(({ s, t }) => !ownerOnly(s, t) && !holderOf(t.id) && placeOf(t.id) === 'todo').length;
      const board = testers.map((p) => {
        const mine = events.filter((x) => x.profile_id === p.profile_id && x.test_id !== 'reward-account' && ['ok', 'part', 'bad'].includes(x.mark) && x.who !== 'Claude');
        return { name: p.username, done: new Set(mine.map((x) => x.test_id)).size, bugs: new Set(mine.filter((x) => x.mark !== 'ok').map((x) => x.test_id)).size };
      }).sort((a, b) => b.done - a.done);
      if (!one) return `<p class="muted"><b>${free}</b> ${free === 1 ? 'step is' : 'steps are'} not given to anybody yet. Click a name to see or take back what they have.</p><div class="panel pad ft-board"><b>Tester leaderboard</b><ol>${board.map((b) => `<li><b>${esc(b.name)}</b> <span class="muted">${b.done} steps finished · ${b.bugs} problems found</span></li>`).join('')}</ol></div>` + people.map((p) => `<button type="button" class="ft-person" data-who="${esc(p.id)}"><span>${p.head}</span><span class="muted">${p.sum} ›</span>${p.bar}</button>`).join('');
      return `<button type="button" class="btn sm" data-who="">‹ All testers</button>
        <h2>${one.head} <small class="muted">${one.sum}</small></h2>${one.bar}
        ${one.rows.some((r) => !r.works) ? `<button type="button" class="btn sm ft-unassign-left" data-h="${esc(one.id)}">Unassign everything not finished (${one.rows.filter((r) => !r.works).length})</button>` : ''}
        ${one.id === 'me' ? '' : `<p class="muted">Reward account: <b>${one.account ? esc(one.account) : 'not picked yet'}</b></p>`}
        ${one.headings.length ? `<h3>Completed</h3>${one.headings.map((h) => `<details class="panel pad ft-finished"><summary><span class="ft-badge done">${h.complete ? 'Complete' : `${h.ok.length} of ${h.total}`}</span> <b>${esc(h.title)}</b> <span class="muted">${h.ok.length} work</span></summary>${h.ok.map((r) => r.html).join('')}</details>`).join('')}` : ''}
        ${one.rows.some((r) => !r.works) ? `<h3>Still to do</h3>${one.rows.filter((r) => !r.works).map((r) => r.html).join('')}` : ''}
        ${one.rows.length ? '' : '<p class="muted">Nothing assigned.</p>'}`;
    };

    const refresh = () => {
      if (!tab) tab = sections.some((s) => s.tests.some((t) => isBroken(t.id))) ? 'problems' : 'todo';
      const count = { todo: 0, free: 0, problems: 0, done: 0, all: 0, assigned: assigned.filter((x) => x.test_id !== 'reward-account').length };
      const mine = new Set(picked === 'me' ? Object.keys(st.mine) : assigned.filter((x) => x.profile_id === picked).map((x) => x.test_id));
      sections.forEach((s) => {
        const sec = $(`.ft-sec[data-sec="${CSS.escape(s.id)}"]`, root);
        const n = { todo: 0, problems: 0, done: 0 };
        let a = 0, shown = 0;
        s.tests.forEach((t) => {
          const li = $(`.ft-test[data-id="${CSS.escape(t.id)}"]`, sec), m = st.marks[t.id], place = placeOf(t.id);
          count.all++; count[place]++; n[place]++;
          const free = place === 'todo' && !holderOf(t.id) && !ownerOnly(s, t);
          if (free) count.free++;
          li.dataset.state = m || '';
          const ta = $('textarea', li), sel = $('select', li);
          if (document.activeElement !== ta) ta.value = st.notes[t.id] || '';
          sel.value = st.prio[t.id] || '';
          const h = holderOf(t.id);
          $('.ft-who', li).innerHTML = (h ? `<div class="ft-ev with">Given to <b>${esc(holderName(h))}</b> <button type="button" class="ft-unassign" data-h="${esc(h)}">Unassign</button></div>` : '') + whoHtml(t.id);
          const [kind, text] = badgeOf(t.id);
          let badge = $('.ft-badge', li);
          if (!badge) { badge = document.createElement('span'); li.prepend(badge); }
          badge.className = 'ft-badge ' + kind;
          badge.textContent = text;
          li.hidden = (tab === 'free' ? !free : tab !== 'all' && place !== tab) && !stay.has(t.id);
          // giving out tests: what somebody else has is out of the way, unless asked for
          if (picked && !showTaken && takenByOther(t.id) && tab !== 'done' && tab !== 'problems') li.hidden = true;
          if (!li.hidden) shown++;
          const box = $('.ft-assign-one', li);
          if (box) { box.checked = mine.has(t.id); box.disabled = takenByOther(t.id); if (box.checked) a++; }
        });
        sec.hidden = !shown;
        if (tab === 'problems' && shown) sec.open = true;
        $('.ft-num', sec).innerHTML = [n.todo ? `<b class="c-todo">${n.todo} to do</b>` : '', n.problems ? `<b class="red">${n.problems} ${n.problems === 1 ? 'problem' : 'problems'}</b>` : '',
          n.done ? `<b class="c-done">${n.done} done</b>` : '', a ? `${a} assigned` : ''].filter(Boolean).join(' · ');
        sec.classList.toggle('all-done', n.done === s.tests.length);
        const box = $('.ft-assign-sec', sec);
        if (box) { const can = s.tests.filter((t) => canGive(s, t)).length; box.disabled = !can; box.checked = a > 0 && a === can; box.indeterminate = a > 0 && a < can; }
      });
      $('.ft-counts', root).innerHTML = `<b>${count.done}</b> done · <b>${count.problems}</b> problems · <b>${count.todo}</b> to do`;
      $('.ft-bar .g', root).style.width = (count.done / count.all * 100) + '%';
      $('.ft-bar .r', root).style.width = (count.problems / count.all * 100) + '%';
      const NAMES = { free: 'Not given out', todo: 'To do', problems: 'Problems', done: 'Done', all: 'Everything', assigned: 'Assigned' };
      $$('.ft-tabs button', root).forEach((bt) => { bt.classList.toggle('on', bt.dataset.tab === tab); bt.textContent = `${NAMES[bt.dataset.tab]} (${count[bt.dataset.tab]})`; });
      $('.ft-help', root).textContent = count[tab] || tab === 'assigned' ? HELP[tab] : 'Nothing here.';
      const cards = $('.ft-cards', root);
      const asCards = tab === 'problems' || tab === 'assigned';
      cards.hidden = !asCards;
      $('.ft-list', root).hidden = asCards;
      cards.innerHTML = tab === 'problems' ? problemCards() : tab === 'assigned' ? assignedHtml() : '';
    };

    const status = (text) => { const el = $('.ft-status', root); if (el) el.textContent = text; };
    const persist = () => {
      const text = JSON.stringify(st);
      try { localStorage.setItem(KEY, text); } catch (e) { /* private window */ }
      clearTimeout(timer);
      status('Saving...');
      timer = setTimeout(async () => {
        try { await api.saveOwnerDoc('feature-test-marks', text); status('Saved to the server'); }
        catch (e) { status('Saved in this browser only (run owner-testrun.sql in Supabase to save to the server)'); }
      }, 700);
    };
    // marks made in game come in once each; anything clicked here afterwards wins
    const takeGame = () => {
      let changed = false;
      Object.entries(game || {}).forEach(([id, g]) => {
        if (String(g.at) <= String(st.gameSeen[id] || '')) return;
        if (g.mark === 'clear') delete st.marks[id]; else st.marks[id] = g.mark;
        if (g.note || g.mark === 'clear') st.notes[id] = g.note || '';
        st.gameSeen[id] = g.at;
        changed = true;
      });
      if (changed) { persist(); refresh(); }
    };
    const forMe = (ids, on) => { ids.forEach((id) => { if (on) st.mine[id] = true; else delete st.mine[id]; }); persist(); refresh(); };
    const run = async (fn) => { // a beta change: do it, reload, redraw
      try { await fn(); await loadBeta(); draw(); }
      catch (e) { toast(errText(e), 'error'); }
    };

    root.addEventListener('click', async (e) => {
      const sum = e.target.closest('summary');
      if (e.target.classList.contains('ft-assign-sec')) return; // ticking the box must not open the section
      if (sum?.parentElement.classList.contains('ft-sec')) {
        const sec = sum.parentElement;
        setTimeout(() => { if (sec.open) openSecs.add(sec.dataset.sec); else openSecs.delete(sec.dataset.sec); }, 0);
        return;
      }
      const mk = e.target.closest('.ft-mark');
      if (mk) {
        const id = mk.closest('.ft-test').dataset.id, want = ['ok', 'part', 'bad'].find((k) => mk.classList.contains(k));
        if (st.marks[id] === want) delete st.marks[id]; else st.marks[id] = want;
        stay.add(id);
        persist(); refresh(); return;
      }
      const drop = e.target.closest('.ft-unassign');
      if (drop) return unassign(drop.dataset.h, [drop.closest('[data-id]').dataset.id]);
      const rest = e.target.closest('.ft-unassign-left');
      if (rest) {
        const h = rest.dataset.h, ids = (h === 'me' ? Object.keys(st.mine) : assigned.filter((x) => x.profile_id === h).map((x) => x.test_id))
          .filter((id) => (h === 'me' ? st.marks[id] !== 'ok' : state[id]?.[h]?.mark !== 'ok'));
        if (ids.length && confirm(`Unassign ${ids.length} unfinished step${ids.length === 1 ? '' : 's'} from ${holderName(h)}?`)) unassign(h, ids);
        return;
      }
      const back = e.target.closest('.ft-retest');
      if (back) {
        const id = back.closest('[data-id]').dataset.id, p = back.dataset.p || null;
        if (!p) { delete st.marks[id]; persist(); }
        return run(() => api.betaAddEvent({ test_id: id, profile_id: p, mark: 'retest' }));
      }
      const del = e.target.closest('.ft-del');
      if (del) {
        if (confirm('Delete this test?')) return run(() => api.betaDeleteCustomTest(del.closest('.ft-test').dataset.id));
        return;
      }
      const person = e.target.closest('[data-who]');
      if (person) { who = person.dataset.who; refresh(); return; }
      const t = e.target.closest('[data-tab]');
      if (t) { tab = t.dataset.tab; who = ''; stay.clear(); draw(); return; }
      const act = e.target.closest('[data-act]')?.dataset.act;
      if (act === 'refresh') { await run(loadGame); return takeGame(); }
      if (act === 'clear') {
        if (!confirm('Clear every mark and note of YOUR OWN? Tester marks stay.')) return;
        st = { marks: {}, notes: {}, prio: {}, mine: st.mine, gameSeen: st.gameSeen }; persist(); refresh();
      } else if (act === 'copy') {
        const lines = ['FEATURE TESTS REPORT'];
        sections.forEach((s) => s.tests.forEach((t) => {
          const m = st.marks[t.id];
          if (m === 'bad' || m === 'part') lines.push('', `[${m === 'bad' ? 'BROKEN' : 'PARTLY'}] ${s.title}: ${strip(t.do)}`, `  Should: ${strip(t.should)}`,
            `  What happened: ${(st.notes[t.id] || '(no note)').trim()}`, `  Priority: ${st.prio[t.id] || 'not set'}`);
          testerEvents(t.id).filter((x) => x.mark === 'bad' || x.mark === 'part').forEach((x) => lines.push('',
            `[${x.mark === 'bad' ? 'BROKEN' : 'PARTLY'}] ${s.title}: ${strip(t.do)}`, `  Should: ${strip(t.should)}`,
            `  ${nameOf(x)}: ${x.note || '(no note)'}`, `  Priority: ${x.prio || 'not set'}`));
        }));
        if (lines.length === 1) lines.push('', 'Nothing marked Partly or Broken.');
        try { await navigator.clipboard.writeText(lines.join('\n')); toast('Report copied'); } catch (err) { prompt('Copy this report:', lines.join('\n')); }
      }
    });
    root.addEventListener('change', (e) => {
      if (e.target.classList.contains('ft-move')) {
        if (e.target.value) { e.target.disabled = true; move(e.target.closest('[data-id]').dataset.id, e.target.dataset.h, e.target.value); }
        return;
      }
      if (e.target.classList.contains('ft-tester')) { picked = e.target.value; draw(); return; }
      if (e.target.classList.contains('ft-show-taken')) { showTaken = e.target.checked; refresh(); return; }
      const sec = e.target.closest('.ft-sec');
      if (e.target.classList.contains('ft-assign-sec')) {
        const s = sections.find((x) => x.id === sec.dataset.sec), ids = s.tests.filter((t) => canGive(s, t)).map((t) => t.id);
        if (picked === 'me') return forMe(ids, e.target.checked);
        return run(() => api.betaAssign(picked, ids, e.target.checked));
      }
      if (e.target.classList.contains('ft-assign-one') && picked === 'me')
        return forMe([e.target.closest('.ft-test').dataset.id], e.target.checked);
      if (e.target.classList.contains('ft-assign-one'))
        return run(() => api.betaAssign(picked, [e.target.closest('.ft-test').dataset.id], e.target.checked));
    });
    root.addEventListener('input', (e) => {
      const li = e.target.closest('.ft-test'); if (!li) return;
      if (e.target.tagName === 'TEXTAREA') st.notes[li.dataset.id] = e.target.value;
      else if (e.target.tagName === 'SELECT') st.prio[li.dataset.id] = e.target.value;
      else return;
      persist();
    });
    root.addEventListener('submit', (e) => {
      e.preventDefault();
      const f = new FormData(e.target);
      run(() => api.betaAddCustomTest({ id: 'my-' + Date.now().toString(36), section: f.get('section').trim(), do_text: f.get('do').trim(),
        should_text: f.get('should').trim(), kit: f.get('kit').trim() }));
    });
    draw();
    status(saved ? 'Loaded from the server' : '');
    takeGame();
  }

  // ---------------- beta tester ----------------
  async function beta() {
    setTitle('My Tests');
    if (!S.me) return needLogin();
    let self = null;
    try { self = await api.betaSelf(); } catch (e) { console.warn('beta:', e); }
    if (!self) return notFound();
    view.innerHTML = `
      <div class="crumbs"><a href="#/">Home</a> › My tests</div>
      <div class="guide ftests">
        <header class="g-hero"><h1>My Tests</h1>
          <p>Thanks for helping test. These are the things the owner gave you. In game it is the same list: <b>Menu Hub &gt; Beta Panel &gt; My Tests</b> (with a Give kit button). Your character: <b>${esc(self.game_username)}</b>.</p></header>
        <div class="panel pad ft-reward"><b>Your reward</b><p>You earn <b>1 Elite mystery box for every 5 steps</b> you finish. Which character should get them? It has to be your real one, not the test one.</p>
          <form class="ft-reward-form"><input name="name" maxlength="12" placeholder="Your real character name" aria-label="Your real character name" required><button class="btn sm" type="submit">Save</button></form>
          <p class="muted ft-reward-now"></p></div>
        <div id="ft-root"></div></div>`;
    const root = $('#ft-root');
    let sections = [], state = {}, events = [], tab = 'todo';
    const showReward = () => {
      const now = events.filter((x) => x.profile_id === self.profile_id && x.test_id === 'reward-account').sort((a, b) => b.id - a.id)[0]?.note;
      $('.ft-reward-now').textContent = now ? `Boxes go to: ${now}. Type the name exactly, a wrong name gets nothing.` : 'No character picked yet.';
    };
    $('.ft-reward-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      const name = new FormData(e.target).get('name').trim();
      if (!/^[A-Za-z0-9_ ]{1,12}$/.test(name)) return toast('That is not a character name.', 'error');
      try {
        await api.betaAddEvent({ test_id: 'reward-account', profile_id: self.profile_id, mark: 'ok', note: name, prio: '', section: '', label: 'Reward account' });
        events = await api.betaEvents(); showReward(); e.target.reset(); toast('Saved');
      } catch (err) { toast('Could not save yet. Try again in a few minutes.', 'error'); }
    });
    const openSecs = new Set(), stay = new Set();
    const load = async () => {
      const [mine, ev] = await Promise.all([api.betaMyTests(), api.betaEvents()]);
      events = ev;
      sections = merge(mine.sections || [], mine.custom || []);
      state = newest(events);
    };
    const current = (id) => state[id]?.[self.profile_id];
    const draw = () => {
      if (!sections.length) { root.innerHTML = '<div class="panel pad center muted">Nothing assigned to you yet. <button class="btn small" data-act="refresh" type="button">Refresh</button></div>'; return; }
      root.innerHTML = `<div class="ft-score"><div class="ft-bar"><i class="g"></i><i class="r"></i></div><div class="ft-counts"></div><span class="ft-status muted"></span>
        <button class="btn small" data-act="refresh" type="button">Refresh</button></div>
        <div class="ft-tabs"><button type="button" data-tab="todo">To do</button><button type="button" data-tab="done">Answered</button></div>
        <p class="ft-help muted"></p>
        <div class="ft-list">${sections.map((s) => sectionHtml(s, openSecs.has(s.id), false)).join('')}</div>`;
      refresh();
    };
    const refresh = () => {
      let ok = 0, red = 0, total = 0;
      const count = { todo: 0, done: 0 };
      sections.forEach((s) => {
        const sec = $(`.ft-sec[data-sec="${CSS.escape(s.id)}"]`, root);
        let n = 0, shown = 0;
        s.tests.forEach((t) => {
          total++;
          const li = $(`.ft-test[data-id="${CSS.escape(t.id)}"]`, sec), e = current(t.id);
          const m = e && ['ok', 'part', 'bad'].includes(e.mark) ? e.mark : '';
          li.dataset.state = m;
          if (m === 'ok') { ok++; n++; } else if (m) red++;
          const place = !e || e.mark === 'retest' || e.mark === 'clear' ? 'todo' : 'done';
          count[place]++;
          li.hidden = place !== tab && !stay.has(t.id);
          if (!li.hidden) shown++;
          const ta = $('textarea', li);
          if (document.activeElement !== ta) ta.value = m ? e.note || '' : '';
          $('select', li).value = m ? e.prio || '' : '';
          const last = [...events].filter((x) => x.test_id === t.id && x.note).sort((a, b) => b.id - a.id)[0]?.note;
          $('.ft-who', li).innerHTML = e?.mark === 'retest' ? `<div class="ft-ev fixed"><b>Please test this again.</b>${last ? ` Last note: “${esc(last)}”` : ''}</div>`
            : e?.mark === 'fixed' ? '<div class="ft-ev fixed"><b>Fixed.</b> Waiting for the owner to send it back.</div>' : '';
        });
        sec.hidden = !shown;
        $('.ft-num', sec).textContent = `${n} of ${s.tests.length} working`;
        sec.classList.toggle('all-done', n === s.tests.length);
      });
      $('.ft-counts', root).innerHTML = `<b>${ok}</b> work · <b>${red}</b> partly or broken · <b>${total - ok - red}</b> left`;
      $('.ft-bar .g', root).style.width = (ok / total * 100) + '%';
      $('.ft-bar .r', root).style.width = (red / total * 100) + '%';
      $$('.ft-tabs button', root).forEach((bt) => { bt.classList.toggle('on', bt.dataset.tab === tab); bt.textContent = bt.dataset.tab === 'todo' ? `To do (${count.todo})` : `Answered (${count.done})`; });
      $('.ft-help', root).textContent = count[tab] ? (tab === 'todo' ? 'What is left for you.' : 'Already answered. You do not need to do these again.') : (tab === 'todo' ? 'All done. Thank you!' : 'Nothing here yet.');
    };
    const status = (text) => { const el = $('.ft-status', root); if (el) el.textContent = text; };
    const send = async (li, mark) => {
      const id = li.dataset.id, sec = li.closest('.ft-sec').dataset.sec;
      const t = sections.find((s) => s.id === sec);
      const row = { test_id: id, profile_id: self.profile_id, mark, note: $('textarea', li).value.trim().slice(0, 1000), prio: $('select', li).value,
        section: t.title.slice(0, 100), label: strip($('.ft-do', li).innerHTML).slice(0, 300) };
      if (mark === 'clear') { row.note = ''; row.prio = ''; }
      status('Saving...');
      try { await api.betaAddEvent(row); events = await api.betaEvents(); state = newest(events); refresh(); status('Saved'); }
      catch (e) { toast(errText(e), 'error'); status('Not saved'); }
    };
    root.addEventListener('click', async (e) => {
      const sum = e.target.closest('summary');
      if (sum) {
        const sec = sum.parentElement;
        setTimeout(() => { if (sec.open) openSecs.add(sec.dataset.sec); else openSecs.delete(sec.dataset.sec); }, 0);
        return;
      }
      const mk = e.target.closest('.ft-mark');
      if (mk) {
        const li = mk.closest('.ft-test'), want = ['ok', 'part', 'bad'].find((k) => mk.classList.contains(k));
        stay.add(li.dataset.id);
        return send(li, current(li.dataset.id)?.mark === want ? 'clear' : want);
      }
      const t = e.target.closest('[data-tab]');
      if (t) { tab = t.dataset.tab; stay.clear(); refresh(); return; }
      if (e.target.closest('[data-act="refresh"]')) { try { stay.clear(); await load(); draw(); } catch (err) { toast(errText(err), 'error'); } }
    });
    // a note or priority is saved when the box is left, with the mark already on the step
    root.addEventListener('change', (e) => {
      const li = e.target.closest('.ft-test'); if (!li) return;
      const m = current(li.dataset.id)?.mark;
      if (m === 'part' || m === 'bad') send(li, m);
    });
    try { await load(); showReward(); draw(); }
    catch (e) { console.warn('beta:', e); root.innerHTML = '<div class="panel pad center muted">Your tests could not be loaded. Try again in a minute.</div>'; }
  }

  return { tests, beta };
};
