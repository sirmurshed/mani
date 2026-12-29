import {renderVideo} from '@revideo/renderer';
import {resolve} from 'node:path';
import {readFileSync,mkdirSync,writeFileSync,existsSync} from 'node:fs';
import {execFileSync as exec} from 'node:child_process';
import assert from 'node:assert/strict';
const film=JSON.parse(readFileSync('../birthday-final.json','utf8'));
const pick=process.argv[2],subs=process.argv.includes('--subs');
const dir='output/portable';
mkdirSync(dir,{recursive:true});
const ff=(...args)=>exec('ffmpeg',['-v','error','-y',...args],{stdio:'inherit'});
const probe=p=>JSON.parse(exec('ffprobe',['-v','error','-count_frames','-show_entries','stream=nb_read_frames,width,height,start_time,duration,r_frame_rate','-of','json',p])).streams;
const chrome=process.env.CHROME||'C:/Program Files/Google/Chrome/Application/chrome.exe';
const label=subs?'subs':'clean',clips=[];
const hz=48000,spf=hz/film.fps;
let start=0;
for(const [i,{folder,frames}] of film.scenes.entries()){
 const first=start;
 start+=frames;
 if(pick!=='all'&&i+1!==Number(pick))continue;
 const tag='S0'+(i+1)+'-'+label;
 const out=await renderVideo({projectFile:'./'+folder+'/'+(subs?'project.ts':'clean.ts'),settings:{
 outDir:dir,outFile:tag+'-silent.mp4',workers:1,logProgress:true,
 puppeteer:existsSync(chrome)?{executablePath:chrome,timeout:120000,args:['--disable-gpu'],ignoreDefaultArgs:['--single-process']}:{},viteBasePort:9322,
 viteConfig:{publicDir:resolve('../frames'),server:{fs:{allow:[resolve('.'),resolve('../frames')]}}}}});
 const [video]=probe(out);
 assert.equal(+video.nb_read_frames,frames);assert.equal(video.r_frame_rate,'12/1');
 const movie=dir+'/'+tag+'.mp4';
 const samples=frames*spf;
 ff('-i',out,'-i','../'+film.voice,'-map','0:v:0','-map','1:a:0','-af','atrim=start_sample='+first*spf+':end_sample='+start*spf+',asetpts=PTS-STARTPTS,apad=whole_len='+samples,'-c:v','copy','-c:a','aac','-b:a','192k','-movflags','+faststart',movie);
 const [v,a]=probe(movie);
 assert(Math.abs(+v.duration- +a.duration)<.002);
 clips.push("file '"+tag+"-silent.mp4'");
 console.log('OK',resolve(movie),v.nb_read_frames,'frames');
}
if(pick==='all'){
 const list=dir+'/ordered-'+label+'.ffconcat',out=dir+'/Birthday-'+label+'.mp4';
 writeFileSync(list,clips.join('\n')+'\n');
 // The silent Revideo clips contain AAC preroll. Remove it before joining the pictures.
 const offset=exec('ffprobe',['-v','error','-f','concat','-safe','0','-i',list,'-show_entries','packet=pts_time','-select_streams','a:0','-read_intervals','%+#1','-of','csv=p=0'],{encoding:'utf8'}).trim().split(',')[0];
 const shift=Number(offset)||0;
 ff('-itsoffset',String(Math.min(0,shift)),'-f','concat','-safe','0','-i',list,'-i','../'+film.voice,'-map','0:v','-map','1:a','-af','apad=whole_len='+film.frames*spf+',atrim=end_sample='+film.frames*spf,'-c:v','copy','-c:a','aac','-b:a','192k','-movflags','+faststart',out);
 const [v,a]=probe(out);
 assert.equal(+v.nb_read_frames,film.frames);assert(Math.abs(+v.duration- +a.duration)<.002);
 console.log('OK',resolve(out),v.nb_read_frames,'frames')
}
