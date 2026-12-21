const STORAGE_KEY = 'be_easy_bio_v3';

const DEFAULT_STATE = {
  theme: 'cyber',
  currency: 'USD',
  profile: {
    name: 'Navdeep Creates',
    handle: 'navdeep',
    bio: 'Content Creator • Sharing daily tips, free guides & helpful tools.',
    avatar: '',
    verified: true
  },
  socials: {
    instagram: 'https://instagram.com',
    youtube: 'https://youtube.com',
    whatsapp: '',
    email: 'hello@beeasy.bio'
  },
  stats: { views: 128 },
  products: [
    { id: 'p1', title: 'Viral Reels Playbook (PDF)', desc: '48-page visual growth guide + 50 hooks', usd: 15, inr: 299, link: 'https://beeasy.bio/checkout' },
    { id: 'p2', title: '1:1 Channel Audit Call', desc: '30-min live profile & growth review', usd: 49, inr: 1499, link: 'https://beeasy.bio/book' }
  ],
  links: [
    { id: '1', title: 'Download My Free Starter Guide', url: 'https://beeasy.bio/guide', icon: 'sparkles', active: true, featured: true, clicks: 46 },
    { id: '2', title: 'Watch My Latest YouTube Video', url: 'https://youtube.com', icon: 'youtube', active: true, featured: false, clicks: 31 },
    { id: '3', title: 'Follow Me on Instagram', url: 'https://instagram.com', icon: 'instagram', active: true, featured: false, clicks: 24 }
  ]
};

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : structuredClone(DEFAULT_STATE);
  } catch {
    return structuredClone(DEFAULT_STATE);
  }
}

function saveState() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch {}
}

let state = loadState();
if (!state.products) state.products = structuredClone(DEFAULT_STATE.products);
if (!state.currency) state.currency = 'USD';

function showToast(msg) {
  const t = document.getElementById('toast');
  if (!t) return;
  document.getElementById('toastMsg').textContent = msg;
  t.classList.remove('hidden'); t.classList.add('flex');
  clearTimeout(window.__toastT);
  window.__toastT = setTimeout(() => { t.classList.add('hidden'); t.classList.remove('flex'); }, 2400);
}

function copyText(text) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(() => showToast('Copied: ' + text));
  } else {
    const ta = document.createElement('textarea');
    ta.value = text; document.body.appendChild(ta); ta.select();
    document.execCommand('copy'); document.body.removeChild(ta);
    showToast('Copied: ' + text);
  }
}

function getInitials(name) {
  return (name || 'BE').split(' ').filter(Boolean).slice(0, 2).map(w => w[0].toUpperCase()).join('');
}

function buildAudienceBioHTML(compact) {
  const visible = state.links.filter(l => l.active);
  const avatarInner = state.profile.avatar
    ? `<img src="${state.profile.avatar}" alt="Profile" class="w-full h-full object-cover rounded-full" />`
    : `<div class="w-full h-full rounded-full bg-indigo-600 text-white font-extrabold text-xl flex items-center justify-center">${getInitials(state.profile.name)}</div>`;

  const socialIcons = [
    state.socials.instagram ? `<a href="${state.socials.instagram}" target="_blank" class="p-2 rounded-full bg-white/10 hover:scale-110 transition-transform"><i data-lucide="instagram" class="w-4 h-4"></i></a>` : '',
    state.socials.youtube ? `<a href="${state.socials.youtube}" target="_blank" class="p-2 rounded-full bg-white/10 hover:scale-110 transition-transform"><i data-lucide="youtube" class="w-4 h-4"></i></a>` : '',
    state.socials.whatsapp ? `<a href="${state.socials.whatsapp}" target="_blank" class="p-2 rounded-full bg-white/10 hover:scale-110 transition-transform"><i data-lucide="message-circle" class="w-4 h-4"></i></a>` : '',
    state.socials.email ? `<a href="mailto:${state.socials.email}" class="p-2 rounded-full bg-white/10 hover:scale-110 transition-transform"><i data-lucide="mail" class="w-4 h-4"></i></a>` : ''
  ].join('');

  const shopHTML = state.products.length === 0 ? '' : `
    <div class="mt-6">
      <div class="flex items-center justify-between mb-2.5">
        <span class="text-[11px] font-mono uppercase tracking-wider opacity-70">Digital Mini-Shop</span>
        <div class="inline-flex bg-black/25 p-0.5 rounded-lg border border-white/10 text-[10px] font-mono">
          <button type="button" data-curr="USD" class="shop-curr-btn px-2 py-0.5 rounded ${state.currency === 'USD' ? 'bg-indigo-500 text-white font-bold' : 'opacity-70'}">USD $</button>
          <button type="button" data-curr="INR" class="shop-curr-btn px-2 py-0.5 rounded ${state.currency === 'INR' ? 'bg-indigo-500 text-white font-bold' : 'opacity-70'}">INR ₹</button>
        </div>
      </div>
      <div class="space-y-2.5">
        ${state.products.map(p => `
          <a href="${p.link}" target="_blank" rel="noopener noreferrer" class="bio-btn featured-link w-full p-3.5 rounded-2xl flex items-center justify-between gap-3 text-left">
            <div class="min-w-0">
              <p class="text-xs sm:text-sm font-bold truncate">${p.title}</p>
              <p class="text-[11px] opacity-70 truncate mt-0.5">${p.desc || 'Instant digital access'}</p>
            </div>
            <span class="px-3 py-1.5 rounded-xl bg-emerald-500 text-black font-mono font-extrabold text-xs shrink-0">
              ${state.currency === 'USD' ? '$' + p.usd : '₹' + p.inr}
            </span>
          </a>
        `).join('')}
      </div>
    </div>
  `;

  return `
    <div>
      <div class="flex items-center justify-between mb-4">
        <span class="text-[11px] font-mono opacity-65">beeasy.bio/${state.profile.handle}</span>
        <button type="button" class="share-bio-btn p-1.5 rounded-lg bg-black/15 hover:bg-black/25 transition-colors">
          <i data-lucide="share-2" class="w-3.5 h-3.5"></i>
        </button>
      </div>

      <div class="text-center mb-5 anim-fade-up">
        <div class="w-20 h-20 rounded-full avatar-ring mx-auto shadow-xl">${avatarInner}</div>
        <div class="flex items-center justify-center gap-1.5 mt-3">
          <h2 class="font-extrabold ${compact ? 'text-base' : 'text-xl'} tracking-tight">${state.profile.name}</h2>
          ${state.profile.verified ? '<i data-lucide="badge-check" class="w-4 h-4 text-sky-400 fill-sky-400/20"></i>' : ''}
        </div>
        <p class="bio-sub text-xs opacity-80 mt-1 max-w-xs mx-auto leading-relaxed">${state.profile.bio}</p>
      </div>

      <div class="space-y-2.5">
        ${visible.map((l, idx) => `
          <a href="${l.url}" target="_blank" rel="noopener noreferrer" data-track-id="${l.id}"
             style="animation-delay: ${idx * 65}ms"
             class="bio-btn track-link anim-fade-up ${l.featured ? 'featured-link' : ''} w-full px-4 py-3.5 rounded-2xl flex items-center justify-between gap-3 text-left">
            <span class="flex items-center gap-2.5 min-w-0">
              <i data-lucide="${l.icon || 'link'}" class="w-4 h-4 shrink-0 opacity-85"></i>
              <span class="text-xs sm:text-sm font-semibold truncate">${l.title}</span>
            </span>
            <span class="flex items-center gap-1.5 shrink-0">
              ${l.featured ? '<span class="text-[9px] font-mono uppercase px-1.5 py-0.5 rounded bg-indigo-500 text-white font-bold">HOT</span>' : ''}
              <i data-lucide="chevron-right" class="w-4 h-4 opacity-55"></i>
            </span>
          </a>
        `).join('')}
      </div>

      ${shopHTML}
    </div>

    <div class="mt-7 pt-4 border-t border-current/10 flex flex-col items-center gap-3">
      <div class="flex items-center gap-2.5">${socialIcons}</div>
      <span class="text-[11px] opacity-60">Made with <strong>Be Easy Bio</strong></span>
    </div>
  `;
}

function renderBioBox(id, compact) {
  const el = document.getElementById(id);
  if (!el) return;
  el.classList.remove('bio-theme-dark', 'bio-theme-light', 'bio-theme-aurora', 'bio-theme-cyber', 'bio-theme-sand');
  el.classList.add('bio-theme-' + state.theme);
  el.innerHTML = buildAudienceBioHTML(compact);
  if (window.lucide) window.lucide.createIcons();
}

document.addEventListener('DOMContentLoaded', () => {
  const chip = document.getElementById('topHandleChip');
  if (chip) chip.textContent = 'beeasy.bio/' + state.profile.handle;

  const copyTop = document.getElementById('copyUrlTopBtn');
  if (copyTop) copyTop.addEventListener('click', () => copyText('https://beeasy.bio/' + state.profile.handle));

  document.body.addEventListener('click', e => {
    const currBtn = e.target.closest('.shop-curr-btn');
    if (currBtn) {
      state.currency = currBtn.dataset.curr;
      saveState();
      renderBioBox('publicBioCard', false);
      renderBioBox('modalPhoneScreen', true);
      return;
    }
    if (e.target.closest('.share-bio-btn')) {
      copyText('https://beeasy.bio/' + state.profile.handle);
      return;
    }
    const track = e.target.closest('.track-link');
    if (track) {
      const item = state.links.find(l => l.id === track.dataset.trackId);
      if (item) { item.clicks = (item.clicks || 0) + 1; saveState(); }
    }
  });

  if (document.getElementById('claimForm')) {
    document.getElementById('claimForm').addEventListener('submit', e => {
      e.preventDefault();
      const val = document.getElementById('claimHandleInput').value.trim().replace(/^@/, '');
      if (val) {
        state.profile.handle = val.toLowerCase().replace(/\s+/g, '');
        state.profile.name = val.charAt(0).toUpperCase() + val.slice(1);
        saveState();
      }
      window.location.href = 'editor.html';
    });
  }

  if (document.getElementById('editorLinksList')) {
    const inpName = document.getElementById('inpName');
    const inpHandle = document.getElementById('inpHandle');
    const inpBio = document.getElementById('inpBio');
    const inpVerified = document.getElementById('inpVerified');
    const inpInsta = document.getElementById('inpInsta');
    const inpYt = document.getElementById('inpYt');
    const inpWa = document.getElementById('inpWa');
    const inpEmail = document.getElementById('inpEmail');

    inpName.value = state.profile.name;
    inpHandle.value = state.profile.handle;
    inpBio.value = state.profile.bio;
    inpVerified.checked = !!state.profile.verified;
    inpInsta.value = state.socials.instagram || '';
    inpYt.value = state.socials.youtube || '';
    inpWa.value = state.socials.whatsapp || '';
    inpEmail.value = state.socials.email || '';

    function renderEditor() {
      saveState();
      if (chip) chip.textContent = 'beeasy.bio/' + state.profile.handle;
      const totalClicks = state.links.reduce((s, l) => s + (l.clicks || 0), 0);
      document.getElementById('statViews').textContent = state.stats.views;
      document.getElementById('statClicks').textContent = totalClicks;
      document.getElementById('statActiveLinks').textContent = state.links.filter(l => l.active).length;

      const avThumb = document.getElementById('editorAvatarPreview');
      avThumb.innerHTML = state.profile.avatar
        ? `<img src="${state.profile.avatar}" class="w-full h-full object-cover rounded-full" />`
        : `<span class="font-bold text-sm">${getInitials(state.profile.name)}</span>`;

      document.querySelectorAll('.theme-opt').forEach(btn => {
        const active = btn.dataset.theme === state.theme;
        btn.className = 'theme-opt p-3 rounded-xl border text-left transition-all ' +
          (active ? 'border-indigo-500 bg-indigo-500/15 ring-1 ring-indigo-500/40' : 'border-white/10 bg-black/25 hover:border-white/25');
      });

      document.getElementById('editorLinksList').innerHTML = state.links.map((l, idx) => `
        <div class="p-3.5 rounded-2xl bg-black/35 border border-white/10 flex flex-wrap sm:flex-nowrap items-center justify-between gap-3">
          <div class="min-w-0 flex-1">
            <div class="flex items-center gap-2">
              <p class="text-sm font-semibold truncate ${l.active ? 'text-white' : 'text-slate-500 line-through'}">${l.title}</p>
              ${l.featured ? '<span class="text-[9px] font-mono uppercase px-1.5 py-0.5 rounded bg-indigo-500/20 text-indigo-300 font-bold">Featured</span>' : ''}
            </div>
            <p class="text-xs text-slate-400 truncate mt-0.5">${l.url} • <span class="text-emerald-400 font-mono">${l.clicks || 0} clicks</span></p>
          </div>
          <div class="flex items-center gap-1.5 shrink-0">
            <button type="button" data-feat="${l.id}" class="p-1.5 rounded-lg ${l.featured ? 'bg-amber-500/20 text-amber-400' : 'hover:bg-white/10 text-slate-400'}"><i data-lucide="star" class="w-3.5 h-3.5 ${l.featured ? 'fill-current' : ''}"></i></button>
            <button type="button" data-up="${idx}" class="p-1.5 rounded-lg hover:bg-white/10 text-slate-400 disabled:opacity-30" ${idx === 0 ? 'disabled' : ''}><i data-lucide="arrow-up" class="w-3.5 h-3.5"></i></button>
            <button type="button" data-toggle="${l.id}" class="px-2.5 py-1 rounded-lg text-[10px] font-bold ${l.active ? 'bg-emerald-500/20 text-emerald-400' : 'bg-white/10 text-slate-400'}">${l.active ? 'ON' : 'OFF'}</button>
            <button type="button" data-del="${l.id}" class="p-1.5 rounded-lg hover:bg-red-500/20 text-slate-400 hover:text-red-400"><i data-lucide="trash-2" class="w-3.5 h-3.5"></i></button>
          </div>
        </div>
      `).join('');

      const prodEl = document.getElementById('editorProductsList');
      if (prodEl) {
        prodEl.innerHTML = state.products.map(p => `
          <div class="p-3.5 rounded-2xl bg-black/35 border border-white/10 flex items-center justify-between gap-3">
            <div class="min-w-0">
              <p class="text-sm font-semibold truncate">${p.title}</p>
              <p class="text-xs text-emerald-400 font-mono">$${p.usd} USD • ₹${p.inr} INR</p>
            </div>
            <button type="button" data-del-prod="${p.id}" class="p-1.5 rounded-lg hover:bg-red-500/20 text-slate-400 hover:text-red-400"><i data-lucide="trash-2" class="w-4 h-4"></i></button>
          </div>
        `).join('');
      }

      if (window.lucide) window.lucide.createIcons();
    }

    document.getElementById('avatarFileInput').addEventListener('change', e => {
      const file = e.target.files[0]; if (!file) return;
      const reader = new FileReader();
      reader.onload = ev => { state.profile.avatar = ev.target.result; renderEditor(); showToast('Photo updated!'); };
      reader.readAsDataURL(file);
    });

    inpName.addEventListener('input', e => { state.profile.name = e.target.value || 'Your Name'; renderEditor(); });
    inpHandle.addEventListener('input', e => { state.profile.handle = e.target.value.toLowerCase().replace(/\s+/g, '') || 'user'; renderEditor(); });
    inpBio.addEventListener('input', e => { state.profile.bio = e.target.value; renderEditor(); });
    inpVerified.addEventListener('change', e => { state.profile.verified = e.target.checked; renderEditor(); });
    inpInsta.addEventListener('input', e => { state.socials.instagram = e.target.value.trim(); saveState(); });
    inpYt.addEventListener('input', e => { state.socials.youtube = e.target.value.trim(); saveState(); });
    inpWa.addEventListener('input', e => { state.socials.whatsapp = e.target.value.trim(); saveState(); });
    inpEmail.addEventListener('input', e => { state.socials.email = e.target.value.trim(); saveState(); });

    document.querySelectorAll('.theme-opt').forEach(btn => {
      btn.addEventListener('click', () => { state.theme = btn.dataset.theme; renderEditor(); showToast('Theme saved!'); });
    });

    document.getElementById('addLinkForm').addEventListener('submit', e => {
      e.preventDefault();
      const title = document.getElementById('newTitle').value.trim();
      let url = document.getElementById('newUrl').value.trim();
      const icon = document.getElementById('newIcon').value;
      if (!url.startsWith('http') && !url.startsWith('mailto:')) url = 'https://' + url;
      state.links.unshift({ id: String(Date.now()), title, url, icon, active: true, featured: false, clicks: 0 });
      e.target.reset(); renderEditor(); showToast('Link added!');
    });

    const addProdForm = document.getElementById('addProductForm');
    if (addProdForm) {
      addProdForm.addEventListener('submit', e => {
        e.preventDefault();
        let link = document.getElementById('prodLink').value.trim();
        if (!link.startsWith('http')) link = 'https://' + link;
        state.products.unshift({
          id: 'p-' + Date.now(),
          title: document.getElementById('prodTitle').value.trim(),
          desc: document.getElementById('prodDesc').value.trim(),
          usd: Number(document.getElementById('prodUsd').value) || 10,
          inr: Number(document.getElementById('prodInr').value) || 199,
          link
        });
        e.target.reset(); renderEditor(); showToast('Product added to Mini-Shop!');
      });
    }

    document.getElementById('editorLinksList').addEventListener('click', e => {
      const feat = e.target.closest('[data-feat]');
      if (feat) { const i = state.links.find(l => l.id === feat.dataset.feat); if (i) { i.featured = !i.featured; renderEditor(); } return; }
      const up = e.target.closest('[data-up]');
      if (up) { const i = Number(up.dataset.up); if (i > 0) [state.links[i - 1], state.links[i]] = [state.links[i], state.links[i - 1]]; renderEditor(); return; }
      const tog = e.target.closest('[data-toggle]');
      if (tog) { const i = state.links.find(l => l.id === tog.dataset.toggle); if (i) i.active = !i.active; renderEditor(); return; }
      const del = e.target.closest('[data-del]');
      if (del) { state.links = state.links.filter(l => l.id !== del.dataset.del); renderEditor(); showToast('Link deleted'); }
    });

    const prodList = document.getElementById('editorProductsList');
    if (prodList) {
      prodList.addEventListener('click', e => {
        const delP = e.target.closest('[data-del-prod]');
        if (delP) { state.products = state.products.filter(p => p.id !== delP.dataset.delProd); renderEditor(); showToast('Product removed'); }
      });
    }

    const modal = document.getElementById('audiencePreviewModal');
    document.getElementById('openPreviewModalBtn').addEventListener('click', () => {
      renderBioBox('modalPhoneScreen', true);
      modal.classList.remove('hidden'); modal.classList.add('flex');
    });
    document.getElementById('closePreviewModalBtn').addEventListener('click', () => {
      modal.classList.add('hidden'); modal.classList.remove('flex');
    });

    renderEditor();
  }

  if (document.getElementById('publicBioCard')) {
    state.stats.views = (state.stats.views || 0) + 1;
    saveState();
    renderBioBox('publicBioCard', false);
  }

  if (window.lucide) window.lucide.createIcons();
});