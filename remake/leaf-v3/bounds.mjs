import fs from 'node:fs';
for(let n of process.argv.slice(2)){
console.log(n);
for(let [,color,d] of fs.readFileSync('../frames/svg/'+n.padStart(3,'0')+'.svg','utf8').matchAll(/data-paint="(.*?)".*? d="(.*?)"/g)){
 let b=d.match(/M[^Z]+Z/g).map(path=>{
 let nums=path.match(/[\d.]+/g).map(Number),x=nums.filter((_,i)=>!(i%2)),y=nums.filter((_,i)=>i%2);
 return [Math.min(...x),Math.min(...y),Math.max(...x),Math.max(...y)].map(Math.round)
 }).filter(([x,y,a,b])=>(a-x)*(b-y)>600);
 if(b.length)console.log(color,b.map(c=>c.join(',')).join('  '))}}
