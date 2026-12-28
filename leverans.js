(() => {
  'use strict';
  const byId = id => document.getElementById(id);
  const control = byId('download');
  const wheel = document.querySelector('.wheel');
  let activeDownload;
  let revision = 0;

  function message(title, hint) {
    byId('notice').textContent = title;
    byId('detail').textContent = hint;
    byId('state').hidden = false;
  }

  function unavailable() {
    message('Kontrollera länken', 'Öppna hela länken du fick från Kod&Co. Ta med allt efter tecknet #. Hör av dig om du behöver en ny länk.');
  }

  function clear() {
    if (activeDownload) URL.revokeObjectURL(activeDownload);
    activeDownload = null;
    control.removeAttribute('href');
    control.removeAttribute('download');
    byId('ready').hidden = byId('art').hidden = true;
    byId('icon').removeAttribute('src');
    for (const id of ['name','client','size','guide']) byId(id).textContent = '';
  }

  async function openPackage() {
    const current = ++revision;
    clear();
    const token = location.hash.slice(1);
    if (!/^[a-zA-Z0-9_-]{21}[AQgw]$/.test(token)) return unavailable();
    if (!window.crypto?.subtle) {
      message('Öppna länken i en webbläsare', 'Använd en ny version av Safari, Chrome, Firefox eller Edge för att hämta filen.');
      return;
    }
    message('Öppnar leveransen…', '');
    try {
      // Only a digest of the capability is sent to the server.
      const bytes = Uint8Array.from(atob(token.replace(/-/g, '+').replace(/_/g, '/') + '=='), c => c.charCodeAt(0));
      const digest = new Uint8Array(await crypto.subtle.digest('SHA-256', bytes));
      const id = Array.from(digest.subarray(0,16), b => b.toString(16).padStart(2, '0')).join('');
      const res = await fetch('/leverans-' + id + '.bin', {cache:'no-store', credentials:'same-origin', redirect:'error', referrerPolicy:'no-referrer'});
      if (current !== revision) return;
      if (res.status === 404) return unavailable();
      if (!res.ok) throw new Error('HTTP '+res.status);
      const sealed = new Uint8Array(await res.arrayBuffer());
      const key = await crypto.subtle.importKey('raw', bytes, 'AES-GCM', false, ['decrypt']);
      const plain = await crypto.subtle.decrypt({name:'AES-GCM',iv:sealed.subarray(0,12)}, key, sealed.subarray(12));
      if (current !== revision) return;
      const length = new DataView(plain).getUint32(0);
      const meta = JSON.parse(new TextDecoder().decode(new Uint8Array(plain,4,length)));
      const archive = new Uint8Array(plain,4+length);
      if (!/^[^/\\]+\.zip$/i.test(meta.filename) || archive[0] !== 80 || archive[1] !== 75) throw new Error();
      byId('guide').textContent = meta.start;
      byId('client').textContent = meta.client;
      byId('size').textContent = Math.round(archive.length / 1000) + ' kB';
      byId('icon').src = 'data:image/svg+xml;base64,' + meta.icon;
      for (const word of meta.title.split(' ')) {
        const part = document.createElement('span');
        part.textContent = word;
        if (byId('name').childElementCount) byId('name').append(' ');
        byId('name').append(part);
      }
      activeDownload = URL.createObjectURL(new Blob([archive], {type:'application/zip'}));
      control.href = activeDownload;
      control.download = meta.filename;
      byId('state').hidden = true;
      byId('ready').hidden = byId('art').hidden = false;
    } catch (error) {
      if (current !== revision) return;
      console.warn('Leverans', error.name, /^HTTP [0-9]{3}$/.test(error.message) ? error.message : '');
      clear();
      message('Det gick inte att öppna filen', 'Prova att ladda om sidan med hela länken. Kontakta oss om det fortfarande inte fungerar.');
    }
  }

  const tilt = matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
  document.addEventListener('pointermove', e => {
    if (!tilt.matches || !activeDownload) return;
    wheel.style.setProperty('--x', (10 - 10 * e.clientY / innerHeight) + 'deg');
    wheel.style.setProperty('--y', (-17 + 10 * e.clientX / innerWidth) + 'deg');
  }, {passive:true});
  window.addEventListener('hashchange', openPackage);
  openPackage();
})();
