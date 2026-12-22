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
 f=sec.footer.paragraphs[0];f.alignment=A.RIGHT;font(f.add_run('妖精丘陵    /    N17    /    '+sub+'      '),9,False,'64786B');tag(f._p,'fldSimple',instr='PAGE')
 p(title,22,True,green,31,4,True);p('妖精丘陵　　2026 年 12 月 22 日　　N17　　'+sub,11,False,'63756A',18,6,True)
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
def img(folder,n):return folder/(n+'.jpg')
f=Path('ForDesignScreenShot')
def unit(slug,key):return f/('2026-12-22_for-'+slug)/'References'/key
a=unit('s3-section2-n15','S3_Section2_N15')
b=unit('s3-section2-n16','S3_Section2_N16')
c=unit('niamh-silver-eyes-n17','Niamh_SilverEyes_N17')
ey=Path('TechArtAsset/Scenes/S3_TombCorridor/2026-12-20_section2_r01/R12/Eyes')
def pair(folder,left,right,cap,w=70):pic([img(folder,left),img(folder,right)],cap,w)
def eye(k,x,y,w,h):
 return (c/(k+'.png'),(x-w//2,y-h//2,x+w//2,y+h//2,1920,1080))
def sub(t):h(t,False,True)
start('花落石廊与妮芙的银灰瞳','设计与试玩')
h('1. 先让玩家看清下一步')
p('在先祖壁画前，妮芙收走了蓝色的里火。火焰可以消失，玩家仍得看得见她的脸、披风和落脚点。补光沿着她经过的位置布置，洞壁保持暗青，金色只用来指示十字与可踩的浮石。')
pair(b,'BeforeFill','AfterFill','图 1　壁画前收火后的同机位。左侧关闭新增灯光，右侧开启。来源为 N16 补光对照。')
sub('1.1 同一段路，先看全貌再找落点')
table([('位置','试玩时看什么'),('壁画至石碑','沿下层向右，留意金发和披风在暗处是否仍有层次。重进时收过的里火只留下余光。'),('石碑前按 E','胸前金光传到刻痕，两幅故事画之后看见四块浮石。此时先让玩家记住方向，石板还不能踩。'),('视角停稳后按 Q','离自己最近的有效石板亮起金边。向左逐级跳回，转身时看鞋底与板沿，检查两者能否分辨。'),('石字与石门','沿路收齐 1、3、2。开门按 2、1、3 嵌入，错选不扣。')])
sub('1.2 回看路线')
p('先看 N15 连续录屏第 48 至 63 秒，观察传光与全景。再看 N16 石廊录屏第 9 至 38 秒，比较收火后和四次落地时的亮度。两段录像起点不同。')
h('2. 走过石门，画面停在哪里',True)
p('门扇带着三个石字从柱子前方滑向左侧。妮芙穿过门槛后，画面停在上层门口。背景柔化，人物和胸前的金光一起隐去，留下清楚的返回提示。')
pair(a,'Half','Open','图 2　门扇滑动中和完全打开时的位置。来源为 N15 上层实机原帧。')
pic(b/'Beyond.jpg','图 3　N16 临时结束页。现场背景已模糊，文字保持锐利。',122)
sub('2.1 松开按键，再回到主菜单')
table([('操作','当前工程应有的反应'),('按住 E 穿门','停在 Beyond the stone door。移动、跳跃、背包、铁脉冲和 Esc 均不会带走这一页。'),('松开再按 E','按提示 Return to the main menu 回主菜单。进入设置再返回，选 Start 可以重新开始。')],36)
p('N16 开门录像第 7 至 13 秒可检查停留和返回，第 24 秒附近可见重新进入村庄。门响与音乐的平衡、按键手感仍需实际试玩。')
h('3. 妮芙的眼睛在六个画面里要看起来自然',True)
p('章卡已经换上灰白眼原画，近景里仍有一大片高亮。新版保留眼神里的小反光，压低虹膜中部和下沿的亮度。看远景时，眼睛应融入脸部。看章卡时，原有暗幕下仍能辨认视线。')
pic([eye('OP01',792,257,352,198),eye('Astray',792,257,352,198)],'图 4　同一张草地插画在对白与章卡中的表现。N17 原工程截图局部。',70)
pic([eye('FP01',613,425,352,198),eye('HM02',646,490,352,198)],'图 5　左为托付铁十字，右为画簪。N17 回忆首播截图局部。',70)
sub('3.1 怎样对照首播与回看')
table([('录像','画面与定位时间'),('序章','6.51 秒看草地对白，11.29 秒看村口追跑，14.18 秒看章卡。另有 720p 追跑与章卡原帧。'),('森林','17.22 秒首次托付，29.09 秒从背包回看。注意另一侧奥伊芯的棕色眼睛。'),('银簪','画簪在 4.39 秒和 10.13 秒，戴簪在 5.82 秒和 11.76 秒。每组前者为首播，后者为回看。')])
p('五张原画覆盖六处显示。负责人已选定银灰稿，工作站已在原工程复看。负责人看过 N17 实机效果后确认银灰瞳可以保留。')
save('design')
start('石廊返修与银灰瞳接入','开发与反馈')
h('1. 壁画前的顿挫与补光分开查')
p('先看角色每帧走了多远，再看相机有没有跟上。N15 的平地测试中，角色速度约为每秒 5.6 个单位，镜头却经常停几帧再追上。修改点只在石廊第二节的水平跟随取样。')
sub('1.1 为什么平均帧率不够')
table([('原工程复测','跟随区内的结果'),('修改前','左右两个方向约 89% 的帧没有相机位移。每帧位移的第 95 百分位均为 11.20 像素。'),('修改后','向右为 1.33 像素，向左为 1.28 像素，静止帧均为零。角色横坐标稳定在 960 像素。'),('测试范围','1080p，关闭录制，固定物理步长 0.02 秒，刚体插值。仅比较跟随区，边界处镜头自然停下。')],36)
p('帧间隔的第 95 百分位仍在约 2.3 毫秒。若只看帧间隔，就会漏掉镜头一停一跳的问题。取样依据见 N15 的 Before、After 与 Camera 三份表。')
sub('1.2 让蓝光照到人物，保留暗处的岩壁')
pic(b/'Board4.jpg','图 1　第四次着陆。N16 游戏视图，人物与金色板沿同时可见。',108)
p('妮芙使用受光材质，墙面和浮石沿用不受光材质。第二节的补光不会提前显示隐藏板。四个里火各自保留拾取判定，收后余光倍率为 0.32。')
h('2. 补光位置与穿门时的清理顺序',True)
p('工作站在第二节入口一次创建八盏固定灯和一盏领口跟随灯。以下位置是局部坐标，横向加 64 得世界坐标。九盏灯均为全向，RGB 为 95、220、255，衰减 0.7，关闭阴影。')
table([('位置','局部坐标、强度与内外半径'),('壁画、通道','壁画 (19.5, 1.4)，强度 0.31，半径 0.7 / 5.4。通道 (23.6, 1.7)，强度 0.23，半径 0.7 / 5.0。'),('十字石碑','(32.84, 2.2)，强度 0.31，半径 0.8 / 5.4。'),('四板和上层','(30.2, 3.6)、(24.55, 5.15)、(18.55, 6.7)、(12.55, 8.25)、(4.325, 9.8)。强度各 0.24，半径 1.0 / 5.5。'),('领口','在 LateUpdate 跟随插值后的领口。强度 0.60，半径 0.85 / 2.65。离开第二节时清理。')],33)
p('壁画前静止、关闭录制，交替测四个 1.7 秒窗口。关灯时帧间隔第 95 百分位为 2.470、2.467 毫秒，开灯时为 2.416、2.414 毫秒。只能说明该点未见明显额外开销。')
sub('2.1 截图前先固定机位并隐藏角色')
table([('时刻','N16 的行为与验证'),('7.60 秒','门槛触发一次，速度归零。锁输入并收起界面，隐藏角色、跟随灯和十字特效。保持上层相机，帧末取景。'),('结束页','缩小到原分辨率的 1/16，双线性放大并压暗。标题 74 号，位置 (0, 38)。提示 30 号，位置 (0, −65)。'),('12 至 24 秒','松开后新按 E。菜单加载完成再交接听音组件。回到菜单时仅有一个监听器和一个事件系统，重新开始后村庄无石廊补光。')])
sub('2.2 复查早期异常')
p('第一次取景时镜头掉回下层，早期返回菜单时还出现短暂的听音空档。修后在 1080p 和 720p 都完成返回和重开。N16 留有一次采集脚本错误和四条警告，末次复测没有新增玩法异常。')
h('3. 五张贴图如何覆盖六个画面',True)
p('N16 将章卡引用指回草地对白的同一张图。N17 保留原路径与导入标识，写入已确认的第三版图像。工程文件名仍以 v2 结尾，核对版本时看文件内容和校验值。')
table([('素材','检查真正读图的位置'),('OP01、OP03','序章数据中的首幅图和章卡共用 OP01，追跑用 OP03。标题保留原亮度的 64%，停留 3.5 秒，淡出 1 秒。'),('FP01','铁十字首次剧情和背包都读取 FirstIronPulseStory。退出回看后，焦点应留在铁十字。'),('HM02、HM03','生成器仍有 R08 备用图。场景启动后，程序以 S3_HairpinReplay 的两页覆盖备用图。必须在运行中核对两次读取。')],36)
pic([eye('HM03',681,421,352,222),eye('ReplayHM03',681,421,352,222)],'图 2　戴簪首播与背包回看。来源为 N17 的 HM03 与 ReplayHM03 原帧局部。',70)
sub('3.1 接入后怎样交还')
p('先备份五张旧图与各自的元数据。导入后对照 AssetMapping.csv、PixelCheck.json 和实际截图。只允许妮芙眼层范围内的颜色发生变化，画布、透明度、奥伊芯和导入标识均应保持。')
table([('交付记录','已核实的范围'),('N15','Unity 已发布至 947d1fd，137 个不同的 LFS 对象已独立下载核对。'),('N16、N17','两轮保留在工作站本地。N17 交还时为编辑模式主菜单，0 错误、0 警告。')],33)
p('N17 银灰瞳实机效果获负责人认可。模拟输入分段复测未覆盖独立构建、全程人工通关或最终听感。')
save('dev')
start('妮芙的银灰瞳与局部试色','附录 B 与提示词第 7 章增补')
h('7.1 先分清是用错图，还是画得太亮')
p('草地对白里是灰白眼，接着出现的章节标题里却是绿色。两处本应使用同一幅画。先追查章卡实际读到的贴图，N16 让两处共用草地原画。之后的六张反馈才集中在一个问题上，虹膜下半部太白。')
pic([(ey/'Niamh_Silver_R12.png',(170,114,574,282,1020,1250)),(ey/'Niamh_Silver_R12.png',(584,114,988,282,1020,1250))],'图 1　R12 设计对照局部。左为灰白稿，右为银灰稿。上眼线和细反光保留。',70)
sub('7.1.1 给试色限定一个任务')
p('只给眼部小图，写清要改变的明暗关系、保留的笔画和不能新增的形状。以下是发给 ImageGen 的英文节选。完整记录在本册末尾列出的文件中。')
p('“Change only the two pale irises from chalky white to moderately darker, soft, muted silver grey. Upper half shadow pewter, medium neutral cool soft silver grey midtone around #82858A and lower half light softly reflective silver grey about #9CA0A5.”',10.5,False,'394E3E',17)
table([('观察','下一步'),('颜色偏绿','查读图路径。对照章卡与正文的资源标识，保留播放时的暗幕。'),('眼睛泛白','对比虹膜中部、下沿与眼中细小反光。参考色只传达目标，不用色块覆盖渐变。'),('当前造型已定','沿用分层母版，只调整妮芙的眼层。保留奥伊芯的棕瞳、角色轮廓和睫毛。')])
sub('7.1.2 什么时候停止 MJ 试画')
p('此前传光与显路的 MJ 试稿均未替换入选画面。本轮只评估眼色。重新生成整图会同时改变眼形、发束和笔触，使比较失去依据。本轮没有新增 MJ 作业。色样、正式母版和游戏截图分别留存。')
h('附录 B　五套母版与六处显示',True)
p('制作时从 R05 的 v2 分层原件另存。PhotoCraft 只选妮芙眼层，主曲线输入 165 输出 127，输入 204 输出 161，输入 245 仍有 235。导出 PNG 与分层 PSD，重新打开，核对图层顺序与合成像素。')
table([('素材','变化像素、中间调降幅及复查重点'),('OP01 草地','2,114 个，20.1%。与 ASTRAY 章卡共用，等暗幕停稳再看。'),('OP03 追跑','264 个，19.6%。在 720p 的村口远景里检查眼神。'),('FP01 铁十字','3,945 个，21.1%。比较奥伊芯的棕瞳是否保持。'),('HM02 画簪','38,563 个，20.8%。检查两眼的细反光与眼线。'),('HM03 戴簪','12,622 个，20.9%。对照首播与背包回看。')],37)
p('表中降幅只统计发生变化且原绿色通道值在 81 至 224 的像素，比较该通道的平均值。五张图眼框外与透明度的变化均为零。这组数据只适用于这些稿件。')
pic([eye('HM02',646,490,352,198),eye('ReplayHM02',646,490,352,198)],'图 2　N17 工作站原帧。左为画簪首播，右为背包回看。',70)
sub('B.1 从原词追到屏幕')
p('在设计仓的 MJ_ref / Slideshow / 2026-12-22_SilverEyes_N17 中，OP01_ImageGen_submitted.txt 保存实发词。石廊第二节 R12 / Eyes 中的 verified.json 记录每图的尺寸、图层、范围与校验值。')
p('工作站 N17 的 AssetMapping.csv 记录 v3 内容对应的 v2 路径。Feedback.md 收录首播、回看及各自时间点。模拟输入已完成，负责人已认可 N17 实机眼色。')
save('prompt')
