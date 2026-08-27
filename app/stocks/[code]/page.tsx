import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { stockByCode } from '../../../lib/stocks';
import StockDetailClient from './stock-detail-client';

export function generateStaticParams(){return []}
export async function generateMetadata({params}:{params:Promise<{code:string}>}):Promise<Metadata>{
  const {code}=await params,stock=stockByCode(code); if(!stock)return {};
  return {title:`${stock.name} 상세 분석 | 마켓레이더`,description:`${stock.name} 현재가, 차트, 핵심 지표와 위험 요인`,openGraph:{title:`${stock.name} 상세 분석 | 마켓레이더`,description:`${stock.name} 현재가, 차트, 핵심 지표와 위험 요인`,images:[]},twitter:{card:'summary',title:`${stock.name} 상세 분석 | 마켓레이더`,description:`${stock.name} 현재가, 차트, 핵심 지표와 위험 요인`,images:[]}};
}
export default async function StockPage({params}:{params:Promise<{code:string}>}){const {code}=await params;const stock=stockByCode(code);if(!stock)notFound();return <StockDetailClient stock={stock}/>}
