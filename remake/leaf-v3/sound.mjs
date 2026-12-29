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
for(let f=0;f<15;f+=2){
 sweep(f,.108,154+random()*44,58,.105+random()*.038,2);
 rustle(f,.15,.106+random()*.025,30);
}
air(7,1.4,.098,310,2160,u=>Math.sin(Math.PI*u)**2);
rustle(15,.85,.051,38);
sweep(24,.44,1845,1492,.077,4);sweep(24,.34,3450,3100,.023,4);
rustle(24,.136,.101,16);
rustle(40,.34,.082,28);
air(42,.38,.31,92,1900,u=>Math.sin(Math.PI*u)**2);
rustle(43,.52,.101,21);
for(let f of [56,58,60,62,64]){
 rustle(f,.24,.11+(f-56)*.016,41);sweep(f,.15,335+(f-56)*33,139,.07,4);
}
sweep(66,.18,961,336,.095);
air(68,.86,.85,45,865,u=>Math.sin(Math.PI*u)**1.7);
rustle(69,.82,.238,220);
sweep(76,.52,170,40,.64,3,.002);sweep(76,.32,94,49,.35,3,.001);
air(76,.42,.95,70,1280,(p,t)=>Math.min(1,t*800)*(1-p)**3);
rustle(76,.83,.36,310);rustle(79,.57,.19,110);
sweep(79,.29,117,47,.34,2,.004);
for(let f of [82,85,88])rustle(f,.23,.142,38);
rustle(93,.44,.178,69);sweep(94,.26,282,829,.15,2);
rustle(97,.48,.095,42);
air(115,.8,.067,625,3150,u=>Math.sin(Math.PI*u)**2);
sweep(120,.41,1050,279,.042,1.3,.055);
sweep(125,.16,340,86,.39,3,.001);
air(125,.094,.72,420,9400,(p,t)=>Math.min(1,t*1200)*(1-p)**4);
rustle(125,.29,.118,33);
const pcm=Buffer.alloc(out.length*2);
for(let i=0;i<out.length;i++)pcm.writeInt16LE(Math.round(31200*Math.tanh(out[i]*1.18)),i*2);
const ff=args=>exec('ffmpeg',['-v','error','-y',...args],args.includes('pipe:0')?{input:pcm}:{});
ff(['-f','s16le','-ar','48000','-ac','1','-i','pipe:0','-af','highpass=f=35,loudnorm=I=-19:LRA=8:TP=-1.5','-ar','48000','leaf-v3/effects.wav']);
ff(['-i','output/First-Leaf-v3-silent.mp4','-i','leaf-v3/effects.wav','-map','0:v','-map','1:a','-c:v','copy','-c:a','aac','-b:a','160k','-movflags','+faststart','output/First-Leaf-v3.mp4']);
console.log('output/First-Leaf-v3.mp4');





