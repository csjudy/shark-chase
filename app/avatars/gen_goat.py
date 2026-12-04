import os
HERE=os.path.dirname(os.path.abspath(__file__))
import math
O='#06090f'
ST=f'stroke="{O}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"'
S4=f'stroke="{O}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"'
def rays(cx,cy,n,col,op):
    s=''
    for i in range(n):
        a1=i*2*math.pi/n;a2=a1+math.pi/n
        s+=f'M{cx} {cy} L{cx+1000*math.cos(a1):.0f} {cy+1000*math.sin(a1):.0f} L{cx+1000*math.cos(a2):.0f} {cy+1000*math.sin(a2):.0f}Z '
    return f'<path d="{s}" fill="{col}" opacity="{op}"/>'
def spark(x,y,r):
    return f'<path d="M{x} {y-r} C{x+r*.18} {y-r*.18} {x+r*.18} {y-r*.18} {x+r} {y} C{x+r*.18} {y+r*.18} {x+r*.18} {y+r*.18} {x} {y+r} C{x-r*.18} {y+r*.18} {x-r*.18} {y+r*.18} {x-r} {y} C{x-r*.18} {y-r*.18} {x-r*.18} {y-r*.18} {x} {y-r}Z" fill="#ffe27a" {S4}/>'
svg=f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 560" class="avfull" preserveAspectRatio="xMidYMid slice">
<defs>
  <pattern id="ghx" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(40)"><path d="M0 0V7" stroke="{O}" stroke-width="1.6"/></pattern>
  <pattern id="gdots2" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><circle cx="5" cy="5" r="1.9" fill="{O}"/></pattern>
  <radialGradient id="gtbg" cx=".42" cy=".36" r=".85"><stop offset="0" stop-color="#ffe9a6"/><stop offset=".3" stop-color="#b56be8"/><stop offset=".7" stop-color="#4b1f8e"/><stop offset="1" stop-color="#180834"/></radialGradient>
  <linearGradient id="gthill" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#6ccf4f"/><stop offset="1" stop-color="#1f6b2c"/></linearGradient>
  <linearGradient id="gtfur" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".6" stop-color="#efe7d6"/><stop offset="1" stop-color="#cfc3aa"/></linearGradient>
  <linearGradient id="gthorn" x1="0" x2="1"><stop offset="0" stop-color="#2b2420"/><stop offset=".6" stop-color="#5a4c42"/><stop offset="1" stop-color="#2b2420"/></linearGradient>
  <radialGradient id="gteye" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff6b0"/><stop offset=".6" stop-color="#ffc21f"/><stop offset="1" stop-color="#e07a0c"/></radialGradient>
  <radialGradient id="gtmed" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#fff3b0"/><stop offset=".55" stop-color="#ffc21f"/><stop offset="1" stop-color="#b97400"/></radialGradient>
</defs>
<rect width="400" height="560" fill="url(#gtbg)"/>
{rays(150,210,24,'#fff0b8',.2)}
<rect width="400" height="560" fill="url(#gdots2)" opacity=".16"/>
<!-- far mountains -->
<path d="M-10 420 L40 360 L80 392 L130 330 L170 380 L240 300 L300 370 L340 340 L410 400 L410 470 L-10 470Z" fill="#2c1460" {S4}/>
<path d="M240 300 L256 320 L246 318 L238 330 L230 316 L222 322Z M130 330 L142 346 L132 344 L124 352Z" fill="#e8dcff"/>
<!-- the hill -->
<path d="M-10 486 C60 452 120 424 190 414 C260 410 330 434 410 470 L410 570 L-10 570Z" fill="url(#gthill)" {ST}/>
<path d="M30 500 C90 470 150 450 210 446" fill="none" stroke="#a6ef7a" stroke-width="5" stroke-linecap="round" opacity=".8"/>
<rect x="-10" y="440" width="420" height="130" fill="url(#ghx)" opacity=".14"/>
<path d="M60 488 l-4 -12 l8 8 l2 -14 l5 14 l7 -9 l-3 13 M320 468 l-4 -12 l8 8 l2 -14 l5 14 l7 -9 l-3 13 M250 500 l-3 -10 l7 7 l2 -12 l4 12 l6 -8 l-3 11" fill="none" stroke="{O}" stroke-width="3" stroke-linejoin="round"/>
<!-- summit rock -->
<path d="M104 422 C102 400 118 386 140 384 C166 382 186 392 190 412 C176 420 130 426 104 422Z" fill="#9a93a8" {ST}/>
<path d="M118 400 C130 392 150 390 164 394" fill="none" stroke="#d8d2e4" stroke-width="4" stroke-linecap="round"/>
<!-- back legs -->
<path d="M292 344 C298 372 300 392 302 412 L318 412 C316 390 318 366 318 344Z" fill="#d9cfb8" {ST}/>
<path d="M300 406 h20 v10 h-22Z" fill="{O}"/>
<path d="M262 350 C266 376 268 394 270 414 L286 414 C286 392 288 370 292 350Z" fill="url(#gtfur)" {ST}/>
<path d="M268 408 h20 v10 h-22Z" fill="{O}"/>
<!-- far front leg -->
<path d="M196 350 C198 378 200 398 202 416 L218 416 C216 396 216 374 218 352Z" fill="#d9cfb8" {ST}/>
<path d="M200 410 h20 v10 h-22Z" fill="{O}"/>
<!-- body -->
<path d="M150 296 C160 266 204 258 254 260 C306 262 330 282 328 318 C326 346 312 360 296 364 L288 374 L280 362 L270 374 L262 362 L252 374 L244 362 L234 374 L226 362 L216 372 L208 360 L198 370 L190 358 C170 354 156 344 150 330 C146 318 146 306 150 296Z" fill="url(#gtfur)" {ST}/>
<path d="M200 334 C230 344 270 346 300 338" fill="none" stroke="#bfb196" stroke-width="4" stroke-linecap="round"/>
<path d="M240 270 C270 268 300 276 316 290" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>
<path d="M326 296 C340 286 346 272 342 262 C334 268 328 280 322 290Z" fill="url(#gtfur)" {S4}/>
<!-- near front leg, hoof up on the rock -->
<path d="M168 340 C160 360 150 372 140 384 L152 396 C166 384 180 368 190 348Z" fill="url(#gtfur)" {ST}/>
<path d="M134 380 l12 -8 l12 14 l-12 8Z" fill="{O}"/>
<!-- neck + chest ruff -->
<path d="M146 304 C134 274 120 244 112 218 L172 206 C176 236 188 262 204 280 C194 298 170 308 146 304Z" fill="url(#gtfur)" {ST}/>
<path d="M146 296 L140 312 L152 304 L154 320 L162 304 L170 316 L172 300" fill="url(#gtfur)" {S4}/>
<g transform="translate(138 214) scale(1.28) translate(-138 -214)">
<!-- horns -->
<path d="M142 178 C144 140 164 110 204 98 C186 118 176 144 166 176Z" fill="url(#gthorn)" {ST}/>
<path d="M120 180 C116 136 134 100 174 82 C158 106 150 134 148 178Z" fill="url(#gthorn)" {ST}/>
<path d="M126 152 l17 2 M130 132 l16 4 M140 114 l14 6 M150 152 l15 2 M156 132 l15 4 M168 116 l13 5" stroke="#8c7a6c" stroke-width="3" stroke-linecap="round"/>
<!-- ears -->
<path d="M110 186 C92 182 80 186 70 194 C84 200 100 200 114 196Z" fill="url(#gtfur)" {S4}/>
<path d="M164 184 C182 178 194 180 204 188 C192 196 176 198 162 194Z" fill="url(#gtfur)" {S4}/>
<!-- head -->
<path d="M110 186 C106 168 120 158 138 158 C156 158 168 168 166 186 C164 212 152 240 138 252 C124 240 112 214 110 186Z" fill="url(#gtfur)" {ST}/>
<path d="M118 172 C128 164 148 164 158 172" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>
<!-- beard -->
<path d="M124 240 C124 266 130 286 138 302 C146 286 152 264 152 240 C146 248 130 248 124 240Z" fill="#f4ecdc" {S4}/>
<path d="M132 254 L138 290 M144 254 L140 286" stroke="#bfb196" stroke-width="2.5"/>
<!-- muzzle -->
<path d="M126 228 C130 238 146 238 150 228" fill="none" stroke="{O}" stroke-width="3"/>
<path d="M130 222 c3 2 5 2 6 0 M140 222 c1 2 3 2 6 0" fill="none" stroke="{O}" stroke-width="3" stroke-linecap="round"/>
<!-- fierce eyes: gold with goat pupils -->
<ellipse cx="124" cy="194" rx="9" ry="7" fill="url(#gteye)" stroke="{O}" stroke-width="3.5"/>
<ellipse cx="152" cy="194" rx="9" ry="7" fill="url(#gteye)" stroke="{O}" stroke-width="3.5"/>
<rect x="117" y="192" width="14" height="4.5" rx="2" fill="{O}"/><rect x="145" y="192" width="14" height="4.5" rx="2" fill="{O}"/>
<path d="M110 182 L136 190 M166 182 L140 190" stroke="{O}" stroke-width="8" stroke-linecap="round"/>
</g>
<!-- medal -->
<path d="M132 254 L156 312 L178 246" fill="none" stroke="{O}" stroke-width="12" stroke-linejoin="round"/>
<path d="M132 254 L156 312 L178 246" fill="none" stroke="#2b6fd6" stroke-width="7" stroke-linejoin="round"/>
<path d="M140 268 L156 312 L170 262" fill="none" stroke="#e2283b" stroke-width="3" stroke-linejoin="round"/>
<circle cx="156" cy="328" r="19" fill="url(#gtmed)" {S4}/>
<path d="M156 316 l3.6 7.6 l8.2 .8 l-6.2 5.4 l1.9 8 l-7.5 -4.2 l-7.5 4.2 l1.9 -8 l-6.2 -5.4 l8.2 -.8Z" fill="#fff3b0" stroke="#8a5600" stroke-width="2" stroke-linejoin="round"/>
<!-- sparkle -->
{spark(70,120,16)}{spark(330,170,20)}{spark(300,90,11)}{spark(52,262,10)}{spark(352,250,9)}
<path d="M40 330 l40 -10 M30 352 l34 -4 M346 330 l34 6" stroke="#fff0b8" stroke-width="4" stroke-linecap="round" opacity=".7"/>
</svg>'''
open(os.path.join(HERE,'goat.svg'),'w').write(svg)
print('ok')
