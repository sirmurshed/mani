"""Compare visible garment area in corresponding frames. Masks do not measure motion of the face."""
from pathlib import Path
import cv2 as cv
import numpy as np
import json
p=Path(__file__).parent
root=p.parent.parent
cv.setNumThreads(2)
videos=[cv.VideoCapture(str(root/v)) for v in ['ins/7463956_0.mp4','remake/output/Weather-Cat.mp4','remake/output/Weather-Cat-v2.mp4']]
def mask(im,tag):
 hsv=cv.cvtColor(im[535:910,55:655],cv.COLOR_BGR2HSV)
 if tag=='raincoat':return cv.inRange(hsv,(111,69,150),(130,182,255))>0
 if tag=='shirt':return cv.inRange(hsv,(0,0,226),(179,32,255))>0
 if tag=='coat':return cv.inRange(hsv,(36,49,60),(92,255,245))>0
 return (cv.inRange(hsv,(0,128,172),(12,255,255))|cv.inRange(hsv,(168,128,172),(179,255,255)))>0
ranges={'raincoat':[[36,41],[54,76]],'shirt':[[115,162]],'coat':[[199,262]],'shorts':[[283,314]]}
data={}
for f in range(345):
 frames=[v.read()[1] for v in videos]
 assert all(i is not None for i in frames)
 for key,r in ranges.items():
  if any(a<=f<b for a,b in r):
   src,*tests=[mask(i,key) for i in frames]
   data.setdefault(key,[]).append([f,*[round(float((src&t).sum()/max(1,(src|t).sum())),5) for t in tests]])
report={'metric':'mean intersection over union of garment color masks vs original MP4, 720x1280. Automatic color selection can include small areas of snow or similar colors. Not an overall likeness score.','ranges':ranges,'columns':['frame','v1','v2'],'means':{k:np.round(np.mean(v,axis=0)[1:],4).tolist() for k,v in data.items()},'measurements':data}
print(report['means'])
(p/'qa/v2/pose-checks.json').write_text(json.dumps(report,indent=2))
