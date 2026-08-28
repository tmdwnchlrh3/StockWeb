'use client';
import { useEffect,useMemo,useState } from 'react';
import Link from 'next/link';
import type { Stock } from '../../../lib/stocks';
import TradingChart from '../../../components/TradingChart';
import ScoreDonut from '../../../components/ScoreDonut';
import { buildPriceScenario } from '../../../lib/price-scenario';

type Quote={price:number;change:number;changeRate:number;open:number;high:number;low:number;volume:number;tradingValue:number;marketCap:number;per:number;pbr:number};
type Bar={date:string;open:number;high:number;low:number;close:number;volume:number};
const won=(n:number)=>n.toLocaleString('ko-KR');
const pct=(n:number)=>`${n>0?'+':''}${n.toFixed(1)}%`;

export default function StockDetailClient({stock}:{stock:Stock}){
 const [quote,setQuote]=useState<Quote|null>(null),[history,setHistory]=useState<Bar[]>([]),[range,setRange]=useState<'1M'|'3M'>('3M'),[status,setStatus]=useState('KIS 데이터 연결 중');
 useEffect(()=>{let active=true;let historyLoaded=false;const load=async()=>{try{const requests:[Promise<Response>,Promise<Response>|null]=[fetch(`/api/quotes?codes=${stock.code}`,{cache:'no-store'}),historyLoaded?null:fetch(`/api/stocks/${stock.code}/history`,{cache:'no-store'})];const q=await requests[0],qd=await q.json();if(!q.ok||!qd.quotes?.[0])throw new Error(qd.error||'현재가 조회 실패');if(active){setQuote(qd.quotes[0]);setStatus('KIS 5초 준실시간 현재가 연결됨')}if(requests[1]){const h=await requests[1],hd=await h.json();if(active&&h.ok){setHistory(hd.history||[]);historyLoaded=true}}}catch(e){if(active)setStatus(e instanceof Error?e.message:'데이터 연결 실패')}};load();const timer=setInterval(load,5000);return()=>{active=false;clearInterval(timer)}},[stock.code]);
 const bars=useMemo(()=>history.slice(range==='1M'?-22:-90),[history,range]);
 const price=quote?.price||0,rate=quote?.changeRate??0;
 const scenario=quote?buildPriceScenario(price,stock.score,stock.market):null;
 return <main className="detailPage"><header className="detailTop"><Link href="/">← 대시보드</Link><div className="brand"><i>M</i><span><b>마켓레이더</b><small>STOCK DETAIL</small></span></div><span className="connection">● {status}</span></header>
  <div className="detailWrap"><section className="stockHero"><div><span className="marketBadge">{stock.market}</span><span className="sectorBadge">{stock.sector}</span><h1>{stock.name}</h1><p>{stock.code} · {stock.business}</p></div><div className="heroPrice"><strong>{quote?`${won(price)}원`:'시세 조회 불가'}</strong>{quote&&<b className={rate<0?'down':''}>{rate>0?'+':''}{rate.toFixed(2)}%</b>}<small>{quote?'15초 자동 갱신':'KIS 비밀키 또는 연결 확인 필요'}</small></div></section>
  <section className="detailGrid"><article className="chartCard"><div className="chartHead"><div><small>TRADING CHART · CANDLE & VOLUME</small><h2>일봉 트레이딩 차트</h2></div><div className="toggle"><button className={range==='1M'?'on':''} onClick={()=>setRange('1M')}>1개월</button><button className={range==='3M'?'on':''} onClick={()=>setRange('3M')}>3개월</button></div></div>{bars.length?<TradingChart bars={bars}/>:<div className="chartEmpty">일봉 데이터를 불러오는 중입니다.</div>}</article>
  <aside className="metricCard"><ScoreDonut score={stock.score}/><small className="mockLabel">분석 점수는 아직 모의 산식입니다</small><dl><div><dt>시가</dt><dd>{quote?won(quote.open):'-'}</dd></div><div><dt>고가 / 저가</dt><dd>{quote?`${won(quote.high)} / ${won(quote.low)}`:'-'}</dd></div><div><dt>거래량</dt><dd>{quote?`${won(quote.volume)}주`:'-'}</dd></div><div><dt>거래대금</dt><dd>{quote?`${won(Math.round(quote.tradingValue/1000000))}백만`:'-'}</dd></div><div><dt>PER / PBR</dt><dd>{quote?`${quote.per||'-'} / ${quote.pbr||'-'}`:'-'}</dd></div></dl></aside></section>
  <section className="analysisGrid"><article><small>INVESTMENT THESIS</small><h2>핵심 투자 논리</h2><p>{stock.reason}</p><ul>{stock.catalysts.map(x=><li key={x}>↗ {x}</li>)}</ul></article><article className="riskBox"><small>INVALIDATION & RISK</small><h2>위험 및 무효화 조건</h2><p>{stock.risk}</p><ul>{stock.risks.map(x=><li key={x}>! {x}</li>)}</ul></article><article><small>PRICE PATH SCENARIO</small><h2>현재가 기준 가격 경로</h2>{scenario?<div className="scenario"><span>BEAR <em>{pct(scenario.bear.returnRate)}</em><b>{won(scenario.bear.price)}</b></span><span>BASE <em>{pct(scenario.base.returnRate)}</em><b>{won(scenario.base.price)}</b></span><span>BULL <em>{pct(scenario.bull.returnRate)}</em><b>{won(scenario.bull.price)}</b></span></div>:<div className="scenarioEmpty">현재가 연결 후 계산됩니다.</div>}<p className="disclaimer">KIS 현재가와 모의 점수를 결합한 상대 가격 경로입니다. 증권사 목표주가·적정가 또는 투자 권유가 아닙니다.</p></article></section>
  </div></main>
}
