import { NextRequest, NextResponse } from 'next/server';
import { kisConfig, kisGet } from '../../../lib/kis-api';

const allowedCodes = new Set(['000660','005930','005380','207940','373220','035420','068270','247540','028300','196170','086520','277810','141080','263750','035900','214150']);

async function fetchQuote(code: string) {
  const { environment } = kisConfig();
  const data=await kisGet('/uapi/domestic-stock/v1/quotations/inquire-price',{FID_COND_MRKT_DIV_CODE:'J',FID_INPUT_ISCD:code},'FHKST01010100') as {output?:Record<string,string>};
  if(!data.output)throw new Error(`현재가 조회 실패(${code})`);
  const o = data.output;
  return {
    code,
    name: o.hts_kor_isnm || null,
    price: Number(o.stck_prpr || 0),
    change: Number(o.prdy_vrss || 0),
    changeRate: Number(o.prdy_ctrt || 0),
    open: Number(o.stck_oprc || 0),
    high: Number(o.stck_hgpr || 0),
    low: Number(o.stck_lwpr || 0),
    volume: Number(o.acml_vol || 0),
    tradingValue: Number(o.acml_tr_pbmn || 0),
    marketCap: Number(o.hts_avls || 0),
    per: Number(o.per || 0),
    pbr: Number(o.pbr || 0),
    source: 'Korea Investment & Securities Open API',
    environment,
  };
}

export async function GET(request: NextRequest) {
  const requested = (request.nextUrl.searchParams.get('codes') || '').split(',').map(x=>x.trim()).filter(Boolean);
  const codes = [...new Set(requested)].filter(code=>allowedCodes.has(code)).slice(0, 20);
  if (!codes.length) return NextResponse.json({ error: '유효한 종목코드가 없습니다.' }, { status: 400 });
  try {
    const quotes = [];
    const failures: { code:string; message:string }[] = [];
    for (const code of codes) {
      try { quotes.push(await fetchQuote(code)); }
      catch (error) { failures.push({ code, message: error instanceof Error ? error.message : '조회 실패' }); }
      await new Promise(resolve=>setTimeout(resolve, 80));
    }
    return NextResponse.json({ quotes, failures, dataTimestamp: new Date().toISOString(), live: quotes.length > 0 }, { headers: { 'Cache-Control': 'no-store' } });
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : 'KIS API 연결 실패', live: false }, { status: 502 });
  }
}
