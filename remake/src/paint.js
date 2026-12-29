// Coordinates are in a 360 × 640 stage. Sprites use the original ImageGen alpha.
const atlas = [
 [110,40,222,353],[544,40,134,361],[939,41,215,357],
 [142,447,194,368],[528,442,181,375],[950,444,178,374],
 [60,868,316,329],[486,896,280,333],[916,866,250,366],
 [30,96,358,274],[455,91,303,310],[936,28,226,377],
 [25,463,367,332],[445,488,363,308],[874,474,341,322],
 [77,875,261,366],[498,842,274,400],[894,877,284,365],
 [120,165,1055,214],[121,506,996,256],[115,880,1052,284]
];
const captions=[[0,'بالاخره پاییز'],[11,'فرا رسید!'],[26,'می‌تونم'],[31,'هودی بپوشم'],[51,'می‌تونم'],[58,'قهوه‌ی گرم'],[67,'بخورم'],[79,'پیاده‌روی'],[92,'وسط ظهر'],[104,'فصل سفر'],[112,'به شمال'],[127,'عشق و حااال!'],[149,'']];
export function paint(c,f,pages) {
 const ink='#1c1619', blue='#879bd6', brown='#694937', green='#414e49';
 c.lineJoin=c.lineCap='round'; c.imageSmoothingQuality='high';
 const mark=(path,fill,w=1.65,col=ink)=>{
   if(fill){c.fillStyle=fill;c.fill(path)}
   if(w){c.lineWidth=w;c.strokeStyle=col;c.stroke(path)}
 };
 const path=(d,fill,w,col)=>mark(new Path2D(d),fill,w,col);
 const box=(x,y,w,h,fill,l=1.65)=>{let p=new Path2D();p.rect(x,y,w,h);mark(p,fill,l)};
 const bg=color=>box(-20,-20,400,680,color,0);
 const oval=(x,y,r,s,fill,l=1.65)=>{let p=new Path2D();p.ellipse(x,y,r,s,0,0,Math.PI*2);mark(p,fill,l)};
 const at=(x,y,s,a,fn)=>{c.save();c.translate(x,y);c.rotate(a);c.scale(s,s);fn();c.restore()};
 const gradient=(a,b,y)=>{let g=c.createLinearGradient(0,0,0,y);g.addColorStop(0,a);g.addColorStop(1,b);return g};
 const sprite=(id,x,foot,h,angle=0)=>{
    let [u,v,w,t]=atlas[id],width=w*h/t;
    at(x,foot,1,angle,()=>{c.drawImage(pages[id<9?0:id<18?1:2],u,v,w,t,-width/2,-h,width,h)});
 };
 function txt(str,x,y,size,color='#fff',pad=null){
    c.save();c.direction='rtl';c.textAlign='center';c.textBaseline='middle';
    c.font='bold '+size+'px Tahoma, Arial, sans-serif';
    const w=c.measureText(str).width;
    if(pad)box(x-w/2-9,y-size*.82,w+18,size*1.72,pad,0);
    c.fillStyle=color;c.fillText(str,x,y);c.restore();
 }
 function leaf(x,y,s,a,color='#dc8043'){
   at(x,y,s,a,()=>path('M-17 4L-8 1L-14 -5L-5 -4L-5 -11L1 -5L10 -10L7 -3L17 -2L7 3L12 8L0 6L-5 10L-6 4Z',color,1.45));
 }
 function intro(t){
   bg('#a79eb7');
   box(101,230,158,158,'#6e6979',5);
   if(t>=3){sprite(9,186,387,t<5?133:142);if([3,4,5,8,9,10].includes(t))oval(186, t<5?303:298,7,5,'#4e201d',1.2)}
   for(const side of [-1,1]){
     c.save();c.translate(180,309);c.scale(side,1);
     if(t<3){box(-79,-79,79,158,'#f8b765',4);box(-78,-2,76,5,brown)}
     else{path('M76 -77L138 -104L138 101L76 77Z','#684b34',2);path('M81 -71L132 -95L132 92L81 72Z','#ffbc65');path('M81 -2L132 -5L132 3L81 4Z',brown)}
     c.restore();
   }
   path('M-8 604L9 426L10 331L-24 260L4 291L43 181L132 100L51 185L36 231L88 177L34 241L24 307L27 426L116 416L137 399L109 426L25 437Z','#645036');
   leaf(136,90,.93,t*.07);leaf(94,178,.76,.7);leaf(102,441,1,t*.11);
   if(t>9) leaf(318-(t-9)*48,40+(t-9)*61,1.5,t);
 }
 function city(t){
   bg(gradient('#f9d99a','#f5896e',400));
   for(let j=0;j<2;j++)for(let i=0;i<7;i++){
     let y=53+((i*97+21)%123)+j*83;
     box(i*61-22-j*28,y,73,440-y,j?'#403e48':'#373441');
   }
   box(-3,428,370,230,'#88838a');box(140,310,78,118,'#aba1ba');
   box(151,350,55,29,t<5?'#70667a':'#ffc374',2);if(t<5)sprite(9,178,378,23);
   if(t>=5){box(177,350,2,29,brown);box(151,363,55,2,brown)}
   path('M133 427L134 351L148 326L138 359L138 427Z',brown);
   path('M113 343Q106 329 119 326Q119 312 133 316Q145 309 151 320Q164 322 155 338Q158 348 144 350Q136 364 126 353Q111 356 113 343Z','#cb7a3b');
   for(let j=0;j<3;j++)for(let i=0;i<7;i++){
     let x=(i*83+t*(j==1?-6:5)+800+j*26)%498-74;
     at(x,472+58*j,.86,0,()=>{box(-34,-8,67,18,'#49464d');box(-23,-24,38,16,'#59535d');for(let x of [-21,20])oval(x,10,7,7,'#24212a')});
   }
 }
 function closet(t){
   bg('#f4fcc3');box(-2,376,370,270,'#d7cb94');
   path('M-3 196L42 189L109 199L109 408L42 454L-3 443Z','#77543f');
   if(t>=3)path('M39 190L86 197L86 421L39 455Z','#332421');
   for(let i=0;i<4;i++){
     let q=t-5-i;if(q<0)continue;
     let p=Math.min(q/4,1);
     at(91+178*p+12*i,304+116*p-161*Math.sin(p*3.1)-i*9,.86,i+p*4,()=>{
       path('M-45 -8L-19 -30Q0 -17 18 -30L44 -8L33 6L19 -3L20 30L-21 30L-20 -3L-32 6Z',[brown,'#a35292','#ecbb68','#9e4743'][i]);
     });
   }
   if(t>=2&&t<10)sprite(10,t==2?280:96,441,176,t%2?.1:-.09);
   if(t>=10&&t<14)sprite(11,184,449,220-(t-10)*8);
   if(t>=14)sprite(5,184,449,202+(t%4<2?3:0));
   if(t>=3)path('M39 188L26 159L26 483L40 454Z','#79533d');
   else path('M42 190L42 454',null);
 }
 function cafe(t){
   bg('#b99b8e');box(-3,-2,368,211,'#866e58');box(-3,428,370,218,'#b8ab80');
   box(154,162,210,70,'#a27b4f');
   for(let x=180;x<293;x+=30){path('M'+x+' 232v16');at(x,248,1,0,()=>path('M-6 12 Q0 -15 6 12Z','#f8eabd'))}
   box(288,305,23,54,'#fcfaf3');oval(298,290,16,16,'#ffc397');
   path('M293 285v3 M301 285v3 M293 296q4 -5 7 0 M285 309l18 5v-6l-18 6Z',ink,2.1);
   box(183,323,52,32,'#77747a');box(183,323,52,8,'#525054');box(192,331,8,6,ink);
   box(105,355,262,73,'#89734b');path('M302 438L309 371H337L344 438M305 410H340M309 376H337',null,2);
   if(t<6){at(199,348,1,0,()=>path('M-12 -7H11Q10 7 2 7H-4Q-11 5 -12 -7Z','#ffdf81'));walk(t,-24+t*30,459,190)}
   else if(t<8||t>=27)sprite(3,152,459,190);
   else sprite(4,153,459,219,t%4<2?.01:-.028);
 }
 function walk(t,x,y,h){
   sprite([0,1,2,1][t%4],x,y,h+(t%2?4:0));
 }
 function street(t){
   bg(gradient('#f6c784','#f2977b',253));
   box(-3,248,370,405,'#cbaea0');
   at(152-9*t,248,1,0,()=>{
     path('M-8 0Q5 -60 -16 -114L1 -78L6 -121L8 -88L40 -111L6 -68L3 0Z',brown);
     path('M-35 -137Q-41 -158 -24 -150Q-9 -184 12 -161Q48 -171 45 -139Q67 -136 50 -110Q64 -76 24 -94Q6 -80 -7 -97Q-35 -82 -33 -107Q-53 -115 -35 -137Z','#97593e');
   });
   for(let i=0;i<17;i++){
      let x=(i*103+620-19*t)%600-65;
      leaf(x,317+(i*69)%225,.63+i%4*.18,i*1.18,['#814f3c','#ae6448','#e6b960','#634733'][i%4]);
   }
   walk(t,90+t*15,382,178);
 }
 function close(id,t,y,h){
    const shift=(t%4<2?0:3);
    const waist=id===12?.552:id===13?.577:.506;
    const w=h*waist;
    at(180,y+shift,1,0,()=>path('M'+(-w/2)+' -14L'+(-w*.68)+' 199H-7L1 112L10 199H'+w*.64+'L'+w/2+' -14Z',blue,2));
    sprite(id,180,y+shift,h);
 }
 function sun(t){
    bg(gradient('#ffca70','#f48d5b',640));
    at(112,126,1,t*.043,()=>{
      oval(0,0,64,64,'#ffde00');
      for(let i=0;i<8;i++)at(0,0,1,i*Math.PI/4,()=>path('M0 76V105'));
    });
    close(t<3?13:12,t,550,310);
 }
 function coast(t,horizon=122,shore=380){
   bg('#b4d7f4');box(-2,horizon,365,530,'#add9da');
   for(let j=0;j<2;j++){
     let d='M-10 650';
     for(let x=-10;x<=370;x+=4)d+='L'+x+' '+(shore+11*Math.sin(x*.054+t*.35)+4*Math.sin(x*.118+t*.28)+15*j);
     path(d+'V650Z',j?'#f5d1ba':'#fefaff',1.3);
   }
 }
 function beach(t){
   coast(t);
   for(let i=0;i<6;i++)at(380-16*t+(i%3)*26,43+14*(i%3)+Math.floor(i/3)*36,.75,0,()=>path(t%2?'M-8 -3L0 2L8 -3L0 6Z':'M-9 2L0 0L8 3L0 4Z',ink));
   if(t<2)return;
   if(t<6){sprite(6,-103+t*52,163+t*31,169,-.53);return}
   if(t>=20){sprite(8,178,406,174);return}
   const jump=(t-6)%4;
   if(jump<2)sprite(7,178,409,144);
   else sprite(6,178,319,169);
 }
 function stone(x,y,h,pose=15){
   sprite(pose,x,y,h);
   if(pose===15)txt('افسردگی',x+4,y-h*.445,h*.061,ink);
   if(pose===16)at(x-h*.069,y-h*.367,1,-.28,()=>txt('افسردگی',0,0,h*.049,ink));
 }
 function shock(t){
    bg('#d9f6fc');
    for(let i=0;i<65;i++){
      let x=(i*111+t*19)%560-74, y=(i*51+660-16*t)%660-115;
      if(x+y>t*42+12&&t<12)continue;
      at(x,y,.49+(i%5)*.12,-.6,()=>{
        if(i%3==0){oval(0,0,9,7,'white');oval(0,0,19,2,'white')}
        else path('M-3 -2L0 -12L3 -2L12 0L2 2L0 10L-2 2L-10 0Z','white');
      });
    }
    close(t<3?13:t<12?12:t<17?13:14,t,562+(t>21?100:0),320);
    if(t>=19){let y=[9,89,187,309,392,608][t-19];sprite(17,183,y,540)}
 }
 function slam(t){
    coast(t,81,314);
    if(t<6)sprite(20,177,433,88,.13);
    if(t<6)stone(181,366,t<2?283:270);
    else if(t<10)stone(179,383,302,16);
    else{
      stone(185,385,262);
      path('M171 251L133 207L77 202',null,32,ink);
      path('M171 251L133 207L77 202',null,28,'#83868a');
      sprite(19,116-116*(t-10),221,72,.19);
    }
 }
 function fly(t){
   bg('#bffbf5');
   for(let i=0;i<20;i++)box((i*119+t*42)%470-70,148+(i*87)%345,23+15*(i%4),1.6,ink,0);
   sprite(19,181,345+5*Math.sin(t*2),72);
 }
 function room(t){
   const night=t>=11;
   bg(night?'#6278ae':'#a0dcb5');
   path('M-4 330L366 382V670H-4Z',night?'#515d7f':'#d6fcea');
   path('M29 468V430Q29 415 39 402L93 345V410Z',night?'#483023':'#97694a');
   path('M29 465H253L318 402V435L253 501H29Z',night?'#432e24':'#895441');
   path('M29 465H253L318 402H93Z',night?'#898989':'#fff');
   path('M253 465V501');
   path('M211 125L350 159M231 147L320 166V302L231 278Z','#845b40');
   path('M237 154L314 171V294L237 273Z','#bff8fc');
   const w=t<9?12:t===9?39:t===10?69:108;
   at(222,129,1,.21,()=>{
     path('M0 0H'+w+'L'+(w+29)+' 157L29 155Z',night?'#3b4361':'#c3a252');
     for(let k=5;k<w;k+=17)path('M'+k+' 5l25 139',null,1.3);
   });
   if(t<3){stone(93,420,256);sprite(19,384-t*78,264,48)}
   else if(t<6)stone(101,421,317,16);
   else{
     sprite(18,156,461,41);
     if(t<12){
        stone(144,420,250,17);
        path('M172 285L231 251L'+(219+w)+' 222',null,30,ink);
        path('M172 285L231 251L'+(219+w)+' 222',null,26,night?'#555960':'#777c7e');
     }else{
        at(205,449,1,.19,()=>{c.filter='brightness(60%)';sprite(17,0,0,t===12?246:224)});
     }
   }
 }
 function final(t){
   const s=1+t*.0032;
   at(166,318,s,0,()=>{
     c.translate(-166,-318);
     bg('#515d7f');
     path('M-10 -25H174V159L-10 337Z','#412c24',9);
     path('M-10 99L121 -32',null,8);
     path('M-10 315L174 129H415V516H-10Z','#898989',10);
     box(-20,480,425,190,'#432f26',8);
     sprite(18,626,464,239);
     const glow=c.createRadialGradient(171,337,12,171,337,149);
     glow.addColorStop(0,'rgba(182,251,255,'+(.15+Math.sin(t*.21)*.04)+')');glow.addColorStop(1,'#a8feff00');
     oval(171,337,149,149,glow,0);
   });
 }
 if(f<13)intro(f);
 else if(f<27)city(f-13);
 else if(f<51)closet(f-27);
 else if(f<80)cafe(f-51);
 else if(f<92)street(f-80);
 else if(f<104)sun(f-92);
 else if(f<127)beach(f-104);
 else if(f<152)shock(f-127);
 else if(f<165)slam(f-152);
 else if(f<171)fly(f-165);
 else if(f<199)room(f-171);
 else final(f-199);
 if(f<25)txt('حسم توی فصل پاییز',180,145,21,'#fff','#100e10');
 const caption=captions.findLast(([start])=>f>=start)[1];
 if(caption)txt(caption,180,492,19,'#fff','#151217a6');
}

