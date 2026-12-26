def load(p):
    out=[]
    for line in open(p):
        if line.startswith("#") or ":" not in line: continue
        g,rest=line.strip().split(": ",1)
        for t in rest.split(","):
            w=[x.strip() for x in t.split("|")]; out.append((w[0],g,w))
    return out
