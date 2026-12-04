import os
HERE=os.path.dirname(os.path.abspath(__file__));ICONS=os.path.dirname(HERE)
def icon(scale=1.0,rounded=False):
    s=scale;T=f'translate({512-512*s} {512-512*s}) scale({s})'
    r=' rx="224"' if rounded else ''
    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024">
<defs>
  <linearGradient id="sky" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#0a4f8f"/><stop offset="1" stop-color="#0d5ea6"/></linearGradient>
  <linearGradient id="wat" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#36a6dc"/><stop offset=".45" stop-color="#1679bf"/><stop offset="1" stop-color="#0a4f8f"/></linearGradient>
  <linearGradient id="fin" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#2b3944"/><stop offset=".6" stop-color="#3f515e"/><stop offset="1" stop-color="#6d8796"/></linearGradient>
  <linearGradient id="finv" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset=".75" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#7fd0e6" stop-opacity=".45"/></linearGradient>
  <radialGradient id="shad" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#052a4c" stop-opacity=".55"/><stop offset="1" stop-color="#052a4c" stop-opacity="0"/></radialGradient>
  <clipPath id="up"><rect x="-200" y="-200" width="1424" height="816"/></clipPath>
</defs>
<rect width="1024" height="1024"{r} fill="url(#sky)"/>
<g transform="{T}">
  <!-- water -->
  <path d="M-200 600 C100 588 300 612 512 600 C730 588 900 610 1224 598 L1224 1224 L-200 1224Z" fill="url(#wat)"/>
  <!-- choppy surface: little wave crests -->
  <g fill="none" stroke="#bfe9ff" stroke-linecap="round" stroke-width="13" opacity=".55">
    <path d="M70 700 q30 -24 60 0 q30 24 60 0"/><path d="M780 690 q30 -24 60 0 q30 24 60 0"/>
    <path d="M160 820 q34 -26 68 0 q34 26 68 0"/><path d="M640 830 q34 -26 68 0 q34 26 68 0"/>
    <path d="M380 920 q36 -28 72 0 q36 28 72 0"/><path d="M60 940 q30 -22 60 0"/><path d="M860 930 q30 -22 60 0"/>
  </g>
  <!-- ripples rolling out from the fin -->
  <g fill="none" stroke="#e8f7ff" stroke-linecap="round" stroke-width="12" opacity=".8">
    <path d="M250 660 C330 700 720 700 800 660"/><path d="M170 730 C300 790 760 790 880 730" opacity=".6"/>
  </g>
  <!-- the shark's shape under the surface -->
  <!-- wake spreading behind the fin -->
  <g transform="translate(540 612) scale(1.22) translate(-540 -612)">
  <!-- the fin -->
  <g clip-path="url(#up)">
    <path d="M360 616 C400 500 470 330 610 196 C624 186 640 190 640 206 C628 330 640 470 690 616Z" fill="url(#fin)" stroke="#0a1726" stroke-width="16" stroke-linejoin="round"/>
    <path d="M360 616 C400 500 470 330 610 196 C624 186 640 190 640 206 C628 330 640 470 690 616Z" fill="url(#finv)"/>
    <path d="M394 570 C432 466 494 330 600 222" fill="none" stroke="#dff3fa" stroke-width="12" stroke-linecap="round" opacity=".8"/>
    <path d="M636 318 L620 332 L638 346 M648 452 L630 466 L650 480" fill="none" stroke="#0a1726" stroke-width="10" stroke-linejoin="round" stroke-linecap="round"/>
  </g>
  <!-- froth where it cuts the water -->
  <path d="M286 616 C296 584 326 574 348 586 C360 556 398 552 416 574 C436 548 474 550 488 574 C506 552 546 554 560 578 C580 556 620 560 630 584 C654 566 692 572 700 598 C724 590 760 600 770 620 C700 650 380 652 286 616Z" fill="#fff" stroke="#0a1726" stroke-width="12" stroke-linejoin="round"/>
  <path d="M330 630 C420 642 640 642 740 628" fill="none" stroke="#bfe0f0" stroke-width="10" stroke-linecap="round"/>
  </g>
  <g fill="#fff" stroke="#0a1726" stroke-width="8">
    <ellipse cx="830" cy="612" rx="54" ry="22"/><ellipse cx="210" cy="618" rx="46" ry="18"/>
    <circle cx="790" cy="560" r="16"/><circle cx="846" cy="526" r="12"/><circle cx="888" cy="560" r="9"/>
    <circle cx="236" cy="560" r="14"/><circle cx="196" cy="528" r="10"/><circle cx="150" cy="566" r="8"/>
  </g>
</g>
</svg>'''
open(os.path.join(ICONS,'icon.svg'),'w').write(icon(1.0,True))
open(os.path.join(HERE,'_icon_full.svg'),'w').write(icon(1.0))
open(os.path.join(HERE,'_icon_mask.svg'),'w').write(icon(.8))
