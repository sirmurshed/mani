from pathlib import Path
import cv2 as cv, numpy as np, json
cv.setNumThreads(3)
cv.setRNGSeed(12)
root=Path(__file__).resolve().parent
v=cv.VideoCapture(str(root.parent.parent/'ins/7463956_0.mp4'))
shots=[[0,'rain'],[2,'flash'],[7,'point'],[16,'wardrobe1'],[23,'raincoat'],[34,'umbrella'],[41,'sunny-wide'],[54,'sunny'],[73,'return1'],[78,'wardrobe2'],[86,'summer'],[98,'snow'],[103,'snow-wide'],[115,'shrug'],[161,'return2'],[164,'wardrobe3'],[173,'coat'],[182,'desert'],[199,'steam'],[211,'test'],[242,'withdraw'],[252,'idea'],[260,'return3'],[266,'decoy'],[275,'side'],[278,'jump'],[281,'roll'],[283,'walk'],[293,'gust'],[301,'cloud'],[304,'flash2'],[313,'flood'],[329,'end']]
spans=[0,7,16,34,41,54,78,98,103,115,164,182,199,211,242,266,275,281,301,302,303,307,314,329,345]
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
  if 36<=f<41 or 54<=f<76:
   measure('canopy',[160,235,720,699],(0,135,172),(10,255,255),1200)
   if not row['canopy']:measure('canopy',[160,235,720,699],(170,135,172),(179,255,255),1200)
  if 98<=f<103 or 115<=f<162 or 283<=f<314:
   measure('shorts',[90,550,600,910],(0,128,172),(12,255,255),400)
   if not row['shorts']:measure('shorts',[90,550,600,910],(168,128,172),(179,255,255),400)
  if 199<=f<275:
   measure('coat',[0,350,706,910],(36,49,60),(92,255,245),550)
   cold=np.where(img[290:355,:,0].mean(axis=0)>220)[0]
   row['front']=int(cold[0]) if cold.size else 720
   if 211<=f<242:
    hsv=cv.cvtColor(img[610:776,402:690],cv.COLOR_BGR2HSV)
    ys,xs=np.where(cv.inRange(hsv,(1,99,168),(18,255,255)))
    row['tip']=None if not len(xs) else [int(xs.max()+402),int(np.median(ys[xs>xs.max()-13])+610)]
  if 293<=f<302:
   measure('beard',[250,505,720,778],(0,0,85),(179,50,207),80)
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
(root/'config.json').write_text(json.dumps(dict(fps=12,total=345,shots=shots,palette=palette),indent=1))
(root/'tracks.json').write_text(json.dumps(track,indent=1))



