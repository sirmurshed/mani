import numpy as np,subprocess as sp, json, wave
from pathlib import Path
folder=Path(__file__).resolve().parent/'audio'
src=folder/'Untitled Session 17.mp3'
cuts=[[6.64,7.15],[8.29,8.39],[10.4,11.52],[13.31,14.06],[17.95,18.64],[20.12,20.65],[21.98,23.36],[26.85,27.56],[30.71,32.24],[34.76,36.64],[39.9,41.4],[43.04,43.46],[46.65,47.23],[49.58,50.06],[52.5,52.8],[54.55,55.55],[57.28,58.05],[59.9,61.78],[65.39,66.11],[67.36,68.36],[70.27,70.88]]
R=48000
buf=sp.check_output(['ffmpeg','-v','error','-i',str(src),'-ac','2','-ar',str(R),'-f','f32le','-'])
x=np.frombuffer(buf,np.float32).reshape(-1,2)
def db(x):return round(float(20*np.log10(1e-10+(x**2).mean()**.5)),1)
out=[];prev=0;edl=[];gap=0
for a,b in cuts:
 i,j=round(a*R),round(b*R)
 w=round(R*.004)
 # Crossfade symmetric handles so the cuts keep the exact sample budget.
 out.append(x[prev:i-w])
 t=np.arange(2*w)[:,None]/(2*w)
 out.append((1-t)*x[i-w:i+w]+t*x[j-w:j+w])
 edl.append(dict(start=a,end=b,at=round(a-gap,3),rms=db(x[i:j]),left=db(x[i-600:i+600]),right=db(x[j-600:j+600])))
 gap+=b-a
 prev=j+w
out.append(x[prev:])
y=np.concatenate(out)
assert len(y)==len(x)-round(gap*R)
# Attenuate isolated recording clicks only in the pauses of the trimmed timeline.
quiet=[(11.315,11.73),(15.33,15.675),(24.92,25.255),(41.65,42.51),(43.62,44.015),(45.51,45.875),(49.13,49.57),(50.24,50.79)]
for a,b in quiet:
 i,j=round(a*R),round(b*R)
 ramp=round(.021*R)
 gain=np.interp(np.arange(j-i),[0,ramp,j-i-ramp,j-i-1],[1,.048,.048,1])
 y[i:j]*=gain[:,None]
with wave.open(str(folder/'voice.wav'),'wb') as wav:
 wav.setparams((2,2,R,0,'NONE',''))
 wav.writeframes(np.rint(y.clip(-1,1)*32767).astype('<i2').tobytes())
report=dict(original=src.name,sourceSec=len(x)/R,editedSec=len(y)/R,removedSec=round(gap,3),fps=12,edits=edl,quietRanges=quiet)
(folder/'cuts.json').write_text(json.dumps(report,indent=2))
print(len(y)/R,'seconds', 'loudest edit points',sorted(edl,key=lambda e:-max(e['left'],e['right']))[:4])
sp.run(['ffmpeg','-v','error','-y','-i',str(folder/'voice.wav'),'-b:a','192k',str(folder/'Birthday-voice.mp3')],check=True)
