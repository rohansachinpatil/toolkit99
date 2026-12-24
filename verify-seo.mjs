import { siteOrigin } from "./origin.mjs";
import {readFileSync as read} from 'node:fs'
import assert from 'node:assert/strict'
import {pages,categoryPages,home,target} from './pages.js'
import handler from './dist/server/index.js'
const base=siteOrigin
const wwwVerification='<meta name="google-site-verification" content="8BDvsmnCSzshOMwC425bnmzAAQHueE0ou_tjtMwVKxM" />'
const get=path=>handler.fetch(new Request(new URL(path,base)),{})
const sitemap=await (await get('/sitemap.xml')).text()
const preview=read('dist/client/og.png')
assert.equal(preview.subarray(1,4).toString(),'PNG')
assert.deepEqual([preview.readUInt32BE(16),preview.readUInt32BE(20)],[1200,630])
const font=read('dist/client/index.html','utf8').match(/<link rel="preload" href="(\/assets\/dm-sans-latin-wght-normal-[^"]+\.woff2)" as="font"[^>]*crossorigin/)
assert(font && read('dist/client'+font[1]).length,'Missing preloaded font')
assert.equal(sitemap.match(/<loc>/g).length,pages.length)
assert((await (await get('/robots.txt')).text()).includes(base+'/sitemap.xml'))
let targets=new Set(),titles=new Set(),descriptions=new Set()
for(let page of pages){
 let res=await get(page.path);assert.equal(res.status,200)
 let html=await res.text()
 assert.equal(html,read('dist/client'+page.path+'index.html','utf8'))
 if(base==='https://www.toolkit99.online'){
  const head=html.match(/<head>([\s\S]*?)<\/head>/)[1]
  assert.equal(head.split(wwwVerification).length-1,page===home?1:0,page.path+' Google verification tag')
 }
 assert(sitemap.includes('<loc>'+base+page.path+'</loc>'))
 assert.equal(html.match(/<h1[ >]/g)?.length,1,page.path)
 assert(html.includes('rel="canonical" href="'+base+page.path+'"'))
 assert(html.includes('property="og:url" content="'+base+page.path+'"'),page.path+' Open Graph URL')
 assert(html.includes('property="og:image" content="'+base+'/og.png"'),page.path+' Open Graph image')
 assert(html.includes('name="twitter:image" content="'+base+'/og.png"'),page.path+' Twitter image')
 assert(html.includes(font[0]),page.path+' font preload')
 assert(!html.includes('name="robots" content="noindex"'),page.path+' accidentally noindex')
 const graph=JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1])['@graph']
 assert.equal(graph[0].url,base+page.path)
 if(page.t){assert.equal(graph[1].itemListElement.at(-1).item,base+page.path);assert(html.includes('<form'))}
 titles.add(html.match(/<title>(.*?)<\/title>/)[1]);descriptions.add(html.match(/name="description" content="([^"]+)"/)[1])
 for(let [,path] of html.matchAll(/<a [^>]*?href="(\/[^"#?]*)/g))targets.add(path)
}
assert.equal(new Set(pages.map(p=>p.path)).size,pages.length,'Duplicate route')
for (const id of ['about','contact','privacy','terms']) assert(targets.has('/'+id+'/'),'Missing trust page '+id)
assert.equal(pages.length,titles.size);assert.equal(pages.length,descriptions.size)
for(let p of targets)assert(pages.some(o=>o.path===p),'Missing '+p)
for(let p of pages)assert(targets.has(p.path),'Orphan '+p.path)
assert.equal((await get('/missing-page/')).status,404)
assert.equal((await get('/merge-pdf')).status,301)
const ads=await get('/ads.txt')
assert.equal(ads.status,process.env.ADSENSE_PUBLISHER_ID?200:404)
if(process.env.ADSENSE_PUBLISHER_ID) assert.equal((await ads.text()).trim(),'google.com, '+process.env.ADSENSE_PUBLISHER_ID.slice(3)+', DIRECT, f08c47fec0942fa0')
assert(!(await (await get('/missing-page/')).text()).includes('adsbygoogle.js'),'No ads on 404')
console.log('Verified',pages.length,'pages, titles, descriptions, structured data, canonical tags, sitemap, links, status codes and ads.txt state.')

