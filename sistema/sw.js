/* Lima Tech · Sistema: só para o navegador permitir instalar como aplicativo. Não guarda nada. */
self.addEventListener("install",()=>self.skipWaiting());self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));self.addEventListener("fetch",()=>{});
