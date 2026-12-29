import {begin,group,path,box,line,solid,oval,catFace,arm,loadFur} from '../sculpt-v2/cat-rig.js';
export const frames=104;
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
const clamp=t=>Math.min(1,Math.max(0,t));
function mix(a,b,t){const col=n=>[n>>16,(n>>8)&255,n&255];return 'rgb('+col(a).map((v,i)=>Math.round(v+(col(b)[i]-v)*t)).join(',')+')'}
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
 const hand=jump?-12:dive?20:41;
 line('M'+(x-24)+' '+(y+84)+'Q'+(jump?-1:19)+' '+(jump?y+154:y+160)+' '+hand+' '+(jump?y-63:dive?y+168:by-68),11)
}
function rewind(f){
 paper(2);
 const [x,y,a,u,v,r]=at(f,[[0,197,481,-.062,398,761,.99],[2,200,493,-.024,412,741,.94],[3,208,503,.06,416,721,.83],[4,199,478,.015,412,725,.82],[5,175,454,-.10,385,755,.62],[6,173,460,-.1,383,761,.6]]);
 body(x,y,3.55,a,184,158,1380);
 line('M'+(x-94)+' '+(y+262)+'Q43 892 -23 1350',25);
 face(x,y,3.55,a,f<2?'flat':f===2?'blink':f===3?'glance':'panic',f>=4?1:0);
 line('M'+(x+85)+' '+(y+244)+'L360 929L'+u+' '+v,25);
 forkHand(u,v,r,1.52);
 group(()=>{cake(0,0);candle(0,0)},632,923,2.38);
 if(f<4)smoke([11.85,9,5,1][f],623,578,[1.85,1.8,1.52,.83][f]);
 else group(()=>light([27,28,30][f-4],0,0),623,578,1.9)
}
function child(f){
 const [head,y,r]=at(f,[
 [7,169,549,.06],[9,159,563,.07],[11,152,595,.04],[13,152,603,.021],
 [16,158,593,.07],[18,151,609,.105],[19,148,641,.05],[20,148,660,.03],
 [21,140,590,-.12],[22,136,536,-.16],[23,140,527,-.17],[24,150,552,-.06],
 [25,156,572,.05],[27,153,565,.035],[30,153,567,.034],[33,151,568,.028],
 [35,144,581,.09],[37,159,557,-.03],[38,179,560,.04],[39,192,568,.12],[41,195,572,.14],
 [43,177,582,.11],[44,148,557,-.088],[45,141,550,-.12],[47,143,555,-.107],[49,153,564,-.018],
 [52,157,568,.05],[54,167,576,.13],[57,169,574,.117],
 [61,168,575,.12],[64,161,584,.11],[65,153,576,-.018],[66,141,562,-.16],
 [69,139,560,-.17],[72,146,587,-.10],[74,148,607,-.056],[76,147,618,-.02],
 [78,146,623,.0],[79,138,631,-.03],[80,124,633,-.12],[82,120,636,-.14],
 [84,139,607,-.08],[85,151,566,-.033],[87,164,554,.062],[89,170,563,.09],
 [92,169,566,.08],[95,166,567,.074],[97,158,573,.01],[99,153,567,-.035],[102,153,568,-.03]]);
 const [wrist,v,a]=at(f,[
 [7,250,689,.67],[10,238,727,.52],[13,230,751,.4],[18,217,777,.23],[21,225,734,.18],
 [22,240,678,.05],[23,241,662,.01],[24,246,682,.125],[26,248,707,.27],[29,244,704,.26],
 [35,231,736,.43],[37,251,677,.38],[39,264,668,.58],[41,267,669,.61],[43,246,695,.16],
 [44,237,684,.21],[45,238,689,.16],[47,239,687,.175],[49,242,668,.16],
 [52,242,686,.18],[54,241,700,.19],[58,257,656,.13],[59,255,613,.085],[60,258,576,-.018],
 [62,251,586,.056],[65,247,582,.07],[69,246,588,.085],[72,243,633,.14],[74,238,687,.175],
 [77,224,707,.29],[79,213,728,.41],[81,208,744,.53],[84,222,703,.38],[86,243,652,.21],
 [88,249,670,.23],[91,248,679,.235],[96,248,679,.22],[98,234,692,.23],[102,235,695,.22]]);
 const x=head-Math.min(1,(f-7)/5)*25;
 const u=wrist-(f<43?10:4)+(inRange(f,58,66)?14:0);
 const blink=[10,19,20,21,35,43,54,64,78,79,80,81,82,83,84,96,97].includes(f);
 const eyes=blink?'blink':f<10||inRange(f,22,24)||inRange(f,44,47)||inRange(f,85,89)?'panic':inRange(f,65,78)?'up':f>=98?'flat':'glance';
 const lip=inRange(f,22,32)||inRange(f,38,43)?2:inRange(f,44,51)||inRange(f,65,78)||inRange(f,85,93)?1:f>=98?4:0;
 const size=1.86;
 stance(f,x,y,r,false);
 const elbow=213+(x-150)*.5+(inRange(f,58,66)?24:0);
 line('M'+(x+31)+' '+(y+75)+'L'+elbow+' '+Math.min(789,v+95)+'L'+u+' '+v,13);
 // Let the whiskers lift away from the raised fork.
 group(()=>{
  group(()=>{
   c.clip(new Path2D('M-150 -120H55V120H-150Z'));
   face(0,0,1,0,eyes,lip,0,false,blink?.22:f===22||f===85?-.03:0);
  });
  const lift=inRange(f,58,79)?-9:inRange(f,35,43)?-7:0;
  const spread=Math.max(63,Math.min(89,(u+sin(a)*76-x-23)/size));
  for(let i=-1;i<=1;i++)line('M36 '+(20+i*1.3)+'L'+(spread-i*1.5)+' '+(20+lift+i*7),1.25,'#190f0a')
 },x,y,size,r);
 forkHand(u,v,a,.84);
 // A cone seated between the ears. Tilt lags the head on the jump and the impacts.
 const tilt=at(f,[[7,.09],[10,-.04],[18,.05],[21,-.19],[22,-.13],[23,.05],[24,.13],[25,-.052],[27,-.015],[76,.025],[79,-.245],[81,-.085],[82,-.18],[84,.08],[85,-.13],[87,.04],[89,-.015]])[0];
 group(()=>group(partyHat,19,-49,f===7?.826:f<11?.92:1,tilt),x,y,1,r);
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
// Ball centres move from each wick to the near edge of the storm, then burst.
const volleys=[
 {start:75, path:[[299,586],[282,532],[257,451],[230,381],[207,332]]},
 {start:78, path:[[354,551],[338,493],[313,405],[289,330],[258,283]]},
 {start:81, path:[[404,592],[407,523],[408,425],[398,338],[390,271]]}
];
function candles(f){
 cake(350,733,.86);
 for(const [i,x,y,s,start] of [[0,350,733,.85,0],[1,295,736,.69,43],[2,400,741,.66,46]]){
   if(f<start)continue;
   const k=f-start,stretch=k===0?.34:k===1?1.14:k===2?.94:1;
   const dt=f-volleys[[1,0,2][i]].start;
   const [scaleX,scaleY,tilt]=at(dt,[[-90,1,1,0],[-3,1.08,1.08,-.06],[-2,1.32,.68,.05],[-1,1.2,1.72,i===2?.05:-.31],[0,.74,.5,0],[1,.55,.44,.12],[2,.89,.8,.15],[3,1,1.1,.05],[4,1,1,0]]);
   group(()=>{
     c.scale(1,stretch);
     candle(0,0,0,s);
     group(()=>{
       c.scale(scaleX,scaleY);
       light(k===0?27:k===1?28:30+(f+i*2)%9,0,0)
     },-4*s,-145*s,s*.93,tilt+.061*sin(f*1.14+i))
   },x,y)
 }
}
function fireball(age,x,y,angle){
 group(()=>{
   if(age>0){
    L('M-16 51L-30 98M12 89L19 122M-3 100L-7 130',6,'#ed4d1f');
    L('M-16 51L-30 98M12 89L19 122',2.5,'#ffec5d');
    oval(30,55,4,8,'#ffc01b',2.6);
   }
   const shape=age%2?'M-28 3C-31 -36 24 -41 29 -6Q32 17 20 48L12 33L-3 93Q-6 55 -20 38L-24 55Z':'M-29 1C-26 -45 39 -33 28 11L23 45L15 34L7 80L-10 45L-20 62Z';
   P(shape,'#ff4a20',4.2);
   path('M-21 -2C-18 -26 22 -24 21 3Q17 20 6 36L1 23L-6 52Q-13 22 -21 -2Z','#ffba13',0);
   path('M-14 -1C-12 -18 15 -14 12 3L-2 23Z','#fff7a8',0);
 },x,y,age===0?.69:age===1?.93:1.04,angle)
}
function hit(x,y,t,i){
 group(()=>{
  if(t===0){
   P('M-36 11L-85 -19L-36 -14L-51 -62L-9 -32L12 -78L19 -34L80 -49L38 -7L93 16L35 25L54 75L8 43L-14 85L-24 37L-77 53Z','#ff5321',4);
   path('M-52 -9L-16 -14L-20 -38L3 -21L34 -40L24 -3L59 11L20 16L25 43L-4 26L-32 40L-24 8Z','#ffe92c',0);
   oval(0,0,19,18,'#fffada');
  }
  if(t===1){
   L('M-54 15Q-85 -19 -42 -52M-15 -59Q39 -77 60 -27M68 -6Q73 37 34 57',11,'#eb411b');
   L('M-51 8Q-76 -16 -37 -46M-15 -54Q43 -70 57 -22M63 -4Q66 27 34 52',5,'#ffda27');
  }
  for(let n=0;n<9;n++){
   const h=57+23*t+9*sin(i+n*27),r=2.2-t*.51;
   group(()=>P('M0 -10Q-8 1 0 8Q7 0 0 -10Z',n%2?'#ff602a':'#ffce17',1.8),cos(n*2.79+i)*h,sin(n*2.79+i)*h+t*t*4,r,n*2.79+i+1.57)
  }
 },x,y,(i===2?1.15:.91),.13*i)
}
function fire(f){
 for(const [idx,{start,path:points}] of volleys.entries()){
  const t=f-start;
  if(t<0||t>7)continue;
  if(t<4){
   const [x,y]=points[t], [x2,y2]=points[t+1];
   fireball(t,x,y,Math.atan2(x2-x,y-y2));
  } else hit(...points[4],t-4,idx)
 }
}
function storm(f){
 if(f<58)return;
 const [x,y,s,a]=at(f,[[58,124,305,.14,.12],[59,128,304,.26,.23],[60,141,291,.47,-.15],[61,160,287,.69,-.1],[62,157,293,.88,.12],[63,148,291,1.06,.08],[65,148,293,.97,0],[67,146,295,1,-.03],[69,145,290,1,-.05],[72,146,304,1.04,-.09],[74,148,311,1.08,.02],[76,154,319,1.09,.025],[78,154,316,1.1,.05],[79,147,297,1.04,-.07],[80,139,260,1.02,-.16],[81,178,253,1.03,-.065],[82,229,248,1.025,.095],[83,275,219,.98,.18],[84,337,217,1.04,.22],[85,417,230,.99,.13],[86,510,232,.94,.29],[87,592,262,.97,.16],[88,628,294,.995,.11],[89,625,315,1.02,.04],[90,607,339,.962,-.04],[92,614,332,.96,.02],[95,614,326,.96,.015],[99,613,331,.96,-.02]]);
 group(()=>{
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
   if(h<0||h>510)continue;
   const cy=369+h;
   if(h<382){
    L('M'+cx+' '+cy+'l-3 '+Math.min(57,383-h),7,'#294259');
    L('M'+cx+' '+cy+'l-3 '+Math.min(57,383-h),3.6,'#89e8fc')
   }else if(h<480)group(()=>L('M-9 -9L-17 -22M-2 -10V-27M4 -10L13 -21',3.4,'#a6f6ff'),cx,767,.88);
  }
 }
 if(f>=93){
  const k=Math.min(1,.22+(f-93)*.19);
  oval(617,763,80*k,10,'#98e6f4',2.8);
  L('M594 761l16 1M629 766h18',3,white);
  if(f>=98)P('M660 762Q675 755 689 768L690 '+(778+(f-98)*8)+'Q682 '+(789+(f-98)*8)+' 678 '+(777+(f-98)*8)+'L676 771Z','#98e6f4',2);
 }
}
function scene(f){
 if(f<=6){rewind(f);return}
 const [x,y,zoom]=at(f,[[7,583,889,2.38],[8,522,849,1.94],[9,437,798,1.5],[10,372,752,1.14],[11,350,732,1.016],[12,350,733,1]]);
 group(()=>{
  c.translate(-350,-733);
  oldRoom(0);seat();child(f);cloth();group(()=>candles(f),7,0);storm(f);fire(f)
 },x+7,y-55,zoom*.888)
}

function caption(f){
 const t=at(f,[[0,'برگردیم عقب'],[11,'آلمان'],[17,'جشن تولد بچه‌ها'],[32,''],[36,'کیک بود'],[43,'شمع هم بود'],[53,''],[58,'بعضیا باور داشتن'],[71,'این شمع‌ها'],[78,'بچه‌ها رو'],[85,'از بدبیاری'],[92,'دور می‌کنن'],[100,'']])[0];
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
