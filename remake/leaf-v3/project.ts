import {Node,makeScene2D} from '@revideo/2d';
import {makeProject} from '@revideo/core';
import {paint,frames,sources,parseCel} from './stage.js';
import {extractPaths,paper} from '../src/draw-cel.js';
const art=Promise.all(sources.map(async n=>{
 const resp=await fetch('/svg/'+String(n).padStart(3,'0')+'.svg');
 if(!resp.ok)throw Error('Missing cel '+n);
 return [n,parseCel(extractPaths(await resp.text()))];
})).then(Object.fromEntries);
class Stage extends Node{
  frame=0;
  protected async draw(ctx:CanvasRenderingContext2D){
    ctx.translate(-360,-640);paint(ctx,await art,await paper(),this.frame);
  }
}
const reel=makeScene2D('First leaf',function*(view){
  const shot=new Stage({});view.add(shot);
  for(let f=0;f<frames;f++){shot.frame=f;yield}
});
export default makeProject({name:'First leaf III',scenes:[reel],settings:{
 shared:{range:[0,Math.floor((frames-1)*30/12)/30],size:{x:720,y:1280}},
 rendering:{fps:12,exporter:{name:'@revideo/core/ffmpeg',options:{format:'mp4'}}},
 preview:{fps:12}
}});
