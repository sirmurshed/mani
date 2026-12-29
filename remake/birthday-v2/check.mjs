import {execFileSync as exec} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import fs from 'node:fs';
import assert from 'node:assert/strict';
process.chdir(fileURLToPath(new URL('../',import.meta.url)));
const base='output/Birthday-Film-v2',dir='birthday-v2/qa/';
const prev='output/Birthday-S01-S08-clean.mp4';
const ff=args=>exec('ffmpeg',['-v','error','-y',...args],{maxBuffer:12000000});
const hash=file=>ff(['-i',file,'-map','0:a:0','-c:a','copy','-f','hash','-']).toString().trim();
const oldAudio=hash(prev);
function inspect(file){
 const {streams:[v,a]}=JSON.parse(exec('ffprobe',['-v','error','-count_frames','-show_entries','stream=codec_name,width,height,nb_read_frames,duration,r_frame_rate,sample_rate','-of','json',file]));
 assert.equal(+v.nb_read_frames,641);assert.equal(v.r_frame_rate,'12/1');
 assert(Math.abs(+v.duration- +a.duration)<.001);assert(Math.abs(+v.duration-641/12)<.001);
 assert.equal(v.height,1280);assert.equal(v.width,file.endsWith('compare.mp4')?1440:720);
 const audio=hash(file);
 assert.equal(audio,oldAudio);
 return {file,v,a,audio}
}
const files=[base+'.mp4',base+'-clean.mp4',base+'-compare.mp4'];
ff(['-i',files[1],'-i',prev,'-filter_complex','[0:v]setpts=N/(12*TB)[n];[1:v]setpts=N/(12*TB)[o];[n][o]hstack=inputs=2[comp]','-map','[comp]','-map','0:a','-c:v','libx264','-preset','veryfast','-crf','16','-pix_fmt','yuv420p','-c:a','copy','-movflags','+faststart',files[2]]);
const reports=files.map(inspect);
fs.writeFileSync(dir+'check.json',JSON.stringify({reports,oldAudio},null,2));
const starts=[0,83,187,263,332,406,486,551,641];
for(let i=0;i<8;i++){
 const n=starts[i+1]-starts[i];
 ff(['-i',files[0],'-vf',"select='between(n,"+starts[i]+","+(starts[i+1]-1)+")',scale=88:156,tile=10x"+Math.ceil(n/10)+":padding=1:color=0x303030",'-frames:v','1','-q:v','2',dir+'s'+(i+1)+'.jpg']);
}
const sel=[5,28,40,65,105,159,182,208,255,294,320,354,375,441,461,491,510,515,585,606,620,640];
ff(['-i',files[1],'-vf',"select='"+sel.map(v=>'eq(n,'+v+')').join('+')+"',scale=174:310,tile=6x4:padding=2:color=0xfff4de",'-frames:v','1','-q:v','1',dir+'design.jpg']);
ff(['-i',files[1],'-vf',"select='eq(n,640)'",'-frames:v','1',base+'-photo.png']);
const pixels=ff(['-i',files[1],'-vf','scale=72:128','-pix_fmt','gray','-f','rawvideo','-'],{});
const s=72*128;
assert.equal(pixels.length,641*s);
const blank=[];
for(let i=0;i<641;i++){
 const frame=pixels.subarray(i*s,(i+1)*s);
 if(Math.max(...frame)-Math.min(...frame)<7)blank.push(i);
}
fs.writeFileSync(dir+'uniform.json',JSON.stringify(blank));
assert.deepEqual(blank,[633]);
console.log('Checked all exports, 641 frames, AAC matches the previous edit. Flash on frame 633.');
