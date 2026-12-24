from PIL import Image,ImageChops
a,b=[Image.open('art/'+f+'.png').convert('RGBA') for f in ['offer','withdraw']]
for f,img in [('reopened',a),('hidden',b)]:
 d=ImageChops.difference(Image.open('checks/'+f+'.png').convert('RGBA'),img)
 print(f, d.getextrema())
 # Alpha must agree exactly. Measure translucent edge colours on light and dark backgrounds.
 assert d.getextrema()[3]==(0,0)
 original=Image.open('checks/'+f+'.png').convert('RGBA')
 for rgb in [(6,18,21),(252,240,209)]:
  bg=Image.new('RGBA',img.size,rgb)
  visible=ImageChops.difference(Image.alpha_composite(bg,original),Image.alpha_composite(bg,img))
  assert max(hi for lo,hi in visible.getextrema())<=1
for box in [(340,0,1000,614),(528,616,664,715)]:
 assert a.crop(tuple(2*v for v in box)).tobytes()==b.crop(tuple(2*v for v in box)).tobytes()
assert b.getpixel((228,1454))[3]==0
assert a.getpixel((228,1454))[3]>240
print('fixed face, brooch, hand toggle verified')


