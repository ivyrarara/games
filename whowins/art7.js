/* 동물 그림 7 — 그라데이션·음영이 있는 새 그림 (포유류) */
(function(){
const ART=window.WW_ART;
let uid=0;
const hx=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16));
const th=a=>'#'+a.map(v=>Math.max(0,Math.min(255,Math.round(v))).toString(16).padStart(2,'0')).join('');
const mix=(c,d,t)=>{const a=hx(c),b=hx(d);return th(a.map((v,i)=>v+(b[i]-v)*t));};
const lt=(c,t)=>mix(c,'#ffffff',t), dk=(c,t)=>mix(c,'#0e131a',t);
/* 부품: 그라데이션 면 + 어두운 윤곽선 + (선택) 안쪽 무늬 */
function bb(d){ const n=(d.match(/-?\d+\.?\d*/g)||[]).map(Number); let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9; for(let i=0;i+1<n.length;i+=2){ x0=Math.min(x0,n[i]);x1=Math.max(x1,n[i]);y0=Math.min(y0,n[i+1]);y1=Math.max(y1,n[i+1]); } return [x0,y0,x1,y1]; }
/* 부품: 윤곽선 없는 납작한 색면 + 위쪽 밝은 얼룩 + 아래쪽 그늘 (+ 안쪽 무늬) */
function P(d,c,o){ o=o||{}; const id='q'+(++uid), B=bb(d), w=B[2]-B[0], h=B[3]-B[1], flat=o.bevel===true;
  const bd=o.bd==null?Math.max(2.2,Math.min(h*.17,6)):o.bd, t=o.t==null?Math.max(1.6,Math.min(h*.11,4)):o.t, u=o.u==null?Math.min(w*.04,3):o.u;
  let s='<defs><clipPath id="'+id+'c"><path d="'+d+'"/></clipPath>'+(flat&&!o.plain?'<mask id="'+id+'m" maskUnits="userSpaceOnUse" x="-50" y="-50" width="300" height="200"><rect x="-50" y="-50" width="300" height="200" fill="#fff"/><path d="'+d+'" fill="#000" transform="translate('+u+' '+t+')"/></mask>':'')+'</defs>';
  s+='<g clip-path="url(#'+id+'c)">';
  if(flat&&!o.plain){
    s+='<path d="'+d+'" fill="'+dk(c,.3)+'"/><path d="'+d+'" fill="'+c+'" transform="translate(0 '+(-bd)+')"/><path d="'+d+'" fill="'+lt(c,.32)+'" mask="url(#'+id+'m)"/>';
  } else s+='<path d="'+d+'" fill="'+c+'"/>';
  if(o.x) s+=o.x;
  s+='</g>';
  if(o.sw>0) s+='<path d="'+d+'" fill="none" stroke="'+(o.line||dk(c,.6))+'" stroke-width="'+o.sw+'" stroke-linejoin="round"/>';
  return s; }
const eye=(x,y,r,c)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+r*1.05+'" ry="'+r*1.1+'" fill="#2a1a14"/><circle cx="'+(x+r*.35)+'" cy="'+(y-r*.35)+'" r="'+r*.38+'" fill="#fff"/>';
const shadow=(cx,cy,rx,ry)=>'<ellipse cx="'+cx+'" cy="'+(cy==null?91:cy)+'" rx="'+rx+'" ry="'+(ry||3)+'" fill="#0e131a" opacity=".1"/>';
const tr=(x,y,s,inner,flip)=>'<g transform="translate('+x+' '+y+') scale('+(flip?-s:s)+' '+s+')">'+inner+'</g>';
window.WW_H={P,eye,shadow,tr,mix,lt,dk};

/* ---------- 몸통 / 다리 ---------- */
function torso(bx,by,bw,bh,o){ o=o||{}; const rk=o.rk==null?.9:o.rk, sk=o.sk==null?1:o.sk, bk=o.bk==null?1:o.bk, tk=1-(o.tuck==null?.12:o.tuck), x0=bx-bw, x1=bx+bw;
  return 'M'+x0+','+(by+bh*.05)+' C'+(x0-bw*.02)+','+(by-bh*rk)+' '+(bx-bw*.55)+','+(by-bh*rk)+' '+(bx-bw*.1)+','+(by-bh*(rk+sk)/2)
   +' C'+(bx+bw*.35)+','+(by-bh*sk)+' '+(x1-bw*.12)+','+(by-bh*sk*.95)+' '+x1+','+(by-bh*.15)
   +' C'+(x1+bw*.03)+','+(by+bh*.55)+' '+(bx+bw*.8)+','+(by+bh*bk)+' '+(bx+bw*.35)+','+(by+bh*bk)
   +' C'+(bx-bw*.1)+','+(by+bh*bk)+' '+(bx-bw*.3)+','+(by+bh*bk*tk)+' '+(bx-bw*.5)+','+(by+bh*bk*tk)
   +' C'+(x0+bw*.12)+','+(by+bh*bk*tk)+' '+x0+','+(by+bh*.75)+' '+x0+','+(by+bh*.05)+'Z'; }
/* 앞다리: 어깨(x,top) → 발(G) */
function leg(x,top,G,w,o){ o=o||{}; const pw=o.pw||w*1.15, ph=o.ph||3.2, k=o.knee==null?0:o.knee, tw=o.tw==null?.62:o.tw, m=(top+G)/2;
  return 'M'+(x-w*.55)+','+top+' C'+(x-w*.62)+','+(m-6)+' '+(x-w*tw*.5+k)+','+(m+2)+' '+(x-w*tw*.5)+','+(G-ph)
   +' C'+(x-w*tw*.55)+','+(G-ph*.2)+' '+(x-pw*.45)+','+G+' '+(x-pw*.35)+','+G+' L'+(x+pw*.85)+','+G
   +' C'+(x+pw*.95)+','+(G-ph*.5)+' '+(x+w*tw*.5)+','+(G-ph*.9)+' '+(x+w*tw*.5)+','+(G-ph*1.4)
   +' C'+(x+w*tw*.5+k*.3)+','+(m+2)+' '+(x+w*.55)+','+(m-6)+' '+(x+w*.55)+','+top+'Z'; }
/* 뒷다리: 넓적다리가 불룩하고 발목(hock)이 뒤로 꺾임 */
function hind(x,top,G,w,o){ o=o||{}; const pw=o.pw||w*1.25, ph=o.ph||3.2, bend=o.bend==null?6:o.bend, H=G-top, kn=o.kn==null?.52:o.kn;
  return 'M'+(x+w*.8)+','+top+' C'+(x+w*.85)+','+(top+H*.3)+' '+(x+w*.4)+','+(top+H*(kn-.08))+' '+(x+w*.34)+','+(top+H*kn)
   +' L'+(x+w*.3)+','+(G-ph*1.8)+' C'+(x+w*.3)+','+(G-ph*1.1)+' '+(x+pw*.9)+','+(G-ph*.6)+' '+(x+pw*.95)+','+G
   +' L'+(x-pw*.3)+','+G+' C'+(x-w*.3)+','+(G-ph*.5)+' '+(x-w*.32)+','+(G-ph*1.5)+' '+(x-w*.32)+','+(G-ph*2.6)
   +' C'+(x-w*.34-bend)+','+(top+H*(kn+.06))+' '+(x-w*.95-bend)+','+(top+H*(kn-.1))+' '+(x-w*1)+','+(top+H*.22)
   +' C'+(x-w*1.05)+','+(top+H*.06)+' '+(x-w*.9)+','+top+' '+(x-w*.8)+','+top+'Z'; }
const HL=(x,y,rx,ry,r,c)=>'<ellipse cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" rx="'+rx.toFixed(1)+'" ry="'+ry.toFixed(1)+'" fill="'+lt(c,.5)+'" opacity=".28" transform="rotate('+r+' '+x.toFixed(1)+' '+y.toFixed(1)+')"/>';
const ell=(cx,cy,rx,ry)=>{const k=.5523;return 'M'+(cx-rx)+','+cy+' C'+(cx-rx)+','+(cy-ry*k)+' '+(cx-rx*k)+','+(cy-ry)+' '+cx+','+(cy-ry)+' C'+(cx+rx*k)+','+(cy-ry)+' '+(cx+rx)+','+(cy-ry*k)+' '+(cx+rx)+','+cy+' C'+(cx+rx)+','+(cy+ry*k)+' '+(cx+rx*k)+','+(cy+ry)+' '+cx+','+(cy+ry)+' C'+(cx-rx*k)+','+(cy+ry)+' '+(cx-rx)+','+(cy+ry*k)+' '+(cx-rx)+','+cy+'Z';};
function neckP(x1,y1,x2,y2,w1,w2){ // 어깨 → 머리 연결
  return 'M'+x1+','+(y1-w1)+' C'+(x1+(x2-x1)*.4)+','+(y1-w1*1.05)+' '+(x2-(x2-x1)*.3)+','+(y2-w2)+' '+x2+','+(y2-w2)+' L'+x2+','+(y2+w2)+' C'+(x2-(x2-x1)*.3)+','+(y2+w2)+' '+(x1+(x2-x1)*.4)+','+(y1+w1*1.1)+' '+x1+','+(y1+w1)+'Z'; }

/* ---------- 머리 ---------- */
const HEADS={
 cat:'M-14,-2 C-15,-12 -6,-15 3,-14 C10,-13 14,-9 17,-4 C21,-3 22,1 20,4 C19,8 14,10 9,10 C3,13 -9,12 -13,6 C-15,3 -14,0 -14,-2Z',
 big:'M-15,-3 C-16,-14 -6,-17 4,-15 C12,-14 17,-9 20,-4 C25,-3 26,2 23,5 C21,10 15,12 9,12 C2,15 -10,14 -14,7 C-16,4 -15,0 -15,-3Z',
 canid:'M-12,-3 C-12,-11 -4,-13 3,-12 C10,-11 14,-6 24,-2 C29,-1 29,3 26,4 C20,5 16,8 8,9 C0,12 -9,10 -12,4 C-13,1 -12,-1 -12,-3Z',
 bear:'M-12,-4 C-12,-13 -2,-15 5,-13 C11,-11 14,-7 19,-3 C24,-2 24,3 20,5 C17,7 14,10 7,11 C-1,14 -11,11 -12,3Z',
 hyena:'M-13,-3 C-13,-12 -4,-14 3,-13 C10,-12 14,-7 20,-3 C26,-2 26,3 23,5 C18,6 15,10 8,11 C0,13 -10,11 -13,4Z'
};
function head(kind,c,o){ o=o||{}; let s='';
  const earC=o.earC||dk(c,.15);
  if(kind==='cat'||kind==='big'){ const b=kind==='big'?1.1:1;
    s+=P('M-9,-11 C-10,-19 -6,-22 -2,-20 C0,-18 1,-14 1,-11Z',earC,{sw:0}); s+=P('M2,-13 C2,-21 7,-23 9,-20 C10,-17 9,-14 8,-11Z',earC,{sw:0});
    s+='<path d="M-6,-12 C-6,-17 -4,-18 -3,-17 L-2,-12Z" fill="'+(o.inner||'#f0b7ae')+'" opacity=".85"/>'; }
  if(kind==='canid'||kind==='hyena'){ s+=P('M-8,-10 L-6,-23 L2,-12Z',earC,{sw:0}); s+=P('M1,-12 L6,-23 L10,-9Z',earC,{sw:0}); s+='<path d="M-6,-12 L-5,-19 L-1,-12Z" fill="'+(o.inner||'#d8a5a0')+'" opacity=".8"/>'; }
  if(kind==='bear'){ s+=P('M-9,-11 C-12,-18 -4,-20 -1,-14Z',earC,{sw:0}); s+=P('M3,-13 C3,-20 10,-19 9,-12Z',earC,{sw:0}); }
  s+=P(HEADS[kind],c,{x:(o.x||'')+'<ellipse cx="-8.5" cy="-7" rx="3.4" ry="1.9" fill="'+lt(c,.5)+'" opacity=".3" transform="rotate(-40 -8.5 -7)"/>',top:.28,bot:.18});
  // 주둥이 밝은 부분
  const mz=o.muzzle||lt(c,.35);
  if(kind==='canid'||kind==='hyena') s+='<path d="M10,2 C14,0 22,0 28,2 C29,4 26,5 22,6 C17,6 13,9 7,9 C7,6 8,4 10,2Z" fill="'+mz+'" opacity=".9"/>';
  else if(kind==='bear') s+='<path d="M10,0 C14,-1 20,-2 23,0 C24,3 21,5 18,6 C14,8 11,9 7,9 C7,5 8,2 10,0Z" fill="'+mz+'" opacity=".9"/>';
  else s+='<path d="M10,1 C14,-1 19,0 21,3 C20,7 14,10 9,9 C7,6 8,3 10,1Z" fill="'+mz+'" opacity=".9"/>';
  const nx=kind==='canid'||kind==='hyena'?27.5:kind==='bear'?22.5:20.5, ny=kind==='canid'||kind==='hyena'?0.8:kind==='bear'?-.4:.4;
  s+='<ellipse cx="'+nx+'" cy="'+ny+'" rx="2.4" ry="1.9" fill="'+(o.nose||'#2a1c1c')+'"/>';
  s+='<path d="M'+(nx-2)+','+(ny+2)+' C'+(nx-4)+','+(ny+5)+' '+(nx-9)+','+(ny+5.5)+' '+(nx-12)+','+(ny+4)+'" fill="none" stroke="'+dk(c,.65)+'" stroke-width="1.2" stroke-linecap="round"/>';
  const ex=kind==='canid'||kind==='hyena'?5:4, ey=-4;
  s+=eye(ex+1,ey,2.4,o.eyeC||'#e8c24e'); s+='<path d="M'+(ex-3)+','+(ey-3.8)+' C'+ex+','+(ey-5.5)+' '+(ex+4)+','+(ey-5)+' '+(ex+6)+','+(ey-3)+'" fill="none" stroke="'+dk(c,.6)+'" stroke-width="1.3" stroke-linecap="round"/>';
  return s; }

/* ---------- 네발 포유류 조립 ---------- */
function quad(o){
  const c=o.c, G=o.G||90, bx=o.bx, by=o.by, bw=o.bw, bh=o.bh, lw=o.lw||7, shx=bx+bw*(o.fx||.58), hpx=bx-bw*(o.rx||.6);
  const topF=by+bh*.25, topR=by+bh*.2, far=dk(c,.2);
  let s=shadow(bx+4,G+1,bw+14,3);
  if(o.tail) s+=o.tail;
  const hx_=o.hx, hy_=o.hy, hO=Object.assign({bend:o.bend==null?5:o.bend},o.hindO||{});
  s+=P(hind(hpx+lw*1.5,topR,G,lw,hO),far,{x:o.legX||''});
  s+=P(leg(shx-lw*1.5,topF,G,lw,o.legO),far,{x:o.legX||''});
  if(!o.noNeck) s+=P(neckP(bx+bw*.55,by-bh*.1,hx_-2,hy_+2,bh*(o.nk||.62),o.nh||9),c,{x:o.x||''});
  s+=P(hind(hpx,topR,G,lw*1.12,hO),c,{x:o.legX||o.x||''});
  s+=P(leg(shx,topF,G,lw*1.05,o.legO),c,{x:o.legX||o.x||''});
  s+=P(torso(bx,by,bw,bh,o.tor),c,{x:HL(bx-bw*.64,by-bh*.46,bw*.15,bh*.22,-38,c)+HL(hpx+lw*.1,by+bh*.34,lw*.5,bh*.3,-20,c)+HL(shx-lw*.55,by+bh*.12,lw*.34,bh*.3,-12,c)+(o.x||''),top:.3,bot:.3});
  if(o.thigh){ s+=P(ell(hpx+lw*.1,by+bh*.42,bh*(o.th||.78),bh*(o.tv||.95)),c,{x:o.legX||''}); s+=P(ell(shx-lw*.1,by+bh*.4,bh*(o.sh||.62),bh*(o.sv||.82)),c,{x:o.legX||''}); }
  if(o.mane) s+=o.mane;
  s+=tr(hx_-(o.hdx==null?5:o.hdx),hy_+1,(o.hs||1)*(o.hm||1.22),o.headSvg||(head(o.head||'cat',c,o.ho)+(o.fang?'<path d="M13.5,4 C13.5,10 14.5,17 16,23 C17.2,17 18,10 18.5,4Z" fill="#fffdf3" stroke="#3a2e1c" stroke-width="1" stroke-linejoin="round"/>':'')));
  if(o.front) s+=o.front;
  return s; }

/* 꼬리 */
const tailP=(x,y,x2,y2,w,c,o)=>P('M'+x+','+y+' C'+(x-(o&&o.cx||10))+','+(y+(o&&o.cy||-6))+' '+(x2+(o&&o.dx||8))+','+(y2+(o&&o.dy||-4))+' '+x2+','+y2+' C'+(x2+(o&&o.dx||8))+','+(y2+w+(o&&o.dy||-4))+' '+(x-(o&&o.cx||10))+','+(y+w+(o&&o.cy||-6))+' '+x+','+(y+w)+'Z',c,{sw:0});
window.WW_Q={ell,quad,torso,leg,hind,neckP,head,tailP,HEADS};

/* ---------- 무늬 ---------- */
function stripes(x0,x1,y0,y1,n,c,w){ let s='<g fill="'+c+'" opacity=".92">'; for(let i=0;i<n;i++){ const x=x0+(x1-x0)*(i+.5)/n, h=(y1-y0), j=(i%2)*3; s+='<path d="M'+(x-w)+','+(y0-2)+' Q'+(x-w*.3)+','+(y0+h*.4+j)+' '+(x+w*.6)+','+(y0+h*.95)+' Q'+(x+w*.4)+','+(y0+h*.4+j)+' '+(x+w*.9)+','+(y0-2)+'Z"/>'; } return s+'</g>'; }
function spots(x0,x1,y0,y1,step,c,kind,seed){ let s='',r=seed||7; const rn=()=>{r=(r*9301+49297)%233280;return r/233280;};
  for(let y=y0,row=0;y<y1;y+=step*.85,row++) for(let x=x0+(row%2)*step/2;x<x1;x+=step){ const px=x+(rn()-.5)*step*.35, py=y+(rn()-.5)*step*.3;
    if(kind==='ring') s+='<ellipse cx="'+px+'" cy="'+py+'" rx="'+step*.32+'" ry="'+step*.26+'" fill="none" stroke="'+c+'" stroke-width="1.6"/>'+(rn()<.5?'<circle cx="'+px+'" cy="'+py+'" r="1" fill="'+c+'"/>':'');
    else s+='<circle cx="'+px+'" cy="'+py+'" r="'+(1.3+rn()*1.1)+'" fill="'+c+'"/>'; }
  return s; }
const back=(bx,by,bw,bh,c,o)=>'<ellipse cx="'+bx+'" cy="'+(by-bh*(o||1.05))+'" rx="'+bw*1.02+'" ry="'+bh*.7+'" fill="'+c+'" opacity=".55"/>';
window.WW_M7={stripes,spots,back};

/* ================= 고양이과 ================= */
const catTail=(c,o)=>tailP(o&&o.x||34,o&&o.y||48,o&&o.x2||8,o&&o.y2||62,o&&o.w||5,c,{cx:o&&o.cx||12,cy:o&&o.cy||-8,dx:o&&o.dx||-2,dy:o&&o.dy||-10});

ART.tiger=quad({c:'#e8892a',bx:96,by:45,bw:60,bh:18,hx:164,hy:36,hs:1.15,head:'big',lw:10.5,G:90,
  tail:P('M52,47 C30,45 14,56 12,70 C11,76 14,80 18,78 C16,70 24,62 52,58Z','#e8892a',{sw:0,x:stripes(10,22,60,80,3,'#2b1a10',2)}),
  x:stripes(42,148,28,76,12,'#2a1a12',2.2),

  ho:{muzzle:'#fff0d6',x:'<g fill="#2a1a12"><path d="M-8,-12 q2,4 -1,8 M-2,-14 q2,4 0,8 M-14,-1 q3,2 4,6"/></g>',inner:'#fff0d6'},
  legX:stripes(0,200,52,88,4,'#2a1a12',1.2)});
ART.lion=quad({c:'#d9a05b',bx:96,by:47,bw:58,bh:17,hx:165,hy:45,hs:1.2,head:'cat',lw:9.5,G:90,
  tail:P('M52,50 C32,48 20,58 16,72 C16,78 18,80 21,78 C20,70 28,63 52,60Z','#d9a05b',{sw:0})+'<ellipse cx="17" cy="78" rx="5" ry="6" fill="#6b4025" stroke="#2c1a0e" stroke-width="1.4"/>',

  mane:'<path d="M160,16 C148,12 134,18 128,30 C120,38 120,50 124,58 C118,66 124,78 134,80 C140,88 154,88 162,80 C168,76 174,70 178,62 L184,50 C184,36 178,24 170,19 C167,16 163,15 160,16Z" fill="#6e3f1d"/><path d="M158,24 C148,22 138,28 134,38 C128,46 130,56 134,62 C132,70 138,76 146,76 C152,80 160,78 166,72 C172,66 176,58 178,50 C178,38 172,28 164,25Z" fill="#8b5427"/><path d="M140,34 C146,30 152,30 156,34 M136,52 C142,48 148,50 152,54 M144,68 C150,64 156,66 160,70" fill="none" stroke="#6e3f1d" stroke-width="2.2" stroke-linecap="round" opacity=".55"/>'});
ART.lion=ART.lion.replace(/<g transform="translate\(164 44\) scale\(1.05 1.05\)">/,'<g transform="translate(166 48) scale(1.0 1.0)">');
ART.jaguar=quad({c:'#e3ab45',bx:94,by:46,bw:58,bh:17,hx:160,hy:38,hs:1.1,head:'big',lw:10.5,G:90,
  tail:catTail('#e3ab45',{x:50,y:48,x2:10,y2:70,w:5}),
  x:spots(40,150,32,76,11,'#2a1a10','ring',3),
  legX:spots(0,200,56,90,8,'#2a1a10','dot',9),ho:{muzzle:'#fbeccd',x:'<g fill="#2a1a10"><circle cx="-6" cy="-9" r="1.5"/><circle cx="-1" cy="-11" r="1.4"/><circle cx="-9" cy="-4" r="1.3"/></g>'}});
ART.leopard=quad({c:'#e8bb62',bx:94,by:48,bw:58,bh:15,hx:160,hy:40,hs:1,head:'cat',lw:8.5,G:90,
  tail:catTail('#e8bb62',{x:50,y:50,x2:8,y2:72,w:4.5,cy:-12,dx:-6}),
  x:spots(40,150,36,76,11,'#2e2018','ring',5),
  legX:spots(0,200,58,90,8,'#2e2018','dot',2),ho:{muzzle:'#fbeccd'}});
ART.cheetah=quad({c:'#ecc16a',bx:92,by:44,bw:56,bh:12,hx:155,hy:33,hs:.88,head:'cat',lw:6.8,G:90,bend:7,tor:{rk:.8,sk:.85,bk:.9},nk:.5,nh:6,
  tail:catTail('#ecc16a',{x:50,y:46,x2:6,y2:60,w:4,cy:-6,dy:-8}),
  x:spots(40,146,40,70,9,'#2b1e14','dot',4),
  legX:spots(0,200,60,90,8,'#2b1e14','dot',11),ho:{muzzle:'#fbeccd',x:'<path d="M3,2 C1,6 -1,9 -3,10" fill="none" stroke="#2b1e14" stroke-width="2"/>'}});
ART.smilodon=quad({c:'#b9a07a',bx:98,by:48,bw:58,bh:20,hx:164,hy:40,hs:1.1,head:'big',lw:12.5,G:90,bend:3,tor:{rk:.8,sk:1.05,bk:1},
  tail:tailP(50,52,28,66,6,'#b9a07a',{cx:6,cy:2,dx:0,dy:0}),
  x:stripes(50,140,34,70,6,'#8c7654',1.2),
  headSvg:null,
  ho:{muzzle:'#efe4c8'},fang:1});

/* ================= 개과 · 하이에나 ================= */
const bushy=(c,x,y,x2,y2,w,o)=>P('M'+x+','+y+' C'+(x-12)+','+(y+(o&&o.a||6))+' '+(x2+14)+','+(y2-(o&&o.b||10))+' '+x2+','+y2+' C'+(x2+10)+','+(y2+w*.9)+' '+(x-8)+','+(y+w*1.1)+' '+x+','+(y+w)+'Z',c,{sw:0});
ART.wolf=quad({c:'#9aa0a6',bx:96,by:47,bw:56,bh:15,hx:158,hy:37,hs:1.12,head:'canid',lw:7,G:90,bend:6,tor:{rk:.85,sk:1.05},nk:.7,nh:9,bellyC:'#e9ecee',
  tail:bushy('#8a8f95',54,46,10,76,10,{a:10,b:4}),x:back(96,47,56,15,'#4d5257'),legX:'',ho:{muzzle:'#e6e9ea',earC:'#7d8389'}});
ART.direwolf=quad({c:'#b3a58b',bx:96,by:46,bw:56,bh:17,hx:158,hy:36,hs:1.2,head:'canid',lw:8.6,G:90,bend:6,tor:{rk:.9,sk:1.12},nk:.78,nh:10,bellyC:'#efe6d2',
  tail:bushy('#a39578',54,45,12,74,11,{a:10,b:4}),x:back(96,46,56,17,'#5a4f3d'),ho:{muzzle:'#efe6d2',earC:'#8c7f66',eyeC:'#d9a23a'}});
ART.hyena=quad({c:'#b99d68',bx:94,by:50,bw:56,bh:16,hx:158,hy:38,hs:1.15,head:'hyena',lw:7,G:90,bend:6,tor:{rk:.5,sk:1.25,tuck:.18},nk:.8,nh:9,bellyC:'#e8dcba',
  tail:P('M52,52 C38,54 26,62 22,74 C21,78 24,80 27,78 C28,70 38,62 52,60Z','#8a6f48',{sw:0}),
  x:spots(46,140,34,68,11,'#5a432a','dot',8)+back(94,50,56,16,'#5e4a2e'),legX:spots(0,200,60,90,9,'#5a432a','dot',3),ho:{muzzle:'#4a3a2a',earC:'#8a6f48',nose:'#171210'}});
ART.hyena=ART.hyena+'<path d="M96,32 q4,-6 8,-1 q4,-6 8,-1 q4,-6 8,0 q4,-5 9,1 q4,-4 8,2" fill="none" stroke="#4a3822" stroke-width="2.4" stroke-linecap="round" opacity=".0"/>';

/* ================= 곰 ================= */
ART.bear=quad({c:'#74502f',bx:96,by:50,bw:56,bh:24,hx:156,hy:42,hs:1.2,head:'bear',lw:14,G:90,bend:3,tor:{rk:.8,sk:1.2,tuck:.04},nk:.9,nh:12,bellyC:'#9a7248',
  tail:P('M50,54 C40,54 36,60 38,66 C42,64 46,62 52,62Z','#5e4128',{sw:0}),legO:{pw:17,ph:4},hindO:{pw:17,ph:4},ho:{muzzle:'#b08a5e',earC:'#5e4128'}});
ART.polarbear=quad({c:'#f1f1ec',bx:96,by:50,bw:57,bh:22,hx:158,hy:42,hs:1.15,head:'bear',lw:13,G:90,bend:3,tor:{rk:.8,sk:1.1,tuck:.05},nk:.85,nh:11,bellyC:'#dfe7ef',
  tail:P('M50,54 C42,54 38,60 40,65 C44,63 47,62 52,62Z','#e4e6e1',{sw:0}),legO:{pw:16,ph:4},hindO:{pw:16,ph:4},ho:{muzzle:'#fbfbf8',earC:'#dcddd7',nose:'#15181c',inner:'#e8c9c4'}});

/* ================= 작은 맹수 ================= */
ART.wolverine=quad({c:'#4d3827',bx:96,by:62,bw:56,bh:15,hx:155,hy:55,hs:.95,head:'bear',lw:9,G:90,bend:4,tor:{rk:.9,sk:1,tuck:.05},nk:.8,nh:8,bellyC:'#6a4e36',
  tail:bushy('#3b2a1c',52,60,8,82,12,{a:10,b:2}),x:'<path d="M44,52 C70,38 110,38 150,52 C110,46 70,46 44,52Z" fill="#d9b680" opacity=".95"/>',ho:{muzzle:'#7a5a3e',earC:'#3b2a1c'}});
ART.honeybadger=quad({c:'#262321',bx:96,by:62,bw:56,bh:14,hx:155,hy:56,hs:.95,head:'bear',lw:9.5,G:90,bend:3,tor:{rk:.9,sk:1,tuck:.04},nk:.8,nh:8,bellyC:'#3a3532',
  tail:P('M52,60 C40,60 34,66 34,72 C40,70 46,70 52,68Z','#262321',{sw:0}),x:'<path d="M30,40 C70,36 120,34 170,48 L170,58 C120,50 70,54 30,60Z" fill="#efeae0"/>',ho:{muzzle:'#3a3532',earC:'#262321',nose:'#0b0a0a'}});
ART.tasdevil=quad({c:'#2c2829',bx:98,by:62,bw:52,bh:15,hx:150,hy:55,hs:1.0,head:'bear',lw:9,G:90,bend:3,tor:{rk:.9,sk:1.05,tuck:.04},nk:.8,nh:9,bellyC:'#403a3b',
  tail:P('M52,62 C42,62 36,68 36,74 C42,72 48,72 52,70Z','#262223',{sw:0}),x:'<path d="M124,44 C140,42 148,56 144,76 C132,76 124,66 124,44Z" fill="#f3efe6"/>',ho:{muzzle:'#4a4243',earC:'#c9808a',nose:'#d98b94',inner:'#e8a0a8'}});
ART.mongoose=quad({c:'#a89268',bx:94,by:66,bw:58,bh:10,hx:156,hy:60,hs:.8,head:'canid',lw:6,G:90,bend:4,tor:{rk:.9,sk:1,tuck:.05},nk:.7,nh:6,bellyC:'#cfc09a',
  tail:P('M50,64 C34,66 18,72 4,86 C14,84 30,78 50,72Z','#8f7a52',{sw:0}),x:back(94,66,58,10,'#5e4e30'),ho:{muzzle:'#d8c9a2',earC:'#8f7a52'}});
})();
