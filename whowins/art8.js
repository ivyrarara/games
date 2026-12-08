/* 동물 그림 8 — 큰 초식동물 · 특이한 체형 */
(function(){
const ART=window.WW_ART, {P,eye,shadow,tr,lt,dk}=window.WW_H, {ell,quad,torso,leg,tailP}=window.WW_Q, {stripes,spots}=window.WW_M7;
const nail=(x,y)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="2.2" ry="1.4" fill="#e9e1cf"/>';

/* 코끼리 */
function elHead(c,o){ o=o||{}; const t=o.trunk||c;
  return P('M6,-2 C14,4 20,16 20,30 C20,40 22,45 29,45 C34,45 34,50 29,52 C18,54 11,46 11,32 C11,22 9,14 0,8Z',t)
   +(o.tusk===false?'':P('M10,12 C20,10 30,16 32,26 C28,20 20,17 10,17Z','#f1ead7',{plain:1}))
   +P(ell(-4,-2,17,19),c)+P('M-12,-10 C-26,-14 -28,12 -20,18 C-14,22 -8,14 -8,4Z',dk(c,.12),{x:'<path d="M-14,-6 C-22,-6 -22,8 -17,13 C-12,12 -10,4 -12,-2Z" fill="#c99aa0" opacity=".55"/>'})
   +eye(5,-5,2.1); }
const el=(c,o)=>quad(Object.assign({c,bx:92,by:46,bw:54,bh:25,hx:152,hy:40,hs:.95,hm:1,hdx:0,lw:19,G:90,bend:1,tor:{rk:.85,sk:1.05,tuck:.02},nk:.9,nh:15,legO:{pw:22,ph:5},hindO:{pw:22,ph:5,bend:1},
  tail:P('M52,48 C40,52 36,62 40,76 C42,70 44,62 52,58Z',dk(c,.1),{sw:0})},o||{}));
ART.elephant=el('#9aa4af',{headSvg:elHead('#9aa4af')})+'';
ART.mammoth=el('#7c5434',{headSvg:'<path d="M-30,-20 C-14,-34 14,-34 20,-14 C26,-30 30,-8 22,6Z" fill="#5d3a20" opacity="0"/>'+elHead('#7c5434',{trunk:'#6c4628'}),bellyC:'#a8744a',
  x:'<path d="M40,62 l3,10 l3,-8 l3,10 l3,-8 l3,10 l3,-8 l3,10 l3,-8 l3,10 l3,-8 l3,10 l3,-8 l3,10 l3,-8 l3,10 l3,-8 l3,10 l3,-8 l3,10 l3,-8 l3,10 l3,-8 l3,10 l3,-8 L130,62Z" fill="#4d2f18"/>'});
ART.mammoth=ART.mammoth.replace('</svg>','')+P('M128,22 C134,12 148,14 154,24 C150,18 138,18 132,26Z','#5d3a20',{sw:0});

/* 코뿔소 */
const rhHead=c=>P('M-14,-8 C-6,-14 6,-12 14,-4 C22,2 30,8 32,14 C30,19 22,19 16,17 C8,17 -4,15 -12,9 C-16,3 -16,-4 -14,-8Z',c)
  +P('M20,6 C26,-4 30,-12 37,-17 C35,-7 33,2 31,9Z','#e8e0cc',{plain:1})+P('M10,-2 C12,-10 15,-13 18,-14 C17,-8 16,-3 15,2Z','#e8e0cc',{plain:1})
  +P('M-8,-10 C-8,-18 -3,-20 -1,-16 C0,-13 -2,-10 -4,-9Z',dk(c,.15),{sw:0})+eye(2,-3,2)+'<ellipse cx="28" cy="13" rx="1.6" ry="1" fill="#2a2a2e"/>';
ART.rhino=quad({c:'#9ea4ac',bx:92,by:50,bw:52,bh:23,hx:150,hy:42,hs:1,hm:1.05,hdx:0,headSvg:rhHead('#9ea4ac'),lw:15,G:90,bend:1,tor:{rk:.9,sk:1.1,tuck:.02},nk:.8,nh:12,legO:{pw:18,ph:4},hindO:{pw:18,ph:4,bend:1},
  tail:P('M52,48 C42,50 38,58 40,68 C44,62 46,56 52,54Z','#8a9097',{sw:0})});

/* 하마 */
const hiHead=c=>P('M-14,-8 C-6,-14 10,-14 20,-9 C30,-7 36,0 36,8 C36,15 28,18 20,18 C8,20 -8,18 -14,11 C-18,5 -18,-3 -14,-8Z',c,{x:'<ellipse cx="20" cy="14" rx="14" ry="4" fill="#d9bfc4" opacity=".7"/>'})
  +P('M-8,-10 C-8,-17 -2,-18 0,-14 C1,-11 -2,-9 -4,-9Z',dk(c,.15),{sw:0})+P(ell(5,-11,4.5,3.6),c,{plain:1})+eye(5,-11,1.9)+'<ellipse cx="31" cy="1" rx="1.6" ry="1.2" fill="#3a2a30"/><path d="M26,12 C22,14 16,14 10,12" fill="none" stroke="#5a4650" stroke-width="1.3" stroke-linecap="round"/>'
  +P('M24,12 l2,4 l2,-4Z','#f4efe3',{plain:1})+'';
ART.hippo=quad({c:'#a08ea4',bx:92,by:55,bw:54,bh:24,hx:148,hy:48,hs:1,hm:1.1,hdx:0,headSvg:hiHead('#a08ea4'),lw:15,G:90,bend:1,tor:{rk:.85,sk:1,tuck:0},nk:.9,nh:15,bellyC:'#d3b9c0',legO:{pw:18,ph:4},hindO:{pw:18,ph:4,bend:1},
  tail:P('M52,52 C44,54 40,60 42,66 C46,62 48,58 52,58Z','#8c7a90',{sw:0})});

/* 아프리카물소 */
const buHead=c=>P('M-14,-6 C-6,-12 8,-10 16,-4 C24,2 28,10 26,16 C22,20 14,20 8,18 C-2,18 -10,14 -14,8 C-16,3 -16,-3 -14,-6Z',c)
  +P('M-12,-8 C-24,-6 -30,-18 -24,-28 C-22,-20 -16,-14 -6,-12Z','#e8dfc8',{plain:1})+P('M6,-10 C0,-24 -12,-30 -20,-22 C-12,-24 -4,-18 2,-8Z','#d8cdb0',{plain:1})
  +P('M-14,-2 C-24,0 -26,8 -18,10 C-12,8 -10,4 -10,0Z',dk(c,.15),{sw:0})+eye(2,-3,2)+'<ellipse cx="25" cy="14" rx="2" ry="1.5" fill="#201a1a"/>';
ART.buffalo=quad({c:'#4c4039',bx:94,by:50,bw:54,bh:24,hx:150,hy:50,hs:.95,hm:1.12,hdx:0,headSvg:buHead('#4c4039'),lw:11,G:90,bend:2,tor:{rk:.9,sk:1.15,tuck:.04},nk:.85,nh:12,bellyC:'#6e5c50',
  tail:P('M52,50 C42,54 40,66 42,78 C46,72 46,62 52,58Z','#3a302b',{sw:0})+'<path d="M42,76 q-4,6 0,10 q4,-4 2,-10Z" fill="#2a2320"/>',legO:{pw:13,ph:4},hindO:{pw:13,ph:4}});

/* 기린 */
(function(){ const c='#ebb94f', sp='#a86a2a';
  const body=quad({c,bx:89,by:52,bw:30,bh:11,hx:300,hy:300,headSvg:'<g/>',noNeck:1,lw:6,G:92,bend:3,tor:{rk:.9,sk:1.1,tuck:.08},nk:.1,nh:1,
    legO:{pw:8,ph:3,tw:.7},hindO:{pw:8,ph:3,tw:.7},x:spots(58,118,40,64,10,sp,'dot',3),legX:spots(0,200,52,92,12,sp,'dot',8),
    tail:'<g transform="translate(8 6)">'+P('M52,46 C44,48 40,60 40,72 C43,64 46,56 52,54Z',c,{sw:0})+'<path d="M40,72 q-3,6 0,10 q3,-4 1,-10Z" fill="#6a4020"/></g>'});
  const neck='<path d="M106,58 C110,42 116,26 126,12" fill="none" stroke="'+c+'" stroke-width="10" stroke-linecap="round"/><ellipse cx="108" cy="56" rx="11" ry="9" fill="'+c+'"/>'+[[110,46],[114,36],[118,27],[122,19]].map(p=>'<circle cx="'+p[0]+'" cy="'+p[1]+'" r="2.1" fill="'+sp+'"/>').join('');
  const mane='<path d="M118,10 C116,24 108,38 100,48" stroke="#8a5a2a" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".75"/>';
  const head=P('M116,0 C118,-8 130,-10 138,-6 C146,-4 152,-1 152,3 C150,7 145,7 141,6 C134,8 124,8 116,4Z',c)
    +'<path d="M122,-8 l-1,-5 M128,-9 l1,-5" stroke="#6a4020" stroke-width="1.6" stroke-linecap="round"/><circle cx="121" cy="-14" r="2" fill="#6a4020"/><circle cx="129" cy="-14" r="2" fill="#6a4020"/>'
    +P('M118,-4 C114,-10 118,-14 122,-10Z',dk(c,.1),{sw:0})+eye(133,-3,2)+'<ellipse cx="150" cy="2" rx="1.6" ry="1.2" fill="#3a2418"/><path d="M148,5 C144,6 140,6 137,5" stroke="#7a5030" stroke-width="1" fill="none"/>';
  ART.giraffe=neck+body+'<g transform="translate(115 9) scale(.72) translate(-116 0)">'+head+'</g>'; })();


/* 고릴라: 팔로 땅을 짚는 자세 */
(function(){ const c='#3d3d45', f='#5a5a64', d=dk(c,.2);
  const hl=(x,y,rx,ry,r)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+lt(c,.45)+'" opacity=".28" transform="rotate('+(r||0)+' '+x+' '+y+')"/>';
  ART.gorilla=shadow(100,92,72,3)
   +P('M64,66 C58,78 62,90 76,90 L98,90 C102,86 96,82 90,80 C88,74 88,70 88,66Z',d)
   +P('M110,40 C124,46 130,68 126,90 L144,90 C148,68 142,44 130,34Z',d)
   +P('M40,70 C34,46 58,26 92,26 C124,26 148,38 148,58 C148,74 130,82 108,84 C80,88 44,86 40,70Z',c,{x:hl(70,44,12,6,-14)+hl(106,40,9,5,-8)+'<path d="M30,70 C60,60 120,64 150,70 L150,100 L30,100Z" fill="'+d+'" opacity=".35"/>'})
   +P('M52,70 C46,82 52,92 66,92 L92,92 C96,88 90,84 84,82 C82,76 82,72 82,68Z',c,{x:hl(66,78,5,7,10)})
   +P('M118,36 C134,42 142,68 138,90 L158,90 C162,66 154,38 138,28Z',c,{x:hl(136,48,4,10,-8)})
   +P('M134,88 C134,94 142,96 158,96 L166,96 C168,90 164,86 158,86Z',f,{sw:0})
   +P('M136,22 C132,8 150,0 166,6 C180,10 186,24 180,36 C174,46 158,50 146,44 C138,40 136,30 136,22Z',c)
   +P('M138,6 C146,-2 164,-2 172,6 C166,6 150,6 138,6Z',f,{sw:0})
   +P('M150,28 C158,22 174,24 180,32 C182,42 176,48 166,48 C156,48 150,40 150,28Z','#6a6a74',{sw:0})
   +'<path d="M146,22 C154,17 168,18 174,24" stroke="#1c1c24" stroke-width="3" fill="none" stroke-linecap="round"/>'+eye(160,29,2.1)+'<ellipse cx="174" cy="38" rx="1.8" ry="1.2" fill="#1c1c24"/><path d="M158,44 C164,47 172,46 178,42" stroke="#1c1c24" stroke-width="1.4" fill="none" stroke-linecap="round"/>'; })();

/* 붉은캥거루: 두 발로 서서 꼬리로 균형 */
(function(){ const c='#cf8e57', b='#f1d4a8';
  ART.kangaroo=shadow(100,92,78,3)
   +P('M84,70 C52,72 28,82 8,90 L16,94 C42,92 70,90 92,86Z',dk(c,.1),{sw:0})  // 꼬리
   +P('M70,56 C72,40 90,34 106,40 C124,48 126,66 116,80 C112,86 104,88 96,86 L80,86 C70,82 66,70 70,56Z',c,{x:'<ellipse cx="86" cy="58" rx="7" ry="13" fill="'+lt(c,.4)+'" opacity=".5" transform="rotate(12 86 58)"/><ellipse cx="108" cy="74" rx="8" ry="8" fill="'+b+'" opacity=".85"/>'})
   +P('M70,70 C62,84 66,90 78,90 L110,90 C112,86 104,84 96,84 C90,78 90,72 92,66Z',dk(c,.08))
   +P('M96,86 L96,92 L130,92 C134,88 128,84 120,86Z',dk(c,.2),{sw:0})
   +P('M104,40 C108,26 118,20 128,24 C136,28 138,36 134,44 C128,52 112,52 104,46Z',c)
   +P('M122,10 C120,2 126,-4 130,0 C132,4 130,12 128,18Z',c)+P('M130,14 C130,4 138,0 140,6 C140,10 136,16 134,20Z',dk(c,.1),{sw:0})
   +P('M124,22 C134,14 148,16 154,22 C158,28 154,36 146,38 C136,40 128,36 126,30Z',b)
   +P('M138,24 C146,20 154,22 158,26 C158,32 152,36 146,36Z',c,{sw:0})
   +eye(135,22,2)+'<ellipse cx="156" cy="26" rx="2.4" ry="1.8" fill="#2a1a14"/>'
   +P('M110,46 C118,54 124,62 122,72 C118,70 112,62 106,54Z',b)+P('M118,60 l6,2 l-1,3 l-7,-1Z',dk(c,.2),{sw:0}); })();

/* 바다코끼리 */
(function(){ const c='#a9805f';
  ART.walrus=shadow(100,92,76,3)
   +P('M10,84 C4,76 8,66 22,64 L40,70 L38,90 C24,92 14,90 10,84Z',dk(c,.1))
   +P('M26,62 C26,40 56,32 92,34 C132,36 158,48 162,66 C164,80 150,90 126,91 C90,93 52,92 38,88 C28,82 26,72 26,62Z',c,{x:'<ellipse cx="70" cy="52" rx="14" ry="9" fill="'+lt(c,.4)+'" opacity=".28" transform="rotate(-8 70 52)"/><ellipse cx="116" cy="56" rx="10" ry="7" fill="'+lt(c,.4)+'" opacity=".45"/>'})
   +P('M116,74 C128,76 142,84 146,92 L120,92 C112,88 110,80 116,74Z',dk(c,.14))
   +P('M140,40 C140,26 154,20 166,24 C178,28 184,38 182,50 C180,62 170,68 158,66 C146,64 140,54 140,40Z',c)
   +P('M158,44 C164,38 176,38 182,44 C184,54 178,62 170,62 C162,62 158,54 158,44Z','#cba283',{sw:0})
   +'<g fill="#3a2a20"><circle cx="166" cy="46" r="1"/><circle cx="172" cy="46" r="1"/><circle cx="169" cy="51" r="1"/><circle cx="164" cy="52" r="1"/><circle cx="175" cy="52" r="1"/></g>'
   +'<ellipse cx="177" cy="43" rx="2.4" ry="1.8" fill="#2a1a14"/>'+eye(152,36,2)
   +P('M158,58 C158,70 160,82 162,92 L166,92 C167,82 167,70 166,58Z','#f6efdc',{plain:1})+P('M170,58 C170,70 172,82 174,92 L178,92 C179,82 179,70 177,58Z','#f6efdc',{plain:1}); })();
})();
