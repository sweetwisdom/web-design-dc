import{t as r,b as ht,e as o,r as vn,a as Et,c as _t,i as B,f as oi,C as Vt,d as si,g as Qt,h as ze,j as li,n as ci,k as di,l as Ee,s as pi}from"./prompts-DbeCqWl3.js";import{strToU8 as ui,zipSync as fi}from"./browser-CPipGII5.js";const gi=8*1024*1024,hi=24*1024*1024,mi=2e3,Dt=gi+Math.ceil(hi/3)*4+mi*256,bi=/^\[([a-z_]+)\]\s*/;function vi(e,t){const n=bi.exec(t.trim()),i=n?.[1],a=n?t.trim().slice(n[0].length).trim():t.trim();switch(i){case"no_agent":return r("errNoAgent");case"choose_agent":return r("errChooseAgent");case"terminal_not_agent":return r("errTerminalNotAgent");case"agent_launch":return r("errLaunch",{reason:a?`${a} `:""});case"workspace_not_focused":return r("errWorkspaceNotInFront");case"transfer_changed":return r("errTransferChanged");case"agent_not_ready":case"input_not_accepted":return a}const s=/Too big: expected .*?<=\s*(\d+)/.exec(a);return s?r("errTooLong",{max:s[1].replace(/\B(?=(\d{3})+(?!\d))/g," ")}):a||r("errGeneric")}function me(e){const t=e?.code,n=e instanceof Error?e.message:String(e);return vi(typeof t=="string"?t:void 0,n)}function xi(e){const t=/<=\s*(\d+)/.exec(e);return/^Too big/.test(e)&&t?r("problemTooBig",{max:t[1].replace(/\B(?=(\d{3})+(?!\d))/g," ")}):/^Too small/.test(e)?r("problemTooSmall"):/received undefined/.test(e)||/^Required/i.test(e)?r("problemRequired"):/expected .*received/.test(e)?r("problemType"):r("problemInvalid")}function xn(e){const t=e.trim();if(/ is missing$/.test(t))return r("errManifestMissing");if(/is not valid JSON/.test(t)){const l=/line (\d+)/.exec(t)?.[1];return l?r("errSyntaxLine",{line:l}):r("errSyntax")}const n=t.indexOf("design.json: ");if(n<0)return t;const i=t.slice(n+13).split("; ").filter(Boolean),a=/^([^:]+): (.*)$/.exec(i[0]??"");if(!a)return t;const s=i.length-1;return r("errField",{field:a[1],problem:xi(a[2])})+(s>0?r(s===1?"errMore_one":"errMore_other",{count:String(s)}):"")}const pt=["wireframe","prototype","other"],wi="prototype",wn={wireframe:"kind_wireframe",prototype:"highFidelity",other:"kind_other"},mt={wireframe:"briefPlaceholder_wireframe",prototype:"briefPlaceholder",other:"briefPlaceholder_other"},nt=e=>e==="other"?void 0:e,kn=["claude","codex","ask"],ki=["grid","list"],yn=["reuse","independent"],Ot={terracotta:"#c2512f",magenta:"#b8327a",violet:"#7c4dd6",teal:"#0e7c86"},jn=Object.keys(Ot),Sn={defaultAgent:"claude",startKind:wi,openCanvasOnCreate:!0,designsList:"list",designOpenMode:"reuse",showOtherWorkspaces:!0,pinColor:"terracotta",showRequestBeforeSending:!0,notifyWhenFinished:!0,notifyWhenNeedsAnswer:!0},$e=(e,t,n)=>e.includes(t)?t:n,Re=(e,t)=>typeof e=="boolean"?e:t;function yi(e){const t=e&&typeof e=="object"?e:{},n=Sn;return{defaultAgent:$e(kn,t.defaultAgent,n.defaultAgent),startKind:$e(pt,t.startKind,n.startKind),openCanvasOnCreate:Re(t.openCanvasOnCreate,n.openCanvasOnCreate),designsList:$e(ki,t.designsList,n.designsList),designOpenMode:$e(yn,t.designOpenMode,n.designOpenMode),showOtherWorkspaces:Re(t.showOtherWorkspaces,n.showOtherWorkspaces),pinColor:$e(jn,t.pinColor,n.pinColor),showRequestBeforeSending:Re(t.showRequestBeforeSending,n.showRequestBeforeSending),notifyWhenFinished:Re(t.notifyWhenFinished,n.notifyWhenFinished),notifyWhenNeedsAnswer:Re(t.notifyWhenNeedsAnswer,n.notifyWhenNeedsAnswer)}}async function Cn(e){try{return yi(await e?.settings?.get())}catch{return Sn}}async function ji(e,t,n){try{await e?.settings?.set(t,n)}catch{}}const Si=e=>Ot[e];class An{constructor(t){this.options=t}options;entries=new Map;total=0;get chars(){return this.total}get(t,n){const i=this.entries.get(t);if(i)return this.entries.delete(t),this.entries.set(t,i),i.value;const a=n(),s={value:a,size:0};return this.entries.set(t,s),this.trim(t),a.then(l=>{if(this.entries.get(t)===s){if(l===null){this.delete(t);return}s.size=this.options.sizeOf(l),this.total+=s.size,this.trim(t)}},()=>{this.entries.get(t)===s&&this.delete(t)}),a}keep(t){for(const n of[...this.entries.keys()])t.has(n)||this.delete(n)}delete(t){const n=this.entries.get(t);n&&(this.total-=n.size,this.entries.delete(t))}trim(t){for(const n of[...this.entries.keys()]){if(this.entries.size<=this.options.maxEntries&&this.total<=this.options.maxChars)break;n!==t&&this.delete(n)}}}const Yt="window.__resourceBlobs=Object.fromEntries(",Xt='.map(([name,text])=>["./"+encodeURIComponent(name)+".dc.html",new Blob([text])]));';function Zt(e){const t=document.createElement("template");return t.innerHTML=e,t}function Jt(e){if(e.querySelector("img, svg, video[poster], [style], [class]"))return!0;const t=document.createTreeWalker(e,NodeFilter.SHOW_TEXT);for(;t.nextNode();){const n=t.currentNode;if(n.textContent?.trim()&&!n.parentElement?.closest("script, style, title, noscript"))return!0}return!1}function Ci(e){const t=new Map;for(const n of e.querySelectorAll("script")){const i=n.textContent??"",a=i.indexOf(Yt);if(!(!i.startsWith("window.__wdFiles=Object.fromEntries(")||a<0||!i.endsWith(Xt))){try{const s=JSON.parse(i.slice(a+Yt.length,-Xt.length));if(Array.isArray(s))for(const l of s)Array.isArray(l)&&typeof l[0]=="string"&&typeof l[1]=="string"&&t.set(l[0],l[1])}catch{}break}}return t}function Mn(e){const t=Zt(e);if(t.content.querySelector('[data-dc-id="placeholder"]'))return null;const n=t.content.querySelector("x-dc");if(!n)return Jt(t.content)?ht(e):null;const a=t.content.querySelector("template[data-dc-cover]")?.content.querySelector("img")?.getAttribute("src");if(a?.startsWith("data:image/")){const b=document.createElement("img");return b.src=a,ht(`<style>body{margin:0}img{display:block;width:100%}</style>${b.outerHTML}`)}const s=Ci(t.content);let l=Dt,g=0;function u(b,k){for(const E of b.querySelectorAll("script, sc-for, sc-if, sc-helmet"))E.remove();for(const E of b.querySelectorAll("dc-import")){const A=E.getAttribute("name")??E.getAttribute("component")??"",z=s.get(A);if(!z||z.length>l||k.includes(A)||k.length>=16||++g>100){E.remove();continue}l-=z.length;const v=Zt(z),R=v.content.querySelector("x-dc");if(!R){E.remove();continue}u(R,[...k,A]),E.replaceWith(...v.content.querySelectorAll("style"),...R.childNodes)}}u(n,[]);const w=document.createTreeWalker(n,NodeFilter.SHOW_TEXT);for(;w.nextNode();){const b=w.currentNode;b.parentElement?.closest("style")||(b.textContent=b.textContent?.replace(/\{\{[^{}]*\}\}/g,"")??"")}for(const b of n.querySelectorAll("*"))for(const k of[...b.attributes])(k.name.startsWith("on")||k.value.includes("{{"))&&b.removeAttribute(k.name);return Jt(n)?(n.replaceWith(...n.childNodes),ht(t.innerHTML)):null}const Ai=(e,t)=>orca.plugin.request(e,t),it={width:32,height:22};function Tn(e){const t=it.width/e.width,n=e.height===null?t:Math.min(t,it.height/e.height);return{scale:n,boxWidth:Math.round(e.width*n*10)/10,boxHeight:e.height===null?it.height:Math.round(e.height*n*10)/10,frameHeight:e.height??it.height/n}}const Mi=60,Ti=new An({maxEntries:Mi,maxChars:Dt,sizeOf:e=>e.length});function Li(e,t,n,i){return Ti.get(`${e}|${t}|${n}|${i}`,()=>vn((a,s)=>Ai("dc.artboard",{ws:e,slug:t,artboardId:n,offset:a,...s?{transfer:s}:{}})).then(({text:a,last:s})=>s.error||!a?null:Mn(a)))}function Ei(e){const t=o("span","bthumb");t.setAttribute("aria-hidden","true");const n=o("span","pg"),i=Tn(e);return n.style.width=`${i.boxWidth}px`,n.style.height=`${i.boxHeight}px`,t.append(n),t.classList.add("empty"),t}function _i(e,t,n,i,a){const s=`${t}|${n}|${a.id}|${i}`;if(e.dataset.key!==s){if(e.dataset.key=s,a.state!=="done"){e.querySelector("iframe")?.remove(),e.classList.add("empty");return}Li(t,n,a.id,i).then(l=>{if(l===null||!e.isConnected||e.dataset.key!==s)return;let g=e.querySelector("iframe");g||(g=Di(a),e.querySelector(".pg").append(g),e.classList.remove("empty")),g.srcdoc=l}).catch(()=>{})}}function Di(e){const t=Tn(e),n=o("iframe");return n.title=r("previewOf",{title:e.title}),n.setAttribute("sandbox",""),n.setAttribute("scrolling","no"),n.setAttribute("loading","lazy"),n.tabIndex=-1,n.style.width=`${e.width}px`,n.style.height=`${t.frameHeight}px`,n.style.transform=`scale(${t.scale})`,n.addEventListener("load",()=>n.classList.add("on")),n}const zt=e=>`${e.ws}|${e.banner.kind}|${e.banner.slug??""}|${e.banner.round??""}|${e.banner.text}`;function Nt(e,t,n){const i=o("div","st");if(i.insertAdjacentHTML("afterbegin",e),i.append(o("h2","",t)),n){const a=o("span","push muted");a.insertAdjacentHTML("afterbegin",n.mark),a.append(n.name),i.append(a)}return i}const ut=()=>'<svg class="spin info" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg>';function rt(e,t){const n=o("p","say");n.setAttribute("role","status");const i=t?e.indexOf(t):-1;return t&&i>=0?n.append(e.slice(0,i),o("b","",t),e.slice(i+t.length)):n.textContent=e,n}function en(e,t,n){const i=o("button","btn raised sm");return i.type="button",t&&i.insertAdjacentHTML("afterbegin",B(t)),i.append(e),i.addEventListener("click",n),i}function tn(e,t,n,i){const a=o("li"),s=o("span","mk");return s.innerHTML=i.state==="done"?B("check",14):i.state==="active"?ut():B("circle",14),a.append(s,Ei(i),o("span","t"),o("span","when")),Ln(a,e,t,n,i),a}function Ln(e,t,n,i,a){e.dataset.id=a.id,e.dataset.state=a.state,e.className=a.state==="pending"?"":a.state;const s=r(a.state==="done"?"panelBoardDone":a.state==="active"?"panelBoardActive":"panelBoardPending");e.querySelector(".t").textContent=a.title,e.querySelector(".when").textContent=a.state==="active"?s:"",e.title=`${a.title}: ${s}`,e.setAttribute("aria-label",`${a.title}, ${s}`),_i(e.querySelector(".bthumb"),t,n,i,a)}function nn(e,t,n,i,a){const s=e??o("ol","tl");for(a.forEach((l,g)=>{const u=s.children[g];u&&u.dataset.id===l.id&&u.dataset.state===l.state?Ln(u,t,n,i,l):u?u.replaceWith(tn(t,n,i,l)):s.append(tn(t,n,i,l))});s.children.length>a.length;)s.lastElementChild.remove();return s}function an(e,t,n){const i=e??o("div","bar");for(i.setAttribute("role","progressbar"),i.setAttribute("aria-label",n),i.setAttribute("aria-valuemin","0"),i.setAttribute("aria-valuemax",String(t.length)),i.setAttribute("aria-valuenow",String(t.filter(a=>a.state==="done").length));i.children.length>t.length;)i.lastElementChild.remove();return t.forEach((a,s)=>{const l=i.children[s]??i.appendChild(o("i"));l.className=a.state==="done"?"done":a.state==="active"?"work":""}),i}function rn(e,t,n){const i=e??o("div","tiles"),a=(s,l,g,u)=>{let w=i.children[u];if(!w){w=o("div","tile");const b=o("span","sq tone info");b.innerHTML=B(s,13);const k=o("span");k.append(o("span","fb-label"),o("br"),o("span","v num")),w.append(b,k),i.append(w)}w.querySelector(".fb-label").textContent=l,w.querySelector(".v").textContent=g};return a("grid",t.label,t.value,0),a("clock",r("panelTileStarted"),n,1),i}function En(e,t,n,i){e.firstElementChild||e.append(en(r("panelWatch"),"eye",()=>n.open(i)));let a=e.querySelector(".stop");if(!t.status.canStop){a?.remove();return}a||(a=en(r("panelStop"),"stop",()=>n.stop()),a.classList.add("stop"),e.append(a));const s=t.stop?.pending===!0,l=s?r("panelStopping"):r("panelStop");a.lastChild.textContent!==l&&(a.lastChild.textContent=l),a.classList.toggle("busy",s),s?a.setAttribute("aria-disabled","true"):a.removeAttribute("aria-disabled")}function _n(e){if(!e.status.canStop||!e.stop?.failed||e.stop.pending)return null;const{elsewhere:t}=e.stop,n=o("p","stopfail",t===void 0?r("panelStopFailed"):t?r("panelStopFailedAt",{workspace:t}):r("panelStopFailedElsewhere"));return n.setAttribute("role","alert"),n}function Oi(e,t,n){const i=o("div","acts");En(i,e,t,n);const a=_n(e);return a?[i,a]:[i]}function on(e,t,...n){const i=o("section","card working");i.setAttribute("aria-label",r("panelWorking"));const a=o("div","wk");return a.append(...n),i.append(Nt(ut(),r("panelWorking"),{mark:_t(t),name:e}),a),i}const Dn=e=>e.banner.kind==="needs-answer"||e.agent.state==="needs-answer",qt=e=>e.run!==void 0?e.run:e.agent.state==="working"?e.agent:null;function bt(e,t,n){const i=`${n.agent??""}|${n.name}|${t}`;if(e instanceof HTMLElement&&e.dataset.answer===i)return e;const a=o("section","card callout tone warning");a.dataset.answer=i,a.setAttribute("aria-label",r("panelNeedsYou"));const s=o("div","wk");return s.append(rt(t,null)),a.append(Nt(B("msgDot",14),r("panelNeedsYou"),{mark:_t(n.agent),name:n.name}),s),a}function zi(e,t,n){const{status:i,designs:a,now:s}=t,{banner:l,agent:g,drawing:u}=i,w=g.name||r("bannerAgentFallback"),b=qt(i),k=Dn(i)?{text:l.kind==="needs-answer"?l.text:r("bannerNeedsAnswer",{agent:w}),agent:g.agent,name:w}:null;if(u&&b?.state==="working"){const E=b.name||r("bannerAgentFallback"),A=u.mode==="creating",z=u.comments?{label:r("panelTileComments"),value:r("panelTileOf",{n:String(u.comments.done),total:String(u.comments.total)})}:{label:r("panelTileArtboards"),value:r("panelTileOf",{n:String(u.position),total:String(u.total)})},v=u.comments?r("panelProgressCommentsLabel",{done:String(u.comments.done),total:String(u.comments.total)}):r("panelProgressLabel",{n:String(u.position),total:String(u.total)}),R=a.find(j=>j.slug===u.slug),G=R?.kind==="wireframe"||R?.kind==="prototype"?r(`panelNoun_${R.kind}`):r("panelNoun_design"),V=A?r("panelSayDrawing",{design:u.title,kind:G}):r("panelSayRevising",{design:u.title}),S=Et(b.since??s,s),I=`${i.ws}|${u.slug}|${u.mode}`,W=R?.updatedAt??0,_=e.firstElementChild,d=_?.nextElementSibling??null;if(_?.dataset.drawing===I){_.querySelector(".st .push").lastChild.textContent=E,_.querySelector(".say").textContent!==V&&_.querySelector(".say").replaceWith(rt(V,u.title)),rn(_.querySelector(".tiles"),z,S),an(_.querySelector(".bar"),u.artboards,v),nn(_.querySelector(".tl"),i.ws,u.slug,W,u.artboards),En(_.querySelector(".acts"),t,n,u.slug),_.querySelector(".stopfail")?.remove();const j=_n(t);j&&_.querySelector(".wk").append(j);const N=k?bt(d,k.text,k):null;N!==d&&d?.remove(),N&&N!==d&&e.append(N);return}e.replaceChildren();const y=on(E,b.agent,rt(V,u.title),rn(null,z,S),an(null,u.artboards,v),nn(null,i.ws,u.slug,W,u.artboards),...Oi(t,n,u.slug));y.dataset.drawing=I,e.append(y),k&&e.append(bt(null,k.text,k));return}if(k){e.replaceChildren(bt(e.firstElementChild,k.text,k));return}e.replaceChildren(),g.state==="working"&&e.append(on(w,g.agent,rt(l.text,null)))}const Ni=`<x-dc>
  <helmet>
    <link rel="stylesheet" href="tokens.css">
    <link rel="stylesheet" href="style.css">
    <link rel="stylesheet" href="tweaks.css">
  </helmet>
  <dc-import name="Studio" data-dc-id="studio-overview-entry" data-dc-key="studio-overview-entry" page="overview"></dc-import>
</x-dc>
<template data-dc-cover><img src="cover.svg" alt="Studio 设计工作台"></template>
`,qi=`<x-dc>
  <helmet>
    <link rel="stylesheet" href="tokens.css">
    <link rel="stylesheet" href="style.css">
    <link rel="stylesheet" href="tweaks.css">
  </helmet>
  <dc-import name="Studio" data-dc-id="studio-detail-entry" data-dc-key="studio-detail-entry" page="detail"></dc-import>
</x-dc>
`,Ii=`<x-dc>
  <helmet>
    <link rel="stylesheet" href="tokens.css">
    <link rel="stylesheet" href="style.css">
    <link rel="stylesheet" href="tweaks.css">
  </helmet>
  <dc-import name="Studio" data-dc-id="studio-projects-entry" data-dc-key="studio-projects-entry" page="projects"></dc-import>
</x-dc>
`,Pi=`<x-dc>
  <header class="topbar" data-dc-id="studio-header">
    <div class="breadcrumbs"><span>工作台</span><svg class="icon"><use href="#i-chevron"></use></svg><strong>{{crumb}}</strong></div>
    <div class="top-actions">
      <label class="search top-search"><svg class="icon"><use href="#i-search"></use></svg><input data-dc-id="global-search" aria-label="全局搜索项目" placeholder="全局搜索项目" value="{{query}}" onInput="{{search}}" onKeyDown="{{searchKey}}"></label>
      <button class="button icon-button theme-button" type="button" title="{{themeLabel}}" aria-label="{{themeLabel}}" onClick="{{toggleTheme}}" data-dc-id="toggle-theme"><svg class="icon"><use class="theme-moon" href="#i-moon"></use><use class="theme-sun" href="#i-sun"></use></svg></button>
    </div>
  </header>
</x-dc>
`,Bi=`<x-dc>
  <article class="project-card" data-dc-id="project-card-{{id}}">
    <a href="ProjectDetail.dc.html" class="card-cover {{tone}}" aria-label="{{projectName}}" onClick="{{visit}}" data-dc-id="project-cover-{{id}}">
      <span class="cover-orbit"></span><span class="cover-window"><span></span><i></i><i></i><i></i></span><span class="cover-label">{{initial}}</span>
    </a>
    <div class="project-info">
      <div class="project-title"><a href="ProjectDetail.dc.html" onClick="{{visit}}" data-dc-id="project-title-{{id}}">{{projectName}}</a><button class="icon-button star {{starClass}}" type="button" aria-label="{{starLabel}}" title="{{starLabel}}" aria-pressed="{{favorite}}" onClick="{{toggleStar}}" data-dc-id="project-star-{{id}}"><svg class="icon"><use href="#i-star"></use></svg></button><button class="icon-button edit-project" type="button" aria-label="编辑项目" title="编辑项目" onClick="{{edit}}" data-dc-id="project-edit-{{id}}"><svg class="icon"><use href="#i-edit"></use></svg></button></div>
      <p>{{description}}</p>
      <div class="project-progress"><span class="progress-track"><span style="{{bar}}"></span></span><span>{{progress}}%</span></div>
      <div class="project-meta"><span class="badge {{statusClass}}"><i></i>{{statusLabel}}</span><span class="project-owner"><svg class="avatar portrait {{avatar}}" aria-hidden="true"><use class="portrait-lin" href="#avatar-lin"></use><use class="portrait-zhou" href="#avatar-zhou"></use><use class="portrait-song" href="#avatar-song"></use><use class="portrait-chen" href="#avatar-chen"></use></svg>{{owner}}</span></div>
    </div>
  </article>
</x-dc>
`,Hi=`<x-dc>
  <aside class="sidebar" data-dc-id="studio-sidebar">
    <a class="brand" href="Overview.dc.html" data-dc-id="studio-brand"><span class="brand-icon"><svg class="icon"><use href="#i-logo"></use></svg></span><span>Studio<small>设计工作台</small></span></a>
    <nav class="navigation" aria-label="主导航">
      <p class="nav-caption">工作台</p>
      <a class="{{overviewClass}}" href="Overview.dc.html" data-dc-id="nav-overview"><svg class="icon"><use href="#i-overview"></use></svg>概览</a>
      <a class="{{projectsClass}}" href="Projects.dc.html" data-dc-id="nav-projects"><svg class="icon"><use href="#i-folder"></use></svg>项目管理</a>
    </nav>
    <div class="sidebar-bottom">
      <div class="studio-team"><span class="team-mark"><svg class="icon"><use href="#i-users"></use></svg></span><span><strong>品牌与产品设计</strong><small>设计团队</small></span></div>
      <div class="studio-user"><svg class="avatar" aria-hidden="true"><use href="#avatar-lin"></use></svg><span><strong>林知夏</strong><small>产品设计师</small></span></div>
    </div>
  </aside>
</x-dc>
`,Fi=`<x-dc>
  <div class="studio {{themeClass}}" data-dc-id="studio-shell" onKeyDown="{{escape}}">
    <div class="symbol-library" aria-hidden="true"><dc-import name="Symbols"></dc-import></div>
    <dc-import name="Sidebar" data-dc-key="studio-sidebar-instance" overview-class="{{overviewClass}}" projects-class="{{projectsClass}}"></dc-import>
    <div class="workspace">
      <dc-import name="Header" data-dc-key="studio-header-instance" crumb="{{crumb}}" query="{{globalQuery}}" search="{{searchGlobal}}" search-key="{{searchKey}}" toggle-theme="{{toggleTheme}}" theme-label="{{themeLabel}}"></dc-import>
      <sc-if value="{{hasGlobalQuery}}">
        <section class="search-results" aria-label="搜索结果">
          <sc-for list="{{globalMatches}}" as="result" key="{{result.id}}">
            <a href="ProjectDetail.dc.html" onClick="{{result.visit}}" data-dc-id="search-{{result.id}}"><svg class="icon"><use href="#i-folder"></use></svg>{{result.name}}<svg class="icon"><use href="#i-right"></use></svg></a>
          </sc-for>
          <sc-if value="{{noGlobalMatches}}"><p>没有找到匹配的项目。</p></sc-if>
        </section>
      </sc-if>
      <sc-if value="{{overview}}">
        <main class="main overview-page" data-dc-id="studio-overview">
          <section class="welcome hero">
            <div><p class="eyebrow"><span></span> 设计团队工作台</p><h1 data-dc-id="overview-title">早上好，林知夏</h1><p>在这里查看项目进展，跟进团队本周的工作。</p></div>
            <button type="button" class="button primary" data-dc-id="new-project" onClick="{{newProject}}"><svg class="icon"><use href="#i-plus"></use></svg>新建项目</button>
            <svg class="hero-drawing" viewBox="0 0 450 180" aria-hidden="true"><path d="M90-20c0 100 80 179 180 179S450 80 450-20M145-20c0 70 56 126 125 126S395 50 395-20M200-20c0 42 31 74 70 74s70-32 70-74M265-20v170M180 61h225"/><circle cx="339" cy="60" r="8"/><circle cx="213" cy="90" r="4"/></svg>
          </section>

          <section class="metric-grid" aria-label="项目统计">
            <sc-for list="{{metrics}}" as="metric" key="{{metric.id}}">
              <article class="metric surface" data-dc-id="metric-{{metric.id}}"><div class="metric-line"><span>{{metric.label}}</span><span class="metric-icon {{metric.tone}}"><svg class="icon metric-pictogram {{metric.tone}}" aria-hidden="true"><use class="metric-folder" href="#i-folder"></use><use class="metric-activity" href="#i-activity"></use><use class="metric-check" href="#i-check"></use><use class="metric-clock" href="#i-clock"></use></svg></span></div><div class="metric-value" data-dc-id="metric-value-{{metric.id}}">{{metric.value}}</div><p>{{metric.hint}}</p></article>
            </sc-for>
          </section>

          <section class="data-grid" aria-label="工作趋势与项目分布">
            <article class="surface trend">
              <div class="chart-head"><div><h2>任务完成趋势</h2><p>团队每周完成的任务数量</p></div><label class="select-wrap"><select data-dc-id="trend-range" aria-label="趋势时间范围" value="{{range}}" onChange="{{setRange}}"><option value="four">最近 4 周</option><option value="eight">最近 8 周</option></select><svg class="icon"><use href="#i-down"></use></svg></label></div>
              <div class="trend-chart"><div class="trend-axis" aria-hidden="true"><span>24</span><span>18</span><span>12</span><span>6</span><span>0</span></div><div class="trend-plot">
                <svg viewBox="0 0 640 130" preserveAspectRatio="none" role="img" aria-label="{{trendLabel}}">
                  <defs><linearGradient id="trend-fill" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="var(--brand)" stop-opacity=".22"/><stop offset="1" stop-color="var(--brand)" stop-opacity=".02"/></linearGradient></defs>
                  <path class="chart-grid" d="M0 5H640 M0 35H640 M0 65H640 M0 95H640 M0 125H640"/>
                  <path class="chart-fill" d="{{chartArea}}"/><path class="chart-line" d="{{chartLine}}"/>
                  <circle class="chart-dot" cx="630" cy="{{chartEnd}}" r="4"/>
                </svg><div class="chart-dates" data-dc-id="trend-dates"><sc-for list="{{trendDates}}" as="label" key="{{label}}"><span>{{label}}</span></sc-for></div>
              </div></div>
            </article>
            <article class="surface distribution"><div class="chart-head"><div><h2>项目状态分布</h2><p>跨项目工作进度</p></div></div><div class="distribution-body">
              <div class="donut" style="{{donut}}"><div><strong>{{projectCount}}</strong><small>个项目</small></div></div>
              <div class="legend"><sc-for list="{{statusSummary}}" as="item" key="{{item.id}}"><div><i class="{{item.id}}"></i><span>{{item.label}}</span><strong>{{item.count}}</strong></div></sc-for></div>
            </div></article>
          </section>

          <section class="surface recent" data-dc-id="recent-projects">
            <div class="recent-head"><div><h2>近期项目</h2><p>快速回到团队正在推进的工作</p></div><a class="button" href="Projects.dc.html" data-dc-id="projects-all">查看全部<svg class="icon"><use href="#i-right"></use></svg></a></div>
            <div class="recent-table"><div class="recent-columns"><span>项目名称</span><span>负责人</span><span>状态</span><span>进度</span><span></span></div>
              <sc-for list="{{recent}}" as="project" key="{{project.id}}">
                <a class="recent-row" href="ProjectDetail.dc.html" onClick="{{project.visit}}" data-dc-id="recent-{{project.id}}"><span class="recent-name"><span class="project-mark {{project.tone}}"><svg class="icon"><use href="#i-folder"></use></svg></span><strong>{{project.name}}</strong></span><span class="project-owner"><svg class="avatar portrait {{project.avatar}}" aria-hidden="true"><use class="portrait-lin" href="#avatar-lin"></use><use class="portrait-zhou" href="#avatar-zhou"></use><use class="portrait-song" href="#avatar-song"></use><use class="portrait-chen" href="#avatar-chen"></use></svg>{{project.owner}}</span><span><span class="badge {{project.statusClass}}"><i></i>{{project.statusLabel}}</span></span><span class="project-progress"><span class="progress-track"><span style="{{project.bar}}"></span></span>{{project.progress}}%</span><svg class="icon row-arrow"><use href="#i-chevron"></use></svg></a>
              </sc-for>
            </div>
          </section>
        </main>
      </sc-if>

      <sc-if value="{{projectsPage}}">
        <main class="main projects-page" data-dc-id="studio-projects">
          <div class="page-title"><div><h1 data-dc-id="projects-title">项目管理</h1><p>查看团队所有项目，管理进度与负责人。</p></div><button type="button" class="button primary" data-dc-id="new-project" onClick="{{newProject}}"><svg class="icon"><use href="#i-plus"></use></svg>新建项目</button></div>
          <section class="surface project-controls" aria-label="项目筛选">
            <label class="search"><svg class="icon"><use href="#i-search"></use></svg><input data-dc-id="project-search" aria-label="搜索项目" placeholder="搜索项目名称或负责人" value="{{query}}" onInput="{{searchProjects}}"></label>
            <label class="select-wrap"><select data-dc-id="project-filter" aria-label="按状态筛选项目" value="{{filter}}" onChange="{{setFilter}}"><option value="all">全部状态</option><option value="active">进行中</option><option value="planned">待启动</option><option value="done">已完成</option></select><svg class="icon"><use href="#i-down"></use></svg></label>
            <button type="button" class="button favorite-filter {{favoritesClass}}" data-dc-id="favorites-filter" aria-pressed="{{favoritesOnly}}" onClick="{{toggleFavorites}}"><svg class="icon"><use href="#i-star"></use></svg>仅收藏</button>
            <div class="layout-switch" aria-label="项目布局"><button type="button" class="icon-button" aria-label="网格视图" title="网格视图" aria-pressed="{{grid}}" onClick="{{gridView}}" data-dc-id="grid-view"><svg class="icon"><use href="#i-overview"></use></svg></button><button type="button" class="icon-button" aria-label="列表视图" title="列表视图" aria-pressed="{{list}}" onClick="{{listView}}" data-dc-id="list-view"><svg class="icon"><use href="#i-list"></use></svg></button></div>
          </section>
          <div class="results-caption"><strong data-dc-id="project-results">{{projectResults}}</strong></div>
          <section class="{{projectsLayout}}" data-dc-id="project-collection">
            <sc-for list="{{projectMatches}}" as="project" key="{{project.id}}">
              <dc-import name="ProjectCard" data-dc-id="project-{{project.id}}" data-dc-key="{{project.id}}" id="{{project.id}}" project-name="{{project.name}}" description="{{project.description}}" tone="{{project.tone}}" initial="{{project.initial}}" favorite="{{project.favorite}}" star-class="{{project.starClass}}" star-label="{{project.starLabel}}" toggle-star="{{project.toggleStar}}" edit="{{project.edit}}" visit="{{project.visit}}" progress="{{project.progress}}" bar="{{project.bar}}" status-class="{{project.statusClass}}" status-label="{{project.statusLabel}}" avatar="{{project.avatar}}" owner="{{project.owner}}"></dc-import>
            </sc-for>
          </section>
          <sc-if value="{{noProjectMatches}}"><section class="surface empty" data-dc-id="projects-empty"><span class="metric-icon"><svg class="icon"><use href="#i-search"></use></svg></span><h2>没有匹配的项目</h2><p>试试其他关键词，或清除筛选。</p><button type="button" class="button" onClick="{{resetFilters}}" data-dc-id="clear-filters">清除筛选</button></section></sc-if>
        </main>
      </sc-if>

      <sc-if value="{{detail}}">
        <main class="main detail-page" data-dc-id="studio-detail">
          <a class="back-link" href="Projects.dc.html" data-dc-id="back-to-projects"><svg class="icon"><use href="#i-left"></use></svg>返回项目</a>
          <section class="surface detail-hero">
            <div class="detail-heading"><span class="project-mark large {{current.tone}}"><svg class="icon"><use href="#i-folder"></use></svg></span><div><div class="detail-title"><h1 data-dc-id="detail-title">{{current.name}}</h1><span class="badge {{current.statusClass}}"><i></i>{{current.statusLabel}}</span></div><p>{{current.description}}</p></div></div>
            <div class="detail-progress"><div><strong>项目进度</strong><b data-dc-id="detail-progress">{{current.progress}}%</b></div><div class="progress-track"><span style="{{current.bar}}"></span></div><small data-dc-id="task-completion">{{completion}}</small></div>
          </section>
          <section class="board-section" aria-label="任务看板">
            <div class="board-heading"><div><h2>任务看板</h2><p>跟进设计任务和交付状态</p></div><button type="button" class="button primary" onClick="{{newTask}}" data-dc-id="new-task"><svg class="icon"><use href="#i-plus"></use></svg>新建任务</button></div>
            <div class="board">
              <sc-for list="{{lanes}}" as="lane" key="{{lane.id}}">
                <section class="lane" data-dc-id="lane-{{lane.id}}"><div class="lane-head"><i class="{{lane.id}}"></i><h3>{{lane.label}}</h3><span data-dc-id="lane-count-{{lane.id}}">{{lane.count}}</span></div>
                  <sc-for list="{{lane.tasks}}" as="task" key="{{task.id}}"><dc-import name="TaskCard" data-dc-key="{{task.id}}" id="{{task.id}}" category="{{task.category}}" title="{{task.title}}" priority-class="{{task.priorityClass}}" priority-label="{{task.priorityLabel}}" owner="{{task.owner}}" avatar="{{task.avatar}}" inspect="{{task.inspect}}"></dc-import></sc-for>
                  <sc-if value="{{lane.empty}}"><p class="lane-empty">暂无任务</p></sc-if>
                </section>
              </sc-for>
            </div>
          </section>
        </main>
      </sc-if>
    </div>

    <sc-if value="{{projectDialog}}">
      <div class="overlay"><section class="dialog surface" role="dialog" aria-modal="true" aria-labelledby="project-dialog-title" data-dc-id="project-dialog"><div class="dialog-head"><div><h2 id="project-dialog-title">{{projectDialogTitle}}</h2><p>填写项目资料，方便团队协作。</p></div><button class="icon-button" type="button" onClick="{{dismiss}}" aria-label="关闭" data-dc-id="project-dialog-close"><svg class="icon"><use href="#i-close"></use></svg></button></div>
        <form onKeyDown="{{projectFormKey}}">
          <label class="field">项目名称 <span aria-hidden="true">*</span><input data-dc-id="project-name" value="{{projectDraft.name}}" onInput="{{projectName}}" maxlength="48" placeholder="例如：移动端体验升级" aria-invalid="{{invalidProject}}"></label>
          <sc-if value="{{formError}}"><p class="form-error" data-dc-id="project-error" role="alert">{{formError}}</p></sc-if>
          <label class="field">项目说明<textarea data-dc-id="project-description" value="{{projectDraft.description}}" onInput="{{projectDescription}}" maxlength="120" placeholder="概括这个项目的目标"></textarea></label>
          <div class="field-grid"><label class="field">负责人<select data-dc-id="project-owner" value="{{projectDraft.owner}}" onChange="{{projectOwner}}"><option value="lin">林知夏</option><option value="zhou">周一凡</option><option value="song">宋雨晴</option><option value="chen">陈予安</option></select></label><label class="field">状态<select data-dc-id="project-status" value="{{projectDraft.status}}" onChange="{{projectStatus}}"><option value="planned">待启动</option><option value="active">进行中</option><option value="done">已完成</option></select></label></div>
          <footer class="dialog-actions"><button type="button" class="button" onClick="{{dismiss}}" data-dc-id="project-cancel">取消</button><button type="button" class="button primary" data-dc-id="save-project" onClick="{{saveProject}}">{{projectSaveText}}</button></footer>
        </form>
      </section></div>
    </sc-if>

    <sc-if value="{{taskDialog}}">
      <div class="overlay drawer-overlay"><section class="task-drawer surface" role="dialog" aria-modal="true" aria-labelledby="task-dialog-title" data-dc-id="task-drawer"><div class="dialog-head"><div><h2 id="task-dialog-title">{{taskDialogTitle}}</h2><p>{{current.name}}</p></div><button class="icon-button" type="button" onClick="{{dismiss}}" aria-label="关闭" data-dc-id="task-drawer-close"><svg class="icon"><use href="#i-close"></use></svg></button></div>
        <form onKeyDown="{{taskFormKey}}">
          <label class="field">任务名称 <span aria-hidden="true">*</span><input data-dc-id="task-name" value="{{taskDraft.title}}" onInput="{{taskName}}" maxlength="72" placeholder="输入任务名称" aria-invalid="{{invalidTask}}"></label>
          <sc-if value="{{formError}}"><p class="form-error" data-dc-id="task-error" role="alert">{{formError}}</p></sc-if>
          <label class="field">任务说明<textarea data-dc-id="task-description" value="{{taskDraft.description}}" onInput="{{taskDescription}}" maxlength="160" placeholder="记录交付内容或背景"></textarea></label>
          <label class="field">状态<select data-dc-id="task-status" value="{{taskDraft.status}}" onChange="{{taskStatus}}"><option value="todo">待处理</option><option value="doing">进行中</option><option value="done">已完成</option></select></label>
          <label class="field">优先级<select data-dc-id="task-priority" value="{{taskDraft.priority}}" onChange="{{taskPriority}}"><option value="high">高优先级</option><option value="medium">中优先级</option><option value="low">低优先级</option></select></label>
          <label class="field">负责人<select data-dc-id="task-owner" value="{{taskDraft.owner}}" onChange="{{taskOwner}}"><option value="lin">林知夏</option><option value="zhou">周一凡</option><option value="song">宋雨晴</option><option value="chen">陈予安</option></select></label>
          <footer class="dialog-actions"><button type="button" class="button" onClick="{{dismiss}}" data-dc-id="task-cancel">取消</button><button type="button" class="button primary" data-dc-id="save-task" onClick="{{saveTask}}">{{taskSaveText}}</button></footer>
        </form>
      </section></div>
    </sc-if>
  </div>
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{"page":{"default":"overview"},"$preview":{"width":1440,"height":960}}'>
const people = { lin: "林知夏", zhou: "周一凡", song: "宋雨晴", chen: "陈予安" };
const projectLabels = { active: "进行中", planned: "待启动", done: "已完成" };
const taskLabels = { todo: "待处理", doing: "进行中", done: "已完成" };
const priorities = { high: "高优先级", medium: "中优先级", low: "低优先级" };
const covers = ["iris", "mint", "peach", "blue", "rose", "slate"];
const initialProjects = [
  { id: "portal", name: "品牌门户改版", description: "统一品牌表达与信息架构，提升访客获取产品信息的效率。", owner: "lin", status: "active", tone: "iris", favorite: true },
  { id: "system", name: "移动端设计系统", description: "沉淀高频组件与交互模式，建立一致的移动端体验。", owner: "zhou", status: "active", tone: "mint", favorite: true },
  { id: "research", name: "用户研究资料库", description: "集中整理访谈、调研结论和关键洞察，便于团队检索。", owner: "song", status: "planned", tone: "peach", favorite: false },
  { id: "launch", name: "春季发布活动视觉", description: "为发布活动制定视觉语言，交付线上宣传物料。", owner: "chen", status: "done", tone: "blue", favorite: false },
  { id: "console", name: "客户后台体验优化", description: "梳理关键操作路径，降低管理员配置任务的耗时。", owner: "lin", status: "active", tone: "rose", favorite: false },
  { id: "content", name: "内容组件升级", description: "升级编辑和预览组件，适配多种内容发布场景。", owner: "zhou", status: "done", tone: "slate", favorite: false }
];
const initialTasks = [
  ["research", "portal", "梳理现有页面与用户路径", "done", "high", "lin", "研究"],
  ["structure", "portal", "确认新版信息架构", "done", "medium", "zhou", "体验"],
  ["proposal", "portal", "绘制首页关键视觉", "doing", "high", "lin", "视觉"],
  ["component", "portal", "补齐品牌基础组件", "doing", "medium", "song", "组件"],
  ["review", "portal", "准备跨团队评审材料", "todo", "medium", "chen", "协作"],
  ["mobile", "portal", "验证移动端适配", "todo", "high", "zhou", "体验"],
  ["delivery", "portal", "整理上线交付清单", "todo", "low", "song", "交付"],
  ["audit", "system", "盘点移动端基础组件", "done", "high", "zhou", "组件"],
  ["tokens", "system", "更新移动端设计变量", "doing", "medium", "lin", "组件"],
  ["docs", "system", "编写组件使用说明", "todo", "low", "zhou", "交付"],
  ["guide", "research", "制定访谈归档规范", "todo", "medium", "song", "研究"],
  ["poster", "launch", "交付活动主视觉", "done", "high", "chen", "视觉"],
  ["flow", "console", "梳理配置台操作流程", "doing", "high", "lin", "体验"],
  ["test", "console", "验证关键路径", "todo", "medium", "song", "研究"],
  ["blocks", "content", "交付新版内容组件", "done", "medium", "zhou", "组件"]
].map(([id, project, title, status, priority, owner, category]) => ({ id, project, title, status, priority, owner, category, description: project === "portal" && id === "proposal" ? "基于新版信息架构绘制首页视觉方案，提交两套构图供团队评审。" : "" }));
const newProjectDraft = { id: "", name: "", description: "", owner: "lin", status: "planned" };
const newTaskDraft = { id: "", title: "", description: "", owner: "lin", status: "todo", priority: "medium" };
const isId = value => typeof value === "string" && /^[a-z0-9-]{1,48}$/.test(value);
const isText = (value, length) => typeof value === "string" && value.length <= length;
const limit = 65536;

function readSession(raw) {
  if (typeof raw !== "string" || new TextEncoder().encode(raw).byteLength > limit) return null;
  try {
    const data = JSON.parse(raw);
    if (!data || data.version !== 1 || !["", "light", "dark"].includes(data.theme)
      || !Array.isArray(data.projects) || !Array.isArray(data.tasks) || !data.projects.length
      || data.projects.length > 48 || data.tasks.length > 180) return null;
    const ids = new Set(data.projects.map(project => project?.id));
    const taskIds = new Set(data.tasks.map(task => task?.id));
    if (!ids.has(data.current) || ids.size !== data.projects.length || taskIds.size !== data.tasks.length
      || !data.projects.every(project => project && isId(project.id) && isText(project.name, 48)
        && project.name.trim() && isText(project.description, 120) && Object.hasOwn(people, project.owner)
        && Object.hasOwn(projectLabels, project.status) && covers.includes(project.tone) && typeof project.favorite === "boolean")
      || !data.tasks.every(task => task && isId(task.id) && ids.has(task.project) && isText(task.title, 72)
        && task.title.trim() && isText(task.description, 160) && isText(task.category, 16) && Object.hasOwn(people, task.owner)
        && Object.hasOwn(taskLabels, task.status) && Object.hasOwn(priorities, task.priority))) return null;
    const projects = data.projects.map(({ id, name, description, owner, status, tone, favorite }) =>
      ({ id, name, description, owner, status, tone, favorite }));
    const tasks = data.tasks.map(({ id, project, title, description, owner, status, priority, category }) =>
      ({ id, project, title, description, owner, status, priority, category }));
    return { version: 1, projects, tasks, current: data.current, theme: data.theme };
  } catch {
    return null;
  }
}

function progressFor(project, tasks) {
  const own = tasks.filter(task => task.project === project.id);
  return own.length ? Math.round(100 * own.filter(task => task.status === "done").length / own.length)
    : project.status === "done" ? 100 : 0;
}

function nextId(prefix, rows) {
  let number = 1;
  while (rows.some(row => row.id === prefix + number)) number++;
  return prefix + number;
}

function trendFor(range, done) {
  const eight = range === "eight";
  const dates = eight ? ["04.21", "04.28", "05.05", "05.12", "05.19", "05.26", "06.02", "06.09"]
    : ["05.19", "05.26", "06.02", "06.09"];
  const latest = Math.min(24, Math.max(0, 12 + done));
  const values = eight ? [5, 8, 7, 11, 9, 15, 13, latest] : [9, 15, 13, latest];
  const points = values.map((value, index) => [10 + index * 620 / (values.length - 1), 125 - value * 5]);
  let line = "M" + points[0].join(" ");
  for (let index = 1; index < points.length; index++) {
    const [x, y] = points[index];
    const [previousX, previousY] = points[index - 1];
    const middle = (x + previousX) / 2;
    line += " C" + middle + " " + previousY + " " + middle + " " + y + " " + x + " " + y;
  }
  return { trendDates: dates, chartLine: line, chartArea: line + " L630 125 H10 Z", chartEnd: points.at(-1)[1],
    trendLabel: "任务完成数量趋势，最新一周 " + latest + " 项" };
}

class Component extends DCLogic {
  state = {
    data: { version: 1, projects: initialProjects, tasks: initialTasks, current: "portal", theme: "" },
    query: "", globalQuery: "", filter: "all", favoritesOnly: false, layout: "grid", range: "four",
    dialog: "", projectDraft: newProjectDraft, taskDraft: newTaskDraft, formError: ""
  };
  data = this.state.data;

  receiveSession = event => {
    const next = readSession(event.detail);
    if (next) {
      this.data = next;
      this.setState({ data: next });
    }
  };

  componentDidMount() {
    window.addEventListener("ordesign:session", this.receiveSession);
    window.dispatchEvent(new Event("ordesign:session-read"));
  }

  componentWillUnmount() {
    window.removeEventListener("ordesign:session", this.receiveSession);
  }

  commit(changes) {
    const data = { ...this.data, ...changes };
    const detail = JSON.stringify(data);
    if (new TextEncoder().encode(detail).byteLength > limit) {
      this.setState({ formError: "示例数据已达到容量上限。" });
      return false;
    }
    this.data = data;
    this.setState({ data });
    window.dispatchEvent(new CustomEvent("ordesign:session-write", { detail }));
    return true;
  }

  openProject(project) {
    this.setState({ dialog: "project", projectDraft: { ...project }, formError: "" });
  }

  openTask(task) {
    this.setState({ dialog: "task", taskDraft: { ...task }, formError: "" });
  }

  dismiss = () => this.setState({ dialog: "", formError: "" });
  updateField = (draft, field) => event =>
    this.setState({ [draft]: { ...this.state[draft], [field]: event.target.value }, formError: "" });

  saveProject = event => {
    event.preventDefault();
    const draft = this.state.projectDraft;
    const name = draft.name.trim();
    const { projects } = this.data;
    if (!name) return this.setState({ formError: "请输入项目名称。" });
    if (projects.some(project => project.id !== draft.id && project.name === name))
      return this.setState({ formError: "已存在同名项目。" });
    if (!draft.id && projects.length >= 48) return this.setState({ formError: "最多可创建 48 个项目。" });
    const project = { ...draft, name, description: draft.description.trim(),
      id: draft.id || nextId("project-", projects), favorite: draft.favorite ?? false,
      tone: draft.tone || covers[projects.length % covers.length] };
    if (this.commit({ projects: draft.id ? projects.map(item => item.id === draft.id ? project : item) : [project, ...projects] })) this.dismiss();
  };

  saveTask = event => {
    event.preventDefault();
    const draft = this.state.taskDraft;
    const title = draft.title.trim();
    const { tasks, current } = this.data;
    if (!title) return this.setState({ formError: "请输入任务名称。" });
    if (!draft.id && tasks.length >= 180) return this.setState({ formError: "最多可创建 180 条任务。" });
    const task = { ...draft, title, description: draft.description.trim(), project: current,
      id: draft.id || nextId("task-", tasks), category: draft.category || "设计" };
    if (this.commit({ tasks: draft.id ? tasks.map(item => item.id === draft.id ? task : item) : [...tasks, task] })) this.dismiss();
  };

  projectView(project, tasks) {
    const progress = progressFor(project, tasks);
    return { ...project, progress, bar: "width:" + progress + "%", initial: project.name.slice(0, 1),
      statusLabel: projectLabels[project.status], statusClass: project.status, owner: people[project.owner],
      avatar: project.owner, starClass: project.favorite ? "is-starred" : "",
      starLabel: project.favorite ? "取消收藏" : "收藏项目",
      visit: () => this.commit({ current: project.id }), edit: () => this.openProject(project),
      toggleStar: () => this.commit({ projects: this.data.projects.map(item => item.id === project.id ? { ...item, favorite: !item.favorite } : item) })
    };
  }

  renderVals() {
    const { data, query, globalQuery, filter, favoritesOnly, layout, range, dialog, projectDraft, taskDraft, formError } = this.state;
    const overview = this.props.page === "overview";
    const detail = this.props.page === "detail";
    const { projects, tasks } = data;
    const projectViews = projects.map(project => this.projectView(project, tasks));
    const current = projectViews.find(project => project.id === data.current) ?? projectViews[0];
    const projectTasks = tasks.filter(task => task.project === current.id);
    const done = tasks.filter(task => task.status === "done").length;
    const completed = projectTasks.filter(task => task.status === "done").length;
    const search = (project, text) => (project.name + " " + project.owner).toLowerCase().includes(text.trim().toLowerCase());
    const projectMatches = projectViews.filter(project => search(project, query) && (filter === "all" || filter === project.status)
      && (!favoritesOnly || project.favorite));
    const globalMatches = globalQuery.trim() ? projectViews.filter(project => search(project, globalQuery)).slice(0, 6) : [];
    const statusSummary = Object.entries(projectLabels).map(([id, label]) =>
      ({ id, label, count: projects.filter(project => project.status === id).length }));
    const active = statusSummary[0].count;
    const planned = statusSummary[1].count;
    const first = active / projects.length * 100;
    const second = (active + planned) / projects.length * 100;
    const donut = "background:conic-gradient(var(--brand) 0 " + first + "%,#b7b8fc " + first + "% " + second
      + "%,#44b69d " + second + "% 100%)";
    const lanes = Object.entries(taskLabels).map(([id, label]) => {
      const items = projectTasks.filter(task => task.status === id).map(task => ({
        ...task, priorityClass: task.priority, priorityLabel: priorities[task.priority], owner: people[task.owner],
        avatar: task.owner, inspect: () => this.openTask(task)
      }));
      return { id, label, count: items.length, empty: items.length === 0, tasks: items };
    });
    return {
      overview, detail, projectsPage: !overview && !detail,
      overviewClass: overview ? "nav-link current" : "nav-link",
      projectsClass: overview ? "nav-link" : "nav-link current",
      crumb: overview ? "概览" : detail ? "项目详情" : "项目管理",
      themeClass: data.theme ? "theme-" + data.theme : "",
      themeLabel: data.theme === "dark" ? "切换到浅色" : "切换到深色",
      toggleTheme: event => this.commit({ theme: getComputedStyle(event.currentTarget).colorScheme === "dark" ? "light" : "dark" }),
      globalQuery, hasGlobalQuery: Boolean(globalQuery.trim()), globalMatches, noGlobalMatches: !globalMatches.length,
      searchGlobal: event => this.setState({ globalQuery: event.target.value }),
      searchKey: event => { if (event.key === "Escape") this.setState({ globalQuery: "" }); },
      escape: event => { if (event.key === "Escape" && dialog) this.dismiss(); },
      projectCount: projects.length, statusSummary, donut,
      metrics: [
        { id: "projects", label: "项目总数", value: projects.length, tone: "iris", icon: "#i-folder", hint: "团队全部项目" },
        { id: "active", label: "进行中项目", value: active, tone: "blue", icon: "#i-activity", hint: planned + " 个项目待启动" },
        { id: "completed", label: "已完成任务", value: done, tone: "mint", icon: "#i-check", hint: "占全部任务 " + (tasks.length ? Math.round(100 * done / tasks.length) : 0) + "%" },
        { id: "pending", label: "待处理任务", value: tasks.filter(task => task.status === "todo").length, tone: "peach", icon: "#i-clock", hint: "尚未开始的工作" }
      ],
      ...trendFor(range, done), range, setRange: event => this.setState({ range: event.target.value }),
      recent: projectViews.slice(0, 3), projectMatches, noProjectMatches: !projectMatches.length,
      query, filter, favoritesOnly, favoritesClass: favoritesOnly ? "selected" : "",
      projectResults: projectMatches.length + " 个项目",
      searchProjects: event => this.setState({ query: event.target.value }),
      setFilter: event => this.setState({ filter: event.target.value }),
      toggleFavorites: () => this.setState({ favoritesOnly: !favoritesOnly }),
      resetFilters: () => this.setState({ query: "", filter: "all", favoritesOnly: false }),
      projectsLayout: layout === "grid" ? "project-grid" : "project-grid project-list",
      grid: layout === "grid", list: layout === "list",
      gridView: () => this.setState({ layout: "grid" }), listView: () => this.setState({ layout: "list" }),
      current, lanes, completion: completed + " / " + projectTasks.length + " 项任务完成",
      newProject: () => this.openProject(newProjectDraft), newTask: () => this.openTask(newTaskDraft),
      projectDialog: dialog === "project", taskDialog: dialog === "task",
      projectDialogTitle: projectDraft.id ? "编辑项目" : "新建项目", projectSaveText: projectDraft.id ? "保存修改" : "创建项目",
      taskDialogTitle: taskDraft.id ? "任务详情" : "新建任务", taskSaveText: taskDraft.id ? "保存修改" : "创建任务",
      projectDraft, taskDraft, formError, invalidProject: dialog === "project" && Boolean(formError),
      invalidTask: dialog === "task" && Boolean(formError), dismiss: this.dismiss, saveProject: this.saveProject, saveTask: this.saveTask,
      projectFormKey: event => { if (event.key === "Enter" && !event.nativeEvent?.isComposing && event.target.tagName === "INPUT") this.saveProject(event); },
      taskFormKey: event => { if (event.key === "Enter" && !event.nativeEvent?.isComposing && event.target.tagName === "INPUT") this.saveTask(event); },
      projectName: this.updateField("projectDraft", "name"), projectDescription: this.updateField("projectDraft", "description"),
      projectOwner: this.updateField("projectDraft", "owner"), projectStatus: this.updateField("projectDraft", "status"),
      taskName: this.updateField("taskDraft", "title"), taskDescription: this.updateField("taskDraft", "description"),
      taskStatus: this.updateField("taskDraft", "status"), taskPriority: this.updateField("taskDraft", "priority"),
      taskOwner: this.updateField("taskDraft", "owner")
    };
  }
}
<\/script>
`,Wi=`<x-dc>
  <svg class="symbols" aria-hidden="true" width="0" height="0">
    <symbol id="i-logo" viewBox="0 0 24 24"><path d="m12 3 9 5-9 5-9-5zM3 12l9 5 9-5M3 16l9 5 9-5"/></symbol>
    <symbol id="i-overview" viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></symbol>
    <symbol id="i-folder" viewBox="0 0 24 24"><path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></symbol>
    <symbol id="i-check" viewBox="0 0 24 24"><path d="m20 6-11 11-5-5"/></symbol>
    <symbol id="i-clock" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></symbol>
    <symbol id="i-activity" viewBox="0 0 24 24"><path d="M3 12h4l3-7 4 14 3-7h4"/></symbol>
    <symbol id="i-search" viewBox="0 0 24 24"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4 4"/></symbol>
    <symbol id="i-moon" viewBox="0 0 24 24"><path d="M19 15A8 8 0 0 1 9 5a8.2 8.2 0 1 0 10 10Z"/></symbol>
    <symbol id="i-sun" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></symbol>
    <symbol id="i-plus" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></symbol>
    <symbol id="i-right" viewBox="0 0 24 24"><path d="M4 12h15m-6-6 6 6-6 6"/></symbol>
    <symbol id="i-left" viewBox="0 0 24 24"><path d="M20 12H5m6-6-6 6 6 6"/></symbol>
    <symbol id="i-chevron" viewBox="0 0 24 24"><path d="m9 6 6 6-6 6"/></symbol>
    <symbol id="i-down" viewBox="0 0 24 24"><path d="m6 9 6 6 6-6"/></symbol>
    <symbol id="i-star" viewBox="0 0 24 24"><path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.9z"/></symbol>
    <symbol id="i-edit" viewBox="0 0 24 24"><path d="m15 5 4 4M5 19l4-.8L20 7.2 16.8 4 5.8 15z"/></symbol>
    <symbol id="i-list" viewBox="0 0 24 24"><path d="M9 6h12M9 12h12M9 18h12M4 6h.01M4 12h.01M4 18h.01"/></symbol>
    <symbol id="i-close" viewBox="0 0 24 24"><path d="m6 6 12 12M18 6 6 18"/></symbol>
    <symbol id="i-calendar" viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/></symbol>
    <symbol id="i-circle" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8"/></symbol>
    <symbol id="i-users" viewBox="0 0 24 24"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2m20 0v-2a4 4 0 0 0-3-4m-3-12a4 4 0 0 1 0 8"/><circle cx="9" cy="7" r="4"/></symbol>
    <symbol id="avatar-lin" viewBox="0 0 38 38"><rect width="38" height="38" fill="#e7e4fd"/><path d="M3 39c1-8 8-14 16-14s15 6 16 14" fill="#6760bf"/><ellipse cx="19" cy="15" rx="9" ry="11" fill="#edba9f"/><path d="M15 24v4q4 4 8 0v-4" fill="#edba9f"/><path d="M10 17C8 9 13 4 18 4c7-1 12 4 11 13l-4-8c-3 4-9 5-15 8Z" fill="#2d2539"/><path d="M15 16h1m6 0h1m-5 4q1 1 3 0" fill="none" stroke="#2d2539" stroke-width=".9" stroke-linecap="round"/></symbol>
    <symbol id="avatar-zhou" viewBox="0 0 38 38"><rect width="38" height="38" fill="#dcefee"/><path d="M3 39c1-8 8-14 16-14s15 6 16 14" fill="#257b73"/><ellipse cx="19" cy="15" rx="9" ry="11" fill="#d7a182"/><path d="M15 24v4q4 4 8 0v-4" fill="#d7a182"/><path d="M9 16C8 6 15 3 21 4c7 1 9 5 8 12-5-1-9-4-10-6-1 2-5 5-10 6Z" fill="#30313e"/><path d="M15 16h1m6 0h1m-5 4q1 1 3 0" fill="none" stroke="#30313e" stroke-width=".9" stroke-linecap="round"/></symbol>
    <symbol id="avatar-song" viewBox="0 0 38 38"><rect width="38" height="38" fill="#feeadf"/><path d="M3 39c1-8 8-14 16-14s15 6 16 14" fill="#a95358"/><ellipse cx="19" cy="15" rx="9" ry="11" fill="#f4c2a2"/><path d="M15 24v4q4 4 8 0v-4" fill="#f4c2a2"/><path d="M10 11c2-6 10-10 16-4 4 4 4 12 3 18l-5-8-1-7c-2 4-7 6-13 5Z" fill="#6b4338"/><path d="M15 16h1m6 0h1m-5 4q1 1 3 0" fill="none" stroke="#6b4338" stroke-width=".9" stroke-linecap="round"/></symbol>
    <symbol id="avatar-chen" viewBox="0 0 38 38"><rect width="38" height="38" fill="#e3edff"/><path d="M3 39c1-8 8-14 16-14s15 6 16 14" fill="#526cbb"/><ellipse cx="19" cy="15" rx="9" ry="11" fill="#c78d70"/><path d="M15 24v4q4 4 8 0v-4" fill="#c78d70"/><path d="M9 15C7 8 12 4 19 4c6 0 11 5 10 11-5 0-7-3-9-5-2 3-5 4-11 5Z" fill="#262838"/><path d="M15 16h1m6 0h1m-5 4q1 1 3 0" fill="none" stroke="#262838" stroke-width=".9" stroke-linecap="round"/></symbol>
  </svg>
</x-dc>
`,$i=`<x-dc>
  <button class="task-card" type="button" onClick="{{inspect}}" data-dc-id="task-card-{{id}}">
    <span class="task-kind">{{category}}</span>
    <strong class="task-title">{{title}}</strong>
    <span class="task-meta"><span class="priority {{priorityClass}}"><i></i>{{priorityLabel}}</span><span class="task-owner"><svg class="avatar portrait {{avatar}}" aria-hidden="true"><use class="portrait-lin" href="#avatar-lin"></use><use class="portrait-zhou" href="#avatar-zhou"></use><use class="portrait-song" href="#avatar-song"></use><use class="portrait-chen" href="#avatar-chen"></use></svg>{{owner}}</span></span>
  </button>
</x-dc>
`,Ri=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 480" fill="none">
  <defs>
    <linearGradient id="area" x2="0" y2="1">
      <stop stop-color="#6366f1" stop-opacity=".28"/>
      <stop offset="1" stop-color="#6366f1" stop-opacity="0"/>
    </linearGradient>
    <g id="tile">
      <rect width="121" height="59" rx="8" fill="white" stroke="#e8eaf2"/>
      <path d="M12 15h34" stroke="#cccfdc" stroke-width="5" stroke-linecap="round"/>
      <path d="M64 44l12-7 9 3 9-9 7 3 10-11" stroke="#6366f1" stroke-width="2" stroke-linejoin="round"/>
    </g>
  </defs>
  <path fill="#f7f8fc" d="M0 0h720v480H0z"/>
  <path fill="white" d="M0 0h114v480H0zM114 0h606v42H114z"/>
  <path d="M114 0v480m0-438h606" stroke="#e8eaf2"/>
  <rect x="14" y="13" width="19" height="19" rx="6" fill="#6366f1"/>
  <path d="m18 24 7-7m-4 11 8-8" stroke="white" stroke-width="3" stroke-linecap="round"/>
  <rect x="9" y="60" width="96" height="24" rx="6" fill="#eeedff"/>
  <g fill="#202238" font-family="system-ui,sans-serif">
    <text x="39" y="28" font-weight="700" font-size="17">Studio</text>
    <text x="22" y="76" font-size="11" fill="#5457de">概览</text>
    <text x="22" y="105" font-size="11">项目管理</text>
    <text x="137" y="26" font-size="11" fill="#747989">工作台　 /　 概览</text>
    <text x="136" y="81" font-size="23" font-weight="700">设计工作台</text>
    <rect x="615" y="59" width="80" height="25" rx="6" fill="#6366f1"/>
    <text x="626" y="76" fill="white" font-size="11">＋ 新建项目</text>
    <use href="#tile" x="136" y="101"/><use href="#tile" x="282" y="101"/>
    <use href="#tile" x="428" y="101"/><use href="#tile" x="574" y="101"/>
    <g font-size="21" font-weight="700">
      <text x="146" y="146">08</text><text x="292" y="146">36</text>
      <text x="438" y="146">12</text><text x="584" y="146">72%</text>
    </g>
    <g fill="white" stroke="#e8eaf2">
      <rect x="136" y="178" width="344" height="162" rx="9"/>
      <rect x="496" y="178" width="199" height="162" rx="9"/>
      <rect x="136" y="357" width="559" height="147" rx="9"/>
    </g>
    <g font-size="13" font-weight="600">
      <text x="153" y="203">项目趋势</text><text x="513" y="203">任务分布</text>
      <text x="153" y="383">最近项目</text>
    </g>
    <path d="M159 226h298m-298 27h298m-298 27h298m-298 27h298" stroke="#eaecf4"/>
    <path d="M159 291Q183 274 201 277T246 258 297 251 350 239 401 240 457 216V319H159Z" fill="url(#area)"/>
    <path d="M159 291Q183 274 201 277T246 258 297 251 350 239 401 240 457 216" stroke="#6366f1" stroke-width="4" stroke-linecap="round"/>
    <g stroke-width="13" transform="rotate(-90 596 268)">
      <circle cx="596" cy="268" r="43" stroke="#e5e8ff"/>
      <circle cx="596" cy="268" r="43" stroke="#6366f1" stroke-dasharray="151 270"/>
      <circle cx="596" cy="268" r="43" stroke="#34bfa1" stroke-dasharray="65 270" stroke-dashoffset="-157"/>
    </g>
    <text x="596" y="275" text-anchor="middle" font-size="20" font-weight="700">50</text>
    <path d="M151 397h527m-527 39h527" stroke="#eef0f5"/>
    <rect x="153" y="407" width="18" height="18" rx="5" fill="#6366f1"/>
    <rect x="153" y="447" width="18" height="18" rx="5" fill="#f4a657"/>
    <text x="183" y="421" font-size="12">OrDesign</text><text x="183" y="461" font-size="12">品牌官网</text>
    <path d="M402 416h95m-95 40h95" stroke="#eef0f5" stroke-width="6" stroke-linecap="round"/>
    <path d="M402 416h71m-71 40h52" stroke="#7476fa" stroke-width="6" stroke-linecap="round"/>
  </g>
</svg>
`,Ui=`{
  "version": 1,
  "title": "Studio · 设计工作台",
  "kind": "prototype",
  "description": "从工作进度概览进入项目库和任务看板。",
  "artboards": [
    {
      "id": "overview",
      "title": "概览",
      "file": "Overview.dc.html",
      "width": 1440,
      "height": 960,
      "x": 0,
      "y": 0
    },
    {
      "id": "projects",
      "title": "项目管理",
      "file": "Projects.dc.html",
      "width": 1440,
      "height": 960,
      "x": 1520,
      "y": 0
    },
    {
      "id": "detail",
      "title": "项目详情",
      "file": "ProjectDetail.dc.html",
      "width": 1440,
      "height": 960,
      "x": 3040,
      "y": 0
    }
  ],
  "tweaks": [
    {
      "id": "brand",
      "label": "品牌色",
      "var": "--brand",
      "type": "color",
      "default": "#6366F1"
    },
    {
      "id": "radius",
      "label": "卡片圆角",
      "var": "--radius",
      "type": "range",
      "min": 6,
      "max": 24,
      "step": 1,
      "unit": "px",
      "default": 12
    },
    {
      "id": "space",
      "label": "内容间距",
      "var": "--space",
      "type": "range",
      "min": 14,
      "max": 34,
      "step": 1,
      "unit": "px",
      "default": 20
    },
    {
      "id": "sidebar",
      "label": "侧栏宽度",
      "var": "--sidebar",
      "type": "range",
      "min": 184,
      "max": 280,
      "step": 2,
      "unit": "px",
      "default": 206
    },
    {
      "id": "theme",
      "label": "默认主题",
      "var": "--theme",
      "type": "select",
      "default": "light",
      "options": [
        {
          "label": "浅色",
          "value": "light"
        },
        {
          "label": "深色",
          "value": "dark"
        }
      ]
    },
    {
      "id": "density",
      "label": "行高密度",
      "var": "--row",
      "type": "select",
      "default": "43px",
      "options": [
        {
          "label": "紧凑",
          "value": "36px"
        },
        {
          "label": "舒适",
          "value": "43px"
        },
        {
          "label": "宽松",
          "value": "50px"
        }
      ]
    }
  ]
}
`,Ki=`[
  {
    "op": "assertText",
    "id": "overview-title",
    "text": "早上好，林知夏"
  },
  {
    "op": "select",
    "id": "trend-range",
    "value": "eight"
  },
  {
    "op": "assertValue",
    "id": "trend-range",
    "value": "eight"
  },
  {
    "op": "click",
    "id": "new-project"
  },
  {
    "op": "click",
    "id": "save-project"
  },
  {
    "op": "assertText",
    "id": "project-error",
    "text": "请输入项目名称。"
  },
  {
    "op": "input",
    "id": "project-name",
    "value": "示例需求评审"
  },
  {
    "op": "click",
    "id": "save-project"
  },
  {
    "op": "assertText",
    "id": "metric-value-projects",
    "text": "7"
  },
  {
    "op": "click",
    "id": "projects-all"
  },
  {
    "op": "assertBoard",
    "board": "projects"
  },
  {
    "op": "click",
    "id": "list-view"
  },
  {
    "op": "input",
    "id": "project-search",
    "value": "品牌门户"
  },
  {
    "op": "assertText",
    "id": "project-results",
    "text": "1 个项目"
  },
  {
    "op": "click",
    "id": "project-title-portal"
  },
  {
    "op": "assertBoard",
    "board": "detail"
  },
  {
    "op": "assertText",
    "id": "detail-title",
    "text": "品牌门户改版"
  },
  {
    "op": "click",
    "id": "task-card-proposal"
  },
  {
    "op": "assertVisible",
    "id": "task-drawer"
  },
  {
    "op": "select",
    "id": "task-status",
    "value": "done"
  },
  {
    "op": "click",
    "id": "save-task"
  },
  {
    "op": "assertText",
    "id": "lane-count-done",
    "text": "3"
  },
  {
    "op": "assertText",
    "id": "detail-progress",
    "text": "43%"
  }
]
`,Gi=`*, *::before, *::after { box-sizing: border-box; }
body { margin: 0; }
button, input, select, textarea { font: inherit; color: inherit; }
a { color: inherit; text-decoration: none; }
button, select { cursor: pointer; }
h1, h2, h3, p { margin: 0; }
:focus-visible { outline: 2px solid var(--brand); outline-offset: 2px; }
.studio { display: grid; grid-template-columns: var(--sidebar) minmax(0, 1fr); min-height: 100vh; color: var(--ink); background: var(--canvas); font: 14px/1.45 "Segoe UI", "Microsoft YaHei", system-ui, sans-serif; }
.icon { flex: none; display: block; width: 18px; height: 18px; fill: none; stroke: currentColor; stroke-width: 1.7; stroke-linecap: round; stroke-linejoin: round; }
.symbol-library, .symbols { position: absolute; width: 0; height: 0; overflow: hidden; pointer-events: none; }
.portrait use, .metric-pictogram use, .theme-button .theme-sun { display: none; }
.portrait.lin .portrait-lin, .portrait.zhou .portrait-zhou, .portrait.song .portrait-song, .portrait.chen .portrait-chen,
.metric-pictogram.iris .metric-folder, .metric-pictogram.blue .metric-activity, .metric-pictogram.mint .metric-check, .metric-pictogram.peach .metric-clock { display: block; }
.studio.theme-dark .theme-button .theme-moon { display: none; }
.studio.theme-dark .theme-button .theme-sun { display: block; }
.avatar { flex: none; display: block; width: 26px; height: 26px; border-radius: 50%; overflow: hidden; }
.surface { background: var(--paper); border: 1px solid var(--edge); border-radius: var(--radius); box-shadow: var(--shadow); }

.sidebar { display: flex; flex-direction: column; position: sticky; top: 0; height: 100vh; padding: 24px 15px 18px; background: var(--paper); border-right: 1px solid var(--edge); }
.brand { display: flex; align-items: center; gap: 11px; margin: 0 9px 43px; width: fit-content; font-size: 21px; font-weight: 760; line-height: 1.04; letter-spacing: -.45px; }
.brand-icon { display: grid; place-items: center; width: 36px; height: 36px; border-radius: 10px; background: var(--brand); color: white; box-shadow: 0 4px 9px color-mix(in srgb, var(--brand) 31%, transparent); }
.brand-icon .icon { width: 21px; height: 21px; }
.brand small, .sidebar-bottom small { display: block; margin-top: 5px; font-size: 11px; font-weight: 500; line-height: 1.2; color: var(--muted); letter-spacing: 0; }
.nav-caption { padding: 0 10px; margin-bottom: 9px; color: var(--subtle); font-size: 11px; font-weight: 650; letter-spacing: .08em; }
.navigation { display: flex; flex-direction: column; gap: 4px; }
.nav-link { display: flex; align-items: center; gap: 11px; min-height: 41px; padding: 0 10px; border-radius: 8px; font-weight: 550; color: var(--muted); }
.nav-link:hover { background: var(--raised); color: var(--ink); }
.nav-link.current { color: var(--brand-ink); background: var(--brand-soft); font-weight: 690; }
.sidebar-bottom { margin-top: auto; display: grid; gap: 17px; }
.studio-team, .studio-user { display: flex; align-items: center; gap: 9px; padding: 8px; font-size: 12px; }
.studio-team { border: 1px solid var(--edge); border-radius: 10px; background: var(--canvas); }
.team-mark { display: grid; place-items: center; width: 31px; height: 31px; border-radius: 7px; background: var(--brand-soft); color: var(--brand-ink); }
.team-mark .icon { width: 16px; height: 16px; }
.studio-user { border-top: 1px solid var(--edge); padding-top: 14px; }
.studio-user .avatar { width: 32px; height: 32px; }
.workspace { min-width: 0; position: relative; }
.topbar { position: relative; z-index: 2; height: 64px; display: flex; align-items: center; justify-content: space-between; padding: 0 30px; background: var(--paper); border-bottom: 1px solid var(--edge); }
.breadcrumbs, .top-actions { display: flex; align-items: center; gap: 10px; }
.breadcrumbs { font-size: 13px; color: var(--muted); }
.breadcrumbs strong { color: var(--ink); font-weight: 670; }
.breadcrumbs .icon { width: 13px; height: 13px; }
.search { display: flex; align-items: center; gap: 8px; min-height: 36px; padding: 0 10px; border-radius: 8px; border: 1px solid var(--edge); color: var(--muted); background: var(--paper); }
.search input { width: 100%; min-width: 0; background: none; border: 0; outline: 0; color: var(--ink); }
.search .icon { width: 16px; height: 16px; }
.search:focus-within { outline: 2px solid var(--brand); outline-offset: -1px; }
.top-search { width: 220px; background: var(--canvas); font-size: 12px; }
.search-results { position: absolute; z-index: 6; right: 76px; top: 55px; width: 286px; padding: 5px; border: 1px solid var(--edge); border-radius: 10px; background: var(--paper); box-shadow: 0 12px 24px #14172c23; }
.search-results a { display: flex; align-items: center; gap: 8px; padding: 9px; border-radius: 6px; }
.search-results a:hover { background: var(--raised); }
.search-results a .icon:last-child { margin-left: auto; }
.search-results p { padding: 9px; color: var(--muted); }

.button, .icon-button { display: inline-flex; align-items: center; justify-content: center; flex: none; gap: 7px; min-height: 36px; padding: 0 12px; border-radius: 8px; border: 1px solid var(--edge); background: var(--paper); font-size: 13px; font-weight: 640; white-space: nowrap; }
.button .icon, .icon-button .icon { width: 16px; height: 16px; }
.button:hover, .icon-button:hover { background: var(--raised); }
.button.primary { background: var(--brand); border-color: transparent; color: white; box-shadow: 0 2px 6px color-mix(in srgb, var(--brand) 22%, transparent); }
.button.primary:hover { background: color-mix(in srgb, var(--brand) 88%, #222052); }
.icon-button { width: 34px; min-height: 34px; padding: 0; color: var(--muted); }
.theme-button { width: 36px; height: 36px; }
.main { max-width: 1450px; margin: 0 auto; display: grid; gap: var(--space); padding: 25px 30px 27px; }
h1 { font-size: 32px; line-height: 1.25; letter-spacing: -.035em; font-weight: 740; }
h2 { font-size: 17px; line-height: 1.35; letter-spacing: -.02em; font-weight: 730; }
.hero { position: relative; isolation: isolate; display: flex; align-items: flex-end; justify-content: space-between; gap: 20px; min-height: 143px; padding: 19px 23px 22px; overflow: hidden; border-radius: var(--radius); border: 1px solid color-mix(in srgb, var(--brand) 18%, var(--edge)); background: linear-gradient(108deg, var(--paper) 5%, var(--brand-soft) 100%); }
.hero .eyebrow { display: flex; align-items: center; gap: 6px; color: var(--brand-ink); font-size: 11px; font-weight: 700; letter-spacing: .065em; margin-bottom: 7px; }
.eyebrow span { width: 6px; height: 6px; border-radius: 50%; background: var(--brand); }
.hero h1 { margin-bottom: 6px; font-size: 34px; }
.hero p:not(.eyebrow), .page-title p, .detail-heading p { color: var(--muted); font-size: 13px; }
.hero-drawing { position: absolute; z-index: -1; right: 0; top: -9px; width: 390px; height: 156px; stroke: var(--brand); stroke-width: 1; fill: none; opacity: .23; }
.hero-drawing circle { fill: var(--brand-soft); }

.metric-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 14px; }
.metric { padding: 13px 16px 12px; }
.metric-line { display: flex; justify-content: space-between; align-items: center; gap: 8px; font-size: 12px; color: var(--muted); font-weight: 640; }
.metric-icon { display: grid; place-items: center; flex: none; width: 31px; height: 31px; border-radius: 8px; background: var(--brand-soft); color: var(--brand-ink); }
.metric-icon .icon { width: 16px; height: 16px; }
.metric-icon.blue { background: light-dark(#eaf1ff, #202e4a); color: light-dark(#385fc6, #9db8ff); }
.metric-icon.mint { background: light-dark(#e6f6f0, #193b36); color: var(--green); }
.metric-icon.peach { background: light-dark(#fff0e3, #423227); color: var(--amber); }
.metric-value { font-size: 28px; font-weight: 740; font-variant-numeric: tabular-nums; line-height: 1.1; margin: 2px 0 5px; }
.metric p, .chart-head p, .recent-head p, .board-heading p { color: var(--muted); font-size: 12px; }
.data-grid { display: grid; grid-template-columns: minmax(0, 1.88fr) minmax(280px, 1fr); gap: 14px; }
.trend, .distribution { padding: 16px 17px 14px; min-width: 0; }
.chart-head, .recent-head { display: flex; justify-content: space-between; align-items: flex-start; gap: 10px; }
.chart-head p, .recent-head p, .board-heading p { margin-top: 4px; }
.select-wrap { position: relative; display: inline-flex; }
.select-wrap select, .field select { min-height: 34px; border: 1px solid var(--edge); border-radius: 7px; background: var(--paper); color: var(--ink); }
.select-wrap select { padding: 0 27px 0 9px; appearance: none; font-size: 12px; }
.select-wrap .icon { position: absolute; width: 13px; height: 13px; top: 11px; right: 8px; color: var(--muted); pointer-events: none; }
.trend-chart { display: grid; grid-template-columns: 19px minmax(0, 1fr); gap: 7px; margin-top: 15px; font-size: 10px; color: var(--muted); font-variant-numeric: tabular-nums; }
.trend-axis { display: flex; height: 128px; flex-direction: column; justify-content: space-between; text-align: right; }
.trend-plot svg { width: 100%; height: 130px; overflow: visible; }
.chart-grid { stroke: var(--edge); stroke-width: 1; stroke-dasharray: 3 4; fill: none; }
.chart-fill { fill: url(#trend-fill); }
.chart-line { fill: none; stroke: var(--brand); stroke-width: 2.5; vector-effect: non-scaling-stroke; }
.chart-dot { fill: var(--paper); stroke: var(--brand); stroke-width: 2; vector-effect: non-scaling-stroke; }
.chart-dates { display: flex; justify-content: space-between; margin-top: 2px; gap: 3px; }
.distribution-body { display: flex; align-items: center; justify-content: space-around; gap: 16px; min-height: 161px; padding-top: 12px; }
.donut { display: grid; flex: none; place-items: center; width: 114px; aspect-ratio: 1; border-radius: 50%; }
.donut > div { display: grid; place-content: center; width: 85px; aspect-ratio: 1; border-radius: 50%; background: var(--paper); text-align: center; }
.donut strong { font-size: 27px; line-height: 1.1; }
.donut small { color: var(--muted); font-size: 11px; }
.legend { display: grid; gap: 11px; width: min(120px, 48%); }
.legend div { display: flex; align-items: center; gap: 6px; font-size: 12px; }
.legend i, .badge i, .lane-head > i, .priority i { flex: none; width: 7px; height: 7px; border-radius: 50%; background: currentColor; }
.legend i.active { background: var(--brand); }
.legend i.planned { background: #b7b8fc; }
.legend i.done { background: #44b69d; }
.legend strong { margin-left: auto; font-variant-numeric: tabular-nums; }

.recent { overflow: hidden; }
.recent-head { padding: 13px 17px 11px; align-items: center; }
.recent-table { font-size: 12px; }
.recent-columns, .recent-row { display: grid; grid-template-columns: minmax(180px, 1.95fr) minmax(104px, 1fr) minmax(78px, .75fr) minmax(104px, .9fr) 15px; align-items: center; gap: 12px; padding: 0 17px; }
.recent-columns { min-height: 28px; color: var(--muted); background: var(--canvas); border-top: 1px solid var(--edge); }
.recent-row { min-height: var(--row); border-top: 1px solid var(--edge); }
.recent-row:hover { background: var(--raised); }
.recent-row:focus-visible { outline-offset: -2px; }
.recent-name, .project-owner { display: flex; align-items: center; gap: 8px; min-width: 0; }
.recent-name strong, .project-owner { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.project-owner .avatar { width: 22px; height: 22px; }
.project-mark { display: inline-grid; flex: none; place-items: center; width: 26px; height: 26px; border-radius: 7px; background: var(--cover-start); color: var(--cover-ink); }
.project-mark .icon { width: 14px; height: 14px; }
.row-arrow { width: 13px; height: 13px; color: var(--muted); }
.badge { display: inline-flex; align-items: center; gap: 5px; min-height: 22px; padding: 0 7px; border-radius: 99px; background: var(--raised); color: var(--muted); font-size: 11px; white-space: nowrap; }
.badge i { width: 5px; height: 5px; }
.badge.active { background: var(--brand-soft); color: var(--brand-ink); }
.badge.done { background: light-dark(#e3f5ed, #193b36); color: var(--green); }
.project-progress { display: flex; align-items: center; gap: 8px; color: var(--muted); font-size: 12px; font-variant-numeric: tabular-nums; }
.progress-track { display: block; flex: 1; height: 5px; overflow: hidden; background: var(--raised); border-radius: 99px; }
.progress-track > span { display: block; height: 100%; background: var(--brand); border-radius: inherit; }

.page-title { display: flex; justify-content: space-between; align-items: center; gap: 16px; margin: 4px 0 0; }
.page-title p { margin-top: 5px; }
.project-controls { display: flex; align-items: center; gap: 9px; padding: 10px; }
.project-controls .search { width: min(300px, 100%); font-size: 13px; }
.favorite-filter.selected { color: var(--brand-ink); background: var(--brand-soft); }
.layout-switch { display: flex; margin-left: auto; gap: 3px; border-radius: 9px; background: var(--raised); padding: 3px; }
.layout-switch .icon-button { border: 0; background: transparent; width: 30px; min-height: 28px; }
.layout-switch .icon-button[aria-pressed="true"] { background: var(--paper); color: var(--brand-ink); box-shadow: var(--shadow); }
.results-caption { margin-bottom: -10px; font-size: 12px; color: var(--muted); }
.project-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 15px; }
.project-card { overflow: hidden; min-width: 0; background: var(--paper); border: 1px solid var(--edge); border-radius: var(--radius); box-shadow: var(--shadow); }
.card-cover { position: relative; isolation: isolate; overflow: hidden; display: block; min-height: 128px; background: linear-gradient(125deg, var(--cover-start), var(--cover-end)); color: var(--cover-ink); }
.card-cover:focus-visible { outline-offset: -3px; }
.card-cover:hover .cover-window { transform: translateY(-3px) rotate(-8deg); }
.iris { --cover-start: #eae5fc; --cover-end: #cbc5fa; --cover-ink: #5347ad; }
.mint { --cover-start: #dff4ec; --cover-end: #acdcd2; --cover-ink: #286c64; }
.peach { --cover-start: #f9ecdf; --cover-end: #f0ceb1; --cover-ink: #9d5c3a; }
.blue { --cover-start: #e1ecfc; --cover-end: #b6cbee; --cover-ink: #415d9f; }
.rose { --cover-start: #f9e5ed; --cover-end: #ebc0d5; --cover-ink: #985270; }
.slate { --cover-start: #e8e9f2; --cover-end: #c6c9dd; --cover-ink: #565f85; }
.cover-orbit { position: absolute; width: 194px; aspect-ratio: 1; right: -17px; top: -38px; border-radius: 50%; opacity: .86; background: repeating-radial-gradient(circle closest-side, transparent 0 16px, #fff7 17px 18px); }
.cover-window { position: absolute; top: 21px; right: 21%; width: 116px; height: 84px; transform: rotate(-8deg); border: 1px solid #fffe; border-radius: 9px; background: #fffb; box-shadow: 6px 9px 19px #2d285126; padding: 10px 7px; display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 5px; transition: transform .18s ease; }
.cover-window span { align-self: start; grid-column: 1/-1; width: 34px; height: 4px; border-radius: 2px; background: currentColor; opacity: .42; }
.cover-window i { background: var(--cover-start); border-radius: 4px; align-self: stretch; }
.cover-window i:nth-child(2) { background: var(--cover-end); }
.cover-window i:last-child { background: var(--cover-ink); opacity: .37; }
.cover-label { display: grid; place-items: center; position: absolute; top: 15px; left: 15px; width: 30px; aspect-ratio: 1; border-radius: 8px; background: #fff9; font-weight: 650; border: 1px solid #fff9; }
.project-info { padding: 12px 13px 13px; }
.project-title { display: flex; align-items: center; gap: 4px; min-width: 0; }
.project-title a { margin-right: auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 15px; font-weight: 720; }
.project-title a:hover { color: var(--brand-ink); }
.project-title .icon-button { min-height: 28px; width: 28px; border: 0; background: transparent; }
.project-title .icon-button:hover { background: var(--raised); }
.star.is-starred { color: var(--brand-ink); }
.star.is-starred .icon { fill: var(--brand-soft); }
.project-info > p { min-height: 37px; color: var(--muted); margin: 3px 0 9px; font-size: 12px; overflow-wrap: anywhere; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
.project-meta { display: flex; justify-content: space-between; gap: 7px; align-items: center; margin-top: 9px; font-size: 12px; color: var(--muted); }
.project-list { grid-template-columns: 1fr; gap: 9px; }
.project-list .project-card { display: grid; grid-template-columns: 112px minmax(0, 1fr); }
.project-list .card-cover { min-height: 100%; }
.project-list .cover-label { display: none; }
.project-list .cover-window { width: 66px; height: 52px; right: 13px; top: 19px; padding: 6px; }
.project-list .project-info { display: grid; grid-template-columns: minmax(190px, 1fr) minmax(85px, .45fr) minmax(135px, .42fr); gap: 2px 20px; align-items: center; }
.project-list .project-info > p { min-height: auto; grid-area: 2 / 1; margin: 0; }
.project-list .project-meta { grid-column: 3; grid-row: 1/3; margin: 0; }
.project-list .project-progress { grid-column: 2; grid-row: 1/3; }
.empty { display: grid; justify-items: center; gap: 9px; padding: 42px 15px; color: var(--muted); text-align: center; }
.empty h2 { color: var(--ink); }

.back-link { display: flex; align-items: center; gap: 6px; width: fit-content; color: var(--muted); font-size: 13px; }
.back-link:hover { color: var(--brand-ink); }
.back-link .icon { width: 16px; height: 16px; }
.detail-hero { display: flex; align-items: center; justify-content: space-between; padding: 20px 22px; gap: 18px; min-height: 120px; background: linear-gradient(118deg, var(--paper) 55%, var(--brand-soft)); }
.detail-heading, .detail-title { display: flex; align-items: center; gap: 12px; }
.detail-title { align-items: baseline; flex-wrap: wrap; }
.detail-heading p { margin-top: 5px; }
.detail-heading .project-mark { width: 49px; height: 49px; border-radius: 13px; }
.detail-heading .project-mark .icon { width: 24px; height: 24px; }
.detail-progress { display: grid; width: min(245px, 30%); gap: 7px; padding: 0 3px; font-size: 12px; }
.detail-progress > div:first-child { display: flex; justify-content: space-between; }
.detail-progress b { color: var(--brand-ink); }
.detail-progress small { color: var(--muted); }
.board-heading { display: flex; align-items: center; justify-content: space-between; margin: 0 0 13px; gap: 12px; }
.board { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 13px; }
.lane { min-height: 480px; padding: 11px; border: 1px solid var(--edge); border-radius: var(--radius); background: color-mix(in srgb, var(--raised) 58%, var(--canvas)); }
.lane-head { min-height: 36px; display: flex; align-items: center; gap: 7px; padding: 0 5px 6px; }
.lane-head h3 { font-size: 13px; }
.lane-head > i { color: var(--subtle); }
.lane-head > i.doing { color: var(--brand); }
.lane-head > i.done { color: var(--green); }
.lane-head > span { margin-left: auto; min-width: 22px; padding: 2px 5px; border-radius: 5px; text-align: center; font-size: 11px; color: var(--muted); background: var(--paper); }
.task-card { display: grid; width: 100%; min-height: 103px; gap: 7px; text-align: left; margin-bottom: 8px; padding: 10px; border: 1px solid var(--edge); border-radius: 9px; background: var(--paper); box-shadow: var(--shadow); }
.task-card:hover { border-color: color-mix(in srgb, var(--brand) 52%, var(--edge)); }
.task-title { font-size: 14px; overflow-wrap: anywhere; }
.task-kind { justify-self: start; padding: 2px 5px; border-radius: 4px; font-size: 10px; color: var(--brand-ink); background: var(--brand-soft); }
.task-meta, .task-owner, .priority { display: flex; align-items: center; gap: 5px; font-size: 11px; }
.task-meta { justify-content: space-between; gap: 6px; color: var(--muted); }
.task-owner .avatar { width: 19px; height: 19px; }
.priority.high { color: var(--red); }
.priority.medium { color: var(--amber); }
.priority.low { color: var(--green); }
.priority i { width: 5px; height: 5px; }
.lane-empty { padding: 18px; text-align: center; color: var(--muted); font-size: 12px; }

.overlay { position: fixed; display: grid; place-items: center; inset: 0; z-index: 8; background: #11162c62; }
.dialog, .task-drawer { padding: 19px; box-shadow: 0 16px 55px #151b3d30; overflow: auto; }
.dialog { width: min(430px, calc(100% - 24px)); max-height: calc(100vh - 24px); }
.dialog-head { display: flex; justify-content: space-between; align-items: flex-start; gap: 9px; margin-bottom: 15px; }
.dialog-head p { margin-top: 4px; color: var(--muted); font-size: 12px; }
.dialog-head .icon-button { border: 0; }
.field { display: block; font-size: 12px; line-height: 1.4; font-weight: 620; margin-bottom: 12px; }
.field > span, .form-error { color: var(--red); }
.field-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
.field input, .field textarea, .field select { display: block; width: 100%; min-height: 34px; margin-top: 4px; padding: 6px 8px; border: 1px solid var(--edge); border-radius: 7px; background: var(--canvas); color: var(--ink); font-weight: 440; }
.field textarea { min-height: 62px; resize: vertical; }
.form-error { margin: -8px 0 11px; font-size: 12px; }
.dialog-actions { display: flex; justify-content: flex-end; gap: 7px; padding-top: 6px; }
.task-drawer { justify-self: end; width: min(394px, 100%); height: 100%; border-radius: 0; }

@media (max-width: 960px) {
  .studio { grid-template-columns: min(185px, var(--sidebar)) minmax(0, 1fr); }
  .main { padding-inline: 17px; }
  .topbar { padding-inline: 17px; }
  .data-grid { grid-template-columns: minmax(0, 1fr); }
  .project-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .project-list { grid-template-columns: 1fr; }
  .project-list .project-info { grid-template-columns: minmax(0, 1fr); }
  .project-list .project-info > p, .project-list .project-progress, .project-list .project-meta { grid-area: auto; }
}
@media (max-width: 690px) {
  .studio { grid-template-columns: 57px minmax(0, 1fr); }
  .sidebar { padding: 14px 7px; }
  .brand { margin: 0 auto 28px; }
  .brand > span:last-child, .nav-caption, .sidebar-bottom { display: none; }
  .nav-link { justify-content: center; gap: 0; font-size: 0; padding: 0; }
  .top-search { width: min(180px, 100%); }
  .hero { align-items: flex-start; flex-direction: column; gap: 10px; }
  .metric-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .recent-columns, .recent-row { grid-template-columns: minmax(100px, 1fr) minmax(50px, .45fr) 13px; gap: 7px; }
  .recent-columns > :is(:nth-child(2), :nth-child(4)), .recent-row > :is(:nth-child(2), :nth-child(4)) { display: none; }
  .project-controls { flex-wrap: wrap; }
  .project-grid, .board { grid-template-columns: 1fr; }
  .lane { min-height: 90px; }
  .detail-hero { align-items: flex-start; flex-direction: column; }
  .detail-progress { width: 100%; }
}
`,Vi=`:root {
  --brand: #6366f1;
  --radius: 12px;
  --space: 20px;
  --sidebar: 224px;
  --theme: light;
  --row: 43px;
  color-scheme: var(--theme);
}
.studio {
  --paper: light-dark(#fff, #181923);
  --canvas: light-dark(#f8f9fc, #101119);
  --raised: light-dark(#f2f3f8, #262735);
  --ink: light-dark(#191e2d, #eff0f8);
  --muted: light-dark(#61697c, #acb0c4);
  --subtle: light-dark(#737c90, #9ca3bc);
  --edge: light-dark(#e8eaf2, #303244);
  --brand-ink: light-dark(#4e46cc, #aaa8ff);
  --brand-soft: color-mix(in srgb, var(--brand) 10%, var(--paper));
  --green: light-dark(#187b64, #77d9b0);
  --amber: light-dark(#94611d, #ebc07c);
  --red: light-dark(#af4655, #f291a0);
  --shadow: 0 1px 2px #1821470a;
}
.studio.theme-light { color-scheme: light; }
.studio.theme-dark { color-scheme: dark; }
`,Qi=`/* 参数面板保存的 CSS 自定义属性写入此处。 */
`,Yi=Object.assign({"../templates/studio/Overview.dc.html":Ni,"../templates/studio/ProjectDetail.dc.html":qi,"../templates/studio/Projects.dc.html":Ii,"../templates/studio/components/Header.dc.html":Pi,"../templates/studio/components/ProjectCard.dc.html":Bi,"../templates/studio/components/Sidebar.dc.html":Hi,"../templates/studio/components/Studio.dc.html":Fi,"../templates/studio/components/Symbols.dc.html":Wi,"../templates/studio/components/TaskCard.dc.html":$i,"../templates/studio/cover.svg":Ri,"../templates/studio/design.json":Ui,"../templates/studio/interactions.json":Ki,"../templates/studio/style.css":Gi,"../templates/studio/tokens.css":Vi,"../templates/studio/tweaks.css":Qi});function Xi(){const e=Object.fromEntries(Object.entries(Yi).map(([n,i])=>[n.slice(13),ui(i)])),t=fi(e);return new File([new Uint8Array(t)],"studio.zip",{type:"application/zip"})}async function Zi(e,t){const n=await oi(t),{id:i}=await orca.plugin.request("dc.import.begin",{ws:e});for(let a=0;a<n.length;a+=Vt)await orca.plugin.request("dc.import.part",{ws:e,id:i,part:n.slice(a,a+Vt)});return orca.plugin.request("dc.import.commit",{ws:e,id:i},{timeoutMs:12e4})}const Ji={wireframe:"kindBlurb_wireframe",prototype:"kindBlurb_prototype",other:"kindBlurb_other"},sn={wireframe:"kind_wireframe",prototype:"highFidelity",other:"kind_other"};function ea(e){const t=o("div","composer");let n=e.settings().startKind,i=!1;const a=o("div","field"),s=o("textarea","ta");s.id="f-brief",s.maxLength=2e4,s.placeholder=r(mt[n]),s.setAttribute("aria-label","设计需求"),a.append(s);const l=o("fieldset","field");l.setAttribute("aria-label","设计精度");const g=o("div","kinds"),u=new Map;for(const f of pt){const O=o("label","kind"),p=o("input");p.type="radio",p.name="kind",p.value=f,p.addEventListener("change",()=>{n=f,i=!0,s.placeholder=r(mt[f])}),u.set(f,p),O.title=r(Ji[f]),O.append(p,o("b","",r(sn[f]))),g.append(O)}l.append(g);const w=()=>{for(const[f,O]of u)O.checked=f===n;s.placeholder=r(mt[n])},b=o("select");b.id="f-agent",b.setAttribute("aria-label",r("panelDrawnBy"));const k=o("label","agent"),E=o("span","label");k.append(o("span","mark"),E),k.insertAdjacentHTML("beforeend",B("chevronDown",14)),k.append(b);const A=o("div","field"),z=si("designTarget",P);let v=!1,R=!1;const G=o("button","switchMode");G.type="button";const V=o("span"),S=o("div","destination");S.append(V,G),A.append(S,z.node,k),G.onclick=()=>{v=!v,y.textContent="",P(),v&&ne()};const I=o("button","btn pri");I.type="button";const W=o("span");I.insertAdjacentHTML("afterbegin",B("send")),I.append(W),I.title=r("panelCreateHint");const _=o("div","cta");_.append(I);const d=o("div","hint hint-ws"),y=o("div","error");y.setAttribute("role","alert");const j=o("div","hint empty-line");j.setAttribute("role","status");let N=null;function M(f){j.textContent=f,N&&clearTimeout(N),N=setTimeout(()=>j.textContent="",3e3),N.unref?.()}const q=o("button","btn ghost","导入 ZIP");q.type="button",q.insertAdjacentHTML("afterbegin",B("upload"));const c=o("button","btn ghost","从 DC 模板新建");c.type="button",c.title="Studio · 设计工作台，包含概览、项目管理和任务看板，无需 Agent",c.insertAdjacentHTML("afterbegin",B("grid")),c.onclick=async()=>{await ke(Xi())};const C=o("div","localActions");C.append(c,q);const x=o("input");x.type="file",x.accept=".zip,application/zip",x.style.display="none";const h=o("div","form");h.append(a,l,A,d,_,y,j),t.append(h,C,x);let L=null,m=null;const D="native-picker";let ee=!1,te="",U=!1,Q=0;const ue=f=>f==="running"&&L?r("panelRunningShort",{agent:Qt(L.agent??"agent")}):f===D?r("sendSheetPickAgent"):f?ze(f):r("panelChooseAgent");function Z(){const f=b.value;E.textContent=b.selectedOptions[0]?.text??ue(f),k.title=b.selectedOptions[0]?.text??"";const O=k.querySelector(".mark");O.innerHTML=!f||f===D?"":_t(f==="running"?L?.agent:f)}function $(){const{defaultAgent:f}=e.settings();if(b.textContent="",L&&b.append(new Option(r("panelRunning",{title:Qt(L.agent??"agent")}),"running")),ee){b.append(new Option(r("sendSheetPickAgent"),D)),b.value=L&&m!==D?"running":D,Z();return}if(f==="ask"&&!L&&!m){const T=new Option(r("panelChooseAgent"),"");T.disabled=!0,b.append(T)}const O=f==="ask"?[]:[f];for(const T of[...O,...["claude","codex","gemini","opencode"].filter(J=>!O.includes(J))])b.append(new Option(r("panelNewAgent",{agent:ze(T)}),T));const p=Array.from(b.options,T=>T.value);m&&!p.includes(m)&&(m=null),b.value=m??p[0],Z()}b.addEventListener("change",()=>{m=b.value,P(),Z()});let F=null;async function ne(){const f=e.workspace()??"";te=f,U=!!f;const O=++Q;P();let p=null,T=!1;if(f)try{const{rows:J,nativePicker:ie}=await e.request("dc.agents",{ws:f});T=ie===!0,J.length===1&&J[0].terminalId&&(p={terminalId:J[0].terminalId,title:J[0].title??J[0].agent??"agent",agent:J[0].agent??null})}catch{}(e.workspace()??"")!==f||O!==Q||(L&&!p&&y.textContent===r("errTerminalNotAgent")&&(y.textContent=""),L=p,U=!1,ee=T,$(),P())}let Y=!1;function P(){const f=e.workspace();z.node.hidden=v,k.hidden=!v,V.textContent=v?"使用 Agent":"发送到聊天",G.textContent=v?"返回聊天":"使用 Agent",Y||(W.textContent=v?b.value==="running"?"发送给运行中的 Agent":"启动新 Agent":"发送设计需求");const O=v?!U&&b.value:z.select.value;I.disabled=Y||R||!O||!f||!s.value.trim(),h.inert=Y,c.disabled=q.disabled=!f||Y||R,I.setAttribute("aria-busy",String(Y)),d.textContent=e.workspaceCount()===0?r("panelNoWorkspace"):f?"":r("panelChooseWorkspace"),d.hidden=!d.textContent}async function ge(){const f=s.value.trim(),O=e.workspace();if(I.disabled||!O)return;const p=z.select.value,T=v?b.value:"chat";if(T==="running"&&!L)return;const J=nt(n);let ie="";if(T==="chat")try{const se=await orca.plugin.request("wd.previewNew",{ws:O,target:p,brief:f,kind:J}),tt=()=>!Y&&O===e.workspace()&&p===z.select.value&&!v&&f===s.value.trim()&&J===nt(n);if(!tt()||!await li("发送设计需求",z.title,r(sn[n])+" · "+f,se.text)||!tt())return;ie=se.requestId}catch(se){y.textContent=me(se);return}const Fe=e.beginStart();Y=!0,W.textContent=T==="running"||T==="chat"?"正在发送…":T===D?r("sendSheetPicking"):r("panelStarting",{agent:ze(T)}),P(),y.textContent="";const ri=e.knownSlugs(O);let et,Gt=T==="chat"?z.title:ue(T);try{if(await orca.storage.set("home:lastWs",O).catch(()=>{}),T==="chat"){const se=await orca.plugin.request("wd.createInChat",{ws:O,target:p,requestId:ie,brief:f,kind:J},{timeoutMs:95e3});se.creation?.requestId===ie&&(et=se.creation)}else if(T==="running"&&L)await e.request("dc.init",{ws:O}),et=(await e.request("dc.send",{ws:O,kind:"new",text:ci(f,J),terminalId:L.terminalId},{timeoutMs:12e4}))?.creation;else{const{defaultAgent:se}=e.settings(),tt=T===D?{nativePicker:!0,...se==="ask"?{}:{agent:se}}:{agent:T},We=await e.request("dc.start",{ws:O,brief:f,...nt(n)?{kind:nt(n)}:{},...tt},{timeoutMs:12e4});if(We?.cancelled)return;et=We?.creation,We?.agent&&(Gt=ze(We.agent))}}catch(se){y.textContent=me(se),T==="chat"&&z.clear();return}finally{Y=!1,P()}s.value="",P(),O===e.workspace()&&e.started({ws:O,brief:f,known:ri,agent:Gt,start:Fe,creation:et})}I.addEventListener("click",()=>{ge()}),s.addEventListener("input",P),s.addEventListener("keydown",f=>{f.isComposing||f.keyCode===229||f.key==="Enter"&&(f.metaKey||f.ctrlKey)&&(f.preventDefault(),ge())});async function ke(f){const O=e.workspace();if(!(!f||R||Y)){if(!O){y.textContent=r("chooseWorkspaceFirst");return}y.textContent="",R=!0,P();try{await orca.storage.set("home:lastWs",O);const p=await Zi(O,f);await e.request("dc.open",{ws:O,slug:p.slug}),M(p.kept?.length?r("designImportedKept",{title:p.title,files:p.kept.join(", ")}):r("designImported",{title:p.title})),await e.imported()}catch(p){y.textContent=me(p)}finally{R=!1,P()}}}async function Me(){try{await ke(x.files?.[0]??null)}finally{x.value=""}}x.addEventListener("change",()=>{Me()}),q.addEventListener("click",()=>x.click()),w(),$(),P();let Te=!1,He=null;return{node:t,visible(f){Te=f,this.workspaceChanged()},focus:()=>s.focus(),workspaceChanged(){P();const f=Te?e.workspace():null;f!==He&&(He=f,di(),v=!1,z.load(f?{ws:f}:void 0),P()),v&&f&&f!==te&&ne()},agentsChanged(){!v||!Te||(F&&clearTimeout(F),F=setTimeout(()=>{ne()},150),F.unref?.())},settingsChanged(){i||(n=e.settings().startKind,w()),$(),P()},importZip:ke,say:M,fail:f=>y.textContent=f}}const ta=`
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

/* The lockup and settings share a row above the workspace picker. */
.top { display: flex; flex-direction: column; gap: 6px; padding: 10px 12px; box-shadow: inset 0 -1px 0 var(--fb-border); }
.lockup { display: flex; align-items: center; gap: 8px; }
.logo { flex: none; width: 28px; height: 28px; }
.wm { margin: 0; font-size: 14px; line-height: 20px; font-weight: 650; color: var(--fb-fg); }
.wm span { display: block; }
.wm svg { display: block; }
.ctl { margin-left: auto; display: flex; align-items: center; }
.context { display: flex; }
.workspace-tools[aria-busy="true"] .ic { animation: spin .9s linear infinite; }
.tools-status { padding: 3px 8px 5px; font-size: 11px; line-height: 16px; color: var(--fb-fg-muted); overflow-wrap: anywhere; }
.tools-status:empty { display: none; }
.tools-status.failed { color: var(--fb-danger-ink); }
.workspace-picker { position: relative; min-width: 0; max-width: 100%; }
.wspick { display: inline-flex; align-items: center; gap: 6px; max-width: 100%; min-height: 26px; padding: 2px 7px; border: 1px solid var(--fb-border); border-radius: 6px; background: var(--fb-surface-1); font-size: 12px; line-height: 18px; }
.wspick:disabled { cursor: default; }
.wspick:disabled .ic { display: none; }
.wspick:not(:disabled):is(:hover, [aria-expanded="true"]) { background: var(--fb-surface-2); }
.ib { width: 28px; height: 28px; display: grid; place-items: center; padding: 0; border: 0; border-radius: 6px; background: transparent; color: var(--fb-fg-muted); }
.ib:hover { background: var(--fb-surface-1); color: var(--fb-fg); }
.ib[aria-expanded="true"] { background: var(--fb-surface-2); color: var(--fb-fg); }
.ib:active { background: var(--fb-surface-2); }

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
.design .s .comment-count { display: inline-flex; align-items: center; gap: 3px; color: var(--fb-warning-ink); }
.design .note { margin: 4px 0 0; white-space: normal; }
.thumb { position: relative; display: block; flex: none; width: 40px; height: 28px; overflow: hidden; border-radius: 4px; background: color-mix(in srgb, var(--fb-fg) 7%, var(--fb-surface-2)); pointer-events: none; }
.thumb::after { content: ""; position: absolute; inset: 0; border-radius: inherit; box-shadow: inset 0 0 0 1px var(--img-ring); pointer-events: none; }
.thumb .ph { position: absolute; inset: 0; display: grid; place-items: center; color: var(--fb-fg-muted); }
.thumb .ph .ic { width: 14px; height: 14px; }
.tile .thumb .ph .ic { width: 20px; height: 20px; }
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
.designResults { max-height: min(440px, 60vh); overflow-y: auto; }
.grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(128px, 100%), 1fr)); gap: 10px; padding: 10px; border-top: 1px solid var(--fb-border); }
.design.tile { display: block; border: 0; border-radius: 6px; overflow: hidden; background: var(--fb-surface-1); box-shadow: 0 0 0 1px var(--fb-border); }
.design.tile:hover { box-shadow: 0 0 0 1px var(--fb-ring); }
.design.tile .open { display: flex; flex-direction: column; align-items: stretch; gap: 0; height: 100%; padding: 0; }
.design.tile .thumb { width: 100%; height: clamp(80px, 28vw, 116px); border-radius: 0; }
.design.tile .tx { padding: 7px 8px 8px; }
.design.tile .t { display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; min-height: 34px; overflow-wrap: anywhere; white-space: normal; font-weight: 600; line-height: 17px; }
.design.tile .s { flex-wrap: wrap; gap: 2px 5px; font-size: 11px; }
.design.tile .s .sep { display: none; }
.design.tile .s .pill { max-width: 100%; display: block; overflow: hidden; text-overflow: ellipsis; }
.tile .open > .tx { flex: 0 0 auto; }
.design.tile:focus-within { outline: 2px solid Highlight; outline-offset: 1px; }
.design.tile:active { transform: scale(.985); transition: transform var(--fb-dur-press) var(--fb-ease); }
@media (hover: hover) and (pointer: fine) and (not (any-pointer: coarse)) {
  .design:not(:hover, :has(:focus-visible)) .designMore:not([aria-expanded="true"]) { opacity: 0; pointer-events: none; }
}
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
.dim { position: fixed; inset: 0; z-index: 4; }
.menu { position: absolute; top: 48px; right: 8px; z-index: 5; width: min(276px, calc(100% - 16px)); padding: 4px; border-radius: 8px; background: var(--fb-menu-bg); color: var(--fb-fg); box-shadow: 0 0 0 1px rgba(0, 0, 0, .08), 0 12px 40px rgba(0, 0, 0, .18); transform-origin: top right; animation: pop 150ms var(--fb-ease) both; }
html.dark .menu { box-shadow: 0 0 0 1px rgba(255, 255, 255, .08), 0 12px 40px rgba(0, 0, 0, .45); }
.settings-menu { width: min(336px, calc(100% - 16px)); max-height: min(calc(100vh - 56px), 580px); padding: 6px; overflow: auto; overscroll-behavior: contain; }
.workspace-menu { top: calc(100% + 5px); right: auto; left: 0; width: min(320px, calc(100vw - 24px)); padding: 6px; transform-origin: top left; }
.workspace-search { width: 100%; margin: 0 0 5px; }
.workspace-search:focus-visible { outline-offset: -1px; }
.workspace-options { max-height: min(320px, calc(100dvh - 126px)); overflow: auto; scrollbar-width: thin; overscroll-behavior: contain; }
.workspace-option { display: flex; align-items: center; gap: 6px; min-height: 30px; padding: 4px 6px; border-radius: 4px; cursor: pointer; }
.workspace-option:hover { background: var(--fb-surface-2); }
.workspace-option[aria-selected="true"] { background: color-mix(in srgb, var(--fb-accent) 14%, var(--fb-surface-1)); font-weight: 600; }
.workspace-option.active:not([aria-selected="true"]) {
  background: color-mix(in srgb, var(--fb-accent) 24%, var(--fb-surface-1));
  box-shadow: inset 2px 0 var(--fb-accent);
}
@media (forced-colors: active) {
  .workspace-option.active:not([aria-selected="true"]) { outline: 1px solid Highlight; outline-offset: -1px; }
}
.workspace-check { flex: none; width: 14px; color: var(--fb-accent); }
.workspace-branch { margin-left: auto; flex: 0 1 43%; max-width: 43%; text-align: right; font-size: 11px; font-weight: 400; color: var(--fb-fg-muted); }
.workspace-menu .mfoot { margin: 0; }
.settings-menu .mi[aria-disabled="true"] { opacity: .55; cursor: default; }
.settings-menu .skill-installed[aria-disabled="true"] { opacity: 1; }
@keyframes pop { from { opacity: 0; transform: scale(.96); } }
@keyframes fade { from { opacity: 0; } }
.menu h3 { margin: 0; padding: 6px 8px 3px; font-size: 11px; line-height: 16px; font-weight: 600; color: var(--fb-fg-muted); }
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
.settings-menu .mi { min-height: 29px; }
.mi-label { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.settings-menu .mi .r { max-width: 52%; overflow: hidden; text-overflow: ellipsis; display: block; }
.settings-menu .mi .r .ic { display: inline-block; vertical-align: middle; }
.mi-switch { position: relative; flex: none; width: 27px; height: 16px; margin-left: auto; border-radius: 999px; background: color-mix(in srgb, var(--fb-fg) 21%, var(--fb-surface-2)); }
.mi-switch::before { content: ""; position: absolute; inset: 3px auto 3px 3px; width: 10px; border-radius: 50%; background: var(--fb-fg); }
.mi[aria-checked="true"] .mi-switch { background: var(--fb-accent); box-shadow: inset 0 0 0 1px var(--fb-accent-fg); }
.mi[aria-checked="true"] .mi-switch::before { transform: translateX(11px); background: var(--fb-accent-fg); }
.mi .dot { flex: none; width: 10px; height: 10px; margin-left: auto; border-radius: 50%; }
.msep { height: 1px; margin: 5px 2px 3px; background: var(--fb-border); }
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
`,ln=(e,t)=>e&&e!==t?`${e} · ${t}`:t;function na(e){const{resolved:t,changedArtboards:n,isNew:i,unsent:a,unfinished:s}=e.reasons,l=[];s?l.push(r("panelUnfinished",{done:String(s.done),total:String(s.total)})):t>0?l.push(Ee("panelResolved",t)):i?l.push(r("panelIsNew")):n.length>0&&l.push(Ee("panelChanged",n.length));const g=l.length>0;return a>0&&l.push(Ee("panelUnsent",a)),{dot:g?"done":"pin",text:l.join(", ")}}function at(e){return!e.storageError||e.state.state==="working"?null:r(e.storageError.file==="comments.json"?"panelCommentsUnreadable":"panelTweaksUnreadable")}const On=e=>e&&e.charAt(0).toUpperCase()+e.slice(1)+(/[.?!]$/.test(e)?"":".");function ia(e,t){if(e.error)return{mark:"error",pill:{text:r("panelState_unreadable"),tone:"danger"}};if(e.storageError&&e.state.state!=="working")return{mark:"error",pill:{text:r(e.storageError.file==="comments.json"?"panelState_commentsUnreadable":"panelState_tweaksUnreadable"),tone:"danger"}};const{state:n,reasons:i}=e.state;if(n==="working"){const a=t&&t.slug===e.slug?t:null;return{mark:"working",pill:{text:a?a.mode==="creating"?r("panelState_drawing",{n:String(a.position),total:String(a.total)}):a.comments?r("panelState_revisingComments",{done:String(a.comments.done),total:String(a.comments.total)}):r("panelState_revising"):r("panelState_working"),tone:"info"}}}if(n==="needs-you"){if(i.unfinished&&i.resolved===0&&i.changedArtboards.length===0)return{mark:"review",pill:{text:r("panelState_unfinished"),tone:"warning"}};if(i.resolved>0||i.changedArtboards.length>0)return{mark:"review",pill:{text:r("panelState_review"),tone:"warning"}};if(i.unsent>0)return{mark:"unsent",pill:{text:Ee("panelState_send",i.unsent),tone:"warning"}}}return{mark:"rest",pill:null}}const aa=(e,t)=>orca.plugin.request(e,t),zn=new IntersectionObserver(e=>{for(const t of e){const n=t.target;if(n.dataset.in=t.isIntersecting?"1":"",!t.isIntersecting){n.querySelector("iframe")?.remove();continue}n.clientWidth===0||n.querySelector("iframe")||It(n)}}),ra=40,Nn=new An({maxEntries:ra,maxChars:Dt,sizeOf:e=>e.text.length}),qn=e=>`${e.ws}/${e.slug}/${e.updatedAt}`;function oa(e,t,n){return Nn.get(n,()=>vn((i,a)=>aa("dc.cover",{ws:e,slug:t,offset:i,...a?{transfer:a}:{}})).then(({text:i,last:a})=>{const s=i&&a.width>0&&!a.error?Mn(i):null;return s?{text:s,width:a.width}:null}))}function sa(e){Nn.keep(new Set(e.map(qn)))}function In(e,t){const n=Number(e.dataset.width);if(!n||t.clientWidth===0)return;const i=Math.min(1,t.clientWidth/n);e.style.width=`${n}px`,e.style.height=`${Math.ceil(t.clientHeight/i)}px`,e.style.left=`${Math.max(0,(t.clientWidth-n*i)/2)}px`,e.style.transform=`scale(${i})`}let vt=null;const la=new ResizeObserver(()=>{vt===null&&(vt=requestAnimationFrame(()=>{vt=null;for(const e of document.querySelectorAll(".thumb > iframe"))In(e,e.parentElement)}))}),ca=e=>la.observe(e);async function It(e,t=!1){const{ws:n,slug:i,key:a}=e.dataset;if(!(!n||!i||!a||e.dataset.loading||e.dataset.broken)&&e.clientWidth!==0){e.dataset.loading="1";try{const s=await oa(n,i,a);if(!s||!e.isConnected||e.dataset.in!=="1"||e.dataset.key!==a||e.querySelector("iframe")||e.clientWidth===0)return;const l=o("iframe");l.title=r("previewOf",{title:e.dataset.title??""}),l.setAttribute("sandbox",""),l.setAttribute("scrolling","no"),l.tabIndex=-1,l.dataset.width=String(s.width),l.addEventListener("load",()=>l.classList.add("on")),In(l,e),l.srcdoc=s.text,e.append(l)}catch{}finally{delete e.dataset.loading,e.isConnected&&e.dataset.in==="1"&&e.dataset.key!==a&&!e.querySelector("iframe")&&!t&&It(e,!0)}}}function da(){const e=o("span","thumb");e.setAttribute("aria-hidden","true");const t=o("span","ph");return t.innerHTML=B("grid",19),e.append(t),zn.observe(e),e}function pa(e){zn.unobserve(e)}function ua(e){const t=o("span","warn");return t.innerHTML=B("warn",20),t.setAttribute("role","img"),t.setAttribute("aria-label",r("designUnreadable")),t.title=e,t}function fa(e,t){const n=qn(t);e.dataset.broken=t.error?"1":"",e.dataset.title=t.title,e.dataset.key!==n&&(e.querySelector("iframe")?.remove(),e.dataset.ws=t.ws,e.dataset.slug=t.slug,e.dataset.key=n,e.dataset.in==="1"&&It(e)),e.querySelector(".warn")?.remove(),t.error&&(e.querySelector("iframe")?.remove(),e.append(ua(t.error)))}const ga=e=>r("panelUnreadable",{reason:xn(e)}),xt=12,ha=8,wt=e=>`${e.ws}/${e.slug}`,cn=e=>t=>!e.chosen||t.ws===e.chosen;function dn(e){const{resolved:t,changedArtboards:n,unfinished:i}=e.state.reasons;return e.state.state==="needs-you"&&(t>0||n.length>0||!!i)}const ma={rest:()=>'<i class="rest"></i>',review:()=>B("msgDot",14).replace('class="ic"','class="ic b warning"'),unsent:()=>B("send",14).replace('class="ic"','class="ic b warning"'),working:ut,error:()=>B("octagon",14).replace('class="ic"','class="ic b danger"')},ba=e=>pt.includes(e.kind??"")?r(wn[e.kind]):null;function va(e,t){const n=o("div","sections"),i=new Map,a=new Map;let s=null;function l(c,C,x){const h=o("section",`card ${x}`);h.setAttribute("aria-label",c);const L=o("div","st");L.insertAdjacentHTML("afterbegin",C);const m=o("span","count num");L.append(o("h2","",c),m);const D=o("div");return h.append(L,D),{box:h,head:L,count:m,body:D}}const g=l(r("panelNeedsYou"),B("msgDot",14),"callout tone warning"),u=l(r("panelAllDesigns"),"","designs");u.head.append(o("span","push")),u.head.lastElementChild.append(t.layoutButton,t.newButton);const w=o("input","filter");w.type="search",w.placeholder=r("filterDesigns"),w.setAttribute("aria-label",r("filterDesigns")),w.addEventListener("input",()=>e.filterChanged(w.value)),w.addEventListener("keydown",c=>{c.isComposing||c.keyCode===229||c.key!=="Escape"||!w.value||(c.preventDefault(),w.value="",e.filterChanged(""))});const b=o("div"),k=o("div","linkrow quiet"),E=o("button","linkrow action");E.type="button",E.addEventListener("click",()=>e.showAll());const A=o("div","designResults");A.append(b,k,E),u.body.append(w,A);const z=o("div");g.body.append(z);const v=o("button","linkrow action more");v.type="button",v.setAttribute("aria-expanded","false");const R=o("span","ell");v.append(R),v.insertAdjacentHTML("afterbegin",B("folder",14)),v.insertAdjacentHTML("beforeend",B("chevronRight",14)),v.addEventListener("click",()=>e.toggleOthers());const G=o("div","others"),V=o("button","linkrow action");V.type="button",V.addEventListener("click",()=>e.showAll()),A.append(v,G),n.append(g.box,u.box),ca(n);function S(c){const C=o("div",`design ${c}`),x=o("button","open");x.type="button";const h=o("span","mark");h.setAttribute("aria-hidden","true");const L=da(),m=o("div","tx"),D=o("span","t"),ee=o("span","w num"),te=o("span","t1");te.append(D,ee);const U=o("div","s");m.append(te,U),c==="mini"&&x.append(h),x.append(L,m);const Q=o("div","acts"),ue=o("div","note error");ue.hidden=!0,C.append(x,Q);const Z={root:C,open:x,mark:h,thumb:L,tx:m,title:D,when:ee,line:U,acts:Q,actsKey:"",note:ue,design:void 0};if(C.addEventListener("contextmenu",$=>{$.preventDefault();const F=Z.design;pn(x,F,e,ne=>d(Z,F,ne),$.button===2?$:void 0)}),c!=="item"){const $=o("button","ib designMore","⋯");$.type="button",$.setAttribute("aria-haspopup","menu"),$.setAttribute("aria-expanded","false"),$.onclick=()=>{const F=Z.design;pn($,F,e,ne=>d(Z,F,ne))},C.append($)}return x.addEventListener("click",$=>{ue.hidden=!0;const F=Z.design;e.open(F,{...c==="item"&&y(F)?{review:!0}:{},...$.ctrlKey||$.metaKey?{newTab:!0}:{}}).catch(ne=>d(Z,F,ne))}),Z}const I=c=>o("span",`pill tone ${c.tone}`,c.text),W=()=>{const c=o("span","sep"," · ");return c.setAttribute("aria-hidden","true"),c};function _(c,C,x,h,L="btn raised sm",m){const D=o("button",L);return D.type="button",x&&D.insertAdjacentHTML("afterbegin",B(x,14)),D.append(C),m&&(D.setAttribute("aria-label",m),D.title=m),D.addEventListener("click",()=>{c.note.hidden=!0,h()}),D}function d(c,C,x){c.note.textContent=r("panelOpenFailed",{title:C.title,reason:me(x)}),c.note.hidden=!1}const y=c=>!c.error&&!at(c)&&c.state.reasons.unsent>0;function j(c,C){const{kind:x,design:h}=c,L=`${x}|${wt(h)}`;C.add(L);let m=i.get(L);m||(m=S(x),i.set(L,m),s&&!s.has(wt(h))&&m.root.classList.add("fresh")),m.design=h,m.root.querySelector(".designMore")?.setAttribute("aria-label",r("panelDesignActions",{title:h.title})),fa(m.thumb,h),m.title.textContent=h.title;const{mark:D,pill:ee}=ia(h,c.drawing);m.root.dataset.mark=D,x==="mini"&&(m.mark.innerHTML=ma[D]());const te=[],U=P=>{te.length?te.push(W(),P):te.push(P)},Q=P=>o("span","ell",P);let ue=ee?.text??"";const Z=x!=="item"&&h.openComments&&!h.storageError?Ee("openComments",h.openComments):"",$=Et(h.updatedAt);if(x==="item")m.line.className="s sub",te.push(o("span","",c.say??"")),ue=c.say??"";else if(x==="tile")m.line.className="s",ee&&U(I(ee)),c.where&&U(Q(c.where)),U(Q($));else{m.line.className="s",ee&&U(I(ee));const P=Ee("artboards",h.artboards),ge=ba(h),ke=at(h);h.error?U(Q(xn(h.error))):ke?U(Q(ke)):D==="working"?ge&&U(Q(ge)):ee?U(Q(P)):(U(Q(P)),ge&&U(Q(ge))),c.where&&U(Q(c.where))}if(Z&&D!=="unsent"){const P=o("span","comment-count");P.innerHTML=B("msgDot",13),P.append(o("span","ell",Z)),U(P)}m.line.replaceChildren(...te),m.when.hidden=x==="tile",m.when.textContent=x==="tile"?"":pi(h.updatedAt),m.when.title=$,m.title.title=h.title,m.line.title=te.map(P=>P.textContent).join(""),m.root.title=h.error??h.storageError?.detail??`${h.title} · ${h.workspaceName}`,m.open.setAttribute("aria-label",[r("panelOpenAria",{title:h.title}),h.error?r("designUnreadable"):ue,Z,$].filter(Boolean).join(", "));const F=c.actions,ne=!!F&&y(h),Y=F?`${F.later}|${ne}|${h.title}`:"";return m.acts.hidden=!F,m.actsKey!==Y&&(m.actsKey=Y,m.acts.replaceChildren(),F&&m.acts.append(_(m,r(ne?"panelOpenReview":"panelOpen"),null,()=>m.open.click(),"btn raised sm",ne?void 0:r("panelOpenAria",{title:h.title}))),ne?m.acts.append(_(m,r("panelIgnoreReminder"),"trash",()=>e.ignore(m.design),"btn ghost sm")):F?.later&&m.acts.append(_(m,r("panelLater"),null,()=>e.later(),"btn ghost sm"))),m.tx.append(m.note),m.root}function N(c,C){for(C.forEach((x,h)=>{c.children[h]!==x&&c.insertBefore(x,c.children[h]??null)});c.children.length>C.length;)c.lastElementChild.remove()}function M(c,C,x,h=""){x.className!==h&&(x.className=h),N(x,c.map(L=>j(L,C)))}function q(c){const C=new Set,x=cn(c),h=c.designs.filter(x),L=new Set(c.workspaces.map(p=>p.ws)),m=c.designs.filter(p=>!x(p)&&L.has(p.ws)),D=c.filter.trim().toLocaleLowerCase(),ee=p=>!D||[p.title,p.workspaceName,p.project??""].some(T=>T.toLocaleLowerCase().includes(D)),te=D||c.showAll?1/0:xt,U=c.layout==="list",Q=U?"mini":"tile",ue=c.workspaces.find(p=>p.ws===c.chosen),Z=p=>ln(p.project,p.workspaceName),$=p=>ue?{}:{where:Z(p)},F=h.length>0,Y=h.filter(p=>p.state.state==="needs-you"||at(p)!==null).filter(p=>!c.ignored(p)&&(!c.later||!dn(p)||p.state.reasons.unsent>0||p.error)),P=Y.find(p=>dn(p)&&!c.later);g.box.hidden=Y.length===0,g.count.textContent=Y.length?String(Y.length):"",M(Y.map(p=>{const T=at(p);return{kind:"item",design:p,drawing:c.drawing,say:p.error?ga(p.error):T??On(na(p.state).text),actions:{later:p===P},...$(p)}}),C,z);const ge=h.filter(ee);u.count.textContent=F?String(h.length):"",u.head.hidden=!F,w.hidden=!(F&&(h.length>=ha||D)),w.value!==c.filter&&(w.value=c.filter),k.hidden=!F||ge.length>0,k.textContent=D?r("noMatchingDesigns"):"",M(ge.slice(0,te).map(p=>({kind:Q,design:p,drawing:c.drawing,...$(p)})),C,b,U?"":"grid"),b.hidden=!F;const ke=m.filter(ee),Me=c.showOthers&&m.length>0;v.hidden=!Me,G.hidden=!Me||!(c.othersOpen||D),R.textContent=Ee("panelOtherDesigns",m.length),v.setAttribute("aria-expanded",String(!G.hidden));const Te=[],He=new Set;if(Me){let p=te;for(const T of c.workspaces){const J=ke.filter(Fe=>Fe.ws===T.ws).slice(0,Math.max(0,p));if(J.length===0)continue;p-=J.length,He.add(T.ws);let ie=a.get(T.ws);ie||(ie={box:o("div"),heading:o("div","ws-heading fb-label"),list:o("div")},ie.box.append(ie.heading,ie.list),a.set(T.ws,ie)),ie.heading.textContent=ln(T.project,T.name),M(J.map(Fe=>({kind:Q,design:Fe,drawing:null})),C,ie.list,U?"":"grid"),Te.push(ie.box)}}for(const p of[...a.keys()])He.has(p)||a.delete(p);const f=!!D||c.showAll,O=Me&&!f&&m.length>xt;O&&(V.textContent=r("showAll",{count:String(m.length)})),N(G,O?[...Te,V]:Te),E.hidden=f||h.length<=xt,E.textContent=r("showAll",{count:String(h.length)}),u.box.hidden=!F&&!Me;for(const[p,T]of i)C.has(p)||(pa(T.thumb),i.delete(p));s=new Set(c.designs.map(wt))}return{node:n,render:q,isEmpty:c=>!c.designs.some(cn(c))}}function pn(e,t,n,i,a){const s=o("div","menu designMenu");s.popover="auto",s.setAttribute("role","menu"),s.setAttribute("aria-label",t.title);const g=[[r("panelOpen"),()=>n.open(t)],[r("panelOpenInNewTab"),()=>n.open(t,{newTab:!0})],["打开所在文件夹",()=>un(t,!0)],["复制工程路径",()=>un(t,!1)],["导出…",()=>n.open(t,{export:!0})]].map(([A,z])=>{const v=o("button","mi",A);return v.type="button",v.setAttribute("role","menuitem"),v.tabIndex=-1,v.onclick=()=>{s.hidePopover(),e.focus(),z().catch(i)},s.append(v),v});s.onkeydown=A=>{const z=g.indexOf(document.activeElement);A.key==="Tab"||A.key==="Escape"?(A.key==="Escape"&&A.preventDefault(),s.hidePopover(),e.focus()):(A.key==="ArrowDown"||A.key==="ArrowUp")&&(A.preventDefault(),g[(z+(A.key==="ArrowDown"?1:-1)+g.length)%g.length].focus())},s.ontoggle=()=>{s.matches(":popover-open")||(e.hasAttribute("aria-expanded")&&e.setAttribute("aria-expanded","false"),s.remove())},document.body.append(s),e.hasAttribute("aria-expanded")&&e.setAttribute("aria-expanded","true"),s.showPopover();const{right:u,bottom:w,top:b}=e.getBoundingClientRect(),k=a?.clientX??u-s.offsetWidth,E=a?.clientY??(w+s.offsetHeight+6>innerHeight?b-s.offsetHeight:w);s.style.left=Math.max(6,Math.min(k,innerWidth-s.offsetWidth-6))+"px",s.style.top=Math.max(6,Math.min(E,innerHeight-s.offsetHeight-6))+"px",g[0].focus()}async function un({ws:e,slug:t},n){const{path:i,launched:a}=await orca.plugin.request("wd.location",{ws:e,slug:t,open:n});if(a)return;const s=o("dialog","designLocation");s.setAttribute("aria-label","设计文件位置");const l=o("textarea");l.readOnly=!0,l.value=i,l.setAttribute("aria-label","工程目录");const g=o("button","btn raised","复制路径");g.onclick=async()=>{try{await navigator.clipboard.writeText(i),g.textContent="已复制"}catch{l.focus(),l.select(),g.textContent=document.execCommand("copy")?"已复制":"请手动复制"}};const u=o("button","btn ghost","关闭");u.onclick=()=>s.close(),s.append(o("p","",n?"未能启动文件管理器，请复制工程目录。":"工程目录"),l,g,u),document.body.append(s),s.onclose=()=>s.remove(),s.showModal()}const xa=1e3,wa=60,ka=Date.now(),kt=new WeakSet;function ya(e){const t=Date.now()-ka<xa;let n=0;for(const i of e){if(!i)continue;const a=i;if(a.hidden||a.closest("[hidden]")){kt.delete(a);continue}if(kt.has(a)){n+=1;continue}kt.add(a),a.style.setProperty("--enter-delay",`${t?n*wa:0}ms`),a.classList.add("enter");const s=g=>{g&&g.target!==a||(a.classList.remove("enter"),a.removeEventListener("animationend",s))};a.addEventListener("animationend",s),setTimeout(()=>s(),1200).unref?.(),n+=1}}const fn=e=>e==="ask"?r("agentAsk"):ze(e),gn=e=>r(wn[e]);function ja(e){const t=o("div");t.hidden=!0;const n=o("div","dim"),i=o("div","menu settings-menu");i.setAttribute("role","menu"),i.setAttribute("aria-label",r("panelSettings")),t.append(n,i);let a=null,s=null,l=null,g=0;const u={project:{state:"checking"},global:{state:"checking"}},w=o("div","mfoot skill-install-status");w.setAttribute("role","status"),w.hidden=!0;const b=()=>[...i.querySelectorAll("[role^='menuitem']:not([hidden]):not(:disabled)")],k=d=>o("h3","",d),E=()=>o("div","msep"),A=(d,y,j,N,M="mi")=>{const q=o("button",M);if(q.type="button",q.setAttribute("role",d),j!==null&&q.setAttribute("aria-checked",String(j)),q.tabIndex=-1,d==="menuitemradio"){const c=o("span","ck");j&&(c.innerHTML=B("check")),q.append(c)}if(q.append(o("span","mi-label",y)),d==="menuitemcheckbox"){const c=o("span","mi-switch");c.setAttribute("aria-hidden","true"),q.append(c)}return q.addEventListener("click",N),q},z=(d,y)=>A("menuitemcheckbox",y,e.settings()[d],()=>e.change(d,!e.settings()[d]));async function v(){const d=++g;l=e.projectSkillWorkspace();const y=[{scope:"global"}];l&&y.push({scope:"project",ws:l});for(const{scope:j}of y)u[j]={state:"checking"};V(),await Promise.all(y.map(async j=>{let N;try{N=await e.readSkillStatus(j)}catch(M){N={state:"failed",reason:me(M)}}t.hidden||d!==g||(u[j.scope]=N,V())}))}function R(d,y,j){const N=d==="global"||l!==null,M=u[d],q=N?M.state:"unavailable",c=q==="missing"||q==="update"||q==="incomplete",C=A("menuitem",q==="missing"&&s!==d?j:y,null,async()=>{if(!c||s||e.projectSkillWorkspace()!==l)return;const x=l,h=d==="global"?{scope:d}:x?{scope:d,ws:x}:null;if(h){s=d,w.hidden=!0,V();try{await e.installSkill(h),w.textContent=r("setSkillReady")}catch(L){w.textContent=r("setSkillFailed",{reason:me(L)})}finally{s=null,w.hidden=d==="project"&&e.projectSkillWorkspace()!==x,t.hidden||v()}}});return(!c||s)&&C.setAttribute("aria-disabled","true"),q==="unavailable"&&(C.title=r("setSkillNeedsProject")),q==="failed"&&M.reason&&(C.title=M.reason),q==="installed"&&C.classList.add("skill-installed"),s===d?C.append(o("span","r",r("setSkillInstalling"))):q!=="missing"&&C.append(o("span","r",r(`setSkillState_${q}`))),C}function G(d,y,j,N){const M=A("menuitem",y,null,()=>{a=a===d?null:d,V()});M.setAttribute("aria-haspopup","menu"),M.setAttribute("aria-expanded",String(a===d));const q=o("span","r",j);q.insertAdjacentHTML("beforeend",B("chevronRight",12)),M.append(q);const c=[M];if(a===d)for(const C of N){const x=e.settings()[d]===C.value,h=A("menuitemradio",C.label,x,()=>e.change(d,C.value),"mi opt");if(C.dot){const L=o("i","dot");L.style.background=C.dot,h.append(L)}c.push(h)}return c}function V(){const d=e.settings(),y=b().indexOf(document.activeElement),j=d.defaultAgent==="ask"?null:d.defaultAgent,N=jn.map(M=>({value:M,label:r(`pin_${M}`),dot:Ot[M]}));i.replaceChildren(k(r("setAgentAndDesign")),...G("defaultAgent",r("setDrawnBy"),fn(d.defaultAgent),kn.map(M=>({value:M,label:fn(M)}))),...G("startKind",r("setStartAs"),gn(d.startKind),pt.map(M=>({value:M,label:gn(M)}))),z("openCanvasOnCreate",r("setOpenCanvas")),z("showRequestBeforeSending",r("setShowRequest")),E(),k(r("setNotify",{agent:j?ze(j):r("agentFallback")})),z("notifyWhenFinished",r("setNotifyFinished")),z("notifyWhenNeedsAnswer",r("setNotifyAnswer")),E(),k(r("setAppearanceAndWorkspace")),...G("pinColor",r("setPinColour"),r(`pin_${d.pinColor}`),N),z("showOtherWorkspaces",r("setShowOthers")),A("menuitemcheckbox",r("setShowGrid"),d.designsList==="grid",()=>e.change("designsList",d.designsList==="grid"?"list":"grid")),...G("designOpenMode",r("setDesignOpenMode"),r(`setDesignOpenMode_${d.designOpenMode}`),yn.map(M=>({value:M,label:r(`setDesignOpenMode_${M}`)}))),e.toolsButton,e.toolsStatus,E(),k(r("setSkill")),R("project",r("setSkillProjectScope"),r("setSkillProject")),R("global",r("setSkillGlobalScope"),r("setSkillGlobal")),w,E(),o("div","mfoot",r("setAlsoInOrca"))),y>=0&&b()[Math.min(y,b().length-1)]?.focus()}function S(){window.focus(),b()[0]?.focus()}function I(){t.hidden=!1,w.hidden=!0,v(),e.anchor.setAttribute("aria-expanded","true"),document.addEventListener("keydown",_),S(),requestAnimationFrame(()=>{!t.hidden&&!i.contains(document.activeElement)&&S()})}function W(d=!0){t.hidden||(t.hidden=!0,a=null,document.removeEventListener("keydown",_),e.anchor.setAttribute("aria-expanded","false"),d&&e.anchor.focus())}function _(d){const y=b(),j=y.indexOf(document.activeElement),N=M=>{d.preventDefault(),y[(M+y.length)%y.length]?.focus()};d.key==="Escape"?(d.preventDefault(),W()):d.key==="ArrowDown"||d.key==="ArrowRight"?N(j+1):d.key==="ArrowUp"||d.key==="ArrowLeft"?N(j<0?y.length-1:j-1):d.key==="Home"?N(0):d.key==="End"?N(y.length-1):d.key==="Tab"&&W(!1)}return n.addEventListener("click",()=>W()),{node:t,open:I,close:()=>W(),toggle:()=>t.hidden?I():W(),isOpen:()=>!t.hidden,sync(){t.hidden||V()},workspaceChanged(){t.hidden||l===e.projectSkillWorkspace()||(w.hidden=!0,v())}}}function hn(e){const t=e.project&&e.project!==e.name?`${e.name} · ${e.project}`:e.name;return e.remote?r("panelRemoteOption",{name:t}):t}function Sa(e,t){const n=o("div","workspace-picker"),i=o("button","wspick");i.id="f-ws",i.type="button",i.setAttribute("aria-haspopup","listbox"),i.setAttribute("aria-expanded","false");const a=o("span","ell");i.append(a),i.insertAdjacentHTML("beforeend",B("chevronDown",12));const s=o("div","dim"),l=o("div","menu workspace-menu"),g=o("input","filter workspace-search");g.type="text",g.placeholder=r("panelSearchWorkspaces"),g.setAttribute("aria-label",g.placeholder),g.setAttribute("role","combobox"),g.setAttribute("aria-autocomplete","list"),g.setAttribute("aria-expanded","false"),g.autocomplete="off";const u=o("div","workspace-options");u.id="workspace-options",u.setAttribute("role","listbox"),u.setAttribute("aria-label",r("panelWorkspace")),g.setAttribute("aria-controls",u.id),i.setAttribute("aria-controls",u.id);const w=o("p","mfoot",r("panelNoMatchingWorkspace"));w.setAttribute("role","status"),l.append(g,u,w),n.append(i,s,l),s.hidden=l.hidden=!0;let b=[],k=null,E=null,A=[];function z(S,I=!1){const W=A[S];E=W?.dataset.ws??null;for(const _ of A)_.classList.toggle("active",_===W);W?(g.setAttribute("aria-activedescendant",W.id),I&&W.scrollIntoView({block:"nearest"})):g.removeAttribute("aria-activedescendant")}function v(S=!1){l.hidden||(l.hidden=s.hidden=!0,g.setAttribute("aria-expanded","false"),i.setAttribute("aria-expanded","false"),S&&i.focus())}function R(S){v(!0),e(S)}function G(){const S=g.value.trim().toLocaleLowerCase().split(/\s+/).filter(Boolean),I=b.filter(d=>S.every(y=>[d.name,d.project,d.branch].some(j=>j?.toLocaleLowerCase().includes(y)))),W=I.findIndex(d=>d.ws===k);W>0&&I.unshift(...I.splice(W,1)),A=I.map((d,y)=>{const j=o("div","workspace-option");j.id=`workspace-option-${y}`,j.dataset.ws=d.ws,j.setAttribute("role","option"),j.setAttribute("aria-selected",String(d.ws===k));const N=hn(d);j.title=d.branch?`${N} · ${d.branch}`:N;const M=o("span","workspace-check");return d.ws===k&&(M.innerHTML=B("check",13)),j.append(M,o("span","ell",N)),d.branch&&j.append(o("span","ell workspace-branch",d.branch)),j.addEventListener("pointerdown",q=>q.preventDefault()),j.addEventListener("click",()=>R(d.ws)),j}),u.replaceChildren(...A),w.hidden=A.length>0;const _=I.findIndex(d=>d.ws===E);z(_>=0?_:0)}function V(){i.disabled||(t(),g.value="",E=k,l.hidden=s.hidden=!1,i.setAttribute("aria-expanded","true"),g.setAttribute("aria-expanded","true"),G(),u.scrollTop=0,g.focus({preventScroll:!0}))}return i.onclick=()=>l.hidden?V():v(!0),i.onkeydown=S=>{S.key!=="ArrowDown"&&S.key!=="ArrowUp"||(S.preventDefault(),l.hidden&&V())},s.onclick=()=>v(!0),n.addEventListener("focusout",S=>{n.contains(S.relatedTarget)||v()}),g.oninput=()=>{E=null,G(),u.scrollTop=0},g.onkeydown=S=>{if(!(S.isComposing||S.keyCode===229)){if(S.key==="Escape")S.preventDefault(),v(!0);else if(S.key==="Enter")S.preventDefault(),E!==null&&R(E);else if((S.key==="ArrowDown"||S.key==="ArrowUp")&&A.length){S.preventDefault();const W=A.findIndex(_=>_.dataset.ws===E)+(S.key==="ArrowDown"?1:-1);z(Math.max(0,Math.min(A.length-1,W)),!0)}}},{node:n,close:v,sync(S,I){const W=b!==S||k!==I;b=S,k=I;const _=S.find(d=>d.ws===I);a.textContent=_?hn(_):r(S.length?"panelChooseWorkspace":"panelNoWorkspace"),i.title=_?.branch?`${a.textContent} · ${_.branch}`:a.textContent,i.disabled=b.length<=1,i.disabled?v():W&&!l.hidden&&G()}}}const Ca=`/* Fishbone UI tokens, v1. Load first in every Fishbone html panel (copy this file into the plugin;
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
`,Ae=(e,t,n)=>orca.plugin.request(e,t,n),ft=e=>Promise.resolve(orca.storage.get(e)).catch(()=>{}),ot=(e,t)=>{Promise.resolve(orca.storage.set(e,t)).catch(()=>{})};let ae=[],fe=[];const Xe=new Map;let ce=await Cn(orca),H=null,Ze=!1,De="list",be=!1,Le=null,Pn="",Pt=!1,st=await ft("home:othersOpen")===!0;const yt=await ft("home:later");let Se=yt&&typeof yt=="object"?yt:{};const jt=await ft("home:ignoredReviews");let lt=jt&&typeof jt=="object"?jt:{};const Bn=({ws:e,slug:t})=>JSON.stringify([e,t]),Hn=({state:e})=>JSON.stringify(e.reasons),Aa=e=>lt[Bn(e)]===Hn(e);let K=null,Ve=null;const Fn=10*6e4;let Wn=0,pe=null;const $n=o("style");$n.textContent=`${Ca}
${ta}`;document.head.append($n);const Rn=o("header","top"),Un=o("div","lockup"),Bt=o("img","logo");Bt.src="./branding/ordesign/icon.png";Bt.alt="";const Kn=o("h1","wm");Kn.textContent=r("panelAppName");const Ht=Sa(e=>{Ze=!0,Rt(e)},()=>Pe.close()),we=o("button","ib");we.type="button";we.innerHTML=B("gear",16);we.title=r("panelSettings");we.setAttribute("aria-label",r("panelSettings"));we.setAttribute("aria-haspopup","menu");we.setAttribute("aria-expanded","false");const je=o("button","ib");je.type="button";je.onclick=()=>ni("designsList",ce.designsList==="grid"?"list":"grid");const le=o("button","btn pri sm new");le.type="button";le.innerHTML=`${B("plus",14)}`;le.append(r("panelNew"));le.title=r("panelNewDesign");const Gn=o("div","ctl");Gn.append(we);Un.append(Bt,Kn,Gn);const Vn=o("div","context"),re=o("button","mi workspace-tools");re.type="button";re.setAttribute("role","menuitem");re.tabIndex=-1;re.hidden=!0;re.title=r("setUpdateToolsHint");re.innerHTML=B("refresh",13);const Qn=o("span","mi-label",r("setUpdateTools"));re.append(Qn);const ct=o("div","tools-status");ct.setAttribute("role","status");const Ke=new Map;Vn.append(Ht.node);Rn.append(Un,Vn);const he=o("div","bannerhost"),Oe=o("div","error");Oe.setAttribute("role","alert");const xe=o("div","notice tone");xe.hidden=!0;xe.setAttribute("role","alert");const Yn=o("span","noticeicon"),Xn=o("div","body"),Zn=o("span","msg"),Je=o("button","btn raised sm");Je.type="button";Je.insertAdjacentHTML("afterbegin",B("refresh",14));Je.append(r("retry"));Je.addEventListener("click",()=>{de()});Xn.append(Zn,Je);xe.append(Yn,Xn);const Ce=o("p","updated foot");Ce.hidden=!0;const Jn=o("span");Ce.insertAdjacentHTML("afterbegin",B("clock",12));Ce.append(Jn);const Pe=ja({settings:()=>ce,change:ni,anchor:we,toolsButton:re,toolsStatus:ct,projectSkillWorkspace:()=>ae.some(e=>e.ws===H&&!e.remote)?H:null,readSkillStatus:e=>orca.plugin.request("wd.skillStatus",e),installSkill:e=>orca.plugin.request("wd.installSkill",e)}),oe=ea({request:Ae,settings:()=>ce,workspace:()=>H,workspaceCount:()=>ae.length,knownSlugs:e=>fe.filter(t=>t.ws===e).map(t=>t.slug),beginStart:ve,started({ws:e,brief:t,known:n,agent:i,start:a,creation:s}){a===Wn&&(Ma(e,t,s?.known??n,i),De="list",X(),le.focus(),s&&ce.openCanvasOnCreate&&(pe={ws:e,creation:s,until:Date.now()+Fn,controller:new AbortController},de()))},imported:()=>de()}),ye=va({async open(e,t){const{ws:n,slug:i}=e;await orca.plugin.request("dc.open",{ws:n,slug:i,...t})},ignore(e){lt={...lt,[Bn(e)]:Hn(e)},ot("home:ignoredReviews",lt),X()},toggleOthers(){st=!st,ot("home:othersOpen",st),X()},later(){const e=gt();e&&(Se={...Se,[e.ws]:zt(e)},ot("home:later",Se),X())},filterChanged(e){Pn=e,X()},showAll(){Pt=!0,X()}},{newButton:le,layoutButton:je}),Ge=o("div","firstrun"),Qe=o("section","card composercard");Qe.setAttribute("aria-label",r("panelNewDesign"));const Ft=o("div","st");Ft.insertAdjacentHTML("afterbegin",B("filePlus",14));const Be=o("button","btn ghost sm cancel");Be.type="button";Be.textContent=r("panelCancel");Be.title=r("panelBackToDesigns");const ei=o("span","push");ei.append(Be);Ft.append(o("h2","",r("panelNewDesign")),ei);Qe.append(Ft,oe.node);const Ne=o("div","composescreen"),Wt=o("p","remotenote",r("panelRemoteUnsupported"));Wt.hidden=!0;document.getElementById("designView").append(Rn,Pe.node,xe,he,Oe,Ge,ye.node,Ce,Ne,Wt);const gt=()=>H?Xe.get(H)??null:null,$t=()=>fe.filter(e=>!H||e.ws===H);function _e(){Ve&&clearTimeout(Ve),Ve=null,K=null}function Ma(e,t,n,i){_e(),K={ws:e,known:new Set(n),brief:t,agent:i,at:Date.now(),sawWorking:!1},Ve=setTimeout(()=>{_e(),X()},Fn),Ve.unref?.()}function ve(){return pe?.controller.abort(),pe=null,++Wn}async function Ta(){const e=pe;if(!e)return;const{ws:t,creation:n,until:i,controller:{signal:a}}=e;if(H!==t||!ce.openCanvasOnCreate||Date.now()>=i){ve();return}let s=null;try{if({slug:s}=await orca.plugin.request("dc.createdPreview",{ws:t,creation:n},{signal:a}),!s||pe!==e||Date.now()>=i)return;(await orca.plugin.request("dc.createdPreview",{ws:t,creation:n,openSlug:s},{signal:a})).slug&&pe===e&&(pe=null)}catch(l){s&&pe===e&&(pe=null,Oe.textContent=r("panelOpenFailed",{title:s,reason:me(l)}))}}const qe=new Map,La=15e3;function Ea(e){if(qe.get(e)?.pending)return;pe?.ws===e&&ve();const t={pending:!0,failed:!1};qe.set(e,t),Mt();const n=i=>{clearTimeout(t.timer),qe.get(e)===t&&(t.pending=!1,t.failed=i,Mt())};Ae("dc.stop",{ws:e}).then(i=>{i.blocked&&(t.elsewhere=i.workspace??""),i.stopped?(t.timer=setTimeout(()=>n(!1),La),t.timer.unref?.()):n(!0)}).catch(()=>n(!0))}function _a(e){if(K){if(e&&Dn(e)){_e();return}e?.agent.state==="working"?K.sawWorking=!0:e&&(K.sawWorking||e.agent.state==="done"&&e.agent.since!==null&&e.agent.since>=K.at)&&_e(),K&&fe.some(t=>t.ws===K.ws&&t.updatedAt>K.at)&&_e()}}function Mt(){const e=gt();K&&K.ws===H&&_a(e);const t=e!==null&&e.drawing!==null&&qt(e)?.state==="working";if(K&&K.ws===H&&!t){const n=String(K.at);if(he.firstElementChild instanceof HTMLElement&&he.firstElementChild.dataset.sent===n)return;const i=o("section","card working sent");i.dataset.sent=n,i.setAttribute("aria-label",r("panelWorking"));const a=o("div","wk"),s=o("p","say");s.setAttribute("role","status"),s.append(r("panelStarted"));const l=o("q","",K.brief);l.title=K.brief,s.append(l),a.append(s),i.append(Nt(ut(),r("panelSentTo",{agent:K.agent})),a),he.replaceChildren(i);return}if(!e){he.replaceChildren();return}zi(he,{status:e,designs:$t(),now:Date.now(),stop:qe.get(e.ws)},{open:n=>{za(n)},stop:()=>Ea(e.ws)})}const Da=()=>{const e=gt();return e!==null&&Se[e.ws]===zt(e)};function Oa(){const e=Object.entries(Se).filter(([t,n])=>!Xe.has(t)||zt(Xe.get(t))===n);e.length!==Object.keys(Se).length&&(Se=Object.fromEntries(e),ot("home:later",Se))}async function za(e){const t=$t().find(n=>n.slug===e);Oe.textContent="";try{await Ae("dc.open",{ws:t?.ws??H,slug:e})}catch(n){Oe.textContent=r("panelOpenFailed",{title:t?.title??e,reason:me(n)})}}const St=new Set,Ie=()=>ae.some(e=>e.ws===H&&e.remote===!0);function Tt(){const e=H&&be&&!Ie()?Ke.get(H):void 0;re.hidden=!be||!H||Ie(),re.disabled=re.hidden||!!e?.busy,re.setAttribute("aria-busy",String(!!e?.busy)),Qn.textContent=e?.busy?r("setUpdatingTools"):r("setUpdateTools"),ct.textContent=e?.text??"",ct.classList.toggle("failed",!!e?.error)}re.onclick=async()=>{const e=H;if(!(!e||re.disabled||Ie()||Ke.get(e)?.busy)){Ke.set(e,{busy:!0,error:!1,text:r("setCheckingTools")}),Tt();try{const{updated:t,current:n,failed:i}=await orca.plugin.request("wd.tools",{ws:e,scope:"workspace"}),a=[],s=r("setToolsListSeparator");t.length&&a.push(r("setToolsUpdated",{items:t.join(s)})),n.length&&a.push(r("setToolsCurrent",{items:n.join(s)})),i.length&&a.push(r("setToolsFailed",{items:i.join(r("setToolsErrorSeparator"))})),Ke.set(e,{busy:!1,error:i.length>0,text:a.join(" · ")||r("setToolsMissing")})}catch(t){Ke.set(e,{busy:!1,error:!0,text:r("setToolsFailed",{items:me(t)})})}finally{H===e&&Tt()}}};function Na(){const e=H;!e||St.has(e)||Ie()||(St.add(e),Ae("dc.watch",{ws:e}).catch(()=>St.delete(e)))}function qa(){be&&!ae.some(e=>e.ws===H)&&(H=ae.length===1?ae[0].ws:null),Ht.sync(ae,H),Tt(),Pe.workspaceChanged()}function ti(){return{designs:fe,workspaces:ae,chosen:H,drawing:gt()?.drawing??null,layout:ce.designsList,showOthers:ce.showOtherWorkspaces,othersOpen:st,filter:Pn,showAll:Pt,later:Da(),ignored:Aa}}function X(){if(document.documentElement.style.setProperty("--oc-pin",Si(ce.pinColor)),qa(),!be){for(const l of[he,ye.node,Ge,Ne])l.hidden=!0;return}Oa();const e=Ie();Wt.hidden=!e,je.hidden=le.hidden=e;const t=ce.designsList==="grid";if(je.innerHTML=B(t?"list":"grid",15),je.title=r(t?"panelSwitchList":"panelSwitchGrid"),je.setAttribute("aria-label",je.title),e){oe.visible(!1),le.setAttribute("aria-pressed","false");for(const l of[he,ye.node,Ge,Ne])l.hidden=!0;Lt(!0);return}Na();const n=ti(),i=ye.isEmpty(n),a=De==="compose"&&!i;oe.visible(a||i);const s=a?Ne:Ge;Qe.parentElement!==s&&s.append(Qe),Be.hidden=!a,Ge.hidden=a||!i,Ne.hidden=!a,ye.node.hidden=a,a||(Mt(),ye.render(n)),he.hidden=a,Lt(a||i),le.setAttribute("aria-pressed",String(a)),ya([xe,he.firstElementChild,Qe,...ye.node.children,Ce])}const mn=()=>!xe.hidden&&Le!==null;function Lt(e=!1){const t=$t(),n=t.length>0?mn()?Le:Math.max(...t.map(i=>i.updatedAt)):null;Ce.hidden=e||!be||n===null,Ce.classList.toggle("warn",mn()),!Ce.hidden&&n!==null&&(Jn.textContent=r("panelUpdated",{when:Et(n)}))}function ni(e,t){ce={...ce,[e]:t},ji(orca,e,t),ii()}function ii(){!ce.openCanvasOnCreate&&pe&&ve(),oe.settingsChanged(),Pe.sync(),X()}we.addEventListener("click",()=>{Ht.close(),Pe.toggle()});le.addEventListener("click",()=>{Pe.close(),De!=="compose"&&(ve(),De="compose",X()),oe.focus(),oe.agentsChanged()});Be.addEventListener("click",()=>{ve(),De="list",X(),le.focus()});Ne.addEventListener("keydown",e=>{e.isComposing||e.keyCode===229||e.key==="Escape"&&(e.preventDefault(),ve(),De="list",X(),le.focus())});function Rt(e){H!==(e||null)&&ve(),H=e||null,K&&K.ws!==H&&_e(),Pt=!1,Oe.textContent="",X(),oe.workspaceChanged()}let Ye=!1;async function Ut(){let e=null;try{({ws:e}=await Ae("dc.focused",{}))}catch{return}if(!(!e||e===H)){if(!ae.some(t=>t.ws===e)&&(Ye=!1,await de(),!ae.some(t=>t.ws===e))){Ye=!0;return}Ye=!1,Rt(e)}}async function Ia(){const e=Ze;Ze=!1,e||await Ut()}function Kt(){Ze||Ut(),be&&Date.now()-(Le??0)>Pa&&de()}let dt=null;const Pa=1e3;async function Ba(){try{const{worker:e}=await Ae("dc.ping",{},{timeoutMs:8e3});dt!==null&&e!==dt&&await de()}catch{}}let Ct=!1,At=!1;async function de(){if(Ct){At=!0;return}Ct=!0;try{do At=!1,await Ha();while(At)}finally{Ct=!1}Ye&&!Ze&&await Ut()}async function Ha(){let e;try{e=await Ae("dc.home",{})}catch(t){const n=Le!==null;xe.dataset.tone=n?"warning":"danger",Yn.innerHTML=B(n?"alert":"octagon",14),Zn.textContent=Le!==null?r("panelStale",{time:new Intl.DateTimeFormat("en",{hour:"numeric",minute:"2-digit"}).format(Le)}):r("panelLoadFailed",{error:On(me(t))}),xe.hidden=!1,be&&X();return}xe.hidden=!0,Le=Date.now(),dt=e.worker??dt,ae=e.workspaces,fe=e.designs;for(const t of ae)Xe.set(t.ws,t.status);sa(fe),be=!0,K&&fe.some(t=>t.ws===K.ws&&!K.known.has(t.slug))&&_e(),X(),oe.workspaceChanged(),await Ta()}async function Fa(){try{const{ws:t}=await Ae("dc.focused",{});if(t)return t}catch{}const e=await orca.storage.get("home:lastWs").catch(()=>null);return typeof e=="string"?e:null}document.body.addEventListener("dragover",e=>{Array.from(e.dataTransfer?.types??[]).includes("Files")&&(e.preventDefault(),document.body.classList.add("drop"))});document.body.addEventListener("dragleave",()=>document.body.classList.remove("drop"));document.body.addEventListener("drop",e=>{e.preventDefault(),document.body.classList.remove("drop");const t=Array.from(e.dataTransfer?.files??[]);if(t.length===0)return;if(Ie()){Oe.textContent=r("panelRemoteUnsupported");return}const n=t.find(i=>/\.zip$/i.test(i.name))??null;n?oe.importZip(n):oe.fail(r("dropZipOnly"))});H=await Fa();X();await de();oe.workspaceChanged();be&&ye.isEmpty(ti())&&oe.focus();async function ai(e){if(!e.startsWith("pendingNew:")||await ft(e)!==!0)return;const t=e.slice(11);ae.some(n=>n.ws===t)&&(Rt(t),await orca.storage.delete(e),le.click())}orca.storage.onDidChange(({key:e})=>{ai(e)});for(const e of ae)ai(`pendingNew:${e.ws}`);const Wa=300,$a=1500;let Ue=null,bn=0;function Ra(){const e=Date.now();Ue?clearTimeout(Ue):bn=e;const t=Math.max(0,Math.min(Wa,bn+$a-e));Ue=setTimeout(()=>{Ue=null,de()},t),Ue.unref?.()}orca.plugin.on("dc.changed",Ra);orca.plugin.on("dc.ready",()=>{de()});orca.plugin.on("dc.workspaces",()=>{Ye=!0,de()});orca.plugin.on("dc.status",({ws:e,status:t})=>{Xe.set(e,t),qt(t)?.state!=="working"&&(clearTimeout(qe.get(e)?.timer),qe.delete(e));const n=new Map(t.designs.map(i=>[i.slug,i.state]));fe=fe.map(i=>i.ws===e&&n.has(i.slug)?{...i,state:n.get(i.slug)}:i),X()});orca.plugin.on("dc.state",({ws:e,slug:t,state:n})=>{fe=fe.map(i=>i.ws===e&&i.slug===t?{...i,state:n}:i),X()});orca.settings?.onDidChange?.(()=>{Cn(orca).then(e=>{ce=e,ii()})});orca.on("workspace.created",()=>{de()});orca.on("workspace.removed",({workspaceId:e,workspaceListId:t})=>{H===(t??e)&&ve(),de()});orca.on("workspace.changed",({context:e})=>{(!e||ae.some(t=>t.ws===e.workspaceId&&t.ws!==H))&&ve(),Ia(),oe.agentsChanged()});orca.on("agent.status.changed",()=>oe.agentsChanged());document.addEventListener("visibilitychange",()=>{document.visibilityState==="visible"&&Kt()});window.addEventListener("focus",Kt);new IntersectionObserver(e=>{e.some(t=>t.isIntersecting)&&Kt()}).observe(document.body);let Ua=0;const Ka=setInterval(()=>{!be||De!=="list"||(++Ua%2===0?X():Lt(),pe&&de(),Ba())},15e3);Ka.unref?.();
