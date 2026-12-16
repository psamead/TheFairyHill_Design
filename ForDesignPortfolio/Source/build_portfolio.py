from pathlib import Path
from io import BytesIO
from PIL import Image, ImageOps
from reportlab.pdfgen.canvas import Canvas
from reportlab.lib.colors import HexColor
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.lib.utils import ImageReader
from pptx import Presentation
from pptx.util import Pt
from pptx.dml.color import RGBColor
from pptx.enum.shapes import MSO_SHAPE
from pptx.enum.text import MSO_ANCHOR
import os

dest=Path(__file__).resolve().parents[1]
root=dest.parent
ss=root/'ForDesignScreenShot'
art=root/'MJ_ref'
r3=next(ss.glob('*captions-r03*'))
r4=next(ss.glob('*shamrock-number-r04*'))
name='The_Fairy_Hills_Portfolio_v1'
W,H=1190.55,841.89
paper='#F5F0E5'; ink='#1F302D'; green='#385E51'; muted='#59645C'; gold='#AA8448'; pale='#DFD6BD'; dark='#142E31'; white='#FFF8E8'
pdf=Canvas(str(dest/(name+'.pdf')),pagesize=(W,H))
pdf.setTitle('The Fairy Hills | Game Design Portfolio | Version 1')
deck=Presentation();deck.slide_width=Pt(W);deck.slide_height=Pt(H)
deck.core_properties.title='The Fairy Hills | Game Design Portfolio'
fonts={'Display':('Georgia','georgia.ttf'),'Body':('Calibri','calibri.ttf'),'Label':('Calibri','calibrib.ttf')}
for k,(_,f) in fonts.items(): pdfmetrics.registerFont(TTFont(k,str(Path(os.environ['WINDIR'])/'Fonts'/f)))
chapters=['Story','Characters','World','Iron Pulse','Satchel & HUD','Next chapter']
slides=[deck.slides.add_slide(deck.slide_layouts[6]) for _ in chapters]
def rgb(c): return RGBColor.from_string(c[1:])
def rect(x,y,w,h,c):
    pdf.setFillColor(HexColor(c));pdf.rect(x,H-y-h,w,h,fill=1,stroke=0)
    s=slide.shapes.add_shape(MSO_SHAPE.RECTANGLE,Pt(x),Pt(y),Pt(w),Pt(h));s.fill.solid();s.fill.fore_color.rgb=rgb(c);s.line.fill.background()
def line(x,y,w,c=pale): rect(x,y,w,1,c)
def txt(x,y,w,s,size=18,f='Body',c=ink,leading=None):
    leading=leading or size*1.28
    lines=[]
    for para in s.split('\n'):
        row=''
        for word in para.split():
            trial=(row+' '+word).strip()
            if row and pdfmetrics.stringWidth(trial,f,size)>w: lines.append(row);row=word
            else: row=trial
        lines.append(row)
    pdf.setFillColor(HexColor(c));pdf.setFont(f,size)
    for i,v in enumerate(lines):pdf.drawString(x,H-y-size-i*leading,v)
    shape=slide.shapes.add_textbox(Pt(x),Pt(y),Pt(w+3),Pt(leading*len(lines)+4))
    frame=shape.text_frame;frame.margin_left=frame.margin_right=frame.margin_top=frame.margin_bottom=0;frame.word_wrap=False
    p=frame.paragraphs[0];p.line_spacing=Pt(leading);p.space_after=Pt(0);p.text='\v'.join(lines)
    p.font.name=fonts[f][0];p.font.bold=(f=='Label');p.font.size=Pt(size);p.font.color.rgb=rgb(c)
    return shape
def pic(p,x,y,w,h,mode='cover',crop=None,center=(.5,.5)):
    im=Image.open(p).convert('RGBA')
    if crop:im=im.crop(crop)
    bg=Image.new('RGB',im.size,paper);bg.paste(im,mask=im.getchannel('A'));im=bg
    size=(round(w*2.3),round(h*2.3))
    if mode=='cover':im=ImageOps.fit(im,size,centering=center)
    else:
        im.thumbnail(size);bg=Image.new('RGB',size,paper);bg.paste(im,((size[0]-im.width)//2,(size[1]-im.height)//2));im=bg
    b=BytesIO();im.save(b,'JPEG',quality=93,subsampling=0);b.seek(0)
    pdf.drawImage(ImageReader(b),x,H-y-h,w,h)
    b.seek(0);q=slide.shapes.add_picture(b,Pt(x),Pt(y),Pt(w),Pt(h));q.name=p.name
def cap(x,y,w,s):return txt(x,y,w,s,13,'Label',green)
def block(x,y,w,title,copy):
    txt(x,y,w,title,26,'Display');txt(x,y+43,w,copy,19)
def begin(i,title='',intro=''):
    global slide,num
    num=i;slide=slides[i]
    pdf.bookmarkPage('p'+str(i));pdf.addOutlineEntry(chapters[i],'p'+str(i))
    rect(0,0,W,H,paper if i else dark)
    if i:
        cap(48,27,680,'THE FAIRY HILLS     /     GAME DESIGN PORTFOLIO')
        txt(960,27,190,'VERSION 1     /     DEC 2026',13,'Label',green)
        line(48,57,1094)
        txt(48,73,1090,title,44,'Display')
        txt(50,140,1080,intro,20)
def end():
    iscover=num==0
    if iscover:rect(0,787,W,55,dark)
    line(48,788,1094,gold if iscover else pale)
    x=48
    for j,v in enumerate(chapters):
        sh=txt(x,805,149,v,14,'Label' if j==num else 'Body',('#E7C67C' if j==num else white) if iscover else (green if j==num else muted))
        sh.click_action.target_slide=slides[j];pdf.linkRect('', 'p'+str(j),(x,H-829,x+145,H-798),relative=0,thickness=0);x+=161
    txt(1075,805,66,f'{num+1:02d} / 06',13,'Label',white if iscover else muted)
    pdf.showPage()
begin(0)
pic(art/'POSTER_BG_2x3.png',620,0,W-620,788,center=(.5,.47))
txt(50,46,550,'NARRATIVE GAME DESIGN     /     VERSION 1',15,'Label','#D2B176')
txt(48,147,565,'The Fairy\nHills',88,'Display',white,88)
line(53,374,495,gold)
txt(52,405,505,'Oisín has vanished into the hills. At the edge of the forest, Niamh spots a fold of red cloth. Deeper in the trees she finds the iron cross she once gave her friend.',25,'Body',white,34)
txt(52,625,520,'Original game design by YiChun Jiang',19,'Label','#E7C67C')
txt(52,661,505,'Unity 2D  /  Narrative puzzle-platformer\nChapter I in development  /  December 2026',17,'Body',white,25)
txt(52,748,530,'Cover artwork from the project poster.',13,'Body','#C6D2C9')
end()
begin(1,'Two friends, seen from the side','A green cloak and a red shawl make the girls easy to tell apart, even when only a scrap of fabric is visible.')
for x,p,label,desc in [(48,'Niamh_v3_turnaround.png','Niamh','Her pale hair and green cloak keep the player character recognizable as she turns and jumps.'),(608,'Oisin_v3_turnaround.png','Oisín','Her red shawl gives the player a clue to follow after she disappears into the trees.')]:
    pic(art/p,x,195,534,235,'fit');cap(x,441,525,'CHARACTER TURNAROUND');txt(x,462,534,label,28,'Display');txt(x,504,522,desc,18)
line(48,573,1094)
pic(next(ss.glob('*walk-speed-and-glint/06*png')),48,597,515,165,'fit')
block(608,596,530,'Landing with momentum','Village trials used the same stretch of paving to compare landings. Holding direction carries Niamh into her next running step. Releasing it lets her take a few shorter steps before she stops.')
end()
begin(2,'From the village gate to the red shawl','The village teaches the player to move and collect. Beyond its gate, three still illustrations slow the search down.')
for x,n,l in [(48,'05','VILLAGE   /   Unity Play Mode'),(607,'06','FOREST   /   Unity Play Mode')]:
    pic(next(r4.glob(n+'*')),x,192,535,301);cap(x,503,535,l)
line(48,541,1094)
for j,(n,lab) in enumerate([('11','01   The last light at the forest edge'),('12','02   A path between the trunks'),('13','03   Oisín’s shawl behind a tree')]):
    x=48+j*370;pic(next(r3.glob(n+'*')),x,562,354,170);txt(x,744,355,lab,16,'Body')
end()
begin(3,'Why the iron cross answers','At the thorn wall, the first press of Q calls up a memory before the light strikes.')
for j,(n,lab) in enumerate([('14','01   Niamh entrusts the cross to Oisín.'),('15','02   Its broken cord lies in the forest.'),('16','03   The cross glows against Niamh’s chest.'),('17','04   Light cuts across the thorns.')]):
    x=48+(j%2)*369;y=202+(j//2)*274
    pic(next(r3.glob(n+'*')),x,y,353,199);txt(x,y+209,350,lab,16)
rect(804,202,338,537,'#E7E6D8')
cap(829,224,285,'FIRST IRON PULSE   /   PLAY MODE')
pic(next(ss.glob('*white-cross-pulse-r05/*gif')),829,262,142,142)
txt(829,426,282,'The point of impact',24,'Display')
txt(829,470,282,'Four tapered white arms rotate around a gold star. They draw in and extend every 0.8 seconds, keeping the hit visible against the red wall.',18)
line(829,606,280,'#C4C7B7')
txt(829,629,282,'The memory can play through or be skipped. Both routes return to the same first strike.',18)
end()
begin(4,'What Niamh carries','The satchel gives the iron cross a place in the story. A separate shamrock count follows the player through the level.')
pic(next(ss.glob('*forest-hud/10*png')),48,202,686,386)
cap(48,600,680,'RELICS TAB   /   Unity Game View')
txt(48,634,678,'Inspecting the cross',28,'Display')
txt(48,679,667,'After picking it up in the forest, the player can press G to open the satchel. Brown leather frames the relics, and green cloth sets off the selected item.',19)
line(765,201,377)
for j,(n,lab) in enumerate([('05','Village  /  first shamrock'),('06','Forest  /  eighteen collected')]):
    p=next(r4.glob(n+'*'));x=765;y=222+j*190
    pic(p,x,y,377,135,crop=(0,239,520,425));cap(x,y+144,377,lab.upper())
txt(765,622,378,'Across the scene change',24,'Display')
txt(765,665,378,'Each pickup adds one. The counter disappears during story frames and returns with the same tally after the memory.',18)
end()
begin(5,'Beyond the thorn wall','The next playable section starts with the route to the tomb. These early sketches hold the places for future gameplay captures.')
for j,(sk,label,title,copy) in enumerate([
    ('SKETCH_1.png','S2   /   TOMB ENTRANCE','Follow the footprints','Show the route from the cleared wall to the triple-spiral stone, then capture Niamh inspecting the tracks at the entrance.'),
    ('SKETCH_3.png','S3   /   STONE CORRIDOR','Read the Ogham door','Pair reality and illusion views after Niamh gains the Eye of Imagination. Show a platform revealed by the cross, Existence fading, and the ordered Ogham stones opening the door.'),
    ('SKETCH_2.png','S4   /   VINE HALL','Bargain for a name','Capture the Eye revealing a second clue. At the gatekeeper, show both choices: give up Niamh’s name for guidance, or keep it and find another way. Pair each with its ending card.')]):
    x=48+j*370;pic(art/sk,x,206,354,190,'fit')
    rect(x,396,354,32,'#DFE3D6');txt(x+10,403,342,'CONCEPT SKETCH   /   GAMEPLAY CAPTURE PENDING',12,'Label',green)
    cap(x,454,350,label);txt(x,480,354,title,23,'Display');txt(x,526,348,copy,18)
line(48,688,1094)
cap(48,707,245,'FULL DEMO   /   PLANNED')
txt(268,703,860,'Add a complete run, Windows and WebGL build links, and the Ogham playtest result. The plan targets five or more testers, with 80% opening the door unaided.',18)
end()
pdf.save()
deck.save(dest/'Source'/(name+'.pptx'))


