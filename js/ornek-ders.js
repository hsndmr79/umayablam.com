// Ana sayfadaki kısa örnek ders. Site için yazıldı, asıl ders dosyalarından alınmadı.
{
const $ = s => document.querySelector(s);
const y = (x, ty, s, b = 44, r = '#fff') => `<text x="${x}" y="${ty}" font-size="${b}" style="fill:${r}">${s}</text>`;
const c = (d, r = '#fff', w = 5, ek = '') => `<path d="${d}" fill="none" stroke="${r}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${ek}/>`;
const SARI = '#ffe86b', MAVI = '#a9ebff', TUR = '#ffc98c';
const yaz = (...s) => s.map((t, i) => y(400, 215 + (i - (s.length - 1) / 2) * 78, t, 60, SARI)).join('');

// ilkokul
const pasta = (x, d) => `<circle cx="${x}" cy="165" r="118" fill="none" stroke="#fff" stroke-width="5"/><path d="${d}" fill="${TUR}" stroke="#fff" stroke-width="5" stroke-linejoin="round"/>`;
const pastalar = pasta(220, 'M220 47a118 118 0 0 1 0 236z') + pasta(580, 'M580 165V47a118 118 0 0 1 118 118z') + c('M462 165h236M580 47v236', '#fff', 5, 'stroke-dasharray="2 13"') + y(220, 355, 'yarım', 48, SARI) + y(580, 355, 'çeyrek', 48);
const bardak = (x, h) => `<path d="M${x - 70} ${290 - h}h140V290h-140z" fill="${MAVI}"/>` + c(`M${x - 74} 50V290h148V50`);
const bardaklar = bardak(220, 120) + bardak(580, 60) + y(220, 355, 'yarım', 48, SARI) + y(580, 355, 'çeyrek', 48);
const ip = (ty, w, t, r) => `<rect x="90" y="${ty}" width="${w}" height="46" rx="10" fill="${r}"/>` + (t ? y(90 + w + 96, ty + 38, t, 42, r) : '');
const ipler = ip(50, 620, '', '#fff') + ip(165, 310, 'yarım', SARI) + ip(280, 155, 'çeyrek', TUR);

// ortaokul
const TX = v => 400 + v * 42;
const derece = (() => { const Y = v => 150 - v * 20; let s = c('M400 30V340', '#fff', 6);
  [3, 0, -3, -7].forEach(v => s += c(`M378 ${Y(v)}h44`)); 
  return s + y(330, Y(0) + 13, '0', 38) + y(312, Y(-3) + 14, '−3', 46, SARI) + y(312, Y(-7) + 16, '−7', 46, MAVI) + y(560, Y(-3) + 14, 'daha ılık', 38, SARI) + y(560, Y(-7) + 14, 'daha soğuk', 38, MAVI); })();
const kat = (ty, a, b, r) => `<rect x="230" y="${ty}" width="300" height="74" rx="8" fill="none" stroke="${r}" stroke-width="5"/>` + y(380, ty + 53, a, 46, r) + (b ? y(672, ty + 49, b, 32, r) : '');
const asansor = kat(30, 'giriş 0', '', '#fff') + kat(150, '−3', 'daha yukarıda', SARI) + kat(290, '−7', '', MAVI) + c('M380 232v12M380 254v12', '#fff', 6) + c('M165 340V60m-22 28 22-28 22 28', SARI, 6);
const dogru = c('M50 210H750m-24-20 24 20-24 20') + [-7, -6, -5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5, 6, 7].map(v => c(`M${TX(v)} 196v28`, '#fff', 4)).join('') + y(TX(-7), 290, '−7', 48, MAVI) + y(TX(-3), 290, '−3', 48, SARI) + y(TX(0), 282, '0', 38) + c(`M${TX(-7)} 160C${TX(-6)} 90 ${TX(-4)} 90 ${TX(-3)} 158m-26-14 26 14 8-28`, SARI) + y(400, 60, 'sağa gittikçe büyür', 38);

// lise
const egri = (() => { let d = ''; for (let x = -2.6; x <= 2.61; x += .1) d += (d ? 'L' : 'M') + (400 + x * 90).toFixed(1) + ' ' + (320 - x * x * 40).toFixed(1); return d; })();
const parabol = c('M90 320H710M400 320V110', '#ffffff88', 3) + c(egri, MAVI, 6) + c('M250 320H550', SARI, 8) + c('M445 330L545 250', TUR, 6) + `<circle cx="400" cy="320" r="11" fill="${SARI}"/><circle cx="490" cy="280" r="10" fill="${TUR}"/>` + y(400, 385, 'eğim 0', 40, SARI) + y(650, 272, 'eğim 2', 36, TUR) + y(400, 80, 'y = x²', 44);
const top = c('M130 350C270 -30 530 -30 670 350', '#ffffff99', 5, 'stroke-dasharray="3 15"') + `<circle cx="400" cy="65" r="24" fill="${SARI}"/><circle cx="185" cy="225" r="18" fill="#fff"/><circle cx="615" cy="225" r="18" fill="#fff"/>` + c('M185 195V135m-16 18 16-18 16 18M615 255V315m-16-18 16 18 16-18', TUR, 6) + y(400, 150, 'hız 0', 48, SARI) + y(400, 300, 'çıkıyor, duruyor, iniyor', 28);
const tablo = c('M210 60V330M90 195H730', '#ffffff99', 4) + y(145, 145, 'x', 48) + y(145, 285, '2x', 48) + [-2, -1, 0, 1, 2].map((v, i) => y(285 + i * 100, 145, String(v).replace('-', '−'), 46, v ? '#fff' : SARI) + y(285 + i * 100, 285, String(v * 2).replace('-', '−'), 46, v ? '#fff' : SARI)).join('');

const DERS = {
  ilkokul: { yas: 1, oda: '', w: [16.2, 16.2], mb: '275px', soru: yaz('Yarım mı büyük,', 'çeyrek mi?'), sik: ['Yarım', 'Çeyrek'], dogru: 0,
    bilge: 'Çeyrek dörtle ilgili, yarım ikiyle. Dört daha büyük, demek ki çeyrek daha büyük!',
    evet: ['Evet! Yarımın içine iki tane çeyrek sığar. Bilge, dört kişiye bölünen pastada dilim küçülür.', pastalar],
    ornek: [['İki pasta aynı boyda. Birini iki kişiye, ötekini dört kişiye böldüm. Hangi dilim daha büyük?', pastalar], ['Bir de suyla bakalım. Bardaklar aynı. Hangisinde daha çok su var?', bardaklar], ['Bir ipi ortadan kestim, yarım oldu. Yarımı bir daha kestim, çeyrek oldu. Hangisi uzun?', ipler]] },
  ortaokul: { yas: 5, oda: '-ortaokul', w: [17.2, 17.2], mb: '300px', soru: yaz('−3 mü büyük,', '−7 mi?'), sik: ['−3', '−7'], dogru: 0,
    bilge: '7, 3’ten büyük. O zaman −7 de −3’ten büyük olmalı.',
    evet: ['Doğru, −3 daha büyük. Bilge, sıfırın altında sayılar sıfırdan uzaklaştıkça küçülür.', dogru],
    ornek: [['Termometreye bak. −3 derece mi daha ılık, −7 derece mi?', derece], ['Asansörle düşün. Eksi 3. kat mı daha yukarıda, eksi 7. kat mı?', asansor], ['Sayı doğrusunda sağa gittikçe sayılar büyür. Hangisi daha sağda?', dogru]] },
  lise: { yas: 9, oda: '-lise', w: [17.4, 17.4], mb: '318px', soru: yaz('y = x² eğrisinin', 'eğimi nerede sıfır?'), sik: ['x = 0', 'x = 1', 'Hiçbir yerde'], dogru: 0,
    bilge: 'Eğri her yerde kıvrılıyor. Bence eğim hiçbir yerde sıfır olmaz.',
    evet: ['Evet, x = 0. Türev 2x olduğu için yalnız orada sıfırlanır. Teğet de o noktada yatay durur.', parabol],
    ornek: [['Teğetlere bak. x = 1’de çizgi yukarı çıkıyor. Hangi noktada yatay duruyor?', parabol], ['Havaya atılan topu düşün. En tepede bir an hızı sıfırdır. Eğrinin döndüğü yerde de eğim böyle olur.', top], ['Bir de türevle bakalım: y′ = 2x. Tabloda 2x hangi x için sıfır?', tablo]] }
};
const snf = $('.sinif'), balon = $('.balon'), tahta = $('.tahta'), tus = $('.tuslar');
let d, n;
const soyle = (kim, soz, resim) => {
  balon.className = 'balon ' + (kim === 'Bilge' ? 'bil' : 'um');
  balon.innerHTML = `<b>${kim}</b>${soz}`;
  $('#umay').classList.toggle('sus', kim === 'Bilge'); $('#bilge').classList.toggle('sus', kim !== 'Bilge');
  tahta.innerHTML = `<svg viewBox="0 0 800 400" aria-hidden="true">${resim}</svg>`;
};
const ornekVer = bas => { const [s, r] = d.ornek[n++ % 3]; soyle('Umay', bas + s, r); };
const kur = ad => {
  d = DERS[ad]; n = 0;
  snf.style.cssText = ['oda', 'duvar', 'tahta'].map(a => `--${a}:url(${new URL(`img/${a}${d.oda}.webp`, document.baseURI)})`).join(';') + ';--mb:' + d.mb;
  ['umay', 'bilge'].forEach((k, i) => { const e = $('#' + k); e.src = `img/${k}-${d.yas}-k.webp`; e.style.width = d.w[i] + '%'; });
  tus.innerHTML = '<button class="parmak">Parmak kaldır</button>' + d.sik.map((s, i) => `<button data-i="${i}">${s}</button>`).join('');
  soyle('Bilge', d.bilge, d.soru);
  document.querySelectorAll('.sec button').forEach(b => b.setAttribute('aria-pressed', b.dataset.k === ad));
};
tus.onclick = e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.classList.contains('parmak')) return ornekVer('');
  if (+b.dataset.i === d.dogru) { b.classList.add('dogru'); soyle('Umay', ...d.evet); }
  else { b.classList.add('yanlis'); ornekVer('Olsun, birlikte bakalım. '); }
};
$('.sec').onclick = e => e.target.dataset.k && kur(e.target.dataset.k);
kur('ilkokul');
}
