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
