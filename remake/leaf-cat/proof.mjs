import fs from 'node:fs';
import puppeteer from 'puppeteer';
const chrome=process.env.CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const browser=await puppeteer.launch(fs.existsSync(chrome)?{executablePath:chrome,timeout:120000,args:['--disable-gpu'],ignoreDefaultArgs:['--single-process']}:{});
try {
 const p=await browser.newPage();
 for (const script of ['src/draw-cel.js','leaf-cat/stage.js'])await p.addScriptTag({content:fs.readFileSync(script,'utf8').replaceAll('export ','')});
 await p.evaluate(bytes=>loadFur("data:image/jpeg;base64,"+bytes),fs.readFileSync("leaf-cat/reference.jpg").toString("base64")); const img=fs.readFileSync('../frames/art/paper.png').toString('base64');
 await p.evaluate(async bytes=>{
    tex=new Image();tex.src='data:image/png;base64,'+bytes;await tex.decode();
    window.cn=document.createElement('canvas');cn.width=720;cn.height=1280;
    c=cn.getContext('2d');art={};c.lineJoin=c.lineCap='round';
 },img);
 for(let i of await p.evaluate(()=>sources)){
   const xml=fs.readFileSync('../frames/svg/'+String(i).padStart(3,'0')+'.svg','utf8');
   await p.evaluate((i,xml)=>{art[i]=parseCel(extractPaths(xml))},i,xml)
 }
 for(let i of process.argv.slice(2).map(Number)){
    const b64=await p.evaluate(i=>{
       if(typeof paint==='function')paint(c,art,tex,i);else intro(i);
       return cn.toDataURL('image/jpeg',.97).split(',')[1];
    },i);
    fs.writeFileSync('leaf-cat/qa/'+i+'.jpg',Buffer.from(b64,'base64'));
 }
}finally{await browser.close()}

