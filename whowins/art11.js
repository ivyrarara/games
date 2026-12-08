/* 동물 그림 11 — 새 */
(function(){
const ART=window.WW_ART, {P,eye,shadow,lt,dk}=window.WW_H, {ell}=window.WW_Q;
const hl=(x,y,rx,ry,r,c)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+lt(c,.45)+'" opacity=".45" transform="rotate('+(r||0)+' '+x+' '+y+')"/>';
const ln=(d,c,w)=>'<path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="'+(w||3)+'" stroke-linecap="round" stroke-linejoin="round"/>';

/* 맹금류: 흰머리수리 · 하피독수리 */
function raptor(o){ const c=o.c, h=o.h, t=o.t, d=dk(c,.2);
  return shadow(100,93,66,3)
   +P('M72,58 C44,60 20,74 6,94 C24,94 48,90 74,80Z',t)
   +P('M62,50 C60,36 80,28 104,32 C128,36 142,50 138,68 C134,82 112,90 90,88 C68,86 62,70 62,50Z',c,{x:(o.belly?'<path d="M96,62 C112,58 134,62 142,70 L136,92 L96,92Z" fill="'+o.belly+'"/>':'')+hl(86,48,12,6,-12,c)+hl(108,70,8,12,10,c)})
   +P('M44,52 C70,40 110,52 126,76 C100,84 62,78 44,52Z',d,{x:'<g stroke="'+dk(c,.45)+'" stroke-width="1.4" opacity=".5"><path d="M60,58 L84,70 M70,54 L96,70 M82,52 L108,70"/></g>'})
   +P('M110,34 C110,18 128,10 144,14 C158,18 160,34 152,44 C146,52 132,52 124,46 C116,44 110,40 110,34Z',h)
   +P('M149,24 C156,22 163,24 168,29 C170,33 169,38 166,41 C166,36 162,33 158,33 C154,33 151,32 149,30Z',o.beak||'#f0b92c')
   +'<path d="M151,30 C156,32 161,32 165,31" stroke="'+dk(o.beak||'#f0b92c',.45)+'" stroke-width="1.2" fill="none"/>'
   +'<circle cx="141" cy="26" r="2.8" fill="#f3e7a0"/><circle cx="141.6" cy="26" r="1.5" fill="#10151c"/><path d="M134,20 C140,18 146,20 148,24" stroke="'+dk(h,.5)+'" stroke-width="1.6" fill="none"/>'
   +(o.crest||'')
   +ln('M96,86 L96,94 M112,86 L112,94',o.leg||'#f0b92c',4.4)+'<path d="M90,94 h14 M106,94 h14" stroke="'+(o.leg||'#f0b92c')+'" stroke-width="3" stroke-linecap="round"/>'; }
ART.eagle=raptor({c:'#5a3b25',h:'#fbfaf4',t:'#fbfaf4'});
ART.harpy=raptor({c:'#59616c',h:'#aeb4ba',t:'#3c424b',belly:'#e9ebee',beak:'#2c3138',leg:'#d8b94a',crest:P('M118,18 C112,6 122,-2 128,8 C132,2 142,4 138,16Z','#3c424b',{sw:0})+P('M120,36 C112,44 112,60 122,64 C132,58 134,46 128,38Z','#2c3138',{sw:0})});

/* 큰뿔부엉이 */
ART.owl=(()=>{ const c='#9a7b52', b='#e8d6b0';
  return shadow(100,93,50,3)
   +P('M96,62 C96,50 110,44 124,48 C140,54 140,76 126,86 C112,92 98,84 96,62Z','#6e5638',{sw:0})
   +P('M68,50 C66,30 84,22 106,24 C130,26 142,42 140,64 C138,80 120,90 100,90 C78,88 68,72 68,50Z',c,{x:'<ellipse cx="104" cy="68" rx="22" ry="20" fill="'+b+'"/><g stroke="#6e5638" stroke-width="2" opacity=".5" fill="none"><path d="M92,60 q4,4 8,0 M106,60 q4,4 8,0 M98,70 q4,4 8,0 M112,70 q4,4 8,0 M104,80 q4,4 8,0"/></g>'+hl(88,40,10,5,-14,c)})
   +P('M70,26 C66,10 76,4 86,8 C90,14 92,22 94,28Z',dk(c,.12))+P('M104,24 C108,10 118,6 126,10 C124,16 120,22 116,28Z',dk(c,.12))
   +P('M80,28 C80,22 100,20 120,28 C126,38 124,54 112,58 C100,62 86,56 82,44 C80,38 80,32 80,28Z','#c9ac80',{sw:0})
   +'<circle cx="94" cy="40" r="9" fill="#f6df8a"/><circle cx="116" cy="40" r="9" fill="#f6df8a"/><circle cx="96" cy="40" r="5.4" fill="#10151c"/><circle cx="114" cy="40" r="5.4" fill="#10151c"/><circle cx="97.6" cy="38" r="1.6" fill="#fff"/><circle cx="115.6" cy="38" r="1.6" fill="#fff"/>'
   +'<path d="M101,46 L105,56 L109,46Z" fill="#d9a53a"/><path d="M88,32 C92,28 98,28 102,31 M108,31 C112,28 118,28 122,32" stroke="#5a4328" stroke-width="2" fill="none" stroke-linecap="round"/>'
   +ln('M92,88 L92,94 M116,88 L116,94','#d9b255',4.6)+'<path d="M86,94 h14 M110,94 h14" stroke="#d9b255" stroke-width="3" stroke-linecap="round"/>'; })();

/* 타조 */
ART.ostrich=(()=>{ const sk='#e4a99a';
  return shadow(96,93,70,3)
   +ln('M88,58 L86,92 M104,58 L108,92',sk,7)+'<path d="M80,93 h14 M102,93 h16" stroke="#d98b80" stroke-width="4" stroke-linecap="round"/>'
   +ln('M100,60 C116,56 122,34 138,14',sk,10)+'<ellipse cx="106" cy="56" rx="12" ry="10" fill="'+sk+'"/>'
   +'<g transform="translate(0 -8)">'
   +P('M40,56 C40,38 70,30 98,34 C126,38 140,52 132,68 C124,80 96,84 70,80 C48,76 40,68 40,56Z','#2b2f38',{x:hl(84,46,14,6,-8,'#2b2f38')})
   +P('M30,52 C20,46 14,50 12,58 C22,60 34,62 44,66Z','#f6f6f2')+P('M62,78 C80,86 110,86 124,76 C112,82 82,84 62,78Z','#f6f6f2',{sw:0})+'</g>'
   +'<g transform="translate(2 1)">'+P('M130,2 C132,-4 144,-4 150,2 C158,4 166,8 168,10 C166,14 158,14 150,12 C142,12 134,10 130,6Z',sk)
   +'<path d="M168,10 C160,12 152,12 148,11" stroke="#a8665c" stroke-width="1.2" fill="none"/>'+eye(142,3,2.2,'#f3f0e6')+'</g>'; })();

/* 화식조 */
ART.cassowary=(()=>{ const c='#20232c';
  return shadow(98,93,66,3)
   +ln('M90,72 L88,92 M106,72 L110,92','#c9c7a0',7)+'<path d="M82,93 h14 M104,93 h16" stroke="#aaa882" stroke-width="4" stroke-linecap="round"/>'
   +ln('M104,64 C120,60 128,42 140,24','#3a6fd0',15)+'<ellipse cx="108" cy="62" rx="15" ry="12" fill="#3a6fd0"/>'+'<path d="M134,34 C138,42 134,50 132,56 L138,58 C142,48 144,40 142,32Z" fill="#d83a3a" opacity=".9"/>'
   +P('M34,60 C32,40 64,32 96,36 C126,40 140,54 132,70 C124,84 96,86 68,82 C44,78 34,70 34,60Z',c,{x:'<g stroke="#4a4f5c" stroke-width="1.2" opacity=".5" fill="none"><path d="M50,48 l10,8 M66,42 l10,8 M82,40 l10,8 M98,42 l10,8"/></g>'+hl(84,48,14,5,-8,c)})
   +P('M132,20 C132,14 142,10 150,12 C160,12 170,16 176,20 C174,24 166,26 158,26 C150,28 140,28 134,26Z','#8a6fc0')
   +P('M136,12 C138,2 148,-2 154,6 C154,10 150,12 146,14Z','#d9a43a',{sw:0})+'<path d="M176,20 C168,24 158,26 150,26" stroke="#2a2030" stroke-width="1.2" fill="none"/>'+eye(148,18,2,'#d8a030'); })();
})();
