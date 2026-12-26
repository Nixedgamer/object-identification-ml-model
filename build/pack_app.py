"""Split the model into pieces and pack the name embeddings for the web page."""
import sys,json,numpy as np
W,out=sys.argv[1:3]; b=open(W+"/model.onnx","rb").read(); n=4; k=-(-len(b)//n)
for i in range(n): open(f"{out}/model-{i}.bin","wb").write(b[i*k:(i+1)*k])
T=np.load(W+"/text.npy"); s=np.abs(T).max(1,keepdims=True)/127; q=np.round(T/s).astype(np.int8)
open(out+"/names.bin","wb").write(q.tobytes())
L=json.load(open(W+"/labels.json"))
json.dump({"modelBytes":len(b),"parts":n,"dim":768,"names":[x["name"] for x in L]},open(out+"/names.json","w"))
