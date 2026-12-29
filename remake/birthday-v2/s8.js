import {present} from './present.js';
import {pose} from '../weather-v2/poses.js';

import {begin,group,path,box,line,solid,oval,catFace,loadFur} from '../sculpt-v2/cat-rig.js';
export const frames=90;
let c,tex,ready;
const {sin,cos}=Math,ink='#130e10',white='#fffcf2';
const L=(d,w=4,h=ink)=>line(d,w,h);
const P=(d,h,w=4)=>path(d,h,w,ink);
const field=h=>box(-120,-120,1000,1640,h);
function paper(tile,h=1280,alpha=1){
 group(()=>{c.globalAlpha=alpha;c.drawImage(tex,(tile-1)%2*627+5,Math.floor((tile-1)/2)*627+5,616,616,0,0,720,h)})
}
const cream='#fff0c8',jam='#ed5550';
const at=(f,keys)=>keys.findLast(k=>f>=k[0]).slice(1);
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
  },85,-7,s===.843?.71:1);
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
 const shapes=['M0 0C-51 -12 -3 -59 -7 -92C22 -62 44 -12 0 0Z','M0 0C-50 -13 1 -58 5 -88C7 -51 53 -15 0 0Z','M0 0C-39 -13 -14 -50 -3 -84C-3 -55 48 -13 0 0Z'];
 const d= f===40?'M0 0C-28 -18 15 -72 46 -75Q33 -52 25 -25Q10 1 0 0Z':f===41?'M0 0C-4 -37 46 -20 66 -43Q54 -15 27 -6Q9 4 0 0Z':f===42?'M0 0Q2 -21 62 -15Q35 -1 0 0Z':shapes[[0,2,1,1,0,2][f%6]];
 group(()=>{
   P(d,'#ffce17',3.8);
   if(f<40)P('M1 -4Q-16 -8 3 -42Q18 -8 1 -4Z','#fb7740',0);
   if(f===28||f===29)for(let k=-2;k<=2;k++)group(()=>L('M0 -55L0 -72',3.7,cream),0,-44,1,k*.73)
 },x,y,f===27?.49:f===28?1.19:1)
}
// Match the slim silhouette from the model sheet. Keep the hem behind the table.
const cut=(d,fn)=>group(()=>{c.clip(new Path2D(d));fn()});
function room(f){
 field('#61999e');
 // The bunting makes a low arc over the table.
 const cord='M-12 103Q340 244 737 85';
 for(const [x,y,a,col] of [[35,120,.31,'#ffb34e'],[151,151,.21,'#ef6c59'],[270,169,.085,'#f8dc7d'],[390,171,-.08,'#8f9beb'],[516,154,-.21,'#f69e79'],[641,119,-.31,'#fcdb77']]){
  group(()=>P('M-34 0L-5 89L38 -2Z',col,3.8),x,y,1,a+.017*sin(f*.38+x))
 }
 L(cord,4);
}
function body(x,y,s,r,base,w,bottom){
 const pt=(u,v)=>[x+s*(u*cos(r)-v*sin(r)),y+s*(u*sin(r)+v*cos(r))].join(' ');
 solid('M'+pt(-29,17)+'L'+pt(26,21)+'L'+(base+w)+' '+bottom+'L'+(base-w)+' '+bottom+'Z')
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
    L('M11 -9Q5 -4 1 -5M13 -1L4 2',a<.8?1.7:2.4,a<.8?'#785445':'#a57b59')
 },x,y,s,a)
}

function corner(f){
 const [x,y,r,a]=at(f,[[47,360,612,398,0],[48,360,612,390,0],[49,403,640,345,.035],
 [50,455,668,266,.056],[51,520,704,181,.105],[52,579,757,112,.15],
 [53,614,817,85,.163],[54,646,886,74,.165],[55,666,973,69,.168],
 [56,683,1108,66,.16],[57,707,1197,64,.13],[58,719,1218,62,.115],
 [60,721,1203,62,.11]]);
 group(()=>{
  P('M-67 253L-67 -22Q-67 -68 -26 -68L249 -65L251 250Z','#343143',3.3);
  P('M-59 257L-59 -20Q-59 -60 -24 -60L245 -58V254Z','#918aa5',2);
  oval(0,0,41,41,'#231f2a',2.3);
  oval(0,0,36,36,'#6b96a0',1.6);
  oval(0,0,30,30,'#253c51',1.4);
  oval(0,0,19,19,'#101122',1.3);
  oval(-10,-12,4.7,4.7,'#bbebe9');
  L('M-31 -7Q-28 -21 -15 -26M-11 -28l3 -1M28 12l-7 10',1.65,white);
  oval(68,0,12,12,cream,2)
 },x,y,r/40,a)
}
const flames=[[402,657,.78,-.095],[491,649,.93,-.015],[576,654,.81,.075],[446,674,.72,-.06],[535,674,.72,.07]];
function dessert(f){
 cake(500,665);
 for(const [i,[u,q,s,z]] of flames.entries()){
   group(()=>{
     candle(0,0);
     group(()=>light(30+(f+64+i*2)%9,0,0),-4,-145,1,-z)
   },u,q,s,z)
 }
}
// Use the shared face and redraw only the eye openings for the sideways glance.
function eyes(dx,height){
 for(let i=0;i<2;i++)group(()=>{
  const d='M-16 -1Q-1 '+(-1-height*2)+' 16 -1Q11 '+(9+height*.75)+' 1 '+(9+height*.5)+'Q-10 '+(9+height*.5)+' -16 -1Z';
  path(d,'#fffaf0',0);
  cut(d,()=>oval(dx,height?1:0,3.3,height?6:5,'#190f0a'))
 },i?35:0,i?-2:-1,1,i?-.05:0)
}
function party(f){present(c,f,false,{forkHand,cake,candle,light})}
function glance(f){
 field('#f6df9c');
 body(274,576,4.26,-.075,251,182,1420);
 group(()=>{
  for(const u of [-16,40])group(()=>solid('M-1 0C-1 -1.33 1 -1.33 1 0C1 1.33 -1 1.33 -1 0Z'),u,17,30);
  catFace('flat',1,3,0,0);
  eyes(f<52?-3:f===52?4:9,7)
 },274,576,4.26,-.075);
 group(()=>{P('M0 964L-4 7Q-3 -69 71 -67L286 -68V963Z','#918aa5',7);
  oval(64,4,43,43,'#242231',5);oval(64,4,33,33,'#598798',4);oval(64,4,23,23,ink);oval(53,-7,6,6,white)
 },578,568,1.35,-.075)
}
const ginger='#dc763a',stripe='#994328',paw='#ffdfa8';
function stop(f){
 if(f<44)return corner(64);
 const [x,y,a,s]=at(f,[[44,655,818,.25,1.28],[45,518,528,.14,.94],[46,430,349,-.14,.95],[47,479,388,-.04,.90],[48,472,381,-.07,.91]]);
 if(f===44||f===45||f===46)L('M573 935l54 227M618 957l41 150M676 910l41 166',6,white);
 group(()=>{
  const arm='M514 378L234 259Q192 226 138 239L121 442Q176 471 263 423L484 580Z';
  P(arm,ginger,5);
  cut(arm,()=>path('M299 272L311 357L348 297M342 476L392 413L386 523M370 283L404 389L443 321',stripe,0));
  P('M-66 361L-67 -22Q-67 -68 -23 -68L167 -65Q208 -65 209 -18L211 370Q211 407 167 407L-26 404Q-65 403 -66 361Z','#383340',5);
  P('M-58 356L-59 -20Q-59 -60 -24 -60L164 -57Q199 -58 199 -18L201 360Q201 393 166 393L-20 391Q-58 390 -58 356Z','#918aa5',3);
  oval(0,0,41,41,'#231f2a',3);
  oval(0,0,36,36,'#6b96a0',2);
  oval(0,0,30,30,'#253c51',2);
  oval(0,0,19,19,'#101122',1.6);
  oval(-10,-12,4.7,4.7,'#bbebe9');
  L('M-31 -7Q-28 -21 -15 -26M-11 -28l3 -1M28 12l-7 10',2,white);
  oval(68,0,12,12,cream,3);
  P('M202 126C156 104 103 137 133 177Q105 201 127 228Q110 262 139 279Q116 322 178 330Q246 331 255 276Q277 164 202 126Z',paw,5);
  L('M133 177Q158 164 182 179M127 228Q152 213 184 228M139 279Q163 267 193 280',4);
  if(f===46||f===47)L('M-76 -62l-45 -32M-39 -95l-15 -54M13 -95l21 -48M73 -87l37 -38',6,cream)
 },x,y,s,a)
}
// Re-frame the same cels through the phone, then expose the held picture.
function capture(f){
 field('#ee9577');
 const [a,x,y,z]=at(f,[[59,-.125,341,664,.94],[60,-.035,362,623,1.03],
  [61,.028,370,635,.99],[62,.014,362,648,1],[64,-.018,358,641,1],
  [68,-.043,353,640,1.009],[72,-.036,355,636,1.01],[76,-.018,358,633,1.014],[79,.002,360,634,1.016],[81,.019,369,642,1.02]]);
 group(()=>{
   const arm='M-512 845L-426 384Q-393 192 -369 74Q-342 -36 -239 -24L-120 342Q-139 446 -231 486L-249 897Z';
   for(const d of [-1,1])group(()=>{
    c.scale(d,1);P(arm,ginger,6);
    cut(arm,()=>path('M-427 251L-335 258L-404 201M-441 336L-341 326L-429 287M-380 570L-205 492L-213 574M-364 650L-206 597L-206 690',stripe,0))
   });
   P('M-270 -451Q-270 -526 -192 -526L196 -523Q264 -521 265 -451L270 436Q270 519 193 521L-200 520Q-269 521 -269 441Z','#918aa5',7);
   P('M-254 -443Q-254 -508 -188 -508L185 -505Q247 -505 248 -442L253 439Q253 502 190 504L-189 503Q-252 502 -252 437Z','#211e26',5);
   const screen='M-239 -388L236 -388L240 301L-238 302Z';
   cut(screen,()=>group(()=>party(f),-249,-443,.692));
   L(screen,4);
   // Flash icon, focus frame, shutter ring and camera flip.
   path('M-178 -486L-204 -449L-186 -449L-193 -422L-162 -461L-181 -461Z','#ffd347',0);
   oval(0,-458,9,9,'#4e5166');
   for(let j=0;j<3;j++)oval(169+j*15,-454,4,4,white);
   const [d]=at(f,[[59,117],[61,96],[63,85],[65,90],[69,90]]);
   if(f<71)group(()=>{
     for(const k of [-1,1])for(const t of [-1,1])group(()=>{
       c.scale(k,t);L('M0 -24V0H-24',3.7,f>=64?'#ffe05e':white)
     },k*d,t*d)
   },-100,-77);
   oval(0,400,61,61,'#16151e');L('M-57 400a57 57 0 1 0 114 0a57 57 0 1 0 -114 0',5,white);
   oval(0,400,f===81?40:46,f===81?40:46,f===81?'#fcd870':white);
   L('M138 399Q155 358 194 391L201 403L179 402M201 411Q181 450 144 420L136 407L157 409',4,white);
   P('M-194 376L-146 375L-147 425L-195 424Z','#8cc4c7',3);
   path('M-194 423L-180 400L-170 412L-159 397L-147 423Z','#3d726e',0);
   oval(-183,386,5,5,cream);
   P('M-440 209Q-378 65 -307 32C-268 7 -209 11 -212 63Q-219 118 -288 201L-335 339Z',ginger,5);
   P('M-373 97Q-338 29 -288 19Q-211 -1 -211 61Q-217 119 -298 169Q-360 163 -373 97Z',paw,5);
   const [u,v]=at(f,[[59,270,268],[66,252,288],[69,220,287],[72,193,297],[74,156,314],
     [76,121,328],[78,87,348],[79,54,367],[80,30,385],[81,2,400]]);
   const thumb='M401 264Q328 159 '+(u+33)+' '+(v-47)+'C'+(u-32)+' '+(v-80)+' '+(u-83)+' '+(v+22)+' '+(u-5)+' '+(v+57)+'Q183 539 361 527L461 465Z';
   P(thumb,ginger,6);
   cut(thumb,()=>oval(u,v,98,101,paw));
   L(thumb,6);
 },x,y,z,a)
}
function photo(){
 field('#ee9577');
 group(()=>{
  P('M-326 -471L321 -469L325 464L-323 467Z','#fff9e8',5);
  const window='M-302 -446L300 -445L302 389L-301 390Z';
  cut(window,()=>group(()=>party(81),-312,-489,.866));
  L(window,3);
  P('M0 445C-7 439 -35 423 -19 413Q-9 407 0 419Q18 401 23 419Q24 432 0 445Z','#ec6350',2.8)
 },360,641,1,-.052)
}
function scene(f){
 if(f>=84)return photo();
 if(f===82||f===83){
  if(f===82)field(white);
  else {photo();field('rgba(255,252,242,.55)')}
  return
 }
 if(f>=59)return capture(f);
 if(f>=49)return glance(f);
 party(f);
 stop(f)
}

function caption(f){
 const t=at(f,[[0,'کیک آماده‌ست،'],[10,'شمع‌ها روشنن،'],[19,'و می‌خوای فوت کنی.'],[35,''],[44,'صبر کن!'],[51,''],[59,'هنوز عکس'],[65,'نگرفتم که!'],[74,'']])[0];
 if(!t)return;
 group(()=>{
   
   if(f>=59)c.translate(0,-59);c.direction='rtl';c.textAlign='center';c.textBaseline='middle';c.font='39px Tahoma,Arial,sans-serif';
   const w=Math.ceil(c.measureText(t).width)+29;
   box(360-w/2,945,w,55,'rgba(14,11,10,.56)');
   c.fillStyle='#fffcf8';c.shadowColor='#080708';c.shadowOffsetY=3;c.shadowBlur=2;c.fillText(t,360,970)
 })
}
export async function paint(ctx,f,subtitles=true){
 
 if(!ready){
  tex=new Image();tex.src='/art/paper.png';
  ready=Promise.all([tex.decode(),loadFur(new URL('../leaf-cat/reference.jpg',import.meta.url).href)])
 }
 await ready;c=ctx;begin(c);c.save();
 try{
  scene(f);
  group(()=>{c.globalCompositeOperation='multiply';paper(4,1280,.25)});
  if(subtitles)caption(f)
 }finally{c.restore()}
}

function fork(x,y,a,s=1){
 group(()=>{

   P('M-5 30L-4 -44Q-22 -47 -20 -70L-19 -103L-14 -104L-12 -70L-5 -70L-3 -104H1L3 -70L10 -69L13 -104H18L19 -68Q19 -50 5 -44L6 30Q-1 35 -5 30Z','#d4e4e6',3.3);
   L('M-2 -41L-2 -14',1.8,white)
 },x,y,s,a)
}
