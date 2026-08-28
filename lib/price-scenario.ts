import type { Market } from './stocks';

const clamp=(value:number,min:number,max:number)=>Math.min(max,Math.max(min,value));
const roundPrice=(value:number)=>{
 const unit=value>=1_000_000?1_000:value>=100_000?500:value>=10_000?100:10;
 return Math.round(value/unit)*unit;
};

export const buildPriceScenario=(currentPrice:number,score:number,market:Market)=>{
 const growthUnit=market==='KOSDAQ'?0.005:0.004;
 const baseReturn=clamp((score-65)*growthUnit,market==='KOSDAQ'?-0.05:-0.03,market==='KOSDAQ'?0.15:0.12);
 const bearReturn=market==='KOSDAQ'?-0.24:-0.16;
 const bullReturn=baseReturn+(market==='KOSDAQ'?0.22:0.15);
 return {
  bear:{price:roundPrice(currentPrice*(1+bearReturn)),returnRate:bearReturn*100},
  base:{price:roundPrice(currentPrice*(1+baseReturn)),returnRate:baseReturn*100},
  bull:{price:roundPrice(currentPrice*(1+bullReturn)),returnRate:bullReturn*100},
 };
};
