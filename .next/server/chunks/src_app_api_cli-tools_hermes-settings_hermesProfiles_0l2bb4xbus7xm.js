module.exports=[362565,497203,a=>{"use strict";var b=a.i(924868),c=a.i(814747),d=a.i(446786);let e=/^model:[ \t]*\r?\n((?:[ \t]+.*\r?\n?|[ \t]*\r?\n)*)/m,f=/^model:[ \t]*[^\r\n]*\r?\n?/m,g=/^delegation:[ \t]*\r?\n((?:[ \t]+.*\r?\n?|[ \t]*\r?\n)*)/m,h=/^auxiliary:[ \t]*\r?\n((?:(?:[ \t]+.*\r?\n?)|(?:[ \t]*\r?\n))*)/m,i=a=>RegExp(`^  ${a}:[ \\t]*\\r?\\n(?:(?:[ \\t]{4,}.*\\r?\\n?)|(?:[ \\t]*\\r?\\n))*`,"m"),j=a=>b=>{let c=a.match(RegExp(`^[ \\t]+${b}:[ \\t]*["']?([^"'\\r\\n]+)["']?`,"m"));return c?c[1].trim():null},k=a=>{let b=a.match(e);if(!b)return null;let c=j(b[1]||"");return{default:c("default"),provider:c("provider"),base_url:c("base_url"),api_key:c("api_key")}},l=a=>{let b,c=a.match(h);if(!c)return{};let d={},e=/^  ([A-Za-z0-9_]+):[ \t]*\r?\n((?:(?:[ \t]{4,}.*\r?\n?)|(?:[ \t]*\r?\n))*)/gm;for(;b=e.exec(c[1]);){let a=j(b[2]);d[b[1]]={model:a("model"),provider:a("provider"),base_url:a("base_url")}}return d},m=a=>{let b=a.match(g);if(!b)return null;let c=j(b[1]||"");return{model:c("model"),provider:c("provider"),base_url:c("base_url")}},n=a=>!!a?.base_url&&"custom"===a.provider&&/localhost|127\.0\.0\.1|0\.0\.0\.0/.test(a.base_url),o=/^stt:[ \t]*\r?\n((?:[ \t]+.*\r?\n?|[ \t]*\r?\n)*)/m,p=a=>RegExp(`^  ${a}:[ \\t]*\\r?\\n((?:(?:[ \\t]{4,}.*\\r?\\n?)|(?:[ \\t]*\\r?\\n))*)`,"m"),q="${OPENAI_API_KEY}",r=a=>a.replace(/^[ \t]*["']|["'][ \t]*$/g,"").trim(),s=(a,b,c)=>{let d=RegExp(`^  ${b}:[^\\r\\n]*`,"m");if(d.test(a))return a.replace(d,`  ${b}: ${c}`);let e=`  ${b}: ${c}
`;return a.length>0&&!a.endsWith("\n")?`${a}
${e}`:`${a}${e}`},t=(a,b,c)=>{let d=a.match(p("openai"));if(!d){let d=`  openai:
    ${b}: ${c}
`;return a.length>0&&!a.endsWith("\n")?`${a}
${d}`:`${a}${d}`}let e=RegExp(`^ {4}${b}:[^\\r\\n]*`,"m"),f=e.test(d[1])?d[1].replace(e,`    ${b}: ${c}`):d[1].endsWith("\n")||0===d[1].length?`${d[1]}    ${b}: ${c}
`:`${d[1]}
    ${b}: ${c}
`;return a.replace(p("openai"),`  openai:
${f}`)};a.s(["A",0,a=>e.test(a)?a.replace(e,"").replace(/^\n+/,""):f.test(a)?a.replace(f,"").replace(/^\n+/,""):a,"C",0,k,"D",0,a=>{let b=a.match(o);if(!b)return null;let c=(b[1]||"").split(/\r?\n/),d={},e={},f=null;for(let a of c)if(/^  \S/.test(a)){let b=a.match(/^  ([A-Za-z0-9_]+):[ \t]*(.*)$/);f=null,b&&""!==b[2]?d[b[1]]=r(b[2]):b&&(f=b[1])}else if("openai"===f&&/^ {4,}\S/.test(a)){let b=a.match(/^ {4,}([A-Za-z0-9_]+):[ \t]*(.*)$/);b&&""!==b[2]&&(e[b[1]]=r(b[2]))}return{enabled:d.enabled??null,provider:d.provider??null,model:e.model??null,base_url:e.base_url??null,api_key:e.api_key??null}},"E",0,(a,b,c)=>{let d=a.match(o)?.[1]??null;if(null===d){let d=0===a.length?"":a.endsWith("\n")?a:`${a}
`;return`${d}${`stt:
  enabled: true
  provider: "openai"
  openai:
    model: "${b}"
    base_url: "${c}"
    api_key: ${q}
`}`}return d=s(d,"enabled","true"),d=t(d=s(d,"provider",'"openai"'),"model",`"${b}"`),d=t(d,"base_url",`"${c}"`),d=t(d,"api_key",q),a.replace(o,`stt:
${d}`)},"G",0,l,"N",0,(a,b)=>{let c=a.match(h);if(!c)return a;let d=c[1].replace(i(b),"");return""===d.trim()?a.replace(h,""):a.replace(h,`auxiliary:
${d}`)},"U",0,(a,b,c)=>{let d=RegExp(`^${b}=.*$`,"m"),e=`${b}=${c}`;return d.test(a)?a.replace(d,e):a.length>0&&!a.endsWith("\n")?`${a}
${e}
`:`${a}${e}
`},"X",0,(a,b)=>e.test(a)?a.replace(e,b):f.test(a)?a.replace(f,b):a.length>0?`${b}
${a}`:b,"b",0,a=>a?.provider==="custom","d",0,a=>a?.provider==="openai"&&!!a?.base_url&&a?.api_key===q,"e",0,(a,b)=>g.test(a)?a.replace(g,b):a.endsWith("\n")||0===a.length?`${a}${b}`:`${a}
${b}`,"i",0,(a,b)=>`delegation:
  model: "${a}"
  provider: "custom"
  base_url: "${b}"
  api_key: $\{OPENAI_API_KEY}
`,"m",0,a=>a.replace(g,""),"p",0,n,"q",0,a=>{let b=a.match(o);if(!b)return a;let c=b[1]||"",d=(c=(c=c.replace(/^  enabled:[ \t]*["']?true["']?[ \t]*\r?\n?/m,"")).replace(/^  provider:[ \t]*["']?openai["']?[ \t]*\r?\n?/m,"")).match(p("openai"));if(d){let a=d[1]||"";for(let b of["model","base_url","api_key"])a=a.replace(RegExp(`^ {4}${b}:[^\\r\\n]*\\r?\\n?`,"m"),"");c=c.replace(p("openai"),""===a.trim()?"":`  openai:
${a}`)}return""===c.trim()?a.replace(o,"").replace(/^\n+/,""):a.replace(o,`stt:
${c}`)},"r",0,(a,b,c)=>{let d=i(b),e=a.match(h);if(!e){let b=`auxiliary:
${c}`;return a.endsWith("\n")||0===a.length?`${a}${b}`:`${a}
${b}`}let f=d.test(e[1])?e[1].replace(d,c):`${e[1]}${c}`;return a.replace(h,`auxiliary:
${f}`)},"s",0,(a,b,c)=>`  ${a}:
    provider: "custom"
    model: "${b}"
    base_url: "${c}"
    api_key: $\{OPENAI_API_KEY}
`,"t",0,m,"z",0,(a,b)=>`model:
  default: "${a}"
  provider: "custom"
  base_url: "${b}"
  api_key: $\{OPENAI_API_KEY}
`],497203);let u=/^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$/,v=["config.yaml",".env","SOUL.md","profile.yaml","auth.json","state.db"],w=a=>a||c.default.join(d.default.homedir(),".hermes"),x=a=>c.default.join(w(a),"profiles"),y=a=>"string"==typeof a&&u.test(a)&&"default"!==a.toLowerCase(),z=async a=>{for(let d of v)try{return await b.default.stat(c.default.join(a,d)),!0}catch{}return!1},A=async a=>{try{return await b.default.readFile(a,"utf-8")}catch(a){if("ENOENT"===a.code)return"";throw a}},B=async(a,b,d)=>{let e,f=c.default.join(b,"config.yaml"),g=await A(f),h=k(g),i=m(g),j=l(g),o=(e=(await A(c.default.join(b,"profile.yaml"))).match(/^display_name:[ \t]*["']?([^"'\r\n]+)["']?/m))?e[1].trim():null;return{name:a,dir:b,isDefault:d,displayName:o,command:d?"hermes":`hermes -p ${a}`,alias:d?null:a,model:h?.default||null,baseUrl:h?.base_url||null,has9Router:n(h)||n(i)||Object.values(j).some(n)}};a.s(["M",0,(a,b)=>{let d=w(b),e="string"==typeof a?a.trim():"";if(!e||"default"===e)return{name:"default",dir:d,configPath:c.default.join(d,"config.yaml"),envPath:c.default.join(d,".env"),isDefault:!0};if(!y(e))throw Error("Invalid Hermes profile name (letters, digits, - and _ only, max 64 chars)");let f=c.default.resolve(x(d)),g=c.default.resolve(c.default.join(f,e));if(g!==f&&!g.startsWith(f+c.default.sep))throw Error("Invalid Hermes profile path");return{name:e,dir:g,configPath:c.default.join(g,"config.yaml"),envPath:c.default.join(g,".env"),isDefault:!1}},"Q",0,async a=>{try{return(await b.default.stat(a)).isDirectory()}catch{return!1}},"z",0,async a=>{let d=w(a),e=[await B("default",d,!0)],f=[];try{f=await b.default.readdir(x(d),{withFileTypes:!0})}catch(a){if("ENOENT"!==a.code)throw a;return e}for(let a of f.filter(a=>a.isDirectory()).map(a=>a.name).filter(a=>y(a)).sort((a,b)=>a.localeCompare(b))){let b=c.default.join(d,"profiles",a);await z(b)&&e.push(await B(a,b,!1))}return e}],362565)}];

//# sourceMappingURL=src_app_api_cli-tools_hermes-settings_hermesProfiles_0l2bb4xbus7xm.js.map