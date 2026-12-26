"""Pick the confidence wording and the 'taught object' rule from the test photos."""
import sys,json,numpy as np
W,test=sys.argv[1:3]; idx=json.load(open(test+"/index.json")); I=np.zeros((len(idx),768),np.float32)
for k in range(4): I[k::4]=np.load(f"{W}/p{k}.npy")
np.save(W+"/all.npy",I); L=[x["name"] for x in json.load(open(W+"/labels.json"))]; T=np.load(W+"/text.npy")
y=np.array([L.index(n) for _,n in idx]); C=I@T.T; r=(-C).argsort(1); ok=r[:,0]==y
print("n",len(y),"top1/3/5",[round(100*(r[:,:k]==y[:,None]).any(1).mean(),1) for k in(1,3,5)])
for sc in(60,80,112):
    P=np.exp(sc*(C-C.max(1,keepdims=True))); P/=P.sum(1,keepdims=True); p=P.max(1)
    print("scale",sc,[(lo,round(((p>=lo)&(p<hi)).mean(),2),round(float(ok[(p>=lo)&(p<hi)].mean()),2)) for lo,hi in((0,.2),(.2,.4),(.4,.6),(.6,.8),(.8,1.1))])
print("top cos pct",np.percentile(C.max(1),[1,5,25,50,75]))
# teach 3 photos of a class, then see how the rest score
rng=np.random.default_rng(0); pos=[];neg=[]
for c in np.unique(y):
    m=np.where(y==c)[0]
    if len(m)<8: continue
    m=rng.permutation(m); s=(I@I[m[:3]].T).max(1); pos+=list(s[m[3:]]); neg+=list(rng.choice(s[y!=c],200))
pos=np.array(pos);neg=np.array(neg)
for t in(.6,.65,.7,.75,.8,.85,.9): print("sim>",t,"same kind",round((pos>t).mean(),3),"other",round((neg>t).mean(),4))
