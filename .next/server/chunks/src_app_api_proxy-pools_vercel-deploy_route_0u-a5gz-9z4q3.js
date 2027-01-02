module.exports=[490977,a=>{"use strict";var b=a.i(89171);a.i(284613);var c=a.i(826882);let d="https://api.vercel.com",e=`
export const config = { runtime: "edge" };

export default async function handler(req) {
  const target = req.headers.get("x-relay-target");
  const relayPath = req.headers.get("x-relay-path") || "/";
  if (!target) {
    return new Response(JSON.stringify({ error: "Missing x-relay-target header" }), {
      status: 400,
      headers: { "content-type": "application/json" },
    });
  }

  const targetUrl = target.replace(/\\/$/, "") + relayPath;

  const rawHeaders = {};
  for (const [k, v] of req.headers.entries()) rawHeaders[k] = v;
  delete rawHeaders["x-relay-target"];
  delete rawHeaders["x-relay-path"];
  delete rawHeaders["host"];

  const response = await fetch(targetUrl, {
    method: req.method,
    headers: rawHeaders,
    body: req.method !== "GET" && req.method !== "HEAD" ? req.body : undefined,
    duplex: "half",
  });

  return new Response(response.body, {
    status: response.status,
    headers: response.headers,
  });
}
`;a.s(["POST",0,async function(a){try{let f=await a.json(),g=f.vercelToken,h=f.projectName?.trim()||`relay-${Date.now().toString(36)}`,i=Math.max(1,Math.min(Number(f.count)||1,23));if(!g)return b.NextResponse.json({error:"Vercel API token is required"},{status:400});let j=[];for(let a=0;a<i;a++){let f=i>1?`${h}-${a+1}`:h,k=await fetch(`${d}/v13/deployments`,{method:"POST",headers:{Authorization:`Bearer ${g}`,"Content-Type":"application/json"},body:JSON.stringify({name:f,files:[{file:"api/relay.js",data:e},{file:"package.json",data:JSON.stringify({name:f,version:"1.0.0"})},{file:"vercel.json",data:JSON.stringify({rewrites:[{source:"/(.*)",destination:"/api/relay"}]})}],projectSettings:{framework:null},target:"production"})});if(!k.ok){if(0===j.length){let a=await k.json().catch(()=>({}));return b.NextResponse.json({error:a.error?.message||"Failed to create Vercel deployment"},{status:k.status})}break}let l=await k.json(),m=l.id||l.uid,n=l.projectId||f;await fetch(`${d}/v9/projects/${n}`,{method:"PATCH",headers:{Authorization:`Bearer ${g}`,"Content-Type":"application/json"},body:JSON.stringify({ssoProtection:null})});let o=await async function(a,b,c=12e4){let e=Date.now();for(;Date.now()-e<c;){let c=await fetch(`${d}/v13/deployments/${a}`,{headers:{Authorization:`Bearer ${b}`}}),e=await c.json();if("READY"===e.readyState)return e;if("ERROR"===e.readyState||"CANCELED"===e.readyState)throw Error(`Deployment failed: ${e.readyState}`);await new Promise(a=>setTimeout(a,3e3))}throw Error("Deployment timed out")}(m,g),p=`https://${o.url}`,q=await (0,c.createProxyPool)({name:`Vercel Relay ${i>1?`#${a+1}`:f}`,type:"vercel",proxyUrl:p,provider:"all",isActive:!0});j.push({proxyPool:q,deployUrl:p})}return b.NextResponse.json({success:!0,count:j.length,relays:j,deployUrl:j[0]?.deployUrl,proxyPool:j[0]?.proxyPool},{status:201})}catch(a){return console.log("Error deploying Vercel relay:",a),b.NextResponse.json({error:a.message||"Deploy failed"},{status:500})}}])}];

//# sourceMappingURL=src_app_api_proxy-pools_vercel-deploy_route_0u-a5gz-9z4q3.js.map