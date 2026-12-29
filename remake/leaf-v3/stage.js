// Reusable vector cels, in the 720 x 1280 coordinate system of Autumn-282.
export const frames=136;
export const sources=[82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,130,132,146,149];
const ink='#09090c',skin='#ffa782',coat='#464f49',shirt='#45514b',peach='#f8c2ab',pants='#879bd8',mouth='#371d18';
const colors=['#985738','#b9633e','#e8bf69','#814936','#dd8849','#a44f35','#f1b85a'];
const PI=Math.PI, sin=Math.sin,cos=Math.cos,clamp=x=>Math.max(0,Math.min(1,x));
function rand(i){let a=sin(i*137.621+61.42)*72165.77;return a-Math.floor(a)}
let c,art,tex;
function group(fn,x=0,y=0,s=1,angle=0){c.save();c.translate(x,y);c.rotate(angle);c.scale(s,s);fn();c.restore()}
function path(d,fill=null,w=4,edge=ink){let p=typeof d==='string'?new Path2D(d):d;if(fill){c.fillStyle=fill;c.fill(p,'evenodd')}if(w){c.lineWidth=w;c.strokeStyle=edge;c.stroke(p)}}
function box(x,y,w,h,color){c.fillStyle=color;c.fillRect(x,y,w,h)}
function clip(d,fn){group(()=>{c.clip(new Path2D(d));fn()})}
function oval(x,y,a,b,color=ink,w=0){let p=new Path2D();p.ellipse(x,y,a,b,0,0,2*PI);path(p,color,w)}
export function parseCel(parts){
 return parts.map(([hex,code,w,tile])=>['#'+hex,code.match(/M[^Z]+Z/g).map(d=>{
   const ns=d.match(/[\d.]+/g).map(Number),xs=ns.filter((_,k)=>k%2===0),ys=ns.filter((_,k)=>k%2);
   return {d,x:Math.min(...xs),y:Math.min(...ys),r:Math.max(...xs),b:Math.max(...ys)};
 }),w,tile]);
}
const cache=new Map();
function cel(n,tag,test,replace={}){
 const key=n+tag;
 if(!cache.has(key))cache.set(key,art[n].map(([color,ps,w,t])=>{
   const pick=ps.filter(p=>test(p,color,t));
   return pick.length?[replace[color]||color,new Path2D(pick.map(p=>p.d).join('')),w]:null;
 }).filter(Boolean));
 for(let [color,p,w] of cache.get(key))path(p,color,w,color);
}
function paper(tile,h=1280,alpha=1){group(()=>{c.globalAlpha=alpha;c.drawImage(tex,(tile-1)%2*627+5,Math.floor((tile-1)/2)*627+5,616,616,0,0,720,h)})}
// Four of the original leaf silhouettes, including the off-centre stems.
const leaves=[[331,830,412,889],[493,626,581,663],[452,874,523,913],[565,949,665,1010]];
function leaf(x,y,s,a,col=2,type=0,flip=1){
 if(type===4){
   group(()=>{
    path('M-28 1Q-36 -14 -29 -16L-17 -12Q-13 -31 -7 -28L2 -15Q18 -25 19 -20L16 -9Q35 -10 37 -4Q32 3 19 6Q25 23 14 19L5 14Q-2 30 -9 24L-16 13Q-34 22 -32 14Z',colors[col],Math.max(1.7,3.8/s));
    path('M-42 2L-19 0',null,Math.max(1.7,3.7/s))
   },x,y,s,a);return;
 }
 const [l,t,r,b]=leaves[type];
 group(()=>{
    c.scale(flip,1);c.translate(-(l+r)/2,-(t+b)/2);
    const key='blade'+type;
    if(!cache.has(key)){
      const ps=art[85].find(v=>v[0]===ink)[1].filter(p=>p.x>=l-2&&p.r<=r+2&&p.y>=t-2&&p.b<=b+2);
      const shape=ps.sort((a,b)=>(b.r-b.x)*(b.b-b.y)-(a.r-a.x)*(a.b-a.y))[0];
      cache.set(key,new Path2D(shape.d));
    }
    const p=cache.get(key);path(p,ink,0);
    // Inset the colour along the original irregular graphite contour.
    group(()=>{c.clip(p);path(p,colors[col],Math.max(4,8/Math.sqrt(s)))});
 },x,y,s,a)
}
function park(x,bare=false){
 box(0,0,720,1280,'#cbac9f');paper(1,510);
 box(0,496,720,800,'#cbac9f');
 path('M-3 496Q284 495 439 496L726 496',null,4.4);
 group(()=>{
   if(!bare)clip('M105 140H316V342L280 367L244 496H105Z',()=>cel(85,'tree',(p,h)=>h!== '#f7b783'&&p.y>100&&p.y<400&&p.x<292));
   else path('M183 495C190 453 207 399 183 328L159 270Q151 243 161 232Q168 278 194 298Q201 308 205 293L214 243L211 199Q214 191 219 200L225 240Q244 219 250 205Q256 206 246 230L225 255L218 328Q239 324 256 304L268 262Q279 253 273 284Q290 275 304 250Q314 254 299 278L272 308Q237 338 222 353Q198 400 211 495Z','#393333',4.6)
 },x-213);
}
const litter=[[35,624,1,.08,0,1],[190,735,.94,-.07,5,0],[347,609,.83,0,3,1],[550,745,1,-.28,3,1],[689,626,.91,.12,0,1],[842,706,.85,-.35,6,2],[985,616,.79,.42,3,0],[48,998,1.05,.14,3,3],[190,1108,.94,-.12,0,0],[343,849,1,0,0,0],[465,895,.93,-.12,2,2],[622,990,.97,.12,3,3],[810,864,.99,-.06,5,0],[981,1063,1.14,.28,3,3],[1120,924,1,0,0,2],[1260,818,.84,-.24,2,0],[1400,920,.94,.06,0,1],[1497,668,.95,-.2,3,0]];
function floor(f){
 const d=Math.min(f,14),scroll= d<12?d*56:616+[41,65,76][d-12];
 for(let [x,y,s,a,col,type] of litter){x-=scroll*(y<800?.73:1);if(x>-70&&x<790)leaf(x,y,s,a,col,type)}
}
function walking(n){
 // The long black outline touches the horizon. Keep only the segment inside the collar.
 clip('M244 522L319 514L350 498L346 489L300 478L299 378L410 378L410 472L379 485L379 499L396 515L481 541V766H237Z',()=>{
 cel(n,'walker',p=>(p.x===0&&p.y===0)?false:
    (p.x<2&&p.y>100&&p.b>740)||(p.x>245&&p.r<480&&p.y>374&&p.b<765&&!(p.x<294&&p.y>630&&p.b<679&&n%2)),{
 '#f7b783':skin,'#94573e':'#cbac9f','#675647':'#cbac9f'});
 });
}
function stop(t){
 const look=[0,-.24,-.39,-.43,-.42,-.33,-.25,-.13,0,.1,.16,.12,.08,.08,.08,.08][t];
 const palm=[[380,629],[404,604],[436,572],[451,547],[463,521],[467,515],[470,518],[471,520],[472,521],[473,525],[473,536],[471,526],[470,519],[470,520],[469,517],[467,514]][t];
 const [x,y]=palm;
 path('M321 712L319 740Q323 750 367 749Q380 744 361 733L345 729L346 709Z M358 710L366 741Q365 751 403 748Q413 739 386 731L380 711Z','#393333',4.5);
 path('M319 613L316 719Q330 725 348 721L352 656L355 720Q372 725 386 719L382 611Z',pants,4.5);
 path('M340 736Q334 740 335 746 M379 735L376 746',null,4);
 if(t<3){path('M364 528Q397 558 '+(x+6)+' '+(y+12)+'L'+(x-12)+' '+(y+20)+'L348 570Z',coat,4);oval(x,y+17,10,9,skin,4)}else group(()=>{
   path('M355 528Q362 505 377 513L409 549L458 530L465 554Q411 587 400 582L358 555Z',coat,4.5);
   path('M457 533Q454 519 450 517Q451 508 462 518Q470 522 488 513Q501 515 486 529Q481 537 461 541Z',skin,4.2);
   path('M481 522L493 517',null,3)
 },x-470,y-518);
 path('M346 479Q362 479 374 482Q388 519 382 629Q353 633 316 625L321 535Q323 510 349 496Z',coat,4.4);
 group(()=>{
    c.translate(-359,-487);
    clip('M293 379H409V481L379 492H344L299 478Z',()=>cel(85,'profile',p=>(p.x<2&&p.y>100&&p.b>740)||(p.x>297&&p.r<430&&p.y>374),{'#f7b783':skin}));
    if(t<10){
     path('M372 455L391 454L387 474L374 475Z',skin,0);oval(381,461,4,5,mouth,2);
     if(t===3||t===4){box(372,431,10,17,skin);path('M373 439L381 439',null,3)}
    }
 },359,487,1,look);
 path('M338 627L342 652L351 655L355 649L363 652L362 629Z',skin,4);
 path('M348 521Q330 558 337 636L364 636L369 530',coat,4.6);
 return palm;
}
function intro(f){
 park(255-Math.min(f,14)*15);floor(f);
 let palm;
 if(f<14)walking([82,83,84,85,86,87,88,89,90,91,84,85,86,87][f]);else palm=stop(f-14);
 if(f>=6){
   let u=clamp((f-6)/18);
   let x=593-120*u+(68-37*u*u)*sin(u*PI*4),y=-40+552*u-21*sin(PI*4*u),a=-.44+1.1*cos(u*PI*3.94);
   if(f>=24){x=palm[0]+3;y=palm[1]-18;a=[.33,.16,.12,.12,.12,.12][f-24]}
   leaf(x,y,.76,a,2,0)
 }
}

// Preserve each drawing's own waistline where the source lettering crossed it.
function clean(n){
 const isSky=n>=130,low=n===93||n===94;
 cel(n,'actor',(p,h)=>p.y>(isSky?400:410)&&h!=='#fff2da'&&
   (h!=='#fefefe'||(n===146&&p.y<600))&&
   !(p.y>920&&p.y<1010&&p.x>150&&p.r<570&&p.b<1010)&&
   !(isSky&&p.x<160&&p.y>590&&p.b<971&&n!==146));
 const paint=isSky?'#45514a':shirt;
 box(isSky?211:259,934,isSky?296:201,74,paint);
 box(265,1000,183,89,paint);
 if(low){
   path(n===94?'M328 910Q313 1002 283 1081':'M328 861Q301 989 278 1040',null,4.3);
 }else{
   const y={92:1057,95:1057,96:1084,97:1057,98:1081,99:1057,100:1084,101:1057,102:1081,103:1057,130:1092,132:1122,146:1085}[n];
   if(y<1092){
     const x=isSky?238:249;
     path('M'+x+' '+(y-2)+' Q350 '+y+' 475 '+(y+3)+'L475 '+Math.max(y+11,1093)+'H'+x+'Z',isSky?pants:'#879ad9',0);
     path('M'+x+' '+(y-2)+' Q350 '+y+' 475 '+(y+3),null,4.4);
   }
 }
}
function expression(mode,open=0){
 // New eye and lip cels on the profile of drawing 92.
 path('M332 539Q360 508 403 516Q457 514 458 577L444 639L420 698L386 711L344 673Q326 615 332 539Z',peach,0);
 if(mode==='hope'){
   path('M348 551Q368 522 384 551 M411 550Q427 532 447 554 M394 587L400 622L384 611',null,4.1);
   path('M374 565L375 596 M437 567L437 594',null,4.8);
 }else if(mode==='blink'){
   path('M344 570Q360 554 380 568 M410 569Q431 555 445 571 M393 583L399 613L387 604',null,4.4);
 }else{
   path('M338 559L377 562 M412 564L446 561 M392 581L403 611L387 613',null,5.2);
   if(mode==='squint')path('M342 588L372 579 M418 582L445 590',null,4);
   else if(mode==='glance'){oval(368,575,4,10);oval(438,576,4,10)}
   else {path('M350 570L362 570 M423 570L434 570',null,4.5)}
 }
 if(open===0)path(mode==='hope'||mode==='blink'?'M362 643Q396 681 432 639':'M368 655Q393 652 419 654',null,4.4);
 if(open===1)oval(400,655,12,16,mouth,4.2);
 if(open===2)path('M357 634Q398 663 437 633Q405 733 357 634Z',mouth,4.2);
 if(open===3)path('M358 666Q377 635 409 642Q430 641 435 665L414 662L401 669Q382 660 358 666Z',mouth,4.3);
 if(open===4)path('M362 649Q391 658 431 648Q397 686 362 649Z',mouth,4.3);
}
function wish(f){
 paper(2);
 cel(92,'sun',p=>p.y>15&&p.b<485);
 let t=f-30,n=[92,92,92,92,92,92,92,92,92,92,92,93,94,94,95,96,97,98,99,100,101,102,103,98,101,102][t];
 if(t<11){
   const b=[6,0,0,0,0,3,7,9,7,5,0][t];
   group(()=>{
    clip('M0 400H520V676L565 685L640 678L675 675H720V1280H0Z',()=>clean(92));
    path('M579 685L578 657Q552 643 552 629Q556 622 573 634Q615 637 647 614Q664 604 663 622Q683 619 668 634Q668 650 620 666L618 691Z',peach,4.4);
    path('M628 638L663 622 M635 646L668 634 M579 685L618 691',null,3.8);
    expression(t===4?'blink':'hope',[0,0,0,0,0,2,2,1,0,4,0][t]);
    leaf(609,590,1.55,-.24+.07*sin(t),2,0);
   },0,b)
 }else{
   clean(n);
   const u=t-11;
   if(u<9)leaf([592,590,590,609,633,656,671,660,617][u],[717,757,757,387,247,133,57,-5,-69][u],1.45,-.4+.68*u,2,0)
 }
}
function rain(f,front){
 const t=f-55;
 for(let i=0;i<38;i++){
    if((i%5===0)!==front)continue;
    const age=t-i*.54;
    if(age<0)continue;
    const x=rand(i)*800-40+66*sin(age*.54+3*i)-age*3;
    const y=age*(41+rand(i+90)*34)-45-16*cos(age*.62);
    if(front&&y>463&&y<691&&x>253&&x<479)continue;
    leaf(x,y,(front?1.14:.72)+rand(50+i)*.37,sin(age*.51+i)*1.6-age*.12,i%7,i%3);
 }
}
function cascade(y){
 box(0,0,720,Math.max(0,y-76),'#814936');
 for(let j=-4;j<12;j++){
    const v=y-1100+j*91;
    if(v< -170)continue;
    for(let i=-1;i<7;i++){
      const n=j*8+i+59;
      leaf(i*155+rand(n)*64,v+rand(n+78)*46,2.95+rand(n+3)*1.1,rand(n+9)*2-1,[1,3,0,4,5,0,1,6][(i+j+1)%8],n%3===0?3:4);
    }
 }
}
function crush(){
 // Rebuild the foreshortened face, excluding the weight above the hood.
 clip('M0 847L54 824L101 840L183 929L198 895L238 825L306 777L358 755L471 755L566 823L586 897L639 779L720 781V1280H0Z',()=>{
 cel(149,'hit',(p,h)=>h!== '#fff2da'&&h!=='#7e8287'&&h!=='#b2b7bc'&&h!=='#daf5fa'&&(p.y>735||h===ink&&p.b>1200));
 path('M224 995L280 1005L293 1023L377 1032L404 1028L454 1039L434 1094L385 1107L283 1098L230 1066Z','#45514a',0);
 path('M263 985L296 995L289 1020L376 1031L397 1027L448 1036L470 1063L448 1090Q292 1145 263 1008Z','#faa57f',0);
 path('M289 1021L378 1032 M394 1028L401 992L415 1031 M262 985Q276 1146 446 1090',null,4.6);
 path('M315 1058Q313 1032 377 1048Q447 1030 462 1059Q468 1076 418 1073L364 1070Q312 1087 315 1058Z',mouth,4.5)
 });
}
function downpour(f){
 box(0,0,720,1280,'#daf5fa');rain(f,false);
 if(f<66){
   const n=[130,130,132,132,132,132,132,130,130,130][f-56];
   group(()=>{clean(130);
     if(n===132){box(364,619,60,55,'#faa57f');group(()=>cel(132,'laugh',p=>p.x>330&&p.r<450&&p.y>626&&p.b<684),0,-9)}
     if(f===65){oval(344,586,14,24,'#fcfcfc',4);oval(425,582,14,24,'#fcfcfc',4);oval(346,570,3,6);oval(423,566,3,6)}
   },0,[0,8,26,23,20,24,28,6,3,0][f-56]);
 }else if(f<76){
   const j=f-66;
   group(()=>{clean(146);if(j>1){
    path('M310 560L431 555L446 600L433 618L312 615Z','#faa57f',0);
    if(j<5)oval(376,585,15,12,mouth,4);
    else path('M327 607Q336 559 369 583Q408 548 429 608Z',mouth,4.6)
   }},[-3,4,0,0,0,0,1,-2,4,-3][j],[22,4,0,0,0,0,0,0,4,10][j]);
 }
 rain(f,true);
 if(f>=71)cascade([0,47,105,192,292,916,1121,1460][f-71]);
 if(f===76||f===77)group(crush,0,f===76?0:196);
}


function mound(back,detail=false){
 if(back)path('M169 766Q330 527 554 771Z','#864b32',3);
 // A stable heap drawn in depth order. Rows straddle the emerging head.
 for(let j=back?0:3;j<(back?3:6);j++){
   let size=[1,2,3,3,4,4][j];
   for(let i=-size;i<=size;i++){
     let k=i+9*j+5,x=360+42*i+(j%2?7:-9);
     let y=651+j*22+14*rand(k)+i*i*1.72+(detail&&!back?18:0);
     leaf(x,y,1.08+rand(104+k)*.56,rand(k+5)*2.1-.85,[0,3,4,1,6,0,5,4,2,0,1][k%11],k%5===1?3:k%4===0&&!detail?0:4);
   }
 }
}
function head(x,y,scale,mode,lip,tilt=0){
 group(()=>{
   c.translate(-365,-590);
   path('M278 685Q194 584 290 498Q355 449 429 493C501 528 512 646 454 698Q508 770 515 889H201Q197 758 278 685Z',shirt,4.4);
   clip('M227 459H505V684L446 718L410 754L330 724L270 674L227 640Z',()=>cel(92,'head',p=>p.y>=470&&p.y<730&&p.x>205&&p.r<505||p.y>=470&&p.b>1200&&p.x<200));
   expression(mode,lip);
 },x,y,scale,tilt)
}
function legs(t){
 for(let side of [-1,1]){
 const j=t+(side<0?0:2);
 group(()=>{
    path('M-16 3Q-24 -46 -15 -92L14 -96L20 -19L26 9Z',pants,4.6);
    path('M-12 -94L-14 -108Q-44 -129 -30 -137Q-20 -144 14 -129L13 -92Z','#393333',4.6);
    path('M-11 -111L-1 -124M-26 -115Q-14 -119 -11 -133',null,4);
 },360+side*35,696+Math.max(0,t-6)*32,1,side*(.42+.32*sin(j*1.7)));
 }
}
function aftermath(f){
 const t=f-79;park(119,true);floor(14);
 const drop=[34,-10,5,0,0][t]||0;
 group(()=>{
   mound(true);
   clip('M128 470H610V737H128Z',()=>{ if(t<13)legs(t);
   if(t>=13)head(354, [779,748,707,663,626,612,619,624,624,624,624,624,624][t-13],.41,t===20?'blink':'flat',0,-.07); });
   mound(false);
 },t<4?[2,-3,1,0][t]:0,drop);
 if(t<9)for(let i=0;i<13;i++){
    const u=t/8;
    leaf(355+(i%2?-1:1)*(50+107*rand(i+11)+u*(118+116*rand(i))),723+u*137*rand(i+8)-4*u*(1-u)*(75+224*rand(28+i)),.72+rand(i)*.53,i+u*6,i%7,i%3);
 }
 if(t>=9)for(let i=0;i<5;i++)leaf(45+144*i,814+rand(i)*67,.81+.28*rand(i),i*.25,i%7,i%3);
 if(t>=3&&t<11&&t%3!==0){
   path(t%2?'M149 678Q106 698 112 734 M133 667Q89 686 95 712 M565 669Q598 689 598 719':'M159 671Q121 680 110 716 M572 669Q601 681 609 704 M586 653Q615 669 621 687',null,4);
 }
 if(t>=14&&t<21){let j=t-14;leaf(365+19*j,648-j*45+j*j*7,1,j*.83,4,0)}
}
function close(f){
 const t=f-105,hit=t>=20;
 paper(1,1510);
 const zoom=1+.0035*Math.min(15,t);
 group(()=>{
    c.translate(-360,-720);
    group(()=>{
      c.translate(0,0);box(0,750,720,540,'#884e31');
      for(const row of [[0,674,3.8,.4,3],[151,732,3.85,-.13,4],[554,715,3.74,.35,1],[728,660,3.4,.15,6]])leaf(...row,4);
    },258,478.47,1/3.54);
    head(356,627+(hit?[15,8,2,0][t-20]||0:0),.41,
       t===2||t===19?'squint':t>13&&t<19?'glance':'flat',
       [0,0,3,4,0,1,4,0,0,3,4,0,3,3,0,0,0,0,1,1][t]||0,-.07);
    group(()=>{
      path('M-80 914Q350 764 799 898V1400H-80Z','#a44f35',0);
      for(const row of [[-25,866,4.2,-.44,2],[145,888,4,.78,3],[369,837,4,.29,1],[581,851,4.2,-.31,4],[765,777,4.65,.55,2],[44,1021,4.49,.18,0],[291,1044,4.65,-.14,4],[594,1036,4.5,.36,3],[782,1035,3.94,.04,5],[64,1242,5,.3,2],[382,1246,5.51,.64,5],[721,1200,5,-.4,1]])leaf(...row,4);
    },258,478.47,1/3.54);
 },360,855,3.54*zoom);
 if(t>=9){
   const u=clamp((t-9)/11);
   const x=hit?373:714-340*u+90*sin(2*PI*u),y=hit?538+([47,-9,5,0][t-20]||0):-100+647*u;
   leaf(x,y,hit?2.45:1.55+.87*u,hit?.69+([.32,-.1,.02][t-20]||0):u*5.7+1.24,5,0);
   if(t===20)path('M169 435L203 462M162 506L196 510M530 436L558 409M534 489L581 475',null,6);
 }
}
function caption(f){
 const text=f>=35&&f<44?'کاش یه کم':f>=44&&f<58?'بیشتر بریزه…':f>=106&&f<122?'گفتم یه کم!':'';
 if(!text)return;
 group(()=>{
    c.direction='rtl';c.textAlign='center';c.textBaseline='middle';c.font='42px Tahoma,Arial,sans-serif';
    const w=Math.ceil(c.measureText(text).width)+29;
    box(360-w/2,938,w,66,'rgba(0,0,0,.50)');
    c.fillStyle='#fffcf8';c.shadowColor='#080708';c.shadowOffsetY=3;c.shadowBlur=2;c.fillText(text,360,966);
 });
}
export function paint(ctx,assets,sheet,f){
 c=ctx;art=assets;tex=sheet;c.save();c.lineJoin=c.lineCap='round';
 if(f<30)intro(f);
 else if(f<56)wish(f);
 else if(f<79)downpour(f);
 else if(f<105)aftermath(f);
 else close(f);
 group(()=>{c.globalCompositeOperation='multiply';paper(4,1280,.16)});
 caption(f);c.restore();
}

