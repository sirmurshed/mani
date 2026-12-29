// Reusable vector cels, in the 720 x 1280 coordinate system of Autumn-282.
export const frames=136;
export const sources=[82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,130,132,146,149];
const ink='#09090c',skin='#140e0b',coat='#464f49',shirt='#45514b',peach='#f8c2ab',pants='#879bd8',mouth='#371d18';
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
 for(let [color,p,w] of cache.get(key)){
  const h=['#f7b783','#f8c2ab','#ffa782','#f9c2ad','#ffc4aa'].includes(color)?'#140e0b':color;
  path(p,h,w,h)
 }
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

export function bind(context,assets,sheet){c=context;art=assets;tex=sheet;}
export {walking,stop,clean,leaf,park,floor};
