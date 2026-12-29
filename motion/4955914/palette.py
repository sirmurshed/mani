import cv2 as cv,numpy as np,json
from pathlib import Path
dir=Path(__file__).resolve().parent
cap=cv.VideoCapture(str(dir.parents[1]/'ins/4955914_0.mp4'))
cv.setNumThreads(2);cv.setRNGSeed(19)
shots=[[0,'title'],[1,'wrist'],[4,'snap'],[8,'pull-back'],[12,'fold'],[15,'palms'],[19,'clench'],[24,'flex'],[30,'spring'],[32,'exit'],[34,'needle'],[37,'thread'],[44,'pass'],[54,'loop'],[64,'tomato'],[73,'toss'],[79,'blade'],[81,'slashes'],[89,'fall'],[93,'board'],[98,'park'],[112,'stone'],[113,'enter'],[114,'windup'],[121,'strike'],[128,'reveal'],[130,'land'],[136,'tower'],[139,'slide'],[144,'pull'],[148,'settle'],[153,'fly'],[155,'lab'],[158,'scientist'],[168,'macro'],[176,'separate'],[187,'cook'],[191,'watch'],[203,'return'],[209,'break'],[219,'topple'],[224,'street'],[233,'reverse'],[248,'door'],[252,'driver'],[271,'card']]
cuts=[0,8,9,10,34,64,81,89,98,112,136,155,168,187,203,224,271,287]
pals=[]
for a,b in zip(cuts,cuts[1:]):
 rows=[]
 for i in range(a,b):
  ok,im=cap.read(); assert ok
  if i%2==0 or i==a:rows.append(im[i%5::8,(i*3)%7::8,::-1].copy().reshape(-1,3))
 rgb=np.concatenate(rows).astype(np.float32)
 if len(rgb)>90000:rgb=rgb[::2]
 _,idx,cent=cv.kmeans(rgb,27,None,(cv.TERM_CRITERIA_MAX_ITER|cv.TERM_CRITERIA_EPS,22,.24),1,cv.KMEANS_PP_CENTERS)
 hist=np.bincount(idx[:,0])
 cols=[np.array([8,6,9])]
 for k in np.argsort(-hist):
  v=cent[k].round().astype(int)
  if min(np.linalg.norm(v-u) for u in cols)<25:continue
  if hist[k]<len(rgb)*.005 and max(v)-min(v)<36 and max(v)<224:continue
  if hist[k]<len(rgb)*.0018 and max(v)-min(v)<84:continue
  cols.append(v)
 if max(c.min() for c in cols)<225:cols.append(np.array([249,249,246]))
 if a in (112,203):cols.extend([np.array([170,168,166]),np.array([121,184,233]),np.array([252,209,97])])
 if a==81:cols=[cols[0],np.array([248,232,237]),np.array([247,246,237])]
 pal=' '.join(bytes(c.astype(np.uint8)).hex() for c in cols[1:])
 pal+=' '+{34:'dfdfdf',98:'c5e5ec',112:'f7f5f1',136:'daedf7',155:'e5e5f3 aaaaaa',187:'dddddd b7b8bd',203:'f6f4ee',224:'c5e5ec'}.get(a,'')
 pal=pal.strip()
 print(a,pal)
 pals.append([a,pal])
(dir/'config.json').write_text(json.dumps(dict(fps=12,total=287,shots=shots,palette=pals),indent=1))


