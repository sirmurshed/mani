// Reusable vector cels, in the 720 x 1280 coordinate system of Autumn-282.
export const frames=136;
export const sources=[85,92];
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
export function parseCel(parts){
 return parts.map(([hex,code,w,tile])=>['#'+hex,code.match(/M[^Z]+Z/g).map(d=>{
   const ns=d.match(/[\d.]+/g).map(Number),xs=ns.filter((_,k)=>k%2===0),ys=ns.filter((_,k)=>k%2);
   return {d,x:Math.min(...xs),y:Math.min(...ys),r:Math.max(...xs),b:Math.max(...ys)};
 }),w,tile]);
}
const cache=new Map();
function cel(n,tag,test,replace={}){
 const key=n+tag;
 if(!cache.has(key))cache.set(key,art[n].map(([color,ps,w,t])=>{
   const pick=ps.filter(p=>test(p,color,t));
   return pick.length?[replace[color]||color,new Path2D(pick.map(p=>p.d).join('')),w]:null;
 }).filter(Boolean));
 for(let [color,p,w] of cache.get(key))path(p,color,w,color);
}
function paper(tile,h=1280,alpha=1){group(()=>{c.globalAlpha=alpha;c.drawImage(tex,(tile-1)%2*627+5,Math.floor((tile-1)/2)*627+5,616,616,0,0,720,h)})}
// Four of the original leaf silhouettes, including the off-centre stems.
const leaves=[[331,830,412,889],[493,626,581,663],[452,874,523,913],[565,949,665,1010]];
function leaf(x,y,s,a,col=2,type=0,flip=1){
 if(type===4){
   group(()=>{
    path('M-28 1Q-36 -14 -29 -16L-17 -12Q-13 -31 -7 -28L2 -15Q18 -25 19 -20L16 -9Q35 -10 37 -4Q32 3 19 6Q25 23 14 19L5 14Q-2 30 -9 24L-16 13Q-34 22 -32 14Z',colors[col],Math.max(1.7,3.8/s));
    path('M-42 2L-19 0',null,Math.max(1.7,3.7/s))
   },x,y,s,a);return;
 }
 const [l,t,r,b]=leaves[type];
 group(()=>{
    c.scale(flip,1);c.translate(-(l+r)/2,-(t+b)/2);
    const key='blade'+type;
    if(!cache.has(key)){
      const ps=art[85].find(v=>v[0]===ink)[1].filter(p=>p.x>=l-2&&p.r<=r+2&&p.y>=t-2&&p.b<=b+2);
      const shape=ps.sort((a,b)=>(b.r-b.x)*(b.b-b.y)-(a.r-a.x)*(a.b-a.y))[0];
      cache.set(key,new Path2D(shape.d));
    }
    const p=cache.get(key);path(p,ink,0);
    // Inset the colour along the original irregular graphite contour.
    group(()=>{c.clip(p);path(p,colors[col],Math.max(4,8/Math.sqrt(s)))});
 },x,y,s,a)
}
function park(x,bare=false){
 box(0,0,720,1280,'#cbac9f');paper(1,510);
 box(0,496,720,800,'#cbac9f');
 path('M-3 496Q284 495 439 496L726 496',null,4.4);
 group(()=>{
   if(!bare)clip('M105 140H316V342L280 367L244 496H105Z',()=>cel(85,'tree',(p,h)=>h!== '#f7b783'&&p.y>100&&p.y<400&&p.x<292));
   else path('M183 495C190 453 207 399 183 328L159 270Q151 243 161 232Q168 278 194 298Q201 308 205 293L214 243L211 199Q214 191 219 200L225 240Q244 219 250 205Q256 206 246 230L225 255L218 328Q239 324 256 304L268 262Q279 253 273 284Q290 275 304 250Q314 254 299 278L272 308Q237 338 222 353Q198 400 211 495Z','#393333',4.6)
 },x-213);
}
const litter=[[35,624,1,.08,0,1],[190,735,.94,-.07,5,0],[347,609,.83,0,3,1],[550,745,1,-.28,3,1],[689,626,.91,.12,0,1],[842,706,.85,-.35,6,2],[985,616,.79,.42,3,0],[48,998,1.05,.14,3,3],[190,1108,.94,-.12,0,0],[343,849,1,0,0,0],[465,895,.93,-.12,2,2],[622,990,.97,.12,3,3],[810,864,.99,-.06,5,0],[981,1063,1.14,.28,3,3],[1120,924,1,0,0,2],[1260,818,.84,-.24,2,0],[1400,920,.94,.06,0,1],[1497,668,.95,-.2,3,0]];
function floor(f){
 const d=Math.min(f,14),scroll= d<12?d*56:616+[41,65,76][d-12];
 for(let [x,y,s,a,col,type] of litter){x-=scroll*(y<800?.73:1);if(x>-70&&x<790)leaf(x,y,s,a,col,type)}
}

// The first cat in the supplied model sheet. Coordinates relative to (218,130).
// Only a patch of coloured pencil grain is sampled. Every contour is a vector.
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
function walkingCat(f,palm,look){
 const stand=f>=14,t=f-14,k=f%4,pass=k%2,down=stand?0:pass?12:0;
 const cx=stand?349:350+(pass?2:0),cy=stand?446:433+down;
 // The passing foot clears the floor. The supporting paw travels with the ground.
 const foot=[
   [[294,740,271,749],[377,693,418,752]],
   [[372,676,370,751],[355,687,298,716]],
   [[378,689,418,752],[303,712,271,749]],
   [[355,687,298,716],[372,676,370,751]]
 ];
 const phase=stand?[[338,711,337,750],[361,710,362,749]]:foot[k];
 for(let j=0;j<2;j++){
   const [kx,ky,x,y]=phase[j];
   line('M'+(cx+(stand?(j?10:-10):(k===2?(j?-8:8):(j?8:-8))))+' '+(654+down*.4)+'L'+kx+' '+ky+'L'+x+' '+(y-4),7.5);
   group(()=>solid('M-4 -9L4 -10L16 0L-4 -1Z'),x,y,1,y<735?.96:0);
 }
 const tail=stand?sin(t*.38)*7:sin(.74*f)*7;
 line('M329 '+(649+down)+'C320 '+(721+down)+' 245 '+(722+tail)+' 258 '+(636+tail),5.9);
 group(()=>{
   const ax=stand?0:[-1,0,1,0][k];
   const hand=stand?[palm[0]-cx,palm[1]+5-cy]:[ax>0?-84:ax<0?86:45,166-Math.abs(ax)*22];
   if(stand){
     const [x,y]=hand;
     arm([[18,54],[x*.58+6,Math.min(143,y+23)],[x-10,y]],5.6);
     line('M'+(x-10)+' '+y+'Q'+x+' '+(y+5)+' '+(x+10)+' '+(y-3),5.5)
   }else arm([[19,59],[ax>0?-32:ax<0?54:36,105],hand],5.8);
   const h=stand?233:226-down*.37;
   solid('M-17 9L-24 30L-38 '+h+'L38 '+(h-1)+'L23 24L18 9Z');
   if(stand)arm([[-22,58],[-32,119],[-42,175]],5.5);
   else arm([[-19,55],[ax>0?34:ax<0?-51:-33,109],[ax>0?81:ax<0?-84:-43,169-Math.abs(ax)*23]],5.6);
   group(()=>catFace(stand&&[3,4].includes(t)?'blink':stand&&t<9?'up':'flat',stand&&t<10?1:0,3,0,stand?0:.45),0,0,.77,look);
 },cx,cy);
}
function intro(f){
 park(255-Math.min(f,14)*15);floor(f);
 const t=f-14;
 const look=[0,-.24,-.39,-.43,-.42,-.33,-.25,-.13,0,.1,.16,.12,.08,.08,.08,.08][t]||0;
 const palm=[[380,629],[404,604],[436,572],[451,547],[463,521],[467,515],[470,518],[471,520],[472,521],[473,525],[473,536],[471,526],[470,519],[470,520],[469,517],[467,514]][t];
 walkingCat(f,palm,look);
 if(f>=6){
   let u=clamp((f-6)/18);
   let x=593-120*u+(68-37*u*u)*sin(u*PI*4),y=-40+552*u-21*sin(PI*4*u),a=-.44+1.1*cos(u*PI*3.94);
   if(f>=24){x=palm[0]+3;y=palm[1]-18;a=[.33,.16,.12,.12,.12,.12][f-24]}
   leaf(x,y,.76,a,2,0)
 }
}


// Keep exactly the palm cues, anticipation, follow-through and cuts from v3.
function paws(x,y,s,left,right){
 for(const [side,[ex,ey,hx,hy,tip]] of [[-1,left],[1,right]]){
   arm([[x+side*26*s,y+51*s],[ex,ey],[hx,hy]],6.75*s);
   if(tip)line('M'+hx+' '+hy+'l'+tip[0]+' '+tip[1],6*s);
 }
}
function wish(f){
 paper(2);cel(92,'sun',p=>p.y>15&&p.b<485);
 const t=f-30,low=t>=11&&t<14,up=t>=14;
 const b=[6,0,0,0,0,3,7,9,7,5,0,102,150,150,0,28,0,24,0,28,0,24,0,24,0,24][t];
 const x=363+(up?[0,-4,3,0][t%4]:0),y=617+b,s=2.54;
 const lip=[0,0,0,0,0,2,2,1,0,4,0,2,4,4,1,1,1,4,2,2,2,2,2,4,2,4][t];
 const eyes=t===4?'blink':low?'smile':up&&t>16?'smile':up?'up':'flat';
 if(!up){
   const handY=t<11?630+b:t===11?758:797;
   paws(x,y,s,[161,972+b,143,676+b,[31,1]],[588,933+b,576,handY,[65,-3]]);
 }else{
   const swing=b*.65;
   paws(x,y,s,[170,676+swing,63,521+swing,[-27,-14]],[535,642+swing,636,488+swing,[27,-18]]);
 }
 group(()=>{
   torso();group(()=>catFace(eyes,lip,up?0:1.6,low?.18:0,up?.38:0),0,0,1,low?.09:up?-.048:.035)
 },x,y,s);
 if(t<11)leaf(609,590,1.55,-.24+.07*sin(t),2,0);
 else {
   const u=t-11;
   if(u<9)leaf([592,590,590,609,633,656,671,660,617][u],[717,757,757,387,247,133,57,-5,-69][u],1.45,-.4+.68*u,2,0)
 }
}
function storm(f){
 const j=f-66,shock=j>=0;
 const x=shock?353+[-3,4,0,0,0,0,1,-2,4,-3][j]:353;
 const y=shock?542+[22,4,0,0,0,0,0,0,4,10][j]:581+[0,8,26,23,20,24,28,6,3,0][f-56];
 const s=2.82;
 if(!shock){
   const dy=y-581;
   paws(x,y,s,[156,676+dy,55,484+dy,[-36,-22]],[556,666+dy,667,461+dy,[29,-22]]);
 }else{
   const shiver=[10,-15,0,0,0,0,-4,8,-9,10][j];
   paws(x,y,s,[142,910+shiver,83,640+shiver,[14,-35]],[573,878-shiver,630,584-shiver,[-12,-33]]);
 }
 group(()=>{
   torso();
   catFace(shock||f===65?'panic':f<63?'smile':'up',shock?(j>1&&j<5?1:3):f>=58&&f<63?2:1,0,shock?.13:0,shock?-.55:.4)
 },x,y,s)
}
function crush(){
 paws(353,956,3.7,[159,1193,69,933,[-26,-51]],[561,1170,660,899,[32,-34]]);
 group(()=>{
   torso();catFace('panic',3,0,1,2.3)
 },329,969,3.85,-.085)
}

function rain(f,front){
 const t=f-55;
 for(let i=0;i<38;i++){
    if((i%5===0)!==front)continue;
    const age=t-i*.54;
    if(age<0)continue;
    const x=rand(i)*800-40+66*sin(age*.54+3*i)-age*3;
    const y=age*(41+rand(i+90)*34)-45-16*cos(age*.62);
    if(front&&y>463&&y<691&&x>253&&x<479)continue;
    leaf(x,y,(front?1.14:.72)+rand(50+i)*.37,sin(age*.51+i)*1.6-age*.12,i%7,i%3);
 }
}
function cascade(y){
 box(0,0,720,Math.max(0,y-76),'#814936');
 for(let j=-4;j<12;j++){
    const v=y-1100+j*91;
    if(v< -170)continue;
    for(let i=-1;i<7;i++){
      const n=j*8+i+59;
      leaf(i*155+rand(n)*64,v+rand(n+78)*46,2.95+rand(n+3)*1.1,rand(n+9)*2-1,[1,3,0,4,5,0,1,6][(i+j+1)%8],n%3===0?3:4);
    }
 }
}

function downpour(f){

 box(0,0,720,1280,'#daf5fa');rain(f,false);
 if(f<76)storm(f);
 rain(f,true);
 if(f>=71)cascade([0,47,105,192,292,916,1121,1460][f-71]);
 if(f===76||f===77)group(crush,0,f===76?0:196);
}


function mound(back,detail=false){
 if(back)path('M169 766Q330 527 554 771Z','#864b32',3);
 // A stable heap drawn in depth order. Rows straddle the emerging head.
 for(let j=back?0:3;j<(back?3:6);j++){
   let size=[1,2,3,3,4,4][j];
   for(let i=-size;i<=size;i++){
     let k=i+9*j+5,x=360+42*i+(j%2?7:-9);
     let y=651+j*22+14*rand(k)+i*i*1.72+(detail&&!back?18:0);
     leaf(x,y,1.08+rand(104+k)*.56,rand(k+5)*2.1-.85,[0,3,4,1,6,0,5,4,2,0,1][k%11],k%5===1?3:k%4===0&&!detail?0:4);
   }
 }
}

function head(x,y,scale,mode,lip,tilt=0){
 // Same world-space cat appears first in the wide and then in the camera push-in.
 group(()=>{
   torso(50,200);catFace(mode,lip,0,0,0)
 },x-9,y,scale*2.81,tilt)
}
function legs(t){
 const y=696+Math.max(0,t-6)*32;
 for(let side of [-1,1]){
   const j=t+(side<0?0:2);
   group(()=>{
     line('M0 19L1 -128',10);
     solid(side===-1?'M5 -119L6 -131L-19 -135L-4 -120Z':'M-5 -119L-6 -131L19 -135L4 -120Z')
   },360+side*27,y,1,side*(.42+.32*sin(j*1.7)));
 }
 group(()=>line('M0 22C-14 -73 77 -71 60 -12',7),359,y,1,.26*sin(t*1.2));
}
function aftermath(f){
 const t=f-79;park(119,true);floor(14);
 const drop=[34,-10,5,0,0][t]||0;
 group(()=>{
   mound(true);
   clip('M128 470H610V737H128Z',()=>{ if(t<13)legs(t);
   if(t>=13)head(354, [779,748,707,663,626,612,619,624,624,624,624,624,624][t-13],.41,t===20?'blink':'flat',0,-.07); });
   mound(false);
 },t<4?[2,-3,1,0][t]:0,drop);
 if(t<9)for(let i=0;i<13;i++){
    const u=t/8;
    leaf(355+(i%2?-1:1)*(50+107*rand(i+11)+u*(118+116*rand(i))),723+u*137*rand(i+8)-4*u*(1-u)*(75+224*rand(28+i)),.72+rand(i)*.53,i+u*6,i%7,i%3);
 }
 if(t>=9)for(let i=0;i<5;i++)leaf(45+144*i,814+rand(i)*67,.81+.28*rand(i),i*.25,i%7,i%3);
 if(t>=3&&t<11&&t%3!==0){
   path(t%2?'M149 678Q106 698 112 734 M133 667Q89 686 95 712 M565 669Q598 689 598 719':'M159 671Q121 680 110 716 M572 669Q601 681 609 704 M586 653Q615 669 621 687',null,4);
 }
 if(t>=14&&t<21){let j=t-14;leaf(365+19*j,648-j*45+j*j*7,1,j*.83,4,0)}
}
function close(f){
 const t=f-105,hit=t>=20;
 paper(1,1510);
 const zoom=1+.0035*Math.min(15,t);
 group(()=>{
    c.translate(-360,-720);
    group(()=>{
      c.translate(0,0);box(0,750,720,540,'#884e31');
      for(const row of [[0,674,3.8,.4,3],[151,732,3.85,-.13,4],[554,715,3.74,.35,1],[728,660,3.4,.15,6]])leaf(...row,4);
    },258,478.47,1/3.54);
    head(356,627+(hit?[15,8,2,0][t-20]||0:0),.41,
       t===2||t===19?'squint':t>13&&t<19?'glance':'flat',
       [0,0,3,4,0,1,4,0,0,3,4,0,3,3,0,0,0,0,1,1][t]||0,-.07);
    group(()=>{
      path('M-80 914Q350 764 799 898V1400H-80Z','#a44f35',0);
      for(const row of [[-25,866,4.2,-.44,2],[145,888,4,.78,3],[369,837,4,.29,1],[581,851,4.2,-.31,4],[765,777,4.65,.55,2],[44,1021,4.49,.18,0],[291,1044,4.65,-.14,4],[594,1036,4.5,.36,3],[782,1035,3.94,.04,5],[64,1242,5,.3,2],[382,1246,5.51,.64,5],[721,1200,5,-.4,1]])leaf(...row,4);
    },258,478.47,1/3.54);
 },360,855,3.54*zoom);
 if(t>=9){
   const u=clamp((t-9)/11);
   const x=hit?373:714-340*u+90*sin(2*PI*u),y=hit?538+([47,-9,5,0][t-20]||0):-100+647*u;
   leaf(x,y,hit?2.45:1.55+.87*u,hit?.69+([.32,-.1,.02][t-20]||0):u*5.7+1.24,5,0);
   if(t===20)path('M169 435L203 462M162 506L196 510M530 436L558 409M534 489L581 475',null,6);
 }
}
function caption(f){
 const text=f>=35&&f<44?'کاش یه کم':f>=44&&f<58?'بیشتر بریزه…':f>=106&&f<122?'گفتم یه کم!':'';
 if(!text)return;
 group(()=>{
    c.direction='rtl';c.textAlign='center';c.textBaseline='middle';c.font='42px Tahoma,Arial,sans-serif';
    const w=Math.ceil(c.measureText(text).width)+29;
    box(360-w/2,938,w,66,'rgba(0,0,0,.50)');
    c.fillStyle='#fffcf8';c.shadowColor='#080708';c.shadowOffsetY=3;c.shadowBlur=2;c.fillText(text,360,966);
 });
}
export function paint(ctx,assets,sheet,f){
 c=ctx;art=assets;tex=sheet;c.save();c.lineJoin=c.lineCap='round';
 if(f<30)intro(f);
 else if(f<56)wish(f);
 else if(f<79)downpour(f);
 else if(f<105)aftermath(f);
 else close(f);
 group(()=>{c.globalCompositeOperation='multiply';paper(4,1280,.16)});
 caption(f);c.restore();
}
