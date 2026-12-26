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
  if (AYAR.videoKapak) v.poster = AYAR.videoKapakTelefon && matchMedia('(max-width:480px)').matches ? AYAR.videoKapakTelefon : AYAR.videoKapak;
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

// paket kutularında sınıf seçimi
$$('.kademe').forEach(k => {
  const d = [...k.querySelectorAll('.ss button')];
  d.forEach(b => b.onclick = () => {
    d.forEach(x => x.setAttribute('aria-pressed', x === b));
    k.querySelectorAll('.sp').forEach(p => p.classList.toggle('acik', p.dataset.sinif === b.dataset.s));
  });
  d[0].click();
});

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

// iletişim formu: e-posta açıksa kutuya, değilse WhatsApp'a gider
const il = $('#iletisim');
if (il) il.onsubmit = async e => {
  e.preventDefault();
  const kurum = 'kurum' in il.dataset;
  const metin = !kurum ? $('#mesaj').value.trim() : ['KURUM RANDEVU İSTEĞİ', 'Kurum: ' + $('#kurum').value.trim(), $('#telefon').value.trim() && 'Telefon: ' + $('#telefon').value.trim(), $('#mesaj').value.trim()].filter(Boolean).join('\n');
  const waMesaj = wa(`Merhaba, ben ${$('#ad').value.trim()}. ${metin}`);
  if (!il.action.includes('/api/iletisim')) { location.href = waMesaj; return; }
  const son = $('#sonuc'), d = il.querySelector('button'), v = Object.fromEntries(new FormData(il)), dy = d.textContent;
  const yaz = (m, bag) => { son.textContent = m; if (bag) { const a = document.createElement('a'); a.href = bag; a.className = 'dugme'; a.style.marginTop = '14px'; a.textContent = 'WhatsApp’tan gönder'; son.append(document.createElement('br'), a); } son.hidden = false; };
  if (kurum) { v.mesaj = metin; delete v.kurum; delete v.telefon; }
  d.disabled = true; d.textContent = 'Gönderiliyor';
  try {
    const y = await fetch(il.action, { method: 'POST', credentials: 'omit', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(v), signal: AbortSignal.timeout(20000) });
    const c = await y.json();
    if (y.status === 422) { yaz(c.hata || 'Eksik ya da hatalı bir alan var.'); d.disabled = false; d.textContent = dy; return; }
    if (!y.ok || !c.tamam) throw 0;
    il.reset(); yaz(kurum ? 'Randevu isteğiniz bize ulaştı. Görüşme günü için e-postanıza yazacağız.' : 'Mesajınız bize ulaştı. Cevabı e-postanıza göndereceğiz.');
  } catch (h) {
    yaz('Mesajınız e-postayla gönderilemedi. Yazdıklarınız duruyor, WhatsApp’tan tek dokunuşla gönderebilirsiniz.', waMesaj);
  }
  d.disabled = false; d.textContent = dy;
};
}

// site klasörden çift tıklanarak açılınca kısa adresler index.html'e gider
if (location.protocol === 'file:') document.querySelectorAll('a[href]').forEach(a => { if (a.protocol === 'file:' && a.pathname.endsWith('/')) a.pathname += 'index.html'; });
