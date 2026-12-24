from PIL import Image,ImageChops
a,b=[Image.open('art/'+f+'.png').convert('RGBA') for f in ['offer','withdraw']]
for f,img in [('reopened',a),('hidden',b)]:
 d=ImageChops.difference(Image.open('checks/'+f+'.png').convert('RGBA'),img)
 print(f, d.getextrema())
 assert max(hi for lo,hi in d.getextrema())<6
for box in [(340,0,1000,614),(528,616,664,715)]:
 assert a.crop(box).tobytes()==b.crop(box).tobytes()
assert b.getpixel((114,727))[3]==0
assert a.getpixel((114,727))[3]>240
print('fixed face, brooch, hand toggle verified')
for current,old in [(a,'offer'),(b,'oldwithdraw')]:
 before=Image.open('source/'+old+'.png').convert('RGBA')
 bounds=ImageChops.difference(current,before).getbbox(alpha_only=False)
 print(old,bounds)
 if old=='offer':assert bounds is None
 else:assert bounds and bounds[0]>=517 and bounds[1]>=807 and bounds[2]<=610 and bounds[3]<=1032
