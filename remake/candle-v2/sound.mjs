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

const bell=u=>Math.sin(Math.PI*u)**1.25;
// A noisy breath through rounded lips. Its center frequency falls as the lungs empty.
function breath(f,d,g,base){
 let p=0,a=0,b=0;
 event(f,d,(t,u)=>{
  const center=base*(1+.18*Math.sin(Math.PI*u)-.27*u)+8*Math.sin(t*27);
  p+=tau*center/rate;
  const h=2*.986*Math.cos(tau*center*1.52/rate)*a-.986**2*b+(2*random()-1)*.008;
  b=a;a=h;
  const e=Math.sin(Math.PI*(u**.77))**.81;
  return g*e*(.39*h+.076*Math.sin(p)+.019*Math.sin(2*p))
 })
}
function puff(f,d,g){
 if(f===31||f===61||f===132){
  breath(f,d,g,f===31?342:f===61?236:544);
  air(f,d,g*.46,105,935,u=>bell(u)**.65);
  air(f,d*.83,g*.116,700,4600,u=>bell(u));
  return
 }
 const env=(p,t)=>Math.min(t/.036,1)*((1-p)**.94)*(.89+.11*Math.cos(52*t));
 air(f,d,g*1.22,55,880,env);
 air(f,d,g*.34,680,3600,env);
 air(f,d*.77,g*.1,2700,7600,env);
 sweep(f,.106,268,69,g*.37,2,.005)
}
function suck(f,d,g){
 const e=u=>bell(u)*(.4+u);
 air(f,d,g*.6,180,1230,e);air(f,d,g*.155,1100,4200,e);
 let phase=0;
 event(f,d,(t,u)=>{phase+=tau/rate*(168+247*u*u+Math.sin(54*t)*3.1);return g*.083*e(u)*(sinTone(phase)+.62*sinTone(phase*2))})
}
function sinTone(x){return Math.sin(x)}
function thud(f,k){
 sweep(f,.13,157,48,.24*k,2);
 sweep(f,.051,515,118,.085*k,3);
 air(f,.125,.31*k,70,2910,(u,t)=>Math.min(t/.008,1)*(1-u)**3)
}
function swish(f,d,a){
 air(f,d,a,90,1160,bell);air(f,d,.31*a,1250,4400,bell)
}
air(0,frames/12,.029,55,510,u=>Math.min(1,u*22,(1-u)*30));
for(let f of [3,5,7,9,11,13,15,17,19]){thud(f,.49+f*.021);swish(f-1.1,.084,.051)}
swish(20,.12,.17);
suck(25,.38,.48);
puff(31,.556,.71);
swish(36,.22,.17);
sweep(37,.16,480,810,.053,2.1);
swish(43.6,.155,.1);
thud(51,.49);
suck(52.4,.62,.86);
sweep(57,.23,229,368,.065,1.1,.07);
puff(61,.83,1.05);
air(61,.81,.27,55,470,bell);
sweep(69.7,.117,445,67,.23,2.6,.002);
air(70,.38,.13,2100,7000,u=>(1-u)**3);
swish(78,.16,.12);
puff(84,.23,.69);sweep(84,.18,157,47,.33,1.9);sweep(84.2,.11,181,656,.102,2.3);
swish(86,.23,.29);
suck(92.8,.347,.66);
sweep(94,.16,485,864,.065,1.35,.032);
puff(97,.65,.93);air(97,.72,.84,47,520,bell);
sweep(97,.42,210,47,.32,2.3);
sweep(98.4,.43,913,117,.115,1.45,.04);swish(99,.48,.65);
thud(104.7,1.65);sweep(104.7,.37,111,42,.35,2.1);
thud(106,.74);thud(107.5,.4);
swish(112,.348,.33);sweep(114,.13,327,191,.068);
swish(124.7,.15,.13);
suck(130,.143,.27);
puff(132,.226,.59);
sweep(133,.218,516,134,.081,1.5);
swish(133,.28,.48);
thud(137,.71);


const suffix=process.argv.includes('--clean')?'-clean':'';
const pcm=Buffer.alloc(out.length*2);
for(let i=0;i<out.length;i++)pcm.writeInt16LE(Math.round(31200*Math.tanh(out[i]*1.18)),i*2);
const ff=args=>exec('ffmpeg',['-v','error','-y',...args],args.includes('pipe:0')?{input:pcm}:{});
ff(['-f','s16le','-ar','48000','-ac','1','-i','pipe:0','-af','highpass=f=35,loudnorm=I=-19:LRA=8:TP=-1.5','-ar','48000','candle-v2/effects.wav']);
ff(['-i','output/Mani-Candle-v2'+suffix+'-silent.mp4','-i','candle-v2/effects.wav','-map','0:v','-map','1:a','-c:v','copy','-c:a','aac','-b:a','160k','-movflags','+faststart','output/Mani-Candle-v2'+suffix+'.mp4']);
console.log('output/Mani-Candle-v2'+suffix+'.mp4');






