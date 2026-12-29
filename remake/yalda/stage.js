import {begin,group,path,box,line,solid,oval,catFace,arm,loadFur} from '../sculpt-v2/cat-rig.js';
import {extractPaths} from '../src/draw-cel.js';
import track from '../../motion/6151710/tracks.json';
const ready=loadFur(new URL('../leaf-cat/reference.jpg',import.meta.url).href);
const floor='#b15f77',wall='#43517a',edge='#130e11',ink='#180f0b',white='#fff7e6',green='#42873b';
let c;
const cache=new Map();
async function fetchCel(f){
 if(cache.has(f))return cache.get(f);
 const p=fetch('/svg/'+String(f).padStart(3,'0')+'.svg').then(async res=>{
   if(!res.ok)throw Error('Missing cel '+f);
   return extractPaths(await res.text()).map(([h,d,w])=>['#'+h,new Path2D(d),w])
 });
 cache.set(f,p);const data=await p;cache.set(f,data);return data
}
function cel(f){
 for(const [color,p,w] of cache.get(f))path(p,color,w,color)
}
function clip(d,fn){group(()=>{c.clip(new Path2D(d));fn()})}
function patch(f,d){clip(d,()=>cel(f))}
function dot(h,r=7){oval(...h,r,r*1.1,ink)}
function stroke(a,b,h,w=6,r=w*.92){arm([a,b,h],w);if(r)dot(h,r)}
function foot(p,j,s){group(()=>{c.scale(j,1);solid('M-5 -14L5 -12L22 4H-5Z')},...p,s)}
// All eye, ear and hem coordinates stay in the model sheet's local space.
// Prop grips are in scene space so a moving prop cannot drift away from the hands.
function cat(x,y,s,t=0,opt={}){
 const {eyes='flat',lip=0,turn=0,back=false,flip=false,legs=true,tail=true,bend=0,wind=0}=opt;
 const at=(u,v)=>{if(flip)u=-u;return [x+s*(u*Math.cos(t)-v*Math.sin(t)),y+s*(u*Math.sin(t)+v*Math.cos(t))]};
 const width=Math.max(3,7.7*s);
 if(tail){
   const [a,b]=at(-31,300);
   group(()=>{if(flip)c.scale(-1,1);line('M0 0C-12 104 -118 85 -81 '+(-31+wind*39),8.5)},a,b,s,t)
 }
 if(legs)for(const j of [-1,1]){
   const h=at(j*(16+bend*.28),410-bend);
   stroke(at(j*14,305),at(j*(16+bend*.72),356-bend*.42),h,10*s,0);foot(h,flip?-j:j,s)
 }
 group(()=>{
   if(flip)c.scale(-1,1);
   solid('M-28 5L-31 30L-52 313L50 311L30 30L26 5Z');
   if(back)solid('M-30 20L-47 4L-30 -90L-10 -25H10L31 -90L47 4L28 32H-27Z');
   else catFace(eyes,lip,turn,0,wind);
   if(opt.face)opt.face()
 },x,y,s,t);
 return {at,reach:(j,b,h,r=width)=>stroke(at(j*26,68),b,h,width,r)}
}
function flakes(f,x,y,w,h,n,col='#d8dce2'){
 clip('M'+x+' '+y+'h'+w+'v'+h+'h-'+w+'Z',()=>{
  for(let i=0;i<n;i++){
   const u=x+((i*71-i*i*3-f*10)%w+w)%w,v=y+(i*83+11*i*i+f*16)%h;
   line('M'+u+' '+v+'l-8 13',2.2,col)
  }
 })
}
function arrival(f){
 const small=f>=12,lo=f>=5;
 const [x,y,k]=small?[284,232,.5]:[0,0,1];
 group(()=>{
   box(167,448,364,55,wall);
   path('M159 478L204 499H514L546 484V633H159Z','#714c47',0);
   box(204,500,310,322,'#444452');box(204,725,310,96,'#c2cbcc');
   line('M156 478L204 500H514L546 484M204 500V724M514 500V724',3,edge);
   flakes(f,207,505,302,218,29);
   box(278,820,178,92,floor);line('M265 821H455',3,edge);
   const a=cat(341,lo?566:529,.84,0,{bend:lo?44:0,turn:1,wind:lo?.4:-.8,lip:[3,5,7,9,10,14,16,19].includes(f)?1:0});
   for(const j of [-1,1]){
     const h=[350+j*(lo?159:160),lo?608:565];
     a.reach(j,[344+j*109,lo?541:493],h,9);
     oval(...h,6,9,null,3)
   }
 },x,y,k);
 // Bags, handles and large fruit pass in front of the actor.
 if(small){
   patch(f,'M0 0H366V522L383 521L417 593L430 670V781H0Z M542 524L570 521V410H720V775H494L494 651Z');
   line('M376 539L382 531M542 540L542 531',3,edge)
 }else{
   patch(f,lo?'M0 594L192 604L256 787L295 940H0Z M512 606L720 574V957H419L432 810Z':'M0 560L193 567L256 752L307 929H0Z M506 565H720V920H428L445 743Z');
   line(lo?'M191 609L278 858M508 609L426 858':'M191 565L279 828M510 565L424 814',2.8,edge);
   if(!lo){
     path('M382 722L402 702L409 687L422 729L419 770L391 762Z','#444452',0);
     path('M359 816L391 855L405 894H365L360 875Z',floor,0);
     foot([354.5,873],1,.84)
     patch(f,'M356 748L361 729L364 734L388 788L384 717L403 763L402 711L411 688L421 737L469 780L720 717V1077H397L432 937L397 886L364 830Z')
   }
 }
}
function lift(f){
 const high=f>=26;
 box(366,365,254,235,wall);
 box(366,557,254,151,floor);
 path('M359 447L623 446L622 621L361 562Z',wall,0);
 line('M359 561L629 620',3.3,edge);
 if(high){
   box(364,295,250,151,wall);
   patch(21,'M457 206H569V375H457Z');
 }
 const [cx,cy]=track[f].sofa;
 const dx=cx-(high?522.2:464.4),dy=cy-(high?269:662.5);
 const a=cat(459,high?380+dy*.3:421,.755,high?-.04:0,{bend:high?13:44,wind:high?-.55:.8,eyes:f===25?'squint':'flat',lip:[22,24,27,30,34,41].includes(f)?1:0});
 if(high){
  box(385,123,296,145,wall);
  patch(21,'M457 206H569V375H457Z');
  group(()=>{
    path('M406 187L450 177L653 226L636 364L609 352L410 276L422 194Z','#5e7444',3.5);
    path('M401 162L451 151L653 199L632 213L399 185Z','#687e49',3.5);
    path('M653 199L638 360L627 351L622 255L416 189L399 185L401 162L632 213Z','#5e7444',3.5)
  },dx,dy);
  a.reach(-1,[373,372],[449+dx,289+dy],7);a.reach(1,[582,408],[584+dx,340+dy],7)
 }else{
   patch(f,'M290 641L367 634L395 632L406 597L486 622L569 650L642 643V840H290Z');
   group(()=>{
    path('M395 630L389 575L581 644L573 672L525 700L407 681Z','#5e7444',0);
    line('M340 648L395 630L389 575L584 646L587 651',3.3,edge)
   },0,dy);
   a.reach(-1,[370,509],[407,580+dy],8);a.reach(1,[559,526],[532,623+dy],8)
 }
}


function pomegranate(f){
 const open=f>=48,split=f===48,press=f===47;
 box(133,173,364,194,wall);box(132,364,435,160,floor);line('M134 363H517',3,edge);
 box(268,497,155,15,floor);
 path('M142 203L483 208L480 391L140 389Z','#8a403b',3);
 path('M163 222L460 226L460 370L162 368Z','#6d2f2d',3);
 for(let i=0;i<6;i++)for(let j=0;j<3;j++)group(()=>path('M0 -12L8 0L0 13L-8 0Z','#b08076',3),184+50*i,249+44*j);
 const y=press?268:open?(f>=58?234:246):256;
 const a=cat(331,y,.656,0,{legs:false,tail:false,eyes:press?'squint':split?'up':'flat',lip:[43,48,53,56,60].includes(f)?2:0});
 line('M311 443C208 450 196 532 321 478L403 459Q474 451 448 419',6);
 for(const side of [-1,1]){
  const h=[336+side*46,485];
  stroke(a.at(15*side,305),[335+side*80,467],h,8,0);foot(h,-side,.65)
 }
 if(!open){
  path('M330 334L317 311L335 316L349 302L346 322C395 337 370 399 333 394C285 398 277 342 330 334Z','#f12345',3);
 }else{
   for(let j of [-1,1])group(()=>{
     c.scale(j,1);
     path('M-25 34Q-18 -14 15 -35L17 -51L25 -37L36 -42L27 -25Q45 21 -25 34Z','#ee1646',3);
     path('M-25 34Q-12 -14 15 -35Q18 3 -25 34Z','#fb6d78',2.4);
     for(const [x,y] of [[6,-15],[-3,0],[-13,17],[2,-3]])oval(x,y,2,4,edge)
   },333+j*(split?82:65),351,1,j*.09);
   for(const [u,v] of [[-13,115],[25,149],[-18,193],[0,203],[18,102],[-32,154]]){
     oval(333+u*.58,y+v*.78,3,5,'#be1737')
   }
 }
 for(const j of [-1,1]){
   const h=[333+(open?split?105:86:38)*j,open?349:367];
   a.reach(j,[329+j*(open?127:95),open?296:329],h,8)
 }
 patch(f,'M70 519L122 487L189 491L230 504L282 523L377 535V628H70Z');
 box(408,402,170,194,floor);
 path('M425 501Q424 446 472 438Q507 405 541 444Q570 452 563 502Z','#f7466b',3);
 path('M421 489Q487 522 564 480Q567 586 510 585Q429 594 421 489Z','#f7466b',3.5);
 for(let i=0;i<38;i++){
    const u=449+(i*61)%98,v=450+(i*41)%118;
    if((u-496)**2/3100+(v-503)**2/4300<1&&Math.abs(v-495)>6)
       line('M'+u+' '+v+'q3 -4 5 1',3,edge)
 }
 for(const [x,y,t] of [[169,519,.04],[213,519,.14]]){
    group(()=>path('M-16 -23L-19 -41L-8 -35L-2 -46L3 -36L15 -40L12 -22C31 -10 26 20 1 36C-20 23 -39 -12 -16 -23Z','#ed4a51',3.4),x,y,1,t)
 }
 patch(f,'M103 572L167 535L193 555L220 535L269 543L311 567L305 641H80Z');
 if(f>=54)patch(f,'M0 512H148L184 561L244 722H0Z')
}
function roof(f){
 const bent=(f-66)%8<4&&f<86;
 const grad=c.createRadialGradient(345,355,10,330,355,370);
 grad.addColorStop(0,'#596070');grad.addColorStop(.52,'#333747');grad.addColorStop(1,'#242432');
 box(0,0,720,655,grad);
 group(()=>{
   c.shadowColor='#eef5ff';c.shadowBlur=14;
   for(let i=0;i<42;i++){
     let x=(i*163+(i%3)*17-f*(18+i%4)+2880)%764-14,y=(i*37+i*i*3+(f-66)*(17+i%3))%630;
     line('M'+x+' '+y+'q-14 8 -21 19',2.8,'#eef5ff')
   }
   for(let i=0;i<3;i++)line('M'+(138+i*6)+' '+(349+i*36)+'l136 -109',6.5,'white')
 });
 line('M209 304L236 576',2.5,'#767588');
 const a=cat(bent?302:352,bent?314:272,.61,bent?-.19:.06,{eyes:bent?'squint':'glance',turn:1,lip:[66,70,78,86].includes(f)?1:0,wind:-1.3,tail:false});
 line('M322 460Q234 529 237 400',6);
 const p=bent?[281,336]:[350,405],q=bent?[374,478]:[546,477];
 const angle=Math.atan2(q[1]-p[1],q[0]-p[0]);
 group(()=>path('M-9 -18Q24 -35 60 0Q49 25 -9 19Z','#787884',3.3),...q,1,angle);
 line('M'+p.join(' ')+'L'+q.join(' '),10,edge);line('M'+p.join(' ')+'L'+q.join(' '),4,'#a88169');
 a.reach(-1,bent?[249,349]:[293,401],bent?[304,371]:[367,411],6.5);
 a.reach(1,bent?[399,407]:[426,365],bent?[337,421]:[424,432],6.5);
 if([70,78,86].includes(f)){
   path('M594 455Q595 431 619 440Q629 445 644 437Q667 433 661 448Q654 457 635 454Q604 472 594 455Z M630 488Q632 477 648 483L677 478Q695 482 672 494L648 501Q625 510 630 488Z','#fafcfa',3.2);
   oval(686,447,9,4,'#fafcfa',3);
 }else if([71,79,87].includes(f)){oval(711,435,23,10,'#fafcfa',3.5);oval(710,488,14,6,'#fafcfa',3)}
 patch(f,'M175 602L181 564L374 475L537 554L565 564L565 646L720 613V694H0V671L175 664Z');
 const fade=c.createLinearGradient(0,545,0,671);fade.addColorStop(0,'rgba(39,39,52,0)');fade.addColorStop(1,'#252533');
 box(0,544,181,129,fade);box(566,544,154,84,fade);
 path('M180 575L180 559L375 471L412 482L450 510L504 533L532 536L569 561L566 581L375 491Z','#faf9f8',0);
 line('M183 577L375 491L566 582',2.7,'#251f25');
 line('M235 548L235 558',2,'#494349')
}
function sit(f){
 const tilt=f>=97&&f<=121,up=f===122||f===123,point=f>=124&&f<=130;
 box(217,414,207,95,wall);
 path('M207 440L462 454L484 509L484 642L231 646L216 514Z',floor,0);
 line('M207 440L464 454',3.2,edge);
 path('M226 574Q218 515 251 515L448 518Q486 520 481 587V655L225 651Z',green,3.8);
 path('M226 592L479 596L477 624L223 615Z',green,3.5);
 path('M219 649L218 573Q232 540 238 602L247 650Z M473 658Q481 555 496 558L492 659Z',green,3.6);
 box(300,657,134,48,floor);
 path('M288 652L457 657V716H288Z',floor,0);
 line('M245 650L459 655',4,edge);
 const a=cat(tilt?383:341,tilt?442:430,.568,tilt?.201:0,{legs:false,tail:false,eyes:tilt?'up':up?'panic':f===131?'blink':'flat',lip:[93,97,102,116,122,125,129].includes(f)?1:0});
 line('M328 597C260 619 239 561 267 546',5.3);
 for(const j of [-1,1]){
   const h=[347+32*j,677];
   stroke(a.at(j*14,305),[347+49*j,615],h,6.6,0);foot(h,j,.65);
   a.reach(j,up?[346+j*66,530]:point?[342+81*j,519]:[344+j*63,507],up?[345+60*j,449]:point?[340+108*j,534]:[348+118*j,533],6)
 }
 // Watermelon points and bowl hide the toes.
 box(302,685,175,38,floor);
 oval(395,719,93,24,'#975770',3);
 oval(395,714,93,21,'#b67c88',3);
 for(const [x,y,t] of [[354,708,.04],[388,705,-.08],[420,704,.05],[441,717,-.08],[334,724,.01],[370,727,.16],[404,723,-.07],[462,724,-.17]]){
  group(()=>{
   path('M-12 0L-1 -46L12 -1Q2 6 -12 0Z','#f40149',2.8);
   path('M-12 -5Q0 -1 12 -5L14 0Q-1 6 -14 0Z','#c7f7cd',2.3)
  },x,y,1,t)
 }
}
function door(f){
 const closed=f<138,wide=f<140,fall=f>=142;
 box(0,431,720,390,wall);box(0,821,720,56,floor);line('M0 821H720',3.5,edge);
 if(closed){
  path('M205 500H511V821H205Z','#6c403b',3.5);line('M356 500V821',3,edge)
 }else{
  path('M123 466L205 500H511L593 465V821H123Z','#714c47',3);
  path('M205 500H511V821H205Z','#41414f',3);box(207,725,302,94,'#c2cbcc');flakes(f,210,503,295,204,35)
 }
 if(fall){
   path('M209 808V641Q213 574 283 594Q309 537 376 584C426 512 515 560 506 673L504 812Z','#d5d5d5',3);
   patch(f,'M202 465H503V533L458 598L424 548L355 584L345 617L312 616L269 597L232 574Z');
   const a=cat(f===142?216:226,706,.79,-1.03,{eyes:'panic',lip:1,legs:false,tail:false,wind:1});
   for(const j of [-1,1]){
     a.reach(j,[264+j*92,656],[257+j*144,552],9);
     const h=[490+j*34,591+j*51];stroke(a.at(j*15,305),[463,766+j*37],h,8.2,0);foot(h,j,.85)
   }
   line('M410 810Q302 915 194 834',6);
   return
 }
 const a=cat(311,closed?481:497,.856,0,{back:true,bend:closed?0:18,wind:closed?.42:-.94});
 for(const j of [-1,1]){
   const hand=closed?[315+53*j,632]:wide?[356+j*(f===138?239:270),541]:[350+j*189,649];
   a.reach(j,closed?[307+j*62,576]:[333+j*122,548],hand,8)
 }
}


function flattened(){
 path('M17 952L79 947V981L151 981L264 969L356 1030L425 1107L452 1194H22Z',floor,0);
 line('M80 982Q70 990 151 982',4,floor);
 const a=cat(166,1062,.68,-1.59,{eyes:'squint',lip:3,tail:false,legs:false,wind:1});
 a.reach(-1,[131,984],[48,988]);a.reach(1,[327,1066],[415,1137],7);
 patch(144,'M21 866H463V1021L448 1030L330 1027Q286 1005 275 968Q255 1012 199 1021Q144 1025 152 958Q88 1002 68 963Z');
 line('M152 962Q148 1020 196 1021Q262 1015 275 968Q280 997 324 1020',3,edge);
logo()
}
let badge;
function logo(){
 if(!badge){
  badge=document.createElement('canvas');badge.width=210;badge.height=86;
  const g=badge.getContext('2d');g.translate(-249,-1008);g.lineJoin='round';
  for(const [color,p,w] of cache.get(164)){
   g.fillStyle=g.strokeStyle=color;g.fill(p,'evenodd');if(w){g.lineWidth=w;g.stroke(p)}
  }
  const im=g.getImageData(0,0,210,86),d=im.data;
  for(let i=0;i<d.length;i+=4)if(d[i+2]>180&&d[i+1]<162&&d[i]>192)d[i+3]=0;
  g.putImageData(im,0,0)
 }
 c.drawImage(badge,249,1008)
}
function reaction(f){
 box(0,0,720,1280,f<194?'#f7524f':'#bc3d3b');
 const p=track[f],big=f>=249,dip=[181,182,251,252].includes(f);
 const s=big?4.22:3.1;
 // At 181 and 182 the largest peach shape is the shoulder. Use the head's
 // measured position from the paired drawings and keep the two-frame recoil.
 const [cx,cy]=f===181?[337,735]:f===182?[331,767]:p.face;
 const flip=f>=190&&f<218||f>=258&&f<261;
 const t=dip?.59:flip?-.082:f<261?.08:0;
 const closed=[189,218,257].includes(f),startled=f===261,awake=f>=262;
 const eyes=closed||dip?'squint':awake?'flat':startled?'panic':'blink';
 const mouth=awake||dip||closed?0:Math.min(1,(p.mouth?.[5]||58)/(big?118:87));
 const a=cat(cx+(flip?1:-1)*s*12,cy-7,s,t,{flip,eyes,wind:dip?1:0,turn:f>265?1:0,legs:false,tail:false,
   face:()=>{
    if(mouth>0){
     const h=3+mouth*9;
     oval(17,24+h/2,4.7+mouth,h*.58,white);
     oval(17,24+h/2,3.8+mouth,h*.5,'#693431');
     oval(17,24+h*.83,2.4+mouth,1.1,'#e68d83')
    }
    if(awake||closed){
      line('M-16 -6L8 -3M23 -3L44 -7',1.45,white)
    }
   }});
 const side=flip?1:-1;
 a.reach(side,dip?[cx-280,1180]:[cx-193,968],[cx-201,1380]);
 if(f>=266&&f<269){
   const b=[[528,638],[521,588],[542,797]][f-266],h=[[611,911],[617,852],[654,1120]][f-266];
   a.reach(1,b,h);for(let j of [-1,0,1])line('M'+h.join(' ')+'l'+j*33+' '+(53-13*Math.abs(j)),13)
 }else if(f>=271){
   const [x,y]=p.remote;
   line('M'+a.at(26,68).join(' ')+'C548 730 659 839 641 948Q625 992 542 '+(y+24),31);
   dot([x+65,y+21],49);
   group(()=>{
     path('M-93 -29L75 -28L104 29L-99 31Z','#575555',5);
     oval(-12,1,16,10,'#27232a',3);oval(-11,-1,7,3,'#635b62')
   },x,y,1,f===271?.06:0);
   line('M565 '+(y-3)+'q-25 -45 -86 -33',32);oval(495,y-36,10,5,'#a86657');
 }else a.reach(-side,dip?[cx+169,big?1153:1008]:[cx+163,971],[cx+209,1370]);
 logo()
}
function family(f){
 const lifted=f<=284,angry=f>=330;
 const g='#44863d',bg='#b26178';
 box(306,340,118,109,bg);
 path('M306 338L425 338V352L306 346Z',wall,0);line('M304 345L429 352',3.3,edge);
 box(306,412,130,67,bg);
 box(300,421,144,90,g);
 box(275,488,164,76,g);
 line('M300 422L447 425M273 502L440 505M272 528L440 529M277 562L436 568',3.3,edge);
 path('M310 564L417 567L411 585L398 595L373 575L362 587L346 578L303 603Z',bg,0);
 const [cx,cy]=track[f].shirt;
 const a=cat(cx-6,cy-113,.493,0,{eyes:f===290||f===329?'blink':angry?'glance':'flat',turn:angry?1:0,
  face:()=>{if(angry)line('M-16 -9L10 -3M22 -3L45 -10',3,white);if([328,329,331,332].includes(f))oval(18,26,8,6,white)},legs:false,tail:false});
 line('M348 506Q289 534 308 458',4);
 for(const j of [-1,1]){
  const h=[356+j*31,578];
  stroke(a.at(14*j,306),[356+j*40,533],h,5.6,0);foot(h,j,.57)
 }
 a.reach(-1,[310,469],[286,518],5);
 const h=lifted?[407,457]:[414,515];
 a.reach(1,lifted?[434,472]:[406,462],h,6);
 group(()=>{path('M-17 -5H14L20 6H-17Z','#37363a',2.4);oval(-7,0,2.5,2,edge)},h[0]+(lifted?-7:9),h[1]+(lifted?0:8),1,lifted?.13:.87)
}
export async function paint(ctx,f){
 await Promise.all([ready,fetchCel(f),fetchCel(164),fetchCel(21)]);
 c=ctx;begin(c);c.save();
 try{
   if(f>=179&&f<194||f>=213&&f<226||f>=249&&f<276)return reaction(f);
   cel(f);
   if(f>=3&&f<21)arrival(f);
   else if(f>=21&&f<43)lift(f);
   else if(f>=43&&f<66)pomegranate(f);
   else if(f>=66&&f<93)roof(f);
   else if(f>=93&&f<105||f>=116&&f<136)sit(f);
   else if(f>=136&&f<144)door(f);
   else if(f===144)flattened();
   else if(f>=276&&f<353)family(f)
 }finally{c.restore()}
}
