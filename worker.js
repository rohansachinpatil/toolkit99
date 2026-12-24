const routes = /* ROUTE_TABLE */ {};
function servePage(req,env,url,path){
 const base=path.replace(/index\.html$/,'')
 const full=base.endsWith('/')?base:base+'/'
 if(routes[full]&&path!==full)return Response.redirect(new URL(full+url.search,url),301)
 const page=routes[path]
 if(page)return new Response(req.method==="HEAD"?null:page,{headers:{"Content-Type":(path.endsWith(".txt")?"text/plain":path.endsWith(".xml")?"application/xml":"text/html")+"; charset=utf-8"}})
 if(path.startsWith('/assets/')||path==='/icon.svg'||path==='/og.png'||path==='/og.svg')return env.ASSETS?.fetch(req)??new Response(null,{status:404})
 return new Response(routes['/404.html']||'Not found',{status:404,headers:{"Content-Type":"text/html; charset=utf-8"}})
}

const lifetime = 600000;
export default {
  async fetch(req, env) {
    const url = new URL(req.url),
      path = url.pathname;
    if(!path.startsWith("/api/")) return servePage(req,env,url,path);
    const fail = (msg, status = 400) => new Response(msg, { status });
    if (req.method !== "POST" || req.headers.get("x-toolkit") !== "file")
      return fail("Invalid request");
    let store = env.BUCKET;
    try {
      const now = Date.now();
      const expired = (
        await store.list({ prefix: "drops/", limit: 250 })
      ).objects
        .filter((o) => now - o.uploaded.getTime() > lifetime)
        .map((o) => o.key);
      if (expired.length) await store.delete(expired);
      if (path === "/api/send") {
        let name = req.headers.get("x-name") || "file";
        if (
          name.length > 900 ||
          Number(req.headers.get("content-length")) > 10485760
        )
          return fail("Choose a file up to 10 MB with a shorter name.");
        const data = await req.arrayBuffer();
        if (data.byteLength > 10485760 || !data.byteLength)
          return fail("Choose a nonempty file up to 10 MB.");
        for (let n = 0; n < 8; n++) {
          let code = String(
            100000 + (crypto.getRandomValues(new Uint32Array(1))[0] % 900000),
          );
          if (
            await store.put("drops/" + code, data, {
              onlyIf: { etagDoesNotMatch: "*" },
              customMetadata: { name },
            })
          )
            return new Response(code);
        }
      } else if (path === "/api/receive") {
        let code = await req.text();
        if (!/^\d{6}$/.test(code)) return fail("Enter a six-digit code.");
        let key = "drops/" + code,
          obj = await store.get(key);
        if (!obj || now - obj.uploaded.getTime() > lifetime)
          return fail("Code unavailable, expired or already used.", 404);
        const claim = "drops/used-" + code + "-" + obj.uploaded.getTime();
        if (
          !(await store.put(claim, "1", { onlyIf: { etagDoesNotMatch: "*" } }))
        )
          return fail("Already received.");
        const data = await obj.arrayBuffer();
        await store.delete(key);
        return new Response(data, {
          headers: {
            "content-type": "application/octet-stream",
            "cache-control": "no-store",
            "x-name": obj.customMetadata.name,
          },
        });
      }
      return fail("Try again later.");
    } catch {
      return fail("Transfer storage unavailable. Try again shortly.", 503);
    }
  },
};

