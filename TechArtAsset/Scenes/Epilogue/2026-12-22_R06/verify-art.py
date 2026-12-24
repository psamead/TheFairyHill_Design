from PIL import Image,ImageChops,ImageStat
import hashlib,csv,pathlib
root=pathlib.Path('../../../..')
with open(root/'MJ_ref/Slideshow/Epilogue_v1/downloads.csv',encoding='utf-8-sig') as f:
 rows=list(csv.DictReader(f))
 for row in rows:
  path=root/row['file']
  assert hashlib.sha256(path.read_bytes()).hexdigest()==row['sha256'].lower(),path
  assert int(row['bytes'])==path.stat().st_size
  assert not (root/row['source']).exists()
 print('archive verified',len(rows))
for name,imfile in [('1','Epilogue_E_U1_all_v1'),('2','Epilogue_E_U2_all_v1'),('ivy','A_ivy_all')]:
 a=Image.open('composite/'+imfile+'.png').convert('RGB')
 b=Image.open('checks/reopened-'+name+'.png').convert('RGB')
 d=ImageChops.difference(a,b)
 print(name,ImageStat.Stat(d).mean)
 assert max(ImageStat.Stat(d).mean)<1
a,b,c=[Image.open('art/Niamh_OP01_'+name+'.png').convert('RGBA') for name in ['welcome','iron','ask']]
assert all(x.crop((822,505,947,650)).tobytes()==a.crop((822,505,947,650)).tobytes() for x in (b,c))
assert a.crop((848,308,882,373)).tobytes()==b.crop((848,308,882,373)).tobytes()!=c.crop((848,308,882,373)).tobytes()
print('pendant and gaze verified')
assert pathlib.Path('art/back.png').read_bytes()==pathlib.Path('../2026-12-22_R05/art/back.png').read_bytes()
