(()=>{"use strict";module.exports=[386471,a=>{var b=a.i(747909),c=a.i(174017),d=a.i(996250),e=a.i(759756),f=a.i(561916),g=a.i(174677),h=a.i(869741),i=a.i(316795),j=a.i(487718),k=a.i(995169),l=a.i(47587),m=a.i(666012),n=a.i(650304),o=a.i(570101),p=a.i(626937),q=a.i(10372),r=a.i(193695),s=a.i(509580);a.i(52474);var t=a.i(600220);let u=new b.AppRouteRouteModule({definition:{kind:c.f.APP_ROUTE,page:"/api/proxy-pools/netlify-deploy/route",pathname:"/api/proxy-pools/netlify-deploy",filename:"route",bundlePath:""},distDir:".next",relativeProjectDir:"",resolvedPagePath:"[project]/src/app/api/proxy-pools/netlify-deploy/route.js",nextConfigOutput:"standalone",userland:()=>a.r(870340),...{}}),{workAsyncStorage:v,workUnitAsyncStorage:w,serverHooks:x}=u;a.s(["handler",0,async function(a,b,d){d.requestMeta&&(0,e.R)(a,d.requestMeta),u.isDev&&(0,e.i)(a,"devRequestTimingInternalsEnd",process.hrtime.bigint());let v="/api/proxy-pools/netlify-deploy/route";v=v.replace(/\/index$/,"")||"/";let{instrumentation:w}=await u.ensureInstrumentation(a,{deferSpans:!0});return u.traceRequest(a,{tracer:(0,f.v)(),spanName:`${a.method||"GET"} ${v}`,httpTarget:a.url,instrumentation:w},(w,x)=>(async function(a,b,d,v,w,x,y){let z=await u.prepare(a,b,{srcPage:v,multiZoneDraftMode:w});if(!z)return b.statusCode=400,b.end("Bad Request"),null==d.waitUntil||d.waitUntil.call(d,Promise.resolve()),null;let{buildId:A,deploymentId:B,params:C,nextConfig:D,parsedUrl:E,isDraftMode:F,prerenderManifest:G,routerServerContext:H,isOnDemandRevalidate:I,revalidateOnlyGenerated:J,resolvedPathname:K,clientReferenceManifest:L,serverActionsManifest:M,previewProps:N}=z,O=(0,h.f)(v),P=!!G.routes[K]&&(u.isDev||(0,s.f)(K,u.cacheOwner,G.routes[K])),Q=!!(G.dynamicRoutes[O]||P);if(Q&&!F){let c=G.dynamicRoutes[O];if(c&&!1===c.fallback&&!P){if(D.adapterPath)return await (async()=>((null==H?void 0:H.render404)?await H.render404(a,b,E,!1):b.end("This page could not be found"),null))();throw new r.NoFallbackError}}let R=null;!Q||u.isDev||F||(R="/index"===(R=K)?"/":R),M&&L&&(0,g.f)({page:v,clientReferenceManifest:L,serverActionsManifest:M});let S=a.method||"GET",T=(0,f.v)(),U=!!(null==H?void 0:H.isWrappedByNextServer),V=!!(0,e.w)(a,"minimalMode"),W=(0,e.w)(a,"incrementalCache")||await u.getIncrementalCache(a,D,N,G,V);null==W||W.resetRequestCache(),globalThis.__incrementalCache=W;let X={params:C,previewProps:N,renderOpts:{experimental:{authInterrupts:!!D.experimental.authInterrupts,useCacheTimeout:D.experimental.useCacheTimeout,durableUseCacheEntries:!!D.experimental.durableUseCacheEntries},cacheComponents:!!D.cacheComponents,validationLevel:D.experimental.instantInsights.validationLevel,isDraftMode:F,incrementalCache:W,hmrRefreshHash:(0,e.w)(a,"hmrRefreshHash"),cacheLifeProfiles:D.cacheLife,staticPageGenerationTimeout:D.staticPageGenerationTimeout,waitUntil:d.waitUntil,onClose:a=>{b.closed?a():b.once("close",a)},onAfterTaskError:void 0},sharedContext:{buildId:A,deploymentId:B}},Y=new i.x(a),Z=new i.e(b),$=j.k.fromNodeNextRequest(Y,(0,j.t)(b)),_=async({previousCacheEntry:c})=>{try{if(!V&&I&&J&&!c)return b.statusCode=404,b.setHeader("x-nextjs-cache","REVALIDATED"),b.end("This page could not be found"),null;let e=null===R?await u.handle($,X):await u.prerender($,X);a.fetchMetrics=X.renderOpts.fetchMetrics;let f=X.renderOpts.pendingWaitUntil;f&&d.waitUntil&&(d.waitUntil(f),f=void 0);let g=X.renderOpts.collectedTags;if(!Q)return await (0,m.f)(Y,Z,e,f),null;{let a=await e.blob(),b=(0,o.S)(e.headers);g&&(b[q.M]=g),!b["content-type"]&&a.type&&(b["content-type"]=a.type);let c=void 0!==X.renderOpts.collectedRevalidate&&!(X.renderOpts.collectedRevalidate>=q.Q)&&X.renderOpts.collectedRevalidate,d=void 0===X.renderOpts.collectedExpire||X.renderOpts.collectedExpire>=q.Q?!1!==c&&c>0?D.expireTime:void 0:X.renderOpts.collectedExpire;return{value:{kind:t.x.APP_ROUTE,status:e.status,body:Buffer.from(await a.arrayBuffer()),headers:b},cacheControl:{revalidate:c,expire:d}}}}catch(b){throw(null==c?void 0:c.isStale)&&await u.onRequestError(a,b,{routerKind:"App Router",routePath:v,routeType:"route",revalidateReason:(0,l.f)({isStaticGeneration:null!==R,isOnDemandRevalidate:I})},!1,H),b}};U||void 0===a.url||null==x||x.setAttribute("http.target",a.url),await (async e=>{try{var g,h;let e=await u.handleResponse({req:a,nextConfig:D,cacheKey:R,routeKind:c.f.APP_ROUTE,isFallback:!1,previewProps:N,prerenderManifest:G,isRoutePPREnabled:!1,isOnDemandRevalidate:I,revalidateOnlyGenerated:J,responseGenerator:_,waitUntil:d.waitUntil,isMinimalMode:V});if(null!==e&&"error"in e)throw e.error;if(!Q)return;if((null==e||null==(g=e.value)?void 0:g.kind)!==t.x.APP_ROUTE)throw Error(`Invariant: app-route received invalid cache entry ${null==e||null==(h=e.value)?void 0:h.kind}`);V||b.setHeader("x-nextjs-cache",I?"REVALIDATED":e.isMiss?"MISS":e.isStale?"STALE":"HIT"),F&&b.setHeader("Cache-Control","private, no-cache, no-store, max-age=0, must-revalidate");let f=(0,o.G)(e.value.headers);V&&Q||f.delete(q.M),!e.cacheControl||b.getHeader("Cache-Control")||f.get("Cache-Control")||f.set("Cache-Control",(0,p.f)(e.cacheControl));let i=e.value.status||200,j=(0,n.f)(i)?null:e.value.body;await (0,m.f)(Y,Z,new Response(j,{headers:f,status:i}));return}catch(c){if(c instanceof r.NoFallbackError||await u.onRequestError(a,c,{routerKind:"App Router",routePath:O,routeType:"route",revalidateReason:(0,l.f)({isStaticGeneration:null!==R,isOnDemandRevalidate:I})},!1,H),Q)throw c;if(b.headersSent){if(e){let a=c instanceof Error?c:Error("Unknown app route error");e.recordException(a),e.setStatus({code:f.J.ERROR,message:a.message}),e.setAttribute("error.type",a.name)}b.writableEnded||b.destroyed||b.end()}else await (0,m.f)(Y,Z,new Response(null,{status:500}));return}finally{(()=>{if(!e)return;let a=b.statusCode;e.setAttributes({"http.status_code":a,"next.rsc":!1}),a&&a>=500&&(e.setStatus({code:f.J.ERROR}),e.setAttribute("error.type",a.toString()));let c=T.getRootSpanAttributes();if(!c)return;if(c.get("next.span_type")!==k.q.handleRequest)return console.warn(`Unexpected root span type '${c.get("next.span_type")}'. Please report this Next.js issue https://github.com/vercel/next.js`);let d=c.get("next.route")||O,g=`${S} ${d}`;e.setAttributes({"next.route":d,"http.route":d,"next.span_name":g}),e.updateName(g),y&&y!==e&&(y.setAttribute("http.route",d),y.updateName(g))})()}})(x)})(a,b,d,v,!1,w,x))},"patchFetch",0,function(){return(0,d.f)({workAsyncStorage:v,workUnitAsyncStorage:w})},"routeModule",0,u,"serverHooks",0,x,"workAsyncStorage",0,v,"workUnitAsyncStorage",0,w])},870340,a=>{var b=a.i(89171);a.i(284613);var c=a.i(826882),d=a.i(666680);let e="https://api.netlify.com/api/v1",f="relay",g=`exports.handler = async (event) => {
  const headers = {};
  for (const [k, v] of Object.entries(event.headers || {})) {
    headers[k.toLowerCase()] = v;
  }

  const target = headers["x-relay-target"];
  const relayPath = headers["x-relay-path"] || "/";

  if (!target) {
    return {
      statusCode: 400,
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ error: "Missing x-relay-target header" }),
    };
  }

  const targetUrl = target.replace(/\\/$/, "") + relayPath;
  const forwardHeaders = { ...event.headers };
  for (const k of Object.keys(forwardHeaders)) {
    const lower = k.toLowerCase();
    if (lower === "x-relay-target" || lower === "x-relay-path" || lower === "host") {
      delete forwardHeaders[k];
    }
  }

  try {
    const upstream = await fetch(targetUrl, {
      method: event.httpMethod,
      headers: forwardHeaders,
      body: event.httpMethod !== "GET" && event.httpMethod !== "HEAD" && event.body
        ? event.isBase64Encoded
          ? Buffer.from(event.body, "base64")
          : event.body
        : undefined,
    });
    // Lambda response body must be a string: returning the stream object
    // fails with cannot-unmarshal-object-into-Go-struct-field (live 502).
    // So buffer here: text for API payloads (JSON/SSE), base64 for binary.
    // Tradeoff vs the other relays: SSE arrives buffered, stays valid SSE.
    const responseHeaders = {};
    upstream.headers.forEach((value, key) => {
      responseHeaders[key] = value;
    });
    const contentType = upstream.headers.get("content-type") || "";
    const isText = new RegExp("^(text/|[^;]*json|[^;]*event-stream|[^;]*javascript|[^;]*xml|[^;]*urlencoded)", "i").test(contentType);
    const rawBody = await upstream.arrayBuffer();
    const responseBody = isText
      ? Buffer.from(rawBody).toString("utf8")
      : Buffer.from(rawBody).toString("base64");
    return {
      statusCode: upstream.status,
      headers: responseHeaders,
      body: responseBody,
      isBase64Encoded: !isText,
    };
  } catch (error) {
    return {
      statusCode: 502,
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ error: error.message || "Relay fetch failed" }),
    };
  }
};
`,h=`<!doctype html>
<html><head><meta charset="utf-8"><title>9Router Relay</title></head>
<body><p>9Router relay function lives at <code>/.netlify/functions/relay</code>.</p></body></html>
`,i=(()=>{let a=new Uint32Array(256);for(let b=0;b<256;b+=1){let c=b;for(let a=0;a<8;a+=1)c=1&c?0xedb88320^c>>>1:c>>>1;a[b]=c>>>0}return a})();function j(a){return{Authorization:`Bearer ${a}`,"User-Agent":"9Router"}}async function k(a,b){let c=await a.json().catch(()=>({}));return c.message||c.error||b}a.s(["POST",0,async function(a){try{var l;let m,n,o,p=await a.json(),q=p.netlifyToken?.trim?.()??p.netlifyToken,r=(l=p.projectName??p.siteName,(m="string"==typeof l?l.trim().toLowerCase():"")&&m.replace(/[^a-z0-9-]/g,"-").replace(/-+/g,"-").replace(/^-|-$/g,"")||`relay-${Date.now().toString(36)}`);if(!q)return b.NextResponse.json({error:"Netlify API token is required"},{status:400});let s={...j(q),"Content-Type":"application/json"},t=await fetch(`${e}/sites`,{method:"POST",headers:s,body:JSON.stringify({name:r})});if(!t.ok){let a=await k(t,"Failed to create Netlify site"),c=422===t.status?409:t.status,d=422===t.status?` Site name "${r}" is taken — choose a different name.`:"";return b.NextResponse.json({error:`${a}.${d}`},{status:c})}let u=await t.json(),v=u.id||u.site_id,w=u.ssl_url||u.url;if(!v||!w)return b.NextResponse.json({error:"Netlify site created but no site URL returned"},{status:502});let{zip:x,sha256:y}={zip:n=function(a){let b=new TextEncoder,c=[],d=[],e=0;for(let{name:f,data:g}of a){let a=b.encode(f),h=g instanceof Uint8Array?g:b.encode(String(g??"")),j=function(a){let b=0xffffffff;for(let c=0;c<a.length;c+=1)b=i[(b^a[c])&255]^b>>>8;return(0xffffffff^b)>>>0}(h),k=new DataView(new ArrayBuffer(30));k.setUint32(0,0x4034b50,!0),k.setUint16(4,20,!0),k.setUint16(6,2048,!0),k.setUint16(8,0,!0),k.setUint32(14,j,!0),k.setUint32(18,h.length,!0),k.setUint32(22,h.length,!0),k.setUint16(26,a.length,!0),c.push(Buffer.from(k.buffer),Buffer.from(a),Buffer.from(h));let l=new DataView(new ArrayBuffer(46));l.setUint32(0,0x2014b50,!0),l.setUint16(8,2048,!0),l.setUint16(10,0,!0),l.setUint32(16,j,!0),l.setUint32(20,h.length,!0),l.setUint32(24,h.length,!0),l.setUint16(28,a.length,!0),l.setUint32(42,e,!0),d.push(Buffer.from(l.buffer),Buffer.from(a)),e+=30+a.length+h.length}let f=e,g=d.reduce((a,b)=>a+b.length,0),h=new DataView(new ArrayBuffer(22));return h.setUint32(0,0x6054b50,!0),h.setUint16(8,a.length,!0),h.setUint16(10,a.length,!0),h.setUint32(12,g,!0),h.setUint32(16,f,!0),Buffer.concat([...c,...d,Buffer.from(h.buffer)])}([{name:`${f}.js`,data:new TextEncoder().encode(g)}]),sha256:(0,d.createHash)("sha256").update(n).digest("hex")},{content:z,sha1:A}={content:o=new TextEncoder().encode(h),sha1:(0,d.createHash)("sha1").update(o).digest("hex")},B=await fetch(`${e}/sites/${v}/deploys`,{method:"POST",headers:s,body:JSON.stringify({files:{"/index.html":A},functions:{[f]:y}})});if(!B.ok)return b.NextResponse.json({error:await k(B,"Failed to create Netlify deploy")},{status:B.status});let C=await B.json(),D=C.id;if(!D)return b.NextResponse.json({error:"Netlify deploy created but no deploy ID returned"},{status:502});let E=new Set(C.required||[]),F=new Set(C.required_functions||[]);if(E.has(A)){let a=await fetch(`${e}/deploys/${D}/files/index.html`,{method:"PUT",headers:{...j(q),"Content-Type":"application/octet-stream"},body:Buffer.from(z)});if(!a.ok)return b.NextResponse.json({error:await k(a,"Failed to upload site file to Netlify")},{status:a.status})}if(F.has(y)){let a=await fetch(`${e}/deploys/${D}/functions/${f}?runtime=js`,{method:"PUT",headers:{...j(q),"Content-Type":"application/octet-stream"},body:x});if(!a.ok)return b.NextResponse.json({error:await k(a,"Failed to upload relay function to Netlify")},{status:a.status})}await async function(a,b,c=fetch,d=12e4,f=3e3){let g=Date.now();for(;;){let h=await c(`${e}/deploys/${a}`,{headers:j(b)}),i=await h.json().catch(()=>({}));if("ready"===i.state)return i;if("error"===i.state)throw Error(i.error_message||"Netlify deploy failed");if(Date.now()-g>d)throw Error("Netlify deploy timed out");await new Promise(a=>setTimeout(a,f))}}(D,q);let G=`${String(w||"").replace(/\/$/,"")}/.netlify/functions/relay`,H=await (0,c.createProxyPool)({name:r,proxyUrl:G,type:"netlify",noProxy:"",isActive:!0,strictProxy:!1});return b.NextResponse.json({proxyPool:H,deployUrl:G},{status:201})}catch(a){return console.log("Error deploying Netlify relay:",a),b.NextResponse.json({error:a.message||"Deploy failed"},{status:500})}}],870340)}];})()

//# sourceMappingURL=_0hd-d9c58-uul._.js.map