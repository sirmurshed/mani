import cv2 as cv,numpy as np,json
from pathlib import Path
p=Path(__file__).parent
vid=cv.VideoCapture(str(p.parent.parent/'ins/7463956_0.mp4'))
prev=None
rows=[]
for f in range(345):
 ok,im=vid.read()
 if f<17 or 41<=f<54 or 103<=f<115 or 182<=f<199 or 262<=f<278 or f>314:continue
 hsv=cv.cvtColor(im,cv.COLOR_BGR2HSV)
 def objects(l,h,area):
  mask=cv.inRange(hsv,l,h)
  mask[:275]=0;mask[922:]=0
  n,lab,stat,pts=cv.connectedComponentsWithStats(mask)
  ans=[]
  for j in np.argsort(-stat[1:,4])[:6]+1:
   x,y,w,h,a=map(int,stat[j])
   if a<area or a>26500:continue
   ans.append([x,y,w,h])
  return ans
 skin=objects((4,65,191),(14,160,255),120)
 yellow=objects((18,118,180),(33,240,255),105)
 rows.append([f,skin,yellow])
 key=[list(np.array(b)//6) for b in skin[:1]+yellow[:1]]
 if key!=prev:print(f,skin[:3],yellow[:2])
 prev=key
(p/'landmarks.json').write_text(json.dumps(rows))
