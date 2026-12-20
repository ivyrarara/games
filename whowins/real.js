/* 사실적 질감 레이어 — 모든 동물 그림에 입체 조명 + 피부/털/비늘 질감을 입혀요 */
(function(){
const CL={
 fur:{bf:'.3 1.6',oc:3,sc:.55,a:.8,sp:.16,ex:34},
 hide:{bf:'.5 .6',oc:4,sc:.9,a:.85,sp:.2,ex:30},
 scale:{bf:'1.0 1.0',oc:2,sc:.7,a:.8,sp:.35,ex:26},
 smooth:{bf:'.07 .35',oc:3,sc:.3,a:.6,sp:.5,ex:22},
 feather:{bf:'.4 1.9',oc:3,sc:.55,a:.8,sp:.2,ex:32},
 chitin:{bf:'1.4 1.4',oc:2,sc:.3,a:.5,sp:.9,ex:16}
};
const MAP={
 fur:'tiger bear jaguar wolf lion leopard cheetah hyena gorilla buffalo polarbear wolverine tasdevil mongoose honeybadger smilodon direwolf puma kangaroo giraffe mammoth',
 hide:'croc hippo elephant rhino alligator trex trike spinosaurus raptor protoceratops allosaurus stegosaurus ankylosaurus seacroc komodo plesiosaurus mosasaurus walrus',
 scale:'anaconda python kingcobra mamba',
 smooth:'shark orca bullshark hammerhead spermwhale squid megalodon',
 feather:'eagle owl ostrich cassowary harpy',
 chitin:'fireant bulletant tarantula scorpion hornet mantis centipede beetle stagbeetle blackwidow recluse'
};
const f=(n,c)=>{const k=c.a*1.22,b=1-c.a;
 return '<filter id="wr_'+n+'" filterUnits="userSpaceOnUse" x="-12" y="-10" width="224" height="124" color-interpolation-filters="sRGB">'
 +'<feGaussianBlur in="SourceAlpha" stdDeviation="2.4" result="bl"/>'
 +'<feDiffuseLighting in="bl" surfaceScale="2.6" diffuseConstant="1" lighting-color="#fff" result="dl"><feDistantLight azimuth="235" elevation="50"/></feDiffuseLighting>'
 +'<feComponentTransfer in="dl" result="dl2"><feFuncR type="linear" slope="1.27"/><feFuncG type="linear" slope="1.27"/><feFuncB type="linear" slope="1.27"/></feComponentTransfer>'
 +'<feBlend in="SourceGraphic" in2="dl2" mode="multiply" result="lit"/>'
 +'<feComposite in="lit" in2="SourceAlpha" operator="in" result="litc"/>'
 +'<feTurbulence type="fractalNoise" baseFrequency="'+c.bf+'" numOctaves="'+c.oc+'" seed="'+(n.length*3+2)+'" result="nz"/>'
 +'<feColorMatrix in="nz" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  1 0 0 0 0" result="nb"/>'
 +'<feDiffuseLighting in="nb" surfaceScale="'+c.sc+'" diffuseConstant="1" lighting-color="#fff" result="tl"><feDistantLight azimuth="235" elevation="55"/></feDiffuseLighting>'
 +'<feComponentTransfer in="tl" result="tl2"><feFuncR type="linear" slope="'+k+'" intercept="'+b+'"/><feFuncG type="linear" slope="'+k+'" intercept="'+b+'"/><feFuncB type="linear" slope="'+k+'" intercept="'+b+'"/></feComponentTransfer>'
 +'<feBlend in="litc" in2="tl2" mode="multiply" result="tx"/>'
 +'<feComposite in="tx" in2="SourceAlpha" operator="in" result="txc"/>'
 +'<feSpecularLighting in="bl" surfaceScale="3" specularConstant="'+c.sp+'" specularExponent="'+c.ex+'" lighting-color="#fff" result="sp"><feDistantLight azimuth="235" elevation="55"/></feSpecularLighting>'
 +'<feComposite in="sp" in2="SourceAlpha" operator="in" result="spc"/>'
 +'<feMerge><feMergeNode in="txc"/><feMergeNode in="spc"/></feMerge></filter>';};
let defs='';for(const n in CL)defs+=f(n,CL[n]);
const d=document.createElement('div');d.style.cssText='position:absolute;width:0;height:0;overflow:hidden';d.setAttribute('aria-hidden','true');
d.innerHTML='<svg width="0" height="0"><defs>'+defs+'</defs></svg>';(document.body||document.documentElement).appendChild(d);
const cls={};for(const n in MAP)MAP[n].split(' ').forEach(k=>cls[k]=n);
const ART=window.WW_ART;
for(const k in ART){const c=cls[k]||'fur';if(typeof ART[k]==='string')ART[k]='<g filter="url(#wr_'+c+')">'+ART[k]+'</g>';}
})();
