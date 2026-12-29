import fs from 'node:fs';
import {resolve,delimiter,join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {spawnSync,execFileSync} from 'node:child_process';
import {createRequire} from 'node:module';
import assert from 'node:assert/strict';
const root=fileURLToPath(new URL('.',import.meta.url));
process.chdir(root);
const file=p=>resolve(root,p),bin=file('runtime/win-x64');
const env=process.env, bundled=process.platform==='win32' && fs.existsSync(join(bin,'node.exe'));
if(bundled){
 env.PATH=[bin,join(bin,'python'),env.PATH].join(delimiter);
 delete env.FFMPEG_PATH;
 delete env.FFPROBE_PATH;
 env.CHROME=env.MANI_BROWSER||join(bin,'browser/chrome-headless-shell.exe');
 env.PUPPETEER_EXECUTABLE_PATH=env.CHROME;
}
env.DISABLE_TELEMETRY='true';
env.PYTHONDONTWRITEBYTECODE='1';
env.MANI_ROOT=root;
env.npm_config_update_notifier='false';
const node=bundled?join(bin,'node.exe'):process.execPath;
const python=bundled?join(bin,'python/python.exe'):(process.platform==='win32'?'python':'python3');
const read=p=>JSON.parse(fs.readFileSync(file(p),'utf8'));
const jobs=read('remake/package.json').scripts, film=read('birthday-final.json');
const run=(exe,args,dir='.')=>{
 const r=spawnSync(exe,args,{cwd:file(dir),stdio:'inherit',env});
 if(r.error)throw r.error;
 if(r.status!==0)process.exit(r.status||1)
};
const [task='check',...args]=process.argv.slice(2);
switch(task){
 case 'list':
  console.log('check | render 1-8 [--subs] | film [--subs] | python <path> | node <path> | run <job>');
  console.log(Object.keys(jobs).join(' '));break;
 case 'check':{
  console.log('Mani',root,bundled?'Windows x64 portable':'System runtime',process.version);
  const req=createRequire(file('remake/package.json'));
  for(const name of ['@revideo/renderer','@revideo/2d','@revideo/core','puppeteer','vite'])req.resolve(name);
  for(const p of ['.agents/skills/mani/SKILL.md','.agents/skills/mani/agents/openai.yaml','motion/library.json','frames/art/paper.png','remake/leaf-cat/reference.jpg','remake/sculpt-v2/cat-rig.js',film.master,film.voice,film.originalVoice,...film.scenes.flatMap(({folder})=>['clean.ts','project.ts','stage.js'].map(x=>'remake/'+folder+'/'+x))])assert(fs.statSync(p).size,p);
  const refs=fs.readdirSync('ins').filter(n=>n.endsWith('_0.mp4'));
  assert(refs.length>=12);
  for(const name of ['ffmpeg','ffprobe'])console.log(execFileSync(name,['-version'],{encoding:'utf8'}).split('\n')[0]);
  const [v,a]=JSON.parse(execFileSync('ffprobe',['-v','error','-show_entries','stream=nb_frames,duration,width,height','-of','json',film.master])).streams;
  assert.equal(+v.nb_frames,film.frames);assert.equal(v.width,film.width);assert.equal(v.height,film.height);assert(Math.abs(a.duration-v.duration)<.001);
  assert.equal(film.scenes.reduce((n,s)=>n+s.frames,0),film.frames);
  if(env.CHROME)assert(fs.existsSync(env.CHROME),'Browser missing');
  if(bundled)run(python,['-c','import cv2,numpy; print("OpenCV",cv2.__version__,"NumPy",numpy.__version__)']);
  console.log('OK:',refs.length,'references,',film.frames,'frames,',v.duration,'seconds');break;
 }
 case 'film':case 'render':
  if(task==='render'&&!/^[1-8]$/.test(args[0]))throw Error('Use render 1 through render 8');
  run(node,['portable/render.mjs',task==='film'?'all':args[0],...(args.includes('--subs')?['--subs']:[])],'remake');break;
 case 'node':run(node,args);break;
 case 'python':run(python,args);break;
 case 'run':{
  const job=args[0];
  if(!Object.hasOwn(jobs,job))throw Error('Unknown job. Use list.');
  if(bundled)run(node,[join(bin,'node_modules/npm/bin/npm-cli.js'),'run',job],'remake');
  else if(process.platform==='win32')run('cmd.exe',['/d','/c','npm.cmd','run',job],'remake');
  else run('npm',['run',job],'remake');break;
 }
 default:throw Error('Use mani.cmd list');
}
