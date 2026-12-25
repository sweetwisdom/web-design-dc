import{t as a,b as cn,e as o,r as pn,a as $e,c as Ot,i as O,f as Zn,d as Jn,g as Kt,h as Ie,j as Qn,n as ei,k as ti,l as ee,s as ni}from"./prompts-CNVIDfFr.js";import{zipSync as ii,strToU8 as pt}from"./browser-CPipGII5.js";const Gt=16e4,ri=8*1024*1024,ai=24*1024*1024,oi=2e3,fn=ri+Math.ceil(ai/3)*4+oi*256,si=/^\[([a-z_]+)\]\s*/;function li(e,t){const n=si.exec(t.trim()),i=n?.[1],r=n?t.trim().slice(n[0].length).trim():t.trim();switch(i){case"no_agent":return a("errNoAgent");case"choose_agent":return a("errChooseAgent");case"terminal_not_agent":return a("errTerminalNotAgent");case"agent_launch":return a("errLaunch",{reason:r?`${r} `:""});case"workspace_not_focused":return a("errWorkspaceNotInFront");case"transfer_changed":return a("errTransferChanged");case"agent_not_ready":case"input_not_accepted":return r}const s=/Too big: expected .*?<=\s*(\d+)/.exec(r);return s?a("errTooLong",{max:s[1].replace(/\B(?=(\d{3})+(?!\d))/g," ")}):r||a("errGeneric")}function Ce(e){const t=e?.code,n=e instanceof Error?e.message:String(e);return li(typeof t=="string"?t:void 0,n)}function di(e){const t=/<=\s*(\d+)/.exec(e);return/^Too big/.test(e)&&t?a("problemTooBig",{max:t[1].replace(/\B(?=(\d{3})+(?!\d))/g," ")}):/^Too small/.test(e)?a("problemTooSmall"):/received undefined/.test(e)||/^Required/i.test(e)?a("problemRequired"):/expected .*received/.test(e)?a("problemType"):a("problemInvalid")}function un(e){const t=e.trim();if(/ is missing$/.test(t))return a("errManifestMissing");if(/is not valid JSON/.test(t)){const d=/line (\d+)/.exec(t)?.[1];return d?a("errSyntaxLine",{line:d}):a("errSyntax")}const n=t.indexOf("design.json: ");if(n<0)return t;const i=t.slice(n+13).split("; ").filter(Boolean),r=/^([^:]+): (.*)$/.exec(i[0]??"");if(!r)return t;const s=i.length-1;return a("errField",{field:r[1],problem:di(r[2])})+(s>0?a(s===1?"errMore_one":"errMore_other",{count:String(s)}):"")}const st=["wireframe","prototype","other"],ci="prototype",gn={wireframe:"kind_wireframe",prototype:"highFidelity",other:"kind_other"},ft={wireframe:"briefPlaceholder_wireframe",prototype:"briefPlaceholder",other:"briefPlaceholder_other"},tt=e=>e==="other"?void 0:e,hn=["claude","codex","ask"],pi=["grid","list"],Mt={terracotta:"#c2512f",magenta:"#b8327a",violet:"#7c4dd6",teal:"#0e7c86"},bn=Object.keys(Mt),mn={defaultAgent:"claude",startKind:ci,openCanvasOnCreate:!0,designsList:"list",showOtherWorkspaces:!0,pinColor:"terracotta",showRequestBeforeSending:!0,notifyWhenFinished:!0,notifyWhenNeedsAnswer:!0},nt=(e,t,n)=>e.includes(t)?t:n,Re=(e,t)=>typeof e=="boolean"?e:t;function fi(e){const t=e&&typeof e=="object"?e:{},n=mn;return{defaultAgent:nt(hn,t.defaultAgent,n.defaultAgent),startKind:nt(st,t.startKind,n.startKind),openCanvasOnCreate:Re(t.openCanvasOnCreate,n.openCanvasOnCreate),designsList:nt(pi,t.designsList,n.designsList),showOtherWorkspaces:Re(t.showOtherWorkspaces,n.showOtherWorkspaces),pinColor:nt(bn,t.pinColor,n.pinColor),showRequestBeforeSending:Re(t.showRequestBeforeSending,n.showRequestBeforeSending),notifyWhenFinished:Re(t.notifyWhenFinished,n.notifyWhenFinished),notifyWhenNeedsAnswer:Re(t.notifyWhenNeedsAnswer,n.notifyWhenNeedsAnswer)}}async function wn(e){try{return fi(await e?.settings?.get())}catch{return mn}}async function ui(e,t,n){try{await e?.settings?.set(t,n)}catch{}}const gi=e=>Mt[e];class xn{constructor(t){this.options=t}options;entries=new Map;total=0;get chars(){return this.total}get(t,n){const i=this.entries.get(t);if(i)return this.entries.delete(t),this.entries.set(t,i),i.value;const r=n(),s={value:r,size:0};return this.entries.set(t,s),this.trim(t),r.then(d=>{if(this.entries.get(t)===s){if(d===null){this.delete(t);return}s.size=this.options.sizeOf(d),this.total+=s.size,this.trim(t)}},()=>{this.entries.get(t)===s&&this.delete(t)}),r}keep(t){for(const n of[...this.entries.keys()])t.has(n)||this.delete(n)}delete(t){const n=this.entries.get(t);n&&(this.total-=n.size,this.entries.delete(t))}trim(t){for(const n of[...this.entries.keys()]){if(this.entries.size<=this.options.maxEntries&&this.total<=this.options.maxChars)break;n!==t&&this.delete(n)}}}const hi=(e,t)=>orca.plugin.request(e,t),it={width:32,height:22};function vn(e){const t=it.width/e.width,n=e.height===null?t:Math.min(t,it.height/e.height);return{scale:n,boxWidth:Math.round(e.width*n*10)/10,boxHeight:e.height===null?it.height:Math.round(e.height*n*10)/10,frameHeight:e.height??it.height/n}}const bi=60,mi=new xn({maxEntries:bi,maxChars:fn,sizeOf:e=>e.length});function wi(e,t,n,i){return mi.get(`${e}|${t}|${n}|${i}`,()=>pn((r,s)=>hi("dc.artboard",{ws:e,slug:t,artboardId:n,offset:r,...s?{transfer:s}:{}})).then(({text:r,last:s})=>s.error||!r?null:r))}function xi(e){const t=o("span","bthumb");t.setAttribute("aria-hidden","true");const n=o("span","pg"),i=vn(e);return n.style.width=`${i.boxWidth}px`,n.style.height=`${i.boxHeight}px`,t.append(n),t.classList.add("empty"),t}function vi(e,t,n,i,r){const s=`${t}|${n}|${r.id}|${i}`;if(e.dataset.key!==s){if(e.dataset.key=s,r.state!=="done"){e.querySelector("iframe")?.remove(),e.classList.add("empty");return}wi(t,n,r.id,i).then(d=>{if(d===null||!e.isConnected||e.dataset.key!==s)return;let b=e.querySelector("iframe");b||(b=ki(r),e.querySelector(".pg").append(b),e.classList.remove("empty")),b.srcdoc=cn(d)}).catch(()=>{})}}function ki(e){const t=vn(e),n=o("iframe");return n.title=a("previewOf",{title:e.title}),n.setAttribute("sandbox",""),n.setAttribute("scrolling","no"),n.setAttribute("loading","lazy"),n.tabIndex=-1,n.style.width=`${e.width}px`,n.style.height=`${t.frameHeight}px`,n.style.transform=`scale(${t.scale})`,n.addEventListener("load",()=>n.classList.add("on")),n}const Nt=e=>`${e.ws}|${e.banner.kind}|${e.banner.slug??""}|${e.banner.round??""}|${e.banner.text}`;function It(e,t,n){const i=o("div","st");if(i.insertAdjacentHTML("afterbegin",e),i.append(o("h2","",t)),n){const r=o("span","push muted");r.insertAdjacentHTML("afterbegin",n.mark),r.append(n.name),i.append(r)}return i}const lt=()=>'<svg class="spin info" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg>';function rt(e,t){const n=o("p","say");n.setAttribute("role","status");const i=t?e.indexOf(t):-1;return t&&i>=0?n.append(e.slice(0,i),o("b","",t),e.slice(i+t.length)):n.textContent=e,n}function Yt(e,t,n){const i=o("button","btn raised sm");return i.type="button",t&&i.insertAdjacentHTML("afterbegin",O(t)),i.append(e),i.addEventListener("click",n),i}function Vt(e,t,n,i){const r=o("li"),s=o("span","mk");return s.innerHTML=i.state==="done"?O("check",14):i.state==="active"?lt():O("circle",14),r.append(s,xi(i),o("span","t"),o("span","when")),kn(r,e,t,n,i),r}function kn(e,t,n,i,r){e.dataset.id=r.id,e.dataset.state=r.state,e.className=r.state==="pending"?"":r.state;const s=a(r.state==="done"?"panelBoardDone":r.state==="active"?"panelBoardActive":"panelBoardPending");e.querySelector(".t").textContent=r.title,e.querySelector(".when").textContent=r.state==="active"?s:"",e.title=`${r.title}: ${s}`,e.setAttribute("aria-label",`${r.title}, ${s}`),vi(e.querySelector(".bthumb"),t,n,i,r)}function Xt(e,t,n,i,r){const s=e??o("ol","tl");for(r.forEach((d,b)=>{const p=s.children[b];p&&p.dataset.id===d.id&&p.dataset.state===d.state?kn(p,t,n,i,d):p?p.replaceWith(Vt(t,n,i,d)):s.append(Vt(t,n,i,d))});s.children.length>r.length;)s.lastElementChild.remove();return s}function Zt(e,t,n){const i=e??o("div","bar");for(i.setAttribute("role","progressbar"),i.setAttribute("aria-label",n),i.setAttribute("aria-valuemin","0"),i.setAttribute("aria-valuemax",String(t.length)),i.setAttribute("aria-valuenow",String(t.filter(r=>r.state==="done").length));i.children.length>t.length;)i.lastElementChild.remove();return t.forEach((r,s)=>{const d=i.children[s]??i.appendChild(o("i"));d.className=r.state==="done"?"done":r.state==="active"?"work":""}),i}function Jt(e,t,n){const i=e??o("div","tiles"),r=(s,d,b,p)=>{let w=i.children[p];if(!w){w=o("div","tile");const h=o("span","sq tone info");h.innerHTML=O(s,13);const k=o("span");k.append(o("span","fb-label"),o("br"),o("span","v num")),w.append(h,k),i.append(w)}w.querySelector(".fb-label").textContent=d,w.querySelector(".v").textContent=b};return r("grid",t.label,t.value,0),r("clock",a("panelTileStarted"),n,1),i}function yn(e,t,n,i){e.firstElementChild||e.append(Yt(a("panelWatch"),"eye",()=>n.open(i)));let r=e.querySelector(".stop");if(!t.status.canStop){r?.remove();return}r||(r=Yt(a("panelStop"),"stop",()=>n.stop()),r.classList.add("stop"),e.append(r));const s=t.stop?.pending===!0,d=s?a("panelStopping"):a("panelStop");r.lastChild.textContent!==d&&(r.lastChild.textContent=d),r.classList.toggle("busy",s),s?r.setAttribute("aria-disabled","true"):r.removeAttribute("aria-disabled")}function An(e){if(!e.status.canStop||!e.stop?.failed||e.stop.pending)return null;const{elsewhere:t}=e.stop,n=o("p","stopfail",t===void 0?a("panelStopFailed"):t?a("panelStopFailedAt",{workspace:t}):a("panelStopFailedElsewhere"));return n.setAttribute("role","alert"),n}function yi(e,t,n){const i=o("div","acts");yn(i,e,t,n);const r=An(e);return r?[i,r]:[i]}function Qt(e,t,...n){const i=o("section","card working");i.setAttribute("aria-label",a("panelWorking"));const r=o("div","wk");return r.append(...n),i.append(It(lt(),a("panelWorking"),{mark:Ot(t),name:e}),r),i}const Cn=e=>e.banner.kind==="needs-answer"||e.agent.state==="needs-answer",_t=e=>e.run!==void 0?e.run:e.agent.state==="working"?e.agent:null;function ut(e,t,n){const i=`${n.agent??""}|${n.name}|${t}`;if(e instanceof HTMLElement&&e.dataset.answer===i)return e;const r=o("section","card callout tone warning");r.dataset.answer=i,r.setAttribute("aria-label",a("panelNeedsYou"));const s=o("div","wk");return s.append(rt(t,null)),r.append(It(O("msgDot",14),a("panelNeedsYou"),{mark:Ot(n.agent),name:n.name}),s),r}function Ai(e,t,n){const{status:i,designs:r,now:s}=t,{banner:d,agent:b,drawing:p}=i,w=b.name||a("bannerAgentFallback"),h=_t(i),k=Cn(i)?{text:d.kind==="needs-answer"?d.text:a("bannerNeedsAnswer",{agent:w}),agent:b.agent,name:w}:null;if(p&&h?.state==="working"){const N=h.name||a("bannerAgentFallback"),re=p.mode==="creating",S=p.comments?{label:a("panelTileComments"),value:a("panelTileOf",{n:String(p.comments.done),total:String(p.comments.total)})}:{label:a("panelTileArtboards"),value:a("panelTileOf",{n:String(p.position),total:String(p.total)})},A=p.comments?a("panelProgressCommentsLabel",{done:String(p.comments.done),total:String(p.comments.total)}):a("panelProgressLabel",{n:String(p.position),total:String(p.total)}),g=r.find(J=>J.slug===p.slug),T=g?.kind==="wireframe"||g?.kind==="prototype"?a(`panelNoun_${g.kind}`):a("panelNoun_design"),q=re?a("panelSayDrawing",{design:p.title,kind:T}):a("panelSayRevising",{design:p.title}),B=$e(h.since??s,s),C=`${i.ws}|${p.slug}|${p.mode}`,W=g?.updatedAt??0,_=e.firstElementChild,K=_?.nextElementSibling??null;if(_?.dataset.drawing===C){_.querySelector(".st .push").lastChild.textContent=N,_.querySelector(".say").textContent!==q&&_.querySelector(".say").replaceWith(rt(q,p.title)),Jt(_.querySelector(".tiles"),S,B),Zt(_.querySelector(".bar"),p.artboards,A),Xt(_.querySelector(".tl"),i.ws,p.slug,W,p.artboards),yn(_.querySelector(".acts"),t,n,p.slug),_.querySelector(".stopfail")?.remove();const J=An(t);J&&_.querySelector(".wk").append(J);const te=k?ut(K,k.text,k):null;te!==K&&K?.remove(),te&&te!==K&&e.append(te);return}e.replaceChildren();const z=Qt(N,h.agent,rt(q,p.title),Jt(null,S,B),Zt(null,p.artboards,A),Xt(null,i.ws,p.slug,W,p.artboards),...yi(t,n,p.slug));z.dataset.drawing=C,e.append(z),k&&e.append(ut(null,k.text,k));return}if(k){e.replaceChildren(ut(e.firstElementChild,k.text,k));return}e.replaceChildren(),b.state==="working"&&e.append(Qt(w,b.agent,rt(d.text,null)))}const Ci=`<x-dc>
  <main style="padding:28px;font-family:system-ui;color:#152c3a">
    <span data-dc-id="category" data-key="category" style="letter-spacing:3px;font-size:12px">STUDIO / 01</span>
    <h1 data-dc-id="title" data-key="title" style="margin:14px 0 22px;font-size:32px">设计概览</h1>
    <dc-import name="Progress"></dc-import>
  </main>
</x-dc>\r
`,Si=`<x-dc>
  <section style="padding:22px;background:#e0f4eb;border-radius:16px">
    <div data-dc-id="label" data-key="label">本周完成</div>
    <strong data-dc-id="progress" data-key="progress" style="display:block;font-size:44px;margin-top:6px;color:#12795d">72%</strong>
    <div style="background:#c2dfd4;height:6px;border-radius:6px;margin-top:16px">
      <div style="background:#12795d;width:72%;height:100%;border-radius:6px"></div>
    </div>
  </section>
</x-dc>\r
`;function Li(){const t=ii({"overview/design.json":pt(JSON.stringify({version:1,title:"设计概览",kind:"prototype",artboards:[{id:"overview",title:"概览",file:"Overview.dc.html",width:420,height:340}]},null,2)),"overview/Overview.dc.html":pt(Ci),"overview/Progress.dc.html":pt(Si)});return new File([new Uint8Array(t)],"overview.zip",{type:"application/zip"})}async function Ti(e,t){const n=await Zn(t),{id:i}=await orca.plugin.request("dc.import.begin",{ws:e});for(let r=0;r<n.length;r+=Gt)await orca.plugin.request("dc.import.part",{ws:e,id:i,part:n.slice(r,r+Gt)});return orca.plugin.request("dc.import.commit",{ws:e,id:i},{timeoutMs:12e4})}const Ei={wireframe:"kindBlurb_wireframe",prototype:"kindBlurb_prototype",other:"kindBlurb_other"},en={wireframe:"kind_wireframe",prototype:"highFidelity",other:"kind_other"};function Oi(e){const t=o("div","composer");let n=e.settings().startKind,i=!1;const r=o("div","field"),s=o("textarea","ta");s.id="f-brief",s.maxLength=2e4,s.placeholder=a(ft[n]),s.setAttribute("aria-label","设计需求"),r.append(s);const d=o("fieldset","field");d.setAttribute("aria-label","设计精度");const b=o("div","kinds"),p=new Map;for(const l of st){const m=o("label","kind"),L=o("input");L.type="radio",L.name="kind",L.value=l,L.addEventListener("change",()=>{n=l,i=!0,s.placeholder=a(ft[l])}),p.set(l,L),m.title=a(Ei[l]),m.append(L,o("b","",a(en[l]))),b.append(m)}d.append(b);const w=()=>{for(const[l,m]of p)m.checked=l===n;s.placeholder=a(ft[n])},h=o("select");h.id="f-agent",h.setAttribute("aria-label",a("panelDrawnBy"));const k=o("label","agent"),N=o("span","label");k.append(o("span","mark"),N),k.insertAdjacentHTML("beforeend",O("chevronDown",14)),k.append(h);const re=o("div","field"),S=Jn("designTarget",Y);let A=!1,g=!1;const T=o("button","switchMode");T.type="button";const q=o("span"),B=o("div","destination");B.append(q,T),re.append(B,S.node,k),T.onclick=()=>{A=!A,z.textContent="",Y(),A&&we()};const C=o("button","btn pri");C.type="button";const W=o("span");C.insertAdjacentHTML("afterbegin",O("send")),C.append(W),C.title=a("panelCreateHint");const _=o("div","cta");_.append(C);const K=o("div","hint hint-ws"),z=o("div","error");z.setAttribute("role","alert");const J=o("div","hint empty-line");J.setAttribute("role","status");let te=null;function c(l){J.textContent=l,te&&clearTimeout(te),te=setTimeout(()=>J.textContent="",3e3),te.unref?.()}const E=o("button","btn ghost","导入 ZIP");E.type="button",E.insertAdjacentHTML("afterbegin",O("upload"));const v=o("button","btn ghost","从 DC 模板新建");v.title="使用内置模板，无需 Agent",v.insertAdjacentHTML("afterbegin",O("grid")),v.onclick=async()=>{await Te(Li())};const f=o("div","localActions");f.append(v,E);const M=o("input");M.type="file",M.accept=".zip,application/zip",M.style.display="none";const u=o("div","form");u.append(r,d,re,K,_,z,J),t.append(u,f,M);let x=null,H=null;const R="native-picker";let F=!1,G="",ne=!1,pe=0;const $=l=>l==="running"&&x?a("panelRunningShort",{agent:Kt(x.agent??"agent")}):l===R?a("sendSheetPickAgent"):l?Ie(l):a("panelChooseAgent");function P(){const l=h.value;N.textContent=h.selectedOptions[0]?.text??$(l),k.title=h.selectedOptions[0]?.text??"";const m=k.querySelector(".mark");m.innerHTML=!l||l===R?"":Ot(l==="running"?x?.agent:l)}function j(){const{defaultAgent:l}=e.settings();if(h.textContent="",x&&h.append(new Option(a("panelRunning",{title:Kt(x.agent??"agent")}),"running")),F){h.append(new Option(a("sendSheetPickAgent"),R)),h.value=x&&H!==R?"running":R,P();return}if(l==="ask"&&!x&&!H){const y=new Option(a("panelChooseAgent"),"");y.disabled=!0,h.append(y)}const m=l==="ask"?[]:[l];for(const y of[...m,...["claude","codex","gemini","opencode"].filter(V=>!m.includes(V))])h.append(new Option(a("panelNewAgent",{agent:Ie(y)}),y));const L=Array.from(h.options,y=>y.value);H&&!L.includes(H)&&(H=null),h.value=H??L[0],P()}h.addEventListener("change",()=>{H=h.value,Y(),P()});let U=null;async function we(){const l=e.workspace()??"";G=l,ne=!!l;const m=++pe;Y();let L=null,y=!1;if(l)try{const{rows:V,nativePicker:Fe}=await e.request("dc.agents",{ws:l});y=Fe===!0,V.length===1&&V[0].terminalId&&(L={terminalId:V[0].terminalId,title:V[0].title??V[0].agent??"agent",agent:V[0].agent??null})}catch{}(e.workspace()??"")!==l||m!==pe||(x&&!L&&z.textContent===a("errTerminalNotAgent")&&(z.textContent=""),x=L,ne=!1,F=y,j(),Y())}let de=!1;function Y(){const l=e.workspace();S.node.hidden=A,k.hidden=!A,q.textContent=A?"使用 Agent":"发送到聊天",T.textContent=A?"返回聊天":"使用 Agent",de||(W.textContent=A?h.value==="running"?"发送给运行中的 Agent":"启动新 Agent":"发送设计需求");const m=A?!ne&&h.value:S.select.value;C.disabled=de||g||!m||!l||!s.value.trim(),u.inert=de,v.disabled=E.disabled=!l||de||g,C.setAttribute("aria-busy",String(de)),K.textContent=e.workspaceCount()===0?a("panelNoWorkspace"):l?"":a("panelChooseWorkspace"),K.hidden=!K.textContent}async function xe(){const l=s.value.trim(),m=e.workspace();if(C.disabled||!m)return;const L=S.select.value,y=A?h.value:"chat";if(y==="running"&&!x)return;const V=tt(n);let Fe="";if(y==="chat")try{const ae=await orca.plugin.request("wd.previewNew",{ws:m,target:L,brief:l,kind:V}),et=()=>!de&&m===e.workspace()&&L===S.select.value&&!A&&l===s.value.trim()&&V===tt(n);if(!et()||!await Qn("发送设计需求",S.title,a(en[n])+" · "+l,ae.text)||!et())return;Fe=ae.requestId}catch(ae){z.textContent=Ce(ae);return}const Vn=e.beginStart();de=!0,W.textContent=y==="running"||y==="chat"?"正在发送…":y===R?a("sendSheetPicking"):a("panelStarting",{agent:Ie(y)}),Y(),z.textContent="";const Xn=e.knownSlugs(m);let Qe,Ut=y==="chat"?S.title:$(y);try{if(await orca.storage.set("home:lastWs",m).catch(()=>{}),y==="chat"){const ae=await orca.plugin.request("wd.createInChat",{ws:m,target:L,requestId:Fe,brief:l,kind:V},{timeoutMs:95e3});ae.creation?.requestId===Fe&&(Qe=ae.creation)}else if(y==="running"&&x)await e.request("dc.init",{ws:m}),Qe=(await e.request("dc.send",{ws:m,kind:"new",text:ei(l,V),terminalId:x.terminalId},{timeoutMs:12e4}))?.creation;else{const{defaultAgent:ae}=e.settings(),et=y===R?{nativePicker:!0,...ae==="ask"?{}:{agent:ae}}:{agent:y},Be=await e.request("dc.start",{ws:m,brief:l,...tt(n)?{kind:tt(n)}:{},...et},{timeoutMs:12e4});if(Be?.cancelled)return;Qe=Be?.creation,Be?.agent&&(Ut=Ie(Be.agent))}}catch(ae){z.textContent=Ce(ae),y==="chat"&&S.clear();return}finally{de=!1,Y()}s.value="",Y(),m===e.workspace()&&e.started({ws:m,brief:l,known:Xn,agent:Ut,start:Vn,creation:Qe})}C.addEventListener("click",()=>{xe()}),s.addEventListener("input",Y),s.addEventListener("keydown",l=>{l.isComposing||l.keyCode===229||l.key==="Enter"&&(l.metaKey||l.ctrlKey)&&(l.preventDefault(),xe())});async function Te(l){const m=e.workspace();if(!(!l||g||de)){if(!m){z.textContent=a("chooseWorkspaceFirst");return}z.textContent="",g=!0,Y();try{await orca.storage.set("home:lastWs",m);const L=await Ti(m,l);await e.request("dc.open",{ws:m,slug:L.slug}),c(L.kept?.length?a("designImportedKept",{title:L.title,files:L.kept.join(", ")}):a("designImported",{title:L.title})),await e.imported()}catch(L){z.textContent=Ce(L)}finally{g=!1,Y()}}}async function Je(){try{await Te(M.files?.[0]??null)}finally{M.value=""}}M.addEventListener("change",()=>{Je()}),E.addEventListener("click",()=>M.click()),w(),j(),Y();let Ne=!1,He=null;return{node:t,visible(l){Ne=l,this.workspaceChanged()},focus:()=>s.focus(),workspaceChanged(){Y();const l=Ne?e.workspace():null;l!==He&&(He=l,ti(),A=!1,S.load(l?{ws:l}:void 0),Y()),A&&l&&l!==G&&we()},agentsChanged(){!A||!Ne||(U&&clearTimeout(U),U=setTimeout(()=>{we()},150),U.unref?.())},settingsChanged(){i||(n=e.settings().startKind,w()),j(),Y()},importZip:Te,say:c,fail:l=>z.textContent=l}}const Mi=`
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
`,St=e=>{const{resolved:t,changedArtboards:n,unfinished:i}=e.state.reasons;return e.state.state==="needs-you"&&(t>0||n.length>0||!!i)};function gt(e,t){const{agent:n}=e,i=n.name||a("bannerAgentFallback");return n.state==="none"?a("headlineNoAgent"):n.state==="done"?n.since!==null?a("headlineAgentDone",{agent:i,when:$e(n.since,t)}):a("bannerAgentDone",{agent:i}):a("headlineAgentIdle",{agent:i})}const Ni=(e,t)=>t-e<6e4?a("headlineStaleNow"):a("headlineStale",{when:$e(e,t).replace(/ ago$/,"")});function Ii(e){const{status:t,designs:n}=e,i=e.now??Date.now();if(!t||n.length===0)return null;const{agent:r,drawing:s,banner:d}=t,b=r.name||a("bannerAgentFallback"),p=n.length;if(e.staleSince!=null)return{pill:ee("bannerDesigns",p),rest:Ni(e.staleSince,i),warn:!0};const w=n.reduce((A,g)=>A+g.state.reasons.unsent,0),h=n.filter(A=>A.state.state!=="working").length,k=h>0?ee("headlineReady",h):"";if(r.state==="needs-answer"||d.kind==="needs-answer")return{pill:a("headlineAnswer",{agent:b}),rest:""};if(r.state==="working"){if(s&&(d.kind==="drawing"||d.kind==="revising")){const A=t.run?.name||b;return{pill:s.mode==="creating"?a("headlineDrawing",{agent:A,n:String(s.position),total:String(s.total)}):s.comments?a("headlineRevisingComments",{agent:A,done:String(s.comments.done),total:String(s.comments.total)}):a("headlineRevising",{agent:A}),rest:k}}return{pill:a("headlineWorking",{agent:b}),rest:k}}const N=n.filter(St).length,re=n.filter(A=>A.state.state==="needs-you").length,S=w>0?ee("headlineToSend",w):"";return N>0?{pill:ee("headlineReview",N),rest:S}:w>0?{pill:ee("headlineToSend",w),rest:gt(t,i)}:re>0?{pill:ee("headlineNeedsYou",re),rest:gt(t,i)}:{pill:ee("bannerDesigns",p),rest:gt(t,i)}}function tn(e){const t=e.querySelector(".hl-lead"),n=e.querySelector(".hl-rest");e.classList.toggle("wrapped",!!(t&&n&&n.offsetTop>t.offsetTop+2))}const nn=new WeakSet;function ht(e,t){if(e.hidden=t===null,!t){e.replaceChildren(),delete e.dataset.key;return}const n=`${t.pill}|${t.rest}|${t.warn?1:0}`;if(e.dataset.key===n)return;e.dataset.key=n;const i=o("span","hl-lead"),r=o("span","hl-pill",t.pill);if(r.title=t.pill,i.append(r),!t.rest){e.replaceChildren(i),e.classList.remove("wrapped");return}i.append(o("span","hl-sep"," · "));const s=o("span",`hl-rest${t.warn?" warn":""}`,t.rest);e.replaceChildren(i," ",s),tn(e),!nn.has(e)&&typeof ResizeObserver<"u"&&(nn.add(e),new ResizeObserver(()=>tn(e)).observe(e))}const rn=(e,t)=>e&&e!==t?`${e} · ${t}`:t;function _i(e){const{resolved:t,changedArtboards:n,isNew:i,unsent:r,unfinished:s}=e.reasons,d=[];s?d.push(a("panelUnfinished",{done:String(s.done),total:String(s.total)})):t>0?d.push(ee("panelResolved",t)):i?d.push(a("panelIsNew")):n.length>0&&d.push(ee("panelChanged",n.length));const b=d.length>0;return r>0&&d.push(ee("panelUnsent",r)),{dot:b?"done":"pin",text:d.join(", ")}}function bt(e){return!e.storageError||e.state.state==="working"?null:a(e.storageError.file==="comments.json"?"panelCommentsUnreadable":"panelTweaksUnreadable")}const Sn=e=>e&&e.charAt(0).toUpperCase()+e.slice(1)+(/[.?!]$/.test(e)?"":".");function Di(e,t){if(e.error)return{mark:"error",pill:{text:a("panelState_unreadable"),tone:"danger"}};if(e.storageError&&e.state.state!=="working")return{mark:"error",pill:{text:a(e.storageError.file==="comments.json"?"panelState_commentsUnreadable":"panelState_tweaksUnreadable"),tone:"danger"}};const{state:n,reasons:i}=e.state;if(n==="working"){const r=t&&t.slug===e.slug?t:null;return{mark:"working",pill:{text:r?r.mode==="creating"?a("panelState_drawing",{n:String(r.position),total:String(r.total)}):r.comments?a("panelState_revisingComments",{done:String(r.comments.done),total:String(r.comments.total)}):a("panelState_revising"):a("panelState_working"),tone:"info"}}}if(n==="needs-you"){if(i.unfinished&&i.resolved===0&&i.changedArtboards.length===0)return{mark:"review",pill:{text:a("panelState_unfinished"),tone:"warning"}};if(i.resolved>0||i.changedArtboards.length>0)return{mark:"review",pill:{text:a("panelState_review"),tone:"warning"}};if(i.unsent>0)return{mark:"unsent",pill:{text:ee("panelState_send",i.unsent),tone:"warning"}}}return{mark:"rest",pill:null}}const qi=(e,t)=>orca.plugin.request(e,t),Ln=new IntersectionObserver(e=>{for(const t of e){const n=t.target;if(n.dataset.in=t.isIntersecting?"1":"",!t.isIntersecting){n.querySelector("iframe")?.remove();continue}n.clientWidth===0||n.querySelector("iframe")||Dt(n)}}),$i=40,Tn=new xn({maxEntries:$i,maxChars:fn,sizeOf:e=>e.text.length}),En=e=>`${e.ws}/${e.slug}/${e.updatedAt}`;function Wi(e,t,n){return Tn.get(n,()=>pn((i,r)=>qi("dc.cover",{ws:e,slug:t,offset:i,...r?{transfer:r}:{}})).then(({text:i,last:r})=>i&&r.width?{text:i,width:r.width}:null))}function zi(e){Tn.keep(new Set(e.map(En)))}function On(e,t){const n=Number(e.dataset.width);if(!n||t.clientWidth===0)return;const i=Math.min(1,t.clientWidth/n);e.style.width=`${n}px`,e.style.height=`${Math.ceil(t.clientHeight/i)}px`,e.style.left=`${Math.max(0,(t.clientWidth-n*i)/2)}px`,e.style.transform=`scale(${i})`}let mt=null;const Hi=new ResizeObserver(()=>{mt===null&&(mt=requestAnimationFrame(()=>{mt=null;for(const e of document.querySelectorAll(".thumb > iframe"))On(e,e.parentElement)}))}),Fi=e=>Hi.observe(e);async function Dt(e,t=!1){const{ws:n,slug:i,key:r}=e.dataset;if(!(!n||!i||!r||e.dataset.loading||e.dataset.broken)&&e.clientWidth!==0){e.dataset.loading="1";try{const s=await Wi(n,i,r);if(!s||!e.isConnected||e.dataset.in!=="1"||e.dataset.key!==r||e.querySelector("iframe")||e.clientWidth===0)return;const d=o("iframe");d.title=a("previewOf",{title:e.dataset.title??""}),d.setAttribute("sandbox",""),d.setAttribute("scrolling","no"),d.tabIndex=-1,d.dataset.width=String(s.width),d.addEventListener("load",()=>d.classList.add("on")),On(d,e),d.srcdoc=cn(s.text),e.append(d)}catch{}finally{delete e.dataset.loading,e.isConnected&&e.dataset.in==="1"&&e.dataset.key!==r&&!e.querySelector("iframe")&&!t&&Dt(e,!0)}}}function Bi(){const e=o("span","thumb");return e.append(o("span","ph")),Ln.observe(e),e}function Ri(e){Ln.unobserve(e)}function Pi(e){const t=o("span","warn");return t.innerHTML=O("warn",20),t.setAttribute("role","img"),t.setAttribute("aria-label",a("designUnreadable")),t.title=e,t}function ji(e,t){const n=En(t);e.dataset.broken=t.error?"1":"",e.querySelector(".ph").textContent=t.title,e.dataset.title=t.title,e.dataset.key!==n&&(e.querySelector("iframe")?.remove(),e.dataset.ws=t.ws,e.dataset.slug=t.slug,e.dataset.key=n,e.dataset.in==="1"&&Dt(e)),e.querySelector(".warn")?.remove(),t.error&&(e.querySelector("iframe")?.remove(),e.append(Pi(t.error)))}const Ui=e=>a("panelUnreadable",{reason:un(e)}),wt=12,Ki=8,xt=e=>`${e.ws}/${e.slug}`,an=e=>t=>!e.chosen||t.ws===e.chosen,Gi={rest:()=>'<i class="rest"></i>',review:()=>O("msgDot",14).replace('class="ic"','class="ic b warning"'),unsent:()=>O("send",14).replace('class="ic"','class="ic b warning"'),working:lt,error:()=>O("octagon",14).replace('class="ic"','class="ic b danger"')},Yi=e=>st.includes(e.kind??"")?a(gn[e.kind]):null;function Vi(e,t){const n=o("div","sections"),i=new Map,r=new Map;let s=null;function d(c,E,v){const f=o("section",`card ${v}`);f.setAttribute("aria-label",c);const M=o("div","st");M.insertAdjacentHTML("afterbegin",E);const u=o("span","count num");M.append(o("h2","",c),u);const x=o("div");return f.append(M,x),{box:f,head:M,count:u,body:x}}const b=d(a("panelNeedsYou"),O("msgDot",14),"callout tone warning"),p=d(a("panelAllDesigns"),O("grid",14),"designs");p.head.append(o("span","push")),p.head.lastElementChild.append(t.layoutButton,t.newButton);const w=o("input","filter");w.type="search",w.placeholder=a("filterDesigns"),w.setAttribute("aria-label",a("filterDesigns")),w.addEventListener("input",()=>e.filterChanged(w.value)),w.addEventListener("keydown",c=>{c.isComposing||c.keyCode===229||c.key!=="Escape"||!w.value||(c.preventDefault(),w.value="",e.filterChanged(""))});const h=o("div"),k=o("div","linkrow quiet"),N=o("button","linkrow action");N.type="button",N.addEventListener("click",()=>e.showAll()),p.body.append(w,h,k,N);const re=o("div");b.body.append(re);const S=o("button","linkrow action more");S.type="button",S.setAttribute("aria-expanded","false");const A=o("span","ell");S.append(A),S.insertAdjacentHTML("afterbegin",O("folder",14)),S.insertAdjacentHTML("beforeend",O("chevronRight",14)),S.addEventListener("click",()=>e.toggleOthers());const g=o("div","others"),T=o("button","linkrow action");T.type="button",T.addEventListener("click",()=>e.showAll()),p.body.append(S,g),n.append(b.box,p.box),Fi(n);function q(c){const E=o("div",`design ${c}`),v=o("button","open");v.type="button";const f=o("span","mark");f.setAttribute("aria-hidden","true");const M=Bi(),u=o("div","tx"),x=o("span","t"),H=o("span","w num"),R=o("span","t1");R.append(x,H);const F=o("div","s");u.append(R,F),c==="mini"&&v.append(f),v.append(M,u);const G=o("div","acts"),ne=o("div","note error");ne.hidden=!0,E.append(v,G);const pe={root:E,open:v,mark:f,thumb:M,tx:u,title:x,when:H,line:F,acts:G,actsKey:"",note:ne,design:void 0};if(c!=="item"){const $=o("button","ib designMore","⋯");$.type="button",$.setAttribute("aria-haspopup","menu"),$.setAttribute("aria-expanded","false"),$.onclick=()=>{const P=pe.design;Xi($,P,e,j=>_(pe,P,j))},E.append($)}return v.addEventListener("click",()=>{ne.hidden=!0;const $=pe.design;e.open($).catch(P=>{ne.textContent=a("panelOpenFailed",{title:$.title,reason:Ce(P)}),ne.hidden=!1})}),pe}const B=c=>o("span",`pill tone ${c.tone}`,c.text),C=()=>{const c=o("span","sep"," · ");return c.setAttribute("aria-hidden","true"),c};function W(c,E,v,f,M="btn raised sm",u){const x=o("button",M);return x.type="button",x.append(E),u&&(x.setAttribute("aria-label",u),x.title=u),x.addEventListener("click",()=>{c.note.hidden=!0,f()}),x}function _(c,E,v){c.note.textContent=a("panelOpenFailed",{title:E.title,reason:Ce(v)}),c.note.hidden=!1}function K(c,E){const{kind:v,design:f}=c,M=`${v}|${xt(f)}`;E.add(M);let u=i.get(M);u||(u=q(v),i.set(M,u),s&&!s.has(xt(f))&&u.root.classList.add("fresh")),u.design=f,u.root.querySelector(".designMore")?.setAttribute("aria-label",f.title+" 的更多操作"),ji(u.thumb,f),u.title.textContent=f.title;const{mark:x,pill:H}=Di(f,c.drawing);u.root.dataset.mark=x,v==="mini"&&(u.mark.innerHTML=Gi[x]());const R=[],F=j=>{R.length?R.push(C(),j):R.push(j)},G=j=>o("span","ell",j);let ne=H?.text??"";if(v==="item")u.line.className="s sub",R.push(o("span","",c.say??"")),ne=c.say??"";else if(v==="tile"){u.line.className="s",H&&F(B(H));const j=f.openComments&&!f.storageError?` · ${ee("openComments",f.openComments)}`:"",U=[...c.where?[c.where]:[],`${$e(f.updatedAt)}${j}`];F(G(U.join(" · "))),u.line.title=U.join(" · ")}else{u.line.className="s",H&&F(B(H));const j=ee("artboards",f.artboards),U=Yi(f),we=bt(f);f.error?F(G(un(f.error))):we?F(G(we)):x==="working"?U&&F(G(U)):H?F(G(j)):(F(G(j)),U&&F(G(U))),c.where&&F(G(c.where))}u.line.replaceChildren(...R),u.when.hidden=v==="tile",u.when.textContent=v==="tile"?"":ni(f.updatedAt),u.when.title=$e(f.updatedAt),u.root.title=f.error??f.storageError?.detail??`${f.workspaceName} · ${f.slug}`;const pe=v!=="item"&&f.openComments&&!f.storageError?ee("openComments",f.openComments):"";u.open.setAttribute("aria-label",[a("panelOpenAria",{title:f.title}),f.error?a("designUnreadable"):ne,pe].filter(Boolean).join(", "));const $=c.actions,P=$?`${$.later}|${f.title}`:"";return u.acts.hidden=!$,u.actsKey!==P&&(u.actsKey=P,u.acts.replaceChildren(),$&&u.acts.append(W(u,a("panelOpen"),null,()=>{e.open(u.design).catch(j=>_(u,u.design,j))},"btn raised sm",a("panelOpenAria",{title:f.title}))),$?.later&&u.acts.append(W(u,a("panelLater"),null,()=>e.later(),"btn ghost sm"))),u.tx.append(u.note),u.root}function z(c,E){for(E.forEach((v,f)=>{c.children[f]!==v&&c.insertBefore(v,c.children[f]??null)});c.children.length>E.length;)c.lastElementChild.remove()}function J(c,E,v,f=""){v.className!==f&&(v.className=f),z(v,c.map(M=>K(M,E)))}function te(c){const E=new Set,v=an(c),f=c.designs.filter(v),M=new Set(c.workspaces.map(l=>l.ws)),u=c.designs.filter(l=>!v(l)&&M.has(l.ws)),x=c.filter.trim().toLocaleLowerCase(),H=l=>!x||[l.title,l.workspaceName,l.project??""].some(m=>m.toLocaleLowerCase().includes(x)),R=x||c.showAll?1/0:wt,F=c.layout==="list",G=F?"mini":"tile",ne=c.workspaces.find(l=>l.ws===c.chosen),pe=l=>rn(l.project,l.workspaceName),$=l=>ne?{}:{where:pe(l)},P=f.length>0,U=f.filter(l=>l.state.state==="needs-you"||bt(l)!==null).filter(l=>!c.later||!St(l)||l.state.reasons.unsent>0||l.error),we=U.find(l=>St(l)&&!c.later);b.box.hidden=U.length===0,b.count.textContent=U.length?String(U.length):"",J(U.map(l=>{const m=bt(l);return{kind:"item",design:l,drawing:c.drawing,say:l.error?Ui(l.error):m??Sn(_i(l.state).text),actions:{later:l===we},...$(l)}}),E,re);const de=f.filter(H);p.count.textContent=P?String(f.length):"",p.head.hidden=!P,w.hidden=!(P&&(f.length>=Ki||x)),w.value!==c.filter&&(w.value=c.filter),k.hidden=!P||de.length>0,k.textContent=x?a("noMatchingDesigns"):"",J(de.slice(0,R).map(l=>({kind:G,design:l,drawing:c.drawing,...$(l)})),E,h,F?"":"grid"),h.hidden=!P;const Y=u.filter(H),xe=c.showOthers&&u.length>0;S.hidden=!xe,g.hidden=!xe||!(c.othersOpen||x),A.textContent=ee("panelOtherDesigns",u.length),S.setAttribute("aria-expanded",String(!g.hidden));const Te=[],Je=new Set;if(xe){let l=R;for(const m of c.workspaces){const L=Y.filter(V=>V.ws===m.ws).slice(0,Math.max(0,l));if(L.length===0)continue;l-=L.length,Je.add(m.ws);let y=r.get(m.ws);y||(y={box:o("div"),heading:o("div","ws-heading fb-label"),list:o("div")},y.box.append(y.heading,y.list),r.set(m.ws,y)),y.heading.textContent=rn(m.project,m.name),J(L.map(V=>({kind:G,design:V,drawing:null})),E,y.list,F?"":"grid"),Te.push(y.box)}}for(const l of[...r.keys()])Je.has(l)||r.delete(l);const Ne=!!x||c.showAll,He=xe&&!Ne&&u.length>wt;He&&(T.textContent=a("showAll",{count:String(u.length)})),z(g,He?[...Te,T]:Te),N.hidden=Ne||f.length<=wt,N.textContent=a("showAll",{count:String(f.length)}),p.box.hidden=!P&&!xe;for(const[l,m]of i)E.has(l)||(Ri(m.thumb),i.delete(l));s=new Set(c.designs.map(xt))}return{node:n,render:te,isEmpty:c=>!c.designs.some(an(c))}}function Xi(e,t,n,i){const r=o("div","menu designMenu");r.popover="auto",r.setAttribute("role","menu"),r.setAttribute("aria-label",t.title);const d=[["打开",()=>n.open(t)],["打开文件位置",()=>on(t,!0)],["复制工程路径",()=>on(t,!1)],["导出…",()=>n.open(t,!0)]].map(([h,k])=>{const N=o("button","mi",h);return N.type="button",N.setAttribute("role","menuitem"),N.tabIndex=-1,N.onclick=()=>{r.hidePopover(),e.focus(),k().catch(i)},r.append(N),N});r.onkeydown=h=>{const k=d.indexOf(document.activeElement);h.key==="Tab"||h.key==="Escape"?(h.key==="Escape"&&h.preventDefault(),r.hidePopover(),e.focus()):(h.key==="ArrowDown"||h.key==="ArrowUp")&&(h.preventDefault(),d[(k+(h.key==="ArrowDown"?1:-1)+d.length)%d.length].focus())},r.ontoggle=()=>{r.matches(":popover-open")||(e.setAttribute("aria-expanded","false"),r.remove())},document.body.append(r),e.setAttribute("aria-expanded","true"),r.showPopover();const{right:b,bottom:p,top:w}=e.getBoundingClientRect();r.style.left=Math.max(6,b-r.offsetWidth)+"px",r.style.top=Math.max(6,p+r.offsetHeight+6>innerHeight?w-r.offsetHeight:p)+"px",d[0].focus()}async function on({ws:e,slug:t},n){const{path:i,launched:r}=await orca.plugin.request("wd.location",{ws:e,slug:t,open:n});if(r)return;const s=o("dialog","designLocation");s.setAttribute("aria-label","设计文件位置");const d=o("textarea");d.readOnly=!0,d.value=i,d.setAttribute("aria-label","工程目录");const b=o("button","btn raised","复制路径");b.onclick=async()=>{try{await navigator.clipboard.writeText(i),b.textContent="已复制"}catch{d.focus(),d.select(),b.textContent=document.execCommand("copy")?"已复制":"请手动复制"}};const p=o("button","btn ghost","关闭");p.onclick=()=>s.close(),s.append(o("p","",n?"未能启动文件管理器，请复制工程目录。":"工程目录"),d,b,p),document.body.append(s),s.onclose=()=>s.remove(),s.showModal()}const Zi=1e3,Ji=60,Qi=Date.now(),vt=new WeakSet;function er(e){const t=Date.now()-Qi<Zi;let n=0;for(const i of e){if(!i)continue;const r=i;if(r.hidden||r.closest("[hidden]")){vt.delete(r);continue}if(vt.has(r)){n+=1;continue}vt.add(r),r.style.setProperty("--enter-delay",`${t?n*Ji:0}ms`),r.classList.add("enter");const s=b=>{b&&b.target!==r||(r.classList.remove("enter"),r.removeEventListener("animationend",s))};r.addEventListener("animationend",s),setTimeout(()=>s(),1200).unref?.(),n+=1}}const sn=e=>e==="ask"?a("agentAsk"):Ie(e),ln=e=>a(gn[e]);function tr(e){const t=o("div");t.hidden=!0;const n=o("div","dim"),i=o("div","menu");i.setAttribute("role","menu"),i.setAttribute("aria-label",a("panelSettings")),t.append(n,i);let r=null;const s=()=>[...i.querySelectorAll("[role^='menuitem']")],d=g=>o("h3","",g),b=()=>o("div","msep"),p=(g,T,q,B,C="mi")=>{const W=o("button",C);W.type="button",W.setAttribute("role",g),q!==null&&W.setAttribute("aria-checked",String(q)),W.tabIndex=-1;const _=o("span","ck");return q&&(_.innerHTML=O("check")),W.append(_,T),W.addEventListener("click",B),W},w=(g,T)=>p("menuitemcheckbox",T,e.settings()[g],()=>e.change(g,!e.settings()[g]));function h(g,T,q,B){const C=p("menuitem",T,null,()=>{r=r===g?null:g,k()});C.setAttribute("aria-haspopup","menu"),C.setAttribute("aria-expanded",String(r===g));const W=o("span","r",q);W.insertAdjacentHTML("beforeend",O("chevronRight",12)),C.append(W);const _=[C];if(r===g)for(const K of B){const z=e.settings()[g]===K.value,J=p("menuitemradio",K.label,z,()=>e.change(g,K.value),"mi opt");if(K.dot){const te=o("i","dot");te.style.background=K.dot,J.append(te)}_.push(J)}return _}function k(){const g=e.settings(),T=s().indexOf(document.activeElement),q=g.defaultAgent==="ask"?null:g.defaultAgent,B=bn.map(C=>({value:C,label:a(`pin_${C}`),dot:Mt[C]}));i.replaceChildren(d(a("setNewDesigns")),...h("defaultAgent",a("setDrawnBy"),sn(g.defaultAgent),hn.map(C=>({value:C,label:sn(C)}))),...h("startKind",a("setStartAs"),ln(g.startKind),st.map(C=>({value:C,label:ln(C)}))),w("openCanvasOnCreate",a("setOpenCanvas")),b(),d(a("setReview")),w("showRequestBeforeSending",a("setShowRequest")),...h("pinColor",a("setPinColour"),a(`pin_${g.pinColor}`),B),b(),d(a("setNotify",{agent:q?Ie(q):a("agentFallback")})),w("notifyWhenFinished",a("setNotifyFinished")),w("notifyWhenNeedsAnswer",a("setNotifyAnswer")),b(),d(a("setThisList")),w("showOtherWorkspaces",a("setShowOthers")),p("menuitemcheckbox",a("setShowGrid"),g.designsList==="grid",()=>e.change("designsList",g.designsList==="grid"?"list":"grid")),b(),o("div","mfoot",a("setAlsoInOrca"))),T>=0&&s()[Math.min(T,s().length-1)]?.focus()}function N(){window.focus(),s()[0]?.focus()}function re(){k(),t.hidden=!1,e.anchor.setAttribute("aria-expanded","true"),document.addEventListener("keydown",A),N(),requestAnimationFrame(()=>{!t.hidden&&!i.contains(document.activeElement)&&N()})}function S(g=!0){t.hidden||(t.hidden=!0,r=null,document.removeEventListener("keydown",A),e.anchor.setAttribute("aria-expanded","false"),g&&e.anchor.focus())}function A(g){const T=s(),q=T.indexOf(document.activeElement),B=C=>{g.preventDefault(),T[(C+T.length)%T.length]?.focus()};g.key==="Escape"?(g.preventDefault(),S()):g.key==="ArrowDown"||g.key==="ArrowRight"?B(q+1):g.key==="ArrowUp"||g.key==="ArrowLeft"?B(q<0?T.length-1:q-1):g.key==="Home"?B(0):g.key==="End"?B(T.length-1):g.key==="Tab"&&S(!1)}return n.addEventListener("click",()=>S()),{node:t,open:re,close:()=>S(),toggle:()=>t.hidden?re():S(),isOpen:()=>!t.hidden,sync(){t.hidden||k()}}}const nr=`/* Fishbone UI tokens, v1. Load first in every Fishbone html panel (copy this file into the plugin;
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
`,be=(e,t,n)=>orca.plugin.request(e,t,n),qt=e=>Promise.resolve(orca.storage.get(e)).catch(()=>{}),Lt=(e,t)=>{Promise.resolve(orca.storage.set(e,t)).catch(()=>{})};let X=[],fe=[];const Ye=new Map;let se=await wn(orca),I=null,Ve=!1,Oe="list",Le=!1,ye=null,Mn="",$t=!1,at=await qt("home:othersOpen")===!0;const kt=await qt("home:later");let Ae=kt&&typeof kt=="object"?kt:{},D=null,Ue=null;const Nn=10*6e4;let In=0,ce=null;const _n=o("style");_n.textContent=`${nr}
${Mi}`;document.head.append(_n);const Dn=o("header","top"),qn=o("div","lockup"),Wt=o("img","logo");Wt.src="./branding/ordesign/icon.png";Wt.alt="";const zt=o("h1","wm");zt.textContent=a("panelAppName");zt.style.cssText="font-size:18px;font-weight:650;letter-spacing:-0.5px";const We=o("label","wspick"),$n=o("span","label"),Q=o("select");Q.id="f-ws";Q.setAttribute("aria-label",a("panelWorkspace"));We.append($n);We.insertAdjacentHTML("beforeend",O("chevronDown",12));We.append(Q);const me=o("button","ib");me.type="button";me.innerHTML=O("gear",16);me.title=a("panelSettings");me.setAttribute("aria-label",a("panelSettings"));me.setAttribute("aria-haspopup","menu");me.setAttribute("aria-expanded","false");const ke=o("button","ib");ke.type="button";ke.onclick=()=>Kn("designsList",se.designsList==="grid"?"list":"grid");const oe=o("button","btn pri sm new");oe.type="button";oe.innerHTML=`${O("plus",14)}`;oe.append(a("panelNew"));oe.title=a("panelNewDesign");const Wn=o("div","ctl");Wn.append(me);qn.append(Wt,zt,Wn);const zn=o("div","context");zn.append(We);const De=o("div","headline");De.setAttribute("aria-live","polite");De.hidden=!0;Dn.append(qn,zn,De);const ue=o("div","bannerhost"),Me=o("div","error");Me.setAttribute("role","alert");const he=o("div","notice tone");he.hidden=!0;he.setAttribute("role","alert");const Hn=o("span","noticeicon"),Fn=o("div","body"),Bn=o("span","msg"),Xe=o("button","btn raised sm");Xe.type="button";Xe.insertAdjacentHTML("afterbegin",O("refresh",14));Xe.append(a("retry"));Xe.addEventListener("click",()=>{le()});Fn.append(Bn,Xe);he.append(Hn,Fn);const Se=o("p","updated foot");Se.hidden=!0;const Rn=o("span");Se.insertAdjacentHTML("afterbegin",O("clock",12));Se.append(Rn);const dt=tr({settings:()=>se,change:Kn,anchor:me}),ie=Oi({request:be,settings:()=>se,workspace:()=>I,workspaceCount:()=>X.length,knownSlugs:e=>fe.filter(t=>t.ws===e).map(t=>t.slug),beginStart:ge,started({ws:e,brief:t,known:n,agent:i,start:r,creation:s}){r===In&&(ir(e,t,s?.known??n,i),Oe="list",Z(),oe.focus(),s&&se.openCanvasOnCreate&&(ce={ws:e,creation:s,until:Date.now()+Nn,controller:new AbortController},le()))},imported:()=>le()}),ve=Vi({async open(e,t){const{ws:n,slug:i}=e;await be("dc.open",t?{ws:n,slug:i,export:!0}:{ws:n,slug:i})},toggleOthers(){at=!at,Lt("home:othersOpen",at),Z()},later(){const e=Ze();e&&(Ae={...Ae,[e.ws]:Nt(e)},Lt("home:later",Ae),Z())},filterChanged(e){Mn=e,Z()},showAll(){$t=!0,Z()}},{newButton:oe,layoutButton:ke}),je=o("div","firstrun"),Ke=o("section","card composercard");Ke.setAttribute("aria-label",a("panelNewDesign"));const Ht=o("div","st");Ht.insertAdjacentHTML("afterbegin",O("filePlus",14));const ze=o("button","btn ghost sm cancel");ze.type="button";ze.textContent=a("panelCancel");ze.title=a("panelBackToDesigns");const Pn=o("span","push");Pn.append(ze);Ht.append(o("h2","",a("panelNewDesign")),Pn);Ke.append(Ht,ie.node);const _e=o("div","composescreen"),Ft=o("p","remotenote",a("panelRemoteUnsupported"));Ft.hidden=!0;document.getElementById("designView").append(Dn,dt.node,he,ue,Me,je,ve.node,Se,_e,Ft);const Ze=()=>I?Ye.get(I)??null:null,ct=()=>fe.filter(e=>!I||e.ws===I);function Ee(){Ue&&clearTimeout(Ue),Ue=null,D=null}function ir(e,t,n,i){Ee(),D={ws:e,known:new Set(n),brief:t,agent:i,at:Date.now(),sawWorking:!1},Ue=setTimeout(()=>{Ee(),Z()},Nn),Ue.unref?.()}function ge(){return ce?.controller.abort(),ce=null,++In}async function rr(){const e=ce;if(!e)return;const{ws:t,creation:n,until:i,controller:{signal:r}}=e;if(I!==t||!se.openCanvasOnCreate||Date.now()>=i){ge();return}let s=null;try{if({slug:s}=await orca.plugin.request("dc.createdPreview",{ws:t,creation:n},{signal:r}),!s||ce!==e||Date.now()>=i)return;(await orca.plugin.request("dc.createdPreview",{ws:t,creation:n,openSlug:s},{signal:r})).slug&&ce===e&&(ce=null)}catch(d){s&&ce===e&&(ce=null,Me.textContent=a("panelOpenFailed",{title:s,reason:Ce(d)}))}}const qe=new Map,ar=15e3;function or(e){if(qe.get(e)?.pending)return;ce?.ws===e&&ge();const t={pending:!0,failed:!1};qe.set(e,t),Tt();const n=i=>{clearTimeout(t.timer),qe.get(e)===t&&(t.pending=!1,t.failed=i,Tt())};be("dc.stop",{ws:e}).then(i=>{i.blocked&&(t.elsewhere=i.workspace??""),i.stopped?(t.timer=setTimeout(()=>n(!1),ar),t.timer.unref?.()):n(!0)}).catch(()=>n(!0))}function sr(e){if(D){if(e&&Cn(e)){Ee();return}e?.agent.state==="working"?D.sawWorking=!0:e&&(D.sawWorking||e.agent.state==="done"&&e.agent.since!==null&&e.agent.since>=D.at)&&Ee(),D&&fe.some(t=>t.ws===D.ws&&t.updatedAt>D.at)&&Ee()}}function Tt(){const e=Ze();D&&D.ws===I&&sr(e);const t=e!==null&&e.drawing!==null&&_t(e)?.state==="working";if(D&&D.ws===I&&!t){const n=String(D.at);if(ue.firstElementChild instanceof HTMLElement&&ue.firstElementChild.dataset.sent===n)return;const i=o("section","card working sent");i.dataset.sent=n,i.setAttribute("aria-label",a("panelWorking"));const r=o("div","wk"),s=o("p","say");s.setAttribute("role","status"),s.append(a("panelStarted"));const d=o("q","",D.brief);d.title=D.brief,s.append(d),r.append(s),i.append(It(lt(),a("panelSentTo",{agent:D.agent})),r),ue.replaceChildren(i);return}if(!e){ue.replaceChildren();return}Ai(ue,{status:e,designs:ct(),now:Date.now(),stop:qe.get(e.ws)},{open:n=>{cr(n)},stop:()=>or(e.ws)})}const lr=()=>{const e=Ze();return e!==null&&Ae[e.ws]===Nt(e)};function dr(){const e=Object.entries(Ae).filter(([t,n])=>!Ye.has(t)||Nt(Ye.get(t))===n);e.length!==Object.keys(Ae).length&&(Ae=Object.fromEntries(e),Lt("home:later",Ae))}async function cr(e){const t=ct().find(n=>n.slug===e);Me.textContent="";try{await be("dc.open",{ws:t?.ws??I,slug:e})}catch(n){Me.textContent=a("panelOpenFailed",{title:t?.title??e,reason:Ce(n)})}}const yt=new Set,Bt=()=>X.some(e=>e.ws===I&&e.remote===!0);function pr(){const e=I;!e||yt.has(e)||Bt()||(yt.add(e),be("dc.watch",{ws:e}).catch(()=>yt.delete(e)))}function fr(){Q.textContent="";const e=new Option(a("panelChooseWorkspace"),"");e.disabled=!0,Q.append(e);for(const n of X){const i=n.project&&n.project!==n.name?[n.project,n.name]:[n.name],r=i.join(" · "),s=r.length>40?[...i].reverse().join(" · "):r;Q.append(new Option(n.remote?a("panelRemoteOption",{name:s}):s,n.ws))}Q.selectedIndex=0,I&&X.some(n=>n.ws===I)&&(Q.value=I),!Q.value&&X.length===1&&(Q.value=X[0].ws),Le&&(I=Q.value||null);const t=Q.selectedOptions[0]?.text??"";$n.textContent=I?t:X.length===0?a("panelNoWorkspace"):a("panelChooseWorkspace"),We.title=t,We.classList.toggle("solo",X.length<=1),Q.hidden=X.length<=1}function jn(){return{designs:fe,workspaces:X,chosen:I,drawing:Ze()?.drawing??null,layout:se.designsList,showOthers:se.showOtherWorkspaces,othersOpen:at,filter:Mn,showAll:$t,later:lr()}}function Z(){if(document.documentElement.style.setProperty("--oc-pin",gi(se.pinColor)),fr(),!Le){for(const b of[ue,ve.node,je,_e])b.hidden=!0;ht(De,null);return}dr();const e=Bt();Ft.hidden=!e,ke.hidden=oe.hidden=e;const t=se.designsList==="grid";if(ke.innerHTML=O(t?"list":"grid",15),ke.title=t?"切换到紧凑列表":"切换到网格",ke.setAttribute("aria-label",ke.title),e){ie.visible(!1),oe.setAttribute("aria-pressed","false");for(const b of[ue,ve.node,je,_e])b.hidden=!0;ht(De,null);return}pr();const n=jn(),i=ve.isEmpty(n),r=Oe==="compose"&&!i;ie.visible(r||i);const s=r?_e:je;Ke.parentElement!==s&&s.append(Ke),ze.hidden=!r,je.hidden=r||!i,_e.hidden=!r,ve.node.hidden=r,r||(Tt(),ve.render(n)),ue.hidden=r;const d=ct();ht(De,r||i?null:Ii({status:Ze(),designs:d,staleSince:Et()?ye:null})),Un(r||i),oe.setAttribute("aria-pressed",String(r)),er([he,ue.firstElementChild,Ke,...ve.node.children,Se])}const Et=()=>!he.hidden&&ye!==null;function Un(e=!1){const t=ct(),n=t.length>0?Et()?ye:Math.max(...t.map(i=>i.updatedAt)):null;Se.hidden=e||!Le||n===null,Se.classList.toggle("warn",Et()),!Se.hidden&&n!==null&&(Rn.textContent=a("panelUpdated",{when:$e(n)}))}function Kn(e,t){se={...se,[e]:t},ui(orca,e,t),Gn()}function Gn(){!se.openCanvasOnCreate&&ce&&ge(),ie.settingsChanged(),dt.sync(),Z()}me.addEventListener("click",()=>dt.toggle());oe.addEventListener("click",()=>{dt.close(),Oe!=="compose"&&(ge(),Oe="compose",Z()),ie.focus(),ie.agentsChanged()});ze.addEventListener("click",()=>{ge(),Oe="list",Z(),oe.focus()});_e.addEventListener("keydown",e=>{e.isComposing||e.keyCode===229||e.key==="Escape"&&(e.preventDefault(),ge(),Oe="list",Z(),oe.focus())});function Rt(e){I!==(e||null)&&ge(),I=e||null,D&&D.ws!==I&&Ee(),$t=!1,Me.textContent="",Z(),ie.workspaceChanged()}Q.addEventListener("change",()=>{Ve=!0,Rt(Q.value)});let Ge=!1;async function Pt(){let e=null;try{({ws:e}=await be("dc.focused",{}))}catch{return}if(!(!e||e===I)){if(!X.some(t=>t.ws===e)&&(Ge=!1,await le(),!X.some(t=>t.ws===e))){Ge=!0;return}Ge=!1,Rt(e)}}async function ur(){const e=Ve;Ve=!1,e||await Pt()}function jt(){Ve||Pt(),Le&&Date.now()-(ye??0)>gr&&le()}let ot=null;const gr=1e3;async function hr(){try{const{worker:e}=await be("dc.ping",{},{timeoutMs:8e3});ot!==null&&e!==ot&&await le()}catch{}}let At=!1,Ct=!1;async function le(){if(At){Ct=!0;return}At=!0;try{do Ct=!1,await br();while(Ct)}finally{At=!1}Ge&&!Ve&&await Pt()}async function br(){let e;try{e=await be("dc.home",{})}catch(t){const n=ye!==null;he.dataset.tone=n?"warning":"danger",Hn.innerHTML=O(n?"alert":"octagon",14),Bn.textContent=ye!==null?a("panelStale",{time:new Intl.DateTimeFormat("en",{hour:"numeric",minute:"2-digit"}).format(ye)}):a("panelLoadFailed",{error:Sn(Ce(t))}),he.hidden=!1,Le&&Z();return}he.hidden=!0,ye=Date.now(),ot=e.worker??ot,X=e.workspaces,fe=e.designs;for(const t of X)Ye.set(t.ws,t.status);zi(fe),Le=!0,D&&fe.some(t=>t.ws===D.ws&&!D.known.has(t.slug))&&Ee(),Z(),ie.workspaceChanged(),await rr()}async function mr(){try{const{ws:t}=await be("dc.focused",{});if(t)return t}catch{}const e=await orca.storage.get("home:lastWs").catch(()=>null);return typeof e=="string"?e:null}document.body.addEventListener("dragover",e=>{Array.from(e.dataTransfer?.types??[]).includes("Files")&&(e.preventDefault(),document.body.classList.add("drop"))});document.body.addEventListener("dragleave",()=>document.body.classList.remove("drop"));document.body.addEventListener("drop",e=>{e.preventDefault(),document.body.classList.remove("drop");const t=Array.from(e.dataTransfer?.files??[]);if(t.length===0)return;if(Bt()){Me.textContent=a("panelRemoteUnsupported");return}const n=t.find(i=>/\.zip$/i.test(i.name))??null;n?ie.importZip(n):ie.fail(a("dropZipOnly"))});I=await mr();Z();await le();ie.workspaceChanged();Le&&ve.isEmpty(jn())&&ie.focus();async function Yn(e){if(!e.startsWith("pendingNew:")||await qt(e)!==!0)return;const t=e.slice(11);X.some(n=>n.ws===t)&&(Rt(t),await orca.storage.delete(e),oe.click())}orca.storage.onDidChange(({key:e})=>{Yn(e)});for(const e of X)Yn(`pendingNew:${e.ws}`);const wr=300,xr=1500;let Pe=null,dn=0;function vr(){const e=Date.now();Pe?clearTimeout(Pe):dn=e;const t=Math.max(0,Math.min(wr,dn+xr-e));Pe=setTimeout(()=>{Pe=null,le()},t),Pe.unref?.()}orca.plugin.on("dc.changed",vr);orca.plugin.on("dc.ready",()=>{le()});orca.plugin.on("dc.workspaces",()=>{Ge=!0,le()});orca.plugin.on("dc.status",({ws:e,status:t})=>{Ye.set(e,t),_t(t)?.state!=="working"&&(clearTimeout(qe.get(e)?.timer),qe.delete(e));const n=new Map(t.designs.map(i=>[i.slug,i.state]));fe=fe.map(i=>i.ws===e&&n.has(i.slug)?{...i,state:n.get(i.slug)}:i),Z()});orca.plugin.on("dc.state",({ws:e,slug:t,state:n})=>{fe=fe.map(i=>i.ws===e&&i.slug===t?{...i,state:n}:i),Z()});orca.settings?.onDidChange?.(()=>{wn(orca).then(e=>{se=e,Gn()})});orca.on("workspace.created",()=>{le()});orca.on("workspace.removed",({workspaceId:e,workspaceListId:t})=>{I===(t??e)&&ge(),le()});orca.on("workspace.changed",({context:e})=>{(!e||X.some(t=>t.ws===e.workspaceId&&t.ws!==I))&&ge(),ur(),ie.agentsChanged()});orca.on("agent.status.changed",()=>ie.agentsChanged());document.addEventListener("visibilitychange",()=>{document.visibilityState==="visible"&&jt()});window.addEventListener("focus",jt);new IntersectionObserver(e=>{e.some(t=>t.isIntersecting)&&jt()}).observe(document.body);let kr=0;const yr=setInterval(()=>{!Le||Oe!=="list"||(++kr%2===0?Z():Un(),ce&&le(),hr())},15e3);yr.unref?.();
