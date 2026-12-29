var mt=globalThis,gt=mt.ShadowRoot&&(mt.ShadyCSS===void 0||mt.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,Ft=Symbol(),re=new WeakMap,q=class{constructor(s,t,e){if(this._$cssResult$=!0,e!==Ft)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=s,this.t=t}get styleSheet(){let s=this.o,t=this.t;if(gt&&s===void 0){let e=t!==void 0&&t.length===1;e&&(s=re.get(t)),s===void 0&&((this.o=s=new CSSStyleSheet).replaceSync(this.cssText),e&&re.set(t,s))}return s}toString(){return this.cssText}},k=n=>new q(typeof n=="string"?n:n+"",void 0,Ft),Q=(n,...s)=>{let t=n.length===1?n[0]:s.reduce((e,i,a)=>e+(r=>{if(r._$cssResult$===!0)return r.cssText;if(typeof r=="number")return r;throw Error("Value passed to 'css' function must be a 'css' function result: "+r+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+n[a+1],n[0]);return new q(t,n,Ft)},oe=(n,s)=>{if(gt)n.adoptedStyleSheets=s.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(let t of s){let e=document.createElement("style"),i=mt.litNonce;i!==void 0&&e.setAttribute("nonce",i),e.textContent=t.cssText,n.appendChild(e)}},Pt=gt?n=>n:n=>n instanceof CSSStyleSheet?(s=>{let t="";for(let e of s.cssRules)t+=e.cssText;return k(t)})(n):n;var{is:ts,defineProperty:es,getOwnPropertyDescriptor:ss,getOwnPropertyNames:is,getOwnPropertySymbols:ns,getPrototypeOf:as}=Object,ft=globalThis,le=ft.trustedTypes,rs=le?le.emptyScript:"",os=ft.reactiveElementPolyfillSupport,X=(n,s)=>n,Ot={toAttribute(n,s){switch(s){case Boolean:n=n?rs:null;break;case Object:case Array:n=n==null?n:JSON.stringify(n)}return n},fromAttribute(n,s){let t=n;switch(s){case Boolean:t=n!==null;break;case Number:t=n===null?null:Number(n);break;case Object:case Array:try{t=JSON.parse(n)}catch{t=null}}return t}},de=(n,s)=>!ts(n,s),ce={attribute:!0,type:String,converter:Ot,reflect:!1,useDefault:!1,hasChanged:de};Symbol.metadata??=Symbol("metadata"),ft.litPropertyMetadata??=new WeakMap;var L=class extends HTMLElement{static addInitializer(s){this._$Ei(),(this.l??=[]).push(s)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(s,t=ce){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(s)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(s,t),!t.noAccessor){let e=Symbol(),i=this.getPropertyDescriptor(s,e,t);i!==void 0&&es(this.prototype,s,i)}}static getPropertyDescriptor(s,t,e){let{get:i,set:a}=ss(this.prototype,s)??{get(){return this[t]},set(r){this[t]=r}};return{get:i,set(r){let l=i?.call(this);a?.call(this,r),this.requestUpdate(s,l,e)},configurable:!0,enumerable:!0}}static getPropertyOptions(s){return this.elementProperties.get(s)??ce}static _$Ei(){if(this.hasOwnProperty(X("elementProperties")))return;let s=as(this);s.finalize(),s.l!==void 0&&(this.l=[...s.l]),this.elementProperties=new Map(s.elementProperties)}static finalize(){if(this.hasOwnProperty(X("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(X("properties"))){let t=this.properties,e=[...is(t),...ns(t)];for(let i of e)this.createProperty(i,t[i])}let s=this[Symbol.metadata];if(s!==null){let t=litPropertyMetadata.get(s);if(t!==void 0)for(let[e,i]of t)this.elementProperties.set(e,i)}this._$Eh=new Map;for(let[t,e]of this.elementProperties){let i=this._$Eu(t,e);i!==void 0&&this._$Eh.set(i,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(s){let t=[];if(Array.isArray(s)){let e=new Set(s.flat(1/0).reverse());for(let i of e)t.unshift(Pt(i))}else s!==void 0&&t.push(Pt(s));return t}static _$Eu(s,t){let e=t.attribute;return e===!1?void 0:typeof e=="string"?e:typeof s=="string"?s.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(s=>this.enableUpdating=s),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(s=>s(this))}addController(s){(this._$EO??=new Set).add(s),this.renderRoot!==void 0&&this.isConnected&&s.hostConnected?.()}removeController(s){this._$EO?.delete(s)}_$E_(){let s=new Map,t=this.constructor.elementProperties;for(let e of t.keys())this.hasOwnProperty(e)&&(s.set(e,this[e]),delete this[e]);s.size>0&&(this._$Ep=s)}createRenderRoot(){let s=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return oe(s,this.constructor.elementStyles),s}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(s=>s.hostConnected?.())}enableUpdating(s){}disconnectedCallback(){this._$EO?.forEach(s=>s.hostDisconnected?.())}attributeChangedCallback(s,t,e){this._$AK(s,e)}_$ET(s,t){let e=this.constructor.elementProperties.get(s),i=this.constructor._$Eu(s,e);if(i!==void 0&&e.reflect===!0){let a=(e.converter?.toAttribute!==void 0?e.converter:Ot).toAttribute(t,e.type);this._$Em=s,a==null?this.removeAttribute(i):this.setAttribute(i,a),this._$Em=null}}_$AK(s,t){let e=this.constructor,i=e._$Eh.get(s);if(i!==void 0&&this._$Em!==i){let a=e.getPropertyOptions(i),r=typeof a.converter=="function"?{fromAttribute:a.converter}:a.converter?.fromAttribute!==void 0?a.converter:Ot;this._$Em=i;let l=r.fromAttribute(t,a.type);this[i]=l??this._$Ej?.get(i)??l,this._$Em=null}}requestUpdate(s,t,e,i=!1,a){if(s!==void 0){let r=this.constructor;if(i===!1&&(a=this[s]),e??=r.getPropertyOptions(s),!((e.hasChanged??de)(a,t)||e.useDefault&&e.reflect&&a===this._$Ej?.get(s)&&!this.hasAttribute(r._$Eu(s,e))))return;this.C(s,t,e)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(s,t,{useDefault:e,reflect:i,wrapped:a},r){e&&!(this._$Ej??=new Map).has(s)&&(this._$Ej.set(s,r??t??this[s]),a!==!0||r!==void 0)||(this._$AL.has(s)||(this.hasUpdated||e||(t=void 0),this._$AL.set(s,t)),i===!0&&this._$Em!==s&&(this._$Eq??=new Set).add(s))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}let s=this.scheduleUpdate();return s!=null&&await s,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[i,a]of this._$Ep)this[i]=a;this._$Ep=void 0}let e=this.constructor.elementProperties;if(e.size>0)for(let[i,a]of e){let{wrapped:r}=a,l=this[i];r!==!0||this._$AL.has(i)||l===void 0||this.C(i,void 0,a,l)}}let s=!1,t=this._$AL;try{s=this.shouldUpdate(t),s?(this.willUpdate(t),this._$EO?.forEach(e=>e.hostUpdate?.()),this.update(t)):this._$EM()}catch(e){throw s=!1,this._$EM(),e}s&&this._$AE(t)}willUpdate(s){}_$AE(s){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(s)),this.updated(s)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(s){return!0}update(s){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(s){}firstUpdated(s){}};L.elementStyles=[],L.shadowRootOptions={mode:"open"},L[X("elementProperties")]=new Map,L[X("finalized")]=new Map,os?.({ReactiveElement:L}),(ft.reactiveElementVersions??=[]).push("2.1.2");var Ut=globalThis,he=n=>n,bt=Ut.trustedTypes,pe=bt?bt.createPolicy("lit-html",{createHTML:n=>n}):void 0,ve="$lit$",F=`lit$${Math.random().toFixed(9).slice(2)}$`,_e="?"+F,ls=`<${_e}>`,I=document,J=()=>I.createComment(""),tt=n=>n===null||typeof n!="object"&&typeof n!="function",Kt=Array.isArray,cs=n=>Kt(n)||typeof n?.[Symbol.iterator]=="function",It=`[ 	
\f\r]`,Z=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,ue=/-->/g,me=/>/g,P=RegExp(`>|${It}(?:([^\\s"'>=/]+)(${It}*=${It}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),ge=/'/g,fe=/"/g,we=/^(?:script|style|textarea|title)$/i,Gt=n=>(s,...t)=>({_$litType$:n,strings:s,values:t}),d=Gt(1),C=Gt(2),Is=Gt(3),N=Symbol.for("lit-noChange"),c=Symbol.for("lit-nothing"),be=new WeakMap,O=I.createTreeWalker(I,129);function ye(n,s){if(!Kt(n)||!n.hasOwnProperty("raw"))throw Error("invalid template strings array");return pe!==void 0?pe.createHTML(s):s}var ds=(n,s)=>{let t=n.length-1,e=[],i,a=s===2?"<svg>":s===3?"<math>":"",r=Z;for(let l=0;l<t;l++){let o=n[l],h,p,u=-1,f=0;for(;f<o.length&&(r.lastIndex=f,p=r.exec(o),p!==null);)f=r.lastIndex,r===Z?p[1]==="!--"?r=ue:p[1]!==void 0?r=me:p[2]!==void 0?(we.test(p[2])&&(i=RegExp("</"+p[2],"g")),r=P):p[3]!==void 0&&(r=P):r===P?p[0]===">"?(r=i??Z,u=-1):p[1]===void 0?u=-2:(u=r.lastIndex-p[2].length,h=p[1],r=p[3]===void 0?P:p[3]==='"'?fe:ge):r===fe||r===ge?r=P:r===ue||r===me?r=Z:(r=P,i=void 0);let m=r===P&&n[l+1].startsWith("/>")?" ":"";a+=r===Z?o+ls:u>=0?(e.push(h),o.slice(0,u)+ve+o.slice(u)+F+m):o+F+(u===-2?l:m)}return[ye(n,a+(n[t]||"<?>")+(s===2?"</svg>":s===3?"</math>":"")),e]},et=class n{constructor({strings:s,_$litType$:t},e){let i;this.parts=[];let a=0,r=0,l=s.length-1,o=this.parts,[h,p]=ds(s,t);if(this.el=n.createElement(h,e),O.currentNode=this.el.content,t===2||t===3){let u=this.el.content.firstChild;u.replaceWith(...u.childNodes)}for(;(i=O.nextNode())!==null&&o.length<l;){if(i.nodeType===1){if(i.hasAttributes())for(let u of i.getAttributeNames())if(u.endsWith(ve)){let f=p[r++],m=i.getAttribute(u).split(F),b=/([.?@])?(.*)/.exec(f);o.push({type:1,index:a,name:b[2],strings:m,ctor:b[1]==="."?Wt:b[1]==="?"?Bt:b[1]==="@"?jt:U}),i.removeAttribute(u)}else u.startsWith(F)&&(o.push({type:6,index:a}),i.removeAttribute(u));if(we.test(i.tagName)){let u=i.textContent.split(F),f=u.length-1;if(f>0){i.textContent=bt?bt.emptyScript:"";for(let m=0;m<f;m++)i.append(u[m],J()),O.nextNode(),o.push({type:2,index:++a});i.append(u[f],J())}}}else if(i.nodeType===8)if(i.data===_e)o.push({type:2,index:a});else{let u=-1;for(;(u=i.data.indexOf(F,u+1))!==-1;)o.push({type:7,index:a}),u+=F.length-1}a++}}static createElement(s,t){let e=I.createElement("template");return e.innerHTML=s,e}};function V(n,s,t=n,e){if(s===N)return s;let i=e!==void 0?t._$Co?.[e]:t._$Cl,a=tt(s)?void 0:s._$litDirective$;return i?.constructor!==a&&(i?._$AO?.(!1),a===void 0?i=void 0:(i=new a(n),i._$AT(n,t,e)),e!==void 0?(t._$Co??=[])[e]=i:t._$Cl=i),i!==void 0&&(s=V(n,i._$AS(n,s.values),i,e)),s}var Dt=class{constructor(s,t){this._$AV=[],this._$AN=void 0,this._$AD=s,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(s){let{el:{content:t},parts:e}=this._$AD,i=(s?.creationScope??I).importNode(t,!0);O.currentNode=i;let a=O.nextNode(),r=0,l=0,o=e[0];for(;o!==void 0;){if(r===o.index){let h;o.type===2?h=new st(a,a.nextSibling,this,s):o.type===1?h=new o.ctor(a,o.name,o.strings,this,s):o.type===6&&(h=new Vt(a,this,s)),this._$AV.push(h),o=e[++l]}r!==o?.index&&(a=O.nextNode(),r++)}return O.currentNode=I,i}p(s){let t=0;for(let e of this._$AV)e!==void 0&&(e.strings!==void 0?(e._$AI(s,e,t),t+=e.strings.length-2):e._$AI(s[t])),t++}},st=class n{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(s,t,e,i){this.type=2,this._$AH=c,this._$AN=void 0,this._$AA=s,this._$AB=t,this._$AM=e,this.options=i,this._$Cv=i?.isConnected??!0}get parentNode(){let s=this._$AA.parentNode,t=this._$AM;return t!==void 0&&s?.nodeType===11&&(s=t.parentNode),s}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(s,t=this){s=V(this,s,t),tt(s)?s===c||s==null||s===""?(this._$AH!==c&&this._$AR(),this._$AH=c):s!==this._$AH&&s!==N&&this._(s):s._$litType$!==void 0?this.$(s):s.nodeType!==void 0?this.T(s):cs(s)?this.k(s):this._(s)}O(s){return this._$AA.parentNode.insertBefore(s,this._$AB)}T(s){this._$AH!==s&&(this._$AR(),this._$AH=this.O(s))}_(s){this._$AH!==c&&tt(this._$AH)?this._$AA.nextSibling.data=s:this.T(I.createTextNode(s)),this._$AH=s}$(s){let{values:t,_$litType$:e}=s,i=typeof e=="number"?this._$AC(s):(e.el===void 0&&(e.el=et.createElement(ye(e.h,e.h[0]),this.options)),e);if(this._$AH?._$AD===i)this._$AH.p(t);else{let a=new Dt(i,this),r=a.u(this.options);a.p(t),this.T(r),this._$AH=a}}_$AC(s){let t=be.get(s.strings);return t===void 0&&be.set(s.strings,t=new et(s)),t}k(s){Kt(this._$AH)||(this._$AH=[],this._$AR());let t=this._$AH,e,i=0;for(let a of s)i===t.length?t.push(e=new n(this.O(J()),this.O(J()),this,this.options)):e=t[i],e._$AI(a),i++;i<t.length&&(this._$AR(e&&e._$AB.nextSibling,i),t.length=i)}_$AR(s=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);s!==this._$AB;){let e=he(s).nextSibling;he(s).remove(),s=e}}setConnected(s){this._$AM===void 0&&(this._$Cv=s,this._$AP?.(s))}},U=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(s,t,e,i,a){this.type=1,this._$AH=c,this._$AN=void 0,this.element=s,this.name=t,this._$AM=i,this.options=a,e.length>2||e[0]!==""||e[1]!==""?(this._$AH=Array(e.length-1).fill(new String),this.strings=e):this._$AH=c}_$AI(s,t=this,e,i){let a=this.strings,r=!1;if(a===void 0)s=V(this,s,t,0),r=!tt(s)||s!==this._$AH&&s!==N,r&&(this._$AH=s);else{let l=s,o,h;for(s=a[0],o=0;o<a.length-1;o++)h=V(this,l[e+o],t,o),h===N&&(h=this._$AH[o]),r||=!tt(h)||h!==this._$AH[o],h===c?s=c:s!==c&&(s+=(h??"")+a[o+1]),this._$AH[o]=h}r&&!i&&this.j(s)}j(s){s===c?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,s??"")}},Wt=class extends U{constructor(){super(...arguments),this.type=3}j(s){this.element[this.name]=s===c?void 0:s}},Bt=class extends U{constructor(){super(...arguments),this.type=4}j(s){this.element.toggleAttribute(this.name,!!s&&s!==c)}},jt=class extends U{constructor(s,t,e,i,a){super(s,t,e,i,a),this.type=5}_$AI(s,t=this){if((s=V(this,s,t,0)??c)===N)return;let e=this._$AH,i=s===c&&e!==c||s.capture!==e.capture||s.once!==e.once||s.passive!==e.passive,a=s!==c&&(e===c||i);i&&this.element.removeEventListener(this.name,this,e),a&&this.element.addEventListener(this.name,this,s),this._$AH=s}handleEvent(s){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,s):this._$AH.handleEvent(s)}},Vt=class{constructor(s,t,e){this.element=s,this.type=6,this._$AN=void 0,this._$AM=t,this.options=e}get _$AU(){return this._$AM._$AU}_$AI(s){V(this,s)}};var hs=Ut.litHtmlPolyfillSupport;hs?.(et,st),(Ut.litHtmlVersions??=[]).push("3.3.3");var xe=(n,s,t)=>{let e=t?.renderBefore??s,i=e._$litPart$;if(i===void 0){let a=t?.renderBefore??null;e._$litPart$=i=new st(s.insertBefore(J(),a),a,void 0,t??{})}return i._$AI(n),i};var Yt=globalThis,E=class extends L{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let s=super.createRenderRoot();return this.renderOptions.renderBefore??=s.firstChild,s}update(s){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(s),this._$Do=xe(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return N}};E._$litElement$=!0,E.finalized=!0,Yt.litElementHydrateSupport?.({LitElement:E});var ps=Yt.litElementPolyfillSupport;ps?.({LitElement:E});(Yt.litElementVersions??=[]).push("4.2.2");var $e={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},_t=n=>(...s)=>({_$litDirective$:n,values:s}),vt=class{constructor(s){}get _$AU(){return this._$AM._$AU}_$AT(s,t,e){this._$Ct=s,this._$AM=t,this._$Ci=e}_$AS(s,t){return this.update(s,t)}update(s,t){return this.render(...t)}};var D=class extends vt{constructor(s){if(super(s),this.it=c,s.type!==$e.CHILD)throw Error(this.constructor.directiveName+"() can only be used in child bindings")}render(s){if(s===c||s==null)return this._t=void 0,this.it=s;if(s===N)return s;if(typeof s!="string")throw Error(this.constructor.directiveName+"() called with a non-string value");if(s===this.it)return this._t;this.it=s;let t=[s];return t.raw=t,this._t={_$litType$:this.constructor.resultType,strings:t,values:[]}}};D.directiveName="unsafeHTML",D.resultType=1;var ei=_t(D);var it=class extends D{};it.directiveName="unsafeSVG",it.resultType=2;var ke=_t(it);var us={sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2.500v2M12 19.500v2M2.500 12h2M19.500 12h2M5.300 5.300l1.400 1.400M17.300 17.300l1.400 1.400M5.300 18.700l1.400-1.400M17.300 6.700l1.400-1.400"/>',home:'<path d="M4 11l8-7 8 7"/><path d="M6 9.500V20h12V9.500M10 20v-6h4v6"/>',battery:'<rect x="3" y="7.5" width="16" height="9" rx="2"/><path d="M21 10.5v3M6.5 10.5v3M9.5 10.5v3"/>',"grid-power":'<path d="M8 21l4-18 4 18M6.5 8h11M5.5 13h13M9 21h6"/>',bolt:'<path d="M13 2.5L5.5 13H11l-1 8.5L17.500 11H12l1-8.500z"/>',chevron:'<path d="M9 5.5l6.5 6.5L9 18.5"/>',calendar:'<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M8 3v4M16 3v4"/>',receipt:'<path d="M6 3h12v18l-3-2-3 2-3-2-3 2V3z"/><path d="M9 8h6M9 12h6"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',tag:'<path d="M3.5 12.5V4h8.5l8.5 8.5-8.5 8.5-8.5-8.5z"/><circle cx="8" cy="8.5" r="1.2"/>',activity:'<path d="M3 12h4l2.5-6 5 12 2.5-6h4"/>',gauge:'<path d="M4.5 17a8 8 0 1 1 15 0"/><path d="M12 13l3.5-4"/><circle cx="12" cy="13.5" r="1"/>',alert:'<path d="M12 4l9 15.5H3L12 4z"/><path d="M12 10v4"/><path d="M12 17v.01" stroke-width="2.5"/>',"wifi-off":'<path d="M3.5 9.5a12 12 0 0 1 4.5-2.8M13 6.2a12 12 0 0 1 7.5 3.3M6.5 12.5a7.5 7.5 0 0 1 3-1.8M9.5 15.5a3 3 0 0 1 5 0M4 4l16 16"/>',breaker:'<rect x="7" y="3" width="10" height="18" rx="1.5"/><path d="M12 8v5M10 16.5h4"/>',cloud:'<path d="M7 18a4.500 4.500 0 0 1 .6-9A5.500 5.500 0 0 1 18 10.500 3.800 3.800 0 0 1 17.500 18H7z"/>',shield:'<path d="M12 3l7 3v5.2c0 4.3-2.9 7.9-7 9.8-4.1-1.9-7-5.5-7-9.8V6l7-3z"/><path d="M9 12l2.2 2.2L15 10.4"/>',car:'<path d="M4 16.500v-3.500l2-5h12l2 5v3.500M4 16.500h16M5.500 16.500v2.500M18.500 16.500v2.500M4.500 13h15"/>',charger:'<rect x="5" y="3" width="9" height="18" rx="2"/><path d="M8 7.5h3M9.5 11l-1.5 3h3l-1.5 3"/><path d="M14 9h2.5a2 2 0 0 1 2 2v5.5a1.5 1.5 0 0 0 3 0V8l-2-2.5"/>',plug:'<path d="M9 2.5v4.5M15 2.5v4.5M6 7h12v4a6 6 0 0 1-12 0V7zM12 17v4.5"/>',play:'<path d="M8 5.5v13l10-6.5-10-6.5z"/>',stop:'<rect x="6.5" y="6.5" width="11" height="11" rx="1.5"/>',flow:'<circle cx="5.5" cy="12" r="2.5"/><circle cx="18.5" cy="6" r="2.5"/><circle cx="18.5" cy="18" r="2.5"/><path d="M8 12h4l4-5M12 12l4 5"/>',chart:'<path d="M4 4v16h16"/><path d="M7 15l4-4 3 3 5-7"/>'};function A(n,s=""){return d`<svg class="ico ${s}" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${ke(us[n])}</svg>`}var wt=`
  .ico { width: 1.2em; height: 1.2em; vertical-align: -0.22em; fill: none; stroke: currentColor; stroke-width: 1.5; stroke-linecap: round; stroke-linejoin: round; flex: 0 0 auto; }
  .ico.lg { width: 1.6em; height: 1.6em; }
`;var Me={en:{pv:"Solar",grid:"Grid",bat:"Battery",ev:"Car",house:"House",imp:"Importing",exp:"Exporting",chg:"charging",dis:"discharging",own:"{n} % own",today:"today",pin:"plugged in",pout:"not plugged in",pinl:"last: plugged in",poutl:"last: unplugged",gday:"{a} in \xB7 {b} out",self:"Self-sufficiency now: {n}%"},hu:{pv:"Napelem",grid:"H\xE1l\xF3zat",bat:"Akkumul\xE1tor",ev:"Aut\xF3",house:"H\xE1z",imp:"V\xE9telez\xE9s",exp:"Bet\xE1pl\xE1l\xE1s",chg:"t\xF6lt\u0151dik",dis:"mer\xFCl",own:"{n} % saj\xE1t",today:"ma",pin:"bedugva",pout:"nincs bedugva",pinl:"legut\xF3bb bedugva",poutl:"legut\xF3bb kih\xFAzva",gday:"{a} be \xB7 {b} ki",self:"\xD6nell\xE1t\xE1s most: {n}%"}};function ms(n,s,t){let e=Number(n)||0,i=Math.max(0,Number(s)||0),a=Number(t)||0,r=Math.max(0,-a),l=Math.max(0,a),o=Math.max(0,e+i+a),h=Math.min(i,o),p=Math.min(i-h,r),u=Math.max(0,i-h-p),f=Math.min(l,o-h),m=Math.max(0,l-f),b=Math.max(0,o-h-f),_=Math.max(0,r-p);return{pvHouse:h,pvBat:p,pvGrid:u,batHouse:f,batGrid:m,gridHouse:b,gridBat:_}}var qt="M4,25 Q1.5,18 5,13.5 L12,12.5 C24,5 36,2 48,2 C60,2 67,7 74,12 C84,13 93,15 96,19 Q98,23 96,26 L88,26 A9,9 0 0 0 70,26 L29,26 A9,9 0 0 0 11,26 L4,25 Z",Ae=n=>C`<circle class="ty" cx=${n} cy="26" r="7"/><g class="rim" style="transform-origin:${n}px 26px">${[0,72,144,216,288].map(s=>C`<path d="M${n},26 q2.6,-1.6 1.6,-4.9" transform="rotate(${s} ${n} 26)"/>`)}</g>`,gs=C`<g transform="translate(244 217.5) scale(.74)"><path class="ghost" d=${qt}/><g class="drv"><line class="road" x1="-4" y1="35.5" x2="104" y2="35.5"/><path class="body" d=${qt}/><path class="wave" d=${qt}/><path class="gls" d="M21,11.6 C29,7 38,5 47,5 C56,5 62,8.3 67,12 Z"/><path class="plr" d="M46,5 V12"/><path class="crs" d="M30,16.5 H70"/><path class="lmp" d="M90,17 L95,19.4"/>${Ae(20)}${Ae(79)}</g></g>`,fs=C`<g class="stars">${[[24,20],[70,44],[104,10],[214,14],[250,40],[296,18],[226,58]].map((n,s)=>C`<circle style="animation-delay:${(s*.35).toFixed(2)}s" cx=${n[0]} cy=${n[1]} r="1.4"/>`)}</g>`,K=class{constructor(){this._was=null;this._at=0}step(s){return s!=null&&(this._was!=null&&s!==this._was&&(this._at=Date.now()),this._was=s),s!=null&&Date.now()-this._at<1600?s?" arr":" dep":""}};function bs(n,s,t){let e=Math.PI/180,i=n/864e5-10957.5,a=(357.529+.98560028*i)*e,l=(280.459+.98564736*i+1.915*Math.sin(a)+.02*Math.sin(2*a))*e,o=23.439*e,h=Math.atan2(Math.cos(o)*Math.sin(l),Math.cos(l)),p=Math.asin(Math.sin(o)*Math.sin(l)),u=(280.46062+360.98564737*i+t)*e-h,f=s*e;return Math.asin(Math.sin(f)*Math.sin(p)+Math.cos(f)*Math.cos(p)*Math.cos(u))/e}function yt(n){let s=n?.states["sun.sun"]?.state;return s==="above_horizon"||s==="below_horizon"?s==="below_horizon":bs(Date.now(),n?.config?.latitude??47.2,n?.config?.longitude??19)<-.8}function xt(n,s,t,e,{stale:i=!1,dark:a=!1,motion:r}={}){let l=(x,T={})=>{let H=(Me[t]??Me.en)[x]??x;for(let[B,j]of Object.entries(T))H=H.replace(`{${B}}`,String(j));return H},o=x=>x==null?"\u2013":Math.abs(x)>=1e3?`${(x/1e3).toLocaleString(e,{minimumFractionDigits:2,maximumFractionDigits:2})} kW`:`${Math.round(x)} W`,h=x=>{let T=x>=1e4?1:2;return`${(x/1e3).toLocaleString(e,{minimumFractionDigits:T,maximumFractionDigits:T})} kWh`},p=x=>s&&typeof s[x]=="number"?s[x]:null,u=n.pv!=null,f=n.bat!=null||n.soc!=null,m=n.ev!=null,b=n.grid,_=n.bat,g=Math.max(0,n.ev||0),y=n.house!=null?Math.max(0,n.house):Math.max(0,(b||0)+Math.max(0,n.pv||0)+(_||0)-g),w=y+g,M=ms(b,n.pv,_),z=(x,T,H,B,j=!1)=>{if(!B)return c;let ae=H>20,Je=ae?`--fsw:${(4+3*Math.min(1,H/5e3)).toFixed(1)}px;--fsdur:${Math.max(.5,1.6-H/5500).toFixed(2)}s`:"";return C`<g class="fl ${x} ${ae?"on":""} ${j?"rev":""}" style=${Je}><path class="ln" d=${T}/><path class="hl" d=${T}/><path class="bd" d=${T}/></g>`},S=x=>x==null?"":`${h(x)} ${l("today")}`,R=p("gridIn"),Nt=p("gridOut"),Ue=R==null?"":Nt!=null&&Nt>=50?l("gday",{a:h(R).replace(" kWh",""),b:h(Nt)}):S(R),te=p("batIn"),ee=p("batOut"),Ke=te==null&&ee==null?"":`\u2193${h(te||0).replace(" kWh","")} \u2191${h(ee||0)}`,se=g>=50?Math.round(100*(g-Math.min(g,Math.max(0,b||0)))/g):null,ht=g>20?!0:n.plug?n.plug.in:null,Ge=m?r?.step(ht)??"":"",Ye=!n.plug||g>20?"":l((ht?"pin":"pout")+(n.plug.live?"":"l")),ie=Math.sqrt(Math.min(1,Math.max(0,n.pv||0)/5e3)),qe=[0,1,2,3,4,5,6,7].map(x=>{let T=Math.cos(x*Math.PI/4),H=Math.sin(x*Math.PI/4),B=j=>`${(160+j*T).toFixed(1)},${(58+j*H).toFixed(1)}`;return`M${B(31)} L${B(33.5+8.5*ie)}`}).join(" "),Qe=u&&!((n.pv??0)>20)&&a,Xe=Math.max(0,b||0),pt=w>20&&b!=null?Math.max(0,Math.min(100,Math.round(100*(1-Xe/w)))):null,Ze=n.soc==null?0:Math.max(0,Math.min(100,n.soc)),ut=x=>x?" on":"",ne=u?-24:56;return d`<svg class="fssvg ${i?"fsstale":""} ${Qe?"fsnight":""} ${a?"fsdark":""}" viewBox="0 ${ne} 320 ${(f||m?306:242)-ne}" role="img" aria-label=${pt!=null?l("self",{n:pt}):l("grid")}>
      ${u?fs:c}
      ${z("pv","M186,72 Q232,78 247,102",M.pvHouse,u)}
      ${z("pv","M134,72 Q90,84 70,106",M.pvGrid,u)}
      ${z("pv","M160,98 L160,194",M.pvBat,u&&f)}
      ${z("gr","M72,146 L227,146",M.gridHouse,b!=null)}
      ${z("bt","M196,210 Q244,200 262,173",M.batHouse,f)}
      ${M.batGrid>20?z("bt","M126,210 Q84,186 66,150",M.batGrid,f):z("gr","M66,150 Q84,186 126,210",M.gridBat,f)}
      ${z(ht?"ev in":"ev","M282,172 L282,214",g,m)}
      ${u?C`<g class="fsnode pv${ut((n.pv??0)>20)}" style="--sun:${ie.toFixed(2)}">
        <text class="td" x="160" y="-10">${S(p("pv"))}</text><text class="lb" x="160" y="4">${l("pv")}</text>
        <path class="ray" d=${qe}/>
        <circle class="sh" cx="160" cy="58" r="26"/><path class="moon" d="M168,35 a24,24 0 0 1 0,46 a30,30 0 0 0 0,-46z"/>
        <g class="face"><circle cx="151" cy="53" r="2.6"/><circle class="wk" cx="169" cy="53" r="2.6"/><path d="M148.5,62.5 Q160,75.5 171.5,62.5"/></g><text class="v vpv" x="160" y="62">${o(Math.max(0,n.pv??0))}</text></g>`:c}
      <g class="fsnode gd${ut(b!=null&&Math.abs(b)>20)}">
        <path class="pyl" d="M30,172 L42,98 L50,98 L62,172 M42,98 L46,90 L50,98 M22,108 H70 M26,124 H66 M39,124 L55,148 M53,124 L37,148 M37,148 L59,172 M55,148 L33,172 M22,108 v7 M70,108 v7 M26,124 v7 M66,124 v7"/>
        <text class="v" x="46" y="190">${b==null?"\u2013":o(Math.abs(b))}</text><text class="lb" x="46" y="205">${l("grid")}</text>
        <text class="sb" x="46" y="219">${b==null?"":b>20?l("imp"):b<-20?l("exp"):""}</text><text class="td" x="46" y="234">${Ue}</text></g>
      <g class="fsnode hs${ut(w>20)}">
        <line class="gnd" x1="222" y1="170" x2="318" y2="170"/><rect class="sh" x="230" y="122" width="66" height="48" rx="3"/>
        <rect class="sh" x="252" y="96" width="60" height="28" rx="3"/><line class="sh rf" x1="247" y1="92" x2="316" y2="92"/>
        <rect class="win" x="258" y="102" width="48" height="14" rx="1.5"/><path class="mul" d="M274,102 v14 M290,102 v14"/>
        <rect class="sh" x="300" y="144" width="12" height="26" rx="1.5"/>
        <text class="v" x="263" y="151">${o(m?y:w)}</text><text class="lb" x="270" y="84">${l("house")}</text>
        <text class="td" x="270" y="70">${S(m?p("houseNoEv")??p("house"):p("house"))}</text></g>
      ${f?C`<g class="fsnode bt${_!=null&&_<-20?" chg on":_!=null&&_>20?" on":""}">
        <rect class="sh" x="194" y="208" width="6" height="16" rx="2"/><rect class="sh" x="126" y="196" width="68" height="40" rx="7"/>
        <rect class="bfill" x="130" y="200" width=${(60*Ze/100).toFixed(1)} height="32" rx="4"/>
        <text class="v" x="160" y="221">${n.soc!=null?`${Math.round(n.soc)} %`:o(_)}</text>
        <text class="v" x="160" y="254">${n.soc!=null&&_!=null?o(Math.abs(_)):""}</text><text class="lb" x="160" y="269">${l("bat")}</text>
        <text class="sb" x="160" y="283">${_==null||Math.abs(_)<=20?"":l(_<0?"chg":"dis")}</text><text class="td" x="160" y="298">${Ke}</text></g>`:c}
      ${m?C`<g class="fsnode ev${ut(g>20)}${ht===!1?" away":""}${Ge}">${gs}
        <text class="v" x="280" y="260">${o(g)}</text><text class="lb" x="280" y="275">${l("ev")}</text>
        <text class="sb" x="280" y="289">${se!=null?l("own",{n:se}):Ye}</text><text class="td" x="280" y="303">${S(p("ev"))}</text></g>`:c}
    </svg>
    ${pt!=null&&(u||f)?d`<p class="fsself">${l("self",{n:pt})}</p>`:c}`}var $t=`
  .fssvg { display: block; width: 100%; max-width: 400px; margin: 0 auto; overflow: visible;
    --fs-bg: var(--ha-card-background, var(--card-background-color, #1c1c1c)); }
  .fssvg .fl { --fc: #facc15; fill: none; stroke-linecap: round; } .fssvg .fl.gr { --fc: #3b82f6; } .fssvg .fl.bt { --fc: #a78bfa; } .fssvg .fl.ev { --fc: #10b981; }
  .fl .ln { stroke: rgba(128,128,128,.18); stroke-width: 2; } .fl.on .ln { stroke: var(--fc); opacity: 0.35; }
  .fl .bd, .fl .hl { display: none; stroke: var(--fc); stroke-width: var(--fsw, 5px); stroke-dasharray: 0.1 17.9; } .fl .hl { stroke-width: calc(var(--fsw, 5px) + 5px); opacity: 0.22; }
  .fl.on .bd, .fl.on .hl { display: inline; animation: fsdash var(--fsdur, 1.3s) linear infinite; }
  .fl.on.rev .bd, .fl.on.rev .hl { animation-direction: reverse; }
  @keyframes fsdash { to { stroke-dashoffset: -18; } }
  .stars, .fsnode .moon { display: none; fill: var(--secondary-text-color); } .fsnight .stars { display: inline; } .fsnight .stars circle { animation: fstwk 2.6s ease-in-out infinite; }
  @keyframes fstwk { 50% { opacity: 0.25; } }
  .fsnight .fsnode .moon { display: inline; opacity: 0.45; } .fsnight .fsnode .ray { display: none; }
  .fsnode { --nc: rgba(128,128,128,.5); }
  .fsnode.pv { --nc: #facc15; } .fsnode.bt { --nc: #a78bfa; } .fsnode.gd { --nc: #3b82f6; } .fsnode.hs { --nc: #2dd4bf; } .fsnode.ev { --nc: #10b981; }
  .fsnight .fsnode.pv { --nc: var(--secondary-text-color); }
  .fsnode .sh { fill: var(--fs-bg); stroke: var(--nc); stroke-width: 2.5; stroke-linejoin: round; transition: stroke .4s, filter .4s; }
  .fsnode .ray, .fsnode .pyl { fill: none; stroke: var(--nc); stroke-width: 2.5; stroke-linecap: round; stroke-linejoin: round; }
  .fsnode .pyl { stroke-width: 2; }
  .fsnode:not(.on) .sh, .fsnode:not(.on) .pyl, .fsnode:not(.on) .ray { stroke: color-mix(in srgb, var(--nc) 55%, transparent); }
  .fsnode.on .sh, .fsnode.on .pyl { filter: drop-shadow(0 0 5px var(--nc)); }
  .fsnode .ray { transform-box: view-box; transform-origin: 160px 58px; opacity: 0.45; }
  .fsnode.pv.on .ray { opacity: 1; animation: fsspin 18s linear infinite; }
  @keyframes fsspin { to { transform: rotate(360deg); } }
  /* now and then the sun / the moon smiles and winks in place of its value (3.6 s in every 24 s) */
  .fsnode .face { opacity: 0; fill: var(--nc); animation: fsface 24s linear infinite; } .fsnode .face path { fill: none; stroke: var(--nc); stroke-width: 2.6; stroke-linecap: round; }
  .fsnight .fsnode .face { transform: translateX(-3px); }
  .fsnode .face .wk { transform-box: view-box; transform-origin: 169px 53px; animation: fswink 24s linear infinite; } .fsnode .vpv { animation: fsfaceoff 24s linear infinite; }
  @keyframes fsface { 0%, 25% { opacity: 0; } 27%, 38% { opacity: 1; } 40%, 100% { opacity: 0; } } @keyframes fsfaceoff { 0%, 24% { opacity: 1; } 26%, 39% { opacity: 0; } 41%, 100% { opacity: 1; } }
  @keyframes fswink { 0%, 31% { transform: none; } 32%, 34.5% { transform: scale(1.35, 0.16); } 35.5%, 100% { transform: none; } }
  .fsnode.pv.on .sh { filter: drop-shadow(0 0 calc(2px + 8px * var(--sun, 0.5)) var(--nc)); }
  .fsnode .rf { stroke-width: 3.5; stroke-linecap: round; }
  .fsnode .gnd { stroke: rgba(128,128,128,.35); stroke-width: 2; stroke-linecap: round; }
  .fsnode .win { fill: #fbbf24; opacity: 0.18; transition: opacity .6s; }
  .fsdark .fsnode.on .win { opacity: 0.8; }
  .fsnode .mul { stroke: var(--fs-bg); stroke-width: 2; }
  .fsnode .body, .fsnode .ty { fill: var(--fs-bg); stroke: var(--nc); stroke-width: 2.6; stroke-linejoin: round; stroke-opacity: 0.6; transition: stroke-opacity .4s; }
  .fsnode .rim path, .fsnode .crs { fill: none; stroke: var(--nc); stroke-width: 1.7; stroke-linecap: round; stroke-opacity: 0.6; } .fsnode .crs { stroke-width: 1.3; }
  .fsnode .gls { fill: var(--nc); fill-opacity: 0.32; } .fsnode .plr { stroke: var(--fs-bg); stroke-width: 2; }
  .fsnode .lmp { stroke: color-mix(in srgb, var(--nc) 25%, var(--primary-text-color)); stroke-width: 2.6; stroke-linecap: round; opacity: 0.35; }
  .fsnode .road, .fsnode .wave, .fsnode .ghost { display: none; }
  /* car on the cable: "in" = parked and joined to the house, "away" = only an outline; arr / dep = it just came or left */
  .fl.ev.in:not(.on) .ln { stroke: var(--fc); opacity: 0.45; }
  .fsnode.away .ghost { display: inline; fill: none; stroke: var(--secondary-text-color); stroke-width: 1.6; stroke-dasharray: 4 4; opacity: 0.45; } .fsnode.away .drv { opacity: 0; }
  .fsnode.arr .drv { animation: fsarr 1.6s cubic-bezier(.15,.7,.3,1) both; } .fsnode.dep .drv { animation: fsdep 1.5s cubic-bezier(.6,0,.9,.5) both; }
  .fsnode.arr .rim, .fsnode.dep .rim { transform-box: view-box; animation: fsspin .8s linear 2; }
  @keyframes fsarr { from { transform: translateX(-70px); opacity: 0; } 40% { opacity: 1; } } @keyframes fsdep { from { opacity: 1; } 60% { opacity: 1; } to { transform: translateX(40px); opacity: 0; } }
  .fsnode.ev.on .body, .fsnode.ev.on .ty, .fsnode.ev.on .rim path { stroke-opacity: 1; } .fsnode.ev.on .lmp { opacity: 1; } .fsnode.ev.on .body { filter: drop-shadow(0 0 5px var(--nc)); }
  .fsnode.ev.on .rim { transform-box: view-box; animation: fsspin 1.1s linear infinite; }
  .fsnode.ev.on .wave { display: inline; fill: var(--nc); animation: fswave 1.8s ease-in-out infinite; } @keyframes fswave { 0%, 100% { fill-opacity: 0.08; } 50% { fill-opacity: 0.38; } }
  .fsnode.ev.on .road { display: inline; stroke: var(--secondary-text-color); stroke-opacity: 0.6; stroke-width: 2; stroke-dasharray: 8 8; animation: fsroad .5s linear infinite; } @keyframes fsroad { to { stroke-dashoffset: 16; } }
  .fsnode .bfill { fill: #a78bfa; opacity: 0.3; transition: width .8s cubic-bezier(.2,.8,.2,1); }
  .fsnode.chg .bfill { animation: fspulse 1.6s ease-in-out infinite; }
  @keyframes fspulse { 50% { opacity: 0.55; } }
  .fsnode text { text-anchor: middle; fill: var(--primary-text-color); font-family: inherit; }
  .fsnode .v { font-size: 12px; font-weight: 700; font-variant-numeric: tabular-nums; }
  .fsnode .lb { font-size: 11px; fill: var(--secondary-text-color); text-transform: uppercase; letter-spacing: 0.05em; }
  .fsnode .sb { font-size: 10.5px; fill: var(--secondary-text-color); }
  .fsnode .td { font-size: 10.5px; font-weight: 700; fill: var(--nc); font-variant-numeric: tabular-nums; }
  .fsself { text-align: center; font-weight: 700; margin: 6px 0 0; color: #10b981; }
  .fssvg.fsstale { opacity: 0.45; filter: grayscale(0.7); }
  .fssvg.fsstale * { animation: none !important; }
  @media (prefers-reduced-motion: reduce) { .fssvg * { animation: none !important; } }
`;var v={pv:"#facc15",grid:"#3b82f6",exp:"#38bdf8",house:"#2dd4bf",bat:"#a78bfa",ev:"#10b981",ok:"#10b981",warn1:"#eab308",warn2:"#f97316",over:"#fb923c"};function nt(n){return n>100?v.over:n>=90?v.warn2:n>=75?v.warn1:v.ok}var Se={en:{bar:"Bar",diagram:"Diagram",in:"In",out:"Out",pv:"Solar",dis:"Battery discharge",chg:"Battery charge",gin:"From grid",gout:"Export",house:"House",houseEv:"House (without car)",ev:"Car",sum:"total use {w}",bat:"Battery",cost:"{p} Ft/kWh \xB7 ~{c} Ft/h"},hu:{bar:"S\xE1v",diagram:"Diagram",in:"Be",out:"Ki",pv:"Napelem",dis:"Akku kis\xFCt\xE9s",chg:"Akku t\xF6lt\xE9s",gin:"H\xE1l\xF3zatb\xF3l",gout:"Bet\xE1pl\xE1l\xE1s",house:"H\xE1z",houseEv:"H\xE1z (aut\xF3 n\xE9lk\xFCl)",ev:"Aut\xF3",sum:"\xF6ssz. fogyaszt\xE1s {w}",bat:"Akku",cost:"{p} Ft/kWh \xB7 ~{c} Ft/\xF3ra"}},W=(n,s)=>(Se[n]??Se.en)[s];function Qt(n,s){let t=h=>Math.max(0,h??0),e=h=>Math.max(0,-(h??0)),i=t(n.ev),a=n.house!=null?t(n.house):Math.max(0,(n.grid??0)+t(n.pv)+(n.bat??0)-i),r=n.soc!=null?` (${Math.round(n.soc)} %)`:"",l=(h,p,u,f,m="")=>({w:h,c:p,ic:u,label:W(s,f)+m}),o=h=>h.filter(p=>p.w>=5);return{src:o([l(t(n.pv),v.pv,"sun","pv"),l(t(n.bat),v.bat,"battery","dis",r),l(t(n.grid),v.grid,"grid-power","gin")]),dst:o([l(a,v.house,"home",n.ev!=null?"houseEv":"house"),l(i,v.ev,"car","ev"),l(e(n.bat),v.bat,"battery","chg",r),l(e(n.grid),v.exp,null,"gout")])}}function kt(n,s,t){return d`<div class="flseg">${["bar","diagram"].map(e=>d`<button class="${n===e?"on":""}" aria-pressed=${n===e?"true":"false"}
    @click=${()=>t(e)}>${W(s,e)}</button>`)}</div>`}function Mt(n,s,t,e,i=!1){let a=m=>m>=1e3?`${(m/1e3).toLocaleString(t,{minimumFractionDigits:2,maximumFractionDigits:2})} kW`:`${Math.round(m)} W`,{src:r,dst:l}=Qt(n,s),o=m=>m.reduce((b,_)=>b+_.w,0),h=Math.max(o(r),o(l),1),p=(m,b)=>d`<div class="flbr ${b?"top":"bot"}">${m.map(_=>{let g=_.w/h,y=d`<i></i>`,w=d`<span>${g>.055?_.ic?A(_.ic):"\u2197":c}${g>.22?` ${a(_.w)}`:""}</span>`;return d`<div class="bk" title="${_.label}: ${a(_.w)}" style="width:${(100*g).toFixed(2)}%;color:${_.c}">${b?d`${w}${y}`:d`${y}${w}`}</div>`})}</div>`,u=Math.max(0,n.grid??0),f=[W(s,"sum").replace("{w}",a(o(l)))];return n.soc!=null&&f.push(`${W(s,"bat")} ${Math.round(n.soc)} %`),e!=null&&u>=10&&f.push(W(s,"cost").replace("{p}",e.toLocaleString(t,{minimumFractionDigits:1,maximumFractionDigits:1})).replace("{c}",Math.round(e*u/1e3).toLocaleString(t))),d`<div class=${i?"flstale":""}>
    <div class="flrow"><span class="fk">${W(s,"in")}</span>${p(r,!0)}</div>
    <div class="flrow"><span></span><div class="flbar">${r.map(m=>d`<i title="${m.label}: ${a(m.w)}"
      style="width:${(100*m.w/h).toFixed(2)}%;background:${m.c}"><span>${m.w/h>.2?a(m.w):""}</span></i>`)}</div></div>
    <div class="flrow"><span class="fk">${W(s,"out")}</span>${p(l,!1)}</div>
    <p class="flsum">${f.join(" \xB7 ")}</p></div>`}var At=`
  .flseg { display: inline-flex; gap: 3px; padding: 3px; border-radius: 10px; border: 1px solid var(--divider-color); }
  .flseg button { border: 0; background: none; color: var(--primary-text-color); font: inherit; font-size: .8rem; font-weight: 700; padding: 5px 12px; border-radius: 7px; cursor: pointer; min-height: 32px; touch-action: manipulation; }
  .flseg button.on { background: var(--dab-accent); color: var(--text-primary-color, #05131f); }
  .flrow { display: grid; grid-template-columns: 26px 1fr; align-items: center; gap: 6px; }
  .flrow .fk { font-size: .72rem; font-weight: 800; color: var(--secondary-text-color); letter-spacing: .04em; text-transform: uppercase; }
  .flbar { display: flex; height: 40px; border-radius: 12px; overflow: hidden; background: rgba(128,128,128,.12); }
  .flbar i { position: relative; display: flex; align-items: center; justify-content: center; font-style: normal; font-size: .85rem; font-weight: 800; color: #05131f; white-space: nowrap; overflow: hidden; transition: width .5s; min-width: 0; }
  .flbar i::after { content: ""; position: absolute; inset: 0; background: repeating-linear-gradient(115deg, rgba(255,255,255,0) 0 14px, rgba(255,255,255,.22) 14px 22px); background-size: 200% 100%; animation: flstripe 2.2s linear infinite; }
  .flbar i span { position: relative; z-index: 1; font-variant-numeric: tabular-nums; }
  @keyframes flstripe { from { background-position: 0 0; } to { background-position: -48px 0; } }
  .flbr { display: flex; min-height: 34px; min-width: 0; }
  .flbr .bk { display: flex; flex-direction: column; min-width: 0; padding: 0 2px; box-sizing: border-box; transition: width .5s; }
  .flbr.top .bk { justify-content: flex-end; }
  .flbr .bk i { display: block; height: 8px; border: 2px solid; border-radius: 6px 6px 0 0; border-bottom: 0; }
  .flbr.bot .bk i { border-radius: 0 0 6px 6px; border-bottom: 2px solid; border-top: 0; }
  .flbr .bk span { font-size: .8rem; font-weight: 700; white-space: nowrap; overflow: hidden; text-align: center; padding: 2px 0; font-variant-numeric: tabular-nums; }
  .flsum { text-align: center; font-size: .8rem; color: var(--secondary-text-color); margin: 6px 0 0; }
  .flstale { opacity: .45; filter: grayscale(.7); }
  .flstale .flbar i::after { animation: none; }
  @media (prefers-reduced-motion: reduce) { .flbar i::after { animation: none; } }
`;var Ee={en:{m:"Monthly discounted band",y:"Yearly discounted band",b:"Discounted band",partial:"(since enabled)",left:"{n} kWh discounted left",over:"{n} kWh above the band",lo:"now {p} Ft/kWh \xB7 discounted price",hi:"now {p} Ft/kWh \xB7 above-band price",r1:"starts again tomorrow",rd:"starts again in {n} days"},hu:{m:"Havi kedvezm\xE9nyes keret",y:"\xC9ves kedvezm\xE9nyes keret",b:"Kedvezm\xE9nyes keret",partial:"(a bekapcsol\xE1st\xF3l)",left:"m\xE9g {n} kWh kedvezm\xE9nyes",over:"{n} kWh-val a keret felett",lo:"most {p} Ft/kWh \xB7 kedvezm\xE9nyes \xE1r",hi:"most {p} Ft/kWh \xB7 s\xE1v feletti \xE1r",r1:"holnap \xFAjraindul",rd:"{n} nap m\xFAlva \xFAjraindul"}};function St(n,s,t){let e=(_,g={})=>Object.entries(g).reduce((y,[w,M])=>y.replace(`{${w}}`,M),(Ee[s]??Ee.en)[_]),i=_=>Math.round(_).toLocaleString(t),a=Math.max(0,n.usedKwh),r=n.limitKwh,l=a>r,o=n.tier?n.tier==="high":l,h=100*a/r,p=Math.max(a,r),u=100*Math.min(a,r)/p,f=l?100*(a-r)/p:0,m=new Date,b=n.monthly&&!n.partial?Math.round((new Date(m.getFullYear(),m.getMonth()+1,1).getTime()-new Date(m.getFullYear(),m.getMonth(),m.getDate()).getTime())/864e5):null;return d`<div class="bb">
    <div class="bbh"><span>${e(n.monthly==null?"b":n.monthly?"m":"y")}${n.partial?` ${e("partial")}`:""}: <b>${i(a)} / ${i(r)} kWh</b></span>
      <span class="bbs" style="color:${l||o?v.over:nt(h)}">${l?e("over",{n:i(a-r)}):e("left",{n:i(r-a)})}</span></div>
    <div class="bbt" role="img" aria-label="${i(a)} / ${i(r)} kWh">
      <i class="f" style="width:${u.toFixed(1)}%;background:${l||o?v.ok:nt(h)}"></i>
      ${l?d`<i class="o" style="width:${f.toFixed(1)}%"></i><i class="m" style="left:${(100*r/p).toFixed(1)}%"></i>`:c}</div>
    <div class="bbf">
      ${n.price!=null?d`<span>${e(o?"hi":"lo",{p:n.price.toLocaleString(t,{maximumFractionDigits:2})})}</span>`:c}
      ${b!=null?d`<span>${b<=1?e("r1"):e("rd",{n:String(b)})}</span>`:c}</div>
  </div>`}var Et=`
  .bb { font-size: .82rem; color: var(--secondary-text-color); }
  .bb .bbh, .bb .bbf { display: flex; justify-content: space-between; align-items: baseline; gap: 2px 12px; flex-wrap: wrap; }
  .bb .bbh b { color: var(--primary-text-color); font-variant-numeric: tabular-nums; }
  .bb .bbs { font-weight: 700; }
  .bb .bbt { position: relative; height: 12px; border-radius: 999px; background: rgba(128,128,128,.16); overflow: hidden; margin-top: 7px; }
  .bb .bbt i { position: absolute; top: 0; bottom: 0; }
  .bb .bbt .f { left: 0; border-radius: 999px; transition: width .9s cubic-bezier(.2,.8,.2,1), background .4s; }
  .bb .bbt .o { right: 0; border-radius: 0 999px 999px 0; background: repeating-linear-gradient(45deg, rgba(249,115,22,.55) 0 6px, rgba(249,115,22,.18) 6px 12px); background-size: 17px 17px; animation: bbst 1.2s linear infinite; }
  .bb .bbt .m { width: 2px; margin-left: -1px; background: var(--primary-text-color); }
  .bb .bbf { margin-top: 5px; }
  @keyframes bbst { to { background-position: 17px 0; } }
  @media (prefers-reduced-motion: reduce) { .bb .bbt .o { animation: none; } .bb .bbt .f { transition: none; } }
`;function ze(n,s){let t=new Set(Object.values(n.entities??{}).filter(e=>e.platform==="dabstracter"&&e.translation_key===s&&e.device_id).map(e=>e.device_id));return t.size===1?[...t][0]:void 0}function Ce(n,s){return t=>{let e=Object.values(n.entities??{}).find(r=>r.device_id===s&&r.platform==="dabstracter"&&r.translation_key===t&&r.entity_id.startsWith("sensor."))?.entity_id,i=e?n.states[e]:void 0,a=i&&i.state!==""?Number(i.state):NaN;return{v:Number.isFinite(a)?a:null,attrs:i?.attributes??{}}}}function Xt(n,s){let t=Ce(n,s),e=t("import_today"),i=t("export_today"),a=typeof e.attrs.own_use=="number"?e.attrs.own_use:null;return{gridIn:e.v!=null?e.v*1e3:null,gridOut:i.v!=null?i.v*1e3:null,house:e.v!=null&&a!=null?(e.v+a)*1e3:null}}function Te(n){let s=ze(n,"meter_ok");return s?Xt(n,s):null}function Zt(n){return!n||typeof n.attributes.live!="boolean"||n.state!=="on"&&n.state!=="off"?null:{in:n.state==="on",live:n.attributes.live}}function Re(n){let s=ze(n,"charging_power");if(!s)return null;let t=Ce(n,s),e=t("charging_power").v,i=t("today_energy").v,a=Object.values(n.entities??{}).find(r=>r.device_id===s&&r.platform==="dabstracter"&&r.translation_key==="car_connected")?.entity_id;return e==null?null:{w:Math.max(0,e),day:i!=null?i*1e3:null,plug:Zt(a?n.states[a]:void 0)}}var Tt=["flow","sources","today","month","price","phases","totals"],Jt={flow:"show",sources:"hide",today:"show",month:"show",price:"details",phases:"details",totals:"hide"},Ne="dabstracter-p1-details-open",Rt={en:{import:"From grid",export:"To grid",idle:"Balanced",pv:"Solar",house:"House",battery:"Battery",chg:"charging",dis:"discharging",phases:"Phases",total_in:"Imported total",total_out:"Exported total",tariff:"Tariff {n}",stale:"No meter data",unavailable:"P1 meter unavailable",missing:"Pick the DABSTRACTER P1 meter in the card editor.",device:"P1 meter",title:"Title",today:"Today",month:"This month",in:"Import",out:"Export",cost:"Cost",price:"Electricity price",low:"low price",high:"high price",band:"Discount band",details:"Details",less:"Less",flow:"Energy flow",sources:"Solar \xB7 house \xB7 battery",totals:"Lifetime totals",show_cost:"Show cost",show_car:"Show the car (charger)",flow_view:"Energy flow view",bar:"Bar",diagram:"Diagram",show:"Show",hide:"Hide",fold:"Under Details",partial:"since the start of Home Assistant",updated:"Updated {t} ago",offline:"No connection to the meter \xB7 last data {t} ago",now:"just now",s:"{n} s",m:"{n} min",h:"{h} h {m} min"},hu:{import:"V\xE9telez\xE9s",export:"Bet\xE1pl\xE1l\xE1s",idle:"Egyens\xFAlyban",pv:"Napelem",house:"H\xE1z",battery:"Akku",chg:"t\xF6lt\xE9s",dis:"kis\xFCt\xE9s",phases:"F\xE1zisok",total_in:"V\xE9telezett \xF6sszesen",total_out:"Bet\xE1pl\xE1lt \xF6sszesen",tariff:"{n}. tarifa",stale:"Nincs m\xE9r\u0151-adat",unavailable:"A P1 m\xE9r\u0151 nem el\xE9rhet\u0151",missing:"V\xE1laszd ki a DABSTRACTER P1 m\xE9r\u0151t a k\xE1rtya-szerkeszt\u0151ben.",device:"P1 m\xE9r\u0151",title:"C\xEDm",today:"Ma",month:"E h\xF3nap",in:"V\xE9tel",out:"Bet\xE1p.",cost:"K\xF6lts\xE9g",price:"\xC1ram\xE1r",low:"kedvezm\xE9nyes \xE1r",high:"magas \xE1r",band:"Kedvezm\xE9nyes s\xE1v",details:"R\xE9szletek",less:"Kevesebb",flow:"Energiafolyam",sources:"Napelem \xB7 h\xE1z \xB7 akku",totals:"\xD6sszes\xEDt\u0151k (m\xE9r\u0151\xE1ll\xE1s)",show_cost:"K\xF6lts\xE9g mutat\xE1sa",show_car:"Aut\xF3 mutat\xE1sa (t\xF6lt\u0151)",flow_view:"Energiafolyam n\xE9zet",bar:"S\xE1v",diagram:"Diagram",show:"L\xE1tszik",hide:"Rejtve",fold:"R\xE9szletek alatt",partial:"a Home Assistant indul\xE1sa \xF3ta",updated:"Friss\xEDtve {t}",offline:"Nincs kapcsolat a m\xE9r\u0151vel \xB7 utols\xF3 adat {t}",now:"most",s:"{n} mp-e",m:"{n} perce",h:"{h} \xF3 {m} perce"}};function zt(n){return(n?.locale?.language||n?.language||"en").startsWith("hu")?"hu":"en"}function vs(n,s,t,e,i){return Object.values(n.entities||{}).find(a=>a.device_id===s&&a.platform==="dabstracter"&&a.translation_key===e&&a.entity_id.startsWith(t+".")&&(!i||a.entity_id.endsWith(i)))?.entity_id}function He(n){return Object.values(n.entities||{}).find(s=>s.platform==="dabstracter"&&s.translation_key==="meter_ok"&&s.device_id)?.device_id}var at=n=>{if(!n||n.state===""||n.state==="unknown"||n.state==="unavailable")return null;let s=Number(n.state);return Number.isFinite(s)?s:null};function G(n,s){return Math.abs(n)>=1e3?`${(n/1e3).toLocaleString(s,{minimumFractionDigits:1,maximumFractionDigits:1})} kW`:`${Math.round(n)} W`}function Le(n,s){return n.toLocaleString(s,{maximumFractionDigits:n>=100?0:1})}function _s(){try{return localStorage.getItem(Ne)==="1"}catch{return!1}}function ws(n){try{localStorage.setItem(Ne,n?"1":"0")}catch{}}var Fe="dabstracter-p1-flow-view";function ys(){try{let n=localStorage.getItem(Fe);return n==="bar"||n==="diagram"?n:null}catch{return null}}function xs(n){try{localStorage.setItem(Fe,n)}catch{}}var rt=class extends E{constructor(){super(...arguments);this._link=null;this._tick=0;this._open=!1;this._view="diagram";this._e={};this._ph=[];this._linkAt=0;this._clock=0;this._car=new K}static getConfigElement(){return document.createElement("dabstracter-p1-card-editor")}static getStubConfig(t){return{device_id:He(t)}}setConfig(t){if(!t)throw new Error("Invalid configuration");this._config={show_cost:!0,...t},this._open=_s(),this._view=ys()??t.flow_view??"diagram"}place(t){return this._config?.[t]??Jt[t]}getCardSize(){return this._open?7:4}getGridOptions(){return{columns:12,min_columns:6,rows:"auto"}}connectedCallback(){super.connectedCallback(),this._clock=window.setInterval(()=>{this._tick++,this._fetchLink()},5e3)}disconnectedCallback(){super.disconnectedCallback(),clearInterval(this._clock)}willUpdate(t){if((t.has("hass")||t.has("_config"))&&this.hass&&this._config){let e=this._config.device_id||He(this.hass);if(this._deviceId=e,!e){this._e={},this._ph=[];return}let i=(a,r,l)=>vs(this.hass,e,a,r,l);this._e=Object.fromEntries(["grid_power","pv_power","house_power","battery_power","battery_soc","tariff","energy_import","energy_export","import_today","import_month","export_today","export_month","cost_today","cost_month","price"].map(a=>[a,i("sensor",a)])),this._e.ok=i("binary_sensor","meter_ok"),this._ph=[1,2,3].map(a=>({p:i("sensor","power_phase",`_l${a}`),a:i("sensor","current_phase",`_l${a}`),v:i("sensor","voltage_phase",`_l${a}`)})),this._linkAt||this._fetchLink()}}async _fetchLink(){if(!(!this.hass?.connection||!this._deviceId||Date.now()-this._linkAt<9e3)){this._linkAt=Date.now();try{let t=await this.hass.connection.sendMessagePromise({type:"dabstracter/status",device_id:this._deviceId});this._link={ok:!!t.ok,last:t.last_update?Date.parse(t.last_update):null}}catch{this._link=null}}}t(t,e={}){let i=Rt[zt(this.hass)][t]??Rt.en[t]??t;for(let[a,r]of Object.entries(e))i=i.replace(`{${a}}`,String(r));return i}st(t){return t?this.hass?.states[t]:void 0}n(t){return at(this.st(this._e[t]))}_ago(t){let e=Math.max(0,Math.round((Date.now()-t)/1e3));return e<3?this.t("now"):e<60?this.t("s",{n:e}):e<3600?this.t("m",{n:Math.floor(e/60)}):this.t("h",{h:Math.floor(e/3600),m:Math.floor(e%3600/60)})}render(){if(!this.hass||!this._config)return c;let t=this.st(this._e.grid_power);if(!t)return d`<ha-card><div class="msg">${this.t("missing")}</div></ha-card>`;let e=this.hass.locale?.language||"en",i=t.state==="unavailable",a=this.st(this._e.ok),r=a?a.state==="on":!i,l=this.n("grid_power"),o=l==null?"":l>20?"imp":l<-20?"exp":"idle",[h,p]=l==null?["\u2014",""]:G(Math.abs(l),e).split(" "),u=i?this.t("unavailable"):r?o==="imp"?this.t("import"):o==="exp"?this.t("export"):this.t("idle"):this.t("stale"),f=this.n("tariff"),m={flow:()=>this._flow(e,i||!r),sources:()=>this._sources(e),today:()=>this._period("today",e),month:()=>this._period("month",e),price:()=>this._price(e),phases:()=>this._phases(e),totals:()=>this._totals(e)},b=Tt.filter(g=>this.place(g)==="show").map(g=>m[g]()).filter(g=>g!==c),_=Tt.filter(g=>this.place(g)==="details").map(g=>m[g]()).filter(g=>g!==c);return d`<ha-card class="${o}">
      ${this._config.title?d`<div class="title">${this._config.title}</div>`:c}
      <div class="hero">
        <div class="hst">
          <span class="dot ${i||!r?"flt":o}"></span><span>${u}</span>
          ${f!=null?d`<span class="chip">${this.t("tariff",{n:f})}</span>`:c}
        </div>
        <div class="hpow"><span class="arrow">${o==="imp"?"\u2193":o==="exp"?"\u2191":""}</span>${h}<small>${p}</small></div>
        ${this._gauge(l)}
      </div>
      ${b}
      ${_.length?d`
        <button class="more" aria-expanded=${this._open?"true":"false"}
          @click=${()=>{this._open=!this._open,ws(this._open)}}>
          ${this.t(this._open?"less":"details")}${A("chevron",this._open?"chev up":"chev")}</button>
        ${this._open?d`<div class="fold">${_}</div>`:c}`:c}
      ${this._footer()}
    </ha-card>`}_gauge(t){if(t==null)return c;let i=(this._ph.filter(r=>r.p||r.a||r.v).length||1)*230*16,a=Math.min(1,Math.abs(t)/i)*50;return d`<div class="gauge" aria-hidden="true">
      <i style="left:${t>0?50-a:50}%;width:${a}%;background:${t>0?v.grid:v.exp}"></i><b></b></div>`}_flow(t,e){let i=f=>!!this._e[f];if(!i("pv_power")&&!i("house_power")&&!i("battery_power")&&!i("battery_soc"))return c;let a=f=>i(f)?this.n(f)??0:null,r=this._config.show_car!==!1?Re(this.hass):null,l=this.n("house_power"),o=Xt(this.hass,this._deviceId),h={grid:this.n("grid_power"),pv:a("pv_power"),bat:a("battery_power"),soc:this.n("battery_soc"),ev:r?r.w:null,house:l!=null?Math.max(0,l-(r?.w??0)):null,plug:r?.plug},p={...o,ev:r?.day,houseNoEv:r?.day!=null&&o.house!=null?Math.max(0,o.house-r.day):null},u=zt(this.hass);return d`<div class="sec flow">
      <div class="flh"><span class="ph2">${A("flow")}<span>${this.t("flow")}</span></span>
        ${kt(this._view,u,f=>{this._view=f,xs(f)})}</div>
      ${this._view==="diagram"?xt(h,p,u,t,{stale:e,dark:yt(this.hass),motion:this._car}):Mt(h,u,t,this.n("price"),e)}</div>`}_sources(t){let e=h=>!!this._e[h];if(!e("pv_power")&&!e("house_power")&&!e("battery_power")&&!e("battery_soc"))return c;let i=this.n("pv_power"),a=this.n("house_power"),r=this.n("battery_power"),l=this.n("battery_soc"),o=[];if(e("pv_power")&&o.push(this._tile("sun",this.t("pv"),i==null?"\u2014":G(i,t),v.pv,(i??0)>10)),e("house_power")&&o.push(this._tile("home",this.t("house"),a==null?"\u2014":G(a,t),v.house,(a??0)>10)),e("battery_power")||e("battery_soc")){let h=r==null||Math.abs(r)<10?"":r<0?this.t("chg"):this.t("dis");o.push(this._tile("battery",l!=null?`${Math.round(l)} %`:this.t("battery"),r==null?"\u2014":G(Math.abs(r),t),v.bat,Math.abs(r??0)>10,h,l))}return d`<div class="tiles">${o}</div>`}_tile(t,e,i,a,r,l="",o=null){return d`<div class="tile ${r?"on":""}" style="--c:${a}">
      <div class="tl">${A(t)}<span>${e}</span></div>
      <div class="tv">${i}</div>
      ${l?d`<div class="ts">${l}</div>`:c}
      ${o!=null?d`<div class="soc"><i style="width:${Math.max(0,Math.min(100,o))}%"></i></div>`:c}
    </div>`}_period(t,e){let i=this.n(`import_${t}`),a=this.n(`export_${t}`),r=this.n(`cost_${t}`);if(!this._e[`import_${t}`]&&!this._e[`export_${t}`])return c;let l=!!this.st(this._e[`export_${t}`])?.attributes.partial,o=this._config.show_cost!==!1&&!!this._e[`cost_${t}`];return d`<div class="per">
      <div class="ph2">${A(t==="today"?"clock":"calendar")}<span>${this.t(t)}</span></div>
      <div class="pcells ${o?"c3":"c2"}">
        <div class="pc"><span><i style="background:${v.grid}"></i>${this.t("in")}</span><b>${i==null?"\u2014":Le(i,e)}<small> kWh</small></b></div>
        <div class="pc" title=${l?this.t("partial"):""}><span><i style="background:${v.exp}"></i>${this.t("out")}${l?"*":""}</span>
          <b>${a==null?"\u2014":Le(a,e)}<small> kWh</small></b></div>
        ${o?d`<div class="pc"><span>${A("receipt")}${this.t("cost")}</span>
          <b>${r==null?"\u2014":Math.round(r).toLocaleString(e)}<small> Ft</small></b></div>`:c}
      </div>
      ${l?d`<div class="note">* ${this.t("out")} ${this.t("partial")}</div>`:c}
    </div>`}_price(t){let e=this.st(this._e.price),i=at(e);if(!e||i==null)return c;let a=e.attributes,r=Number(a.usedWh),l=Number(a.limitWh);return d`<div class="sec">
      <div class="prow">
        <span class="ph2">${A("tag")}<span>${this.t("price")}</span></span>
        <b>${i.toLocaleString(t,{maximumFractionDigits:1})}<small> Ft/kWh</small></b>
        ${a.tier?d`<span class="tier ${a.tier==="high"?"high":"low"}">${this.t(a.tier==="high"?"high":"low")}</span>`:c}
      </div>
      ${l>0&&Number.isFinite(r)?d`<div class="pband">${St({usedKwh:r/1e3,limitKwh:l/1e3,monthly:a.monthly,partial:a.partial,tier:a.tier},zt(this.hass),t)}</div>`:c}
    </div>`}_phases(t){let e=this._ph.map((o,h)=>({i:h,w:at(this.st(o.p)),a:at(this.st(o.a)),v:at(this.st(o.v)),has:!!(o.p||o.a||o.v)})).filter(o=>o.has);if(!e.length)return c;let i=e.some(o=>o.w!=null),a=Math.max(230*16,...e.map(o=>Math.abs(o.w??0))),r=Math.max(16,...e.map(o=>o.a??0)),l=o=>`${o.toLocaleString(t,{maximumFractionDigits:1})} A`;return d`<div class="sec">
      <div class="ph2">${A("activity")}<span>${this.t("phases")}</span></div>
      ${e.map(o=>{let h=o.v!=null?`${Math.round(o.v)} V`:"";if(i){let u=o.w??0;return d`<div class="phr">
            <span class="phn">L${o.i+1}</span>
            <div class="phb"><i style="width:${Math.abs(u)/a*100}%;background:${u<0?v.exp:v.grid}"></i></div>
            <span class="phw">${o.w==null?"\u2014":`${u<0?"\u2191 ":""}${G(Math.abs(u),t)}`}</span>
            <span class="phm">${[o.a!=null?l(o.a):"",h].filter(Boolean).join(" \xB7 ")}</span>
          </div>`}let p=o.a!=null&&o.v!=null?`\u2248 ${G(o.a*o.v,t).replace("W","VA")}`:"";return d`<div class="phr">
          <span class="phn">L${o.i+1}</span>
          <div class="phb na"><i style="width:${(o.a??0)/r*100}%"></i></div>
          <span class="phw">${o.a==null?"\u2014":l(o.a)}</span>
          <span class="phm">${[h,p].filter(Boolean).join(" \xB7 ")}</span>
        </div>`})}
    </div>`}_totals(t){let e=this.n("energy_import"),i=this.n("energy_export");if(e==null&&i==null)return c;let a=r=>r==null?"\u2014":r.toLocaleString(t,{maximumFractionDigits:0});return d`<div class="sec tot">
      <div class="pc"><span><i style="background:${v.grid}"></i>${this.t("total_in")}</span><b>${a(e)}<small> kWh</small></b></div>
      <div class="pc"><span><i style="background:${v.exp}"></i>${this.t("total_out")}</span><b>${a(i)}<small> kWh</small></b></div>
    </div>`}_footer(){if(this._tick,!this._link||this._link.last==null)return c;let t=this._ago(this._link.last);return this._link.ok?this._open?d`<div class="foot">${this.t("updated",{t})}</div>`:c:d`<div class="foot err">${A("wifi-off")} ${this.t("offline",{t})}</div>`}};rt.properties={hass:{attribute:!1},_config:{state:!0},_link:{state:!0},_tick:{state:!0},_open:{state:!0},_view:{state:!0}},rt.styles=[k(wt),k($t),k(At),k(Et),Q`
    :host { --dab-accent: var(--primary-color, #38bdf8); }
    ha-card { display: block; padding: 14px 16px 10px; overflow: hidden; position: relative; }
    ha-card::before { content: ""; position: absolute; inset: 0 0 auto 0; height: 96px; pointer-events: none; opacity: .5;
      background: radial-gradient(120% 100% at 50% 0%, color-mix(in srgb, var(--glow, transparent) 22%, transparent), transparent 70%); }
    ha-card.imp { --glow: ${k(v.grid)}; }
    ha-card.exp { --glow: ${k(v.exp)}; }
    .title { font-size: 1.05rem; font-weight: 700; margin-bottom: 6px; position: relative; }
    .msg { padding: 8px; color: var(--secondary-text-color); }
    .hero { text-align: center; position: relative; }
    .hst { display: flex; align-items: center; justify-content: center; gap: 8px; font-weight: 700; font-size: .95rem; flex-wrap: wrap; }
    .dot { width: 10px; height: 10px; border-radius: 50%; background: var(--secondary-text-color); flex: none; }
    .dot.imp { background: ${k(v.grid)}; }
    .dot.exp { background: ${k(v.exp)}; animation: pulse 1.8s infinite; }
    .dot.idle { background: #10b981; }
    .dot.flt { background: var(--error-color, #ef4444); }
    @keyframes pulse { 0% { box-shadow: 0 0 0 0 rgba(56,189,248,.6); } 70% { box-shadow: 0 0 0 9px rgba(56,189,248,0); } 100% { box-shadow: 0 0 0 0 rgba(56,189,248,0); } }
    .chip { font-size: .72rem; font-weight: 700; padding: 2px 8px; border-radius: 999px; border: 1px solid var(--divider-color); color: var(--secondary-text-color); }
    .hpow { font-size: 2.4rem; font-weight: 800; line-height: 1.1; margin-top: 2px; font-variant-numeric: tabular-nums; }
    .hpow small { font-size: 1.05rem; font-weight: 700; color: var(--secondary-text-color); margin-left: 4px; }
    .arrow { font-size: 1.5rem; margin-right: 6px; vertical-align: 6px; }
    ha-card.imp .arrow { color: ${k(v.grid)}; }
    ha-card.exp .arrow { color: ${k(v.exp)}; }
    .gauge { position: relative; height: 6px; margin: 10px 2px 0; border-radius: 999px; background: rgba(128,128,128,.16); overflow: hidden; }
    .gauge i { position: absolute; top: 0; bottom: 0; border-radius: 999px; transition: left .6s, width .6s; }
    .gauge b { position: absolute; left: 50%; top: -2px; bottom: -2px; width: 2px; margin-left: -1px; background: var(--primary-text-color); opacity: .35; }
    .tiles { display: grid; grid-template-columns: repeat(auto-fit, minmax(0, 1fr)); gap: 8px; margin-top: 12px; }
    .tile { padding: 9px 10px; border-radius: 14px; border: 1px solid var(--divider-color); background: rgba(128,128,128,.05); min-width: 0; }
    .tile.on { border-color: color-mix(in srgb, var(--c) 55%, transparent); background: color-mix(in srgb, var(--c) 9%, transparent); }
    .tile.on .tl .ico { color: var(--c); }
    .tl { display: flex; gap: 5px; align-items: center; font-size: .75rem; color: var(--secondary-text-color); white-space: nowrap; overflow: hidden; }
    .tl span { overflow: hidden; text-overflow: ellipsis; }
    .tv { font-size: 1.1rem; font-weight: 800; margin-top: 2px; font-variant-numeric: tabular-nums; white-space: nowrap; }
    .ts { font-size: .7rem; color: var(--c); font-weight: 600; }
    .soc { height: 4px; border-radius: 999px; background: rgba(128,128,128,.2); margin-top: 6px; overflow: hidden; }
    .soc i { display: block; height: 100%; background: var(--c); border-radius: 999px; }
    .per, .sec { margin-top: 12px; padding-top: 10px; border-top: 1px solid var(--divider-color); }
    .ph2 { display: inline-flex; align-items: center; gap: 6px; font-weight: 700; font-size: .85rem; color: var(--secondary-text-color); }
    .ph2 .ico { color: var(--dab-accent); }
    .pcells { display: grid; gap: 8px; margin-top: 6px; }
    .pcells.c3 { grid-template-columns: 1fr 1fr 1fr; }
    .pcells.c2 { grid-template-columns: 1fr 1fr; }
    .pc { display: flex; flex-direction: column; gap: 1px; min-width: 0; }
    .pc span { display: flex; align-items: center; gap: 5px; font-size: .74rem; color: var(--secondary-text-color); white-space: nowrap; }
    .pc span i { width: 7px; height: 7px; border-radius: 50%; flex: none; }
    .pc span .ico { width: 1em; height: 1em; }
    .pc b { font-size: 1.05rem; font-weight: 800; font-variant-numeric: tabular-nums; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .pc b small { font-size: .72rem; color: var(--secondary-text-color); font-weight: 600; }
    .note { font-size: .68rem; color: var(--secondary-text-color); margin-top: 4px; }
    .prow { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
    .prow > b { margin-left: auto; font-size: 1.05rem; font-variant-numeric: tabular-nums; }
    .prow > b small { font-size: .72rem; color: var(--secondary-text-color); font-weight: 600; }
    .tier { font-size: .72rem; font-weight: 700; padding: 2px 8px; border-radius: 999px; }
    .tier.low { background: rgba(16,185,129,.15); color: #10b981; }
    .tier.high { background: rgba(249,115,22,.15); color: ${k(v.over)}; }
    .phr { display: grid; grid-template-columns: 24px 1fr auto; grid-template-rows: auto auto; column-gap: 10px; align-items: center; margin-top: 8px; }
    .phn { font-weight: 700; font-size: .8rem; color: var(--secondary-text-color); grid-row: span 2; }
    .phb { height: 7px; border-radius: 999px; background: rgba(128,128,128,.16); overflow: hidden; }
    .phb i { display: block; height: 100%; border-radius: 999px; transition: width .6s; }
    .phb.na i { background: var(--dab-accent); opacity: .7; }
    .phw { text-align: right; font-weight: 700; font-size: .88rem; font-variant-numeric: tabular-nums; white-space: nowrap; min-width: 56px; }
    .phm { grid-column: 2 / 4; font-size: .7rem; color: var(--secondary-text-color); font-variant-numeric: tabular-nums; }
    .tot { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
    .more { display: flex; align-items: center; justify-content: center; gap: 4px; width: 100%; min-height: 44px; margin-top: 6px;
      border: 0; background: none; color: var(--secondary-text-color); font: inherit; font-size: .85rem; font-weight: 600; cursor: pointer; touch-action: manipulation; }
    .more .chev { transform: rotate(90deg); transition: transform .2s; }
    .more .chev.up { transform: rotate(-90deg); }
    .more:focus-visible { outline: 2px solid var(--dab-accent); outline-offset: 2px; border-radius: 8px; }
    .fold > :first-child { margin-top: 0; }
    .flh { display: flex; justify-content: space-between; align-items: center; gap: 8px; margin-bottom: 8px; }
    .pband { margin-top: 8px; }
    .foot { margin-top: 8px; font-size: .72rem; color: var(--secondary-text-color); text-align: center; }
    .foot.err { color: var(--error-color, #ef4444); }
    @media (max-width: 380px) { .hpow { font-size: 2.1rem; } .pc b { font-size: .98rem; } .tv { font-size: 1rem; } ha-card { padding: 12px 12px 8px; } }
    @media (prefers-reduced-motion: reduce) { .dot.exp { animation: none; } }
  `];var Ct=class extends E{constructor(){super(...arguments);this._label=t=>this.t(t.name==="device_id"?"device":t.name)}setConfig(t){this._config=t}t(t){let e=zt(this.hass);return Rt[e][t]??Rt.en[t]??t}get _schema(){let t=e=>({name:e,selector:{select:{mode:"dropdown",options:[{value:"show",label:this.t("show")},{value:"details",label:this.t("fold")},{value:"hide",label:this.t("hide")}]}}});return[{name:"device_id",selector:{device:{integration:"dabstracter"}}},{name:"title",selector:{text:{}}},...Tt.map(t),{name:"show_cost",selector:{boolean:{}}},{name:"show_car",selector:{boolean:{}}},{name:"flow_view",selector:{select:{mode:"dropdown",options:[{value:"diagram",label:this.t("diagram")},{value:"bar",label:this.t("bar")}]}}}]}render(){if(!this.hass||!this._config)return c;let t={...Jt,show_cost:!0,show_car:!0,flow_view:"diagram",...this._config};return d`<ha-form .hass=${this.hass} .data=${t} .schema=${this._schema} .computeLabel=${this._label}
      @value-changed=${this._changed}></ha-form>`}_changed(t){let e={...t.detail.value};e.title||delete e.title;for(let i of Tt)e[i]===Jt[i]&&delete e[i];e.show_cost!==!1&&delete e.show_cost,e.show_car!==!1&&delete e.show_car,e.flow_view!=="bar"&&delete e.flow_view,this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:e},bubbles:!0,composed:!0}))}};Ct.properties={hass:{attribute:!1},_config:{state:!0}};customElements.get("dabstracter-p1-card")||customElements.define("dabstracter-p1-card",rt);customElements.get("dabstracter-p1-card-editor")||customElements.define("dabstracter-p1-card-editor",Ct);window.customCards=window.customCards||[];window.customCards.some(n=>n.type==="dabstracter-p1-card")||window.customCards.push({type:"dabstracter-p1-card",name:"DABSTRACTER P1 meter",description:"Grid import / export now, energy flow, today and this month, cost, solar, battery and phases from the DABSTRACTER P1 meter",preview:!0,documentationURL:"https://github.com/dabstracter/dabstracter-evse-ha"});var Pe={hu:{fuse:"Biztos\xEDt\xE9k korl\xE1toz",full:"Teljes \xE1rammal t\xF6lt",sun:"A napelem seg\xEDt",solar_full:"B\u0151ven s\xFCt a nap",solar:"Napelem-t\xF6bbletb\u0151l t\xF6lt",solar_min:"Kev\xE9s a napelem-t\xF6bblet",ramp:"Emeli az \xE1ramot",car:"Az aut\xF3 korl\xE1toz",inverter:"Inverterv\xE9delem",on:"T\xF6lt",room:"M\xE1r van szabad hely",s_room:"A biztos\xEDt\xE9k miatt cs\xF6kkent az \xE1ram, \xE9s k\xE9zi m\xF3dban nem emelkedik vissza mag\xE1t\xF3l.",s_ramp:"A t\xF6lt\u0151 l\xE9p\xE9sekben emel, am\xEDg van hely.",s_fast_w:"A h\xE1z most {kw} kW-ot haszn\xE1l. Ha kevesebbet fogyaszt, a t\xF6lt\u0151 mag\xE1t\xF3l emeli az \xE1ramot.",s_fast:"A h\xE1z most sokat fogyaszt. Ha kevesebbet, a t\xF6lt\u0151 mag\xE1t\xF3l emeli az \xE1ramot.",s_man_w:"A h\xE1z most {kw} kW-ot haszn\xE1l. K\xE9zi m\xF3dban az \xE1ram nem emelkedik vissza mag\xE1t\xF3l.",s_man:"A h\xE1z sokat fogyasztott. K\xE9zi m\xF3dban az \xE1ram nem emelkedik vissza mag\xE1t\xF3l.",s_sun:"A napelem most {kw} kW-ot ad, n\xE9lk\xFCle nem f\xE9rne a biztos\xEDt\xE9k al\xE1 a teljes \xE1ram.",s_solar_full:"A napelem-t\xF6bblet a fels\u0151 korl\xE1tot is el\xE9ri.",s_solar:"Ha t\xF6bb lesz a t\xF6bblet, a t\xF6lt\u0151 mag\xE1t\xF3l emeli az \xE1ramot.",s_solar_min:"Ez\xE9rt a legkisebb \xE1rammal t\xF6lt.",go_fast:"V\xE1lt\xE1s FAST m\xF3dra",k_house:"H\xE1z",k_house_net:"H\xE1z (napelem levonva)",k_car:"Aut\xF3",k_reserve:"Tartal\xE9k",k_free:"Szabad",k_fuse:"Biztos\xEDt\xE9k",k_sun:"Nap",k_bat:"Akku",k_grid:"H\xE1l\xF3zat",k_cap:"Korl\xE1t"},en:{fuse:"Limited by the fuse",full:"Charging at full current",sun:"Solar is helping",solar_full:"Plenty of sun",solar:"Charging from solar surplus",solar_min:"Little solar surplus",ramp:"Raising the current",car:"Limited by the car",inverter:"Inverter protection",on:"Charging",room:"There is room again",s_room:"The fuse lowered the current, and in manual mode it does not go back up by itself.",s_ramp:"The charger raises it step by step while there is room.",s_fast_w:"The house is using {kw} kW now. When it uses less, the charger raises the current by itself.",s_fast:"The house is using a lot now. When it uses less, the charger raises the current by itself.",s_man_w:"The house is using {kw} kW now. In manual mode the current does not go back up by itself.",s_man:"The house was using a lot. In manual mode the current does not go back up by itself.",s_sun:"Solar gives {kw} kW now; without it the full current would not fit under the fuse.",s_solar_full:"The solar surplus reaches the upper limit.",s_solar:"When there is more surplus, the charger raises the current by itself.",s_solar_min:"So it charges at the lowest current.",go_fast:"Switch to FAST",k_house:"House",k_house_net:"House (less solar)",k_car:"Car",k_reserve:"Reserve",k_free:"Free",k_fuse:"Fuse",k_sun:"Sun",k_bat:"Battery",k_grid:"Grid",k_cap:"Limit"}},Oe={fuse:["breaker","lim"],full:["bolt","ok"],sun:["sun","sun"],solar_full:["sun","sun"],solar:["sun","sun"],solar_min:["cloud","info"],ramp:["bolt","ok"],car:["car","info"],inverter:["shield","info"],on:["bolt","ok"],room:["bolt","info"]},$s="var(--why-reserve)",ks="var(--why-free)";function Ie(n,s,t,e){if(!n||!Oe[n.reason])return c;let i=g=>Pe[s]?.[g]??Pe.en[g]??"",[a,r]=Oe[n.reason],l=n.watts==null?null:(n.watts/1e3).toLocaleString(t,{minimumFractionDigits:1,maximumFractionDigits:1}),o=n.reason==="fuse"?`s_${n.mode==="man"?"man":"fast"}${l==null?"":"_w"}`:`s_${n.reason}`,h=i(o).replace("{kw}",l??""),p=n.bar,u=p?"fuse"in p?[[i(p.house_net?"k_house_net":"k_house"),p.house,v.house],[i("k_car"),p.car,v.ev],[i("k_reserve"),p.reserve,$s]]:[[i("k_sun"),p.sun,v.pv],[i("k_bat"),p.battery,v.bat],[i("k_grid"),p.grid,v.grid]]:[],f=p?"fuse"in p?p.fuse:p.cap:0,m=Math.max(f,u.reduce((g,y)=>g+y[1],0),1),b=u.filter(g=>g[1]>0);p&&"fuse"in p&&b.push([i("k_free"),p.free,ks]);let _=p?`${i("fuse"in p?"k_fuse":"k_cap")} ${f} A`:"";return d`<div class="whyb ${r}">
    <div class="wh"><span class="wi">${A(a)}</span><span>${i(n.reason)}</span><b>${n.set} / ${n.cap} A</b></div>
    ${p?d`<div class="wb" role="img" aria-label=${[...b.map(g=>`${g[0]} ${g[1]} A`),_].join(", ")}>
        ${u.map(g=>d`<i style="width:${g[1]/m*100}%;background:${g[2]}"></i>`)}</div>
      <div class="wk">${b.map(g=>d`<span><i style="background:${g[2]}"></i>${g[0]} ${g[1]} A</span>`)}<span>${_}</span></div>`:c}
    ${h?d`<p>${h}</p>`:c}
    ${e&&n.mode==="man"&&(n.reason==="fuse"||n.reason==="room")?d`<button class="btn wide" @click=${e}>${A("bolt")} ${i("go_fast")}</button>`:c}
  </div>`}var De=`
  .whyb { --why-free: rgba(128,128,128,.28); --why-reserve: rgba(128,128,128,.7); margin-top: 12px; padding: 11px 13px; border: 1px solid var(--divider-color); border-radius: 12px; background: rgba(128,128,128,.06); font-size: .85rem; }
  .whyb.lim { border-color: rgba(251,146,60,.45); background: rgba(251,146,60,.07); }
  .whyb .wh { display: flex; align-items: center; gap: 8px; font-weight: 700; font-size: .95rem; }
  .whyb .wh b { margin-left: auto; white-space: nowrap; font-variant-numeric: tabular-nums; }
  .whyb .wi { display: inline-flex; color: var(--secondary-text-color); }
  .whyb.lim .wi { color: #fb923c; } .whyb.sun .wi { color: #facc15; } .whyb.ok .wi { color: #10b981; }
  .whyb .wb { display: flex; height: 12px; margin-top: 10px; border-radius: 999px; overflow: hidden; background: var(--why-free); }
  .whyb .wb i { display: block; flex: none; height: 100%; box-shadow: inset -2px 0 0 var(--ha-card-background, var(--card-background-color, transparent)); transition: width .9s cubic-bezier(.2,.8,.2,1); }
  .whyb .wk { display: flex; flex-wrap: wrap; gap: 2px 12px; margin-top: 7px; color: var(--secondary-text-color); font-variant-numeric: tabular-nums; }
  .whyb .wk span { white-space: nowrap; } .whyb .wk span:last-child { margin-left: auto; }
  .whyb .wk i { display: inline-block; width: 8px; height: 8px; margin-right: 6px; border-radius: 50%; }
  .whyb p { margin: 8px 0 0; color: var(--secondary-text-color); }
  .whyb .btn { margin-top: 11px; }
  @media (prefers-reduced-motion: reduce) { .whyb .wb i { transition: none; } }
`;var Ms="0.6.0",dt={status:["sensor","ev_status"],power:["sensor","charging_power"],current:["sensor","charging_current"],session:["sensor","session_energy"],mode:["select","mode"],amps:["number","max_current"],start:["button","start"],stop:["button","stop"],cpwake:["button","cpwake"],band:["sensor","band_used"],band_limit:["sensor","band_limit"],price:["sensor","price"],pv:["sensor","pv_power"],grid:["sensor","grid_power"],house:["sensor","house_power"],battery:["sensor","battery_power"],soc:["sensor","battery_soc"],charging:["binary_sensor","charging"],limit:["binary_sensor","limit_active"],plan:["binary_sensor","plan_active"],plug:["binary_sensor","car_connected"],vg:["binary_sensor","inverter_protection"],today:["sensor","today_energy"],month:["sensor","month_energy"],total:["sensor","total_energy"]},ot=[["man","MAN"],["pv","PV"],["pv_eco","PV ECO"],["fast","FAST"]],As=[["soc",80],["soc",90],["soc",100],["kwh",10],["kwh",20],["kwh",30]],Ss=[10,20,30],Es=["06:00","07:00","08:00"],je="dabstracter-flow-view",Lt={en:{start:"START",stop:"STOP",mode:"Mode",cur_man:"Manual current",cur_cap:"Max current",band:"Discount band",low:"low price",high:"high price",flow:"Energy flow",sources:"In",loads:"Out",pv:"PV",grid:"Grid",battery:"Battery",house:"House",ev:"Car",export:"Export",charge:"Battery",unavailable:"Charger unavailable",missing:"Pick the DABSTRACTER device in the card editor.",cpwake:"Wake car (CP)",limit:"Charging limit",plan:"Target time",more:"More",over:"over the limit",device:"Charger",title:"Title",show_band:"Show discount band",show_flow:"Show energy flow",show_stats:"Show today / month / total",show_limits:"Show limit and target time",flow_view:"Energy flow view",show_why:"Show why this is the current",entities:"Entities (optional overrides)",mode_d0:"Manual: fixed current, no solar control.",mode_d1:"Solar surplus only; stops when there is not enough.",mode_d2:"Solar surplus + minimum current from the grid.",mode_d3:"Fastest: the most the fuse allows.",none:"none",clear:"Clear limit",cancel:"Cancel",set:"Set",how_much:"How much",by_when:"Ready by",eta:"ETA",left:"left",today:"Today",month:"This month",total:"Total",bar:"Bar",diagram:"Diagram",updated:"Updated {t} ago",offline:"No connection to the charger \xB7 last data {t} ago",now:"just now",s:"{n} s",m:"{n} min",h:"{h} h {m} min",limit_set:"Limit set",plan_set:"Target time set",details:"Details",less:"Less",plug_in:"Plug in the car",view:"Layout",compact:"Compact",full:"Full",band_short:"Band",limit_short:"Limit",plan_short:"Ready by",nothing_flows:"No power flow",manual:"manual",cap:"max",min_short:"min",self:"self",pv_long:"Solar",house_tot:"House total",grid_in:"From grid",bat_chg:"Charging",bat_dis:"Discharging",ev_own:"{n} % own",vg:"Inverter protection",vg_watch:"watching",vg_on:"on",vg_act:"active",vg_min:"active, at least {a} A",vg_mode:"on, but it does not work in this mode (PV and PV ECO only)"},hu:{start:"START",stop:"STOP",mode:"\xDCzemm\xF3d",cur_man:"K\xE9zi \xE1ram",cur_cap:"Max. \xE1ram",band:"Kedvezm\xE9nyes s\xE1v",low:"kedvezm\xE9nyes \xE1r",high:"magas \xE1r",flow:"Energiafolyam",sources:"Be",loads:"Ki",pv:"PV",grid:"H\xE1l\xF3zat",battery:"Akku",house:"H\xE1z",ev:"Aut\xF3",export:"Bet\xE1pl\xE1l\xE1s",charge:"Akku",unavailable:"A t\xF6lt\u0151 nem el\xE9rhet\u0151",missing:"V\xE1laszd ki a DABSTRACTER eszk\xF6zt a k\xE1rtya-szerkeszt\u0151ben.",cpwake:"Aut\xF3 \xE9breszt\xE9se (CP)",limit:"T\xF6lt\xE9si limit",plan:"C\xE9lid\u0151s t\xF6lt\xE9s",more:"Tov\xE1bbiak",over:"a s\xE1v felett",device:"T\xF6lt\u0151",title:"C\xEDm",show_band:"Kedvezm\xE9nyes s\xE1v mutat\xE1sa",show_flow:"Energiafolyam mutat\xE1sa",show_stats:"Mai / havi / \xF6sszes kWh mutat\xE1sa",show_limits:"Limit \xE9s c\xE9lid\u0151 mutat\xE1sa",flow_view:"Energiafolyam n\xE9zet",show_why:"Mi\xE9rt ennyi az \xE1ram, mutat\xE1sa",entities:"Entit\xE1sok (opcion\xE1lis fel\xFCl\xEDr\xE1s)",mode_d0:"K\xE9zi: fix \xE1ram, napelem-szab\xE1lyoz\xE1s n\xE9lk\xFCl.",mode_d1:"Csak napelem-t\xF6bblet; ha kev\xE9s, le\xE1ll.",mode_d2:"Napelem-t\xF6bblet + minimum \xE1ram a h\xE1l\xF3zatr\xF3l.",mode_d3:"Leggyorsabb: amennyit a biztos\xEDt\xE9k enged.",none:"nincs",clear:"Limit t\xF6rl\xE9se",cancel:"Megszak\xEDt\xE1s",set:"Be\xE1ll\xEDt\xE1s",how_much:"Mennyit",by_when:"Mikorra",eta:"v\xE1rhat\xF3",left:"h\xE1tra",today:"Ma",month:"E h\xF3nap",total:"\xD6sszesen",bar:"S\xE1v",diagram:"Diagram",updated:"Friss\xEDtve {t}",offline:"Nincs kapcsolat a t\xF6lt\u0151vel \xB7 utols\xF3 adat {t}",now:"most",s:"{n} mp-e",m:"{n} perce",h:"{h} \xF3 {m} perce",limit_set:"Limit be\xE1ll\xEDtva",plan_set:"C\xE9lid\u0151 be\xE1ll\xEDtva",details:"R\xE9szletek",less:"Kevesebb",plug_in:"Csatlakoztasd az aut\xF3t",view:"Elrendez\xE9s",compact:"Kompakt",full:"Teljes",band_short:"S\xE1v",limit_short:"Limit",plan_short:"K\xE9sz",nothing_flows:"Nincs energia\xE1raml\xE1s",manual:"k\xE9zi",cap:"max",min_short:"perc",self:"\xF6nell\xE1t\xE1s",pv_long:"Napelem",house_tot:"H\xE1z \xF6sszesen",grid_in:"H\xE1l\xF3zatb\xF3l",bat_chg:"Akku t\xF6lt\xE9s",bat_dis:"Akku kis\xFCt\xE9s",ev_own:"{n} % saj\xE1t",vg:"Inverterv\xE9delem",vg_watch:"figyel",vg_on:"bekapcsolva",vg_act:"akt\xEDv",vg_min:"akt\xEDv, legal\xE1bb {a} A",vg_mode:"bekapcsolva, de ebben a m\xF3dban nem m\u0171k\xF6dik (csak PV \xE9s PV ECO)"}};function Y(n){return(n?.locale?.language||n?.language||"en").startsWith("hu")?"hu":"en"}function zs(n,s){let t={},e=Object.values(n.entities||{});for(let i of Object.keys(dt)){let a=s.entities?.[i];if(a){t[i]=a;continue}if(!s.device_id)continue;let[r,l]=dt[i],o=e.find(h=>h.device_id===s.device_id&&h.platform==="dabstracter"&&h.translation_key===l&&h.entity_id.startsWith(r+"."));o&&(t[i]=o.entity_id)}return t}function We(n){return Object.values(n.entities||{}).find(t=>t.platform==="dabstracter"&&t.device_id&&t.translation_key==="ev_status")?.device_id}var $=n=>{if(!n)return null;let s=Number(n.state);return Number.isFinite(s)&&n.state!==""?s:null};function lt(n,s){return Math.abs(n)>=1e3?`${(n/1e3).toLocaleString(s,{minimumFractionDigits:1,maximumFractionDigits:1})} kW`:`${Math.round(n)} W`}function Be(n,s,t=1){return`${n.toLocaleString(s,{maximumFractionDigits:t})} kWh`}function Cs(){try{let n=localStorage.getItem(je);return n==="bar"||n==="diagram"?n:null}catch{return null}}function Ts(n){try{localStorage.setItem(je,n)}catch{}}var Ve="dabstracter-details-open";function Rs(){try{return localStorage.getItem(Ve)==="1"}catch{return!1}}function Hs(n){try{localStorage.setItem(Ve,n?"1":"0")}catch{}}var ct=class extends E{constructor(){super(...arguments);this._pendingA=null;this._busy="";this._more=!1;this._view="bar";this._planKwh=null;this._planTime=null;this._link=null;this._tick=0;this._open=!1;this._aTimer=0;this._clock=0;this._ents={};this._linkAt=0;this._car=new K}static getConfigElement(){return document.createElement("dabstracter-charger-card-editor")}static getStubConfig(t){return{device_id:We(t)}}setConfig(t){if(!t)throw new Error("Invalid configuration");this._config={show_band:!0,show_flow:!0,show_stats:!0,show_limits:!0,show_why:!0,...t},this._view=Cs()??t.flow_view??"bar",this._open=Rs()}getCardSize(){return this._config?.view==="full"?9:this._open?8:4}getGridOptions(){return{columns:12,min_columns:6,rows:"auto"}}connectedCallback(){super.connectedCallback(),this._clock=window.setInterval(()=>{this._tick++,this._fetchLink()},5e3)}disconnectedCallback(){super.disconnectedCallback(),clearInterval(this._clock)}willUpdate(t){if((t.has("hass")||t.has("_config"))&&this.hass&&this._config){let e=this._config.device_id||this._config.entities?this._config:{...this._config,device_id:We(this.hass)};this._ents=zs(this.hass,e);let i=this._ents.status;this._deviceId=e.device_id||(i?this.hass.entities?.[i]?.device_id:void 0),this._linkAt||this._fetchLink()}}async _fetchLink(){if(!(!this.hass?.connection||!this._deviceId||Date.now()-this._linkAt<9e3)){this._linkAt=Date.now();try{let t=await this.hass.connection.sendMessagePromise({type:"dabstracter/status",device_id:this._deviceId});this._link={ok:!!t.ok,last:t.last_update?Date.parse(t.last_update):null}}catch{this._link=null}}}t(t,e={}){let i=Y(this.hass),a=Lt[i][t]??Lt.en[t]??t;for(let[r,l]of Object.entries(e))a=a.replace(`{${r}}`,String(l));return a}s(t){let e=this._ents[t];return e?this.hass?.states[e]:void 0}_ago(t){let e=Math.max(0,Math.round((Date.now()-t)/1e3));return e<3?this.t("now"):e<60?this.t("s",{n:e}):e<3600?this.t("m",{n:Math.floor(e/60)}):this.t("h",{h:Math.floor(e/3600),m:Math.floor(e%3600/60)})}_dur(t){let e=Math.floor(t/3600),i=Math.floor(t%3600/60),a=Y(this.hass)==="hu";return e?`${e} ${a?"\xF3":"h"} ${i} ${this.t("min_short")}`:`${i} ${this.t("min_short")}`}async _call(t,e,i,a,r){if(!this.hass)return!1;this._busy=a;try{return await this.hass.callService(t,e,i),r&&this._toast(r),!0}catch(l){return this._toast(l?.message||String(l)),!1}finally{this._busy=""}}_toast(t){this.dispatchEvent(new CustomEvent("hass-notification",{detail:{message:t},bubbles:!0,composed:!0}))}_press(t){let e=this._ents[t];if(e){if(navigator.vibrate)try{navigator.vibrate(20)}catch{}this._call("button","press",{entity_id:e},t)}}_mode(t){let e=this._ents.mode;e&&this._call("select","select_option",{entity_id:e,option:t},"mode:"+t)}_setA(t){let e=this.s("amps");if(!e)return;let i=Number(e.attributes.min??6),a=Number(e.attributes.max??32);this._pendingA=Math.max(i,Math.min(a,Math.round(t))),clearTimeout(this._aTimer),this._aTimer=window.setTimeout(async()=>{let r=this._pendingA;r!=null&&(await this._call("number","set_value",{entity_id:e.entity_id,value:r},"amps"),this._pendingA=null)},900)}_step(t){let e=this.s("amps");e&&this._setA((this._pendingA??$(e)??Number(e.attributes.min??6))+t)}_setLimit(t,e){this._deviceId&&this._call("dabstracter","set_limit",{device_id:this._deviceId,type:t,value:e},`lim:${t}:${e}`,this.t("limit_set"))}_clearLimit(){this._deviceId&&this._call("dabstracter","set_limit",{device_id:this._deviceId,clear:!0},"lim:clear")}async _setPlan(){if(!this._deviceId||this._planKwh==null||!this._planTime)return;await this._call("dabstracter","set_plan",{device_id:this._deviceId,type:"kwh",value:this._planKwh,time:this._planTime},"plan:set",this.t("plan_set"))&&(this._planKwh=null,this._planTime=null)}_cancelPlan(){this._deviceId&&this._call("dabstracter","set_plan",{device_id:this._deviceId,cancel:!0},"plan:cancel")}_setView(t){this._view=t,Ts(t)}_unit(t){return t==="soc"?" %":t==="km"?" km":" kWh"}render(){if(!this.hass||!this._config)return c;let t=this.s("status");if(!t)return d`<ha-card><div class="msg">${this.t("missing")}</div></ha-card>`;let e=this.hass.locale?.language||"en",i=t.state==="unavailable",a=t.state,r=a==="charging"||a==="charging_vent"?"chg":["cp_pe_short","rcmu_fault","diode_short","over_dlb","fault"].includes(a)?"flt":a==="stopped"?"stp":["connected","connected_b2","init"].includes(a)?"con":"",l=r==="chg",o=i?this.t("unavailable"):this.hass.formatEntityState?.(t)??a,h=this.s("mode"),p=ot.findIndex(([S])=>S===h?.state),u=$(this.s("power")),[f,m]=u==null?["\u2014",""]:lt(u,e).split(" "),b=[],_=$(this.s("current"));l&&_!=null&&b.push(`${_.toLocaleString(e,{maximumFractionDigits:1})} A`);let g=this.s("session"),y=$(g);if(y!=null&&y>0){b.push(Be(y,e,2));let S=Number(g?.attributes.duration_s);S>0&&b.push(this._dur(S));let R=g?.attributes.cost;R!=null&&Number.isFinite(Number(R))&&b.push(`${Math.round(Number(R)).toLocaleString(e)} Ft`)}let w=[],M=this.s("limit"),z=this.s("plan");return M?.state==="on"&&w.push(`${this.t("limit")}: ${this._limitText(M.attributes,e)}`),z?.state==="on"&&w.push(`${this.t("plan")}: ${this._planText(z.attributes)}`),this._config.view!=="full"?this._compact({loc:e,unavailable:i,cls:r,charging:l,stText:o,modeSt:h,modeIdx:p,pw:u,pv:f,pu:m,sub:b,st:a}):d`<ha-card>
      ${this._config.title?d`<div class="title">${this._config.title}</div>`:c}
      <div class="hero">
        <div class="hst"><span class="hdot ${i?"flt":r}"></span><span>${o}</span>
          ${p>=0?d`<span class="hmode">${ot[p][1]}</span>`:c}</div>
        <div class="hpow">${f}<small>${m}</small></div>
        <div class="hsub">${b.join(" \xB7 ")}</div>
        ${w.length?d`<div class="hsub">${w.join(" \xB7 ")}</div>`:c}
        <div class="bigrow">
          <button class="bigbtn go ${l?"dim":""} ${this._busy==="start"?"busy":""}" ?disabled=${i||!this._ents.start||!!this._busy}
            @click=${()=>this._press("start")}>${this.t("start")}</button>
          <button class="bigbtn stop ${l?"":"dim"} ${this._busy==="stop"?"busy":""}" ?disabled=${i||!this._ents.stop||!!this._busy}
            @click=${()=>this._press("stop")}>${this.t("stop")}</button>
        </div>
        ${this.s("cpwake")?d`<div class="hfoot"><button class="lnk" @click=${()=>this._more=!this._more}>${this.t("more")} ${this._more?"\u25B4":"\u25BE"}</button></div>
          ${this._more?d`<button class="btn wide" ?disabled=${i||!!this._busy} @click=${()=>this._press("cpwake")}>${this.t("cpwake")}</button>`:c}`:c}
      </div>

      ${h?d`<div class="sec">
        <div class="h2">${this.t("mode")}</div>
        <div class="segm">${ot.map(([S,R])=>d`<button class="${h.state===S?"on":""} ${this._busy==="mode:"+S?"busy":""}"
          ?disabled=${i||!!this._busy} @click=${()=>this._mode(S)}>${R}</button>`)}</div>
        ${p>=0?d`<p class="desc">${this.t("mode_d"+p)}</p>`:c}
        ${this._inverter(e,p)}
        ${this._why(e,l,p)}
      </div>`:c}

      ${this._amps(i,p===0)}
      ${this._config.show_limits!==!1?this._limits(i,e):c}
      ${this._config.show_band!==!1?this._band(e):c}
      ${this._config.show_stats!==!1?this._stats(e):c}
      ${this._config.show_flow!==!1?this._flow(e,u):c}
      ${this._footer()}
    </ha-card>`}_inverter(t,e){let i=this.s("vg");if(!i||i.state!=="on"&&i.state!=="off")return c;let{voltage:a,min_current:r}=i.attributes,l;return e===0||e===3?l=this.t("vg_mode"):(l=i.state==="on"?r?this.t("vg_min",{a:r}):this.t("vg_act"):this.t(a!=null?"vg_watch":"vg_on"),a!=null&&(l+=` \xB7 ${Number(a).toLocaleString(t,{minimumFractionDigits:1,maximumFractionDigits:1})} V`)),d`<p class="desc vg">${this.t("vg")}: ${l}</p>`}_why(t,e,i){if(this._config.show_why===!1||!e||this._link&&!this._link.ok)return c;let a=i===0&&!this._busy?()=>this._mode("fast"):void 0;return Ie(this.s("current")?.attributes.why,Y(this.hass),t,a)}_limitText(t,e){let i=`${t.value}${this._unit(t.type)}`;return t.remainWh!=null&&(i+=` \xB7 ${Be(t.remainWh/1e3,e)} ${this.t("left")}`),i}_planText(t){let e=`${t.value}${this._unit(t.type)}`;return t.deadlineHm&&(e+=` \xB7 ${t.deadlineHm}`),t.etaHm&&(e+=` \xB7 ${this.t("eta")} ${t.etaHm}`),e}_amps(t,e){let i=this.s("amps");if(!i)return c;let a=Number(i.attributes.min??6),r=Number(i.attributes.max??32),l=this._pendingA??$(i);return d`<div class="sec">
      <div class="h2">${this.t(e?"cur_man":"cur_cap")}</div>
      <div class="amp">
        <button class="step" ?disabled=${t} @click=${()=>this._step(-1)} aria-label="−1 A">−</button>
        <div class="aval ${this._pendingA!=null?"dirty":""}">${l??"\u2014"}<small>A</small></div>
        <button class="step" ?disabled=${t} @click=${()=>this._step(1)} aria-label="+1 A">+</button>
      </div>
      <input class="range" type="range" min=${a} max=${r} step="1" .value=${String(l??a)} ?disabled=${t}
        aria-label=${this.t(e?"cur_man":"cur_cap")} @input=${o=>this._setA(Number(o.target.value))} />
      <div class="arange"><span>${a} A</span><span>${r} A</span></div>
    </div>`}_limits(t,e){let i=this.s("limit"),a=this.s("plan");if(!i&&!a)return c;let r=t||!!this._busy||!this._deviceId,l=i?.state==="on",o=a?.state==="on";return d`
      ${i?d`<details class="sec fold">
        <summary><span>${this.t("limit")}</span><span class="fs ${l?"act":""}">${l?this._limitText(i.attributes,e):this.t("none")}</span></summary>
        <div class="chips">${As.map(([h,p])=>{let u=l&&i.attributes.type===h&&Number(i.attributes.value)===p;return d`<button class="chip ${u?"on":""} ${this._busy===`lim:${h}:${p}`?"busy":""}" ?disabled=${r}
            @click=${()=>this._setLimit(h,p)}>${p}${this._unit(h)}</button>`})}</div>
        ${l?d`<button class="btn wide ${this._busy==="lim:clear"?"busy":""}" ?disabled=${r} @click=${this._clearLimit}>${this.t("clear")}</button>`:c}
      </details>`:c}
      ${a?d`<details class="sec fold">
        <summary><span>${this.t("plan")}</span><span class="fs ${o?"act":""}">${o?this._planText(a.attributes):this.t("none")}</span></summary>
        <div class="lbl">${this.t("how_much")}</div>
        <div class="chips">${Ss.map(h=>d`<button class="chip ${this._planKwh===h?"on":""}" ?disabled=${r}
          @click=${()=>this._planKwh=h}>${h} kWh</button>`)}</div>
        <div class="lbl">${this.t("by_when")}</div>
        <div class="chips">${Es.map(h=>d`<button class="chip ${this._planTime===h?"on":""}" ?disabled=${r}
          @click=${()=>this._planTime=h}>${h}</button>`)}</div>
        <div class="row2">
          <button class="btn prim ${this._busy==="plan:set"?"busy":""}" ?disabled=${r||this._planKwh==null||!this._planTime}
            @click=${this._setPlan}>${this.t("set")}</button>
          ${o?d`<button class="btn ${this._busy==="plan:cancel"?"busy":""}" ?disabled=${r} @click=${this._cancelPlan}>${this.t("cancel")}</button>`:c}
        </div>
      </details>`:c}`}_band(t){let e=this.s("band"),i=$(this.s("band_limit")),a=$(e);if(a==null||!i)return c;let r=e.attributes;return d`<div class="sec">${St({usedKwh:a,limitKwh:i,monthly:r.monthly,partial:r.partial,tier:r.tier,price:$(this.s("price"))},Y(this.hass),t)}</div>`}_stats(t){let e=["today","month","total"].map(i=>[i,$(this.s(i))]).filter(([,i])=>i!=null);return e.length?d`<div class="sec stats">${e.map(([i,a])=>d`<div class="st">
      <span>${this.t(i)}</span><b>${a.toLocaleString(t,{maximumFractionDigits:i==="total"?0:1})}<small> kWh</small></b></div>`)}</div>`:c}_flow(t,e){let i=$(this.s("pv")),a=$(this.s("grid")),r=$(this.s("house")),l=$(this.s("battery"));if(i==null&&a==null)return c;let o=Y(this.hass),h=!!(this._link&&!this._link.ok),p={grid:a,pv:i,bat:l,soc:$(this.s("soc")),ev:e??0,house:r,plug:Zt(this.s("plug"))},{src:u,dst:f}=Qt(p,o),m=(b,_)=>d`<div class="lg"><div class="lgh"><b>${b}</b><b>${lt(_.reduce((g,y)=>g+y.w,0),t)}</b></div>
      ${_.map(g=>d`<div class="lgi"><span><i style="background:${g.c}"></i>${g.label}</span><b>${lt(g.w,t)}</b></div>`)}</div>`;return d`<div class="sec">
      <div class="flh"><div class="h2">${this.t("flow")}</div>${kt(this._view,o,b=>this._setView(b))}</div>
      ${this._view==="diagram"?xt(p,this._day(),o,t,{stale:h,dark:yt(this.hass),motion:this._car}):Mt(p,o,t,$(this.s("price")),h)}
      <div class="lgs">${m(this.t("sources"),u)}${m(this.t("loads"),f)}</div>
    </div>`}_day(){let t=$(this.s("today")),e=t!=null?t*1e3:null,i=this.hass?Te(this.hass):null;return e==null&&!i?null:{ev:e,gridIn:i?.gridIn,gridOut:i?.gridOut,houseNoEv:i?.house!=null&&e!=null?Math.max(0,i.house-e):null}}_compact(t){let{loc:e,unavailable:i,cls:a,charging:r,stText:l,modeSt:o,modeIdx:h,pv:p,pu:u}=t,f=t.sub.length?t.sub:t.st==="ready"&&!i?[this.t("plug_in")]:[],m=r?"stop":"start",b=this.s("amps"),_=this._pendingA??$(b),g=this._link&&!this._link.ok;return d`<ha-card class="cmp ${a}">
      ${this._config.title?d`<div class="title">${this._config.title}</div>`:c}
      <div class="ch">
        <div class="cs">
          <span class="hdot ${i?"flt":a}"></span><span class="cst">${l}</span>
          ${h>=0?d`<span class="hmode">${ot[h][1]}</span>`:c}
        </div>
        <div class="cpw ${f.length?"two":""}">${p}<small>${u}</small></div>
        ${f.length?d`<div class="csub">${f.map(y=>d`<span>${y}</span>`)}</div>`:c}
      </div>
      ${this._rail(e,t.pw,r)}
      <div class="cact">
        <button class="cbtn ${m} ${this._busy===m?"busy":""}" ?disabled=${i||!this._ents[m]||!!this._busy}
          @click=${()=>this._press(m)}>${this.t(m)}</button>
        ${b?d`<div class="camp ${this._pendingA!=null?"dirty":""}">
          <button ?disabled=${i} @click=${()=>this._step(-1)} aria-label="−1 A">−</button>
          <div class="cav"><b>${_??"\u2014"}<small>A</small></b><span>${this.t(h===0?"manual":"cap")}</span></div>
          <button ?disabled=${i} @click=${()=>this._step(1)} aria-label="+1 A">+</button>
        </div>`:c}
      </div>
      ${o?d`<div class="segm cseg">${ot.map(([y,w])=>d`<button class="${o.state===y?"on":""} ${this._busy==="mode:"+y?"busy":""}"
        ?disabled=${i||!!this._busy} @click=${()=>this._mode(y)}>${w}</button>`)}</div>`:c}
      ${this._inverter(e,h)}
      ${this._why(e,r,h)}
      <button class="cmore" aria-expanded=${this._open?"true":"false"} @click=${()=>{this._open=!this._open,Hs(this._open)}}>
        ${this.t(this._open?"less":"details")}<span class="chev ${this._open?"up":""}"></span></button>
      ${this._open?d`<div class="cdet">
        ${b?this._slider(i,h===0):c}
        ${this._config.show_limits!==!1?this._limits(i,e):c}
        ${this._config.show_band!==!1?this._band(e):c}
        ${this._config.show_stats!==!1?this._stats(e):c}
        ${this._config.show_flow!==!1?this._flow(e,t.pw):c}
        ${this.s("cpwake")?d`<div class="sec"><button class="btn wide" ?disabled=${i||!!this._busy}
          @click=${()=>this._press("cpwake")}>${this.t("cpwake")}</button></div>`:c}
        ${this._footer()}
      </div>`:g?this._footer():c}
    </ha-card>`}_rail(t,e,i){let a=$(this.s("pv")),r=$(this.s("grid")),l=$(this.s("battery")),o=[];a&&a>0&&o.push({w:a,c:v.pv,label:this.t("pv")}),r&&r>0&&o.push({w:r,c:v.grid,label:this.t("grid")}),l&&l>0&&o.push({w:l,c:v.bat,label:this.t("battery")});let h=a!=null||r!=null,p=o.reduce((w,M)=>w+M.w,0),u=[...o].sort((w,M)=>M.w-w.w)[0],f=r!=null&&r<-20?-r:0,m=[],b=$(this.s("band")),_=$(this.s("band_limit"));if(this._config.show_band!==!1&&b!=null&&_){let w=b/_*100;m.push(d`<span class="pill" style="--pc:${nt(w)}">${this.t("band_short")} ${Math.round(w)} %</span>`)}let g=this.s("limit"),y=this.s("plan");return g?.state==="on"&&m.push(d`<span class="pill" style="--pc:${v.ev}">${this.t("limit_short")} ${g.attributes.value}${this._unit(g.attributes.type)}</span>`),y?.state==="on"&&y.attributes.deadlineHm&&m.push(d`<span class="pill" style="--pc:${v.ev}">${this.t("plan_short")} ${y.attributes.deadlineHm}</span>`),!h&&!m.length?c:d`<div class="rail">
      ${h?d`<div class="rbar ${i&&(e??0)>0?"live":""}">${o.map(w=>d`<i style="flex:${w.w/Math.max(p,1)};background:${w.c}"></i>`)}</div>`:c}
      <div class="rtx">
        <span class="rsrc">${h?u?d`${o.map(w=>d`<span><i style="background:${w.c}"></i>${w.label} ${lt(w.w,t)}</span>`)}`:this.t("nothing_flows"):""}${f?d`<span><i style="background:${v.exp}"></i>${this.t("export")} ${lt(f,t)}</span>`:c}</span>
        ${m.length?d`<span class="pills">${m}</span>`:c}
      </div>
    </div>`}_slider(t,e){let i=this.s("amps");if(!i)return c;let a=Number(i.attributes.min??6),r=Number(i.attributes.max??32),l=this._pendingA??$(i);return d`<div class="sec">
      <div class="h2">${this.t(e?"cur_man":"cur_cap")}</div>
      <input class="range" type="range" min=${a} max=${r} step="1" .value=${String(l??a)} ?disabled=${t}
        aria-label=${this.t(e?"cur_man":"cur_cap")} @input=${o=>this._setA(Number(o.target.value))} />
      <div class="arange"><span>${a} A</span><span>${r} A</span></div>
    </div>`}_footer(){if(this._tick,!this._link||this._link.last==null)return c;let t=this._ago(this._link.last);return this._link.ok?d`<div class="foot">${this.t("updated",{t})}</div>`:d`<div class="foot err">${this.t("offline",{t})}</div>`}};ct.properties={hass:{attribute:!1},_config:{state:!0},_pendingA:{state:!0},_busy:{state:!0},_more:{state:!0},_view:{state:!0},_planKwh:{state:!0},_planTime:{state:!0},_link:{state:!0},_tick:{state:!0},_open:{state:!0}},ct.styles=[k(wt),k($t),k(At),k(Et),Q`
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
    .stats { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px; }
    .st { display: flex; flex-direction: column; gap: 2px; padding: 8px 10px; border-radius: 12px; background: rgba(128,128,128,.08); min-width: 0; }
    .st span { font-size: .78rem; color: var(--secondary-text-color); }
    .st b { font-size: 1.1rem; font-variant-numeric: tabular-nums; white-space: nowrap; }
    .st small { font-size: .75rem; font-weight: 600; color: var(--secondary-text-color); }
    .flh { display: flex; justify-content: space-between; align-items: center; gap: 8px; margin-bottom: 8px; }
    .flh .h2 { margin: 0; }
    .lgs { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 4px 16px; margin-top: 10px; font-size: .82rem; }
    .lgh { display: flex; justify-content: space-between; border-bottom: 1px solid var(--divider-color); padding-bottom: 3px; }
    .lgi { display: flex; justify-content: space-between; gap: 6px; padding: 4px 0; border-bottom: 1px solid var(--divider-color); font-variant-numeric: tabular-nums; }
    .lgi b { white-space: nowrap; }
    .lgi span { display: flex; align-items: center; gap: 6px; min-width: 0; }
    .lgi i { width: 8px; height: 8px; border-radius: 50%; flex: none; }
    .foot { margin-top: 14px; text-align: center; font-size: .78rem; color: var(--secondary-text-color); }
    .foot.err { color: var(--error-color, #ef4444); }
    @media (prefers-reduced-motion: reduce) { .hdot.chg { animation: none; } }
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
  `,k(De)];var Ht=class extends E{constructor(){super(...arguments);this._label=t=>["device_id","title","view","show_band","show_flow","show_stats","show_limits","show_why","flow_view"].includes(t.name)?this.t(t.name==="device_id"?"device":t.name):`${t.name} (${dt[t.name]?.join(".")??""})`}setConfig(t){this._config=t}t(t){let e=Y(this.hass);return Lt[e][t]??Lt.en[t]??t}get _schema(){return[{name:"device_id",selector:{device:{integration:"dabstracter"}}},{name:"title",selector:{text:{}}},{name:"view",selector:{select:{mode:"list",options:[{value:"compact",label:this.t("compact")},{value:"full",label:this.t("full")}]}}},{type:"grid",name:"",schema:[{name:"show_why",selector:{boolean:{}}},{name:"show_limits",selector:{boolean:{}}},{name:"show_band",selector:{boolean:{}}},{name:"show_stats",selector:{boolean:{}}},{name:"show_flow",selector:{boolean:{}}}]},{name:"flow_view",selector:{select:{mode:"dropdown",options:[{value:"bar",label:this.t("bar")},{value:"diagram",label:this.t("diagram")}]}}},{type:"expandable",name:"entities",title:this.t("entities"),schema:Object.keys(dt).map(t=>({name:t,selector:{entity:{domain:dt[t][0]}}}))}]}render(){if(!this.hass||!this._config)return c;let t={view:"compact",show_band:!0,show_flow:!0,show_stats:!0,show_limits:!0,show_why:!0,flow_view:"bar",...this._config};return d`<ha-form .hass=${this.hass} .data=${t} .schema=${this._schema} .computeLabel=${this._label}
      @value-changed=${this._changed}></ha-form>`}_changed(t){let e={...t.detail.value};if(e.entities){let i=Object.fromEntries(Object.entries(e.entities).filter(([,a])=>!!a));Object.keys(i).length?e.entities=i:delete e.entities}e.title||delete e.title,this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:e},bubbles:!0,composed:!0}))}};Ht.properties={hass:{attribute:!1},_config:{state:!0}};customElements.get("dabstracter-charger-card")||customElements.define("dabstracter-charger-card",ct);customElements.get("dabstracter-charger-card-editor")||customElements.define("dabstracter-charger-card-editor",Ht);window.customCards=window.customCards||[];window.customCards.some(n=>n.type==="dabstracter-charger-card")||window.customCards.push({type:"dabstracter-charger-card",name:"DABSTRACTER charger",description:"START / STOP, mode, current, limit, target time, discount band and energy flow for the DABSTRACTER EVSE",preview:!0,documentationURL:"https://github.com/dabstracter/dabstracter-evse-ha"});console.info(`%c DABSTRACTER-CHARGER-CARD %c ${Ms} `,"background:#10b981;color:#04150f;font-weight:700","");export{zs as resolveEntities};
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

lit-html/directive.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/directives/unsafe-html.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/directives/unsafe-svg.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)
*/
