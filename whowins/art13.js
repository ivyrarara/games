/* 동물 그림 13 — 손으로 다시 그린 사실적인 그림 */
(function(){
const ART=window.WW_ART;
/* 호랑이 */
const st=(d,w)=>'<path d="'+d+'" fill="#17110c"/>';
ART.tiger=`<defs>
<linearGradient id="tg1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c9661a"/><stop offset=".45" stop-color="#e98a2a"/><stop offset=".78" stop-color="#f4b866"/><stop offset="1" stop-color="#fbe9c8"/></linearGradient>
<linearGradient id="tg2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a9500f"/><stop offset="1" stop-color="#d98530"/></linearGradient>
<radialGradient id="tg3" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#ffb04a" stop-opacity=".7"/><stop offset="1" stop-color="#ffb04a" stop-opacity="0"/></radialGradient>
<radialGradient id="tg4" cx=".5" cy=".5" r=".6"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
<radialGradient id="tgi" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#ffe14a"/><stop offset=".6" stop-color="#e0a014"/><stop offset="1" stop-color="#8a5a08"/></radialGradient>
<clipPath id="tgb"><path id="tgbp" d="M52,42 C60,33 84,31 104,32 C120,32 134,29 146,28 C152,27 158,30 160,36 L158,48 C156,56 150,60 146,62 C130,67 112,65 98,64 C84,63 72,65 64,62 C54,58 48,50 52,42Z"/></clipPath>
</defs>
<ellipse cx="100" cy="91.5" rx="70" ry="3" fill="#0e131a" opacity=".16"/>
<!-- 먼쪽 다리 -->
<path d="M80,48 C76,58 80,68 86,75 L84,88 L82,91 L96,91 C96,88 94,86 92,84 L94,72 C98,66 100,58 98,50Z" fill="url(#tg2)"/>
<path d="M118,50 C116,60 119,70 121,78 L119,89 L117,91 L131,91 C131,88 129,86 128,84 L130,70 C133,62 134,54 132,48Z" fill="url(#tg2)"/>
<g fill="#17110c"><path d="M84,70 l9,-2 l0,3 l-9,2z"/><path d="M121,70 l9,-3 l0,3 l-9,3z"/><path d="M85,80 l8,-1 l0,3 l-8,1z"/></g>
<!-- 꼬리 -->
<path d="M52,44 C36,40 20,46 14,58 C10,66 14,74 22,75 C28,76 30,72 27,70 C21,69 21,63 25,58 C31,50 42,50 54,52Z" fill="url(#tg1)"/>
<g fill="#17110c"><path d="M40,42 l3,10 l-4,0z"/><path d="M33,44 l1,10 l-4,-1z"/><path d="M26,48 l-1,9 l-4,-2z"/><path d="M20,54 l-2,8 l-3,-3z"/><path d="M15,62 l1,8 l-4,-2z"/><path d="M13,68 C12,73 17,76 22,75 C26,75 28,73 27,70 C23,71 19,70 16,67Z"/></g>
<!-- 몸통 -->
<use href="#tgbp" fill="url(#tg1)"/>
<g clip-path="url(#tgb)">
<ellipse cx="100" cy="38" rx="60" ry="14" fill="url(#tg3)"/>
<path d="M60,62 C84,70 120,70 150,60 L150,70 L60,70Z" fill="#fff3da" opacity=".55"/>
<path d="M52,58 C70,52 78,54 96,58" fill="none" stroke="#b9540f" stroke-width="3" opacity=".25"/>
<g fill="#17110c">
<path d="M58,36 C60,44 59,52 55,58 C61,52 63,44 62,35Z"/>
<path d="M68,32 C71,42 70,52 66,60 C73,54 75,43 73,32Z"/>
<path d="M78,31 C80,40 79,50 76,57 C82,51 84,41 83,31Z"/>
<path d="M88,31 C90,41 89,52 86,60 C92,53 94,42 93,31Z"/>
<path d="M99,31 C102,41 101,52 98,61 C104,53 106,42 104,31Z"/>
<path d="M110,31 C113,41 112,51 109,60 C115,52 117,42 115,31Z"/>
<path d="M121,30 C124,40 123,50 120,59 C126,51 128,41 126,30Z"/>
<path d="M132,29 C135,38 134,47 131,55 C137,48 139,39 137,29Z"/>
<path d="M143,28 C146,36 145,44 142,51 C148,45 150,37 148,28Z"/>
<path d="M63,40 C66,44 66,48 64,52 C68,48 69,44 67,40Z"/>
<path d="M92,44 C94,50 93,55 91,58 C95,55 96,50 95,44Z"/>
<path d="M104,46 C106,52 105,56 103,59 C107,56 108,52 107,46Z"/>
<path d="M126,44 C128,49 127,53 125,56 C129,53 130,49 130,44Z"/>
</g>
<g stroke="#fff3da" stroke-width=".5" opacity=".5" fill="none"><path d="M60,60 l-2,3M66,62 l-1,3M74,63 l0,3M82,64 l0,3M90,65 l0,3M100,65 l0,3M110,65 l0,3M120,65 l0,3M130,64 l1,3M140,62 l1,3"/></g>
</g>
<!-- 뒷다리(가까운쪽) -->
<path d="M58,40 C46,52 50,68 58,76 L56,89 L54,91 L72,91 C72,88 70,86 68,84 L70,74 C77,70 82,62 80,52 C78,44 66,38 58,40Z" fill="url(#tg1)"/>
<path d="M58,40 C46,52 50,68 58,76 L62,72 C56,64 56,52 62,44Z" fill="#17110c" opacity=".18"/>
<g fill="#17110c"><path d="M52,50 c8,-1 14,2 20,8 l-1,3 c-6,-5 -12,-8 -19,-8z"/><path d="M52,60 c6,0 10,2 14,6 l-1,3 c-4,-3 -8,-5 -13,-5z"/><path d="M58,80 l9,-2 l0,3 l-9,2z"/></g>
<path d="M58,89 l2,2 M62,89 l1,2 M66,89 l1,2" stroke="#17110c" stroke-width=".7"/>
<!-- 앞다리(가까운쪽) -->
<path d="M132,48 C128,60 132,72 134,80 L132,89 L130,91 L148,91 C148,88 146,86 145,84 L146,70 C150,64 154,56 152,46Z" fill="url(#tg1)"/>
<path d="M144,50 C148,60 146,70 144,78" fill="none" stroke="#fff3da" stroke-width="3" opacity=".25"/>
<g fill="#17110c"><path d="M135,60 l11,-3 l0,3 l-11,3z"/><path d="M134,70 l10,-2 l0,3 l-10,2z"/></g>
<path d="M134,89 l2,2 M138,89 l1,2 M142,89 l1,2" stroke="#17110c" stroke-width=".7"/>
<!-- 목 털 / 가슴 -->
<path d="M148,40 C158,46 160,56 152,62 C148,64 144,62 142,58 C146,52 148,46 148,40Z" fill="#fbe9c8"/>
<path d="M150,50 l-4,2 M151,55 l-4,2 M148,59 l-3,1" stroke="#e8c898" stroke-width=".8"/>
<!-- 머리 -->
<path d="M166,24 C172,18 176,18 178,24 C178,28 176,31 172,32Z" fill="#c9661a"/>
<path d="M168,24 C172,20 175,21 176,25 C176,28 174,30 171,30Z" fill="#17110c"/>
<path d="M170,25 C172,22 174,23 174,26 C174,28 172,29 171,29Z" fill="#fff3da"/>
<path d="M150,28 C150,22 156,20 164,22 C170,24 178,26 184,31 C190,34 194,38 193,43 C192,47 188,48 184,48 C186,52 184,56 179,57 C174,58 168,58 162,57 C156,56 150,52 148,44 C147,38 148,32 150,28Z" fill="url(#tg1)"/>
<path d="M150,28 C150,22 156,20 164,22 C170,24 178,26 184,31 C178,30 168,28 160,32Z" fill="#b9540f" opacity=".6"/>
<!-- 볼털 -->
<path d="M150,50 C154,58 162,62 170,60 L164,57 L168,57 L160,54 L165,52 Z" fill="#fff3da"/>
<path d="M148,46 C146,52 148,57 152,59 L151,54 L154,56 L151,50Z" fill="#fff3da"/>
<!-- 주둥이 -->
<path d="M178,41 C184,40 190,41 193,43 C192,47 188,49 184,49 C186,54 184,57 179,58 C174,58 170,56 172,52 C174,47 175,44 178,41Z" fill="#fff6e4"/>
<path d="M181,50 C184,52 186,53 188,52" fill="none" stroke="#17110c" stroke-width="1" stroke-linecap="round"/>
<path d="M186,44 C188,42 192,42 194,44 C194,46 192,47 190,47 C188,47 186,46 186,44Z" fill="#3a2024"/>
<path d="M188,43 C190,42 192,43 192,44" fill="none" stroke="#c98a8a" stroke-width=".8"/>
<path d="M174,49 L186,51" stroke="#17110c" stroke-width=".8" opacity=".6"/>
<path d="M172,52 C176,56 182,56 186,52" fill="none" stroke="#17110c" stroke-width=".9" stroke-linecap="round"/>
<g fill="#17110c" opacity=".7"><circle cx="182" cy="46.5" r=".6"/><circle cx="184" cy="47.5" r=".6"/><circle cx="180" cy="48" r=".6"/><circle cx="183" cy="49" r=".6"/></g>
<!-- 눈 -->
<path d="M169,33 C172,30 177,30 180,33 C177,36 172,36 169,33Z" fill="#17110c"/>
<path d="M170,33 C173,31 177,31 179,33 C177,35 173,35 170,33Z" fill="url(#tgi)"/>
<ellipse cx="175" cy="33" rx="1" ry="1.9" fill="#0b0705"/>
<circle cx="173.8" cy="32" r=".7" fill="#fff"/>
<path d="M168,33 C166,35 165,38 166,41" fill="none" stroke="#17110c" stroke-width="1.1" stroke-linecap="round"/>
<path d="M169,36 C170,40 174,43 177,43" fill="none" stroke="#fff6e4" stroke-width="1.4" opacity=".95"/>
<path d="M168,30 C172,27 177,27 181,30" fill="none" stroke="#17110c" stroke-width="1.1" stroke-linecap="round"/>
<!-- 얼굴 줄무늬 -->
<g fill="#17110c">
<path d="M162,24 l3,7 l-4,-3z"/><path d="M168,23 l3,6 l-4,-2z"/><path d="M156,25 l3,8 l-4,-3z"/>
<path d="M152,36 c6,-1 9,2 11,6 c-5,-2 -8,-3 -11,-3z"/><path d="M151,43 c5,0 8,2 10,6 c-4,-2 -7,-3 -10,-3z"/>
<path d="M160,48 c3,2 6,4 8,8 c-4,-1 -6,-4 -8,-8z"/>
</g>
<!-- 수염 -->
<g stroke="#fff" stroke-width=".45" fill="none" opacity=".95"><path d="M180,50 C186,49 192,50 198,53"/><path d="M180,51 C186,52 192,55 197,59"/><path d="M180,49.5 C186,47 192,46 198,47"/><path d="M181,52 C186,55 190,60 192,64"/></g>
<ellipse cx="170" cy="28" rx="4" ry="2" fill="url(#tg4)" opacity=".25"/>`;
})();
