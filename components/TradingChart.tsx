'use client';
import { useEffect,useRef } from 'react';
import { CandlestickSeries,ColorType,HistogramSeries,createChart,type Time } from 'lightweight-charts';

type Bar={date:string;open:number;high:number;low:number;close:number;volume:number};
export default function TradingChart({bars}:{bars:Bar[]}){
 const ref=useRef<HTMLDivElement>(null);
 useEffect(()=>{if(!ref.current||!bars.length)return;const chart=createChart(ref.current,{height:330,layout:{background:{type:ColorType.Solid,color:'#fff'},textColor:'#60706a',attributionLogo:true},grid:{vertLines:{color:'#edf1ee'},horzLines:{color:'#edf1ee'}},rightPriceScale:{borderColor:'#dce5e0'},timeScale:{borderColor:'#dce5e0',timeVisible:false},crosshair:{vertLine:{color:'#879e78'},horzLine:{color:'#879e78'}}});
 const candle=chart.addSeries(CandlestickSeries,{upColor:'#d9493f',downColor:'#3977b8',borderUpColor:'#d9493f',borderDownColor:'#3977b8',wickUpColor:'#d9493f',wickDownColor:'#3977b8',priceScaleId:'right'});
 const volume=chart.addSeries(HistogramSeries,{priceFormat:{type:'volume'},priceScaleId:'volume',lastValueVisible:false,priceLineVisible:false});chart.priceScale('volume').applyOptions({scaleMargins:{top:.8,bottom:0}});
 const time=(d:string)=>`${d.slice(0,4)}-${d.slice(4,6)}-${d.slice(6,8)}` as Time;candle.setData(bars.map(x=>({time:time(x.date),open:x.open,high:x.high,low:x.low,close:x.close})));volume.setData(bars.map(x=>({time:time(x.date),value:x.volume,color:x.close>=x.open?'#d9493f55':'#3977b855'})));chart.timeScale().fitContent();
 const observer=new ResizeObserver(entries=>chart.applyOptions({width:entries[0].contentRect.width}));observer.observe(ref.current);return()=>{observer.disconnect();chart.remove()}},[bars]);
 return <div className="tradingChart"><div ref={ref}/><a href="https://www.tradingview.com" target="_blank" rel="noreferrer">Charts by TradingView Lightweight Charts™</a></div>
}
