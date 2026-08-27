import { NextRequest, NextResponse } from 'next/server';
import { stocks } from '../../../../../lib/stocks';
import { kisGet } from '../../../../../lib/kis-api';
const ymd=(date:Date)=>date.toISOString().slice(0,10).replaceAll('-','');

export async function GET(request:NextRequest,{params}:{params:Promise<{code:string}>}){
  const {code}=await params;
  if(!stocks.some(x=>x.code===code))return NextResponse.json({error:'지원하지 않는 종목입니다.'},{status:404});
  try{
    const end=new Date(),start=new Date(); start.setDate(start.getDate()-120);
    const data=await kisGet('/uapi/domestic-stock/v1/quotations/inquire-daily-itemchartprice',{FID_COND_MRKT_DIV_CODE:'J',FID_INPUT_ISCD:code,FID_INPUT_DATE_1:ymd(start),FID_INPUT_DATE_2:ymd(end),FID_PERIOD_DIV_CODE:'D',FID_ORG_ADJ_PRC:'0'},'FHKST03010100') as {output2?:Array<Record<string,string>>};
    const history=(data.output2||[]).map(x=>({date:x.stck_bsop_date,open:Number(x.stck_oprc),high:Number(x.stck_hgpr),low:Number(x.stck_lwpr),close:Number(x.stck_clpr),volume:Number(x.acml_vol)})).filter(x=>x.close>0).reverse();
    return NextResponse.json({code,history,dataTimestamp:new Date().toISOString(),source:'Korea Investment & Securities Open API'},{headers:{'Cache-Control':'no-store'}});
  }catch(error){return NextResponse.json({error:error instanceof Error?error.message:'일봉 연결 실패'},{status:502})}
}
