import {makeScene2D,Node} from '@revideo/2d';
import {makeProject} from '@revideo/core';
import {extractPaths} from '../src/draw-cel.js';
const frames=287,fps=12;
class Cel extends Node {
 index=0;
 protected async draw(ctx:CanvasRenderingContext2D){
   ctx.translate(-360,-640);
   ctx.lineJoin='round';
   const res=await fetch('/svg/'+String(this.index).padStart(3,'0')+'.svg');
   if(!res.ok)throw Error('Missing vector frame '+this.index);
   for(const [hex,code,w] of extractPaths(await res.text())){
     const p=new Path2D(code);ctx.fillStyle=ctx.strokeStyle='#'+hex;
     ctx.fill(p,'evenodd');if(w){ctx.lineWidth=w;ctx.stroke(p)}
   }
 }
}
const sequence=makeScene2D('Impossible_cels',function*(view){
 const cell=new Cel({});view.add(cell);
 for(let f=0;f<frames;f++){cell.index=f;yield}
});
export default makeProject({name:'ImpossibleFrames',scenes:[sequence],settings:{
 shared:{range:[0,Math.floor((frames-1)*30/fps)/30],size:{x:720,y:1280}},
 rendering:{fps,exporter:{name:'@revideo/core/ffmpeg',options:{format:'mp4'}}},
 preview:{fps}
}});

