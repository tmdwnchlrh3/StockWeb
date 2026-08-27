let tokenCache:{value:string;expiresAt:number}|null=null;

export function kisConfig(){
 const appKey=process.env.KIS_APP_KEY?.trim(),appSecret=process.env.KIS_APP_SECRET?.trim();
 if(!appKey||!appSecret)throw new Error('KIS 환경변수가 설정되지 않았습니다.');
 const isVirtual=['virtual','demo','vps','paper'].includes((process.env.KIS_ENVIRONMENT||'virtual').toLowerCase());
 return{appKey,appSecret,environment:isVirtual?'virtual':'real',baseUrl:isVirtual?'https://openapivts.koreainvestment.com:29443':'https://openapi.koreainvestment.com:9443'};
}

export async function kisToken(){
 if(tokenCache&&tokenCache.expiresAt>Date.now()+60000)return tokenCache.value;
 const{appKey,appSecret,baseUrl}=kisConfig();
 const response=await fetch(`${baseUrl}/oauth2/tokenP`,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({grant_type:'client_credentials',appkey:appKey,appsecret:appSecret}),cache:'no-store'});
 const data=await response.json() as{access_token?:string;expires_in?:number;error_description?:string;msg1?:string};
 if(!response.ok||!data.access_token)throw new Error(data.error_description||data.msg1||'KIS 접근 토큰 발급 실패');
 tokenCache={value:data.access_token,expiresAt:Date.now()+Math.min(Number(data.expires_in||86400),86400)*1000};return data.access_token;
}

export async function kisGet(path:string,params:Record<string,string>,trId:string){
 const{appKey,appSecret,baseUrl}=kisConfig();const url=new URL(`${baseUrl}${path}`);Object.entries(params).forEach(([k,v])=>url.searchParams.set(k,v));
 const response=await fetch(url,{headers:{'content-type':'application/json',authorization:`Bearer ${await kisToken()}`,appkey:appKey,appsecret:appSecret,tr_id:trId,custtype:'P'},cache:'no-store'});
 const data=await response.json() as{rt_cd?:string;msg1?:string;[key:string]:unknown};
 if(!response.ok||data.rt_cd!=='0')throw new Error(data.msg1||'KIS 조회 실패');return data;
}
