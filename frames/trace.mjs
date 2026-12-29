// Frame geometry extractor. Decode the source only here. No source pixels are
// embedded in the SVGs. Colors are locked per sequence, including holds.
import {spawn} from 'node:child_process';
import fs from 'node:fs';
import {fileURLToPath} from 'node:url';
process.chdir(fileURLToPath(new URL('.',import.meta.url)));
const shots=JSON.parse(fs.readFileSync('rea/breakdown.json')).shots;
const W=720,H=1280,N=W*H, stride=W+1;
const palette=[
 [0,'a69cb6 6f697b f7b763 60503b 453531 f69763 fe7461 fbd888 ffb796 554e60'],
 [13,'403d48 979396 f6b587 5a565e 312e35 a59bb5 b67341 ffbd70 50464f'],
 [27,'f2fcc1 d8ce94 775640 342922 f87565 fdd37e ffa47f 45524b 879bd8 a4569e 9a4249 736949 92694e f7bc66'],
 [51,'846e57 b8aa80 bb9b90 9f7b50 88724b 464f49 879bd8 ffa77e f9c296 403c3d 818184 ffea92 5e563e'],
 [80,'cbac9f f7b783 94573e 603b2a e8bf69 464f49 879bd8 ffa782 393333 675647'],
 [92,'f9b36b 45514b 879ad9 ffda06 f8c2ab 371d18 242d28'],
 [104,'f6cfbb add6d9 b6d8f6 454e4a 879bd7 ffa77e 806f5f b59f93'],
 [127,'daf5fa 45514a 879bd8 faa57f 381e16 222b26 7e8287 b2b7bc'],
 [152,'f5d0bc add6d9 daf5fa 7e8287 b5b9be 45514a 889ad8 fda57e 471e1d'],
 [165,'befafa 45514a 899ada ffa780 441e16'],
 [171,'a3dfb9 d5f9e7 7d8387 b4b9bf 865b48 74594c 45514a 879adb ffa67e bbfaff b6a465'],
 [181,'89b4b4 a4c1bc 606569 92969b 644637 715847 414d4c 8698c8 f8ac91 b2d7d9 838155 cecccb'],
 [182,'6378ac 515d80 3f2d25 43475e 4b4e50 75787c 898989 3f5047 8799d8 f5ac8b 282a2d'],
 [199,'412e25 888889 44524e 515d80 242525 f9ac89 223739'],
 [266,'fafafa f14431 fbc493 f9d966 5d281c eb7927 fcfed7']
];
function colors(f){
 const [id,s]=palette.findLast(([k])=>f>=k);
 let list=['09090c',...s.split(' '),'fefefe'];
 if(f>=266)list.pop(); else list.push('fff2da');
 const RGB=list.map(h=>h.match(/../g).map(a=>parseInt(a,16)));
 const lut=new Uint8Array(32768);
 for(let i=0;i<32768;i++){
   const r=(i>>10)*8+4,g=(i>>5&31)*8+4,b=(i&31)*8+4;
   let best=1e7;
   for(let j=0;j<(f>=266?list.length:list.length-1);j++){
     let [x,y,z]=RGB[j];
     let dist=(r-x)**2+1.35*(g-y)**2+(b-z)**2;
     if(dist<best){best=dist;lut[i]=j}
   }
   if((id===13||id===80||id===92)&&r>=219&&g>=128&&b<174&&b>66&&g>b+(id===92?42:22))lut[i]=id===13?3:id===80?2:1;
 }
 return {id,list,lut,RGB};
}
const labels=new Uint8Array(N), ink=new Uint8Array(N), temp=new Uint8Array(N);
const light=new Uint8Array(N);
function segment(raw,paint,f){
 const {lut,list,id}=paint;
 for(let p=0,j=0;p<N;p++,j+=3){
   const r=raw[j],g=raw[j+1],b=raw[j+2];
   light[p]=(r*77+g*150+b*29)>>8;
   labels[p]=lut[((r>>3)<<10)|((g>>3)<<5)|(b>>3)];
 }
 // Ink extraction uses local contrast, so both a black line over a dark
 // sleeve and a delicate eyelash on a bright face survive.
 ink.fill(0);
 for(let p=0;p<N;p++){
   const v=light[p];
   if(v>122)continue;
   if(v<24){ink[p]=1;continue}
   if(p<2*W||p>=N-2*W||p%W<2||p%W>W-3){ink[p]=+(v<32);continue}
   const mn=Math.min(light[p-1],light[p+1],light[p-W],light[p+W],v);
   let g=Math.max(light[p-2],light[p+2],light[p-W*2],light[p+W*2]);
   if(v<36&&g>50||mn<30&&v<.48*g+4&&v<mn+71)ink[p]=1;
 }
 for(let p=0;p<N;p++)if(ink[p])labels[p]=0;
 // Remove tiny isolated quantization fragments with a neighborhood vote.
 for(let pass=0;pass<2;pass++){
    temp.set(labels);
    const count=new Uint8Array(list.length);
    for(let p=W+1;p<N-W-1;p++){
      let m=labels[p];
      if(labels[p-1]===m&&labels[p+1]===m&&labels[p-W]===m&&labels[p+W]===m)continue;
      count.fill(0);
      for(let dy=-W;dy<=W;dy+=W)for(let k=p+dy-1;k<=p+dy+1;k++)count[labels[k]]++;
      if(count[m]>=4||m===0&&count[0]>=2)continue;
      let top=m;
      for(let j=0;j<list.length;j++)if(count[j]>count[top])top=j;
      if(count[top]>=4||count[m]<=2)temp[p]=top;
    }
    labels.set(temp);
 }
 // Treat high-contrast type separately from the scenery. Only classify the
 // light strokes inside the caption, logo and title. Keep all original poses.
 const white=list.indexOf('fefefe');
 if(f<266){
   function type(x1,y1,x2,y2,t,col){
     for(let y=y1;y<y2;y++)for(let x=x1;x<x2;x++){
       const p=y*W+x,L=light[p];
       if(L<t)continue;
       let diff=0;
       for(let j=-3;j<=3;j+=3)for(let k=p+j*W-3;k<=p+j*W+3;k+=3)
           diff=Math.max(diff,L-light[k]);
       if(diff>=80&&Math.abs(raw[3*p]-raw[3*p+2])<58)labels[p]=col;
     }
   }
   if(f<27)type(141,258,563,326,126,white);
   if(f<149)type(151,939,565,1003,152,white);
   if(f>26)type(298,1029,421,1079,123,list.length-1);
 }
}
const step=[1,stride,-1,-stride], next=[1,W,-1,-W], dirs=[-W,1,W,-1];
const masks=new Uint8Array(N);
const fmt=x=>String(Math.round(x*10)/10);
// Smooth the half-pixel stair steps before adaptive curve fitting.
function curve(pts){
 let n=pts.length;
 if(n<7)return '';
 let a=[],area=0;
 for(let i=0;i<n;i++){
   const q=pts[i],l=pts[i?i-1:n-1],r=pts[(i+1)%n];
   let x=q%stride,y=Math.floor(q/stride);
   area+=x*Math.floor(r/stride)-y*(r%stride);
   let u=(l%stride+x*2+r%stride)/4,v=(Math.floor(l/stride)+2*y+Math.floor(r/stride))/4;
   a.push([u,v])
 }
 if(Math.abs(area)<7)return '';
 a.push(a[0]);
 const simplified=[a[0]];
 function split(i,j){
   const x=a[i][0],y=a[i][1],dx=a[j][0]-x,dy=a[j][1]-y;
   let best=.50*(dx*dx+dy*dy),mid=0;
   for(let k=i+1;k<j;k++){
     let q=dy*(a[k][0]-x)-dx*(a[k][1]-y);q*=q;
     if(q>best){best=q;mid=k}
   }
   if(mid){split(i,mid);split(mid,j)}
   else simplified.push(a[j])
 }
 const half=n>>1;split(0,half);split(half,n);
 const v=simplified;let line='M'+fmt(v[0][0])+' '+fmt(v[0][1]);
 for(let i=1;i<v.length-1;i++){
   let [x,y]=v[i], [u,z]=v[i+1], [xx,yy]=v[i-1];
   const k=Math.min(0.5,2.1/(Math.hypot(u-x,z-y)||1));
   const b=Math.min(0.5,2.1/(Math.hypot(x-xx,y-yy)||1));
   if(k!==.5||b!==.5)line+='L'+fmt(x+(xx-x)*b)+' '+fmt(y+(yy-y)*b);
   line+='Q'+fmt(x)+' '+fmt(y)+' '+fmt(x+(u-x)*k)+' '+fmt(y+(z-y)*k);
 }
 return line+'Z'
}
// Traverse directed sides of the connected color polygons. Holes share an
// even-odd path with their external contours, keeping lettering editable.
function trace(p,d){
 let start=p,sd=d,q=Math.floor(p/W)*stride+p%W+[0,1,stride+1,stride][d];
 const pts=[];
 do{
    pts.push(q);masks[p]&=~(1<<d);q+=step[d];if(q===pts[0])break;
    let turn=(d+1)&3;
    if(masks[p]&(1<<turn)){d=turn;continue}
    const m=p+next[d];
    if(masks[m]&(1<<d)){p=m;continue}
    const left=(d+3)&3;
    p=m+dirs[d];d=left;
    if(!(masks[p]&(1<<d)))break;
 }while(p!==start||d!==sd);
 return curve(pts)
}
function emit(f,paint){
 const {id,list}=paint;
 const paths=list.map(()=>[]),counts=new Int32Array(list.length);
 for(let p=0;p<N;p++){
    let v=labels[p],x=p%W;
    counts[v]++;
    masks[p]=+(p<W||labels[p-W]!==v)|((x===W-1||labels[p+1]!==v)<<1)|((p>=N-W||labels[p+W]!==v)<<2)|((!x||labels[p-1]!==v)<<3);
 }
 for(let p=0;p<N;p++){
    if(!masks[p])continue;
    for(let d=0;d<4;d++)if(masks[p]&(1<<d)){
      const shape=trace(p,d);if(shape)paths[labels[p]].push(shape)
    }
 }
 const rank=counts.map((_,i)=>i).sort((a,b)=>counts[b]-counts[a]);
 const main=rank[0],parts=[];
 const gradient=(id===13||id===80||id===92)?(id===13?3:id===80?2:1):0;
 let svg='<svg xmlns="http://www.w3.org/2000/svg" width="720" height="1280" viewBox="0 0 720 1280" stroke-linejoin="round" fill-rule="evenodd">\n';
 if(gradient)svg+='<defs><linearGradient id="warm" x1="0" x2="0" y1="0" y2="1"><stop stop-color="#f9ca84"/><stop offset="100%" stop-color="#f49b6a"/></linearGradient></defs>\n';
 function add(idx,d,base=false){
   let hex=list[idx],texture=0;
   if(gradient&&idx===gradient)texture=id===92?2:1;
   if((id===104||id===152)&&idx===2)texture=3;
   const fill=texture===1||texture===2?'url(#warm)':'#'+hex, sw=base?0:idx===0?.12:.72;
   parts.push([hex,d,sw,texture]);
   svg+='<path id="'+(base?'ground':idx===0?'ink':'paint-'+idx)+'" data-tile="'+texture+'" data-paint="'+hex+'" fill="'+fill+'" stroke="'+fill+'" stroke-width="'+sw+'" d="'+d+'"/>\n'
 }
 add(main,'M0 0H720V1280H0Z',true);
 for(let j of rank)if(j!==0&&j!==main&&paths[j].length)add(j,paths[j].join(''));
 if(main!==0&&paths[0].length)add(0,paths[0].join(''));
 const name=String(f).padStart(3,'0');
 fs.writeFileSync('svg/'+name+'.svg',svg+'</svg>');

 return {frame:f,shot:shots.find(s=>s.start_frame<=f&&s.end_frame>f).index,colors:parts.length,paths:paths.flat().length,sec:(f/12).toFixed(4)}
}
fs.mkdirSync('svg',{recursive:true});
const proc=spawn('ffmpeg',['-v','error','-i','../ins/4449894_0.mp4','-map','0:v','-pix_fmt','rgb24','-f','rawvideo','-'],{stdio:['ignore','pipe','inherit']});
let frame=Buffer.alloc(N*3),off=0,f=0,paint,table=[];
let only=process.argv.slice(2).map(Number);
for await(const chunk of proc.stdout){
 let i=0;
 while(i<chunk.length){
   const k=Math.min(frame.length-off,chunk.length-i);
   chunk.copy(frame,off,i,i+k);off+=k;i+=k;
   if(off!==frame.length)continue;
   if(!only.length||only.includes(f)){
     if(!paint||palette.some(([p])=>p>paint.id&&p<=f))paint=colors(f);
     segment(frame,paint,f);table.push(emit(f,paint));
     if(f%25===0||only.length)console.log(f,table.at(-1).paths)
   }
   off=0;f++;
 }
}
if(f!==282)throw Error('Incomplete decode '+f);
if(!only.length)fs.writeFileSync('timeline.json',JSON.stringify(table,null,1));

