from pathlib import Path
from docx import Document
from docx.oxml import OxmlElement as el
from docx.oxml.ns import qn
from docx.shared import Pt,Mm,RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH as A
from docx.enum.table import WD_CELL_VERTICAL_ALIGNMENT as VA
from lxml import etree as ET
from zipfile import ZipFile,ZIP_DEFLATED
import sys
root=Path.cwd()
qa=Path(sys.argv[1]);qa.mkdir(parents=True,exist_ok=True)
green='2F5D3A'
def tag(e,n,**a):
 x=el('w:'+n)
 for k,v in a.items(): x.set(qn('w:'+k),str(v))
 e.append(x);return x
def font(r,s=10.5,b=False,c='242E29'):
 r.font.name='Microsoft YaHei';r.font.size=Pt(s);r.font.bold=b;r.font.color.rgb=RGBColor.from_string(c)
 setfont(r._element.get_or_add_rPr())
def setfont(r):
 x=r.find(qn('w:rFonts'))
 if x is None:x=tag(r,'rFonts')
 x.attrib.clear()
 for k in ('ascii','hAnsi','eastAsia','cs'):x.set(qn('w:'+k),'Microsoft YaHei')
 l=r.find(qn('w:lang'))
 if l is None:l=tag(r,'lang')
 l.set(qn('w:eastAsia'),'zh-CN')
def start(title,sub):
 global d
 d=Document(); sec=d.sections[0];sec.page_height=Mm(297);sec.page_width=Mm(210);sec.left_margin=sec.right_margin=sec.top_margin=sec.bottom_margin=Mm(25.4)
 d.core_properties.title=title;d.core_properties.author='妖精丘陵设计组'
 for st in d.styles:
  if st.type in [1,2]:setfont(st._element.get_or_add_rPr())
 setfont(d.styles.element.find('.//'+qn('w:rPrDefault')+'/'+qn('w:rPr')))
 d.styles['Normal'].font.size=Pt(10.5)
 f=sec.footer.paragraphs[0];f.alignment=A.RIGHT;font(f.add_run('妖精丘陵    /    N18–N20    /    '+sub+'      '),9,False,'64786B');tag(f._p,'fldSimple',instr='PAGE')
 p(title,22,True,green,31,4,True);p('妖精丘陵　　2026 年 12 月 24 日　　N18–N20　　'+sub,11,False,'63756A',18,6,True)
def save(name):
 dest=qa/(name+'.docx');tmp=qa/'stage.docx';d.save(tmp)
 with ZipFile(tmp) as zi,ZipFile(dest,'w',compression=ZIP_DEFLATED) as zo:
  for n in zi.namelist():
   data=zi.read(n)
   if n=='word/theme/theme1.xml':
    tree=ET.fromstring(data)
    for t in tree.iter():
     if ET.QName(t).localname in ['latin','ea','cs'] or t.get('script')=='Hans':t.set('typeface','Microsoft YaHei')
    data=ET.tostring(tree,encoding='UTF-8',xml_declaration=True,standalone=True)
   zo.writestr(n,data)
def fmt(a,line=18,after=5,before=0):
 f=a.paragraph_format;f.line_spacing=Pt(line) if line else 1.0;f.space_after=Pt(after);f.space_before=Pt(before);tag(a._p.get_or_add_pPr(),'snapToGrid',val='0')
def p(t,s=10.5,b=False,c='242E29',line=18,after=5,center=False):
 a=d.add_paragraph();fmt(a,line,after)
 if center:a.alignment=A.CENTER
 font(a.add_run(t),s,b,c);return a
def h(t,new=False,minor=False):
 a=d.add_paragraph(style='Heading 2' if minor else 'Heading 1');fmt(a,22 if minor else 29,6,0 if new else 6)
 f=a.paragraph_format;f.page_break_before=new;f.keep_with_next=True
 font(a.add_run(t),13 if minor else 17,True,'3E7B4E' if minor else green)
 if not minor:tag(tag(a._p.get_or_add_pPr(),'pBdr'),'bottom',val='single',sz='6',space='3',color='7FA487')
def table(rows,width=33):
 t=d.add_table(rows=0,cols=2);t.autofit=False;prop=t._tbl.tblPr
 borders=tag(prop,'tblBorders')
 for k in ('left','right','top','bottom','insideH','insideV'):tag(borders,k,val='single',sz=4,color='202C24')
 m=tag(prop,'tblCellMar')
 for k in ('left','right','top','bottom'):tag(m,k,w=100 if k in ['left','right'] else 70,type='dxa')
 for c,w in zip(t.columns,[width,158-width]):c.width=Mm(w)
 for i,row in enumerate(rows):
  r=t.add_row();pr=r._tr.get_or_add_trPr();tag(pr,'cantSplit')
  if i==0:tag(pr,'tblHeader')
  for j,(c,w,txt) in enumerate(zip(r.cells,[width,158-width],row)):
   c.width=Mm(w);c.vertical_alignment=VA.CENTER;tag(c._tc.get_or_add_tcPr(),'shd',fill=green if i==0 else ('EFF3EE' if i%2==0 else 'FFFFFF'))
   a=c.paragraphs[0];fmt(a,16,0);font(a.add_run(txt),10.5,i==0 or j==0,'FFFFFF' if i==0 else '242E29')
def pic(items,cap,w=153):
 a=d.add_paragraph();fmt(a,0,2,5);a.alignment=A.CENTER;a.paragraph_format.keep_with_next=True
 if not isinstance(items,list):items=[items]
 for i,x in enumerate(items):
  if i:font(a.add_run('  '),9)
  if isinstance(x,tuple):
   file,rect=x;left,top,right,bot,tw,th=rect;shape=a.add_run().add_picture(str(file),width=Mm(w),height=Mm(w*(bot-top)/(right-left)))
   sr=el('a:srcRect')
   for k,f in zip('ltrb',[left/tw,top/th,1-right/tw,1-bot/th]):sr.set(k,str(round(f*100000)))
   shape._inline.graphic.graphicData.pic.blipFill.insert(1,sr)
  else:a.add_run().add_picture(str(x),width=Mm(w))
 p(cap,9,False,'58645E',14,6,True)
import csv,hashlib,json,os,re,shutil,subprocess
from PIL import Image,ImageDraw
ep=root/'TechArtAsset/Scenes/Epilogue'
r5=ep/'2026-12-22_R05'
r6=ep/'2026-12-22_R06'
r7=ep/'2026-12-23_R07'
f=root/'ForDesignScreenShot'
n18=f/'2026-12-22_for-epilogue-n18'
n19=f/'2026-12-23_for-epilogue-n19'
n20=f/'2026-12-23_for-windows-build-playthrough-n20'
m=root/'MJ_ref/Slideshow/Epilogue_v1'
t=root/'TechnicalArt'
s=root/'StoryDesign'
refs=t/'references/N20_2026-12-24'
owner=f/'2026-12-23_for-epilogue-n19-feedback'

names=["妖精丘陵_概念设计说明_故事v2.5_2026-12-24","石门之后_设计与试玩_N20_2026-12-24","妖精丘陵_Demo设计与开发实施说明_v2.5_2026-12-24","尾声与雾中巨石阵_提示词与选图_N20_2026-12-24"]
a=n18/'References/Epilogue_N18/1080p'
b=n19/'References/Epilogue_N19/1080p'
def pair(folder,x,y,cap): pic([folder/(u+'.jpg') for u in [x,y]],cap,70)
def shot(x,y,cap):pair(refs,x,y,cap)
def stage(x,y,cap):pair(b,x,y,cap)
def para(x):return x.read_text(encoding='utf-8-sig')
def sec(x):h(x,minor=True)
def prompt(x):p(x,10,False,'38594A',16,6)
def cap(k):
 return m/next(x['relative_to_epilogue'] for x in csv.DictReader(para(m/'process/captures.csv').splitlines()) if x['key']==k)
def grid(k):return m/('Epilogue_'+k+'_grid_capture.png')
def begin(title,sub):start(title,'设计组　'+sub)
start('石门之后，谁还会叫我的名字？','概念设计说明　故事 v2.5　／　设计组')
h('1. 找到路以后')
p('妮芙已经能自己找路了。她在意的是，路的那头还有没有人在等她。读这份主线修订稿时，请把玩家见过的线索和作者知道的真相分开。')
pic(b/'Question.jpg','图 1　贵族问名。N19 工作站实机，画面没有选择按钮。',132)
h('2. 两个女孩知道的事')
p('奥伊芯替妮芙保管铁十字，给它编了红绿缠绳。现在妮芙只找到了断掉的绳子。玩家检查挎包时，能从这点小事读出她为什么愿意走进古墓。')
table([('线索','在朋友眼里意味着什么'),('断绳','铁回到了妮芙手里。编绳的人在哪里？'),('银簪与短瓣','她认得朋友的花。相似的花形给了她猜想。'),('两枚半心扣','两人各自带着一半。重逢时才有合在一起的机会。')])
h('3. 同一枚铁，三次托付',True)
shot('104','91.5','图 2　两人之间的铁十字与挎包里的断绳。N20 录像 01:44、01:31.5，按故事时间排列。')
p('女王把能抵御弗魔族的铁交给守门贵族奥格玛。奥格玛把它和使用方法一起托付给人类媒介。千年以后，媒介的后人妮芙又把它交到朋友手里。每一次托付，都让接受它的人承担了一份信任。')
h('4. 谁在守门')
table([('人物','给编剧和关卡设计的动机'),('奥格玛','与第一代媒介交换真名，以欧甘文字缔约。失去铁的保护，回程遭普卡之首诱杀。'),('普卡之首','投靠弗魔族，冒充贵族。想借钥匙开门，夺走媒介的名字以阻止重订。尚未得手。'),('荆棘女王','希望两界仍有边界。让掌握钥匙的女孩沉睡，能让门关着，也让朋友失去彼此。'),('妮芙与奥伊芯','媒介后人是锁。奥格玛留下的钥匙符文选中奥伊芯。两个女孩都想回家。')])
sec('4.1　把真相留到有证据的时候')
p('受控制者畏铁，自由的妖精会敬畏圣物而让路。缩手只值得怀疑。在第二章让贵族露出原形，会抢走女妖和女王各自提供证据的时刻。')
h('5. 从黄昏走到黎明',True)
table([('章节与地点','这一程解决什么，下一程留下什么'),('一　S1','古墓在黄昏打开。奥伊芯离开，妮芙追去。森林拾铁，见荆棘退让。谁为她打开了门？'),('二　S2–S4','入口调查，进石廊，拾簪、拾花、触墙、找字、开门。门后看见贵族缩手。听到问名，想到朋友。'),('三　S5–S7','雾中巨石阵、枯萎森林、哀歌之谷。追查散落的字，辨别妖精对铁的反应。女妖为死去的奥格玛哀哭。'),('四　S8–S9','穿过地下璀璨神域，到荆棘女王之庭。女王从铁和妮芙用铁的手法认出故人的传承，停战，逼出冒名者。'),('五　S10','阻止普卡之首与弗魔族。若重订得成，两人一起回家。用黎明回应开头的黄昏。')])
pic(b/'Stones.jpg','图 3　N19 石阵预告。中央背影已选定。第三至五章仍属完整游戏设计。',132)
p('可玩路段停在 S3。S4 用尾声讲述。预告让人看见这趟寻找还在继续，没有交代她走过哪条岔路。第三章可以直接从雾里的文字写起。')
h('6. 三种不同的危险',True)
shot('248','270','图 4　落花与石壁。N20 录像 04:08、04:30。玩家手里的物证和墙记住的事各有边界。')
table([('谁在变化','叙事边界'),('妮芙的牵挂','两界重叠时，脚能先踩住未显形的石板。存在耗尽时暂忘朋友的设计仍保留，物证继续在包里。'),('名字的约束','千年前有人交换真名缔约。此刻贵族提出要求。想到后果不会封印能力、减少存在上限或改变称呼。'),('朋友的同化','自画像里的花暗示危险。沉睡时仍可救回。完全花化是可能的终点，短瓣红花无法证明它已经发生。')])
h('7. 哪些结局仍然成立')
p('女王可以用留住奥伊芯来保全边界。普卡得逞的旧条件仍是失名且反制失败。现在没有在石门旁产生这个结果。将来要走这条线，须先写出足够的因果。')
p('重订需要文字、名字和铁，也需要女王认出奥格玛的手法。妮芙重写法典，女王代签，奥伊芯用钥匙锁门。半心扣合一，两人重新系好缠绳。欧甘文字约束普卡的真名。若日后文字再现，契约可能又出了问题。')
h('8. 故事设定　｜　第二章修订',True)
chapter=para(root/'STORY_BIBLE.md').split('## 8.14　',1)[1].split('## 8.13　',1)[0]
for i,line in enumerate(chapter.strip().splitlines()):
 if i==0:sec('8.14　'+line)
 elif line.startswith('### '):p(line[4:],11.5,True,'79592D',19)
 elif line:p(line)
pair(a,'Fork','Flower','图 5　N18 实机。岔路上是她的心声，红花是留给观众的线索。')
p('续读　故事主档 §8.1–13 收录契约、民俗对照与石廊记忆。旧稿的交名、拒绝和书写姓名方案见 v2.5 归档。是否再提问名可留给以后的创作。',10)
save(names[0])

begin('石门之后　｜　设计与试玩','N20　／　试玩观察')
h('1. 让玩家先认出那朵花')
p('先让试玩者自己走一遍。等回到菜单，再请对方说一说在哪一刻开始担心奥伊芯。下方的时码可用来回看，不必提前告诉玩家要找什么。')
shot('333.8','248','图 1　N20 录像 05:33.8、04:08。先对照银簪详情与拾花卡，再回看远处的花。')
pic(b/'Flower.jpg','图 2　N19 实机。两边的岩壁只露出一部分，短瓣留在画面下方的光里。',123)
p('若把两块石头完整地立在空地上，视线容易停在两座石碑上。现在石头把视线引向花。观众看见一个熟悉的缺口，却还不知道该替谁害怕。')
h('2. 先给一个动作，再给一个问题',True)
stage('Glint','Withdraw','图 3　N19 实机。对照胸前亮点和贵族的手。铁始终在场。')
p('“Welcome.” He held out his hand. 伸手看上去很自然。等铁面反了一点光，贵族却退缩了。即使关掉声音，观众也应当看出衣袖前面少了什么。')
stage('Question','Flower','图 4　N19 实机。问名时的眼神，和后来没有得到回应的呼唤。')
sec('2.1　他许诺的是什么')
p('妮芙已经穿过藤蔓。只有朋友的下落还没有着落。贵族此时问她愿不愿给出名字，这句话才有分量。眼神从专注变成茫然，应当落在问名这一拍。')
sec('2.2　她在问谁')
p('“If I give him my name… what will you call me?” 她想到朋友以后该怎么叫她。保留 him 和 you 的区别，能让读者听出这句话是说给谁的。')
h('3. 读到哪里，停在哪里',True)
pair(a,'FirstThought','Fork','图 5　N18 工作站回传。先出现左句，再读右句。两边都没有选中态。')
table([('N20 回看','请先听试玩者复述，再按需要追问'),('04:17–04:31','触墙之后你又回到了哪里？你觉得墙上的两个女孩是谁？'),('05:46–06:00','石牌是按找到的次序放进去的吗？过门时你还想按哪个键？'),('06:13–06:20','那个人做了什么？你最先注意到的是声音、手，还是她的表情？'),('06:28–06:38','岔路上的两句话分别在问谁？看见花时，你想起了什么？'),('06:41–06:44','你在最后一张图里找到了谁？还有什么事想知道？')])
stage('Title','Stones','图 6　N19 实机。黑幕结束这一段叙述，再给一眼更大的世界。')
p('记录原话和第一次停顿的时码。单列误以为必须作答、误以为朋友已变成花、把石阵当成新关卡的反应。工作站已跑通流程，这些理解仍需真人试玩。')
save(names[1])
begin('Demo 设计与开发实施说明','v2.5　／　开发与反馈')
h('1. 从一次完整运行开始')
p('N20 在 Windows 独立播放器中从 Start 跑到回菜单。以下按这条路线复查。先解压整个 Win64 包，保留程序旁的 TheFairyHills_Data、MonoBleedingEdge 和 DLL，再打开 TheFairyHills.exe。')
h('2. 收集与回看')
shot('91.5','233.8','图 1　N20 录像 01:31.5、03:53.8。先查断绳，再看已解锁的两段记忆。')
table([('录像时码','操作与预期'),('00:41–01:22','方向键或 A、D 移动，Shift 走，空格跳。E 推门，在林中拾铁。'),('01:30–02:02','G 打开挎包，鼠标查物件，G 返回。荆棘前用 Q，看完记忆再看破障。'),('02:27–03:28','E 调查石刻和脚印，比较两份笔记。进入石廊，跨过黑沟，拾银簪。'),('04:04–04:31','拾花后触墙。白场退回壁画，包内花与记忆各一，石牌仍为零。'),('04:44–05:38','E 查看十字刻痕，Q 显路。依次取得下一、下三、上二，核对图案及可用数。')])
p('记录的是一条熟悉路线的运行样本。初见读速、跳跃失误后的恢复及不同设备上的表现需要分开测。')
h('3. 从嵌字到问名',True)
sec('3.4　石廊尽头的欧甘门')
shot('347','359','图 2　N20 录像 05:47、05:59。门题与左门打开后的状态。')
p('左右选牌，E 按上二、下一、下三嵌入。收集数仍是三，可用数归零。实际穿过门时才进尾声。')
block=para(root/'DEMO_IMPLEMENTATION_PLAN.md').split('### 5 石门之后',1)[1].split('## 4. 系统规格',1)[0]
sec('3.5　石门之后'+block.splitlines()[0])
table([[v.strip() for v in l.split('|')[1:-1]] for l in block.splitlines() if l.startswith('|') and not l.startswith('|---')])
sec('3.6　未完待续与重新开始')
p(block.split('### 6 未完待续与重新开始')[1].strip())
h('4. 三处过渡，各自落在哪里',True)
stage('Palm','Returned','图 3　N19 回传。掌间射线结束后全白，再显出原地的炭画。')
p('触墙回忆用 0.60 秒到白，再以 0.70 秒回到现场。回到可操作状态，检查 E 能否再次播放，别把它接到下一张幻灯片。')
stage('DoorFade','Vines','图 4　N19 回传。穿门后以门光里的橄榄绿遮住加载。')
p('门后用 0.50 秒淡入 #91926B，遮满再换场，0.65 秒显出藤蔓。过门时收起玩法界面，保留核心对象。首幅停留后向石阶推进，倍率约 1.83。')
stage('FlowerFade','Title','图 5　N19 回传。花和文字共同退场，黑幕上只留未完待续。')
p('花淡黑 0.90 秒。标题 2.70 秒，石阵 3.60 秒，末尾 0.65 秒淡黑。石阵后只返回一次主菜单。')
h('5. 声画与操作的回归检查',True)
table([('版本','证据能说明什么'),('R06　35.70 秒','负责人认可有声样片。解决网页参数入口打不开的问题时，另给独立 HTML 和 MP4。'),('N18　工作站','五段叙述已接入。早版进门黑场与直接回菜单的做法由 N19 更新。'),('R07　51.2 秒','含前导的设计剪辑。原森林占位换成雾中石阵，确认中央背影 v3。'),('N19　52.57 秒','前 5 秒从祖先记忆回墙，再剪到门前。09.50 起音乐，51.56 回菜单。'),('N20　06:53.767','正式独立播放器的一次连续通关。只在此录像使用第 1–2 页的关卡时码。')])
sec('5.1　听清缩手的一拍')
p('采用 At the Edge of the Wood。原曲 8–39.8 秒接 57–62 秒，交叠 1.1 秒。原曲约第 20 秒的转折在剪辑约第 12 秒。看 N19 录像的 21.88–23.42 秒，先有铁光，再见缩手。片尾让音乐随花退尽。')
sec('5.2　走一次快进，再走一次重开')
p('自然播放后再测手动推进。持续按住空格穿过标题与石阵，松开重按，检查一次只进一页。在标题、石阵分别按 Esc，确认只回一次菜单。再按 Start，检查旧按键、声音和 HUD 有没有留到下一轮。')
shot('402.5','405','图 6　N20 录像 06:42.5、06:45。检查石阵与菜单交接。')
h('6. 构建交付与未决项',True)
p('工作站 06 使用 Unity 6000.3.24f1、Windows x64、Mono 和 13 个启用场景。N20 使用当时的工作区，含 N16–N19 本地改动。仅凭 947d1fd 无法复现这次构建。')
table([('检查','交接要求'),('构建','报告记录 0 错误、486 条警告。460 条 ConvGeneric、25 条 Sentis、1 条管线配置。通关未遇阻塞。'),('录像','从解压后的程序开始。定时键鼠操作，原速无剪辑。1080p、30 fps、12,413 帧，系统回录立体声。'),('文件位置','Unity 工程内 Docs/References/N20_Windows 保存工作材料。设计端使用专门的回传文件夹。'),('动态字体','只跳过已核实的自动缓存差异。检查源字体、回退、材质与人工设置，不整类忽略，也不强制还原。'),('发布前','分别核对工程和设计仓状态、LFS 实体、压缩包与录像校验值。另测冷启动和从未运行过的机器。')])
sec('6.1　仍需复查')
p('首次查看圣物时，滚轮没有明显移动列表，点击滚动条后找到了银簪。请分别测试滚轮和拖动。工作站另报图形队列查询失败、退出时缓冲区回收及资源未释放。只测过一台机器。')
sec('6.2　提交包的阅读入口')
p('打开 Windows 游戏、完整录像或作品集时，使用提交包内的相对入口。复制整个文件夹后再测一次。浏览器能浏览目录、系统文件管理器能定位文件、游戏能启动，三项分别记录。Windows 构建不能作为 Mac 运行证明。')
sec('6.3　继续开发时保留什么')
p('可玩进度到 S3，S4 是演出，S5 是余韵。让下一章从调查文字继续即可。正式接入续章时再决定菜单与存档如何衔接。复测表、任务单、回传目录和校验值见 N20 技术索引。')
save(names[2])

begin('尾声与雾中巨石阵　｜　提示词与选图','附录 B · 第 7 章')
h('1. 让两张画说清同一条路')
p('给分镜和合成人员。以下四格来自制作回图，英文按准备稿或界面实录标明。每次只改一个问题，先用螺旋、碎石和地面确认机位。')
pic([grid('A_stairs_r03'),grid('A_vines_r01')],'图 1　MJ 回图。左为石阶 r03，右为垂藤 r01。两组均取右下 U4。',68)
sec('1.1　先锁住石阶')
prompt('“'+para(m/'Epilogue_A_stairs_r03_discord_prepared.txt').split('Hanging ivy')[0].strip()+'”')
p('石阶 r03 准备稿节选。把地面写平，台阶曾跟着消失。把七级不规则的短阶写回画面，选窄光口。藤蔓另生，只借中段遮住台阶，保留左边的石纹。')
pair(r6/'checks','vines-720','steps-720','图 2　R06 设计试排。螺旋位置稳定，显路时观众才认得原地。')
h('2. 人物先对脸，再对动作',True)
pic(cap('noble'),'图 3　设计对照。贵族第一组 U2 同一张脸。伸手与收手共用披风外轮廓。',116)
p('单独生成第二个动作，眉眼和披风很容易跟着换。保留一个头肩层。手掌从披风下方伸出，收手时藏起前臂。V 领内侧压暗到 #2B2618。')
sec('2.1　局部参考要和目标部位相同')
pic([cap('niamh'),cap('ink')],'图 4　负责人回图。大头短身和光滑发卷偏离 OP01，均未定稿。',54)
p('给脸取眼睑、发梢的笔触，给衣服取披风边和排线。先放大看线端，再放回对话框比较。用草坡试过的笔触无法替代脸部取样。R03 的 N1、N2 仍按试词保存。')
h('3. 停止重画的时机',True)
pair(r6/'checks','welcome','question','图 5　R06 合成检查。胸前保留铁十字，问名才变眼神。')
p('重新画手，手指与前臂显得过长。缩短手脚又破坏比例。既然对话只看到胸前，就让手垂到画外，保留 OP01 母版，局部调低银灰眼的亮度，换眉眼、口形和胸前吊坠。')
sec('3.1　路口和石间的两种留白')
pic([cap('fork'),cap('flower')],'图 6　MJ 四格。岔路选左下 U3，花选右上 U2。两张图的任务不同。',68)
pair(r6/'checks','flower-wild','flower','图 7　R06 检查稿。比较野花与发簪短瓣。最终版本以 N18 交付图为准。')
p('路口两侧留给前后两句心声，不放妮芙、箭头或亮路。红花前景避免完整对立的两块石碑。保留 U2 裁边岩壁和花茎，把短瓣方向与发簪对照。')
h('4. 石阵怎样从写实回到钢笔画',True)
pic([cap('photo'),cap('simple')],'图 8　制作对照。草坡看起来像照片，简化稿又少了石面细节。',68)
p('早期概念图只用于说明石头的空间关系。另取游戏石廊作笔触参照。让画面先回到银灰和青绿，再处理局部缺口，别把整片草地都写成写实纹理。')
pic([cap('strong'),cap('subtle')],'图 9　同一方向的两次试验。左为直接 V1，右为 U1 的轻微变体。',68)
sec('4.1　把“丰富细节”改写成具体落笔位置')
prompt('“On the tall stone, a chipped corner exposes a pale sloping face. A fine black crack runs from that chip and disappears around the edge.”')
p('Remix r05 文本节选。强变体把天光推到黄褐，轻变体保住冷雾但石面依旧单薄。把裂缝始点、边缘转折和刻槽的明暗交代清楚，避免增加杂物。')
h('5. 从方图扩成横幅',True)
pic([cap('remix_grid'),cap('reframe')],'图 10　Remix 四格与网页 Reframe。用右下 U4，在左侧多留地面。',70)
prompt(para(m/'process/Reframe_edit.txt').strip())
p('网页 Edit 实录。虽然结尾要求空景，四张左下都出现了人物。前文提到了行人，下一次可只写空地和碎石。该改写尚待试验。')
pic(cap('result'),'图 11　扩图结果。取右上 U2，左下 U3 留档。',102)
pic(r7/'S5_final/S5_compare_v2_v3.jpg','图 12　R07 设计比较。右侧中央背影 v3 获选，已见于 N19 和 N20。',144)
p('用同图地面盖掉陌生人和足迹，另做脚影。背影沿用显路一镜，约占画高一成。先在缩图里找人，再放大查脚底接缝。')
save(names[3])
