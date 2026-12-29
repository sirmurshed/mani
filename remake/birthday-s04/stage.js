import {paint as previous} from '../birthday-s03-dusk/stage.js';
import {begin,group,path,box,line,solid,oval,catFace,arm,loadFur} from '../sculpt-v2/cat-rig.js';
export const frames=69;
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
// Match the slim silhouette from the model sheet. Keep the hem behind the table.
function body(x,y,s,r,base,w,bottom){
 const pt=(u,v)=>[x+s*(u*cos(r)-v*sin(r)),y+s*(u*sin(r)+v*cos(r))].join(' ');
 solid('M'+pt(-29,17)+'L'+pt(26,21)+'L'+(base+w)+' '+bottom+'L'+(base-w)+' '+bottom+'Z')
}
function forkHand(x,y,a,s=1){
 fork(x,y,a,s);
 group(()=>{
    solid('M-18 17C-29 5 -20 -16 -7 -17L9 -16Q22 -11 17 6Q14 21 -18 17Z');
    L('M11 -9Q5 -4 1 -5M13 -1L4 2',1.7,'#785445')
 },x,y,s,a)
}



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

const waxSticks=[[0,357,733,.85,.67],[1,302,736,.69,.79],[2,407,741,.66,.72]];

const sat=t=>Math.max(0,Math.min(1,t));
const ease=t=>sat(t)**2*(3-2*sat(t));
const ice='#e2f8ff',mist='#a5d5ed';
function bloom(x,y,r,tint,amount=1){
 group(()=>{
  const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,tint);g.addColorStop(1,'rgba(9,24,41,0)');
  c.globalAlpha*=amount;c.globalCompositeOperation='screen';box(x-r,y-r,r*2,r*2,g)
 })
}
function wall(f,lift=0){
 const g=c.createLinearGradient(0,0,500,1180);
 g.addColorStop(0,'#101427');g.addColorStop(.51,'#263354');g.addColorStop(1,'#0e111f');
 field(g);
 if(f<41){
  // Pan the window and the candle together.
  group(()=>{
   P('M475 -1250H1090V0H490Z','#36477a',11);
   P('M441 -1250H492L505 4L451 6Z','#33283a',10);
   P('M407 -14L1043 -21V43L409 48Z','#352438',10);
   L('M412 -7L752 -10',4,'#748ca5');
   L('M477 -486L944 -485',51);L('M477 -486L944 -485',37,'#33283a');
   for(const [x,y] of [[574,-269],[658,-190],[525,-82],[593,-376],[710,-423]])path('M'+x+' '+y+'l5 13l9 4l-10 4l-4 14l-4 -14l-10 -4l11 -4Z','#d4e5e9',0);
  },174,-76+lift);
 }
 group(()=>{c.globalCompositeOperation='multiply';paper(2,1280,.28)});
}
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
function wickShot(f){
 const lift=at(f,[[1,0],[6,2],[7,10],[8,23],[9,46],[10,79],[11,119],[12,166],[13,222],[14,283],[15,346],[16,410],[17,482],[18,552],[19,624],[20,697],[21,762],[22,826],[23,886],[24,942],[25,993],[26,1031],[27,1062],[28,1085],[29,1100],[30,1112],[31,1119],[32,1123]])[0];
 wall(f,lift);
 const z=4.05,wy=680+lift;
 if(f<22){
  const lightLevel=1-ease((f-2)/6);
  bloom(362,wy-74,660,'#ffa942',.82*lightLevel);
  if(!cakeLayer){
   const target=c;
   cakeLayer=document.createElement('canvas');
   cakeLayer.width=720;cakeLayer.height=1280;
   c=cakeLayer.getContext('2d');begin(c);
   group(()=>{
   c.translate(-354,-679.23);
   cake(357,733,.86);
   for(const [i,x,y,s,wax] of waxSticks){
    const used=122*s*wax,top=y+used-145*s;
    cut('M'+(x-28)+' 397h56V'+y+'q-28 4 -56 0Z',()=>candle(x,y+used,0,s));
    group(()=>P('M-16 0Q-5 5 15 0V12Q10 19 5 11Q-2 6 -3 24Q-10 34 -11 18Q-11 13 -16 11Z','#ffeabb',2.4),x,top+21*s,s)
   }
   },360,680,z);
   c=target;begin(c);
  }
  group(()=>{
   c.filter='brightness('+(.41+.59*lightLevel)+') saturate(' +(.57+.43*lightLevel)+')';
   c.drawImage(cakeLayer,0,lift);
  });
  for(const [i,x,y,s,wax] of waxSticks){
    const px=360+z*(x-4*s-354),py=wy+z*(y+122*s*wax-145*s-679.23);
    const age=f-[5,3,4][i];
    if(age<0){
     bloom(px,py-54,235,'#ffb229',.53);
     group(()=>{
      if(age===-1)c.scale(.9,.53);
      light(age===-1?42:age===-2?40:32+f,0,0)
     },px,py,s*z*.88)
    }else if(age<8){
     bloom(px,py,42,'#ff5417',.85*(1-age/8));oval(px,py,9-age,7-age*.65,'#fe7033');
    }
    if(i!==0)ribbon(f,px,py,Math.max(0,age)*45,i+1,20,.43*sat((14-f)/5),11)
  }
 }
 if(f>=5){
  const extent=Math.min((f-4)*64,wy-493+54*sin(f*.4));
  ribbon(f,358,wy,extent,.08,41,.93*(1-ease((f-21)/12)),22);
  ribbon(f,358,wy,extent*.94,.65,61,.38*(1-ease((f-22)/12)),15);
  if(f>14&&f<30){
   group(()=>{
    c.globalAlpha=.74*ease((f-14)/6)*(1-ease((f-23)/7));
    L('M8 106C156 69 192 -71 58 -83C-95 -98 -100 74 9 42Q74 21 21 -11',9,ice);
    L('M25 92C-128 158 -179 -81 -71 -44',4,mist)
   },345,wy-extent+23,.53+(f-15)*.058,(f-16)*.19)
  }
 }
 if(f>=17){
  const size=1.28*(.59+.41*ease((f-17)/12));
  const py=639-54*ease((f-17)/13)+8*sin((f-28)*.36);
  group(()=>slice(f),354+7*sin(f*.31),py,size,-.045+.023*sin(f*.3))
 }
}

function trace(d,progress,w,color){
 if(progress<=0)return;
 group(()=>{
   if(progress<1){
    const svg=document.createElementNS('http://www.w3.org/2000/svg','path');
    svg.setAttribute('d',d);
    const len=svg.getTotalLength();
    c.setLineDash([len*progress,len+3])
   }
   L(d,w,color)
 })
}
function sparkle(x,y,s){
 group(()=>path('M0 -19L4 -5L14 -1L4 4L0 19L-4 4L-15 -1L-4 -5Z',ice,0),x,y,s)
}
function slice(f){
 const age=f-57;
 const top='M-163 -9Q-41 -50 84 -107C135 -85 163 -47 163 3Q35 23 -163 -9Z';
 const side='M-163 -9Q-37 13 163 3L161 124Q48 150 -163 107Z';
 const bottom='M-163 107Q48 150 161 124L163 3C163 -47 135 -85 84 -107Q-41 -50 -163 -9L-163 107';
 const icing='M-163 -9Q-38 12 163 3L162 31C141 28 156 72 132 66C117 62 136 31 108 33Q66 39 52 33C30 29 60 100 29 86C12 79 30 33 8 32L-34 28C-62 26 -39 65 -63 58C-78 54 -63 26 -87 24Q-138 21 -163 8Z';
 const middle='M-163 46Q-18 83 161 74L161 96Q-36 104 -163 67Z';
 const cakeAlpha=ease((f-18)/10)*(1-ease(age/6));
 bloom(0,0,270,'#7dcbe5',cakeAlpha*.41);
 if(age<6){
  c.save();
  if(age>=0){
   const gap=new Path2D('M-300 -310H300V310H-300Z');
   gap.ellipse(-11,age===0?102:30,40+age*18,age===0?34:48+age*28,.04,0,2*PI);
   c.clip(gap,'evenodd');
  }
  group(()=>{
   c.globalAlpha=cakeAlpha;
   path(side,'rgba(138,186,225,.55)',0);
   path(top,'rgba(187,221,240,.7)',0);
   path(icing,'rgba(248,255,255,.86)',0);
   path(middle,'rgba(233,250,255,.73)',0);
   for(const [x,y] of [[-98,-11],[-48,-17],[26,-20],[59,-69],[106,-25],[80,-16]])L('M'+x+' '+y+'l10 -6',5,'#8daed6')
  });
  group(()=>{
   c.globalAlpha=1-ease(age/5);
   trace(bottom,sat((f-17)/10),6.2,ice);
   trace(icing,sat((f-20)/8),4.4,white);
   trace(middle,sat((f-21)/8),3.7,ice);
   if(f>=24){
    for(const [x,y] of [[-68,-20],[98,-42],[129,-14]])group(()=>{
     path('M-16 -2Q-21 -10 -10 -15Q-11 -22 5 -30Q3 -20 11 -18Q24 -7 14 -2Q3 3 -16 -2Z',white,2.4,mist)
    },x,y,.9*ease((f-23)/5))
   }
  });c.restore()
 }
 if(f>=25&&age<9)group(()=>{
  c.globalAlpha=1-ease((age-1)/7);
  bloom(0,-24,87,'#ffa4b3',.47);
  path('M-1 -39C-8 -49 -33 -43 -27 -22C-20 1 11 4 22 -17Q33 -44 3 -39Z','#ff6663',3.3,white);
  L('M0 -34Q6 -69 27 -75',4,ice);L('M-16 -32l-4 7',5,white)
 },21+Math.max(0,age)*8,-36-Math.max(0,age)*22,1.56*ease((f-24)/5),.09*Math.max(0,age));
 if(f>26&&f<57)for(const [x,y,p] of [[-139,-109,.4],[165,-96,2],[-190,68,4],[119,160,1.6]]){
   sparkle(x,y,.23+.67*(1+sin(f*.6+p))*.5)
 }
 if(age<0)group(()=>{
  c.globalAlpha=.72*ease((f-18)/10);
  L('M-104 140Q-12 173 121 152C242 133 219 22 183 47Q170 61 189 72',3.7,ice);
  L('M-171 102C-240 63 -221 -43 -170 -31T-161 -65',4,mist)
 },4*sin(f*.33),7*cos(f*.34),1)
}
function kidClose(f){
 const x=138,y=639,r=-.07,S=3.45;
 bloom(462,450,545,'#5483b9',.43);
 bloom(162,842,486,'#a85e38',.43);
 // Plain, shadowed wall and a short run of the same party flags.
 group(()=>{
  L('M-40 41Q300 204 814 -2',6);
  for(const [u,v,a,h] of [[43,76,.32,'#8d4237'],[175,104,.14,'#335b64'],[317,117,-.05,'#88473a'],[458,105,-.18,'#27536a'],[594,74,-.32,'#a17a3b'],[713,34,-.36,'#793e41']])
   group(()=>P('M-52 -1L-5 138L52 -3Z',h,5),u,v,1,a)
 },0,-54);
 // The mouth is the only moving part of the speaking pose.
 const lip=at(f,[[41,2],[43,1],[44,0],[45,3],[46,2],[47,0],[48,1],[49,0],[50,3],[51,2],[52,0],[53,1],[54,0],[55,1],[57,2],[58,1],[59,0],[60,4],[61,0]])[0];
 body(x,y,S,r,120,158,1387);
 line('M70 865Q12 1017 -39 1253',24);
 group(()=>{
   catFace('flat',0,1.3,0,0);
   if(lip===1){oval(18,25,4.2,5.5,cream);oval(18,25,2.3,3,ink)}
   if(lip===2)path('M11 22Q20 21 26 21C26 32 12 33 11 22Z',cream,0);
   if(lip===3)L('M10 25L27 24',2.4,cream);
   if(lip===4)L('M11 23Q17 27 25 22',1.8,cream);
 },x,y,S,r);
 group(()=>group(partyHat,37,-91,1.84,-.022),x,y,1,r);
 group(()=>{c.globalCompositeOperation='multiply';field('#c7bac7')});
 const age=f-57;
 const [cx,cy,angle]=at(f,[[41,534,421,-.05],[57,533,400,-.12],[58,533,367,-.2],[59,541,357,-.09],[60,541,341,.02]]);
 group(()=>slice(f),cx,cy+4*sin(f*.52),.79,angle);
 if(f>=54){
  const [u,v,a]=at(f,[[54,422,1430,.13],[55,439,1140,.146],[56,470,822,.12],[57,489,638,.133],[58,511,487,.09],[59,510,501,.079],[60,507,522,.082],[61,508,518,.079],[65,508,518,.079],[67,503,538,.11]]);
  const elbow=at(f,[[54,1273],[55,1194],[56,1093],[57,1013],[58,942],[59,961],[60,977],[61,970],[67,981]])[0];
  line('M224 853L381 '+elbow+'L'+u+' '+v,26);
  if(f===55||f===56)L('M399 '+(v-141)+'l-19 226M545 '+(v-116)+'l-3 86',5,cream);
  forkHand(u,v,a,2.03);
  L('M'+(u+14)+' '+(v+12)+'l6 -9',3.8,'#97664b');
 }
 if(age>=0)burst(age)
}
function burst(t){
 // Curl the rim of the wish away from the three tines.
 const y=[494,372,346,327,319,308,302,299,290,280,275,272][t];
 if(t<=2)group(()=>{
  for(let i=0;i<8;i++){
   group(()=>L('M0 -63L5 -98',6.5,white),0,0,1,i*.785)
  }
 },526,y,t===0?.73:t===1?1.27:.95,.12);
 if(t>=1){
  for(const side of [-1,1])group(()=>{
   c.scale(side,1);c.globalAlpha=sat(1-(t-4)/6);
   L('M-2 0C27 61 97 55 96 4C92 -43 34 -43 41 -10Q43 1 57 -3',7,ice);
   L('M25 62Q97 84 124 17',3,mist)
  },529+side*(21+t*8),y+59-7*t,.49+t*.093,side*(t*.19-.42));
 }
 if(t>=3)for(let i=0;i<10;i++){
  const a=i*2.39;
  sparkle(526+cos(a)*(103+t*10),y+sin(a)*(51+9*t),sat((11-t)/7)*(.48+.26*cos(a)))
 }
 if(t>=5){
  ribbon(t,514,312-(t-5)*8,32+(t-5)*29,1,29,sat((t-4)/3)*.84,16);
  ribbon(t,514,312-(t-5)*8,26+(t-5)*30,1.6,32,sat((t-4)/3)*.49,8)
 }
}
function scene(f){
 if(f<41)wickShot(f);else {wall(f);kidClose(f)}
}
function caption(f){
 const t=at(f,[[0,''],[1,'دودشون قرار بود'],[11,'آرزوی بچه‌ها رو'],[22,'ببره بالا.'],[32,''],[41,'آرزوم اینه'],[49,'این کیکو'],[54,'بخورم.'],[62,'']])[0];
 if(!t)return;
 group(()=>{
   c.direction='rtl';c.textAlign='center';c.textBaseline='middle';c.font='42px Tahoma,Arial,sans-serif';
   const w=Math.ceil(c.measureText(t).width)+29;
   box(360-w/2,946,w,66,'rgba(20,12,10,.78)');
   c.fillStyle='#fffcf8';c.shadowColor='#080708';c.shadowOffsetY=3;c.shadowBlur=2;c.fillText(t,360,974)
 })
}
export async function paint(ctx,f,subtitles=true){
 if(f===0)return previous(ctx,75,false);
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
