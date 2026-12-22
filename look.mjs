import {chromium} from 'playwright'
const browser=await chromium.launch({channel:'chrome'}),page=await browser.newPage()
page.on('pageerror',e=>console.log(e.message))
for(let [width,height] of [[1440,1000],[390,844],[320,700],[768,900]]){
await page.setViewportSize({width,height})
await page.goto('http://localhost:4179/')
await page.waitForSelector('.eyt')
await page.mouse.move(width*.49,300)
await page.waitForTimeout(920)
console.log(width,await page.evaluate(()=>[document.body.scrollWidth,document.querySelectorAll('#directory .card').length,document.querySelector('.eyt-eye').parentElement.getAttribute('transform')]))
await page.screenshot({path:'../home'+width+'.png'})
}
await browser.close()
