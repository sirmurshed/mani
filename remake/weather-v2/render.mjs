import {renderVideo} from '@revideo/renderer';
import {existsSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {resolve} from 'node:path';
const chrome=process.env.CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const root=resolve('../motion/7463956');
const opts={outDir:'output',outFile:'Weather-Cat-v2-silent.mp4',workers:1,logProgress:true,
 puppeteer:existsSync(chrome)?{executablePath:chrome,timeout:120000,args:['--disable-gpu'],ignoreDefaultArgs:['--single-process']}:{},viteBasePort:9383,
 viteConfig:{publicDir:root,server:{fs:{allow:[resolve('.'),root]}}}};
const out=await renderVideo({projectFile:'./weather-v2/project.ts',settings:opts});
const run=(bin,args)=>execFileSync(bin,args,{encoding:'utf8'});
const frames=run('ffprobe',['-v','error','-select_streams','v:0','-show_entries','stream=nb_frames','-of','csv=p=0',out]).trim();
if(+frames!==345)throw Error('Expected 345 frames, got '+frames);
run('ffmpeg',['-y','-loglevel','error','-i',out,'-i','../ins/7463956_0.mp4','-map','0:v','-map','1:a','-c','copy','-movflags','+faststart','output/Weather-Cat-v2.mp4']);
console.log('Weather-Cat-v2.mp4',frames);




