"""Render an agent-designed city skyline. Optional dependency: Pillow >= 10."""
from pathlib import Path
from PIL import Image, ImageFont, ImageDraw
import argparse
import json
import math

parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument("city", help="Paris, London, Milan or an agent-designed JSON file")
parser.add_argument("--name", required=True)
parser.add_argument("--role", required=True)
parser.add_argument("--command", required=True, help="Display only. Never executed.")
parser.add_argument("--handle", required=True)
parser.add_argument("--motion", choices=["still","calm","classic","cinematic"],default="cinematic")
parser.add_argument("output", type=Path)
parser.add_argument("--font", help="Path to a monospace font with the required glyphs")
args = parser.parse_args()
catalog = Path(__file__).resolve().parents[1] / "assets/cities"
key = args.city.strip().casefold()
key = {"milano":"milan", "londra":"london", "parigi":"paris"}.get(key,key)
if key in ("paris", "london", "milan"):
    source = catalog / (key+".json")
elif args.city.endswith(".json"):
    source = Path(args.city)
else:
    parser.error("Design a city JSON first. See references/cities.md")
scene = json.loads(source.read_text(encoding="utf-8-sig"))
city = scene["city"].strip()
name = args.name.strip().upper()
role = args.role.strip().upper()
cmd = args.command.strip()
user = args.handle.strip()
if not all((name, role, cmd, user, scene["skyline"])):
    parser.error("Provide the approved public fields and a skyline for this city")
suffix = ".png" if args.motion == "still" else ".gif"
if args.output.exists() or args.output.suffix.lower() != suffix:
    parser.error("Choose a fresh .png path for still or .gif for animation")
cyan = "#55f7ef"
pink = "#ff48ac"
bg = Image.open(Path(__file__).resolve().parents[1] / "assets/neon-sky.png").convert("RGB")
pen = ImageDraw.Draw(bg)
for action in scene["skyline"]:
    kind, color, *coords = action
    if len(coords) % 2 or not all(636 <= x < 1200 and 0 <= y <= 202 for x,y in zip(coords[::2],coords[1::2])):
        parser.error("Skyline outside the art area")
    if kind == "polygon":
        pen.polygon(coords, fill=color)
    elif kind == "ellipse":
        pen.ellipse(coords, fill=color)
    elif kind in ("line", "edge"):
        pen.line(coords, fill=color, width=1 if kind == "line" else 2)
    else:
        parser.error("Unsupported drawing primitive")


def font(sz, text="", width=540):
    for face in ([args.font] if args.font else ["consolab.ttf","DejaVuSansMono-Bold.ttf","Menlo.ttc"]):
        try:
            f = ImageFont.truetype(face, sz)
        except OSError:
            continue
        while f.getlength(text) > width and sz > 15:
            sz -= 1
            f = ImageFont.truetype(face, sz)
        if f.getlength(text) > width:
            parser.error("Shorten the label or use an approved alias")
        return f
    parser.error("Provide a monospace font with --font")


prompt = user + ("@" + city if city else "") + "  ~/profile"
title = font(51, name)
subtitle = font(24, role)
location = font(21, prompt, 460)
command_font = font(22, "$ " + cmd, 310)
def details(frame, tick):
    phase = tick * math.tau / 72
    draw = ImageDraw.Draw(frame)
    if "beacon" in scene:
        x, y = scene["beacon"]
        theta = 0.19 + 0.22 * math.sin(phase)
        layer = Image.new("RGBA", frame.size)
        ImageDraw.Draw(layer).polygon([(x, y), (x+275,y+275*theta-16),
                                      (x+275,y+275*theta+15)], fill=(255,248,199,46))
        frame.paste(layer,(0,0),layer)
    if "wheel" in scene:
        x,y,r = scene["wheel"]
        for n in range(16):
            angle = phase/16 + n*math.tau/16
            u,v = round(x+r*math.cos(angle)),round(y+r*math.sin(angle))
            draw.ellipse((u-3,v-3,u+3,v+3),fill="#ffe9bb",outline="#532767")
    for j,(x,y) in enumerate(scene.get("lights",[])):
        r=1+int(2*(0.5+0.5*math.cos(phase*2+j)))
        draw.ellipse((x-r,y-r,x+r,y+r),fill="#fff7a4")
    # Moving ferry with a triangular wake and lit cabin
    x = 1199 - tick*8
    for j in range(7):
        draw.line((x+18+j*6,211+j%3,x+25+j*6,211+j%3), fill="#a688ea")
    draw.polygon([(x-26,204),(x+18,204),(x+13,211),(x-18,211)],fill="#0b1532")
    draw.rectangle((x-13,198,x+12,203),fill="#130e38")
    for u in range(x-10,x+12,5):
        draw.rectangle((u,199,u+2,201),fill="#ffe4a0")
    for j in range(25):
        x0=682+(j*83)%493
        y0=218+(j*19)%48
        offset=round(8*math.cos(phase*2+j))
        draw.line((x0+offset,y0,x0+offset+12,y0),fill=("#ec68af", "#998aff", "#5cdadf")[j%3])


frames = []
for i in range(1 if args.motion == "still" else 72):
    b=bg.copy();d=ImageDraw.Draw(b)
    for j in range(15):
        x=700+j*7+int(14*math.sin(i*math.pi/36+j));y0=207+j*4
        d.line((x,y0,x+24,y0),fill='#ffb3cf',width=2)
    for offset,xx in [(0,1110),(39,772)]:
        k=(i+offset)%72
        if k<22:
            x=xx-14*k;y0=6+5*k
            for n in range(12):
                d.line((x+7*n,y0-2.5*n,x+7*n+7,y0-2.5*n-2.5),fill=(234-14*n,255-17*n,255-10*n),width=2)
    for x,y0 in [(693,54),(926,70),(1090,37),(582,21)]:
        l=round(2+2*math.sin(i*math.pi/18+x))
        d.line((x-l,y0,x+l,y0),'white');d.line((x,y0-l,x,y0+l),'white')
    if args.motion == "cinematic":
        details(b,i)
    if args.motion == "calm":
        b=bg.copy()
        d=ImageDraw.Draw(b)
    d.rounded_rectangle((34,26,635,242),14,'#080d20',cyan,2)
    d.line((35,69,634,69),'#33385a',2)
    for n,col in enumerate((pink,'#ffb964',cyan)):d.ellipse((57+n*23,42,68+n*23,53),col)
    d.text((148,35),prompt,'#b0c5eb',location)
    d.text((60,83),'$ whoami',cyan,font(24))
    for dx,col in [(3,pink),(-2,cyan),(0,'#f6f5ff')]:
        d.text((58+dx,110),name,col,title)
    d.text((61,171),role,cyan,subtitle)

    k=(i+30)%72
    t=cmd[:min(len(cmd),round(k*len(cmd)/14))] if k<60 else cmd[:round((72-k)*len(cmd)/12)]
    d.text((61,204),'$ '+t,'#ffffff',command_font)
    if i%12<7:d.rectangle((62+round(command_font.getlength("$ "+t)),205,73+round(command_font.getlength("$ "+t)),226),pink)
    if 19<k<58:d.text((400,204),'[ done ]','#72ffc0',command_font)
    if args.motion != 'calm' and i in (15,16,48):b.paste(b.crop((55,134,606,142)),(63,134))
    if args.motion == "cinematic":
        progress = min(1,max(0,(k-13)/7)) if k < 60 else 0
        d.line((53,239,53+int(557*progress),239),fill=cyan,width=2)
    frames.append(b.resize((1000,225),Image.Resampling.LANCZOS))

def save(f,path):
    pal=f[0].quantize(256)
    imgs=[x.quantize(palette=pal,dither=Image.Dither.NONE) for x in f]
    imgs[0].save(path,save_all=True,append_images=imgs[1:],duration=90,loop=0,disposal=1,optimize=False)

if args.motion == "still":
    frames[0].save(args.output)
else:
    save(frames, args.output)
