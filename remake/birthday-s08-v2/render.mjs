import {resolve} from 'node:path';
import {renderVideo} from '@revideo/renderer';
import {existsSync} from 'node:fs';
import {execFileSync as run} from 'node:child_process';
import {frames} from './stage.js';
const chrome=process.env.CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const clean=process.argv.includes('--clean');
const out=await renderVideo({projectFile:clean?'./birthday-s08-v2/clean.ts':'./birthday-s08-v2/project.ts',settings:{outDir:'output',outFile:clean?'Birthday-S08-v2-clean-silent.mp4':'Birthday-S08-v2-silent.mp4',workers:1,logProgress:true,
 puppeteer:existsSync(chrome)?{executablePath:chrome,timeout:120000,args:['--disable-gpu'],ignoreDefaultArgs:['--single-process']}:{},viteBasePort:9322,viteConfig:{publicDir:resolve('../frames'),server:{fs:{allow:[resolve('.'),resolve('../frames')]}}}}});
const n=run('ffprobe',['-v','error','-select_streams','v','-show_entries','stream=nb_frames','-of','csv=p=0',out]).toString().trim();
if(+n!==frames)throw new Error('Expected '+frames+' frames, got '+n);
run('ffmpeg',['-v','error','-y','-i',out,'-i','birthday/audio/voice.wav','-map','0:v:0','-map','1:a:0','-af','atrim=start_sample=2204000:end_sample=2561856,asetpts=PTS-STARTPTS,apad=pad_len=2144','-c:v','copy','-c:a','aac','-b:a','192k','-movflags','+faststart',clean?'output/Birthday-S08-v2-clean.mp4':'output/Birthday-S08-v2.mp4']);