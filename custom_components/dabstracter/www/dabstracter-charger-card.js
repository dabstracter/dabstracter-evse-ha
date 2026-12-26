var dt=globalThis,ht=dt.ShadowRoot&&(dt.ShadyCSS===void 0||dt.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,Rt=Symbol(),Zt=new WeakMap,V=class{constructor(s,t,e){if(this._$cssResult$=!0,e!==Rt)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=s,this.t=t}get styleSheet(){let s=this.o,t=this.t;if(ht&&s===void 0){let e=t!==void 0&&t.length===1;e&&(s=Zt.get(t)),s===void 0&&((this.o=s=new CSSStyleSheet).replaceSync(this.cssText),e&&Zt.set(t,s))}return s}toString(){return this.cssText}},k=n=>new V(typeof n=="string"?n:n+"",void 0,Rt),K=(n,...s)=>{let t=n.length===1?n[0]:s.reduce((e,i,r)=>e+(a=>{if(a._$cssResult$===!0)return a.cssText;if(typeof a=="number")return a;throw Error("Value passed to 'css' function must be a 'css' function result: "+a+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+n[r+1],n[0]);return new V(t,n,Rt)},te=(n,s)=>{if(ht)n.adoptedStyleSheets=s.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(let t of s){let e=document.createElement("style"),i=dt.litNonce;i!==void 0&&e.setAttribute("nonce",i),e.textContent=t.cssText,n.appendChild(e)}},Lt=ht?n=>n:n=>n instanceof CSSStyleSheet?(s=>{let t="";for(let e of s.cssRules)t+=e.cssText;return k(t)})(n):n;var{is:Oe,defineProperty:Fe,getOwnPropertyDescriptor:Ie,getOwnPropertyNames:De,getOwnPropertySymbols:Be,getPrototypeOf:We}=Object,pt=globalThis,ee=pt.trustedTypes,je=ee?ee.emptyScript:"",Ue=pt.reactiveElementPolyfillSupport,G=(n,s)=>n,Ht={toAttribute(n,s){switch(s){case Boolean:n=n?je:null;break;case Object:case Array:n=n==null?n:JSON.stringify(n)}return n},fromAttribute(n,s){let t=n;switch(s){case Boolean:t=n!==null;break;case Number:t=n===null?null:Number(n);break;case Object:case Array:try{t=JSON.parse(n)}catch{t=null}}return t}},ie=(n,s)=>!Oe(n,s),se={attribute:!0,type:String,converter:Ht,reflect:!1,useDefault:!1,hasChanged:ie};Symbol.metadata??=Symbol("metadata"),pt.litPropertyMetadata??=new WeakMap;var C=class extends HTMLElement{static addInitializer(s){this._$Ei(),(this.l??=[]).push(s)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(s,t=se){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(s)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(s,t),!t.noAccessor){let e=Symbol(),i=this.getPropertyDescriptor(s,e,t);i!==void 0&&Fe(this.prototype,s,i)}}static getPropertyDescriptor(s,t,e){let{get:i,set:r}=Ie(this.prototype,s)??{get(){return this[t]},set(a){this[t]=a}};return{get:i,set(a){let l=i?.call(this);r?.call(this,a),this.requestUpdate(s,l,e)},configurable:!0,enumerable:!0}}static getPropertyOptions(s){return this.elementProperties.get(s)??se}static _$Ei(){if(this.hasOwnProperty(G("elementProperties")))return;let s=We(this);s.finalize(),s.l!==void 0&&(this.l=[...s.l]),this.elementProperties=new Map(s.elementProperties)}static finalize(){if(this.hasOwnProperty(G("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(G("properties"))){let t=this.properties,e=[...De(t),...Be(t)];for(let i of e)this.createProperty(i,t[i])}let s=this[Symbol.metadata];if(s!==null){let t=litPropertyMetadata.get(s);if(t!==void 0)for(let[e,i]of t)this.elementProperties.set(e,i)}this._$Eh=new Map;for(let[t,e]of this.elementProperties){let i=this._$Eu(t,e);i!==void 0&&this._$Eh.set(i,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(s){let t=[];if(Array.isArray(s)){let e=new Set(s.flat(1/0).reverse());for(let i of e)t.unshift(Lt(i))}else s!==void 0&&t.push(Lt(s));return t}static _$Eu(s,t){let e=t.attribute;return e===!1?void 0:typeof e=="string"?e:typeof s=="string"?s.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(s=>this.enableUpdating=s),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(s=>s(this))}addController(s){(this._$EO??=new Set).add(s),this.renderRoot!==void 0&&this.isConnected&&s.hostConnected?.()}removeController(s){this._$EO?.delete(s)}_$E_(){let s=new Map,t=this.constructor.elementProperties;for(let e of t.keys())this.hasOwnProperty(e)&&(s.set(e,this[e]),delete this[e]);s.size>0&&(this._$Ep=s)}createRenderRoot(){let s=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return te(s,this.constructor.elementStyles),s}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(s=>s.hostConnected?.())}enableUpdating(s){}disconnectedCallback(){this._$EO?.forEach(s=>s.hostDisconnected?.())}attributeChangedCallback(s,t,e){this._$AK(s,e)}_$ET(s,t){let e=this.constructor.elementProperties.get(s),i=this.constructor._$Eu(s,e);if(i!==void 0&&e.reflect===!0){let r=(e.converter?.toAttribute!==void 0?e.converter:Ht).toAttribute(t,e.type);this._$Em=s,r==null?this.removeAttribute(i):this.setAttribute(i,r),this._$Em=null}}_$AK(s,t){let e=this.constructor,i=e._$Eh.get(s);if(i!==void 0&&this._$Em!==i){let r=e.getPropertyOptions(i),a=typeof r.converter=="function"?{fromAttribute:r.converter}:r.converter?.fromAttribute!==void 0?r.converter:Ht;this._$Em=i;let l=a.fromAttribute(t,r.type);this[i]=l??this._$Ej?.get(i)??l,this._$Em=null}}requestUpdate(s,t,e,i=!1,r){if(s!==void 0){let a=this.constructor;if(i===!1&&(r=this[s]),e??=a.getPropertyOptions(s),!((e.hasChanged??ie)(r,t)||e.useDefault&&e.reflect&&r===this._$Ej?.get(s)&&!this.hasAttribute(a._$Eu(s,e))))return;this.C(s,t,e)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(s,t,{useDefault:e,reflect:i,wrapped:r},a){e&&!(this._$Ej??=new Map).has(s)&&(this._$Ej.set(s,a??t??this[s]),r!==!0||a!==void 0)||(this._$AL.has(s)||(this.hasUpdated||e||(t=void 0),this._$AL.set(s,t)),i===!0&&this._$Em!==s&&(this._$Eq??=new Set).add(s))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}let s=this.scheduleUpdate();return s!=null&&await s,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[i,r]of this._$Ep)this[i]=r;this._$Ep=void 0}let e=this.constructor.elementProperties;if(e.size>0)for(let[i,r]of e){let{wrapped:a}=r,l=this[i];a!==!0||this._$AL.has(i)||l===void 0||this.C(i,void 0,r,l)}}let s=!1,t=this._$AL;try{s=this.shouldUpdate(t),s?(this.willUpdate(t),this._$EO?.forEach(e=>e.hostUpdate?.()),this.update(t)):this._$EM()}catch(e){throw s=!1,this._$EM(),e}s&&this._$AE(t)}willUpdate(s){}_$AE(s){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(s)),this.updated(s)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(s){return!0}update(s){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(s){}firstUpdated(s){}};C.elementStyles=[],C.shadowRootOptions={mode:"open"},C[G("elementProperties")]=new Map,C[G("finalized")]=new Map,Ue?.({ReactiveElement:C}),(pt.reactiveElementVersions??=[]).push("2.1.2");var Bt=globalThis,ne=n=>n,ut=Bt.trustedTypes,re=ut?ut.createPolicy("lit-html",{createHTML:n=>n}):void 0,he="$lit$",T=`lit$${Math.random().toFixed(9).slice(2)}$`,pe="?"+T,Ve=`<${pe}>`,P=document,Y=()=>P.createComment(""),Q=n=>n===null||typeof n!="object"&&typeof n!="function",Wt=Array.isArray,Ke=n=>Wt(n)||typeof n?.[Symbol.iterator]=="function",Nt=`[ 	
\f\r]`,q=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,ae=/-->/g,oe=/>/g,H=RegExp(`>|${Nt}(?:([^\\s"'>=/]+)(${Nt}*=${Nt}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),le=/'/g,ce=/"/g,ue=/^(?:script|style|textarea|title)$/i,jt=n=>(s,...t)=>({_$litType$:n,strings:s,values:t}),d=jt(1),j=jt(2),bs=jt(3),z=Symbol.for("lit-noChange"),c=Symbol.for("lit-nothing"),de=new WeakMap,N=P.createTreeWalker(P,129);function me(n,s){if(!Wt(n)||!n.hasOwnProperty("raw"))throw Error("invalid template strings array");return re!==void 0?re.createHTML(s):s}var Ge=(n,s)=>{let t=n.length-1,e=[],i,r=s===2?"<svg>":s===3?"<math>":"",a=q;for(let l=0;l<t;l++){let o=n[l],h,u,m=-1,g=0;for(;g<o.length&&(a.lastIndex=g,u=a.exec(o),u!==null);)g=a.lastIndex,a===q?u[1]==="!--"?a=ae:u[1]!==void 0?a=oe:u[2]!==void 0?(ue.test(u[2])&&(i=RegExp("</"+u[2],"g")),a=H):u[3]!==void 0&&(a=H):a===H?u[0]===">"?(a=i??q,m=-1):u[1]===void 0?m=-2:(m=a.lastIndex-u[2].length,h=u[1],a=u[3]===void 0?H:u[3]==='"'?ce:le):a===ce||a===le?a=H:a===ae||a===oe?a=q:(a=H,i=void 0);let p=a===H&&n[l+1].startsWith("/>")?" ":"";r+=a===q?o+Ve:m>=0?(e.push(h),o.slice(0,m)+he+o.slice(m)+T+p):o+T+(m===-2?l:p)}return[me(n,r+(n[t]||"<?>")+(s===2?"</svg>":s===3?"</math>":"")),e]},J=class n{constructor({strings:s,_$litType$:t},e){let i;this.parts=[];let r=0,a=0,l=s.length-1,o=this.parts,[h,u]=Ge(s,t);if(this.el=n.createElement(h,e),N.currentNode=this.el.content,t===2||t===3){let m=this.el.content.firstChild;m.replaceWith(...m.childNodes)}for(;(i=N.nextNode())!==null&&o.length<l;){if(i.nodeType===1){if(i.hasAttributes())for(let m of i.getAttributeNames())if(m.endsWith(he)){let g=u[a++],p=i.getAttribute(m).split(T),f=/([.?@])?(.*)/.exec(g);o.push({type:1,index:r,name:f[2],strings:p,ctor:f[1]==="."?Ot:f[1]==="?"?Ft:f[1]==="@"?It:W}),i.removeAttribute(m)}else m.startsWith(T)&&(o.push({type:6,index:r}),i.removeAttribute(m));if(ue.test(i.tagName)){let m=i.textContent.split(T),g=m.length-1;if(g>0){i.textContent=ut?ut.emptyScript:"";for(let p=0;p<g;p++)i.append(m[p],Y()),N.nextNode(),o.push({type:2,index:++r});i.append(m[g],Y())}}}else if(i.nodeType===8)if(i.data===pe)o.push({type:2,index:r});else{let m=-1;for(;(m=i.data.indexOf(T,m+1))!==-1;)o.push({type:7,index:r}),m+=T.length-1}r++}}static createElement(s,t){let e=P.createElement("template");return e.innerHTML=s,e}};function B(n,s,t=n,e){if(s===z)return s;let i=e!==void 0?t._$Co?.[e]:t._$Cl,r=Q(s)?void 0:s._$litDirective$;return i?.constructor!==r&&(i?._$AO?.(!1),r===void 0?i=void 0:(i=new r(n),i._$AT(n,t,e)),e!==void 0?(t._$Co??=[])[e]=i:t._$Cl=i),i!==void 0&&(s=B(n,i._$AS(n,s.values),i,e)),s}var Pt=class{constructor(s,t){this._$AV=[],this._$AN=void 0,this._$AD=s,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(s){let{el:{content:t},parts:e}=this._$AD,i=(s?.creationScope??P).importNode(t,!0);N.currentNode=i;let r=N.nextNode(),a=0,l=0,o=e[0];for(;o!==void 0;){if(a===o.index){let h;o.type===2?h=new X(r,r.nextSibling,this,s):o.type===1?h=new o.ctor(r,o.name,o.strings,this,s):o.type===6&&(h=new Dt(r,this,s)),this._$AV.push(h),o=e[++l]}a!==o?.index&&(r=N.nextNode(),a++)}return N.currentNode=P,i}p(s){let t=0;for(let e of this._$AV)e!==void 0&&(e.strings!==void 0?(e._$AI(s,e,t),t+=e.strings.length-2):e._$AI(s[t])),t++}},X=class n{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(s,t,e,i){this.type=2,this._$AH=c,this._$AN=void 0,this._$AA=s,this._$AB=t,this._$AM=e,this.options=i,this._$Cv=i?.isConnected??!0}get parentNode(){let s=this._$AA.parentNode,t=this._$AM;return t!==void 0&&s?.nodeType===11&&(s=t.parentNode),s}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(s,t=this){s=B(this,s,t),Q(s)?s===c||s==null||s===""?(this._$AH!==c&&this._$AR(),this._$AH=c):s!==this._$AH&&s!==z&&this._(s):s._$litType$!==void 0?this.$(s):s.nodeType!==void 0?this.T(s):Ke(s)?this.k(s):this._(s)}O(s){return this._$AA.parentNode.insertBefore(s,this._$AB)}T(s){this._$AH!==s&&(this._$AR(),this._$AH=this.O(s))}_(s){this._$AH!==c&&Q(this._$AH)?this._$AA.nextSibling.data=s:this.T(P.createTextNode(s)),this._$AH=s}$(s){let{values:t,_$litType$:e}=s,i=typeof e=="number"?this._$AC(s):(e.el===void 0&&(e.el=J.createElement(me(e.h,e.h[0]),this.options)),e);if(this._$AH?._$AD===i)this._$AH.p(t);else{let r=new Pt(i,this),a=r.u(this.options);r.p(t),this.T(a),this._$AH=r}}_$AC(s){let t=de.get(s.strings);return t===void 0&&de.set(s.strings,t=new J(s)),t}k(s){Wt(this._$AH)||(this._$AH=[],this._$AR());let t=this._$AH,e,i=0;for(let r of s)i===t.length?t.push(e=new n(this.O(Y()),this.O(Y()),this,this.options)):e=t[i],e._$AI(r),i++;i<t.length&&(this._$AR(e&&e._$AB.nextSibling,i),t.length=i)}_$AR(s=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);s!==this._$AB;){let e=ne(s).nextSibling;ne(s).remove(),s=e}}setConnected(s){this._$AM===void 0&&(this._$Cv=s,this._$AP?.(s))}},W=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(s,t,e,i,r){this.type=1,this._$AH=c,this._$AN=void 0,this.element=s,this.name=t,this._$AM=i,this.options=r,e.length>2||e[0]!==""||e[1]!==""?(this._$AH=Array(e.length-1).fill(new String),this.strings=e):this._$AH=c}_$AI(s,t=this,e,i){let r=this.strings,a=!1;if(r===void 0)s=B(this,s,t,0),a=!Q(s)||s!==this._$AH&&s!==z,a&&(this._$AH=s);else{let l=s,o,h;for(s=r[0],o=0;o<r.length-1;o++)h=B(this,l[e+o],t,o),h===z&&(h=this._$AH[o]),a||=!Q(h)||h!==this._$AH[o],h===c?s=c:s!==c&&(s+=(h??"")+r[o+1]),this._$AH[o]=h}a&&!i&&this.j(s)}j(s){s===c?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,s??"")}},Ot=class extends W{constructor(){super(...arguments),this.type=3}j(s){this.element[this.name]=s===c?void 0:s}},Ft=class extends W{constructor(){super(...arguments),this.type=4}j(s){this.element.toggleAttribute(this.name,!!s&&s!==c)}},It=class extends W{constructor(s,t,e,i,r){super(s,t,e,i,r),this.type=5}_$AI(s,t=this){if((s=B(this,s,t,0)??c)===z)return;let e=this._$AH,i=s===c&&e!==c||s.capture!==e.capture||s.once!==e.once||s.passive!==e.passive,r=s!==c&&(e===c||i);i&&this.element.removeEventListener(this.name,this,e),r&&this.element.addEventListener(this.name,this,s),this._$AH=s}handleEvent(s){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,s):this._$AH.handleEvent(s)}},Dt=class{constructor(s,t,e){this.element=s,this.type=6,this._$AN=void 0,this._$AM=t,this.options=e}get _$AU(){return this._$AM._$AU}_$AI(s){B(this,s)}};var qe=Bt.litHtmlPolyfillSupport;qe?.(J,X),(Bt.litHtmlVersions??=[]).push("3.3.3");var ge=(n,s,t)=>{let e=t?.renderBefore??s,i=e._$litPart$;if(i===void 0){let r=t?.renderBefore??null;e._$litPart$=i=new X(s.insertBefore(Y(),r),r,void 0,t??{})}return i._$AI(n),i};var Ut=globalThis,S=class extends C{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let s=super.createRenderRoot();return this.renderOptions.renderBefore??=s.firstChild,s}update(s){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(s),this._$Do=ge(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return z}};S._$litElement$=!0,S.finalized=!0,Ut.litElementHydrateSupport?.({LitElement:S});var Ye=Ut.litElementPolyfillSupport;Ye?.({LitElement:S});(Ut.litElementVersions??=[]).push("4.2.2");var fe={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},gt=n=>(...s)=>({_$litDirective$:n,values:s}),mt=class{constructor(s){}get _$AU(){return this._$AM._$AU}_$AT(s,t,e){this._$Ct=s,this._$AM=t,this._$Ci=e}_$AS(s,t){return this.update(s,t)}update(s,t){return this.render(...t)}};var O=class extends mt{constructor(s){if(super(s),this.it=c,s.type!==fe.CHILD)throw Error(this.constructor.directiveName+"() can only be used in child bindings")}render(s){if(s===c||s==null)return this._t=void 0,this.it=s;if(s===z)return s;if(typeof s!="string")throw Error(this.constructor.directiveName+"() called with a non-string value");if(s===this.it)return this._t;this.it=s;let t=[s];return t.raw=t,this._t={_$litType$:this.constructor.resultType,strings:t,values:[]}}};O.directiveName="unsafeHTML",O.resultType=1;var Ls=gt(O);var Z=class extends O{};Z.directiveName="unsafeSVG",Z.resultType=2;var be=gt(Z);var Qe={sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2.500v2M12 19.500v2M2.500 12h2M19.500 12h2M5.300 5.300l1.400 1.400M17.300 17.300l1.400 1.400M5.300 18.700l1.400-1.400M17.300 6.700l1.400-1.400"/>',home:'<path d="M4 11l8-7 8 7"/><path d="M6 9.500V20h12V9.500M10 20v-6h4v6"/>',battery:'<rect x="3" y="7.5" width="16" height="9" rx="2"/><path d="M21 10.5v3M6.5 10.5v3M9.5 10.5v3"/>',"grid-power":'<path d="M8 21l4-18 4 18M6.5 8h11M5.5 13h13M9 21h6"/>',bolt:'<path d="M13 2.5L5.5 13H11l-1 8.5L17.500 11H12l1-8.500z"/>',chevron:'<path d="M9 5.5l6.5 6.5L9 18.5"/>',calendar:'<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M8 3v4M16 3v4"/>',receipt:'<path d="M6 3h12v18l-3-2-3 2-3-2-3 2V3z"/><path d="M9 8h6M9 12h6"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',tag:'<path d="M3.5 12.5V4h8.5l8.5 8.5-8.5 8.5-8.5-8.5z"/><circle cx="8" cy="8.5" r="1.2"/>',activity:'<path d="M3 12h4l2.5-6 5 12 2.5-6h4"/>',gauge:'<path d="M4.5 17a8 8 0 1 1 15 0"/><path d="M12 13l3.5-4"/><circle cx="12" cy="13.5" r="1"/>',alert:'<path d="M12 4l9 15.5H3L12 4z"/><path d="M12 10v4"/><path d="M12 17v.01" stroke-width="2.5"/>',"wifi-off":'<path d="M3.5 9.5a12 12 0 0 1 4.5-2.8M13 6.2a12 12 0 0 1 7.5 3.3M6.5 12.5a7.5 7.5 0 0 1 3-1.8M9.5 15.5a3 3 0 0 1 5 0M4 4l16 16"/>',car:'<path d="M4 16.500v-3.500l2-5h12l2 5v3.500M4 16.500h16M5.500 16.500v2.500M18.500 16.500v2.500M4.500 13h15"/>',charger:'<rect x="5" y="3" width="9" height="18" rx="2"/><path d="M8 7.5h3M9.5 11l-1.5 3h3l-1.5 3"/><path d="M14 9h2.5a2 2 0 0 1 2 2v5.5a1.5 1.5 0 0 0 3 0V8l-2-2.5"/>',plug:'<path d="M9 2.5v4.5M15 2.5v4.5M6 7h12v4a6 6 0 0 1-12 0V7zM12 17v4.5"/>',play:'<path d="M8 5.5v13l10-6.5-10-6.5z"/>',stop:'<rect x="6.5" y="6.5" width="11" height="11" rx="1.5"/>',flow:'<circle cx="5.5" cy="12" r="2.5"/><circle cx="18.5" cy="6" r="2.5"/><circle cx="18.5" cy="18" r="2.5"/><path d="M8 12h4l4-5M12 12l4 5"/>',chart:'<path d="M4 4v16h16"/><path d="M7 15l4-4 3 3 5-7"/>'};function E(n,s=""){return d`<svg class="ico ${s}" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${be(Qe[n])}</svg>`}var ft=`
  .ico { width: 1.2em; height: 1.2em; vertical-align: -0.22em; fill: none; stroke: currentColor; stroke-width: 1.5; stroke-linecap: round; stroke-linejoin: round; flex: 0 0 auto; }
  .ico.lg { width: 1.6em; height: 1.6em; }
`;var ve={en:{pv:"Solar",grid:"Grid",bat:"Battery",ev:"Car",house:"House",imp:"Importing",exp:"Exporting",chg:"charging",dis:"discharging",own:"{n} % own",today:"today",gday:"{a} in \xB7 {b} out",self:"Self-sufficiency now: {n}%"},hu:{pv:"Napelem",grid:"H\xE1l\xF3zat",bat:"Akkumul\xE1tor",ev:"Aut\xF3",house:"H\xE1z",imp:"V\xE9telez\xE9s",exp:"Bet\xE1pl\xE1l\xE1s",chg:"t\xF6lt\u0151dik",dis:"mer\xFCl",own:"{n} % saj\xE1t",today:"ma",gday:"{a} be \xB7 {b} ki",self:"\xD6nell\xE1t\xE1s most: {n}%"}};function Je(n,s,t){let e=Number(n)||0,i=Math.max(0,Number(s)||0),r=Number(t)||0,a=Math.max(0,-r),l=Math.max(0,r),o=Math.max(0,e+i+r),h=Math.min(i,o),u=Math.min(i-h,a),m=Math.max(0,i-h-u),g=Math.min(l,o-h),p=Math.max(0,l-g),f=Math.max(0,o-h-g),w=Math.max(0,a-u);return{pvHouse:h,pvBat:u,pvGrid:m,batHouse:g,batGrid:p,gridHouse:f,gridBat:w}}function bt(n,s,t,e,i=!1){let r=($,D={})=>{let L=(ve[t]??ve.en)[$]??$;for(let[zt,Tt]of Object.entries(D))L=L.replace(`{${zt}}`,String(Tt));return L},a=$=>$==null?"\u2013":Math.abs($)>=1e3?`${($/1e3).toLocaleString(e,{minimumFractionDigits:2,maximumFractionDigits:2})} kW`:`${Math.round($)} W`,l=$=>{let D=$>=1e4?1:2;return`${($/1e3).toLocaleString(e,{minimumFractionDigits:D,maximumFractionDigits:D})} kWh`},o=$=>s&&typeof s[$]=="number"?s[$]:null,h=n.pv!=null,u=n.bat!=null||n.soc!=null,m=n.ev!=null,g=n.grid,p=n.bat,f=Math.max(0,n.ev||0),w=n.house!=null?Math.max(0,n.house):Math.max(0,(g||0)+Math.max(0,n.pv||0)+(p||0)-f),v=w+f,x=Je(g,n.pv,p),_=($,D,L,zt,Tt=!1)=>{if(!zt)return c;let Xt=L>20,Pe=Xt?`stroke-width:${(2+3.5*Math.min(1,L/5e3)).toFixed(1)};--fsdur:${Math.max(.35,1.1-L/8e3).toFixed(2)}s`:"";return j`<path class="fl ${$} ${Xt?"on":""} ${Tt?"rev":""}" style=${Pe} d=${D}/>`},M=$=>$==null?"":`${l($)} ${r("today")}`,I=o("gridIn"),A=o("gridOut"),R=I==null?"":A!=null&&A>=50?r("gday",{a:l(I).replace(" kWh",""),b:l(A)}):M(I),qt=o("batIn"),Yt=o("batOut"),Le=qt==null&&Yt==null?"":`\u2193${l(qt||0).replace(" kWh","")} \u2191${l(Yt||0)}`,Qt=f>=50?Math.round(100*(f-Math.min(f,Math.max(0,g||0)))/f):null,He=Math.max(0,g||0),lt=v>20&&g!=null?Math.max(0,Math.min(100,Math.round(100*(1-He/v)))):null,Ne=n.soc==null?0:Math.max(0,Math.min(100,n.soc)),ct=$=>$?" on":"",Jt=h?-24:56;return d`<svg class="fssvg ${i?"fsstale":""}" viewBox="0 ${Jt} 320 ${(u||m?306:242)-Jt}" role="img" aria-label=${lt!=null?r("self",{n:lt}):r("grid")}>
      ${_("pv","M186,72 Q232,78 247,102",x.pvHouse,h)}
      ${_("pv","M134,72 Q90,84 70,106",x.pvGrid,h)}
      ${_("pv","M160,98 L160,194",x.pvBat,h&&u)}
      ${_("gr","M72,146 L227,146",x.gridHouse,g!=null)}
      ${_("bt","M196,210 Q244,200 262,173",x.batHouse,u)}
      ${x.batGrid>20?_("bt","M126,210 Q84,186 66,150",x.batGrid,u):_("gr","M66,150 Q84,186 126,210",x.gridBat,u)}
      ${_("ev","M282,172 L282,212",f,m)}
      ${h?j`<g class="fsnode pv${ct((n.pv??0)>20)}">
        <text class="td" x="160" y="-10">${M(o("pv"))}</text><text class="lb" x="160" y="4">${r("pv")}</text>
        <path class="ray" d="M190,58 L197,58 M181.2,79.2 L186.2,84.2 M160,88 L160,95 M138.8,79.2 L133.8,84.2 M130,58 L123,58 M138.8,36.8 L133.8,31.8 M160,28 L160,21 M181.2,36.8 L186.2,31.8"/>
        <circle class="sh" cx="160" cy="58" r="26"/><text class="v" x="160" y="62">${a(Math.max(0,n.pv??0))}</text></g>`:c}
      <g class="fsnode gd${ct(g!=null&&Math.abs(g)>20)}">
        <path class="pyl" d="M30,172 L42,98 L50,98 L62,172 M42,98 L46,90 L50,98 M22,108 H70 M26,124 H66 M39,124 L55,148 M53,124 L37,148 M37,148 L59,172 M55,148 L33,172 M22,108 v7 M70,108 v7 M26,124 v7 M66,124 v7"/>
        <text class="v" x="46" y="190">${g==null?"\u2013":a(Math.abs(g))}</text><text class="lb" x="46" y="205">${r("grid")}</text>
        <text class="sb" x="46" y="219">${g==null?"":g>20?r("imp"):g<-20?r("exp"):""}</text><text class="td" x="46" y="234">${R}</text></g>
      <g class="fsnode hs${ct(v>20)}">
        <line class="gnd" x1="222" y1="170" x2="318" y2="170"/><rect class="sh" x="230" y="122" width="66" height="48" rx="3"/>
        <rect class="sh" x="252" y="96" width="60" height="28" rx="3"/><line class="sh rf" x1="247" y1="92" x2="316" y2="92"/>
        <rect class="win" x="258" y="102" width="48" height="14" rx="1.5"/><path class="mul" d="M274,102 v14 M290,102 v14"/>
        <rect class="sh" x="300" y="144" width="12" height="26" rx="1.5"/>
        <text class="v" x="263" y="151">${a(m?w:v)}</text><text class="lb" x="270" y="84">${r("house")}</text>
        <text class="td" x="270" y="70">${M(m?o("houseNoEv")??o("house"):o("house"))}</text></g>
      ${u?j`<g class="fsnode bt${p!=null&&p<-20?" chg on":p!=null&&p>20?" on":""}">
        <rect class="sh" x="194" y="208" width="6" height="16" rx="2"/><rect class="sh" x="126" y="196" width="68" height="40" rx="7"/>
        <rect class="bfill" x="130" y="200" width=${(60*Ne/100).toFixed(1)} height="32" rx="4"/>
        <text class="v" x="160" y="221">${n.soc!=null?`${Math.round(n.soc)} %`:a(p)}</text>
        <text class="v" x="160" y="254">${n.soc!=null&&p!=null?a(Math.abs(p)):""}</text><text class="lb" x="160" y="269">${r("bat")}</text>
        <text class="sb" x="160" y="283">${p==null||Math.abs(p)<=20?"":r(p<0?"chg":"dis")}</text><text class="td" x="160" y="298">${Le}</text></g>`:c}
      ${m?j`<g class="fsnode ev${ct(f>20)}">
        <path class="sh" d="M248,236 v-10 q0,-4 4,-5 l8,-2 l8,-8 q2,-2 5,-2 h18 q3,0 5,2 l7,8 l6,2 q3,1 3,5 v10 z"/>
        <path class="win2" d="M265,219 l6,-6 h9 v6 z M284,219 v-6 h7 l5,6 z"/><circle class="whl" cx="261" cy="237" r="5"/><circle class="whl" cx="299" cy="237" r="5"/>
        <text class="v" x="280" y="260">${a(f)}</text><text class="lb" x="280" y="275">${r("ev")}</text>
        <text class="sb" x="280" y="289">${Qt!=null?r("own",{n:Qt}):""}</text><text class="td" x="280" y="303">${M(o("ev"))}</text></g>`:c}
    </svg>
    ${lt!=null&&(h||u)?d`<p class="fsself">${r("self",{n:lt})}</p>`:c}`}var vt=`
  .fssvg { display: block; width: 100%; max-width: 400px; margin: 0 auto; overflow: visible;
    --fs-bg: var(--ha-card-background, var(--card-background-color, #1c1c1c)); }
  .fssvg .fl { fill: none; stroke: rgba(128,128,128,.18); stroke-width: 2; stroke-linecap: round; }
  .fssvg .fl.on { stroke-dasharray: 5 7; animation: fsdash var(--fsdur, 0.9s) linear infinite; }
  .fssvg .fl.on.rev { animation-direction: reverse; }
  .fssvg .fl.on.pv { stroke: #facc15; } .fssvg .fl.on.gr { stroke: #3b82f6; } .fssvg .fl.on.bt { stroke: #a78bfa; } .fssvg .fl.on.ev { stroke: #10b981; }
  @keyframes fsdash { to { stroke-dashoffset: -12; } }
  .fsnode { --nc: rgba(128,128,128,.5); }
  .fsnode.pv { --nc: #facc15; } .fsnode.bt { --nc: #a78bfa; } .fsnode.gd { --nc: #3b82f6; } .fsnode.hs { --nc: #2dd4bf; } .fsnode.ev { --nc: #10b981; }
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
  .fssvg.fsstale .fl.on, .fssvg.fsstale .ray, .fssvg.fsstale .whl, .fssvg.fsstale .bfill { animation: none; }
  @media (prefers-reduced-motion: reduce) { .fssvg .fl.on, .fsnode.pv.on .ray, .fsnode.chg .bfill, .fsnode.ev.on .whl { animation: none; } .fssvg .fl.on { stroke-dasharray: none; } }
`;var b={pv:"#facc15",grid:"#3b82f6",exp:"#38bdf8",house:"#2dd4bf",bat:"#a78bfa",ev:"#10b981",ok:"#10b981",warn1:"#eab308",warn2:"#f97316",over:"#fb923c"};function tt(n){return n>100?b.over:n>=90?b.warn2:n>=75?b.warn1:b.ok}var _e={en:{bar:"Bar",diagram:"Diagram",in:"In",out:"Out",pv:"Solar",dis:"Battery discharge",chg:"Battery charge",gin:"From grid",gout:"Export",house:"House",houseEv:"House (without car)",ev:"Car",sum:"total use {w}",bat:"Battery",cost:"{p} Ft/kWh \xB7 ~{c} Ft/h"},hu:{bar:"S\xE1v",diagram:"Diagram",in:"Be",out:"Ki",pv:"Napelem",dis:"Akku kis\xFCt\xE9s",chg:"Akku t\xF6lt\xE9s",gin:"H\xE1l\xF3zatb\xF3l",gout:"Bet\xE1pl\xE1l\xE1s",house:"H\xE1z",houseEv:"H\xE1z (aut\xF3 n\xE9lk\xFCl)",ev:"Aut\xF3",sum:"\xF6ssz. fogyaszt\xE1s {w}",bat:"Akku",cost:"{p} Ft/kWh \xB7 ~{c} Ft/\xF3ra"}},F=(n,s)=>(_e[n]??_e.en)[s];function Vt(n,s){let t=h=>Math.max(0,h??0),e=h=>Math.max(0,-(h??0)),i=t(n.ev),r=n.house!=null?t(n.house):Math.max(0,(n.grid??0)+t(n.pv)+(n.bat??0)-i),a=n.soc!=null?` (${Math.round(n.soc)} %)`:"",l=(h,u,m,g,p="")=>({w:h,c:u,ic:m,label:F(s,g)+p}),o=h=>h.filter(u=>u.w>=5);return{src:o([l(t(n.pv),b.pv,"sun","pv"),l(t(n.bat),b.bat,"battery","dis",a),l(t(n.grid),b.grid,"grid-power","gin")]),dst:o([l(r,b.house,"home",n.ev!=null?"houseEv":"house"),l(i,b.ev,"car","ev"),l(e(n.bat),b.bat,"battery","chg",a),l(e(n.grid),b.exp,null,"gout")])}}function _t(n,s,t){return d`<div class="flseg">${["bar","diagram"].map(e=>d`<button class="${n===e?"on":""}" aria-pressed=${n===e?"true":"false"}
    @click=${()=>t(e)}>${F(s,e)}</button>`)}</div>`}function wt(n,s,t,e,i=!1){let r=p=>p>=1e3?`${(p/1e3).toLocaleString(t,{minimumFractionDigits:2,maximumFractionDigits:2})} kW`:`${Math.round(p)} W`,{src:a,dst:l}=Vt(n,s),o=p=>p.reduce((f,w)=>f+w.w,0),h=Math.max(o(a),o(l),1),u=(p,f)=>d`<div class="flbr ${f?"top":"bot"}">${p.map(w=>{let v=w.w/h,x=d`<i></i>`,_=d`<span>${v>.055?w.ic?E(w.ic):"\u2197":c}${v>.22?` ${r(w.w)}`:""}</span>`;return d`<div class="bk" title="${w.label}: ${r(w.w)}" style="width:${(100*v).toFixed(2)}%;color:${w.c}">${f?d`${_}${x}`:d`${x}${_}`}</div>`})}</div>`,m=Math.max(0,n.grid??0),g=[F(s,"sum").replace("{w}",r(o(l)))];return n.soc!=null&&g.push(`${F(s,"bat")} ${Math.round(n.soc)} %`),e!=null&&m>=10&&g.push(F(s,"cost").replace("{p}",e.toLocaleString(t,{minimumFractionDigits:1,maximumFractionDigits:1})).replace("{c}",Math.round(e*m/1e3).toLocaleString(t))),d`<div class=${i?"flstale":""}>
    <div class="flrow"><span class="fk">${F(s,"in")}</span>${u(a,!0)}</div>
    <div class="flrow"><span></span><div class="flbar">${a.map(p=>d`<i title="${p.label}: ${r(p.w)}"
      style="width:${(100*p.w/h).toFixed(2)}%;background:${p.c}"><span>${p.w/h>.2?r(p.w):""}</span></i>`)}</div></div>
    <div class="flrow"><span class="fk">${F(s,"out")}</span>${u(l,!1)}</div>
    <p class="flsum">${g.join(" \xB7 ")}</p></div>`}var xt=`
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
`;var we={en:{m:"Monthly discounted band",y:"Yearly discounted band",b:"Discounted band",partial:"(since enabled)",left:"{n} kWh discounted left",over:"{n} kWh above the band",lo:"now {p} Ft/kWh \xB7 discounted price",hi:"now {p} Ft/kWh \xB7 above-band price",r1:"starts again tomorrow",rd:"starts again in {n} days"},hu:{m:"Havi kedvezm\xE9nyes keret",y:"\xC9ves kedvezm\xE9nyes keret",b:"Kedvezm\xE9nyes keret",partial:"(a bekapcsol\xE1st\xF3l)",left:"m\xE9g {n} kWh kedvezm\xE9nyes",over:"{n} kWh-val a keret felett",lo:"most {p} Ft/kWh \xB7 kedvezm\xE9nyes \xE1r",hi:"most {p} Ft/kWh \xB7 s\xE1v feletti \xE1r",r1:"holnap \xFAjraindul",rd:"{n} nap m\xFAlva \xFAjraindul"}};function yt(n,s,t){let e=(w,v={})=>Object.entries(v).reduce((x,[_,M])=>x.replace(`{${_}}`,M),(we[s]??we.en)[w]),i=w=>Math.round(w).toLocaleString(t),r=Math.max(0,n.usedKwh),a=n.limitKwh,l=r>a,o=n.tier?n.tier==="high":l,h=100*r/a,u=Math.max(r,a),m=100*Math.min(r,a)/u,g=l?100*(r-a)/u:0,p=new Date,f=n.monthly&&!n.partial?Math.round((new Date(p.getFullYear(),p.getMonth()+1,1).getTime()-new Date(p.getFullYear(),p.getMonth(),p.getDate()).getTime())/864e5):null;return d`<div class="bb">
    <div class="bbh"><span>${e(n.monthly==null?"b":n.monthly?"m":"y")}${n.partial?` ${e("partial")}`:""}: <b>${i(r)} / ${i(a)} kWh</b></span>
      <span class="bbs" style="color:${l||o?b.over:tt(h)}">${l?e("over",{n:i(r-a)}):e("left",{n:i(a-r)})}</span></div>
    <div class="bbt" role="img" aria-label="${i(r)} / ${i(a)} kWh">
      <i class="f" style="width:${m.toFixed(1)}%;background:${l||o?b.ok:tt(h)}"></i>
      ${l?d`<i class="o" style="width:${g.toFixed(1)}%"></i><i class="m" style="left:${(100*a/u).toFixed(1)}%"></i>`:c}</div>
    <div class="bbf">
      ${n.price!=null?d`<span>${e(o?"hi":"lo",{p:n.price.toLocaleString(t,{maximumFractionDigits:2})})}</span>`:c}
      ${f!=null?d`<span>${f<=1?e("r1"):e("rd",{n:String(f)})}</span>`:c}</div>
  </div>`}var $t=`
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
`;function xe(n,s){let t=new Set(Object.values(n.entities??{}).filter(e=>e.platform==="dabstracter"&&e.translation_key===s&&e.device_id).map(e=>e.device_id));return t.size===1?[...t][0]:void 0}function ye(n,s){return t=>{let e=Object.values(n.entities??{}).find(a=>a.device_id===s&&a.platform==="dabstracter"&&a.translation_key===t&&a.entity_id.startsWith("sensor."))?.entity_id,i=e?n.states[e]:void 0,r=i&&i.state!==""?Number(i.state):NaN;return{v:Number.isFinite(r)?r:null,attrs:i?.attributes??{}}}}function Kt(n,s){let t=ye(n,s),e=t("import_today"),i=t("export_today"),r=typeof e.attrs.own_use=="number"?e.attrs.own_use:null;return{gridIn:e.v!=null?e.v*1e3:null,gridOut:i.v!=null?i.v*1e3:null,house:e.v!=null&&r!=null?(e.v+r)*1e3:null}}function $e(n){let s=xe(n,"meter_ok");return s?Kt(n,s):null}function ke(n){let s=xe(n,"charging_power");if(!s)return null;let t=ye(n,s),e=t("charging_power").v,i=t("today_energy").v;return e==null?null:{w:Math.max(0,e),day:i!=null?i*1e3:null}}var At=["flow","sources","today","month","price","phases","totals"],Gt={flow:"show",sources:"hide",today:"show",month:"show",price:"details",phases:"details",totals:"hide"},Se="dabstracter-p1-details-open",St={en:{import:"From grid",export:"To grid",idle:"Balanced",pv:"Solar",house:"House",battery:"Battery",chg:"charging",dis:"discharging",phases:"Phases",total_in:"Imported total",total_out:"Exported total",tariff:"Tariff {n}",stale:"No meter data",unavailable:"P1 meter unavailable",missing:"Pick the DABSTRACTER P1 meter in the card editor.",device:"P1 meter",title:"Title",today:"Today",month:"This month",in:"Import",out:"Export",cost:"Cost",price:"Electricity price",low:"low price",high:"high price",band:"Discount band",details:"Details",less:"Less",flow:"Energy flow",sources:"Solar \xB7 house \xB7 battery",totals:"Lifetime totals",show_cost:"Show cost",show_car:"Show the car (charger)",flow_view:"Energy flow view",bar:"Bar",diagram:"Diagram",show:"Show",hide:"Hide",fold:"Under Details",partial:"since the start of Home Assistant",updated:"Updated {t} ago",offline:"No connection to the meter \xB7 last data {t} ago",now:"just now",s:"{n} s",m:"{n} min",h:"{h} h {m} min"},hu:{import:"V\xE9telez\xE9s",export:"Bet\xE1pl\xE1l\xE1s",idle:"Egyens\xFAlyban",pv:"Napelem",house:"H\xE1z",battery:"Akku",chg:"t\xF6lt\xE9s",dis:"kis\xFCt\xE9s",phases:"F\xE1zisok",total_in:"V\xE9telezett \xF6sszesen",total_out:"Bet\xE1pl\xE1lt \xF6sszesen",tariff:"{n}. tarifa",stale:"Nincs m\xE9r\u0151-adat",unavailable:"A P1 m\xE9r\u0151 nem el\xE9rhet\u0151",missing:"V\xE1laszd ki a DABSTRACTER P1 m\xE9r\u0151t a k\xE1rtya-szerkeszt\u0151ben.",device:"P1 m\xE9r\u0151",title:"C\xEDm",today:"Ma",month:"E h\xF3nap",in:"V\xE9tel",out:"Bet\xE1p.",cost:"K\xF6lts\xE9g",price:"\xC1ram\xE1r",low:"kedvezm\xE9nyes \xE1r",high:"magas \xE1r",band:"Kedvezm\xE9nyes s\xE1v",details:"R\xE9szletek",less:"Kevesebb",flow:"Energiafolyam",sources:"Napelem \xB7 h\xE1z \xB7 akku",totals:"\xD6sszes\xEDt\u0151k (m\xE9r\u0151\xE1ll\xE1s)",show_cost:"K\xF6lts\xE9g mutat\xE1sa",show_car:"Aut\xF3 mutat\xE1sa (t\xF6lt\u0151)",flow_view:"Energiafolyam n\xE9zet",bar:"S\xE1v",diagram:"Diagram",show:"L\xE1tszik",hide:"Rejtve",fold:"R\xE9szletek alatt",partial:"a Home Assistant indul\xE1sa \xF3ta",updated:"Friss\xEDtve {t}",offline:"Nincs kapcsolat a m\xE9r\u0151vel \xB7 utols\xF3 adat {t}",now:"most",s:"{n} mp-e",m:"{n} perce",h:"{h} \xF3 {m} perce"}};function kt(n){return(n?.locale?.language||n?.language||"en").startsWith("hu")?"hu":"en"}function Xe(n,s,t,e,i){return Object.values(n.entities||{}).find(r=>r.device_id===s&&r.platform==="dabstracter"&&r.translation_key===e&&r.entity_id.startsWith(t+".")&&(!i||r.entity_id.endsWith(i)))?.entity_id}function Me(n){return Object.values(n.entities||{}).find(s=>s.platform==="dabstracter"&&s.translation_key==="meter_ok"&&s.device_id)?.device_id}var et=n=>{if(!n||n.state===""||n.state==="unknown"||n.state==="unavailable")return null;let s=Number(n.state);return Number.isFinite(s)?s:null};function U(n,s){return Math.abs(n)>=1e3?`${(n/1e3).toLocaleString(s,{minimumFractionDigits:1,maximumFractionDigits:1})} kW`:`${Math.round(n)} W`}function Ae(n,s){return n.toLocaleString(s,{maximumFractionDigits:n>=100?0:1})}function Ze(){try{return localStorage.getItem(Se)==="1"}catch{return!1}}function ts(n){try{localStorage.setItem(Se,n?"1":"0")}catch{}}var Ee="dabstracter-p1-flow-view";function es(){try{let n=localStorage.getItem(Ee);return n==="bar"||n==="diagram"?n:null}catch{return null}}function ss(n){try{localStorage.setItem(Ee,n)}catch{}}var st=class extends S{constructor(){super(...arguments);this._link=null;this._tick=0;this._open=!1;this._view="diagram";this._e={};this._ph=[];this._linkAt=0;this._clock=0}static getConfigElement(){return document.createElement("dabstracter-p1-card-editor")}static getStubConfig(t){return{device_id:Me(t)}}setConfig(t){if(!t)throw new Error("Invalid configuration");this._config={show_cost:!0,...t},this._open=Ze(),this._view=es()??t.flow_view??"diagram"}place(t){return this._config?.[t]??Gt[t]}getCardSize(){return this._open?7:4}getGridOptions(){return{columns:12,min_columns:6,rows:"auto"}}connectedCallback(){super.connectedCallback(),this._clock=window.setInterval(()=>{this._tick++,this._fetchLink()},5e3)}disconnectedCallback(){super.disconnectedCallback(),clearInterval(this._clock)}willUpdate(t){if((t.has("hass")||t.has("_config"))&&this.hass&&this._config){let e=this._config.device_id||Me(this.hass);if(this._deviceId=e,!e){this._e={},this._ph=[];return}let i=(r,a,l)=>Xe(this.hass,e,r,a,l);this._e=Object.fromEntries(["grid_power","pv_power","house_power","battery_power","battery_soc","tariff","energy_import","energy_export","import_today","import_month","export_today","export_month","cost_today","cost_month","price"].map(r=>[r,i("sensor",r)])),this._e.ok=i("binary_sensor","meter_ok"),this._ph=[1,2,3].map(r=>({p:i("sensor","power_phase",`_l${r}`),a:i("sensor","current_phase",`_l${r}`),v:i("sensor","voltage_phase",`_l${r}`)})),this._linkAt||this._fetchLink()}}async _fetchLink(){if(!(!this.hass?.connection||!this._deviceId||Date.now()-this._linkAt<9e3)){this._linkAt=Date.now();try{let t=await this.hass.connection.sendMessagePromise({type:"dabstracter/status",device_id:this._deviceId});this._link={ok:!!t.ok,last:t.last_update?Date.parse(t.last_update):null}}catch{this._link=null}}}t(t,e={}){let i=St[kt(this.hass)][t]??St.en[t]??t;for(let[r,a]of Object.entries(e))i=i.replace(`{${r}}`,String(a));return i}st(t){return t?this.hass?.states[t]:void 0}n(t){return et(this.st(this._e[t]))}_ago(t){let e=Math.max(0,Math.round((Date.now()-t)/1e3));return e<3?this.t("now"):e<60?this.t("s",{n:e}):e<3600?this.t("m",{n:Math.floor(e/60)}):this.t("h",{h:Math.floor(e/3600),m:Math.floor(e%3600/60)})}render(){if(!this.hass||!this._config)return c;let t=this.st(this._e.grid_power);if(!t)return d`<ha-card><div class="msg">${this.t("missing")}</div></ha-card>`;let e=this.hass.locale?.language||"en",i=t.state==="unavailable",r=this.st(this._e.ok),a=r?r.state==="on":!i,l=this.n("grid_power"),o=l==null?"":l>20?"imp":l<-20?"exp":"idle",[h,u]=l==null?["\u2014",""]:U(Math.abs(l),e).split(" "),m=i?this.t("unavailable"):a?o==="imp"?this.t("import"):o==="exp"?this.t("export"):this.t("idle"):this.t("stale"),g=this.n("tariff"),p={flow:()=>this._flow(e,i||!a),sources:()=>this._sources(e),today:()=>this._period("today",e),month:()=>this._period("month",e),price:()=>this._price(e),phases:()=>this._phases(e),totals:()=>this._totals(e)},f=At.filter(v=>this.place(v)==="show").map(v=>p[v]()).filter(v=>v!==c),w=At.filter(v=>this.place(v)==="details").map(v=>p[v]()).filter(v=>v!==c);return d`<ha-card class="${o}">
      ${this._config.title?d`<div class="title">${this._config.title}</div>`:c}
      <div class="hero">
        <div class="hst">
          <span class="dot ${i||!a?"flt":o}"></span><span>${m}</span>
          ${g!=null?d`<span class="chip">${this.t("tariff",{n:g})}</span>`:c}
        </div>
        <div class="hpow"><span class="arrow">${o==="imp"?"\u2193":o==="exp"?"\u2191":""}</span>${h}<small>${u}</small></div>
        ${this._gauge(l)}
      </div>
      ${f}
      ${w.length?d`
        <button class="more" aria-expanded=${this._open?"true":"false"}
          @click=${()=>{this._open=!this._open,ts(this._open)}}>
          ${this.t(this._open?"less":"details")}${E("chevron",this._open?"chev up":"chev")}</button>
        ${this._open?d`<div class="fold">${w}</div>`:c}`:c}
      ${this._footer()}
    </ha-card>`}_gauge(t){if(t==null)return c;let i=(this._ph.filter(a=>a.p||a.a||a.v).length||1)*230*16,r=Math.min(1,Math.abs(t)/i)*50;return d`<div class="gauge" aria-hidden="true">
      <i style="left:${t>0?50-r:50}%;width:${r}%;background:${t>0?b.grid:b.exp}"></i><b></b></div>`}_flow(t,e){let i=g=>!!this._e[g];if(!i("pv_power")&&!i("house_power")&&!i("battery_power")&&!i("battery_soc"))return c;let r=g=>i(g)?this.n(g)??0:null,a=this._config.show_car!==!1?ke(this.hass):null,l=this.n("house_power"),o=Kt(this.hass,this._deviceId),h={grid:this.n("grid_power"),pv:r("pv_power"),bat:r("battery_power"),soc:this.n("battery_soc"),ev:a?a.w:null,house:l!=null?Math.max(0,l-(a?.w??0)):null},u={...o,ev:a?.day,houseNoEv:a?.day!=null&&o.house!=null?Math.max(0,o.house-a.day):null},m=kt(this.hass);return d`<div class="sec flow">
      <div class="flh"><span class="ph2">${E("flow")}<span>${this.t("flow")}</span></span>
        ${_t(this._view,m,g=>{this._view=g,ss(g)})}</div>
      ${this._view==="diagram"?bt(h,u,m,t,e):wt(h,m,t,this.n("price"),e)}</div>`}_sources(t){let e=h=>!!this._e[h];if(!e("pv_power")&&!e("house_power")&&!e("battery_power")&&!e("battery_soc"))return c;let i=this.n("pv_power"),r=this.n("house_power"),a=this.n("battery_power"),l=this.n("battery_soc"),o=[];if(e("pv_power")&&o.push(this._tile("sun",this.t("pv"),i==null?"\u2014":U(i,t),b.pv,(i??0)>10)),e("house_power")&&o.push(this._tile("home",this.t("house"),r==null?"\u2014":U(r,t),b.house,(r??0)>10)),e("battery_power")||e("battery_soc")){let h=a==null||Math.abs(a)<10?"":a<0?this.t("chg"):this.t("dis");o.push(this._tile("battery",l!=null?`${Math.round(l)} %`:this.t("battery"),a==null?"\u2014":U(Math.abs(a),t),b.bat,Math.abs(a??0)>10,h,l))}return d`<div class="tiles">${o}</div>`}_tile(t,e,i,r,a,l="",o=null){return d`<div class="tile ${a?"on":""}" style="--c:${r}">
      <div class="tl">${E(t)}<span>${e}</span></div>
      <div class="tv">${i}</div>
      ${l?d`<div class="ts">${l}</div>`:c}
      ${o!=null?d`<div class="soc"><i style="width:${Math.max(0,Math.min(100,o))}%"></i></div>`:c}
    </div>`}_period(t,e){let i=this.n(`import_${t}`),r=this.n(`export_${t}`),a=this.n(`cost_${t}`);if(!this._e[`import_${t}`]&&!this._e[`export_${t}`])return c;let l=!!this.st(this._e[`export_${t}`])?.attributes.partial,o=this._config.show_cost!==!1&&!!this._e[`cost_${t}`];return d`<div class="per">
      <div class="ph2">${E(t==="today"?"clock":"calendar")}<span>${this.t(t)}</span></div>
      <div class="pcells ${o?"c3":"c2"}">
        <div class="pc"><span><i style="background:${b.grid}"></i>${this.t("in")}</span><b>${i==null?"\u2014":Ae(i,e)}<small> kWh</small></b></div>
        <div class="pc" title=${l?this.t("partial"):""}><span><i style="background:${b.exp}"></i>${this.t("out")}${l?"*":""}</span>
          <b>${r==null?"\u2014":Ae(r,e)}<small> kWh</small></b></div>
        ${o?d`<div class="pc"><span>${E("receipt")}${this.t("cost")}</span>
          <b>${a==null?"\u2014":Math.round(a).toLocaleString(e)}<small> Ft</small></b></div>`:c}
      </div>
      ${l?d`<div class="note">* ${this.t("out")} ${this.t("partial")}</div>`:c}
    </div>`}_price(t){let e=this.st(this._e.price),i=et(e);if(!e||i==null)return c;let r=e.attributes,a=Number(r.usedWh),l=Number(r.limitWh);return d`<div class="sec">
      <div class="prow">
        <span class="ph2">${E("tag")}<span>${this.t("price")}</span></span>
        <b>${i.toLocaleString(t,{maximumFractionDigits:1})}<small> Ft/kWh</small></b>
        ${r.tier?d`<span class="tier ${r.tier==="high"?"high":"low"}">${this.t(r.tier==="high"?"high":"low")}</span>`:c}
      </div>
      ${l>0&&Number.isFinite(a)?d`<div class="pband">${yt({usedKwh:a/1e3,limitKwh:l/1e3,monthly:r.monthly,partial:r.partial,tier:r.tier},kt(this.hass),t)}</div>`:c}
    </div>`}_phases(t){let e=this._ph.map((o,h)=>({i:h,w:et(this.st(o.p)),a:et(this.st(o.a)),v:et(this.st(o.v)),has:!!(o.p||o.a||o.v)})).filter(o=>o.has);if(!e.length)return c;let i=e.some(o=>o.w!=null),r=Math.max(230*16,...e.map(o=>Math.abs(o.w??0))),a=Math.max(16,...e.map(o=>o.a??0)),l=o=>`${o.toLocaleString(t,{maximumFractionDigits:1})} A`;return d`<div class="sec">
      <div class="ph2">${E("activity")}<span>${this.t("phases")}</span></div>
      ${e.map(o=>{let h=o.v!=null?`${Math.round(o.v)} V`:"";if(i){let m=o.w??0;return d`<div class="phr">
            <span class="phn">L${o.i+1}</span>
            <div class="phb"><i style="width:${Math.abs(m)/r*100}%;background:${m<0?b.exp:b.grid}"></i></div>
            <span class="phw">${o.w==null?"\u2014":`${m<0?"\u2191 ":""}${U(Math.abs(m),t)}`}</span>
            <span class="phm">${[o.a!=null?l(o.a):"",h].filter(Boolean).join(" \xB7 ")}</span>
          </div>`}let u=o.a!=null&&o.v!=null?`\u2248 ${U(o.a*o.v,t).replace("W","VA")}`:"";return d`<div class="phr">
          <span class="phn">L${o.i+1}</span>
          <div class="phb na"><i style="width:${(o.a??0)/a*100}%"></i></div>
          <span class="phw">${o.a==null?"\u2014":l(o.a)}</span>
          <span class="phm">${[h,u].filter(Boolean).join(" \xB7 ")}</span>
        </div>`})}
    </div>`}_totals(t){let e=this.n("energy_import"),i=this.n("energy_export");if(e==null&&i==null)return c;let r=a=>a==null?"\u2014":a.toLocaleString(t,{maximumFractionDigits:0});return d`<div class="sec tot">
      <div class="pc"><span><i style="background:${b.grid}"></i>${this.t("total_in")}</span><b>${r(e)}<small> kWh</small></b></div>
      <div class="pc"><span><i style="background:${b.exp}"></i>${this.t("total_out")}</span><b>${r(i)}<small> kWh</small></b></div>
    </div>`}_footer(){if(this._tick,!this._link||this._link.last==null)return c;let t=this._ago(this._link.last);return this._link.ok?this._open?d`<div class="foot">${this.t("updated",{t})}</div>`:c:d`<div class="foot err">${E("wifi-off")} ${this.t("offline",{t})}</div>`}};st.properties={hass:{attribute:!1},_config:{state:!0},_link:{state:!0},_tick:{state:!0},_open:{state:!0},_view:{state:!0}},st.styles=[k(ft),k(vt),k(xt),k($t),K`
    :host { --dab-accent: var(--primary-color, #38bdf8); }
    ha-card { display: block; padding: 14px 16px 10px; overflow: hidden; position: relative; }
    ha-card::before { content: ""; position: absolute; inset: 0 0 auto 0; height: 96px; pointer-events: none; opacity: .5;
      background: radial-gradient(120% 100% at 50% 0%, color-mix(in srgb, var(--glow, transparent) 22%, transparent), transparent 70%); }
    ha-card.imp { --glow: ${k(b.grid)}; }
    ha-card.exp { --glow: ${k(b.exp)}; }
    .title { font-size: 1.05rem; font-weight: 700; margin-bottom: 6px; position: relative; }
    .msg { padding: 8px; color: var(--secondary-text-color); }
    .hero { text-align: center; position: relative; }
    .hst { display: flex; align-items: center; justify-content: center; gap: 8px; font-weight: 700; font-size: .95rem; flex-wrap: wrap; }
    .dot { width: 10px; height: 10px; border-radius: 50%; background: var(--secondary-text-color); flex: none; }
    .dot.imp { background: ${k(b.grid)}; }
    .dot.exp { background: ${k(b.exp)}; animation: pulse 1.8s infinite; }
    .dot.idle { background: #10b981; }
    .dot.flt { background: var(--error-color, #ef4444); }
    @keyframes pulse { 0% { box-shadow: 0 0 0 0 rgba(56,189,248,.6); } 70% { box-shadow: 0 0 0 9px rgba(56,189,248,0); } 100% { box-shadow: 0 0 0 0 rgba(56,189,248,0); } }
    .chip { font-size: .72rem; font-weight: 700; padding: 2px 8px; border-radius: 999px; border: 1px solid var(--divider-color); color: var(--secondary-text-color); }
    .hpow { font-size: 2.4rem; font-weight: 800; line-height: 1.1; margin-top: 2px; font-variant-numeric: tabular-nums; }
    .hpow small { font-size: 1.05rem; font-weight: 700; color: var(--secondary-text-color); margin-left: 4px; }
    .arrow { font-size: 1.5rem; margin-right: 6px; vertical-align: 6px; }
    ha-card.imp .arrow { color: ${k(b.grid)}; }
    ha-card.exp .arrow { color: ${k(b.exp)}; }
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
    .tier.high { background: rgba(249,115,22,.15); color: ${k(b.over)}; }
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
  `];var Mt=class extends S{constructor(){super(...arguments);this._label=t=>this.t(t.name==="device_id"?"device":t.name)}setConfig(t){this._config=t}t(t){let e=kt(this.hass);return St[e][t]??St.en[t]??t}get _schema(){let t=e=>({name:e,selector:{select:{mode:"dropdown",options:[{value:"show",label:this.t("show")},{value:"details",label:this.t("fold")},{value:"hide",label:this.t("hide")}]}}});return[{name:"device_id",selector:{device:{integration:"dabstracter"}}},{name:"title",selector:{text:{}}},...At.map(t),{name:"show_cost",selector:{boolean:{}}},{name:"show_car",selector:{boolean:{}}},{name:"flow_view",selector:{select:{mode:"dropdown",options:[{value:"diagram",label:this.t("diagram")},{value:"bar",label:this.t("bar")}]}}}]}render(){if(!this.hass||!this._config)return c;let t={...Gt,show_cost:!0,show_car:!0,flow_view:"diagram",...this._config};return d`<ha-form .hass=${this.hass} .data=${t} .schema=${this._schema} .computeLabel=${this._label}
      @value-changed=${this._changed}></ha-form>`}_changed(t){let e={...t.detail.value};e.title||delete e.title;for(let i of At)e[i]===Gt[i]&&delete e[i];e.show_cost!==!1&&delete e.show_cost,e.show_car!==!1&&delete e.show_car,e.flow_view!=="bar"&&delete e.flow_view,this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:e},bubbles:!0,composed:!0}))}};Mt.properties={hass:{attribute:!1},_config:{state:!0}};customElements.get("dabstracter-p1-card")||customElements.define("dabstracter-p1-card",st);customElements.get("dabstracter-p1-card-editor")||customElements.define("dabstracter-p1-card-editor",Mt);window.customCards=window.customCards||[];window.customCards.some(n=>n.type==="dabstracter-p1-card")||window.customCards.push({type:"dabstracter-p1-card",name:"DABSTRACTER P1 meter",description:"Grid import / export now, energy flow, today and this month, cost, solar, battery and phases from the DABSTRACTER P1 meter",preview:!0,documentationURL:"https://github.com/dabstracter/dabstracter-evse-ha"});var is="0.4.9",ot={status:["sensor","ev_status"],power:["sensor","charging_power"],current:["sensor","charging_current"],session:["sensor","session_energy"],mode:["select","mode"],amps:["number","max_current"],start:["button","start"],stop:["button","stop"],cpwake:["button","cpwake"],band:["sensor","band_used"],band_limit:["sensor","band_limit"],price:["sensor","price"],pv:["sensor","pv_power"],grid:["sensor","grid_power"],house:["sensor","house_power"],battery:["sensor","battery_power"],soc:["sensor","battery_soc"],charging:["binary_sensor","charging"],limit:["binary_sensor","limit_active"],plan:["binary_sensor","plan_active"],today:["sensor","today_energy"],month:["sensor","month_energy"],total:["sensor","total_energy"]},it=[["man","MAN"],["pv","PV"],["pv_eco","PV ECO"],["fast","FAST"]],ns=[["soc",80],["soc",90],["soc",100],["kwh",10],["kwh",20],["kwh",30]],rs=[10,20,30],as=["06:00","07:00","08:00"],Te="dabstracter-flow-view",Ct={en:{start:"START",stop:"STOP",mode:"Mode",cur_man:"Manual current",cur_cap:"Max current",band:"Discount band",low:"low price",high:"high price",flow:"Energy flow",sources:"In",loads:"Out",pv:"PV",grid:"Grid",battery:"Battery",house:"House",ev:"Car",export:"Export",charge:"Battery",unavailable:"Charger unavailable",missing:"Pick the DABSTRACTER device in the card editor.",cpwake:"Wake car (CP)",limit:"Charging limit",plan:"Target time",more:"More",over:"over the limit",device:"Charger",title:"Title",show_band:"Show discount band",show_flow:"Show energy flow",show_stats:"Show today / month / total",show_limits:"Show limit and target time",flow_view:"Energy flow view",entities:"Entities (optional overrides)",mode_d0:"Manual: fixed current, no solar control.",mode_d1:"Solar surplus only; stops when there is not enough.",mode_d2:"Solar surplus + minimum current from the grid.",mode_d3:"Fastest: the most the fuse allows.",none:"none",clear:"Clear limit",cancel:"Cancel",set:"Set",how_much:"How much",by_when:"Ready by",eta:"ETA",left:"left",today:"Today",month:"This month",total:"Total",bar:"Bar",diagram:"Diagram",updated:"Updated {t} ago",offline:"No connection to the charger \xB7 last data {t} ago",now:"just now",s:"{n} s",m:"{n} min",h:"{h} h {m} min",limit_set:"Limit set",plan_set:"Target time set",details:"Details",less:"Less",plug_in:"Plug in the car",view:"Layout",compact:"Compact",full:"Full",band_short:"Band",limit_short:"Limit",plan_short:"Ready by",nothing_flows:"No power flow",manual:"manual",cap:"max",min_short:"min",self:"self",pv_long:"Solar",house_tot:"House total",grid_in:"From grid",bat_chg:"Charging",bat_dis:"Discharging",ev_own:"{n} % own"},hu:{start:"START",stop:"STOP",mode:"\xDCzemm\xF3d",cur_man:"K\xE9zi \xE1ram",cur_cap:"Max. \xE1ram",band:"Kedvezm\xE9nyes s\xE1v",low:"kedvezm\xE9nyes \xE1r",high:"magas \xE1r",flow:"Energiafolyam",sources:"Be",loads:"Ki",pv:"PV",grid:"H\xE1l\xF3zat",battery:"Akku",house:"H\xE1z",ev:"Aut\xF3",export:"Bet\xE1pl\xE1l\xE1s",charge:"Akku",unavailable:"A t\xF6lt\u0151 nem el\xE9rhet\u0151",missing:"V\xE1laszd ki a DABSTRACTER eszk\xF6zt a k\xE1rtya-szerkeszt\u0151ben.",cpwake:"Aut\xF3 \xE9breszt\xE9se (CP)",limit:"T\xF6lt\xE9si limit",plan:"C\xE9lid\u0151s t\xF6lt\xE9s",more:"Tov\xE1bbiak",over:"a s\xE1v felett",device:"T\xF6lt\u0151",title:"C\xEDm",show_band:"Kedvezm\xE9nyes s\xE1v mutat\xE1sa",show_flow:"Energiafolyam mutat\xE1sa",show_stats:"Mai / havi / \xF6sszes kWh mutat\xE1sa",show_limits:"Limit \xE9s c\xE9lid\u0151 mutat\xE1sa",flow_view:"Energiafolyam n\xE9zet",entities:"Entit\xE1sok (opcion\xE1lis fel\xFCl\xEDr\xE1s)",mode_d0:"K\xE9zi: fix \xE1ram, napelem-szab\xE1lyoz\xE1s n\xE9lk\xFCl.",mode_d1:"Csak napelem-t\xF6bblet; ha kev\xE9s, le\xE1ll.",mode_d2:"Napelem-t\xF6bblet + minimum \xE1ram a h\xE1l\xF3zatr\xF3l.",mode_d3:"Leggyorsabb: amennyit a biztos\xEDt\xE9k enged.",none:"nincs",clear:"Limit t\xF6rl\xE9se",cancel:"Megszak\xEDt\xE1s",set:"Be\xE1ll\xEDt\xE1s",how_much:"Mennyit",by_when:"Mikorra",eta:"v\xE1rhat\xF3",left:"h\xE1tra",today:"Ma",month:"E h\xF3nap",total:"\xD6sszesen",bar:"S\xE1v",diagram:"Diagram",updated:"Friss\xEDtve {t}",offline:"Nincs kapcsolat a t\xF6lt\u0151vel \xB7 utols\xF3 adat {t}",now:"most",s:"{n} mp-e",m:"{n} perce",h:"{h} \xF3 {m} perce",limit_set:"Limit be\xE1ll\xEDtva",plan_set:"C\xE9lid\u0151 be\xE1ll\xEDtva",details:"R\xE9szletek",less:"Kevesebb",plug_in:"Csatlakoztasd az aut\xF3t",view:"Elrendez\xE9s",compact:"Kompakt",full:"Teljes",band_short:"S\xE1v",limit_short:"Limit",plan_short:"K\xE9sz",nothing_flows:"Nincs energia\xE1raml\xE1s",manual:"k\xE9zi",cap:"max",min_short:"perc",self:"\xF6nell\xE1t\xE1s",pv_long:"Napelem",house_tot:"H\xE1z \xF6sszesen",grid_in:"H\xE1l\xF3zatb\xF3l",bat_chg:"Akku t\xF6lt\xE9s",bat_dis:"Akku kis\xFCt\xE9s",ev_own:"{n} % saj\xE1t"}};function rt(n){return(n?.locale?.language||n?.language||"en").startsWith("hu")?"hu":"en"}function os(n,s){let t={},e=Object.values(n.entities||{});for(let i of Object.keys(ot)){let r=s.entities?.[i];if(r){t[i]=r;continue}if(!s.device_id)continue;let[a,l]=ot[i],o=e.find(h=>h.device_id===s.device_id&&h.platform==="dabstracter"&&h.translation_key===l&&h.entity_id.startsWith(a+"."));o&&(t[i]=o.entity_id)}return t}function Ce(n){return Object.values(n.entities||{}).find(t=>t.platform==="dabstracter"&&t.device_id&&t.translation_key==="ev_status")?.device_id}var y=n=>{if(!n)return null;let s=Number(n.state);return Number.isFinite(s)&&n.state!==""?s:null};function nt(n,s){return Math.abs(n)>=1e3?`${(n/1e3).toLocaleString(s,{minimumFractionDigits:1,maximumFractionDigits:1})} kW`:`${Math.round(n)} W`}function ze(n,s,t=1){return`${n.toLocaleString(s,{maximumFractionDigits:t})} kWh`}function ls(){try{let n=localStorage.getItem(Te);return n==="bar"||n==="diagram"?n:null}catch{return null}}function cs(n){try{localStorage.setItem(Te,n)}catch{}}var Re="dabstracter-details-open";function ds(){try{return localStorage.getItem(Re)==="1"}catch{return!1}}function hs(n){try{localStorage.setItem(Re,n?"1":"0")}catch{}}var at=class extends S{constructor(){super(...arguments);this._pendingA=null;this._busy="";this._more=!1;this._view="bar";this._planKwh=null;this._planTime=null;this._link=null;this._tick=0;this._open=!1;this._aTimer=0;this._clock=0;this._ents={};this._linkAt=0}static getConfigElement(){return document.createElement("dabstracter-charger-card-editor")}static getStubConfig(t){return{device_id:Ce(t)}}setConfig(t){if(!t)throw new Error("Invalid configuration");this._config={show_band:!0,show_flow:!0,show_stats:!0,show_limits:!0,...t},this._view=ls()??t.flow_view??"bar",this._open=ds()}getCardSize(){return this._config?.view==="full"?9:this._open?8:4}getGridOptions(){return{columns:12,min_columns:6,rows:"auto"}}connectedCallback(){super.connectedCallback(),this._clock=window.setInterval(()=>{this._tick++,this._fetchLink()},5e3)}disconnectedCallback(){super.disconnectedCallback(),clearInterval(this._clock)}willUpdate(t){if((t.has("hass")||t.has("_config"))&&this.hass&&this._config){let e=this._config.device_id||this._config.entities?this._config:{...this._config,device_id:Ce(this.hass)};this._ents=os(this.hass,e);let i=this._ents.status;this._deviceId=e.device_id||(i?this.hass.entities?.[i]?.device_id:void 0),this._linkAt||this._fetchLink()}}async _fetchLink(){if(!(!this.hass?.connection||!this._deviceId||Date.now()-this._linkAt<9e3)){this._linkAt=Date.now();try{let t=await this.hass.connection.sendMessagePromise({type:"dabstracter/status",device_id:this._deviceId});this._link={ok:!!t.ok,last:t.last_update?Date.parse(t.last_update):null}}catch{this._link=null}}}t(t,e={}){let i=rt(this.hass),r=Ct[i][t]??Ct.en[t]??t;for(let[a,l]of Object.entries(e))r=r.replace(`{${a}}`,String(l));return r}s(t){let e=this._ents[t];return e?this.hass?.states[e]:void 0}_ago(t){let e=Math.max(0,Math.round((Date.now()-t)/1e3));return e<3?this.t("now"):e<60?this.t("s",{n:e}):e<3600?this.t("m",{n:Math.floor(e/60)}):this.t("h",{h:Math.floor(e/3600),m:Math.floor(e%3600/60)})}_dur(t){let e=Math.floor(t/3600),i=Math.floor(t%3600/60),r=rt(this.hass)==="hu";return e?`${e} ${r?"\xF3":"h"} ${i} ${this.t("min_short")}`:`${i} ${this.t("min_short")}`}async _call(t,e,i,r,a){if(!this.hass)return!1;this._busy=r;try{return await this.hass.callService(t,e,i),a&&this._toast(a),!0}catch(l){return this._toast(l?.message||String(l)),!1}finally{this._busy=""}}_toast(t){this.dispatchEvent(new CustomEvent("hass-notification",{detail:{message:t},bubbles:!0,composed:!0}))}_press(t){let e=this._ents[t];if(e){if(navigator.vibrate)try{navigator.vibrate(20)}catch{}this._call("button","press",{entity_id:e},t)}}_mode(t){let e=this._ents.mode;e&&this._call("select","select_option",{entity_id:e,option:t},"mode:"+t)}_setA(t){let e=this.s("amps");if(!e)return;let i=Number(e.attributes.min??6),r=Number(e.attributes.max??32);this._pendingA=Math.max(i,Math.min(r,Math.round(t))),clearTimeout(this._aTimer),this._aTimer=window.setTimeout(async()=>{let a=this._pendingA;a!=null&&(await this._call("number","set_value",{entity_id:e.entity_id,value:a},"amps"),this._pendingA=null)},900)}_step(t){let e=this.s("amps");e&&this._setA((this._pendingA??y(e)??Number(e.attributes.min??6))+t)}_setLimit(t,e){this._deviceId&&this._call("dabstracter","set_limit",{device_id:this._deviceId,type:t,value:e},`lim:${t}:${e}`,this.t("limit_set"))}_clearLimit(){this._deviceId&&this._call("dabstracter","set_limit",{device_id:this._deviceId,clear:!0},"lim:clear")}async _setPlan(){if(!this._deviceId||this._planKwh==null||!this._planTime)return;await this._call("dabstracter","set_plan",{device_id:this._deviceId,type:"kwh",value:this._planKwh,time:this._planTime},"plan:set",this.t("plan_set"))&&(this._planKwh=null,this._planTime=null)}_cancelPlan(){this._deviceId&&this._call("dabstracter","set_plan",{device_id:this._deviceId,cancel:!0},"plan:cancel")}_setView(t){this._view=t,cs(t)}_unit(t){return t==="soc"?" %":t==="km"?" km":" kWh"}render(){if(!this.hass||!this._config)return c;let t=this.s("status");if(!t)return d`<ha-card><div class="msg">${this.t("missing")}</div></ha-card>`;let e=this.hass.locale?.language||"en",i=t.state==="unavailable",r=t.state,a=r==="charging"||r==="charging_vent"?"chg":["cp_pe_short","rcmu_fault","diode_short","over_dlb","fault"].includes(r)?"flt":r==="stopped"?"stp":["connected","connected_b2","init"].includes(r)?"con":"",l=a==="chg",o=i?this.t("unavailable"):this.hass.formatEntityState?.(t)??r,h=this.s("mode"),u=it.findIndex(([A])=>A===h?.state),m=y(this.s("power")),[g,p]=m==null?["\u2014",""]:nt(m,e).split(" "),f=[],w=y(this.s("current"));l&&w!=null&&f.push(`${w.toLocaleString(e,{maximumFractionDigits:1})} A`);let v=this.s("session"),x=y(v);if(x!=null&&x>0){f.push(ze(x,e,2));let A=Number(v?.attributes.duration_s);A>0&&f.push(this._dur(A));let R=v?.attributes.cost;R!=null&&Number.isFinite(Number(R))&&f.push(`${Math.round(Number(R)).toLocaleString(e)} Ft`)}let _=[],M=this.s("limit"),I=this.s("plan");return M?.state==="on"&&_.push(`${this.t("limit")}: ${this._limitText(M.attributes,e)}`),I?.state==="on"&&_.push(`${this.t("plan")}: ${this._planText(I.attributes)}`),this._config.view!=="full"?this._compact({loc:e,unavailable:i,cls:a,charging:l,stText:o,modeSt:h,modeIdx:u,pw:m,pv:g,pu:p,sub:f,st:r}):d`<ha-card>
      ${this._config.title?d`<div class="title">${this._config.title}</div>`:c}
      <div class="hero">
        <div class="hst"><span class="hdot ${i?"flt":a}"></span><span>${o}</span>
          ${u>=0?d`<span class="hmode">${it[u][1]}</span>`:c}</div>
        <div class="hpow">${g}<small>${p}</small></div>
        <div class="hsub">${f.join(" \xB7 ")}</div>
        ${_.length?d`<div class="hsub">${_.join(" \xB7 ")}</div>`:c}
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
        <div class="segm">${it.map(([A,R])=>d`<button class="${h.state===A?"on":""} ${this._busy==="mode:"+A?"busy":""}"
          ?disabled=${i||!!this._busy} @click=${()=>this._mode(A)}>${R}</button>`)}</div>
        ${u>=0?d`<p class="desc">${this.t("mode_d"+u)}</p>`:c}
      </div>`:c}

      ${this._amps(i,u===0)}
      ${this._config.show_limits!==!1?this._limits(i,e):c}
      ${this._config.show_band!==!1?this._band(e):c}
      ${this._config.show_stats!==!1?this._stats(e):c}
      ${this._config.show_flow!==!1?this._flow(e,m):c}
      ${this._footer()}
    </ha-card>`}_limitText(t,e){let i=`${t.value}${this._unit(t.type)}`;return t.remainWh!=null&&(i+=` \xB7 ${ze(t.remainWh/1e3,e)} ${this.t("left")}`),i}_planText(t){let e=`${t.value}${this._unit(t.type)}`;return t.deadlineHm&&(e+=` \xB7 ${t.deadlineHm}`),t.etaHm&&(e+=` \xB7 ${this.t("eta")} ${t.etaHm}`),e}_amps(t,e){let i=this.s("amps");if(!i)return c;let r=Number(i.attributes.min??6),a=Number(i.attributes.max??32),l=this._pendingA??y(i);return d`<div class="sec">
      <div class="h2">${this.t(e?"cur_man":"cur_cap")}</div>
      <div class="amp">
        <button class="step" ?disabled=${t} @click=${()=>this._step(-1)} aria-label="−1 A">−</button>
        <div class="aval ${this._pendingA!=null?"dirty":""}">${l??"\u2014"}<small>A</small></div>
        <button class="step" ?disabled=${t} @click=${()=>this._step(1)} aria-label="+1 A">+</button>
      </div>
      <input class="range" type="range" min=${r} max=${a} step="1" .value=${String(l??r)} ?disabled=${t}
        aria-label=${this.t(e?"cur_man":"cur_cap")} @input=${o=>this._setA(Number(o.target.value))} />
      <div class="arange"><span>${r} A</span><span>${a} A</span></div>
    </div>`}_limits(t,e){let i=this.s("limit"),r=this.s("plan");if(!i&&!r)return c;let a=t||!!this._busy||!this._deviceId,l=i?.state==="on",o=r?.state==="on";return d`
      ${i?d`<details class="sec fold">
        <summary><span>${this.t("limit")}</span><span class="fs ${l?"act":""}">${l?this._limitText(i.attributes,e):this.t("none")}</span></summary>
        <div class="chips">${ns.map(([h,u])=>{let m=l&&i.attributes.type===h&&Number(i.attributes.value)===u;return d`<button class="chip ${m?"on":""} ${this._busy===`lim:${h}:${u}`?"busy":""}" ?disabled=${a}
            @click=${()=>this._setLimit(h,u)}>${u}${this._unit(h)}</button>`})}</div>
        ${l?d`<button class="btn wide ${this._busy==="lim:clear"?"busy":""}" ?disabled=${a} @click=${this._clearLimit}>${this.t("clear")}</button>`:c}
      </details>`:c}
      ${r?d`<details class="sec fold">
        <summary><span>${this.t("plan")}</span><span class="fs ${o?"act":""}">${o?this._planText(r.attributes):this.t("none")}</span></summary>
        <div class="lbl">${this.t("how_much")}</div>
        <div class="chips">${rs.map(h=>d`<button class="chip ${this._planKwh===h?"on":""}" ?disabled=${a}
          @click=${()=>this._planKwh=h}>${h} kWh</button>`)}</div>
        <div class="lbl">${this.t("by_when")}</div>
        <div class="chips">${as.map(h=>d`<button class="chip ${this._planTime===h?"on":""}" ?disabled=${a}
          @click=${()=>this._planTime=h}>${h}</button>`)}</div>
        <div class="row2">
          <button class="btn prim ${this._busy==="plan:set"?"busy":""}" ?disabled=${a||this._planKwh==null||!this._planTime}
            @click=${this._setPlan}>${this.t("set")}</button>
          ${o?d`<button class="btn ${this._busy==="plan:cancel"?"busy":""}" ?disabled=${a} @click=${this._cancelPlan}>${this.t("cancel")}</button>`:c}
        </div>
      </details>`:c}`}_band(t){let e=this.s("band"),i=y(this.s("band_limit")),r=y(e);if(r==null||!i)return c;let a=e.attributes;return d`<div class="sec">${yt({usedKwh:r,limitKwh:i,monthly:a.monthly,partial:a.partial,tier:a.tier,price:y(this.s("price"))},rt(this.hass),t)}</div>`}_stats(t){let e=["today","month","total"].map(i=>[i,y(this.s(i))]).filter(([,i])=>i!=null);return e.length?d`<div class="sec stats">${e.map(([i,r])=>d`<div class="st">
      <span>${this.t(i)}</span><b>${r.toLocaleString(t,{maximumFractionDigits:i==="total"?0:1})}<small> kWh</small></b></div>`)}</div>`:c}_flow(t,e){let i=y(this.s("pv")),r=y(this.s("grid")),a=y(this.s("house")),l=y(this.s("battery"));if(i==null&&r==null)return c;let o=rt(this.hass),h=!!(this._link&&!this._link.ok),u={grid:r,pv:i,bat:l,soc:y(this.s("soc")),ev:e??0,house:a},{src:m,dst:g}=Vt(u,o),p=(f,w)=>d`<div class="lg"><div class="lgh"><b>${f}</b><b>${nt(w.reduce((v,x)=>v+x.w,0),t)}</b></div>
      ${w.map(v=>d`<div class="lgi"><span><i style="background:${v.c}"></i>${v.label}</span><b>${nt(v.w,t)}</b></div>`)}</div>`;return d`<div class="sec">
      <div class="flh"><div class="h2">${this.t("flow")}</div>${_t(this._view,o,f=>this._setView(f))}</div>
      ${this._view==="diagram"?bt(u,this._day(),o,t,h):wt(u,o,t,y(this.s("price")),h)}
      <div class="lgs">${p(this.t("sources"),m)}${p(this.t("loads"),g)}</div>
    </div>`}_day(){let t=y(this.s("today")),e=t!=null?t*1e3:null,i=this.hass?$e(this.hass):null;return e==null&&!i?null:{ev:e,gridIn:i?.gridIn,gridOut:i?.gridOut,houseNoEv:i?.house!=null&&e!=null?Math.max(0,i.house-e):null}}_compact(t){let{loc:e,unavailable:i,cls:r,charging:a,stText:l,modeSt:o,modeIdx:h,pv:u,pu:m}=t,g=t.sub.length?t.sub:t.st==="ready"&&!i?[this.t("plug_in")]:[],p=a?"stop":"start",f=this.s("amps"),w=this._pendingA??y(f),v=this._link&&!this._link.ok;return d`<ha-card class="cmp ${r}">
      ${this._config.title?d`<div class="title">${this._config.title}</div>`:c}
      <div class="ch">
        <div class="cs">
          <span class="hdot ${i?"flt":r}"></span><span class="cst">${l}</span>
          ${h>=0?d`<span class="hmode">${it[h][1]}</span>`:c}
        </div>
        <div class="cpw ${g.length?"two":""}">${u}<small>${m}</small></div>
        ${g.length?d`<div class="csub">${g.map(x=>d`<span>${x}</span>`)}</div>`:c}
      </div>
      ${this._rail(e,t.pw,a)}
      <div class="cact">
        <button class="cbtn ${p} ${this._busy===p?"busy":""}" ?disabled=${i||!this._ents[p]||!!this._busy}
          @click=${()=>this._press(p)}>${this.t(p)}</button>
        ${f?d`<div class="camp ${this._pendingA!=null?"dirty":""}">
          <button ?disabled=${i} @click=${()=>this._step(-1)} aria-label="−1 A">−</button>
          <div class="cav"><b>${w??"\u2014"}<small>A</small></b><span>${this.t(h===0?"manual":"cap")}</span></div>
          <button ?disabled=${i} @click=${()=>this._step(1)} aria-label="+1 A">+</button>
        </div>`:c}
      </div>
      ${o?d`<div class="segm cseg">${it.map(([x,_])=>d`<button class="${o.state===x?"on":""} ${this._busy==="mode:"+x?"busy":""}"
        ?disabled=${i||!!this._busy} @click=${()=>this._mode(x)}>${_}</button>`)}</div>`:c}
      <button class="cmore" aria-expanded=${this._open?"true":"false"} @click=${()=>{this._open=!this._open,hs(this._open)}}>
        ${this.t(this._open?"less":"details")}<span class="chev ${this._open?"up":""}"></span></button>
      ${this._open?d`<div class="cdet">
        ${f?this._slider(i,h===0):c}
        ${this._config.show_limits!==!1?this._limits(i,e):c}
        ${this._config.show_band!==!1?this._band(e):c}
        ${this._config.show_stats!==!1?this._stats(e):c}
        ${this._config.show_flow!==!1?this._flow(e,t.pw):c}
        ${this._ents.cpwake?d`<div class="sec"><button class="btn wide" ?disabled=${i||!!this._busy}
          @click=${()=>this._press("cpwake")}>${this.t("cpwake")}</button></div>`:c}
        ${this._footer()}
      </div>`:v?this._footer():c}
    </ha-card>`}_rail(t,e,i){let r=y(this.s("pv")),a=y(this.s("grid")),l=y(this.s("battery")),o=[];r&&r>0&&o.push({w:r,c:b.pv,label:this.t("pv")}),a&&a>0&&o.push({w:a,c:b.grid,label:this.t("grid")}),l&&l>0&&o.push({w:l,c:b.bat,label:this.t("battery")});let h=r!=null||a!=null,u=o.reduce((_,M)=>_+M.w,0),m=[...o].sort((_,M)=>M.w-_.w)[0],g=a!=null&&a<-20?-a:0,p=[],f=y(this.s("band")),w=y(this.s("band_limit"));if(this._config.show_band!==!1&&f!=null&&w){let _=f/w*100;p.push(d`<span class="pill" style="--pc:${tt(_)}">${this.t("band_short")} ${Math.round(_)} %</span>`)}let v=this.s("limit"),x=this.s("plan");return v?.state==="on"&&p.push(d`<span class="pill" style="--pc:${b.ev}">${this.t("limit_short")} ${v.attributes.value}${this._unit(v.attributes.type)}</span>`),x?.state==="on"&&x.attributes.deadlineHm&&p.push(d`<span class="pill" style="--pc:${b.ev}">${this.t("plan_short")} ${x.attributes.deadlineHm}</span>`),!h&&!p.length?c:d`<div class="rail">
      ${h?d`<div class="rbar ${i&&(e??0)>0?"live":""}">${o.map(_=>d`<i style="flex:${_.w/Math.max(u,1)};background:${_.c}"></i>`)}</div>`:c}
      <div class="rtx">
        <span class="rsrc">${h?m?d`${o.map(_=>d`<span><i style="background:${_.c}"></i>${_.label} ${nt(_.w,t)}</span>`)}`:this.t("nothing_flows"):""}${g?d`<span><i style="background:${b.exp}"></i>${this.t("export")} ${nt(g,t)}</span>`:c}</span>
        ${p.length?d`<span class="pills">${p}</span>`:c}
      </div>
    </div>`}_slider(t,e){let i=this.s("amps");if(!i)return c;let r=Number(i.attributes.min??6),a=Number(i.attributes.max??32),l=this._pendingA??y(i);return d`<div class="sec">
      <div class="h2">${this.t(e?"cur_man":"cur_cap")}</div>
      <input class="range" type="range" min=${r} max=${a} step="1" .value=${String(l??r)} ?disabled=${t}
        aria-label=${this.t(e?"cur_man":"cur_cap")} @input=${o=>this._setA(Number(o.target.value))} />
      <div class="arange"><span>${r} A</span><span>${a} A</span></div>
    </div>`}_footer(){if(this._tick,!this._link||this._link.last==null)return c;let t=this._ago(this._link.last);return this._link.ok?d`<div class="foot">${this.t("updated",{t})}</div>`:d`<div class="foot err">${this.t("offline",{t})}</div>`}};at.properties={hass:{attribute:!1},_config:{state:!0},_pendingA:{state:!0},_busy:{state:!0},_more:{state:!0},_view:{state:!0},_planKwh:{state:!0},_planTime:{state:!0},_link:{state:!0},_tick:{state:!0},_open:{state:!0}},at.styles=[k(ft),k(vt),k(xt),k($t),K`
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
    .lgs { display: grid; grid-template-columns: 1fr 1fr; gap: 4px 16px; margin-top: 10px; font-size: .82rem; }
    .lgh { display: flex; justify-content: space-between; border-bottom: 1px solid var(--divider-color); padding-bottom: 3px; }
    .lgi { display: flex; justify-content: space-between; gap: 6px; padding: 4px 0; border-bottom: 1px solid var(--divider-color); font-variant-numeric: tabular-nums; }
    .lgi b { white-space: nowrap; }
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
  `];var Et=class extends S{constructor(){super(...arguments);this._label=t=>["device_id","title","view","show_band","show_flow","show_stats","show_limits","flow_view"].includes(t.name)?this.t(t.name==="device_id"?"device":t.name):`${t.name} (${ot[t.name]?.join(".")??""})`}setConfig(t){this._config=t}t(t){let e=rt(this.hass);return Ct[e][t]??Ct.en[t]??t}get _schema(){return[{name:"device_id",selector:{device:{integration:"dabstracter"}}},{name:"title",selector:{text:{}}},{name:"view",selector:{select:{mode:"list",options:[{value:"compact",label:this.t("compact")},{value:"full",label:this.t("full")}]}}},{type:"grid",name:"",schema:[{name:"show_limits",selector:{boolean:{}}},{name:"show_band",selector:{boolean:{}}},{name:"show_stats",selector:{boolean:{}}},{name:"show_flow",selector:{boolean:{}}}]},{name:"flow_view",selector:{select:{mode:"dropdown",options:[{value:"bar",label:this.t("bar")},{value:"diagram",label:this.t("diagram")}]}}},{type:"expandable",name:"entities",title:this.t("entities"),schema:Object.keys(ot).map(t=>({name:t,selector:{entity:{domain:ot[t][0]}}}))}]}render(){if(!this.hass||!this._config)return c;let t={view:"compact",show_band:!0,show_flow:!0,show_stats:!0,show_limits:!0,flow_view:"bar",...this._config};return d`<ha-form .hass=${this.hass} .data=${t} .schema=${this._schema} .computeLabel=${this._label}
      @value-changed=${this._changed}></ha-form>`}_changed(t){let e={...t.detail.value};if(e.entities){let i=Object.fromEntries(Object.entries(e.entities).filter(([,r])=>!!r));Object.keys(i).length?e.entities=i:delete e.entities}e.title||delete e.title,this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:e},bubbles:!0,composed:!0}))}};Et.properties={hass:{attribute:!1},_config:{state:!0}};customElements.get("dabstracter-charger-card")||customElements.define("dabstracter-charger-card",at);customElements.get("dabstracter-charger-card-editor")||customElements.define("dabstracter-charger-card-editor",Et);window.customCards=window.customCards||[];window.customCards.some(n=>n.type==="dabstracter-charger-card")||window.customCards.push({type:"dabstracter-charger-card",name:"DABSTRACTER charger",description:"START / STOP, mode, current, limit, target time, discount band and energy flow for the DABSTRACTER EVSE",preview:!0,documentationURL:"https://github.com/dabstracter/dabstracter-evse-ha"});console.info(`%c DABSTRACTER-CHARGER-CARD %c ${is} `,"background:#10b981;color:#04150f;font-weight:700","");export{os as resolveEntities};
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
