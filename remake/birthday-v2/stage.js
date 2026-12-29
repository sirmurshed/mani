import * as s1 from './s1.js';
import * as s2 from './s2.js';
import * as s3 from './s3.js';
import * as s4 from './s4.js';
import * as s5 from './s5.js';
import * as s6 from './s6.js';
import * as s7 from './s7.js';
import * as s8 from './s8.js';
const reels=[s1,s2,s3,s4,s5,s6,s7,s8];
export const frames=reels.reduce((a,b)=>a+b.frames,0);
export async function paint(ctx,f,subtitles=true){
 for(const reel of reels){if(f<reel.frames)return reel.paint(ctx,f,subtitles);f-=reel.frames}
 throw Error('Frame outside film')
}
