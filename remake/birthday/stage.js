import {begin,group,path,box,line,solid,oval,catFace,arm,loadFur} from '../sculpt-v2/cat-rig.js';
export const frames=83;
let c,tex,ready;
const {sin,cos,PI}=Math,ink='#130e10',white='#fffcf2';
const L=(d,w=4,h=ink)=>line(d,w,h);
const P=(d,h,w=4)=>path(d,h,w,ink);
const field=h=>box(-120,-120,1000,1640,h);
const inRange=(f,a,b)=>a<=f&&f<b;
function paper(tile,h=1280,alpha=1){
 group(()=>{c.globalAlpha=alpha;c.drawImage(tex,(tile-1)%2*627+5,Math.floor((tile-1)/2)*627+5,616,616,0,0,720,h)})
}
function air(f,x,y,s,rev=false){
 group(()=>{
   if(rev)c.scale(-1,1);
   const k=f%3;
   const d=[
    'M8 -2Q76 -15 159 -4Q197 2 216 -13 M33 14Q96 9 166 32 M57 -24Q91 -34 184 -25',
    'M1 0Q62 5 113 -3T238 0M18 10Q91 5 172 26T227 14 M92 -19Q182 -11 197 -30',
    'M6 -3Q72 -9 114 -5T222 -9 M42 13Q140 9 193 35 M73 -25Q160 -19 187 -44'
   ][k];
   L(d,4.7/s,white);
   if(rev)L(k===0?'M35 32Q159 59 201 107M108 -45L239 -94':'M58 31Q185 65 247 68M58 -45Q143 -58 210 -103',4/s,white)
 },x,y,s)
}
function smoke(t,x,y,size){
 if(t<0||t>15)return;
 group(()=>{
   c.globalAlpha=Math.min(1,(16-t)/6);
   const h=Math.floor(t)%4;
   L(['M0 0Q-26 -21 2 -49T-3 -104Q-27 -121 11 -148','M0 0Q-11 -24 11 -52T-7 -110Q-23 -125 23 -154','M0 0Q22 -23 -5 -56T11 -111Q35 -133 0 -151','M0 0Q29 -29 -14 -55T7 -115Q29 -135 -9 -159'][h],4,white)
 },x,y-t*4,size*(.43+.06*t))
}
function face(x,y,s,r,eyes,lip,cheeks=0,puff=false,ears=0){
 group(()=>{
   if(cheeks>0){
     oval(-17,15,14+cheeks*21,14+18*cheeks,ink);
     oval(41,15,15+cheeks*20,13+22*cheeks,ink)
   }
   catFace(eyes,lip,eyes==='glance'?3:eyes==='flat'?0:1.6,ears,puff?1.4:0);
   if(puff){
     solid('M15 22Q39 20 57 16L56 35Q44 32 17 33Z');
     oval(53,26,4.4,6,white);oval(54,26,2,4,ink)
   }
 },x,y,s,r)
}

const jacket='#45514b',cream='#fff0c8',jam='#ed5550';
const at=(f,keys)=>keys.findLast(k=>f>=k[0]).slice(1);
function room(f){
 field('#61999e');
 // The bunting makes a low arc over the table.
 const cord='M-12 103Q340 244 737 85';
 for(const [x,y,a,col] of [[35,120,.31,'#ffb34e'],[151,151,.21,'#ef6c59'],[270,169,.085,'#f8dc7d'],[390,171,-.08,'#8f9beb'],[516,154,-.21,'#f69e79'],[641,119,-.31,'#fcdb77']]){
  group(()=>P('M-34 0L-5 89L38 -2Z',col,3.8),x,y,1,a+.017*sin(f*.38+x))
 }
 L(cord,4);
}
function fork(x,y,a,s=1){
 group(()=>{
   P('M-5 30L-4 -44Q-22 -47 -20 -70L-19 -103L-14 -104L-12 -70L-5 -70L-3 -104H1L3 -70L10 -69L13 -104H18L19 -68Q19 -50 5 -44L6 30Q-1 35 -5 30Z','#d4e4e6',3.3);
   L('M-2 -41L-2 -14',1.8,white)
 },x,y,s,a)
}
function cake(x,y,s=1){
 group(()=>{
  P('M-178 110Q-180 85 -12 84Q174 84 179 110C173 169 -170 166 -178 110Z','#9ba6bd',4.4);
  oval(0,110,178,31,'#f8f2e7',4);
  P('M-142 1H140L141 108C104 133 -78 139 -143 106Z','#904b33',4);
  P('M-142 52Q-33 86 141 53V77Q-3 110 -142 77Z',cream,3.7);
  P('M-144 2Q-134 -32 7 -32Q132 -34 145 -3L145 31Q144 52 128 41Q116 26 104 42Q101 69 84 60C68 56 93 27 56 39Q27 48 7 39Q-12 39 -16 53C-16 82 -43 80 -42 56Q-43 35 -72 40Q-111 46 -111 24Q-129 25 -128 40Q-130 55 -146 43Z',cream,4.2);
  L('M-142 -2C-136 24 83 36 144 0',3);
  for(const [u,v] of [[-98,-1],[-69,9],[-46,-9],[21,11],[43,-8],[102,2],[5,-15]])L('M'+u+' '+v+'l7 -4',4,u<0?jam:'#81523b');
  // The same cherry reappears later in the child's wish.
  group(()=>{
    P('M-1 -39C-8 -49 -33 -43 -27 -22C-20 1 11 4 22 -17Q33 -44 3 -39Z','#eb4846',4);
    L('M0 -34Q6 -69 27 -75',4);
    L('M-16 -32l-4 7',4,white)
  },85,-7);
  for(const [u,v] of [[-100,-11],[-69,-18],[113,-4]]){
   group(()=>P('M-16 -2Q-21 -10 -10 -15Q-11 -22 5 -30Q3 -20 11 -18Q24 -7 14 -2Q3 3 -16 -2Z','#fffbea',3.1),u,v,.85)
  }
 },x,y,s)
}
function candle(x,y,r=0,s=1){
 group(()=>{
  P('M-14 -5L-17 -126Q-2 -131 15 -126L16 -4Q3 3 -14 -5Z','#fff9da',3.8);
  P('M-14 -14L-14 -31L14 -51L14 -34Z M-15 -57V-74L13 -93L14 -76Z M-15 -98V-114L1 -126H13L14 -118Z','#ef594e',0);
  L('M-16 -124Q4 -119 14 -125M0 -123Q1 -137 -4 -145',3.3)
 },x,y,s,r)
}
function light(f,x,y){
 if(f<27)return;
 if(f>=43){
  smoke(f-43,x,y,1.05);oval(x,y+1,3.1,3.1,'#da6943');
  return
 }
 const shapes=['M0 0C-51 -12 -3 -59 -7 -92C22 -62 44 -12 0 0Z','M0 0C-50 -13 1 -58 5 -88C7 -51 53 -15 0 0Z','M0 0C-39 -13 -14 -50 -3 -84C-3 -55 48 -13 0 0Z'];
 const d= f===40?'M0 0C-28 -18 15 -72 46 -75Q33 -52 25 -25Q10 1 0 0Z':f===41?'M0 0C-4 -41 63 -21 111 -50Q81 -15 29 -6Q9 4 0 0Z':f===42?'M0 0Q2 -21 62 -15Q35 -1 0 0Z':shapes[[0,2,1,1,0,2][f%6]];
 group(()=>{
   P(d,'#ffce17',3.8);
   if(f<40)P('M1 -4Q-16 -8 3 -42Q18 -8 1 -4Z','#fb7740',0);
   if(f===28||f===29)for(let k=-2;k<=2;k++)group(()=>L('M0 -55L0 -72',3.7,cream),0,-44,1,k*.73)
 },x,y,f===27?.49:f===28?1.19:1)
}
// The hood moves with the face. The shoulders move independently of the chin.
function hood(x,y,s,r,eyes,lip,cheeks=0,puff=false,ear=0){
 group(()=>{
  P('M-48 21C-83 -17 -56 -64 0 -57Q56 -55 54 -4Q54 27 24 61Q8 38 -32 34Z',jacket,2);
  P('M-33 2Q-34 -42 12 -51C58 -36 49 14 24 58Q-33 32 -33 2Z',ink,2);
  solid('M-29 -6L40 -6L23 52L-31 16Z');
  face(0,0,1,0,eyes,lip,cheeks,puff,ear)
 },x,y,s,r)
}
function sleeve(d,w){
 L(d,w+8);L(d,w,jacket)
}
function table(){
 P('M-80 755Q356 742 824 750V914H-80Z','#cd8b55',4);
 P('M-60 882L798 873V1410H-60Z','#aa5d3b',5);
 L('M-6 922L745 915',4.4)
}
function forkHand(x,y,a,s=1){
 fork(x,y,a,s);
 group(()=>{
    solid('M-18 17C-29 5 -20 -16 -7 -17L9 -16Q22 -11 17 6Q14 21 -18 17Z');
    L('M11 -9Q5 -4 1 -5M13 -1L4 2',1.7,'#785445')
 },x,y,s,a)
}

// The offscreen guest places the candle, then strikes a match as the narrator says "lit it".
function guest(f){
 if(f>=11&&f<24){
   const [x,y,a]=at(f,[[11,807,528,-.54],[12,685,439,-.31],[13,568,467,.14],[14,508,510,.025],[15,500,583,.002],[16,500,674,0],[17,500,653,0],[18,500,665,0],[19,500,665,0],[20,500,665,0]]);
   if(f<19)candle(x,y,a);
   const u=x+85*sin(a)+[0,23,84,180,255,325][Math.max(0,f-18)],v=y-85*cos(a)-Math.max(0,f-18)*22;
   group(()=>{
    P('M31 -19Q46 -27 71 -17L280 12L268 56L67 14L18 17Z','#ffb18a',4);
    P('M48 -18Q27 -25 -6 -20Q-21 -10 -10 -7Q-19 0 -9 5Q-13 19 13 18L47 14','#ffb18a',4);
    L('M-10 -7L9 -6M-9 5L4 5',2.8);
    P('M76 -22L300 -5L300 74L72 25Z','#8a9bda',4)
   },u,v,1,a*.35)
 }
 if(f>=24&&f<=33){
   const [x,y]=at(f,[[24,723,557],[25,612,496],[26,527,509],[27,495,519],[28,496,518],[29,543,513],[30,625,455],[31,698,460],[32,778,461]]);
   group(()=>{
     L('M0 0L114 42',9);L('M0 0L114 42',4,'#ffe6b4');
     oval(-2,0,9,6,'#6f3128',3);
     if(f<=29)P('M-2 2C-29 -6 3 -32 -11 -52C13 -37 18 -8 -2 2Z','#ffbd26',3);
     P('M99 24Q113 9 134 24L179 27L292 40L281 81L137 65Q87 70 82 44Q73 35 99 24Z','#ffb18a',4);
     L('M86 47Q111 46 109 34M99 59L116 50',2.7)
   },x,y)
 }
}
function opening(f){
 room(f);
 const [x,y,r]=at(f,[
  [0,192,486,.055],[3,208,499,.13],[5,215,515,.145],[7,203,505,.08],[9,193,497,.045],[11,193,497,.045],
  [13,200,481,-.059],[15,202,487,-.042],[16,214,508,.12],[17,215,500,.05],[19,213,491,.024],
  [24,205,486,-.024],[27,191,469,-.123],[28,178,457,-.19],[29,189,475,-.12],[31,204,491,-.035],[33,202,490,-.035],
  [34,182,506,.057],[35,176,473,-.09],[36,170,461,-.11],[37,165,456,-.13],[39,211,456,-.04],
  [40,300,478,.056],[41,313,483,.043],[42,317,488,.037],[43,328,492,.023],[44,329,501,.06],[46,293,505,.085],[47,276,489,.017],[49,277,489,.017]
 ]);
 const breath=inRange(f,35,40),puff=inRange(f,40,46);
 const j=f===16||f===28||f===34||f===49;
 const e=j||puff||breath?'blink':f===27||f===29||f===47?'panic':inRange(f,12,16)?'up':'glance';
 const [fx,fy,angle]=at(f,[[0,78,610,-.19],[4,72,579,-.23],[6,66,562,-.29],[8,73,578,-.22],[11,75,586,-.19],[16,87,631,.13],[18,86,607,.06],[27,64,603,-.16],[28,48,597,-.37],[30,72,599,-.07],[33,80,610,.16],[35,77,631,.15],[40,58,715,-.42],[46,84,693,.03],[48,111,673,.35]]);
 const lean=(x-190)*.66,sh=193+lean;
 sleeve('M'+(sh+45)+' '+(y+107)+'Q342 606 334 762',48);
 P('M'+(x-66)+' '+(y+69)+'Q'+(x-127)+' '+(y+85)+' 84 831L313 823Q'+(sh+121)+' '+(y+100)+' '+(x+64)+' '+(y+64)+'Z',jacket,4.7);
 sleeve('M'+(sh-62)+' '+(y+145)+'Q'+(sh-69)+' 746 83 743Q51 743 '+fx+' '+(fy+14),46);
 forkHand(fx,fy,angle);
 hood(x,y,1.94,r,e,breath?1:f===8||f===9?4:j?1:0,breath?(f===35?.23:f===39?.36:.85):0,puff);
 table();
 const cx=at(f,[[0,906],[1,781],[2,650],[3,552],[4,483],[5,476],[6,494],[7,501],[8,500]])[0];
 cake(cx,665);
 if(f===2||f===3)L('M319 803L256 805M412 830L330 831',3,'#894535');
 if(f===4||f===5)L('M300 788l-28 -29M302 812l-59 -4M307 825l-24 13',4,ink);
 if(f>=19)candle(500,665);
 guest(f);
 if(f===16||f===17)L('M454 650l-17 -12M451 663l-24 0M539 653l14 -17',3.6);
 light(f,496,520);
 if(puff)air(f,x+109,y+53,(527-x-109)/210);
}
function question(f){
 paper(2);
 const [x,y,a]=at(f,[[51,197,492,.127],[53,206,512,.118],[54,190,475,-.015],[55,186,471,-.02],[57,194,482,.01],[60,203,492,.057],[62,203,492,.057],[63,211,505,.1],[64,211,516,.1],[65,200,476,-.047],[67,197,478,-.047],[70,194,485,-.061],[74,194,485,-.061],[76,197,481,-.062]]);
 const turn=f>=64;
 const eyes=[54,63,64,75].includes(f)?'blink':turn?'flat':f>=55&&f<=58?'panic':'glance';
 const [u,v,r]=at(f,[[51,330,847,.07],[53,355,827,.25],[54,394,768,.52],[55,409,704,.77],[56,415,694,.8],[59,415,699,.83],[61,394,721,.78],[63,385,756,.69],[65,402,691,.82],[66,409,683,.88],[69,405,698,.91],[74,405,698,.91],[76,398,715,.99]]);
 P('M88 604Q-34 646 -58 1380L417 1368Q416 739 316 593Z',jacket,5);
 L('M86 757Q11 884 -1 1190',5);
 group(()=>{
   P('M-48 21C-83 -17 -56 -64 0 -57Q56 -55 54 -4Q54 27 24 61Q8 38 -32 34Z',jacket,1.7);
   P('M-33 2Q-34 -42 12 -51C58 -36 49 14 24 58Q-33 32 -33 2Z',ink,1.8);
   solid('M-29 -6L40 -6L23 52L-31 16Z');
   const fold=f>=65&&f<=75;
   if(fold){
     c.save();
     c.clip(new Path2D('M-150 -72H-2V-125H150V150H-150Z'));
   }
   face(0,0,1,0,eyes,turn?0:1,0,false,0);
   if(fold){
     c.restore();
     solid(f===65||f===75?'M-21 -69L-13 -69L-25 -85L-31 -78Z':'M-22 -68L-11 -68L-24 -79L-40 -69L-24 -72Z')
   }
 },x,y,3.55,a);
 const gripY=v+(turn?46:22);
 sleeve('M312 779Q321 930 369 930Q415 928 '+u+' '+(gripY+27),80);
 forkHand(u,gripY,r,1.52);
 group(()=>{cake(0,0);candle(0,0)},632,923,2.38);
 smoke((f-51)*.35+1,623,578,1.85);
 if(inRange(f,54,60)){
  group(()=>{L('M-32 -31C-22 -83 60 -68 35 -17Q24 1 4 9L2 33',9);oval(2,56,6.6,7,ink)},481,281,f===54?1.31:1,.22)
 }
}
function caption(f){
 const t=at(f,[[0,'کیک آوردیم'],[11,'شمع گذاشتیم'],[23,'روشنش کردیم'],[39,'فوت کردیم'],[47,''],[51,'خب چرا اصلاً'],[60,'از همون اول'],[66,'روشنش کردیم؟'],[80,'']])[0];
 if(!t)return;
 group(()=>{
   c.direction='rtl';c.textAlign='center';c.textBaseline='middle';c.font='42px Tahoma,Arial,sans-serif';
   const w=Math.ceil(c.measureText(t).width)+29;
   box(360-w/2,946,w,66,'rgba(20,12,10,.78)');
   c.fillStyle='#fffcf8';c.shadowColor='#080708';c.shadowOffsetY=3;c.shadowBlur=2;c.fillText(t,360,974)
 })
}
export async function paint(ctx,f,subtitles=true){
 if(!ready){
  tex=new Image();tex.src='/art/paper.png';
  ready=Promise.all([tex.decode(),loadFur(new URL('../leaf-cat/reference.jpg',import.meta.url).href)])
 }
 await ready;c=ctx;begin(c);c.save();
 try{
  if(f<51)opening(f);else question(f);
  group(()=>{c.globalCompositeOperation='multiply';paper(4,1280,.16)});
  if(subtitles)caption(f)
 }finally{c.restore()}
}
