// umayablam.com'u telefonun, tabletin ya da bilgisayarın ekranına koyma. Cihazı tanır, eklenene kadar her girişte hatırlatır.
// Kapatınca o girişte yerine küçük "Ekrana koy" düğmesi kalır. Eklenince ya da "Ekledim" denince hatırlatma durur.
// Örnek ders ekrandayken ikisi de gizlenir; ödeme, kayıt ve iletişim sayfalarında pencere kendiliğinden açılmaz.
// Tarayıcılar, kullanıcı dokunmadan eklemeye izin vermez: destekleyende tek düğme, öbürlerinde resimli adımlar çıkar.
(() => {
  'use strict';
  const KOK = new URL('..', document.currentScript.src).href, EKLENDI = 'umayAblamEkranda', KAPANDI = 'umayAblamEkranKapali';
  const ua = navigator.userAgent, mac = /Macintosh/.test(ua), ios = /iPhone|iPad|iPod/.test(ua) || (mac && navigator.maxTouchPoints > 1), android = /Android/i.test(ua);
  const icinde = /Instagram|FBAN|FBAV|FB_IAB|musical_ly|Bytedance|TikTok|Snapchat|Line\/|; wv\)/i.test(ua);
  const tablet = (ios && !/iPhone|iPod/.test(ua)) || (android && !/Mobile/.test(ua));
  const cihaz = tablet ? 'tabletinizin' : ios || android ? 'telefonunuzun' : 'bilgisayarınızın';
  const ekli = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  const oku = (d, k) => { try { return !!window[d].getItem(k); } catch { return false; } }, yaz = (d, k) => { try { window[d].setItem(k, '1'); } catch { /* depolama kapalı */ } };
  const eklendiMi = () => ekli() || oku('localStorage', EKLENDI);

  const cizim = ic => `<svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ic}</svg>`;
  const R = {
    paylas: cizim('<path d="M12 15V3M8 6.5 12 3l4 3.5M7 10H5v11h14V10h-2"/>'),
    arti: cizim('<rect x="3.5" y="3.5" width="17" height="17" rx="4"/><path d="M12 8v8M8 12h8"/>'),
    nokta: cizim('<path d="M12 5h.01M12 12h.01M12 19h.01" stroke-width="4"/>'),
    yukle: cizim('<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M12 7v6M9.5 10.8 12 13.3l2.5-2.5M8 21h8"/>'),
    tamam: cizim('<path d="M5 12.5 10 17.5 19.5 7"/>'),
    ac: cizim('<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>')
  };
  const bitis = [R.tamam, `<b>Ekle</b>'ye dokunun. Umay Ablam'ın simgesi ekranınıza gelir.`];
  const adimlar = () => icinde ? [[R.nokta, 'Köşedeki <b>üç noktaya</b> dokunun.'], [R.ac, `<b>Tarayıcıda aç</b>'ı seçin. Sayfa ${ios ? "Safari'de" : "Chrome'da"} açılır.`], [R.tamam, 'Orada bu düğmeye yeniden dokunun.']]
    : ios ? [[R.paylas, 'Bu işarete, yani <b>Paylaş</b> düğmesine dokunun. Göremezseniz önce üç noktaya dokunun.'], [R.arti, 'Açılan listeyi kaydırın, <b>Ana Ekrana Ekle</b>\'yi seçin.'], bitis]
    : android ? [[R.nokta, 'Tarayıcının köşesindeki <b>menüye</b> (üç nokta ya da üç çizgi) dokunun.'], [R.arti, '<b>Ana ekrana ekle</b>\'yi seçin.'], bitis]
    : mac && /Safari/.test(ua) && !/Chrome|Edg/.test(ua) ? [[R.nokta, "Ekranın en üstünde <b>Dosya</b>'ya tıklayın."], [R.arti, "<b>Dock'a Ekle</b>'yi seçin."], [R.tamam, "<b>Ekle</b>'ye tıklayın. Umay Ablam'ın simgesi altta durur."]]
    : /Firefox/.test(ua) ? [[R.ac, 'Bu sayfayı <b>Chrome</b> ya da <b>Edge</b> ile açın.'], [R.tamam, 'Orada bu düğmeye yeniden tıklayın.']]
    : [[R.yukle, 'Yukarıda, site adresinin yazdığı satırın sağındaki <b>bu işarete</b> tıklayın.'], [R.tamam, "<b>Yükle</b>'ye tıklayın. Umay Ablam'ın simgesi bilgisayarınıza gelir."]];

  let istem = null, pencere = null, hap = null;
  const bitir = () => { yaz('localStorage', EKLENDI); [pencere, hap].forEach(x => x && x.remove()); pencere = hap = null; };
  const kapat = odak => {
    if (!pencere) return;
    pencere.remove(); pencere = null; try { sessionStorage.setItem(KAPANDI, Date.now()); } catch { /* depolama kapalı */ } hapKoy(); if (odak) hap.focus();
  };
  const hapKoy = () => {
    if (hap || eklendiMi()) return;
    hap = document.createElement('button'); hap.type = 'button'; hap.className = 'kisa-hap'; hap.innerHTML = R.yukle + 'Ekrana koy';
    hap.onclick = () => ac(true); document.body.append(hap);
  };
  const ac = odak => {
    if (hap) { hap.remove(); hap = null; } if (pencere) return;
    pencere = document.createElement('section'); pencere.className = 'kisa-pencere'; pencere.tabIndex = -1; pencere.setAttribute('aria-label', "Umay Ablam'ı ekranınıza koyun");
    doldur(pencere); document.body.append(pencere); if (odak) pencere.focus();
  };
  const neIse = `<div class="kisa-ust"><div class="kisa-ekran" aria-hidden="true"><i></i><i></i><i></i><i></i><img src="${KOK}img/simge-192.png" alt=""><i></i></div>
    <div><h2>Umay Ablam ${cihaz} ekranında dursun</h2><p>Simgesine dokununca site hemen açılır. Adresi yeniden aramazsınız.</p></div></div>`;
  const adimYaz = () => `<ol class="kisa-adim">${adimlar().map(([r, y]) => `<li>${r}<span>${y}</span></li>`).join('')}</ol>`;
  const doldur = kutu => {
    const tek = !!istem;
    kutu.innerHTML = neIse + (tek ? '' : adimYaz()) + `<div class="kisa-dugmeler">${tek ? '<button type="button" class="dugme" data-ekle>Ekranıma koy</button>' : ''}<button type="button" class="dugme ikinci" data-ekledim>Ekledim</button><button type="button" class="kisa-sonra" data-kapat>Sonra hatırlat</button></div>`;
    const d = a => kutu.querySelector(`[data-${a}]`);
    d('kapat').onclick = () => kapat(true); d('ekledim').onclick = bitir;
    if (tek) d('ekle').onclick = async () => {
      const i = istem; istem = null; i.prompt();
      const {outcome} = await i.userChoice;
      if (outcome === 'accepted') bitir(); else kapat(true);
    };
  };
  addEventListener('beforeinstallprompt', e => { e.preventDefault(); istem = e; if (pencere) doldur(pencere); });
  addEventListener('appinstalled', bitir);
  if (ekli()) yaz('localStorage', EKLENDI);                  // simgeden açılmış: tarayıcıda da hatırlatma

  // örnek ders ekrandayken pencere de düğme de görünmez
  const ders = document.querySelector('.ders');
  if (ders) new IntersectionObserver(g => document.documentElement.classList.toggle('derste', g.at(-1).isIntersecting), {rootMargin: '-25% 0px'}).observe(ders);

  // telefon kapanan sekmeyi geri getirince oturum sürer; bu yüzden kapatma yarım saat geçerlidir
  const yeniKapandi = () => { try { return Date.now() - sessionStorage.getItem(KAPANDI) < 18e5; } catch { return false; } };
  const mesgul = () => document.documentElement.classList.contains('derste') || document.querySelector('.ust nav.ac') || [...document.querySelectorAll('video')].some(v => !v.paused);
  const hatirlat = () => { if (eklendiMi() || pencere) return; if (mesgul()) setTimeout(hatirlat, 3000); else ac(); };
  if (!eklendiMi()) {
    hapKoy();
    if (!yeniKapandi() && !document.querySelector('form')) setTimeout(hatirlat, 3000);
  }
  addEventListener('keydown', e => { if (e.key === 'Escape') kapat(true); });
})();
