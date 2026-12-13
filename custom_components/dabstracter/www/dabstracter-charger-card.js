var dt=globalThis,ht=dt.ShadowRoot&&(dt.ShadyCSS===void 0||dt.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,yt=Symbol(),Dt=new WeakMap,K=class{constructor(s,t,e){if(this._$cssResult$=!0,e!==yt)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=s,this.t=t}get styleSheet(){let s=this.o,t=this.t;if(ht&&s===void 0){let e=t!==void 0&&t.length===1;e&&(s=Dt.get(t)),s===void 0&&((this.o=s=new CSSStyleSheet).replaceSync(this.cssText),e&&Dt.set(t,s))}return s}toString(){return this.cssText}},M=a=>new K(typeof a=="string"?a:a+"",void 0,yt),G=(a,...s)=>{let t=a.length===1?a[0]:s.reduce((e,i,r)=>e+(n=>{if(n._$cssResult$===!0)return n.cssText;if(typeof n=="number")return n;throw Error("Value passed to 'css' function must be a 'css' function result: "+n+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+a[r+1],a[0]);return new K(t,a,yt)},Ut=(a,s)=>{if(ht)a.adoptedStyleSheets=s.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(let t of s){let e=document.createElement("style"),i=dt.litNonce;i!==void 0&&e.setAttribute("nonce",i),e.textContent=t.cssText,a.appendChild(e)}},kt=ht?a=>a:a=>a instanceof CSSStyleSheet?(s=>{let t="";for(let e of s.cssRules)t+=e.cssText;return M(t)})(a):a;var{is:ge,defineProperty:fe,getOwnPropertyDescriptor:be,getOwnPropertyNames:ve,getOwnPropertySymbols:_e,getPrototypeOf:$e}=Object,pt=globalThis,jt=pt.trustedTypes,xe=jt?jt.emptyScript:"",we=pt.reactiveElementPolyfillSupport,q=(a,s)=>a,At={toAttribute(a,s){switch(s){case Boolean:a=a?xe:null;break;case Object:case Array:a=a==null?a:JSON.stringify(a)}return a},fromAttribute(a,s){let t=a;switch(s){case Boolean:t=a!==null;break;case Number:t=a===null?null:Number(a);break;case Object:case Array:try{t=JSON.parse(a)}catch{t=null}}return t}},Vt=(a,s)=>!ge(a,s),Bt={attribute:!0,type:String,converter:At,reflect:!1,useDefault:!1,hasChanged:Vt};Symbol.metadata??=Symbol("metadata"),pt.litPropertyMetadata??=new WeakMap;var R=class extends HTMLElement{static addInitializer(s){this._$Ei(),(this.l??=[]).push(s)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(s,t=Bt){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(s)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(s,t),!t.noAccessor){let e=Symbol(),i=this.getPropertyDescriptor(s,e,t);i!==void 0&&fe(this.prototype,s,i)}}static getPropertyDescriptor(s,t,e){let{get:i,set:r}=be(this.prototype,s)??{get(){return this[t]},set(n){this[t]=n}};return{get:i,set(n){let l=i?.call(this);r?.call(this,n),this.requestUpdate(s,l,e)},configurable:!0,enumerable:!0}}static getPropertyOptions(s){return this.elementProperties.get(s)??Bt}static _$Ei(){if(this.hasOwnProperty(q("elementProperties")))return;let s=$e(this);s.finalize(),s.l!==void 0&&(this.l=[...s.l]),this.elementProperties=new Map(s.elementProperties)}static finalize(){if(this.hasOwnProperty(q("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(q("properties"))){let t=this.properties,e=[...ve(t),..._e(t)];for(let i of e)this.createProperty(i,t[i])}let s=this[Symbol.metadata];if(s!==null){let t=litPropertyMetadata.get(s);if(t!==void 0)for(let[e,i]of t)this.elementProperties.set(e,i)}this._$Eh=new Map;for(let[t,e]of this.elementProperties){let i=this._$Eu(t,e);i!==void 0&&this._$Eh.set(i,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(s){let t=[];if(Array.isArray(s)){let e=new Set(s.flat(1/0).reverse());for(let i of e)t.unshift(kt(i))}else s!==void 0&&t.push(kt(s));return t}static _$Eu(s,t){let e=t.attribute;return e===!1?void 0:typeof e=="string"?e:typeof s=="string"?s.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(s=>this.enableUpdating=s),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(s=>s(this))}addController(s){(this._$EO??=new Set).add(s),this.renderRoot!==void 0&&this.isConnected&&s.hostConnected?.()}removeController(s){this._$EO?.delete(s)}_$E_(){let s=new Map,t=this.constructor.elementProperties;for(let e of t.keys())this.hasOwnProperty(e)&&(s.set(e,this[e]),delete this[e]);s.size>0&&(this._$Ep=s)}createRenderRoot(){let s=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Ut(s,this.constructor.elementStyles),s}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(s=>s.hostConnected?.())}enableUpdating(s){}disconnectedCallback(){this._$EO?.forEach(s=>s.hostDisconnected?.())}attributeChangedCallback(s,t,e){this._$AK(s,e)}_$ET(s,t){let e=this.constructor.elementProperties.get(s),i=this.constructor._$Eu(s,e);if(i!==void 0&&e.reflect===!0){let r=(e.converter?.toAttribute!==void 0?e.converter:At).toAttribute(t,e.type);this._$Em=s,r==null?this.removeAttribute(i):this.setAttribute(i,r),this._$Em=null}}_$AK(s,t){let e=this.constructor,i=e._$Eh.get(s);if(i!==void 0&&this._$Em!==i){let r=e.getPropertyOptions(i),n=typeof r.converter=="function"?{fromAttribute:r.converter}:r.converter?.fromAttribute!==void 0?r.converter:At;this._$Em=i;let l=n.fromAttribute(t,r.type);this[i]=l??this._$Ej?.get(i)??l,this._$Em=null}}requestUpdate(s,t,e,i=!1,r){if(s!==void 0){let n=this.constructor;if(i===!1&&(r=this[s]),e??=n.getPropertyOptions(s),!((e.hasChanged??Vt)(r,t)||e.useDefault&&e.reflect&&r===this._$Ej?.get(s)&&!this.hasAttribute(n._$Eu(s,e))))return;this.C(s,t,e)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(s,t,{useDefault:e,reflect:i,wrapped:r},n){e&&!(this._$Ej??=new Map).has(s)&&(this._$Ej.set(s,n??t??this[s]),r!==!0||n!==void 0)||(this._$AL.has(s)||(this.hasUpdated||e||(t=void 0),this._$AL.set(s,t)),i===!0&&this._$Em!==s&&(this._$Eq??=new Set).add(s))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}let s=this.scheduleUpdate();return s!=null&&await s,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[i,r]of this._$Ep)this[i]=r;this._$Ep=void 0}let e=this.constructor.elementProperties;if(e.size>0)for(let[i,r]of e){let{wrapped:n}=r,l=this[i];n!==!0||this._$AL.has(i)||l===void 0||this.C(i,void 0,r,l)}}let s=!1,t=this._$AL;try{s=this.shouldUpdate(t),s?(this.willUpdate(t),this._$EO?.forEach(e=>e.hostUpdate?.()),this.update(t)):this._$EM()}catch(e){throw s=!1,this._$EM(),e}s&&this._$AE(t)}willUpdate(s){}_$AE(s){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(s)),this.updated(s)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(s){return!0}update(s){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(s){}firstUpdated(s){}};R.elementStyles=[],R.shadowRootOptions={mode:"open"},R[q("elementProperties")]=new Map,R[q("finalized")]=new Map,we?.({ReactiveElement:R}),(pt.reactiveElementVersions??=[]).push("2.1.2");var Rt=globalThis,Ft=a=>a,ut=Rt.trustedTypes,Wt=ut?ut.createPolicy("lit-html",{createHTML:a=>a}):void 0,Xt="$lit$",N=`lit$${Math.random().toFixed(9).slice(2)}$`,Zt="?"+N,ye=`<${Zt}>`,U=document,J=()=>U.createComment(""),X=a=>a===null||typeof a!="object"&&typeof a!="function",Pt=Array.isArray,ke=a=>Pt(a)||typeof a?.[Symbol.iterator]=="function",St=`[ 	
\f\r]`,Y=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Kt=/-->/g,Gt=/>/g,I=RegExp(`>|${St}(?:([^\\s"'>=/]+)(${St}*=${St}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),qt=/'/g,Yt=/"/g,Qt=/^(?:script|style|textarea|title)$/i,Nt=a=>(s,...t)=>({_$litType$:a,strings:s,values:t}),d=Nt(1),H=Nt(2),Fe=Nt(3),P=Symbol.for("lit-noChange"),c=Symbol.for("lit-nothing"),Jt=new WeakMap,D=U.createTreeWalker(U,129);function te(a,s){if(!Pt(a)||!a.hasOwnProperty("raw"))throw Error("invalid template strings array");return Wt!==void 0?Wt.createHTML(s):s}var Ae=(a,s)=>{let t=a.length-1,e=[],i,r=s===2?"<svg>":s===3?"<math>":"",n=Y;for(let l=0;l<t;l++){let o=a[l],h,u,p=-1,f=0;for(;f<o.length&&(n.lastIndex=f,u=n.exec(o),u!==null);)f=n.lastIndex,n===Y?u[1]==="!--"?n=Kt:u[1]!==void 0?n=Gt:u[2]!==void 0?(Qt.test(u[2])&&(i=RegExp("</"+u[2],"g")),n=I):u[3]!==void 0&&(n=I):n===I?u[0]===">"?(n=i??Y,p=-1):u[1]===void 0?p=-2:(p=n.lastIndex-u[2].length,h=u[1],n=u[3]===void 0?I:u[3]==='"'?Yt:qt):n===Yt||n===qt?n=I:n===Kt||n===Gt?n=Y:(n=I,i=void 0);let g=n===I&&a[l+1].startsWith("/>")?" ":"";r+=n===Y?o+ye:p>=0?(e.push(h),o.slice(0,p)+Xt+o.slice(p)+N+g):o+N+(p===-2?l:g)}return[te(a,r+(a[t]||"<?>")+(s===2?"</svg>":s===3?"</math>":"")),e]},Z=class a{constructor({strings:s,_$litType$:t},e){let i;this.parts=[];let r=0,n=0,l=s.length-1,o=this.parts,[h,u]=Ae(s,t);if(this.el=a.createElement(h,e),D.currentNode=this.el.content,t===2||t===3){let p=this.el.content.firstChild;p.replaceWith(...p.childNodes)}for(;(i=D.nextNode())!==null&&o.length<l;){if(i.nodeType===1){if(i.hasAttributes())for(let p of i.getAttributeNames())if(p.endsWith(Xt)){let f=u[n++],g=i.getAttribute(p).split(N),_=/([.?@])?(.*)/.exec(f);o.push({type:1,index:r,name:_[2],strings:g,ctor:_[1]==="."?Mt:_[1]==="?"?Ct:_[1]==="@"?zt:V}),i.removeAttribute(p)}else p.startsWith(N)&&(o.push({type:6,index:r}),i.removeAttribute(p));if(Qt.test(i.tagName)){let p=i.textContent.split(N),f=p.length-1;if(f>0){i.textContent=ut?ut.emptyScript:"";for(let g=0;g<f;g++)i.append(p[g],J()),D.nextNode(),o.push({type:2,index:++r});i.append(p[f],J())}}}else if(i.nodeType===8)if(i.data===Zt)o.push({type:2,index:r});else{let p=-1;for(;(p=i.data.indexOf(N,p+1))!==-1;)o.push({type:7,index:r}),p+=N.length-1}r++}}static createElement(s,t){let e=U.createElement("template");return e.innerHTML=s,e}};function B(a,s,t=a,e){if(s===P)return s;let i=e!==void 0?t._$Co?.[e]:t._$Cl,r=X(s)?void 0:s._$litDirective$;return i?.constructor!==r&&(i?._$AO?.(!1),r===void 0?i=void 0:(i=new r(a),i._$AT(a,t,e)),e!==void 0?(t._$Co??=[])[e]=i:t._$Cl=i),i!==void 0&&(s=B(a,i._$AS(a,s.values),i,e)),s}var Et=class{constructor(s,t){this._$AV=[],this._$AN=void 0,this._$AD=s,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(s){let{el:{content:t},parts:e}=this._$AD,i=(s?.creationScope??U).importNode(t,!0);D.currentNode=i;let r=D.nextNode(),n=0,l=0,o=e[0];for(;o!==void 0;){if(n===o.index){let h;o.type===2?h=new Q(r,r.nextSibling,this,s):o.type===1?h=new o.ctor(r,o.name,o.strings,this,s):o.type===6&&(h=new Tt(r,this,s)),this._$AV.push(h),o=e[++l]}n!==o?.index&&(r=D.nextNode(),n++)}return D.currentNode=U,i}p(s){let t=0;for(let e of this._$AV)e!==void 0&&(e.strings!==void 0?(e._$AI(s,e,t),t+=e.strings.length-2):e._$AI(s[t])),t++}},Q=class a{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(s,t,e,i){this.type=2,this._$AH=c,this._$AN=void 0,this._$AA=s,this._$AB=t,this._$AM=e,this.options=i,this._$Cv=i?.isConnected??!0}get parentNode(){let s=this._$AA.parentNode,t=this._$AM;return t!==void 0&&s?.nodeType===11&&(s=t.parentNode),s}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(s,t=this){s=B(this,s,t),X(s)?s===c||s==null||s===""?(this._$AH!==c&&this._$AR(),this._$AH=c):s!==this._$AH&&s!==P&&this._(s):s._$litType$!==void 0?this.$(s):s.nodeType!==void 0?this.T(s):ke(s)?this.k(s):this._(s)}O(s){return this._$AA.parentNode.insertBefore(s,this._$AB)}T(s){this._$AH!==s&&(this._$AR(),this._$AH=this.O(s))}_(s){this._$AH!==c&&X(this._$AH)?this._$AA.nextSibling.data=s:this.T(U.createTextNode(s)),this._$AH=s}$(s){let{values:t,_$litType$:e}=s,i=typeof e=="number"?this._$AC(s):(e.el===void 0&&(e.el=Z.createElement(te(e.h,e.h[0]),this.options)),e);if(this._$AH?._$AD===i)this._$AH.p(t);else{let r=new Et(i,this),n=r.u(this.options);r.p(t),this.T(n),this._$AH=r}}_$AC(s){let t=Jt.get(s.strings);return t===void 0&&Jt.set(s.strings,t=new Z(s)),t}k(s){Pt(this._$AH)||(this._$AH=[],this._$AR());let t=this._$AH,e,i=0;for(let r of s)i===t.length?t.push(e=new a(this.O(J()),this.O(J()),this,this.options)):e=t[i],e._$AI(r),i++;i<t.length&&(this._$AR(e&&e._$AB.nextSibling,i),t.length=i)}_$AR(s=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);s!==this._$AB;){let e=Ft(s).nextSibling;Ft(s).remove(),s=e}}setConnected(s){this._$AM===void 0&&(this._$Cv=s,this._$AP?.(s))}},V=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(s,t,e,i,r){this.type=1,this._$AH=c,this._$AN=void 0,this.element=s,this.name=t,this._$AM=i,this.options=r,e.length>2||e[0]!==""||e[1]!==""?(this._$AH=Array(e.length-1).fill(new String),this.strings=e):this._$AH=c}_$AI(s,t=this,e,i){let r=this.strings,n=!1;if(r===void 0)s=B(this,s,t,0),n=!X(s)||s!==this._$AH&&s!==P,n&&(this._$AH=s);else{let l=s,o,h;for(s=r[0],o=0;o<r.length-1;o++)h=B(this,l[e+o],t,o),h===P&&(h=this._$AH[o]),n||=!X(h)||h!==this._$AH[o],h===c?s=c:s!==c&&(s+=(h??"")+r[o+1]),this._$AH[o]=h}n&&!i&&this.j(s)}j(s){s===c?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,s??"")}},Mt=class extends V{constructor(){super(...arguments),this.type=3}j(s){this.element[this.name]=s===c?void 0:s}},Ct=class extends V{constructor(){super(...arguments),this.type=4}j(s){this.element.toggleAttribute(this.name,!!s&&s!==c)}},zt=class extends V{constructor(s,t,e,i,r){super(s,t,e,i,r),this.type=5}_$AI(s,t=this){if((s=B(this,s,t,0)??c)===P)return;let e=this._$AH,i=s===c&&e!==c||s.capture!==e.capture||s.once!==e.once||s.passive!==e.passive,r=s!==c&&(e===c||i);i&&this.element.removeEventListener(this.name,this,e),r&&this.element.addEventListener(this.name,this,s),this._$AH=s}handleEvent(s){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,s):this._$AH.handleEvent(s)}},Tt=class{constructor(s,t,e){this.element=s,this.type=6,this._$AN=void 0,this._$AM=t,this.options=e}get _$AU(){return this._$AM._$AU}_$AI(s){B(this,s)}};var Se=Rt.litHtmlPolyfillSupport;Se?.(Z,Q),(Rt.litHtmlVersions??=[]).push("3.3.3");var ee=(a,s,t)=>{let e=t?.renderBefore??s,i=e._$litPart$;if(i===void 0){let r=t?.renderBefore??null;e._$litPart$=i=new Q(s.insertBefore(J(),r),r,void 0,t??{})}return i._$AI(a),i};var Ht=globalThis,C=class extends R{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let s=super.createRenderRoot();return this.renderOptions.renderBefore??=s.firstChild,s}update(s){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(s),this._$Do=ee(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return P}};C._$litElement$=!0,C.finalized=!0,Ht.litElementHydrateSupport?.({LitElement:C});var Ee=Ht.litElementPolyfillSupport;Ee?.({LitElement:C});(Ht.litElementVersions??=[]).push("4.2.2");var se={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},gt=a=>(...s)=>({_$litDirective$:a,values:s}),mt=class{constructor(s){}get _$AU(){return this._$AM._$AU}_$AT(s,t,e){this._$Ct=s,this._$AM=t,this._$Ci=e}_$AS(s,t){return this.update(s,t)}update(s,t){return this.render(...t)}};var j=class extends mt{constructor(s){if(super(s),this.it=c,s.type!==se.CHILD)throw Error(this.constructor.directiveName+"() can only be used in child bindings")}render(s){if(s===c||s==null)return this._t=void 0,this.it=s;if(s===P)return s;if(typeof s!="string")throw Error(this.constructor.directiveName+"() called with a non-string value");if(s===this.it)return this._t;this.it=s;let t=[s];return t.raw=t,this._t={_$litType$:this.constructor.resultType,strings:t,values:[]}}};j.directiveName="unsafeHTML",j.resultType=1;var ns=gt(j);var tt=class extends j{};tt.directiveName="unsafeSVG",tt.resultType=2;var Lt=gt(tt);var ie={sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2.500v2M12 19.500v2M2.500 12h2M19.500 12h2M5.300 5.300l1.400 1.400M17.300 17.300l1.400 1.400M5.300 18.700l1.400-1.400M17.300 6.700l1.400-1.400"/>',home:'<path d="M4 11l8-7 8 7"/><path d="M6 9.500V20h12V9.500M10 20v-6h4v6"/>',battery:'<rect x="3" y="7.5" width="16" height="9" rx="2"/><path d="M21 10.5v3M6.5 10.5v3M9.5 10.5v3"/>',"grid-power":'<path d="M8 21l4-18 4 18M6.5 8h11M5.5 13h13M9 21h6"/>',bolt:'<path d="M13 2.5L5.5 13H11l-1 8.5L17.500 11H12l1-8.500z"/>',chevron:'<path d="M9 5.5l6.5 6.5L9 18.5"/>',calendar:'<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M8 3v4M16 3v4"/>',receipt:'<path d="M6 3h12v18l-3-2-3 2-3-2-3 2V3z"/><path d="M9 8h6M9 12h6"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',tag:'<path d="M3.5 12.5V4h8.5l8.5 8.5-8.5 8.5-8.5-8.5z"/><circle cx="8" cy="8.5" r="1.2"/>',activity:'<path d="M3 12h4l2.5-6 5 12 2.5-6h4"/>',gauge:'<path d="M4.5 17a8 8 0 1 1 15 0"/><path d="M12 13l3.5-4"/><circle cx="12" cy="13.5" r="1"/>',alert:'<path d="M12 4l9 15.5H3L12 4z"/><path d="M12 10v4"/><path d="M12 17v.01" stroke-width="2.5"/>',"wifi-off":'<path d="M3.5 9.5a12 12 0 0 1 4.5-2.8M13 6.2a12 12 0 0 1 7.5 3.3M6.5 12.5a7.5 7.5 0 0 1 3-1.8M9.5 15.5a3 3 0 0 1 5 0M4 4l16 16"/>',car:'<path d="M4 16.500v-3.500l2-5h12l2 5v3.500M4 16.500h16M5.500 16.500v2.500M18.500 16.500v2.500M4.500 13h15"/>',charger:'<rect x="5" y="3" width="9" height="18" rx="2"/><path d="M8 7.5h3M9.5 11l-1.5 3h3l-1.5 3"/><path d="M14 9h2.5a2 2 0 0 1 2 2v5.5a1.5 1.5 0 0 0 3 0V8l-2-2.5"/>',plug:'<path d="M9 2.5v4.5M15 2.5v4.5M6 7h12v4a6 6 0 0 1-12 0V7zM12 17v4.5"/>',play:'<path d="M8 5.5v13l10-6.5-10-6.5z"/>',stop:'<rect x="6.5" y="6.5" width="11" height="11" rx="1.5"/>',flow:'<circle cx="5.5" cy="12" r="2.5"/><circle cx="18.5" cy="6" r="2.5"/><circle cx="18.5" cy="18" r="2.5"/><path d="M8 12h4l4-5M12 12l4 5"/>',chart:'<path d="M4 4v16h16"/><path d="M7 15l4-4 3 3 5-7"/>'};function L(a,s=""){return d`<svg class="ico ${s}" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${Lt(ie[a])}</svg>`}function re(a,s,t,e=14){return H`<svg class="ico" x=${s} y=${t} width=${e} height=${e} viewBox="0 0 24 24" aria-hidden="true">${Lt(ie[a])}</svg>`}var ft=`
  .ico { width: 1.2em; height: 1.2em; vertical-align: -0.22em; fill: none; stroke: currentColor; stroke-width: 1.5; stroke-linecap: round; stroke-linejoin: round; flex: 0 0 auto; }
  .ico.lg { width: 1.6em; height: 1.6em; }
`;var vt=["sources","today","month","price","phases","totals"],Ot={sources:"show",today:"show",month:"show",price:"details",phases:"details",totals:"hide"},A={pv:"#facc15",grid:"#3b82f6",house:"#2dd4bf",bat:"#22c55e",exp:"#38bdf8"},oe="dabstracter-p1-details-open",_t={en:{import:"From grid",export:"To grid",idle:"Balanced",pv:"Solar",house:"House",battery:"Battery",chg:"charging",dis:"discharging",phases:"Phases",total_in:"Imported total",total_out:"Exported total",tariff:"Tariff {n}",stale:"No meter data",unavailable:"P1 meter unavailable",missing:"Pick the DABSTRACTER P1 meter in the card editor.",device:"P1 meter",title:"Title",today:"Today",month:"This month",in:"Import",out:"Export",cost:"Cost",price:"Electricity price",low:"low price",high:"high price",band:"Discount band",details:"Details",less:"Less",sources:"Solar \xB7 house \xB7 battery",totals:"Lifetime totals",show_cost:"Show cost",show:"Show",hide:"Hide",fold:"Under Details",partial:"since the start of Home Assistant",updated:"Updated {t} ago",offline:"No connection to the meter \xB7 last data {t} ago",now:"just now",s:"{n} s",m:"{n} min",h:"{h} h {m} min"},hu:{import:"V\xE9telez\xE9s",export:"Bet\xE1pl\xE1l\xE1s",idle:"Egyens\xFAlyban",pv:"Napelem",house:"H\xE1z",battery:"Akku",chg:"t\xF6lt\xE9s",dis:"kis\xFCt\xE9s",phases:"F\xE1zisok",total_in:"V\xE9telezett \xF6sszesen",total_out:"Bet\xE1pl\xE1lt \xF6sszesen",tariff:"{n}. tarifa",stale:"Nincs m\xE9r\u0151-adat",unavailable:"A P1 m\xE9r\u0151 nem el\xE9rhet\u0151",missing:"V\xE1laszd ki a DABSTRACTER P1 m\xE9r\u0151t a k\xE1rtya-szerkeszt\u0151ben.",device:"P1 m\xE9r\u0151",title:"C\xEDm",today:"Ma",month:"E h\xF3nap",in:"V\xE9tel",out:"Bet\xE1p.",cost:"K\xF6lts\xE9g",price:"\xC1ram\xE1r",low:"kedvezm\xE9nyes \xE1r",high:"magas \xE1r",band:"Kedvezm\xE9nyes s\xE1v",details:"R\xE9szletek",less:"Kevesebb",sources:"Napelem \xB7 h\xE1z \xB7 akku",totals:"\xD6sszes\xEDt\u0151k (m\xE9r\u0151\xE1ll\xE1s)",show_cost:"K\xF6lts\xE9g mutat\xE1sa",show:"L\xE1tszik",hide:"Rejtve",fold:"R\xE9szletek alatt",partial:"a Home Assistant indul\xE1sa \xF3ta",updated:"Friss\xEDtve {t}",offline:"Nincs kapcsolat a m\xE9r\u0151vel \xB7 utols\xF3 adat {t}",now:"most",s:"{n} mp-e",m:"{n} perce",h:"{h} \xF3 {m} perce"}};function le(a){return(a?.locale?.language||a?.language||"en").startsWith("hu")?"hu":"en"}function Me(a,s,t,e,i){return Object.values(a.entities||{}).find(r=>r.device_id===s&&r.platform==="dabstracter"&&r.translation_key===e&&r.entity_id.startsWith(t+".")&&(!i||r.entity_id.endsWith(i)))?.entity_id}function ae(a){return Object.values(a.entities||{}).find(s=>s.platform==="dabstracter"&&s.translation_key==="meter_ok"&&s.device_id)?.device_id}var et=a=>{if(!a||a.state===""||a.state==="unknown"||a.state==="unavailable")return null;let s=Number(a.state);return Number.isFinite(s)?s:null};function F(a,s){return Math.abs(a)>=1e3?`${(a/1e3).toLocaleString(s,{minimumFractionDigits:1,maximumFractionDigits:1})} kW`:`${Math.round(a)} W`}function ne(a,s){return a.toLocaleString(s,{maximumFractionDigits:a>=100?0:1})}function Ce(){try{return localStorage.getItem(oe)==="1"}catch{return!1}}function ze(a){try{localStorage.setItem(oe,a?"1":"0")}catch{}}var st=class extends C{constructor(){super(...arguments);this._link=null;this._tick=0;this._open=!1;this._e={};this._ph=[];this._linkAt=0;this._clock=0}static getConfigElement(){return document.createElement("dabstracter-p1-card-editor")}static getStubConfig(t){return{device_id:ae(t)}}setConfig(t){if(!t)throw new Error("Invalid configuration");this._config={show_cost:!0,...t},this._open=Ce()}place(t){return this._config?.[t]??Ot[t]}getCardSize(){return this._open?7:4}getGridOptions(){return{columns:12,min_columns:6,rows:"auto"}}connectedCallback(){super.connectedCallback(),this._clock=window.setInterval(()=>{this._tick++,this._fetchLink()},5e3)}disconnectedCallback(){super.disconnectedCallback(),clearInterval(this._clock)}willUpdate(t){if((t.has("hass")||t.has("_config"))&&this.hass&&this._config){let e=this._config.device_id||ae(this.hass);if(this._deviceId=e,!e){this._e={},this._ph=[];return}let i=(r,n,l)=>Me(this.hass,e,r,n,l);this._e=Object.fromEntries(["grid_power","pv_power","house_power","battery_power","battery_soc","tariff","energy_import","energy_export","import_today","import_month","export_today","export_month","cost_today","cost_month","price"].map(r=>[r,i("sensor",r)])),this._e.ok=i("binary_sensor","meter_ok"),this._ph=[1,2,3].map(r=>({p:i("sensor","power_phase",`_l${r}`),a:i("sensor","current_phase",`_l${r}`),v:i("sensor","voltage_phase",`_l${r}`)})),this._linkAt||this._fetchLink()}}async _fetchLink(){if(!(!this.hass?.connection||!this._deviceId||Date.now()-this._linkAt<9e3)){this._linkAt=Date.now();try{let t=await this.hass.connection.sendMessagePromise({type:"dabstracter/status",device_id:this._deviceId});this._link={ok:!!t.ok,last:t.last_update?Date.parse(t.last_update):null}}catch{this._link=null}}}t(t,e={}){let i=_t[le(this.hass)][t]??_t.en[t]??t;for(let[r,n]of Object.entries(e))i=i.replace(`{${r}}`,String(n));return i}st(t){return t?this.hass?.states[t]:void 0}n(t){return et(this.st(this._e[t]))}_ago(t){let e=Math.max(0,Math.round((Date.now()-t)/1e3));return e<3?this.t("now"):e<60?this.t("s",{n:e}):e<3600?this.t("m",{n:Math.floor(e/60)}):this.t("h",{h:Math.floor(e/3600),m:Math.floor(e%3600/60)})}render(){if(!this.hass||!this._config)return c;let t=this.st(this._e.grid_power);if(!t)return d`<ha-card><div class="msg">${this.t("missing")}</div></ha-card>`;let e=this.hass.locale?.language||"en",i=t.state==="unavailable",r=this.st(this._e.ok),n=r?r.state==="on":!i,l=this.n("grid_power"),o=l==null?"":l>20?"imp":l<-20?"exp":"idle",[h,u]=l==null?["\u2014",""]:F(Math.abs(l),e).split(" "),p=i?this.t("unavailable"):n?o==="imp"?this.t("import"):o==="exp"?this.t("export"):this.t("idle"):this.t("stale"),f=this.n("tariff"),g={sources:()=>this._sources(e),today:()=>this._period("today",e),month:()=>this._period("month",e),price:()=>this._price(e),phases:()=>this._phases(e),totals:()=>this._totals(e)},_=vt.filter(b=>this.place(b)==="show").map(b=>g[b]()).filter(b=>b!==c),E=vt.filter(b=>this.place(b)==="details").map(b=>g[b]()).filter(b=>b!==c);return d`<ha-card class="${o}">
      ${this._config.title?d`<div class="title">${this._config.title}</div>`:c}
      <div class="hero">
        <div class="hst">
          <span class="dot ${i||!n?"flt":o}"></span><span>${p}</span>
          ${f!=null?d`<span class="chip">${this.t("tariff",{n:f})}</span>`:c}
        </div>
        <div class="hpow"><span class="arrow">${o==="imp"?"\u2193":o==="exp"?"\u2191":""}</span>${h}<small>${u}</small></div>
        ${this._gauge(l)}
      </div>
      ${_}
      ${E.length?d`
        <button class="more" aria-expanded=${this._open?"true":"false"}
          @click=${()=>{this._open=!this._open,ze(this._open)}}>
          ${this.t(this._open?"less":"details")}${L("chevron",this._open?"chev up":"chev")}</button>
        ${this._open?d`<div class="fold">${E}</div>`:c}`:c}
      ${this._footer()}
    </ha-card>`}_gauge(t){if(t==null)return c;let i=(this._ph.filter(n=>n.p||n.a||n.v).length||1)*230*16,r=Math.min(1,Math.abs(t)/i)*50;return d`<div class="gauge" aria-hidden="true">
      <i style="left:${t>0?50-r:50}%;width:${r}%;background:${t>0?A.grid:A.exp}"></i><b></b></div>`}_sources(t){let e=h=>!!this._e[h];if(!e("pv_power")&&!e("house_power")&&!e("battery_power")&&!e("battery_soc"))return c;let i=this.n("pv_power"),r=this.n("house_power"),n=this.n("battery_power"),l=this.n("battery_soc"),o=[];if(e("pv_power")&&o.push(this._tile("sun",this.t("pv"),i==null?"\u2014":F(i,t),A.pv,(i??0)>10)),e("house_power")&&o.push(this._tile("home",this.t("house"),r==null?"\u2014":F(r,t),A.house,(r??0)>10)),e("battery_power")||e("battery_soc")){let h=n==null||Math.abs(n)<10?"":n<0?this.t("chg"):this.t("dis");o.push(this._tile("battery",l!=null?`${Math.round(l)} %`:this.t("battery"),n==null?"\u2014":F(Math.abs(n),t),A.bat,Math.abs(n??0)>10,h,l))}return d`<div class="tiles">${o}</div>`}_tile(t,e,i,r,n,l="",o=null){return d`<div class="tile ${n?"on":""}" style="--c:${r}">
      <div class="tl">${L(t)}<span>${e}</span></div>
      <div class="tv">${i}</div>
      ${l?d`<div class="ts">${l}</div>`:c}
      ${o!=null?d`<div class="soc"><i style="width:${Math.max(0,Math.min(100,o))}%"></i></div>`:c}
    </div>`}_period(t,e){let i=this.n(`import_${t}`),r=this.n(`export_${t}`),n=this.n(`cost_${t}`);if(!this._e[`import_${t}`]&&!this._e[`export_${t}`])return c;let l=!!this.st(this._e[`export_${t}`])?.attributes.partial,o=this._config.show_cost!==!1&&!!this._e[`cost_${t}`];return d`<div class="per">
      <div class="ph2">${L(t==="today"?"clock":"calendar")}<span>${this.t(t)}</span></div>
      <div class="pcells ${o?"c3":"c2"}">
        <div class="pc"><span><i style="background:${A.grid}"></i>${this.t("in")}</span><b>${i==null?"\u2014":ne(i,e)}<small> kWh</small></b></div>
        <div class="pc" title=${l?this.t("partial"):""}><span><i style="background:${A.exp}"></i>${this.t("out")}${l?"*":""}</span>
          <b>${r==null?"\u2014":ne(r,e)}<small> kWh</small></b></div>
        ${o?d`<div class="pc"><span>${L("receipt")}${this.t("cost")}</span>
          <b>${n==null?"\u2014":Math.round(n).toLocaleString(e)}<small> Ft</small></b></div>`:c}
      </div>
      ${l?d`<div class="note">* ${this.t("out")} ${this.t("partial")}</div>`:c}
    </div>`}_price(t){let e=this.st(this._e.price),i=et(e);if(!e||i==null)return c;let r=e.attributes,n=Number(r.usedWh),l=Number(r.limitWh),o=l>0&&Number.isFinite(n)?n/l*100:null,h=o==null?A.grid:o>100?"#ef4444":o>=90?"#f97316":o>=75?"#eab308":"#10b981";return d`<div class="sec">
      <div class="prow">
        <span class="ph2">${L("tag")}<span>${this.t("price")}</span></span>
        <b>${i.toLocaleString(t,{maximumFractionDigits:1})}<small> Ft/kWh</small></b>
        ${r.tier?d`<span class="tier ${r.tier==="high"?"high":"low"}">${this.t(r.tier==="high"?"high":"low")}</span>`:c}
      </div>
      ${o!=null?d`<div class="band"><i style="width:${Math.min(100,o).toFixed(1)}%;background:${h}"></i></div>
        <div class="bs">${this.t("band")}: ${Math.round(n/1e3).toLocaleString(t)} / ${Math.round(l/1e3).toLocaleString(t)} kWh · ${Math.round(o)} %</div>`:c}
    </div>`}_phases(t){let e=this._ph.map((o,h)=>({i:h,w:et(this.st(o.p)),a:et(this.st(o.a)),v:et(this.st(o.v)),has:!!(o.p||o.a||o.v)})).filter(o=>o.has);if(!e.length)return c;let i=e.some(o=>o.w!=null),r=Math.max(230*16,...e.map(o=>Math.abs(o.w??0))),n=Math.max(16,...e.map(o=>o.a??0)),l=o=>`${o.toLocaleString(t,{maximumFractionDigits:1})} A`;return d`<div class="sec">
      <div class="ph2">${L("activity")}<span>${this.t("phases")}</span></div>
      ${e.map(o=>{let h=o.v!=null?`${Math.round(o.v)} V`:"";if(i){let p=o.w??0;return d`<div class="phr">
            <span class="phn">L${o.i+1}</span>
            <div class="phb"><i style="width:${Math.abs(p)/r*100}%;background:${p<0?A.exp:A.grid}"></i></div>
            <span class="phw">${o.w==null?"\u2014":`${p<0?"\u2191 ":""}${F(Math.abs(p),t)}`}</span>
            <span class="phm">${[o.a!=null?l(o.a):"",h].filter(Boolean).join(" \xB7 ")}</span>
          </div>`}let u=o.a!=null&&o.v!=null?`\u2248 ${F(o.a*o.v,t).replace("W","VA")}`:"";return d`<div class="phr">
          <span class="phn">L${o.i+1}</span>
          <div class="phb na"><i style="width:${(o.a??0)/n*100}%"></i></div>
          <span class="phw">${o.a==null?"\u2014":l(o.a)}</span>
          <span class="phm">${[h,u].filter(Boolean).join(" \xB7 ")}</span>
        </div>`})}
    </div>`}_totals(t){let e=this.n("energy_import"),i=this.n("energy_export");if(e==null&&i==null)return c;let r=n=>n==null?"\u2014":n.toLocaleString(t,{maximumFractionDigits:0});return d`<div class="sec tot">
      <div class="pc"><span><i style="background:${A.grid}"></i>${this.t("total_in")}</span><b>${r(e)}<small> kWh</small></b></div>
      <div class="pc"><span><i style="background:${A.exp}"></i>${this.t("total_out")}</span><b>${r(i)}<small> kWh</small></b></div>
    </div>`}_footer(){if(this._tick,!this._link||this._link.last==null)return c;let t=this._ago(this._link.last);return this._link.ok?this._open?d`<div class="foot">${this.t("updated",{t})}</div>`:c:d`<div class="foot err">${L("wifi-off")} ${this.t("offline",{t})}</div>`}};st.properties={hass:{attribute:!1},_config:{state:!0},_link:{state:!0},_tick:{state:!0},_open:{state:!0}},st.styles=[M(ft),G`
    :host { --dab-accent: var(--primary-color, #38bdf8); }
    ha-card { display: block; padding: 14px 16px 10px; overflow: hidden; position: relative; }
    ha-card::before { content: ""; position: absolute; inset: 0 0 auto 0; height: 96px; pointer-events: none; opacity: .5;
      background: radial-gradient(120% 100% at 50% 0%, color-mix(in srgb, var(--glow, transparent) 22%, transparent), transparent 70%); }
    ha-card.imp { --glow: ${M(A.grid)}; }
    ha-card.exp { --glow: ${M(A.exp)}; }
    .title { font-size: 1.05rem; font-weight: 700; margin-bottom: 6px; position: relative; }
    .msg { padding: 8px; color: var(--secondary-text-color); }
    .hero { text-align: center; position: relative; }
    .hst { display: flex; align-items: center; justify-content: center; gap: 8px; font-weight: 700; font-size: .95rem; flex-wrap: wrap; }
    .dot { width: 10px; height: 10px; border-radius: 50%; background: var(--secondary-text-color); flex: none; }
    .dot.imp { background: ${M(A.grid)}; }
    .dot.exp { background: ${M(A.exp)}; animation: pulse 1.8s infinite; }
    .dot.idle { background: #10b981; }
    .dot.flt { background: var(--error-color, #ef4444); }
    @keyframes pulse { 0% { box-shadow: 0 0 0 0 rgba(56,189,248,.6); } 70% { box-shadow: 0 0 0 9px rgba(56,189,248,0); } 100% { box-shadow: 0 0 0 0 rgba(56,189,248,0); } }
    .chip { font-size: .72rem; font-weight: 700; padding: 2px 8px; border-radius: 999px; border: 1px solid var(--divider-color); color: var(--secondary-text-color); }
    .hpow { font-size: 2.4rem; font-weight: 800; line-height: 1.1; margin-top: 2px; font-variant-numeric: tabular-nums; }
    .hpow small { font-size: 1.05rem; font-weight: 700; color: var(--secondary-text-color); margin-left: 4px; }
    .arrow { font-size: 1.5rem; margin-right: 6px; vertical-align: 6px; }
    ha-card.imp .arrow { color: ${M(A.grid)}; }
    ha-card.exp .arrow { color: ${M(A.exp)}; }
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
  `];var bt=class extends C{constructor(){super(...arguments);this._label=t=>this.t(t.name==="device_id"?"device":t.name)}setConfig(t){this._config=t}t(t){let e=le(this.hass);return _t[e][t]??_t.en[t]??t}get _schema(){let t=e=>({name:e,selector:{select:{mode:"dropdown",options:[{value:"show",label:this.t("show")},{value:"details",label:this.t("fold")},{value:"hide",label:this.t("hide")}]}}});return[{name:"device_id",selector:{device:{integration:"dabstracter"}}},{name:"title",selector:{text:{}}},...vt.map(t),{name:"show_cost",selector:{boolean:{}}}]}render(){if(!this.hass||!this._config)return c;let t={...Ot,show_cost:!0,...this._config};return d`<ha-form .hass=${this.hass} .data=${t} .schema=${this._schema} .computeLabel=${this._label}
      @value-changed=${this._changed}></ha-form>`}_changed(t){let e={...t.detail.value};e.title||delete e.title;for(let i of vt)e[i]===Ot[i]&&delete e[i];e.show_cost!==!1&&delete e.show_cost,this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:e},bubbles:!0,composed:!0}))}};bt.properties={hass:{attribute:!1},_config:{state:!0}};customElements.get("dabstracter-p1-card")||customElements.define("dabstracter-p1-card",st);customElements.get("dabstracter-p1-card-editor")||customElements.define("dabstracter-p1-card-editor",bt);window.customCards=window.customCards||[];window.customCards.some(a=>a.type==="dabstracter-p1-card")||window.customCards.push({type:"dabstracter-p1-card",name:"DABSTRACTER P1 meter",description:"Grid import / export now, today and this month, cost, solar, battery and phases from the DABSTRACTER P1 meter",preview:!0,documentationURL:"https://github.com/dabstracter/dabstracter-evse-ha"});var Te="0.4.3",at={status:["sensor","ev_status"],power:["sensor","charging_power"],current:["sensor","charging_current"],session:["sensor","session_energy"],mode:["select","mode"],amps:["number","max_current"],start:["button","start"],stop:["button","stop"],cpwake:["button","cpwake"],band:["sensor","band_used"],band_limit:["sensor","band_limit"],price:["sensor","price"],pv:["sensor","pv_power"],grid:["sensor","grid_power"],house:["sensor","house_power"],battery:["sensor","battery_power"],soc:["sensor","battery_soc"],charging:["binary_sensor","charging"],limit:["binary_sensor","limit_active"],plan:["binary_sensor","plan_active"],today:["sensor","today_energy"],month:["sensor","month_energy"],total:["sensor","total_energy"]},it=[["man","MAN"],["pv","PV"],["pv_eco","PV ECO"],["fast","FAST"]],Re=[["soc",80],["soc",90],["soc",100],["kwh",10],["kwh",20],["kwh",30]],Pe=[10,20,30],Ne=["06:00","07:00","08:00"],pe="dabstracter-flow-view",v={pv:"#facc15",grid:"#3b82f6",house:"#2dd4bf",bat:"#22c55e",ev:"#a78bfa",exp:"#38bdf8"},xt={en:{start:"START",stop:"STOP",mode:"Mode",cur_man:"Manual current",cur_cap:"Max current",band:"Discount band",low:"low price",high:"high price",flow:"Energy flow",sources:"In",loads:"Out",pv:"PV",grid:"Grid",battery:"Battery",house:"House",ev:"Car",export:"Export",charge:"Battery",unavailable:"Charger unavailable",missing:"Pick the DABSTRACTER device in the card editor.",cpwake:"Wake car (CP)",limit:"Charging limit",plan:"Target time",more:"More",over:"over the limit",device:"Charger",title:"Title",show_band:"Show discount band",show_flow:"Show energy flow",show_stats:"Show today / month / total",show_limits:"Show limit and target time",flow_view:"Energy flow view",entities:"Entities (optional overrides)",mode_d0:"Manual: fixed current, no solar control.",mode_d1:"Solar surplus only; stops when there is not enough.",mode_d2:"Solar surplus + minimum current from the grid.",mode_d3:"Fastest: the most the fuse allows.",none:"none",clear:"Clear limit",cancel:"Cancel",set:"Set",how_much:"How much",by_when:"Ready by",eta:"ETA",left:"left",today:"Today",month:"This month",total:"Total",bar:"Bar",diagram:"Diagram",updated:"Updated {t} ago",offline:"No connection to the charger \xB7 last data {t} ago",now:"just now",s:"{n} s",m:"{n} min",h:"{h} h {m} min",limit_set:"Limit set",plan_set:"Target time set",details:"Details",less:"Less",plug_in:"Plug in the car",view:"Layout",compact:"Compact",full:"Full",band_short:"Band",limit_short:"Limit",plan_short:"Ready by",nothing_flows:"No power flow",manual:"manual",cap:"max",min_short:"min",self:"self",pv_long:"Solar",house_tot:"House total",grid_in:"From grid",bat_chg:"Charging",bat_dis:"Discharging",ev_own:"{n} % own"},hu:{start:"START",stop:"STOP",mode:"\xDCzemm\xF3d",cur_man:"K\xE9zi \xE1ram",cur_cap:"Max. \xE1ram",band:"Kedvezm\xE9nyes s\xE1v",low:"kedvezm\xE9nyes \xE1r",high:"magas \xE1r",flow:"Energiafolyam",sources:"Be",loads:"Ki",pv:"PV",grid:"H\xE1l\xF3zat",battery:"Akku",house:"H\xE1z",ev:"Aut\xF3",export:"Bet\xE1pl\xE1l\xE1s",charge:"Akku",unavailable:"A t\xF6lt\u0151 nem el\xE9rhet\u0151",missing:"V\xE1laszd ki a DABSTRACTER eszk\xF6zt a k\xE1rtya-szerkeszt\u0151ben.",cpwake:"Aut\xF3 \xE9breszt\xE9se (CP)",limit:"T\xF6lt\xE9si limit",plan:"C\xE9lid\u0151s t\xF6lt\xE9s",more:"Tov\xE1bbiak",over:"a s\xE1v felett",device:"T\xF6lt\u0151",title:"C\xEDm",show_band:"Kedvezm\xE9nyes s\xE1v mutat\xE1sa",show_flow:"Energiafolyam mutat\xE1sa",show_stats:"Mai / havi / \xF6sszes kWh mutat\xE1sa",show_limits:"Limit \xE9s c\xE9lid\u0151 mutat\xE1sa",flow_view:"Energiafolyam n\xE9zet",entities:"Entit\xE1sok (opcion\xE1lis fel\xFCl\xEDr\xE1s)",mode_d0:"K\xE9zi: fix \xE1ram, napelem-szab\xE1lyoz\xE1s n\xE9lk\xFCl.",mode_d1:"Csak napelem-t\xF6bblet; ha kev\xE9s, le\xE1ll.",mode_d2:"Napelem-t\xF6bblet + minimum \xE1ram a h\xE1l\xF3zatr\xF3l.",mode_d3:"Leggyorsabb: amennyit a biztos\xEDt\xE9k enged.",none:"nincs",clear:"Limit t\xF6rl\xE9se",cancel:"Megszak\xEDt\xE1s",set:"Be\xE1ll\xEDt\xE1s",how_much:"Mennyit",by_when:"Mikorra",eta:"v\xE1rhat\xF3",left:"h\xE1tra",today:"Ma",month:"E h\xF3nap",total:"\xD6sszesen",bar:"S\xE1v",diagram:"Diagram",updated:"Friss\xEDtve {t}",offline:"Nincs kapcsolat a t\xF6lt\u0151vel \xB7 utols\xF3 adat {t}",now:"most",s:"{n} mp-e",m:"{n} perce",h:"{h} \xF3 {m} perce",limit_set:"Limit be\xE1ll\xEDtva",plan_set:"C\xE9lid\u0151 be\xE1ll\xEDtva",details:"R\xE9szletek",less:"Kevesebb",plug_in:"Csatlakoztasd az aut\xF3t",view:"Elrendez\xE9s",compact:"Kompakt",full:"Teljes",band_short:"S\xE1v",limit_short:"Limit",plan_short:"K\xE9sz",nothing_flows:"Nincs energia\xE1raml\xE1s",manual:"k\xE9zi",cap:"max",min_short:"perc",self:"\xF6nell\xE1t\xE1s",pv_long:"Napelem",house_tot:"H\xE1z \xF6sszesen",grid_in:"H\xE1l\xF3zatb\xF3l",bat_chg:"Akku t\xF6lt\xE9s",bat_dis:"Akku kis\xFCt\xE9s",ev_own:"{n} % saj\xE1t"}};function It(a){return(a?.locale?.language||a?.language||"en").startsWith("hu")?"hu":"en"}function He(a,s){let t={},e=Object.values(a.entities||{});for(let i of Object.keys(at)){let r=s.entities?.[i];if(r){t[i]=r;continue}if(!s.device_id)continue;let[n,l]=at[i],o=e.find(h=>h.device_id===s.device_id&&h.platform==="dabstracter"&&h.translation_key===l&&h.entity_id.startsWith(n+"."));o&&(t[i]=o.entity_id)}return t}function ce(a){return Object.values(a.entities||{}).find(t=>t.platform==="dabstracter"&&t.device_id&&t.translation_key==="ev_status")?.device_id}var w=a=>{if(!a)return null;let s=Number(a.state);return Number.isFinite(s)&&a.state!==""?s:null};function de(a){return a>100?"#ef4444":a>=90?"#f97316":a>=75?"#eab308":"#10b981"}function O(a,s){return Math.abs(a)>=1e3?`${(a/1e3).toLocaleString(s,{minimumFractionDigits:1,maximumFractionDigits:1})} kW`:`${Math.round(a)} W`}function he(a,s,t=1){return`${a.toLocaleString(s,{maximumFractionDigits:t})} kWh`}function Le(){try{let a=localStorage.getItem(pe);return a==="bar"||a==="diagram"?a:null}catch{return null}}function Oe(a){try{localStorage.setItem(pe,a)}catch{}}var ue="dabstracter-details-open";function Ie(){try{return localStorage.getItem(ue)==="1"}catch{return!1}}function De(a){try{localStorage.setItem(ue,a?"1":"0")}catch{}}var rt=class extends C{constructor(){super(...arguments);this._pendingA=null;this._busy="";this._more=!1;this._view="bar";this._planKwh=null;this._planTime=null;this._link=null;this._tick=0;this._open=!1;this._aTimer=0;this._clock=0;this._ents={};this._linkAt=0}static getConfigElement(){return document.createElement("dabstracter-charger-card-editor")}static getStubConfig(t){return{device_id:ce(t)}}setConfig(t){if(!t)throw new Error("Invalid configuration");this._config={show_band:!0,show_flow:!0,show_stats:!0,show_limits:!0,...t},this._view=Le()??t.flow_view??"bar",this._open=Ie()}getCardSize(){return this._config?.view==="full"?9:this._open?8:4}getGridOptions(){return{columns:12,min_columns:6,rows:"auto"}}connectedCallback(){super.connectedCallback(),this._clock=window.setInterval(()=>{this._tick++,this._fetchLink()},5e3)}disconnectedCallback(){super.disconnectedCallback(),clearInterval(this._clock)}willUpdate(t){if((t.has("hass")||t.has("_config"))&&this.hass&&this._config){let e=this._config.device_id||this._config.entities?this._config:{...this._config,device_id:ce(this.hass)};this._ents=He(this.hass,e);let i=this._ents.status;this._deviceId=e.device_id||(i?this.hass.entities?.[i]?.device_id:void 0),this._linkAt||this._fetchLink()}}async _fetchLink(){if(!(!this.hass?.connection||!this._deviceId||Date.now()-this._linkAt<9e3)){this._linkAt=Date.now();try{let t=await this.hass.connection.sendMessagePromise({type:"dabstracter/status",device_id:this._deviceId});this._link={ok:!!t.ok,last:t.last_update?Date.parse(t.last_update):null}}catch{this._link=null}}}t(t,e={}){let i=It(this.hass),r=xt[i][t]??xt.en[t]??t;for(let[n,l]of Object.entries(e))r=r.replace(`{${n}}`,String(l));return r}s(t){let e=this._ents[t];return e?this.hass?.states[e]:void 0}_ago(t){let e=Math.max(0,Math.round((Date.now()-t)/1e3));return e<3?this.t("now"):e<60?this.t("s",{n:e}):e<3600?this.t("m",{n:Math.floor(e/60)}):this.t("h",{h:Math.floor(e/3600),m:Math.floor(e%3600/60)})}_dur(t){let e=Math.floor(t/3600),i=Math.floor(t%3600/60),r=It(this.hass)==="hu";return e?`${e} ${r?"\xF3":"h"} ${i} ${this.t("min_short")}`:`${i} ${this.t("min_short")}`}async _call(t,e,i,r,n){if(!this.hass)return!1;this._busy=r;try{return await this.hass.callService(t,e,i),n&&this._toast(n),!0}catch(l){return this._toast(l?.message||String(l)),!1}finally{this._busy=""}}_toast(t){this.dispatchEvent(new CustomEvent("hass-notification",{detail:{message:t},bubbles:!0,composed:!0}))}_press(t){let e=this._ents[t];if(e){if(navigator.vibrate)try{navigator.vibrate(20)}catch{}this._call("button","press",{entity_id:e},t)}}_mode(t){let e=this._ents.mode;e&&this._call("select","select_option",{entity_id:e,option:t},"mode:"+t)}_setA(t){let e=this.s("amps");if(!e)return;let i=Number(e.attributes.min??6),r=Number(e.attributes.max??32);this._pendingA=Math.max(i,Math.min(r,Math.round(t))),clearTimeout(this._aTimer),this._aTimer=window.setTimeout(async()=>{let n=this._pendingA;n!=null&&(await this._call("number","set_value",{entity_id:e.entity_id,value:n},"amps"),this._pendingA=null)},900)}_step(t){let e=this.s("amps");e&&this._setA((this._pendingA??w(e)??Number(e.attributes.min??6))+t)}_setLimit(t,e){this._deviceId&&this._call("dabstracter","set_limit",{device_id:this._deviceId,type:t,value:e},`lim:${t}:${e}`,this.t("limit_set"))}_clearLimit(){this._deviceId&&this._call("dabstracter","set_limit",{device_id:this._deviceId,clear:!0},"lim:clear")}async _setPlan(){if(!this._deviceId||this._planKwh==null||!this._planTime)return;await this._call("dabstracter","set_plan",{device_id:this._deviceId,type:"kwh",value:this._planKwh,time:this._planTime},"plan:set",this.t("plan_set"))&&(this._planKwh=null,this._planTime=null)}_cancelPlan(){this._deviceId&&this._call("dabstracter","set_plan",{device_id:this._deviceId,cancel:!0},"plan:cancel")}_setView(t){this._view=t,Oe(t)}_unit(t){return t==="soc"?" %":t==="km"?" km":" kWh"}render(){if(!this.hass||!this._config)return c;let t=this.s("status");if(!t)return d`<ha-card><div class="msg">${this.t("missing")}</div></ha-card>`;let e=this.hass.locale?.language||"en",i=t.state==="unavailable",r=t.state,n=r==="charging"||r==="charging_vent"?"chg":["cp_pe_short","rcmu_fault","diode_short","over_dlb","fault"].includes(r)?"flt":r==="stopped"?"stp":["connected","connected_b2","init"].includes(r)?"con":"",l=n==="chg",o=i?this.t("unavailable"):this.hass.formatEntityState?.(t)??r,h=this.s("mode"),u=it.findIndex(([S])=>S===h?.state),p=w(this.s("power")),[f,g]=p==null?["\u2014",""]:O(p,e).split(" "),_=[],E=w(this.s("current"));l&&E!=null&&_.push(`${E.toLocaleString(e,{maximumFractionDigits:1})} A`);let b=this.s("session"),x=w(b);if(x!=null&&x>0){_.push(he(x,e,2));let S=Number(b?.attributes.duration_s);S>0&&_.push(this._dur(S));let T=b?.attributes.cost;T!=null&&Number.isFinite(Number(T))&&_.push(`${Math.round(Number(T)).toLocaleString(e)} Ft`)}let m=[],$=this.s("limit"),y=this.s("plan");return $?.state==="on"&&m.push(`${this.t("limit")}: ${this._limitText($.attributes,e)}`),y?.state==="on"&&m.push(`${this.t("plan")}: ${this._planText(y.attributes)}`),this._config.view!=="full"?this._compact({loc:e,unavailable:i,cls:n,charging:l,stText:o,modeSt:h,modeIdx:u,pw:p,pv:f,pu:g,sub:_,st:r}):d`<ha-card>
      ${this._config.title?d`<div class="title">${this._config.title}</div>`:c}
      <div class="hero">
        <div class="hst"><span class="hdot ${i?"flt":n}"></span><span>${o}</span>
          ${u>=0?d`<span class="hmode">${it[u][1]}</span>`:c}</div>
        <div class="hpow">${f}<small>${g}</small></div>
        <div class="hsub">${_.join(" \xB7 ")}</div>
        ${m.length?d`<div class="hsub">${m.join(" \xB7 ")}</div>`:c}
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
        <div class="segm">${it.map(([S,T])=>d`<button class="${h.state===S?"on":""} ${this._busy==="mode:"+S?"busy":""}"
          ?disabled=${i||!!this._busy} @click=${()=>this._mode(S)}>${T}</button>`)}</div>
        ${u>=0?d`<p class="desc">${this.t("mode_d"+u)}</p>`:c}
      </div>`:c}

      ${this._amps(i,u===0)}
      ${this._config.show_limits!==!1?this._limits(i,e):c}
      ${this._config.show_band!==!1?this._band(e):c}
      ${this._config.show_stats!==!1?this._stats(e):c}
      ${this._config.show_flow!==!1?this._flow(e,p):c}
      ${this._footer()}
    </ha-card>`}_limitText(t,e){let i=`${t.value}${this._unit(t.type)}`;return t.remainWh!=null&&(i+=` \xB7 ${he(t.remainWh/1e3,e)} ${this.t("left")}`),i}_planText(t){let e=`${t.value}${this._unit(t.type)}`;return t.deadlineHm&&(e+=` \xB7 ${t.deadlineHm}`),t.etaHm&&(e+=` \xB7 ${this.t("eta")} ${t.etaHm}`),e}_amps(t,e){let i=this.s("amps");if(!i)return c;let r=Number(i.attributes.min??6),n=Number(i.attributes.max??32),l=this._pendingA??w(i);return d`<div class="sec">
      <div class="h2">${this.t(e?"cur_man":"cur_cap")}</div>
      <div class="amp">
        <button class="step" ?disabled=${t} @click=${()=>this._step(-1)} aria-label="−1 A">−</button>
        <div class="aval ${this._pendingA!=null?"dirty":""}">${l??"\u2014"}<small>A</small></div>
        <button class="step" ?disabled=${t} @click=${()=>this._step(1)} aria-label="+1 A">+</button>
      </div>
      <input class="range" type="range" min=${r} max=${n} step="1" .value=${String(l??r)} ?disabled=${t}
        aria-label=${this.t(e?"cur_man":"cur_cap")} @input=${o=>this._setA(Number(o.target.value))} />
      <div class="arange"><span>${r} A</span><span>${n} A</span></div>
    </div>`}_limits(t,e){let i=this.s("limit"),r=this.s("plan");if(!i&&!r)return c;let n=t||!!this._busy||!this._deviceId,l=i?.state==="on",o=r?.state==="on";return d`
      ${i?d`<details class="sec fold">
        <summary><span>${this.t("limit")}</span><span class="fs ${l?"act":""}">${l?this._limitText(i.attributes,e):this.t("none")}</span></summary>
        <div class="chips">${Re.map(([h,u])=>{let p=l&&i.attributes.type===h&&Number(i.attributes.value)===u;return d`<button class="chip ${p?"on":""} ${this._busy===`lim:${h}:${u}`?"busy":""}" ?disabled=${n}
            @click=${()=>this._setLimit(h,u)}>${u}${this._unit(h)}</button>`})}</div>
        ${l?d`<button class="btn wide ${this._busy==="lim:clear"?"busy":""}" ?disabled=${n} @click=${this._clearLimit}>${this.t("clear")}</button>`:c}
      </details>`:c}
      ${r?d`<details class="sec fold">
        <summary><span>${this.t("plan")}</span><span class="fs ${o?"act":""}">${o?this._planText(r.attributes):this.t("none")}</span></summary>
        <div class="lbl">${this.t("how_much")}</div>
        <div class="chips">${Pe.map(h=>d`<button class="chip ${this._planKwh===h?"on":""}" ?disabled=${n}
          @click=${()=>this._planKwh=h}>${h} kWh</button>`)}</div>
        <div class="lbl">${this.t("by_when")}</div>
        <div class="chips">${Ne.map(h=>d`<button class="chip ${this._planTime===h?"on":""}" ?disabled=${n}
          @click=${()=>this._planTime=h}>${h}</button>`)}</div>
        <div class="row2">
          <button class="btn prim ${this._busy==="plan:set"?"busy":""}" ?disabled=${n||this._planKwh==null||!this._planTime}
            @click=${this._setPlan}>${this.t("set")}</button>
          ${o?d`<button class="btn ${this._busy==="plan:cancel"?"busy":""}" ?disabled=${n} @click=${this._cancelPlan}>${this.t("cancel")}</button>`:c}
        </div>
      </details>`:c}`}_band(t){let e=this.s("band"),i=w(this.s("band_limit")),r=w(e);if(r==null||!i)return c;let n=r/i*100,l=e?.attributes.tier,o=this.s("price"),h=o&&w(o)!=null?`${w(o).toLocaleString(t,{maximumFractionDigits:2})} ${o.attributes.unit_of_measurement||""}`:"";return d`<div class="sec band">
      <div class="bh"><span><b>${this.t("band")}</b></span>
        ${l?d`<span class="bp ${l==="high"?"high":"low"}">${this.t(l==="high"?"high":"low")}${h?" \xB7 "+h:""}</span>`:c}</div>
      <div class="bm"><i style="width:${Math.min(100,n).toFixed(1)}%;background:${de(n)}"></i></div>
      <div class="bs">${r.toLocaleString(t,{maximumFractionDigits:0})} / ${i.toLocaleString(t,{maximumFractionDigits:0})} kWh · ${n.toLocaleString(t,{maximumFractionDigits:0})} %${n>100?" \xB7 "+this.t("over"):""}</div>
    </div>`}_stats(t){let e=["today","month","total"].map(i=>[i,w(this.s(i))]).filter(([,i])=>i!=null);return e.length?d`<div class="sec stats">${e.map(([i,r])=>d`<div class="st">
      <span>${this.t(i)}</span><b>${r.toLocaleString(t,{maximumFractionDigits:i==="total"?0:1})}<small> kWh</small></b></div>`)}</div>`:c}_flow(t,e){let i=w(this.s("pv")),r=w(this.s("grid")),n=w(this.s("house")),l=w(this.s("battery"));if(i==null&&r==null)return c;let o=w(this.s("soc")),h=o!=null?` ${Math.round(o)}%`:"",u=[],p=[];i&&i>0&&u.push({w:i,c:v.pv,label:this.t("pv")}),r&&r>0&&u.push({w:r,c:v.grid,label:this.t("grid")}),l&&l>0&&u.push({w:l,c:v.bat,label:this.t("battery")+h}),e&&e>0&&p.push({w:e,c:v.ev,label:this.t("ev")}),n&&n>0&&p.push({w:n,c:v.house,label:this.t("house")}),l&&l<0&&p.push({w:-l,c:v.bat,label:this.t("charge")+h}),r&&r<0&&p.push({w:-r,c:v.grid,label:this.t("export")});let f=u.reduce((m,$)=>m+$.w,0),g=p.reduce((m,$)=>m+$.w,0),_=Math.max(f,g,1),E=(m,$)=>d`<div class="flbr ${$}">${m.map(y=>{let S=`width:${y.w/_*100}%;color:${y.c}`;if(y.w/_<.28)return d`<div class="bk" style=${S}></div>`;let T=d`<span>${y.label} ${O(y.w,t)}</span>`;return d`<div class="bk" style=${S}>${$==="top"?d`${T}<i></i>`:d`<i></i>${T}`}</div>`})}</div>`,b=m=>d`<div class="flbar">${m.map($=>{let y=$.w/_;return d`<i style="width:${y*100}%;background:${$.c}">${y>=.12&&y<.28?d`<span>${O($.w,t)}</span>`:c}</i>`})}</div>`,x=(m,$,y)=>d`<div class="lg"><div class="lgh"><b>${m}</b><b>${O(y,t)}</b></div>
      ${$.map(S=>d`<div class="lgi"><span><i style="background:${S.c}"></i>${S.label}</span><b>${O(S.w,t)}</b></div>`)}</div>`;return d`<div class="sec">
      <div class="flh"><div class="h2">${this.t("flow")}</div>
        <div class="flseg">${["bar","diagram"].map(m=>d`<button class="${this._view===m?"on":""}" @click=${()=>this._setView(m)}>${this.t(m)}</button>`)}</div></div>
      ${this._view==="diagram"?this._diagram(t,{pv:i,grid:r,house:n,bat:l,ev:e,soc:o}):d`${E(u,"top")}${b(u)}<div class="gap"></div>${b(p)}${E(p,"bot")}`}
      <div class="lgs">${x(this.t("sources"),u,f)}${x(this.t("loads"),p,g)}</div>
    </div>`}_diagram(t,e){let i=k=>k==null?0:Math.max(0,k),r=k=>k==null?0:Math.max(0,-k),n=i(e.pv),l=i(e.grid),o=r(e.grid),h=i(e.bat),u=r(e.bat),p=i(e.house),f=i(e.ev),g=p+f,_=g>20?Math.max(0,Math.min(100,Math.round(100*(1-l/g)))):null,E=f>=50?Math.round(100*(f-Math.min(f,l))/f):null,b=k=>O(k,t),x=(k,z,nt,ot,lt,W,wt,ct=!1)=>H`
      <g class="fn ${wt>=10?"act":""}" style="--c:${nt}">
        <rect class="fg" x=${k-46} y=${z-19} width="92" height="38" rx="12"/>
        <rect class="fb" x=${k-44} y=${z-17} width="88" height="34" rx="11"/>
        <g class="fi">${re(ot,k-38,z-7)}</g>
        <text x=${k+8} y=${z+5} text-anchor="middle" class="fv">${W}</text>
        <text x=${k} y=${ct?z+34:z-26} text-anchor="middle" class="ft">${lt}</text></g>`,m=(k,z,nt,ot,lt,W,wt=!1)=>{let ct=W>=10,me=ct?`stroke-width:${(3.5+Math.min(4,W/2e3)).toFixed(1)};animation-duration:${Math.max(.4,1.6-W/6e3).toFixed(2)}s`:"";return H`<line class="flb" x1=${k} y1=${z} x2=${nt} y2=${ot} stroke=${lt}/>
        ${ct?H`<line class="fl ${wt?"rev":""}" style=${me} x1=${k} y1=${z} x2=${nt} y2=${ot} stroke=${lt}/>`:c}`},$=(k,z)=>k==null?"\u2013":z,y=e.soc==null?null:Math.max(0,Math.min(100,e.soc)),S=e.grid==null?"":o>=10?this.t("export"):l>=10?this.t("grid_in"):"",T=e.bat==null?"":u>=10?this.t("bat_chg"):h>=10?this.t("bat_dis"):"";return d`<svg class="flsvg" viewBox="0 0 360 318" role="img" aria-label=${this.t("flow")}>
      ${m(180,68,180,124,v.pv,n)}
      ${m(108,150,154,150,o>l?v.exp:v.grid,l+o,o>l)}
      ${m(206,150,252,150,v.house,g)}
      ${m(180,176,180,233,v.bat,u+h,h>u)}
      ${m(298,169,298,233,v.ev,f)}
      <rect x="154" y="124" width="52" height="52" rx="14" class="fhub"/>
      <text x="180" y="149" text-anchor="middle" class="fhi">⇄</text>
      ${_!=null?H`<text x="180" y="166" text-anchor="middle" class="fhs">${_} %</text>`:c}
      ${x(180,49,v.pv,"sun",`${this.t("pv_long")}`,$(e.pv,b(n)),n)}
      ${x(62,150,o>l?v.exp:v.grid,"grid-power",`${this.t("grid")}`,$(e.grid,b(Math.max(l,o))),l+o)}
      <text x="62" y="186" text-anchor="middle" class="fs2">${S}</text>
      ${x(298,150,v.house,"home",`${this.t("house_tot")}`,$(e.house,b(g)),g)}
      ${x(180,252,v.bat,"battery",`${this.t("battery")}`,$(e.bat,b(Math.max(u,h))),u+h,!0)}
      <text x="128" y="257" text-anchor="end" class="fs2">${T}</text>
      ${y!=null?H`
        <rect x="148" y="296" width="60" height="16" rx="4" fill="none" stroke=${v.bat} stroke-width="1.6"/>
        <rect x="208" y="301" width="3" height="6" rx="1" fill=${v.bat}/>
        <rect x="150" y="298" width=${(56*y/100).toFixed(1)} height="12" rx="2.5" fill=${v.bat} opacity=".45"/>
        <text x="178" y="308" text-anchor="middle" class="fsoc">${Math.round(y)} %</text>`:c}
      ${x(298,252,v.ev,"car",`${this.t("ev")}${E!=null?" \xB7 "+this.t("ev_own",{n:E}):""}`,b(f),f,!0)}
    </svg>`}_compact(t){let{loc:e,unavailable:i,cls:r,charging:n,stText:l,modeSt:o,modeIdx:h,pv:u,pu:p}=t,f=t.sub.length?t.sub:t.st==="ready"&&!i?[this.t("plug_in")]:[],g=n?"stop":"start",_=this.s("amps"),E=this._pendingA??w(_),b=this._link&&!this._link.ok;return d`<ha-card class="cmp ${r}">
      ${this._config.title?d`<div class="title">${this._config.title}</div>`:c}
      <div class="ch">
        <div class="cs">
          <span class="hdot ${i?"flt":r}"></span><span class="cst">${l}</span>
          ${h>=0?d`<span class="hmode">${it[h][1]}</span>`:c}
        </div>
        <div class="cpw ${f.length?"two":""}">${u}<small>${p}</small></div>
        ${f.length?d`<div class="csub">${f.map(x=>d`<span>${x}</span>`)}</div>`:c}
      </div>
      ${this._rail(e,t.pw,n)}
      <div class="cact">
        <button class="cbtn ${g} ${this._busy===g?"busy":""}" ?disabled=${i||!this._ents[g]||!!this._busy}
          @click=${()=>this._press(g)}>${this.t(g)}</button>
        ${_?d`<div class="camp ${this._pendingA!=null?"dirty":""}">
          <button ?disabled=${i} @click=${()=>this._step(-1)} aria-label="−1 A">−</button>
          <div class="cav"><b>${E??"\u2014"}<small>A</small></b><span>${this.t(h===0?"manual":"cap")}</span></div>
          <button ?disabled=${i} @click=${()=>this._step(1)} aria-label="+1 A">+</button>
        </div>`:c}
      </div>
      ${o?d`<div class="segm cseg">${it.map(([x,m])=>d`<button class="${o.state===x?"on":""} ${this._busy==="mode:"+x?"busy":""}"
        ?disabled=${i||!!this._busy} @click=${()=>this._mode(x)}>${m}</button>`)}</div>`:c}
      <button class="cmore" aria-expanded=${this._open?"true":"false"} @click=${()=>{this._open=!this._open,De(this._open)}}>
        ${this.t(this._open?"less":"details")}<span class="chev ${this._open?"up":""}"></span></button>
      ${this._open?d`<div class="cdet">
        ${_?this._slider(i,h===0):c}
        ${this._config.show_limits!==!1?this._limits(i,e):c}
        ${this._config.show_band!==!1?this._band(e):c}
        ${this._config.show_stats!==!1?this._stats(e):c}
        ${this._config.show_flow!==!1?this._flow(e,t.pw):c}
        ${this._ents.cpwake?d`<div class="sec"><button class="btn wide" ?disabled=${i||!!this._busy}
          @click=${()=>this._press("cpwake")}>${this.t("cpwake")}</button></div>`:c}
        ${this._footer()}
      </div>`:b?this._footer():c}
    </ha-card>`}_rail(t,e,i){let r=w(this.s("pv")),n=w(this.s("grid")),l=w(this.s("battery")),o=[];r&&r>0&&o.push({w:r,c:v.pv,label:this.t("pv")}),n&&n>0&&o.push({w:n,c:v.grid,label:this.t("grid")}),l&&l>0&&o.push({w:l,c:v.bat,label:this.t("battery")});let h=r!=null||n!=null,u=o.reduce((m,$)=>m+$.w,0),p=[...o].sort((m,$)=>$.w-m.w)[0],f=n!=null&&n<-20?-n:0,g=[],_=w(this.s("band")),E=w(this.s("band_limit"));if(this._config.show_band!==!1&&_!=null&&E){let m=_/E*100;g.push(d`<span class="pill" style="--pc:${de(m)}">${this.t("band_short")} ${Math.round(m)} %</span>`)}let b=this.s("limit"),x=this.s("plan");return b?.state==="on"&&g.push(d`<span class="pill" style="--pc:${v.ev}">${this.t("limit_short")} ${b.attributes.value}${this._unit(b.attributes.type)}</span>`),x?.state==="on"&&x.attributes.deadlineHm&&g.push(d`<span class="pill" style="--pc:${v.ev}">${this.t("plan_short")} ${x.attributes.deadlineHm}</span>`),!h&&!g.length?c:d`<div class="rail">
      ${h?d`<div class="rbar ${i&&(e??0)>0?"live":""}">${o.map(m=>d`<i style="flex:${m.w/Math.max(u,1)};background:${m.c}"></i>`)}</div>`:c}
      <div class="rtx">
        <span class="rsrc">${h?p?d`${o.map(m=>d`<span><i style="background:${m.c}"></i>${m.label} ${O(m.w,t)}</span>`)}`:this.t("nothing_flows"):""}${f?d`<span><i style="background:${v.exp}"></i>${this.t("export")} ${O(f,t)}</span>`:c}</span>
        ${g.length?d`<span class="pills">${g}</span>`:c}
      </div>
    </div>`}_slider(t,e){let i=this.s("amps");if(!i)return c;let r=Number(i.attributes.min??6),n=Number(i.attributes.max??32),l=this._pendingA??w(i);return d`<div class="sec">
      <div class="h2">${this.t(e?"cur_man":"cur_cap")}</div>
      <input class="range" type="range" min=${r} max=${n} step="1" .value=${String(l??r)} ?disabled=${t}
        aria-label=${this.t(e?"cur_man":"cur_cap")} @input=${o=>this._setA(Number(o.target.value))} />
      <div class="arange"><span>${r} A</span><span>${n} A</span></div>
    </div>`}_footer(){if(this._tick,!this._link||this._link.last==null)return c;let t=this._ago(this._link.last);return this._link.ok?d`<div class="foot">${this.t("updated",{t})}</div>`:d`<div class="foot err">${this.t("offline",{t})}</div>`}};rt.properties={hass:{attribute:!1},_config:{state:!0},_pendingA:{state:!0},_busy:{state:!0},_more:{state:!0},_view:{state:!0},_planKwh:{state:!0},_planTime:{state:!0},_link:{state:!0},_tick:{state:!0},_open:{state:!0}},rt.styles=[M(ft),G`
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
    .flsvg .fi { color: var(--secondary-text-color); }
    .flsvg .fn.act .fi { color: var(--c); }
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
  `];var $t=class extends C{constructor(){super(...arguments);this._label=t=>["device_id","title","view","show_band","show_flow","show_stats","show_limits","flow_view"].includes(t.name)?this.t(t.name==="device_id"?"device":t.name):`${t.name} (${at[t.name]?.join(".")??""})`}setConfig(t){this._config=t}t(t){let e=It(this.hass);return xt[e][t]??xt.en[t]??t}get _schema(){return[{name:"device_id",selector:{device:{integration:"dabstracter"}}},{name:"title",selector:{text:{}}},{name:"view",selector:{select:{mode:"list",options:[{value:"compact",label:this.t("compact")},{value:"full",label:this.t("full")}]}}},{type:"grid",name:"",schema:[{name:"show_limits",selector:{boolean:{}}},{name:"show_band",selector:{boolean:{}}},{name:"show_stats",selector:{boolean:{}}},{name:"show_flow",selector:{boolean:{}}}]},{name:"flow_view",selector:{select:{mode:"dropdown",options:[{value:"bar",label:this.t("bar")},{value:"diagram",label:this.t("diagram")}]}}},{type:"expandable",name:"entities",title:this.t("entities"),schema:Object.keys(at).map(t=>({name:t,selector:{entity:{domain:at[t][0]}}}))}]}render(){if(!this.hass||!this._config)return c;let t={view:"compact",show_band:!0,show_flow:!0,show_stats:!0,show_limits:!0,flow_view:"bar",...this._config};return d`<ha-form .hass=${this.hass} .data=${t} .schema=${this._schema} .computeLabel=${this._label}
      @value-changed=${this._changed}></ha-form>`}_changed(t){let e={...t.detail.value};if(e.entities){let i=Object.fromEntries(Object.entries(e.entities).filter(([,r])=>!!r));Object.keys(i).length?e.entities=i:delete e.entities}e.title||delete e.title,this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:e},bubbles:!0,composed:!0}))}};$t.properties={hass:{attribute:!1},_config:{state:!0}};customElements.get("dabstracter-charger-card")||customElements.define("dabstracter-charger-card",rt);customElements.get("dabstracter-charger-card-editor")||customElements.define("dabstracter-charger-card-editor",$t);window.customCards=window.customCards||[];window.customCards.some(a=>a.type==="dabstracter-charger-card")||window.customCards.push({type:"dabstracter-charger-card",name:"DABSTRACTER charger",description:"START / STOP, mode, current, limit, target time, discount band and energy flow for the DABSTRACTER EVSE",preview:!0,documentationURL:"https://github.com/dabstracter/dabstracter-evse-ha"});console.info(`%c DABSTRACTER-CHARGER-CARD %c ${Te} `,"background:#10b981;color:#04150f;font-weight:700","");export{He as resolveEntities};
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
