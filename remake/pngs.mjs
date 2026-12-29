import fs from 'node:fs';
import puppeteer from 'puppeteer';
const chrome=process.env.CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const browser=await puppeteer.launch(fs.existsSync(chrome)?{executablePath:chrome,timeout:120000,args:['--disable-gpu'],ignoreDefaultArgs:['--single-process']}:{});
try {
 const p=await browser.newPage();
 await p.addScriptTag({content:fs.readFileSync('src/draw-cel.js','utf8').replaceAll('export ','')});
 const img=fs.readFileSync('../frames/art/paper.png').toString('base64');
 await p.evaluate(async bytes=>{
    window.sheet=new Image();sheet.src='data:image/png;base64,'+bytes;await sheet.decode();
    window.c=document.createElement('canvas');c.width=720;c.height=1280;
 },img);
 fs.mkdirSync('../frames/png',{recursive:true});
 for(let i=0;i<282;i++){
    const name=String(i).padStart(3,'0');
    const svg=fs.readFileSync('../frames/svg/'+name+'.svg','utf8');
    const b64=await p.evaluate((i,xml)=>{
       paintCell(c.getContext('2d'),i,extractPaths(xml),sheet);
       return c.toDataURL('image/png').split(',')[1];
    },i,svg);
    fs.writeFileSync('../frames/png/'+name+'.png',Buffer.from(b64,'base64'));
    if(!(i%30))console.log(i);
 }
}finally{await browser.close()}
