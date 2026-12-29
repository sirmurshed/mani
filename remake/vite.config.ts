import {defineConfig} from 'vite';
import plugin from '@revideo/vite-plugin';
const revideo = (plugin as any).default ?? plugin;
export default defineConfig({plugins:[
  {name:'normalize-editor-import',enforce:'pre',transform(code,id){
    // Revideo 0.11 embeds Windows paths in a JavaScript string.
    if(id.includes('virtual:editor'))return code.replaceAll('\\','/');
  }},
  revideo({project:'./src/project.ts'})
]});
