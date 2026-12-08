/* 동물 그림 10 — 공룡 · 파충류 · 뱀 */
(function(){
const ART=window.WW_ART, {P,eye,shadow,lt,dk}=window.WW_H, {ell,quad,tailP}=window.WW_Q, {stripes,spots}=window.WW_M7;
const hl=(x,y,rx,ry,r,c)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+lt(c,.45)+'" opacity=".28" transform="rotate('+(r||0)+' '+x+' '+y+')"/>';
const teeth=(x0,x1,y,n,s,dir)=>{ let t='<g fill="#fffdf3">'; for(let i=0;i<n;i++){ const x=x0+(x1-x0)*i/(n-1); t+='<path d="M'+(x-1.5)+','+y+' L'+x+','+(y+(dir||1)*(s||3))+' L'+(x+1.5)+','+y+'Z"/>'; } return t+'</g>'; };

/* ---------- 두 발 공룡 ---------- */
function theropod(c,b,o){ o=o||{}; const k=o.k||1, dkc=dk(c,.18);
  const far='<g opacity="1">'+P('M104,68 C100,80 100,88 98,94 L120,94 C124,90 120,86 118,82 C120,76 120,72 120,68Z',dkc)+'</g>';
  return shadow(100,93,80,3)
   +P('M80,50 C56,52 28,60 4,76 C30,72 58,72 82,78Z',c)
   +far
   +P('M72,50 C80,32 112,30 132,40 C142,46 144,56 140,66 C136,78 116,84 96,82 C80,80 68,66 72,50Z',c,{x:'<path d="M60,64 C90,76 130,76 150,62 L150,100 L60,100Z" fill="'+b+'"/>'+(o.x||'')+hl(98,46,14,5,-6,c)+hl(122,52,8,4,-12,c)})
   +P('M100,68 C96,80 96,88 94,94 L116,94 C120,90 116,86 114,82 C116,76 116,72 116,68Z',c,{x:'<ellipse cx="106" cy="72" rx="6" ry="9" fill="'+lt(c,.4)+'" opacity=".4"/>'})
   +'<path d="M94,94 l-4,0 M99,94 l-1,3 M107,94 l0,3 M114,94 l2,3" stroke="'+dkc+'" stroke-width="2" stroke-linecap="round"/>'
   +P('M130,40 C136,32 144,26 154,24 C166,20 184,22 196,32 C198,38 194,42 188,44 L170,46 C162,52 150,56 140,58Z',c,{x:'<path d="M150,46 C170,48 190,46 198,42 L198,60 L150,60Z" fill="'+b+'" opacity=".9"/>'+(o.hx||'')})
   +P('M150,46 C164,48 180,50 192,46 C190,54 176,56 160,56Z',dk(c,.08),{sw:0})
   +teeth(160,190,46,7,3.4,1)+teeth(168,190,47,5,2.6,-1).replace('<g','<g transform="translate(0 6)"')
   +eye(166,30,2.4)+'<ellipse cx="193" cy="33" rx="1.4" ry="1" fill="#2a1a14"/>'
   +'<path d="M150,30 C158,28 166,28 172,30" stroke="'+dk(c,.4)+'" stroke-width="1.6" fill="none" stroke-linecap="round"/>'
   +(o.arm===false?'':P('M136,58 C144,62 150,66 148,72 C144,70 138,66 134,62Z',dkc,{sw:0})+'<path d="M148,72 l3,2 M146,72 l2,3" stroke="'+dkc+'" stroke-width="1.6" stroke-linecap="round"/>')
   +(o.top||''); }
ART.trex=theropod('#6f9a55','#d8e0a8',{x:'<g fill="#4f7a3a" opacity=".5"><ellipse cx="100" cy="42" rx="4" ry="2"/><ellipse cx="116" cy="44" rx="4" ry="2"/><ellipse cx="86" cy="50" rx="3.5" ry="2"/></g>'});
ART.allo=theropod('#c0693a','#efd2a8',{x:'<g fill="#7a3a1c" opacity=".45"><path d="M80,42 l8,12 l4,-14Z M100,38 l8,14 l4,-14Z M120,42 l6,12 l4,-12Z"/></g>',hx:'',top:P('M158,22 C160,14 166,14 168,22Z','#8a4422',{sw:0})+P('M168,20 C170,12 176,12 178,22Z','#8a4422',{sw:0})});
ART.spino=theropod('#4e90a0','#d6e8d2',{top:P('M84,40 C86,18 98,8 112,10 C122,12 130,22 134,38 C122,32 100,32 84,40Z','#c0603c',{x:'<g stroke="#8a3a22" stroke-width="2" opacity=".7"><path d="M92,38 L94,20 M102,34 L104,14 M112,34 L114,14 M122,36 L124,20"/></g>'}),hx:''});
/* 벨로키랍토르: 작고 날렵, 깃털, 큰 낫발톱 */
ART.raptor=(()=>{ const c='#b08850', b='#ecdcb4', d=dk(c,.2);
  return shadow(100,93,70,3)
   +P('M76,54 C54,52 30,56 6,66 C32,66 56,68 78,70Z',c)+'<g fill="#c0392b" opacity=".85"><path d="M6,66 l-4,-8 l10,4Z M12,64 l-2,-10 l8,6Z"/></g>'
   +P('M108,70 C106,80 108,88 108,92 L126,92 C128,88 122,86 120,84 C122,78 122,74 122,70Z',d)
   +P('M72,56 C78,40 104,38 122,46 C132,52 134,62 128,70 C122,80 104,82 90,78 C78,74 70,66 72,56Z',c,{x:'<path d="M60,66 C90,76 124,76 140,66 L140,100 L60,100Z" fill="'+b+'"/><g stroke="#6a4a24" stroke-width="2" opacity=".5" fill="none"><path d="M86,46 l4,8 M96,44 l4,8 M106,44 l4,8"/></g>'+hl(96,52,10,4,-6,c)})
   +P('M96,72 C92,82 94,90 92,94 L112,94 C116,90 110,88 108,86 C110,80 110,76 110,72Z',c,{x:'<ellipse cx="102" cy="76" rx="5" ry="7" fill="'+lt(c,.4)+'" opacity=".4"/>'})
   +'<path d="M92,94 C88,92 86,86 88,82" stroke="#f4f1e8" stroke-width="3" fill="none" stroke-linecap="round"/>'
   +P('M118,48 C124,40 132,34 140,32 C152,28 170,30 182,36 C186,40 184,44 180,46 L162,48 C154,54 142,58 132,58Z',c,{x:'<path d="M140,48 C160,50 180,48 188,44 L188,62 L140,62Z" fill="'+b+'" opacity=".9"/>'})
   +teeth(158,180,48,6,2.8,1)+eye(150,36,2.3)+'<ellipse cx="182" cy="38" rx="1.3" ry="1" fill="#2a1a14"/>'
   +P('M124,60 C134,62 142,66 148,74 C150,78 148,80 146,78 C140,72 132,68 124,66Z',d,{sw:0})+'<path d="M146,76 l4,3 M144,74 l5,1 M143,72 l5,-2" stroke="#f4f1e8" stroke-width="1.8" stroke-linecap="round"/>'
   +'<g fill="'+d+'" opacity=".9"><path d="M122,60 l10,2 l-6,6Z M124,66 l10,2 l-8,5Z"/></g>'; })();

/* ---------- 네 발 공룡 (골격 재사용) ---------- */
const tHead=(c,b)=>P('M-12,-14 C-4,-22 12,-18 18,-8 C26,-4 34,2 34,10 C30,16 20,16 12,14 C2,16 -8,12 -12,4Z',c)+eye(4,-6,2.2)+'<ellipse cx="29" cy="6" rx="1.5" ry="1" fill="#2a1a14"/>';
/* 트리케라톱스 */
ART.trike=quad({c:'#b79a62',bx:98,by:54,bw:50,bh:22,hx:150,hy:50,hs:1,hm:1,hdx:0,lw:13,G:90,bend:2,tor:{rk:.85,sk:1,tuck:.02},nk:.8,nh:11,legO:{pw:16,ph:4},hindO:{pw:16,ph:4},
  tail:P('M54,54 C40,58 22,68 8,84 C28,78 44,72 56,68Z','#a58a54',{sw:0}),
  headSvg:P('M-22,-26 C-8,-40 20,-34 26,-12 C22,-4 14,0 8,2 C-8,0 -20,-8 -22,-26Z','#cf7a4a',{x:'<g fill="#f0d8b0" opacity=".8"><circle cx="-12" cy="-24" r="3"/><circle cx="0" cy="-30" r="3"/><circle cx="12" cy="-27" r="3"/><circle cx="20" cy="-18" r="3"/></g>'})
   +P('M-8,-6 C0,-14 16,-10 24,-2 C34,4 40,8 40,14 C36,20 26,20 18,18 C6,20 -6,14 -10,6Z','#b79a62')
   +P('M26,6 C34,-6 40,-18 46,-24 C42,-12 40,-2 38,10Z','#f1e8d0',{plain:1})+P('M8,-8 C8,-18 12,-24 16,-28 C16,-18 16,-12 16,-6Z','#f1e8d0',{plain:1})
   +P('M18,16 C26,16 34,16 40,14 C38,20 28,22 20,22Z','#e0c890',{sw:0})+eye(2,-2,2.2)+'<ellipse cx="38" cy="12" rx="1.4" ry="1" fill="#2a1a14"/>'});
/* 프로토케라톱스: 더 작고 뿔 없는 프릴 */
ART.proto=quad({c:'#c2a56a',bx:98,by:58,bw:50,bh:17,hx:152,hy:54,hs:.85,hm:1,hdx:0,lw:9,G:90,bend:2,tor:{rk:.85,sk:1,tuck:.06},nk:.8,nh:9,
  tail:P('M54,58 C40,62 22,70 8,86 C28,80 44,74 56,70Z','#b0944f',{sw:0}),
  headSvg:P('M-24,-26 C-8,-42 20,-36 28,-10 C22,-2 14,2 8,2 C-8,0 -22,-8 -24,-26Z','#d98a52',{x:'<g fill="#f6e0b8" opacity=".85"><circle cx="-14" cy="-24" r="2.6"/><circle cx="-2" cy="-30" r="2.6"/><circle cx="10" cy="-28" r="2.6"/><circle cx="20" cy="-20" r="2.6"/></g>'})
   +P('M-8,-6 C0,-14 16,-10 24,-2 C34,4 40,8 40,14 C36,20 26,20 18,18 C6,20 -6,14 -10,6Z','#c2a56a')
   +P('M34,-2 C36,-8 40,-12 42,-12 C42,-6 40,0 38,4Z','#f1e8d0',{plain:1})+eye(2,-2,2.2)+'<ellipse cx="38" cy="12" rx="1.4" ry="1" fill="#2a1a14"/>'});
/* 스테고사우루스 */
ART.stego=quad({c:'#7e9d58',bx:90,by:56,bw:50,bh:22,hx:154,hy:68,hs:.7,hm:1,hdx:0,lw:12,G:91,bend:1,tor:{rk:1.15,sk:.8,tuck:.02},nk:.55,nh:7,
  tail:P('M52,60 C36,62 20,66 8,70 C24,74 40,74 54,72Z','#7a9654',{sw:0})+P('M10,60 L4,48 L16,58Z','#f1e8d0',{plain:1})+P('M18,66 L10,52 L24,62Z','#f1e8d0',{plain:1}),
  front:'',headSvg:P('M-12,-8 C-4,-14 14,-12 24,-4 C32,0 38,6 36,12 C30,16 20,16 12,14 C0,14 -10,8 -12,-8Z','#7e9d58')+eye(6,-3,2)+'<ellipse cx="33" cy="8" rx="1.4" ry="1" fill="#2a1a14"/>'});
ART.stego+=[[60,34,22,28],[76,28,26,32],[94,26,28,34],[112,30,26,32],[128,36,20,28]].map(([x,y,w,h])=>P('M'+x+','+(y+h)+' C'+(x-2)+','+(y+h*.4)+' '+(x+w*.4)+','+y+' '+(x+w*.5)+','+(y-2)+' C'+(x+w)+','+(y+h*.3)+' '+(x+w)+','+(y+h*.7)+' '+(x+w*.9)+','+(y+h)+'Z','#d9824a',{x:'<ellipse cx="'+(x+w*.4)+'" cy="'+(y+h*.4)+'" rx="'+w*.15+'" ry="'+h*.22+'" fill="#f4c090" opacity=".6"/>'})).join('');
/* 안킬로사우루스 */
ART.ankylo=quad({c:'#9b8664',bx:92,by:62,bw:50,bh:18,hx:150,hy:66,hs:.75,hm:1,hdx:0,lw:12,G:91,bend:1,tor:{rk:1,sk:.95,tuck:.02},nk:.5,nh:7,
  tail:P('M52,64 C36,68 22,74 12,80 L8,92 L26,92 L32,84 C44,80 52,76 56,72Z','#8f7b5a',{sw:0})+P('M4,78 C-2,84 -2,94 6,98 C16,98 22,92 20,82 C16,76 8,74 4,78Z','#b7a47e'),
  x:'<g fill="#d8c8a0"><ellipse cx="62" cy="48" rx="6" ry="4"/><ellipse cx="78" cy="42" rx="6" ry="4"/><ellipse cx="94" cy="40" rx="6" ry="4"/><ellipse cx="110" cy="42" rx="6" ry="4"/><ellipse cx="124" cy="48" rx="6" ry="4"/><ellipse cx="70" cy="58" rx="5" ry="3.4"/><ellipse cx="88" cy="54" rx="5" ry="3.4"/><ellipse cx="106" cy="54" rx="5" ry="3.4"/><ellipse cx="122" cy="58" rx="5" ry="3.4"/></g>',
  headSvg:P('M-12,-8 C-4,-14 14,-12 24,-4 C32,0 38,6 36,12 C30,16 20,16 12,14 C0,14 -10,8 -12,-8Z','#a08a66')+P('M-8,-10 L-12,-22 L0,-12Z','#d8c8a0',{plain:1})+P('M2,-12 L2,-24 L10,-10Z','#d8c8a0',{plain:1})+eye(8,-3,2)+'<ellipse cx="33" cy="8" rx="1.4" ry="1" fill="#2a1a14"/>'});
ART.ankylo+='<g fill="#d8c8a0"><path d="M50,52 l-6,-6 l8,0Z M56,48 l-4,-8 l8,2Z M134,50 l6,-6 l-2,8Z"/></g>';

/* ---------- 악어 · 도마뱀 (옆에서 본 기어가는 자세) ---------- */
function croc(c,b,o){ o=o||{}; const d=dk(c,.2), L=o.long||1;
  return shadow(100,92,86,3)
   +P('M52,66 C38,68 22,74 4,86 C24,84 42,80 56,78Z',c)
   +P('M92,72 C90,82 92,88 88,92 L104,92 C108,88 102,84 104,80Z',d)
   +P('M56,60 C60,48 90,44 118,46 C132,48 142,52 146,58 C150,62 154,62 196,64 C198,68 194,72 186,72 C170,72 156,72 146,74 C128,80 100,82 76,80 C60,78 52,70 56,60Z',c,{x:'<path d="M50,72 C100,76 150,76 200,72 L200,100 L50,100Z" fill="'+b+'"/><g fill="'+dk(c,.3)+'" opacity=".6">'+[66,78,90,102,114,126].map(x=>'<path d="M'+x+',48 l4,-6 l4,6Z"/>').join('')+'</g>'+hl(98,54,16,4,-4,c)+hl(150,60,14,3,-2,c)})
   +P('M54,64 C40,66 24,72 6,84 C24,82 40,78 52,74Z',c,{sw:0})
   +P('M122,76 C122,86 126,90 124,92 L140,92 C144,88 138,86 138,80Z',c)
   +P('M134,54 C134,47 146,45 148,52 C148,57 140,60 134,57Z',c,{sw:0})+'<circle cx="142" cy="52" r="3.4" fill="'+(o.eye||'#e8c84a')+'"/><ellipse cx="142.4" cy="52" rx="1" ry="2.4" fill="#10151c"/>'
   +'<path d="M196,68 C180,70 166,72 150,70" stroke="'+dk(c,.55)+'" stroke-width="1.6" fill="none" stroke-linecap="round"/>'+teeth(156,194,70,9,3,1).replace('<g','<g opacity=".95"')
   +'<ellipse cx="190" cy="62" rx="1.4" ry="1" fill="#10151c"/>'; }
ART.croc=croc('#7a8d52','#dfe0a8');
ART.seacroc=croc('#6c7a4e','#d2d6a4',{eye:'#d6b23a'});
ART.alligator=croc('#4f6b4a','#c9d0a0');
ART.komodo=(()=>{ const c='#8c7458', b='#d4c49c';
  return shadow(100,92,80,3)
   +P('M58,64 C40,66 22,74 4,88 C26,86 44,80 62,76Z',c)
   +P('M92,74 C92,84 94,88 92,92 L106,92 C110,88 102,84 104,80Z',dk(c,.2))
   +P('M56,62 C62,50 94,48 118,50 C130,52 138,54 142,58 C150,58 166,58 184,62 C190,64 190,70 184,72 C168,74 154,74 142,74 C126,80 100,82 78,80 C62,78 52,70 56,62Z',c,{x:'<path d="M50,72 C100,76 150,76 200,72 L200,100 L50,100Z" fill="'+b+'"/><g fill="#5a4630" opacity=".6">'+spots(60,150,52,72,9,'#5a4630','dot',2)+'</g>'+hl(98,56,16,4,-4,c)})
   +P('M124,76 C124,86 128,90 126,92 L142,92 C146,88 140,86 140,80Z',c)
   +'<circle cx="152" cy="58" r="2.6" fill="#e8c84a"/><circle cx="152" cy="58" r="1.2" fill="#10151c"/>'
   +'<path d="M184,68 C176,70 166,71 156,70" stroke="#4a382a" stroke-width="1.5" fill="none"/>'
   +'<path d="M186,68 C194,70 198,68 200,72 M200,72 l-4,3 M200,72 l-3,-2" stroke="#c0394a" stroke-width="1.6" fill="none" stroke-linecap="round"/>'; })();

/* ---------- 뱀: 굵은 선으로 몸을 그리기 ---------- */
function snake(d,c,o){ o=o||{}; const w=o.w||14, belly=o.belly||lt(c,.5);
  return '<path d="'+d+'" fill="none" stroke="'+dk(c,.18)+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round" transform="translate(0 1.5)"/>'
   +'<path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"/>'
   +'<path d="'+d+'" fill="none" stroke="'+(o.pat||dk(c,.35))+'" stroke-width="'+(w*.55)+'" stroke-linecap="butt" stroke-dasharray="'+(o.dash||'5 11')+'" opacity=".75"/>'
   +'<path d="'+d+'" fill="none" stroke="'+lt(c,.45)+'" stroke-width="'+(w*.18)+'" stroke-linecap="round" opacity=".55" transform="translate(0 '+(-w*.25)+')"/>'; }
const sHead=(x,y,c,o)=>{ o=o||{}; return P('M'+(x-6)+','+(y-8)+' C'+(x+4)+','+(y-11)+' '+(x+18)+','+(y-8)+' '+(x+22)+','+(y-1)+' C'+(x+22)+','+(y+6)+' '+(x+10)+','+(y+9)+' '+(x-4)+','+(y+8)+' C'+(x-10)+','+(y+4)+' '+(x-10)+','+(y-4)+' '+(x-6)+','+(y-8)+'Z',c)
  +'<path d="M'+(x+21)+','+(y+2)+' C'+(x+28)+','+(y+3)+' '+(x+32)+','+(y+7)+' '+(x+36)+','+(y+6)+' M'+(x+30)+','+(y+4)+' L'+(x+36)+','+(y+1)+'" stroke="#d63a4a" stroke-width="1.5" fill="none" stroke-linecap="round" opacity="'+(o.tongue===false?0:1)+'"/>'
  +eye(x+9,y-3,2.2,o.eye||'#f0d060'); };
ART.anaconda=shadow(100,93,80,3)+snake('M8,86 C30,70 40,92 62,82 C84,72 78,52 100,50 C124,48 120,70 142,66 C160,62 150,40 168,32',"#6f8a4a",{w:16,pat:'#2e3a22',dash:'4 12'})+sHead(160,30,'#6f8a4a');
ART.python=shadow(100,93,80,3)+snake('M6,84 C24,66 44,94 66,80 C86,66 92,46 116,50 C140,54 130,76 152,70 C170,64 164,44 176,38',"#c0a063",{w:13,pat:'#6a4a24',dash:'7 7'})+sHead(172,36,'#c0a063',{eye:'#e8d070'});
ART.mamba=shadow(100,93,80,3)+snake('M6,88 C30,82 40,70 62,76 C86,82 90,92 114,84 C136,76 130,56 152,50 C170,46 172,36 178,28',"#8f9488",{w:9,pat:'#5c6258',dash:'3 14'})+sHead(176,26,'#8f9488',{eye:'#d8d060'}).replace(/M\d+,\d+ C/,m=>m);
ART.kingcobra=(()=>{ const c='#7a7440';
  return shadow(100,93,80,3)+snake('M6,88 C30,84 44,74 70,80 C98,86 110,92 134,86 C156,80 150,60 156,40',c,{w:14,pat:'#3a3820',dash:'4 12'})
   +P('M146,36 C140,22 146,8 160,6 C174,8 180,22 172,38 C168,44 150,44 146,36Z',c,{x:'<path d="M152,30 C156,24 164,24 168,30 C166,38 156,40 152,30Z" fill="#c9bf70" opacity=".8"/>'})
   +P('M150,10 C152,0 168,0 172,10 C170,14 154,16 150,10Z',c)
   +'<path d="M170,8 l10,2 l-8,4Z" fill="'+c+'"/>'+eye(164,8,2,'#e8c050')+'<path d="M178,12 C184,14 188,18 192,17 M186,15 L192,12" stroke="#d63a4a" stroke-width="1.4" fill="none" stroke-linecap="round"/>'; })();
})();
