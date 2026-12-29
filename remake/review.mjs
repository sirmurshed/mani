import {readFileSync,writeFileSync,existsSync} from 'node:fs';
import {renderVideo} from '@revideo/renderer';
const file=n=>'../analysis/'+n;
const read=n=>JSON.parse(readFileSync(file(n+'.js'),'utf8').trim().split(/^[^=]+=/)[1].slice(0,-1));
const notes=read('notes');
const data=read('stats').map(d=>({...d,note:notes[d.id],sheet:'data:image/jpeg;base64,'+readFileSync(file(d.id+'.jpg')).toString('base64')}));
writeFileSync('src/review-data.json',JSON.stringify(data));
const chrome=process.env.CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
console.log(await renderVideo({projectFile:'./src/review.ts',settings:{outDir:'output',outFile:'Study.mp4',workers:1,logProgress:true,
 puppeteer:existsSync(chrome)?{executablePath:chrome,timeout:120000,args:['--disable-gpu'],ignoreDefaultArgs:['--single-process']}:{},viteBasePort:9216}}));
