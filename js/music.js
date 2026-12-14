// Music on profiles: each member picks up to 20 Spotify playlists, albums and songs or YouTube songs (Settings >
// Music); their profile shows them in tidy groups with one player. Only the id, name and cover are saved
// (profiles.music, supabase/youtube.sql). The players are Spotify's and YouTube's own embeds, so nothing autoplays.
// YouTube's rules: its player stays visible, at least 200 px high; never hide the video or play sound only.
window.Music = (() => {
  const { esc, toast } = window.U;
  const MAX = 20;
  const ID = /^((playlist|album|track)\/[A-Za-z0-9]{22}|youtube\/[A-Za-z0-9_-]{11})$/;
  const COVER = /^https:\/\/([a-z0-9.-]+\.(scdn\.co|spotifycdn\.com)|i\.ytimg\.com)\/[A-Za-z0-9/_.-]+$/;
  const KINDS = [['playlist', 'Playlists'], ['album', 'Albums'], ['track', 'Songs'], ['youtube', 'YouTube songs']];
  const LABEL = { playlist: 'Playlist', album: 'Album', track: 'Song', youtube: 'YouTube song' };
  const kind = (x) => x.id.split('/')[0];
  const clean = (list) => (Array.isArray(list) ? list : []).filter((x) => x && ID.test(x.id)).slice(0, MAX);
  const cover = (x) => COVER.test(x.img || '') ? `<img src="${esc(x.img)}" alt="" loading="lazy">` : '<span class="mu-nocover">♪</span>';
  const player = (x) => kind(x) === 'youtube'
    ? `<iframe title="YouTube player: ${esc(x.title)}" src="https://www.youtube-nocookie.com/embed/${x.id.slice(8)}" height="200" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allow="encrypted-media; fullscreen; picture-in-picture"></iframe>`
    : `<iframe title="Spotify player: ${esc(x.title)}" src="https://open.spotify.com/embed/${x.id}?theme=0" height="${kind(x) === 'track' ? 152 : 352}" loading="lazy" allow="clipboard-write; encrypted-media; fullscreen; picture-in-picture"></iframe><p class="meta mu-hint">Only hearing a preview? <a href="https://open.spotify.com" target="_blank" rel="noopener">Log in to Spotify</a> in this browser, then refresh for the full song.</p>`;

  // "https://open.spotify.com/intl-de/track/ID?si=..." or "spotify:track:ID" -> "track/ID";
  // youtube.com/watch?v=ID, youtu.be/ID, music.youtube.com or a Short -> "youtube/ID"
  const parse = (text) => {
    const y = String(text).trim().match(/^https?:\/\/(?:(?:www\.|m\.|music\.)?youtube\.com\/(?:watch\?(?:[^#]*&)?v=|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{11})(?:[?#&/].*)?$/);
    if (y) return `youtube/${y[1]}`;
    const m = String(text).trim().match(/^(?:https?:\/\/open\.spotify\.com\/(?:intl-[a-z-]+\/)?|spotify:)(playlist|album|track)[/:]([A-Za-z0-9]{22})(?:[?#/].*)?$/);
    return m ? `${m[1]}/${m[2]}` : null;
  };

  async function show(box, api, id) {
    let list = [];
    try { list = clean(await api.music(id)); } catch (e) { return; }
    if (!box.isConnected || !list.length) return;
    const groups = KINDS.map(([k, title]) => {
      const rows = list.filter((x) => kind(x) === k);
      return rows.length ? `<h3>${title} <small class="muted">${rows.length}</small></h3>${rows.map((x) => `<button type="button" class="mu-row" data-mu="${x.id}">${cover(x)}<span>${esc(x.title)}</span></button>`).join('')}` : '';
    }).join('');
    const first = KINDS.map(([k]) => list.find((x) => kind(x) === k)).find(Boolean);
    box.innerHTML = `<div class="panel realm-panel mu-panel"><div class="panel-head"><h2>Music</h2></div>
      <div class="pad"><div class="mu-player">${player(first)}</div><div class="mu-list">${groups}</div></div></div>`;
    const mark = (mid) => box.querySelectorAll('[data-mu]').forEach((b) => b.classList.toggle('on', b.dataset.mu === mid));
    mark(first.id);
    box.addEventListener('click', (e) => {
      const b = e.target.closest('[data-mu]');
      if (!b) return;
      box.querySelector('.mu-player').innerHTML = player(list.find((x) => x.id === b.dataset.mu));
      mark(b.dataset.mu);
    });
  }

  async function edit(box, api, id) {
    let list;
    try { list = clean(await api.music(id)); }
    catch (e) { box.innerHTML = '<h2>Music</h2><p class="meta">Music on profiles opens soon.</p>'; return; }
    if (!box.isConnected) return;
    box.innerHTML = `<h2>Music</h2>
      <p class="meta">Show your music on your profile. In Spotify or YouTube press <b>Share › Copy link</b>, then paste it here.</p>
      <p class="meta">Spotify plays only a short preview to people who aren't signed in; YouTube plays the whole song. To show just the album cover, pick the YouTube upload from the channel named <b>"Artist - Topic"</b>.</p>
      <form class="mu-add"><input type="url" placeholder="Spotify or YouTube link" aria-label="Spotify or YouTube link" required><button class="btn">Add</button></form>
      <div class="mu-mine"></div>`;
    const mine = box.querySelector('.mu-mine');
    const draw = () => {
      mine.innerHTML = list.map((x, i) => `<div class="mu-item">${cover(x)}<span><b>${esc(x.title)}</b><small class="muted">${LABEL[kind(x)]}</small></span>
        <button type="button" class="btn ghost sm" data-up="${i}" aria-label="Move up"${i ? '' : ' disabled'}>↑</button>
        <button type="button" class="btn ghost sm" data-down="${i}" aria-label="Move down"${i < list.length - 1 ? '' : ' disabled'}>↓</button>
        <button type="button" class="btn ghost sm" data-remove="${i}">Remove</button></div>`).join('')
        + `<p class="meta">${list.length} of ${MAX}${list.length ? '. The list is grouped on your profile: playlists, albums, songs, then YouTube songs.' : ''}</p>`;
    };
    const save = async (next) => {
      try { await api.saveMusic(next); list = next; draw(); return true; }
      catch (e) { toast('Could not save your music. Try again.', 'error'); return false; }
    };
    box.querySelector('.mu-add').addEventListener('submit', async (e) => {
      e.preventDefault();
      const input = e.target.querySelector('input'), found = parse(input.value);
      if (!found) return toast('Paste a Spotify link, or a link to one YouTube song.', 'error');
      if (list.some((x) => x.id === found)) return toast('That one is already on your list.', 'error');
      if (list.length >= MAX) return toast(`You can have up to ${MAX}. Remove one first.`, 'error');
      let info;
      const yt = found.startsWith('youtube/');
      try {
        const r = await fetch(yt ? 'https://www.youtube.com/oembed?format=json&url=' + encodeURIComponent('https://www.youtube.com/watch?v=' + found.slice(8))
          : 'https://open.spotify.com/oembed?url=' + encodeURIComponent('https://open.spotify.com/' + found));
        if (!r.ok) throw new Error();
        info = await r.json();
      } catch (err) { return toast(yt ? 'YouTube would not share that one. Try another upload of the song.' : 'Spotify could not find that link. Is the playlist public?', 'error'); }
      // a "Topic" upload is the song itself, so it is named "Song - Artist"
      const artist = / - Topic$/.test(info.author_name || '') ? ' - ' + info.author_name.replace(/ - Topic$/, '') : '';
      const item = { id: found, title: (String(info.title || (yt ? 'YouTube' : 'Spotify')) + artist).slice(0, 120), img: COVER.test(info.thumbnail_url || '') ? info.thumbnail_url : '' };
      if (await save([...list, item])) input.value = '';
    });
    mine.addEventListener('click', (e) => {
      const b = e.target.closest('button');
      if (!b) return;
      const next = list.slice(), d = b.dataset;
      if (d.remove !== undefined) next.splice(Number(d.remove), 1);
      else {
        const i = Number(d.up ?? d.down), j = d.up !== undefined ? i - 1 : i + 1;
        [next[i], next[j]] = [next[j], next[i]];
      }
      save(next);
    });
    draw();
  }

  return { show, edit, parse };
})();
