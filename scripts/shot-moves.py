# Every cut + how far the camera moves in each shot: python shot-moves.py VIDEO out.json (needs opencv-python-headless + numpy).
# zoom/px/py = % over the whole shot, path = total camera travel (<=3 = still camera), mot = picture change per frame. Ignore "shots" under 0.3 s.
# shortcut: the picture is not cropped, crop black bars / app buttons away first with ffmpeg.
import cv2,numpy as np,sys,json
v=sys.argv[1]; cap=cv2.VideoCapture(v); fps=cap.get(5); F=[]
step=max(1,round(fps/15))
i=0
while True:
    ok,f=cap.read()
    if not ok: break
    if i%step==0:
        h,w=f.shape[:2]; F.append(cv2.resize(f,(250,int(h*250/w)),interpolation=cv2.INTER_AREA))
    i+=1
fps/=step; n=len(F)
H=[cv2.calcHist([cv2.cvtColor(f,cv2.COLOR_BGR2HSV)],[0,1,2],None,[12,6,6],[0,180,0,256,0,256]).ravel()/f[:,:,0].size for f in F]
G=[cv2.cvtColor(f,cv2.COLOR_BGR2GRAY) for f in F]
hd=np.array([0]+[np.abs(H[k]-H[k-1]).sum()/2 for k in range(1,n)])
sm=[cv2.resize(g,(32,28)).astype(float) for g in G]
pd=np.array([0]+[1-np.corrcoef(sm[k].ravel(),sm[k-1].ravel())[0,1] for k in range(1,n)])
# registration error: a cut is a change that camera motion cannot explain
def reg(a,b):
    p=cv2.goodFeaturesToTrack(a,200,.01,6)
    if p is None: return None,0
    q,st,_=cv2.calcOpticalFlowPyrLK(a,b,p,None,winSize=(21,21))
    g=st.ravel()==1
    if g.sum()<8: return None,0
    M,inl=cv2.estimateAffinePartial2D(p[g],q[g],ransacReprojThreshold=2)
    return M,(0 if inl is None else inl.sum()/len(p))
cuts=[0]
for k in range(1,n):
    if hd[k]>.18 or pd[k]>.12:
        M,r=reg(G[k-1],G[k])
        if r<.35 and k-cuts[-1]>=4: cuts.append(k)
cuts.append(n)
out=[]
for a,b in zip(cuts,cuts[1:]):
    s=1.;tx=ty=0.;R=0.;path=0
    for k in range(a+2,b):
        M,r=reg(G[k-1],G[k])
        if M is None or r<.3: continue
        ds=np.hypot(M[0,0],M[1,0]); hh,ww=G[k].shape; c=np.array([ww/2,hh/2,1]); d=M@c-c[:2]
        s*=ds; tx+=d[0]; ty+=d[1]; R+=np.degrees(np.arctan2(M[1,0],M[0,0])); path+=abs(np.log(ds))*100+np.hypot(*d)/ww*100
    mot=float(np.mean([cv2.absdiff(G[k],G[k-1]).mean() for k in range(a+1,b)] or [0]))
    out.append(dict(t=round(a/fps,2),d=round((b-a)/fps,2),zoom=round((s-1)*100),px=round(tx/G[0].shape[1]*100),py=round(ty/G[0].shape[0]*100),rot=round(R),path=round(path),mot=round(mot,1)))
json.dump(out,open(sys.argv[2],'w'))
print(v,'n',len(out))
