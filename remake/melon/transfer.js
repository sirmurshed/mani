// Apply a prop path and a head track to the vector cat. No frames from the reference in this scene.
import {begin,group,path,box,line,arm,solid,catFace,oval,loadFur} from './cat-rig.js';
import offer from './offer.json';
export const fps=offer.fps,frames=offer.poses.length;
export const ready=loadFur(new URL('../leaf-cat/reference.jpg',import.meta.url).href);
function melon(){
 path('M-112 0C-111 73 -62 107 4 107C81 106 111 69 112 -1Z','#578539',4);
 path('M-109 0C-109 29 110 35 110 -1C110 -35 -108 -32 -109 0Z','#e96969',4);
 path('M-104 9C-89 29 64 39 105 9',null,3,'#fff6d5');
 for(let [x,y] of [[-80,-4],[-51,7],[-28,-11],[6,9],[24,-6],[59,4],[79,-5]])oval(x,y,4,2.2);
}
export function pose(ctx,index){
 begin(ctx);
 const {frame,head,prop}=offer.poses[index];
 box(0,0,720,1280,'#fafafa');
 const hx=332+head[0]*114,hy=428+head[1]*114;
 const px=360+prop[0]*215,py=795+prop[1]*215,scale=prop[2],angle=prop[3]*Math.PI/180;
 const side=px<290?-1:px>452?1:0;
 const base=348+(hx-332)*.8,hip=967+head[1]*40;
 const reach=(sign)=>[px+scale*(sign*78*Math.cos(angle)-57*Math.sin(angle)),py+scale*(57*Math.cos(angle)+sign*78*Math.sin(angle))];
 const elbows=[];
 line('M'+(base-56)+' '+(hip-20)+' C'+(base-83)+' '+(hip+168)+' '+(base-234)+' '+(hip+117)+' '+(base-184)+' '+(hip-65),13);
 for(let s of [-1,1]){
    let foot=base+s*30;
    line('M'+(base+s*23)+' '+(hip-16)+' L'+foot+' 1137',19);
    group(()=>solid(s===1?'M-9 -15L9 -15L40 9L-9 2Z':'M9 -15L-9 -15L-40 9L9 2Z'),foot,1136,1,0);
    const [wx,wy]=reach(s);
    const elbow=[hx+s*144+(px-hx)*.32,Math.max(hy+203,wy+18)]; if(side===s){elbow[0]=wx+s*19;elbow[1]=wy+22}
    elbows.push(elbow);
    arm([[hx+s*47,hy+98],elbow,[wx,wy]],13);
 }
 solid('M'+(hx-47)+' '+(hy+6)+' L'+(base-91)+' '+hip+' L'+(base+89)+' '+(hip-2)+' L'+(hx+48)+' '+(hy+4)+'Z');
 group(()=>catFace([61,70,71,82].includes(frame)?'blink':side?'glance':'flat',side&&index%7<2?1:0,side*2.5),hx,hy,1.82,side*.09);
 group(melon,px,py,scale,angle);
 for(let s of [-1,1]){
    const [wx,wy]=reach(s);
    const [ex,ey]=elbows[s===1?1:0];
    line('M'+ex+' '+ey+'L'+wx+' '+wy+'l'+(-s*19)+' -6',13);
 }
}

