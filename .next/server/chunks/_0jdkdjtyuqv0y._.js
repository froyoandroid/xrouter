(()=>{"use strict";module.exports=[631494,a=>{var b=a.i(747909),c=a.i(174017),d=a.i(996250),e=a.i(759756),f=a.i(561916),g=a.i(174677),h=a.i(869741),i=a.i(316795),j=a.i(487718),k=a.i(995169),l=a.i(47587),m=a.i(666012),n=a.i(650304),o=a.i(570101),p=a.i(626937),q=a.i(10372),r=a.i(193695),s=a.i(509580);a.i(52474);var t=a.i(600220);let u=new b.AppRouteRouteModule({definition:{kind:c.f.APP_ROUTE,page:"/api/usage/[connectionId]/zcode-bridge/route",pathname:"/api/usage/[connectionId]/zcode-bridge",filename:"route",bundlePath:""},distDir:".next",relativeProjectDir:"",resolvedPagePath:"[project]/src/app/api/usage/[connectionId]/zcode-bridge/route.js",nextConfigOutput:"standalone",userland:()=>a.r(894076),...{}}),{workAsyncStorage:v,workUnitAsyncStorage:w,serverHooks:x}=u;a.s(["handler",0,async function(a,b,d){d.requestMeta&&(0,e.R)(a,d.requestMeta),u.isDev&&(0,e.i)(a,"devRequestTimingInternalsEnd",process.hrtime.bigint());let v="/api/usage/[connectionId]/zcode-bridge/route";v=v.replace(/\/index$/,"")||"/";let{instrumentation:w}=await u.ensureInstrumentation(a,{deferSpans:!0});return u.traceRequest(a,{tracer:(0,f.v)(),spanName:`${a.method||"GET"} ${v}`,httpTarget:a.url,instrumentation:w},(w,x)=>(async function(a,b,d,v,w,x,y){let z=await u.prepare(a,b,{srcPage:v,multiZoneDraftMode:w});if(!z)return b.statusCode=400,b.end("Bad Request"),null==d.waitUntil||d.waitUntil.call(d,Promise.resolve()),null;let{buildId:A,deploymentId:B,params:C,nextConfig:D,parsedUrl:E,isDraftMode:F,prerenderManifest:G,routerServerContext:H,isOnDemandRevalidate:I,revalidateOnlyGenerated:J,resolvedPathname:K,clientReferenceManifest:L,serverActionsManifest:M,previewProps:N}=z,O=(0,h.f)(v),P=!!G.routes[K]&&(u.isDev||(0,s.f)(K,u.cacheOwner,G.routes[K])),Q=!!(G.dynamicRoutes[O]||P);if(Q&&!F){let c=G.dynamicRoutes[O];if(c&&!1===c.fallback&&!P){if(D.adapterPath)return await (async()=>((null==H?void 0:H.render404)?await H.render404(a,b,E,!1):b.end("This page could not be found"),null))();throw new r.NoFallbackError}}let R=null;!Q||u.isDev||F||(R="/index"===(R=K)?"/":R),M&&L&&(0,g.f)({page:v,clientReferenceManifest:L,serverActionsManifest:M});let S=a.method||"GET",T=(0,f.v)(),U=!!(null==H?void 0:H.isWrappedByNextServer),V=!!(0,e.w)(a,"minimalMode"),W=(0,e.w)(a,"incrementalCache")||await u.getIncrementalCache(a,D,N,G,V);null==W||W.resetRequestCache(),globalThis.__incrementalCache=W;let X={params:C,previewProps:N,renderOpts:{experimental:{authInterrupts:!!D.experimental.authInterrupts,useCacheTimeout:D.experimental.useCacheTimeout,durableUseCacheEntries:!!D.experimental.durableUseCacheEntries},cacheComponents:!!D.cacheComponents,validationLevel:D.experimental.instantInsights.validationLevel,isDraftMode:F,incrementalCache:W,hmrRefreshHash:(0,e.w)(a,"hmrRefreshHash"),cacheLifeProfiles:D.cacheLife,staticPageGenerationTimeout:D.staticPageGenerationTimeout,waitUntil:d.waitUntil,onClose:a=>{b.closed?a():b.once("close",a)},onAfterTaskError:void 0},sharedContext:{buildId:A,deploymentId:B}},Y=new i.x(a),Z=new i.e(b),$=j.k.fromNodeNextRequest(Y,(0,j.t)(b)),_=async({previousCacheEntry:c})=>{try{if(!V&&I&&J&&!c)return b.statusCode=404,b.setHeader("x-nextjs-cache","REVALIDATED"),b.end("This page could not be found"),null;let e=null===R?await u.handle($,X):await u.prerender($,X);a.fetchMetrics=X.renderOpts.fetchMetrics;let f=X.renderOpts.pendingWaitUntil;f&&d.waitUntil&&(d.waitUntil(f),f=void 0);let g=X.renderOpts.collectedTags;if(!Q)return await (0,m.f)(Y,Z,e,f),null;{let a=await e.blob(),b=(0,o.S)(e.headers);g&&(b[q.M]=g),!b["content-type"]&&a.type&&(b["content-type"]=a.type);let c=void 0!==X.renderOpts.collectedRevalidate&&!(X.renderOpts.collectedRevalidate>=q.Q)&&X.renderOpts.collectedRevalidate,d=void 0===X.renderOpts.collectedExpire||X.renderOpts.collectedExpire>=q.Q?!1!==c&&c>0?D.expireTime:void 0:X.renderOpts.collectedExpire;return{value:{kind:t.x.APP_ROUTE,status:e.status,body:Buffer.from(await a.arrayBuffer()),headers:b},cacheControl:{revalidate:c,expire:d}}}}catch(b){throw(null==c?void 0:c.isStale)&&await u.onRequestError(a,b,{routerKind:"App Router",routePath:v,routeType:"route",revalidateReason:(0,l.f)({isStaticGeneration:null!==R,isOnDemandRevalidate:I})},!1,H),b}};U||void 0===a.url||null==x||x.setAttribute("http.target",a.url),await (async e=>{try{var g,h;let e=await u.handleResponse({req:a,nextConfig:D,cacheKey:R,routeKind:c.f.APP_ROUTE,isFallback:!1,previewProps:N,prerenderManifest:G,isRoutePPREnabled:!1,isOnDemandRevalidate:I,revalidateOnlyGenerated:J,responseGenerator:_,waitUntil:d.waitUntil,isMinimalMode:V});if(null!==e&&"error"in e)throw e.error;if(!Q)return;if((null==e||null==(g=e.value)?void 0:g.kind)!==t.x.APP_ROUTE)throw Error(`Invariant: app-route received invalid cache entry ${null==e||null==(h=e.value)?void 0:h.kind}`);V||b.setHeader("x-nextjs-cache",I?"REVALIDATED":e.isMiss?"MISS":e.isStale?"STALE":"HIT"),F&&b.setHeader("Cache-Control","private, no-cache, no-store, max-age=0, must-revalidate");let f=(0,o.G)(e.value.headers);V&&Q||f.delete(q.M),!e.cacheControl||b.getHeader("Cache-Control")||f.get("Cache-Control")||f.set("Cache-Control",(0,p.f)(e.cacheControl));let i=e.value.status||200,j=(0,n.f)(i)?null:e.value.body;await (0,m.f)(Y,Z,new Response(j,{headers:f,status:i}));return}catch(c){if(c instanceof r.NoFallbackError||await u.onRequestError(a,c,{routerKind:"App Router",routePath:O,routeType:"route",revalidateReason:(0,l.f)({isStaticGeneration:null!==R,isOnDemandRevalidate:I})},!1,H),Q)throw c;if(b.headersSent){if(e){let a=c instanceof Error?c:Error("Unknown app route error");e.recordException(a),e.setStatus({code:f.J.ERROR,message:a.message}),e.setAttribute("error.type",a.name)}b.writableEnded||b.destroyed||b.end()}else await (0,m.f)(Y,Z,new Response(null,{status:500}));return}finally{(()=>{if(!e)return;let a=b.statusCode;e.setAttributes({"http.status_code":a,"next.rsc":!1}),a&&a>=500&&(e.setStatus({code:f.J.ERROR}),e.setAttribute("error.type",a.toString()));let c=T.getRootSpanAttributes();if(!c)return;if(c.get("next.span_type")!==k.q.handleRequest)return console.warn(`Unexpected root span type '${c.get("next.span_type")}'. Please report this Next.js issue https://github.com/vercel/next.js`);let d=c.get("next.route")||O,g=`${S} ${d}`;e.setAttributes({"next.route":d,"http.route":d,"next.span_name":g}),e.updateName(g),y&&y!==e&&(y.setAttribute("http.route",d),y.updateName(g))})()}})(x)})(a,b,d,v,!1,w,x))},"patchFetch",0,function(){return(0,d.f)({workAsyncStorage:v,workUnitAsyncStorage:w})},"routeModule",0,u,"serverHooks",0,x,"workAsyncStorage",0,v,"workUnitAsyncStorage",0,w])},894076,a=>{a.i(684843);var b=a.i(284904);a.s(["GET",0,async function(a,{params:c}){let{connectionId:d}=await c,e=null;if(d&&"undefined"!==d&&"null"!==d&&"default"!==d&&(e=await (0,b.getProviderConnectionById)(d)),!e){let a=await (0,b.getProviderConnections)();e=a.find(a=>("glm"===a.provider||"zai-web"===a.provider)&&a.providerSpecificData?.zcodeJwtToken)||a.find(a=>"glm"===a.provider)||a.find(a=>"zai-web"===a.provider)||null}if(!e)return new Response('<!DOCTYPE html><html><body style="background:#0b0f17;color:#fff;font-family:sans-serif;padding:40px;text-align:center;"><h2>Connection Not Found</h2><p>GLM connection ID is invalid or was removed.</p></body></html>',{status:404,headers:{"Content-Type":"text/html; charset=utf-8"}});let f=String(e.email||e.name||"GLM Account").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;"),g=e.providerSpecificData?.zcodeJwtToken||e.providerSpecificData?.zaiBusinessToken||"",h=e.accessToken||e.apiKey||e.providerSpecificData?.zaiBusinessToken||"",i=`localStorage.setItem('zcodejwttoken', '${g}');
localStorage.setItem('oauth:zai:access_token', '${h}');
localStorage.setItem('oauth:active_provider', 'zai');
location.reload();`;return new Response(`<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>ZCode Web Claim Launcher - ${f}</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      background: #0B0F17;
      color: #E2E8F0;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
      min-height: 100vh;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 20px 16px;
    }
    .card {
      width: 100%;
      max-width: 500px;
      background: #151D2C;
      border: 1px solid #233045;
      border-radius: 16px;
      padding: 24px;
      box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.5);
    }
    .header {
      margin-bottom: 18px;
    }
    .badge {
      display: inline-block;
      font-size: 11px;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      padding: 3px 8px;
      background: rgba(59, 130, 246, 0.15);
      color: #60A5FA;
      border-radius: 6px;
      margin-bottom: 6px;
    }
    h1 {
      font-size: 18px;
      font-weight: 700;
      color: #F8FAFC;
    }
    .account {
      font-size: 12px;
      color: #94A3B8;
      margin-top: 2px;
      font-family: monospace;
    }
    .alert-box {
      font-size: 12px;
      color: #CBD5E1;
      line-height: 1.5;
      margin-bottom: 18px;
      background: rgba(59, 130, 246, 0.08);
      border-left: 3px solid #3B82F6;
      padding: 10px 12px;
      border-radius: 4px;
    }
    .step-box {
      background: #0F1622;
      border: 1px solid #233045;
      border-radius: 12px;
      padding: 14px;
      margin-bottom: 14px;
    }
    .step-header {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-bottom: 8px;
    }
    .step-num {
      width: 22px;
      height: 22px;
      border-radius: 50%;
      background: #2563EB;
      color: #FFF;
      font-size: 12px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: bold;
      shrink: 0;
    }
    .step-title {
      font-size: 13px;
      font-weight: 600;
      color: #F1F5F9;
    }
    .step-desc {
      font-size: 12px;
      color: #94A3B8;
      line-height: 1.4;
      margin-bottom: 10px;
    }
    .btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      width: 100%;
      padding: 10px 16px;
      border-radius: 8px;
      font-size: 13px;
      font-weight: 600;
      cursor: pointer;
      text-decoration: none;
      transition: all 0.15s ease;
      border: none;
    }
    .btn-primary {
      background: #2563EB;
      color: #FFF;
    }
    .btn-primary:hover {
      background: #1D4ED8;
    }
    .btn-green {
      background: #059669;
      color: #FFF;
    }
    .btn-green:hover {
      background: #047857;
    }
    .btn-secondary {
      background: #1E293B;
      color: #E2E8F0;
      border: 1px solid #334155;
    }
    .btn-secondary:hover {
      background: #334155;
    }
    .divider {
      text-align: center;
      font-size: 11px;
      color: #64748B;
      margin: 16px 0 12px;
      position: relative;
    }
    .divider::before, .divider::after {
      content: "";
      position: absolute;
      top: 50%;
      width: 38%;
      height: 1px;
      background: #233045;
    }
    .divider::before { left: 0; }
    .divider::after { right: 0; }
    .toast {
      font-size: 11px;
      color: #10B981;
      text-align: center;
      margin-top: 6px;
      min-height: 16px;
    }
  </style>
</head>
<body>
  <div class="card">
    <div class="header">
      <span class="badge">ZCode Web Claim</span>
      <h1>Klaim Voucher ZCode di Browser</h1>
      <div class="account">${f}</div>
    </div>

    <div class="alert-box">
      Halaman Rewards ZCode memerlukan sesi login di browser kamu. Ikuti 2 langkah mudah di bawah untuk membukanya langsung:
    </div>

    <!-- Step 0: Auto Traceless Captcha Solver -->
    <div class="step-box" style="border: 1px solid #10B981; background: rgba(16, 185, 129, 0.05);">
      <div class="step-header">
        <span class="step-num" style="background: #10B981;">⚡</span>
        <span class="step-title" style="color: #34D399;">1-Click Auto Claim (Bypass Aliyun Traceless Captcha)</span>
      </div>
      <p class="step-desc">
        Verifikasi berlangsung di background browser kamu tanpa puzzle geser manual:
      </p>
      <div id="captcha-element"></div>
      <button type="button" id="btnAutoClaim" class="btn btn-green" onclick="startOneClickClaim()">
        Klaim Semua Gift Voucher (300M / 500M)
      </button>
      <div id="claimStatus" style="font-size: 11px; margin-top: 8px; text-align: center; color: #94A3B8;"></div>
    </div>

    <!-- Step 1 -->
    <div class="step-box">
      <div class="step-header">
        <span class="step-num">1</span>
        <span class="step-title">Login ke ZCode (Satu Kali)</span>
      </div>
      <p class="step-desc">
        Buka halaman login ZCode di bawah, lalu klik tombol <b>"Continue with Z.ai"</b> menggunakan akun yang sama:
      </p>
      <a href="https://zcode.z.ai/en/login" target="_blank" rel="noopener noreferrer" class="btn btn-primary">
        Buka Login ZCode Web
      </a>
    </div>

    <div class="divider">PENGGUNA PC / LAPTOP</div>

    <div style="background:#0F1622;border:1px solid #233045;border-radius:10px;padding:12px;">
      <p style="font-size:11px;color:#94A3B8;margin-bottom:8px;">
        Jika di PC/Laptop, kamu bisa langsung bypass login dengan paste script token di Console (F12):
      </p>
      <button type="button" class="btn btn-secondary" onclick="copyConsoleSnippet()">
        Salin Script Console (F12)
      </button>
      <div class="toast" id="toastMsg"></div>
    </div>
  </div>

  <script src="https://o.alicdn.com/captcha-frontend/aliyunCaptcha/AliyunCaptcha.js"></script>
  <script>
    const consoleSnippet = ${JSON.stringify(i)};
    const connectionId = ${JSON.stringify(d)};

    let aliyunCaptchaInstance = null;

    async function initTraceless() {
      if (!window.initAliyunCaptcha) return;
      try {
        window.initAliyunCaptcha({
          SceneId: "11xygtvd",
          prefix: "no8xfe",
          mode: "popup",
          element: "#captcha-element",
          button: "#btnAutoClaim",
          captchaVerifyCallback: async function(captchaVerifyParam) {
            const statusEl = document.getElementById("claimStatus");
            statusEl.textContent = "Captcha lolos! Mengklaim ke server ZCode...";
            statusEl.style.color = "#34D399";
            try {
              const res = await fetch("/api/usage/" + connectionId + "/glm-claim", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                  action: "claim_auto",
                  captchaVerifyParam: captchaVerifyParam,
                  captchaRegion: "sgp"
                })
              });
              const data = await res.json();
              if (data.success || data.code === "SUCCESS" || data.ok) {
                statusEl.textContent = "BERHASIL KLAIM! " + (data.message || "Voucher aktif.");
                statusEl.style.color = "#10B981";
              } else {
                statusEl.textContent = "Klaim selesai: " + (data.message || data.error || JSON.stringify(data));
                statusEl.style.color = "#F59E0B";
              }
            } catch (err) {
              statusEl.textContent = "Gagal memanggil endpoint klaim: " + err.message;
              statusEl.style.color = "#EF4444";
            }
          },
          onBizResultCallback: function() {},
          getInstance: function(instance) {
            aliyunCaptchaInstance = instance;
          },
          region: "sgp",
          language: "en"
        });
      } catch (e) {
        console.warn("AliyunCaptcha init error:", e);
      }
    }

    function startOneClickClaim() {
      const statusEl = document.getElementById("claimStatus");
      statusEl.textContent = "Menghubungi engine Aliyun Captcha...";
      statusEl.style.color = "#60A5FA";
      if (!aliyunCaptchaInstance) {
        initTraceless();
      }
    }

    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", initTraceless);
    } else {
      initTraceless();
    }

    function copyConsoleSnippet() {
      navigator.clipboard.writeText(consoleSnippet).then(() => {
        showToast("Script Console disalin! Buka tab ZCode, tekan F12 -> Console -> Paste & Enter.");
      }).catch(() => {
        fallbackCopy(consoleSnippet);
      });
    }

    function showToast(msg) {
      const el = document.getElementById("toastMsg");
      el.textContent = msg;
      setTimeout(() => { el.textContent = ""; }, 4000);
    }

    function fallbackCopy(text) {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      showToast("Berhasil disalin ke clipboard!");
    }
  </script>
</body>
</html>`,{status:200,headers:{"Content-Type":"text/html; charset=utf-8","Cache-Control":"no-store, no-cache, must-revalidate"}})}])}];})()

//# sourceMappingURL=_0jdkdjtyuqv0y._.js.map