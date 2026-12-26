"""Turn every object name into an embedding the image encoder can be compared with."""
import sys,json,re,numpy as np,torch,open_clip,sentencepiece as spm
from labels import load
T=["a photo of a {}.","a close-up photo of a {}.","a photo of the {}, a type of object.","a {} on a table.","a hand holding a {}.","a cropped photo of a {}.","a photo of one {}.","a product photo of a {}."]
m=open_clip.create_model("ViT-B-32-SigLIP2-256",pretrained=None); m.text.load_state_dict(torch.load(sys.argv[1])); m.eval()
sp=spm.SentencePieceProcessor(model_file=sys.argv[4])
def tok(txt):   # lowercase, no punctuation, end-of-text = 1, padded with 0 to 64
    ids=[(sp.encode(re.sub(r"[^\w\s]","",t.replace("-"," ")).lower())[:63]+[1]) for t in txt]
    return torch.tensor([i+[0]*(64-len(i)) for i in ids])
L=load(sys.argv[2]); E=[]
with torch.no_grad():
    for i in range(0,len(L),32):
        b=L[i:i+32]; txt=[t.format(x) for _,_,w in b for x in w for t in T]
        f=m.encode_text(tok(txt)); f=f/f.norm(dim=-1,keepdim=True); k=0
        for _,_,w in b:
            n=len(w)*len(T); v=f[k:k+n].mean(0); k+=n; E.append((v/v.norm()).numpy())
E=np.array(E,np.float32); np.save(sys.argv[3]+"/text.npy",E)
json.dump([{"name":n,"group":g} for n,g,_ in L],open(sys.argv[3]+"/labels.json","w"),separators=(",",":"))
