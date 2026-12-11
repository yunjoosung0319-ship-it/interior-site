
/* ===== 데이터 (단가는 여기서만 고치면 됩니다) ===== */
// 등급별 평당 올수리 비용(만원). 보통 등급은 아정당 '평당 200~250만 원' 기준.
const PRICE_DATE = "2026년 6월";
const PER_PY = [[150,200],[200,250],[260,350]];
// 올수리 기준 공정별 비중(%). 초안: 실무 확인 후 조정.
const SCOPE = [
  ["demo","철거·폐기물",6,"벽지·바닥·욕실·주방 철거와 폐기물 처리"],
  ["plumb","설비·방수",5,"배관 교체, 방수. 연식이 오래될수록 커짐"],
  ["window","샷시·창호",18,"브랜드·유리 사양에 따라 차이 큼"],
  ["wood","목공",10,"천장·몰딩·문틀·가벽"],
  ["elec","전기·조명",7,"배선 증설, 콘센트, 조명 교체"],
  ["paper","도배",5,""],
  ["floor","바닥",8,"강마루 기준"],
  ["film","필름·도장",5,"문·문틀·몰딩 필름, 벽 도장"],
  ["bath","욕실",14,"욕실 2개 기준 비중. 개수에 따라 계산"],
  ["kitchen","주방 가구",10,"싱크대·상판·후드"],
  ["closet","붙박이장·수납",5,""],
  ["door","중문",2,""],
  ["tile","현관·발코니 타일",2,""],
  ["etc","현장 관리·기타",3,"보양, 청소, 관리비"]
];
const EXTRAS = [
  ["aircon","시스템 에어컨",[300,800],"아정당: 평형대별 300만~800만 원"],
  ["expand","발코니 확장",[250,700],"초안 범위, 개수·단열 공사에 따라 다름"],
  ["builtin","주방 빌트인(인덕션 등)",[200,300],"아정당: 평균 200만~300만 원"]
];
const AGE_MULT = [1,1.05,1.15];
const CHECK = [
  ["범위", [
    ["공정별로 금액이 나뉘어 있다","'일식', '기타', '총공사비'로 뭉뚱그린 항목이 크면 무엇이 들어갔는지 물어보세요."],
    ["철거 범위와 폐기물 처리비가 적혀 있다","욕실 타일을 덧방하는지 철거하는지에 따라 금액과 하자 위험이 달라집니다."],
    ["배관(급수·배수·난방) 교체 여부가 적혀 있다","오래된 아파트에서 공사 중 추가비가 가장 자주 나오는 곳입니다."],
    ["전기 배선 증설·차단기 교체 여부가 적혀 있다",""],
    ["확장하는 곳의 단열·결로 대책이 적혀 있다","확장 후 결로·곰팡이 하자가 흔합니다."],
    ["가구 배치를 정하고 콘센트·스위치·조명 위치를 업체와 맞췄다","마감 뒤에는 옮기기 어렵습니다. <a href=\"/plan/\">배치 도면</a>에 침대·소파·TV·책상 자리를 그려 견적 상담 때 보여 주세요."]
  ]],
  ["자재", [
    ["주요 자재의 브랜드·모델명(또는 등급)이 적혀 있다","같은 '강마루', '실크벽지'여도 제품에 따라 가격이 두세 배 차이 납니다."],
    ["샷시 브랜드, 유리 두께·종류가 적혀 있다",""],
    ["욕실 도기·수전 브랜드가 적혀 있다",""],
    ["수량(평, ㎡, 개, 롤)이 적혀 있다","수량이 없으면 나중에 '생각보다 많이 들었다'며 추가비가 붙을 수 있습니다."]
  ]],
  ["돈", [
    ["부가세 포함 여부가 적혀 있다","견적 금액의 10%가 갈립니다."],
    ["계약금·중도금·잔금 비율과 시점이 정해져 있다","잔금은 공사 완료와 점검 뒤에 치르는 구조가 안전합니다."],
    ["추가비가 생기는 조건과 승인 절차가 적혀 있다","'추가 공사는 서면(문자 포함) 동의 후 진행'처럼 적어 두면 분쟁이 줄어듭니다."]
  ]],
  ["일정·관리", [
    ["착공일·완공일과 공정표가 있다",""],
    ["공사 지연 시 처리(지체상금 등)가 정해져 있다",""],
    ["관리사무소 공사 신고, 입주민 동의서, 엘리베이터 보양을 누가 하는지 정해져 있다",""],
    ["하자보수(AS) 기간과 범위가 적혀 있다","공정별로 기간이 다를 수 있으니 서면으로 받아 두세요."],
    ["욕실 방수 후 물 채움 테스트를 하는지 확인했다",""]
  ]]
];
const CHECK_DURING = [
  ["숨기 전에 사진", [
    ["철거 후 벽·바닥 상태를 사진으로 남겼다","누수 흔적, 금, 곰팡이가 보이면 이때 업체와 같이 확인하세요."],
    ["배관 위치를 마감 전에 사진으로 남겼다","나중에 못을 박거나 누수가 생겼을 때 위치를 찾는 데 씁니다."],
    ["전기 배선·콘센트 위치를 마감 전에 사진으로 남겼다",""],
    ["욕실 방수 후 물 채움 테스트를 보거나 사진으로 받았다","보통 하루 이상 물을 채워 두고 아랫집 천장까지 확인합니다."]
  ]],
  ["자재·추가비", [
    ["현장에 들어온 자재가 견적서의 브랜드·모델과 같은지 확인했다","박스 라벨이나 제품 스티커를 사진으로 남겨 두세요."],
    ["추가 공사는 금액을 문자나 서면으로 먼저 합의했다","'하면서 보자'는 말로 진행하면 정산 때 다툼이 생기기 쉽습니다."],
    ["중도금은 해당 공정이 끝난 걸 보고 냈다",""]
  ]],
  ["일정", [
    ["공정표와 실제 진행을 주 1회 비교했다",""],
    ["소음 공정 날짜를 이웃에게 미리 알렸다",""]
  ]]
];
const CHECK_AFTER = [
  ["물", [
    ["모든 수전을 틀어 물이 잘 나오고 잘 빠지는지 확인했다",""],
    ["욕실·발코니 바닥에 물을 뿌려 배수구 쪽으로 잘 흐르는지 확인했다","물이 고이면 바닥 기울기(구배) 문제일 수 있습니다."],
    ["싱크대·세면대 아래 배관에서 물이 새지 않는지 확인했다",""]
  ]],
  ["마감", [
    ["타일을 가볍게 두드려 속이 빈 소리(들뜸)가 나는 곳이 없는지 확인했다",""],
    ["벽지 이음매가 벌어지거나 들뜬 곳이 없는지 확인했다",""],
    ["바닥을 걸어 보며 들뜸, 삐걱 소리, 찍힘이 없는지 확인했다",""],
    ["실리콘이 끊기거나 지저분한 곳이 없는지 확인했다",""]
  ]],
  ["작동", [
    ["문, 창, 붙박이장, 서랍을 모두 열고 닫아 봤다",""],
    ["모든 스위치·콘센트·조명이 작동하는지 확인했다",""],
    ["샷시 잠금장치와 방충망이 잘 맞는지 확인했다",""]
  ]],
  ["잔금 전", [
    ["하자 목록을 사진과 함께 업체에 서면(문자 포함)으로 보냈다",""],
    ["하자 보수 일정과 하자보수 기간을 다시 확인했다",""],
    ["보수가 끝난 걸 확인한 뒤 잔금을 치르기로 했다","잔금을 먼저 치르면 보수가 늦어지는 경우가 많습니다."]
  ]]
];
const CHECK_SITE = [
  ["공사 시작 전 준비", [
    ["관리사무소에 공사 신고와 입주민 동의서 절차를 확인했다","단지마다 동의서 비율, 공사 가능 시간, 예치금이 다릅니다. 업체가 대신 해 주는지도 물어보세요."],
    ["엘리베이터 크기와 보양(보호 덮개) 여부를 확인했다","큰 자재가 안 들어가면 계단 운반비가 붙을 수 있습니다."],
    ["철거 전에 주방·욕실·분전함·보일러 분배기 사진을 찍어 두었다","철거하면 원래 상태를 증명할 방법이 없습니다. 현장에서 사진 촬영을 필수로 둡니다."]
  ]],
  ["물·배관", [
    ["수도를 15분 이상 틀어 녹물이 나오는지 확인했다","녹물이 계속 나오면 배관 교체를 공사 범위에 넣을지 업체와 상의하세요."],
    ["싱크대·세면대·욕조에 물을 가득 받았다가 한 번에 빼 보았다","천천히 빠지면 배수관이 좁거나 막힌 것입니다. 마감 전에 잡아야 합니다."],
    ["발코니 배수구·우수관·수도 위치를 확인했다","발코니 공사 범위와 세탁기 자리를 정할 때 필요합니다."],
    ["보일러 분배기 상태(누수, 녹)를 보고 사진을 남겼다","분배기 누수는 바닥을 덮은 뒤에 발견하면 다시 뜯어야 합니다."],
    ["보일러 브랜드·연식·연통 상태를 확인했다","오래된 보일러면 공사 때 같이 바꾸는 편이 손이 덜 갑니다."],
    ["수압이 약한 곳이 없는지 확인했다","수압이 약하면 수전이나 샤워기를 바꿔도 해결이 안 될 수 있습니다."]
  ]],
  ["욕실", [
    ["타일을 전부 뜯는지, 위에 덧붙이는(덧방) 공사인지 확인했다","덧방은 싸고 빠르지만 바닥이 높아지고, 속에 문제가 있으면 그대로 덮입니다."],
    ["변기·세면대에 깨진 곳, 벽·천장에 물 얼룩이 없는지 확인했다","물 얼룩은 윗집 누수나 방수 문제의 신호일 수 있습니다."],
    ["샤워 공간 단차, 배수구 크기, 젠다이(선반 벽) 유무를 확인했다","디자인을 정하기 전에 지금 구조를 알아야 견적이 정확해집니다."],
    ["욕조·파티션·비데·매립 수전을 쓸지 미리 정했다","공사 중에 바꾸면 배관 위치가 달라져 추가 비용이 생깁니다."]
  ]],
  ["바닥·벽·천장", [
    ["기존 바닥재가 몇 겹인지 확인했다","마루나 장판이라도 이미 두 겹 덧방된 집이 있습니다. 철거비와 높이가 달라집니다."],
    ["바닥 단차와 수평을 확인했다","단차가 크면 셀프레벨링(바닥 수평 작업)이 필요할 수 있습니다."],
    ["천장 높이를 방마다 여러 곳에서 재 보았다","같은 집이라도 위치마다 다를 수 있습니다."],
    ["다운라이트를 넣을 천장에 6cm 이상 공간이 있는지 확인했다","공간이 부족하면 천장을 낮추거나 조명 종류를 바꿔야 합니다."],
    ["커튼 박스 자리에 합판 보강을 하는지 확인했다","보강이 없으면 전동 커튼이나 무거운 커튼을 달 수 없습니다."],
    ["필름 붙일 곳에 들뜬 기포나 찍힌 자국이 있는지 보았다","밑작업(퍼티)이 필요한지에 따라 비용이 달라집니다."]
  ]],
  ["주방", [
    ["주방 자동소화장치가 있는지 확인했다","철거할 때 건드리면 오작동하거나 다시 달아야 할 수 있습니다."],
    ["후드 소음과 흡입을 확인했다",""],
    ["인덕션을 쓸 거라면 전기 배선이 단독인지, 차단기 용량을 확인했다","인덕션은 전기를 많이 써서 단독 회로가 아니면 차단기가 자주 떨어집니다."],
    ["정수기·식기세척기·아일랜드 식탁 위치를 미리 정했다","수도와 배수를 끌어와야 해서 나중에 바꾸기 어렵습니다."]
  ]],
  ["창호·문", [
    ["샷시를 직접 열고 닫고 잠가 보았다","뻑뻑하거나 잠금이 헐거우면 교체 범위에 넣을지 판단하세요."],
    ["샷시 실리콘, 틀 두께, 유리 상태를 확인했다","결로·외풍의 원인이 여기서 많이 나옵니다."],
    ["중문을 둘 거라면 여는 방향과 치수를 확인했다","현관이 좁으면 여닫이 대신 슬라이딩이 맞을 수 있습니다."]
  ]],
  ["전기·에어컨·통신", [
    ["분전함 사진을 찍고 용량을 확인했다","에어컨·인덕션을 늘릴 때 용량이 부족하면 증설이 필요합니다."],
    ["에어컨 종류(시스템·스탠드·벽걸이)와 배관·배수(드레인) 위치를 확인했다","시스템 에어컨은 천장 공사 전에 정해야 합니다."],
    ["에어컨 차단기가 따로 있는지 확인했다",""],
    ["방마다 인터넷 선(랜선)이 들어가 있는지 확인했다","벽 안에 선이 없으면 공사 때 같이 넣는 것이 가장 쌉니다."],
    ["비디오폰·도어락 연동 여부를 확인했다",""]
  ]],
  ["발코니", [
    ["발코니 천장·벽 마감(탄성코트 등) 상태를 확인했다","곰팡이나 들뜸이 있으면 새로 칠하기 전에 원인부터 봐야 합니다."],
    ["빨래 건조대가 전동인지 수동인지, 바꿀지 정했다",""]
  ]]
];
const CHECK_STORE = [
  ["가스·물", [
    ["도시가스인지 LPG인지, 계량기가 있는지와 위치를 확인했다","음식점이면 가스 용량과 배관 공사비가 크게 달라집니다."],
    ["수도 위치, 별도 계량기(사용량 점검기)가 있는지 확인했다","건물 공용 계량기면 수도요금 나누는 방식을 계약 전에 정해 두세요."],
    ["배수관 위치와 굵기를 확인했다","주방이나 세면대를 원하는 곳에 둘 수 있는지가 여기서 정해집니다."],
    ["물을 15분 이상 틀어 배관이 막히거나 녹물이 나오지 않는지 확인했다",""],
    ["천장에 누수 흔적이 있는지 보고 사진을 찍어 두었다","입주 전 상태를 남겨 두지 않으면 나중에 누구 책임인지 다투게 됩니다."]
  ]],
  ["전기·냉난방·환기", [
    ["분전함 위치와 전기 용량을 확인하고 사진을 찍었다","장비가 많은 업종은 용량이 부족해 증설(한전 신청)이 필요할 수 있습니다."],
    ["가게에서 쓸 전기 장비 목록을 미리 적어 두었다","냉장고·오븐·에어컨 등을 합쳐야 필요한 전기 용량이 나옵니다."],
    ["에어컨 실외기 둘 자리, 배관·배수(드레인) 위치를 확인했다","실외기 자리가 없으면 앵글(받침대) 제작이나 옥상 설치로 비용이 늘어납니다."],
    ["환기·후드 배기 위치를 확인했다. 옥상까지 덕트를 올려야 하는지, 공용 후드를 쓰는지","음식점은 덕트 공사비가 크고, 건물 규정에 막히기도 합니다."],
    ["온수기를 따로 달아야 하는지 확인했다",""]
  ]],
  ["소방·안전", [
    ["스프링클러 개수와 소화전 위치를 확인했다","칸막이를 세우면 스프링클러를 옮기거나 늘려야 할 수 있습니다(소방법)."],
    ["비상문이 있는지 확인했다",""],
    ["주방 자동소화장치가 있는지 확인했다","철거할 때 건드리면 오작동합니다. 업체에 보양(덮개)을 요청하세요."],
    ["업종과 면적에 따라 소방·전기 설계(면허 업체)가 필요한지 업체에 물어보았다","필요하면 도면 비용과 기간이 따로 듭니다. 계약 전에 알아야 일정이 맞습니다."]
  ]],
  ["공간·마감", [
    ["층고와 천장 마감재를 확인했다","천장을 뜯을지 노출로 둘지에 따라 공사비가 크게 달라집니다."],
    ["점검구(천장 안을 보는 구멍) 위치를 확인했다","천장을 새로 만들어도 점검구는 막으면 안 되는 곳이 있습니다."],
    ["기존 바닥재와 바닥 단차를 확인했다",""],
    ["창문 틀 두께와 유리 상태를 확인했다",""],
    ["화장실 위치(내부·공용), 열쇠나 도어락 비밀번호를 확인했다",""]
  ]],
  ["간판·외부·동선", [
    ["메인 간판·보조 간판·돌출 간판을 어디에 달 수 있는지 건물 측에 확인했다","건물마다 간판 위치와 크기 규정이 있습니다."],
    ["간판 허가에 필요한 서류(도안, 설치 사진, 옥외광고업 등록증 등)를 업체가 준비하는지 확인했다",""],
    ["테라스나 가게 앞에 광고물(입간판 등)을 둘 수 있는지 확인했다",""],
    ["어닝(차양) 설치가 가능한지 확인했다",""],
    ["외부 우수관(빗물관) 상태를 보았다","비 올 때 가게 앞이나 안으로 물이 넘치는지와 관련됩니다."]
  ]],
  ["건물·관리", [
    ["관리실 위치와 전화번호, 공사 가능 시간과 규정을 확인했다",""],
    ["주차가 되는지, 안 되면 근처 공영주차장과 요금을 확인했다","손님 주차는 매출과 바로 연결됩니다. 비용은 꼭 확인하세요."],
    ["지하나 2층 이상이면 엘리베이터 유무, 계단 높이와 폭을 확인했다","자재·장비 반입비와 손님 동선에 영향이 있습니다."],
    ["아래층·위층 매장의 업종과 영업시간을 확인했다","소음·냄새 민원과 공사 가능 시간에 영향이 있습니다."],
    ["EPS실(통신·전기 배선실) 위치와 CCTV·인터넷 공사 가능 통신사를 확인했다",""],
    ["철거 때 사람이 많이 다니는 길로 폐기물이 나가야 하는지 확인했다","통행이 많으면 야간 작업이 필요해 비용이 늘 수 있습니다."]
  ]],
  ["임대인과 정할 것", [
    ["임대인과 임차인이 각각 어떤 공사를 맡는지(업무 분장) 문서로 받았다","냉난방·소방·전기 증설을 누가 하는지 정하지 않으면 다툼이 생깁니다."],
    ["임대인이 요구하는 도면·서류 목록을 받았다","쇼핑몰·대형 건물은 평면도, 천장도, 소방 도면 등을 내야 공사 허가가 납니다."],
    ["계약 끝날 때 원상복구 범위를 확인했다","철거 비용을 다시 내야 할 수 있습니다."]
  ]]
];
const STAGES = [["site","집 상태 점검",CHECK_SITE],["before","계약 전",CHECK],["during","공사 중",CHECK_DURING],["after","입주 전 하자 점검",CHECK_AFTER],["store","상가(가게) 계약 전",CHECK_STORE]];
const CMP_ROWS = SCOPE.map(s=>s[1]).concat(["발코니 확장","시스템 에어컨","부가세"]);

/* ===== 공통 ===== */
const $=id=>document.getElementById(id);
const won=m=>{ // 만원 → 표기
  m=Math.round(m);
  if(m>=10000){const e=Math.floor(m/10000),r=m%10000;return e+"억"+(r?" "+r.toLocaleString()+"만":"")+" 원";}
  return m.toLocaleString()+"만 원";
};
const rnd=(m)=>Math.round(m/10)*10;
const rng=(l,h)=>rnd(h)<10000?rnd(l).toLocaleString()+"~"+rnd(h).toLocaleString()+"만":won(rnd(l))+"~"+won(rnd(h));
const store={get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};

// 보통 범위(띠) 안에서 내 금액(점)이 어디 있는지 보여 주는 막대
const gauge=(v,L,H)=>{const a=Math.min(v,L*0.6),b=Math.max(v,H*1.4),x=n=>((n-a)/(b-a)*100).toFixed(1);
  const pos=v<L*0.8?"low":v>H*1.2?"high":"mid";
  return `<div class="gauge" role="img" aria-label="보통 범위 ${rnd(L)}~${rnd(H)}만 원 중 입력 금액 ${Math.round(v)}만 원 위치">
  <div class="g-track"><span class="g-band" style="left:${x(L)}%;width:${(x(H)-x(L)).toFixed(1)}%"></span><span class="g-dot ${pos}" style="left:${x(v)}%"></span></div>
  <div class="g-lab"><span>낮음</span><span>보통 범위</span><span>높음</span></div></div>`;};

/* ===== 1. 비용 ===== */
if($("costOut")){
$("scope").innerHTML=SCOPE.map(s=>`<label title="${s[3]}"><input type="checkbox" value="${s[0]}" checked> ${s[1]}</label>`).join("");
$("extras").innerHTML=EXTRAS.map(s=>`<label title="${s[3]}"><input type="checkbox" value="${s[0]}"> ${s[1]}</label>`).join("");
const PRESETS=[
  ["전체 리모델링",SCOPE.map(s=>s[0])],
  ["샷시는 그대로",SCOPE.map(s=>s[0]).filter(k=>k!=="window")],
  ["도배·바닥·필름만",["paper","floor","film","etc"]],
  ["욕실·주방만",["demo","plumb","bath","kitchen","etc"]],
  ["입주 전 가볍게(도배·조명)",["paper","elec","etc"]]
];
$("presets").innerHTML=PRESETS.map((p,i)=>`<button type="button" class="chip" data-p="${i}">${p[0]}</button>`).join("");
$("presets").addEventListener("click",e=>{const b=e.target.closest("[data-p]");if(!b)return;const on=PRESETS[+b.dataset.p][1];
  document.querySelectorAll("#scope input").forEach(i=>i.checked=on.includes(i.value));cost();});
const HNOTE={
 villa:`<div class="note" style="margin:10px 0 0"><b>빌라·다세대라면 확인할 것</b> · 위 범위는 아파트 공개 자료 기준이라 빌라 금액은 따로 나와 있지 않아요. 견적을 받을 때 이 항목이 들어가는지 물어보세요.<ul style="margin:6px 0 0;padding-left:18px"><li>엘리베이터가 없으면 자재·폐기물을 계단으로 나르는 비용(양중비)</li><li>오래된 건물은 배관·전기 교체가 필요한지</li><li>외벽 쪽 단열·결로, 샷시 상태</li><li>관리사무소가 없으면 공사 안내·이웃 동의를 누가 받는지</li><li>주차와 자재 차량을 댈 곳</li></ul></div>`,
 house:`<div class="note" style="margin:10px 0 0"><b>단독주택이라면 확인할 것</b> · 위 범위는 아파트 공개 자료 기준이고, 주택은 집마다 차이가 커서 이 계산으로는 맞추기 어려워요. 실내 공사 외에 아래가 따로 들 수 있습니다.<ul style="margin:6px 0 0;padding-left:18px"><li>지붕·외벽·방수 상태 점검과 보수</li><li>단열(외벽·지붕·바닥)과 창호 전체 교체</li><li>보일러·배관·전기 인입선 교체</li><li>구조 변경이 있으면 건축 신고·허가 여부</li></ul></div>`};
function cost(){
  const py=Math.max(0,+$("py").value||0),g=+$("grade").value,a=+$("age").value,baths=Math.max(0,+$("baths").value||0);
  const [lo,hi]=PER_PY[g],m=AGE_MULT[a];
  const on=[...document.querySelectorAll("#scope input:checked")].map(i=>i.value);
  let rows=[],L=0,H=0;
  SCOPE.forEach(([k,name,pct])=>{
    if(!on.includes(k))return;
    let f=pct/100*(k==="bath"?baths/2:1)*((k==="plumb"||k==="elec")?m*m:m);
    const l=py*lo*f,h=py*hi*f;L+=l;H+=h;rows.push([name,l,h]);
  });
  document.querySelectorAll("#extras input:checked").forEach(i=>{
    const e=EXTRAS.find(x=>x[0]===i.value);L+=e[2][0];H+=e[2][1];rows.push([e[1],e[2][0],e[2][1]]);
  });
  const max=Math.max(1,...rows.map(r=>r[2]));
  $("costOut").innerHTML=rows.length?`
    <div class="muted" style="font-size:14px">예상 범위 (부가세 별도)</div>
    <div class="big">${won(rnd(L))} ~ ${won(rnd(H))}</div>
    <div class="muted" style="font-size:14px;margin-bottom:10px">평당 약 ${py?Math.round(L/py):0}~${py?Math.round(H/py):0}만 원</div>
    <div class="tbl"><table><tr><th>공정</th><th>예상 범위</th><th style="width:28%"></th></tr>
    ${rows.map(r=>`<tr><td>${r[0]}</td><td style="white-space:nowrap">${rng(r[1],r[2])}</td><td><div class="bar"><span class="b" style="width:${Math.max(3,r[2]/max*100)}%"></span></div></td></tr>`).join("")}
    </table></div>
    ${HNOTE[$("htype").value]||""}
    <p class="muted" style="font-size:13px;margin:10px 0 0">기준: ${PRICE_DATE} 공개 자료 기준 참고 범위. 공정별 금액은 전체 비용을 일반적인 비중으로 나눈 값입니다.</p>
    <div class="row"><button class="btn" id="costShare" type="button">결과 링크 복사</button><button class="btn ghost" type="button" onclick="window.print()">인쇄·PDF 저장</button></div>
    <p style="margin:12px 0 0;font-size:14px">다음 단계: <a href="/plan/#t=${$("htype").value==="villa"?"villa":py<29?"a59":"a84"}">우리 집 가구 배치도 그려 보기</a> (기본 도면을 불러와 치수만 고치면 돼요)</p>`
    :`<div class="muted">공사 범위를 하나 이상 고르세요.</div>`;
  const cur=[...document.querySelectorAll("#scope input:checked")].map(i=>i.value).sort().join();
  document.querySelectorAll("#presets [data-p]").forEach(b=>b.classList.toggle("on",PRESETS[+b.dataset.p][1].slice().sort().join()===cur));
  $("partNote").style.display=on.length<SCOPE.length-1?"block":"none";
}
(function(){const q=new URLSearchParams(location.search);if(!q.has("py"))return;
  [["py","py"],["g","grade"],["a","age"],["b","baths"],["h","htype"]].forEach(([k,id])=>{if(q.has(k))$(id).value=q.get(k);});
  if(q.has("s")){const on=q.get("s").split(".");document.querySelectorAll("#scope input").forEach(i=>i.checked=on.includes(i.value));}
  if(q.has("x")){const on=q.get("x").split(".");document.querySelectorAll("#extras input").forEach(i=>i.checked=on.includes(i.value));}})();
function shareUrl(){const q=new URLSearchParams({h:$("htype").value,py:$("py").value,g:$("grade").value,a:$("age").value,b:$("baths").value,
  s:[...document.querySelectorAll("#scope input:checked")].map(i=>i.value).join("."),x:[...document.querySelectorAll("#extras input:checked")].map(i=>i.value).join(".")});
  return location.origin+location.pathname+"?"+q;}
document.addEventListener("click",e=>{if(e.target.id!=="costShare")return;const u=shareUrl(),b=e.target;
  const ok=()=>{b.textContent="링크 복사됨";setTimeout(()=>b.textContent="결과 링크 복사",1500)};
  if(navigator.share&&/Mobi/.test(navigator.userAgent))navigator.share({title:"인테리어 예상 비용",url:u}).catch(()=>{});
  else if(navigator.clipboard)navigator.clipboard.writeText(u).then(ok,()=>prompt("링크를 복사하세요",u));else prompt("링크를 복사하세요",u);});
$("costOut").closest(".card").querySelectorAll("input,select").forEach(i=>["input","change"].forEach(ev=>i.addEventListener(ev,cost)));
cost();

}
/* ===== 2. 수량 ===== */
if($("wallOut")){
function wall(){
  const W=+$("wW").value,D=+$("wD").value,H=+$("wH").value,n=+$("wOpen").value||0;
  const [rw,rl]=$("wRoll").value.split(",").map(Number);
  if(!(W>0&&D>0&&H>0)){$("wallOut").innerHTML="값을 넣어 주세요.";return;}
  const per=2*(W+D);
  const strips=Math.ceil(per/rw);                 // 벽 둘레를 덮는 폭 수
  const perRoll=Math.max(1,Math.floor(rl/(H+0.1))); // 한 롤에서 나오는 폭 수(위아래 여유 10cm)
  const openSave=Math.floor(n*0.4);               // 문·창 하나당 약 0.4폭 절약(보수적으로)
  let wallRolls=Math.ceil(Math.max(1,strips-openSave)/perRoll);
  let ceilRolls=0;
  if($("wCeil").value==="1"){const cs=Math.ceil(Math.min(W,D)/rw),cp=Math.max(1,Math.floor(rl/(Math.max(W,D)+0.1)));ceilRolls=Math.ceil(cs/cp);}
  const total=Math.ceil((wallRolls+ceilRolls)*1.1);
  $("wallOut").innerHTML=`<div class="big">${total}롤</div>
  <div class="muted" style="font-size:14px">벽 ${wallRolls}롤 + 천장 ${ceilRolls}롤, 여유분 10% 포함 · 벽 둘레 ${per.toFixed(1)}m, 바닥 ${(W*D).toFixed(1)}㎡(${(W*D/3.3058).toFixed(1)}평)</div>`;
}
function floor(){
  let A=+$("fA").value;if($("fU").value==="py")A*=3.3058;
  const box=+$("fBox").value,loss=+$("fLoss").value;
  if(!(A>0&&box>0)){$("floorOut").innerHTML="값을 넣어 주세요.";return;}
  const need=A*(1+loss);
  $("floorOut").innerHTML=`<div class="big">${Math.ceil(need/box)}박스</div>
  <div class="muted" style="font-size:14px">시공 면적 ${A.toFixed(1)}㎡ → 여유분 포함 ${need.toFixed(1)}㎡</div>`;
}
function tile(){
  const A=+$("tA").value,w=+$("tW").value/1000,h=+$("tH").value/1000,b=+$("tBox").value,loss=+$("tLoss").value;
  if(!(A>0&&w>0&&h>0)){$("tileOut").innerHTML="값을 넣어 주세요.";return;}
  const pcs=Math.ceil(A/(w*h)*(1+loss));
  $("tileOut").innerHTML=`<div class="big">${pcs}장${b>0?` · ${Math.ceil(pcs/b)}박스`:""}</div>
  <div class="muted" style="font-size:14px">타일 1장 ${(w*h).toFixed(3)}㎡ · 여유분 ${Math.round(loss*100)}% 포함 · 같은 로트(생산번호)로 한 번에 사세요</div>`;
}
function paint(){
  const A=+$("pA").value,c=+$("pC").value,r=+$("pR").value;
  if(!(A>0&&r>0)){$("paintOut").innerHTML="값을 넣어 주세요.";return;}
  const L=A*c/r*1.1;
  const c18=Math.floor(L/18),rest=L-c18*18,c4=Math.ceil(rest/4);
  const combo=(rest>12?`18L ${c18+1}통`:`${c18?`18L ${c18}통 + `:""}${c4?`4L ${c4}통`:""}`)||"4L 1통";
  $("paintOut").innerHTML=`<div class="big">약 ${L.toFixed(1)}L</div>
  <div class="muted" style="font-size:14px">추천 구매: ${combo} · 여유분 10% 포함</div>`;
}
["wW","wD","wH","wOpen","wRoll","wCeil"].forEach(i=>$(i).addEventListener("input",wall));
["fA","fU","fBox","fLoss"].forEach(i=>$(i).addEventListener("input",floor));
["tA","tW","tH","tBox","tLoss"].forEach(i=>$(i).addEventListener("input",tile));
["pA","pC","pR"].forEach(i=>$(i).addEventListener("input",paint));
wall();floor();tile();paint();

}
/* ===== 3. 체크리스트 ===== */
if($("chkList")){
let chk=store.get("ic_chk",{});
let stage=store.get("ic_stage","before");
{const st=new URLSearchParams(location.search).get("st");if(st&&STAGES.some(x=>x[0]===st))stage=st;}
function renderChk(){
  const [sk,sl,list]=STAGES.find(x=>x[0]===stage)||STAGES[0];
  let n=0,t=0,html=`<div class="seg" style="margin:4px 0 6px">`+STAGES.map(([k,l,L])=>{const tot=L.reduce((a,g)=>a+g[1].length,0),dn=L.reduce((a,g,gi)=>a+g[1].filter((_,ii)=>chk[(k==="before"?"":k+"_")+gi+"_"+ii]).length,0);
    return `<label style="${k===stage?"border-color:var(--accent);background:var(--soft)":""}"><input type="radio" name="stg" value="${k}" ${k===stage?"checked":""}> ${l} <span class="muted" style="font-size:13px">${dn}/${tot}</span></label>`}).join("")+`</div>`;
  list.forEach(([grp,items],gi)=>{
    html+=`<h2 data-h3>${grp}</h2><ul class="chk">`;
    items.forEach(([q,tip],ii)=>{const id=(sk==="before"?"":sk+"_")+gi+"_"+ii;t++;if(chk[id])n++;
      html+=`<li><input type="checkbox" id="c${id}" data-id="${id}" ${chk[id]?"checked":""}><label for="c${id}" style="margin:0;color:var(--ink);font-size:16px"><b>${q}</b>${tip?`<small>${tip}</small>`:""}</label></li>`;});
    html+="</ul>";
  });
  $("chkList").innerHTML=html;
  $("chkBar").style.width=(n/t*100)+"%";
  $("chkTxt").textContent=`${sl}: ${t}개 중 ${n}개 확인`+(n===t?" · 모두 확인했습니다":(t-n<=3?` · ${t-n}개 남음`:""));
  document.querySelectorAll("#chkList input[type=checkbox]").forEach(i=>i.onchange=()=>{chk[i.dataset.id]=i.checked;store.set("ic_chk",chk);renderChk();});
  document.querySelectorAll("#chkList input[name=stg]").forEach(i=>i.onchange=()=>{stage=i.value;store.set("ic_stage",stage);renderChk();});
}
$("chkReset").onclick=()=>{chk={};store.set("ic_chk",chk);renderChk();};
renderChk();

/* 하자 보수 요청 문자 */
let df=store.get("ic_defect",{home:"",due:"",rows:[["","",""]]});
const esc=t=>String(t).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
function dfMsg(){
  const rows=df.rows.filter(r=>r[0].trim()||r[1].trim());
  if(!rows.length)return "";
  let due="";if(df.due){const d=new Date(df.due+"T00:00");due=`${d.getMonth()+1}월 ${d.getDate()}일`;}
  return `안녕하세요, ${df.home.trim()||"○○아파트 ○동 ○호"}입니다. 입주 전 점검을 해 보니 아래 부분 보수가 필요해 사진과 함께 보내드립니다.\n\n`+
    rows.map((r,i)=>`${i+1}. ${[r[0].trim(),r[1].trim()].filter(Boolean).join(" ")}${r[2].trim()?` (사진 ${r[2].trim()})`:""}`).join("\n")+
    `\n\n${due?due+"까지":"가능한 날짜에"} 보수 일정을 알려 주시면 맞춰 두겠습니다. 보수 확인 후 잔금 일정 다시 말씀드리겠습니다. 감사합니다.`;
}
function dfDraw(){
  $("dfRows").innerHTML=df.rows.map((r,i)=>`<div class="dfrow"><span class="muted">${i+1}</span><input type="text" aria-label="${i+1}번 하자 위치" data-i="${i}" data-j="0" placeholder="위치 (거실 남쪽 벽)" value="${esc(r[0])}"><input type="text" aria-label="${i+1}번 하자 내용" data-i="${i}" data-j="1" placeholder="내용 (도배 이음매 벌어짐)" value="${esc(r[1])}"><input type="text" aria-label="${i+1}번 사진 번호" data-i="${i}" data-j="2" placeholder="사진 번호" value="${esc(r[2])}" class="ph"><button type="button" class="x" data-del="${i}" aria-label="${i+1}번 줄 지우기">×</button></div>`).join("");
  $("dfOut").value=dfMsg();
}
function dfSave(){store.set("ic_defect",df);$("dfOut").value=dfMsg();}
$("dfHome").value=df.home;$("dfDue").value=df.due;
$("dfHome").addEventListener("input",()=>{df.home=$("dfHome").value;dfSave();});
$("dfDue").addEventListener("input",()=>{df.due=$("dfDue").value;dfSave();});
$("dfRows").addEventListener("input",e=>{const t=e.target;if(t.dataset.i===undefined)return;df.rows[+t.dataset.i][+t.dataset.j]=t.value;dfSave();});
$("dfRows").addEventListener("click",e=>{const b=e.target.closest("[data-del]");if(!b)return;df.rows.splice(+b.dataset.del,1);if(!df.rows.length)df.rows=[["","",""]];dfSave();dfDraw();});
$("dfAdd").onclick=()=>{df.rows.push(["","",""]);dfSave();dfDraw();const ins=$("dfRows").querySelectorAll("input");ins[ins.length-3].focus();};
$("dfClear").onclick=()=>{df={home:df.home,due:"",rows:[["","",""]]};$("dfDue").value="";dfSave();dfDraw();};
$("dfCopy").onclick=()=>{const t=$("dfOut").value,b=$("dfCopy");if(!t){b.textContent="하자를 먼저 적어 주세요";setTimeout(()=>b.textContent="문자 복사",1500);return;}
  const ok=()=>{b.textContent="복사됨";setTimeout(()=>b.textContent="문자 복사",1500)};
  if(navigator.clipboard)navigator.clipboard.writeText(t).then(ok,()=>{$("dfOut").select();});else $("dfOut").select();};
dfDraw();

}
/* ===== 4. 비교표 ===== */
if($("cmpTbl")){
let cmp=store.get("ic_cmp",{names:["A업체","B업체","C업체"],v:{}});
["nA","nB","nC"].forEach((id,i)=>{$(id).value=cmp.names[i];$(id).oninput=()=>{cmp.names[i]=$(id).value;store.set("ic_cmp",cmp);drawCmp();};});
function drawCmp(){
  const N=cmp.names;
  let h=`<tr><th>공정 (만원)</th>${N.map(n=>`<th>${n||"-"}</th>`).join("")}</tr>`;
  CMP_ROWS.forEach((r,ri)=>{
    h+=`<tr><td class="nm">${r}<div id="f${ri}"></div></td>${[0,1,2].map(c=>`<td><input type="number" inputmode="numeric" aria-label="${r} ${cmp.names[c]} 금액(만원)" data-r="${ri}" data-c="${c}" value="${cmp.v[ri+"_"+c]??""}"></td>`).join("")}</tr>`;
  });
  h+=`<tr><td><b>합계</b></td>${[0,1,2].map(c=>`<td><b id="tot${c}"></b></td>`).join("")}</tr>`;
  $("cmpTbl").innerHTML=h;
  document.querySelectorAll("#cmpTbl input").forEach(i=>i.oninput=()=>{const k=i.dataset.r+"_"+i.dataset.c;if(i.value==="")delete cmp.v[k];else cmp.v[k]=+i.value;store.set("ic_cmp",cmp);flags();});
  flags();
}
function flags(){
  const used=[0,1,2].filter(c=>CMP_ROWS.some((_,r)=>cmp.v[r+"_"+c]!=null));
  const tot=[0,0,0];let notes=[];
  CMP_ROWS.forEach((name,r)=>{
    const vals=[0,1,2].map(c=>cmp.v[r+"_"+c]);
    vals.forEach((v,c)=>{if(v!=null)tot[c]+=v;});
    let f="";
    const filled=used.filter(c=>vals[c]!=null&&vals[c]>0);
    if(used.length>=2&&filled.length>0&&filled.length<used.length&&name!=="부가세"){
      const miss=used.filter(c=>!filled.includes(c)).map(c=>cmp.names[c]);
      f=`<span class="flag bad">${miss.join("·")} 없음</span>`;
      notes.push(`<b>${name}</b>: ${miss.join("·")} 견적에 없습니다. 빠진 건지, 다른 항목에 포함된 건지 물어보세요.`);
    }else if(filled.length>=2){
      const vs=filled.map(c=>vals[c]),mn=Math.min(...vs),mx=Math.max(...vs);
      if(mn>0&&mx/mn>=1.5){f=`<span class="flag warn">${(mx/mn).toFixed(1)}배 차이</span>`;
        notes.push(`<b>${name}</b>: 최대 ${(mx/mn).toFixed(1)}배 차이. 자재 등급·수량·포함 범위가 같은지 확인하세요.`);}
    }
    const cell=$("f"+r);if(cell)cell.innerHTML=f;
  });
  [0,1,2].forEach(c=>{const e=$("tot"+c);if(e)e.textContent=used.includes(c)?tot[c].toLocaleString():"";});
  if(used.length<2){$("cmpOut").innerHTML=`<span class="muted">업체 두 곳 이상의 금액을 넣으면 비교 결과가 나옵니다.</span>`;return;}
  const ts=used.map(c=>tot[c]),lo=Math.min(...ts),hi=Math.max(...ts);
  $("cmpOut").innerHTML=`<div>총액 차이 <b>${won(hi-lo)}</b>${lo>0?` (${Math.round((hi/lo-1)*100)}%)`:""}</div>
  ${notes.length?`<ul style="margin:8px 0 0;padding-left:18px">${notes.map(n=>`<li>${n}</li>`).join("")}</ul>`:`<div class="muted" style="margin-top:6px">눈에 띄게 빠지거나 차이 나는 공정은 없습니다. 자재 모델명이 같은지도 확인해 보세요.</div>`}
  <p class="muted" style="font-size:13px;margin:10px 0 0">가장 싼 견적이 항목을 빼서 싼 것인지, 같은 범위에서 싼 것인지가 핵심입니다.</p>`;
}
$("cmpReset").onclick=()=>{cmp={names:["A업체","B업체","C업체"],v:{}};store.set("ic_cmp",cmp);["nA","nB","nC"].forEach((id,i)=>$(id).value=cmp.names[i]);drawCmp();};
drawCmp();
}
/* ===== 5. 견적서 셀프 진단 ===== */
if($("dxTbl")){
  let dx=Object.assign({py:32,g:1,a:1,b:2,v:{},vat:"ex",total:""},store.get("ic_dx",{}));
  const f={py:"dxPy",g:"dxGrade",a:"dxAge",b:"dxBaths",vat:"dxVat",total:"dxTotal"};
  Object.entries(f).forEach(([k,id])=>{$(id).value=dx[k];$(id).addEventListener("input",()=>{dx[k]=(k==="vat"||k==="total")?$(id).value:+$(id).value;store.set("ic_dx",dx);diag();});});
  const KW=[["door",["중문"]],["bath",["욕실","화장실","욕조","양변기","변기","세면대","도기","샤워"]],["kitchen",["주방","싱크","상판","후드","키친"]],
    ["window",["샷시","샤시","새시","창호","창문","이중창"]],["demo",["철거","폐기물","해체"]],["plumb",["설비","배관","방수","수도","난방","분배기"]],
    ["elec",["전기","조명","콘센트","스위치","배선","등기구"]],["paper",["도배","벽지"]],["floor",["바닥","마루","장판","데코타일","강마루"]],
    ["film",["필름","도장","페인트","인테리어필름"]],["closet",["붙박이","수납","신발장","드레스룸","장롱"]],["wood",["목공","몰딩","천장","가벽","문틀","걸레받이","도어","문짝"]],
    ["tile",["타일","현관","발코니"]],["etc",["보양","청소","관리","감리","경비","기타","운반","인건비"]]];
  function amount(line){
    const re=/(\d[\d,]*(?:\.\d+)?)\s*(억|천만|백만|만\s*원|만|천\s*원|원)?/g;let m,last=null;
    while((m=re.exec(line)))last=m;if(!last)return null;
    let n=parseFloat(last[1].replace(/,/g,""));const u=(last[2]||"").replace(/\s/g,"");
    if(u==="억")n*=10000;else if(u==="천만")n*=1000;else if(u==="백만")n*=100;else if(u==="만"||u==="만원");else if(u==="천원")n=n/10;else if(u==="원"||n>=100000)n=n/10000;
    return n>0?Math.round(n):null;}
  $("dxParse").onclick=()=>{const add={},miss=[];let cnt=0;
    $("dxPaste").value.split(/\n+/).map(l=>l.trim()).filter(Boolean).forEach(l=>{
      const a=amount(l);if(a==null)return;const hit=KW.find(([k,ws])=>ws.some(w=>l.includes(w)));
      if(!hit){miss.push(l);return;}add[hit[0]]=(add[hit[0]]||0)+a;cnt++;});
    Object.entries(add).forEach(([k,a])=>dx.v[k]=a);store.set("ic_dx",dx);
    document.querySelectorAll("#dxTbl input").forEach(i=>i.value=dx.v[i.dataset.k]??"");
    $("dxParsed").innerHTML=`${cnt}줄을 공정에 나눠 넣었습니다.`+(miss.length?` 공정을 못 찾은 줄 ${miss.length}개는 직접 넣어 주세요: <b>${miss.map(x=>x.replace(/</g,"&lt;")).join(" / ")}</b>`:"");diag();};
  $("dxClear").onclick=()=>{dx.v={};store.set("ic_dx",dx);document.querySelectorAll("#dxTbl input").forEach(i=>i.value="");$("dxParsed").textContent="";diag();};
  $("dxTbl").innerHTML=`<tr><th>공정</th><th>견적 금액(만원)</th></tr>`+SCOPE.map(([k,n])=>`<tr><td class="nm">${n}<div id="dxf_${k}"></div></td><td><input type="number" inputmode="numeric" aria-label="${n} 견적 금액(만원)" data-k="${k}" value="${dx.v[k]??""}"></td></tr>`).join("");
  document.querySelectorAll("#dxTbl input").forEach(i=>i.addEventListener("input",()=>{if(i.value==="")delete dx.v[i.dataset.k];else dx.v[i.dataset.k]=+i.value;store.set("ic_dx",dx);diag();}));
  function diag(){
    const [lo,hi]=PER_PY[dx.g]||PER_PY[1],m=AGE_MULT[dx.a]||1,py=dx.py||0,vf=dx.vat==="in"?1/1.1:1;
    let tot=0,L=0,H=0,notes=[],cnt=0,miss=[];
    SCOPE.forEach(([k,name,pct])=>{
      const fct=pct/100*(k==="bath"?(dx.b||0)/2:1)*((k==="plumb"||k==="elec")?m*m:m);
      const el=py*lo*fct,eh=py*hi*fct,raw=dx.v[k],v=raw==null?raw:Math.round(raw*vf),cell=$("dxf_"+k);
      if(v==null||v===0){cell.innerHTML=`<span class="flag warn">견적에 없음</span>`;miss.push(name);return;}
      cnt++;tot+=v;L+=el;H+=eh;
      if(v<el*0.6){cell.innerHTML=`<span class="flag bad">낮음</span>`;notes.push([0,`<b>${name}</b> ${v.toLocaleString()}만 원은 보통 범위(${rng(el,eh)})보다 많이 낮습니다. 범위가 빠졌거나 자재 등급이 낮은지 확인하세요.`]);}
      else if(v>eh*1.4){cell.innerHTML=`<span class="flag bad">높음</span>`;notes.push([0,`<b>${name}</b> ${v.toLocaleString()}만 원은 보통 범위(${rng(el,eh)})보다 많이 높습니다. 고급 자재나 추가 공사가 들어갔는지 내역을 받아 보세요.`]);}
      else cell.innerHTML=`<span class="flag ok">범위 안</span>`;
    });
    let extra="";const sum=Object.values(dx.v).reduce((a,b)=>a+(+b||0),0),T=+dx.total;
    if(T>0&&sum>0){const d=T-sum,dv=sum*0.1;
      if(Math.abs(d)<=Math.max(1,T*0.01))extra+=`<li>검산: 항목 합계 ${won(sum)}가 총액과 맞습니다.</li>`;
      else if(dx.vat!=="in"&&Math.abs(d-dv)<=Math.max(2,T*0.01))extra+=`<li>검산: 총액이 항목 합계보다 약 10% 많습니다. <b>총액에만 부가세가 붙은 것</b>으로 보입니다. 계약 금액이 부가세 포함인지 확인하세요.</li>`;
      else extra+=`<li><b>검산: 항목 합계 ${won(sum)}와 총액 ${won(T)}가 ${won(Math.abs(d))} 다릅니다.</b> ${d>0?"표에 옮기지 않은 항목이 있거나, 견적서에 내역 없이 붙은 금액이 있는지":"할인이 들어갔는지, 항목이 중복됐는지"} 확인하세요.</li>`;}
    if(dx.vat==="unk")extra+=`<li>부가세 포함 여부를 모르면 업체에 꼭 물어보세요. 금액의 10%가 달라집니다.</li>`;
    if(dx.vat==="in")extra+=`<li>부가세 포함 금액이라 비교할 때 10%를 빼고 계산했습니다.</li>`;
    if(!cnt){$("dxOut").innerHTML=`<span class="muted">견적서의 공정별 금액을 하나 이상 넣으면 진단이 나옵니다.</span>`;return;}
    let verdict=tot<L*0.8?"입력한 공정 기준으로 <b>낮은 편</b>입니다. 싼 이유가 '빠진 항목'인지 먼저 확인하세요.":tot>H*1.2?"입력한 공정 기준으로 <b>높은 편</b>입니다. 자재 등급과 추가 공사 내역을 확인하세요.":"입력한 공정 기준으로 <b>보통 범위</b>에 있습니다.";
    if(miss.length)notes.push([1,`견적에 없는 공정: <b>${miss.join(", ")}</b>. 이번 공사 범위가 아니면 괜찮고, 하는 공사라면 다른 항목에 포함됐는지 업체에 물어보세요.`]);
    $("dxOut").innerHTML=`<div class="muted" style="font-size:14px">입력한 공정 합계</div><div class="big">${won(tot)}</div>
    <div class="muted" style="font-size:14px;margin-bottom:8px">같은 공정의 보통 범위: ${won(rnd(L))} ~ ${won(rnd(H))}</div>${gauge(tot,L,H)}<div>${verdict}</div>${extra?`<ul style="margin:10px 0 0;padding-left:18px">${extra}</ul>`:""}
    ${notes.length?`<ul style="margin:10px 0 0;padding-left:18px">${notes.map(n=>`<li style="margin-bottom:6px">${n[1]}</li>`).join("")}</ul>`:""}
    <p class="muted" style="font-size:13px;margin:10px 0 0">금액만으로는 좋은 견적인지 알 수 없습니다. <a href="/check/">계약 전 체크리스트</a>로 내용도 함께 확인하세요.</p>`;
  }
  diag();
}
document.querySelectorAll(".prdate").forEach(e=>{const d=new Date();e.textContent=d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")});
/* ===== 용어 사전 검색 ===== */
if($("gq")){const items=[...document.querySelectorAll("#gl .gi")];
  $("gq").addEventListener("input",()=>{const q=$("gq").value.trim().replace(/\s/g,"");let n=0;
    items.forEach(el=>{const on=!q||(el.dataset.k+el.textContent).replace(/\s/g,"").includes(q);el.hidden=!on;if(on)n++;});
    $("gnone").hidden=n>0;});}

/* ===== 거꾸로 일정 계산기 (이사 날짜 기준) ===== */
if($("schCalc")){(function(){
const K=["schMove","schClean","schFix","schWork","schNotice","schLead","schWeekend"];const sv=store.get("ic_sched",{});
K.forEach(k=>{const e=$(k);if(sv[k]!=null){if(e.type==="checkbox")e.checked=!!sv[k];else e.value=sv[k];}e.addEventListener("input",run);e.addEventListener("change",run);});
const D=s=>{const [y,m,d]=s.split("-").map(Number);return new Date(y,m-1,d);};
const add=(d,n)=>{const x=new Date(d);x.setDate(x.getDate()+n);return x;};
const wk=["일","월","화","수","목","금","토"];
const f=d=>`${d.getFullYear()}.${d.getMonth()+1}.${d.getDate()} (${wk[d.getDay()]})`;
const n=k=>{const v=Math.round(+$(k).value);return isFinite(v)&&v>0?Math.min(v,999):0;};
function backWork(end,days,skip){let d=new Date(end),c=0;while(c<days){d=add(d,-1);if(skip&&(d.getDay()===0||d.getDay()===6))continue;c++;}return d;}
function run(){const o={};K.forEach(k=>{const e=$(k);o[k]=e.type==="checkbox"?e.checked:e.value;});store.set("ic_sched",o);
  const out=$("schOut"),w=$("schWarn");if(!$("schMove").value){out.innerHTML='<li class="muted">이사 날짜를 먼저 넣어 주세요.</li>';w.textContent="";return;}
  const move=D($("schMove").value),clean=add(move,-n("schClean")),fix=add(clean,-n("schFix")),work=backWork(fix,n("schWork"),$("schWeekend").checked),notice=add(work,-n("schNotice")),order=add(work,-n("schLead"));
  const first=notice<order?notice:order;
  const rows=[[first,"늦어도 이 날까지 업체 계약·실측",""],[order,"제작 자재 주문 마감",n("schLead")?`공사 시작일에 맞춰 ${n("schLead")}일 전`:"기간 미입력"],[notice,"관리사무소 신고·동의 시작",n("schNotice")?"":"기간 미입력"],[work,"공사 시작",n("schWork")?`${$("schWeekend").checked?"평일 ":""}${n("schWork")}일 공사`:"기간 미입력"],[fix,"공사 끝 · 하자 점검 시작",n("schFix")?"":"보수 여유 없음"],[clean,"입주 청소",n("schClean")?"":"기간 미입력"],[move,"이사",""]];
  rows.forEach((r,i)=>r.push(i));rows.sort((a,b)=>a[0]-b[0]||a[3]-b[3]);
  out.innerHTML=rows.map(r=>`<li><b>${f(r[0])}</b> ${r[1]}${r[2]?` <span class="muted">· ${r[2]}</span>`:""}</li>`).join("");
  const today=new Date();today.setHours(0,0,0,0);
  w.textContent=first<today?`계약·실측 날짜(${f(first)})가 이미 지났어요. 기간을 줄일 수 있는지 업체와 상의하거나 이사 날짜를 다시 보세요.`:!n("schFix")?"하자 보수할 날이 0일이면, 고칠 게 생겼을 때 짐이 들어온 뒤에 고쳐야 해요.":"";}
run();})();}


/* ===== 배치 도면 (/plan/) ===== */
if($("plCv")){(function(){
const cv=$("plCv"),cx=cv.getContext("2d"),wrap=$("plWrap");
const DEF={room:{w:600,d:450},pen:"pencil",items:[]};
let S=store.get("ic_plan",null);if(!S||!S.room)S=JSON.parse(JSON.stringify(DEF));
let sel=null,hist=[],fut=[],drag=null,scale=1,ox=0,oy=0,clearArm=false;
const SNAP=5;let PAD=46;
const uid=()=>Math.random().toString(36).slice(2,8);
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const snap=v=>Math.round(v/SNAP)*SNAP;
const save=()=>store.set("ic_plan",S);
const push=()=>{hist.push(JSON.stringify(S));if(hist.length>60)hist.shift();fut=[];};
const cur=()=>S.items.find(i=>i.id===sel)||null;
// 같은 도형은 항상 같은 손떨림이 나오도록 id로 시드
function rng(seed){let h=2166136261;for(const c of String(seed))h=Math.imul(h^c.charCodeAt(0),16777619);return()=>{h=Math.imul(h^h>>>15,2246822507);h=Math.imul(h^h>>>13,3266489909);return((h^=h>>>16)>>>0)/4294967296;};}
function ink(){return S.pen==="pen"?{c:"#1d2a44",w:1.7,pass:1,j:0.9}:{c:"#4a4744",w:1.1,pass:2,j:1.6};}
function line(x1,y1,x2,y2,r,st){const k=st||ink();cx.strokeStyle=k.c;cx.lineWidth=k.w;
  for(let p=0;p<k.pass;p++){const j=()=>(r()-.5)*k.j*2;const mx=(x1+x2)/2+j()*1.5,my=(y1+y2)/2+j()*1.5;
    cx.beginPath();cx.moveTo(x1+j(),y1+j());cx.quadraticCurveTo(mx,my,x2+j(),y2+j());cx.stroke();}}
function rect(x,y,w,h,r,st){line(x,y,x+w,y,r,st);line(x+w,y,x+w,y+h,r,st);line(x+w,y+h,x,y+h,r,st);line(x,y+h,x,y,r,st);}
function ellipse(x,y,w,h,r){const k=ink();cx.strokeStyle=k.c;cx.lineWidth=k.w;
  for(let p=0;p<k.pass;p++){cx.beginPath();const n=40,a0=r()*6.28;for(let i=0;i<=n+2;i++){const a=a0+i/n*Math.PI*2,j=(r()-.5)*k.j;
    const px=x+w/2+(w/2+j)*Math.cos(a),py=y+h/2+(h/2+j)*Math.sin(a);i?cx.lineTo(px,py):cx.moveTo(px,py);}cx.stroke();}}
function hatch(x,y,w,h,r){cx.save();cx.beginPath();cx.rect(x,y,w,h);cx.clip();const k=ink();cx.globalAlpha=.18;
  for(let t=-h;t<w;t+=9){line(x+t,y+h,x+t+h,y,r,{c:k.c,w:.8,pass:1,j:.6});}cx.restore();}
function text(s,x,y,size,col,align){cx.fillStyle=col||ink().c;cx.font=`${size}px Gaegu, "Nanum Pen Script", cursive`;cx.textAlign=align||"center";cx.textBaseline="middle";cx.fillText(s,x,y);}
function dimH(x1,x2,y,label,r){const st={c:"#8a847c",w:.9,pass:1,j:.5};line(x1,y,x2,y,r,st);line(x1,y-5,x1,y+5,r,st);line(x2,y-5,x2,y+5,r,st);
  cx.font='14px Gaegu, cursive';const tw=cx.measureText(label).width;cx.fillStyle=S.pen==="pen"?"#fffdf8":"#fbf8f1";cx.fillRect((x1+x2)/2-tw/2-5,y-9,tw+10,18);text(label,(x1+x2)/2,y,14,"#6b665e");}
function dimV(x,y1,y2,label,r){const st={c:"#8a847c",w:.9,pass:1,j:.5};line(x,y1,x,y2,r,st);line(x-5,y1,x+5,y1,r,st);line(x-5,y2,x+5,y2,r,st);
  cx.save();cx.translate(x,(y1+y2)/2);cx.rotate(-Math.PI/2);cx.font='14px Gaegu, cursive';const tw=cx.measureText(label).width;cx.fillStyle=S.pen==="pen"?"#fffdf8":"#fbf8f1";cx.fillRect(-tw/2-5,-9,tw+10,18);text(label,0,0,14,"#6b665e");cx.restore();}
// 기본 도면: 한국 판상형 아파트·빌라·원룸의 흔한 방 배치를 단순화한 예시 (특정 단지 도면 아님). 위=현관(북), 아래=거실 창(남). [이름,왼쪽,위,가로,세로] cm
const Z=(n,x,y,w,d)=>({type:"zone",name:n,x:x+w/2,y:y+d/2,w,d,h:0});
const F=(n,x,y,w,d,h,t)=>({type:t||"rect",name:n,x:x+w/2,y:y+d/2,w,d,h:h||""});
const WIN=(x,w,D)=>({type:"window",name:"",x:x+w/2,y:D-7.5,w,d:15,h:""});
const DOOR=(x,y,rot,w)=>({type:"door",name:"",x:x+(w||90)/2,y:y+(w||90)/2,w:w||90,d:w||90,h:"",rot});
const WT=(x,w)=>({type:"window",name:"",x:x+w/2,y:7.5,w,d:15,h:""});
// 한국 판상형(앞=남쪽 거실·방, 뒤=북쪽 현관·주방·욕실) 구조. 84㎡ 실 면적은 LH 84A 실별면적(거실 21.5, 안방 12.8, 침실 6.1~6.3, 주방·식당 11.7, 드레스룸 6.3, 욕실 5.4·3.9, 현관 3.2㎡)에 맞춤
const TPL={
 room:{room:{w:360,d:355},items:[F("침대",105,10,150,200,""),F("협탁",55,10,45,40,50),F("협탁",260,10,45,40,50),F("옷장",0,295,240,60,230),DOOR(270,265,0),WT(110,140)]},
 one:{room:{w:330,d:600},items:[Z("욕실",0,0,160,200),Z("현관",160,0,170,110),Z("주방",160,110,170,90),Z("방",0,200,330,400),F("싱크대",270,110,60,150,85),F("냉장고",200,130,70,70,180),F("옷장",270,270,60,80,200),F("침대",0,400,110,200),F("책상",210,540,120,60,72),WIN(60,200,600),DOOR(200,0,2),DOOR(80,110,3,80)]},
 two:{room:{w:820,d:520},items:[Z("세탁실",0,0,110,240),Z("욕실",110,0,190,240),Z("현관",300,0,120,140),Z("주방",420,0,160,140),Z("거실·주방",300,140,280,380),Z("수납·다용도",580,0,240,200),Z("큰방",0,240,300,280),Z("작은방",580,200,240,320),F("싱크대",520,20,60,120,85),F("침대",90,360,200,150),F("소파",305,320,90,180,80),WIN(40,220,520),WIN(340,200,520),WIN(615,170,520),DOOR(315,0,2),DOOR(220,150,3,80),DOOR(210,250,3),DOOR(580,210,1)]},
 villa:{room:{w:900,d:660},items:[Z("작은방2",0,0,260,250),Z("욕실",0,250,190,200),Z("복도",190,250,70,200),Z("작은방1",0,450,260,210),Z("현관",260,0,130,200),Z("복도",260,200,130,100),Z("주방",390,0,230,300),Z("거실",260,300,360,360),Z("다용도실",620,0,280,140),Z("드레스룸",620,140,280,120),Z("안방",620,260,280,400),F("싱크대",560,0,60,200,85),F("냉장고",550,225,70,75,180),F("식탁",420,150,120,80,72),F("소파",270,420,90,200,80),F("침대",725,440,150,200),WIN(40,180,660),WIN(300,280,660),WIN(660,200,660),WT(40,180),WT(440,140),DOOR(275,0,2),DOOR(170,160,0),DOOR(110,300,3,80),DOOR(170,450,2),DOOR(620,360,1),DOOR(800,180,0,80)]},
 a59:{room:{w:920,d:640},items:[Z("침실3",0,0,260,230),Z("욕실",0,230,170,190),Z("복도",170,230,90,190),Z("침실2",0,420,260,220),Z("현관",260,0,130,200),Z("복도",260,200,130,100),Z("주방·식당",390,0,250,300),Z("거실",260,300,380,340),Z("욕실2",640,0,150,280),Z("드레스룸",790,0,130,280),Z("안방",640,280,280,360),F("싱크대",580,0,60,200,85),F("냉장고",570,225,70,75,180),F("식탁",420,160,120,80,72),F("소파",270,410,90,200,80),F("침대",745,430,150,200),WIN(30,200,640),WIN(300,300,640),WIN(680,200,640),WT(40,180),WT(450,140),DOOR(275,0,2),DOOR(170,140,0),DOOR(90,280,3,80),DOOR(170,420,2),DOOR(640,380,1),DOOR(680,205,0,75),DOOR(815,200,0,80)]},
 a84:{room:{w:1120,d:700},items:[Z("침실3",0,0,290,230),Z("욕실",0,230,200,230),Z("복도",200,230,90,230),Z("침실2",0,460,290,240),Z("현관",290,0,150,210),Z("복도",290,210,150,120),Z("주방·식당",440,0,320,330),Z("거실",290,330,470,370),Z("드레스룸",760,0,210,300),Z("욕실2",970,0,150,300),Z("안방",760,300,360,400),F("싱크대",700,0,60,230,85),F("냉장고",690,255,70,75,180),F("식탁",500,170,140,80,72),F("소파",300,440,90,220,80),F("침대",910,460,200,150),WIN(40,210,700),WIN(330,390,700),WIN(800,280,700),WT(40,200),WT(520,180),DOOR(320,0,2),DOOR(200,140,0),DOOR(120,290,3,80),DOOR(200,460,2),DOOR(760,430,1),DOOR(790,220,0,80),DOOR(1005,225,0,75)]}
};
// 글자가 칸보다 넓으면 줄여서 넣기 (최소 9px)
function fitSize(str,size,maxW){cx.font=`${size}px Gaegu, cursive`;const tw=cx.measureText(str).width;return tw>maxW?Math.max(9,Math.floor(size*maxW/tw)):size;}
// 문: 상자 안에서 경첩 모서리·열리는 방향을 rot(0~7)로 바꿈. 벽 개구부 + 문짝 + 열림 호
function door(x,y,w,h,rot,r){cx.save();cx.translate(x+w/2,y+h/2);const q=rot%4,m=rot>=4;cx.rotate(q*Math.PI/2);if(m)cx.scale(-1,1);
  const a=q%2?h:w,b=q%2?w:h,L=Math.min(a,b);const x0=-a/2,y0=b/2;
  cx.fillStyle=S.pen==="pen"?"#fffdf8":"#fbf8f1";cx.fillRect(x0,y0-3,a,6);
  line(x0,y0,x0,y0-L,r);const k=ink();cx.strokeStyle=k.c;cx.lineWidth=.9;cx.setLineDash([3,3]);cx.beginPath();cx.arc(x0,y0,L,-Math.PI/2,0);cx.stroke();cx.setLineDash([]);
  line(x0-2,y0,x0+a+2,y0,r,{c:k.c,w:.8,pass:1,j:.3});cx.restore();}
// 창문이 벽에 붙어 있으면 벽선 위(벽 두께 안)에 걸쳐 그림
const x0w=it=>ox+(it.x-it.w/2)*scale,y0w=it=>oy+(it.y-it.d/2)*scale;
const cm=v=>v>=100&&v%100===0?`${v/100}m`:`${v}`;
const furList=()=>S.items.filter(i=>i.type==="rect"||i.type==="circle");
function layout(){const cw=layout.exp?Math.max(wrap.clientWidth,1000):wrap.clientWidth;PAD=cw<480?36:46;const W=S.room.w,D=S.room.d;
  scale=Math.min((cw-PAD*2)/W,((layout.exp?900:Math.min(innerHeight*0.62,640))-PAD*2)/D);scale=Math.max(scale,0.05);
  const nf=layout.exp?furList().length:0,ch=Math.round(D*scale+PAD*2+(layout.exp?30+(nf?30+Math.ceil(nf/2)*22:0):0));const dpr=layout.exp?Math.max(2,devicePixelRatio||1):(devicePixelRatio||1);
  cv.style.width=cw+"px";cv.style.height=ch+"px";cv.width=Math.round(cw*dpr);cv.height=Math.round(ch*dpr);cx.setTransform(dpr,0,0,dpr,0,0);
  ox=(cw-W*scale)/2;oy=PAD;
  const v=!layout.exp&&view();if(v){scale=Math.max(Math.min((cw-PAD*2)/v.w,(Math.min(innerHeight*0.62,640)-PAD*2)/v.d),0.05);const ch2=Math.round(v.d*scale+PAD*2);
    cv.style.height=ch2+"px";cv.height=Math.round(ch2*dpr);cx.setTransform(dpr,0,0,dpr,0,0);ox=(cw-v.w*scale)/2-v.x*scale;oy=PAD-v.y*scale;}}
// 크게 보기: 구역 하나를 화면 가득(여유 30cm). 저장·공유·이미지에는 안 들어감
let viewId="";function view(){const z=viewId&&S.items.find(i=>i.id===viewId&&i.type==="zone");if(!z)return null;const m=30,x=Math.max(0,z.x-z.w/2-m),y=Math.max(0,z.y-z.d/2-m);return{x,y,w:Math.min(S.room.w,z.x+z.w/2+m)-x,d:Math.min(S.room.d,z.y+z.d/2+m)-y};}
function viewUI(){const zs=S.items.filter(i=>i.type==="zone"),r=$("plViewRow");r.hidden=!zs.length;if(!zs.find(z=>z.id===viewId))viewId="";
  const html=`<option value="">전체 도면</option>`+zs.map(z=>`<option value="${z.id}">${esc(z.name||"구역")} (${z.w}×${z.d})</option>`).join("");if($("plView").innerHTML!==html)$("plView").innerHTML=html;$("plView").value=viewId;}
function draw(exp){layout.exp=!!exp;layout();const W=S.room.w*scale,D=S.room.d*scale,cw=cv.width/(cv.width/parseFloat(cv.style.width)),ch=cv.height/(cv.width/parseFloat(cv.style.width));
  cx.fillStyle=S.pen==="pen"?"#fffdf8":"#fbf8f1";cx.fillRect(0,0,cw,ch);
  // 모눈: 50cm 옅게, 1m 조금 진하게
  cx.save();for(let g=0;g<=S.room.w;g+=50){cx.strokeStyle=g%100?"rgba(120,150,190,.10)":"rgba(120,150,190,.22)";cx.lineWidth=1;cx.beginPath();cx.moveTo(ox+g*scale,oy);cx.lineTo(ox+g*scale,oy+D);cx.stroke();}
  for(let g=0;g<=S.room.d;g+=50){cx.strokeStyle=g%100?"rgba(120,150,190,.10)":"rgba(120,150,190,.22)";cx.beginPath();cx.moveTo(ox,oy+g*scale);cx.lineTo(ox+W,oy+g*scale);cx.stroke();}cx.restore();
  const r0=rng("room"+S.room.w+"x"+S.room.d);const k=ink();
  rect(ox,oy,W,D,r0,{c:k.c,w:k.w*2.2,pass:k.pass,j:k.j});
  dimH(ox,ox+W,oy-22,`${S.room.w} cm`,r0);dimV(ox-22,oy,oy+D,`${S.room.d} cm`,r0);
  for(const it of S.items){const r=rng(it.id),x=ox+(it.x-it.w/2)*scale,y=oy+(it.y-it.d/2)*scale,w=it.w*scale,h=it.d*scale;
    if(it.type==="zone"){cx.save();cx.setLineDash([6,5]);rect(x,y,w,h,r,{c:k.c,w:k.w,pass:1,j:k.j*.6});cx.restore();{const nm=it.name||"구역",fs=fitSize(nm,15,w-10);text(nm,x+5,y+12,fs,null,"left");let dm=`${it.w}×${it.d} · ${fa(m2(it.w,it.d))}㎡`,ds=fitSize(dm,11,w-10);if(cx.measureText(dm).width>w-8){dm=`${it.w}×${it.d}`;ds=fitSize(dm,11,w-10);}if(h>40&&ds>=9&&cx.measureText(dm).width<=w-8)text(dm,x+5,y+12+fs/2+9,ds,"#8a847c","left");}continue;}
    if(it.type==="void"){const k3=ink(),R=S.room,e=.5,bg=S.pen==="pen"?"#fffdf8":"#fbf8f1",P=9;
      const tL=it.x-it.w/2<=e,tR=it.x+it.w/2>=R.w-e,tT=it.y-it.d/2<=e,tB=it.y+it.d/2>=R.d-e;
      // 방 바깥이므로 바깥벽 선까지 지우고(배경색), 방 쪽으로 닿는 변만 굵은 벽으로 그림
      cx.fillStyle=bg;cx.fillRect(x-(tL?P:0),y-(tT?P:0),w+(tL?P:0)+(tR?P:0),h+(tT?P:0)+(tB?P:0));
      const st3={c:k3.c,w:k3.w*2.2,pass:k3.pass,j:k3.j};
      if(!tL)line(x,y,x,y+h,r,st3);if(!tR)line(x+w,y,x+w,y+h,r,st3);if(!tT)line(x,y,x+w,y,r,st3);if(!tB)line(x,y+h,x+w,y+h,r,st3);
      if(!(tL||tR||tT||tB)){cx.save();cx.beginPath();cx.rect(x,y,w,h);cx.clip();cx.globalAlpha=.3;for(let t=-h;t<w;t+=7)line(x+t,y+h,x+t+h,y,r,{c:k3.c,w:.7,pass:1,j:.4});cx.restore();}
      if(w>40&&h>20)text(tL||tR||tT||tB?"(방 밖)":"기둥·벽",x+w/2,y+h/2,fitSize("(방 밖)",13,w-8),"#9a948b");continue;}
    if(it.type==="door"){door(x,y,w,h,it.rot||0,r);continue;}
    if(it.type==="window"){const k2=ink(),R=S.room,e=.5;let x=x0w(it),y=y0w(it);
      if(it.d<=it.w){if(it.y+it.d/2>=R.d-e)y+=h/2;else if(it.y-it.d/2<=e)y-=h/2;}else{if(it.x+it.w/2>=R.w-e)x+=w/2;else if(it.x-it.w/2<=e)x-=w/2;}cx.fillStyle=S.pen==="pen"?"#fffdf8":"#fbf8f1";cx.fillRect(x,y,w,h);const hz=w>=h;
      if(hz){line(x,y,x+w,y,r);line(x,y+h,x+w,y+h,r);line(x,y+h/2,x+w,y+h/2,r,{c:k2.c,w:.8,pass:1,j:.4});line(x,y,x,y+h,r);line(x+w,y,x+w,y+h,r);}
      else{line(x,y,x,y+h,r);line(x+w,y,x+w,y+h,r);line(x+w/2,y,x+w/2,y+h,r,{c:k2.c,w:.8,pass:1,j:.4});line(x,y,x+w,y,r);line(x,y+h,x+w,y+h,r);}
      continue;}
    if(it.type==="circle")ellipse(x,y,w,h,r);else{hatch(x,y,w,h,r);rect(x,y,w,h,r);}
    const fs=fitSize(it.name||"",clamp(Math.min(w,h)*0.32,10,18),w-6),dm=`${it.w}×${it.d}${it.h?" h"+it.h:""}`,ds=fitSize(dm,clamp(fs*0.72,9,13),w-6);text(it.name||"",x+w/2,y+h/2-(it.name?fs*0.45:0),fs);
    if(cx.measureText(dm).width<=w-4&&h>fs+ds)text(dm,x+w/2,y+h/2+fs*0.6,ds,"#7a746b");}
  if(!exp){cx.save();cx.strokeStyle="#c0392b";cx.lineWidth=2;cx.setLineDash([3,3]);for(const it of clashes().items){cx.strokeRect(ox+(it.x-it.w/2)*scale-2,oy+(it.y-it.d/2)*scale-2,it.w*scale+4,it.d*scale+4);}cx.restore();}
  const s=cur();if(s&&!exp){const r=rng(s.id+"d"),x=ox+(s.x-s.w/2)*scale,y=oy+(s.y-s.d/2)*scale;
    cx.save();cx.strokeStyle="#b4552d";cx.lineWidth=2;cx.setLineDash([4,3]);cx.strokeRect(x-4,y-4,s.w*scale+8,s.d*scale+8);cx.setLineDash([]);cx.fillStyle="#fffdf8";const hx=x+s.w*scale,hy=y+s.d*scale;cx.fillRect(hx-7,hy-7,14,14);cx.strokeRect(hx-7,hy-7,14,14);cx.restore();
    // 통로 폭: 선택한 것에서 네 방향으로 가장 가까운 가구(구역·창문 제외) 또는 벽까지 거리
    const sl=s.x-s.w/2,sr=s.x+s.w/2,st=s.y-s.d/2,sb=s.y+s.d/2,obs=s.type==="zone"?[]:S.items.filter(o=>o!==s&&o.type!=="zone"&&o.type!=="window");
    const ovY=o=>o.y-o.d/2<sb&&o.y+o.d/2>st,ovX=o=>o.x-o.w/2<sr&&o.x+o.w/2>sl;
    const gap=[["L",sl,obs.filter(o=>ovY(o)&&o.x+o.w/2<=sl).map(o=>sl-(o.x+o.w/2))],["R",S.room.w-sr,obs.filter(o=>ovY(o)&&o.x-o.w/2>=sr).map(o=>(o.x-o.w/2)-sr)],
      ["T",st,obs.filter(o=>ovX(o)&&o.y+o.d/2<=st).map(o=>st-(o.y+o.d/2))],["B",S.room.d-sb,obs.filter(o=>ovX(o)&&o.y-o.d/2>=sb).map(o=>(o.y-o.d/2)-sb)]];
    cx.save();cx.setLineDash([2,3]);cx.strokeStyle="#b4552d";cx.lineWidth=1;const cyM=y+s.d*scale/2,cxM=x+s.w*scale/2;
    for(const[dir,wall,gs]of gap){const g=Math.round(Math.min(wall,...gs));if(g<=0)continue;const px=g*scale;if(px<6)continue;const col="#b4552d";cx.strokeStyle=col;cx.beginPath();
      if(dir==="L"){cx.moveTo(x-px,cyM);cx.lineTo(x,cyM);cx.stroke();text(`${g}`,x-px/2,cyM-9,12,col);}
      if(dir==="R"){const xr=x+s.w*scale;cx.moveTo(xr,cyM);cx.lineTo(xr+px,cyM);cx.stroke();text(`${g}`,xr+px/2,cyM-9,12,col);}
      if(dir==="T"){cx.moveTo(cxM,y-px);cx.lineTo(cxM,y);cx.stroke();text(`${g}`,cxM+14,y-px/2,12,col);}
      if(dir==="B"){const yb=y+s.d*scale;cx.moveTo(cxM,yb);cx.lineTo(cxM,yb+px);cx.stroke();text(`${g}`,cxM+14,yb+px/2,12,col);}}
    cx.restore();}
  if(exp){text(`배치도 · ${S.room.w}×${S.room.d} cm · 바닥 ${areaTxt()}`,ox,oy+D+30,16,null,"left");text("interior.yoonjoosung.com · 단위 cm · 참고용 배치",ox,oy+D+50,12,"#8a847c","left");
    const fl=furList();if(fl.length){const y0=oy+D+86,half=Math.ceil(fl.length/2),lx=W>=600?ox:PAD,colW=(W>=600?W:cw-2*PAD)/2;text(`가구 ${fl.length}개 (가로×세로, 높이)`,lx,y0,14,null,"left");
      fl.forEach((i,n)=>{const c=n<half?0:1,rw=n%half;text(`${n+1}. ${i.name||(i.type==="circle"?"원":"사각형")}  ${i.w}×${i.d}${i.h?`, h${i.h}`:""}`,lx+c*colW,y0+22+rw*22,13,"#4a453e","left");});}}
}
function panel(){const s=cur();$("plSel").hidden=!s;$("plNone").hidden=!!s;
  if(s){$("plName").value=s.name||"";$("plW").value=s.w;$("plD").value=s.d;$("plH").value=s.h||"";$("plH").disabled=s.type==="zone";
    $("plShape").value=s.type;$("plRot").textContent=s.type==="door"?"여는 방향 바꾸기":"90° 돌리기";}
  $("plRW").value=S.room.w;$("plRD").value=S.room.d;
  document.querySelectorAll("input[name=plPen]").forEach(i=>i.checked=i.value===S.pen);
  const bad=new Set(clashes().items.map(i=>i.id));const chip=i=>`<button type="button" class="chip${i.id===sel?" on":""}" data-id="${i.id}"${bad.has(i.id)?' style="border-color:var(--bad);color:var(--bad)"':""}>${(i.name||({rect:"사각형",circle:"원",zone:"구역",door:"문",window:"창문",void:"벽 밖"})[i.type]).replace(/[<&]/g,"")} <small>${i.w}×${i.d}</small></button>`,G=[["방·구역",i=>i.type==="zone"||i.type==="void"],["가구",i=>i.type==="rect"||i.type==="circle"],["문·창",i=>i.type==="door"||i.type==="window"]].map(([n,f])=>[n,S.items.filter(f)]).filter(g=>g[1].length);
  $("plList").innerHTML=!S.items.length?'<span class="muted">아직 아무것도 없어요. 위에서 추가해 보세요.</span>':G.length>1?G.map(([n,l])=>`<div class="plgrp"><span class="muted" style="font-size:13px;display:block;margin:6px 0 4px">${n} ${l.length}</span><div class="presets">${l.map(chip).join("")}</div></div>`).join(""):S.items.map(chip).join("");
  $("plUndo").disabled=!hist.length;$("plRedo").disabled=!fut.length;}
const PY=400/121,m2=(w,d)=>w*d/1e4,fa=v=>v.toFixed(1);
function roomArea(){let a=m2(S.room.w,S.room.d);S.items.forEach(i=>{if(i.type!=="void")return;const l=Math.max(0,i.x-i.w/2),r=Math.min(S.room.w,i.x+i.w/2),t=Math.max(0,i.y-i.d/2),b=Math.min(S.room.d,i.y+i.d/2);if(r>l&&b>t)a-=m2(r-l,b-t);});return a;}
function areaTxt(){const a=roomArea();return `${fa(a)}㎡ (약 ${fa(a/PY)}평)`;}
function clashes(){const fur=S.items.filter(i=>i.type==="rect"||i.type==="circle"),drs=S.items.filter(i=>i.type==="door"),hit=(a,b)=>Math.min(a.x+a.w/2,b.x+b.w/2)-Math.max(a.x-a.w/2,b.x-b.w/2)>2&&Math.min(a.y+a.d/2,b.y+b.d/2)-Math.max(a.y-a.d/2,b.y-b.d/2)>2,nm=i=>i.name||(i.type==="circle"?"원":"사각형");
  const msgs=[],set=new Set();fur.forEach((a,i)=>{fur.slice(i+1).forEach(b=>{if(hit(a,b)){msgs.push(`${nm(a)}·${nm(b)} 겹침`);set.add(a);set.add(b);}});drs.forEach(d=>{if(hit(a,d)){msgs.push(`문 여는 자리에 ${nm(a)}`);set.add(a);}});});return{msgs,items:[...set]};}
function render(){viewUI();draw();panel();save();const e=$("plArea");if(e)e.textContent=`바닥 면적 ${areaTxt()} · 벽 두께 빼고 안쪽 치수로 계산`;const c=$("plClash");if(c){const m=clashes().msgs;c.hidden=!m.length;c.textContent=m.length?`빨간 점선 확인: ${m.slice(0,3).join(", ")}${m.length>3?` 외 ${m.length-3}곳`:""} (누르면 차례로 선택)`:"";}}
function add(type,name){push();const w=type==="zone"?Math.min(250,S.room.w):type==="circle"?100:type==="door"?90:type==="window"?150:type==="void"?150:120,d=type==="zone"?Math.min(200,S.room.d):type==="circle"?100:type==="door"?90:type==="window"?15:type==="void"?150:60;
  const vz=view()&&S.items.find(i=>i.id===viewId),R=vz&&vz.w>=w&&vz.d>=d?{x:vz.x-vz.w/2,y:vz.y-vz.d/2,w:vz.w,d:vz.d}:{x:0,y:0,w:S.room.w,d:S.room.d};// 크게 보는 중이면 보이는 구역 안에 놓기
  const it={id:uid(),type,name:name||"",w,d,h:type==="zone"?0:"",x:snap(clamp(R.x+R.w/2,w/2,S.room.w-w/2)),y:snap(clamp(R.y+R.d/2,d/2,S.room.d-d/2))};
  if(type==="void"){it.x=S.room.w-w/2;it.y=d/2;it.h="";}else if(type==="door"){it.rot=0;it.y=S.room.d-d/2;it.x=snap(clamp(S.room.w*.78,w/2,S.room.w-w/2));}else if(type==="window"){it.y=S.room.d-d/2;it.x=snap(clamp(S.room.w*.3,w/2,S.room.w-w/2));}
  else if(type!=="zone"){const others=S.items.filter(i=>i.type!=="zone"),free=(x,y)=>others.every(o=>Math.abs(x-o.x)>=(w+o.w)/2+10||Math.abs(y-o.y)>=(d+o.d)/2+10);
    outer:for(let y=Math.max(d/2,R.y+d/2+10);y<=Math.min(S.room.d,R.y+R.d)-d/2;y+=20)for(let x=Math.max(w/2,R.x+w/2+10);x<=Math.min(S.room.w,R.x+R.w)-w/2;x+=20)if(free(x,y)){it.x=snap(x);it.y=snap(y);break outer;}}
  if(type==="zone"||type==="void")S.items.unshift(it);else S.items.push(it);sel=it.id;render();}
let lock=store.get("ic_plan_lock",true)!==false;const STRUCT={zone:1,void:1,door:1,window:1};
function lockUI(){const b=$("plLock");b.setAttribute("aria-pressed",lock);b.textContent=`벽·구역 고정 ${lock?"켬":"끔"}`;b.classList.toggle("on",lock);$("plLockTip").hidden=!lock;}
$("plView").addEventListener("change",()=>{viewId=$("plView").value;render();});
$("plLock").onclick=()=>{lock=!lock;store.set("ic_plan_lock",lock);lockUI();};lockUI();
function hit(px,py){const x=(px-ox)/scale,y=(py-oy)/scale;const order=[...S.items].reverse().filter(i=>!lock||!STRUCT[i.type]||i.id===sel);
  return order.find(i=>i.type!=="zone"&&Math.abs(x-i.x)<=i.w/2&&Math.abs(y-i.y)<=i.d/2)||order.find(i=>i.type==="zone"&&Math.abs(x-i.x)<=i.w/2&&Math.abs(y-i.y)<=i.d/2)||null;}
const pt=e=>{const b=cv.getBoundingClientRect();return[e.clientX-b.left,e.clientY-b.top];};
cv.addEventListener("pointerdown",e=>{const[px,py]=pt(e);const c=cur();
  if(c){const hx=ox+(c.x+c.w/2)*scale,hy=oy+(c.y+c.d/2)*scale,R=e.pointerType==="touch"?22:12;
    if(Math.abs(px-hx)<=R&&Math.abs(py-hy)<=R){{const f=fut;push();fut=f;}drag={id:c.id,rs:true,L:c.x-c.w/2,T:c.y-c.d/2,moved:false};cv.setPointerCapture(e.pointerId);e.preventDefault();return;}}
  const h=hit(px,py);sel=h?h.id:null;
  if(h){{const f=fut;push();fut=f;}drag={id:h.id,dx:(px-ox)/scale-h.x,dy:(py-oy)/scale-h.y,moved:false};cv.setPointerCapture(e.pointerId);e.preventDefault();}render();});
cv.addEventListener("pointermove",e=>{if(!drag)return;const it=S.items.find(i=>i.id===drag.id);if(!it)return;const[px,py]=pt(e);
  if(drag.rs){const w=clamp(snap((px-ox)/scale-drag.L),10,S.room.w-drag.L),d=clamp(snap((py-oy)/scale-drag.T),10,S.room.d-drag.T);it.w=w;it.d=d;it.x=drag.L+w/2;it.y=drag.T+d/2;drag.moved=true;draw();return;}
  it.x=snap(clamp((px-ox)/scale-drag.dx,it.w/2,S.room.w-it.w/2));it.y=snap(clamp((py-oy)/scale-drag.dy,it.d/2,S.room.d-it.d/2));drag.moved=true;draw();});
cv.addEventListener("pointermove",e=>{if(drag)return;const c=cur();if(!c){cv.style.cursor="";return;}const[px,py]=pt(e),hx=ox+(c.x+c.w/2)*scale,hy=oy+(c.y+c.d/2)*scale;cv.style.cursor=Math.abs(px-hx)<=12&&Math.abs(py-hy)<=12?"nwse-resize":"";});
const end=()=>{if(drag){if(!drag.moved)hist.pop();else fut=[];drag=null;render();}};
cv.addEventListener("pointerup",end);cv.addEventListener("pointercancel",end);
// 키보드: 선택한 것 화살표로 5cm씩 이동, Delete로 삭제
cv.addEventListener("keydown",e=>{const s=cur();if(!s)return;const m={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];
  if(m){e.preventDefault();nudge(m[0],m[1],true,e.shiftKey?1:SNAP);}
  if(e.key==="Delete"||e.key==="Backspace"){e.preventDefault();$("plDel").click();}});
let fine=false;$("plStep").onclick=()=>{fine=!fine;$("plStep").setAttribute("aria-pressed",fine);$("plStep").classList.toggle("on",fine);$("plStepTxt").textContent=`${fine?1:5}cm씩 옮기기`;};
function nudge(nx,ny,rec=true,st){const s=cur();if(!s)return;st=st||(fine?1:SNAP);const x=clamp(s.x+nx*st,s.w/2,S.room.w-s.w/2),y=clamp(s.y+ny*st,s.d/2,S.room.d-s.d/2);if(x===s.x&&y===s.y)return;if(rec)push();s.x=x;s.y=y;if(rec)render();else{draw();save();}}
// 누르고 있으면 계속 이동(한 번 누름 = 되돌리기 한 번), 키보드 Enter·Space는 click으로 한 칸
let nudgeT=null;const nudgeStop=()=>{if(nudgeT){clearTimeout(nudgeT);clearInterval(nudgeT);nudgeT=null;render();}};
document.querySelectorAll("#plNudge [data-nx]").forEach(b=>{const nx=+b.dataset.nx,ny=+b.dataset.ny;
  b.addEventListener("click",e=>{if(e.detail===0)nudge(nx,ny);});
  b.addEventListener("pointerdown",e=>{e.preventDefault();nudgeStop();nudge(nx,ny);nudgeT=setTimeout(()=>{nudgeT=setInterval(()=>nudge(nx,ny,false),70);},400);});
  ["pointerup","pointerleave","pointercancel"].forEach(t=>b.addEventListener(t,nudgeStop));b.addEventListener("contextmenu",e=>e.preventDefault());});
function num(v,min,max){v=Math.round(+v);return isFinite(v)&&v>0?clamp(v,min,max):null;}
function fit(it){it.w=Math.min(it.w,S.room.w);it.d=Math.min(it.d,S.room.d);it.x=clamp(it.x,it.w/2,S.room.w-it.w/2);it.y=clamp(it.y,it.d/2,S.room.d-it.d/2);}
let editing=false;const beginEdit=()=>{if(!editing){push();editing=true;}};
["plName","plW","plD","plH"].forEach(k=>{$(k).addEventListener("focus",()=>editing=false);$(k).addEventListener("input",()=>{const s=cur();if(!s)return;beginEdit();
  if(k==="plName")s.name=$(k).value.slice(0,24);else{if(/\./.test($(k).value)&&+$(k).value<30)return;const v=num($(k).value,1,5000);if(k==="plH"){s.h=$(k).value===""?"":(v||s.h);}else if(v){s[k==="plW"?"w":"d"]=v;fit(s);}}
  draw();save();$("plList").querySelector(`[data-id="${s.id}"]`)&&panel();});});
["plW","plD","plH"].forEach(k=>$(k).addEventListener("change",()=>{const s=cur(),r=$(k).value;if(!s||!/\./.test(r)||!(+r>0&&+r<30))return;push();const v=Math.round(+r*100);if(k==="plH")s.h=v;else{s[k==="plW"?"w":"d"]=v;fit(s);}render();}));
$("plShape").addEventListener("change",()=>{const s=cur();if(!s)return;push();s.type=$("plShape").value;if(s.type==="zone")s.h=0;if(s.type==="door"&&s.rot==null)s.rot=0;render();});
["plRW","plRD"].forEach(k=>$(k).addEventListener("change",()=>{let r=+$(k).value;if(r>0&&r<30)r=Math.round(r*100);const v=num(r,50,10000);if(!v){panel();return;}push();S.room[k==="plRW"?"w":"d"]=v;S.items.forEach(fit);render();}));
document.querySelectorAll("input[name=plPen]").forEach(i=>i.addEventListener("change",()=>{S.pen=i.value;render();}));
$("plAddR").onclick=()=>add("rect");$("plAddC").onclick=()=>add("circle");$("plAddZ").onclick=()=>add("zone");$("plAddDoor").onclick=()=>add("door","");$("plAddWin").onclick=()=>add("window","");$("plAddVoid").onclick=()=>add("void","");
$("plRot").onclick=()=>{const s=cur();if(!s)return;push();if(s.type==="door")s.rot=((s.rot||0)+1)%8;else{[s.w,s.d]=[s.d,s.w];fit(s);}render();};
$("plSnap").onclick=()=>{const s=cur();if(!s||s.type==="zone")return;const obs=S.items.filter(o=>o!==s&&o.type!=="zone"&&o.type!=="window"&&o.type!=="door");
  const sl=s.x-s.w/2,sr=s.x+s.w/2,st=s.y-s.d/2,sb=s.y+s.d/2,ovY=o=>o.y-o.d/2<sb&&o.y+o.d/2>st,ovX=o=>o.x-o.w/2<sr&&o.x+o.w/2>sl;
  const c=[["x",-Math.min(sl,...obs.filter(o=>ovY(o)&&o.x+o.w/2<=sl).map(o=>sl-(o.x+o.w/2)))],["x",Math.min(S.room.w-sr,...obs.filter(o=>ovY(o)&&o.x-o.w/2>=sr).map(o=>(o.x-o.w/2)-sr))],
    ["y",-Math.min(st,...obs.filter(o=>ovX(o)&&o.y+o.d/2<=st).map(o=>st-(o.y+o.d/2)))],["y",Math.min(S.room.d-sb,...obs.filter(o=>ovX(o)&&o.y-o.d/2>=sb).map(o=>(o.y-o.d/2)-sb))]].filter(m=>Math.abs(m[1])>0.5);
  if(!c.length)return;c.sort((a,b)=>Math.abs(a[1])-Math.abs(b[1]));push();s[c[0][0]]+=c[0][1];fit(s);render();};
$("plDup").onclick=()=>{const s=cur();if(!s)return;push();const c={...s,id:uid()};c.x=clamp(s.x+20,c.w/2,S.room.w-c.w/2);c.y=clamp(s.y+20,c.d/2,S.room.d-c.d/2);S.items.push(c);sel=c.id;render();};
$("plDel").onclick=()=>{const s=cur();if(!s)return;push();S.items=S.items.filter(i=>i.id!==s.id);sel=null;render();};
$("plTurn").onclick=()=>{push();const D=S.room.d;S.items.forEach(i=>{const x=i.x;i.x=D-i.y;i.y=x;[i.w,i.d]=[i.d,i.w];if(i.type==="door"){const r=i.rot||0;i.rot=((r%4)+1)%4+(r>=4?4:0);}});S.room={w:S.room.d,d:S.room.w};render();};
$("plFlip").onclick=()=>{if(!S.items.length)return;push();S.items.forEach(i=>{i.x=S.room.w-i.x;if(i.type==="door"){const r=i.rot||0,b={0:0,1:3,2:2,3:1}[r%4];i.rot=b+(r>=4?0:4);}});render();};
$("plUndo").onclick=()=>{if(!hist.length)return;fut.push(JSON.stringify(S));S=JSON.parse(hist.pop());if(!cur())sel=null;render();};
$("plRedo").onclick=()=>{if(!fut.length)return;hist.push(JSON.stringify(S));S=JSON.parse(fut.pop());if(!cur())sel=null;render();};
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&sel&&!/INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName)){sel=null;render();}});
document.addEventListener("keydown",e=>{if(!(e.ctrlKey||e.metaKey)||e.key.toLowerCase()!=="z"||/INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName))return;e.preventDefault();(e.shiftKey?$("plRedo"):$("plUndo")).click();});
$("plClear").onclick=()=>{if(!clearArm){clearArm=true;$("plClear").textContent="한 번 더 누르면 모두 지워요";setTimeout(()=>{clearArm=false;$("plClear").textContent="새 도면";},3000);return;}
  clearArm=false;$("plClear").textContent="새 도면";push();S.items=[];sel=null;render();};
let tplArm=null;
document.querySelectorAll("#plTpl .chip").forEach(b=>b.addEventListener("click",()=>{const t=TPL[b.dataset.t];if(!t)return;const msg=$("plTplMsg");
  if(S.items.length&&tplArm!==b.dataset.t){tplArm=b.dataset.t;msg.textContent=`지금 그린 도면이 "${b.textContent}" 예시로 바뀌어요. 한 번 더 누르면 불러옵니다. (되돌리기로 돌아올 수 있어요)`;setTimeout(()=>{if(tplArm===b.dataset.t){tplArm=null;msg.textContent="";}},4000);return;}
  tplArm=null;push();S.room={...t.room};S.items=t.items.map(i=>({...i,id:uid()}));sel=null;
  msg.textContent=`"${b.textContent}" 예시를 불러왔어요 (전체 ${t.room.w}×${t.room.d} cm, 위쪽이 현관, 아래쪽이 거실 창). 흔한 구조를 단순화한 예시라 우리 집 치수로 고쳐 쓰세요. 방 배치가 반대면 아래 "좌우 뒤집기"를 누르세요.${t.items.some(i=>i.type==="zone")&&innerWidth<600?" 화면이 작으면 도면 위 \"크게 보기\"에서 방 하나를 골라 크게 고칠 수 있어요.":""}`;render();}));
// 보관함: 여러 도면을 이름 붙여 이 브라우저에 보관 (최대 20개)
let saved=store.get("ic_plans",[]);if(!Array.isArray(saved))saved=[];let loadArm=null;
const esc=t=>String(t).replace(/[<&"]/g,c=>({"<":"&lt;","&":"&amp;",'"':"&quot;"})[c]);
function savedUI(){$("plSaved").innerHTML=saved.length?saved.map((p,i)=>`<span class="chip" style="display:inline-flex;gap:6px;align-items:center"><button type="button" data-load="${i}" style="all:unset;cursor:pointer">${esc(p.name)} <small>${p.plan.room.w}×${p.plan.room.d}</small></button><button type="button" data-rm="${i}" aria-label="${esc(p.name)} 지우기" style="all:unset;cursor:pointer;color:var(--muted)">×</button></span>`).join(""):'<span class="muted">보관한 도면이 없어요.</span>';}
$("plSave").onclick=()=>{const n=($("plSaveName").value.trim()||`도면 ${saved.length+1}`).slice(0,20);const i=saved.findIndex(p=>p.name===n);const rec={name:n,plan:JSON.parse(JSON.stringify(S))};
  if(i>=0)saved[i]=rec;else{if(saved.length>=20){$("plSavedMsg").textContent="20개까지 보관할 수 있어요. 안 쓰는 도면을 ×로 지워 주세요.";return;}saved.push(rec);}
  store.set("ic_plans",saved);$("plSaveName").value="";$("plSavedMsg").textContent=`"${n}" ${i>=0?"덮어써서 ":""}보관했어요.`;savedUI();};
$("plSaveName").addEventListener("keydown",e=>{if(e.key==="Enter"&&!e.isComposing){e.preventDefault();$("plSave").click();}});
$("plSaved").addEventListener("click",e=>{const l=e.target.closest("[data-load]"),r=e.target.closest("[data-rm]");const m=$("plSavedMsg");
  if(r){const i=+r.dataset.rm;if(loadArm!=="rm"+i){loadArm="rm"+i;m.textContent=`"${saved[i].name}"을(를) 지울까요? ×를 한 번 더 누르면 지워요.`;return;}loadArm=null;const n=saved[i].name;saved.splice(i,1);store.set("ic_plans",saved);m.textContent=`"${n}"을(를) 지웠어요.`;savedUI();return;}
  if(l){const i=+l.dataset.load;if(S.items.length&&loadArm!=="ld"+i){loadArm="ld"+i;m.textContent=`지금 도면이 "${saved[i].name}"(으)로 바뀌어요. 한 번 더 누르면 불러옵니다. (되돌리기 가능)`;return;}
    loadArm=null;push();S=JSON.parse(JSON.stringify(saved[i].plan));sel=null;$("plSaveName").value=saved[i].name;m.textContent=`"${saved[i].name}"을(를) 불러왔어요.`;render();}});
savedUI();
// 공유 링크: 도면을 주소(#p=…)에 담음. 서버로 보내지 않음
const enc=o=>btoa(unescape(encodeURIComponent(JSON.stringify({r:[o.room.w,o.room.d],p:o.pen==="pen"?1:0,i:o.items.map(i=>[i.type[0],i.name,i.w,i.d,i.h||0,i.x,i.y,i.rot||0])}))));
const T={r:"rect",c:"circle",z:"zone",d:"door",w:"window",v:"void"};
function dec(t){const o=JSON.parse(decodeURIComponent(escape(atob(t))));if(!o||!Array.isArray(o.r)||!Array.isArray(o.i))throw 0;
  return{room:{w:clamp(+o.r[0]||600,50,10000),d:clamp(+o.r[1]||450,50,10000)},pen:o.p?"pen":"pencil",items:o.i.slice(0,300).map(a=>({id:uid(),type:T[a[0]]||"rect",name:String(a[1]||"").slice(0,24),w:+a[2]||10,d:+a[3]||10,h:+a[4]||"",x:+a[5]||0,y:+a[6]||0,rot:(+a[7]||0)%8}))};}
$("plShare").onclick=()=>{const u=location.origin+location.pathname+"#p="+enc(S);const m=$("plSavedMsg");
  const show=()=>{$("plShareUrl").hidden=false;$("plShareUrl").value=u;$("plShareUrl").select();m.textContent="아래 링크를 복사해 보내 주세요.";};
  if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(u).then(()=>{m.textContent="공유 링크를 복사했어요. 받은 사람이 열면 이 도면이 그대로 보여요.";},show);else show();};
function fromHash(){if(/^#t=\w+$/.test(location.hash)){const t=location.hash.slice(3),b=document.querySelector(`#plTpl .chip[data-t="${t}"]`);history.replaceState(null,"",location.pathname);if(b&&TPL[t]){if(S.items.length)b.click();b.click();$("plTpl").scrollIntoView({block:"start"});}}
if(/^#p=/.test(location.hash)){try{const o=dec(location.hash.slice(3));push();S=o;sel=null;$("plSavedMsg").textContent="공유받은 도면을 열었어요. 내 도면은 되돌리기로 돌아갈 수 있어요.";history.replaceState(null,"",location.pathname);}catch(e){$("plSavedMsg").textContent="공유 링크를 읽지 못했어요. 링크가 잘렸는지 확인해 주세요.";}}}
fromHash();window.addEventListener("hashchange",()=>{fromHash();render();});
$("plClash").addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();$("plClash").click();}});
$("plClash").addEventListener("click",()=>{const c=clashes().items;if(!c.length)return;const i=c.findIndex(x=>x.id===sel);sel=c[(i+1)%c.length].id;render();cv.focus();});
$("plList").addEventListener("click",e=>{const b=e.target.closest("[data-id]");if(!b)return;sel=b.dataset.id;
  // 크게 보기 중 화면 밖의 것을 고르면: 구역이면 그 구역으로, 아니면 전체 도면으로
  const v=view(),it=cur();if(v&&it&&(it.x+it.w/2<=v.x||it.x-it.w/2>=v.x+v.w||it.y+it.d/2<=v.y||it.y-it.d/2>=v.y+v.d))viewId=it.type==="zone"?it.id:"";
  render();cv.focus();});
document.querySelectorAll("#plNames .chip").forEach(b=>b.addEventListener("click",()=>{const s=cur();const n=b.textContent.trim();
  const bw=+b.dataset.w,bd=+b.dataset.d;
  if(s&&(s.type==="rect"||s.type==="circle")&&!s.name){push();s.name=n;if(bw){s.w=bw;s.d=bd;fit(s);}render();}else{add(b.dataset.z?"zone":"rect",n);if(bw){const t=cur();t.w=bw;t.d=bd;fit(t);render();}}}));
$("plPng").onclick=()=>{const keep=sel;sel=null;draw(true);cv.toBlob(bl=>{sel=keep;draw();if(!bl)return;const u=URL.createObjectURL(bl),a=document.createElement("a");a.download="plan.png";a.href=u;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),4000);},"image/png");};
// A4 인쇄: 내보내기용으로 다시 그린 도면을 이미지로 넣고 인쇄 (가로가 길면 가로 방향 권장)
$("plCopyList").onclick=()=>{const fur=S.items.filter(i=>i.type==="rect"||i.type==="circle"),m=$("plSavedMsg");
  const t=[`배치도 ${S.room.w}×${S.room.d} cm · 바닥 ${areaTxt()}`,...fur.map((i,n)=>`${n+1}. ${i.name||(i.type==="circle"?"원":"사각형")} ${i.w}×${i.d}${i.h?" 높이 "+i.h:""} cm`)].join("\n");
  if(!fur.length){m.textContent="아직 놓은 가구가 없어요.";return;}
  if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t).then(()=>{m.textContent=`가구 ${fur.length}개 목록을 복사했어요. 메모나 카톡에 붙여 넣으세요.`;},()=>{$("plShareUrl").hidden=false;$("plShareUrl").value=t;m.textContent="아래 글을 복사해 쓰세요.";});else{$("plShareUrl").hidden=false;$("plShareUrl").value=t;m.textContent="아래 글을 복사해 쓰세요.";}};
$("plPrint").onclick=()=>{const keep=sel;sel=null;draw(true);const url=cv.toDataURL("image/png");sel=keep;draw();
  const fur=S.items.filter(i=>i.type==="rect"||i.type==="circle"),esc=t=>String(t).replace(/[<&>"]/g,c=>({"<":"&lt;","&":"&amp;",">":"&gt;",'"':"&quot;"})[c]);
  $("plPrintList").innerHTML=`<p>바닥 면적 ${areaTxt()} · 단위 cm · 참고용 배치</p>`+(fur.length?`<table><thead><tr><th>#</th><th>이름</th><th>가로×세로</th><th>높이</th></tr></thead><tbody>${fur.map((i,n)=>`<tr><td>${n+1}</td><td>${esc(i.name||(i.type==="circle"?"원":"사각형"))}</td><td>${i.w}×${i.d}</td><td>${i.h||"-"}</td></tr>`).join("")}</tbody></table>`:"");
  const img=$("plPrintImg");img.onload=()=>{setTimeout(()=>window.print(),50);};img.src=url;};
let lastW=0;(window.ResizeObserver?new ResizeObserver(()=>{if(wrap.clientWidth&&wrap.clientWidth!==lastW){lastW=wrap.clientWidth;draw();}}).observe(wrap):addEventListener("resize",()=>draw()));
(document.fonts&&document.fonts.load?document.fonts.load('16px Gaegu').catch(()=>{}):Promise.resolve()).then(()=>draw());
if(document.fonts&&document.fonts.addEventListener)document.fonts.addEventListener('loadingdone',()=>draw());
render();
})();}
