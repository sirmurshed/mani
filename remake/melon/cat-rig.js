const ink='#09090c';
const colors=['#985738','#b9633e','#e8bf69','#814936','#dd8849','#a44f35','#f1b85a'];
const PI=Math.PI, sin=Math.sin,cos=Math.cos,clamp=x=>Math.max(0,Math.min(1,x));
function rand(i){let a=sin(i*137.621+61.42)*72165.77;return a-Math.floor(a)}
let c,art,tex;
function group(fn,x=0,y=0,s=1,angle=0){c.save();c.translate(x,y);c.rotate(angle);c.scale(s,s);fn();c.restore()}
function path(d,fill=null,w=4,edge=ink){let p=typeof d==='string'?new Path2D(d):d;if(fill){c.fillStyle=fill;c.fill(p,'evenodd')}if(w){c.lineWidth=w;c.strokeStyle=edge;c.stroke(p)}}
function box(x,y,w,h,color){c.fillStyle=color;c.fillRect(x,y,w,h)}
function clip(d,fn){group(()=>{c.clip(new Path2D(d));fn()})}
function oval(x,y,a,b,color=ink,w=0){let p=new Path2D();p.ellipse(x,y,a,b,0,0,2*PI);path(p,color,w)}
let fur;
const cream='#fffaf0',brown='#190f0a';
export async function loadFur(url){
 const img=new Image();img.src=url;await img.decode();
 const surf=document.createElement('canvas');surf.width=112;surf.height=232;
 const g=surf.getContext('2d');
 for(let i of [-1,1])for(let j of [-1,1]){
   g.setTransform(i,0,0,j,56,116);
   g.drawImage(img,190,274,56,116,0,0,56,116)
 }
 fur=g.createPattern(surf,'repeat');
}
function solid(d){path(d,fur,0)}
function line(d,w,col=fur){path(d,null,w,col)}
function catFace(eyes='flat',lip=0,turn=0,ear=0,wind=0){
 const a=ear*16;
 solid('M-30 29L'+(-17-a)+' '+(-90+ear*18)+'L3 -24L23 -24L'+(38+a)+' '+(-90+ear*18)+'L55 5L30 30L22 36L-27 35Z');
 // Three whiskers per cheek diverge from a single point.
 group(()=>{
   for(const side of [-1,1]){
    const x=side===-1?-21:36,tip=side===-1?-84:103;
    for(let k=-1;k<=1;k++)line('M'+x+' '+(20+k*1.3)+'L'+(tip-k*1.8)+' '+(25+k*9+wind*7),1.26,brown)
   }
 });
 group(()=>{
   for(let j=0;j<2;j++){
     group(()=>{
       if(eyes==='blink'||eyes==='squint')line('M-13 3Q-2 2 13 3',1.6,cream);
       else if(eyes==='smile')line('M-13 5Q-2 -7 12 5',2.3,cream);
       else {
         const high=eyes==='panic'?16:eyes==='up'?9:eyes==='glance'?4:0;
         const d='M-16 -1Q-1 '+(-1-high*2)+' 16 -1Q11 '+(9+high*.75)+' 1 '+(9+high*.5)+'Q-10 '+(9+high*.5)+' -16 -1Z';
         path(d,cream,0);
         const dx=eyes==='glance'?6:eyes==='up'?3:eyes==='panic'?1:turn?5:0;
         clip(d,()=>oval(dx,eyes==='panic'?-9:eyes==='up'?-5:0,eyes==='panic'?2.8:3.25,eyes==='panic'?5.5:5,brown));
       }
     },j?32:-3,j?-1:0,1,j?-.05:0);
   }
   path('M13 9L23 8L18.5 20Z',cream,0);
   if(lip===1)oval(18,25,2.6,3.5,cream);
   if(lip===2)path('M9 22Q17 25 27 21Q20 38 9 22Z',cream,0);
   if(lip===3)path('M10 28Q14 18 18 23Q24 18 26 28Z',cream,0);
   if(lip===4)line('M12 23Q18 29 25 23',1.6,cream);
 },turn,-1);
}
function torso(w=50,h=312){
 solid('M-28 6L-31 28L-'+w+' '+h+'L'+w+' '+(h-1)+'L30 28L27 6Z');
}
function arm(points,w=7){
 const [[x,y],[u,v],[a,b]]=points;
 line('M'+x+' '+y+'L'+u+' '+v+'L'+a+' '+b,w);
}

export function begin(ctx){c=ctx;c.lineJoin=c.lineCap="round"}
export {group,path,box,line,arm,solid,catFace,oval};
