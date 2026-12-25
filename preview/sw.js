self.addEventListener('install',()=>self.skipWaiting());self.addEventListener('activate',e=>e.waitUntil(clients.claim()))
self.addEventListener('fetch',e=>{const u=new URL(e.request.url),root=new URL('./',self.location).pathname
 if(u.origin!==location.origin||!u.pathname.startsWith(root))return
 let rel=u.pathname.slice(root.length)
 if(/^video\/.*mp4$/.test(rel))return e.respondWith(fetch(root+'../public/'+rel,{headers:e.request.headers}))
 if(e.request.mode!=='navigate'||/\.(html|pdf|docx)$/.test(rel))return
 e.respondWith((async()=>{const get=async p=>{const r=await fetch(root+p);return r.ok?r:null}
  const r=(await get((rel.replace(/\/?$/,rel?'/':''))+'index.html'))||(await get('404.html'))
  return new Response(await r.text(),{status:200,headers:{'content-type':'text/html; charset=utf-8'}})})())})
