import {pose} from '../weather-v2/poses.js';
import {paint as previous} from '../birthday-s06/stage.js';
import {begin,group,path,box,line,solid,oval,catFace,loadFur} from '../sculpt-v2/cat-rig.js';
export const frames=65;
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
function partyHat(){
 const cone='M-63 2L0 -158L63 2Q2 22 -63 2Z';
 const lime='#a8fa22',black='#0c1915';
 P(cone,'#31c950',4.4);
 cut(cone,()=>{
  path('M-65 0L0 -158L-24 0Z M62 0L24 0L0 -158Z',lime,0);
  path('M-55 -4L-2 -158L-76 -12Z M65 2L5 -144L49 4Z','#0a7d40',0);
  L('M-42 -114L48 -113M-42 -98H46M-51 -80H45M-15 -144V-76M13 -144V-76',2.6,'#139345');
  for(const [x,y,s] of [[-13,-104,3],[8,-120,3],[12,-94,4],[-45,-23,5],[45,-20,4],[-40,-40,3],[40,-41,3]])oval(x,y,s,s,'#ecff89');
  L('M-66 -3Q1 14 67 -4',10,black);
 });
 // Hand-lettered so the design remains readable in the wide shot.
 group(()=>{
  const letter='M-31 -77H-18Q-9 -77 -11 -65L-14 -63Q-8 -61 -11 -52Q-12 -48 -20 -48H-31Z M-24 -71V-66H-20Q-17 -69 -20 -71Z M-24 -60V-54H-20Q-16 -57 -20 -60Z M-8 -77H8V-70H-1V-66H6V-60H-1V-55H8V-48H-8Z M11 -77H18L25 -63V-77H32V-48H25L18 -61V-48H11Z';
  L(letter,7,black);path(letter,white,0);
  const number='M-32 -36L-19 -46H-9V-7H-22V-31L-30 -26Z';
  L(number,7,black);path(number,lime,0);
  oval(15,-27,20,20,'#a4b8ac',4.4);
  oval(15,-27,16,16,black);
  path('M5 -37Q15 -43 25 -37L19 -27L25 -17Q15 -11 5 -17L11 -27Z',lime,0)
 },0,2,1,-.064);
 oval(0,-157,11,11,'#aff829',3.3);
}

function head(x,y,r,sz,eyes,lip=0,hat=true){
 group(()=>{
   catFace(eyes,lip,hat?1.3:3,0,0);
   if(hat)group(partyHat,37/3.45,-91/3.45,1.84/3.45,-.022)
 },x-11*sz,y,sz,r)
}
function coatless(x,y,r,s,bx,by,curve=0){
 const pt=(u,v)=>[x+s*(u*cos(r)-v*sin(r)-11),y+s*(u*sin(r)+v*cos(r))].join(' ');
 const left=pt(-29,17),right=pt(26,21),w=s*49;
 const l=curve?'Q'+(bx-w+curve*.17)+' '+(y+21)+' ':'L';
 const h=curve?'Q'+(bx+w+curve*.2)+' '+(y+101)+' ':'L';
 solid('M'+left+l+(bx-w)+' '+by+'L'+(bx+w)+' '+(by-1)+h+right+'Z')
}
function tail(x,y,k,sw=0){
 group(()=>line('M0 0C-11 95 -109 85 '+(-73+sw*.45)+' '+(-28+sw*.66),7.2),x,y,k,.08)
}
const honey='#fbdf9a';
const sticks=[[425,555,-.039,.803],[483,551,-.016,.906],[541,550,.038,.808],[599,557,.076,.875],
 [402,569,-.163,.56],[455,572,-.025,.628],[513,575,.015,.60],[574,571,-.015,.575],[620,569,.17,.59]];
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
    L('M11 -9Q5 -4 1 -5M13 -1L4 2',1.7,'#785445')
 },x,y,s,a)
}

// The offscreen guest places the candle, then strikes a match as the narrator says "lit it".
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
function setup(f){
 L('M323 712L309 871M632 709L654 873',14,'#281915');
 P('M264 652L692 653L689 751L264 748Z','#996140',5);
 P('M264 652L692 653L690 724L264 722Z','#bd8153',4);
 fork(307,704,1.59,.92);
}
// Anchor each effect to the tilted wick and sweep by x, not drawing order.
function spent(t,i){
 if(t<0||t>12)return;
 const d=t/12, drift=(1-d)**2;
 group(()=>{
  c.globalAlpha=Math.min(1,(13-t)/4);
  if(t<4)L('M0 0Q32 -22 56 -13T123 -36',4.7,white);
  else L(i%2?'M0 0C41 -27 -33 -51 14 -72Q49 -90 23 -134':'M0 0C-36 -31 34 -38 0 -74Q-22 -103 8 -121',4.1,white)
 },t<4?4*t:16+1.6*(t-4),-t*3,.47+d*.55,drift*.78)
}
function row(f){
 // The insert cuts back at a slightly wider angle on the cake.
 if(f<14)cake(512,566,.843);
 else group(()=>{c.scale(1.146,1);cake(0,0,.843)},523,566);
 const timings=[3,5,7,9,2,4,6,8,10];
 for(const [i,[x,y,a,s]] of sticks.entries()){
  group(()=>{
   candle(0,0);
   group(()=>{
    const t=f-timings[i];
    if(i===8){
     if(f<24){
      const k=at(f,[[0,0,1],[9,40,1],[10,41,.89],[11,42,.82],[12,0,1.29],[13,0,1.09],[14,0,1],[22,0,.93],[23,0,.75]]);
      group(()=>light(k[0]||30+f%8,0,0),0,0,k[1],f===12?-.24:0);
      if(f===12||f===13)L('M-46 -60l-24 -8M-32 -101l-16 -24M10 -132l4 -26M43 -91l22 -23M54 -56l27 -6',5.1)
     }else if(f<26)group(()=>light(30,0,0),0,0,f===24?.49:.19);
     else if(f<35){
      group(()=>{c.globalAlpha=Math.min(1,(35-f)/4);L('M0 0C22 -17 -24 -34 -4 -49T-7 -86',4.5,white)},0,26-f,.7)
     }
    }else if(t<0)light(30+(73+f+i*2)%9,0,0);
    else if(t<3)light(40+t,0,0);
    else{
     if(t<5)oval(0,0,3.5,3.5,'#dc5e3c');
     spent(t-3,i)
    }
   },-4,-145,1,-a)
  },x,y,s,a)
 }
}
// The lip and hand share the same pivot throughout the arc.
function glassPose(f){
 return at(f,[[0,0,0,0,0],[18,256,620,.61,.84],
 [19,320,529,.42,.94],[20,399,392,.29,1],[21,511,345,.15,1],
 [22,607,376,.12,1],[23,624,468,.072,1],[24,621,566,.064,1],
 [25,621,561,.064,1],[26,621,566,.064,1]])
}
function glass(f){
 const [x,y,r,z]=glassPose(f);
 group(()=>{
   c.scale(.87,1);
   const d='M-38 0L-29 -159Q-27 -170 0 -170Q30 -170 30 -157L37 0Q0 15 -38 0Z';
   P(d,'rgba(161,226,240,.38)',3.4);
   oval(0,-160,29,7,'#c6e9eb',3.4);
   oval(0,-160,20,3.3,'#8cc4cb');
   oval(0,0,38,8,'rgba(186,232,241,.47)',3.4);
   L('M-23 -139L-27 -71M-28 -59L-29 -45M25 -49L27 -19',5,white);
   if(f===24||f===25)L('M-47 -26l-13 -12M47 -24l18 -17M51 -9l21 -5',3.4);
   if(f<27){
    group(()=>{
    solid('M-46 -129Q-59 -159 -30 -167L-8 -167Q4 -164 -2 -154Q8 -144 0 -137Q6 -126 -7 -124Q-31 -115 -46 -129Z');
    L('M-2 -154L-22 -153M0 -137L-23 -136',2.3,'#865c41')
    },-3,79)
   }
 },x,y,z,r)
}
function adult(f){
 if(f<26||f>39)return;
 const [x,y,a]=at(f,[[26,811,292,.28],[27,693,294,.03],[28,573,301,-.15],
 [29,540,294,-.34],[30,548,300,-.3],[32,587,285,.09],[34,548,300,-.29],
 [36,564,301,-.17],[38,640,265,.09],[39,765,245,.2]]);
 group(()=>{
  const d='M335 -17L76 -26Q60 -48 31 -50L29 -138C29 -170 -9 -174 -10 -137L-12 -42Q-61 -32 -42 -4Q-56 16 -33 32Q-25 65 40 55L78 42L325 59Z';
  P(d,'#dc763a',5);
  cut(d,()=>{
   path('M-65 -52Q47 -89 21 69L-60 70ZM-30 -190L49 -180L43 -110Q0 -94 -24 -108Z','#ffdfa8',0);
   path('M109 -47L123 17L152 -48M187 -47L192 13L224 -40M140 72L166 9L179 75','#994328',0)
  });
  L('M-42 -4Q-26 -16 -6 -9M-33 32Q-23 22 -6 26M-12 -42Q11 -48 17 -29',4);
  if(f===29||f===30||f===34)L('M-43 -132l-28 -9M-27 -167l-21 -24M16 -189l2 -30M54 -158l30 -20',5)
 },x,y,1,a)
}
function child(f){
 const [x0,y0,a0,h,v,sw]=at(f,[
 [1,188,480,-.10,2,-8,-31],[2,267,470,-.07,10,1,-52],[3,289,464,-.03,12,5,-68],
 [4,284,466,-.045,10,4,-64],[6,282,470,-.04,10,4,-58],[8,279,473,-.025,10,4,-46],
 [10,271,484,.01,8,6,-29],[11,260,490,.025,7,6,-12],[12,230,477,-.06,3,0,5],
 [13,215,487,-.024,2,3,14],[14,185,492,-.06,0,0,16],[16,199,496,.065,1,0,10],
 [17,207,517,.105,2,7,15],[18,218,512,.09,3,4,22],[19,210,503,.02,5,0,11],
 [20,220,496,-.035,9,-3,-9],[21,243,483,-.072,14,-4,-14],[22,256,489,-.072,14,-5,-7],
 [23,280,498,-.01,17,-1,6],[24,303,518,.105,21,7,16],[25,299,513,.08,19,4,9],
 [26,296,508,.065,19,3,8],[27,262,484,-.08,13,1,-15],[28,218,491,-.105,3,0,-23],
 [29,185,490,-.056,1,0,-8],[32,183,494,-.048,1,1,2],[35,192,514,.03,0,10,17],[37,194,520,.05,0,12,20]]);
 const k=at(f,[[0,29],[26,27],[27,28],[28,29],[29,31],[31,29]])[0];
 const [,px,py,pr]=pose(k),[,bx,by,br]=pose(29);
 const x=x0+.34*(px-bx),y=y0+.45*(py-by),a=a0+.09*(pr-br);
 tail(120+h,761+v,1.02,sw);
 for(const dir of [-1,1]){
  const fx=158+dir*55;
  line('M'+(158+h+dir*16)+' '+(757+v)+'Q'+fx+' '+(818+v)+' '+fx+' 872',11.6);
  group(()=>{c.scale(dir,1);solid('M-5 -11L21 1L-6 0Z')},fx,876,1.14)
 }
 const sh=.6*x+.4*(158+h);
 const [u,w,ex,ey]=at(f,[[0,257,602,243,728],[2,226,660,244,636],[4,225,681,254,625],[11,221,709,254,633],
 [13,241,707,245,668],[16,223,663,236,624],[27,468,418,398,577],[28,360,461,318,553],
 [29,300,536,301,568],[31,270,553,303,573],[35,245,689,271,671],[37,239,728,257,679]]);
 if(f>=18&&f<27){
  const [gx,gy,r,z]=glassPose(f);
  const ax=gx+z*(-37*cos(r)+65*sin(r)),ay=gy+z*(-37*sin(r)-65*cos(r));
  const [c1,c2,q1,q2]=at(f,[[18,256,631,266,635],
   [19,308,598,318,498],[20,348,567,321,372],[21,386,554,347,303],
   [22,418,532,394,292],[23,419,558,435,378],[24,437,621,470,557],
   [25,431,607,478,542]]);
  line('M'+(sh+10)+' '+(y+85)+'C'+[c1,c2,q1,q2,ax,ay].join(' '),10);
 }else line('M'+(sh+24)+' '+(y+82)+'Q'+ex+' '+ey+' '+u+' '+w,10);
 if(f===14||f===15)group(()=>{c.scale(-1,1);coatless(0,y,-a,1.17,x-158-h,766+v)},x,0);
 else coatless(x,y,a,1.17,158+h,766+v,x>245?-103:0);
 const [hx,hy,cx,cy]=at(f,[[1,48,625,89,720],[2,54,594,108,658],[3,39,559,99,636],[6,40,583,108,628],
 [11,46,651,108,665],[13,84,692,109,661],[17,98,700,95,641],[20,64,656,115,670],[24,58,608,106,664],[27,57,671,93,680],[29,98,731,113,682],[35,111,738,124,686]]);
 line('M'+(sh-26)+' '+(y+81)+'Q'+cx+' '+cy+' '+hx+' '+hy,10);
 const eyes=at(f,[[0,'blink'],[11,'flat'],[12,'panic'],[13,'glance'],[14,'left'],[16,'glance'],[18,'flat'],[24,'blink'],[25,'flat'],[26,'up'],[27,'panic'],[30,'up'],[32,'flat'],[34,'blink'],[35,'flat']])[0];
 const puff=at(f,[[0,1],[2,.83],[3,.53],[4,.35],[5,.23],[7,0]])[0];
 if(puff)group(()=>{
  for(const xx of [-17,40])group(()=>solid('M-1 0C-1 -1.33 1 -1.33 1 0C1 1.33 -1 1.33 -1 0Z'),xx,17,13+puff*21)
 },x-11*1.17,y,1.17,a);
 if(eyes==='left'){
  group(()=>{
    group(()=>{c.scale(-1,1);catFace('glance',0,2,0,0)},21,0);
    group(partyHat,37/3.45,-91/3.45,1.84/3.45,-.022)
  },x-11*1.17,y,1.17,a)
 }else head(x,y,a,1.17,eyes,f===25?4:f>=27&&f<=29?1:0);
 if(f<=10){
  group(()=>{
   solid('M18 20Q52 24 59 16L59 34L17 33Z');
   oval(56,25,4.5,6.2,white);oval(57,25,2.2,3.9,ink)
  },x-11*1.17,y,1.17,a);
  const len=at(f,[[0,.42],[2,.7],[3,.96],[4,1.22],[5,1.44],[7,1.59],[9,1.25],[10,.78]])[0];
  group(()=>air(f,0,0,len),x+61,y+28,1,-.23)
 }
 if(f===12||f===27||f===28)group(()=>L('M-65 -29l-24 -13M-56 -53l-20 -22M-40 -85l-9 -31',4),x,y)
}
// The camera follows the rim of the inverted tumbler into the phone lens.
function rim(f){
 const [r,flat]=at(f,[[43,222,.384],[44,308,.73],[45,349,.93],[46,398,1]]);
 field('#f6deab');
 group(()=>{
  c.scale(1,flat);
  P('M-40 0L-32 -400H32L40 0Z','#a8d5da',.8);
  oval(0,0,40,40,'#ddf3ec',1.2);
  oval(0,0,35,35,'#87c3cb',.9);
  oval(0,0,25,25,'#649e9d',.75);
  oval(0,0,20,20,'#58939e');
  L('M-31 -7Q-28 -21 -15 -26M-11 -28l3 -1M28 12l-7 10',1.65,white);
  oval(-10,-12,4.7,4.7,'#bbebe9')
 },360,612,r/40)
}
function phone(f){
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
function today(f){
 room(f-47);
 const [x,y,r,hx,hy,b]=at(f,[[0,192,486,.055,78,610,-.19],[52,190,481,.011,78,613,-.19],
 [54,206,499,.12,72,592,-.24],[56,214,506,.13,68,579,-.27],[57,210,503,.10,71,584,-.24],
 [59,201,493,.06,72,591,-.21],[61,193,487,.024,75,586,-.19],[63,193,497,.045,75,586,-.19]]);
 const lean=x-193,sh=193+lean*.7;
 body(x,y,1.94,r,191+lean*.12,82,829);
 line('M'+(sh+37)+' '+(y+107)+'Q'+(sh+81)+' '+(y+163)+' '+(298+lean*.34)+' 775',14);
 line('M'+(sh-40)+' '+(y+108)+'L'+(98+lean*.23)+' '+(710+(hy-600)*.22)+'L'+hx+' '+hy,14);
 forkHand(hx,hy,b);
 group(()=>catFace(f===54||f===55?'blink':'glance',f===58||f===59?4:0,3,0,0),x,y,1.94,r);
 table();cake(500,665);
 for(const [i,[u,q,s,z]] of [[402,657,.78,-.095],[491,649,.93,-.015],[576,654,.81,.075],[446,674,.72,-.06],[535,674,.72,.07]].entries()){
   group(()=>{
     candle(0,0);
     group(()=>light(30+(f+i*2)%9,0,0),-4,-145,1,-z)
   },u,q,s,z)
 }
 phone(f)
}
function scene(f){
 if(f>=47)return today(f);
 if(f>=43)return rim(f);
 field(honey);
 const [z,u,v]=at(f,[[0,1,360,640],[11,1.045,363,612],[12,1.105,342,566],[13,1.105,342,566],
 [14,3.07,187,497],[16,3.07,197,497],[17,2.95,207,512],[18,1,360,640],
 [23,1.025,359,610],[24,1.047,359,561],[25,1.04,359,561],[26,1,360,640],
 [27,1.055,357,595],[29,1.03,365,617],[36,1.03,365,617],[37,1.05,372,604],
 [38,1.2,412,567],[39,1.49,475,547],[40,2.13,560,533],[41,3.24,608,545],[42,5.05,620,566]]);
 group(()=>{
   setup(f);row(f);
   
   child(f);
   if(f>=18)glass(f);
   adult(f)
 },360-u*z,640-v*z,z)
}

function caption(f){
 const t=at(f,[[0,''],[26,'این حساب نیست.'],[36,''],[44,'حالا برگردیم'],[53,'به امروز.'],[59,'']])[0];
 if(!t)return;
 group(()=>{
   c.direction='rtl';c.textAlign='center';c.textBaseline='middle';c.font='36px Tahoma,Arial,sans-serif';
   const w=Math.ceil(c.measureText(t).width)+29;
   box(360-w/2,986,w,53,'rgba(14,11,10,.56)');
   c.fillStyle='#fffcf8';c.shadowColor='#080708';c.shadowOffsetY=3;c.shadowBlur=2;c.fillText(t,360,1009)
 })
}
export async function paint(ctx,f,subtitles=true){
 if(f===0)return previous(ctx,79,false);
 if(!ready){
  tex=new Image();tex.src='/art/paper.png';
  ready=Promise.all([tex.decode(),loadFur(new URL('../leaf-cat/reference.jpg',import.meta.url).href)])
 }
 await ready;c=ctx;begin(c);c.save();
 try{
  scene(f);
  group(()=>{c.globalCompositeOperation='multiply';paper(4,1280,f>=47?.16:.32)});
  if(subtitles)caption(f)
 }finally{c.restore()}
}

function fork(x,y,a,s=1){
 group(()=>{
   c.scale(a>=1.5?.637:1,1);
   P('M-5 30L-4 -44Q-22 -47 -20 -70L-19 -103L-14 -104L-12 -70L-5 -70L-3 -104H1L3 -70L10 -69L13 -104H18L19 -68Q19 -50 5 -44L6 30Q-1 35 -5 30Z','#d4e4e6',3.3);
   L('M-2 -41L-2 -14',1.8,white)
 },x,y,s,a)
}
