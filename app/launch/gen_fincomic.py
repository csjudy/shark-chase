import os
HERE=os.path.dirname(os.path.abspath(__file__))
# Comic-style launch scene (same staging + class hooks as fin2blue, drawn like the Beast mode avatars)
import math,random
random.seed(11)
O='#06090f'
Y0,F,H=400,900,0.5
def P(xw,z):return 500+xw*F/z, Y0+H*F/z
def f(v):return f'{v:.1f}'
out=[]
A=out.append
A('<svg class="fbg" viewBox="0 0 1000 1000" preserveAspectRatio="xMidYMid slice" aria-hidden="true">')
A(f'''<defs>
  <linearGradient id="c-water" x1="0" x2="0" y1="400" y2="1000" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#0a4f99"/><stop offset=".08" stop-color="#1569b8"/><stop offset=".35" stop-color="#2394da"/><stop offset=".7" stop-color="#3fb4ee"/><stop offset="1" stop-color="#6fd0f7"/></linearGradient>
  <linearGradient id="c-dotfade" x1="0" x2="0" y1="400" y2="1000" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".5" stop-color="#fff" stop-opacity=".18"/><stop offset="1" stop-color="#fff" stop-opacity=".04"/></linearGradient>
  <pattern id="c-dots" width="11" height="11" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><circle cx="5.5" cy="5.5" r="2" fill="{O}"/></pattern>
  <pattern id="c-dotsL" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><circle cx="6" cy="6" r="1.9" fill="#fff"/></pattern>
  <pattern id="c-hx" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(40)"><path d="M0 0V9" stroke="{O}" stroke-width="2.2"/></pattern>
  <mask id="c-dmask"><rect y="400" width="1000" height="600" fill="url(#c-dotfade)"/></mask>
  <clipPath id="c-top"><rect width="1000" height="389"/></clipPath>
  <clipPath id="r-above"><rect x="-600" y="-600" width="1200" height="606"/></clipPath>
</defs>''')
# ---------- above the water: header blue with a sunburst from the far end ----------
A('<rect width="1000" height="400" fill="#0a4f8f"/>')
s=''
n=36
for i in range(n):
    a1=math.pi+i*math.pi/n*2;a2=a1+math.pi/n
    s+=f'M500 400 L{500+1400*math.cos(a1):.0f} {400+1400*math.sin(a1):.0f} L{500+1400*math.cos(a2):.0f} {400+1400*math.sin(a2):.0f}Z '
A(f'<g clip-path="url(#c-top)"><path d="{s}" fill="#2a7cc6" opacity=".32"/><rect width="1000" height="389" fill="url(#c-dots)" opacity=".1"/></g>')
# deck + blocks
A(f'<rect x="-10" y="389" width="1020" height="11" fill="#e3eaf0" stroke="{O}" stroke-width="2.5"/>')
A(f'<rect x="-10" y="396.5" width="1020" height="3.5" fill="#1d4b6e"/>')
for k in range(-5,6):
    bx=500+k*2.5*F/25;bw=0.5*F/25;bh=0.72*F/25;top=389-bh
    A(f'<path d="M{f(bx-bw/2)} 389 L{f(bx-bw/2)} {f(top+2)} L{f(bx+bw/2)} {f(top)} L{f(bx+bw/2)} 389Z" fill="#f2f6f9" stroke="{O}" stroke-width="2.4" stroke-linejoin="round"/>')
    A(f'<path d="M{f(bx-bw/2)} {f(top+3.5)} L{f(bx+bw/2)} {f(top+1.5)}" stroke="#0b63b6" stroke-width="3"/>')
# ---------- the water ----------
A('<rect y="400" width="1000" height="600" fill="url(#c-water)"/>')
# floor: tile grid near, the lane line + T down the middle of lane 4
g=''
for xi in range(-14,15):
    x=xi*0.6;x1,y1=P(x,0.7);x2,y2=P(x,9)
    g+=f'M{f(x1)} {f(y1)} L{f(x2)} {f(y2)} '
for zi in range(3,30):
    z=0.6+zi*0.3
    if z>9:break
    x1,y=P(-8,z);x2,_=P(8,z);g+=f'M{f(x1)} {f(y)} L{f(x2)} {f(y)} '
A(f'<path d="{g}" stroke="#0b4f8c" stroke-width="1.6" opacity=".22" fill="none"/>')
def quad(pts,**kw):
    d='M'+' L'.join(f'{f(x)} {f(y)}' for x,y in pts)+'Z'
    return '<path d="'+d+'" '+' '.join(f'{k.replace("_","-")}="{v}"' for k,v in kw.items())+'/>'
A(quad([P(-.11,.7),P(.11,.7),P(.11,23.2),P(-.11,23.2)],fill='#0c3f78',opacity='.2'))
A(quad([P(-.55,23.0),P(.55,23.0),P(.55,23.4),P(-.55,23.4)],fill='#0c3f78',opacity='.4'))
for xr in(-2.5,2.5):
    A(quad([P(xr-.13,.7),P(xr+.13,.7),P(xr+.13,23.2),P(xr-.13,23.2)],fill='#0c3f78',opacity='.22'))
# halftone dots, dense far away, almost gone close up
A('<rect y="400" width="1000" height="600" fill="url(#c-dotsL)" mask="url(#c-dmask)" opacity=".5"/>')
# comic ripple highlights, sized by distance
for i in range(110):
    z=1.7+random.random()**1.3*15;x=random.uniform(-120,1120);xw=(x-500)*z/F
    if abs(xw)<.7:continue
    x,y=P(xw,z);sc=F/z*0.16;w=sc*random.uniform(.8,1.5);h=sc*.22
    if y>1005:continue
    A(f'<path d="M{f(x-w)} {f(y)} Q{f(x)} {f(y-h*2.2)} {f(x+w)} {f(y)} Q{f(x)} {f(y-h*.7)} {f(x-w)} {f(y)}Z" fill="#fff" stroke="{O}" stroke-width="{f(min(2.6,max(.5,sc*.07)))}" stroke-linejoin="round" opacity="{min(.95,.45+sc/60):.2f}"/>')
# lane ropes: outlined floats, red near each wall
for xr in(-6.25,-3.75,-1.25,1.25,3.75,6.25):
    zs=[0.9+i*0.21 for i in range(115)][::-1]
    for j,zz in enumerate(zs):
        cx,cy=P(xr,zz);r=0.06*F/zz
        if cx<-80 or cx>1080:continue
        seg=int((25-zz)//0.21);dist=min(zz,25-zz)
        col='#e2283b' if dist<5 else ('#1f5fc4' if (seg//3)%2==0 else '#f4f7fa')
        sw=max(.6,r*.22)
        A(f'<ellipse cx="{f(cx)}" cy="{f(cy-r*.15)}" rx="{f(r*1.15)}" ry="{f(r*.75)}" fill="{col}" stroke="{O}" stroke-width="{f(sw)}"/>')
        if r>4:A(f'<path d="M{f(cx-r*.6)} {f(cy-r*.45)} Q{f(cx-r*.1)} {f(cy-r*.8)} {f(cx+r*.35)} {f(cy-r*.55)}" stroke="#fff" stroke-width="{f(r*.18)}" fill="none" stroke-linecap="round" opacity=".8"/>')
# ---------- the shark ----------
FIN="M-34 6 C-28 -50 -14 -130 14 -232 C20 -236 26 -236 30 -230 C32 -190 33 -160 34 -150 L28 -143 L35 -137 C37 -116 38 -104 39 -96 L33 -90 L40 -84 C42 -60 44 -30 46 6 Z"
HEAD="M-124 70 C-126 24 -104 -14 -62 -38 C-38 -52 -16 -58 0 -58 C16 -58 38 -52 62 -38 C104 -14 126 24 124 70 Z"
A(f'''<g class="fapp"><g class="fidle">
  <g class="fbody" opacity=".38" transform="scale(.85)">
    <path d="M0 150 C60 146 84 110 86 70 C88 30 60 -20 26 -60 L10 -96 L-10 -96 L-26 -60 C-60 -20 -88 30 -86 70 C-84 110 -60 146 0 150Z M-70 70 C-130 84 -190 104 -230 130 C-170 124 -120 112 -66 100Z M70 70 C130 84 190 104 230 130 C170 124 120 112 66 100Z M-8 -90 L-40 -140 L0 -110 L40 -140 L8 -90Z" fill="#05305a"/>
    <path d="M0 150 C60 146 84 110 86 70 C88 30 60 -20 26 -60 L10 -96 L-10 -96 L-26 -60 C-60 -20 -88 30 -86 70 C-84 110 -60 146 0 150Z" fill="url(#c-hx)" opacity=".35"/>
  </g>
  <g class="fwake" stroke-linejoin="round">
    <path d="M-40 2 C-180 -16 -330 -42 -520 -74 C-330 -34 -180 -6 -36 10Z" fill="#fff" stroke="{O}" stroke-width="3"/>
    <path d="M44 2 C184 -16 334 -42 524 -74 C334 -34 184 -6 40 10Z" fill="#fff" stroke="{O}" stroke-width="3"/>
    <path d="M-120 -14 C-200 -26 -280 -38 -380 -52 M120 -14 C200 -26 280 -38 380 -52 M-90 -30 C-150 -40 -210 -50 -280 -62 M90 -30 C150 -40 210 -50 280 -62" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-dasharray="26 18" fill="none"/>
  </g>
  <g class="frise">
    <g clip-path="url(#r-above)">
      <path d="{FIN}" fill="#7b8f9e"/>
      <path d="M14 -232 C20 -236 26 -236 30 -230 C32 -190 33 -160 34 -150 L28 -143 L35 -137 C37 -116 38 -104 39 -96 L33 -90 L40 -84 C42 -60 44 -30 46 6 L8 6 C8 -60 6 -150 14 -232Z" fill="#46596a"/>
      <path d="M14 -232 C20 -236 26 -236 30 -230 C32 -190 33 -160 34 -150 L28 -143 L35 -137 C37 -116 38 -104 39 -96 L33 -90 L40 -84 C42 -60 44 -30 46 6 L8 6 C8 -60 6 -150 14 -232Z" fill="url(#c-hx)" opacity=".35"/>
      <path d="M-24 -10 C-19 -60 -8 -130 12 -214" fill="none" stroke="#d6e6ef" stroke-width="7" stroke-linecap="round"/>
      <path d="M-6 -60 L6 -66 M-2 -120 L10 -124" stroke="{O}" stroke-width="3.5" stroke-linecap="round"/>
      <path d="{FIN}" fill="none" stroke="{O}" stroke-width="7" stroke-linejoin="round"/>
      <g class="fhead">
        <path d="{HEAD}" fill="#7b8f9e"/>
        <path d="M-118 40 C-110 10 -90 -12 -60 -28 C-30 -42 30 -42 60 -28 C90 -12 110 10 118 40 L124 70 L-124 70Z" fill="#5d7182"/>
        <path d="M-60 -28 C-30 -42 30 -42 60 -28 C30 -48 -30 -48 -60 -28Z" fill="#a9bfcc"/>
        <path d="M-118 40 C-110 10 -90 -12 -60 -28 L-60 70 L-124 70Z" fill="url(#c-hx)" opacity=".3"/>
        <path d="M118 40 C110 10 90 -12 60 -28 L60 70 L124 70Z" fill="url(#c-hx)" opacity=".3"/>
        <path d="M-44 -46 C-24 -52 24 -52 44 -46" fill="none" stroke="#e3eef4" stroke-width="5" stroke-linecap="round"/>
        <!-- grin, right at the waterline -->
        <path d="M-56 -20 C-30 -10 30 -10 56 -20 L60 10 L-60 10Z" fill="#2a0508" stroke="{O}" stroke-width="5" stroke-linejoin="round"/>
        <path d="M-52 -17 L-46 -4 L-40 -13 L-32 0 L-25 -11 L-17 2 L-9 -10 L0 3 L9 -10 L17 2 L25 -11 L32 0 L40 -13 L46 -4 L52 -17 C30 -8 -30 -8 -52 -17Z" fill="#fbf7ea" stroke="{O}" stroke-width="2.4" stroke-linejoin="round"/>
        <path d="M-66 -22 C-62 -16 -58 -16 -56 -19 M66 -22 C62 -16 58 -16 56 -19" fill="none" stroke="{O}" stroke-width="4" stroke-linecap="round"/>
        
        <g class="feyes">
          <circle cx="-64" cy="-27" r="9" fill="{O}"/><circle cx="64" cy="-27" r="9" fill="{O}"/>
          <circle cx="-67" cy="-30" r="2.8" fill="#fff"/><circle cx="61" cy="-30" r="2.8" fill="#fff"/>
          <path d="M-71 -41 L-46 -33 M71 -41 L46 -33" fill="none" stroke="{O}" stroke-width="7" stroke-linecap="round"/>
        </g>
        <path d="{HEAD}" fill="none" stroke="{O}" stroke-width="7" stroke-linejoin="round"/>
        <g class="fdrip" fill="#e9f7ff" stroke="{O}" stroke-width="2.5"><path d="M-106 30 C-111 40 -111 46 -106 47 C-101 46 -101 40 -106 30Z M106 30 C101 40 101 46 106 47 C111 46 111 40 106 30Z M-48 -30 C-53 -20 -53 -14 -48 -13 C-43 -14 -43 -20 -48 -30Z M48 -30 C43 -20 43 -14 48 -13 C53 -14 53 -20 48 -30Z"/></g>
      </g>
    </g>
    <path d="M-60 7 C-20 3 24 3 66 7" fill="none" stroke="{O}" stroke-width="7" stroke-linecap="round"/><path d="M-60 7 C-20 3 24 3 66 7" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/>
    <g class="ffoam" fill="#fff" stroke="{O}" stroke-width="4.5" stroke-linejoin="round"><path d="M-92 11 C-98 0 -84 -6 -76 0 C-74 -10 -58 -10 -54 -2 C-48 -8 -36 -4 -38 4 C-34 8 -36 13 -42 13 C-60 15 -78 15 -92 11Z"/><path d="M98 11 C104 0 90 -6 82 0 C80 -10 64 -10 60 -2 C54 -8 42 -4 44 4 C40 8 42 13 48 13 C66 15 84 15 98 11Z"/></g>
    <path class="fsurf" d="M-150 12 C-90 2 90 2 150 12" fill="none" stroke="#fff" stroke-width="5" opacity="0" stroke-linecap="round"/>
  </g>
  <g class="frings" fill="none" stroke="#fff" stroke-width="4"><ellipse rx="230" ry="24" cy="12"/><ellipse rx="230" ry="24" cy="12"/></g>
</g></g>
</svg>''')
open(os.path.join(HERE,'fincomic.svg.html'),'w').write('\n'.join(out))
print('ok',sum(len(x) for x in out))
