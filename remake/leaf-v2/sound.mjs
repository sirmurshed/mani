// Original Foley only. No recordings or music.
import {frames} from './stage.js';
import fs from 'node:fs';
import {execFileSync as exec} from 'node:child_process';
const rate=48000, out=new Float32Array(frames*rate/12),tau=2*Math.PI;
let state=85358;
const random=()=>{state=(1664525*state+1013904223)>>>0;return state/4294967296};
function event(f,d,fn){
 const s=Math.round(f*rate/12);
 for(let i=0;i<d*rate&&i+s<out.length;i++)out[i+s]+=fn(i/rate,i/rate/d);
}
function sweep(f,d,start,end,amp,q=4,attack=.006){
 let phase=0;
 event(f,d,(t,u)=>{
  phase+=tau/rate*(end+(start-end)*Math.pow(1-u,2));
  return amp*Math.min(t/attack,1)*((1-u)**q)*(Math.sin(phase)+.15*Math.sin(phase*2.02));
 })
}
function air(f,d,amp,lo,hi,env){
 let a=0,b=0;
 const aa=1-Math.exp(-tau*lo/rate),bb=1-Math.exp(-tau*hi/rate);
 event(f,d,(t,u)=>{
   let e=2*random()-1;a+=aa*(e-a);b+=bb*(e-b);
   return (b-a)*amp*env(u,t)
 });
}
function rustle(f,d,amp,n){
 air(f,d,amp*.51,480,4610,u=>Math.sin(Math.PI*u)**1.7);
 for(let j=0;j<n;j++){
    const u=random(),v=amp*(.17+random()*1.08)*Math.sin(Math.PI*u);
    air(f+u*d*12,.007+.053*random(),v,800+random()*2600,7300,(p,t)=>Math.min(t*900,1)*(1-p)**3);
 }
}
air(0,frames/12,.028,125,1330,(u,t)=>Math.sin(Math.PI*u)**.45*(.64+.27*Math.sin(1.7*t)+.06*Math.sin(4.5*t)));
for(let f of [0,4,8,12]){
 sweep(f,.135,155,64,.18,2);rustle(f,.19,.16,39);
}
rustle(13,.93,.055,42);
air(16,.73,.11,320,2200,u=>Math.sin(Math.PI*u)**2);
sweep(26,.51,1800,1450,.079,4);sweep(26,.35,3450,3100,.023,4);
rustle(26,.092,.091,10);
air(42,.37,.31,92,1900,u=>Math.sin(Math.PI*u)**2);
rustle(43,.42,.089,21);
for(let f of [54,56,58,60]){
 rustle(f,.24,.14+(f-54)*.025,46);sweep(f,.15,335+(f-54)*33,139,.08,4);
}
sweep(59,.17,980,370,.095);
air(60,.85,.85,45,865,u=>Math.sin(Math.PI*u)**1.7);
rustle(61,.82,.238,220);
sweep(67,.53,160,40,.6,3,.002);sweep(67,.32,94,49,.33,3,.001);
air(67,.42,.95,70,1280,(p,t)=>Math.min(1,t*800)*(1-p)**3);
rustle(67,.83,.33,310);rustle(71,.46,.113,44);
rustle(76,.47,.168,68);sweep(78,.23,305,795,.16,2);
rustle(80,.4,.084,50);
air(93,.67,.085,625,3150,u=>Math.sin(Math.PI*u)**2);
sweep(96,.41,1050,279,.042,1.3,.055);
sweep(101,.16,340,86,.39,3,.001);
air(101,.094,.72,420,9400,(p,t)=>Math.min(1,t*1200)*(1-p)**4);
rustle(101,.29,.118,33);
const pcm=Buffer.alloc(out.length*2);
for(let i=0;i<out.length;i++)pcm.writeInt16LE(Math.round(31200*Math.tanh(out[i]*1.18)),i*2);
const ff=args=>exec('ffmpeg',['-v','error','-y',...args],args.includes('pipe:0')?{input:pcm}:{});
ff(['-f','s16le','-ar','48000','-ac','1','-i','pipe:0','-af','highpass=f=35,loudnorm=I=-19:LRA=8:TP=-1.5','-ar','48000','leaf-v2/effects.wav']);
ff(['-i','output/First-Leaf-v2-silent.mp4','-i','leaf-v2/effects.wav','-map','0:v','-map','1:a','-c:v','copy','-c:a','aac','-b:a','160k','-movflags','+faststart','output/First-Leaf-v2.mp4']);
console.log('output/First-Leaf-v2.mp4');




