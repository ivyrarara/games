/* 동물 그림 6 — 다이어울프 */
(function(){
const ART=window.WW_ART;
const rc=(s,m)=>{ for(const k in m) s=s.split(k).join(m[k]); return s; };
/* 다이어울프: 회색늑대보다 굵고 어깨가 넓은 연한 회갈색 늑대 */
ART.direwolf='<g transform="translate(-4 -9) scale(1.04 1.12)">'+rc(ART.wolf,{'#9aa0a6':'#a99f8c','#8a9096':'#8d846f','#6f7479':'#6b634f','#e6e8ea':'#ece4d0'})+'</g>';
})();
