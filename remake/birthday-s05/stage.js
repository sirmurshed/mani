import {paint as previous} from '../birthday-s04/stage.js';
import {begin,group,path,box,line,solid,oval,catFace,arm,loadFur} from '../sculpt-v2/cat-rig.js';
export const frames=74;
let c,tex,ready;
const {sin,cos,PI}=Math,ink='#130e10',white='#fffcf2';
const L=(d,w=4,h=ink)=>line(d,w,h);
const P=(d,h,w=4)=>path(d,h,w,ink);
const field=h=>box(-120,-120,1000,1640,h);
const inRange=(f,a,b)=>a<=f&&f<b;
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

const sat=t=>Math.max(0,Math.min(1,t));
const ease=t=>sat(t)**2*(3-2*sat(t));
const ice='#e2f8ff',mist='#a5d5ed';
function ribbon(f,x,y,len,phase,amp,alpha,breadth){
 if(len<=0||alpha<=0)return;
 const edge=[];
 for(let i=0;i<=52;i++){
  const t=i/52,h=t*len,z=h*.016-f*.41+phase;
  const u=x+amp*(1-Math.exp(-h/100))*(sin(z)+.34*sin(z*1.77+1.2));
  const w=(.6+breadth*Math.pow(Math.sin(t*PI),.64)*(.55+.35*cos(z*1.22))) * (1-.7*t**8);
  edge.push([u-w,y-h,u+w])
 }
 group(()=>{
  c.globalAlpha*=alpha;
  const d='M'+edge.map(p=>p[0]+' '+p[1]).join('L')+'L'+edge.reverse().map(p=>p[2]+' '+p[1]).join('L')+'Z';
  path(d,ice,0);
  c.globalAlpha*=.52;L(d,2.1,mist);
 })
}
let cakeLayer;


const red='#e4573d', navy='#20324a', ivory='#fff1ce',brass='#ffbc4c', mint='#7bb6a5';
function rect(x,y,w,h,r,color,stroke=4){
 const p=new Path2D();p.roundRect(x,y,w,h,r);path(p,color,stroke,ink)
}
function star(x,y,r,col=ivory){
 group(()=>path('M0 -10L2 -3L10 -3L4 2L6 10L0 5L-6 10L-4 2L-10 -3L-2 -3Z',col,0),x,y,r/10)
}
function sky(f,coast=false){
 field(coast?'#f7d494':'#78b7bc');
 oval(coast?178:559,coast?185:221,coast?91:102,'#ffec9b');
 for(const [x,y,s] of [[238,147,1],[679,301,1.3],[65,404,.84]]){
  group(()=>path('M-150 17Q-145 -9 -96 -5Q-81 -41 -35 -27C-14 -99 61 -58 66 -16Q112 -12 119 11Z','#fff2ce',0),x-f*3,y,s)
 }
 for(const [x,y,s] of [[621,121,1.2],[554,176,.85],[124,258,.96]])group(()=>{
  const h=-12+11*sin(f*.89+x);
  L('M-27 '+h+'Q-10 -14 0 2Q12 -14 29 '+h,4,navy)
 },x-f*1.95,y+4*sin(f*.3),s);
}
function swell(f,y,col,step,amp,foam=false){
 const v=step*2;
 let d='M-350 1550';
 for(let i=0;i<16;i++){
   const x=-330+i*v-((f*11)%v);
   d+='L'+x+' '+y+'q'+step+' '+(-amp)+' '+v+' 0'
 }
 P(d+'V1550Z',col,3.8);
 if(foam)for(let i=0;i<8;i++){
  const x=((i*173+1320-26*f)%934)-82;
  group(()=>L('M-32 1Q-9 -9 36 1M-9 12L19 12',4,ivory),x,y+41+(i%3)*49,1+sin(i)*.27)
 }
}
function liner(f){
 const [x,y,s]=at(f,[[1,514,264,3.58],[2,496,270,3.26],[3,429,285,2.52],[4,327,311,1.81],[5,240,343,1.28],[6,202,382,1.02],[7,207,388,.94],[8,220,382,.96]]);
 const px=x+Math.max(0,f-8)*19;
 group(()=>{
   if(f<5)group(()=>{ribbon(10+f,0,0,206,1,29,.84,16);ribbon(10+f,0,0,206,1.6,32,.49,8)},0,0,1/s);
   for(let j=7;j>=0;j--){
    let age=f-2-j*1.25;if(age<=0)continue;
    const t=j+Math.min(1,age)*.33;
    group(()=>{
     P('M21 21C44 15 42 -18 15 -18Q2 -43 -21 -26C-48 -32 -51 3 -34 9Q-25 34 -5 22Q10 30 21 21Z',j%2?'#edf0de':'#fff4d7',2);
    },-9-t*43,-18-t*19+6*sin(f*.58+j),(.31+Math.min(t,5)*.24)*sat(age),-.21)
   }
   P('M-53 164L-48 2H45L49 168Z',red,5);
   P('M-50 47L47 50V103L-51 99Z',ivory,4);
   rect(-55,-5,107,25,4,navy,4);
   L('M-122 185L-121 28M182 204L182 13',6);
   L('M-252 201L-122 27L-65 150M59 169L182 15L329 218',3);
   P('M181 22L112 '+(18+7*sin(f*.9))+'L134 41L105 61L181 55Z',red,3);
   rect(-73,99,211,79,6,ivory,4);
   rect(-188,147,408,87,9,ivory,5);
   for(let i=0;i<8;i++)rect(-164+i*47,164,26,38,5,'#34556b',3);
   for(let i=0;i<4;i++)rect(-47+i*44,113,24,21,3,'#437588',3);
   // Mani is travelling on the forward deck.
   group(()=>{solid('M-29 24L28 21L42 109L-38 106Z');catFace(f===12?'blink':'glance',0,2)},260,137,.78,.06);
   for(let i=0;i<14;i++)L('M'+(-260+i*46)+' 198v43',3.3);
   L('M-268 198H340',5);
   P('M-296 228Q152 239 370 204Q329 294 261 365L-200 371Q-279 319 -296 228Z',navy,5);
   P('M-256 318Q56 342 302 312L264 375L-213 381Z',red,4);
   L('M-285 244Q131 260 359 221',5,ivory);
   for(let j=0;j<9;j++){
    const u=-221+j*58,v=287-(j-3)**2*.9;
    oval(u,v,14,14,brass,3);oval(u,v,8,8,'#346378')
   }
   group(()=>{
    oval(0,0,29,29,red,4);oval(0,0,14,14,navy,3);
    for(let i=0;i<4;i++)group(()=>L('M0 -26V-18',9,white),0,0,1,i*PI/2)
   },-110,210);
   for(let j=0;j<6;j++){
    const t=(f+j*3)%10;
    oval(306+12*t,329-68*sin(t*.31)+j*5,10-t*.62,8-t*.57,ivory)
   }
 },px,y+Math.max(0,Math.min(f-4,5))*1.6*sin(f*.68),s,.029*sin((f-1)*.52))
}
function crossing(f){
 sky(f);
 const near=[0,532,479,346,175,55,18][f]||0;
 swell(f,641+near,'#518e9a',74,19);
 liner(f);
 swell(f,726+near,'#226780',53,43,true);
 swell(f,888+near,'#348c91',91,48,true);
 swell(f,1121+near,'#205771',98,55,true);
}
function liberty(){
 const tone='#78ae91',edge='#234344';
 group(()=>{
  P('M-78 48L-68 -16L-55 -24L-52 -71H53L57 -24L73 -17L80 49Z','#c39060',4);
  rect(-64,-84,128,23,2,'#d7ad78',4);
  for(const x of [-36,-11,15,40])L('M'+x+' -50v24',7,edge);
  P('M-49 -85L-34 -169L-30 -222L-57 -278L-66 -354L-51 -362L-26 -294L-11 -268L12 -267L34 -242L44 -197L33 -182L52 -84Z',tone,4);
  P('M-15 -265L-21 -294Q-5 -315 16 -296L13 -269L2 -256Z',tone,4);
  for(let j=-3;j<=3;j++)group(()=>P('M-6 -16L0 -47L6 -16Z',tone,2.6),-3,-284,1,j*.48);
  L('M-23 -295Q-2 -307 17 -295M-46 -273L-23 -257M-24 -224L19 -247M-23 -175L22 -211M-9 -153L-17 -86M8 -179L30 -99M0 -163L8 -127',3,edge);
  group(()=>P('M-17 -31H17V34H-17Z','#488678',3),41,-220,1,.26);
  P('M-77 -384L-44 -384L-52 -350L-69 -352Z',tone,4);
  P('M-65 -385C-92 -409 -59 -413 -60 -443C-36 -418 -39 -392 -55 -385Z','#ffa318',3.5);
 },565,544,.97)
}
function dock(f){
 sky(f,true);
 for(let i=0;i<16;i++)group(()=>{
  const h=84+122*(.5+.5*sin(i*1.71));
  path('M-26 50V-'+h+'H-16v-24H15v24H26V50Z',i%2?'#789896':'#91ada3',0);
  for(let j=0;j<3;j++)for(let k=0;k<4;k++)box(-16+13*j,-h+16+k*20,6,10,'#ecdbab')
 },i*47,552);
 liberty();swell(f,562,'#3f8688',89,17,true);
 P('M-26 817L740 791V1400H-42Z','#c18053',5);
 for(let i=0;i<6;i++)L('M-30 '+(862+i*83)+'l790 -22',4,'#744331');
 for(let i=0;i<3;i++)L('M'+(21+i*301)+' 824l'+(i*96-114)+' 520',3,'#774335');
 for(const x of [44,701]){
  rect(x-32,666,64,178,15,'#895432',4);
  oval(x,671,33,12,'#e1a16e',4);
  L('M'+(x-32)+' 738l65 -8m-65 28l66 -7',10,'#ffe0a4')
 }
}

function travelCase(f,x,y,s,a,open,plain=false){
 const leather=plain?'#dc9034':'#a74633',trim=plain?'#8a492b':'#672f29';
 group(()=>{
   if(!plain){
    // Lining and hinge are behind the cake. The front rim stays in front of it.
    rect(-222,-86,444,157,24,trim,5);
    rect(-199,-74,399,134,13,'#733731',3);
    group(()=>{
     rect(-224,-249,448,254,27,leather,5);
     rect(-198,-224,396,212,15,'#edac71',4);
     L('M-177 -192L-98 -9M178 -191L107 -6',15,trim);
     rect(-59,-262,115,23,10,trim,4)
    },0,-65,.999,0);
    group(()=>{
     cake(0,0,.91);
     candle(0,0,0,.95)
    },0,-58-open*41,1);
   }
   rect(-226,0,452,142,24,leather,5);
   L('M-215 19Q2 26 215 18',3,trim);
   for(const j of [-1,1]){
    group(()=>{
     c.scale(j,1);
     P('M185 140Q177 101 225 97V118Q225 144 185 140Z',trim,4);
     rect(123,1,33,139,3,trim,3);
     rect(116,28,47,44,5,brass,4);
     oval(140,46,5,6,ink);L('M140 47v12',4);
     oval(207,122,4,4,brass)
    })
   }
   L('M-58 57L-50 86L50 86L58 57',17);
   L('M-58 57L-50 86L50 86L58 57',10,'#482621');
   for(const j of [-1,1])rect(j*58-8,43,16,24,3,brass,3);
   group(()=>{
    P('M-19 -9L-8 -27H8L21 -8L21 38H-19Z',ivory,3);
    L('M-10 4H12M-10 12H11M-10 20H6',2.4,trim);
    L('M0 -18L-21 -48',2)
   },-56,102,1,.28+.13*sin(f*.77));
   if(plain||open<.99){
    const rise=plain?0:open*318;
    group(()=>{
     c.scale(1,1-open*.99);
     rect(-226,-264,452,269,25,leather,5);
     for(const j of [-1,1]){
      rect(140*j-16,-264,32,269,4,trim,3);
      rect(140*j-23,-37,46,39,5,brass,4)
     }
     rect(-53,-293,108,31,11,trim,4);
     rect(-34,-283,68,16,5,brass,2);
     group(()=>{
      oval(0,0,51,51,ivory,4);oval(0,0,42,42,navy);
      L('M0 -20V25M-17 -8H17M-27 4Q0 49 27 4',6,ivory);oval(0,-24,8,8,ivory);oval(0,-24,4,4,navy)
     },-26,-130,1.35,-.24)
    },0,-rise,1,-.077*open)
   }
 },x,y,s,a)
}
function voyage(f){
 if(f<23)crossing(f);else dock(f);
 if(f>=13&&f<20)travelCase(f,-552+(f-13)*303,892+47*sin(f*1.41),2.15,.09*sin(f),0,true);
 if(f>=18){
  const [x,y,s,r,k]=at(f,[
   [18,-483,827,1.84,.13,.12],[19,-292,806,1.86,.07,.17],[20,-85,801,1.92,.025,.27],
   [21,119,812,1.92,-.06,.35],[22,305,821,1.96,-.085,.36],[23,385,788,1.68,-.08,.32],
   [24,421,746,1.42,-.071,.25],[25,415,740,1.25,-.06,.12],[26,391,784,1.18,.03,.045],
   [27,371,744,1.13,.061,.17],[28,355,735,1.14,.015,.32],[29,343,753,1.16,-.024,.52],
   [30,345,759,1.16,.017,.73],[31,348,751,1.17,.012,.88],[32,350,756,1.16,0,1.06],[33,350,752,1.16,0,.995],[34,350,754,1.16,0,1],
   [36,350,765,1.23,0,1],[37,353,802,1.49,0,1],[38,358,1011,2.1,0,1]]);
  if(f>=23)oval(361,918,292,32,'#996040');
  travelCase(f,x,y,s,r,k);
  if(f===26||f===27) L('M91 913l-38 -19M75 930l-41 4M663 908l33 -23M666 931l41 2',5,ink)
 }
}

function factory(f){
 field('#689a91');
 const [z,travel]=at(f,[[39,1.71,0],[40,1.64,0],[41,1.45,0],[42,1.18,0],[43,1,0],[46,1,175],[47,1,438],[51,1,636],[52,1,876],[56,1,892],[57,1,920]]);
 group(()=>{
  c.translate(-360,-678);
  for(let i=0;i<5;i++){
   const x=-35+i*225;
   L('M'+x+' 0V1340',4,'#356665');
   for(let j=0;j<4;j++)oval(x+11,115+j*320,4,4,'#375c57')
  }
  for(const x of [214,360,506]){
   L('M'+x+' -22V387',49);L('M'+x+' -22V387',40,'#bcd9cd');
   L('M'+(x-10)+' 120v189',5,ivory);
   rect(x-29,184,58,26,4,'#3b5c5b')
  }
  rect(101,287,518,163,16,navy,5);rect(115,301,490,122,10,'#eeaa47');
  for(const x of [141,578])for(const y of [327,401])oval(x,y,7,7,ivory,3);
  for(let j=0;j<7;j++)path('M'+(169+52*j)+' 400l34 -77h26l-34 77Z',navy,0);
  const phase=at(f,[[39,0],[42,16],[43,108],[44,56],[45,0],[48,108],[49,56],[50,0],[53,108],[54,56],[55,0]])[0];
  for(let i=-1;i<=1;i++){
   const x=360+146*i;
   if(f<46&&i===0)continue;
   rect(x-34,450,68,phase+42,3,'#b1cecc');
   rect(x-52,453+phase,104,50,6,red);
   rect(x-28,500+phase,56,31,3,navy);
   if(phase>60)for(const d of [-1,1])group(()=>L('M0 0l8 24M13 -3l12 15',3.3,white),x+d*37,phase+536,1,-d*.37)
  }
  rect(-124,754,1005,183,12,navy);
  rect(-125,764,1010,95,24,'#c1573d');
  for(let i=-4;i<11;i++){
   const u=90*i+travel%90;
   oval(u,810,36,36,'#96b5ae',4);
   oval(u,810,13,13,navy,3);
   group(()=>L('M-8 0H8',4,ivory),u,810,1,travel/39)
  }
  L('M-160 747H896',20);L('M-160 747H896',11,'#efd39e');
  for(let i=-10;i<2;i++){
   const u=360+i*146+travel;
   if(u<-53||u>785)continue;
   const press=i===0?37:i>=-1?43:i>=-4?48:53;
   if(i<-7||f<press)continue;
   const h=at(f-press,[[0,.44],[1,.73],[2,1]])[0];
   group(()=>{
    rect(-31,-25,62,20,3,'#376765',3);
    c.translate(0,-23);c.scale(1,h);candle(0,0,0,1.18)
   },u,745)
  }
 },360,678+57*sat((42-f)/3),z)
}
function party(f,index){
 const bgs=['#6c9d9a','#e8a65f','#99adc0','#dc8463','#70a39d','#ecbd68','#7e94a8','#dc8868','#69958a'];
 field(bgs[index]);
 for(const x of [54,172,286,395,504,620,733]){
   const y=61+95*sin((x+60)/860*PI);
   group(()=>P('M-49 -1L0 99L49 0Z',[red,brass,'#53868d',ivory,'#bf8190'][(index+Math.floor(x/110))%5],5),x,y,1,.33*cos(x/251))
 }
 L('M-70 66Q368 251 786 70',5);
 const y=581+10*sin(f*.71+index);
 const tilt=.064*sin(f*.62+index);
 bodyCat(index,f,y,tilt);
 P('M-45 811Q389 801 774 804V1275H-45Z','#b96b49',6);
 P('M-40 818L770 809V930L-30 945Z','#db9660',5);
 cake(483,740,1.16);
 for(let j=0;j<1+index%3;j++){
   const u=483+(j-(index%3)/2)*64;
   candle(u,740,0,.84);
   group(()=>light(30+(f+j)%8,0,0),u-3,618,.79,.07*sin(f+j))
 }
 if(index===4){fork(68,670,-.15,1.38);oval(68,670,20,20,ink)}
}
function bodyCat(index,f,y,tilt){
 const eyes=['smile','up','flat','glance','flat','smile','smile','glance','up'][index];
 solid('M142 '+(y+32)+'L278 '+(y+38)+'L301 920H106Z');
 const arms=sin(.59*f+index)*48;
 line('M169 712L97 769L'+(index===4?'68 670':'57 '+(611+arms)),17);
 line('M249 702L314 755L315 '+(608-arms),17);
 group(()=>catFace((f+index*5)%21===1?'blink':eyes,index===4?0:2,2),207,y,2.53,tilt);
 if(index===4){
  group(()=>group(partyHat,26,-67,1.34,.04),207,y,1,tilt);
  oval(68,670,24,23,ink);
 }else group(()=>{
   P('M-66 6L0 -176L65 3Q0 21 -66 6Z',[red,'#73bcda',brass,'#d77b91'][index%4],5);
   P('M-48 -40L-36 -76L28 -101L42 -62Z',ivory,0);
   oval(0,-176,14,14,ivory,4)
 },231,y-68,1,tilt)
}
function many(f){
 field(navy);
 const zoom=at(f,[[58,1],[60,.97],[61,.88],[62,.77],[63,.64],[64,.51],[65,.42],[66,.36],[67,1/3]])[0];
 const starts=[62,60,62,59,58,59,62,60,62];
 for(let i=0;i<9;i++){
  const t=f-starts[i];if(t<0)continue;
  const x=360+(i%3-1)*720*zoom,y=640+(Math.floor(i/3)-1)*1280*zoom;
  group(()=>{
   c.translate(-360,-640);
   cut('M4 5H716V1275H4Z',()=>party(f,i))
  },x,y,zoom*(i===4?1:t===0?.68:t===1?.94:1))
 }
}
function scene(f){
 if(f<39)voyage(f);else if(f<58)factory(f);else many(f)
}

function caption(f){
 const t=at(f,[[0,''],[1,'آلمانیا مهاجرت کردن.'],[18,''],[21,'رسمشونم رفت'],[28,'آمریکا.'],[35,''],[39,'شمع‌ها'],[44,'تولید انبوه شدن.'],[55,''],[58,'جشن‌ها بیشتر شدن.'],[71,'']])[0];
 if(!t)return;
 group(()=>{
   c.direction='rtl';c.textAlign='center';c.textBaseline='middle';c.font='42px Tahoma,Arial,sans-serif';
   const w=Math.ceil(c.measureText(t).width)+29;
   box(360-w/2,946,w,66,'rgba(20,12,10,.78)');
   c.fillStyle='#fffcf8';c.shadowColor='#080708';c.shadowOffsetY=3;c.shadowBlur=2;c.fillText(t,360,974)
 })
}
export async function paint(ctx,f,subtitles=true){
 if(f===0)return previous(ctx,68,false);
 if(!ready){
  tex=new Image();tex.src='/art/paper.png';
  ready=Promise.all([tex.decode(),loadFur(new URL('../leaf-cat/reference.jpg',import.meta.url).href)])
 }
 await ready;c=ctx;begin(c);c.save();
 try{
  scene(f);
  group(()=>{c.globalCompositeOperation='multiply';paper(4,1280,.16)});
  if(subtitles)caption(f)
 }finally{c.restore()}
}

function fork(x,y,a,s=1){
 group(()=>{
   P('M-5 30L-4 -44Q-22 -47 -20 -70L-19 -103L-14 -104L-12 -70L-5 -70L-3 -104H1L3 -70L10 -69L13 -104H18L19 -68Q19 -50 5 -44L6 30Q-1 35 -5 30Z','#d4e4e6',3.3);
   L('M-2 -41L-2 -14',1.8,white)
 },x,y,s,a)
}
