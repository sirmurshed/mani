// Every entry is drawn from vector primitives. No source video decoder is used.
let texture;
export async function paper(){
 if(!texture){
   const image=new Image();
   image.src='/art/paper.png';
   texture=image.decode().then(()=>image);
 }
 return texture;
}
export function paintCell(ctx,index,parts,sheet){
 ctx.save();
 ctx.lineJoin='round';
 const field=(tile,h=1280)=>{
    const x=(tile-1)%2*627, y=Math.floor((tile-1)/2)*627;
    ctx.drawImage(sheet,x+5,y+5,616,616,0,0,720,h);
 };
 for (const [hex,code,sw,tile] of parts){
   const p=new Path2D(code);
   ctx.fillStyle=ctx.strokeStyle='#'+hex;
   ctx.fill(p,'evenodd');
   if(sw){ctx.lineWidth=sw;ctx.stroke(p)}
   if(tile){
     ctx.save();ctx.clip(p,'evenodd');
     ctx.globalAlpha=tile===3?.64:.93;
     field(tile,tile===1?(index<27?855:510):1280);
     ctx.restore();
   }
 }
 // Fixed-position tooth is subtle so it doesn't jitter between consecutive holds.
 ctx.globalCompositeOperation='multiply';
 ctx.globalAlpha=.16;field(4);
 ctx.restore();
}

export function extractPaths(xml){
 const doc=new DOMParser().parseFromString(xml,'image/svg+xml');
 if(doc.querySelector('parsererror'))throw Error('Invalid cell vector file');
 return [...doc.querySelectorAll('path')].map(e=>{
   const fill=e.getAttribute('fill');
   return [fill.startsWith('#')?fill.slice(1):e.dataset.paint,e.getAttribute('d'),Number(e.getAttribute('stroke-width')),Number(e.dataset.tile)];
 });
}
export async function drawCel(ctx,index){
 const key=String(index).padStart(3,'0');
 const [xml,img]=await Promise.all([fetch('/svg/'+key+'.svg').then(r=>r.text()),paper()]);
 paintCell(ctx,index,extractPaths(xml),img);
}
