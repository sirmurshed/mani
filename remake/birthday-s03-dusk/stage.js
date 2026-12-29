import {begin,group,path,box,line,solid,oval,catFace,arm,loadFur} from '../sculpt-v2/cat-rig.js';
export const frames=76;
let c,tex,ready;
const {sin,cos,PI}=Math,ink='#130e10',white='#fffcf2';
const L=(d,w=4,h=ink)=>line(d,w,h);
const P=(d,h,w=4)=>path(d,h,w,ink);
const field=h=>box(-120,-120,1000,1640,h);
const inRange=(f,a,b)=>a<=f&&f<b;
function paper(tile,h=1280,alpha=1){
 group(()=>{c.globalAlpha=alpha;c.drawImage(tex,(tile-1)%2*627+5,Math.floor((tile-1)/2)*627+5,616,616,0,0,720,h)})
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



// The wide shot is also the starting layout for the next sequence.
const cut=(d,fn)=>group(()=>{c.clip(new Path2D(d));fn()});
const wood='#a75b39',elm='#c17c46',dk='#683c31',milk='#fff0cc';
const clamp=t=>Math.max(0,Math.min(1,t));
function mix(a,b,t){
 const rgb=n=>[n>>16,(n>>8)&255,n&255];
 return 'rgb('+rgb(a).map((v,i)=>Math.round(v+(rgb(b)[i]-v)*clamp(t))).join(',')+')'
}
function windowPane(f){
 const t=clamp((f-39)/19),night=clamp((f-51)/10);
 const sky=t<.63?mix(0x88c6c2,0xfda45b,t/.63):mix(0xfda45b,0x263562,(t-.63)/.37);
 const pane='M382 469L384 192C384 54 640 43 640 189L643 470Z';
 P('M355 484L358 190C358 20 665 12 666 189L670 483Z',wood,4.7);
 P(pane,sky,4);
 cut(pane,()=>{
   const sx=572-174*t,sy=185-62*Math.sin(t*PI)+153*t*t;
   if(t<1){
    oval(sx,sy,40,40,'#ffde69');
    for(let i=0;i<10;i++)group(()=>L('M0 49L2 60',4,'#ffec99'),sx,sy,1,i*.628+t)
   }
   if(night>0){
    for(const [x,y,j] of [[406,204,1],[438,137,2],[484,217,4],[554,119,2],[603,239,3],[533,211,0],[455,240,2],[622,185,4],[485,109,0],[461,165,1]]){
     group(()=>path('M0 -9L2 -2L8 0L2 2L0 9L-2 2L-8 0L-2 -2Z',milk,0),x,y,night*(.78+.22*sin(f*.67+j)))
    }
    const moon=1-Math.pow(1-clamp((f-54)/11),2);
    group(()=>path('M20 -39C-8 -35 -16 13 32 22C1 62 -55 20 -36 -19Q-20 -47 20 -39Z','#ffedaa',0),614-36*moon,337-161*moon,1,-.26)
   }
   path('M337 300Q500 233 674 338V521H337Z',mix(0x659286,0x343b5c,night),0);
   for(const [x,y,s] of [[420,248,.7],[569,252,.9],[620,268,1.3],[392,254,1.2]]){
    group(()=>path('M0 0L-16 42L-8 39L-24 75L-16 71L-30 106H27L16 73L23 76L7 38L13 43Z',mix(0x376963,0x1f2c42,night),0),x,y,s)
   }
   for(const [x,y,s] of [[420,295,1.02],[566,287,1.17],[660,320,1.1],[487,354,1.4]]){
    group(()=>{
     P('M-42 61L0 0L43 62V180H-42Z',mix(0xf4ddb1,0x64678c,night),2.4);
     L('M-40 67H41M0 4V65M-40 115H43M-40 68L-10 115M41 69L15 115',5,mix(0x683c31,0x282339,night));
     const glow=mix(0x683c31,0xffcb70,clamp((f-54-(x%7))/3));
     box(-21,78,11,20,glow);box(9,78,11,20,glow);
     P('M-55 67L-4 -9L3 -12L56 67L42 69L0 12L-42 69Z',mix(0xb74834,0x462e4b,night),2.6)
    },x,y,s)
   }
   for(const d of ['M509 59L515 498','M360 276L677 277']){L(d,18);L(d,12,elm)}
 });
 P('M340 462L680 458L684 483L338 487Z',elm,4);
 L('M348 471L427 470M578 468L667 467',3,'#ecab66')
}
function oldRoom(f){
 field('#efbe76');
 group(()=>{c.globalCompositeOperation='multiply';paper(2,1280,.27)});
 P('M-80 917L806 901L799 1435H-70Z','#c48355',4);
 P('M-50 895L760 889V929L-40 937Z',wood,4);
 L('M-30 1062L754 1051M-10 1196L760 1176M535 922L668 1334M321 922L298 1290M141 916L-29 1350',3,dk);
 windowPane(f);
 const cord='M-81 45Q121 217 362 58';
 for(const [x,y,a,col] of [[22,109,.42,'#e45742'],[103,135,.13,'#478683'],[186,137,-.09,'#f16a46'],[268,111,-.36,'#46999c'],[336,74,-.49,'#ffdb68']]){
   group(()=>P('M-29 -2L-3 69L28 -1Z',col,3.8),x,y,1,a+.027*sin(x+(103+Math.min(f,38))*.23))
 }
 L(cord,4);
}
function seat(){
 group(()=>{
  oval(3,434,112,19,'#9b593f');
  for(const x of [-65,66])P('M'+(x-10)+' 235l21 0l'+(x*.19)+' 200h-18Z',wood,4);
  for(const x of [-72,71])group(()=>{
   P('M-8 19L10 17L9 256L-10 254Z',wood,4);
   oval(0,12,14,16,elm,4)
  },x,0);
  P('M-84 30Q-51 26 -24 6Q-3 -7 25 6Q60 29 85 28L82 108Q7 89 -84 110Z M0 75C-4 69 -32 51 -17 40Q-9 34 0 46Q12 30 21 43C29 55 6 68 0 75Z',elm,4);
  P('M-86 215L82 213L93 256L-92 255Z',wood,4);
  P('M-92 228Q-101 200 -66 194Q12 185 72 196Q100 202 91 228Q5 241 -92 228Z','#468987',4);
  L('M-90 218Q-12 227 91 218',2.7,'#224649');
 },618,555);
}
function cloth(){
 P('M-39 784L452 781L499 849L493 1288H-50Z',wood,4);
 const front='M-45 855L494 852L501 1122Q485 1151 457 1124Q428 1151 398 1126Q365 1153 334 1127Q307 1158 271 1128Q239 1157 208 1130Q176 1158 146 1131Q114 1160 82 1132Q47 1164 16 1133Q-12 1159 -48 1130Z';
 P(front,'#f7d8ac',4);
 cut(front,()=>{
  c.globalAlpha=.52;
  for(let i=-1;i<10;i++){
   L('M'+(i*62)+' 851l7 315',28,'#d84f3a');
   L('M-38 '+(872+i*60)+'l580 -7',28,'#d84f3a')
  }
 });
 P('M-42 784L454 779L495 853L-60 862Z','#ffeecc',4);
 L('M457 798L485 847M-32 849L482 841',3,'#dc5741')
}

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

function drizzle(f){
 const t=f;f=103+t;
 const [x,y,s,a]=[613+t*t*10,331-t*6,.96,-.02];
 if(t<=5)group(()=>{
  P('M-83 34C-132 31 -111 -40 -65 -21C-65 -56 -28 -73 -7 -50C28 -94 74 -51 67 -20C116 -29 122 39 85 36Q59 42 39 32Q8 56 -19 35Q-59 49 -83 34Z','#414158',4.8);
  L('M-52 -26Q-49 -50 -25 -44M12 -49Q39 -70 55 -38',5,'#767487');
  if(f>62)for(const side of [-1,1])group(()=>{
    c.scale(side,1);
    if(f<77||f>=94){
     path('M7 6L48 -7Q32 26 7 6Z',cream,0);
     oval(22,6,3.8,5,ink)
    }else if(f<88&&![79,82,85].includes(f)){oval(22,-1,12,14,white);oval(17,0,4,6,ink)}
    else L('M9 -8L34 2L8 10',4,white)
  })
 },x,y,s,a);
 if(f===73||f===74||f===76)group(()=>P('M-3 -8L-26 20L-2 17L-15 49L28 5L4 7L20 -8Z','#ffde3d',3.5),x+45,y+45,.88);
 if(f<88)return;
 for(let i=0;i<7;i++){
  const cx=557+i*19;
  const travel=(f-88)*87-(i*47)%213;
  for(let n=0;n<6;n++){
   const h=travel-n*218;
   if(h<0||h>510||t>5)continue;
   const cy=369+h;
   if(h<382){
    L('M'+cx+' '+cy+'l-3 '+Math.min(57,383-h),7,'#294259');
    L('M'+cx+' '+cy+'l-3 '+Math.min(57,383-h),3.6,'#89e8fc')
   }else if(h<480)group(()=>L('M-9 -9L-17 -22M-2 -10V-27M4 -10L13 -21',3.4,'#a6f6ff'),cx,767,.88);
  }
 }
 if(t<51){
  c.save();c.globalAlpha=Math.min(1,(51-t)/11);
  const k=Math.min(1,.22+(f-93)*.19);
  oval(617,763,80*k,10,'#98e6f4',2.8);
  L('M594 761l16 1M629 766h18',3,white);
  if(t<6)P('M660 762Q675 755 689 768L690 '+(778+(5-t)*8)+'Q682 '+(789+(5-t)*8)+' 678 '+(777+(5-t)*8)+'L676 771Z','#98e6f4',2);
  c.restore();
 }
}


// Eye centres, hand pivot and fork angle are keyed separately for the contact.
function kid(f){
 const [head,y,a]=at(f,[
  [0,128,568,-.03],[1,128,573,.02],[2,118,581,.08],[3,110,560,-.06],[4,104,550,-.12],
  [6,107,544,-.10],[7,111,539,-.118],[8,109,529,-.165],[10,107,539,-.09],
  [11,107,545,-.015],[13,112,551,.034],[14,121,556,.087],[15,128,557,.109],
  [16,135,559,.134],[17,140,561,.16],[18,142,563,.17],[19,121,542,-.012],
  [20,111,532,-.072],[21,114,535,-.046],[31,116,543,-.012],[33,121,556,.053],
  [34,129,566,.121],[35,123,562,.093],[37,123,564,.083]]);
 const x=head-at(f,[[0,0],[6,3],[7,7],[8,12],[9,17],[10,23],[11,24],[13,26],[14,29],[15,34],[16,38],[17,41],[18,44],[19,27],[20,12],[21,13],[32,14],[33,18],[34,23],[35,21]])[0];
 const [u,v,r]=at(f,[
  [0,231,695,.22],[1,228,701,.17],[2,226,715,.12],[3,235,673,.05],[4,239,627,-.106],
  [5,243,595,-.17],[6,247,557,-.048],[7,247,530,.27],[8,241,507,.78],
  [9,224,502,1.24],[10,216,495,1.64],[11,219,499,1.99],[12,218,509,2.24],
  [13,222,532,2.57],[14,224,551,2.69],[15,226,568,2.73],[16,230,583,2.76],[17,233,597,2.77],[18,234,606,2.75],[19,233,610,2.76],[20,228,580,2.65],
  [21,229,588,2.69],[22,229,586,2.68],[31,229,588,2.695],[33,229,596,2.708],
  [34,230,600,2.71],[35,230,597,2.706],[36,230,599,2.71]]);
 const lip=at(f,[[0,4],[1,0],[2,1],[3,2],[4,4],[5,2],[6,0],[7,1],[8,0],[9,1],[10,2],[11,1],[12,0],[13,4],[19,1],[22,0],[32,3],[37,0]])[0];
 const blink=f===2||f===19||f===32||f===33;
 const [opening,dx,dy]=at(f,[
  [0,0,0,0],[1,4,7,2],[3,10,5,-4],[5,9,6,-3],[7,13,6,-3],
  [10,9,6,3],[12,7,6,4],[14,5,7,4],[17,2,6,3],
  [20,15,0,-6],[23,15,4,0],[24,15,8,4],[34,8,7,3],[41,7,7,3],
  [44,6,7,3],[48,4.5,7,3],[51,3,6,2],[54,2,6,2],[57,0,5,1],
  [59,-1,5,2],[61,-2,4,3],[63,-3,4,4],[66,-4,4,4],[69,-5,4,5],[72,-6,4,6]]);
 const elbowX=f<3?202:at(f,[[3,209],[6,219],[9,212],[13,204],[16,207],[20,200],[34,203]])[0];
 const elbowY=f<3?789:Math.min(775,v+122);
 body(x,y,1.86,a,142,65,839);
 line('M'+(x-38)+' '+(y+89)+'Q65 713 71 794',13);
 line('M'+(x+31)+' '+(y+75)+'L'+elbowX+' '+elbowY+'L'+u+' '+v,13);
 group(()=>{
  const ear=blink?.19:0;
  solid('M-30 29L'+(-17-ear*16)+' '+(-90+ear*18)+'L3 -24L23 -24L'+(38+ear*16)+' '+(-90+ear*18)+'L55 5L30 30L22 36L-27 35Z');
  for(let i=-1;i<=1;i++){
   L('M-21 '+(20+i*1.3)+'L'+(-84-i*1.8)+' '+(25+i*9),1.26,'#190f0a');
   const end=f>=8?59:70;
   L('M36 '+(20+i*1.3)+'L'+(end-i*1.5)+' '+(18+i*6),1.25,'#190f0a')
  }
  for(const j of [0,1])group(()=>{
    if(blink)L('M-13 3Q-2 2 13 3',1.6,'#fffaf0');
    else{
     const ht=Math.max(0,opening),shut=Math.max(0,-opening);
     const d=shut>0?'M-15 '+(shut-1)+'Q-1 '+(shut-2)+' 15 '+(shut-1)+'Q4 10 0 9Q-9 9 -15 '+(shut-1)+'Z':'M-16 -1Q-1 '+(-1-2*ht)+' 16 -1Q11 '+(9+ht*.75)+' 1 '+(9+ht*.5)+'Q-10 '+(9+ht*.5)+' -16 -1Z';
     path(d,'#fffaf0',0);cut(d,()=>oval(dx,dy,3.3,5.3,'#190f0a'))
    }
  },j?32:-3,j?-1:0,1,j?-.05:0);
  path('M13 8L23 7L18.5 19Z','#fffaf0',0);
  if(lip===1)oval(18,24,3.15,4.3,cream);
  if(lip===2)path('M9 21Q17 24 27 20Q20 37 9 21Z',cream,0);
  if(lip===3)L('M12 27Q17 21 24 26',1.65,cream);
  if(lip===4)L('M12 22Q18 28 25 22',1.6,cream);
 },x,y,1.86,a);
 const tilt=at(f,[[0,-.015],[3,-.08],[5,.058],[9,.04],[13,-.09],[17,-.017],[19,.205],[20,.125],[21,-.062],[22,-.019],[34,.04],[36,-.02]])[0];
 group(()=>group(partyHat,19,-49,1,tilt),x,y,1,a);
 forkHand(u,v,r,.84);
 if(f>=17&&f<=33)stopPaw(f,u+(elbowX-u)*.27,v+(elbowY-v)*.27);
}
function stopPaw(f,x,y){
 const [shift,drop]=at(f,[[17,-263,24],[18,-124,52],[19,0,0],[31,-11,5],[32,-106,49],[33,-262,37]]);
 const ginger='#dc763a',stripe='#994328',toe='#ffdfa8';
 group(()=>{
   const d='M-376 57Q-200 31 -62 -20L-9 -24Q-24 5 -10 32Q-95 60 -366 128Z';
   P(d,ginger,4);
   cut(d,()=>{
    path('M-87 -26L-70 22L-116 -19Z M-130 -9L-111 32L-160 -4Z M-174 4L-150 39L-203 5Z',stripe,0)
   });
   P('M-53 -21Q-31 -37 1 -31Q23 -29 25 -11Q28 19 -3 32L-45 44Q-69 27 -56 10Q-70 1 -53 -21Z',toe,4);
   if(f<19||f>=31){
    P('M-31 -22Q-7 -50 31 -49Q59 -40 37 -24L3 -14M-29 20Q18 9 38 25Q44 43 -2 43L-31 45',toe,4)
   }else{
    P('M-31 -21Q5 -34 17 -24Q31 -19 20 -6Q35 4 22 15Q30 29 8 34L-20 38',toe,4);
    L('M20 -6L-2 -3M22 15L1 17',3);
    L('M-43 13Q-40 -5 -21 -7L-10 -8',3)
   }
 },x+shift,y+drop);
 if(f===19||f===20)group(()=>{
  L('M-48 -26L-77 -48M-32 -41L-42 -69M-11 45L-18 65',4.2,white)
 },x,y,f===19?1.13:.85)
}

const waxSticks=[[0,357,733,.85,.67],[1,302,736,.69,.79],[2,407,741,.66,.72]];
function candles(f){
 cake(357,733,.86);
 const burn=clamp((f-38)/29);
 for(const [i,x,y,s,wax] of waxSticks){
  const used=122*s*wax*burn;
  cut('M'+(x-28)+' 397h56V'+y+'q-28 4 -56 0Z',()=>candle(x,y+used,0,s));
  const top=y+used-145*s;
  if(burn>.21){
   const drip=clamp((burn-.2)*3);
   group(()=>{
    P('M-16 0Q-5 5 15 0V12Q10 19 5 11Q-2 6 -3 24Q-10 34 -11 18Q-11 13 -16 11Z','#ffeabb',2.4)
   },x,top+21*s,s*drip)
  }
  group(()=>light(30+(103+f+i*2)%9,0,0),x-4*s,top,s*.93,.061*sin((103+f)*1.14+i))
 }
}

// Fade the room over 30 frame intervals while the sun sets and the moon rises.
let lightMask;
function afterDark(f){
 const t=clamp((f-39)/30);
 if(t===0)return;
 const strength=t*t*(3-2*t);
 const pulse=1+.025*sin(f*1.673)+.016*sin(.54*f);
 const centreY=618+68*clamp((f-38)/29);
 const pane=new Path2D('M0 0H720V1280H0Z M382 461L384 192C384 54 640 43 640 189L643 459Z');
 group(()=>{
  c.clip(pane,'evenodd');
  c.globalAlpha=strength;
  c.globalCompositeOperation='multiply';
  const pool=c.createRadialGradient(350,centreY,0,350,centreY,409*pulse);
  for(const [t,h] of [[0,'#fffae5'],[.17,'#ffe19b'],[.34,'#d7986e'],[.52,'#7c5566'],[.78,'#282f68'],[1,'#141e49']])pool.addColorStop(t,h);
  if(!lightMask){
   const buffer=document.createElement('canvas');buffer.width=720;buffer.height=1280;
   lightMask=buffer.getContext('2d')
  }
  lightMask.fillStyle=pool;lightMask.fillRect(0,0,720,1280);
  const bounce=lightMask.createRadialGradient(151,567,25,151,567,225);
  bounce.addColorStop(0,'rgba(255,209,127,.77)');
  bounce.addColorStop(.26,'rgba(255,209,127,.64)');
  bounce.addColorStop(.51,'rgba(255,193,96,.19)');
  bounce.addColorStop(1,'rgba(255,178,73,0)');
  lightMask.fillStyle=bounce;lightMask.fillRect(0,0,410,820);
  c.drawImage(lightMask.canvas,0,0);
  c.globalCompositeOperation='screen';
  const moon=c.createRadialGradient(516,260,107,516,260,410);
  moon.addColorStop(0,'rgba(78,123,237,.38)');moon.addColorStop(.52,'rgba(57,92,191,.16)');moon.addColorStop(1,'rgba(36,65,136,0)');
  box(0,0,720,1280,moon);
  c.globalAlpha=strength*strength;
   // Slim highlights keep the fork and the right edge of Mani's face readable.
   L('M190 450L202 581L154 623',2.4,'rgba(255,155,60,.42)');
   L('M237 615L245 631',2.5,'#ffbf57');
   L('M349 465L673 462',3,'rgba(148,185,253,.47)');

 });
 // The wooden crossbars are inside the opening.
 group(()=>{
  c.globalAlpha=strength;
  cut('M382 461L384 192C384 54 640 43 640 189L643 459Z',()=>{
   for(const d of ['M509 59L515 498','M360 276L677 277']){L(d,18,'#090d24');L(d,12,'#302746')}
  });
  c.globalCompositeOperation='screen';
  for(const [i,x,y,s,wax] of waxSticks){
   const b=y+122*s*wax*clamp((f-38)/29)-145*s;
   const glow=c.createRadialGradient(x,b-32*s,1,x,b-32*s,104*s*(pulse+.06*sin(f+i)));
   glow.addColorStop(0,'rgba(255,210,56,.51)');
   glow.addColorStop(.31,'rgba(255,139,22,.24)');
   glow.addColorStop(1,'rgba(255,116,0,0)');
   box(x-110,b-144,220,260,glow)
  }
 })
}
function scene(f){
 const z=at(f,[[0,1],[1,1.02],[2,1.06],[3,1.13],[4,1.22],[5,1.34],[6,1.46],[7,1.54],[8,1.6],[9,1.62],[19,1.72],[20,1.68],[21,1.65],[32,1.62],[33,1.57],[34,1.47],[35,1.35],[36,1.23],[37,1.14],[38,1.065],[39,1.02],[40,1]])[0];
 group(()=>{
  c.translate(-4,-587);
  oldRoom(f);seat();drizzle(f);kid(f);cloth();candles(f);afterDark(f);
 },4,587,z)
}

function caption(f){
 const t=at(f,[[0,''],[1,'می‌شه کیک بخوریم؟'],[15,''],[19,'نه،'],[23,'نه، هنوز.'],[32,''],[35,'توی بعضی از روایت‌ها'],[49,'شمع‌ها تا شب'],[60,'روشن می‌موندن.'],[72,'']])[0];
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
  scene(f);
  group(()=>{c.globalCompositeOperation='multiply';paper(4,1280,.16)});
  if(subtitles)caption(f)
 }finally{c.restore()}
}
