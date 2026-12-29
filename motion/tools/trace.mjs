// Node/FFmpeg tracer for flat fill Mani cels. Takes a per-shot palette and source clock.
import {spawn,execFileSync} from 'node:child_process';
import fs from 'node:fs';
import {fileURLToPath} from 'node:url';
const key=process.argv[2]||'4926589';
process.chdir(fileURLToPath(new URL('../'+key+'/',import.meta.url)));
const source='../../ins/'+key+'_0.mp4';
const {shots,palette,fps,total}=JSON.parse(fs.readFileSync('config.json'));
const meta=JSON.parse(execFileSync('ffprobe',['-v','error','-select_streams','v:0','-show_streams','-of','json',source])).streams[0];
const W=meta.width,H=meta.height,N=W*H,stride=W+1;
if(W!==720||H!==1280||+meta.nb_frames!==total||meta.r_frame_rate!==fps+'/1')throw Error('Check dimensions or timing before tracing');
function colors(f){
 const [id,s]=palette.findLast(([p])=>p<=f);
 const list=['080609',...s.split(' ')];
 const RGB=list.map(v=>v.match(/../g).map(b=>parseInt(b,16)));
 const lut=new Uint8Array(32768);
 for(let i=0;i<lut.length;i++){
   const r=(i>>10)*8+4,g=(i>>5&31)*8+4,b=(i&31)*8+4;let best=1e9;
   for(let j=0;j<RGB.length;j++){
     const [x,y,z]=RGB[j],dist=(r-x)**2+1.25*(g-y)**2+(b-z)**2;
     if(dist<best){best=dist;lut[i]=j}
   }
 }
 return {id,lut,list};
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
   if(v<21){ink[p]=1;continue}
   if(p<2*W||p>=N-2*W||p%W<2||p%W>W-3){ink[p]=+(v<32);continue}
   const mn=Math.min(light[p-1],light[p+1],light[p-W],light[p+W],v);
   let g=Math.max(light[p-2],light[p+2],light[p-W*2],light[p+W*2]);
   if(v<36&&g>55||mn<30&&v<.48*g+4&&v<mn+71)ink[p]=1;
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
 const gradient=0;
 let svg='<svg xmlns="http://www.w3.org/2000/svg" width="720" height="1280" viewBox="0 0 720 1280" stroke-linejoin="round" fill-rule="evenodd">\n';
 function add(idx,d,base=false){
   let hex=list[idx],texture=0;
   if(gradient&&idx===gradient)texture=id===92?2:1;
   const fill=texture===1||texture===2?'url(#warm)':'#'+hex, sw=base?0:idx===0?.12:.72;
   parts.push([hex,d,sw,texture]);
   svg+='<path id="'+(base?'ground':idx===0?'ink':'paint-'+idx)+'" data-tile="'+texture+'" data-paint="'+hex+'" fill="'+fill+'" stroke="'+fill+'" stroke-width="'+sw+'" d="'+d+'"/>\n'
 }
 add(main,'M0 0H720V1280H0Z',true);
 for(let j of rank)if(j!==0&&j!==main&&paths[j].length)add(j,paths[j].join(''));
 if(main!==0&&paths[0].length)add(0,paths[0].join(''));
 const name=String(f).padStart(3,'0');
 fs.writeFileSync('svg/'+name+'.svg',svg+'</svg>');

 return {frame:f,shot:shots.findLast(([i])=>i<=f)[1],colors:parts.length,paths:paths.flat().length,sec:(f/fps).toFixed(4)}
}
fs.mkdirSync('svg',{recursive:true});
const proc=spawn('ffmpeg',['-v','error','-i',source,'-map','0:v','-pix_fmt','rgb24','-f','rawvideo','-'],{stdio:['ignore','pipe','inherit']});
let frame=Buffer.alloc(N*3),off=0,f=0,paint,table=[];
let only=process.argv.slice(3).map(Number);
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
if(f!==total)throw Error('Incomplete decode '+f);
if(!only.length)fs.writeFileSync('timeline.json',JSON.stringify(table,null,1));



