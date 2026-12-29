import {resolve} from 'node:path';
import {renderVideo} from '@revideo/renderer';
import {existsSync} from 'node:fs';
import {execFileSync as run} from 'node:child_process';
import {frames} from './stage.js';
const chrome=process.env.CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const out=await renderVideo({projectFile:'./leaf-cat/project.ts',settings:{outDir:'output',outFile:'First-Leaf-Cat-silent.mp4',workers:1,logProgress:true,
 puppeteer:existsSync(chrome)?{executablePath:chrome,timeout:120000,args:['--disable-gpu'],ignoreDefaultArgs:['--single-process']}:{},viteBasePort:9307,viteConfig:{publicDir:resolve('../frames'),server:{fs:{allow:[resolve('.'),resolve('../frames')]}}}}});
const n=run('ffprobe',['-v','error','-select_streams','v','-show_entries','stream=nb_frames','-of','csv=p=0',out]).toString().trim();
if(+n!==frames)throw new Error('Expected '+frames+' frames, got '+n);

const base="output/First-Leaf-v3.mp4",movie="output/First-Leaf-Cat.mp4";
run("ffmpeg",["-v","error","-y","-i",out,"-i",base,"-map","0:v:0","-map","1:a:0","-c","copy","-movflags","+faststart",movie]);
const hash=p=>run("ffmpeg",["-v","error","-i",p,"-map","0:a","-c","copy","-f","hash","-hash","sha256","-"]).toString();
if(hash(base)!==hash(movie))throw Error("Audio mismatch");
console.log(movie,n,hash(movie));
