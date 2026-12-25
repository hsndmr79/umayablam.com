// Paket seçimi: her şey velinin cihazında hesaplanır, "Al" deyince WhatsApp mesajına yazılır.
{
const D = JSON.parse(document.getElementById('veri').textContent), f = document.getElementById('siparis');
const $ = s => f.querySelector(s), $$ = s => [...f.querySelectorAll(s)];
const tl = n => { const [t, k] = n.toFixed(2).split('.'); return t.replace(/\B(?=(\d{3})+$)/g, '.') + (k === '00' ? '' : ',' + k) + ' TL'; };
// D.kdv 0 ise tutarlar KDV dahildir, değilse KDV üstüne eklenir. Büyük yazan hep KDV dahil toplamdır.
const kdvli = n => Math.round(n * (100 + D.kdv)) / 100;
const kdvNot = n => D.kdv ? `${tl(n)} + KDV` : 'KDV dahil';
const ek = (ad, sinif, yazi) => { const e = document.createElement(ad); if (sinif) e.className = sinif; if (yazi != null) e.textContent = yazi; return e; };
const S = { sinif: 0, paket: '', ders: [], bizden: '', sure: 'yil' };
const soru = new URLSearchParams(location.search), istek = soru.get('paket');
if (D.paket.some(p => p.id === istek)) S.paket = istek;
const okul = s => s < 5 ? `ilkokul ${s}` : s < 9 ? `ortaokul ${s - 4}` : `lise ${s - 8}`;

const paketler = () => D.paket.filter(p => S.sinif >= p.sinif[0] && S.sinif <= p.sinif[1]);
const paket = () => paketler().find(p => p.id === S.paket);
const dersler = () => D.ders[S.sinif] || [];
const adi = k => { const d = dersler().find(d => d[0] === k); return d[1] + (k.startsWith('secmeli-') ? ' (seçmeli)' : ''); };
const kac = () => (paket() || {}).al || 0;   // ücreti ödenen ders sayısı; bizden olan ders ayrıca seçilir
const tutar = () => paket()[S.sure];

function secenek(tur, ad, deger, secili) {
  const l = ek('label', 'sc'), i = ek('input'); i.type = tur; i.name = ad; i.value = deger; i.checked = secili;
  l.append(i); return l;
}
function paketCiz() {
  $('#paketler-sec').replaceChildren(...paketler().map(p => {
    const l = secenek('radio', 'paket', p.id, p.id === S.paket), y = ek('span', 'sc-y');
    y.append(ek('b', '', p.ad), ek('small', '', p.al ? `Toplam ${p.al + 1} ders açılır` : `${S.sinif}. sınıfın ${dersler().length} dersi açılır`));
    const u = ek('span', 'sc-f'); u.append(ek('b', '', `Ayda ${tl(kdvli(p.ay))}`), ek('small', '', kdvNot(p.ay)), ek('small', '', `ya da yılda ${tl(kdvli(p.yil))}`), ek('small', '', kdvNot(p.yil)));
    l.append(y, u); return l;
  }));
}
function dersCiz() {
  const n = kac(); $('#adim-ders').hidden = !n; if (!n) return;
  const kutu = d => { const l = secenek('checkbox', 'ders', d[0], S.ders.includes(d[0])); l.append(ek('span', '', d[1])); return l; };
  $('#ders-ana').replaceChildren(...dersler().filter(d => !d[2]).map(kutu));
  const sec = dersler().filter(d => d[2]); $('#ders-sec').replaceChildren(...sec.map(kutu)); $('#secmeliler').hidden = !sec.length;
}
function yenile() {
  const p = paket(), n = kac();
  $('#devam').hidden = !S.sinif;
  if (n) {
    const dolu = S.ders.length >= n;
    $$('[name=ders]').forEach(i => { i.checked = S.ders.includes(i.value); i.disabled = dolu && !i.checked; });
    $('#sayac').textContent = dolu ? `${n} dersi seçtiniz. Değiştirmek için ${n > 1 ? 'birinin' : 'dersin'} işaretini kaldırın.` : `Alacağınız ${n} dersi seçin${S.ders.length ? `, ${n - S.ders.length} ders kaldı` : ''}.`;
    if (S.ders.includes(S.bizden)) S.bizden = '';
    const sec = k => { const o = ek('option', '', k ? adi(k) : 'Seçin'); o.value = k; o.selected = k === S.bizden; return o; };
    $('#bizden').replaceChildren(...['', ...dersler().map(d => d[0]).filter(k => !S.ders.includes(k))].map(sec));
  }
  if (p) { for (const s of ['ay', 'yil']) { $('#f-' + s).textContent = tl(kdvli(p[s])); $('#k-' + s).textContent = kdvNot(p[s]); } }
  if (p) $('#kars').textContent = `12 ay kullanırsınız, tek tek alsanız ${tl(kdvli(p.ay * 12))}`;
  // özet
  const satir = (a, b) => { const d = ek('div'); d.append(ek('dt', '', a)); const v = ek('dd'); v.append(...(Array.isArray(b) ? b : [b])); d.append(v); return d; };
  const L = [satir('Sınıf', S.sinif ? `${S.sinif}. sınıf (${okul(S.sinif)})` : 'Seçilmedi'), satir('Paket', p ? p.ad : 'Seçilmedi')];
  if (p) {
    const u = ek('ul');
    if (n) { u.append(...S.ders.map(k => ek('li', '', adi(k)))); if (S.ders.length < n) u.append(ek('li', 'bos', `${n - S.ders.length} ders ${S.ders.length ? 'daha ' : ''}seçin`));
      const li = ek('li', S.bizden ? '' : 'bos', S.bizden ? adi(S.bizden) : 'Bizden olan dersi seçin'); if (S.bizden) li.append(' ', ek('b', 'hd', 'bizden')); u.append(li); }
    else {
      u.append(ek('li', '', dersler().filter(d => !d[2]).map(d => d[1]).join(', ')));
      const sec = dersler().filter(d => d[2]);
      if (sec.length) { const li = ek('li'), a = ek('details'), v = ek('ul'); v.append(ek('li', '', sec.map(d => d[1]).join(', '))); a.append(ek('summary', '', `ve ${sec.length} seçmeli ders`), v); li.append(a); u.append(li); }
    }
    L.push(satir(`Açılacak dersler (${n ? n + 1 : dersler().length})`, [u]), satir('Süre', S.sure === 'yil' ? '12 ay' : '1 ay'));
  }
  $('#ozet').replaceChildren(...L);
  $('#toplam').textContent = p ? tl(kdvli(tutar())) : '';
  $('#toplam-kdv').textContent = !p ? '' : D.kdv ? `Ara tutar ${tl(tutar())}, KDV (%${D.kdv}) ${tl(kdvli(tutar()) - tutar())}` : 'KDV dahil';
  $('#toplam-alt').textContent = !p ? 'Sınıfı ve paketi seçince tutar burada yazar.' : S.sure === 'yil' ? `12 ay için bir kez ödenir. 12 ay tek tek alsanız ${tl(kdvli(p.ay * 12))} tutardı.` : '1 ay için ödenir.';
  $('#uyari').hidden = true;
}
f.addEventListener('change', e => {
  const i = e.target;
  if (i.name === 'sinif') {
    S.sinif = +i.value; S.ders = []; S.bizden = '';
    if (S.paket && !paket()) S.paket = 'hepsi';
    paketCiz(); dersCiz();
  } else if (i.name === 'paket') { S.paket = i.value; S.ders = S.ders.slice(0, kac()); dersCiz(); }
  else if (i.name === 'ders') S.ders = i.checked ? [...S.ders, i.value] : S.ders.filter(k => k !== i.value);
  else if (i.name === 'bizden') S.bizden = i.value;
  else if (i.name === 'sure') S.sure = i.value;
  else return;
  yenile();
});

// üyelik sistemi açıksa (ayar.js) yalnız üyeler sipariş verir: seçim oraya taşınır, sipariş ve WhatsApp mesajı orada oluşur.
// Adrese kişisel bilgi yazılmaz.
const uyelik = AYAR.uyelikAdresi.replace(/\/+$/, '');
$('#veli-kutu').hidden = $('#wa-not').hidden = !!uyelik;
$('#uye-not').hidden = !uyelik;
const uyeAdresi = p => `${uyelik}/siparis#` + [`sinif=${S.sinif}`, `paket=${p.id === 'hepsi' && S.sinif < 5 ? 'ilkokul' : p.id}`,
  ...(p.al ? [`dersler=${S.ders.join(',')}`, `bizden=${S.bizden}`] : []), `sure=${S.sure}`].join('&');

// uyarı yazarken kapanır. change olayında kapansaydı düğme basış anında kayar, ilk dokunuş boşa giderdi
f.addEventListener('input', () => { $('#uyari').hidden = true; });

let no = '', eski = '';
function numara(icerik) {
  if (icerik !== eski) {
    const t = new Date(), iki = x => String(x).padStart(2, '0'), H = 'ABCDEFGHJKLMNPRSTUVYZ23456789';
    no = `UA-${iki(t.getFullYear() % 100)}${iki(t.getMonth() + 1)}${iki(t.getDate())}-` + [...crypto.getRandomValues(new Uint8Array(4))].map(x => H[x % H.length]).join('');
    eski = icerik;
  }
  return no;
}
f.addEventListener('submit', e => {
  e.preventDefault();
  const p = paket(), n = kac(), ad = $('#ad').value.trim();
  const eksik = !S.sinif ? ['Önce çocuğunuzun sınıfını seçin.', '[name=sinif]'] : !p ? ['Bir paket seçin.', '[name=paket]'] :
    S.ders.length < n ? [`${n - S.ders.length} ders ${S.ders.length ? 'daha ' : ''}seçin.`, '[name=ders]:not(:checked)'] : n && !S.bizden ? ['Bizden olan dersi de seçin.', '#bizden'] : uyelik ? 0 : !ad ? ['Adınızı ve soyadınızı yazın.', '#ad'] :
    !$('#kvkk').checked ? ['KVKK aydınlatma metnini okuduğunuzu işaretleyin.', '#kvkk'] : 0;
  if (eksik) { $('#uyari').textContent = eksik[0]; $('#uyari').hidden = false; $(eksik[1]).focus(); return; }
  $('#uyari').hidden = true;
  if (uyelik) { location.href = uyeAdresi(p); return; }
  const govde = [`Veli: ${ad}`, `Sınıf: ${S.sinif}. sınıf`, `Paket: ${p.ad}`,
    ...(n ? [`Açılacak dersler (${n + 1}):`, ...S.ders.map(k => `- ${adi(k)}`), `- ${adi(S.bizden)} (bizden)`] : [`Açılacak dersler: ${S.sinif}. sınıfın bütün dersleri (${dersler().length} ders)`]),
    `Süre: ${S.sure === 'yil' ? 'Yıllık, 12 ay' : 'Aylık, 1 ay'}`, D.kdv ? `Ara tutar: ${tl(tutar())}\nKDV (%${D.kdv}): ${tl(kdvli(tutar()) - tutar())}\nÖdenecek toplam: ${tl(kdvli(tutar()))}` : `Tutar: ${tl(tutar())} (KDV dahil)`].join('\n');
  const adres = `https://wa.me/${AYAR.whatsapp}?text=` + encodeURIComponent(`Merhaba, bu paketi almak istiyorum.\n\nSipariş no: ${numara(govde)}\n${govde}\n\nÖdeme bilgisini bekliyorum. KVKK aydınlatma metnini okudum.`);
  $('#no').textContent = no; $('#ac').href = adres; $('#bitti').hidden = false;
  if (!window.open(adres, '_blank')) location.href = adres;
});
const ilkSinif = $(`[name=sinif][value="${+soru.get('sinif')}"]`);
if (ilkSinif) { ilkSinif.checked = true; ilkSinif.dispatchEvent(new Event('change', { bubbles: true })); } else yenile();
}
