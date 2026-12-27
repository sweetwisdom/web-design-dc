import{t as a,b as bn,e as o,r as mn,a as ze,c as Wt,i as M,f as si,d as li,g as Zt,h as $e,j as di,n as ci,k as pi,l as Q,s as fi}from"./prompts-BtLhUuJt.js";import{zipSync as ui,strToU8 as xt}from"./browser-CPipGII5.js";const Qt=16e4,gi=8*1024*1024,hi=24*1024*1024,bi=2e3,wn=gi+Math.ceil(hi/3)*4+bi*256,mi=/^\[([a-z_]+)\]\s*/;function wi(e,t){const n=mi.exec(t.trim()),i=n?.[1],r=n?t.trim().slice(n[0].length).trim():t.trim();switch(i){case"no_agent":return a("errNoAgent");case"choose_agent":return a("errChooseAgent");case"terminal_not_agent":return a("errTerminalNotAgent");case"agent_launch":return a("errLaunch",{reason:r?`${r} `:""});case"workspace_not_focused":return a("errWorkspaceNotInFront");case"transfer_changed":return a("errTransferChanged");case"agent_not_ready":case"input_not_accepted":return r}const s=/Too big: expected .*?<=\s*(\d+)/.exec(r);return s?a("errTooLong",{max:s[1].replace(/\B(?=(\d{3})+(?!\d))/g," ")}):r||a("errGeneric")}function xe(e){const t=e?.code,n=e instanceof Error?e.message:String(e);return wi(typeof t=="string"?t:void 0,n)}function xi(e){const t=/<=\s*(\d+)/.exec(e);return/^Too big/.test(e)&&t?a("problemTooBig",{max:t[1].replace(/\B(?=(\d{3})+(?!\d))/g," ")}):/^Too small/.test(e)?a("problemTooSmall"):/received undefined/.test(e)||/^Required/i.test(e)?a("problemRequired"):/expected .*received/.test(e)?a("problemType"):a("problemInvalid")}function xn(e){const t=e.trim();if(/ is missing$/.test(t))return a("errManifestMissing");if(/is not valid JSON/.test(t)){const l=/line (\d+)/.exec(t)?.[1];return l?a("errSyntaxLine",{line:l}):a("errSyntax")}const n=t.indexOf("design.json: ");if(n<0)return t;const i=t.slice(n+13).split("; ").filter(Boolean),r=/^([^:]+): (.*)$/.exec(i[0]??"");if(!r)return t;const s=i.length-1;return a("errField",{field:r[1],problem:xi(r[2])})+(s>0?a(s===1?"errMore_one":"errMore_other",{count:String(s)}):"")}const gt=["wireframe","prototype","other"],vi="prototype",vn={wireframe:"kind_wireframe",prototype:"highFidelity",other:"kind_other"},vt={wireframe:"briefPlaceholder_wireframe",prototype:"briefPlaceholder",other:"briefPlaceholder_other"},rt=e=>e==="other"?void 0:e,kn=["claude","codex","ask"],ki=["grid","list"],zt={terracotta:"#c2512f",magenta:"#b8327a",violet:"#7c4dd6",teal:"#0e7c86"},yn=Object.keys(zt),An={defaultAgent:"claude",startKind:vi,openCanvasOnCreate:!0,designsList:"list",showOtherWorkspaces:!0,pinColor:"terracotta",showRequestBeforeSending:!0,notifyWhenFinished:!0,notifyWhenNeedsAnswer:!0},at=(e,t,n)=>e.includes(t)?t:n,Pe=(e,t)=>typeof e=="boolean"?e:t;function yi(e){const t=e&&typeof e=="object"?e:{},n=An;return{defaultAgent:at(kn,t.defaultAgent,n.defaultAgent),startKind:at(gt,t.startKind,n.startKind),openCanvasOnCreate:Pe(t.openCanvasOnCreate,n.openCanvasOnCreate),designsList:at(ki,t.designsList,n.designsList),showOtherWorkspaces:Pe(t.showOtherWorkspaces,n.showOtherWorkspaces),pinColor:at(yn,t.pinColor,n.pinColor),showRequestBeforeSending:Pe(t.showRequestBeforeSending,n.showRequestBeforeSending),notifyWhenFinished:Pe(t.notifyWhenFinished,n.notifyWhenFinished),notifyWhenNeedsAnswer:Pe(t.notifyWhenNeedsAnswer,n.notifyWhenNeedsAnswer)}}async function Sn(e){try{return yi(await e?.settings?.get())}catch{return An}}async function Ai(e,t,n){try{await e?.settings?.set(t,n)}catch{}}const Si=e=>zt[e];class Cn{constructor(t){this.options=t}options;entries=new Map;total=0;get chars(){return this.total}get(t,n){const i=this.entries.get(t);if(i)return this.entries.delete(t),this.entries.set(t,i),i.value;const r=n(),s={value:r,size:0};return this.entries.set(t,s),this.trim(t),r.then(l=>{if(this.entries.get(t)===s){if(l===null){this.delete(t);return}s.size=this.options.sizeOf(l),this.total+=s.size,this.trim(t)}},()=>{this.entries.get(t)===s&&this.delete(t)}),r}keep(t){for(const n of[...this.entries.keys()])t.has(n)||this.delete(n)}delete(t){const n=this.entries.get(t);n&&(this.total-=n.size,this.entries.delete(t))}trim(t){for(const n of[...this.entries.keys()]){if(this.entries.size<=this.options.maxEntries&&this.total<=this.options.maxChars)break;n!==t&&this.delete(n)}}}const Ci=(e,t)=>orca.plugin.request(e,t),ot={width:32,height:22};function Ln(e){const t=ot.width/e.width,n=e.height===null?t:Math.min(t,ot.height/e.height);return{scale:n,boxWidth:Math.round(e.width*n*10)/10,boxHeight:e.height===null?ot.height:Math.round(e.height*n*10)/10,frameHeight:e.height??ot.height/n}}const Li=60,Ti=new Cn({maxEntries:Li,maxChars:wn,sizeOf:e=>e.length});function Ei(e,t,n,i){return Ti.get(`${e}|${t}|${n}|${i}`,()=>mn((r,s)=>Ci("dc.artboard",{ws:e,slug:t,artboardId:n,offset:r,...s?{transfer:s}:{}})).then(({text:r,last:s})=>s.error||!r?null:r))}function Oi(e){const t=o("span","bthumb");t.setAttribute("aria-hidden","true");const n=o("span","pg"),i=Ln(e);return n.style.width=`${i.boxWidth}px`,n.style.height=`${i.boxHeight}px`,t.append(n),t.classList.add("empty"),t}function Mi(e,t,n,i,r){const s=`${t}|${n}|${r.id}|${i}`;if(e.dataset.key!==s){if(e.dataset.key=s,r.state!=="done"){e.querySelector("iframe")?.remove(),e.classList.add("empty");return}Ei(t,n,r.id,i).then(l=>{if(l===null||!e.isConnected||e.dataset.key!==s)return;let m=e.querySelector("iframe");m||(m=Ii(r),e.querySelector(".pg").append(m),e.classList.remove("empty")),m.srcdoc=bn(l)}).catch(()=>{})}}function Ii(e){const t=Ln(e),n=o("iframe");return n.title=a("previewOf",{title:e.title}),n.setAttribute("sandbox",""),n.setAttribute("scrolling","no"),n.setAttribute("loading","lazy"),n.tabIndex=-1,n.style.width=`${e.width}px`,n.style.height=`${t.frameHeight}px`,n.style.transform=`scale(${t.scale})`,n.addEventListener("load",()=>n.classList.add("on")),n}const Ht=e=>`${e.ws}|${e.banner.kind}|${e.banner.slug??""}|${e.banner.round??""}|${e.banner.text}`;function Ft(e,t,n){const i=o("div","st");if(i.insertAdjacentHTML("afterbegin",e),i.append(o("h2","",t)),n){const r=o("span","push muted");r.insertAdjacentHTML("afterbegin",n.mark),r.append(n.name),i.append(r)}return i}const ht=()=>'<svg class="spin info" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg>';function lt(e,t){const n=o("p","say");n.setAttribute("role","status");const i=t?e.indexOf(t):-1;return t&&i>=0?n.append(e.slice(0,i),o("b","",t),e.slice(i+t.length)):n.textContent=e,n}function en(e,t,n){const i=o("button","btn raised sm");return i.type="button",t&&i.insertAdjacentHTML("afterbegin",M(t)),i.append(e),i.addEventListener("click",n),i}function tn(e,t,n,i){const r=o("li"),s=o("span","mk");return s.innerHTML=i.state==="done"?M("check",14):i.state==="active"?ht():M("circle",14),r.append(s,Oi(i),o("span","t"),o("span","when")),Tn(r,e,t,n,i),r}function Tn(e,t,n,i,r){e.dataset.id=r.id,e.dataset.state=r.state,e.className=r.state==="pending"?"":r.state;const s=a(r.state==="done"?"panelBoardDone":r.state==="active"?"panelBoardActive":"panelBoardPending");e.querySelector(".t").textContent=r.title,e.querySelector(".when").textContent=r.state==="active"?s:"",e.title=`${r.title}: ${s}`,e.setAttribute("aria-label",`${r.title}, ${s}`),Mi(e.querySelector(".bthumb"),t,n,i,r)}function nn(e,t,n,i,r){const s=e??o("ol","tl");for(r.forEach((l,m)=>{const u=s.children[m];u&&u.dataset.id===l.id&&u.dataset.state===l.state?Tn(u,t,n,i,l):u?u.replaceWith(tn(t,n,i,l)):s.append(tn(t,n,i,l))});s.children.length>r.length;)s.lastElementChild.remove();return s}function rn(e,t,n){const i=e??o("div","bar");for(i.setAttribute("role","progressbar"),i.setAttribute("aria-label",n),i.setAttribute("aria-valuemin","0"),i.setAttribute("aria-valuemax",String(t.length)),i.setAttribute("aria-valuenow",String(t.filter(r=>r.state==="done").length));i.children.length>t.length;)i.lastElementChild.remove();return t.forEach((r,s)=>{const l=i.children[s]??i.appendChild(o("i"));l.className=r.state==="done"?"done":r.state==="active"?"work":""}),i}function an(e,t,n){const i=e??o("div","tiles"),r=(s,l,m,u)=>{let w=i.children[u];if(!w){w=o("div","tile");const h=o("span","sq tone info");h.innerHTML=M(s,13);const v=o("span");v.append(o("span","fb-label"),o("br"),o("span","v num")),w.append(h,v),i.append(w)}w.querySelector(".fb-label").textContent=l,w.querySelector(".v").textContent=m};return r("grid",t.label,t.value,0),r("clock",a("panelTileStarted"),n,1),i}function En(e,t,n,i){e.firstElementChild||e.append(en(a("panelWatch"),"eye",()=>n.open(i)));let r=e.querySelector(".stop");if(!t.status.canStop){r?.remove();return}r||(r=en(a("panelStop"),"stop",()=>n.stop()),r.classList.add("stop"),e.append(r));const s=t.stop?.pending===!0,l=s?a("panelStopping"):a("panelStop");r.lastChild.textContent!==l&&(r.lastChild.textContent=l),r.classList.toggle("busy",s),s?r.setAttribute("aria-disabled","true"):r.removeAttribute("aria-disabled")}function On(e){if(!e.status.canStop||!e.stop?.failed||e.stop.pending)return null;const{elsewhere:t}=e.stop,n=o("p","stopfail",t===void 0?a("panelStopFailed"):t?a("panelStopFailedAt",{workspace:t}):a("panelStopFailedElsewhere"));return n.setAttribute("role","alert"),n}function Ni(e,t,n){const i=o("div","acts");En(i,e,t,n);const r=On(e);return r?[i,r]:[i]}function on(e,t,...n){const i=o("section","card working");i.setAttribute("aria-label",a("panelWorking"));const r=o("div","wk");return r.append(...n),i.append(Ft(ht(),a("panelWorking"),{mark:Wt(t),name:e}),r),i}const Mn=e=>e.banner.kind==="needs-answer"||e.agent.state==="needs-answer",Rt=e=>e.run!==void 0?e.run:e.agent.state==="working"?e.agent:null;function kt(e,t,n){const i=`${n.agent??""}|${n.name}|${t}`;if(e instanceof HTMLElement&&e.dataset.answer===i)return e;const r=o("section","card callout tone warning");r.dataset.answer=i,r.setAttribute("aria-label",a("panelNeedsYou"));const s=o("div","wk");return s.append(lt(t,null)),r.append(Ft(M("msgDot",14),a("panelNeedsYou"),{mark:Wt(n.agent),name:n.name}),s),r}function _i(e,t,n){const{status:i,designs:r,now:s}=t,{banner:l,agent:m,drawing:u}=i,w=m.name||a("bannerAgentFallback"),h=Rt(i),v=Mn(i)?{text:l.kind==="needs-answer"?l.text:a("bannerNeedsAnswer",{agent:w}),agent:m.agent,name:w}:null;if(u&&h?.state==="working"){const q=h.name||a("bannerAgentFallback"),ee=u.mode==="creating",L=u.comments?{label:a("panelTileComments"),value:a("panelTileOf",{n:String(u.comments.done),total:String(u.comments.total)})}:{label:a("panelTileArtboards"),value:a("panelTileOf",{n:String(u.position),total:String(u.total)})},$=u.comments?a("panelProgressCommentsLabel",{done:String(u.comments.done),total:String(u.comments.total)}):a("panelProgressLabel",{n:String(u.position),total:String(u.total)}),E=r.find(Y=>Y.slug===u.slug),R=E?.kind==="wireframe"||E?.kind==="prototype"?a(`panelNoun_${E.kind}`):a("panelNoun_design"),ce=ee?a("panelSayDrawing",{design:u.title,kind:R}):a("panelSayRevising",{design:u.title}),b=ze(h.since??s,s),S=`${i.ws}|${u.slug}|${u.mode}`,_=E?.updatedAt??0,T=e.firstElementChild,k=T?.nextElementSibling??null;if(T?.dataset.drawing===S){T.querySelector(".st .push").lastChild.textContent=q,T.querySelector(".say").textContent!==ce&&T.querySelector(".say").replaceWith(lt(ce,u.title)),an(T.querySelector(".tiles"),L,b),rn(T.querySelector(".bar"),u.artboards,$),nn(T.querySelector(".tl"),i.ws,u.slug,_,u.artboards),En(T.querySelector(".acts"),t,n,u.slug),T.querySelector(".stopfail")?.remove();const Y=On(t);Y&&T.querySelector(".wk").append(Y);const U=v?kt(k,v.text,v):null;U!==k&&k?.remove(),U&&U!==k&&e.append(U);return}e.replaceChildren();const I=on(q,h.agent,lt(ce,u.title),an(null,L,b),rn(null,u.artboards,$),nn(null,i.ws,u.slug,_,u.artboards),...Ni(t,n,u.slug));I.dataset.drawing=S,e.append(I),v&&e.append(kt(null,v.text,v));return}if(v){e.replaceChildren(kt(e.firstElementChild,v.text,v));return}e.replaceChildren(),m.state==="working"&&e.append(on(w,m.agent,lt(l.text,null)))}const $i=`<x-dc>\r
  <main style="padding:28px;font-family:system-ui;color:#152c3a">\r
    <span data-dc-id="category" data-key="category" style="letter-spacing:3px;font-size:12px">STUDIO / 01</span>\r
    <h1 data-dc-id="title" data-key="title" style="margin:14px 0 22px;font-size:32px">设计概览</h1>\r
    <dc-import name="Progress"></dc-import>\r
  </main>\r
</x-dc>\r
`,qi=`<x-dc>\r
  <section style="padding:22px;background:#e0f4eb;border-radius:16px">\r
    <div data-dc-id="label" data-key="label">本周完成</div>\r
    <strong data-dc-id="progress" data-key="progress" style="display:block;font-size:44px;margin-top:6px;color:#12795d">72%</strong>\r
    <div style="background:#c2dfd4;height:6px;border-radius:6px;margin-top:16px">\r
      <div style="background:#12795d;width:72%;height:100%;border-radius:6px"></div>\r
    </div>\r
  </section>\r
</x-dc>\r
`;function Di(){const t=ui({"overview/design.json":xt(JSON.stringify({version:1,title:"设计概览",kind:"prototype",artboards:[{id:"overview",title:"概览",file:"Overview.dc.html",width:420,height:340}]},null,2)),"overview/Overview.dc.html":xt($i),"overview/Progress.dc.html":xt(qi)});return new File([new Uint8Array(t)],"overview.zip",{type:"application/zip"})}async function Wi(e,t){const n=await si(t),{id:i}=await orca.plugin.request("dc.import.begin",{ws:e});for(let r=0;r<n.length;r+=Qt)await orca.plugin.request("dc.import.part",{ws:e,id:i,part:n.slice(r,r+Qt)});return orca.plugin.request("dc.import.commit",{ws:e,id:i},{timeoutMs:12e4})}const zi={wireframe:"kindBlurb_wireframe",prototype:"kindBlurb_prototype",other:"kindBlurb_other"},sn={wireframe:"kind_wireframe",prototype:"highFidelity",other:"kind_other"};function Hi(e){const t=o("div","composer");let n=e.settings().startKind,i=!1;const r=o("div","field"),s=o("textarea","ta");s.id="f-brief",s.maxLength=2e4,s.placeholder=a(vt[n]),s.setAttribute("aria-label","设计需求"),r.append(s);const l=o("fieldset","field");l.setAttribute("aria-label","设计精度");const m=o("div","kinds"),u=new Map;for(const p of gt){const c=o("label","kind"),x=o("input");x.type="radio",x.name="kind",x.value=p,x.addEventListener("change",()=>{n=p,i=!0,s.placeholder=a(vt[p])}),u.set(p,x),c.title=a(zi[p]),c.append(x,o("b","",a(sn[p]))),m.append(c)}l.append(m);const w=()=>{for(const[p,c]of u)c.checked=p===n;s.placeholder=a(vt[n])},h=o("select");h.id="f-agent",h.setAttribute("aria-label",a("panelDrawnBy"));const v=o("label","agent"),q=o("span","label");v.append(o("span","mark"),q),v.insertAdjacentHTML("beforeend",M("chevronDown",14)),v.append(h);const ee=o("div","field"),L=li("designTarget",F);let $=!1,E=!1;const R=o("button","switchMode");R.type="button";const ce=o("span"),b=o("div","destination");b.append(ce,R),ee.append(b,L.node,v),R.onclick=()=>{$=!$,I.textContent="",F(),$&&K()};const S=o("button","btn pri");S.type="button";const _=o("span");S.insertAdjacentHTML("afterbegin",M("send")),S.append(_),S.title=a("panelCreateHint");const T=o("div","cta");T.append(S);const k=o("div","hint hint-ws"),I=o("div","error");I.setAttribute("role","alert");const Y=o("div","hint empty-line");Y.setAttribute("role","status");let U=null;function Ne(p){Y.textContent=p,U&&clearTimeout(U),U=setTimeout(()=>Y.textContent="",3e3),U.unref?.()}const d=o("button","btn ghost","导入 ZIP");d.type="button",d.insertAdjacentHTML("afterbegin",M("upload"));const O=o("button","btn ghost","从 DC 模板新建");O.title="使用内置模板，无需 Agent",O.insertAdjacentHTML("afterbegin",M("grid")),O.onclick=async()=>{await me(Di())};const y=o("div","localActions");y.append(O,d);const g=o("input");g.type="file",g.accept=".zip,application/zip",g.style.display="none";const H=o("div","form");H.append(r,l,ee,k,T,I,Y),t.append(H,y,g);let f=null,A=null;const j="native-picker";let te=!1,B="",V=!1,ie=0;const pe=p=>p==="running"&&f?a("panelRunningShort",{agent:Zt(f.agent??"agent")}):p===j?a("sendSheetPickAgent"):p?$e(p):a("panelChooseAgent");function D(){const p=h.value;q.textContent=h.selectedOptions[0]?.text??pe(p),v.title=h.selectedOptions[0]?.text??"";const c=v.querySelector(".mark");c.innerHTML=!p||p===j?"":Wt(p==="running"?f?.agent:p)}function P(){const{defaultAgent:p}=e.settings();if(h.textContent="",f&&h.append(new Option(a("panelRunning",{title:Zt(f.agent??"agent")}),"running")),te){h.append(new Option(a("sendSheetPickAgent"),j)),h.value=f&&A!==j?"running":j,D();return}if(p==="ask"&&!f&&!A){const N=new Option(a("panelChooseAgent"),"");N.disabled=!0,h.append(N)}const c=p==="ask"?[]:[p];for(const N of[...c,...["claude","codex","gemini","opencode"].filter(W=>!c.includes(W))])h.append(new Option(a("panelNewAgent",{agent:$e(N)}),N));const x=Array.from(h.options,N=>N.value);A&&!x.includes(A)&&(A=null),h.value=A??x[0],D()}h.addEventListener("change",()=>{A=h.value,F(),D()});let ue=null;async function K(){const p=e.workspace()??"";B=p,V=!!p;const c=++ie;F();let x=null,N=!1;if(p)try{const{rows:W,nativePicker:we}=await e.request("dc.agents",{ws:p});N=we===!0,W.length===1&&W[0].terminalId&&(x={terminalId:W[0].terminalId,title:W[0].title??W[0].agent??"agent",agent:W[0].agent??null})}catch{}(e.workspace()??"")!==p||c!==ie||(f&&!x&&I.textContent===a("errTerminalNotAgent")&&(I.textContent=""),f=x,V=!1,te=N,P(),F())}let G=!1;function F(){const p=e.workspace();L.node.hidden=$,v.hidden=!$,ce.textContent=$?"使用 Agent":"发送到聊天",R.textContent=$?"返回聊天":"使用 Agent",G||(_.textContent=$?h.value==="running"?"发送给运行中的 Agent":"启动新 Agent":"发送设计需求");const c=$?!V&&h.value:L.select.value;S.disabled=G||E||!c||!p||!s.value.trim(),H.inert=G,O.disabled=d.disabled=!p||G||E,S.setAttribute("aria-busy",String(G)),k.textContent=e.workspaceCount()===0?a("panelNoWorkspace"):p?"":a("panelChooseWorkspace"),k.hidden=!k.textContent}async function tt(){const p=s.value.trim(),c=e.workspace();if(S.disabled||!c)return;const x=L.select.value,N=$?h.value:"chat";if(N==="running"&&!f)return;const W=rt(n);let we="";if(N==="chat")try{const re=await orca.plugin.request("wd.previewNew",{ws:c,target:x,brief:p,kind:W}),it=()=>!G&&c===e.workspace()&&x===L.select.value&&!$&&p===s.value.trim()&&W===rt(n);if(!it()||!await di("发送设计需求",L.title,a(sn[n])+" · "+p,re.text)||!it())return;we=re.requestId}catch(re){I.textContent=xe(re);return}const ai=e.beginStart();G=!0,_.textContent=N==="running"||N==="chat"?"正在发送…":N===j?a("sendSheetPicking"):a("panelStarting",{agent:$e(N)}),F(),I.textContent="";const oi=e.knownSlugs(c);let nt,Jt=N==="chat"?L.title:pe(N);try{if(await orca.storage.set("home:lastWs",c).catch(()=>{}),N==="chat"){const re=await orca.plugin.request("wd.createInChat",{ws:c,target:x,requestId:we,brief:p,kind:W},{timeoutMs:95e3});re.creation?.requestId===we&&(nt=re.creation)}else if(N==="running"&&f)await e.request("dc.init",{ws:c}),nt=(await e.request("dc.send",{ws:c,kind:"new",text:ci(p,W),terminalId:f.terminalId},{timeoutMs:12e4}))?.creation;else{const{defaultAgent:re}=e.settings(),it=N===j?{nativePicker:!0,...re==="ask"?{}:{agent:re}}:{agent:N},Be=await e.request("dc.start",{ws:c,brief:p,...rt(n)?{kind:rt(n)}:{},...it},{timeoutMs:12e4});if(Be?.cancelled)return;nt=Be?.creation,Be?.agent&&(Jt=$e(Be.agent))}}catch(re){I.textContent=xe(re),N==="chat"&&L.clear();return}finally{G=!1,F()}s.value="",F(),c===e.workspace()&&e.started({ws:c,brief:p,known:oi,agent:Jt,start:ai,creation:nt})}S.addEventListener("click",()=>{tt()}),s.addEventListener("input",F),s.addEventListener("keydown",p=>{p.isComposing||p.keyCode===229||p.key==="Enter"&&(p.metaKey||p.ctrlKey)&&(p.preventDefault(),tt())});async function me(p){const c=e.workspace();if(!(!p||E||G)){if(!c){I.textContent=a("chooseWorkspaceFirst");return}I.textContent="",E=!0,F();try{await orca.storage.set("home:lastWs",c);const x=await Wi(c,p);await e.request("dc.open",{ws:c,slug:x.slug}),Ne(x.kept?.length?a("designImportedKept",{title:x.title,files:x.kept.join(", ")}):a("designImported",{title:x.title})),await e.imported()}catch(x){I.textContent=xe(x)}finally{E=!1,F()}}}async function Re(){try{await me(g.files?.[0]??null)}finally{g.value=""}}g.addEventListener("change",()=>{Re()}),d.addEventListener("click",()=>g.click()),w(),P(),F();let _e=!1,je=null;return{node:t,visible(p){_e=p,this.workspaceChanged()},focus:()=>s.focus(),workspaceChanged(){F();const p=_e?e.workspace():null;p!==je&&(je=p,pi(),$=!1,L.load(p?{ws:p}:void 0),F()),$&&p&&p!==B&&K()},agentsChanged(){!$||!_e||(ue&&clearTimeout(ue),ue=setTimeout(()=>{K()},150),ue.unref?.())},settingsChanged(){i||(n=e.settings().startKind,w()),P(),F()},importZip:me,say:Ne,fail:p=>I.textContent=p}}const Fi=`
:root { color-scheme: light dark; --oc-pin: #c2512f; --img-ring: rgba(0, 0, 0, .1); }
html.dark { --img-ring: rgba(255, 255, 255, .1); }
*, *::before, *::after { box-sizing: border-box; }
/* The page's base (font, colour, 56px at the bottom to keep Orca's floating button clear) comes from the tokens. */
body { position: relative; min-height: 100vh; }
button, input, select, textarea { font: inherit; color: inherit; }
button { cursor: pointer; }
[hidden] { display: none !important; }
.ic, .agentmark, .logo, .spin { flex: none; display: block; }
.ic { fill: none; stroke: currentColor; stroke-width: 1.7; stroke-linecap: round; stroke-linejoin: round; }
.spin { animation: spin .9s linear infinite; }
@keyframes spin { to { transform: rotate(360deg); } }
.num { font-variant-numeric: tabular-nums; }
.ell { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.hint { color: var(--fb-fg-muted); font-size: 12px; }
.hint:empty { display: none; }
.error { color: var(--fb-danger-ink); font-size: 12px; line-height: 18px; margin: 6px 12px 0; }
.error:empty { display: none; }
.drop { outline: 2px dashed Highlight; outline-offset: -6px; }

/* Header (UI guide §5.1): the lockup and the gear, then the workspace as the context line, then the headline. A 6% accent wash fades out downwards onto the divider. */
.top { display: flex; flex-direction: column; padding: 12px 12px 10px; background-image: linear-gradient(180deg, var(--fb-header-wash), transparent); box-shadow: inset 0 -1px 0 var(--fb-divider); }
.lockup { display: flex; align-items: flex-start; gap: 10px; }
.logo { flex: none; width: 37px; height: 37px; }
.wm { flex: none; margin: 0; padding: 0; font: inherit; color: var(--fb-fg); --fb-wm-faded: var(--fb-fg-muted); }
.wm span { display: block; }
.wm svg { display: block; }
.ctl { margin-left: auto; height: 37px; display: flex; align-items: center; gap: 2px; }
.context { display: flex; align-items: center; gap: 10px; margin-top: 6px; }
.context .workspace-tools { flex: none; margin-left: auto; color: var(--fb-fg); }
.workspace-tools[aria-busy="true"] .ic { animation: spin .9s linear infinite; }
.tools-status { margin-top: 5px; font-size: 12px; line-height: 18px; color: var(--fb-fg-muted); overflow-wrap: anywhere; }
.tools-status:empty { display: none; }
.tools-status.failed { color: var(--fb-danger-ink); }
.wspick { position: relative; display: inline-flex; align-items: center; gap: 4px; min-width: 0; max-width: 100%; min-height: 24px; margin: -3px -4px; padding: 0 4px; border-radius: 4px; font-size: 12px; line-height: 18px; color: var(--fb-fg-muted); }
.wspick .label { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.wspick select { position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0; cursor: pointer; }
.wspick:has(select:focus-visible) { outline: 2px solid Highlight; outline-offset: 2px; }
.wspick.solo .ic { display: none; }
.wspick:not(.solo):hover { background: var(--fb-surface-1); color: var(--fb-fg); }
.ib { width: 28px; height: 28px; display: grid; place-items: center; padding: 0; border: 0; border-radius: 6px; background: transparent; color: var(--fb-fg-muted); }
.ib:hover { background: var(--fb-surface-1); color: var(--fb-fg); }
.ib[aria-expanded="true"] { background: var(--fb-surface-2); color: var(--fb-fg); }
.ib:active { background: var(--fb-surface-2); }
/* The headline: the pill answers "what's going on", the facts that follow it are muted. The pill never breaks in two: when it is too long for the line it truncates (its title has all of it), and the facts wrap below it. */
.headline { display: flex; flex-wrap: wrap; align-items: baseline; column-gap: 4px; row-gap: 2px; margin-top: 4px; font-size: 12px; line-height: 18px; color: var(--fb-fg-muted); }
.hl-lead { display: inline-flex; align-items: baseline; min-width: 0; max-width: 100%; white-space: nowrap; }
.hl-pill { display: block; min-width: 0; margin: -2px 0; padding: 2px 8px; overflow: hidden; text-overflow: ellipsis; border-radius: 999px; background: var(--fb-accent); color: var(--fb-accent-fg); font-weight: 600; }
.hl-sep { flex: none; }
.headline.wrapped .hl-sep { visibility: hidden; }
.hl-rest.warn { color: var(--fb-warning-ink); }

/* Buttons (UI guide §5.7). The small ones are 24px tall with a 28px target. */
.btn { position: relative; display: inline-flex; align-items: center; justify-content: center; gap: 6px; min-height: 28px; padding: 6px 10px; border-radius: 6px; border: 0; background: transparent; color: var(--fb-fg); font-size: 12px; line-height: 16px; font-weight: 600; white-space: nowrap; transition: transform var(--fb-dur-press) var(--fb-ease), background-color var(--fb-dur-press); }
.btn:hover { background: var(--fb-surface-1); }
.btn:active { transform: scale(.96); }
.btn:focus-visible { outline: 2px solid Highlight; outline-offset: 2px; }
.btn.raised { box-shadow: var(--fb-raised); }
html.dark .btn.raised { box-shadow: 0 0 0 1px rgba(255, 255, 255, .12); }
.btn.pri { background: var(--fb-accent); color: var(--fb-accent-fg); box-shadow: none; transition: transform var(--fb-dur-press) var(--fb-ease), opacity var(--fb-dur-press); }
.btn.pri:hover { background: var(--fb-accent); opacity: .85; }
.btn.pri:active { opacity: .7; }
.btn.sm { min-height: 24px; padding: 4px 8px; gap: 4px; }
.btn.sm::after { content: ""; position: absolute; inset: -2px 0; }
.btn:disabled { opacity: .5; cursor: default; transform: none; }
.btn.busy { opacity: .6; cursor: default; transform: none; }

/* The state recipe (UI guide §3.2): the status colour at 14% over the surface, a 1px ring at 32%, and ink text. */
.tone { --t: var(--fb-fg-muted); background: color-mix(in srgb, var(--t) 14%, var(--fb-bg)); box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--t) 32%, transparent); color: color-mix(in srgb, var(--t) 50%, var(--fb-fg)); }
.tone.warning, .tone[data-tone="warning"] { --t: var(--fb-warning); }
.tone.danger, .tone[data-tone="danger"] { --t: var(--fb-danger); }
.tone.info { --t: var(--fb-info); }
.tone.success { --t: var(--fb-success); }
.pill { display: inline-flex; align-items: center; flex: none; padding: 1px 7px; border-radius: 999px; font-size: 11px; line-height: 16px; font-weight: 700; letter-spacing: .2px; white-space: nowrap; }

/* Cards (UI guide §5.2): raised, radius 6; the first row is the title: a 14px icon, a 13/18 semibold title, at most one control pushed right. */
.card { margin: 12px 12px 0; border-radius: 6px; overflow: hidden; box-shadow: var(--fb-raised); }
.st { display: flex; align-items: center; gap: 6px; min-height: 34px; padding: 8px 10px; }
.st h2 { margin: 0; font-size: 13px; line-height: 18px; font-weight: 600; }
.st > .ic, .st > .spin { color: var(--fb-fg-muted); }
.st .count { font-size: 11px; line-height: 16px; color: var(--fb-fg-muted); }
.st .push { display: flex; align-items: center; gap: 4px; min-width: 0; margin-left: auto; }
.st .agentmark { width: 12px; height: 12px; }
.card.tone .st > .ic, .card.tone .st .count, .card.tone .st .push { color: inherit; }
.card.working .st > .spin, .spin.info { color: var(--fb-info-ink); }
.fb-label { display: inline-block; }
.sections { display: block; }
.sections > .card[hidden] { display: none; }

/* Rows (UI guide §5.3): a 16px state column, a 13/18 title with its age, line 2 of a state pill and facts. The whole row is the target. No animation: lists are pressed often. */
.design { position: relative; border-top: 1px solid var(--fb-border); }
.design:hover { background: var(--fb-surface-1); }
.design:active { background: var(--fb-surface-2); }
.design .open { display: flex; align-items: flex-start; gap: 6px; width: 100%; min-height: 32px; padding: 8px 10px; border: 0; background: none; text-align: left; }
.design .open:focus-visible { outline-offset: -2px; }
.design .mark { flex: none; align-self: stretch; width: 16px; display: grid; place-items: center; }
.mark .rest { width: 6px; height: 6px; border-radius: 50%; background: color-mix(in srgb, var(--fb-fg-muted) 60%, transparent); }
.ic.b { stroke-width: 2.25; }
.mark .ic.warning { color: var(--fb-warning-ink); }
.mark .ic.danger { color: var(--fb-danger-ink); }
.design .tx { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px; }
.design .t1 { display: flex; align-items: baseline; gap: 8px; min-width: 0; }
.design .t { flex: 1; min-width: 0; font-size: 13px; line-height: 18px; font-weight: 500; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.design .w { flex: none; font-size: 11px; line-height: 18px; color: var(--fb-fg-muted); white-space: nowrap; }
.design .s { display: flex; align-items: center; min-width: 0; font-size: 12px; line-height: 17px; color: var(--fb-fg-muted); white-space: nowrap; overflow: hidden; }
.design .s .sep { flex: none; white-space: pre; }
.design .s .ell, .design .s > span { min-width: 0; overflow: hidden; text-overflow: ellipsis; }
.design .note { margin: 4px 0 0; white-space: normal; }
.thumb { position: relative; display: block; flex: none; width: 40px; height: 28px; overflow: hidden; border-radius: 4px; background: var(--fb-surface-2); pointer-events: none; }
.thumb::after { content: ""; position: absolute; inset: 0; border-radius: inherit; box-shadow: inset 0 0 0 1px var(--img-ring); pointer-events: none; }
/* Until its cover is drawn a thumbnail shows the design's title on the muted background; the frame fades in over it. */
.thumb .ph { position: absolute; inset: 0; padding: 2px 4px; overflow: hidden; color: var(--fb-fg-muted); font-size: 0; line-height: 1.2; }
.design.tile .thumb .ph { padding: 8px 10px; font-size: 12px; line-height: 1.35; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; }
.thumb iframe { position: absolute; left: 0; top: 0; border: 0; transform-origin: 0 0; opacity: 0; transition: opacity 180ms ease; }
.thumb iframe.on { opacity: 1; }
.thumb:has(> iframe.on) .ph { opacity: 0; }
/* A design that can't be read: a warning mark in place of the thumbnail. */
.thumb .warn { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; background: var(--fb-surface-2); }
.thumb .warn svg { width: 14px; height: 14px; fill: none; stroke: var(--fb-danger-ink); stroke-width: 1.5; stroke-linecap: round; stroke-linejoin: round; }
.design.tile .thumb .warn svg { width: 22px; height: 22px; }
.design.fresh { animation: row-in var(--fb-dur-enter) var(--fb-ease) both; }
@keyframes row-in { from { opacity: 0; transform: translateY(6px); } }

/* Needs you (UI guide §5.8): a card in the warning recipe. Its rows carry the sentence and the actions; the rest of the card is ink on the tint. */
.callout .design { border-top-color: color-mix(in srgb, var(--t) 32%, transparent); }
.callout .design:hover { background: color-mix(in srgb, var(--t) 8%, transparent); }
.callout .design:active { background: color-mix(in srgb, var(--t) 14%, transparent); }
.callout .design .t { color: var(--fb-fg); }
.callout .design .w, .callout .design .s { color: inherit; }
.callout .design .s.sub { display: block; white-space: normal; overflow: visible; }
.design.item { --lead: 46px; }
.design.item .open { padding-bottom: 6px; }
.design .acts { display: flex; flex-wrap: wrap; gap: 6px; padding: 0 10px 8px calc(10px + var(--lead, 0px)); }
.design .acts[hidden] { display: none; }
.callout .btn.raised { box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--t) 40%, transparent); color: var(--fb-fg); background: color-mix(in srgb, var(--fb-bg) 55%, transparent); }
.callout .btn.raised:hover { background: color-mix(in srgb, var(--fb-bg) 80%, transparent); }
.callout .btn.ghost:hover { background: color-mix(in srgb, var(--t) 14%, transparent); }
.callout .btn { color: var(--fb-fg); }
.card.callout > .wk { padding-top: 0; }

/* The Working card: what the agent is drawing (UI guide §5.4, §5.5): the sentence, two stat tiles, the segmented bar and the checklist. */
.wk { display: flex; flex-direction: column; gap: 10px; padding: 0 10px 10px; }
.wk .say { margin: 0; font-size: 12px; line-height: 18px; text-wrap: pretty; }
.wk .say b { font-weight: 600; }
.wk .say q { quotes: none; display: block; margin-top: 2px; color: var(--fb-fg-muted); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.card.tone .wk .say { color: var(--fb-fg); }
.tiles { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 6px; }
.tile { display: flex; align-items: center; gap: 6px; min-width: 0; }
.tile .sq { flex: none; width: 22px; height: 22px; border-radius: 6px; display: grid; place-items: center; }
.tile .v { font-size: 13px; line-height: 16px; font-weight: 600; white-space: nowrap; }
.bar { display: flex; gap: 2px; height: 8px; }
.bar i { flex: 1; border-radius: 4px; background: var(--fb-surface-2); }
html.dark .bar i:not(.done):not(.work) { background: color-mix(in srgb, var(--fb-fg) 12%, var(--fb-bg)); }
.bar i.done { background: var(--fb-accent); }
.bar i.work { background: linear-gradient(90deg, var(--fb-info) 0%, color-mix(in srgb, var(--fb-info) 55%, white) 55%, var(--fb-info) 100%) 0 0 / 200% 100%; animation: light 2.4s linear infinite; }
@keyframes light { to { background-position: -200% 0; } }
.tl { display: flex; flex-direction: column; gap: 2px; margin: 0; padding: 0; list-style: none; }
.tl li { display: flex; align-items: center; gap: 6px; min-height: 26px; font-size: 12px; line-height: 18px; color: var(--fb-fg-muted); }
.tl .mk { flex: none; width: 16px; display: grid; place-items: center; }
.tl .t { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.tl .when { flex: none; font-size: 11px; color: var(--fb-fg-muted); white-space: nowrap; }
.tl li.done, .tl li.active { color: var(--fb-fg); }
.tl li.done .mk { color: var(--fb-success-ink); }
.tl li.active .mk { color: var(--fb-info-ink); }
.tl .mk .ic { stroke-width: 2.25; }
.tl li:not(.done):not(.active) .mk { color: var(--fb-fg-muted); }
/* A finished artboard's preview: the page drawn small in a 32 × 22 box, at its own proportions; a pending one is an empty dashed box. */
.tl .bthumb { display: grid; place-items: center; flex: none; width: 32px; height: 22px; pointer-events: none; }
.tl .bthumb .pg { position: relative; display: block; box-sizing: border-box; overflow: hidden; border-radius: var(--fb-radius-xs); background: var(--fb-surface-2); }
.tl .bthumb .pg::after { content: ""; position: absolute; inset: 0; border-radius: inherit; box-shadow: inset 0 0 0 1px var(--img-ring); pointer-events: none; }
.tl .bthumb.empty .pg { background: none; border: 1px dashed var(--fb-divider); }
.tl .bthumb.empty .pg::after { display: none; }
.tl .bthumb iframe { position: absolute; left: 0; top: 0; border: 0; transform-origin: 0 0; opacity: 0; transition: opacity 180ms ease; }
.tl .bthumb iframe.on { opacity: 1; }
.wk .acts { display: flex; flex-wrap: wrap; gap: 6px; }
.wk .acts .btn.stop { color: var(--fb-fg); }
.wk .stopfail { margin: 0; font-size: 12px; line-height: 18px; color: var(--fb-danger-ink); font-weight: 600; }

/* The Designs card's rows at the end: other workspaces, show all, nothing matching. */
.linkrow { display: flex; align-items: center; gap: 6px; width: 100%; min-height: 32px; padding: 7px 10px; border: 0; border-top: 1px solid var(--fb-border); background: none; color: var(--fb-fg-muted); font-size: 12px; line-height: 18px; text-align: left; }
.linkrow[hidden] { display: none; }
.linkrow.action:hover { background: var(--fb-surface-1); color: var(--fb-fg); }
.linkrow.action:active { background: var(--fb-surface-2); }
.linkrow.action:focus-visible { outline-offset: -2px; }
.linkrow > .ic:last-child { margin-left: auto; }
.linkrow .ic:last-child { transition: transform var(--fb-dur-enter) var(--fb-ease); }
.more[aria-expanded="true"] .ic:last-child { transform: rotate(90deg); }
.others { display: block; }
.ws-heading { display: block; padding: 8px 10px 4px; border-top: 1px solid var(--fb-border); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.filter { display: block; width: calc(100% - 20px); height: 28px; margin: 0 10px 8px; border: 0; border-radius: 6px; padding: 0 8px; background: var(--fb-bg); box-shadow: inset 0 0 0 1px var(--orca-input, var(--fb-divider)); }
.filter[hidden] { display: none; }
.designs > div > .filter { margin-top: 2px; }
.grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(150px, 100%), 1fr)); gap: 10px; padding: 10px; border-top: 1px solid var(--fb-border); }
/* A narrow panel gets two columns. */
@media (max-width: 419px) { .grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
.design.tile { display: block; border: 0; border-radius: 6px; overflow: hidden; background: var(--fb-surface-1); box-shadow: 0 0 0 1px var(--fb-border); }
.design.tile:hover { box-shadow: 0 0 0 1px var(--fb-ring); }
.design.tile .open { display: block; padding: 0; }
.design.tile .thumb { width: 100%; height: 110px; border-radius: 0; }
.design.tile .tx { padding: 8px 10px; }
.design.tile .t { display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; white-space: normal; }
.design.tile .s { white-space: normal; flex-wrap: wrap; }
.design.tile:active { transform: scale(.985); transition: transform var(--fb-dur-press) var(--fb-ease); }
/* A narrow panel has no room for previews beside the words: the words keep the row. */
@media (max-width: 259px) {
  .design.mini .thumb, .design.item .thumb, .tl .bthumb, .tiles { display: none; }
  .design .w { display: none; }
  .design.item { --lead: 0px; }
}

/* A failed read: danger before anything loaded, warning (stale) after; the designs stay on screen (UI guide §6). */
.notice { display: flex; gap: 8px; margin: 12px 12px 0; padding: 10px; border-radius: 6px; font-size: 12px; line-height: 18px; }
.notice[hidden] { display: none; }
.noticeicon { flex: none; margin-top: 2px; }
.notice .body { flex: 1; min-width: 0; display: flex; flex-direction: column; align-items: flex-start; gap: 8px; }
.notice .msg { min-width: 0; overflow-wrap: anywhere; }
.notice .btn.raised { box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--t) 40%, transparent); color: var(--fb-fg); background: color-mix(in srgb, var(--fb-bg) 55%, transparent); }
/* The footer (UI guide §6, Live). */
.foot { display: flex; align-items: center; gap: 6px; margin: 12px 12px 0; font-size: 12px; line-height: 18px; color: var(--fb-fg-muted); }
.foot[hidden] { display: none; }
.foot.warn { color: var(--fb-warning-ink); }

/* Section entrance (UI guide §8): fade, a 12px rise and a 4px blur over 300ms; the blur is only on while it moves. */
.enter { animation: enter var(--fb-dur-enter) var(--fb-ease) both; animation-delay: var(--enter-delay, 0ms); }
@keyframes enter { from { opacity: 0; transform: translateY(12px); filter: blur(4px); } }

.remotenote { margin: 12px 12px 0; font-size: 12px; line-height: 18px; color: var(--fb-fg-muted); }
.remotenote[hidden] { display: none; }
html.dark .steps i { background: color-mix(in srgb, var(--fb-fg) 10%, var(--fb-bg)); }

/* The brief and the fidelity switch are one input group. */
.composercard { margin-top: 12px; border-radius: 10px; }
.composercard .st { padding: 12px; }
.form { display: flex; flex-direction: column; gap: 12px; padding: 0 12px 12px; }
.field { display: flex; flex-direction: column; gap: 6px; min-width: 0; margin: 0; padding: 0; border: 0; }
.ta { display: block; width: 100%; min-height: 86px; height: 106px; resize: vertical; padding: 10px; border: 1px solid var(--fb-divider); border-radius: 8px; background: var(--fb-bg); font-size: 13px; line-height: 1.6; }
.ta::placeholder { color: var(--fb-fg-muted); }
.ta:focus { outline: 2px solid color-mix(in srgb, var(--fb-info) 24%, transparent); border-color: var(--fb-info); }
.kinds { display: grid; grid-template-columns: repeat(3, minmax(0,1fr)); gap: 3px; padding: 3px; background: color-mix(in srgb, var(--fb-fg) 6%, var(--fb-bg)); border-radius: 8px; }
.kind { position: relative; color: var(--fb-fg-muted); padding: 5px 0; text-align: center; border-radius: 6px; cursor: pointer; }
.kind:hover { color: var(--fb-fg); }
.kind input { position: absolute; opacity: 0; inset: 0; margin: 0; cursor: pointer; }
.kind b { font-weight: 500; }
.kind:has(input:checked) { background: var(--fb-bg); color: var(--fb-fg); box-shadow: 0 1px 3px #0002, 0 0 0 1px var(--fb-border); }
.kind:has(input:focus-visible) { outline: 2px solid Highlight; }
.destination { display: flex; align-items: center; justify-content: space-between; font-weight: 600; }
.switchMode { border: none; background: transparent; padding: 3px 0 3px 6px; color: var(--fb-info-ink); font-weight: 400; }
.switchMode:hover { text-decoration: underline; }
.agent { position: relative; display: flex; align-items: center; gap: 8px; min-width: 0; min-height: 28px; padding: 4px 8px 4px 10px; border-radius: 6px; background: var(--fb-bg); box-shadow: inset 0 0 0 1px var(--orca-input, var(--fb-divider)); font-size: 12px; line-height: 18px; }
.agent:hover { box-shadow: inset 0 0 0 1px var(--fb-divider); }
.agent:has(select:focus-visible) { outline: 2px solid Highlight; outline-offset: 2px; }
.agent .mark { display: contents; }
.agent .label { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.agent .ic { margin-left: auto; color: var(--fb-fg-muted); }
.agent select { position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0; cursor: pointer; }
.cta .btn { width: 100%; min-height: 34px; }
.localActions { display: flex; flex-wrap: wrap; border-top: 1px solid var(--fb-border); gap: 4px; padding: 6px; }
.localActions .btn { flex: 1 0 auto; color: var(--fb-fg-muted); padding-inline: 6px; font-weight: 500; }
.form .error, .form .hint { margin: 0; }
.composercard button:disabled { cursor: default; opacity: .45; }

/* The settings menu under the gear (UI guide §5.10): radius 8, opaque, fact-label headings; Escape closes and focus returns to the gear. */
/* Opaque whatever the theme gives: a surface colour that is a little see-through would show the button under the menu, so the layers stack until nothing does. */
:root { --fb-menu-bg: linear-gradient(var(--fb-surface-1), var(--fb-surface-1)), linear-gradient(var(--fb-surface-1), var(--fb-surface-1)), linear-gradient(var(--fb-surface-1), var(--fb-surface-1)), linear-gradient(var(--fb-surface-1), var(--fb-surface-1)), linear-gradient(var(--fb-bg), var(--fb-bg)), var(--fb-bg); }
.dim { position: absolute; inset: 0; z-index: 4; }
.menu { position: absolute; top: 48px; right: 8px; z-index: 5; width: min(276px, calc(100% - 16px)); padding: 4px; border-radius: 8px; background: var(--fb-menu-bg); color: var(--fb-fg); box-shadow: 0 0 0 1px rgba(0, 0, 0, .08), 0 12px 40px rgba(0, 0, 0, .18); transform-origin: top right; animation: pop 150ms var(--fb-ease) both; }
html.dark .menu { box-shadow: 0 0 0 1px rgba(255, 255, 255, .08), 0 12px 40px rgba(0, 0, 0, .45); }
.settings-menu { max-height: calc(100vh - 56px); overflow: auto; }
.settings-menu .mi[aria-disabled="true"] { opacity: .55; cursor: default; }
@keyframes pop { from { opacity: 0; transform: scale(.96); } }
@keyframes fade { from { opacity: 0; } }
.menu h3 { margin: 0; padding: 8px 8px 2px; font-size: 9.5px; line-height: 14px; font-weight: 600; letter-spacing: .4px; text-transform: uppercase; color: var(--fb-fg-muted); }
.menu h3:first-child { padding-top: 8px; }
.mi { display: flex; align-items: center; gap: 8px; width: 100%; min-height: 28px; padding: 5px 8px; border: 0; border-radius: 4px; background: none; font-size: 12px; line-height: 18px; text-align: left; }
.mi:hover, .mi:focus { background: var(--fb-surface-2); }
html.dark .mi:hover, html.dark .mi:focus { background: color-mix(in srgb, var(--fb-fg) 10%, var(--fb-surface-1)); }
/* :focus, not :focus-visible: the menu moves focus in itself, and after a mouse click the browser would not call that visible. */
.mi:focus { outline: 2px solid Highlight; outline-offset: -2px; }
.mi .ck { width: 14px; flex: none; display: grid; place-items: center; }
.mi .r { margin-left: auto; display: inline-flex; align-items: center; gap: 2px; flex: none; font-size: 11px; line-height: 16px; color: var(--fb-fg-muted); white-space: nowrap; }
.mi:hover .r, .mi:focus .r { color: var(--fb-fg); }
.mi .r .ic { transition: transform var(--fb-dur-enter) var(--fb-ease); }
.mi[aria-expanded="true"] .r .ic { transform: rotate(90deg); }
.mi.opt { padding-left: 30px; }
.mi.opt .ck { width: 14px; }
.mi .dot { flex: none; width: 10px; height: 10px; margin-left: auto; border-radius: 50%; }
.msep { height: 1px; margin: 4px -4px; background: var(--fb-border); }
.mfoot { padding: 6px 8px 4px; font-size: 11px; line-height: 16px; color: var(--fb-fg-muted); }
.skill-install-status { overflow-wrap: anywhere; }

/* Reduced motion (UI guide §8): no movement, scale or blur, only fades of 150ms or less; the spinner and the bar's light hold still. */
@media (prefers-reduced-motion: reduce) {
  .spin, .bar i.work, .workspace-tools[aria-busy="true"] .ic { animation: none; }
  .menu { animation: fade 100ms linear both; }
  .design, .btn, .linkrow .ic, .mi .r .ic, .thumb iframe, .tl .bthumb iframe { transition: none; }
  .btn:active, .design.tile:active { transform: none; }
  .more[aria-expanded="true"] .ic:last-child, .mi[aria-expanded="true"] .r .ic { transform: none; }
  .design.fresh { animation: fade 120ms linear both; }
  .enter { animation: fade 150ms linear both; animation-delay: 0ms; }
}
`,_t=e=>{const{resolved:t,changedArtboards:n,unfinished:i}=e.state.reasons;return e.state.state==="needs-you"&&(t>0||n.length>0||!!i)};function yt(e,t){const{agent:n}=e,i=n.name||a("bannerAgentFallback");return n.state==="none"?a("headlineNoAgent"):n.state==="done"?n.since!==null?a("headlineAgentDone",{agent:i,when:ze(n.since,t)}):a("bannerAgentDone",{agent:i}):a("headlineAgentIdle",{agent:i})}const Ri=(e,t)=>t-e<6e4?a("headlineStaleNow"):a("headlineStale",{when:ze(e,t).replace(/ ago$/,"")});function ji(e){const{status:t,designs:n}=e,i=e.now??Date.now();if(!t||n.length===0)return null;const{agent:r,drawing:s,banner:l}=t,m=r.name||a("bannerAgentFallback"),u=n.length;if(e.staleSince!=null)return{pill:Q("bannerDesigns",u),rest:Ri(e.staleSince,i),warn:!0};const w=n.filter(E=>!e.ignored?.(E)),h=w.reduce((E,R)=>E+R.state.reasons.unsent,0),v=n.filter(E=>E.state.state!=="working").length,q=v>0?Q("headlineReady",v):"";if(r.state==="needs-answer"||l.kind==="needs-answer")return{pill:a("headlineAnswer",{agent:m}),rest:""};if(r.state==="working"){if(s&&(l.kind==="drawing"||l.kind==="revising")){const E=t.run?.name||m;return{pill:s.mode==="creating"?a("headlineDrawing",{agent:E,n:String(s.position),total:String(s.total)}):s.comments?a("headlineRevisingComments",{agent:E,done:String(s.comments.done),total:String(s.comments.total)}):a("headlineRevising",{agent:E}),rest:q}}return{pill:a("headlineWorking",{agent:m}),rest:q}}const ee=w.filter(_t).length,L=w.filter(E=>E.state.state==="needs-you").length,$=h>0?Q("headlineToSend",h):"";return ee>0?{pill:Q("headlineReview",ee),rest:$}:h>0?{pill:Q("headlineToSend",h),rest:yt(t,i)}:L>0?{pill:Q("headlineNeedsYou",L),rest:yt(t,i)}:{pill:Q("bannerDesigns",u),rest:yt(t,i)}}function ln(e){const t=e.querySelector(".hl-lead"),n=e.querySelector(".hl-rest");e.classList.toggle("wrapped",!!(t&&n&&n.offsetTop>t.offsetTop+2))}const dn=new WeakSet;function At(e,t){if(e.hidden=t===null,!t){e.replaceChildren(),delete e.dataset.key;return}const n=`${t.pill}|${t.rest}|${t.warn?1:0}`;if(e.dataset.key===n)return;e.dataset.key=n;const i=o("span","hl-lead"),r=o("span","hl-pill",t.pill);if(r.title=t.pill,i.append(r),!t.rest){e.replaceChildren(i),e.classList.remove("wrapped");return}i.append(o("span","hl-sep"," · "));const s=o("span",`hl-rest${t.warn?" warn":""}`,t.rest);e.replaceChildren(i," ",s),ln(e),!dn.has(e)&&typeof ResizeObserver<"u"&&(dn.add(e),new ResizeObserver(()=>ln(e)).observe(e))}const cn=(e,t)=>e&&e!==t?`${e} · ${t}`:t;function Bi(e){const{resolved:t,changedArtboards:n,isNew:i,unsent:r,unfinished:s}=e.reasons,l=[];s?l.push(a("panelUnfinished",{done:String(s.done),total:String(s.total)})):t>0?l.push(Q("panelResolved",t)):i?l.push(a("panelIsNew")):n.length>0&&l.push(Q("panelChanged",n.length));const m=l.length>0;return r>0&&l.push(Q("panelUnsent",r)),{dot:m?"done":"pin",text:l.join(", ")}}function st(e){return!e.storageError||e.state.state==="working"?null:a(e.storageError.file==="comments.json"?"panelCommentsUnreadable":"panelTweaksUnreadable")}const In=e=>e&&e.charAt(0).toUpperCase()+e.slice(1)+(/[.?!]$/.test(e)?"":".");function Pi(e,t){if(e.error)return{mark:"error",pill:{text:a("panelState_unreadable"),tone:"danger"}};if(e.storageError&&e.state.state!=="working")return{mark:"error",pill:{text:a(e.storageError.file==="comments.json"?"panelState_commentsUnreadable":"panelState_tweaksUnreadable"),tone:"danger"}};const{state:n,reasons:i}=e.state;if(n==="working"){const r=t&&t.slug===e.slug?t:null;return{mark:"working",pill:{text:r?r.mode==="creating"?a("panelState_drawing",{n:String(r.position),total:String(r.total)}):r.comments?a("panelState_revisingComments",{done:String(r.comments.done),total:String(r.comments.total)}):a("panelState_revising"):a("panelState_working"),tone:"info"}}}if(n==="needs-you"){if(i.unfinished&&i.resolved===0&&i.changedArtboards.length===0)return{mark:"review",pill:{text:a("panelState_unfinished"),tone:"warning"}};if(i.resolved>0||i.changedArtboards.length>0)return{mark:"review",pill:{text:a("panelState_review"),tone:"warning"}};if(i.unsent>0)return{mark:"unsent",pill:{text:Q("panelState_send",i.unsent),tone:"warning"}}}return{mark:"rest",pill:null}}const Ui=(e,t)=>orca.plugin.request(e,t),Nn=new IntersectionObserver(e=>{for(const t of e){const n=t.target;if(n.dataset.in=t.isIntersecting?"1":"",!t.isIntersecting){n.querySelector("iframe")?.remove();continue}n.clientWidth===0||n.querySelector("iframe")||jt(n)}}),Ki=40,_n=new Cn({maxEntries:Ki,maxChars:wn,sizeOf:e=>e.text.length}),$n=e=>`${e.ws}/${e.slug}/${e.updatedAt}`;function Gi(e,t,n){return _n.get(n,()=>mn((i,r)=>Ui("dc.cover",{ws:e,slug:t,offset:i,...r?{transfer:r}:{}})).then(({text:i,last:r})=>i&&r.width?{text:i,width:r.width}:null))}function Yi(e){_n.keep(new Set(e.map($n)))}function qn(e,t){const n=Number(e.dataset.width);if(!n||t.clientWidth===0)return;const i=Math.min(1,t.clientWidth/n);e.style.width=`${n}px`,e.style.height=`${Math.ceil(t.clientHeight/i)}px`,e.style.left=`${Math.max(0,(t.clientWidth-n*i)/2)}px`,e.style.transform=`scale(${i})`}let St=null;const Vi=new ResizeObserver(()=>{St===null&&(St=requestAnimationFrame(()=>{St=null;for(const e of document.querySelectorAll(".thumb > iframe"))qn(e,e.parentElement)}))}),Xi=e=>Vi.observe(e);async function jt(e,t=!1){const{ws:n,slug:i,key:r}=e.dataset;if(!(!n||!i||!r||e.dataset.loading||e.dataset.broken)&&e.clientWidth!==0){e.dataset.loading="1";try{const s=await Gi(n,i,r);if(!s||!e.isConnected||e.dataset.in!=="1"||e.dataset.key!==r||e.querySelector("iframe")||e.clientWidth===0)return;const l=o("iframe");l.title=a("previewOf",{title:e.dataset.title??""}),l.setAttribute("sandbox",""),l.setAttribute("scrolling","no"),l.tabIndex=-1,l.dataset.width=String(s.width),l.addEventListener("load",()=>l.classList.add("on")),qn(l,e),l.srcdoc=bn(s.text),e.append(l)}catch{}finally{delete e.dataset.loading,e.isConnected&&e.dataset.in==="1"&&e.dataset.key!==r&&!e.querySelector("iframe")&&!t&&jt(e,!0)}}}function Ji(){const e=o("span","thumb");return e.append(o("span","ph")),Nn.observe(e),e}function Zi(e){Nn.unobserve(e)}function Qi(e){const t=o("span","warn");return t.innerHTML=M("warn",20),t.setAttribute("role","img"),t.setAttribute("aria-label",a("designUnreadable")),t.title=e,t}function er(e,t){const n=$n(t);e.dataset.broken=t.error?"1":"",e.querySelector(".ph").textContent=t.title,e.dataset.title=t.title,e.dataset.key!==n&&(e.querySelector("iframe")?.remove(),e.dataset.ws=t.ws,e.dataset.slug=t.slug,e.dataset.key=n,e.dataset.in==="1"&&jt(e)),e.querySelector(".warn")?.remove(),t.error&&(e.querySelector("iframe")?.remove(),e.append(Qi(t.error)))}const tr=e=>a("panelUnreadable",{reason:xn(e)}),Ct=12,nr=8,Lt=e=>`${e.ws}/${e.slug}`,pn=e=>t=>!e.chosen||t.ws===e.chosen,ir={rest:()=>'<i class="rest"></i>',review:()=>M("msgDot",14).replace('class="ic"','class="ic b warning"'),unsent:()=>M("send",14).replace('class="ic"','class="ic b warning"'),working:ht,error:()=>M("octagon",14).replace('class="ic"','class="ic b danger"')},rr=e=>gt.includes(e.kind??"")?a(vn[e.kind]):null;function ar(e,t){const n=o("div","sections"),i=new Map,r=new Map;let s=null;function l(d,O,y){const g=o("section",`card ${y}`);g.setAttribute("aria-label",d);const H=o("div","st");H.insertAdjacentHTML("afterbegin",O);const f=o("span","count num");H.append(o("h2","",d),f);const A=o("div");return g.append(H,A),{box:g,head:H,count:f,body:A}}const m=l(a("panelNeedsYou"),M("msgDot",14),"callout tone warning"),u=l(a("panelAllDesigns"),M("grid",14),"designs");u.head.append(o("span","push")),u.head.lastElementChild.append(t.layoutButton,t.newButton);const w=o("input","filter");w.type="search",w.placeholder=a("filterDesigns"),w.setAttribute("aria-label",a("filterDesigns")),w.addEventListener("input",()=>e.filterChanged(w.value)),w.addEventListener("keydown",d=>{d.isComposing||d.keyCode===229||d.key!=="Escape"||!w.value||(d.preventDefault(),w.value="",e.filterChanged(""))});const h=o("div"),v=o("div","linkrow quiet"),q=o("button","linkrow action");q.type="button",q.addEventListener("click",()=>e.showAll()),u.body.append(w,h,v,q);const ee=o("div");m.body.append(ee);const L=o("button","linkrow action more");L.type="button",L.setAttribute("aria-expanded","false");const $=o("span","ell");L.append($),L.insertAdjacentHTML("afterbegin",M("folder",14)),L.insertAdjacentHTML("beforeend",M("chevronRight",14)),L.addEventListener("click",()=>e.toggleOthers());const E=o("div","others"),R=o("button","linkrow action");R.type="button",R.addEventListener("click",()=>e.showAll()),u.body.append(L,E),n.append(m.box,u.box),Xi(n);function ce(d){const O=o("div",`design ${d}`),y=o("button","open");y.type="button";const g=o("span","mark");g.setAttribute("aria-hidden","true");const H=Ji(),f=o("div","tx"),A=o("span","t"),j=o("span","w num"),te=o("span","t1");te.append(A,j);const B=o("div","s");f.append(te,B),d==="mini"&&y.append(g),y.append(H,f);const V=o("div","acts"),ie=o("div","note error");ie.hidden=!0,O.append(y,V);const pe={root:O,open:y,mark:g,thumb:H,tx:f,title:A,when:j,line:B,acts:V,actsKey:"",note:ie,design:void 0};if(d!=="item"){const D=o("button","ib designMore","⋯");D.type="button",D.setAttribute("aria-haspopup","menu"),D.setAttribute("aria-expanded","false"),D.onclick=()=>{const P=pe.design;or(D,P,e,ue=>T(pe,P,ue))},O.append(D)}return y.addEventListener("click",()=>{ie.hidden=!0;const D=pe.design;e.open(D,d==="item"&&k(D)?"review":void 0).catch(P=>{ie.textContent=a("panelOpenFailed",{title:D.title,reason:xe(P)}),ie.hidden=!1})}),pe}const b=d=>o("span",`pill tone ${d.tone}`,d.text),S=()=>{const d=o("span","sep"," · ");return d.setAttribute("aria-hidden","true"),d};function _(d,O,y,g,H="btn raised sm",f){const A=o("button",H);return A.type="button",y&&A.insertAdjacentHTML("afterbegin",M(y,14)),A.append(O),f&&(A.setAttribute("aria-label",f),A.title=f),A.addEventListener("click",()=>{d.note.hidden=!0,g()}),A}function T(d,O,y){d.note.textContent=a("panelOpenFailed",{title:O.title,reason:xe(y)}),d.note.hidden=!1}const k=d=>!d.error&&!st(d)&&d.state.reasons.unsent>0;function I(d,O){const{kind:y,design:g}=d,H=`${y}|${Lt(g)}`;O.add(H);let f=i.get(H);f||(f=ce(y),i.set(H,f),s&&!s.has(Lt(g))&&f.root.classList.add("fresh")),f.design=g,f.root.querySelector(".designMore")?.setAttribute("aria-label",g.title+" 的更多操作"),er(f.thumb,g),f.title.textContent=g.title;const{mark:A,pill:j}=Pi(g,d.drawing);f.root.dataset.mark=A,y==="mini"&&(f.mark.innerHTML=ir[A]());const te=[],B=K=>{te.length?te.push(S(),K):te.push(K)},V=K=>o("span","ell",K);let ie=j?.text??"";if(y==="item")f.line.className="s sub",te.push(o("span","",d.say??"")),ie=d.say??"";else if(y==="tile"){f.line.className="s",j&&B(b(j));const K=g.openComments&&!g.storageError?` · ${Q("openComments",g.openComments)}`:"",G=[...d.where?[d.where]:[],`${ze(g.updatedAt)}${K}`];B(V(G.join(" · "))),f.line.title=G.join(" · ")}else{f.line.className="s",j&&B(b(j));const K=Q("artboards",g.artboards),G=rr(g),F=st(g);g.error?B(V(xn(g.error))):F?B(V(F)):A==="working"?G&&B(V(G)):j?B(V(K)):(B(V(K)),G&&B(V(G))),d.where&&B(V(d.where))}f.line.replaceChildren(...te),f.when.hidden=y==="tile",f.when.textContent=y==="tile"?"":fi(g.updatedAt),f.when.title=ze(g.updatedAt),f.root.title=g.error??g.storageError?.detail??`${g.workspaceName} · ${g.slug}`;const pe=y!=="item"&&g.openComments&&!g.storageError?Q("openComments",g.openComments):"";f.open.setAttribute("aria-label",[a("panelOpenAria",{title:g.title}),g.error?a("designUnreadable"):ie,pe].filter(Boolean).join(", "));const D=d.actions,P=!!D&&k(g),ue=D?`${D.later}|${P}|${g.title}`:"";return f.acts.hidden=!D,f.actsKey!==ue&&(f.actsKey=ue,f.acts.replaceChildren(),D&&f.acts.append(_(f,a(P?"panelOpenReview":"panelOpen"),null,()=>f.open.click(),"btn raised sm",P?void 0:a("panelOpenAria",{title:g.title}))),P?f.acts.append(_(f,a("panelIgnoreReminder"),"trash",()=>e.ignore(f.design),"btn ghost sm")):D?.later&&f.acts.append(_(f,a("panelLater"),null,()=>e.later(),"btn ghost sm"))),f.tx.append(f.note),f.root}function Y(d,O){for(O.forEach((y,g)=>{d.children[g]!==y&&d.insertBefore(y,d.children[g]??null)});d.children.length>O.length;)d.lastElementChild.remove()}function U(d,O,y,g=""){y.className!==g&&(y.className=g),Y(y,d.map(H=>I(H,O)))}function Ne(d){const O=new Set,y=pn(d),g=d.designs.filter(y),H=new Set(d.workspaces.map(c=>c.ws)),f=d.designs.filter(c=>!y(c)&&H.has(c.ws)),A=d.filter.trim().toLocaleLowerCase(),j=c=>!A||[c.title,c.workspaceName,c.project??""].some(x=>x.toLocaleLowerCase().includes(A)),te=A||d.showAll?1/0:Ct,B=d.layout==="list",V=B?"mini":"tile",ie=d.workspaces.find(c=>c.ws===d.chosen),pe=c=>cn(c.project,c.workspaceName),D=c=>ie?{}:{where:pe(c)},P=g.length>0,K=g.filter(c=>c.state.state==="needs-you"||st(c)!==null).filter(c=>!d.ignored(c)&&(!d.later||!_t(c)||c.state.reasons.unsent>0||c.error)),G=K.find(c=>_t(c)&&!d.later);m.box.hidden=K.length===0,m.count.textContent=K.length?String(K.length):"",U(K.map(c=>{const x=st(c);return{kind:"item",design:c,drawing:d.drawing,say:c.error?tr(c.error):x??In(Bi(c.state).text),actions:{later:c===G},...D(c)}}),O,ee);const F=g.filter(j);u.count.textContent=P?String(g.length):"",u.head.hidden=!P,w.hidden=!(P&&(g.length>=nr||A)),w.value!==d.filter&&(w.value=d.filter),v.hidden=!P||F.length>0,v.textContent=A?a("noMatchingDesigns"):"",U(F.slice(0,te).map(c=>({kind:V,design:c,drawing:d.drawing,...D(c)})),O,h,B?"":"grid"),h.hidden=!P;const tt=f.filter(j),me=d.showOthers&&f.length>0;L.hidden=!me,E.hidden=!me||!(d.othersOpen||A),$.textContent=Q("panelOtherDesigns",f.length),L.setAttribute("aria-expanded",String(!E.hidden));const Re=[],_e=new Set;if(me){let c=te;for(const x of d.workspaces){const N=tt.filter(we=>we.ws===x.ws).slice(0,Math.max(0,c));if(N.length===0)continue;c-=N.length,_e.add(x.ws);let W=r.get(x.ws);W||(W={box:o("div"),heading:o("div","ws-heading fb-label"),list:o("div")},W.box.append(W.heading,W.list),r.set(x.ws,W)),W.heading.textContent=cn(x.project,x.name),U(N.map(we=>({kind:V,design:we,drawing:null})),O,W.list,B?"":"grid"),Re.push(W.box)}}for(const c of[...r.keys()])_e.has(c)||r.delete(c);const je=!!A||d.showAll,p=me&&!je&&f.length>Ct;p&&(R.textContent=a("showAll",{count:String(f.length)})),Y(E,p?[...Re,R]:Re),q.hidden=je||g.length<=Ct,q.textContent=a("showAll",{count:String(g.length)}),u.box.hidden=!P&&!me;for(const[c,x]of i)O.has(c)||(Zi(x.thumb),i.delete(c));s=new Set(d.designs.map(Lt))}return{node:n,render:Ne,isEmpty:d=>!d.designs.some(pn(d))}}function or(e,t,n,i){const r=o("div","menu designMenu");r.popover="auto",r.setAttribute("role","menu"),r.setAttribute("aria-label",t.title);const l=[["打开",()=>n.open(t)],["打开文件位置",()=>fn(t,!0)],["复制工程路径",()=>fn(t,!1)],["导出…",()=>n.open(t,"export")]].map(([h,v])=>{const q=o("button","mi",h);return q.type="button",q.setAttribute("role","menuitem"),q.tabIndex=-1,q.onclick=()=>{r.hidePopover(),e.focus(),v().catch(i)},r.append(q),q});r.onkeydown=h=>{const v=l.indexOf(document.activeElement);h.key==="Tab"||h.key==="Escape"?(h.key==="Escape"&&h.preventDefault(),r.hidePopover(),e.focus()):(h.key==="ArrowDown"||h.key==="ArrowUp")&&(h.preventDefault(),l[(v+(h.key==="ArrowDown"?1:-1)+l.length)%l.length].focus())},r.ontoggle=()=>{r.matches(":popover-open")||(e.setAttribute("aria-expanded","false"),r.remove())},document.body.append(r),e.setAttribute("aria-expanded","true"),r.showPopover();const{right:m,bottom:u,top:w}=e.getBoundingClientRect();r.style.left=Math.max(6,m-r.offsetWidth)+"px",r.style.top=Math.max(6,u+r.offsetHeight+6>innerHeight?w-r.offsetHeight:u)+"px",l[0].focus()}async function fn({ws:e,slug:t},n){const{path:i,launched:r}=await orca.plugin.request("wd.location",{ws:e,slug:t,open:n});if(r)return;const s=o("dialog","designLocation");s.setAttribute("aria-label","设计文件位置");const l=o("textarea");l.readOnly=!0,l.value=i,l.setAttribute("aria-label","工程目录");const m=o("button","btn raised","复制路径");m.onclick=async()=>{try{await navigator.clipboard.writeText(i),m.textContent="已复制"}catch{l.focus(),l.select(),m.textContent=document.execCommand("copy")?"已复制":"请手动复制"}};const u=o("button","btn ghost","关闭");u.onclick=()=>s.close(),s.append(o("p","",n?"未能启动文件管理器，请复制工程目录。":"工程目录"),l,m,u),document.body.append(s),s.onclose=()=>s.remove(),s.showModal()}const sr=1e3,lr=60,dr=Date.now(),Tt=new WeakSet;function cr(e){const t=Date.now()-dr<sr;let n=0;for(const i of e){if(!i)continue;const r=i;if(r.hidden||r.closest("[hidden]")){Tt.delete(r);continue}if(Tt.has(r)){n+=1;continue}Tt.add(r),r.style.setProperty("--enter-delay",`${t?n*lr:0}ms`),r.classList.add("enter");const s=m=>{m&&m.target!==r||(r.classList.remove("enter"),r.removeEventListener("animationend",s))};r.addEventListener("animationend",s),setTimeout(()=>s(),1200).unref?.(),n+=1}}const un=e=>e==="ask"?a("agentAsk"):$e(e),gn=e=>a(vn[e]);function pr(e){const t=o("div");t.hidden=!0;const n=o("div","dim"),i=o("div","menu settings-menu");i.setAttribute("role","menu"),i.setAttribute("aria-label",a("panelSettings")),t.append(n,i);let r=null,s=null;const l=o("div","mfoot skill-install-status");l.setAttribute("role","status"),l.hidden=!0;const m=()=>[...i.querySelectorAll("[role^='menuitem']")],u=b=>o("h3","",b),w=()=>o("div","msep"),h=(b,S,_,T,k="mi")=>{const I=o("button",k);I.type="button",I.setAttribute("role",b),_!==null&&I.setAttribute("aria-checked",String(_)),I.tabIndex=-1;const Y=o("span","ck");return _&&(Y.innerHTML=M("check")),I.append(Y,S),I.addEventListener("click",T),I},v=(b,S)=>h("menuitemcheckbox",S,e.settings()[b],()=>e.change(b,!e.settings()[b]));function q(b,S){const _=b==="project"&&!e.projectSkillAvailable(),T=h("menuitem",s===b?a("setSkillInstalling"):S,null,async()=>{if(!(s||b==="project"&&!e.projectSkillAvailable())){s=b,l.hidden=!0,L();try{const{path:k}=await e.installSkill(b);l.textContent=a("setSkillInstalled",{path:k})}catch(k){l.textContent=a("setSkillFailed",{reason:xe(k)})}finally{s=null,l.hidden=!1,L()}}});return(s||_)&&T.setAttribute("aria-disabled","true"),_&&(T.title=a("setSkillNeedsProject")),T}function ee(b,S,_,T){const k=h("menuitem",S,null,()=>{r=r===b?null:b,L()});k.setAttribute("aria-haspopup","menu"),k.setAttribute("aria-expanded",String(r===b));const I=o("span","r",_);I.insertAdjacentHTML("beforeend",M("chevronRight",12)),k.append(I);const Y=[k];if(r===b)for(const U of T){const Ne=e.settings()[b]===U.value,d=h("menuitemradio",U.label,Ne,()=>e.change(b,U.value),"mi opt");if(U.dot){const O=o("i","dot");O.style.background=U.dot,d.append(O)}Y.push(d)}return Y}function L(){const b=e.settings(),S=m().indexOf(document.activeElement),_=b.defaultAgent==="ask"?null:b.defaultAgent,T=yn.map(k=>({value:k,label:a(`pin_${k}`),dot:zt[k]}));i.replaceChildren(u(a("setSkill")),q("project",a("setSkillProject")),q("global",a("setSkillGlobal")),l,w(),u(a("setNewDesigns")),...ee("defaultAgent",a("setDrawnBy"),un(b.defaultAgent),kn.map(k=>({value:k,label:un(k)}))),...ee("startKind",a("setStartAs"),gn(b.startKind),gt.map(k=>({value:k,label:gn(k)}))),v("openCanvasOnCreate",a("setOpenCanvas")),w(),u(a("setReview")),v("showRequestBeforeSending",a("setShowRequest")),...ee("pinColor",a("setPinColour"),a(`pin_${b.pinColor}`),T),w(),u(a("setNotify",{agent:_?$e(_):a("agentFallback")})),v("notifyWhenFinished",a("setNotifyFinished")),v("notifyWhenNeedsAnswer",a("setNotifyAnswer")),w(),u(a("setThisList")),v("showOtherWorkspaces",a("setShowOthers")),h("menuitemcheckbox",a("setShowGrid"),b.designsList==="grid",()=>e.change("designsList",b.designsList==="grid"?"list":"grid")),w(),o("div","mfoot",a("setAlsoInOrca"))),S>=0&&m()[Math.min(S,m().length-1)]?.focus()}function $(){window.focus(),m()[0]?.focus()}function E(){L(),t.hidden=!1,e.anchor.setAttribute("aria-expanded","true"),document.addEventListener("keydown",ce),$(),requestAnimationFrame(()=>{!t.hidden&&!i.contains(document.activeElement)&&$()})}function R(b=!0){t.hidden||(t.hidden=!0,r=null,document.removeEventListener("keydown",ce),e.anchor.setAttribute("aria-expanded","false"),b&&e.anchor.focus())}function ce(b){const S=m(),_=S.indexOf(document.activeElement),T=k=>{b.preventDefault(),S[(k+S.length)%S.length]?.focus()};b.key==="Escape"?(b.preventDefault(),R()):b.key==="ArrowDown"||b.key==="ArrowRight"?T(_+1):b.key==="ArrowUp"||b.key==="ArrowLeft"?T(_<0?S.length-1:_-1):b.key==="Home"?T(0):b.key==="End"?T(S.length-1):b.key==="Tab"&&R(!1)}return n.addEventListener("click",()=>R()),{node:t,open:E,close:()=>R(),toggle:()=>t.hidden?E():R(),isOpen:()=>!t.hidden,sync(){t.hidden||L()}}}const fr=`/* Fishbone UI tokens, v1. Load first in every Fishbone html panel (copy this file into the plugin;
   panels can't load anything from outside their own folder). See UI-GUIDELINES.md.
   Every colour comes from Orca's 22 --orca-* variables, except the status colours, which Orca
   doesn't expose. The fallbacks are Orca's default light theme, for previews outside Orca. */

:root {
  /* Surfaces and text */
  --fb-bg: var(--orca-background, #ffffff);
  --fb-surface-1: var(--orca-card, var(--fb-bg));
  --fb-surface-2: var(--orca-muted, var(--fb-surface-1));
  --fb-fg: var(--orca-foreground, #0a0a0a);
  --fb-fg-muted: var(--orca-muted-foreground, #696969);
  --fb-border: var(--orca-border, #e5e5e5);
  --fb-divider: color-mix(in srgb, var(--fb-border) 75%, var(--fb-fg));
  --fb-accent: var(--orca-primary, #171717);
  --fb-accent-fg: var(--orca-primary-foreground, #fafafa);
  --fb-ring: var(--orca-ring, #a1a1a1);
  --fb-header-wash: color-mix(in srgb, var(--fb-accent) 6%, transparent);

  /* Status: the same meaning in every Fishbone plugin (guide §3.2). Fills, not text colours. */
  --fb-success: #30a46c;
  --fb-warning: #e2a336;
  --fb-danger: var(--orca-destructive, #e5484d);
  --fb-info: #3b82f6;

  /* Ink: the status colour mixed with the foreground, for small text on a tint. */
  --fb-success-ink: color-mix(in srgb, var(--fb-success) 50%, var(--fb-fg));
  --fb-warning-ink: color-mix(in srgb, var(--fb-warning) 50%, var(--fb-fg));
  --fb-danger-ink: color-mix(in srgb, var(--fb-danger) 50%, var(--fb-fg));
  --fb-info-ink: color-mix(in srgb, var(--fb-info) 50%, var(--fb-fg));

  /* Type */
  --fb-font: var(--orca-font-sans, -apple-system, BlinkMacSystemFont, "Segoe UI", system-ui, sans-serif);
  --fb-mono: var(--orca-font-mono, ui-monospace, "SF Mono", Menlo, monospace);

  /* Space and shape */
  --fb-space-1: 2px;
  --fb-space-2: 4px;
  --fb-space-3: 6px;
  --fb-space-4: 8px;
  --fb-space-5: 10px;
  --fb-space-6: 12px;
  --fb-space-7: 16px;
  --fb-space-8: 20px;
  --fb-space-9: 24px;
  --fb-radius-xs: 4px;
  --fb-radius-sm: 6px;
  --fb-radius-md: 8px;
  --fb-radius-lg: 12px;
  --fb-radius-pill: 999px;

  /* Elevation (light; dark below) */
  --fb-raised: 0 0 0 1px rgba(0, 0, 0, 0.06), 0 1px 2px -1px rgba(0, 0, 0, 0.06), 0 2px 4px rgba(0, 0, 0, 0.04);
  --fb-floating: 0 12px 40px rgba(0, 0, 0, 0.35);
  --fb-backdrop: rgba(0, 0, 0, 0.45);

  /* Motion */
  --fb-ease: cubic-bezier(0.2, 0, 0, 1);
  --fb-dur-press: 120ms;
  --fb-dur-exit: 150ms;
  --fb-dur-enter: 300ms;
}

html.dark {
  --fb-info: #60a5fa;
  --fb-raised: 0 0 0 1px rgba(255, 255, 255, 0.08);
}

/* Base page: Orca injects no base CSS into html panels. */
html, body {
  margin: 0;
  background: var(--fb-bg);
  color: var(--fb-fg);
  font: 400 12px/18px var(--fb-font);
  -webkit-font-smoothing: antialiased;
}
body { padding-bottom: 56px; } /* clear of Orca's floating button */
html { scrollbar-width: none; }
::-webkit-scrollbar { display: none; }

:focus-visible { outline: 2px solid Highlight; outline-offset: 2px; }

.fb-num { font-variant-numeric: tabular-nums; }
.fb-label { font-size: 9.5px; line-height: 14px; font-weight: 600; letter-spacing: 0.4px; text-transform: uppercase; color: var(--fb-fg-muted); }

/* The state recipe (guide §3.2): a tint, an inset ring, and ink text. Set --fb-tone to a status fill. */
.fb-tone {
  background: color-mix(in srgb, var(--fb-tone) 14%, var(--fb-bg));
  box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--fb-tone) 32%, transparent);
  color: color-mix(in srgb, var(--fb-tone) 50%, var(--fb-fg));
}
.fb-tone[data-tone="success"] { --fb-tone: var(--fb-success); }
.fb-tone[data-tone="warning"] { --fb-tone: var(--fb-warning); }
.fb-tone[data-tone="danger"]  { --fb-tone: var(--fb-danger); }
.fb-tone[data-tone="info"]    { --fb-tone: var(--fb-info); }

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 1ms !important;
    animation-iteration-count: 1 !important;
    transition-property: opacity !important;
    transition-duration: 150ms !important;
  }
}
`,ke=(e,t,n)=>orca.plugin.request(e,t,n),bt=e=>Promise.resolve(orca.storage.get(e)).catch(()=>{}),dt=(e,t)=>{Promise.resolve(orca.storage.set(e,t)).catch(()=>{})};let X=[],fe=[];const Je=new Map;let oe=await Sn(orca),C=null,Ze=!1,Oe="list",he=!1,Ce=null,Dn="",Bt=!1,ct=await bt("home:othersOpen")===!0;const Et=await bt("home:later");let Le=Et&&typeof Et=="object"?Et:{};const Ot=await bt("home:ignoredReviews");let pt=Ot&&typeof Ot=="object"?Ot:{};const Wn=({ws:e,slug:t})=>JSON.stringify([e,t]),zn=({state:e})=>JSON.stringify(e.reasons),Hn=e=>pt[Wn(e)]===zn(e);let z=null,Ye=null;const Fn=10*6e4;let Rn=0,le=null;const jn=o("style");jn.textContent=`${fr}
${Fi}`;document.head.append(jn);const Bn=o("header","top"),Pn=o("div","lockup"),Pt=o("img","logo");Pt.src="./branding/ordesign/icon.png";Pt.alt="";const Ut=o("h1","wm");Ut.textContent=a("panelAppName");Ut.style.cssText="font-size:18px;font-weight:650;letter-spacing:-0.5px";const He=o("label","wspick"),Un=o("span","label"),Z=o("select");Z.id="f-ws";Z.setAttribute("aria-label",a("panelWorkspace"));He.append(Un);He.insertAdjacentHTML("beforeend",M("chevronDown",12));He.append(Z);const ye=o("button","ib");ye.type="button";ye.innerHTML=M("gear",16);ye.title=a("panelSettings");ye.setAttribute("aria-label",a("panelSettings"));ye.setAttribute("aria-haspopup","menu");ye.setAttribute("aria-expanded","false");const Se=o("button","ib");Se.type="button";Se.onclick=()=>ni("designsList",oe.designsList==="grid"?"list":"grid");const ae=o("button","btn pri sm new");ae.type="button";ae.innerHTML=`${M("plus",14)}`;ae.append(a("panelNew"));ae.title=a("panelNewDesign");const Kn=o("div","ctl");Kn.append(ye);Pn.append(Pt,Ut,Kn);const Gn=o("div","context"),de=o("button","btn sm workspace-tools");de.type="button";de.hidden=!0;de.title="更新所选工作区已有的 CLI、SKILL 和 GUIDE";de.innerHTML=M("refresh",13);const Yn=o("span","","更新设计工具");de.append(Yn);const ft=o("div","tools-status");ft.setAttribute("role","status");const Ke=new Map;Gn.append(He,de);const De=o("div","headline");De.setAttribute("aria-live","polite");De.hidden=!0;Bn.append(Pn,Gn,ft,De);const ge=o("div","bannerhost"),Me=o("div","error");Me.setAttribute("role","alert");const ve=o("div","notice tone");ve.hidden=!0;ve.setAttribute("role","alert");const Vn=o("span","noticeicon"),Xn=o("div","body"),Jn=o("span","msg"),Qe=o("button","btn raised sm");Qe.type="button";Qe.insertAdjacentHTML("afterbegin",M("refresh",14));Qe.append(a("retry"));Qe.addEventListener("click",()=>{se()});Xn.append(Jn,Qe);ve.append(Vn,Xn);const Te=o("p","updated foot");Te.hidden=!0;const Zn=o("span");Te.insertAdjacentHTML("afterbegin",M("clock",12));Te.append(Zn);const mt=pr({settings:()=>oe,change:ni,anchor:ye,projectSkillAvailable:()=>X.some(e=>e.ws===C&&!e.remote),async installSkill(e){if(e==="global")return orca.plugin.request("wd.installSkill",{scope:e});if(!C||Ie())throw Error(a("setSkillNeedsProject"));return orca.plugin.request("wd.installSkill",{scope:e,ws:C})}}),ne=Hi({request:ke,settings:()=>oe,workspace:()=>C,workspaceCount:()=>X.length,knownSlugs:e=>fe.filter(t=>t.ws===e).map(t=>t.slug),beginStart:be,started({ws:e,brief:t,known:n,agent:i,start:r,creation:s}){r===Rn&&(ur(e,t,s?.known??n,i),Oe="list",J(),ae.focus(),s&&oe.openCanvasOnCreate&&(le={ws:e,creation:s,until:Date.now()+Fn,controller:new AbortController},se()))},imported:()=>se()}),Ae=ar({async open(e,t){const{ws:n,slug:i}=e;await ke("dc.open",t?{ws:n,slug:i,[t]:!0}:{ws:n,slug:i})},ignore(e){pt={...pt,[Wn(e)]:zn(e)},dt("home:ignoredReviews",pt),J()},toggleOthers(){ct=!ct,dt("home:othersOpen",ct),J()},later(){const e=et();e&&(Le={...Le,[e.ws]:Ht(e)},dt("home:later",Le),J())},filterChanged(e){Dn=e,J()},showAll(){Bt=!0,J()}},{newButton:ae,layoutButton:Se}),Ge=o("div","firstrun"),Ve=o("section","card composercard");Ve.setAttribute("aria-label",a("panelNewDesign"));const Kt=o("div","st");Kt.insertAdjacentHTML("afterbegin",M("filePlus",14));const Fe=o("button","btn ghost sm cancel");Fe.type="button";Fe.textContent=a("panelCancel");Fe.title=a("panelBackToDesigns");const Qn=o("span","push");Qn.append(Fe);Kt.append(o("h2","",a("panelNewDesign")),Qn);Ve.append(Kt,ne.node);const qe=o("div","composescreen"),Gt=o("p","remotenote",a("panelRemoteUnsupported"));Gt.hidden=!0;document.getElementById("designView").append(Bn,mt.node,ve,ge,Me,Ge,Ae.node,Te,qe,Gt);const et=()=>C?Je.get(C)??null:null,wt=()=>fe.filter(e=>!C||e.ws===C);function Ee(){Ye&&clearTimeout(Ye),Ye=null,z=null}function ur(e,t,n,i){Ee(),z={ws:e,known:new Set(n),brief:t,agent:i,at:Date.now(),sawWorking:!1},Ye=setTimeout(()=>{Ee(),J()},Fn),Ye.unref?.()}function be(){return le?.controller.abort(),le=null,++Rn}async function gr(){const e=le;if(!e)return;const{ws:t,creation:n,until:i,controller:{signal:r}}=e;if(C!==t||!oe.openCanvasOnCreate||Date.now()>=i){be();return}let s=null;try{if({slug:s}=await orca.plugin.request("dc.createdPreview",{ws:t,creation:n},{signal:r}),!s||le!==e||Date.now()>=i)return;(await orca.plugin.request("dc.createdPreview",{ws:t,creation:n,openSlug:s},{signal:r})).slug&&le===e&&(le=null)}catch(l){s&&le===e&&(le=null,Me.textContent=a("panelOpenFailed",{title:s,reason:xe(l)}))}}const We=new Map,hr=15e3;function br(e){if(We.get(e)?.pending)return;le?.ws===e&&be();const t={pending:!0,failed:!1};We.set(e,t),$t();const n=i=>{clearTimeout(t.timer),We.get(e)===t&&(t.pending=!1,t.failed=i,$t())};ke("dc.stop",{ws:e}).then(i=>{i.blocked&&(t.elsewhere=i.workspace??""),i.stopped?(t.timer=setTimeout(()=>n(!1),hr),t.timer.unref?.()):n(!0)}).catch(()=>n(!0))}function mr(e){if(z){if(e&&Mn(e)){Ee();return}e?.agent.state==="working"?z.sawWorking=!0:e&&(z.sawWorking||e.agent.state==="done"&&e.agent.since!==null&&e.agent.since>=z.at)&&Ee(),z&&fe.some(t=>t.ws===z.ws&&t.updatedAt>z.at)&&Ee()}}function $t(){const e=et();z&&z.ws===C&&mr(e);const t=e!==null&&e.drawing!==null&&Rt(e)?.state==="working";if(z&&z.ws===C&&!t){const n=String(z.at);if(ge.firstElementChild instanceof HTMLElement&&ge.firstElementChild.dataset.sent===n)return;const i=o("section","card working sent");i.dataset.sent=n,i.setAttribute("aria-label",a("panelWorking"));const r=o("div","wk"),s=o("p","say");s.setAttribute("role","status"),s.append(a("panelStarted"));const l=o("q","",z.brief);l.title=z.brief,s.append(l),r.append(s),i.append(Ft(ht(),a("panelSentTo",{agent:z.agent})),r),ge.replaceChildren(i);return}if(!e){ge.replaceChildren();return}_i(ge,{status:e,designs:wt(),now:Date.now(),stop:We.get(e.ws)},{open:n=>{vr(n)},stop:()=>br(e.ws)})}const wr=()=>{const e=et();return e!==null&&Le[e.ws]===Ht(e)};function xr(){const e=Object.entries(Le).filter(([t,n])=>!Je.has(t)||Ht(Je.get(t))===n);e.length!==Object.keys(Le).length&&(Le=Object.fromEntries(e),dt("home:later",Le))}async function vr(e){const t=wt().find(n=>n.slug===e);Me.textContent="";try{await ke("dc.open",{ws:t?.ws??C,slug:e})}catch(n){Me.textContent=a("panelOpenFailed",{title:t?.title??e,reason:xe(n)})}}const Mt=new Set,Ie=()=>X.some(e=>e.ws===C&&e.remote===!0);function qt(){const e=C&&he&&!Ie()?Ke.get(C):void 0;de.hidden=!he||!C||Ie(),de.disabled=de.hidden||!!e?.busy,de.setAttribute("aria-busy",String(!!e?.busy)),Yn.textContent=e?.busy?"更新中…":"更新设计工具",ft.textContent=e?.text??"",ft.classList.toggle("failed",!!e?.error)}de.onclick=async()=>{const e=C;if(!(!e||de.disabled||Ie()||Ke.get(e)?.busy)){Ke.set(e,{busy:!0,error:!1,text:"正在检查当前工作区的设计工具…"}),qt();try{const{updated:t,current:n,failed:i}=await orca.plugin.request("wd.tools",{ws:e,scope:"workspace"}),r=[];t.length&&r.push(`已更新设计工具（${t.join("、")}）`),n.length&&r.push(`已是最新（${n.join("、")}）`),i.length&&r.push(`更新失败：${i.join("；")}`),Ke.set(e,{busy:!1,error:i.length>0,text:r.join("。")||"没有找到受管的设计工具目录。请确认工作区或先新建设计。"})}catch(t){Ke.set(e,{busy:!1,error:!0,text:`更新失败：${t instanceof Error?t.message:String(t)}`})}finally{C===e&&qt()}}};function kr(){const e=C;!e||Mt.has(e)||Ie()||(Mt.add(e),ke("dc.watch",{ws:e}).catch(()=>Mt.delete(e)))}function yr(){Z.textContent="";const e=new Option(a("panelChooseWorkspace"),"");e.disabled=!0,Z.append(e);for(const n of X){const i=n.project&&n.project!==n.name?[n.project,n.name]:[n.name],r=i.join(" · "),s=r.length>40?[...i].reverse().join(" · "):r;Z.append(new Option(n.remote?a("panelRemoteOption",{name:s}):s,n.ws))}Z.selectedIndex=0,C&&X.some(n=>n.ws===C)&&(Z.value=C),!Z.value&&X.length===1&&(Z.value=X[0].ws),he&&(C=Z.value||null);const t=Z.selectedOptions[0]?.text??"";Un.textContent=C?t:X.length===0?a("panelNoWorkspace"):a("panelChooseWorkspace"),He.title=t,He.classList.toggle("solo",X.length<=1),Z.hidden=X.length<=1,qt()}function ei(){return{designs:fe,workspaces:X,chosen:C,drawing:et()?.drawing??null,layout:oe.designsList,showOthers:oe.showOtherWorkspaces,othersOpen:ct,filter:Dn,showAll:Bt,later:wr(),ignored:Hn}}function J(){if(document.documentElement.style.setProperty("--oc-pin",Si(oe.pinColor)),yr(),!he){for(const m of[ge,Ae.node,Ge,qe])m.hidden=!0;At(De,null);return}xr();const e=Ie();Gt.hidden=!e,Se.hidden=ae.hidden=e;const t=oe.designsList==="grid";if(Se.innerHTML=M(t?"list":"grid",15),Se.title=t?"切换到紧凑列表":"切换到网格",Se.setAttribute("aria-label",Se.title),e){ne.visible(!1),ae.setAttribute("aria-pressed","false");for(const m of[ge,Ae.node,Ge,qe])m.hidden=!0;At(De,null);return}kr();const n=ei(),i=Ae.isEmpty(n),r=Oe==="compose"&&!i;ne.visible(r||i);const s=r?qe:Ge;Ve.parentElement!==s&&s.append(Ve),Fe.hidden=!r,Ge.hidden=r||!i,qe.hidden=!r,Ae.node.hidden=r,r||($t(),Ae.render(n)),ge.hidden=r;const l=wt();At(De,r||i?null:ji({status:et(),designs:l,ignored:Hn,staleSince:Dt()?Ce:null})),ti(r||i),ae.setAttribute("aria-pressed",String(r)),cr([ve,ge.firstElementChild,Ve,...Ae.node.children,Te])}const Dt=()=>!ve.hidden&&Ce!==null;function ti(e=!1){const t=wt(),n=t.length>0?Dt()?Ce:Math.max(...t.map(i=>i.updatedAt)):null;Te.hidden=e||!he||n===null,Te.classList.toggle("warn",Dt()),!Te.hidden&&n!==null&&(Zn.textContent=a("panelUpdated",{when:ze(n)}))}function ni(e,t){oe={...oe,[e]:t},Ai(orca,e,t),ii()}function ii(){!oe.openCanvasOnCreate&&le&&be(),ne.settingsChanged(),mt.sync(),J()}ye.addEventListener("click",()=>mt.toggle());ae.addEventListener("click",()=>{mt.close(),Oe!=="compose"&&(be(),Oe="compose",J()),ne.focus(),ne.agentsChanged()});Fe.addEventListener("click",()=>{be(),Oe="list",J(),ae.focus()});qe.addEventListener("keydown",e=>{e.isComposing||e.keyCode===229||e.key==="Escape"&&(e.preventDefault(),be(),Oe="list",J(),ae.focus())});function Yt(e){C!==(e||null)&&be(),C=e||null,z&&z.ws!==C&&Ee(),Bt=!1,Me.textContent="",J(),ne.workspaceChanged()}Z.addEventListener("change",()=>{Ze=!0,Yt(Z.value)});let Xe=!1;async function Vt(){let e=null;try{({ws:e}=await ke("dc.focused",{}))}catch{return}if(!(!e||e===C)){if(!X.some(t=>t.ws===e)&&(Xe=!1,await se(),!X.some(t=>t.ws===e))){Xe=!0;return}Xe=!1,Yt(e)}}async function Ar(){const e=Ze;Ze=!1,e||await Vt()}function Xt(){Ze||Vt(),he&&Date.now()-(Ce??0)>Sr&&se()}let ut=null;const Sr=1e3;async function Cr(){try{const{worker:e}=await ke("dc.ping",{},{timeoutMs:8e3});ut!==null&&e!==ut&&await se()}catch{}}let It=!1,Nt=!1;async function se(){if(It){Nt=!0;return}It=!0;try{do Nt=!1,await Lr();while(Nt)}finally{It=!1}Xe&&!Ze&&await Vt()}async function Lr(){let e;try{e=await ke("dc.home",{})}catch(t){const n=Ce!==null;ve.dataset.tone=n?"warning":"danger",Vn.innerHTML=M(n?"alert":"octagon",14),Jn.textContent=Ce!==null?a("panelStale",{time:new Intl.DateTimeFormat("en",{hour:"numeric",minute:"2-digit"}).format(Ce)}):a("panelLoadFailed",{error:In(xe(t))}),ve.hidden=!1,he&&J();return}ve.hidden=!0,Ce=Date.now(),ut=e.worker??ut,X=e.workspaces,fe=e.designs;for(const t of X)Je.set(t.ws,t.status);Yi(fe),he=!0,z&&fe.some(t=>t.ws===z.ws&&!z.known.has(t.slug))&&Ee(),J(),ne.workspaceChanged(),await gr()}async function Tr(){try{const{ws:t}=await ke("dc.focused",{});if(t)return t}catch{}const e=await orca.storage.get("home:lastWs").catch(()=>null);return typeof e=="string"?e:null}document.body.addEventListener("dragover",e=>{Array.from(e.dataTransfer?.types??[]).includes("Files")&&(e.preventDefault(),document.body.classList.add("drop"))});document.body.addEventListener("dragleave",()=>document.body.classList.remove("drop"));document.body.addEventListener("drop",e=>{e.preventDefault(),document.body.classList.remove("drop");const t=Array.from(e.dataTransfer?.files??[]);if(t.length===0)return;if(Ie()){Me.textContent=a("panelRemoteUnsupported");return}const n=t.find(i=>/\.zip$/i.test(i.name))??null;n?ne.importZip(n):ne.fail(a("dropZipOnly"))});C=await Tr();J();await se();ne.workspaceChanged();he&&Ae.isEmpty(ei())&&ne.focus();async function ri(e){if(!e.startsWith("pendingNew:")||await bt(e)!==!0)return;const t=e.slice(11);X.some(n=>n.ws===t)&&(Yt(t),await orca.storage.delete(e),ae.click())}orca.storage.onDidChange(({key:e})=>{ri(e)});for(const e of X)ri(`pendingNew:${e.ws}`);const Er=300,Or=1500;let Ue=null,hn=0;function Mr(){const e=Date.now();Ue?clearTimeout(Ue):hn=e;const t=Math.max(0,Math.min(Er,hn+Or-e));Ue=setTimeout(()=>{Ue=null,se()},t),Ue.unref?.()}orca.plugin.on("dc.changed",Mr);orca.plugin.on("dc.ready",()=>{se()});orca.plugin.on("dc.workspaces",()=>{Xe=!0,se()});orca.plugin.on("dc.status",({ws:e,status:t})=>{Je.set(e,t),Rt(t)?.state!=="working"&&(clearTimeout(We.get(e)?.timer),We.delete(e));const n=new Map(t.designs.map(i=>[i.slug,i.state]));fe=fe.map(i=>i.ws===e&&n.has(i.slug)?{...i,state:n.get(i.slug)}:i),J()});orca.plugin.on("dc.state",({ws:e,slug:t,state:n})=>{fe=fe.map(i=>i.ws===e&&i.slug===t?{...i,state:n}:i),J()});orca.settings?.onDidChange?.(()=>{Sn(orca).then(e=>{oe=e,ii()})});orca.on("workspace.created",()=>{se()});orca.on("workspace.removed",({workspaceId:e,workspaceListId:t})=>{C===(t??e)&&be(),se()});orca.on("workspace.changed",({context:e})=>{(!e||X.some(t=>t.ws===e.workspaceId&&t.ws!==C))&&be(),Ar(),ne.agentsChanged()});orca.on("agent.status.changed",()=>ne.agentsChanged());document.addEventListener("visibilitychange",()=>{document.visibilityState==="visible"&&Xt()});window.addEventListener("focus",Xt);new IntersectionObserver(e=>{e.some(t=>t.isIntersecting)&&Xt()}).observe(document.body);let Ir=0;const Nr=setInterval(()=>{!he||Oe!=="list"||(++Ir%2===0?J():ti(),le&&se(),Cr())},15e3);Nr.unref?.();
