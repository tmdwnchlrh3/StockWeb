'use client';

import { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { stocks, periodMarketCodes, type Market, type Period, type Stock } from '../lib/stocks';
import { buildPriceScenario } from '../lib/price-scenario';
type Quote = { code:string; price:number; changeRate:number; volume:number; tradingValue:number; marketCap:number; per:number; pbr:number; source:string; environment:string };

const won=(value:number)=>value.toLocaleString('ko-KR');
const pct=(value:number)=>`${value>0?'+':''}${value.toFixed(1)}%`;

export default function Home(){
  const router=useRouter();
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
  const selectedScenario=selectedQuote?buildPriceScenario(selectedQuote.price,selected.score,selected.market):null;
  const marketStocks=useMemo(()=>liveStocks.filter(x=>x.market===market && (`${x.name} ${x.code} ${x.sector}`).toLowerCase().includes(query.trim().toLowerCase())),[market,query,liveStocks]);
  const marketStats=useMemo(()=>{const base=liveStocks.filter(x=>x.market===market),available=base.filter(x=>quotes[x.code]);const avg=available.reduce((sum,x)=>sum+x.change,0)/Math.max(1,available.length);const sectors=[...new Set(available.map(x=>x.sector))];const lead=sectors.map(name=>({name,value:available.filter(x=>x.sector===name).reduce((s,x)=>s+x.change,0)/available.filter(x=>x.sector===name).length})).sort((a,b)=>b.value-a.value)[0];return{count:base.length,available:available.length,avg,lead}},[liveStocks,market,quotes]);
  const rankings=useMemo(()=>Object.fromEntries((['KOSPI','KOSDAQ'] as Market[]).map(rankingMarket=>[rankingMarket,periodMarketCodes[period][rankingMarket].map(code=>liveStocks.find(x=>x.code===code)).filter((x):x is Stock=>Boolean(x))])) as Record<Market,Stock[]>,[liveStocks,period]);
  const selectStock=(stock:Stock)=>{setSelectedCode(stock.code);setDetailOpen(false);router.push(`/stocks/${stock.code}`)};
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
        {marketStocks.length?<div className="heatmap">{marketStocks.map((x,i)=><button key={x.code} onClick={()=>selectStock(x)} className={`${quotes[x.code]?(x.change<0?'blue':'red'):'unavailable'} h${i} ${selected.code===x.code?'pick':''}`}><b>{x.name}</b><strong>{quotes[x.code]?`${x.change>0?'+':''}${x.change}%`:'시세 조회 불가'}</strong><small>{x.code} · {x.sector}</small></button>)}</div>:<div className="empty">“{query}”에 해당하는 {market} 종목이 없습니다.</div>}
        <div className="marketSummary"><span><small>등록 / 시세 연결</small><b>{marketStats.count} / {marketStats.available}개</b></span><span><small>연결 종목 평균</small><b className={marketStats.avg<0?'down':''}>{marketStats.available?`${marketStats.avg>0?'+':''}${marketStats.avg.toFixed(2)}%`:'조회 불가'}</b></span><span><small>표본 강세 섹터</small><b>{marketStats.lead?.name||'조회 불가'}</b></span><span><small>{market==='KOSDAQ'?'코스닥 주의점':'시장 특징'}</small><b>{market==='KOSDAQ'?'변동성·유동성 확인':'대형주 수급 확인'}</b></span></div>
        <p className="legend">파랑 하락　▰ 블록 크기 = 모의 거래대금　빨강 상승 <span>실시간 시세 아님</span></p></section>

      <aside className="card quick"><div className="title"><div><small>QUICK VIEW · {selected.market}</small><h2>{selected.name}</h2><span>{selected.code} · {selected.sector} · {selectedQuote?'KIS 15초 갱신':'KIS 연결 필요'}</span></div><strong className="score">{selected.score}<small>/100</small></strong></div><div className="price"><b>{selectedQuote?`${won(selected.price)}원`:'시세 조회 불가'}</b>{selectedQuote&&<em className={selected.change<0?'down':''}>{selected.change>0?'+':''}{selected.change}%</em>}</div>
        <div className="ratings"><span>실적 성장성 <b>{selected.score>=80?'★★★★☆':'★★★☆☆'}</b></span><span>재무 안정성 <b>★★★★☆</b></span><span>수급·모멘텀 <b>{selected.change>2?'★★★★★':'★★★☆☆'}</b></span><span>밸류 매력 <b>★★★☆☆</b></span></div>
        <div className="reason"><small>선정 이유</small><p>{selected.reason}</p></div><div className="reason warn"><small>논리 훼손 조건</small><p>{selected.risk}</p></div>
        <div className="targets">{selectedScenario?<><span>BEAR <small>{pct(selectedScenario.bear.returnRate)}</small><b>{won(selectedScenario.bear.price)}</b></span><span>BASE <small>{pct(selectedScenario.base.returnRate)}</small><b>{won(selectedScenario.base.price)}</b></span><span>BULL <small>{pct(selectedScenario.bull.returnRate)}</small><b>{won(selectedScenario.bull.price)}</b></span></>:<span className="scenarioUnavailable">현재가 연결 후 계산</span>}</div>
        <div className="quickActions"><button className="watch" onClick={toggleWatch}>{watchlist.includes(selected.code)?'★ 관심종목 해제':'☆ 관심종목 추가'}</button><button className="more" onClick={()=>setDetailOpen(x=>!x)}>{detailOpen?'상세 접기 ↑':'상세 분석 보기 →'}</button></div>
        {detailOpen&&<div className="expanded" role="status"><b>현재가 상세</b>{selectedQuote&&selectedScenario?<><p>거래량 {won(selectedQuote.volume)}주 · 거래대금 {won(Math.round(selectedQuote.tradingValue/1000000))}백만원 · PER {selectedQuote.per||'-'} · PBR {selectedQuote.pbr||'-'}</p><b>Risk · Reward 요약</b><p>Base 기대수익 {selectedScenario.base.returnRate.toFixed(1)}% · Bear 하락위험 {Math.abs(selectedScenario.bear.returnRate).toFixed(1)}%</p></>:<p>현재가를 확인할 수 없어 Risk·Reward를 계산하지 않습니다.</p>}<small>{selectedQuote?'KIS 현재가 기준 가격 경로이며, 증권사 목표주가나 적정가가 아닙니다.':'배포 환경에 KIS 비밀키 등록이 필요합니다.'}</small></div>}
      </aside></div>

      <section className="rankingsSection" id="ranking"><div className="rankingHeader"><div><small>ANALYST PICKS · TIME HORIZON</small><h2>{period} 시장별 TOP 5</h2><p>KOSPI와 KOSDAQ을 분리해 시장 특성에 맞는 후보군을 비교합니다.</p></div><div className="toggle">{(['초단기','단기','중기','장기'] as Period[]).map(x=><button onClick={()=>setPeriod(x)} className={period===x?'on':''} key={x}>{x}</button>)}</div></div><div className="rankingsGrid">{(['KOSPI','KOSDAQ'] as Market[]).map(rankingMarket=><section className="card ranking" key={rankingMarket}><div className="title"><div><small>{rankingMarket==='KOSPI'?'LARGE-CAP MARKET':'GROWTH MARKET'}</small><h2>{rankingMarket} TOP 5</h2></div></div>{rankings[rankingMarket].map((x,i)=><button className="rank" onClick={()=>selectStock(x)} key={x.code}><i>0{i+1}</i><span><b>{x.name}</b><small>{x.sector} · {x.badge}</small></span><strong>{x.score}점</strong><em className={quotes[x.code]?(x.change<0?'down':''):'muted'}>{quotes[x.code]?`${x.change>0?'+':''}${x.change}%`:'조회 불가'}</em></button>)}</section>)}</div><p className="rankingNote">현재 순위·점수·선정 논리는 분석 UI 검증용 모델 값이며, 실제 추천으로 사용하려면 실적·수급·밸류에이션 데이터 검증이 필요합니다.</p></section>
      <div className="bottom secondary"><section className="card sectors"><div className="title"><div><small>SECTOR MOMENTUM</small><h2>강한 섹터</h2></div></div>{[['반도체','+3.84%','모의 수급 +4,120억',88],['자동차','+2.17%','모의 수급 +780억',81],['바이오','+1.42%','모의 거래대금 +34%',76],['방산','+0.91%','모의 수주 모멘텀',72]].map((x,i)=><button className="sector" onClick={()=>{setQuery(String(x[0]));document.getElementById('market-map')?.scrollIntoView({behavior:'smooth'})}} key={x[0]}><i>0{i+1}</i><span><b>{x[0]}</b><small>{x[2]}</small></span><div><i style={{width:x[3]+'%'}}/></div><em>{x[1]}</em></button>)}</section>
      <section className="card alerts"><div className="title"><div><small>RISK WATCH</small><h2>주요 위험 알림</h2></div><b className="count">3</b></div><article><b>데이터 주의</b><p>현재 실제 시세 API가 연결되지 않아 모든 수치는 기능 검증용입니다.</p><small>상시 · 데이터 품질</small></article><article><b>투자 위험</b><p>급등 종목은 상승 가능성보다 추격 매수와 변동성 위험을 먼저 확인하세요.</p><small>공통 · 가격 위험</small></article><article><b>공시 확인</b><p>유상증자·CB·BW·최대주주 변경은 OpenDART 원문 확인이 필요합니다.</p><small>API 연동 예정 · 공시</small></article></section></div>

      <section className="card watchPanel" id="watchlist"><div className="title"><div><small>MY WATCHLIST</small><h2>관심종목 <span>이 브라우저에서 임시 저장</span></h2></div><b className="count">{watchlist.length}</b></div>{watchlist.length?<div className="watchChips">{watchlist.map(code=>{const x=stocks.find(v=>v.code===code)!;return <button key={code} onClick={()=>selectStock(x)}>{x.name}<small>{x.code}</small></button>})}</div>:<p className="emptyLine">종목 빠른 보기에서 ‘관심종목 추가’를 눌러보세요.</p>}</section>
    </div>
    <footer><b>마켓레이더</b><p>본 서비스는 정보 제공 목적이며 투자 권유가 아닙니다. 현재 표시 값은 기능 검증용 모의 데이터입니다.</p><span>UI 모델 v0.2 · 실제 데이터 미연동</span></footer>
  </main>
}
