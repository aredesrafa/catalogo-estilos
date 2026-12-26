from PIL import Image
import random, math
from pathlib import Path
root=Path(__file__).resolve().parent.parent
random.seed(183)
n=256
waves=[(random.randint(1,8),random.randint(1,8),random.random()*math.tau,random.choice((-1,1))) for _ in range(18)]
tile=Image.new('RGBA',(n,n));data=[]
for y in range(n):
    for x in range(n):
        # Integer harmonics wrap continuously across both tile axes.
        v=sum(math.sin(math.tau*(a*x+b*y*sign)/n+phase)/(a+b)**.55 for a,b,phase,sign in waves)*5
        grain=random.gauss(0,6);value=v+grain
        a=min(23,abs(int(value)))
        c=15 if value<0 else 242
        data.append((c,c,c,a))
tile.putdata(data)
tile.save(root/'boards/grunge/grain.webp',lossless=True)
