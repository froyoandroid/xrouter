module.exports=[69986,a=>{"use strict";var b=a.i(745015),c=a.i(89171),d=a.i(713214),e=a.i(924868),f=a.i(814747),g=a.i(446786),h=a.i(640056),i=a.i(195975);let j="xrouter",k=()=>f.default.join(g.default.homedir(),".omp","agent"),l=()=>f.default.join(k(),"agent.db"),m=()=>f.default.join(k(),"models.yml"),n=async()=>{try{return await e.default.readFile(m(),"utf-8")}catch{return""}};async function o(a){try{var b;if(!await (async()=>(0,h.g)("omp",{candidates:[l(),m()]}))())return c.NextResponse.json({installed:!1,config:null,message:"Oh My Pi is not installed"});let d=!!(b=await n())&&(b.includes("xrouter:")||b.includes("localhost:20128"));if((0,h.W)(a))return c.NextResponse.json({installed:!0,hasXRouter:d});return c.NextResponse.json({installed:!0,hasXRouter:d,configPath:m()})}catch(a){return c.NextResponse.json({error:{message:a.message}},{status:500})}}async function p(b){let f;try{f=await b.json()}catch{return c.NextResponse.json({error:{message:"Invalid JSON body"}},{status:400})}try{let b,{baseUrl:g,apiKey:h}=f||{};if(!g)return c.NextResponse.json({error:{message:"baseUrl is required"}},{status:400});await e.default.mkdir(k(),{recursive:!0});let i=await (0,d.f)(h),o=await n(),p=(b=g.endsWith("/v1")?g:`${g}/v1`,`  ${j}:
    baseUrl: ${b}
    apiKey: ${i||""}
    api: openai-completions
    authHeader: true
    disableStrictTools: true
    discovery:
      type: proxy`),q=RegExp(`\\s*${j}:[\\s\\S]*?(?=\\n\\s*\\w+:|$)`,"g");o=(o=o.replace(q,"")).trim()?o.includes("providers:")?o.replace(/providers:/,`providers:
${p}`):`${o.trim()}

providers:
${p}
`:`providers:
${p}
`,await e.default.writeFile(m(),o,"utf-8");try{let b;try{let c=await a.A(805171);b=c.default||c}catch{}if(b){let a=l(),c=new b(a);c.prepare("DELETE FROM auth_credentials WHERE provider = ?").run(j),c.prepare("INSERT INTO auth_credentials (provider, credential_type, data, disabled_cause, identity_key, created_at, updated_at) VALUES (?, ?, ?, NULL, NULL, ?, ?)").run(j,"api_key",JSON.stringify({apiKey:i,baseUrl:g}),Math.floor(Date.now()/1e3),Math.floor(Date.now()/1e3)),c.close()}}catch{}return c.NextResponse.json({success:!0,message:"Oh My Pi settings applied! Run 'omp' and all X Router models appear under xrouter in /model.",configPath:m()})}catch(a){return c.NextResponse.json({error:{message:a.message}},{status:500})}}async function q(){try{let a=await n(),b=RegExp(`\\s*${j}:[\\s\\S]*?(?=\\n\\s*\\w+:|$)`,"g");return a=a.replace(b,""),"providers:"===a.trim()?await e.default.rm(m(),{force:!0}):await e.default.writeFile(m(),a,"utf-8"),c.NextResponse.json({success:!0,message:"X Router removed from Oh My Pi"})}catch(a){return c.NextResponse.json({error:{message:a.message}},{status:500})}}(0,i.ensureServerEntryExports)([o,p,q]),(0,b.registerServerReference)(o,"40f628b41113770736bee6c7113c41426129edbe8a",null),(0,b.registerServerReference)(p,"4063cbdcce492bccd84674a973027fac30964c19f5",null),(0,b.registerServerReference)(q,"00a23078ff7bca0b9d925272039d7f2809cfe73ab2",null),a.s(["DELETE",0,q,"GET",0,o,"POST",0,p])}];

//# sourceMappingURL=src_app_api_cli-tools_omp-settings_route_0pmezzfymo88e.js.map