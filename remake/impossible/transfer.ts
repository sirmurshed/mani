import {makeScene2D,Node} from '@revideo/2d';
import {makeProject} from '@revideo/core';
import {pose,ready,frames,fps} from './transfer.js';
class Actor extends Node{
 index=0;
 protected async draw(ctx:CanvasRenderingContext2D){
  await ready;ctx.translate(-360,-640);ctx.save();pose(ctx,this.index);ctx.restore();
 }
}
const reel=makeScene2D('sculpt',function*(view){
 const actor=new Actor({});view.add(actor);
 for(let f=0;f<frames;f++){actor.index=f;yield}
});
export default makeProject({name:'Sculpt',scenes:[reel],settings:{
 shared:{range:[0,Math.floor((frames-1)*30/fps)/30],size:{x:720,y:1280}},
 rendering:{fps,exporter:{name:'@revideo/core/ffmpeg',options:{format:'mp4'}}},
 preview:{fps}
}});

