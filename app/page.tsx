'use client';

import { useEffect, useMemo, useState } from 'react';

type Market = 'KOSPI' | 'KOSDAQ';
type Period = '초단기' | '단기' | '중기' | '장기';
type Stock = {
  code:string; name:string; market:Market; sector:string; price:number; change:number; score:number;
  reason:string; risk:string; bear:number; base:number; bull:number; badge:string;
};
type Quote = { code:string; price:number; changeRate:number; volume:number; tradingValue:number; marketCap:number; per:number; pbr:number; source:string; environment:string };

const stocks: Stock[] = [
  {code:'000660',name:'SK하이닉스',market:'KOSPI',sector:'반도체',price:194800,change:4.8,score:88,reason:'AI 서버용 고대역폭 메모리 수요와 실적 개선 가능성',risk:'메모리 업황 둔화 또는 HBM 공급 경쟁 심화',bear:165000,base:215000,bull:248000,badge:'★★ 강화'},
  {code:'005930',name:'삼성전자',market:'KOSPI',sector:'반도체',price:74600,change:2.4,score:82,reason:'메모리 가격 회복과 외국인 수급 개선 가능성',risk:'HBM 경쟁력 회복 지연과 파운드리 손실 확대',bear:65000,base:82000,bull:94000,badge:'★ 중요'},
  {code:'005380',name:'현대차',market:'KOSPI',sector:'자동차',price:252000,change:3.1,score:84,reason:'견조한 제품 믹스와 주주환원 확대 기대',risk:'관세 부담·원화 강세·글로벌 자동차 수요 둔화',bear:218000,base:278000,bull:310000,badge:'UP'},
  {code:'207940',name:'삼성바이오로직스',market:'KOSPI',sector:'바이오',price:948000,change:1.7,score:79,reason:'수주잔고 증가와 생산능력 확대',risk:'신규 공장 가동 지연 또는 수주 성장 둔화',bear:830000,base:1030000,bull:1150000,badge:'NEW'},
  {code:'373220',name:'LG에너지솔루션',market:'KOSPI',sector:'2차전지',price:338500,change:-2.1,score:61,reason:'북미 생산 기반과 장기 배터리 수요 성장',risk:'전기차 수요 둔화와 공장 가동률 하락',bear:285000,base:370000,bull:425000,badge:'DOWN'},
  {code:'035420',name:'NAVER',market:'KOSPI',sector:'인터넷',price:176400,change:-1.3,score:68,reason:'광고·커머스 회복과 AI 서비스 확장',risk:'AI 투자비 증가와 핵심 사업 성장 둔화',bear:150000,base:198000,bull:225000,badge:'NEW'},
  {code:'068270',name:'셀트리온',market:'KOSPI',sector:'바이오',price:188200,change:.4,score:73,reason:'바이오시밀러 신제품 매출 확대 가능성',risk:'합병 후 수익성 개선 지연',bear:162000,base:205000,bull:232000,badge:'NEW'},
  {code:'247540',name:'에코프로비엠',market:'KOSDAQ',sector:'2차전지',price:178600,change:-3.7,score:54,reason:'중장기 양극재 시장 성장과 고객 다변화',risk:'단기 실적 부진·높은 변동성·증설 부담',bear:142000,base:190000,bull:224000,badge:'DOWN'},
  {code:'028300',name:'HLB',market:'KOSDAQ',sector:'바이오',price:78600,change:1.1,score:66,reason:'신약 개발 진척에 따른 기업가치 변화 가능성',risk:'임상·허가 불확실성과 높은 가격 변동성',bear:62000,base:86000,bull:101000,badge:'NEW'},
  {code:'293490',name:'카카오게임즈',market:'KOSDAQ',sector:'게임',price:21450,change:-.8,score:57,reason:'신작 출시 일정에 따른 실적 반등 가능성',risk:'신작 성과 부진과 기존작 매출 감소',bear:18000,base:24000,bull:28500,badge:'관망'},
];

const periodCodes: Record<Period,string[]> = {
  초단기:['000660','247540','005380','005930','028300'],
  단기:['000660','005380','005930','207940','068270'],
  중기:['005380','207940','000660','068270','035420'],
  장기:['207940','005930','005380','000660','373220'],
};

const won=(value:number)=>value.toLocaleString('ko-KR');

export default function Home(){
  const [market,setMarket]=useState<Market>('KOSPI');
  const [period,setPeriod]=useState<Period>('단기');
  const [selectedCode,setSelectedCode]=useState('000660');
  const [query,setQuery]=useState('');
  const [detailOpen,setDetailOpen]=useState(false);
  const [watchlist,setWatchlist]=useState<string[]>([]);
  const [quotes,setQuotes]=useState<Record<string,Quote>>({});
  const [quoteStatus,setQuoteStatus]=useState<'loading'|'live'|'error'>('loading');
  const [quoteMessage,setQuoteMessage]=useState('한국투자증권 시세 연결 중');
  const [dataTimestamp,setDataTimestamp]=useState('');
  useEffect(()=>{
    let active=true;
    const load=async()=>{
      try{
        const response=await fetch(`/api/quotes?codes=${stocks.map(x=>x.code).join(',')}`,{cache:'no-store'});
        const data=await response.json() as {quotes?:Quote[];dataTimestamp?:string;error?:string;failures?:unknown[]};
        if(!response.ok||!data.quotes?.length) throw new Error(data.error||'현재가 응답 없음');
        if(active){setQuotes(Object.fromEntries(data.quotes.map(x=>[x.code,x])));setDataTimestamp(data.dataTimestamp||'');setQuoteStatus('live');setQuoteMessage(data.failures?.length?'일부 종목 조회 지연':'KIS REST 시세 연결됨')}
      }catch(error){if(active){setQuoteStatus('error');setQuoteMessage(error instanceof Error?error.message:'현재가 연결 실패')}}
    };
    load(); const timer=setInterval(load,15000);
    return()=>{active=false;clearInterval(timer)};
  },[]);
  const liveStocks=useMemo(()=>stocks.map(x=>quotes[x.code]?{...x,price:quotes[x.code].price,change:quotes[x.code].changeRate}:x),[quotes]);
  const selected=liveStocks.find(x=>x.code===selectedCode) ?? liveStocks[0];
  const selectedQuote=quotes[selected.code];
  const marketStocks=useMemo(()=>liveStocks.filter(x=>x.market===market && (`${x.name} ${x.code} ${x.sector}`).toLowerCase().includes(query.trim().toLowerCase())),[market,query,liveStocks]);
  const ranking=periodCodes[period].map(code=>liveStocks.find(x=>x.code===code)).filter((x):x is Stock=>Boolean(x));
  const selectStock=(stock:Stock)=>{setSelectedCode(stock.code);setDetailOpen(false)};
  const toggleWatch=()=>setWatchlist(list=>list.includes(selected.code)?list.filter(x=>x!==selected.code):[...list,selected.code]);

  return <main>
    <header>
      <a className="brand" href="#dashboard"><i>M</i><span><b>마켓레이더</b><small>KOREA MARKET INTELLIGENCE</small></span></a>
      <nav><a href="#dashboard">대시보드</a><a href="#briefing">브리핑</a><a href="#market-map">종목 탐색</a><a href="#ranking">기간별 분석</a></nav>
      <label className="searchBox" aria-label="종목 검색">⌕<input value={query} onChange={e=>setQuery(e.target.value)} placeholder="종목·코드·섹터 검색"/></label>
      <button className="avatar" onClick={()=>document.getElementById('watchlist')?.scrollIntoView({behavior:'smooth'})} aria-label="관심종목 보기">★ {watchlist.length}</button>
    </header>
    <div className={`notice ${quoteStatus}`}><span>● {quoteMessage}</span><b>{quoteStatus==='live'?'종목 현재가만 실데이터 · 분석/지수는 모의 데이터':'현재가 연결 확인 필요 · 모의 데이터 표시 중'}</b><span>{dataTimestamp?`갱신 ${new Date(dataTimestamp).toLocaleTimeString('ko-KR')}`:'15초 자동 갱신'}</span><span>시세: 한국투자증권 · 공시 연동 예정: OpenDART</span></div>

    <div className="wrap" id="dashboard">
      <section className="hero" id="briefing"><div><small>SAMPLE MARKET PULSE</small><h1>반도체가 끌고,<br/><em>2차전지가 누른 모의 장세</em></h1><p>기능 검증을 위한 가상 브리핑입니다. 실제 시장 상황을 설명하지 않으며, API 연결 후 검증된 원천 데이터로 교체됩니다.</p></div><div className="mood"><strong>72<small>주의</small></strong><div><span>모의 투자심리</span><b>위험 단계 · 주의</b><small>점수 산식 연결 전 예시 값</small></div></div></section>

      <section className="indices">{[['KOSPI 샘플','2,741.18','+0.72%','외국인 +2,184억'],['KOSDAQ 샘플','812.46','-0.31%','기관 -684억'],['USD/KRW 샘플','1,332.40','-0.18%','모의 환율']].map((x,i)=><article key={x[0]}><span>{x[0]}<small>{x[3]}</small></span><strong>{x[1]}</strong><b className={i?'down':''}>{x[2]}</b></article>)}<article className="flows"><span>모의 투자자 순매수</span><b>외국인 <em>+2,184억</em></b><b>기관 <em className="down">-1,026억</em></b><b>개인 <em className="down">-932억</em></b></article></section>

      <div className="mainGrid" id="market-map"><section className="card heatCard"><div className="title"><div><small>MARKET MAP</small><h2>시장 히트맵 <span>모의 거래대금 가중</span></h2></div><div className="toggle">{(['KOSPI','KOSDAQ'] as Market[]).map(x=><button onClick={()=>{setMarket(x);setQuery('')}} className={market===x?'on':''} key={x}>{x}</button>)}</div></div>
        {marketStocks.length?<div className="heatmap">{marketStocks.map((x,i)=><button key={x.code} onClick={()=>selectStock(x)} className={`${x.change<0?'blue':'red'} h${i} ${selected.code===x.code?'pick':''}`}><b>{x.name}</b><strong>{x.change>0?'+':''}{x.change}%</strong><small>{x.code} · {x.sector}</small></button>)}</div>:<div className="empty">“{query}”에 해당하는 {market} 종목이 없습니다.</div>}
        <p className="legend">파랑 하락　▰ 블록 크기 = 모의 거래대금　빨강 상승 <span>실시간 시세 아님</span></p></section>

      <aside className="card quick"><div className="title"><div><small>QUICK VIEW · {selected.market}</small><h2>{selected.name}</h2><span>{selected.code} · {selected.sector} · {selectedQuote?'KIS 15초 갱신':'모의 가격'}</span></div><strong className="score">{selected.score}<small>/100</small></strong></div><div className="price"><b>{won(selected.price)}원</b><em className={selected.change<0?'down':''}>{selected.change>0?'+':''}{selected.change}%</em></div>
        <div className="ratings"><span>실적 성장성 <b>{selected.score>=80?'★★★★☆':'★★★☆☆'}</b></span><span>재무 안정성 <b>★★★★☆</b></span><span>수급·모멘텀 <b>{selected.change>2?'★★★★★':'★★★☆☆'}</b></span><span>밸류 매력 <b>★★★☆☆</b></span></div>
        <div className="reason"><small>선정 이유</small><p>{selected.reason}</p></div><div className="reason warn"><small>논리 훼손 조건</small><p>{selected.risk}</p></div>
        <div className="targets"><span>BEAR<b>{won(selected.bear)}</b></span><span>BASE<b>{won(selected.base)}</b></span><span>BULL<b>{won(selected.bull)}</b></span></div>
        <div className="quickActions"><button className="watch" onClick={toggleWatch}>{watchlist.includes(selected.code)?'★ 관심종목 해제':'☆ 관심종목 추가'}</button><button className="more" onClick={()=>setDetailOpen(x=>!x)}>{detailOpen?'상세 접기 ↑':'상세 분석 보기 →'}</button></div>
        {detailOpen&&<div className="expanded" role="status"><b>현재가 상세</b>{selectedQuote&&<p>거래량 {won(selectedQuote.volume)}주 · 거래대금 {won(Math.round(selectedQuote.tradingValue/1000000))}백만원 · PER {selectedQuote.per||'-'} · PBR {selectedQuote.pbr||'-'}</p>}<b>Risk · Reward 요약</b><p>Base 기대수익 {(((selected.base-selected.price)/selected.price)*100).toFixed(1)}% · Bear 하락위험 {(((selected.price-selected.bear)/selected.price)*100).toFixed(1)}%</p><small>{selectedQuote?'현재가는 KIS REST 조회값이며 적정가·점수·분석은 아직 모의 값입니다.':'KIS 연결 실패로 모의 가격을 표시 중입니다.'}</small></div>}
      </aside></div>

      <div className="bottom"><section className="card ranking" id="ranking"><div className="title"><div><small>TIME HORIZON</small><h2>{period} TOP 5</h2></div><div className="toggle">{(['초단기','단기','중기','장기'] as Period[]).map(x=><button onClick={()=>setPeriod(x)} className={period===x?'on':''} key={x}>{x}</button>)}</div></div>{ranking.map((x,i)=><button className="rank" onClick={()=>selectStock(x)} key={x.code}><i>0{i+1}</i><span><b>{x.name}</b><small>{x.market} · {x.badge}</small></span><strong>{x.score}점</strong><em className={x.change<0?'down':''}>{x.change>0?'+':''}{x.change}%</em></button>)}</section>
      <section className="card sectors"><div className="title"><div><small>SECTOR MOMENTUM</small><h2>강한 섹터</h2></div></div>{[['반도체','+3.84%','모의 수급 +4,120억',88],['자동차','+2.17%','모의 수급 +780억',81],['바이오','+1.42%','모의 거래대금 +34%',76],['방산','+0.91%','모의 수주 모멘텀',72]].map((x,i)=><button className="sector" onClick={()=>{setQuery(String(x[0]));document.getElementById('market-map')?.scrollIntoView({behavior:'smooth'})}} key={x[0]}><i>0{i+1}</i><span><b>{x[0]}</b><small>{x[2]}</small></span><div><i style={{width:x[3]+'%'}}/></div><em>{x[1]}</em></button>)}</section>
      <section className="card alerts"><div className="title"><div><small>RISK WATCH</small><h2>주요 위험 알림</h2></div><b className="count">3</b></div><article><b>데이터 주의</b><p>현재 실제 시세 API가 연결되지 않아 모든 수치는 기능 검증용입니다.</p><small>상시 · 데이터 품질</small></article><article><b>투자 위험</b><p>급등 종목은 상승 가능성보다 추격 매수와 변동성 위험을 먼저 확인하세요.</p><small>공통 · 가격 위험</small></article><article><b>공시 확인</b><p>유상증자·CB·BW·최대주주 변경은 OpenDART 원문 확인이 필요합니다.</p><small>API 연동 예정 · 공시</small></article></section></div>

      <section className="card watchPanel" id="watchlist"><div className="title"><div><small>MY WATCHLIST</small><h2>관심종목 <span>이 브라우저에서 임시 저장</span></h2></div><b className="count">{watchlist.length}</b></div>{watchlist.length?<div className="watchChips">{watchlist.map(code=>{const x=stocks.find(v=>v.code===code)!;return <button key={code} onClick={()=>selectStock(x)}>{x.name}<small>{x.code}</small></button>})}</div>:<p className="emptyLine">종목 빠른 보기에서 ‘관심종목 추가’를 눌러보세요.</p>}</section>
    </div>
    <footer><b>마켓레이더</b><p>본 서비스는 정보 제공 목적이며 투자 권유가 아닙니다. 현재 표시 값은 기능 검증용 모의 데이터입니다.</p><span>UI 모델 v0.2 · 실제 데이터 미연동</span></footer>
  </main>
}
