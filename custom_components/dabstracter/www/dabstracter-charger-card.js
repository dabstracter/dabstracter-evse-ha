var rt=globalThis,at=rt.ShadowRoot&&(rt.ShadyCSS===void 0||rt.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,mt=Symbol(),zt=new WeakMap,F=class{constructor(s,t,e){if(this._$cssResult$=!0,e!==mt)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=s,this.t=t}get styleSheet(){let s=this.o,t=this.t;if(at&&s===void 0){let e=t!==void 0&&t.length===1;e&&(s=zt.get(t)),s===void 0&&((this.o=s=new CSSStyleSheet).replaceSync(this.cssText),e&&zt.set(t,s))}return s}toString(){return this.cssText}},M=r=>new F(typeof r=="string"?r:r+"",void 0,mt),V=(r,...s)=>{let t=r.length===1?r[0]:s.reduce((e,i,n)=>e+(a=>{if(a._$cssResult$===!0)return a.cssText;if(typeof a=="number")return a;throw Error("Value passed to 'css' function must be a 'css' function result: "+a+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+r[n+1],r[0]);return new F(t,r,mt)},Tt=(r,s)=>{if(at)r.adoptedStyleSheets=s.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(let t of s){let e=document.createElement("style"),i=rt.litNonce;i!==void 0&&e.setAttribute("nonce",i),e.textContent=t.cssText,r.appendChild(e)}},gt=at?r=>r:r=>r instanceof CSSStyleSheet?(s=>{let t="";for(let e of s.cssRules)t+=e.cssText;return M(t)})(r):r;var{is:te,defineProperty:ee,getOwnPropertyDescriptor:se,getOwnPropertyNames:ie,getOwnPropertySymbols:ne,getPrototypeOf:re}=Object,ot=globalThis,Mt=ot.trustedTypes,ae=Mt?Mt.emptyScript:"",oe=ot.reactiveElementPolyfillSupport,W=(r,s)=>r,ft={toAttribute(r,s){switch(s){case Boolean:r=r?ae:null;break;case Object:case Array:r=r==null?r:JSON.stringify(r)}return r},fromAttribute(r,s){let t=r;switch(s){case Boolean:t=r!==null;break;case Number:t=r===null?null:Number(r);break;case Object:case Array:try{t=JSON.parse(r)}catch{t=null}}return t}},Pt=(r,s)=>!te(r,s),Rt={attribute:!0,type:String,converter:ft,reflect:!1,useDefault:!1,hasChanged:Pt};Symbol.metadata??=Symbol("metadata"),ot.litPropertyMetadata??=new WeakMap;var R=class extends HTMLElement{static addInitializer(s){this._$Ei(),(this.l??=[]).push(s)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(s,t=Rt){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(s)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(s,t),!t.noAccessor){let e=Symbol(),i=this.getPropertyDescriptor(s,e,t);i!==void 0&&ee(this.prototype,s,i)}}static getPropertyDescriptor(s,t,e){let{get:i,set:n}=se(this.prototype,s)??{get(){return this[t]},set(a){this[t]=a}};return{get:i,set(a){let o=i?.call(this);n?.call(this,a),this.requestUpdate(s,o,e)},configurable:!0,enumerable:!0}}static getPropertyOptions(s){return this.elementProperties.get(s)??Rt}static _$Ei(){if(this.hasOwnProperty(W("elementProperties")))return;let s=re(this);s.finalize(),s.l!==void 0&&(this.l=[...s.l]),this.elementProperties=new Map(s.elementProperties)}static finalize(){if(this.hasOwnProperty(W("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(W("properties"))){let t=this.properties,e=[...ie(t),...ne(t)];for(let i of e)this.createProperty(i,t[i])}let s=this[Symbol.metadata];if(s!==null){let t=litPropertyMetadata.get(s);if(t!==void 0)for(let[e,i]of t)this.elementProperties.set(e,i)}this._$Eh=new Map;for(let[t,e]of this.elementProperties){let i=this._$Eu(t,e);i!==void 0&&this._$Eh.set(i,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(s){let t=[];if(Array.isArray(s)){let e=new Set(s.flat(1/0).reverse());for(let i of e)t.unshift(gt(i))}else s!==void 0&&t.push(gt(s));return t}static _$Eu(s,t){let e=t.attribute;return e===!1?void 0:typeof e=="string"?e:typeof s=="string"?s.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(s=>this.enableUpdating=s),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(s=>s(this))}addController(s){(this._$EO??=new Set).add(s),this.renderRoot!==void 0&&this.isConnected&&s.hostConnected?.()}removeController(s){this._$EO?.delete(s)}_$E_(){let s=new Map,t=this.constructor.elementProperties;for(let e of t.keys())this.hasOwnProperty(e)&&(s.set(e,this[e]),delete this[e]);s.size>0&&(this._$Ep=s)}createRenderRoot(){let s=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Tt(s,this.constructor.elementStyles),s}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(s=>s.hostConnected?.())}enableUpdating(s){}disconnectedCallback(){this._$EO?.forEach(s=>s.hostDisconnected?.())}attributeChangedCallback(s,t,e){this._$AK(s,e)}_$ET(s,t){let e=this.constructor.elementProperties.get(s),i=this.constructor._$Eu(s,e);if(i!==void 0&&e.reflect===!0){let n=(e.converter?.toAttribute!==void 0?e.converter:ft).toAttribute(t,e.type);this._$Em=s,n==null?this.removeAttribute(i):this.setAttribute(i,n),this._$Em=null}}_$AK(s,t){let e=this.constructor,i=e._$Eh.get(s);if(i!==void 0&&this._$Em!==i){let n=e.getPropertyOptions(i),a=typeof n.converter=="function"?{fromAttribute:n.converter}:n.converter?.fromAttribute!==void 0?n.converter:ft;this._$Em=i;let o=a.fromAttribute(t,n.type);this[i]=o??this._$Ej?.get(i)??o,this._$Em=null}}requestUpdate(s,t,e,i=!1,n){if(s!==void 0){let a=this.constructor;if(i===!1&&(n=this[s]),e??=a.getPropertyOptions(s),!((e.hasChanged??Pt)(n,t)||e.useDefault&&e.reflect&&n===this._$Ej?.get(s)&&!this.hasAttribute(a._$Eu(s,e))))return;this.C(s,t,e)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(s,t,{useDefault:e,reflect:i,wrapped:n},a){e&&!(this._$Ej??=new Map).has(s)&&(this._$Ej.set(s,a??t??this[s]),n!==!0||a!==void 0)||(this._$AL.has(s)||(this.hasUpdated||e||(t=void 0),this._$AL.set(s,t)),i===!0&&this._$Em!==s&&(this._$Eq??=new Set).add(s))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}let s=this.scheduleUpdate();return s!=null&&await s,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[i,n]of this._$Ep)this[i]=n;this._$Ep=void 0}let e=this.constructor.elementProperties;if(e.size>0)for(let[i,n]of e){let{wrapped:a}=n,o=this[i];a!==!0||this._$AL.has(i)||o===void 0||this.C(i,void 0,n,o)}}let s=!1,t=this._$AL;try{s=this.shouldUpdate(t),s?(this.willUpdate(t),this._$EO?.forEach(e=>e.hostUpdate?.()),this.update(t)):this._$EM()}catch(e){throw s=!1,this._$EM(),e}s&&this._$AE(t)}willUpdate(s){}_$AE(s){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(s)),this.updated(s)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(s){return!0}update(s){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(s){}firstUpdated(s){}};R.elementStyles=[],R.shadowRootOptions={mode:"open"},R[W("elementProperties")]=new Map,R[W("finalized")]=new Map,oe?.({ReactiveElement:R}),(ot.reactiveElementVersions??=[]).push("2.1.2");var yt=globalThis,Ht=r=>r,lt=yt.trustedTypes,Nt=lt?lt.createPolicy("lit-html",{createHTML:r=>r}):void 0,jt="$lit$",P=`lit$${Math.random().toFixed(9).slice(2)}$`,Bt="?"+P,le=`<${Bt}>`,L=document,q=()=>L.createComment(""),G=r=>r===null||typeof r!="object"&&typeof r!="function",kt=Array.isArray,ce=r=>kt(r)||typeof r?.[Symbol.iterator]=="function",bt=`[ 	
\f\r]`,K=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Ot=/-->/g,Lt=/>/g,N=RegExp(`>|${bt}(?:([^\\s"'>=/]+)(${bt}*=${bt}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),It=/'/g,Ut=/"/g,Ft=/^(?:script|style|textarea|title)$/i,At=r=>(s,...t)=>({_$litType$:r,strings:s,values:t}),c=At(1),j=At(2),Ce=At(3),I=Symbol.for("lit-noChange"),d=Symbol.for("lit-nothing"),Dt=new WeakMap,O=L.createTreeWalker(L,129);function Vt(r,s){if(!kt(r)||!r.hasOwnProperty("raw"))throw Error("invalid template strings array");return Nt!==void 0?Nt.createHTML(s):s}var de=(r,s)=>{let t=r.length-1,e=[],i,n=s===2?"<svg>":s===3?"<math>":"",a=K;for(let o=0;o<t;o++){let l=r[o],h,p,u=-1,f=0;for(;f<l.length&&(a.lastIndex=f,p=a.exec(l),p!==null);)f=a.lastIndex,a===K?p[1]==="!--"?a=Ot:p[1]!==void 0?a=Lt:p[2]!==void 0?(Ft.test(p[2])&&(i=RegExp("</"+p[2],"g")),a=N):p[3]!==void 0&&(a=N):a===N?p[0]===">"?(a=i??K,u=-1):p[1]===void 0?u=-2:(u=a.lastIndex-p[2].length,h=p[1],a=p[3]===void 0?N:p[3]==='"'?Ut:It):a===Ut||a===It?a=N:a===Ot||a===Lt?a=K:(a=N,i=void 0);let g=a===N&&r[o+1].startsWith("/>")?" ":"";n+=a===K?l+le:u>=0?(e.push(h),l.slice(0,u)+jt+l.slice(u)+P+g):l+P+(u===-2?o:g)}return[Vt(r,n+(r[t]||"<?>")+(s===2?"</svg>":s===3?"</math>":"")),e]},Y=class r{constructor({strings:s,_$litType$:t},e){let i;this.parts=[];let n=0,a=0,o=s.length-1,l=this.parts,[h,p]=de(s,t);if(this.el=r.createElement(h,e),O.currentNode=this.el.content,t===2||t===3){let u=this.el.content.firstChild;u.replaceWith(...u.childNodes)}for(;(i=O.nextNode())!==null&&l.length<o;){if(i.nodeType===1){if(i.hasAttributes())for(let u of i.getAttributeNames())if(u.endsWith(jt)){let f=p[a++],g=i.getAttribute(u).split(P),v=/([.?@])?(.*)/.exec(f);l.push({type:1,index:n,name:v[2],strings:g,ctor:v[1]==="."?_t:v[1]==="?"?$t:v[1]==="@"?xt:D}),i.removeAttribute(u)}else u.startsWith(P)&&(l.push({type:6,index:n}),i.removeAttribute(u));if(Ft.test(i.tagName)){let u=i.textContent.split(P),f=u.length-1;if(f>0){i.textContent=lt?lt.emptyScript:"";for(let g=0;g<f;g++)i.append(u[g],q()),O.nextNode(),l.push({type:2,index:++n});i.append(u[f],q())}}}else if(i.nodeType===8)if(i.data===Bt)l.push({type:2,index:n});else{let u=-1;for(;(u=i.data.indexOf(P,u+1))!==-1;)l.push({type:7,index:n}),u+=P.length-1}n++}}static createElement(s,t){let e=L.createElement("template");return e.innerHTML=s,e}};function U(r,s,t=r,e){if(s===I)return s;let i=e!==void 0?t._$Co?.[e]:t._$Cl,n=G(s)?void 0:s._$litDirective$;return i?.constructor!==n&&(i?._$AO?.(!1),n===void 0?i=void 0:(i=new n(r),i._$AT(r,t,e)),e!==void 0?(t._$Co??=[])[e]=i:t._$Cl=i),i!==void 0&&(s=U(r,i._$AS(r,s.values),i,e)),s}var vt=class{constructor(s,t){this._$AV=[],this._$AN=void 0,this._$AD=s,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(s){let{el:{content:t},parts:e}=this._$AD,i=(s?.creationScope??L).importNode(t,!0);O.currentNode=i;let n=O.nextNode(),a=0,o=0,l=e[0];for(;l!==void 0;){if(a===l.index){let h;l.type===2?h=new J(n,n.nextSibling,this,s):l.type===1?h=new l.ctor(n,l.name,l.strings,this,s):l.type===6&&(h=new wt(n,this,s)),this._$AV.push(h),l=e[++o]}a!==l?.index&&(n=O.nextNode(),a++)}return O.currentNode=L,i}p(s){let t=0;for(let e of this._$AV)e!==void 0&&(e.strings!==void 0?(e._$AI(s,e,t),t+=e.strings.length-2):e._$AI(s[t])),t++}},J=class r{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(s,t,e,i){this.type=2,this._$AH=d,this._$AN=void 0,this._$AA=s,this._$AB=t,this._$AM=e,this.options=i,this._$Cv=i?.isConnected??!0}get parentNode(){let s=this._$AA.parentNode,t=this._$AM;return t!==void 0&&s?.nodeType===11&&(s=t.parentNode),s}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(s,t=this){s=U(this,s,t),G(s)?s===d||s==null||s===""?(this._$AH!==d&&this._$AR(),this._$AH=d):s!==this._$AH&&s!==I&&this._(s):s._$litType$!==void 0?this.$(s):s.nodeType!==void 0?this.T(s):ce(s)?this.k(s):this._(s)}O(s){return this._$AA.parentNode.insertBefore(s,this._$AB)}T(s){this._$AH!==s&&(this._$AR(),this._$AH=this.O(s))}_(s){this._$AH!==d&&G(this._$AH)?this._$AA.nextSibling.data=s:this.T(L.createTextNode(s)),this._$AH=s}$(s){let{values:t,_$litType$:e}=s,i=typeof e=="number"?this._$AC(s):(e.el===void 0&&(e.el=Y.createElement(Vt(e.h,e.h[0]),this.options)),e);if(this._$AH?._$AD===i)this._$AH.p(t);else{let n=new vt(i,this),a=n.u(this.options);n.p(t),this.T(a),this._$AH=n}}_$AC(s){let t=Dt.get(s.strings);return t===void 0&&Dt.set(s.strings,t=new Y(s)),t}k(s){kt(this._$AH)||(this._$AH=[],this._$AR());let t=this._$AH,e,i=0;for(let n of s)i===t.length?t.push(e=new r(this.O(q()),this.O(q()),this,this.options)):e=t[i],e._$AI(n),i++;i<t.length&&(this._$AR(e&&e._$AB.nextSibling,i),t.length=i)}_$AR(s=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);s!==this._$AB;){let e=Ht(s).nextSibling;Ht(s).remove(),s=e}}setConnected(s){this._$AM===void 0&&(this._$Cv=s,this._$AP?.(s))}},D=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(s,t,e,i,n){this.type=1,this._$AH=d,this._$AN=void 0,this.element=s,this.name=t,this._$AM=i,this.options=n,e.length>2||e[0]!==""||e[1]!==""?(this._$AH=Array(e.length-1).fill(new String),this.strings=e):this._$AH=d}_$AI(s,t=this,e,i){let n=this.strings,a=!1;if(n===void 0)s=U(this,s,t,0),a=!G(s)||s!==this._$AH&&s!==I,a&&(this._$AH=s);else{let o=s,l,h;for(s=n[0],l=0;l<n.length-1;l++)h=U(this,o[e+l],t,l),h===I&&(h=this._$AH[l]),a||=!G(h)||h!==this._$AH[l],h===d?s=d:s!==d&&(s+=(h??"")+n[l+1]),this._$AH[l]=h}a&&!i&&this.j(s)}j(s){s===d?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,s??"")}},_t=class extends D{constructor(){super(...arguments),this.type=3}j(s){this.element[this.name]=s===d?void 0:s}},$t=class extends D{constructor(){super(...arguments),this.type=4}j(s){this.element.toggleAttribute(this.name,!!s&&s!==d)}},xt=class extends D{constructor(s,t,e,i,n){super(s,t,e,i,n),this.type=5}_$AI(s,t=this){if((s=U(this,s,t,0)??d)===I)return;let e=this._$AH,i=s===d&&e!==d||s.capture!==e.capture||s.once!==e.once||s.passive!==e.passive,n=s!==d&&(e===d||i);i&&this.element.removeEventListener(this.name,this,e),n&&this.element.addEventListener(this.name,this,s),this._$AH=s}handleEvent(s){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,s):this._$AH.handleEvent(s)}},wt=class{constructor(s,t,e){this.element=s,this.type=6,this._$AN=void 0,this._$AM=t,this.options=e}get _$AU(){return this._$AM._$AU}_$AI(s){U(this,s)}};var he=yt.litHtmlPolyfillSupport;he?.(Y,J),(yt.litHtmlVersions??=[]).push("3.3.3");var Wt=(r,s,t)=>{let e=t?.renderBefore??s,i=e._$litPart$;if(i===void 0){let n=t?.renderBefore??null;e._$litPart$=i=new J(s.insertBefore(q(),n),n,void 0,t??{})}return i._$AI(r),i};var St=globalThis,C=class extends R{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let s=super.createRenderRoot();return this.renderOptions.renderBefore??=s.firstChild,s}update(s){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(s),this._$Do=Wt(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return I}};C._$litElement$=!0,C.finalized=!0,St.litElementHydrateSupport?.({LitElement:C});var pe=St.litElementPolyfillSupport;pe?.({LitElement:C});(St.litElementVersions??=[]).push("4.2.2");var S={pv:"#facc15",grid:"#3b82f6",house:"#2dd4bf",bat:"#22c55e",exp:"#38bdf8"},dt={en:{import:"From grid",export:"To grid",idle:"Balanced",pv:"Solar",house:"House",battery:"Battery",chg:"charging",dis:"discharging",phases:"Phases",total_in:"Imported",total_out:"Exported",tariff:"Tariff {n}",ok:"Meter OK",stale:"No meter data",unavailable:"P1 meter unavailable",missing:"Pick the DABSTRACTER P1 meter in the card editor.",device:"P1 meter",title:"Title",show_phases:"Show phases",show_totals:"Show import / export totals",updated:"Updated {t} ago",offline:"No connection to the meter \xB7 last data {t} ago",now:"just now",s:"{n} s",m:"{n} min",h:"{h} h {m} min"},hu:{import:"V\xE9telez\xE9s",export:"Bet\xE1pl\xE1l\xE1s",idle:"Egyens\xFAlyban",pv:"Napelem",house:"H\xE1z",battery:"Akku",chg:"t\xF6lt\xE9s",dis:"kis\xFCt\xE9s",phases:"F\xE1zisok",total_in:"V\xE9telezett",total_out:"Bet\xE1pl\xE1lt",tariff:"{n}. tarifa",ok:"M\xE9r\u0151 rendben",stale:"Nincs m\xE9r\u0151-adat",unavailable:"A P1 m\xE9r\u0151 nem el\xE9rhet\u0151",missing:"V\xE1laszd ki a DABSTRACTER P1 m\xE9r\u0151t a k\xE1rtya-szerkeszt\u0151ben.",device:"P1 m\xE9r\u0151",title:"C\xEDm",show_phases:"F\xE1zisok mutat\xE1sa",show_totals:"V\xE9telezett / bet\xE1pl\xE1lt \xF6sszesen mutat\xE1sa",updated:"Friss\xEDtve {t}",offline:"Nincs kapcsolat a m\xE9r\u0151vel \xB7 utols\xF3 adat {t}",now:"most",s:"{n} mp-e",m:"{n} perce",h:"{h} \xF3 {m} perce"}};function qt(r){return(r?.locale?.language||r?.language||"en").startsWith("hu")?"hu":"en"}function ue(r,s,t,e,i){return Object.values(r.entities||{}).find(n=>n.device_id===s&&n.platform==="dabstracter"&&n.translation_key===e&&n.entity_id.startsWith(t+".")&&(!i||n.entity_id.endsWith(i)))?.entity_id}function Kt(r){return Object.values(r.entities||{}).find(s=>s.platform==="dabstracter"&&s.translation_key==="meter_ok"&&s.device_id)?.device_id}var me=r=>{if(!r||r.state===""||r.state==="unknown"||r.state==="unavailable")return null;let s=Number(r.state);return Number.isFinite(s)?s:null};function X(r,s){return Math.abs(r)>=1e3?`${(r/1e3).toLocaleString(s,{minimumFractionDigits:1,maximumFractionDigits:1})} kW`:`${Math.round(r)} W`}var Z=class extends C{constructor(){super(...arguments);this._link=null;this._tick=0;this._ents={ph:[]};this._linkAt=0;this._clock=0}static getConfigElement(){return document.createElement("dabstracter-p1-card-editor")}static getStubConfig(t){return{device_id:Kt(t)}}setConfig(t){if(!t)throw new Error("Invalid configuration");this._config={show_phases:!0,show_totals:!0,...t}}getCardSize(){return 5}getGridOptions(){return{columns:12,min_columns:6,rows:"auto"}}connectedCallback(){super.connectedCallback(),this._clock=window.setInterval(()=>{this._tick++,this._fetchLink()},5e3)}disconnectedCallback(){super.disconnectedCallback(),clearInterval(this._clock)}willUpdate(t){if((t.has("hass")||t.has("_config"))&&this.hass&&this._config){let e=this._config.device_id||Kt(this.hass);if(this._deviceId=e,!e){this._ents={ph:[]};return}let i=(n,a,o)=>ue(this.hass,e,n,a,o);this._ents={grid:i("sensor","grid_power"),pv:i("sensor","pv_power"),house:i("sensor","house_power"),battery:i("sensor","battery_power"),soc:i("sensor","battery_soc"),ok:i("binary_sensor","meter_ok"),tariff:i("sensor","tariff"),imp:i("sensor","energy_import"),exp:i("sensor","energy_export"),ph:[1,2,3].map(n=>({p:i("sensor","power_phase",`_l${n}`),a:i("sensor","current_phase",`_l${n}`),v:i("sensor","voltage_phase",`_l${n}`)}))},this._linkAt||this._fetchLink()}}async _fetchLink(){if(!(!this.hass?.connection||!this._deviceId||Date.now()-this._linkAt<9e3)){this._linkAt=Date.now();try{let t=await this.hass.connection.sendMessagePromise({type:"dabstracter/status",device_id:this._deviceId});this._link={ok:!!t.ok,last:t.last_update?Date.parse(t.last_update):null}}catch{this._link=null}}}t(t,e={}){let i=dt[qt(this.hass)][t]??dt.en[t]??t;for(let[n,a]of Object.entries(e))i=i.replace(`{${n}}`,String(a));return i}st(t){return t?this.hass?.states[t]:void 0}n(t){return me(this.st(t))}_ago(t){let e=Math.max(0,Math.round((Date.now()-t)/1e3));return e<3?this.t("now"):e<60?this.t("s",{n:e}):e<3600?this.t("m",{n:Math.floor(e/60)}):this.t("h",{h:Math.floor(e/3600),m:Math.floor(e%3600/60)})}render(){if(!this.hass||!this._config)return d;let t=this.st(this._ents.grid);if(!t)return c`<ha-card><div class="msg">${this.t("missing")}</div></ha-card>`;let e=this.hass.locale?.language||"en",i=t.state==="unavailable",n=this.st(this._ents.ok),a=n?n.state==="on":!i,o=this.n(this._ents.grid),l=o==null?"":o>20?"imp":o<-20?"exp":"idle",[h,p]=o==null?["\u2014",""]:X(Math.abs(o),e).split(" "),u=i?this.t("unavailable"):a?l==="imp"?this.t("import"):l==="exp"?this.t("export"):this.t("idle"):this.t("stale"),f=this.n(this._ents.tariff),g=this._link&&!this._link.ok;return c`<ha-card class="${l}">
      ${this._config.title?c`<div class="title">${this._config.title}</div>`:d}
      <div class="hero">
        <div class="hst"><span class="dot ${i||!a?"flt":l}"></span><span>${u}</span>
          ${f!=null?c`<span class="chip">${this.t("tariff",{n:f})}</span>`:d}</div>
        <div class="hpow"><span class="arrow">${l==="imp"?"\u2193":l==="exp"?"\u2191":""}</span>${h}<small>${p}</small></div>
        ${this._gauge(o)}
      </div>
      ${this._tiles(e)}
      ${this._config.show_phases!==!1?this._phases(e):d}
      ${this._config.show_totals!==!1?this._totals(e):d}
      ${this._footer(!!g)}
    </ha-card>`}_gauge(t){if(t==null)return d;let i=(this._ents.ph.filter(o=>o.p).length||1)*230*25,n=Math.min(1,Math.abs(t)/i)*50,a=t>0?50-n:50;return c`<div class="gauge" aria-hidden="true">
      <i style="left:${a}%;width:${n}%;background:${t>0?S.grid:S.exp}"></i><b></b></div>
      <div class="glbl"><span>${this.t("import")}</span><span>${this.t("export")}</span></div>`}_tiles(t){let e=this.n(this._ents.pv),i=this.n(this._ents.house),n=this.n(this._ents.battery),a=this.n(this._ents.soc),o=[];if(this._ents.pv&&o.push(this._tile("\u2600\uFE0F",this.t("pv"),e==null?"\u2014":X(e,t),S.pv,(e??0)>10)),this._ents.house&&o.push(this._tile("\u{1F3E0}",this.t("house"),i==null?"\u2014":X(i,t),S.house,(i??0)>10)),this._ents.battery||this._ents.soc){let l=n==null||Math.abs(n)<10?"":n<0?this.t("chg"):this.t("dis"),h=n==null?"\u2014":X(Math.abs(n),t);o.push(this._tile("\u{1F50B}",`${this.t("battery")}${a!=null?` ${Math.round(a)} %`:""}`,h,S.bat,Math.abs(n??0)>10,l,a))}return o.length?c`<div class="tiles">${o}</div>`:d}_tile(t,e,i,n,a,o="",l=null){return c`<div class="tile ${a?"on":""}" style="--c:${n}">
      <div class="tl"><span>${t}</span>${e}</div>
      <div class="tv">${i}</div>
      ${o?c`<div class="ts">${o}</div>`:d}
      ${l!=null?c`<div class="soc"><i style="width:${Math.max(0,Math.min(100,l))}%"></i></div>`:d}
    </div>`}_phases(t){let e=this._ents.ph.map((n,a)=>({i:a,w:this.n(n.p),a:this.n(n.a),v:this.n(n.v),has:!!(n.p||n.a||n.v)})).filter(n=>n.has);if(!e.length)return d;let i=Math.max(230*16,...e.map(n=>Math.abs(n.w??0)));return c`<div class="sec">
      <div class="h2">${this.t("phases")}</div>
      ${e.map(n=>{let a=n.w??0,o=Math.abs(a)/i*100,l=[n.a!=null?`${n.a.toLocaleString(t,{maximumFractionDigits:1})} A`:"",n.v!=null?`${Math.round(n.v)} V`:""].filter(Boolean).join(" \xB7 ");return c`<div class="ph">
          <span class="phn">L${n.i+1}</span>
          <div class="phb"><i style="width:${o}%;background:${a<0?S.exp:S.grid}"></i></div>
          <span class="phw">${n.w==null?"\u2014":`${a<0?"\u2191 ":""}${X(Math.abs(a),t)}`}</span>
          <span class="phm">${l}</span>
        </div>`})}
    </div>`}_totals(t){let e=this.n(this._ents.imp),i=this.n(this._ents.exp);if(e==null&&i==null)return d;let n=a=>a==null?"\u2014":a.toLocaleString(t,{maximumFractionDigits:0});return c`<div class="sec stats">
      <div class="stt"><span><i style="background:${S.grid}"></i>${this.t("total_in")}</span><b>${n(e)}<small> kWh</small></b></div>
      <div class="stt"><span><i style="background:${S.exp}"></i>${this.t("total_out")}</span><b>${n(i)}<small> kWh</small></b></div>
    </div>`}_footer(t){if(this._tick,!this._link||this._link.last==null)return d;let e=this._ago(this._link.last);return t?c`<div class="foot err">${this.t("offline",{t:e})}</div>`:c`<div class="foot">${this.t("updated",{t:e})}</div>`}};Z.properties={hass:{attribute:!1},_config:{state:!0},_link:{state:!0},_tick:{state:!0}},Z.styles=V`
    :host { --dab-accent: var(--primary-color, #38bdf8); }
    ha-card { display: block; padding: 16px; overflow: hidden; position: relative; }
    ha-card::before { content: ""; position: absolute; inset: 0 0 auto 0; height: 110px; pointer-events: none; opacity: .5;
      background: radial-gradient(120% 100% at 50% 0%, color-mix(in srgb, var(--glow, transparent) 22%, transparent), transparent 70%); }
    ha-card.imp { --glow: ${M(S.grid)}; }
    ha-card.exp { --glow: ${M(S.exp)}; }
    .title { font-size: 1.1rem; font-weight: 700; margin-bottom: 8px; position: relative; }
    .msg { padding: 8px; color: var(--secondary-text-color); }
    .hero { text-align: center; position: relative; }
    .hst { display: flex; align-items: center; justify-content: center; gap: 8px; font-weight: 700; flex-wrap: wrap; }
    .dot { width: 10px; height: 10px; border-radius: 50%; background: var(--secondary-text-color); }
    .dot.imp { background: ${M(S.grid)}; }
    .dot.exp { background: ${M(S.exp)}; animation: pulse 1.8s infinite; }
    .dot.idle { background: #10b981; }
    .dot.flt { background: var(--error-color, #ef4444); }
    @keyframes pulse { 0% { box-shadow: 0 0 0 0 rgba(56,189,248,.6); } 70% { box-shadow: 0 0 0 9px rgba(56,189,248,0); } 100% { box-shadow: 0 0 0 0 rgba(56,189,248,0); } }
    .chip { font-size: .72rem; font-weight: 700; padding: 2px 8px; border-radius: 999px; border: 1px solid var(--divider-color); color: var(--secondary-text-color); }
    .hpow { font-size: 2.6rem; font-weight: 800; line-height: 1.1; margin-top: 4px; font-variant-numeric: tabular-nums; }
    .hpow small { font-size: 1.1rem; font-weight: 700; color: var(--secondary-text-color); margin-left: 4px; }
    .arrow { font-size: 1.6rem; margin-right: 6px; vertical-align: 6px; }
    ha-card.imp .arrow { color: ${M(S.grid)}; }
    ha-card.exp .arrow { color: ${M(S.exp)}; }
    .gauge { position: relative; height: 8px; margin: 12px 4px 0; border-radius: 999px; background: rgba(128,128,128,.16); overflow: hidden; }
    .gauge i { position: absolute; top: 0; bottom: 0; border-radius: 999px; transition: left .6s, width .6s; }
    .gauge b { position: absolute; left: 50%; top: -2px; bottom: -2px; width: 2px; margin-left: -1px; background: var(--primary-text-color); opacity: .35; }
    .glbl { display: flex; justify-content: space-between; margin: 3px 4px 0; font-size: .7rem; color: var(--secondary-text-color); }
    .tiles { display: grid; grid-template-columns: repeat(auto-fit, minmax(0, 1fr)); gap: 8px; margin-top: 14px; }
    .tile { padding: 10px; border-radius: 14px; border: 1px solid var(--divider-color); background: rgba(128,128,128,.05); min-width: 0; }
    .tile.on { border-color: color-mix(in srgb, var(--c) 55%, transparent); background: color-mix(in srgb, var(--c) 9%, transparent); }
    .tl { display: flex; gap: 5px; align-items: center; font-size: .75rem; color: var(--secondary-text-color); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .tv { font-size: 1.15rem; font-weight: 800; margin-top: 2px; font-variant-numeric: tabular-nums; }
    .ts { font-size: .7rem; color: var(--c); font-weight: 600; }
    .soc { height: 4px; border-radius: 999px; background: rgba(128,128,128,.2); margin-top: 6px; overflow: hidden; }
    .soc i { display: block; height: 100%; background: var(--c); border-radius: 999px; }
    .sec { margin-top: 14px; padding-top: 12px; border-top: 1px solid var(--divider-color); }
    .h2 { font-weight: 700; margin-bottom: 8px; }
    .ph { display: grid; grid-template-columns: 24px 1fr 66px; grid-template-rows: auto auto; column-gap: 10px; align-items: center; margin-bottom: 8px; }
    .phn { font-weight: 700; font-size: .85rem; color: var(--secondary-text-color); grid-row: span 2; }
    .phb { height: 8px; border-radius: 999px; background: rgba(128,128,128,.16); overflow: hidden; }
    .phb i { display: block; height: 100%; border-radius: 999px; transition: width .6s; }
    .phw { text-align: right; font-weight: 700; font-size: .9rem; font-variant-numeric: tabular-nums; white-space: nowrap; }
    .phm { grid-column: 2 / 4; font-size: .72rem; color: var(--secondary-text-color); font-variant-numeric: tabular-nums; }
    .stats { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
    .stt { display: flex; flex-direction: column; gap: 2px; }
    .stt span { display: flex; align-items: center; gap: 6px; font-size: .78rem; color: var(--secondary-text-color); }
    .stt span i { width: 7px; height: 7px; border-radius: 50%; }
    .stt b { font-size: 1.1rem; font-variant-numeric: tabular-nums; }
    .stt b small { font-size: .75rem; color: var(--secondary-text-color); font-weight: 600; }
    .foot { margin-top: 12px; font-size: .75rem; color: var(--secondary-text-color); text-align: center; }
    .foot.err { color: var(--error-color, #ef4444); }
    @media (prefers-reduced-motion: reduce) { .dot.exp { animation: none; } }
  `;var ct=class extends C{constructor(){super(...arguments);this._schema=[{name:"device_id",selector:{device:{integration:"dabstracter",entity:{domain:"binary_sensor",device_class:"connectivity"}}}},{name:"title",selector:{text:{}}},{type:"grid",name:"",schema:[{name:"show_phases",selector:{boolean:{}}},{name:"show_totals",selector:{boolean:{}}}]}];this._label=t=>this.t(t.name==="device_id"?"device":t.name)}setConfig(t){this._config=t}t(t){let e=qt(this.hass);return dt[e][t]??dt.en[t]??t}render(){if(!this.hass||!this._config)return d;let t={show_phases:!0,show_totals:!0,...this._config};return c`<ha-form .hass=${this.hass} .data=${t} .schema=${this._schema} .computeLabel=${this._label}
      @value-changed=${this._changed}></ha-form>`}_changed(t){let e={...t.detail.value};e.title||delete e.title,this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:e},bubbles:!0,composed:!0}))}};ct.properties={hass:{attribute:!1},_config:{state:!0}};customElements.get("dabstracter-p1-card")||customElements.define("dabstracter-p1-card",Z);customElements.get("dabstracter-p1-card-editor")||customElements.define("dabstracter-p1-card-editor",ct);window.customCards=window.customCards||[];window.customCards.some(r=>r.type==="dabstracter-p1-card")||window.customCards.push({type:"dabstracter-p1-card",name:"DABSTRACTER P1 meter",description:"Grid import / export, phases, solar, house and battery from the DABSTRACTER P1 meter",preview:!0,documentationURL:"https://github.com/dabstracter/dabstracter-evse-ha"});var ge="0.4.0",et={status:["sensor","ev_status"],power:["sensor","charging_power"],current:["sensor","charging_current"],session:["sensor","session_energy"],mode:["select","mode"],amps:["number","max_current"],start:["button","start"],stop:["button","stop"],cpwake:["button","cpwake"],band:["sensor","band_used"],band_limit:["sensor","band_limit"],price:["sensor","price"],pv:["sensor","pv_power"],grid:["sensor","grid_power"],house:["sensor","house_power"],battery:["sensor","battery_power"],soc:["sensor","battery_soc"],charging:["binary_sensor","charging"],limit:["binary_sensor","limit_active"],plan:["binary_sensor","plan_active"],today:["sensor","today_energy"],month:["sensor","month_energy"],total:["sensor","total_energy"]},Q=[["man","MAN"],["pv","PV"],["pv_eco","PV ECO"],["fast","FAST"]],fe=[["soc",80],["soc",90],["soc",100],["kwh",10],["kwh",20],["kwh",30]],be=[10,20,30],ve=["06:00","07:00","08:00"],Xt="dabstracter-flow-view",b={pv:"#facc15",grid:"#3b82f6",house:"#2dd4bf",bat:"#22c55e",ev:"#a78bfa",exp:"#38bdf8"},pt={en:{start:"START",stop:"STOP",mode:"Mode",cur_man:"Manual current",cur_cap:"Max current",band:"Discount band",low:"low price",high:"high price",flow:"Energy flow",sources:"In",loads:"Out",pv:"PV",grid:"Grid",battery:"Battery",house:"House",ev:"Car",export:"Export",charge:"Battery",unavailable:"Charger unavailable",missing:"Pick the DABSTRACTER device in the card editor.",cpwake:"Wake car (CP)",limit:"Charging limit",plan:"Target time",more:"More",over:"over the limit",device:"Charger",title:"Title",show_band:"Show discount band",show_flow:"Show energy flow",show_stats:"Show today / month / total",show_limits:"Show limit and target time",flow_view:"Energy flow view",entities:"Entities (optional overrides)",mode_d0:"Manual: fixed current, no solar control.",mode_d1:"Solar surplus only; stops when there is not enough.",mode_d2:"Solar surplus + minimum current from the grid.",mode_d3:"Fastest: the most the fuse allows.",none:"none",clear:"Clear limit",cancel:"Cancel",set:"Set",how_much:"How much",by_when:"Ready by",eta:"ETA",left:"left",today:"Today",month:"This month",total:"Total",bar:"Bar",diagram:"Diagram",updated:"Updated {t} ago",offline:"No connection to the charger \xB7 last data {t} ago",now:"just now",s:"{n} s",m:"{n} min",h:"{h} h {m} min",limit_set:"Limit set",plan_set:"Target time set",details:"Details",less:"Less",plug_in:"Plug in the car",view:"Layout",compact:"Compact",full:"Full",band_short:"Band",limit_short:"Limit",plan_short:"Ready by",nothing_flows:"No power flow",manual:"manual",cap:"max",min_short:"min",self:"self",pv_long:"Solar",house_tot:"House total",grid_in:"From grid",bat_chg:"Charging",bat_dis:"Discharging",ev_own:"{n} % own"},hu:{start:"START",stop:"STOP",mode:"\xDCzemm\xF3d",cur_man:"K\xE9zi \xE1ram",cur_cap:"Max. \xE1ram",band:"Kedvezm\xE9nyes s\xE1v",low:"kedvezm\xE9nyes \xE1r",high:"magas \xE1r",flow:"Energiafolyam",sources:"Be",loads:"Ki",pv:"PV",grid:"H\xE1l\xF3zat",battery:"Akku",house:"H\xE1z",ev:"Aut\xF3",export:"Bet\xE1pl\xE1l\xE1s",charge:"Akku",unavailable:"A t\xF6lt\u0151 nem el\xE9rhet\u0151",missing:"V\xE1laszd ki a DABSTRACTER eszk\xF6zt a k\xE1rtya-szerkeszt\u0151ben.",cpwake:"Aut\xF3 \xE9breszt\xE9se (CP)",limit:"T\xF6lt\xE9si limit",plan:"C\xE9lid\u0151s t\xF6lt\xE9s",more:"Tov\xE1bbiak",over:"a s\xE1v felett",device:"T\xF6lt\u0151",title:"C\xEDm",show_band:"Kedvezm\xE9nyes s\xE1v mutat\xE1sa",show_flow:"Energiafolyam mutat\xE1sa",show_stats:"Mai / havi / \xF6sszes kWh mutat\xE1sa",show_limits:"Limit \xE9s c\xE9lid\u0151 mutat\xE1sa",flow_view:"Energiafolyam n\xE9zet",entities:"Entit\xE1sok (opcion\xE1lis fel\xFCl\xEDr\xE1s)",mode_d0:"K\xE9zi: fix \xE1ram, napelem-szab\xE1lyoz\xE1s n\xE9lk\xFCl.",mode_d1:"Csak napelem-t\xF6bblet; ha kev\xE9s, le\xE1ll.",mode_d2:"Napelem-t\xF6bblet + minimum \xE1ram a h\xE1l\xF3zatr\xF3l.",mode_d3:"Leggyorsabb: amennyit a biztos\xEDt\xE9k enged.",none:"nincs",clear:"Limit t\xF6rl\xE9se",cancel:"Megszak\xEDt\xE1s",set:"Be\xE1ll\xEDt\xE1s",how_much:"Mennyit",by_when:"Mikorra",eta:"v\xE1rhat\xF3",left:"h\xE1tra",today:"Ma",month:"E h\xF3nap",total:"\xD6sszesen",bar:"S\xE1v",diagram:"Diagram",updated:"Friss\xEDtve {t}",offline:"Nincs kapcsolat a t\xF6lt\u0151vel \xB7 utols\xF3 adat {t}",now:"most",s:"{n} mp-e",m:"{n} perce",h:"{h} \xF3 {m} perce",limit_set:"Limit be\xE1ll\xEDtva",plan_set:"C\xE9lid\u0151 be\xE1ll\xEDtva",details:"R\xE9szletek",less:"Kevesebb",plug_in:"Csatlakoztasd az aut\xF3t",view:"Elrendez\xE9s",compact:"Kompakt",full:"Teljes",band_short:"S\xE1v",limit_short:"Limit",plan_short:"K\xE9sz",nothing_flows:"Nincs energia\xE1raml\xE1s",manual:"k\xE9zi",cap:"max",min_short:"perc",self:"\xF6nell\xE1t\xE1s",pv_long:"Napelem",house_tot:"H\xE1z \xF6sszesen",grid_in:"H\xE1l\xF3zatb\xF3l",bat_chg:"Akku t\xF6lt\xE9s",bat_dis:"Akku kis\xFCt\xE9s",ev_own:"{n} % saj\xE1t"}};function Et(r){return(r?.locale?.language||r?.language||"en").startsWith("hu")?"hu":"en"}function _e(r,s){let t={},e=Object.values(r.entities||{});for(let i of Object.keys(et)){let n=s.entities?.[i];if(n){t[i]=n;continue}if(!s.device_id)continue;let[a,o]=et[i],l=e.find(h=>h.device_id===s.device_id&&h.platform==="dabstracter"&&h.translation_key===o&&h.entity_id.startsWith(a+"."));l&&(t[i]=l.entity_id)}return t}function Gt(r){return Object.values(r.entities||{}).find(t=>t.platform==="dabstracter"&&t.device_id&&t.translation_key==="ev_status")?.device_id}var x=r=>{if(!r)return null;let s=Number(r.state);return Number.isFinite(s)&&r.state!==""?s:null};function Yt(r){return r>100?"#ef4444":r>=90?"#f97316":r>=75?"#eab308":"#10b981"}function H(r,s){return Math.abs(r)>=1e3?`${(r/1e3).toLocaleString(s,{minimumFractionDigits:1,maximumFractionDigits:1})} kW`:`${Math.round(r)} W`}function Jt(r,s,t=1){return`${r.toLocaleString(s,{maximumFractionDigits:t})} kWh`}function $e(){try{let r=localStorage.getItem(Xt);return r==="bar"||r==="diagram"?r:null}catch{return null}}function xe(r){try{localStorage.setItem(Xt,r)}catch{}}var Zt="dabstracter-details-open";function we(){try{return localStorage.getItem(Zt)==="1"}catch{return!1}}function ye(r){try{localStorage.setItem(Zt,r?"1":"0")}catch{}}var tt=class extends C{constructor(){super(...arguments);this._pendingA=null;this._busy="";this._more=!1;this._view="bar";this._planKwh=null;this._planTime=null;this._link=null;this._tick=0;this._open=!1;this._aTimer=0;this._clock=0;this._ents={};this._linkAt=0}static getConfigElement(){return document.createElement("dabstracter-charger-card-editor")}static getStubConfig(t){return{device_id:Gt(t)}}setConfig(t){if(!t)throw new Error("Invalid configuration");this._config={show_band:!0,show_flow:!0,show_stats:!0,show_limits:!0,...t},this._view=$e()??t.flow_view??"bar",this._open=we()}getCardSize(){return this._config?.view==="full"?9:this._open?8:4}getGridOptions(){return{columns:12,min_columns:6,rows:"auto"}}connectedCallback(){super.connectedCallback(),this._clock=window.setInterval(()=>{this._tick++,this._fetchLink()},5e3)}disconnectedCallback(){super.disconnectedCallback(),clearInterval(this._clock)}willUpdate(t){if((t.has("hass")||t.has("_config"))&&this.hass&&this._config){let e=this._config.device_id||this._config.entities?this._config:{...this._config,device_id:Gt(this.hass)};this._ents=_e(this.hass,e);let i=this._ents.status;this._deviceId=e.device_id||(i?this.hass.entities?.[i]?.device_id:void 0),this._linkAt||this._fetchLink()}}async _fetchLink(){if(!(!this.hass?.connection||!this._deviceId||Date.now()-this._linkAt<9e3)){this._linkAt=Date.now();try{let t=await this.hass.connection.sendMessagePromise({type:"dabstracter/status",device_id:this._deviceId});this._link={ok:!!t.ok,last:t.last_update?Date.parse(t.last_update):null}}catch{this._link=null}}}t(t,e={}){let i=Et(this.hass),n=pt[i][t]??pt.en[t]??t;for(let[a,o]of Object.entries(e))n=n.replace(`{${a}}`,String(o));return n}s(t){let e=this._ents[t];return e?this.hass?.states[e]:void 0}_ago(t){let e=Math.max(0,Math.round((Date.now()-t)/1e3));return e<3?this.t("now"):e<60?this.t("s",{n:e}):e<3600?this.t("m",{n:Math.floor(e/60)}):this.t("h",{h:Math.floor(e/3600),m:Math.floor(e%3600/60)})}_dur(t){let e=Math.floor(t/3600),i=Math.floor(t%3600/60),n=Et(this.hass)==="hu";return e?`${e} ${n?"\xF3":"h"} ${i} ${this.t("min_short")}`:`${i} ${this.t("min_short")}`}async _call(t,e,i,n,a){if(!this.hass)return!1;this._busy=n;try{return await this.hass.callService(t,e,i),a&&this._toast(a),!0}catch(o){return this._toast(o?.message||String(o)),!1}finally{this._busy=""}}_toast(t){this.dispatchEvent(new CustomEvent("hass-notification",{detail:{message:t},bubbles:!0,composed:!0}))}_press(t){let e=this._ents[t];if(e){if(navigator.vibrate)try{navigator.vibrate(20)}catch{}this._call("button","press",{entity_id:e},t)}}_mode(t){let e=this._ents.mode;e&&this._call("select","select_option",{entity_id:e,option:t},"mode:"+t)}_setA(t){let e=this.s("amps");if(!e)return;let i=Number(e.attributes.min??6),n=Number(e.attributes.max??32);this._pendingA=Math.max(i,Math.min(n,Math.round(t))),clearTimeout(this._aTimer),this._aTimer=window.setTimeout(async()=>{let a=this._pendingA;a!=null&&(await this._call("number","set_value",{entity_id:e.entity_id,value:a},"amps"),this._pendingA=null)},900)}_step(t){let e=this.s("amps");e&&this._setA((this._pendingA??x(e)??Number(e.attributes.min??6))+t)}_setLimit(t,e){this._deviceId&&this._call("dabstracter","set_limit",{device_id:this._deviceId,type:t,value:e},`lim:${t}:${e}`,this.t("limit_set"))}_clearLimit(){this._deviceId&&this._call("dabstracter","set_limit",{device_id:this._deviceId,clear:!0},"lim:clear")}async _setPlan(){if(!this._deviceId||this._planKwh==null||!this._planTime)return;await this._call("dabstracter","set_plan",{device_id:this._deviceId,type:"kwh",value:this._planKwh,time:this._planTime},"plan:set",this.t("plan_set"))&&(this._planKwh=null,this._planTime=null)}_cancelPlan(){this._deviceId&&this._call("dabstracter","set_plan",{device_id:this._deviceId,cancel:!0},"plan:cancel")}_setView(t){this._view=t,xe(t)}_unit(t){return t==="soc"?" %":t==="km"?" km":" kWh"}render(){if(!this.hass||!this._config)return d;let t=this.s("status");if(!t)return c`<ha-card><div class="msg">${this.t("missing")}</div></ha-card>`;let e=this.hass.locale?.language||"en",i=t.state==="unavailable",n=t.state,a=n==="charging"||n==="charging_vent"?"chg":["cp_pe_short","rcmu_fault","diode_short","over_dlb","fault"].includes(n)?"flt":n==="stopped"?"stp":["connected","connected_b2","init"].includes(n)?"con":"",o=a==="chg",l=i?this.t("unavailable"):this.hass.formatEntityState?.(t)??n,h=this.s("mode"),p=Q.findIndex(([k])=>k===h?.state),u=x(this.s("power")),[f,g]=u==null?["\u2014",""]:H(u,e).split(" "),v=[],E=x(this.s("current"));o&&E!=null&&v.push(`${E.toLocaleString(e,{maximumFractionDigits:1})} A`);let w=this.s("session"),$=x(w);if($!=null&&$>0){v.push(Jt($,e,2));let k=Number(w?.attributes.duration_s);k>0&&v.push(this._dur(k));let z=w?.attributes.cost;z!=null&&Number.isFinite(Number(z))&&v.push(`${Math.round(Number(z)).toLocaleString(e)} Ft`)}let m=[],_=this.s("limit"),y=this.s("plan");return _?.state==="on"&&m.push(`${this.t("limit")}: ${this._limitText(_.attributes,e)}`),y?.state==="on"&&m.push(`${this.t("plan")}: ${this._planText(y.attributes)}`),this._config.view!=="full"?this._compact({loc:e,unavailable:i,cls:a,charging:o,stText:l,modeSt:h,modeIdx:p,pw:u,pv:f,pu:g,sub:v,st:n}):c`<ha-card>
      ${this._config.title?c`<div class="title">${this._config.title}</div>`:d}
      <div class="hero">
        <div class="hst"><span class="hdot ${i?"flt":a}"></span><span>${l}</span>
          ${p>=0?c`<span class="hmode">${Q[p][1]}</span>`:d}</div>
        <div class="hpow">${f}<small>${g}</small></div>
        <div class="hsub">${v.join(" \xB7 ")}</div>
        ${m.length?c`<div class="hsub">${m.join(" \xB7 ")}</div>`:d}
        <div class="bigrow">
          <button class="bigbtn go ${o?"dim":""} ${this._busy==="start"?"busy":""}" ?disabled=${i||!this._ents.start||!!this._busy}
            @click=${()=>this._press("start")}>${this.t("start")}</button>
          <button class="bigbtn stop ${o?"":"dim"} ${this._busy==="stop"?"busy":""}" ?disabled=${i||!this._ents.stop||!!this._busy}
            @click=${()=>this._press("stop")}>${this.t("stop")}</button>
        </div>
        ${this._ents.cpwake?c`<div class="hfoot"><button class="lnk" @click=${()=>this._more=!this._more}>${this.t("more")} ${this._more?"\u25B4":"\u25BE"}</button></div>
          ${this._more?c`<button class="btn wide" ?disabled=${i||!!this._busy} @click=${()=>this._press("cpwake")}>${this.t("cpwake")}</button>`:d}`:d}
      </div>

      ${h?c`<div class="sec">
        <div class="h2">${this.t("mode")}</div>
        <div class="segm">${Q.map(([k,z])=>c`<button class="${h.state===k?"on":""} ${this._busy==="mode:"+k?"busy":""}"
          ?disabled=${i||!!this._busy} @click=${()=>this._mode(k)}>${z}</button>`)}</div>
        ${p>=0?c`<p class="desc">${this.t("mode_d"+p)}</p>`:d}
      </div>`:d}

      ${this._amps(i,p===0)}
      ${this._config.show_limits!==!1?this._limits(i,e):d}
      ${this._config.show_band!==!1?this._band(e):d}
      ${this._config.show_stats!==!1?this._stats(e):d}
      ${this._config.show_flow!==!1?this._flow(e,u):d}
      ${this._footer()}
    </ha-card>`}_limitText(t,e){let i=`${t.value}${this._unit(t.type)}`;return t.remainWh!=null&&(i+=` \xB7 ${Jt(t.remainWh/1e3,e)} ${this.t("left")}`),i}_planText(t){let e=`${t.value}${this._unit(t.type)}`;return t.deadlineHm&&(e+=` \xB7 ${t.deadlineHm}`),t.etaHm&&(e+=` \xB7 ${this.t("eta")} ${t.etaHm}`),e}_amps(t,e){let i=this.s("amps");if(!i)return d;let n=Number(i.attributes.min??6),a=Number(i.attributes.max??32),o=this._pendingA??x(i);return c`<div class="sec">
      <div class="h2">${this.t(e?"cur_man":"cur_cap")}</div>
      <div class="amp">
        <button class="step" ?disabled=${t} @click=${()=>this._step(-1)} aria-label="−1 A">−</button>
        <div class="aval ${this._pendingA!=null?"dirty":""}">${o??"\u2014"}<small>A</small></div>
        <button class="step" ?disabled=${t} @click=${()=>this._step(1)} aria-label="+1 A">+</button>
      </div>
      <input class="range" type="range" min=${n} max=${a} step="1" .value=${String(o??n)} ?disabled=${t}
        aria-label=${this.t(e?"cur_man":"cur_cap")} @input=${l=>this._setA(Number(l.target.value))} />
      <div class="arange"><span>${n} A</span><span>${a} A</span></div>
    </div>`}_limits(t,e){let i=this.s("limit"),n=this.s("plan");if(!i&&!n)return d;let a=t||!!this._busy||!this._deviceId,o=i?.state==="on",l=n?.state==="on";return c`
      ${i?c`<details class="sec fold">
        <summary><span>${this.t("limit")}</span><span class="fs ${o?"act":""}">${o?this._limitText(i.attributes,e):this.t("none")}</span></summary>
        <div class="chips">${fe.map(([h,p])=>{let u=o&&i.attributes.type===h&&Number(i.attributes.value)===p;return c`<button class="chip ${u?"on":""} ${this._busy===`lim:${h}:${p}`?"busy":""}" ?disabled=${a}
            @click=${()=>this._setLimit(h,p)}>${p}${this._unit(h)}</button>`})}</div>
        ${o?c`<button class="btn wide ${this._busy==="lim:clear"?"busy":""}" ?disabled=${a} @click=${this._clearLimit}>${this.t("clear")}</button>`:d}
      </details>`:d}
      ${n?c`<details class="sec fold">
        <summary><span>${this.t("plan")}</span><span class="fs ${l?"act":""}">${l?this._planText(n.attributes):this.t("none")}</span></summary>
        <div class="lbl">${this.t("how_much")}</div>
        <div class="chips">${be.map(h=>c`<button class="chip ${this._planKwh===h?"on":""}" ?disabled=${a}
          @click=${()=>this._planKwh=h}>${h} kWh</button>`)}</div>
        <div class="lbl">${this.t("by_when")}</div>
        <div class="chips">${ve.map(h=>c`<button class="chip ${this._planTime===h?"on":""}" ?disabled=${a}
          @click=${()=>this._planTime=h}>${h}</button>`)}</div>
        <div class="row2">
          <button class="btn prim ${this._busy==="plan:set"?"busy":""}" ?disabled=${a||this._planKwh==null||!this._planTime}
            @click=${this._setPlan}>${this.t("set")}</button>
          ${l?c`<button class="btn ${this._busy==="plan:cancel"?"busy":""}" ?disabled=${a} @click=${this._cancelPlan}>${this.t("cancel")}</button>`:d}
        </div>
      </details>`:d}`}_band(t){let e=this.s("band"),i=x(this.s("band_limit")),n=x(e);if(n==null||!i)return d;let a=n/i*100,o=e?.attributes.tier,l=this.s("price"),h=l&&x(l)!=null?`${x(l).toLocaleString(t,{maximumFractionDigits:2})} ${l.attributes.unit_of_measurement||""}`:"";return c`<div class="sec band">
      <div class="bh"><span><b>${this.t("band")}</b></span>
        ${o?c`<span class="bp ${o==="high"?"high":"low"}">${this.t(o==="high"?"high":"low")}${h?" \xB7 "+h:""}</span>`:d}</div>
      <div class="bm"><i style="width:${Math.min(100,a).toFixed(1)}%;background:${Yt(a)}"></i></div>
      <div class="bs">${n.toLocaleString(t,{maximumFractionDigits:0})} / ${i.toLocaleString(t,{maximumFractionDigits:0})} kWh · ${a.toLocaleString(t,{maximumFractionDigits:0})} %${a>100?" \xB7 "+this.t("over"):""}</div>
    </div>`}_stats(t){let e=["today","month","total"].map(i=>[i,x(this.s(i))]).filter(([,i])=>i!=null);return e.length?c`<div class="sec stats">${e.map(([i,n])=>c`<div class="st">
      <span>${this.t(i)}</span><b>${n.toLocaleString(t,{maximumFractionDigits:i==="total"?0:1})}<small> kWh</small></b></div>`)}</div>`:d}_flow(t,e){let i=x(this.s("pv")),n=x(this.s("grid")),a=x(this.s("house")),o=x(this.s("battery"));if(i==null&&n==null)return d;let l=x(this.s("soc")),h=l!=null?` ${Math.round(l)}%`:"",p=[],u=[];i&&i>0&&p.push({w:i,c:b.pv,label:this.t("pv")}),n&&n>0&&p.push({w:n,c:b.grid,label:this.t("grid")}),o&&o>0&&p.push({w:o,c:b.bat,label:this.t("battery")+h}),e&&e>0&&u.push({w:e,c:b.ev,label:this.t("ev")}),a&&a>0&&u.push({w:a,c:b.house,label:this.t("house")}),o&&o<0&&u.push({w:-o,c:b.bat,label:this.t("charge")+h}),n&&n<0&&u.push({w:-n,c:b.grid,label:this.t("export")});let f=p.reduce((m,_)=>m+_.w,0),g=u.reduce((m,_)=>m+_.w,0),v=Math.max(f,g,1),E=(m,_)=>c`<div class="flbr ${_}">${m.map(y=>{let k=`width:${y.w/v*100}%;color:${y.c}`;if(y.w/v<.28)return c`<div class="bk" style=${k}></div>`;let z=c`<span>${y.label} ${H(y.w,t)}</span>`;return c`<div class="bk" style=${k}>${_==="top"?c`${z}<i></i>`:c`<i></i>${z}`}</div>`})}</div>`,w=m=>c`<div class="flbar">${m.map(_=>{let y=_.w/v;return c`<i style="width:${y*100}%;background:${_.c}">${y>=.12&&y<.28?c`<span>${H(_.w,t)}</span>`:d}</i>`})}</div>`,$=(m,_,y)=>c`<div class="lg"><div class="lgh"><b>${m}</b><b>${H(y,t)}</b></div>
      ${_.map(k=>c`<div class="lgi"><span><i style="background:${k.c}"></i>${k.label}</span><b>${H(k.w,t)}</b></div>`)}</div>`;return c`<div class="sec">
      <div class="flh"><div class="h2">${this.t("flow")}</div>
        <div class="flseg">${["bar","diagram"].map(m=>c`<button class="${this._view===m?"on":""}" @click=${()=>this._setView(m)}>${this.t(m)}</button>`)}</div></div>
      ${this._view==="diagram"?this._diagram(t,{pv:i,grid:n,house:a,bat:o,ev:e,soc:l}):c`${E(p,"top")}${w(p)}<div class="gap"></div>${w(u)}${E(u,"bot")}`}
      <div class="lgs">${$(this.t("sources"),p,f)}${$(this.t("loads"),u,g)}</div>
    </div>`}_diagram(t,e){let i=A=>A==null?0:Math.max(0,A),n=A=>A==null?0:Math.max(0,-A),a=i(e.pv),o=i(e.grid),l=n(e.grid),h=i(e.bat),p=n(e.bat),u=i(e.house),f=i(e.ev),g=u+f,v=g>20?Math.max(0,Math.min(100,Math.round(100*(1-o/g)))):null,E=f>=50?Math.round(100*(f-Math.min(f,o))/f):null,w=A=>H(A,t),$=(A,T,st,it,nt,B,ut=!1)=>j`
      <g class="fn ${B>=10?"act":""}" style="--c:${st}">
        <rect class="fg" x=${A-46} y=${T-19} width="92" height="38" rx="12"/>
        <rect class="fb" x=${A-44} y=${T-17} width="88" height="34" rx="11"/>
        <text x=${A} y=${T+5} text-anchor="middle" class="fv">${nt}</text>
        <text x=${A} y=${ut?T+34:T-26} text-anchor="middle" class="ft">${it}</text></g>`,m=(A,T,st,it,nt,B,ut=!1)=>{let Ct=B>=10,Qt=Ct?`stroke-width:${(3.5+Math.min(4,B/2e3)).toFixed(1)};animation-duration:${Math.max(.4,1.6-B/6e3).toFixed(2)}s`:"";return j`<line class="flb" x1=${A} y1=${T} x2=${st} y2=${it} stroke=${nt}/>
        ${Ct?j`<line class="fl ${ut?"rev":""}" style=${Qt} x1=${A} y1=${T} x2=${st} y2=${it} stroke=${nt}/>`:d}`},_=(A,T)=>A==null?"\u2013":T,y=e.soc==null?null:Math.max(0,Math.min(100,e.soc)),k=e.grid==null?"":l>=10?this.t("export"):o>=10?this.t("grid_in"):"",z=e.bat==null?"":p>=10?this.t("bat_chg"):h>=10?this.t("bat_dis"):"";return c`<svg class="flsvg" viewBox="0 0 360 318" role="img" aria-label=${this.t("flow")}>
      ${m(180,68,180,124,b.pv,a)}
      ${m(108,150,154,150,l>o?b.exp:b.grid,o+l,l>o)}
      ${m(206,150,252,150,b.house,g)}
      ${m(180,176,180,233,b.bat,p+h,h>p)}
      ${m(298,169,298,233,b.ev,f)}
      <rect x="154" y="124" width="52" height="52" rx="14" class="fhub"/>
      <text x="180" y="149" text-anchor="middle" class="fhi">⇄</text>
      ${v!=null?j`<text x="180" y="166" text-anchor="middle" class="fhs">${v} %</text>`:d}
      ${$(180,49,b.pv,`\u2600\uFE0F ${this.t("pv_long")}`,_(e.pv,w(a)),a)}
      ${$(62,150,l>o?b.exp:b.grid,`\u26A1 ${this.t("grid")}`,_(e.grid,w(Math.max(o,l))),o+l)}
      <text x="62" y="186" text-anchor="middle" class="fs2">${k}</text>
      ${$(298,150,b.house,`\u{1F3E0} ${this.t("house_tot")}`,_(e.house,w(g)),g)}
      ${$(180,252,b.bat,`\u{1F50B} ${this.t("battery")}`,_(e.bat,w(Math.max(p,h))),p+h,!0)}
      <text x="128" y="257" text-anchor="end" class="fs2">${z}</text>
      ${y!=null?j`
        <rect x="148" y="296" width="60" height="16" rx="4" fill="none" stroke=${b.bat} stroke-width="1.6"/>
        <rect x="208" y="301" width="3" height="6" rx="1" fill=${b.bat}/>
        <rect x="150" y="298" width=${(56*y/100).toFixed(1)} height="12" rx="2.5" fill=${b.bat} opacity=".45"/>
        <text x="178" y="308" text-anchor="middle" class="fsoc">${Math.round(y)} %</text>`:d}
      ${$(298,252,b.ev,`\u{1F697} ${this.t("ev")}${E!=null?" \xB7 "+this.t("ev_own",{n:E}):""}`,w(f),f,!0)}
    </svg>`}_compact(t){let{loc:e,unavailable:i,cls:n,charging:a,stText:o,modeSt:l,modeIdx:h,pv:p,pu:u}=t,f=t.sub.length?t.sub:t.st==="ready"&&!i?[this.t("plug_in")]:[],g=a?"stop":"start",v=this.s("amps"),E=this._pendingA??x(v),w=this._link&&!this._link.ok;return c`<ha-card class="cmp ${n}">
      ${this._config.title?c`<div class="title">${this._config.title}</div>`:d}
      <div class="ch">
        <div class="cs">
          <span class="hdot ${i?"flt":n}"></span><span class="cst">${o}</span>
          ${h>=0?c`<span class="hmode">${Q[h][1]}</span>`:d}
        </div>
        <div class="cpw ${f.length?"two":""}">${p}<small>${u}</small></div>
        ${f.length?c`<div class="csub">${f.map($=>c`<span>${$}</span>`)}</div>`:d}
      </div>
      ${this._rail(e,t.pw,a)}
      <div class="cact">
        <button class="cbtn ${g} ${this._busy===g?"busy":""}" ?disabled=${i||!this._ents[g]||!!this._busy}
          @click=${()=>this._press(g)}>${this.t(g)}</button>
        ${v?c`<div class="camp ${this._pendingA!=null?"dirty":""}">
          <button ?disabled=${i} @click=${()=>this._step(-1)} aria-label="−1 A">−</button>
          <div class="cav"><b>${E??"\u2014"}<small>A</small></b><span>${this.t(h===0?"manual":"cap")}</span></div>
          <button ?disabled=${i} @click=${()=>this._step(1)} aria-label="+1 A">+</button>
        </div>`:d}
      </div>
      ${l?c`<div class="segm cseg">${Q.map(([$,m])=>c`<button class="${l.state===$?"on":""} ${this._busy==="mode:"+$?"busy":""}"
        ?disabled=${i||!!this._busy} @click=${()=>this._mode($)}>${m}</button>`)}</div>`:d}
      <button class="cmore" aria-expanded=${this._open?"true":"false"} @click=${()=>{this._open=!this._open,ye(this._open)}}>
        ${this.t(this._open?"less":"details")}<span class="chev ${this._open?"up":""}"></span></button>
      ${this._open?c`<div class="cdet">
        ${v?this._slider(i,h===0):d}
        ${this._config.show_limits!==!1?this._limits(i,e):d}
        ${this._config.show_band!==!1?this._band(e):d}
        ${this._config.show_stats!==!1?this._stats(e):d}
        ${this._config.show_flow!==!1?this._flow(e,t.pw):d}
        ${this._ents.cpwake?c`<div class="sec"><button class="btn wide" ?disabled=${i||!!this._busy}
          @click=${()=>this._press("cpwake")}>${this.t("cpwake")}</button></div>`:d}
        ${this._footer()}
      </div>`:w?this._footer():d}
    </ha-card>`}_rail(t,e,i){let n=x(this.s("pv")),a=x(this.s("grid")),o=x(this.s("battery")),l=[];n&&n>0&&l.push({w:n,c:b.pv,label:this.t("pv")}),a&&a>0&&l.push({w:a,c:b.grid,label:this.t("grid")}),o&&o>0&&l.push({w:o,c:b.bat,label:this.t("battery")});let h=n!=null||a!=null,p=l.reduce((m,_)=>m+_.w,0),u=[...l].sort((m,_)=>_.w-m.w)[0],f=a!=null&&a<-20?-a:0,g=[],v=x(this.s("band")),E=x(this.s("band_limit"));if(this._config.show_band!==!1&&v!=null&&E){let m=v/E*100;g.push(c`<span class="pill" style="--pc:${Yt(m)}">${this.t("band_short")} ${Math.round(m)} %</span>`)}let w=this.s("limit"),$=this.s("plan");return w?.state==="on"&&g.push(c`<span class="pill" style="--pc:${b.ev}">${this.t("limit_short")} ${w.attributes.value}${this._unit(w.attributes.type)}</span>`),$?.state==="on"&&$.attributes.deadlineHm&&g.push(c`<span class="pill" style="--pc:${b.ev}">${this.t("plan_short")} ${$.attributes.deadlineHm}</span>`),!h&&!g.length?d:c`<div class="rail">
      ${h?c`<div class="rbar ${i&&(e??0)>0?"live":""}">${l.map(m=>c`<i style="flex:${m.w/Math.max(p,1)};background:${m.c}"></i>`)}</div>`:d}
      <div class="rtx">
        <span class="rsrc">${h?u?c`${l.map(m=>c`<span><i style="background:${m.c}"></i>${m.label} ${H(m.w,t)}</span>`)}`:this.t("nothing_flows"):""}${f?c`<span><i style="background:${b.exp}"></i>${this.t("export")} ${H(f,t)}</span>`:d}</span>
        ${g.length?c`<span class="pills">${g}</span>`:d}
      </div>
    </div>`}_slider(t,e){let i=this.s("amps");if(!i)return d;let n=Number(i.attributes.min??6),a=Number(i.attributes.max??32),o=this._pendingA??x(i);return c`<div class="sec">
      <div class="h2">${this.t(e?"cur_man":"cur_cap")}</div>
      <input class="range" type="range" min=${n} max=${a} step="1" .value=${String(o??n)} ?disabled=${t}
        aria-label=${this.t(e?"cur_man":"cur_cap")} @input=${l=>this._setA(Number(l.target.value))} />
      <div class="arange"><span>${n} A</span><span>${a} A</span></div>
    </div>`}_footer(){if(this._tick,!this._link||this._link.last==null)return d;let t=this._ago(this._link.last);return this._link.ok?c`<div class="foot">${this.t("updated",{t})}</div>`:c`<div class="foot err">${this.t("offline",{t})}</div>`}};tt.properties={hass:{attribute:!1},_config:{state:!0},_pendingA:{state:!0},_busy:{state:!0},_more:{state:!0},_view:{state:!0},_planKwh:{state:!0},_planTime:{state:!0},_link:{state:!0},_tick:{state:!0},_open:{state:!0}},tt.styles=V`
    :host { --dab-green: #10b981; --dab-red: #f87171; --dab-amber: #f59e0b; --dab-accent: var(--primary-color, #38bdf8); }
    ha-card { padding: 16px; }
    .title { font-size: 1.1rem; font-weight: 700; margin-bottom: 8px; }
    .msg { padding: 8px; color: var(--secondary-text-color); }
    .hero { text-align: center; }
    .hst { display: flex; align-items: center; justify-content: center; gap: 8px; font-size: 1.05rem; font-weight: 700; flex-wrap: wrap; }
    .hdot { width: 12px; height: 12px; border-radius: 50%; background: var(--secondary-text-color); flex: none; }
    .hdot.chg { background: var(--dab-green); animation: hpulse 1.6s infinite; }
    .hdot.con { background: var(--dab-accent); }
    .hdot.stp { background: var(--dab-amber); }
    .hdot.flt { background: var(--error-color, #ef4444); }
    @keyframes hpulse { 0% { box-shadow: 0 0 0 0 rgba(16,185,129,.6); } 70% { box-shadow: 0 0 0 10px rgba(16,185,129,0); } 100% { box-shadow: 0 0 0 0 rgba(16,185,129,0); } }
    .hmode { font-size: .75rem; font-weight: 700; padding: 2px 8px; border-radius: 999px; border: 1px solid var(--divider-color); color: var(--secondary-text-color); }
    .hpow { font-size: 2.5rem; font-weight: 800; line-height: 1.1; margin-top: 6px; font-variant-numeric: tabular-nums; }
    .hpow small { font-size: 1.1rem; font-weight: 700; color: var(--secondary-text-color); margin-left: 4px; }
    .hsub { color: var(--secondary-text-color); font-size: .875rem; margin-top: 2px; min-height: 1.2em; font-variant-numeric: tabular-nums; }
    .bigrow { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-top: 14px; }
    .bigbtn { position: relative; min-height: 60px; border-radius: 14px; border: 0; font: inherit; font-size: 1.25rem; font-weight: 800; letter-spacing: .06em; cursor: pointer; background: var(--dab-green); color: #04150f; touch-action: manipulation; }
    .bigbtn.stop { background: var(--dab-red); color: #1a0505; }
    .bigbtn.dim { background: transparent; color: var(--primary-text-color); }
    .bigbtn.go.dim { box-shadow: inset 0 0 0 2px rgba(16,185,129,.55); }
    .bigbtn.stop.dim { box-shadow: inset 0 0 0 2px rgba(248,113,113,.55); }
    button:disabled, input:disabled { opacity: .45; cursor: not-allowed; }
    .busy { color: transparent !important; position: relative; }
    .busy::after { content: ""; position: absolute; left: 50%; top: 50%; width: 18px; height: 18px; margin: -9px 0 0 -9px; border-radius: 50%; border: 3px solid rgba(128,128,128,.35); border-top-color: var(--primary-text-color); animation: spin .8s linear infinite; }
    @keyframes spin { to { transform: rotate(360deg); } }
    .hfoot { display: flex; justify-content: flex-end; margin-top: 6px; }
    .lnk { background: none; border: 0; color: var(--dab-accent); font: inherit; font-size: .875rem; padding: 6px 0; cursor: pointer; }
    .btn { position: relative; min-height: 44px; padding: 0 16px; border-radius: 12px; border: 1px solid var(--divider-color); background: none; color: var(--primary-text-color); font: inherit; font-weight: 600; cursor: pointer; }
    .btn.wide { width: 100%; }
    .btn.prim { background: var(--dab-accent); border-color: transparent; color: var(--text-primary-color, #05131f); }
    .sec { margin-top: 14px; padding-top: 12px; border-top: 1px solid var(--divider-color); }
    .h2 { font-weight: 700; margin-bottom: 8px; }
    .segm { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 4px; padding: 4px; border-radius: 12px; border: 1px solid var(--divider-color); }
    .segm button { position: relative; min-height: 46px; border: 0; border-radius: 9px; background: none; color: var(--primary-text-color); font: inherit; font-weight: 700; font-size: .9rem; cursor: pointer; }
    .segm button.on { background: var(--dab-accent); color: var(--text-primary-color, #05131f); }
    .desc { color: var(--secondary-text-color); font-size: .85rem; margin: 6px 0 0; }
    .amp { display: grid; grid-template-columns: 64px 1fr 64px; align-items: center; gap: 10px; }
    .step { height: 56px; border-radius: 14px; border: 1px solid var(--divider-color); background: rgba(128,128,128,.08); color: var(--primary-text-color); font-size: 1.8rem; font-weight: 600; cursor: pointer; touch-action: manipulation; }
    .aval { text-align: center; font-size: 2.2rem; font-weight: 800; font-variant-numeric: tabular-nums; }
    .aval small { font-size: 1rem; color: var(--secondary-text-color); margin-left: 4px; }
    .aval.dirty { color: var(--dab-accent); }
    .range { width: 100%; margin: 12px 0 0; height: 32px; accent-color: var(--dab-accent); }
    .arange { display: flex; justify-content: space-between; color: var(--secondary-text-color); font-size: .8rem; }
    details.fold > summary { list-style: none; cursor: pointer; display: flex; justify-content: space-between; align-items: center; gap: 12px; font-weight: 700; min-height: 32px; }
    details.fold > summary::-webkit-details-marker { display: none; }
    details.fold > summary::after { content: "▾"; color: var(--secondary-text-color); transition: transform .15s; }
    details.fold[open] > summary::after { transform: rotate(180deg); }
    details.fold[open] > summary { margin-bottom: 8px; }
    .fs { margin-left: auto; font-weight: 500; font-size: .85rem; color: var(--secondary-text-color); text-align: right; }
    .fs.act { color: var(--dab-green); }
    .lbl { font-size: .8rem; color: var(--secondary-text-color); margin-top: 4px; }
    .chips { display: flex; flex-wrap: wrap; gap: 8px; margin: 6px 0 10px; }
    .chip { position: relative; min-height: 40px; padding: 0 14px; border-radius: 999px; border: 1px solid var(--divider-color); background: rgba(128,128,128,.06); color: var(--primary-text-color); font: inherit; font-size: .875rem; font-weight: 600; cursor: pointer; }
    .chip.on { background: var(--dab-accent); border-color: transparent; color: var(--text-primary-color, #05131f); }
    .row2 { display: flex; gap: 8px; }
    .row2 .btn { flex: 1; }
    .band .bh { display: flex; justify-content: space-between; align-items: center; gap: 8px; flex-wrap: wrap; font-size: .875rem; }
    .band .bp { font-size: .78rem; font-weight: 700; padding: 3px 10px; border-radius: 999px; white-space: nowrap; }
    .band .bp.low { background: rgba(16,185,129,.15); color: var(--dab-green); border: 1px solid rgba(16,185,129,.4); }
    .band .bp.high { background: rgba(245,158,11,.15); color: var(--dab-amber); border: 1px solid rgba(245,158,11,.45); }
    .band .bm { height: 12px; border-radius: 999px; background: rgba(128,128,128,.15); overflow: hidden; margin-top: 8px; }
    .band .bm i { display: block; height: 100%; border-radius: 999px; transition: width .4s, background .4s; }
    .band .bs { font-size: .85rem; color: var(--secondary-text-color); margin-top: 6px; font-variant-numeric: tabular-nums; }
    .stats { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px; }
    .st { display: flex; flex-direction: column; gap: 2px; padding: 8px 10px; border-radius: 12px; background: rgba(128,128,128,.08); min-width: 0; }
    .st span { font-size: .78rem; color: var(--secondary-text-color); }
    .st b { font-size: 1.1rem; font-variant-numeric: tabular-nums; white-space: nowrap; }
    .st small { font-size: .75rem; font-weight: 600; color: var(--secondary-text-color); }
    .flh { display: flex; justify-content: space-between; align-items: center; gap: 8px; margin-bottom: 8px; }
    .flh .h2 { margin: 0; }
    .flseg { display: inline-flex; gap: 3px; padding: 3px; border-radius: 10px; border: 1px solid var(--divider-color); }
    .flseg button { border: 0; background: none; color: var(--primary-text-color); font: inherit; font-size: .8rem; font-weight: 700; padding: 5px 12px; border-radius: 7px; cursor: pointer; min-height: 32px; }
    .flseg button.on { background: var(--dab-accent); color: var(--text-primary-color, #05131f); }
    .flbar { display: flex; height: 22px; border-radius: 8px; overflow: hidden; background: rgba(128,128,128,.12); }
    .flbar i { display: flex; align-items: center; justify-content: center; height: 100%; min-width: 4px; overflow: hidden; font-style: normal; transition: width .5s; }
    .flbar i + i { border-left: 2px solid var(--card-background-color, var(--ha-card-background, #1c1c1c)); }
    .flbar i span { font-size: .72rem; font-weight: 800; color: #05131f; white-space: nowrap; padding: 0 3px; font-variant-numeric: tabular-nums; }
    .gap { height: 4px; }
    .flbr { display: flex; min-height: 24px; }
    .flbr.top { align-items: flex-end; }
    .flbr .bk { display: flex; flex-direction: column; min-width: 4px; transition: width .5s; }
    .flbr .bk i { display: block; height: 6px; border: 2px solid; margin: 0 2px; }
    .flbr.top .bk i { border-bottom: 0; border-radius: 6px 6px 0 0; }
    .flbr.bot .bk i { border-top: 0; border-radius: 0 0 6px 6px; }
    .flbr .bk span { font-size: .78rem; font-weight: 700; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; text-align: center; padding: 2px 0; font-variant-numeric: tabular-nums; }
    .flsvg { width: 100%; max-width: 420px; display: block; margin: 0 auto; overflow: visible; }
    .flsvg .fv { fill: var(--primary-text-color); font-size: 13px; font-weight: 800; font-variant-numeric: tabular-nums; }
    .flsvg .ft { fill: var(--secondary-text-color); font-size: 11.5px; font-weight: 700; }
    .flsvg .fb { fill: rgba(128,128,128,.06); stroke: var(--c); stroke-width: 2; opacity: .45; transition: all .4s; }
    .flsvg .fg { fill: none; stroke: var(--c); stroke-width: 6; opacity: 0; filter: blur(4px); transition: opacity .4s; }
    .flsvg .fn.act .fg { opacity: .35; }
    .flsvg .fs2 { fill: var(--secondary-text-color); font-size: 11px; }
    .flsvg .fhs { fill: var(--primary-text-color); font-size: 10.5px; font-weight: 800; }
    .flsvg .fsoc { fill: var(--primary-text-color); font-size: 10.5px; font-weight: 800; }
    .flsvg .fn.act .fb { opacity: 1; fill: color-mix(in srgb, var(--c) 16%, transparent); }
    .flsvg .fn.act .ft { fill: var(--c); }
    .flsvg .fhub { fill: rgba(128,128,128,.1); stroke: var(--divider-color); stroke-width: 2; }
    .flsvg .fhi { fill: var(--secondary-text-color); font-size: 18px; }
    .flsvg .flb { stroke-width: 2; opacity: .18; }
    .flsvg .fl { stroke-width: 4; stroke-linecap: round; stroke-dasharray: 0 13; animation: flmove 1.2s linear infinite; }
    .flsvg .fl.rev { animation-direction: reverse; }
    @keyframes flmove { to { stroke-dashoffset: -13; } }
    .lgs { display: grid; grid-template-columns: 1fr 1fr; gap: 4px 16px; margin-top: 10px; font-size: .82rem; }
    .lgh { display: flex; justify-content: space-between; border-bottom: 1px solid var(--divider-color); padding-bottom: 3px; }
    .lgi { display: flex; justify-content: space-between; gap: 6px; padding: 4px 0; border-bottom: 1px solid var(--divider-color); font-variant-numeric: tabular-nums; }
    .lgi span { display: flex; align-items: center; gap: 6px; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .lgi i { width: 8px; height: 8px; border-radius: 50%; flex: none; }
    .foot { margin-top: 14px; text-align: center; font-size: .78rem; color: var(--secondary-text-color); }
    .foot.err { color: var(--error-color, #ef4444); }
    @media (prefers-reduced-motion: reduce) { .hdot.chg, .flsvg .fl { animation: none; } .flsvg .fl { stroke-dasharray: none; opacity: .7; } }
    /* compact view */
    ha-card.cmp { padding: 14px 16px 6px; }
    .ch { display: grid; grid-template-columns: 1fr auto; align-items: center; column-gap: 12px; }
    .cs { display: flex; align-items: center; gap: 8px; min-width: 0; font-weight: 700; font-size: 1rem; }
    .cst { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .cpw.two { grid-row: span 2; }
    .cpw { font-size: 2.15rem; font-weight: 800; line-height: 1; letter-spacing: -.02em; font-variant-numeric: tabular-nums; text-align: right; }
    .cpw small { font-size: .95rem; font-weight: 700; color: var(--secondary-text-color); margin-left: 3px; letter-spacing: 0; }
    .csub { display: flex; flex-wrap: wrap; gap: 2px 12px; margin: 3px 0 0 20px; color: var(--secondary-text-color); font-size: .82rem; font-variant-numeric: tabular-nums; }
    .rail { margin-top: 12px; }
    .rbar { position: relative; display: flex; gap: 2px; height: 6px; border-radius: 3px; overflow: hidden; background: rgba(128,128,128,.16); }
    .rbar i { display: block; min-width: 3px; transition: flex .6s; }
    .rbar.live::after { content: ""; position: absolute; inset: 0; background: linear-gradient(90deg, transparent 0, rgba(255,255,255,.55) 50%, transparent 100%); width: 40%; animation: rsheen 2.4s ease-in-out infinite; }
    @keyframes rsheen { from { transform: translateX(-100%); } to { transform: translateX(250%); } }
    .rtx { display: flex; justify-content: space-between; align-items: center; gap: 8px; margin-top: 6px; font-size: .8rem; color: var(--secondary-text-color); font-variant-numeric: tabular-nums; }
    .rsrc { display: flex; flex-wrap: wrap; gap: 2px 12px; min-width: 0; }
    .rsrc span { display: inline-flex; align-items: center; gap: 5px; white-space: nowrap; }
    .rsrc i { width: 7px; height: 7px; border-radius: 50%; }
    .pills { display: flex; gap: 6px; flex: none; }
    .pill { padding: 2px 8px; border-radius: 999px; font-weight: 700; font-size: .75rem; white-space: nowrap; color: var(--pc); background: color-mix(in srgb, var(--pc) 14%, transparent); }
    .cact { display: grid; grid-template-columns: 1fr auto; gap: 10px; margin-top: 14px; }
    .cbtn { position: relative; height: 52px; border: 0; border-radius: 14px; font: inherit; font-size: 1.1rem; font-weight: 800; letter-spacing: .08em; cursor: pointer; touch-action: manipulation; transition: background .25s, transform .1s; }
    .cbtn:active:not(:disabled) { transform: scale(.98); }
    .cbtn.start { background: var(--dab-green); color: #04150f; }
    .cbtn.stop { background: var(--dab-red); color: #1a0505; }
    .camp { display: grid; grid-template-columns: 40px auto 40px; align-items: center; height: 52px; border-radius: 14px; border: 1px solid var(--divider-color); overflow: hidden; }
    .camp button { height: 100%; border: 0; background: none; color: var(--primary-text-color); font-size: 1.4rem; cursor: pointer; touch-action: manipulation; }
    .camp button:active:not(:disabled) { background: rgba(128,128,128,.14); }
    .cav { display: flex; flex-direction: column; align-items: center; min-width: 44px; line-height: 1.05; }
    .cav b { font-size: 1.25rem; font-weight: 800; font-variant-numeric: tabular-nums; }
    .cav b small { font-size: .75rem; color: var(--secondary-text-color); margin-left: 1px; }
    .cav span { font-size: .68rem; color: var(--secondary-text-color); }
    .camp.dirty b { color: var(--dab-accent); }
    .cseg { margin-top: 10px; padding: 3px; gap: 3px; }
    .cseg button { min-height: 38px; font-size: .85rem; }
    .cmore { display: flex; align-items: center; justify-content: center; gap: 6px; width: 100%; margin-top: 6px; padding: 8px 0; border: 0; background: none; color: var(--secondary-text-color); font: inherit; font-size: .82rem; font-weight: 600; cursor: pointer; }
    .chev { width: 7px; height: 7px; border-right: 2px solid currentColor; border-bottom: 2px solid currentColor; transform: translateY(-2px) rotate(45deg); transition: transform .2s; }
    .chev.up { transform: translateY(2px) rotate(-135deg); }
    .cdet .sec:first-child { margin-top: 4px; }
    .cdet { padding-bottom: 8px; }
    button:focus-visible, input:focus-visible { outline: 2px solid var(--dab-accent); outline-offset: 2px; }
    @media (prefers-reduced-motion: reduce) { .rbar.live::after { animation: none; display: none; } }
    @media (max-width: 420px) { .hpow { font-size: 2.3rem; } ha-card { padding: 14px; } .st b { font-size: 1rem; } }
  `;var ht=class extends C{constructor(){super(...arguments);this._label=t=>["device_id","title","view","show_band","show_flow","show_stats","show_limits","flow_view"].includes(t.name)?this.t(t.name==="device_id"?"device":t.name):`${t.name} (${et[t.name]?.join(".")??""})`}setConfig(t){this._config=t}t(t){let e=Et(this.hass);return pt[e][t]??pt.en[t]??t}get _schema(){return[{name:"device_id",selector:{device:{integration:"dabstracter"}}},{name:"title",selector:{text:{}}},{name:"view",selector:{select:{mode:"list",options:[{value:"compact",label:this.t("compact")},{value:"full",label:this.t("full")}]}}},{type:"grid",name:"",schema:[{name:"show_limits",selector:{boolean:{}}},{name:"show_band",selector:{boolean:{}}},{name:"show_stats",selector:{boolean:{}}},{name:"show_flow",selector:{boolean:{}}}]},{name:"flow_view",selector:{select:{mode:"dropdown",options:[{value:"bar",label:this.t("bar")},{value:"diagram",label:this.t("diagram")}]}}},{type:"expandable",name:"entities",title:this.t("entities"),schema:Object.keys(et).map(t=>({name:t,selector:{entity:{domain:et[t][0]}}}))}]}render(){if(!this.hass||!this._config)return d;let t={view:"compact",show_band:!0,show_flow:!0,show_stats:!0,show_limits:!0,flow_view:"bar",...this._config};return c`<ha-form .hass=${this.hass} .data=${t} .schema=${this._schema} .computeLabel=${this._label}
      @value-changed=${this._changed}></ha-form>`}_changed(t){let e={...t.detail.value};if(e.entities){let i=Object.fromEntries(Object.entries(e.entities).filter(([,n])=>!!n));Object.keys(i).length?e.entities=i:delete e.entities}e.title||delete e.title,this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:e},bubbles:!0,composed:!0}))}};ht.properties={hass:{attribute:!1},_config:{state:!0}};customElements.get("dabstracter-charger-card")||customElements.define("dabstracter-charger-card",tt);customElements.get("dabstracter-charger-card-editor")||customElements.define("dabstracter-charger-card-editor",ht);window.customCards=window.customCards||[];window.customCards.some(r=>r.type==="dabstracter-charger-card")||window.customCards.push({type:"dabstracter-charger-card",name:"DABSTRACTER charger",description:"START / STOP, mode, current, limit, target time, discount band and energy flow for the DABSTRACTER EVSE",preview:!0,documentationURL:"https://github.com/dabstracter/dabstracter-evse-ha"});console.info(`%c DABSTRACTER-CHARGER-CARD %c ${ge} `,"background:#10b981;color:#04150f;font-weight:700","");export{_e as resolveEntities};
/*! Bundled license information:

@lit/reactive-element/css-tag.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@lit/reactive-element/reactive-element.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/lit-html.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-element/lit-element.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/is-server.js:
  (**
   * @license
   * Copyright 2022 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)
*/
