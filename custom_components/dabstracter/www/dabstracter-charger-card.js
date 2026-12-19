var lt=globalThis,ct=lt.ShadowRoot&&(lt.ShadyCSS===void 0||lt.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,wt=Symbol(),Bt=new WeakMap,K=class{constructor(e,t,s){if(this._$cssResult$=!0,s!==wt)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o,t=this.t;if(ct&&e===void 0){let s=t!==void 0&&t.length===1;s&&(e=Bt.get(t)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),s&&Bt.set(t,e))}return e}toString(){return this.cssText}},S=a=>new K(typeof a=="string"?a:a+"",void 0,wt),G=(a,...e)=>{let t=a.length===1?a[0]:e.reduce((s,i,n)=>s+(r=>{if(r._$cssResult$===!0)return r.cssText;if(typeof r=="number")return r;throw Error("Value passed to 'css' function must be a 'css' function result: "+r+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+a[n+1],a[0]);return new K(t,a,wt)},Ft=(a,e)=>{if(ct)a.adoptedStyleSheets=e.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(let t of e){let s=document.createElement("style"),i=lt.litNonce;i!==void 0&&s.setAttribute("nonce",i),s.textContent=t.cssText,a.appendChild(s)}},kt=ct?a=>a:a=>a instanceof CSSStyleSheet?(e=>{let t="";for(let s of e.cssRules)t+=s.cssText;return S(t)})(a):a;var{is:we,defineProperty:ke,getOwnPropertyDescriptor:Ae,getOwnPropertyNames:Me,getOwnPropertySymbols:Se,getPrototypeOf:Ee}=Object,dt=globalThis,Wt=dt.trustedTypes,Ce=Wt?Wt.emptyScript:"",ze=dt.reactiveElementPolyfillSupport,q=(a,e)=>a,At={toAttribute(a,e){switch(e){case Boolean:a=a?Ce:null;break;case Object:case Array:a=a==null?a:JSON.stringify(a)}return a},fromAttribute(a,e){let t=a;switch(e){case Boolean:t=a!==null;break;case Number:t=a===null?null:Number(a);break;case Object:case Array:try{t=JSON.parse(a)}catch{t=null}}return t}},Kt=(a,e)=>!we(a,e),Vt={attribute:!0,type:String,converter:At,reflect:!1,useDefault:!1,hasChanged:Kt};Symbol.metadata??=Symbol("metadata"),dt.litPropertyMetadata??=new WeakMap;var T=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=Vt){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){let s=Symbol(),i=this.getPropertyDescriptor(e,s,t);i!==void 0&&ke(this.prototype,e,i)}}static getPropertyDescriptor(e,t,s){let{get:i,set:n}=Ae(this.prototype,e)??{get(){return this[t]},set(r){this[t]=r}};return{get:i,set(r){let l=i?.call(this);n?.call(this,r),this.requestUpdate(e,l,s)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??Vt}static _$Ei(){if(this.hasOwnProperty(q("elementProperties")))return;let e=Ee(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(q("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(q("properties"))){let t=this.properties,s=[...Me(t),...Se(t)];for(let i of s)this.createProperty(i,t[i])}let e=this[Symbol.metadata];if(e!==null){let t=litPropertyMetadata.get(e);if(t!==void 0)for(let[s,i]of t)this.elementProperties.set(s,i)}this._$Eh=new Map;for(let[t,s]of this.elementProperties){let i=this._$Eu(t,s);i!==void 0&&this._$Eh.set(i,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let t=[];if(Array.isArray(e)){let s=new Set(e.flat(1/0).reverse());for(let i of s)t.unshift(kt(i))}else e!==void 0&&t.push(kt(e));return t}static _$Eu(e,t){let s=t.attribute;return s===!1?void 0:typeof s=="string"?s:typeof e=="string"?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map,t=this.constructor.elementProperties;for(let s of t.keys())this.hasOwnProperty(s)&&(e.set(s,this[s]),delete this[s]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Ft(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,s){this._$AK(e,s)}_$ET(e,t){let s=this.constructor.elementProperties.get(e),i=this.constructor._$Eu(e,s);if(i!==void 0&&s.reflect===!0){let n=(s.converter?.toAttribute!==void 0?s.converter:At).toAttribute(t,s.type);this._$Em=e,n==null?this.removeAttribute(i):this.setAttribute(i,n),this._$Em=null}}_$AK(e,t){let s=this.constructor,i=s._$Eh.get(e);if(i!==void 0&&this._$Em!==i){let n=s.getPropertyOptions(i),r=typeof n.converter=="function"?{fromAttribute:n.converter}:n.converter?.fromAttribute!==void 0?n.converter:At;this._$Em=i;let l=r.fromAttribute(t,n.type);this[i]=l??this._$Ej?.get(i)??l,this._$Em=null}}requestUpdate(e,t,s,i=!1,n){if(e!==void 0){let r=this.constructor;if(i===!1&&(n=this[e]),s??=r.getPropertyOptions(e),!((s.hasChanged??Kt)(n,t)||s.useDefault&&s.reflect&&n===this._$Ej?.get(e)&&!this.hasAttribute(r._$Eu(e,s))))return;this.C(e,t,s)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(e,t,{useDefault:s,reflect:i,wrapped:n},r){s&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,r??t??this[e]),n!==!0||r!==void 0)||(this._$AL.has(e)||(this.hasUpdated||s||(t=void 0),this._$AL.set(e,t)),i===!0&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[i,n]of this._$Ep)this[i]=n;this._$Ep=void 0}let s=this.constructor.elementProperties;if(s.size>0)for(let[i,n]of s){let{wrapped:r}=n,l=this[i];r!==!0||this._$AL.has(i)||l===void 0||this.C(i,void 0,n,l)}}let e=!1,t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(s=>s.hostUpdate?.()),this.update(t)):this._$EM()}catch(s){throw e=!1,this._$EM(),s}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(e){}firstUpdated(e){}};T.elementStyles=[],T.shadowRootOptions={mode:"open"},T[q("elementProperties")]=new Map,T[q("finalized")]=new Map,ze?.({ReactiveElement:T}),(dt.reactiveElementVersions??=[]).push("2.1.2");var Rt=globalThis,Gt=a=>a,ht=Rt.trustedTypes,qt=ht?ht.createPolicy("lit-html",{createHTML:a=>a}):void 0,te="$lit$",L=`lit$${Math.random().toFixed(9).slice(2)}$`,ee="?"+L,Te=`<${ee}>`,I=document,Q=()=>I.createComment(""),J=a=>a===null||typeof a!="object"&&typeof a!="function",Lt=Array.isArray,Re=a=>Lt(a)||typeof a?.[Symbol.iterator]=="function",Mt=`[ 	
\f\r]`,Y=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Yt=/-->/g,Qt=/>/g,N=RegExp(`>|${Mt}(?:([^\\s"'>=/]+)(${Mt}*=${Mt}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Jt=/'/g,Xt=/"/g,se=/^(?:script|style|textarea|title)$/i,Ht=a=>(e,...t)=>({_$litType$:a,strings:e,values:t}),d=Ht(1),W=Ht(2),es=Ht(3),R=Symbol.for("lit-noChange"),c=Symbol.for("lit-nothing"),Zt=new WeakMap,O=I.createTreeWalker(I,129);function ie(a,e){if(!Lt(a)||!a.hasOwnProperty("raw"))throw Error("invalid template strings array");return qt!==void 0?qt.createHTML(e):e}var Le=(a,e)=>{let t=a.length-1,s=[],i,n=e===2?"<svg>":e===3?"<math>":"",r=Y;for(let l=0;l<t;l++){let o=a[l],h,u,p=-1,g=0;for(;g<o.length&&(r.lastIndex=g,u=r.exec(o),u!==null);)g=r.lastIndex,r===Y?u[1]==="!--"?r=Yt:u[1]!==void 0?r=Qt:u[2]!==void 0?(se.test(u[2])&&(i=RegExp("</"+u[2],"g")),r=N):u[3]!==void 0&&(r=N):r===N?u[0]===">"?(r=i??Y,p=-1):u[1]===void 0?p=-2:(p=r.lastIndex-u[2].length,h=u[1],r=u[3]===void 0?N:u[3]==='"'?Xt:Jt):r===Xt||r===Jt?r=N:r===Yt||r===Qt?r=Y:(r=N,i=void 0);let m=r===N&&a[l+1].startsWith("/>")?" ":"";n+=r===Y?o+Te:p>=0?(s.push(h),o.slice(0,p)+te+o.slice(p)+L+m):o+L+(p===-2?l:m)}return[ie(a,n+(a[t]||"<?>")+(e===2?"</svg>":e===3?"</math>":"")),s]},X=class a{constructor({strings:e,_$litType$:t},s){let i;this.parts=[];let n=0,r=0,l=e.length-1,o=this.parts,[h,u]=Le(e,t);if(this.el=a.createElement(h,s),O.currentNode=this.el.content,t===2||t===3){let p=this.el.content.firstChild;p.replaceWith(...p.childNodes)}for(;(i=O.nextNode())!==null&&o.length<l;){if(i.nodeType===1){if(i.hasAttributes())for(let p of i.getAttributeNames())if(p.endsWith(te)){let g=u[r++],m=i.getAttribute(p).split(L),b=/([.?@])?(.*)/.exec(g);o.push({type:1,index:n,name:b[2],strings:m,ctor:b[1]==="."?Et:b[1]==="?"?Ct:b[1]==="@"?zt:F}),i.removeAttribute(p)}else p.startsWith(L)&&(o.push({type:6,index:n}),i.removeAttribute(p));if(se.test(i.tagName)){let p=i.textContent.split(L),g=p.length-1;if(g>0){i.textContent=ht?ht.emptyScript:"";for(let m=0;m<g;m++)i.append(p[m],Q()),O.nextNode(),o.push({type:2,index:++n});i.append(p[g],Q())}}}else if(i.nodeType===8)if(i.data===ee)o.push({type:2,index:n});else{let p=-1;for(;(p=i.data.indexOf(L,p+1))!==-1;)o.push({type:7,index:n}),p+=L.length-1}n++}}static createElement(e,t){let s=I.createElement("template");return s.innerHTML=e,s}};function B(a,e,t=a,s){if(e===R)return e;let i=s!==void 0?t._$Co?.[s]:t._$Cl,n=J(e)?void 0:e._$litDirective$;return i?.constructor!==n&&(i?._$AO?.(!1),n===void 0?i=void 0:(i=new n(a),i._$AT(a,t,s)),s!==void 0?(t._$Co??=[])[s]=i:t._$Cl=i),i!==void 0&&(e=B(a,i._$AS(a,e.values),i,s)),e}var St=class{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:t},parts:s}=this._$AD,i=(e?.creationScope??I).importNode(t,!0);O.currentNode=i;let n=O.nextNode(),r=0,l=0,o=s[0];for(;o!==void 0;){if(r===o.index){let h;o.type===2?h=new Z(n,n.nextSibling,this,e):o.type===1?h=new o.ctor(n,o.name,o.strings,this,e):o.type===6&&(h=new Tt(n,this,e)),this._$AV.push(h),o=s[++l]}r!==o?.index&&(n=O.nextNode(),r++)}return O.currentNode=I,i}p(e){let t=0;for(let s of this._$AV)s!==void 0&&(s.strings!==void 0?(s._$AI(e,s,t),t+=s.strings.length-2):s._$AI(e[t])),t++}},Z=class a{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,s,i){this.type=2,this._$AH=c,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=s,this.options=i,this._$Cv=i?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,t=this._$AM;return t!==void 0&&e?.nodeType===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=B(this,e,t),J(e)?e===c||e==null||e===""?(this._$AH!==c&&this._$AR(),this._$AH=c):e!==this._$AH&&e!==R&&this._(e):e._$litType$!==void 0?this.$(e):e.nodeType!==void 0?this.T(e):Re(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==c&&J(this._$AH)?this._$AA.nextSibling.data=e:this.T(I.createTextNode(e)),this._$AH=e}$(e){let{values:t,_$litType$:s}=e,i=typeof s=="number"?this._$AC(e):(s.el===void 0&&(s.el=X.createElement(ie(s.h,s.h[0]),this.options)),s);if(this._$AH?._$AD===i)this._$AH.p(t);else{let n=new St(i,this),r=n.u(this.options);n.p(t),this.T(r),this._$AH=n}}_$AC(e){let t=Zt.get(e.strings);return t===void 0&&Zt.set(e.strings,t=new X(e)),t}k(e){Lt(this._$AH)||(this._$AH=[],this._$AR());let t=this._$AH,s,i=0;for(let n of e)i===t.length?t.push(s=new a(this.O(Q()),this.O(Q()),this,this.options)):s=t[i],s._$AI(n),i++;i<t.length&&(this._$AR(s&&s._$AB.nextSibling,i),t.length=i)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){let s=Gt(e).nextSibling;Gt(e).remove(),e=s}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},F=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,s,i,n){this.type=1,this._$AH=c,this._$AN=void 0,this.element=e,this.name=t,this._$AM=i,this.options=n,s.length>2||s[0]!==""||s[1]!==""?(this._$AH=Array(s.length-1).fill(new String),this.strings=s):this._$AH=c}_$AI(e,t=this,s,i){let n=this.strings,r=!1;if(n===void 0)e=B(this,e,t,0),r=!J(e)||e!==this._$AH&&e!==R,r&&(this._$AH=e);else{let l=e,o,h;for(e=n[0],o=0;o<n.length-1;o++)h=B(this,l[s+o],t,o),h===R&&(h=this._$AH[o]),r||=!J(h)||h!==this._$AH[o],h===c?e=c:e!==c&&(e+=(h??"")+n[o+1]),this._$AH[o]=h}r&&!i&&this.j(e)}j(e){e===c?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}},Et=class extends F{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===c?void 0:e}},Ct=class extends F{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==c)}},zt=class extends F{constructor(e,t,s,i,n){super(e,t,s,i,n),this.type=5}_$AI(e,t=this){if((e=B(this,e,t,0)??c)===R)return;let s=this._$AH,i=e===c&&s!==c||e.capture!==s.capture||e.once!==s.once||e.passive!==s.passive,n=e!==c&&(s===c||i);i&&this.element.removeEventListener(this.name,this,s),n&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},Tt=class{constructor(e,t,s){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=s}get _$AU(){return this._$AM._$AU}_$AI(e){B(this,e)}};var He=Rt.litHtmlPolyfillSupport;He?.(X,Z),(Rt.litHtmlVersions??=[]).push("3.3.3");var ne=(a,e,t)=>{let s=t?.renderBefore??e,i=s._$litPart$;if(i===void 0){let n=t?.renderBefore??null;s._$litPart$=i=new Z(e.insertBefore(Q(),n),n,void 0,t??{})}return i._$AI(a),i};var Pt=globalThis,C=class extends T{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=ne(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return R}};C._$litElement$=!0,C.finalized=!0,Pt.litElementHydrateSupport?.({LitElement:C});var Pe=Pt.litElementPolyfillSupport;Pe?.({LitElement:C});(Pt.litElementVersions??=[]).push("4.2.2");var ae={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},ut=a=>(...e)=>({_$litDirective$:a,values:e}),pt=class{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,t,s){this._$Ct=e,this._$AM=t,this._$Ci=s}_$AS(e,t){return this.update(e,t)}update(e,t){return this.render(...t)}};var D=class extends pt{constructor(e){if(super(e),this.it=c,e.type!==ae.CHILD)throw Error(this.constructor.directiveName+"() can only be used in child bindings")}render(e){if(e===c||e==null)return this._t=void 0,this.it=e;if(e===R)return e;if(typeof e!="string")throw Error(this.constructor.directiveName+"() called with a non-string value");if(e===this.it)return this._t;this.it=e;let t=[e];return t.raw=t,this._t={_$litType$:this.constructor.resultType,strings:t,values:[]}}};D.directiveName="unsafeHTML",D.resultType=1;var bs=ut(D);var tt=class extends D{};tt.directiveName="unsafeSVG",tt.resultType=2;var re=ut(tt);var Ne={sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2.500v2M12 19.500v2M2.500 12h2M19.500 12h2M5.300 5.300l1.400 1.400M17.300 17.300l1.400 1.400M5.300 18.700l1.400-1.400M17.300 6.700l1.400-1.400"/>',home:'<path d="M4 11l8-7 8 7"/><path d="M6 9.500V20h12V9.500M10 20v-6h4v6"/>',battery:'<rect x="3" y="7.5" width="16" height="9" rx="2"/><path d="M21 10.5v3M6.5 10.5v3M9.5 10.5v3"/>',"grid-power":'<path d="M8 21l4-18 4 18M6.5 8h11M5.5 13h13M9 21h6"/>',bolt:'<path d="M13 2.5L5.5 13H11l-1 8.5L17.500 11H12l1-8.500z"/>',chevron:'<path d="M9 5.5l6.5 6.5L9 18.5"/>',calendar:'<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M8 3v4M16 3v4"/>',receipt:'<path d="M6 3h12v18l-3-2-3 2-3-2-3 2V3z"/><path d="M9 8h6M9 12h6"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',tag:'<path d="M3.5 12.5V4h8.5l8.5 8.5-8.5 8.5-8.5-8.5z"/><circle cx="8" cy="8.5" r="1.2"/>',activity:'<path d="M3 12h4l2.5-6 5 12 2.5-6h4"/>',gauge:'<path d="M4.5 17a8 8 0 1 1 15 0"/><path d="M12 13l3.5-4"/><circle cx="12" cy="13.5" r="1"/>',alert:'<path d="M12 4l9 15.5H3L12 4z"/><path d="M12 10v4"/><path d="M12 17v.01" stroke-width="2.5"/>',"wifi-off":'<path d="M3.5 9.5a12 12 0 0 1 4.5-2.8M13 6.2a12 12 0 0 1 7.5 3.3M6.5 12.5a7.5 7.5 0 0 1 3-1.8M9.5 15.5a3 3 0 0 1 5 0M4 4l16 16"/>',car:'<path d="M4 16.500v-3.500l2-5h12l2 5v3.500M4 16.500h16M5.500 16.500v2.500M18.500 16.500v2.500M4.500 13h15"/>',charger:'<rect x="5" y="3" width="9" height="18" rx="2"/><path d="M8 7.5h3M9.5 11l-1.5 3h3l-1.5 3"/><path d="M14 9h2.5a2 2 0 0 1 2 2v5.5a1.5 1.5 0 0 0 3 0V8l-2-2.5"/>',plug:'<path d="M9 2.5v4.5M15 2.5v4.5M6 7h12v4a6 6 0 0 1-12 0V7zM12 17v4.5"/>',play:'<path d="M8 5.5v13l10-6.5-10-6.5z"/>',stop:'<rect x="6.5" y="6.5" width="11" height="11" rx="1.5"/>',flow:'<circle cx="5.5" cy="12" r="2.5"/><circle cx="18.5" cy="6" r="2.5"/><circle cx="18.5" cy="18" r="2.5"/><path d="M8 12h4l4-5M12 12l4 5"/>',chart:'<path d="M4 4v16h16"/><path d="M7 15l4-4 3 3 5-7"/>'};function H(a,e=""){return d`<svg class="ico ${e}" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${re(Ne[a])}</svg>`}var mt=`
  .ico { width: 1.2em; height: 1.2em; vertical-align: -0.22em; fill: none; stroke: currentColor; stroke-width: 1.5; stroke-linecap: round; stroke-linejoin: round; flex: 0 0 auto; }
  .ico.lg { width: 1.6em; height: 1.6em; }
`;var ft=["sources","today","month","price","phases","totals"],Nt={sources:"show",today:"show",month:"show",price:"details",phases:"details",totals:"hide"},M={pv:"#facc15",grid:"#3b82f6",house:"#2dd4bf",bat:"#22c55e",exp:"#38bdf8"},ce="dabstracter-p1-details-open",bt={en:{import:"From grid",export:"To grid",idle:"Balanced",pv:"Solar",house:"House",battery:"Battery",chg:"charging",dis:"discharging",phases:"Phases",total_in:"Imported total",total_out:"Exported total",tariff:"Tariff {n}",stale:"No meter data",unavailable:"P1 meter unavailable",missing:"Pick the DABSTRACTER P1 meter in the card editor.",device:"P1 meter",title:"Title",today:"Today",month:"This month",in:"Import",out:"Export",cost:"Cost",price:"Electricity price",low:"low price",high:"high price",band:"Discount band",details:"Details",less:"Less",sources:"Solar \xB7 house \xB7 battery",totals:"Lifetime totals",show_cost:"Show cost",show:"Show",hide:"Hide",fold:"Under Details",partial:"since the start of Home Assistant",updated:"Updated {t} ago",offline:"No connection to the meter \xB7 last data {t} ago",now:"just now",s:"{n} s",m:"{n} min",h:"{h} h {m} min"},hu:{import:"V\xE9telez\xE9s",export:"Bet\xE1pl\xE1l\xE1s",idle:"Egyens\xFAlyban",pv:"Napelem",house:"H\xE1z",battery:"Akku",chg:"t\xF6lt\xE9s",dis:"kis\xFCt\xE9s",phases:"F\xE1zisok",total_in:"V\xE9telezett \xF6sszesen",total_out:"Bet\xE1pl\xE1lt \xF6sszesen",tariff:"{n}. tarifa",stale:"Nincs m\xE9r\u0151-adat",unavailable:"A P1 m\xE9r\u0151 nem el\xE9rhet\u0151",missing:"V\xE1laszd ki a DABSTRACTER P1 m\xE9r\u0151t a k\xE1rtya-szerkeszt\u0151ben.",device:"P1 m\xE9r\u0151",title:"C\xEDm",today:"Ma",month:"E h\xF3nap",in:"V\xE9tel",out:"Bet\xE1p.",cost:"K\xF6lts\xE9g",price:"\xC1ram\xE1r",low:"kedvezm\xE9nyes \xE1r",high:"magas \xE1r",band:"Kedvezm\xE9nyes s\xE1v",details:"R\xE9szletek",less:"Kevesebb",sources:"Napelem \xB7 h\xE1z \xB7 akku",totals:"\xD6sszes\xEDt\u0151k (m\xE9r\u0151\xE1ll\xE1s)",show_cost:"K\xF6lts\xE9g mutat\xE1sa",show:"L\xE1tszik",hide:"Rejtve",fold:"R\xE9szletek alatt",partial:"a Home Assistant indul\xE1sa \xF3ta",updated:"Friss\xEDtve {t}",offline:"Nincs kapcsolat a m\xE9r\u0151vel \xB7 utols\xF3 adat {t}",now:"most",s:"{n} mp-e",m:"{n} perce",h:"{h} \xF3 {m} perce"}};function de(a){return(a?.locale?.language||a?.language||"en").startsWith("hu")?"hu":"en"}function Oe(a,e,t,s,i){return Object.values(a.entities||{}).find(n=>n.device_id===e&&n.platform==="dabstracter"&&n.translation_key===s&&n.entity_id.startsWith(t+".")&&(!i||n.entity_id.endsWith(i)))?.entity_id}function oe(a){return Object.values(a.entities||{}).find(e=>e.platform==="dabstracter"&&e.translation_key==="meter_ok"&&e.device_id)?.device_id}var et=a=>{if(!a||a.state===""||a.state==="unknown"||a.state==="unavailable")return null;let e=Number(a.state);return Number.isFinite(e)?e:null};function V(a,e){return Math.abs(a)>=1e3?`${(a/1e3).toLocaleString(e,{minimumFractionDigits:1,maximumFractionDigits:1})} kW`:`${Math.round(a)} W`}function le(a,e){return a.toLocaleString(e,{maximumFractionDigits:a>=100?0:1})}function Ie(){try{return localStorage.getItem(ce)==="1"}catch{return!1}}function De(a){try{localStorage.setItem(ce,a?"1":"0")}catch{}}var st=class extends C{constructor(){super(...arguments);this._link=null;this._tick=0;this._open=!1;this._e={};this._ph=[];this._linkAt=0;this._clock=0}static getConfigElement(){return document.createElement("dabstracter-p1-card-editor")}static getStubConfig(t){return{device_id:oe(t)}}setConfig(t){if(!t)throw new Error("Invalid configuration");this._config={show_cost:!0,...t},this._open=Ie()}place(t){return this._config?.[t]??Nt[t]}getCardSize(){return this._open?7:4}getGridOptions(){return{columns:12,min_columns:6,rows:"auto"}}connectedCallback(){super.connectedCallback(),this._clock=window.setInterval(()=>{this._tick++,this._fetchLink()},5e3)}disconnectedCallback(){super.disconnectedCallback(),clearInterval(this._clock)}willUpdate(t){if((t.has("hass")||t.has("_config"))&&this.hass&&this._config){let s=this._config.device_id||oe(this.hass);if(this._deviceId=s,!s){this._e={},this._ph=[];return}let i=(n,r,l)=>Oe(this.hass,s,n,r,l);this._e=Object.fromEntries(["grid_power","pv_power","house_power","battery_power","battery_soc","tariff","energy_import","energy_export","import_today","import_month","export_today","export_month","cost_today","cost_month","price"].map(n=>[n,i("sensor",n)])),this._e.ok=i("binary_sensor","meter_ok"),this._ph=[1,2,3].map(n=>({p:i("sensor","power_phase",`_l${n}`),a:i("sensor","current_phase",`_l${n}`),v:i("sensor","voltage_phase",`_l${n}`)})),this._linkAt||this._fetchLink()}}async _fetchLink(){if(!(!this.hass?.connection||!this._deviceId||Date.now()-this._linkAt<9e3)){this._linkAt=Date.now();try{let t=await this.hass.connection.sendMessagePromise({type:"dabstracter/status",device_id:this._deviceId});this._link={ok:!!t.ok,last:t.last_update?Date.parse(t.last_update):null}}catch{this._link=null}}}t(t,s={}){let i=bt[de(this.hass)][t]??bt.en[t]??t;for(let[n,r]of Object.entries(s))i=i.replace(`{${n}}`,String(r));return i}st(t){return t?this.hass?.states[t]:void 0}n(t){return et(this.st(this._e[t]))}_ago(t){let s=Math.max(0,Math.round((Date.now()-t)/1e3));return s<3?this.t("now"):s<60?this.t("s",{n:s}):s<3600?this.t("m",{n:Math.floor(s/60)}):this.t("h",{h:Math.floor(s/3600),m:Math.floor(s%3600/60)})}render(){if(!this.hass||!this._config)return c;let t=this.st(this._e.grid_power);if(!t)return d`<ha-card><div class="msg">${this.t("missing")}</div></ha-card>`;let s=this.hass.locale?.language||"en",i=t.state==="unavailable",n=this.st(this._e.ok),r=n?n.state==="on":!i,l=this.n("grid_power"),o=l==null?"":l>20?"imp":l<-20?"exp":"idle",[h,u]=l==null?["\u2014",""]:V(Math.abs(l),s).split(" "),p=i?this.t("unavailable"):r?o==="imp"?this.t("import"):o==="exp"?this.t("export"):this.t("idle"):this.t("stale"),g=this.n("tariff"),m={sources:()=>this._sources(s),today:()=>this._period("today",s),month:()=>this._period("month",s),price:()=>this._price(s),phases:()=>this._phases(s),totals:()=>this._totals(s)},b=ft.filter(v=>this.place(v)==="show").map(v=>m[v]()).filter(v=>v!==c),k=ft.filter(v=>this.place(v)==="details").map(v=>m[v]()).filter(v=>v!==c);return d`<ha-card class="${o}">
      ${this._config.title?d`<div class="title">${this._config.title}</div>`:c}
      <div class="hero">
        <div class="hst">
          <span class="dot ${i||!r?"flt":o}"></span><span>${p}</span>
          ${g!=null?d`<span class="chip">${this.t("tariff",{n:g})}</span>`:c}
        </div>
        <div class="hpow"><span class="arrow">${o==="imp"?"\u2193":o==="exp"?"\u2191":""}</span>${h}<small>${u}</small></div>
        ${this._gauge(l)}
      </div>
      ${b}
      ${k.length?d`
        <button class="more" aria-expanded=${this._open?"true":"false"}
          @click=${()=>{this._open=!this._open,De(this._open)}}>
          ${this.t(this._open?"less":"details")}${H("chevron",this._open?"chev up":"chev")}</button>
        ${this._open?d`<div class="fold">${k}</div>`:c}`:c}
      ${this._footer()}
    </ha-card>`}_gauge(t){if(t==null)return c;let i=(this._ph.filter(r=>r.p||r.a||r.v).length||1)*230*16,n=Math.min(1,Math.abs(t)/i)*50;return d`<div class="gauge" aria-hidden="true">
      <i style="left:${t>0?50-n:50}%;width:${n}%;background:${t>0?M.grid:M.exp}"></i><b></b></div>`}_sources(t){let s=h=>!!this._e[h];if(!s("pv_power")&&!s("house_power")&&!s("battery_power")&&!s("battery_soc"))return c;let i=this.n("pv_power"),n=this.n("house_power"),r=this.n("battery_power"),l=this.n("battery_soc"),o=[];if(s("pv_power")&&o.push(this._tile("sun",this.t("pv"),i==null?"\u2014":V(i,t),M.pv,(i??0)>10)),s("house_power")&&o.push(this._tile("home",this.t("house"),n==null?"\u2014":V(n,t),M.house,(n??0)>10)),s("battery_power")||s("battery_soc")){let h=r==null||Math.abs(r)<10?"":r<0?this.t("chg"):this.t("dis");o.push(this._tile("battery",l!=null?`${Math.round(l)} %`:this.t("battery"),r==null?"\u2014":V(Math.abs(r),t),M.bat,Math.abs(r??0)>10,h,l))}return d`<div class="tiles">${o}</div>`}_tile(t,s,i,n,r,l="",o=null){return d`<div class="tile ${r?"on":""}" style="--c:${n}">
      <div class="tl">${H(t)}<span>${s}</span></div>
      <div class="tv">${i}</div>
      ${l?d`<div class="ts">${l}</div>`:c}
      ${o!=null?d`<div class="soc"><i style="width:${Math.max(0,Math.min(100,o))}%"></i></div>`:c}
    </div>`}_period(t,s){let i=this.n(`import_${t}`),n=this.n(`export_${t}`),r=this.n(`cost_${t}`);if(!this._e[`import_${t}`]&&!this._e[`export_${t}`])return c;let l=!!this.st(this._e[`export_${t}`])?.attributes.partial,o=this._config.show_cost!==!1&&!!this._e[`cost_${t}`];return d`<div class="per">
      <div class="ph2">${H(t==="today"?"clock":"calendar")}<span>${this.t(t)}</span></div>
      <div class="pcells ${o?"c3":"c2"}">
        <div class="pc"><span><i style="background:${M.grid}"></i>${this.t("in")}</span><b>${i==null?"\u2014":le(i,s)}<small> kWh</small></b></div>
        <div class="pc" title=${l?this.t("partial"):""}><span><i style="background:${M.exp}"></i>${this.t("out")}${l?"*":""}</span>
          <b>${n==null?"\u2014":le(n,s)}<small> kWh</small></b></div>
        ${o?d`<div class="pc"><span>${H("receipt")}${this.t("cost")}</span>
          <b>${r==null?"\u2014":Math.round(r).toLocaleString(s)}<small> Ft</small></b></div>`:c}
      </div>
      ${l?d`<div class="note">* ${this.t("out")} ${this.t("partial")}</div>`:c}
    </div>`}_price(t){let s=this.st(this._e.price),i=et(s);if(!s||i==null)return c;let n=s.attributes,r=Number(n.usedWh),l=Number(n.limitWh),o=l>0&&Number.isFinite(r)?r/l*100:null,h=o==null?M.grid:o>100?"#ef4444":o>=90?"#f97316":o>=75?"#eab308":"#10b981";return d`<div class="sec">
      <div class="prow">
        <span class="ph2">${H("tag")}<span>${this.t("price")}</span></span>
        <b>${i.toLocaleString(t,{maximumFractionDigits:1})}<small> Ft/kWh</small></b>
        ${n.tier?d`<span class="tier ${n.tier==="high"?"high":"low"}">${this.t(n.tier==="high"?"high":"low")}</span>`:c}
      </div>
      ${o!=null?d`<div class="band"><i style="width:${Math.min(100,o).toFixed(1)}%;background:${h}"></i></div>
        <div class="bs">${this.t("band")}: ${Math.round(r/1e3).toLocaleString(t)} / ${Math.round(l/1e3).toLocaleString(t)} kWh · ${Math.round(o)} %</div>`:c}
    </div>`}_phases(t){let s=this._ph.map((o,h)=>({i:h,w:et(this.st(o.p)),a:et(this.st(o.a)),v:et(this.st(o.v)),has:!!(o.p||o.a||o.v)})).filter(o=>o.has);if(!s.length)return c;let i=s.some(o=>o.w!=null),n=Math.max(230*16,...s.map(o=>Math.abs(o.w??0))),r=Math.max(16,...s.map(o=>o.a??0)),l=o=>`${o.toLocaleString(t,{maximumFractionDigits:1})} A`;return d`<div class="sec">
      <div class="ph2">${H("activity")}<span>${this.t("phases")}</span></div>
      ${s.map(o=>{let h=o.v!=null?`${Math.round(o.v)} V`:"";if(i){let p=o.w??0;return d`<div class="phr">
            <span class="phn">L${o.i+1}</span>
            <div class="phb"><i style="width:${Math.abs(p)/n*100}%;background:${p<0?M.exp:M.grid}"></i></div>
            <span class="phw">${o.w==null?"\u2014":`${p<0?"\u2191 ":""}${V(Math.abs(p),t)}`}</span>
            <span class="phm">${[o.a!=null?l(o.a):"",h].filter(Boolean).join(" \xB7 ")}</span>
          </div>`}let u=o.a!=null&&o.v!=null?`\u2248 ${V(o.a*o.v,t).replace("W","VA")}`:"";return d`<div class="phr">
          <span class="phn">L${o.i+1}</span>
          <div class="phb na"><i style="width:${(o.a??0)/r*100}%"></i></div>
          <span class="phw">${o.a==null?"\u2014":l(o.a)}</span>
          <span class="phm">${[h,u].filter(Boolean).join(" \xB7 ")}</span>
        </div>`})}
    </div>`}_totals(t){let s=this.n("energy_import"),i=this.n("energy_export");if(s==null&&i==null)return c;let n=r=>r==null?"\u2014":r.toLocaleString(t,{maximumFractionDigits:0});return d`<div class="sec tot">
      <div class="pc"><span><i style="background:${M.grid}"></i>${this.t("total_in")}</span><b>${n(s)}<small> kWh</small></b></div>
      <div class="pc"><span><i style="background:${M.exp}"></i>${this.t("total_out")}</span><b>${n(i)}<small> kWh</small></b></div>
    </div>`}_footer(){if(this._tick,!this._link||this._link.last==null)return c;let t=this._ago(this._link.last);return this._link.ok?this._open?d`<div class="foot">${this.t("updated",{t})}</div>`:c:d`<div class="foot err">${H("wifi-off")} ${this.t("offline",{t})}</div>`}};st.properties={hass:{attribute:!1},_config:{state:!0},_link:{state:!0},_tick:{state:!0},_open:{state:!0}},st.styles=[S(mt),G`
    :host { --dab-accent: var(--primary-color, #38bdf8); }
    ha-card { display: block; padding: 14px 16px 10px; overflow: hidden; position: relative; }
    ha-card::before { content: ""; position: absolute; inset: 0 0 auto 0; height: 96px; pointer-events: none; opacity: .5;
      background: radial-gradient(120% 100% at 50% 0%, color-mix(in srgb, var(--glow, transparent) 22%, transparent), transparent 70%); }
    ha-card.imp { --glow: ${S(M.grid)}; }
    ha-card.exp { --glow: ${S(M.exp)}; }
    .title { font-size: 1.05rem; font-weight: 700; margin-bottom: 6px; position: relative; }
    .msg { padding: 8px; color: var(--secondary-text-color); }
    .hero { text-align: center; position: relative; }
    .hst { display: flex; align-items: center; justify-content: center; gap: 8px; font-weight: 700; font-size: .95rem; flex-wrap: wrap; }
    .dot { width: 10px; height: 10px; border-radius: 50%; background: var(--secondary-text-color); flex: none; }
    .dot.imp { background: ${S(M.grid)}; }
    .dot.exp { background: ${S(M.exp)}; animation: pulse 1.8s infinite; }
    .dot.idle { background: #10b981; }
    .dot.flt { background: var(--error-color, #ef4444); }
    @keyframes pulse { 0% { box-shadow: 0 0 0 0 rgba(56,189,248,.6); } 70% { box-shadow: 0 0 0 9px rgba(56,189,248,0); } 100% { box-shadow: 0 0 0 0 rgba(56,189,248,0); } }
    .chip { font-size: .72rem; font-weight: 700; padding: 2px 8px; border-radius: 999px; border: 1px solid var(--divider-color); color: var(--secondary-text-color); }
    .hpow { font-size: 2.4rem; font-weight: 800; line-height: 1.1; margin-top: 2px; font-variant-numeric: tabular-nums; }
    .hpow small { font-size: 1.05rem; font-weight: 700; color: var(--secondary-text-color); margin-left: 4px; }
    .arrow { font-size: 1.5rem; margin-right: 6px; vertical-align: 6px; }
    ha-card.imp .arrow { color: ${S(M.grid)}; }
    ha-card.exp .arrow { color: ${S(M.exp)}; }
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
    .tier.high { background: rgba(239,68,68,.14); color: #ef4444; }
    .band { height: 6px; border-radius: 999px; background: rgba(128,128,128,.16); overflow: hidden; margin-top: 8px; }
    .band i { display: block; height: 100%; border-radius: 999px; }
    .bs { font-size: .72rem; color: var(--secondary-text-color); margin-top: 3px; font-variant-numeric: tabular-nums; }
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
    .foot { margin-top: 8px; font-size: .72rem; color: var(--secondary-text-color); text-align: center; }
    .foot.err { color: var(--error-color, #ef4444); }
    @media (max-width: 380px) { .hpow { font-size: 2.1rem; } .pc b { font-size: .98rem; } .tv { font-size: 1rem; } ha-card { padding: 12px 12px 8px; } }
    @media (prefers-reduced-motion: reduce) { .dot.exp { animation: none; } }
  `];var gt=class extends C{constructor(){super(...arguments);this._label=t=>this.t(t.name==="device_id"?"device":t.name)}setConfig(t){this._config=t}t(t){let s=de(this.hass);return bt[s][t]??bt.en[t]??t}get _schema(){let t=s=>({name:s,selector:{select:{mode:"dropdown",options:[{value:"show",label:this.t("show")},{value:"details",label:this.t("fold")},{value:"hide",label:this.t("hide")}]}}});return[{name:"device_id",selector:{device:{integration:"dabstracter"}}},{name:"title",selector:{text:{}}},...ft.map(t),{name:"show_cost",selector:{boolean:{}}}]}render(){if(!this.hass||!this._config)return c;let t={...Nt,show_cost:!0,...this._config};return d`<ha-form .hass=${this.hass} .data=${t} .schema=${this._schema} .computeLabel=${this._label}
      @value-changed=${this._changed}></ha-form>`}_changed(t){let s={...t.detail.value};s.title||delete s.title;for(let i of ft)s[i]===Nt[i]&&delete s[i];s.show_cost!==!1&&delete s.show_cost,this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:s},bubbles:!0,composed:!0}))}};gt.properties={hass:{attribute:!1},_config:{state:!0}};customElements.get("dabstracter-p1-card")||customElements.define("dabstracter-p1-card",st);customElements.get("dabstracter-p1-card-editor")||customElements.define("dabstracter-p1-card-editor",gt);window.customCards=window.customCards||[];window.customCards.some(a=>a.type==="dabstracter-p1-card")||window.customCards.push({type:"dabstracter-p1-card",name:"DABSTRACTER P1 meter",description:"Grid import / export now, today and this month, cost, solar, battery and phases from the DABSTRACTER P1 meter",preview:!0,documentationURL:"https://github.com/dabstracter/dabstracter-evse-ha"});var he={en:{pv:"Solar",grid:"Grid",bat:"Battery",ev:"Car",house:"House",imp:"Importing",exp:"Exporting",chg:"charging",dis:"discharging",own:"{n} % own",today:"today",gday:"{a} in \xB7 {b} out",self:"Self-sufficiency now: {n}%"},hu:{pv:"Napelem",grid:"H\xE1l\xF3zat",bat:"Akkumul\xE1tor",ev:"Aut\xF3",house:"H\xE1z",imp:"V\xE9telez\xE9s",exp:"Bet\xE1pl\xE1l\xE1s",chg:"t\xF6lt\u0151dik",dis:"mer\xFCl",own:"{n} % saj\xE1t",today:"ma",gday:"{a} be \xB7 {b} ki",self:"\xD6nell\xE1t\xE1s most: {n}%"}};function Ue(a,e,t){let s=Number(a)||0,i=Math.max(0,Number(e)||0),n=Number(t)||0,r=Math.max(0,-n),l=Math.max(0,n),o=Math.max(0,s+i+n),h=Math.min(i,o),u=Math.min(i-h,r),p=Math.max(0,i-h-u),g=Math.min(l,o-h),m=Math.max(0,l-g),b=Math.max(0,o-h-g),k=Math.max(0,r-u);return{pvHouse:h,pvBat:u,pvGrid:p,batHouse:g,batGrid:m,gridHouse:b,gridBat:k}}function pe(a,e,t,s,i=!1){let n=(y,j={})=>{let P=(he[t]??he.en)[y]??y;for(let[$t,yt]of Object.entries(j))P=P.replace(`{${$t}}`,String(yt));return P},r=y=>y==null?"\u2013":Math.abs(y)>=1e3?`${(y/1e3).toLocaleString(s,{minimumFractionDigits:2,maximumFractionDigits:2})} kW`:`${Math.round(y)} W`,l=y=>{let j=y>=1e4?1:2;return`${(y/1e3).toLocaleString(s,{minimumFractionDigits:j,maximumFractionDigits:j})} kWh`},o=y=>e&&typeof e[y]=="number"?e[y]:null,h=a.pv!=null,u=a.bat!=null||a.soc!=null,p=a.ev!=null,g=a.grid,m=a.bat,b=Math.max(0,a.ev||0),k=a.house!=null?Math.max(0,a.house):Math.max(0,(g||0)+Math.max(0,a.pv||0)+(m||0)-b),v=k+b,_=Ue(g,a.pv,m),f=(y,j,P,$t,yt=!1)=>{if(!$t)return c;let jt=P>20,ye=jt?`stroke-width:${(2+3.5*Math.min(1,P/5e3)).toFixed(1)};--fsdur:${Math.max(.35,1.1-P/8e3).toFixed(2)}s`:"";return W`<path class="fl ${y} ${jt?"on":""} ${yt?"rev":""}" style=${ye} d=${j}/>`},x=y=>y==null?"":`${l(y)} ${n("today")}`,A=o("gridIn"),w=o("gridOut"),z=A==null?"":w!=null&&w>=50?n("gday",{a:l(A).replace(" kWh",""),b:l(w)}):x(A),Ot=o("batIn"),It=o("batOut"),_e=Ot==null&&It==null?"":`\u2193${l(Ot||0).replace(" kWh","")} \u2191${l(It||0)}`,Dt=b>=50?Math.round(100*(b-Math.min(b,Math.max(0,g||0)))/b):null,xe=Math.max(0,g||0),rt=v>20&&g!=null?Math.max(0,Math.min(100,Math.round(100*(1-xe/v)))):null,$e=a.soc==null?0:Math.max(0,Math.min(100,a.soc)),ot=y=>y?" on":"",Ut=h?-24:56;return d`<svg class="fssvg ${i?"fsstale":""}" viewBox="0 ${Ut} 320 ${(u||p?306:242)-Ut}" role="img" aria-label=${rt!=null?n("self",{n:rt}):n("grid")}>
      ${f("pv","M186,72 Q232,78 247,102",_.pvHouse,h)}
      ${f("pv","M134,72 Q90,84 70,106",_.pvGrid,h)}
      ${f("pv","M160,98 L160,194",_.pvBat,h&&u)}
      ${f("gr","M72,146 L227,146",_.gridHouse,g!=null)}
      ${f("bt","M196,210 Q244,200 262,173",_.batHouse,u)}
      ${_.batGrid>20?f("bt","M126,210 Q84,186 66,150",_.batGrid,u):f("gr","M66,150 Q84,186 126,210",_.gridBat,u)}
      ${f("ev","M282,172 L282,212",b,p)}
      ${h?W`<g class="fsnode pv${ot((a.pv??0)>20)}">
        <text class="td" x="160" y="-10">${x(o("pv"))}</text><text class="lb" x="160" y="4">${n("pv")}</text>
        <path class="ray" d="M190,58 L197,58 M181.2,79.2 L186.2,84.2 M160,88 L160,95 M138.8,79.2 L133.8,84.2 M130,58 L123,58 M138.8,36.8 L133.8,31.8 M160,28 L160,21 M181.2,36.8 L186.2,31.8"/>
        <circle class="sh" cx="160" cy="58" r="26"/><text class="v" x="160" y="62">${r(Math.max(0,a.pv??0))}</text></g>`:c}
      <g class="fsnode gd${ot(g!=null&&Math.abs(g)>20)}">
        <path class="pyl" d="M30,172 L42,98 L50,98 L62,172 M42,98 L46,90 L50,98 M22,108 H70 M26,124 H66 M39,124 L55,148 M53,124 L37,148 M37,148 L59,172 M55,148 L33,172 M22,108 v7 M70,108 v7 M26,124 v7 M66,124 v7"/>
        <text class="v" x="46" y="190">${g==null?"\u2013":r(Math.abs(g))}</text><text class="lb" x="46" y="205">${n("grid")}</text>
        <text class="sb" x="46" y="219">${g==null?"":g>20?n("imp"):g<-20?n("exp"):""}</text><text class="td" x="46" y="234">${z}</text></g>
      <g class="fsnode hs${ot(v>20)}">
        <line class="gnd" x1="222" y1="170" x2="318" y2="170"/><rect class="sh" x="230" y="122" width="66" height="48" rx="3"/>
        <rect class="sh" x="252" y="96" width="60" height="28" rx="3"/><line class="sh rf" x1="247" y1="92" x2="316" y2="92"/>
        <rect class="win" x="258" y="102" width="48" height="14" rx="1.5"/><path class="mul" d="M274,102 v14 M290,102 v14"/>
        <rect class="sh" x="300" y="144" width="12" height="26" rx="1.5"/>
        <text class="v" x="263" y="151">${r(p?k:v)}</text><text class="lb" x="270" y="84">${n("house")}</text>
        <text class="td" x="270" y="70">${x(o(p?"houseNoEv":"house"))}</text></g>
      ${u?W`<g class="fsnode bt${m!=null&&m<-20?" chg on":m!=null&&m>20?" on":""}">
        <rect class="sh" x="194" y="208" width="6" height="16" rx="2"/><rect class="sh" x="126" y="196" width="68" height="40" rx="7"/>
        <rect class="bfill" x="130" y="200" width=${(60*$e/100).toFixed(1)} height="32" rx="4"/>
        <text class="v" x="160" y="221">${a.soc!=null?`${Math.round(a.soc)} %`:r(m)}</text>
        <text class="v" x="160" y="254">${a.soc!=null&&m!=null?r(Math.abs(m)):""}</text><text class="lb" x="160" y="269">${n("bat")}</text>
        <text class="sb" x="160" y="283">${m==null||Math.abs(m)<=20?"":n(m<0?"chg":"dis")}</text><text class="td" x="160" y="298">${_e}</text></g>`:c}
      ${p?W`<g class="fsnode ev${ot(b>20)}">
        <path class="sh" d="M248,236 v-10 q0,-4 4,-5 l8,-2 l8,-8 q2,-2 5,-2 h18 q3,0 5,2 l7,8 l6,2 q3,1 3,5 v10 z"/>
        <path class="win2" d="M265,219 l6,-6 h9 v6 z M284,219 v-6 h7 l5,6 z"/><circle class="whl" cx="261" cy="237" r="5"/><circle class="whl" cx="299" cy="237" r="5"/>
        <text class="v" x="280" y="260">${r(b)}</text><text class="lb" x="280" y="275">${n("ev")}</text>
        <text class="sb" x="280" y="289">${Dt!=null?n("own",{n:Dt}):""}</text><text class="td" x="280" y="303">${x(o("ev"))}</text></g>`:c}
    </svg>
    ${rt!=null&&(h||u)?d`<p class="fsself">${n("self",{n:rt})}</p>`:c}`}var ue=`
  .fssvg { display: block; width: 100%; max-width: 400px; margin: 0 auto; overflow: visible;
    --fs-bg: var(--ha-card-background, var(--card-background-color, #1c1c1c)); }
  .fssvg .fl { fill: none; stroke: rgba(128,128,128,.18); stroke-width: 2; stroke-linecap: round; }
  .fssvg .fl.on { stroke-dasharray: 5 7; animation: fsdash var(--fsdur, 0.9s) linear infinite; }
  .fssvg .fl.on.rev { animation-direction: reverse; }
  .fssvg .fl.on.pv { stroke: #facc15; } .fssvg .fl.on.gr { stroke: #3b82f6; } .fssvg .fl.on.bt { stroke: #10b981; } .fssvg .fl.on.ev { stroke: #a78bfa; }
  @keyframes fsdash { to { stroke-dashoffset: -12; } }
  .fsnode { --nc: rgba(128,128,128,.5); }
  .fsnode.pv { --nc: #facc15; } .fsnode.bt { --nc: #10b981; } .fsnode.gd { --nc: #3b82f6; } .fsnode.hs { --nc: #2dd4bf; } .fsnode.ev { --nc: #a78bfa; }
  .fsnode .sh { fill: var(--fs-bg); stroke: var(--nc); stroke-width: 2.5; stroke-linejoin: round; transition: stroke .4s, filter .4s; }
  .fsnode .ray, .fsnode .pyl { fill: none; stroke: var(--nc); stroke-width: 2.5; stroke-linecap: round; stroke-linejoin: round; }
  .fsnode .pyl { stroke-width: 2; }
  .fsnode:not(.on) .sh, .fsnode:not(.on) .pyl, .fsnode:not(.on) .ray { stroke: color-mix(in srgb, var(--nc) 55%, transparent); }
  .fsnode.on .sh, .fsnode.on .pyl { filter: drop-shadow(0 0 5px var(--nc)); }
  .fsnode .ray { transform-box: view-box; transform-origin: 160px 58px; opacity: 0.45; }
  .fsnode.pv.on .ray { opacity: 1; animation: fsspin 18s linear infinite; }
  @keyframes fsspin { to { transform: rotate(360deg); } }
  .fsnode .rf { stroke-width: 3.5; stroke-linecap: round; }
  .fsnode .gnd { stroke: rgba(128,128,128,.35); stroke-width: 2; stroke-linecap: round; }
  .fsnode .win { fill: #fbbf24; opacity: 0.18; transition: opacity .6s; }
  .fsnode.on .win { opacity: 0.8; }
  .fsnode .mul { stroke: var(--fs-bg); stroke-width: 2; }
  .fsnode .win2 { fill: color-mix(in srgb, var(--nc) 35%, transparent); }
  .fsnode .whl { fill: var(--fs-bg); stroke: var(--nc); stroke-width: 2.5; }
  .fsnode.ev.on .whl { stroke-dasharray: 4 3; animation: fsspin 1.4s linear infinite; transform-box: fill-box; transform-origin: center; }
  .fsnode .bfill { fill: #10b981; opacity: 0.3; transition: width .8s cubic-bezier(.2,.8,.2,1); }
  .fsnode.chg .bfill { animation: fspulse 1.6s ease-in-out infinite; }
  @keyframes fspulse { 50% { opacity: 0.55; } }
  .fsnode text { text-anchor: middle; fill: var(--primary-text-color); font-family: inherit; }
  .fsnode .v { font-size: 12px; font-weight: 700; font-variant-numeric: tabular-nums; }
  .fsnode .lb { font-size: 11px; fill: var(--secondary-text-color); text-transform: uppercase; letter-spacing: 0.05em; }
  .fsnode .sb { font-size: 10.5px; fill: var(--secondary-text-color); }
  .fsnode .td { font-size: 10.5px; font-weight: 700; fill: var(--nc); font-variant-numeric: tabular-nums; }
  .fsself { text-align: center; font-weight: 700; margin: 6px 0 0; color: #10b981; }
  .fssvg.fsstale { opacity: 0.45; filter: grayscale(0.7); }
  .fssvg.fsstale .fl.on, .fssvg.fsstale .ray, .fssvg.fsstale .whl, .fssvg.fsstale .bfill { animation: none; }
  @media (prefers-reduced-motion: reduce) { .fssvg .fl.on, .fsnode.pv.on .ray, .fsnode.chg .bfill, .fsnode.ev.on .whl { animation: none; } .fssvg .fl.on { stroke-dasharray: none; } }
`;var je="0.4.6",at={status:["sensor","ev_status"],power:["sensor","charging_power"],current:["sensor","charging_current"],session:["sensor","session_energy"],mode:["select","mode"],amps:["number","max_current"],start:["button","start"],stop:["button","stop"],cpwake:["button","cpwake"],band:["sensor","band_used"],band_limit:["sensor","band_limit"],price:["sensor","price"],pv:["sensor","pv_power"],grid:["sensor","grid_power"],house:["sensor","house_power"],battery:["sensor","battery_power"],soc:["sensor","battery_soc"],charging:["binary_sensor","charging"],limit:["binary_sensor","limit_active"],plan:["binary_sensor","plan_active"],today:["sensor","today_energy"],month:["sensor","month_energy"],total:["sensor","total_energy"]},it=[["man","MAN"],["pv","PV"],["pv_eco","PV ECO"],["fast","FAST"]],Be=[["soc",80],["soc",90],["soc",100],["kwh",10],["kwh",20],["kwh",30]],Fe=[10,20,30],We=["06:00","07:00","08:00"],be="dabstracter-flow-view",E={pv:"#facc15",grid:"#3b82f6",house:"#2dd4bf",bat:"#22c55e",ev:"#a78bfa",exp:"#38bdf8"},xt={en:{start:"START",stop:"STOP",mode:"Mode",cur_man:"Manual current",cur_cap:"Max current",band:"Discount band",low:"low price",high:"high price",flow:"Energy flow",sources:"In",loads:"Out",pv:"PV",grid:"Grid",battery:"Battery",house:"House",ev:"Car",export:"Export",charge:"Battery",unavailable:"Charger unavailable",missing:"Pick the DABSTRACTER device in the card editor.",cpwake:"Wake car (CP)",limit:"Charging limit",plan:"Target time",more:"More",over:"over the limit",device:"Charger",title:"Title",show_band:"Show discount band",show_flow:"Show energy flow",show_stats:"Show today / month / total",show_limits:"Show limit and target time",flow_view:"Energy flow view",entities:"Entities (optional overrides)",mode_d0:"Manual: fixed current, no solar control.",mode_d1:"Solar surplus only; stops when there is not enough.",mode_d2:"Solar surplus + minimum current from the grid.",mode_d3:"Fastest: the most the fuse allows.",none:"none",clear:"Clear limit",cancel:"Cancel",set:"Set",how_much:"How much",by_when:"Ready by",eta:"ETA",left:"left",today:"Today",month:"This month",total:"Total",bar:"Bar",diagram:"Diagram",updated:"Updated {t} ago",offline:"No connection to the charger \xB7 last data {t} ago",now:"just now",s:"{n} s",m:"{n} min",h:"{h} h {m} min",limit_set:"Limit set",plan_set:"Target time set",details:"Details",less:"Less",plug_in:"Plug in the car",view:"Layout",compact:"Compact",full:"Full",band_short:"Band",limit_short:"Limit",plan_short:"Ready by",nothing_flows:"No power flow",manual:"manual",cap:"max",min_short:"min",self:"self",pv_long:"Solar",house_tot:"House total",grid_in:"From grid",bat_chg:"Charging",bat_dis:"Discharging",ev_own:"{n} % own"},hu:{start:"START",stop:"STOP",mode:"\xDCzemm\xF3d",cur_man:"K\xE9zi \xE1ram",cur_cap:"Max. \xE1ram",band:"Kedvezm\xE9nyes s\xE1v",low:"kedvezm\xE9nyes \xE1r",high:"magas \xE1r",flow:"Energiafolyam",sources:"Be",loads:"Ki",pv:"PV",grid:"H\xE1l\xF3zat",battery:"Akku",house:"H\xE1z",ev:"Aut\xF3",export:"Bet\xE1pl\xE1l\xE1s",charge:"Akku",unavailable:"A t\xF6lt\u0151 nem el\xE9rhet\u0151",missing:"V\xE1laszd ki a DABSTRACTER eszk\xF6zt a k\xE1rtya-szerkeszt\u0151ben.",cpwake:"Aut\xF3 \xE9breszt\xE9se (CP)",limit:"T\xF6lt\xE9si limit",plan:"C\xE9lid\u0151s t\xF6lt\xE9s",more:"Tov\xE1bbiak",over:"a s\xE1v felett",device:"T\xF6lt\u0151",title:"C\xEDm",show_band:"Kedvezm\xE9nyes s\xE1v mutat\xE1sa",show_flow:"Energiafolyam mutat\xE1sa",show_stats:"Mai / havi / \xF6sszes kWh mutat\xE1sa",show_limits:"Limit \xE9s c\xE9lid\u0151 mutat\xE1sa",flow_view:"Energiafolyam n\xE9zet",entities:"Entit\xE1sok (opcion\xE1lis fel\xFCl\xEDr\xE1s)",mode_d0:"K\xE9zi: fix \xE1ram, napelem-szab\xE1lyoz\xE1s n\xE9lk\xFCl.",mode_d1:"Csak napelem-t\xF6bblet; ha kev\xE9s, le\xE1ll.",mode_d2:"Napelem-t\xF6bblet + minimum \xE1ram a h\xE1l\xF3zatr\xF3l.",mode_d3:"Leggyorsabb: amennyit a biztos\xEDt\xE9k enged.",none:"nincs",clear:"Limit t\xF6rl\xE9se",cancel:"Megszak\xEDt\xE1s",set:"Be\xE1ll\xEDt\xE1s",how_much:"Mennyit",by_when:"Mikorra",eta:"v\xE1rhat\xF3",left:"h\xE1tra",today:"Ma",month:"E h\xF3nap",total:"\xD6sszesen",bar:"S\xE1v",diagram:"Diagram",updated:"Friss\xEDtve {t}",offline:"Nincs kapcsolat a t\xF6lt\u0151vel \xB7 utols\xF3 adat {t}",now:"most",s:"{n} mp-e",m:"{n} perce",h:"{h} \xF3 {m} perce",limit_set:"Limit be\xE1ll\xEDtva",plan_set:"C\xE9lid\u0151 be\xE1ll\xEDtva",details:"R\xE9szletek",less:"Kevesebb",plug_in:"Csatlakoztasd az aut\xF3t",view:"Elrendez\xE9s",compact:"Kompakt",full:"Teljes",band_short:"S\xE1v",limit_short:"Limit",plan_short:"K\xE9sz",nothing_flows:"Nincs energia\xE1raml\xE1s",manual:"k\xE9zi",cap:"max",min_short:"perc",self:"\xF6nell\xE1t\xE1s",pv_long:"Napelem",house_tot:"H\xE1z \xF6sszesen",grid_in:"H\xE1l\xF3zatb\xF3l",bat_chg:"Akku t\xF6lt\xE9s",bat_dis:"Akku kis\xFCt\xE9s",ev_own:"{n} % saj\xE1t"}};function vt(a){return(a?.locale?.language||a?.language||"en").startsWith("hu")?"hu":"en"}function Ve(a,e){let t={},s=Object.values(a.entities||{});for(let i of Object.keys(at)){let n=e.entities?.[i];if(n){t[i]=n;continue}if(!e.device_id)continue;let[r,l]=at[i],o=s.find(h=>h.device_id===e.device_id&&h.platform==="dabstracter"&&h.translation_key===l&&h.entity_id.startsWith(r+"."));o&&(t[i]=o.entity_id)}return t}function me(a){return Object.values(a.entities||{}).find(t=>t.platform==="dabstracter"&&t.device_id&&t.translation_key==="ev_status")?.device_id}var $=a=>{if(!a)return null;let e=Number(a.state);return Number.isFinite(e)&&a.state!==""?e:null};function ge(a){return a>100?"#ef4444":a>=90?"#f97316":a>=75?"#eab308":"#10b981"}function U(a,e){return Math.abs(a)>=1e3?`${(a/1e3).toLocaleString(e,{minimumFractionDigits:1,maximumFractionDigits:1})} kW`:`${Math.round(a)} W`}function fe(a,e,t=1){return`${a.toLocaleString(e,{maximumFractionDigits:t})} kWh`}function Ke(){try{let a=localStorage.getItem(be);return a==="bar"||a==="diagram"?a:null}catch{return null}}function Ge(a){try{localStorage.setItem(be,a)}catch{}}var ve="dabstracter-details-open";function qe(){try{return localStorage.getItem(ve)==="1"}catch{return!1}}function Ye(a){try{localStorage.setItem(ve,a?"1":"0")}catch{}}var nt=class extends C{constructor(){super(...arguments);this._pendingA=null;this._busy="";this._more=!1;this._view="bar";this._planKwh=null;this._planTime=null;this._link=null;this._tick=0;this._open=!1;this._aTimer=0;this._clock=0;this._ents={};this._linkAt=0}static getConfigElement(){return document.createElement("dabstracter-charger-card-editor")}static getStubConfig(t){return{device_id:me(t)}}setConfig(t){if(!t)throw new Error("Invalid configuration");this._config={show_band:!0,show_flow:!0,show_stats:!0,show_limits:!0,...t},this._view=Ke()??t.flow_view??"bar",this._open=qe()}getCardSize(){return this._config?.view==="full"?9:this._open?8:4}getGridOptions(){return{columns:12,min_columns:6,rows:"auto"}}connectedCallback(){super.connectedCallback(),this._clock=window.setInterval(()=>{this._tick++,this._fetchLink()},5e3)}disconnectedCallback(){super.disconnectedCallback(),clearInterval(this._clock)}willUpdate(t){if((t.has("hass")||t.has("_config"))&&this.hass&&this._config){let s=this._config.device_id||this._config.entities?this._config:{...this._config,device_id:me(this.hass)};this._ents=Ve(this.hass,s);let i=this._ents.status;this._deviceId=s.device_id||(i?this.hass.entities?.[i]?.device_id:void 0),this._linkAt||this._fetchLink()}}async _fetchLink(){if(!(!this.hass?.connection||!this._deviceId||Date.now()-this._linkAt<9e3)){this._linkAt=Date.now();try{let t=await this.hass.connection.sendMessagePromise({type:"dabstracter/status",device_id:this._deviceId});this._link={ok:!!t.ok,last:t.last_update?Date.parse(t.last_update):null}}catch{this._link=null}}}t(t,s={}){let i=vt(this.hass),n=xt[i][t]??xt.en[t]??t;for(let[r,l]of Object.entries(s))n=n.replace(`{${r}}`,String(l));return n}s(t){let s=this._ents[t];return s?this.hass?.states[s]:void 0}_ago(t){let s=Math.max(0,Math.round((Date.now()-t)/1e3));return s<3?this.t("now"):s<60?this.t("s",{n:s}):s<3600?this.t("m",{n:Math.floor(s/60)}):this.t("h",{h:Math.floor(s/3600),m:Math.floor(s%3600/60)})}_dur(t){let s=Math.floor(t/3600),i=Math.floor(t%3600/60),n=vt(this.hass)==="hu";return s?`${s} ${n?"\xF3":"h"} ${i} ${this.t("min_short")}`:`${i} ${this.t("min_short")}`}async _call(t,s,i,n,r){if(!this.hass)return!1;this._busy=n;try{return await this.hass.callService(t,s,i),r&&this._toast(r),!0}catch(l){return this._toast(l?.message||String(l)),!1}finally{this._busy=""}}_toast(t){this.dispatchEvent(new CustomEvent("hass-notification",{detail:{message:t},bubbles:!0,composed:!0}))}_press(t){let s=this._ents[t];if(s){if(navigator.vibrate)try{navigator.vibrate(20)}catch{}this._call("button","press",{entity_id:s},t)}}_mode(t){let s=this._ents.mode;s&&this._call("select","select_option",{entity_id:s,option:t},"mode:"+t)}_setA(t){let s=this.s("amps");if(!s)return;let i=Number(s.attributes.min??6),n=Number(s.attributes.max??32);this._pendingA=Math.max(i,Math.min(n,Math.round(t))),clearTimeout(this._aTimer),this._aTimer=window.setTimeout(async()=>{let r=this._pendingA;r!=null&&(await this._call("number","set_value",{entity_id:s.entity_id,value:r},"amps"),this._pendingA=null)},900)}_step(t){let s=this.s("amps");s&&this._setA((this._pendingA??$(s)??Number(s.attributes.min??6))+t)}_setLimit(t,s){this._deviceId&&this._call("dabstracter","set_limit",{device_id:this._deviceId,type:t,value:s},`lim:${t}:${s}`,this.t("limit_set"))}_clearLimit(){this._deviceId&&this._call("dabstracter","set_limit",{device_id:this._deviceId,clear:!0},"lim:clear")}async _setPlan(){if(!this._deviceId||this._planKwh==null||!this._planTime)return;await this._call("dabstracter","set_plan",{device_id:this._deviceId,type:"kwh",value:this._planKwh,time:this._planTime},"plan:set",this.t("plan_set"))&&(this._planKwh=null,this._planTime=null)}_cancelPlan(){this._deviceId&&this._call("dabstracter","set_plan",{device_id:this._deviceId,cancel:!0},"plan:cancel")}_setView(t){this._view=t,Ge(t)}_unit(t){return t==="soc"?" %":t==="km"?" km":" kWh"}render(){if(!this.hass||!this._config)return c;let t=this.s("status");if(!t)return d`<ha-card><div class="msg">${this.t("missing")}</div></ha-card>`;let s=this.hass.locale?.language||"en",i=t.state==="unavailable",n=t.state,r=n==="charging"||n==="charging_vent"?"chg":["cp_pe_short","rcmu_fault","diode_short","over_dlb","fault"].includes(n)?"flt":n==="stopped"?"stp":["connected","connected_b2","init"].includes(n)?"con":"",l=r==="chg",o=i?this.t("unavailable"):this.hass.formatEntityState?.(t)??n,h=this.s("mode"),u=it.findIndex(([w])=>w===h?.state),p=$(this.s("power")),[g,m]=p==null?["\u2014",""]:U(p,s).split(" "),b=[],k=$(this.s("current"));l&&k!=null&&b.push(`${k.toLocaleString(s,{maximumFractionDigits:1})} A`);let v=this.s("session"),_=$(v);if(_!=null&&_>0){b.push(fe(_,s,2));let w=Number(v?.attributes.duration_s);w>0&&b.push(this._dur(w));let z=v?.attributes.cost;z!=null&&Number.isFinite(Number(z))&&b.push(`${Math.round(Number(z)).toLocaleString(s)} Ft`)}let f=[],x=this.s("limit"),A=this.s("plan");return x?.state==="on"&&f.push(`${this.t("limit")}: ${this._limitText(x.attributes,s)}`),A?.state==="on"&&f.push(`${this.t("plan")}: ${this._planText(A.attributes)}`),this._config.view!=="full"?this._compact({loc:s,unavailable:i,cls:r,charging:l,stText:o,modeSt:h,modeIdx:u,pw:p,pv:g,pu:m,sub:b,st:n}):d`<ha-card>
      ${this._config.title?d`<div class="title">${this._config.title}</div>`:c}
      <div class="hero">
        <div class="hst"><span class="hdot ${i?"flt":r}"></span><span>${o}</span>
          ${u>=0?d`<span class="hmode">${it[u][1]}</span>`:c}</div>
        <div class="hpow">${g}<small>${m}</small></div>
        <div class="hsub">${b.join(" \xB7 ")}</div>
        ${f.length?d`<div class="hsub">${f.join(" \xB7 ")}</div>`:c}
        <div class="bigrow">
          <button class="bigbtn go ${l?"dim":""} ${this._busy==="start"?"busy":""}" ?disabled=${i||!this._ents.start||!!this._busy}
            @click=${()=>this._press("start")}>${this.t("start")}</button>
          <button class="bigbtn stop ${l?"":"dim"} ${this._busy==="stop"?"busy":""}" ?disabled=${i||!this._ents.stop||!!this._busy}
            @click=${()=>this._press("stop")}>${this.t("stop")}</button>
        </div>
        ${this._ents.cpwake?d`<div class="hfoot"><button class="lnk" @click=${()=>this._more=!this._more}>${this.t("more")} ${this._more?"\u25B4":"\u25BE"}</button></div>
          ${this._more?d`<button class="btn wide" ?disabled=${i||!!this._busy} @click=${()=>this._press("cpwake")}>${this.t("cpwake")}</button>`:c}`:c}
      </div>

      ${h?d`<div class="sec">
        <div class="h2">${this.t("mode")}</div>
        <div class="segm">${it.map(([w,z])=>d`<button class="${h.state===w?"on":""} ${this._busy==="mode:"+w?"busy":""}"
          ?disabled=${i||!!this._busy} @click=${()=>this._mode(w)}>${z}</button>`)}</div>
        ${u>=0?d`<p class="desc">${this.t("mode_d"+u)}</p>`:c}
      </div>`:c}

      ${this._amps(i,u===0)}
      ${this._config.show_limits!==!1?this._limits(i,s):c}
      ${this._config.show_band!==!1?this._band(s):c}
      ${this._config.show_stats!==!1?this._stats(s):c}
      ${this._config.show_flow!==!1?this._flow(s,p):c}
      ${this._footer()}
    </ha-card>`}_limitText(t,s){let i=`${t.value}${this._unit(t.type)}`;return t.remainWh!=null&&(i+=` \xB7 ${fe(t.remainWh/1e3,s)} ${this.t("left")}`),i}_planText(t){let s=`${t.value}${this._unit(t.type)}`;return t.deadlineHm&&(s+=` \xB7 ${t.deadlineHm}`),t.etaHm&&(s+=` \xB7 ${this.t("eta")} ${t.etaHm}`),s}_amps(t,s){let i=this.s("amps");if(!i)return c;let n=Number(i.attributes.min??6),r=Number(i.attributes.max??32),l=this._pendingA??$(i);return d`<div class="sec">
      <div class="h2">${this.t(s?"cur_man":"cur_cap")}</div>
      <div class="amp">
        <button class="step" ?disabled=${t} @click=${()=>this._step(-1)} aria-label="−1 A">−</button>
        <div class="aval ${this._pendingA!=null?"dirty":""}">${l??"\u2014"}<small>A</small></div>
        <button class="step" ?disabled=${t} @click=${()=>this._step(1)} aria-label="+1 A">+</button>
      </div>
      <input class="range" type="range" min=${n} max=${r} step="1" .value=${String(l??n)} ?disabled=${t}
        aria-label=${this.t(s?"cur_man":"cur_cap")} @input=${o=>this._setA(Number(o.target.value))} />
      <div class="arange"><span>${n} A</span><span>${r} A</span></div>
    </div>`}_limits(t,s){let i=this.s("limit"),n=this.s("plan");if(!i&&!n)return c;let r=t||!!this._busy||!this._deviceId,l=i?.state==="on",o=n?.state==="on";return d`
      ${i?d`<details class="sec fold">
        <summary><span>${this.t("limit")}</span><span class="fs ${l?"act":""}">${l?this._limitText(i.attributes,s):this.t("none")}</span></summary>
        <div class="chips">${Be.map(([h,u])=>{let p=l&&i.attributes.type===h&&Number(i.attributes.value)===u;return d`<button class="chip ${p?"on":""} ${this._busy===`lim:${h}:${u}`?"busy":""}" ?disabled=${r}
            @click=${()=>this._setLimit(h,u)}>${u}${this._unit(h)}</button>`})}</div>
        ${l?d`<button class="btn wide ${this._busy==="lim:clear"?"busy":""}" ?disabled=${r} @click=${this._clearLimit}>${this.t("clear")}</button>`:c}
      </details>`:c}
      ${n?d`<details class="sec fold">
        <summary><span>${this.t("plan")}</span><span class="fs ${o?"act":""}">${o?this._planText(n.attributes):this.t("none")}</span></summary>
        <div class="lbl">${this.t("how_much")}</div>
        <div class="chips">${Fe.map(h=>d`<button class="chip ${this._planKwh===h?"on":""}" ?disabled=${r}
          @click=${()=>this._planKwh=h}>${h} kWh</button>`)}</div>
        <div class="lbl">${this.t("by_when")}</div>
        <div class="chips">${We.map(h=>d`<button class="chip ${this._planTime===h?"on":""}" ?disabled=${r}
          @click=${()=>this._planTime=h}>${h}</button>`)}</div>
        <div class="row2">
          <button class="btn prim ${this._busy==="plan:set"?"busy":""}" ?disabled=${r||this._planKwh==null||!this._planTime}
            @click=${this._setPlan}>${this.t("set")}</button>
          ${o?d`<button class="btn ${this._busy==="plan:cancel"?"busy":""}" ?disabled=${r} @click=${this._cancelPlan}>${this.t("cancel")}</button>`:c}
        </div>
      </details>`:c}`}_band(t){let s=this.s("band"),i=$(this.s("band_limit")),n=$(s);if(n==null||!i)return c;let r=n/i*100,l=s?.attributes.tier,o=this.s("price"),h=o&&$(o)!=null?`${$(o).toLocaleString(t,{maximumFractionDigits:2})} ${o.attributes.unit_of_measurement||""}`:"";return d`<div class="sec band">
      <div class="bh"><span><b>${this.t("band")}</b></span>
        ${l?d`<span class="bp ${l==="high"?"high":"low"}">${this.t(l==="high"?"high":"low")}${h?" \xB7 "+h:""}</span>`:c}</div>
      <div class="bm"><i style="width:${Math.min(100,r).toFixed(1)}%;background:${ge(r)}"></i></div>
      <div class="bs">${n.toLocaleString(t,{maximumFractionDigits:0})} / ${i.toLocaleString(t,{maximumFractionDigits:0})} kWh · ${r.toLocaleString(t,{maximumFractionDigits:0})} %${r>100?" \xB7 "+this.t("over"):""}</div>
    </div>`}_stats(t){let s=["today","month","total"].map(i=>[i,$(this.s(i))]).filter(([,i])=>i!=null);return s.length?d`<div class="sec stats">${s.map(([i,n])=>d`<div class="st">
      <span>${this.t(i)}</span><b>${n.toLocaleString(t,{maximumFractionDigits:i==="total"?0:1})}<small> kWh</small></b></div>`)}</div>`:c}_flow(t,s){let i=$(this.s("pv")),n=$(this.s("grid")),r=$(this.s("house")),l=$(this.s("battery"));if(i==null&&n==null)return c;let o=$(this.s("soc")),h=o!=null?` ${Math.round(o)}%`:"",u=[],p=[];i&&i>0&&u.push({w:i,c:E.pv,label:this.t("pv")}),n&&n>0&&u.push({w:n,c:E.grid,label:this.t("grid")}),l&&l>0&&u.push({w:l,c:E.bat,label:this.t("battery")+h}),s&&s>0&&p.push({w:s,c:E.ev,label:this.t("ev")}),r&&r>0&&p.push({w:r,c:E.house,label:this.t("house")}),l&&l<0&&p.push({w:-l,c:E.bat,label:this.t("charge")+h}),n&&n<0&&p.push({w:-n,c:E.grid,label:this.t("export")});let g=u.reduce((f,x)=>f+x.w,0),m=p.reduce((f,x)=>f+x.w,0),b=Math.max(g,m,1),k=(f,x)=>d`<div class="flbr ${x}">${f.map(A=>{let w=`width:${A.w/b*100}%;color:${A.c}`;if(A.w/b<.28)return d`<div class="bk" style=${w}></div>`;let z=d`<span>${A.label} ${U(A.w,t)}</span>`;return d`<div class="bk" style=${w}>${x==="top"?d`${z}<i></i>`:d`<i></i>${z}`}</div>`})}</div>`,v=f=>d`<div class="flbar">${f.map(x=>{let A=x.w/b;return d`<i style="width:${A*100}%;background:${x.c}">${A>=.12&&A<.28?d`<span>${U(x.w,t)}</span>`:c}</i>`})}</div>`,_=(f,x,A)=>d`<div class="lg"><div class="lgh"><b>${f}</b><b>${U(A,t)}</b></div>
      ${x.map(w=>d`<div class="lgi"><span><i style="background:${w.c}"></i>${w.label}</span><b>${U(w.w,t)}</b></div>`)}</div>`;return d`<div class="sec">
      <div class="flh"><div class="h2">${this.t("flow")}</div>
        <div class="flseg">${["bar","diagram"].map(f=>d`<button class="${this._view===f?"on":""}" @click=${()=>this._setView(f)}>${this.t(f)}</button>`)}</div></div>
      ${this._view==="diagram"?this._diagram(t,{pv:i,grid:n,house:r,bat:l,ev:s,soc:o}):d`${k(u,"top")}${v(u)}<div class="gap"></div>${v(p)}${k(p,"bot")}`}
      <div class="lgs">${_(this.t("sources"),u,g)}${_(this.t("loads"),p,m)}</div>
    </div>`}_diagram(t,s){let i=$(this.s("today"));return pe({grid:s.grid,pv:s.pv,bat:s.bat,soc:s.soc,ev:s.ev??0,house:s.house},i!=null?{ev:i*1e3}:null,vt(this.hass),t,!!(this._link&&!this._link.ok))}_compact(t){let{loc:s,unavailable:i,cls:n,charging:r,stText:l,modeSt:o,modeIdx:h,pv:u,pu:p}=t,g=t.sub.length?t.sub:t.st==="ready"&&!i?[this.t("plug_in")]:[],m=r?"stop":"start",b=this.s("amps"),k=this._pendingA??$(b),v=this._link&&!this._link.ok;return d`<ha-card class="cmp ${n}">
      ${this._config.title?d`<div class="title">${this._config.title}</div>`:c}
      <div class="ch">
        <div class="cs">
          <span class="hdot ${i?"flt":n}"></span><span class="cst">${l}</span>
          ${h>=0?d`<span class="hmode">${it[h][1]}</span>`:c}
        </div>
        <div class="cpw ${g.length?"two":""}">${u}<small>${p}</small></div>
        ${g.length?d`<div class="csub">${g.map(_=>d`<span>${_}</span>`)}</div>`:c}
      </div>
      ${this._rail(s,t.pw,r)}
      <div class="cact">
        <button class="cbtn ${m} ${this._busy===m?"busy":""}" ?disabled=${i||!this._ents[m]||!!this._busy}
          @click=${()=>this._press(m)}>${this.t(m)}</button>
        ${b?d`<div class="camp ${this._pendingA!=null?"dirty":""}">
          <button ?disabled=${i} @click=${()=>this._step(-1)} aria-label="−1 A">−</button>
          <div class="cav"><b>${k??"\u2014"}<small>A</small></b><span>${this.t(h===0?"manual":"cap")}</span></div>
          <button ?disabled=${i} @click=${()=>this._step(1)} aria-label="+1 A">+</button>
        </div>`:c}
      </div>
      ${o?d`<div class="segm cseg">${it.map(([_,f])=>d`<button class="${o.state===_?"on":""} ${this._busy==="mode:"+_?"busy":""}"
        ?disabled=${i||!!this._busy} @click=${()=>this._mode(_)}>${f}</button>`)}</div>`:c}
      <button class="cmore" aria-expanded=${this._open?"true":"false"} @click=${()=>{this._open=!this._open,Ye(this._open)}}>
        ${this.t(this._open?"less":"details")}<span class="chev ${this._open?"up":""}"></span></button>
      ${this._open?d`<div class="cdet">
        ${b?this._slider(i,h===0):c}
        ${this._config.show_limits!==!1?this._limits(i,s):c}
        ${this._config.show_band!==!1?this._band(s):c}
        ${this._config.show_stats!==!1?this._stats(s):c}
        ${this._config.show_flow!==!1?this._flow(s,t.pw):c}
        ${this._ents.cpwake?d`<div class="sec"><button class="btn wide" ?disabled=${i||!!this._busy}
          @click=${()=>this._press("cpwake")}>${this.t("cpwake")}</button></div>`:c}
        ${this._footer()}
      </div>`:v?this._footer():c}
    </ha-card>`}_rail(t,s,i){let n=$(this.s("pv")),r=$(this.s("grid")),l=$(this.s("battery")),o=[];n&&n>0&&o.push({w:n,c:E.pv,label:this.t("pv")}),r&&r>0&&o.push({w:r,c:E.grid,label:this.t("grid")}),l&&l>0&&o.push({w:l,c:E.bat,label:this.t("battery")});let h=n!=null||r!=null,u=o.reduce((f,x)=>f+x.w,0),p=[...o].sort((f,x)=>x.w-f.w)[0],g=r!=null&&r<-20?-r:0,m=[],b=$(this.s("band")),k=$(this.s("band_limit"));if(this._config.show_band!==!1&&b!=null&&k){let f=b/k*100;m.push(d`<span class="pill" style="--pc:${ge(f)}">${this.t("band_short")} ${Math.round(f)} %</span>`)}let v=this.s("limit"),_=this.s("plan");return v?.state==="on"&&m.push(d`<span class="pill" style="--pc:${E.ev}">${this.t("limit_short")} ${v.attributes.value}${this._unit(v.attributes.type)}</span>`),_?.state==="on"&&_.attributes.deadlineHm&&m.push(d`<span class="pill" style="--pc:${E.ev}">${this.t("plan_short")} ${_.attributes.deadlineHm}</span>`),!h&&!m.length?c:d`<div class="rail">
      ${h?d`<div class="rbar ${i&&(s??0)>0?"live":""}">${o.map(f=>d`<i style="flex:${f.w/Math.max(u,1)};background:${f.c}"></i>`)}</div>`:c}
      <div class="rtx">
        <span class="rsrc">${h?p?d`${o.map(f=>d`<span><i style="background:${f.c}"></i>${f.label} ${U(f.w,t)}</span>`)}`:this.t("nothing_flows"):""}${g?d`<span><i style="background:${E.exp}"></i>${this.t("export")} ${U(g,t)}</span>`:c}</span>
        ${m.length?d`<span class="pills">${m}</span>`:c}
      </div>
    </div>`}_slider(t,s){let i=this.s("amps");if(!i)return c;let n=Number(i.attributes.min??6),r=Number(i.attributes.max??32),l=this._pendingA??$(i);return d`<div class="sec">
      <div class="h2">${this.t(s?"cur_man":"cur_cap")}</div>
      <input class="range" type="range" min=${n} max=${r} step="1" .value=${String(l??n)} ?disabled=${t}
        aria-label=${this.t(s?"cur_man":"cur_cap")} @input=${o=>this._setA(Number(o.target.value))} />
      <div class="arange"><span>${n} A</span><span>${r} A</span></div>
    </div>`}_footer(){if(this._tick,!this._link||this._link.last==null)return c;let t=this._ago(this._link.last);return this._link.ok?d`<div class="foot">${this.t("updated",{t})}</div>`:d`<div class="foot err">${this.t("offline",{t})}</div>`}};nt.properties={hass:{attribute:!1},_config:{state:!0},_pendingA:{state:!0},_busy:{state:!0},_more:{state:!0},_view:{state:!0},_planKwh:{state:!0},_planTime:{state:!0},_link:{state:!0},_tick:{state:!0},_open:{state:!0}},nt.styles=[S(mt),S(ue),G`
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
    .lgs { display: grid; grid-template-columns: 1fr 1fr; gap: 4px 16px; margin-top: 10px; font-size: .82rem; }
    .lgh { display: flex; justify-content: space-between; border-bottom: 1px solid var(--divider-color); padding-bottom: 3px; }
    .lgi { display: flex; justify-content: space-between; gap: 6px; padding: 4px 0; border-bottom: 1px solid var(--divider-color); font-variant-numeric: tabular-nums; }
    .lgi span { display: flex; align-items: center; gap: 6px; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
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
  `];var _t=class extends C{constructor(){super(...arguments);this._label=t=>["device_id","title","view","show_band","show_flow","show_stats","show_limits","flow_view"].includes(t.name)?this.t(t.name==="device_id"?"device":t.name):`${t.name} (${at[t.name]?.join(".")??""})`}setConfig(t){this._config=t}t(t){let s=vt(this.hass);return xt[s][t]??xt.en[t]??t}get _schema(){return[{name:"device_id",selector:{device:{integration:"dabstracter"}}},{name:"title",selector:{text:{}}},{name:"view",selector:{select:{mode:"list",options:[{value:"compact",label:this.t("compact")},{value:"full",label:this.t("full")}]}}},{type:"grid",name:"",schema:[{name:"show_limits",selector:{boolean:{}}},{name:"show_band",selector:{boolean:{}}},{name:"show_stats",selector:{boolean:{}}},{name:"show_flow",selector:{boolean:{}}}]},{name:"flow_view",selector:{select:{mode:"dropdown",options:[{value:"bar",label:this.t("bar")},{value:"diagram",label:this.t("diagram")}]}}},{type:"expandable",name:"entities",title:this.t("entities"),schema:Object.keys(at).map(t=>({name:t,selector:{entity:{domain:at[t][0]}}}))}]}render(){if(!this.hass||!this._config)return c;let t={view:"compact",show_band:!0,show_flow:!0,show_stats:!0,show_limits:!0,flow_view:"bar",...this._config};return d`<ha-form .hass=${this.hass} .data=${t} .schema=${this._schema} .computeLabel=${this._label}
      @value-changed=${this._changed}></ha-form>`}_changed(t){let s={...t.detail.value};if(s.entities){let i=Object.fromEntries(Object.entries(s.entities).filter(([,n])=>!!n));Object.keys(i).length?s.entities=i:delete s.entities}s.title||delete s.title,this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:s},bubbles:!0,composed:!0}))}};_t.properties={hass:{attribute:!1},_config:{state:!0}};customElements.get("dabstracter-charger-card")||customElements.define("dabstracter-charger-card",nt);customElements.get("dabstracter-charger-card-editor")||customElements.define("dabstracter-charger-card-editor",_t);window.customCards=window.customCards||[];window.customCards.some(a=>a.type==="dabstracter-charger-card")||window.customCards.push({type:"dabstracter-charger-card",name:"DABSTRACTER charger",description:"START / STOP, mode, current, limit, target time, discount band and energy flow for the DABSTRACTER EVSE",preview:!0,documentationURL:"https://github.com/dabstracter/dabstracter-evse-ha"});console.info(`%c DABSTRACTER-CHARGER-CARD %c ${je} `,"background:#10b981;color:#04150f;font-weight:700","");export{Ve as resolveEntities};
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
