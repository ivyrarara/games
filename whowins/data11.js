/* 누가 이길까? — 상어 11종 추가 */
(function(){
const A=window.WW_A, M=window.WW_M;
const mk=(n,tag,art,len,kg,L,K,S,w,d,s,f)=>({n,tag,art,len,kg,kmh:null,L,K,S,w,d,s,f});
Object.assign(A,{
lantern:mk('난쟁이랜턴상어','세상에서 아주 작은 빛나는 상어','lantern',.2,.05,'📏 어른 손바닥 두 배쯤이에요 (약 20cm)','🥚 달걀 한 개쯤 무게예요 (추정)','🌊 깊은 바다에서 천천히 헤엄쳐요.','작은 이빨로 작은 먹이를 잡아요.','깊고 어두운 바다에서 눈에 띄지 않게 살아요.','몸에서 빛을 내서 어둠 속에서 몸을 숨기거나 신호를 보내요.','아주 깊은 바다에 살아요. 가장 작은 상어 무리 중 하나예요.'),
angel:mk('천사상어','모래에 숨는 납작한 상어','angel',1.5,40,'📏 어른 키보다 조금 작아요 (약 1.5m)','👦 7살 아이 약 2명 무게쯤이에요 (추정)','🌊 모래 바닥에서 거의 움직이지 않고 기다려요.','모래 속에 숨어 있다가 지나가는 물고기를 순식간에 덮쳐요.','모래 속에 납작하게 숨어서 눈에 안 띄어요.','바닥에 가만히 엎드려 먹이가 지나가길 기다려요.','납작한 몸으로 모래나 진흙 바닥에서 살아요. 눈은 머리 위쪽에 있어서 숨은 채로 위를 볼 수 있어요.'),
zebra:mk('지브라상어','꼬리가 긴 점박이 상어','zebra',2.5,30,'📏 어른 키보다 훨씬 길어요 (약 2.5m)','👦 7살 아이 1~2명 무게쯤이에요 (추정)','🌊 얕은 바다 바닥에서 천천히 헤엄쳐요.','조개와 게를 으깨 먹는 납작한 이빨이 있어요.','몸이 길고 힘이 세서 바위틈 사이를 비집고 다녀요.','꼬리가 몸의 절반쯤으로 길어서 몸을 구불구불 움직여요.','따뜻한 바다 산호초 근처에 살아요. 아기 때는 줄무늬가 있고 자라면 점무늬가 생겨요.'),
catshark:mk('고양이상어','점박이 작은 상어','catshark',.7,1,'📏 7살 아이 허리쯤이에요 (약 70cm)','🥛 우유 한 팩 무게쯤이에요 (추정)','🌊 바닷가 바닥에서 천천히 헤엄쳐요.','작은 물고기와 게를 잡아먹어요.','바닥에 몸을 붙이고 숨어요.','밤에 사냥해요.','바닷가 바닥에 살아요. 알을 주머니에 넣어 바위에 붙여 놓아요.'),
wobblegong:mk('워비공상어','수염이 난 위장 상어','wobblegong',1.5,20,'📏 어른 키보다 조금 작아요 (약 1.5m)','👦 7살 아이 한 명 무게쯤이에요 (추정)','🌊 바위 바닥에서 거의 움직이지 않아요.','지나가는 물고기를 갑자기 물어요.','얼룩덜룩한 무늬로 바위와 산호 사이에 숨어요.','주변에 숨은 먹이를 느끼고 기다려요.','입 주변에 수염처럼 생긴 술이 많아서 바위로 착각하고 다가온 물고기를 잡아요.'),
blacknose:mk('블랙노즈상어','코 끝이 까만 상어','blacknose',1.3,15,'📏 7살 아이 키보다 조금 커요 (약 1.3m)','👦 7살 아이의 절반 무게쯤이에요 (추정)','🌊 빠르게 헤엄쳐요.','날카로운 이빨로 작은 물고기를 잡아요.','빠르게 헤엄쳐서 도망가요.','무리 지어 다니며 먹이를 찾아요.','따뜻하고 얕은 바다에 살아요. 코 끝에 까만 무늬가 있어요.'),
nurse:mk('수염상어','바닥을 빨아들이는 상어','nurse',2.5,110,'📏 어른 키보다 훨씬 길어요 (약 2.5m)','👦 7살 아이 약 5명 무게쯤이에요 (추정)','🌊 밤에 바닥을 천천히 돌아다녀요.','입을 크게 벌려서 먹이를 빨아들이듯 삼켜요.','두꺼운 피부와 단단한 몸으로 몸을 지켜요.','입 앞쪽 수염으로 바닥 속 먹이를 찾아요.','따뜻한 바다 바닥에서 살아요. 낮에는 바위 밑에서 쉬어요.'),
croc:mk('크로커다일상어','악어 같은 이빨을 가진 상어','croc',1,6,'📏 7살 아이 키보다 작아요 (약 1m)','🐈 고양이 한두 마리 무게쯤이에요 (추정)','🌊 밤에는 위로, 낮에는 깊은 곳으로 이동해요.','긴 이빨로 오징어나 작은 물고기를 꽉 물어요.','깊은 바다로 내려가 몸을 숨겨요.','커다란 눈으로 어둠 속에서 먹이를 찾아요.','깊은 바다에 살아요. 이빨이 길고 뾰족해서 악어 같다고 이름이 붙었어요.'),
epaulette:mk('에폴렛상어','지느러미로 걷는 상어','epaulette',.9,3,'📏 7살 아이 키보다 조금 작아요 (약 90cm)','🐈 고양이 한 마리 무게쯤이에요 (추정)','🌊 얕은 바다 바닥을 걸어요.','게와 작은 물고기를 잡아요.','가슴지느러미로 바위 사이를 걸어서 숨어요.','썰물 때 웅덩이에 남아서 버텨요.','산호초 근처에 살아요. 지느러미를 다리처럼 써서 걷고, 물이 빠진 웅덩이에서도 버틸 수 있어요.'),
balloon:mk('풍선상어','몸을 부풀리는 상어','balloon',.7,2,'📏 7살 아이 허리쯤이에요 (약 70cm)','🐈 고양이 한 마리 무게쯤이에요 (추정)','🌊 바닷가 바닥에서 천천히 헤엄쳐요.','작은 물고기와 게를 잡아먹어요.','위험하면 물을 들이마셔 몸을 부풀려서 바위틈에 끼어요.','밤에 사냥해요.','바닷가 바닥에 살아요. 물을 마셔서 몸을 풍선처럼 부풀릴 수 있어요.'),
ghost:mk('유령상어','상어 사촌 물고기','ghost',1.2,5,'📏 7살 아이 키와 비슷해요 (약 1.2m)','🐈 고양이 한 마리 무게쯤이에요 (추정)','🌊 깊은 바다에서 큰 가슴지느러미를 펄럭여요.','단단한 판 모양 이빨로 조개나 게를 으깨 먹어요.','등지느러미 앞의 가시로 건드리는 상대를 찔러요.','큰 눈으로 어두운 바다에서도 볼 수 있어요.','깊은 바다에 살아요. 상어와 가까운 친척이지만 이빨이 판처럼 생겼어요.')
});
window.WW_WIKI=Object.assign(window.WW_WIKI||{},{lantern:'Dwarf_lanternshark',angel:'Angelshark',zebra:'Zebra_shark',catshark:'Catshark',wobblegong:'Wobbegong',blacknose:'Blacknose_shark',nurse:'Nurse_shark',croc:'Crocodile_shark',epaulette:'Epaulette_shark',balloon:'Balloon_shark',ghost:'Chimaera'});
const jo=(n,a,b)=>{ const c=n.charCodeAt(n.length-1); return n+((c>=0xAC00&&c<=0xD7A3&&(c-0xAC00)%28)?a:b); };
const gen=(a,b,win,close,place)=>{
  const X=A[a],Y=A[b], W=win==='a'?X:Y, L=win==='a'?Y:X;
  const r=W.kg/L.kg;
  const size=r>=2?W.n+jo(W.n,'이','가')+' 훨씬 크고 무거워요.':r>1?W.n+jo(W.n,'이','가')+' 조금 더 무거워요.':W.n+jo(W.n,'은','는')+' 몸집이 비슷해서 기술로 승부해요.';
  const last=close?L.n+jo(L.n,'도','도')+' 만만치 않아서 아슬아슬해요.':L.n+jo(L.n,'은','는')+' 상대하기 어려워요.';
  return {beats:[X.n+jo(X.n,'이','가')+' '+place+'에서 '+Y.n+jo(Y.n,'과','와')+' 마주쳐요.',W.n+jo(W.n,'이','가')+' 먼저 움직여요.',W.n+jo(W.n,'이','가')+' '+L.n+jo(L.n,'을','를')+' 이겨요.'],why:[size,W.w,last]};
};
const P=[
['lantern','cookiecutter','b',0,'깊은 바다'],['lantern','swallower','b',1,'깊은 바다'],['lantern','catshark','b',0,'넓은 바다'],['lantern','balloon','b',0,'넓은 바다'],['lantern','squid','b',0,'깊은 바다'],['lantern','croc','b',0,'깊은 바다'],
['catshark','balloon','b',1,'바닷가'],['catshark','swallower','a',0,'넓은 바다'],['catshark','epaulette','b',0,'바닷가'],['catshark','dogfish','b',0,'넓은 바다'],['catshark','orca','b',0,'넓은 바다'],
['balloon','epaulette','b',1,'바닷가'],['balloon','swallower','a',0,'넓은 바다'],['balloon','cookiecutter','a',0,'넓은 바다'],['balloon','dogfish','b',1,'넓은 바다'],['balloon','bullshark','b',0,'바닷가'],
['epaulette','swallower','a',0,'넓은 바다'],['epaulette','cookiecutter','a',0,'넓은 바다'],['epaulette','dogfish','b',1,'넓은 바다'],['epaulette','bonnethead','b',1,'얕은 바다'],['epaulette','squid','b',0,'넓은 바다'],
['croc','swallower','a',0,'깊은 바다'],['croc','dogfish','a',1,'넓은 바다'],['croc','bonnethead','a',1,'넓은 바다'],['croc','frilled','b',0,'깊은 바다'],['croc','squid','b',0,'깊은 바다'],
['ghost','swallower','a',0,'깊은 바다'],['ghost','dogfish','b',1,'깊은 바다'],['ghost','bonnethead','b',1,'넓은 바다'],['ghost','cookiecutter','a',0,'깊은 바다'],['ghost','squid','b',0,'깊은 바다'],['ghost','frilled','b',0,'깊은 바다'],
['blacknose','dogfish','a',0,'넓은 바다'],['blacknose','bonnethead','a',0,'바닷가'],['blacknose','spinner','b',0,'넓은 바다'],['blacknose','bullshark','b',0,'바닷가'],['blacknose','croc','a',0,'넓은 바다'],['blacknose','zebra','b',0,'넓은 바다'],['blacknose','frilled','b',1,'넓은 바다'],
['wobblegong','dogfish','a',0,'바위 바닥'],['wobblegong','bonnethead','a',0,'바위 바닥'],['wobblegong','blacknose','a',1,'바위 바닥'],['wobblegong','spinner','b',1,'넓은 바다'],['wobblegong','hammerhead','b',0,'넓은 바다'],['wobblegong','nurse','b',0,'바위 바닥'],
['angel','wobblegong','a',1,'모래 바닥'],['angel','blacknose','a',0,'모래 바닥'],['angel','bonnethead','a',0,'모래 바닥'],['angel','spinner','b',1,'넓은 바다'],['angel','bullshark','b',0,'바닷가'],['angel','zebra','b',1,'넓은 바다'],
['zebra','nurse','b',0,'산호초'],['zebra','spinner','b',1,'넓은 바다'],['zebra','frilled','a',0,'넓은 바다'],['zebra','dogfish','a',0,'넓은 바다'],['zebra','bonnethead','a',0,'넓은 바다'],['zebra','hammerhead','b',0,'넓은 바다'],
['nurse','bullshark','b',0,'바닷가'],['nurse','spinner','a',0,'넓은 바다'],['nurse','hammerhead','b',0,'넓은 바다'],['nurse','frilled','a',0,'넓은 바다'],['nurse','seacroc','b',0,'강어귀']
];
P.forEach(([a,b,w,c,pl])=>{ if(!A[a]||!A[b]){ return; } const g=gen(a,b,w,!!c,pl); M.push({id:a+'-vs-'+b,a,b,win:w,close:!!c,env:'sea',place:pl,beats:g.beats,why:g.why,note:'가상의 대결이에요.'}); });
})();
