from PIL import Image, ImageDraw, ImageFont, ImageFilter
import numpy as np
A='site/assets/'; F='/home/claude/fontdl/rp/package/files/readex-pro-'
for n in ['nidus-mark-white','nidus-logo-white','nidus-mark','nidus-logo']:
    im=Image.open(A+n+'.png'); im.thumbnail((600,600),Image.LANCZOS); im.save(A+n+'.webp',quality=90,method=6)
    im.save(A+n+'.png',optimize=True)
W,H=1200,630
def bg():
    yy,xx=np.mgrid[0:H,0:W].astype(np.float32); c=np.zeros((H,W,3),np.float32)+np.array([10,7,20])
    for cx,cy,r,col,a in [(1000,80,420,(162,55,155),.75),(120,640,380,(36,85,94),.6),(700,600,300,(91,35,168),.5)]:
        g=np.exp(-((xx-cx)**2+(yy-cy)**2)/(2*(r/1.6)**2))[...,None]; c=c*(1-g*a)+np.array(col)*g*a
    return Image.fromarray(c.clip(0,255).astype(np.uint8)).convert('RGBA')
por=Image.open(A+'walaa-ibrahim.jpg').convert('RGBA').resize((440,550),Image.LANCZOS)
m=Image.new('L',por.size,0); ImageDraw.Draw(m).rounded_rectangle([0,0,439,549],radius=40,fill=255)
ImageDraw.Draw(m).ellipse([0,0,439,439],fill=255); ImageDraw.Draw(m).rectangle([0,0,439,220],fill=0); ImageDraw.Draw(m).pieslice([0,0,439,439],180,360,fill=255)
mark=Image.open(A+'nidus-mark-white.png'); mark.thumbnail((54,54))
for L in ['en','ar']:
    im=bg(); d=ImageDraw.Draw(im)
    im.paste(por,(W-440-70,40),m)
    d.rounded_rectangle([W-440-70,40,W-70,590],radius=40,outline=(255,255,255,50),width=2) if False else None
    fb=lambda s:ImageFont.truetype(F+('arabic' if L=='ar' else 'latin')+'-700-normal.woff',s,layout_engine=ImageFont.Layout.RAQM)
    fm=lambda s:ImageFont.truetype(F+('arabic' if L=='ar' else 'latin')+'-500-normal.woff',s,layout_engine=ImageFont.Layout.RAQM)
    if L=='en':
        x=70; anc='la'
        lines=[('MARKETING CONSULTANT · DUBAI · SHARJAH',fm(22),(201,190,219),70),('Walaa Ibrahim',fb(74),(255,255,255),118),('Strategy first.',fb(56),(255,255,255),232),('AI as the tool.',fb(56),(234,143,203),300),('Founder, Nidus Marketing · Arabic & English',fm(24),(201,190,219),420)]
    else:
        x=W-440-70-50; anc='ra'
        lines=[('مستشارة تسويق · دبي · الشارقة',fm(26),(201,190,219),70),('ولاء إبراهيم',fb(78),(255,255,255),112),('الاستراتيجية أولاً.',fb(54),(255,255,255),236),('والذكاء الاصطناعي أداة.',fb(54),(234,143,203),310),('مؤسِّسة Nidus Marketing · عربي و English',fm(26),(201,190,219),430)]
    for txt,f,col,y in lines:
        d.text((x,y),txt,font=f,fill=col,anchor=anc,direction=('rtl' if L=='ar' else None))
    # pink dot accent + mark
    mx = 70 if L=='en' else x-54
    im.alpha_composite(mark,(mx,520))
    d.text((mx+70 if L=='en' else mx-16,532),'walaa-ibrahim',font=fm(22),fill=(154,141,177),anchor=('la' if L=='en' else 'ra'))
    im.convert('RGB').save(A+f'og-{L}.jpg',quality=88)
print('ok')
