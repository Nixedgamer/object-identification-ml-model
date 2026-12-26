import sys,json,numpy as np
from collections import defaultdict
W,test,step=sys.argv[1:4]; step=int(step); T=np.load(W+"/text.npy"); L=[x["name"] for x in json.load(open(W+"/labels.json"))]
y=np.array([L.index(n) for _,n in json.load(open(test+"/index.json"))[::step]])
for f in sys.argv[4:]:
    I=np.load(f); r=(-(I@T.T)).argsort(1); h=r==y[:,None]
    print(f.split("/")[-1],"top1 %.1f top3 %.1f top5 %.1f"%tuple(100*h[:,:k].any(1).mean() for k in(1,3,5)))
c=defaultdict(list)
for a,b in zip(y,r[:,0]): c[L[a]].append(L[b])
for n in "calculator pen pencil scissors mug laptop banana".split(): print(n,c.get(n))
conf=defaultdict(int)
for a,b in zip(y,r[:,0]):
    if a!=b: conf[L[a],L[b]]+=1
print(sorted(conf.items(),key=lambda t:-t[1])[:40])
