var lt=globalThis,ct=lt.ShadowRoot&&(lt.ShadyCSS===void 0||lt.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,At=Symbol(),Vt=new WeakMap,K=class{constructor(s,t,e){if(this._$cssResult$=!0,e!==At)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=s,this.t=t}get styleSheet(){let s=this.o,t=this.t;if(ct&&s===void 0){let e=t!==void 0&&t.length===1;e&&(s=Vt.get(t)),s===void 0&&((this.o=s=new CSSStyleSheet).replaceSync(this.cssText),e&&Vt.set(t,s))}return s}toString(){return this.cssText}},S=a=>new K(typeof a=="string"?a:a+"",void 0,At),G=(a,...s)=>{let t=a.length===1?a[0]:s.reduce((e,i,n)=>e+(r=>{if(r._$cssResult$===!0)return r.cssText;if(typeof r=="number")return r;throw Error("Value passed to 'css' function must be a 'css' function result: "+r+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+a[n+1],a[0]);return new K(t,a,At)},Kt=(a,s)=>{if(ct)a.adoptedStyleSheets=s.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(let t of s){let e=document.createElement("style"),i=lt.litNonce;i!==void 0&&e.setAttribute("nonce",i),e.textContent=t.cssText,a.appendChild(e)}},Mt=ct?a=>a:a=>a instanceof CSSStyleSheet?(s=>{let t="";for(let e of s.cssRules)t+=e.cssText;return S(t)})(a):a;var{is:we,defineProperty:ke,getOwnPropertyDescriptor:Ae,getOwnPropertyNames:Me,getOwnPropertySymbols:Se,getPrototypeOf:Ee}=Object,dt=globalThis,Gt=dt.trustedTypes,Ce=Gt?Gt.emptyScript:"",ze=dt.reactiveElementPolyfillSupport,q=(a,s)=>a,St={toAttribute(a,s){switch(s){case Boolean:a=a?Ce:null;break;case Object:case Array:a=a==null?a:JSON.stringify(a)}return a},fromAttribute(a,s){let t=a;switch(s){case Boolean:t=a!==null;break;case Number:t=a===null?null:Number(a);break;case Object:case Array:try{t=JSON.parse(a)}catch{t=null}}return t}},Yt=(a,s)=>!we(a,s),qt={attribute:!0,type:String,converter:St,reflect:!1,useDefault:!1,hasChanged:Yt};Symbol.metadata??=Symbol("metadata"),dt.litPropertyMetadata??=new WeakMap;var T=class extends HTMLElement{static addInitializer(s){this._$Ei(),(this.l??=[]).push(s)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(s,t=qt){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(s)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(s,t),!t.noAccessor){let e=Symbol(),i=this.getPropertyDescriptor(s,e,t);i!==void 0&&ke(this.prototype,s,i)}}static getPropertyDescriptor(s,t,e){let{get:i,set:n}=Ae(this.prototype,s)??{get(){return this[t]},set(r){this[t]=r}};return{get:i,set(r){let l=i?.call(this);n?.call(this,r),this.requestUpdate(s,l,e)},configurable:!0,enumerable:!0}}static getPropertyOptions(s){return this.elementProperties.get(s)??qt}static _$Ei(){if(this.hasOwnProperty(q("elementProperties")))return;let s=Ee(this);s.finalize(),s.l!==void 0&&(this.l=[...s.l]),this.elementProperties=new Map(s.elementProperties)}static finalize(){if(this.hasOwnProperty(q("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(q("properties"))){let t=this.properties,e=[...Me(t),...Se(t)];for(let i of e)this.createProperty(i,t[i])}let s=this[Symbol.metadata];if(s!==null){let t=litPropertyMetadata.get(s);if(t!==void 0)for(let[e,i]of t)this.elementProperties.set(e,i)}this._$Eh=new Map;for(let[t,e]of this.elementProperties){let i=this._$Eu(t,e);i!==void 0&&this._$Eh.set(i,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(s){let t=[];if(Array.isArray(s)){let e=new Set(s.flat(1/0).reverse());for(let i of e)t.unshift(Mt(i))}else s!==void 0&&t.push(Mt(s));return t}static _$Eu(s,t){let e=t.attribute;return e===!1?void 0:typeof e=="string"?e:typeof s=="string"?s.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(s=>this.enableUpdating=s),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(s=>s(this))}addController(s){(this._$EO??=new Set).add(s),this.renderRoot!==void 0&&this.isConnected&&s.hostConnected?.()}removeController(s){this._$EO?.delete(s)}_$E_(){let s=new Map,t=this.constructor.elementProperties;for(let e of t.keys())this.hasOwnProperty(e)&&(s.set(e,this[e]),delete this[e]);s.size>0&&(this._$Ep=s)}createRenderRoot(){let s=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Kt(s,this.constructor.elementStyles),s}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(s=>s.hostConnected?.())}enableUpdating(s){}disconnectedCallback(){this._$EO?.forEach(s=>s.hostDisconnected?.())}attributeChangedCallback(s,t,e){this._$AK(s,e)}_$ET(s,t){let e=this.constructor.elementProperties.get(s),i=this.constructor._$Eu(s,e);if(i!==void 0&&e.reflect===!0){let n=(e.converter?.toAttribute!==void 0?e.converter:St).toAttribute(t,e.type);this._$Em=s,n==null?this.removeAttribute(i):this.setAttribute(i,n),this._$Em=null}}_$AK(s,t){let e=this.constructor,i=e._$Eh.get(s);if(i!==void 0&&this._$Em!==i){let n=e.getPropertyOptions(i),r=typeof n.converter=="function"?{fromAttribute:n.converter}:n.converter?.fromAttribute!==void 0?n.converter:St;this._$Em=i;let l=r.fromAttribute(t,n.type);this[i]=l??this._$Ej?.get(i)??l,this._$Em=null}}requestUpdate(s,t,e,i=!1,n){if(s!==void 0){let r=this.constructor;if(i===!1&&(n=this[s]),e??=r.getPropertyOptions(s),!((e.hasChanged??Yt)(n,t)||e.useDefault&&e.reflect&&n===this._$Ej?.get(s)&&!this.hasAttribute(r._$Eu(s,e))))return;this.C(s,t,e)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(s,t,{useDefault:e,reflect:i,wrapped:n},r){e&&!(this._$Ej??=new Map).has(s)&&(this._$Ej.set(s,r??t??this[s]),n!==!0||r!==void 0)||(this._$AL.has(s)||(this.hasUpdated||e||(t=void 0),this._$AL.set(s,t)),i===!0&&this._$Em!==s&&(this._$Eq??=new Set).add(s))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}let s=this.scheduleUpdate();return s!=null&&await s,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[i,n]of this._$Ep)this[i]=n;this._$Ep=void 0}let e=this.constructor.elementProperties;if(e.size>0)for(let[i,n]of e){let{wrapped:r}=n,l=this[i];r!==!0||this._$AL.has(i)||l===void 0||this.C(i,void 0,n,l)}}let s=!1,t=this._$AL;try{s=this.shouldUpdate(t),s?(this.willUpdate(t),this._$EO?.forEach(e=>e.hostUpdate?.()),this.update(t)):this._$EM()}catch(e){throw s=!1,this._$EM(),e}s&&this._$AE(t)}willUpdate(s){}_$AE(s){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(s)),this.updated(s)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(s){return!0}update(s){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(s){}firstUpdated(s){}};T.elementStyles=[],T.shadowRootOptions={mode:"open"},T[q("elementProperties")]=new Map,T[q("finalized")]=new Map,ze?.({ReactiveElement:T}),(dt.reactiveElementVersions??=[]).push("2.1.2");var Ht=globalThis,Qt=a=>a,ht=Ht.trustedTypes,Jt=ht?ht.createPolicy("lit-html",{createHTML:a=>a}):void 0,ie="$lit$",L=`lit$${Math.random().toFixed(9).slice(2)}$`,ne="?"+L,Te=`<${ne}>`,I=document,Q=()=>I.createComment(""),J=a=>a===null||typeof a!="object"&&typeof a!="function",Pt=Array.isArray,Re=a=>Pt(a)||typeof a?.[Symbol.iterator]=="function",Et=`[ 	
\f\r]`,Y=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Xt=/-->/g,Zt=/>/g,N=RegExp(`>|${Et}(?:([^\\s"'>=/]+)(${Et}*=${Et}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),te=/'/g,ee=/"/g,ae=/^(?:script|style|textarea|title)$/i,Nt=a=>(s,...t)=>({_$litType$:a,strings:s,values:t}),d=Nt(1),W=Nt(2),es=Nt(3),R=Symbol.for("lit-noChange"),c=Symbol.for("lit-nothing"),se=new WeakMap,O=I.createTreeWalker(I,129);function re(a,s){if(!Pt(a)||!a.hasOwnProperty("raw"))throw Error("invalid template strings array");return Jt!==void 0?Jt.createHTML(s):s}var Le=(a,s)=>{let t=a.length-1,e=[],i,n=s===2?"<svg>":s===3?"<math>":"",r=Y;for(let l=0;l<t;l++){let o=a[l],h,p,u=-1,g=0;for(;g<o.length&&(r.lastIndex=g,p=r.exec(o),p!==null);)g=r.lastIndex,r===Y?p[1]==="!--"?r=Xt:p[1]!==void 0?r=Zt:p[2]!==void 0?(ae.test(p[2])&&(i=RegExp("</"+p[2],"g")),r=N):p[3]!==void 0&&(r=N):r===N?p[0]===">"?(r=i??Y,u=-1):p[1]===void 0?u=-2:(u=r.lastIndex-p[2].length,h=p[1],r=p[3]===void 0?N:p[3]==='"'?ee:te):r===ee||r===te?r=N:r===Xt||r===Zt?r=Y:(r=N,i=void 0);let m=r===N&&a[l+1].startsWith("/>")?" ":"";n+=r===Y?o+Te:u>=0?(e.push(h),o.slice(0,u)+ie+o.slice(u)+L+m):o+L+(u===-2?l:m)}return[re(a,n+(a[t]||"<?>")+(s===2?"</svg>":s===3?"</math>":"")),e]},X=class a{constructor({strings:s,_$litType$:t},e){let i;this.parts=[];let n=0,r=0,l=s.length-1,o=this.parts,[h,p]=Le(s,t);if(this.el=a.createElement(h,e),O.currentNode=this.el.content,t===2||t===3){let u=this.el.content.firstChild;u.replaceWith(...u.childNodes)}for(;(i=O.nextNode())!==null&&o.length<l;){if(i.nodeType===1){if(i.hasAttributes())for(let u of i.getAttributeNames())if(u.endsWith(ie)){let g=p[r++],m=i.getAttribute(u).split(L),b=/([.?@])?(.*)/.exec(g);o.push({type:1,index:n,name:b[2],strings:m,ctor:b[1]==="."?zt:b[1]==="?"?Tt:b[1]==="@"?Rt:B}),i.removeAttribute(u)}else u.startsWith(L)&&(o.push({type:6,index:n}),i.removeAttribute(u));if(ae.test(i.tagName)){let u=i.textContent.split(L),g=u.length-1;if(g>0){i.textContent=ht?ht.emptyScript:"";for(let m=0;m<g;m++)i.append(u[m],Q()),O.nextNode(),o.push({type:2,index:++n});i.append(u[g],Q())}}}else if(i.nodeType===8)if(i.data===ne)o.push({type:2,index:n});else{let u=-1;for(;(u=i.data.indexOf(L,u+1))!==-1;)o.push({type:7,index:n}),u+=L.length-1}n++}}static createElement(s,t){let e=I.createElement("template");return e.innerHTML=s,e}};function F(a,s,t=a,e){if(s===R)return s;let i=e!==void 0?t._$Co?.[e]:t._$Cl,n=J(s)?void 0:s._$litDirective$;return i?.constructor!==n&&(i?._$AO?.(!1),n===void 0?i=void 0:(i=new n(a),i._$AT(a,t,e)),e!==void 0?(t._$Co??=[])[e]=i:t._$Cl=i),i!==void 0&&(s=F(a,i._$AS(a,s.values),i,e)),s}var Ct=class{constructor(s,t){this._$AV=[],this._$AN=void 0,this._$AD=s,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(s){let{el:{content:t},parts:e}=this._$AD,i=(s?.creationScope??I).importNode(t,!0);O.currentNode=i;let n=O.nextNode(),r=0,l=0,o=e[0];for(;o!==void 0;){if(r===o.index){let h;o.type===2?h=new Z(n,n.nextSibling,this,s):o.type===1?h=new o.ctor(n,o.name,o.strings,this,s):o.type===6&&(h=new Lt(n,this,s)),this._$AV.push(h),o=e[++l]}r!==o?.index&&(n=O.nextNode(),r++)}return O.currentNode=I,i}p(s){let t=0;for(let e of this._$AV)e!==void 0&&(e.strings!==void 0?(e._$AI(s,e,t),t+=e.strings.length-2):e._$AI(s[t])),t++}},Z=class a{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(s,t,e,i){this.type=2,this._$AH=c,this._$AN=void 0,this._$AA=s,this._$AB=t,this._$AM=e,this.options=i,this._$Cv=i?.isConnected??!0}get parentNode(){let s=this._$AA.parentNode,t=this._$AM;return t!==void 0&&s?.nodeType===11&&(s=t.parentNode),s}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(s,t=this){s=F(this,s,t),J(s)?s===c||s==null||s===""?(this._$AH!==c&&this._$AR(),this._$AH=c):s!==this._$AH&&s!==R&&this._(s):s._$litType$!==void 0?this.$(s):s.nodeType!==void 0?this.T(s):Re(s)?this.k(s):this._(s)}O(s){return this._$AA.parentNode.insertBefore(s,this._$AB)}T(s){this._$AH!==s&&(this._$AR(),this._$AH=this.O(s))}_(s){this._$AH!==c&&J(this._$AH)?this._$AA.nextSibling.data=s:this.T(I.createTextNode(s)),this._$AH=s}$(s){let{values:t,_$litType$:e}=s,i=typeof e=="number"?this._$AC(s):(e.el===void 0&&(e.el=X.createElement(re(e.h,e.h[0]),this.options)),e);if(this._$AH?._$AD===i)this._$AH.p(t);else{let n=new Ct(i,this),r=n.u(this.options);n.p(t),this.T(r),this._$AH=n}}_$AC(s){let t=se.get(s.strings);return t===void 0&&se.set(s.strings,t=new X(s)),t}k(s){Pt(this._$AH)||(this._$AH=[],this._$AR());let t=this._$AH,e,i=0;for(let n of s)i===t.length?t.push(e=new a(this.O(Q()),this.O(Q()),this,this.options)):e=t[i],e._$AI(n),i++;i<t.length&&(this._$AR(e&&e._$AB.nextSibling,i),t.length=i)}_$AR(s=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);s!==this._$AB;){let e=Qt(s).nextSibling;Qt(s).remove(),s=e}}setConnected(s){this._$AM===void 0&&(this._$Cv=s,this._$AP?.(s))}},B=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(s,t,e,i,n){this.type=1,this._$AH=c,this._$AN=void 0,this.element=s,this.name=t,this._$AM=i,this.options=n,e.length>2||e[0]!==""||e[1]!==""?(this._$AH=Array(e.length-1).fill(new String),this.strings=e):this._$AH=c}_$AI(s,t=this,e,i){let n=this.strings,r=!1;if(n===void 0)s=F(this,s,t,0),r=!J(s)||s!==this._$AH&&s!==R,r&&(this._$AH=s);else{let l=s,o,h;for(s=n[0],o=0;o<n.length-1;o++)h=F(this,l[e+o],t,o),h===R&&(h=this._$AH[o]),r||=!J(h)||h!==this._$AH[o],h===c?s=c:s!==c&&(s+=(h??"")+n[o+1]),this._$AH[o]=h}r&&!i&&this.j(s)}j(s){s===c?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,s??"")}},zt=class extends B{constructor(){super(...arguments),this.type=3}j(s){this.element[this.name]=s===c?void 0:s}},Tt=class extends B{constructor(){super(...arguments),this.type=4}j(s){this.element.toggleAttribute(this.name,!!s&&s!==c)}},Rt=class extends B{constructor(s,t,e,i,n){super(s,t,e,i,n),this.type=5}_$AI(s,t=this){if((s=F(this,s,t,0)??c)===R)return;let e=this._$AH,i=s===c&&e!==c||s.capture!==e.capture||s.once!==e.once||s.passive!==e.passive,n=s!==c&&(e===c||i);i&&this.element.removeEventListener(this.name,this,e),n&&this.element.addEventListener(this.name,this,s),this._$AH=s}handleEvent(s){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,s):this._$AH.handleEvent(s)}},Lt=class{constructor(s,t,e){this.element=s,this.type=6,this._$AN=void 0,this._$AM=t,this.options=e}get _$AU(){return this._$AM._$AU}_$AI(s){F(this,s)}};var He=Ht.litHtmlPolyfillSupport;He?.(X,Z),(Ht.litHtmlVersions??=[]).push("3.3.3");var oe=(a,s,t)=>{let e=t?.renderBefore??s,i=e._$litPart$;if(i===void 0){let n=t?.renderBefore??null;e._$litPart$=i=new Z(s.insertBefore(Q(),n),n,void 0,t??{})}return i._$AI(a),i};var Ot=globalThis,C=class extends T{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let s=super.createRenderRoot();return this.renderOptions.renderBefore??=s.firstChild,s}update(s){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(s),this._$Do=oe(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return R}};C._$litElement$=!0,C.finalized=!0,Ot.litElementHydrateSupport?.({LitElement:C});var Pe=Ot.litElementPolyfillSupport;Pe?.({LitElement:C});(Ot.litElementVersions??=[]).push("4.2.2");var le={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},ut=a=>(...s)=>({_$litDirective$:a,values:s}),pt=class{constructor(s){}get _$AU(){return this._$AM._$AU}_$AT(s,t,e){this._$Ct=s,this._$AM=t,this._$Ci=e}_$AS(s,t){return this.update(s,t)}update(s,t){return this.render(...t)}};var D=class extends pt{constructor(s){if(super(s),this.it=c,s.type!==le.CHILD)throw Error(this.constructor.directiveName+"() can only be used in child bindings")}render(s){if(s===c||s==null)return this._t=void 0,this.it=s;if(s===R)return s;if(typeof s!="string")throw Error(this.constructor.directiveName+"() called with a non-string value");if(s===this.it)return this._t;this.it=s;let t=[s];return t.raw=t,this._t={_$litType$:this.constructor.resultType,strings:t,values:[]}}};D.directiveName="unsafeHTML",D.resultType=1;var bs=ut(D);var tt=class extends D{};tt.directiveName="unsafeSVG",tt.resultType=2;var ce=ut(tt);var Ne={sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2.500v2M12 19.500v2M2.500 12h2M19.500 12h2M5.300 5.300l1.400 1.400M17.300 17.300l1.400 1.400M5.300 18.700l1.400-1.400M17.300 6.700l1.400-1.400"/>',home:'<path d="M4 11l8-7 8 7"/><path d="M6 9.500V20h12V9.500M10 20v-6h4v6"/>',battery:'<rect x="3" y="7.5" width="16" height="9" rx="2"/><path d="M21 10.5v3M6.5 10.5v3M9.5 10.5v3"/>',"grid-power":'<path d="M8 21l4-18 4 18M6.5 8h11M5.5 13h13M9 21h6"/>',bolt:'<path d="M13 2.5L5.5 13H11l-1 8.5L17.500 11H12l1-8.500z"/>',chevron:'<path d="M9 5.5l6.5 6.5L9 18.5"/>',calendar:'<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M8 3v4M16 3v4"/>',receipt:'<path d="M6 3h12v18l-3-2-3 2-3-2-3 2V3z"/><path d="M9 8h6M9 12h6"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',tag:'<path d="M3.5 12.5V4h8.5l8.5 8.5-8.5 8.5-8.5-8.5z"/><circle cx="8" cy="8.5" r="1.2"/>',activity:'<path d="M3 12h4l2.5-6 5 12 2.5-6h4"/>',gauge:'<path d="M4.5 17a8 8 0 1 1 15 0"/><path d="M12 13l3.5-4"/><circle cx="12" cy="13.5" r="1"/>',alert:'<path d="M12 4l9 15.5H3L12 4z"/><path d="M12 10v4"/><path d="M12 17v.01" stroke-width="2.5"/>',"wifi-off":'<path d="M3.5 9.5a12 12 0 0 1 4.5-2.8M13 6.2a12 12 0 0 1 7.5 3.3M6.5 12.5a7.5 7.5 0 0 1 3-1.8M9.5 15.5a3 3 0 0 1 5 0M4 4l16 16"/>',car:'<path d="M4 16.500v-3.500l2-5h12l2 5v3.500M4 16.500h16M5.500 16.500v2.500M18.500 16.500v2.500M4.500 13h15"/>',charger:'<rect x="5" y="3" width="9" height="18" rx="2"/><path d="M8 7.5h3M9.5 11l-1.5 3h3l-1.5 3"/><path d="M14 9h2.5a2 2 0 0 1 2 2v5.5a1.5 1.5 0 0 0 3 0V8l-2-2.5"/>',plug:'<path d="M9 2.5v4.5M15 2.5v4.5M6 7h12v4a6 6 0 0 1-12 0V7zM12 17v4.5"/>',play:'<path d="M8 5.5v13l10-6.5-10-6.5z"/>',stop:'<rect x="6.5" y="6.5" width="11" height="11" rx="1.5"/>',flow:'<circle cx="5.5" cy="12" r="2.5"/><circle cx="18.5" cy="6" r="2.5"/><circle cx="18.5" cy="18" r="2.5"/><path d="M8 12h4l4-5M12 12l4 5"/>',chart:'<path d="M4 4v16h16"/><path d="M7 15l4-4 3 3 5-7"/>'};function H(a,s=""){return d`<svg class="ico ${s}" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${ce(Ne[a])}</svg>`}var mt=`
  .ico { width: 1.2em; height: 1.2em; vertical-align: -0.22em; fill: none; stroke: currentColor; stroke-width: 1.5; stroke-linecap: round; stroke-linejoin: round; flex: 0 0 auto; }
  .ico.lg { width: 1.6em; height: 1.6em; }
`;var de={en:{pv:"Solar",grid:"Grid",bat:"Battery",ev:"Car",house:"House",imp:"Importing",exp:"Exporting",chg:"charging",dis:"discharging",own:"{n} % own",today:"today",gday:"{a} in \xB7 {b} out",self:"Self-sufficiency now: {n}%"},hu:{pv:"Napelem",grid:"H\xE1l\xF3zat",bat:"Akkumul\xE1tor",ev:"Aut\xF3",house:"H\xE1z",imp:"V\xE9telez\xE9s",exp:"Bet\xE1pl\xE1l\xE1s",chg:"t\xF6lt\u0151dik",dis:"mer\xFCl",own:"{n} % saj\xE1t",today:"ma",gday:"{a} be \xB7 {b} ki",self:"\xD6nell\xE1t\xE1s most: {n}%"}};function Oe(a,s,t){let e=Number(a)||0,i=Math.max(0,Number(s)||0),n=Number(t)||0,r=Math.max(0,-n),l=Math.max(0,n),o=Math.max(0,e+i+n),h=Math.min(i,o),p=Math.min(i-h,r),u=Math.max(0,i-h-p),g=Math.min(l,o-h),m=Math.max(0,l-g),b=Math.max(0,o-h-g),k=Math.max(0,r-p);return{pvHouse:h,pvBat:p,pvGrid:u,batHouse:g,batGrid:m,gridHouse:b,gridBat:k}}function gt(a,s,t,e,i=!1){let n=(y,j={})=>{let P=(de[t]??de.en)[y]??y;for(let[wt,kt]of Object.entries(j))P=P.replace(`{${wt}}`,String(kt));return P},r=y=>y==null?"\u2013":Math.abs(y)>=1e3?`${(y/1e3).toLocaleString(e,{minimumFractionDigits:2,maximumFractionDigits:2})} kW`:`${Math.round(y)} W`,l=y=>{let j=y>=1e4?1:2;return`${(y/1e3).toLocaleString(e,{minimumFractionDigits:j,maximumFractionDigits:j})} kWh`},o=y=>s&&typeof s[y]=="number"?s[y]:null,h=a.pv!=null,p=a.bat!=null||a.soc!=null,u=a.ev!=null,g=a.grid,m=a.bat,b=Math.max(0,a.ev||0),k=a.house!=null?Math.max(0,a.house):Math.max(0,(g||0)+Math.max(0,a.pv||0)+(m||0)-b),v=k+b,_=Oe(g,a.pv,m),f=(y,j,P,wt,kt=!1)=>{if(!wt)return c;let Wt=P>20,ye=Wt?`stroke-width:${(2+3.5*Math.min(1,P/5e3)).toFixed(1)};--fsdur:${Math.max(.35,1.1-P/8e3).toFixed(2)}s`:"";return W`<path class="fl ${y} ${Wt?"on":""} ${kt?"rev":""}" style=${ye} d=${j}/>`},x=y=>y==null?"":`${l(y)} ${n("today")}`,A=o("gridIn"),w=o("gridOut"),z=A==null?"":w!=null&&w>=50?n("gday",{a:l(A).replace(" kWh",""),b:l(w)}):x(A),Ut=o("batIn"),jt=o("batOut"),_e=Ut==null&&jt==null?"":`\u2193${l(Ut||0).replace(" kWh","")} \u2191${l(jt||0)}`,Ft=b>=50?Math.round(100*(b-Math.min(b,Math.max(0,g||0)))/b):null,xe=Math.max(0,g||0),rt=v>20&&g!=null?Math.max(0,Math.min(100,Math.round(100*(1-xe/v)))):null,$e=a.soc==null?0:Math.max(0,Math.min(100,a.soc)),ot=y=>y?" on":"",Bt=h?-24:56;return d`<svg class="fssvg ${i?"fsstale":""}" viewBox="0 ${Bt} 320 ${(p||u?306:242)-Bt}" role="img" aria-label=${rt!=null?n("self",{n:rt}):n("grid")}>
      ${f("pv","M186,72 Q232,78 247,102",_.pvHouse,h)}
      ${f("pv","M134,72 Q90,84 70,106",_.pvGrid,h)}
      ${f("pv","M160,98 L160,194",_.pvBat,h&&p)}
      ${f("gr","M72,146 L227,146",_.gridHouse,g!=null)}
      ${f("bt","M196,210 Q244,200 262,173",_.batHouse,p)}
      ${_.batGrid>20?f("bt","M126,210 Q84,186 66,150",_.batGrid,p):f("gr","M66,150 Q84,186 126,210",_.gridBat,p)}
      ${f("ev","M282,172 L282,212",b,u)}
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
        <text class="v" x="263" y="151">${r(u?k:v)}</text><text class="lb" x="270" y="84">${n("house")}</text>
        <text class="td" x="270" y="70">${x(o(u?"houseNoEv":"house"))}</text></g>
      ${p?W`<g class="fsnode bt${m!=null&&m<-20?" chg on":m!=null&&m>20?" on":""}">
        <rect class="sh" x="194" y="208" width="6" height="16" rx="2"/><rect class="sh" x="126" y="196" width="68" height="40" rx="7"/>
        <rect class="bfill" x="130" y="200" width=${(60*$e/100).toFixed(1)} height="32" rx="4"/>
        <text class="v" x="160" y="221">${a.soc!=null?`${Math.round(a.soc)} %`:r(m)}</text>
        <text class="v" x="160" y="254">${a.soc!=null&&m!=null?r(Math.abs(m)):""}</text><text class="lb" x="160" y="269">${n("bat")}</text>
        <text class="sb" x="160" y="283">${m==null||Math.abs(m)<=20?"":n(m<0?"chg":"dis")}</text><text class="td" x="160" y="298">${_e}</text></g>`:c}
      ${u?W`<g class="fsnode ev${ot(b>20)}">
        <path class="sh" d="M248,236 v-10 q0,-4 4,-5 l8,-2 l8,-8 q2,-2 5,-2 h18 q3,0 5,2 l7,8 l6,2 q3,1 3,5 v10 z"/>
        <path class="win2" d="M265,219 l6,-6 h9 v6 z M284,219 v-6 h7 l5,6 z"/><circle class="whl" cx="261" cy="237" r="5"/><circle class="whl" cx="299" cy="237" r="5"/>
        <text class="v" x="280" y="260">${r(b)}</text><text class="lb" x="280" y="275">${n("ev")}</text>
        <text class="sb" x="280" y="289">${Ft!=null?n("own",{n:Ft}):""}</text><text class="td" x="280" y="303">${x(o("ev"))}</text></g>`:c}
    </svg>
    ${rt!=null&&(h||p)?d`<p class="fsself">${n("self",{n:rt})}</p>`:c}`}var ft=`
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
`;var vt=["flow","sources","today","month","price","phases","totals"],It={flow:"show",sources:"hide",today:"show",month:"show",price:"details",phases:"details",totals:"hide"},M={pv:"#facc15",grid:"#3b82f6",house:"#2dd4bf",bat:"#22c55e",exp:"#38bdf8"},ue="dabstracter-p1-details-open",_t={en:{import:"From grid",export:"To grid",idle:"Balanced",pv:"Solar",house:"House",battery:"Battery",chg:"charging",dis:"discharging",phases:"Phases",total_in:"Imported total",total_out:"Exported total",tariff:"Tariff {n}",stale:"No meter data",unavailable:"P1 meter unavailable",missing:"Pick the DABSTRACTER P1 meter in the card editor.",device:"P1 meter",title:"Title",today:"Today",month:"This month",in:"Import",out:"Export",cost:"Cost",price:"Electricity price",low:"low price",high:"high price",band:"Discount band",details:"Details",less:"Less",flow:"Energy flow",sources:"Solar \xB7 house \xB7 battery",totals:"Lifetime totals",show_cost:"Show cost",show:"Show",hide:"Hide",fold:"Under Details",partial:"since the start of Home Assistant",updated:"Updated {t} ago",offline:"No connection to the meter \xB7 last data {t} ago",now:"just now",s:"{n} s",m:"{n} min",h:"{h} h {m} min"},hu:{import:"V\xE9telez\xE9s",export:"Bet\xE1pl\xE1l\xE1s",idle:"Egyens\xFAlyban",pv:"Napelem",house:"H\xE1z",battery:"Akku",chg:"t\xF6lt\xE9s",dis:"kis\xFCt\xE9s",phases:"F\xE1zisok",total_in:"V\xE9telezett \xF6sszesen",total_out:"Bet\xE1pl\xE1lt \xF6sszesen",tariff:"{n}. tarifa",stale:"Nincs m\xE9r\u0151-adat",unavailable:"A P1 m\xE9r\u0151 nem el\xE9rhet\u0151",missing:"V\xE1laszd ki a DABSTRACTER P1 m\xE9r\u0151t a k\xE1rtya-szerkeszt\u0151ben.",device:"P1 m\xE9r\u0151",title:"C\xEDm",today:"Ma",month:"E h\xF3nap",in:"V\xE9tel",out:"Bet\xE1p.",cost:"K\xF6lts\xE9g",price:"\xC1ram\xE1r",low:"kedvezm\xE9nyes \xE1r",high:"magas \xE1r",band:"Kedvezm\xE9nyes s\xE1v",details:"R\xE9szletek",less:"Kevesebb",flow:"Energiafolyam",sources:"Napelem \xB7 h\xE1z \xB7 akku",totals:"\xD6sszes\xEDt\u0151k (m\xE9r\u0151\xE1ll\xE1s)",show_cost:"K\xF6lts\xE9g mutat\xE1sa",show:"L\xE1tszik",hide:"Rejtve",fold:"R\xE9szletek alatt",partial:"a Home Assistant indul\xE1sa \xF3ta",updated:"Friss\xEDtve {t}",offline:"Nincs kapcsolat a m\xE9r\u0151vel \xB7 utols\xF3 adat {t}",now:"most",s:"{n} mp-e",m:"{n} perce",h:"{h} \xF3 {m} perce"}};function Dt(a){return(a?.locale?.language||a?.language||"en").startsWith("hu")?"hu":"en"}function Ie(a,s,t,e,i){return Object.values(a.entities||{}).find(n=>n.device_id===s&&n.platform==="dabstracter"&&n.translation_key===e&&n.entity_id.startsWith(t+".")&&(!i||n.entity_id.endsWith(i)))?.entity_id}function he(a){return Object.values(a.entities||{}).find(s=>s.platform==="dabstracter"&&s.translation_key==="meter_ok"&&s.device_id)?.device_id}var et=a=>{if(!a||a.state===""||a.state==="unknown"||a.state==="unavailable")return null;let s=Number(a.state);return Number.isFinite(s)?s:null};function V(a,s){return Math.abs(a)>=1e3?`${(a/1e3).toLocaleString(s,{minimumFractionDigits:1,maximumFractionDigits:1})} kW`:`${Math.round(a)} W`}function pe(a,s){return a.toLocaleString(s,{maximumFractionDigits:a>=100?0:1})}function De(){try{return localStorage.getItem(ue)==="1"}catch{return!1}}function Ue(a){try{localStorage.setItem(ue,a?"1":"0")}catch{}}var st=class extends C{constructor(){super(...arguments);this._link=null;this._tick=0;this._open=!1;this._e={};this._ph=[];this._linkAt=0;this._clock=0}static getConfigElement(){return document.createElement("dabstracter-p1-card-editor")}static getStubConfig(t){return{device_id:he(t)}}setConfig(t){if(!t)throw new Error("Invalid configuration");this._config={show_cost:!0,...t},this._open=De()}place(t){return this._config?.[t]??It[t]}getCardSize(){return this._open?7:4}getGridOptions(){return{columns:12,min_columns:6,rows:"auto"}}connectedCallback(){super.connectedCallback(),this._clock=window.setInterval(()=>{this._tick++,this._fetchLink()},5e3)}disconnectedCallback(){super.disconnectedCallback(),clearInterval(this._clock)}willUpdate(t){if((t.has("hass")||t.has("_config"))&&this.hass&&this._config){let e=this._config.device_id||he(this.hass);if(this._deviceId=e,!e){this._e={},this._ph=[];return}let i=(n,r,l)=>Ie(this.hass,e,n,r,l);this._e=Object.fromEntries(["grid_power","pv_power","house_power","battery_power","battery_soc","tariff","energy_import","energy_export","import_today","import_month","export_today","export_month","cost_today","cost_month","price"].map(n=>[n,i("sensor",n)])),this._e.ok=i("binary_sensor","meter_ok"),this._ph=[1,2,3].map(n=>({p:i("sensor","power_phase",`_l${n}`),a:i("sensor","current_phase",`_l${n}`),v:i("sensor","voltage_phase",`_l${n}`)})),this._linkAt||this._fetchLink()}}async _fetchLink(){if(!(!this.hass?.connection||!this._deviceId||Date.now()-this._linkAt<9e3)){this._linkAt=Date.now();try{let t=await this.hass.connection.sendMessagePromise({type:"dabstracter/status",device_id:this._deviceId});this._link={ok:!!t.ok,last:t.last_update?Date.parse(t.last_update):null}}catch{this._link=null}}}t(t,e={}){let i=_t[Dt(this.hass)][t]??_t.en[t]??t;for(let[n,r]of Object.entries(e))i=i.replace(`{${n}}`,String(r));return i}st(t){return t?this.hass?.states[t]:void 0}n(t){return et(this.st(this._e[t]))}_ago(t){let e=Math.max(0,Math.round((Date.now()-t)/1e3));return e<3?this.t("now"):e<60?this.t("s",{n:e}):e<3600?this.t("m",{n:Math.floor(e/60)}):this.t("h",{h:Math.floor(e/3600),m:Math.floor(e%3600/60)})}render(){if(!this.hass||!this._config)return c;let t=this.st(this._e.grid_power);if(!t)return d`<ha-card><div class="msg">${this.t("missing")}</div></ha-card>`;let e=this.hass.locale?.language||"en",i=t.state==="unavailable",n=this.st(this._e.ok),r=n?n.state==="on":!i,l=this.n("grid_power"),o=l==null?"":l>20?"imp":l<-20?"exp":"idle",[h,p]=l==null?["\u2014",""]:V(Math.abs(l),e).split(" "),u=i?this.t("unavailable"):r?o==="imp"?this.t("import"):o==="exp"?this.t("export"):this.t("idle"):this.t("stale"),g=this.n("tariff"),m={flow:()=>this._flow(e,i||!r),sources:()=>this._sources(e),today:()=>this._period("today",e),month:()=>this._period("month",e),price:()=>this._price(e),phases:()=>this._phases(e),totals:()=>this._totals(e)},b=vt.filter(v=>this.place(v)==="show").map(v=>m[v]()).filter(v=>v!==c),k=vt.filter(v=>this.place(v)==="details").map(v=>m[v]()).filter(v=>v!==c);return d`<ha-card class="${o}">
      ${this._config.title?d`<div class="title">${this._config.title}</div>`:c}
      <div class="hero">
        <div class="hst">
          <span class="dot ${i||!r?"flt":o}"></span><span>${u}</span>
          ${g!=null?d`<span class="chip">${this.t("tariff",{n:g})}</span>`:c}
        </div>
        <div class="hpow"><span class="arrow">${o==="imp"?"\u2193":o==="exp"?"\u2191":""}</span>${h}<small>${p}</small></div>
        ${this._gauge(l)}
      </div>
      ${b}
      ${k.length?d`
        <button class="more" aria-expanded=${this._open?"true":"false"}
          @click=${()=>{this._open=!this._open,Ue(this._open)}}>
          ${this.t(this._open?"less":"details")}${H("chevron",this._open?"chev up":"chev")}</button>
        ${this._open?d`<div class="fold">${k}</div>`:c}`:c}
      ${this._footer()}
    </ha-card>`}_gauge(t){if(t==null)return c;let i=(this._ph.filter(r=>r.p||r.a||r.v).length||1)*230*16,n=Math.min(1,Math.abs(t)/i)*50;return d`<div class="gauge" aria-hidden="true">
      <i style="left:${t>0?50-n:50}%;width:${n}%;background:${t>0?M.grid:M.exp}"></i><b></b></div>`}_flow(t,e){let i=p=>!!this._e[p];if(!i("pv_power")&&!i("house_power")&&!i("battery_power")&&!i("battery_soc"))return c;let n=p=>i(p)?this.n(p):null,r=p=>i(p)?this.n(p)??0:null,l=this.n("import_today"),o=this.n("export_today"),h=l!=null?{gridIn:l*1e3,gridOut:o!=null?o*1e3:null}:null;return d`<div class="sec flow">${gt({grid:this.n("grid_power"),pv:r("pv_power"),bat:r("battery_power"),soc:n("battery_soc"),ev:null,house:n("house_power")},h,Dt(this.hass),t,e)}</div>`}_sources(t){let e=h=>!!this._e[h];if(!e("pv_power")&&!e("house_power")&&!e("battery_power")&&!e("battery_soc"))return c;let i=this.n("pv_power"),n=this.n("house_power"),r=this.n("battery_power"),l=this.n("battery_soc"),o=[];if(e("pv_power")&&o.push(this._tile("sun",this.t("pv"),i==null?"\u2014":V(i,t),M.pv,(i??0)>10)),e("house_power")&&o.push(this._tile("home",this.t("house"),n==null?"\u2014":V(n,t),M.house,(n??0)>10)),e("battery_power")||e("battery_soc")){let h=r==null||Math.abs(r)<10?"":r<0?this.t("chg"):this.t("dis");o.push(this._tile("battery",l!=null?`${Math.round(l)} %`:this.t("battery"),r==null?"\u2014":V(Math.abs(r),t),M.bat,Math.abs(r??0)>10,h,l))}return d`<div class="tiles">${o}</div>`}_tile(t,e,i,n,r,l="",o=null){return d`<div class="tile ${r?"on":""}" style="--c:${n}">
      <div class="tl">${H(t)}<span>${e}</span></div>
      <div class="tv">${i}</div>
      ${l?d`<div class="ts">${l}</div>`:c}
      ${o!=null?d`<div class="soc"><i style="width:${Math.max(0,Math.min(100,o))}%"></i></div>`:c}
    </div>`}_period(t,e){let i=this.n(`import_${t}`),n=this.n(`export_${t}`),r=this.n(`cost_${t}`);if(!this._e[`import_${t}`]&&!this._e[`export_${t}`])return c;let l=!!this.st(this._e[`export_${t}`])?.attributes.partial,o=this._config.show_cost!==!1&&!!this._e[`cost_${t}`];return d`<div class="per">
      <div class="ph2">${H(t==="today"?"clock":"calendar")}<span>${this.t(t)}</span></div>
      <div class="pcells ${o?"c3":"c2"}">
        <div class="pc"><span><i style="background:${M.grid}"></i>${this.t("in")}</span><b>${i==null?"\u2014":pe(i,e)}<small> kWh</small></b></div>
        <div class="pc" title=${l?this.t("partial"):""}><span><i style="background:${M.exp}"></i>${this.t("out")}${l?"*":""}</span>
          <b>${n==null?"\u2014":pe(n,e)}<small> kWh</small></b></div>
        ${o?d`<div class="pc"><span>${H("receipt")}${this.t("cost")}</span>
          <b>${r==null?"\u2014":Math.round(r).toLocaleString(e)}<small> Ft</small></b></div>`:c}
      </div>
      ${l?d`<div class="note">* ${this.t("out")} ${this.t("partial")}</div>`:c}
    </div>`}_price(t){let e=this.st(this._e.price),i=et(e);if(!e||i==null)return c;let n=e.attributes,r=Number(n.usedWh),l=Number(n.limitWh),o=l>0&&Number.isFinite(r)?r/l*100:null,h=o==null?M.grid:o>100?"#ef4444":o>=90?"#f97316":o>=75?"#eab308":"#10b981";return d`<div class="sec">
      <div class="prow">
        <span class="ph2">${H("tag")}<span>${this.t("price")}</span></span>
        <b>${i.toLocaleString(t,{maximumFractionDigits:1})}<small> Ft/kWh</small></b>
        ${n.tier?d`<span class="tier ${n.tier==="high"?"high":"low"}">${this.t(n.tier==="high"?"high":"low")}</span>`:c}
      </div>
      ${o!=null?d`<div class="band"><i style="width:${Math.min(100,o).toFixed(1)}%;background:${h}"></i></div>
        <div class="bs">${this.t("band")}: ${Math.round(r/1e3).toLocaleString(t)} / ${Math.round(l/1e3).toLocaleString(t)} kWh · ${Math.round(o)} %</div>`:c}
    </div>`}_phases(t){let e=this._ph.map((o,h)=>({i:h,w:et(this.st(o.p)),a:et(this.st(o.a)),v:et(this.st(o.v)),has:!!(o.p||o.a||o.v)})).filter(o=>o.has);if(!e.length)return c;let i=e.some(o=>o.w!=null),n=Math.max(230*16,...e.map(o=>Math.abs(o.w??0))),r=Math.max(16,...e.map(o=>o.a??0)),l=o=>`${o.toLocaleString(t,{maximumFractionDigits:1})} A`;return d`<div class="sec">
      <div class="ph2">${H("activity")}<span>${this.t("phases")}</span></div>
      ${e.map(o=>{let h=o.v!=null?`${Math.round(o.v)} V`:"";if(i){let u=o.w??0;return d`<div class="phr">
            <span class="phn">L${o.i+1}</span>
            <div class="phb"><i style="width:${Math.abs(u)/n*100}%;background:${u<0?M.exp:M.grid}"></i></div>
            <span class="phw">${o.w==null?"\u2014":`${u<0?"\u2191 ":""}${V(Math.abs(u),t)}`}</span>
            <span class="phm">${[o.a!=null?l(o.a):"",h].filter(Boolean).join(" \xB7 ")}</span>
          </div>`}let p=o.a!=null&&o.v!=null?`\u2248 ${V(o.a*o.v,t).replace("W","VA")}`:"";return d`<div class="phr">
          <span class="phn">L${o.i+1}</span>
          <div class="phb na"><i style="width:${(o.a??0)/r*100}%"></i></div>
          <span class="phw">${o.a==null?"\u2014":l(o.a)}</span>
          <span class="phm">${[h,p].filter(Boolean).join(" \xB7 ")}</span>
        </div>`})}
    </div>`}_totals(t){let e=this.n("energy_import"),i=this.n("energy_export");if(e==null&&i==null)return c;let n=r=>r==null?"\u2014":r.toLocaleString(t,{maximumFractionDigits:0});return d`<div class="sec tot">
      <div class="pc"><span><i style="background:${M.grid}"></i>${this.t("total_in")}</span><b>${n(e)}<small> kWh</small></b></div>
      <div class="pc"><span><i style="background:${M.exp}"></i>${this.t("total_out")}</span><b>${n(i)}<small> kWh</small></b></div>
    </div>`}_footer(){if(this._tick,!this._link||this._link.last==null)return c;let t=this._ago(this._link.last);return this._link.ok?this._open?d`<div class="foot">${this.t("updated",{t})}</div>`:c:d`<div class="foot err">${H("wifi-off")} ${this.t("offline",{t})}</div>`}};st.properties={hass:{attribute:!1},_config:{state:!0},_link:{state:!0},_tick:{state:!0},_open:{state:!0}},st.styles=[S(mt),S(ft),G`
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
    .flow { padding-top: 6px; }
    .foot { margin-top: 8px; font-size: .72rem; color: var(--secondary-text-color); text-align: center; }
    .foot.err { color: var(--error-color, #ef4444); }
    @media (max-width: 380px) { .hpow { font-size: 2.1rem; } .pc b { font-size: .98rem; } .tv { font-size: 1rem; } ha-card { padding: 12px 12px 8px; } }
    @media (prefers-reduced-motion: reduce) { .dot.exp { animation: none; } }
  `];var bt=class extends C{constructor(){super(...arguments);this._label=t=>this.t(t.name==="device_id"?"device":t.name)}setConfig(t){this._config=t}t(t){let e=Dt(this.hass);return _t[e][t]??_t.en[t]??t}get _schema(){let t=e=>({name:e,selector:{select:{mode:"dropdown",options:[{value:"show",label:this.t("show")},{value:"details",label:this.t("fold")},{value:"hide",label:this.t("hide")}]}}});return[{name:"device_id",selector:{device:{integration:"dabstracter"}}},{name:"title",selector:{text:{}}},...vt.map(t),{name:"show_cost",selector:{boolean:{}}}]}render(){if(!this.hass||!this._config)return c;let t={...It,show_cost:!0,...this._config};return d`<ha-form .hass=${this.hass} .data=${t} .schema=${this._schema} .computeLabel=${this._label}
      @value-changed=${this._changed}></ha-form>`}_changed(t){let e={...t.detail.value};e.title||delete e.title;for(let i of vt)e[i]===It[i]&&delete e[i];e.show_cost!==!1&&delete e.show_cost,this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:e},bubbles:!0,composed:!0}))}};bt.properties={hass:{attribute:!1},_config:{state:!0}};customElements.get("dabstracter-p1-card")||customElements.define("dabstracter-p1-card",st);customElements.get("dabstracter-p1-card-editor")||customElements.define("dabstracter-p1-card-editor",bt);window.customCards=window.customCards||[];window.customCards.some(a=>a.type==="dabstracter-p1-card")||window.customCards.push({type:"dabstracter-p1-card",name:"DABSTRACTER P1 meter",description:"Grid import / export now, energy flow, today and this month, cost, solar, battery and phases from the DABSTRACTER P1 meter",preview:!0,documentationURL:"https://github.com/dabstracter/dabstracter-evse-ha"});var je="0.4.7",at={status:["sensor","ev_status"],power:["sensor","charging_power"],current:["sensor","charging_current"],session:["sensor","session_energy"],mode:["select","mode"],amps:["number","max_current"],start:["button","start"],stop:["button","stop"],cpwake:["button","cpwake"],band:["sensor","band_used"],band_limit:["sensor","band_limit"],price:["sensor","price"],pv:["sensor","pv_power"],grid:["sensor","grid_power"],house:["sensor","house_power"],battery:["sensor","battery_power"],soc:["sensor","battery_soc"],charging:["binary_sensor","charging"],limit:["binary_sensor","limit_active"],plan:["binary_sensor","plan_active"],today:["sensor","today_energy"],month:["sensor","month_energy"],total:["sensor","total_energy"]},it=[["man","MAN"],["pv","PV"],["pv_eco","PV ECO"],["fast","FAST"]],Fe=[["soc",80],["soc",90],["soc",100],["kwh",10],["kwh",20],["kwh",30]],Be=[10,20,30],We=["06:00","07:00","08:00"],be="dabstracter-flow-view",E={pv:"#facc15",grid:"#3b82f6",house:"#2dd4bf",bat:"#22c55e",ev:"#a78bfa",exp:"#38bdf8"},yt={en:{start:"START",stop:"STOP",mode:"Mode",cur_man:"Manual current",cur_cap:"Max current",band:"Discount band",low:"low price",high:"high price",flow:"Energy flow",sources:"In",loads:"Out",pv:"PV",grid:"Grid",battery:"Battery",house:"House",ev:"Car",export:"Export",charge:"Battery",unavailable:"Charger unavailable",missing:"Pick the DABSTRACTER device in the card editor.",cpwake:"Wake car (CP)",limit:"Charging limit",plan:"Target time",more:"More",over:"over the limit",device:"Charger",title:"Title",show_band:"Show discount band",show_flow:"Show energy flow",show_stats:"Show today / month / total",show_limits:"Show limit and target time",flow_view:"Energy flow view",entities:"Entities (optional overrides)",mode_d0:"Manual: fixed current, no solar control.",mode_d1:"Solar surplus only; stops when there is not enough.",mode_d2:"Solar surplus + minimum current from the grid.",mode_d3:"Fastest: the most the fuse allows.",none:"none",clear:"Clear limit",cancel:"Cancel",set:"Set",how_much:"How much",by_when:"Ready by",eta:"ETA",left:"left",today:"Today",month:"This month",total:"Total",bar:"Bar",diagram:"Diagram",updated:"Updated {t} ago",offline:"No connection to the charger \xB7 last data {t} ago",now:"just now",s:"{n} s",m:"{n} min",h:"{h} h {m} min",limit_set:"Limit set",plan_set:"Target time set",details:"Details",less:"Less",plug_in:"Plug in the car",view:"Layout",compact:"Compact",full:"Full",band_short:"Band",limit_short:"Limit",plan_short:"Ready by",nothing_flows:"No power flow",manual:"manual",cap:"max",min_short:"min",self:"self",pv_long:"Solar",house_tot:"House total",grid_in:"From grid",bat_chg:"Charging",bat_dis:"Discharging",ev_own:"{n} % own"},hu:{start:"START",stop:"STOP",mode:"\xDCzemm\xF3d",cur_man:"K\xE9zi \xE1ram",cur_cap:"Max. \xE1ram",band:"Kedvezm\xE9nyes s\xE1v",low:"kedvezm\xE9nyes \xE1r",high:"magas \xE1r",flow:"Energiafolyam",sources:"Be",loads:"Ki",pv:"PV",grid:"H\xE1l\xF3zat",battery:"Akku",house:"H\xE1z",ev:"Aut\xF3",export:"Bet\xE1pl\xE1l\xE1s",charge:"Akku",unavailable:"A t\xF6lt\u0151 nem el\xE9rhet\u0151",missing:"V\xE1laszd ki a DABSTRACTER eszk\xF6zt a k\xE1rtya-szerkeszt\u0151ben.",cpwake:"Aut\xF3 \xE9breszt\xE9se (CP)",limit:"T\xF6lt\xE9si limit",plan:"C\xE9lid\u0151s t\xF6lt\xE9s",more:"Tov\xE1bbiak",over:"a s\xE1v felett",device:"T\xF6lt\u0151",title:"C\xEDm",show_band:"Kedvezm\xE9nyes s\xE1v mutat\xE1sa",show_flow:"Energiafolyam mutat\xE1sa",show_stats:"Mai / havi / \xF6sszes kWh mutat\xE1sa",show_limits:"Limit \xE9s c\xE9lid\u0151 mutat\xE1sa",flow_view:"Energiafolyam n\xE9zet",entities:"Entit\xE1sok (opcion\xE1lis fel\xFCl\xEDr\xE1s)",mode_d0:"K\xE9zi: fix \xE1ram, napelem-szab\xE1lyoz\xE1s n\xE9lk\xFCl.",mode_d1:"Csak napelem-t\xF6bblet; ha kev\xE9s, le\xE1ll.",mode_d2:"Napelem-t\xF6bblet + minimum \xE1ram a h\xE1l\xF3zatr\xF3l.",mode_d3:"Leggyorsabb: amennyit a biztos\xEDt\xE9k enged.",none:"nincs",clear:"Limit t\xF6rl\xE9se",cancel:"Megszak\xEDt\xE1s",set:"Be\xE1ll\xEDt\xE1s",how_much:"Mennyit",by_when:"Mikorra",eta:"v\xE1rhat\xF3",left:"h\xE1tra",today:"Ma",month:"E h\xF3nap",total:"\xD6sszesen",bar:"S\xE1v",diagram:"Diagram",updated:"Friss\xEDtve {t}",offline:"Nincs kapcsolat a t\xF6lt\u0151vel \xB7 utols\xF3 adat {t}",now:"most",s:"{n} mp-e",m:"{n} perce",h:"{h} \xF3 {m} perce",limit_set:"Limit be\xE1ll\xEDtva",plan_set:"C\xE9lid\u0151 be\xE1ll\xEDtva",details:"R\xE9szletek",less:"Kevesebb",plug_in:"Csatlakoztasd az aut\xF3t",view:"Elrendez\xE9s",compact:"Kompakt",full:"Teljes",band_short:"S\xE1v",limit_short:"Limit",plan_short:"K\xE9sz",nothing_flows:"Nincs energia\xE1raml\xE1s",manual:"k\xE9zi",cap:"max",min_short:"perc",self:"\xF6nell\xE1t\xE1s",pv_long:"Napelem",house_tot:"H\xE1z \xF6sszesen",grid_in:"H\xE1l\xF3zatb\xF3l",bat_chg:"Akku t\xF6lt\xE9s",bat_dis:"Akku kis\xFCt\xE9s",ev_own:"{n} % saj\xE1t"}};function xt(a){return(a?.locale?.language||a?.language||"en").startsWith("hu")?"hu":"en"}function Ve(a,s){let t={},e=Object.values(a.entities||{});for(let i of Object.keys(at)){let n=s.entities?.[i];if(n){t[i]=n;continue}if(!s.device_id)continue;let[r,l]=at[i],o=e.find(h=>h.device_id===s.device_id&&h.platform==="dabstracter"&&h.translation_key===l&&h.entity_id.startsWith(r+"."));o&&(t[i]=o.entity_id)}return t}function me(a){return Object.values(a.entities||{}).find(t=>t.platform==="dabstracter"&&t.device_id&&t.translation_key==="ev_status")?.device_id}var $=a=>{if(!a)return null;let s=Number(a.state);return Number.isFinite(s)&&a.state!==""?s:null};function ge(a){return a>100?"#ef4444":a>=90?"#f97316":a>=75?"#eab308":"#10b981"}function U(a,s){return Math.abs(a)>=1e3?`${(a/1e3).toLocaleString(s,{minimumFractionDigits:1,maximumFractionDigits:1})} kW`:`${Math.round(a)} W`}function fe(a,s,t=1){return`${a.toLocaleString(s,{maximumFractionDigits:t})} kWh`}function Ke(){try{let a=localStorage.getItem(be);return a==="bar"||a==="diagram"?a:null}catch{return null}}function Ge(a){try{localStorage.setItem(be,a)}catch{}}var ve="dabstracter-details-open";function qe(){try{return localStorage.getItem(ve)==="1"}catch{return!1}}function Ye(a){try{localStorage.setItem(ve,a?"1":"0")}catch{}}var nt=class extends C{constructor(){super(...arguments);this._pendingA=null;this._busy="";this._more=!1;this._view="bar";this._planKwh=null;this._planTime=null;this._link=null;this._tick=0;this._open=!1;this._aTimer=0;this._clock=0;this._ents={};this._linkAt=0}static getConfigElement(){return document.createElement("dabstracter-charger-card-editor")}static getStubConfig(t){return{device_id:me(t)}}setConfig(t){if(!t)throw new Error("Invalid configuration");this._config={show_band:!0,show_flow:!0,show_stats:!0,show_limits:!0,...t},this._view=Ke()??t.flow_view??"bar",this._open=qe()}getCardSize(){return this._config?.view==="full"?9:this._open?8:4}getGridOptions(){return{columns:12,min_columns:6,rows:"auto"}}connectedCallback(){super.connectedCallback(),this._clock=window.setInterval(()=>{this._tick++,this._fetchLink()},5e3)}disconnectedCallback(){super.disconnectedCallback(),clearInterval(this._clock)}willUpdate(t){if((t.has("hass")||t.has("_config"))&&this.hass&&this._config){let e=this._config.device_id||this._config.entities?this._config:{...this._config,device_id:me(this.hass)};this._ents=Ve(this.hass,e);let i=this._ents.status;this._deviceId=e.device_id||(i?this.hass.entities?.[i]?.device_id:void 0),this._linkAt||this._fetchLink()}}async _fetchLink(){if(!(!this.hass?.connection||!this._deviceId||Date.now()-this._linkAt<9e3)){this._linkAt=Date.now();try{let t=await this.hass.connection.sendMessagePromise({type:"dabstracter/status",device_id:this._deviceId});this._link={ok:!!t.ok,last:t.last_update?Date.parse(t.last_update):null}}catch{this._link=null}}}t(t,e={}){let i=xt(this.hass),n=yt[i][t]??yt.en[t]??t;for(let[r,l]of Object.entries(e))n=n.replace(`{${r}}`,String(l));return n}s(t){let e=this._ents[t];return e?this.hass?.states[e]:void 0}_ago(t){let e=Math.max(0,Math.round((Date.now()-t)/1e3));return e<3?this.t("now"):e<60?this.t("s",{n:e}):e<3600?this.t("m",{n:Math.floor(e/60)}):this.t("h",{h:Math.floor(e/3600),m:Math.floor(e%3600/60)})}_dur(t){let e=Math.floor(t/3600),i=Math.floor(t%3600/60),n=xt(this.hass)==="hu";return e?`${e} ${n?"\xF3":"h"} ${i} ${this.t("min_short")}`:`${i} ${this.t("min_short")}`}async _call(t,e,i,n,r){if(!this.hass)return!1;this._busy=n;try{return await this.hass.callService(t,e,i),r&&this._toast(r),!0}catch(l){return this._toast(l?.message||String(l)),!1}finally{this._busy=""}}_toast(t){this.dispatchEvent(new CustomEvent("hass-notification",{detail:{message:t},bubbles:!0,composed:!0}))}_press(t){let e=this._ents[t];if(e){if(navigator.vibrate)try{navigator.vibrate(20)}catch{}this._call("button","press",{entity_id:e},t)}}_mode(t){let e=this._ents.mode;e&&this._call("select","select_option",{entity_id:e,option:t},"mode:"+t)}_setA(t){let e=this.s("amps");if(!e)return;let i=Number(e.attributes.min??6),n=Number(e.attributes.max??32);this._pendingA=Math.max(i,Math.min(n,Math.round(t))),clearTimeout(this._aTimer),this._aTimer=window.setTimeout(async()=>{let r=this._pendingA;r!=null&&(await this._call("number","set_value",{entity_id:e.entity_id,value:r},"amps"),this._pendingA=null)},900)}_step(t){let e=this.s("amps");e&&this._setA((this._pendingA??$(e)??Number(e.attributes.min??6))+t)}_setLimit(t,e){this._deviceId&&this._call("dabstracter","set_limit",{device_id:this._deviceId,type:t,value:e},`lim:${t}:${e}`,this.t("limit_set"))}_clearLimit(){this._deviceId&&this._call("dabstracter","set_limit",{device_id:this._deviceId,clear:!0},"lim:clear")}async _setPlan(){if(!this._deviceId||this._planKwh==null||!this._planTime)return;await this._call("dabstracter","set_plan",{device_id:this._deviceId,type:"kwh",value:this._planKwh,time:this._planTime},"plan:set",this.t("plan_set"))&&(this._planKwh=null,this._planTime=null)}_cancelPlan(){this._deviceId&&this._call("dabstracter","set_plan",{device_id:this._deviceId,cancel:!0},"plan:cancel")}_setView(t){this._view=t,Ge(t)}_unit(t){return t==="soc"?" %":t==="km"?" km":" kWh"}render(){if(!this.hass||!this._config)return c;let t=this.s("status");if(!t)return d`<ha-card><div class="msg">${this.t("missing")}</div></ha-card>`;let e=this.hass.locale?.language||"en",i=t.state==="unavailable",n=t.state,r=n==="charging"||n==="charging_vent"?"chg":["cp_pe_short","rcmu_fault","diode_short","over_dlb","fault"].includes(n)?"flt":n==="stopped"?"stp":["connected","connected_b2","init"].includes(n)?"con":"",l=r==="chg",o=i?this.t("unavailable"):this.hass.formatEntityState?.(t)??n,h=this.s("mode"),p=it.findIndex(([w])=>w===h?.state),u=$(this.s("power")),[g,m]=u==null?["\u2014",""]:U(u,e).split(" "),b=[],k=$(this.s("current"));l&&k!=null&&b.push(`${k.toLocaleString(e,{maximumFractionDigits:1})} A`);let v=this.s("session"),_=$(v);if(_!=null&&_>0){b.push(fe(_,e,2));let w=Number(v?.attributes.duration_s);w>0&&b.push(this._dur(w));let z=v?.attributes.cost;z!=null&&Number.isFinite(Number(z))&&b.push(`${Math.round(Number(z)).toLocaleString(e)} Ft`)}let f=[],x=this.s("limit"),A=this.s("plan");return x?.state==="on"&&f.push(`${this.t("limit")}: ${this._limitText(x.attributes,e)}`),A?.state==="on"&&f.push(`${this.t("plan")}: ${this._planText(A.attributes)}`),this._config.view!=="full"?this._compact({loc:e,unavailable:i,cls:r,charging:l,stText:o,modeSt:h,modeIdx:p,pw:u,pv:g,pu:m,sub:b,st:n}):d`<ha-card>
      ${this._config.title?d`<div class="title">${this._config.title}</div>`:c}
      <div class="hero">
        <div class="hst"><span class="hdot ${i?"flt":r}"></span><span>${o}</span>
          ${p>=0?d`<span class="hmode">${it[p][1]}</span>`:c}</div>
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
        ${p>=0?d`<p class="desc">${this.t("mode_d"+p)}</p>`:c}
      </div>`:c}

      ${this._amps(i,p===0)}
      ${this._config.show_limits!==!1?this._limits(i,e):c}
      ${this._config.show_band!==!1?this._band(e):c}
      ${this._config.show_stats!==!1?this._stats(e):c}
      ${this._config.show_flow!==!1?this._flow(e,u):c}
      ${this._footer()}
    </ha-card>`}_limitText(t,e){let i=`${t.value}${this._unit(t.type)}`;return t.remainWh!=null&&(i+=` \xB7 ${fe(t.remainWh/1e3,e)} ${this.t("left")}`),i}_planText(t){let e=`${t.value}${this._unit(t.type)}`;return t.deadlineHm&&(e+=` \xB7 ${t.deadlineHm}`),t.etaHm&&(e+=` \xB7 ${this.t("eta")} ${t.etaHm}`),e}_amps(t,e){let i=this.s("amps");if(!i)return c;let n=Number(i.attributes.min??6),r=Number(i.attributes.max??32),l=this._pendingA??$(i);return d`<div class="sec">
      <div class="h2">${this.t(e?"cur_man":"cur_cap")}</div>
      <div class="amp">
        <button class="step" ?disabled=${t} @click=${()=>this._step(-1)} aria-label="−1 A">−</button>
        <div class="aval ${this._pendingA!=null?"dirty":""}">${l??"\u2014"}<small>A</small></div>
        <button class="step" ?disabled=${t} @click=${()=>this._step(1)} aria-label="+1 A">+</button>
      </div>
      <input class="range" type="range" min=${n} max=${r} step="1" .value=${String(l??n)} ?disabled=${t}
        aria-label=${this.t(e?"cur_man":"cur_cap")} @input=${o=>this._setA(Number(o.target.value))} />
      <div class="arange"><span>${n} A</span><span>${r} A</span></div>
    </div>`}_limits(t,e){let i=this.s("limit"),n=this.s("plan");if(!i&&!n)return c;let r=t||!!this._busy||!this._deviceId,l=i?.state==="on",o=n?.state==="on";return d`
      ${i?d`<details class="sec fold">
        <summary><span>${this.t("limit")}</span><span class="fs ${l?"act":""}">${l?this._limitText(i.attributes,e):this.t("none")}</span></summary>
        <div class="chips">${Fe.map(([h,p])=>{let u=l&&i.attributes.type===h&&Number(i.attributes.value)===p;return d`<button class="chip ${u?"on":""} ${this._busy===`lim:${h}:${p}`?"busy":""}" ?disabled=${r}
            @click=${()=>this._setLimit(h,p)}>${p}${this._unit(h)}</button>`})}</div>
        ${l?d`<button class="btn wide ${this._busy==="lim:clear"?"busy":""}" ?disabled=${r} @click=${this._clearLimit}>${this.t("clear")}</button>`:c}
      </details>`:c}
      ${n?d`<details class="sec fold">
        <summary><span>${this.t("plan")}</span><span class="fs ${o?"act":""}">${o?this._planText(n.attributes):this.t("none")}</span></summary>
        <div class="lbl">${this.t("how_much")}</div>
        <div class="chips">${Be.map(h=>d`<button class="chip ${this._planKwh===h?"on":""}" ?disabled=${r}
          @click=${()=>this._planKwh=h}>${h} kWh</button>`)}</div>
        <div class="lbl">${this.t("by_when")}</div>
        <div class="chips">${We.map(h=>d`<button class="chip ${this._planTime===h?"on":""}" ?disabled=${r}
          @click=${()=>this._planTime=h}>${h}</button>`)}</div>
        <div class="row2">
          <button class="btn prim ${this._busy==="plan:set"?"busy":""}" ?disabled=${r||this._planKwh==null||!this._planTime}
            @click=${this._setPlan}>${this.t("set")}</button>
          ${o?d`<button class="btn ${this._busy==="plan:cancel"?"busy":""}" ?disabled=${r} @click=${this._cancelPlan}>${this.t("cancel")}</button>`:c}
        </div>
      </details>`:c}`}_band(t){let e=this.s("band"),i=$(this.s("band_limit")),n=$(e);if(n==null||!i)return c;let r=n/i*100,l=e?.attributes.tier,o=this.s("price"),h=o&&$(o)!=null?`${$(o).toLocaleString(t,{maximumFractionDigits:2})} ${o.attributes.unit_of_measurement||""}`:"";return d`<div class="sec band">
      <div class="bh"><span><b>${this.t("band")}</b></span>
        ${l?d`<span class="bp ${l==="high"?"high":"low"}">${this.t(l==="high"?"high":"low")}${h?" \xB7 "+h:""}</span>`:c}</div>
      <div class="bm"><i style="width:${Math.min(100,r).toFixed(1)}%;background:${ge(r)}"></i></div>
      <div class="bs">${n.toLocaleString(t,{maximumFractionDigits:0})} / ${i.toLocaleString(t,{maximumFractionDigits:0})} kWh · ${r.toLocaleString(t,{maximumFractionDigits:0})} %${r>100?" \xB7 "+this.t("over"):""}</div>
    </div>`}_stats(t){let e=["today","month","total"].map(i=>[i,$(this.s(i))]).filter(([,i])=>i!=null);return e.length?d`<div class="sec stats">${e.map(([i,n])=>d`<div class="st">
      <span>${this.t(i)}</span><b>${n.toLocaleString(t,{maximumFractionDigits:i==="total"?0:1})}<small> kWh</small></b></div>`)}</div>`:c}_flow(t,e){let i=$(this.s("pv")),n=$(this.s("grid")),r=$(this.s("house")),l=$(this.s("battery"));if(i==null&&n==null)return c;let o=$(this.s("soc")),h=o!=null?` ${Math.round(o)}%`:"",p=[],u=[];i&&i>0&&p.push({w:i,c:E.pv,label:this.t("pv")}),n&&n>0&&p.push({w:n,c:E.grid,label:this.t("grid")}),l&&l>0&&p.push({w:l,c:E.bat,label:this.t("battery")+h}),e&&e>0&&u.push({w:e,c:E.ev,label:this.t("ev")}),r&&r>0&&u.push({w:r,c:E.house,label:this.t("house")}),l&&l<0&&u.push({w:-l,c:E.bat,label:this.t("charge")+h}),n&&n<0&&u.push({w:-n,c:E.grid,label:this.t("export")});let g=p.reduce((f,x)=>f+x.w,0),m=u.reduce((f,x)=>f+x.w,0),b=Math.max(g,m,1),k=(f,x)=>d`<div class="flbr ${x}">${f.map(A=>{let w=`width:${A.w/b*100}%;color:${A.c}`;if(A.w/b<.28)return d`<div class="bk" style=${w}></div>`;let z=d`<span>${A.label} ${U(A.w,t)}</span>`;return d`<div class="bk" style=${w}>${x==="top"?d`${z}<i></i>`:d`<i></i>${z}`}</div>`})}</div>`,v=f=>d`<div class="flbar">${f.map(x=>{let A=x.w/b;return d`<i style="width:${A*100}%;background:${x.c}">${A>=.12&&A<.28?d`<span>${U(x.w,t)}</span>`:c}</i>`})}</div>`,_=(f,x,A)=>d`<div class="lg"><div class="lgh"><b>${f}</b><b>${U(A,t)}</b></div>
      ${x.map(w=>d`<div class="lgi"><span><i style="background:${w.c}"></i>${w.label}</span><b>${U(w.w,t)}</b></div>`)}</div>`;return d`<div class="sec">
      <div class="flh"><div class="h2">${this.t("flow")}</div>
        <div class="flseg">${["bar","diagram"].map(f=>d`<button class="${this._view===f?"on":""}" @click=${()=>this._setView(f)}>${this.t(f)}</button>`)}</div></div>
      ${this._view==="diagram"?this._diagram(t,{pv:i,grid:n,house:r,bat:l,ev:e,soc:o}):d`${k(p,"top")}${v(p)}<div class="gap"></div>${v(u)}${k(u,"bot")}`}
      <div class="lgs">${_(this.t("sources"),p,g)}${_(this.t("loads"),u,m)}</div>
    </div>`}_diagram(t,e){let i=$(this.s("today"));return gt({grid:e.grid,pv:e.pv,bat:e.bat,soc:e.soc,ev:e.ev??0,house:e.house},i!=null?{ev:i*1e3}:null,xt(this.hass),t,!!(this._link&&!this._link.ok))}_compact(t){let{loc:e,unavailable:i,cls:n,charging:r,stText:l,modeSt:o,modeIdx:h,pv:p,pu:u}=t,g=t.sub.length?t.sub:t.st==="ready"&&!i?[this.t("plug_in")]:[],m=r?"stop":"start",b=this.s("amps"),k=this._pendingA??$(b),v=this._link&&!this._link.ok;return d`<ha-card class="cmp ${n}">
      ${this._config.title?d`<div class="title">${this._config.title}</div>`:c}
      <div class="ch">
        <div class="cs">
          <span class="hdot ${i?"flt":n}"></span><span class="cst">${l}</span>
          ${h>=0?d`<span class="hmode">${it[h][1]}</span>`:c}
        </div>
        <div class="cpw ${g.length?"two":""}">${p}<small>${u}</small></div>
        ${g.length?d`<div class="csub">${g.map(_=>d`<span>${_}</span>`)}</div>`:c}
      </div>
      ${this._rail(e,t.pw,r)}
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
        ${this._config.show_limits!==!1?this._limits(i,e):c}
        ${this._config.show_band!==!1?this._band(e):c}
        ${this._config.show_stats!==!1?this._stats(e):c}
        ${this._config.show_flow!==!1?this._flow(e,t.pw):c}
        ${this._ents.cpwake?d`<div class="sec"><button class="btn wide" ?disabled=${i||!!this._busy}
          @click=${()=>this._press("cpwake")}>${this.t("cpwake")}</button></div>`:c}
        ${this._footer()}
      </div>`:v?this._footer():c}
    </ha-card>`}_rail(t,e,i){let n=$(this.s("pv")),r=$(this.s("grid")),l=$(this.s("battery")),o=[];n&&n>0&&o.push({w:n,c:E.pv,label:this.t("pv")}),r&&r>0&&o.push({w:r,c:E.grid,label:this.t("grid")}),l&&l>0&&o.push({w:l,c:E.bat,label:this.t("battery")});let h=n!=null||r!=null,p=o.reduce((f,x)=>f+x.w,0),u=[...o].sort((f,x)=>x.w-f.w)[0],g=r!=null&&r<-20?-r:0,m=[],b=$(this.s("band")),k=$(this.s("band_limit"));if(this._config.show_band!==!1&&b!=null&&k){let f=b/k*100;m.push(d`<span class="pill" style="--pc:${ge(f)}">${this.t("band_short")} ${Math.round(f)} %</span>`)}let v=this.s("limit"),_=this.s("plan");return v?.state==="on"&&m.push(d`<span class="pill" style="--pc:${E.ev}">${this.t("limit_short")} ${v.attributes.value}${this._unit(v.attributes.type)}</span>`),_?.state==="on"&&_.attributes.deadlineHm&&m.push(d`<span class="pill" style="--pc:${E.ev}">${this.t("plan_short")} ${_.attributes.deadlineHm}</span>`),!h&&!m.length?c:d`<div class="rail">
      ${h?d`<div class="rbar ${i&&(e??0)>0?"live":""}">${o.map(f=>d`<i style="flex:${f.w/Math.max(p,1)};background:${f.c}"></i>`)}</div>`:c}
      <div class="rtx">
        <span class="rsrc">${h?u?d`${o.map(f=>d`<span><i style="background:${f.c}"></i>${f.label} ${U(f.w,t)}</span>`)}`:this.t("nothing_flows"):""}${g?d`<span><i style="background:${E.exp}"></i>${this.t("export")} ${U(g,t)}</span>`:c}</span>
        ${m.length?d`<span class="pills">${m}</span>`:c}
      </div>
    </div>`}_slider(t,e){let i=this.s("amps");if(!i)return c;let n=Number(i.attributes.min??6),r=Number(i.attributes.max??32),l=this._pendingA??$(i);return d`<div class="sec">
      <div class="h2">${this.t(e?"cur_man":"cur_cap")}</div>
      <input class="range" type="range" min=${n} max=${r} step="1" .value=${String(l??n)} ?disabled=${t}
        aria-label=${this.t(e?"cur_man":"cur_cap")} @input=${o=>this._setA(Number(o.target.value))} />
      <div class="arange"><span>${n} A</span><span>${r} A</span></div>
    </div>`}_footer(){if(this._tick,!this._link||this._link.last==null)return c;let t=this._ago(this._link.last);return this._link.ok?d`<div class="foot">${this.t("updated",{t})}</div>`:d`<div class="foot err">${this.t("offline",{t})}</div>`}};nt.properties={hass:{attribute:!1},_config:{state:!0},_pendingA:{state:!0},_busy:{state:!0},_more:{state:!0},_view:{state:!0},_planKwh:{state:!0},_planTime:{state:!0},_link:{state:!0},_tick:{state:!0},_open:{state:!0}},nt.styles=[S(mt),S(ft),G`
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
  `];var $t=class extends C{constructor(){super(...arguments);this._label=t=>["device_id","title","view","show_band","show_flow","show_stats","show_limits","flow_view"].includes(t.name)?this.t(t.name==="device_id"?"device":t.name):`${t.name} (${at[t.name]?.join(".")??""})`}setConfig(t){this._config=t}t(t){let e=xt(this.hass);return yt[e][t]??yt.en[t]??t}get _schema(){return[{name:"device_id",selector:{device:{integration:"dabstracter"}}},{name:"title",selector:{text:{}}},{name:"view",selector:{select:{mode:"list",options:[{value:"compact",label:this.t("compact")},{value:"full",label:this.t("full")}]}}},{type:"grid",name:"",schema:[{name:"show_limits",selector:{boolean:{}}},{name:"show_band",selector:{boolean:{}}},{name:"show_stats",selector:{boolean:{}}},{name:"show_flow",selector:{boolean:{}}}]},{name:"flow_view",selector:{select:{mode:"dropdown",options:[{value:"bar",label:this.t("bar")},{value:"diagram",label:this.t("diagram")}]}}},{type:"expandable",name:"entities",title:this.t("entities"),schema:Object.keys(at).map(t=>({name:t,selector:{entity:{domain:at[t][0]}}}))}]}render(){if(!this.hass||!this._config)return c;let t={view:"compact",show_band:!0,show_flow:!0,show_stats:!0,show_limits:!0,flow_view:"bar",...this._config};return d`<ha-form .hass=${this.hass} .data=${t} .schema=${this._schema} .computeLabel=${this._label}
      @value-changed=${this._changed}></ha-form>`}_changed(t){let e={...t.detail.value};if(e.entities){let i=Object.fromEntries(Object.entries(e.entities).filter(([,n])=>!!n));Object.keys(i).length?e.entities=i:delete e.entities}e.title||delete e.title,this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:e},bubbles:!0,composed:!0}))}};$t.properties={hass:{attribute:!1},_config:{state:!0}};customElements.get("dabstracter-charger-card")||customElements.define("dabstracter-charger-card",nt);customElements.get("dabstracter-charger-card-editor")||customElements.define("dabstracter-charger-card-editor",$t);window.customCards=window.customCards||[];window.customCards.some(a=>a.type==="dabstracter-charger-card")||window.customCards.push({type:"dabstracter-charger-card",name:"DABSTRACTER charger",description:"START / STOP, mode, current, limit, target time, discount band and energy flow for the DABSTRACTER EVSE",preview:!0,documentationURL:"https://github.com/dabstracter/dabstracter-evse-ha"});console.info(`%c DABSTRACTER-CHARGER-CARD %c ${je} `,"background:#10b981;color:#04150f;font-weight:700","");export{Ve as resolveEntities};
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
