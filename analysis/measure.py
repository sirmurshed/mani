from pathlib import Path
import cv2 as cv, numpy as np, json
from concurrent.futures import ThreadPoolExecutor
out=Path(__file__).parent
def read(p):
    v=cv.VideoCapture(str(p)); fps=round(v.get(5)); n=int(v.get(7)); frames=[]; k=p.name[:7]
    while True:
        ok,im=v.read()
        if not ok:break
        frames.append(cv.resize(im,(144,256),interpolation=cv.INTER_AREA))
    v.release()
    diff=[0]+[round(float(np.mean(np.max(cv.absdiff(a,b),axis=2)>28)*100),2) for a,b in zip(frames,frames[1:])]
    changes=[i for i in range(1,n) if diff[i]>22 and diff[i]==max(diff[max(0,i-3):i+4])]
    holds=sum(x<0.7 for x in diff[1:]); print(k, n, holds,changes,flush=True)
    if k=='4449894': print([(i,d) for i,d in enumerate(diff) if d>5],flush=True)
    picks=np.linspace(0,n-1,24).round().astype(int)
    tiles=[]
    for i in picks:
        im=frames[i].copy()
        cv.rectangle(im,(0,0),(57,18),(22,18,18),-1)
        cv.putText(im,f'{i/fps:.2f}',(3,14),0,.46,(255,255,255),1,cv.LINE_AA)
        tiles.append(im)
    cv.imwrite(str(out/(k+'.jpg')),np.vstack([np.hstack(tiles[i:i+8]) for i in [0,8,16]]),[cv.IMWRITE_JPEG_QUALITY,90])
    return dict(id=k,fps=fps,n=n,changes=changes,holds=holds,delta=diff)
with ThreadPoolExecutor(3) as pool: data=list(pool.map(read, sorted((out.parent/'ins').glob('*.mp4'))))
(out/'stats.js').write_text('const clips='+json.dumps(data)+';')
