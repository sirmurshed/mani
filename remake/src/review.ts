import {makeScene2D,Node} from '@revideo/2d';
import {makeProject} from '@revideo/core';
import data from './review-data.json';
const sheets=data.map(d=>{const im=new Image();im.src=d.sheet;return im});
class Board extends Node{
 tick=0;
 protected async draw(c:CanvasRenderingContext2D){
   c.translate(-640,-360);
   const id=Math.floor(this.tick/30), t=this.tick%30, n=Math.floor(t*24/30);
   const d=data[id], [title,subtitle,body,how]=d.note,im=sheets[id];
   if(!im.complete)await im.decode();
   const ink='#182826', orange='#d6512c';
   function box(x,y,w,h,color){c.fillStyle=color;c.fillRect(x,y,w,h)}
   function text(s,x,y,size,color=ink,dir='rtl',bold=true){
     c.direction=dir;c.textAlign=dir==='rtl'?'right':'left';c.fillStyle=color;
     c.font=(bold?'bold ':'')+size+'px Tahoma,Arial';c.fillText(String(s),x,y)
   }
   function para(s,y,sz){
     let line='';
     c.font=sz+'px Tahoma,Arial';
     for(const word of s.split(' ')){
       if(c.measureText(line+' '+word).width>735){text(line,1224,y,sz,ink,'rtl',false);y+=36;line=''}
       line+=word+' ';
     }
     text(line,1224,y,sz,ink,'rtl',false)
   }
   box(0,0,1280,720,'#faf6ea');
   box(50,45,354,630,ink);
   c.drawImage(im,n%8*144,Math.floor(n/8)*256+20,144,236,54,49,346,622);
   text('بررسی حرکت    /    '+String(id+1).padStart(2,'0')+'    از    ۱۲',1224,74,22,orange);
   text(d.id+'   /   '+d.fps+' fps   /   '+(d.n/d.fps).toFixed(2)+' s',466,74,21,ink,'ltr');
   box(465,98,760,2,'#d7d4ca');text(title,1224,158,46);
   text(subtitle,1224,209,27,orange);para(body,257,23);
   text('پیشنهاد بازسازی',1224,403,25,orange);para(how,448,22);
   text('تغییر تصویر در طول کلیپ',1224,571,18);
   text((n/23*(d.n-1)/d.fps).toFixed(2)+' s',466,571,18,orange,'ltr');
   for(let j=0;j<d.n;j++){
     const x=466+j*758/d.n,h=Math.max(2,Math.sqrt(d.delta[j])*8);
     box(x,669-h,758/d.n+.25,h,j/d.n<=n/23?orange:'#a9b5b1')
   }
   box(466+n/23*758,587,3,87,ink)
 }
}
const reel=makeScene2D('Study',function*(view){
  const board=new Board({});view.add(board);
  for(let i=0;i<360;i++){board.tick=i;yield}
});
export default makeProject({name:'Study',scenes:[reel],settings:{shared:{size:{x:1280,y:720},range:[0,359/6]},rendering:{fps:6,exporter:{name:'@revideo/core/ffmpeg',options:{format:'mp4'}}},preview:{fps:6}}});
