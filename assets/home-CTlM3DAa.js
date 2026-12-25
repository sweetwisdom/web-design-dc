import{t as a,b as fn,e as o,r as un,a as qe,c as It,i as T,f as ni,d as ii,g as Yt,h as Ne,j as ri,n as ai,k as oi,l as ee,s as si}from"./prompts-3U-8AFkT.js";import{zipSync as li,strToU8 as ht}from"./browser-CPipGII5.js";const Vt=16e4,di=8*1024*1024,ci=24*1024*1024,pi=2e3,gn=di+Math.ceil(ci/3)*4+pi*256,fi=/^\[([a-z_]+)\]\s*/;function ui(e,t){const n=fi.exec(t.trim()),i=n?.[1],r=n?t.trim().slice(n[0].length).trim():t.trim();switch(i){case"no_agent":return a("errNoAgent");case"choose_agent":return a("errChooseAgent");case"terminal_not_agent":return a("errTerminalNotAgent");case"agent_launch":return a("errLaunch",{reason:r?`${r} `:""});case"workspace_not_focused":return a("errWorkspaceNotInFront");case"transfer_changed":return a("errTransferChanged");case"agent_not_ready":case"input_not_accepted":return r}const s=/Too big: expected .*?<=\s*(\d+)/.exec(r);return s?a("errTooLong",{max:s[1].replace(/\B(?=(\d{3})+(?!\d))/g," ")}):r||a("errGeneric")}function Ce(e){const t=e?.code,n=e instanceof Error?e.message:String(e);return ui(typeof t=="string"?t:void 0,n)}function gi(e){const t=/<=\s*(\d+)/.exec(e);return/^Too big/.test(e)&&t?a("problemTooBig",{max:t[1].replace(/\B(?=(\d{3})+(?!\d))/g," ")}):/^Too small/.test(e)?a("problemTooSmall"):/received undefined/.test(e)||/^Required/i.test(e)?a("problemRequired"):/expected .*received/.test(e)?a("problemType"):a("problemInvalid")}function hn(e){const t=e.trim();if(/ is missing$/.test(t))return a("errManifestMissing");if(/is not valid JSON/.test(t)){const l=/line (\d+)/.exec(t)?.[1];return l?a("errSyntaxLine",{line:l}):a("errSyntax")}const n=t.indexOf("design.json: ");if(n<0)return t;const i=t.slice(n+13).split("; ").filter(Boolean),r=/^([^:]+): (.*)$/.exec(i[0]??"");if(!r)return t;const s=i.length-1;return a("errField",{field:r[1],problem:gi(r[2])})+(s>0?a(s===1?"errMore_one":"errMore_other",{count:String(s)}):"")}const ct=["wireframe","prototype","other"],hi="prototype",bn={wireframe:"kind_wireframe",prototype:"highFidelity",other:"kind_other"},bt={wireframe:"briefPlaceholder_wireframe",prototype:"briefPlaceholder",other:"briefPlaceholder_other"},tt=e=>e==="other"?void 0:e,mn=["claude","codex","ask"],bi=["grid","list"],_t={terracotta:"#c2512f",magenta:"#b8327a",violet:"#7c4dd6",teal:"#0e7c86"},wn=Object.keys(_t),xn={defaultAgent:"claude",startKind:hi,openCanvasOnCreate:!0,designsList:"list",showOtherWorkspaces:!0,pinColor:"terracotta",showRequestBeforeSending:!0,notifyWhenFinished:!0,notifyWhenNeedsAnswer:!0},nt=(e,t,n)=>e.includes(t)?t:n,Re=(e,t)=>typeof e=="boolean"?e:t;function mi(e){const t=e&&typeof e=="object"?e:{},n=xn;return{defaultAgent:nt(mn,t.defaultAgent,n.defaultAgent),startKind:nt(ct,t.startKind,n.startKind),openCanvasOnCreate:Re(t.openCanvasOnCreate,n.openCanvasOnCreate),designsList:nt(bi,t.designsList,n.designsList),showOtherWorkspaces:Re(t.showOtherWorkspaces,n.showOtherWorkspaces),pinColor:nt(wn,t.pinColor,n.pinColor),showRequestBeforeSending:Re(t.showRequestBeforeSending,n.showRequestBeforeSending),notifyWhenFinished:Re(t.notifyWhenFinished,n.notifyWhenFinished),notifyWhenNeedsAnswer:Re(t.notifyWhenNeedsAnswer,n.notifyWhenNeedsAnswer)}}async function vn(e){try{return mi(await e?.settings?.get())}catch{return xn}}async function wi(e,t,n){try{await e?.settings?.set(t,n)}catch{}}const xi=e=>_t[e];class kn{constructor(t){this.options=t}options;entries=new Map;total=0;get chars(){return this.total}get(t,n){const i=this.entries.get(t);if(i)return this.entries.delete(t),this.entries.set(t,i),i.value;const r=n(),s={value:r,size:0};return this.entries.set(t,s),this.trim(t),r.then(l=>{if(this.entries.get(t)===s){if(l===null){this.delete(t);return}s.size=this.options.sizeOf(l),this.total+=s.size,this.trim(t)}},()=>{this.entries.get(t)===s&&this.delete(t)}),r}keep(t){for(const n of[...this.entries.keys()])t.has(n)||this.delete(n)}delete(t){const n=this.entries.get(t);n&&(this.total-=n.size,this.entries.delete(t))}trim(t){for(const n of[...this.entries.keys()]){if(this.entries.size<=this.options.maxEntries&&this.total<=this.options.maxChars)break;n!==t&&this.delete(n)}}}const vi=(e,t)=>orca.plugin.request(e,t),it={width:32,height:22};function yn(e){const t=it.width/e.width,n=e.height===null?t:Math.min(t,it.height/e.height);return{scale:n,boxWidth:Math.round(e.width*n*10)/10,boxHeight:e.height===null?it.height:Math.round(e.height*n*10)/10,frameHeight:e.height??it.height/n}}const ki=60,yi=new kn({maxEntries:ki,maxChars:gn,sizeOf:e=>e.length});function Ai(e,t,n,i){return yi.get(`${e}|${t}|${n}|${i}`,()=>un((r,s)=>vi("dc.artboard",{ws:e,slug:t,artboardId:n,offset:r,...s?{transfer:s}:{}})).then(({text:r,last:s})=>s.error||!r?null:r))}function Ci(e){const t=o("span","bthumb");t.setAttribute("aria-hidden","true");const n=o("span","pg"),i=yn(e);return n.style.width=`${i.boxWidth}px`,n.style.height=`${i.boxHeight}px`,t.append(n),t.classList.add("empty"),t}function Si(e,t,n,i,r){const s=`${t}|${n}|${r.id}|${i}`;if(e.dataset.key!==s){if(e.dataset.key=s,r.state!=="done"){e.querySelector("iframe")?.remove(),e.classList.add("empty");return}Ai(t,n,r.id,i).then(l=>{if(l===null||!e.isConnected||e.dataset.key!==s)return;let m=e.querySelector("iframe");m||(m=Li(r),e.querySelector(".pg").append(m),e.classList.remove("empty")),m.srcdoc=fn(l)}).catch(()=>{})}}function Li(e){const t=yn(e),n=o("iframe");return n.title=a("previewOf",{title:e.title}),n.setAttribute("sandbox",""),n.setAttribute("scrolling","no"),n.setAttribute("loading","lazy"),n.tabIndex=-1,n.style.width=`${e.width}px`,n.style.height=`${t.frameHeight}px`,n.style.transform=`scale(${t.scale})`,n.addEventListener("load",()=>n.classList.add("on")),n}const Dt=e=>`${e.ws}|${e.banner.kind}|${e.banner.slug??""}|${e.banner.round??""}|${e.banner.text}`;function qt(e,t,n){const i=o("div","st");if(i.insertAdjacentHTML("afterbegin",e),i.append(o("h2","",t)),n){const r=o("span","push muted");r.insertAdjacentHTML("afterbegin",n.mark),r.append(n.name),i.append(r)}return i}const pt=()=>'<svg class="spin info" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg>';function at(e,t){const n=o("p","say");n.setAttribute("role","status");const i=t?e.indexOf(t):-1;return t&&i>=0?n.append(e.slice(0,i),o("b","",t),e.slice(i+t.length)):n.textContent=e,n}function Xt(e,t,n){const i=o("button","btn raised sm");return i.type="button",t&&i.insertAdjacentHTML("afterbegin",T(t)),i.append(e),i.addEventListener("click",n),i}function Jt(e,t,n,i){const r=o("li"),s=o("span","mk");return s.innerHTML=i.state==="done"?T("check",14):i.state==="active"?pt():T("circle",14),r.append(s,Ci(i),o("span","t"),o("span","when")),An(r,e,t,n,i),r}function An(e,t,n,i,r){e.dataset.id=r.id,e.dataset.state=r.state,e.className=r.state==="pending"?"":r.state;const s=a(r.state==="done"?"panelBoardDone":r.state==="active"?"panelBoardActive":"panelBoardPending");e.querySelector(".t").textContent=r.title,e.querySelector(".when").textContent=r.state==="active"?s:"",e.title=`${r.title}: ${s}`,e.setAttribute("aria-label",`${r.title}, ${s}`),Si(e.querySelector(".bthumb"),t,n,i,r)}function Zt(e,t,n,i,r){const s=e??o("ol","tl");for(r.forEach((l,m)=>{const h=s.children[m];h&&h.dataset.id===l.id&&h.dataset.state===l.state?An(h,t,n,i,l):h?h.replaceWith(Jt(t,n,i,l)):s.append(Jt(t,n,i,l))});s.children.length>r.length;)s.lastElementChild.remove();return s}function Qt(e,t,n){const i=e??o("div","bar");for(i.setAttribute("role","progressbar"),i.setAttribute("aria-label",n),i.setAttribute("aria-valuemin","0"),i.setAttribute("aria-valuemax",String(t.length)),i.setAttribute("aria-valuenow",String(t.filter(r=>r.state==="done").length));i.children.length>t.length;)i.lastElementChild.remove();return t.forEach((r,s)=>{const l=i.children[s]??i.appendChild(o("i"));l.className=r.state==="done"?"done":r.state==="active"?"work":""}),i}function en(e,t,n){const i=e??o("div","tiles"),r=(s,l,m,h)=>{let w=i.children[h];if(!w){w=o("div","tile");const b=o("span","sq tone info");b.innerHTML=T(s,13);const v=o("span");v.append(o("span","fb-label"),o("br"),o("span","v num")),w.append(b,v),i.append(w)}w.querySelector(".fb-label").textContent=l,w.querySelector(".v").textContent=m};return r("grid",t.label,t.value,0),r("clock",a("panelTileStarted"),n,1),i}function Cn(e,t,n,i){e.firstElementChild||e.append(Xt(a("panelWatch"),"eye",()=>n.open(i)));let r=e.querySelector(".stop");if(!t.status.canStop){r?.remove();return}r||(r=Xt(a("panelStop"),"stop",()=>n.stop()),r.classList.add("stop"),e.append(r));const s=t.stop?.pending===!0,l=s?a("panelStopping"):a("panelStop");r.lastChild.textContent!==l&&(r.lastChild.textContent=l),r.classList.toggle("busy",s),s?r.setAttribute("aria-disabled","true"):r.removeAttribute("aria-disabled")}function Sn(e){if(!e.status.canStop||!e.stop?.failed||e.stop.pending)return null;const{elsewhere:t}=e.stop,n=o("p","stopfail",t===void 0?a("panelStopFailed"):t?a("panelStopFailedAt",{workspace:t}):a("panelStopFailedElsewhere"));return n.setAttribute("role","alert"),n}function Ti(e,t,n){const i=o("div","acts");Cn(i,e,t,n);const r=Sn(e);return r?[i,r]:[i]}function tn(e,t,...n){const i=o("section","card working");i.setAttribute("aria-label",a("panelWorking"));const r=o("div","wk");return r.append(...n),i.append(qt(pt(),a("panelWorking"),{mark:It(t),name:e}),r),i}const Ln=e=>e.banner.kind==="needs-answer"||e.agent.state==="needs-answer",$t=e=>e.run!==void 0?e.run:e.agent.state==="working"?e.agent:null;function mt(e,t,n){const i=`${n.agent??""}|${n.name}|${t}`;if(e instanceof HTMLElement&&e.dataset.answer===i)return e;const r=o("section","card callout tone warning");r.dataset.answer=i,r.setAttribute("aria-label",a("panelNeedsYou"));const s=o("div","wk");return s.append(at(t,null)),r.append(qt(T("msgDot",14),a("panelNeedsYou"),{mark:It(n.agent),name:n.name}),s),r}function Ei(e,t,n){const{status:i,designs:r,now:s}=t,{banner:l,agent:m,drawing:h}=i,w=m.name||a("bannerAgentFallback"),b=$t(i),v=Ln(i)?{text:l.kind==="needs-answer"?l.text:a("bannerNeedsAnswer",{agent:w}),agent:m.agent,name:w}:null;if(h&&b?.state==="working"){const M=b.name||a("bannerAgentFallback"),ie=h.mode==="creating",C=h.comments?{label:a("panelTileComments"),value:a("panelTileOf",{n:String(h.comments.done),total:String(h.comments.total)})}:{label:a("panelTileArtboards"),value:a("panelTileOf",{n:String(h.position),total:String(h.total)})},O=h.comments?a("panelProgressCommentsLabel",{done:String(h.comments.done),total:String(h.comments.total)}):a("panelProgressLabel",{n:String(h.position),total:String(h.total)}),u=r.find(Z=>Z.slug===h.slug),S=u?.kind==="wireframe"||u?.kind==="prototype"?a(`panelNoun_${u.kind}`):a("panelNoun_design"),$=ie?a("panelSayDrawing",{design:h.title,kind:S}):a("panelSayRevising",{design:h.title}),P=qe(b.since??s,s),y=`${i.ws}|${h.slug}|${h.mode}`,W=u?.updatedAt??0,D=e.firstElementChild,G=D?.nextElementSibling??null;if(D?.dataset.drawing===y){D.querySelector(".st .push").lastChild.textContent=M,D.querySelector(".say").textContent!==$&&D.querySelector(".say").replaceWith(at($,h.title)),en(D.querySelector(".tiles"),C,P),Qt(D.querySelector(".bar"),h.artboards,O),Zt(D.querySelector(".tl"),i.ws,h.slug,W,h.artboards),Cn(D.querySelector(".acts"),t,n,h.slug),D.querySelector(".stopfail")?.remove();const Z=Sn(t);Z&&D.querySelector(".wk").append(Z);const J=v?mt(G,v.text,v):null;J!==G&&G?.remove(),J&&J!==G&&e.append(J);return}e.replaceChildren();const j=tn(M,b.agent,at($,h.title),en(null,C,P),Qt(null,h.artboards,O),Zt(null,i.ws,h.slug,W,h.artboards),...Ti(t,n,h.slug));j.dataset.drawing=y,e.append(j),v&&e.append(mt(null,v.text,v));return}if(v){e.replaceChildren(mt(e.firstElementChild,v.text,v));return}e.replaceChildren(),m.state==="working"&&e.append(tn(w,m.agent,at(l.text,null)))}const Oi=`<x-dc>
  <main style="padding:28px;font-family:system-ui;color:#152c3a">
    <span data-dc-id="category" data-key="category" style="letter-spacing:3px;font-size:12px">STUDIO / 01</span>
    <h1 data-dc-id="title" data-key="title" style="margin:14px 0 22px;font-size:32px">设计概览</h1>
    <dc-import name="Progress"></dc-import>
  </main>
</x-dc>\r
`,Mi=`<x-dc>
  <section style="padding:22px;background:#e0f4eb;border-radius:16px">
    <div data-dc-id="label" data-key="label">本周完成</div>
    <strong data-dc-id="progress" data-key="progress" style="display:block;font-size:44px;margin-top:6px;color:#12795d">72%</strong>
    <div style="background:#c2dfd4;height:6px;border-radius:6px;margin-top:16px">
      <div style="background:#12795d;width:72%;height:100%;border-radius:6px"></div>
    </div>
  </section>
</x-dc>\r
`;function Ni(){const t=li({"overview/design.json":ht(JSON.stringify({version:1,title:"设计概览",kind:"prototype",artboards:[{id:"overview",title:"概览",file:"Overview.dc.html",width:420,height:340}]},null,2)),"overview/Overview.dc.html":ht(Oi),"overview/Progress.dc.html":ht(Mi)});return new File([new Uint8Array(t)],"overview.zip",{type:"application/zip"})}async function Ii(e,t){const n=await ni(t),{id:i}=await orca.plugin.request("dc.import.begin",{ws:e});for(let r=0;r<n.length;r+=Vt)await orca.plugin.request("dc.import.part",{ws:e,id:i,part:n.slice(r,r+Vt)});return orca.plugin.request("dc.import.commit",{ws:e,id:i},{timeoutMs:12e4})}const _i={wireframe:"kindBlurb_wireframe",prototype:"kindBlurb_prototype",other:"kindBlurb_other"},nn={wireframe:"kind_wireframe",prototype:"highFidelity",other:"kind_other"};function Di(e){const t=o("div","composer");let n=e.settings().startKind,i=!1;const r=o("div","field"),s=o("textarea","ta");s.id="f-brief",s.maxLength=2e4,s.placeholder=a(bt[n]),s.setAttribute("aria-label","设计需求"),r.append(s);const l=o("fieldset","field");l.setAttribute("aria-label","设计精度");const m=o("div","kinds"),h=new Map;for(const p of ct){const d=o("label","kind"),x=o("input");x.type="radio",x.name="kind",x.value=p,x.addEventListener("change",()=>{n=p,i=!0,s.placeholder=a(bt[p])}),h.set(p,x),d.title=a(_i[p]),d.append(x,o("b","",a(nn[p]))),m.append(d)}l.append(m);const w=()=>{for(const[p,d]of h)d.checked=p===n;s.placeholder=a(bt[n])},b=o("select");b.id="f-agent",b.setAttribute("aria-label",a("panelDrawnBy"));const v=o("label","agent"),M=o("span","label");v.append(o("span","mark"),M),v.insertAdjacentHTML("beforeend",T("chevronDown",14)),v.append(b);const ie=o("div","field"),C=ii("designTarget",H);let O=!1,u=!1;const S=o("button","switchMode");S.type="button";const $=o("span"),P=o("div","destination");P.append($,S),ie.append(P,C.node,v),S.onclick=()=>{O=!O,j.textContent="",H(),O&&U()};const y=o("button","btn pri");y.type="button";const W=o("span");y.insertAdjacentHTML("afterbegin",T("send")),y.append(W),y.title=a("panelCreateHint");const D=o("div","cta");D.append(y);const G=o("div","hint hint-ws"),j=o("div","error");j.setAttribute("role","alert");const Z=o("div","hint empty-line");Z.setAttribute("role","status");let J=null;function Je(p){Z.textContent=p,J&&clearTimeout(J),J=setTimeout(()=>Z.textContent="",3e3),J.unref?.()}const c=o("button","btn ghost","导入 ZIP");c.type="button",c.insertAdjacentHTML("afterbegin",T("upload"));const E=o("button","btn ghost","从 DC 模板新建");E.title="使用内置模板，无需 Agent",E.insertAdjacentHTML("afterbegin",T("grid")),E.onclick=async()=>{await he(Ni())};const k=o("div","localActions");k.append(E,c);const g=o("input");g.type="file",g.accept=".zip,application/zip",g.style.display="none";const z=o("div","form");z.append(r,l,ie,G,D,j,Z),t.append(z,k,g);let f=null,A=null;const F="native-picker";let te=!1,R="",Y=!1,re=0;const ce=p=>p==="running"&&f?a("panelRunningShort",{agent:Yt(f.agent??"agent")}):p===F?a("sendSheetPickAgent"):p?Ne(p):a("panelChooseAgent");function N(){const p=b.value;M.textContent=b.selectedOptions[0]?.text??ce(p),v.title=b.selectedOptions[0]?.text??"";const d=v.querySelector(".mark");d.innerHTML=!p||p===F?"":It(p==="running"?f?.agent:p)}function B(){const{defaultAgent:p}=e.settings();if(b.textContent="",f&&b.append(new Option(a("panelRunning",{title:Yt(f.agent??"agent")}),"running")),te){b.append(new Option(a("sendSheetPickAgent"),F)),b.value=f&&A!==F?"running":F,N();return}if(p==="ask"&&!f&&!A){const L=new Option(a("panelChooseAgent"),"");L.disabled=!0,b.append(L)}const d=p==="ask"?[]:[p];for(const L of[...d,...["claude","codex","gemini","opencode"].filter(_=>!d.includes(_))])b.append(new Option(a("panelNewAgent",{agent:Ne(L)}),L));const x=Array.from(b.options,L=>L.value);A&&!x.includes(A)&&(A=null),b.value=A??x[0],N()}b.addEventListener("change",()=>{A=b.value,H(),N()});let fe=null;async function U(){const p=e.workspace()??"";R=p,Y=!!p;const d=++re;H();let x=null,L=!1;if(p)try{const{rows:_,nativePicker:be}=await e.request("dc.agents",{ws:p});L=be===!0,_.length===1&&_[0].terminalId&&(x={terminalId:_[0].terminalId,title:_[0].title??_[0].agent??"agent",agent:_[0].agent??null})}catch{}(e.workspace()??"")!==p||d!==re||(f&&!x&&j.textContent===a("errTerminalNotAgent")&&(j.textContent=""),f=x,Y=!1,te=L,B(),H())}let K=!1;function H(){const p=e.workspace();C.node.hidden=O,v.hidden=!O,$.textContent=O?"使用 Agent":"发送到聊天",S.textContent=O?"返回聊天":"使用 Agent",K||(W.textContent=O?b.value==="running"?"发送给运行中的 Agent":"启动新 Agent":"发送设计需求");const d=O?!Y&&b.value:C.select.value;y.disabled=K||u||!d||!p||!s.value.trim(),z.inert=K,E.disabled=c.disabled=!p||K||u,y.setAttribute("aria-busy",String(K)),G.textContent=e.workspaceCount()===0?a("panelNoWorkspace"):p?"":a("panelChooseWorkspace"),G.hidden=!G.textContent}async function Ze(){const p=s.value.trim(),d=e.workspace();if(y.disabled||!d)return;const x=C.select.value,L=O?b.value:"chat";if(L==="running"&&!f)return;const _=tt(n);let be="";if(L==="chat")try{const ae=await orca.plugin.request("wd.previewNew",{ws:d,target:x,brief:p,kind:_}),et=()=>!K&&d===e.workspace()&&x===C.select.value&&!O&&p===s.value.trim()&&_===tt(n);if(!et()||!await ri("发送设计需求",C.title,a(nn[n])+" · "+p,ae.text)||!et())return;be=ae.requestId}catch(ae){j.textContent=Ce(ae);return}const ei=e.beginStart();K=!0,W.textContent=L==="running"||L==="chat"?"正在发送…":L===F?a("sendSheetPicking"):a("panelStarting",{agent:Ne(L)}),H(),j.textContent="";const ti=e.knownSlugs(d);let Qe,Gt=L==="chat"?C.title:ce(L);try{if(await orca.storage.set("home:lastWs",d).catch(()=>{}),L==="chat"){const ae=await orca.plugin.request("wd.createInChat",{ws:d,target:x,requestId:be,brief:p,kind:_},{timeoutMs:95e3});ae.creation?.requestId===be&&(Qe=ae.creation)}else if(L==="running"&&f)await e.request("dc.init",{ws:d}),Qe=(await e.request("dc.send",{ws:d,kind:"new",text:ai(p,_),terminalId:f.terminalId},{timeoutMs:12e4}))?.creation;else{const{defaultAgent:ae}=e.settings(),et=L===F?{nativePicker:!0,...ae==="ask"?{}:{agent:ae}}:{agent:L},Fe=await e.request("dc.start",{ws:d,brief:p,...tt(n)?{kind:tt(n)}:{},...et},{timeoutMs:12e4});if(Fe?.cancelled)return;Qe=Fe?.creation,Fe?.agent&&(Gt=Ne(Fe.agent))}}catch(ae){j.textContent=Ce(ae),L==="chat"&&C.clear();return}finally{K=!1,H()}s.value="",H(),d===e.workspace()&&e.started({ws:d,brief:p,known:ti,agent:Gt,start:ei,creation:Qe})}y.addEventListener("click",()=>{Ze()}),s.addEventListener("input",H),s.addEventListener("keydown",p=>{p.isComposing||p.keyCode===229||p.key==="Enter"&&(p.metaKey||p.ctrlKey)&&(p.preventDefault(),Ze())});async function he(p){const d=e.workspace();if(!(!p||u||K)){if(!d){j.textContent=a("chooseWorkspaceFirst");return}j.textContent="",u=!0,H();try{await orca.storage.set("home:lastWs",d);const x=await Ii(d,p);await e.request("dc.open",{ws:d,slug:x.slug}),Je(x.kept?.length?a("designImportedKept",{title:x.title,files:x.kept.join(", ")}):a("designImported",{title:x.title})),await e.imported()}catch(x){j.textContent=Ce(x)}finally{u=!1,H()}}}async function ze(){try{await he(g.files?.[0]??null)}finally{g.value=""}}g.addEventListener("change",()=>{ze()}),c.addEventListener("click",()=>g.click()),w(),B(),H();let Me=!1,He=null;return{node:t,visible(p){Me=p,this.workspaceChanged()},focus:()=>s.focus(),workspaceChanged(){H();const p=Me?e.workspace():null;p!==He&&(He=p,oi(),O=!1,C.load(p?{ws:p}:void 0),H()),O&&p&&p!==R&&U()},agentsChanged(){!O||!Me||(fe&&clearTimeout(fe),fe=setTimeout(()=>{U()},150),fe.unref?.())},settingsChanged(){i||(n=e.settings().startKind,w()),B(),H()},importZip:he,say:Je,fail:p=>j.textContent=p}}const qi=`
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
.context { display: flex; margin-top: 6px; }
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

/* Reduced motion (UI guide §8): no movement, scale or blur, only fades of 150ms or less; the spinner and the bar's light hold still. */
@media (prefers-reduced-motion: reduce) {
  .spin, .bar i.work { animation: none; }
  .menu { animation: fade 100ms linear both; }
  .design, .btn, .linkrow .ic, .mi .r .ic, .thumb iframe, .tl .bthumb iframe { transition: none; }
  .btn:active, .design.tile:active { transform: none; }
  .more[aria-expanded="true"] .ic:last-child, .mi[aria-expanded="true"] .r .ic { transform: none; }
  .design.fresh { animation: fade 120ms linear both; }
  .enter { animation: fade 150ms linear both; animation-delay: 0ms; }
}
`,Ot=e=>{const{resolved:t,changedArtboards:n,unfinished:i}=e.state.reasons;return e.state.state==="needs-you"&&(t>0||n.length>0||!!i)};function wt(e,t){const{agent:n}=e,i=n.name||a("bannerAgentFallback");return n.state==="none"?a("headlineNoAgent"):n.state==="done"?n.since!==null?a("headlineAgentDone",{agent:i,when:qe(n.since,t)}):a("bannerAgentDone",{agent:i}):a("headlineAgentIdle",{agent:i})}const $i=(e,t)=>t-e<6e4?a("headlineStaleNow"):a("headlineStale",{when:qe(e,t).replace(/ ago$/,"")});function Wi(e){const{status:t,designs:n}=e,i=e.now??Date.now();if(!t||n.length===0)return null;const{agent:r,drawing:s,banner:l}=t,m=r.name||a("bannerAgentFallback"),h=n.length;if(e.staleSince!=null)return{pill:ee("bannerDesigns",h),rest:$i(e.staleSince,i),warn:!0};const w=n.filter(u=>!e.ignored?.(u)),b=w.reduce((u,S)=>u+S.state.reasons.unsent,0),v=n.filter(u=>u.state.state!=="working").length,M=v>0?ee("headlineReady",v):"";if(r.state==="needs-answer"||l.kind==="needs-answer")return{pill:a("headlineAnswer",{agent:m}),rest:""};if(r.state==="working"){if(s&&(l.kind==="drawing"||l.kind==="revising")){const u=t.run?.name||m;return{pill:s.mode==="creating"?a("headlineDrawing",{agent:u,n:String(s.position),total:String(s.total)}):s.comments?a("headlineRevisingComments",{agent:u,done:String(s.comments.done),total:String(s.comments.total)}):a("headlineRevising",{agent:u}),rest:M}}return{pill:a("headlineWorking",{agent:m}),rest:M}}const ie=w.filter(Ot).length,C=w.filter(u=>u.state.state==="needs-you").length,O=b>0?ee("headlineToSend",b):"";return ie>0?{pill:ee("headlineReview",ie),rest:O}:b>0?{pill:ee("headlineToSend",b),rest:wt(t,i)}:C>0?{pill:ee("headlineNeedsYou",C),rest:wt(t,i)}:{pill:ee("bannerDesigns",h),rest:wt(t,i)}}function rn(e){const t=e.querySelector(".hl-lead"),n=e.querySelector(".hl-rest");e.classList.toggle("wrapped",!!(t&&n&&n.offsetTop>t.offsetTop+2))}const an=new WeakSet;function xt(e,t){if(e.hidden=t===null,!t){e.replaceChildren(),delete e.dataset.key;return}const n=`${t.pill}|${t.rest}|${t.warn?1:0}`;if(e.dataset.key===n)return;e.dataset.key=n;const i=o("span","hl-lead"),r=o("span","hl-pill",t.pill);if(r.title=t.pill,i.append(r),!t.rest){e.replaceChildren(i),e.classList.remove("wrapped");return}i.append(o("span","hl-sep"," · "));const s=o("span",`hl-rest${t.warn?" warn":""}`,t.rest);e.replaceChildren(i," ",s),rn(e),!an.has(e)&&typeof ResizeObserver<"u"&&(an.add(e),new ResizeObserver(()=>rn(e)).observe(e))}const on=(e,t)=>e&&e!==t?`${e} · ${t}`:t;function zi(e){const{resolved:t,changedArtboards:n,isNew:i,unsent:r,unfinished:s}=e.reasons,l=[];s?l.push(a("panelUnfinished",{done:String(s.done),total:String(s.total)})):t>0?l.push(ee("panelResolved",t)):i?l.push(a("panelIsNew")):n.length>0&&l.push(ee("panelChanged",n.length));const m=l.length>0;return r>0&&l.push(ee("panelUnsent",r)),{dot:m?"done":"pin",text:l.join(", ")}}function rt(e){return!e.storageError||e.state.state==="working"?null:a(e.storageError.file==="comments.json"?"panelCommentsUnreadable":"panelTweaksUnreadable")}const Tn=e=>e&&e.charAt(0).toUpperCase()+e.slice(1)+(/[.?!]$/.test(e)?"":".");function Hi(e,t){if(e.error)return{mark:"error",pill:{text:a("panelState_unreadable"),tone:"danger"}};if(e.storageError&&e.state.state!=="working")return{mark:"error",pill:{text:a(e.storageError.file==="comments.json"?"panelState_commentsUnreadable":"panelState_tweaksUnreadable"),tone:"danger"}};const{state:n,reasons:i}=e.state;if(n==="working"){const r=t&&t.slug===e.slug?t:null;return{mark:"working",pill:{text:r?r.mode==="creating"?a("panelState_drawing",{n:String(r.position),total:String(r.total)}):r.comments?a("panelState_revisingComments",{done:String(r.comments.done),total:String(r.comments.total)}):a("panelState_revising"):a("panelState_working"),tone:"info"}}}if(n==="needs-you"){if(i.unfinished&&i.resolved===0&&i.changedArtboards.length===0)return{mark:"review",pill:{text:a("panelState_unfinished"),tone:"warning"}};if(i.resolved>0||i.changedArtboards.length>0)return{mark:"review",pill:{text:a("panelState_review"),tone:"warning"}};if(i.unsent>0)return{mark:"unsent",pill:{text:ee("panelState_send",i.unsent),tone:"warning"}}}return{mark:"rest",pill:null}}const Fi=(e,t)=>orca.plugin.request(e,t),En=new IntersectionObserver(e=>{for(const t of e){const n=t.target;if(n.dataset.in=t.isIntersecting?"1":"",!t.isIntersecting){n.querySelector("iframe")?.remove();continue}n.clientWidth===0||n.querySelector("iframe")||Wt(n)}}),Ri=40,On=new kn({maxEntries:Ri,maxChars:gn,sizeOf:e=>e.text.length}),Mn=e=>`${e.ws}/${e.slug}/${e.updatedAt}`;function Bi(e,t,n){return On.get(n,()=>un((i,r)=>Fi("dc.cover",{ws:e,slug:t,offset:i,...r?{transfer:r}:{}})).then(({text:i,last:r})=>i&&r.width?{text:i,width:r.width}:null))}function Pi(e){On.keep(new Set(e.map(Mn)))}function Nn(e,t){const n=Number(e.dataset.width);if(!n||t.clientWidth===0)return;const i=Math.min(1,t.clientWidth/n);e.style.width=`${n}px`,e.style.height=`${Math.ceil(t.clientHeight/i)}px`,e.style.left=`${Math.max(0,(t.clientWidth-n*i)/2)}px`,e.style.transform=`scale(${i})`}let vt=null;const ji=new ResizeObserver(()=>{vt===null&&(vt=requestAnimationFrame(()=>{vt=null;for(const e of document.querySelectorAll(".thumb > iframe"))Nn(e,e.parentElement)}))}),Ui=e=>ji.observe(e);async function Wt(e,t=!1){const{ws:n,slug:i,key:r}=e.dataset;if(!(!n||!i||!r||e.dataset.loading||e.dataset.broken)&&e.clientWidth!==0){e.dataset.loading="1";try{const s=await Bi(n,i,r);if(!s||!e.isConnected||e.dataset.in!=="1"||e.dataset.key!==r||e.querySelector("iframe")||e.clientWidth===0)return;const l=o("iframe");l.title=a("previewOf",{title:e.dataset.title??""}),l.setAttribute("sandbox",""),l.setAttribute("scrolling","no"),l.tabIndex=-1,l.dataset.width=String(s.width),l.addEventListener("load",()=>l.classList.add("on")),Nn(l,e),l.srcdoc=fn(s.text),e.append(l)}catch{}finally{delete e.dataset.loading,e.isConnected&&e.dataset.in==="1"&&e.dataset.key!==r&&!e.querySelector("iframe")&&!t&&Wt(e,!0)}}}function Ki(){const e=o("span","thumb");return e.append(o("span","ph")),En.observe(e),e}function Gi(e){En.unobserve(e)}function Yi(e){const t=o("span","warn");return t.innerHTML=T("warn",20),t.setAttribute("role","img"),t.setAttribute("aria-label",a("designUnreadable")),t.title=e,t}function Vi(e,t){const n=Mn(t);e.dataset.broken=t.error?"1":"",e.querySelector(".ph").textContent=t.title,e.dataset.title=t.title,e.dataset.key!==n&&(e.querySelector("iframe")?.remove(),e.dataset.ws=t.ws,e.dataset.slug=t.slug,e.dataset.key=n,e.dataset.in==="1"&&Wt(e)),e.querySelector(".warn")?.remove(),t.error&&(e.querySelector("iframe")?.remove(),e.append(Yi(t.error)))}const Xi=e=>a("panelUnreadable",{reason:hn(e)}),kt=12,Ji=8,yt=e=>`${e.ws}/${e.slug}`,sn=e=>t=>!e.chosen||t.ws===e.chosen,Zi={rest:()=>'<i class="rest"></i>',review:()=>T("msgDot",14).replace('class="ic"','class="ic b warning"'),unsent:()=>T("send",14).replace('class="ic"','class="ic b warning"'),working:pt,error:()=>T("octagon",14).replace('class="ic"','class="ic b danger"')},Qi=e=>ct.includes(e.kind??"")?a(bn[e.kind]):null;function er(e,t){const n=o("div","sections"),i=new Map,r=new Map;let s=null;function l(c,E,k){const g=o("section",`card ${k}`);g.setAttribute("aria-label",c);const z=o("div","st");z.insertAdjacentHTML("afterbegin",E);const f=o("span","count num");z.append(o("h2","",c),f);const A=o("div");return g.append(z,A),{box:g,head:z,count:f,body:A}}const m=l(a("panelNeedsYou"),T("msgDot",14),"callout tone warning"),h=l(a("panelAllDesigns"),T("grid",14),"designs");h.head.append(o("span","push")),h.head.lastElementChild.append(t.layoutButton,t.newButton);const w=o("input","filter");w.type="search",w.placeholder=a("filterDesigns"),w.setAttribute("aria-label",a("filterDesigns")),w.addEventListener("input",()=>e.filterChanged(w.value)),w.addEventListener("keydown",c=>{c.isComposing||c.keyCode===229||c.key!=="Escape"||!w.value||(c.preventDefault(),w.value="",e.filterChanged(""))});const b=o("div"),v=o("div","linkrow quiet"),M=o("button","linkrow action");M.type="button",M.addEventListener("click",()=>e.showAll()),h.body.append(w,b,v,M);const ie=o("div");m.body.append(ie);const C=o("button","linkrow action more");C.type="button",C.setAttribute("aria-expanded","false");const O=o("span","ell");C.append(O),C.insertAdjacentHTML("afterbegin",T("folder",14)),C.insertAdjacentHTML("beforeend",T("chevronRight",14)),C.addEventListener("click",()=>e.toggleOthers());const u=o("div","others"),S=o("button","linkrow action");S.type="button",S.addEventListener("click",()=>e.showAll()),h.body.append(C,u),n.append(m.box,h.box),Ui(n);function $(c){const E=o("div",`design ${c}`),k=o("button","open");k.type="button";const g=o("span","mark");g.setAttribute("aria-hidden","true");const z=Ki(),f=o("div","tx"),A=o("span","t"),F=o("span","w num"),te=o("span","t1");te.append(A,F);const R=o("div","s");f.append(te,R),c==="mini"&&k.append(g),k.append(z,f);const Y=o("div","acts"),re=o("div","note error");re.hidden=!0,E.append(k,Y);const ce={root:E,open:k,mark:g,thumb:z,tx:f,title:A,when:F,line:R,acts:Y,actsKey:"",note:re,design:void 0};if(c!=="item"){const N=o("button","ib designMore","⋯");N.type="button",N.setAttribute("aria-haspopup","menu"),N.setAttribute("aria-expanded","false"),N.onclick=()=>{const B=ce.design;tr(N,B,e,fe=>D(ce,B,fe))},E.append(N)}return k.addEventListener("click",()=>{re.hidden=!0;const N=ce.design;e.open(N,c==="item"&&G(N)?"review":void 0).catch(B=>{re.textContent=a("panelOpenFailed",{title:N.title,reason:Ce(B)}),re.hidden=!1})}),ce}const P=c=>o("span",`pill tone ${c.tone}`,c.text),y=()=>{const c=o("span","sep"," · ");return c.setAttribute("aria-hidden","true"),c};function W(c,E,k,g,z="btn raised sm",f){const A=o("button",z);return A.type="button",k&&A.insertAdjacentHTML("afterbegin",T(k,14)),A.append(E),f&&(A.setAttribute("aria-label",f),A.title=f),A.addEventListener("click",()=>{c.note.hidden=!0,g()}),A}function D(c,E,k){c.note.textContent=a("panelOpenFailed",{title:E.title,reason:Ce(k)}),c.note.hidden=!1}const G=c=>!c.error&&!rt(c)&&c.state.reasons.unsent>0;function j(c,E){const{kind:k,design:g}=c,z=`${k}|${yt(g)}`;E.add(z);let f=i.get(z);f||(f=$(k),i.set(z,f),s&&!s.has(yt(g))&&f.root.classList.add("fresh")),f.design=g,f.root.querySelector(".designMore")?.setAttribute("aria-label",g.title+" 的更多操作"),Vi(f.thumb,g),f.title.textContent=g.title;const{mark:A,pill:F}=Hi(g,c.drawing);f.root.dataset.mark=A,k==="mini"&&(f.mark.innerHTML=Zi[A]());const te=[],R=U=>{te.length?te.push(y(),U):te.push(U)},Y=U=>o("span","ell",U);let re=F?.text??"";if(k==="item")f.line.className="s sub",te.push(o("span","",c.say??"")),re=c.say??"";else if(k==="tile"){f.line.className="s",F&&R(P(F));const U=g.openComments&&!g.storageError?` · ${ee("openComments",g.openComments)}`:"",K=[...c.where?[c.where]:[],`${qe(g.updatedAt)}${U}`];R(Y(K.join(" · "))),f.line.title=K.join(" · ")}else{f.line.className="s",F&&R(P(F));const U=ee("artboards",g.artboards),K=Qi(g),H=rt(g);g.error?R(Y(hn(g.error))):H?R(Y(H)):A==="working"?K&&R(Y(K)):F?R(Y(U)):(R(Y(U)),K&&R(Y(K))),c.where&&R(Y(c.where))}f.line.replaceChildren(...te),f.when.hidden=k==="tile",f.when.textContent=k==="tile"?"":si(g.updatedAt),f.when.title=qe(g.updatedAt),f.root.title=g.error??g.storageError?.detail??`${g.workspaceName} · ${g.slug}`;const ce=k!=="item"&&g.openComments&&!g.storageError?ee("openComments",g.openComments):"";f.open.setAttribute("aria-label",[a("panelOpenAria",{title:g.title}),g.error?a("designUnreadable"):re,ce].filter(Boolean).join(", "));const N=c.actions,B=!!N&&G(g),fe=N?`${N.later}|${B}|${g.title}`:"";return f.acts.hidden=!N,f.actsKey!==fe&&(f.actsKey=fe,f.acts.replaceChildren(),N&&f.acts.append(W(f,a(B?"panelOpenReview":"panelOpen"),null,()=>f.open.click(),"btn raised sm",B?void 0:a("panelOpenAria",{title:g.title}))),B?f.acts.append(W(f,a("panelIgnoreReminder"),"trash",()=>e.ignore(f.design),"btn ghost sm")):N?.later&&f.acts.append(W(f,a("panelLater"),null,()=>e.later(),"btn ghost sm"))),f.tx.append(f.note),f.root}function Z(c,E){for(E.forEach((k,g)=>{c.children[g]!==k&&c.insertBefore(k,c.children[g]??null)});c.children.length>E.length;)c.lastElementChild.remove()}function J(c,E,k,g=""){k.className!==g&&(k.className=g),Z(k,c.map(z=>j(z,E)))}function Je(c){const E=new Set,k=sn(c),g=c.designs.filter(k),z=new Set(c.workspaces.map(d=>d.ws)),f=c.designs.filter(d=>!k(d)&&z.has(d.ws)),A=c.filter.trim().toLocaleLowerCase(),F=d=>!A||[d.title,d.workspaceName,d.project??""].some(x=>x.toLocaleLowerCase().includes(A)),te=A||c.showAll?1/0:kt,R=c.layout==="list",Y=R?"mini":"tile",re=c.workspaces.find(d=>d.ws===c.chosen),ce=d=>on(d.project,d.workspaceName),N=d=>re?{}:{where:ce(d)},B=g.length>0,U=g.filter(d=>d.state.state==="needs-you"||rt(d)!==null).filter(d=>!c.ignored(d)&&(!c.later||!Ot(d)||d.state.reasons.unsent>0||d.error)),K=U.find(d=>Ot(d)&&!c.later);m.box.hidden=U.length===0,m.count.textContent=U.length?String(U.length):"",J(U.map(d=>{const x=rt(d);return{kind:"item",design:d,drawing:c.drawing,say:d.error?Xi(d.error):x??Tn(zi(d.state).text),actions:{later:d===K},...N(d)}}),E,ie);const H=g.filter(F);h.count.textContent=B?String(g.length):"",h.head.hidden=!B,w.hidden=!(B&&(g.length>=Ji||A)),w.value!==c.filter&&(w.value=c.filter),v.hidden=!B||H.length>0,v.textContent=A?a("noMatchingDesigns"):"",J(H.slice(0,te).map(d=>({kind:Y,design:d,drawing:c.drawing,...N(d)})),E,b,R?"":"grid"),b.hidden=!B;const Ze=f.filter(F),he=c.showOthers&&f.length>0;C.hidden=!he,u.hidden=!he||!(c.othersOpen||A),O.textContent=ee("panelOtherDesigns",f.length),C.setAttribute("aria-expanded",String(!u.hidden));const ze=[],Me=new Set;if(he){let d=te;for(const x of c.workspaces){const L=Ze.filter(be=>be.ws===x.ws).slice(0,Math.max(0,d));if(L.length===0)continue;d-=L.length,Me.add(x.ws);let _=r.get(x.ws);_||(_={box:o("div"),heading:o("div","ws-heading fb-label"),list:o("div")},_.box.append(_.heading,_.list),r.set(x.ws,_)),_.heading.textContent=on(x.project,x.name),J(L.map(be=>({kind:Y,design:be,drawing:null})),E,_.list,R?"":"grid"),ze.push(_.box)}}for(const d of[...r.keys()])Me.has(d)||r.delete(d);const He=!!A||c.showAll,p=he&&!He&&f.length>kt;p&&(S.textContent=a("showAll",{count:String(f.length)})),Z(u,p?[...ze,S]:ze),M.hidden=He||g.length<=kt,M.textContent=a("showAll",{count:String(g.length)}),h.box.hidden=!B&&!he;for(const[d,x]of i)E.has(d)||(Gi(x.thumb),i.delete(d));s=new Set(c.designs.map(yt))}return{node:n,render:Je,isEmpty:c=>!c.designs.some(sn(c))}}function tr(e,t,n,i){const r=o("div","menu designMenu");r.popover="auto",r.setAttribute("role","menu"),r.setAttribute("aria-label",t.title);const l=[["打开",()=>n.open(t)],["打开文件位置",()=>ln(t,!0)],["复制工程路径",()=>ln(t,!1)],["导出…",()=>n.open(t,"export")]].map(([b,v])=>{const M=o("button","mi",b);return M.type="button",M.setAttribute("role","menuitem"),M.tabIndex=-1,M.onclick=()=>{r.hidePopover(),e.focus(),v().catch(i)},r.append(M),M});r.onkeydown=b=>{const v=l.indexOf(document.activeElement);b.key==="Tab"||b.key==="Escape"?(b.key==="Escape"&&b.preventDefault(),r.hidePopover(),e.focus()):(b.key==="ArrowDown"||b.key==="ArrowUp")&&(b.preventDefault(),l[(v+(b.key==="ArrowDown"?1:-1)+l.length)%l.length].focus())},r.ontoggle=()=>{r.matches(":popover-open")||(e.setAttribute("aria-expanded","false"),r.remove())},document.body.append(r),e.setAttribute("aria-expanded","true"),r.showPopover();const{right:m,bottom:h,top:w}=e.getBoundingClientRect();r.style.left=Math.max(6,m-r.offsetWidth)+"px",r.style.top=Math.max(6,h+r.offsetHeight+6>innerHeight?w-r.offsetHeight:h)+"px",l[0].focus()}async function ln({ws:e,slug:t},n){const{path:i,launched:r}=await orca.plugin.request("wd.location",{ws:e,slug:t,open:n});if(r)return;const s=o("dialog","designLocation");s.setAttribute("aria-label","设计文件位置");const l=o("textarea");l.readOnly=!0,l.value=i,l.setAttribute("aria-label","工程目录");const m=o("button","btn raised","复制路径");m.onclick=async()=>{try{await navigator.clipboard.writeText(i),m.textContent="已复制"}catch{l.focus(),l.select(),m.textContent=document.execCommand("copy")?"已复制":"请手动复制"}};const h=o("button","btn ghost","关闭");h.onclick=()=>s.close(),s.append(o("p","",n?"未能启动文件管理器，请复制工程目录。":"工程目录"),l,m,h),document.body.append(s),s.onclose=()=>s.remove(),s.showModal()}const nr=1e3,ir=60,rr=Date.now(),At=new WeakSet;function ar(e){const t=Date.now()-rr<nr;let n=0;for(const i of e){if(!i)continue;const r=i;if(r.hidden||r.closest("[hidden]")){At.delete(r);continue}if(At.has(r)){n+=1;continue}At.add(r),r.style.setProperty("--enter-delay",`${t?n*ir:0}ms`),r.classList.add("enter");const s=m=>{m&&m.target!==r||(r.classList.remove("enter"),r.removeEventListener("animationend",s))};r.addEventListener("animationend",s),setTimeout(()=>s(),1200).unref?.(),n+=1}}const dn=e=>e==="ask"?a("agentAsk"):Ne(e),cn=e=>a(bn[e]);function or(e){const t=o("div");t.hidden=!0;const n=o("div","dim"),i=o("div","menu");i.setAttribute("role","menu"),i.setAttribute("aria-label",a("panelSettings")),t.append(n,i);let r=null;const s=()=>[...i.querySelectorAll("[role^='menuitem']")],l=u=>o("h3","",u),m=()=>o("div","msep"),h=(u,S,$,P,y="mi")=>{const W=o("button",y);W.type="button",W.setAttribute("role",u),$!==null&&W.setAttribute("aria-checked",String($)),W.tabIndex=-1;const D=o("span","ck");return $&&(D.innerHTML=T("check")),W.append(D,S),W.addEventListener("click",P),W},w=(u,S)=>h("menuitemcheckbox",S,e.settings()[u],()=>e.change(u,!e.settings()[u]));function b(u,S,$,P){const y=h("menuitem",S,null,()=>{r=r===u?null:u,v()});y.setAttribute("aria-haspopup","menu"),y.setAttribute("aria-expanded",String(r===u));const W=o("span","r",$);W.insertAdjacentHTML("beforeend",T("chevronRight",12)),y.append(W);const D=[y];if(r===u)for(const G of P){const j=e.settings()[u]===G.value,Z=h("menuitemradio",G.label,j,()=>e.change(u,G.value),"mi opt");if(G.dot){const J=o("i","dot");J.style.background=G.dot,Z.append(J)}D.push(Z)}return D}function v(){const u=e.settings(),S=s().indexOf(document.activeElement),$=u.defaultAgent==="ask"?null:u.defaultAgent,P=wn.map(y=>({value:y,label:a(`pin_${y}`),dot:_t[y]}));i.replaceChildren(l(a("setNewDesigns")),...b("defaultAgent",a("setDrawnBy"),dn(u.defaultAgent),mn.map(y=>({value:y,label:dn(y)}))),...b("startKind",a("setStartAs"),cn(u.startKind),ct.map(y=>({value:y,label:cn(y)}))),w("openCanvasOnCreate",a("setOpenCanvas")),m(),l(a("setReview")),w("showRequestBeforeSending",a("setShowRequest")),...b("pinColor",a("setPinColour"),a(`pin_${u.pinColor}`),P),m(),l(a("setNotify",{agent:$?Ne($):a("agentFallback")})),w("notifyWhenFinished",a("setNotifyFinished")),w("notifyWhenNeedsAnswer",a("setNotifyAnswer")),m(),l(a("setThisList")),w("showOtherWorkspaces",a("setShowOthers")),h("menuitemcheckbox",a("setShowGrid"),u.designsList==="grid",()=>e.change("designsList",u.designsList==="grid"?"list":"grid")),m(),o("div","mfoot",a("setAlsoInOrca"))),S>=0&&s()[Math.min(S,s().length-1)]?.focus()}function M(){window.focus(),s()[0]?.focus()}function ie(){v(),t.hidden=!1,e.anchor.setAttribute("aria-expanded","true"),document.addEventListener("keydown",O),M(),requestAnimationFrame(()=>{!t.hidden&&!i.contains(document.activeElement)&&M()})}function C(u=!0){t.hidden||(t.hidden=!0,r=null,document.removeEventListener("keydown",O),e.anchor.setAttribute("aria-expanded","false"),u&&e.anchor.focus())}function O(u){const S=s(),$=S.indexOf(document.activeElement),P=y=>{u.preventDefault(),S[(y+S.length)%S.length]?.focus()};u.key==="Escape"?(u.preventDefault(),C()):u.key==="ArrowDown"||u.key==="ArrowRight"?P($+1):u.key==="ArrowUp"||u.key==="ArrowLeft"?P($<0?S.length-1:$-1):u.key==="Home"?P(0):u.key==="End"?P(S.length-1):u.key==="Tab"&&C(!1)}return n.addEventListener("click",()=>C()),{node:t,open:ie,close:()=>C(),toggle:()=>t.hidden?ie():C(),isOpen:()=>!t.hidden,sync(){t.hidden||v()}}}const sr=`/* Fishbone UI tokens, v1. Load first in every Fishbone html panel (copy this file into the plugin;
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
`,we=(e,t,n)=>orca.plugin.request(e,t,n),ft=e=>Promise.resolve(orca.storage.get(e)).catch(()=>{}),ot=(e,t)=>{Promise.resolve(orca.storage.set(e,t)).catch(()=>{})};let X=[],pe=[];const Ge=new Map;let se=await vn(orca),I=null,Ye=!1,Ee="list",Le=!1,ye=null,In="",zt=!1,st=await ft("home:othersOpen")===!0;const Ct=await ft("home:later");let Ae=Ct&&typeof Ct=="object"?Ct:{};const St=await ft("home:ignoredReviews");let lt=St&&typeof St=="object"?St:{};const _n=({ws:e,slug:t})=>JSON.stringify([e,t]),Dn=({state:e})=>JSON.stringify(e.reasons),qn=e=>lt[_n(e)]===Dn(e);let q=null,je=null;const $n=10*6e4;let Wn=0,de=null;const zn=o("style");zn.textContent=`${sr}
${qi}`;document.head.append(zn);const Hn=o("header","top"),Fn=o("div","lockup"),Ht=o("img","logo");Ht.src="./branding/ordesign/icon.png";Ht.alt="";const Ft=o("h1","wm");Ft.textContent=a("panelAppName");Ft.style.cssText="font-size:18px;font-weight:650;letter-spacing:-0.5px";const $e=o("label","wspick"),Rn=o("span","label"),Q=o("select");Q.id="f-ws";Q.setAttribute("aria-label",a("panelWorkspace"));$e.append(Rn);$e.insertAdjacentHTML("beforeend",T("chevronDown",12));$e.append(Q);const xe=o("button","ib");xe.type="button";xe.innerHTML=T("gear",16);xe.title=a("panelSettings");xe.setAttribute("aria-label",a("panelSettings"));xe.setAttribute("aria-haspopup","menu");xe.setAttribute("aria-expanded","false");const ke=o("button","ib");ke.type="button";ke.onclick=()=>Jn("designsList",se.designsList==="grid"?"list":"grid");const oe=o("button","btn pri sm new");oe.type="button";oe.innerHTML=`${T("plus",14)}`;oe.append(a("panelNew"));oe.title=a("panelNewDesign");const Bn=o("div","ctl");Bn.append(xe);Fn.append(Ht,Ft,Bn);const Pn=o("div","context");Pn.append($e);const _e=o("div","headline");_e.setAttribute("aria-live","polite");_e.hidden=!0;Hn.append(Fn,Pn,_e);const ue=o("div","bannerhost"),Oe=o("div","error");Oe.setAttribute("role","alert");const me=o("div","notice tone");me.hidden=!0;me.setAttribute("role","alert");const jn=o("span","noticeicon"),Un=o("div","body"),Kn=o("span","msg"),Ve=o("button","btn raised sm");Ve.type="button";Ve.insertAdjacentHTML("afterbegin",T("refresh",14));Ve.append(a("retry"));Ve.addEventListener("click",()=>{le()});Un.append(Kn,Ve);me.append(jn,Un);const Se=o("p","updated foot");Se.hidden=!0;const Gn=o("span");Se.insertAdjacentHTML("afterbegin",T("clock",12));Se.append(Gn);const ut=or({settings:()=>se,change:Jn,anchor:xe}),ne=Di({request:we,settings:()=>se,workspace:()=>I,workspaceCount:()=>X.length,knownSlugs:e=>pe.filter(t=>t.ws===e).map(t=>t.slug),beginStart:ge,started({ws:e,brief:t,known:n,agent:i,start:r,creation:s}){r===Wn&&(lr(e,t,s?.known??n,i),Ee="list",V(),oe.focus(),s&&se.openCanvasOnCreate&&(de={ws:e,creation:s,until:Date.now()+$n,controller:new AbortController},le()))},imported:()=>le()}),ve=er({async open(e,t){const{ws:n,slug:i}=e;await we("dc.open",t?{ws:n,slug:i,[t]:!0}:{ws:n,slug:i})},ignore(e){lt={...lt,[_n(e)]:Dn(e)},ot("home:ignoredReviews",lt),V()},toggleOthers(){st=!st,ot("home:othersOpen",st),V()},later(){const e=Xe();e&&(Ae={...Ae,[e.ws]:Dt(e)},ot("home:later",Ae),V())},filterChanged(e){In=e,V()},showAll(){zt=!0,V()}},{newButton:oe,layoutButton:ke}),Pe=o("div","firstrun"),Ue=o("section","card composercard");Ue.setAttribute("aria-label",a("panelNewDesign"));const Rt=o("div","st");Rt.insertAdjacentHTML("afterbegin",T("filePlus",14));const We=o("button","btn ghost sm cancel");We.type="button";We.textContent=a("panelCancel");We.title=a("panelBackToDesigns");const Yn=o("span","push");Yn.append(We);Rt.append(o("h2","",a("panelNewDesign")),Yn);Ue.append(Rt,ne.node);const Ie=o("div","composescreen"),Bt=o("p","remotenote",a("panelRemoteUnsupported"));Bt.hidden=!0;document.getElementById("designView").append(Hn,ut.node,me,ue,Oe,Pe,ve.node,Se,Ie,Bt);const Xe=()=>I?Ge.get(I)??null:null,gt=()=>pe.filter(e=>!I||e.ws===I);function Te(){je&&clearTimeout(je),je=null,q=null}function lr(e,t,n,i){Te(),q={ws:e,known:new Set(n),brief:t,agent:i,at:Date.now(),sawWorking:!1},je=setTimeout(()=>{Te(),V()},$n),je.unref?.()}function ge(){return de?.controller.abort(),de=null,++Wn}async function dr(){const e=de;if(!e)return;const{ws:t,creation:n,until:i,controller:{signal:r}}=e;if(I!==t||!se.openCanvasOnCreate||Date.now()>=i){ge();return}let s=null;try{if({slug:s}=await orca.plugin.request("dc.createdPreview",{ws:t,creation:n},{signal:r}),!s||de!==e||Date.now()>=i)return;(await orca.plugin.request("dc.createdPreview",{ws:t,creation:n,openSlug:s},{signal:r})).slug&&de===e&&(de=null)}catch(l){s&&de===e&&(de=null,Oe.textContent=a("panelOpenFailed",{title:s,reason:Ce(l)}))}}const De=new Map,cr=15e3;function pr(e){if(De.get(e)?.pending)return;de?.ws===e&&ge();const t={pending:!0,failed:!1};De.set(e,t),Mt();const n=i=>{clearTimeout(t.timer),De.get(e)===t&&(t.pending=!1,t.failed=i,Mt())};we("dc.stop",{ws:e}).then(i=>{i.blocked&&(t.elsewhere=i.workspace??""),i.stopped?(t.timer=setTimeout(()=>n(!1),cr),t.timer.unref?.()):n(!0)}).catch(()=>n(!0))}function fr(e){if(q){if(e&&Ln(e)){Te();return}e?.agent.state==="working"?q.sawWorking=!0:e&&(q.sawWorking||e.agent.state==="done"&&e.agent.since!==null&&e.agent.since>=q.at)&&Te(),q&&pe.some(t=>t.ws===q.ws&&t.updatedAt>q.at)&&Te()}}function Mt(){const e=Xe();q&&q.ws===I&&fr(e);const t=e!==null&&e.drawing!==null&&$t(e)?.state==="working";if(q&&q.ws===I&&!t){const n=String(q.at);if(ue.firstElementChild instanceof HTMLElement&&ue.firstElementChild.dataset.sent===n)return;const i=o("section","card working sent");i.dataset.sent=n,i.setAttribute("aria-label",a("panelWorking"));const r=o("div","wk"),s=o("p","say");s.setAttribute("role","status"),s.append(a("panelStarted"));const l=o("q","",q.brief);l.title=q.brief,s.append(l),r.append(s),i.append(qt(pt(),a("panelSentTo",{agent:q.agent})),r),ue.replaceChildren(i);return}if(!e){ue.replaceChildren();return}Ei(ue,{status:e,designs:gt(),now:Date.now(),stop:De.get(e.ws)},{open:n=>{hr(n)},stop:()=>pr(e.ws)})}const ur=()=>{const e=Xe();return e!==null&&Ae[e.ws]===Dt(e)};function gr(){const e=Object.entries(Ae).filter(([t,n])=>!Ge.has(t)||Dt(Ge.get(t))===n);e.length!==Object.keys(Ae).length&&(Ae=Object.fromEntries(e),ot("home:later",Ae))}async function hr(e){const t=gt().find(n=>n.slug===e);Oe.textContent="";try{await we("dc.open",{ws:t?.ws??I,slug:e})}catch(n){Oe.textContent=a("panelOpenFailed",{title:t?.title??e,reason:Ce(n)})}}const Lt=new Set,Pt=()=>X.some(e=>e.ws===I&&e.remote===!0);function br(){const e=I;!e||Lt.has(e)||Pt()||(Lt.add(e),we("dc.watch",{ws:e}).catch(()=>Lt.delete(e)))}function mr(){Q.textContent="";const e=new Option(a("panelChooseWorkspace"),"");e.disabled=!0,Q.append(e);for(const n of X){const i=n.project&&n.project!==n.name?[n.project,n.name]:[n.name],r=i.join(" · "),s=r.length>40?[...i].reverse().join(" · "):r;Q.append(new Option(n.remote?a("panelRemoteOption",{name:s}):s,n.ws))}Q.selectedIndex=0,I&&X.some(n=>n.ws===I)&&(Q.value=I),!Q.value&&X.length===1&&(Q.value=X[0].ws),Le&&(I=Q.value||null);const t=Q.selectedOptions[0]?.text??"";Rn.textContent=I?t:X.length===0?a("panelNoWorkspace"):a("panelChooseWorkspace"),$e.title=t,$e.classList.toggle("solo",X.length<=1),Q.hidden=X.length<=1}function Vn(){return{designs:pe,workspaces:X,chosen:I,drawing:Xe()?.drawing??null,layout:se.designsList,showOthers:se.showOtherWorkspaces,othersOpen:st,filter:In,showAll:zt,later:ur(),ignored:qn}}function V(){if(document.documentElement.style.setProperty("--oc-pin",xi(se.pinColor)),mr(),!Le){for(const m of[ue,ve.node,Pe,Ie])m.hidden=!0;xt(_e,null);return}gr();const e=Pt();Bt.hidden=!e,ke.hidden=oe.hidden=e;const t=se.designsList==="grid";if(ke.innerHTML=T(t?"list":"grid",15),ke.title=t?"切换到紧凑列表":"切换到网格",ke.setAttribute("aria-label",ke.title),e){ne.visible(!1),oe.setAttribute("aria-pressed","false");for(const m of[ue,ve.node,Pe,Ie])m.hidden=!0;xt(_e,null);return}br();const n=Vn(),i=ve.isEmpty(n),r=Ee==="compose"&&!i;ne.visible(r||i);const s=r?Ie:Pe;Ue.parentElement!==s&&s.append(Ue),We.hidden=!r,Pe.hidden=r||!i,Ie.hidden=!r,ve.node.hidden=r,r||(Mt(),ve.render(n)),ue.hidden=r;const l=gt();xt(_e,r||i?null:Wi({status:Xe(),designs:l,ignored:qn,staleSince:Nt()?ye:null})),Xn(r||i),oe.setAttribute("aria-pressed",String(r)),ar([me,ue.firstElementChild,Ue,...ve.node.children,Se])}const Nt=()=>!me.hidden&&ye!==null;function Xn(e=!1){const t=gt(),n=t.length>0?Nt()?ye:Math.max(...t.map(i=>i.updatedAt)):null;Se.hidden=e||!Le||n===null,Se.classList.toggle("warn",Nt()),!Se.hidden&&n!==null&&(Gn.textContent=a("panelUpdated",{when:qe(n)}))}function Jn(e,t){se={...se,[e]:t},wi(orca,e,t),Zn()}function Zn(){!se.openCanvasOnCreate&&de&&ge(),ne.settingsChanged(),ut.sync(),V()}xe.addEventListener("click",()=>ut.toggle());oe.addEventListener("click",()=>{ut.close(),Ee!=="compose"&&(ge(),Ee="compose",V()),ne.focus(),ne.agentsChanged()});We.addEventListener("click",()=>{ge(),Ee="list",V(),oe.focus()});Ie.addEventListener("keydown",e=>{e.isComposing||e.keyCode===229||e.key==="Escape"&&(e.preventDefault(),ge(),Ee="list",V(),oe.focus())});function jt(e){I!==(e||null)&&ge(),I=e||null,q&&q.ws!==I&&Te(),zt=!1,Oe.textContent="",V(),ne.workspaceChanged()}Q.addEventListener("change",()=>{Ye=!0,jt(Q.value)});let Ke=!1;async function Ut(){let e=null;try{({ws:e}=await we("dc.focused",{}))}catch{return}if(!(!e||e===I)){if(!X.some(t=>t.ws===e)&&(Ke=!1,await le(),!X.some(t=>t.ws===e))){Ke=!0;return}Ke=!1,jt(e)}}async function wr(){const e=Ye;Ye=!1,e||await Ut()}function Kt(){Ye||Ut(),Le&&Date.now()-(ye??0)>xr&&le()}let dt=null;const xr=1e3;async function vr(){try{const{worker:e}=await we("dc.ping",{},{timeoutMs:8e3});dt!==null&&e!==dt&&await le()}catch{}}let Tt=!1,Et=!1;async function le(){if(Tt){Et=!0;return}Tt=!0;try{do Et=!1,await kr();while(Et)}finally{Tt=!1}Ke&&!Ye&&await Ut()}async function kr(){let e;try{e=await we("dc.home",{})}catch(t){const n=ye!==null;me.dataset.tone=n?"warning":"danger",jn.innerHTML=T(n?"alert":"octagon",14),Kn.textContent=ye!==null?a("panelStale",{time:new Intl.DateTimeFormat("en",{hour:"numeric",minute:"2-digit"}).format(ye)}):a("panelLoadFailed",{error:Tn(Ce(t))}),me.hidden=!1,Le&&V();return}me.hidden=!0,ye=Date.now(),dt=e.worker??dt,X=e.workspaces,pe=e.designs;for(const t of X)Ge.set(t.ws,t.status);Pi(pe),Le=!0,q&&pe.some(t=>t.ws===q.ws&&!q.known.has(t.slug))&&Te(),V(),ne.workspaceChanged(),await dr()}async function yr(){try{const{ws:t}=await we("dc.focused",{});if(t)return t}catch{}const e=await orca.storage.get("home:lastWs").catch(()=>null);return typeof e=="string"?e:null}document.body.addEventListener("dragover",e=>{Array.from(e.dataTransfer?.types??[]).includes("Files")&&(e.preventDefault(),document.body.classList.add("drop"))});document.body.addEventListener("dragleave",()=>document.body.classList.remove("drop"));document.body.addEventListener("drop",e=>{e.preventDefault(),document.body.classList.remove("drop");const t=Array.from(e.dataTransfer?.files??[]);if(t.length===0)return;if(Pt()){Oe.textContent=a("panelRemoteUnsupported");return}const n=t.find(i=>/\.zip$/i.test(i.name))??null;n?ne.importZip(n):ne.fail(a("dropZipOnly"))});I=await yr();V();await le();ne.workspaceChanged();Le&&ve.isEmpty(Vn())&&ne.focus();async function Qn(e){if(!e.startsWith("pendingNew:")||await ft(e)!==!0)return;const t=e.slice(11);X.some(n=>n.ws===t)&&(jt(t),await orca.storage.delete(e),oe.click())}orca.storage.onDidChange(({key:e})=>{Qn(e)});for(const e of X)Qn(`pendingNew:${e.ws}`);const Ar=300,Cr=1500;let Be=null,pn=0;function Sr(){const e=Date.now();Be?clearTimeout(Be):pn=e;const t=Math.max(0,Math.min(Ar,pn+Cr-e));Be=setTimeout(()=>{Be=null,le()},t),Be.unref?.()}orca.plugin.on("dc.changed",Sr);orca.plugin.on("dc.ready",()=>{le()});orca.plugin.on("dc.workspaces",()=>{Ke=!0,le()});orca.plugin.on("dc.status",({ws:e,status:t})=>{Ge.set(e,t),$t(t)?.state!=="working"&&(clearTimeout(De.get(e)?.timer),De.delete(e));const n=new Map(t.designs.map(i=>[i.slug,i.state]));pe=pe.map(i=>i.ws===e&&n.has(i.slug)?{...i,state:n.get(i.slug)}:i),V()});orca.plugin.on("dc.state",({ws:e,slug:t,state:n})=>{pe=pe.map(i=>i.ws===e&&i.slug===t?{...i,state:n}:i),V()});orca.settings?.onDidChange?.(()=>{vn(orca).then(e=>{se=e,Zn()})});orca.on("workspace.created",()=>{le()});orca.on("workspace.removed",({workspaceId:e,workspaceListId:t})=>{I===(t??e)&&ge(),le()});orca.on("workspace.changed",({context:e})=>{(!e||X.some(t=>t.ws===e.workspaceId&&t.ws!==I))&&ge(),wr(),ne.agentsChanged()});orca.on("agent.status.changed",()=>ne.agentsChanged());document.addEventListener("visibilitychange",()=>{document.visibilityState==="visible"&&Kt()});window.addEventListener("focus",Kt);new IntersectionObserver(e=>{e.some(t=>t.isIntersecting)&&Kt()}).observe(document.body);let Lr=0;const Tr=setInterval(()=>{!Le||Ee!=="list"||(++Lr%2===0?V():Xn(),de&&le(),vr())},15e3);Tr.unref?.();
