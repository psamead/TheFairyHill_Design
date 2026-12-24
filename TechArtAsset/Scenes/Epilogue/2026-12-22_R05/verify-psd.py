from PIL import Image,ImageChops,ImageStat
from pathlib import Path
for f in Path('composite').glob('U*/*-all.png'):
 diff=ImageChops.difference(Image.open(f).convert('RGB'),Image.open(str(f).replace('-all','-check')).convert('RGB'))
 print(f,ImageStat.Stat(diff).mean)
 assert max(ImageStat.Stat(diff).mean)<2
