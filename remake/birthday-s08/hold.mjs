import puppeteer from 'puppeteer';
import {createServer} from 'vite';
import {resolve} from 'node:path';
import {writeFileSync} from 'node:fs';
const root=resolve('birthday-s08');
const srv=await createServer({configFile:false,publicDir:resolve('../frames'),server:{host:'127.0.0.1',port:9464,fs:{allow:[resolve('.'),resolve('../frames'),root]}}});
await srv.listen();
const browser=await puppeteer.launch({executablePath:process.env.CHROME||'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true});
try{
 const page=await browser.newPage();
 await page.goto(srv.resolvedUrls.local[0]+'birthday-s08/stage.js');
 const result=await page.evaluate(async()=>{
  const {paint}=await import('/birthday-s08/stage.js');
  const {paint:last}=await import('/birthday-s07/stage.js');
  const canvas=document.createElement('canvas');
  canvas.width=720;canvas.height=1280;
  const c=canvas.getContext('2d',{willReadFrequently:true});
  async function read(f,draw=paint){
    c.clearRect(0,0,720,1280);await draw(c,f,false);
    return new Uint32Array(c.getImageData(0,0,720,1280).data.buffer)
  }
  function diff(a,b){
   let n=0;
   for(let i=0;i<a.length;i++)if(a[i]!==b[i])n++;
   return n;
  }
  const cutDiff=diff(await read(64,last),await read(0)),base=await read(84);
  const holdDiff=[];
  for(let i=85;i<90;i++)holdDiff.push(diff(base,await read(i)));
  return {cutDiff,holdDiff}
 });
 console.log(result);
 writeFileSync(root+'/qa/hold.json',JSON.stringify(result,null,2));
 if(result.cutDiff||result.holdDiff.some(n=>n!==0))throw Error('Inspect seam or final hold')
}finally{await browser.close();await srv.close()}
