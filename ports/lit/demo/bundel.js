(()=>{var va=Object.defineProperty;var ha=(s,e,d)=>e in s?va(s,e,{enumerable:!0,configurable:!0,writable:!0,value:d}):s[e]=d;var r=(s,e,d)=>ha(s,typeof e!="symbol"?e+"":e,d);var Mt=globalThis,Lt=Mt.ShadowRoot&&(Mt.ShadyCSS===void 0||Mt.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,Zt=Symbol(),Wt=new WeakMap,Dt=class{constructor(e,d,p){if(this._$cssResult$=!0,p!==Zt)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=d}get styleSheet(){let e=this.o,d=this.t;if(Lt&&e===void 0){let p=d!==void 0&&d.length===1;p&&(e=Wt.get(d)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),p&&Wt.set(d,e))}return e}toString(){return this.cssText}},Qt=s=>new Dt(typeof s=="string"?s:s+"",void 0,Zt);var Jt=(s,e)=>{if(Lt)s.adoptedStyleSheets=e.map(d=>d instanceof CSSStyleSheet?d:d.styleSheet);else for(let d of e){let p=document.createElement("style"),v=Mt.litNonce;v!==void 0&&p.setAttribute("nonce",v),p.textContent=d.cssText,s.appendChild(p)}},Rt=Lt?s=>s:s=>s instanceof CSSStyleSheet?(e=>{let d="";for(let p of e.cssRules)d+=p.cssText;return Qt(d)})(s):s;var{is:ka,defineProperty:ba,getOwnPropertyDescriptor:fa,getOwnPropertyNames:_a,getOwnPropertySymbols:xa,getPrototypeOf:wa}=Object,$=globalThis,Xt=$.trustedTypes,ja=Xt?Xt.emptyScript:"",ya=$.reactiveElementPolyfillSupport,K=(s,e)=>s,Gt={toAttribute(s,e){switch(e){case Boolean:s=s?ja:null;break;case Object:case Array:s=s==null?s:JSON.stringify(s)}return s},fromAttribute(s,e){let d=s;switch(e){case Boolean:d=s!==null;break;case Number:d=s===null?null:Number(s);break;case Object:case Array:try{d=JSON.parse(s)}catch{d=null}}return d}},ea=(s,e)=>!ka(s,e),Yt={attribute:!0,type:String,converter:Gt,reflect:!1,useDefault:!1,hasChanged:ea};Symbol.metadata??(Symbol.metadata=Symbol("metadata")),$.litPropertyMetadata??($.litPropertyMetadata=new WeakMap);var A=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??(this.l=[])).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,d=Yt){if(d.state&&(d.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((d=Object.create(d)).wrapped=!0),this.elementProperties.set(e,d),!d.noAccessor){let p=Symbol(),v=this.getPropertyDescriptor(e,p,d);v!==void 0&&ba(this.prototype,e,v)}}static getPropertyDescriptor(e,d,p){let{get:v,set:h}=fa(this.prototype,e)??{get(){return this[d]},set(b){this[d]=b}};return{get:v,set(b){let E=v?.call(this);h?.call(this,b),this.requestUpdate(e,E,p)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??Yt}static _$Ei(){if(this.hasOwnProperty(K("elementProperties")))return;let e=wa(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(K("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(K("properties"))){let d=this.properties,p=[..._a(d),...xa(d)];for(let v of p)this.createProperty(v,d[v])}let e=this[Symbol.metadata];if(e!==null){let d=litPropertyMetadata.get(e);if(d!==void 0)for(let[p,v]of d)this.elementProperties.set(p,v)}this._$Eh=new Map;for(let[d,p]of this.elementProperties){let v=this._$Eu(d,p);v!==void 0&&this._$Eh.set(v,d)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let d=[];if(Array.isArray(e)){let p=new Set(e.flat(1/0).reverse());for(let v of p)d.unshift(Rt(v))}else e!==void 0&&d.push(Rt(e));return d}static _$Eu(e,d){let p=d.attribute;return p===!1?void 0:typeof p=="string"?p:typeof e=="string"?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??(this._$EO=new Set)).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map,d=this.constructor.elementProperties;for(let p of d.keys())this.hasOwnProperty(p)&&(e.set(p,this[p]),delete this[p]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Jt(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??(this.renderRoot=this.createRenderRoot()),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,d,p){this._$AK(e,p)}_$ET(e,d){let p=this.constructor.elementProperties.get(e),v=this.constructor._$Eu(e,p);if(v!==void 0&&p.reflect===!0){let h=(p.converter?.toAttribute!==void 0?p.converter:Gt).toAttribute(d,p.type);this._$Em=e,h==null?this.removeAttribute(v):this.setAttribute(v,h),this._$Em=null}}_$AK(e,d){let p=this.constructor,v=p._$Eh.get(e);if(v!==void 0&&this._$Em!==v){let h=p.getPropertyOptions(v),b=typeof h.converter=="function"?{fromAttribute:h.converter}:h.converter?.fromAttribute!==void 0?h.converter:Gt;this._$Em=v;let E=b.fromAttribute(d,h.type);this[v]=E??this._$Ej?.get(v)??E,this._$Em=null}}requestUpdate(e,d,p,v=!1,h){if(e!==void 0){let b=this.constructor;if(v===!1&&(h=this[e]),p??(p=b.getPropertyOptions(e)),!((p.hasChanged??ea)(h,d)||p.useDefault&&p.reflect&&h===this._$Ej?.get(e)&&!this.hasAttribute(b._$Eu(e,p))))return;this.C(e,d,p)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(e,d,{useDefault:p,reflect:v,wrapped:h},b){p&&!(this._$Ej??(this._$Ej=new Map)).has(e)&&(this._$Ej.set(e,b??d??this[e]),h!==!0||b!==void 0)||(this._$AL.has(e)||(this.hasUpdated||p||(d=void 0),this._$AL.set(e,d)),v===!0&&this._$Em!==e&&(this._$Eq??(this._$Eq=new Set)).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(d){Promise.reject(d)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??(this.renderRoot=this.createRenderRoot()),this._$Ep){for(let[v,h]of this._$Ep)this[v]=h;this._$Ep=void 0}let p=this.constructor.elementProperties;if(p.size>0)for(let[v,h]of p){let{wrapped:b}=h,E=this[v];b!==!0||this._$AL.has(v)||E===void 0||this.C(v,void 0,h,E)}}let e=!1,d=this._$AL;try{e=this.shouldUpdate(d),e?(this.willUpdate(d),this._$EO?.forEach(p=>p.hostUpdate?.()),this.update(d)):this._$EM()}catch(p){throw e=!1,this._$EM(),p}e&&this._$AE(d)}willUpdate(e){}_$AE(e){this._$EO?.forEach(d=>d.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&(this._$Eq=this._$Eq.forEach(d=>this._$ET(d,this[d]))),this._$EM()}updated(e){}firstUpdated(e){}};A.elementStyles=[],A.shadowRootOptions={mode:"open"},A[K("elementProperties")]=new Map,A[K("finalized")]=new Map,ya?.({ReactiveElement:A}),($.reactiveElementVersions??($.reactiveElementVersions=[])).push("2.1.2");var P=globalThis,ta=s=>s,At=P.trustedTypes,aa=At?At.createPolicy("lit-html",{createHTML:s=>s}):void 0,la="$lit$",R=`lit$${Math.random().toFixed(9).slice(2)}$`,da="?"+R,Ca=`<${da}>`,V=document,H=()=>V.createComment(""),W=s=>s===null||typeof s!="object"&&typeof s!="function",Ft=Array.isArray,Ta=s=>Ft(s)||typeof s?.[Symbol.iterator]=="function",Bt=`[ 	
\f\r]`,F=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,na=/-->/g,sa=/>/g,G=RegExp(`>|${Bt}(?:([^\\s"'>=/]+)(${Bt}*=${Bt}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),ra=/'/g,ia=/"/g,ca=/^(?:script|style|textarea|title)$/i,Pt=s=>(e,...d)=>({_$litType$:s,strings:e,values:d}),i=Pt(1),Ra=Pt(2),Ga=Pt(3),O=Symbol.for("lit-noChange"),z=Symbol.for("lit-nothing"),oa=new WeakMap,B=V.createTreeWalker(V,129);function pa(s,e){if(!Ft(s)||!s.hasOwnProperty("raw"))throw Error("invalid template strings array");return aa!==void 0?aa.createHTML(e):e}var Ea=(s,e)=>{let d=s.length-1,p=[],v,h=e===2?"<svg>":e===3?"<math>":"",b=F;for(let E=0;E<d;E++){let T=s[E],U,a,u=-1,f=0;for(;f<T.length&&(b.lastIndex=f,a=b.exec(T),a!==null);)f=b.lastIndex,b===F?a[1]==="!--"?b=na:a[1]!==void 0?b=sa:a[2]!==void 0?(ca.test(a[2])&&(v=RegExp("</"+a[2],"g")),b=G):a[3]!==void 0&&(b=G):b===G?a[0]===">"?(b=v??F,u=-1):a[1]===void 0?u=-2:(u=b.lastIndex-a[2].length,U=a[1],b=a[3]===void 0?G:a[3]==='"'?ia:ra):b===ia||b===ra?b=G:b===na||b===sa?b=F:(b=G,v=void 0);let _=b===G&&s[E+1].startsWith("/>")?" ":"";h+=b===F?T+Ca:u>=0?(p.push(U),T.slice(0,u)+la+T.slice(u)+R+_):T+R+(u===-2?E:_)}return[pa(s,h+(s[d]||"<?>")+(e===2?"</svg>":e===3?"</math>":"")),p]},Z=class s{constructor({strings:e,_$litType$:d},p){let v;this.parts=[];let h=0,b=0,E=e.length-1,T=this.parts,[U,a]=Ea(e,d);if(this.el=s.createElement(U,p),B.currentNode=this.el.content,d===2||d===3){let u=this.el.content.firstChild;u.replaceWith(...u.childNodes)}for(;(v=B.nextNode())!==null&&T.length<E;){if(v.nodeType===1){if(v.hasAttributes())for(let u of v.getAttributeNames())if(u.endsWith(la)){let f=a[b++],_=v.getAttribute(u).split(R),j=/([.?@])?(.*)/.exec(f);T.push({type:1,index:h,name:j[2],strings:_,ctor:j[1]==="."?Ot:j[1]==="?"?Nt:j[1]==="@"?qt:q}),v.removeAttribute(u)}else u.startsWith(R)&&(T.push({type:6,index:h}),v.removeAttribute(u));if(ca.test(v.tagName)){let u=v.textContent.split(R),f=u.length-1;if(f>0){v.textContent=At?At.emptyScript:"";for(let _=0;_<f;_++)v.append(u[_],H()),B.nextNode(),T.push({type:2,index:++h});v.append(u[f],H())}}}else if(v.nodeType===8)if(v.data===da)T.push({type:2,index:h});else{let u=-1;for(;(u=v.data.indexOf(R,u+1))!==-1;)T.push({type:7,index:h}),u+=R.length-1}h++}}static createElement(e,d){let p=V.createElement("template");return p.innerHTML=e,p}};function N(s,e,d=s,p){if(e===O)return e;let v=p!==void 0?d._$Co?.[p]:d._$Cl,h=W(e)?void 0:e._$litDirective$;return v?.constructor!==h&&(v?._$AO?.(!1),h===void 0?v=void 0:(v=new h(s),v._$AT(s,d,p)),p!==void 0?(d._$Co??(d._$Co=[]))[p]=v:d._$Cl=v),v!==void 0&&(e=N(s,v._$AS(s,e.values),v,p)),e}var Vt=class{constructor(e,d){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=d}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:d},parts:p}=this._$AD,v=(e?.creationScope??V).importNode(d,!0);B.currentNode=v;let h=B.nextNode(),b=0,E=0,T=p[0];for(;T!==void 0;){if(b===T.index){let U;T.type===2?U=new Q(h,h.nextSibling,this,e):T.type===1?U=new T.ctor(h,T.name,T.strings,this,e):T.type===6&&(U=new Kt(h,this,e)),this._$AV.push(U),T=p[++E]}b!==T?.index&&(h=B.nextNode(),b++)}return B.currentNode=V,v}p(e){let d=0;for(let p of this._$AV)p!==void 0&&(p.strings!==void 0?(p._$AI(e,p,d),d+=p.strings.length-2):p._$AI(e[d])),d++}},Q=class s{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,d,p,v){this.type=2,this._$AH=z,this._$AN=void 0,this._$AA=e,this._$AB=d,this._$AM=p,this.options=v,this._$Cv=v?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,d=this._$AM;return d!==void 0&&e?.nodeType===11&&(e=d.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,d=this){e=N(this,e,d),W(e)?e===z||e==null||e===""?(this._$AH!==z&&this._$AR(),this._$AH=z):e!==this._$AH&&e!==O&&this._(e):e._$litType$!==void 0?this.$(e):e.nodeType!==void 0?this.T(e):Ta(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==z&&W(this._$AH)?this._$AA.nextSibling.data=e:this.T(V.createTextNode(e)),this._$AH=e}$(e){let{values:d,_$litType$:p}=e,v=typeof p=="number"?this._$AC(e):(p.el===void 0&&(p.el=Z.createElement(pa(p.h,p.h[0]),this.options)),p);if(this._$AH?._$AD===v)this._$AH.p(d);else{let h=new Vt(v,this),b=h.u(this.options);h.p(d),this.T(b),this._$AH=h}}_$AC(e){let d=oa.get(e.strings);return d===void 0&&oa.set(e.strings,d=new Z(e)),d}k(e){Ft(this._$AH)||(this._$AH=[],this._$AR());let d=this._$AH,p,v=0;for(let h of e)v===d.length?d.push(p=new s(this.O(H()),this.O(H()),this,this.options)):p=d[v],p._$AI(h),v++;v<d.length&&(this._$AR(p&&p._$AB.nextSibling,v),d.length=v)}_$AR(e=this._$AA.nextSibling,d){for(this._$AP?.(!1,!0,d);e!==this._$AB;){let p=ta(e).nextSibling;ta(e).remove(),e=p}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},q=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,d,p,v,h){this.type=1,this._$AH=z,this._$AN=void 0,this.element=e,this.name=d,this._$AM=v,this.options=h,p.length>2||p[0]!==""||p[1]!==""?(this._$AH=Array(p.length-1).fill(new String),this.strings=p):this._$AH=z}_$AI(e,d=this,p,v){let h=this.strings,b=!1;if(h===void 0)e=N(this,e,d,0),b=!W(e)||e!==this._$AH&&e!==O,b&&(this._$AH=e);else{let E=e,T,U;for(e=h[0],T=0;T<h.length-1;T++)U=N(this,E[p+T],d,T),U===O&&(U=this._$AH[T]),b||(b=!W(U)||U!==this._$AH[T]),U===z?e=z:e!==z&&(e+=(U??"")+h[T+1]),this._$AH[T]=U}b&&!v&&this.j(e)}j(e){e===z?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}},Ot=class extends q{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===z?void 0:e}},Nt=class extends q{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==z)}},qt=class extends q{constructor(e,d,p,v,h){super(e,d,p,v,h),this.type=5}_$AI(e,d=this){if((e=N(this,e,d,0)??z)===O)return;let p=this._$AH,v=e===z&&p!==z||e.capture!==p.capture||e.once!==p.once||e.passive!==p.passive,h=e!==z&&(p===z||v);v&&this.element.removeEventListener(this.name,this,p),h&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},Kt=class{constructor(e,d,p){this.element=e,this.type=6,this._$AN=void 0,this._$AM=d,this.options=p}get _$AU(){return this._$AM._$AU}_$AI(e){N(this,e)}};var Ua=P.litHtmlPolyfillSupport;Ua?.(Z,Q),(P.litHtmlVersions??(P.litHtmlVersions=[])).push("3.3.3");var ua=(s,e,d)=>{let p=d?.renderBefore??e,v=p._$litPart$;if(v===void 0){let h=d?.renderBefore??null;p._$litPart$=v=new Q(e.insertBefore(H(),h),h,void 0,d??{})}return v._$AI(s),v};var J=globalThis,n=class extends A{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){var d;let e=super.createRenderRoot();return(d=this.renderOptions).renderBefore??(d.renderBefore=e.firstChild),e}update(e){let d=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=ua(d,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return O}};n._$litElement$=!0,n.finalized=!0,J.litElementHydrateSupport?.({LitElement:n});var Sa=J.litElementPolyfillSupport;Sa?.({LitElement:n});(J.litElementVersions??(J.litElementVersions=[])).push("4.2.2");(()=>{"use strict";let s={vink:'<path d="M20 6 9 17l-5-5"/>',kruis:'<path d="M18 6 6 18M6 6l12 12"/>',chevronBeneden:'<path d="m6 9 6 6 6-6"/>',chevronRechts:'<path d="m9 6 6 6-6 6"/>',chevronLinks:'<path d="m15 6-6 6 6 6"/>',pijlRechts:'<path d="M5 12h14M13 6l6 6-6 6"/>',pijlLinks:'<path d="M19 12H5M11 18l-6-6 6-6"/>',zoeken:'<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',upload:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M12 3v12M7 8l5-5 5 5"/>',download:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M12 15V3M7 10l5 5 5-5"/>',info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',waarschuwing:'<path d="M10.3 3.9 2 18a2 2 0 0 0 1.7 3h16.6A2 2 0 0 0 22 18L13.7 3.9a2 2 0 0 0-3.4 0Z"/><path d="M12 9v4M12 17h.01"/>',fout:'<circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/>',vinkCirkel:'<circle cx="12" cy="12" r="9"/><path d="m8.5 12.5 2.5 2.5 4.5-5"/>',cirkel:'<circle cx="12" cy="12" r="8"/>',klok:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',kalender:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M8 3v4M16 3v4M3 11h18"/>',document:'<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8Z"/><path d="M14 3v5h5M9 13h6M9 17h4"/>',grafiek:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',slot:'<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',gebruiker:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',afbeelding:'<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="m21 16-5-5-9 9"/>',vonk:'<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18"/>',ster:'<path d="m12 3 2.6 5.6 6 .8-4.4 4.2 1.1 6-5.3-2.9-5.3 2.9 1.1-6L3.4 9.4l6-.8Z"/>',plus:'<path d="M12 5v14M5 12h14"/>',min:'<path d="M5 12h14"/>',grip:'<circle cx="9" cy="7" r="1"/><circle cx="15" cy="7" r="1"/><circle cx="9" cy="12" r="1"/><circle cx="15" cy="12" r="1"/><circle cx="9" cy="17" r="1"/><circle cx="15" cy="17" r="1"/>',vergroot:'<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5M11 8v6M8 11h6"/>',verklein:'<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5M8 11h6"/>',draai:'<path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><path d="M21 3v5h-5"/>',herstel:'<path d="M3 12a9 9 0 1 0 9-9 9 9 0 0 0-6.4 2.6L3 8"/><path d="M3 3v5h5"/>',kopieer:'<rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',extern:'<path d="M15 3h6v6M10 14 21 3M19 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h6"/>',fles:'<path d="M9 3h6v4l2 3v9a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2v-9l2-3Z"/><path d="M7 13h10"/>',wolk:'<path d="M17 18a4 4 0 0 0 .6-8A6 6 0 0 0 6 9a3.5 3.5 0 0 0 .5 9Z"/>',wifiUit:'<path d="m2 2 20 20"/><path d="M8.5 16.5a5 5 0 0 1 7 0"/><path d="M5 12.9a10 10 0 0 1 3.2-2M19 12.9a10 10 0 0 0-1.6-1.2"/><path d="M12 20h.01"/>',sleutel:'<circle cx="7.5" cy="15.5" r="4.5"/><path d="m11 12 9-9 3 3-3 3-2-2-3 3 2 2"/>',herhaal:'<path d="M17 2l4 4-4 4"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><path d="M7 22l-4-4 4-4"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/>',tandwiel:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-2.9 1.2V21a2 2 0 1 1-4 0v-.1A1.7 1.7 0 0 0 7 19.4a1.7 1.7 0 0 0-1.9.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1A1.7 1.7 0 0 0 3 15H3a2 2 0 1 1 0-4h.1A1.7 1.7 0 0 0 4.6 7a1.7 1.7 0 0 0-.3-1.9l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1A1.7 1.7 0 0 0 9 3V3a2 2 0 1 1 4 0v.1A1.7 1.7 0 0 0 17 4.6l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1A1.7 1.7 0 0 0 21 9h.1a2 2 0 1 1 0 4H21a1.7 1.7 0 0 0-1.6 1Z"/>',lijst:'<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',vinger:'<path d="M12 3a8 8 0 0 0-8 8v3"/><path d="M12 7a4 4 0 0 0-4 4v5"/><path d="M12 11a1 1 0 0 0-1 1v6"/><path d="M16 11v3a9 9 0 0 1-1 4"/><path d="M20 11a8 8 0 0 0-3-6"/>',map:'<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/>'};function e(h,b=""){let E=s[h];return E?`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"${b?" "+b:""}>${E}</svg>`:""}let d=new Intl.NumberFormat("nl-NL",{style:"currency",currency:"EUR"}),p=new Intl.NumberFormat("nl-NL"),v={ico:e,esc(h){return String(h??"").replace(/[&<>"']/g,b=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[b])},euro(h){return d.format(h)},getal(h){return p.format(h)},luminantie(h){let b=h.replace("#",""),E=b.length===3?b.split("").map(f=>f+f).join(""):b,[T,U,a]=[0,2,4].map(f=>parseInt(E.slice(f,f+2),16)/255),u=f=>f<=.03928?f/12.92:Math.pow((f+.055)/1.055,2.4);return .2126*u(T)+.7152*u(U)+.0722*u(a)},contrast(h,b){let E=v.luminantie(h),T=v.luminantie(b);return(Math.max(E,T)+.05)/(Math.min(E,T)+.05)},token(h){let b=getComputedStyle(document.documentElement).getPropertyValue(h).trim();if(b.startsWith("#"))return b;let E=document.createElement("span");E.style.color=`var(${h})`,document.body.appendChild(E);let T=getComputedStyle(E).color;E.remove();let U=T.match(/\d+/g);return U?"#"+U.slice(0,3).map(a=>Number(a).toString(16).padStart(2,"0")).join(""):"#000000"},async kopieer(h){try{return await navigator.clipboard.writeText(h),!0}catch{try{let b=document.createElement("textarea");b.value=h,b.setAttribute("readonly",""),b.style.position="fixed",b.style.opacity="0",document.body.appendChild(b),b.select();let E=document.execCommand("copy");return b.remove(),E}catch{return!1}}}};window.ICO=e,window.DUI=v})();(function(s){"use strict";let e=0;function d(a){let u=a.dataset.decaPrefix;return u||(u="dc"+ ++e+"-",a.dataset.decaPrefix=u),u}let p=["for","aria-labelledby","aria-describedby","aria-controls","aria-owns","aria-details","aria-errormessage","aria-activedescendant","headers","form","list","popovertarget","commandfor"];function v(a){if(!a||a.nodeType!==1)return"";let u=d(a);if(a.dataset.decaGenamespaced==="ja")return u;let f=new Set;return a.querySelectorAll("[id]").forEach(_=>{_.id&&f.add(_.id)}),a.querySelectorAll("[id]").forEach(_=>{_.id=u+_.id}),a.querySelectorAll("*").forEach(_=>{for(let y of p){let t=_.getAttribute(y);if(!t)continue;let c=t.split(/\s+/).map(g=>f.has(g)?u+g:g).join(" ");c!==t&&_.setAttribute(y,c)}let j=_.getAttribute("name");j&&_.setAttribute("name",u+j);for(let y of["href","xlink:href"]){let t=_.getAttribute(y);if(t&&t.startsWith("#")){let c=t.slice(1);f.has(c)&&_.setAttribute(y,"#"+u+c)}}}),a.dataset.decaGenamespaced="ja",u}let h={actiedialoog(a){let u=globalThis.ICO,f=globalThis.DUI&&globalThis.DUI.esc,_=globalThis.DUI&&globalThis.DUI.euro,j=globalThis.DUI&&globalThis.DUI.contrast,y=globalThis.DUI&&globalThis.DUI.token,t=a.querySelector("[data-dlg]");t&&(a.querySelector("[data-open]")?.addEventListener("click",()=>t.showModal()),t.querySelectorAll("[data-sluit]").forEach(c=>c.addEventListener("click",()=>t.close())))},aftelling(a){let u=globalThis.ICO,f=globalThis.DUI&&globalThis.DUI.esc,_=globalThis.DUI&&globalThis.DUI.euro,j=globalThis.DUI&&globalThis.DUI.contrast,y=globalThis.DUI&&globalThis.DUI.token,t=a.querySelector("[data-aftelling]"),c=a.querySelector("[data-start]");if(!t||!c)return;let g=15,m=null,k=()=>{let x=String(Math.floor(g/60)).padStart(2,"0"),w=String(g%60).padStart(2,"0");t.querySelector('[data-deel="u"]').textContent="00",t.querySelector('[data-deel="m"]').textContent=x,t.querySelector('[data-deel="s"]').textContent=w};c.addEventListener("click",()=>{m&&clearInterval(m),g=15,k(),m=setInterval(()=>{g--,k(),g<=0&&(clearInterval(m),m=null)},1e3)})},"ai-knoppen"(a){let u=globalThis.ICO,f=globalThis.DUI&&globalThis.DUI.esc,_=globalThis.DUI&&globalThis.DUI.euro,j=globalThis.DUI&&globalThis.DUI.contrast,y=globalThis.DUI&&globalThis.DUI.token,t=a.querySelector("[data-uit]");a.querySelector("[data-tover]")?.addEventListener("click",()=>{t.innerHTML='<strong style="color:var(--tertiary)">Voorstel:</strong> boek deze mutatie op 4700 \xB7 Inkopen kantoor, niet op 4400.'}),a.querySelector("[data-ai]")?.addEventListener("click",()=>{t.textContent="Vraag: \u201CWat is de tegenrekening bij deze leverancier?\u201D"})},bedragveld(a){let u=globalThis.ICO,f=globalThis.DUI&&globalThis.DUI.esc,_=globalThis.DUI&&globalThis.DUI.euro,j=globalThis.DUI&&globalThis.DUI.contrast,y=globalThis.DUI&&globalThis.DUI.token,t=a.querySelector("#"+d(a)+"bv-bedrag"),c=a.querySelector("[data-uitleg]");t&&t.addEventListener("blur",()=>{let g=t.value.replace(/[^0-9,.-]/g,""),m=Number(g.replace(/\./g,"").replace(",","."));Number.isFinite(m)&&m>0&&(t.value=new Intl.NumberFormat("nl-NL",{minimumFractionDigits:2,maximumFractionDigits:2}).format(m),c.textContent=`Gelezen als ${_(m)}.`)})},bestandskiezer(a){let u=globalThis.ICO,f=globalThis.DUI&&globalThis.DUI.esc,_=globalThis.DUI&&globalThis.DUI.euro,j=globalThis.DUI&&globalThis.DUI.contrast,y=globalThis.DUI&&globalThis.DUI.token,t=a.querySelector(".bestandskiezer"),c=t?.querySelector('input[type="file"]'),g=t?.querySelector("[data-bestand]");t&&(c?.addEventListener("change",()=>{g.textContent=c.files?.[0]?`Gekozen: ${c.files[0].name}`:""}),["dragenter","dragover"].forEach(m=>t.addEventListener(m,k=>{k.preventDefault(),t.classList.add("is-over")})),["dragleave","drop"].forEach(m=>t.addEventListener(m,k=>{k.preventDefault(),t.classList.remove("is-over")})),t.addEventListener("drop",m=>{let k=m.dataTransfer?.files?.[0];k&&(g.textContent=`Klaar om te uploaden: ${k.name}`)}))},bewaarstatus(a){let u=globalThis.ICO,f=globalThis.DUI&&globalThis.DUI.esc,_=globalThis.DUI&&globalThis.DUI.euro,j=globalThis.DUI&&globalThis.DUI.contrast,y=globalThis.DUI&&globalThis.DUI.token,t=a.querySelector("[data-bewaar]"),c=a.querySelector("[data-bewaard]");t&&t.addEventListener("click",()=>{c.textContent="Bewaren\u2026",t.disabled=!0,setTimeout(()=>{c.textContent=`Bewaard om ${new Date().toLocaleTimeString("nl-NL",{hour:"2-digit",minute:"2-digit"})}`,t.disabled=!1},900)})},bronfilter(a){let u=globalThis.ICO,f=globalThis.DUI&&globalThis.DUI.esc,_=globalThis.DUI&&globalThis.DUI.euro,j=globalThis.DUI&&globalThis.DUI.contrast,y=globalThis.DUI&&globalThis.DUI.token,t=[...a.querySelectorAll("[data-bron] button")],c=a.querySelector("[data-uit]");t.forEach(g=>g.addEventListener("click",()=>{t.forEach(m=>m.setAttribute("aria-pressed","false")),g.setAttribute("aria-pressed","true"),c.textContent=g.textContent==="Alles"?"Alle herkomsten":`Alleen: ${g.textContent.toLowerCase()}`}))},codeveld(a){let u=globalThis.ICO,f=globalThis.DUI&&globalThis.DUI.esc,_=globalThis.DUI&&globalThis.DUI.euro,j=globalThis.DUI&&globalThis.DUI.contrast,y=globalThis.DUI&&globalThis.DUI.token,t=a.querySelector("#"+d(a)+"cv-code");t&&t.addEventListener("input",()=>{t.value=t.value.toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,8)})},datumveld(a){let u=globalThis.ICO,f=globalThis.DUI&&globalThis.DUI.esc,_=globalThis.DUI&&globalThis.DUI.euro,j=globalThis.DUI&&globalThis.DUI.contrast,y=globalThis.DUI&&globalThis.DUI.token,t=a.querySelector("#"+d(a)+"dv-datum"),c=a.querySelector("#"+d(a)+"dv-hulp");t&&t.addEventListener("blur",()=>{let g=t.value.match(/^(\d{1,2})-(\d{1,2})-(\d{4})$/);g&&(()=>{let[k,x,w]=[Number(g[1]),Number(g[2]),Number(g[3])],C=new Date(w,x-1,k);return C.getDate()===k&&C.getMonth()===x-1})()?(t.removeAttribute("aria-invalid"),c.textContent=`Gelezen als ${new Date(Number(g[3]),Number(g[2])-1,Number(g[1])).toLocaleDateString("nl-NL",{weekday:"long",day:"numeric",month:"long",year:"numeric"})}.`,c.style.color=""):(t.setAttribute("aria-invalid","true"),c.textContent="Deze datum bestaat niet. Gebruik dd-mm-jjjj.",c.style.color="var(--kritiek-tekst)")})},dialoog(a){let u=globalThis.ICO,f=globalThis.DUI&&globalThis.DUI.esc,_=globalThis.DUI&&globalThis.DUI.euro,j=globalThis.DUI&&globalThis.DUI.contrast,y=globalThis.DUI&&globalThis.DUI.token,t=a.querySelector("[data-dlg]");t&&(a.querySelector("[data-open]")?.addEventListener("click",()=>t.showModal()),t.querySelectorAll("[data-sluit]").forEach(c=>c.addEventListener("click",()=>t.close())),t.addEventListener("click",c=>{c.target===t&&t.close()}))},documentviewer(a){let u=globalThis.ICO,f=globalThis.DUI&&globalThis.DUI.esc,_=globalThis.DUI&&globalThis.DUI.euro,j=globalThis.DUI&&globalThis.DUI.contrast,y=globalThis.DUI&&globalThis.DUI.token,t=a.querySelector("[data-vel]");if(!t)return;let c=1,g=0,m=()=>t.style.transform=`scale(${c}) rotate(${g}deg)`;a.querySelector("[data-in]")?.addEventListener("click",()=>{c=Math.min(1.9,c+.2),m()}),a.querySelector("[data-uit]")?.addEventListener("click",()=>{c=Math.max(.7,c-.2),m()}),a.querySelector("[data-draai]")?.addEventListener("click",()=>{g=(g+90)%360,m()})},getalveld(a){let u=globalThis.ICO,f=globalThis.DUI&&globalThis.DUI.esc,_=globalThis.DUI&&globalThis.DUI.euro,j=globalThis.DUI&&globalThis.DUI.contrast,y=globalThis.DUI&&globalThis.DUI.token,t=a.querySelector("#"+d(a)+"gv-aantal");if(!t)return;let c=g=>{let m=Math.max(1,(parseInt(t.value,10)||0)+g);t.value=String(m)};a.querySelector("[data-min]")?.addEventListener("click",()=>c(-1)),a.querySelector("[data-plus]")?.addEventListener("click",()=>c(1))},handelingregel(a){let u=globalThis.ICO,f=globalThis.DUI&&globalThis.DUI.esc,_=globalThis.DUI&&globalThis.DUI.euro,j=globalThis.DUI&&globalThis.DUI.contrast,y=globalThis.DUI&&globalThis.DUI.token;a.querySelector("[data-ongedaan]")?.addEventListener("click",()=>{let t=a.querySelector("[data-uit]");t.textContent="Teruggezet. De mutatie staat weer in de lijst.",t.style.color="var(--succes-tekst)"})},hulpknop(a){let u=globalThis.ICO,f=globalThis.DUI&&globalThis.DUI.esc,_=globalThis.DUI&&globalThis.DUI.euro,j=globalThis.DUI&&globalThis.DUI.contrast,y=globalThis.DUI&&globalThis.DUI.token,t=a.querySelector("[data-hulp]"),c=a.querySelector("[data-paneel]");!t||!c||t.addEventListener("click",()=>{let g=t.getAttribute("aria-expanded")==="true";t.setAttribute("aria-expanded",String(!g)),c.hidden=g})},kalender(a){let u=globalThis.ICO,f=globalThis.DUI&&globalThis.DUI.esc,_=globalThis.DUI&&globalThis.DUI.euro,j=globalThis.DUI&&globalThis.DUI.contrast,y=globalThis.DUI&&globalThis.DUI.token,t=a.querySelector("[data-kalender]");if(!t)return;let c=2026,g=2,m=14,k=["januari","februari","maart","april","mei","juni","juli","augustus","september","oktober","november","december"],x=()=>{let C=(new Date(c,g,1).getDay()+6)%7,I=new Date(c,g+1,0).getDate(),M=new Date(c,g,0).getDate(),D="";for(let S=C-1;S>=0;S--)D+=`<button class="kalender__dag kalender__dag--buiten" tabindex="-1">${M-S}</button>`;for(let S=1;S<=I;S++)D+=`<button class="kalender__dag${c===2026&&g===2&&S===14?" kalender__dag--vandaag":""}" data-dag="${S}" aria-pressed="${S===m}">${S}</button>`;let L=(7-(C+I)%7)%7;for(let S=1;S<=L;S++)D+=`<button class="kalender__dag kalender__dag--buiten" tabindex="-1">${S}</button>`;t.innerHTML=`
                <div class="kalender__kop">
                  <div class="kalender__titel">${k[g]} ${c}</div>
                  <div class="kalender__nav">
                    <button data-vorige aria-label="Vorige maand">${u("chevronLinks")}</button>
                    <button data-volgende aria-label="Volgende maand">${u("chevronRechts")}</button>
                  </div>
                </div>
                <div class="kalender__dagen" aria-hidden="true"><span>ma</span><span>di</span><span>wo</span><span>do</span><span>vr</span><span>za</span><span>zo</span></div>
                <div class="kalender__raster">${D}</div>`,t.querySelectorAll("[data-dag]").forEach(S=>{S.addEventListener("click",()=>{m=Number(S.dataset.dag),x()})}),t.querySelector("[data-vorige]").addEventListener("click",()=>{g--,g<0&&(g=11,c--),x()}),t.querySelector("[data-volgende]").addEventListener("click",()=>{g++,g>11&&(g=0,c++),x()})};x()},kleurkiezer(a){let u=globalThis.ICO,f=globalThis.DUI&&globalThis.DUI.esc,_=globalThis.DUI&&globalThis.DUI.euro,j=globalThis.DUI&&globalThis.DUI.contrast,y=globalThis.DUI&&globalThis.DUI.token,t=c=>{let g=c.dataset.kleur,m=a.querySelector(`[data-contrast="${g}"]`),k=y("--surface-lowest"),x=j(c.value,k);m.textContent=`${x.toFixed(1)}:1`,m.className=`kleurkiezer__contrast ${x>=3?"kleurkiezer__contrast--goed":"kleurkiezer__contrast--matig"}`,m.title=x>=3?"Haalt 3:1 voor grafische elementen":"Haalt 3:1 niet; kies een donkerder kleur",a.querySelectorAll(".grafiek__legenda i")[Number(g)-1].style.background=c.value};a.querySelectorAll("[data-kleur]").forEach(c=>{t(c),c.addEventListener("input",()=>t(c))})},kleurveld(a){let u=globalThis.ICO,f=globalThis.DUI&&globalThis.DUI.esc,_=globalThis.DUI&&globalThis.DUI.euro,j=globalThis.DUI&&globalThis.DUI.contrast,y=globalThis.DUI&&globalThis.DUI.token,t=a.querySelector('input[type="color"]'),c=a.querySelector("[data-waarde]"),g=a.querySelector(".kleurveld__vak");if(!t)return;let m=w=>{t.value=w,c.textContent=w.toUpperCase(),g.style.background=w,a.querySelectorAll(".kleurstaal button").forEach(C=>C.setAttribute("aria-pressed",String(C.style.background===k(w))))},k=w=>{let C=parseInt(w.slice(1),16);return`rgb(${C>>16&255}, ${C>>8&255}, ${C&255})`};t.addEventListener("input",()=>m(t.value)),a.querySelectorAll(".kleurstaal button").forEach(w=>{w.addEventListener("click",()=>m(w.style.background.startsWith("#")?w.style.background:x(w.style.background)))});function x(w){let C=w.match(/\d+/g);return C?"#"+C.slice(0,3).map(I=>Number(I).toString(16).padStart(2,"0")).join(""):"#2b3bc4"}},knop(a){let u=globalThis.ICO,f=globalThis.DUI&&globalThis.DUI.esc,_=globalThis.DUI&&globalThis.DUI.euro,j=globalThis.DUI&&globalThis.DUI.contrast,y=globalThis.DUI&&globalThis.DUI.token,t=a.querySelector("[data-boek]");t&&t.addEventListener("click",()=>{t.dataset.bezig||(t.dataset.bezig="ja",t.disabled=!0,t.innerHTML='<span class="knop__spinner"></span>Boeken',setTimeout(()=>{t.innerHTML=`${u("vink")}Geboekt`,t.classList.remove("knop--primair"),t.classList.add("knop--secundair"),setTimeout(()=>{t.innerHTML="Boeken",t.classList.add("knop--primair"),t.classList.remove("knop--secundair"),t.disabled=!1,delete t.dataset.bezig},1600)},1100))})},knoppengroep(a){let u=globalThis.ICO,f=globalThis.DUI&&globalThis.DUI.esc,_=globalThis.DUI&&globalThis.DUI.euro,j=globalThis.DUI&&globalThis.DUI.contrast,y=globalThis.DUI&&globalThis.DUI.token,t=[...a.querySelectorAll(".knoppengroep button")],c=a.querySelector("[data-uit]");t.forEach(g=>g.addEventListener("click",()=>{t.forEach(m=>m.setAttribute("aria-pressed","false")),g.setAttribute("aria-pressed","true"),c.textContent=`Weergave: ${g.textContent.toLowerCase()}`}))},maskerveld(a){let u=globalThis.ICO,f=globalThis.DUI&&globalThis.DUI.esc,_=globalThis.DUI&&globalThis.DUI.euro,j=globalThis.DUI&&globalThis.DUI.contrast,y=globalThis.DUI&&globalThis.DUI.token,t=[...a.querySelectorAll(".maskerveld__vak")],c=a.querySelector("[data-melding]");t.forEach((g,m)=>{g.addEventListener("input",()=>{g.value=g.value.toUpperCase().replace(/[^A-Z0-9]/g,""),g.value&&m<t.length-1&&t[m+1].focus();let k=t.every(x=>x.value);c.textContent=k?"Code compleet: "+t.map(x=>x.value).join(""):"Vier tekens van de controlecode.",c.style.color=k?"var(--succes-tekst)":""}),g.addEventListener("keydown",k=>{k.key==="Backspace"&&!g.value&&m>0&&t[m-1].focus()})}),t[0].focus()},"meer-uitleg"(a){let u=globalThis.ICO,f=globalThis.DUI&&globalThis.DUI.esc,_=globalThis.DUI&&globalThis.DUI.euro,j=globalThis.DUI&&globalThis.DUI.contrast,y=globalThis.DUI&&globalThis.DUI.token,t=a.querySelector(".meer-uitleg__knop"),c=a.querySelector("#"+d(a)+"mu-inhoud");!t||!c||t.addEventListener("click",()=>{let g=t.getAttribute("aria-expanded")==="true";t.setAttribute("aria-expanded",String(!g)),c.hidden=g})},melding(a){let u=globalThis.ICO,f=globalThis.DUI&&globalThis.DUI.esc,_=globalThis.DUI&&globalThis.DUI.euro,j=globalThis.DUI&&globalThis.DUI.contrast,y=globalThis.DUI&&globalThis.DUI.token;a.querySelectorAll("[data-sluit]").forEach(t=>{t.addEventListener("click",()=>t.closest(".melding")?.remove())})},paginering(a){let u=globalThis.ICO,f=globalThis.DUI&&globalThis.DUI.esc,_=globalThis.DUI&&globalThis.DUI.euro,j=globalThis.DUI&&globalThis.DUI.contrast,y=globalThis.DUI&&globalThis.DUI.token,t=a.querySelector("[data-pager]"),c=a.querySelector("[data-paginakop]");if(!t)return;let g=[...t.querySelectorAll("[data-pagina]")],m=1,k=x=>{m=Math.min(5,Math.max(1,x)),g.forEach(w=>w.setAttribute("aria-current",Number(w.dataset.pagina)===m?"page":"false")),c&&(c.textContent=`Pagina ${m} van 5 \xB7 24 rijen`)};g.forEach(x=>x.addEventListener("click",()=>k(Number(x.dataset.pagina)))),t.querySelectorAll("[data-stap]").forEach(x=>x.addEventListener("click",()=>k(m+Number(x.dataset.stap))))},periodekiezer(a){let u=globalThis.ICO,f=globalThis.DUI&&globalThis.DUI.esc,_=globalThis.DUI&&globalThis.DUI.euro,j=globalThis.DUI&&globalThis.DUI.contrast,y=globalThis.DUI&&globalThis.DUI.token;a.querySelectorAll(".periodekiezer button").forEach(t=>{t.addEventListener("click",()=>{a.querySelectorAll(".periodekiezer button").forEach(c=>c.setAttribute("aria-pressed","false")),t.setAttribute("aria-pressed","true")})})},"qr-code"(a){let u=globalThis.ICO,f=globalThis.DUI&&globalThis.DUI.esc,_=globalThis.DUI&&globalThis.DUI.euro,j=globalThis.DUI&&globalThis.DUI.contrast,y=globalThis.DUI&&globalThis.DUI.token,t=a.querySelector("[data-qr]");if(!t)return;let c=21,g="DecaUI-2026",m=2166136261;for(let C=0;C<g.length;C++)m^=g.charCodeAt(C),m=Math.imul(m,16777619);let k=()=>(m^=m<<13,m^=m>>>17,m^=m<<5,(m>>>0)/4294967296),x="",w=(C,I,M,D)=>{if(C<7&&I<7){let L=C===0||C===6||I===0||I===6,S=C>=2&&C<=4&&I>=2&&I<=4;return L||S}return null};for(let C=0;C<c;C++)for(let I=0;I<c;I++){let M=k()>.52,D=w(C,I);D!==null&&(M=D);let L=w(c-1-C,c-1-I);L!==null&&(M=L),x+=`<i data-aan="${M?"ja":"nee"}"></i>`}t.innerHTML=`<div class="qr" role="img" aria-label="QR-code met een herstelsleutel">${x}</div>`},reactiedraad(a){let u=globalThis.ICO,f=globalThis.DUI&&globalThis.DUI.esc,_=globalThis.DUI&&globalThis.DUI.euro,j=globalThis.DUI&&globalThis.DUI.contrast,y=globalThis.DUI&&globalThis.DUI.token,t=a.querySelector("[data-invoer]"),c=a.querySelector("[data-stuur]"),g=a.querySelector(".reactiedraad");if(!t||!g)return;let m=()=>{let k=t.value.trim();if(!k)return;let x=document.createElement("div");x.className="reactie reactie--eigen",x.innerHTML=`<span class="reactie__bol">JW</span><div class="reactie__vlak"><div class="reactie__kop"><b>Jan Willem</b><span>nu</span></div><span>${f(k)}</span></div>`,g.insertBefore(x,t.parentElement),t.value=""};c?.addEventListener("click",m),t.addEventListener("keydown",k=>{k.key==="Enter"&&m()})},schakelaar(a){let u=globalThis.ICO,f=globalThis.DUI&&globalThis.DUI.esc,_=globalThis.DUI&&globalThis.DUI.euro,j=globalThis.DUI&&globalThis.DUI.contrast,y=globalThis.DUI&&globalThis.DUI.token;a.querySelectorAll(".schakelaar input").forEach(t=>{let c=t.closest(".schakelaar").querySelector("[data-stand]"),g=()=>{c&&(c.textContent=t.checked?"Aan":"Uit")};t.addEventListener("change",g),g()})},selectievakje(a){let u=globalThis.ICO,f=globalThis.DUI&&globalThis.DUI.esc,_=globalThis.DUI&&globalThis.DUI.euro,j=globalThis.DUI&&globalThis.DUI.contrast,y=globalThis.DUI&&globalThis.DUI.token,t=a.querySelector("[data-alles]"),c=[...a.querySelectorAll("[data-kind]")];if(!t)return;let g=a.querySelector(".selectievakje__tekst small"),m=()=>{let k=c.filter(x=>x.checked).length;t.checked=k===c.length,t.indeterminate=k>0&&k<c.length,g&&(g.textContent=`${k} van ${c.length} geselecteerd`)};t.addEventListener("change",()=>{c.forEach(k=>k.checked=t.checked),m()}),c.forEach(k=>k.addEventListener("change",m)),m()},sleepzones(a){let u=globalThis.ICO,f=globalThis.DUI&&globalThis.DUI.esc,_=globalThis.DUI&&globalThis.DUI.euro,j=globalThis.DUI&&globalThis.DUI.contrast,y=globalThis.DUI&&globalThis.DUI.token,t=[...a.querySelectorAll("[data-zone]")],c=null,g=()=>t.forEach(m=>m.querySelector("[data-tel]").textContent=m.querySelectorAll(".sleepitem").length);a.querySelectorAll(".sleepitem").forEach(m=>{m.addEventListener("dragstart",()=>c=m),m.addEventListener("dragend",()=>c=null),m.addEventListener("click",k=>{let x=k.target.closest("[data-naar]");if(!x)return;a.querySelector(`[data-zone="${x.dataset.naar}"]`).appendChild(m),x.dataset.naar=x.dataset.naar==="doel"?"bron":"doel",x.innerHTML=x.dataset.naar==="doel"?u("chevronRechts"):u("chevronLinks"),x.setAttribute("aria-label",x.dataset.naar==="doel"?"Naar gekoppeld":"Terug naar niet gekoppeld"),g()})}),t.forEach(m=>{m.addEventListener("dragover",k=>{k.preventDefault(),m.classList.add("is-over")}),m.addEventListener("dragleave",()=>m.classList.remove("is-over")),m.addEventListener("drop",k=>{k.preventDefault(),m.classList.remove("is-over"),c&&m.appendChild(c),g()})}),g()},sorteerbaar(a){let u=globalThis.ICO,f=globalThis.DUI&&globalThis.DUI.esc,_=globalThis.DUI&&globalThis.DUI.euro,j=globalThis.DUI&&globalThis.DUI.contrast,y=globalThis.DUI&&globalThis.DUI.token,t=a.querySelector("[data-lijst]"),c=a.querySelector("#"+d(a)+"sr-op");if(!t||!c)return;let g=[{naam:"Bakkerij De Vries",datum:"14-03",bedrag:84.5},{naam:"Van Dijk Installaties",datum:"11-03",bedrag:2180},{naam:"Studio Noord",datum:"13-03",bedrag:1250}],m=()=>{let k=c.value,x=[...g].sort((w,C)=>k==="bedrag"?C.bedrag-w.bedrag:k==="naam"?w.naam.localeCompare(C.naam,"nl"):C.datum.localeCompare(w.datum));t.innerHTML=x.map(w=>`<li style="display:flex;justify-content:space-between;gap:.5rem;padding:.3rem .4rem;background:var(--surface-low);border-radius:5px"><span>${w.naam}</span><span class="bedrag">${_(w.bedrag)}</span></li>`).join("")};c.addEventListener("change",m),m()},syncstatus(a){let u=globalThis.ICO,f=globalThis.DUI&&globalThis.DUI.esc,_=globalThis.DUI&&globalThis.DUI.euro,j=globalThis.DUI&&globalThis.DUI.contrast,y=globalThis.DUI&&globalThis.DUI.token,t=a.querySelector("[data-sync]");t&&(t.classList.add("syncstatus--bezig"),setTimeout(()=>{t.classList.remove("syncstatus--bezig"),a.querySelector("[data-synctekst]").textContent="Bijgewerkt 14:05"},2600))},tabel(a){let u=globalThis.ICO,f=globalThis.DUI&&globalThis.DUI.esc,_=globalThis.DUI&&globalThis.DUI.euro,j=globalThis.DUI&&globalThis.DUI.contrast,y=globalThis.DUI&&globalThis.DUI.token,t=a.querySelector("[data-tabel]");if(!t)return;let c=t.querySelector("tbody"),g=null,m=!0;t.querySelectorAll("[data-sorteer]").forEach(k=>{k.addEventListener("click",()=>{let x=k.dataset.sorteer;m=g===x?!m:!0,g=x,t.querySelectorAll("th").forEach(C=>C.removeAttribute("aria-sort")),k.closest("th").setAttribute("aria-sort",m?"ascending":"descending");let w=[...c.querySelectorAll("tr")];w.sort((C,I)=>{let M={naam:0,datum:1,bedrag:2}[x],D=Ht=>{let $t=Ht.children[M].textContent.trim();return x==="bedrag"?Number($t.replace(/[^0-9,-]/g,"").replace(/\./g,"").replace(",",".")):x==="datum"?$t.split("-").reverse().join(""):$t.toLowerCase()},L=D(C),S=D(I);return(L<S?-1:L>S?1:0)*(m?1:-1)}),w.forEach(C=>c.appendChild(C))})})},tabelhulp(a){let u=globalThis.ICO,f=globalThis.DUI&&globalThis.DUI.esc,_=globalThis.DUI&&globalThis.DUI.euro,j=globalThis.DUI&&globalThis.DUI.contrast,y=globalThis.DUI&&globalThis.DUI.token,t=[...a.querySelectorAll("[data-filter]")],c=a.querySelector("[data-telling]");t.forEach(g=>g.addEventListener("click",()=>{t.forEach(m=>m.setAttribute("aria-pressed","false")),g.setAttribute("aria-pressed","true"),c&&(c.textContent=g.textContent==="Alles"?"24 rijen":"9 rijen")}))},takenlijst(a){let u=globalThis.ICO,f=globalThis.DUI&&globalThis.DUI.esc,_=globalThis.DUI&&globalThis.DUI.euro,j=globalThis.DUI&&globalThis.DUI.contrast,y=globalThis.DUI&&globalThis.DUI.token,t=a.querySelector("[data-taken]"),c=a.querySelector("[data-taaktelling]");if(!t)return;let g=()=>{let m=[...t.querySelectorAll(".taak")],k=0;m.forEach(x=>{let w=x.querySelector("input")?.checked;x.classList.toggle("taak--klaar",!!w),x.dataset.klaar=w?"ja":"nee",w&&k++}),c&&(c.textContent=`${k} van ${m.length} klaar`)};t.querySelectorAll("input").forEach(m=>m.addEventListener("change",g)),g()},terugdraaidialoog(a){let u=globalThis.ICO,f=globalThis.DUI&&globalThis.DUI.esc,_=globalThis.DUI&&globalThis.DUI.euro,j=globalThis.DUI&&globalThis.DUI.contrast,y=globalThis.DUI&&globalThis.DUI.token,t=a.querySelector("[data-dlg]");t&&(a.querySelector("[data-open]")?.addEventListener("click",()=>t.showModal()),t.querySelectorAll("[data-sluit]").forEach(c=>c.addEventListener("click",()=>t.close())))},tijdveld(a){let u=globalThis.ICO,f=globalThis.DUI&&globalThis.DUI.esc,_=globalThis.DUI&&globalThis.DUI.euro,j=globalThis.DUI&&globalThis.DUI.contrast,y=globalThis.DUI&&globalThis.DUI.token,t=a.querySelector("#"+d(a)+"tv-tijd"),c=a.querySelector("[data-gesproken]");t&&t.addEventListener("input",()=>{let[g,m]=t.value.split(":").map(Number);if(Number.isNaN(g)){c.textContent="Vul een tijd in.";return}let k=g%12===0?12:g%12,x=m===0?"uur":m===30?"half":`${m} minuten over`,w=g<12?"'s ochtends":g<18?"'s middags":"'s avonds";c.textContent=m===30?`Half ${k+(g===0?1:0)} ${w}`:`${k} ${x} ${w}`})},tipprompt(a){let u=globalThis.ICO,f=globalThis.DUI&&globalThis.DUI.esc,_=globalThis.DUI&&globalThis.DUI.euro,j=globalThis.DUI&&globalThis.DUI.contrast,y=globalThis.DUI&&globalThis.DUI.token,t=a.querySelector("[data-tip]");a.querySelector("[data-toe]")?.addEventListener("click",()=>{t.innerHTML=`<div class="tipprompt__kop">${u("vinkCirkel")}Toegepast</div><div class="tipprompt__tekst">Vijf regels zijn ingevuld. Controleer ze voordat u boekt.</div>`}),a.querySelector("[data-weg]")?.addEventListener("click",()=>t.remove())},uitklapper(a){let u=globalThis.ICO,f=globalThis.DUI&&globalThis.DUI.esc,_=globalThis.DUI&&globalThis.DUI.euro,j=globalThis.DUI&&globalThis.DUI.contrast,y=globalThis.DUI&&globalThis.DUI.token;a.querySelectorAll(".uitklapper__kop").forEach(t=>{t.addEventListener("click",()=>{t.setAttribute("aria-expanded",t.getAttribute("aria-expanded")==="true"?"false":"true")})})},velduitleg(a){let u=globalThis.ICO,f=globalThis.DUI&&globalThis.DUI.esc,_=globalThis.DUI&&globalThis.DUI.euro,j=globalThis.DUI&&globalThis.DUI.contrast,y=globalThis.DUI&&globalThis.DUI.token,t=a.querySelector("[data-tip]"),c=a.querySelector("[data-uitleg]");!t||!c||t.addEventListener("click",()=>{c.hidden=!c.hidden})},verbindingsstatus(a){let u=globalThis.ICO,f=globalThis.DUI&&globalThis.DUI.esc,_=globalThis.DUI&&globalThis.DUI.euro,j=globalThis.DUI&&globalThis.DUI.contrast,y=globalThis.DUI&&globalThis.DUI.token,t=a.querySelector("[data-wissel]"),c=a.querySelector("[data-verbinding]");!t||!c||t.addEventListener("click",()=>{let g=c.classList.toggle("statusitem--fout");c.querySelector("[data-tekst]").textContent=g?"Offline":"Online",t.textContent=g?"Simuleer online":"Simuleer offline"})},voortgangsbalk(a){let u=globalThis.ICO,f=globalThis.DUI&&globalThis.DUI.esc,_=globalThis.DUI&&globalThis.DUI.euro,j=globalThis.DUI&&globalThis.DUI.contrast,y=globalThis.DUI&&globalThis.DUI.token,t=a.querySelector("[data-vulling]"),c=a.querySelector("[data-pct]"),g=a.querySelector("[data-verder]");if(!t)return;let m=40;g?.addEventListener("click",()=>{m=Math.min(100,m+10),t.style.width=`${m}%`,c.textContent=`${m}%`,m===100&&(t.classList.add("voortgang__vulling--succes"),c.textContent="Klaar",g.disabled=!0)})},wizard(a){let u=globalThis.ICO,f=globalThis.DUI&&globalThis.DUI.esc,_=globalThis.DUI&&globalThis.DUI.euro,j=globalThis.DUI&&globalThis.DUI.contrast,y=globalThis.DUI&&globalThis.DUI.token,t=a.querySelector("[data-wizard]");if(!t)return;let c=[...t.querySelectorAll(".stapper__stap")],g=t.querySelector("[data-vlak]"),m=t.querySelector("[data-terug]"),k=t.querySelector("[data-verder]"),x=["Stap 1 van 3 \xB7 Wie ontvangt de factuur?",`Stap 2 van 3 \xB7 Welk bedrag? <strong style="display:block;margin-top:.3rem">${_(1250)}</strong>`,"Stap 3 van 3 \xB7 Klaar om te boeken."],w=0,C=()=>{c.forEach((I,M)=>{I.classList.toggle("stapper__stap--klaar",M<w),I.classList.toggle("stapper__stap--actief",M===w),I.querySelector(".stapper__bol").innerHTML=M<w?u("vink"):String(M+1)}),g.innerHTML=w===2?`<div class="melding melding--succes"><span class="melding__icoon">${u("vinkCirkel")}</span><span class="melding__tekst"><b>Alles ingevuld</b>U kunt de boeking nu afronden.</span></div>`:x[w],m.disabled=w===0,k.innerHTML=w===2?`${u("vink")}Boeken`:`Volgende${u("pijlRechts")}`};m.addEventListener("click",()=>{w=Math.max(0,w-1),C()}),k.addEventListener("click",()=>{if(w===2){k.innerHTML=`${u("vink")}Geboekt`,k.disabled=!0;return}w++,C()}),C()},zoekkeuze(a){let u=globalThis.ICO,f=globalThis.DUI&&globalThis.DUI.esc,_=globalThis.DUI&&globalThis.DUI.euro,j=globalThis.DUI&&globalThis.DUI.contrast,y=globalThis.DUI&&globalThis.DUI.token,t=a.querySelector("#"+d(a)+"zk-in"),c=a.querySelector("#"+d(a)+"zk-lijst");if(!t||!c)return;let g=["Bakkerij De Vries","Studio Noord","Gemeente Groningen","Van Dijk Installaties","Kantoor van Zant"],m=k=>{let x=k.toLowerCase().trim(),w=g.filter(C=>C.toLowerCase().includes(x));c.innerHTML=w.length?w.map(C=>`<li class="zoekkeuze__optie" role="option" tabindex="-1">${u("gebruiker")}${C}</li>`).join(""):'<li class="zoekkeuze__optie" role="option" aria-disabled="true">Geen resultaat</li>',c.hidden=!1,t.setAttribute("aria-expanded","true")};t.addEventListener("input",()=>m(t.value)),t.addEventListener("focus",()=>m(t.value)),c.addEventListener("click",k=>{let x=k.target.closest(".zoekkeuze__optie");!x||x.getAttribute("aria-disabled")||(t.value=x.textContent.trim(),c.hidden=!0,t.setAttribute("aria-expanded","false"),t.focus())}),t.addEventListener("blur",()=>setTimeout(()=>c.hidden=!0,140))},zoekveld(a){let u=globalThis.ICO,f=globalThis.DUI&&globalThis.DUI.esc,_=globalThis.DUI&&globalThis.DUI.euro,j=globalThis.DUI&&globalThis.DUI.contrast,y=globalThis.DUI&&globalThis.DUI.token,t=a.querySelector("#"+d(a)+"zv-in"),c=a.querySelector("[data-wis]"),g=a.querySelector("[data-telling]");if(!t)return;let m=()=>{let k=t.value.trim();c.style.display=k?"grid":"none",g.textContent=k?`Filter op \u201C${k}\u201D`:"24 mutaties"};t.addEventListener("input",m),c.addEventListener("click",()=>{t.value="",t.focus(),m()})}},b={aantal:{id:"aantal",naam:"Aantal",categorie:"Weergave van getallen",heeftGedrag:!1,standaard:"Plus \xE9\xE9n",accent:null},actiedialoog:{id:"actiedialoog",naam:"Actiedialoog",categorie:"Vensters en context",heeftGedrag:!0,standaard:"Venster uit zijn knop",accent:null},adresveld:{id:"adresveld",naam:"Adresveld",categorie:"Formulieren en invoer",heeftGedrag:!1,standaard:"Live envelopvoorbeeld",accent:null},afbeelding:{id:"afbeelding",naam:"Afbeelding",categorie:"Formulier- en weergavebouwstenen",heeftGedrag:!1,standaard:"Terugval met herstel",accent:null},aftelling:{id:"aftelling",naam:"Aftelling",categorie:"Meerstapsformulieren",heeftGedrag:!0,standaard:"Laatste minuut in aandacht",accent:null},"ai-knoppen":{id:"ai-knoppen",naam:"AiKnop",categorie:"AI en begeleiding",heeftGedrag:!0,standaard:"Glinsterend pictogram",accent:"Voorstel klaar met teller"},"ai-statusitem":{id:"ai-statusitem",naam:"AiStatusitem",categorie:"Statusbalkonderdelen",heeftGedrag:!1,standaard:"Vullende chip",accent:"Klaar-moment"},bannerkaart:{id:"bannerkaart",naam:"BannerKaart",categorie:"AI en begeleiding",heeftGedrag:!1,standaard:"Uitleg die openvouwt",accent:null},bedrag:{id:"bedrag",naam:"Bedrag",categorie:"Weergave van getallen",heeftGedrag:!1,standaard:"Oplichten bij wijziging",accent:null},bedragveld:{id:"bedragveld",naam:"Bedragveld",categorie:"Formulieren en invoer",heeftGedrag:!0,standaard:"Duizendtallen tijdens typen",accent:null},bestandskiezer:{id:"bestandskiezer",naam:"Bestandskiezer",categorie:"Formulieren en invoer",heeftGedrag:!0,standaard:"Voortgangsring om het bestandsicoon",accent:null},bewaarstatus:{id:"bewaarstatus",naam:"Bewaarstatus",categorie:"Statusbalkonderdelen",heeftGedrag:!0,standaard:"Stand vloeit over",accent:"Vinkje na opslaan"},briefdocument:{id:"briefdocument",naam:"BriefDocument",categorie:"Documenten en rapporten",heeftGedrag:!1,standaard:"Verzenden vraagt bevestiging",accent:null},bronfilter:{id:"bronfilter",naam:"Bronfilter",categorie:"Register van handelingen: revisie, ongedaan maken en terugdraaien",heeftGedrag:!0,standaard:"Markering glijdt naar de bron",accent:null},codeblok:{id:"codeblok",naam:"Codeblok",categorie:"Meerstapsformulieren",heeftGedrag:!1,standaard:"Rustig met focusrand",accent:"Groep onder de aanwijzer"},codeveld:{id:"codeveld",naam:"Codeveld",categorie:"Formulieren en invoer",heeftGedrag:!0,standaard:"Controle met status",accent:null},datatabel:{id:"datatabel",naam:"DataTabel",categorie:"Lijsten, tabellen en paginering",heeftGedrag:!1,standaard:"Selectie met lopende som",accent:null},datumbereik:{id:"datumbereik",naam:"Datumbereik",categorie:"Formulieren en invoer",heeftGedrag:!1,standaard:"Dagenteller met periode in woorden",accent:null},datumveld:{id:"datumveld",naam:"Datumveld",categorie:"Formulieren en invoer",heeftGedrag:!0,standaard:"Lezing in gewone taal",accent:null},dialoog:{id:"dialoog",naam:"Dialoog",categorie:"Vensters en context",heeftGedrag:!0,standaard:"Schalen vanuit de knop",accent:"Gestapelde vensters"},documentviewer:{id:"documentviewer",naam:"Documentviewer",categorie:"Documenten en rapporten",heeftGedrag:!0,standaard:"Herkomst van de velden",accent:null},formuliervoet:{id:"formuliervoet",naam:"FormulierVoet",categorie:"Basisbediening",heeftGedrag:!1,standaard:"Opslaan wordt bevestiging",accent:null},formulierwerkvlak:{id:"formulierwerkvlak",naam:"Formulierwerkvlak / FormulierSectie",categorie:"Basisbediening",heeftGedrag:!1,standaard:"Sectie met focus tint zacht",accent:null},gegevenslijst:{id:"gegevenslijst",naam:"Gegevenslijst",categorie:"Lijsten, tabellen en paginering",heeftGedrag:!1,standaard:"Meer tonen",accent:null},getalveld:{id:"getalveld",naam:"Getalveld",categorie:"Formulieren en invoer",heeftGedrag:!0,standaard:"Pijltoetsen met tik",accent:null},grafiek:{id:"grafiek",naam:"Grafiek",categorie:"Visualisatie en indeling",heeftGedrag:!1,standaard:"Groeiende staven",accent:null},handelingregel:{id:"handelingregel",naam:"Handelingregel",categorie:"Register van handelingen: revisie, ongedaan maken en terugdraaien",heeftGedrag:!0,standaard:"Regel die openklapt",accent:"Compensatie schuift onder de handeling"},herkomstlabel:{id:"herkomstlabel",naam:"Herkomstlabel",categorie:"Register van handelingen: revisie, ongedaan maken en terugdraaien",heeftGedrag:!1,standaard:"Herkomst die uitklapt",accent:null},herstelsleutel:{id:"herstelsleutel",naam:"HerstelsleutelBlok",categorie:"Meerstapsformulieren",heeftGedrag:!1,standaard:"Rustig met focusrand",accent:"Groep onder de aanwijzer"},hulp:{id:"hulp",naam:"HulpPaneel",categorie:"Vensters en context",heeftGedrag:!1,standaard:"Paneel dat inschuift",accent:null},hulpknop:{id:"hulpknop",naam:"HulpKnop",categorie:"Vensters en context",heeftGedrag:!0,standaard:"Vraagteken wordt sluitkruis",accent:null},ibanveld:{id:"ibanveld",naam:"IbanVeld / IbanWeergave",categorie:"Formulieren en invoer",heeftGedrag:!1,standaard:"Plakken en opschonen",accent:"Vergelijken met de administratie"},invoerraster:{id:"invoerraster",naam:"Invoerraster",categorie:"Formulieren en invoer",heeftGedrag:!1,standaard:"Focusrij en kolomlicht",accent:null},invoerveld:{id:"invoerveld",naam:"Invoerveld",categorie:"Formulieren en invoer",heeftGedrag:!1,standaard:"Groeiende onderlijn",accent:"Verloopring bij focus"},kaart:{id:"kaart",naam:"Kaart",categorie:"Basisbediening",heeftGedrag:!1,standaard:"Hoogteniveaus",accent:null},kalender:{id:"kalender",naam:"Kalender",categorie:"Formulieren en invoer",heeftGedrag:!0,standaard:"Gekozen dag groeit in",accent:"Maand schuift in de bladerrichting"},kbd:{id:"kbd",naam:"Kbd",categorie:"Basisbediening",heeftGedrag:!1,standaard:"Rustige toets",accent:null},kerncijfer:{id:"kerncijfer",naam:"Kerncijfer / Kerncijfers",categorie:"Meerstapsformulieren",heeftGedrag:!1,standaard:"Tegels die optillen",accent:"Uitgelichte tegel"},keuzekaarten:{id:"keuzekaarten",naam:"Keuzekaarten",categorie:"Formulieren en invoer",heeftGedrag:!1,standaard:"Vinkje dat zich tekent",accent:"Gekozen kaart naar voren"},keuzelijst:{id:"keuzelijst",naam:"Keuzelijst",categorie:"Formulieren en invoer",heeftGedrag:!1,standaard:"Draaiende pijl",accent:null},kleurkiezer:{id:"kleurkiezer",naam:"KleurKiezer",categorie:"Visualisatie en indeling",heeftGedrag:!0,standaard:"Contrast dat meerekent",accent:null},kleurveld:{id:"kleurveld",naam:"Kleurveld",categorie:"Formulieren en invoer",heeftGedrag:!0,standaard:"Rustig kiezer en code",accent:"Met vaste keuzes"},knop:{id:"knop",naam:"Knop",categorie:"Basisbediening",heeftGedrag:!0,standaard:"Fysieke druk",accent:"Zwevende primaire actie"},knoppengroep:{id:"knoppengroep",naam:"Knoppengroep / Knoppenrij",categorie:"Formulier- en weergavebouwstenen",heeftGedrag:!0,standaard:"Glijdende pil",accent:null},laadindicator:{id:"laadindicator",naam:"Laadindicator",categorie:"Formulier- en weergavebouwstenen",heeftGedrag:!1,standaard:"Zachte staart",accent:null},lijstregel:{id:"lijstregel",naam:"Lijstregel",categorie:"Formulieren en invoer",heeftGedrag:!1,standaard:null,accent:null},maskerveld:{id:"maskerveld",naam:"Maskerveld",categorie:"Formulier- en weergavebouwstenen",heeftGedrag:!0,standaard:"Spookmasker met resterende tekens",accent:null},"meer-uitleg":{id:"meer-uitleg",naam:"MeerUitleg",categorie:"Basisbediening",heeftGedrag:!0,standaard:"Pijltje dat meedraait",accent:null},melding:{id:"melding",naam:"Melding",categorie:"Status, meldingen en toestanden",heeftGedrag:!0,standaard:"Stil bijwerkend",accent:"Succes met vonkjes"},paginakop:{id:"paginakop",naam:"Paginakop",categorie:"Basisbediening",heeftGedrag:!1,standaard:"Kop die bij scrollen loskomt",accent:null},paginering:{id:"paginering",naam:"Paginering",categorie:"Lijsten, tabellen en paginering",heeftGedrag:!0,standaard:"Verschuivende pil",accent:null},percentage:{id:"percentage",naam:"Percentage",categorie:"Weergave van getallen",heeftGedrag:!1,standaard:"Met minibalk",accent:null},periodekiezer:{id:"periodekiezer",naam:"Periodekiezer",categorie:"Formulieren en invoer",heeftGedrag:!0,standaard:"Stapper met glijdend jaartal",accent:null},"qr-code":{id:"qr-code",naam:"QrCode",categorie:"Meerstapsformulieren",heeftGedrag:!0,standaard:"Koppelverloop met stappen",accent:null},rapportcontainer:{id:"rapportcontainer",naam:"RapportContainer",categorie:"Documenten en rapporten",heeftGedrag:!1,standaard:"Leesliniaal",accent:null},reactiedraad:{id:"reactiedraad",naam:"Reactiedraad",categorie:"Lijsten, tabellen en paginering",heeftGedrag:!0,standaard:"Antwoordveld klapt uit",accent:"Telefoon: draad als volgend scherm"},regeltabel:{id:"regeltabel",naam:"Regeltabel / regelLabel",categorie:"Lijsten, tabellen en paginering",heeftGedrag:!1,standaard:"Nieuwe regel schuift in",accent:null},revisiehistorie:{id:"revisiehistorie",naam:"Revisiehistorie",categorie:"Revisiehistorie",heeftGedrag:!1,standaard:"Tijdlijn met uitklapbare versies",accent:null},schakelaar:{id:"schakelaar",naam:"Schakelaar",categorie:"Formulieren en invoer",heeftGedrag:!0,standaard:"Standtekst die meeschuift",accent:null},"sectiekop-met-acties":{id:"sectiekop-met-acties",naam:"Sectiekop",categorie:"Basisbediening",heeftGedrag:!1,standaard:"Inklapbare sectie",accent:null},selectievakje:{id:"selectievakje",naam:"Selectievakje",categorie:"Formulieren en invoer",heeftGedrag:!0,standaard:"Tekenend vinkje",accent:null},sleepzones:{id:"sleepzones",naam:"SleepZones",categorie:"Visualisatie en indeling",heeftGedrag:!0,standaard:"Oppakken en verzinken",accent:null},sorteerbaar:{id:"sorteerbaar",naam:"Sorteerbaar",categorie:"Lijsten, tabellen en paginering",heeftGedrag:!0,standaard:"FLIP-sortering",accent:null},stapper:{id:"stapper",naam:"Stapper",categorie:"Meerstapsformulieren",heeftGedrag:!1,standaard:"Vloeiende verbindingslijn",accent:null},statusitem:{id:"statusitem",naam:"Statusitem",categorie:"Statusbalkonderdelen",heeftGedrag:!1,standaard:"Toestand vloeit over",accent:null},statuslabel:{id:"statuslabel",naam:"Statuslabel",categorie:"Status, meldingen en toestanden",heeftGedrag:!1,standaard:"Statuswissel",accent:null},syncstatus:{id:"syncstatus",naam:"Syncstatus",categorie:"Statusbalkonderdelen",heeftGedrag:!0,standaard:"Stand vloeit over",accent:"Aandacht, twee keer"},tabel:{id:"tabel",naam:"Tabel / TabelKop / TabelRij / TabelCel / TabelScroller / TabelSkelet",categorie:"Lijsten, tabellen en paginering",heeftGedrag:!0,standaard:"Rij en kolom lichten op",accent:null},tabelhulp:{id:"tabelhulp",naam:"SorteerKop / TabelWerkbalk / TabelGeenResultaat",categorie:"Lijsten, tabellen en paginering",heeftGedrag:!0,standaard:"Sorteerkop in drie standen",accent:null},takenlijst:{id:"takenlijst",naam:"Takenlijst / Taak",categorie:"Lijsten, tabellen en paginering",heeftGedrag:!0,standaard:"Afvinken met getekend vinkje",accent:null},terugdraaidialoog:{id:"terugdraaidialoog",naam:"Terugdraaidialoog",categorie:"Register van handelingen: revisie, ongedaan maken en terugdraaien",heeftGedrag:!0,standaard:"Bevestiging noemt elke handeling",accent:null},tijdlijn:{id:"tijdlijn",naam:"Tijdlijn",categorie:"Register van handelingen: revisie, ongedaan maken en terugdraaien",heeftGedrag:!1,standaard:"Uitklapbare details",accent:null},tijdveld:{id:"tijdveld",naam:"Tijdveld",categorie:"Formulier- en weergavebouwstenen",heeftGedrag:!0,standaard:"Uitgesproken tijd",accent:null},tipprompt:{id:"tipprompt",naam:"TipPromptKaart",categorie:"AI en begeleiding",heeftGedrag:!0,standaard:"Waarom zie ik dit, vloeiend",accent:null},toestanden:{id:"toestanden",naam:"LegeToestand / Skelet / Laden / LaadSkelet",categorie:"Status, meldingen en toestanden",heeftGedrag:!1,standaard:"Skelet naar inhoud",accent:"Gelukt"},trendlijn:{id:"trendlijn",naam:"Trendlijn",categorie:"Meerstapsformulieren",heeftGedrag:!1,standaard:"Rustig met focusrand",accent:"Lijn die zichzelf tekent"},uitklapper:{id:"uitklapper",naam:"Uitklapper",categorie:"Basisbediening",heeftGedrag:!0,standaard:"Zachte hoogte",accent:null},veldfout:{id:"veldfout",naam:"VeldFout",categorie:"Formulieren en invoer",heeftGedrag:!1,standaard:"Rustig controleren",accent:null},veldgroep:{id:"veldgroep",naam:"Veldgroep",categorie:"Formulier- en weergavebouwstenen",heeftGedrag:!1,standaard:"Inklapbare groep",accent:null},velduitleg:{id:"velduitleg",naam:"VeldUitleg",categorie:"Vensters en context",heeftGedrag:!0,standaard:"Rustig met focusrand",accent:"Zachte opkomst"},verbindingsstatus:{id:"verbindingsstatus",naam:"Verbindingsstatus",categorie:"Statusbalkonderdelen",heeftGedrag:!0,standaard:"Toestand vloeit over",accent:null},vergelijkcode:{id:"vergelijkcode",naam:"Vergelijkcode",categorie:"Meerstapsformulieren",heeftGedrag:!1,standaard:"Rustig raster",accent:"Groep onder de aanwijzer"},vingerafdruk:{id:"vingerafdruk",naam:"VingerafdrukBlok",categorie:"Meerstapsformulieren",heeftGedrag:!1,standaard:"Rustig met focusrand",accent:"Groep onder de aanwijzer"},voortgangsbalk:{id:"voortgangsbalk",naam:"Voortgangsbalk",categorie:"Meerstapsformulieren",heeftGedrag:!0,standaard:"Aandacht bij bijna vol",accent:null},watermerk:{id:"watermerk",naam:"Watermerk",categorie:"Documenten en rapporten",heeftGedrag:!1,standaard:"Conceptwatermerk",accent:"Van concept naar vastgesteld"},wizard:{id:"wizard",naam:"Wizard",categorie:"Meerstapsformulieren",heeftGedrag:!0,standaard:"Panelen schuiven met de richting",accent:"Voltooien met bevestiging"},zoekkeuze:{id:"zoekkeuze",naam:"Zoekkeuze",categorie:"Formulieren en invoer",heeftGedrag:!0,standaard:"Zwevende lijst met contactschaduw",accent:null},zoekveld:{id:"zoekveld",naam:"Zoekveld",categorie:"Formulieren en invoer",heeftGedrag:!0,standaard:"Aantal als pil in het veld",accent:null}};function E(a,u){if(!u||u.nodeType!==1||u.dataset.decaGedrag==="ja"||u.dataset.decaGedrag==="bezig")return!1;let f=h[a];if(!f)return u.dataset.decaGedrag="geen",!1;u.dataset.decaGedrag="bezig",v(u);try{return f(u),u.dataset.decaGedrag="ja",u.dataset.decaComponent=a,!0}catch(_){return u.dataset.decaGedrag="fout",console.error('[DecaUI-poort] initialisatie van "'+a+'" mislukt',_),!1}}function T(a,u){u&&(delete u.dataset.decaGedrag,delete u.dataset.decaComponent)}function U(a,u){return u?(delete u.dataset.decaGenamespaced,delete u.dataset.decaPrefix,delete u.dataset.decaGedrag,delete u.dataset.decaComponent,E(a,u)):!1}s.DecaGedrag={versie:"1.0.0",initialiseer:E,opruimen:T,opnieuw:U,namespaceer:v,decaNs:d,gedrag:h,meta:b,aantalMetGedrag:44}})(typeof window<"u"?window:globalThis);var ga=()=>window.DecaGedrag,o=(s,e)=>ga().initialiseer(s,e),l=(s,e)=>ga().opruimen(s,e);var X=class extends n{createRenderRoot(){return this}firstUpdated(){o("aantal",this)}disconnectedCallback(){super.disconnectedCallback(),l("aantal",this)}render(){return i`
      <div class="port-component ${this.extraClass??""}" data-deca="aantal">
        <div class="demo demo--vol">
        <div class="demo__rij" style="gap:1.2rem">
        <span class="aantal" style="font-size:1.25rem">12<span class="aantal__eenheid">stuks</span></span>
        <span class="aantal">1.284<span class="aantal__eenheid">mutaties</span></span>
        </div>
        <div class="veld__hulp">Eenheid met vaste spatie, ook voor de schermlezer.</div>
        </div>
      </div>
    `}};r(X,"properties",{extraClass:{type:String}});customElements.get("deca-aantal")||customElements.define("deca-aantal",X);var Y=class extends n{createRenderRoot(){return this}firstUpdated(){o("actiedialoog",this)}disconnectedCallback(){super.disconnectedCallback(),l("actiedialoog",this)}render(){return i`
      <div class="port-component ${this.extraClass??""}" data-deca="actiedialoog">
        <div class="demo demo--vol">
        <button class="knop knop--gevaar" data-open><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>Mutatie verwijderen</button>
        <dialog class="dialoog" data-dlg aria-labelledby="ad-titel">
        <div class="dialoog__vlak actiedialoog__vlak">
        <div class="dialoog__kop">
        <div class="dialoog__titel" id="ad-titel">Mutatie 2026-0412 verwijderen?</div>
        <button class="sluitknop" data-sluit aria-label="Sluiten"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg></button>
        </div>
        <ul class="actiedialoog__lijst">
        <li>De boeking verdwijnt uit grootboek 4400.</li>
        <li>De koppeling met de bankmutatie wordt verbroken.</li>
        <li>U kunt dit binnen 30 dagen ongedaan maken.</li>
        </ul>
        <div class="dialoog__voet">
        <button class="knop knop--tekst" data-sluit>Annuleren</button>
        <button class="knop knop--gevaar" data-sluit>Verwijderen</button>
        </div>
        </div>
        </dialog>
        </div>
      </div>
    `}};r(Y,"properties",{extraClass:{type:String}});customElements.get("deca-actiedialoog")||customElements.define("deca-actiedialoog",Y);var ee=class extends n{createRenderRoot(){return this}firstUpdated(){o("adresveld",this)}disconnectedCallback(){super.disconnectedCallback(),l("adresveld",this)}render(){return i`
      <div class="port-component ${this.extraClass??""}" data-deca="adresveld">
        <div class="adresveld" style="width:100%">
        <div class="veld adresveld__straat">
        <label class="veld__label" for="av-straat">Straat en huisnummer</label>
        <input class="invoer" id="av-straat" value="Oude Boteringestraat 42">
        </div>
        <div class="veld">
        <label class="veld__label" for="av-postcode">Postcode</label>
        <input class="invoer" id="av-postcode" value="9712 GL">
        </div>
        <div class="veld">
        <label class="veld__label" for="av-plaats">Plaats</label>
        <input class="invoer" id="av-plaats" value="Groningen">
        </div>
        </div>
      </div>
    `}};r(ee,"properties",{extraClass:{type:String}});customElements.get("deca-adresveld")||customElements.define("deca-adresveld",ee);var te=class extends n{createRenderRoot(){return this}firstUpdated(){o("afbeelding",this)}disconnectedCallback(){super.disconnectedCallback(),l("afbeelding",this)}render(){return i`
      <div class="port-component ${this.extraClass??""}" data-deca="afbeelding">
        <figure class="afbeelding" style="width:100%;margin:0">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="m21 16-5-5-9 9"/></svg>
        <figcaption>Bijlage · scan van de factuur</figcaption>
        </figure>
      </div>
    `}};r(te,"properties",{extraClass:{type:String}});customElements.get("deca-afbeelding")||customElements.define("deca-afbeelding",te);var ae=class extends n{createRenderRoot(){return this}firstUpdated(){o("aftelling",this)}disconnectedCallback(){super.disconnectedCallback(),l("aftelling",this)}render(){return i`
      <div class="port-component ${this.extraClass??""}" data-deca="aftelling">
        <div class="demo demo--vol">
        <div class="aftelling" data-aftelling>
        <span class="aftelling__deel"><span class="aftelling__getal" data-deel="u">00</span><span class="aftelling__label">uur</span></span>
        <span class="aftelling__scheiding">:</span>
        <span class="aftelling__deel"><span class="aftelling__getal" data-deel="m">15</span><span class="aftelling__label">min</span></span>
        <span class="aftelling__scheiding">:</span>
        <span class="aftelling__deel"><span class="aftelling__getal" data-deel="s">00</span><span class="aftelling__label">sec</span></span>
        </div>
        <div class="demo__rij">
        <button class="knop knop--secundair" style="font-size:.72rem;min-height:2.2rem" data-start><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>Start 15 seconden</button>
        <span class="veld__hulp">Daarna stopt de beweging.</span>
        </div>
        </div>
      </div>
    `}};r(ae,"properties",{extraClass:{type:String}});customElements.get("deca-aftelling")||customElements.define("deca-aftelling",ae);var ne=class extends n{createRenderRoot(){return this}firstUpdated(){o("ai-knoppen",this)}disconnectedCallback(){super.disconnectedCallback(),l("ai-knoppen",this)}render(){return i`
      <div class="port-component ${this.extraClass??""}" data-deca="ai-knoppen">
        <div class="demo demo--vol">
        <div class="demo__rij">
        <button class="ai-knop" data-ai><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18"/></svg>Vraag AI</button>
        <button class="ai-knop ai-knop--tover" data-tover><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 3 2.6 5.6 6 .8-4.4 4.2 1.1 6-5.3-2.9-5.3 2.9 1.1-6L3.4 9.4l6-.8Z"/></svg>Tover</button>
        </div>
        <div class="veld__hulp" data-uit>De AI stelt voor, u beslist. Nooit andersom.</div>
        </div>
      </div>
    `}};r(ne,"properties",{extraClass:{type:String}});customElements.get("deca-ai-knoppen")||customElements.define("deca-ai-knoppen",ne);var se=class extends n{createRenderRoot(){return this}firstUpdated(){o("ai-statusitem",this)}disconnectedCallback(){super.disconnectedCallback(),l("ai-statusitem",this)}render(){return i`
      <div class="port-component ${this.extraClass??""}" data-deca="ai-statusitem">
        <div class="statusbalk" style="border-radius:8px;width:100%">
        <span class="ai-statusitem"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 3 2.6 5.6 6 .8-4.4 4.2 1.1 6-5.3-2.9-5.3 2.9 1.1-6L3.4 9.4l6-.8Z"/></svg>AI leest 3 facturen</span>
        <span class="statusitem" style="margin-left:auto">u kunt doorwerken</span>
        </div>
      </div>
    `}};r(se,"properties",{extraClass:{type:String}});customElements.get("deca-ai-statusitem")||customElements.define("deca-ai-statusitem",se);var re=class extends n{createRenderRoot(){return this}firstUpdated(){o("bannerkaart",this)}disconnectedCallback(){super.disconnectedCallback(),l("bannerkaart",this)}render(){return i`
      <div class="port-component ${this.extraClass??""}" data-deca="bannerkaart">
        <div class="bannerkaart" style="width:100%">
        <span class="chip d-chip d-chip--merk" style="align-self:start">Nieuw</span>
        <div class="bannerkaart__titel">Btw-aangifte in één keer</div>
        <div class="bannerkaart__tekst">DecaUI vult de aangifte voor uit uw boekingen en laat zien waar het bedrag vandaan komt.</div>
        <div><button class="knop knop--primair" style="min-height:2.3rem;font-size:.76rem">Zo werkt het</button></div>
        </div>
      </div>
    `}};r(re,"properties",{extraClass:{type:String}});customElements.get("deca-bannerkaart")||customElements.define("deca-bannerkaart",re);var ie=class extends n{createRenderRoot(){return this}firstUpdated(){o("bedrag",this)}disconnectedCallback(){super.disconnectedCallback(),l("bedrag",this)}render(){return i`
      <div class="port-component ${this.extraClass??""}" data-deca="bedrag">
        <div class="demo demo--vol">
        <div class="bedrag bedrag--groot">€ 12.480,50</div>
        <div class="demo__rij">
        <span class="bedrag">€ 84,50</span>
        <span class="bedrag bedrag--negatief">− € 1.250,00</span>
        <span class="bedrag"><span class="bedrag__valuta">EUR</span>312,40</span>
        </div>
        <div class="veld__hulp">Bedragen staan met tabelcijfers, nooit in monospace.</div>
        </div>
      </div>
    `}};r(ie,"properties",{extraClass:{type:String}});customElements.get("deca-bedrag")||customElements.define("deca-bedrag",ie);var oe=class extends n{createRenderRoot(){return this}firstUpdated(){o("bedragveld",this)}disconnectedCallback(){super.disconnectedCallback(),l("bedragveld",this)}render(){return i`
      <div class="port-component ${this.extraClass??""}" data-deca="bedragveld">
        <div class="veld" style="width:100%;max-width:14rem">
        <label class="veld__label" for="bv-bedrag">Bedrag</label>
        <div class="veld__omhulsel">
        <input class="invoer" id="bv-bedrag" inputmode="decimal" value="1.234,56" style="padding-left:1.6rem;text-align:right;padding-right:2.4rem">
        <span style="position:absolute;left:.65rem;pointer-events:none;color:var(--on-surface-variant);font-size:.85rem">€</span>
        <span class="veld__eenheid">EUR</span>
        </div>
        <div class="veld__hulp" data-uitleg>Plakken mag: € 1.234,56 of 1,234.56.</div>
        </div>
      </div>
    `}};r(oe,"properties",{extraClass:{type:String}});customElements.get("deca-bedragveld")||customElements.define("deca-bedragveld",oe);var le=class extends n{createRenderRoot(){return this}firstUpdated(){o("bestandskiezer",this)}disconnectedCallback(){super.disconnectedCallback(),l("bestandskiezer",this)}render(){return i`
      <div class="port-component ${this.extraClass??""}" data-deca="bestandskiezer">
        <label class="bestandskiezer" style="width:100%">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M12 3v12M7 8l5-5 5 5"/></svg>
        <span><b>Sleep een bestand hierheen</b><br>of <span style="color:var(--primary);text-decoration:underline">kies een bestand</span> · PDF of JPG, max. 10 MB</span>
        <input type="file" accept="application/pdf,image/jpeg,image/png">
        <span class="veld__hulp" data-bestand></span>
        </label>
      </div>
    `}};r(le,"properties",{extraClass:{type:String}});customElements.get("deca-bestandskiezer")||customElements.define("deca-bestandskiezer",le);var de=class extends n{createRenderRoot(){return this}firstUpdated(){o("bewaarstatus",this)}disconnectedCallback(){super.disconnectedCallback(),l("bewaarstatus",this)}render(){return i`
      <div class="port-component ${this.extraClass??""}" data-deca="bewaarstatus">
        <div class="demo demo--vol">
        <div class="statusbalk" style="border-radius:8px;width:100%">
        <span class="statusitem"><span class="statusitem__stip"></span><span data-bewaard>Alles bewaard</span></span>
        </div>
        <button class="knop knop--secundair" style="font-size:.72rem;min-height:2.2rem" data-bewaar><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17 18a4 4 0 0 0 .6-8A6 6 0 0 0 6 9a3.5 3.5 0 0 0 .5 9Z"/></svg>Bewaren</button>
        </div>
      </div>
    `}};r(de,"properties",{extraClass:{type:String}});customElements.get("deca-bewaarstatus")||customElements.define("deca-bewaarstatus",de);var ce=class extends n{createRenderRoot(){return this}firstUpdated(){o("briefdocument",this)}disconnectedCallback(){super.disconnectedCallback(),l("briefdocument",this)}render(){return i`
      <div class="port-component ${this.extraClass??""}" data-deca="briefdocument">
        <div class="document" style="width:100%">
        <div class="document__watermerk">CONCEPT</div>
        <div class="document__kop">
        <div>
        <div class="document__afzender">Studio Noord</div>
        <div style="font-size:.62rem;color:#6a6c7c">Oude Boteringestraat 42 · Groningen</div>
        </div>
        <div class="document__meta">14-03-2026<br>2026-0412</div>
        </div>
        <div class="document__titel">Aanmaning openstaande factuur</div>
        <p class="document__alinea">Beste heer De Vries,</p>
        <p class="document__alinea">Op 28 februari is factuur 2026-0398 vervallen. Wij verzoeken u het bedrag van € 84,50 binnen veertien dagen te voldoen.</p>
        <p class="document__alinea">Met vriendelijke groet,<br>Studio Noord</p>
        </div>
      </div>
    `}};r(ce,"properties",{extraClass:{type:String}});customElements.get("deca-briefdocument")||customElements.define("deca-briefdocument",ce);var pe=class extends n{createRenderRoot(){return this}firstUpdated(){o("bronfilter",this)}disconnectedCallback(){super.disconnectedCallback(),l("bronfilter",this)}render(){return i`
      <div class="port-component ${this.extraClass??""}" data-deca="bronfilter">
        <div class="demo demo--vol">
        <div class="bronfilter" data-bron>
        <button class="filterchip" aria-pressed="true">Alles</button>
        <button class="filterchip" aria-pressed="false">Bank</button>
        <button class="filterchip" aria-pressed="false">AI</button>
        <button class="filterchip" aria-pressed="false">Handmatig</button>
        </div>
        <div class="veld__hulp" data-uit>Alle herkomsten</div>
        </div>
      </div>
    `}};r(pe,"properties",{extraClass:{type:String}});customElements.get("deca-bronfilter")||customElements.define("deca-bronfilter",pe);var ue=class extends n{createRenderRoot(){return this}firstUpdated(){o("codeblok",this)}disconnectedCallback(){super.disconnectedCallback(),l("codeblok",this)}render(){return i`
      <div class="port-component ${this.extraClass??""}" data-deca="codeblok">
        <div class="codeblok">
        <div class="codeblok__kop"><span>voorbeeld.tsx</span><span>TypeScript</span></div>
        <pre><span class="codeblok__rij"><span class="codeblok__nr">1</span><span><span class="tok-sleutel">import</span> { Knop, Kaart } <span class="tok-sleutel">from</span> <span class="tok-tekenreeks">"@deca/ui"</span>;</span></span>
        <span class="codeblok__rij"><span class="codeblok__nr">2</span><span></span></span>
        <span class="codeblok__rij"><span class="codeblok__nr">3</span><span><span class="tok-sleutel">export function</span> <span class="tok-functie">Boeking</span>() {</span></span>
        <span class="codeblok__rij"><span class="codeblok__nr">4</span><span>  <span class="tok-sleutel">return</span> (</span></span>
        <span class="codeblok__rij"><span class="codeblok__nr">5</span><span>    &lt;<span class="tok-functie">Kaart</span> titel=<span class="tok-tekenreeks">"Mutatie 2026-0412"</span>&gt;</span></span>
        <span class="codeblok__rij"><span class="codeblok__nr">6</span><span>      &lt;<span class="tok-functie">Knop</span> variant=<span class="tok-tekenreeks">"primair"</span>&gt;Boeken&lt;/<span class="tok-functie">Knop</span>&gt;</span></span>
        <span class="codeblok__rij"><span class="codeblok__nr">7</span><span>    &lt;/<span class="tok-functie">Kaart</span>&gt;</span></span>
        <span class="codeblok__rij"><span class="codeblok__nr">8</span><span>  );</span></span>
        <span class="codeblok__rij"><span class="codeblok__nr">9</span><span>}</span></span></pre>
        </div>
      </div>
    `}};r(ue,"properties",{extraClass:{type:String}});customElements.get("deca-codeblok")||customElements.define("deca-codeblok",ue);var ge=class extends n{createRenderRoot(){return this}firstUpdated(){o("codeveld",this)}disconnectedCallback(){super.disconnectedCallback(),l("codeveld",this)}render(){return i`
      <div class="port-component ${this.extraClass??""}" data-deca="codeveld">
        <div class="veld" style="width:100%;max-width:16rem">
        <label class="veld__label" for="cv-code">Boekingscode</label>
        <input class="invoer codeveld" id="cv-code" maxlength="8" placeholder="AB12CD34" autocomplete="off">
        <div class="veld__hulp">Acht tekens, hoofdletters en cijfers.</div>
        </div>
      </div>
    `}};r(ge,"properties",{extraClass:{type:String}});customElements.get("deca-codeveld")||customElements.define("deca-codeveld",ge);var me=class extends n{createRenderRoot(){return this}firstUpdated(){o("datatabel",this)}disconnectedCallback(){super.disconnectedCallback(),l("datatabel",this)}render(){return i`
      <div class="port-component ${this.extraClass??""}" data-deca="datatabel">
        <div class="tabelscroller" style="width:100%">
        <table class="tabel tabel--zebra">
        <thead><tr><th>Mutatie</th><th>Status</th><th class="num">Bedrag</th><th></th></tr></thead>
        <tbody>
        <tr><td>2026-0412 · Bakkerij</td><td><span class="statuslabel statuslabel--succes"><span class="statuslabel__stip"></span>Betaald</span></td><td class="num">€ 84,50</td><td><button class="knop knop--tekst" style="font-size:.72rem;min-height:1.8rem">Open</button></td></tr>
        <tr><td>2026-0413 · Studio Noord</td><td><span class="statuslabel statuslabel--aandacht"><span class="statuslabel__stip"></span>Open</span></td><td class="num">€ 1.250,00</td><td><button class="knop knop--tekst" style="font-size:.72rem;min-height:1.8rem">Open</button></td></tr>
        <tr><td>2026-0414 · Van Zant</td><td><span class="statuslabel statuslabel--kritiek"><span class="statuslabel__stip"></span>Achterstallig</span></td><td class="num">€ 2.180,00</td><td><button class="knop knop--tekst" style="font-size:.72rem;min-height:1.8rem">Open</button></td></tr>
        </tbody>
        </table>
        </div>
      </div>
    `}};r(me,"properties",{extraClass:{type:String}});customElements.get("deca-datatabel")||customElements.define("deca-datatabel",me);var ve=class extends n{createRenderRoot(){return this}firstUpdated(){o("datumbereik",this)}disconnectedCallback(){super.disconnectedCallback(),l("datumbereik",this)}render(){return i`
      <div class="port-component ${this.extraClass??""}" data-deca="datumbereik">
        <div style="display:grid;gap:.45rem;width:100%">
        <div class="datumbereik">
        <input class="invoer" type="text" placeholder="01-01-2026" value="01-01-2026" aria-label="Vanaf">
        <span class="datumbereik__tot">tot</span>
        <input class="invoer" type="text" placeholder="31-03-2026" value="31-03-2026" aria-label="Tot en met">
        </div>
        <div class="demo__rij">
        <button class="knop knop--tekst" style="font-size:.72rem">Deze maand</button>
        <button class="knop knop--tekst" style="font-size:.72rem">Dit kwartaal</button>
        <button class="knop knop--tekst" style="font-size:.72rem">Dit jaar</button>
        </div>
        </div>
      </div>
    `}};r(ve,"properties",{extraClass:{type:String}});customElements.get("deca-datumbereik")||customElements.define("deca-datumbereik",ve);var he=class extends n{createRenderRoot(){return this}firstUpdated(){o("datumveld",this)}disconnectedCallback(){super.disconnectedCallback(),l("datumveld",this)}render(){return i`
      <div class="port-component ${this.extraClass??""}" data-deca="datumveld">
        <div class="veld" style="width:100%;max-width:13rem">
        <label class="veld__label" for="dv-datum">Factuurdatum</label>
        <input class="invoer invoer--datum" id="dv-datum" inputmode="numeric" placeholder="dd-mm-jjjj" value="14-03-2026" aria-describedby="dv-hulp">
        <div class="veld__hulp" id="dv-hulp">Vorm: 14-03-2026.</div>
        </div>
      </div>
    `}};r(he,"properties",{extraClass:{type:String}});customElements.get("deca-datumveld")||customElements.define("deca-datumveld",he);var ke=class extends n{createRenderRoot(){return this}firstUpdated(){o("dialoog",this)}disconnectedCallback(){super.disconnectedCallback(),l("dialoog",this)}render(){return i`
      <div class="port-component ${this.extraClass??""}" data-deca="dialoog">
        <div class="demo demo--vol">
        <button class="knop knop--secundair" data-open><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 3h6v6M10 14 21 3M19 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h6"/></svg>Venster openen</button>
        <dialog class="dialoog" data-dlg aria-labelledby="dl-titel">
        <div class="dialoog__vlak">
        <div class="dialoog__kop">
        <div>
        <div class="dialoog__titel" id="dl-titel">Boeking vastleggen</div>
        <div class="veld__hulp">De mutatie wordt aan grootboek 4400 gekoppeld.</div>
        </div>
        <button class="sluitknop" data-sluit aria-label="Sluiten"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg></button>
        </div>
        <div class="veld">
        <label class="veld__label" for="dl-rel">Relatie</label>
        <input class="invoer" id="dl-rel" value="Bakkerij De Vries">
        </div>
        <div class="dialoog__voet">
        <button class="knop knop--tekst" data-sluit>Annuleren</button>
        <button class="knop knop--primair" data-sluit>Boeken</button>
        </div>
        </div>
        </dialog>
        </div>
      </div>
    `}};r(ke,"properties",{extraClass:{type:String}});customElements.get("deca-dialoog")||customElements.define("deca-dialoog",ke);var be=class extends n{createRenderRoot(){return this}firstUpdated(){o("documentviewer",this)}disconnectedCallback(){super.disconnectedCallback(),l("documentviewer",this)}render(){return i`
      <div class="port-component ${this.extraClass??""}" data-deca="documentviewer">
        <div class="documentviewer" style="width:100%">
        <div class="documentviewer__balk">
        <span>Scan · 1 pagina</span>
        <button data-uit aria-label="Verkleinen"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5M8 11h6"/></svg></button>
        <button data-in aria-label="Vergroten"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5M11 8v6M8 11h6"/></svg></button>
        <button data-draai aria-label="Draaien"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><path d="M21 3v5h-5"/></svg></button>
        </div>
        <div class="documentviewer__pagina" data-vlak>
        <div class="documentviewer__vel" data-vel>
        <i></i><i style="width:80%"></i><i style="width:92%"></i><i style="width:70%"></i>
        <i style="margin-top:6px"></i><i style="width:88%"></i><i style="width:60%"></i>
        <span class="documentviewer__markering" style="left:14%;top:38%;width:56%;height:9%"></span>
        </div>
        </div>
        </div>
      </div>
    `}};r(be,"properties",{extraClass:{type:String}});customElements.get("deca-documentviewer")||customElements.define("deca-documentviewer",be);var fe=class extends n{createRenderRoot(){return this}firstUpdated(){o("formuliervoet",this)}disconnectedCallback(){super.disconnectedCallback(),l("formuliervoet",this)}render(){return i`
      <div class="port-component ${this.extraClass??""}" data-deca="formuliervoet">
        <div class="werkvlak" style="width:100%">
        <div class="veld__hulp">Wijzigingen worden pas bewaard als u opslaat.</div>
        <div class="werkvlak__voet">
        <button class="knop knop--tekst">Annuleren</button>
        <button class="knop knop--secundair">Concept bewaren</button>
        <button class="knop knop--primair">Opslaan</button>
        </div>
        </div>
      </div>
    `}};r(fe,"properties",{extraClass:{type:String}});customElements.get("deca-formuliervoet")||customElements.define("deca-formuliervoet",fe);var _e=class extends n{createRenderRoot(){return this}firstUpdated(){o("formulierwerkvlak",this)}disconnectedCallback(){super.disconnectedCallback(),l("formulierwerkvlak",this)}render(){return i`
      <div class="port-component ${this.extraClass??""}" data-deca="formulierwerkvlak">
        <div class="werkvlak" style="width:100%">
        <div class="werkvlak__kop"><div class="werkvlak__titel">Nieuwe relatie</div><div class="veld__hulp">Twee velden zijn verplicht.</div></div>
        <div class="veld">
        <label class="veld__label veld__label--verplicht" for="fw-naam">Naam</label>
        <input class="invoer" id="fw-naam" placeholder="Bijv. Studio Noord">
        </div>
        <div class="veld">
        <label class="veld__label" for="fw-mail">E-mail</label>
        <input class="invoer" id="fw-mail" type="email" placeholder="naam@voorbeeld.nl">
        </div>
        </div>
      </div>
    `}};r(_e,"properties",{extraClass:{type:String}});customElements.get("deca-formulierwerkvlak")||customElements.define("deca-formulierwerkvlak",_e);var xe=class extends n{createRenderRoot(){return this}firstUpdated(){o("gegevenslijst",this)}disconnectedCallback(){super.disconnectedCallback(),l("gegevenslijst",this)}render(){return i`
      <div class="port-component ${this.extraClass??""}" data-deca="gegevenslijst">
        <div class="gegevenslijst" style="width:100%">
        <div class="gegevenslijst__rij"><span class="gegevenslijst__label">Factuurnummer</span><span class="gegevenslijst__waarde">2026-0412</span></div>
        <div class="gegevenslijst__rij"><span class="gegevenslijst__label">Relatie</span><span class="gegevenslijst__waarde">Bakkerij De Vries</span></div>
        <div class="gegevenslijst__rij"><span class="gegevenslijst__label">Vervaldatum</span><span class="gegevenslijst__waarde">31-03-2026</span></div>
        <div class="gegevenslijst__rij"><span class="gegevenslijst__label">Openstaand</span><span class="gegevenslijst__waarde bedrag">€ 84,50</span></div>
        </div>
      </div>
    `}};r(xe,"properties",{extraClass:{type:String}});customElements.get("deca-gegevenslijst")||customElements.define("deca-gegevenslijst",xe);var we=class extends n{createRenderRoot(){return this}firstUpdated(){o("getalveld",this)}disconnectedCallback(){super.disconnectedCallback(),l("getalveld",this)}render(){return i`
      <div class="port-component ${this.extraClass??""}" data-deca="getalveld">
        <div class="veld" style="width:100%;max-width:13rem">
        <label class="veld__label" for="gv-aantal">Aantal</label>
        <div style="display:flex;gap:.3rem">
        <button class="knop knop--secundair" data-min aria-label="Eén minder" style="width:2.75rem;padding:0"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/></svg></button>
        <input class="invoer" id="gv-aantal" type="text" inputmode="numeric" value="12" style="text-align:center;flex:1">
        <button class="knop knop--secundair" data-plus aria-label="Eén meer" style="width:2.75rem;padding:0"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg></button>
        </div>
        <div class="veld__hulp">Stap 1, minstens 1.</div>
        </div>
      </div>
    `}};r(we,"properties",{extraClass:{type:String}});customElements.get("deca-getalveld")||customElements.define("deca-getalveld",we);var je=class extends n{createRenderRoot(){return this}firstUpdated(){o("grafiek",this)}disconnectedCallback(){super.disconnectedCallback(),l("grafiek",this)}render(){return i`
      <div class="port-component ${this.extraClass??""}" data-deca="grafiek">
        <div class="grafiek">
        <div class="grafiek__vlak" role="img" aria-label="Omzet per maand: oktober 34, november 58, december 42, januari 71, februari 48, maart 84 duizend euro">
        <div class="grafiek__staaf grafiek__staaf--zacht" style="--waarde:40.476190476190474"></div><div class="grafiek__staaf grafiek__staaf--zacht" style="--waarde:69.04761904761905"></div><div class="grafiek__staaf grafiek__staaf--zacht" style="--waarde:50"></div><div class="grafiek__staaf grafiek__staaf--zacht" style="--waarde:84.52380952380952"></div><div class="grafiek__staaf grafiek__staaf--zacht" style="--waarde:57.14285714285714"></div><div class="grafiek__staaf" style="--waarde:100"></div>
        </div>
        <div class="grafiek__labels"><span>okt</span><span>nov</span><span>dec</span><span>jan</span><span>feb</span><span>mrt</span></div>
        <div class="veld__hulp">Omzet in duizenden euro's · maart is de lopende maand.</div>
        </div>
      </div>
    `}};r(je,"properties",{extraClass:{type:String}});customElements.get("deca-grafiek")||customElements.define("deca-grafiek",je);var ye=class extends n{createRenderRoot(){return this}firstUpdated(){o("handelingregel",this)}disconnectedCallback(){super.disconnectedCallback(),l("handelingregel",this)}render(){return i`
      <div class="port-component ${this.extraClass??""}" data-deca="handelingregel">
        <div class="demo demo--vol">
        <div class="handelingregel">
        <span class="handelingregel__tekst">Mutatie 2026-0412 verwijderd <span>· 30 dagen ongedaan te maken</span></span>
        <button class="knop knop--tekst" style="font-size:.72rem;min-height:2rem" data-ongedaan><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 9-9 9 9 0 0 0-6.4 2.6L3 8"/><path d="M3 3v5h5"/></svg>Ongedaan</button>
        </div>
        <div class="veld__hulp" data-uit>Ongedaan maken schrijft een nieuwe versie, geen verwijdering.</div>
        </div>
      </div>
    `}};r(ye,"properties",{extraClass:{type:String}});customElements.get("deca-handelingregel")||customElements.define("deca-handelingregel",ye);var Ce=class extends n{createRenderRoot(){return this}firstUpdated(){o("herkomstlabel",this)}disconnectedCallback(){super.disconnectedCallback(),l("herkomstlabel",this)}render(){return i`
      <div class="port-component ${this.extraClass??""}" data-deca="herkomstlabel">
        <div class="demo demo--vol">
        <div class="demo__rij">
        <span class="herkomstlabel"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>handmatig</span>
        <span class="herkomstlabel"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17 18a4 4 0 0 0 .6-8A6 6 0 0 0 6 9a3.5 3.5 0 0 0 .5 9Z"/></svg>bankimport</span>
        <span class="herkomstlabel"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18"/></svg>AI-voorstel</span>
        </div>
        <div class="veld__hulp">Herkomst staat bij de waarde, niet in een legenda.</div>
        </div>
      </div>
    `}};r(Ce,"properties",{extraClass:{type:String}});customElements.get("deca-herkomstlabel")||customElements.define("deca-herkomstlabel",Ce);var Te=class extends n{createRenderRoot(){return this}firstUpdated(){o("herstelsleutel",this)}disconnectedCallback(){super.disconnectedCallback(),l("herstelsleutel",this)}render(){return i`
      <div class="port-component ${this.extraClass??""}" data-deca="herstelsleutel">
        <div class="demo demo--vol">
        <div class="herstelsleutel">
        <span>7F2A</span><span>K9QX</span><span>3M4B</span><span>R8TD</span>
        </div>
        <div class="demo__rij">
        <button class="knop knop--secundair" style="font-size:.72rem;min-height:2.2rem"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>Kopiëren</button>
        <span class="veld__hulp">Bewaar deze sleutel buiten deze telefoon.</span>
        </div>
        </div>
      </div>
    `}};r(Te,"properties",{extraClass:{type:String}});customElements.get("deca-herstelsleutel")||customElements.define("deca-herstelsleutel",Te);var Ee=class extends n{createRenderRoot(){return this}firstUpdated(){o("hulp",this)}disconnectedCallback(){super.disconnectedCallback(),l("hulp",this)}render(){return i`
      <div class="port-component ${this.extraClass??""}" data-deca="hulp">
        <div class="hulp" role="note">
        <strong style="display:flex;align-items:center;gap:.35rem"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></svg>Zo werkt de btw-berekening</strong>
        <span>Het tarief komt uit de artikelregel. Ontbreekt het, dan gebruikt DecaUI het tarief van de relatie en meldt dat.</span>
        <a href="#" style="color:inherit;text-decoration:underline;font-weight:600">Meer uitleg</a>
        </div>
      </div>
    `}};r(Ee,"properties",{extraClass:{type:String}});customElements.get("deca-hulp")||customElements.define("deca-hulp",Ee);var Ue=class extends n{createRenderRoot(){return this}firstUpdated(){o("hulpknop",this)}disconnectedCallback(){super.disconnectedCallback(),l("hulpknop",this)}render(){return i`
      <div class="port-component ${this.extraClass??""}" data-deca="hulpknop">
        <div class="demo">
        <div class="demo__rij">
        <span style="font-size:.8125rem">Periode vergrendelen</span>
        <button class="hulpknop" data-hulp aria-expanded="false" aria-label="Uitleg over vergrendelen">?</button>
        </div>
        <div class="hulp" data-paneel hidden>
        <span>Een vergrendelde periode kan alleen door een beheerder worden heropend. Boek eerst alle openstaande posten.</span>
        </div>
        </div>
      </div>
    `}};r(Ue,"properties",{extraClass:{type:String}});customElements.get("deca-hulpknop")||customElements.define("deca-hulpknop",Ue);var Se=class extends n{createRenderRoot(){return this}firstUpdated(){o("ibanveld",this)}disconnectedCallback(){super.disconnectedCallback(),l("ibanveld",this)}render(){return i`
      <div class="port-component ${this.extraClass??""}" data-deca="ibanveld">
        <div class="demo demo--vol">
        <div class="veld" style="max-width:22rem">
        <label class="veld__label" for="ib-in">IBAN</label>
        <input class="invoer" id="ib-in" style="font-family:var(--d-mono);letter-spacing:.06em" value="NL18 RABO 0123 4567 89">
        </div>
        <div class="iban">
        <span class="iban__waarde">NL18 RABO 0123 4567 89</span>
        <span class="iban__controle"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="m8.5 12.5 2.5 2.5 4.5-5"/></svg>Elfproef klopt</span>
        </div>
        </div>
      </div>
    `}};r(Se,"properties",{extraClass:{type:String}});customElements.get("deca-ibanveld")||customElements.define("deca-ibanveld",Se);var Ie=class extends n{createRenderRoot(){return this}firstUpdated(){o("invoerraster",this)}disconnectedCallback(){super.disconnectedCallback(),l("invoerraster",this)}render(){return i`
      <div class="port-component ${this.extraClass??""}" data-deca="invoerraster">
        <div class="invoerraster" style="width:100%">
        <div class="veld"><label class="veld__label" for="ir-1">Ordernummer</label><input class="invoer" id="ir-1" value="PO-2026-0081"></div>
        <div class="veld"><label class="veld__label" for="ir-2">Orderdatum</label><input class="invoer" id="ir-2" value="14-03-2026"></div>
        <div class="veld"><label class="veld__label" for="ir-3">Leverancier</label><input class="invoer" id="ir-3" value="Studio Noord"></div>
        <div class="veld"><label class="veld__label" for="ir-4">Kostenplaats</label><input class="invoer" id="ir-4" value="Marketing"></div>
        </div>
      </div>
    `}};r(Ie,"properties",{extraClass:{type:String}});customElements.get("deca-invoerraster")||customElements.define("deca-invoerraster",Ie);var ze=class extends n{createRenderRoot(){return this}firstUpdated(){o("invoerveld",this)}disconnectedCallback(){super.disconnectedCallback(),l("invoerveld",this)}render(){return i`
      <div class="port-component ${this.extraClass??""}" data-deca="invoerveld">
        <div class="demo demo--vol" style="max-width:20rem">
        <div class="veld">
        <label class="veld__label" for="iv-rel">Relatienummer</label>
        <input class="invoer" id="iv-rel" value="REL-2026-0184">
        <div class="veld__hulp">U vindt dit nummer op de factuur.</div>
        </div>
        <div class="veld">
        <label class="veld__label" for="iv-zoek">Zoeken</label>
        <div class="veld__omhulsel"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg><input class="invoer invoer--met-icoon" id="iv-zoek" placeholder="Naam of nummer"></div>
        </div>
        </div>
      </div>
    `}};r(ze,"properties",{extraClass:{type:String}});customElements.get("deca-invoerveld")||customElements.define("deca-invoerveld",ze);var Me=class extends n{createRenderRoot(){return this}firstUpdated(){o("kaart",this)}disconnectedCallback(){super.disconnectedCallback(),l("kaart",this)}render(){return i`
      <div class="port-component ${this.extraClass??""}" data-deca="kaart">
        <div class="kaart" data-klikbaar="ja" style="width:100%">
        <div class="kaart__kop">
        <div>
        <div class="kaart__meta">Grootboek · 4400</div>
        <div class="kaart__titel">Crediteuren</div>
        </div>
        <div class="kaart__icoon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8Z"/><path d="M14 3v5h5M9 13h6M9 17h4"/></svg></div>
        </div>
        <p style="font-size:.78rem;color:var(--on-surface-variant)">14 openstaande posten, samen € 8.240,50.</p>
        <div class="kaart__voet"><span>Laatst geboekt 12-03</span><span class="bedrag">€ 8.240,50</span></div>
        </div>
      </div>
    `}};r(Me,"properties",{extraClass:{type:String}});customElements.get("deca-kaart")||customElements.define("deca-kaart",Me);var De=class extends n{createRenderRoot(){return this}firstUpdated(){o("kalender",this)}disconnectedCallback(){super.disconnectedCallback(),l("kalender",this)}render(){return i`
      <div class="port-component ${this.extraClass??""}" data-deca="kalender">
        <div class="kalender" data-kalender></div>
      </div>
    `}};r(De,"properties",{extraClass:{type:String}});customElements.get("deca-kalender")||customElements.define("deca-kalender",De);var Le=class extends n{createRenderRoot(){return this}firstUpdated(){o("kbd",this)}disconnectedCallback(){super.disconnectedCallback(),l("kbd",this)}render(){return i`
      <div class="port-component ${this.extraClass??""}" data-deca="kbd">
        <div class="demo">
        <div class="demo__rij"><span class="kbd">⌘</span><span class="kbd">K</span><span class="aantal" style="color:var(--on-surface-variant);font-size:.75rem">Commandopalet</span></div>
        <div class="demo__rij"><span class="kbd kbd--groot">⌘</span><span class="kbd kbd--groot">↵</span><span class="aantal" style="color:var(--on-surface-variant);font-size:.75rem">Boeken en sluiten</span></div>
        <div class="demo__rij"><span class="kbd">Esc</span><span class="aantal" style="color:var(--on-surface-variant);font-size:.75rem">Sluiten</span></div>
        </div>
      </div>
    `}};r(Le,"properties",{extraClass:{type:String}});customElements.get("deca-kbd")||customElements.define("deca-kbd",Le);var Ae=class extends n{createRenderRoot(){return this}firstUpdated(){o("kerncijfer",this)}disconnectedCallback(){super.disconnectedCallback(),l("kerncijfer",this)}render(){return i`
      <div class="port-component ${this.extraClass??""}" data-deca="kerncijfer">
        <div class="demo demo--vol">
        <div class="kerncijfer">
        <span class="kerncijfer__label">Omzet dit kwartaal</span>
        <span class="kerncijfer__waarde">€ 52.480,50</span>
        <span class="kerncijfer__rij"><span class="percentage percentage--op">+12,4%</span> t.o.v. vorig kwartaal</span>
        </div>
        <div class="kerncijfers" style="margin-top:.4rem">
        <div class="kerncijfer"><span class="kerncijfer__label">Openstaand</span><span class="kerncijfer__waarde" style="font-size:1.2rem">€ 8.240,00</span></div>
        <div class="kerncijfer"><span class="kerncijfer__label">Mutaties</span><span class="kerncijfer__waarde" style="font-size:1.2rem">128</span></div>
        </div>
        </div>
      </div>
    `}};r(Ae,"properties",{extraClass:{type:String}});customElements.get("deca-kerncijfer")||customElements.define("deca-kerncijfer",Ae);var $e=class extends n{createRenderRoot(){return this}firstUpdated(){o("keuzekaarten",this)}disconnectedCallback(){super.disconnectedCallback(),l("keuzekaarten",this)}render(){return i`
      <div class="port-component ${this.extraClass??""}" data-deca="keuzekaarten">
        <fieldset class="keuzekaarten" style="width:100%">
        <legend class="veld__label" style="margin-bottom:.4rem">Soort relatie</legend>
        <label class="keuzekaart">
        <input type="radio" name="kk-soort" value="zakelijk" checked>
        <span class="keuzerondje"></span>
        <span class="keuzekaart__tekst"><b>Zakelijk</b><span>Met btw-nummer en KvK</span></span>
        </label>
        <label class="keuzekaart">
        <input type="radio" name="kk-soort" value="particulier">
        <span class="keuzerondje"></span>
        <span class="keuzekaart__tekst"><b>Particulier</b><span>Zonder btw, wel factuur</span></span>
        </label>
        </fieldset>
      </div>
    `}};r($e,"properties",{extraClass:{type:String}});customElements.get("deca-keuzekaarten")||customElements.define("deca-keuzekaarten",$e);var Re=class extends n{createRenderRoot(){return this}firstUpdated(){o("keuzelijst",this)}disconnectedCallback(){super.disconnectedCallback(),l("keuzelijst",this)}render(){return i`
      <div class="port-component ${this.extraClass??""}" data-deca="keuzelijst">
        <div class="veld" style="width:100%;max-width:20rem">
        <label class="veld__label" for="kl-gb">Grootboekrekening</label>
        <select class="select" id="kl-gb">
        <option>4400 · Crediteuren</option>
        <option>4700 · Inkopen kantoor</option>
        <option>8100 · Rente en bankkosten</option>
        </select>
        <div class="veld__hulp">De laatste keuze staat bovenaan.</div>
        </div>
      </div>
    `}};r(Re,"properties",{extraClass:{type:String}});customElements.get("deca-keuzelijst")||customElements.define("deca-keuzelijst",Re);var Ge=class extends n{createRenderRoot(){return this}firstUpdated(){o("kleurkiezer",this)}disconnectedCallback(){super.disconnectedCallback(),l("kleurkiezer",this)}render(){return i`
      <div class="port-component ${this.extraClass??""}" data-deca="kleurkiezer">
        <div class="kleurkiezer" style="width:100%">
        <div class="kleurkiezer__rij"><input type="color" value="#2b3bc4" data-kleur="1" aria-label="Kleur reeks 1"><span>Reeks 1</span><span class="kleurkiezer__contrast" data-contrast="1"></span></div>
        <div class="kleurkiezer__rij"><input type="color" value="#0f766e" data-kleur="2" aria-label="Kleur reeks 2"><span>Reeks 2</span><span class="kleurkiezer__contrast" data-contrast="2"></span></div>
        <div class="kleurkiezer__rij"><input type="color" value="#d97706" data-kleur="3" aria-label="Kleur reeks 3"><span>Reeks 3</span><span class="kleurkiezer__contrast" data-contrast="3"></span></div>
        <div class="grafiek__legenda" style="margin-top:.2rem"><div><i style="background:#2b3bc4"></i>Omzet</div><div><i style="background:#0f766e"></i>Kosten</div><div><i style="background:#d97706"></i>Marge</div></div>
        </div>
      </div>
    `}};r(Ge,"properties",{extraClass:{type:String}});customElements.get("deca-kleurkiezer")||customElements.define("deca-kleurkiezer",Ge);var Be=class extends n{createRenderRoot(){return this}firstUpdated(){o("kleurveld",this)}disconnectedCallback(){super.disconnectedCallback(),l("kleurveld",this)}render(){return i`
      <div class="port-component ${this.extraClass??""}" data-deca="kleurveld">
        <div class="demo demo--vol">
        <div class="kleurveld">
        <label class="kleurveld__vak" style="background:#2b3bc4">
        <input type="color" value="#2b3bc4" aria-label="Kies een kleur">
        </label>
        <span class="kleurveld__waarde" data-waarde>#2B3BC4</span>
        </div>
        <div class="kleurstaal" data-stalen>
        <button type="button" style="background:#2b3bc4" aria-label="Kleur #2b3bc4" aria-pressed="true"></button><button type="button" style="background:#0f766e" aria-label="Kleur #0f766e" aria-pressed="false"></button><button type="button" style="background:#b45309" aria-label="Kleur #b45309" aria-pressed="false"></button><button type="button" style="background:#b91c1c" aria-label="Kleur #b91c1c" aria-pressed="false"></button><button type="button" style="background:#6b4fc4" aria-label="Kleur #6b4fc4" aria-pressed="false"></button><button type="button" style="background:#3d4056" aria-label="Kleur #3d4056" aria-pressed="false"></button>
        </div>
        </div>
      </div>
    `}};r(Be,"properties",{extraClass:{type:String}});customElements.get("deca-kleurveld")||customElements.define("deca-kleurveld",Be);var Ve=class extends n{createRenderRoot(){return this}firstUpdated(){o("knop",this)}disconnectedCallback(){super.disconnectedCallback(),l("knop",this)}render(){return i`
      <div class="port-component ${this.extraClass??""}" data-deca="knop">

        <div class="demo demo--vol">
        <div class="demo__rij">
        <button class="knop knop--primair" data-boek>Boeken</button>
        <button class="knop knop--secundair">Annuleren</button>
        <button class="knop knop--tekst">Meer <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></button>
        </div>
        <div class="demo__rij">
        <button class="knop knop--gevaar">Verwijderen</button>
        <button class="knop knop--secundair" disabled>Uit</button>
        <button class="knop knop--secundair" aria-label="Download"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M12 15V3M7 10l5 5 5-5"/></svg></button>
        </div>
        </div>
      </div>
    `}};r(Ve,"properties",{extraClass:{type:String}});customElements.get("deca-knop")||customElements.define("deca-knop",Ve);var Oe=class extends n{createRenderRoot(){return this}firstUpdated(){o("knoppengroep",this)}disconnectedCallback(){super.disconnectedCallback(),l("knoppengroep",this)}render(){return i`
      <div class="port-component ${this.extraClass??""}" data-deca="knoppengroep">
        <div class="demo demo--vol">
        <div class="knoppengroep" role="group" aria-label="Weergave">
        <button aria-pressed="true">Lijst</button>
        <button aria-pressed="false">Kaarten</button>
        <button aria-pressed="false">Raster</button>
        </div>
        <div class="veld__hulp" data-uit>Weergave: lijst</div>
        </div>
      </div>
    `}};r(Oe,"properties",{extraClass:{type:String}});customElements.get("deca-knoppengroep")||customElements.define("deca-knoppengroep",Oe);var Ne=class extends n{createRenderRoot(){return this}firstUpdated(){o("laadindicator",this)}disconnectedCallback(){super.disconnectedCallback(),l("laadindicator",this)}render(){return i`
      <div class="port-component ${this.extraClass??""}" data-deca="laadindicator">
        <div class="demo demo--vol">
        <div class="laadindicator"><span class="laadindicator__ring"></span>Mutaties ophalen…</div>
        <div class="laadindicator" style="font-size:.75rem"><span class="laadindicator__ring" style="width:.8rem;height:.8rem"></span>Bezig met controleren</div>
        <div class="veld__hulp">De tekst staat naast de ring, nooit alleen de ring.</div>
        </div>
      </div>
    `}};r(Ne,"properties",{extraClass:{type:String}});customElements.get("deca-laadindicator")||customElements.define("deca-laadindicator",Ne);var qe=class extends n{createRenderRoot(){return this}firstUpdated(){o("lijstregel",this)}disconnectedCallback(){super.disconnectedCallback(),l("lijstregel",this)}render(){return i`
      <div class="port-component ${this.extraClass??""}" data-deca="lijstregel">
        <div style="width:100%">

        <button class="lijstregel">
        <span class="lijstregel__bol">BD</span>
        <span class="lijstregel__tekst"><b>Bakkerij De Vries</b><span>14 maart · 4400</span></span>
        <span class="lijstregel__waarde">− € 84,50</span>
        </button>
        <button class="lijstregel">
        <span class="lijstregel__bol">SN</span>
        <span class="lijstregel__tekst"><b>Studio Noord</b><span>13 maart · 4700</span></span>
        <span class="lijstregel__waarde">− € 1.250,00</span>
        </button>
        <button class="lijstregel">
        <span class="lijstregel__bol">GG</span>
        <span class="lijstregel__tekst"><b>Gemeente Groningen</b><span>12 maart · 8100</span></span>
        <span class="lijstregel__waarde">− € 312,40</span>
        </button>
        </div>
      </div>
    `}};r(qe,"properties",{extraClass:{type:String}});customElements.get("deca-lijstregel")||customElements.define("deca-lijstregel",qe);var Ke=class extends n{createRenderRoot(){return this}firstUpdated(){o("maskerveld",this)}disconnectedCallback(){super.disconnectedCallback(),l("maskerveld",this)}render(){return i`
      <div class="port-component ${this.extraClass??""}" data-deca="maskerveld">
        <div class="demo demo--vol">
        <div class="maskerveld" data-masker>
        <input class="maskerveld__vak" maxlength="1" inputmode="text" aria-label="Teken 1"><input class="maskerveld__vak" maxlength="1" inputmode="text" aria-label="Teken 2"><input class="maskerveld__vak" maxlength="1" inputmode="text" aria-label="Teken 3"><input class="maskerveld__vak" maxlength="1" inputmode="text" aria-label="Teken 4">
        </div>
        <div class="veld__hulp" data-melding>Vier tekens van de controlecode.</div>
        </div>
      </div>
    `}};r(Ke,"properties",{extraClass:{type:String}});customElements.get("deca-maskerveld")||customElements.define("deca-maskerveld",Ke);var Fe=class extends n{createRenderRoot(){return this}firstUpdated(){o("meer-uitleg",this)}disconnectedCallback(){super.disconnectedCallback(),l("meer-uitleg",this)}render(){return i`
      <div class="port-component ${this.extraClass??""}" data-deca="meer-uitleg">
        <div class="meer-uitleg" style="width:100%">
        <button class="meer-uitleg__knop" aria-expanded="false" aria-controls="mu-inhoud">Waarom deze boeking? <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></button>
        <div id="mu-inhoud" hidden>
        De tegenrekening volgt uit de regel in de bankmutatie. DecaUI toont nooit een bedrag zonder herkomst.
        </div>
        </div>
      </div>
    `}};r(Fe,"properties",{extraClass:{type:String}});customElements.get("deca-meer-uitleg")||customElements.define("deca-meer-uitleg",Fe);var Pe=class extends n{createRenderRoot(){return this}firstUpdated(){o("melding",this)}disconnectedCallback(){super.disconnectedCallback(),l("melding",this)}render(){return i`
      <div class="port-component ${this.extraClass??""}" data-deca="melding">
        <div class="demo demo--vol">
        <div class="melding melding--succes" role="status">
        <span class="melding__icoon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="m8.5 12.5 2.5 2.5 4.5-5"/></svg></span>
        <span class="melding__tekst"><b>Boeking opgeslagen</b>De mutatie staat in grootboek 4400.</span>
        <button class="melding__sluit" aria-label="Sluiten" data-sluit><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg></button>
        </div>
        <div class="melding melding--aandacht">
        <span class="melding__icoon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10.3 3.9 2 18a2 2 0 0 0 1.7 3h16.6A2 2 0 0 0 22 18L13.7 3.9a2 2 0 0 0-3.4 0Z"/><path d="M12 9v4M12 17h.01"/></svg></span>
        <span class="melding__tekst"><b>Losse regel</b>Deze regel hoort nog bij geen enkele factuur.</span>
        </div>
        <div class="melding melding--kritiek">
        <span class="melding__icoon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg></span>
        <span class="melding__tekst"><b>Boeken mislukt (E-104)</b>De periode is vergrendeld.</span>
        </div>
        <div class="melding melding--info">
        <span class="melding__icoon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></svg></span>
        <span class="melding__tekst">De btw wordt automatisch berekend.</span>
        </div>
        </div>
      </div>
    `}};r(Pe,"properties",{extraClass:{type:String}});customElements.get("deca-melding")||customElements.define("deca-melding",Pe);var He=class extends n{createRenderRoot(){return this}firstUpdated(){o("paginakop",this)}disconnectedCallback(){super.disconnectedCallback(),l("paginakop",this)}render(){return i`
      <div class="port-component ${this.extraClass??""}" data-deca="paginakop">
        <div class="paginakop" style="width:100%">
        <a class="paginakop__terug" href="#"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5M11 18l-6-6 6-6"/></svg>Bankmutaties</a>
        <div class="paginakop__rij">
        <div>
        <div class="paginakop__titel">Mutatie 2026-0412</div>
        <div class="paginakop__onder">ING · 14 maart 2026</div>
        </div>
        <span class="statuslabel statuslabel--aandacht"><span class="statuslabel__stip"></span>Te beoordelen</span>
        </div>
        </div>
      </div>
    `}};r(He,"properties",{extraClass:{type:String}});customElements.get("deca-paginakop")||customElements.define("deca-paginakop",He);var We=class extends n{createRenderRoot(){return this}firstUpdated(){o("paginering",this)}disconnectedCallback(){super.disconnectedCallback(),l("paginering",this)}render(){return i`
      <div class="port-component ${this.extraClass??""}" data-deca="paginering">
        <div class="demo demo--vol">
        <div class="paginering" data-pager role="navigation" aria-label="Paginering">
        <button data-stap="-1" aria-label="Vorige pagina"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 6-6 6 6 6"/></svg></button>
        <button data-pagina="1" aria-current="page">1</button><button data-pagina="2" aria-current="false">2</button><button data-pagina="3" aria-current="false">3</button><button data-pagina="4" aria-current="false">4</button><button data-pagina="5" aria-current="false">5</button>
        <button data-stap="1" aria-label="Volgende pagina"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg></button>
        </div>
        <div class="veld__hulp" data-paginakop>Pagina 1 van 5 · 24 rijen</div>
        </div>
      </div>
    `}};r(We,"properties",{extraClass:{type:String}});customElements.get("deca-paginering")||customElements.define("deca-paginering",We);var Ze=class extends n{createRenderRoot(){return this}firstUpdated(){o("percentage",this)}disconnectedCallback(){super.disconnectedCallback(),l("percentage",this)}render(){return i`
      <div class="port-component ${this.extraClass??""}" data-deca="percentage">
        <div class="demo demo--vol">
        <div class="demo__rij" style="gap:1.4rem">
        <span class="percentage percentage--op">+4,2%</span>
        <span class="percentage percentage--neer">−1,8%</span>
        <span class="percentage">0,0%</span>
        </div>
        <div class="veld__hulp">Kleur volgt de richting, niet de waarde: dalen is niet automatisch fout.</div>
        </div>
      </div>
    `}};r(Ze,"properties",{extraClass:{type:String}});customElements.get("deca-percentage")||customElements.define("deca-percentage",Ze);var Qe=class extends n{createRenderRoot(){return this}firstUpdated(){o("periodekiezer",this)}disconnectedCallback(){super.disconnectedCallback(),l("periodekiezer",this)}render(){return i`
      <div class="port-component ${this.extraClass??""}" data-deca="periodekiezer">
        <div style="display:grid;gap:.5rem;width:100%">
        <div class="periodekiezer" role="group" aria-label="Periode">
        <button type="button" aria-pressed="false">Q1</button>
        <button type="button" aria-pressed="true">Q2</button>
        <button type="button" aria-pressed="false">Q3</button>
        <button type="button" aria-pressed="false">Q4</button>
        </div>
        <div class="veld__hulp">1 april – 30 juni 2026 · 128 mutaties</div>
        </div>
      </div>
    `}};r(Qe,"properties",{extraClass:{type:String}});customElements.get("deca-periodekiezer")||customElements.define("deca-periodekiezer",Qe);var Je=class extends n{createRenderRoot(){return this}firstUpdated(){o("qr-code",this)}disconnectedCallback(){super.disconnectedCallback(),l("qr-code",this)}render(){return i`
      <div class="port-component ${this.extraClass??""}" data-deca="qr-code">
        <div class="demo__rij" style="gap:.75rem">
        <div data-qr></div>
        <div style="display:grid;gap:.15rem">
        <span style="font-size:.78rem;font-weight:600">Scan met de app</span>
        <span class="veld__hulp">De code bevat alleen een sleutel, geen gegevens.</span>
        </div>
        </div>
      </div>
    `}};r(Je,"properties",{extraClass:{type:String}});customElements.get("deca-qr-code")||customElements.define("deca-qr-code",Je);var Xe=class extends n{createRenderRoot(){return this}firstUpdated(){o("rapportcontainer",this)}disconnectedCallback(){super.disconnectedCallback(),l("rapportcontainer",this)}render(){return i`
      <div class="port-component ${this.extraClass??""}" data-deca="rapportcontainer">
        <div class="rapport" style="width:100%">
        <div class="rapport__kop"><span>Resultatenrekening</span><span>Q1 2026</span></div>
        <div class="rapport__vlak">
        <div class="regeltabel">
        <div class="regeltabel__regel"><span class="regeltabel__label">Omzet</span><span class="bedrag">€ 52.480,50</span></div>
        <div class="regeltabel__regel"><span class="regeltabel__label">Inkoop</span><span class="bedrag bedrag--negatief">− € 18.420,00</span></div>
        <div class="regeltabel__regel regeltabel__regel--totaal"><span class="regeltabel__label">Brutomarge</span><span class="bedrag">€ 34.060,50</span></div>
        </div>
        <div class="veld__hulp">Gegenereerd uit 128 boekingen · geen handmatige aanpassing.</div>
        </div>
        </div>
      </div>
    `}};r(Xe,"properties",{extraClass:{type:String}});customElements.get("deca-rapportcontainer")||customElements.define("deca-rapportcontainer",Xe);var Ye=class extends n{createRenderRoot(){return this}firstUpdated(){o("reactiedraad",this)}disconnectedCallback(){super.disconnectedCallback(),l("reactiedraad",this)}render(){return i`
      <div class="port-component ${this.extraClass??""}" data-deca="reactiedraad">
        <div class="reactiedraad" style="width:100%">
        <div class="reactie">
        <span class="reactie__bol">AH</span>
        <div class="reactie__vlak">
        <div class="reactie__kop"><b>Anna</b><span>14:02</span></div>
        <span>De factuur van Studio Noord hoort bij project Mercurius.</span>
        </div>
        </div>
        <div class="reactie reactie--eigen">
        <span class="reactie__bol">JW</span>
        <div class="reactie__vlak">
        <div class="reactie__kop"><b>Jan Willem</b><span>14:05</span></div>
        <span>Aangepast. De kostenplaats staat nu goed.</span>
        </div>
        </div>
        <div class="reactie__invoer">
        <input class="invoer" data-invoer placeholder="Schrijf een reactie…" aria-label="Reactie">
        <button class="knop knop--primair" data-stuur aria-label="Verstuur"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button>
        </div>
        <div class="veld__hulp">Enter verstuurt; de tekst blijft in de thread.</div>
        </div>
      </div>
    `}};r(Ye,"properties",{extraClass:{type:String}});customElements.get("deca-reactiedraad")||customElements.define("deca-reactiedraad",Ye);var et=class extends n{createRenderRoot(){return this}firstUpdated(){o("regeltabel",this)}disconnectedCallback(){super.disconnectedCallback(),l("regeltabel",this)}render(){return i`
      <div class="port-component ${this.extraClass??""}" data-deca="regeltabel">
        <div class="regeltabel" style="width:100%;max-width:20rem">
        <div class="regeltabel__regel"><span class="regeltabel__label">Netto omzet</span><span class="bedrag">€ 12.480,50</span></div>
        <div class="regeltabel__regel"><span class="regeltabel__label">Btw 21%</span><span class="bedrag">€ 2.620,90</span></div>
        <div class="regeltabel__regel"><span class="regeltabel__label">Korting</span><span class="bedrag bedrag--negatief">− € 150,00</span></div>
        <div class="regeltabel__regel regeltabel__regel--totaal"><span class="regeltabel__label">Te betalen</span><span class="bedrag">€ 14.951,40</span></div>
        </div>
      </div>
    `}};r(et,"properties",{extraClass:{type:String}});customElements.get("deca-regeltabel")||customElements.define("deca-regeltabel",et);var tt=class extends n{createRenderRoot(){return this}firstUpdated(){o("revisiehistorie",this)}disconnectedCallback(){super.disconnectedCallback(),l("revisiehistorie",this)}render(){return i`
      <div class="port-component ${this.extraClass??""}" data-deca="revisiehistorie">
        <div class="revisiehistorie" style="width:100%">
        <div class="revisie revisie--nu">
        <span class="revisie__stip"></span>
        <div>
        <div class="revisie__kop"><b>Vandaag 14:05</b><span>Jan Willem</span><span class="herkomstlabel"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>handmatig</span></div>
        <div class="revisie__diff"><del>Kostenplaats: 4700</del><ins>Kostenplaats: Marketing</ins></div>
        </div>
        </div>
        <div class="revisie">
        <span class="revisie__stip"></span>
        <div>
        <div class="revisie__kop"><b>13 maart 09:12</b><span>Anna</span></div>
        <div class="revisie__diff"><ins>Factuur gekoppeld aan 2026-0412</ins></div>
        </div>
        </div>
        <div class="revisie">
        <span class="revisie__stip"></span>
        <div>
        <div class="revisie__kop"><b>12 maart 16:40</b><span>Systeem</span></div>
        <div class="revisie__diff"><del>Bedrag: € 85,00</del><ins>Bedrag: € 84,50</ins></div>
        </div>
        </div>
        <button class="knop knop--tekst" style="font-size:.72rem;justify-self:start"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 9-9 9 9 0 0 0-6.4 2.6L3 8"/><path d="M3 3v5h5"/></svg>Deze versie herstellen</button>
        </div>
      </div>
    `}};r(tt,"properties",{extraClass:{type:String}});customElements.get("deca-revisiehistorie")||customElements.define("deca-revisiehistorie",tt);var at=class extends n{createRenderRoot(){return this}firstUpdated(){o("schakelaar",this)}disconnectedCallback(){super.disconnectedCallback(),l("schakelaar",this)}render(){return i`
      <div class="port-component ${this.extraClass??""}" data-deca="schakelaar">
        <div style="display:grid;gap:.2rem;width:100%">
        <label class="schakelaar">
        <input type="checkbox" checked>
        <span class="schakelaar__spoor"><span class="schakelaar__knop"></span></span>
        <span>Meldingen bij een nieuwe mutatie</span>
        <span class="schakelaar__stand" data-stand>Aan</span>
        </label>
        <label class="schakelaar">
        <input type="checkbox">
        <span class="schakelaar__spoor"><span class="schakelaar__knop"></span></span>
        <span>Automatisch boeken</span>
        <span class="schakelaar__stand" data-stand>Uit</span>
        </label>
        </div>
      </div>
    `}};r(at,"properties",{extraClass:{type:String}});customElements.get("deca-schakelaar")||customElements.define("deca-schakelaar",at);var nt=class extends n{createRenderRoot(){return this}firstUpdated(){o("sectiekop-met-acties",this)}disconnectedCallback(){super.disconnectedCallback(),l("sectiekop-met-acties",this)}render(){return i`
      <div class="port-component ${this.extraClass??""}" data-deca="sectiekop-met-acties">
        <div class="sectiekop" style="width:100%">
        <div class="sectiekop__titel">Recente boekingen <span class="statuslabel statuslabel--neutraal">24</span></div>
        <div class="sectiekop__acties">
        <button class="knop knop--tekst" style="font-size:.78rem">Alles bekijken <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button>
        </div>
        </div>
      </div>
    `}};r(nt,"properties",{extraClass:{type:String}});customElements.get("deca-sectiekop-met-acties")||customElements.define("deca-sectiekop-met-acties",nt);var st=class extends n{createRenderRoot(){return this}firstUpdated(){o("selectievakje",this)}disconnectedCallback(){super.disconnectedCallback(),l("selectievakje",this)}render(){return i`
      <div class="port-component ${this.extraClass??""}" data-deca="selectievakje">
        <div style="display:grid;gap:.45rem;width:100%">
        <label class="selectievakje"><input type="checkbox" data-alles checked><span class="selectievakje__tekst"><b>Alle mutaties</b><small>3 van 3 geselecteerd</small></span></label>
        <div style="display:grid;gap:.35rem;padding-left:1.6rem">
        <label class="selectievakje"><input type="checkbox" data-kind checked>2026-0412 · Bakkerij De Vries</label>
        <label class="selectievakje"><input type="checkbox" data-kind checked>2026-0413 · Studio Noord</label>
        <label class="selectievakje"><input type="checkbox" data-kind checked>2026-0414 · Kantoor van Zant</label>
        </div>
        </div>
      </div>
    `}};r(st,"properties",{extraClass:{type:String}});customElements.get("deca-selectievakje")||customElements.define("deca-selectievakje",st);var rt=class extends n{createRenderRoot(){return this}firstUpdated(){o("sleepzones",this)}disconnectedCallback(){super.disconnectedCallback(),l("sleepzones",this)}render(){return i`
      <div class="port-component ${this.extraClass??""}" data-deca="sleepzones">
        <div class="sleepzones" style="width:100%">
        <div class="sleepzone" data-zone="bron">
        <div class="sleepzone__kop"><span>Niet gekoppeld</span><span data-tel>2</span></div>
        <div class="sleepitem" draggable="true" data-item="a"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="7" r="1"/><circle cx="15" cy="7" r="1"/><circle cx="9" cy="12" r="1"/><circle cx="15" cy="12" r="1"/><circle cx="9" cy="17" r="1"/><circle cx="15" cy="17" r="1"/></svg>Factuur 2026-0412 <button class="knop--tekst" data-naar="doel" aria-label="Naar gekoppeld" style="margin-left:auto;min-height:1.6rem;padding:0 .3rem"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg></button></div>
        <div class="sleepitem" draggable="true" data-item="b"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="7" r="1"/><circle cx="15" cy="7" r="1"/><circle cx="9" cy="12" r="1"/><circle cx="15" cy="12" r="1"/><circle cx="9" cy="17" r="1"/><circle cx="15" cy="17" r="1"/></svg>Bon 12 maart <button class="knop--tekst" data-naar="doel" aria-label="Naar gekoppeld" style="margin-left:auto;min-height:1.6rem;padding:0 .3rem"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg></button></div>
        </div>
        <div class="sleepzone" data-zone="doel">
        <div class="sleepzone__kop"><span>Gekoppeld</span><span data-tel>1</span></div>
        <div class="sleepitem" draggable="true" data-item="c"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="7" r="1"/><circle cx="15" cy="7" r="1"/><circle cx="9" cy="12" r="1"/><circle cx="15" cy="12" r="1"/><circle cx="9" cy="17" r="1"/><circle cx="15" cy="17" r="1"/></svg>Bankmutatie 0412 <button class="knop--tekst" data-naar="bron" aria-label="Terug naar niet gekoppeld" style="margin-left:auto;min-height:1.6rem;padding:0 .3rem"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 6-6 6 6 6"/></svg></button></div>
        </div>
        </div>
      </div>
    `}};r(rt,"properties",{extraClass:{type:String}});customElements.get("deca-sleepzones")||customElements.define("deca-sleepzones",rt);var it=class extends n{createRenderRoot(){return this}firstUpdated(){o("sorteerbaar",this)}disconnectedCallback(){super.disconnectedCallback(),l("sorteerbaar",this)}render(){return i`
      <div class="port-component ${this.extraClass??""}" data-deca="sorteerbaar">
        <div class="demo demo--vol" style="max-width:16rem">
        <div class="veld">
        <label class="veld__label" for="sr-op">Sorteren op</label>
        <select class="select" id="sr-op">
        <option value="datum">Datum, nieuwste eerst</option>
        <option value="bedrag">Bedrag, hoogste eerst</option>
        <option value="naam">Naam, A–Z</option>
        </select>
        </div>
        <ol data-lijst style="display:grid;gap:.25rem;font-size:.78rem;list-style:none"></ol>
        </div>
      </div>
    `}};r(it,"properties",{extraClass:{type:String}});customElements.get("deca-sorteerbaar")||customElements.define("deca-sorteerbaar",it);var ot=class extends n{createRenderRoot(){return this}firstUpdated(){o("stapper",this)}disconnectedCallback(){super.disconnectedCallback(),l("stapper",this)}render(){return i`
      <div class="port-component ${this.extraClass??""}" data-deca="stapper">
        <div class="demo demo--vol">
        <ol class="stapper">
        <li class="stapper__stap stapper__stap--klaar"><span class="stapper__bol"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg></span>Relatie</li>
        <li class="stapper__lijn"></li>
        <li class="stapper__stap stapper__stap--actief"><span class="stapper__bol">2</span>Bedrag</li>
        <li class="stapper__lijn"></li>
        <li class="stapper__stap"><span class="stapper__bol">3</span>Boeken</li>
        </ol>
        <div class="veld__hulp">Stap 2 van 3 · u kunt altijd terug.</div>
        </div>
      </div>
    `}};r(ot,"properties",{extraClass:{type:String}});customElements.get("deca-stapper")||customElements.define("deca-stapper",ot);var lt=class extends n{createRenderRoot(){return this}firstUpdated(){o("statusitem",this)}disconnectedCallback(){super.disconnectedCallback(),l("statusitem",this)}render(){return i`
      <div class="port-component ${this.extraClass??""}" data-deca="statusitem">
        <div class="statusbalk" style="border-radius:8px;width:100%">
        <span class="statusitem"><span class="statusitem__stip"></span>Verbonden</span>
        <span class="statusitem">laatst bewaard 14:05</span>
        <span class="statusitem statusitem--bezig"><span class="statusitem__stip"></span>Bezig…</span>
        <span class="statusitem">v1.0.0</span>
        </div>
      </div>
    `}};r(lt,"properties",{extraClass:{type:String}});customElements.get("deca-statusitem")||customElements.define("deca-statusitem",lt);var dt=class extends n{createRenderRoot(){return this}firstUpdated(){o("statuslabel",this)}disconnectedCallback(){super.disconnectedCallback(),l("statuslabel",this)}render(){return i`
      <div class="port-component ${this.extraClass??""}" data-deca="statuslabel">
        <div class="demo demo--vol">
        <div class="demo__rij">
        <span class="statuslabel statuslabel--succes"><span class="statuslabel__stip"></span>Betaald</span>
        <span class="statuslabel statuslabel--aandacht"><span class="statuslabel__stip"></span>Te beoordelen</span>
        <span class="statuslabel statuslabel--kritiek"><span class="statuslabel__stip"></span>Achterstallig</span>
        </div>
        <div class="demo__rij">
        <span class="statuslabel statuslabel--info"><span class="statuslabel__stip"></span>In behandeling<span class="statuslabel__teller">3</span></span>
        <span class="statuslabel statuslabel--neutraal"><span class="statuslabel__stip"></span>Concept</span>
        </div>
        </div>
      </div>
    `}};r(dt,"properties",{extraClass:{type:String}});customElements.get("deca-statuslabel")||customElements.define("deca-statuslabel",dt);var ct=class extends n{createRenderRoot(){return this}firstUpdated(){o("syncstatus",this)}disconnectedCallback(){super.disconnectedCallback(),l("syncstatus",this)}render(){return i`
      <div class="port-component ${this.extraClass??""}" data-deca="syncstatus">
        <div class="demo demo--vol">
        <div class="statusbalk" style="border-radius:8px;width:100%">
        <span class="syncstatus" data-sync><span class="syncstatus__pijl"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17 2l4 4-4 4"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><path d="M7 22l-4-4 4-4"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/></svg></span><span data-synctekst>Synchroniseren…</span></span>
        </div>
        <div class="veld__hulp">De pijl draait alleen zolang het synchroniseren duurt.</div>
        </div>
      </div>
    `}};r(ct,"properties",{extraClass:{type:String}});customElements.get("deca-syncstatus")||customElements.define("deca-syncstatus",ct);var pt=class extends n{createRenderRoot(){return this}firstUpdated(){o("tabel",this)}disconnectedCallback(){super.disconnectedCallback(),l("tabel",this)}render(){return i`
      <div class="port-component ${this.extraClass??""}" data-deca="tabel">
        <div class="tabelscroller" style="width:100%">
        <table class="tabel" data-tabel>
        <thead><tr>
        <th><button class="tabel__sorteer" data-sorteer="naam">Relatie <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></button></th>
        <th><button class="tabel__sorteer" data-sorteer="datum">Datum <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></button></th>
        <th class="num"><button class="tabel__sorteer" data-sorteer="bedrag">Bedrag <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></button></th>
        </tr></thead>
        <tbody>
        <tr><td>Bakkerij De Vries</td><td>14-03-2026</td><td class="num">€ 84,50</td></tr>
        <tr><td>Studio Noord</td><td>13-03-2026</td><td class="num">€ 1.250,00</td></tr>
        <tr><td>Gemeente Groningen</td><td>12-03-2026</td><td class="num">€ 312,40</td></tr>
        <tr><td>Van Dijk Installaties</td><td>11-03-2026</td><td class="num">€ 2.180,00</td></tr>
        </tbody>
        </table>
        </div>
      </div>
    `}};r(pt,"properties",{extraClass:{type:String}});customElements.get("deca-tabel")||customElements.define("deca-tabel",pt);var ut=class extends n{createRenderRoot(){return this}firstUpdated(){o("tabelhulp",this)}disconnectedCallback(){super.disconnectedCallback(),l("tabelhulp",this)}render(){return i`
      <div class="port-component ${this.extraClass??""}" data-deca="tabelhulp">
        <div class="demo demo--vol">
        <div class="tabelhulp">
        <div class="tabelhulp__filters">
        <button class="filterchip" aria-pressed="true" data-filter>Alles</button>
        <button class="filterchip" aria-pressed="false" data-filter>Openstaand</button>
        <button class="filterchip" aria-pressed="false" data-filter>Betaald</button>
        </div>
        <span data-telling>24 rijen</span>
        </div>
        <div class="demo__rij">
        <button class="knop knop--secundair" style="min-height:2.2rem;font-size:.75rem"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M12 15V3M7 10l5 5 5-5"/></svg>Exporteren</button>
        <button class="knop knop--tekst" style="font-size:.75rem">Kolommen</button>
        </div>
        </div>
      </div>
    `}};r(ut,"properties",{extraClass:{type:String}});customElements.get("deca-tabelhulp")||customElements.define("deca-tabelhulp",ut);var gt=class extends n{createRenderRoot(){return this}firstUpdated(){o("takenlijst",this)}disconnectedCallback(){super.disconnectedCallback(),l("takenlijst",this)}render(){return i`
      <div class="port-component ${this.extraClass??""}" data-deca="takenlijst">
        <div class="demo demo--vol">
        <ul class="takenlijst" data-taken>
        <li class="taak" data-klaar="nee">
        <span class="taak__greep"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="7" r="1"/><circle cx="15" cy="7" r="1"/><circle cx="9" cy="12" r="1"/><circle cx="15" cy="12" r="1"/><circle cx="9" cy="17" r="1"/><circle cx="15" cy="17" r="1"/></svg></span>
        <span class="taak__tekst">
        <span class="taak__titel">Btw-aangifte Q1 controleren</span>
        <span class="taak__meta"><span class="taak__prioriteit taak__prioriteit--hoog">Hoog</span> · vandaag</span>
        </span>
        <label class="selectievakje"><input type="checkbox" aria-label="Btw-aangifte Q1 controleren"><span class="alleen-lezer">Klaar</span></label>
        </li>
        <li class="taak" data-klaar="nee">
        <span class="taak__greep"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="7" r="1"/><circle cx="15" cy="7" r="1"/><circle cx="9" cy="12" r="1"/><circle cx="15" cy="12" r="1"/><circle cx="9" cy="17" r="1"/><circle cx="15" cy="17" r="1"/></svg></span>
        <span class="taak__tekst">
        <span class="taak__titel">Bankmutaties van maart afletteren</span>
        <span class="taak__meta"><span class="taak__prioriteit">Normaal</span> · deze week</span>
        </span>
        <label class="selectievakje"><input type="checkbox" aria-label="Bankmutaties afletteren"></label>
        </li>
        <li class="taak taak--klaar" data-klaar="ja">
        <span class="taak__greep"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="7" r="1"/><circle cx="15" cy="7" r="1"/><circle cx="9" cy="12" r="1"/><circle cx="15" cy="12" r="1"/><circle cx="9" cy="17" r="1"/><circle cx="15" cy="17" r="1"/></svg></span>
        <span class="taak__tekst">
        <span class="taak__titel">Jaarrekening 2025 vastgesteld</span>
        <span class="taak__meta"><span class="taak__prioriteit">Normaal</span> · klaar</span>
        </span>
        <label class="selectievakje"><input type="checkbox" checked aria-label="Jaarrekening 2025"></label>
        </li>
        </ul>
        <div class="veld__hulp" data-taaktelling>1 van 3 klaar</div>
        </div>
      </div>
    `}};r(gt,"properties",{extraClass:{type:String}});customElements.get("deca-takenlijst")||customElements.define("deca-takenlijst",gt);var mt=class extends n{createRenderRoot(){return this}firstUpdated(){o("terugdraaidialoog",this)}disconnectedCallback(){super.disconnectedCallback(),l("terugdraaidialoog",this)}render(){return i`
      <div class="port-component ${this.extraClass??""}" data-deca="terugdraaidialoog">
        <div class="demo demo--vol">
        <button class="knop knop--secundair" data-open><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 9-9 9 9 0 0 0-6.4 2.6L3 8"/><path d="M3 3v5h5"/></svg>Terugdraaien…</button>
        <dialog class="dialoog" data-dlg aria-labelledby="td-titel">
        <div class="dialoog__vlak">
        <div class="dialoog__kop">
        <div class="dialoog__titel" id="td-titel">Wijziging terugdraaien?</div>
        <button class="sluitknop" data-sluit aria-label="Sluiten"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg></button>
        </div>
        <p class="veld__hulp">U zet de kostenplaats terug van <b>Marketing</b> naar <b>4700</b>. Er blijft een nieuwe versie in de historie staan.</p>
        <div class="dialoog__voet">
        <button class="knop knop--tekst" data-sluit>Annuleren</button>
        <button class="knop knop--primair" data-sluit>Terugdraaien</button>
        </div>
        </div>
        </dialog>
        </div>
      </div>
    `}};r(mt,"properties",{extraClass:{type:String}});customElements.get("deca-terugdraaidialoog")||customElements.define("deca-terugdraaidialoog",mt);var vt=class extends n{createRenderRoot(){return this}firstUpdated(){o("tijdlijn",this)}disconnectedCallback(){super.disconnectedCallback(),l("tijdlijn",this)}render(){return i`
      <div class="port-component ${this.extraClass??""}" data-deca="tijdlijn">
        <ul class="tijdlijn" style="width:100%">
        <li><span class="tijdlijn__tijd">14:05</span><span>Kostenplaats gewijzigd</span><span class="tijdlijn__dot tijdlijn__dot--nu"></span></li>
        <li><span class="tijdlijn__tijd">09:12</span><span>Factuur gekoppeld</span><span class="tijdlijn__dot"></span></li>
        <li><span class="tijdlijn__tijd">12 mrt</span><span>Bedrag gecorrigeerd</span><span class="tijdlijn__dot"></span></li>
        <li><span class="tijdlijn__tijd">08 mrt</span><span>Mutatie geïmporteerd</span><span class="tijdlijn__dot"></span></li>
        </ul>
      </div>
    `}};r(vt,"properties",{extraClass:{type:String}});customElements.get("deca-tijdlijn")||customElements.define("deca-tijdlijn",vt);var ht=class extends n{createRenderRoot(){return this}firstUpdated(){o("tijdveld",this)}disconnectedCallback(){super.disconnectedCallback(),l("tijdveld",this)}render(){return i`
      <div class="port-component ${this.extraClass??""}" data-deca="tijdveld">
        <div class="veld" style="width:100%;max-width:13rem">
        <label class="veld__label" for="tv-tijd">Tijd</label>
        <input class="invoer" id="tv-tijd" type="time" value="14:30">
        <div class="veld__hulp" data-gesproken>Half drie 's middags</div>
        </div>
      </div>
    `}};r(ht,"properties",{extraClass:{type:String}});customElements.get("deca-tijdveld")||customElements.define("deca-tijdveld",ht);var kt=class extends n{createRenderRoot(){return this}firstUpdated(){o("tipprompt",this)}disconnectedCallback(){super.disconnectedCallback(),l("tipprompt",this)}render(){return i`
      <div class="port-component ${this.extraClass??""}" data-deca="tipprompt">
        <div class="tipprompt" style="width:100%" data-tip>
        <div class="tipprompt__kop"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 3 2.6 5.6 6 .8-4.4 4.2 1.1 6-5.3-2.9-5.3 2.9 1.1-6L3.4 9.4l6-.8Z"/></svg>Tip · van uw eigen gegevens</div>
        <div class="tipprompt__tekst">Vijf mutaties van deze maand lijken op vorige maand. Wilt u dezelfde regels toepassen?</div>
        <div class="demo__rij">
        <button class="knop knop--primair" style="min-height:2.2rem;font-size:.75rem" data-toe>Toepassen</button>
        <button class="knop knop--tekst" style="min-height:2.2rem;font-size:.75rem" data-weg>Niet meer tonen</button>
        </div>
        </div>
      </div>
    `}};r(kt,"properties",{extraClass:{type:String}});customElements.get("deca-tipprompt")||customElements.define("deca-tipprompt",kt);var bt=class extends n{createRenderRoot(){return this}firstUpdated(){o("toestanden",this)}disconnectedCallback(){super.disconnectedCallback(),l("toestanden",this)}render(){return i`
      <div class="port-component ${this.extraClass??""}" data-deca="toestanden">
        <div class="demo demo--vol">
        <div class="leegte">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8Z"/><path d="M14 3v5h5M9 13h6M9 17h4"/></svg>
        <b>Nog geen mutaties</b>
        <span>Zodra er iets binnenkomt, ziet u het hier.</span>
        </div>
        <div class="kaart" style="display:grid;gap:.45rem">
        <div class="skelet skelet--titel"></div>
        <div class="skelet skelet--regel"></div>
        <div class="skelet skelet--regel skelet--stil" style="width:80%"></div>
        <div class="skelet skelet--vlak skelet--stil"></div>
        </div>
        <div class="melding melding--kritiek">
        <span class="melding__icoon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10.3 3.9 2 18a2 2 0 0 0 1.7 3h16.6A2 2 0 0 0 22 18L13.7 3.9a2 2 0 0 0-3.4 0Z"/><path d="M12 9v4M12 17h.01"/></svg></span>
        <span class="melding__tekst"><b>Kon niet laden</b>Controleer de verbinding en probeer opnieuw.</span>
        </div>
        </div>
      </div>
    `}};r(bt,"properties",{extraClass:{type:String}});customElements.get("deca-toestanden")||customElements.define("deca-toestanden",bt);var ft=class extends n{createRenderRoot(){return this}firstUpdated(){o("trendlijn",this)}disconnectedCallback(){super.disconnectedCallback(),l("trendlijn",this)}render(){return i`
      <div class="port-component ${this.extraClass??""}" data-deca="trendlijn">
        <div style="width:100%;display:grid;gap:.3rem">
        <svg class="trendlijn" viewBox="0 0 240 60" preserveAspectRatio="none" role="img" aria-label="Omzet stijgt van 22 naar 64 duizend euro">
        <path class="vlak" d="M0.0,56.0 L26.7,46.1 L53.3,51.0 L80.0,36.2 L106.7,41.1 L133.3,26.3 L160.0,18.9 L186.7,23.8 L213.3,11.4 L240.0,4.0 L240,60 L0,60 Z"></path>
        <path class="lijn" d="M0.0,56.0 L26.7,46.1 L53.3,51.0 L80.0,36.2 L106.7,41.1 L133.3,26.3 L160.0,18.9 L186.7,23.8 L213.3,11.4 L240.0,4.0"></path>
        <circle cx="240" cy="4" r="3"></circle>
        </svg>
        <div class="demo__rij" style="justify-content:space-between"><span class="veld__hulp">jan</span><span class="veld__hulp">mrt</span><span class="veld__hulp">mei</span><span class="veld__hulp">jul</span></div>
        </div>
      </div>
    `}};r(ft,"properties",{extraClass:{type:String}});customElements.get("deca-trendlijn")||customElements.define("deca-trendlijn",ft);var _t=class extends n{createRenderRoot(){return this}firstUpdated(){o("uitklapper",this)}disconnectedCallback(){super.disconnectedCallback(),l("uitklapper",this)}render(){return i`
      <div class="port-component ${this.extraClass??""}" data-deca="uitklapper">
        <div style="display:grid;gap:.4rem;width:100%">
        <div class="uitklapper">
        <button class="uitklapper__kop" aria-expanded="true">Kenmerken <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></button>
        <div class="uitklapper__vlak"><div><div class="uitklapper__inhoud">Project, kostendrager en btw-code zijn gezet.</div></div></div>
        </div>
        <div class="uitklapper">
        <button class="uitklapper__kop" aria-expanded="false">Bijlagen (1) <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></button>
        <div class="uitklapper__vlak"><div><div class="uitklapper__inhoud">factuur-2026-0412.pdf · 84 kB</div></div></div>
        </div>
        </div>
      </div>
    `}};r(_t,"properties",{extraClass:{type:String}});customElements.get("deca-uitklapper")||customElements.define("deca-uitklapper",_t);var xt=class extends n{createRenderRoot(){return this}firstUpdated(){o("veldfout",this)}disconnectedCallback(){super.disconnectedCallback(),l("veldfout",this)}render(){return i`
      <div class="port-component ${this.extraClass??""}" data-deca="veldfout">
        <div class="veld veld--fout" style="width:100%;max-width:20rem">
        <label class="veld__label" for="vf-mail">E-mailadres</label>
        <input class="invoer" id="vf-mail" value="jan@" aria-invalid="true" aria-describedby="vf-fout">
        <div class="veldfout" id="vf-fout"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg>Er ontbreekt een domein, bijvoorbeeld @voorbeeld.nl.</div>
        </div>
      </div>
    `}};r(xt,"properties",{extraClass:{type:String}});customElements.get("deca-veldfout")||customElements.define("deca-veldfout",xt);var wt=class extends n{createRenderRoot(){return this}firstUpdated(){o("veldgroep",this)}disconnectedCallback(){super.disconnectedCallback(),l("veldgroep",this)}render(){return i`
      <div class="port-component ${this.extraClass??""}" data-deca="veldgroep">
        <fieldset class="veldgroep veldgroep--2" style="width:100%;border:0;padding:0;margin:0">
        <legend class="veld__label" style="margin-bottom:.4rem;font-size:.8125rem;font-weight:600">Periode</legend>
        <div class="veld"><label class="veld__label" for="vg-1">Van</label><input class="invoer" id="vg-1" value="01-01-2026"></div>
        <div class="veld"><label class="veld__label" for="vg-2">Tot en met</label><input class="invoer" id="vg-2" value="31-03-2026"></div>
        </fieldset>
      </div>
    `}};r(wt,"properties",{extraClass:{type:String}});customElements.get("deca-veldgroep")||customElements.define("deca-veldgroep",wt);var jt=class extends n{createRenderRoot(){return this}firstUpdated(){o("velduitleg",this)}disconnectedCallback(){super.disconnectedCallback(),l("velduitleg",this)}render(){return i`
      <div class="port-component ${this.extraClass??""}" data-deca="velduitleg">
        <div class="velduitleg" style="width:100%;max-width:22rem">
        <span class="velduitleg__term">Kostendrager
        <button class="hulpknop" aria-label="Uitleg over kostendrager" data-tip>?</button>
        </span>
        <span data-uitleg hidden>De kostenplaats binnen een project. Laat leeg als de boeking niet aan een project hangt.</span>
        <input class="invoer" value="Marketing" aria-label="Kostendrager">
        </div>
      </div>
    `}};r(jt,"properties",{extraClass:{type:String}});customElements.get("deca-velduitleg")||customElements.define("deca-velduitleg",jt);var yt=class extends n{createRenderRoot(){return this}firstUpdated(){o("verbindingsstatus",this)}disconnectedCallback(){super.disconnectedCallback(),l("verbindingsstatus",this)}render(){return i`
      <div class="port-component ${this.extraClass??""}" data-deca="verbindingsstatus">
        <div class="demo demo--vol">
        <div class="statusbalk" style="border-radius:8px;width:100%">
        <span class="statusitem" data-verbinding><span class="statusitem__stip"></span><span data-tekst>Online</span></span>
        <button class="knop knop--tekst" style="font-size:.68rem;min-height:1.8rem" data-wissel>Simuleer offline</button>
        </div>
        <div class="veld__hulp">Offline verandert de status, niet de inhoud: u kunt blijven werken.</div>
        </div>
      </div>
    `}};r(yt,"properties",{extraClass:{type:String}});customElements.get("deca-verbindingsstatus")||customElements.define("deca-verbindingsstatus",yt);var Ct=class extends n{createRenderRoot(){return this}firstUpdated(){o("vergelijkcode",this)}disconnectedCallback(){super.disconnectedCallback(),l("vergelijkcode",this)}render(){return i`
      <div class="port-component ${this.extraClass??""}" data-deca="vergelijkcode">
        <div class="demo demo--vol">
        <div class="vergelijkcode">
        <span class="vergelijkcode__groep">8F2A</span>
        <span class="vergelijkcode__groep">K7QX</span>
        <span class="vergelijkcode__groep vergelijkcode__groep--afwijkend">3M4D</span>
        </div>
        <div class="veld__hulp">De derde groep wijkt af. Lees hem hardop voor aan de helpdesk.</div>
        </div>
      </div>
    `}};r(Ct,"properties",{extraClass:{type:String}});customElements.get("deca-vergelijkcode")||customElements.define("deca-vergelijkcode",Ct);var Tt=class extends n{createRenderRoot(){return this}firstUpdated(){o("vingerafdruk",this)}disconnectedCallback(){super.disconnectedCallback(),l("vingerafdruk",this)}render(){return i`
      <div class="port-component ${this.extraClass??""}" data-deca="vingerafdruk">
        <div class="vingerafdruk">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a8 8 0 0 0-8 8v3"/><path d="M12 7a4 4 0 0 0-4 4v5"/><path d="M12 11a1 1 0 0 0-1 1v6"/><path d="M16 11v3a9 9 0 0 1-1 4"/><path d="M20 11a8 8 0 0 0-3-6"/></svg>
        <div>
        <div class="vingerafdruk__code">8F2A K7QX</div>
        <div class="vingerafdruk__meta">Vingerafdruk van deze herstelsleutel</div>
        </div>
        </div>
      </div>
    `}};r(Tt,"properties",{extraClass:{type:String}});customElements.get("deca-vingerafdruk")||customElements.define("deca-vingerafdruk",Tt);var Et=class extends n{createRenderRoot(){return this}firstUpdated(){o("voortgangsbalk",this)}disconnectedCallback(){super.disconnectedCallback(),l("voortgangsbalk",this)}render(){return i`
      <div class="port-component ${this.extraClass??""}" data-deca="voortgangsbalk">
        <div class="demo demo--vol" style="max-width:20rem">
        <div class="voortgang">
        <div class="voortgang__kop"><span>Bestand verwerken</span><span data-pct>40%</span></div>
        <div class="voortgang__spoor"><div class="voortgang__vulling" data-vulling style="width:40%"></div></div>
        </div>
        <div class="voortgang">
        <div class="voortgang__kop"><span>Controle</span><span>Klaar</span></div>
        <div class="voortgang__spoor"><div class="voortgang__vulling voortgang__vulling--succes" style="width:100%"></div></div>
        </div>
        <button class="knop knop--secundair" style="font-size:.72rem;min-height:2.2rem" data-verder><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>10% erbij</button>
        </div>
      </div>
    `}};r(Et,"properties",{extraClass:{type:String}});customElements.get("deca-voortgangsbalk")||customElements.define("deca-voortgangsbalk",Et);var Ut=class extends n{createRenderRoot(){return this}firstUpdated(){o("watermerk",this)}disconnectedCallback(){super.disconnectedCallback(),l("watermerk",this)}render(){return i`
      <div class="port-component ${this.extraClass??""}" data-deca="watermerk">
        <div class="watermerk" style="width:100%">
        <span class="watermerk__tekst">CONCEPT</span>
        <div style="position:absolute;left:.7rem;top:.6rem;font-family:var(--d-mono);font-size:.55rem;color:var(--on-surface-variant);text-transform:uppercase;letter-spacing:.06em">Nog niet verstuurd</div>
        </div>
      </div>
    `}};r(Ut,"properties",{extraClass:{type:String}});customElements.get("deca-watermerk")||customElements.define("deca-watermerk",Ut);var St=class extends n{createRenderRoot(){return this}firstUpdated(){o("wizard",this)}disconnectedCallback(){super.disconnectedCallback(),l("wizard",this)}render(){return i`
      <div class="port-component ${this.extraClass??""}" data-deca="wizard">
        <div class="wizard" style="width:100%" data-wizard>
        <ol class="stapper" data-stapper>
        <li class="stapper__stap stapper__stap--actief"><span class="stapper__bol">1</span>Gegevens</li>
        <li class="stapper__lijn"></li>
        <li class="stapper__stap"><span class="stapper__bol">2</span>Bedrag</li>
        <li class="stapper__lijn"></li>
        <li class="stapper__stap"><span class="stapper__bol">3</span>Klaar</li>
        </ol>
        <div class="wizard__vlak" data-vlak>Stap 1 van 3 · Wie ontvangt de factuur?</div>
        <div class="wizard__voet">
        <button class="knop knop--tekst" data-terug disabled><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5M11 18l-6-6 6-6"/></svg>Terug</button>
        <button class="knop knop--primair" data-verder>Volgende<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button>
        </div>
        </div>
      </div>
    `}};r(St,"properties",{extraClass:{type:String}});customElements.get("deca-wizard")||customElements.define("deca-wizard",St);var It=class extends n{createRenderRoot(){return this}firstUpdated(){o("zoekkeuze",this)}disconnectedCallback(){super.disconnectedCallback(),l("zoekkeuze",this)}render(){return i`
      <div class="port-component ${this.extraClass??""}" data-deca="zoekkeuze">
        <div class="veld zoekkeuze" style="width:100%;max-width:18rem">
        <label class="veld__label" for="zk-in">Relatie</label>
        <input class="invoer" id="zk-in" role="combobox" aria-expanded="false" aria-controls="zk-lijst" aria-autocomplete="list" placeholder="Typ een naam…" autocomplete="off">
        <ul class="zoekkeuze__lijst" id="zk-lijst" role="listbox" hidden></ul>
        </div>
      </div>
    `}};r(It,"properties",{extraClass:{type:String}});customElements.get("deca-zoekkeuze")||customElements.define("deca-zoekkeuze",It);var zt=class extends n{createRenderRoot(){return this}firstUpdated(){o("zoekveld",this)}disconnectedCallback(){super.disconnectedCallback(),l("zoekveld",this)}render(){return i`
      <div class="port-component ${this.extraClass??""}" data-deca="zoekveld">
        <div class="veld" style="width:100%;max-width:20rem">
        <label class="veld__label" for="zv-in">Zoeken in mutaties</label>
        <div class="veld__omhulsel"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg><input class="invoer invoer--met-icoon" id="zv-in" type="search" placeholder="Naam, bedrag of nummer" style="padding-right:2.4rem"><button class="sluitknop" data-wis aria-label="Wissen" style="position:absolute;right:.3rem;width:2rem;height:2rem;display:none"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg></button></div>
        <div class="veld__hulp" data-telling>24 mutaties</div>
        </div>
      </div>
    `}};r(zt,"properties",{extraClass:{type:String}});customElements.get("deca-zoekveld")||customElements.define("deca-zoekveld",zt);var ma=[{id:"aantal",naam:"Aantal",categorie:"Weergave van getallen",standaard:"Plus \xE9\xE9n"},{id:"actiedialoog",naam:"Actiedialoog",categorie:"Vensters en context",standaard:"Venster uit zijn knop"},{id:"adresveld",naam:"Adresveld",categorie:"Formulieren en invoer",standaard:"Live envelopvoorbeeld"},{id:"afbeelding",naam:"Afbeelding",categorie:"Formulier- en weergavebouwstenen",standaard:"Terugval met herstel"},{id:"aftelling",naam:"Aftelling",categorie:"Meerstapsformulieren",standaard:"Laatste minuut in aandacht"},{id:"ai-knoppen",naam:"AiKnop",categorie:"AI en begeleiding",standaard:"Glinsterend pictogram"},{id:"ai-statusitem",naam:"AiStatusitem",categorie:"Statusbalkonderdelen",standaard:"Vullende chip"},{id:"bannerkaart",naam:"BannerKaart",categorie:"AI en begeleiding",standaard:"Uitleg die openvouwt"},{id:"bedrag",naam:"Bedrag",categorie:"Weergave van getallen",standaard:"Oplichten bij wijziging"},{id:"bedragveld",naam:"Bedragveld",categorie:"Formulieren en invoer",standaard:"Duizendtallen tijdens typen"},{id:"bestandskiezer",naam:"Bestandskiezer",categorie:"Formulieren en invoer",standaard:"Voortgangsring om het bestandsicoon"},{id:"bewaarstatus",naam:"Bewaarstatus",categorie:"Statusbalkonderdelen",standaard:"Stand vloeit over"},{id:"briefdocument",naam:"BriefDocument",categorie:"Documenten en rapporten",standaard:"Verzenden vraagt bevestiging"},{id:"bronfilter",naam:"Bronfilter",categorie:"Register van handelingen: revisie, ongedaan maken en terugdraaien",standaard:"Markering glijdt naar de bron"},{id:"codeblok",naam:"Codeblok",categorie:"Meerstapsformulieren",standaard:"Rustig met focusrand"},{id:"codeveld",naam:"Codeveld",categorie:"Formulieren en invoer",standaard:"Controle met status"},{id:"datatabel",naam:"DataTabel",categorie:"Lijsten, tabellen en paginering",standaard:"Selectie met lopende som"},{id:"datumbereik",naam:"Datumbereik",categorie:"Formulieren en invoer",standaard:"Dagenteller met periode in woorden"},{id:"datumveld",naam:"Datumveld",categorie:"Formulieren en invoer",standaard:"Lezing in gewone taal"},{id:"dialoog",naam:"Dialoog",categorie:"Vensters en context",standaard:"Schalen vanuit de knop"},{id:"documentviewer",naam:"Documentviewer",categorie:"Documenten en rapporten",standaard:"Herkomst van de velden"},{id:"formuliervoet",naam:"FormulierVoet",categorie:"Basisbediening",standaard:"Opslaan wordt bevestiging"},{id:"formulierwerkvlak",naam:"Formulierwerkvlak / FormulierSectie",categorie:"Basisbediening",standaard:"Sectie met focus tint zacht"},{id:"gegevenslijst",naam:"Gegevenslijst",categorie:"Lijsten, tabellen en paginering",standaard:"Meer tonen"},{id:"getalveld",naam:"Getalveld",categorie:"Formulieren en invoer",standaard:"Pijltoetsen met tik"},{id:"grafiek",naam:"Grafiek",categorie:"Visualisatie en indeling",standaard:"Groeiende staven"},{id:"handelingregel",naam:"Handelingregel",categorie:"Register van handelingen: revisie, ongedaan maken en terugdraaien",standaard:"Regel die openklapt"},{id:"herkomstlabel",naam:"Herkomstlabel",categorie:"Register van handelingen: revisie, ongedaan maken en terugdraaien",standaard:"Herkomst die uitklapt"},{id:"herstelsleutel",naam:"HerstelsleutelBlok",categorie:"Meerstapsformulieren",standaard:"Rustig met focusrand"},{id:"hulp",naam:"HulpPaneel",categorie:"Vensters en context",standaard:"Paneel dat inschuift"},{id:"hulpknop",naam:"HulpKnop",categorie:"Vensters en context",standaard:"Vraagteken wordt sluitkruis"},{id:"ibanveld",naam:"IbanVeld / IbanWeergave",categorie:"Formulieren en invoer",standaard:"Plakken en opschonen"},{id:"invoerraster",naam:"Invoerraster",categorie:"Formulieren en invoer",standaard:"Focusrij en kolomlicht"},{id:"invoerveld",naam:"Invoerveld",categorie:"Formulieren en invoer",standaard:"Groeiende onderlijn"},{id:"kaart",naam:"Kaart",categorie:"Basisbediening",standaard:"Hoogteniveaus"},{id:"kalender",naam:"Kalender",categorie:"Formulieren en invoer",standaard:"Gekozen dag groeit in"},{id:"kbd",naam:"Kbd",categorie:"Basisbediening",standaard:"Rustige toets"},{id:"kerncijfer",naam:"Kerncijfer / Kerncijfers",categorie:"Meerstapsformulieren",standaard:"Tegels die optillen"},{id:"keuzekaarten",naam:"Keuzekaarten",categorie:"Formulieren en invoer",standaard:"Vinkje dat zich tekent"},{id:"keuzelijst",naam:"Keuzelijst",categorie:"Formulieren en invoer",standaard:"Draaiende pijl"},{id:"kleurkiezer",naam:"KleurKiezer",categorie:"Visualisatie en indeling",standaard:"Contrast dat meerekent"},{id:"kleurveld",naam:"Kleurveld",categorie:"Formulieren en invoer",standaard:"Rustig kiezer en code"},{id:"knop",naam:"Knop",categorie:"Basisbediening",standaard:"Fysieke druk"},{id:"knoppengroep",naam:"Knoppengroep / Knoppenrij",categorie:"Formulier- en weergavebouwstenen",standaard:"Glijdende pil"},{id:"laadindicator",naam:"Laadindicator",categorie:"Formulier- en weergavebouwstenen",standaard:"Zachte staart"},{id:"lijstregel",naam:"Lijstregel",categorie:"Formulieren en invoer",standaard:null},{id:"maskerveld",naam:"Maskerveld",categorie:"Formulier- en weergavebouwstenen",standaard:"Spookmasker met resterende tekens"},{id:"meer-uitleg",naam:"MeerUitleg",categorie:"Basisbediening",standaard:"Pijltje dat meedraait"},{id:"melding",naam:"Melding",categorie:"Status, meldingen en toestanden",standaard:"Stil bijwerkend"},{id:"paginakop",naam:"Paginakop",categorie:"Basisbediening",standaard:"Kop die bij scrollen loskomt"},{id:"paginering",naam:"Paginering",categorie:"Lijsten, tabellen en paginering",standaard:"Verschuivende pil"},{id:"percentage",naam:"Percentage",categorie:"Weergave van getallen",standaard:"Met minibalk"},{id:"periodekiezer",naam:"Periodekiezer",categorie:"Formulieren en invoer",standaard:"Stapper met glijdend jaartal"},{id:"qr-code",naam:"QrCode",categorie:"Meerstapsformulieren",standaard:"Koppelverloop met stappen"},{id:"rapportcontainer",naam:"RapportContainer",categorie:"Documenten en rapporten",standaard:"Leesliniaal"},{id:"reactiedraad",naam:"Reactiedraad",categorie:"Lijsten, tabellen en paginering",standaard:"Antwoordveld klapt uit"},{id:"regeltabel",naam:"Regeltabel / regelLabel",categorie:"Lijsten, tabellen en paginering",standaard:"Nieuwe regel schuift in"},{id:"revisiehistorie",naam:"Revisiehistorie",categorie:"Revisiehistorie",standaard:"Tijdlijn met uitklapbare versies"},{id:"schakelaar",naam:"Schakelaar",categorie:"Formulieren en invoer",standaard:"Standtekst die meeschuift"},{id:"sectiekop-met-acties",naam:"Sectiekop",categorie:"Basisbediening",standaard:"Inklapbare sectie"},{id:"selectievakje",naam:"Selectievakje",categorie:"Formulieren en invoer",standaard:"Tekenend vinkje"},{id:"sleepzones",naam:"SleepZones",categorie:"Visualisatie en indeling",standaard:"Oppakken en verzinken"},{id:"sorteerbaar",naam:"Sorteerbaar",categorie:"Lijsten, tabellen en paginering",standaard:"FLIP-sortering"},{id:"stapper",naam:"Stapper",categorie:"Meerstapsformulieren",standaard:"Vloeiende verbindingslijn"},{id:"statusitem",naam:"Statusitem",categorie:"Statusbalkonderdelen",standaard:"Toestand vloeit over"},{id:"statuslabel",naam:"Statuslabel",categorie:"Status, meldingen en toestanden",standaard:"Statuswissel"},{id:"syncstatus",naam:"Syncstatus",categorie:"Statusbalkonderdelen",standaard:"Stand vloeit over"},{id:"tabel",naam:"Tabel / TabelKop / TabelRij / TabelCel / TabelScroller / TabelSkelet",categorie:"Lijsten, tabellen en paginering",standaard:"Rij en kolom lichten op"},{id:"tabelhulp",naam:"SorteerKop / TabelWerkbalk / TabelGeenResultaat",categorie:"Lijsten, tabellen en paginering",standaard:"Sorteerkop in drie standen"},{id:"takenlijst",naam:"Takenlijst / Taak",categorie:"Lijsten, tabellen en paginering",standaard:"Afvinken met getekend vinkje"},{id:"terugdraaidialoog",naam:"Terugdraaidialoog",categorie:"Register van handelingen: revisie, ongedaan maken en terugdraaien",standaard:"Bevestiging noemt elke handeling"},{id:"tijdlijn",naam:"Tijdlijn",categorie:"Register van handelingen: revisie, ongedaan maken en terugdraaien",standaard:"Uitklapbare details"},{id:"tijdveld",naam:"Tijdveld",categorie:"Formulier- en weergavebouwstenen",standaard:"Uitgesproken tijd"},{id:"tipprompt",naam:"TipPromptKaart",categorie:"AI en begeleiding",standaard:"Waarom zie ik dit, vloeiend"},{id:"toestanden",naam:"LegeToestand / Skelet / Laden / LaadSkelet",categorie:"Status, meldingen en toestanden",standaard:"Skelet naar inhoud"},{id:"trendlijn",naam:"Trendlijn",categorie:"Meerstapsformulieren",standaard:"Rustig met focusrand"},{id:"uitklapper",naam:"Uitklapper",categorie:"Basisbediening",standaard:"Zachte hoogte"},{id:"veldfout",naam:"VeldFout",categorie:"Formulieren en invoer",standaard:"Rustig controleren"},{id:"veldgroep",naam:"Veldgroep",categorie:"Formulier- en weergavebouwstenen",standaard:"Inklapbare groep"},{id:"velduitleg",naam:"VeldUitleg",categorie:"Vensters en context",standaard:"Rustig met focusrand"},{id:"verbindingsstatus",naam:"Verbindingsstatus",categorie:"Statusbalkonderdelen",standaard:"Toestand vloeit over"},{id:"vergelijkcode",naam:"Vergelijkcode",categorie:"Meerstapsformulieren",standaard:"Rustig raster"},{id:"vingerafdruk",naam:"VingerafdrukBlok",categorie:"Meerstapsformulieren",standaard:"Rustig met focusrand"},{id:"voortgangsbalk",naam:"Voortgangsbalk",categorie:"Meerstapsformulieren",standaard:"Aandacht bij bijna vol"},{id:"watermerk",naam:"Watermerk",categorie:"Documenten en rapporten",standaard:"Conceptwatermerk"},{id:"wizard",naam:"Wizard",categorie:"Meerstapsformulieren",standaard:"Panelen schuiven met de richting"},{id:"zoekkeuze",naam:"Zoekkeuze",categorie:"Formulieren en invoer",standaard:"Zwevende lijst met contactschaduw"},{id:"zoekveld",naam:"Zoekveld",categorie:"Formulieren en invoer",standaard:"Aantal als pil in het veld"}];var Ia=document.getElementById("app");for(let s of ma){let e=document.createElement("article");e.className="port-kaart",e.dataset.component=s.id,e.innerHTML=`
    <header class="port-kaart__kop">
      <div>
        <h2 class="port-kaart__naam">${s.naam}</h2>
        <p class="port-kaart__categorie">${s.categorie}</p>
      </div>
    </header>
    <div class="port-kaart__vak"><div class="port-podium"></div></div>
    <footer class="port-kaart__voet">
      <span class="port-telling">${s.standaard||"geen immersive standaard"}</span>
    </footer>`;let d=e.querySelector(".port-podium"),p=document.createElement("deca-"+s.id);d.append(p),Ia.append(e)}})();
