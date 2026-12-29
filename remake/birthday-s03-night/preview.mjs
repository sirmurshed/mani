import puppeteer from 'puppeteer';
import {createServer} from 'vite';
import {resolve} from 'node:path';
import {writeFileSync} from 'node:fs';
const root=resolve('birthday-s03-night');
const srv=await createServer({configFile:false,publicDir:resolve('../frames'),server:{host:'127.0.0.1',port:9464,fs:{allow:[resolve('.'),resolve('../frames'),root]}}});
await srv.listen();
const browser=await puppeteer.launch({executablePath:process.env.CHROME||'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true});
try{
 const page=await browser.newPage();
 await page.goto(srv.resolvedUrls.local[0]+'birthday-s03-night/stage.js');
 const bytes=await page.evaluate(async list=>{
   const {paint}=await import('/birthday-s03-night/stage.js');
   const [w,x,y,a,b,columns,...frames]=list;
   const h=Math.round(w*b/a),sheet=document.createElement('canvas'),frame=document.createElement('canvas');
   frame.width=720;frame.height=1280;sheet.width=w*columns;sheet.height=h*Math.ceil(frames.length/columns);
   const g=sheet.getContext('2d'),c=frame.getContext('2d');
   g.imageSmoothingQuality='high';
   for(const [i,f] of frames.entries()){
     await paint(c,f);const u=i%columns*w,v=Math.floor(i/columns)*h;
     g.drawImage(frame,x,y,a,b,u,v,w,h);g.fillStyle='black';g.fillRect(u,v,31,16);g.fillStyle='white';g.font='13px Arial';g.fillText(f,u,v+13)
   }
   return sheet.toDataURL('image/jpeg',.952).split(',')[1]
 },process.argv.slice(2).map(Number));
 writeFileSync(root+'/qa/poses.jpg',Buffer.from(bytes,'base64'));
}finally{await browser.close();await srv.close()}

