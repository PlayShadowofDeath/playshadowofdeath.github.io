// A member's own background, shown only on their profile page: one of our pictures or their own upload
// (profiles.background, supabase/poll.sql). The layer sits inside the page, so leaving the profile removes it.
window.ProfileBg = (() => {
  const { toast } = window.U;
  const PRESETS = [['shadow-knight-citadel', 'Citadel'], ['donation-hall', 'Great hall'], ['bossing', 'Bossing'], ['progression', 'Progress'], ['new-content', 'New lands'], ['donator-ranks', 'Ranks']];
  const MAX = 280000; // characters of the saved picture (about 200 KB)
  const UPLOAD = /^data:image\/jpeg;base64,[A-Za-z0-9+/]+={0,2}$/;
  const url = (value) => {
    if (typeof value !== 'string') return '';
    const preset = PRESETS.find(([k]) => value === 'preset:' + k);
    if (preset) return `img/cinematic/${preset[0]}.webp`;
    return value.length <= MAX && UPLOAD.test(value) ? value : '';
  };

  async function show(view, api, id, canRemove) {
    let value = '';
    try { value = await api.background(id); } catch (e) { return; }
    const src = url(value), head = view.querySelector('.profile-player');
    if (!src || !head || !head.isConnected) return;
    const layer = document.createElement('div');
    layer.className = 'profile-bg';
    layer.style.backgroundImage = `linear-gradient(rgba(8,8,10,.55), rgba(8,8,10,.8)), url("${src}")`;
    view.prepend(layer);
    if (!canRemove) return;
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'btn ghost sm profile-bg-remove';
    button.textContent = 'Remove background (staff)';
    head.after(button);
    button.addEventListener('click', async () => {
      try { await api.saveBackground('', id); layer.remove(); button.remove(); toast('Background removed'); }
      catch (e) { toast('Could not remove it.', 'error'); }
    });
  }

  // shrinks a chosen picture to at most 1600x900 and to a size the database accepts
  async function shrink(file) {
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type) || file.size > 12 * 1024 * 1024) throw new Error('Choose a JPG, PNG or WebP picture up to 12 MB.');
    const image = await createImageBitmap(file);
    try {
      let width = Math.min(1600, image.width);
      for (const quality of [.8, .65, .5, .4]) {
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = Math.min(900, Math.round(image.height * width / image.width));
        const scale = Math.max(canvas.width / image.width, canvas.height / image.height);
        canvas.getContext('2d', { alpha: false }).drawImage(image, (canvas.width - image.width * scale) / 2, (canvas.height - image.height * scale) / 2, image.width * scale, image.height * scale);
        const out = canvas.toDataURL('image/jpeg', quality);
        if (out.length <= MAX) return out;
        width = Math.round(width * .8);
      }
      throw new Error('That picture is too detailed to save. Try another one.');
    } finally { image.close(); }
  }

  async function edit(box, api, id) {
    let value;
    try { value = await api.background(id); }
    catch (e) { box.innerHTML = '<h2>Profile background</h2><p class="meta">Backgrounds open soon.</p>'; return; }
    if (!box.isConnected) return;
    box.innerHTML = `<h2>Profile background</h2><p class="meta">Only shows on your profile page. Keep it friendly; staff can remove pictures.</p>
      <div class="bg-picks">${PRESETS.map(([k, name]) => `<button type="button" data-bg="preset:${k}" style="background-image:url(img/cinematic/${k}.webp)"><span>${name}</span></button>`).join('')}</div>
      <label>Or upload your own<input type="file" accept="image/jpeg,image/png,image/webp"></label>
      <div class="bg-preview"></div>
      <button type="button" class="btn ghost sm" data-none>Remove background</button>`;
    const preview = box.querySelector('.bg-preview'), none = box.querySelector('[data-none]');
    const draw = () => {
      const src = url(value);
      preview.style.backgroundImage = src ? `url("${src}")` : '';
      preview.hidden = !src;
      none.hidden = !src;
      box.querySelectorAll('[data-bg]').forEach((b) => b.classList.toggle('on', b.dataset.bg === value));
    };
    const save = async (next) => {
      try { await api.saveBackground(next, id); value = next; draw(); toast('Background saved'); }
      catch (e) { toast('Could not save that background. Try again.', 'error'); }
    };
    box.addEventListener('click', (e) => {
      const pick = e.target.closest('[data-bg]');
      if (pick) save(pick.dataset.bg); else if (e.target.closest('[data-none]')) save('');
    });
    box.querySelector('input[type=file]').addEventListener('change', async (e) => {
      const file = e.target.files[0];
      e.target.value = '';
      if (!file) return;
      try { await save(await shrink(file)); }
      catch (err) { toast(err instanceof DOMException ? 'That picture could not be opened.' : err.message, 'error'); }
    });
    draw();
  }

  return { show, edit };
})();
