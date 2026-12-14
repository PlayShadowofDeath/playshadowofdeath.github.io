// Owner controls (#/admin): custom ranks, what each rank may do on each board, and the board manager.
// The database enforces all of it (supabase/ranks.sql); these screens only change the rows.
window.makeAdminViews = (ctx) => {
  const { api, S, view, needLogin, notFound, setTitle } = ctx;
  const { esc, toast, errText } = window.U;
  const $ = (sel, root = view) => root.querySelector(sel);
  const $$ = (sel, root = view) => [...root.querySelectorAll(sel)];
  const TABS = { ranks: 'Ranks', perms: 'Permissions', boards: 'Boards' };
  const RIGHTS = [['can_see', 'See'], ['can_post', 'New thread'], ['can_reply', 'Reply'], ['can_mod', 'Moderate']];
  const HINT = { guest: 'Everyone, even without an account', member: 'Anyone logged in', moderator: 'Forum and game moderators', admin: 'Forum and game administrators' };
  let permRank = 0; // the rank picked on the Permissions tab

  async function admin(tab) {
    setTitle('Owner controls');
    if (!S.me) return needLogin();
    if (S.me.role !== 'owner') return notFound();
    tab = TABS[tab] ? tab : 'ranks';
    const head = `<div class="crumbs"><a href="#/">Home</a> › Owner controls</div>
      <header class="page-head realm-banner forums-banner"><div><h1>Owner controls</h1><p class="muted">Only you can see and change this.</p></div></header>
      <div class="row adm-tabs">${Object.entries(TABS).map(([k, l]) => `<a class="btn sm ${k === tab ? '' : 'ghost'}" href="#/admin/${k}">${l}</a>`).join('')}</div>`;
    if (!api.ranksReady()) {
      view.innerHTML = `${head}<div class="panel pad"><h3>One step first</h3>
        <p>Run <b>supabase/ranks.sql</b> once in Supabase: SQL Editor, New query, paste the whole file, Run. Then reload this page.</p></div>`;
      return;
    }
    const [ranks, boards, perms] = await Promise.all([api.ranks(), api.categories(), api.boardPerms()]);
    view.innerHTML = head + '<div id="adm"></div>';
    const box = $('#adm');
    // do a change, say so, and draw the page again
    const run = async (fn, done) => {
      try { await fn(); if (done) toast(done); await admin(tab); }
      catch (e) { toast(errText(e), 'error'); }
    };
    ({ ranks: drawRanks, perms: drawPerms, boards: drawBoards })[tab](box, { ranks, boards, perms, run });
  }

  // ---------------- ranks ----------------
  function drawRanks(box, { ranks, run }) {
    const row = (r) => `<form class="panel pad row adm-rank" data-id="${r.id || ''}">
        <input name="badge" maxlength="4" size="3" value="${esc(r.badge || '')}" placeholder="★" aria-label="Badge" title="Badge (an emoji)">
        <input name="name" maxlength="24" required value="${esc(r.name || '')}" placeholder="Rank name" aria-label="Rank name"${r.builtin ? ' readonly' : ''}>
        <input name="color" type="color" value="${esc(r.color || '#b3131b')}" aria-label="Colour">
        <label class="row">Order <input name="sort" type="number" value="${r.sort ?? 100}" class="adm-num"></label>
        ${r.builtin === 'guest' || r.builtin === 'member' ? '' : `<label class="row"><input type="checkbox" name="can_ban"${r.can_ban ? ' checked' : ''}> Can ban members</label>`}
        <button class="btn sm">${r.id ? 'Save' : 'Add rank'}</button>
        ${r.id && !r.builtin ? '<button type="button" class="btn danger sm" data-del>Delete</button>' : ''}
        ${r.builtin ? `<span class="muted">${HINT[r.builtin]}</span>` : ''}
      </form>`;
    box.innerHTML = `<p class="muted">Make your own ranks here, then hand them out on a member's profile. The badge and name show next to their posts. Owner always has everything.</p>
      <h3>New rank</h3>${row({})}<h3>Your ranks</h3>${ranks.map(row).join('')}`;
    $$('.adm-rank', box).forEach((f) => {
      f.onsubmit = (e) => {
        e.preventDefault();
        const d = new FormData(f), old = ranks.find((r) => String(r.id) === f.dataset.id);
        const rank = { name: d.get('name').trim(), color: d.get('color'), badge: d.get('badge').trim(), sort: +d.get('sort') || 100, can_ban: d.get('can_ban') === 'on' };
        if (old) rank.id = old.id;
        if (!rank.name) return toast('Give the rank a name.', 'error');
        run(() => api.saveRank(rank), old ? 'Saved.' : 'Rank added. Now set what it can do under Permissions.');
      };
      const del = $('[data-del]', f);
      if (del) del.onclick = () => { if (confirm('Delete this rank? Everyone who has it loses it.')) run(() => api.deleteRank(+f.dataset.id), 'Rank deleted.'); };
    });
  }

  // ---------------- permissions ----------------
  function drawPerms(box, { ranks, boards, perms, run }) {
    if (!ranks.some((r) => r.id === permRank)) permRank = (ranks.find((r) => r.builtin === 'member') || ranks[0]).id;
    const rank = ranks.find((r) => r.id === permRank);
    const has = (cat) => perms.find((p) => p.category_id === cat && p.rank_id === permRank) || {};
    box.innerHTML = `<div class="panel pad row"><label class="row">Rank <select id="perm-rank">${ranks.map((r) => `<option value="${r.id}"${r.id === permRank ? ' selected' : ''}>${esc(r.name)}</option>`).join('')}</select></label>
        <span class="muted">${rank.builtin ? HINT[rank.builtin] + '.' : 'Adds to what the person already has as a member.'} Ticks save straight away. A board nobody can see is only for you.</span></div>
      <div class="panel"><table class="tbl adm-perms"><thead><tr><th>Board</th>${RIGHTS.map(([, l]) => `<th class="num">${l}</th>`).join('')}</tr></thead>
      ${boards.map((c) => `<tr data-cat="${c.id}"><td><b>${esc(c.name)}</b><div class="meta">${esc(c.section)}</div></td>
        ${RIGHTS.map(([k, l]) => `<td class="num"><input type="checkbox" data-k="${k}" aria-label="${l}: ${esc(c.name)}"${has(c.id)[k] ? ' checked' : ''}${rank.builtin === 'guest' && k !== 'can_see' ? ' disabled' : ''}></td>`).join('')}</tr>`).join('')}
      </table></div>`;
    $('#perm-rank', box).onchange = (e) => { permRank = +e.target.value; drawPerms(box, { ranks, boards, perms, run }); };
    $$('tr[data-cat] input', box).forEach((cb) => cb.onchange = async () => {
      const tr = cb.closest('tr'), row = { category_id: +tr.dataset.cat, rank_id: permRank };
      RIGHTS.forEach(([k]) => { row[k] = $(`[data-k="${k}"]`, tr).checked; });
      cb.disabled = true;
      try {
        await api.saveBoardPerm(row);
        const old = perms.find((p) => p.category_id === row.category_id && p.rank_id === row.rank_id);
        if (old) Object.assign(old, row); else perms.push(row);
        toast('Saved.');
      } catch (e) { cb.checked = !cb.checked; toast(errText(e), 'error'); }
      cb.disabled = false;
    });
  }

  // ---------------- boards ----------------
  function drawBoards(box, { boards, run }) {
    const sections = [...new Set(boards.map((c) => c.section))];
    const form = (c) => `<form class="panel pad row adm-board" data-id="${c.id || ''}">
        <input name="icon" maxlength="4" size="3" value="${esc(c.icon || '💬')}" aria-label="Icon">
        <input name="name" maxlength="60" required value="${esc(c.name || '')}" placeholder="Board name" aria-label="Board name">
        <input name="section" maxlength="60" required value="${esc(c.section || '')}" placeholder="Heading it sits under" list="adm-sections" aria-label="Heading">
        <input name="description" maxlength="200" value="${esc(c.description || '')}" placeholder="One line about it" aria-label="Description" class="adm-wide">
        <button class="btn sm">${c.id ? 'Save' : 'Add board'}</button>
        ${c.id ? '<button type="button" class="btn ghost sm" data-up title="Move up">▲</button><button type="button" class="btn ghost sm" data-down title="Move down">▼</button><button type="button" class="btn danger sm" data-del>Delete</button>' : ''}
      </form>`;
    box.innerHTML = `<datalist id="adm-sections">${sections.map((s) => `<option value="${esc(s)}">`).join('')}</datalist>
      <p class="muted">A new board is open to everyone. To make it private, go to Permissions and untick See for both Visitors and Members, then tick it for your rank.</p>
      <h3>New board</h3>${form({})}<h3>Your boards, in order</h3>${boards.map(form).join('')}<div id="adm-del"></div>`;
    $$('.adm-board', box).forEach((f) => {
      const id = +f.dataset.id, at = boards.findIndex((c) => c.id === id);
      f.onsubmit = (e) => {
        e.preventDefault();
        const d = new FormData(f);
        const board = { name: d.get('name').trim(), section: d.get('section').trim(), description: d.get('description').trim(), icon: d.get('icon').trim() || '💬' };
        if (!board.name || !board.section) return toast('A board needs a name and a heading.', 'error');
        if (id) board.id = id; else board.sort = (boards.length ? Math.max(...boards.map((c) => c.sort)) : 0) + 10;
        run(() => api.saveCategory(board), id ? 'Saved.' : 'Board added.');
      };
      const move = (by) => {
        const to = at + by;
        if (to < 0 || to >= boards.length) return;
        const list = [...boards];
        [list[at], list[to]] = [list[to], list[at]];
        run(async () => { for (let i = 0; i < list.length; i++) if (list[i].sort !== (i + 1) * 10) await api.saveCategory({ ...list[i], sort: (i + 1) * 10 }); });
      };
      const up = $('[data-up]', f), down = $('[data-down]', f), del = $('[data-del]', f);
      if (up) up.onclick = () => move(-1);
      if (down) down.onclick = () => move(1);
      if (del) del.onclick = async () => {
        const c = boards[at], count = (await api.forumIndex()).find((x) => x.id === id)?.thread_count || 0;
        if (!count) {
          if (confirm(`Delete the empty board "${c.name}"?`)) run(() => api.deleteCategory(id), 'Board deleted.');
          return;
        }
        // threads are never thrown away: they move to another board first
        const ask = $('#adm-del', box);
        ask.innerHTML = `<div class="panel pad row"><b>"${esc(c.name)}" has ${count} thread${count === 1 ? '' : 's'}.</b>
          <label class="row">Move them to <select>${boards.filter((x) => x.id !== id).map((x) => `<option value="${x.id}">${esc(x.name)}</option>`).join('')}</select></label>
          <button type="button" class="btn danger sm">Move and delete the board</button></div>`;
        $('button', ask).onclick = () => run(async () => { await api.moveThreads(id, +$('select', ask).value); await api.deleteCategory(id); }, 'Threads moved, board deleted.');
        ask.scrollIntoView({ block: 'center' });
      };
    });
  }

  return { admin };
};
