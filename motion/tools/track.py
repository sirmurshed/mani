"""Project-specific masks. Inspect samples after any change of source or palette."""
import cv2 as cv, numpy as np, json,sys
from pathlib import Path
cv.setNumThreads(2)
root=Path(__file__).resolve().parents[2]
key='4926589'
out=root/'motion'/key
conf=json.loads((out/'config.json').read_text())
timeline=json.loads((out/'timeline.json').read_text())
activity=json.loads((out/'activity.json').read_text())
cap=cv.VideoCapture(str(root/'ins'/(key+'_0.mp4')))
def track(mask,minArea):
 n,lab,stats,cent=cv.connectedComponentsWithStats(mask,8)
 if n<2:return
 i=1+stats[1:,4].argmax()
 x,y,w,h,a=map(int,stats[i])
 if a<minArea:return
 yy,xx=np.where(lab[y:y+h,x:x+w]==i)
 M=np.cov(np.stack([xx,yy]))
 theta=np.arctan2(2*M[0,1],M[0,0]-M[1,1])/2
 return [round(float(t),1) for t in [cent[i,0],cent[i,1]+255,w,h,theta*180/np.pi]]
rows=[]
for i in range(conf['total']):
 ok,im=cap.read()
 assert ok
 im=im[255:1200]
 def mask(lo,hi):return cv.inRange(im,lo,hi)
 def color(hex,tol=16):
  a=np.array(list(bytes.fromhex(hex))[::-1])
  return mask(tuple(int(k) for k in a-tol),tuple(int(k) for k in a+tol))
 row=dict(f=i,beat=timeline[i]['shot'],delta=activity[i][0],focus=activity[i][2])
 if i<337 or 372<=i<382 or 386<=i<459:
  red=mask((56,63,178),(143,151,255)) if i<386 else mask((39,76,180),(113,148,255))
  row['melon']=track(red,200)
  row['hair']=track(color('818ba5',19) if i<386 else color('878c86',14),150)
 if 114<=i<337 or 372<=i<382:row['purple']=track(color('615777',12),180)
 if 337<=i<372:row['pink']=track(color('eea7c5',17),200)
 rows.append(row)
assert len(rows)==476
def write(name,obj):
 (out/name).write_text(json.dumps(obj,ensure_ascii=False,separators=(',',':')),encoding='utf8')
write('tracks.json',rows)
for i in range(49,84):
 print(i,rows[i]['melon'],rows[i]['hair'])
def delta(row,anchor):
 x,y,w,h,angle=row
 return [round((x-anchor[0])/anchor[2],4),round((y-anchor[1])/anchor[2],4),round(w/anchor[2],4),round(angle-anchor[4],2)]
# Keep one sample per exposure, including the static preparation.
seg=rows[50:83]
motion={'id':'offer','ref':key,'fps':13,'first':50,'end':83,'units':'translation and size in widths of the corresponding starting region, angle delta in degrees','poses':[]}
for r in seg:
 motion['poses'].append({'frame':r['f'],'prop':delta(r['melon'],seg[0]['melon']),'head':delta(r['hair'],seg[0]['hair'])})
write('offer.json',motion)
for k in ['melon','hair','purple','pink']:
 print(k, sum(1 for r in rows if r.get(k)))
