import fs from 'node:fs';
import {fileURLToPath} from 'node:url';
process.chdir(fileURLToPath(new URL('.',import.meta.url)));
const rows=JSON.parse(fs.readFileSync('tracks.json','utf8'));
const round=v=>Math.round(v*10000)/10000;
const beats={
 'open':['canopy',36,41,[36,37,39]],
 'tilt':['canopy',54,75,[60,64,66,73]],
 'shrug':['shorts',115,162,[126,133,144,150,159,161]],
 'test':['coat',211,244,[213,222,231,234,237,242]],
 'withdraw':['coat',244,262,[252,258,260]],
 'decoy':['coat',266,275,[266,267,268,270]],
 'walk':['shorts',283,303,[283,287,291,295,299]],
 'gust':['beard',293,302,[295,297,299,301]]
};
const clips={};
for(const [id,[key,a,b,events]] of Object.entries(beats)){
 const [x0,y0]=rows[a][key];
 const unit=rows[id==='decoy'?270:a][key][4];
 const frames=rows.slice(a,b).map(row=>{
   const f=row.frame,p=row[key];
   if(!p)return {f,position:null,confidence:'missing'};
   const [x,y,left,top,width,height]=p;
   const edge=left<=1||left+width>=719||top<=1||top+height>=1279;
   return {f,position:[round((x-x0)/unit),round((y-y0)/unit)],widthRatio:round(width/unit),
     confidence:edge?'clipped':'region',...(id==='test'?{frontX:round(row.front/720),tip:row.tip?.map((v,i)=>round((v-[x0,y0][i])/unit))??null}:{})}
 });
 clips[id]={key,span:[a,b],origin:[x0,y0],unitPx:unit,events,frames}
}
const result={source:'ins/7463956_0.mp4',fps:12,units:'Zero-based exclusive end. Position and tip relative to first centroid, divided by unitPx (first width, settled width for decoy). Positive right and down. Region motion includes changes in shape and clipping. frontX is snow boundary divided by canvas width, 1 means no snow. Events are absolute frames.',clips};
fs.writeFileSync('motion.json',JSON.stringify(result,null,2)+'\n');
