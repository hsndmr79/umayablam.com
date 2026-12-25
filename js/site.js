{
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
document.documentElement.classList.add('js');
const wa = m => 'https://wa.me/' + AYAR.whatsapp + (m ? '?text=' + encodeURIComponent(m) : '');

// menü
const menu = $('.menu'), nav = $('.ust nav');
menu.onclick = () => menu.setAttribute('aria-expanded', nav.classList.toggle('ac'));
document.addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('ac')) { menu.click(); menu.focus(); } });

// WhatsApp bağlantıları
$$('[data-wa]').forEach(a => a.href = wa(a.dataset.wa));

// üyelik sistemi açıksa başlama ve giriş düğmeleri oraya gider (ayar.js)
if (AYAR.uyelikAdresi) {
  const kok = AYAR.uyelikAdresi.replace(/\/+$/, '');
  const yol = { 'uyelik.html': kok + '/kayit', 'giris.html': kok + '/giris' };
  const burada = yol[location.pathname.split('/').pop()];
  if (burada) location.replace(burada);
  $$('a[href]').forEach(a => { const y = yol[a.getAttribute('href')]; if (y) a.href = y; });
}

// tanıtım videosu (ayar.js içinde adı yazılınca görünür)
const vid = $('.vid');
if (vid && AYAR.video) {
  const v = document.createElement('video');
  v.controls = true; v.playsInline = true; v.preload = 'none'; v.setAttribute('aria-label', 'Umay Ablam tanıtım videosu'); v.src = AYAR.video;
  if (AYAR.videoKapak) v.poster = AYAR.videoKapak;
  vid.append(v); vid.hidden = false;
}

// sınıflar sayfası
if ($('.snf')) {
  const goster = () => {
    const ad = /^#sinif-\d+$/.test(location.hash) && $(location.hash) ? location.hash.slice(1) : 'sinif-1';
    $$('.snf').forEach(s => s.classList.toggle('acik', s.id === ad));
    $$('.siniflar a').forEach(a => a.hash === '#' + ad ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
  };
  $$('.siniflar a').forEach(a => a.onclick = e => { e.preventDefault(); history.replaceState(null, '', a.hash); goster(); });
  addEventListener('hashchange', goster);
  goster();
}

// başvuru: bilgiler hiçbir yere kaydedilmez, WhatsApp mesajına yazılır
const f = $('#basvuru');
if (f) f.onsubmit = e => {
  e.preventDefault();
  const m = `Merhaba, ben ${f.ad.value.trim()}. ${f.sinif.value} için 15 gün ücretsiz kullanımı başlatmak istiyorum.` +
    (f.ders.value ? ` Sonra ücretsiz kalmasını istediğim ders: ${f.ders.value}.` : '') + ' KVKK aydınlatma metnini okudum.';
  const a = $('#gonder');
  a.href = wa(m); $('#mesaj').textContent = m; $('#hazir').hidden = false;
  a.focus();
};
}
