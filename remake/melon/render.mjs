import {renderVideo} from '@revideo/renderer';
import {existsSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {resolve} from 'node:path';
const chrome=process.env.CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const root=resolve('../motion/4926589');
const opts={outDir:'output',outFile:'Melon-476-silent.mp4',workers:1,logProgress:true,
 puppeteer:existsSync(chrome)?{executablePath:chrome,timeout:120000,args:['--disable-gpu'],ignoreDefaultArgs:['--single-process']}:{},viteBasePort:9317,
 viteConfig:{publicDir:root,server:{fs:{allow:[resolve('.'),root]}}}};
const out=await renderVideo({projectFile:'./melon/project.ts',settings:opts});
const run=(bin,args)=>execFileSync(bin,args,{encoding:'utf8'});
const frames=run('ffprobe',['-v','error','-select_streams','v:0','-show_entries','stream=nb_frames','-of','csv=p=0',out]).trim();
if(+frames!==476)throw Error('Expected 476 frames, got '+frames);
run('ffmpeg',['-y','-loglevel','error','-i',out,'-i','../ins/4926589_0.mp4','-map','0:v','-map','1:a','-c','copy','-movflags','+faststart','output/Melon-476.mp4']);
console.log('Melon-476.mp4',frames);
