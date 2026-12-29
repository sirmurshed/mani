import fs from 'node:fs';
import {execFileSync as exec} from 'node:child_process';
import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';
process.chdir(fileURLToPath(new URL('../',import.meta.url)));
const ff=args=>exec('ffmpeg',['-v','error','-y',...args]);
const dir='birthday-s08-v2/qa/';
const reports=['','-clean'].map(suffix=>{
 const list=dir+'cuts'+suffix+'.ffconcat';
 const file='output/Birthday-S01-S08-ending-v2'+suffix+'.mp4';
 fs.writeFileSync(list,['Birthday-S01-cat','Birthday-S02-v2','Birthday-S03-dusk','Birthday-S04','Birthday-S05-v3','Birthday-S06','Birthday-S07','Birthday-S08-v2'].map(name=>'file ../../output/'+name+suffix+'-silent.mp4').join('\n')+'\n');
 ff(['-f','concat','-safe','0','-i',list,'-i','birthday/audio/voice.wav','-map','0:v:0','-map','1:a:0','-af','atrim=end_sample=2561856,asetpts=PTS-STARTPTS,apad=pad_len=2144','-c:v','copy','-c:a','aac','-b:a','192k','-movflags','+faststart',file]);
 const {streams:[v,a]}=JSON.parse(exec('ffprobe',['-v','error','-count_frames','-show_entries','stream=codec_name,width,height,nb_read_frames,duration,r_frame_rate,sample_rate','-of','json',file]));
 assert.equal(+v.nb_read_frames,641);assert.equal(v.r_frame_rate,'12/1');
 assert(Math.abs(+v.duration- +a.duration)<.001);assert(Math.abs(+v.duration-641/12)<.001);
 ff(['-xerror','-i',file,'-f','null','-']);
 const audio=ff(['-i',file,'-map','0:a','-f','hash','-']).toString().trim();
 const old='output/Birthday-S01-S08'+suffix+'.mp4';
 const hash=(fn,stream)=>ff(['-i',fn,'-map',stream,...(stream==='0:v'?['-frames:v','551']:['-c:a','copy']),'-f','hash','-']).toString().trim();
 const firstSeven=hash(file,'0:v'),voice=hash(file,'0:a');
 assert.equal(firstSeven,hash(old,'0:v'));
 assert.equal(voice,hash(old,'0:a'));
 return {file,v,a,audio,firstSeven,voice,old}
});
assert.equal(reports[0].audio,reports[1].audio);
fs.writeFileSync(dir+'joined.json',JSON.stringify(reports,null,2));
ff(['-i',reports[1].file,'-vf',"select='between(n,549,560)',scale=174:310,tile=6x2:padding=2",'-frames:v','1','-q:v','1',dir+'transition.jpg']);
console.log(reports[0]);