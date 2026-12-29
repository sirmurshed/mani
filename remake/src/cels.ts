import {makeScene2D,Node} from '@revideo/2d';
import {makeProject} from '@revideo/core';
import {drawCel} from './draw-cel.js';
const frames=282;
class Cel extends Node {
 index=0;
 protected async draw(context:CanvasRenderingContext2D){
   context.translate(-360,-640);
   await drawCel(context,this.index);
 }
}
const sequence=makeScene2D('Autumn_cels',function*(view){
  const cell=new Cel({});view.add(cell);
  for(let f=0;f<frames;f++){cell.index=f;yield}
});
export default makeProject({name:'AutumnFrames',scenes:[sequence],settings:{
 shared:{range:[0,Math.floor((frames-1)*30/12)/30],size:{x:720,y:1280}},
 rendering:{fps:12,exporter:{name:'@revideo/core/ffmpeg',options:{format:'mp4'}}},
 preview:{fps:12}
}});
