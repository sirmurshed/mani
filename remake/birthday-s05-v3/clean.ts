import {makeScene2D,Node} from '@revideo/2d';
import {makeProject} from '@revideo/core';
import {paint} from './stage.js';
const frames=74,fps=12;
class Cel extends Node {
 index=0;
 protected async draw(ctx:CanvasRenderingContext2D){
   ctx.translate(-360,-640);
   await paint(ctx,this.index,false);
 }
}
const sequence=makeScene2D('ManiBdayCharacterClean',function*(view){
 const cell=new Cel({});view.add(cell);
 for(let f=0;f<frames;f++){cell.index=f;yield}
});
export default makeProject({name:'Birthday',scenes:[sequence],settings:{
 shared:{range:[0,Math.floor((frames-1)*30/fps)/30],size:{x:720,y:1280}},
 rendering:{fps,exporter:{name:'@revideo/core/ffmpeg',options:{format:'mp4'}}},
 preview:{fps}
}});




