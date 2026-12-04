import os
HERE=os.path.dirname(os.path.abspath(__file__))
ORCA='''<svg class="beast" viewBox="0 -14 60 144"><defs><radialGradient id="oeyeglow"><stop offset="0" stop-color="#e9fbff"/><stop offset=".45" stop-color="#4fd2ff"/><stop offset="1" stop-color="#4fd2ff" stop-opacity="0"/></radialGradient>
<linearGradient id="oback" x1="0" x2="1"><stop offset="0" stop-color="#05080b"/><stop offset=".5" stop-color="#26323c"/><stop offset="1" stop-color="#05080b"/></linearGradient></defs>
<g class="cl c1"><path d="M17 44 C8 40 0 44 -4 54 C4 56 12 54 19 50Z" fill="#0d1218" stroke="#9fb4c4" stroke-width=".8"/></g>
<g class="cl c2"><path d="M43 44 C52 40 60 44 64 54 C56 56 48 54 41 50Z" fill="#0d1218" stroke="#9fb4c4" stroke-width=".8"/></g>
<g class="ctail"><path d="M30 88 C24 98 13 104 3 106 C12 112 24 110 30 100 C36 110 48 112 57 106 C47 104 36 98 30 88Z" fill="#0d1218" stroke="#9fb4c4" stroke-width=".8"/></g>
<path d="M30 -2 C41 -2 49 12 50 30 C51 56 44 78 34 93 L26 93 C16 78 9 56 10 30 C11 12 19 -2 30 -2Z" fill="url(#oback)" stroke="#9fb4c4" stroke-width=".9"/>
<path d="M11 20 C10 12 14 8 17 10 C15 16 14 24 15 30 C12 28 11 24 11 20Z M49 20 C50 12 46 8 43 10 C45 16 46 24 45 30 C48 28 49 24 49 20Z" fill="#f2f6f8"/>
<path d="M21 54 C26 50 34 50 39 54 C36 60 24 60 21 54Z" fill="#9aa9b6" opacity=".85"/>
<path d="M30 36 L32.6 58 L30 64 L27.4 58Z" fill="#33424e" stroke="#c9dbe6" stroke-width=".8"/>
<circle cx="16.5" cy="22" r="3.6" fill="url(#oeyeglow)"/><circle cx="43.5" cy="22" r="3.6" fill="url(#oeyeglow)"/><circle cx="16.5" cy="22" r="1" fill="#fff"/><circle cx="43.5" cy="22" r="1" fill="#fff"/>
<path d="M18 16 L24 20 M42 16 L36 20" stroke="#000" stroke-width="2" stroke-linecap="round"/>
<path d="M24 1.5 C27 4 33 4 36 1.5 C34 6 26 6 24 1.5Z" fill="#7a0d18"/><path d="M25 2 l1 1.8 l1 -1.6 l1 1.9 l1 -1.8 l1 1.9 l1 -1.8 l1 1.9 l1 -1.8 l1 1.6 l1 -1.8" fill="none" stroke="#fff" stroke-width=".7"/>
<path d="M30 6 C30 20 30 30 30 34" stroke="#56707f" stroke-width="1.2" opacity=".7" fill="none"/>
</svg>'''
open(os.path.join(HERE,'orca_top.svg'),'w').write(ORCA)
