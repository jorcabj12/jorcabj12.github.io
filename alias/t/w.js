// Sirve el modelo de idioma desde un .txt en base64 (gzip) y carga el worker de Tesseract.
const _fetch = self.fetch.bind(self);
self.fetch = async (u, o) => {
  const s = String(u);
  if (s.endsWith('eng.traineddata')) {
    const r = await _fetch(s.replace('eng.traineddata', 'eng.gz.b64.txt'));
    if (!r.ok) return r;
    const b = atob((await r.text()).trim()), a = new Uint8Array(b.length);
    for (let i = 0; i < b.length; i++) a[i] = b.charCodeAt(i);
    return new Response(a);
  }
  return _fetch(u, o);
};
importScripts('worker.min.js');
