import {begin,group,path,box,line,solid,oval,catFace,arm,loadFur} from '../sculpt-v2/cat-rig.js';
export const frames=146;
let c,ready;
const {sin,cos,PI,abs,min,max}=Math;
const black='#1e1522',brass='#ed9b42',paper='#fff6d2';
const L=(d,w=3,color=black)=>line(d,w,color);
const P=(d,fill,w=4,col=black)=>path(d,fill,w,col);
const between=(f,a,b)=>a<=f&&f<b;
function mix(f,list){
 if(f<=list[0][0])return list[0].slice(1);
 for(let i=1;i<list.length;i++){
   const a=list[i-1],b=list[i];
   if(f<=b[0])return b.slice(1).map((v,j)=>a[j+1]+(v-a[j+1])*(f-a[0])/(b[0]-a[0]))
 }
 return list.at(-1).slice(1)
}
function star(x,y,r,col=paper){
 group(()=>P('M0 -12Q1 -1 9 0Q1 1 0 12Q-1 1 -9 0Q-1 -1 0 -12Z',col,0),x,y,r)
}
function room(f){
 const off=between(f,70,84);
 box(-110,-130,960,1600,'#527f87');
 P('M-80 51Q393 83 836 28V1023H-80Z','#89ada2',0);
 // A pool of candlelight on the plaster wall.
 if(!off){
   const b=f>=88&&f<99?1.09:between(f,64,70)?.86:1;
   oval(527,593,492*b,513*b,'#c7c394');
   oval(538,563,(313+[1,5,0,-2,2][f%5])*b,350*b,'#efd29a')
 }
 P('M-120 957L866 943V1410H-120Z','#ad6554',4);
 P('M-110 926L818 909V956L-110 974Z','#814b49');
 L('M-90 932L856 916',5,'#dc9171');
 L('M19 976L-200 1213M314 966L256 1360M612 963L896 1368M-70 1151L803 1127M97 1273L181 1270M504 1197L631 1193',3,'#7c4747');
 // The arched window is outside the acting area.
 group(()=>{
  P('M-15 225L-19 89Q-13 -21 94 -16Q194 -15 195 94L197 221Z','#406775',4);
  P('M0 208L-2 89Q1 0 89 -2Q178 -4 181 92L183 208Z','#213452');
  P('M2 118Q91 150 180 104L181 208L1 208Z','#304863',0);
  P('M109 19Q50 73 123 99Q74 118 55 74Q42 26 109 19Z','#ffe8a0',0);
  for(const [x,y,r] of [[30,73,.62],[139,70,.85],[117,135,.54],[44,123,.36],[163,117,.37],[76,159,.5]])star(x,y,r);
  P('M1 178L21 158L46 172L65 148L92 172L128 161L143 168L180 149L181 209H1Z','#17263b',0);
  L('M21 179V188M30 179V187M116 185V193M128 183V191',5,'#ffd57d');
  P('M-32 207L212 204L210 229L-30 233Z','#d58e61',4);
  L('M-25 214L192 211',4,'#faca89')
 },34,97,1.04,-.023);
 // Woven oval rug and cast shadows.
 oval(324,1053,437,108,'#6c3641',4);
 oval(323,1046,424,97,'#c04d4a',3);
 oval(321,1044,375,75,'#f3a761',0);oval(321,1044,365,69,'#983c45',0);
 for(let j=0;j<21;j++){
   const a=(j+.5)*PI/21;
   group(()=>P('M-13 0L1 -6L13 0L1 6Z','#ffe0a2',0),322+396*cos(a),1045+84*sin(a),1,.21*-cos(a))
 }
 oval(577,1032,153,16,'#642f3e');
}
function table(){
 P('M436 790L477 801L427 1035L408 1034Z M610 796L648 801L677 1036L656 1036Z','#8a4340',5);
 P('M531 774L557 780L558 995L540 995Z','#653637');
 P('M445 787L633 781L641 845L440 848Z','#a44f39');
 L('M456 833L616 829M438 890L417 1018M644 894L659 1005',4,'#d77951');
 P('M381 763L694 761L695 799L383 804Z','#b45d42',5);
 P('M381 763Q402 741 543 740Q678 741 694 761Q650 781 475 776Q391 775 381 763Z','#e79458',4);
 L('M399 786L512 784M625 784L667 781',3,'#f6995e');
 oval(533,757,87,9,'#a9593a');
}
function holder(){
 // A bent brass handle, base, wax and a hanging bead.
 P('M592 696C646 628 696 705 634 732L596 741L591 721C678 718 632 650 606 708Z',brass,4);
 P('M515 720L558 722L564 741Q602 744 598 755L472 756Q470 745 507 742Z',brass,4);
 P('M443 694L628 692Q622 740 534 741Q467 743 443 694Z','#c16b31',4);
 L('M461 709Q487 728 544 727',5,'#ffb945');
 oval(535,696,93,13,'#fbc459',4);oval(533,696,75,7,'#9b4b30');
 P('M486 568L580 565L581 695Q531 707 484 694Z','#fff2c9',4);
 P('M487 655L579 597V626L487 685Z M508 697L579 649V678L546 699Z M488 602L535 574L572 573L487 633Z','#f05e52',0);
 P('M563 577L577 573L579 694L563 697Z','#84402630',0);
 P('M484 570Q488 551 524 556Q576 546 583 567L582 617Q581 635 570 627Q565 625 566 602Q566 589 558 594Q543 606 527 593Q515 583 511 613C510 637 490 633 492 616L493 599Q480 595 484 570Z','#fff6cf',3.7);
 L('M489 568Q523 582 574 564',2.5,'#e1a966');
 L('M535 568Q537 549 529 532',6);
 oval(529,534,4.7,5,'#fa6634')
}
function winds(x,y,s,flip,f,strong){
 group(()=>{
   c.scale(flip,1);
   const shift=[0,12,21][f%3];
   const color='#fffceb';
   L('M7 1Q80 -5 '+(132+shift)+' 3',strong?5:3,color);
   L('M23 -11Q59 -17 99 -15Q156 -9 152 -39Q148 -60 130 -49Q121 -39 135 -34',strong?4:3,color);
   L('M32 13Q75 11 99 24C158 53 156 7 132 19',strong?4:3,color);
   if(strong){
    L('M'+(35+shift)+' -29L95 -34M68 41L117 54M156 16L215 23M184 -22L259 -36',3.6,color);
    if(f%2)star(164,-13,.72,color)
   }
 },x,y,s)
}
function smoke(x,y,t,k=1){
 group(()=>{
   c.globalAlpha=max(0,1-t/17);
   for(let j=0;j<2;j++){
    const u=t-3*j;if(u<0)continue;
    const h=13+u*7;
    L('M0 '+(-5*u)+'q'+(-18+5*sin(u))+' -17 2 -32t'+(-6+sin(u)*14)+' '+(-h*.33)+'t8 '+(-h*.34),3.7,'#f3ead4')
   }
 },x,y,k)
}
function fire(f){
 if(between(f,70,84)){smoke(529,535,f-70);return}
 const [lean,tall,wide]=mix(f,[
  [0,0,1,1],[31,0,1,1],[32,20,.78,1],[33,80,.51,1.08],[35,96,.44,1],[36,68,.59,.9],[37,-29,1.22,.84],[39,9,.94,1],[40,0,1,1],
  [60,0,1,1],[61,32,.84,1],[62,67,.58,1.23],[64,74,.46,1.02],[66,72,.34,.82],[68,64,.18,.44],[69,18,.1,.25],
  [84,-6,.43,.45],[85,-13,1.43,1.33],[86,4,1.16,1.22],[88,0,1.14,1.22],
  [92,5,1.08,1.19],[94,20,1.33,1.27],[96,41,1.45,1.47],[97,-26,1.13,1.3],[99,-45,1.06,1.32],[103,-22,1.12,1.28],[105,9,1.18,1.18],[107,0,1.07,1.09],
  [129,0,1.07,1.09],[131,13,1.14,1.2],[132,-23,.94,1.13],[135,1,1.08,1.1],[138,0,1,1]]);
 const jitter=[1,4,0,-3,-5,1,6,-3][f%8];
 if(between(f,34,41)||between(f,63,70)){
    const t=f<50?f-34:f-63;
    for(let i=0;i<3;i++){
     if(t>=i)oval(587+12*(t-i)+i*4,491-13*(t-i)+i*8,3,5,'#fff5b3')
    }
 }
 const face=f>=86,blow=between(f,97,105)||between(f,132,135);
 group(()=>{
   c.transform(wide,0,-(lean+jitter)/111,tall,0,0);
   const tip=jitter*.62;
   P('M2 5C-33 4 -46 -24 -34 -53Q-30 -42 -23 -40C-27 -77 8 -79 '+tip+' -115Q29 -96 25 -63Q33 -68 35 -77C56 -29 30 3 2 5Z','#f36b2e',3.65);
   P('M0 2C-29 -2 -32 -23 -23 -39L-15 -28Q-18 -53 7 -80Q8 -62 20 -53Q31 -28 22 -13Q12 2 0 2Z','#ffcf3d',0);
   P('M3 0Q-16 -5 -11 -22Q-3 -19 6 -42Q23 -8 3 0Z','#fff8ba',0);
 },529,534);
 if(face)group(()=>{
  const shut=blow||f===110||f===136;
  for(let j of [-1,1]){
   const x=j*10;
   if(shut)L('M'+(x-5)+' -1l9 1',3);
   else{
     oval(x-2,-1,3,6,black);
     if(f<98)L('M'+(x-6)+' '+(-13-2*j)+'l12 '+(-5*j),2.6)
   }
  }
  if(blow||between(f,94,97)||f===131)oval(-5,12,blow?5:6,blow?5:8,black);
  else L(f<97?'M-8 13Q-2 8 4 12':'M-9 10Q-4 18 5 9',2.8)
 },523+lean*.38,534-39*tall,1.04);
 if(f===85||f===86)for(let i=0;i<7;i++)group(()=>L('M0 -88L0 -110',5,'#fff6b8'),529,475,1,(i-3)*.65);
 if(between(f,97,105))winds(486,507,f===97?1.21:f===98?1.57:1.9,-1,f,true);
 if(between(f,132,135))winds(494,505,1.02,-1,f,false)
}
// Eye and hip anchors are separate so a long inhale can shift the ribs while paws stay planted.
const poses=[
 [18,202,481,202,899,0,0],[19,218,509,218,911,0,.1],[20,205,474,214,896,0,-.045],[21,204,482,211,899,0,0],
 [24,204,482,211,899,0,0],[25,195,475,211,899,.14,-.045],[27,177,449,210,897,.51,-.092],[29,178,449,210,897,.54,-.092],
 [30,223,468,210,898,.31,.05],[31,306,492,226,900,.03,.095],[32,320,495,232,903,0,.08],[35,329,501,232,908,0,.08],[36,320,497,230,904,0,.07],
 [37,277,484,224,901,0,.05],[38,252,472,220,898,0,-.04],[40,259,484,219,899,0,0],[43,260,484,219,899,0,0],
 [44,229,486,217,898,0,-.078],[46,213,480,214,899,0,0],[50,213,480,214,899,0,0],
 [51,223,509,212,913,0,.085],[52,229,526,213,915,0,.085],[53,198,477,210,902,.15,-.06],[55,191,455,210,896,.53,-.08],[57,189,442,215,888,.97,-.095],[59,189,442,215,888,1.02,-.095],
 [60,244,452,216,885,.8,.025],[61,330,477,236,894,.39,.09],[62,347,484,241,897,.12,.08],[64,355,486,242,898,0,.075],[69,369,493,245,903,0,.025],
 [70,373,506,245,909,0,.12],[71,353,495,243,909,0,.08],[73,305,487,228,902,0,.045],[76,290,479,219,899,0,.015],
 [78,290,479,219,899,0,.015],[79,261,468,214,897,0,-.095],[81,260,470,214,897,0,-.09],[84,260,470,214,897,0,-.09],
 [85,249,510,211,908,0,.09],[86,246,519,210,910,0,.09],[87,197,439,205,882,0,-.16],[88,205,452,206,894,0,-.12],[90,205,452,206,894,0,-.12],
 [91,223,478,211,898,0,0],[92,223,452,211,895,0,-.045],[95,233,449,216,895,0,-.015],[96,227,459,212,897,0,-.02],
 [97,191,479,211,908,0,-.12],[98,132,534,207,915,0,-.47],[99,36,575,184,893,0,-.78],[100,-90,584,115,850,0,-1.16],[101,-243,565,-16,792,0,-1.44],[102,-402,572,-195,760,0,-1.49],[103,-553,586,-338,768,0,-1.58]];
function head(f,x,y,s,r,chest=0){
 const puff=between(f,31,37)||between(f,61,71);
 const inhale=between(f,25,30)||between(f,53,60);
 const hit=f>=97,peek=f>=110;
 const closed=[15,21,30,44,51,52,60,74,85,86,91,125,133,134,135].includes(f);
 const eyes=puff||closed?'blink':f>=78&&f<=84?'smile':between(f,87,104)||between(f,115,119)||f>=132?'panic':between(f,37,44)?'up':f>=120?'flat':'glance';
 const lip=between(f,78,85)?4:between(f,87,104)?1:0;
 const turn=f>=125&&f<=131?0:4;
 group(()=>{
   if(inhale||chest>.2){
     oval(6,14,39+chest*16,24+chest*12,'#150e0b');
     oval(42,14,17+chest*25,22+chest*13,'#150e0b')
   }
   catFace(eyes,lip,turn,hit?(peek?.47:.87):chest*.14,hit?(peek?-2.8:-4.3):puff?.52:0);
   if(inhale){
     oval(25,30,7+chest*5,7+chest*6,'#ffe8cb');
     oval(25,30,4+chest*4,4+chest*4,'#54212b');
   }
   if(puff){
     solid('M23 20Q47 15 58 16L57 31Q39 29 24 33Z');
     oval(56,24,4.7,7,paper);oval(57,24,2.4,4,black);
   }
   if(hit){
     L('M-16 -57L-50 -64L-45 -55L-75 -60M48 -44L62 -55L73 -51L86 -69',3.3,'#211613');
     if(peek)L('M12 27L27 27',1.8,paper)
   }
 },x,y,s,r);
 if(puff)winds(x+s*(58*cos(r)-24*sin(r)),y+s*(58*sin(r)+24*cos(r)),f<40?.86:.68,1,f,f>60);
}
function paw(x,y,dir,r=0){
 group(()=>{c.scale(dir,1);solid('M-7 -16L5 -13L26 1L-7 0Z')},x,y,1.3,r)
}
function cat(f){
 if(f<4||f>=104)return;
 const walk=f<19,k=(f-4)%6,pass=[.5,0,1,.5,0,1][k],hit=f>=97;
 let [x,y,hx,hy,b,r]=walk?[-133+25*(f-4),470+pass*16,-148+25*(f-4),891+pass*8,0,[.01,.025,.04,.018,.02,.04][k]]:mix(f,poses);
 const ax=x+(hx-x)*.24,ay=y+(hy-y)*.24;
 const sway=walk?sin(f*.75)*13:sin(f*.34)*6;
 const floor=1032;
 if(!hit){
  line('M'+(hx-42)+' '+(hy-7)+'C'+(hx-60)+' '+(hy+100)+' '+(hx-187)+' '+(hy+109+sway)+' '+(hx-141-b*30)+' '+(hy-52+sway-b*50),11.4);
 }else line('M'+(hx-44)+' '+(hy-4)+'q-35 65 -114 24t-57 -70',11);
 for(let j of [-1,1]){
    let fx=hx+21*j,fy=floor,dx=hx+19*j,dy=hy+67,dir=j,rot=0;
    if(walk){
      const step=(k+(j>0?0:3))%6;
      const [kx,ky,tx,ty]=[[48,53,56,0],[28,59,31,0],[20,54,6,0],[-18,60,-19,0],[-34,61,-44,0],[26,33,-23,-43]][step];
      dx=hx+kx;dy=hy+ky;fx=hx+tx;fy+=ty;dir=1;rot=step===5?.77:0
    }else if(f<99){
      fx=211+j*32;dx=fx+(hy-898)*(j<0?-1.35:1.55);
      if(f>=31&&f<37||f>=61&&f<=70){dx+=j===1?20:5;if(j<0){fy-=15;dir=1;rot=.48}}
    }else{
      const t=f-99;
      dx=hx+50+36*j;dy=hy+53+20*j;fx=hx+124+23*j;fy=hy+57+58*j+sin(t*3)*34;dir=1;rot=-1.05
    }
    arm([[hx+16*j,hy-8],[dx,dy],[fx,fy-6]],14);paw(fx,fy,dir,rot)
 }
 // Gesture lines join the moving shoulders, with the elbows timed to the passing leg.
 for(const j of [-1,1]){
  const shoulder=[ax+j*36,ay];
  let elbow=[ax+59*j,ay+119],hand=[hx+73*j,hy-83];
  if(walk){
    const sw=[-1,-.68,.17,1,.68,-.17][k]*j;
    elbow=[ax+j*10+sw*70,ay+109];hand=[hx+j*12+sw*131,ay+216-abs(sw)*55]
  }else if(hit){
    elbow=[ax+94,ay+82*j];hand=[ax+212,ay+111*j+sin(f*3)*27]
  }else if(between(f,86,92)){
    elbow=[ax+111*j,ay+73];hand=[ax+149*j,ay-51+11*sin(f*2)]
  }else if(between(f,78,85)){
    elbow=[ax+103*j,ay+82];hand=[hx+57*j,hy-122]
  }else if(b>.05){
    elbow=[ax+(97+66*b)*j,ay+161];hand=[ax+j*(65+58*b),ay+180-138*b]
  }else if(between(f,30,38)||between(f,60,73)){
    const d=f>50?1:.72;
    elbow=[hx-75*d+52*j,ay+120];hand=[hx-167*d+24*j,ay+147+33*j]
  }
  arm([shoulder,elbow,hand],8.3)
 }
 // The profile changes with breathing. Keep the hem firmly attached to the hips.
 solid('M'+(x-37)+' '+(y+5)+'Q'+(ax-43-151*b)+' '+(ay+46)+' '+(hx-68)+' '+hy+'L'+(hx+67)+' '+(hy-1)+'Q'+(ax+43+164*b)+' '+(ay+46)+' '+(x+34)+' '+(y+4)+'Z');
 head(f,x,y,1.34,r,b);
 if(between(f,53,60)||between(f,26,30)){
   for(let j=0;j<3;j++){
    const u=((f+j*3)%5)*15;
    L('M'+(x+95+u)+' '+(y+13+j*25)+'l'+(25+u*.36)+' '+((j-1)*15),3.6,'#fff6d8')
   }
 }
}
function returnCat(f){
 const [x,y,r]=mix(f,[[111,-174,588,.45],[113,-82,542,.41],[115,90,490,.29],[116,140,478,.24],[118,126,488,.25],[123,126,488,.25],[125,130,480,.11],[126,134,482,.025],[131,134,482,.025],[132,117,505,-.06],[133,62,584,-.21],[134,-120,687,-.31],[135,-264,690,-.33]]);
 solid('M'+(x-39)+' '+(y-3)+'Q-43 682 -171 819L-122 1100L-24 1106Q-10 756 '+(x+26)+' '+(y+22)+'Z');
 head(f,x,y,1.5,r);
 if(f<126)smoke(x-48,y-87,f-111,.83)
}
export async function paint(ctx,f){
 ready??=loadFur(new URL('../leaf-cat/reference.jpg',import.meta.url).href);
 await ready;
 c=ctx;begin(c);c.save();
 try{
  const close=between(f,47,95),end=f>=111;
  const zoom=close?1.28:end?1.18:1;
  const jig=between(f,98,104)?[9,-10,5,-4,2,0][f-98]:0;
  c.translate(360+jig,640-jig*.52);c.scale(zoom,zoom);c.translate(close?-349:end?-338:-360,close?-557:end?-556:-640);
  room(f);
  if(f>=4&&f<102)oval(f<19?-148+(f-4)*25:f>98?210-(f-98)*85:212,1033,100,10,'#692d38');
  table();holder();
  if(between(f,70,84))box(-90,-60,920,1510,'#1b24537a');
  if(f<104)cat(f);else if(between(f,111,135))returnCat(f);
  fire(f);
  if(between(f,99,104))for(let j=0;j<5;j++)L('M'+(57+sin(j+f)*100)+' '+(362+j*115)+'l'+(167-13*j)+' -12',4,'#fff7db');
 }finally{c.restore()}
}

