import {solid,group,line,arm,catFace} from '../sculpt-v2/cat-rig.js';
const {sin}=Math;
// Four drawings of the traveling step from First Leaf Cat.
export function walkingCat(f,palm,look){
 const stand=f>=14,t=f-14,k=f%4,pass=k%2,down=stand?0:pass?12:0;
 const cx=stand?349:350+(pass?2:0),cy=stand?446:433+down;
 // The passing foot clears the floor. The supporting paw travels with the ground.
 const foot=[
   [[294,740,271,749],[377,693,418,752]],
   [[372,676,370,751],[355,687,298,716]],
   [[378,689,418,752],[303,712,271,749]],
   [[355,687,298,716],[372,676,370,751]]
 ];
 const phase=stand?[[338,711,337,750],[361,710,362,749]]:foot[k];
 for(let j=0;j<2;j++){
   const [kx,ky,x,y]=phase[j];
   line('M'+(cx+(stand?(j?10:-10):(k===2?(j?-8:8):(j?8:-8))))+' '+(654+down*.4)+'L'+kx+' '+ky+'L'+x+' '+(y-4),7.5);
   group(()=>solid('M-4 -9L4 -10L16 0L-4 -1Z'),x,y,1,y<735?.96:0);
 }
 const tail=stand?sin(t*.38)*7:sin(.74*f)*7;
 line('M329 '+(649+down)+'C320 '+(721+down)+' 245 '+(722+tail)+' 258 '+(636+tail),5.9);
 group(()=>{
   const ax=stand?0:[-1,0,1,0][k];
   const hand=stand?[palm[0]-cx,palm[1]+5-cy]:[ax>0?-84:ax<0?86:45,166-Math.abs(ax)*22];
   if(stand){
     const [x,y]=hand;
     arm([[18,54],[x*.58+6,Math.min(143,y+23)],[x-10,y]],5.6);
     line('M'+(x-10)+' '+y+'Q'+x+' '+(y+5)+' '+(x+10)+' '+(y-3),5.5)
   }else arm([[19,59],[ax>0?-32:ax<0?54:36,105],hand],5.8);
   const h=stand?233:226-down*.37;
   solid('M-17 9L-24 30L-38 '+h+'L38 '+(h-1)+'L23 24L18 9Z');
   if(stand)arm([[-22,58],[-32,119],[-42,175]],5.5);
   else arm([[-19,55],[ax>0?34:ax<0?-51:-33,109],[ax>0?81:ax<0?-84:-43,169-Math.abs(ax)*23]],5.6);
   group(()=>catFace(stand&&[3,4].includes(t)?'blink':stand&&t<9?'up':'flat',stand&&t<10?1:0,3,0,stand?0:.45),0,0,.77,look);
 },cx,cy);
}
