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
name='The_Fairy_Hills_Portfolio_v2'
W,H=1190.55,841.89
paper='#F5F0E5'; ink='#1F302D'; green='#385E51'; muted='#59645C'; gold='#AA8448'; pale='#DFD6BD'; dark='#142E31'; white='#FFF8E8'
pdf=Canvas(str(dest/(name+'.pdf')),pagesize=(W,H))
pdf.setTitle('The Fairy Hills | Game Design Portfolio | Version 2')
deck=Presentation();deck.slide_width=Pt(W);deck.slide_height=Pt(H)
deck.core_properties.title='The Fairy Hills | Game Design Portfolio'
fonts={'Code':('Consolas','consola.ttf'),'Display':('Georgia','georgia.ttf'),'Body':('Calibri','calibri.ttf'),'Label':('Calibri','calibrib.ttf')}
for k,(_,f) in fonts.items(): pdfmetrics.registerFont(TTFont(k,str(Path(os.environ['WINDIR'])/'Fonts'/f)))
chapters=['Cover','Story','Characters','Accessories','Items','Structure','Movement','Collection','Stone door','Epilogue']
slides=[deck.slides.add_slide(deck.slide_layouts[6]) for _ in chapters]
def rgb(c): return RGBColor.from_string(c[1:])
def rect(x,y,w,h,c):
    pdf.setFillColor(HexColor(c));pdf.rect(x,H-y-h,w,h,fill=1,stroke=0)
    s=slide.shapes.add_shape(MSO_SHAPE.RECTANGLE,Pt(x),Pt(y),Pt(w),Pt(h));s.fill.solid();s.fill.fore_color.rgb=rgb(c);s.line.fill.background()
def line(x,y,w,c=pale): rect(x,y,w,1,c)
def txt(x,y,w,s,size=18,f='Body',c=ink,leading=None):
    leading=leading or size*1.28
    lines=[]
    if f=='Code':
        lines=s.split('\n')
        if any(pdfmetrics.stringWidth(row,f,size)>w for row in lines):
            raise ValueError('Code too long: '+s)
    for para in [] if f=='Code' else s.split('\n'):
        row=''
        for word in para.split():
            trial=(row+' '+word).strip()
            if row and pdfmetrics.stringWidth(trial,f,size)>w: lines.append(row);row=word
            else: row=trial
        lines.append(row)
    if y+size+(len(lines)-1)*leading>783 and y<785:
        raise ValueError('Footer overflow: '+s)
    pdf.setFillColor(HexColor(c));pdf.setFont(f,size)
    for i,v in enumerate(lines):pdf.drawString(x,H-y-size-i*leading,v)
    shape=slide.shapes.add_textbox(Pt(x),Pt(y),Pt(w+3),Pt(leading*len(lines)+4))
    frame=shape.text_frame;frame.margin_left=frame.margin_right=frame.margin_top=frame.margin_bottom=0;frame.word_wrap=False
    frame.auto_size=None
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

# Selected excerpts from the Unity revision used for the corridor review.
revision='947d1fdfca01380d53bf2398d0ab222b6f4b5b81'
examples=[
    ('ChapterSceneLoader', 145, 151, """AsyncOperation load = SceneManager.LoadSceneAsync(sceneName, LoadSceneMode.Additive);
while (load != null && !load.isDone) yield return null;
Scene next = SceneManager.GetSceneByName(sceneName);
if (next.IsValid() && next.isLoaded)
{
    SceneManager.SetActiveScene(next);
    ApplyLevel(next, spawnId);"""),
    ('PlayerController2D', 296, 298, """if (jumpCutQueued && velocity.y > 0f)
    velocity.y *= 0.5f;
jumpCutQueued = false;"""),
    ('GameState', 93, 99, """internal bool TryClaimFire((string scene, string point) key)
{
    if (!fires.Add(key)) return false;
    if (fires.Count == 1) discoveries.Enqueue((true, Time.time + .36f));
    FireInFront = true;
    return true;
}"""),
    ('SectionTwoProgress', 46, 52, """public bool Place(int k)
{
    if (Missing != null || Open || k != Answer(Placed)) return false;
    Placed++;
    summary = null;
    return true;
}"""),
]
def refs(folder):
    return next(next(ss.glob('*'+folder)).glob('References/*'))
n17=refs('silver-eyes-n17')
n16=refs('section2-n16')
n15=refs('section2-n15')
r11=refs('corridor-playtest-r11')
r10=refs('corridor-playtest-r10')
s2=refs('s2-playtest-r10')
ep=root/'TechArtAsset/Scenes/Epilogue/2026-12-22_R06/checks'
def cap(x,y,w,s):
    return txt(x,y,w,s,14,'Label',green)
def begin(i,title='',intro=''):
    global slide,num
    num=i
    slide=slides[i]
    pdf.bookmarkPage('p'+str(i))
    pdf.addOutlineEntry(chapters[i],'p'+str(i))
    rect(0,0,W,H,paper if i else dark)
    if i:
        cap(48,25,700,'THE FAIRY HILLS     /     '+chapters[i].upper())
        cap(950,25,195,'GAME DESIGN     /     V2')
        line(48,55,1094)
        txt(47,73,1090,title,43,'Display')
        txt(49,139,1094,intro,20)
def end():
    if num==0: rect(0,787,W,55,dark)
    line(48,787,1094,gold if not num else pale)
    for j,(x,v) in enumerate(zip([48,126,207,316,435,514,615,733,850,962],chapters)):
        active=num==j
        c=('#F3CE81' if active else white) if not num else (green if active else muted)
        sh=txt(x,803,105,v,15,'Label' if active else 'Body',c)
        sh.click_action.target_slide=slides[j]
        pdf.linkRect('', 'p'+str(j),(x,H-832,x+pdfmetrics.stringWidth(v,'Label',15)+9,H-796),relative=0,thickness=0)
    txt(1078,804,65,f'{num+1:02d} / 10',14,'Label',white if not num else muted)
    pdf.showPage()
def code(index,x,y,w,size):
    file,first,last,body=examples[index]
    url=f'https://github.com/psamead/TheFairyHill2D/blob/{revision}/Assets/_Project/Scripts/Gameplay/{file}.cs#L{first}-L{last}'
    h=64+len(body.splitlines())*size*1.22
    rect(x,y,w,h,dark)
    label=f'C#    /    {file}.cs     ·     lines {first}–{last}     /     947d1fd'
    sh=txt(x+20,y+13,w-34,label,13.5,'Label','#F2D196')
    sh.click_action.hyperlink.address=url
    pdf.linkURL(url,(x+12,H-y-37,x+w-15,H-y-6),relative=0,thickness=0)
    txt(x+20,y+41,w-35,body,size,'Code',white,size*1.22)
def pair(x,y,w,title,body,sz=19):
    txt(x,y,w,title,26,'Display')
    txt(x,y+41,w,body,sz)
def still(p,x,y,w):
    pic(p,x,y,w,w*9/16)

begin(0)
pic(art/'POSTER_BG_2x3.png',620,0,W-620,788,center=(.5,.47))
txt(50,47,540,'GAME DESIGN PORTFOLIO     /     VERSION 2',15,'Label','#E5BF7A')
txt(46,137,565,'The Fairy\nHills',90,'Display',white,90)
line(51,366,500,gold)
txt(51,400,503,'Oisín has vanished. When Niamh finds her friend’s broken necklace in the woods, the iron cross on its cord lights a way through the thorns.',26,'Body',white,35)
txt(51,627,510,'Original game design by YiChun Jiang',20,'Label','#F0CD86')
txt(51,668,510,'Unity 2D   /   Narrative puzzle-platformer\nChapters I and II   /   Demo in development',18,'Body',white,26)
txt(51,748,536,'Cover illustration from the project poster',14,'Body','#CBDCD3')
end()

begin(1,'The last glimpse of Oisín','A red shawl, a broken cord and a trail of small shoeprints lead Niamh from the village to an ancient tomb.')
still(n17/'OP03.png',48,194,676)
cap(48,585,661,'OPENING SEQUENCE     /     OISÍN RUNS AHEAD')
txt(48,620,661,'By dusk, a game in the meadow has turned into a search. The player guides Niamh across the village to bring her friend home. At the gate, three still views narrow the search from the forest edge to a fold of red behind a tree.',20)
still(next(r3.glob('13_playmode*')),755,194,387)
cap(755,423,385,'FOREST ENTRY     /     THE SHAWL')
still(next(r3.glob('15_playmode*')),755,469,387)
cap(755,698,385,'FIRST IRON PULSE     /     THE TORN CORD')
txt(755,730,385,'Niamh recognizes the cross she gave Oisín.',17)
end()

begin(2,'Two friends in different colours','Niamh’s green cloak anchors the player’s view. A flash of red can suggest Oisín even when she is out of sight.')
for x,p,title,copy in [(48,'Niamh_v3_turnaround.png','Niamh','Pale hair falls over a green cloak. In profile, the dark hem leaves her boots visible as she jumps.'),(608,'Oisin_v3_turnaround.png','Oisín','A red shawl and a crown of flowers carry her colour around the silhouette, from the front to the back.')]:
    pic(art/p,x,184,534,238,'fit')
    pair(x,432,526,title,copy,18)
line(48,546,1094)
still(n17/'OP01.png',48,566,350)
still(n17/'FP01.png',413,566,350)
cap(792,573,343,'STORY ART     /     EYE COLOUR')
txt(792,610,342,'In the meadow and the cross memory, a softer silver iris keeps the highlight in Niamh’s eyes. Oisín’s warm brown eyes give the two faces a second point of contrast.',18)
end()

begin(3,'A cross on a cord, a flower in her hair','The player finds both gifts in the present. The memories show why Niamh recognizes them.')
for x,card,scene,title,copy in [
    (48,r10/'Forest_Iron.jpg',next(r3.glob('16_playmode*')),'The iron cross','The cord has snapped, but the cross is intact. It glows at Niamh’s chest before she raises it against the thorn wall.'),
    (608,r11/'Card.jpg',n17/'HM03.png','The silver hairpin','A short silver loop frames a red flower. Picking it up brings back the day Niamh made the pin and Oisín wore it.')]:
    still(card,x,188,534)
    txt(x,508,532,title,27,'Display')
    still(scene,x,565,267)
    txt(x+286,560,247,copy,18)
end()

begin(4,'Inside Niamh’s satchel','Press G to inspect a relic, replay a memory or check the marks on an Ogham stone.')
for j,(p,tag,title,body) in enumerate([
    (r11/'RelicsBottom.jpg','RELICS','An object to inspect','The hairpin keeps its red petals and silver outline at a smaller scale. The description draws attention to a petal that is shorter than the others.'),
    (r11/'Hover.jpg','MEMORIES','A scene to revisit','Select the hairpin to replay two illustrations. The satchel returns to the same row when the memory ends.'),
    (n15/'Pouch.jpg','OGHAM STONES','A record of the climb','Each stone adds a mark to the row in the order Niamh found it. The player can check this record while solving the door.')]):
    x=48+370*j
    still(p,x,198,354)
    cap(x,412,350,tag)
    txt(x,445,353,title,24,'Display')
    txt(x,492,342,body,18)
line(48,625,1094)
for j,(f,t) in enumerate([('One','One cut below'),('Three','Three cuts below'),('Two','Two cuts above')]):
    x=48+j*370
    pic(n15/(f+'.jpg'),x,646,116,116,crop=(696,272,1224,800))
    txt(x+137,664,210,t,20,'Display')
    txt(x+137,708,207,'Pickup '+str(j+1)+' of 3',16,'Body',muted)
end()


begin(5,'From the village to the upper gallery','The route teaches one action at a time. At the stone door, the player needs clues from both levels of the corridor.')
for j,(p,tag,copy) in enumerate([
    (n17/'Village.png','Village','Run and jump over low walls. Shamrocks lead towards the gate.'),
    (next(r4.glob('06_playmode*')),'Forest','Take the iron cross. Press Q at the thorn wall to clear the path.'),
    (s2/'Bend_1920.png','Tomb entrance','Read the carved stone and examine the tracks. Both notes unlock the entrance.'),
    (n16/'Board4.jpg','Stone corridor','Recover the pin, explore the mural and climb to the inscription.')]):
    x=48+j*277
    still(p,x,198,263)
    txt(x,361,263,tag,24,'Display')
    txt(x,402,258,copy,17.5)
line(48,508,1094)
txt(48,526,1078,'How the next level takes over',26,'Display')
code(0,48,575,766,15.2)
txt(840,575,302,'Unity loads the next scene alongside the current one. Once the new scene is ready, the loader makes it active and places Niamh at its entry point. The shared Core keeps her inventory.',17.5)
end()

begin(6,'How Niamh jumps and lands','A and D set the direction. Niamh runs by default, walks with Shift and jumps with Space.')
jump=next(ss.glob('*walk-speed-and-glint/06*png'))
pic(jump,48,184,1094,251,crop=(0,0,1200,275))
for j,phase in enumerate(['Before takeoff','Rising','Near the apex','Descending','First contact','Standing']):
    txt(48+182.33*j,444,180,phase,17,'Label',green)
cap(48,489,1090,'VILLAGE MOVEMENT STUDY     /     TAKEOFF, CLEARANCE AND LANDING ON THE WALL')
line(48,529,1094)
txt(48,548,576,'A shorter jump on release',25,'Display')
code(1,48,597,533,16)
txt(48,727,537,'Releasing Space during ascent halves upward speed.',17)
txt(613,548,526,'How far should she coast?',25,'Display')
txt(613,597,519,'Three jumps started at the same speed. Letting go of D earlier gave Niamh more time to slow down before landing.',17.5)
for x,t in [(613,'RELEASE BEFORE CONTACT'),(848,'STEPS'),(964,'TRAVEL AFTER LANDING')]:
    txt(x,666,200,t,12.5,'Label',green)
for j,(release,steps,dist) in enumerate([('0.58 s','0','0.00 units'),('0.37 s','2','0.51 units'),('0.12 s','4','1.45 units')]):
    y=690+25*j
    for x,t in [(613,release),(848,steps),(964,dist)]:txt(x,y,162,t,16)
end()

begin(7,'Counting a pickup only once','Shamrocks mark the outdoor route. Blue flames lead through the tomb. Both keep their own totals for the session.')
for j,(p,caption) in enumerate([(r10/'Village_Shamrock.jpg','First shamrock'),(r11/'Fire.jpg','First Otherworld Fire'),(n15/'Flight.jpg','Fire counter in the corridor')]):
    x=48+j*370
    still(p,x,189,354)
    txt(x,403,352,caption,21,'Display')
line(48,460,1094)
txt(48,480,718,'The moment of contact',27,'Display')
code(2,48,526,713,16.2)
txt(791,489,350,'Each pickup has a key that pairs its scene with a point ID. The set rejects the same key on a second visit.',18)
txt(791,610,350,'The first new flame queues an introduction after 0.36 seconds. Once the card closes, the fire icon moves in front of the shamrock and shows the fire total.',18)
txt(48,747,708,'In a corridor test, four pickups raised the count from one to five. Retracing the route kept it at five.',14.2,'Body',muted)
end()

begin(8,'Three stones for the missing letters','Niamh needs the fallen flower, the memory in the mural and all three carved stones before she can complete the inscription.')
for j,(p,tag,copy) in enumerate([
    ('J1','Examine the carving','E reveals the full route. Q then lights the nearest foothold.'),
    ('Overview','Climb the four ledges','The climb gives Niamh stones 1, 3 and 2, in that order.'),
    ('Placed','Read the inscription','The door asks for a different order. The first correct stone stays in its slot.')]):
    x=48+j*370
    still(n15/(p+'.jpg'),x,192,354)
    txt(x,406,354,tag,23,'Display')
    txt(x,442,347,copy,17)
line(48,529,1094)
code(3,48,555,692,15.5)
txt(770,550,369,'The answer is 2, 1, 3',24,'Display')
txt(770,597,369,'A wrong stone costs nothing. The code checks the next slot before it advances the count. In the Unity test, the player placed stone 2, closed the puzzle, then returned to finish with 1 and 3.',18)
end()

begin(9,'Beyond the stone door','The playable demo ends at the threshold. An illustrated epilogue prototype explores what Niamh might find on the other side.')
for x,p,c in [(48,n15/'Open.jpg','UNITY PLAY MODE     /     THE OPEN GALLERY'),(607,n16/'Beyond.jpg','UNITY PLAY MODE     /     PRESS E TO RETURN TO THE MENU')]:
    still(p,x,190,535)
    cap(x,500,535,c)
line(48,540,1094)
for j,(p,t) in enumerate([('steps','A path through the vines'),('question','A name in exchange for directions'),('fork','Niamh hesitates at the fork')]):
    x=48+j*275
    still(ep/(p+'.jpg'),x,568,261)
    txt(x,727,262,t,15.5,'Body')
cap(881,564,260,'EPILOGUE PROTOTYPE')
txt(881,598,258,'The gatekeeper offers to lead Niamh to Oisín if she gives him her name. The prototype leaves her answer open.',17.5)
txt(881,731,258,'Unity sequence pending',15,'Label',green)
end()

pdf.save()
deck.save(dest/'Source'/(name+'.pptx'))




