import puppeteer from 'puppeteer';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {existsSync} from 'node:fs';
import assert from 'node:assert/strict';
const chrome=process.env.CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const browser=await puppeteer.launch(existsSync(chrome)?{executablePath:chrome,timeout:120000,args:['--disable-gpu'],ignoreDefaultArgs:['--single-process']}:{});
try {
 const p=await browser.newPage(),errors=[];
 p.on('pageerror',err=>errors.push(String(err)));
 await p.setViewport({width:1320,height:910});
 await p.goto(pathToFileURL(resolve('../analysis/index.html')).href);
 await p.waitForSelector('#stops button',{timeout:4000});
 await p.click('#stops button:nth-child(12)');
 await p.waitForFunction(()=>[...document.querySelectorAll('video')].every(v=>v.readyState>=2&&!v.seeking),{timeout:5000});
 await p.screenshot({path:'../analysis/preview.png'});
 await p.click('#play');
 await p.waitForFunction(()=>document.querySelector('#source').currentTime>13,{timeout:3500});
 await p.click('#play');
 let times=await p.evaluate(()=>Array.from(document.querySelectorAll('video'),v=>v.currentTime));
 console.log(times);assert(Math.abs(times[0]-times[1])<.15);
 await p.click('#next');
 const ids=await p.$$eval('option',es=>es.map(e=>e.value));
 assert.equal(ids.length,12);
 for(const id of ids){
    await p.select('#pick',id);
    await p.waitForFunction(id=>document.querySelector('#source').readyState>=2&&document.querySelector('#source').currentSrc.includes(id)&&document.querySelector('#sheet').naturalWidth>0,{timeout:5000},id);
    await p.click('#stops button:last-child');
    await p.waitForFunction(()=>!document.querySelector('#source').seeking,{timeout:5000});
 }
 await p.setViewport({width:375,height:720,isMobile:true});await p.select('#pick','4449894');
 assert(await p.evaluate(()=>document.documentElement.scrollWidth<=375));
 assert.deepEqual(errors,[]);
 console.log('12/12 OK');
}finally{await browser.close()}
