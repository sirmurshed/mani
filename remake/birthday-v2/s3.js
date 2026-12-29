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
// A single window and a low stool carry the time and weather changes.
function oldRoom(t){
 const q=Math.min(1,Math.max(0,(t-39)/30));
 const sky=q<.52?mix(0xb7dbec,0xfbe09c,q/.52):mix(0xfbe09c,0x3f4d7d,(q-.52)/.48);
 box(-1000,-1000,3000,3000,mix(0xf09277,0x3b456a,q));
 P('M-900 1003L1720 998V2404H-900Z',mix(0xf9dd94,0x383350,q),5);
 const win='M302 246L516 242L519 387L305 392Z';
 P(win,sky,3.6);
 cut(win,()=>{
  if(q>.55){
    for(const [x,y] of [[325,270],[397,297],[443,257],[485,309],[372,252]])oval(x,y,2.9,2.9,cream);
    group(()=>path('M0 -22C-10 -6 7 12 24 6C17 33 -28 25 -22 -6Q-18 -21 0 -22Z',cream,0),463,393-123*(q-.55)/.45)
  }
  if(q<.72)group(()=>{
    for(let d=0;d<8;d++)group(()=>L('M29 0l14 0',1.8),0,0,1,d*.7854);
    oval(0,0,20,20,'#ffcf30',2.7)
  },362+61*q,291+161*q);
  path('M280 390L389 305L439 359L475 339L550 390V424H275Z',mix(0x749d90,0x282b4b,q),2.5);
  P('M368 322L389 305L407 324L392 321L387 329L382 322Z',cream,1.5);
  P('M267 392Q352 342 549 382L538 401H270Z',mix(0xb9cb88,0x252439,q),2)
 });
 L(win,3.6)
}
function seat(){
 L('M555 639L573 999M671 650L658 999M561 784L540 999M666 783L693 999',11);
 P('M546 610L678 605L679 664L550 665Z','#bc6738',4);
 P('M550 756L674 756L697 795L530 797Z','#ad6033',5);
 L('M531 796L696 794',9)
}
function cloth(){
 L('M236 842L217 1000M480 844L499 998',15);
 P('M192 825L521 823L516 873L195 871Z','#9f5736',5)
}
function stance(t,x,y,r,second){
 const jump=second?0:at(t,[[7,0],[21,-34],[22,-69],[23,-74],[24,-36],[25,0]])[0];
 const dive=second?t>=12&&t<19:t>=36&&t<=43;
 const bx=dive?136:127;
 const by=871+jump+(second?0:t>=19&&t<21?49:t>=75&&t<84?23:0);
 const dir=second&&t>=19&&t<23?-1:1;
 for(const d of [-1,1]){
  const ankle=bx+d*(dive?46:31);
  const y2=997+jump+(jump<0?d*12:0)-(dive&&d<0?27:0);
  line('M'+(bx+d*15)+' '+(by-12)+'Q'+(ankle+(dive?21:0))+' '+(by+43)+' '+ankle+' '+y2,13);
  group(()=>{c.scale(d,1);solid('M-6 -18L27 1L-6 0Z')},ankle,y2,1,jump?.42*d:dive&&d<0?-.48:0)
 }
 const sw=jump?36:dive?28:second&&t>39?26*Math.min(1,(t-39)/30):0;
 group(()=>line('M0 0C-20 102 -132 79 '+(-87+sw*.51)+' '+(-25+sw),9),bx-39,by-11,1,dir<0?-.21:.045);
 const pt=(u,v)=>[x+1.86*(u*cos(r)-v*sin(r)),y+1.86*(u*sin(r)+v*cos(r))].join(' ');
 solid('M'+pt(-28,16)+'Q'+(bx-47-(dive?26:0))+' '+(y+78)+' '+(bx-65)+' '+by+'L'+(bx+65)+' '+by+'Q'+(bx+46)+' '+(y+154)+' '+pt(25,21)+'Z');
 const hand=jump?51:dive?20:41;
 line('M'+(x-24)+' '+(y+84)+'Q19 '+(y+160)+' '+hand+' '+(jump?y-63:dive?y+168:by-68),11)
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
 stance(f,x,y,a,true);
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
function afterDark(f){
 const t=clamp((f-39)/30);
 if(t<=0)return;
 group(()=>{
  c.globalAlpha=t*.35;
  box(-500,-500,2000,2400,'#121239');
  c.globalAlpha=t;
  for(const [i,x,y,s,wax] of waxSticks){
    const top=y+122*s*wax*clamp((f-38)/29)-145*s;
    group(()=>{
     oval(0,-30,56,56,'rgba(255,205,82,.12)');
     light(30+(103+f+i*2)%9,0,0);
     for(const a of [-1.04,0,1.04])group(()=>L('M0 -81V-105',3.4,'#ffdd65'),0,-29,1,a)
    },x-4*s,top,s*.93,.061*sin((103+f)*1.14+i))
  }
 })
}
function scene(f){
 const z=at(f,[[0,1],[6,1.02],[7,1.32],[8,1.68],[9,1.62],[19,1.7],[20,1.58],[21,1.62],[33,1.62],[34,1.3],[35,1],[36,.975],[37,1]])[0];
 group(()=>{
  c.translate( (-205+Math.min(1,(z-1)*2)*32),-621);
  oldRoom(f);seat();drizzle(f);kid(f);cloth();candles(f);afterDark(f);
 },228.24,578.54,z*.888)
}

function caption(f){
 const t=at(f,[[0,''],[1,'می‌شه کیک بخوریم؟'],[15,''],[19,'نه،'],[23,'نه، هنوز.'],[32,''],[35,'توی بعضی از روایت‌ها'],[49,'شمع‌ها تا شب'],[60,'روشن می‌موندن.'],[72,'']])[0];
 if(!t)return;
 group(()=>{
   
   c.direction='rtl';c.textAlign='center';c.textBaseline='middle';c.font='39px Tahoma,Arial,sans-serif';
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
