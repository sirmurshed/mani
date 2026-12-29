// Sheet, quadrant (0..3, reading order), exposure in frames. No motion tweening.
export const drawings=[
 ['walk',0,2],['walk',1,2],['walk',2,2],['walk',3,2],
 ['A',0,2],['A',1,2],['A',2,2],['A',3,2],
 ['catch',0,1],['B',0,2],['catch',1,1],['B',1,2],['catch',2,1],['B',2,2],['catch',3,1],['B',3,5],
 ['wish',0,3],['C',0,3],['wish',1,2],['C',0,2],['C',1,2],['wish',2,1],['C',2,1],['C',3,3],['wish',3,2],
 ['D',0,2],['shock',0,2],['D',1,3],['shock',1,1],['D',2,2],['shock',2,1],['shock',3,1],['D',3,1],
 ['E',0,1],['E',1,2],['E',2,1],['E',3,1],
 ['F2',0,4],['F2',1,5],['F2',2,2],['F2',3,7],
 ['G',0,5],['slap',0,2],['G',1,2],['slap',1,2],['G',2,2],['slap',2,1],['slap',3,1],['G',3,11]
];
export const timeline=drawings.flatMap(([sheet,cell,n])=>Array(n).fill([sheet,cell]));
export const frames=timeline.length;
export const names=[...new Set(drawings.map(d=>d[0]))];
export function paint(ctx,art,f){
 const [sheet,cell]=timeline[f], img=art[names.indexOf(sheet)];
 const x=cell%2*Math.ceil(img.width/2),y=(cell>>1)*Math.ceil(img.height/2);
 ctx.imageSmoothingQuality='high';
 ctx.drawImage(img,x+2,y+4,466,827,0,0,720,1280);
 let text=f>=32&&f<41?'کاش یه کم':f>=41&&f<54?'بیشتر بریزه…':f>=86&&f<101?'گفتم یه کم!':'';
 if(!text)return;
 ctx.save();ctx.textAlign='center';ctx.textBaseline='middle';ctx.direction='rtl';
 ctx.font='40px Tahoma,Arial,sans-serif';
 let w=Math.ceil(ctx.measureText(text).width)+24;
 ctx.fillStyle='rgba(0,0,0,.53)';ctx.fillRect(360-w/2,937,w,67);
 ctx.fillStyle='#fff';ctx.shadowColor='#171313';ctx.shadowBlur=3;ctx.shadowOffsetY=3;
 ctx.fillText(text,360,967);ctx.restore();
}

