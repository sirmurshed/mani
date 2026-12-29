import {makeScene2D,Node} from '@revideo/2d';
import {paint} from './paint';
const images=['poses','acting','bed'].map(n=>{const img=new Image();img.src='/'+n+'.png';return img});
class Frame extends Node {
  tick=0;
  protected async draw(c:CanvasRenderingContext2D){
    await Promise.all(images.map(im=>im.complete?null:im.decode()));
    c.translate(-360,-640);c.scale(2,2);
    paint(c,this.tick,images);
  }
}
export default makeScene2D('Autumn', function* (view){
 const frame=new Frame({});
 view.add(frame);
 for(let i=0;i<266;i++){frame.tick=i;yield;}
});

