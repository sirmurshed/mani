import cv2 as cv,numpy as np,sys,json
from pathlib import Path
cv.setNumThreads(2)
root=Path(__file__).resolve().parents[2]
id=sys.argv[1]
out=root/'motion'/id
out.mkdir(exist_ok=True)
cap=cv.VideoCapture(str(root/'ins'/(id+'_0.mp4')))
data=[]; last=None; samples=[]
while True:
 ok,im=cap.read()
 if not ok:break
 i=len(data); sm=cv.resize(im,(180,320),interpolation=cv.INTER_AREA)
 diff=cv.absdiff(sm,last) if last is not None else np.zeros_like(sm)
 # Ignore header and the caption line in the movement estimate.
 delta=cv.cvtColor(diff,cv.COLOR_BGR2GRAY)[64:239]
 y,x=np.where(delta>26)
 data.append([round(float(delta.mean()),3),len(x), [round(float(x.mean()*4+2),1),round(float(y.mean()*4+258),1)] if len(x)>12 else None])
 if i%4==0:samples.append(im[::9,::9,::-1].copy())
 last=sm
print('frames',len(data),'fps',cap.get(5))
print('largest changes',sorted(sorted([(i,d[0]) for i,d in enumerate(data)],key=lambda v:-v[1])[:46]))
(out/'activity.json').write_text(json.dumps(data))
def palette(rows):
 rgb=np.stack(rows).reshape(-1,3).astype(np.float32)
 cv.setRNGSeed(1)
 _,idx,cent=cv.kmeans(rgb,29,None,(cv.TERM_CRITERIA_MAX_ITER|cv.TERM_CRITERIA_EPS,25,.24),1,cv.KMEANS_PP_CENTERS)
 hist=np.bincount(idx[:,0])
 colors=[bytes(cent[k].round().astype(np.uint8)).hex() for k in np.argsort(-hist)]
 print(' '.join(colors))
if id=='4926589':
 for rows in [samples[:6],samples[6:85],samples[85:96],samples[98:115],samples[116:]]:palette(rows)
