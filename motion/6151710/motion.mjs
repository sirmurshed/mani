import fs from 'node:fs';
import {fileURLToPath} from 'node:url';
process.chdir(fileURLToPath(new URL('.',import.meta.url)));
const rows=JSON.parse(fs.readFileSync('tracks.json','utf8'));
const round=v=>Math.round(v*10000)/10000;
const beats={
 'sofa': ['sofa',21,43,[26]],
 'left-right':['face',179,194,[181,183,189,190]],
 'right-left':['face',213,226,[218,219]],
 'recoil':['face',249,266,[251,253,257,258,261,262]],
 'reach':['face',266,276,[266,269,271]],
 'remote':['remote',271,276,[271,272]],
 'seated':['shirt',276,353,[285,290,328,330]]
};
const clips={};
for(const [id,[key,a,b,events]] of Object.entries(beats)){
 const [x0,y0,,,width]=rows[a][key];
 const frames=rows.slice(a,b).map(row=>{
   const f=row.frame,p=row[key];
   if(!p)return {f,position:null,confidence:'missing'};
   const manual=key==='face'&&(f===181||f===182);
   const [x,y]=manual?(f===181?[337,735]:[331,767]):p;
   const badMouth=f>=271;
   return {f,position:[round((x-x0)/width),round((y-y0)/width)],widthRatio:manual?null:round(p[4]/width),
     confidence:manual?'manual estimate':key==='face'?'medium, deforming region':'high for region',
     ...(key==='face'?{mouthHeight:badMouth?null:row.mouth?.[5]??null}:{})}
 });
 clips[id]={key,span:[a,b],origin:[x0,y0],unitPx:width,events,frames}
}
const result={source:'ins/6151710_0.mp4',fps:12,units:'centroid offset from first frame, divided by first region width. +x right, +y down. Mouth height in pixels. No skeletal joints inferred.',clips};
fs.writeFileSync('motion.json',JSON.stringify(result,null,2)+'\n');
