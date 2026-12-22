import { siteOrigin } from "./origin.mjs";
import {writeFileSync} from 'node:fs'
import {pages,target} from './pages.js'
const origin=siteOrigin
const rows=[target,...pages.filter(p=>p!==target)].map(({path,title,description})=>({path,title,description}))
writeFileSync(process.argv[2]||'Search-Previews.html',`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>toolkit99 search previews</title><style>
*{box-sizing:border-box}body{margin:0;background:#f5f8fa;color:#192029;font:16px/1.5 system-ui,sans-serif}main{max-width:816px;margin:auto;padding:34px 18px}h1{letter-spacing:-.05em;margin:0;font-size:32px}p{color:#536170;margin:5px 0 18px}header{position:sticky;top:0;background:#f5f8fa;padding:12px 0;z-index:1}label{font-size:13px;font-weight:650;display:block}input{display:block;border:1px solid #cdd5dd;padding:10px 14px;font:inherit;font-size:16px;font-weight:400;border-radius:12px;width:100%;margin-top:5px}header div{display:flex;gap:12px}header label{flex:1}article{padding:22px;background:white;border-radius:16px;margin:0 0 12px;overflow-wrap:anywhere;font-family:Arial,sans-serif}a{color:#1a0dab;text-decoration:none;font-size:20px;line-height:1.32;display:block;margin:9px 0 4px}a:hover{text-decoration:underline}article p{font-size:15px;line-height:1.48;margin:0;color:#474b50}small{display:block;color:#606872;font-size:13px}b{color:#0877f9}output{display:block;margin-top:10px;font-size:13px}span{font-size:14px}@media(max-width:580px){header div{display:block}label{margin-bottom:7px}article{padding:16px}h1{font-size:26px}}
</style></head><body><main><h1>toolkit99<b>.</b> Search previews</h1><p>Review the proposed titles and descriptions. Google may show different text. Try a domain below to see how it reads. Links open the private preview.</p>
<header><div><label>Search pages<input id="search" type="search" placeholder="PDF, photo, calculator…"></label><label>Preview domain<input id="domain" placeholder="Your future .in domain"></label></div><output></output></header><section></section></main><script>
const rows=${JSON.stringify(rows).replaceAll('<','\\u003c')},origin=${JSON.stringify(origin)}
const section=document.querySelector('section'),search=document.querySelector('#search'),domain=document.querySelector('#domain')
function render(){section.replaceChildren();const q=search.value.toLowerCase().trim().split(/\\s+/)
for(let item of rows){
 if(!q.every(term=>[item.title,item.path,item.description].join(' ').toLowerCase().includes(term)))continue
 const card=document.createElement('article')
 function add(tag,value){const el=document.createElement(tag);el.textContent=value;card.append(el);return el}
 add('span','toolkit99');add('small',(domain.value.trim()||new URL(origin).hostname)+(item.path==='/'?'':'  ›  '+item.path.slice(1,-1)))
 const a=add('a',item.title);a.href=origin+item.path;a.target='_blank';a.rel='noopener'
 add('p',item.description)
 section.append(card)
}
document.querySelector('output').textContent=section.children.length+' of '+rows.length+' pages'
}
search.oninput=domain.oninput=render;render()
</script></body></html>`)
