'use client';
import { useState } from 'react';

const stocks=[
['SK하이닉스','반도체',4.8,88,'AI 메모리 수요와 실적 상향','밸류에이션 과열·업황 피크아웃'],
['삼성전자','반도체',2.4,82,'메모리 가격 회복과 외국인 수급','HBM 경쟁력 회복 지연'],
['현대차','자동차',3.1,84,'주주환원과 견조한 제품 믹스','관세·환율·글로벌 수요 둔화'],
['삼성바이오로직스','바이오',1.7,79,'수주잔고와 생산능력 확대','신규 공장 램프업 지연'],
['LG에너지솔루션','2차전지',-2.1,61,'북미 생산기반의 장기 성장성','전기차 수요 둔화와 가동률 하락'],
['NAVER','인터넷',-1.3,68,'광고 회복과 AI 서비스 확장','AI 투자비 증가와 성장 둔화'],
['셀트리온','바이오',0.4,73,'신제품 매출 확대 기대','합병 후 수익성 개선 지연'],
['에코프로비엠','2차전지',-3.7,54,'중장기 양극재 수요 성장','단기 실적 부진과 높은 변동성']
] as const;

export default function Home(){
 const [market,setMarket]=useState('KOSPI'); const [period,setPeriod]=useState('단기'); const [selected,setSelected]=useState(0);
 const s=stocks[selected];
 return <main>
  <header><div className="brand"><i>M</i><span><b>마켓레이더</b><small>KOREA MARKET INTELLIGENCE</small></span></div><nav><b>대시보드</b><span>브리핑</span><span>종목 탐색</span><span>성과 리포트</span></nav><button className="search">⌕ 종목·섹터 검색</button><button className="avatar">MJ</button></header>
  <div className="notice"><span>● 장중 브리핑</span><b>데모 데이터 · 실제 투자 판단에 사용 금지</b><span>기준 2026.08.27 15:30 KST</span><span>출처 예시: KRX · DART</span></div>
  <div className="wrap">
   <section className="hero"><div><small>MARKET PULSE · 8월 27일 수요일</small><h1>반도체가 끌고,<br/><em>2차전지가 누른 하루</em></h1><p>외국인은 대형 반도체·자동차에 집중했습니다. 코스닥은 2차전지 약세로 지수 탄력이 제한됐습니다.</p></div><div className="mood"><strong>72<small>탐욕</small></strong><div><span>투자심리</span><b>위험 단계 · 주의</b><small>전일 대비 +4 · 변동성 확대 구간</small></div></div></section>
   <section className="indices">{[['KOSPI','2,741.18','+0.72%','외국인 +2,184억'],['KOSDAQ','812.46','-0.31%','기관 -684억'],['USD/KRW','1,332.40','-0.18%','서울외환시장']].map((x,i)=><article key={x[0]}><span>{x[0]}<small>{x[3]}</small></span><strong>{x[1]}</strong><b className={i?'down':''}>{x[2]}</b></article>)}<article className="flows"><span>투자자 순매수</span><b>외국인 <em>+2,184억</em></b><b>기관 <em className="down">-1,026억</em></b><b>개인 <em className="down">-932억</em></b></article></section>
   <div className="mainGrid"><section className="card heatCard"><div className="title"><div><small>MARKET MAP</small><h2>시장 히트맵 <span>거래대금 기준</span></h2></div><div className="toggle">{['KOSPI','KOSDAQ'].map(x=><button onClick={()=>setMarket(x)} className={market===x?'on':''} key={x}>{x}</button>)}</div></div><div className="heatmap">{stocks.map((x,i)=><button key={x[0]} onClick={()=>setSelected(i)} className={`${x[2]<0?'blue':'red'} h${i} ${selected===i?'pick':''}`}><b>{x[0]}</b><strong>{x[2]>0?'+':''}{x[2]}%</strong><small>{x[1]}</small></button>)}</div><p className="legend">파랑 하락　▰ 거래대금에 따른 크기　빨강 상승 <span>지연 시세 예시</span></p></section>
   <aside className="card quick"><div className="title"><div><small>QUICK VIEW</small><h2>{s[0]}</h2><span>000000 · {s[1]}</span></div><strong className="score">{s[3]}<small>/100</small></strong></div><div className="price"><b>{selected===0?'194,800':'—'}원</b><em className={s[2]<0?'down':''}>{s[2]>0?'+':''}{s[2]}%</em></div><div className="ratings"><span>실적 성장성 <b>★★★★☆</b></span><span>재무 안정성 <b>★★★★☆</b></span><span>수급·모멘텀 <b>★★★★★</b></span><span>밸류 매력 <b>★★★☆☆</b></span></div><div className="reason"><small>선정 이유</small><p>{s[4]}</p></div><div className="reason warn"><small>논리 훼손 조건</small><p>{s[5]}</p></div><div className="targets"><span>BEAR<b>165,000</b></span><span>BASE<b>215,000</b></span><span>BULL<b>248,000</b></span></div><button className="more">상세 분석 보기 →</button></aside></div>
   <div className="bottom"><section className="card ranking"><div className="title"><div><small>TIME HORIZON</small><h2>기간별 TOP 5</h2></div><div className="toggle">{['초단기','단기','중기','장기'].map(x=><button onClick={()=>setPeriod(x)} className={period===x?'on':''} key={x}>{x}</button>)}</div></div>{stocks.slice(0,5).map((x,i)=><button className="rank" onClick={()=>setSelected(i)} key={x[0]}><i>0{i+1}</i><span><b>{x[0]}</b><small>{x[1]} · {i?'NEW':'★★ 강화'}</small></span><strong>{x[3]}점</strong><em className={x[2]<0?'down':''}>{x[2]>0?'+':''}{x[2]}%</em></button>)}</section>
   <section className="card sectors"><div className="title"><div><small>SECTOR MOMENTUM</small><h2>강한 섹터</h2></div></div>{[['반도체','+3.84%','외국인 +4,120억',88],['자동차','+2.17%','기관 +780억',81],['바이오','+1.42%','거래대금 +34%',76],['방산','+0.91%','수주 모멘텀',72]].map((x,i)=><div className="sector" key={x[0]}><i>0{i+1}</i><span><b>{x[0]}</b><small>{x[2]}</small></span><div><i style={{width:x[3]+'%'}}/></div><em>{x[1]}</em></div>)}</section>
   <section className="card alerts"><div className="title"><div><small>RISK WATCH</small><h2>주요 위험 알림</h2></div><b className="count">3</b></div><article><b>과열 주의</b><p>2차전지 일부 종목의 신용잔고와 변동성이 동반 확대됐습니다.</p><small>15:22 · 가격·수급 위험</small></article><article><b>주요 일정</b><p>오늘 밤 미국 PCE 발표 전후 환율과 성장주 변동성에 유의하세요.</p><small>14:10 · 매크로 이벤트</small></article><article><b>공시 확인</b><p>장 마감 후 유상증자·CB/BW 관련 공시는 원문 확인이 필요합니다.</p><small>16:00 예정 · DART</small></article></section></div>
  </div><footer><b>마켓레이더</b><p>본 서비스는 정보 제공 목적이며 투자 권유가 아닙니다. 표시된 값은 UI 검증용 데모 데이터입니다.</p><span>모델 v0.1 · 생성 2026.08.27 15:35 KST</span></footer>
 </main>
}
