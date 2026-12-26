import sys,json,numpy as np,onnxruntime as ort
from PIL import Image
model,test,out=sys.argv[1:4]; step=int(sys.argv[4]); th=int(sys.argv[5]); o=ort.SessionOptions(); o.intra_op_num_threads=th
s=ort.InferenceSession(model,o); idx=json.load(open(test+"/index.json"))[int(sys.argv[6]) if len(sys.argv)>6 else 0::step]; R=[]
def pre(p):
    im=Image.open(p).convert("RGB"); k=min(im.size); l,t=(im.width-k)//2,(im.height-k)//2
    return (np.asarray(im.crop((l,t,l+k,t+k)).resize((256,256),Image.BICUBIC),np.float32)/255).transpose(2,0,1)
for i in range(0,len(idx),16): R.append(s.run(None,{"image":np.stack([pre(f"{test}/{k}.jpg") for k,_ in idx[i:i+16]])})[0])
np.save(out,np.concatenate(R))
