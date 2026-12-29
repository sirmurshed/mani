"""Extract region motion from the supplied Impossible animation; all ROIs in source pixels."""
from pathlib import Path
import json, cv2 as cv, numpy as np
cv.setNumThreads(2)
out=Path(__file__).resolve().parent
cap=cv.VideoCapture(str(out.parents[1]/'ins/4955914_0.mp4'))
timing=json.loads((out/'timeline.json').read_text())
activity=json.loads((out/'activity.json').read_text())
def save(name,x): (out/name).write_text(json.dumps(x,indent=1,ensure_ascii=False),encoding='utf8')
def region(rect,lo,hi,minarea=70,union=False):
 x,y,r,b=rect
 mask=cv.inRange(src[y:b,x:r],lo,hi)
 n,labels,stats,cent=cv.connectedComponentsWithStats(mask,8)
 ids=[k for k in range(1,n) if stats[k,4]>=minarea]
 if not ids:return None
 if union:yy,xx=np.where(np.isin(labels,ids))
 else:
  k=max(ids,key=lambda k:stats[k,4])
  yy,xx=np.where(labels==k)
 return [round(float(x+xx.mean()),1),round(float(y+yy.mean()),1),int(np.ptp(xx)+1),int(np.ptp(yy)+1),int(xx.size)]
rows=[];seq=[]
def point(v):return v[:2] if v else None
for i in range(287):
 ok,src=cap.read();assert ok
 d={'f':i,'beat':timing[i]['shot'],'delta':activity[i][0],'focus':activity[i][2]}
 def rgb(rect,col,t=16,minarea=90,union=False):
  a=list(bytes.fromhex(col))[::-1]
  return region(rect,tuple(max(0,k-t) for k in a),tuple(min(255,k+t) for k in a),minarea,union)
 if i<8:d['hand']=rgb([0,200,720,1280],'f7a185')
 if 10<=i<34:d['yellow']=rgb([0,290,720,940],'f7cb42',19,65,True)
 if 34<=i<64:d['rope']=rgb([0,0,720,940],'c4a471',16,75,True)
 if 64<=i<81:d['tomato']=rgb([0,0,720,1080],'f7604c',23,200,True)
 if 81<=i<89:d['glint']=rgb([0,0,720,920],'f8e8ed',23,40)
 if 98<=i<112 or 224<=i<271:d['car']=rgb([0,200,720,1200],'f87765',20,70,True)
 if 112<=i<136:
  d['face']=region([200,0,720,575],(72,116,222),(147,181,255),650)
  d['hammer']=region([200,0,720,575],(120,120,120),(201,201,201),290)
  d['hammerState']='visible' if d['hammer'] else ('offstage' if i<114 else 'occluded')
  if i==123:d['hammerState']='partial'
  high=i in (114,115,116,117,118,119,120,122,124,126)
  phase='empty' if i==112 else 'enter' if i==113 else 'raise' if high else 'hit' if i<128 else 'jump' if i<130 else 'land' if i==130 else 'stand'
  p={'f':i,'face':point(d['face']),'tool':point(d['hammer']),'visibility':d['hammerState'],'pose':phase}
  seq.append(p)
 if 139<=i<155:d['scarf']=rgb([0,220,720,960],'b95bb1',28,45,True)
 if 158<=i<168:d['green']=rgb([0,320,720,980],'59801f',19)
 if 168<=i<187:
  for label,x in [('left',0),('right',360)]:d[label]=rgb([x,375,x+360,950],'646392',16,45)
 if 187<=i<203:d['sleeve']=rgb([0,360,520,1040],'f8d663')
 if 203<=i<224:d['body']=rgb([0,235,415,720],'f6cd5a',22,45,True)
 rows.append(d)
assert len(seq)==24 and all(p['face'] for p in seq[1:])
assert [p['f'] for p in seq if p['tool'] is None]==[112,113,125,127]
save('tracks.json',rows)
origin=seq[2]['face']
for p in seq:
 for field in ['face','tool']:
  v=p[field]
  if v:p[field]=[round((q-z)/720,6) for q,z in zip(v,origin)]
save('sculpt.json',{'id':'sculpt','fps':12,'ref':'4955914','span':[112,136],'origin':origin,'unit':720,'turns':[121,123,125,127],'poses':seq})
print([(f['f'],f['pose'],f['visibility']) for f in seq])
for k in ['hand','yellow','rope','tomato','glint','car','face','hammer','scarf','green','left','right','sleeve','body']:
 valid=[v for v in rows if v.get(k)]
 print(k,len(valid),'missing',[v['f'] for v in rows if k in v and not v[k]],'first',valid[0][k] if valid else None)

