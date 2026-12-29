import {renderVideo} from '@revideo/renderer';
import {existsSync} from 'node:fs';
process.env.FFMPEG_PATH ||= 'ffmpeg';
process.env.FFPROBE_PATH ||= 'ffprobe';
const chrome=process.env.CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const out=await renderVideo({projectFile:'./src/project.ts',settings:{outDir:'output',outFile:'animation.mp4',workers:1,logProgress:true,
 puppeteer:existsSync(chrome)?{executablePath:chrome,timeout:120000,args:['--disable-gpu'],ignoreDefaultArgs:['--single-process']}:{},viteBasePort:9215}});
console.log(out);
import {execFileSync} from 'node:child_process';
const run=(bin,args)=>execFileSync(bin,args,{encoding:'utf8'});
const frames=run(process.env.FFPROBE_PATH,['-v','error','-select_streams','v:0','-show_entries','stream=nb_frames','-of','csv=p=0',out]).trim();
if(frames!=='266')throw new Error('Expected 266 frames, got '+frames);
run(process.env.FFMPEG_PATH,['-y','-loglevel','error','-i',out,'-i','../ins/4449894_0.mp4','-map','0:v:0','-map','1:a:0','-c:v','copy','-af','atrim=end=22.166667,afade=t=out:st=22.045:d=0.12','-c:a','aac','-b:a','192k','-movflags','+faststart','output/Autumn.mp4']);
console.log('output/Autumn.mp4');
