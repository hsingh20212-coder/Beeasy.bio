const SUPABASE_URL = 'https://mewtjfwjrwahtxmvzyxg.supabase.co';
const SUPABASE_KEY = 'sb_publishable_vDtGKMf4y52Twng9Qqm_5Q_yc6orzd6';
const sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

let currentUser = null;
let currentProfile = null;
let currentLinks = [];
let currentProducts = [];
let activeCurrency = 'USD';

function showToast(msg) {
  const t = document.getElementById('toast');
  if (!t) return;
  const msgEl = document.getElementById('toastMsg');
  if (msgEl) msgEl.textContent = msg;
  t.classList.remove('hidden');
  t.classList.add('flex');
  clearTimeout(window.__toastT);
  window.__toastT = setTimeout(function () {
    t.classList.add('hidden');
    t.classList.remove('flex');
  }, 2600);
}

function copyText(text) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(function () {
      showToast('Copied: ' + text);
    });
  } else {
    const ta = document.createElement('textarea');
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
    showToast('Copied: ' + text);
  }
}

function getInitials(name) {
  return (name || 'BE')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map(function (w) { return w[0].toUpperCase(); })
    .join('');
}

function getPublicUrl(handle) {
  return window.location.origin + '/bio.html?u=' + encodeURIComponent(handle);
}

function cleanHandle(raw) {
  return String(raw || '').trim().toLowerCase().replace(/[^a-z0-9._-]/g, '');
}

function esc(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function waitForAuthSession() {
  return new Promise(function (resolve) {
    const hasOAuthParams = window.location.hash.indexOf('access_token') !== -1 ||
      window.location.search.indexOf('code=') !== -1;

    sb.auth.getSession().then(function (sessRes) {
      if (sessRes.data && sessRes.data.session) {
        if (hasOAuthParams && window.history && window.history.replaceState) {
          window.history.replaceState({}, document.title, window.location.pathname);
        }
        resolve(sessRes.data.session);
        return;
      }

      if (!hasOAuthParams) {
        resolve(null);
        return;
      }

      let settled = false;
      const timer = setTimeout(function () {
        if (!settled) {
          settled = true;
          resolve(null);
        }
      }, 4000);

      sb.auth.onAuthStateChange(function (event, session) {
        if (!settled && session) {
          settled = true;
          clearTimeout(timer);
          if (window.history && window.history.replaceState) {
            window.history.replaceState({}, document.title, window.location.pathname);
          }
          resolve(session);
        }
      });
    });
  });
}

function buildAudienceBioHTML(profile, links, products, compact) {
  const visible = (links || []).filter(function (l) { return l.active; });
  const socials = profile.socials || {};

  const avatarInner = profile.avatar_url
    ? '<img src="' + esc(profile.avatar_url) + '" alt="Profile" class="w-full h-full object-cover rounded-full" />'
    : '<div class="w-full h-full rounded-full bg-indigo-600 text-white font-extrabold text-xl flex items-center justify-center">' + esc(getInitials(profile.name)) + '</div>';

  let socialIcons = '';
  if (socials.instagram) socialIcons += '<a href="' + esc(socials.instagram) + '" target="_blank" rel="noopener noreferrer" class="p-2 rounded-full bg-white/10 hover:scale-110 transition-transform"><i data-lucide="instagram" class="w-4 h-4"></i></a>';
  if (socials.youtube) socialIcons += '<a href="' + esc(socials.youtube) + '" target="_blank" rel="noopener noreferrer" class="p-2 rounded-full bg-white/10 hover:scale-110 transition-transform"><i data-lucide="youtube" class="w-4 h-4"></i></a>';
  if (socials.whatsapp) socialIcons += '<a href="' + esc(socials.whatsapp) + '" target="_blank" rel="noopener noreferrer" class="p-2 rounded-full bg-white/10 hover:scale-110 transition-transform"><i data-lucide="message-circle" class="w-4 h-4"></i></a>';
  if (socials.email) socialIcons += '<a href="mailto:' + esc(socials.email) + '" class="p-2 rounded-full bg-white/10 hover:scale-110 transition-transform"><i data-lucide="mail" class="w-4 h-4"></i></a>';

  let linksHTML = '';
  if (visible.length === 0) {
    linksHTML = '<p class="text-center text-xs opacity-60 py-6">No links added yet.</p>';
  } else {
    linksHTML = visible.map(function (l, idx) {
      const featClass = l.featured ? 'featured-link' : '';
      const hotBadge = l.featured ? '<span class="text-[9px] font-mono uppercase px-1.5 py-0.5 rounded bg-indigo-500 text-white font-bold">HOT</span>' : '';
      return '<a href="' + esc(l.url) + '" target="_blank" rel="noopener noreferrer" data-track-id="' + esc(l.id) + '" data-clicks="' + (l.clicks || 0) + '" style="animation-delay:' + (idx * 65) + 'ms" class="bio-btn track-link anim-fade-up ' + featClass + ' w-full px-4 py-3.5 rounded-2xl flex items-center justify-between gap-3 text-left">'
        + '<span class="flex items-center gap-2.5 min-w-0">'
        + '<i data-lucide="' + esc(l.icon || 'link') + '" class="w-4 h-4 shrink-0 opacity-85"></i>'
        + '<span class="text-xs sm:text-sm font-semibold truncate">' + esc(l.title) + '</span>'
        + '</span>'
        + '<span class="flex items-center gap-1.5 shrink-0">' + hotBadge + '<i data-lucide="chevron-right" class="w-4 h-4 opacity-55"></i></span>'
        + '</a>';
    }).join('');
  }

  let shopHTML = '';
  if (products && products.length > 0) {
    const usdCls = activeCurrency === 'USD' ? 'bg-indigo-500 text-white font-bold' : 'opacity-70';
    const inrCls = activeCurrency === 'INR' ? 'bg-indigo-500 text-white font-bold' : 'opacity-70';
    const prodItems = products.map(function (p) {
      const priceText = activeCurrency === 'USD' ? ('$' + p.price_usd) : ('₹' + p.price_inr);
      return '<a href="' + esc(p.payment_url) + '" target="_blank" rel="noopener noreferrer" class="bio-btn featured-link w-full p-3.5 rounded-2xl flex items-center justify-between gap-3 text-left">'
        + '<div class="min-w-0">'
        + '<p class="text-xs sm:text-sm font-bold truncate">' + esc(p.title) + '</p>'
        + '<p class="text-[11px] opacity-70 truncate mt-0.5">' + esc(p.description || 'Instant digital access') + '</p>'
        + '</div>'
        + '<span class="px-3 py-1.5 rounded-xl bg-emerald-500 text-black font-mono font-extrabold text-xs shrink-0">' + priceText + '</span>'
        + '</a>';
    }).join('');

    shopHTML = '<div class="mt-6">'
      + '<div class="flex items-center justify-between mb-2.5">'
      + '<span class="text-[11px] font-mono uppercase tracking-wider opacity-70">Digital Mini-Shop</span>'
      + '<div class="inline-flex bg-black/25 p-0.5 rounded-lg border border-white/10 text-[10px] font-mono">'
      + '<button type="button" data-curr="USD" class="shop-curr-btn px-2 py-0.5 rounded ' + usdCls + '">USD $</button>'
      + '<button type="button" data-curr="INR" class="shop-curr-btn px-2 py-0.5 rounded ' + inrCls + '">INR ₹</button>'
      + '</div></div>'
      + '<div class="space-y-2.5">' + prodItems + '</div></div>';
  }

  const verifiedIcon = profile.verified ? '<i data-lucide="badge-check" class="w-4 h-4 text-sky-400 fill-sky-400/20"></i>' : '';
  const headingSize = compact ? 'text-base' : 'text-xl';

  return '<div>'
    + '<div class="flex items-center justify-between mb-4">'
    + '<span class="text-[11px] font-mono opacity-65">beeasy.bio/' + esc(profile.handle) + '</span>'
    + '<button type="button" data-share-handle="' + esc(profile.handle) + '" class="share-bio-btn p-1.5 rounded-lg bg-black/15 hover:bg-black/25 transition-colors" aria-label="Share"><i data-lucide="share-2" class="w-3.5 h-3.5"></i></button>'
    + '</div>'
    + '<div class="text-center mb-5 anim-fade-up">'
    + '<div class="w-20 h-20 rounded-full avatar-ring mx-auto shadow-xl">' + avatarInner + '</div>'
    + '<div class="flex items-center justify-center gap-1.5 mt-3">'
    + '<h2 class="font-extrabold ' + headingSize + ' tracking-tight">' + esc(profile.name) + '</h2>' + verifiedIcon
    + '</div>'
    + '<p class="bio-sub text-xs opacity-80 mt-1 max-w-xs mx-auto leading-relaxed">' + esc(profile.bio || '') + '</p>'
    + '</div>'
    + '<div class="space-y-2.5">' + linksHTML + '</div>'
    + shopHTML
    + '</div>'
    + '<div class="mt-7 pt-4 border-t border-current/10 flex flex-col items-center gap-3">'
    + '<div class="flex items-center gap-2.5">' + socialIcons + '</div>'
    + '<a href="index.html" class="text-[11px] opacity-60 hover:opacity-100">Made with <strong>Be Easy Bio</strong></a>'
    + '</div>';
}

function renderBioContainer(id, profile, links, products, compact) {
  const el = document.getElementById(id);
  if (!el || !profile) return;
  el.classList.remove('bio-theme-dark', 'bio-theme-light', 'bio-theme-aurora', 'bio-theme-cyber', 'bio-theme-sand');
  el.classList.add('bio-theme-' + (profile.theme || 'cyber'));
  el.innerHTML = buildAudienceBioHTML(profile, links, products, compact);
  if (window.lucide) window.lucide.createIcons();
}

document.addEventListener('DOMContentLoaded', async function () {
  document.body.addEventListener('click', async function (e) {
    const shareBtn = e.target.closest('.share-bio-btn');
    if (shareBtn) {
      const h = shareBtn.dataset.shareHandle || (currentProfile ? currentProfile.handle : '');
      copyText(getPublicUrl(h));
      return;
    }

    const currBtn = e.target.closest('.shop-curr-btn');
    if (currBtn) {
      activeCurrency = currBtn.dataset.curr;
      if (document.getElementById('publicBioCard') && currentProfile) {
        renderBioContainer('publicBioCard', currentProfile, currentLinks, currentProducts, false);
      }
      if (document.getElementById('modalPhoneScreen') && currentProfile) {
        renderBioContainer('modalPhoneScreen', currentProfile, currentLinks, currentProducts, true);
      }
      return;
    }

    const track = e.target.closest('.track-link');
    if (track) {
      const id = track.dataset.trackId;
      const next = (Number(track.dataset.clicks) || 0) + 1;
      await sb.from('links').update({ clicks: next }).eq('id', id);
    }
  });

  // 1. HOME PAGE
  const claimForm = document.getElementById('claimForm');
  if (claimForm) {
    claimForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const val = cleanHandle(document.getElementById('claimHandleInput').value);
      if (val) {
        try { localStorage.setItem('be_pending_handle', val); } catch (err) {}
      }
      window.location.href = val ? ('login.html?handle=' + encodeURIComponent(val)) : 'login.html';
    });
  }

  // 2. EDITOR PAGE (Dashboard + Auto Username Onboarding)
  if (document.getElementById('editorLinksList')) {
    const session = await waitForAuthSession();
    if (!session) {
      window.location.href = 'login.html';
      return;
    }
    currentUser = session.user;

    async function doLogout() {
      await sb.auth.signOut();
      window.location.href = 'index.html';
    }
    const logoutBtn = document.getElementById('logoutBtn');
    const logoutBtnMobile = document.getElementById('logoutBtnMobile');
    if (logoutBtn) logoutBtn.addEventListener('click', doLogout);
    if (logoutBtnMobile) logoutBtnMobile.addEventListener('click', doLogout);

    const setupModal = document.getElementById('setupUsernameModal');
    const setupForm = document.getElementById('setupUsernameForm');
    const setupInput = document.getElementById('setupHandleInput');
    const setupErr = document.getElementById('setupUsernameError');
    const setupBtn = document.getElementById('setupUsernameBtn');

    function openSetupModal() {
      if (!setupModal) return;
      let suggested = '';
      try { suggested = localStorage.getItem('be_pending_handle') || ''; } catch (err) {}
      if (!suggested && currentUser.email) {
        suggested = cleanHandle(currentUser.email.split('@')[0]);
      }
      if (setupInput) setupInput.value = suggested;
      setupModal.classList.remove('hidden');
      setupModal.classList.add('flex');
      if (window.lucide) window.lucide.createIcons();
    }

    if (setupForm) {
      setupForm.addEventListener('submit', async function (e) {
        e.preventDefault();
        setupErr.classList.add('hidden');
        const chosen = cleanHandle(setupInput.value);
        if (!chosen || chosen.length < 3) {
          setupErr.textContent = 'Username must be at least 3 characters (letters, numbers, . _ -).';
          setupErr.classList.remove('hidden');
          return;
        }

        setupBtn.disabled = true;
        setupBtn.textContent = 'Saving...';

        try {
          const userMeta = currentUser.user_metadata || {};
          const displayName = userMeta.full_name || userMeta.name || chosen;
          const avatarUrl = userMeta.avatar_url || userMeta.picture || '';

          const upsertRes = await sb.from('profiles').upsert({
            id: currentUser.id,
            handle: chosen,
            name: displayName,
            bio: '',
            avatar_url: avatarUrl,
            theme: 'cyber',
            verified: false,
            socials: { email: currentUser.email || '' }
          }, { onConflict: 'id' });

          if (upsertRes.error) {
            setupErr.textContent = upsertRes.error.message + (upsertRes.error.code ? (' (code: ' + upsertRes.error.code + ')') : '');
            setupErr.classList.remove('hidden');
            setupBtn.disabled = false;
            setupBtn.textContent = 'Open My Dashboard →';
            return;
          }

          try { localStorage.removeItem('be_pending_handle'); } catch (err) {}
          setupModal.classList.add('hidden');
          setupModal.classList.remove('flex');
          showToast('Welcome @' + chosen + '!');
          await loadCreatorData();
        } catch (err) {
          setupErr.textContent = 'Network error: ' + (err && err.message ? err.message : 'Please try again.');
          setupErr.classList.remove('hidden');
          setupBtn.disabled = false;
          setupBtn.textContent = 'Open My Dashboard →';
        }
      });
    }

    async function loadCreatorData() {
      const results = await Promise.all([
        sb.from('profiles').select('*').eq('id', currentUser.id).maybeSingle(),
        sb.from('links').select('*').eq('user_id', currentUser.id).order('created_at', { ascending: false }),
        sb.from('products').select('*').eq('user_id', currentUser.id).order('created_at', { ascending: false })
      ]);

      currentProfile = results[0].data;
      currentLinks = results[1].data || [];
      currentProducts = results[2].data || [];

      if (!currentProfile || !currentProfile.handle) {
        openSetupModal();
        return;
      }

      document.getElementById('inpName').value = currentProfile.name || '';
      document.getElementById('inpHandle').value = currentProfile.handle || '';
      document.getElementById('inpBio').value = currentProfile.bio || '';
      document.getElementById('inpVerified').checked = !!currentProfile.verified;
      const soc = currentProfile.socials || {};
      document.getElementById('inpInsta').value = soc.instagram || '';
      document.getElementById('inpYt').value = soc.youtube || '';
      document.getElementById('inpWa').value = soc.whatsapp || '';
      document.getElementById('inpEmail').value = soc.email || '';

      renderEditorUI();
    }

    function renderEditorUI() {
      const chip = document.getElementById('topHandleChip');
      if (chip) chip.textContent = currentProfile.handle;
      const copyTop = document.getElementById('copyUrlTopBtn');
      if (copyTop) copyTop.onclick = function () { copyText(getPublicUrl(currentProfile.handle)); };

      document.getElementById('statViews').textContent = currentProfile.views || 0;
      const totalClicks = currentLinks.reduce(function (s, l) { return s + (l.clicks || 0); }, 0);
      document.getElementById('statClicks').textContent = totalClicks;
      document.getElementById('statActiveLinks').textContent = currentLinks.filter(function (l) { return l.active; }).length;

      const avThumb = document.getElementById('editorAvatarPreview');
      avThumb.innerHTML = currentProfile.avatar_url
        ? '<img src="' + esc(currentProfile.avatar_url) + '" class="w-full h-full object-cover rounded-full" />'
        : '<span class="font-bold text-sm">' + esc(getInitials(currentProfile.name)) + '</span>';

      document.querySelectorAll('.theme-opt').forEach(function (btn) {
        const active = btn.dataset.theme === currentProfile.theme;
        btn.className = 'theme-opt p-3 rounded-xl border text-left transition-all ' +
          (active ? 'border-indigo-500 bg-indigo-500/15 ring-1 ring-indigo-500/40' : 'border-white/10 bg-black/25 hover:border-white/25');
      });

      const listEl = document.getElementById('editorLinksList');
      if (currentLinks.length === 0) {
        listEl.innerHTML = '<p class="text-xs text-slate-400 py-3">No links yet. Add your first link above!</p>';
      } else {
        listEl.innerHTML = currentLinks.map(function (l) {
          const titleCls = l.active ? 'text-white' : 'text-slate-500 line-through';
          const featBadge = l.featured ? '<span class="text-[9px] font-mono uppercase px-1.5 py-0.5 rounded bg-indigo-500/20 text-indigo-300 font-bold">HOT</span>' : '';
          const featBtnCls = l.featured ? 'bg-amber-500/20 text-amber-400' : 'hover:bg-white/10 text-slate-400';
          const togCls = l.active ? 'bg-emerald-500/20 text-emerald-400' : 'bg-white/10 text-slate-400';
          return '<div class="p-3.5 rounded-2xl bg-black/35 border border-white/10 flex flex-wrap sm:flex-nowrap items-center justify-between gap-3">'
            + '<div class="min-w-0 flex-1">'
            + '<div class="flex items-center gap-2"><p class="text-sm font-semibold truncate ' + titleCls + '">' + esc(l.title) + '</p>' + featBadge + '</div>'
            + '<p class="text-xs text-slate-400 truncate mt-0.5">' + esc(l.url) + ' • <span class="text-emerald-400 font-mono">' + (l.clicks || 0) + ' clicks</span></p>'
            + '</div>'
            + '<div class="flex items-center gap-1.5 shrink-0">'
            + '<button type="button" data-feat="' + esc(l.id) + '" class="p-1.5 rounded-lg ' + featBtnCls + '"><i data-lucide="star" class="w-3.5 h-3.5"></i></button>'
            + '<button type="button" data-toggle="' + esc(l.id) + '" class="px-2.5 py-1 rounded-lg text-[10px] font-bold ' + togCls + '">' + (l.active ? 'ON' : 'OFF') + '</button>'
            + '<button type="button" data-del="' + esc(l.id) + '" class="p-1.5 rounded-lg hover:bg-red-500/20 text-slate-400 hover:text-red-400"><i data-lucide="trash-2" class="w-3.5 h-3.5"></i></button>'
            + '</div></div>';
        }).join('');
      }

      const prodEl = document.getElementById('editorProductsList');
      if (prodEl) {
        if (currentProducts.length === 0) {
          prodEl.innerHTML = '<p class="text-xs text-slate-400 py-3">No digital products yet.</p>';
        } else {
          prodEl.innerHTML = currentProducts.map(function (p) {
            return '<div class="p-3.5 rounded-2xl bg-black/35 border border-white/10 flex items-center justify-between gap-3">'
              + '<div class="min-w-0">'
              + '<p class="text-sm font-semibold truncate">' + esc(p.title) + '</p>'
              + '<p class="text-xs text-emerald-400 font-mono">$' + p.price_usd + ' USD • ₹' + p.price_inr + ' INR</p>'
              + '</div>'
              + '<button type="button" data-del-prod="' + esc(p.id) + '" class="p-1.5 rounded-lg hover:bg-red-500/20 text-slate-400 hover:text-red-400"><i data-lucide="trash-2" class="w-4 h-4"></i></button>'
              + '</div>';
          }).join('');
        }
      }

      if (window.lucide) window.lucide.createIcons();
    }

    async function saveProfilePatch(patch) {
      if (!currentProfile) return;
      patch.updated_at = new Date().toISOString();
      const res = await sb.from('profiles').update(patch).eq('id', currentUser.id);
      if (!res.error) {
        Object.assign(currentProfile, patch);
        renderEditorUI();
      } else {
        showToast(res.error.message);
      }
    }

    ['inpName', 'inpHandle', 'inpBio', 'inpInsta', 'inpYt', 'inpWa', 'inpEmail'].forEach(function (id) {
      const el = document.getElementById(id);
      if (!el) return;
      el.addEventListener('blur', function () {
        saveProfilePatch({
          name: document.getElementById('inpName').value.trim() || 'Creator',
          handle: cleanHandle(document.getElementById('inpHandle').value),
          bio: document.getElementById('inpBio').value.trim(),
          socials: {
            instagram: document.getElementById('inpInsta').value.trim(),
            youtube: document.getElementById('inpYt').value.trim(),
            whatsapp: document.getElementById('inpWa').value.trim(),
            email: document.getElementById('inpEmail').value.trim()
          }
        });
        showToast('Saved to cloud!');
      });
    });

    document.getElementById('inpVerified').addEventListener('change', function (e) {
      saveProfilePatch({ verified: e.target.checked });
    });

    document.querySelectorAll('.theme-opt').forEach(function (btn) {
      btn.addEventListener('click', function () {
        saveProfilePatch({ theme: btn.dataset.theme });
        showToast('Theme saved!');
      });
    });

    document.getElementById('avatarFileInput').addEventListener('change', function (e) {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = function (ev) {
        saveProfilePatch({ avatar_url: ev.target.result });
      };
      reader.readAsDataURL(file);
    });

    document.getElementById('addLinkForm').addEventListener('submit', async function (e) {
      e.preventDefault();
      let url = document.getElementById('newUrl').value.trim();
      if (!url.startsWith('http') && !url.startsWith('mailto:')) url = 'https://' + url;
      const res = await sb.from('links').insert({
        user_id: currentUser.id,
        title: document.getElementById('newTitle').value.trim(),
        url: url,
        icon: document.getElementById('newIcon').value
      });
      if (!res.error) { e.target.reset(); await loadCreatorData(); showToast('Link saved!'); }
    });

    document.getElementById('addProductForm').addEventListener('submit', async function (e) {
      e.preventDefault();
      let url = document.getElementById('prodLink').value.trim();
      if (!url.startsWith('http')) url = 'https://' + url;
      const res = await sb.from('products').insert({
        user_id: currentUser.id,
        title: document.getElementById('prodTitle').value.trim(),
        description: document.getElementById('prodDesc').value.trim(),
        price_usd: Number(document.getElementById('prodUsd').value) || 0,
        price_inr: Number(document.getElementById('prodInr').value) || 0,
        payment_url: url
      });
      if (!res.error) { e.target.reset(); await loadCreatorData(); showToast('Product saved!'); }
    });

    document.getElementById('editorLinksList').addEventListener('click', async function (e) {
      const feat = e.target.closest('[data-feat]');
      if (feat) {
        const l = currentLinks.find(function (x) { return x.id === feat.dataset.feat; });
        if (l) { await sb.from('links').update({ featured: !l.featured }).eq('id', l.id); await loadCreatorData(); }
        return;
      }
      const tog = e.target.closest('[data-toggle]');
      if (tog) {
        const l = currentLinks.find(function (x) { return x.id === tog.dataset.toggle; });
        if (l) { await sb.from('links').update({ active: !l.active }).eq('id', l.id); await loadCreatorData(); }
        return;
      }
      const del = e.target.closest('[data-del]');
      if (del) {
        await sb.from('links').delete().eq('id', del.dataset.del);
        await loadCreatorData();
        showToast('Deleted');
      }
    });

    document.getElementById('editorProductsList').addEventListener('click', async function (e) {
      const del = e.target.closest('[data-del-prod]');
      if (del) {
        await sb.from('products').delete().eq('id', del.dataset.delProd);
        await loadCreatorData();
        showToast('Removed');
      }
    });

    const modal = document.getElementById('audiencePreviewModal');
    document.getElementById('openPreviewModalBtn').addEventListener('click', function () {
      if (!currentProfile) return;
      renderBioContainer('modalPhoneScreen', currentProfile, currentLinks, currentProducts, true);
      modal.classList.remove('hidden');
      modal.classList.add('flex');
    });
    document.getElementById('closePreviewModalBtn').addEventListener('click', function () {
      modal.classList.add('hidden');
      modal.classList.remove('flex');
    });

    await loadCreatorData();
  }

  // 3. PUBLIC BIO PAGE
  if (document.getElementById('publicBioCard')) {
    const params = new URLSearchParams(window.location.search);
    const handle = cleanHandle(params.get('u'));
    const box = document.getElementById('publicBioCard');

    if (!handle) {
      box.innerHTML = '<div class="text-center py-20 space-y-4"><h2 class="text-xl font-bold">Create Your Own Bio Page</h2><a href="login.html" class="inline-block px-6 py-3 rounded-xl bg-indigo-500 text-white font-bold text-sm">Start Free →</a></div>';
      return;
    }

    const pRes = await sb.from('profiles').select('*').eq('handle', handle).maybeSingle();
    if (pRes.error || !pRes.data) {
      box.innerHTML = '<div class="text-center py-20 space-y-4"><h2 class="text-xl font-bold">User "@' + esc(handle) + '" not found</h2><a href="login.html?handle=' + encodeURIComponent(handle) + '" class="inline-block px-6 py-3 rounded-xl bg-indigo-500 text-white font-bold text-sm">Claim this Username →</a></div>';
      return;
    }

    const prof = pRes.data;
    const more = await Promise.all([
      sb.from('links').select('*').eq('user_id', prof.id).order('created_at', { ascending: false }),
      sb.from('products').select('*').eq('user_id', prof.id).order('created_at', { ascending: false })
    ]);

    currentProfile = prof;
    currentLinks = more[0].data || [];
    currentProducts = more[1].data || [];
    renderBioContainer('publicBioCard', currentProfile, currentLinks, currentProducts, false);
    await sb.from('profiles').update({ views: (prof.views || 0) + 1 }).eq('id', prof.id);
  }

  if (window.lucide) window.lucide.createIcons();
});
