import {renderVideo} from '@revideo/renderer';
import fs from 'node:fs';
import {execFileSync as run} from 'node:child_process';
const src=fs.readFileSync('leaf-cat/stage.js','utf8');
const rig=src.slice(src.indexOf('const ink='),src.indexOf('export function parseCel'))+src.slice(src.indexOf('let fur;'),src.indexOf('function walkingCat'));
if(!rig.includes('function catFace'))throw Error('Check cat-rig source');
fs.writeFileSync('sculpt-v2/cat-rig.js',rig+'\nexport function begin(ctx){c=ctx;c.lineJoin=c.lineCap="round"}\nexport {group,path,box,line,arm,solid,catFace,oval};\n');
fs.copyFileSync('../motion/4955914/sculpt.json','sculpt-v2/sculpt.json');
const chrome=process.env.CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const out=await renderVideo({projectFile:'./sculpt-v2/transfer.ts',settings:{outDir:'output',outFile:'Cat-sculpt-v2.mp4',workers:1,logProgress:true,
 puppeteer:fs.existsSync(chrome)?{executablePath:chrome,timeout:120000,args:['--disable-gpu'],ignoreDefaultArgs:['--single-process']}:{},viteBasePort:9356}});
const frames=run('ffprobe',['-v','error','-select_streams','v:0','-show_entries','stream=nb_frames','-of','csv=p=0',out]).toString().trim();
if(+frames!==24)throw Error('Expected 24 frames, got '+frames);
run('ffmpeg',['-loglevel','error','-y','-i',out,'-i','output/Impossible-287.mp4','-filter_complex','[0:v]scale=480:854,setsar=1,pad=484:854:0:0:color=0x262125[l];[1:v]trim=start_frame=112:end_frame=136,setpts=PTS-STARTPTS,scale=480:854,setsar=1[r];[l][r]hstack=inputs=2:shortest=1,setpts=2*PTS,fps=12,tpad=stop_mode=clone:stop=1[v]','-map','[v]','-an','-frames:v','48','-c:v','libx264','-crf','16','-pix_fmt','yuv420p','-movflags','+faststart','output/Cat-sculpt-v2-compare.mp4']);


run('ffmpeg',['-loglevel','error','-y','-i',out,'-i','output/Cat-sculpt.mp4','-filter_complex','[0:v]scale=480:854,setsar=1,pad=484:854:0:0:color=0x262125[l];[1:v]scale=480:854,setsar=1[r];[l][r]hstack=inputs=2:shortest=1,setpts=2*PTS,fps=12,tpad=stop_mode=clone:stop=1[v]','-map','[v]','-an','-frames:v','48','-c:v','libx264','-crf','16','-pix_fmt','yuv420p','-movflags','+faststart','output/Cat-sculpt-before-after.mp4']);
