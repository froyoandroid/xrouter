(()=>{"use strict";module.exports=[697793,a=>{var b=a.i(747909),c=a.i(174017),d=a.i(996250),e=a.i(759756),f=a.i(561916),g=a.i(174677),h=a.i(869741),i=a.i(316795),j=a.i(487718),k=a.i(995169),l=a.i(47587),m=a.i(666012),n=a.i(650304),o=a.i(570101),p=a.i(626937),q=a.i(10372),r=a.i(193695),s=a.i(509580);a.i(52474);var t=a.i(600220);let u=new b.AppRouteRouteModule({definition:{kind:c.f.APP_ROUTE,page:"/api/proxy-pools/cloudflare-deploy/route",pathname:"/api/proxy-pools/cloudflare-deploy",filename:"route",bundlePath:""},distDir:".next",relativeProjectDir:"",resolvedPagePath:"[project]/src/app/api/proxy-pools/cloudflare-deploy/route.js",nextConfigOutput:"standalone",userland:()=>a.r(702141),...{}}),{workAsyncStorage:v,workUnitAsyncStorage:w,serverHooks:x}=u;a.s(["handler",0,async function(a,b,d){d.requestMeta&&(0,e.R)(a,d.requestMeta),u.isDev&&(0,e.i)(a,"devRequestTimingInternalsEnd",process.hrtime.bigint());let v="/api/proxy-pools/cloudflare-deploy/route";v=v.replace(/\/index$/,"")||"/";let{instrumentation:w}=await u.ensureInstrumentation(a,{deferSpans:!0});return u.traceRequest(a,{tracer:(0,f.v)(),spanName:`${a.method||"GET"} ${v}`,httpTarget:a.url,instrumentation:w},(w,x)=>(async function(a,b,d,v,w,x,y){let z=await u.prepare(a,b,{srcPage:v,multiZoneDraftMode:w});if(!z)return b.statusCode=400,b.end("Bad Request"),null==d.waitUntil||d.waitUntil.call(d,Promise.resolve()),null;let{buildId:A,deploymentId:B,params:C,nextConfig:D,parsedUrl:E,isDraftMode:F,prerenderManifest:G,routerServerContext:H,isOnDemandRevalidate:I,revalidateOnlyGenerated:J,resolvedPathname:K,clientReferenceManifest:L,serverActionsManifest:M,previewProps:N}=z,O=(0,h.f)(v),P=!!G.routes[K]&&(u.isDev||(0,s.f)(K,u.cacheOwner,G.routes[K])),Q=!!(G.dynamicRoutes[O]||P);if(Q&&!F){let c=G.dynamicRoutes[O];if(c&&!1===c.fallback&&!P){if(D.adapterPath)return await (async()=>((null==H?void 0:H.render404)?await H.render404(a,b,E,!1):b.end("This page could not be found"),null))();throw new r.NoFallbackError}}let R=null;!Q||u.isDev||F||(R="/index"===(R=K)?"/":R),M&&L&&(0,g.f)({page:v,clientReferenceManifest:L,serverActionsManifest:M});let S=a.method||"GET",T=(0,f.v)(),U=!!(null==H?void 0:H.isWrappedByNextServer),V=!!(0,e.w)(a,"minimalMode"),W=(0,e.w)(a,"incrementalCache")||await u.getIncrementalCache(a,D,N,G,V);null==W||W.resetRequestCache(),globalThis.__incrementalCache=W;let X={params:C,previewProps:N,renderOpts:{experimental:{authInterrupts:!!D.experimental.authInterrupts,useCacheTimeout:D.experimental.useCacheTimeout,durableUseCacheEntries:!!D.experimental.durableUseCacheEntries},cacheComponents:!!D.cacheComponents,validationLevel:D.experimental.instantInsights.validationLevel,isDraftMode:F,incrementalCache:W,hmrRefreshHash:(0,e.w)(a,"hmrRefreshHash"),cacheLifeProfiles:D.cacheLife,staticPageGenerationTimeout:D.staticPageGenerationTimeout,waitUntil:d.waitUntil,onClose:a=>{b.closed?a():b.once("close",a)},onAfterTaskError:void 0},sharedContext:{buildId:A,deploymentId:B}},Y=new i.x(a),Z=new i.e(b),$=j.k.fromNodeNextRequest(Y,(0,j.t)(b)),_=async({previousCacheEntry:c})=>{try{if(!V&&I&&J&&!c)return b.statusCode=404,b.setHeader("x-nextjs-cache","REVALIDATED"),b.end("This page could not be found"),null;let e=null===R?await u.handle($,X):await u.prerender($,X);a.fetchMetrics=X.renderOpts.fetchMetrics;let f=X.renderOpts.pendingWaitUntil;f&&d.waitUntil&&(d.waitUntil(f),f=void 0);let g=X.renderOpts.collectedTags;if(!Q)return await (0,m.f)(Y,Z,e,f),null;{let a=await e.blob(),b=(0,o.S)(e.headers);g&&(b[q.M]=g),!b["content-type"]&&a.type&&(b["content-type"]=a.type);let c=void 0!==X.renderOpts.collectedRevalidate&&!(X.renderOpts.collectedRevalidate>=q.Q)&&X.renderOpts.collectedRevalidate,d=void 0===X.renderOpts.collectedExpire||X.renderOpts.collectedExpire>=q.Q?!1!==c&&c>0?D.expireTime:void 0:X.renderOpts.collectedExpire;return{value:{kind:t.x.APP_ROUTE,status:e.status,body:Buffer.from(await a.arrayBuffer()),headers:b},cacheControl:{revalidate:c,expire:d}}}}catch(b){throw(null==c?void 0:c.isStale)&&await u.onRequestError(a,b,{routerKind:"App Router",routePath:v,routeType:"route",revalidateReason:(0,l.f)({isStaticGeneration:null!==R,isOnDemandRevalidate:I})},!1,H),b}};U||void 0===a.url||null==x||x.setAttribute("http.target",a.url),await (async e=>{try{var g,h;let e=await u.handleResponse({req:a,nextConfig:D,cacheKey:R,routeKind:c.f.APP_ROUTE,isFallback:!1,previewProps:N,prerenderManifest:G,isRoutePPREnabled:!1,isOnDemandRevalidate:I,revalidateOnlyGenerated:J,responseGenerator:_,waitUntil:d.waitUntil,isMinimalMode:V});if(null!==e&&"error"in e)throw e.error;if(!Q)return;if((null==e||null==(g=e.value)?void 0:g.kind)!==t.x.APP_ROUTE)throw Error(`Invariant: app-route received invalid cache entry ${null==e||null==(h=e.value)?void 0:h.kind}`);V||b.setHeader("x-nextjs-cache",I?"REVALIDATED":e.isMiss?"MISS":e.isStale?"STALE":"HIT"),F&&b.setHeader("Cache-Control","private, no-cache, no-store, max-age=0, must-revalidate");let f=(0,o.G)(e.value.headers);V&&Q||f.delete(q.M),!e.cacheControl||b.getHeader("Cache-Control")||f.get("Cache-Control")||f.set("Cache-Control",(0,p.f)(e.cacheControl));let i=e.value.status||200,j=(0,n.f)(i)?null:e.value.body;await (0,m.f)(Y,Z,new Response(j,{headers:f,status:i}));return}catch(c){if(c instanceof r.NoFallbackError||await u.onRequestError(a,c,{routerKind:"App Router",routePath:O,routeType:"route",revalidateReason:(0,l.f)({isStaticGeneration:null!==R,isOnDemandRevalidate:I})},!1,H),Q)throw c;if(b.headersSent){if(e){let a=c instanceof Error?c:Error("Unknown app route error");e.recordException(a),e.setStatus({code:f.J.ERROR,message:a.message}),e.setAttribute("error.type",a.name)}b.writableEnded||b.destroyed||b.end()}else await (0,m.f)(Y,Z,new Response(null,{status:500}));return}finally{(()=>{if(!e)return;let a=b.statusCode;e.setAttributes({"http.status_code":a,"next.rsc":!1}),a&&a>=500&&(e.setStatus({code:f.J.ERROR}),e.setAttribute("error.type",a.toString()));let c=T.getRootSpanAttributes();if(!c)return;if(c.get("next.span_type")!==k.q.handleRequest)return console.warn(`Unexpected root span type '${c.get("next.span_type")}'. Please report this Next.js issue https://github.com/vercel/next.js`);let d=c.get("next.route")||O,g=`${S} ${d}`;e.setAttributes({"next.route":d,"http.route":d,"next.span_name":g}),e.updateName(g),y&&y!==e&&(y.setAttribute("http.route",d),y.updateName(g))})()}})(x)})(a,b,d,v,!1,w,x))},"patchFetch",0,function(){return(0,d.f)({workAsyncStorage:v,workUnitAsyncStorage:w})},"routeModule",0,u,"serverHooks",0,x,"workAsyncStorage",0,v,"workUnitAsyncStorage",0,w])},702141,a=>{var b=a.i(89171);a.i(284613);var c=a.i(826882);let d=`
const DROP_HEADERS = new Set([
  "host",
  "connection",
  "keep-alive",
  "proxy-authenticate",
  "proxy-authorization",
  "proxy-connection",
  "te",
  "trailer",
  "transfer-encoding",
  "upgrade",
  "content-length",
  "x-relay-target",
  "x-relay-path",
  "x-real-ip",
]);

export default {
  async fetch(request, env, ctx) {
    const target = request.headers.get("x-relay-target");
    const relayPath = request.headers.get("x-relay-path") || "/";
    
    if (!target) {
      return new Response(JSON.stringify({ error: "Missing x-relay-target header" }), {
        status: 400,
        headers: { "content-type": "application/json" },
      });
    }

    const targetUrl = target.replace(/\\/$/, "") + relayPath;
    const headers = new Headers();
    for (const [key, value] of request.headers) {
      const name = key.toLowerCase();
      if (DROP_HEADERS.has(name) || name.startsWith("cf-") || name.startsWith("x-forwarded-")) continue;
      headers.set(key, value);
    }

    const newRequestInit = {
      method: request.method,
      headers,
    };

    if (request.method !== "GET" && request.method !== "HEAD") {
      newRequestInit.body = request.body;
      newRequestInit.duplex = "half";
    }

    try {
      const response = await fetch(targetUrl, newRequestInit);
      return new Response(response.body, {
        status: response.status,
        headers: response.headers,
      });
    } catch (error) {
      return new Response(JSON.stringify({ error: error.message }), {
        status: 502,
        headers: { "content-type": "application/json" },
      });
    }
  },
};
`;a.s(["POST",0,async function(a){try{let e=await a.json(),f=e.accountId?.trim(),g=e.apiToken?.trim(),h=e.projectName?.trim()||`relay-${Date.now().toString(36)}`;if(!f||!g)return b.NextResponse.json({error:"Cloudflare Account ID and API Token are required"},{status:400});let i=`https://api.cloudflare.com/client/v4/accounts/${f}/workers/scripts/${h}`,j=new FormData;j.append("index.js",new Blob([d],{type:"application/javascript+module"}),"index.js"),j.append("metadata",new Blob([JSON.stringify({main_module:"index.js",compatibility_date:"2024-03-20",observability:{enabled:!0}})],{type:"application/json"}),"metadata.json");let k=await fetch(i,{method:"PUT",headers:{Authorization:`Bearer ${g}`},body:j});if(!k.ok){let a=await k.json().catch(()=>({}));return console.error("Cloudflare upload error:",a),b.NextResponse.json({error:a.errors?.[0]?.message||"Failed to upload Worker to Cloudflare"},{status:k.status})}let l=await fetch(`${i}/subdomain`,{method:"POST",headers:{Authorization:`Bearer ${g}`,"Content-Type":"application/json"},body:JSON.stringify({enabled:!0})});if(!l.ok){let a=await l.json().catch(()=>({}));console.error("Cloudflare subdomain enable error:",a)}let m="",n=await fetch(`https://api.cloudflare.com/client/v4/accounts/${f}/workers/subdomain`,{method:"GET",headers:{Authorization:`Bearer ${g}`,"Content-Type":"application/json"}});if(n.ok){let a=await n.json();a.result&&a.result.subdomain&&(m=`https://${h}.${a.result.subdomain}.workers.dev`)}if(!m)return b.NextResponse.json({error:"Worker deployed but failed to retrieve workers.dev subdomain. Make sure you have setup a workers.dev subdomain in Cloudflare Dashboard."},{status:400});let o=await (0,c.createProxyPool)({name:h,proxyUrl:m,type:"cloudflare",noProxy:"",isActive:!0,strictProxy:!1});return b.NextResponse.json({proxyPool:o,deployUrl:m},{status:201})}catch(a){return console.log("Error deploying Cloudflare relay:",a),b.NextResponse.json({error:a.message||"Deploy failed"},{status:500})}}])}];})()

//# sourceMappingURL=_0wjnuqec8gb20._.js.map