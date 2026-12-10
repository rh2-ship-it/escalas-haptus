/* Escalas Haptus · service worker: funciona sem internet e atualiza sozinho */
var VERSAO = '20261210162419', CACHE = 'escalas-' + VERSAO, EXTRA = 'escalas-extra';
var SHELL = ['./', './index.html', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png', './icons/icon-maskable-512.png', './icons/apple-touch-icon.png', './icons/favicon-32.png', './icons/favicon.svg'];
self.addEventListener('install', function(e){
  e.waitUntil(caches.open(CACHE).then(function(c){ return c.addAll(SHELL.map(function(u){ return new Request(u, {cache: 'reload'}); })); }).then(function(){ return self.skipWaiting(); }));
});
self.addEventListener('activate', function(e){
  e.waitUntil(caches.keys().then(function(ks){ return Promise.all(ks.filter(function(k){ return k.indexOf('escalas-') === 0 && k !== CACHE && k !== EXTRA; }).map(function(k){ return caches.delete(k); })); }).then(function(){ return self.clients.claim(); }));
});
self.addEventListener('message', function(e){
  if(e.data && e.data.tipo === 'versao' && e.source) e.source.postMessage({tipo: 'versao', versao: VERSAO});
});
function guarda(nome, req, res){ if(res && res.ok) { var copia = res.clone(); caches.open(nome).then(function(c){ c.put(req, copia); }); } return res; }
self.addEventListener('fetch', function(e){
  var req = e.request; if(req.method !== 'GET') return;
  var url = new URL(req.url);
  /* página: rede primeiro (sempre a versão mais nova); sem internet, a última guardada.
     index.html e analise.html (envio do relatório), empresa.html (análise que vem no link) e ferramentas.html (calculadora antiga) ficam guardadas separadas */
  if(req.mode === 'navigate'){
    var pag = /\/empresa(\.html)?$/.test(url.pathname) ? './empresa.html' : /\/analise(\.html)?$/.test(url.pathname) ? './analise.html' : /\/ferramentas(\.html)?$/.test(url.pathname) ? './ferramentas.html' : './index.html';
    e.respondWith(fetch(req).then(function(res){ if(res.ok && url.origin === location.origin) guarda(CACHE, pag, res); return res; })
      .catch(function(){ return caches.match(pag, {ignoreSearch: true}).then(function(r){ return r || caches.match('./index.html', {ignoreSearch: true}); }); }));
    return;
  }
  /* fontes do Google: guardadas na primeira vez */
  if(url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com'){
    e.respondWith(caches.match(req).then(function(r){ return r || fetch(req).then(function(res){ return guarda(EXTRA, req, res); }); }));
    return;
  }
  /* arquivos do app: cache, atualizando por trás */
  if(url.origin === location.origin){
    e.respondWith(caches.match(req, {ignoreSearch: true}).then(function(r){
      var rede = fetch(req).then(function(res){ return guarda(CACHE, req, res); }).catch(function(){ return r; });
      return r || rede;
    }));
  }
});
