"""Crop real photographed objects out of the public LVIS validation photos."""
import sys,json,random,io,re,os,urllib.request
from concurrent.futures import ThreadPoolExecutor
from PIL import Image
from labels import load
src,out,labels,N=sys.argv[1],sys.argv[2],sys.argv[3],8
random.seed(1); d=json.load(open(src)); L=load(labels)
norm=lambda s:re.sub(r"_"," ",re.sub(r"_?\(.*?\)","",s)).lower().strip()
byword={}
for n,g,w in L:
    for x in w: byword.setdefault(x.lower(),n)
cat={}
for c in d["categories"]:
    if "(" in c["name"]: continue            # ambiguous senses are skipped
    if norm(c["name"]) in byword: cat[c["id"]]=byword[norm(c["name"])]
imgs={i["id"]:i for i in d["images"]}; by={}
for a in d["annotations"]:
    x,y,w,h=a["bbox"]
    if a["category_id"] in cat and min(w,h)>=60 and max(w,h)>=110: by.setdefault(cat[a["category_id"]],[]).append(a)
pick=[(n,a) for n,v in by.items() for a in random.sample(v,min(N,len(v)))]
os.makedirs(out,exist_ok=True)
def go(t):
    k,(n,a)=t; u=imgs[a["image_id"]]["coco_url"].replace("http://images.cocodataset.org","https://s3.amazonaws.com/images.cocodataset.org")
    try:
        im=Image.open(io.BytesIO(urllib.request.urlopen(u,timeout=20).read())).convert("RGB")
        x,y,w,h=a["bbox"]; s=max(w,h)*1.2; cx,cy=x+w/2,y+h/2
        im.crop((max(0,cx-s/2),max(0,cy-s/2),min(im.width,cx+s/2),min(im.height,cy+s/2))).save(f"{out}/{k}.jpg",quality=92); return k,n
    except Exception as e: return None
with ThreadPoolExecutor(32) as p: r=[x for x in p.map(go,enumerate(pick)) if x]
json.dump(r,open(out+"/index.json","w")); print(len(by),"classes",len(r),"of",len(pick),"crops")
