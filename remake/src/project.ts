import {makeProject} from '@revideo/core';
import story from './story';
export default makeProject({name:'Autumn',scenes:[story],settings:{
 shared:{range:[0,Math.floor(265*30/12)/30],size:{x:720,y:1280}},
 rendering:{fps:12,exporter:{name:'@revideo/core/ffmpeg',options:{format:'mp4'}}},
 preview:{fps:12}
}});



