import os
HERE=os.path.dirname(os.path.abspath(__file__))
import math
O='#06090f'
ST=f'stroke="{O}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"'
def rays(cx,cy,n,col,op):
    s=''
    for i in range(n):
        a1=i*2*math.pi/n;a2=a1+math.pi/n
        s+=f'M{cx} {cy} L{cx+1000*math.cos(a1):.0f} {cy+1000*math.sin(a1):.0f} L{cx+1000*math.cos(a2):.0f} {cy+1000*math.sin(a2):.0f}Z '
    return f'<path d="{s}" fill="{col}" opacity="{op}"/>'
body=f'''
  <!-- tail, far back -->
  <path d="M296 128 C306 96 316 66 332 38 C340 74 336 102 322 128 C340 136 358 148 374 162 C346 162 322 152 304 140Z" fill="#7d93a4" {ST}/>
  <!-- far pectoral fin -->
  <path d="M258 316 C292 328 332 352 364 388 C322 384 284 364 250 340Z" fill="#5d7182" {ST}/>
  <!-- body: wide cheeks tapering back to the tail -->
  <path d="M92 336 C84 286 112 244 160 222 C200 202 244 170 284 138 L300 122 L318 134 C304 172 294 212 284 252 C278 290 272 318 262 340 C226 362 128 362 92 336Z" fill="url(#sbody)" {ST}/>
  <!-- white underside along the near flank, jagged line -->
  <path d="M262 340 C272 318 278 290 284 252 C294 212 304 172 318 134 L308 140 C298 168 290 196 284 222 L274 228 L280 240 C274 262 270 280 266 296 L256 300 L262 312 C260 322 258 330 254 338Z" fill="url(#sbelly)"/>
  <!-- hatching on the back -->
  <path d="M124 252 C152 228 200 208 240 180 L262 160 L272 172 C240 204 196 232 156 256 C140 266 132 276 126 290Z" fill="url(#shx)" opacity=".4"/>
  <!-- dorsal fin -->
  <path d="M186 212 C196 172 210 140 234 102 C240 140 244 166 250 180Z" fill="url(#sfin)" {ST}/>
  <path d="M222 120 C214 146 206 172 200 200" fill="none" stroke="#c8dbe6" stroke-width="4" stroke-linecap="round"/>
  <path d="M232 140 l8 2 M236 160 l8 1" stroke="{O}" stroke-width="3" stroke-linecap="round"/>
  <!-- gills on the near flank -->
  <path d="M266 232 C260 248 258 264 260 280 M276 222 C270 238 268 254 270 270 M286 210 C280 226 278 242 280 258" fill="none" stroke="{O}" stroke-width="4" stroke-linecap="round"/>
  <!-- scars -->
  <path d="M182 234 l24 -14 M188 244 l22 -12" stroke="#c8dbe6" stroke-width="3" stroke-linecap="round"/>
  <!-- snout: a rounded nose pushing toward you, over the jaws -->
  <path d="M116 334 C108 300 132 266 178 262 C224 266 250 300 242 336 C212 348 146 348 116 334Z" fill="#9db1c0"/>
  <path d="M116 334 C108 300 132 266 178 262 C224 266 250 300 242 336" fill="none" stroke="#5d7182" stroke-width="3" stroke-linecap="round"/>
  <path d="M138 290 C154 274 196 270 222 282" fill="none" stroke="#eef6fa" stroke-width="6" stroke-linecap="round"/>
  <path d="M156 322 c5 -3 11 -3 15 0 M188 322 c4 -3 10 -3 14 0" fill="none" stroke="{O}" stroke-width="4" stroke-linecap="round"/>
  <!-- near pectoral fin: low on the flank, tucked behind the jaw -->
  <path d="M96 304 C72 336 46 372 14 418 C54 410 86 382 104 350Z" fill="#6c8294" {ST}/>
  <path d="M90 326 C70 352 52 376 34 400" fill="none" stroke="#c8dbe6" stroke-width="4" stroke-linecap="round"/>
  <!-- open jaws, right at you -->
  <path d="M100 340 C106 406 138 454 178 458 C218 454 250 404 258 342 C222 358 134 358 100 340Z" fill="#dfe8ee" {ST}/>
  <path d="M114 346 C142 356 214 356 244 348 C238 398 210 436 178 442 C146 436 120 398 114 346Z" fill="#5a0a12" stroke="{O}" stroke-width="4.5" stroke-linejoin="round"/>
  <path d="M148 396 C162 388 196 388 210 396 C202 422 190 432 178 434 C166 432 154 422 148 396Z" fill="#a3182a"/>
  <path d="M116 348 L124 366 L130 351 L138 372 L146 354 L154 376 L162 355 L170 378 L178 356 L186 378 L194 355 L202 376 L210 354 L218 372 L226 352 L234 366 L242 349 C214 356 144 356 116 348Z" fill="#fbf7ea" stroke="{O}" stroke-width="2.6" stroke-linejoin="round"/>
  <path d="M132 402 L142 388 L148 408 L158 394 L164 418 L172 402 L178 426 L184 402 L192 418 L198 394 L208 408 L214 388 L224 402 C212 424 194 438 178 440 C162 438 144 424 132 402Z" fill="#fbf7ea" stroke="{O}" stroke-width="2.6" stroke-linejoin="round"/>
  <!-- eyes on the sides of the head, with a hard brow ridge -->
  <circle cx="122" cy="306" r="10" fill="{O}"/><circle cx="118" cy="302" r="3" fill="#fff"/>
  <path d="M102 288 L140 302" stroke="{O}" stroke-width="8" stroke-linecap="round"/>
  <circle cx="244" cy="308" r="8.5" fill="{O}"/><circle cx="241" cy="304" r="2.5" fill="#fff"/>
  <path d="M224 302 L260 290" stroke="{O}" stroke-width="7" stroke-linecap="round"/>
'''
svg=f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 560" class="avfull" preserveAspectRatio="xMidYMid slice">
<defs>
  <pattern id="shx" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(40)"><path d="M0 0V7" stroke="{O}" stroke-width="1.6"/></pattern>
  <pattern id="sdots" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><circle cx="5" cy="5" r="1.9" fill="{O}"/></pattern>
  <radialGradient id="sbg" cx=".5" cy=".3" r=".85"><stop offset="0" stop-color="#7ff3dc"/><stop offset=".4" stop-color="#139c8c"/><stop offset="1" stop-color="#03272c"/></radialGradient>
  <linearGradient id="sbody" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#4c6274"/><stop offset=".55" stop-color="#8aa0b0"/><stop offset="1" stop-color="#a9bccb"/></linearGradient>
  <linearGradient id="sbelly" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#d4dfe6"/></linearGradient>
  <linearGradient id="sfin" x1="0" x2="1"><stop offset="0" stop-color="#3c4f5f"/><stop offset="1" stop-color="#7d93a4"/></linearGradient>
</defs>
<rect width="400" height="560" fill="url(#sbg)"/>
{rays(300,130,26,'#d6fff5',.18)}
<rect width="400" height="560" fill="url(#sdots)" opacity=".18"/>
<!-- surface far above -->
<path d="M-10 0 L410 0 L410 30 C340 44 280 22 200 36 C120 50 60 26 -10 40Z" fill="#b8fff0" opacity=".55" {ST}/>
<!-- speed lines behind it -->
<path d="M40 150 L100 200 M20 230 L70 256 M330 440 L380 480 M300 470 L340 520 M60 90 L110 150" stroke="#e6fffa" stroke-width="5" stroke-linecap="round" opacity=".7"/>
<g transform="translate(-6 0) scale(1.05)">{body}</g>
<!-- bubbles -->
<g fill="#e6fffa" fill-opacity=".35" stroke="{O}" stroke-width="3">
  <circle cx="60" cy="140" r="9"/><circle cx="84" cy="104" r="6"/><circle cx="46" cy="82" r="4.5"/>
  <circle cx="330" cy="380" r="10"/><circle cx="352" cy="340" r="6"/><circle cx="318" cy="310" r="4"/>
  <circle cx="300" cy="476" r="7"/>
</g>
<!-- sea floor -->
<path d="M-10 520 C70 506 140 526 220 512 C290 500 350 520 410 508 L410 570 L-10 570Z" fill="#0b4a48" {ST}/>
<path d="M30 520 C34 496 44 480 52 470 M44 520 C50 500 62 488 70 482 M330 514 C334 492 344 478 352 470 M344 514 C352 498 362 490 372 486" fill="none" stroke="#0e6a5e" stroke-width="7" stroke-linecap="round"/>
</svg>'''
if __name__=='__main__':open(os.path.join(HERE,'shark.svg'),'w').write(svg)
if __name__=='__main__':print('ok')
