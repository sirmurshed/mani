import {resolve} from 'node:path';
import {renderVideo} from '@revideo/renderer';
import {existsSync} from 'node:fs';
import {execFileSync as run} from 'node:child_process';
import {frames} from './stage.js';
const chrome=process.env.CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const clean=process.argv.includes('--clean');
const out=await renderVideo({projectFile:clean?'./candle-v2/clean.ts':'./candle-v2/project.ts',settings:{outDir:'output',outFile:clean?'Mani-Candle-v2-clean-silent.mp4':'Mani-Candle-v2-silent.mp4',workers:1,logProgress:true,
 puppeteer:existsSync(chrome)?{executablePath:chrome,timeout:120000,args:['--disable-gpu'],ignoreDefaultArgs:['--single-process']}:{},viteBasePort:9322,viteConfig:{publicDir:resolve('../frames'),server:{fs:{allow:[resolve('.'),resolve('../frames')]}}}}});
const n=run('ffprobe',['-v','error','-select_streams','v','-show_entries','stream=nb_frames','-of','csv=p=0',out]).toString().trim();
if(+n!==frames)throw new Error('Expected '+frames+' frames, got '+n);
if(existsSync('candle-v2/sound.mjs'))await import('./sound.mjs');


