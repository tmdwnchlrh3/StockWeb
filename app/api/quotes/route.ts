import { NextRequest, NextResponse } from 'next/server';

type TokenCache = { value: string; expiresAt: number };
let tokenCache: TokenCache | null = null;

const allowedCodes = new Set(['000660','005930','005380','207940','373220','035420','068270','247540','028300','293490']);

function config() {
  const appKey = process.env.KIS_APP_KEY?.trim();
  const appSecret = process.env.KIS_APP_SECRET?.trim();
  const environment = process.env.KIS_ENVIRONMENT?.trim().toLowerCase() || 'virtual';
  if (!appKey || !appSecret) throw new Error('KIS 환경변수가 설정되지 않았습니다.');
  const isVirtual = ['virtual','demo','vps','paper'].includes(environment);
  return {
    appKey,
    appSecret,
    environment: isVirtual ? 'virtual' : 'real',
    baseUrl: isVirtual ? 'https://openapivts.koreainvestment.com:29443' : 'https://openapi.koreainvestment.com:9443',
  };
}

async function getAccessToken() {
  if (tokenCache && tokenCache.expiresAt > Date.now() + 60_000) return tokenCache.value;
  const { appKey, appSecret, baseUrl } = config();
  const response = await fetch(`${baseUrl}/oauth2/tokenP`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ grant_type: 'client_credentials', appkey: appKey, appsecret: appSecret }),
    cache: 'no-store',
  });
  const data = await response.json() as { access_token?: string; expires_in?: number; error_description?: string; msg1?: string };
  if (!response.ok || !data.access_token) throw new Error(data.error_description || data.msg1 || 'KIS 접근 토큰 발급 실패');
  tokenCache = { value: data.access_token, expiresAt: Date.now() + Math.min(Number(data.expires_in || 86400), 86400) * 1000 };
  return tokenCache.value;
}

async function fetchQuote(code: string, token: string) {
  const { appKey, appSecret, baseUrl, environment } = config();
  const url = new URL(`${baseUrl}/uapi/domestic-stock/v1/quotations/inquire-price`);
  url.searchParams.set('FID_COND_MRKT_DIV_CODE', 'J');
  url.searchParams.set('FID_INPUT_ISCD', code);
  const response = await fetch(url, {
    headers: {
      'content-type': 'application/json',
      authorization: `Bearer ${token}`,
      appkey: appKey,
      appsecret: appSecret,
      tr_id: 'FHKST01010100',
      custtype: 'P',
    },
    cache: 'no-store',
  });
  const data = await response.json() as { rt_cd?: string; msg1?: string; output?: Record<string,string> };
  if (!response.ok || data.rt_cd !== '0' || !data.output) throw new Error(data.msg1 || `현재가 조회 실패(${code})`);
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
  const codes = [...new Set(requested)].filter(code=>allowedCodes.has(code)).slice(0, 10);
  if (!codes.length) return NextResponse.json({ error: '유효한 종목코드가 없습니다.' }, { status: 400 });
  try {
    const token = await getAccessToken();
    const quotes = [];
    const failures: { code:string; message:string }[] = [];
    for (const code of codes) {
      try { quotes.push(await fetchQuote(code, token)); }
      catch (error) { failures.push({ code, message: error instanceof Error ? error.message : '조회 실패' }); }
      await new Promise(resolve=>setTimeout(resolve, 80));
    }
    return NextResponse.json({ quotes, failures, dataTimestamp: new Date().toISOString(), live: quotes.length > 0 }, { headers: { 'Cache-Control': 'no-store' } });
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : 'KIS API 연결 실패', live: false }, { status: 502 });
  }
}
