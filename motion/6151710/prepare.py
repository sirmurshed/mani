from pathlib import Path
import cv2 as cv, numpy as np, json
cv.setNumThreads(3)
cv.setRNGSeed(12)
root=Path(__file__).resolve().parent
v=cv.VideoCapture(str(root.parent.parent/'ins/6151710_0.mp4'))
shots=[[0,'doors'],[2,'fruit'],[12,'wide'],[21,'vacuum'],[26,'lift'],[43,'split'],[54,'tray'],[66,'snow'],[93,'sit'],[105,'clock'],[116,'wait'],[136,'open'],[140,'rush'],[144,'crowd'],[164,'kids'],[179,'turn'],[194,'guests'],[213,'turn2'],[226,'nuts'],[249,'turn3'],[266,'reach'],[271,'remote'],[276,'tv'],[299,'quiet'],[330,'resume'],[353,'end']]
spans=[0,12,21,43,66,93,105,116,136,144,164,179,194,213,226,249,276,353,369]
palette=[]
act=json.loads((root/'activity.json').read_text())
track=[]
for a,b in zip(spans,spans[1:]):
 samples=[]
 for f in range(a,b):
  ok,img=v.read()
  assert ok
  if (f-a)%max(1,(b-a)//7)==0:samples.append(img[::7,::7,::-1].copy())
  row=dict(frame=f,shot=[s for i,s in shots if i<=f][-1],delta=act[f][0],focus=act[f][2])
  def measure(tag,roi,lower,upper,minimum=125):
   x,y,r,d=roi
   part=img[y:d,x:r]
   mask=cv.inRange(cv.cvtColor(part,cv.COLOR_BGR2HSV),lower,upper)
   count,labels,stats,pts=cv.connectedComponentsWithStats(mask)
   seq=sorted(range(1,count),key=lambda j:-stats[j,4])
   row[tag]=None
   if seq and stats[seq[0],4]>=minimum:
    j=seq[0];u,w=pts[j];left,top,width,height,area=map(int,stats[j])
    row[tag]=[round(u+x,1),round(w+y,1),left+x,top+y,width,height,area]
  if 21<=f<43:measure('sofa',[282,88,720,840],(23,60,35),(85,255,190))
  if 179<=f<194 or 213<=f<226 or 249<=f<276:
   measure('face',[30,160,657,998],(3,53,185),(25,191,255))
   measure('mouth',[130,425,570,910],(0,0,20),(25,220,117),360)
  if 266<=f<276:measure('remote',[254,493,683,991],(0,0,40),(179,29,170),800)
  if 276<=f<353:measure('shirt',[275,356,460,590],(0,0,192),(179,34,255),300)
  track.append(row)
 X=np.vstack(samples).reshape(-1,3).astype(np.float32)
 _,idx,cent=cv.kmeans(X,34,None,(cv.TERM_CRITERIA_MAX_ITER|cv.TERM_CRITERIA_EPS,25,.32),1,cv.KMEANS_PP_CENTERS)
 hist=np.bincount(idx[:,0])
 colors=[]
 for k in np.argsort(-hist):
  c=cent[k].round().astype(int)
  if c.max()<33 or any(np.linalg.norm(c-t)<15 for t in colors):continue
  if hist[k]<24:continue
  colors.append(c)
 s=' '.join(bytes(c.astype(np.uint8)).hex() for c in colors)
 print(a,s[:85])
 palette.append([a,s])
(root/'config.json').write_text(json.dumps(dict(fps=12,total=369,shots=shots,palette=palette),indent=1))
(root/'tracks.json').write_text(json.dumps(track,indent=1))

