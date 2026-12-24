/* Standalone Runtime Shim (evcil-rehber) — zero-backend, zero-login, localStorage-only via VibeRuntime */
window.__VIBE_STANDALONE__ = true;
window.__VIBE_APP_ID__ = "evcil-rehber";
if (typeof window.isLoggedIn !== 'function') window.isLoggedIn = function () { return false; };
if (typeof window.getCurrentUser !== 'function') window.getCurrentUser = function () { return null; };
if (typeof window.syncAppUserData !== 'function') window.syncAppUserData = async function () { return null; };
if (typeof window.saveAppUserData !== 'function') window.saveAppUserData = async function (aid, k, v) {
  return window.VibeRuntime ? window.VibeRuntime.storage.set(aid, k, v) : false;
};

function isEvcilStandalone() {
  if (typeof window !== 'undefined' && window.__VIBE_STANDALONE__ === true) return true;
  if (typeof window !== 'undefined' && window.VibeRuntime && window.VibeRuntime.isStandalone === true) return true;
  try {
    const h = (window.location && window.location.hostname) || '';
    const p = (window.location && window.location.protocol) || '';
    return p === 'file:' || h.endsWith('.github.io');
  } catch (_) { return false; }
}

const LOCAL_BREEDS_FALLBACK = [
  { id: 'cat_63', petType: 'cat', name: 'Ankara Kedisi (Turkish Angora)', origin: 'Türkiye (Ankara)', temperament: 'Zarif, Oyuncu, Zeki, Sosyal, Sevecen', description: 'İpeksi beyaz kürkü, zarif kemik yapısı ve yüksek zekasıyla kökeni Anadolu ya dayanan en eski doğal uzun tüylü kedi ırklarından biridir.', lifeSpan: '15 - 18 yıl', childFriendly: 4, energyLevel: 5, intelligence: 5, image: 'https://cdn2.thecatapi.com/images/7CGV6WVXq.jpg', wikiUrl: 'https://en.wikipedia.org/wiki/Turkish_Angora' },
  { id: 'cat_64', petType: 'cat', name: 'Van Kedisi (Turkish Van)', origin: 'Türkiye (Van)', temperament: 'Zeki, Enerjik, Oyuncu, Su Sever, Bağımsız, Sadık', description: 'Van Gölü havzasına özgü, kehribar ve mavi renkli gözleri, yüzme tutkusu ve atletik yapısıyla dünyaca ünlü milli kedi ırkımızdır.', lifeSpan: '12 - 17 yıl', childFriendly: 4, energyLevel: 5, intelligence: 5, image: 'https://cdn2.thecatapi.com/images/sxIXJax6h.jpg', wikiUrl: 'https://en.wikipedia.org/wiki/Turkish_Van' },
  { id: 'cat_1', petType: 'cat', name: 'Abyssinian', origin: 'Mısır', temperament: 'Aktif, Enerjik, Bağımsız, Zeki, Nazik', description: 'Mısır kökenli Abyssinian; aktif, enerjik ve zeki karakter özellikleriyle öne çıkan seçkin bir kedi ırkıdır.', lifeSpan: '14 - 15 yıl', childFriendly: 3, energyLevel: 5, intelligence: 5, image: 'https://cdn2.thecatapi.com/images/0XYvRd7oD.jpg', wikiUrl: 'https://en.wikipedia.org/wiki/Abyssinian_(cat)' },
  { id: 'cat_2', petType: 'cat', name: 'Aegean', origin: 'Yunanistan', temperament: 'Sevecen, Sosyal, Zeki, Oyuncu, Aktif', description: 'Sevecen, sosyal ve oyuncu karakter özellikleriyle öne çıkan bir kedi ırkıdır.', lifeSpan: '9 - 12 yıl', childFriendly: 4, energyLevel: 3, intelligence: 3, image: 'https://cdn2.thecatapi.com/images/ozEvzdVM-.jpg', wikiUrl: 'https://en.wikipedia.org/wiki/Aegean_cat' },
  { id: 'cat_3', petType: 'cat', name: 'American Bobtail', origin: 'ABD', temperament: 'Zeki, Etkileşimli, Canlı, Oyuncu, Hassas', description: 'ABD kökenli etkileşimli, canlı ve oyuncu bir kedi ırkıdır.', lifeSpan: '11 - 15 yıl', childFriendly: 4, energyLevel: 3, intelligence: 5, image: 'https://cdn2.thecatapi.com/images/hBXicehMA.jpg', wikiUrl: 'https://en.wikipedia.org/wiki/American_Bobtail' },
  { id: 'cat_4', petType: 'cat', name: 'American Curl', origin: 'ABD', temperament: 'Sevecen, Meraklı, Zeki, Etkileşimli, Canlı, Oyuncu', description: 'ABD kökenli sevecen ve meraklı bir kedi ırkıdır.', lifeSpan: '12 - 16 yıl', childFriendly: 4, energyLevel: 3, intelligence: 3, image: 'https://cdn2.thecatapi.com/images/xnsqonbjW.jpg', wikiUrl: 'https://en.wikipedia.org/wiki/American_Curl' },
  { id: 'dog_kangal', petType: 'dog', name: 'Kangal Çoban Köpeği', origin: 'Türkiye (Sivas)', temperament: 'Cesur, Koruyucu, Sakin, Sadık, Güçlü, Dengeli', description: 'Anadolu nun dünyaca ünlü asil çoban ve sürü koruma köpeğidir.', lifeSpan: '12 - 15 yıl', childFriendly: 5, energyLevel: 4, intelligence: 5, image: 'https://cdn2.thedogapi.com/images/BFRYBufpm.jpg', wikiUrl: 'https://tr.wikipedia.org/wiki/Kangal_köpeği' },
  { id: 'dog_5', petType: 'dog', name: 'Akbaş Çoban Köpeği', origin: 'Türkiye (Eskişehir / Batı Anadolu)', temperament: 'Koruyucu, Sakin, Cesur, Bağımsız, Sadık, Uyanık', description: 'Batı Anadolu kökenli, tamamen beyaz kürkü ve üstün koruma içgüdüsüyle tanınan Türk çoban köpeği ırkıdır.', lifeSpan: '10 - 12 yıl', childFriendly: 4, energyLevel: 4, intelligence: 5, image: 'https://cdn2.thedogapi.com/images/26pHT3Qk7.jpg', wikiUrl: 'https://en.wikipedia.org/wiki/Akbash_Dog' },
  { id: 'dog_18', petType: 'dog', name: 'Anadolu Çoban Köpeği (Kangal / Karabaş)', origin: 'Türkiye (Anadolu)', temperament: 'Cesur, Koruyucu, Sakin, Sadık, Güçlü, Dengeli', description: 'Anadolu nun efsanevi sürü koruma ve çoban köpeğidir.', lifeSpan: '11 - 13 yıl', childFriendly: 4, energyLevel: 4, intelligence: 5, image: 'https://cdn2.thedogapi.com/images/BJT0Jx5Nm.jpg', wikiUrl: 'https://en.wikipedia.org/wiki/Anatolian_Shepherd_Dog' },
  { id: 'dog_1', petType: 'dog', name: 'Affenpinscher', origin: 'Almanya, Fransa', temperament: 'İnatçı, Meraklı, Oyuncu, Maceracı, Aktif, Eğlenceli', description: 'Almanya ve Fransa kökenli meraklı ve oyuncu süs & refakat köpeği ırkıdır.', lifeSpan: '10 - 12 yıl', childFriendly: 5, energyLevel: 5, intelligence: 4, image: 'https://cdn2.thedogapi.com/images/BJa4kxc4X.jpg', wikiUrl: 'https://en.wikipedia.org/wiki/Affenpinscher' },
  { id: 'dog_2', petType: 'dog', name: 'Afghan Hound', origin: 'Afganistan, Iran, Pakistan', temperament: 'Aloof, Clownish, Asil, Bağımsız, Mutlu', description: 'Asil ve bağımsız tazı grubunda yer alan köpek ırkıdır.', lifeSpan: '10 - 13 yıl', childFriendly: 4, energyLevel: 4, intelligence: 4, image: 'https://cdn2.thedogapi.com/images/hMyT4CDXR.jpg', wikiUrl: 'https://en.wikipedia.org/wiki/Afghan_Hound' },
  { id: 'dog_3', petType: 'dog', name: 'African Hunting Dog', origin: 'Refakat & Çalışma', temperament: 'Wild, Çalışkan, Görev Bilinçli', description: 'Refakat ve çalışma grubunda yer alan enerjik bir ırktır.', lifeSpan: '11 yıl', childFriendly: 4, energyLevel: 4, intelligence: 5, image: 'https://cdn2.thedogapi.com/images/rkiByec47.jpg', wikiUrl: 'https://en.wikipedia.org/wiki/African_Hunting_Dog' }
];

let allBreeds = [];
let filteredBreeds = [];
let currentPetPage = 1;
const PETS_PER_PAGE = 24;

// XSS Prevention: HTML escape utility
function escapeHtml(str) {
    return String(str ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

async function loadBreeds() {
  try {
    let breeds = null;
    if (isEvcilStandalone()) {
      try {
        const localRes = await fetch('./breeds.json');
        if (localRes.ok) {
          const parsed = await localRes.json();
          if (Array.isArray(parsed) && parsed.length > 0) breeds = parsed;
        }
      } catch (_) {}
      if (!breeds) breeds = LOCAL_BREEDS_FALLBACK.slice();
    } else {
      const res = await fetch('/api/pets/breeds');
      const data = await res.json();
      if (!data.success) throw new Error(data.error);
      breeds = data.breeds || [];
    }

    allBreeds = breeds;
    document.getElementById('pets-loading').classList.add('hidden');
    document.getElementById('pets-grid').classList.remove('hidden');

    filterBreeds();
  } catch (err) {
    window.vibeSetHTML(document.getElementById('pets-loading'), '<span class="text-rose-500 font-medium text-sm">Irklar yüklenemedi: ' + escapeHtml(err.message) + '</span>');
  }
}

function filterBreeds() {
  const q = (document.getElementById('pet-search').value || '').trim().toLowerCase();
  const type = document.getElementById('pet-type-select').value;

  filteredBreeds = allBreeds.filter(b => {
    const matchType = type === 'all' || b.petType === type;
    const matchQ = !q ||
      (b.name || '').toLowerCase().includes(q) ||
      (b.temperament || '').toLowerCase().includes(q) ||
      (b.origin || '').toLowerCase().includes(q) ||
      (b.description || '').toLowerCase().includes(q);
    return matchType && matchQ;
  });

  currentPetPage = 1;
  document.getElementById('pet-count-badge').innerText = filteredBreeds.length;
  renderGrid();
}

function setTemperamentFilter(t) {
  document.getElementById('pet-search').value = t;
  filterBreeds();
}

function goToPetPage(page) {
  const totalPages = Math.max(1, Math.ceil(filteredBreeds.length / PETS_PER_PAGE));
  currentPetPage = Math.max(1, Math.min(totalPages, page));
  renderGrid();
  const grid = document.getElementById('pets-grid');
  if (grid) {
    window.scrollTo({ top: Math.max(0, grid.offsetTop - 120), behavior: 'smooth' });
  }
}

function renderGrid() {
  const grid = document.getElementById('pets-grid');
  let pager = document.getElementById('pets-pagination');
  if (!pager && grid) {
    pager = document.createElement('div');
    pager.id = 'pets-pagination';
    pager.className = 'mb-16 flex flex-col sm:flex-row items-center justify-between gap-4 p-4 rounded-2xl bg-white border border-mistral-hairline shadow-2xs';
    grid.insertAdjacentElement('afterend', pager);
  }

  if (filteredBreeds.length === 0) {
    window.vibeSetHTML(grid, '<div class="col-span-full py-12 text-center text-mistral-stone font-medium text-sm">Kriterlere uygun evcil dost bulunamadı.</div>');
    if (pager) pager.classList.add('hidden');
    return;
  }

  const totalPages = Math.ceil(filteredBreeds.length / PETS_PER_PAGE);
  if (currentPetPage > totalPages) currentPetPage = totalPages;
  const startIdx = (currentPetPage - 1) * PETS_PER_PAGE;
  const pageItems = filteredBreeds.slice(startIdx, startIdx + PETS_PER_PAGE);

  window.vibeSetHTML(grid, pageItems.map(b => {
    const fallbackImg = b.petType === 'cat'
      ? 'https://cdn2.thecatapi.com/images/0XYvRd7oD.jpg'
      : 'https://cdn2.thedogapi.com/images/BJa4kxc4X.jpg';
    return `
      <div data-vibe-onclick="openPetModal|${window.vibeEncodeToken(b.id)}" class="rounded-xl bg-white border border-mistral-hairline hover:border-mistral-orange/40 hover:shadow-md transition duration-200 overflow-hidden flex flex-col justify-between group cursor-pointer">
        <div>
          <div class="relative overflow-hidden aspect-video bg-mistral-cream">
            <img src="${/^https?:\/\//i.test(String(b.image || '')) ? escapeHtml(b.image) : fallbackImg}" alt="${escapeHtml(b.name)}" loading="lazy" data-vibe-img-fallback="jpgpng|${fallbackImg}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300">
            <span class="absolute top-2.5 right-2.5 px-2 py-0.5 rounded text-[10px] font-bold bg-white/90 backdrop-blur text-mistral-ink border border-mistral-hairline shadow-2xs">
              ${b.petType === 'cat' ? 'Kedi' : 'Köpek'}
            </span>
          </div>
          <div class="p-4">
            <h3 class="text-base font-bold font-editorial text-mistral-ink group-hover:text-mistral-orange transition truncate mb-0.5">
              ${escapeHtml(b.name)}
            </h3>
            <span class="text-[11px] text-mistral-stone block mb-2">${escapeHtml(b.origin)}</span>
            <p class="text-xs text-mistral-slate line-clamp-2 leading-relaxed">
              ${escapeHtml(b.temperament || b.description || 'Sevimli ve dost canlısı.')}
            </p>
          </div>
        </div>

        <div class="p-4 pt-0">
          <div class="pt-2 border-t border-mistral-hairline flex items-center justify-between text-[11px] font-semibold text-mistral-orange">
            <span>Detayları İncele &rarr;</span>
            <span class="text-mistral-stone font-normal text-[10px]">${escapeHtml(b.lifeSpan)}</span>
          </div>
        </div>
      </div>
    `;
  }).join(''));

  if (pager) {
    if (totalPages <= 1) {
      pager.classList.add('hidden');
    } else {
      pager.classList.remove('hidden');
      const endIdx = Math.min(filteredBreeds.length, startIdx + PETS_PER_PAGE);
      const pages = [];
      for (let i = 1; i <= totalPages; i++) {
        if (i === 1 || i === totalPages || (i >= currentPetPage - 2 && i <= currentPetPage + 2)) {
          pages.push(i);
        } else if (pages[pages.length - 1] !== '...') {
          pages.push('...');
        }
      }
      const pageBtns = pages.map(p => {
        if (p === '...') return '<span class="px-2 text-xs text-mistral-stone">...</span>';
        const active = p === currentPetPage;
        return `<button type="button" data-vibe-onclick="goToPetPage|n:${p}" class="w-8 h-8 rounded-lg text-xs font-bold transition cursor-pointer ${active ? 'bg-mistral-orange text-white shadow-xs' : 'bg-mistral-cream hover:bg-mistral-cream-deeper text-mistral-ink border border-mistral-beige-deep'}">${p}</button>`;
      }).join('');

      window.vibeSetHTML(pager, `
        <div class="text-xs text-mistral-slate">
          Toplam <strong class="text-mistral-ink">${filteredBreeds.length}</strong> ırktan <strong class="text-mistral-ink">${startIdx + 1}–${endIdx}</strong> arası gösteriliyor (Sayfa ${currentPetPage} / ${totalPages})
        </div>
        <div class="flex flex-wrap items-center gap-1.5">
          <button type="button" data-vibe-onclick="goToPetPage|n:${currentPetPage - 1}" ${currentPetPage === 1 ? 'disabled' : ''} class="px-3 py-1.5 rounded-lg text-xs font-semibold border border-mistral-hairline bg-white hover:bg-mistral-cream text-mistral-ink disabled:opacity-40 disabled:pointer-events-none transition cursor-pointer">&larr; Önceki</button>
          ${pageBtns}
          <button type="button" data-vibe-onclick="goToPetPage|n:${currentPetPage + 1}" ${currentPetPage === totalPages ? 'disabled' : ''} class="px-3 py-1.5 rounded-lg text-xs font-semibold border border-mistral-hairline bg-white hover:bg-mistral-cream text-mistral-ink disabled:opacity-40 disabled:pointer-events-none transition cursor-pointer">Sonraki &rarr;</button>
        </div>
      `);
    }
  }
}

function openPetModal(id) {
  const b = allBreeds.find(x => x.id === id);
  if (!b) return;

  const fallbackImg = b.petType === 'cat'
    ? 'https://cdn2.thecatapi.com/images/0XYvRd7oD.jpg'
    : 'https://cdn2.thedogapi.com/images/BJa4kxc4X.jpg';
  const mImg = document.getElementById('m-pet-img');
  delete mImg.dataset.pngTried;
  mImg.onerror = function() {
    if (this.src.endsWith('.jpg') && !this.dataset.pngTried) {
      this.dataset.pngTried = '1';
      this.src = this.src.slice(0, -4) + '.png';
    } else {
      this.src = fallbackImg;
    }
  };
  mImg.src = b.image;
  document.getElementById('m-pet-type').innerText = b.petType === 'cat' ? 'KEDİ IRKI' : 'KÖPEK IRKI';
  document.getElementById('m-pet-origin').innerText = '' + b.origin;
  document.getElementById('m-pet-name').innerText = b.name;
  document.getElementById('m-pet-desc').innerText = b.description || b.temperament || 'Özel ırk açıklaması bulunmuyor.';
  document.getElementById('m-pet-life').innerText = b.lifeSpan;
  document.getElementById('m-pet-friendly').innerText = `${b.childFriendly}/5`;
  document.getElementById('m-pet-energy').innerText = `${b.energyLevel}/5`;

  const tBox = document.getElementById('m-pet-temperament');
  const tags = (b.temperament || '').split(',').map(x => x.trim()).filter(Boolean);
  window.vibeSetHTML(tBox, tags.map(t => `
    <span class="px-2 py-0.5 rounded-full bg-mistral-cream border border-mistral-beige-deep text-mistral-ink font-medium">${escapeHtml(t)}</span>
  `).join(''));

  document.getElementById('pet-modal').classList.remove('hidden');
}

function closePetModal() {
  document.getElementById('pet-modal').classList.add('hidden');
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closePetModal();
});

document.addEventListener('DOMContentLoaded', loadBreeds);
window.goToPetPage = goToPetPage;
window.openPetModal = openPetModal;
