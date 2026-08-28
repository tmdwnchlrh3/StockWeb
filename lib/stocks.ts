export type Market='KOSPI'|'KOSDAQ';
export type Period='초단기'|'단기'|'중기'|'장기';
export type Stock={code:string;name:string;market:Market;sector:string;price:number;change:number;score:number;reason:string;risk:string;bear:number;base:number;bull:number;badge:string;business:string;catalysts:string[];risks:string[]};

export const stocks:Stock[]=[
 {code:'000660',name:'SK하이닉스',market:'KOSPI',sector:'반도체',price:194800,change:4.8,score:88,reason:'AI 서버용 고대역폭 메모리 수요와 실적 개선 가능성',risk:'메모리 업황 둔화 또는 HBM 공급 경쟁 심화',bear:165000,base:215000,bull:248000,badge:'★★ 강화',business:'DRAM·NAND 및 HBM 중심 메모리 반도체',catalysts:['HBM 공급 확대','메모리 가격 상승','외국인 수급'],risks:['업황 피크아웃','CAPEX 확대','고객 집중']},
 {code:'005930',name:'삼성전자',market:'KOSPI',sector:'반도체',price:74600,change:2.4,score:82,reason:'메모리 가격 회복과 외국인 수급 개선 가능성',risk:'HBM 경쟁력 회복 지연과 파운드리 손실 확대',bear:65000,base:82000,bull:94000,badge:'★ 중요',business:'메모리·파운드리·모바일·가전',catalysts:['HBM 인증','메모리 회복','주주환원'],risks:['파운드리 적자','HBM 경쟁','환율 변동']},
 {code:'005380',name:'현대차',market:'KOSPI',sector:'자동차',price:252000,change:3.1,score:84,reason:'견조한 제품 믹스와 주주환원 확대 기대',risk:'관세 부담·원화 강세·글로벌 자동차 수요 둔화',bear:218000,base:278000,bull:310000,badge:'UP',business:'내연기관·하이브리드·전기차 및 모빌리티',catalysts:['하이브리드 판매','주주환원','미국 생산'],risks:['관세','수요 둔화','환율']},
 {code:'207940',name:'삼성바이오로직스',market:'KOSPI',sector:'바이오',price:948000,change:1.7,score:79,reason:'수주잔고 증가와 생산능력 확대',risk:'신규 공장 가동 지연 또는 수주 성장 둔화',bear:830000,base:1030000,bull:1150000,badge:'NEW',business:'바이오의약품 위탁개발·생산',catalysts:['대형 수주','5공장 가동','고객 확대'],risks:['가동 지연','환율','수주 변동']},
 {code:'373220',name:'LG에너지솔루션',market:'KOSPI',sector:'2차전지',price:338500,change:-2.1,score:61,reason:'북미 생산 기반과 장기 배터리 수요 성장',risk:'전기차 수요 둔화와 공장 가동률 하락',bear:285000,base:370000,bull:425000,badge:'DOWN',business:'전기차·ESS용 이차전지',catalysts:['북미 생산','ESS 성장','신규 수주'],risks:['가동률','판가 하락','CAPEX 부담']},
 {code:'035420',name:'NAVER',market:'KOSPI',sector:'인터넷',price:176400,change:-1.3,score:68,reason:'광고·커머스 회복과 AI 서비스 확장',risk:'AI 투자비 증가와 핵심 사업 성장 둔화',bear:150000,base:198000,bull:225000,badge:'NEW',business:'검색·광고·커머스·핀테크·콘텐츠',catalysts:['광고 회복','AI 서비스','커머스 수익화'],risks:['투자비 증가','규제','경쟁']},
 {code:'068270',name:'셀트리온',market:'KOSPI',sector:'바이오',price:188200,change:.4,score:73,reason:'바이오시밀러 신제품 매출 확대 가능성',risk:'합병 후 수익성 개선 지연',bear:162000,base:205000,bull:232000,badge:'NEW',business:'바이오시밀러 개발·생산·판매',catalysts:['신제품 출시','미국 점유율','원가 개선'],risks:['가격 경쟁','재고','허가 일정']},
 {code:'247540',name:'에코프로비엠',market:'KOSDAQ',sector:'2차전지',price:178600,change:-3.7,score:54,reason:'중장기 양극재 시장 성장과 고객 다변화',risk:'단기 실적 부진·높은 변동성·증설 부담',bear:142000,base:190000,bull:224000,badge:'DOWN',business:'하이니켈 양극재 제조',catalysts:['고객 다변화','가동률 회복','신규 수주'],risks:['EV 둔화','메탈 가격','증설 부담']},
 {code:'028300',name:'HLB',market:'KOSDAQ',sector:'바이오',price:78600,change:1.1,score:66,reason:'신약 개발 진척에 따른 기업가치 변화 가능성',risk:'임상·허가 불확실성과 높은 가격 변동성',bear:62000,base:86000,bull:101000,badge:'NEW',business:'항암 신약 개발 및 헬스케어',catalysts:['허가 진행','임상 결과','파트너십'],risks:['허가 불확실성','자금 조달','변동성']},
 {code:'196170',name:'알테오젠',market:'KOSDAQ',sector:'바이오',price:312000,change:2.2,score:83,reason:'피하주사 제형 플랫폼의 기술이전 가치',risk:'임상·상업화 일정과 단일 플랫폼 의존',bear:255000,base:345000,bull:390000,badge:'★ 중요',business:'바이오의약품 피하주사 제형 플랫폼',catalysts:['마일스톤','추가 기술이전','상업화'],risks:['임상 일정','파트너 의존','고평가']},
 {code:'086520',name:'에코프로',market:'KOSDAQ',sector:'2차전지',price:94500,change:-1.8,score:58,reason:'배터리 소재 지주사로 업황 회복 시 레버리지',risk:'자회사 실적 부진과 높은 밸류 변동성',bear:76000,base:103000,bull:121000,badge:'관망',business:'이차전지 소재 계열 지주회사',catalysts:['업황 회복','자회사 개선','메탈 안정'],risks:['지주사 할인','업황','변동성']},
 {code:'277810',name:'레인보우로보틱스',market:'KOSDAQ',sector:'로봇',price:184000,change:3.4,score:76,reason:'협동로봇과 휴머노이드 성장 기대',risk:'실적 대비 높은 기대와 상용화 지연',bear:145000,base:205000,bull:238000,badge:'UP',business:'협동로봇·이족보행 로봇',catalysts:['대기업 협업','수주 확대','휴머노이드'],risks:['고평가','상용화 지연','낮은 이익']},
 {code:'141080',name:'리가켐바이오',market:'KOSDAQ',sector:'바이오',price:98500,change:1.5,score:78,reason:'ADC 플랫폼 기술이전과 파이프라인 가치',risk:'임상 실패와 마일스톤 변동성',bear:79000,base:110000,bull:128000,badge:'NEW',business:'항체약물접합체(ADC) 플랫폼',catalysts:['기술이전','임상 진전','마일스톤'],risks:['임상 실패','파트너 의존','현금흐름']},
 {code:'263750',name:'펄어비스',market:'KOSDAQ',sector:'게임',price:43800,change:.7,score:64,reason:'신작 출시에 따른 실적 전환 가능성',risk:'출시 지연과 흥행 불확실성',bear:35000,base:49000,bull:58000,badge:'관망',business:'PC·콘솔·모바일 게임 개발',catalysts:['신작 출시','글로벌 판매','기존 IP'],risks:['출시 지연','흥행 실패','비용 증가']},
 {code:'035900',name:'JYP Ent.',market:'KOSDAQ',sector:'엔터',price:76200,change:1.9,score:75,reason:'글로벌 아티스트 포트폴리오와 공연 성장',risk:'아티스트 활동 공백과 신인 투자비',bear:64000,base:85000,bull:96000,badge:'UP',business:'음반·공연·매니지먼트',catalysts:['글로벌 투어','신인 성장','팬덤 확대'],risks:['활동 공백','흥행 변동','환율']},
 {code:'214150',name:'클래시스',market:'KOSDAQ',sector:'의료기기',price:58200,change:2.6,score:81,reason:'미용 의료기기 해외 침투율과 소모품 매출 성장',risk:'경쟁 심화와 밸류에이션 부담',bear:49000,base:64000,bull:72000,badge:'★★ 강화',business:'피부미용 의료기기·소모품',catalysts:['해외 진출','소모품 성장','신제품'],risks:['경쟁','규제','고평가']},
];

export const periodMarketCodes:Record<Period,Record<Market,string[]>>={
 초단기:{KOSPI:['000660','005380','005930','207940','068270'],KOSDAQ:['277810','214150','196170','035900','141080']},
 단기:{KOSPI:['000660','005380','207940','005930','068270'],KOSDAQ:['196170','214150','141080','277810','035900']},
 중기:{KOSPI:['005380','207940','000660','035420','005930'],KOSDAQ:['141080','196170','214150','035900','263750']},
 장기:{KOSPI:['207940','005930','005380','000660','373220'],KOSDAQ:['196170','141080','214150','277810','247540']},
};
export const stockByCode=(code:string)=>stocks.find(x=>x.code===code);
