import {Node,makeScene2D} from '@revideo/2d';
import {makeProject} from '@revideo/core';
import {paint,frames} from './stage.js';
const art=Promise.all(['hero','props','expressions','paper'].map(async name=>{
  const img=new Image();img.src='/first-leaf/'+name+'.png';await img.decode();return img;
}));
class Stage extends Node{
  frame=0;
  protected async draw(ctx:CanvasRenderingContext2D){
    ctx.translate(-360,-640);paint(ctx,await art,this.frame);
  }
}
const reel=makeScene2D('Just a little',function*(view){
  const shot=new Stage({});view.add(shot);
  for(let f=0;f<frames;f++){shot.frame=f;yield}
});
export default makeProject({name:'First leaf',scenes:[reel],settings:{
 shared:{range:[0,Math.floor((frames-1)*30/12)/30],size:{x:720,y:1280}},
 rendering:{fps:12,exporter:{name:'@revideo/core/ffmpeg',options:{format:'mp4'}}},
 preview:{fps:12}
}});
