import {execFileSync} from 'node:child_process';
import {writeFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const run=(tool,args)=>execFileSync(tool,args,{encoding:'utf8'}).trim();
const reference='../ins/7463956_0.mp4',output='output/Weather-Cat-v2.mp4',pair='output/Weather-Cat-v2-compare.mp4';
const probe=(file,args)=>run('ffprobe',['-v','error',...args,file]);
const sha=(file,codec)=>run('ffmpeg',['-loglevel','error','-i',file,'-map','0:a:0','-c:a',codec,'-f','hash','-hash','SHA256','-']);
function inspect(file){
 const stream=JSON.parse(probe(file,['-select_streams','v:0','-count_frames','-show_entries','stream=width,height,r_frame_rate,nb_read_frames,duration','-of','json'])).streams[0];
 const timeline=stream=>probe(file,['-select_streams',stream,'-show_entries','packet=pts_time','-of','csv=p=0']).split(/\r?\n/).filter(Boolean).map(parseFloat).sort((a,b)=>a-b);
 return {stream,video:timeline('v:0'),audio:timeline('a:0'),aac:sha(file,'copy'),pcm:sha(file,'pcm_s16le')};
}
const src=inspect(reference),cat=inspect(output);
assert.deepEqual(cat,src);
run('ffmpeg',['-loglevel','error','-y','-i',output,'-i',reference,'-filter_complex',
 '[0:v]setsar=1,pad=726:1280:0:0:color=0x262125[l];[1:v]setsar=1[r];[l][r]hstack=inputs=2[v]',
 '-map','[v]','-map','0:a:0','-c:a','copy','-c:v','libx264','-crf','16','-pix_fmt','yuv420p','-movflags','+faststart',pair]);
const compare=inspect(pair);
assert.equal(compare.stream.width,1446);
assert.deepEqual({...compare,stream:cat.stream},cat);
const report={reference,output,pair,...cat.stream,identicalPresentationTimes:{videoFrames:cat.video.length,audioPackets:cat.audio.length},aac:cat.aac,decodedAudio:cat.pcm};
writeFileSync('../motion/7463956/qa/v2/check.json',JSON.stringify(report,null,2)+'\n');
console.log(report);


