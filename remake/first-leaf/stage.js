export const frames=112;
// ImageGen sprite rectangles, registered to the feet for full-body drawings.
const hero=[[111,20,232,385],[530,20,172,390],[905,20,250,388],
 [147,430,132,397],[541,430,224,398],[940,430,224,398],
 [42,852,349,395],[478,846,290,401],[923,945,216,304]];
const props=[[71,49,457,584],[621,129,600,443],[17,797,645,403],
 [700,743,222,221],[961,746,234,222],[701,991,218,198],[965,975,234,227]];
const face=[[105,61,481,579],[631,80,608,521],[108,734,404,479],[734,733,407,481]];
const {PI,sin,cos,min,max}=Math;
const clamp=t=>max(0,min(1,t));
const noise=n=>{const x=sin(n*78.233+12.9898)*43758.5453;return x-Math.floor(x)};
export function paint(c,art,f){
 c.save();c.lineCap='round';c.lineJoin='round';c.imageSmoothingQuality='high';
 function local(x,y,r,draw){c.save();c.translate(x,y);c.rotate(r);draw();c.restore()}
 function frame(img,rect,x,y,w,a=0,ox=.5,oy=.5){
   const [u,v,b,h]=rect;
   local(x,y,a,()=>c.drawImage(art[img],u,v,b,h,-w*ox,-w*h/b*oy,w,w*h/b));
 }
 function line(x,y,x1,y1,w=4,col='#221b1d'){
   c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.moveTo(x,y);c.lineTo(x1,y1);c.stroke();
 }
 function rays(x,y,d,n,len,col='#312321',a0=-PI/2,step=.32){
   for(let j=0;j<n;j++){
     let a=a0+step*(j-(n-1)/2),r=d+len*(j%2?.64:1);
     line(x+d*cos(a),y+d*sin(a),x+r*cos(a),y+r*sin(a),4,col)
   }
 }
 function shadow(x,y,w,h){
   c.fillStyle='#65372427';c.beginPath();c.ellipse(x,y,w,h,0,0,2*PI);c.fill();
 }
 function leaf(id,x,y,w,rot=0){frame(1,props[3+id],x,y,w,rot)}
 function caption(t,y=1062){
   c.save();c.textAlign='center';c.textBaseline='middle';c.direction='rtl';
   c.font='bold 39px Tahoma,Arial,sans-serif';
   const w=Math.ceil(c.measureText(t).width);
   c.fillStyle='rgba(25,18,16,.78)';c.fillRect(360-w/2-19,y-38,w+38,77);
   c.fillStyle='#fff9ec';c.fillText(t,360,y-2);c.restore();
 }
 function sky(mode=0){
   c.drawImage(art[3],mode?634:6,8,610,609,-36,-36,800,mode?1380:850);
 }
 function actor(id,x,y,h,rot=0){
   // Track a fixed root between the shoes, even in asymmetric arm poses.
   let rect=hero[id];
   frame(0,rect,x,y,h*rect[2]/rect[3],rot,[.5,.57,.5,.5,.34,.34,.5,.5,.5][id],.981);
 }
 function park(){
   sky();
   c.fillStyle='#d2ad97';c.fillRect(-40,784,800,570);
   line(-40,784,760,784,3);
   // Original cycle and return to the same camera mark.
   frame(1,props[0],477,787,555,0,.5,1);
   const shiver=(f>=54&&f<=62)?[0,-6,7,-10,12,-16,16,-14,8][f-54]:0;
   if(f<63){
     frame(1,props[1],438+shiver,318+(f<30?3*sin(f*.27):0),772,shiver*.002);
     if(f>=56){
       rays(138,241,51,3,36,'#50251a',-2.55,.37);
       rays(575,493,58,3,39,'#50251a',1.22,.37);
     }
   }
   for(const [x,y,w,j] of [[37,1142,78,3],[61,838,45,2],[598,983,76,1],[671,1178,65,2],[438,1122,59,3],[201,999,44,1],[515,858,53,3],[298,1211,60,0],[646,826,53,2]]){
      const shake=f>=67?clamp(1-(f-67)/9):0;
      leaf(j,x+shake*10,y-shake*36*Math.abs(sin((f-66)*.6)),w,x*.12+shake*.75);
   }
 }
 function approach(){
   park();
   const x=min(295,4+f*22.4), cycle=[0,0,1,1,2,2,1,1],id=f<13?cycle[f%8]:f<20?3:f<26?4:5;
   shadow(x,929,97,14);
   actor(id,x,930,id===1?379:370);
   // A slow leaf spirals down and settles on the outstretched fingers.
   if(f>=9){
      const u=clamp((f-9)/17);
      const xx=389+6*u+77*sin(u*PI*2)*(1-u*.48);
      const yy=468+180*u+10*sin(3*PI*u);
      leaf(1,xx,yy,58,1.08+sin(PI*u*3)*.84);
      if(f>=26&&f<30)rays(395,645,43+(f-26)*6,3,22,'#fffada',-1.34,.73);
   }
 }
 function joy(){
   sky(1);
   if(f<43){
      const t=f-31;
      frame(2,face[0],355,909,700,0,.5,.46);
      leaf(1,579,759,153,1.08);
      if(t<9){
        rays(579,754,109+t*2,5,50-t*3,'#fffbea',-1.42,.58);
      }
   }else{
      const k=f-43;
      const w=k<2?751:729;
      frame(2,face[1],360,950,w,0,.5,.42);
      leaf(1,588+28*k,706-80*k+4*k*k,154-k*6,1.2+.65*k);
      for(let j=0;j<10;j++){
        const a=-PI+.31*j;let d=340+(j%3)*55+(k%4<2?0:14);
        line(360+d*cos(a),840+d*sin(a),360+(d+45)*cos(a),788+(d+45)*sin(a),5,'#fffbed');
      }
   }
 }
 function shower(){
   // Every leaf has its own release, spin, flight time and bounce.
   for(let i=0;i<136;i++){
      const start=61+Math.floor(noise(i+42)*5);
      const age=f-start;
      if(age<0)continue;
      const span=5+Math.floor(4*noise(i+337));
      const t=clamp(age/span);
      const dy=age-span;
      const x0=119+noise(i+128)*602;
      const x1=350+(noise(i+18)-.5)*811;
      const y0=95+noise(i+802)*354;
      const y1=753+noise(i+301)*194;
      const x=x0+(x1-x0)*t+35*sin(t*PI*2+i)+min(6,max(0,dy))*(x1-350)*.021;
      const y=y0+(y1-y0)*t*t-(dy>0?max(0,1-dy/5)*Math.abs(sin(dy*1.04))*90:0);
      if(dy>=3&&x>71&&x<613)continue;
      leaf(i%4,x,y,53+noise(i+53)*76,i+(.38+noise(i+844)*.66)*min(age,span+4));
   }
 }
 function pile(){
   const w=f===67?386:f===68?580:f===69?692:656;
   const lift=f===69?19:f===71?5:0;
   shadow(344,943,294,34);
   frame(1,props[2],344,962-lift,w,0,.5,1);
   if(f>=77){
     let up=[0,24,71,125,155,162,149,150][min(7,f-77)];
     // The head is occluded by an independent foreground lip of foliage.
     c.save();c.beginPath();c.rect(170,380,320,323);c.clip();frame(2,face[2],333,786-up,158);c.restore();
     for(const [x,y,j] of [[250,738,1],[336,761,2],[402,737,0]])leaf(j,x,y,140,x*.11);
     if(f<84){
       let t=f-77;
       leaf(1,322-27*t,650-46*t+7*t*t,78,t*.72);
       leaf(3,350+33*t,647-51*t+8*t*t,70,-t*.86);
     }
   }
 }
 function collapse(){
   let bump=[0,-16,11,-7,4,-2,0][min(6,max(0,f-66))];
   local(bump*.41,bump,0,()=>{
     park();
     if(f<69){
       shadow(295,932,114,17);
       if(f<59)actor(6,295,930,375);
       else if(f<64)actor(7,295,930,385);
       else actor(8,295,930,276);
       if(f===59||f===60)rays(293,574,85,5,43,'#fffada',-PI/2,.56);
     }
     if(f>=61)shower();
     if(f>=67)pile();
   })
 }
 function finalClose(){
    sky();
    const t=f-88,s=t===13?17:t===14?-6:0;
    frame(1,props[2],367,1435,1485,0,.5,1);
    frame(2,face[t>=13?3:2],360,620+s,455);
    for(let i=0;i<4;i++)leaf([2,1,2,0][i],43+210*i,917+(i%2)*30,282,3.8+i*1.5);
    for(let i=0;i<5;i++)leaf([0,2,1,3,2][i],10+174*i,1119+(i%2)*32,261,i*.83);
    if(t<13){
       const u=t/13;
       leaf(0,445-85*u+104*sin(u*PI*2)*(1-u),-159+744*u*u,160+204*u,1.52-2.1*u+.6*sin(2*PI*u))
    }
    if(t===13||t===14){
      rays(360,618,241,4,43,'#fffced',-1.6,.65);rays(360,618,241,4,43,'#fffced',1.6,.65);
    }
 }
 if(f<31)approach();else if(f<54)joy();else if(f<88)collapse();else finalClose();
 c.globalAlpha=.16;c.globalCompositeOperation='multiply';
 c.drawImage(art[3],636,636,602,602,0,0,720,1280);c.globalAlpha=1;c.globalCompositeOperation='source-over';
 if(f>=32&&f<44)caption('کاش یه کم دیگه هم',230);
 if(f>=44&&f<54)caption('بریزه…',230);
 if(f>=88&&f<101)caption('گفتم یه کم!',1080);
 c.restore();
}

