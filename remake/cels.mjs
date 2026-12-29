import {renderVideo} from '@revideo/renderer';
import {existsSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {resolve} from 'node:path';
const chrome=process.env.CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const opts={outDir:'output',outFile:'cels-silent.mp4',workers:1,logProgress:true,
 puppeteer:existsSync(chrome)?{executablePath:chrome,timeout:120000,args:['--disable-gpu'],ignoreDefaultArgs:['--single-process']}:{},viteBasePort:9237,
 viteConfig:{publicDir:resolve('../frames'),server:{fs:{allow:[resolve('.'),resolve('../frames')]}}}};
const out=await renderVideo({projectFile:'./src/cels.ts',settings:opts});
const run=(bin,args)=>execFileSync(bin,args,{encoding:'utf8'});
const frames=run('ffprobe',['-v','error','-select_streams','v:0','-show_entries','stream=nb_frames','-of','csv=p=0',out]).trim();
if(frames!=='282')throw new Error('Expected 282 frames, got '+frames);
for(const [file,len] of [['Autumn-282',282],['Autumn-266',266]]){
 const duration=len/12;
 run('ffmpeg',['-y','-loglevel','error','-i',out,'-i','../ins/4449894_0.mp4','-map','0:v:0','-map','1:a:0',...(len===282?['-c:v','copy']:['-vf','trim=end_frame=266','-c:v','libx264','-preset','fast','-crf','14']),'-t',String(duration),'-af','atrim=end='+duration+',afade=t=out:st='+(duration-.05)+':d=0.05','-c:a','aac','-b:a','192k','-movflags','+faststart','../frames/'+file+'.mp4']);
 const actual=run('ffprobe',['-v','error','-select_streams','v:0','-show_entries','stream=nb_frames','-of','csv=p=0','../frames/'+file+'.mp4']).trim(); if(+actual!==len)throw Error('Incorrect video duration '+actual);console.log(file,actual);
}

