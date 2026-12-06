/* 동물 그림 5 — 새로 추가한 동물 8종 */
(function(){
const ART=window.WW_ART;
const O='stroke="#14212b" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"';
const eye=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r||2.4}" fill="#0d141a" stroke="none"/><circle cx="${x+.8}" cy="${y-.8}" r="${(r||2.4)*.35}" fill="#fff" stroke="none"/>`;
const rc=(s,m)=>{ for(const k in m) s=s.split(k).join(m[k]); return s; };

/* 벌꿀오소리: 검은 몸에 하얀 등 */
ART.honeybadger=rc(ART.wolverine,{'#4b3a2a':'#2a2724','#2b221b':'#1b1917','#3a2d22':'#1b1917','#c9ad7a':'#ece8df','stroke-width="6"':'stroke-width="11"'});

/* 메갈로돈: 아주 큰 옛날 상어 */
ART.megalodon=rc(ART.shark,{'#84a0b6':'#6d7d8a','#5f7a91':'#4c5a66','#6a8399':'#566572','#f1f5f7':'#e4e8ea'});

/* 스밀로돈: 긴 송곳니 */
ART.smilodon=rc(ART.tiger,{'#ea9a3c':'#c9a672','#e08a2c':'#b28b58','#c9791f':'#a07c4c','#fdf2dc':'#efe2c6','stroke="#1d1710" stroke-width="3.2"':'stroke="#8a6c45" stroke-width="2.2"'}).replace(/<\/g>$/,
 '<path d="M178 66 L174 90 L184 68 Z" fill="#f8f3e6" stroke-width="1.8"/><path d="M188 66 L188 88 L194 66 Z" fill="#f8f3e6" stroke-width="1.8"/></g>');

/* 털매머드: 긴 털과 휘어진 상아 */
ART.mammoth=rc(ART.elephant,{'#9aa6b2':'#7a5a3c','#8e9aa6':'#6b4d33','#7f8b97':'#5e4429','#8a97a3':'#6b4d33','M168 64 C180 70 192 66 198 56 C191 62 181 64 172 60 Z':'M166 62 C174 86 200 80 198 50 C194 70 182 72 172 58 Z'}).replace(/<\/g>$/,
 '<path d="M100 28 C108 10 144 10 152 34 C140 24 116 22 100 28 Z" fill="#5e4429" stroke-width="2"/><path d="M30 66 L28 78 M44 70 L42 84 M58 72 L56 86 M78 76 L77 88 M104 78 L103 90 M126 78 L125 90 M152 76 L151 88" fill="none" stroke="#4a3320" stroke-width="2.6"/></g>');

/* 바다코끼리 */
ART.walrus=`<g ${O}>
<path d="M30 54 C14 58 6 70 8 84 C20 78 30 76 40 74 Z" fill="#8a6a4e"/>
<path d="M22 58 C24 32 68 22 110 26 C138 28 154 36 162 46 C174 42 190 48 192 60 C194 72 186 80 172 82 C162 86 152 86 144 84 C122 92 78 92 50 86 C32 82 20 72 22 58 Z" fill="#a98462"/>
<path d="M44 40 q6 8 4 20 M62 34 q6 10 5 24 M82 32 q5 12 4 26 M102 33 q5 12 3 24" fill="none" stroke="#8a6a4e" stroke-width="2.2"/>
<path d="M104 78 C104 92 124 96 136 90 C132 84 128 80 124 74 Z" fill="#8f6f52"/>
<ellipse cx="178" cy="66" rx="17" ry="12" fill="#c9a583"/>
<path d="M170 72 L166 96 L177 74 Z M184 72 L184 96 L190 72 Z" fill="#f8f3e6" stroke-width="1.8"/>
<g fill="#6e5238" stroke="none"><circle cx="172" cy="64" r="1.4"/><circle cx="178" cy="66" r="1.4"/><circle cx="184" cy="64" r="1.4"/><circle cx="174" cy="70" r="1.4"/><circle cx="182" cy="70" r="1.4"/></g>
<ellipse cx="190" cy="56" rx="3.6" ry="3" fill="#2a1d14"/>
${eye(170,50,2.4)}</g>`;

/* 기린 */
ART.giraffe=`<g ${O}>
<rect x="56" y="66" width="8" height="30" rx="3" fill="#d9a54a"/><rect x="72" y="66" width="8" height="30" rx="3" fill="#d9a54a"/>
<rect x="108" y="66" width="8" height="30" rx="3" fill="#d9a54a"/><rect x="124" y="66" width="8" height="30" rx="3" fill="#d9a54a"/>
<path d="M40 52 C30 56 28 68 32 80" fill="none" stroke-width="3"/><path d="M32 80 l-4 6 l8 0 Z" fill="#2a1d14" stroke-width="1.4"/>
<path d="M40 56 C40 44 66 40 96 42 C120 42 138 46 142 56 C140 68 120 72 96 72 C66 72 42 68 40 56 Z" fill="#e8b95e"/>
<path d="M126 50 L150 12 L168 18 L148 60 Z" fill="#e8b95e"/>
<path d="M150 12 C154 2 178 2 190 10 C194 16 190 22 184 24 L168 24 Z" fill="#e8b95e"/>
<path d="M158 6 L156 -2 M166 4 L166 -4" fill="none" stroke-width="2.6"/><circle cx="156" cy="-2" r="2.2" fill="#2a1d14" stroke="none"/><circle cx="166" cy="-4" r="2.2" fill="#2a1d14" stroke="none"/>
<path d="M150 14 C142 24 134 40 128 52" fill="none" stroke="#9a5b2a" stroke-width="5"/>
<g fill="#9a5b2a" stroke="none"><path d="M54 48 l12 -3 l3 11 l-12 3 Z"/><path d="M78 46 l12 0 l0 12 l-12 0 Z"/><path d="M100 48 l12 -2 l2 12 l-12 2 Z"/><path d="M60 62 l11 0 l0 8 l-11 0 Z"/><path d="M86 62 l11 -1 l1 9 l-11 1 Z"/><path d="M112 60 l11 1 l-1 9 l-11 -1 Z"/><path d="M132 56 l7 -1 l1 9 l-8 0 Z"/><path d="M142 36 l8 -2 l2 8 l-8 2 Z"/><path d="M150 24 l8 0 l0 8 l-8 0 Z"/></g>
<ellipse cx="188" cy="18" rx="3" ry="2.2" fill="#c9854a" stroke-width="1.6"/>
${eye(176,12,2.4)}</g>`;

/* 붉은캥거루 */
ART.kangaroo=`<g ${O}>
<path d="M4 96 C26 94 42 80 52 60 L66 76 C54 90 32 100 4 96 Z" fill="#b87a46"/>
<path d="M54 66 C54 50 66 30 92 28 C108 28 120 36 124 48 C128 62 120 76 104 80 C84 84 62 80 54 66 Z" fill="#c98b54"/>
<path d="M70 78 C72 66 96 62 110 72 L116 92 L142 94 L142 99 L78 99 L84 90 C74 88 68 84 70 78 Z" fill="#c98b54"/>
<path d="M104 30 C106 14 122 8 136 12 C148 16 156 24 154 32 L148 38 C136 42 118 42 104 30 Z" fill="#d49a62"/>
<path d="M116 16 L112 0 L126 10 Z" fill="#c98b54"/><path d="M118 12 L116 4 L122 10 Z" fill="#f0c9a8" stroke="none"/>
<path d="M92 36 C100 40 106 48 106 58 C98 60 90 56 86 48 Z" fill="#e8c9a4" stroke="none"/>
<path d="M118 52 C128 50 136 54 142 60" fill="none" stroke-width="5"/><path d="M118 52 C128 50 136 54 142 60" fill="none" stroke="#c98b54" stroke-width="2.4"/>
<ellipse cx="156" cy="30" rx="3.6" ry="3" fill="#2a1d14"/>
${eye(138,22,2.4)}</g>`;

/* 모사사우루스: 바다에 살던 큰 파충류 */
ART.mosasaurus=`<g ${O}>
<path d="M44 56 C34 56 22 50 14 38 L2 24 L20 36 L16 52 L4 72 C16 66 24 64 34 66 C38 66 42 62 44 56 Z" fill="#4f726c"/>
<path d="M40 54 C60 38 100 34 130 40 C150 44 166 46 180 42 L197 44 C199 50 196 56 188 58 L178 60 C160 62 142 70 122 72 C90 76 62 72 40 62 Z" fill="#5f8a82"/>
<path d="M44 62 C66 74 94 76 122 72 C142 70 160 62 178 60 L188 58 C176 60 160 58 140 64 C110 72 74 70 44 62 Z" fill="#d6e4d4" stroke="none"/>
<path d="M96 70 L82 94 L112 76 Z" fill="#4f726c"/><path d="M62 66 L54 84 L76 70 Z" fill="#4f726c"/>
<path d="M186 58 C178 62 168 62 160 62" fill="none" stroke-width="1.8"/>
<path d="M184 56 l2 4 l2 -4 M176 58 l2 4 l2 -4 M168 59 l2 4 l2 -4 M184 46 l2 -4 l2 4 M176 44 l2 -4 l2 4" fill="#fff" stroke-width="1.1"/>
<path d="M70 40 l4 -6 l4 6 M90 38 l4 -6 l4 6 M110 38 l4 -6 l4 6 M130 42 l4 -6 l4 6" fill="#4a6e68" stroke-width="1.6"/>
${eye(166,46,2.6)}</g>`;

/* 플레시오사우루스: 긴 목과 네 개의 지느러미 */
ART.plesiosaurus=`<g ${O}>
<path d="M46 62 C30 62 18 68 6 78 C20 76 32 76 44 74 Z" fill="#4f7a8a"/>
<path d="M44 66 C56 50 92 46 116 54 C128 58 134 64 132 72 C124 82 96 86 70 82 C54 80 44 74 44 66 Z" fill="#6a97a6"/>
<path d="M118 58 C136 46 146 28 150 12 C154 4 166 2 176 6 C186 10 192 16 190 22 C184 24 176 24 168 22 C166 34 160 52 146 70 C140 76 130 76 124 70 Z" fill="#6a97a6"/>
<path d="M58 76 C74 84 104 86 128 74 C112 80 86 80 58 76 Z" fill="#d8e6df" stroke="none"/>
<path d="M92 80 L74 96 L108 86 Z" fill="#4f7a8a"/><path d="M60 74 L46 90 L76 80 Z" fill="#4f7a8a"/>
<path d="M120 76 L110 94 L138 80 Z" fill="#4f7a8a"/>
<path d="M190 22 C182 26 174 26 168 24" fill="none" stroke-width="1.6"/>
<path d="M184 22 l1.6 3 l1.6 -3 M177 24 l1.6 3 l1.6 -3" fill="#fff" stroke-width="1"/>
${eye(176,12,2.4)}</g>`;
})();
