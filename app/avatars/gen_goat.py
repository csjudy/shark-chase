"""The GOAT, full-body art for the walkthrough and the GOAT page ("Sea Stack"): the GOAT stands proud on a rock
pillar in the sea, in goggles and a gold medal, fireworks overhead and the beaten shark's fin circling below.
Comic style like the other beasts: #06090f outlines, flat fills with gradient shading, halftone dots, sunburst rays.
Confetti falls over the scene (pieces carry class gcf; fireworks gfw; the animations live in avatars.css).
Run: python3 app/avatars/gen_goat.py  -> app/avatars/goat.svg and goat_cel.svg (the celebration page)"""
import os,re,math,random
HERE=os.path.dirname(os.path.abspath(__file__))
O='#06090f'
def ST(w=5):return f'stroke="{O}" stroke-width="{w}" stroke-linejoin="round" stroke-linecap="round"'
def rays(cx,cy,n,col,op):
    s=''
    for i in range(n):
        a1=i*2*math.pi/n;a2=a1+math.pi/n
        s+=f'M{cx} {cy} L{cx+900*math.cos(a1):.0f} {cy+900*math.sin(a1):.0f} L{cx+900*math.cos(a2):.0f} {cy+900*math.sin(a2):.0f}Z '
    return f'<path d="{s}" fill="{col}" opacity="{op}"/>'
def spark(x,y,r,c='#fff3b0'):
    k=r*.2
    return f'<path d="M{x} {y-r} Q{x+k} {y-k} {x+r} {y} Q{x+k} {y+k} {x} {y+r} Q{x-k} {y+k} {x-r} {y} Q{x-k} {y-k} {x} {y-r}Z" fill="{c}" stroke="{O}" stroke-width="2.5" stroke-linejoin="round"/>'
def defs(p):
    return f'''<defs>
<pattern id="{p}dots" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><circle cx="4.5" cy="4.5" r="1.7" fill="{O}"/></pattern>
<pattern id="{p}hx" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(40)"><path d="M0 0V7" stroke="{O}" stroke-width="1.5"/></pattern>
<linearGradient id="{p}fur" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".65" stop-color="#efe7d6"/><stop offset="1" stop-color="#cdbfa4"/></linearGradient>
<linearGradient id="{p}horn" x1="0" x2="1"><stop offset="0" stop-color="#2b2420"/><stop offset=".55" stop-color="#6b5a4c"/><stop offset="1" stop-color="#2b2420"/></linearGradient>
<radialGradient id="{p}eye" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff6b0"/><stop offset=".6" stop-color="#ffc21f"/><stop offset="1" stop-color="#e07a0c"/></radialGradient>
<radialGradient id="{p}med" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#fff3b0"/><stop offset=".55" stop-color="#ffc21f"/><stop offset="1" stop-color="#b97400"/></radialGradient>
<linearGradient id="{p}rock" x1="0" x2="1"><stop offset="0" stop-color="#8b7fa3"/><stop offset=".55" stop-color="#5d4f7c"/><stop offset="1" stop-color="#3a2d58"/></linearGradient>
<linearGradient id="{p}water" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#4fd8e8"/><stop offset=".5" stop-color="#1a9bd0"/><stop offset="1" stop-color="#0b4f8f"/></linearGradient>
<linearGradient id="{p}fall" x1="0" x2="1"><stop offset="0" stop-color="#bff6ff"/><stop offset=".5" stop-color="#6fe0f2"/><stop offset="1" stop-color="#2fb3d8"/></linearGradient>
</defs>'''

def goat(p,pose='stand'):
    """Goat facing right, hooves on y=200, about x 30..230. pose: stand | proud (front hoof raised)."""
    F=f'url(#{p}fur)';SH='#d9cfb8'
    hoof=lambda x,y:f'<path d="M{x} {y} h15 l1 9 h-17Z" fill="{O}"/>'
    front_near=(f'<path d="M150 140 C162 156 176 172 188 186 L200 178 C190 164 178 148 166 136Z" fill="{F}" {ST()}/><path d="M186 184 l13 -8 l7 10 l-12 8Z" fill="{O}"/>'
                if pose=='proud' else f'<path d="M152 140 L156 196 L171 196 L168 140Z" fill="{F}" {ST()}/>'+hoof(155,192))
    legs=(f'<path d="M58 140 L57 196 L72 196 L74 140Z" fill="{SH}" {ST()}/>'+hoof(56,192)+
          f'<path d="M140 142 L141 196 L156 196 L155 140Z" fill="{SH}" {ST()}/>'+hoof(140,192)+
          f'<path d="M72 142 L74 198 L89 198 L90 142Z" fill="{F}" {ST()}/>'+hoof(73,194)+front_near)
    body=(f'<path d="M46 96 C36 86 34 72 42 64 C48 74 52 86 54 94Z" fill="{F}" {ST(4)}/>'
          f'<path d="M44 112 C42 86 70 74 104 74 C136 74 164 80 172 102 C178 128 164 150 140 152 L66 152 C52 150 46 132 44 112Z" fill="{F}" {ST()}/>'
          f'<path d="M66 150 l8 12 l6 -10 l8 12 l6 -12 l8 12 l6 -12 l8 12 l6 -12 l8 11 l6 -11 l8 10 l4 -12" fill="{F}" {ST(4)}/>'
          f'<path d="M76 132 C100 140 130 140 156 132" fill="none" stroke="#bfb196" stroke-width="4" stroke-linecap="round"/>'
          f'<path d="M84 84 C110 80 136 84 156 94" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>')
    neck=(f'<path d="M146 96 C152 72 162 52 170 40 L198 52 C190 72 182 94 172 112 C162 112 152 106 146 96Z" fill="{F}" {ST()}/>'
          f'<path d="M150 100 l-4 14 l10 -6 l2 14 l7 -12 l8 10 l1 -14" fill="{F}" {ST(4)}/>')
    head=(f'<path d="M188 22 C182 0 166 -14 146 -18 C160 -6 168 8 172 28Z" fill="url(#{p}horn)" {ST()}/>'
          f'<path d="M198 18 C196 -8 184 -26 164 -32 C178 -16 184 0 186 22Z" fill="url(#{p}horn)" {ST()}/>'
          f'<path d="M168 0 l10 6 M162 -10 l11 4 M176 -14 l10 6" stroke="#9c8a7a" stroke-width="2.5" stroke-linecap="round"/>'
          f'<path d="M180 34 C168 30 156 33 148 40 C160 46 172 45 182 42Z" fill="{F}" {ST(4)}/>'
          f'<path d="M176 30 C178 16 192 10 205 14 C216 18 222 30 228 44 C232 56 227 65 216 65 C203 65 191 58 183 50 C177 44 174 38 176 30Z" fill="{F}" {ST()}/>'
          f'<path d="M206 62 C205 76 209 88 214 96 C220 86 222 74 220 62Z" fill="#f4ecdc" {ST(4)}/>'
          f'<path d="M213 70 L215 90" stroke="#bfb196" stroke-width="2.5"/>'
          f'<path d="M214 56 C218 59 223 57 226 52" fill="none" stroke="{O}" stroke-width="3" stroke-linecap="round"/>'
          f'<circle cx="224" cy="44" r="2" fill="{O}"/>'
          f'<ellipse cx="204" cy="33" rx="6.5" ry="5" fill="url(#{p}eye)" stroke="{O}" stroke-width="3"/><rect x="199" y="31.5" width="10" height="3.5" rx="1.6" fill="{O}"/>'
          f'<path d="M194 25 L214 29" stroke="{O}" stroke-width="5.5" stroke-linecap="round"/>'
          # goggles pushed up on the forehead: the GOAT is a swimmer too
          f'<path d="M180 20 C190 13 206 12 218 20" fill="none" stroke="{O}" stroke-width="8" stroke-linecap="round"/>'
          f'<path d="M180 20 C190 13 206 12 218 20" fill="none" stroke="#2b6fd6" stroke-width="4.5" stroke-linecap="round"/>'
          f'<circle cx="207" cy="15" r="6.5" fill="#7fe7f5" stroke="{O}" stroke-width="3"/><path d="M204 12 l3 -2" stroke="#fff" stroke-width="2" stroke-linecap="round"/>')
    medal=(f'<path d="M160 84 L176 118 L190 80" fill="none" stroke="{O}" stroke-width="10" stroke-linejoin="round"/>'
           f'<path d="M160 84 L176 118 L190 80" fill="none" stroke="#2b6fd6" stroke-width="5.5" stroke-linejoin="round"/>'
           f'<path d="M166 92 L176 118 L184 90" fill="none" stroke="#e2283b" stroke-width="2.5"/>'
           f'<circle cx="176" cy="130" r="13" fill="url(#{p}med)" {ST(4)}/>'
           f'<path d="M176 121.5 l2.5 5.3 l5.7 .6 l-4.3 3.8 l1.3 5.6 l-5.2 -3 l-5.2 3 l1.3 -5.6 l-4.3 -3.8 l5.7 -.6Z" fill="#fff3b0" stroke="#8a5600" stroke-width="1.5" stroke-linejoin="round"/>')
    return legs+body+neck+head+medal


def leap_goat(p):
    """Mid-leap for the celebration page: hind legs kicked back, front legs reaching forward.
    Legs carry class glg (hb = hind, fb = front) so CSS can kick them."""
    F=f'url(#{p}fur)';SH='#d9cfb8'
    rest=re.split(r'(?=<path d="M46 96)',goat(p,'stand'),maxsplit=1)[1]
    def leg(x1,y1,x2,y2,fill,cls):
        dx,dy=x2-x1,y2-y1;L=math.hypot(dx,dy);nx,ny=-dy/L*7.5,dx/L*7.5;ang=math.degrees(math.atan2(dy,dx))-90
        q=f'<path d="M{x1+nx:.1f} {y1+ny:.1f} L{x2+nx:.1f} {y2+ny:.1f} L{x2-nx:.1f} {y2-ny:.1f} L{x1-nx:.1f} {y1-ny:.1f}Z" fill="{fill}" {ST()}/>'
        h=f'<path d="M{x2-8} {y2-2} h15 l1 9 h-17Z" fill="{O}" transform="rotate({ang:.0f} {x2} {y2})"/>'
        return f'<g class="glg {cls}">{q}{h}</g>'
    legs=leg(62,138,26,184,SH,'hb')+leg(146,140,186,180,SH,'fb')+leg(78,140,40,192,F,'hb h2')+leg(160,138,204,170,F,'fb f2')
    return f'<g transform="rotate(-10 120 110)">{legs}{rest}</g>'

def confetti(n=44,seed=11):
    """Falling confetti in the same colors as the GOAT burst in the chase lanes."""
    rnd=random.Random(seed);cols=['#ffd166','#ffffff','#7fe7f5','#ff7ab8','#a6ef7a','#c07ae8'];s=''
    for _ in range(n):
        x=rnd.uniform(4,386);y=rnd.uniform(-40,520);c=rnd.choice(cols);d=3.2+rnd.random()*2.6;dl=-rnd.random()*6
        if rnd.random()<.3:shape=f'<circle cx="{x:.0f}" cy="{y:.0f}" r="4.5"'
        else:
            w=6+rnd.random()*6;h=10+rnd.random()*8;shape=f'<rect x="{x-w/2:.0f}" y="{y-h/2:.0f}" width="{w:.0f}" height="{h:.0f}" rx="2"'
        s+=f'{shape} fill="{c}" stroke="{O}" stroke-width="1.5" class="gcf" style="animation-duration:{d:.2f}s;animation-delay:{dl:.2f}s"/>'
    return f'<g aria-hidden="true">{s}</g>'

def scene_stack(p='gt'):
    """C. Sea Stack: goat on top of a rock pillar in the water, the beaten shark fin circling below, fireworks."""
    fw=lambda x,y,r,c,dl=0:f'<g class="gfw" style="animation-delay:{dl}s">'+''.join(f'<path d="M{x+r*.35*math.cos(a):.1f} {y+r*.35*math.sin(a):.1f} L{x+r*math.cos(a):.1f} {y+r*math.sin(a):.1f}" stroke="{c}" stroke-width="4" stroke-linecap="round"/>' for a in [i*math.pi/6 for i in range(12)])+f'<circle cx="{x}" cy="{y}" r="{r*.14:.1f}" fill="{c}"/></g>'
    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 390 520" class="avfull" preserveAspectRatio="xMidYMid slice">{defs(p)}
<linearGradient id="{p}sky" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#1a0838"/><stop offset=".45" stop-color="#5b2391"/><stop offset=".8" stop-color="#c9629b"/><stop offset="1" stop-color="#ffb86b"/></linearGradient>
<rect width="390" height="520" fill="url(#{p}sky)"/>{rays(195,120,20,'#ffd166',.12)}<rect width="390" height="520" fill="url(#{p}dots)" opacity=".12"/>
{fw(70,80,34,'#ffd166')}{fw(320,64,30,'#7fe7f5',-.7)}{fw(300,170,22,'#ff7ab8',-1.3)}{fw(56,196,18,'#a6ef7a',-.4)}
<!-- water -->
<path d="M-10 400 C100 390 290 390 400 402 L400 530 L-10 530Z" fill="url(#{p}water)" {ST()}/>
<path d="M20 430 C60 424 100 424 140 430 M250 440 C290 434 330 434 370 440 M40 480 C110 472 190 474 260 482" stroke="#bff6ff" stroke-width="4" stroke-linecap="round" opacity=".8"/>
<!-- sea stack: squashed down so the GOAT clears the iPhone status bar -->
<g transform="translate(0 420) scale(1 .79) translate(0 -420)">
<path d="M120 420 C114 370 122 320 118 290 C116 266 126 252 146 248 L262 248 C282 252 288 268 284 292 C280 330 290 370 282 420Z" fill="url(#{p}rock)" {ST()}/>
<rect x="114" y="246" width="176" height="176" fill="url(#{p}hx)" opacity=".18"/>
<path d="M136 284 l36 6 M220 300 l40 -6 M140 320 l44 8 M226 350 l38 -6 M150 390 l40 4" stroke="{O}" stroke-width="3.5" stroke-linecap="round"/>
<path d="M132 254 C170 248 220 248 268 254" fill="none" stroke="#c9bfe0" stroke-width="5" stroke-linecap="round"/>
</g>
<path d="M108 420 C120 408 140 410 150 418 C170 408 196 410 206 420 C226 410 262 410 292 420 C300 428 290 434 270 434 L120 434 C104 432 100 426 108 420Z" fill="#fff" {ST(4)}/>
<!-- the beaten shark, fin circling below -->
<path d="M18 452 C34 440 48 424 54 402 C62 420 66 440 66 456Z" fill="#7d8b9a" {ST()}/>
<path d="M28 452 C38 444 46 432 50 418" fill="none" stroke="#c4ced8" stroke-width="3" stroke-linecap="round"/>
<path d="M4 462 C24 458 52 458 76 464" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>
<circle cx="70" cy="398" r="4" fill="#bff6ff" stroke="{O}" stroke-width="2"/><circle cx="80" cy="410" r="3" fill="#bff6ff" stroke="{O}" stroke-width="2"/>
<g transform="translate(78 112) scale(.86)">{goat(p,'proud')}</g>
{confetti()}
</svg>'''
open(os.path.join(HERE,'goat.svg'),'w').write(scene_stack()+'\n')
# the celebration page ("See the GOAT"): same scene, the GOAT leaping for joy over its rock (class gleap, shadow gshd)
cel=scene_stack('gc').replace(' class="avfull" preserveAspectRatio="xMidYMid slice"',' class="gcel-svg" preserveAspectRatio="xMidYMin slice" aria-hidden="true"')
cel=re.sub(r'<g transform="translate\(78 112\) scale\(\.86\)">.*?</g>\n',
  lambda m:'<ellipse class="gshd" cx="199" cy="284" rx="52" ry="7" fill="#06090f" opacity=".4"/>\n'
           f'<g class="gleap"><g transform="translate(86 118) scale(.85)">{leap_goat("gc")}</g></g>\n',cel,count=1,flags=re.S)
assert 'gleap' in cel
open(os.path.join(HERE,'goat_cel.svg'),'w').write(cel+'\n')
print('ok')
